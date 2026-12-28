(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 403908, 237925, e => {
 "use strict";
 e.s(["x", 0, function(e) {
  let n = [],
   t = String(e || ""),
   l = t.indexOf(","),
   r = 0,
   o = !1;
  for (; !o;) {
   -1 === l && (l = t.length, o = !0);
   let e = t.slice(r, l).trim();
   (e || !o) && n.push(e), r = l + 1, l = t.indexOf(",", r)
  }
  return n
 }, "b", 0, function(e, n) {
  let t = n || {};
  return ("" === e[e.length - 1] ? [...e, ""] : e).join((t.padRight ? " " : "") + "," + (!1 === t.padLeft ? "" : " ")).trim()
 }], 403908), e.s(["x", 0, function(e) {
  let n = String(e || "").trim();
  return n ? n.split(/[ \t\n\r\f]+/g) : []
 }, "b", 0, function(e) {
  return e.join(" ").trim()
 }], 237925)
}, 495338, e => {
 "use strict";
 e.s(["N", 0, function() {}, "H", 0, function() {}])
}, 295514, (e, n, t) => {
 "use strict";
 var l = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,
  r = /\n/g,
  o = /^\s*/,
  a = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,
  i = /^:\s*/,
  u = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,
  s = /^[;\s]*/,
  p = /^\s+|\s+$/g;

 function c(e) {
  return e ? e.replace(p, "") : ""
 }
 n.exports = function(e, n) {
  if ("string" != typeof e) throw TypeError("First argument must be a string");
  if (!e) return [];
  n = n || {};
  var t = 1,
   p = 1;

  function d(e) {
   var n = e.match(r);
   n && (t += n.length);
   var l = e.lastIndexOf("\n");
   p = ~l ? e.length - l : p + e.length
  }

  function f() {
   var e = {
    line: t,
    column: p
   };
   return function(n) {
    return n.position = new h(e), g(o), n
   }
  }

  function h(e) {
   this.start = e, this.end = {
    line: t,
    column: p
   }, this.source = n.source
  }

  function m(l) {
   var r = Error(n.source + ":" + t + ":" + p + ": " + l);
   if (r.reason = l, r.filename = n.source, r.line = t, r.column = p, r.source = e, n.silent);
   else throw r
  }

  function g(n) {
   var t = n.exec(e);
   if (t) {
    var l = t[0];
    return d(l), e = e.slice(l.length), t
   }
  }

  function y(e) {
   var n;
   for (e = e || []; n = v();) !1 !== n && e.push(n);
   return e
  }

  function v() {
   var n = f();
   if ("/" == e.charAt(0) && "*" == e.charAt(1)) {
    for (var t = 2;
     "" != e.charAt(t) && ("*" != e.charAt(t) || "/" != e.charAt(t + 1));) ++t;
    if (t += 2, "" === e.charAt(t - 1)) return m("End of comment missing");
    var l = e.slice(2, t - 2);
    return p += 2, d(l), e = e.slice(t), p += 2, n({
     type: "comment",
     comment: l
    })
   }
  }
  h.prototype.content = e, g(o);
  var x, b = [];
  for (y(b); x = function() {
    var e = f(),
     n = g(a);
    if (n) {
     if (v(), !g(i)) return m("property missing ':'");
     var t = g(u),
      r = e({
       type: "declaration",
       property: c(n[0].replace(l, "")),
       value: t ? c(t[0].replace(l, "")) : ""
      });
     return g(s), r
    }
   }();) !1 !== x && (b.push(x), y(b));
  return b
 }
}, 639697, e => {
 "use strict";
 e.s(["f", 0, function(e, n) {
  let t = String(e),
   l = t.indexOf(n),
   r = l,
   o = 0,
   a = 0;
  if ("string" != typeof n) throw TypeError("Expected substring");
  for (; - 1 !== l;) l === r ? ++o > a && (a = o) : o = 1, r = l + n.length, l = t.indexOf(n, r);
  return a
 }])
}, 801903, e => {
 "use strict";
 var n = e.i(111897);
 e.s(["f", 0, function(e, t, l, r) {
  let o = r ? r - 1 : 1 / 0,
   a = 0;
  return function(r) {
   return (0, n.R)(r) ? (e.enter(l), function r(i) {
    return (0, n.R)(i) && a++ < o ? (e.consume(i), r) : (e.exit(l), t(i))
   }(r)) : t(r)
  }
 }])
}, 111897, e => {
 "use strict";
 let n = s(/[A-Za-z]/),
  t = s(/[\dA-Za-z]/),
  l = s(/[#-'*+\--9=?A-Z^-~]/),
  r = s(/\d/),
  o = s(/[\dA-Fa-f]/),
  a = s(/[!-/:-@[-`{-~]/),
  i = s(/\p{P}|\p{S}/u),
  u = s(/\s/);

 function s(e) {
  return function(n) {
   return null !== n && n > -1 && e.test(String.fromCharCode(n))
  }
 }
 e.s(["B", 0, n, "O", 0, t, "u", 0, l, "Q", 0, function(e) {
  return null !== e && (e < 32 || 127 === e)
 }, "U", 0, r, "t", 0, o, "c", 0, a, "d", 0, function(e) {
  return null !== e && e < -2
 }, "V", 0, function(e) {
  return null !== e && (e < 0 || 32 === e)
 }, "R", 0, function(e) {
  return -2 === e || -1 === e || 32 === e
 }, "L", 0, i, "m", 0, u])
}, 740964, 894168, 272898, e => {
 "use strict";
 var n = e.i(495338),
  t = e.i(403908);
 let l = /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,
  r = /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,
  o = {};

 function a(e, n) {
  return ((n || o).jsx ? r : l).test(e)
 }
 let i = /[ \t\n\f\r]/g;

 function u(e) {
  return "" === e.replace(i, "")
 }
 class s {
  constructor(e, n) {
   this.attribute = n, this.property = e
  }
 }
 s.prototype.attribute = "", s.prototype.booleanish = !1, s.prototype.boolean = !1, s.prototype.commaOrSpaceSeparated = !1, s.prototype.commaSeparated = !1, s.prototype.defined = !1, s.prototype.mustUseProperty = !1, s.prototype.number = !1, s.prototype.overloadedBoolean = !1, s.prototype.property = "", s.prototype.spaceSeparated = !1, s.prototype.space = void 0;
 let p = 0,
  c = v(),
  d = v(),
  f = v(),
  h = v(),
  m = v(),
  g = v(),
  y = v();

 function v() {
  return 2 ** ++p
 }
 e.s(["boolean", 0, c, "booleanish", 0, d, "commaOrSpaceSeparated", 0, y, "commaSeparated", 0, g, "number", 0, h, "overloadedBoolean", 0, f, "spaceSeparated", 0, m], 603286);
 var x = e.i(603286);
 let b = Object.keys(x);
 class w extends s {
  constructor(e, n, t, l) {
   var r, o, a, i, u;
   let s = -1;
   if (super(e, n), r = this, (o = l) && (r.space = o), "number" == typeof t)
    for (; ++s < b.length;) {
     let e = b[s];
     a = this, i = b[s], (u = (t & x[e]) === x[e]) && (a[i] = u)
    }
  }
 }

 function k(e) {
  return e.toLowerCase()
 }
 w.prototype.defined = !0;
 let C = /[A-Z]/g,
  S = /-[a-z]/g,
  D = /^data[-\w.:]+$/i;

 function P(e) {
  return "-" + e.toLowerCase()
 }

 function A(e) {
  return e.charAt(1).toUpperCase()
 }
 let O = {
  classId: "classID",
  dataType: "datatype",
  itemId: "itemID",
  strokeDashArray: "strokeDasharray",
  strokeDashOffset: "strokeDashoffset",
  strokeLineCap: "strokeLinecap",
  strokeLineJoin: "strokeLinejoin",
  strokeMiterLimit: "strokeMiterlimit",
  typeOf: "typeof",
  xLinkActuate: "xlinkActuate",
  xLinkArcRole: "xlinkArcrole",
  xLinkHref: "xlinkHref",
  xLinkRole: "xlinkRole",
  xLinkShow: "xlinkShow",
  xLinkTitle: "xlinkTitle",
  xLinkType: "xlinkType",
  xmlnsXLink: "xmlnsXlink"
 };
 class N {
  constructor(e, n, t) {
   this.normal = n, this.property = e, t && (this.space = t)
  }
 }

 function E(e, n) {
  let t = {},
   l = {};
  for (let n of e) Object.assign(t, n.property), Object.assign(l, n.normal);
  return new N(t, l, n)
 }

 function L(e) {
  let n = {},
   t = {};
  for (let [l, r] of Object.entries(e.properties)) {
   let o = new w(l, e.transform(e.attributes || {}, l), r, e.space);
   e.mustUseProperty && e.mustUseProperty.includes(l) && (o.mustUseProperty = !0), n[l] = o, t[k(l)] = l, t[k(o.attribute)] = l
  }
  return new N(n, t, e.space)
 }
 N.prototype.normal = {}, N.prototype.property = {}, N.prototype.space = void 0;
 let M = L({
  properties: {
   ariaActiveDescendant: null,
   ariaAtomic: d,
   ariaAutoComplete: null,
   ariaBusy: d,
   ariaChecked: d,
   ariaColCount: h,
   ariaColIndex: h,
   ariaColSpan: h,
   ariaControls: m,
   ariaCurrent: null,
   ariaDescribedBy: m,
   ariaDetails: null,
   ariaDisabled: d,
   ariaDropEffect: m,
   ariaErrorMessage: null,
   ariaExpanded: d,
   ariaFlowTo: m,
   ariaGrabbed: d,
   ariaHasPopup: null,
   ariaHidden: d,
   ariaInvalid: null,
   ariaKeyShortcuts: null,
   ariaLabel: null,
   ariaLabelledBy: m,
   ariaLevel: h,
   ariaLive: null,
   ariaModal: d,
   ariaMultiLine: d,
   ariaMultiSelectable: d,
   ariaOrientation: null,
   ariaOwns: m,
   ariaPlaceholder: null,
   ariaPosInSet: h,
   ariaPressed: d,
   ariaReadOnly: d,
   ariaRelevant: null,
   ariaRequired: d,
   ariaRoleDescription: m,
   ariaRowCount: h,
   ariaRowIndex: h,
   ariaRowSpan: h,
   ariaSelected: d,
   ariaSetSize: h,
   ariaSort: null,
   ariaValueMax: h,
   ariaValueMin: h,
   ariaValueNow: h,
   ariaValueText: null,
   role: null
  },
  transform: (e, n) => "role" === n ? n : "aria-" + n.slice(4).toLowerCase()
 });

 function T(e, n) {
  return n in e ? e[n] : n
 }

 function R(e, n) {
  return T(e, n.toLowerCase())
 }
 let j = L({
   attributes: {
    acceptcharset: "accept-charset",
    classname: "class",
    htmlfor: "for",
    httpequiv: "http-equiv"
   },
   mustUseProperty: ["checked", "multiple", "muted", "selected"],
   properties: {
    abbr: null,
    accept: g,
    acceptCharset: m,
    accessKey: m,
    action: null,
    allow: null,
    allowFullScreen: c,
    allowPaymentRequest: c,
    allowUserMedia: c,
    alpha: c,
    alt: null,
    as: null,
    async: c,
    autoCapitalize: null,
    autoComplete: m,
    autoFocus: c,
    autoPlay: c,
    blocking: m,
    capture: null,
    charSet: null,
    checked: c,
    cite: null,
    className: m,
    closedBy: null,
    colorSpace: null,
    cols: h,
    colSpan: h,
    command: null,
    commandFor: null,
    content: null,
    contentEditable: d,
    controls: c,
    controlsList: m,
    coords: h | g,
    crossOrigin: null,
    data: null,
    dateTime: null,
    decoding: null,
    default: c,
    defer: c,
    dir: null,
    dirName: null,
    disabled: c,
    download: f,
    draggable: d,
    encType: null,
    enterKeyHint: null,
    fetchPriority: null,
    form: null,
    formAction: null,
    formEncType: null,
    formMethod: null,
    formNoValidate: c,
    formTarget: null,
    headers: m,
    height: h,
    hidden: f,
    high: h,
    href: null,
    hrefLang: null,
    htmlFor: m,
    httpEquiv: m,
    id: null,
    imageSizes: null,
    imageSrcSet: null,
    inert: c,
    inputMode: null,
    integrity: null,
    is: null,
    isMap: c,
    itemId: null,
    itemProp: m,
    itemRef: m,
    itemScope: c,
    itemType: m,
    kind: null,
    label: null,
    lang: null,
    language: null,
    list: null,
    loading: null,
    loop: c,
    low: h,
    manifest: null,
    max: null,
    maxLength: h,
    media: null,
    method: null,
    min: null,
    minLength: h,
    multiple: c,
    muted: c,
    name: null,
    nonce: null,
    noModule: c,
    noValidate: c,
    onAbort: null,
    onAfterPrint: null,
    onAuxClick: null,
    onBeforeMatch: null,
    onBeforePrint: null,
    onBeforeToggle: null,
    onBeforeUnload: null,
    onBlur: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onContextLost: null,
    onContextMenu: null,
    onContextRestored: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFormData: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLanguageChange: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadEnd: null,
    onLoadStart: null,
    onMessage: null,
    onMessageError: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRejectionHandled: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onScrollEnd: null,
    onSecurityPolicyViolation: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onSlotChange: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnhandledRejection: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onWheel: null,
    open: c,
    optimum: h,
    pattern: null,
    ping: m,
    placeholder: null,
    playsInline: c,
    popover: null,
    popoverTarget: null,
    popoverTargetAction: null,
    poster: null,
    preload: null,
    readOnly: c,
    referrerPolicy: null,
    rel: m,
    required: c,
    reversed: c,
    rows: h,
    rowSpan: h,
    sandbox: m,
    scope: null,
    scoped: c,
    seamless: c,
    selected: c,
    shadowRootClonable: c,
    shadowRootCustomElementRegistry: c,
    shadowRootDelegatesFocus: c,
    shadowRootMode: null,
    shadowRootSerializable: c,
    shape: null,
    size: h,
    sizes: null,
    slot: null,
    span: h,
    spellCheck: d,
    src: null,
    srcDoc: null,
    srcLang: null,
    srcSet: null,
    start: h,
    step: null,
    style: null,
    tabIndex: h,
    target: null,
    title: null,
    translate: null,
    type: null,
    typeMustMatch: c,
    useMap: null,
    value: d,
    width: h,
    wrap: null,
    writingSuggestions: null,
    align: null,
    aLink: null,
    archive: m,
    axis: null,
    background: null,
    bgColor: null,
    border: h,
    borderColor: null,
    bottomMargin: h,
    cellPadding: null,
    cellSpacing: null,
    char: null,
    charOff: null,
    classId: null,
    clear: null,
    code: null,
    codeBase: null,
    codeType: null,
    color: null,
    compact: c,
    declare: c,
    event: null,
    face: null,
    frame: null,
    frameBorder: null,
    hSpace: h,
    leftMargin: h,
    link: null,
    longDesc: null,
    lowSrc: null,
    marginHeight: h,
    marginWidth: h,
    noResize: c,
    noHref: c,
    noShade: c,
    noWrap: c,
    object: null,
    profile: null,
    prompt: null,
    rev: null,
    rightMargin: h,
    rules: null,
    scheme: null,
    scrolling: d,
    standby: null,
    summary: null,
    text: null,
    topMargin: h,
    valueType: null,
    version: null,
    vAlign: null,
    vLink: null,
    vSpace: h,
    allowTransparency: null,
    autoCorrect: null,
    autoSave: null,
    credentialless: c,
    disablePictureInPicture: c,
    disableRemotePlayback: c,
    exportParts: g,
    part: m,
    prefix: null,
    property: null,
    results: h,
    security: null,
    unselectable: null
   },
   space: "html",
   transform: R
  }),
  U = L({
   attributes: {
    accentHeight: "accent-height",
    alignmentBaseline: "alignment-baseline",
    arabicForm: "arabic-form",
    baselineShift: "baseline-shift",
    capHeight: "cap-height",
    className: "class",
    clipPath: "clip-path",
    clipRule: "clip-rule",
    colorInterpolation: "color-interpolation",
    colorInterpolationFilters: "color-interpolation-filters",
    colorProfile: "color-profile",
    colorRendering: "color-rendering",
    crossOrigin: "crossorigin",
    dataType: "datatype",
    dominantBaseline: "dominant-baseline",
    enableBackground: "enable-background",
    fillOpacity: "fill-opacity",
    fillRule: "fill-rule",
    floodColor: "flood-color",
    floodOpacity: "flood-opacity",
    fontFamily: "font-family",
    fontSize: "font-size",
    fontSizeAdjust: "font-size-adjust",
    fontStretch: "font-stretch",
    fontStyle: "font-style",
    fontVariant: "font-variant",
    fontWeight: "font-weight",
    glyphName: "glyph-name",
    glyphOrientationHorizontal: "glyph-orientation-horizontal",
    glyphOrientationVertical: "glyph-orientation-vertical",
    hrefLang: "hreflang",
    horizAdvX: "horiz-adv-x",
    horizOriginX: "horiz-origin-x",
    horizOriginY: "horiz-origin-y",
    imageRendering: "image-rendering",
    letterSpacing: "letter-spacing",
    lightingColor: "lighting-color",
    markerEnd: "marker-end",
    markerMid: "marker-mid",
    markerStart: "marker-start",
    maskType: "mask-type",
    navDown: "nav-down",
    navDownLeft: "nav-down-left",
    navDownRight: "nav-down-right",
    navLeft: "nav-left",
    navNext: "nav-next",
    navPrev: "nav-prev",
    navRight: "nav-right",
    navUp: "nav-up",
    navUpLeft: "nav-up-left",
    navUpRight: "nav-up-right",
    onAbort: "onabort",
    onActivate: "onactivate",
    onAfterPrint: "onafterprint",
    onBeforePrint: "onbeforeprint",
    onBegin: "onbegin",
    onCancel: "oncancel",
    onCanPlay: "oncanplay",
    onCanPlayThrough: "oncanplaythrough",
    onChange: "onchange",
    onClick: "onclick",
    onClose: "onclose",
    onCopy: "oncopy",
    onCueChange: "oncuechange",
    onCut: "oncut",
    onDblClick: "ondblclick",
    onDrag: "ondrag",
    onDragEnd: "ondragend",
    onDragEnter: "ondragenter",
    onDragExit: "ondragexit",
    onDragLeave: "ondragleave",
    onDragOver: "ondragover",
    onDragStart: "ondragstart",
    onDrop: "ondrop",
    onDurationChange: "ondurationchange",
    onEmptied: "onemptied",
    onEnd: "onend",
    onEnded: "onended",
    onError: "onerror",
    onFocus: "onfocus",
    onFocusIn: "onfocusin",
    onFocusOut: "onfocusout",
    onHashChange: "onhashchange",
    onInput: "oninput",
    onInvalid: "oninvalid",
    onKeyDown: "onkeydown",
    onKeyPress: "onkeypress",
    onKeyUp: "onkeyup",
    onLoad: "onload",
    onLoadedData: "onloadeddata",
    onLoadedMetadata: "onloadedmetadata",
    onLoadStart: "onloadstart",
    onMessage: "onmessage",
    onMouseDown: "onmousedown",
    onMouseEnter: "onmouseenter",
    onMouseLeave: "onmouseleave",
    onMouseMove: "onmousemove",
    onMouseOut: "onmouseout",
    onMouseOver: "onmouseover",
    onMouseUp: "onmouseup",
    onMouseWheel: "onmousewheel",
    onOffline: "onoffline",
    onOnline: "ononline",
    onPageHide: "onpagehide",
    onPageShow: "onpageshow",
    onPaste: "onpaste",
    onPause: "onpause",
    onPlay: "onplay",
    onPlaying: "onplaying",
    onPopState: "onpopstate",
    onProgress: "onprogress",
    onRateChange: "onratechange",
    onRepeat: "onrepeat",
    onReset: "onreset",
    onResize: "onresize",
    onScroll: "onscroll",
    onSeeked: "onseeked",
    onSeeking: "onseeking",
    onSelect: "onselect",
    onShow: "onshow",
    onStalled: "onstalled",
    onStorage: "onstorage",
    onSubmit: "onsubmit",
    onSuspend: "onsuspend",
    onTimeUpdate: "ontimeupdate",
    onToggle: "ontoggle",
    onUnload: "onunload",
    onVolumeChange: "onvolumechange",
    onWaiting: "onwaiting",
    onZoom: "onzoom",
    overlinePosition: "overline-position",
    overlineThickness: "overline-thickness",
    paintOrder: "paint-order",
    panose1: "panose-1",
    pointerEvents: "pointer-events",
    referrerPolicy: "referrerpolicy",
    renderingIntent: "rendering-intent",
    shapeRendering: "shape-rendering",
    stopColor: "stop-color",
    stopOpacity: "stop-opacity",
    strikethroughPosition: "strikethrough-position",
    strikethroughThickness: "strikethrough-thickness",
    strokeDashArray: "stroke-dasharray",
    strokeDashOffset: "stroke-dashoffset",
    strokeLineCap: "stroke-linecap",
    strokeLineJoin: "stroke-linejoin",
    strokeMiterLimit: "stroke-miterlimit",
    strokeOpacity: "stroke-opacity",
    strokeWidth: "stroke-width",
    tabIndex: "tabindex",
    textAnchor: "text-anchor",
    textDecoration: "text-decoration",
    textRendering: "text-rendering",
    transformOrigin: "transform-origin",
    typeOf: "typeof",
    underlinePosition: "underline-position",
    underlineThickness: "underline-thickness",
    unicodeBidi: "unicode-bidi",
    unicodeRange: "unicode-range",
    unitsPerEm: "units-per-em",
    vAlphabetic: "v-alphabetic",
    vHanging: "v-hanging",
    vIdeographic: "v-ideographic",
    vMathematical: "v-mathematical",
    vectorEffect: "vector-effect",
    vertAdvY: "vert-adv-y",
    vertOriginX: "vert-origin-x",
    vertOriginY: "vert-origin-y",
    wordSpacing: "word-spacing",
    writingMode: "writing-mode",
    xHeight: "x-height",
    playbackOrder: "playbackorder",
    timelineBegin: "timelinebegin"
   },
   properties: {
    about: y,
    accentHeight: h,
    accumulate: null,
    additive: null,
    alignmentBaseline: null,
    alphabetic: h,
    amplitude: h,
    arabicForm: null,
    ascent: h,
    attributeName: null,
    attributeType: null,
    azimuth: h,
    bandwidth: null,
    baselineShift: null,
    baseFrequency: null,
    baseProfile: null,
    bbox: null,
    begin: null,
    bias: h,
    by: null,
    calcMode: null,
    capHeight: h,
    className: m,
    clip: null,
    clipPath: null,
    clipPathUnits: null,
    clipRule: null,
    color: null,
    colorInterpolation: null,
    colorInterpolationFilters: null,
    colorProfile: null,
    colorRendering: null,
    content: null,
    contentScriptType: null,
    contentStyleType: null,
    crossOrigin: null,
    cursor: null,
    cx: null,
    cy: null,
    d: null,
    dataType: null,
    defaultAction: null,
    descent: h,
    diffuseConstant: h,
    direction: null,
    display: null,
    dur: null,
    divisor: h,
    dominantBaseline: null,
    download: c,
    dx: null,
    dy: null,
    edgeMode: null,
    editable: null,
    elevation: h,
    enableBackground: null,
    end: null,
    event: null,
    exponent: h,
    externalResourcesRequired: null,
    fill: null,
    fillOpacity: h,
    fillRule: null,
    filter: null,
    filterRes: null,
    filterUnits: null,
    floodColor: null,
    floodOpacity: null,
    focusable: null,
    focusHighlight: null,
    fontFamily: null,
    fontSize: null,
    fontSizeAdjust: null,
    fontStretch: null,
    fontStyle: null,
    fontVariant: null,
    fontWeight: null,
    format: null,
    fr: null,
    from: null,
    fx: null,
    fy: null,
    g1: g,
    g2: g,
    glyphName: g,
    glyphOrientationHorizontal: null,
    glyphOrientationVertical: null,
    glyphRef: null,
    gradientTransform: null,
    gradientUnits: null,
    handler: null,
    hanging: h,
    hatchContentUnits: null,
    hatchUnits: null,
    height: null,
    href: null,
    hrefLang: null,
    horizAdvX: h,
    horizOriginX: h,
    horizOriginY: h,
    id: null,
    ideographic: h,
    imageRendering: null,
    initialVisibility: null,
    in: null,
    in2: null,
    intercept: h,
    k: h,
    k1: h,
    k2: h,
    k3: h,
    k4: h,
    kernelMatrix: y,
    kernelUnitLength: null,
    keyPoints: null,
    keySplines: null,
    keyTimes: null,
    kerning: null,
    lang: null,
    lengthAdjust: null,
    letterSpacing: null,
    lightingColor: null,
    limitingConeAngle: h,
    local: null,
    markerEnd: null,
    markerMid: null,
    markerStart: null,
    markerHeight: null,
    markerUnits: null,
    markerWidth: null,
    mask: null,
    maskContentUnits: null,
    maskType: null,
    maskUnits: null,
    mathematical: null,
    max: null,
    media: null,
    mediaCharacterEncoding: null,
    mediaContentEncodings: null,
    mediaSize: h,
    mediaTime: null,
    method: null,
    min: null,
    mode: null,
    name: null,
    navDown: null,
    navDownLeft: null,
    navDownRight: null,
    navLeft: null,
    navNext: null,
    navPrev: null,
    navRight: null,
    navUp: null,
    navUpLeft: null,
    navUpRight: null,
    numOctaves: null,
    observer: null,
    offset: null,
    onAbort: null,
    onActivate: null,
    onAfterPrint: null,
    onBeforePrint: null,
    onBegin: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnd: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFocusIn: null,
    onFocusOut: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadStart: null,
    onMessage: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onMouseWheel: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRepeat: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onShow: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onZoom: null,
    opacity: null,
    operator: null,
    order: null,
    orient: null,
    orientation: null,
    origin: null,
    overflow: null,
    overlay: null,
    overlinePosition: h,
    overlineThickness: h,
    paintOrder: null,
    panose1: null,
    path: null,
    pathLength: h,
    patternContentUnits: null,
    patternTransform: null,
    patternUnits: null,
    phase: null,
    ping: m,
    pitch: null,
    playbackOrder: null,
    pointerEvents: null,
    points: null,
    pointsAtX: h,
    pointsAtY: h,
    pointsAtZ: h,
    preserveAlpha: null,
    preserveAspectRatio: null,
    primitiveUnits: null,
    propagate: null,
    property: y,
    r: null,
    radius: null,
    referrerPolicy: null,
    refX: null,
    refY: null,
    rel: y,
    rev: y,
    renderingIntent: null,
    repeatCount: null,
    repeatDur: null,
    requiredExtensions: y,
    requiredFeatures: y,
    requiredFonts: y,
    requiredFormats: y,
    resource: null,
    restart: null,
    result: null,
    rotate: null,
    rx: null,
    ry: null,
    scale: null,
    seed: null,
    shapeRendering: null,
    side: null,
    slope: null,
    snapshotTime: null,
    specularConstant: h,
    specularExponent: h,
    spreadMethod: null,
    spacing: null,
    startOffset: null,
    stdDeviation: null,
    stemh: null,
    stemv: null,
    stitchTiles: null,
    stopColor: null,
    stopOpacity: null,
    strikethroughPosition: h,
    strikethroughThickness: h,
    string: null,
    stroke: null,
    strokeDashArray: y,
    strokeDashOffset: null,
    strokeLineCap: null,
    strokeLineJoin: null,
    strokeMiterLimit: h,
    strokeOpacity: h,
    strokeWidth: null,
    style: null,
    surfaceScale: h,
    syncBehavior: null,
    syncBehaviorDefault: null,
    syncMaster: null,
    syncTolerance: null,
    syncToleranceDefault: null,
    systemLanguage: y,
    tabIndex: h,
    tableValues: null,
    target: null,
    targetX: h,
    targetY: h,
    textAnchor: null,
    textDecoration: null,
    textRendering: null,
    textLength: null,
    timelineBegin: null,
    title: null,
    transformBehavior: null,
    type: null,
    typeOf: y,
    to: null,
    transform: null,
    transformOrigin: null,
    u1: null,
    u2: null,
    underlinePosition: h,
    underlineThickness: h,
    unicode: null,
    unicodeBidi: null,
    unicodeRange: null,
    unitsPerEm: h,
    values: null,
    vAlphabetic: h,
    vMathematical: h,
    vectorEffect: null,
    vHanging: h,
    vIdeographic: h,
    version: null,
    vertAdvY: h,
    vertOriginX: h,
    vertOriginY: h,
    viewBox: null,
    viewTarget: null,
    visibility: null,
    width: null,
    widths: null,
    wordSpacing: null,
    writingMode: null,
    x: null,
    x1: null,
    x2: null,
    xChannelSelector: null,
    xHeight: h,
    y: null,
    y1: null,
    y2: null,
    yChannelSelector: null,
    z: null,
    zoomAndPan: null
   },
   space: "svg",
   transform: T
  }),
  I = L({
   properties: {
    xLinkActuate: null,
    xLinkArcRole: null,
    xLinkHref: null,
    xLinkRole: null,
    xLinkShow: null,
    xLinkTitle: null,
    xLinkType: null
   },
   space: "xlink",
   transform: (e, n) => "xlink:" + n.slice(5).toLowerCase()
  }),
  B = L({
   attributes: {
    xmlnsxlink: "xmlns:xlink"
   },
   properties: {
    xmlnsXLink: null,
    xmlns: null
   },
   space: "xmlns",
   transform: R
  }),
  z = L({
   properties: {
    xmlBase: null,
    xmlLang: null,
    xmlSpace: null
   },
   space: "xml",
   transform: (e, n) => "xml:" + n.slice(3).toLowerCase()
  }),
  F = E([M, j, I, B, z], "html"),
  H = E([M, U, I, B, z], "svg");
 var V = e.i(237925),
  _ = e.i(339842);
 let K = W("end"),
  q = W("start");

 function W(e) {
  return function(n) {
   let t = n && n.position && n.position[e] || {};
   if ("number" == typeof t.line && t.line > 0 && "number" == typeof t.column && t.column > 0) return {
    line: t.line,
    column: t.column,
    offset: "number" == typeof t.offset && t.offset > -1 ? t.offset : void 0
   }
  }
 }

 function X(e) {
  let n = q(e),
   t = K(e);
  if (n && t) return {
   start: n,
   end: t
  }
 }
 e.s(["s", 0, K, "G", 0, q, "B", 0, X], 894168);
 var $ = e.i(200598);
 let J = {}.hasOwnProperty,
  Z = new Map,
  Y = /[A-Z]/g,
  G = new Set(["table", "tbody", "thead", "tfoot", "tr"]),
  Q = new Set(["td", "th"]),
  ee = "https://github.com/syntax-tree/hast-util-to-jsx-runtime";

 function en(e, l, r) {
  var o, a, i, p, c, d, f, h, m;
  let g, y, v, x, b, N, E, L, M, T, R;
  return "element" === l.type ? (o = e, a = l, i = r, y = g = o.schema, "svg" === a.tagName.toLowerCase() && "html" === g.space && (o.schema = H), o.ancestors.push(a), v = eo(o, a.tagName, !1), x = function(e, n) {
   let l, r, o = {};
   for (r in n.properties)
    if ("children" !== r && J.call(n.properties, r)) {
     let a = function(e, n, l) {
      let r = function(e, n) {
       let t = k(n),
        l = n,
        r = s;
       if (t in e.normal) return e.property[e.normal[t]];
       if (t.length > 4 && "data" === t.slice(0, 4) && D.test(n)) {
        if ("-" === n.charAt(4)) {
         let e = n.slice(5).replace(S, A);
         l = "data" + e.charAt(0).toUpperCase() + e.slice(1)
        } else {
         let e = n.slice(4);
         if (!S.test(e)) {
          let t = e.replace(C, P);
          "-" !== t.charAt(0) && (t = "-" + t), n = "data" + t
         }
        }
        r = w
       }
       return new r(l, n)
      }(e.schema, n);
      if (!(null == l || "number" == typeof l && Number.isNaN(l))) {
       if (Array.isArray(l) && (l = r.commaSeparated ? (0, t.b)(l) : (0, V.b)(l)), "style" === r.property) {
        let n = "object" == typeof l ? l : function(e, n) {
         try {
          return (0, _.default)(n, {
           reactCompat: !0
          })
         } catch (t) {
          if (e.ignoreInvalidStyle) return {};
          let n = new $.f("Cannot parse `style` attribute", {
           ancestors: e.ancestors,
           cause: t,
           ruleId: "style",
           source: "hast-util-to-jsx-runtime"
          });
          throw n.file = e.filePath || void 0, n.url = ee + "#cannot-parse-style-attribute", n
         }
        }(e, String(l));
        return "css" === e.stylePropertyNameCase && (n = function(e) {
         let n, t = {};
         for (n in e) J.call(e, n) && (t[function(e) {
          let n = e.replace(Y, ei);
          return "ms-" === n.slice(0, 3) && (n = "-" + n), n
         }(n)] = e[n]);
         return t
        }(n)), ["style", n]
       }
       return ["react" === e.elementAttributeNameCase && r.space ? O[r.property] || r.property : r.attribute, l]
      }
     }(e, r, n.properties[r]);
     if (a) {
      let [t, r] = a;
      e.tableCellAlignToStyle && "align" === t && "string" == typeof r && Q.has(n.tagName) ? l = r : o[t] = r
     }
    } return l && ((o.style || (o.style = {}))["css" === e.stylePropertyNameCase ? "text-align" : "textAlign"] = l), o
  }(o, a), b = er(o, a), G.has(a.tagName) && (b = b.filter(function(e) {
   return "string" != typeof e || !("object" == typeof e ? "text" === e.type && u(e.value) : u(e))
  })), et(o, x, v, a), el(x, b), o.ancestors.pop(), o.schema = g, o.create(a, v, x, i)) : "mdxFlowExpression" === l.type || "mdxTextExpression" === l.type ? function(e, t) {
   if (t.data && t.data.estree && e.evaluater) {
    let l = t.data.estree.body[0];
    return (0, n.N)("ExpressionStatement" === l.type), e.evaluater.evaluateExpression(l.expression)
   }
   ea(e, t.position)
  }(e, l) : "mdxJsxFlowElement" === l.type || "mdxJsxTextElement" === l.type ? (p = e, c = l, d = r, E = N = p.schema, "svg" === c.name && "html" === N.space && (p.schema = H), p.ancestors.push(c), L = null === c.name ? p.Fragment : eo(p, c.name, !0), M = function(e, t) {
   let l = {};
   for (let r of t.attributes)
    if ("mdxJsxExpressionAttribute" === r.type)
     if (r.data && r.data.estree && e.evaluater) {
      let t = r.data.estree.body[0];
      (0, n.N)("ExpressionStatement" === t.type);
      let o = t.expression;
      (0, n.N)("ObjectExpression" === o.type);
      let a = o.properties[0];
      (0, n.N)("SpreadElement" === a.type), Object.assign(l, e.evaluater.evaluateExpression(a.argument))
     } else ea(e, t.position);
   else {
    let o, a = r.name;
    if (r.value && "object" == typeof r.value)
     if (r.value.data && r.value.data.estree && e.evaluater) {
      let t = r.value.data.estree.body[0];
      (0, n.N)("ExpressionStatement" === t.type), o = e.evaluater.evaluateExpression(t.expression)
     } else ea(e, t.position);
    else o = null === r.value || r.value;
    l[a] = o
   }
   return l
  }(p, c), T = er(p, c), et(p, M, L, c), el(M, T), p.ancestors.pop(), p.schema = N, p.create(c, L, M, d)) : "mdxjsEsm" === l.type ? function(e, n) {
   if (n.data && n.data.estree && e.evaluater) return e.evaluater.evaluateProgram(n.data.estree);
   ea(e, n.position)
  }(e, l) : "root" === l.type ? (f = e, h = l, m = r, el(R = {}, er(f, h)), f.create(h, f.Fragment, R, m)) : "text" === l.type ? l.value : void 0
 }

 function et(e, n, t, l) {
  "string" != typeof t && t !== e.Fragment && e.passNode && (n.node = l)
 }

 function el(e, n) {
  if (n.length > 0) {
   let t = n.length > 1 ? n : n[0];
   t && (e.children = t)
  }
 }

 function er(e, n) {
  let t = [],
   l = -1,
   r = e.passKeys ? new Map : Z;
  for (; ++l < n.children.length;) {
   let o, a = n.children[l];
   if (e.passKeys) {
    let e = "element" === a.type ? a.tagName : "mdxJsxFlowElement" === a.type || "mdxJsxTextElement" === a.type ? a.name : void 0;
    if (e) {
     let n = r.get(e) || 0;
     o = e + "-" + n, r.set(e, n + 1)
    }
   }
   let i = en(e, a, o);
   void 0 !== i && t.push(i)
  }
  return t
 }

 function eo(e, t, l) {
  let r;
  if (l)
   if (t.includes(".")) {
    let e, l = t.split("."),
     o = -1;
    for (; ++o < l.length;) {
     let n = a(l[o]) ? {
      type: "Identifier",
      name: l[o]
     } : {
      type: "Literal",
      value: l[o]
     };
     e = e ? {
      type: "MemberExpression",
      object: e,
      property: n,
      computed: !!(o && "Literal" === n.type),
      optional: !1
     } : n
    }(0, n.N)(e, "always a result"), r = e
   } else r = a(t) && !/^[a-z]/.test(t) ? {
    type: "Identifier",
    name: t
   } : {
    type: "Literal",
    value: t
   };
  else r = {
   type: "Literal",
   value: t
  };
  if ("Literal" === r.type) {
   let n = r.value;
   return J.call(e.components, n) ? e.components[n] : n
  }
  if (e.evaluater) return e.evaluater.evaluateExpression(r);
  ea(e)
 }

 function ea(e, n) {
  let t = new $.f("Cannot handle MDX estrees without `createEvaluater`", {
   ancestors: e.ancestors,
   place: n,
   ruleId: "mdx-estree",
   source: "hast-util-to-jsx-runtime"
  });
  throw t.file = e.filePath || void 0, t.url = ee + "#cannot-handle-mdx-estrees-without-createevaluater", t
 }

 function ei(e) {
  return "-" + e.toLowerCase()
 }
 let eu = {
  action: ["form"],
  cite: ["blockquote", "del", "ins", "q"],
  data: ["object"],
  formAction: ["button", "input"],
  href: ["a", "area", "base", "link"],
  icon: ["menuitem"],
  itemId: null,
  manifest: ["html"],
  ping: ["a", "area"],
  poster: ["video"],
  src: ["audio", "embed", "iframe", "img", "input", "script", "source", "track", "video"]
 };
 var es = e.i(888009);
 e.i(146524);
 var ep = e.i(101408);
 let ec = "object" == typeof self ? self : globalThis,
  ed = e => {
   var n;
   let t, l;
   return (n = new Map, t = (e, t) => (n.set(t, e), e), l = r => {
    if (n.has(r)) return n.get(r);
    let [o, a] = e[r];
    switch (o) {
     case 0:
     case -1:
      return t(a, r);
     case 1: {
      let e = t([], r);
      for (let n of a) e.push(l(n));
      return e
     }
     case 2: {
      let e = t({}, r);
      for (let [n, t] of a) e[l(n)] = l(t);
      return e
     }
     case 3:
      return t(new Date(a), r);
     case 4: {
      let {
       source: e,
       flags: n
      } = a;
      return t(new RegExp(e, n), r)
     }
     case 5: {
      let e = t(new Map, r);
      for (let [n, t] of a) e.set(l(n), l(t));
      return e
     }
     case 6: {
      let e = t(new Set, r);
      for (let n of a) e.add(l(n));
      return e
     }
     case 7: {
      let {
       name: e,
       message: n
      } = a;
      return t(new ec[e](n), r)
     }
     case 8:
      return t(BigInt(a), r);
     case "BigInt":
      return t(Object(BigInt(a)), r);
     case "ArrayBuffer":
      return t(new Uint8Array(a).buffer, a);
     case "DataView": {
      let {
       buffer: e
      } = new Uint8Array(a);
      return t(new DataView(e), a)
     }
    }
    return t(new ec[o](a), r)
   })(0)
  },
  {
   toString: ef
  } = {},
  {
   keys: eh
  } = Object,
  em = e => {
   let n = typeof e;
   if ("object" !== n || !e) return [0, n];
   let t = ef.call(e).slice(8, -1);
   switch (t) {
    case "Array":
     return [1, ""];
    case "Object":
     return [2, ""];
    case "Date":
     return [3, ""];
    case "RegExp":
     return [4, ""];
    case "Map":
     return [5, ""];
    case "Set":
     return [6, ""];
    case "DataView":
     return [1, t]
   }
   return t.includes("Array") ? [1, t] : t.includes("Error") ? [7, t] : [2, t]
  },
  eg = ([e, n]) => 0 === e && ("function" === n || "symbol" === n),
  ey = (e, {
   json: n,
   lossy: t
  } = {}) => {
   var l, r, o;
   let a, i, u = [];
   return (l = !(n || t), r = !!n, o = new Map, a = (e, n) => {
    let t = u.push(e) - 1;
    return o.set(n, t), t
   }, i = e => {
    if (o.has(e)) return o.get(e);
    let [n, t] = em(e);
    switch (n) {
     case 0: {
      let r = e;
      switch (t) {
       case "bigint":
        n = 8, r = e.toString();
        break;
       case "function":
       case "symbol":
        if (l) throw TypeError("unable to serialize " + t);
        r = null;
        break;
       case "undefined":
        return a([-1], e)
      }
      return a([n, r], e)
     }
     case 1: {
      if (t) {
       let n = e;
       return "DataView" === t ? n = new Uint8Array(e.buffer) : "ArrayBuffer" === t && (n = new Uint8Array(e)), a([t, [...n]], e)
      }
      let l = [],
       r = a([n, l], e);
      for (let n of e) l.push(i(n));
      return r
     }
     case 2: {
      if (t) switch (t) {
       case "BigInt":
        return a([t, e.toString()], e);
       case "Boolean":
       case "Number":
       case "String":
        return a([t, e.valueOf()], e)
      }
      if (r && "toJSON" in e) return i(e.toJSON());
      let o = [],
       u = a([n, o], e);
      for (let n of eh(e))(l || !eg(em(e[n]))) && o.push([i(n), i(e[n])]);
      return u
     }
     case 3:
      return a([n, e.toISOString()], e);
     case 4: {
      let {
       source: t,
       flags: l
      } = e;
      return a([n, {
       source: t,
       flags: l
      }], e)
     }
     case 5: {
      let t = [],
       r = a([n, t], e);
      for (let [n, r] of e)(l || !(eg(em(n)) || eg(em(r)))) && t.push([i(n), i(r)]);
      return r
     }
     case 6: {
      let t = [],
       r = a([n, t], e);
      for (let n of e)(l || !eg(em(n))) && t.push(i(n));
      return r
     }
    }
    let {
     message: u
    } = e;
    return a([n, {
     name: t,
     message: u
    }], e)
   })(e), u
  },
  ev = "function" == typeof structuredClone ? (e, n) => n && ("json" in n || "lossy" in n) ? ed(ey(e, n)) : structuredClone(e) : (e, n) => ed(ey(e, n));
 e.s(["f", 0, ev], 272898);
 var ex = e.i(111897);

 function eb(e) {
  let n = [],
   t = -1,
   l = 0,
   r = 0;
  for (; ++t < e.length;) {
   let o = e.charCodeAt(t),
    a = "";
   if (37 === o && (0, ex.O)(e.charCodeAt(t + 1)) && (0, ex.O)(e.charCodeAt(t + 2))) r = 2;
   else if (o < 128) /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o)) || (a = String.fromCharCode(o));
   else if (o > 55295 && o < 57344) {
    let n = e.charCodeAt(t + 1);
    o < 56320 && n > 56319 && n < 57344 ? (a = String.fromCharCode(o, n), r = 1) : a = "�"
   } else a = String.fromCharCode(o);
   a && (n.push(e.slice(l, t), encodeURIComponent(a)), l = t + r + 1, a = ""), r && (t += r, r = 0)
  }
  return n.join("") + e.slice(l)
 }

 function ew(e, n) {
  let t = [{
   type: "text",
   value: "↩"
  }];
  return n > 1 && t.push({
   type: "element",
   tagName: "sup",
   properties: {},
   children: [{
    type: "text",
    value: String(n)
   }]
  }), t
 }

 function ek(e, n) {
  return "Back to reference " + (e + 1) + (n > 1 ? "-" + n : "")
 }
 var eC = e.i(481062);

 function eS(e, n) {
  let t = n.referenceType,
   l = "]";
  if ("collapsed" === t ? l += "[]" : "full" === t && (l += "[" + (n.label || n.identifier) + "]"), "imageReference" === n.type) return [{
   type: "text",
   value: "![" + n.alt + l
  }];
  let r = e.all(n),
   o = r[0];
  o && "text" === o.type ? o.value = "[" + o.value : r.unshift({
   type: "text",
   value: "["
  });
  let a = r[r.length - 1];
  return a && "text" === a.type ? a.value += l : r.push({
   type: "text",
   value: l
  }), r
 }

 function eD(e) {
  let n = e.spread;
  return null == n ? e.children.length > 1 : n
 }

 function eP(e, n, t) {
  let l = 0,
   r = e.length;
  if (n) {
   let n = e.codePointAt(l);
   for (; 9 === n || 32 === n;) l++, n = e.codePointAt(l)
  }
  if (t) {
   let n = e.codePointAt(r - 1);
   for (; 9 === n || 32 === n;) r--, n = e.codePointAt(r - 1)
  }
  return r > l ? e.slice(l, r) : ""
 }
 let eA = {
  blockquote: function(e, n) {
   let t = {
    type: "element",
    tagName: "blockquote",
    properties: {},
    children: e.wrap(e.all(n), !0)
   };
   return e.patch(n, t), e.applyData(n, t)
  },
  break: function(e, n) {
   let t = {
    type: "element",
    tagName: "br",
    properties: {},
    children: []
   };
   return e.patch(n, t), [e.applyData(n, t), {
    type: "text",
    value: "\n"
   }]
  },
  code: function(e, n) {
   let t = n.value ? n.value + "\n" : "",
    l = {},
    r = n.lang ? n.lang.split(/\s+/) : [];
   r.length > 0 && (l.className = ["language-" + r[0]]);
   let o = {
    type: "element",
    tagName: "code",
    properties: l,
    children: [{
     type: "text",
     value: t
    }]
   };
   return n.meta && (o.data = {
    meta: n.meta
   }), e.patch(n, o), o = {
    type: "element",
    tagName: "pre",
    properties: {},
    children: [o = e.applyData(n, o)]
   }, e.patch(n, o), o
  },
  delete: function(e, n) {
   let t = {
    type: "element",
    tagName: "del",
    properties: {},
    children: e.all(n)
   };
   return e.patch(n, t), e.applyData(n, t)
  },
  emphasis: function(e, n) {
   let t = {
    type: "element",
    tagName: "em",
    properties: {},
    children: e.all(n)
   };
   return e.patch(n, t), e.applyData(n, t)
  },
  footnoteReference: function(e, n) {
   let t, l = "string" == typeof e.options.clobberPrefix ? e.options.clobberPrefix : "user-content-",
    r = String(n.identifier).toUpperCase(),
    o = eb(r.toLowerCase()),
    a = e.footnoteOrder.indexOf(r),
    i = e.footnoteCounts.get(r);
   void 0 === i ? (i = 0, e.footnoteOrder.push(r), t = e.footnoteOrder.length) : t = a + 1, i += 1, e.footnoteCounts.set(r, i);
   let u = {
    type: "element",
    tagName: "a",
    properties: {
     href: "#" + l + "fn-" + o,
     id: l + "fnref-" + o + (i > 1 ? "-" + i : ""),
     dataFootnoteRef: !0,
     ariaDescribedBy: ["footnote-label"]
    },
    children: [{
     type: "text",
     value: String(t)
    }]
   };
   e.patch(n, u);
   let s = {
    type: "element",
    tagName: "sup",
    properties: {},
    children: [u]
   };
   return e.patch(n, s), e.applyData(n, s)
  },
  heading: function(e, n) {
   let t = {
    type: "element",
    tagName: "h" + n.depth,
    properties: {},
    children: e.all(n)
   };
   return e.patch(n, t), e.applyData(n, t)
  },
  html: function(e, n) {
   if (e.options.allowDangerousHtml) {
    let t = {
     type: "raw",
     value: n.value
    };
    return e.patch(n, t), e.applyData(n, t)
   }
  },
  imageReference: function(e, n) {
   let t = String(n.identifier).toUpperCase(),
    l = e.definitionById.get(t);
   if (!l) return eS(e, n);
   let r = {
    src: eb(l.url || ""),
    alt: n.alt
   };
   null !== l.title && void 0 !== l.title && (r.title = l.title);
   let o = {
    type: "element",
    tagName: "img",
    properties: r,
    children: []
   };
   return e.patch(n, o), e.applyData(n, o)
  },
  image: function(e, n) {
   let t = {
    src: eb(n.url)
   };
   null !== n.alt && void 0 !== n.alt && (t.alt = n.alt), null !== n.title && void 0 !== n.title && (t.title = n.title);
   let l = {
    type: "element",
    tagName: "img",
    properties: t,
    children: []
   };
   return e.patch(n, l), e.applyData(n, l)
  },
  inlineCode: function(e, n) {
   let t = {
    type: "text",
    value: n.value.replace(/\r?\n|\r/g, " ")
   };
   e.patch(n, t);
   let l = {
    type: "element",
    tagName: "code",
    properties: {},
    children: [t]
   };
   return e.patch(n, l), e.applyData(n, l)
  },
  linkReference: function(e, n) {
   let t = String(n.identifier).toUpperCase(),
    l = e.definitionById.get(t);
   if (!l) return eS(e, n);
   let r = {
    href: eb(l.url || "")
   };
   null !== l.title && void 0 !== l.title && (r.title = l.title);
   let o = {
    type: "element",
    tagName: "a",
    properties: r,
    children: e.all(n)
   };
   return e.patch(n, o), e.applyData(n, o)
  },
  link: function(e, n) {
   let t = {
    href: eb(n.url)
   };
   null !== n.title && void 0 !== n.title && (t.title = n.title);
   let l = {
    type: "element",
    tagName: "a",
    properties: t,
    children: e.all(n)
   };
   return e.patch(n, l), e.applyData(n, l)
  },
  listItem: function(e, n, t) {
   let l = e.all(n),
    r = t ? function(e) {
     let n = !1;
     if ("list" === e.type) {
      n = e.spread || !1;
      let t = e.children,
       l = -1;
      for (; !n && ++l < t.length;) n = eD(t[l])
     }
     return n
    }(t) : eD(n),
    o = {},
    a = [];
   if ("boolean" == typeof n.checked) {
    let e, t = l[0];
    t && "element" === t.type && "p" === t.tagName ? e = t : (e = {
     type: "element",
     tagName: "p",
     properties: {},
     children: []
    }, l.unshift(e)), e.children.length > 0 && e.children.unshift({
     type: "text",
     value: " "
    }), e.children.unshift({
     type: "element",
     tagName: "input",
     properties: {
      type: "checkbox",
      checked: n.checked,
      disabled: !0
     },
     children: []
    }), o.className = ["task-list-item"]
   }
   let i = -1;
   for (; ++i < l.length;) {
    let e = l[i];
    (r || 0 !== i || "element" !== e.type || "p" !== e.tagName) && a.push({
     type: "text",
     value: "\n"
    }), "element" !== e.type || "p" !== e.tagName || r ? a.push(e) : a.push(...e.children)
   }
   let u = l[l.length - 1];
   u && (r || "element" !== u.type || "p" !== u.tagName) && a.push({
    type: "text",
    value: "\n"
   });
   let s = {
    type: "element",
    tagName: "li",
    properties: o,
    children: a
   };
   return e.patch(n, s), e.applyData(n, s)
  },
  list: function(e, n) {
   let t = {},
    l = e.all(n),
    r = -1;
   for ("number" == typeof n.start && 1 !== n.start && (t.start = n.start); ++r < l.length;) {
    let e = l[r];
    if ("element" === e.type && "li" === e.tagName && e.properties && Array.isArray(e.properties.className) && e.properties.className.includes("task-list-item")) {
     t.className = ["contains-task-list"];
     break
    }
   }
   let o = {
    type: "element",
    tagName: n.ordered ? "ol" : "ul",
    properties: t,
    children: e.wrap(l, !0)
   };
   return e.patch(n, o), e.applyData(n, o)
  },
  paragraph: function(e, n) {
   let t = {
    type: "element",
    tagName: "p",
    properties: {},
    children: e.all(n)
   };
   return e.patch(n, t), e.applyData(n, t)
  },
  root: function(e, n) {
   let t = {
    type: "root",
    children: e.wrap(e.all(n))
   };
   return e.patch(n, t), e.applyData(n, t)
  },
  strong: function(e, n) {
   let t = {
    type: "element",
    tagName: "strong",
    properties: {},
    children: e.all(n)
   };
   return e.patch(n, t), e.applyData(n, t)
  },
  table: function(e, n) {
   let t = e.all(n),
    l = t.shift(),
    r = [];
   if (l) {
    let t = {
     type: "element",
     tagName: "thead",
     properties: {},
     children: e.wrap([l], !0)
    };
    e.patch(n.children[0], t), r.push(t)
   }
   if (t.length > 0) {
    let l = {
      type: "element",
      tagName: "tbody",
      properties: {},
      children: e.wrap(t, !0)
     },
     o = q(n.children[1]),
     a = K(n.children[n.children.length - 1]);
    o && a && (l.position = {
     start: o,
     end: a
    }), r.push(l)
   }
   let o = {
    type: "element",
    tagName: "table",
    properties: {},
    children: e.wrap(r, !0)
   };
   return e.patch(n, o), e.applyData(n, o)
  },
  tableCell: function(e, n) {
   let t = {
    type: "element",
    tagName: "td",
    properties: {},
    children: e.all(n)
   };
   return e.patch(n, t), e.applyData(n, t)
  },
  tableRow: function(e, n, t) {
   let l = t ? t.children : void 0,
    r = 0 === (l ? l.indexOf(n) : 1) ? "th" : "td",
    o = t && "table" === t.type ? t.align : void 0,
    a = o ? o.length : n.children.length,
    i = -1,
    u = [];
   for (; ++i < a;) {
    let t = n.children[i],
     l = {},
     a = o ? o[i] : void 0;
    a && (l.align = a);
    let s = {
     type: "element",
     tagName: r,
     properties: l,
     children: []
    };
    t && (s.children = e.all(t), e.patch(t, s), s = e.applyData(t, s)), u.push(s)
   }
   let s = {
    type: "element",
    tagName: "tr",
    properties: {},
    children: e.wrap(u, !0)
   };
   return e.patch(n, s), e.applyData(n, s)
  },
  text: function(e, n) {
   let t = {
    type: "text",
    value: function(e) {
     let n = String(e),
      t = /\r?\n|\r/g,
      l = t.exec(n),
      r = 0,
      o = [];
     for (; l;) o.push(eP(n.slice(r, l.index), r > 0, !0), l[0]), r = l.index + l[0].length, l = t.exec(n);
     return o.push(eP(n.slice(r), r > 0, !1)), o.join("")
    }(String(n.value))
   };
   return e.patch(n, t), e.applyData(n, t)
  },
  thematicBreak: function(e, n) {
   let t = {
    type: "element",
    tagName: "hr",
    properties: {},
    children: []
   };
   return e.patch(n, t), e.applyData(n, t)
  },
  toml: eO,
  yaml: eO,
  definition: eO,
  footnoteDefinition: eO
 };

 function eO() {}
 let eN = {}.hasOwnProperty,
  eE = {};

 function eL(e, n) {
  e.position && (n.position = X(e))
 }

 function eM(e, n) {
  let t = n;
  if (e && e.data) {
   let n = e.data.hName,
    l = e.data.hChildren,
    r = e.data.hProperties;
   "string" == typeof n && ("element" === t.type ? t.tagName = n : t = {
    type: "element",
    tagName: n,
    properties: {},
    children: "children" in t ? t.children : [t]
   }), "element" === t.type && r && Object.assign(t.properties, ev(r)), "children" in t && t.children && null != l && (t.children = l)
  }
  return t
 }

 function eT(e, n) {
  let t = [],
   l = -1;
  for (n && t.push({
    type: "text",
    value: "\n"
   }); ++l < e.length;) l && t.push({
   type: "text",
   value: "\n"
  }), t.push(e[l]);
  return n && e.length > 0 && t.push({
   type: "text",
   value: "\n"
  }), t
 }

 function eR(e) {
  let n = 0,
   t = e.charCodeAt(n);
  for (; 9 === t || 32 === t;) n++, t = e.charCodeAt(n);
  return e.slice(n)
 }

 function ej(e, t) {
  let l, r, o, a, i = (l = t || eE, r = new Map, o = new Map, a = {
    all: function(e) {
     let n = [];
     if ("children" in e) {
      let t = e.children,
       l = -1;
      for (; ++l < t.length;) {
       let r = a.one(t[l], e);
       if (r) {
        if (l && "break" === t[l - 1].type && (Array.isArray(r) || "text" !== r.type || (r.value = eR(r.value)), !Array.isArray(r) && "element" === r.type)) {
         let e = r.children[0];
         e && "text" === e.type && (e.value = eR(e.value))
        }
        Array.isArray(r) ? n.push(...r) : n.push(r)
       }
      }
     }
     return n
    },
    applyData: eM,
    definitionById: r,
    footnoteById: o,
    footnoteCounts: new Map,
    footnoteOrder: [],
    handlers: {
     ...eA,
     ...l.handlers
    },
    one: function(e, n) {
     let t = e.type,
      l = a.handlers[t];
     if (eN.call(a.handlers, t) && l) return l(a, e, n);
     if (a.options.passThrough && a.options.passThrough.includes(t)) {
      if ("children" in e) {
       let {
        children: n,
        ...t
       } = e, l = ev(t);
       return l.children = a.all(e), l
      }
      return ev(e)
     }
     return (a.options.unknownHandler || function(e, n) {
      let t = n.data || {},
       l = "value" in n && !(eN.call(t, "hProperties") || eN.call(t, "hChildren")) ? {
        type: "text",
        value: n.value
       } : {
        type: "element",
        tagName: "div",
        properties: {},
        children: e.all(n)
       };
      return e.patch(n, l), e.applyData(n, l)
     })(a, e, n)
    },
    options: l,
    patch: eL,
    wrap: eT
   }, (0, eC.f)(e, function(e) {
    if ("definition" === e.type || "footnoteDefinition" === e.type) {
     let n = "definition" === e.type ? r : o,
      t = String(e.identifier).toUpperCase();
     n.has(t) || n.set(t, e)
    }
   }), a),
   u = i.one(e, void 0),
   s = function(e) {
    let n = "string" == typeof e.options.clobberPrefix ? e.options.clobberPrefix : "user-content-",
     t = e.options.footnoteBackContent || ew,
     l = e.options.footnoteBackLabel || ek,
     r = e.options.footnoteLabel || "Footnotes",
     o = e.options.footnoteLabelTagName || "h2",
     a = e.options.footnoteLabelProperties || {
      className: ["sr-only"]
     },
     i = [],
     u = -1;
    for (; ++u < e.footnoteOrder.length;) {
     let r = e.footnoteById.get(e.footnoteOrder[u]);
     if (!r) continue;
     let o = e.all(r),
      a = String(r.identifier).toUpperCase(),
      s = eb(a.toLowerCase()),
      p = 0,
      c = [],
      d = e.footnoteCounts.get(a);
     for (; void 0 !== d && ++p <= d;) {
      c.length > 0 && c.push({
       type: "text",
       value: " "
      });
      let e = "string" == typeof t ? t : t(u, p);
      "string" == typeof e && (e = {
       type: "text",
       value: e
      }), c.push({
       type: "element",
       tagName: "a",
       properties: {
        href: "#" + n + "fnref-" + s + (p > 1 ? "-" + p : ""),
        dataFootnoteBackref: "",
        ariaLabel: "string" == typeof l ? l : l(u, p),
        className: ["data-footnote-backref"]
       },
       children: Array.isArray(e) ? e : [e]
      })
     }
     let f = o[o.length - 1];
     if (f && "element" === f.type && "p" === f.tagName) {
      let e = f.children[f.children.length - 1];
      e && "text" === e.type ? e.value += " " : f.children.push({
       type: "text",
       value: " "
      }), f.children.push(...c)
     } else o.push(...c);
     let h = {
      type: "element",
      tagName: "li",
      properties: {
       id: n + "fn-" + s
      },
      children: e.wrap(o, !0)
     };
     e.patch(r, h), i.push(h)
    }
    if (0 !== i.length) return {
     type: "element",
     tagName: "section",
     properties: {
      dataFootnotes: !0,
      className: ["footnotes"]
     },
     children: [{
      type: "element",
      tagName: o,
      properties: {
       ...ev(a),
       id: "footnote-label"
      },
      children: [{
       type: "text",
       value: r
      }]
     }, {
      type: "text",
      value: "\n"
     }, {
      type: "element",
      tagName: "ol",
      properties: {},
      children: e.wrap(i, !0)
     }, {
      type: "text",
      value: "\n"
     }]
    }
   }(i),
   p = Array.isArray(u) ? {
    type: "root",
    children: u
   } : u || {
    type: "root",
    children: []
   };
  return s && ((0, n.N)("children" in p), p.children.push({
   type: "text",
   value: "\n"
  }, s)), p
 }

 function eU(e, n) {
  return e && "run" in e ? async function(t, l) {
   let r = ej(t, {
    file: l,
    ...n
   });
   await e.run(r, l)
  }: function(t, l) {
   return ej(t, {
    file: l,
    ...e || n
   })
  }
 }
 var eI = e.i(363912),
  eB = e.i(119453);
 let ez = [],
  eF = {
   allowDangerousHtml: !0
  },
  eH = /^(https?|ircs?|mailto|xmpp)$/i,
  eV = [{
   from: "astPlugins",
   id: "remove-buggy-html-in-markdown-parser"
  }, {
   from: "allowDangerousHtml",
   id: "remove-buggy-html-in-markdown-parser"
  }, {
   from: "allowNode",
   id: "replace-allownode-allowedtypes-and-disallowedtypes",
   to: "allowElement"
  }, {
   from: "allowedTypes",
   id: "replace-allownode-allowedtypes-and-disallowedtypes",
   to: "allowedElements"
  }, {
   from: "disallowedTypes",
   id: "replace-allownode-allowedtypes-and-disallowedtypes",
   to: "disallowedElements"
  }, {
   from: "escapeHtml",
   id: "remove-buggy-html-in-markdown-parser"
  }, {
   from: "includeElementIndex",
   id: "#remove-includeelementindex"
  }, {
   from: "includeNodeIndex",
   id: "change-includenodeindex-to-includeelementindex"
  }, {
   from: "linkTarget",
   id: "remove-linktarget"
  }, {
   from: "plugins",
   id: "change-plugins-to-remarkplugins",
   to: "remarkPlugins"
  }, {
   from: "rawSourcePos",
   id: "#remove-rawsourcepos"
  }, {
   from: "renderers",
   id: "change-renderers-to-components",
   to: "components"
  }, {
   from: "source",
   id: "change-source-to-children",
   to: "children"
  }, {
   from: "sourcePos",
   id: "#remove-sourcepos"
  }, {
   from: "transformImageUri",
   id: "#add-urltransform",
   to: "urlTransform"
  }, {
   from: "transformLinkUri",
   id: "#add-urltransform",
   to: "urlTransform"
  }];

 function e_(e) {
  let n = e.indexOf(":"),
   t = e.indexOf("?"),
   l = e.indexOf("#"),
   r = e.indexOf("/");
  return -1 === n || -1 !== r && n > r || -1 !== t && n > t || -1 !== l && n > l || eH.test(e.slice(0, n)) ? e : ""
 }
 e.s(["f", 0, function(e) {
  var t;
  let l, r, o, a, i, u = (l = (t = e).rehypePlugins || ez, r = t.remarkPlugins || ez, o = t.remarkRehypeOptions ? {
    ...t.remarkRehypeOptions,
    ...eF
   } : eF, (0, eI.f)().use(ep.f).use(r).use(eU, o).use(l)),
   s = (a = e.children || "", i = new eB.f, "string" == typeof a ? i.value = a : (0, n.H)("Unexpected value `" + a + "` for `children` prop, expected `string`"), i);
  return function(e, t) {
   let l = t.allowedElements,
    r = t.allowElement,
    o = t.components,
    a = t.disallowedElements,
    i = t.skipHtml,
    u = t.unwrapDisallowed,
    s = t.urlTransform || e_;
   for (let e of eV) Object.hasOwn(t, e.from) && (0, n.H)("Unexpected `" + e.from + "` prop, " + (e.to ? "use `" + e.to + "` instead" : "remove it") + " (see <https://github.com/remarkjs/react-markdown/blob/main/changelog.md#" + e.id + "> for more info)");
   return l && a && (0, n.H)("Unexpected combined `allowedElements` and `disallowedElements`, expected one or the other"), t.className && (e = {
     type: "element",
     tagName: "div",
     properties: {
      className: t.className
     },
     children: "root" === e.type ? e.children : [e]
    }), (0, eC.f)(e, function(e, n, t) {
     if ("raw" === e.type && t && "number" == typeof n) return i ? t.children.splice(n, 1) : t.children[n] = {
      type: "text",
      value: e.value
     }, n;
     if ("element" === e.type) {
      let n;
      for (n in eu)
       if (Object.hasOwn(eu, n) && Object.hasOwn(e.properties, n)) {
        let t = e.properties[n],
         l = eu[n];
        (null === l || l.includes(e.tagName)) && (e.properties[n] = s(String(t || ""), n, e))
       }
     }
     if ("element" === e.type) {
      let o = l ? !l.includes(e.tagName) : !!a && a.includes(e.tagName);
      if (!o && r && "number" == typeof n && (o = !r(e, n, t)), o && t && "number" == typeof n) return u && e.children ? t.children.splice(n, 1, ...e.children) : t.children.splice(n, 1), n
     }
    }),
    function(e, n) {
     var t, l, r, o;
     let a;
     if (!n || void 0 === n.Fragment) throw TypeError("Expected `Fragment` in options");
     let i = n.filePath || void 0;
     if (n.development) {
      if ("function" != typeof n.jsxDEV) throw TypeError("Expected `jsxDEV` in options when `development: true`");
      t = i, l = n.jsxDEV, a = function(e, n, r, o) {
       let a = Array.isArray(r.children),
        i = q(e);
       return l(n, r, o, a, {
        columnNumber: i ? i.column - 1 : void 0,
        fileName: t,
        lineNumber: i ? i.line : void 0
       }, void 0)
      }
     } else {
      if ("function" != typeof n.jsx) throw TypeError("Expected `jsx` in production options");
      if ("function" != typeof n.jsxs) throw TypeError("Expected `jsxs` in production options");
      r = n.jsx, o = n.jsxs, a = function(e, n, t, l) {
       let a = Array.isArray(t.children) ? o : r;
       return l ? a(n, t, l) : a(n, t)
      }
     }
     let u = {
       Fragment: n.Fragment,
       ancestors: [],
       components: n.components || {},
       create: a,
       elementAttributeNameCase: n.elementAttributeNameCase || "react",
       evaluater: n.createEvaluater ? n.createEvaluater() : void 0,
       filePath: i,
       ignoreInvalidStyle: n.ignoreInvalidStyle || !1,
       passKeys: !1 !== n.passKeys,
       passNode: n.passNode || !1,
       schema: "svg" === n.space ? H : F,
       stylePropertyNameCase: n.stylePropertyNameCase || "dom",
       tableCellAlignToStyle: !1 !== n.tableCellAlignToStyle
      },
      s = en(u, e, void 0);
     return s && "string" != typeof s ? s : u.create(e, u.Fragment, {
      children: s || void 0
     }, void 0)
    }(e, {
     Fragment: es.Fragment,
     components: o,
     ignoreInvalidStyle: !0,
     jsx: es.jsx,
     jsxs: es.jsxs,
     passKeys: !0,
     passNode: !0
    })
  }(u.runSync(u.parse(s), s), e)
 }], 740964)
}, 339842, (e, n, t) => {
 "use strict";
 var l = (e.e && e.e.__importDefault || function(e) {
   return e && e.__esModule ? e : {
    default: e
   }
  })(e.r(988220)),
  r = e.r(72249);

 function o(e, n) {
  var t = {};
  return e && "string" == typeof e && (0, l.default)(e, function(e, l) {
   e && l && (t[(0, r.camelCase)(e, n)] = l)
  }), t
 }
 o.default = o, n.exports = o
}, 72249, (e, n, t) => {
 "use strict";
 Object.defineProperty(t, "__esModule", {
  value: !0
 }), t.camelCase = void 0;
 var l = /^--[a-zA-Z0-9_-]+$/,
  r = /-([a-z])/g,
  o = /^[^-]+$/,
  a = /^-(webkit|moz|ms|o|khtml)-/,
  i = /^-(ms)-/,
  u = function(e, n) {
   return n.toUpperCase()
  },
  s = function(e, n) {
   return "".concat(n, "-")
  };
 t.camelCase = function(e, n) {
  var t;
  return (void 0 === n && (n = {}), !(t = e) || o.test(t) || l.test(t)) ? e : (e = e.toLowerCase(), (e = n.reactCompat ? e.replace(i, s) : e.replace(a, s)).replace(r, u))
 }
}, 988220, (e, n, t) => {
 "use strict";
 var l = e.e && e.e.__importDefault || function(e) {
  return e && e.__esModule ? e : {
   default: e
  }
 };
 Object.defineProperty(t, "__esModule", {
  value: !0
 }), t.default = function(e, n) {
  let t = null;
  if (!e || "string" != typeof e) return t;
  let l = (0, r.default)(e),
   o = "function" == typeof n;
  return l.forEach(e => {
   if ("declaration" !== e.type) return;
   let {
    property: l,
    value: r
   } = e;
   o ? n(l, r, e) : r && ((t = t || {})[l] = r)
  }), t
 };
 let r = l(e.r(295514))
}, 481062, 352814, 841218, e => {
 "use strict";
 let n = function(e) {
  var r, o;
  if (null == e) return l;
  if ("function" == typeof e) return t(e);
  if ("object" == typeof e) {
   return Array.isArray(e) ? function(e) {
    let l = [],
     r = -1;
    for (; ++r < e.length;) l[r] = n(e[r]);
    return t(function(...e) {
     let n = -1;
     for (; ++n < l.length;)
      if (l[n].apply(this, e)) return !0;
     return !1
    })
   }(e) : (r = e, t(function(e) {
    let n;
    for (n in r)
     if (e[n] !== r[n]) return !1;
    return !0
   }))
  }
  if ("string" == typeof e) {
   return o = e, t(function(e) {
    return e && e.type === o
   })
  }
  throw Error("Expected function, string, or object as test")
 };

 function t(e) {
  return function(n, t, l) {
   return !!(function(e) {
    return null !== e && "object" == typeof e && "type" in e
   }(n) && e.call(this, n, "number" == typeof t ? t : void 0, l || void 0))
  }
 }

 function l() {
  return !0
 }
 e.s(["f", 0, n], 352814);
 let r = [],
  o = "skip";

 function a(e, t, l, a) {
  let i;
  "function" == typeof t && "function" != typeof l ? (a = l, l = t) : i = t;
  let u = n(i),
   s = a ? -1 : 1;
  (function e(n, i, p) {
   let c = n && "object" == typeof n ? n : {};
   if ("string" == typeof c.type) {
    let e = "string" == typeof c.tagName ? c.tagName : "string" == typeof c.name ? c.name : void 0;
    Object.defineProperty(d, "name", {
     value: "node (" + n.type + (e ? "<" + e + ">" : "") + ")"
    })
   }
   return d;

   function d() {
    var c;
    let d, f, h, m = r;
    if ((!t || u(n, i, p[p.length - 1] || void 0)) && !1 === (m = Array.isArray(c = l(n, p)) ? c : "number" == typeof c ? [!0, c] : null == c ? r : [c])[0]) return m;
    if ("children" in n && n.children && n.children && m[0] !== o)
     for (f = (a ? n.children.length : -1) + s, h = p.concat(n); f > -1 && f < n.children.length;) {
      if (!1 === (d = e(n.children[f], f, h)())[0]) return d;
      f = "number" == typeof d[1] ? d[1] : f + s
     }
    return m
   }
  })(e, void 0, [])()
 }
 e.s(["L", 0, !1, "q", 0, o, "j", 0, a], 841218), e.s(["f", 0, function(e, n, t, l) {
  let r, o, i;
  "function" == typeof n && "function" != typeof t ? (o = void 0, i = n, r = t) : (o = n, i = t, r = l), a(e, o, function(e, n) {
   let t = n[n.length - 1],
    l = t ? t.children.indexOf(e) : void 0;
   return i(e, l, t)
  }, r)
 }], 481062)
}]);

//# sourceMappingURL=0yzt8n2d1wqs8.js.map