/*!
 * codeedit.js — tiny dependency-free syntax-highlighting code editor for Pretext.
 * A transparent <textarea> is layered over a highlighted <pre> that mirrors its
 * content (the classic overlay technique). No build step, no network, MIT.
 *
 * API:
 *   const ed = CodeEdit.attach(textareaEl, { lang: 'html' });
 *   ed.getValue(); ed.setValue(str); ed.refresh(); ed.destroy();
 *   CodeEdit.highlight(code, 'html'|'css'|'js') -> HTML string
 */
(function (global) {
  'use strict';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function span(cls, text) { return '<span class="ce-' + cls + '">' + esc(text) + '</span>'; }

  // ── CSS ──────────────────────────────────────────────────────────────────
  function highlightCSS(code) {
    var out = '', i = 0, n = code.length;
    var re = /\/\*[\s\S]*?\*\/|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[{}]|[^{}/"']+|\//g, m;
    re.lastIndex = 0;
    while ((m = re.exec(code)) !== null) {
      var t = m[0];
      if (t.slice(0, 2) === '/*') { out += span('com', t); continue; }
      if (t[0] === '"' || t[0] === "'") { out += span('str', t); continue; }
      if (t === '{' || t === '}') { out += span('punc', t); continue; }
      if (t === '/') { out += esc(t); continue; }
      // a run between braces: could be a selector (…before next {) handled by caller order;
      // highlight property:value, numbers, inside it.
      out += highlightCSSBody(t);
    }
    return out;
  }
  function highlightCSSBody(s) {
    // property names (word before ':'), numbers/units, colors, @rules; fallback text.
    var out = '', re = /@[\w-]+|([\w-]+)(\s*:)|#[0-9a-fA-F]{3,8}\b|-?\d+(?:\.\d+)?(?:px|em|rem|%|vh|vw|s|ms|deg|fr|pt)?\b|[^@\w#-]+|[\w#-]+/g, m;
    while ((m = re.exec(s)) !== null) {
      var t = m[0];
      if (t[0] === '@') out += span('kw', t);
      else if (m[1] && m[2] != null) out += span('prop', m[1]) + esc(m[2]);
      else if (t[0] === '#') out += span('num', t);
      else if (/^-?\d/.test(t)) out += span('num', t);
      else out += esc(t);
    }
    return out;
  }

  // ── JS ───────────────────────────────────────────────────────────────────
  var JS_KW = /^(?:var|let|const|function|return|if|else|for|while|do|switch|case|break|continue|new|try|catch|finally|throw|typeof|instanceof|in|of|this|class|extends|super|import|export|default|await|async|yield|void|delete|null|true|false|undefined)$/;
  function highlightJS(code) {
    var out = '';
    var re = /\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|\b\d+(?:\.\d+)?\b|[A-Za-z_$][\w$]*|\s+|[^\sA-Za-z_$]/g, m;
    while ((m = re.exec(code)) !== null) {
      var t = m[0], c = t[0];
      if (t.slice(0, 2) === '//' || t.slice(0, 2) === '/*') out += span('com', t);
      else if (c === '"' || c === "'" || c === '`') out += span('str', t);
      else if (/^\d/.test(t)) out += span('num', t);
      else if (/^[A-Za-z_$]/.test(t)) out += JS_KW.test(t) ? span('kw', t) : esc(t);
      else out += esc(t);
    }
    return out;
  }

  // ── HTML (also lights up inline <style>, <script>, <?php ?>) ───────────────
  function emitTag(tag) {
    // tag includes the leading '<' and trailing '>'. Colorize name, attrs, strings.
    var out = '', re = /^<\/?|\/?>$|[a-zA-Z][\w:-]*(?==)|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|=|[a-zA-Z][\w:-]*|\s+|[^\s]/g, m;
    var first = true;
    while ((m = re.exec(tag)) !== null) {
      var t = m[0];
      if (t === '<' || t === '</' || t === '>' || t === '/>') { out += span('tagp', t); }
      else if (first && /^[a-zA-Z]/.test(t)) { out += span('tag', t); first = false; continue; }
      else if (t[0] === '"' || t[0] === "'") out += span('str', t);
      else if (t === '=') out += esc(t);
      else if (/^[a-zA-Z]/.test(t)) out += span('attr', t);
      else out += esc(t);
      if (t !== '<' && t !== '</') first = false;
    }
    return out;
  }
  function highlightHTML(code) {
    var out = '', i = 0, n = code.length;
    while (i < n) {
      if (code.startsWith('<!--', i)) {
        var end = code.indexOf('-->', i); if (end === -1) end = n; else end += 3;
        out += span('com', code.slice(i, end)); i = end; continue;
      }
      if (code[i] === '<' && /^<\?/.test(code.slice(i, i + 2))) {
        var pe = code.indexOf('?>', i); if (pe === -1) pe = n; else pe += 2;
        out += span('php', code.slice(i, pe)); i = pe; continue;
      }
      var block = /^<(script|style)\b/i.exec(code.slice(i));
      if (block) {
        var tagEnd = code.indexOf('>', i); if (tagEnd === -1) { out += emitTag(code.slice(i)); break; }
        var openTag = code.slice(i, tagEnd + 1);
        var kind = block[1].toLowerCase();
        var closeRe = new RegExp('</' + kind + '\\s*>', 'i');
        var rest = code.slice(tagEnd + 1);
        var cm = closeRe.exec(rest);
        var contentEnd = cm ? tagEnd + 1 + cm.index : n;
        var content = code.slice(tagEnd + 1, contentEnd);
        out += emitTag(openTag);
        out += kind === 'style' ? highlightCSS(content) : highlightJS(content);
        if (cm) { out += emitTag(code.slice(contentEnd, contentEnd + cm[0].length)); i = contentEnd + cm[0].length; }
        else { i = n; }
        continue;
      }
      if (code[i] === '<') {
        // read a tag, respecting quotes so '>' inside an attribute doesn't end it early.
        var j = i + 1, q = '';
        while (j < n) { var ch = code[j]; if (q) { if (ch === q) q = ''; } else if (ch === '"' || ch === "'") q = ch; else if (ch === '>') { j++; break; } j++; }
        out += emitTag(code.slice(i, j)); i = j; continue;
      }
      var lt = code.indexOf('<', i); if (lt === -1) lt = n;
      out += esc(code.slice(i, lt)); i = lt;
    }
    return out;
  }

  function highlight(code, lang) {
    try {
      if (lang === 'css') return highlightCSS(code);
      if (lang === 'js') return highlightJS(code);
      return highlightHTML(code);
    } catch (e) { return esc(code); }
  }

  // ── Styles (injected once; theme-aware via :root.light override) ───────────
  var STYLE_ID = 'ce-styles';
  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var css =
      '.ce-wrap{position:relative;border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg2,#0d1117);}' +
      '.ce-wrap .ce-pre,.ce-wrap .ce-ta{margin:0;border:0;padding:12px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px;line-height:1.5;tab-size:2;white-space:pre-wrap;word-break:break-word;overflow-wrap:anywhere;overflow-x:hidden;overflow-y:auto;scrollbar-gutter:stable;}' +
      '.ce-wrap .ce-pre{position:absolute;inset:0;pointer-events:none;color:#c9d1d9;z-index:1;}' +
      '.ce-wrap .ce-pre code{font:inherit;white-space:inherit;word-break:inherit;overflow-wrap:inherit;}' +
      '.ce-wrap .ce-ta{position:relative;display:block;width:100%;height:100%;min-height:inherit;resize:none;z-index:2;outline:none;}' +
      '.ce-wrap .ce-ta::selection{background:rgba(88,166,255,.3);}' +
      '.ce-tag{color:#7ee787;} .ce-tagp{color:#8b949e;} .ce-attr{color:#79c0ff;} .ce-str{color:#a5d6ff;}' +
      '.ce-com{color:#8b949e;font-style:italic;} .ce-kw{color:#ff7b72;} .ce-num{color:#f0883e;}' +
      '.ce-prop{color:#79c0ff;} .ce-punc{color:#c9d1d9;} .ce-php{color:#d2a8ff;}' +
      ':root.light .ce-wrap{background:#f6f8fa;} :root.light .ce-wrap .ce-pre{color:#24292f;}' +
      ':root.light .ce-tag{color:#116329;} :root.light .ce-tagp{color:#6e7781;} :root.light .ce-attr{color:#0550ae;}' +
      ':root.light .ce-str{color:#0a3069;} :root.light .ce-com{color:#6e7781;} :root.light .ce-kw{color:#cf222e;}' +
      ':root.light .ce-num{color:#953800;} :root.light .ce-prop{color:#0550ae;} :root.light .ce-php{color:#8250df;}';
    var el = document.createElement('style'); el.id = STYLE_ID; el.textContent = css;
    document.head.appendChild(el);
  }

  function attach(ta, opts) {
    opts = opts || {};
    if (!ta || ta.__ceCtl) return ta && ta.__ceCtl;
    injectStyles();
    var lang = opts.lang || 'html';
    var wrap = document.createElement('div');
    wrap.className = 'ce-wrap';
    if (opts.minHeight) wrap.style.minHeight = opts.minHeight;
    var pre = document.createElement('pre'); pre.className = 'ce-pre'; pre.setAttribute('aria-hidden', 'true');
    var code = document.createElement('code'); pre.appendChild(code);
    ta.parentNode.insertBefore(wrap, ta);
    wrap.appendChild(pre); wrap.appendChild(ta);
    ta.classList.add('ce-ta'); ta.spellcheck = false;
    ta.setAttribute('autocomplete', 'off'); ta.setAttribute('autocapitalize', 'off'); ta.setAttribute('autocorrect', 'off');
    // Force the overlay essentials INLINE with !important so a host page's own
    // inline/id rules (e.g. a textarea's own color:var(--text)) can't make the
    // caret-layer text opaque and show a second copy on top of the highlight.
    ta.style.setProperty('color', 'transparent', 'important');
    ta.style.setProperty('-webkit-text-fill-color', 'transparent', 'important');
    ta.style.setProperty('background', 'transparent', 'important');
    ta.style.setProperty('caret-color', 'var(--accent,#f06a52)', 'important');

    function render() { code.innerHTML = highlight(ta.value, lang) + '\n'; }
    function sync() { pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; }
    function onInput() { render(); sync(); }
    function onScroll() { sync(); }
    function onKey(e) {
      if (e.key === 'Tab') {
        e.preventDefault();
        var s = ta.selectionStart, en = ta.selectionEnd;
        ta.value = ta.value.slice(0, s) + '  ' + ta.value.slice(en);
        ta.selectionStart = ta.selectionEnd = s + 2;
        onInput();
      }
    }
    ta.addEventListener('input', onInput);
    ta.addEventListener('scroll', onScroll);
    ta.addEventListener('keydown', onKey);
    render();

    var ctl = {
      getValue: function () { return ta.value; },
      setValue: function (v) { ta.value = (v == null ? '' : v); render(); ta.scrollTop = 0; sync(); },
      setLang: function (l) { lang = l || 'html'; render(); },
      refresh: render,
      el: ta,
      destroy: function () {
        ta.removeEventListener('input', onInput);
        ta.removeEventListener('scroll', onScroll);
        ta.removeEventListener('keydown', onKey);
        ta.classList.remove('ce-ta');
        if (wrap.parentNode) { wrap.parentNode.insertBefore(ta, wrap); wrap.parentNode.removeChild(wrap); }
        delete ta.__ceCtl;
      }
    };
    ta.__ceCtl = ctl;
    return ctl;
  }

  global.CodeEdit = { attach: attach, highlight: highlight };
})(window);
