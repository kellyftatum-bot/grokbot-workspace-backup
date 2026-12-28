(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 264545, e => {
 "use strict";
 var t = e.i(146524),
  a = e.i(824504),
  r = e.i(291239),
  s = e.i(606214),
  n = e.i(670566);
 let i = new WeakMap;

 function o(e, t) {
  let a = new Set(e),
   r = new Set(t);
  return e === t || a.size === r.size && Array.from(a).every(r.has.bind(r))
 }

 function l(e) {
  return "write" in e
 }
 let c = {},
  {
   read: d,
   write: m
  } = (0, s.g)(null);
 e.s(["f", 0, function(e) {
  var s;
  let {
   atoms: p = [],
   atomFamilies: u = [],
   children: h,
   scope: x,
   name: f
  } = e, b = (0, a.f)(), g = Array.from(p, e => Array.isArray(e) ? e[0] : e);

  function y() {
   return [x ?? function({
    atoms: e = [],
    atomFamilies: t = [],
    parentStore: a,
    name: r
   }) {
    let s = new Set(e),
     o = new Set(t),
     p = i.get(a),
     u = (null == p ? void 0 : p.baseStore) ?? a,
     h = new WeakMap,
     x = new WeakMap,
     f = new WeakMap,
     b = {
      getAtom: v,
      baseStore: u,
      cleanup() {
       for (let e of y) e()
      },
      prepareWriteAtom(e, t, a, r) {
       if (t.read === d && l(t) && l(e) && t.write !== m && b !== a) {
        let {
         write: s
        } = t;
        return e.write = _(t.write.bind(t), a, r), () => {
         e.write = s
        }
       }
      }
     },
     g = function(e) {
      let t = [...(0, n.N)(e.baseStore)],
       a = t[21],
       r = t[22],
       s = t[23],
       i = {};
      t[9] = (e, t) => {
       var a;
       return null == (a = t.unstable_onInit) ? void 0 : a.call(t, o)
      }, t[21] = m(a), t[22] = function(t, a, ...s) {
       let [n, i] = e.getAtom(a), o = e.prepareWriteAtom(n, a, i, e);
       try {
        return r(t, n, ...s)
       } finally {
        null == o || o()
       }
      }, t[23] = m(s), t[24] = ([...e]) => {
       var t;
       let a = [p(e[0], l), p(e[1], c), p(e[2]), u(e[3]), e[4], e[5], (t = e[6], Object.assign({
        get r() {
         return i.r ?? (i.r = h(t.r))
        },
        set r(e) {
         t.r = e
        },
        get c() {
         return i.c ?? (i.c = h(t.c))
        },
        set c(e) {
         t.c = e
        },
        get m() {
         return i.m ?? (i.m = h(t.m))
        },
        set m(e) {
         t.m = e
        },
        get u() {
         return i.u ?? (i.u = h(t.u))
        },
        set u(e) {
         t.u = e
        },
        get f() {
         return t.f
        },
        set f(e) {
         t.f = e
        }
       }, t)), m(e[7]), m(e[8]), e[9], m(e[10]), m(e[11], e => {
        var t, r;
        return t = a[0], r = e,
         function(e, a) {
          return t.get(a) || (t.set(a, r(e, a)), t.get(a))
         }
       }), e[12], e[13], m(e[14]), m(e[15]), m(e[16]), m(e[17]), m(e[18]), m(e[19]), m(e[20]), m(e[21]), m(e[22]), m(e[23]), void 0];
       return a
      };
      let o = (0, n.c)(...t);
      return o;

      function l(t) {
       let a = new WeakMap;
       return function(r) {
        let s = a.get(r);
        if (s) return s;
        let n = t(r);
        if (n) return s = {
         ...n,
         d: p(n.d, function(t) {
          return a => t(e.getAtom(a)[0])
         }),
         p: u(n.p),
         get n() {
          return n.n
         },
         set n(e) {
          n.n = e
         },
         get v() {
          return n.v
         },
         set v(e) {
          n.v = e
         },
         get e() {
          return n.e
         },
         set e(e) {
          n.e = e
         }
        }, a.set(r, s), s
       }
      }

      function c(e) {
       let t = new WeakMap;
       return function(a) {
        let r = t.get(a);
        if (r) return r;
        let s = e(a);
        if (s) return r = {
         ...s,
         d: u(s.d),
         t: u(s.t),
         get u() {
          return s.u
         },
         set u(e) {
          s.u = e
         }
        }, t.set(a, r), s
       }
      }

      function d(t, a) {
       return function(r, ...s) {
        let [n] = e.getAtom(r);
        return (a ? a(t) : t)(n, ...s)
       }
      }

      function m(t, a) {
       return function(r, s, ...n) {
        let [i] = e.getAtom(s);
        return (a ? a(t) : t)(r, i, ...n)
       }
      }

      function p(e, t) {
       let a = {
        get: d(e.get.bind(e), t),
        set: d(e.set.bind(e))
       };
       return "has" in e && (a.has = d(e.has.bind(e))), "delete" in e && (a.delete = d(e.delete.bind(e))), a
      }

      function u(t) {
       return {
        get size() {
         return t.size
        },
        add: d(t.add.bind(t)),
        has: d(t.has.bind(t)),
        clear: t.clear.bind(t),
        forEach: e => t.forEach(d(e)),
        *[Symbol.iterator]() {
         for (let a of t) yield e.getAtom(a)[0]
        }
       }
      }

      function h(t) {
       if (!t) return;
       let a = d(t);
       return a.add = function(a, r) {
        if (void 0 === a) return t.add(void 0, r);
        let [s] = e.getAtom(a);
        return t.add(s, r)
       }, a
      }
     }(b);
    for (let e of (i.set(g, b), s)) h.set(e, [k(e, b), b]);
    let y = new Set;
    for (let e of o) {
     for (let t of e.getParams()) {
      let a = e(t);
      h.has(a) || h.set(a, [k(a, b), b])
     }
     let t = e.unstable_listen(e => {
      "CREATE" !== e.type || h.has(e.atom) ? s.has(e.atom) || h.delete(e.atom) : h.set(e.atom, [k(e.atom, b), b])
     });
     y.add(t)
    }
    return g;

    function v(e, t) {
     var a, r;
     if (h.has(e)) return h.get(e);
     if (t === b) return x.has(e) || x.set(e, [k(e, t), t]), x.get(e);
     let s = t ?? c;
     if (p) {
      if (!(null != (a = f.get(s)) && a.has(e))) {
       let [a, r] = p.getAtom(e, t);
       w(j(a, e, r), e, t, r)
      }
      return f.get(s).get(e)
     }
     return null != (r = f.get(s)) && r.has(e) || w(j(e, e), e), f.get(s).get(e)
    }

    function w(e, t, a, r) {
     let s = a ?? c;
     f.has(s) || f.set(s, new WeakMap), f.get(s).set(t, [e, r].filter(Boolean))
    }

    function j(e, t, a) {
     return t.read !== d ? k(t, a) : e
    }

    function k(e, t) {
     var a, r;
     let s = Object.getOwnPropertyDescriptors(e);
     Object.keys(s).filter(e => ["read", "write", "debugLabel"].includes(e)).forEach(e => s[e].configurable = !0);
     let n = Object.create(Object.getPrototypeOf(e), s);
     return n.originalAtom = e, n.read !== d && (a = e.read.bind(e), r = t, n.read = function(e, t) {
      return a(function(t) {
       let [a] = v(t, r);
       return e(a)
      }, t)
     }), l(n) && l(e) && n.write !== m && (n.write = _(e.write.bind(e), t)), n
    }

    function _(e, t, a = t) {
     return function(r, s, ...n) {
      return e(function(e) {
       let [a] = v(e, t);
       return r(a)
      }, function(e, ...r) {
       let [n] = v(e, t), i = b.prepareWriteAtom(n, e, t, a);
       try {
        return s(n, ...r)
       } finally {
        null == i || i()
       }
      }, ...n)
     }
    }
   }({
    atoms: g,
    atomFamilies: u,
    parentStore: b,
    name: f
   }), function(e) {
    return b !== e.parentStore || !o(g, e.atoms) || !o(u, e.atomFamilies) || x !== e.providedScope
   }]
  }
  let [
   [v, w], j
  ] = (0, t.useState)(y);
  return w({
   atoms: g,
   atomFamilies: u,
   parentStore: b,
   providedScope: x
  }) && (null == (s = i.get(v)) || s.cleanup(), j(y)), (0, r.y)(Array.from(p).filter(Array.isArray), {
   store: v
  }), (0, t.useEffect)(() => {
   var e;
   return null == (e = i.get(v)) ? void 0 : e.cleanup
  }, [v]), (0, t.createElement)(a.g, {
   store: v
  }, h)
 }])
}, 516012, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(453484);
 let r = (0, a.P)("z-[2000]", "transform-gpu", "data-[state=open]:animate-clean-menu-in", "data-[state=closed]:animate-clean-menu-out", "motion-reduce:animate-none", "data-[side=bottom]:origin-top", "data-[side=top]:origin-bottom", "data-[side=left]:origin-right", "data-[side=right]:origin-left"),
  s = (0, a.P)(r, "bg-clean-popover", "border", "border-clean-border", "rounded-lg", "shadow-clean-400", "overflow-hidden", "p-1", "min-w-[9rem]"),
  n = (0, a.F)({
   base: ["relative", "outline-none", "data-[focus-visible]:outline data-[focus-visible]:outline-2", "data-[focus-visible]:-outline-offset-2 data-[focus-visible]:outline-clean-ring", "flex", "items-center", "gap-2", "px-2", "min-h-8", "rounded-md", "[&+&]:mt-0.5", "text-sm", "font-normal", "text-clean-popover-foreground", "cursor-pointer", "select-none", "[--icon-size:1.25em]", "[&:hover:not([data-disabled])]:bg-clean-interaction-hover", "[&[data-highlighted]:not([data-disabled])]:bg-clean-interaction-hover", "data-[focus-visible]:bg-clean-interaction-hover", "[&:active:not([data-disabled])]:bg-clean-interaction-pressed", "data-[disabled]:opacity-50", "data-[disabled]:cursor-not-allowed", "[-webkit-app-region:no-drag]"],
   variants: {
    destructive: {
     true: "text-clean-status-danger-foreground",
     false: ""
    }
   }
  }),
  i = (0, a.P)("flex-1", "truncate"),
  o = (0, a.P)("shrink-0", "text-clean-muted-foreground"),
  l = (0, a.P)("shrink-0", "invisible", "text-clean-popover-foreground", "data-[state=checked]:visible", "[--icon-size:1.25rem]"),
  c = (0, a.P)("shrink-0", "text-clean-popover-foreground", "[--icon-size:1.25rem]", "w-[--icon-size]"),
  d = (0, a.P)("-mx-1", "my-1", "h-px", "bg-clean-border-subtle"),
  m = (0, a.P)("px-2", "py-1.5", "text-sm", "font-normal", "text-clean-muted-foreground", "truncate");
 e.s(["C", 0, -5, "_", 0, m, "S", 0, l, "W", 0, c, "e", 0, n, "T", 0, r, "f", 0, s, "X", 0, d, "o", 0, e => e.split(" ").join("-").toLocaleLowerCase(), "y", 0, ({
  icon: e,
  label: a,
  hint: r,
  trailing: s,
  indicator: n,
  labelRef: l
 }) => (0, t.jsxs)(t.Fragment, {
  children: [e, (0, t.jsx)("span", {
   ref: l,
   "data-label": !0,
   className: i,
   children: a
  }), n, null == r ? null : (0, t.jsx)("span", {
   className: o,
   children: r
  }), s]
 })])
}, 784682, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(51524),
  r = e.i(186209),
  s = e.i(243438),
  n = e.i(667314),
  i = e.i(428118),
  o = e.i(146524),
  l = e.i(453484),
  c = e.i(265655),
  d = e.i(285485),
  m = e.i(353660),
  p = e.i(842312),
  u = e.i(197384),
  h = e.i(39674),
  x = e.i(516012),
  f = e.i(962482);
 let b = n.F,
  g = n.d,
  y = n.A,
  v = () => {},
  w = e => {
   let {
    "data-testid": a = "clean-select-portal",
    ...r
   } = e, s = (0, x.o)(a);
   return (0, t.jsx)(n.z, {
    "data-testid": s,
    ...(0, f.M)(),
    ...r
   })
  },
  j = (0, o.forwardRef)((e, a) => {
   let {
    className: r,
    sideOffset: s = 8,
    position: i = "popper",
    onEscapeKeyDown: o,
    "data-testid": c = "clean-select-content",
    ...d
   } = e, m = (0, x.o)(c);
   return (0, t.jsx)(n.c, {
    ref: a,
    sideOffset: s,
    position: i,
    className: (0, l.P)("min-w-[min(var(--radix-popper-available-width),var(--radix-popper-anchor-width))]", "max-w-[min(30rem,var(--radix-popper-available-width))]", "max-h-[var(--radix-popper-available-height)]", x.f, r),
    "data-testid": m,
    onEscapeKeyDown: e => {
     e.stopPropagation(), o?.(e)
    },
    ...d
   })
  }),
  k = n.n,
  _ = (0, o.forwardRef)((e, r) => {
   let {
    className: s,
    icon: i,
    description: c,
    labelTestId: d,
    descriptionTestId: h,
    children: f,
    onFocus: b,
    onBlur: g,
    onPointerEnter: y,
    onPointerLeave: w,
    "data-testid": j = "clean-select-item",
    ...k
   } = e, _ = (0, x.o)(j), [N, C] = (0, o.useState)(!1), E = (0, m.f)({
    onFocus: e => {
     C(!0), b?.(e)
    },
    onBlur: e => {
     C(!1), g?.(e)
    }
   }), [O, T] = (0, o.useState)(!1), S = (0, o.useRef)(null), P = (0, p.f)(S, [f, c]), A = null == c || "" === c ? (0, t.jsx)(n.s, {
    children: f
   }) : (0, t.jsx)(n.s, {
    children: (0, t.jsxs)("span", {
     className: "flex flex-col items-start gap-1",
     children: [(0, t.jsx)("span", {
      "data-testid": d,
      className: "w-full truncate text-sm",
      children: f
     }), (0, t.jsx)("span", {
      "data-testid": h,
      className: (0, l.P)("w-full truncate text-xs", "text-clean-muted-foreground"),
      children: c
     })]
    })
   });
   return (0, t.jsx)(u.f, {
    caption: f,
    side: "right",
    delayDuration: 0,
    open: (N || O) && P,
    onOpenChange: v,
    children: (0, t.jsx)("div", {
     className: "[&+&]:mt-0.5",
     children: (0, t.jsx)(n.M, {
      ref: r,
      className: (0, x.e)({
       className: (0, l.P)(null != c && "" !== c && "py-2", s)
      }),
      "data-testid": _,
      ...E,
      ...k,
      onPointerEnter: e => {
       T(!0), y?.(e)
      },
      onPointerLeave: e => {
       T(!1), w?.(e)
      },
      children: (0, x.y)({
       icon: i,
       label: A,
       labelRef: S,
       indicator: (0, t.jsx)("span", {
        className: x.W,
        children: (0, t.jsx)(n.j, {
         children: (0, t.jsx)(a.f, {})
        })
       })
      })
     })
    })
   })
  }),
  N = (0, o.forwardRef)((e, a) => {
   let {
    className: r,
    "data-testid": i = "clean-select-scroll-up",
    ...o
   } = e, c = (0, x.o)(i);
   return (0, t.jsx)(n.Z, {
    ref: a,
    className: (0, l.P)("flex", "justify-center", "py-1", "text-clean-muted-foreground", "absolute", "bg-inherit", "top-0", "left-0", "right-0", "z-[2]", r),
    "data-testid": c,
    ...o,
    children: (0, t.jsx)(s.f, {})
   })
  }),
  C = (0, o.forwardRef)((e, a) => {
   let {
    className: s,
    "data-testid": i = "clean-select-scroll-down",
    ...o
   } = e, c = (0, x.o)(i);
   return (0, t.jsx)(n.t, {
    ref: a,
    className: (0, l.P)("flex", "justify-center", "py-1", "text-clean-muted-foreground", "absolute", "bg-inherit", "bottom-0", "left-0", "right-0", "z-[2]", s),
    "data-testid": c,
    ...o,
    children: (0, t.jsx)(r.f, {})
   })
  });
 e.s(["f", 0, function({
  options: e,
  value: a,
  onChange: s,
  open: n,
  defaultOpen: m,
  onOpenChange: x,
  size: f,
  variant: v = "outline",
  disabled: E = !1,
  placeholder: O,
  iconStart: T,
  multiline: S,
  showChevronEnd: P = !0,
  maxVisibleItems: A,
  className: $,
  contentClassName: I,
  "data-testid": R = "clean-select",
  ...M
 }) {
  (0, d.f)(a, e);
  let F = (0, o.useRef)(null),
   L = e.find(e => (0, c.f)(e.value) === (0, c.f)(a))?.label ?? O,
   B = (0, p.f)(F, [L]),
   [z, D] = (0, o.useState)(!1),
   [K, H] = (0, o.useState)(!1),
   [U, q] = (0, o.useState)(!1),
   [X, W] = (0, i.f)({
    prop: n,
    defaultProp: m ?? !1,
    onChange: x
   });
  return (0, t.jsxs)(b, {
   onValueChange: t => {
    let a = e.find(e => (0, c.f)(e.value) === t);
    void 0 !== a && s(a.value)
   },
   open: X,
   onOpenChange: W,
   value: (0, c.f)(a),
   "data-testid": R,
   disabled: E,
   children: [(0, t.jsx)(g, {
    asChild: !0,
    children: (0, t.jsx)(h.T, {
     iconEnd: P && (0, t.jsx)(r.f, {}),
     iconStart: T,
     size: f,
     disabled: E,
     variant: v,
     className: (0, l.P)("!font-regular", $),
     "data-testid": `${R}-trigger`,
     ...M,
     onPointerEnter: () => {
      D(!0), q(!1)
     },
     onPointerLeave: () => D(!1),
     onFocus: e => {
      H(e.currentTarget.matches(":focus-visible")), q(!1)
     },
     onBlur: () => H(!1),
     children: (0, t.jsx)(y, {
      placeholder: O,
      asChild: !0,
      children: (0, t.jsx)("span", {
       className: "truncate",
       children: (0, t.jsx)(u.f, {
        caption: L,
        open: !E && !U && !X && B && (z || K),
        onOpenChange: e => {
         e || q(!0)
        },
        "data-testid": `${R}-value`,
        children: (0, t.jsx)("span", {
         ref: F,
         className: "block truncate",
         "data-testid": `${R}-value`,
         children: L
        })
       })
      })
     })
    })
   }), (0, t.jsx)(w, {
    children: (0, t.jsxs)(j, {
     className: I,
     style: void 0 === A ? void 0 : {
      maxHeight: `min(var(--radix-popper-available-height), calc(${A} * 2rem + 10px))`
     },
     children: [(0, t.jsx)(N, {}), (0, t.jsx)(k, {
      children: e.map(({
       value: e,
       label: a,
       description: r,
       icon: s,
       disabled: n
      }) => {
       let i = !0 === S && null != r && "" !== r;
       return (0, t.jsx)(_, {
        value: (0, c.f)(e),
        disabled: n,
        icon: s,
        description: i ? r : void 0,
        labelTestId: i ? `${R}-item-label-${e}` : void 0,
        descriptionTestId: i ? `${R}-item-label-${e}-description` : void 0,
        "data-testid": `${R}-item-${e}`,
        children: a
       }, e)
      })
     }), (0, t.jsx)(C, {
      "data-testid": `${R}-scroll-down`
     })]
    })
   })]
  })
 }])
}, 842312, e => {
 "use strict";
 var t = e.i(146524);
 e.s(["f", 0, function(e, a = []) {
  let [r, s] = (0, t.useState)(!1);
  return (0, t.useEffect)(() => {
   let t = e.current;
   if (null == t) return;
   let a = () => s(t.scrollWidth > t.clientWidth);
   if (a(), "u" < typeof ResizeObserver) return;
   let r = new ResizeObserver(a);
   return r.observe(t), () => r.disconnect()
  }, a), r
 }])
}, 714758, 942065, 763018, 141576, e => {
 "use strict";
 e.s(["s", () => e$, "P", () => eA, "V", () => eP], 141576);
 var t = e.i(888009),
  a = e.i(824504),
  r = e.i(437086),
  s = e.i(532700),
  n = e.i(124447),
  i = e.i(609311),
  o = e.i(39674),
  l = e.i(784682),
  c = e.i(453484),
  d = e.i(475999),
  m = e.i(716541),
  p = e.i(705147),
  u = e.i(604279),
  h = e.i(638513),
  x = e.i(215435),
  f = e.i(899824),
  b = e.i(832531),
  g = e.i(264545),
  y = e.i(592116),
  v = e.i(146524);

 function w({
  message: e,
  onRetry: a,
  isRetrying: r = !1,
  className: s
 }) {
  let n = (0, y.r)("common");
  return (0, t.jsxs)("div", {
   role: "alert",
   className: (0, c.P)("flex items-center justify-center gap-2 text-sm text-clean-status-danger-foreground", s),
   children: [e, (0, t.jsx)(o.T, {
    variant: "tertiarySubtle",
    size: "sm",
    loading: r,
    onClick: () => a(),
    children: n("try_again")
   })]
  })
 }
 e.s(["f", 0, w], 942065);
 var j = e.i(691260),
  k = e.i(964523),
  _ = e.i(141852),
  N = e.i(938770),
  C = e.i(514887),
  E = e.i(467207),
  O = e.i(52548);

 function T(e) {
  let t = e;
  t = t.split("\n").filter(e => ! function(e) {
   let t = e.trim();
   if (!t.includes("|")) return !1;
   let a = t.replace(/^\|/, "").replace(/\|$/, "").split("|").map(e => e.trim());
   return a.length > 0 && a.every(e => /^:?-{3,}:?$/.test(e))
  }(e)).map(e => {
   var t;
   let a;
   return (a = (t = e).trim()).startsWith("|") && a.endsWith("|") ? a.slice(1, -1).split("|").map(e => e.trim()).join(" | ") : t
  }).join("\n");
  let a = !1;
  t = t.split("\n").filter(e => /^`{3,}/.test(e) ? (a = !a, !1) : !a).join("\n");
  let r = [];
  t = (t = (t = (t = (t = (t = (t = (t = (t = (t = (t = (t = t.replace(/^[ \t]{0,3}(\*{3,}|-{3,}|_{3,})[ \t]*$/gm, e => (r.push(e.trim()), "￾HR￾"))).replace(/^(>\s?)+/gm, "")).replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")).replace(/\[([^\]]+)\]\[[^\]]*\]/g, "$1")).replace(/(\*{3}|_{3})(.+?)\1/g, "$2")).replace(/(\*{2}|_{2})(.+?)\1/g, "$2")).replace(/\*(.+?)\*/g, "$1")).replace(/(^|\s)_(.+?)_(?=\s|$)/gm, "$1$2")).replace(/~~(.+?)~~/g, "$1")).replace(/`([^`]+)`/g, "$1")).replace(/^#{1,4}\s+/gm, "")).replace(/^(\s*)[-*+][ \t]+/gm, "$1  • ");
  let s = 0;
  return (t = t.replace(/￾HR￾/g, () => r[s++] ?? "")).replace(/\\([.!#[\]()\\`*_{}+\->~|])/g, "$1")
 }
 var S = e.i(454865),
  P = e.i(911662);

 function A(e) {
  return e.replace(/&#x([0-9a-fA-F]+);/g, (e, t) => String.fromCharCode(Number.parseInt(t, 16))).replace(/&#([0-9]+);/g, (e, t) => String.fromCharCode(Number.parseInt(t, 10))).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
 }

 function $(e) {
  let t = e.trimStart();
  return "" === t || " " === t ? "empty" : /^(\*{3,}|-{3,}|_{3,})$/.test(t) ? "divider" : t.startsWith("• ") ? "bullet" : "text"
 }

 function I(e) {
  let {
   exportOptions: r,
   enabledBlocks: s,
   speechTagId: n,
   isCanvasEnabled: i
  } = e, o = (0, y.r)("export-modal"), l = (0, a.y)(k.J), d = 1 === l.length, m = d ? l[0] : void 0, p = m?.otid ?? null, u = m?.calendar_meeting_id ?? null, {
   data: h
  } = (0, _.f)({
   speechOtid: p,
   enabled: !i && d && !!p
  }), {
   data: x
  } = (0, b.f)({
   ...(0, N.f)(p),
   enabled: !i && d && !!p
  }), {
   data: f,
   isLoading: g
  } = (0, b.f)({
   ...(0, O.f)(u ?? 0),
   enabled: !i && d && null !== u
  }), {
   data: w
  } = (0, b.f)({
   ...(0, E.f)(p ?? "", n ?? ""),
   enabled: !i && d && !!p && !!n
  }), {
   data: j,
   isLoading: I
  } = (0, b.f)({
   ...(0, C.J)(p),
   enabled: !!i && d && !!p
  }), R = (0, v.useMemo)(() => i && j?.canvas_document ? j.canvas_document.spans.map(e => {
   let t, a = "  ".repeat(e.indent_level ?? 0);
   if ("action_item" === e.kind) {
    let t = A(e.item?.title ?? "");
    return `${a}• ${T(t.trim())}`
   }
   if ("list_item" === e.kind) {
    let t = A(e.body ?? "");
    return `${a}• ${T(t.trim())}`
   }
   let r = A(e.body ?? "").trim(),
    s = (t = r.match(/^`{3,}[^\n]*\n([\s\S]*?)\n`{3,}$/)) ? t[1] : null;
   return null !== s ? s : T(r)
  }).filter(e => e.trim().length > 0).join("\n") : null, [i, j]), M = (0, v.useMemo)(() => ({
   ...r.summary,
   includeOverview: r.summary.includeOverview && s.includes("abstract_summary"),
   includeActionItems: r.summary.includeActionItems && s.includes("action_items"),
   includeInsights: r.summary.includeInsights && s.includes("insights"),
   includeOutlines: r.summary.includeOutlines && s.includes("outline"),
   includeCustomPrompt: r.summary.includeCustomPrompt && s.includes("custom_prompt")
  }), [r.summary, s]), F = (0, v.useMemo)(() => {
   if (!d || !m) return "";
   var e = function(e, t, a, r, s) {
    let n = e.created_at ? (0, S.R)((0, P.f)(e.created_at), "MMMM d, yyyy") : void 0,
     i = r?.calendar_meeting?.participants?.map(e => e.name?.trim() || e.email).filter(e => !!e),
     o = e.speech_outline?.filter(e => !!e.text).map(e => ({
      heading: e.text,
      bullets: function e(t) {
       if (!t) return [];
       let a = [];
       for (let r of t) r.text && a.push(r.text), a.push(...e(r.segments));
       return a
      }(e.segments)
     })),
     l = new Map;
    for (let t of e.topic_matches ?? []) {
     if (!t.topic_name) continue;
     let e = l.get(t.topic_name) ?? [];
     t.text && e.push(t.text), l.set(t.topic_name, e)
    }
    let c = l.size > 0 ? Array.from(l.entries()).map(([e, t]) => ({
      heading: e,
      bullets: t
     })) : void 0,
     d = s?.topic_matches?.map(e => ({
      topicName: e.topic_name,
      text: e.text
     }));
    return {
     speechTitle: e.title ?? void 0,
     speechDate: n,
     attendees: i,
     overview: t ?? null,
     actionItems: a?.filter(e => !!e.text).map(e => ({
      text: e.text,
      assigneeName: e.assignee?.name ?? void 0
     })),
     outlineItems: o,
     insights: c,
     customPromptEntries: d
    }
   }(m, h?.short_summary, x, f, w);
   let t = "";
   if (e.speechTitle && (t += e.speechDate ? `${e.speechTitle} — ${e.speechDate}
` : `${e.speechTitle}
`), e.attendees?.length && (t += `Attendees: ${e.attendees.join(", ")}
`), (e.speechTitle || e.attendees?.length) && (t += "\n"), M.includeOverview && e.overview && (t += `Overview

${T(e.overview)}

`), M.includeActionItems && e.actionItems?.length) {
    for (let a of (t += "Action Items\n\n", e.actionItems)) {
     let e = a.assigneeName ? ` (${a.assigneeName})` : "";
     t += `  • ${a.text}${e}
`
    }
    t += "\n"
   }
   if (M.includeInsights && e.insights?.length)
    for (let a of (t += "Insights\n\n", e.insights)) {
     for (let e of (t += `${a.heading}

`, a.bullets)) t += `  • ${e}
`;
     t += "\n"
    }
   if (M.includeOutlines && e.outlineItems?.length)
    for (let a of (t += "Outlines\n\n", e.outlineItems)) {
     for (let e of (t += `${a.heading}

`, a.bullets)) t += `  • ${e}
`;
     t += "\n"
    }
   if (M.includeCustomPrompt && e.customPromptEntries?.length)
    for (let a of e.customPromptEntries) a.topicName && (t += `${T(a.topicName)}

`), a.text && (t += `${T(a.text)}

`);
   return t
  }, [d, m, h, x, f, w, M]);
  if (i ? I : g) return null;
  if (!d) return (0, t.jsx)("div", {
   className: "flex w-full justify-center items-center py-10",
   children: (0, t.jsx)("p", {
    className: "text-sm",
    children: o("preview.conversationsSelectedNoPreview", {
     count: l.length
    })
   })
  });
  let L = ["pl-2", "pl-6", "pl-10"],
   B = (i ? R ?? "" : F).split("\n");
  return (0, t.jsx)("div", {
   className: "flex flex-col gap-2 p-4 w-full",
   children: (0, t.jsx)("div", {
    className: "flex flex-col gap-1 text-sm",
    "data-testid": "summary-preview-content",
    children: B.map((e, a) => {
     let r = Math.min(Math.floor((e.match(/^( *)/)?.[1].length ?? 0) / 2), 2),
      s = e.trimStart(),
      n = $(e),
      i = a > 0 ? $(B[a - 1]) : "empty",
      o = "empty" !== i && "empty" !== n && i !== n ? "mt-2" : "";
     if ("divider" === n) return (0, t.jsx)("hr", {
      className: (0, c.P)("border-t border-current w-full my-0.5 opacity-30", o)
     }, a);
     if ("bullet" === n) {
      let e = s.slice(2);
      return (0, t.jsxs)("div", {
       className: (0, c.P)("flex gap-2", L[r], o),
       children: [(0, t.jsx)("span", {
        className: "shrink-0",
        children: "•"
       }), (0, t.jsx)("span", {
        children: e
       })]
      }, a)
     }
     return (0, t.jsx)("div", {
      className: o,
      children: s || " "
     }, a)
    })
   })
  })
 }
 var R = e.i(316057),
  M = e.i(491969),
  F = e.i(25278),
  L = e.i(603926),
  B = e.i(642112),
  z = e.i(376217),
  D = e.i(562208),
  K = e.i(909112),
  H = e.i(970932),
  U = e.i(534992),
  q = e.i(847740),
  X = e.i(705296),
  W = e.i(181564),
  G = e.i(834315),
  J = e.i(335387);
 let Q = [{
   blockType: "abstract_summary",
   optionKey: "includeOverview",
   labelKey: "summary.overview"
  }, {
   blockType: "action_items",
   optionKey: "includeActionItems",
   labelKey: "summary.actionItems"
  }, {
   blockType: "insights",
   optionKey: "includeInsights",
   labelKey: "summary.insights"
  }, {
   blockType: "outline",
   optionKey: "includeOutlines",
   labelKey: "summary.outlines"
  }, {
   blockType: "custom_prompt",
   optionKey: "includeCustomPrompt",
   labelKey: "summary.customPrompt"
  }],
  V = "docx";

 function Y(e) {
  let {
   exportOptions: a,
   setExportOptions: r,
   enabledBlocks: s,
   isCanvasEnabled: n
  } = e, i = (0, y.r)("export-modal"), {
   data: o
  } = (0, b.f)((0, H.f)()), l = i("proLabel"), c = !o?.allow_advanced_export, d = (0, v.useMemo)(() => [{
   label: "txt",
   value: "txt"
  }, {
   label: `${V}${c?` ${l}`:""}`,
   value: V
  }, {
   label: `pdf${c?` ${l}`:""}`,
   value: "pdf"
  }], [c, l]), m = 0 === s.length, p = Q.filter(e => s.includes(e.blockType)), u = p.every(e => !a.summary[e.optionKey]);
  return (0, t.jsxs)("div", {
   className: "flex flex-col gap-2 w-full p-4",
   "data-testid": "export-summary-segment",
   children: [(0, t.jsxs)("div", {
    className: "flex justify-between items-center",
    children: [(0, t.jsx)("h1", {
     className: "text-sm font-semibold",
     children: i("sections.summary")
    }), (0, t.jsx)(J.f, {
     "data-testid": "summary-switch",
     checked: a.summary.enabled,
     disabled: m,
     onCheckedChange: e => {
      r(t => ({
       ...t,
       summary: {
        ...t.summary,
        enabled: e
       }
      }))
     }
    })]
   }), m && (0, t.jsx)("div", {
    className: "flex items-center pt-1",
    children: (0, t.jsx)("p", {
     className: "text-sm text-subtle",
     children: i("summary.noSectionsAvailable")
    })
   }), a.summary.enabled && !m && (0, t.jsxs)("div", {
    className: "flex flex-col gap-2",
    children: [(0, t.jsxs)("div", {
     className: "flex items-center justify-between text-subtle",
     children: [(0, t.jsx)("p", {
      className: "text-sm",
      children: i("labels.fileFormat")
     }), (0, t.jsx)(G.f, {
      "data-testid": "summary-format-selector",
      options: d,
      onChange: e => {
       r(t => ({
        ...t,
        summary: {
         ...t.summary,
         format: e
        }
       }))
      },
      placeholder: i("placeholders.selectFormat"),
      value: a.summary.format || "",
      variant: "outlineNeutral",
      version: "legacy",
      size: "sm",
      className: "w-24"
     })]
    }), !n && (0, t.jsxs)("div", {
     className: "flex flex-col gap-1",
     children: [(0, t.jsx)("p", {
      className: "text-sm text-subtle",
      children: i("labels.options")
     }), u && (0, t.jsx)("p", {
      className: "text-sm text-negative",
      children: i("summary.selectAtLeastOneSection")
     }), p.map(e => {
      let s = `summary-export-${e.blockType}`;
      return (0, t.jsxs)("label", {
       htmlFor: s,
       className: "flex gap-2 items-center cursor-pointer",
       children: [(0, t.jsx)(W.r, {
        id: s,
        "data-testid": `${e.optionKey}-checkbox`,
        checked: !!a.summary[e.optionKey],
        onCheckedChange: t => {
         r(a => ({
          ...a,
          summary: {
           ...a.summary,
           [e.optionKey]: t
          }
         }))
        }
       }), (0, t.jsx)("span", {
        className: "text-sm text-subtle",
        children: i(e.labelKey)
       })]
      }, e.blockType)
     })]
    })]
   })]
  })
 }
 var Z = e.i(186209);

 function ee(e) {
  let {
   exportOptions: a,
   setExportOptions: r,
   exportFileFormatOptions: s
  } = e, n = (0, y.r)("export-modal");
  return (0, t.jsxs)("div", {
   className: "flex items-center justify-between text-subtle",
   children: [(0, t.jsx)("p", {
    className: "text-sm",
    children: n("labels.fileFormat")
   }), (0, t.jsx)(G.f, {
    "data-testid": "transcript-format-selector",
    options: s,
    onChange: e => {
     r(t => ({
      ...t,
      transcript: {
       ...t.transcript,
       format: e
      }
     }))
    },
    placeholder: n("placeholders.selectFormat"),
    value: a.transcript.format || "",
    variant: "outlineNeutral",
    version: "legacy",
    size: "sm",
    className: "w-24"
   })]
  })
 }
 var et = e.i(157053);

 function ea(e) {
  let {
   label: a,
   optionName: r,
   hidden: s,
   minNumber: n,
   maxNumber: i,
   exportOptions: o,
   setExportOptions: l
  } = e;
  return s ? null : (0, t.jsxs)("div", {
   className: "flex gap-2 items-center justify-between",
   children: [(0, t.jsx)("p", {
    className: "text-sm text-subtle",
    children: a
   }), (0, t.jsx)(et.f, {
    "data-testid": "export-option-input",
    type: "number",
    className: "w-24",
    value: String(o.transcript[r]),
    onChange: e => {
     let t = e.target.value;
     n && Number(t) < n && (t = String(n)), i && Number(t) > i && (t = String(i)), l(e => ({
      ...e,
      transcript: {
       ...e.transcript,
       [r]: Number(t)
      }
     }))
    }
   })]
  })
 }

 function er(e) {
  let {
   label: a,
   optionName: r,
   hidden: s,
   exportOptions: n,
   setExportOptions: i
  } = e;
  if (s) return null;
  let o = `transcript-export-${String(r)}`;
  return (0, t.jsxs)("label", {
   htmlFor: o,
   className: "flex gap-2 items-center cursor-pointer",
   children: [(0, t.jsx)(W.r, {
    id: o,
    "data-testid": `${r}-checkbox`,
    checked: !!n.transcript[r],
    onCheckedChange: e => {
     i(t => ({
      ...t,
      transcript: {
       ...t.transcript,
       [r]: e
      }
     }))
    }
   }), (0, t.jsx)("span", {
    className: "text-sm text-subtle",
    children: a
   })]
  })
 }

 function es(e) {
  let {
   exportOptions: r,
   setExportOptions: s
  } = e, n = (0, y.r)("export-modal"), i = (0, a.y)(k.T), o = (0, a.y)(k.g), {
   data: l
  } = (0, b.f)((0, H.f)());
  return (0, t.jsxs)("div", {
   className: "flex flex-col gap-1",
   children: [(0, t.jsx)(er, {
    exportOptions: r,
    setExportOptions: s,
    label: n("options.showSpeakerNames"),
    optionName: "showSpeakerNames",
    hidden: r.transcript.combineAllParagraphs
   }), (0, t.jsx)(er, {
    exportOptions: r,
    setExportOptions: s,
    label: n("options.addLineBreaksAutomatically"),
    optionName: "addLineBreaksAutomatically",
    hidden: r.transcript.format !== en.SRT
   }), (0, t.jsx)(er, {
    exportOptions: r,
    setExportOptions: s,
    label: n("options.showTimestamps"),
    optionName: "showTimestamps",
    hidden: r.transcript.combineAllParagraphs || r.transcript.format === en.SRT
   }), (0, t.jsx)(er, {
    exportOptions: r,
    setExportOptions: s,
    label: n("options.showHighlights"),
    optionName: "showHighlights",
    hidden: r.transcript.format === en.SRT || r.transcript.format === en.TXT || r.transcript.format === en.CLIPBOARD || o
   }), (0, t.jsx)(er, {
    exportOptions: r,
    setExportOptions: s,
    label: n("options.showImages"),
    optionName: "showImages",
    hidden: r.transcript.format === en.SRT || r.transcript.format === en.TXT || r.transcript.format === en.CLIPBOARD || o
   }), (0, t.jsx)(er, {
    exportOptions: r,
    setExportOptions: s,
    label: n("options.combineParagraphsOfSameSpeaker"),
    optionName: "combineParagraphsOfSameSpeaker",
    hidden: r.transcript.combineAllParagraphs || r.transcript.format === en.SRT || o
   }), (0, t.jsx)(er, {
    exportOptions: r,
    setExportOptions: s,
    label: n("options.combineAllParagraphs"),
    optionName: "combineAllParagraphs",
    hidden: r.transcript.format === en.SRT || i || o
   }), (0, t.jsx)(er, {
    exportOptions: r,
    setExportOptions: s,
    label: n("options.removeOtterBranding"),
    optionName: "removeOtterBranding",
    hidden: !l?.allow_advanced_export || o
   }), (0, t.jsx)(ea, {
    label: n("options.maxNumberOfLines"),
    optionName: "maxNumberOfLines",
    hidden: r.transcript.format !== en.SRT,
    minNumber: 1,
    maxNumber: 10,
    exportOptions: r,
    setExportOptions: s
   }), (0, t.jsx)(ea, {
    label: n("options.maxCharactersPerLine"),
    optionName: "maxCharactersPerLine",
    hidden: r.transcript.format !== en.SRT,
    minNumber: 5,
    maxNumber: 200,
    exportOptions: r,
    setExportOptions: s
   })]
  })
 }
 let en = {
  TXT: "txt",
  DOCX: "docx",
  PDF: "pdf",
  SRT: "srt",
  CLIPBOARD: "clipboard"
 };

 function ei(e) {
  let {
   exportOptions: r,
   setExportOptions: s,
   isExportSummaryEnabled: n
  } = e, i = (0, y.r)("export-modal"), [o, l] = (0, v.useState)(!0), {
   data: d
  } = (0, b.f)((0, H.f)()), m = (0, a.y)(k.T), p = (0, a.y)(k.g), u = !r.takeaways.enabled && !r.audio.enabled && !r.summary.enabled && !r.screenshots.enabled, h = i("proLabel"), x = (0, v.useMemo)(() => {
   let e = !d?.allow_advanced_export;
   return [...u && !m ? [{
    label: en.CLIPBOARD,
    value: en.CLIPBOARD
   }] : [], {
    label: en.TXT,
    value: en.TXT
   }, {
    label: `${en.DOCX}${e?` ${h}`:""}`,
    value: en.DOCX
   }, {
    label: `${en.PDF}${e?` ${h}`:""}`,
    value: en.PDF
   }, ...p ? [] : [{
    label: `${en.SRT}${e?` ${h}`:""}`,
    value: en.SRT
   }]]
  }, [u, d, m, p, h]);
  return m || p ? (0, t.jsxs)("div", {
   className: "flex flex-col gap-2 w-full p-4",
   "data-testid": "export-transcript-segment",
   children: [(0, t.jsx)("h1", {
    className: (0, c.P)("font-semibold", n ? "text-sm" : "text-lg"),
    children: i(p ? "sections.highlights" : "sections.transcript")
   }), (0, t.jsx)(ee, {
    exportOptions: r,
    setExportOptions: s,
    exportFileFormatOptions: x
   }), (0, t.jsx)(es, {
    exportOptions: r,
    setExportOptions: s
   })]
  }) : (0, t.jsxs)("div", {
   className: "flex flex-col gap-2 w-full p-4",
   "data-testid": "export-transcript-segment",
   children: [(0, t.jsxs)("div", {
    className: "flex justify-between items-center",
    children: [(0, t.jsx)("h1", {
     className: (0, c.P)("font-semibold", n ? "text-sm" : "text-lg"),
     children: i("sections.transcript")
    }), (0, t.jsx)(J.f, {
     "data-testid": "transcript-switch",
     checked: r.transcript.enabled,
     onCheckedChange: e => {
      s(t => ({
       ...t,
       transcript: {
        ...t.transcript,
        enabled: e
       }
      }))
     }
    })]
   }), r.transcript.enabled && (0, t.jsxs)("div", {
    className: "flex flex-col gap-2",
    children: [(0, t.jsx)(ee, {
     exportOptions: r,
     setExportOptions: s,
     exportFileFormatOptions: x
    }), r.transcript.format === en.CLIPBOARD && (r.takeaways.enabled || r.audio.enabled || r.summary.enabled || r.screenshots.enabled) ? (0, t.jsx)("div", {
     className: "flex items-center justify-center p-4",
     children: (0, t.jsx)("p", {
      className: "text-sm text-negative",
      children: i("errors.pleaseSelectFormat")
     })
    }) : n ? (0, t.jsxs)("div", {
     className: "flex flex-col gap-2",
     children: [(0, t.jsx)("p", {
      className: "text-sm text-subtle",
      children: i("labels.options")
     }), (0, t.jsx)(es, {
      exportOptions: r,
      setExportOptions: s
     })]
    }) : (0, t.jsxs)(t.Fragment, {
     children: [(0, t.jsxs)("button", {
      className: "flex items-center justify-between text-subtle",
      onClick: () => l(e => !e),
      children: [(0, t.jsx)("p", {
       className: "text-sm",
       children: i("labels.moreOptions")
      }), (0, t.jsx)(Z.f, {
       size: 36,
       className: (0, c.P)(o && "rotate-180", "transition-transform duration-200")
      })]
     }), o && (0, t.jsx)(es, {
      exportOptions: r,
      setExportOptions: s
     })]
    })]
   })]
  })
 }
 var eo = e.i(472293),
  el = e.i(75190),
  ec = e.i(554190),
  ed = e.i(427907);
 let em = Intl.DateTimeFormat().resolvedOptions().timeZone;
 async function ep({
  exportOptions: e,
  enabledBlocks: t,
  speechOtids: a,
  formats: r,
  fileName: s,
  toastMessages: n
 }) {
  let i = await eo.oC({
   query: {
    speaker_names: e.transcript.showSpeakerNames,
    speaker_timestamps: e.transcript.showTimestamps,
    inline_pictures: e.transcript.showImages,
    merge_same_speaker_segments: e.transcript.combineParagraphsOfSameSpeaker,
    show_highlights: e.transcript.showHighlights,
    monologue: e.transcript.combineAllParagraphs,
    highlight_only: !1,
    time_zone: em,
    branding: !e.transcript.removeOtterBranding,
    advanced_srt: e.transcript.format === en.SRT,
    max_lines: e.transcript.maxNumberOfLines,
    char_per_line: e.transcript.maxCharactersPerLine,
    annotations: e.takeaways.enabled,
    include_overview: !e.summary.enabled || e.summary.includeOverview && t.includes("abstract_summary"),
    include_action_items: !e.summary.enabled || e.summary.includeActionItems && t.includes("action_items"),
    include_insights: !e.summary.enabled || e.summary.includeInsights && t.includes("insights"),
    include_outlines: !e.summary.enabled || e.summary.includeOutlines && t.includes("outline"),
    include_custom_prompt: !!e.summary.enabled && e.summary.includeCustomPrompt && t.includes("custom_prompt")
   },
   body: {
    speech_otid_list: a.join(","),
    formats: r.join(",")
   }
  });
  if (i.error) return (0, f.z)((0, x.o$)({
   ErrorType: "bulkExportFailed",
   Data: i.error?.message
  })), e$(n.exportError), !1;
  let o = 1 === a.length && function(e) {
   if (!(e instanceof Blob)) return !1;
   let t = e.type.split(";")[0]?.trim().toLowerCase() ?? "";
   return "" !== t && "application/json" !== t && "text/json" !== t
  }(i.data);
  if (o) {
   let e = URL.createObjectURL(i.data);
   (0, ec.y)(e, s)
  }
  return {
   downloadedInline: o
  }
 }
 async function eu({
  speechOtid: e,
  fileName: t,
  toastMessages: a
 }) {
  let r = await eo.oY({
   query: {
    otid: e
   }
  });
  if (r.error) return void e$(a.exportError);
  let {
   url: s
  } = (0, ec.P)(r.data ?? "");
  (0, ec.y)(s, t)
 }
 async function eh({
  downloadUrl: e,
  fileName: t,
  toastMessages: a
 }) {
  let r = (0, ed.$)(e);
  if (!r) return void e$(a.exportError);
  let s = await fetch(r);
  if (!s.ok) return void e$(a.exportError);
  let n = await s.blob(),
   i = URL.createObjectURL(n);
  (0, ec.y)(i, t)
 }
 async function ex({
  exportOptions: e,
  speechOtid: t,
  fileName: a,
  transcript: r,
  toastMessages: s
 }) {
  switch (e.transcript.format) {
   case en.CLIPBOARD:
    (0, el.y)(r), eA(s.transcriptCopiedToClipboard);
    break;
   case en.TXT: {
    let {
     url: e
    } = (0, ec.P)(r);
    (0, ec.y)(e, a), eA(s.exporting);
    break
   }
   case en.PDF: {
    let r = await eo.iv({
     query: {
      otid: t,
      speaker_names: e.transcript.showSpeakerNames ? "1" : "0",
      speaker_timestamps: e.transcript.showTimestamps ? "1" : "0",
      inline_pictures: e.transcript.showImages ? "1" : "0",
      merge_same_speaker_segments: e.transcript.combineParagraphsOfSameSpeaker ? "1" : "0",
      show_highlights: e.transcript.showHighlights ? "1" : "0",
      monologue: e.transcript.combineAllParagraphs ? "1" : "0",
      highlight_only: "0",
      time_zone: em,
      branding: !e.transcript.removeOtterBranding
     }
    });
    if (r.error) return void e$(s.exportError);
    let n = URL.createObjectURL(r.data);
    (0, ec.y)(n, a), eA(s.exporting);
    break
   }
   case en.DOCX: {
    let r = await eo.Ot({
     query: {
      otid: t,
      speaker_names: e.transcript.showSpeakerNames ? "1" : "0",
      speaker_timestamps: e.transcript.showTimestamps ? "1" : "0",
      inline_pictures: e.transcript.showImages ? "1" : "0",
      merge_same_speaker_segments: e.transcript.combineParagraphsOfSameSpeaker ? "1" : "0",
      show_highlights: e.transcript.showHighlights ? "1" : "0",
      monologue: e.transcript.combineAllParagraphs ? "1" : "0",
      highlight_only: "0",
      time_zone: em,
      branding: !e.transcript.removeOtterBranding
     }
    });
    if (r.error) return void e$(s.exportError);
    let n = URL.createObjectURL(r.data);
    (0, ec.y)(n, a), eA(s.exporting);
    break
   }
   case en.SRT: {
    let r = await eo.u$({
     query: {
      otid: t,
      speaker_names: e.transcript.showSpeakerNames ? "1" : "0",
      format: "srt",
      advanced_srt: "1",
      max_lines: e.transcript.maxNumberOfLines,
      char_per_line: e.transcript.maxCharactersPerLine
     }
    });
    if (r.error) return void e$(s.exportError);
    let n = new Blob([r.data], {
      type: "text/plain"
     }),
     i = URL.createObjectURL(n);
    (0, ec.y)(i, a), eA(s.exporting)
   }
  }
 }
 async function ef({
  exportOptions: e,
  speechOtid: t,
  dropboxAccountID: a,
  toastMessages: r
 }) {
  switch (e.transcript.format) {
   case en.TXT:
    if ((await eo.Qa({
      body: {
       speaker_names: e.transcript.showSpeakerNames,
       speaker_timestamps: e.transcript.showTimestamps,
       merge_same_speaker_segments: e.transcript.combineParagraphsOfSameSpeaker,
       highlight_only: !1,
       dropbox_account_id: a,
       otids: t,
       branding: !e.transcript.removeOtterBranding
      }
     })).error) return void e$(r.exportError);
    eA(r.transcriptExportedToDropbox);
    break;
   case en.PDF:
    if ((await eo.Jh({
      body: {
       dropbox_account_id: a,
       otids: t,
       speaker_names: e.transcript.showSpeakerNames,
       speaker_timestamps: e.transcript.showTimestamps,
       inline_pictures: e.transcript.showImages,
       merge_same_speaker_segments: e.transcript.combineParagraphsOfSameSpeaker,
       show_highlights: e.transcript.showHighlights,
       highlight_only: !1,
       monologue: e.transcript.combineAllParagraphs,
       branding: !e.transcript.removeOtterBranding
      }
     })).error) return void e$(r.exportError);
    eA(r.transcriptExportedToDropbox);
    break;
   case en.DOCX:
    if ((await eo.Xs({
      body: {
       dropbox_account_id: a,
       otids: t,
       speaker_names: e.transcript.showSpeakerNames,
       speaker_timestamps: e.transcript.showTimestamps,
       inline_pictures: e.transcript.showImages,
       merge_same_speaker_segments: e.transcript.combineParagraphsOfSameSpeaker,
       show_highlights: e.transcript.showHighlights,
       highlight_only: !1,
       monologue: e.transcript.combineAllParagraphs,
       branding: !e.transcript.removeOtterBranding
      }
     })).error) return void e$(r.exportError);
    eA(r.transcriptExportedToDropbox);
    break;
   case en.SRT:
    if ((await eo.SW({
      body: {
       dropbox_account_id: a,
       otids: t,
       speaker_names: e.transcript.showSpeakerNames,
       advanced_srt: !0,
       max_lines: e.transcript.maxNumberOfLines,
       char_per_line: e.transcript.maxCharactersPerLine,
       branding: !e.transcript.removeOtterBranding
      }
     })).error) return void e$(r.exportError);
    eA(r.transcriptExportedToDropbox)
  }
 }
 async function eb({
  exportOptions: e,
  speechOtid: t,
  fileName: a,
  transcript: r,
  toastMessages: s
 }) {
  switch (e.transcript.format) {
   case en.CLIPBOARD:
    (0, el.y)(r), eA(s.transcriptCopiedToClipboard);
    break;
   case en.TXT: {
    let {
     url: e
    } = (0, ec.P)(r);
    (0, ec.y)(e, a), eA(s.exporting);
    break
   }
   case en.PDF: {
    let r = await eo.iv({
     query: {
      otid: t,
      speaker_names: e.transcript.showSpeakerNames ? "1" : "0",
      speaker_timestamps: e.transcript.showTimestamps ? "1" : "0",
      inline_pictures: "0",
      merge_same_speaker_segments: "0",
      show_highlights: "0",
      monologue: "0",
      highlight_only: "1",
      time_zone: em,
      branding: !e.transcript.removeOtterBranding
     }
    });
    if (r.error) return void e$(s.exportError);
    let n = URL.createObjectURL(r.data);
    (0, ec.y)(n, a), eA(s.exporting);
    break
   }
   case en.DOCX: {
    let r = await eo.Ot({
     query: {
      otid: t,
      speaker_names: e.transcript.showSpeakerNames ? "1" : "0",
      speaker_timestamps: e.transcript.showTimestamps ? "1" : "0",
      inline_pictures: "0",
      merge_same_speaker_segments: "0",
      show_highlights: "0",
      monologue: "0",
      highlight_only: "1",
      time_zone: em,
      branding: !e.transcript.removeOtterBranding
     }
    });
    if (r.error) return void e$(s.exportError);
    let n = URL.createObjectURL(r.data);
    (0, ec.y)(n, a), eA(s.exporting)
   }
  }
 }

 function eg(e) {
  return e.some(e => {
   if (!e.can_comment) return !1;
   if (e.annotations?.length > 0) return !0;
   let t = e.speech_metadata;
   return (t?.highlights ?? 0) + (t?.comments ?? 0) + (t?.action_items ?? 0) + (t?.text_notes ?? 0) > 0
  })
 }
 let ey = "export_screenshots";

 function ev({
  experimentEnabled: e,
  speeches: t
 }) {
  return e && t.some(e => (e.images?.length ?? 0) > 0 || (e.hasPhotos ?? 0) > 0)
 }
 var ew = e.i(651543),
  ej = e.i(778733),
  ek = e.i(319524);
 let e_ = "u" > typeof navigator && navigator.platform.indexOf("Win") > -1 ? "\r\n" : "\n",
  eN = "Transcribed by https://otter.ai",
  eC = "Unknown Speaker";

 function eE(e, t, a) {
  if (!t && !a) return eC;
  let r = e.speakers?.find(e => e.id === t);
  return r?.speaker_name ? r.speaker_name : a ? `Speaker ${a}` : eC
 }

 function eO(e, t = {}) {
  if (!e?.transcripts || !(0, X.p)(e.transcripts)) return "";
  let a = "",
   r = null;
  return e.transcripts.forEach((s, n, i) => {
   if (!0 === t.monologue) {
    a += `${s.transcript} `, n === i.length - 1 && (a += `${e_}${e_}`);
    return
   }
   if (!0 === t.mergeSpeakers) {
    if (null !== r && s.speaker_id && r === s.speaker_id) {
     a += `${s.transcript}${e_}${e_}`;
     return
    }
    r = s.speaker_id
   }
   if (!0 === t.speakers) {
    let t = eE(e, s.speaker_id, s.speaker_model_label);
    a += `${t}  `
   }
   if (!0 === t.timestamps) {
    let t = s.start_offset / 16e3,
     {
      timecode_offset: r
     } = e,
     n = null != r;
    n && (t += r / 1e3), a += `${(0,ek.u)(t,n)}  `
   }(!0 === t.speakers || !0 === t.timestamps) && (a += `${e_}`), a += `${s.transcript}${e_}${e_}`
  }), !0 !== t.removeBranding && (a += `${eN}${e_}`), a
 }

 function eT(e, t = {}) {
  if (!e?.transcripts) return "";
  let a = [];
  for (let r = 0, s = e.transcripts.length; r < s; r++) {
   let s = e.transcripts[r],
    n = eE(e, s.speaker_id, s.speaker_model_label),
    i = "",
    o = "",
    l = !0;
   for (let r = 0, c = s.alignment.length; r < c; r++) {
    let c = s.alignment[r];
    if (!c) continue;
    let d = (0, ew.h)(s.start_offset, c.start),
     m = (0, ew.h)(s.start_offset, c.end);
    if ((0, ew.p)({
      currBubble: s,
      annotations: e.annotations
     }).some(e => d <= e.end && m >= e.start)) {
     if (l) {
      if (t.speakers && n && (o += n), t.timestamps) {
       let t = s.start_offset / 16e3 + c.start,
        {
         timecode_offset: a
        } = e,
        r = null != a;
       r && (t += a / 1e3), o += ` ${(0,ek.u)(t,r)}`
      }
      o.length > 0 && (a.push(o), o = ""), l = !1
     }
     i.length > 0 && (i += " "), i += c.word
    } else i.length > 0 && (a.push(i), i = "", l = !0)
   }
   i.length > 0 && a.push(i)
  }
  return a.push(`${eN}${e_}`), a.join(`${e_}${e_}`)
 }

 function eS(e) {
  try {
   (0, ej.O)(ej.H.PURCHASE_PLAN_UPGRADE_ANALYTICS, e, !0)
  } catch {}
 }

 function eP(e) {
  let {
   exportOptions: t,
   enabledBlocks: r,
   fileName: s,
   speeches: n,
   onClose: i
  } = e, o = (0, y.r)("export-modal"), {
   data: l
  } = (0, b.f)((0, H.f)()), {
   data: c
  } = (0, b.f)((0, U.G)()), d = (0, z.d)(), m = (0, a.y)(k.g), {
   data: p,
   isLoading: u
  } = (0, b.f)((0, K.g)(n[0]?.otid, {
   enabled: 1 === n.length && !!n[0],
   refetchOnMount: !!m && "always"
  })), h = 1 !== n.length || u ? null : p ?? n[0], g = h && (null === h.download_url || !1 === h.audio_enabled) ? [h] : [], w = (0, v.useMemo)(() => {
   if (1 !== n.length) return "";
   let e = {
    speakers: t.transcript.showSpeakerNames,
    timestamps: t.transcript.showTimestamps,
    mergeSpeakers: t.transcript.combineParagraphsOfSameSpeaker,
    monologue: t.transcript.combineAllParagraphs,
    removeBranding: t.transcript.removeOtterBranding
   };
   if (!(0, X.p)(n[0].transcripts) && u && !p) return o("fetchingTranscript");
   let a = (0, X.p)(n[0].transcripts) ? n[0] : p;
   return m ? eT(p, {
    speakers: t.transcript.showSpeakerNames,
    timestamps: t.transcript.showTimestamps
   }) : eO(a, e)
  }, [m, n, t.transcript, u, p]), j = (0, v.useMemo)(() => {
   if (l?.allow_advanced_export) return !1;
   let e = t.transcript.enabled && t.transcript.format !== en.TXT && t.transcript.format !== en.CLIPBOARD,
    a = t.summary.enabled && "txt" !== t.summary.format;
   return e || a
  }, [l, t]), _ = (0, v.useCallback)(() => {
   let e = (0, x.Mu)({
    UpgradePlanType: x.c.premium,
    PremiumFeature: x.wM.allowAdvancedExport,
    PremiumSubFeature: x.WT.fileFormats,
    LimitStatus: x.kZ.limitReached,
    UpgradeTrigger: x.wR.featureInteraction
   });
   (0, f.z)(e), eS(e.properties);
   {
    let e = (0, B.z)(),
     t = `${D.H.PURCHASE_PRO_PLAN}?utm_content=${e}`;
    window.open(t, "_blank")
   }
   i()
  }, [i]), N = (0, v.useMemo)(() => ({
   exporting: o("toasts.exporting"),
   transcriptCopiedToClipboard: o("toasts.transcriptCopiedToClipboard"),
   transcriptExportedToDropbox: o("toasts.transcriptExportedToDropbox"),
   exportError: o("errors.exportError")
  }), [o]);
  return {
   handleExport: async function() {
    if (0 === n.length) return;
    let e = [t.transcript.enabled, t.summary.enabled, t.audio.enabled, t.takeaways.enabled, t.screenshots.enabled].filter(Boolean).length;
    if (j) return void _();
    if (i(), e > 1 || n.length > 1 || t.summary.enabled || t.screenshots.enabled) {
     let e = [],
      a = t.transcript.enabled && t.transcript.format === en.CLIPBOARD;
     t.transcript.enabled && !a && e.push(t.transcript.format), t.summary.enabled && e.push(`summary_${t.summary.format}`), t.audio.enabled && e.push(t.audio.format), t.screenshots.enabled && e.push("screenshots");
     let i = !1;
     (e.length > 0 || t.takeaways.enabled) && (i = await ep({
      exportOptions: t,
      enabledBlocks: r,
      speechOtids: n.map(e => e.otid),
      formats: e,
      fileName: s,
      toastMessages: N
     }));
     let l = a && 1 === n.length;
     l && await ex({
      exportOptions: t,
      speechOtid: n[0].otid,
      fileName: s,
      transcript: w,
      toastMessages: N
     }), t.takeaways.enabled && t.screenshots.enabled && 1 === n.length && i && await eu({
      speechOtid: n[0].otid,
      fileName: `${s.replace(/\.[^./]+$/,"")}.txt`,
      toastMessages: N
     }), (i || l) && eA(n.length > 1 || i && !i.downloadedInline ? o("toasts.exportInProgress") : o("toasts.exporting"));
     return
    }
    if (t.takeaways.enabled) {
     await eu({
      speechOtid: n[0].otid,
      fileName: s,
      toastMessages: N
     }), eA(o("toasts.exportingHighlightsAndComments"));
     return
    }
    if (t.audio.enabled) {
     let {
      download_url: e
     } = await d.ensureQueryData((0, K.g)(n[0].otid)).catch(() => n[0]);
     return e ? (await eh({
      downloadUrl: e,
      fileName: s,
      toastMessages: N
     }), void eA(o("toasts.exportingAudio"))) : void e$(o("errors.exportError"))
    }
    t.transcript.enabled && await ex({
     exportOptions: t,
     speechOtid: n[0].otid,
     fileName: s,
     transcript: w,
     toastMessages: N
    })
   },
   handleExportToDropbox: async function() {
    if (0 === n.length) return;
    if (j) return void _();
    i();
    let e = c?.user?.synced_accounts?.find(e => e.source === q.q.DROPBOX);
    await ef({
     exportOptions: t,
     speechOtid: n[0].otid,
     dropboxAccountID: e?.dropbox_account_id,
     toastMessages: N
    })
   },
   handleExportHighlightsOnly: async function() {
    if (0 !== n.length) {
     if (j) return void _();
     i(), await eb({
      exportOptions: t,
      speechOtid: n[0].otid,
      fileName: s,
      transcript: w,
      toastMessages: N
     })
    }
   },
   transcript: w,
   noAudioSpeeches: g
  }
 }

 function eA(e) {
  (0, R.a)((0, t.jsx)(M.r, {
   icon: (0, t.jsx)(F.f, {
    size: 24
   }),
   description: e,
   altText: e
  }))
 }

 function e$(e) {
  let a = e ?? "An error occurred while exporting";
  (0, R.a)((0, t.jsx)(M.r, {
   icon: (0, t.jsx)(L.f, {
    size: 24
   }),
   description: a,
   altText: a
  }))
 }

 function eI(e) {
  let {
   exportOptions: r,
   hideHeader: s
  } = e, n = (0, y.r)("export-modal"), i = (0, a.y)(k.J), o = (0, a.y)(k.g), {
   transcript: l,
   noAudioSpeeches: c
  } = eP({
   exportOptions: r,
   enabledBlocks: [],
   fileName: "",
   speeches: i,
   onClose: () => {}
  }), d = (0, v.useMemo)(() => r.audio.enabled && c.length > 0, [r.audio.enabled, c]);
  return "srt" === r.transcript.format ? (0, t.jsx)(eR, {
   label: n("preview.previewNotAvailableForSrt")
  }) : i.length > 1 ? (0, t.jsxs)("div", {
   className: "flex flex-col gap-2 p-4 w-full",
   children: [d && (0, t.jsx)("div", {
    className: "bg-white border border-palette-gray-300 rounded-lg p-4",
    children: (0, t.jsxs)("div", {
     className: "flex flex-col gap-2",
     children: [(0, t.jsx)("div", {
      className: "text-negative font-semibold",
      children: n("warnings.warningLabel")
     }), (0, t.jsx)("div", {
      className: "text-sm text-palette-gray-700",
      children: n("warnings.noAudioForConversations", {
       count: c.length
      })
     }), (0, t.jsx)("ul", {
      className: "list-disc list-inside ml-2 text-sm text-palette-gray-700",
      children: c.map(e => (0, t.jsx)("li", {
       children: e.title ?? n("defaultTitle")
      }, e.otid))
     }), (0, t.jsx)("div", {
      className: "text-sm text-palette-gray-600 mt-2",
      children: n("warnings.clickExportOrTryAgain")
     })]
    })
   }), (0, t.jsx)(eR, {
    label: n("preview.conversationsSelectedNoPreview", {
     count: i.length
    })
   })]
  }) : (0, t.jsxs)("div", {
   className: "flex flex-col gap-2 p-4 w-full",
   children: [!s && (0, t.jsx)("div", {
    className: "flex w-full py-2",
    children: (0, t.jsx)("h1", {
     className: "font-semibold",
     children: o ? n("sections.highlightsPreview") : n("sections.transcriptPreview")
    })
   }), (0, t.jsx)("div", {
    className: "w-full",
    children: (0, t.jsx)("div", {
     "data-testid": "export-modal-preview-text",
     className: "text-sm whitespace-pre-wrap support-hebrew-arabic",
     children: l
    })
   })]
  })
 }

 function eR({
  label: e
 }) {
  return (0, t.jsx)("div", {
   className: "flex w-full justify-center items-center py-10",
   children: (0, t.jsx)("p", {
    className: "text-sm",
    children: e
   })
  })
 }
 e.s(["j", 0, eO, "o", 0, eT, "M", 0, eS], 763018);
 var eM = e.i(954720),
  eF = e.i(717579),
  eL = e.i(516772),
  eB = e.i(200004),
  ez = e.i(546691),
  eD = e.i(490784);
 let eK = [{
  blockType: "abstract_summary",
  optionKey: "includeOverview",
  labelKey: "summary.overview"
 }, {
  blockType: "action_items",
  optionKey: "includeActionItems",
  labelKey: "summary.actionItems"
 }, {
  blockType: "insights",
  optionKey: "includeInsights",
  labelKey: "summary.insights"
 }, {
  blockType: "outline",
  optionKey: "includeOutlines",
  labelKey: "summary.outlines"
 }, {
  blockType: "custom_prompt",
  optionKey: "includeCustomPrompt",
  labelKey: "summary.customPrompt"
 }];

 function eH({
  title: e,
  switchTestId: a,
  checked: r,
  disabled: s,
  onCheckedChange: n,
  testId: i,
  children: o
 }) {
  return (0, t.jsxs)("div", {
   className: "flex flex-col gap-3 px-4 py-3",
   "data-testid": i,
   children: [(0, t.jsxs)("div", {
    className: "flex min-h-6 items-center justify-between gap-4",
    children: [(0, t.jsx)("h3", {
     className: "font-semibold text-clean-popover-foreground text-sm",
     children: e
    }), n && (0, t.jsx)(J.f, {
     variant: "clean",
     "aria-label": e,
     "data-testid": a,
     checked: r,
     disabled: s,
     onCheckedChange: n
    })]
   }), o]
  })
 }

 function eU({
  label: e,
  children: a
 }) {
  return (0, t.jsxs)("div", {
   className: "flex items-center justify-between gap-4 text-sm text-clean-muted-foreground",
   children: [(0, t.jsx)("span", {
    children: e
   }), a]
  })
 }

 function eq({
  options: e,
  value: a,
  onChange: r,
  testId: s
 }) {
  let n = (0, y.r)("export-modal");
  return (0, t.jsx)(eU, {
   label: n("labels.fileFormat"),
   children: (0, t.jsx)(l.f, {
    "data-testid": s,
    "aria-label": n("labels.fileFormat"),
    size: "sm",
    className: "w-28",
    options: e,
    value: a,
    onChange: r,
    placeholder: n("placeholders.selectFormat")
   })
  })
 }

 function eX({
  id: e,
  label: a,
  checked: r,
  testId: s,
  onCheckedChange: n
 }) {
  return (0, t.jsxs)("label", {
   htmlFor: e,
   className: "flex cursor-pointer items-center gap-2 text-sm text-clean-popover-foreground",
   children: [(0, t.jsx)(eB._, {
    id: e,
    "data-testid": s,
    checked: r,
    onCheckedChange: e => n(!0 === e)
   }), a]
  })
 }

 function eW({
  exportOptions: e,
  setExportOptions: a,
  enabledBlocks: r,
  isCanvasEnabled: s
 }) {
  let n = (0, y.r)("export-modal"),
   {
    data: i
   } = (0, b.f)((0, H.f)()),
   o = i?.allow_advanced_export ? "" : ` ${n("proLabel")}`,
   l = 0 === r.length,
   c = eK.filter(e => r.includes(e.blockType)),
   d = c.every(t => !e.summary[t.optionKey]),
   m = e => a(t => ({
    ...t,
    summary: {
     ...t.summary,
     ...e
    }
   }));
  return (0, t.jsxs)(eH, {
   title: n("sections.summary"),
   testId: "export-summary-segment",
   switchTestId: "summary-switch",
   checked: e.summary.enabled,
   disabled: l,
   onCheckedChange: e => m({
    enabled: e
   }),
   children: [l && (0, t.jsx)("p", {
    className: "text-sm text-clean-muted-foreground",
    children: n("summary.noSectionsAvailable")
   }), e.summary.enabled && !l && (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)(eq, {
     testId: "summary-format-selector",
     options: [{
      label: "txt",
      value: "txt"
     }, {
      label: `${V}${o}`,
      value: "docx"
     }, {
      label: `pdf${o}`,
      value: "pdf"
     }],
     value: e.summary.format,
     onChange: e => m({
      format: e
     })
    }), !s && (0, t.jsxs)("div", {
     className: "flex flex-col gap-2",
     children: [(0, t.jsx)("p", {
      className: "text-sm text-clean-muted-foreground",
      children: n("labels.options")
     }), d && (0, t.jsx)("p", {
      className: "text-sm text-clean-status-danger-foreground",
      children: n("summary.selectAtLeastOneSection")
     }), c.map(a => (0, t.jsx)(eX, {
      id: `summary-export-${a.blockType}`,
      testId: `${a.optionKey}-checkbox`,
      label: n(a.labelKey),
      checked: !!e.summary[a.optionKey],
      onCheckedChange: e => m({
       [a.optionKey]: e
      })
     }, a.blockType))]
    })]
   })]
  })
 }

 function eG({
  exportOptions: e,
  setExportOptions: r
 }) {
  let s = (0, y.r)("export-modal"),
   n = (0, a.y)(k.J),
   i = !eg(n),
   o = !i && e.takeaways.enabled;
  return (0, t.jsxs)(eH, {
   title: s("sections.highlightsAndComments"),
   testId: "export-takeaways-segment",
   switchTestId: "takeaways-switch",
   checked: o,
   disabled: i,
   onCheckedChange: e => r(t => ({
    ...t,
    takeaways: {
     ...t.takeaways,
     enabled: e
    }
   })),
   children: [o && (0, t.jsx)(eq, {
    testId: "takeaways-format-selector",
    options: [{
     label: "txt",
     value: "txt"
    }],
    value: e.takeaways.format,
    onChange: e => r(t => ({
     ...t,
     takeaways: {
      ...t.takeaways,
      format: e
     }
    }))
   }), i && (0, t.jsx)("p", {
    className: "text-sm text-clean-muted-foreground",
    children: s(1 === n.length ? "takeaways.noHighlightsInConversation" : "takeaways.noHighlightsInConversations")
   })]
  })
 }

 function eJ({
  exportOptions: e,
  setExportOptions: a,
  noAudioSpeeches: r,
  isAudioUnavailable: s
 }) {
  let n = (0, y.r)("export-modal");
  return (0, t.jsxs)(eH, {
   title: n("sections.audio"),
   testId: "export-audio-segment",
   switchTestId: "audio-switch",
   checked: e.audio.enabled,
   disabled: s,
   onCheckedChange: e => a(t => ({
    ...t,
    audio: {
     ...t.audio,
     enabled: e
    }
   })),
   children: [e.audio.enabled && (0, t.jsx)(eU, {
    label: n("labels.fileFormat"),
    children: (0, t.jsx)("span", {
     "data-testid": "audio-format-label",
     children: e.audio.format
    })
   }), r.length > 0 && (0, t.jsx)(eQ, {
    speeches: r
   }), s && (0, t.jsx)("p", {
    className: "text-sm text-clean-muted-foreground",
    children: n("labels.audioUnavailable")
   })]
  })
 }

 function eQ({
  speeches: e
 }) {
  let a = (0, y.r)("export-modal"),
   r = (0, v.useRef)(null),
   {
    maskStyle: s,
    scrollRef: n
   } = (0, eD.f)(r, [e], 12);
  return (0, t.jsxs)("div", {
   className: "flex gap-2 text-clean-foreground text-sm",
   "data-testid": "export-no-audio-warning",
   children: [(0, t.jsx)(ez.f, {
    size: 20,
    className: "shrink-0 text-clean-status-warning-foreground"
   }), (0, t.jsxs)("div", {
    className: "flex min-w-0 flex-1 flex-col gap-2",
    children: [(0, t.jsx)("p", {
     children: a("warnings.noAudioFiles", {
      count: e.length
     })
    }), (0, t.jsx)("ul", {
     ref: n,
     style: s,
     className: "clean-scrollbar my-1 max-h-40 list-inside list-disc space-y-1 overflow-y-auto text-clean-muted-foreground",
     children: e.map(e => (0, t.jsx)("li", {
      className: "truncate",
      children: e.title || a("defaultTitle")
     }, e.otid))
    }), (0, t.jsx)("p", {
     children: a("warnings.noAudioReasons")
    })]
   })]
  })
 }

 function eV({
  exportOptions: e,
  setExportOptions: a
 }) {
  let r = (0, y.r)("export-modal");
  return (0, t.jsx)(eH, {
   title: r("sections.screenshots"),
   testId: "export-screenshots-segment",
   switchTestId: "screenshots-switch",
   checked: e.screenshots.enabled,
   onCheckedChange: e => a(t => ({
    ...t,
    screenshots: {
     ...t.screenshots,
     enabled: e
    }
   }))
  })
 }
 var eY = e.i(379022);

 function eZ({
  exportOptions: e,
  setExportOptions: r
 }) {
  let s = (0, y.r)("export-modal"),
   {
    data: n
   } = (0, b.f)((0, H.f)()),
   i = (0, a.y)(k.T),
   o = (0, a.y)(k.g),
   l = i || o,
   c = e.transcript,
   {
    CLIPBOARD: d,
    TXT: m,
    DOCX: p,
    PDF: u,
    SRT: h
   } = en,
   x = c.format === h,
   f = x || c.format === m || c.format === d,
   g = e.takeaways.enabled || e.audio.enabled || e.summary.enabled || e.screenshots.enabled,
   v = n?.allow_advanced_export ? "" : ` ${s("proLabel")}`,
   w = [...g || i ? [] : [{
    label: d,
    value: d
   }], {
    label: m,
    value: m
   }, {
    label: `${p}${v}`,
    value: p
   }, {
    label: `${u}${v}`,
    value: u
   }, ...o ? [] : [{
    label: `${h}${v}`,
    value: h
   }]],
   j = e => r(t => ({
    ...t,
    transcript: {
     ...t.transcript,
     ...e
    }
   })),
   _ = [{
    option: "showSpeakerNames",
    hidden: c.combineAllParagraphs
   }, {
    option: "addLineBreaksAutomatically",
    hidden: !x
   }, {
    option: "showTimestamps",
    hidden: c.combineAllParagraphs || x
   }, {
    option: "showHighlights",
    hidden: f || o
   }, {
    option: "showImages",
    hidden: f || o
   }, {
    option: "combineParagraphsOfSameSpeaker",
    hidden: c.combineAllParagraphs || x || o
   }, {
    option: "combineAllParagraphs",
    hidden: x || l
   }, {
    option: "removeOtterBranding",
    hidden: !n?.allow_advanced_export || o
   }],
   N = (0, t.jsxs)("div", {
    className: "flex flex-col gap-2",
    children: [_.filter(({
     hidden: e
    }) => !e).map(({
     option: e
    }) => (0, t.jsx)(eX, {
     id: `transcript-export-${e}`,
     testId: `${e}-checkbox`,
     label: s(`options.${e}`),
     checked: !!c[e],
     onCheckedChange: t => j({
      [e]: t
     })
    }, e)), x && [{
     option: "maxNumberOfLines",
     min: 1,
     max: 10
    }, {
     option: "maxCharactersPerLine",
     min: 5,
     max: 200
    }].map(({
     option: e,
     min: a,
     max: r
    }) => (0, t.jsx)(eU, {
     label: s(`options.${e}`),
     children: (0, t.jsx)(eY.u, {
      type: "number",
      "aria-label": s(`options.${e}`),
      "data-testid": "export-option-input",
      className: "w-24",
      value: String(c[e]),
      onChange: t => j({
       [e]: Math.min(Math.max(Number(t.target.value), a), r)
      })
     })
    }, e))]
   }),
   C = (0, t.jsx)(eq, {
    testId: "transcript-format-selector",
    options: w,
    value: c.format,
    onChange: e => j({
     format: e
    })
   });
  return l ? (0, t.jsxs)(eH, {
   title: o ? s("sections.highlights") : s("sections.transcript"),
   testId: "export-transcript-segment",
   children: [C, N]
  }) : (0, t.jsx)(eH, {
   title: s("sections.transcript"),
   testId: "export-transcript-segment",
   switchTestId: "transcript-switch",
   checked: c.enabled,
   onCheckedChange: e => j({
    enabled: e
   }),
   children: c.enabled && (0, t.jsxs)(t.Fragment, {
    children: [C, c.format === d && g ? (0, t.jsx)("p", {
     className: "text-center text-sm text-clean-status-danger-foreground",
     children: s("errors.pleaseSelectFormat")
    }) : (0, t.jsxs)(t.Fragment, {
     children: [(0, t.jsx)("p", {
      className: "text-sm text-clean-muted-foreground",
      children: s("labels.options")
     }), N]
    })]
   })
  })
 }
 let e0 = "none";

 function e1({
  hideModal: e,
  exportOptions: r,
  setExportOptions: s,
  isEverythingOff: p,
  invalidClipboard: u,
  handleExportAction: b,
  canExportSummary: j,
  canExportScreenshots: _,
  canExportTranscript: N,
  canExportHighlights: C,
  enabledBlocks: E,
  blocksStatus: O,
  onRetryBlocks: T,
  isCanvasEnabled: S,
  noAudioSpeeches: P,
  isAudioUnavailable: A
 }) {
  let $ = (0, y.r)("export-modal"),
   I = (0, y.r)("clean-export-modal"),
   R = (0, y.r)("common"),
   M = (0, a.y)(k.T),
   F = (0, a.y)(k.g),
   L = (0, a.y)(k.J),
   B = (0, h.z)(L[0]?.language ?? ""),
   z = M || F,
   D = j && !z,
   [K, H] = (0, v.useState)("summary"),
   [U, q] = (0, v.useState)(e0),
   X = 1 === L.length ? L[0] : L.find(e => e.otid === U),
   {
    screen: W
   } = (0, eL.f)(),
   G = M ? $("title.exportToDropbox") : F ? $("title.exportHighlightsOnly") : $("title.exportConversations", {
    count: L.length
   }),
   J = D && r.summary.enabled && !eK.some(({
    blockType: e,
    optionKey: t
   }) => E.includes(e) && r.summary[t]),
   Q = D && r.summary.enabled,
   V = Q && "loading" === O,
   Y = [!z && j && r.summary.enabled, N && (!!z || r.transcript.enabled), !z && C && r.takeaways.enabled, !z && r.audio.enabled, !z && r.screenshots.enabled].filter(Boolean).length,
   Z = [];
  D && r.summary.enabled && E.length > 0 && Z.push({
   value: "summary",
   label: $("preview.summaryTab"),
   pane: (0, t.jsx)(e5, {
    exportOptions: r,
    enabledBlocks: E,
    isCanvasEnabled: S
   })
  }), N && r.transcript.enabled && Z.push({
   value: "transcript",
   label: F ? $("preview.highlightsTab") : $("preview.transcriptTab"),
   pane: (0, t.jsx)(e6, {
    exportOptions: r
   })
  });
  let ee = Z.find(e => e.value === K) ?? Z[0],
   et = {
    exportOptions: r,
    setExportOptions: s
   };
  return (0, t.jsx)(eF.f, {
   "data-testid": "clean-export-modal",
   size: "cleanXl",
   title: G,
   closeTooltip: R("button.close"),
   onOpenChange: e,
   Footer: (0, t.jsxs)("div", {
    className: "flex w-full items-center justify-between gap-2",
    children: [(0, t.jsx)("p", {
     className: "text-sm text-clean-muted-foreground",
     children: $("footer.filesToExport", {
      count: Y
     })
    }), (0, t.jsxs)("div", {
     className: "flex items-center gap-2",
     children: [!z && (0, t.jsx)(o.T, {
      variant: "outline",
      "data-testid": "export-clear-button",
      onClick: () => {
       s(e => ({
        ...e,
        transcript: {
         ...e.transcript,
         enabled: !1
        },
        summary: {
         ...e.summary,
         enabled: !1
        },
        takeaways: {
         ...e.takeaways,
         enabled: !1
        },
        audio: {
         ...e.audio,
         enabled: !1
        },
        screenshots: {
         ...e.screenshots,
         enabled: !1
        }
       }))
      },
      children: $("footer.clear")
     }), (0, t.jsx)(o.T, {
      variant: "primary",
      "data-testid": "export-submit-button",
      disabled: p || u || J || V,
      onClick: () => {
       (0, f.z)((0, x.VY)({
        Screen: W,
        UIElementID: x.vw.exportModalClickedExport,
        UIInteractionType: x.iJ.primaryActivate
       })), b()
      },
      children: $("buttons.export")
     })]
    })]
   }),
   children: (0, t.jsx)(d.d, {
    className: (0, c.P)("mt-4 flex flex-col border-t border-clean-border-subtle p-0 clean-scrollbar md:overflow-hidden", B && "right-to-left"),
    children: (0, t.jsxs)("div", {
     className: "flex flex-col-reverse md:min-h-0 md:basis-[480px] md:grow-0 md:flex-row",
     children: [(0, t.jsxs)("div", {
      className: "flex w-full flex-col divide-y divide-clean-border-subtle md:min-h-0 md:w-[340px] md:shrink-0 md:overflow-auto md:clean-scrollbar",
      children: [D && (0, t.jsxs)(t.Fragment, {
       children: [(0, t.jsx)("p", {
        className: "px-4 py-3 text-sm text-clean-muted-foreground",
        children: $("sections.chooseWhatToExport")
       }), (0, t.jsx)(eW, {
        ...et,
        enabledBlocks: E,
        isCanvasEnabled: S
       }), Q && "error" === O && (0, t.jsx)(w, {
        message: I("blocksError.message"),
        onRetry: T,
        className: "p-4"
       })]
      }), N && (0, t.jsx)(eZ, {
       ...et
      }), !z && (0, t.jsxs)(t.Fragment, {
       children: [C && (0, t.jsx)(eG, {
        ...et
       }), (0, t.jsx)(eJ, {
        ...et,
        noAudioSpeeches: P,
        isAudioUnavailable: A
       }), _ && (0, t.jsx)(eV, {
        ...et
       })]
      }), p && (0, t.jsx)("p", {
       className: "p-4 text-sm text-clean-status-danger-foreground",
       children: $("errors.pleaseSelectAtLeastOneOption")
      })]
     }), (0, t.jsxs)("div", {
      className: "flex w-full flex-col border-clean-border-subtle bg-clean-muted md:min-h-0 md:min-w-0 md:flex-1 md:border-l",
      children: [ee && (0, t.jsxs)("div", {
       className: "flex items-center justify-between gap-3 border-b border-clean-border-subtle bg-clean-popover px-4 pt-3 max-md:flex-wrap md:shrink-0",
       children: [(0, t.jsx)(m.I, {
        "data-testid": "export-preview-tabs",
        tabIndex: Z.indexOf(ee),
        onTabIndexChange: e => H(Z[e].value),
        tabs: Z.map(({
         value: e,
         label: t
        }) => ({
         label: t,
         "data-testid": `export-preview-tab-${e}`
        })),
        className: "mx-0 border-0"
       }), L.length > 1 && (0, t.jsxs)("div", {
        className: "mb-3 flex min-w-0 items-center gap-2 max-md:order-first max-md:mb-0 max-md:w-full",
        children: [(0, t.jsx)("span", {
         className: "text-clean-muted-foreground text-xs",
         children: $("preview.showing")
        }), (0, t.jsx)(l.f, {
         "data-testid": "export-preview-conversation",
         "aria-label": $("preview.conversation"),
         size: "sm",
         className: "w-56 max-md:min-w-0 max-md:flex-1",
         options: [{
          value: e0,
          label: $("preview.none")
         }, ...L.map(e => ({
          value: e.otid,
          label: e.title || $("defaultTitle")
         }))],
         value: X?.otid ?? e0,
         onChange: q,
         maxVisibleItems: 8,
         placeholder: $("preview.conversation")
        })]
       })]
      }), (0, t.jsx)("div", {
       className: "text-clean-popover-foreground max-md:max-h-[212px] max-md:overflow-y-auto clean-scrollbar md:min-h-0 md:flex-1 md:overflow-auto",
       children: X ? ee && (0, t.jsx)(n.m, {
        fallback: null,
        onError: (0, i.f)({
         loggerName: "clean-export-modal",
         eventName: "ExportModalError",
         section: "summary" === ee.value ? "SummaryPreviewPane" : "TranscriptPreviewPane"
        }),
        children: (0, t.jsx)(g.f, {
         atoms: [
          [k.J, [X]]
         ],
         children: ee.pane
        })
       }, `${ee.value}-${X.otid}`) : (0, t.jsx)("div", {
        className: "flex flex-col gap-4 p-4",
        "data-testid": "export-preview-overview",
        children: (0, t.jsx)("p", {
         className: "text-clean-muted-foreground text-sm",
         children: $("preview.conversationsSelected", {
          count: L.length
         })
        })
       })
      })]
     })]
    })
   })
  })
 }
 let e2 = ["w-1/4", "w-full", "w-11/12", "w-3/4"];

 function e4() {
  return (0, t.jsx)("div", {
   className: "flex flex-col gap-3 p-4",
   "data-testid": "export-preview-loading",
   children: [0, 1].flatMap(e => e2.map(a => (0, t.jsx)(j.f, {
    className: (0, c.P)("h-3", a)
   }, `${e}-${a}`)))
  })
 }

 function e3({
  icon: e,
  title: a,
  description: r,
  retry: s
 }) {
  return (0, t.jsxs)("div", {
   className: "flex h-full flex-col items-center justify-center gap-2 p-10 text-center",
   "data-testid": s ? "export-preview-error" : "export-preview-empty",
   children: [(0, t.jsx)("span", {
    className: "text-clean-muted-foreground",
    children: e
   }), (0, t.jsx)("p", {
    className: "font-medium text-clean-foreground text-md",
    children: a
   }), (0, t.jsx)("p", {
    className: "text-clean-muted-foreground text-sm",
    children: r
   }), s && (0, t.jsx)(o.T, {
    variant: "outline",
    onClick: s.onClick,
    children: s.label
   })]
  })
 }

 function e5(e) {
  let r = (0, y.r)("export-modal"),
   s = (0, y.r)("clean-export-modal"),
   [n] = (0, a.y)(k.J),
   i = n?.otid ?? null,
   o = n?.calendar_meeting_id ?? null,
   {
    data: l
   } = (0, b.f)({
    ...(0, eM.f)({
     speechOtid: n?.otid
    }),
    enabled: !e.isCanvasEnabled && !!i
   }),
   c = l?.data?.applied_speech_template?.block_statuses?.find(e => "custom_prompt" === e.template_block.block_type)?.template_block.block_metadata?.speech_tag_id,
   d = (0, b.f)({
    ...(0, C.J)(i),
    enabled: !!e.isCanvasEnabled && !!i
   }),
   m = (0, b.f)({
    ...(0, O.f)(o ?? 0),
    enabled: !e.isCanvasEnabled && null !== o
   });
  return (e.isCanvasEnabled ? d.isLoading : m.isLoading) ? (0, t.jsx)(e4, {}) : e.isCanvasEnabled && d.isError ? (0, t.jsx)(e3, {
   icon: (0, t.jsx)(p.f, {
    size: 24
   }),
   title: s("previewError.title"),
   description: s("previewError.description"),
   retry: {
    label: s("retry"),
    onClick: () => d.refetch()
   }
  }) : e.isCanvasEnabled && !d.data?.canvas_document?.spans.length ? (0, t.jsx)(e3, {
   icon: (0, t.jsx)(p.f, {
    size: 24
   }),
   title: r("preview.noSummary.title"),
   description: r("preview.noSummary.description")
  }) : (0, t.jsx)(I, {
   ...e,
   speechTagId: c
  })
 }

 function e6({
  exportOptions: e
 }) {
  let r = (0, y.r)("export-modal"),
   s = (0, y.r)("clean-export-modal"),
   [n] = (0, a.y)(k.J),
   i = (0, a.y)(k.g),
   {
    data: o,
    isLoading: l,
    isError: c,
    refetch: d
   } = (0, b.f)((0, K.g)(n?.otid, {
    enabled: !!n,
    refetchOnMount: !!i && "always"
   })),
   m = (0, X.p)(n?.transcripts) ? n.transcripts : o?.transcripts;
  return !m && l ? (0, t.jsx)(e4, {}) : !m && c ? (0, t.jsx)(e3, {
   icon: (0, t.jsx)(u.f, {
    size: 24
   }),
   title: s("previewError.title"),
   description: s("previewError.description"),
   retry: {
    label: s("retry"),
    onClick: () => d()
   }
  }) : i || m?.length ? (0, t.jsx)(eI, {
   exportOptions: e,
   hideHeader: !0
  }) : (0, t.jsx)(e3, {
   icon: (0, t.jsx)(u.f, {
    size: 24
   }),
   title: r("preview.noTranscript.title"),
   description: r("preview.noTranscript.description")
  })
 }
 var e7 = e.i(129131),
  e8 = e.i(315819),
  e9 = e.i(702790),
  te = e.i(341331),
  tt = e.i(674609),
  ta = e.i(165713);

 function tr(e) {
  let {
   isActive: a,
   onSubmit: r,
   onClose: s,
   speech_otid: o
  } = e, l = (0, y.r)("export-modal"), [c, m] = (0, v.useState)(!1), p = (0, v.useCallback)(() => {
   (0, f.z)((0, x.pC)({
    PromptType: x.hr.confirmExportTryChat,
    Screen: "conversation"
   })), ts(), s()
  }, [s]), u = (0, v.useCallback)(async () => {
   c && (await eo.Vz()).error && e$(l("errors.exportError"))
  }, [c, l]);
  return (0, t.jsx)(tt.f, {
   isOpen: a,
   onOpenChange: s,
   title: l("title.exportingToChatGpt"),
   "data-testid": "export-modal",
   className: "md:min-w-[600px]",
   Footer: (0, t.jsxs)("div", {
    className: "flex justify-between items-center w-full",
    children: [(0, t.jsxs)("div", {
     className: "flex gap-2 justify-center items-center",
     children: [(0, t.jsx)(W.r, {
      checked: c,
      onCheckedChange: e => m(e),
      "data-testid": "export-to-chatgpt-do-not-ask-again"
     }), (0, t.jsx)("p", {
      className: "text-sm text-subtle",
      children: l("chatGptModal.dontAskAgain")
     })]
    }), (0, t.jsxs)("div", {
     className: "flex gap-2 justify-center items-center",
     children: [(0, t.jsx)(te.f, {
      "data-testid": "export-to-chatgpt-continue-button",
      variant: "outlineNeutral",
      version: "legacy",
      onClick: async () => {
       await u(), r()
      },
      children: l("buttons.continueToExport")
     }), (0, t.jsx)(ta.f, {
      href: `/${D.H.CONVERSATION_PAGE}/${o}?view=summary&tab=chat`,
      iconEnd: (0, t.jsx)(e7.f, {}),
      "data-testid": "export-to-chatgpt-link",
      onClick: async () => {
       await u(), p()
      },
      children: l("buttons.askAiChat")
     })]
    })]
   }),
   children: (0, t.jsx)(d.d, {
    className: "flex flex-col gap-2 p-0",
    children: (0, t.jsxs)(n.m, {
     fallback: null,
     onError: (0, i.f)({
      loggerName: "export-modal",
      eventName: "ExportToChatGptModalError",
      section: "ChatGptContent"
     }),
     children: [(0, t.jsx)(e8.default, {
      src: "/nextjs/images/export-try-chat.png",
      alt: l("chatGptModal.imageAlt"),
      className: "w-full h-auto",
      width: "1080",
      height: "376"
     }), (0, t.jsx)("p", {
      className: "py-2 px-7",
      children: l("chatGptModal.description")
     })]
    })
   })
  })
 }

 function ts() {
  let e = document?.getElementById("meeting-chat-input");
  e && (e.setAttribute("tabindex", "-1"), e.focus())
 }

 function tn({
  onSubmit: e,
  onClose: a,
  speechOtid: r
 }) {
  let s = (0, y.r)("export-modal"),
   n = (0, y.r)("common"),
   [i, l] = (0, v.useState)(!1),
   [c, m] = (0, v.useState)(!1),
   p = (0, v.useRef)(!0);
  (0, v.useEffect)(() => (p.current = !0, () => {
   p.current = !1
  }), []);
  let u = async () => {
   !i || (await eo.Vz()).error && e$(s("errors.exportError"))
  }, h = async () => {
   m(!0);
   try {
    await u(), p.current && e()
   } finally {
    m(!1)
   }
  };
  return (0, t.jsx)(eF.f, {
   "data-testid": "clean-export-chatgpt-modal",
   size: "cleanMd",
   title: s("title.exportingToChatGpt"),
   closeTooltip: n("button.close"),
   onOpenChange: a,
   Footer: (0, t.jsxs)("div", {
    className: "flex w-full items-center justify-between gap-2",
    children: [(0, t.jsx)(eX, {
     id: "export-to-chatgpt-do-not-ask-again",
     testId: "export-to-chatgpt-do-not-ask-again",
     label: s("chatGptModal.dontAskAgain"),
     checked: i,
     onCheckedChange: l
    }), (0, t.jsxs)("div", {
     className: "flex items-center gap-2",
     children: [(0, t.jsx)(o.T, {
      variant: "outline",
      "data-testid": "export-to-chatgpt-continue-button",
      disabled: c,
      loading: c,
      onClick: h,
      children: s("buttons.continueToExport")
     }), (0, t.jsx)(o.T, {
      asChild: !0,
      variant: "primary",
      iconEnd: (0, t.jsx)(e7.f, {}),
      disabled: c,
      "data-testid": "export-to-chatgpt-link",
      children: (0, t.jsx)(e9.default, {
       href: `/${D.H.CONVERSATION_PAGE}/${r}?view=summary&tab=chat`,
       onClick: async e => {
        if (c) return e.preventDefault();
        await u(), (0, f.z)((0, x.pC)({
         PromptType: x.hr.confirmExportTryChat,
         Screen: "conversation"
        })), ts(), a()
       },
       children: s("buttons.askAiChat")
      })
     })]
    })]
   }),
   children: (0, t.jsxs)(d.d, {
    className: "flex flex-col gap-3 clean-scrollbar",
    children: [(0, t.jsx)(e8.default, {
     src: "/nextjs/images/export-try-chat.png",
     alt: s("chatGptModal.imageAlt"),
     className: "h-auto w-full rounded-lg",
     width: "1080",
     height: "376"
    }), (0, t.jsx)("p", {
     className: "text-sm text-clean-popover-foreground",
     children: s("chatGptModal.description")
    })]
   })
  })
 }
 var ti = e.i(390598),
  to = e.i(469171),
  tl = e.i(156364);
 let tc = ["get_export_banner_seen"];

 function td(e = {}) {
  return {
   ...e,
   queryKey: tc,
   queryFn: async () => {
    let e = await eo.hj();
    if (e.error) throw e.error;
    return e.data
   }
  }
 }
 var tm = e.i(538627),
  tp = e.i(711286),
  tu = e.i(650227),
  th = e.i(39050),
  tx = e.i(25483);
 let tf = ["abstract_summary", "action_items", "insights", "outline", "custom_prompt"],
  tb = {
   transcript: {
    enabled: !0,
    format: "txt",
    showSpeakerNames: !0,
    showTimestamps: !0,
    showHighlights: !0,
    showImages: !1,
    combineParagraphsOfSameSpeaker: !1,
    combineAllParagraphs: !1,
    addLineBreaksAutomatically: !0,
    maxNumberOfLines: 2,
    maxCharactersPerLine: 32,
    removeOtterBranding: !1
   },
   summary: {
    enabled: !0,
    format: "txt",
    includeOverview: !0,
    includeActionItems: !0,
    includeInsights: !0,
    includeOutlines: !0,
    includeCustomPrompt: !0
   },
   takeaways: {
    enabled: !1,
    format: "txt"
   },
   audio: {
    enabled: !1,
    format: "mp3"
   },
   screenshots: {
    enabled: !1
   }
  };

 function tg() {
  let {
   activeSpeeches: e,
   page: r,
   isActive: s,
   hideMainModal: o,
   closeChatGptModal: l,
   effectiveExportOptions: c,
   setExportOptions: d,
   isEverythingOff: m,
   invalidClipboard: p,
   handleExportAction: u,
   handleSubmit: h,
   canExportSummary: g,
   canExportScreenshots: w,
   canExportTranscript: j,
   canExportHighlights: _,
   enabledBlocks: N,
   blocksStatus: C,
   retryBlocks: E,
   isUnifiedCanvasEnabled: O,
   noAudioSpeeches: T,
   isAudioUnavailable: S
  } = function() {
   let e = (0, tu.f)(),
    t = (0, y.r)("export-modal"),
    {
     isActive: r,
     hideModal: s
    } = (0, tp.i)("ExportModal"),
    n = (0, a.y)(k.J),
    i = (0, a.y)(k.T),
    o = (0, a.y)(k.g) ? "highlights" : i ? "dropbox" : "default",
    {
     workspace: l
    } = (0, tm.f)(),
    c = !eg(n),
    d = n[0]?.audio_format ?? "mp3",
    {
     width: m
    } = (0, ti.x)(),
    [p, u] = (0, v.useState)("main");
   r || "main" === p || u("main");
   let [h, g] = (0, v.useState)(tb), w = (0, v.useRef)(!1), j = (0, to.g)("summary_page_holdout_group", "enabled"), _ = (0, to.f)("export_summary"), N = (0, tl.f)(), C = !j && _ && !l?.settings?.block_summary_display, E = ev({
    experimentEnabled: (0, to.f)(ey),
    speeches: n
   }), O = !n.some(e => (0, tx.o)(e)), T = n.every(th.f), S = (0, v.useMemo)(() => {
    let e = C ? h : {
     ...h,
     summary: {
      ...h.summary,
      enabled: !1
     }
    };
    O || (e = {
     ...e,
     transcript: {
      ...e.transcript,
      enabled: !1
     }
    }), (c || !O) && (e = {
     ...e,
     takeaways: {
      ...e.takeaways,
      enabled: !1
     }
    }), e = {
     ...e,
     audio: {
      enabled: e.audio.enabled && !T,
      format: d
     }
    }, "dropbox" === o && (e = {
     ...e,
     transcript: {
      ...e.transcript,
      combineAllParagraphs: !1
     }
    }), "default" !== o && (e = {
     ...e,
     transcript: {
      ...e.transcript,
      enabled: O
     },
     summary: {
      ...e.summary,
      enabled: !1
     },
     takeaways: {
      ...e.takeaways,
      enabled: !1
     },
     audio: {
      ...e.audio,
      enabled: !1
     },
     screenshots: {
      ...e.screenshots,
      enabled: !1
     }
    }), "highlights" === o && e.transcript.format === en.SRT && (e = {
     ...e,
     transcript: {
      ...e.transcript,
      format: en.TXT
     }
    });
    let t = N && e.summary.enabled ? {
     ...e,
     summary: {
      ...e.summary,
      includeOverview: !0,
      includeActionItems: !0,
      includeInsights: !0,
      includeOutlines: !0,
      includeCustomPrompt: !0
     }
    } : e;
    return E ? t : {
     ...t,
     screenshots: {
      ...t.screenshots,
      enabled: !1
     }
    }
   }, [E, C, O, O, c, d, T, h, o, N]), {
    data: P
   } = (0, b.f)(td()), A = 1 === n.length, {
    data: $,
    isLoading: I,
    isError: R,
    refetch: M
   } = (0, b.f)({
    ...(0, eM.f)({
     speechOtid: n[0]?.otid
    }),
    enabled: C && A && !!n[0]?.otid
   }), F = N || !(I || R) ? "ready" : R ? "error" : "loading", L = (0, v.useMemo)(() => {
    if (!C) return [];
    if (N) return tf;
    let e = ["abstract_summary", "action_items", "outline"];
    if (!A) return [...e, "custom_prompt"];
    if (I || R) return tf;
    let t = $?.data?.applied_speech_template?.block_statuses;
    return t ? t.map(e => e.template_block.block_type) : e
   }, [C, N, A, I, R, $]);
   (0, v.useEffect)(() => {
    r && w.current && (0, ej.O)(ej.H.EXPORT_OPTIONS, h)
   }, [h, r]);
   let B = !S.transcript.enabled && !S.summary.enabled && !S.takeaways.enabled && !S.audio.enabled && !S.screenshots.enabled,
    z = "clipboard" === S.transcript.format && S.transcript.enabled && (S.takeaways.enabled || S.audio.enabled || S.summary.enabled || S.screenshots.enabled),
    D = (0, v.useMemo)(() => {
     let e = n[0]?.title ?? t("defaultFileName"),
      a = [S.transcript.enabled && S.transcript.format, S.summary.enabled && S.summary.format, S.audio.enabled && S.audio.format, S.takeaways.enabled && S.takeaways.format, S.screenshots.enabled && "zip"].filter(Boolean),
      r = a.length,
      s = r > 1 || S.screenshots.enabled ? "zip" : a[0] ?? "",
      i = h.transcript.removeOtterBranding ? "" : "_otter_ai",
      o = 1 === r ? S.summary.enabled ? "_summary" : S.transcript.enabled ? "_transcript" : "" : "";
     return `${e}${i}${o}.${s}`
    }, [n, S.transcript.enabled, S.transcript.format, S.summary.enabled, S.summary.format, S.takeaways.enabled, S.audio.enabled, S.screenshots.enabled, h.transcript.removeOtterBranding, S.takeaways.format, S.audio.format, t]),
    {
     handleExport: K,
     handleExportToDropbox: H,
     handleExportHighlightsOnly: U,
     noAudioSpeeches: q
    } = eP({
     speeches: n,
     exportOptions: S,
     enabledBlocks: L,
     fileName: D,
     onClose: s
    }),
    X = (0, v.useCallback)(() => {
     let e = "highlights" === o,
      {
       transcript: t,
       summary: a,
       takeaways: r,
       audio: s,
       screenshots: i
      } = S,
      l = !e && t.enabled,
      c = e ? 1 : [t.enabled, a.enabled, r.enabled, s.enabled, i.enabled].filter(Boolean).length,
      d = e ? "highlights" : "speech",
      m = "speech" === d && 1 === n.length ? n[0]?.otid : void 0;
     (0, f.z)((0, x.E4)({
      Contents: d,
      ConversationExportCount: c,
      ...m ? {
       SpeechOTID: m
      } : {},
      ConversationExportTranscript: l,
      ConversationExportTranscriptFileType: t.format,
      ConversationExportAnnotations: !e && t.showHighlights,
      ConversationExportTranscriptSpeakerNames: t.showSpeakerNames,
      ConversationExportTranscriptTimestamps: t.showTimestamps,
      ConversationExportTranscriptImages: !e && t.showImages,
      ConversationExportTranscriptCombineSameSpeaker: !e && t.combineParagraphsOfSameSpeaker,
      ConversationExportTranscriptCombineAll: !e && t.combineAllParagraphs,
      ConversationExportTranscriptRemoveBranding: t.removeOtterBranding,
      ConversationExportSummary: a.enabled,
      ConversationExportSummaryFileType: a.format,
      ConversationExportSummaryOverview: a.enabled && a.includeOverview,
      ConversationExportSummaryActionItems: a.enabled && a.includeActionItems,
      ConversationExportSummaryInsights: a.enabled && a.includeInsights,
      ConversationExportSummaryOutlines: a.enabled && a.includeOutlines,
      ConversationExportSummaryCustomPrompt: a.enabled && a.includeCustomPrompt,
      ConversationExportHighlightsAndComments: r.enabled,
      ConversationExportAudio: s.enabled
     })), e ? U() : "dropbox" === o ? H() : K()
    }, [n, K, U, H, o, S]),
    W = (0, v.useCallback)(() => {
     let e = S.transcript.format === en.SRT,
      t = n[0]?.chat_status?.owner_chat_enabled,
      a = P?.export_banner_seen,
      r = !S.transcript.enabled;
     a || e || m && m <= 1200 || r || !t ? X() : u("chatGptConfirm")
    }, [n[0]?.chat_status?.owner_chat_enabled, S.transcript.enabled, S.transcript.format, P?.export_banner_seen, X]);
   return (0, v.useEffect)(() => {
    if (w.current = !1, !r) return;
    e.invalidateQueries({
     queryKey: td().queryKey
    });
    let t = (0, ej.k)(ej.H.EXPORT_OPTIONS);
    t && (t.summary || (t.summary = tb.summary), t.screenshots || (t.screenshots = tb.screenshots)), g(t ?? tb), w.current = !0
   }, [r]), {
    activeSpeeches: n,
    page: p,
    isActive: r,
    hideMainModal: () => {
     (0, f.z)((0, x.pC)({
      PromptType: x.hr.exportDialog,
      Screen: "conversation"
     })), s()
    },
    closeChatGptModal: s,
    effectiveExportOptions: S,
    setExportOptions: g,
    isEverythingOff: B,
    invalidClipboard: z,
    handleExportAction: W,
    handleSubmit: X,
    canExportSummary: C,
    canExportScreenshots: E,
    canExportTranscript: O,
    canExportHighlights: O,
    enabledBlocks: L,
    blocksStatus: F,
    retryBlocks: M,
    isUnifiedCanvasEnabled: N,
    isAudioUnavailable: T,
    noAudioSpeeches: S.audio.enabled ? q : []
   }
  }();
  return s && 0 !== e.length ? (0, t.jsx)(n.m, {
   fallback: null,
   onError: (0, i.f)({
    loggerName: "clean-export-modal",
    eventName: "ExportModalError",
    section: "main" === r ? "CleanExportMainModal" : "CleanExportToChatGptModal"
   }),
   children: "main" === r ? (0, t.jsx)(e1, {
    hideModal: o,
    exportOptions: c,
    setExportOptions: d,
    isEverythingOff: m,
    invalidClipboard: p,
    handleExportAction: u,
    canExportSummary: g,
    canExportScreenshots: w,
    canExportTranscript: j,
    canExportHighlights: _,
    enabledBlocks: N,
    blocksStatus: C,
    onRetryBlocks: E,
    isCanvasEnabled: O,
    noAudioSpeeches: T,
    isAudioUnavailable: S
   }) : (0, t.jsx)(tn, {
    onSubmit: h,
    onClose: l,
    speechOtid: e[0].otid
   })
  }) : null
 }
 var ty = e.i(197384);

 function tv(e) {
  let {
   exportOptions: a,
   setExportOptions: r,
   isExportSummaryEnabled: s,
   isAudioUnavailable: n = !1
  } = e, i = a.audio.enabled && !n, o = (0, y.r)("export-modal");
  return (0, t.jsxs)("div", {
   className: "flex flex-col gap-2 w-full p-4",
   "data-testid": "export-audio-segment",
   children: [(0, t.jsxs)("div", {
    className: "flex justify-between items-center",
    children: [(0, t.jsx)("h1", {
     className: (0, c.P)("font-semibold", s ? "text-sm" : "text-lg"),
     children: o("sections.audio")
    }), (0, t.jsx)(ty.f, {
     caption: o("labels.audioUnavailable"),
     disabled: !n,
     side: "left",
     children: (0, t.jsx)("div", {
      children: (0, t.jsx)(J.f, {
       "data-testid": "audio-switch",
       checked: i,
       disabled: n,
       onCheckedChange: e => {
        r(t => ({
         ...t,
         audio: {
          ...t.audio,
          enabled: e
         }
        }))
       }
      })
     })
    })]
   }), i && (0, t.jsxs)("div", {
    className: "flex items-center justify-between text-subtle",
    children: [(0, t.jsx)("p", {
     className: "text-sm",
     children: o("labels.fileFormat")
    }), (0, t.jsx)("p", {
     className: "text-sm",
     "data-testid": "audio-format-label",
     children: a.audio.format
    })]
   })]
  })
 }

 function tw({
  exportOptions: e,
  setExportOptions: a,
  isExportSummaryEnabled: r
 }) {
  let s = (0, y.r)("export-modal");
  return (0, t.jsx)("div", {
   className: "flex flex-col gap-2 w-full p-4",
   "data-testid": "export-screenshots-segment",
   children: (0, t.jsxs)("div", {
    className: "flex justify-between items-center",
    children: [(0, t.jsx)("h1", {
     className: (0, c.P)("font-semibold", r ? "text-sm" : "text-lg"),
     children: s("sections.screenshots")
    }), (0, t.jsx)(J.f, {
     "data-testid": "screenshots-switch",
     checked: e.screenshots.enabled,
     onCheckedChange: e => {
      a(t => ({
       ...t,
       screenshots: {
        ...t.screenshots,
        enabled: e
       }
      }))
     }
    })]
   })
  })
 }

 function tj(e) {
  let {
   exportOptions: r,
   setExportOptions: s,
   isExportSummaryEnabled: n
  } = e, i = (0, y.r)("export-modal"), o = (0, a.y)(k.J), l = !eg(o), d = !l && r.takeaways.enabled;
  return (0, t.jsxs)("div", {
   className: "flex flex-col gap-2 w-full p-4",
   "data-testid": "export-takeaways-segment",
   children: [(0, t.jsxs)("div", {
    className: "flex justify-between items-center",
    children: [(0, t.jsx)("h1", {
     className: (0, c.P)("font-semibold", n ? "text-sm" : "text-lg"),
     children: i("sections.highlightsAndComments")
    }), (0, t.jsx)(J.f, {
     "data-testid": "takeaways-switch",
     checked: d,
     disabled: l,
     onCheckedChange: e => {
      s(t => ({
       ...t,
       takeaways: {
        ...t.takeaways,
        enabled: e
       }
      }))
     }
    })]
   }), d && (0, t.jsx)("div", {
    className: "flex flex-col gap-2",
    children: (0, t.jsxs)("div", {
     className: "flex items-center justify-between text-subtle",
     children: [(0, t.jsx)("p", {
      className: "text-sm",
      children: i("labels.fileFormat")
     }), (0, t.jsx)(G.f, {
      "data-testid": "takeaways-format-selector",
      options: [{
       label: "txt",
       value: "txt"
      }],
      onChange: e => {
       s(t => ({
        ...t,
        takeaways: {
         ...t.takeaways,
         format: e
        }
       }))
      },
      placeholder: i("placeholders.selectFormat"),
      value: r.takeaways.format || "",
      variant: "outlineNeutral",
      version: "legacy",
      size: "sm",
      className: "w-24"
     })]
    })
   }), l && (0, t.jsx)("div", {
    className: "flex items-center pt-4",
    children: (0, t.jsx)("p", {
     className: "text-sm text-subtle",
     children: i(1 === o.length ? "takeaways.noHighlightsInConversation" : "takeaways.noHighlightsInConversations")
    })
   })]
  })
 }

 function tk(e) {
  let {
   isActive: r,
   hideModal: s,
   exportOptions: o,
   setExportOptions: l,
   fileName: p,
   isEverythingOff: u,
   invalidClipboard: b,
   handleExportAction: g,
   isExportSummaryEnabled: w,
   canExportSummary: j,
   canExportScreenshots: _,
   canExportTranscript: N,
   canExportHighlights: C,
   enabledBlocks: E,
   speechTagId: O,
   isCanvasEnabled: T,
   isAudioUnavailable: S
  } = e, P = (0, y.r)("export-modal"), A = (0, a.y)(k.T), $ = (0, a.y)(k.g), R = (0, a.y)(k.J), M = (0, h.z)(R[0]?.language ?? ""), [F, L] = (0, v.useState)(0);
  (0, v.useEffect)(() => {
   L(0)
  }, [o.summary.enabled, o.transcript.enabled]);
  let B = (0, v.useMemo)(() => A ? P("title.exportToDropbox") : $ ? P("title.exportHighlightsOnly") : P("title.export"), [A, $, P]),
   z = j && o.summary.enabled && !(o.summary.includeOverview && E.includes("abstract_summary")) && !(o.summary.includeActionItems && E.includes("action_items")) && !(o.summary.includeInsights && E.includes("insights")) && !(o.summary.includeOutlines && E.includes("outline")) && !(o.summary.includeCustomPrompt && E.includes("custom_prompt")),
   D = [!A && !$ && j && o.summary.enabled, N && (!!A || !!$ || o.transcript.enabled), !A && !$ && C && o.takeaways.enabled, !A && !$ && o.audio.enabled, !A && !$ && o.screenshots.enabled].filter(Boolean).length,
   {
    previewTabs: K,
    previewPanes: H
   } = (0, v.useMemo)(() => {
    let e = [],
     a = [];
    return w && (j && !A && !$ && o.summary.enabled && E.length > 0 && (e.push(P("preview.summaryTab")), a.push((0, t.jsx)(n.m, {
     fallback: null,
     onError: (0, i.f)({
      loggerName: "export-modal",
      eventName: "ExportModalError",
      section: "SummaryPreviewPane"
     }),
     children: (0, t.jsx)(I, {
      exportOptions: o,
      enabledBlocks: E,
      speechTagId: O,
      isCanvasEnabled: T
     })
    }, "summary-preview"))), N && o.transcript.enabled && (e.push($ ? P("preview.highlightsTab") : P("preview.transcriptTab")), a.push((0, t.jsx)(n.m, {
     fallback: null,
     onError: (0, i.f)({
      loggerName: "export-modal",
      eventName: "ExportModalError",
      section: "TranscriptPreviewPane"
     }),
     children: (0, t.jsx)(eI, {
      exportOptions: o,
      hideHeader: !0
     })
    }, "transcript-preview")))), {
     previewTabs: e,
     previewPanes: a
    }
   }, [w, j, N, A, $, o, O, E, P]),
   {
    screen: U
   } = (0, eL.f)(),
   q = (0, v.useCallback)(() => {
    (0, f.z)((0, x.VY)({
     Screen: U,
     UIElementID: x.vw.exportModalClickedExport,
     UIInteractionType: x.iJ.primaryActivate
    })), g()
   }, [U, g]),
   X = (0, t.jsx)("div", {
    className: (0, c.P)("w-full md:min-h-0 md:overflow-auto md:otter-scrollbar", w ? "md:w-[340px]" : "md:w-2/5"),
    children: (0, t.jsxs)("div", {
     className: (0, c.P)("flex flex-col", !w && "divide-y-2 divide-palette-gray-200"),
     children: [w && j && !A && !$ && (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsx)("div", {
       className: "px-4 py-4",
       children: (0, t.jsx)("p", {
        className: "text-sm",
        children: P("sections.chooseWhatToExport")
       })
      }), (0, t.jsx)("div", {
       className: "border-b border-black",
       children: (0, t.jsx)(n.m, {
        fallback: null,
        onError: (0, i.f)({
         loggerName: "export-modal",
         eventName: "ExportModalError",
         section: "SummarySegment"
        }),
        children: (0, t.jsx)(Y, {
         exportOptions: o,
         setExportOptions: l,
         enabledBlocks: E,
         isCanvasEnabled: T
        })
       })
      })]
     }), N && (0, t.jsx)("div", {
      className: w ? "border-b border-black" : void 0,
      children: (0, t.jsx)(n.m, {
       fallback: null,
       onError: (0, i.f)({
        loggerName: "export-modal",
        eventName: "ExportModalError",
        section: "TranscriptSegment"
       }),
       children: (0, t.jsx)(ei, {
        exportOptions: o,
        setExportOptions: l,
        isExportSummaryEnabled: w
       })
      })
     }), !A && !$ && (0, t.jsxs)(t.Fragment, {
      children: [C && (0, t.jsx)("div", {
       className: w ? "border-b border-black" : void 0,
       children: (0, t.jsx)(n.m, {
        fallback: null,
        onError: (0, i.f)({
         loggerName: "export-modal",
         eventName: "ExportModalError",
         section: "TakeawaysSegment"
        }),
        children: (0, t.jsx)(tj, {
         exportOptions: o,
         setExportOptions: l,
         isExportSummaryEnabled: w
        })
       })
      }), (0, t.jsx)("div", {
       className: w && (_ || u) ? "border-b border-black" : void 0,
       children: (0, t.jsx)(n.m, {
        fallback: null,
        onError: (0, i.f)({
         loggerName: "export-modal",
         eventName: "ExportModalError",
         section: "AudioSegment"
        }),
        children: (0, t.jsx)(tv, {
         exportOptions: o,
         setExportOptions: l,
         isExportSummaryEnabled: w,
         isAudioUnavailable: S
        })
       })
      }), _ && (0, t.jsx)("div", {
       className: w && u ? "border-b border-black" : void 0,
       children: (0, t.jsx)(n.m, {
        fallback: null,
        onError: (0, i.f)({
         loggerName: "export-modal",
         eventName: "ExportModalError",
         section: "ScreenshotsSegment"
        }),
        children: (0, t.jsx)(tw, {
         exportOptions: o,
         setExportOptions: l,
         isExportSummaryEnabled: w
        })
       })
      })]
     }), u && (0, t.jsx)("div", {
      className: "flex items-center justify-center p-4",
      children: (0, t.jsx)("p", {
       className: "text-sm text-negative",
       children: P("errors.pleaseSelectAtLeastOneOption")
      })
     })]
    })
   }),
   W = (0, t.jsx)("div", {
    className: (0, c.P)("w-full bg-palette-gray-100", w ? K.length > 0 ? "flex flex-col md:min-h-0 md:flex-1" : "md:flex-1" : "md:w-3/5 md:min-h-0 md:overflow-auto md:otter-scrollbar"),
    children: w ? K.length > 0 ? (0, t.jsxs)(t.Fragment, {
     children: [(0, t.jsx)("div", {
      className: "sticky top-0 z-10 md:shrink-0 px-3.5 pt-2.5 bg-default border-b border-black",
      children: (0, t.jsx)(m.I, {
       tabIndex: F,
       onTabIndexChange: L,
       tabs: K,
       className: "bg-default border-b-0 mx-0",
       "data-testid": "export-preview-tabs"
      })
     }), (0, t.jsx)("div", {
      className: "md:flex-1 md:min-h-0 md:overflow-auto md:otter-scrollbar",
      children: (0, t.jsx)(m.a, {
       tabIndex: F,
       children: H
      })
     })]
    }) : null : N && (0, t.jsx)(n.m, {
     fallback: null,
     onError: (0, i.f)({
      loggerName: "export-modal",
      eventName: "ExportModalError",
      section: "TranscriptPreviewPane"
     }),
     children: (0, t.jsx)(eI, {
      exportOptions: o
     })
    })
   });
  return (0, t.jsx)(tt.f, {
   isOpen: r,
   onOpenChange: s,
   title: B,
   "data-testid": "export-modal",
   className: "md:min-w-[845px]",
   Footer: w ? (0, t.jsxs)("div", {
    className: "flex justify-between items-center w-full",
    children: [(0, t.jsx)("p", {
     className: "text-sm text-subtle",
     children: P("footer.filesToExport", {
      count: D
     })
    }), (0, t.jsxs)("div", {
     className: "flex gap-2 justify-center items-center",
     children: [(0, t.jsx)(te.f, {
      variant: "outlineNeutral",
      version: "legacy",
      "data-testid": "export-clear-button",
      onClick: () => {
       l(e => ({
        ...e,
        transcript: {
         ...e.transcript,
         enabled: !1
        },
        summary: {
         ...e.summary,
         enabled: !1
        },
        takeaways: {
         ...e.takeaways,
         enabled: !1
        },
        audio: {
         ...e.audio,
         enabled: !1
        },
        screenshots: {
         ...e.screenshots,
         enabled: !1
        }
       }))
      },
      children: P("footer.clear")
     }), (0, t.jsx)(te.f, {
      disabled: u || b || z,
      onClick: q,
      "data-testid": "export-submit-button",
      children: P("buttons.export")
     })]
    })]
   }) : (0, t.jsxs)("div", {
    className: "flex justify-between items-center w-full",
    children: [(0, t.jsx)("div", {
     className: "flex gap-2 justify-center items-center",
     children: "clipboard" !== o.transcript.format && 1 === R.length && !u && !A && !$ && (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsx)("p", {
       className: "font-semibold",
       children: P("labels.filename")
      }), (0, t.jsx)("p", {
       className: "text-subtle",
       "data-testid": "export-filename",
       children: p
      })]
     })
    }), (0, t.jsxs)("div", {
     className: "flex gap-2 justify-center items-center",
     children: [(0, t.jsx)(te.f, {
      variant: "outlineNeutral",
      version: "legacy",
      onClick: s,
      "data-testid": "export-cancel-button",
      children: P("buttons.cancel")
     }), (0, t.jsx)(te.f, {
      disabled: u || b,
      onClick: q,
      "data-testid": "export-submit-button",
      children: P("buttons.export")
     })]
    })]
   }),
   children: (0, t.jsx)(d.d, {
    className: (0, c.P)("flex flex-col gap-2 p-0 overflow-y-auto md:overflow-hidden", M && "right-to-left"),
    children: (0, t.jsx)("div", {
     className: (0, c.P)("flex md:flex-row flex-col-reverse md:min-h-0 md:basis-[480px] md:grow-0", w ? "border-y border-black md:divide-x md:divide-black" : "border-y-2 border-palette-gray-200"),
     children: w ? (0, t.jsxs)(t.Fragment, {
      children: [X, W]
     }) : (0, t.jsxs)(t.Fragment, {
      children: [W, X]
     })
    })
   })
  })
 }
 let t_ = ["abstract_summary", "action_items", "insights", "outline", "custom_prompt"],
  tN = {
   transcript: {
    enabled: !0,
    format: "txt",
    showSpeakerNames: !0,
    showTimestamps: !0,
    showHighlights: !0,
    showImages: !1,
    combineParagraphsOfSameSpeaker: !1,
    combineAllParagraphs: !1,
    addLineBreaksAutomatically: !0,
    maxNumberOfLines: 2,
    maxCharactersPerLine: 32,
    removeOtterBranding: !1
   },
   summary: {
    enabled: !0,
    format: "txt",
    includeOverview: !0,
    includeActionItems: !0,
    includeInsights: !0,
    includeOutlines: !0,
    includeCustomPrompt: !0
   },
   takeaways: {
    enabled: !1,
    format: "txt"
   },
   audio: {
    enabled: !1,
    format: "mp3"
   },
   screenshots: {
    enabled: !1
   }
  };

 function tC() {
  let e = (0, tu.f)(),
   r = (0, y.r)("export-modal"),
   {
    isActive: s,
    hideModal: o
   } = (0, tp.i)("ExportModal"),
   l = (0, a.y)(k.J),
   c = (0, a.y)(k.T),
   d = (0, a.y)(k.g),
   {
    workspace: m
   } = (0, tm.f)(),
   p = !eg(l),
   u = l.length > 0 && l.every(e => (0, th.f)(e)),
   {
    width: h
   } = (0, ti.x)(),
   [g, w] = (0, v.useState)("main"),
   [j, _] = (0, v.useState)(tN),
   N = (0, v.useRef)(!1),
   C = (0, to.g)("summary_page_holdout_group", "enabled"),
   E = (0, to.f)("export_summary"),
   O = !C && E,
   T = (0, tl.f)(),
   S = O && !m?.settings?.block_summary_display,
   P = ev({
    experimentEnabled: (0, to.f)(ey),
    speeches: l
   }),
   A = !l.some(e => (0, tx.o)(e)),
   $ = (0, v.useMemo)(() => {
    let e = S ? j : {
     ...j,
     summary: {
      ...j.summary,
      enabled: !1
     }
    };
    A || (e = {
     ...e,
     transcript: {
      ...e.transcript,
      enabled: !1
     }
    }), A || (e = {
     ...e,
     takeaways: {
      ...e.takeaways,
      enabled: !1
     }
    }), u && (e = {
     ...e,
     audio: {
      ...e.audio,
      enabled: !1
     }
    }), c && (e = {
     ...e,
     transcript: {
      ...e.transcript,
      combineAllParagraphs: !1
     }
    }), d && (e = {
     ...e,
     summary: {
      ...e.summary,
      enabled: !1
     },
     takeaways: {
      ...e.takeaways,
      enabled: !1
     },
     audio: {
      ...e.audio,
      enabled: !1
     },
     screenshots: {
      ...e.screenshots,
      enabled: !1
     }
    }).transcript.format === en.SRT && (e = {
     ...e,
     transcript: {
      ...e.transcript,
      format: en.TXT
     }
    });
    let t = T && e.summary.enabled ? {
     ...e,
     summary: {
      ...e.summary,
      includeOverview: !0,
      includeActionItems: !0,
      includeInsights: !0,
      includeOutlines: !0,
      includeCustomPrompt: !0
     }
    } : e;
    return P ? t : {
     ...t,
     screenshots: {
      ...t.screenshots,
      enabled: !1
     }
    }
   }, [P, S, A, A, j, u, c, d, T]),
   {
    data: I
   } = (0, b.f)(td()),
   R = 1 === l.length,
   {
    data: M,
    isLoading: F,
    isError: L
   } = (0, b.f)({
    ...(0, eM.f)({
     speechOtid: l[0]?.otid
    }),
    enabled: S && R && !!l[0]?.otid
   }),
   B = (0, v.useMemo)(() => {
    if (!S) return [];
    if (T) return t_;
    let e = ["abstract_summary", "action_items", "outline"];
    if (!R) return [...e, "custom_prompt"];
    if (F || L) return t_;
    let t = M?.data?.applied_speech_template?.block_statuses;
    return t ? t.map(e => e.template_block.block_type) : e
   }, [S, T, R, F, L, M]),
   z = (0, v.useMemo)(() => {
    if (!S || !R) return;
    let e = (M?.data?.applied_speech_template?.block_statuses ?? []).find(e => "custom_prompt" === e.template_block.block_type);
    return e?.template_block.block_metadata?.speech_tag_id
   }, [S, R, M]);
  (0, v.useEffect)(() => {
   s && N.current && (0, ej.O)(ej.H.EXPORT_OPTIONS, j)
  }, [j, s]);
  let D = c || d ? !A : !$.transcript.enabled && !$.summary.enabled && !$.takeaways.enabled && !$.audio.enabled && !$.screenshots.enabled,
   K = "clipboard" === $.transcript.format && $.transcript.enabled && ($.takeaways.enabled || $.audio.enabled || $.summary.enabled || $.screenshots.enabled),
   H = (0, v.useMemo)(() => {
    let e = l[0]?.title ?? r("defaultFileName"),
     t = [$.transcript.enabled && $.transcript.format, $.summary.enabled && $.summary.format, $.audio.enabled && $.audio.format, $.takeaways.enabled && $.takeaways.format, $.screenshots.enabled && "zip"].filter(Boolean),
     a = t.length,
     s = a > 1 || $.screenshots.enabled ? "zip" : t[0] ?? "",
     n = j.transcript.removeOtterBranding ? "" : "_otter_ai",
     i = 1 === a ? $.summary.enabled ? "_summary" : $.transcript.enabled ? "_transcript" : "" : "";
    return `${e}${n}${i}.${s}`
   }, [l, $.transcript.enabled, $.transcript.format, $.summary.enabled, $.summary.format, $.takeaways.enabled, $.audio.enabled, $.screenshots.enabled, j.transcript.removeOtterBranding, $.takeaways.format, $.audio.format, r]),
   {
    handleExport: U,
    handleExportToDropbox: q,
    handleExportHighlightsOnly: X
   } = eP({
    speeches: l,
    exportOptions: $,
    enabledBlocks: B,
    fileName: H,
    onClose: () => {
     o(), w("main")
    }
   }),
   W = (0, v.useCallback)(() => {
    let e = !d && (c ? A : $.transcript.enabled),
     t = !d && !c && $.summary.enabled,
     a = !d && !c && $.takeaways.enabled,
     r = !d && !c && $.audio.enabled,
     s = !d && !c && $.screenshots.enabled,
     n = d ? 1 : [e, t, a, r, s].filter(Boolean).length,
     i = d ? "highlights" : "speech",
     o = "speech" === i && 1 === l.length ? l[0]?.otid : void 0;
    (0, f.z)((0, x.E4)({
     Contents: i,
     ConversationExportCount: n,
     ...o ? {
      SpeechOTID: o
     } : {},
     ConversationExportTranscript: e,
     ConversationExportTranscriptFileType: $.transcript.format,
     ConversationExportAnnotations: !d && $.transcript.showHighlights,
     ConversationExportTranscriptSpeakerNames: $.transcript.showSpeakerNames,
     ConversationExportTranscriptTimestamps: $.transcript.showTimestamps,
     ConversationExportTranscriptImages: !d && $.transcript.showImages,
     ConversationExportTranscriptCombineSameSpeaker: !d && $.transcript.combineParagraphsOfSameSpeaker,
     ConversationExportTranscriptCombineAll: !d && $.transcript.combineAllParagraphs,
     ConversationExportTranscriptRemoveBranding: $.transcript.removeOtterBranding,
     ConversationExportSummary: t,
     ConversationExportSummaryFileType: $.summary.format,
     ConversationExportSummaryOverview: t && $.summary.includeOverview,
     ConversationExportSummaryActionItems: t && $.summary.includeActionItems,
     ConversationExportSummaryInsights: t && $.summary.includeInsights,
     ConversationExportSummaryOutlines: t && $.summary.includeOutlines,
     ConversationExportSummaryCustomPrompt: t && $.summary.includeCustomPrompt,
     ConversationExportHighlightsAndComments: a,
     ConversationExportAudio: r
    })), d ? X() : c ? q() : U()
   }, [l, U, X, q, d, c, $, A]),
   G = (0, v.useCallback)(() => {
    let e = $.transcript.format === en.SRT,
     t = l[0]?.chat_status?.owner_chat_enabled,
     a = I?.export_banner_seen,
     r = !$.transcript.enabled;
    a || e || h && h <= 1200 || r || !t ? W() : w("chatGptConfirm")
   }, [l[0]?.chat_status?.owner_chat_enabled, $.transcript.enabled, $.transcript.format, I?.export_banner_seen, W]);
  return ((0, v.useEffect)(() => {
   if (N.current = !1, !s) return;
   e.invalidateQueries({
    queryKey: td().queryKey
   });
   let t = (0, ej.k)(ej.H.EXPORT_OPTIONS),
    a = l[0]?.audio_format ?? "mp3";
   t ? (t.summary || (t.summary = tN.summary), t.screenshots || (t.screenshots = tN.screenshots), p && (t.takeaways.enabled = !1), (c || d) && (t.transcript.enabled = !0), S || (t.summary.enabled = !1), A || (t.transcript.enabled = !1), A || (t.takeaways.enabled = !1), t.audio.format = a, _(t)) : _({
    ...tN,
    audio: {
     ...tN.audio,
     format: a
    }
   }), N.current = !0
  }, [s, S, A, A]), 0 === l.length) ? null : "main" === g ? (0, t.jsx)(n.m, {
   fallback: null,
   onError: (0, i.f)({
    loggerName: "export-modal",
    eventName: "ExportModalError",
    section: "ExportMainModal"
   }),
   children: (0, t.jsx)(tk, {
    isActive: s,
    hideModal: () => {
     (0, f.z)((0, x.pC)({
      PromptType: x.hr.exportDialog,
      Screen: "conversation"
     })), o()
    },
    exportOptions: $,
    setExportOptions: _,
    fileName: H,
    isEverythingOff: D,
    invalidClipboard: K,
    handleExportAction: G,
    isExportSummaryEnabled: O,
    canExportSummary: S,
    canExportScreenshots: P,
    canExportTranscript: A,
    canExportHighlights: A,
    enabledBlocks: B,
    speechTagId: z,
    isCanvasEnabled: T,
    isAudioUnavailable: u
   })
  }) : (0, t.jsx)(n.m, {
   fallback: null,
   onError: (0, i.f)({
    loggerName: "export-modal",
    eventName: "ExportModalError",
    section: "ExportToChatGptModal"
   }),
   children: (0, t.jsx)(tr, {
    isActive: s,
    onSubmit: W,
    onClose: () => {
     w("main"), o()
    },
    speech_otid: l[0].otid
   })
  })
 }
 e.s(["f", 0, function() {
  let e = (0, a.y)(s.f),
   n = (0, r.usePathname)(),
   i = /^\/home\/?$/.test(n ?? "") || /^\/(group|folder)(\/[^/]+)?\/?$/.test(n ?? "") || /^\/(u|mt)\/[^/]+\/?$/.test(n ?? "");
  return e && i ? (0, t.jsx)(tg, {}) : (0, t.jsx)(tC, {})
 }], 714758)
}, 110137, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(341331),
  r = e.i(475999),
  s = e.i(674609),
  n = e.i(346172),
  i = e.i(899824),
  o = e.i(437086),
  l = e.i(592116),
  c = e.i(146524),
  d = e.i(472293),
  m = e.i(491482),
  p = e.i(376217),
  u = e.i(610659),
  h = e.i(894930),
  x = e.i(421756),
  f = e.i(812632);
 e.s(["f", 0, function(e) {
  let b = (0, l.r)("left-nav.folders.createFolder"),
   {
    onClose: g,
    onCreated: y
   } = e,
   v = (0, o.useRouter)(),
   [w, j] = (0, c.useState)(""),
   k = (0, x.f)(),
   _ = (({
    onSuccess: e,
    onError: t
   } = {}) => {
    let a = (0, p.d)();
    return (0, m.f)({
     mutationFn: async ({
      folderName: e
     }) => (await (0, d.aj)({
      body: {
       folder_name: e
      },
      query: {
       userid: String(h.x.userid)
      },
      throwOnError: !0
     })).data,
     onSuccess: t => {
      a.invalidateQueries({
       queryKey: (0, u.f)().queryKey
      }), e?.(t.folder)
     },
     onError: t
    })
   })({
    async onSuccess(e) {
     if (g(), y) return void y(e);
     (0, i.z)("Navigate_Folder", {
      FolderID: `${e.id}`
     });
     let t = new URL(`/folder/${e.id}`, window.location.origin);
     v.replace(t.toString())
    },
    onError(e) {
     console.error(e)
    }
   });
  return (0, t.jsx)(s.f, {
   onOpenChange: g,
   title: b("title"),
   "data-testid": "create-folder",
   children: (0, t.jsxs)(r.d, {
    className: "px-4 gap-3 flex flex-col",
    children: [(0, t.jsx)("span", {
     children: b("description")
    }), (0, t.jsx)(n.o, {
     children: (0, t.jsx)(n.p, {
      "data-testid": "create-folder-name-input",
      ref: k,
      placeholder: b("placeholder"),
      onChange: e => {
       e.stopPropagation(), j(e.target.value)
      },
      onKeyDown: f.G,
      value: w
     })
    }), (0, t.jsxs)("div", {
     className: "flex flex-row gap-2 justify-end",
     children: [(0, t.jsx)(a.f, {
      variant: "outlineNeutral",
      version: "legacy",
      onClick: () => {
       j(""), g()
      },
      children: b("cancel")
     }), (0, t.jsx)(a.f, {
      disabled: 0 === w.length || _.isPending,
      variant: "primary",
      "data-testid": "create-folder-create-button",
      onClick: () => {
       _.mutate({
        folderName: w
       })
      },
      children: b("create")
     })]
    })]
   })
  })
 }], 110137)
}, 399138, e => {
 "use strict";
 var t = e.i(472293),
  a = e.i(491482),
  r = e.i(376217);
 e.s(["l", 0, function({
  onSuccess: e,
  onError: r
 } = {}) {
  return (0, a.f)({
   mutationFn: async ({
    otid: e,
    targetFolder: a
   }) => (await (0, t.eb)({
    query: {
     folder_id: a.id
    },
    body: {
     speech_otid_list: e
    },
    throwOnError: !0
   }), a),
   onSuccess: e,
   onError: r
  })
 }, "N", 0, function({
  onSuccess: e,
  onError: s
 } = {}) {
  let n = (0, r.d)();
  return (0, a.f)({
   mutationFn: async ({
    otids: e,
    targetFolder: a
   }) => (await (0, t.eb)({
    query: {
     folder_id: a.id
    },
    body: {
     speech_otid_list: e.join(",")
    },
    throwOnError: !0
   }), a),
   onMutate: async ({
    otids: e
   }) => {
    let t = new Set(e);
    await n.cancelQueries({
     queryKey: ["conversations"]
    });
    let a = n.getQueriesData({
     queryKey: ["conversations"]
    }).filter(e => void 0 !== e[1]).map(([e, t]) => ({
     queryKey: e,
     data: t
    }));
    return a.forEach(({
     queryKey: e
    }) => {
     n.setQueryData(e, e => e ? {
      ...e,
      pages: e.pages.map(e => ({
       ...e,
       speeches: e.speeches?.filter(e => !t.has(e.otid)) ?? []
      }))
     } : e)
    }), {
     previousConversations: a
    }
   },
   onError: (e, t, a) => {
    a?.previousConversations && a.previousConversations.forEach(({
     queryKey: e,
     data: t
    }) => {
     n.setQueryData(e, t)
    }), s?.(e)
   },
   onSuccess: t => {
    n.invalidateQueries({
     queryKey: ["conversations"]
    }), e?.(t)
   }
  })
 }, "B", 0, function({
  onSuccess: e,
  onError: s
 } = {}) {
  let n = (0, r.d)();
  return (0, a.f)({
   mutationFn: async ({
    otids: e,
    currentFolderId: a
   }) => {
    await (0, t.rg)({
     query: {
      folder_id: a
     },
     body: {
      otid_list: e.join(",")
     },
     throwOnError: !0
    })
   },
   onError: s,
   onSuccess: () => {
    n.invalidateQueries({
     queryKey: ["conversations"]
    }), n.invalidateQueries({
     queryKey: ["folderDetail"]
    }), e?.()
   }
  })
 }, "M", 0, function({
  onSuccess: e,
  onError: r
 } = {}) {
  return (0, a.f)({
   mutationFn: async ({
    otid: e,
    currentFolderId: a
   }) => (await (0, t.rg)({
    query: {
     folder_id: a
    },
    body: {
     otid_list: e
    },
    throwOnError: !0
   })).data,
   onSuccess: e,
   onError: r
  })
 }])
}, 717579, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(199607),
  r = e.i(453484),
  s = e.i(674609),
  n = e.i(197384),
  i = e.i(348629),
  o = e.i(146524);
 let l = [];
 e.s(["f", 0, function({
  title: e,
  description: c,
  closeTooltip: d,
  action: m,
  leadingAction: p,
  onClose: u,
  onOpenChange: h,
  className: x,
  size: f = "cleanSm",
  isOpen: b = !0,
  "data-testid": g,
  ...y
 }) {
  let v = (0, o.useRef)({}).current,
   w = (0, o.useId)(),
   j = (0, o.useId)();
  return (0, o.useEffect)(() => {
   if (b) return l.push(v), () => {
    l.splice(l.indexOf(v), 1)
   }
  }, [b, v]), (0, t.jsx)(s.f, {
   ...y,
   role: "dialog",
   "aria-modal": !0,
   "aria-labelledby": w,
   "aria-describedby": c ? j : void 0,
   "data-testid": g,
   size: f,
   isOpen: b,
   className: (0, r.P)("rounded-2xl border-clean-border bg-clean-popover shadow-clean-500 [--dialog-padding-x:var(--space-4)]", x),
   onOpenChange: e => {
    (e || l.at(-1) === v) && h?.(e)
   },
   action: null,
   footerClassName: "border-t border-clean-border-subtle py-4 pr-4 pl-6",
   Header: (0, t.jsxs)("div", {
    className: "relative flex-none px-4 pt-4",
    "data-testid": g,
    children: [(0, t.jsxs)("div", {
     className: "flex min-h-6 items-center gap-2 pr-8",
     children: [p, (0, t.jsx)("h2", {
      id: w,
      "data-title": !0,
      "data-testid": `${g??"dialog"}-title`,
      className: "min-w-0 flex-1 truncate font-semibold text-clean-popover-foreground text-md",
      children: e
     })]
    }), c && (0, t.jsx)("p", {
     id: j,
     className: "mt-1 text-sm text-clean-muted-foreground",
     children: c
    }), null !== m && (0, t.jsx)("div", {
     className: "absolute top-3 right-3",
     children: (0, t.jsx)(n.f, {
      caption: d,
      side: "bottom",
      children: (0, t.jsx)(a.f, {
       variant: "secondary",
       shape: "circle",
       "aria-label": d,
       "data-testid": `${g??"dialog"}-close`,
       onFocus: e => e.preventDefault(),
       onClick: () => {
        u ? u() : h?.(!1)
       },
       children: (0, t.jsx)(i.f, {
        size: 20,
        className: "text-clean-muted-foreground"
       })
      })
     })
    })]
   })
  })
 }])
}, 165713, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(341331),
  r = e.i(702790);
 e.s(["f", 0, function({
  className: e,
  variant: s,
  iconStart: n,
  iconEnd: i,
  size: o,
  target: l,
  shape: c = "rectangle",
  "data-testid": d = "link-button",
  ...m
 }) {
  return (0, t.jsx)(a.f, {
   asChild: !0,
   shape: c,
   className: e,
   variant: s,
   iconStart: n,
   iconEnd: i,
   size: o,
   "data-testid": "link-button" !== d ? `${d}-link-button` : d,
   children: (0, t.jsx)(r.default, {
    ...m,
    target: l
   })
  })
 }])
}, 554190, e => {
 "use strict";
 var t = e.i(845739);
 e.s(["P", 0, function(e, t = "text/plain") {
  let a = new Blob([e], {
    type: t
   }),
   r = URL.createObjectURL(a);
  return {
   url: r,
   revokeObjectURL: () => {
    URL.revokeObjectURL(r)
   }
  }
 }, "y", 0, function(e, t) {
  if (/(iP)/g.test(navigator.userAgent)) return window.alert("Your device does not support files downloading. Please try again in desktop browser."), window.open(e, "_blank"), !1;
  if ("u" > typeof document) {
   let a = document.createElement("a");
   a.download = t, a.href = e, document.body.appendChild(a), a.click(), document.body.removeChild(a)
  }
  return !0
 }, "Z", 0, function(e) {
  return `data:image/svg+xml;base64,${t.Buffer.from(e).toString("base64")}`
 }])
}]);

//# sourceMappingURL=01o1-c6999az9.js.map