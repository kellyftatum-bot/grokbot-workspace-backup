(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 77975, 831474, 801625, 476263, 799211, 287918, 856780, 10652, 205073, 554206, 849075, 644274, 385669, 361684, 424831, 269932, 151716, 783679, 165997, 417332, e => {
 "use strict";
 e.i(850413);
 e.s(["f", 0, function(e, t, r) {
  var a = null,
   n = null,
   i = r && r.leading,
   s = r && r.trailing;
  null == i && (i = !0), null == s && (s = !i), !0 == i && (s = !1);
  var o = function() {
    a && (clearTimeout(a), a = null)
   },
   l = function() {
    var r = i && !a,
     o = this,
     l = arguments;
    if (n = function() {
      return e.apply(o, l)
     }, a || (a = setTimeout(function() {
      if (a = null, s) return n()
     }, t)), r) return r = !1, n()
   };
  return l.cancel = o, l.flush = function() {
   var e = n;
   o(), e && e()
  }, l
 }], 831474);
 let t = "__rpldy-logger-debug__",
  r = () => "object" == typeof window && !!window.document;
 e.s(["f", 0, r], 801625);
 let a = null,
  n = () => ("boolean" != typeof a && (a = r() && ("location" in window && !!~window.location.search.indexOf("rpldy_debug=true") || !0 === window[t])), !!a),
  i = (...e) => {
   n() && console.log(...e)
  };
 e.s(["debugLog", 0, i, "isDebugOn", 0, n, "setDebug", 0, e => {
  r() && (window[t] = e), a = !!e || null
 }], 476263), e.i(476263), e.s(["f", 0, (e, t, ...r) => {
  let a = (t, ...r) => new Promise((a, n) => {
   let i = e(t, ...r);
   i && i.length ? Promise.all(i).catch(n).then(e => e && a(!!~e.findIndex(e => !1 === e))) : a(!1)
  });
  return t ? a(t, ...r) : a
 }], 799211), e.i(264436), e.s(["f", 0, (e, t, r) => {
  let a, n = !0,
   i = (a = [].concat(r), e => e.map(e => a.map(t => e[t]).join()));
  if (e && t && e.length === t.length) {
   let r = i(e),
    a = i(t);
   n = !!r.find((e, t) => e !== a[t])
  }
  return !n
 }], 287918);
 var s = e.i(740652);
 e.s(["f", 0, e => (0, s.default)() ? e : Object.freeze(e)], 856780);
 let o = e => {
  let t = Object.getPrototypeOf(Object(e));
  return !!e && "object" == typeof e && (t?.constructor.name === "Object" || !t) && !Object.prototype.hasOwnProperty.call(e, "__proto__")
 };
 e.s(["f", 0, o], 10652);
 let l = e => o(e) || Array.isArray(e),
  u = (e = {}) => {
   let t = (r, ...a) => (r && a.length && a.forEach(a => {
    let n;
    a && (n = Object.keys(a).filter(e => a.hasOwnProperty(e) && "__proto__" !== e), e.withSymbols ? n.concat(Object.getOwnPropertySymbols(a)) : n).forEach(n => {
     let i = a[n];
     (!e.predicate || e.predicate(n, i)) && (void 0 !== i || e.undefinedOverwrites) && (l(i) ? (void 0 !== r[n] && o(r[n]) || (r[n] = Array.isArray(i) ? [] : {}), t(r[n], i)) : r[n] = i)
    })
   }), r);
   return t
  },
  c = u();
 e.s(["U", 0, c, "e", 0, u, "G", 0, l], 205073), e.s(["f", 0, (e, t = c) => l(e) ? t(Array.isArray(e) ? [] : {}, e) : e], 554206), e.s(["f", 0, (e, t) => e && Object.keys(e).reduce((r, a) => (~t.indexOf(a) && (r[a] = e[a]), r), {})], 849075), e.s(["f", 0, function(e) {
  return !!e && "object" == typeof e && "function" == typeof e.then
 }], 644274);
 let d = !!(r() && window.requestIdleCallback);
 e.s(["f", 0, (e, t = 0) => {
  let r = d ? window.requestIdleCallback(e, {
   timeout: t
  }) : setTimeout(e, t);
  return () => {
   d ? window.cancelIdleCallback(r) : clearTimeout(r)
  }
 }], 385669);
 let p = function(e) {
  return null == e
 };
 e.s(["f", 0, p], 361684), e.s(["f", 0, (e, t, ...r) => {
  let a = (t, ...r) => new Promise((a, n) => {
   let i = e(t, ...r);
   i && i.length ? Promise.all(i).catch(n).then(e => {
    let t;
    if (e)
     for (; p(t) && e.length;) t = e.pop();
    a(p(t) ? void 0 : t)
   }) : a()
  });
  return t ? a(t, ...r) : a
 }], 424831);
 let f = Object.freeze({
   PENDING: "pending",
   ADDED: "added",
   PROCESSING: "processing",
   UPLOADING: "uploading",
   CANCELLED: "cancelled",
   FINISHED: "finished",
   ABORTED: "aborted",
   ERROR: "error"
  }),
  m = Object.freeze({
   PENDING: "pending",
   ADDED: "added",
   UPLOADING: "uploading",
   CANCELLED: "cancelled",
   FINISHED: "finished",
   ERROR: "error",
   ABORTED: "aborted"
  });
 e.s(["m", 0, f, "H", 0, m], 269932);
 let g = Symbol.for("__rpldy-bi__"),
  h = 0,
  b = e => !!("object" == typeof e && e.id && e.batchId && !0 === e[g]);
 e.s(["U", 0, (e, t, r = !1) => {
  var a, n;
  let i = b(e);
  h += +!i;
  let s = {
   id: i && e.id && "string" == typeof e.id ? e.id : `${t}.item-${h}`,
   batchId: t,
   state: r ? m.PENDING : m.ADDED,
   uploadStatus: 0,
   total: 0,
   completed: 0,
   loaded: 0,
   recycled: i,
   previousBatch: i ? e.batchId : null
  };
  Object.defineProperty(s, g, {
   value: !0,
   writable: !0
  });
  let o = i ? e.file || e.url : e;
  if ("string" == typeof o)(a = s).url = o, s = a;
  else if (o && (o instanceof File || o instanceof Blob || "object" == typeof o && o.name && o.type))(n = s).file = o, s = n;
  else throw Error(`Unknown type of file added: ${typeof o}`);
  return s
 }, "M", 0, b], 151716);
 let y = class extends Promise {
  constructor(e, t) {
   super(e), this.xhr = t
  }
 };
 e.s(["f", 0, (e, t, r = {}) => {
  let a = new XMLHttpRequest;
  return new y((n, i) => {
   var s;
   a.onerror = () => i(a), a.ontimeout = () => i(a), a.onabort = () => i(a), a.onload = () => n(a), a.open(r?.method || "GET", e), (s = r?.headers) && Object.keys(s).forEach(e => {
    void 0 !== s[e] && a.setRequestHeader(e, s[e])
   }), a.withCredentials = !!r?.withCredentials, r?.preSend?.(a), a.send(t)
  }, a)
 }], 783679), e.s(["f", 0, e => {
  let t;
  try {
   t = e.getAllResponseHeaders().trim().split(/[\r\n]+/).reduce((e, t) => {
    let [r, a] = t.split(": ");
    return e[r] = a, e
   }, {})
  } catch (t) {
   i("uploady.request: failed to read response headers", e)
  }
  return t
 }], 165997), e.s([], 77975);
 var v = e.i(888009),
  x = e.i(316057),
  E = e.i(491969);
 e.s(["f", 0, function(e) {
  (0, x.a)((0, v.jsx)(E.F, {
   description: e,
   descriptionContainerClassName: "text-sm font-semibold flex justify-center items-center"
  }))
 }], 417332)
}, 264436, (e, t, r) => {
 t.exports = function(e) {
  return "function" == typeof e
 }
}, 740652, (e, t, r) => {
 t.exports = function() {
  return !0
 }
}, 824415, (e, t, r) => {
 e.e,
  function(e) {
   "use strict";

   function t(e, t, r) {
    return t in e ? Object.defineProperty(e, t, {
     value: r,
     enumerable: !0,
     configurable: !0,
     writable: !0
    }) : e[t] = r, e
   }
   var r = "opts_init",
    a = Array.prototype.concat,
    n = function(e) {
     var a;
     return !0 === e[r] ? e : (t(a = {}, r, !0), t(a, "recursive", !0 === e || !!e.recursive), t(a, "withFullPath", !!e.withFullPath), t(a, "bail", e.bail && e.bail > 0 ? e.bail : 1e3), a)
    },
    i = function(e, t) {
     var r = new File([e], t, {
      type: e.type,
      lastModified: e.lastModified
     });
     return r.hdcFullPath = t, r
    },
    s = function(e, t) {
     var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
     return r.withFullPath ? i(e, t) : e
    },
    o = function(e) {
     return a.apply([], e)
    },
    l = function(e, t, r) {
     var a;
     return a = e.isDirectory ? t.recursive ? u(e, t, r + 1) : Promise.resolve([]) : new Promise(function(r, a) {
      e.file ? e.file(function(a) {
       return r(s(a, e.fullPath, t))
      }, a) : r(null)
     }).catch(function() {
      return null
     }).then(function(e) {
      return e ? [e] : []
     })
    },
    u = function(e, t) {
     var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
     return e && r < t.bail && e.isDirectory && e.createReader ? new Promise(function(a) {
      var n = [],
       i = e.createReader(),
       s = function() {
        Promise.all(n.map(function(e) {
         return l(e, t, r)
        })).then(function(e) {
         return a(o(e))
        })
       };
      ! function e() {
       i.readEntries(function(t) {
        t.length ? (n = n.concat(t), e()) : s()
       }, s)
      }()
     }) : Promise.resolve([])
    },
    c = function(e) {
     var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
     return u(e.getAsEntry ? e.getAsEntry() : e.webkitGetAsEntry ? e.webkitGetAsEntry() : null, n(t))
    };
   e.getFiles = c, e.getFilesFromDragEvent = function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    return t = n(t), new Promise(function(r) {
     e.dataTransfer.items ? Promise.all(o(e.dataTransfer.items).filter(function(e) {
      return "file" === e.kind
     }).map(function(e) {
      return c(e, t).then(function(t) {
       if (!t.length) {
        var r = e.getAsFile();
        t = r ? [r] : t
       }
       return t
      })
     })).then(function(e) {
      return r(o(e))
     }) : e.dataTransfer.files ? r(o(e.dataTransfer.files)) : r([])
    })
   }, Object.defineProperty(e, "__esModule", {
    value: !0
   })
  }(r)
}, 850413, (e, t, r) => {
 "use strict";
 t.exports = function(e, t, r, a, n, i, s, o) {
  if (!e) {
   var l;
   if (void 0 === t) l = Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");
   else {
    var u = [r, a, n, i, s, o],
     c = 0;
    (l = Error(t.replace(/%s/g, function() {
     return u[c++]
    }))).name = "Invariant Violation"
   }
   throw l.framesToPop = 1, l
  }
 }
}, 233591, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(461945),
  a = e.i(146524),
  n = e.i(453484),
  i = e.i(341331),
  s = e.i(183787);
 let o = e => {
   let {
    action: r,
    className: a,
    ...s
   } = e, {
    label: o,
    actionVariant: l,
    className: u,
    ...c
   } = r;
   return (0, t.jsx)(i.f, {
    size: "md",
    className: (0, n.P)("rounded-lg", a, u),
    ...s,
    ...c,
    children: r.label
   })
  },
  l = e => {
   let {
    action: r,
    className: a,
    ...i
   } = e, s = !!e.variant || !!r.variant;
   return (0, t.jsx)(o, {
    action: r,
    variant: "softNeutral",
    className: (0, n.P)(!s && "bg-palette-gray-0 dark:bg-button-soft-neutral-bg", a),
    ...i
   })
  },
  u = e => {
   let {
    action: r,
    className: a,
    __scopeBanner: i,
    ...l
   } = e, u = !!e.variant || !!r.variant, {
    secondaryActionTone: c
   } = (0, s.D)("Banner", i);
   return (0, t.jsx)(o, {
    action: r,
    variant: "outlineNeutral",
    className: (0, n.P)(function({
     secondaryActionTone: e,
     hasVariantOverride: t
    }) {
     return t || "base" === e ? null : "themeInverse" === e ? (0, n.P)("!text-on-inverse", "bg-[color-mix(in_srgb,var(--color-content-on-inverse)_10%,transparent)]", "hover:bg-[color-mix(in_srgb,var(--color-content-on-inverse)_15%,transparent)]", "aria-pressed:bg-[color-mix(in_srgb,var(--color-content-on-inverse)_15%,transparent)]", "active:bg-[color-mix(in_srgb,var(--color-content-on-inverse)_15%,transparent)]", "before:border-[color-mix(in_srgb,var(--color-content-on-inverse)_35%,transparent)]") : (0, n.P)("!text-on-primary", "bg-[color-mix(in_srgb,var(--color-content-on-primary)_10%,transparent)]", "hover:bg-[color-mix(in_srgb,var(--color-content-on-primary)_15%,transparent)]", "aria-pressed:bg-[color-mix(in_srgb,var(--color-content-on-primary)_15%,transparent)]", "active:bg-[color-mix(in_srgb,var(--color-content-on-primary)_15%,transparent)]", "before:border-[color-mix(in_srgb,var(--color-content-on-primary)_35%,transparent)]")
    }({
     secondaryActionTone: c,
     hasVariantOverride: u
    }), a),
    ...l
   })
  },
  c = e => {
   let {
    action: r,
    className: a,
    ...i
   } = e, s = !!e.variant || !!r.variant;
   return (0, t.jsx)(o, {
    action: r,
    variant: "outlineNeutral",
    className: (0, n.P)(!s && "bg-palette-gray-0 dark:bg-button-soft-neutral-bg", a),
    ...i
   })
  },
  d = e => {
   let {
    action: r,
    ...a
   } = e;
   return (0, t.jsx)(o, {
    action: r,
    variant: "ghost",
    ...a
   })
  },
  p = (0, a.forwardRef)(({
   actions: e,
   composition: a = "primary-secondary",
   buttonProps: i,
   asChild: o,
   className: p,
   children: f,
   ...m
  }, g) => {
   let h = o ? r.M : "div",
    {
     __scopeBanner: b
    } = m,
    {
     rootTestid: y
    } = (0, s.D)("Banner", b),
    [v, x] = e ?? [],
    E = !!v && "primary-secondary" === a,
    _ = !!v && "outline-ghost" === a,
    w = !!x && "primary-secondary" === a,
    I = !!x && "outline-ghost" === a,
    S = `${y}-${v?.testid??"action1"}`,
    A = `${y}-${x?.testid??"action2"}`;
   return (0, t.jsx)(h, {
    ref: g,
    className: (0, n.P)("flex", "flex-row", "gap-3", p),
    ...m,
    children: f ?? (0, t.jsxs)(t.Fragment, {
     children: [E && (0, t.jsx)(l, {
      action: v,
      "data-testid": S,
      ...i
     }), _ && (0, t.jsx)(c, {
      action: v,
      "data-testid": S,
      ...i
     }), w && (0, t.jsx)(u, {
      action: x,
      "data-testid": A,
      __scopeBanner: b,
      ...i
     }), I && (0, t.jsx)(d, {
      action: x,
      "data-testid": A,
      ...i
     })]
    })
   })
  });
 e.s(["K", 0, p, "N", 0, l, "y", 0, u])
}, 92773, 529515, 648285, 468675, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(348629),
  a = e.i(119836),
  n = e.i(461945),
  i = e.i(146524),
  s = e.i(453484),
  o = e.i(45994),
  l = e.i(183787);
 let u = "base",
  c = (0, s.F)({
   variants: {
    color: {
     base: "text-default",
     inverse: "text-on-inverse",
     onColor: "text-on-primary"
    }
   },
   defaultVariants: {
    color: u
   }
  }),
  d = (0, i.forwardRef)(({
   onClick: e,
   color: i = u,
   className: d,
   asChild: p,
   children: f,
   ...m
  }, g) => {
   let {
    __scopeBanner: h
   } = m, b = p ? n.M : o.f, {
    setIsVisible: y,
    rootTestid: v
   } = (0, l.D)("Banner", h), x = `${v}-close-button`;
   return (0, t.jsx)(b, {
    ref: g,
    className: (0, s.P)("w-8", "h-8", "flex-shrink-0", "hover:bg-palette-gray-0/10", "aria-pressed:bg-palette-gray-0/10", "active:bg-palette-gray-0/10", c({
     color: i
    }), d),
    onClick: (0, a.f)(e, () => {
     y(!1)
    }),
    "aria-label": "Close Banner",
    variant: "ghost",
    "data-testid": x,
    ...m,
    children: f ?? (0, t.jsx)(r.f, {})
   })
  });
 e.s(["f", 0, d], 92773);
 let p = (0, i.forwardRef)(({
  title: e,
  description: r,
  className: a,
  asChild: i,
  children: o,
  color: l = u,
  ...d
 }, p) => {
  let f = i ? n.M : "div";
  return (0, t.jsx)(f, {
   ref: p,
   className: (0, s.P)("text-sm", c({
    color: l
   }), a),
   ...d,
   children: i && o ? o : (0, t.jsxs)(t.Fragment, {
    children: [!!e && (0, t.jsx)("span", {
     className: "font-semibold mr-2",
     children: e
    }), !!r && (0, t.jsx)("span", {
     children: r
    }), o]
   })
  })
 });
 e.s(["f", 0, p], 529515);
 let f = (0, i.forwardRef)(({
  asChild: e,
  className: r,
  children: a,
  color: i = u,
  icon: o,
  ...l
 }, d) => {
  let p = e ? n.M : "div";
  return (0, t.jsx)(p, {
   ref: d,
   className: (0, s.P)("w-8", "h-8", "flex", "items-center", "justify-center", "flex-shrink-0", c({
    color: i
   }), r),
   "aria-hidden": "true",
   ...l,
   children: a ?? o
  })
 });
 e.s(["f", 0, f], 648285);
 let m = "arrow",
  g = (0, s.F)({
   base: "text-sm",
   variants: {
    variant: {
     arrow: "font-semibold",
     underline: "underline decoration-solid"
    }
   },
   defaultVariants: {
    variant: m
   }
  }),
  h = (0, i.forwardRef)(({
   label: e,
   className: r,
   asChild: a,
   children: i,
   variant: o = m,
   color: d = u,
   "data-testid": p,
   ...f
  }, h) => {
   let b = a ? n.M : "a",
    {
     __scopeBanner: y
    } = f,
    {
     rootTestid: v
    } = (0, l.D)("Banner", y),
    x = p ?? `${v}-link-action`;
   return (0, t.jsx)(b, {
    ref: h,
    className: (0, s.P)("whitespace-nowrap", "cursor-pointer", c({
     color: d
    }), g({
     variant: o
    }), r),
    "data-testid": x,
    ...f,
    children: a && i ? i : (0, t.jsxs)(t.Fragment, {
     children: [i ?? e, "arrow" === o && (0, t.jsx)(t.Fragment, {
      children: " →"
     })]
    })
   })
  });
 e.s(["f", 0, h], 468675)
}, 183787, e => {
 "use strict";
 let [t, r] = (0, e.i(250170).f)("BannerScope"), [a, n] = t("Banner", {
  isVisible: !0,
  setIsVisible: () => {},
  rootTestid: "banner",
  contentColor: "base",
  secondaryActionTone: "base"
 });
 e.s(["u", 0, a, "D", 0, n])
}, 296698, 331129, 936088, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(461945),
  a = e.i(428118),
  n = e.i(146524),
  i = e.i(453484),
  s = e.i(183787);
 let o = (0, n.forwardRef)(({
  children: e,
  asChild: n,
  className: o,
  visible: l,
  onVisibilityChange: u,
  contentColor: c = "base",
  secondaryActionTone: d = "base",
  ...p
 }, f) => {
  let m = n ? r.M : "div",
   {
    __scopeBanner: g,
    "data-testid": h
   } = p,
   [b, y] = (0, a.f)({
    defaultProp: !0,
    prop: l,
    onChange: u
   });
  return b ? (0, t.jsx)(s.u, {
   scope: g,
   isVisible: b,
   setIsVisible: y,
   rootTestid: h ?? "banner",
   contentColor: c,
   secondaryActionTone: d,
   children: (0, t.jsx)(m, {
    ref: f,
    className: (0, i.P)("w-full", "relative", o),
    ...p,
    children: e
   })
  }) : null
 });

 function l(e, t) {
  return {
   ...e,
   ...t,
   ...(e?.className || t?.className) && {
    className: (0, i.P)(e?.className, t?.className)
   }
  }
 }
 e.s(["f", 0, o], 296698), e.s(["Z", 0, function(e, t) {
  return null == e ? null : n.default.cloneElement(e, l(t, e.props))
 }, "E", 0, l], 331129);
 var u = e.i(859220);
 e.s(["f", 0, function(e, t) {
  let r = n.default.Children.toArray(e).filter(n.default.isValidElement);
  return (0, u.A)(t, e => r.find(t => t.type === e))
 }], 936088)
}, 973254, e => {
 "use strict";
 let t = e.i(233591).K,
  r = e.i(92773).f,
  a = e.i(529515).f,
  n = e.i(648285).f,
  i = e.i(468675).f;
 var s = e.i(888009),
  o = e.i(146524),
  l = e.i(453484),
  u = e.i(296698),
  c = e.i(331129),
  d = e.i(936088);
 let p = {
   color: "default"
  },
  f = (0, l.F)({
   base: "w-full flex flex-row items-start justify-between gap-4 p-4 border border-solid rounded-xl",
   variants: {
    color: {
     default: "bg-default border-subtle",
     subtle: "bg-secondary border-subtle",
     brand: "bg-palette-blue-100 border-primary",
     warning: "bg-palette-orange-100 border-warning"
    }
   },
   defaultVariants: p
  }),
  m = {
   default: "base",
   subtle: "base",
   brand: "base",
   warning: "base"
  },
  g = e => {
   let {
    color: o,
    children: l
   } = e, {
    bannerClose: u,
    bannerContent: p,
    bannerIcon: f,
    bannerLinkAction: g,
    bannerButtonActions: h
   } = (0, d.f)(l, {
    bannerClose: r,
    bannerContent: a,
    bannerIcon: n,
    bannerLinkAction: i,
    bannerButtonActions: t
   });
   return (0, s.jsxs)(s.Fragment, {
    children: [(0, c.Z)(f, {
     color: m[o],
     className: "h-5 w-5"
    }), (0, s.jsxs)("div", {
     className: "flex flex-col flex-grow items-start",
     children: [(0, c.Z)(p, {
      color: m[o],
      className: "flex flex-col gap-1"
     }), (0, c.Z)(g, {
      color: m[o],
      variant: "arrow",
      className: "pt-2"
     }), (0, c.Z)(h, {
      className: "pt-4 gap-2",
      composition: "outline-ghost"
     })]
    }), (0, s.jsx)("div", {
     className: "flex flex-row gap-2 items-center",
     children: (0, c.Z)(u, {
      color: m[o],
      className: "h-5 w-5"
     })
    })]
   })
  },
  h = (0, o.forwardRef)((e, t) => {
   let r = {
     ...p,
     ...e
    },
    {
     color: a,
     className: n,
     ...i
    } = r;
   return (0, s.jsx)(u.f, {
    ref: t,
    className: (0, l.P)(f({
     color: a
    }), n),
    contentColor: m[a],
    ...i,
    children: (0, s.jsx)(g, {
     ...r
    })
   })
  });
 h.Content = a, h.Close = r, h.Icon = n, h.LinkAction = i, h.ButtonActions = t, e.s(["f", 0, h], 973254)
}, 778133, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(491482),
  a = e.i(376217),
  n = e.i(146524),
  i = e.i(38697),
  s = e.i(534992),
  o = e.i(486221),
  l = e.i(609543),
  u = e.i(791187),
  c = e.i(194392),
  d = e.i(778022),
  p = e.i(997525),
  f = e.i(868009);
 class m extends Error {
  name = "SetCurrentUserLanguageApiError";
  message = "The API call to set the current user language failed"
 }
 e.s(["f", 0, function() {
  let e = (0, a.d)(),
   g = (0, p.I)(p.Q.CF_2026_05_22),
   {
    mutateAsync: h,
    isPending: b
   } = (0, r.f)({
    mutationFn: async e => {
     let {
      language: r
     } = e;
     if (g) {
      let e = await (0, t.Re)({
       body: {
        language: r
       }
      });
      if (!e.error) return;
      switch (e.response?.status) {
       case 400:
        throw new o.f(e.error.message ?? "The language is invalid", e.error);
       case 401:
        throw new c.f(e.error.message ?? "Must be logged in to update language", e.error);
       case 403:
        throw new l.f(e.error.message ?? "User does not have permission to update language", e.error);
       case 500:
        throw new u.f(e.error.message ?? "Server failed to update language", e.error);
       default:
        throw new d.f(e.error.message ?? "Unexpected error when updating language", e.error)
      }
     }
     let a = new FormData;
     if (a.append("language", r), !(await (0, i.f)("update_user_language", {
       method: "POST",
       body: a
      })).ok) throw new m
    },
    onSuccess: () => {
     e.invalidateQueries({
      queryKey: (0, s.G)().queryKey,
      exact: !0,
      refetchType: "all"
     }), e.invalidateQueries({
      queryKey: f.r,
      exact: !0,
      refetchType: "all"
     })
    }
   });
  return (0, n.useMemo)(() => ({
   setLanguage: h,
   isPending: b
  }), [h, b])
 }])
}, 493824, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(832531),
  a = e.i(469171),
  n = e.i(38697),
  i = e.i(486221),
  s = e.i(791187),
  o = e.i(194392),
  l = e.i(778022),
  u = e.i(997525);
 class c extends Error {
  constructor() {
   super("Failed to fetch language options")
  }
 }
 e.s(["f", 0, function() {
  let e = (0, u.I)(u.Q.CF_2026_05_29),
   d = (0, a.J)(),
   {
    data: p,
    isLoading: f,
    error: m,
    isError: g
   } = (0, r.f)({
    queryKey: ["supported-languages"],
    enabled: !d,
    queryFn: async () => {
     if (e) {
      let e = await (0, t.QM)();
      if (!e.error) return Object.entries(e.data.language_options).map(([e, {
       display_name: t
      }]) => ({
       value: e,
       label: t
      }));
      switch (e.response?.status) {
       case 400:
        throw new i.f(e.error.message ?? "No supported languages found", e.error);
       case 401:
        throw new o.f(e.error.message ?? "Must be logged in to fetch supported languages", e.error);
       case 500:
        throw new s.f(e.error.message ?? "Server failed to send supported languages", e.error);
       default:
        throw new l.f(e.error.message ?? "Unknown error fetching supported languages", e.error)
      }
     }
     let r = await (0, n.f)("get_language_options", {
      method: "GET"
     });
     if (!r.ok) throw new c;
     return Object.entries((await r.json()).language_options).map(([e, {
      display_name: t
     }]) => ({
      value: e,
      label: t
     }))
    }
   });
  return {
   isLoading: f || d,
   languages: p ?? [],
   error: m,
   isError: g
  }
 }])
}, 868009, e => {
 "use strict";
 var t = e.i(832531),
  r = e.i(469171),
  a = e.i(38697),
  n = e.i(486221),
  i = e.i(791187),
  s = e.i(194392),
  o = e.i(778022);
 let l = ["supported-summary-languages"];
 e.s(["r", 0, l, "q", 0, function({
  enabled: e = !0
 } = {}) {
  let u = (0, r.J)(),
   {
    data: c,
    isLoading: d,
    error: p,
    isError: f
   } = (0, t.f)({
    queryKey: l,
    enabled: e && !u,
    queryFn: async () => {
     let e = await (0, a.f)("get_summary_language_options", {
      method: "GET"
     });
     if (!e.ok) switch (e.status) {
      case 400:
       throw new n.f("No supported summary languages found");
      case 401:
       throw new s.f("Must be logged in to fetch supported summary languages");
      case 500:
       throw new i.f("Server failed to send supported summary languages");
      default:
       throw new o.f("Unknown error fetching supported summary languages")
     }
     return Object.entries((await e.json()).language_options).map(([e, {
      display_name: t
     }]) => ({
      value: e,
      label: t
     }))
    }
   });
  return {
   isLoading: d || u,
   languages: c ?? [],
   error: p,
   isError: f
  }
 }])
}, 486221, e => {
 "use strict";
 e.s(["f", 0, class extends Error {
  message;
  responseData;
  name;
  constructor(e, t) {
   super(e), this.message = e, this.responseData = t, this.name = "ApiBadRequestError"
  }
 }])
}, 609543, e => {
 "use strict";
 e.s(["f", 0, class extends Error {
  message;
  responseData;
  name;
  constructor(e, t) {
   super(e), this.message = e, this.responseData = t, this.name = "ApiForbiddenError"
  }
 }])
}, 791187, e => {
 "use strict";
 e.s(["f", 0, class extends Error {
  message;
  responseData;
  name;
  constructor(e, t) {
   super(e), this.message = e, this.responseData = t, this.name = "ApiServerError"
  }
 }])
}, 194392, e => {
 "use strict";
 e.s(["f", 0, class extends Error {
  message;
  responseData;
  name;
  constructor(e, t) {
   super(e), this.message = e, this.responseData = t, this.name = "ApiUnauthorizedError"
  }
 }])
}, 778022, e => {
 "use strict";
 e.s(["f", 0, class extends Error {
  message;
  responseData;
  name;
  constructor(e, t) {
   super(e), this.message = e, this.responseData = t, this.name = "ApiUnexpectedError"
  }
 }])
}, 165215, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(316057),
  a = e.i(341331),
  n = e.i(39674),
  i = e.i(475999),
  s = e.i(674609),
  o = e.i(491969),
  l = e.i(832531),
  u = e.i(824504),
  c = e.i(592116),
  d = e.i(146524),
  p = e.i(215435),
  f = e.i(899824),
  m = e.i(276508);
 let g = "immediate_trial_upgrade";

 function h(e) {
  return e === m.k.CC_TEAM_WS_TRIAL ? "team" : "premium"
 }
 e.i(132248);
 var b = e.i(532700),
  y = e.i(472293),
  v = e.i(491482),
  x = e.i(376217),
  E = e.i(337602),
  _ = e.i(688358);
 async function w({
  clientSecret: e,
  stripeKey: t
 }) {
  let r = await (0, _.e)(t);
  if (!r) return {
   outcome: "failed",
   error: "Stripe failed to load"
  };
  let {
   paymentIntent: a,
   error: n
  } = await r.confirmCardPayment(e);
  return n ? {
   outcome: "failed",
   error: n.message
  } : a?.status === "succeeded" ? {
   outcome: "succeeded"
  } : {
   outcome: "abandoned"
  }
 }
 var I = e.i(565729),
  S = e.i(57993),
  A = e.i(722193),
  C = e.i(717579),
  N = e.i(165123);

 function R({
  done: e,
  trackingContext: _
 }) {
  let N = (0, c.r)("left-nav-bar.usageCta"),
   O = (0, c.r)("common.button"),
   P = (0, u.y)(b.f),
   {
    data: T
   } = (0, l.f)((0, I.f)()),
   j = (0, d.useRef)(!1);
  (0, d.useEffect)(() => {
   var e;
   j.current || null == T || (j.current = !0, e = {
    trackingContext: _,
    planType: h(T.reverse_trial?.trial_type)
   }, (0, f.z)((0, p.Dq)({
    CheckoutType: g,
    CheckoutEntryPoint: e.trackingContext.checkoutEntryPoint,
    PlanType: e.planType
   })))
  }, [T, _]);
  let D = N(T?.reverse_trial?.trial_type === m.k.CC_PRO_WS_TRIAL ? "convertTrialConfirmation.plans.pro" : "convertTrialConfirmation.plans.business"),
   {
    mutateAsync: L,
    isPending: U
   } = (({
    onSuccess: e,
    onError: t
   }) => {
    let r = (0, x.d)(),
     a = (0, E.useConfig)("STRIPE_KEY");
    return (0, v.f)({
     mutationFn: async e => {
      let t = await (0, y.EU)({
        throwOnError: !0
       }),
       r = t.data;
      if (r?.requires_action) {
       let e = r.stripe_payment_intent_client_secret ?? null;
       if (!e) throw Error("3DS required but no client secret was returned");
       let {
        outcome: t,
        error: n
       } = await w({
        clientSecret: e,
        stripeKey: a
       });
       if ("succeeded" !== t) throw Error(n ?? "Card authentication was not completed");
       let i = await (0, y.fA)({
        throwOnError: !0
       });
       if (i.data?.converted === !1 || i.data?.requires_action) throw Error("Trial conversion did not complete")
      } else if (r?.converted === !1) throw Error("Trial conversion did not complete");
      return t.data
     },
     onSuccess: (t, a) => {
      let n = r.getQueryData((0, I.f)().queryKey),
       i = r.getQueryData((0, S.h)().queryKey),
       s = h(n?.reverse_trial?.trial_type),
       o = (0, A.Z)(i?.workspace);
      (0, f.z)((0, p.Uk)({
       CheckoutType: g,
       CheckoutEntryPoint: a.trackingContext.checkoutEntryPoint,
       PlanType: s,
       SeatCount: o,
       ProductItems: [{
        ProductItemID: String(n?.plan?.id),
        ProductItemName: n?.plan?.name,
        ProductItemDisplayName: n?.plan?.display_name ?? void 0,
        ProductItemPrice: Number(n?.plan?.price ?? 0)
       }]
      })), e?.(), r.invalidateQueries({
       queryKey: (0, I.f)().queryKey
      }), r.invalidateQueries({
       queryKey: (0, S.h)().queryKey
      })
     },
     onError: (e, a) => {
      let n = r.getQueryData((0, I.f)().queryKey),
       i = h(n?.reverse_trial?.trial_type);
      (0, f.z)((0, p.QT)({
       CheckoutType: g,
       PlanType: i,
       ErrorMessage: e.message
      })), t?.(e)
     }
    })
   })({
    onError: e => {
     (0, r.a)((0, t.jsx)(o.F, {
      description: e.message,
      duration: 3e3
     }))
    }
   }),
   F = (0, d.useCallback)(async () => {
    try {
     await L({
      trackingContext: _
     }), e(!0)
    } catch {}
   }, [L, e, _]),
   B = {
    isOpen: !0,
    title: N("convertTrialConfirmation.title", {
     plan: D
    }),
    onOpenChange: t => {
     t || U || e(!1)
    },
    "data-testid": "convert-trial-confirmation-dialog"
   },
   M = {
    onClick: F,
    disabled: U,
    "data-testid": "convert-trial-confirmation-dialog-confirm-button",
    children: N("convertTrialConfirmation.confirm")
   };
  return P ? (0, t.jsx)(C.f, {
   ...B,
   closeTooltip: O("close"),
   Footer: (0, t.jsx)(n.T, {
    variant: "primary",
    ...M
   }),
   children: (0, t.jsx)(i.d, {
    className: "text-sm text-clean-popover-foreground",
    children: N("convertTrialConfirmation.message")
   })
  }) : (0, t.jsx)(s.f, {
   ...B,
   size: "sm",
   Footer: (0, t.jsx)(a.f, {
    variant: "primary",
    ...M
   }),
   children: (0, t.jsx)(i.d, {
    children: N("convertTrialConfirmation.message")
   })
  })
 }
 e.s(["f", 0, function() {
  return {
   confirmAndConvertTrial: (0, d.useCallback)(e => (0, N.G)(async ({
    done: r
   }) => (0, t.jsx)(R, {
    done: r,
    trackingContext: e
   })), [])
  }
 }], 165215)
}, 493030, e => {
 "use strict";
 let t = (0, e.i(606214).g)(new Map);
 e.s(["f", 0, t])
}, 109237, e => {
 "use strict";
 var t = e.i(824504),
  r = e.i(146524),
  a = e.i(493030);
 e.s(["f", 0, function() {
  let [e, n] = (0, t.q)(a.f);
  return {
   statusMap: e,
   updateStatusWithOtid: (0, r.useCallback)((e, t) => {
    n(r => {
     let a = new Map(r);
     if (a.has(e)) {
      let r = a.get(e);
      r && r.title !== t && (r.title = t)
     } else a.set(e, {
      title: t,
      status: {
       audio_process: "pending",
       asr: "pending",
       asr_percentage_done: 0,
       asr_remaining_minutes: -1,
       diarization: "pending",
       outline: "pending"
      }
     });
     return a
    })
   }, [n]),
   updateStatusWithMessage: (0, r.useCallback)(e => {
    if ("transcript_status" !== e.type || "import-inapp" !== e.create_method) return;
    let t = e.speech_otid;
    n(r => {
     let a = new Map(r);
     if (a.has(t)) {
      let r = a.get(t);
      if (r) {
       r.title !== e.speech_title && (r.title = e.speech_title);
       let t = r.status;
       switch (e.action) {
        case "audio_process_start":
         t.audio_process = "processing";
         break;
        case "audio_process_finish":
         t.audio_process = "finished";
         break;
        case "audio_process_fail":
         t.audio_process = "failed", t.asr = "finished", t.asr_percentage_done = 100, t.asr_remaining_minutes = 0;
         break;
        case "asr_progress_update":
         void 0 !== e.percentage_done && (e.percentage_done < 100 ? (t.audio_process = "finished", t.asr = "processing", t.asr_percentage_done = e.percentage_done, t.asr_remaining_minutes = e.remaining_minutes ?? 0) : (t.audio_process = "finished", t.asr = "finished", t.asr_percentage_done = 100, t.asr_remaining_minutes = 0))
       }
      }
     } else {
      let r;
      switch (e.action) {
       case "audio_process_start":
        r = {
         audio_process: "processing",
         asr: "pending",
         asr_percentage_done: 0,
         asr_remaining_minutes: -1,
         diarization: "pending",
         outline: "pending"
        };
        break;
       case "audio_process_finish":
        r = {
         audio_process: "finished",
         asr: "pending",
         asr_percentage_done: 0,
         asr_remaining_minutes: -1,
         diarization: "pending",
         outline: "pending"
        };
        break;
       case "audio_process_fail":
        r = {
         audio_process: "failed",
         asr: "finished",
         asr_percentage_done: 100,
         asr_remaining_minutes: 0,
         diarization: "pending",
         outline: "pending"
        };
        break;
       case "asr_progress_update":
        void 0 !== e.percentage_done && (r = e.percentage_done < 100 ? {
         audio_process: "finished",
         asr: "processing",
         asr_percentage_done: e.percentage_done,
         asr_remaining_minutes: e.remaining_minutes ?? 0,
         diarization: "pending",
         outline: "pending"
        } : {
         audio_process: "finished",
         asr: "finished",
         asr_percentage_done: 100,
         asr_remaining_minutes: 0,
         diarization: "pending",
         outline: "pending"
        })
      }
      r && a.set(t, {
       title: e.speech_title,
       status: r
      })
     }
     return a
    })
   }, [n])
  }
 }])
}, 970738, 627989, 543291, 575477, 402281, 271464, 470992, 574194, 521112, 479871, 633190, 198605, 431294, 939587, 270997, 117863, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(341331),
  a = e.i(475999),
  n = e.i(674609),
  i = e.i(348629),
  s = e.i(146524),
  o = e.i(971179);
 e.i(77975);
 var l = e.i(850413),
  l = l,
  u = e.i(801625),
  u = u,
  c = e.i(644274),
  c = c,
  d = e.i(856780),
  d = d;
 let p = (0, d.f)({
  allowRegisterNonExistent: !0,
  canAddEvents: !0,
  canRemoveEvents: !0,
  collectStats: !1
 });
 var f = e.i(264436),
  f = f;
 let m = Symbol.for("__le__"),
  g = Symbol.for("__le__pack__"),
  h = e => e ? e[m] : null,
  b = e => {
   let t = h(e);
   if (!t) throw Error("Didnt find LE internal object. Something very bad happened!");
   return t
  },
  y = (e, t, r, a = !1) => {
   if (!(0, f.default)(r)) throw Error("'cb' is not a valid function");
   let n = b(e);
   if (!n.options.allowRegisterNonExistent && !~n.events.indexOf(t)) throw Error(`Cannot register for event ${t.toString()} that wasn't already defined (allowRegisterNonExistent = false)`);
   let i = n.registry[t] || [];
   return i.find(e => e.cb === r) || (i.push({
    name: t,
    cb: r,
    once: a
   }), n.registry[t] = i), () => S.call(e, t, r)
  },
  v = (e, t) => {
   let r = b(e).registry;
   return t ? r[t] ? r[t].slice() : [] : Object.values(r).flat()
  },
  x = {
   on: function(e, t) {
    return y(this, e, t)
   },
   once: function(e, t) {
    return y(this, e, t, !0)
   },
   off: S,
   getEvents: function() {
    return b(this).events.slice()
   }
  },
  E = {
   trigger: function(e, ...t) {
    let r, a = v(this, e);
    if (a.length) {
     let n;
     1 === t.length && t[0]?.[g] === !0 && (n = t[0].resolve()), r = a.map(r => (r.once && I(this, e, r.cb), n ? r.cb(...n) : t.length ? 1 === t.length ? r.cb(t[0]) : 2 === t.length ? r.cb(t[0], t[1]) : 3 === t.length ? r.cb(t[0], t[1], t[2]) : r.cb(...t) : r.cb())).filter(e => void 0 !== e).map(e => (0, c.f)(e) ? e : Promise.resolve(e))
    }
    return r && (r.length ? r : void 0)
   },
   addEvent: function(e) {
    let t = b(this);
    if (t.options.canAddEvents) {
     if (~t.events.indexOf(e)) throw Error(`Event '${e}' already defined`);
     t.events.push(e)
    } else throw Error("Cannot add new events (canAddEvents = false)")
   },
   removeEvent: function(e) {
    let t = b(this);
    if (t.options.canRemoveEvents) {
     let r = t.events.indexOf(e);
     t.events.splice(r, 1)
    } else throw Error("Cannot remove events (canRemoveEvents = false)")
   },
   hasEvent: function(e) {
    return !!~b(this).events.indexOf(e)
   },
   hasEventRegistrations: function(e) {
    return !!v(this, e).length
   },
   assign: function(e) {
    let t = b(this);
    return A(e, t.options, t.events, t.registry, t.stats), _(e)
   }
  },
  _ = e => Object.entries(E).reduce((t, [r, a]) => (t[r] = a.bind(e), t), {
   ...E,
   target: e
  }),
  w = (e, t, r = !1) => {
   let a = b(e).registry;
   a[t] && (r || !a[t].length) && delete a[t]
  },
  I = (e, t, r) => {
   let a = b(e).registry;
   a[t] && (r ? (a[t] = a[t].filter(e => e.cb !== r), w(e, t)) : w(e, t, !0))
  };

 function S(e, t) {
  I(this, e, t)
 }
 let A = (e, t, r = [], a = {}, n = {}) => {
   Object.defineProperties(e, {
    [m]: {
     value: Object.seal({
      registry: a,
      events: r,
      options: t,
      stats: n
     })
    },
    ...Object.entries(x).reduce((e, [t, r]) => (e[t] = {
     value: r
    }, e), {})
   })
  },
  C = (e, t = [], r) => {
   let a = e || {},
    n = {
     ...p,
     ...r
    };
   return h(a) || A(a, n, t), _(a)
  };
 var l = l,
  N = e.i(476263),
  N = N,
  R = e.i(799211),
  R = R,
  d = d,
  O = e.i(205073),
  O = O,
  P = e.i(554206),
  P = P,
  T = e.i(269932),
  N = N;
 let j = (e, t, r) => (N.debugLog(`abort: aborting ${e.state.valueOf()} item  - `, e), r(e.id, {
   status: 0,
   state: T.H.ABORTED,
   response: "aborted"
  }), !0),
  D = {
   [T.H.UPLOADING]: (e, t) => (N.debugLog("abort: aborting uploading item  - ", e), t[e.id]()),
   [T.H.ADDED]: j,
   [T.H.PENDING]: j
  },
  L = (e, t, r) => {
   let a = e?.state,
    n = !!a && D[a.valueOf()];
   return !!n && n(e, t, r)
  },
  U = (e, t, r, a) => L(t[e], r, a),
  F = (e, t) => {
   let r = !1;
   return 0 !== t && t && (r = e >= t), r
  },
  B = (e, t, r, a, n) => {
   let i = Object.values(r).flat(),
    s = F(i.length, n.fastAbortThreshold);
   return (N.debugLog(`abort: doing abort-all (${s?"fast":"normal"} abort)`), s) ? Object.values(t).forEach(e => e()) : i.forEach(r => U(r, e, t, a)), {
    isFast: s
   }
  },
  M = (e, t, r, a, n, i) => {
   let s = 0 === t.fastAbortThreshold ? 0 : t.fastAbortThreshold || i.fastAbortThreshold,
    o = F(a[e.id].length, s);
   if (N.debugLog(`abort: doing abort-batch on: ${e.id} (${o?"fast":"normal"} abort)`), o) e.items.forEach(({
    id: e
   }) => r[e]?.());
   else e.items.forEach(e => L(e, r, n));
   return {
    isFast: o
   }
  },
  H = () => e => (e.update({
   abortAll: B,
   abortBatch: M,
   abortItem: U
  }), e);
 var N = N,
  d = d;
 let k = (0, d.f)({
   BATCH_ADD: "BATCH-ADD",
   BATCH_START: "BATCH-START",
   BATCH_PROGRESS: "BATCH_PROGRESS",
   BATCH_FINISH: "BATCH-FINISH",
   BATCH_ABORT: "BATCH-ABORT",
   BATCH_CANCEL: "BATCH-CANCEL",
   BATCH_ERROR: "BATCH-ERROR",
   BATCH_FINALIZE: "BATCH-FINALIZE",
   ITEM_START: "FILE-START",
   ITEM_CANCEL: "FILE-CANCEL",
   ITEM_PROGRESS: "FILE-PROGRESS",
   ITEM_FINISH: "FILE-FINISH",
   ITEM_ABORT: "FILE-ABORT",
   ITEM_ERROR: "FILE-ERROR",
   ITEM_FINALIZE: "FILE-FINALIZE",
   REQUEST_PRE_SEND: "REQUEST_PRE_SEND",
   ALL_ABORT: "ALL_ABORT"
  }),
  q = (0, d.f)({
   ITEM_PROGRESS: "ITEM_PROGRESS",
   BATCH_PROGRESS: "BATCH_PROGRESS"
  }),
  z = [T.H.FINISHED, T.H.ERROR, T.H.CANCELLED, T.H.ABORTED];
 var N = N,
  Q = N,
  u = u,
  f = f,
  G = e.i(385669),
  G = G,
  P = P,
  Y = O,
  $ = e.i(740652),
  $ = $;
 let K = Symbol.for("__rpldy-sstt-proxy__"),
  V = Symbol.for("__rpldy-sstt-state__");
 var Z = e.i(10652),
  Z = Z,
  $ = $,
  u = u;
 let W = e => !(0, $.default)() && !!e && !!~Object.getOwnPropertySymbols(e).indexOf(K),
  J = e => Array.isArray(e) || (0, Z.f)(e) && !((0, u.f)() && e instanceof File) && (!e.name || !e.size || !e.uri),
  X = (0, Y.e)({
   withSymbols: !0,
   predicate: e => e !== K && e !== V
  }),
  ee = e => !!(0, $.default)() || e[V].isUpdateable,
  et = (e, t) => {
   (0, $.default)() || (e[V].isUpdateable = t)
  },
  er = (e, t) => {
   let r;
   return J(e) && (W(e) || (e[K] = !0, r = new Proxy(e, t)), Object.keys(e).forEach(r => {
    e[r] = er(e[r], t)
   })), r || e
  },
  ea = e => W(e) ? (0, P.f)(e, X) : e;
 var N = N,
  N = N,
  N = N,
  en = T,
  N = N,
  O = O,
  G = G,
  ei = O,
  es = e.i(287918),
  es = es,
  N = N,
  eo = e.i(424831),
  eo = eo;
 let el = (e, t, r = !1) => {
   e.updateState(e => {
    let {
     batchId: a
    } = e.items[t] || {
     batchId: null
    };
    r && delete e.items[t];
    let n = a ? e.itemQueue[a].indexOf(t) : -1;
    ~n && a && e.itemQueue[a].splice(n, 1);
    let i = e.activeIds.indexOf(t);
    ~i && e.activeIds.splice(i, 1), a && e.batches[a].itemBatchOptions[t] && delete e.batches[a].itemBatchOptions[t]
   })
  },
  eu = (e, t) => !!e.getState().items[t],
  ec = (0, ei.e)({
   undefinedOverwrites: !0
  }),
  ed = (e, t, r = null, a = null) => (n, i) => {
   let s, o, l;
   return s = t(i), o = n.getState().batches[s[0].batchId].batchOptions, (l = r?.(i, o) || i, (0, eo.f)(n.trigger, e, l, o).then(t => {
    a?.(t);
    let r = o,
     n = s;
    if (t && "boolean" != typeof t) {
     if (N.debugLog(`uploader.queue: REQUEST_PRE_SEND(${e}) event returned updated items/options`, t), t.items) {
      if (t.items.length !== s.length || !(0, es.f)(t.items, s, ["id", "batchId", "recycled"])) throw Error(`REQUEST_PRE_SEND(${e}) event handlers must return same items with same ids`);
      n = t.items
     }
     t.options && (r = ec({}, o, t.options))
    }
    return {
     items: n,
     options: r,
     cancelled: !1 === t
    }
   })).then(e => (e.cancelled || ((e, t) => {
    let r = t.items[0].batchId;
    if (t.items[0] && e.getState().batches[r]) {
     e.updateState(e => {
      t.items.forEach(t => {
       let r;
       r = e.items[t.id], z.includes(r.state) || (e.items[t.id] = t)
      });
      let a = e.batches[r];
      t.items.forEach(({
       id: e
      }) => {
       a.itemBatchOptions[e] = t.options
      })
     });
     let a = e.getState();
     t.items = t.items.map(e => a.items[e.id]);
     let n = a.batches[r];
     t.options = n.itemBatchOptions[t.items[0].id] || n.batchOptions
    }
   })(n, e), e))
  },
  ep = ed(k.BATCH_START, e => e.items, null, ({
   batch: e
  } = {
   batch: !1
  }) => {
   if (e) throw Error("BATCH_START event handlers cannot update batch data. Only items & options")
  }),
  ef = [en.m.ADDED, en.m.PROCESSING, en.m.UPLOADING],
  em = [en.m.ABORTED, en.m.CANCELLED, en.m.FINISHED, en.m.ERROR],
  eg = (e, t) => e.batches[t].batch,
  eh = (e, t) => {
   let r = e.getState(),
    a = r.items[t];
   return r.batches[a.batchId]
  },
  eb = (e, t) => {
   eg(e.getState(), t).items.forEach(({
    id: t
   }) => el(e, t, !0))
  },
  ey = (e, t) => {
   e.updateState(e => {
    delete e.batches[t], delete e.itemQueue[t];
    let r = e.batchQueue.indexOf(t);
    ~r && e.batchQueue.splice(r, 1);
    let a = e.batchesStartPending.indexOf(t);
    ~a && e.batchesStartPending.splice(a, 1)
   })
  },
  ev = (e, t, r, a = en.m.FINISHED, n) => {
   e.updateState(e => {
    let r = eg(e, t);
    r.state = a, n && (r.additionalInfo = n)
   }), eE(e, t, r), eE(e, t, k.BATCH_FINALIZE)
  },
  ex = (e, t) => {
   N.debugLog("uploady.uploader.batchHelpers: cancelling batch: ", t), ev(e, t, k.BATCH_CANCEL, en.m.CANCELLED), eb(e, t), ey(e, t)
  },
  eE = (e, t, r) => {
   let a = e.getState(),
    {
     batch: n,
     batchOptions: i
    } = a.batches[t],
    s = a.items,
    o = {
     ...ea(n),
     items: n.items.map(({
      id: e
     }) => ea(s[e]))
    };
   e.trigger(r, o, ea(i))
  },
  e_ = (e, t) => {
   let r = eg(e.getState(), t);
   return ef.includes(r.state)
  },
  ew = {
   [T.H.PENDING.valueOf()]: null,
   [T.H.ADDED.valueOf()]: k.ITEM_START,
   [T.H.FINISHED.valueOf()]: k.ITEM_FINISH,
   [T.H.ERROR.valueOf()]: k.ITEM_ERROR,
   [T.H.CANCELLED.valueOf()]: k.ITEM_CANCEL,
   [T.H.ABORTED.valueOf()]: k.ITEM_ABORT,
   [T.H.UPLOADING.valueOf()]: k.ITEM_PROGRESS
  },
  eI = e => !!~z.indexOf(e.state),
  eS = (e, t, r) => {
   t.forEach(t => {
    let r = e.getState(),
     {
      id: a,
      info: n
     } = t;
    if (N.debugLog("uploader.processor.queue: request finished for item - ", {
      id: a,
      info: n
     }), r.items[a]) {
     e.updateState(e => {
      let t = e.items[a];
      t.state = n.state, t.uploadResponse = n.response, t.uploadStatus = n.status, eI(t) && delete e.aborts[a]
     });
     let t = e.getState().items[a];
     if (n.state === T.H.FINISHED && t.completed < 100) {
      let r = t.file?.size || 0;
      e.handleItemProgress(t, 100, r, r)
     }
     let {
      itemBatchOptions: r
     } = eh(e, a), s = r[a], o = t.state.valueOf();
     if (ew[o] && e.trigger(ew[o], t, s), eI(t)) {
      var i;
      i = t.batchId, e.updateState(e => {
       e.batches[i].finishedCounter += 1
      }), e.trigger(k.ITEM_FINALIZE, t, s)
     }
    }
    el(e, a)
   }), (0, G.f)(() => {
    let t = e.getState();
    Object.keys(t.batches).forEach(r => {
     let a, {
       batch: n,
       finishedCounter: i
      } = t.batches[r],
      {
       orgItemCount: s
      } = n,
      o = (a = n, em.includes(a.state));
     s === i && (o || 100 === n.completed || (e.updateState(e => {
      let t = eg(e, r);
      t.completed = 100, t.loaded = t.items.reduce((e, {
       loaded: t
      }) => e + t, 0)
     }), eE(e, r, k.BATCH_PROGRESS)), e.updateState(e => {
      e.currentBatch === r && (e.currentBatch = null)
     }), N.debugLog(`uploady.uploader.batchHelpers: cleaning up batch: ${n.id}`), o || ev(e, r, k.BATCH_FINISH), eb(e, r), ey(e, r))
    })
   }), r(e)
  },
  eA = ed(k.REQUEST_PRE_SEND, e => e, (e, t) => ({
   items: e,
   options: t
  })),
  eC = ({
   allowedItems: e,
   cancelledResults: t,
   queue: r,
   items: a,
   ids: n,
   next: i
  }) => {
   let s = e.length ? eA(r, e) : Promise.resolve(),
    o = t;
   return s.catch(e => {
    N.debugLog("uploader.queue: encountered error while preparing items for request", e), eS(r, a.map(({
     id: t
    }) => ({
     id: t,
     info: {
      status: 0,
      state: T.H.ERROR,
      response: e
     }
    })), i)
   }).then(e => {
    let t, s;
    return e && (e.cancelled ? o = n.map(() => !0) : e.items.some(e => z.includes(e.state)) ? N.debugLog("uploader.queue: send data contains aborted items - not sending") : ((e, t, r) => {
     let {
      items: a,
      options: n
     } = t, i = e.getState().batches[a[0].batchId]?.batch;
     if (i) {
      var s;
      let t;
      try {
       t = e.sender.send(a, i, n)
      } catch (e) {
       N.debugLog("uploader.queue: sender failed with unexpected error", e), t = {
        request: Promise.resolve({
         status: 0,
         state: T.H.ERROR,
         response: e.message
        }),
        abort: () => !1,
        senderType: "exception-handler"
       }
      }
      let {
       request: o
      } = t;
      s = t, e.updateState(e => {
       a.forEach(t => {
        e.items[t.id].state = T.H.UPLOADING, e.aborts[t.id] = s.abort
       })
      }), o.then(t => {
       eS(e, a.map(e => ({
        id: e.id,
        info: t
       })), r)
      })
     }
    })(r, {
     items: e.items,
     options: e.options
    }, i)), (s = o.map((e, t) => e ? a[t].id : null).filter(Boolean)).length && eS(r, s.map(e => ({
     id: e,
     info: {
      status: 0,
      state: T.H.CANCELLED,
      response: "cancel"
     }
    })), i), s.length || (t = i(r)), t
   })
  },
  eN = (e, t) => e.getState().activeIds.flat().includes(t),
  eR = e => e.state.valueOf() === T.H.ADDED.valueOf(),
  eO = e => {
   let t, r = (e => {
    let t = e.getState(),
     r = t.itemQueue,
     [a, n] = (e => {
      let t = e.getState(),
       r = t.itemQueue,
       a = t.items,
       n = null,
       i = 0,
       s = 0,
       o = t.batchQueue[i];
      for (; o && !n;) {
       if (e_(e, o))
        for (n = r[o][s]; n && (eN(e, n) || !eR(a[n]));) s += 1, n = r[o][s];
       n || (i += 1, o = t.batchQueue[i], s = 0)
      }
      return n ? [o, s] : null
     })(e) || [],
     i = a && ~n ? r[a][n] : null,
     s;
    if (i) {
     let {
      batchOptions: e
     } = t.batches[a], r = e.maxGroupSize || 0;
     s = e.grouped && r > 1 ? t.itemQueue[a].slice(n, n + r) : [i]
    }
    return s
   })(e);
   if (r) {
    let a = e.getCurrentActiveCount(),
     {
      concurrent: n = !1,
      maxConcurrent: i = 0
     } = e.getOptions();
    (!a || n && a < i) && (N.debugLog("uploader.processor: Processing next upload - ", {
     ids: r,
     currentCount: a
    }), t = ((e, t) => {
     var r, a, n, i;
     let s, o;
     if (o = eh(r = e, t[0]).batch, r.getState().batchesStartPending.includes(o.id)) s = Promise.resolve(!0);
     else {
      let r, o;
      e.updateState(e => {
       e.activeIds = e.activeIds.concat(t)
      }), r = eh(a = e, t[0]).batch, s = a.getState().currentBatch !== r.id ? (o = eh(n = e, i = t[0]).batch, n.updateState(e => {
       e.batchesStartPending.push(o.id)
      }), ep(n, o).then(({
       cancelled: e
      }) => {
       let t = !1;
       return n.updateState(e => {
        let t = e.batchesStartPending.indexOf(o.id);
        e.batchesStartPending.splice(t, 1)
       }), !e && ((t = !eu(n, i)) || n.updateState(e => {
        e.currentBatch = o.id
       })), !e && !t
      })).then(r => {
       let a = !r;
       if (a) {
        var n = t[0];
        if (eu(e, n)) {
         let t = eh(e, n),
          r = t?.batch.id;
         r ? ex(e, r) : N.debugLog(`uploady.uploader.batchHelpers: cancel batch called for batch already removed (item id = ${n})`)
        }
        eO(e)
       }
       return a
      }).catch(r => {
       N.debugLog("uploader.processor: encountered error while preparing batch for request", r);
       let a = eh(e, t[0]).batch,
        n = a.id;
       return N.debugLog("uploady.uploader.batchHelpers: failing batch: ", {
        batch: a
       }), ev(e, n, k.BATCH_ERROR, en.m.ERROR, r.message), eb(e, n), ey(e, n), eO(e), !0
      }) : Promise.resolve(!1)
     }
     return s
    })(e, r).then(t => {
     if (!t) {
      let t;
      Promise.all((t = (t = Object.values(e.getState().items)).filter(e => r.includes(e.id) && !z.includes(e.state))).map(t => {
       let {
        batchOptions: r
       } = eh(e, t.id);
       return e.runCancellable(k.ITEM_START, t, r)
      })).then(a => ({
       allowedItems: a.map((r, a) => {
        var n;
        let i;
        return r ? null : (n = t[a].id, (i = e.getState().items[n]) && !z.includes(i.state) ? i : void 0)
       }).filter(Boolean),
       cancelledResults: a,
       queue: e,
       items: t,
       ids: r,
       next: eO
      })).then(eC), n && eO(e)
     }
    }))
   }
   return t
  };
 var l = l;
 let eP = e => (t, r) => eS(e, [{
  id: t,
  info: r
 }], eO);
 var f = f,
  N = N,
  eT = e.i(831474),
  eT = eT,
  N = N,
  ej = e.i(783679),
  ej = ej,
  eD = e.i(165997),
  eL = e.i(849075),
  eL = eL,
  O = O,
  c = c;
 let eU = "rpldy-sender";
 class eF extends Error {
  constructor(e) {
   super(`${e} didn't receive upload URL`), this.name = "MissingUrlError"
  }
 }
 var f = f;
 let eB = (e, t, ...r) => {
   "set" in e ? e.set(t, ...r) : ("delete" in e && e.delete(t), e.append(t, ...r))
  },
  eM = [200, 201, 202, 203, 204];
 var d = d;
 let eH = () => !0,
  ek = (0, d.f)({
   autoUpload: !0,
   clearPendingOnAdd: !1,
   inputFieldName: "file",
   concurrent: !1,
   maxConcurrent: 2,
   grouped: !1,
   maxGroupSize: 5,
   method: "POST",
   params: {},
   fileFilter: eH,
   forceJsonResponse: !1,
   withCredentials: !1,
   destination: {},
   send: null,
   sendWithFormData: !0,
   formDataAllowUndefined: !1,
   fastAbortThreshold: 100
  });
 var eq = e.i(151716),
  eq = eq,
  ez = eq,
  c = c,
  u = u,
  $ = $;
 let eQ = (0, u.f)() && "FileList" in window,
  eG = (e, t = 0) => {
   let r = e;
   return !(0, $.default)() && (t < 3 && W(e) ? r = ea(e) : t < 3 && J(e) && (r = Array.isArray(e) ? e.map(e => eG(e, t + 1)) : Object.keys(e).reduce((r, a) => (r[a] = eG(e[a], t + 1), r), {}))), r
  },
  eY = 0,
  e$ = Object.values(k),
  eK = 0;
 var f = f,
  N = N,
  l = l,
  eV = e.i(244284),
  u = u;
 let eZ = Symbol.for("_rpldy-version_"),
  eW = () => (0, u.f)() ? window : globalThis || eV.default,
  eJ = () => eW()[eZ],
  eX = s.default.createContext(null),
  e0 = "Uploady - Context. File input isn't available";
 var l = l;
 let e1 = `Uploady - Valid UploadyContext not found.
You may be using packages of different Uploady versions. <Uploady> and all other packages using the context provider must be of the same version: %s`,
  e2 = () => {
   var e;
   let t;
   return e = (0, s.useContext)(eX), (0, l.default)(!(t = eJ()) || "1.13.0" === t, e1, eJ()), (0, l.default)(e && e.hasUploader(), "Uploady - Valid UploadyContext not found. Make sure you render inside <Uploady>"), e
  },
  e4 = (e, t) => {
   let {
    on: r,
    off: a
   } = e2();
   (0, s.useEffect)(() => (r(e, t), () => {
    a(e, t)
   }), [e, t, r, a])
  },
  e3 = (e, t) => (r, a) => {
   let [n, i] = (0, s.useState)(null), o = r, l = a;
   return r && !(0, f.default)(r) && (l = r, o = void 0), e4(e, (0, s.useCallback)((e, ...r) => {
    (!l || e.id === l) && (i(t(e, ...r)), (0, f.default)(o) && o(e, ...r))
   }, [o, l])), n
  },
  e9 = (e, t = !0) => (r, a) => {
   e4(e, (0, s.useCallback)((e, ...n) => !r || t && a && e.id !== a ? void 0 : r(e, ...n), [r, a]))
  },
  e5 = e9(k.BATCH_ADD, !1);
 e9(k.BATCH_START), e9(k.BATCH_FINISH), e9(k.BATCH_CANCEL), e9(k.BATCH_ERROR), e9(k.BATCH_FINALIZE), e9(k.BATCH_ABORT), e3(k.BATCH_PROGRESS, e => ({
  ...e
 }));
 let e7 = e9(k.ITEM_START),
  e8 = e9(k.ITEM_FINISH),
  e6 = e9(k.ITEM_CANCEL),
  te = e9(k.ITEM_ERROR),
  tt = e9(k.ITEM_ABORT);
 e9(k.ITEM_FINALIZE);
 let tr = e3(k.ITEM_PROGRESS, e => ({
   ...e
  })),
  ta = e9(k.REQUEST_PRE_SEND, !1);
 e9(k.ALL_ABORT, !1), e.s(["F", 0, e5, "k", 0, tt, "j", 0, e6, "A", 0, te, "K", 0, e8, "d", 0, tr, "O", 0, e7, "p", 0, ta], 627989);
 var $ = $;
 let tn = Symbol.for("rpldy_component"),
  ti = e => {
   e[tn] = !0
  };
 var ts = N,
  N = N,
  N = N;
 let to = e => {
   let t, {
    listeners: r,
    debug: a,
    children: n,
    inputRef: i,
    ...o
   } = e;
   ts.setDebug(!!a), N.debugLog("@@@@@@ Uploady Rendering @@@@@@", e);
   let p = ((t = (0, s.useMemo)(() => (N.debugLog("Uploady creating a new uploader instance", o), (e => {
     var t, r, a, n;
     let i, s, o, p, m;
     eK += 1;
     let h = `uploader-${eK}`,
      b = !1,
      y = {};
     N.debugLog(`uploady.uploader: creating new instance (${h})`, {
      options: e,
      counter: eK
     });
     let v = (m = e, {
       ...ek,
       ...m,
       destination: m && m.destination ? {
        params: {},
        ...m.destination
       } : null
      }),
      x = () => {
       A.clearPendingBatches()
      },
      {
       trigger: E,
       target: _
      } = C({
       id: h,
       update: e => (v = (0, O.U)({}, v, e), _),
       add: (e, t) => {
        let r = (0, O.U)({}, v, t);
        return r.clearPendingOnAdd && x(), A.addNewBatch(e, r).then(() => {
         N.debugLog("uploady.uploader: finished adding file data to be processed")
        })
       },
       upload: e => {
        A.processPendingBatches(e)
       },
       abort: e => {
        A.abort(e)
       },
       abortBatch: e => {
        A.abortBatch(e)
       },
       getOptions: () => (0, P.f)(v),
       clearPending: x,
       registerExtension: (e, t) => {
        (0, l.default)(b, "Uploady - uploader extensions can only be registered by enhancers"), (0, l.default)(!y[e], "Uploady - uploader extension by this name [%s] already exists", e), N.debugLog(`uploady.uploader: registering extension: ${e.toString()}`, t), y[e] = t
       },
       getExtension: e => y[e]
      }, e$, {
       canAddEvents: !1,
       canRemoveEvents: !1
      }),
      w = (e, ...t) => {
       var r;
       let a;
       return E(e, (r = () => t.map(eG), Object.defineProperty(a = {
        resolve: () => [].concat(r())
       }, g, {
        value: !0,
        configurable: !1
       }), a))
      },
      I = (0, R.f)(w),
      S = (t = v, r = e => {
       b = e
      }, s = t.enhancer ? (i = t.enhancer, ((...e) => (t, ...r) => e.reduce((e, t) => t(e, ...r) || e, t))(H(), i)) : H(), r(!0), o = s(_, w), r(!1), o || _),
      A = (a = v, n = S.id, p = ((e, t, r, a, n) => {
       var i;
       let s, o, {
         state: c,
         update: d
        } = (i = {
         itemQueue: {},
         batchQueue: [],
         currentBatch: null,
         batchesStartPending: [],
         batches: {},
         items: {},
         activeIds: [],
         aborts: {}
        }, s = {
         set: (e, t, r) => (ee(o) && (e[t] = er(r, s)), !0),
         get: (e, t) => t === K ? ea(e) : e[t],
         defineProperty: () => {
          throw Error("Simple State doesnt support defining property")
         },
         setPrototypeOf: () => {
          throw Error("Simple State doesnt support setting prototype")
         },
         deleteProperty: (e, t) => (ee(o) && delete e[t], !0)
        }, (0, $.default)() || W(i) || Object.defineProperty(i, V, {
         value: {
          isUpdateable: !1
         },
         configurable: !0
        }), {
         state: o = (0, $.default)() ? i : er(i, s),
         update: e => {
          if (!(0, $.default)() && ee(o)) throw Error("Can't call update on State already being updated!");
          try {
           et(o, !0), e(o)
          } finally {
           et(o, !1)
          }
          return o
         },
         unwrap: e => e ? ea(e) : W(o) ? ea(o) : o
        }),
        p = () => c,
        m = e => {
         d(e)
        },
        g = e => {
         if (c.items[e.id] && !e.recycled) throw Error(`Uploader queue conflict - item ${e.id} already exists`);
         e.recycled && ((e, t) => {
          let {
           previousBatch: r
          } = t;
          if (t.recycled && r && e.getState().batches[r]) {
           let {
            id: a
           } = eh(e, t.id).batch;
           a === r && e.updateState(e => {
            let r = eg(e, a),
             n = r.items.findIndex(({
              id: e
             }) => e === t.id);
            ~n && r.items.splice(n, 1), e.batches[a].itemBatchOptions[t.id] && delete e.batches[a].itemBatchOptions[t.id]
           })
          }
         })(b, e), m(t => {
          t.items[e.id] = e
         })
        },
        h = (e, r, a, n) => {
         c.items[e.id] && (m(t => {
          let i = t.items[e.id];
          i.loaded = a, i.completed = r, i.total = n
         }), t(k.ITEM_PROGRESS, p().items[e.id]))
        };
       a.on(q.ITEM_PROGRESS, h), a.on(q.BATCH_PROGRESS, e => {
        let t = c.batches[e.id]?.batch.items;
        if (t) {
         let [r, a] = t.reduce((e, {
          id: t
         }) => {
          let {
           loaded: r,
           file: a
          } = c.items[t], n = a?.size || r || 1;
          return e[0] += r, e[1] += n, e
         }, [0, 0]);
         m(t => {
          let n = t.batches[e.id].batch;
          n.total = a, n.loaded = r, n.completed = r / a
         }), eE(b, e.id, k.BATCH_PROGRESS)
        }
       });
       let b = {
        uploaderId: n,
        getOptions: () => e,
        getCurrentActiveCount: () => c.activeIds.length,
        getState: p,
        updateState: m,
        trigger: t,
        runCancellable: (e, ...t) => {
         if (!(0, f.default)(r)) throw Error("Uploader queue - cancellable is of wrong type");
         return r(e, ...t)
        },
        sender: a,
        handleItemProgress: h,
        clearAllUploads: () => {
         b.updateState(e => {
          e.itemQueue = {}, e.batchQueue = [], e.currentBatch = null, e.batches = {}, e.items = {}, e.activeIds = []
         })
        },
        clearBatchUploads: e => {
         (0, G.f)(() => {
          N.debugLog(`uploader.queue: started scheduled work to clear batch uploads (${e})`), p().batches[e] && b.updateState(t => {
           let {
            items: r
           } = eg(t, e);
           delete t.batches[e], delete t.itemQueue[e];
           let a = t.batchQueue.indexOf(e);
           ~a && t.batchQueue.splice(a, 1), t.currentBatch === e && (t.currentBatch = null), r.forEach(({
            id: e
           }) => {
            delete t.items[e];
            let r = t.activeIds.indexOf(e);
            ~r && t.activeIds.splice(r, 1)
           })
          })
         })
        }
       };
       return (0, u.f)() && Q.isDebugOn() && (window[`__rpldy_${n}_queue_state`] = b), {
        updateState: m,
        getState: b.getState,
        runCancellable: b.runCancellable,
        uploadBatch: (e, t) => {
         t && m(r => {
          r.batches[e.id].batchOptions = t
         }), eO(b)
        },
        addBatch: (e, t) => (m(r => {
         r.batches[e.id] = {
          batch: e,
          batchOptions: t,
          itemBatchOptions: {},
          finishedCounter: 0
         }, r.batchQueue.push(e.id), r.itemQueue[e.id] = e.items.map(({
          id: e
         }) => e)
        }), e.items.forEach(g), eg(c, e.id)),
        abortItem: (...e) => ((e, t) => {
         let r = e.getOptions().abortItem;
         (0, l.default)(!!r, "Abort Item method not provided yet abortItem was called");
         let a = e.getState();
         return r(t, a.items, a.aborts, eP(e))
        })(b, ...e),
        abortBatch: (...e) => ((e, t) => {
         let r, a = e.getOptions().abortBatch;
         (0, l.default)(!!a, "Abort Batch method not provided yet abortItem was called");
         let n = e.getState(),
          i = n.batches[t],
          s = i?.batch;
         if (s && (r = s, !em.includes(r.state))) {
          ev(e, t, k.BATCH_ABORT, T.m.ABORTED);
          let {
           isFast: r
          } = a(s, i.batchOptions, n.aborts, n.itemQueue, eP(e), e.getOptions());
          r && e.clearBatchUploads(s.id)
         }
        })(b, ...e),
        abortAll: (...e) => (e => {
         let t = e.getOptions().abortAll;
         (0, l.default)(!!t, "Abort All method not provided yet abortAll was called"), e.trigger(k.ALL_ABORT);
         let r = e.getState(),
          {
           isFast: a
          } = t(r.items, r.aborts, r.itemQueue, eP(e), e.getOptions());
         a && e.clearAllUploads()
        })(b, ...e),
        clearPendingBatches: () => {
         let e;
         Object.keys(e = b.getState().batches).filter(t => e[t].batch.state === en.m.PENDING).forEach(e => {
          eb(b, e), ey(b, e)
         })
        },
        uploadPendingBatches: e => {
         b.updateState(t => {
          Object.keys(t.batches).forEach(r => {
           let a = t.batches[r],
            {
             batch: n,
             batchOptions: i
            } = a;
           n.state === en.m.PENDING && (n.items.forEach(e => {
            e.state = en.H.ADDED
           }), n.state = en.m.ADDED, a.batchOptions = (0, O.U)({}, i, e))
          })
         }), eO(b)
        },
        cancelBatch: e => ex(b, e.id)
       }
      })(a, w, I, (() => {
       let {
        trigger: e,
        target: t
       } = C({
        send: (t, r, a) => {
         let n = a.destination,
          i = n?.url,
          s = (0, eT.f)(a => {
           var n;
           let i, s;
           return i = Math.min(a.loaded / a.total * 100, 100) / t.length, s = a.loaded / t.length, void(n = a.total, t.forEach(t => {
            N.debugLog(`uploady.uploader.processor: file: ${t.id} progress event: loaded(${s}) - completed(${i})`), e(q.ITEM_PROGRESS, t, i, s, n)
           }), e(q.BATCH_PROGRESS, r))
          }, 50, !0);
         return ((0, f.default)(a.send) ? a.send : (e, t, r, a) => {
          var n, i;
          let s, o, l, u;
          if (!t) throw new eF(eU);
          N.debugLog("uploady.sender: sending file: ", {
           items: e,
           url: t,
           options: r
          });
          let d = (n = t, i = void 0, o = i?.getRequestData ? i.getRequestData(e, r) : ((e, t) => {
           let r;
           if (t.sendWithFormData) {
            let a, n;
            N.debugLog(`uploady.sender: sending ${e.length} item(s) as form data`), a = new FormData, t.params && Object.entries(t.params).forEach(([e, r]) => {
             (t.formDataAllowUndefined || void 0 !== r) && eB(a, e, r)
            }), n = 1 === e.length, e.forEach((e, r) => {
             let i = n ? t.paramName : (0, f.default)(t.formatGroupParamName) ? t.formatGroupParamName(r, t.paramName) : `${t.paramName}[${r}]`;
             e.file ? eB(a, i, e.file, e.file.name) : e.url && eB(a, i, e.url)
            }), r = a
           } else {
            if (e.length > 1) throw Error(`XHR Sender - Request without form data can only contain 1 item. received ${e.length}`);
            let t = e[0];
            N.debugLog(`uploady.sender: sending item ${t.id} as request body`), r = t.file || t.url
           }
           return r
          })(e, r), l = (t = n, i = o, l) => {
           let u = (0, O.U)({
             ...(0, eL.f)(r, ["method", "headers", "withCredentials"]),
             preSend: t => {
              t.upload.onprogress = t => {
               t.lengthComputable && a && a(t, e.slice())
              }
             }
            }, l),
            c = (0, ej.f)(t, i, u);
           return s = c.xhr, c
          }, u = i?.preRequestHandler ? i.preRequestHandler(l, e, n, r, a, i) : l(), {
           url: n,
           count: e.length,
           pXhr: u,
           getXhr: () => s,
           aborted: !1
          });
          return {
           request: d.pXhr.then(e => {
            let t;
            return N.debugLog("uploady.sender: received upload response ", e), (t = r.isSuccessfulCall ? r.isSuccessfulCall(e) : eM.includes(e.status), (0, c.f)(t) ? t : Promise.resolve(t)).then(t => {
             let a = t ? T.H.FINISHED : T.H.ERROR,
              n = e.status,
              i = (0, eD.f)(e),
              s = {
               data: r.formatServerResponse?.(e.response, n, i) ?? ((e, t, r) => {
                let a = e,
                 n = t?.["content-type"];
                if (r.forceJsonResponse || n?.includes("json")) try {
                 a = JSON.parse(e)
                } catch {}
                return a
               })(e.response, i, r),
               headers: i
              };
             return {
              status: n,
              state: a,
              response: s
             }
            })
           }).catch(e => {
            let t, r;
            return d.aborted ? (t = T.H.ABORTED, r = "aborted") : (N.debugLog("uploady.sender: upload failed: ", e), t = T.H.ERROR, r = e), {
             error: !0,
             state: t,
             response: r,
             status: 0
            }
           }),
           abort: () => (e => {
            let t = !1,
             {
              aborted: r,
              getXhr: a
             } = e,
             n = a();
            return !r && n && n.readyState && 4 !== n.readyState && (N.debugLog(`uploady.sender: cancelling request with ${e.count} items to: ${e.url}`), n.abort(), e.aborted = !0, t = !0), t
           })(d),
           senderType: eU
          }
         })(t, i, {
          method: n?.method || a.method || ek.method,
          paramName: n?.filesParamName || a.inputFieldName || "file",
          params: {
           ...a.params,
           ...n?.params
          },
          forceJsonResponse: a.forceJsonResponse,
          withCredentials: a.withCredentials,
          formatGroupParamName: a.formatGroupParamName,
          headers: n?.headers,
          sendWithFormData: a.sendWithFormData,
          formatServerResponse: a.formatServerResponse,
          formDataAllowUndefined: a.formDataAllowUndefined,
          isSuccessfulCall: a.isSuccessfulCall
         }, s)
        }
       }, Object.values(q));
       return t
      })(), n), {
       abortBatch: e => {
        p.abortBatch(e)
       },
       abort: e => {
        e ? p.abortItem(e) : p.abortAll()
       },
       addNewBatch: (e, t) => {
        var r;
        let a, i, s, o, l;
        return (eY += 1, a = `batch-${eY}`, i = eQ && e instanceof FileList || "[object FileList]" === e.toString(), s = Array.isArray(e) || i ? e : [e], (o = !t.autoUpload, l = (r = t.fileFilter) ? Array.prototype.map.call(s, e => (0, ez.M)(e) ? e.file || e.url : e) : [], Promise.all(Array.prototype.map.call(s, (e, t) => {
         let a = (r || eH)(l[t], t, l);
         return (0, c.f)(a) ? a.then(t => !!t && e) : !!a && e
        })).then(e => e.filter(Boolean).map(e => (0, eq.U)(e, a, o)))).then(e => ({
         id: a,
         uploaderId: n,
         items: e,
         state: o ? T.m.PENDING : T.m.ADDED,
         completed: 0,
         loaded: 0,
         total: 0,
         orgItemCount: e.length,
         additionalInfo: null
        }))).then(e => {
         let r;
         if (e.items.length) {
          let a = p.addBatch(e, t);
          r = p.runCancellable(k.BATCH_ADD, a, t).then(e => (e ? p.cancelBatch(a) : (N.debugLog(`uploady.uploader [${n}]: new items added - auto upload =
                       ${String(t.autoUpload)}`, a.items), t.autoUpload && p.uploadBatch(a)), a))
         } else N.debugLog(`uploady.uploader: no items to add. batch ${e.id} is empty. check fileFilter if this isn't intended`);
         return r || Promise.resolve(null)
        })
       },
       clearPendingBatches: () => {
        p.clearPendingBatches()
       },
       processPendingBatches: e => {
        p.uploadPendingBatches(e)
       }
      });
     return (0, d.f)(S)
    })(o)), [o.enhancer])).update(o), (0, s.useEffect)(() => (r && (N.debugLog("Uploady setting event listeners", r), Object.entries(r).forEach(([e, r]) => {
     t.on(e, r)
    })), () => {
     r && (N.debugLog("Uploady removing event listeners", r), Object.entries(r).forEach(([e, r]) => t.off(e, r)))
    }), [r, t]), t),
    m = (0, s.useMemo)(() => {
     let e, t, r, a, n, s;
     return r = !1, i ? e = i : N.debugLog("Uploady context - didn't receive input field ref - waiting for external ref"), a = () => e?.current, n = () => {
      let e = a();
      (0, l.default)(e, e0), e.removeEventListener("change", n);
      let r = t;
      t = null, s(e.files, r)
     }, s = (e, t) => {
      p.add(e, t)
     }, eW()[eZ] = "1.13.0", {
      hasUploader: () => !!p,
      getInternalFileInput: () => (e && (r = !0), e),
      setExternalFileInput: t => {
       r = !0, e = t
      },
      getIsUsingExternalInput: () => r,
      showFileUpload: e => {
       let r = a();
       (0, l.default)(r, e0), t = e, r.removeEventListener("change", n), r.addEventListener("change", n), r.value = "", r.click()
      },
      upload: s,
      processPending: e => {
       p.upload(e)
      },
      clearPending: () => {
       p.clearPending()
      },
      setOptions: e => {
       p.update(e)
      },
      getOptions: () => p.getOptions(),
      getExtension: e => p.getExtension(e),
      abort: e => {
       p.abort(e)
      },
      abortBatch: e => {
       p.abortBatch(e)
      },
      on: (e, t) => p.on(e, t),
      once: (e, t) => p.once(e, t),
      off: (e, t) => p.off(e, t)
     }
    }, [p, i]);
   return s.default.createElement(eX.Provider, {
    value: m
   }, n)
  },
  tl = () => {
   let e = e2();
   return (0, s.useCallback)(t => e.abort(t), [e])
  };

 function tu() {
  return (tu = Object.assign.bind()).apply(null, arguments)
 }
 e.s(["f", 0, () => {
  let e = e2();
  return (0, s.useCallback)(() => e.abort(), [e])
 }], 543291);
 let tc = ({
  eventType: e,
  getIsValidEventData: t,
  getRequestData: r
 }) => a => n => {
  let i = e2(),
   [o, l] = (0, s.useState)({
    updateRequest: null,
    requestData: null
   }),
   {
    id: u
   } = n;
  return (0, s.useLayoutEffect)(() => {
   let a = (...n) => !0 === t(u, ...n) ? new Promise(t => {
    l({
     updateRequest: r => {
      i.off(e, a), t(r)
     },
     requestData: r(...n)
    })
   }) : void 0;
   return u && i.on(e, a), () => {
    u && i.off(e, a)
   }
  }, [i, u]), s.default.createElement(a, tu({}, n, o))
 };

 function td() {
  return (td = Object.assign.bind()).apply(null, arguments)
 }
 tc({
  eventType: k.REQUEST_PRE_SEND,
  getIsValidEventData: (e, {
   items: t
  }) => !!t.find(t => t.id === e),
  getRequestData: ({
   items: e,
   options: t
  }) => ({
   items: e,
   options: t
  })
 }), tc({
  eventType: k.BATCH_START,
  getIsValidEventData: (e, t) => t.id === e,
  getRequestData: (e, t) => ({
   batch: e,
   items: e.items,
   options: t
  })
 });
 let tp = (0, s.memo)((0, s.forwardRef)(({
  container: e,
  noPortal: t,
  ...r
 }, a) => {
  let n = e2().getOptions(),
   i = e && 1 === e.nodeType;
  (0, l.default)(i || !(0, u.f)(), "Uploady - Container for file input must be a valid dom element");
  let c = s.default.createElement("input", td({}, r, {
   name: n.inputFieldName,
   type: "file",
   ref: a
  }));
  return t ? c : e && i ? o.default.createPortal(c, e) : null
 }));
 var N = N;
 let tf = e => {
  let {
   multiple: t = !0,
   capture: r,
   accept: a,
   webkitdirectory: n,
   children: i,
   inputFieldContainer: o,
   customInput: l,
   fileInputId: c,
   noPortal: d = !1,
   ...p
  } = e, f = l ? null : o || ((0, u.f)() ? document.body : null), m = (0, s.useRef)();
  return s.default.createElement(to, td({}, p, {
   inputRef: m
  }), l ? null : s.default.createElement(tp, {
   container: f,
   multiple: t,
   capture: r,
   accept: a,
   webkitdirectory: n?.toString(),
   style: {
    display: "none"
   },
   ref: m,
   id: c,
   noPortal: d
  }), i)
 };
 e.s(["f", 0, tf], 575477);
 var tm = e.i(140789);
 e.i(231143);
 var tg = e.i(711286),
  th = e.i(743651),
  tb = e.i(832531),
  ty = e.i(970932);
 e.s(["f", 0, tl], 402281);
 var tv = e.i(491482),
  tx = e.i(536142),
  tE = e.i(472293),
  t_ = e.i(534992),
  tw = e.i(52981),
  tI = e.i(654813),
  tS = e.i(109237);

 function tA() {
  let {
   data: e
  } = (0, tb.f)((0, t_.G)()), t = String(e?.user.id), {
   data: r,
   error: a,
   refetch: n
  } = (0, tb.f)(function(e, t = {}) {
   return {
    ...t,
    queryKey: ["createSpeechUpload"],
    queryFn: async () => (await tE.Ch({
     query: {
      userid: Number(e),
      appid: tx.Y
     },
     throwOnError: !0
    })).data
   }
  }(t, {
   enabled: !1
  }));
  return {
   data: r,
   error: a,
   refetch: n
  }
 }

 function tC(e) {
  let {
   refetch: t
  } = tA();
  ta(async ({
   options: r
  }) => {
   let {
    data: a,
    error: n
   } = await t(), i = (0, tI.O)(a?.data);
   return e((0, tI.F)(a, n)), !!i && {
    options: {
     ...r,
     destination: {
      ...r?.destination || {},
      url: i.url
     },
     params: {
      ...r?.params || {},
      ...i.fields
     },
     withCredentials: !1,
     sendWithFormData: !0
    }
   }
  })
 }

 function tN() {
  let {
   statusMap: e,
   updateStatusWithOtid: t
  } = (0, tS.f)(), r = (0, s.useMemo)(() => ({
   isTranscribing: !1,
   isAudioProcessing: !1,
   isTranscriptionComplete: !1,
   hasFailed: !1,
   transcriptionProgress: 0,
   remainingMinutes: 0
  }), []);
  return {
   getSpeechTranscriptionStatus: (0, s.useCallback)(t => {
    if (!t) return null;
    let a = e.get(t),
     n = a?.status;
    return n ? {
     isTranscribing: "processing" === n.asr,
     isAudioProcessing: "processing" === n.audio_process,
     isTranscriptionComplete: "finished" === n.asr && "failed" !== n.audio_process,
     hasFailed: "failed" === n.audio_process,
     transcriptionProgress: n.asr_percentage_done ?? 0,
     remainingMinutes: n.asr_remaining_minutes ?? 0
    } : r
   }, [e, r]),
   initializeSpeech: (0, s.useCallback)((e, r) => {
    t(e, r)
   }, [t])
  }
 }

 function tR() {
  let e = (0, tv.f)(function({
   ...e
  }) {
   return {
    ...e,
    mutationFn: async e => {
     let t = await tE.lS({
      query: {
       ...e
      }
     });
     if (t.error) throw t.error;
     return t.data
    }
   }
  }({}));
  return {
   processUploadedItem: async (t, r) => {
    let {
     bucket: a,
     key: n
    } = (0, tI.J)(t);
    if (!a || !n) return null;
    let i = r?.type === "folder" ? {
      bucket: a,
      key: n,
      appid: tx.Y,
      folder_id: r.id ?? void 0
     } : r?.type === "group" ? {
      bucket: a,
      key: n,
      appid: tx.Y,
      group_id: r.id ?? void 0
     } : {
      bucket: a,
      key: n,
      appid: tx.Y
     },
     s = await e.mutateAsync(i);
    return s ? ((0, tw.l)(t, n), s) : null
   }
  }
 }

 function tO() {
  let e = tl();
  return (0, s.useCallback)(t => {
   t.forEach(t => {
    e(t.id)
   })
  }, [e])
 }
 e.s(["d", 0, tO, "i", 0, tA, "H", 0, tR, "e", 0, tN, "O", 0, tC], 271464);
 var tP = e.i(973254),
  tT = e.i(932562),
  tj = e.i(824415),
  tD = e.i(361684),
  f = f;

 function tL() {
  return (tL = Object.assign.bind()).apply(null, arguments)
 }
 let tU = (e, t, r) => {
   let a = "dragleave" === e.type ? e.relatedTarget : e.target;
   return a === t || r && t && a && t.contains(a)
  },
  tF = (0, s.forwardRef)(({
   className: e,
   id: t,
   children: r,
   onDragOverClassName: a,
   dropHandler: n,
   htmlDirContentParams: i,
   shouldRemoveDragOver: o,
   shouldHandleDrag: l,
   enableOnContains: u = !0,
   noContainCheckForDrag: c = !1,
   extraProps: d,
   ...p
  }, m) => {
   let {
    upload: g
   } = e2(), h = (0, s.useRef)(null), b = (0, s.useRef)(!1);
   (0, s.useImperativeHandle)(m, () => h.current, []);
   let y = (0, s.useRef)();
   (0, s.useLayoutEffect)(() => {
    y.current = p
   }, [p]);
   let v = (0, s.useCallback)(() => {
     b.current = !1, h.current && a && h.current.classList.remove(a)
    }, [a, h]),
    x = (0, s.useCallback)(e => {
     let t = () => (0, tj.getFilesFromDragEvent)(e, i || {});
     return n ? Promise.resolve(n(e, t)) : t()
    }, [n, i]),
    E = (0, s.useCallback)(e => {
     x(e).then(e => {
      g(e, y.current)
     })
    }, [g, x, y]),
    _ = (0, s.useCallback)(e => {
     (((0, tD.f)(l) || !0 === l || (0, f.default)(l) && l(e)) && tU(e, h.current, u) || c) && (b.current = !0, h.current && a && h.current.classList.add(a))
    }, [a, h, l, u, c]),
    w = (0, s.useCallback)(e => {
     b.current && e.preventDefault()
    }, []),
    I = (0, s.useCallback)(e => {
     b.current && (e.preventDefault(), e.persist(), v(), E(e))
    }, [v, E]),
    S = (0, s.useCallback)(e => {
     (b.current && !tU(e, h.current, u) || o?.(e)) && v()
    }, [v, h, o, u]),
    A = (0, s.useCallback)(e => {
     b.current && (e.preventDefault(), e.stopPropagation(), v())
    }, [v]);
   return s.default.createElement("div", tL({
    id: t,
    className: e,
    ref: h,
    onDragOver: w,
    onDragEnter: _,
    onDrop: I,
    onDragLeave: S,
    onDragEnd: A
   }, d), r)
  });
 ti(tF), e.s([], 470992), e.s(["f", 0, tF], 574194);
 var tB = e.i(469171),
  tM = e.i(734432),
  tH = e.i(453484),
  tk = e.i(565729);

 function tq() {
  return (tq = Object.assign.bind()).apply(null, arguments)
 }
 let tz = e => {
  let t = (t, r) => {
   let {
    showFileUpload: a
   } = e2(), {
    id: n,
    className: i,
    text: o,
    children: l,
    extraProps: u,
    onClick: c,
    ...d
   } = t, p = (0, s.useRef)();
   (0, s.useLayoutEffect)(() => {
    p.current = d
   }, [d]);
   let f = (0, s.useCallback)(e => {
    a(p.current), c?.(e)
   }, [a, p, c]);
   return s.default.createElement(e, tq({
    ref: r,
    onClick: f,
    id: n,
    className: i
   }, u), l || o || "Upload")
  };
  return ti(t), (0, s.forwardRef)(t)
 };

 function tQ() {
  return (tQ = Object.assign.bind()).apply(null, arguments)
 }
 tz((0, s.forwardRef)((e, t) => s.default.createElement("button", tQ({
  ref: t
 }, e)))), e.s([], 521112), e.s(["f", 0, tz], 479871);
 let tG = tz(({
  onClick: e
 }) => (0, t.jsx)(r.f, {
  size: "lg",
  className: "text-md",
  onClick: e,
  children: "Browse files"
 }));

 function tY() {
  return (0, t.jsx)(r.f, {
   size: "lg",
   className: "text-md",
   disabled: !0,
   children: "Browse files"
  })
 }
 let t$ = {
  src: e.i(907729).default,
  width: 100,
  height: 52,
  blurWidth: 0,
  blurHeight: 0
 };
 var tK = e.i(315819);

 function tV() {
  return (0, t.jsxs)("div", {
   className: "flex flex-col items-center justify-center",
   children: [(0, t.jsx)("div", {
    className: "font-bold text-xl pointer-events-none",
    children: "Drag & Drop"
   }), (0, t.jsx)("div", {
    className: "h-14 w-28 my-4 pointer-events-none",
    children: (0, t.jsx)(tK.default, {
     src: t$,
     width: 112,
     height: 56,
     className: "h-full w-full object-fill pointer-events-none",
     alt: "Drag & Drop"
    })
   }), (0, t.jsx)("div", {
    className: "text-sm text-palette-gray-700 pointer-events-none",
    children: "AAC, MP3, M4A, WAV, WMA"
   }), (0, t.jsx)("div", {
    className: "text-sm text-palette-gray-700 pointer-events-none",
    children: "MOV, MPEG, MP4, WMV"
   }), (0, t.jsx)("div", {
    className: "text-sm text-palette-gray-400 mt-1 pointer-events-none",
    children: "or"
   })]
  })
 }

 function tZ() {
  return (0, t.jsx)("div", {
   className: "h-16 flex flex-col items-center flex-start text-lg text-palette-red-900 font-semibold",
   children: "You're attempting to import more files than your quota"
  })
 }

 function tW({
  list: e,
  isQuotaExceeded: r,
  quota: a
 }) {
  let n = e.length > 0,
   {
    data: i
   } = (0, tb.f)((0, tk.f)()),
   s = (0, tI.N)(a) && !(0, tI.I)(a) || (0, tI.Q)(a) || (0, tI.X)({
    subscription: i
   });
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)("div", {
    className: (0, tH.P)("flex flex-col items-center", n ? "justify-end" : "flex-1 justify-center border-t border-palette-gray-200 py-4"),
    children: n ? (0, t.jsx)("div", {
     className: "my-4",
     children: s ? (0, t.jsx)(tY, {}) : (0, t.jsx)(tG, {
      userData: tw.q
     })
    }) : (0, t.jsxs)("div", {
     "data-testid": "upload-drop-zone",
     className: "flex w-[306px] flex-col items-center justify-center gap-0 md:gap-2 rounded-md border border-dashed border-palette-gray-400 py-6",
     children: [(0, t.jsx)(tV, {}), s ? (0, t.jsx)(tY, {}) : (0, t.jsx)(tG, {
      userData: tw.q
     })]
    })
   }), r && (0, t.jsx)(tZ, {})]
  })
 }
 var tJ = e.i(733498),
  tX = e.i(592116),
  t0 = e.i(140828),
  t1 = e.i(965296),
  t2 = e.i(348855),
  t4 = e.i(437086);

 function t3({
  item: e,
  isMobile: a
 }) {
  let n = tl(),
   i = (0, t4.useRouter)(),
   {
    hideModal: s
   } = (0, tg.C)();
  switch (e.state) {
   case T.H.ADDED:
   case T.H.PENDING:
    return (0, t.jsx)("span", {
     children: "Waiting"
    });
   case T.H.UPLOADING:
    return (0, t.jsx)(r.f, {
     className: (0, tH.P)("p-0", a && "text-[12px] m-0 h-auto min-h-0 bg-transparent border-0 shadow-none"),
     size: "md",
     variant: "ghost",
     onClick: () => n(e.id),
     children: (0, t.jsx)("span", {
      className: "text-primary",
      children: "Cancel"
     })
    });
   case T.H.FINISHED:
    return a ? (0, t.jsx)("span", {
     className: "flex flex-col items-end",
     children: "Transcribing..."
    }) : (0, t.jsx)(r.f, {
     className: "p-0",
     size: "md",
     variant: "ghost",
     onClick: function() {
      e?.otid && (s(), i.push(`/u/${e.otid}?view=transcript`))
     },
     children: (0, t.jsxs)("span", {
      className: "text-primary flex flex-col items-start",
      children: [(0, t.jsx)("span", {
       children: "Go to"
      }), (0, t.jsx)("span", {
       children: "transcript"
      })]
     })
    });
   case T.H.CANCELLED:
   case T.H.ABORTED:
    return (0, t.jsx)("span", {
     children: "Cancelled"
    });
   case T.H.ERROR:
    return (0, t.jsx)("span", {
     children: "Error"
    })
  }
 }
 let t9 = 2 * t1.d;

 function t5({
  item: e
 }) {
  let r = (0, tX.r)("upload-file-row"),
   {
    getSpeechTranscriptionStatus: a
   } = tN(),
   [n, i] = (0, s.useState)(null),
   o = "mobile" === (0, t2.$)();
  (0, s.useEffect)(() => {
   if (!e.otid) return;
   let t = setInterval(() => {
    let r = a(e.otid);
    i(r), (r?.isTranscriptionComplete || r?.hasFailed) && clearInterval(t)
   }, t9);
   return () => clearInterval(t)
  }, [e.otid, a]);
  let l = n ? n.transcriptionProgress : e.state === T.H.UPLOADING || e.state === T.H.FINISHED ? Math.floor(e.completed) : 0,
   u = e.state === T.H.ERROR ? r("uploadFailed") : n ? n.isTranscribing ? r("transcribing", {
    percent: l
   }) : "" : r("uploading", {
    percent: l
   }),
   c = `${(e.file.size/t0.f).toFixed(2)} MB`,
   d = n ? n.hasFailed ? r("error") : n.isTranscriptionComplete ? r("done") : n.remainingMinutes > 0 ? r("minutesLeft", {
    minutes: n.remainingMinutes
   }) : r("estimating") : r("ellipsis");
  return (0, t.jsxs)("div", {
   "data-testid": "upload-file-row",
   className: "w-full h-12 flex flex-row items-center flex-start text-sm border border-palette-gray-200 font-semibold",
   children: [(0, t.jsx)("div", {
    "data-testid": "upload-file-name",
    className: "text-left flex-[8] text-palette-gray-950 truncate p-2 pl-6",
    children: e.file.name
   }), (0, t.jsx)("div", {
    "data-testid": "upload-file-size",
    className: "text-center flex-[5] text-subtle p-2",
    children: c
   }), (0, t.jsxs)("div", {
    className: "text-center flex flex-col flex-[5] justify-center text-xs p-2",
    children: [!o && (0, t.jsxs)("div", {
     "data-testid": "upload-file-row-progress-label",
     className: "flex justify-between items-center mb-1 text-subtle",
     children: [(0, t.jsx)("span", {
      children: u
     }), n && (0, t.jsx)("span", {
      className: "text-palette-gray-600 hidden md:inline",
      children: d
     })]
    }), o && (n ? (0, t.jsx)("span", {
     className: "text-palette-gray-600 text-right",
     children: d
    }) : (0, t.jsx)(t3, {
     item: e,
     isMobile: o
    })), (0, t.jsx)(tJ.f, {
     "data-testid": "upload-file-row-progress-bar",
     className: "h-1.5",
     value: l
    })]
   }), !o && (0, t.jsx)("div", {
    className: "text-right flex-[3] p-2 font-semibold",
    children: (0, t.jsx)(t3, {
     item: e,
     isMobile: o
    })
   })]
  })
 }

 function t7({
  list: e
 }) {
  let a = tO(),
   n = (0, s.useMemo)(() => e.some(e => e.state === T.H.UPLOADING || e.state === T.H.PENDING || e.state === T.H.ADDED), [e]);
  return 0 === e.length ? null : (0, t.jsx)("div", {
   className: "flex-1 overflow-y-auto",
   children: (0, t.jsxs)("div", {
    className: " flex-1 w-full scroll-bar-hide",
    children: [n && (0, t.jsx)("div", {
     className: "flex justify-end h-11 bg-palette-gray-100",
     children: (0, t.jsx)(r.f, {
      size: "md",
      className: "min-w-fit max-w-[120px] px-2",
      variant: "ghost",
      onClick: () => a(e),
      children: (0, t.jsx)("span", {
       className: "text-primary",
       children: "Cancel all"
      })
     })
    }), (0, t.jsx)("div", {
     className: "flex flex-col",
     children: e.map(e => (0, t.jsx)(t5, {
      item: e
     }, e.id))
    })]
   })
  })
 }
 var t8 = e.i(316057),
  t6 = e.i(491969),
  re = e.i(834315),
  rt = e.i(84016),
  rr = e.i(778133),
  ra = e.i(493824),
  rn = e.i(450232),
  ri = e.i(162396);

 function rs({
  disabled: e
 }) {
  let {
   languages: r,
   isLoading: a
  } = (0, ra.f)(), {
   setLanguage: n,
   isPending: i
  } = (0, rr.f)(), {
   user: o
  } = (0, rn.f)(), [l, u] = (0, s.useState)(), c = l ?? o?.language?.language ?? void 0;
  return (0, s.useEffect)(() => {
   (0, ri.r)("import")
  }, []), (0, t.jsxs)("div", {
   className: "border-t border-subtle px-6 py-4",
   children: [(0, t.jsxs)("div", {
    className: "flex items-center justify-between mb-2",
    children: [(0, t.jsx)("span", {
     className: "text-sm font-semibold",
     children: "Select transcript language"
    }), r.length > 0 && (0, t.jsxs)("div", {
     className: "flex items-center gap-1 text-subtle text-sm",
     children: [(0, t.jsxs)("span", {
      children: [r.length, " languages supported"]
     }), (0, t.jsx)(rt.f, {
      size: 16,
      className: "text-subtle"
     })]
    })]
   }), (0, t.jsx)(re.f, {
    options: r,
    value: c,
    onChange: function(e) {
     u(e), n({
      language: e
     }).then(() => (0, ri.b)(e)).catch(() => {
      u(c), (0, t8.a)((0, t.jsx)(t6.F, {
       description: "Failed to update language",
       showCloseIcon: !0
      }))
     })
    },
    onOpenChange: function(e) {
     e ? (0, ri.a)("import") : (0, ri.O)("import")
    },
    placeholder: "Select a language",
    disabled: e || a || i,
    "data-testid": "transcription-language-select",
    variant: "outlineNeutral",
    className: "w-full"
   }), (0, t.jsx)("p", {
    className: "text-subtle text-sm mt-2",
    children: "Changes will be applied to future transcripts. You can change this later."
   })]
  })
 }
 var ro = e.i(642112),
  rl = e.i(215435),
  ru = e.i(899824),
  rc = e.i(562208),
  rd = e.i(165215),
  rp = e.i(538627),
  rf = e.i(111558),
  rm = e.i(276508),
  rg = e.i(808211),
  rh = e.i(953470);

 function rb({
  quota: e,
  sessionImportCount: a = 0
 }) {
  let n = (0, tX.r)("upload-quota-info"),
   {
    getOneClickCheckoutConfig: i,
    tryOpenPaywallDialog: o
   } = (0, rf.w)(),
   {
    data: l
   } = (0, tb.f)((0, tk.f)()),
   {
    adminStatus: u
   } = (0, rp.f)(),
   c = (0, tB.f)("trial_immediate_upgrade"),
   {
    confirmAndConvertTrial: d
   } = (0, rd.f)(),
   p = l?.plan_type === rm.Y.FREE,
   f = u?.isAdmin === !0,
   m = (0, rg.h)(l) && c,
   g = (0, s.useCallback)(() => {
    (0, ru.z)((0, rl.VY)({
     Name: "trialUploadQuotaCTA",
     UIInteractionType: rl.iJ.primaryActivate
    })), d({
     checkoutEntryPoint: rl.dt.paywall,
     entryPointName: "trialUploadQuotaCTA"
    })
   }, [d]);
  if (!(0, tI.N)(e) && !m) return null;
  if (m) {
   let e = (l?.import_usage ?? 0) + a,
    i = Math.max(0, tI.c - e);
   return (0, t.jsxs)("div", {
    "data-testid": "upload-quota-info",
    className: "h-20 flex flex-col md:flex-row items-center justify-center border-t border-palette-gray-200 gap-0 md:gap-6 mt-auto pt-2",
    children: [(0, t.jsx)("div", {
     className: "text-md text-subtle p-2",
     children: n("trialImportsLeft", {
      remaining: i,
      limit: tI.c
     })
    }), f && (0, t.jsx)(r.f, {
     size: "lg",
     className: "text-md text-primary font-semibold",
     variant: "outlinePrimary",
     onClick: g,
     children: n("upgradeForUnlimited")
    })]
   })
  }
  let h = i("team", !0);
  return (0, t.jsxs)("div", {
   "data-testid": "upload-quota-info",
   className: "h-20 flex flex-col md:flex-row items-center justify-center border-t border-palette-gray-200 gap-0 md:gap-6 mt-auto pt-2",
   children: [(0, t.jsx)("div", {
    className: "text-md text-subtle p-2",
    children: (0, tI.$)(e)
   }), (0, t.jsx)(r.f, {
    size: "lg",
    className: "text-md text-primary font-semibold",
    variant: "outlinePrimary",
    onClick: function() {
     if ((0, tw.P)(e), o({
       config: h,
       premiumFeature: p ? rl.wM.lifetimeImport : rl.wM.monthlyImport,
       checkoutEntryPoint: rl.dt.paywall
      })) return;
     let t = (0, ro.z)();
     (0, rh.L)(e => {
      let r = new URL(rc.H.PURCHASE_TEAM_PLAN, e.location.origin);
      r.searchParams.set("utm_content", t), e.open(r.toString(), "_blank")
     })
    },
    children: "cc-trials" === h.dialogType ? "Try Business for free" : h.showReactivateText ? "Reactivate Business for unlimited imports" : "Upgrade to Business for unlimited imports"
   })]
  })
 }
 e.s(["f", 0, rb], 633190);
 var ry = e.i(376217),
  rv = e.i(580463),
  rx = e.i(917937),
  rE = e.i(417332);

 function r_() {
  let e = (0, s.useRef)(new Map),
   t = (0, s.useCallback)((t, r) => {
    r.totalItems > 0 && r.completedCount === r.totalItems && ((0, tw.g)(r.successCount, r.failureCount), e.current.delete(t))
   }, []),
   r = (0, s.useCallback)((t, r) => {
    e.current.set(t, {
     totalItems: r,
     completedCount: 0,
     successCount: 0,
     failureCount: 0
    })
   }, []),
   a = (0, s.useCallback)(e => {
    let t = new Map;
    e.forEach(e => {
     if (e.batchId) {
      let r = t.get(e.batchId) || [];
      r.push(e), t.set(e.batchId, r)
     }
    }), t.forEach((e, t) => {
     r(t, e.length)
    })
   }, [r]);
  return {
   initializeBatch: r,
   initializeBatchesFromItems: a,
   markItemSuccess: (0, s.useCallback)(r => {
    let a = e.current.get(r);
    if (!a) return;
    let n = {
     ...a,
     successCount: a.successCount + 1,
     completedCount: a.completedCount + 1
    };
    e.current.set(r, n), t(r, n)
   }, [t]),
   markItemFailure: (0, s.useCallback)(r => {
    let a = e.current.get(r);
    if (!a) return;
    let n = {
     ...a,
     failureCount: a.failureCount + 1,
     completedCount: a.completedCount + 1
    };
    e.current.set(r, n), t(r, n)
   }, [t])
  }
 }

 function rw(e) {
  return e.dataTransfer && (e.dataTransfer.dropEffect = "copy"), !0
 }

 function rI({
  quota: e,
  setImportQuota: r,
  updateUploadItems: a,
  setAbortFunction: n,
  contextData: i
 }) {
  let o = (0, tB.f)("adhoc_recording_banners"),
   l = (0, tB.g)("external_asr_modal", "treatment"),
   u = (0, tB.g)("manual_language_reprocessing_banner", "enabled"),
   {
    hideModal: c
   } = (0, tg.i)("upload-file-modal"),
   {
    openSalesAssistedLimitReachedOverlay: d
   } = (0, tM.f)(),
   {
    statusMap: p
   } = (0, tS.f)(),
   {
    list: f,
    isQuotaExceeded: m,
    sessionImportCount: g
   } = function(e, t, r) {
    let a = (0, tX.r)("import-errors"),
     [n, i] = (0, s.useState)({}),
     [o, l] = (0, s.useState)(!1),
     u = (0, s.useRef)(0),
     c = (0, s.useRef)(new Set),
     d = (0, s.useRef)(0),
     [p, f] = (0, s.useState)(0),
     {
      processUploadedItem: m
     } = tR(),
     {
      initializeSpeech: g
     } = tN(),
     {
      data: h
     } = (0, tb.f)((0, ty.f)()),
     {
      data: b
     } = (0, tb.f)((0, tk.f)()),
     {
      refetch: y
     } = tA(),
     v = tO(),
     x = tl(),
     E = (0, ry.d)(),
     {
      initializeBatchesFromItems: _,
      markItemSuccess: w,
      markItemFailure: I
     } = r_(),
     S = h?.allowed_import_formats,
     A = h?.max_recording_duration;
    e5(async ({
     items: t
    }, r) => {
     (0, tw.E)(r?.userData, t.length);
     let n = await (0, tI.b)(t, x, a, S, A),
      s = u.current,
      o = u.current + d.current;
     if ((0, tI.A)(e, n.length, s) || (0, tI.E)({
       subscription: b,
       itemCount: n.length,
       currentStagingCount: o
      })) {
      l(!0), v(t);
      return
     }
     n.forEach(e => {
      c.current.add(e.id), u.current += 1
     }), l(!1), _(n), i(e => {
      let t = {
       ...e
      };
      return n.forEach(e => {
       (0, tw.t)(e), t[e.id] = e
      }), t
     }), (0, tw.h)(n)
    });
    let C = (0, s.useCallback)(e => {
     i(t => t[e.id] ? {
      ...t,
      [e.id]: e
     } : t)
    }, [i]);
    return e7(e => {
     (0, tw.L)(e), i(t => t[e.id] ? {
      ...t,
      [e.id]: e
     } : t)
    }), e6(e => {
     c.current.has(e.id) && (u.current -= 1, c.current.delete(e.id)), C(e)
    }), tt(e => {
     c.current.has(e.id) && (u.current -= 1, c.current.delete(e.id)), (0, tw.b)(e, rl.Bj.Cancel), e.batchId && I(e.batchId), i(t => t[e.id] ? {
      ...t,
      [e.id]: e
     } : t)
    }), te(e => {
     c.current.has(e.id) && (u.current -= 1, c.current.delete(e.id)), (0, tw.b)(e, rl.Bj.importS3Fail), (0, tw.I)(e), e.batchId && I(e.batchId), i(t => t[e.id] ? {
      ...t,
      [e.id]: e
     } : t)
    }), tr(C), e8(async n => {
     let s;
     c.current.has(n.id) && (u.current -= 1, c.current.delete(n.id), d.current += 1, f(d.current));
     let o = n.id,
      l = null;
     try {
      l = await m(n, r)
     } catch (e) {
      s = e
     }
     if (l) {
      let {
       otid: e
      } = l;
      i(t => t[o] ? {
       ...t,
       [o]: {
        ...n,
        otid: e
       }
      } : t), g(e, n.file.name), E.invalidateQueries({
       queryKey: rx.K
      }), E.invalidateQueries({
       queryKey: rx.L
      }), r?.type === "group" && r.id && (E.invalidateQueries({
       queryKey: [...rv.c, r.id]
      }), E.invalidateQueries({
       queryKey: ["channelMessages", r.id]
      })), (0, tw._)(n)
     } else {
      i(e => e[o] ? {
       ...e,
       [o]: {
        ...n,
        state: T.H.ERROR
       }
      } : e);
      let e = (0, tI.w)(s, a);
      e && (0, rE.f)(e), n.batchId && I(n.batchId)
     }
     try {
      let {
       data: e,
       error: r
      } = await y(), a = (0, tI.F)(e, r);
      t(a)
     } catch (r) {
      (0, rE.f)("Unable to verify upload quota. Please refresh and try again."), t({
       ...e,
       outOfMinutes: !0
      })
     }
     l && n.batchId && w(n.batchId)
    }), {
     list: Object.values(n),
     isQuotaExceeded: o,
     sessionImportCount: p + u.current
    }
   }(e, r, i);
  (0, tT.p)(f.some(e => e.state === T.H.UPLOADING || e.state === T.H.PENDING || e.state === T.H.ADDED));
  let h = tO();
  tC(r);
  let b = (0, tI.Y)(f, p);
  return (0, s.useEffect)(() => {
   a(f)
  }, [f, a]), (0, s.useEffect)(() => {
   n(h)
  }, [h, n]), (0, s.useEffect)(() => {
   l && e.externalASRError && (c(), d({
    overrideRemainingMinutes: 0
   }))
  }, [e.externalASRError, l, c, d]), (0, t.jsx)(tF, {
   className: "h-full w-full",
   shouldHandleDrag: rw,
   userData: tw.r,
   children: (0, t.jsxs)("div", {
    className: "flex h-full w-full flex-col",
    children: [(0, t.jsx)("div", {
     className: "h-0 md:h-2"
    }), o && f.length > 0 && (0, t.jsx)("div", {
     className: "px-4 pb-3",
     children: (0, t.jsx)(tP.f, {
      color: "brand",
      "data-testid": "upload-guidance-banner",
      children: (0, t.jsx)(tP.f.Content, {
       description: "Keep the laptop and browser running during the upload."
      })
     })
    }), (0, t.jsx)(t7, {
     list: f
    }), (0, t.jsx)(tW, {
     list: f,
     isQuotaExceeded: m,
     quota: e
    }), u && (0, t.jsx)(rs, {
     disabled: b
    }), (0, t.jsx)(rb, {
     quota: e,
     sessionImportCount: g
    })]
   })
  })
 }

 function rS({
  updateUploadItems: e,
  setAbortFunction: r,
  contextData: a
 }) {
  let {
   refetch: n
  } = tA(), [i, o] = (0, s.useState)(null), {
   data: l
  } = (0, tb.f)((0, ty.f)()), u = (0, tI.q)(l?.allowed_import_formats);
  return (0, s.useEffect)(() => {
   (async () => {
    let {
     data: e,
     error: t
    } = await n(), r = (0, tI.F)(e, t);
    o(r), (0, tw.i)(r)
   })(), (0, tw.s)(a.screen)
  }, []), (0, t.jsx)(tf, {
   multiple: !0,
   maxConcurrent: 1,
   concurrent: !1,
   accept: u,
   children: i ? (0, t.jsx)(rI, {
    quota: i,
    setImportQuota: o,
    updateUploadItems: e,
    setAbortFunction: r,
    contextData: a
   }) : (0, t.jsx)("div", {
    className: "flex justify-center items-center h-full",
    children: (0, t.jsx)(th.f, {
     "data-testid": "upload-files-loader"
    })
   })
  })
 }

 function rA({
  onConfirmClose: e,
  setShowCloseConfirmDailog: a
 }) {
  return (0, t.jsxs)(n.f, {
   "data-testid": "upload-close-confirmation-dialog",
   className: "w-[350px] md:w-[560px] text-center text-lg",
   onOpenChange: () => a(!1),
   title: "Your file is still uploading",
   children: [(0, t.jsxs)("div", {
    className: "flex flex-col items-center justify-center px-14 border-b border-t border-palette-gray-200",
    children: [(0, t.jsx)("div", {
     className: "pt-3 pb-2 text-lg font-semibold",
     children: "Are you sure you want to close this screen?"
    }), (0, t.jsx)("div", {
     className: "pb-5 text-subtle",
     children: "Closing this screen will lose all uploading progress that has not completed."
    })]
   }), (0, t.jsxs)("div", {
    className: "flex items-center justify-center gap-6 py-5 px-4 font-semibold",
    children: [(0, t.jsx)(r.f, {
     className: "w-28 rounded-sm",
     onClick: () => {
      a(!1)
     },
     size: "lg",
     variant: "outlineNeutral",
     children: "No"
    }), (0, t.jsx)(r.f, {
     className: "w-28 rounded-sm",
     onClick: () => {
      a(!1), e()
     },
     size: "lg",
     variant: "primary",
     children: "Yes, close"
    })]
   })]
  })
 }

 function rC() {
  let [e, o] = (0, s.useState)(!1), l = (0, s.useRef)([]), u = (0, s.useRef)(null), {
   isActive: c,
   hideModal: d,
   modalData: p
  } = (0, tg.i)("upload-file-modal");

  function f() {
   let e = l.current;
   e?.some(e => e.state === T.H.UPLOADING || e.state === T.H.PENDING || e.state === T.H.ADDED) ? o(!0) : ((0, tI.e)(), d())
  }
  return (0, t.jsx)(n.f, {
   "data-testid": "upload-files-modal",
   className: "h-[100vh] md:h-[70vh] text-center rounded-lg duration-0",
   isOpen: c,
   onOpenChange: f,
   title: "Transcribe audio and video",
   size: "lg",
   action: (0, t.jsx)(r.f, {
    className: "top-1 right-0 md:top-6 md:right-6 absolute font-semibold",
    variant: "ghost",
    onClick: f,
    size: "lg",
    children: (0, t.jsx)(i.f, {})
   }),
   children: (0, t.jsxs)(a.d, {
    className: "px-0 pt-0 pb-3",
    children: [(0, t.jsx)(tm.SectionalErrorBoundary, {
     loggerName: "import",
     children: (0, t.jsx)(rS, {
      updateUploadItems: e => {
       l.current = e
      },
      setAbortFunction: e => {
       u.current = e
      },
      contextData: p
     })
    }), e && (0, t.jsx)(rA, {
     onConfirmClose: function() {
      o(!1), u.current && u.current(l.current), (0, tI.e)(), d()
     },
     setShowCloseConfirmDailog: o
    })]
   })
  })
 }
 e.s(["f", 0, r_], 198605), e.s(["f", 0, rC], 431294);
 var rN = e.i(557525),
  rR = e.i(197384),
  rO = e.i(327617),
  rP = e.i(23646),
  rT = e.i(756139),
  rj = e.i(706816),
  rD = e.i(354736),
  rL = e.i(304123),
  rU = e.i(824504),
  rF = e.i(124447),
  rB = e.i(931826),
  rM = e.i(239896);

 function rH() {
  let e = (0, ry.d)(),
   t = (0, tX.r)("global-header.import_button"),
   r = (0, tb.f)((0, tk.f)()),
   a = (0, tb.f)((0, rM.f)()),
   {
    mutateAsync: n,
    isPending: i
   } = (0, tv.f)({
    mutationFn: async () => {
     let [t, r] = await Promise.all([e.ensureQueryData((0, tk.f)()), e.ensureQueryData((0, rM.f)())]);
     return {
      subscription: t,
      featureLimits: r
     }
    }
   });
  async function s() {
   try {
    return await n()
   } catch {
    (0, rE.f)(t("prerequisites_error"));
    return
   }
  }
  return {
   isLoading: r.isLoading || a.isLoading || i,
   getPrerequisites: s
  }
 }
 e.s(["f", 0, rH], 939587);
 var rk = e.i(665053),
  rq = e.i(743354),
  rz = e.i(609311),
  rQ = e.i(381401),
  rG = e.i(165123),
  rY = e.i(337602),
  r$ = e.i(770926),
  rK = e.i(410086),
  rV = e.i(847740);
 let rZ = null;

 function rW() {
  let e = (0, tX.r)("global-header.import_button"),
   t = (0, rY.useConfig)("DROPBOX_CLIENT_ID"),
   r = (0, t4.usePathname)(),
   {
    updateStatusWithOtid: a
   } = (0, tS.f)(),
   {
    hasSyncedAccounts: n
   } = (0, r$.f)({
    service: rV.Y.DROPBOX
   }),
   {
    data: i
   } = (0, rK.f)(),
   o = i?.allow_dropbox_sync ?? !1,
   l = i?.allowed_import_formats,
   {
    mutate: u,
    isPending: c
   } = (0, tv.f)({
    mutationFn: async ({
     url: e,
     fileName: t
    }) => {
     let n = (0, tI.a)(r),
      i = {
       url: e
      };
     "folder" === n.type && (i.folder_id = n.id), "group" === n.type && (i.group_id = n.id);
     let s = await (0, tE.zg)({
      body: i
     });
     if (s.error || !s.data) throw Error("Failed to import from Dropbox");
     return a(s.data.otid, t), s.data
    },
    onError: () => (0, rE.f)(e("dropbox_error"))
   });
  return {
   canUseDropboxImport: n && o,
   openDropboxChooser: (0, s.useCallback)(async () => {
    if (!t) throw Error("Dropbox client ID is not configured");
    if (await
     function(e) {
      if (rZ) return rZ;
      let t = "https://www.dropbox.com/static/api/2/dropins.js";
      return rZ = new Promise((r, a) => {
       if (document.querySelector(`script[src="${t}"]`) && window.Dropbox) return void r();
       let n = document.createElement("script");
       n.type = "text/javascript", n.id = "dropboxjs", n.setAttribute("data-app-key", e), n.onload = () => r(), n.onerror = () => {
        rZ = null, a(Error("Failed to load Dropbox SDK"))
       }, n.src = t, document.head.appendChild(n)
      })
     }(t), !window.Dropbox?.isBrowserSupported()) throw Error("Importing from Dropbox is not supported in this browser");
    window.Dropbox.choose({
     multiselect: !1,
     linkType: "direct",
     folderselect: !1,
     extensions: l?.map(e => `.${e}`),
     success: e => {
      u({
       url: e[0].link,
       fileName: e[0].name
      })
     }
    })
   }, [l, u, t]),
   isPending: c
  }
 }
 e.s(["f", 0, rW], 270997);
 let rJ = "upload-file-modal";
 async function rX({
  pathname: r,
  subscription: a,
  featureLimits: n,
  showModal: i,
  openLimitReachedOverlay: s,
  immediateUpgradeExperimentEnabled: o = !1
 }) {
  if ((a?.seconds_left ?? 0) <= 0) return void s();
  let l = n?.feature_limit_notifications?.some(e => "monthly_import" === e.type && e.usage >= e.limit),
   u = o && (0, tI.X)({
    subscription: a
   }),
   c = l && a?.plan_type === rm.Y.FREE || u,
   d = (0, tI.a)(r),
   p = (0, tI.P)(d, r);
  c ? function({
   screen: r
  }) {
   (0, rG.G)(async ({
    done: a
   }) => {
    let {
     ImportPaywallDialog: n
    } = await e.A(997083);
    return (0, t.jsx)(rF.m, {
     fallback: null,
     onError: e => {
      (0, rz.f)({
       loggerName: "import",
       eventName: "ImportPaywallDialogError",
       section: "ImportPaywallDialog"
      })(e), a()
     },
     children: (0, t.jsx)(n, {
      done: a,
      screen: r
     })
    })
   })
  }({
   screen: p
  }) : ("group" !== d.type || await (0, rQ.f)({
   title: "Import to channel?",
   message: "This will make the file visible to all channel members",
   confirmText: "OK",
   cancelText: "Cancel",
   isDismissible: !0
  })) && i(rJ, {
   ...d,
   screen: p
  })
 }
 e.s(["j", 0, function(e) {
  let {
   tooltipPosition: a = "bottom",
   compactButton: n = !1
  } = e, {
   isDesktop: i
  } = (0, rj.z)(), o = (0, rL.I)(i), {
   buttonSurfaceClass: l,
   chipSizeClass: u
  } = (0, rD.f)({
   softNeutralVariant: !0
  }), {
   showModal: c
  } = (0, tg.i)(rJ), {
   openLimitReachedOverlay: d
  } = (0, tM.f)(), {
   execWithAppBlockPromo: p
  } = (0, rB.f)(), f = (0, s.useRef)(null), m = (0, t4.usePathname)(), {
   updateTutorial: g
  } = (0, rq.f)(), h = (0, rU.y)(rk.A), b = (0, rU.F)(rk.A), {
   workspace: y
  } = (0, rp.f)(), v = (0, tX.r)("global-header.import_button"), x = (0, tB.f)("trial_immediate_upgrade"), {
   getPrerequisites: E,
   isLoading: _
  } = rH(), w = y?.settings?.disable_manual_import === !0, {
   canUseDropboxImport: I,
   openDropboxChooser: S
  } = rW(), A = I && !w, C = async () => {
   if (w) return;
   let e = await E();
   e && (await p(), await rX({
    pathname: m,
    ...e,
    showModal: () => S().catch(() => (0, rE.f)(v("dropbox_error"))),
    openLimitReachedOverlay: d,
    immediateUpgradeExperimentEnabled: x
   }))
  }, N = async () => {
   if (w) return;
   let e = await E();
   e && (h?.key === "import" && (g("import", {
    completed: !0,
    canPrompt: !1
   }), b(null)), await p(), await rX({
    pathname: m,
    ...e,
    showModal: c,
    openLimitReachedOverlay: d,
    immediateUpgradeExperimentEnabled: x
   }))
  }, R = (0, t.jsx)(r.f, {
   ref: f,
   variant: "softNeutral",
   className: (0, tH.P)("[-webkit-app-region:no-drag]", n ? "aspect-square p-0" : "px-2", i ? l : "rounded-lg", o && (n ? u : (0, tH.P)(rT.j, rT.L))),
   onClick: A ? void 0 : N,
   "data-testid": "upload-button",
   "data-tutorial": "import-recording-button",
   iconStart: !n && (0, t.jsx)(rP.f, {
    size: 24
   }),
   disabled: _ || w,
   children: n ? (0, t.jsx)(rP.f, {
    size: 24,
    className: "shrink-0"
   }) : (0, t.jsx)("span", {
    className: "text-sm font-semibold",
    children: v("label")
   })
  });
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(rR.f, {
    caption: w ? v("manual_import_disabled_tooltip") : v("label"),
    side: a,
    disabled: !w && !n,
    children: (0, t.jsx)("div", {
     className: (0, tH.P)(o ? n ? u : rT.j : "h-8", n && !o && "w-8", !n && "w-fit"),
     children: A ? (0, t.jsxs)(rN.G, {
      children: [(0, t.jsx)(rN.X, {
       asChild: !0,
       children: R
      }), (0, t.jsxs)(rN.L, {
       align: "end",
       className: "z-50 w-52",
       children: [(0, t.jsx)(rN.r, {
        appendStart: (0, t.jsx)(rO.f, {
         size: 20
        }),
        onClick: N,
        "data-testid": "import-source-browse",
        className: "cursor-pointer",
        children: v("source_browse")
       }), (0, t.jsx)(rN.r, {
        appendStart: (0, t.jsx)(rO.f, {
         size: 20
        }),
        onClick: C,
        "data-testid": "import-source-dropbox",
        className: "cursor-pointer",
        children: v("source_dropbox")
       })]
      })]
     }) : R
    })
   }), (0, t.jsx)(rF.m, {
    fallback: null,
    onError: (0, rz.f)({
     loggerName: "import",
     eventName: "UploadFilesModalError",
     section: "UploadFilesModal"
    }),
    children: (0, t.jsx)(rC, {})
   })]
  })
 }, "r", 0, rX], 117863), e.s(["f", 0, "upload-file-modal"], 970738)
}, 52981, e => {
 "use strict";
 e.s(["q", () => l, "r", () => u, "s", () => d, "D", () => g, "g", () => x, "b", () => m, "t", () => f, "U", () => _, "L", () => h, "I", () => b, "l", () => y, "E", () => c, "h", () => p, "_", () => v, "i", () => E, "P", () => w]);
 var t = e.i(408491),
  r = e.i(215435),
  a = e.i(899824),
  n = e.i(654813);
 let i = (0, t.$)("s3-imports"),
  s = "browse",
  o = "drag-drop",
  l = {
   importSource: s
  },
  u = {
   importSource: o
  };

 function c(e, t) {
  "object" == typeof e && null !== e && ("importSource" in e && e.importSource === s && (0, a.z)((0, r.Mh)({
   ImportsCount: t
  })), "importSource" in e && e.importSource === o && (0, a.z)((0, r.lF)({
   ImportsCount: t
  })))
 }

 function d(e) {
  (0, a.z)((0, r.Ep)({
   Screen: e
  }))
 }

 function p(e) {
  (0, a.z)((0, r.y7)({
   Data: e.map(e => e.file.name).join(";")
  }))
 }

 function f(e) {
  (0, a.z)((0, r.UP)({
   Data: e.file.name
  }))
 }

 function m(e, t) {
  (0, a.z)((0, r.KZ)({
   ErrorType: t,
   Data: e.file.name
  }))
 }

 function g(e, t) {
  (0, a.z)((0, r.Zr)({
   Data: e.file.name,
   Duration: t
  }))
 }

 function h(e) {
  (0, a.z)((0, r.hk)({
   Data: e.file.name
  }))
 }

 function b(e) {
  let t = e.uploadResponse?.data ?? e.uploadResponse?.response,
   n = "string" == typeof t ? t : void 0;
  i.error({
   eventName: "S3Upload_Error",
   error: n || "S3 upload failed",
   attributes: {
    Status: e.uploadStatus
   }
  }), (0, a.z)((0, r.hl)({
   Data: e.file.name,
   Status: String(e.uploadStatus),
   Response: function(e) {
    if (!e || "u" < typeof DOMParser) return;
    let t = new DOMParser().parseFromString(e, "text/xml"),
     r = t.getElementsByTagName("Code")[0]?.textContent,
     a = t.getElementsByTagName("RequestId")[0]?.textContent;
    return r ? [r, a].filter(Boolean).join(";") : void 0
   }(n)
  }))
 }

 function y(e, t) {
  (0, a.z)((0, r.Od)({
   Data: e.file.name,
   Key: t || void 0
  }))
 }

 function v(e) {
  (0, a.z)((0, r.Mt)({
   Data: e.file.name
  }))
 }

 function x(e, t) {
  (0, a.z)((0, r.ou)({
   UploadSuccessCount: e,
   UploadFailCount: t
  }))
 }

 function E(e) {
  let t = e.importQuota ?? e.monthlyImportQuota ?? void 0;
  void 0 !== t && (0, a.z)((0, r.vd)({
   ImportsCount: t
  }))
 }

 function _() {
  (0, a.z)((0, r.jV)())
 }

 function w(e) {
  let t = (0, n.t)(e) ? r.wM.lifetimeImport : r.wM.monthlyImport,
   i = (0, n.I)(e) ? r.kZ.limitApproaching : r.kZ.limitReached;
  (0, a.z)((0, r.Mu)({
   UpgradePlanType: r.c.team,
   PremiumFeature: t,
   LimitStatus: i,
   UpgradeTrigger: r.wR.featureInteraction
  }))
 }
}, 654813, e => {
 "use strict";
 e.s(["c", () => l, "q", () => m, "O", () => d, "F", () => p, "D", () => h, "w", () => f, "P", () => R, "a", () => u, "X", () => C, "N", () => w, "I", () => x, "$", () => S, "e", () => A, "t", () => E, "Q", () => _, "Y", () => g, "J", () => c, "b", () => v, "E", () => N, "A", () => I]);
 var t = e.i(215435);
 e.i(77975);
 var r = e.i(269932),
  a = e.i(111241),
  n = e.i(650227),
  i = e.i(808211),
  s = e.i(417332),
  o = e.i(52981);
 let l = 20;

 function u(e) {
  let t = e.split("/"),
   r = t[1],
   a = t[2];
  return "group" === r && a ? {
   type: "group",
   id: a
  } : "folder" === r && a ? {
   type: "folder",
   id: a
  } : {
   type: "home"
  }
 }

 function c(e) {
  let t = e.uploadResponse?.data ?? e.uploadResponse?.response;
  if ("u" < typeof DOMParser) return {
   bucket: null,
   key: null
  };
  try {
   let e = new DOMParser().parseFromString(t, "text/xml"),
    r = e.getElementsByTagName("Bucket")[0],
    a = e.getElementsByTagName("Key")[0],
    n = r?.textContent || null,
    i = a?.textContent || null;
   return {
    bucket: n,
    key: i
   }
  } catch (e) {
   return {
    bucket: null,
    key: null
   }
  }
 }

 function d(e) {
  if (!e || !e) return null;
  let t = e.form_action;
  if (!t) return null;
  let {
   form_action: r,
   ...a
  } = e;
  return {
   url: t,
   fields: a
  }
 }

 function p(e, t) {
  if (t && "code" in t) {
   let r = t.code;
   if (44 === r) return {
    importQuota: 0,
    importMax: 3,
    monthlyImportQuota: null,
    monthlyImportMax: null,
    outOfMinutes: !1
   };
   if (63 === r) {
    let {
     monthly_import_max: e
    } = t;
    return {
     importQuota: null,
     importMax: null,
     monthlyImportQuota: 0,
     monthlyImportMax: e ?? 10,
     outOfMinutes: !1
    }
   }
   if (26 === r) return (0, s.f)("You have used all of your minutes"), {
    importQuota: null,
    importMax: null,
    monthlyImportQuota: null,
    monthlyImportMax: null,
    outOfMinutes: !0
   };
   if (93 === r) return {
    importQuota: e?.import_quota ?? null,
    importMax: e?.import_max ?? null,
    monthlyImportQuota: e?.monthly_import_quota ?? null,
    monthlyImportMax: e?.monthly_import_max ?? null,
    outOfMinutes: !1,
    externalASRError: !0
   }
  }
  return {
   importQuota: e?.import_quota ?? null,
   importMax: e?.import_max ?? null,
   monthlyImportQuota: e?.monthly_import_quota ?? null,
   monthlyImportMax: e?.monthly_import_max ?? null,
   outOfMinutes: !1
  }
 }

 function f(e, t) {
  if ("object" != typeof e || null === e || !("code" in e)) return t("generic");
  switch (e.code) {
   case a.M:
    return t("message" in e && "file name too long" === e.message ? "fileNameTooLong" : "generic");
   case a.N:
   case a.h:
    return t("noImportsLeft");
   case a.L:
    return null;
   case a.x:
    return t("uploadBusy");
   default:
    return t("generic")
  }
 }

 function m(e) {
  return e && 0 !== e.length ? e.map(e => `.${e}`).join(",") : "audio/*,video/*"
 }

 function g(e, t) {
  return e.some(e => {
   switch (e.state) {
    case r.H.ADDED:
    case r.H.PENDING:
    case r.H.UPLOADING:
     return !0;
    case r.H.FINISHED:
     var a = e,
      n = t;
     if (!a.otid) return !1;
     let i = n.get(a.otid)?.status;
     return !i || "finished" !== i.asr && "failed" !== i.audio_process;
    default:
     return !1
   }
  })
 }

 function h(e) {
  let t = e.lastIndexOf(".");
  return t > 0 ? e.slice(t + 1) : ""
 }
 async function b(e, r) {
  let a = e.file;
  if (a instanceof File && r) try {
   let n = await new Promise((e, t) => {
    if ("u" < typeof URL || "u" < typeof document || "function" != typeof URL.createObjectURL) return void t(Error("Media duration is only available in the browser"));
    let r = URL.createObjectURL(a),
     n = document.createElement("audio"),
     i = !1,
     s = !1,
     o = () => {
      i || (i = !0, URL.revokeObjectURL(r), n.remove())
     };
    n.preload = "metadata", n.src = r, n.onloadedmetadata = () => {
     s || (s = !0, o(), e(n.duration))
    }, n.onerror = () => {
     s || (s = !0, o(), t(Error("Failed to load media metadata")))
    }
   });
   if (n > r) return (0, s.f)(`The duration of the recording you attempted to import has exceeded the maximum limit of ${Math.round(r/3600)} hours. Please try again with a shorter recording.`), (0, o.b)(e, t.Bj.durationLimit), !1;
   return (0, o.D)(e, n), !0
  } catch (e) {
   return !0
  }
 }
 async function y(e, r, a, n) {
  var i;
  let l = e.file;
  return l.name.length > 200 ? ((0, s.f)(r("fileNameOverLimit", {
   max: 200
  })), null) : (i = h(l.name), i && (!a || 0 === a.length || a.some(e => e.toLowerCase() === i.toLowerCase()))) ? await b(e, n) ? e : null : ((0, s.f)("That file type isn't supported. Select an AAC, MP3, M4A, WMA, MOV, MPEG, MP4, or WMV file and upload it again."), (0, o.b)(e, t.Bj.InvalidFileExtension), null)
 }
 async function v(e, t, r, a, n) {
  let i = e.map(e => y(e, r, a, n)),
   s = await Promise.all(i),
   o = [];
  return s.forEach((r, a) => {
   null === r ? t(e[a].id) : o.push(r)
  }), o
 }

 function x(e) {
  return !!e.importQuota || !!e.monthlyImportQuota
 }

 function E(e) {
  return null !== e.importMax
 }

 function _(e) {
  return !!e.outOfMinutes
 }

 function w(e) {
  return E(e) || null !== e.monthlyImportMax
 }

 function I(e, t, r = 0) {
  return !!w(e) && (!!_(e) || null !== e.importQuota && !!(t > e.importQuota - r) || null !== e.monthlyImportQuota && !!(t > e.monthlyImportQuota - r))
 }

 function S(e) {
  return E(e) ? `${e.importQuota} of ${e.importMax} imports left` : `${e.monthlyImportQuota} of ${e.monthlyImportMax} imports left`
 }

 function A() {
  (0, n.f)().invalidateQueries({
   queryKey: ["subscription"]
  })
 }

 function C({
  subscription: e
 }) {
  return (0, i.h)(e) && (e?.import_usage ?? 0) >= l
 }

 function N({
  subscription: e,
  itemCount: t,
  currentStagingCount: r = 0
 }) {
  return !!(0, i.h)(e) && t > l - (e?.import_usage ?? 0) - r
 }

 function R(e, r) {
  if ("setting" === r.split("/")[1]) return t.Uc.planPage;
  if ("group" === e.type) {
   var a;
   let r, i;
   return (a = e.id, r = (0, n.f)().getQueryData(["channels"]), (i = r?.groups?.find(e => String(e.id) === a)) && i.is_dm_visible && 2 === i.member_count) ? t.Uc.dm : t.Uc.channel
  }
  return "folder" === e.type ? t.Uc.folders : t.Uc.homeFeed
 }
}, 239896, e => {
 "use strict";
 var t = e.i(472293);
 let r = ["feature_limit_notifications"];
 e.s(["f", 0, function(e = {}) {
  return {
   ...e,
   queryKey: r,
   queryFn: async () => (await (0, t.sM)({
    throwOnError: !0
   })).data
  }
 }])
}, 507695, 295609, 227839, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(341331),
  a = e.i(475999),
  n = e.i(674609),
  i = e.i(45994),
  s = e.i(208283),
  o = e.i(348629),
  l = e.i(146524);
 let u = "CLOSE";

 function c(e, t, r = {}) {
  let [a, n] = (0, l.useState)(e.initialStep), [i, s] = (0, l.useState)(t), [o, d] = (0, l.useState)(!1), [p, f] = (0, l.useState)([]), m = e.steps[a], g = (0, l.useCallback)(e => {
   s(t => ({
    ...t,
    ...e
   }))
  }, []), h = (0, l.useCallback)(() => {
   n(e.initialStep), s(t), d(!1), f([])
  }, [e.initialStep, t]), b = (0, l.useCallback)(() => {
   let e = p[p.length - 1];
   void 0 !== e && (f(e => e.slice(0, -1)), n(e))
  }, [p]), y = (0, l.useMemo)(() => {
   if (!m) return {};
   let t = {};
   return Object.entries(m.actions).forEach(([s, o]) => {
    t[s] = async () => {
     let t = await o(i, {
      updateContext: g,
      services: r
     });
     t === u ? d(!0) : null !== t && e.steps[t] && (f(e => [...e, a]), n(t))
    }
   }), t
  }, [m, i, g, e.steps, r, a]);
  return {
   state: {
    currentStepId: a,
    context: i,
    shouldClose: o,
    canGoBack: p.length > 0
   },
   actions: {
    updateContext: g,
    reset: h,
    currentActions: y,
    goBack: b
   }
  }
 }

 function d({
  title: e,
  canGoBack: a,
  onBack: n,
  onClose: l
 }) {
  return (0, t.jsxs)("div", {
   className: "flex items-center gap-2 px-[var(--dialog-padding-x)] pt-6 pb-3",
   children: [a && (0, t.jsx)(r.f, {
    variant: "ghost",
    size: "md",
    onClick: n,
    iconStart: (0, t.jsx)(s.f, {}),
    "data-testid": "flow-dialog-back-button",
    children: "Back"
   }), e && (0, t.jsx)("span", {
    className: "flex-1 py-1 min-w-0 truncate font-semibold text-xl",
    children: e
   }), !e && (0, t.jsx)("div", {
    className: "flex-1"
   }), (0, t.jsx)(i.f, {
    variant: "ghost",
    onClick: l,
    "data-testid": "flow-dialog-close-button",
    children: (0, t.jsx)(o.f, {})
   })]
  })
 }
 e.s(["d", 0, u, "t", 0, null, "f", 0, function() {
  return (e, t) => ({
   renderStepParts: e,
   actions: t
  })
 }], 295609), e.s(["f", 0, c], 227839), e.s(["f", 0, function({
  flow: e,
  initialContext: r,
  services: i,
  open: s,
  onClose: o,
  size: u,
  className: p,
  contentClassName: f,
  showBackButton: m = !1
 }) {
  let {
   state: g,
   actions: h
  } = c(e, r, i), {
   currentStepId: b,
   context: y,
   shouldClose: v,
   canGoBack: x
  } = g, {
   updateContext: E,
   reset: _,
   currentActions: w,
   goBack: I
  } = h, S = e.steps[b], A = (0, l.useCallback)(() => {
   o(), _()
  }, [o, _]);
  (0, l.useEffect)(() => {
   v && A()
  }, [v, A]);
  let C = (0, l.useMemo)(() => S ? S.renderStepParts({
    context: y,
    actions: w,
    updateContext: E,
    services: i || {},
    goBack: I
   }) : {
    content: null
   }, [S, y, w, E, i, I]),
   N = m ? (0, t.jsx)(d, {
    title: C.title,
    canGoBack: x,
    onBack: I,
    onClose: A
   }) : C.header,
   R = m || C.hideCloseButton ? null : void 0;
  return (0, t.jsx)(n.f, {
   isOpen: s,
   onOpenChange: e => {
    e || (C.onClose?.(), A())
   },
   title: C.title,
   Footer: C.actions,
   "data-testid": `flow-dialog-${e.id}`,
   action: R,
   Header: N,
   size: u ?? C.size ?? "md",
   className: p,
   children: (0, t.jsx)(a.d, {
    className: f,
    children: C.content
   })
  })
 }], 507695)
}, 162396, e => {
 "use strict";
 var t = e.i(215435),
  r = e.i(899824);
 let a = {
   reprocessing_in_progress: t.vw.languageReprocessingBanner,
   reprocessing_in_progress_language_mismatch: t.vw.languageReprocessingBanner,
   reprocessing_completed_language_mismatch: t.vw.languageReprocessingBanner,
   unsupported_language: t.vw.languageUnsupportedBanner
  },
  n = {
   conversation: t.vw.conversationLanguageSelection,
   recording: t.vw.recordLanguageSelection,
   import: t.vw.importLanguageSelection
  },
  i = {
   conversation: t.vw.closeLanguageRecord,
   recording: t.vw.closeLanguageRecord,
   import: t.vw.closeLanguageImport
  },
  s = {
   conversation: t.Uc.conversationPage,
   recording: t.Uc.recording,
   import: t.Uc.importDialog
  };
 e.s(["P", 0, function(e) {
  (0, r.z)((0, t.B1)({
   UIElementID: a[e]
  }))
 }, "R", 0, function(e) {
  (0, r.z)((0, t._A)({
   UIElementID: a[e]
  }))
 }, "O", 0, function(e, a) {
  (0, r.z)((0, t.VY)({
   Screen: s[e],
   UIElementID: i[e],
   UIInteractionType: t.iJ.secondaryActivate,
   LiveStatus: a
  }))
 }, "r", 0, function(e) {
  (0, r.z)((0, t.qU)({
   Screen: s[e],
   UIElementID: n[e]
  }))
 }, "a", 0, function(e, a) {
  (0, r.z)((0, t.VY)({
   Screen: s[e],
   UIElementID: n[e],
   UIInteractionType: t.iJ.primaryActivate,
   LiveStatus: a
  }))
 }, "b", 0, function(e) {
  (0, r.z)((0, t.dY)({
   Language: e
  }))
 }, "D", 0, function() {
  (0, r.z)((0, t.VY)({
   Screen: t.Uc.conversationPage,
   UIElementID: t.vw.manualLanguageReprocessing,
   UIInteractionType: t.iJ.primaryActivate
  }))
 }, "B", 0, function() {
  (0, r.z)((0, t.VY)({
   Screen: t.Uc.conversationPage,
   UIElementID: t.vw.conversationSummaryLanguageButton,
   UIInteractionType: t.iJ.primaryActivate
  }))
 }, "s", 0, function() {
  (0, r.z)((0, t.VY)({
   Screen: t.Uc.conversationPage,
   UIElementID: t.vw.closeSummaryLanguageSelection,
   UIInteractionType: t.iJ.secondaryActivate
  }))
 }, "m", 0, function() {
  (0, r.z)((0, t.qU)({
   Screen: t.Uc.conversationPage,
   UIElementID: t.vw.conversationSummaryLanguageSelection
  }))
 }, "v", 0, function() {
  (0, r.z)((0, t.VY)({
   Screen: t.Uc.conversationPage,
   UIElementID: t.vw.conversationSummaryLanguageSelection,
   UIInteractionType: t.iJ.primaryActivate
  }))
 }, "t", 0, function(e, a) {
  (0, r.z)((0, t.st)({
   Language: e,
   Screen: a
  }))
 }, "C", 0, function() {
  (0, r.z)((0, t.bv)({
   UIElementID: t.vw.languageUnsupportedBanner,
   UIInteractionType: t.iJ.primaryActivate
  })), (0, r.z)((0, t.bv)({
   UIElementID: "visitHelpCenterSupportedLanguages",
   UIInteractionType: t.iJ.primaryActivate
  }))
 }, "u", 0, function() {
  (0, r.z)((0, t.VY)({
   Screen: t.Uc.conversationPage,
   UIElementID: t.vw.conversationTranscriptLanguageButton,
   UIInteractionType: t.iJ.primaryActivate
  }))
 }])
}, 808211, 412275, 717597, e => {
 "use strict";
 var t = e.i(965296);
 e.i(507695), e.i(227839), e.s([], 412275);
 let r = (0, e.i(295609).f)(),
  a = {
   team: {
    month: {
     off1m: "OFF1MBIZMONTHLY",
     off3m: "OFF3MBIZMONTHLY",
     discount: "CHURNBIZMONTHLY50OFF",
     pause: "PAUSESUBBUSINESSMONTHLY",
     discount20off: "OT_BIZMONTHLY20OFF2025XY1"
    },
    year: {
     off1m: "OFF1MBIZANNUAL",
     off3m: "OFF3MBIZANNUAL",
     discount: "CHURNBIZANNUAL33OFF",
     pause: "PAUSESUBBUSINESSANNUAL",
     discount20off: "OT_BIZANNUAL20OFF2025XY1"
    }
   },
   premium: {
    month: {
     off1m: "OFF1MPROMONTHLY",
     off3m: "OFF3MPROMONTHLY",
     discount: "CHURNPROMONTHLY50OFF",
     pause: "PAUSESUBPROMONTHLY",
     discount20off: "OT_PROMONTHLY20OFF2025XY1"
    },
    year: {
     off1m: "OFF1MPROANNUAL",
     off3m: "OFF3MPROANNUAL",
     discount: "CHURNPROANNUAL33OFF",
     pause: "PAUSESUBPROANNUAL",
     discount20off: "OT_PROANNUAL20OFF2025XY1"
    }
   }
  };
 e.s(["h", 0, {
  lifeChange: {
   labelKey: "reasons.lifeChange.label",
   promptKey: "reasons.lifeChange.prompt"
  },
  tooExpensive: {
   labelKey: "reasons.tooExpensive.label",
   promptKey: "reasons.tooExpensive.prompt"
  },
  notSatisfied: {
   labelKey: "reasons.notSatisfied.label",
   promptKey: "reasons.notSatisfied.prompt"
  },
  missingFeature: {
   labelKey: "reasons.missingFeature.label",
   promptKey: "reasons.missingFeature.prompt"
  },
  productSwitch: {
   labelKey: "reasons.productSwitch.label",
   promptKey: "reasons.productSwitch.prompt"
  },
  other: {
   labelKey: "reasons.other.label",
   promptKey: "reasons.other.prompt"
  }
 }, "_", 0, a, "D", 0, r], 717597);
 var n = e.i(276508);

 function i(e) {
  return e.plan_type === n.Y.FREE
 }

 function s(e) {
  return e.plan_type === n.Y.PREMIUM
 }

 function o(e) {
  return e.plan_type === n.Y.TEAM
 }

 function l(e) {
  return !!e.subscription_history && e.subscription_history.length > 0
 }

 function u(e) {
  return e.payment_platform === n.e.PAYMENT_APPLE_IN_APP_PURCHASE
 }

 function c(e) {
  return e.payment_platform === n.e.PAYMENT_GOOGLE_IN_APP_PURCHASE
 }

 function d(e) {
  return e.payment_platform === n.e.PAYMENT_CREDIT_CARD
 }

 function p(e) {
  if (!e || "object" != typeof e || !("code" in e)) return;
  let {
   code: t
  } = e;
  return "string" == typeof t ? t.toUpperCase() : void 0
 }

 function f(e) {
  return e?.find(e => e.is_default)
 }
 e.s(["_", 0, function(e) {
  let t = p(e.coupon),
   r = p(e.new_coupon);
  return !!t?.startsWith("OTSG_") && !r?.startsWith("OTSG2_")
 }, "F", 0, function(e) {
  return d(e) && "enterprise" !== e.plan_type && !1 === e.auto_renew_enabled
 }, "E", 0, function(e) {
  return !!e?.code && "string" == typeof e.code
 }, "S", 0, function(e) {
  let r = f(e);
  return r ? Math.floor((new Date(r.exp_year, r.exp_month).getTime() - Date.now()) / t.A) : null
 }, "G", 0, f, "N", 0, function(e) {
  let {
   seconds_left: r,
   seconds_quota: a
  } = e;
  return Math.max(0, Math.round((a - r) * t.d / t.I))
 }, "H", 0, function(e) {
  let {
   plan_type: t
  } = e;
  switch (t) {
   case n.Y.FREE:
    return "Basic";
   case n.Y.REWARD:
    return "Pro Lite";
   case n.Y.FREE_TEAM_PRO:
   case n.Y.PREMIUM_TRIAL:
   case n.Y.PREMIUM:
    return "Pro";
   case n.Y.TEAM:
   case n.Y.FREE_TEAM:
    return "Business";
   case n.Y.ENTERPRISE:
    return "Enterprise";
   default:
    return "Basic"
  }
 }, "I", 0, function(e) {
  let {
   seconds_quota: r
  } = e;
  return Math.floor(r * t.d / t.I)
 }, "D", 0, function(e) {
  let {
   cycle_end_at: r
  } = e, a = Date.now();
  return Math.ceil((r * t.d - a) / t.A).toLocaleString()
 }, "z", 0, function(e) {
  let {
   cycle_end_at: r
  } = e, a = Date.now();
  return Math.ceil((r * t.d - a) / t.A)
 }, "i", 0, function(e) {
  return (s(e) || o(e)) && !1 !== e.auto_renew_enabled
 }, "$", 0, function(e) {
  return e.coupon?.code?.startsWith("OTLI")
 }, "w", 0, l, "x", 0, function(e) {
  let t = e.reverse_trial?.trial_type;
  return (t === n.k.CC_PRO_WS_TRIAL || t === n.k.CC_TEAM_WS_TRIAL) && !!e.reverse_trial?.active
 }, "J", 0, function(e) {
  return e?.reverse_trial?.trial_type === n.k.NP_PRO_WS_TRIAL && !!e.reverse_trial?.active
 }, "h", 0, function(e) {
  return e?.reverse_trial?.trial_type === n.k.CC_TEAM_WS_TRIAL
 }, "W", 0, o, "K", 0, function(e) {
  return "academic" === e.discount_type || "education" === e.discount_type
 }, "a", 0, function(e) {
  return e.plan_type === n.Y.FREE_TEAM || e.plan_type === n.Y.FREE_TEAM_PRO
 }, "c", 0, i, "p", 0, function(e) {
  var t;
  return (!!e?.coupon_trial_end_at || !!e?.trial_end_at) && !((t = e?.coupon?.code) && Object.values(a).flatMap(e => Object.values(e).flatMap(e => Object.values(e))).includes(t))
 }, "X", 0, c, "Z", 0, u, "y", 0, function(e) {
  return u(e) || c(e)
 }, "T", 0, d, "m", 0, s, "n", 0, function(e) {
  return "premium_trial" === e.plan_type
 }, "A", 0, function(e) {
  return e.plan_type === n.Y.REWARD
 }, "L", 0, function(e) {
  return !!e && Number(e) * t.d > Date.now()
 }, "M", 0, function(e, t, r) {
  let a = !!t?.settings?.sales_assisted;
  return i(e) && !l(e) || a && !r
 }, "P", 0, function(e, t) {
  return e.plan_type === n.Y.ENTERPRISE || !!t?.settings?.sales_assisted
 }], 808211)
}]);

//# sourceMappingURL=03rti-ffq82vu.js.map