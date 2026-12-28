(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 659708, e => {
 "use strict";
 var t = e.i(731145);
 let r = /[T ]/,
  n = /[Z ]/i,
  i = /([Z+-].*)$/,
  a = /^-?(?:(\d{3})|(\d{2})(?:-?(\d{2}))?|W(\d{2})(?:-?(\d{1}))?|)$/,
  s = /^(\d{2}(?:[.,]\d*)?)(?::?(\d{2}(?:[.,]\d*)?))?(?::?(\d{2}(?:[.,]\d*)?))?$/,
  o = /^([+-])(\d{2})(?::?(\d{2}))?$/;

 function l(e) {
  return e ? parseInt(e) : 1
 }

 function u(e) {
  return e && parseFloat(e.replace(",", ".")) || 0
 }
 let c = [31, null, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

 function d(e) {
  return e % 400 == 0 || e % 4 == 0 && e % 100 != 0
 }
 e.s(["f", 0, function(e, f) {
  let m, p, g = f?.additionalDigits ?? 2,
   h = function(e) {
    let t, a = {},
     s = e.split(r);
    if (s.length > 2) return a;
    if (/:/.test(s[0]) ? t = s[0] : (a.date = s[0], t = s[1], n.test(a.date) && (a.date = e.split(n)[0], t = e.substr(a.date.length, e.length))), t) {
     let e = i.exec(t);
     e ? (a.time = t.replace(e[1], ""), a.timezone = e[1]) : a.time = t
    }
    return a
   }(e);
  if (h.date) {
   let e = function(e, t) {
    let r = RegExp("^(?:(\\d{4}|[+-]\\d{" + (4 + t) + "})|(\\d{2}|[+-]\\d{" + (2 + t) + "})$)"),
     n = e.match(r);
    if (!n) return {
     year: 0 / 0,
     restDateString: ""
    };
    let i = n[1] ? parseInt(n[1]) : null,
     a = n[2] ? parseInt(n[2]) : null;
    return {
     year: null === a ? i : 100 * a,
     restDateString: e.slice((n[1] || n[2]).length)
    }
   }(h.date, g);
   m = function(e, t) {
    var r, n, i, s, o, u, f, m, p, g;
    if (null === t) return new Date(0 / 0);
    let h = e.match(a);
    if (!h) return new Date(0 / 0);
    let _ = !!h[4],
     v = l(h[1]),
     y = l(h[2]) - 1,
     x = l(h[3]),
     b = l(h[4]),
     w = l(h[5]) - 1;
    if (_) {
     let e, a;
     return (r = b, n = w, r >= 1 && r <= 53 && n >= 0 && n <= 6) ? (i = t, s = b, o = w, (e = new Date(0)).setUTCFullYear(i, 0, 4), a = e.getUTCDay() || 7, e.setUTCDate(e.getUTCDate() + ((s - 1) * 7 + o + 1 - a)), e) : new Date(0 / 0)
    } {
     let e = new Date(0);
     return (u = t, f = y, m = x, f >= 0 && f <= 11 && m >= 1 && m <= (c[f] || (d(u) ? 29 : 28)) && (p = t, (g = v) >= 1 && g <= (d(p) ? 366 : 365))) ? (e.setUTCFullYear(t, y, Math.max(v, x)), e) : new Date(0 / 0)
    }
   }(e.restDateString, e.year)
  }
  if (!m || isNaN(m.getTime())) return new Date(0 / 0);
  let _ = m.getTime(),
   v = 0;
  if (h.time && isNaN(v = function(e) {
    var r, n, i;
    let a = e.match(s);
    if (!a) return 0 / 0;
    let o = u(a[1]),
     l = u(a[2]),
     c = u(a[3]);
    return (r = o, n = l, i = c, 24 === r ? 0 === n && 0 === i : i >= 0 && i < 60 && n >= 0 && n < 60 && r >= 0 && r < 25) ? o * t.r + l * t.z + 1e3 * c : 0 / 0
   }(h.time))) return new Date(0 / 0);
  if (h.timezone) {
   if (isNaN(p = function(e) {
     var r;
     if ("Z" === e) return 0;
     let n = e.match(o);
     if (!n) return 0;
     let i = "+" === n[1] ? -1 : 1,
      a = parseInt(n[2]),
      s = n[3] && parseInt(n[3]) || 0;
     return (r = s) >= 0 && r <= 59 ? i * (a * t.r + s * t.z) : 0 / 0
    }(h.timezone))) return new Date(0 / 0)
  } else {
   let e = new Date(_ + v),
    t = new Date(0);
   return t.setFullYear(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate()), t.setHours(e.getUTCHours(), e.getUTCMinutes(), e.getUTCSeconds(), e.getUTCMilliseconds()), t
  }
  return new Date(_ + v + p)
 }])
}, 758922, 36696, e => {
 "use strict";
 var t = e.i(81561);
 e.s(["f", 0, function() {
  return (0, t.f)(Date.now())
 }], 758922);
 var r = e.i(146524),
  n = e.i(965296);
 e.s(["f", 0, function() {
  let [e, t] = (0, r.useState)(() => new Date().getMinutes());
  return (0, r.useEffect)(() => {
   let e = new Date,
    r = e.getSeconds(),
    i = e.getMilliseconds(),
    a = r * n.d + i,
    s = n.I - a,
    o = null,
    l = setTimeout(() => {
     t(new Date().getMinutes()), o = setInterval(() => {
      t(new Date().getMinutes())
     }, n.I)
    }, s);
   return () => {
    clearTimeout(l), o && clearInterval(o)
   }
  }, []), e
 }], 36696)
}, 975181, 188865, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(39674),
  n = e.i(453484),
  i = e.i(475999),
  a = e.i(743449),
  s = e.i(146524),
  o = e.i(199607),
  l = e.i(674609),
  u = e.i(197384),
  c = e.i(348629);
 let d = [];

 function f({
  title: e,
  description: r,
  closeTooltip: i,
  action: a,
  leadingAction: m,
  onClose: p,
  onOpenChange: g,
  className: h,
  size: _ = "cleanSm",
  isOpen: v = !0,
  "data-testid": y,
  ...x
 }) {
  let b = (0, s.useRef)({}).current;
  return (0, s.useEffect)(() => {
   if (v) return d.push(b), () => {
    d.splice(d.indexOf(b), 1)
   }
  }, [v, b]), (0, t.jsx)(l.f, {
   ...x,
   "data-testid": y,
   size: _,
   isOpen: v,
   className: (0, n.P)("rounded-2xl border-clean-border bg-clean-popover shadow-clean-500 [--dialog-padding-x:var(--space-4)]", h),
   onOpenChange: e => {
    (e || d.at(-1) === b) && g?.(e)
   },
   action: null,
   footerClassName: "border-t border-clean-border-subtle py-4 pr-4 pl-6",
   Header: (0, t.jsxs)("div", {
    className: "relative flex-none px-4 pt-4",
    "data-testid": y,
    children: [(0, t.jsxs)("div", {
     className: "flex min-h-6 items-center gap-2 pr-8",
     children: [m, (0, t.jsx)("h2", {
      "data-title": !0,
      "data-testid": `${y??"dialog"}-title`,
      className: "min-w-0 flex-1 truncate font-semibold text-clean-popover-foreground text-md",
      children: e
     })]
    }), r && (0, t.jsx)("p", {
     className: "mt-1 text-sm text-clean-muted-foreground",
     children: r
    }), null !== a && (0, t.jsx)("div", {
     className: "absolute top-3 right-3",
     children: (0, t.jsx)(u.f, {
      caption: i,
      side: "bottom",
      children: (0, t.jsx)(o.f, {
       variant: "secondary",
       shape: "circle",
       "aria-label": i,
       "data-testid": `${y??"dialog"}-close`,
       onFocus: e => e.preventDefault(),
       onClick: () => {
        p ? p() : g?.(!1)
       },
       children: (0, t.jsx)(c.f, {
        size: 20,
        className: "text-clean-muted-foreground"
       })
      })
     })
    })]
   })
  })
 }
 e.s(["f", 0, f], 188865), e.s(["CleanConfirmModal", 0, function({
  title: e,
  message: o,
  danger: l = !1,
  cancelText: u,
  confirmText: c,
  contentClassName: d,
  done: m,
  track: p,
  "data-testid": g = "confirm-modal",
  isDismissible: h = !1
 }) {
  let _ = (0, a.r)("common.button");
  return (0, s.useEffect)(() => {
   p?.openModal?.()
  }, []), (0, t.jsx)(f, {
   closeTooltip: _("close"),
   size: "cleanDefault",
   isOpen: !0,
   title: e,
   onOpenChange: e => {
    !e && h && (p?.dismissed?.(), m(null))
   },
   action: h ? void 0 : null,
   Footer: (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)(r.T, {
     variant: "outline",
     onClick: () => {
      p?.cancel?.(), m(!1)
     },
     "data-testid": `${g}-cancel-button`,
     children: u || _("cancel")
    }), (0, t.jsx)(r.T, {
     variant: l ? "critical" : "primary",
     onClick: () => {
      p?.confirmed?.(), m(!0)
     },
     "data-testid": `${g}-confirm-button`,
     children: c || _("ok")
    })]
   }),
   "data-testid": g,
   children: (0, t.jsx)(i.d, {
    className: (0, n.P)("text-sm text-clean-popover-foreground", "[&_p]:!font-normal [&>p:not(:last-child)]:!mb-2", "[&>p:first-child]:!text-sm [&>p:first-child]:!text-clean-popover-foreground", "[&>p:last-child]:!text-sm [&>p:last-child]:!text-clean-secondary-foreground", d),
    children: o
   })
  })
 }], 975181)
}, 303006, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(341331),
  n = e.i(475999),
  i = e.i(674609),
  a = e.i(743449),
  s = e.i(146524);
 e.s(["ConfirmModal", 0, function({
  title: e,
  message: o,
  danger: l = !1,
  cancelText: u,
  confirmText: c,
  contentClassName: d,
  done: f,
  track: m,
  "data-testid": p = "confirm-modal",
  isDismissible: g = !1
 }) {
  let h = (0, a.r)("common.button");
  return (0, s.useEffect)(() => {
   m?.openModal?.()
  }, []), (0, t.jsx)(i.f, {
   size: "sm",
   isOpen: !0,
   title: e,
   onOpenChange: e => {
    !e && g && (m?.dismissed?.(), f(null))
   },
   action: g ? void 0 : null,
   Footer: (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)(r.f, {
     variant: "softNeutral",
     version: "legacy",
     onClick: () => {
      m?.cancel?.(), f(!1)
     },
     "data-testid": `${p}-cancel-button`,
     children: u || h("cancel")
    }), (0, t.jsx)(r.f, {
     variant: l ? "negative" : "primary",
     onClick: () => {
      m?.confirmed?.(), f(!0)
     },
     "data-testid": `${p}-confirm-button`,
     children: c || h("ok")
    })]
   }),
   "data-testid": p,
   children: (0, t.jsx)(n.d, {
    className: d,
    children: o
   })
  })
 }])
}, 131749, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524),
  n = e.i(453484);
 let i = (0, n.F)({
   base: "w-full border-separate border-spacing-0 text-sm"
  }),
  a = (0, n.F)({
   base: "bg-default text-default font-semibold text-sm"
  }),
  s = (0, n.F)({
   base: "transition-colors [tbody_&:hover]:bg-default-hover",
   variants: {
    interactive: {
     true: "cursor-pointer"
    }
   }
  }),
  o = "text-sm text-default px-3 py-2",
  l = (0, n.F)({
   base: o,
   variants: {
    align: {
     start: "text-left",
     end: "text-right"
    },
    variant: {
     default: "border-b border-subtle [tbody_tr:last-child_&]:border-b-0",
     floating: ""
    },
    size: {
     single: "h-14",
     multi: "h-[72px]"
    }
   },
   defaultVariants: {
    align: "start",
    variant: "default",
    size: "single"
   }
  }),
  u = (0, n.F)({
   base: (0, n.P)(o, "h-12 font-semibold border-b border-subtle"),
   variants: {
    align: {
     start: "text-left",
     end: "text-right"
    }
   },
   defaultVariants: {
    align: "start"
   }
  }),
  c = (0, r.createContext)("default"),
  d = (0, r.createContext)(null),
  f = (e, t) => {
   let n = (0, r.useContext)(d);
   return void 0 !== e ? e || void 0 : n ? `${n}-${t}` : void 0
  },
  m = (0, r.forwardRef)(({
   className: e,
   bordered: r = !1,
   maxHeight: a,
   variant: s = "default",
   children: o,
   "data-testid": l,
   "aria-label": u,
   "aria-labelledby": f,
   ...m
  }, p) => {
   let g = l || "table";
   return (0, t.jsx)(c.Provider, {
    value: s,
    children: (0, t.jsx)(d.Provider, {
     value: g,
     children: (0, t.jsx)("div", {
      className: (0, n.P)("relative w-full", r ? "rounded-lg border border-subtle overflow-hidden" : ""),
      children: (0, t.jsx)("div", {
       className: "relative w-full overflow-auto",
       style: a ? {
        maxHeight: a
       } : void 0,
       children: (0, t.jsx)("table", {
        ref: p,
        className: (0, n.P)(i(), e),
        "data-testid": l || void 0,
        "aria-label": u,
        "aria-labelledby": f,
        ...m,
        children: o
       })
      })
     })
    })
   })
  }),
  p = (0, r.forwardRef)(({
   className: e,
   "data-testid": r,
   ...i
  }, s) => {
   let o = f(r, "header");
   return (0, t.jsx)("thead", {
    ref: s,
    className: (0, n.P)(a(), e),
    "data-testid": o,
    ...i
   })
  }),
  g = (0, r.forwardRef)(({
   className: e,
   "data-testid": r,
   ...n
  }, i) => {
   let a = f(r, "body");
   return (0, t.jsx)("tbody", {
    ref: i,
    className: e,
    "data-testid": a,
    ...n
   })
  }),
  h = (0, r.forwardRef)(({
   className: e,
   interactive: r,
   "data-testid": i,
   onClick: a,
   ...o
  }, l) => {
   let u = f(i, "row");
   return (0, t.jsx)("tr", {
    ref: l,
    className: (0, n.P)(s({
     interactive: r
    }), e),
    "data-testid": u,
    role: r ? "button" : void 0,
    tabIndex: r ? 0 : void 0,
    onClick: a,
    onKeyDown: e => {
     r && a && ("Enter" === e.key || " " === e.key) && (e.preventDefault(), a(e))
    },
    ...o
   })
  }),
  _ = ({
   align: e,
   children: r
  }) => (0, t.jsx)("div", {
   className: (0, n.P)("flex items-center", "end" === e && "justify-end"),
   children: r
  }),
  v = (0, r.forwardRef)(({
   className: e,
   align: r,
   children: i,
   "data-testid": a,
   ...s
  }, o) => {
   let l = f(a, "head");
   return (0, t.jsx)("th", {
    ref: o,
    className: (0, n.P)(u({
     align: r
    }), e),
    "data-testid": l,
    ...s,
    children: (0, t.jsx)(_, {
     align: r,
     children: i
    })
   })
  }),
  y = (0, r.forwardRef)(({
   className: e,
   align: i,
   size: a,
   children: s,
   "data-testid": o,
   ...u
  }, d) => {
   let m = (0, r.useContext)(c),
    p = f(o, "cell");
   return (0, t.jsx)("td", {
    ref: d,
    className: (0, n.P)(l({
     align: i,
     variant: m,
     size: a
    }), e),
    "data-testid": p,
    ...u,
    children: (0, t.jsx)(_, {
     align: i,
     children: s
    })
   })
  });
 e.s(["s", 0, m, "z", 0, g, "d", 0, y, "U", 0, v, "E", 0, p, "N", 0, h])
}, 93436, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(816903),
  n = e.i(146524),
  i = e.i(453484),
  a = e.i(268056);
 let s = e => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
  o = (0, n.forwardRef)((e, a) => {
   var o, f;
   let m, {
     tags: p,
     onTagChange: g,
     appendEnd: h,
     onInvalidTagChange: _,
     onSearchTextChange: v,
     options: y,
     renderOption: x = u,
     renderTag: b = d,
     className: w,
     validateSearchText: E,
     inputProps: j = {},
     placeholder: k,
     delimiters: C = ", ;\n",
     emailDelimiters: T = "",
     "data-testid": N = "tag-input",
     limit: M,
     onFocusChange: D,
     hasError: I,
     filterOverrideFn: O,
     disabled: S = !1,
     searchText: F,
     createTagsOnBlur: P = !0,
     ...A
    } = e,
    R = (0, n.useMemo)(() => [...C], [C]),
    $ = (0, n.useMemo)(() => [...new Set(T)].filter(e => !R.includes(e)), [T, R]),
    z = (0, n.useMemo)(() => RegExp(R.map(s).join("|"), "g"), [R]),
    L = (0, n.useMemo)(() => [...R, ...$].map(s).join("|"), [R, $]),
    U = (0, n.useMemo)(() => RegExp(L, "g"), [L]),
    q = (0, n.useMemo)(() => RegExp(`(${L})`, "g"), [L]),
    B = (0, n.useCallback)(e => {
     let t = e.split(q),
      n = [],
      i = "";
     for (let e = 0; e < t.length; e++) {
      let a = t[e] ?? "";
      if (e % 2 == 0 || $.includes(a) && !(0, r.validate)(i.trim())) {
       i += a;
       continue
      }
      n.push(i), i = ""
     }
     return {
      values: n,
      buffer: i
     }
    }, [q, $]),
    K = (0, n.useCallback)(e => {
     let {
      values: t,
      buffer: r
     } = B(e);
     return [...t, ...r.length > 0 ? [r] : []].map(e => e.trim()).filter(e => e.length > 0)
    }, [B]),
    Q = (0, n.useCallback)(e => B(e).buffer, [B]),
    [H, W] = (0, n.useState)(-1),
    Z = (0, n.useRef)(null),
    Y = (0, n.useRef)(null),
    V = (0, n.useRef)([]),
    G = (0, n.useRef)(null),
    [X, J] = (0, n.useState)(!1),
    [ee, et] = (0, n.useState)(null);
   (0, n.useImperativeHandle)(a, () => ({
    focus: () => {
     G.current?.focus()
    }
   })), ! function({
    ref: e,
    onClickOutside: t
   }) {
    (0, n.useEffect)(() => {
     function r(r) {
      e.current && !e.current.contains(r?.target) && t(r)
     }
     return document.addEventListener("mousedown", r), () => {
      document.removeEventListener("mousedown", r)
     }
    }, [e, t])
   }({
    ref: Y,
    onClickOutside: function() {
     et(null)
    }
   });
   let [er, en] = (0, n.useState)(""), ei = F ?? er, ea = e => {
    v?.(e), en(e)
   };
   o = () => {
    0 === ei.length && _?.([])
   }, f = [ei], (m = (0, n.useRef)(o)).current = o, (0, n.useEffect)(() => m.current(), f);
   let es = O ? O(ei) : y?.filter(e => e.toLowerCase().includes(ei.toLowerCase()) && !p.includes(e))?.slice(0, 10) ?? [];

   function eo(e) {
    g([...new Set("number" == typeof M ? e.slice(0, M) : e)])
   }

   function el(e, t) {
    if (t instanceof KeyboardEvent) {
     let n = $.includes(t.key),
      i = R.includes(t.key) || "Enter" === t.key;
     if (!i && !n) return [];
     if (n && !i) {
      let t = Q(e).trim();
      if (!(0, r.validate)(t)) return []
     }
    } else if (!(t instanceof ClipboardEvent || t instanceof FocusEvent)) return [];
    let [n, i] = K(e).reduce((e, t) => (e[Number(E?.(t) === !1)].push(t), e), [
     [],
     []
    ]), a = e.match(U)?.[0] ?? "";
    return ea(i.join(a)), _?.(i), n
   }
   es.length && H < 0 && W(0), !es.length && H >= 0 && W(-1);
   let eu = (0, n.useCallback)((e, t) => {
    V.current[t] = e
   }, []);
   (0, n.useEffect)(() => {
    H >= 0 && V.current[H] && V.current[H]?.scrollIntoView({
     block: "nearest"
    })
   }, [H]);
   let ec = null !== k && !ei && 0 === p.length;
   (0, n.useEffect)(() => {
    ei.length > 0 && G.current?.focus()
   }, [ei.length > 0]);
   let [ed, ef] = (0, n.useState)();
   return (0, n.useLayoutEffect)(() => {
    let e;

    function t() {
     let t = Z.current?.getBoundingClientRect();
     ef(t), e && (e.top !== t?.top || e.left !== t.left) && (Y.current?.style.setProperty("top", `${t?.bottom}px`), Y.current?.style.setProperty("left", `${t?.left}px`), Y.current?.style.setProperty("maxHeight", `${window.innerHeight-(t?.bottom??0)}`)), e = t
    }
    window.addEventListener("scroll", t, !0), window.addEventListener("resize", t, !0);
    let r = new IntersectionObserver(e => {
     e[0]?.intersectionRatio === 0 && J(!1)
    }, {
     threshold: [0]
    });
    return Z.current && r.observe(Z.current), () => {
     window.removeEventListener("scroll", t, !0), window.removeEventListener("resize", t, !0), Z.current && r.unobserve(Z.current)
    }
   }, []), (0, t.jsxs)("div", {
    className: "relative w-full",
    ref: Z,
    children: [(0, t.jsxs)("div", {
     ...A,
     className: (0, i.P)(w, "flex flex-wrap items-center rounded-lg border cursor-text focus-within-glow-primary px-3 py-[7px] overflow-hidden gap-1", !I && "hover:border-content-muted", I ? "border-negative-strong" : "border-default", !I && 0 === ei.length && 0 === p.length && "focus-within:border-state-selected focus-within:ring-2 focus-within:hover:border-state-selected"),
     tabIndex: 0,
     role: "textbox",
     onBlur: function(e) {
      let t = Z.current?.contains(e.relatedTarget),
       r = ee && Z.current?.contains(ee);
      if (!t && !r) {
       if (P) {
        let t = el(ei, e.nativeEvent);
        t.length > 0 && (eo([...p, ...t]), e.preventDefault())
       }
       J(!1)
      }
     },
     onFocus: function() {
      J(!0), D?.()
     },
     children: [p.map(e => (0, t.jsx)(c, {
      renderTag: b,
      label: e,
      onRemove: () => {
       eo(p.filter(t => t !== e))
      },
      "data-testid": `${N}-chip`,
      disabled: S
     }, e)), (0, t.jsx)("input", {
      ref: G,
      type: "text",
      value: ei,
      onChange: function(e) {
       let t = e.target.value.replace(RegExp(`^[${z.source}]+`), ""),
        r = t.split(z).map(e => e.trim()).filter(e => E && !E(e));
       r.length > 0 && 0 === es.length ? _?.(r) : _?.([]), ea(t)
      },
      onKeyDown: function(e) {
       if (!X) return;
       if (es.length > 0 && ei.length > 0) {
        if ("ArrowDown" === e.key) {
         e.preventDefault(), W(e => e < es.length - 1 ? e + 1 : 0);
         return
        }
        if ("ArrowUp" === e.key) {
         e.preventDefault(), W(e => e > 0 ? e - 1 : es.length - 1);
         return
        }
        if ("Enter" === e.key && H >= 0) {
         e.preventDefault();
         let t = es[H];
         t && (W(-1), _?.([]), ea(""), eo([...p, t]));
         return
        }
       }
       if ("Backspace" === e.key && "" === ei) return void eo(p.slice(0, -1));
       let t = el(ei, e.nativeEvent);
       t.length > 0 && (eo([...p, ...t]), e.preventDefault())
      },
      onPaste: function(e) {
       if (e.preventDefault(), null === e.clipboardData) return;
       let t = el(ei + e.clipboardData.getData("text"), e.nativeEvent);
       t.length > 0 && eo([...p, ...t])
      },
      onFocus: function() {
       D?.()
      },
      "data-testid": N,
      ...j,
      className: (0, i.P)("bg-transparent placeholder:text-muted", j.className, "flex-1 outline-none select-none", void 0 !== M && p.length >= M && "bg-default"),
      placeholder: ec ? k : void 0,
      disabled: void 0 !== M && p.length >= M || S
     }), h]
    }), (0, t.jsx)("div", {
     ref: Y,
     className: "fixed w-full overflow-y-auto z-10 border p-2 bg-[#fff] rounded-md shadow-sm",
     style: {
      display: X && ei.length > 0 && es.length > 0 ? "block" : "none",
      width: Z.current?.clientWidth ?? "100px",
      top: ed?.bottom,
      left: ed?.left,
      maxHeight: window.innerHeight - (ed?.bottom ?? 0)
     },
     children: X && ei.length > 0 && es.length > 0 && (0, t.jsx)("div", {
      className: "flex flex-col w-full z-10",
      children: es.map((e, r) => (0, t.jsx)(l, {
       ref: e => eu(e, r),
       "data-testid": `${N}-suggestion`,
       children: (0, t.jsx)(x, {
        option: e,
        onMouseEnter: e => {
         et(e.currentTarget), W(r)
        },
        isSelected: H === r,
        onClick: () => {
         W(-1), _?.([]), ea(""), eo([...p, e])
        }
       })
      }, `${e}-${r}`))
     })
    })]
   })
  }),
  l = (0, n.forwardRef)(({
   children: e,
   "data-testid": r
  }, n) => (0, t.jsx)("div", {
   "data-testid": r,
   ref: n,
   children: e
  }));

 function u({
  option: e,
  isSelected: r,
  onClick: n,
  onMouseEnter: a
 }) {
  return (0, t.jsx)("button", {
   onClick: n,
   className: (0, i.P)("flex gap-2 items-center w-full py-1 px-2 rounded-md", {
    "bg-default-hover": r,
    "hover:bg-default-hover": !r
   }),
   onMouseEnter: a,
   children: (0, t.jsx)("span", {
    children: e
   })
  })
 }

 function c({
  renderTag: e,
  ...t
 }) {
  return e(t)
 }

 function d({
  label: e,
  onRemove: r,
  disabled: n
 }) {
  return (0, t.jsx)(a.z, {
   onClose: r,
   disabled: n,
   children: e
  })
 }
 e.s(["f", 0, o], 93436)
}, 323294, e => {
 "use strict";
 var t = e.i(224697);
 e.s(["f", () => t.f])
}, 537846, e => {
 "use strict";
 var t = e.i(323120);
 e.s(["f", () => t.f])
}, 329030, e => {
 "use strict";
 var t = e.i(467106);
 e.s(["f", () => t.f])
}, 326131, e => {
 "use strict";
 var t = e.i(497386);
 e.s(["f", () => t.f])
}, 670351, e => {
 "use strict";
 var t = e.i(853174);
 e.s(["f", () => t.f])
}, 618339, e => {
 "use strict";
 var t = e.i(320451);
 e.s(["f", () => t.f])
}, 560395, 779202, e => {
 "use strict";
 var t = e.i(238296);
 e.s(["f", () => t.f], 560395);
 var r = e.i(382202);
 e.s(["f", () => r.f], 779202)
}, 813712, e => {
 "use strict";
 var t = e.i(361257);
 e.s(["f", () => t.f])
}, 800097, e => {
 "use strict";
 var t = e.i(924158);
 e.s(["f", () => t.f])
}, 511890, e => {
 "use strict";
 var t = e.i(86244);
 e.s(["f", () => t.f])
}, 357683, e => {
 "use strict";
 var t = e.i(754779);
 e.s(["f", () => t.f])
}, 103336, e => {
 "use strict";
 var t = e.i(287008);
 e.s(["f", () => t.f])
}, 28612, e => {
 "use strict";
 var t = e.i(400479);
 e.s(["f", () => t.f])
}, 776049, e => {
 "use strict";
 var t = e.i(764229);
 e.s(["f", () => t.f])
}, 662289, e => {
 "use strict";
 var t = e.i(205617);
 e.s(["f", () => t.f])
}, 529500, e => {
 "use strict";
 var t = e.i(847363);
 e.s(["f", () => t.f])
}, 372200, e => {
 "use strict";
 var t = e.i(910644);
 e.s(["f", () => t.f])
}, 355620, e => {
 "use strict";
 var t = e.i(295017);
 e.s(["f", () => t.f])
}, 35013, e => {
 "use strict";
 var t = e.i(75571);
 e.s(["f", () => t.f])
}, 378684, e => {
 "use strict";
 var t = e.i(576368);
 e.s(["f", () => t.f])
}, 230925, e => {
 e.q("https://assets.otter.ai/_next/static/media/empty-comments.0a-l31zk6mgrd.png")
}, 335427, e => {
 e.q("https://assets.otter.ai/_next/static/media/empty-outline.0lsgn98b42gby.svg")
}, 187067, e => {
 "use strict";
 var t = e.i(393527),
  r = e.i(562208);
 let n = {
  blackFriday: {
   pro: "IATHUMBF26PROA50OFF",
   business: "IATHUMBF26BIZA50OFF"
  },
  cyberMonday: {
   pro: "IATHUMCM26PROA50OFF",
   business: "IATHUMCM26BIZA50OFF"
  }
 };

 function i({
  campaign: e,
  isBusiness: t
 }) {
  let r = n[e];
  return t ? r.business : r.pro
 }
 let a = {
  blackFriday: t.n,
  cyberMonday: t.W
 };
 e.s(["o", 0, "bfcm_2026_cm", "V", 0, {
  day: "period.day",
  week: "period.week",
  month: "period.month",
  year: "period.year"
 }, "v", 0, function({
  requestedCode: e,
  isBusiness: t,
  campaign: r
 }) {
  let n = t ? "BIZ" : "PRO";
  return e && a[r].has(e) && e.includes(`26${n}A`) ? e : i({
   campaign: r,
   isBusiness: t
  })
 }, "T", 0, i, "K", 0, function(e) {
  return `${r.H.SETTINGS_PLAN}?action=${t.t}&code=${e}`
 }, "M", 0, function({
  annualPrice: e,
  seats: t
 }) {
  let r = Math.round(100 * Number(e)) * t,
   n = Math.round(.5 * r);
  return {
   annualTotal: r / 100,
   saleTotal: (r - n) / 100
  }
 }, "a", 0, function(e) {
  let t = i({
   campaign: e,
   isBusiness: !1
  });
  return `${r.H.PURCHASE_PRO_PLAN}?h=year&code=${t}`
 }, "d", 0, function(e) {
  return !!e && t.p.has(e)
 }])
}, 935573, e => {
 "use strict";
 var t = e.i(469171),
  r = e.i(187067);
 e.s(["f", 0, function() {
  return {
   campaign: (0, t.f)(r.o) ? "cyberMonday" : "blackFriday",
   isLoading: (0, t.J)()
  }
 }])
}, 684126, e => {
 "use strict";
 var t = e.i(832531),
  r = e.i(565729),
  n = e.i(538627),
  i = e.i(276508),
  a = e.i(907811),
  s = e.i(808211);
 e.s(["f", 0, function() {
  let {
   data: e,
   isLoading: o
  } = (0, t.f)((0, r.f)()), {
   workspace: l,
   adminStatus: u,
   isLoading: c
  } = (0, n.f)();
  if (o || c || !e) return !1;
  let d = (0, s.y)(e),
   f = !!u?.isAdmin;
  return f && !(0, s.M)(e, l, f) && !(0, s.c)(e) && !(0, s.p)(e) && !(0, s.J)(e) && !(0, s.a)(e) && e.plan_type !== i.Y.ENTERPRISE && !d && !l?.settings?.sales_assisted && e.plan?.cycle === "month" && (0, a.z)(e)?.cycle === "month"
 }])
}, 929990, e => {
 "use strict";
 var t = e.i(215435),
  r = e.i(899824);
 let n = "bfcm2026OfferModal";
 e.s(["y", 0, function() {
  (0, r.z)((0, t.Fz)({
   Screen: "planPage",
   CtaType: n
  }))
 }, "R", 0, function({
  couponCode: e,
  planType: i
 }) {
  (0, r.z)((0, t.VY)({
   Screen: "planPage",
   UIInteractionType: "primaryActivate",
   SourceType: n,
   SourceId: e,
   BillingCycle: "year",
   PlanType: i
  }))
 }, "z", 0, function({
  sourceType: e,
  planType: n
 }) {
  (0, r.z)((0, t.VY)({
   Screen: "sideNav",
   UIInteractionType: "primaryActivate",
   SourceType: e,
   PlanType: n
  }))
 }])
}, 560551, e => {
 "use strict";
 e.s(["f", 0, {
  ALL: "auto_join_all",
  ORGANIZED_BY_ME: "auto_join_my_mtgs",
  EXTERNAL: "auto_join_external",
  INTERNAL: "auto_join_internal",
  USER_SELECTED: "auto_join_user_sel"
 }])
}, 402045, 366322, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(341331),
  n = e.i(824504),
  i = e.i(592116),
  a = e.i(146524),
  s = e.i(124447),
  o = e.i(104317),
  l = e.i(609311),
  u = e.i(636676),
  c = e.i(283680),
  d = e.i(548783);

 function f() {
  let [e, t] = (0, n.q)(u.N), [r] = (0, n.q)(u.Z), i = (0, a.useCallback)(() => {
   if (!r?.lastWord) return;
   let e = document.getElementById("transcript-block")?.getBoundingClientRect();
   if (!e) return;
   let n = r.lastWord.getAttribute("data-offset");
   if (!n) return;
   let i = document.querySelector(`.transcript-word[data-offset="${n}"]`);
   if (!i) return;
   let {
    bottom: a
   } = i.getBoundingClientRect(), s = (0, c.f)(a, 216);
   t({
    x: e.left + e.width / 2,
    y: s
   })
  }, [t, r]);
  return (0, a.useEffect)(() => {
   i()
  }, [i]), (0, d.f)(i), {
   position: e
  }
 }
 e.s(["f", 0, f], 366322);
 let m = ({
  inline: e = !1
 }) => {
  let s = (0, i.r)("annotations.collaboratorPermission"),
   [l, c] = (0, n.q)(u.G),
   d = (0, n.F)(u.O),
   {
    position: m
   } = f(),
   p = () => {
    d(e => l ? [...e, l.info] : e), c(null)
   };
  return (0, a.useEffect)(() => () => {
   let e = l?.triggeringElement;
   e && setTimeout(() => {
    e.focus()
   }, 0)
  }, []), (0, t.jsx)(t.Fragment, {
   children: l?.info && (0, t.jsx)(o.f, {
    onClose: () => c(null),
    children: n => (0, t.jsxs)("div", {
     className: "w-[400px] bg-default shadow-lg rounded-xl border-subtle border",
     style: {
      position: e ? "absolute" : "fixed",
      left: e ? "0" : `${m.x}px`,
      top: e ? "0" : `${m.y}px`,
      transform: e ? "none" : "translateX(-50%)",
      zIndex: e ? n + 10 : n
     },
     "data-testid": "collaborator-permission-dialog",
     children: [(0, t.jsx)("div", {
      className: "px-6 py-4",
      children: (0, t.jsx)("p", {
       className: "text-sm text-default",
       children: s("message", {
        email: l?.info?.email ?? ""
       })
      })
     }), (0, t.jsxs)("div", {
      className: "flex gap-2 justify-end px-6 py-4 border-t border-subtle",
      children: [(0, t.jsx)(r.f, {
       variant: "outlineNeutral",
       version: "legacy",
       size: "md",
       onClick: () => c(null),
       "data-testid": "collaborator-permission-cancel",
       children: s("cancel")
      }), (0, t.jsx)(r.f, {
       variant: "primary",
       size: "md",
       onClick: p,
       "data-testid": "collaborator-permission-confirm",
       autoFocus: !0,
       children: s("confirm")
      })]
     })]
    })
   })
  })
 };
 e.s(["f", 0, function(e) {
  return (0, t.jsx)(s.m, {
   fallback: null,
   onError: (0, l.f)({
    loggerName: "annotations",
    eventName: "AnnotationError",
    section: "CollaboratorPermissionDialog"
   }),
   children: (0, t.jsx)(m, {
    ...e
   })
  })
 }], 402045)
}, 663024, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(595430),
  n = e.i(273289),
  i = e.i(316057),
  a = e.i(453484),
  s = e.i(45994),
  o = e.i(491969),
  l = e.i(662289),
  u = e.i(832531),
  c = e.i(824504),
  d = e.i(592116),
  f = e.i(146524),
  m = e.i(124447),
  p = e.i(844421),
  g = e.i(533975),
  h = e.i(602675),
  _ = e.i(579610),
  v = e.i(671222),
  y = e.i(534992),
  x = e.i(609311),
  b = e.i(704879),
  w = e.i(36240),
  E = e.i(822273),
  j = e.i(76988),
  k = e.i(636676),
  C = e.i(820732),
  T = e.i(691294);

 function N({
  otid: e,
  textareaClassName: m,
  zIndex: x,
  size: M = "sm",
  preExistingAnnotation: D,
  onBeforeSendComment: I,
  onSendComment: O
 }) {
  let S = (0, d.r)("annotations.comment"),
   F = (0, d.r)("annotations.sidebar"),
   {
    data: P
   } = (0, u.f)((0, y.G)()),
   {
    data: A = []
   } = (0, u.f)((0, v.f)(e)),
   [R, $] = (0, f.useState)(!0),
   z = (0, c.F)(k.V),
   L = (0, c.F)(k.Y),
   U = (0, c.F)(k.G),
   [q] = (0, c.q)(k.Z),
   [B] = (0, c.q)(k.O),
   [K, Q] = (0, f.useState)(!1),
   [H, W] = (0, f.useState)(new Map),
   Z = (0, f.useRef)(null),
   {
    isLive: Y
   } = (0, b.f)({
    otid: e
   }),
   {
    data: V
   } = (0, E.t)(e, ["annotations", "can_comment", "permissions"]),
   {
    trackAddComment: G
   } = (0, T.f)({
    otid: e
   }),
   {
    getActiveSentenceSelection: X,
    getLast2SentencesSelection: J
   } = (0, C.f)({
    otid: e
   }),
   {
    addSharedEmail: ee
   } = (0, j.A)(e),
   {
    mutateAsync: et
   } = (0, h.f)({
    otid: e,
    onError(e) {}
   }),
   {
    mutate: er
   } = (0, _.f)({
    onError(e) {}
   }),
   {
    mutateAsync: en
   } = (0, g.f)({
    otid: e,
    onError: () => {
     (0, i.w)(), (0, i.a)((0, t.jsx)(o.r, {
      description: S("comment_failed"),
      altText: S("comment_failed")
     }))
    }
   }),
   ei = (0, f.useMemo)(() => A, [A]),
   ea = async () => {
    let r, n = Z.current?.value || "";
    if (!n.trim()) return;
    let a = (r = n, H.forEach(e => {
      let t = e.name || e.email,
       n = `@${t}`,
       i = `@[user|${e.id}|${e.name}|${e.email}]`;
      r = r.replaceAll(n, i)
     }), r),
     s = (0, w.v)(),
     l = D,
     u = !1;
    try {
     if (!l) {
      let r = 0,
       n = 0,
       a = "",
       c = p.B.current;
      if ("lazy" === c) {
       let e = Y ? J() : X();
       if (!e) return;
       let t = (0, p.V)(e);
       r = t.startMsec, n = t.endMsec, a = e?.text ?? ""
      } else if ("selection" === c || "hover" === c) {
       let e = (0, p.V)(q);
       r = e.startMsec, n = e.endMsec, a = q?.text ?? ""
      }
      if (r === n || !a.trim()) {
       (0, i.w)(), (0, i.a)((0, t.jsx)(o.r, {
        description: S("no_text_selected"),
        altText: S("no_text_selected")
       }));
       return
      }
      if (!V?.can_comment) {
       (0, i.w)(), (0, i.a)((0, t.jsx)(o.r, {
        description: S("no_comment_permission"),
        altText: S("no_comment_permission")
       }));
       return
      }
      z(!1), L(!1), I?.(), u = !0, l = (await en({
       speech_otid: e,
       uuid: s,
       start_msec: r,
       end_msec: n,
       text: a,
       type: "highlight",
       skip_notification: !0
      })).annotation, (0, i.w)(), (0, i.a)((0, t.jsx)(o.r, {
       description: S("comment_added"),
       altText: S("comment_added")
      }))
     }
     u || I?.(), G(p.B.current);
     let r = await et({
      annotation_uuid: l?.uuid ?? s,
      text: a
     });
     O?.(r.comment.annotation_uuid);
     let n = B.filter(e => e && a.includes(e.email));
     if (n.length > 0)
      for (let t of (er({
        permission: "collaborate",
        receiver_emails: n.map(e => e?.email ?? "").join(","),
        speech_otid: e
       }), n)) null !== t && ee(t.email, Number(t.userId), t.name);
     Z.current && (Z.current.value = "")
    } catch (e) {}
   };
  return (0, t.jsx)("div", {
   className: "w-full",
   children: (0, t.jsxs)("div", {
    className: "flex justify-between items-stretch gap-1 w-full min-h-[0px]",
    children: [(0, t.jsx)(n.E, {
     size: "sm" === M ? "xxxs" : "sm",
     imageUrl: P?.user?.avatar_url ?? null,
     className: "sm" === M ? "mt-2" : "mt-1"
    }), (0, t.jsxs)(r.F, {
     className: (0, a.P)("inline flex-1  text-xs", "[&_[data-tag]]:rounded-sm [&_[data-tag]]:bg-palette-blue-100 [&_[data-tag]]:p-[0.5px] [&_[data-tag]]:text-palette-blue-800"),
     open: K,
     onOpenChange: Q,
     onValueChange: e => {
      let t = new Map;
      e.forEach(e => {
       let r = A.find(t => (t.name || t.email) === e);
       r && t.set(String(r.id), r)
      }), W(t);
      let r = e[e.length - 1],
       n = A.find(e => (e.name || e.email) === r),
       i = (() => {
        if (!n) return !1;
        let e = n.permission;
        return !!V?.permissions?.share && (!e || "view" === e)
       })();
      n && i ? U({
       annotationUuid: D?.uuid ?? null,
       info: {
        userId: String(n.id),
        name: n.name,
        email: n.email
       },
       triggeringElement: Z.current
      }) : U(null)
     },
     children: [(0, t.jsx)(r.e, {
      placeholder: F("add_comment_placeholder"),
      className: (0, a.P)(" bg-secondary p-2 rounded-md resize-none w-full overflow-hidden max-h-[300px] flex-1 text-xs focus:outline-none focus:ring-2 focus:ring-focus", m),
      onInput: e => {
       let t = e.target;
       t.style.height = "auto", t.style.height = `${t.scrollHeight}px`, t.scrollHeight > 300 ? t.style.overflowY = "auto" : t.style.overflowY = "hidden"
      },
      asChild: !0,
      children: (0, t.jsx)("textarea", {
       rows: 1,
       ref: Z,
       "data-testid": "comment-input",
       onKeyDown: e => {
        e.stopPropagation(), "Enter" === e.key && !e.shiftKey && !e.nativeEvent.isComposing && Z.current?.value.trim() && !K && (ea(), e.preventDefault())
       },
       onInput: e => {
        e.target.value.trim() ? $(!1) : $(!0)
       }
      })
     }), (0, t.jsx)(r.z, {
      children: (0, t.jsx)(r.c, {
       style: x ? {
        zIndex: x + 1
       } : {
        zIndex: 50
       },
       className: "z-50 min-w-[300px] max-w-[400px] max-h-[150px] bg-default shadow-lg rounded-lg \n                  border-subtle border overflow-y-auto otter-scrollbar",
       children: ei.map(e => {
        let i = e.name || e.email;
        return (0, t.jsxs)(r.M, {
         value: i,
         className: `relative flex w-full cursor-default select-none items-center gap-3 rounded-sm px-3 py-2 
                          outline-hidden data-[disabled]:pointer-events-none data-[highlighted]:bg-palette-gray-100
                          data-[highlighted]:text-palette-gray-950 data-[disabled]:opacity-50`,
         children: [(0, t.jsx)(n.E, {
          imageUrl: e.avatar_url,
          name: i,
          size: "sm",
          hideTooltip: !0
         }), (0, t.jsxs)("div", {
          className: "flex flex-col min-w-0 flex-1",
          children: [(0, t.jsx)("span", {
           className: "font-medium text-sm text-default truncate",
           children: i
          }), (0, t.jsx)("span", {
           className: "text-xs text-subtle truncate",
           children: e.email
          })]
         })]
        }, e.id)
       })
      })
     })]
    }), (0, t.jsx)(s.f, {
     variant: "softPrimary",
     size: "sm" === M ? "sm" : "md",
     className: "mt-1",
     onClick: ea,
     disabled: R,
     "data-testid": "comment-send-button",
     children: (0, t.jsx)(l.f, {})
    })]
   })
  })
 }
 e.s(["f", 0, function(e) {
  return (0, t.jsx)(m.m, {
   fallback: null,
   onError: (0, x.f)({
    loggerName: "annotations",
    eventName: "AnnotationError",
    section: "CommentInput"
   }),
   children: (0, t.jsx)(N, {
    ...e
   })
  })
 }])
}, 104317, 283680, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524),
  n = e.i(484315);
 let i = 0;
 e.s(["f", 0, function({
  onClose: e,
  children: a
 }) {
  let [s, o] = (0, r.useState)(0);
  return (0, r.useEffect)(() => (o(i += 2), () => {
   i -= 2
  }), []), (0, n.f)(e), (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)("div", {
    "aria-hidden": !0,
    className: "fixed inset-0 bg-transparent",
    style: {
     zIndex: s
    },
    onPointerDown: e,
    onWheel: e => {
     let t = document.getElementById("conversation-scroll-container") ?? document.getElementById("recording-scroll-container");
     t?.scrollBy({
      left: e.deltaX,
      top: e.deltaY
     })
    }
   }), a(s + 1)]
  })
 }], 104317), e.s(["f", 0, function(e, t) {
  let r = (document.getElementById("conversation-scroll-container") ?? document.getElementById("recording-scroll-container"))?.getBoundingClientRect();
  return Math.min(Math.max(e, Math.max(r?.top ?? 0, 0)), Math.min(r?.bottom ?? window.innerHeight, window.innerHeight) - t)
 }], 283680)
}, 548783, e => {
 "use strict";
 var t = e.i(146524);
 e.s(["f", 0, function(e, r = !0) {
  (0, t.useEffect)(() => {
   if (!r) return;
   let t = 0,
    n = () => {
     cancelAnimationFrame(t), t = requestAnimationFrame(e)
    };
   return window.addEventListener("scroll", n, {
    capture: !0,
    passive: !0
   }), () => {
    cancelAnimationFrame(t), window.removeEventListener("scroll", n, {
     capture: !0
    })
   }
  }, [r, e])
 }])
}, 614619, e => {
 "use strict";
 var t = e.i(606214);
 let r = {
   type: "home"
  },
  n = {
   type: "channels"
  },
  i = {
   type: "otter-chat"
  },
  a = (0, t.g)(!1);
 e.s(["l", 0, r, "y", 0, a, "D", 0, function(e) {
  return "channel" === e.type ? `channel/${e.channelId}` : "conversation" === e.type ? `conversation/${e.otid}` : e.type
 }, "w", 0, function(e) {
  return "home" === e.type || "channels" === e.type ? "home" : "otter-chat" === e.type ? "chat" : "conversation" === e.type ? "conversation" : "channel"
 }, "h", 0, function(e) {
  if (/^\/home\/?$/.test(e)) return r;
  if (/^\/group\/?$/.test(e)) return n;
  if (/^\/otter-chat\/?$/.test(e)) return i;
  let t = /^\/group\/([^/]+)\/?$/.exec(e);
  if (t) return {
   type: "channel",
   channelId: t[1]
  };
  let a = /^\/u\/([^/]+)\/?$/.exec(e);
  return a ? {
   type: "conversation",
   otid: a[1]
  } : null
 }])
}, 936830, 5026, 425197, 409212, 510935, e => {
 "use strict";
 var t = e.i(888009);
 let r = {
  WebkitMaskImage: "linear-gradient(to bottom, transparent 0vh, transparent 18vh, rgba(0,0,0,0.14) 24vh, rgba(0,0,0,0.32) 30vh, rgba(0,0,0,0.52) 36vh, rgba(0,0,0,0.72) 42vh, rgba(0,0,0,0.88) 48vh, black 56vh)",
  maskImage: "linear-gradient(to bottom, transparent 0vh, transparent 18vh, rgba(0,0,0,0.14) 24vh, rgba(0,0,0,0.32) 30vh, rgba(0,0,0,0.52) 36vh, rgba(0,0,0,0.72) 42vh, rgba(0,0,0,0.88) 48vh, black 56vh)"
 };
 e.s(["f", 0, function({
  backdropBlurPx: e = 4,
  variant: n = "gradual"
 }) {
  let i = `${e}px`,
   a = {
    WebkitBackdropFilter: `blur(${i})`,
    backdropFilter: `blur(${i})`,
    ..."gradual" === n ? r : {},
    backgroundColor: "color-mix(in srgb, var(--color-surface-default) 50%, transparent)"
   };
  return (0, t.jsx)("div", {
   className: "pointer-events-none absolute inset-0 z-[1]",
   style: a,
   "aria-hidden": !0
  })
 }], 936830);
 var n = e.i(453484),
  i = e.i(832531),
  a = e.i(146524),
  s = e.i(909112),
  o = e.i(705296);
 e.s(["f", 0, function(e, t) {
  let {
   data: r
  } = (0, i.f)({
   ...(0, s.g)(e),
   enabled: t?.accessStatus == null
  }), l = t?.accessStatus ?? r?.access_status, u = !0 === (t?.archivedByTimeLimit ?? r?.archived_by_time_limit) || l === o.G, c = (0, a.useMemo)(() => (0, n.P)(u && "relative"), [u]);
  return {
   isArchivedGated: u,
   archivedBodyClassName: c
  }
 }], 5026);
 var l = e.i(316057),
  u = e.i(491969),
  c = e.i(472293),
  d = e.i(491482),
  f = e.i(376217),
  m = e.i(569597);
 e.s(["f", 0, function(e) {
  let r = (0, f.d)(),
   n = {
    predicate: ({
     queryKey: t,
     state: r
    }) => ("speech" === t[0] || "shared_speech" === t[0]) && r.data?.speech_id === e
   };
  return (0, d.f)({
   mutationFn: async t => {
    if ("string" != typeof t.text) throw TypeError(`Outline text must be a string, got ${t.text}`);
    let r = await (0, c.UZ)({
     body: {
      new_text: t.text,
      speech_otid: t.speech_otid,
      outline_id: t.outline_id,
      speech_id: e
     },
     query: {
      userid: t.userId
     }
    });
    if (!r.data) throw Error(r.error?.message);
    return r.data
   },
   onMutate: async () => (await r.cancelQueries(n), n),
   onError: e => {
    e instanceof Error && (0, l.a)((0, t.jsx)(u.F, {
     description: "Failed to edit outline. Please try again."
    }))
   },
   onSuccess: (e, t, n) => {
    n && r.setQueriesData(n, r => r ? (0, m.o)(r, r => {
     for (let n of r.speech_outline ?? [])
      for (let r of (n.id === t.outline_id && (n.text = e.new_text), n.segments ?? [])) r.id === t.outline_id && (r.text = e.new_text)
    }) : r)
   }
  })
 }], 425197);
 var p = e.i(215435),
  g = e.i(899824),
  h = e.i(565729),
  _ = e.i(970932),
  v = e.i(534992),
  y = e.i(426331),
  x = e.i(538627),
  b = e.i(111558),
  w = e.i(907811);
 e.s(["f", 0, function(e) {
  var t, r;
  let {
   data: n
  } = (0, i.f)((0, v.G)()), {
   data: s
  } = (0, i.f)((0, h.f)()), {
   data: o
  } = (0, i.f)((0, _.f)()), {
   workspace: l,
   adminStatus: u,
   hasWorkspace: c
  } = (0, x.f)(), {
   getOneClickCheckoutConfig: d,
   tryOpenPaywallDialog: f
  } = (0, b.w)(), m = (0, y.f)(), E = !!e && e.owner?.id === n?.user?.id, j = E && void 0 !== o && (t = o.max_transcription_length, r = e.access_seconds, null === t || null !== r && t > r), k = s?.plan_type, C = k ? (0, w.K)(k) : null, T = C?.upgradePlan, N = "free" === k && !!l && !u?.isAdmin, M = "premium" === k && !!l && !u?.isAdmin, D = "free" === k || !!u?.isAdmin || !c, I = (0, a.useMemo)(() => T ? d(T) : void 0, [T, d]), O = I?.showReactivateText ? "reactivate" : I?.dialogType === "cc-trials" ? "try_free" : "upgrade", S = E ? j ? "unlock" : D ? "enterprise" === T ? "contact_sales" : "upgrade" : "ask_admin" : "request_access", F = !n || E && (!s || !o), P = (0, a.useCallback)(t => {
   let {
    premiumFeature: r,
    entryPoint: n
   } = t;
   T && (0, g.z)((0, p.Mu)({
    UpgradePlanType: T,
    PremiumFeature: r,
    LimitStatus: p.kZ.limitReached,
    LimitUsage: e?.access_seconds ?? void 0,
    UpgradeTrigger: p.wR.featureInteraction,
    LiveStatus: e?.live_status,
    ...n && {
     EntryPoint: n,
     Outline: !0
    }
   })), I && f({
    config: I,
    premiumFeature: r,
    checkoutEntryPoint: p.dt.paywall
   }) || m(C?.url ?? "")
  }, [T, I, f, C?.url, e?.access_seconds, e?.live_status, m]);
  return {
   action: S,
   isLoading: F,
   isOwner: E,
   isFreePlanOwner: E && "free" === k,
   isWorkspaceMemberOnly: N || M,
   upgradePlanType: T,
   upgradeLabelKey: O,
   openUpgrade: P,
   contactSales: (0, a.useCallback)(() => m(C?.url ?? ""), [m, C?.url])
  }
 }], 409212);
 var E = e.i(592116),
  j = e.i(965296);
 e.s(["f", 0, function({
  paywall: e,
  accessSeconds: r
 }) {
  let n = (0, E.r)("conversation.transcript.transcript_limit_notice"),
   {
    action: i,
    isOwner: a,
    isFreePlanOwner: s,
    isWorkspaceMemberOnly: o,
    upgradePlanType: l
   } = e,
   u = Math.round((r ?? 0) / j.o),
   c = e => (0, t.jsx)("b", {
    className: "text-default",
    children: e
   });
  return s ? n.rich("description_free_owner", {
   speechLimitMinutes: u,
   bold: c
  }) : a ? "unlock" === i ? n("description_can_unlock") : o ? n("description_workspace_member", {
   limitMinutes: u
  }) : "enterprise" === l ? n.rich("description_enterprise", {
   limitMinutes: u,
   bold: c
  }) : n.rich("description_upgrade", {
   limitMinutes: u,
   bold: c
  }) : n(o ? "description_workspace_member" : "description_sharee", {
   limitMinutes: u
  })
 }], 510935)
}, 607317, 828328, 809371, 656435, 828457, 923365, e => {
 "use strict";
 let t = (0, e.i(606214).g)(!1);
 e.s(["f", 0, t], 607317);
 let r = (0, e.i(108186).N)("notetaker-debug-enabled", !0);
 e.s(["f", 0, r], 828328);
 var n = e.i(376217),
  i = e.i(146524),
  a = e.i(439927),
  s = e.i(560551),
  o = e.i(264695),
  l = e.i(450232),
  u = e.i(538627),
  c = e.i(533653);
 e.s(["f", 0, function() {
  let e = (0, n.d)(),
   {
    user: t
   } = (0, l.f)(),
   {
    workspace: r
   } = (0, u.f)(),
   {
    mutateAgendaSettings: d,
    isPending: f
   } = (0, o._)(),
   {
    updateStatus: m
   } = (0, c.D)();
  return {
   handleConnectCalendar: (0, i.useCallback)(async () => {
    let n = t?.agenda_settings?.raw_profile_auto_start_type,
     i = t?.agenda_settings?.share_type;
    if (!n || !i) {
     let e = r?.settings?.autojoin_value || s.f.ALL,
      o = t?.agenda_settings?.auto_share_allowed_options,
      l = r?.settings?.auto_share_default_option,
      u = null == o ? l || a.f.ALL : l && o.includes(l) ? l : o[0] ?? a.f.OFF,
      c = i || u;
     await d({
      updates: {
       auto_start_enum: n || e,
       share_type: c,
       auto_share_in_meeting_chat: c !== a.f.OFF
      }
     })
    }
    await e.invalidateQueries({
     queryKey: ["my_agenda"]
    }), await m(c.T.CONNECTED_NOT_CONFIRMED)
   }, [t, r, d, e, m]),
   isUpdatingAgendaSettings: f
  }
 }], 809371);
 let d = {
  VIEW: "view",
  COLLABORATE: "collaborate",
  DELETED: "deleted"
 };

 function f(e) {
  return Object.values(a.f).includes(e)
 }

 function m(e) {
  return "public" === e || "workspace" === e ? e : "restricted"
 }
 e.s(["I", 0, d, "y", 0, f, "u", 0, m, "U", 0, function(e) {
  return e === d.VIEW || e === d.COLLABORATE ? e : d.DELETED
 }, "v", 0, function(e) {
  return null == e ? "deleted" : e
 }], 656435), e.s(["f", 0, function(e) {
  let {
   user: t
  } = (0, l.f)(), r = t?.email, n = (e.meeting_direct_shares?.filter(e => e.user_email !== r).length ?? 0) > 0, i = (e.meeting_groups?.length ?? 0) > 0, s = f(e.share_type) ? e.share_type : void 0, o = !!(s && s !== a.f.OFF), u = "restricted" !== m(e.meeting_recurring_scope);
  return n || i || o || u
 }], 828457);
 var p = e.i(469171),
  g = e.i(696511);
 e.s(["f", 0, function({
  meeting: e,
  userid: t,
  reachedMinutesLimit: r,
  isVirtualAssistantDisabled: n,
  connectedToZoomMeeting: i
 }) {
  let a = (0, p.f)("meetings_tab_ui_zoom"),
   s = (0, p.f)("OA_DEDUPE_OPTION_1"),
   o = e.auto_start_info,
   l = o?.meeting_level_enabled,
   u = a && !i && (0, g.f)(e.conf_join_url) && !0 === l,
   c = !!o?.va_blocked_by_domain,
   d = !!o?.primary_recorder && o.primary_recorder.id !== t && (!l || s),
   f = !!o?.disabled_by_filter;
  return {
   isZoomMeetingWithoutConnection: u,
   toggleDisabled: n || c || d || f || r,
   showPrimaryRecorder: !!(o?.primary_recorder != null && o.primary_recorder.id !== t && (!l || s)),
   shouldShowToggle: null != l || n,
   isToggleChecked: !!l
  }
 }], 923365)
}, 353832, e => {
 "use strict";
 let t = (0, e.i(606214).g)("with_conf_link");
 e.s(["f", 0, t])
}, 583772, e => {
 "use strict";
 let t = (0, e.i(606214).g)(null);
 e.s(["f", 0, t])
}, 581491, 638777, e => {
 "use strict";
 var t = e.i(832531),
  r = e.i(520291),
  n = e.i(803176),
  i = e.i(81561),
  a = e.i(758922),
  s = e.i(824504),
  o = e.i(146524),
  l = e.i(555837),
  u = e.i(36696),
  c = e.i(353832),
  d = e.i(583772),
  f = e.i(965296);

 function m(e) {
  let t = Date.now() / f.d + 3 * f.o;
  return e.start_ts < t
 }
 e.s(["f", 0, m], 638777), e.s(["f", 0, () => {
  let e = (0, u.f)(),
   f = (0, s.y)(d.f),
   p = (0, s.y)(c.f),
   {
    startDate: g,
    endDate: h,
    cacheKey: _
   } = (0, o.useMemo)(() => {
    if (f) {
     let e = (0, i.f)(f);
     return {
      startDate: (0, n.f)(e),
      endDate: (0, n.f)((0, r.f)(e, 7)),
      cacheKey: f.toISOString()
     }
    }
    let e = new Date;
    return {
     startDate: (0, n.f)((0, a.f)()),
     endDate: (0, n.f)((0, r.f)(e, 14)),
     cacheKey: void 0
    }
   }, [f]),
   {
    data: v,
    isLoading: y,
    isFetching: x
   } = (0, t.f)((0, l.Q)({
    start_ts: g,
    end_ts: h,
    sync_calendar: !1,
    cacheKey: _
   })),
   b = v?.agenda_items,
   w = (0, o.useMemo)(() => f ? b?.slice().sort((e, t) => e.start_ts - t.start_ts) : b?.filter(e => !m(e)).sort((e, t) => e.start_ts - t.start_ts), [b, e, f]),
   E = (0, o.useMemo)(() => {
    if (w)
     if ("all_meetings" === p) return w;
     else return w.filter(e => null !== e.conf_join_url)
   }, [w, p]);
  return {
   allAgendaItems: b,
   isLoading: y,
   isFetching: x,
   agendaItems: w,
   filteredAgendaItems: E
  }
 }], 581491)
}, 18995, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(316057),
  n = e.i(491969),
  i = e.i(592116),
  a = e.i(810803);
 e.s(["f", 0, function({
  meetingId: e
 }) {
  let s = (0, i.r)("sharing"),
   {
    mutate: o,
    isPending: l
   } = (0, a.f)({});
  return {
   onShare: (i, a) => {
    o({
     calendar_meeting_id: e,
     settings: {
      meeting_direct_shares: i.personShareeCandidates.map(e => ({
       user_email: e.user_email,
       permission: e.permission
      })),
      meeting_share_groups: i.groupShareeCandidates.map(e => ({
       group_id: e.group_id,
       permission: e.permission
      }))
     }
    }, {
     onSuccess: a,
     onError: e => {
      (0, r.a)(null !== e && "object" == typeof e && "code" in e && 100 === e.code ? (0, t.jsx)(n.r, {
       description: s("errors.shareToDomainOnly"),
       altText: s("errors.shareToDomainOnly")
      }) : (0, t.jsx)(n.F, {
       description: s("errors.share"),
       showCloseIcon: !0
      }))
     }
    })
   },
   isPending: l
  }
 }])
}, 881200, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(316057),
  n = e.i(491969),
  i = e.i(472293),
  a = e.i(491482),
  s = e.i(376217);
 e.s(["f", 0, ({
  meetingId: e,
  meetingOtid: o
 }) => {
  let l = (0, s.d)();
  return (0, a.f)({
   mutationFn: async t => (await (0, i.Ul)({
    query: {
     calendar_meeting_id: e.toString()
    },
    body: {
     auto_start_enabled: t,
     meeting_otid: o
    },
    throwOnError: !0
   })).data,
   onMutate: async t => {
    await l.cancelQueries({
     queryKey: ["my_agenda"]
    });
    let r = l.getQueriesData({
     queryKey: ["my_agenda"]
    });
    return l.setQueriesData({
     queryKey: ["my_agenda"]
    }, r => r ? {
     ...r,
     agenda_items: r.agenda_items.map(r => r.id === e && r.auto_start_info ? {
      ...r,
      auto_start_info: {
       ...r.auto_start_info,
       meeting_level_enabled: t
      }
     } : r)
    } : r), {
     previousEntries: r
    }
   },
   onError: (e, i, a) => {
    if (a?.previousEntries)
     for (let [e, t] of a.previousEntries) l.setQueryData(e, t);
    (0, r.w)(), (0, r.a)((0, t.jsx)(n.F, {
     description: "Failed to update Notetaker setting"
    }))
   },
   onSettled: () => {
    l.invalidateQueries({
     queryKey: ["my_agenda"]
    })
   }
  })
 }])
}, 393710, e => {
 "use strict";
 var t = e.i(833581),
  r = e.i(287421);
 e.s(["f", 0, function(e) {
  let n = e?.websocket_message ? e.websocket_message : e?.speech_meta?.otter_va_status?.message ?? "";
  if (!n) return {
   message: "",
   status: "",
   link: ""
  };
  let i = function(e) {
   let r = e?.auto_start_info?.primary_recorder,
    n = r?.first_name || r?.last_name;
   if (!n) return "";
   let i = n.charAt(0).toUpperCase() + n.slice(1);
   return `${i}'s ${t.$}: `
  }(e) + n;
  return r.Z.has(n) ? {
   message: i,
   status: "error",
   link: (0, r.s)(n, r.D)
  } : r.x.has(n) ? {
   message: i,
   status: "success",
   link: ""
  } : r.q.has(n) ? {
   message: i,
   status: "error",
   link: r.I
  } : {
   message: "",
   status: "",
   link: ""
  }
 }])
}, 148643, e => {
 "use strict";
 var t = e.i(888009);
 e.s(["f", 0, function({
  description: e
 }) {
  let r = e?.trim();
  return r ? (0, t.jsx)("span", {
   className: "max-w-[240px] line-clamp-2 whitespace-normal [overflow-wrap:anywhere] text-xs font-regular text-subtle",
   title: r,
   children: r
  }) : null
 }])
}, 437825, e => {
 "use strict";
 var t = e.i(376217),
  r = e.i(824504),
  n = e.i(146524),
  i = e.i(484884),
  a = e.i(670477),
  s = e.i(262419),
  o = e.i(820585),
  l = e.i(262849);
 e.s(["f", 0, function() {
  let {
   addNewSession: e
  } = (0, i.f)(), u = (0, r.F)(a.S), c = (0, t.d)(), d = (0, n.useRef)(new Map);
  return (0, n.useCallback)(async ({
   forceNew: t = !1,
   pageOtid: r,
   pageTitle: n
  }) => {
   if (!r) return null;
   let i = c.getQueryData((0, l.qu)(r))?.ottie_chat_uuid?.trim() || null,
    f = !t && i ? i : null,
    m = `${r}:${t?"new":f??"mint"}`,
    p = d.current.get(m);
   if (p) return p;
   let g = "Advanced",
    h = (async () => {
     let t = f;
     if (!t) {
      t = crypto.randomUUID();
      let e = await (0, l.vl)({
       pageOtid: r,
       threadUuid: t
      });
      c.setQueryData((0, l.qu)(r), r => r ? {
       ...r,
       ...e,
       ottie_chat_uuid: t
      } : e)
     }
     let i = (0, s.K)((0, o.f)().get(a.S)[t]);
     if (!t) return null;
     if (f && "Work" === i) return {
      threadUuid: t,
      mode: g
     };
     let d = t;
     u(e => ({
      ...e,
      [d]: "Work"
     }));
     let m = n.trim(),
      p = m ? `Ottie \xb7 ${m}` : "Ottie · Living Page";
     return await e({
      thread_uuid: t,
      title: p,
      last_activity_at: Math.floor(Date.now() / 1e3)
     }), {
      threadUuid: t,
      mode: g
     }
    })();
   d.current.set(m, h);
   try {
    return await h
   } finally {
    d.current.delete(m)
   }
  }, [e, c, u])
 }])
}, 327447, e => {
 "use strict";
 var t = e.i(606214);
 let r = (0, t.g)(null),
  n = (0, t.g)(0),
  i = (0, t.g)(null),
  a = (0, t.g)(null),
  s = (0, t.g)(null);
 e.s(["r", 0, i, "M", 0, a, "j", 0, s, "q", 0, r, "t", 0, n])
}, 382348, 371340, e => {
 "use strict";

 function t(e) {
  return "body" in e && "string" == typeof e.body ? e.body : "title" in e && "string" == typeof e.title ? e.title : ""
 }

 function r(e) {
  let t = e.replace(/\s+/g, " ").trim();
  return t.length < 2 ? null : t.length <= 160 ? t : t.slice(0, 160).trim()
 }

 function n(e, r) {
  let n = new Set(r.map(e => e.span_id)),
   i = new Map(e.map((e, t) => [e.span_id, t])),
   a = new Map,
   s = [],
   o = 0;

  function l(t) {
   for (; o < t;) {
    let t = e[o];
    o += 1, !t || n.has(t.span_id) || (s.push(t), a.set(t.span_id, {
     op: "delete",
     span: t
    }))
   }
  }
  for (let n = 0; n < r.length; n += 1) {
   let u = r[n],
    c = i.get(u.span_id);
   if (void 0 !== c) {
    l(c), o = c + 1;
    let r = e[c];
    s.push(u), r && t(r) !== t(u) && a.set(u.span_id, {
     op: "replace",
     beforeSpan: r,
     span: u
    });
    continue
   }
   let d = e.length;
   for (let e = n + 1; e < r.length; e += 1) {
    let t = i.get(r[e].span_id);
    if (void 0 !== t) {
     d = t;
     break
    }
   }
   l(d), s.push(u), a.set(u.span_id, {
    op: "insert",
    span: u
   })
  }
  return l(e.length), {
   spans: s,
   marks: a
  }
 }
 e.s(["U", 0, t, "t", 0, function(e, n) {
  let i = new Map(e.map(e => [e.span_id, e]));
  for (let e of n) {
   let n = t(e);
   if (!n.trim()) continue;
   let a = i.get(e.span_id);
   if (!a) return r(n);
   let s = t(a);
   if (s !== n) return function(e, t) {
    if (!e.trim()) return r(t);
    let n = 0,
     i = Math.min(e.length, t.length);
    for (; n < i && e[n] === t[n];) n += 1;
    let a = e.length,
     s = t.length;
    for (; a > n && s > n && e[a - 1] === t[s - 1];) a -= 1, s -= 1;
    let o = t.slice(n, s).trim();
    return o.length >= 2 ? r(o) : r(t)
   }(s, n)
  }
  let a = new Set(n.map(e => e.span_id));
  for (let i = 0; i < e.length; i += 1) {
   if (a.has(e[i].span_id)) continue;
   let s = n[Math.min(i, Math.max(n.length - 1, 0))];
   if (!s) break;
   return r(t(s))
  }
  return null
 }], 371340), e.s(["T", 0, function({
  baselineSpans: e,
  steps: t
 }) {
  let r = new Map,
   i = e;
  for (let e of t) {
   let {
    marks: t
   } = n(i, e.spans);
   for (let n of t.keys()) r.set(n, e.label);
   i = e.spans
  }
  return r
 }, "C", 0, n], 382348)
}, 281465, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(453484),
  n = e.i(197384),
  i = e.i(604279),
  a = e.i(592116),
  s = e.i(363638);
 e.s(["f", 0, function({
  hasBrief: e,
  size: o,
  className: l
 }) {
  let u = (0, a.r)("premeeting.agenda_brief"),
   {
    enabled: c
   } = (0, s.f)();
  return c && !0 === e ? (0, t.jsx)(n.f, {
   caption: u("ready"),
   children: (0, t.jsx)("span", {
    role: "img",
    "aria-label": u("ready"),
    "data-testid": "premeeting-brief-ready-icon",
    className: (0, r.P)("flex shrink-0 items-center justify-center text-palette-gray-800", "md" === o ? "size-7" : "size-5", l),
    children: (0, t.jsx)(i.f, {
     size: "md" === o ? 20 : 16
    })
   })
  }) : null
 }])
}, 363638, e => {
 "use strict";
 var t = e.i(469171);
 e.s(["f", 0, function() {
  return {
   enabled: (0, t.g)("premeeting_agenda_brief", "treatment"),
   isLoading: (0, t.J)()
  }
 }])
}, 364660, e => {
 "use strict";
 var t = e.i(592116),
  r = e.i(146524),
  n = e.i(560551);
 e.s(["f", 0, function(e, i) {
  let a = (0, t.r)("welcome/otter-assistant-questionnaire.auto_join_tooltip");
  return (0, r.useMemo)(() => (function(e, t, r) {
   switch (e) {
    case n.f.ALL:
     return r(t ? "workspace_autojoin_enforced.all" : "workspace_autojoin_not_enforced.all");
    case n.f.USER_SELECTED:
     return r(t ? "workspace_autojoin_enforced.user_selected" : "workspace_autojoin_not_enforced.user_selected");
    case n.f.ORGANIZED_BY_ME:
     return r(t ? "workspace_autojoin_enforced.organized_by_me" : "workspace_autojoin_not_enforced.organized_by_me");
    case n.f.INTERNAL:
     return r(t ? "workspace_autojoin_enforced.internal" : "workspace_autojoin_not_enforced.internal");
    case n.f.EXTERNAL:
     return r(t ? "workspace_autojoin_enforced.external" : "workspace_autojoin_not_enforced.external");
    default:
     return ""
   }
  })(e, i, a), [i, e, a])
 }])
}, 926648, e => {
 "use strict";
 var t = e.i(778733);

 function r(e) {
  return `${e}-${t.H.IMPORT_ON_HOME}`
 }
 let n = new Set;
 e.s(["J", 0, function(e) {
  (0, t.G)(r(e), !0), n.delete(e)
 }, "U", 0, function(e) {
  return !!e && (!0 === (0, t.k)(r(e), !0) || n.has(e))
 }, "a", 0, function(e) {
  (0, t.O)(r(e), !0, !0), !0 !== (0, t.k)(r(e), !0) && n.add(e)
 }])
}, 43247, e => {
 "use strict";
 var t = e.i(472293);
 e.s(["f", 0, function(e, r = {}) {
  return {
   ...r,
   queryKey: ["live-assist/defaults", e],
   queryFn: async () => (await (0, t.Rh)({
    query: {
     workspace_id: e
    },
    throwOnError: !0
   })).data
  }
 }])
}, 53772, e => {
 "use strict";
 var t = e.i(472293);
 e.s(["f", 0, function(e = {}, r = "") {
  return {
   ...e,
   queryKey: r ? ["sales-coach/agents", r] : ["sales-coach/agents"],
   queryFn: async () => {
    let e = [],
     r = 1,
     n = !0;
    for (; n;) {
     let i = await (0, t.f5)({
      query: {
       agent_type: "sales_coach",
       page_number: String(r),
       page_size: "100"
      },
      throwOnError: !0
     });
     e.push(...i.data.agents), n = i.data.pagination.has_next, r = i.data.pagination.page_number + 1
    }
    return e
   }
  }
 }])
}, 464291, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(491482),
  n = e.i(376217),
  i = e.i(565729);
 e.s(["f", 0, ({
  onSuccess: e,
  onError: a
 }) => {
  let s = (0, n.d)();
  return (0, r.f)({
   mutationFn: async e => (await t.Fq({
    body: {
     workspace_id: e
    },
    throwOnError: !0
   })).data,
   onSuccess: async t => {
    s.invalidateQueries({
     queryKey: (0, i.f)().queryKey
    }), await e?.(t)
   },
   onError: a
  })
 }])
}, 555837, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(439927);
 let n = ["my_agenda"];
 e.s(["Q", 0, function({
  start_ts: e,
  end_ts: i,
  sync_calendar: a,
  cacheKey: s,
  additionalOptions: o
 }) {
  return {
   queryKey: s ? ["my_agenda", s] : n,
   queryFn: async () => {
    let n = await (0, t.TI)({
     query: {
      start_ts: e,
      end_ts: i,
      sync_calendar: a
     },
     throwOnError: !0
    });
    return {
     ...n.data,
     agenda_items: n.data.agenda_items.map(e => {
      var t;
      return {
       ...e,
       share_type: "workspace_and_domain" === (t = e.share_type) ? r.f.DOMAIN : t
      }
     })
    }
   },
   ...o
  }
 }, "r", 0, n])
}, 671222, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(965296),
  n = e.i(672522);
 let i = 5 * r.I;
 e.s(["f", 0, function(e, r = {}) {
  return {
   ...r,
   staleTime: i,
   queryKey: ["speech_mention_candidates", e],
   enabled: !!e && !1 !== (0, n.f)() && r.enabled,
   placeholderData: [],
   queryFn: async () => (await (0, t.w8)({
    query: {
     otid: e ?? void 0
    },
    throwOnError: !0
   })).data.mention_candidates
  }
 }])
}, 175753, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(341331),
  n = e.i(642112);
 e.s(["SkipToMain", 0, function() {
  return (0, n.y)() ? null : (0, t.jsx)(r.f, {
   onClick: () => {
    document.getElementById("main-content")?.focus()
   },
   shape: "rectangle",
   size: "md",
   variant: "primary",
   className: "absolute left-0 top-0 py-2 px-4 z-[50] transform -translate-y-full focus:translate-y-0 transition",
   children: "Skip to main content"
  })
 }])
}, 678044, e => {
 "use strict";
 var t = e.i(592116),
  r = e.i(299854);
 e.s(["f", 0, function() {
  let e = (0, t.B)();
  return t => e.dateTime(t, {
   hour: "numeric",
   minute: "numeric",
   timeZone: r.f || void 0
  }).replace(/\b(AM|PM)\b/g, e => e.toLowerCase())
 }])
}, 593180, e => {
 "use strict";
 var t = e.i(592116),
  r = e.i(299854);
 e.s(["f", 0, function({
  showWeekday: e = !0
 } = {}) {
  let n = (0, t.B)();
  return t => n.dateTime(t, {
   month: "short",
   day: "numeric",
   year: "numeric",
   weekday: e ? "short" : void 0,
   timeZone: r.f || void 0
  })
 }])
}, 483195, e => {
 "use strict";
 var t = e.i(592116),
  r = e.i(965296),
  n = e.i(593180);
 e.s(["f", 0, function() {
  let e = (0, t.B)(),
   i = (0, t.r)("common.datetime"),
   a = (0, n.f)();
  return (t, n) => {
   let s = n ?? new Date,
    o = t.getTime() - s.getTime();
   if (0 <= o && o < r.I) return i("shortly");
   if (-1 * r.I < o && o < 0) return i("justNow");
   if (8 * r.A <= o) return a(t);
   let l = new Date(s);
   return (l.setDate(l.getDate() + 1), t.toDateString() === l.toDateString()) ? i("tomorrow") : e.relativeTime(t, {
    now: s,
    style: "long"
   })
  }
 }])
}, 230993, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(668518),
  n = e.i(316057),
  i = e.i(491969),
  a = e.i(824504),
  s = e.i(592116),
  o = e.i(146524),
  l = e.i(593225),
  u = e.i(337602),
  c = e.i(574648),
  d = e.i(230113),
  f = e.i(654986),
  m = e.i(766366);
 e.s(["f", 0, function({
  displayErrorToast: e
 } = {
  displayErrorToast: !0
 }) {
  let p = (0, s.r)("auth.failedAuthenticationError"),
   g = (0, u.useConfig)("MICROSOFT_OAUTH_KEY"),
   [h, _] = (0, a.q)(c.f),
   [v] = (0, o.useState)(() => (0, m.X)()),
   y = (0, a.F)(d.f),
   [x, b] = (0, o.useState)(null),
   [w, E] = (0, o.useState)(null),
   j = (0, o.useRef)(!0);
  return (0, o.useEffect)(() => {
   j.current && (j.current = !1, (0, f.c)(h, _, y, g).then(e => {
    v.resolve(e)
   }).catch(r => {
    e && (0, n.a)((0, t.jsx)(i.F, {
     description: p("failedInitialization", {
      service: "Microsoft"
     })
    })), b(new f.W(l.Q.FAILED_INITIALIZATION, r)), v.reject(r)
   }))
  }, [h]), (0, o.useEffect)(() => {
   if (!h) return;
   let e = h.addEventCallback(e => {
    if (e.eventType === r.f.POPUP_OPENED) return void E(e.payload.popupWindow)
   });
   return () => {
    e && h.removeEventCallback(e)
   }
  }, [h]), (0, o.useEffect)(() => {
   if (!w) return;
   let e = () => E(null);
   return w.addEventListener("beforeunload", e), () => {
    try {
     w?.removeEventListener?.("beforeunload", e)
    } catch (e) {}
   }
  }, [w]), {
   microsoftObject: h,
   microsoftObjectPromise: v.promise,
   isLoading: !h,
   error: x,
   microsoftPopupWindow: w
  }
 }])
}, 755027, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(215435),
  n = e.i(899824),
  i = e.i(491482),
  a = e.i(376217),
  s = e.i(146524),
  o = e.i(593225),
  l = e.i(337602),
  u = e.i(997525),
  c = e.i(856333),
  d = e.i(39392),
  f = e.i(362941),
  m = e.i(965296),
  p = e.i(38697),
  g = e.i(654986);

 function h(e) {
  return {
   queryKey: ["microsoft-scopes"],
   queryFn: async () => {
    if (e) {
     let e = await (0, t.gh)();
     if (e.error) throw Error("Unable to fetch Microsoft scopes");
     let r = e.data.request_scopes.split(" "),
      n = r.map(e => g.j[e]);
     return {
      otterScopes: r,
      microsoftScope: n
     }
    }
    let r = await (0, p.f)("request_microsoft_scopes");
    if (!r.ok) throw Error("Unable to fetch Microsoft scopes");
    let n = (await r.json()).request_scopes.split(" "),
     i = n.map(e => g.j[e]);
    return {
     otterScopes: n,
     microsoftScope: i
    }
   },
   staleTime: 15 * m.I
  }
 }
 var _ = e.i(727846),
  v = e.i(534992),
  y = e.i(337989),
  x = e.i(57993),
  b = e.i(230993);
 class w extends Error {
  name = "NoActiveMicrosoftPopupError";
  message = "Microsoft popup is not open."
 }
 e.s(["f", 0, ({
  userid: e,
  screen: m,
  onSuccess: p,
  onError: E
 }) => {
  let j = {
    Screen: m,
    ThirdPartyService: r.oh.microsoft,
    ThirdPartyServiceCategory: r.zy.calendar,
    ThirdPartyServiceOperation: r.D6.connect
   },
   k = (0, a.d)(),
   C = (0, l.useConfig)("MICROSOFT_OAUTH_KEY"),
   [T, N] = (0, s.useState)(!1),
   {
    microsoftObjectPromise: M,
    microsoftPopupWindow: D
   } = (0, b.f)(),
   I = (0, u.I)(u.Q.CF_2026_05_29_INTEGRATIONS),
   O = m !== r.Uc.onboardOtterAssistant;
  (0, s.useEffect)(() => {
   O && k.prefetchQuery(h(I))
  }, []);
  let {
   mutateAsync: S,
   isPending: F
  } = (0, i.f)({
   mutationFn: async ({
    token: r,
    scopeKeys: n
   }) => {
    if (!e) return;
    let i = {
     server_auth_token: r,
     scope: n.join(" "),
     os: "web"
    };
    return (await (0, t.OS)({
     query: {
      userid: e
     },
     body: i,
     throwOnError: !0
    })).data
   },
   onSuccess: async () => {
    (0, n.z)((0, r.jU)(j)), await Promise.all([k.invalidateQueries((0, _.f)()), k.invalidateQueries((0, v.G)()), k.invalidateQueries((0, y.f)()), k.invalidateQueries((0, x.h)()), k.invalidateQueries({
     queryKey: f.X
    }), k.invalidateQueries((0, d.f)())]), p && p()
   },
   onError: e => {
    E?.(e)
   }
  });
  return {
   connectMicrosoftCalendar: async () => {
    if (N(!0), (0, n.z)((0, r.Cm)(j)), !C) throw new g.B;
    let e = g.k;
    if (O) try {
     e = (await k.fetchQuery(h(I))).otterScopes
    } catch {
     e = g.k
    }
    let t = await M;
    try {
     t.clearCache();
     let n = await t.loginPopup({
       scopes: (0, g.K)(e),
       ...m !== r.Uc.onboardOtterAssistant && {
        prompt: "select_account"
       }
      }),
      i = await S({
       token: n.idToken,
       scopeKeys: e
      });
     if (!i) throw new g.W(o.Q.OPERATION_FAILED, i)
    } catch (t) {
     E && E(t);
     let e = new g.W(o.Q.OPERATION_FAILED, t);
     throw t && "string" == typeof t.errorCode && "user_cancelled" === t.errorCode ? (e = new g.W(o.Q.USER_CANCELLED, t), (0, n.z)((0, r.FA)(j))) : (0, n.z)((0, r.QJ)({
      ...j,
      ErrorMessage: (0, c.V)(t)
     })), e
    } finally {
     N(!1)
    }
   },
   isConnectingMicrosoftCalendar: F || T,
   focusOnMicrosoftPopup: () => {
    if (!D) throw new w;
    D?.focus()
   },
   isPendingMicrosoftCalendar: F
  }
 }], 755027)
}, 291920, e => {
 "use strict";
 var t = e.i(439927);
 e.s(["f", 0, function(e) {
  return e === t.f.USER_GROUP ? t.f.WORKSPACE : e
 }])
}]);

//# sourceMappingURL=2smujt050zotb.js.map