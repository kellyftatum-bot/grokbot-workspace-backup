(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 694913, 635044, 939444, 864226, e => {
 "use strict";
 class n {
  constructor(e, n, l) {
   this.normal = n, this.property = e, l && (this.space = l)
  }
 }

 function l(e, l) {
  let t = {},
   o = {};
  for (let n of e) Object.assign(t, n.property), Object.assign(o, n.normal);
  return new n(t, o, l)
 }

 function t(e) {
  return e.toLowerCase()
 }
 n.prototype.normal = {}, n.prototype.property = {}, n.prototype.space = void 0;
 class o {
  constructor(e, n) {
   this.attribute = n, this.property = e
  }
 }
 o.prototype.attribute = "", o.prototype.booleanish = !1, o.prototype.boolean = !1, o.prototype.commaOrSpaceSeparated = !1, o.prototype.commaSeparated = !1, o.prototype.defined = !1, o.prototype.mustUseProperty = !1, o.prototype.number = !1, o.prototype.overloadedBoolean = !1, o.prototype.property = "", o.prototype.spaceSeparated = !1, o.prototype.space = void 0;
 let r = 0,
  i = g(),
  a = g(),
  u = g(),
  s = g(),
  c = g(),
  p = g(),
  d = g();

 function g() {
  return 2 ** ++r
 }
 e.s(["boolean", 0, i, "booleanish", 0, a, "commaOrSpaceSeparated", 0, d, "commaSeparated", 0, p, "number", 0, s, "overloadedBoolean", 0, u, "spaceSeparated", 0, c], 826861);
 var h = e.i(826861);
 let f = Object.keys(h);
 class m extends o {
  constructor(e, n, l, t) {
   var o, r, i, a, u;
   let s = -1;
   if (super(e, n), o = this, (r = t) && (o.space = r), "number" == typeof l)
    for (; ++s < f.length;) {
     let e = f[s];
     i = this, a = f[s], (u = (l & h[e]) === h[e]) && (i[a] = u)
    }
  }
 }

 function y(e) {
  let l = {},
   o = {};
  for (let [n, r] of Object.entries(e.properties)) {
   let i = new m(n, e.transform(e.attributes || {}, n), r, e.space);
   e.mustUseProperty && e.mustUseProperty.includes(n) && (i.mustUseProperty = !0), l[n] = i, o[t(n)] = n, o[t(i.attribute)] = n
  }
  return new n(l, o, e.space)
 }
 m.prototype.defined = !0;
 let v = y({
  properties: {
   ariaActiveDescendant: null,
   ariaAtomic: a,
   ariaAutoComplete: null,
   ariaBusy: a,
   ariaChecked: a,
   ariaColCount: s,
   ariaColIndex: s,
   ariaColSpan: s,
   ariaControls: c,
   ariaCurrent: null,
   ariaDescribedBy: c,
   ariaDetails: null,
   ariaDisabled: a,
   ariaDropEffect: c,
   ariaErrorMessage: null,
   ariaExpanded: a,
   ariaFlowTo: c,
   ariaGrabbed: a,
   ariaHasPopup: null,
   ariaHidden: a,
   ariaInvalid: null,
   ariaKeyShortcuts: null,
   ariaLabel: null,
   ariaLabelledBy: c,
   ariaLevel: s,
   ariaLive: null,
   ariaModal: a,
   ariaMultiLine: a,
   ariaMultiSelectable: a,
   ariaOrientation: null,
   ariaOwns: c,
   ariaPlaceholder: null,
   ariaPosInSet: s,
   ariaPressed: a,
   ariaReadOnly: a,
   ariaRelevant: null,
   ariaRequired: a,
   ariaRoleDescription: c,
   ariaRowCount: s,
   ariaRowIndex: s,
   ariaRowSpan: s,
   ariaSelected: a,
   ariaSetSize: s,
   ariaSort: null,
   ariaValueMax: s,
   ariaValueMin: s,
   ariaValueNow: s,
   ariaValueText: null,
   role: null
  },
  transform: (e, n) => "role" === n ? n : "aria-" + n.slice(4).toLowerCase()
 });

 function k(e, n) {
  return n in e ? e[n] : n
 }

 function b(e, n) {
  return k(e, n.toLowerCase())
 }
 let x = y({
   attributes: {
    acceptcharset: "accept-charset",
    classname: "class",
    htmlfor: "for",
    httpequiv: "http-equiv"
   },
   mustUseProperty: ["checked", "multiple", "muted", "selected"],
   properties: {
    abbr: null,
    accept: p,
    acceptCharset: c,
    accessKey: c,
    action: null,
    allow: null,
    allowFullScreen: i,
    allowPaymentRequest: i,
    allowUserMedia: i,
    alt: null,
    as: null,
    async: i,
    autoCapitalize: null,
    autoComplete: c,
    autoFocus: i,
    autoPlay: i,
    blocking: c,
    capture: null,
    charSet: null,
    checked: i,
    cite: null,
    className: c,
    cols: s,
    colSpan: null,
    content: null,
    contentEditable: a,
    controls: i,
    controlsList: c,
    coords: s | p,
    crossOrigin: null,
    data: null,
    dateTime: null,
    decoding: null,
    default: i,
    defer: i,
    dir: null,
    dirName: null,
    disabled: i,
    download: u,
    draggable: a,
    encType: null,
    enterKeyHint: null,
    fetchPriority: null,
    form: null,
    formAction: null,
    formEncType: null,
    formMethod: null,
    formNoValidate: i,
    formTarget: null,
    headers: c,
    height: s,
    hidden: u,
    high: s,
    href: null,
    hrefLang: null,
    htmlFor: c,
    httpEquiv: c,
    id: null,
    imageSizes: null,
    imageSrcSet: null,
    inert: i,
    inputMode: null,
    integrity: null,
    is: null,
    isMap: i,
    itemId: null,
    itemProp: c,
    itemRef: c,
    itemScope: i,
    itemType: c,
    kind: null,
    label: null,
    lang: null,
    language: null,
    list: null,
    loading: null,
    loop: i,
    low: s,
    manifest: null,
    max: null,
    maxLength: s,
    media: null,
    method: null,
    min: null,
    minLength: s,
    multiple: i,
    muted: i,
    name: null,
    nonce: null,
    noModule: i,
    noValidate: i,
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
    open: i,
    optimum: s,
    pattern: null,
    ping: c,
    placeholder: null,
    playsInline: i,
    popover: null,
    popoverTarget: null,
    popoverTargetAction: null,
    poster: null,
    preload: null,
    readOnly: i,
    referrerPolicy: null,
    rel: c,
    required: i,
    reversed: i,
    rows: s,
    rowSpan: s,
    sandbox: c,
    scope: null,
    scoped: i,
    seamless: i,
    selected: i,
    shadowRootClonable: i,
    shadowRootDelegatesFocus: i,
    shadowRootMode: null,
    shape: null,
    size: s,
    sizes: null,
    slot: null,
    span: s,
    spellCheck: a,
    src: null,
    srcDoc: null,
    srcLang: null,
    srcSet: null,
    start: s,
    step: null,
    style: null,
    tabIndex: s,
    target: null,
    title: null,
    translate: null,
    type: null,
    typeMustMatch: i,
    useMap: null,
    value: a,
    width: s,
    wrap: null,
    writingSuggestions: null,
    align: null,
    aLink: null,
    archive: c,
    axis: null,
    background: null,
    bgColor: null,
    border: s,
    borderColor: null,
    bottomMargin: s,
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
    compact: i,
    declare: i,
    event: null,
    face: null,
    frame: null,
    frameBorder: null,
    hSpace: s,
    leftMargin: s,
    link: null,
    longDesc: null,
    lowSrc: null,
    marginHeight: s,
    marginWidth: s,
    noResize: i,
    noHref: i,
    noShade: i,
    noWrap: i,
    object: null,
    profile: null,
    prompt: null,
    rev: null,
    rightMargin: s,
    rules: null,
    scheme: null,
    scrolling: a,
    standby: null,
    summary: null,
    text: null,
    topMargin: s,
    valueType: null,
    version: null,
    vAlign: null,
    vLink: null,
    vSpace: s,
    allowTransparency: null,
    autoCorrect: null,
    autoSave: null,
    disablePictureInPicture: i,
    disableRemotePlayback: i,
    prefix: null,
    property: null,
    results: s,
    security: null,
    unselectable: null
   },
   space: "html",
   transform: b
  }),
  w = y({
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
    about: d,
    accentHeight: s,
    accumulate: null,
    additive: null,
    alignmentBaseline: null,
    alphabetic: s,
    amplitude: s,
    arabicForm: null,
    ascent: s,
    attributeName: null,
    attributeType: null,
    azimuth: s,
    bandwidth: null,
    baselineShift: null,
    baseFrequency: null,
    baseProfile: null,
    bbox: null,
    begin: null,
    bias: s,
    by: null,
    calcMode: null,
    capHeight: s,
    className: c,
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
    descent: s,
    diffuseConstant: s,
    direction: null,
    display: null,
    dur: null,
    divisor: s,
    dominantBaseline: null,
    download: i,
    dx: null,
    dy: null,
    edgeMode: null,
    editable: null,
    elevation: s,
    enableBackground: null,
    end: null,
    event: null,
    exponent: s,
    externalResourcesRequired: null,
    fill: null,
    fillOpacity: s,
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
    g1: p,
    g2: p,
    glyphName: p,
    glyphOrientationHorizontal: null,
    glyphOrientationVertical: null,
    glyphRef: null,
    gradientTransform: null,
    gradientUnits: null,
    handler: null,
    hanging: s,
    hatchContentUnits: null,
    hatchUnits: null,
    height: null,
    href: null,
    hrefLang: null,
    horizAdvX: s,
    horizOriginX: s,
    horizOriginY: s,
    id: null,
    ideographic: s,
    imageRendering: null,
    initialVisibility: null,
    in: null,
    in2: null,
    intercept: s,
    k: s,
    k1: s,
    k2: s,
    k3: s,
    k4: s,
    kernelMatrix: d,
    kernelUnitLength: null,
    keyPoints: null,
    keySplines: null,
    keyTimes: null,
    kerning: null,
    lang: null,
    lengthAdjust: null,
    letterSpacing: null,
    lightingColor: null,
    limitingConeAngle: s,
    local: null,
    markerEnd: null,
    markerMid: null,
    markerStart: null,
    markerHeight: null,
    markerUnits: null,
    markerWidth: null,
    mask: null,
    maskContentUnits: null,
    maskUnits: null,
    mathematical: null,
    max: null,
    media: null,
    mediaCharacterEncoding: null,
    mediaContentEncodings: null,
    mediaSize: s,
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
    overlinePosition: s,
    overlineThickness: s,
    paintOrder: null,
    panose1: null,
    path: null,
    pathLength: s,
    patternContentUnits: null,
    patternTransform: null,
    patternUnits: null,
    phase: null,
    ping: c,
    pitch: null,
    playbackOrder: null,
    pointerEvents: null,
    points: null,
    pointsAtX: s,
    pointsAtY: s,
    pointsAtZ: s,
    preserveAlpha: null,
    preserveAspectRatio: null,
    primitiveUnits: null,
    propagate: null,
    property: d,
    r: null,
    radius: null,
    referrerPolicy: null,
    refX: null,
    refY: null,
    rel: d,
    rev: d,
    renderingIntent: null,
    repeatCount: null,
    repeatDur: null,
    requiredExtensions: d,
    requiredFeatures: d,
    requiredFonts: d,
    requiredFormats: d,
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
    specularConstant: s,
    specularExponent: s,
    spreadMethod: null,
    spacing: null,
    startOffset: null,
    stdDeviation: null,
    stemh: null,
    stemv: null,
    stitchTiles: null,
    stopColor: null,
    stopOpacity: null,
    strikethroughPosition: s,
    strikethroughThickness: s,
    string: null,
    stroke: null,
    strokeDashArray: d,
    strokeDashOffset: null,
    strokeLineCap: null,
    strokeLineJoin: null,
    strokeMiterLimit: s,
    strokeOpacity: s,
    strokeWidth: null,
    style: null,
    surfaceScale: s,
    syncBehavior: null,
    syncBehaviorDefault: null,
    syncMaster: null,
    syncTolerance: null,
    syncToleranceDefault: null,
    systemLanguage: d,
    tabIndex: s,
    tableValues: null,
    target: null,
    targetX: s,
    targetY: s,
    textAnchor: null,
    textDecoration: null,
    textRendering: null,
    textLength: null,
    timelineBegin: null,
    title: null,
    transformBehavior: null,
    type: null,
    typeOf: d,
    to: null,
    transform: null,
    transformOrigin: null,
    u1: null,
    u2: null,
    underlinePosition: s,
    underlineThickness: s,
    unicode: null,
    unicodeBidi: null,
    unicodeRange: null,
    unitsPerEm: s,
    values: null,
    vAlphabetic: s,
    vMathematical: s,
    vectorEffect: null,
    vHanging: s,
    vIdeographic: s,
    version: null,
    vertAdvY: s,
    vertOriginX: s,
    vertOriginY: s,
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
    xHeight: s,
    y: null,
    y1: null,
    y2: null,
    yChannelSelector: null,
    z: null,
    zoomAndPan: null
   },
   space: "svg",
   transform: k
  }),
  S = y({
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
  C = y({
   attributes: {
    xmlnsxlink: "xmlns:xlink"
   },
   properties: {
    xmlnsXLink: null,
    xmlns: null
   },
   space: "xmlns",
   transform: b
  }),
  P = y({
   properties: {
    xmlBase: null,
    xmlLang: null,
    xmlSpace: null
   },
   space: "xml",
   transform: (e, n) => "xml:" + n.slice(3).toLowerCase()
  }),
  L = l([v, x, S, C, P], "html"),
  M = l([v, w, S, C, P], "svg");
 e.s(["c", 0, L, "V", 0, M], 635044);
 var D = e.i(403908);
 let E = /[#.]/g,
  O = /[A-Z]/g,
  T = /-[a-z]/g,
  A = /^data[-\w.:]+$/i;

 function R(e, n) {
  let l = t(n),
   r = n,
   i = o;
  if (l in e.normal) return e.property[e.normal[l]];
  if (l.length > 4 && "data" === l.slice(0, 4) && A.test(n)) {
   if ("-" === n.charAt(4)) {
    let e = n.slice(5).replace(T, _);
    r = "data" + e.charAt(0).toUpperCase() + e.slice(1)
   } else {
    let e = n.slice(4);
    if (!T.test(e)) {
     let l = e.replace(O, U);
     "-" !== l.charAt(0) && (l = "-" + l), n = "data" + l
    }
   }
   i = m
  }
  return new i(r, n)
 }

 function U(e) {
  return "-" + e.toLowerCase()
 }

 function _(e) {
  return e.charAt(1).toUpperCase()
 }
 e.s(["f", 0, R], 939444);
 var z = e.i(237925);

 function j(e, n, l) {
  let t = l ? function(e) {
   let n = new Map;
   for (let l of e) n.set(l.toLowerCase(), l);
   return n
  }(l) : void 0;
  return function(l, o, ...r) {
   let i;
   if (null == l) i = {
    type: "root",
    children: []
   }, r.unshift(o);
   else {
    let a = (i = function(e, n) {
      let l, t, o = e || "",
       r = {},
       i = 0;
      for (; i < o.length;) {
       E.lastIndex = i;
       let e = E.exec(o),
        n = o.slice(i, e ? e.index : o.length);
       n && (l ? "#" === l ? r.id = n : Array.isArray(r.className) ? r.className.push(n) : r.className = [n] : t = n, i += n.length), e && (l = e[0], i++)
      }
      return {
       type: "element",
       tagName: t || n || "div",
       properties: r,
       children: []
      }
     }(l, n)).tagName.toLowerCase(),
     u = t ? t.get(a) : void 0;
    if (i.tagName = u || a, function(e) {
      if (null === e || "object" != typeof e || Array.isArray(e)) return !0;
      if ("string" != typeof e.type) return !1;
      for (let n of Object.keys(e)) {
       let l = e[n];
       if (l && "object" == typeof l) {
        if (!Array.isArray(l)) return !0;
        for (let e of l)
         if ("number" != typeof e && "string" != typeof e) return !0
       }
      }
      return !!("children" in e && Array.isArray(e.children))
     }(o)) r.unshift(o);
    else
     for (let [n, l] of Object.entries(o)) ! function(e, n, l, t) {
      let o, r = R(e, l);
      if (null != t) {
       if ("number" == typeof t) {
        if (Number.isNaN(t)) return;
        o = t
       } else o = "boolean" == typeof t ? t : "string" == typeof t ? r.spaceSeparated ? (0, z.x)(t) : r.commaSeparated ? (0, D.x)(t) : r.commaOrSpaceSeparated ? (0, z.x)((0, D.x)(t).join(" ")) : I(r, r.property, t) : Array.isArray(t) ? [...t] : "style" === r.property ? function(e) {
        let n = [];
        for (let [l, t] of Object.entries(e)) n.push([l, t].join(": "));
        return n.join("; ")
       }(t) : String(t);
       if (Array.isArray(o)) {
        let e = [];
        for (let n of o) e.push(I(r, r.property, n));
        o = e
       }
       "className" === r.property && Array.isArray(n.className) && (o = n.className.concat(o)), n[r.property] = o
      }
     }(e, i.properties, n, l)
   }
   for (let e of r) ! function e(n, l) {
    if (null == l);
    else if ("number" == typeof l || "string" == typeof l) n.push({
     type: "text",
     value: String(l)
    });
    else if (Array.isArray(l))
     for (let t of l) e(n, t);
    else if ("object" == typeof l && "type" in l) "root" === l.type ? e(n, l.children) : n.push(l);
    else throw Error("Expected node, nodes, or string, got `" + l + "`")
   }(i.children, e);
   return "element" === i.type && "template" === i.tagName && (i.content = {
    type: "root",
    children: i.children
   }, i.children = []), i
  }
 }

 function I(e, n, l) {
  if ("string" == typeof l) {
   if (e.number && l && !Number.isNaN(Number(l))) return Number(l);
   if ((e.boolean || e.overloadedBoolean) && ("" === l || t(l) === t(n))) return !0
  }
  return l
 }
 let B = j(L, "div"),
  N = j(M, "g", ["altGlyph", "altGlyphDef", "altGlyphItem", "animateColor", "animateMotion", "animateTransform", "clipPath", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "foreignObject", "glyphRef", "linearGradient", "radialGradient", "solidColor", "textArea", "textPath"]);
 e.s(["h", 0, B, "s", 0, N], 694913), e.s(["f", 0, {
  html: "http://www.w3.org/1999/xhtml",
  mathml: "http://www.w3.org/1998/Math/MathML",
  svg: "http://www.w3.org/2000/svg",
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
 }], 864226)
}, 98331, e => {
 "use strict";
 var n = e.i(661985);
 e.s(["f", () => n.f])
}, 586446, e => {
 "use strict";
 var n = e.i(389536);
 e.s(["f", () => n.f])
}, 3719, e => {
 "use strict";
 var n = e.i(272419);
 e.s(["f", () => n.f])
}, 933792, e => {
 "use strict";
 var n = e.i(888009),
  l = e.i(604279),
  t = e.i(146524),
  o = e.i(560937);
 let r = {
  html: {
   label: "Web page",
   iconSrc: "https://public.otter.ai/img/file-code.svg",
   isMonochrome: !0
  },
  pdf: {
   label: "Document",
   iconSrc: "https://public.otter.ai/img/file-pdf.svg"
  },
  image: {
   label: "Image",
   iconSrc: "https://public.otter.ai/img/file-pic.svg",
   isMonochrome: !0
  },
  pptx: {
   label: "Presentation",
   iconSrc: "https://public.otter.ai/img/file-ppt.svg"
  },
  doc: {
   label: "Document",
   iconSrc: "https://public.otter.ai/img/file-doc.svg"
  },
  docx: {
   label: "Document",
   iconSrc: "https://public.otter.ai/img/file-doc.svg"
  },
  xls: {
   label: "Spreadsheet",
   iconSrc: "https://public.otter.ai/img/file-xls.svg"
  },
  xlsx: {
   label: "Spreadsheet",
   iconSrc: "https://public.otter.ai/img/file-xls.svg"
  },
  code: {
   label: "Code",
   iconSrc: "https://public.otter.ai/img/file-code.svg",
   isMonochrome: !0
  },
  md: {
   label: "Markdown",
   iconSrc: "https://public.otter.ai/img/file-markdown.svg",
   isMonochrome: !0
  },
  markdown: {
   label: "Markdown",
   iconSrc: "https://public.otter.ai/img/file-markdown.svg",
   isMonochrome: !0
  }
 };

 function i(e) {
  let n = e.toLowerCase();
  return (0, o.A)(n) ? r.image : r[n] ?? {
   label: e ? e.toUpperCase() : "Artifact",
   icon: "text-palette-gray-700",
   Icon: l.f
  }
 }
 e.s(["C", 0, function({
  type: e
 }) {
  let o = i(e),
   [r, a] = (0, t.useState)();
  return (0, n.jsx)("span", {
   className: "inline-flex shrink-0 items-start justify-start p-1",
   children: o.iconSrc && o.iconSrc !== r ? (0, n.jsx)("img", {
    src: o.iconSrc,
    alt: "",
    width: 24,
    height: 24,
    className: o.isMonochrome ? "dark:invert" : void 0,
    onError: () => a(o.iconSrc)
   }) : o.Icon ? (0, n.jsx)(o.Icon, {
    size: 24,
    className: o.icon
   }) : (0, n.jsx)(l.f, {
    size: 24,
    className: "text-palette-gray-700"
   })
  })
 }, "d", 0, i, "m", 0, function(e) {
  let n = i(e),
   l = (e.split("/").pop() ?? "").toUpperCase();
  return l && n.label.toUpperCase() !== l ? `${n.label} • ${l}` : n.label
 }])
}, 560937, e => {
 "use strict";
 var n = e.i(953470);

 function l(e) {
  if (!e) return "";
  let l = (0, n.h)(e => e.location.origin, "http://localhost");
  try {
   let n = new URL(e, l),
    t = n.pathname + n.search;
   if (n.origin === l || n.pathname.startsWith("/forward/")) return t;
   return e
  } catch {
   return e
  }
 }
 let t = /\/artifact\/download$|\/artifacts\/[^/]+\/content$/;

 function o(e) {
  return "opaqueredirect" === e.type || e.status >= 300 && e.status < 400 || e.ok ? {
   outcome: "ok"
  } : 405 === e.status || 501 === e.status ? "method-not-allowed" : {
   outcome: "failed",
   reason: `PreviewHttpError${e.status}`
  }
 }
 async function r(e, n) {
  let l = e.startsWith("/");
  try {
   let l, r = await fetch(e, {
     method: (l = e.split(/[?#]/)[0] ?? "", t.test(l)) ? "GET" : "HEAD",
     redirect: "manual",
     signal: n
    }),
    i = o(r);
   if ("method-not-allowed" === i && (r = await fetch(e, {
     method: "GET",
     redirect: "manual",
     headers: {
      Range: "bytes=0-0"
     },
     signal: n
    }), i = o(r)), "method-not-allowed" === i) return {
    outcome: "failed",
    reason: `PreviewHttpError${r.status}`
   };
   return i
  } catch {
   if (n?.aborted || !l) return {
    outcome: "indeterminate"
   };
   return {
    outcome: "failed",
    reason: "PreviewNetworkError"
   }
  }
 }
 let i = new Set(["image", "png", "jpg", "jpeg", "gif", "webp", "svg", "avif"]);

 function a(e) {
  if (!e) return !1;
  let n = e.toLowerCase();
  return i.has(n) || n.startsWith("image/")
 }
 e.s(["N", 0, function(e) {
  return e.startsWith("/") && !e.startsWith("//") ? {
   download: !0
  } : {
   target: "_blank",
   rel: "noopener noreferrer"
  }
 }, "A", 0, a, "R", 0, l, "l", 0, r, "e", 0, function(e) {
  if (!e) return {
   kind: "none"
  };
  let n = e.type?.toLowerCase() ?? "",
   t = l(e.url);
  if (t) {
   if (a(n)) return {
    kind: "image",
    src: t
   };
   if ("html" === n) return {
    kind: "frame",
    src: t,
    sandbox: "allow-scripts"
   };
   if ("pdf" === n) return {
    kind: "frame",
    src: t
   }
  }
  let o = l(e.preview_url);
  return o ? {
   kind: "frame",
   src: o,
   sandbox: "allow-scripts"
  } : {
   kind: "none"
  }
 }])
}, 336094, e => {
 "use strict";
 e.s(["f", 0, function(e) {
  return e?.trim() || "Generated artifact"
 }])
}, 480882, 139366, e => {
 "use strict";
 var n = e.i(888009),
  l = e.i(604279),
  t = e.i(363105);
 e.s(["f", () => t.f], 139366);
 var t = t,
  o = e.i(215919);
 let r = {
   "application/vnd.google-apps.document": "googleDoc",
   "application/vnd.google-apps.spreadsheet": "googleSheet",
   "application/vnd.google-apps.presentation": "googleSlide"
  },
  i = {
   "application/pdf": "pdf",
   "application/msword": "document",
   "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "document",
   "application/vnd.ms-excel": "spreadsheet",
   "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "spreadsheet",
   "application/vnd.ms-powerpoint": "presentation",
   "application/vnd.openxmlformats-officedocument.presentationml.presentation": "presentation",
   "text/csv": "csv",
   "text/plain": "text",
   "text/markdown": "markdown"
  },
  a = {
   pdf: "pdf",
   doc: "document",
   docx: "document",
   xls: "spreadsheet",
   xlsx: "spreadsheet",
   ppt: "presentation",
   pptx: "presentation",
   csv: "csv",
   txt: "text",
   md: "markdown",
   markdown: "markdown",
   png: "image",
   jpg: "image",
   jpeg: "image",
   webp: "image"
  },
  u = ["B", "KB", "MB", "GB"],
  s = {
   png: "PNG",
   jpeg: "JPEG",
   jpg: "JPEG",
   webp: "WEBP"
  };
 e.s(["K", 0, function({
  fileType: e,
  size: r,
  testId: i
 }) {
  return (0, n.jsx)("span", {
   className: "inline-flex shrink-0 items-center justify-center",
   "data-testid": i,
   children: "googleDoc" === e ? (0, n.jsx)(t.f, {
    size: r
   }) : "image" === e ? (0, n.jsx)(o.f, {
    size: r
   }) : (0, n.jsx)(l.f, {
    size: r
   })
  })
 }, "E", 0, function(e) {
  if (!Number.isFinite(e) || e < 0) return;
  let n = e,
   l = 0;
  for (; n >= 1024 && l < u.length - 1;) n /= 1024, l += 1;
  let t = Math.round(n);
  return 1024 === t && l < u.length - 1 && (t = 1, l += 1), `${t} ${u[l]}`
 }, "s", 0, function({
  mimeType: e,
  fileName: n
 }) {
  let l = e?.toLowerCase() ?? "",
   t = r[l];
  if (t) return t;
  let o = i[l];
  if (o) return o;
  if (l.startsWith("image/")) return "image";
  let u = n?.split(".").pop()?.toLowerCase();
  return u && a[u] || "file"
 }, "L", 0, function({
  mimeType: e,
  fileName: n
 }) {
  let l = e?.toLowerCase().startsWith("image/") ? e.toLowerCase().slice(6) : void 0;
  if (l && s[l]) return s[l];
  let t = n?.split(".").pop()?.toLowerCase();
  return t ? s[t] : void 0
 }], 480882)
}, 215484, 702622, e => {
 "use strict";
 var n = e.i(888009),
  l = e.i(316057),
  t = e.i(491969),
  o = e.i(472293),
  r = e.i(592116),
  i = e.i(146524),
  a = e.i(593225),
  u = e.i(970956),
  s = e.i(953470);
 async function c(e, n, l, t) {
  let r = {
   redirect_uri: e
  };
  l && (r.scope = l);
  let i = await (0, o.hz)({
   path: {
    oauth_client_name: n
   },
   body: r
  });
  if (i.error) throw Error("Failed to get authorization URL");
  if (i.data.authorization_url)(0, u.x)(i.data.authorization_url, t);
  else throw Error("Failed to get authorization URL")
 }
 e.s(["f", 0, function() {
  let e = (0, r.r)("otter-chat");
  return {
   openAuthorizationPage: (0, i.useCallback)(o => {
    let r, i, {
     oauthClient: u,
     redirectPath: p,
     appName: d,
     scope: g,
     beforeRedirect: h
    } = o;
    h?.();
    let f = location.pathname + (location.search || ""),
     m = ((r = new URL(location.pathname + (location.search || ""), location.origin)).searchParams.delete("from_desktop"), r.searchParams.delete(a.K), r.searchParams.delete(a.D), (i = r.searchParams.toString()) ? `${r.pathname}?${i}` : r.pathname),
     y = "true" === (0, s.h)(({
      sessionStorage: e
     }) => e.getItem(a.z), null) ? (0, s.h)(({
      sessionStorage: e
     }) => e.getItem(a.$), null) ?? m : f;
    (0, s.L)(({
     sessionStorage: e
    }) => {
     e.setItem(a.$, y)
    });
    let v = new URL(p, location.origin),
     k = v.searchParams.get("source");
    k && (0, s.L)(({
     sessionStorage: e
    }) => {
     e.setItem(a.P, k)
    }), c(v.toString(), u, g, k ?? void 0).catch(() => {
     (0, l.a)((0, n.jsx)(t.F, {
      description: e("integrationsDropdown.connectFailed", {
       appName: d
      })
     }))
    })
   }, [e])
  }
 }], 215484);
 var p = e.i(832531),
  d = e.i(565729),
  g = e.i(276508);
 e.s(["$", 0, function() {
  let {
   data: e
  } = (0, p.f)((0, d.f)());
  return !e || e.plan.type === g.Y.FREE
 }, "j", 0, function() {
  let {
   data: e
  } = (0, p.f)((0, d.f)());
  return e?.plan.type === g.Y.FREE
 }], 702622)
}, 683889, e => {
 "use strict";
 var n = e.i(523758);
 e.s(["f", 0, function(e) {
  if (!e?.is_visible || !(0, n.C)(e)) return null;
  let l = (0, n.g)(e);
  return !l || l.excludeSourceFromRedirectUri ? null : {
   oauthClient: l.oauthClient,
   redirectPath: `/oauth-callback?source=${encodeURIComponent(l.source)}`,
   displayName: e.display_name
  }
 }])
}, 333599, e => {
 "use strict";

 function n(e) {
  return "mcp__otter__request_connectors" === e || "request_connectors" === e
 }

 function l(e) {
  return "step_block" === e.type && n(e.tool?.name)
 }
 e.s(["x", 0, function(e) {
  let n = new Set,
   t = e => {
    for (let o of e) {
     if (l(o))
      for (let e of function(e) {
        if (!e) return [];
        try {
         let n = JSON.parse(e);
         if ("object" != typeof n || null === n) return [];
         let l = n.connector_names;
         if (!Array.isArray(l)) return [];
         return l.filter(e => "string" == typeof e && e.length > 0)
        } catch {
         return []
        }
       }(o.tool?.input)) n.add(e);
     "step_block" === o.type && o.child_steps && t(o.child_steps)
    }
   };
  return t(e), [...n]
 }, "E", 0, l, "_", 0, n])
}, 939084, e => {
 "use strict";
 var n = e.i(38697);
 e.s(["f", 0, function({
  query: e,
  additionalOptions: l = {}
 }) {
  let t = e?.trim() || void 0;
  return {
   queryKey: ["chat-mention-suggestions", t],
   queryFn: async () => {
    let e = await (0, n.f)("chat_mention_suggestions", {
     method: "GET",
     queryParams: t ? {
      query: t
     } : {}
    });
    if (!e.ok) {
     let n = await e.text();
     throw Error(`Chat mention suggestions failed: ${e.status} ${e.statusText}${n?` - ${n}`:""}`)
    }
    return await e.json()
   },
   enabled: !!t,
   staleTime: 6e4,
   ...l
  }
 }])
}, 364110, 906558, 85737, e => {
 "use strict";
 var n = e.i(38697);
 async function l({
  threadScope: e,
  pageSize: t = 10,
  lastLoadMessageUuid: o,
  threadUuid: r,
  onRatings: i
 }) {
  let a = {
   thread_scope: e,
   page_size: String(t)
  };
  o && (a.last_load_message_uuid = o), r && (a.thread_uuid = r);
  let u = await (0, n.f)("list_chat_message_history", {
   method: "GET",
   queryParams: a
  });
  if (!u.ok) {
   let e = await u.text();
   throw Error(`List chat message history failed: ${u.status} ${u.statusText}${e?` - ${e}`:""}`)
  }
  let s = await u.json();
  return s.ratings?.length && i && i(s.ratings), s.messages_history
 }
 e.s(["t", 0, function({
  threadUuid: e,
  enabled: n = !0,
  onRatings: t
 }) {
  let o = "0" === e || void 0 === e ? "user" : "user_session";
  return {
   queryKey: ["messages", e],
   queryFn: async ({
    pageParam: n
   }) => e || "user_session" !== o ? l({
    threadScope: o,
    pageSize: 10,
    lastLoadMessageUuid: n || void 0,
    threadUuid: "0" !== e ? e : void 0,
    onRatings: t
   }) : {
    messages: [],
    total_count: 0,
    end_of_list: !0
   },
   enabled: n && void 0 !== e,
   refetchOnWindowFocus: !1,
   initialPageParam: "",
   getNextPageParam: e => {
    if (!e.end_of_list) return e.last_load_message_uuid ?? void 0
   },
   select: e => e.pages.slice().reverse().flatMap(e => [...e.messages].reverse())
  }
 }, "J", 0, l], 364110);
 let t = new Set(["text", "user", "channel", "speech", "file", "folder"]),
  o = e => {
   if (!("children" in e)) return "";
   let n = e.children.map(e => t.has(e.type) && "text" in e ? e.text : o(e)),
    l = "document" === e.type ? "\n" : "";
   return n.join(l)
  };
 e.s(["f", 0, o], 906558);
 var r = e.i(592116),
  i = e.i(146524),
  a = e.i(74766),
  u = e.i(333599);

 function s(e) {
  return e.length <= 120 ? e : `${e.slice(0,120).trimEnd()}…`
 }

 function c(e) {
  return "step_block" === e.type && "kind" in e
 }

 function p(e) {
  let n = [],
   l = (e, t) => {
    for (let o of e) {
     if (!c(o)) continue;
     let e = o.tool,
      r = e?.name?.trim(),
      i = o.title.trim() || r;
     if (e && i) n.push({
      key: o.id,
      depth: t,
      titleText: i,
      status: o.status,
      kind: o.kind,
      tool: {
       name: r,
       input: e.input,
       output: e.output,
       iconUrl: e.icon_url
      }
     });
     else {
      let e = o.title.trim(),
       l = o.text || "",
       r = l.trim(),
       i = e || r,
       a = e.length > 0 && r.length > 0 && r !== e ? l : void 0;
      i && n.push({
       key: o.id,
       depth: t,
       titleText: i,
       descriptionText: a,
       status: o.status,
       kind: o.kind
      })
     }
     o.child_steps && l(o.child_steps, t + 1)
    }
   };
  return l(e, 0), n
 }
 e.s(["U", 0, function(e) {
  let {
   hideRequestConnectors: n,
   message: l,
   useActivityStepBlocks: t
  } = e, d = (0, r.r)("otter-chat"), [g, h] = (0, i.useState)([{
   key: "thinking",
   depth: 0,
   title: d("thinking.thinking"),
   titleText: d("thinking.thinking"),
   description: void 0
  }]);
  return (0, i.useEffect)(() => {
   if (l.is_agentic) {
    let e = {
     key: "thinking",
     depth: 0,
     title: d("thinking.thinking"),
     titleText: d("thinking.thinking"),
     description: void 0
    };
    if (t && l.step_blocks) {
     let e = p(l.step_blocks).filter(e => !n || !(0, u._)(e.tool?.name)).map(e => ({
      key: e.key,
      depth: e.depth,
      title: (0, a.V)({
       msgUUID: l.uuid,
       msgText: e.titleText
      }),
      titleText: e.titleText,
      description: e.descriptionText ? (0, a.V)({
       msgUUID: l.uuid,
       msgText: s(e.descriptionText)
      }) : void 0,
      tool: e.tool,
      status: e.status,
      kind: e.kind
     }));
     if (e.length > 0) return void h(e)
    }
    let r = [e];
    if (l.step_blocks && l.step_blocks.length > 0)
     for (let [e, t] of l.step_blocks.entries()) {
      let i;
      if ("pending_interaction" === t.type || n && (0, u.E)(t)) continue;
      t.title && (i = (0, a.V)({
       msgUUID: l.uuid,
       msgText: t.title
      }));
      let p = c(t) ? t.text : o(t),
       d = (0, a.V)({
        msgUUID: l.uuid,
        msgText: s(p)
       });
      i ? r.push({
       key: c(t) ? t.id : `legacy-${e}`,
       depth: 0,
       title: i,
       titleText: t.title ?? "",
       description: t.title !== p ? d : void 0
      }) : r.push({
       key: `legacy-${e}`,
       depth: 0,
       title: d,
       titleText: p,
       description: void 0
      })
     }
    r.length > 1 ? h(r.slice(1)) : h(r)
   }
  }, [n, l, d, t]), g
 }, "J", 0, p], 85737)
}, 375398, e => {
 "use strict";
 var n = e.i(146524),
  l = e.i(953470);
 e.s(["f", 0, function(e) {
  return (0, n.useSyncExternalStore)(n => (0, l.h)(l => {
   if ("function" != typeof l.matchMedia) return () => {};
   let t = l.matchMedia(e);
   return t.addEventListener("change", n), () => t.removeEventListener("change", n)
  }, () => {}), () => (0, l.h)(n => "function" == typeof n.matchMedia && n.matchMedia(e).matches, !1), () => !1)
 }])
}]);

//# sourceMappingURL=44lejaramtlqf.js.map