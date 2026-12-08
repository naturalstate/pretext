/*
	VideoCallBlur: blurs the background behind the learner in their own self-view on the fake video-call pages (Teams,
	Zoom, Google Meet), as those apps can. The camera never leaves the browser: MediaPipe's selfie segmenter (served from
	this site, videocall/blur/) finds the person in each frame, and the self-view shows the frame with everything but the
	person blurred.

	Pages call attach(stream, [their self-view <video>s]) once they have the camera, and stop() when they release it. The
	self-view shows the camera as it is until the blur is ready (the runtime is ~14 MB, fetched only then), and keeps
	showing it if the browser can't blur (no WebAssembly SIMD, no WebGL or canvas support) or can't keep up.
	setEnabled/toggle turn it off and on (Teams' "Effects and avatars"). It's on by default.
*/
(function () {
	'use strict';

	var BASE = '/videocall/blur/';
	var INPUT_WIDTH = 256;      // the segmenter works at 256x256: frames are scaled down to about that before it sees them
	var MAX_WIDTH = 640;        // the blurred self-view's width at most (it's shown small)
	var BLUR_PX = 14;
	var SLOW_MS = 80;           // give up if a frame takes longer than this on average

	var FIRST_FRAME_MS = 15000; // give up if no frame has been blurred this long after starting

	var enabled = true, failed = false, stage = 'idle';
	var raw = null, views = [];
	var loading = null, segmenter = null;
	var run = null; // the running pipeline: { src, out, outStream, ... }

	function warn(text, e) {
		if (window.console) console.warn('VideoCallBlur: ' + text, e || '');
	}

	// A promise that fails if it hasn't settled in time (setting up WebGL can hang rather than fail).
	function within(promise, ms, what) {
		return new Promise(function (resolve, reject) {
			var timer = setTimeout(function () { reject(new Error(what + ' timed out')); }, ms);
			promise.then(function (v) { clearTimeout(timer); resolve(v); }, function (e) { clearTimeout(timer); reject(e); });
		});
	}

	function loadSegmenter() {
		if (loading) return loading;
		var files = { wasmLoaderPath: BASE + 'vision_wasm_internal.js', wasmBinaryPath: BASE + 'vision_wasm_internal.wasm' };
		function options(delegate) {
			return {
				baseOptions: { modelAssetPath: BASE + 'selfie_segmenter.bin', delegate: delegate },
				runningMode: 'VIDEO',
				outputConfidenceMasks: true,
				outputCategoryMask: false
			};
		}
		stage = 'loading';
		loading = import(BASE + 'vision_bundle.mjs').then(function (mp) {
			stage = 'creating (GPU)';
			return within(mp.ImageSegmenter.createFromOptions(files, options('GPU')), 10000, 'GPU segmenter').catch(function (e) {
				warn('no GPU segmenter, trying the CPU', e);
				stage = 'creating (CPU)';
				return within(mp.ImageSegmenter.createFromOptions(files, options('CPU')), 15000, 'CPU segmenter');
			});
		}).then(function (s) { segmenter = s; stage = 'ready'; return s; });
		return loading;
	}

	function canvas(w, h) {
		var c = document.createElement('canvas');
		c.width = w;
		c.height = h;
		return c;
	}

	function show(stream) {
		views.forEach(function (v) { if (v && v.srcObject !== stream) v.srcObject = stream; });
	}

	function start() {
		if (run || failed || !enabled || !raw) return;
		var track = raw.getVideoTracks()[0];
		if (!track || track.readyState !== 'live') return;
		var forStream = raw;
		loadSegmenter().then(function () {
			// Still wanted, for this stream?
			if (run || failed || !enabled || raw !== forStream || track.readyState !== 'live') return;
			begin(track);
		}, function (e) {
			failed = true;
			stage = 'unavailable';
			warn('unavailable', e);
		});
	}

	function begin(track) {
		// The camera, in a video the learner doesn't see. It's in the page (invisible) so the browser keeps decoding it.
		var src = document.createElement('video');
		src.muted = true;
		src.playsInline = true;
		src.setAttribute('playsinline', '');
		src.setAttribute('aria-hidden', 'true');
		src.style.cssText = 'position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;pointer-events:none;z-index:-1;';
		document.body.appendChild(src);
		src.srcObject = new MediaStream([track]);
		var p = src.play();
		if (p && p.catch) p.catch(function () { });

		var r = { src: src, out: null, ctx: null, small: null, medium: null, input: null, mask: null, person: null, outStream: null, last: 0, slow: 0, frames: 0, stopped: false, seen: -1 };
		run = r;
		stage = 'waiting for frames';
		var scheduled = false;
		setTimeout(function () {
			if (!r.stopped && r.frames === 0) {
				warn('no frame blurred in ' + (FIRST_FRAME_MS / 1000) + 's');
				giveUp(r);
			}
		}, FIRST_FRAME_MS);

		function size() {
			var vw = src.videoWidth, vh = src.videoHeight;
			if (!vw || !vh) return false;
			var w = Math.min(MAX_WIDTH, vw), h = Math.round(vh * w / vw);
			if (r.out && r.out.width === w && r.out.height === h) return true;
			r.out = r.out || canvas(w, h);
			r.out.width = w; r.out.height = h;
			r.ctx = r.out.getContext('2d');
			r.person = canvas(w, h);
			var iw = INPUT_WIDTH, ih = Math.max(1, Math.round(vh * iw / vw));
			r.input = canvas(iw, ih);
			r.mask = canvas(iw, ih);
			// For browsers without canvas filters: the frame at 1/28 size, scaled back up in two smooth steps.
			r.small = canvas(Math.max(1, Math.round(w / 28)), Math.max(1, Math.round(h / 28)));
			r.medium = canvas(Math.max(1, Math.round(w / 7)), Math.max(1, Math.round(h / 7)));
			if (!r.outStream) {
				r.outStream = r.out.captureStream ? r.out.captureStream(30) : null;
				if (!r.outStream) { giveUp(r); return false; }
			}
			return true;
		}

		function frame() {
			scheduled = false;
			if (r.stopped) return;
			// Only a frame the camera has moved on to (animation frames come faster than camera frames).
			if (src.readyState >= 2 && src.currentTime !== r.seen && size()) {
				r.seen = src.currentTime;
				var t0 = performance.now();
				try {
					r.input.getContext('2d').drawImage(src, 0, 0, r.input.width, r.input.height);
					var ts = Math.max(r.last + 1, t0);
					r.last = ts;
					segmenter.segmentForVideo(r.input, ts, function (result) {
						var masks = result && result.confidenceMasks;
						if (masks && masks[0]) compose(r, masks[0]);
					});
				} catch (e) {
					warn('stopped', e);
					giveUp(r);
					return;
				}
				// Show the blurred view from the first composed frame on.
				if (r.frames === 1 && stage !== 'blurring') { stage = 'blurring'; show(r.outStream); }
				var spent = performance.now() - t0;
				r.slow = r.slow * 0.9 + spent * 0.1;
				if (r.frames > 30 && r.slow > SLOW_MS) {
					warn('too slow on this device (' + Math.round(r.slow) + ' ms a frame)');
					giveUp(r);
					return;
				}
			}
			next();
		}

		function next() {
			if (r.stopped || scheduled) return;
			scheduled = true;
			requestAnimationFrame(frame);
		}

		next();
	}

	// One frame: the whole frame blurred, then the person (the frame through the mask) on top.
	function compose(r, mask) {
		var w = r.out.width, h = r.out.height, ctx = r.ctx;
		var conf = mask.getAsFloat32Array(), mw = mask.width, mh = mask.height;
		if (r.mask.width !== mw || r.mask.height !== mh) { r.mask.width = mw; r.mask.height = mh; }
		var mctx = r.mask.getContext('2d');
		var img = mctx.createImageData(mw, mh), px = img.data;
		for (var i = 0, j = 3; i < conf.length; i++, j += 4) {
			// A soft edge between 0.35 and 0.75 confidence keeps hair and shoulders from flickering.
			var a = (conf[i] - 0.35) / 0.4;
			px[j] = a <= 0 ? 0 : a >= 1 ? 255 : a * 255;
		}
		mctx.putImageData(img, 0, 0);

		// Background: the frame, blurred. Canvas filters where supported; otherwise scaled down and back up.
		if ('filter' in ctx) {
			ctx.filter = 'blur(' + BLUR_PX + 'px)';
			ctx.drawImage(r.src, -BLUR_PX, -BLUR_PX, w + 2 * BLUR_PX, h + 2 * BLUR_PX);
			ctx.filter = 'none';
		} else {
			var sctx = r.small.getContext('2d'), mdctx = r.medium.getContext('2d');
			sctx.drawImage(r.src, 0, 0, r.small.width, r.small.height);
			mdctx.imageSmoothingEnabled = true;
			mdctx.drawImage(r.small, 0, 0, r.medium.width, r.medium.height);
			ctx.imageSmoothingEnabled = true;
			ctx.drawImage(r.medium, 0, 0, w, h);
		}

		// Person: the frame, kept where the (smoothly scaled-up) mask says.
		var pctx = r.person.getContext('2d');
		pctx.globalCompositeOperation = 'source-over';
		pctx.clearRect(0, 0, w, h);
		pctx.drawImage(r.src, 0, 0, w, h);
		pctx.globalCompositeOperation = 'destination-in';
		pctx.imageSmoothingEnabled = true;
		pctx.drawImage(r.mask, 0, 0, w, h);
		pctx.globalCompositeOperation = 'source-over';
		ctx.drawImage(r.person, 0, 0);
		r.frames++;
	}

	function halt(r) {
		if (!r || r.stopped) return;
		r.stopped = true;
		if (r.outStream) r.outStream.getTracks().forEach(function (t) { t.stop(); });
		r.src.srcObject = null;
		if (r.src.parentNode) r.src.parentNode.removeChild(r.src);
		if (run === r) { run = null; if (stage === 'blurring' || stage === 'waiting for frames') stage = 'ready'; }
	}

	function giveUp(r) {
		failed = true;
		stage = 'unavailable';
		halt(r);
		show(raw);
	}

	window.VideoCallBlur = {
		/** Blurs the background in these self-view videos, which show the camera stream until the blur is ready. */
		attach: function (stream, videos) {
			halt(run);
			raw = stream;
			views = (videos || []).filter(Boolean);
			start();
		},
		/** Stops blurring (the page is releasing the camera). */
		stop: function () {
			halt(run);
			raw = null;
			views = [];
		},
		setEnabled: function (on) {
			enabled = !!on;
			if (enabled) start();
			else { halt(run); show(raw); }
			return enabled;
		},
		toggle: function () { return this.setEnabled(!enabled); },
		get enabled() { return enabled; },
		/** Where it's got to: idle, loading, creating (GPU/CPU), ready, waiting for frames, blurring, unavailable. */
		get stage() { return stage; },
		/** "off", "unavailable", "idle" (no camera yet), "starting" or "blurring": for tests and the console. */
		get status() {
			if (!enabled) return 'off';
			if (failed) return 'unavailable';
			if (!raw && !run) return 'idle';
			return run && run.frames > 0 ? 'blurring' : 'starting';
		}
	};
})();
