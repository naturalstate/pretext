/*
	Makes the video-call host's recorded video look as if it's coming over a poor connection. Shared by the
	Teams, ZoomMeeting and GoogleMeet pages, which call VideoCallConnection.attach(hostVideo) once the host's
	video starts.

	The picture is drawn onto a canvas over the <video>, at a lower resolution than the tile (blocky pixels) and
	an uneven, reduced frame rate. Every so often it dips to far fewer, bigger blocks and a few frames a second,
	and now and then the picture freezes for a moment. The <video> itself keeps playing underneath, hidden, so
	the host's voice carries on as it would on a real call.

	Built-in hosts are the exception: their recordings (videocall/hosts/<name>/host.mp4) already come with the poor
	connection baked in - freezes, blocky patches, torn bands and choppy audio - so they play as they are, untouched;
	drawing them through the canvas as well would stack a second, browser-made connection on top. Custom uploads and
	every other recording still get the browser effect. A page can force either way with attach(video, { baked: true
	or false }) or data-baked="true|false" on the <video>.
*/
(function (window, document) {
	'use strict';

	var NORMAL = { cols: 150, fps: 14 };  // a bit pixelated: about 150 blocks across the picture
	var POOR = { cols: 48, fps: 5 };      // a dip: much blockier, and choppy

	// A built-in host's recording, with the connection already baked in. Matches the resolved URL, so the pages'
	// "../../videocall/hosts/<name>/host.mp4" (and any ?query or #hash) - but not videocall/conference/hosts/, which
	// isn't baked.
	var BAKED = /\/videocall\/hosts\/[^\/?#]+\/host\.mp4(?:[?#]|$)/i;

	function between(a, b) { return a + Math.random() * (b - a); }

	function sourceOf(video) {
		var src = video.currentSrc || video.src || '';
		if (!src && video.querySelector) { var el = video.querySelector('source[src]'); if (el) src = el.src; }
		return src;
	}

	/** True when the recording already carries the poor connection, so the browser effect would double it. */
	function isBaked(video, options) {
		if (options && typeof options.baked === 'boolean') return options.baked;
		var flag = video.getAttribute && video.getAttribute('data-baked');
		if (flag === 'true') return true;
		if (flag === 'false') return false;
		return BAKED.test(sourceOf(video));
	}

	/**
	 * @param video   the host's <video>, already inside its tile
	 * @param options dips: [[from, to], ...] seconds into the recording that always come through poorly,
	 *                e.g. while the host blames their connection.
	 *                baked: true / false to override the built-in-host check (see above).
	 */
	function attach(video, options) {
		options = options || {};
		// Baked recordings play untouched. Same shape as a real connection, so the pages' connection.stop() (when the
		// host turns their camera off) still works.
		if (isBaked(video, options)) {
			return {
				canvas: null,
				baked: true,
				stop: function () { },
				state: function () { return { cols: 0, fps: 0, frozen: false, baked: true }; }
			};
		}
		var dips = options.dips || [];
		var canvas = document.createElement('canvas');
		var ctx = canvas.getContext && canvas.getContext('2d');
		if (!ctx) return null; // no canvas: leave the video as it is
		var small = document.createElement('canvas');
		var sctx = small.getContext('2d');

		canvas.setAttribute('aria-hidden', 'true');
		canvas.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;display:block;';
		video.insertAdjacentElement('afterend', canvas);
		video.style.opacity = '0';

		var now = performance.now();
		var lastDraw = 0, interval = 1000 / NORMAL.fps;
		var frozenUntil = 0, nextFreeze = now + between(9000, 16000);
		var dipUntil = 0, nextDip = now + between(7000, 13000);
		var cols = NORMAL.cols, running = true;

		function inScriptedDip() {
			var t = video.currentTime;
			for (var i = 0; i < dips.length; i++) { if (t >= dips[i][0] && t < dips[i][1]) return true; }
			return false;
		}

		function frame(ts) {
			if (!running) return;
			requestAnimationFrame(frame);

			// The connection's state: an occasional dip and an occasional freeze, plus the scripted dips.
			if (ts >= nextDip) { dipUntil = ts + between(900, 2600); nextDip = dipUntil + between(8000, 16000); }
			if (ts >= nextFreeze) { frozenUntil = ts + between(350, 1100); nextFreeze = frozenUntil + between(10000, 20000); }
			var poor = ts < dipUntil || inScriptedDip();
			if (poor && Math.random() < 0.004) frozenUntil = ts + between(300, 800);
			if (ts < frozenUntil || video.readyState < 2) return;

			// Uneven frame timing, as on a congested link.
			if (ts - lastDraw < interval) return;
			var q = poor ? POOR : NORMAL;
			interval = 1000 / q.fps * between(0.7, 1.4);
			lastDraw = ts;
			if (Math.abs(cols - q.cols) > 2 || Math.random() < 0.02) cols = Math.round(q.cols * between(0.85, 1.15));

			// Fill the tile as object-fit: cover would, at the tile's own pixel size.
			var dpr = Math.min(window.devicePixelRatio || 1, 2);
			var cw = Math.max(1, Math.round(canvas.clientWidth * dpr)), ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
			if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
			var vw = video.videoWidth, vh = video.videoHeight;
			if (!vw || !vh) return;
			var scale = Math.max(cw / vw, ch / vh), sw = cw / scale, sh = ch / scale;

			// Down to a handful of blocks, then back up without smoothing, so each block stays square.
			var bw = Math.max(8, cols), bh = Math.max(5, Math.round(cols * ch / cw));
			if (small.width !== bw || small.height !== bh) { small.width = bw; small.height = bh; }
			sctx.imageSmoothingEnabled = true;
			sctx.drawImage(video, (vw - sw) / 2, (vh - sh) / 2, sw, sh, 0, 0, bw, bh);
			ctx.imageSmoothingEnabled = false;
			ctx.drawImage(small, 0, 0, bw, bh, 0, 0, cw, ch);
		}
		requestAnimationFrame(frame);

		return {
			canvas: canvas,
			stop: function () { running = false; canvas.remove(); video.style.opacity = ''; },
			state: function () { return { cols: cols, fps: Math.round(1000 / interval), frozen: performance.now() < frozenUntil }; }
		};
	}

	window.VideoCallConnection = { attach: attach, isBaked: isBaked };
})(window, document);
