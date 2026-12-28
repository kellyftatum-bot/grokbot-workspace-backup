(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 233417, e => {
 "use strict";

 function t() {
  return (t = Object.assign.bind()).apply(null, arguments)
 }
 e.s(["f", () => t])
}, 250170, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(888009);
 e.s(["f", 0, function(e, a = []) {
  let n = [],
   i = () => {
    let r = n.map(e => t.createContext(e));
    return function(a) {
     let n = a?.[e] || r;
     return t.useMemo(() => ({
      [`__scope${e}`]: {
       ...a,
       [e]: n
      }
     }), [a, n])
    }
   };
  return i.scopeName = e, [function(a, i) {
   let o = t.createContext(i);
   o.displayName = a + "Context";
   let s = n.length;
   n = [...n, i];
   let l = a => {
    let {
     scope: n,
     children: i,
     ...l
    } = a, d = n?.[e]?.[s] || o, u = t.useMemo(() => l, Object.values(l));
    return (0, r.jsx)(d.Provider, {
     value: u,
     children: i
    })
   };
   return l.displayName = a + "Provider", [l, function(r, n) {
    let l = n?.[e]?.[s] || o,
     d = t.useContext(l);
    if (d) return d;
    if (void 0 !== i) return i;
    throw Error(`\`${r}\` must be used within \`${a}\``)
   }]
  }, function(...e) {
   let r = e[0];
   if (1 === e.length) return r;
   let a = () => {
    let a = e.map(e => ({
     useScope: e(),
     scopeName: e.scopeName
    }));
    return function(e) {
     let n = a.reduce((t, {
      useScope: r,
      scopeName: a
     }) => {
      let n = r(e)[`__scope${a}`];
      return {
       ...t,
       ...n
      }
     }, {});
     return t.useMemo(() => ({
      [`__scope${r.scopeName}`]: n
     }), [n])
    }
   };
   return a.scopeName = r.scopeName, a
  }(i, ...a)]
 }])
}, 144003, e => {
 "use strict";
 var t = e.i(146524);
 e.i(971179);
 var r = e.i(461945),
  a = e.i(888009),
  n = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"].reduce((e, n) => {
   let i = (0, r.B)(`Primitive.${n}`),
    o = t.forwardRef((e, t) => {
     let {
      asChild: r,
      ...o
     } = e;
     return "u" > typeof window && (window[Symbol.for("radix-ui")] = !0), (0, a.jsx)(r ? i : n, {
      ...o,
      ref: t
     })
    });
   return o.displayName = `Primitive.${n}`, {
    ...e,
    [n]: o
   }
  }, {});
 e.s(["f", 0, n])
}, 671915, e => {
 "use strict";
 let t;
 var r = e.i(146524);
 let a = r.default["u" > typeof document && void 0 !== document.createElement ? "useLayoutEffect" : "useEffect"];

 function n() {}
 e.s(["f", 0, function(e, i, o = {}) {
  let s, l = (e => {
    let r, a, n, i;
    return t || (r = !1, a = [], n = new Map, t = {
     observer: i = new(e || window.ResizeObserver)((e, t) => {
      a = a.concat(e), r || window.requestAnimationFrame(function() {
       let e = new Set;
       for (let r = 0; r < a.length; r++) {
        if (e.has(a[r].target)) continue;
        e.add(a[r].target);
        let i = n.get(a[r].target);
        null == i || i.forEach(e => e(a[r], t))
       }
       a = [], r = !1
      }), r = !0
     }),
     subscribe(e, t) {
      var r;
      i.observe(e);
      let a = null != (r = n.get(e)) ? r : [];
      a.push(t), n.set(e, a)
     },
     unsubscribe(e, t) {
      var r;
      let a = null != (r = n.get(e)) ? r : [];
      if (1 === a.length) {
       i.unobserve(e), n.delete(e);
       return
      }
      let o = a.indexOf(t); - 1 !== o && a.splice(o, 1), n.set(e, a)
     }
    })
   })(o.polyfill),
   d = (s = r.useRef(i), r.useEffect(() => {
    s.current = i
   }), s);
  return a(() => {
   let t = !1,
    r = e && "current" in e ? e.current : e;
   if (!r) return n;

   function a(e, r) {
    t || d.current(e, r)
   }
   return l.subscribe(r, a), () => {
    t = !0, l.unsubscribe(r, a)
   }
  }, [e, l, d]), l.observer
 }], 671915)
}, 162736, e => {
 "use strict";
 var t = e.i(233417),
  r = e.i(146524),
  a = r.useLayoutEffect,
  n = function(e) {
   var t = r.default.useRef(e);
   return a(function() {
    t.current = e
   }), t
  },
  i = function(e, t) {
   "function" == typeof e ? e(t) : e.current = t
  },
  o = function(e, t) {
   var a = r.default.useRef();
   return r.default.useCallback(function(r) {
    e.current = r, a.current && i(a.current, null), a.current = t, t && i(t, r)
   }, [t])
  },
  s = {
   "min-height": "0",
   "max-height": "none",
   height: "0",
   visibility: "hidden",
   overflow: "hidden",
   position: "absolute",
   "z-index": "-1000",
   top: "0",
   right: "0",
   display: "block"
  },
  l = function(e) {
   Object.keys(s).forEach(function(t) {
    e.style.setProperty(t, s[t], "important")
   })
  },
  d = null,
  u = function(e, t) {
   var r = e.scrollHeight;
   return "border-box" === t.sizingStyle.boxSizing ? r + t.borderSize : r - t.paddingSize
  },
  c = function() {},
  f = ["borderBottomWidth", "borderLeftWidth", "borderRightWidth", "borderTopWidth", "boxSizing", "fontFamily", "fontSize", "fontStyle", "fontWeight", "letterSpacing", "lineHeight", "paddingBottom", "paddingLeft", "paddingRight", "paddingTop", "tabSize", "textIndent", "textRendering", "textTransform", "width", "wordBreak", "wordSpacing", "scrollbarGutter"],
  p = !!document.documentElement.currentStyle,
  v = function(e) {
   var t = window.getComputedStyle(e);
   if (null === t) return null;
   var r = f.reduce(function(e, r) {
     return e[r] = t[r], e
    }, {}),
    a = r.boxSizing;
   if ("" === a) return null;
   p && "border-box" === a && (r.width = parseFloat(r.width) + parseFloat(r.borderRightWidth) + parseFloat(r.borderLeftWidth) + parseFloat(r.paddingRight) + parseFloat(r.paddingLeft) + "px");
   var n = parseFloat(r.paddingBottom) + parseFloat(r.paddingTop),
    i = parseFloat(r.borderBottomWidth) + parseFloat(r.borderTopWidth);
   return {
    sizingStyle: r,
    paddingSize: n,
    borderSize: i
   }
  };

 function b(e, t, a) {
  var i = n(a);
  r.useLayoutEffect(function() {
   var r = function(e) {
    return i.current(e)
   };
   if (e) return e.addEventListener(t, r),
    function() {
     return e.removeEventListener(t, r)
    }
  }, [])
 }
 var m = function(e, t) {
   b(document.body, "reset", function(r) {
    e.current.form === r.target && t(r)
   })
  },
  g = function(e) {
   b(window, "resize", e)
  },
  h = function(e) {
   b(document.fonts, "loadingdone", e)
  },
  x = ["cacheMeasurements", "maxRows", "minRows", "onChange", "onHeightChange"],
  w = r.forwardRef(function(e, a) {
   var n = e.cacheMeasurements,
    i = e.maxRows,
    s = e.minRows,
    f = e.onChange,
    p = void 0 === f ? c : f,
    b = e.onHeightChange,
    w = void 0 === b ? c : b,
    y = function(e, t) {
     if (null == e) return {};
     var r = {};
     for (var a in e)
      if (({}).hasOwnProperty.call(e, a)) {
       if (-1 !== t.indexOf(a)) continue;
       r[a] = e[a]
      } return r
    }(e, x),
    z = void 0 !== y.value,
    j = r.useRef(null),
    S = o(j, a),
    R = r.useRef(0),
    E = r.useRef(),
    N = function() {
     var e = j.current,
      t = n && E.current ? E.current : v(e);
     if (t) {
      E.current = t;
      var r, a, o, c, f, p, b, m, g, h, x, y = (r = e.value || e.placeholder || "x", void 0 === (a = s) && (a = 1), void 0 === (o = i) && (o = 1 / 0), d || ((d = document.createElement("textarea")).setAttribute("tabindex", "-1"), d.setAttribute("aria-hidden", "true"), l(d)), null === d.parentNode && document.body.appendChild(d), c = t.paddingSize, f = t.borderSize, b = (p = t.sizingStyle).boxSizing, Object.keys(p).forEach(function(e) {
        d.style[e] = p[e]
       }), l(d), d.value = r, m = u(d, t), d.value = r, m = u(d, t), d.value = "x", h = (g = d.scrollHeight - c) * a, "border-box" === b && (h = h + c + f), m = Math.max(h, m), x = g * o, "border-box" === b && (x = x + c + f), [m = Math.min(x, m), g]),
       z = y[0],
       S = y[1];
      R.current !== z && (R.current = z, e.style.setProperty("height", z + "px", "important"), w(z, {
       rowHeight: S
      }))
     }
    };
   return r.useLayoutEffect(N), m(j, function() {
    if (!z) {
     var e = j.current.value;
     requestAnimationFrame(function() {
      var t = j.current;
      t && e !== t.value && N()
     })
    }
   }), g(N), h(N), r.createElement("textarea", (0, t.f)({}, y, {
    onChange: function(e) {
     z || N(), p(e)
    },
    ref: S
   }))
  });
 e.s(["f", 0, w], 162736)
}, 905365, (e, t, r) => {
 "use strict";
 t.exports = function(e) {
  for (var t = 5381, r = e.length; r;) t = 33 * t ^ e.charCodeAt(--r);
  return t >>> 0
 }
}, 870708, (e, t, r) => {
 "use strict";
 var a = e.r(146524),
  n = "function" == typeof Object.is ? Object.is : function(e, t) {
   return e === t && (0 !== e || 1 / e == 1 / t) || e != e && t != t
  },
  i = a.useState,
  o = a.useEffect,
  s = a.useLayoutEffect,
  l = a.useDebugValue;

 function d(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
   var r = t();
   return !n(e, r)
  } catch (e) {
   return !0
  }
 }
 var u = "u" < typeof window || void 0 === window.document || void 0 === window.document.createElement ? function(e, t) {
  return t()
 } : function(e, t) {
  var r = t(),
   a = i({
    inst: {
     value: r,
     getSnapshot: t
    }
   }),
   n = a[0].inst,
   u = a[1];
  return s(function() {
   n.value = r, n.getSnapshot = t, d(n) && u({
    inst: n
   })
  }, [e, r, t]), o(function() {
   return d(n) && u({
    inst: n
   }), e(function() {
    d(n) && u({
     inst: n
    })
   })
  }, [e]), l(r), r
 };
 r.useSyncExternalStore = void 0 !== a.useSyncExternalStore ? a.useSyncExternalStore : u
}, 151390, (e, t, r) => {
 "use strict";
 t.exports = e.r(870708)
}, 273289, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(155805),
  a = e.i(146524),
  n = e.i(250170),
  i = e.i(658160),
  o = e.i(526077),
  s = e.i(144003),
  l = e.i(151390);

 function d() {
  return () => {}
 }
 var u = "Avatar",
  [c, f] = (0, n.f)(u),
  [p, v] = c(u),
  b = a.forwardRef((e, r) => {
   let {
    __scopeAvatar: n,
    ...i
   } = e, [o, l] = a.useState("idle");
   return (0, t.jsx)(p, {
    scope: n,
    imageLoadingStatus: o,
    onImageLoadingStatusChange: l,
    children: (0, t.jsx)(s.f.span, {
     ...i,
     ref: r
    })
   })
  });
 b.displayName = u;
 var m = "AvatarImage",
  g = a.forwardRef((e, r) => {
   let {
    __scopeAvatar: n,
    src: u,
    onLoadingStatusChange: c = () => {},
    ...f
   } = e, p = v(m, n), b = function(e, {
    referrerPolicy: t,
    crossOrigin: r
   }) {
    let n = (0, l.useSyncExternalStore)(d, () => !0, () => !1),
     i = a.useRef(null),
     s = n ? (i.current || (i.current = new window.Image), i.current) : null,
     [u, c] = a.useState(() => w(s, e));
    return (0, o.f)(() => {
     c(w(s, e))
    }, [s, e]), (0, o.f)(() => {
     let e = e => () => {
      c(e)
     };
     if (!s) return;
     let a = e("loaded"),
      n = e("error");
     return s.addEventListener("load", a), s.addEventListener("error", n), t && (s.referrerPolicy = t), "string" == typeof r && (s.crossOrigin = r), () => {
      s.removeEventListener("load", a), s.removeEventListener("error", n)
     }
    }, [s, r, t]), u
   }(u, f), g = (0, i.f)(e => {
    c(e), p.onImageLoadingStatusChange(e)
   });
   return (0, o.f)(() => {
    "idle" !== b && g(b)
   }, [b, g]), "loaded" === b ? (0, t.jsx)(s.f.img, {
    ...f,
    ref: r,
    src: u
   }) : null
  });
 g.displayName = m;
 var h = "AvatarFallback",
  x = a.forwardRef((e, r) => {
   let {
    __scopeAvatar: n,
    delayMs: i,
    ...o
   } = e, l = v(h, n), [d, u] = a.useState(void 0 === i);
   return a.useEffect(() => {
    if (void 0 !== i) {
     let e = window.setTimeout(() => u(!0), i);
     return () => window.clearTimeout(e)
    }
   }, [i]), d && "loaded" !== l.imageLoadingStatus ? (0, t.jsx)(s.f.span, {
    ...o,
    ref: r
   }) : null
  });

 function w(e, t) {
  return e ? t ? (e.src !== t && (e.src = t), e.complete && e.naturalWidth > 0 ? "loaded" : "loading") : "error" : "idle"
 }
 x.displayName = h;
 var y = e.i(905365),
  z = e.i(453484),
  j = e.i(197384),
  S = e.i(684373);
 let R = {
   yellow: null,
   green: null,
   orange: null,
   purple: null,
   pink: null,
   blue: null,
   red: null,
   gray: null,
   empty: null
  },
  E = {
   xxxs: 12,
   xxs: 16,
   xs: 16,
   sm: 16,
   md: 20,
   lg: 20,
   xl: 24,
   xxl: 28
  },
  N = Object.keys(R),
  C = {
   xxxs: ["[--avatar-size:theme(spacing.4)]", "[--avatar-font-size:10px]"],
   xxs: ["[--avatar-size:theme(spacing.5)]", "[--avatar-font-size:theme(fontSize.xs)]"],
   xs: ["[--avatar-size:theme(spacing.6)]", "[--avatar-font-size:theme(fontSize.xs)]"],
   sm: ["[--avatar-size:theme(spacing.7)]", "[--avatar-font-size:theme(fontSize.xs)]"],
   md: ["[--avatar-size:theme(spacing.8)]", "[--avatar-font-size:theme(fontSize.md)]"],
   lg: ["[--avatar-size:theme(spacing.10)]", "[--avatar-font-size:theme(fontSize.md)]"],
   xl: ["[--avatar-size:theme(spacing.12)]", "[--avatar-font-size:theme(fontSize.xl)]"],
   xxl: ["[--avatar-size:theme(spacing.14)]", "[--avatar-font-size:theme(fontSize.2xl)]"]
  },
  k = (0, z.F)({
   base: ["[font-size:var(--avatar-font-size,theme(fontSize.lg))]"],
   variants: {
    size: C
   }
  }),
  F = (0, z.s)(S.f, k, (0, z.F)({
   base: ["[a&]:cursor-pointer", "[button&]:cursor-pointer", "aspect-square", "flex", "flex-shrink-0", "rounded-full", "relative", "w-[var(--avatar-size,theme(spacing.12))]", "h-[var(--avatar-size,theme(spacing.12))]", "[--avatar-content:var(--color-content-subtle)]", "[--avatar-bg:transparent]"],
   variants: {
    variant: {
     solid: null
    },
    bordered: {
     true: "before:absolute before:inset-0 before:rounded-full before:border-[2px] before:border-transparent before:box-content after:absolute after:inset-[-4px] after:rounded-full after:border-[2px] after:border-[var(--border-color)] after:box-content",
     false: ""
    },
    ringInset: {
     true: "after:pointer-events-none after:absolute after:inset-0 after:z-[1] after:rounded-full after:border-[2px] after:border-[var(--avatar-ring-color)] after:box-border",
     false: ""
    },
    borderColor: {
     yellow: "[--border-color:var(--color-avatar-solid-yellow)]",
     red: "[--border-color:var(--color-avatar-solid-red)]",
     blue: "[--border-color:var(--color-avatar-solid-blue)]",
     green: "[--border-color:var(--color-avatar-solid-green)]",
     orange: "[--border-color:var(--color-avatar-solid-orange)]",
     purple: "[--border-color:var(--color-avatar-solid-purple)]",
     pink: "[--border-color:var(--color-avatar-solid-pink)]",
     gray: "[--border-color:var(--color-avatar-solid-gray)]",
     empty: "[--border-color:var(--color-avatar-solid-empty)]"
    },
    color: R,
    disabled: {
     true: "opacity-50 pointer-events-none",
     false: ""
    }
   },
   compoundVariants: [{
    variant: "solid",
    color: "yellow",
    class: ["[--avatar-content:var(--color-avatar-solid-yellow-text)]", "[--avatar-bg:var(--color-avatar-solid-yellow)]"]
   }, {
    variant: "solid",
    color: "green",
    class: ["[--avatar-content:var(--color-avatar-solid-green-text)]", "[--avatar-bg:var(--color-avatar-solid-green)]"]
   }, {
    variant: "solid",
    color: "orange",
    class: ["[--avatar-content:var(--color-avatar-solid-orange-text)]", "[--avatar-bg:var(--color-avatar-solid-orange)]"]
   }, {
    variant: "solid",
    color: "purple",
    class: ["[--avatar-content:var(--color-avatar-solid-purple-text)]", "[--avatar-bg:var(--color-avatar-solid-purple)]"]
   }, {
    variant: "solid",
    color: "pink",
    class: ["[--avatar-content:var(--color-avatar-solid-pink-text)]", "[--avatar-bg:var(--color-avatar-solid-pink)]"]
   }, {
    variant: "solid",
    color: "blue",
    class: ["[--avatar-content:var(--color-avatar-solid-blue-text)]", "[--avatar-bg:var(--color-avatar-solid-blue)]"]
   }, {
    variant: "solid",
    color: "red",
    class: ["[--avatar-content:var(--color-avatar-solid-red-text)]", "[--avatar-bg:var(--color-avatar-solid-red)]"]
   }, {
    variant: "solid",
    color: "gray",
    class: ["[--avatar-content:var(--color-avatar-solid-gray-text)]", "[--avatar-bg:var(--color-avatar-solid-gray)]"]
   }, {
    variant: "solid",
    color: "empty",
    class: ["[--avatar-content:var(--color-avatar-solid-empty-text)]", "[--avatar-bg:var(--color-avatar-solid-empty)]"]
   }, {
    bordered: !1,
    class: "focus-visible:before:absolute focus-visible:before:inset-0 focus-visible:before:rounded-full focus-visible:before:border-[2px] focus-visible:before:border-transparent focus-visible:before:box-content focus-visible:after:absolute focus-visible:after:inset-[-4px] focus-visible:after:rounded-full focus-visible:after:border-[2px] focus-visible:after:border-[var(--border-color)] focus-visible:after:box-content"
   }]
  })),
  $ = (0, a.forwardRef)((e, r) => {
   let {
    className: a,
    disabled: n,
    size: i,
    color: o,
    bordered: s,
    borderColor: l,
    ringInset: d,
    variant: u = "solid",
    children: c,
    "data-testid": f = "avatar-root",
    ...p
   } = e;
   return (0, t.jsx)(b, {
    ref: r,
    "data-testid": f,
    className: F({
     disabled: n,
     size: i,
     color: o,
     bordered: s,
     borderColor: l,
     ringInset: d,
     variant: u,
     className: a
    }),
    "data-ring-inset": d ? "true" : void 0,
    "aria-disabled": n,
    ...p,
    children: c
   })
  }),
  P = (0, a.forwardRef)((e, r) => {
   let {
    className: a,
    "data-testid": n = "avatar-image",
    ...i
   } = e;
   return (0, t.jsx)(g, {
    ref: r,
    "data-testid": n,
    className: (0, z.P)(["aspect-square", "w-full", "h-full", "object-cover", "rounded-full", a]),
    ...i
   })
  }),
  L = (0, a.forwardRef)((e, r) => {
   let {
    className: a,
    children: n,
    "data-testid": i = "avatar-fallback",
    ...o
   } = e;
   return (0, t.jsx)(x, {
    ref: r,
    "data-testid": i,
    className: (0, z.P)(["w-full", "h-full", "items-center", "justify-center", "select-none", "rounded-full", "font-semibold", "[--icon-size:1.4em]", "text-[var(--avatar-content,var(--palette-gray-0))]", "bg-[var(--avatar-bg,var(--palette-blue-700))]", "line-clamp-1", "flex", "break-all", "text-center", "[line-height:var(--avatar-size)]", "items-start", a]),
    ...o,
    children: n
   })
  }),
  M = (0, a.forwardRef)((e, n) => {
   let i = (0, a.useMemo)(() => {
     let t = N.filter(e => "empty" !== e);
     return t[(0, y.default)(e.name ?? "") % t.length]
    }, [e.name]),
    {
     name: o,
     imageUrl: s,
     size: l = "md",
     color: d = i,
     disabled: u = !1,
     bordered: c = !1,
     borderColor: f = d,
     ringInset: p = !1,
     hideTooltip: v = !1,
     shape: b = "circle",
     children: m,
     "data-testid": g = "avatar",
     ...h
    } = e,
    x = (0, a.useMemo)(() => {
     if (o) return o.replace(/@.*$/, "").trim().charAt(0).toUpperCase()
    }, [o]),
    w = E[l],
    S = "clean" === b ? "rounded-sm" : void 0,
    R = (0, t.jsx)(L, {
     className: S,
     delayMs: 600 * !!s,
     "data-testid": `${g}-fallback`,
     children: x ?? (0, t.jsx)("div", {
      className: "h-full flex items-center",
      children: (0, t.jsx)(r.f, {
       size: w
      })
     })
    }),
    C = (0, t.jsx)(P, {
     className: S,
     src: s ?? void 0,
     "aria-hidden": !0,
     "data-testid": `${g}-image`
    }),
    k = !s && !o,
    F = (0, t.jsx)($, {
     ref: n,
     color: k ? "empty" : d,
     size: l,
     disabled: u,
     bordered: !p && c,
     borderColor: k ? "empty" : f,
     ringInset: p,
     "aria-label": o ?? "empty",
     ...h,
     className: (0, z.P)("clean" === b && "rounded-sm before:rounded-sm after:rounded-sm", h.className),
     children: h.asChild && (0, a.isValidElement)(m) ? (0, a.cloneElement)(m, void 0, C, R) : (0, t.jsxs)(t.Fragment, {
      children: [C, R]
     })
    });
   return v ? F : o ? (0, t.jsx)(j.f, {
    caption: o,
    children: F
   }) : F
  });
 e.s(["o", 0, C, "E", 0, M, "b", 0, L, "U", 0, $, "T", 0, k], 273289)
}, 346172, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(739082),
  a = e.i(186209),
  n = e.i(243438),
  i = e.i(638513),
  o = e.i(119836),
  s = e.i(353589),
  l = e.i(250170),
  d = e.i(461945),
  u = e.i(671915),
  c = e.i(146524),
  f = e.i(162736),
  p = e.i(353660),
  v = e.i(453484),
  b = e.i(684373);
 let m = "Den:Input",
  [g, h] = (0, l.f)(m),
  [x, w] = g(m),
  y = (0, v.s)(b.f, (0, v.F)({
   base: ["relative", "flex", "items-center", "flex-none", "text-subtle", "select-none", "rounded-sm", "hover:bg-default-hover", "row-start-1", "row-end-1", "self-center"],
   variants: {
    end: {
     start: ["ml-[var(--input-padding)]", "col-start-1", "col-end-1"],
     end: ["mr-[var(--input-padding)]", "col-start-3", "col-end-3"]
    }
   }
  })),
  z = (0, c.forwardRef)((e, r) => {
   let {
    __scopeInput: a,
    className: n,
    end: i,
    asChild: o,
    onFocus: l,
    onBlur: f,
    "data-testid": v = "input-append",
    ...b
   } = e, {
    onAppendResize: g
   } = w(m, a) || {}, h = o ? d.M : "span", x = (0, c.useRef)(null);
   return (0, u.f)(x, t => {
    g(e.end, t.contentRect.width)
   }), (0, t.jsx)(h, {
    ref: (0, s.j)(x, r),
    "data-testid": v,
    ...(0, p.f)({
     onFocus: l,
     onBlur: f
    }),
    className: y({
     end: i,
     className: n
    }),
    ...b
   })
  }),
  j = (0, v.F)({
   base: ["relative", "grid", "grid-cols-[auto_minmax(0,1fr)_auto]", "grid-rows-[var(--input-height)_auto]"],
   variants: {
    size: {
     md: ["text-sm", "[--icon-size:var(--space-5)]", "[--input-height:var(--space-8)]", "[--input-padding:var(--space-3)]", "[--tag-size:var(--space-5)]"],
     lg: ["text-md", "[--icon-size:var(--space-6)]", "[--input-height:var(--space-10)]", "[--input-padding:var(--space-4)]", "[--tag-size:var(--space-6)]"]
    }
   }
  }),
  S = (0, c.forwardRef)((e, r) => {
   let a = (0, c.useId)(),
    {
     id: n = a,
     rootId: i,
     __scopeInput: l,
     className: u,
     size: f = "md",
     border: p = !0,
     children: b,
     asChild: m,
     onClick: g,
     "data-testid": h = "input-root",
     inputClassName: w,
     showDisabledState: y = !0,
     disabled: z = !1,
     ...S
    } = e,
    R = (0, c.useRef)(null),
    E = m ? d.M : "div";
   return (0, t.jsx)(x, {
    scope: l,
    onAppendResize: (e, t) => {
     R.current?.style.setProperty(`--append-${e}-width`, `${t}px`)
    },
    inputId: n,
    disabled: z,
    children: (0, t.jsxs)(E, {
     ref: (0, s.j)(R, r),
     "data-testid": h,
     id: i,
     className: j({
      size: f,
      className: u
     }),
     onClick: (0, o.f)(e => {
      e.currentTarget.contains(document.activeElement) || document.getElementById(n)?.focus()
     }, g),
     ...S,
     children: [b, (0, t.jsx)("div", {
      "data-focus-ring": "",
      className: (0, v.P)(p && "border", "absolute", "inset-0", "pointer-events-none", "rounded-l-[var(--input-radius-l,var(--radius-md))]", "rounded-r-[var(--input-radius-r,var(--radius-md))]", "[[data-input][data-focus-visible]~&]:outline", "[:has([data-input][data-focus-visible])~&]:outline", "[[data-input][data-focus-visible]~&]:outline-3", "[:has([data-input][data-focus-visible])~&]:outline-3", "[[data-input][data-focus-visible]~&]:outline-focus", "[:has([data-input][data-focus-visible])~&]:outline-focus", y && "[[data-input]:disabled~&]:bg-state-disabled", y && "[:has([data-input]:disabled)~&]:bg-state-disabled", y && "[[data-input]:disabled~&]:border-state-disabled", y && "[:has([data-input]:disabled)~&]:border-state-disabled", y && "[[data-input]:disabled~&]:z-[-1]", y && "[:has([data-input]:disabled)~&]:z-[-1]", "[[data-input][aria-invalid=true]~&]:border-negative-strong", "[:has([data-input][aria-invalid=true])~&]:border-negative-strong", "[[data-input]:user-invalid~&]:border-negative-strong", "[:has([data-input]:user-invalid)~&]:border-negative-strong", w && w)
     })]
    })
   })
  }),
  R = (0, v.F)({
   base: ["flex-auto", "min-h-[var(--input-height)]", "pl-[calc(var(--space-2)+var(--append-start-width,0px)+var(--input-padding))]", "pr-[calc(var(--space-2)+var(--append-end-width,0px)+var(--input-padding))]", "mr-[calc(-1*var(--append-end-width,0px)-var(--input-padding))]", "ml-[calc(-1*var(--append-start-width,0px)-var(--input-padding))]", "first:pl-[var(--input-padding)]", "[&:nth-last-child(2)]:pr-[var(--input-padding)]", "first:ml-0", "[&:nth-last-child(2)]:mr-0", "first:rounded-l-[var(--input-radius-l,var(--radius-md))]", "[&:nth-last-child(2)]:rounded-r-[var(--input-radius-r,var(--radius-md))]", "col-start-2", "col-end-2", "row-span-2"]
  }),
  E = (0, v.F)({
   base: ["appearance-none", "placeholder:text-muted", "disabled:text-muted", "bg-transparent", "truncate", "focus:outline-none"]
  }),
  N = (0, v.s)(R, E),
  C = (0, c.forwardRef)((e, r) => {
   let {
    className: a,
    onFocus: n,
    onBlur: o,
    asChild: s,
    isPassword: l,
    __scopeInput: u,
    "data-testid": c = "input-text",
    onKeyDown: f,
    onKeyUp: v,
    ...b
   } = e, {
    inputId: g,
    disabled: h
   } = w(m, u), x = s ? d.M : "input";
   return (0, t.jsx)(x, {
    ref: r,
    "data-input": "",
    "data-testid": c,
    id: g,
    type: l ? "password" : "text",
    ...(0, p.f)({
     onFocus: n,
     onBlur: o
    }),
    className: N({
     className: a
    }),
    onKeyDown: (0, i.E)(f),
    onKeyUp: (0, i.E)(v),
    disabled: h,
    ...b
   })
  }),
  k = (0, v.s)(R, E, (0, v.F)({
   base: ["resize-none", "py-[calc((var(--input-height)-1em)/2)]", "h-auto", "whitespace-pre-wrap", "break-words", "overflow-auto"]
  })),
  F = (0, c.forwardRef)((e, r) => {
   let {
    className: a,
    onFocus: n,
    onBlur: o,
    asChild: s,
    __scopeInput: l,
    "data-testid": u = "input-multiline",
    onKeyDown: c,
    onKeyUp: v,
    ...b
   } = e, {
    inputId: g,
    disabled: h
   } = w(m, l), x = s ? d.M : f.f;
   return (0, t.jsx)(x, {
    ref: r,
    "data-input": "",
    "data-testid": u,
    id: g,
    ...(0, p.f)({
     onFocus: n,
     onBlur: o
    }),
    className: k({
     className: a
    }),
    onKeyDown: (0, i.E)(c),
    onKeyUp: (0, i.E)(v),
    disabled: h,
    ...b
   })
  }),
  $ = ((0, v.s)(R, E), (0, v.s)(R, E), (0, v.s)(R, E, (0, v.F)({
   base: ["[&::-webkit-calendar-picker-indicator]:hidden"]
  }))),
  P = (0, c.forwardRef)((e, r) => {
   let {
    className: a,
    onFocus: n,
    onBlur: i,
    asChild: o,
    __scopeInput: s,
    "data-testid": l = "input-date",
    ...u
   } = e, {
    inputId: c,
    disabled: f
   } = w(m, s), v = o ? d.M : "input";
   return (0, t.jsx)(v, {
    ref: r,
    id: c,
    "data-input": "",
    "data-testid": l,
    type: "date",
    ...(0, p.f)({
     onFocus: n,
     onBlur: i
    }),
    className: $({
     className: a
    }),
    disabled: f,
    ...u
   })
  }),
  L = (0, c.forwardRef)((e, a) => {
   let {
    "data-testid": n = "input-date-picker-button",
    __scopeInput: i,
    ...o
   } = e, {
    disabled: s
   } = w(m, i);
   return (0, t.jsx)(z, {
    ref: a,
    end: "end",
    "data-testid": n,
    ...o,
    asChild: !0,
    children: (0, t.jsx)("button", {
     disabled: s,
     onClick: e => {
      e.currentTarget.parentElement?.querySelector("input")?.showPicker()
     },
     children: (0, t.jsx)(r.f, {})
    })
   })
  }),
  M = (0, v.s)(R, E, (0, v.F)({
   base: ["[-moz-appearance:textfield]", "[&::-webkit-inner-spin-button]:hidden"]
  })),
  T = (0, c.forwardRef)((e, r) => {
   let {
    className: a,
    onFocus: n,
    onBlur: i,
    asChild: o,
    __scopeInput: s,
    "data-testid": l = "input-number",
    ...u
   } = e, {
    inputId: c,
    disabled: f
   } = w(m, s), v = o ? d.M : "input";
   return (0, t.jsx)(v, {
    ref: r,
    id: c,
    "data-input": "",
    "data-testid": l,
    "aria-label": "count",
    type: "number",
    inputMode: "numeric",
    ...(0, p.f)({
     onFocus: n,
     onBlur: i
    }),
    className: M({
     className: a
    }),
    disabled: f,
    ...u
   })
  });

 function A(e) {
  let t = e.currentTarget.parentElement?.querySelector("input");
  t?.stepUp()
 }

 function O(e) {
  let t = e.currentTarget.parentElement?.querySelector("input");
  t?.stepDown()
 }
 let I = e => {
   switch (e.key) {
    case "ArrowDown":
     O(e);
     break;
    case "ArrowUp":
     A(e)
   }
  },
  B = (0, c.forwardRef)((e, r) => {
   let {
    className: a,
    __scopeInput: i,
    "data-testid": o = "input-number-step-up-button",
    ...s
   } = e, {
    inputId: l,
    disabled: d
   } = w(m, i);
   return (0, t.jsx)(z, {
    ref: r,
    end: "end",
    "data-testid": o,
    className: (0, v.P)("h-[calc(var(--icon-size)/2)]", "mb-[calc(var(--icon-size)/2)]", "overflow-hidden", "rounded-b-none", a),
    "aria-controls": l,
    ...s,
    asChild: !0,
    children: (0, t.jsx)("button", {
     "aria-label": "Increase value",
     onClick: e => {
      A(e)
     },
     onKeyDown: I,
     disabled: d,
     children: (0, t.jsx)(n.f, {})
    })
   })
  }),
  U = (0, c.forwardRef)((e, r) => {
   let {
    className: n,
    __scopeInput: i,
    "data-testid": o = "input-number-step-down-button",
    ...s
   } = e, {
    inputId: l,
    disabled: d
   } = w(m, i);
   return (0, t.jsx)(z, {
    ref: r,
    end: "end",
    "data-testid": o,
    className: (0, v.P)("h-[calc(var(--icon-size)/2)]", "mt-[calc(var(--icon-size)/2)]", "overflow-hidden", "rounded-t-none", n),
    "aria-controls": l,
    ...s,
    asChild: !0,
    children: (0, t.jsx)("button", {
     "aria-label": "Decrease value",
     onClick: e => {
      O(e)
     },
     onKeyDown: I,
     disabled: d,
     children: (0, t.jsx)(a.f, {})
    })
   })
  }),
  W = (0, v.s)(R, (0, v.F)({
   base: ["flex", "flex-wrap", "gap-x-2", "focus:outline-none", "items-center", "gap-y-[calc((var(--input-height)-var(--tag-size))/2)]", "py-[calc((var(--input-height)-var(--tag-size))/2)]"]
  })),
  D = (0, c.forwardRef)((e, r) => {
   let {
    className: a,
    __scopeInput: n,
    "data-testid": i = "tag-input-root",
    ...o
   } = e, {
    inputId: s
   } = w(m, n);
   return (0, t.jsx)("div", {
    ref: r,
    "data-testid": i,
    className: W({
     className: a
    }),
    id: s,
    role: "listbox",
    tabIndex: -1,
    ...o
   })
  }),
  _ = (0, c.forwardRef)((e, r) => {
   let {
    className: a,
    onFocus: n,
    onBlur: i,
    onChange: s,
    "data-testid": l = "tag-input-text",
    __scopeInput: d,
    ...u
   } = e, f = (0, c.useRef)(null), {
    disabled: b
   } = w(m, d);
   return (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)("input", {
     ref: r,
     disabled: b,
     "data-input": "",
     "data-testid": l,
     type: "text",
     ...(0, p.f)({
      onFocus: n,
      onBlur: i
     }),
     onChange: (0, o.f)(e => {
      f.current && (f.current.textContent = e.currentTarget.value || e.currentTarget.placeholder, e.currentTarget.style.flexBasis = `${f.current.offsetWidth}px`)
     }, s),
     className: (0, v.P)("order-[calc(1/0)]", "bg-transparent", "border-none", "truncate", "flex-1", "-my-[calc((var(--input-height)-var(--tag-size))/2)]", "focus:outline-none", "h-[var(--input-height)]", "rounded-[var(--input-radius)]", a),
     ...u
    }), (0, t.jsx)("div", {
     className: "sr-only",
     children: (0, t.jsx)("span", {
      ref: f,
      "aria-hidden": !0
     })
    })]
   })
  });
 e.s(["U", 0, z, "A", 0, P, "t", 0, L, "u", 0, F, "$", 0, T, "g", 0, U, "F", 0, B, "o", 0, S, "p", 0, C, "O", 0, D, "H", 0, _])
}, 157053, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524),
  a = e.i(346172);
 let n = (0, r.forwardRef)(({
  inputSize: e = "md",
  className: n,
  inputClassName: i,
  appendStart: o,
  appendEnd: s,
  appendEndClassName: l,
  as: d = "text",
  onStepUp: u,
  onStepDown: c,
  hasStepper: f = !1,
  multiline: p = !1,
  placeholder: v,
  disabled: b = !1,
  id: m,
  maxRows: g,
  "data-testid": h = "input",
  ...x
 }, w) => {
  let y = (0, r.useRef)(null);
  return (0, t.jsxs)(a.o, {
   "data-testid": h,
   ref: y,
   size: e,
   className: n,
   inputClassName: i,
   disabled: b,
   id: m,
   children: [o && (0, t.jsx)(a.U, {
    end: "start",
    "data-testid": `${h}-append-start`,
    children: o
   }), (() => {
    switch (d) {
     case "multiline": {
      let {
       style: e,
       ...r
      } = x;
      return (0, t.jsx)(a.u, {
       ref: w,
       placeholder: v,
       "data-testid": `${h}-multiline`,
       maxRows: g,
       style: {
        ...e,
        ...null != g && {
         overflowY: "auto"
        }
       },
       ...r
      })
     }
     case "date":
      return (0, t.jsxs)(t.Fragment, {
       children: [(0, t.jsx)(a.A, {
        ref: w,
        placeholder: v,
        "data-testid": `${h}-date`,
        ...x
       }), (0, t.jsx)(a.t, {
        "data-testid": `${h}-date-picker`
       })]
      });
     case "number":
      return (0, t.jsxs)(t.Fragment, {
       children: [(0, t.jsx)(a.$, {
        ref: w,
        placeholder: v,
        "data-testid": `${h}-number`,
        ...x
       }), f && (0, t.jsxs)(t.Fragment, {
        children: [(0, t.jsx)(a.F, {
         onClick: u,
         "data-testid": `${h}-step-up`
        }), (0, t.jsx)(a.g, {
         onClick: c,
         "data-testid": `${h}-step-down`
        })]
       })]
      });
     case "password":
      return (0, t.jsx)(a.p, {
       ref: w,
       placeholder: v,
       isPassword: !0,
       ...x
      });
     default:
      return (0, t.jsx)(a.p, {
       ref: w,
       placeholder: v,
       "data-testid": `${h}-text`,
       ...x
      })
    }
   })(), s && (0, t.jsx)(a.U, {
    end: "end",
    "data-testid": `${h}-append-end`,
    className: l,
    children: s
   })]
  })
 });
 e.s(["f", 0, n])
}, 739082, e => {
 "use strict";
 var t = e.i(609379);
 e.s(["f", () => t.f])
}, 186209, e => {
 "use strict";
 var t = e.i(762997);
 e.s(["f", () => t.f])
}, 243438, e => {
 "use strict";
 var t = e.i(435143);
 e.s(["f", () => t.f])
}, 155805, e => {
 "use strict";
 var t = e.i(705463);
 e.s(["f", () => t.f])
}, 638513, e => {
 "use strict";
 let t = new Map([
   ["en", {
    unsegmented: !1
   }],
   ["en-GB", {
    unsegmented: !1
   }],
   ["es", {
    unsegmented: !1
   }],
   ["fr", {
    unsegmented: !1
   }],
   ["de", {
    unsegmented: !1
   }],
   ["ja", {
    unsegmented: !0
   }],
   ["nl", {
    unsegmented: !1
   }],
   ["pt-BR", {
    unsegmented: !1
   }],
   ["zh-CN", {
    unsegmented: !0
   }]
  ]),
  r = new Set(["he", "ar", "fa", "ur"]);
 e.s(["E", 0, function(e) {
  return t => {
   t.nativeEvent.isComposing || e?.(t)
  }
 }, "q", 0, function(e) {
  if (!e) return null;
  try {
   return new Intl.DisplayNames(["en"], {
    type: "language"
   }).of(e) ?? null
  } catch {
   return null
  }
 }, "v", 0, e => {
  let r = e ? t.get(e) : void 0;
  return r?.unsegmented ?? !1
 }, "z", 0, function(e) {
  if (!e) return !1;
  let t = e.toLowerCase().split("-")[0] ?? "";
  return r.has(t)
 }])
}]);

//# sourceMappingURL=02ipr_r3r5n8-.js.map