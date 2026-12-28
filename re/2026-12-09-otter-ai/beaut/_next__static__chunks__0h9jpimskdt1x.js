(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 440556, e => {
 "use strict";
 e.s(["f", 0, function(e, [t, r]) {
  return Math.min(r, Math.max(t, e))
 }])
}, 119836, 684373, e => {
 "use strict";
 "u" > typeof window && window.document && window.document.createElement, e.s(["f", 0, function(e, t, {
  checkForDefaultPrevented: r = !0
 } = {}) {
  return function(n) {
   if (e?.(n), !1 === r || !n.defaultPrevented) return t?.(n)
  }
 }], 119836);
 let t = (0, e.i(34555).F)({
  base: ["focus:[outline-style:none]", "focus-visible:[outline-style:none]", "data-[focus-visible]:outline", "data-[focus-visible]:outline-3", "data-[focus-visible]:outline-focus"]
 });
 e.s(["f", 0, t], 684373)
}, 80441, e => {
 "use strict";
 var t = e.i(146524);
 e.i(888009);
 var r = t.createContext(void 0);
 e.s(["f", 0, function(e) {
  let n = t.useContext(r);
  return e || n || "ltr"
 }])
}, 461945, 353589, e => {
 "use strict";
 var t = e.i(146524);

 function r(e, t) {
  if ("function" == typeof e) return e(t);
  null != e && (e.current = t)
 }

 function n(...e) {
  return t => {
   let n = !1,
    o = e.map(e => {
     let o = r(e, t);
     return n || "function" != typeof o || (n = !0), o
    });
   if (n) return () => {
    for (let t = 0; t < o.length; t++) {
     let n = o[t];
     "function" == typeof n ? n() : r(e[t], null)
    }
   }
  }
 }
 e.s(["Q", 0, n, "j", 0, function(...e) {
  return t.useCallback(n(...e), e)
 }], 353589);
 var o = e.i(888009),
  a = Symbol.for("react.lazy"),
  i = t[" use ".trim().toString()];

 function l(e) {
  var t;
  return null != e && "object" == typeof e && "$$typeof" in e && e.$$typeof === a && "_payload" in e && "object" == typeof(t = e._payload) && null !== t && "then" in t
 }

 function s(e) {
  var r;
  let a, s = (r = e, (a = t.forwardRef((e, r) => {
    let {
     children: o,
     ...a
    } = e;
    if (l(o) && "function" == typeof i && (o = i(o._payload)), t.isValidElement(o)) {
     var s;
     let e, i, l = (s = o, (i = (e = Object.getOwnPropertyDescriptor(s.props, "ref")?.get) && "isReactWarning" in e && e.isReactWarning) ? s.ref : (i = (e = Object.getOwnPropertyDescriptor(s, "ref")?.get) && "isReactWarning" in e && e.isReactWarning) ? s.props.ref : s.props.ref || s.ref),
      d = function(e, t) {
       let r = {
        ...t
       };
       for (let n in t) {
        let o = e[n],
         a = t[n];
        /^on[A-Z]/.test(n) ? o && a ? r[n] = (...e) => {
         let t = a(...e);
         return o(...e), t
        } : o && (r[n] = o) : "style" === n ? r[n] = {
         ...o,
         ...a
        } : "className" === n && (r[n] = [o, a].filter(Boolean).join(" "))
       }
       return {
        ...e,
        ...r
       }
      }(a, o.props);
     return o.type !== t.Fragment && (d.ref = r ? n(r, l) : l), t.cloneElement(o, d)
    }
    return t.Children.count(o) > 1 ? t.Children.only(null) : null
   })).displayName = `${r}.SlotClone`, a),
   d = t.forwardRef((e, r) => {
    let {
     children: n,
     ...a
    } = e;
    l(n) && "function" == typeof i && (n = i(n._payload));
    let d = t.Children.toArray(n),
     u = d.find(c);
    if (u) {
     let e = u.props.children,
      n = d.map(r => r !== u ? r : t.Children.count(e) > 1 ? t.Children.only(null) : t.isValidElement(e) ? e.props.children : null);
     return (0, o.jsx)(s, {
      ...a,
      ref: r,
      children: t.isValidElement(e) ? t.cloneElement(e, void 0, n) : null
     })
    }
    return (0, o.jsx)(s, {
     ...a,
     ref: r,
     children: n
    })
   });
  return d.displayName = `${e}.Slot`, d
 }
 var d = s("Slot"),
  u = Symbol("radix.slottable");

 function c(e) {
  return t.isValidElement(e) && "function" == typeof e.type && "__radixId" in e.type && e.type.__radixId === u
 }
 e.s(["M", 0, d, "B", 0, s], 461945)
}, 341331, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(320590),
  n = e.i(461945),
  o = e.i(146524),
  a = e.i(453484),
  i = e.i(662365),
  l = e.i(353660),
  s = e.i(558077);
 let d = (0, a.s)(s.r, (0, a.F)({
   base: ["group", "inline-flex", "justify-between", "items-center", "[--icon-size:1.4em]", "[--avatar-size:1em]", "flex-none"],
   variants: {
    size: {
     sm: ["text-xs", "h-7", "px-2", "[--avatar-font-size:theme(fontSize.xs)]"],
     md: ["text-sm", "h-8", "px-2", "[--avatar-font-size:theme(fontSize.xs)]"],
     lg: ["text-md", "h-10", "px-2", "[--avatar-font-size:theme(fontSize.sm)]"]
    },
    shape: {
     rectangle: ["rounded-default"],
     pill: ["rounded-full"]
    }
   }
  })),
  u = (0, a.F)({
   base: ["flex", "only:mx-auto"],
   variants: {
    size: {
     sm: "px-0.5",
     md: "px-1",
     lg: "px-1.5"
    },
    textWrap: {
     true: "text-left",
     false: "truncate"
    }
   },
   defaultVariants: {
    textWrap: !1
   }
  }),
  c = (0, o.forwardRef)((e, s) => {
   let {
    className: c,
    iconStart: f,
    iconEnd: p,
    variant: b = "primary",
    size: g = "md",
    shape: v = "rectangle",
    inert: h,
    version: m = "latest",
    children: x,
    asChild: y,
    onBlur: w,
    onClick: j,
    onFocus: E,
    loading: C,
    loadingSpinnerClassName: R,
    textWrap: T = !1,
    "data-testid": S,
    ...N
   } = e, P = S && "button" !== S ? S : `button-${b}`, L = (0, i.f)(f) ? (0, t.jsx)("span", {
    "data-icon": "start",
    children: f
   }) : null, k = (0, i.f)(p) ? (0, t.jsx)("span", {
    "data-icon": "end",
    children: p
   }) : null, D = y ? n.M : "button";
   return (0, t.jsx)(D, {
    ref: s,
    "data-testid": P,
    "data-loading": C,
    type: y ? void 0 : "button",
    className: (0, a.P)(d({
     size: g,
     shape: v,
     variant: b,
     version: m,
     inert: h
    }), T && "!h-auto", c),
    ...(0, l.f)({
     onFocus: E,
     onBlur: w
    }),
    onClick: j,
    ...N,
    children: y && (0, o.isValidElement)(x) ? (0, o.cloneElement)(x, void 0, L, (0, t.jsx)("span", {
     "data-label": !0,
     className: u({
      size: g,
      textWrap: T
     }),
     children: x.props.children
    }), k) : (0, t.jsxs)(t.Fragment, {
     children: [L, (0, t.jsx)("span", {
      "data-label": !0,
      className: u({
       size: g,
       textWrap: T
      }),
      children: x
     }), k && (0, t.jsx)("span", {
      className: (0, a.P)(C && "opacity-0"),
      children: k
     }), C && (0, t.jsx)("span", {
      className: "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
      children: (0, t.jsx)(r.f, {
       style: {
        animation: "spin 1s linear infinite"
       },
       className: (0, a.P)(C ? "visible" : "invisible", "primary" === b || "negative" === b ? "text-surface-default" : "text-primary", R),
       "data-testid": "loading-spinner"
      })
     })]
    })
   })
  });
 e.s(["f", 0, c])
}, 558077, e => {
 "use strict";
 var t = e.i(453484),
  r = e.i(684373);
 let n = (0, t.s)(r.f, (0, t.F)({
   base: ["disabled:!cursor-default", "overflow-hidden", "font-semibold", "transition-colors", "relative", "before:absolute", "before:inset-0", "before:pointer-events-none", "before:rounded-[inherit]", "cursor-pointer", "[-webkit-app-region:no-drag]"]
  })),
  o = (0, t.s)(n, (0, t.F)({
   variants: {
    variant: {
     primary: ["text-button-primary-text", "bg-button-primary-bg"],
     softPrimary: ["text-button-soft-primary-text", "bg-button-soft-primary-bg"],
     softNeutral: ["text-button-soft-neutral-text", "bg-button-soft-neutral-bg"],
     outlinePrimary: ["text-button-outline-primary-text", "bg-button-outline-primary-bg", "before:border", "before:border-button-outline-primary-border"],
     outlineNeutral: ["text-button-outline-neutral-text", "bg-button-outline-neutral-bg", "before:border", "before:border-button-outline-neutral-border"],
     ghost: ["text-button-ghost-text", "bg-button-ghost-bg"],
     cleanOutlineNeutral: ["text-clean-foreground", "bg-transparent", "before:border", "before:border-clean-border"],
     negative: ["text-button-negative-text", "bg-button-negative-bg"]
    },
    inert: {
     true: null
    },
    version: {
     latest: null,
     legacy: null
    }
   },
   compoundVariants: [{
    variant: "outlinePrimary",
    version: "legacy",
    className: ["bg-button-outline-primary-bg-legacy-base"]
   }, {
    variant: "outlineNeutral",
    version: "legacy",
    className: ["bg-button-outline-neutral-bg-legacy-base"]
   }, {
    variant: "softNeutral",
    version: "legacy",
    className: ["bg-button-soft-neutral-bg-legacy-base"]
   }, {
    variant: "primary",
    inert: !1,
    className: ["hover:bg-button-primary-bg-hover", "aria-expanded:bg-button-primary-bg-hover", "active:bg-button-primary-bg-active", "aria-pressed:bg-button-primary-bg-pressed", "data-[state=on]:bg-button-primary-bg-pressed", "data-[loading=true]:bg-button-primary-bg-pressed", "disabled:!text-button-primary-text-disabled", "disabled:!bg-button-primary-bg-disabled"]
   }, {
    variant: "softPrimary",
    inert: !1,
    className: ["hover:bg-button-soft-primary-bg-hover", "aria-expanded:bg-button-soft-primary-bg-hover", "active:bg-button-soft-primary-bg-active", "aria-pressed:bg-button-soft-primary-bg-pressed", "data-[state=on]:bg-button-soft-primary-bg-pressed", "data-[loading=true]:bg-button-soft-primary-bg-pressed", "disabled:!text-button-soft-primary-text-disabled", "disabled:!bg-button-soft-primary-bg-disabled"]
   }, {
    variant: "softNeutral",
    inert: !1,
    className: ["hover:bg-button-soft-neutral-bg-hover", "aria-expanded:bg-button-soft-neutral-bg-hover", "active:bg-button-soft-neutral-bg-active", "aria-pressed:bg-button-soft-neutral-bg-pressed", "data-[state=on]:bg-button-soft-neutral-bg-pressed", "data-[loading=true]:bg-button-soft-neutral-bg-pressed", "disabled:!text-button-soft-neutral-text-disabled", "disabled:!bg-button-soft-neutral-bg-disabled"]
   }, {
    variant: "outlinePrimary",
    inert: !1,
    className: ["hover:bg-button-outline-primary-bg-hover", "aria-expanded:bg-button-outline-primary-bg-hover", "active:bg-button-outline-primary-bg-active", "aria-pressed:bg-button-outline-primary-bg-pressed", "data-[state=on]:bg-button-outline-primary-bg-pressed", "data-[loading=true]:bg-button-outline-primary-bg-pressed", "disabled:!text-button-outline-primary-text-disabled", "disabled:!bg-button-outline-primary-bg-disabled", "disabled:before:!border-button-outline-primary-border-disabled"]
   }, {
    variant: "outlineNeutral",
    inert: !1,
    className: ["hover:bg-button-outline-neutral-bg-hover", "aria-expanded:bg-button-outline-neutral-bg-hover", "active:bg-button-outline-neutral-bg-active", "aria-pressed:bg-button-outline-neutral-bg-pressed", "data-[state=on]:bg-button-outline-neutral-bg-pressed", "data-[loading=true]:bg-button-outline-neutral-bg-pressed", "disabled:!text-button-outline-neutral-text-disabled", "disabled:!bg-button-outline-neutral-bg-disabled", "disabled:before:!border-button-outline-neutral-border-disabled"]
   }, {
    variant: "ghost",
    inert: !1,
    className: ["hover:bg-button-ghost-bg-hover", "aria-expanded:bg-button-ghost-bg-hover", "active:bg-button-ghost-bg-active", "aria-pressed:bg-button-ghost-bg-pressed", "data-[state=on]:bg-button-ghost-bg-pressed", "data-[loading=true]:bg-button-ghost-bg-pressed", "disabled:!text-button-ghost-text-disabled", "disabled:!bg-button-ghost-bg-disabled"]
   }, {
    variant: "cleanOutlineNeutral",
    inert: !1,
    className: ["hover:bg-clean-interaction-hover", "aria-expanded:bg-clean-interaction-pressed", "active:bg-clean-interaction-pressed", "aria-pressed:bg-alpha-10", "data-[state=on]:bg-alpha-10", "data-[loading=true]:bg-alpha-10", "disabled:!bg-transparent", "disabled:opacity-50"]
   }, {
    variant: "negative",
    inert: !1,
    className: ["hover:bg-button-negative-bg-hover", "aria-expanded:bg-button-negative-bg-hover", "active:bg-button-negative-bg-active", "aria-pressed:bg-button-negative-bg-pressed", "data-[state=on]:bg-button-negative-bg-pressed", "data-[loading=true]:bg-button-negative-bg-pressed", "disabled:!text-button-negative-text-disabled", "disabled:!bg-button-negative-bg-disabled"]
   }, {
    variant: "softNeutral",
    inert: !1,
    version: "legacy",
    className: ["hover:bg-button-soft-neutral-bg-legacy-hover", "aria-expanded:bg-button-soft-neutral-bg-legacy-hover", "active:bg-button-soft-neutral-bg-legacy-active", "aria-pressed:bg-button-soft-neutral-bg-legacy-pressed", "data-[state=on]:bg-button-soft-neutral-bg-legacy-pressed"]
   }],
   defaultVariants: {
    inert: !1
   }
  }));
 e.s(["r", 0, o, "p", 0, n])
}, 475999, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(461945),
  n = e.i(146524),
  o = e.i(453484),
  a = e.i(662365),
  i = e.i(353660),
  l = e.i(684373),
  s = e.i(8570);
 let d = (0, o.s)(l.f, (0, o.F)({
   base: ["fixed", "inset-0", "m-auto", "h-[max-content]", "flex", "flex-col", "w-[calc(100%-var(--space-4)*2)]", "max-h-[calc(100%-var(--space-4)*2)]", "bg-default", "shadow-lg", "rounded-xl", "border-subtle", "border", "[--dialog-padding-x:var(--space-6)]"],
   variants: {
    transition: {
     true: ["duration-200", "data-[state=open]:animate-in", "data-[state=closed]:animate-out", "data-[state=closed]:fade-out-0", "data-[state=open]:fade-in-0", "data-[state=closed]:zoom-out-95", "data-[state=open]:zoom-in-95"]
    },
    size: {
     sm: ["max-w-[528px]"],
     md: ["max-w-[712px]"],
     lg: ["max-w-[896px]"],
     full: ["max-w-full max-h-[calc(100%)]"],
     cleanDefault: ["max-w-[384px]"],
     cleanSm: ["max-w-[512px]"],
     cleanMd: ["max-w-[672px]"],
     cleanLg: ["max-w-[768px]"],
     cleanXl: ["max-w-[896px]"]
    }
   }
  })),
  u = (0, n.forwardRef)((e, r) => {
   let {
    className: n,
    children: a,
    transition: l = !0,
    onFocus: s,
    onBlur: u,
    size: c = "md",
    "data-testid": f = "dialog-root",
    ...p
   } = e;
   return (0, t.jsx)("div", {
    ref: r,
    "data-testid": f,
    className: (0, o.P)(d({
     transition: l,
     size: c
    }), n),
    ...(0, i.f)({
     onFocus: s,
     onBlur: u
    }),
    ...p,
    children: a
   })
  }),
  c = (0, n.forwardRef)((e, i) => {
   let {
    className: l,
    title: s,
    description: d,
    action: u,
    asChild: c,
    children: f,
    "data-testid": p = "dialog-header",
    ...b
   } = e, g = (0, t.jsxs)("div", {
    className: "flex-none flex gap-2 items-center",
    children: [(0, t.jsx)("span", {
     "data-title": !0,
     "data-testid": `${p}-title`,
     className: "flex-1 py-1 min-w-0 truncate font-semibold text-xl",
     children: s
    }), (0, a.f)(u) ? (0, t.jsx)("span", {
     "data-action": !0,
     "data-testid": `${p}-action`,
     className: "flex-none flex gap-2 items-center",
     children: u
    }) : null]
   }), v = (0, a.f)(d) ? (0, t.jsx)("div", {
    "data-description": !0,
    "data-testid": `${p}-description`,
    className: "text-sm text-subtle",
    children: d
   }) : null, h = (0, o.P)("flex-none", "px-[var(--dialog-padding-x)]", "pt-6", "pb-3", "flex", "flex-col", "gap-2", l);
   return c && (0, n.isValidElement)(f) ? (0, t.jsx)(r.M, {
    ref: i,
    className: h,
    ...b,
    children: (0, n.cloneElement)(f, void 0, g, v)
   }) : (0, t.jsxs)("div", {
    ref: i,
    "data-testid": p,
    className: h,
    ...b,
    children: [g, v]
   })
  }),
  f = (0, n.forwardRef)((e, r) => {
   let {
    className: n,
    "data-testid": a = "dialog-content",
    ...i
   } = e;
   return (0, t.jsx)("div", {
    ref: r,
    "data-testid": a,
    className: (0, o.P)("flex-auto", "min-h-0", "px-[var(--dialog-padding-x)]", "py-4", "overflow-y-auto", n),
    ...i
   })
  }),
  p = (0, n.forwardRef)((e, r) => {
   let {
    children: n,
    className: a,
    "data-testid": i = "dialog-scrollarea",
    ...l
   } = e;
   return (0, t.jsxs)(s.u, {
    ref: r,
    "data-testid": i,
    className: (0, o.P)("min-h-0", a),
    ...l,
    children: [(0, t.jsx)(s.N, {
     className: (0, o.P)("px-[var(--dialog-padding-x)]", "py-4"),
     children: n
    }), (0, t.jsx)(s.V, {
     orientation: "vertical",
     children: (0, t.jsx)(s.Y, {})
    })]
   })
  }),
  b = (0, n.forwardRef)((e, r) => {
   let {
    className: n,
    "data-testid": a = "dialog-footer",
    ...i
   } = e;
   return (0, t.jsx)("div", {
    ref: r,
    "data-testid": a,
    className: (0, o.P)("flex", "flex-row", "justify-end", "gap-2", "py-6", "px-[var(--dialog-padding-x)]", n),
    ...i
   })
  });
 e.s(["N", 0, u, "d", 0, f, "c", 0, b, "s", 0, c, "t", 0, p])
}, 743443, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524);
 let n = (0, e.i(453484).F)({
   base: ["fixed", "inset-0", "bg-overlay-dark", "flex", "items-center", "justify-center", "p-4"],
   variants: {
    transition: {
     true: ["data-[state=open]:animate-in", "data-[state=closed]:animate-out", "data-[state=closed]:fade-out-0", "data-[state=open]:fade-in-0"]
    }
   }
  }),
  o = (0, r.forwardRef)((e, o) => {
   let {
    className: a,
    transition: i = !0,
    dimNativeTabs: l = !1,
    "data-testid": s = "dialog-overlay",
    "data-state": d,
    ...u
   } = e, c = "function" == typeof e.onClick;
   return (0, r.useLayoutEffect)(() => (window.dispatchEvent(new Event("otter-app-overlay-changed")), () => {
    window.dispatchEvent(new Event("otter-app-overlay-changed"))
   }), [d]), (0, t.jsx)("div", {
    ref: o,
    "data-testid": s,
    className: n({
     transition: i,
     className: a
    }),
    ...u,
    "data-state": d,
    "data-app-overlay-clickable": l && c ? "" : void 0,
    "data-app-overlay": l ? "" : void 0
   })
  });
 e.s(["f", 0, o])
}, 45994, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(461945),
  n = e.i(146524),
  o = e.i(453484),
  a = e.i(353660),
  i = e.i(558077);
 let l = (0, o.s)(i.r, (0, o.F)({
   base: ["group", "flex", "items-center", "justify-center", "[--icon-size:1.4em]", "flex-none"],
   variants: {
    size: {
     xs: ["text-xs", "w-6", "h-6"],
     sm: ["text-xs", "w-7", "h-7"],
     md: ["text-sm", "w-8", "h-8"],
     lg: ["text-md", "w-10", "h-10"],
     xl: ["text-lg", "w-14", "h-14"]
    },
    shape: {
     square: ["rounded-default", "before:rounded-default"],
     circle: ["rounded-full", "before:rounded-full"]
    }
   },
   compoundVariants: [{
    size: "xs",
    shape: "square",
    className: ["rounded-md", "before:rounded-md"]
   }]
  })),
  s = (0, n.forwardRef)((e, n) => {
   let {
    className: o,
    variant: i = "primary",
    shape: s = "square",
    size: d = "md",
    inert: u,
    asChild: c = !1,
    children: f,
    onBlur: p,
    onFocus: b,
    "data-testid": g = "icon-button",
    ...v
   } = e, h = c ? r.M : "button";
   return (0, t.jsx)(h, {
    ref: n,
    type: c ? void 0 : "button",
    "data-testid": g,
    className: l({
     size: d,
     shape: s,
     variant: i,
     inert: u,
     className: o
    }),
    ...(0, a.f)({
     onBlur: p,
     onFocus: b
    }),
    ...v,
    children: f
   })
  });
 e.s(["f", 0, s])
}, 8570, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524),
  n = e.i(179086),
  o = e.i(669439),
  a = e.i(742598),
  i = e.i(353589),
  l = e.i(658160),
  s = e.i(80441),
  d = e.i(526077),
  u = e.i(440556),
  c = e.i(119836),
  f = "ScrollArea",
  [p, b] = (0, a.c)(f),
  [g, v] = p(f),
  h = r.forwardRef((e, o) => {
   let {
    __scopeScrollArea: a,
    type: l = "hover",
    dir: d,
    scrollHideDelay: u = 600,
    ...c
   } = e, [f, p] = r.useState(null), [b, v] = r.useState(null), [h, m] = r.useState(null), [x, y] = r.useState(null), [w, j] = r.useState(null), [E, C] = r.useState(0), [R, T] = r.useState(0), [S, N] = r.useState(!1), [P, L] = r.useState(!1), k = (0, i.j)(o, e => p(e)), D = (0, s.f)(d);
   return (0, t.jsx)(g, {
    scope: a,
    type: l,
    dir: D,
    scrollHideDelay: u,
    scrollArea: f,
    viewport: b,
    onViewportChange: v,
    content: h,
    onContentChange: m,
    scrollbarX: x,
    onScrollbarXChange: y,
    scrollbarXEnabled: S,
    onScrollbarXEnabledChange: N,
    scrollbarY: w,
    onScrollbarYChange: j,
    scrollbarYEnabled: P,
    onScrollbarYEnabledChange: L,
    onCornerWidthChange: C,
    onCornerHeightChange: T,
    children: (0, t.jsx)(n.V.div, {
     dir: D,
     ...c,
     ref: k,
     style: {
      position: "relative",
      "--radix-scroll-area-corner-width": E + "px",
      "--radix-scroll-area-corner-height": R + "px",
      ...e.style
     }
    })
   })
  });
 h.displayName = f;
 var m = "ScrollAreaViewport",
  x = r.forwardRef((e, o) => {
   let {
    __scopeScrollArea: a,
    children: l,
    nonce: s,
    ...d
   } = e, u = v(m, a), c = r.useRef(null), f = (0, i.j)(o, c, u.onViewportChange);
   return (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)("style", {
     dangerouslySetInnerHTML: {
      __html: "[data-radix-scroll-area-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-scroll-area-viewport]::-webkit-scrollbar{display:none}"
     },
     nonce: s
    }), (0, t.jsx)(n.V.div, {
     "data-radix-scroll-area-viewport": "",
     ...d,
     ref: f,
     style: {
      overflowX: u.scrollbarXEnabled ? "scroll" : "hidden",
      overflowY: u.scrollbarYEnabled ? "scroll" : "hidden",
      ...e.style
     },
     children: (0, t.jsx)("div", {
      ref: u.onContentChange,
      style: {
       minWidth: "100%",
       display: "table"
      },
      children: l
     })
    })]
   })
  });
 x.displayName = m;
 var y = "ScrollAreaScrollbar",
  w = r.forwardRef((e, n) => {
   let {
    forceMount: o,
    ...a
   } = e, i = v(y, e.__scopeScrollArea), {
    onScrollbarXEnabledChange: l,
    onScrollbarYEnabledChange: s
   } = i, d = "horizontal" === e.orientation;
   return r.useEffect(() => (d ? l(!0) : s(!0), () => {
    d ? l(!1) : s(!1)
   }), [d, l, s]), "hover" === i.type ? (0, t.jsx)(j, {
    ...a,
    ref: n,
    forceMount: o
   }) : "scroll" === i.type ? (0, t.jsx)(E, {
    ...a,
    ref: n,
    forceMount: o
   }) : "auto" === i.type ? (0, t.jsx)(C, {
    ...a,
    ref: n,
    forceMount: o
   }) : "always" === i.type ? (0, t.jsx)(R, {
    ...a,
    ref: n
   }) : null
  });
 w.displayName = y;
 var j = r.forwardRef((e, n) => {
   let {
    forceMount: a,
    ...i
   } = e, l = v(y, e.__scopeScrollArea), [s, d] = r.useState(!1);
   return r.useEffect(() => {
    let e = l.scrollArea,
     t = 0;
    if (e) {
     let r = () => {
       window.clearTimeout(t), d(!0)
      },
      n = () => {
       t = window.setTimeout(() => d(!1), l.scrollHideDelay)
      };
     return e.addEventListener("pointerenter", r), e.addEventListener("pointerleave", n), () => {
      window.clearTimeout(t), e.removeEventListener("pointerenter", r), e.removeEventListener("pointerleave", n)
     }
    }
   }, [l.scrollArea, l.scrollHideDelay]), (0, t.jsx)(o.f, {
    present: a || s,
    children: (0, t.jsx)(C, {
     "data-state": s ? "visible" : "hidden",
     ...i,
     ref: n
    })
   })
  }),
  E = r.forwardRef((e, n) => {
   var a;
   let {
    forceMount: i,
    ...l
   } = e, s = v(y, e.__scopeScrollArea), d = "horizontal" === e.orientation, u = H(() => p("SCROLL_END"), 100), [f, p] = (a = {
    hidden: {
     SCROLL: "scrolling"
    },
    scrolling: {
     SCROLL_END: "idle",
     POINTER_ENTER: "interacting"
    },
    interacting: {
     SCROLL: "interacting",
     POINTER_LEAVE: "idle"
    },
    idle: {
     HIDE: "hidden",
     SCROLL: "scrolling",
     POINTER_ENTER: "interacting"
    }
   }, r.useReducer((e, t) => a[e][t] ?? e, "hidden"));
   return r.useEffect(() => {
    if ("idle" === f) {
     let e = window.setTimeout(() => p("HIDE"), s.scrollHideDelay);
     return () => window.clearTimeout(e)
    }
   }, [f, s.scrollHideDelay, p]), r.useEffect(() => {
    let e = s.viewport,
     t = d ? "scrollLeft" : "scrollTop";
    if (e) {
     let r = e[t],
      n = () => {
       let n = e[t];
       r !== n && (p("SCROLL"), u()), r = n
      };
     return e.addEventListener("scroll", n), () => e.removeEventListener("scroll", n)
    }
   }, [s.viewport, d, p, u]), (0, t.jsx)(o.f, {
    present: i || "hidden" !== f,
    children: (0, t.jsx)(R, {
     "data-state": "hidden" === f ? "hidden" : "visible",
     ...l,
     ref: n,
     onPointerEnter: (0, c.f)(e.onPointerEnter, () => p("POINTER_ENTER")),
     onPointerLeave: (0, c.f)(e.onPointerLeave, () => p("POINTER_LEAVE"))
    })
   })
  }),
  C = r.forwardRef((e, n) => {
   let a = v(y, e.__scopeScrollArea),
    {
     forceMount: i,
     ...l
    } = e,
    [s, d] = r.useState(!1),
    u = "horizontal" === e.orientation,
    c = H(() => {
     if (a.viewport) {
      let e = a.viewport.offsetWidth < a.viewport.scrollWidth,
       t = a.viewport.offsetHeight < a.viewport.scrollHeight;
      d(u ? e : t)
     }
    }, 10);
   return $(a.viewport, c), $(a.content, c), (0, t.jsx)(o.f, {
    present: i || s,
    children: (0, t.jsx)(R, {
     "data-state": s ? "visible" : "hidden",
     ...l,
     ref: n
    })
   })
  }),
  R = r.forwardRef((e, n) => {
   let {
    orientation: o = "vertical",
    ...a
   } = e, i = v(y, e.__scopeScrollArea), l = r.useRef(null), s = r.useRef(0), [d, u] = r.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
     size: 0,
     paddingStart: 0,
     paddingEnd: 0
    }
   }), c = O(d.viewport, d.content), f = {
    ...a,
    sizes: d,
    onSizesChange: u,
    hasThumb: !!(c > 0 && c < 1),
    onThumbChange: e => l.current = e,
    onThumbPointerUp: () => s.current = 0,
    onThumbPointerDown: e => s.current = e
   };

   function p(e, t) {
    return function(e, t, r, n = "ltr") {
     let o = M(r),
      a = t || o / 2,
      i = r.scrollbar.paddingStart + a,
      l = r.scrollbar.size - r.scrollbar.paddingEnd - (o - a),
      s = r.content - r.viewport;
     return W([i, l], "ltr" === n ? [0, s] : [-1 * s, 0])(e)
    }(e, s.current, d, t)
   }
   return "horizontal" === o ? (0, t.jsx)(T, {
    ...f,
    ref: n,
    onThumbPositionChange: () => {
     if (i.viewport && l.current) {
      let e = V(i.viewport.scrollLeft, d, i.dir);
      l.current.style.transform = `translate3d(${e}px, 0, 0)`
     }
    },
    onWheelScroll: e => {
     i.viewport && (i.viewport.scrollLeft = e)
    },
    onDragScroll: e => {
     i.viewport && (i.viewport.scrollLeft = p(e, i.dir))
    }
   }) : "vertical" === o ? (0, t.jsx)(S, {
    ...f,
    ref: n,
    onThumbPositionChange: () => {
     if (i.viewport && l.current) {
      let e = V(i.viewport.scrollTop, d);
      l.current.style.transform = `translate3d(0, ${e}px, 0)`
     }
    },
    onWheelScroll: e => {
     i.viewport && (i.viewport.scrollTop = e)
    },
    onDragScroll: e => {
     i.viewport && (i.viewport.scrollTop = p(e))
    }
   }) : null
  }),
  T = r.forwardRef((e, n) => {
   let {
    sizes: o,
    onSizesChange: a,
    ...l
   } = e, s = v(y, e.__scopeScrollArea), [d, u] = r.useState(), c = r.useRef(null), f = (0, i.j)(n, c, s.onScrollbarXChange);
   return r.useEffect(() => {
    c.current && u(getComputedStyle(c.current))
   }, [c]), (0, t.jsx)(L, {
    "data-orientation": "horizontal",
    ...l,
    ref: f,
    sizes: o,
    style: {
     bottom: 0,
     left: "rtl" === s.dir ? "var(--radix-scroll-area-corner-width)" : 0,
     right: "ltr" === s.dir ? "var(--radix-scroll-area-corner-width)" : 0,
     "--radix-scroll-area-thumb-width": M(o) + "px",
     ...e.style
    },
    onThumbPointerDown: t => e.onThumbPointerDown(t.x),
    onDragScroll: t => e.onDragScroll(t.x),
    onWheelScroll: (t, r) => {
     if (s.viewport) {
      var n, o;
      let a = s.viewport.scrollLeft + t.deltaX;
      e.onWheelScroll(a), n = a, o = r, n > 0 && n < o && t.preventDefault()
     }
    },
    onResize: () => {
     c.current && s.viewport && d && a({
      content: s.viewport.scrollWidth,
      viewport: s.viewport.offsetWidth,
      scrollbar: {
       size: c.current.clientWidth,
       paddingStart: F(d.paddingLeft),
       paddingEnd: F(d.paddingRight)
      }
     })
    }
   })
  }),
  S = r.forwardRef((e, n) => {
   let {
    sizes: o,
    onSizesChange: a,
    ...l
   } = e, s = v(y, e.__scopeScrollArea), [d, u] = r.useState(), c = r.useRef(null), f = (0, i.j)(n, c, s.onScrollbarYChange);
   return r.useEffect(() => {
    c.current && u(getComputedStyle(c.current))
   }, [c]), (0, t.jsx)(L, {
    "data-orientation": "vertical",
    ...l,
    ref: f,
    sizes: o,
    style: {
     top: 0,
     right: "ltr" === s.dir ? 0 : void 0,
     left: "rtl" === s.dir ? 0 : void 0,
     bottom: "var(--radix-scroll-area-corner-height)",
     "--radix-scroll-area-thumb-height": M(o) + "px",
     ...e.style
    },
    onThumbPointerDown: t => e.onThumbPointerDown(t.y),
    onDragScroll: t => e.onDragScroll(t.y),
    onWheelScroll: (t, r) => {
     if (s.viewport) {
      var n, o;
      let a = s.viewport.scrollTop + t.deltaY;
      e.onWheelScroll(a), n = a, o = r, n > 0 && n < o && t.preventDefault()
     }
    },
    onResize: () => {
     c.current && s.viewport && d && a({
      content: s.viewport.scrollHeight,
      viewport: s.viewport.offsetHeight,
      scrollbar: {
       size: c.current.clientHeight,
       paddingStart: F(d.paddingTop),
       paddingEnd: F(d.paddingBottom)
      }
     })
    }
   })
  }),
  [N, P] = p(y),
  L = r.forwardRef((e, o) => {
   let {
    __scopeScrollArea: a,
    sizes: s,
    hasThumb: d,
    onThumbChange: u,
    onThumbPointerUp: f,
    onThumbPointerDown: p,
    onThumbPositionChange: b,
    onDragScroll: g,
    onWheelScroll: h,
    onResize: m,
    ...x
   } = e, w = v(y, a), [j, E] = r.useState(null), C = (0, i.j)(o, e => E(e)), R = r.useRef(null), T = r.useRef(""), S = w.viewport, P = s.content - s.viewport, L = (0, l.f)(h), k = (0, l.f)(b), D = H(m, 10);

   function z(e) {
    R.current && g({
     x: e.clientX - R.current.left,
     y: e.clientY - R.current.top
    })
   }
   return r.useEffect(() => {
    let e = e => {
     let t = e.target;
     j?.contains(t) && L(e, P)
    };
    return document.addEventListener("wheel", e, {
     passive: !1
    }), () => document.removeEventListener("wheel", e, {
     passive: !1
    })
   }, [S, j, P, L]), r.useEffect(k, [s, k]), $(j, D), $(w.content, D), (0, t.jsx)(N, {
    scope: a,
    scrollbar: j,
    hasThumb: d,
    onThumbChange: (0, l.f)(u),
    onThumbPointerUp: (0, l.f)(f),
    onThumbPositionChange: k,
    onThumbPointerDown: (0, l.f)(p),
    children: (0, t.jsx)(n.V.div, {
     ...x,
     ref: C,
     style: {
      position: "absolute",
      ...x.style
     },
     onPointerDown: (0, c.f)(e.onPointerDown, e => {
      0 === e.button && (e.target.setPointerCapture(e.pointerId), R.current = j.getBoundingClientRect(), T.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", w.viewport && (w.viewport.style.scrollBehavior = "auto"), z(e))
     }),
     onPointerMove: (0, c.f)(e.onPointerMove, z),
     onPointerUp: (0, c.f)(e.onPointerUp, e => {
      let t = e.target;
      t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), document.body.style.webkitUserSelect = T.current, w.viewport && (w.viewport.style.scrollBehavior = ""), R.current = null
     })
    })
   })
  }),
  k = "ScrollAreaThumb",
  D = r.forwardRef((e, r) => {
   let {
    forceMount: n,
    ...a
   } = e, i = P(k, e.__scopeScrollArea);
   return (0, t.jsx)(o.f, {
    present: n || i.hasThumb,
    children: (0, t.jsx)(z, {
     ref: r,
     ...a
    })
   })
  }),
  z = r.forwardRef((e, o) => {
   let {
    __scopeScrollArea: a,
    style: l,
    ...s
   } = e, d = v(k, a), u = P(k, a), {
    onThumbPositionChange: f
   } = u, p = (0, i.j)(o, e => u.onThumbChange(e)), b = r.useRef(void 0), g = H(() => {
    b.current && (b.current(), b.current = void 0)
   }, 100);
   return r.useEffect(() => {
    let e = d.viewport;
    if (e) {
     let t = () => {
      g(), b.current || (b.current = I(e, f), f())
     };
     return f(), e.addEventListener("scroll", t), () => e.removeEventListener("scroll", t)
    }
   }, [d.viewport, g, f]), (0, t.jsx)(n.V.div, {
    "data-state": u.hasThumb ? "visible" : "hidden",
    ...s,
    ref: p,
    style: {
     width: "var(--radix-scroll-area-thumb-width)",
     height: "var(--radix-scroll-area-thumb-height)",
     ...l
    },
    onPointerDownCapture: (0, c.f)(e.onPointerDownCapture, e => {
     let t = e.target.getBoundingClientRect(),
      r = e.clientX - t.left,
      n = e.clientY - t.top;
     u.onThumbPointerDown({
      x: r,
      y: n
     })
    }),
    onPointerUp: (0, c.f)(e.onPointerUp, u.onThumbPointerUp)
   })
  });
 D.displayName = k;
 var _ = "ScrollAreaCorner";
 r.forwardRef((e, r) => {
  let n = v(_, e.__scopeScrollArea),
   o = !!(n.scrollbarX && n.scrollbarY);
  return "scroll" !== n.type && o ? (0, t.jsx)(A, {
   ...e,
   ref: r
  }) : null
 }).displayName = _;
 var A = r.forwardRef((e, o) => {
  let {
   __scopeScrollArea: a,
   ...i
  } = e, l = v(_, a), [s, d] = r.useState(0), [u, c] = r.useState(0), f = !!(s && u);
  return $(l.scrollbarX, () => {
   let e = l.scrollbarX?.offsetHeight || 0;
   l.onCornerHeightChange(e), c(e)
  }), $(l.scrollbarY, () => {
   let e = l.scrollbarY?.offsetWidth || 0;
   l.onCornerWidthChange(e), d(e)
  }), f ? (0, t.jsx)(n.V.div, {
   ...i,
   ref: o,
   style: {
    width: s,
    height: u,
    position: "absolute",
    right: "ltr" === l.dir ? 0 : void 0,
    left: "rtl" === l.dir ? 0 : void 0,
    bottom: 0,
    ...e.style
   }
  }) : null
 });

 function F(e) {
  return e ? parseInt(e, 10) : 0
 }

 function O(e, t) {
  let r = e / t;
  return isNaN(r) ? 0 : r
 }

 function M(e) {
  let t = O(e.viewport, e.content),
   r = e.scrollbar.paddingStart + e.scrollbar.paddingEnd;
  return Math.max((e.scrollbar.size - r) * t, 18)
 }

 function V(e, t, r = "ltr") {
  let n = M(t),
   o = t.scrollbar.paddingStart + t.scrollbar.paddingEnd,
   a = t.scrollbar.size - o,
   i = t.content - t.viewport,
   l = (0, u.f)(e, "ltr" === r ? [0, i] : [-1 * i, 0]);
  return W([0, i], [0, a - n])(l)
 }

 function W(e, t) {
  return r => {
   if (e[0] === e[1] || t[0] === t[1]) return t[0];
   let n = (t[1] - t[0]) / (e[1] - e[0]);
   return t[0] + n * (r - e[0])
  }
 }
 var I = (e, t = () => {}) => {
  let r = {
    left: e.scrollLeft,
    top: e.scrollTop
   },
   n = 0;
  return ! function o() {
   let a = {
     left: e.scrollLeft,
     top: e.scrollTop
    },
    i = r.left !== a.left,
    l = r.top !== a.top;
   (i || l) && t(), r = a, n = window.requestAnimationFrame(o)
  }(), () => window.cancelAnimationFrame(n)
 };

 function H(e, t) {
  let n = (0, l.f)(e),
   o = r.useRef(0);
  return r.useEffect(() => () => window.clearTimeout(o.current), []), r.useCallback(() => {
   window.clearTimeout(o.current), o.current = window.setTimeout(n, t)
  }, [n, t])
 }

 function $(e, t) {
  let r = (0, l.f)(t);
  (0, d.f)(() => {
   let t = 0;
   if (e) {
    let n = new ResizeObserver(() => {
     cancelAnimationFrame(t), t = window.requestAnimationFrame(r)
    });
    return n.observe(e), () => {
     window.cancelAnimationFrame(t), n.unobserve(e)
    }
   }
  }, [e, r])
 }
 var B = e.i(453484);
 let Y = (0, r.forwardRef)((e, r) => {
   let {
    className: n,
    ...o
   } = e;
   return (0, t.jsx)(h, {
    ref: r,
    className: (0, B.P)("flex-auto", "min-h-0", "flex", "flex-col", n),
    ...o
   })
  }),
  X = (0, r.forwardRef)((e, r) => {
   let {
    className: n,
    ...o
   } = e;
   return (0, t.jsx)(x, {
    ref: r,
    className: (0, B.P)("flex-auto", "min-h-0", "flex-col", "[&>div]:!block", n),
    ...o
   })
  }),
  U = (0, r.forwardRef)((e, r) => {
   let {
    className: n,
    ...o
   } = e;
   return (0, t.jsx)(w, {
    ref: r,
    className: (0, B.P)("flex", "select-none", "touch-none", "p-0.5", "data-[orientation=vertical]:w-3", "data-[orientation=horizontal]:flex-col", "data-[orientation=horizontal]:h-3", n),
    ...o
   })
  }),
  q = (0, r.forwardRef)((e, r) => {
   let {
    className: n,
    ...o
   } = e;
   return (0, t.jsx)(D, {
    ref: r,
    className: (0, B.P)("flex-1", "bg-alpha-10", "transition-colors", "hover:bg-alpha-20", "rounded-full", "relative", 'before:content-[""]', "before:absolute", "before:top-1/2", "before:left-1/2", "before:-translate-x-1/2", "before:-translate-y-1/2", "before:w-full", "before:h-full", "before:min-w-[44px]", "before:min-h-[44px]", n),
    ...o
   })
  });
 e.s(["u", 0, Y, "V", 0, U, "Y", 0, q, "N", 0, X], 8570)
}, 105346, 822749, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(119836),
  n = e.i(461945),
  o = e.i(146524),
  a = e.i(353589),
  i = e.i(742598),
  l = e.i(341179),
  s = e.i(592932),
  d = e.i(577228),
  u = e.i(225472),
  c = e.i(669439),
  f = e.i(179086),
  p = e.i(84172),
  b = e.i(428118),
  g = e.i(333074),
  [v, h] = (0, i.c)("Tooltip", [d.y]),
  m = (0, d.y)(),
  x = "TooltipProvider",
  y = "tooltip.open",
  [w, j] = v(x),
  E = e => {
   let {
    __scopeTooltip: r,
    delayDuration: n = 700,
    skipDelayDuration: a = 300,
    disableHoverableContent: i = !1,
    children: l
   } = e, s = o.useRef(!0), d = o.useRef(!1), u = o.useRef(0);
   return o.useEffect(() => {
    let e = u.current;
    return () => window.clearTimeout(e)
   }, []), (0, t.jsx)(w, {
    scope: r,
    isOpenDelayedRef: s,
    delayDuration: n,
    onOpen: o.useCallback(() => {
     window.clearTimeout(u.current), s.current = !1
    }, []),
    onClose: o.useCallback(() => {
     window.clearTimeout(u.current), u.current = window.setTimeout(() => s.current = !0, a)
    }, [a]),
    isPointerInTransitRef: d,
    onPointerInTransitChange: o.useCallback(e => {
     d.current = e
    }, []),
    disableHoverableContent: i,
    children: l
   })
  };
 E.displayName = x;
 var C = "Tooltip",
  [R, T] = v(C),
  S = e => {
   let {
    __scopeTooltip: r,
    children: n,
    open: a,
    defaultOpen: i,
    onOpenChange: l,
    disableHoverableContent: u,
    delayDuration: c
   } = e, f = j(C, e.__scopeTooltip), p = m(r), [g, v] = o.useState(null), h = (0, s.f)(), x = o.useRef(0), w = u ?? f.disableHoverableContent, E = c ?? f.delayDuration, T = o.useRef(!1), [S, N] = (0, b.f)({
    prop: a,
    defaultProp: i ?? !1,
    onChange: e => {
     e ? (f.onOpen(), document.dispatchEvent(new CustomEvent(y))) : f.onClose(), l?.(e)
    },
    caller: C
   }), P = o.useMemo(() => S ? T.current ? "delayed-open" : "instant-open" : "closed", [S]), L = o.useCallback(() => {
    window.clearTimeout(x.current), x.current = 0, T.current = !1, N(!0)
   }, [N]), k = o.useCallback(() => {
    window.clearTimeout(x.current), x.current = 0, N(!1)
   }, [N]), D = o.useCallback(() => {
    window.clearTimeout(x.current), x.current = window.setTimeout(() => {
     T.current = !0, N(!0), x.current = 0
    }, E)
   }, [E, N]);
   return o.useEffect(() => () => {
    x.current && (window.clearTimeout(x.current), x.current = 0)
   }, []), (0, t.jsx)(d.F, {
    ...p,
    children: (0, t.jsx)(R, {
     scope: r,
     contentId: h,
     open: S,
     stateAttribute: P,
     trigger: g,
     onTriggerChange: v,
     onTriggerEnter: o.useCallback(() => {
      f.isOpenDelayedRef.current ? D() : L()
     }, [f.isOpenDelayedRef, D, L]),
     onTriggerLeave: o.useCallback(() => {
      w ? k() : (window.clearTimeout(x.current), x.current = 0)
     }, [k, w]),
     onOpen: L,
     onClose: k,
     disableHoverableContent: w,
     children: n
    })
   })
  };
 S.displayName = C;
 var N = "TooltipTrigger",
  P = o.forwardRef((e, n) => {
   let {
    __scopeTooltip: i,
    ...l
   } = e, s = T(N, i), u = j(N, i), c = m(i), p = o.useRef(null), b = (0, a.j)(n, p, s.onTriggerChange), g = o.useRef(!1), v = o.useRef(!1), h = o.useCallback(() => g.current = !1, []);
   return o.useEffect(() => () => document.removeEventListener("pointerup", h), [h]), (0, t.jsx)(d.g, {
    asChild: !0,
    ...c,
    children: (0, t.jsx)(f.V.button, {
     "aria-describedby": s.open ? s.contentId : void 0,
     "data-state": s.stateAttribute,
     ...l,
     ref: b,
     onPointerMove: (0, r.f)(e.onPointerMove, e => {
      "touch" !== e.pointerType && (v.current || u.isPointerInTransitRef.current || (s.onTriggerEnter(), v.current = !0))
     }),
     onPointerLeave: (0, r.f)(e.onPointerLeave, () => {
      s.onTriggerLeave(), v.current = !1
     }),
     onPointerDown: (0, r.f)(e.onPointerDown, () => {
      s.open && s.onClose(), g.current = !0, document.addEventListener("pointerup", h, {
       once: !0
      })
     }),
     onFocus: (0, r.f)(e.onFocus, () => {
      g.current || s.onOpen()
     }),
     onBlur: (0, r.f)(e.onBlur, s.onClose),
     onClick: (0, r.f)(e.onClick, s.onClose)
    })
   })
  });
 P.displayName = N;
 var L = "TooltipPortal",
  [k, D] = v(L, {
   forceMount: void 0
  }),
  z = e => {
   let {
    __scopeTooltip: r,
    forceMount: n,
    children: o,
    container: a
   } = e, i = T(L, r);
   return (0, t.jsx)(k, {
    scope: r,
    forceMount: n,
    children: (0, t.jsx)(c.f, {
     present: n || i.open,
     children: (0, t.jsx)(u.f, {
      asChild: !0,
      container: a,
      children: o
     })
    })
   })
  };
 z.displayName = L;
 var _ = "TooltipContent",
  A = o.forwardRef((e, r) => {
   let n = D(_, e.__scopeTooltip),
    {
     forceMount: o = n.forceMount,
     side: a = "top",
     ...i
    } = e,
    l = T(_, e.__scopeTooltip);
   return (0, t.jsx)(c.f, {
    present: o || l.open,
    children: l.disableHoverableContent ? (0, t.jsx)(W, {
     side: a,
     ...i,
     ref: r
    }) : (0, t.jsx)(F, {
     side: a,
     ...i,
     ref: r
    })
   })
  }),
  F = o.forwardRef((e, r) => {
   let n = T(_, e.__scopeTooltip),
    i = j(_, e.__scopeTooltip),
    l = o.useRef(null),
    s = (0, a.j)(r, l),
    [d, u] = o.useState(null),
    {
     trigger: c,
     onClose: f
    } = n,
    p = l.current,
    {
     onPointerInTransitChange: b
    } = i,
    g = o.useCallback(() => {
     u(null), b(!1)
    }, [b]),
    v = o.useCallback((e, t) => {
     let r, n = e.currentTarget,
      o = {
       x: e.clientX,
       y: e.clientY
      },
      a = function(e, t) {
       let r = Math.abs(t.top - e.y),
        n = Math.abs(t.bottom - e.y),
        o = Math.abs(t.right - e.x),
        a = Math.abs(t.left - e.x);
       switch (Math.min(r, n, o, a)) {
        case a:
         return "left";
        case o:
         return "right";
        case r:
         return "top";
        case n:
         return "bottom";
        default:
         throw Error("unreachable")
       }
      }(o, n.getBoundingClientRect());
     u(((r = [... function(e, t, r = 5) {
      let n = [];
      switch (t) {
       case "top":
        n.push({
         x: e.x - r,
         y: e.y + r
        }, {
         x: e.x + r,
         y: e.y + r
        });
        break;
       case "bottom":
        n.push({
         x: e.x - r,
         y: e.y - r
        }, {
         x: e.x + r,
         y: e.y - r
        });
        break;
       case "left":
        n.push({
         x: e.x + r,
         y: e.y - r
        }, {
         x: e.x + r,
         y: e.y + r
        });
        break;
       case "right":
        n.push({
         x: e.x - r,
         y: e.y - r
        }, {
         x: e.x - r,
         y: e.y + r
        })
      }
      return n
     }(o, a), ... function(e) {
      let {
       top: t,
       right: r,
       bottom: n,
       left: o
      } = e;
      return [{
       x: o,
       y: t
      }, {
       x: r,
       y: t
      }, {
       x: r,
       y: n
      }, {
       x: o,
       y: n
      }]
     }(t.getBoundingClientRect())].slice()).sort((e, t) => e.x < t.x ? -1 : e.x > t.x ? 1 : e.y < t.y ? -1 : 1 * !!(e.y > t.y)), function(e) {
      if (e.length <= 1) return e.slice();
      let t = [];
      for (let r = 0; r < e.length; r++) {
       let n = e[r];
       for (; t.length >= 2;) {
        let e = t[t.length - 1],
         r = t[t.length - 2];
        if ((e.x - r.x) * (n.y - r.y) >= (e.y - r.y) * (n.x - r.x)) t.pop();
        else break
       }
       t.push(n)
      }
      t.pop();
      let r = [];
      for (let t = e.length - 1; t >= 0; t--) {
       let n = e[t];
       for (; r.length >= 2;) {
        let e = r[r.length - 1],
         t = r[r.length - 2];
        if ((e.x - t.x) * (n.y - t.y) >= (e.y - t.y) * (n.x - t.x)) r.pop();
        else break
       }
       r.push(n)
      }
      return (r.pop(), 1 === t.length && 1 === r.length && t[0].x === r[0].x && t[0].y === r[0].y) ? t : t.concat(r)
     }(r))), b(!0)
    }, [b]);
   return o.useEffect(() => () => g(), [g]), o.useEffect(() => {
    if (c && p) {
     let e = e => v(e, p),
      t = e => v(e, c);
     return c.addEventListener("pointerleave", e), p.addEventListener("pointerleave", t), () => {
      c.removeEventListener("pointerleave", e), p.removeEventListener("pointerleave", t)
     }
    }
   }, [c, p, v, g]), o.useEffect(() => {
    if (d) {
     let e = e => {
      let t = e.target,
       r = {
        x: e.clientX,
        y: e.clientY
       },
       n = c?.contains(t) || p?.contains(t),
       o = ! function(e, t) {
        let {
         x: r,
         y: n
        } = e, o = !1;
        for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
         let i = t[e],
          l = t[a],
          s = i.x,
          d = i.y,
          u = l.x,
          c = l.y;
         d > n != c > n && r < (u - s) * (n - d) / (c - d) + s && (o = !o)
        }
        return o
       }(r, d);
      n ? g() : o && (g(), f())
     };
     return document.addEventListener("pointermove", e), () => document.removeEventListener("pointermove", e)
    }
   }, [c, p, d, f, g]), (0, t.jsx)(W, {
    ...e,
    ref: s
   })
  }),
  [O, M] = v(C, {
   isInside: !1
  }),
  V = (0, p.S)("TooltipContent"),
  W = o.forwardRef((e, r) => {
   let {
    __scopeTooltip: n,
    children: a,
    "aria-label": i,
    onEscapeKeyDown: s,
    onPointerDownOutside: u,
    ...c
   } = e, f = T(_, n), p = m(n), {
    onClose: b
   } = f;
   return o.useEffect(() => (document.addEventListener(y, b), () => document.removeEventListener(y, b)), [b]), o.useEffect(() => {
    if (f.trigger) {
     let e = e => {
      let t = e.target;
      t?.contains(f.trigger) && b()
     };
     return window.addEventListener("scroll", e, {
      capture: !0
     }), () => window.removeEventListener("scroll", e, {
      capture: !0
     })
    }
   }, [f.trigger, b]), (0, t.jsx)(l.V, {
    asChild: !0,
    disableOutsidePointerEvents: !1,
    onEscapeKeyDown: s,
    onPointerDownOutside: u,
    onFocusOutside: e => e.preventDefault(),
    onDismiss: b,
    children: (0, t.jsxs)(d.c, {
     "data-state": f.stateAttribute,
     ...p,
     ...c,
     ref: r,
     style: {
      ...c.style,
      "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
      "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
      "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
      "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
      "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
     },
     children: [(0, t.jsx)(V, {
      children: a
     }), (0, t.jsx)(O, {
      scope: n,
      isInside: !0,
      children: (0, t.jsx)(g.F, {
       id: f.contentId,
       role: "tooltip",
       children: i || a
      })
     })]
    })
   })
  });
 A.displayName = _;
 var I = "TooltipArrow";
 o.forwardRef((e, r) => {
  let {
   __scopeTooltip: n,
   ...o
  } = e, a = m(n);
  return M(I, n).isInside ? null : (0, t.jsx)(d.j, {
   ...a,
   ...o,
   ref: r
  })
 }).displayName = I, e.s(["c", 0, A, "z", 0, z, "g", 0, E, "F", 0, S, "h", 0, E, "d", 0, P], 822749);
 var H = e.i(34555),
  $ = e.i(962482);
 let B = "[aria-haspopup][aria-expanded=true]",
  Y = ({
   currentTarget: e,
   target: t
  }) => !e.contains(t) || e.matches(B) || null !== e.querySelector(B),
  X = (0, o.forwardRef)((e, r) => {
   let {
    "data-state": o,
    ...a
   } = e;
   return (0, t.jsx)(n.M, {
    ref: r,
    "data-tooltip-state": o,
    ...a
   })
  }),
  U = (0, o.forwardRef)((e, n) => {
   let {
    onFocus: o,
    onPointerDown: a,
    onPointerMove: i,
    asChild: l,
    "data-testid": s = "tooltip-trigger",
    children: d,
    ...u
   } = e, c = s.split(" ").join("-").toLocaleLowerCase();
   return (0, t.jsx)(P, {
    ref: n,
    asChild: l,
    onPointerDown: (0, r.f)(a, e => {
     e.defaultPrevented && document.dispatchEvent(new CustomEvent("tooltip.open"))
    }, {
     checkForDefaultPrevented: !1
    }),
    onPointerMove: (0, r.f)(i, e => {
     Y(e) && e.preventDefault()
    }, {
     checkForDefaultPrevented: !1
    }),
    onFocus: (0, r.f)(o, e => {
     (!e.relatedTarget || Y(e) || !e.target.matches(":focus-visible")) && e.preventDefault()
    }, {
     checkForDefaultPrevented: !1
    }),
    "data-testid": c,
    ...u,
    children: l ? (0, t.jsx)(X, {
     children: d
    }) : d
   })
  }),
  q = (0, H.F)({
   base: ["z-[2001]", "pointer-events-none", "flex", "flex-col", "gap-1", "rounded-md", "text-xs", "px-2", "py-1", "bg-inverse", "text-on-inverse", "shadow-md", "font-semibold", "max-w-[320px]", "break-words", "animate-in", "fade-in-0", "zoom-in-95", "data-[state=closed]:animate-out", "data-[state=closed]:fade-out-0", "data-[state=closed]:zoom-out-95", "data-[side=bottom]:slide-in-from-top-2", "data-[side=left]:slide-in-from-right-2", "data-[side=right]:slide-in-from-left-2", "data-[side=top]:slide-in-from-bottom-2"]
  }),
  K = (0, o.forwardRef)((e, r) => {
   let {
    className: n,
    children: o,
    "data-testid": a = "tooltip-content",
    ...i
   } = e, l = a.split(" ").join("-").toLocaleLowerCase();
   return (0, t.jsx)(A, {
    ref: r,
    className: q({
     className: n
    }),
    "data-testid": l,
    ...i,
    children: o
   })
  });
 e.s(["Y", 0, K, "n", 0, ({
  "data-testid": e = "tooltip-portal",
  ...r
 }) => {
  let n = e.split(" ").join("-").toLocaleLowerCase();
  return (0, t.jsx)(z, {
   ...(0, $.M)(),
   "data-testid": n,
   ...r
  })
 }, "g", 0, E, "D", 0, S, "y", 0, U], 105346)
}, 662365, e => {
 "use strict";
 e.s(["f", 0, function(e) {
  return null != e && !1 !== e && "" !== e
 }])
}, 353660, 206141, e => {
 "use strict";
 var t = e.i(119836),
  r = e.i(146524);
 let n = new Set,
  o = !1;

 function a(e) {
  if (e !== o)
   for (let t of (o = e, n)) t()
 }

 function i(e) {
  e.metaKey || e.ctrlKey || e.altKey || (a(!0), document.addEventListener("pointerdown", l, {
   capture: !0,
   once: !0
  }), document.addEventListener("pointermove", l, {
   capture: !0,
   once: !0
  }))
 }

 function l() {
  a(!1)
 }

 function s() {
  let e = (0, r.useRef)(o);
  return (0, r.useEffect)(() => {
   var t;
   return t = () => {
    e.current = o
   }, 0 === n.size && document.addEventListener("keydown", i, {
    capture: !0
   }), n.add(t), () => {
    n.delete(t), 0 === n.size && (document.removeEventListener("keydown", i, {
     capture: !0
    }), document.removeEventListener("pointerdown", l, {
     capture: !0
    }), document.removeEventListener("pointermove", l, {
     capture: !0
    }))
   }
  }, []), e
 }
 e.s(["f", 0, s], 206141), e.s(["f", 0, function(e = {}) {
  let r = s();
  return {
   onFocus: (0, t.f)(e.onFocus, e => {
    e.currentTarget === e.target && r.current && e.currentTarget.setAttribute("data-focus-visible", "")
   }, {
    checkForDefaultPrevented: !1
   }),
   onBlur: (0, t.f)(e.onBlur, e => {
    e.currentTarget === e.target && e.currentTarget.removeAttribute("data-focus-visible")
   }, {
    checkForDefaultPrevented: !1
   })
  }
 }], 353660)
}, 674609, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(348629),
  n = e.i(146524),
  o = e.i(34555),
  a = e.i(475999),
  i = e.i(743443),
  l = e.i(45994),
  s = e.i(962482);
 let d = [];
 var u = e.i(662365),
  c = e.i(197384);
 let f = (0, n.forwardRef)((e, f) => {
  let {
   action: p,
   closeTooltip: b,
   children: g,
   className: v,
   headerClassName: h,
   footerClassName: m,
   description: x,
   isOpen: y = !0,
   onOpenChange: w,
   showOverlay: j = !0,
   title: E,
   Footer: C,
   Header: R,
   "data-testid": T,
   ...S
  } = e, N = T ?? "dialog", P = (0, n.useRef)(null), L = function(...e) {
   return n.useCallback(t => {
    for (let r = 0; r < e.length; r++) {
     let n = e[r];
     "function" == typeof n ? n(t) : n && "object" == typeof n && (n.current = t)
    }
   }, e)
  }(P, f);
  (0, n.useEffect)(() => {
   let e = P.current;
   if (e) {
    let t = t => {
     if ("Tab" !== t.key && 9 !== t.keyCode || d.at(-1) !== e) return;
     let r = e.querySelectorAll(':is(a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select):not(:disabled)'),
      n = r[0],
      o = r[r.length - 1],
      a = document.activeElement;
     if (a === document.body || a?.matches(":disabled")) {
      t.preventDefault(), (t.shiftKey ? o : n)?.focus();
      return
     }
     e.contains(a) && (t.shiftKey ? a === n && (t.preventDefault(), o?.focus()) : a === o && (t.preventDefault(), n?.focus()))
    };
    return d.push(e), document.addEventListener("keydown", t), e.contains(document.activeElement) || e.querySelectorAll(':is(a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select):not(:disabled)')[0]?.focus(), () => {
     document.removeEventListener("keydown", t), d.splice(d.indexOf(e), 1)
    }
   }
  }, [P, y]), (0, n.useEffect)(() => {
   function e(e) {
    "Escape" === e.key && w?.(!1)
   }
   return y && document.addEventListener("keydown", e), () => {
    document.removeEventListener("keydown", e)
   }
  }, [y, w]);
  let k = void 0 === p ? (0, t.jsx)(l.f, {
    "data-testid": `${N}-close`,
    "aria-label": b,
    variant: "ghost",
    onClick: () => {
     w?.(!y)
    },
    children: (0, t.jsx)(r.f, {})
   }) : p,
   D = void 0 === p && b ? (0, t.jsx)(c.f, {
    caption: b,
    side: "bottom",
    children: k
   }) : k;
  return y ? (0, t.jsxs)(s.z, {
   children: [j && (0, t.jsx)(i.f, {
    className: "z-[1000]",
    dimNativeTabs: !0,
    onClick: () => {
     w?.(!1)
    }
   }), (0, t.jsxs)(a.N, {
    "data-testid": `${N}-modal`,
    ref: L,
    ...S,
    className: (0, o.P)("z-[1000]", v),
    children: [(0, u.f)(R) ? (0, t.jsxs)(t.Fragment, {
     children: [R, (0, t.jsx)("div", {
      className: "absolute top-6 right-6",
      children: D
     })]
    }) : (0, t.jsx)(a.s, {
     className: h,
     "data-testid": N,
     title: E,
     description: x,
     action: D
    }), g, (0, u.f)(C) && (0, t.jsx)(a.c, {
     className: m,
     "data-testid": `${N}-footer`,
     children: C
    })]
   })]
  }) : null
 });
 e.s(["f", 0, f], 674609)
}, 197384, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(822749),
  n = e.i(146524),
  o = e.i(105346);
 e.s(["f", 0, function({
  caption: e,
  children: a,
  side: i = "top",
  disabled: l = !1,
  delayDuration: s = 500,
  container: d,
  "data-testid": u = "tooltip",
  open: c,
  onOpenChange: f,
  ephemeral: p = !1,
  sideOffset: b = 8,
  disableHoverableContent: g = !1,
  ...v
 }) {
  let [h, m] = (0, n.useState)(!1);
  if ("tooltip" !== (u = u.split(" ").join("-")) && (u = `${u}-tooltip`), l) return a;
  let x = a;
  if (p && (0, n.isValidElement)(a)) {
   let e = a.props.onMouseEnter,
    t = a.props.onMouseLeave;
   x = (0, n.cloneElement)(a, {
    onMouseEnter: t => {
     m(!0), e?.(t)
    },
    onMouseLeave: e => {
     m(!1), t?.(e)
    }
   })
  }
  return (0, t.jsx)(r.h, {
   disableHoverableContent: g,
   children: (0, t.jsxs)(o.D, {
    delayDuration: s,
    open: p ? h : c,
    onOpenChange: p ? m : f,
    children: [(0, t.jsx)(o.y, {
     "data-testid": `${u}-trigger`,
     asChild: !0,
     children: x
    }), (0, t.jsx)(o.n, {
     ...d ? {
      container: d
     } : {},
     children: (0, t.jsx)(o.Y, {
      sideOffset: b,
      "data-testid": `${u}-content`,
      side: i,
      ...v,
      children: e
     })
    })]
   })
  })
 }])
}, 348629, 6209, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524);
 let n = (0, r.forwardRef)(function(e, r) {
   let {
    children: n,
    size: o = "var(--icon-size, 24px)",
    width: a,
    height: i,
    style: l,
    ...s
   } = e;
   return (0, t.jsx)("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    "aria-hidden": "true",
    viewBox: "0 0 24 24",
    style: {
     ...void 0 !== a || void 0 !== i ? {
      width: a,
      height: i
     } : {
      width: o,
      height: o
     },
     ...l
    },
    ...s,
    ref: r,
    children: (0, t.jsx)("path", {
     strokeLinecap: "round",
     strokeLinejoin: "round",
     d: "m17.25 6.75-10.5 10.5m0-10.5 10.5 10.5"
    })
   })
  }),
  o = (0, r.memo)(n);
 e.s(["f", 0, o], 6209), e.s(["f", 0, o], 348629)
}, 320590, 969476, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524);
 let n = (0, r.forwardRef)(function(e, r) {
   let {
    children: n,
    size: o = "var(--icon-size, 24px)",
    width: a,
    height: i,
    style: l,
    ...s
   } = e;
   return (0, t.jsx)("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    xmlnsXlink: "http://www.w3.org/1999/xlink",
    width: "24px",
    height: "24px",
    viewBox: "0 0 24 24",
    version: 1.1,
    style: {
     ...void 0 !== a || void 0 !== i ? {
      width: a,
      height: i
     } : {
      width: o,
      height: o
     },
     ...l
    },
    ...s,
    ref: r,
    children: (0, t.jsx)("path", {
     stroke: "currentColor",
     fill: "none",
     strokeWidth: 2,
     strokeLinecap: "round",
     strokeLinejoin: "miter",
     strokeOpacity: 1,
     strokeMiterlimit: 4,
     d: "M 16.201172 9 C 16.201172 12.975586 12.975586 16.201172 9 16.201172 C 5.024414 16.201172 1.798828 12.975586 1.798828 9 C 1.798828 5.024414 5.024414 1.798828 9 1.798828 ",
     transform: "matrix(1.333333,0,0,1.333333,0,0)"
    })
   })
  }),
  o = (0, r.memo)(n);
 e.s(["f", 0, o], 969476), e.s(["f", 0, o], 320590)
}]);

//# sourceMappingURL=3m3hy09p0nyql.js.map