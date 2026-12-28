(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 470733, e => {
 "use strict";

 function t() {
  for (var e, t, o = 0, r = "", n = arguments.length; o < n; o++)(e = arguments[o]) && (t = function e(t) {
   var o, r, n = "";
   if ("string" == typeof t || "number" == typeof t) n += t;
   else if ("object" == typeof t)
    if (Array.isArray(t)) {
     var a = t.length;
     for (o = 0; o < a; o++) t[o] && (r = e(t[o])) && (n && (n += " "), n += r)
    } else
     for (r in t) t[r] && (n && (n += " "), n += r);
   return n
  }(e)) && (r && (r += " "), r += t);
  return r
 }
 e.s(["q", 0, t, "U", 0, t])
}, 34555, e => {
 "use strict";
 var t = e.i(470733);
 let o = e => "boolean" == typeof e ? `${e}` : 0 === e ? "0" : e,
  r = e => {
   let r = function() {
    for (var o, r, n = arguments.length, a = Array(n), l = 0; l < n; l++) a[l] = arguments[l];
    return void 0 !== (null == e || null == (o = e.hooks) ? void 0 : o["cx:done"]) ? null == e ? void 0 : e.hooks["cx:done"]((0, t.q)(a)) : void 0 !== (null == e || null == (r = e.hooks) ? void 0 : r.onComplete) ? null == e ? void 0 : e.hooks.onComplete((0, t.q)(a)) : (0, t.q)(a)
   };
   return {
    compose: function() {
     for (var e = arguments.length, t = Array(e), o = 0; o < e; o++) t[o] = arguments[o];
     return e => {
      let o = Object.fromEntries(Object.entries(e || {}).filter(e => {
       let [t] = e;
       return !["class", "className"].includes(t)
      }));
      return r(t.map(e => e(o)), null == e ? void 0 : e.class, null == e ? void 0 : e.className)
     }
    },
    cva: e => t => {
     var n;
     if ((null == e ? void 0 : e.variants) == null) return r(null == e ? void 0 : e.base, null == t ? void 0 : t.class, null == t ? void 0 : t.className);
     let {
      variants: a,
      defaultVariants: l
     } = e, i = Object.keys(a).map(e => {
      let r = null == t ? void 0 : t[e],
       n = null == l ? void 0 : l[e],
       i = o(r) || o(n);
      return a[e][i]
     }), s = {
      ...l,
      ...t && Object.entries(t).reduce((e, t) => {
       let [o, r] = t;
       return void 0 === r ? e : {
        ...e,
        [o]: r
       }
      }, {})
     }, c = null == e || null == (n = e.compoundVariants) ? void 0 : n.reduce((e, t) => {
      let {
       class: o,
       className: r,
       ...n
      } = t;
      return Object.entries(n).every(e => {
       let [t, o] = e, r = s[t];
       return Array.isArray(o) ? o.includes(r) : r === o
      }) ? [...e, o, r] : e
     }, []);
     return r(null == e ? void 0 : e.base, i, c, null == t ? void 0 : t.class, null == t ? void 0 : t.className)
    },
    cx: r
   }
  },
  {
   compose: n,
   cva: a,
   cx: l
  } = r();
 e.s(["F", 0, a, "P", 0, l, "H", 0, r])
}, 453484, e => {
 "use strict";
 var t = e.i(948597),
  o = e.i(34555);
 let r = (e, t) => {
   if (0 === e.length) return t.classGroupId;
   let o = e[0],
    n = t.nextPart.get(o),
    a = n ? r(e.slice(1), n) : void 0;
   if (a) return a;
   if (0 === t.validators.length) return;
   let l = e.join("-");
   return t.validators.find(({
    validator: e
   }) => e(l))?.classGroupId
  },
  n = /^\[(.+)\]$/,
  a = (e, t, o, r) => {
   e.forEach(e => {
    if ("string" == typeof e) {
     ("" === e ? t : l(t, e)).classGroupId = o;
     return
    }
    "function" == typeof e ? i(e) ? a(e(r), t, o, r) : t.validators.push({
     validator: e,
     classGroupId: o
    }) : Object.entries(e).forEach(([e, n]) => {
     a(n, l(t, e), o, r)
    })
   })
  },
  l = (e, t) => {
   let o = e;
   return t.split("-").forEach(e => {
    o.nextPart.has(e) || o.nextPart.set(e, {
     nextPart: new Map,
     validators: []
    }), o = o.nextPart.get(e)
   }), o
  },
  i = e => e.isThemeGetter,
  s = (e, t) => t ? e.map(([e, o]) => [e, o.map(e => "string" == typeof e ? t + e : "object" == typeof e ? Object.fromEntries(Object.entries(e).map(([e, o]) => [t + e, o])) : e)]) : e,
  c = e => {
   if (e.length <= 1) return e;
   let t = [],
    o = [];
   return e.forEach(e => {
    "[" === e[0] ? (t.push(...o.sort(), e), o = []) : o.push(e)
   }), t.push(...o.sort()), t
  },
  p = /\s+/;

 function d() {
  let e, t, o = 0,
   r = "";
  for (; o < arguments.length;)(e = arguments[o++]) && (t = g(e)) && (r && (r += " "), r += t);
  return r
 }
 let g = e => {
  let t;
  if ("string" == typeof e) return e;
  let o = "";
  for (let r = 0; r < e.length; r++) e[r] && (t = g(e[r])) && (o && (o += " "), o += t);
  return o
 };

 function u(e, ...t) {
  let o, l, i, g = function(c) {
   let p;
   return l = (o = {
    cache: (e => {
     if (e < 1) return {
      get: () => void 0,
      set: () => {}
     };
     let t = 0,
      o = new Map,
      r = new Map,
      n = (n, a) => {
       o.set(n, a), ++t > e && (t = 0, r = o, o = new Map)
      };
     return {
      get(e) {
       let t = o.get(e);
       return void 0 !== t ? t : void 0 !== (t = r.get(e)) ? (n(e, t), t) : void 0
      },
      set(e, t) {
       o.has(e) ? o.set(e, t) : n(e, t)
      }
     }
    })((p = t.reduce((e, t) => t(e), e())).cacheSize),
    parseClassName: (e => {
     let {
      separator: t,
      experimentalParseClassName: o
     } = e, r = 1 === t.length, n = t[0], a = t.length, l = e => {
      let o, l = [],
       i = 0,
       s = 0;
      for (let c = 0; c < e.length; c++) {
       let p = e[c];
       if (0 === i) {
        if (p === n && (r || e.slice(c, c + a) === t)) {
         l.push(e.slice(s, c)), s = c + a;
         continue
        }
        if ("/" === p) {
         o = c;
         continue
        }
       }
       "[" === p ? i++ : "]" === p && i--
      }
      let c = 0 === l.length ? e : e.substring(s),
       p = c.startsWith("!"),
       d = p ? c.substring(1) : c;
      return {
       modifiers: l,
       hasImportantModifier: p,
       baseClassName: d,
       maybePostfixModifierPosition: o && o > s ? o - s : void 0
      }
     };
     return o ? e => o({
      className: e,
      parseClassName: l
     }) : l
    })(p),
    ...(e => {
     let t = (e => {
       let {
        theme: t,
        prefix: o
       } = e, r = {
        nextPart: new Map,
        validators: []
       };
       return s(Object.entries(e.classGroups), o).forEach(([e, o]) => {
        a(o, r, e, t)
       }), r
      })(e),
      {
       conflictingClassGroups: o,
       conflictingClassGroupModifiers: l
      } = e;
     return {
      getClassGroupId: e => {
       let o = e.split("-");
       return "" === o[0] && 1 !== o.length && o.shift(), r(o, t) || (e => {
        if (n.test(e)) {
         let t = n.exec(e)[1],
          o = t?.substring(0, t.indexOf(":"));
         if (o) return "arbitrary.." + o
        }
       })(e)
      },
      getConflictingClassGroupIds: (e, t) => {
       let r = o[e] || [];
       return t && l[e] ? [...r, ...l[e]] : r
      }
     }
    })(p)
   }).cache.get, i = o.cache.set, g = f, f(c)
  };

  function f(e) {
   let t = l(e);
   if (t) return t;
   let r = ((e, t) => {
    let {
     parseClassName: o,
     getClassGroupId: r,
     getConflictingClassGroupIds: n
    } = t, a = [], l = e.trim().split(p), i = "";
    for (let e = l.length - 1; e >= 0; e -= 1) {
     let t = l[e],
      {
       modifiers: s,
       hasImportantModifier: p,
       baseClassName: d,
       maybePostfixModifierPosition: g
      } = o(t),
      u = !!g,
      f = r(u ? d.substring(0, g) : d);
     if (!f) {
      if (!u || !(f = r(d))) {
       i = t + (i.length > 0 ? " " + i : i);
       continue
      }
      u = !1
     }
     let w = c(s).join(":"),
      b = p ? w + "!" : w,
      m = b + f;
     if (a.includes(m)) continue;
     a.push(m);
     let h = n(f, u);
     for (let e = 0; e < h.length; ++e) {
      let t = h[e];
      a.push(b + t)
     }
     i = t + (i.length > 0 ? " " + i : i)
    }
    return i
   })(e, o);
   return i(e, r), r
  }
  return function() {
   return g(d.apply(null, arguments))
  }
 }
 let f = e => {
   let t = t => t[e] || [];
   return t.isThemeGetter = !0, t
  },
  w = /^\[(?:([a-z-]+):)?(.+)\]$/i,
  b = /^\d+\/\d+$/,
  m = new Set(["px", "full", "screen"]),
  h = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  v = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  x = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
  k = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  y = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  F = e => D(e) || m.has(e) || b.test(e),
  C = e => W(e, "length", H),
  D = e => !!e && !Number.isNaN(Number(e)),
  T = e => W(e, "number", D),
  E = e => !!e && Number.isInteger(Number(e)),
  P = e => e.endsWith("%") && D(e.slice(0, -1)),
  S = e => w.test(e),
  z = e => h.test(e),
  A = new Set(["length", "size", "percentage"]),
  B = e => W(e, A, I),
  R = e => W(e, "position", I),
  $ = new Set(["image", "url"]),
  j = e => W(e, $, U),
  O = e => W(e, "", L),
  N = () => !0,
  W = (e, t, o) => {
   let r = w.exec(e);
   return !!r && (r[1] ? "string" == typeof t ? r[1] === t : t.has(r[1]) : o(r[2]))
  },
  H = e => v.test(e) && !x.test(e),
  I = () => !1,
  L = e => k.test(e),
  U = e => y.test(e),
  V = () => {
   let e = f("colors"),
    t = f("spacing"),
    o = f("blur"),
    r = f("brightness"),
    n = f("borderColor"),
    a = f("borderRadius"),
    l = f("borderSpacing"),
    i = f("borderWidth"),
    s = f("contrast"),
    c = f("grayscale"),
    p = f("hueRotate"),
    d = f("invert"),
    g = f("gap"),
    u = f("gradientColorStops"),
    w = f("gradientColorStopPositions"),
    b = f("inset"),
    m = f("margin"),
    h = f("opacity"),
    v = f("padding"),
    x = f("saturate"),
    k = f("scale"),
    y = f("sepia"),
    A = f("skew"),
    $ = f("space"),
    W = f("translate"),
    H = () => ["auto", "contain", "none"],
    I = () => ["auto", "hidden", "clip", "visible", "scroll"],
    L = () => ["auto", S, t],
    U = () => [S, t],
    V = () => ["", F, C],
    M = () => ["auto", D, S],
    G = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"],
    X = () => ["solid", "dashed", "dotted", "double", "none"],
    _ = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"],
    q = () => ["start", "end", "center", "between", "around", "evenly", "stretch"],
    K = () => ["", "0", S],
    Y = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
    Z = () => [D, S];
   return {
    cacheSize: 500,
    separator: ":",
    theme: {
     colors: [N],
     spacing: [F, C],
     blur: ["none", "", z, S],
     brightness: Z(),
     borderColor: [e],
     borderRadius: ["none", "", "full", z, S],
     borderSpacing: U(),
     borderWidth: V(),
     contrast: Z(),
     grayscale: K(),
     hueRotate: Z(),
     invert: K(),
     gap: U(),
     gradientColorStops: [e],
     gradientColorStopPositions: [P, C],
     inset: L(),
     margin: L(),
     opacity: Z(),
     padding: U(),
     saturate: Z(),
     scale: Z(),
     sepia: K(),
     skew: Z(),
     space: U(),
     translate: U()
    },
    classGroups: {
     aspect: [{
      aspect: ["auto", "square", "video", S]
     }],
     container: ["container"],
     columns: [{
      columns: [z]
     }],
     "break-after": [{
      "break-after": Y()
     }],
     "break-before": [{
      "break-before": Y()
     }],
     "break-inside": [{
      "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
     }],
     "box-decoration": [{
      "box-decoration": ["slice", "clone"]
     }],
     box: [{
      box: ["border", "content"]
     }],
     display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
     float: [{
      float: ["right", "left", "none", "start", "end"]
     }],
     clear: [{
      clear: ["left", "right", "both", "none", "start", "end"]
     }],
     isolation: ["isolate", "isolation-auto"],
     "object-fit": [{
      object: ["contain", "cover", "fill", "none", "scale-down"]
     }],
     "object-position": [{
      object: [...G(), S]
     }],
     overflow: [{
      overflow: I()
     }],
     "overflow-x": [{
      "overflow-x": I()
     }],
     "overflow-y": [{
      "overflow-y": I()
     }],
     overscroll: [{
      overscroll: H()
     }],
     "overscroll-x": [{
      "overscroll-x": H()
     }],
     "overscroll-y": [{
      "overscroll-y": H()
     }],
     position: ["static", "fixed", "absolute", "relative", "sticky"],
     inset: [{
      inset: [b]
     }],
     "inset-x": [{
      "inset-x": [b]
     }],
     "inset-y": [{
      "inset-y": [b]
     }],
     start: [{
      start: [b]
     }],
     end: [{
      end: [b]
     }],
     top: [{
      top: [b]
     }],
     right: [{
      right: [b]
     }],
     bottom: [{
      bottom: [b]
     }],
     left: [{
      left: [b]
     }],
     visibility: ["visible", "invisible", "collapse"],
     z: [{
      z: ["auto", E, S]
     }],
     basis: [{
      basis: L()
     }],
     "flex-direction": [{
      flex: ["row", "row-reverse", "col", "col-reverse"]
     }],
     "flex-wrap": [{
      flex: ["wrap", "wrap-reverse", "nowrap"]
     }],
     flex: [{
      flex: ["1", "auto", "initial", "none", S]
     }],
     grow: [{
      grow: K()
     }],
     shrink: [{
      shrink: K()
     }],
     order: [{
      order: ["first", "last", "none", E, S]
     }],
     "grid-cols": [{
      "grid-cols": [N]
     }],
     "col-start-end": [{
      col: ["auto", {
       span: ["full", E, S]
      }, S]
     }],
     "col-start": [{
      "col-start": M()
     }],
     "col-end": [{
      "col-end": M()
     }],
     "grid-rows": [{
      "grid-rows": [N]
     }],
     "row-start-end": [{
      row: ["auto", {
       span: [E, S]
      }, S]
     }],
     "row-start": [{
      "row-start": M()
     }],
     "row-end": [{
      "row-end": M()
     }],
     "grid-flow": [{
      "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
     }],
     "auto-cols": [{
      "auto-cols": ["auto", "min", "max", "fr", S]
     }],
     "auto-rows": [{
      "auto-rows": ["auto", "min", "max", "fr", S]
     }],
     gap: [{
      gap: [g]
     }],
     "gap-x": [{
      "gap-x": [g]
     }],
     "gap-y": [{
      "gap-y": [g]
     }],
     "justify-content": [{
      justify: ["normal", ...q()]
     }],
     "justify-items": [{
      "justify-items": ["start", "end", "center", "stretch"]
     }],
     "justify-self": [{
      "justify-self": ["auto", "start", "end", "center", "stretch"]
     }],
     "align-content": [{
      content: ["normal", ...q(), "baseline"]
     }],
     "align-items": [{
      items: ["start", "end", "center", "baseline", "stretch"]
     }],
     "align-self": [{
      self: ["auto", "start", "end", "center", "stretch", "baseline"]
     }],
     "place-content": [{
      "place-content": [...q(), "baseline"]
     }],
     "place-items": [{
      "place-items": ["start", "end", "center", "baseline", "stretch"]
     }],
     "place-self": [{
      "place-self": ["auto", "start", "end", "center", "stretch"]
     }],
     p: [{
      p: [v]
     }],
     px: [{
      px: [v]
     }],
     py: [{
      py: [v]
     }],
     ps: [{
      ps: [v]
     }],
     pe: [{
      pe: [v]
     }],
     pt: [{
      pt: [v]
     }],
     pr: [{
      pr: [v]
     }],
     pb: [{
      pb: [v]
     }],
     pl: [{
      pl: [v]
     }],
     m: [{
      m: [m]
     }],
     mx: [{
      mx: [m]
     }],
     my: [{
      my: [m]
     }],
     ms: [{
      ms: [m]
     }],
     me: [{
      me: [m]
     }],
     mt: [{
      mt: [m]
     }],
     mr: [{
      mr: [m]
     }],
     mb: [{
      mb: [m]
     }],
     ml: [{
      ml: [m]
     }],
     "space-x": [{
      "space-x": [$]
     }],
     "space-x-reverse": ["space-x-reverse"],
     "space-y": [{
      "space-y": [$]
     }],
     "space-y-reverse": ["space-y-reverse"],
     w: [{
      w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", S, t]
     }],
     "min-w": [{
      "min-w": [S, t, "min", "max", "fit"]
     }],
     "max-w": [{
      "max-w": [S, t, "none", "full", "min", "max", "fit", "prose", {
       screen: [z]
      }, z]
     }],
     h: [{
      h: [S, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
     }],
     "min-h": [{
      "min-h": [S, t, "min", "max", "fit", "svh", "lvh", "dvh"]
     }],
     "max-h": [{
      "max-h": [S, t, "min", "max", "fit", "svh", "lvh", "dvh"]
     }],
     size: [{
      size: [S, t, "auto", "min", "max", "fit"]
     }],
     "font-size": [{
      text: ["base", z, C]
     }],
     "font-smoothing": ["antialiased", "subpixel-antialiased"],
     "font-style": ["italic", "not-italic"],
     "font-weight": [{
      font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", T]
     }],
     "font-family": [{
      font: [N]
     }],
     "fvn-normal": ["normal-nums"],
     "fvn-ordinal": ["ordinal"],
     "fvn-slashed-zero": ["slashed-zero"],
     "fvn-figure": ["lining-nums", "oldstyle-nums"],
     "fvn-spacing": ["proportional-nums", "tabular-nums"],
     "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
     tracking: [{
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", S]
     }],
     "line-clamp": [{
      "line-clamp": ["none", D, T]
     }],
     leading: [{
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose", F, S]
     }],
     "list-image": [{
      "list-image": ["none", S]
     }],
     "list-style-type": [{
      list: ["none", "disc", "decimal", S]
     }],
     "list-style-position": [{
      list: ["inside", "outside"]
     }],
     "placeholder-color": [{
      placeholder: [e]
     }],
     "placeholder-opacity": [{
      "placeholder-opacity": [h]
     }],
     "text-alignment": [{
      text: ["left", "center", "right", "justify", "start", "end"]
     }],
     "text-color": [{
      text: [e]
     }],
     "text-opacity": [{
      "text-opacity": [h]
     }],
     "text-decoration": ["underline", "overline", "line-through", "no-underline"],
     "text-decoration-style": [{
      decoration: [...X(), "wavy"]
     }],
     "text-decoration-thickness": [{
      decoration: ["auto", "from-font", F, C]
     }],
     "underline-offset": [{
      "underline-offset": ["auto", F, S]
     }],
     "text-decoration-color": [{
      decoration: [e]
     }],
     "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
     "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
     "text-wrap": [{
      text: ["wrap", "nowrap", "balance", "pretty"]
     }],
     indent: [{
      indent: U()
     }],
     "vertical-align": [{
      align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", S]
     }],
     whitespace: [{
      whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
     }],
     break: [{
      break: ["normal", "words", "all", "keep"]
     }],
     hyphens: [{
      hyphens: ["none", "manual", "auto"]
     }],
     content: [{
      content: ["none", S]
     }],
     "bg-attachment": [{
      bg: ["fixed", "local", "scroll"]
     }],
     "bg-clip": [{
      "bg-clip": ["border", "padding", "content", "text"]
     }],
     "bg-opacity": [{
      "bg-opacity": [h]
     }],
     "bg-origin": [{
      "bg-origin": ["border", "padding", "content"]
     }],
     "bg-position": [{
      bg: [...G(), R]
     }],
     "bg-repeat": [{
      bg: ["no-repeat", {
       repeat: ["", "x", "y", "round", "space"]
      }]
     }],
     "bg-size": [{
      bg: ["auto", "cover", "contain", B]
     }],
     "bg-image": [{
      bg: ["none", {
       "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
      }, j]
     }],
     "bg-color": [{
      bg: [e]
     }],
     "gradient-from-pos": [{
      from: [w]
     }],
     "gradient-via-pos": [{
      via: [w]
     }],
     "gradient-to-pos": [{
      to: [w]
     }],
     "gradient-from": [{
      from: [u]
     }],
     "gradient-via": [{
      via: [u]
     }],
     "gradient-to": [{
      to: [u]
     }],
     rounded: [{
      rounded: [a]
     }],
     "rounded-s": [{
      "rounded-s": [a]
     }],
     "rounded-e": [{
      "rounded-e": [a]
     }],
     "rounded-t": [{
      "rounded-t": [a]
     }],
     "rounded-r": [{
      "rounded-r": [a]
     }],
     "rounded-b": [{
      "rounded-b": [a]
     }],
     "rounded-l": [{
      "rounded-l": [a]
     }],
     "rounded-ss": [{
      "rounded-ss": [a]
     }],
     "rounded-se": [{
      "rounded-se": [a]
     }],
     "rounded-ee": [{
      "rounded-ee": [a]
     }],
     "rounded-es": [{
      "rounded-es": [a]
     }],
     "rounded-tl": [{
      "rounded-tl": [a]
     }],
     "rounded-tr": [{
      "rounded-tr": [a]
     }],
     "rounded-br": [{
      "rounded-br": [a]
     }],
     "rounded-bl": [{
      "rounded-bl": [a]
     }],
     "border-w": [{
      border: [i]
     }],
     "border-w-x": [{
      "border-x": [i]
     }],
     "border-w-y": [{
      "border-y": [i]
     }],
     "border-w-s": [{
      "border-s": [i]
     }],
     "border-w-e": [{
      "border-e": [i]
     }],
     "border-w-t": [{
      "border-t": [i]
     }],
     "border-w-r": [{
      "border-r": [i]
     }],
     "border-w-b": [{
      "border-b": [i]
     }],
     "border-w-l": [{
      "border-l": [i]
     }],
     "border-opacity": [{
      "border-opacity": [h]
     }],
     "border-style": [{
      border: [...X(), "hidden"]
     }],
     "divide-x": [{
      "divide-x": [i]
     }],
     "divide-x-reverse": ["divide-x-reverse"],
     "divide-y": [{
      "divide-y": [i]
     }],
     "divide-y-reverse": ["divide-y-reverse"],
     "divide-opacity": [{
      "divide-opacity": [h]
     }],
     "divide-style": [{
      divide: X()
     }],
     "border-color": [{
      border: [n]
     }],
     "border-color-x": [{
      "border-x": [n]
     }],
     "border-color-y": [{
      "border-y": [n]
     }],
     "border-color-s": [{
      "border-s": [n]
     }],
     "border-color-e": [{
      "border-e": [n]
     }],
     "border-color-t": [{
      "border-t": [n]
     }],
     "border-color-r": [{
      "border-r": [n]
     }],
     "border-color-b": [{
      "border-b": [n]
     }],
     "border-color-l": [{
      "border-l": [n]
     }],
     "divide-color": [{
      divide: [n]
     }],
     "outline-style": [{
      outline: ["", ...X()]
     }],
     "outline-offset": [{
      "outline-offset": [F, S]
     }],
     "outline-w": [{
      outline: [F, C]
     }],
     "outline-color": [{
      outline: [e]
     }],
     "ring-w": [{
      ring: V()
     }],
     "ring-w-inset": ["ring-inset"],
     "ring-color": [{
      ring: [e]
     }],
     "ring-opacity": [{
      "ring-opacity": [h]
     }],
     "ring-offset-w": [{
      "ring-offset": [F, C]
     }],
     "ring-offset-color": [{
      "ring-offset": [e]
     }],
     shadow: [{
      shadow: ["", "inner", "none", z, O]
     }],
     "shadow-color": [{
      shadow: [N]
     }],
     opacity: [{
      opacity: [h]
     }],
     "mix-blend": [{
      "mix-blend": [..._(), "plus-lighter", "plus-darker"]
     }],
     "bg-blend": [{
      "bg-blend": _()
     }],
     filter: [{
      filter: ["", "none"]
     }],
     blur: [{
      blur: [o]
     }],
     brightness: [{
      brightness: [r]
     }],
     contrast: [{
      contrast: [s]
     }],
     "drop-shadow": [{
      "drop-shadow": ["", "none", z, S]
     }],
     grayscale: [{
      grayscale: [c]
     }],
     "hue-rotate": [{
      "hue-rotate": [p]
     }],
     invert: [{
      invert: [d]
     }],
     saturate: [{
      saturate: [x]
     }],
     sepia: [{
      sepia: [y]
     }],
     "backdrop-filter": [{
      "backdrop-filter": ["", "none"]
     }],
     "backdrop-blur": [{
      "backdrop-blur": [o]
     }],
     "backdrop-brightness": [{
      "backdrop-brightness": [r]
     }],
     "backdrop-contrast": [{
      "backdrop-contrast": [s]
     }],
     "backdrop-grayscale": [{
      "backdrop-grayscale": [c]
     }],
     "backdrop-hue-rotate": [{
      "backdrop-hue-rotate": [p]
     }],
     "backdrop-invert": [{
      "backdrop-invert": [d]
     }],
     "backdrop-opacity": [{
      "backdrop-opacity": [h]
     }],
     "backdrop-saturate": [{
      "backdrop-saturate": [x]
     }],
     "backdrop-sepia": [{
      "backdrop-sepia": [y]
     }],
     "border-collapse": [{
      border: ["collapse", "separate"]
     }],
     "border-spacing": [{
      "border-spacing": [l]
     }],
     "border-spacing-x": [{
      "border-spacing-x": [l]
     }],
     "border-spacing-y": [{
      "border-spacing-y": [l]
     }],
     "table-layout": [{
      table: ["auto", "fixed"]
     }],
     caption: [{
      caption: ["top", "bottom"]
     }],
     transition: [{
      transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", S]
     }],
     duration: [{
      duration: Z()
     }],
     ease: [{
      ease: ["linear", "in", "out", "in-out", S]
     }],
     delay: [{
      delay: Z()
     }],
     animate: [{
      animate: ["none", "spin", "ping", "pulse", "bounce", S]
     }],
     transform: [{
      transform: ["", "gpu", "none"]
     }],
     scale: [{
      scale: [k]
     }],
     "scale-x": [{
      "scale-x": [k]
     }],
     "scale-y": [{
      "scale-y": [k]
     }],
     rotate: [{
      rotate: [E, S]
     }],
     "translate-x": [{
      "translate-x": [W]
     }],
     "translate-y": [{
      "translate-y": [W]
     }],
     "skew-x": [{
      "skew-x": [A]
     }],
     "skew-y": [{
      "skew-y": [A]
     }],
     "transform-origin": [{
      origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", S]
     }],
     accent: [{
      accent: ["auto", e]
     }],
     appearance: [{
      appearance: ["none", "auto"]
     }],
     cursor: [{
      cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", S]
     }],
     "caret-color": [{
      caret: [e]
     }],
     "pointer-events": [{
      "pointer-events": ["none", "auto"]
     }],
     resize: [{
      resize: ["none", "y", "x", ""]
     }],
     "scroll-behavior": [{
      scroll: ["auto", "smooth"]
     }],
     "scroll-m": [{
      "scroll-m": U()
     }],
     "scroll-mx": [{
      "scroll-mx": U()
     }],
     "scroll-my": [{
      "scroll-my": U()
     }],
     "scroll-ms": [{
      "scroll-ms": U()
     }],
     "scroll-me": [{
      "scroll-me": U()
     }],
     "scroll-mt": [{
      "scroll-mt": U()
     }],
     "scroll-mr": [{
      "scroll-mr": U()
     }],
     "scroll-mb": [{
      "scroll-mb": U()
     }],
     "scroll-ml": [{
      "scroll-ml": U()
     }],
     "scroll-p": [{
      "scroll-p": U()
     }],
     "scroll-px": [{
      "scroll-px": U()
     }],
     "scroll-py": [{
      "scroll-py": U()
     }],
     "scroll-ps": [{
      "scroll-ps": U()
     }],
     "scroll-pe": [{
      "scroll-pe": U()
     }],
     "scroll-pt": [{
      "scroll-pt": U()
     }],
     "scroll-pr": [{
      "scroll-pr": U()
     }],
     "scroll-pb": [{
      "scroll-pb": U()
     }],
     "scroll-pl": [{
      "scroll-pl": U()
     }],
     "snap-align": [{
      snap: ["start", "end", "center", "align-none"]
     }],
     "snap-stop": [{
      snap: ["normal", "always"]
     }],
     "snap-type": [{
      snap: ["none", "x", "y", "both"]
     }],
     "snap-strictness": [{
      snap: ["mandatory", "proximity"]
     }],
     touch: [{
      touch: ["auto", "none", "manipulation"]
     }],
     "touch-x": [{
      "touch-pan": ["x", "left", "right"]
     }],
     "touch-y": [{
      "touch-pan": ["y", "up", "down"]
     }],
     "touch-pz": ["touch-pinch-zoom"],
     select: [{
      select: ["none", "text", "all", "auto"]
     }],
     "will-change": [{
      "will-change": ["auto", "scroll", "contents", "transform", S]
     }],
     fill: [{
      fill: [e, "none"]
     }],
     "stroke-w": [{
      stroke: [F, C, T]
     }],
     stroke: [{
      stroke: [e, "none"]
     }],
     sr: ["sr-only", "not-sr-only"],
     "forced-color-adjust": [{
      "forced-color-adjust": ["auto", "none"]
     }]
    },
    conflictingClassGroups: {
     overflow: ["overflow-x", "overflow-y"],
     overscroll: ["overscroll-x", "overscroll-y"],
     inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
     "inset-x": ["right", "left"],
     "inset-y": ["top", "bottom"],
     flex: ["basis", "grow", "shrink"],
     gap: ["gap-x", "gap-y"],
     p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
     px: ["pr", "pl"],
     py: ["pt", "pb"],
     m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
     mx: ["mr", "ml"],
     my: ["mt", "mb"],
     size: ["w", "h"],
     "font-size": ["leading"],
     "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
     "fvn-ordinal": ["fvn-normal"],
     "fvn-slashed-zero": ["fvn-normal"],
     "fvn-figure": ["fvn-normal"],
     "fvn-spacing": ["fvn-normal"],
     "fvn-fraction": ["fvn-normal"],
     "line-clamp": ["display", "overflow"],
     rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
     "rounded-s": ["rounded-ss", "rounded-es"],
     "rounded-e": ["rounded-se", "rounded-ee"],
     "rounded-t": ["rounded-tl", "rounded-tr"],
     "rounded-r": ["rounded-tr", "rounded-br"],
     "rounded-b": ["rounded-br", "rounded-bl"],
     "rounded-l": ["rounded-tl", "rounded-bl"],
     "border-spacing": ["border-spacing-x", "border-spacing-y"],
     "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
     "border-w-x": ["border-w-r", "border-w-l"],
     "border-w-y": ["border-w-t", "border-w-b"],
     "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
     "border-color-x": ["border-color-r", "border-color-l"],
     "border-color-y": ["border-color-t", "border-color-b"],
     "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
     "scroll-mx": ["scroll-mr", "scroll-ml"],
     "scroll-my": ["scroll-mt", "scroll-mb"],
     "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
     "scroll-px": ["scroll-pr", "scroll-pl"],
     "scroll-py": ["scroll-pt", "scroll-pb"],
     touch: ["touch-x", "touch-y", "touch-pz"],
     "touch-x": ["touch"],
     "touch-y": ["touch"],
     "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
     "font-size": ["leading"]
    }
   }
  },
  M = (e, t, o) => {
   void 0 !== o && (e[t] = o)
  },
  G = (e, t) => {
   if (t)
    for (let o in t) M(e, o, t[o])
  },
  X = (e, t) => {
   if (t)
    for (let o in t) {
     let r = t[o];
     void 0 !== r && (e[o] = (e[o] || []).concat(r))
    }
  },
  _ = ((e, ...t) => "function" == typeof e ? u(V, e, ...t) : u(() => ((e, {
   cacheSize: t,
   prefix: o,
   separator: r,
   experimentalParseClassName: n,
   extend: a = {},
   override: l = {}
  }) => {
   for (let a in M(e, "cacheSize", t), M(e, "prefix", o), M(e, "separator", r), M(e, "experimentalParseClassName", n), l) G(e[a], l[a]);
   for (let t in a) X(e[t], a[t]);
   return e
  })(V(), e), ...t))({
   extend: {
    classGroups: {
     "font-weight": Object.keys(t.f.fontWeight).map(e => `font-${e}`),
     rounded: Object.keys(t.f.borderRadius).map(e => `rounded-${e}`),
     "font-size": Object.keys(t.f.fontSize).map(e => `text-${e}`),
     shadow: Object.keys(t.f.boxShadow).map(e => `shadow-${e}`)
    }
   }
  }),
  {
   cva: q,
   cx: K,
   compose: Y
  } = (0, o.H)({
   hooks: {
    onComplete: e => _(e)
   }
  });
 e.s(["s", 0, Y, "F", 0, q, "P", 0, K], 453484)
}, 948597, 600161, 217999, 139052, e => {
 "use strict";

 function t(e) {
  return e.replace(/[^\w-]/g, e => `\\${e}`)
 }

 function o(e, t) {
  return e.slice(0, 7) + Math.round(255 * t).toString(16).padStart(2, "0")
 }
 class r {
  value;
  name;
  darkValue;
  constructor(e, t, o) {
   this.value = e, this.name = t, this.darkValue = o
  }
  static _encounters = new Set;
  getPropertyName() {
   return `--${t(this.name)}`
  }
  getValue(e) {
   return e?.mode === "dark" && void 0 !== this.darkValue ? this.darkValue : this.value
  }
  toPropertyValue(e) {
   if (r._encounters.has(this)) throw Error(`Token ${this.name} is self-referencing`);
   r._encounters.add(this);
   let t = this.getValue(e);
   if ("string" == typeof t) return r._encounters.clear(), t;
   if (Array.isArray(t)) {
    let o = t.map(t => "string" == typeof t ? t : t.toResolvedRef(e)).join("");
    return r._encounters.clear(), o
   }
   let o = t.toPropertyValue(e);
   return r._encounters.clear(), o
  }
  toResolvedRef(e) {
   let t, o = this.getValue(e);
   return "string" == typeof o ? this.toPropertyValue(e) : Array.isArray(o) ? o.map(t => "string" == typeof t ? t : t.toResolvedRef(e)).join("") : (t = e?.fallback ? `var(${o.getPropertyName()}, ${this.toPropertyValue(e)})` : `var(${o.getPropertyName()})`, e?.mapReference && (t = e.mapReference(t)), t)
  }
  getPropertyDeclarations(e) {
   return {
    [t(this.name)]: this.toResolvedRef(e)
   }
  }
  toPropertyRef(e) {
   let t;
   return t = e?.fallback ? `var(${this.getPropertyName()}, ${this.toPropertyValue(e)})` : `var(${this.getPropertyName()})`, e?.mapReference && (t = e.mapReference(t)), t
  }
 }
 class n extends r {
  constructor(e, t, o = e) {
   super(e, t, o)
  }
 }
 class a {
  tokens;
  static Default = Symbol("DEFAULT");
  constructor(e) {
   this.tokens = e, this.tokens = e
  }
  get(e) {
   return this.tokens[e]
  }
  getDefault() {
   if (a.Default in this.tokens) {
    let e = this.tokens[a.Default];
    if (e instanceof r) return e;
    if (e) return e.getDefault()
   }
  }* keys() {
   for (let e of Object.getOwnPropertySymbols(this.tokens)) yield e;
   for (let e of Object.getOwnPropertyNames(this.tokens)) yield e
  }* entries() {
   for (let e of this.keys()) yield [e, this.get(e)]
  }* values() {
   for (let e of this.keys()) yield this.get(e)
  }
  toStyle() {
   return Object.entries(this.tokens).map(([e, t]) => t instanceof a ? t.toStyle() : `${t.getPropertyName()}: ${t.toPropertyValue()};`).join("\n")
  }
  getPropertyName() {
   return this.getDefault()?.getPropertyName() ?? ""
  }
  getPropertyDeclarations(e) {
   let t = {};
   for (let o of this.values()) Object.assign(t, o.getPropertyDeclarations(e));
   return t
  }
  toTailwindConfig(e) {
   let t = {};
   for (let [o, r] of this.entries()) {
    let n = o === a.Default ? "DEFAULT" : String(o).replace(/([A-Z])([A-Z])/g, "$1 $2").replace(/[A-Z]/g, e => `-${e.toLowerCase()}`);
    if (r instanceof a) {
     let o = r.toTailwindConfig(e);
     t[n] = o
    } else t[n] = r.toPropertyRef(e)
   }
   return t
  }
  toPropertyValue(e) {
   return this.tokens[a.Default]?.toPropertyValue(e) ?? ""
  }
  toResolvedRef(e) {
   return this.tokens[a.Default]?.toResolvedRef(e) ?? ""
  }
  toPropertyRef(e) {
   return this.tokens[a.Default]?.toPropertyRef(e) ?? ""
  }
 }
 let l = new a({
   none: new r("0px", "blur-none"),
   sm: new r("8px", "blur-sm"),
   md: new r("16px", "blur-md"),
   lg: new r("24px", "blur-lg")
  }),
  i = (e, t) => new a(Object.fromEntries(Object.entries(t).map(([t, [o, r]]) => [t, new n(o, `clean-${e}-${t}`, r)]))),
  s = i("gray", {
   100: ["oklch(99.3% 0 0)", "oklch(17.5% 0.006 286)"],
   200: ["oklch(98.2% 0 0)", "oklch(19.5% 0.006 286)"],
   300: ["oklch(96.1% 0 0)", "oklch(26.5% 0.006 286)"],
   400: ["oklch(94% 0 0)", "oklch(31.5% 0.006 286)"],
   500: ["oklch(91.8% 0 0)", "oklch(36.5% 0.006 286)"],
   600: ["oklch(89.4% 0 0)", "oklch(41% 0.006 286)"],
   700: ["oklch(86.5% 0 0)", "oklch(45.9% 0.006 286)"],
   800: ["oklch(81.8% 0 0)", "oklch(54.9% 0.006 286)"],
   900: ["oklch(64.9% 0 0)", "oklch(64.9% 0.003 286)"],
   1e3: ["oklch(60.6% 0 0)", "oklch(72% 0.003 286)"],
   1100: ["oklch(50.3% 0 0)", "oklch(86.3% 0.003 286)"],
   1200: ["oklch(37.5% 0 0)", "oklch(93.3% 0.003 286)"]
  }),
  c = i("blue", {
   50: ["oklch(97.5% 0.011 264.5)", "oklch(19.1% 0.024 262.2)"],
   200: ["oklch(94.5% 0.026 264.4)", "oklch(22.4% 0.04 264.2)"],
   300: ["oklch(89% 0.053 264.3)", "oklch(28.6% 0.075 264.4)"],
   400: ["oklch(81.1% 0.094 263.8)", "oklch(33.4% 0.106 264.5)"],
   500: ["oklch(71% 0.151 264.1)", "oklch(38% 0.136 264.4)"],
   600: ["oklch(63.1% 0.198 264.2)", "oklch(42.4% 0.17 264.3)"],
   700: ["oklch(52.6% 0.264 264.2)", "oklch(47.1% 0.21 264.1)"],
   800: ["oklch(47.9% 0.24 264.2)", "oklch(50.6% 0.235 264.2)"],
   900: ["oklch(40.5% 0.196 264.3)", "oklch(52.6% 0.264 264.2)"],
   1e3: ["oklch(33.4% 0.14 264.2)", "oklch(63.1% 0.198 264.2)"],
   1100: ["oklch(28.5% 0.109 263.9)", "oklch(81.1% 0.094 263.8)"],
   1200: ["oklch(24.6% 0.084 264.1)", "oklch(93.9% 0.027 265.5)"]
  }),
  p = i("green", {
   300: ["oklch(95.6% 0.042 145)", "oklch(27.2% 0.076 145)"],
   500: ["oklch(90.2% 0.082 145)", "oklch(36.94% 0.1215 143.54)"],
   900: ["oklch(62.3% 0.178 145)", "oklch(62.3% 0.178 145)"],
   1200: ["oklch(34.8% 0.095 145)", "oklch(91.9% 0.063 145)"]
  }),
  d = i("yellow", {
   200: ["oklch(98.5% 0.021 91.9)", "oklch(22.3% 0.037 91)"],
   500: ["oklch(93.8% 0.097 94.6)", "oklch(38.45% 0.08 78.8)"],
   800: ["oklch(83.6% 0.171 90.3)", "oklch(59.34% 0.1233 78.95)"],
   1200: ["oklch(38.6% 0.079 88.4)", "oklch(94.3% 0.063 91)"]
  }),
  g = i("orange", {
   300: ["oklch(95.6% 0.032 70.4)", "oklch(28.43% 0.0723 52.87)"],
   600: ["oklch(87.81% 0.0864 65.27)", "oklch(43.5% 0.132 41.7)"],
   700: ["oklch(84% 0.111 62.1)", "oklch(50.3% 0.151 42.2)"],
   900: ["oklch(67.16% 0.1764 50.45)", "oklch(67.16% 0.1764 50.45)"],
   1200: ["oklch(37.7% 0.096 52.5)", "oklch(92.3% 0.052 64.8)"]
  }),
  u = i("red", {
   300: ["oklch(95.5% 0.023 16.3)", "oklch(29.5% 0.082 17)"],
   500: ["oklch(90.82% 0.048 16)", "oklch(39.4% 0.133 17)"],
   700: ["oklch(84.3% 0.087 16.3)", "oklch(51.3% 0.168 17)"],
   900: ["oklch(64.7% 0.176 17)", "oklch(64.7% 0.176 17)"],
   1e3: ["oklch(61% 0.186 17)", "oklch(69.9% 0.166 17)"],
   1100: ["oklch(49% 0.155 17)", "oklch(84.7% 0.084 16.1)"],
   1200: ["oklch(36.7% 0.102 17)", "oklch(91.3% 0.045 16.1)"]
  }),
  f = new n("oklch(100% 0 0)", "clean-white"),
  w = new n("oklch(0% 0 0 / 4%)", "clean-black-alpha-4"),
  b = new n("oklch(100% 0 0 / 4%)", "clean-white-alpha-4"),
  m = new n("oklch(100% 0 0 / 8%)", "clean-white-alpha-8"),
  h = new a({
   white: f,
   blackAlpha4: w,
   whiteAlpha4: b,
   whiteAlpha8: m,
   gray: s,
   blue: c,
   green: p,
   yellow: d,
   orange: g,
   red: u
  }),
  v = new n(s.get(100), "clean-background", s.get(200)),
  x = new n(s.get(300), "clean-secondary", "oklch(23.5% 0.006 286)"),
  k = new n(f, "clean-surface", s.get(300)),
  y = new n(c.get(700), "clean-accent", "oklch(58.1% 0.229 262.8)"),
  F = new n(u.get(1e3), "clean-status-danger-solid", u.get(700)),
  C = new n(s.get(1200), "clean-inverse"),
  D = new n(c.get(200), "clean-status-info-background", "oklch(25.5% 0.058 264.3)"),
  T = new n(u.get(300), "clean-status-danger-background"),
  E = (e, t, o, r) => new n(`color-mix(in srgb, var(${t.getPropertyName()}), ${o})`, e, `color-mix(in srgb, var(${t.getPropertyName()}), ${r})`),
  P = (e, t, o) => ({
   backgroundEmphasis: t,
   backgroundEmphasisHover: E(`clean-status-${e}-background-emphasis-hover`, t, "black 4%", "white 8%"),
   foregroundEmphasis: o
  }),
  S = (e, t) => new a({
   start: new n("transparent", `clean-scroll-mask-${e}-start`),
   middle: new n(`color-mix(in oklch, var(${t.getPropertyName()}) 45%, transparent)`, `clean-scroll-mask-${e}-middle`),
   end: new n(t, `clean-scroll-mask-${e}-end`)
  }),
  z = new a({
   background: v,
   foreground: new n(s.get(1200), "clean-foreground", s.get(1100)),
   secondary: x,
   secondaryHover: E("clean-secondary-hover", x, "black 4%", "white 8%"),
   secondaryForeground: new n(s.get(1100), "clean-secondary-foreground", s.get(900)),
   surface: k,
   surfaceInteractionHover: E("clean-surface-interaction-hover", k, "black 4%", "white 8%"),
   surfaceHover: E("clean-surface-hover", k, "black 10%", "white 12%"),
   surfaceForeground: new n(s.get(1200), "clean-surface-foreground", s.get(1100)),
   popover: new n(f, "clean-popover", s.get(300)),
   popoverForeground: new n(s.get(1200), "clean-popover-foreground", s.get(1100)),
   muted: new n(w, "clean-muted", b),
   mutedHover: new n("oklch(0% 0 0 / 7.84%)", "clean-muted-hover", "oklch(100% 0 0 / 11.68%)"),
   mutedPressed: new n("oklch(0% 0 0 / 9.76%)", "clean-muted-pressed", "oklch(100% 0 0 / 15.52%)"),
   mutedForeground: new n(s.get(1100), "clean-muted-foreground", s.get(900)),
   accent: y,
   accentHover: E("clean-accent-hover", y, "black 8%", "black 8%"),
   accentPressed: E("clean-accent-pressed", y, "black 12%", "black 12%"),
   accentForeground: new n(f, "clean-accent-foreground"),
   accentText: new n(c.get(700), "clean-accent-text", "oklch(67% 0.18 264.2)"),
   inverse: C,
   inverseHover: E("clean-inverse-hover", C, "white 8%", "black 4%"),
   inverseForeground: new n(f, "clean-inverse-foreground", s.get(100)),
   borderSubtle: new n(s.get(400), "clean-border-subtle", "oklch(100% 0 0 / 4%)"),
   border: new n(s.get(600), "clean-border", "oklch(100% 0 0 / 7%)"),
   borderAccent: new n(c.get(700), "clean-border-accent", c.get(1e3)),
   borderAccentStrong: new n(c.get(800), "clean-border-accent-strong"),
   borderError: new n(u.get(900), "clean-border-error"),
   input: new n(s.get(700), "clean-input", "oklch(100% 0 0 / 10%)"),
   control: new n(s.get(800), "clean-control", s.get(600)),
   controlBorder: new n(s.get(1e3), "clean-control-border", s.get(800)),
   ring: new n(c.get(600), "clean-ring", c.get(1e3)),
   link: new a({
    foreground: new n("oklch(56% 0.2 266)", "clean-link-foreground", c.get(1100)),
    icon: new n(s.get(900), "clean-link-icon"),
    underline: new n(c.get(400), "clean-link-underline")
   }),
   progress: new a({
    start: new n(c.get(400), "clean-progress-start", c.get(700)),
    end: new n(c.get(700), "clean-progress-end", c.get(1e3))
   }),
   scrollMask: new a({
    default: S("default", v),
    secondary: S("secondary", x),
    surface: S("surface", k)
   }),
   interaction: new a({
    hover: new n(w, "clean-interaction-hover", m),
    hoverInverse: new n(m, "clean-interaction-hover-inverse", w),
    pressed: new n("oklch(0% 0 0 / 6%)", "clean-interaction-pressed", "oklch(100% 0 0 / 12%)")
   }),
   status: new a({
    info: new a({
     background: D,
     backgroundHover: E("clean-status-info-background-hover", D, "black 4%", "white 8%"),
     ...P("info", new n(c.get(300), "clean-status-info-background-emphasis"), new n(c.get(1200), "clean-status-info-foreground-emphasis")),
     foreground: new n(c.get(700), "clean-status-info-foreground", c.get(1e3)),
     border: new n(c.get(400), "clean-status-info-border"),
     onSolid: new n(f, "clean-status-info-on-solid")
    }),
    success: new a({
     background: new n(p.get(300), "clean-status-success-background"),
     ...P("success", new n(p.get(500), "clean-status-success-background-emphasis"), new n(p.get(1200), "clean-status-success-foreground-emphasis")),
     foreground: new n(p.get(900), "clean-status-success-foreground"),
     border: new n(p.get(500), "clean-status-success-border"),
     onSolid: new n(f, "clean-status-success-on-solid")
    }),
    caution: new a({
     background: new n(d.get(200), "clean-status-caution-background"),
     ...P("caution", new n(d.get(500), "clean-status-caution-background-emphasis"), new n(d.get(1200), "clean-status-caution-foreground-emphasis")),
     foreground: new n(d.get(800), "clean-status-caution-foreground"),
     border: new n(d.get(500), "clean-status-caution-border"),
     onSolid: new n(f, "clean-status-caution-on-solid")
    }),
    warning: new a({
     background: new n(g.get(300), "clean-status-warning-background"),
     ...P("warning", new n(g.get(600), "clean-status-warning-background-emphasis"), new n(g.get(1200), "clean-status-warning-foreground-emphasis")),
     foreground: new n(g.get(900), "clean-status-warning-foreground"),
     border: new n(g.get(700), "clean-status-warning-border"),
     onSolid: new n(f, "clean-status-warning-on-solid")
    }),
    danger: new a({
     background: T,
     backgroundHover: E("clean-status-danger-background-hover", T, "black 4%", "white 8%"),
     ...P("danger", new n(u.get(500), "clean-status-danger-background-emphasis"), new n(u.get(1200), "clean-status-danger-foreground-emphasis")),
     foreground: new n(u.get(900), "clean-status-danger-foreground", u.get(1e3)),
     border: new n(u.get(700), "clean-status-danger-border"),
     onSolid: new n(f, "clean-status-danger-on-solid"),
     solid: F,
     solidHover: E("clean-status-danger-solid-hover", F, "white 8%", "black 4%"),
     borderStrong: new n(u.get(1100), "clean-status-danger-border-strong", u.get(1e3))
    })
   })
  }),
  A = new a({
   0: new r("#FFFFFF", "palette-gray-0", "#1E1E1F"),
   50: new r("#FCFCFD", "palette-gray-50", "#212122"),
   100: new r("#F6F7F9", "palette-gray-100", "#232324"),
   200: new r("#E7EAEE", "palette-gray-200", "#2A2A2C"),
   300: new r("#D3D8DF", "palette-gray-300", "#323234"),
   400: new r("#BEC5D0", "palette-gray-400", "#434346"),
   500: new r("#A6B0BF", "palette-gray-500", "#52525B"),
   600: new r("#8896AA", "palette-gray-600", "#5E5E64"),
   700: new r("#64748B", "palette-gray-700", "#7A7A80"),
   800: new r("#515E71", "palette-gray-800", "#A3A3A8"),
   900: new r("#37404D", "palette-gray-900", "#C6C6CA"),
   950: new r("#22282F", "palette-gray-950", "#E5E5E6")
  }),
  B = new a({
   50: new r("#FAFBFF", "palette-blue-50", "#212122"),
   100: new r("#F0F4FF", "palette-blue-100", "#222327"),
   200: new r("#DBE4FF", "palette-blue-200", "#272A34"),
   300: new r("#C2D1FF", "palette-blue-300", "#2B3146"),
   400: new r("#A3BAFF", "palette-blue-400", "#354169"),
   500: new r("#85A3FF", "palette-blue-500", "#3A4E90"),
   600: new r("#5C85FF", "palette-blue-600", "#3555BA"),
   700: new r("#144FFF", "palette-blue-700", "#286CFF"),
   800: new r("#0037DB", "palette-blue-800", "#74A1FF"),
   900: new r("#00289E", "palette-blue-900", "#AAC7FF"),
   950: new r("#00134D", "palette-blue-950", "#D8E6FF")
  }),
  R = new a({
   50: new r("#FFFEFA", "palette-yellow-50", "#212120"),
   100: new r("#FEFBF1", "palette-yellow-100", "#242320"),
   200: new r("#FCF6D9", "palette-yellow-200", "#2D2A1F"),
   300: new r("#FAEEBD", "palette-yellow-300", "#38321C"),
   400: new r("#F7E7A1", "palette-yellow-400", "#4D4318"),
   500: new r("#F5E085", "palette-yellow-500", "#625200"),
   600: new r("#F2D75F", "palette-yellow-600", "#6F5E00"),
   700: new r("#EFCE3F", "palette-yellow-700", "#907900"),
   800: new r("#C6A410", "palette-yellow-800", "#C2A003"),
   900: new r("#846E0B", "palette-yellow-900", "#DDC671"),
   950: new r("#423705", "palette-yellow-950", "#F2E6B4")
  }),
  $ = new a({
   50: new r("#FFFDFA", "palette-orange-50", "#222120"),
   100: new r("#FEF9F0", "palette-orange-100", "#252320"),
   200: new r("#FDECCE", "palette-orange-200", "#30291E"),
   300: new r("#FCE2B6", "palette-orange-300", "#3C301C"),
   400: new r("#FAD38E", "palette-orange-400", "#563F12"),
   500: new r("#F9C56C", "palette-orange-500", "#6E4C00"),
   600: new r("#F7B23B", "palette-orange-600", "#7F5500"),
   700: new r("#F59E0B", "palette-orange-700", "#A56800"),
   800: new r("#C98208", "palette-orange-800", "#DA9229"),
   900: new r("#7F5305", "palette-orange-900", "#EEBD7C"),
   950: new r("#452C03", "palette-orange-950", "#FFE0B8")
  }),
  j = new a({
   50: new r("#FCFEFB", "palette-green-50", "#212120"),
   100: new r("#F5FCF2", "palette-green-100", "#222421"),
   200: new r("#DBF5D1", "palette-green-200", "#242E20"),
   300: new r("#C1EDB0", "palette-green-300", "#25391D"),
   400: new r("#A1E486", "palette-green-400", "#274F14"),
   500: new r("#7DDA58", "palette-green-500", "#266300"),
   600: new r("#5BCC2D", "palette-green-600", "#287100"),
   700: new r("#50B428", "palette-green-700", "#359200"),
   800: new r("#419220", "palette-green-800", "#6ABB4E"),
   900: new r("#2C6416", "palette-green-900", "#9DDA8B"),
   950: new r("#1C3F0E", "palette-green-950", "#C9F4BC")
  }),
  O = new a({
   50: new r("#FCFAFF", "palette-purple-50", "#212122"),
   100: new r("#F6F0FF", "palette-purple-100", "#242227"),
   200: new r("#EBDCFE", "palette-purple-200", "#2D2734"),
   300: new r("#DDC4FD", "palette-purple-300", "#382C46"),
   400: new r("#CBA6FC", "palette-purple-400", "#4D3669"),
   500: new r("#BA88FB", "palette-purple-500", "#623C8F"),
   600: new r("#9D57FA", "palette-purple-600", "#7233BE"),
   700: new r("#6107D8", "palette-purple-700", "#804CFF"),
   800: new r("#5006B2", "palette-purple-800", "#A48FFF"),
   900: new r("#3E048A", "palette-purple-900", "#C6BCFF"),
   950: new r("#24034F", "palette-purple-950", "#E6E1FF")
  }),
  N = new a({
   50: new r("#FEFBFD", "palette-pink-50", "#222121"),
   100: new r("#FDF2F9", "palette-pink-100", "#262224"),
   150: new r("#E3EDFB", "palette-pink-150", "#23272C"),
   200: new r("#F9DDEF", "palette-pink-200", "#31272E"),
   250: new r("#E6E9EF", "palette-pink-250", "#2D2E31"),
   300: new r("#F5C7E5", "palette-pink-300", "#3F2B38"),
   400: new r("#EFA9D7", "palette-pink-400", "#5C344F"),
   500: new r("#E986C6", "palette-pink-500", "#7C3565"),
   600: new r("#E057B0", "palette-pink-600", "#9C2776"),
   700: new r("#BD2386", "palette-pink-700", "#CA3391"),
   800: new r("#9B1D6F", "palette-pink-800", "#EF6FBA"),
   900: new r("#741553", "palette-pink-900", "#FFA6D7"),
   950: new r("#490E34", "palette-pink-950", "#FFD9EC")
  }),
  W = new a({
   50: new r("#FFEBEB", "palette-red-50", "#261F1F"),
   100: new r("#FDF2F2", "palette-red-100", "#262222"),
   200: new r("#F9DDDC", "palette-red-200", "#322727"),
   300: new r("#F6C8C6", "palette-red-300", "#412C2C"),
   400: new r("#F2AFAB", "palette-red-400", "#5E3736"),
   500: new r("#ED918C", "palette-red-500", "#7D3D3B"),
   600: new r("#E66760", "palette-red-600", "#9F3633"),
   700: new r("#CD2A20", "palette-red-700", "#D8362A"),
   800: new r("#AC221B", "palette-red-800", "#FE7162"),
   900: new r("#7C1813", "palette-red-900", "#FFAFA3"),
   950: new r("#4F100C", "palette-red-950", "#FFDCD7")
  });
 e.s(["j", 0, B, "d", 0, A, "l", 0, j, "f", 0, $, "a", 0, N, "K", 0, O, "W", 0, W, "M", 0, R], 600161);
 let H = new n("#000D331a", "color-shadow"),
  I = new n(B.get(600), "color-focus", B.get(800)),
  L = new a({
   bannerInfoActionHover: new n("color-mix(in srgb, #132D95 8%, #D7E6FF)", "color-surface-banner-info-action-hover", B.get(300)),
   default: new a({
    [a.Default]: new n(A.get(0), "color-surface-default"),
    hover: new n(A.get(100), "color-surface-default-hover"),
    active: new n(A.get(200), "color-surface-default-active")
   }),
   input: new n(A.get(0), "color-surface-input"),
   inverse: new n(A.get(950), "color-surface-inverse"),
   overlay: new a({
    dark: new n("#FFFFFF3D", "color-surface-overlay-dark", "#0000003D")
   }),
   primary: new a({
    [a.Default]: new n(B.get(700), "color-surface-primary"),
    hover: new n(B.get(800), "color-surface-primary-hover", "#1D60F3"),
    active: new n(B.get(900), "color-surface-primary-active", "#1357E8")
   }),
   primaryLight: new a({
    [a.Default]: new n(B.get(100), "color-surface-primary-light"),
    hover: new n(B.get(300), "color-surface-primary-light-hover"),
    active: new n(B.get(400), "color-surface-primary-light-active")
   }),
   secondary: new a({
    [a.Default]: new n(A.get(100), "color-surface-secondary", A.get(200)),
    hover: new n(A.get(200), "color-surface-secondary-hover", A.get(300)),
    active: new n(A.get(300), "color-surface-secondary-active")
   }),
   positive: new a({
    [a.Default]: new n(j.get(700), "color-surface-positive"),
    hover: new n(j.get(800), "color-surface-positive-hover", "#308600"),
    light: new a({
     [a.Default]: new n(j.get(200), "color-surface-positive-light"),
     hover: new n(j.get(300), "color-surface-positive-light-hover")
    })
   }),
   warning: new a({
    [a.Default]: new n($.get(700), "color-surface-warning"),
    hover: new n($.get(800), "color-surface-warning-hover", "#985F00"),
    light: new a({
     [a.Default]: new n($.get(200), "color-surface-warning-light"),
     hover: new n($.get(300), "color-surface-warning-light-hover")
    })
   }),
   negative: new a({
    [a.Default]: new n(W.get(700), "color-surface-negative"),
    hover: new n(W.get(800), "color-surface-negative-hover", "#CB271E"),
    light: new a({
     [a.Default]: new n(W.get(200), "color-surface-negative-light"),
     hover: new n(W.get(300), "color-surface-negative-light-hover")
    })
   }),
   state: new a({
    disabled: new n(A.get(100), "color-surface-state-disabled"),
    selected: new a({
     [a.Default]: new n(B.get(700), "color-surface-state-selected"),
     hover: new n(B.get(800), "color-surface-state-selected-hover", "#1D60F3"),
     active: new n(B.get(900), "color-surface-state-selected-active", "#1357E8"),
     light: new a({
      [a.Default]: new n(B.get(200), "color-surface-state-selected-light"),
      hover: new n(B.get(300), "color-surface-state-selected-light-hover"),
      active: new n(B.get(400), "color-surface-state-selected-light-active")
     })
    })
   }),
   switch: new n(A.get(400), "color-surface-switch")
  }),
  U = new a({
   default: new n(A.get(950), "color-content-default"),
   subtle: new n(A.get(800), "color-content-subtle"),
   muted: new n(A.get(600), "color-content-muted", A.get(800)),
   button: new n(A.get(0), "color-content-button", "#FFFFFF"),
   inverse: new n(A.get(0), "color-content-inverse"),
   onInverse: new n(A.get(0), "color-content-on-inverse"),
   onPrimary: new n(A.get(0), "color-content-on-primary", "#FFFFFF"),
   onPrimaryLight: new n(B.get(700), "color-content-on-primary-light", B.get(800)),
   onPositive: new n(A.get(0), "color-content-on-positive", "#FFFFFF"),
   onWarning: new n(A.get(0), "color-content-on-warning", "#FFFFFF"),
   onNegative: new n(A.get(0), "color-content-on-negative", "#FFFFFF"),
   transcript: new n("#000000", "color-content-transcript", A.get(950)),
   primary: new a({
    [a.Default]: new n(B.get(700), "color-content-primary", B.get(800)),
    subtle: new n(B.get(500), "color-content-primary-subtle", B.get(700)),
    strong: new n(B.get(800), "color-content-primary-strong", B.get(900))
   }),
   positive: new a({
    [a.Default]: new n(j.get(700), "color-content-positive", j.get(800)),
    subtle: new n(j.get(500), "color-content-positive-subtle", j.get(700)),
    strong: new n(j.get(800), "color-content-positive-strong", j.get(900))
   }),
   warning: new a({
    [a.Default]: new n($.get(700), "color-content-warning", $.get(800)),
    subtle: new n($.get(500), "color-content-warning-subtle", $.get(700)),
    strong: new n($.get(800), "color-content-warning-strong", $.get(900))
   }),
   negative: new a({
    [a.Default]: new n(W.get(700), "color-content-negative", W.get(800)),
    subtle: new n(W.get(500), "color-content-negative-subtle", W.get(700)),
    strong: new n(W.get(800), "color-content-negative-strong", W.get(900))
   }),
   state: new a({
    focused: new n(B.get(700), "color-content-state-focused", B.get(800)),
    selected: new n(B.get(700), "color-content-state-selected", B.get(800)),
    disabled: new n(A.get(500), "color-content-state-disabled")
   })
  }),
  V = new a({
   default: new a({
    [a.Default]: new n(A.get(400), "color-border-default"),
    hover: new n(A.get(600), "color-border-default-hover")
   }),
   input: new a({
    [a.Default]: new n(A.get(300), "color-border-input"),
    hover: new n(A.get(400), "color-border-input-hover")
   }),
   inverse: new n(A.get(0), "color-border-inverse"),
   subtle: new a({
    [a.Default]: new n(A.get(300), "color-border-subtle"),
    hover: new n(A.get(400), "color-border-subtle-hover")
   }),
   primary: new a({
    [a.Default]: new n(B.get(400), "color-border-primary"),
    hover: new n(B.get(500), "color-border-primary-hover"),
    strong: new a({
     [a.Default]: new n(B.get(700), "color-border-primary-strong"),
     hover: new n(B.get(800), "color-border-primary-strong-hover")
    })
   }),
   positive: new a({
    [a.Default]: new n(j.get(400), "color-border-positive"),
    hover: new n(j.get(500), "color-border-positive-hover"),
    strong: new a({
     [a.Default]: new n(j.get(700), "color-border-positive-strong"),
     hover: new n(j.get(800), "color-border-positive-strong-hover")
    })
   }),
   warning: new a({
    [a.Default]: new n(R.get(600), "color-border-warning"),
    hover: new n(R.get(700), "color-border-warning-hover"),
    strong: new a({
     [a.Default]: new n(R.get(700), "color-border-warning-strong"),
     hover: new n(R.get(800), "color-border-warning-strong-hover")
    })
   }),
   negative: new a({
    [a.Default]: new n(W.get(400), "color-border-negative"),
    hover: new n(W.get(500), "color-border-negative-hover"),
    strong: new a({
     [a.Default]: new n(W.get(700), "color-border-negative-strong"),
     hover: new n(W.get(800), "color-border-negative-strong-hover")
    })
   }),
   state: new a({
    selected: new n(B.get(700), "color-border-state-selected"),
    disabled: new n(A.get(200), "color-border-state-disabled"),
    focused: new n(B.get(600), "color-border-state-focused", B.get(800))
   })
  }),
  M = new a({
   5: new n("#1a1a1a0d", "color-alpha-5", "#FFFFFF0D"),
   10: new n("#1a1a1a1a", "color-alpha-10", "#FFFFFF1A"),
   20: new n("#1a1a1a33", "color-alpha-20", "#FFFFFF33"),
   30: new n("#1a1a1a4d", "color-alpha-30", "#FFFFFF4D"),
   40: new n("#1a1a1a66", "color-alpha-40", "#FFFFFF66"),
   50: new n("#1a1a1a80", "color-alpha-50", "#FFFFFF80")
  }),
  G = new a({
   solid: new a({
    blue: new a({
     [a.Default]: new n(B.get(700), "color-avatar-solid-blue"),
     text: new n(A.get(0), "color-avatar-solid-blue-text", "#FFFFFF")
    }),
    gray: new a({
     [a.Default]: new n(A.get(700), "color-avatar-solid-gray"),
     text: new n(A.get(0), "color-avatar-solid-gray-text", "#FFFFFF")
    }),
    yellow: new a({
     [a.Default]: new n(R.get(700), "color-avatar-solid-yellow"),
     text: new n(A.get(0), "color-avatar-solid-yellow-text", "#FFFFFF")
    }),
    orange: new a({
     [a.Default]: new n($.get(700), "color-avatar-solid-orange"),
     text: new n(A.get(0), "color-avatar-solid-orange-text", "#FFFFFF")
    }),
    green: new a({
     [a.Default]: new n(j.get(700), "color-avatar-solid-green"),
     text: new n(A.get(0), "color-avatar-solid-green-text", "#FFFFFF")
    }),
    purple: new a({
     [a.Default]: new n(O.get(700), "color-avatar-solid-purple"),
     text: new n(A.get(0), "color-avatar-solid-purple-text", "#FFFFFF")
    }),
    pink: new a({
     [a.Default]: new n(N.get(700), "color-avatar-solid-pink"),
     text: new n(A.get(0), "color-avatar-solid-pink-text", "#FFFFFF")
    }),
    red: new a({
     [a.Default]: new n(W.get(700), "color-avatar-solid-red"),
     text: new n(A.get(0), "color-avatar-solid-red-text", "#FFFFFF")
    }),
    empty: new a({
     [a.Default]: new n(A.get(200), "color-avatar-solid-empty"),
     text: new n(A.get(950), "color-avatar-solid-empty-text")
    })
   })
  }),
  X = new a({
   primary: new a({
    bg: new a({
     [a.Default]: new n(B.get(700), "color-button-primary-bg"),
     hover: new n(B.get(800), "color-button-primary-hover-bg", "#1D60F3"),
     active: new n(B.get(900), "color-button-primary-active-bg", "#1357E8"),
     pressed: new n(B.get(900), "color-button-primary-pressed-bg", "#1357E8"),
     disabled: new n(L.get("state").get("disabled"), "color-button-primary-disabled-bg")
    }),
    text: new a({
     [a.Default]: new n(A.get(0), "color-button-primary-text", "#FFFFFF"),
     disabled: new n(U.get("state").get("disabled"), "color-button-primary-text-disabled")
    })
   }),
   softPrimary: new a({
    bg: new a({
     [a.Default]: new n("#D5E7FB", "color-button-soft-primary-bg", B.get(100)),
     hover: new n("#B8D7F9", "color-button-soft-primary-bg-hover", B.get(200)),
     active: new n(B.get(400), "color-button-soft-primary-bg-active"),
     pressed: new n(B.get(400), "color-button-soft-primary-bg-pressed"),
     disabled: new n(L.get("state").get("disabled"), "color-button-soft-primary-bg-disabled")
    }),
    text: new a({
     [a.Default]: new n(B.get(700), "color-button-soft-primary-text", B.get(800)),
     disabled: new n(U.get("state").get("disabled"), "color-button-soft-primary-text-disabled")
    })
   }),
   softNeutral: new a({
    bg: new a({
     [a.Default]: new n(A.get(200), "color-button-soft-neutral-bg"),
     legacyBase: new n(A.get(200), "color-button-soft-neutral-bg-legacy-base"),
     hover: new n(A.get(300), "color-button-soft-neutral-bg-hover"),
     legacyHover: new n(A.get(300), "color-button-soft-neutral-bg-legacy-hover"),
     active: new n(A.get(300), "color-button-soft-neutral-bg-active"),
     legacyActive: new n(A.get(400), "color-button-soft-neutral-bg-legacy-active"),
     pressed: new n(A.get(300), "color-button-soft-neutral-bg-pressed"),
     legacyPressed: new n(A.get(400), "color-button-soft-neutral-bg-legacy-pressed"),
     disabled: new n(L.get("state").get("disabled"), "color-button-soft-neutral-bg-disabled")
    }),
    text: new a({
     [a.Default]: new n(A.get(950), "color-button-soft-neutral-text"),
     disabled: new n(U.get("state").get("disabled"), "color-button-soft-neutral-text-disabled")
    })
   }),
   outlinePrimary: new a({
    bg: new a({
     [a.Default]: new n("transparent", "color-button-outline-primary-bg"),
     legacyBase: new n(A.get(0), "color-button-outline-primary-bg-legacy-base"),
     hover: new n(B.get(100), "color-button-outline-primary-bg-hover"),
     active: new n(B.get(200), "color-button-outline-primary-bg-active"),
     pressed: new n(B.get(200), "color-button-outline-primary-bg-pressed"),
     disabled: new n(L.get("state").get("disabled"), "color-button-outline-primary-bg-disabled")
    }),
    text: new a({
     [a.Default]: new n(A.get(950), "color-button-outline-primary-text"),
     disabled: new n(U.get("state").get("disabled"), "color-button-outline-primary-text-disabled")
    }),
    border: new a({
     [a.Default]: new n(B.get(700), "color-button-outline-primary-outline"),
     disabled: new n(V.get("state").get("disabled"), "color-button-outline-primary-outline-disabled")
    })
   }),
   outlineNeutral: new a({
    bg: new a({
     [a.Default]: new n("transparent", "color-button-outline-neutral-bg"),
     legacyBase: new n(A.get(0), "color-button-outline-neutral-bg-legacy-base"),
     hover: new n(A.get(100), "color-button-outline-neutral-bg-hover", A.get(200)),
     active: new n(A.get(200), "color-button-outline-neutral-bg-active"),
     pressed: new n(A.get(200), "color-button-outline-neutral-bg-pressed"),
     disabled: new n(L.get("state").get("disabled"), "color-button-outline-neutral-bg-disabled")
    }),
    text: new a({
     [a.Default]: new n(A.get(950), "color-button-outline-neutral-text"),
     disabled: new n(U.get("state").get("disabled"), "color-button-outline-neutral-text-disabled")
    }),
    border: new a({
     [a.Default]: new n(A.get(400), "color-button-outline-neutral-outline"),
     disabled: new n(V.get("state").get("disabled"), "color-button-outline-neutral-outline-disabled")
    })
   }),
   ghost: new a({
    bg: new a({
     [a.Default]: new n("transparent", "color-button-ghost-bg"),
     hover: new n(A.get(100), "color-button-ghost-bg-hover", A.get(200)),
     active: new n(A.get(200), "color-button-ghost-bg-active"),
     pressed: new n(A.get(200), "color-button-ghost-bg-pressed"),
     disabled: new n(L.get("state").get("disabled"), "color-button-ghost-bg-disabled")
    }),
    text: new a({
     [a.Default]: new n(A.get(950), "color-button-subtle-text"),
     disabled: new n(U.get("state").get("disabled"), "color-button-subtle-text-disabled")
    })
   }),
   negative: new a({
    bg: new a({
     [a.Default]: new n(W.get(700), "color-button-negative-bg"),
     hover: new n(W.get(800), "color-button-negative-bg-hover", "#CB271E"),
     active: new n(W.get(900), "color-button-negative-bg-active", "#C11812"),
     pressed: new n(W.get(900), "color-button-negative-bg-pressed", "#C11812"),
     disabled: new n(L.get("state").get("disabled"), "color-button-negative-bg-disabled")
    }),
    text: new a({
     [a.Default]: new n(A.get(0), "color-button-negative-text", "#FFFFFF"),
     disabled: new n(U.get("state").get("disabled"), "color-button-negative-text-disabled")
    })
   })
  }),
  _ = new a({
   gray: new a({
    [a.Default]: new n(A.get(200), "color-tag-gray"),
    hover: new n(A.get(300), "color-tag-gray-hover"),
    active: new n(A.get(400), "color-tag-gray-active")
   }),
   blue: new a({
    [a.Default]: new n(B.get(200), "color-tag-blue"),
    hover: new n(B.get(300), "color-tag-blue-hover"),
    active: new n(B.get(400), "color-tag-blue-active")
   }),
   yellow: new a({
    [a.Default]: new n(R.get(200), "color-tag-yellow"),
    hover: new n(R.get(300), "color-tag-yellow-hover"),
    active: new n(R.get(400), "color-tag-yellow-active")
   }),
   orange: new a({
    [a.Default]: new n($.get(200), "color-tag-orange"),
    hover: new n($.get(300), "color-tag-orange-hover"),
    active: new n($.get(400), "color-tag-orange-active")
   }),
   green: new a({
    [a.Default]: new n(j.get(200), "color-tag-green"),
    hover: new n(j.get(300), "color-tag-green-hover"),
    active: new n(j.get(400), "color-tag-green-active")
   }),
   darkGreen: new a({
    [a.Default]: new n(j.get(900), "color-tag-dark-green", j.get(400)),
    hover: new n(j.get(900), "color-tag-dark-green-hover", j.get(400)),
    active: new n(j.get(900), "color-tag-dark-green-active", j.get(400))
   }),
   purple: new a({
    [a.Default]: new n(O.get(200), "color-tag-purple"),
    hover: new n(O.get(300), "color-tag-purple-hover"),
    active: new n(O.get(400), "color-tag-purple-active")
   }),
   pink: new a({
    [a.Default]: new n(N.get(200), "color-tag-pink"),
    hover: new n(N.get(300), "color-tag-pink-hover"),
    active: new n(N.get(400), "color-tag-pink-active")
   }),
   red: new a({
    [a.Default]: new n(W.get(200), "color-tag-red"),
    hover: new n(W.get(300), "color-tag-red-hover"),
    active: new n(W.get(400), "color-tag-red-active")
   })
  }),
  q = new a({
   default: new n("#0000001a", "color-overlay-default"),
   dark: new n("#0000004d", "color-overlay-dark"),
   darker: new n("#00000080", "color-overlay-darker")
  });
 e.s(["_", 0, M, "X", 0, G, "Y", 0, V, "k", 0, X, "p", 0, U, "U", 0, I, "W", 0, q, "x", 0, H, "A", 0, L, "c", 0, _], 217999);
 let K = new a({
   xs: new r(`0 1px 2px 0 ${o(H.value,.05)}`, "elevation-xs"),
   sm: new r(`0 1px 3px 0 ${o(H.value,.1)},0 1px 2px 0 ${o(H.value,.06)}`, "elevation-sm"),
   md: new r(`0 4px 6px -1px ${o(H.value,.08)},0 2px 4px -1px ${o(H.value,.06)}`, "elevation-md"),
   lg: new r(`0 10px 15px -3px ${o(H.value,.08)},0 4px 6px -2px ${o(H.value,.05)}`, "elevation-lg"),
   xl: new r(`0 16px 24px -2px ${o(H.value,.12)},0 6px 30px 5px ${o(H.value,.04)}`, "elevation-xl"),
   "2xl": new r(`0 25px 50px -12px ${o(H.value,.25)}`, "elevation-2xl")
  }),
  Y = e => `rgb(0 0 0 / ${e})`,
  Z = new a({
   "clean-100": new r(`0 2px 6px -1px ${Y(.05)}, 0 0 1px 2px ${Y(.04)}`, "elevation-clean-100"),
   "clean-200": new r(`0 4px 12px -2px ${Y(.07)}, 0 2px 4px -1px ${Y(.05)}`, "elevation-clean-200"),
   "clean-300": new r(`0 8px 20px -4px ${Y(.1)}, 0 2px 6px -1px ${Y(.08)}`, "elevation-clean-300"),
   "clean-400": new r(`0 12px 32px -6px ${Y(.12)}, 0 3px 8px -2px ${Y(.07)}`, "elevation-clean-400"),
   "clean-500": new r(`0 24px 64px -12px ${Y(.16)}, 0 4px 12px -3px ${Y(.08)}`, "elevation-clean-500")
  }),
  J = {
   h1: {
    color: "var(--Content-Default, #22282F) !important",
    fontStyle: "normal !important",
    fontSize: "var(--font-size-large, 18px) !important",
    fontWeight: "var(--font-weight-600, 600) !important",
    lineHeight: "32px !important",
    margin: ".75em 0 !important"
   },
   h2: {
    color: "var(--Content-Default, #22282F) !important",
    fontStyle: "normal !important",
    fontSize: "var(--font-size-large, 18px) !important",
    fontWeight: "var(--font-weight-600, 600) !important",
    lineHeight: "32px !important",
    margin: ".75em 0 !important"
   },
   h3: {
    color: "var(--Content-Default, #22282F) !important",
    fontStyle: "normal !important",
    fontSize: "var(--font-size-medium, 16px) !important",
    fontWeight: "var(--font-weight-600, 600) !important",
    lineHeight: "28px !important",
    margin: ".83em 0 !important"
   },
   h4: {
    color: "var(--Content-Default, #22282F) !important",
    fontStyle: "normal !important",
    fontSize: "var(--font-size-large, 16px) !important",
    fontWeight: "var(--font-weight-600, 600) !important",
    margin: "1.12em 0 !important"
   },
   h5: {
    color: "var(--Content-Default, #22282F) !important",
    fontStyle: "normal !important",
    fontSize: "var(--font-size-medium, 16px) !important",
    fontWeight: "var(--font-weight-600, 600) !important",
    margin: "1.12em 0 !important"
   },
   h6: {
    color: "var(--Content-Default, #22282F) !important",
    fontStyle: "normal !important",
    fontSize: "var(--font-size-small, 16px) !important",
    fontWeight: "var(--font-weight-600, 600) !important",
    margin: "1.12em 0 !important"
   },
   p: {
    color: "var(--Content-Default, #22282F) !important",
    fontStyle: "normal !important",
    fontSize: "var(--font-size-medium, 16px) !important",
    fontWeight: "var(--font-weight-400, 400) !important",
    lineHeight: "24px !important",
    margin: "1.12em 0 !important"
   },
   span: {
    color: "var(--Content-Default, #22282F) !important",
    fontStyle: "normal !important",
    fontSize: "var(--font-size-medium, 16px) !important",
    fontWeight: "var(--font-weight-400, 400) !important",
    lineHeight: "24px !important",
    margin: "1.12em 0 !important"
   },
   a: {
    color: "var(--Content-Primary, #144FFF) !important",
    fontStyle: "normal !important",
    fontSize: "var(--font-size-medium, 16px) !important",
    fontWeight: "var(--font-weight-400, 400) !important",
    lineHeight: "24px !important",
    textDecoration: "underline !important",
    textDecorationStyle: "underline !important",
    textDecorationSkipInk: "none !important",
    textDecordationThickness: "auto !important",
    textUnderlineOffset: "auto !important",
    textUnderlinePosition: "from-font !important",
    margin: "1.12em 0 !important"
   },
   strong: {
    fontWeight: "var(--font-weight-400, 600) !important"
   },
   em: {
    fontStyle: "italic !important"
   },
   b: {
    fontWeight: "var(--font-weight-400, 600) !important"
   },
   i: {
    fontStyle: "italic !important"
   },
   u: {
    textDecoration: "underline !important"
   },
   s: {
    textDecoration: "line-through !important"
   },
   cite: {
    fontStyle: "normal !important"
   },
   small: {
    fontSize: "13px !important"
   },
   mark: {
    fontSize: "16px !important"
   },
   del: {
    fontSize: "16px !important"
   },
   ins: {
    fontSize: "16px !important"
   },
   sub: {
    fontSize: "13px !important"
   },
   sup: {
    fontSize: "13px !important"
   },
   blockquote: {
    display: "flex !important",
    padding: "16px 0px 16px 20px !important",
    flexDirection: "column !important",
    alignItems: "flex-start !important",
    alignSelf: "stretch !important",
    color: "var(--Content-Default, #22282F) !important",
    fontStyle: "normal !important",
    fontSize: "var(--font-size-medium, 16px) !important",
    fontWeight: "var(--font-weight-400, 400) !important",
    lineHeight: "24px !important",
    borderLeft: "2px solid var(--Border-Subtle, #D3D8DF) !important"
   },
   pre: {
    fontSize: "14px !important"
   },
   code: {
    fontSize: "14px !important"
   },
   table: {
    fontSize: "16px !important",
    borderCollapse: "collapse !important",
    width: "100% !important",
    borderWidth: "1px !important",
    borderStyle: "solid !important",
    borderColor: V.get("default").toPropertyRef({
     fallback: !0
    })
   },
   th: {
    fontSize: "16px !important",
    fontWeight: "bold !important",
    borderWidth: "1px !important",
    borderStyle: "solid !important",
    borderColor: V.get("default").toPropertyRef({
     fallback: !0
    }),
    padding: "10px !important"
   },
   td: {
    fontSize: "16px !important",
    borderWidth: "1px !important",
    borderStyle: "solid !important",
    borderColor: V.get("default").toPropertyRef({
     fallback: !0
    }),
    padding: "10px !important"
   },
   caption: {
    fontSize: "14px !important",
    fontStyle: "italic"
   },
   ul: {
    fontSize: "var(--font-size-medium, 16px) !important",
    listStyleType: "disc !important",
    paddingLeft: "26px !important",
    margin: "10px 0px !important",
    lineHeight: "24px !important"
   },
   ol: {
    fontSize: "var(--font-size-medium, 16px) !important",
    listStyleType: "decimal !important",
    paddingLeft: "26px !important",
    margin: "10px 0px !important",
    lineHeight: "24px !important"
   },
   "ol ::marker": {
    color: "#1a1e26 !important"
   },
   li: {
    fontSize: "var(--font-size-medium, 16px) !important",
    lineHeight: "24px !important",
    fontWeight: "var(--font-weight-400, 400) !important",
    marginTop: "5px !important"
   },
   "li ::marker": {
    color: "#1a1e26 !important",
    paddingLeft: "6px !important"
   },
   dl: {
    fontSize: "16px !important"
   },
   dt: {
    fontSize: "16px !important",
    fontWeight: "bold"
   },
   dd: {
    fontSize: "16px !important"
   }
  },
  Q = new a({
   none: new r("0px", "radius-none"),
   sm: new r("4px", "radius-sm"),
   md: new r("8px", "radius-md"),
   lg: new r("12px", "radius-lg"),
   xl: new r("16px", "radius-xl"),
   "2xl": new r("24px", "radius-2xl"),
   "3xl": new r("32px", "radius-3xl"),
   clean: new r("10px", "radius-clean"),
   default: new r("10px", "radius-default"),
   full: new r("9999px", "radius-full")
  }),
  ee = {
   xs: "320px",
   sm: "640px",
   md: "768px",
   lg: "1024px",
   xl: "1280px",
   "2xl": "1440px",
   "3xl": "1920px"
  };
 e.s(["f", 0, ee], 139052);
 let et = new a({
   px: new r("1px", "space-px"),
   0: new r("0px", "space-0"),
   "0.5": new r("2px", "space-0p5"),
   1: new r("4px", "space-1"),
   "1.5": new r("6px", "space-1p5"),
   2: new r("8px", "space-2"),
   "2.5": new r("10px", "space-2p5"),
   3: new r("12px", "space-3"),
   "3.5": new r("14px", "space-3p5"),
   4: new r("16px", "space-4"),
   5: new r("20px", "space-5"),
   6: new r("24px", "space-6"),
   7: new r("28px", "space-7"),
   8: new r("32px", "space-8"),
   9: new r("36px", "space-9"),
   10: new r("40px", "space-10"),
   12: new r("48px", "space-12"),
   14: new r("56px", "space-14"),
   16: new r("64px", "space-16"),
   20: new r("80px", "space-20"),
   24: new r("96px", "space-24"),
   28: new r("112px", "space-28"),
   32: new r("128px", "space-32"),
   36: new r("144px", "space-36"),
   40: new r("160px", "space-40"),
   44: new r("176px", "space-44"),
   48: new r("192px", "space-48"),
   52: new r("208px", "space-52"),
   56: new r("224px", "space-56"),
   60: new r("240px", "space-60"),
   64: new r("256px", "space-64"),
   72: new r("288px", "space-72"),
   80: new r("320px", "space-80"),
   96: new r("384px", "space-96")
  }),
  eo = new a({
   xs: new r("12px", "font-size-xs"),
   sm: new r("14px", "font-size-sm"),
   md: new r("16px", "font-size-md"),
   lg: new r("18px", "font-size-lg"),
   xl: new r("20px", "font-size-xl"),
   "2xl": new r("24px", "font-size-2xl"),
   "3xl": new r("30px", "font-size-3xl")
  }),
  er = new a({
   xs: new r("16px", "line-height-xs"),
   sm: new r("20px", "line-height-sm"),
   md: new r("24px", "line-height-md"),
   lg: new r("28px", "line-height-lg"),
   xl: new r("28px", "line-height-xl"),
   "2xl": new r("32px", "line-height-2xl"),
   "3xl": new r("36px", "line-height-3xl")
  }),
  en = new a({
   regular: new r("400", "font-weight-regular"),
   medium: new r("500", "font-weight-medium"),
   semibold: new r("600", "font-weight-semibold")
  }),
  ea = new a({
   sans: new r('Averta,ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji"', "font-family-sans"),
   mono: new r('ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace', "font-family-mono")
  }),
  el = e => ({
   blue: B.toTailwindConfig(e),
   gray: A.toTailwindConfig(e),
   green: j.toTailwindConfig(e),
   orange: $.toTailwindConfig(e),
   pink: N.toTailwindConfig(e),
   purple: O.toTailwindConfig(e),
   red: W.toTailwindConfig(e),
   yellow: R.toTailwindConfig(e)
  }),
  ei = z.toTailwindConfig({
   fallback: !0
  }),
  es = e => ({
   ...h.getPropertyDeclarations(e),
   ...z.getPropertyDeclarations(e),
   ...B.getPropertyDeclarations(e),
   ...A.getPropertyDeclarations(e),
   ...j.getPropertyDeclarations(e),
   ...$.getPropertyDeclarations(e),
   ...N.getPropertyDeclarations(e),
   ...O.getPropertyDeclarations(e),
   ...W.getPropertyDeclarations(e),
   ...R.getPropertyDeclarations(e),
   ...V.getPropertyDeclarations(e),
   ...M.getPropertyDeclarations(e),
   ...G.getPropertyDeclarations(e),
   ...X.getPropertyDeclarations(e),
   ...U.getPropertyDeclarations(e),
   ...I.getPropertyDeclarations(e),
   ...q.getPropertyDeclarations(e),
   ...H.getPropertyDeclarations(e),
   ...L.getPropertyDeclarations(e),
   ..._.getPropertyDeclarations(e)
  });
 ({
  ...es({
   fallback: !1,
   mode: "dark"
  })
 });
 let ec = {
  colors: {},
  backgroundColor: {
   DEFAULT: L.get("default").toPropertyRef({
    fallback: !0
   }),
   ...L.toTailwindConfig({
    fallback: !0
   }),
   border: V.toTailwindConfig({
    fallback: !0
   }),
   content: U.toTailwindConfig({
    fallback: !0
   }),
   button: X.toTailwindConfig({
    fallback: !0
   }),
   alpha: M.toTailwindConfig({
    fallback: !0
   }),
   avatar: G.toTailwindConfig({
    fallback: !0
   }),
   tag: _.toTailwindConfig({
    fallback: !0
   }),
   overlay: q.toTailwindConfig({
    fallback: !0
   }),
   shadow: H.toPropertyRef({
    fallback: !0
   }),
   focus: I.toPropertyRef({
    fallback: !0
   }),
   palette: el({
    fallback: !0
   }),
   clean: ei,
   inherit: "inherit",
   current: "currentColor",
   transparent: "transparent"
  },
  gradientColorStops: ({
   theme: e
  }) => e("backgroundColor"),
  borderColor: {
   DEFAULT: V.get("default").toPropertyRef({
    fallback: !0
   }),
   ...V.toTailwindConfig({
    fallback: !0
   }),
   surface: L.toTailwindConfig({
    fallback: !0
   }),
   content: U.toTailwindConfig({
    fallback: !0
   }),
   button: X.toTailwindConfig({
    fallback: !0
   }),
   alpha: M.toTailwindConfig({
    fallback: !0
   }),
   avatar: G.toTailwindConfig({
    fallback: !0
   }),
   tag: _.toTailwindConfig({
    fallback: !0
   }),
   overlay: q.toTailwindConfig({
    fallback: !0
   }),
   shadow: H.toPropertyRef({
    fallback: !0
   }),
   focus: I.toPropertyRef({
    fallback: !0
   }),
   palette: el({
    fallback: !0
   }),
   clean: ei,
   inherit: "inherit",
   current: "currentColor",
   transparent: "transparent"
  },
  outlineColor: {
   DEFAULT: V.get("default").toPropertyRef({
    fallback: !0
   }),
   ...V.toTailwindConfig({
    fallback: !0
   }),
   focus: I.toPropertyRef({
    fallback: !0
   }),
   surface: L.toTailwindConfig({
    fallback: !0
   }),
   content: U.toTailwindConfig({
    fallback: !0
   }),
   button: X.toTailwindConfig({
    fallback: !0
   }),
   alpha: M.toTailwindConfig({
    fallback: !0
   }),
   avatar: G.toTailwindConfig({
    fallback: !0
   }),
   tag: _.toTailwindConfig({
    fallback: !0
   }),
   overlay: q.toTailwindConfig({
    fallback: !0
   }),
   shadow: H.toPropertyRef({
    fallback: !0
   }),
   palette: el({
    fallback: !0
   }),
   clean: ei,
   inherit: "inherit",
   current: "currentColor",
   transparent: "transparent"
  },
  textColor: {
   DEFAULT: U.get("default").toPropertyRef({
    fallback: !0
   }),
   ...U.toTailwindConfig({
    fallback: !0
   }),
   border: V.toTailwindConfig({
    fallback: !0
   }),
   surface: L.toTailwindConfig({
    fallback: !0
   }),
   button: X.toTailwindConfig({
    fallback: !0
   }),
   alpha: M.toTailwindConfig({
    fallback: !0
   }),
   avatar: G.toTailwindConfig({
    fallback: !0
   }),
   tag: _.toTailwindConfig({
    fallback: !0
   }),
   overlay: q.toTailwindConfig({
    fallback: !0
   }),
   shadow: H.toPropertyRef({
    fallback: !0
   }),
   focus: I.toPropertyRef({
    fallback: !0
   }),
   palette: el({
    fallback: !0
   }),
   clean: ei,
   inherit: "inherit",
   transparent: "transparent"
  },
  textDecorationColor: {
   ...U.toTailwindConfig({
    fallback: !0
   }),
   border: V.toTailwindConfig({
    fallback: !0
   }),
   surface: L.toTailwindConfig({
    fallback: !0
   }),
   button: X.toTailwindConfig({
    fallback: !0
   }),
   alpha: M.toTailwindConfig({
    fallback: !0
   }),
   avatar: G.toTailwindConfig({
    fallback: !0
   }),
   tag: _.toTailwindConfig({
    fallback: !0
   }),
   overlay: q.toTailwindConfig({
    fallback: !0
   }),
   shadow: H.toPropertyRef({
    fallback: !0
   }),
   focus: I.toPropertyRef({
    fallback: !0
   }),
   palette: el({
    fallback: !0
   }),
   clean: ei,
   inherit: "inherit",
   current: "currentColor",
   transparent: "transparent"
  },
  caretColor: {
   content: U.toTailwindConfig({
    fallback: !0
   }),
   border: V.toTailwindConfig({
    fallback: !0
   }),
   surface: L.toTailwindConfig({
    fallback: !0
   }),
   button: X.toTailwindConfig({
    fallback: !0
   }),
   alpha: M.toTailwindConfig({
    fallback: !0
   }),
   avatar: G.toTailwindConfig({
    fallback: !0
   }),
   tag: _.toTailwindConfig({
    fallback: !0
   }),
   overlay: q.toTailwindConfig({
    fallback: !0
   }),
   shadow: H.toPropertyRef({
    fallback: !0
   }),
   focus: I.toPropertyRef({
    fallback: !0
   }),
   palette: el({
    fallback: !0
   }),
   clean: ei,
   inherit: "inherit",
   current: "currentColor",
   transparent: "transparent"
  },
  accentColor: {},
  boxShadowColor: {},
  fill: {
   surface: L.toTailwindConfig({
    fallback: !0
   }),
   border: V.toTailwindConfig({
    fallback: !0
   }),
   content: U.toTailwindConfig({
    fallback: !0
   }),
   button: X.toTailwindConfig({
    fallback: !0
   }),
   alpha: M.toTailwindConfig({
    fallback: !0
   }),
   avatar: G.toTailwindConfig({
    fallback: !0
   }),
   tag: _.toTailwindConfig({
    fallback: !0
   }),
   palette: el({
    fallback: !0
   }),
   clean: ei,
   inherit: "inherit",
   current: "currentColor",
   transparent: "transparent"
  },
  stroke: {
   border: V.toTailwindConfig({
    fallback: !0
   }),
   focus: I.toPropertyRef({
    fallback: !0
   }),
   surface: L.toTailwindConfig({
    fallback: !0
   }),
   content: U.toTailwindConfig({
    fallback: !0
   }),
   button: X.toTailwindConfig({
    fallback: !0
   }),
   alpha: M.toTailwindConfig({
    fallback: !0
   }),
   avatar: G.toTailwindConfig({
    fallback: !0
   }),
   tag: _.toTailwindConfig({
    fallback: !0
   }),
   overlay: q.toTailwindConfig({
    fallback: !0
   }),
   shadow: H.toPropertyRef({
    fallback: !0
   }),
   palette: el({
    fallback: !0
   }),
   clean: ei,
   inherit: "inherit",
   current: "currentColor",
   transparent: "transparent"
  },
  ringColor: {
   DEFAULT: V.get("default").toPropertyRef({
    fallback: !0
   }),
   ...V.toTailwindConfig({
    fallback: !0
   }),
   focus: I.toPropertyRef({
    fallback: !0
   }),
   surface: L.toTailwindConfig({
    fallback: !0
   }),
   content: U.toTailwindConfig({
    fallback: !0
   }),
   button: X.toTailwindConfig({
    fallback: !0
   }),
   alpha: M.toTailwindConfig({
    fallback: !0
   }),
   avatar: G.toTailwindConfig({
    fallback: !0
   }),
   tag: _.toTailwindConfig({
    fallback: !0
   }),
   overlay: q.toTailwindConfig({
    fallback: !0
   }),
   shadow: H.toPropertyRef({
    fallback: !0
   }),
   palette: el({
    fallback: !0
   }),
   clean: ei,
   inherit: "inherit",
   current: "currentColor",
   transparent: "transparent"
  },
  ringOffsetColor: {
   DEFAULT: L.get("default").toPropertyRef({
    fallback: !0
   }),
   border: V.toTailwindConfig({
    fallback: !0
   }),
   surface: L.toTailwindConfig({
    fallback: !0
   }),
   content: U.toTailwindConfig({
    fallback: !0
   }),
   button: X.toTailwindConfig({
    fallback: !0
   }),
   alpha: M.toTailwindConfig({
    fallback: !0
   }),
   avatar: G.toTailwindConfig({
    fallback: !0
   }),
   tag: _.toTailwindConfig({
    fallback: !0
   }),
   overlay: q.toTailwindConfig({
    fallback: !0
   }),
   shadow: H.toPropertyRef({
    fallback: !0
   }),
   focus: I.toPropertyRef({
    fallback: !0
   }),
   palette: el({
    fallback: !0
   }),
   clean: ei,
   inherit: "inherit",
   current: "currentColor",
   transparent: "transparent"
  },
  keyframes: {
   "den-shimmer": {
    "0%": {
     backgroundPosition: "-1000px 0"
    },
    to: {
     backgroundPosition: "1000px 0"
    }
   },
   slideIn: {
    from: {
     opacity: "0",
     transform: "translateY(-100%)"
    },
    to: {
     opacity: "1",
     transform: "translateY(0)"
    }
   },
   hide: {
    from: {
     opacity: "1"
    },
    to: {
     opacity: "0"
    }
   },
   slideRight: {
    from: {
     transform: "translateX(var(--radix-toast-swipe-end-x))"
    },
    to: {
     transform: "translateX(100%)"
    }
   },
   stack3DIn: {
    "0%": {
     transform: "translate3d(0, 0, 0) scale(1)",
     top: "0"
    },
    "100%": {
     transform: "translate3d(0, var(--stack-y, 0), 0) scale(var(--stack-scale, 1))",
     top: "var(--stack-y, 0)"
    }
   },
   mouseOverStack3D: {
    "0%": {
     transform: "translate3d(0, var(--stack-y, 0), 0) scale(var(--stack-scale, 1))"
    },
    "100%": {
     transform: "translate3d(0, 0, 0) scale(1)",
     top: "var(--stack-y, 0)"
    }
   },
   mouseOutStack3D: {
    "0%": {
     transform: "translate3d(0, 0, 0) scale(1)"
    },
    "100%": {
     transform: "translate3d(0, 0, 0) scale(var(--stack-scale, 1))",
     top: "var(--stack-y, 0)"
    }
   },
   progressBar: {
    "0%": {
     transform: "translateX(-100%)"
    },
    "100%": {
     transform: "translateX(100%);"
    }
   },
   "loading-bar-indeterminate": {
    "0%": {
     transform: "translateX(0) scaleX(0)"
    },
    "40%": {
     transform: "translateX(0) scaleX(0.4)"
    },
    "100%": {
     transform: "translateX(100%) scaleX(0.5)"
    }
   },
   spin: {
    to: {
     transform: "rotate(360deg)"
    }
   },
   "clean-menu-in": {
    from: {
     opacity: "0",
     transform: "scale(0.96)"
    },
    to: {
     opacity: "1",
     transform: "scale(1)"
    }
   },
   "clean-menu-out": {
    from: {
     opacity: "1",
     transform: "scale(1)"
    },
    to: {
     opacity: "0",
     transform: "scale(0.96)"
    }
   }
  },
  animation: {
   shimmer: "den-shimmer 2s infinite linear",
   slideIn: "slideIn 500ms cubic-bezier(0.16, 1, 0.3, 1)",
   hide: "hide 300ms ease-in",
   slideRight: "slideRight 300ms ease-out",
   "clean-menu-in": "clean-menu-in 150ms cubic-bezier(0.16, 1, 0.3, 1)",
   "clean-menu-out": "clean-menu-out 100ms ease-out",
   stack3DIn: "stack3DIn 500ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
   mouseOverStack3D: "mouseOverStack3D 0.5s ease-out forwards",
   mouseOutStack3D: "mouseOutStack3D 0.5s ease-out forwards",
   progressBar: "progressBar 1s linear infinite",
   "loading-bar-indeterminate": "loading-bar-indeterminate 1.2s linear infinite",
   spin: "spin 1s linear infinite"
  },
  backgroundImage: () => ({
   "gradient--45deg": "linear-gradient(-45deg, var(--tw-gradient-stops))",
   "gradient--90deg": "linear-gradient(-90deg, var(--tw-gradient-stops))",
   "gradient--180deg": "linear-gradient(-180deg, var(--tw-gradient-stops))",
   "clean-progress": "linear-gradient(90deg, var(--clean-progress-start) 0%, var(--clean-progress-end) 400%)"
  }),
  blur: l.toTailwindConfig({
   fallback: !0
  }),
  dropShadow: {},
  boxShadow: {
   none: "0 0 transparent",
   ...K.toTailwindConfig({
    fallback: !0
   }),
   ...Z.toTailwindConfig({
    fallback: !0
   })
  },
  maxWidth: ({
   theme: e,
   breakpoints: t
  }) => ({
   none: "none",
   0: "0px",
   full: "100%",
   min: "min-content",
   max: "max-content",
   fit: "fit-content",
   ...t(e("screens"))
  }),
  spacing: {
   line: "var(--line-height-md)",
   font: "var(--font-size-md)",
   ...et.toTailwindConfig({
    fallback: !0
   })
  },
  screens: ee,
  columns: {
   auto: "auto",
   1: "1",
   2: "2",
   3: "3",
   4: "4",
   5: "5",
   6: "6",
   7: "7",
   8: "8",
   9: "9",
   10: "10",
   11: "11",
   12: "12"
  },
  borderRadius: Q.toTailwindConfig({
   fallback: !0
  }),
  fontFamily: {
   ...ea.toTailwindConfig({
    fallback: !1
   })
  },
  fontSize: {
   ...Object.fromEntries(Array.from(eo.keys()).map(e => [e, [eo.get(e).toPropertyRef({
    fallback: !0
   }), er.get(e).toPropertyRef({
    fallback: !0
   })]])),
   "clean-body": ["15px", "24px"],
   "clean-paragraph": ["15px", "26px"]
  },
  fontWeight: en.toTailwindConfig({
   fallback: !0
  }),
  letterSpacing: {},
  lineHeight: {},
  ringWidth: {
   1: "1px",
   1.5: "1.5px",
   2: "2px",
   3: "3px",
   4: "4px",
   8: "8px"
  },
  outlineWidth: {
   1: "1px",
   1.5: "1.5px",
   2: "2px",
   3: "3px",
   4: "4px",
   8: "8px"
  },
  outlineOffset: {
   DEFAULT: "0px",
   0: "0px",
   1: "1px",
   2: "2px",
   3: "3px",
   4: "4px",
   8: "8px"
  },
  extend: {
   ringOpacity: {
    DEFAULT: "1"
   },
   typography: () => ({
    DEFAULT: {
     css: J
    }
   })
  },
  variables: {
   DEFAULT: {
    ...Q.getPropertyDeclarations({
     fallback: !1
    }),
    ...K.getPropertyDeclarations({
     fallback: !1
    }),
    ...Z.getPropertyDeclarations({
     fallback: !1
    }),
    ...eo.getPropertyDeclarations({
     fallback: !1
    }),
    ...en.getPropertyDeclarations({
     fallback: !1
    }),
    ...er.getPropertyDeclarations({
     fallback: !1
    }),
    ...et.getPropertyDeclarations({
     fallback: !1
    }),
    ...ea.getPropertyDeclarations({
     fallback: !1
    }),
    ...es({
     fallback: !1
    })
   }
  }
 };
 Object.keys(ec.variables.DEFAULT).map((e, t, o) => {
  if (o.indexOf(e) !== t) throw Error(`Duplicate CSS variable encountered: ${e}`)
 }), e.s(["f", 0, ec], 948597)
}]);

//# sourceMappingURL=3ywvw2picb5ge.js.map