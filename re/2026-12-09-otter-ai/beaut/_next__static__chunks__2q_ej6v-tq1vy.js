(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 721753, 42122, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(186209),
  n = e.i(856583),
  n = n,
  a = e.i(277067),
  i = e.i(520291),
  s = e.i(271958),
  l = e.i(795170),
  o = e.i(887384),
  c = e.i(918500),
  d = e.i(81561),
  u = e.i(508987),
  f = e.i(612439),
  m = e.i(146524),
  h = e.i(453484),
  p = e.i(199607),
  x = e.i(838727),
  g = e.i(292626),
  v = e.i(222496),
  y = e.i(15272),
  b = e.i(454865),
  w = e.i(874563),
  j = e.i(974809),
  N = e.i(476364);

 function k(e, t, r) {
  let n = {
   transitionDuration: e ? "0ms" : `${t}ms`,
   transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
  };
  return void 0 !== r && (n.transitionProperty = r || "none"), n
 }
 let _ = () => {
  let [e, t] = (0, m.useState)(!1);
  return (0, m.useEffect)(() => {
   if ("function" == typeof window.matchMedia) {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)");
    t(e.matches);
    let r = e => t(e.matches);
    return e.addEventListener("change", r), () => {
     e.removeEventListener("change", r)
    }
   }
  }, []), e
 };

 function T({
  gridMonth: e,
  selectedDay: r,
  todayDay: n,
  dataTestId: a,
  formatDayLabel: s,
  focusRequest: l,
  isDateDisabled: o,
  isInteractive: d = !0,
  showTodayIndicator: f,
  persistTodayIndicator: p,
  onDayClick: k,
  onFocusOutsideGrid: _
 }) {
  let C = (0, u.f)(e),
   S = C.getTime(),
   E = (0, m.useMemo)(() => {
    var e, t, r;
    let n, a, i, s, l, o, c;
    return e = new Date(S), n = (0, u.f)(e), a = (0, N.f)(n, {
     weekStartsOn: 0
    }), t = (0, g.f)(n), r = {
     weekStartsOn: 0
    }, i = (0, y.f)(), s = r?.weekStartsOn ?? r?.locale?.options?.weekStartsOn ?? i.weekStartsOn ?? i.locale?.options?.weekStartsOn ?? 0, o = (l = (0, v.f)(t)).getDay(), l.setDate(l.getDate() + ((o < s ? -7 : 0) + 6 - (o - s))), l.setHours(23, 59, 59, 999), c = l, (0, x.f)({
     start: a,
     end: c
    })
   }, [S]),
   R = (0, m.useRef)(new Map),
   [M, F] = (0, m.useState)(null),
   D = (0, m.useCallback)(e => o?.(e) ?? !1, [o]),
   P = e => !D(e),
   O = (l && E.some(e => (0, j.f)(e, l.day)) && P(l.day) ? l.day : null) ?? (M && E.some(e => (0, j.f)(e, M)) && P(M) ? M : null) ?? (r && E.some(e => (0, j.f)(e, r)) && P(r) ? r : null) ?? (E.some(e => (0, j.f)(e, n)) && P(n) ? n : null) ?? E.find(e => (0, c.f)(e, C) && P(e)) ?? E.find(P) ?? null;
  return (0, m.useLayoutEffect)(() => {
   if (!d || !l) return;
   let e = E.find(e => (0, j.f)(e, l.day));
   !e || D(e) || (F(e), R.current.get((0, b.R)(e, "yyyy-MM-dd"))?.focus())
  }, [E, l, D, d]), (0, t.jsx)("div", {
   className: "grid grid-cols-7 gap-x-0 gap-y-0.5",
   children: E.map(e => {
    let l = !!r && (0, j.f)(e, r),
     o = (0, j.f)(e, n),
     u = (0, c.f)(e, C),
     m = D(e),
     x = !!f && o && u && (p ? !l : !r) && !m;
    return (0, t.jsx)("button", {
     ref: t => {
      let r = (0, b.R)(e, "yyyy-MM-dd");
      t ? R.current.set(r, t) : R.current.delete(r)
     },
     type: "button",
     "aria-label": s(e),
     "aria-pressed": l,
     "aria-current": o ? "date" : void 0,
     "aria-disabled": m,
     disabled: m,
     tabIndex: d && null != O && (0, j.f)(e, O) ? 0 : -1,
     "data-testid": `${a}-day`,
     "data-day": (0, b.R)(e, "yyyy-MM-dd"),
     onClick: () => {
      m || k(e)
     },
     onFocus: () => F(e),
     onKeyDown: t => ((e, t) => {
      let r = "ArrowLeft" === e.key ? -1 : "ArrowRight" === e.key ? 1 : "ArrowUp" === e.key ? -7 : "ArrowDown" === e.key ? 7 : void 0;
      if (null == r) return;
      e.preventDefault();
      let n = (0, i.f)(t, r);
      for (; E.some(e => (0, j.f)(e, n));) {
       if (P(n)) {
        F(n), R.current.get((0, b.R)(n, "yyyy-MM-dd"))?.focus();
        return
       }
       n = (0, i.f)(n, r)
      }
      _?.(n, r)
     })(t, e),
     className: (0, h.P)("relative flex aspect-square w-full items-center justify-center rounded-full text-sm transition-colors hover:bg-clean-interaction-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clean-ring", u ? "text-clean-foreground" : "text-clean-muted-foreground", x && "bg-clean-muted", l && "bg-clean-accent text-clean-accent-foreground hover:bg-clean-accent focus-visible:ring-clean-ring", m && "cursor-not-allowed opacity-50 hover:bg-transparent"),
     children: (0, w.f)(e)
    }, e.toISOString())
   })
  })
 }

 function C({
  visibleMonth: e,
  panes: r,
  animHeight: n,
  gridSize: a,
  gridRef: i,
  incomingGridRef: s,
  registerPaneEl: l,
  selectedDay: o,
  todayDay: c,
  dataTestId: d,
  formatDayLabel: u,
  focusRequest: f,
  isDateDisabled: m,
  showTodayIndicator: p,
  persistTodayIndicator: x,
  onDayClick: g,
  onFocusOutsideGrid: v,
  onTransitionEnd: y
 }) {
  let b = k(_(), 300);
  return (0, t.jsx)("div", {
   ref: i,
   children: r && r.length > 0 ? (0, t.jsx)("div", {
    className: "relative overflow-hidden transition-[height]",
    style: {
     ...b,
     height: n ?? a?.height,
     width: a?.width
    },
    children: r.map((e, n) => {
     let a = n === r.length - 1,
      i = (0, t.jsx)(T, {
       gridMonth: e.month,
       selectedDay: o,
       todayDay: c,
       dataTestId: d,
       formatDayLabel: u,
       focusRequest: f,
       isDateDisabled: m,
       isInteractive: a,
       showTodayIndicator: p,
       persistTodayIndicator: x,
       onDayClick: g,
       onFocusOutsideGrid: v
      });
     return (0, t.jsx)("div", {
      ref: t => {
       l?.(e.id, t)
      },
      className: (0, h.P)("absolute inset-0", e.transition && "transition-transform"),
      style: {
       ...b,
       transform: `translateX(${e.offset}%)`
      },
      "aria-hidden": !a || void 0,
      inert: !a || void 0,
      onTransitionEnd: a ? y : void 0,
      children: a ? (0, t.jsx)("div", {
       ref: s,
       children: i
      }) : i
     }, e.id)
    })
   }) : (0, t.jsx)(T, {
    gridMonth: e,
    selectedDay: o,
    todayDay: c,
    dataTestId: d,
    formatDayLabel: u,
    focusRequest: f,
    isDateDisabled: m,
    showTodayIndicator: p,
    persistTodayIndicator: x,
    onDayClick: g,
    onFocusOutsideGrid: v
   })
  })
 }
 let S = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

 function E({
  year: e,
  selectedMonth: r,
  currentMonth: n,
  showCurrentMonthIndicator: a,
  minMonth: i,
  maxMonth: s,
  formatMonth: d,
  onMonthSelect: u,
  dataTestId: f
 }) {
  return (0, t.jsx)("div", {
   className: "grid grid-cols-3 gap-2 pt-5 pb-1",
   "data-testid": `${f}-month-grid`,
   children: S.map(m => {
    let p = new Date(e, m, 1),
     x = !!r && (0, c.f)(p, r),
     g = !!i && (0, o.f)(p, i) || !!s && (0, l.f)(p, s),
     v = !!a && (0, c.f)(p, n) && !r && !g;
    return (0, t.jsx)("button", {
     type: "button",
     "aria-pressed": x,
     "aria-current": (0, c.f)(p, n) ? "date" : void 0,
     "aria-disabled": g,
     disabled: g,
     "data-testid": `${f}-month-${m}`,
     "data-month": (0, b.R)(p, "yyyy-MM"),
     onClick: () => {
      g || u(p)
     },
     className: (0, h.P)("relative flex h-[38px] w-full items-center justify-center rounded-md text-sm text-clean-foreground transition-colors hover:bg-clean-interaction-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clean-ring", v && "bg-clean-muted", x && "bg-clean-accent font-semibold text-clean-accent-foreground hover:bg-clean-accent focus-visible:ring-clean-ring", g && "cursor-not-allowed opacity-50 hover:bg-transparent"),
     children: d(p)
    }, m)
   })
  })
 }
 let R = ["weekday_sunday_short", "weekday_monday_short", "weekday_tuesday_short", "weekday_wednesday_short", "weekday_thursday_short", "weekday_friday_short", "weekday_saturday_short"];

 function M({
  weekdays: e
 }) {
  return (0, t.jsx)("div", {
   className: "mb-0.5 grid grid-cols-7",
   children: e.map((e, r) => (0, t.jsx)("div", {
    className: "flex h-8 items-center justify-center text-xs leading-5 whitespace-nowrap text-clean-muted-foreground",
    children: e
   }, R[r] ?? r))
  })
 }
 let F = /^\p{Nd}$/u,
  D = {
   justifyItems: "center"
  },
  P = {
   ...D,
   minWidth: "1ch"
  },
  O = {
   gridArea: "1 / 1"
  };

 function A({
  text: e,
  direction: r,
  reduce: n,
  className: a
 }) {
  let i = (0, m.useRef)(e),
   [s, l] = (0, m.useState)(null),
   o = (0, m.useRef)(null),
   c = (0, m.useRef)(0),
   [d, u] = (0, m.useState)(!1),
   f = (0, m.useCallback)(e => {
    o.current = e, l(e)
   }, []),
   p = (0, m.useCallback)(() => {
    f(null), u(!1)
   }, [f]);
  (0, m.useLayoutEffect)(() => {
   let t = i.current;
   if (t === e) return;
   i.current = e;
   let a = Array.from(t),
    s = Array.from(e),
    l = function(e, t) {
     let r = [];
     for (let n = 0; n < t.length; n++) e[n] !== t[n] && r.push(n);
     return r
    }(a, s);
   n || a.length !== s.length || 0 === l.length ? p() : (c.current += 1, u(!1), f({
    id: c.current,
    from: a,
    to: s,
    direction: r,
    changed: l
   }))
  }, [e, r, n, f, p]), (0, m.useLayoutEffect)(() => {
   if (!s) return;
   let e = s.id,
    t = 0,
    r = requestAnimationFrame(() => {
     t = requestAnimationFrame(() => {
      o.current?.id === e && u(!0)
     })
    }),
    n = setTimeout(() => {
     o.current?.id === e && p()
    }, 220 + (s.changed.length - 1) * 30 + 100);
   return () => {
    cancelAnimationFrame(r), cancelAnimationFrame(t), clearTimeout(n)
   }
  }, [s, p]);
  let x = (0, m.useCallback)(e => {
    "transform" === e.propertyName && e.target === e.currentTarget && p()
   }, [p]),
   g = s?.direction === "prev" ? "-100%" : "100%",
   v = s?.direction === "prev" ? "100%" : "-100%",
   y = s ? s.changed.length - 1 : 0,
   b = s?.changed[0],
   w = s ? s.to : Array.from(e);
  return (0, t.jsx)("span", {
   className: (0, h.P)("tabular-nums", a),
   children: w.map((e, r) => {
    let a = s ? s.changed.indexOf(r) : -1,
     i = -1 !== a,
     l = d ? (y - a) * 30 : 0;
    return (0, t.jsxs)("span", {
     className: "relative inline-grid overflow-hidden align-bottom",
     style: F.test(e) ? P : D,
     children: [i ? (0, t.jsx)("span", {
      "aria-hidden": !0,
      style: {
       ...k(n, 220, d && "transform"),
       transitionDelay: `${l}ms`,
       gridArea: "1 / 1",
       position: "absolute",
       left: 0,
       top: 0,
       transform: d ? `translateY(${v})` : "translateY(0)"
      },
      children: s?.from[r]
     }) : null, (0, t.jsx)("span", {
      style: i ? {
       ...k(n, 220, d && "transform"),
       transitionDelay: `${l}ms`,
       gridArea: "1 / 1",
       transform: d ? "translateY(0)" : `translateY(${g})`
      } : O,
      onTransitionEnd: i && r === b ? x : void 0,
      children: e
     })]
    }, r)
   })
  })
 }

 function L({
  value: e,
  month: x,
  onMonthChange: g,
  onDayClick: v,
  today: y = new Date,
  isDateDisabled: b,
  minMonth: w,
  maxMonth: j,
  labels: N,
  formatMonthYear: T,
  formatYear: S,
  formatDayLabel: R,
  formatMonth: F,
  width: D = "fluid",
  showTodayIndicator: P,
  persistTodayIndicator: O,
  onTodayClick: $,
  "data-testid": I = "mini-calendar"
 }, z) {
  let Y = _(),
   q = k(Y, 300),
   U = k(Y, 150),
   H = (0, u.f)(x),
   V = e ? (0, d.f)(e) : null,
   B = (0, d.f)(y),
   G = w ? (0, u.f)(w) : void 0,
   K = j ? (0, u.f)(j) : void 0,
   [W, X] = (0, m.useState)("days"),
   Z = "months" === W,
   J = (0, m.useRef)(0),
   [Q, ee] = (0, m.useState)(null),
   et = (0, m.useRef)(H),
   [er, en] = (0, m.useState)(null),
   ea = (0, m.useRef)(null),
   ei = (0, m.useRef)(0),
   es = (0, m.useRef)(0),
   el = (0, m.useRef)(new Map),
   [eo, ec] = (0, m.useState)(null),
   [ed, eu] = (0, m.useState)(null),
   ef = (0, m.useRef)(null),
   em = (0, m.useRef)(null),
   eh = (0, m.useRef)(null),
   ep = (0, m.useRef)(null),
   ex = (0, m.useRef)(null),
   eg = (0, m.useRef)(!1),
   ev = (0, m.useRef)(W),
   [ey, eb] = (0, m.useState)(!1),
   [ew, ej] = (0, m.useState)(0),
   [eN, ek] = (0, m.useState)(null),
   [e_, eT] = (0, m.useState)(null),
   [eC, eS] = (0, m.useState)(1),
   [eE, eR] = (0, m.useState)(1),
   [eM, eF] = (0, m.useState)(!1),
   eD = (0, m.useRef)(null),
   eP = (0, m.useRef)(null),
   eO = (0, m.useRef)(null),
   eA = (0, m.useRef)(H.getFullYear()),
   eL = (0, m.useCallback)(e => {
    ea.current = e, en(e)
   }, []),
   e$ = (0, m.useCallback)((e, t) => {
    t ? el.current.set(e, t) : el.current.delete(e)
   }, []),
   eI = (0, m.useCallback)(() => {
    eL(null), ec(null), eu(null)
   }, [eL]),
   ez = (0, m.useCallback)(e => {
    "transform" === e.propertyName && e.target === e.currentTarget && eI()
   }, [eI]),
   eY = (0, m.useCallback)(() => {
    eb(!1), eF(!1), ek(null), eT(null), eS(1), eR(1)
   }, []);
  (0, m.useLayoutEffect)(() => {
   let e = et.current,
    t = eg.current;
   if (eg.current = !1, (0, c.f)(e, H)) return;
   if (t || "months" === W || Y) {
    et.current = H;
    return
   }
   let r = H.getTime() > e.getTime() ? "next" : "prev",
    n = "next" === r ? 100 : -100,
    a = ea.current;
   ei.current += 1;
   let i = ei.current;
   if (et.current = H, !a) {
    let t = ef.current?.getBoundingClientRect(),
     a = ex.current ?? t?.height;
    t && null != a && (ec({
     height: a,
     width: t.width
    }), eu(a)), eL({
     id: i,
     direction: r,
     panes: [{
      id: es.current++,
      month: e,
      offset: 0,
      transition: !1
     }, {
      id: es.current++,
      month: H,
      offset: n,
      transition: !1
     }]
    });
    return
   }
   let s = ef.current?.offsetWidth ?? 0;
   eL({
    id: i,
    direction: r,
    panes: [...a.panes.map(e => ({
     ...e,
     offset: function(e, t) {
      if (!e || !t || "u" < typeof DOMMatrixReadOnly) return null;
      let {
       transform: r
      } = getComputedStyle(e);
      if (!r || "none" === r) return 0;
      try {
       return new DOMMatrixReadOnly(r).m41 / t * 100
      } catch {
       return null
      }
     }(el.current.get(e.id), s) ?? e.offset,
     transition: !1
    })).filter(e => 99 > Math.abs(e.offset)), {
     id: es.current++,
     month: H,
     offset: n,
     transition: !1
    }]
   })
  }, [H, W, Y, eL]), (0, m.useLayoutEffect)(() => {
   let e = er?.id;
   if (null == e) return;
   let t = 0,
    r = requestAnimationFrame(() => {
     t = requestAnimationFrame(() => {
      let t = ea.current;
      if (!t || t.id !== e) return;
      let r = "next" === t.direction ? -100 : 100,
       n = t.panes.length - 1;
      eL({
       ...t,
       panes: t.panes.map((e, t) => ({
        ...e,
        offset: t === n ? 0 : r,
        transition: !0
       }))
      });
      let a = em.current?.offsetHeight;
      a && eu(a)
     })
    }),
    n = setTimeout(() => {
     ea.current?.id === e && eI()
    }, 400);
   return () => {
    cancelAnimationFrame(r), cancelAnimationFrame(t), clearTimeout(n)
   }
  }, [er?.id, eL, eI]), (0, m.useLayoutEffect)(() => {
   let e = ev.current;
   e === W || (ev.current = W, Y || (ek(e), eT(eP.current), eS(1), eR(0), eF(!1), eb(!0), ej(e => e + 1)))
  }, [W, Y]), (0, m.useLayoutEffect)(() => {
   if (!ey) return;
   let e = 0,
    t = requestAnimationFrame(() => {
     e = requestAnimationFrame(() => {
      eF(!0), eS(0), eR(1);
      let e = eD.current?.offsetHeight;
      e && eT(e)
     })
    }),
    r = setTimeout(eY, 340);
   return () => {
    cancelAnimationFrame(t), cancelAnimationFrame(e), clearTimeout(r)
   }
  }, [ey, ew, eY]), (0, m.useLayoutEffect)(() => {
   if (er) return;
   let e = ef.current?.offsetHeight;
   e && (ex.current = e)
  }), (0, m.useLayoutEffect)(() => {
   if (ey) return;
   let e = eD.current?.offsetHeight;
   e && (eP.current = e), e && "days" === W && (eO.current = e)
  }), (0, m.useLayoutEffect)(() => {
   eA.current = H.getFullYear()
  });
  let eq = !!G && ((0, c.f)(H, G) || (0, o.f)(H, G)),
   eU = !!K && ((0, c.f)(H, K) || (0, l.f)(H, K)),
   eH = Z ? !!G && G.getFullYear() >= H.getFullYear() : eq,
   eV = Z ? !!K && K.getFullYear() <= H.getFullYear() : eU,
   eB = (0, m.useCallback)(e => G && (0, o.f)((0, u.f)(e), G) || K && (0, l.f)((0, u.f)(e), K) || (b?.(e) ?? !1), [b, K, G]),
   eG = eB(B),
   eK = (0, m.useCallback)((e, t) => {
    let r = (0, u.f)(e);
    if (G && (0, o.f)(r, G) || K && (0, l.f)(r, K)) return;
    let n = e;
    for (;
     (0, c.f)(n, r);) {
     if (!eB(n)) {
      J.current += 1, ee({
       id: J.current,
       day: n
      }), g(r);
      return
     }
     n = (0, i.f)(n, t)
    }
   }, [eB, K, G, g]);
  (0, m.useEffect)(() => {
   if (!Q || !(0, c.f)(Q.day, H) || er) return;
   let e = Q.id,
    t = requestAnimationFrame(() => {
     ea.current || ee(t => t?.id === e ? null : t)
    });
   return () => cancelAnimationFrame(t)
  }, [Q, er, H]);
  let eW = e => {
    let t = (0, d.f)(e);
    G && (0, o.f)((0, u.f)(t), G) || K && (0, l.f)((0, u.f)(t), K) || eB(t) || ((0, c.f)(t, H) || g((0, u.f)(t)), v(t))
   },
   eX = e => {
    eg.current = !0, g(e), X("days")
   },
   eZ = "compact" === D,
   eJ = function({
    isViewingCurrentMonth: e,
    isTodayDisabled: t
   }) {
    return e || t ? null : "today"
   }({
    isViewingCurrentMonth: (0, c.f)(H, B),
    isTodayDisabled: eG
   }),
   eQ = e => Z ? S(e) : eZ ? `${F(e)} ${S(e)}` : T(e),
   e0 = H.getFullYear() >= eA.current ? "next" : "prev",
   e1 = "flex min-w-0 items-center gap-0.5 rounded-md pl-2 pr-1 py-0.5 text-md font-semibold text-clean-foreground",
   e2 = e => (0, t.jsxs)(t.Fragment, {
    children: [Z ? (0, t.jsx)(A, {
     text: eQ(e),
     direction: e0,
     reduce: Y,
     className: "min-w-0 truncate"
    }) : (0, t.jsx)("span", {
     className: "min-w-0 truncate",
     children: eQ(e)
    }), (0, t.jsx)(r.f, {
     size: "1.25rem",
     className: (0, h.P)("shrink-0 text-clean-muted-foreground transition-transform", Z && "rotate-180")
    })]
   }),
   e4 = e => (0, t.jsx)("h2", {
    className: "flex min-w-0",
    children: (0, t.jsx)("button", {
     type: "button",
     "aria-expanded": Z,
     "data-testid": `${I}-view-toggle`,
     onClick: () => X(Z ? "days" : "months"),
     className: (0, h.P)(e1, "transition-colors hover:bg-clean-interaction-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clean-ring"),
     style: U,
     children: e2(e)
    })
   }),
   e9 = (e, r) => "months" === e ? (0, t.jsx)("div", {
    className: "flex flex-col justify-center",
    style: {
     minHeight: eO.current ?? void 0
    },
    children: (0, t.jsx)(E, {
     year: H.getFullYear(),
     selectedMonth: V ? (0, u.f)(V) : null,
     currentMonth: (0, u.f)(B),
     showCurrentMonthIndicator: P,
     minMonth: G,
     maxMonth: K,
     formatMonth: F,
     onMonthSelect: eX,
     dataTestId: r ? `${I}-outgoing` : I
    })
   }) : (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)(M, {
     weekdays: N.weekdays
    }), (0, t.jsx)(C, {
     visibleMonth: H,
     panes: r ? null : er?.panes,
     animHeight: ed,
     gridSize: eo,
     gridRef: r ? eh : ef,
     incomingGridRef: r ? ep : em,
     registerPaneEl: r ? void 0 : e$,
     selectedDay: V,
     todayDay: B,
     dataTestId: r ? `${I}-outgoing` : I,
     formatDayLabel: R,
     focusRequest: Q,
     isDateDisabled: eB,
     showTodayIndicator: P,
     persistTodayIndicator: O,
     onDayClick: eW,
     onFocusOutsideGrid: eK,
     onTransitionEnd: ez
    })]
   }),
   e8 = k(Y, 240, eM && "height"),
   e5 = k(Y, 240, eM && "opacity, transform");
  return (0, t.jsxs)("div", {
   ref: z,
   className: (0, h.P)("w-full", eZ && "w-[240px] p-2"),
   "data-testid": I,
   onKeyDown: e => {
    "Escape" !== e.key && e.stopPropagation()
   },
   children: [(0, t.jsxs)("div", {
    className: "flex items-center",
    children: [(0, t.jsx)("div", {
     className: (0, h.P)("relative -ml-1 min-w-0 shrink", er && "overflow-hidden"),
     children: er ? er.panes.map((e, r) => {
      let n, a = r === er.panes.length - 1;
      return (0, t.jsx)("div", {
       className: (0, h.P)(!a && "absolute inset-0", e.transition && "transition-transform"),
       style: {
        ...q,
        transform: `translateX(${e.offset}%)`
       },
       children: a ? e4(e.month) : (n = e.month, (0, t.jsx)("div", {
        className: "flex min-w-0",
        "aria-hidden": !0,
        inert: !0,
        children: (0, t.jsx)("div", {
         className: e1,
         children: e2(n)
        })
       }))
      }, e.id)
     }) : e4(H)
    }), (0, t.jsxs)("div", {
     className: "ml-auto flex shrink-0 items-center justify-center gap-1",
     children: ["today" === eJ ? (0, t.jsx)("button", {
      type: "button",
      "data-testid": `${I}-today`,
      onClick: () => {
       if (eG) return;
       let e = (0, u.f)(B);
       (0, c.f)(H, e) || g(e), $?.(B), X("days")
      },
      className: "rounded-md px-2 py-1 text-xs font-semibold text-clean-muted-foreground transition-colors hover:bg-clean-interaction-hover hover:text-clean-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clean-ring",
      children: N.today
     }) : null, (0, t.jsxs)("div", {
      className: "flex items-center gap-1",
      children: [(0, t.jsx)(p.f, {
       variant: "tertiarySubtle",
       "aria-label": Z ? N.previousYear : N.previousMonth,
       "data-testid": `${I}-previous-month`,
       disabled: eH,
       onClick: () => {
        if (Z) {
         eg.current = !0, g((0, f.f)(H, 12));
         return
        }
        g((0, f.f)(H, 1))
       },
       children: (0, t.jsx)(n.f, {
        size: 20
       })
      }), (0, t.jsx)(p.f, {
       variant: "tertiarySubtle",
       "aria-label": Z ? N.nextYear : N.nextMonth,
       "data-testid": `${I}-next-month`,
       disabled: eV,
       onClick: () => {
        if (Z) {
         eg.current = !0, g((0, s.f)(H, 12));
         return
        }
        g((0, s.f)(H, 1))
       },
       children: (0, t.jsx)(a.f, {
        size: 20
       })
      })]
     })]
    })]
   }), (0, t.jsxs)("div", {
    className: (0, h.P)("relative", ey && "overflow-hidden"),
    style: {
     ...e8,
     height: ey ? e_ ?? void 0 : void 0
    },
    onTransitionEnd: e => {
     "height" === e.propertyName && e.target === e.currentTarget && eY()
    },
    children: [ey && eN ? (0, t.jsx)("div", {
     "aria-hidden": !0,
     inert: !0,
     className: "absolute inset-0",
     style: {
      ...e5,
      opacity: eC,
      transform: `scale(${eM?1.02:1})`
     },
     children: e9(eN, !0)
    }) : null, (0, t.jsx)("div", {
     ref: eD,
     style: {
      ...e5,
      opacity: ey ? eE : void 0,
      transform: ey ? `scale(${eM?1:.97})` : void 0
     },
     children: e9(W, !1)
    })]
   })]
  })
 }
 L.displayName = "CleanCalendar";
 let $ = (0, m.forwardRef)(L);
 e.s(["f", 0, $], 721753);
 var I = e.i(592116);
 let z = ["weekday_sunday_short", "weekday_monday_short", "weekday_tuesday_short", "weekday_wednesday_short", "weekday_thursday_short", "weekday_friday_short", "weekday_saturday_short"];
 e.s(["f", 0, function() {
  let e = (0, I.r)("calendar"),
   t = (0, I.B)();
  return (0, m.useMemo)(() => ({
   labels: {
    weekdays: z.map(t => e(t)),
    today: e("today"),
    previousMonth: e("previous_month"),
    nextMonth: e("next_month"),
    previousYear: e("previous_year"),
    nextYear: e("next_year")
   },
   formatMonthYear: e => t.dateTime(e, {
    month: "short",
    year: "numeric"
   }),
   formatYear: e => t.dateTime(e, {
    year: "numeric"
   }),
   formatDayLabel: e => t.dateTime(e, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
   }),
   formatMonth: e => t.dateTime(e, {
    month: "short"
   })
  }), [e, t])
 }], 42122)
}, 951741, 23279, 772255, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524),
  n = e.i(453484);
 e.s(["E", 0, function({
  scrollRef: e,
  insetTop: a = 0
 }) {
  let [i, s] = (0, r.useState)(null), [l, o] = (0, r.useState)(!1), c = (0, r.useRef)(!1), d = (0, r.useRef)(!1), u = (0, r.useRef)(null), f = (0, r.useRef)(void 0), m = (0, r.useCallback)(() => {
   clearTimeout(f.current), f.current = setTimeout(() => {
    c.current || d.current || u.current || o(!1)
   }, 600)
  }, []);
  return ((0, r.useEffect)(() => {
   let t = e.current;
   if (!t) return;
   let r = () => {
     let {
      scrollTop: e,
      scrollHeight: r,
      clientHeight: n
     } = t, i = n - a;
     if (r <= n || i <= 0) return void s(null);
     let l = Math.max(32, i * n / r);
     s({
      top: t.offsetTop + a,
      left: t.offsetLeft + t.offsetWidth,
      height: i,
      thumbHeight: l,
      thumbTop: e / (r - n) * (i - l)
     })
    },
    n = () => {
     r(), o(!0), m()
    },
    i = e => {
     let r = c.current;
     c.current = t.getBoundingClientRect().right - e.clientX <= 48, c.current && !r && n(), !c.current && r && m()
    },
    l = () => {
     c.current = !1, m()
    },
    d = "u" < typeof ResizeObserver ? void 0 : new ResizeObserver(r),
    u = () => {
     for (let e of (d?.disconnect(), d?.observe(t), t.children)) d?.observe(e);
     r()
    },
    h = new MutationObserver(u);
   return h.observe(t, {
    childList: !0
   }), u(), m(), t.addEventListener("scroll", n, {
    passive: !0
   }), t.addEventListener("pointermove", i), t.addEventListener("pointerleave", l), () => {
    d?.disconnect(), h.disconnect(), t.removeEventListener("scroll", n), t.removeEventListener("pointermove", i), t.removeEventListener("pointerleave", l), clearTimeout(f.current)
   }
  }, [e, a, m]), i) ? (0, t.jsx)("div", {
   "aria-hidden": "true",
   className: (0, n.P)("group absolute z-[25] w-3 -translate-x-full transition-opacity duration-200", l ? "opacity-100" : "pointer-events-none opacity-0"),
   style: {
    top: i.top,
    left: i.left,
    height: i.height
   },
   onPointerEnter: () => {
    d.current = !0
   },
   onPointerLeave: () => {
    d.current = !1, m()
   },
   children: (0, t.jsx)("div", {
    className: "absolute right-0.5 w-1.5 rounded-full bg-[var(--clean-gray-900)] transition-[width,background-color] group-hover:w-2.5 group-hover:bg-[var(--clean-gray-1100)] active:w-2.5 active:bg-[var(--clean-gray-1100)]",
    style: {
     top: i.thumbTop,
     height: i.thumbHeight
    },
    onPointerDown: t => {
     let r = e.current;
     r && (t.preventDefault(), t.currentTarget.setPointerCapture(t.pointerId), u.current = {
      y: t.clientY,
      scrollTop: r.scrollTop
     })
    },
    onPointerMove: t => {
     let r = e.current;
     r && u.current && (r.scrollTop = u.current.scrollTop + (t.clientY - u.current.y) * (r.scrollHeight - r.clientHeight) / (i.height - i.thumbHeight))
    },
    onPointerUp: () => {
     u.current = null, m()
    },
    onPointerCancel: () => {
     u.current = null, m()
    }
   })
  }) : null
 }, "g", 0, "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden"], 951741);
 var a = e.i(702032);
 let i = (0, r.createContext)(null);
 var s = e.i(730869),
  l = e.i(402285);
 let o = e => !e.isLayoutDirty && e.willUpdate(!1);
 e.s(["f", 0, ({
  children: e,
  id: n,
  inherit: c = !0
 }) => {
  let d = (0, r.useContext)(a.f),
   u = (0, r.useContext)(i),
   [f, m] = function() {
    let e, t = (e = (0, r.useRef)(!1), (0, l.f)(() => (e.current = !0, () => {
      e.current = !1
     }), []), e),
     [n, a] = (0, r.useState)(0),
     i = (0, r.useCallback)(() => {
      t.current && a(n + 1)
     }, [n]);
    return [(0, r.useCallback)(() => s.y.postRender(i), [i]), n]
   }(),
   h = (0, r.useRef)(null),
   p = d.id || u;
  if (null === h.current) {
   let e, t, r, a;
   (!0 == (!0 === (a = c)) || "id" === a) && p && (n = n ? p + "-" + n : p), h.current = {
    id: n,
    group: !0 === c && d.group || (e = new Set, t = new WeakMap, {
     add: n => {
      e.add(n), t.set(n, n.addEventListener("willUpdate", r))
     },
     remove: n => {
      e.delete(n);
      let a = t.get(n);
      a && (a(), t.delete(n)), r()
     },
     dirty: r = () => e.forEach(o)
    })
   }
  }
  let x = (0, r.useMemo)(() => ({
   ...h.current,
   forceRender: f
  }), [m]);
  return (0, t.jsx)(a.f.Provider, {
   value: x,
   children: e
  })
 }], 23279), e.s(["f", 0, function(e, t, n) {
  let [a, i] = (0, r.useState)(!1);
  return (0, r.useLayoutEffect)(() => {
   let r = e.current;
   if (!r || !t) return;
   let a = new ResizeObserver(() => i(n(r, t)));
   return a.observe(r), a.observe(t), () => a.disconnect()
  }, [e, t, n]), a
 }], 772255)
}, 319839, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(10157),
  n = e.i(146524),
  a = e.i(453484),
  i = e.i(197384);
 let s = "linear(0, 0.109, 0.319, 0.529, 0.699, 0.822, 0.903, 0.953, 0.981, 0.996, 1.002, 1.004, 1.004, 1.003, 1.002, 1.002, 1)",
  l = `transform 500ms ${s}, width 500ms ${s}`;
 e.s(["f", 0, function({
  items: e,
  value: s,
  onValueChange: o,
  disabled: c = !1,
  insetShadow: d = !1,
  className: u,
  indicatorTestId: f,
  "aria-label": m
 }) {
  let h = (0, n.useRef)(new Map),
   [p, x] = (0, n.useState)(null);
  return (0, n.useLayoutEffect)(() => {
   let e = h.current.get(s);
   if (!e) return;
   let t = () => x(t => ({
    x: e.offsetLeft,
    width: e.offsetWidth,
    slides: null !== t
   }));
   t();
   let r = new ResizeObserver(t);
   return r.observe(e), () => r.disconnect()
  }, [s]), (0, t.jsxs)(r.F, {
   type: "single",
   value: s,
   onValueChange: t => {
    let r = e.find(e => e.value === t);
    r && o(r.value)
   },
   disabled: c,
   "aria-label": m,
   className: (0, a.P)("relative flex items-center gap-0.5 rounded-clean bg-clean-muted p-0.5", c && "opacity-50", u),
   children: [p && (0, t.jsx)("span", {
    "aria-hidden": "true",
    className: "pointer-events-none absolute left-0 top-0.5 h-7 rounded-md border border-clean-border bg-clean-background motion-reduce:!transition-none",
    style: {
     width: p.width,
     transform: `translateX(${p.x}px)`,
     transition: p.slides ? l : "none"
    },
    "data-testid": f
   }), e.map(e => {
    let n = (0, t.jsx)(r.M, {
     ref: t => {
      t ? h.current.set(e.value, t) : h.current.delete(e.value)
     },
     value: e.value,
     "aria-label": e["aria-label"],
     "data-testid": e["data-testid"],
     className: (0, a.P)("relative z-10 flex h-7 items-center justify-center rounded-md px-2.5 text-sm font-semibold text-clean-foreground outline-none focus-visible:ring-2 focus-visible:ring-clean-ring disabled:cursor-not-allowed enabled:data-[state=off]:hover:bg-clean-interaction-hover", e.className),
     children: e.label
    }, e.value);
    return e.tooltip ? (0, t.jsx)(i.f, {
     caption: e.tooltip,
     children: n
    }, e.value) : n
   }), d && (0, t.jsx)("span", {
    "aria-hidden": "true",
    className: "pointer-events-none absolute inset-0 z-20 rounded-[inherit] shadow-[inset_0px_2px_4px_0px_rgba(0,0,0,0.05)]"
   })]
  })
 }])
}, 531818, e => {
 "use strict";
 var t = e.i(888009);
 let r = (0, e.i(453484).F)({
  base: "shrink-0 rounded-full",
  variants: {
   tone: {
    inactive: "border border-clean-border",
    info: "bg-clean-status-info-foreground",
    success: "bg-clean-status-success-foreground",
    caution: "bg-clean-status-caution-foreground",
    warning: "bg-clean-status-warning-foreground",
    danger: "bg-clean-status-danger-foreground"
   },
   size: {
    default: "size-1.5",
    medium: "size-2"
   }
  },
  defaultVariants: {
   size: "default"
  }
 });
 e.s(["f", 0, function({
  tone: e,
  size: n,
  className: a
 }) {
  return (0, t.jsx)("span", {
   "aria-hidden": "true",
   className: r({
    tone: e,
    size: n,
    className: a
   })
  })
 }])
}, 148612, e => {
 "use strict";
 var t = e.i(62218);
 e.s(["f", () => t.f])
}, 737814, e => {
 "use strict";
 var t = e.i(569932);
 e.s(["f", () => t.f])
}, 333173, e => {
 "use strict";
 var t = e.i(762929);
 e.s(["f", () => t.f])
}, 319381, e => {
 e.q("https://assets.otter.ai/_next/static/media/onboarding-agent-orb.325xeb5xe_i1a.png")
}, 451593, e => {
 "use strict";
 var t = e.i(832531),
  r = e.i(949946),
  n = e.i(450232);
 e.s(["f", 0, function() {
  let {
   user: e
  } = (0, n.f)(), a = e?.email ?? "", i = null !== e, {
   data: s,
   isLoading: l
  } = (0, t.f)((0, r.f)({
   email: a,
   enabled: i
  }));
  return {
   emailMeta: s ?? null,
   isLoading: l
  }
 }])
}, 717339, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(316057),
  n = e.i(491969);
 e.s(["f", 0, function({
  logger: e,
  error: a,
  defaultToast: i
 }) {
  a instanceof Error ? (e.error({
   eventName: "HandleChangeMethod",
   error: a,
   attributes: {
    ErrorCause: a.cause?.toString() ?? void 0
   }
  }), (0, r.a)((0, t.jsx)(n.F, {
   description: a.message
  }))) : (e.error({
   eventName: "HandleChangeMethod",
   attributes: {
    ErrorName: "UnknownError",
    ErrorMessage: a?.toString()
   }
  }), (0, r.a)((0, t.jsx)(n.F, {
   description: i
  })))
 }])
}, 644093, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(319839),
  n = e.i(75192),
  a = e.i(582784),
  a = a,
  i = e.i(899824),
  s = e.i(592116);
 let l = "w-[44px] px-0";
 e.s(["f", 0, function({
  value: e,
  onValueChange: o,
  screen: c,
  detailedTestId: d = "clean-conversation-card-view",
  simplifiedTestId: u = "clean-conversation-simplified-view",
  indicatorTestId: f,
  disabled: m
 }) {
  let h = (0, s.r)("home.navigation");
  return (0, t.jsx)(r.f, {
   "aria-label": h("viewToggle"),
   value: e,
   onValueChange: t => {
    t !== e && (0, i.z)("General_ButtonAction", {
     UIElementID: "conversationViewToggle",
     DisplayType: t,
     Screen: c
    }), o(t)
   },
   insetShadow: !0,
   disabled: m,
   indicatorTestId: f,
   items: [{
    value: "detailed",
    label: (0, t.jsx)(a.f, {
     size: 20
    }),
    "aria-label": h("cardView"),
    tooltip: h("cardView"),
    className: l,
    "data-testid": d
   }, {
    value: "simplified",
    label: (0, t.jsx)(n.f, {
     size: 20
    }),
    "aria-label": h("simplifiedView"),
    tooltip: h("simplifiedView"),
    className: l,
    "data-testid": u
   }]
  })
 }], 644093)
}, 473912, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(743651),
  n = e.i(39674),
  a = e.i(453484),
  i = e.i(197384),
  s = e.i(481170),
  l = e.i(652257),
  o = e.i(278736),
  c = e.i(754971);
 e.s(["f", 0, function({
  title: e,
  description: d,
  showActions: u,
  children: f
 }) {
  return (0, t.jsxs)("div", {
   className: (0, a.P)("mx-auto flex w-full flex-col items-center justify-center rounded-[12px] border border-clean-border p-8", c.K),
   "data-testid": "clean-feed-empty-state",
   children: [(0, t.jsx)("div", {
    className: "flex w-full max-w-[400px] flex-col items-center gap-2 text-center",
    children: (0, t.jsxs)("div", {
     className: "flex flex-col gap-2",
     children: [(0, t.jsx)("p", {
      className: "text-md font-semibold text-clean-foreground",
      children: e
     }), (0, t.jsx)("p", {
      className: "text-sm text-clean-muted-foreground",
      children: d
     })]
    })
   }), u && (0, t.jsxs)("div", {
    className: "flex flex-col items-center gap-4 pt-6",
    children: [(0, t.jsx)(o.f, {
     isLarge: !0,
     renderAction: e => (0, t.jsx)(i.f, {
      caption: e.disabledReason ?? e.tooltip,
      side: "bottom",
      children: (0, t.jsx)("div", {
       className: "flex",
       children: (0, t.jsx)(n.T, {
        variant: "primary",
        size: "md",
        className: "[&_[data-icon=start]]:flex",
        disabled: e.disabled,
        onClick: () => void e.onSelect(),
        iconStart: e.loading ? (0, t.jsx)(r.f, {
         size: "xxsm",
         className: "[&_circle]:stroke-current [&_circle]:opacity-30 [&_path]:stroke-current",
         "data-testid": "clean-feed-empty-record-spinner"
        }) : (0, t.jsx)(s.f, {
         size: 20
        }),
        "data-testid": "clean-feed-empty-record",
        children: e.label
       })
      })
     })
    }), (0, t.jsx)(l.f, {})]
   }), f && (0, t.jsx)("div", {
    className: "flex flex-col items-center gap-4 pt-6",
    children: f
   })]
  })
 }])
}, 64787, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(453484),
  n = e.i(144499),
  a = e.i(146524),
  i = e.i(530151),
  s = e.i(642611),
  l = e.i(226236),
  o = e.i(691260),
  c = e.i(962911),
  d = e.i(754971),
  u = e.i(658839),
  f = e.i(882662);
 let m = c.S / 2;

 function h({
  animated: e,
  morphSlot: r,
  reduceMotion: a
 }) {
  let i = (0, c.T)(r);
  return (0, t.jsxs)(n.f.div, {
   layout: !!i || void 0,
   layoutId: i,
   transition: (0, f.y)(a, f.O.fast),
   "data-testid": "clean-feed-detailed-card-skeleton",
   "data-clean-feed-morph-slot": r,
   className: "flex flex-col gap-3 rounded-lg border border-clean-border px-[11px] py-3",
   children: [(0, t.jsxs)("div", {
    className: "flex flex-col gap-2",
    children: [(0, t.jsx)(o.f, {
     animated: e,
     className: "h-4 w-[220px] max-w-full"
    }), (0, t.jsx)(o.f, {
     animated: e,
     className: "h-2.5 w-[160px] max-w-full"
    })]
   }), (0, t.jsxs)("div", {
    className: "flex flex-col gap-1.5 opacity-50",
    children: [(0, t.jsx)(o.f, {
     animated: e,
     className: "h-2.5 w-full opacity-60"
    }), (0, t.jsx)(o.f, {
     animated: e,
     className: "h-2.5 w-full opacity-60"
    }), (0, t.jsx)(o.f, {
     animated: e,
     className: "h-2.5 w-[320px] max-w-[70%] opacity-60"
    })]
   })]
  })
 }

 function p({
  animated: e,
  morphSlot: r,
  reduceMotion: a
 }) {
  let i = (0, c.T)(r);
  return (0, t.jsx)(n.f.div, {
   layout: !!i || void 0,
   layoutId: i,
   transition: (0, f.y)(a, f.O.fast),
   "data-testid": "clean-feed-simplified-card-skeleton",
   "data-clean-feed-morph-slot": r,
   className: "flex items-center gap-3 px-3 py-1.5",
   children: (0, t.jsxs)("div", {
    className: "flex min-w-0 flex-1 flex-col gap-1",
    children: [(0, t.jsx)(o.f, {
     animated: e,
     className: "h-4 w-[220px] max-w-full"
    }), (0, t.jsx)(o.f, {
     animated: e,
     className: "h-2.5 w-[160px] max-w-full"
    })]
   })
  })
 }

 function x({
  count: e,
  conversationView: n,
  morphSlotOffset: a,
  className: i,
  "data-testid": s
 }) {
  let l = (0, u.p)(),
   o = !l;
  return (0, t.jsx)("div", {
   className: (0, r.P)("flex flex-col", i),
   "data-testid": s,
   children: Array.from({
    length: e
   }, (e, r) => {
    let i = null == a ? void 0 : a + r;
    return "simplified" === n ? (0, t.jsx)(p, {
     animated: o,
     morphSlot: i,
     reduceMotion: l
    }, `feed-skeleton-card-${r}`) : (0, t.jsx)(h, {
     animated: o,
     morphSlot: i,
     reduceMotion: l
    }, `feed-skeleton-card-${r}`)
   })
  })
 }
 e.s(["X", 0, x, "C", 0, function({
  className: e,
  enableCardMorph: n = !0,
  conversationView: c,
  "data-testid": f = "clean-home-feed-skeleton"
 }) {
  let h = !(0, u.p)();
  return (0, t.jsx)("div", {
   className: e,
   "data-testid": f,
   "aria-hidden": "true",
   children: Array.from({
    length: 2
   }, (e, u) => {
    let f = (0, l.P)({
     isSimplified: "simplified" === c,
     showTopSpacing: u > 0,
     isFirstGroup: 0 === u
    });
    return (0, t.jsxs)(a.Fragment, {
     children: ["simplified" === c && u > 0 && (0, t.jsx)(s.f, {
      className: (0, r.P)("mx-auto", f.separator, d.K)
     }), (0, t.jsxs)("div", {
      className: (0, r.P)("mx-auto flex flex-col", f.group, d.K),
      children: [(0, t.jsx)("div", {
       className: (0, r.P)("flex items-center", "simplified" === c && u > 0 && i.i, d.s),
       children: (0, t.jsx)(o.f, {
        animated: h,
        className: "h-4 w-[140px]"
       })
      }), (0, t.jsx)(x, {
       count: m,
       conversationView: c,
       morphSlotOffset: n ? u * m : void 0,
       className: f.cards
      })]
     })]
    }, `feed-skeleton-group-${u}`)
   })
  })
 }])
}, 935078, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(453484),
  n = e.i(592116),
  a = e.i(64787),
  i = e.i(754971);
 e.s(["f", 0, function({
  sentinelRef: e,
  isFetchingNextPage: s,
  conversationView: l,
  "data-testid": o
 }) {
  let c = (0, n.r)("home"),
   d = "simplified" === l;
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)("div", {
    role: "status",
    className: "sr-only",
    children: s ? c("feed_loading_more") : ""
   }), (0, t.jsxs)("div", {
    "aria-hidden": "true",
    className: (0, r.P)("mx-auto pb-8", i.K),
    children: [(0, t.jsx)("div", {
     ref: e,
     className: "h-px w-full"
    }), s ? (0, t.jsx)(a.X, {
     count: 3,
     conversationView: l,
     className: d ? "gap-1.5" : "mt-3 gap-3",
     "data-testid": o
    }) : (0, t.jsx)("div", {
     className: "pt-8"
    })]
   })]
  })
 }])
}, 888453, 242405, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(39674),
  n = e.i(199607),
  a = e.i(197384),
  i = e.i(348629),
  s = e.i(401347),
  l = e.i(945632),
  o = e.i(860887),
  c = e.i(408491),
  d = e.i(824504),
  u = e.i(441597),
  f = e.i(144499),
  m = e.i(340862),
  h = e.i(592116),
  p = e.i(146524),
  x = e.i(971179),
  g = e.i(717339),
  v = e.i(992151),
  y = e.i(853277),
  b = e.i(509044),
  w = e.i(450232),
  j = e.i(825708),
  N = e.i(449009),
  k = e.i(238523);
 let _ = "[@container_not_(min-width:600px)]:[&_[data-label]]:hidden";
 e.s(["f", 0, _], 242405);
 let T = (0, c.$)("clean-home.bulk-selection-bar");

 function C({
  label: e,
  reason: r,
  testId: n,
  children: i
 }) {
  return (0, t.jsx)(a.f, {
   caption: r ?? e,
   delayDuration: r ? 0 : void 0,
   "data-testid": n,
   children: i
  })
 }

 function S({
  source: e = "all",
  selectedConversations: s,
  isAllSelected: l,
  onToggleSelectAll: o,
  onDone: c,
  actions: d
 }) {
  let u = (0, h.r)("home.conversations.actions");
  return 0 === s.length ? null : (0, t.jsx)("div", {
   className: "w-full max-w-full rounded-[20px] bg-clean-secondary p-1",
   "data-testid": "clean-bulk-selection-bar",
   children: (0, t.jsx)("div", {
    className: "clean-scrollbar overflow-x-auto rounded-xl border border-clean-border bg-clean-surface shadow-clean-200",
    children: (0, t.jsxs)("div", {
     className: "flex w-full min-w-max items-center justify-between gap-3 whitespace-nowrap py-3 pl-3 pr-4",
     children: [(0, t.jsxs)("div", {
      className: "flex items-center gap-2",
      children: [(0, t.jsx)(a.f, {
       caption: u("clear_selection"),
       children: (0, t.jsx)(n.f, {
        variant: "tertiary",
        "aria-label": u("clear_selection"),
        onClick: c,
        children: (0, t.jsx)(i.f, {
         size: 20
        })
       })
      }), (0, t.jsxs)("span", {
       className: "text-sm font-semibold leading-5 text-clean-foreground tabular-nums",
       children: [s.length, (0, t.jsxs)("span", {
        className: "[@container_not_(min-width:600px)]:sr-only",
        children: [" ", "selected"]
       })]
      }), (0, t.jsx)("div", {
       "aria-hidden": "true",
       className: "ml-1.5 h-5 w-px bg-clean-border"
      }), (0, t.jsx)(r.T, {
       variant: "tertiary",
       className: "px-1.5 [&_[data-label]]:px-0",
       onClick: o,
       children: u(l ? "deselect_all" : "select_all")
      })]
     }), (0, t.jsx)("div", {
      className: "flex items-center gap-2",
      children: d ?? (0, t.jsx)(E, {
       source: e,
       selectedConversations: s
      })
     })]
    })
   })
  })
 }

 function E({
  source: e,
  selectedConversations: n
 }) {
  let a = (0, h.r)("home.conversations.actions"),
   {
    userId: i
   } = (0, w.f)(),
   {
    handleExport: c,
    handleDelete: d,
    permissions: u
   } = (0, y.f)({
    conversations: n,
    source: e
   }),
   f = (e, t) => {
    if (t) return;
    let r = function({
     action: e,
     conversations: t,
     userId: r
    }) {
     for (let n of t) {
      let a = n.access_status === N.w;
      if ("share" === e && !(0, N.c)(n)) return {
       conversation: n,
       reason: a ? "archived" : "permission"
      };
      if ("export" === e) {
       if (1 === t.length && !n.process_finished) return {
        conversation: n,
        reason: "processing"
       };
       if (a) return {
        conversation: n,
        reason: "archived"
       };
       if (!n.can_export) return {
        conversation: n,
        reason: "permission"
       }
      }
      if ("delete" === e) {
       if ((0, k.r)(n)) return {
        conversation: n,
        reason: "live"
       };
       let e = n.owner?.id;
       if (null == r || e !== r) return {
        conversation: n,
        reason: "permission"
       }
      }
     }
    }({
     action: e,
     conversations: n,
     userId: i
    });
    return r ? a(`${e}_disabled_${r.reason}_named`, {
     title: r.conversation.title?.trim() || "Untitled"
    }) : void 0
   },
   m = (0, p.useCallback)(async () => {
    let e = n.map(e => e.otid);
    if (0 !== e.length) try {
     await (0, b.f)(e)
    } catch (e) {
     (0, g.f)({
      logger: T,
      error: e,
      defaultToast: a("share_error")
     })
    }
   }, [n, a]);
  return (0, t.jsxs)(t.Fragment, {
   children: [u.showShare && (0, t.jsx)(C, {
    label: a("share"),
    reason: f("share", u.canShare),
    testId: "clean-bulk-share-disabled",
    children: (0, t.jsx)(r.T, {
     variant: "outline",
     "aria-label": a("share"),
     iconStart: (0, t.jsx)(s.f, {
      size: 20
     }),
     className: _,
     onClick: m,
     disabled: !u.canShare,
     children: a("share")
    })
   }), (0, t.jsx)(C, {
    label: a("export"),
    reason: f("export", u.canExport),
    testId: "clean-bulk-export-disabled",
    children: (0, t.jsx)(r.T, {
     variant: "outline",
     "aria-label": a("export"),
     iconStart: (0, t.jsx)(o.f, {
      size: 20
     }),
     className: _,
     onClick: c,
     disabled: !u.canExport,
     children: a("export")
    })
   }), u.showDelete && (0, t.jsx)(C, {
    label: a("delete"),
    reason: f("delete", u.canDelete),
    testId: "clean-bulk-delete-disabled",
    children: (0, t.jsx)(r.T, {
     variant: "outline",
     "aria-label": a("delete"),
     iconStart: (0, t.jsx)(l.f, {
      size: 20
     }),
     className: _,
     onClick: d,
     disabled: !u.canDelete,
     children: a("delete")
    })
   })]
  })
 }
 e.s(["f", 0, function(e) {
  let r = e.selectedConversations.length > 0,
   n = (0, m.f)(),
   a = (0, d.y)(v.M),
   i = (0, d.F)(v.j);
  (0, p.useLayoutEffect)(() => (i(r), () => i(!1)), [r, i]);
  let s = (0, t.jsx)(u.f, {
   children: r && (0, t.jsx)(f.f.div, {
    className: "pointer-events-auto relative max-w-full",
    initial: !n && {
     y: j.k,
     opacity: 0
    },
    animate: {
     y: 0,
     opacity: 1
    },
    exit: n ? {
     opacity: 0
    } : {
     y: j.k,
     opacity: 0
    },
    transition: j.o,
    children: (0, t.jsx)(S, {
     ...e
    })
   }, "clean-bulk-bar")
  });
  return a ? (0, x.createPortal)(s, a.node) : (0, t.jsx)("div", {
   className: "pointer-events-none absolute inset-x-4 bottom-6 z-50 flex justify-center [container-type:inline-size]",
   children: s
  })
 }], 888453)
}, 495814, 849796, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(530151),
  n = e.i(658839);
 let a = 14 / 12,
  i = e => Math.min(1, Math.max(0, e));
 e.s(["f", 0, function(e, s, l) {
  let o = (0, n.p)();
  (0, t.useEffect)(() => {
   let t = e.current;
   if (!t) return;
   let n = 0,
    c = () => {
     n = 0;
     let e = s.current,
      c = l.current;
     if (!e || !c) return;
     let d = e.getBoundingClientRect();
     e.toggleAttribute("data-stuck", d.top - t.getBoundingClientRect().top <= Number.parseFloat(getComputedStyle(e).top));
     let u = getComputedStyle(c).color,
      f = d.top + d.height / 2,
      m = [...t.querySelectorAll(`[${r.k}]`)],
      h = c.getBoundingClientRect().right,
      p = m.map(e => {
       let t = e.parentElement?.getBoundingClientRect();
       return t ? t.top + t.height / 2 - f : 1 / 0
      }),
      x = m.map(e => h - e.getBoundingClientRect().left);
     m.forEach((e, t) => {
      let r = p[t],
       n = o ? Number(r <= 0) : i(1 - r / 28),
       s = 1 + (a - 1) * n;
      e.style.scale = n ? `${s}` : "", e.style.maxWidth = n ? `${x[t]/s}px` : "", e.style.color = n ? `color-mix(in oklch, ${u} ${100*n}%, var(--clean-gray-900))` : "";
      let l = i(-r / 20);
      e.style.opacity = l ? `${1-l}` : ""
     });
     let g = i(1 - (p[0] ?? 1 / 0) / 20);
     c.style.transform = g ? `translateY(${-(20*g)}px)` : "", c.style.opacity = g ? `${1-g}` : ""
    },
    d = () => {
     n || (n = requestAnimationFrame(c))
    };
   c(), t.addEventListener("scroll", d, {
    passive: !0
   });
   let u = new MutationObserver(d);
   u.observe(t, {
    childList: !0,
    subtree: !0
   });
   let f = new ResizeObserver(d);
   return f.observe(t), () => {
    t.removeEventListener("scroll", d), u.disconnect(), f.disconnect(), cancelAnimationFrame(n)
   }
  }, [e, s, l, o])
 }], 495814);
 var s = e.i(888009),
  l = e.i(190673),
  o = e.i(976601),
  c = e.i(39674),
  d = e.i(608632);
 e.s(["f", 0, function({
  open: e,
  onDismiss: t,
  badge: r,
  text: n,
  dismissLabel: a,
  "data-testid": i = "clean-tourtip",
  children: u
 }) {
  return (0, s.jsxs)(d.K, {
   open: e,
   onOpenChange: e => {
    e || t()
   },
   children: [(0, s.jsx)(d.G, {
    children: u
   }), (0, s.jsx)(d.F, {
    children: (0, s.jsxs)(d.l, {
     side: "bottom",
     sideOffset: 4,
     className: "flex w-[336px] flex-col items-start gap-3 rounded-lg bg-clean-inverse p-4 text-sm shadow-clean-400",
     "data-testid": i,
     children: [(0, s.jsx)(l.j, {
      width: 16,
      height: 8,
      className: "fill-clean-inverse"
     }), r && (0, s.jsx)(o.f, {
      variant: "primary",
      size: "sm",
      className: "bg-clean-accent px-2 py-1 text-clean-accent-foreground",
      children: r
     }), (0, s.jsx)("p", {
      className: "text-clean-inverse-foreground",
      children: n
     }), (0, s.jsx)(c.T, {
      variant: "outline",
      className: "self-end text-clean-inverse-foreground before:border-clean-inverse-foreground hover:bg-clean-inverse-hover active:bg-clean-inverse-hover aria-expanded:bg-clean-inverse-hover",
      onClick: t,
      children: a
     })]
    })
   })]
  })
 }], 849796)
}, 948466, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(784682),
  n = e.i(592116),
  a = e.i(196897);
 e.s(["f", 0, function({
  value: e,
  onChange: i,
  onOpenChange: s,
  disabled: l,
  hideRemove: o = !1,
  testIdPrefix: c,
  className: d = "pr-1 font-normal hover:!bg-clean-interaction-hover",
  contentClassName: u = "!bg-clean-popover"
 }) {
  let f = (0, n.r)("sharing"),
   m = a.X.filter(e => !o || "deleted" !== e.value);
  return (0, t.jsx)(r.f, {
   className: d,
   contentClassName: u,
   multiline: !0,
   variant: "tertiary",
   options: m.map(({
    value: e,
    labelKey: t,
    descriptionKey: r
   }) => ({
    value: e,
    label: f(t),
    description: r ? f(r) : void 0
   })),
   value: e,
   onChange: i,
   onOpenChange: s,
   placeholder: f("permission.permissionPlaceholder"),
   disabled: l,
   "data-testid": c ? `${c}-permission-select` : void 0
  })
 }])
}, 474321, e => {
 "use strict";
 var t = e.i(592116),
  r = e.i(146524),
  n = e.i(390598),
  a = e.i(881967),
  i = e.i(89728),
  s = e.i(899429),
  l = e.i(192875),
  o = e.i(196897);
 e.s(["f", 0, function({
  personSharees: e,
  groupSharees: c,
  onRecipientsChange: d
 }) {
  let u = (0, t.r)("sharing"),
   {
    contacts: f,
    groups: m,
    workspaceDomains: h,
    shareToDomainsOnly: p,
    currentPersonSharee: x
   } = (0, a.f)(),
   g = (0, r.useMemo)(() => m.filter(e => !(0, o.V)(e)), [m]),
   [v, y] = (0, r.useState)(""),
   [b, w] = (0, r.useState)(""),
   j = (0, n.t)(w, 200),
   [N, k] = (0, r.useState)([]),
   [_, T] = (0, r.useState)(""),
   [C, S] = (0, r.useState)(!1),
   E = e => {
    e.length > N.length ? d?.("added") : N.length > 0 && 0 === e.length && d?.("cleared")
   },
   {
    personShareeCandidates: R,
    groupShareeCandidates: M,
    shareeCandidatePermission: F,
    setShareeCandidatePermission: D,
    addPersonShareeCandidate: P,
    addGroupShareeCandidate: O,
    removePersonShareeCandidate: A,
    removeGroupShareeCandidate: L,
    clearShareeCandidates: $
   } = (0, s.f)({
    shareToDomainsOnly: p,
    workspaceDomains: h
   }),
   [I, z] = (0, r.useState)([]),
   [Y, q] = (0, r.useState)(null),
   U = e => !!P(e) && (N.includes(e.user_email) || d?.("added"), k(t => t.includes(e.user_email) ? t : [...t, e.user_email]), !0),
   H = e => {
    O(e), N.includes(String(e.group_id)) || d?.("added"), k(t => {
     let r = String(e.group_id);
     return t.includes(r) ? t : [...t, r]
    })
   },
   V = () => {
    y(""), j.cancel(), w("")
   },
   B = !!p && R.some(e => (0, o.j)(e.user_email, h)),
   G = N.length > 0 && 0 === I.length && !B;
  return {
   search: {
    contacts: f,
    groups: g,
    workspaceDomains: h,
    shareToDomainsOnly: p,
    currentPersonSharee: x,
    personSharees: e,
    groupSharees: c,
    searchText: v,
    debouncedSearchText: b,
    isOpen: v.length > 0,
    clear: V,
    setText: e => {
     y(e), j(e)
    },
    selectCandidate: e => {
     if (e.startsWith(i.c)) {
      let t = e.slice(i.c.length),
       r = f.find(e => e.email === t);
      U({
       user_email: t,
       permission: F,
       avatar_url: r?.avatar_url
      })
     } else if (e.startsWith(i.j)) {
      let t = Number(e.slice(i.j.length)),
       r = g.find(e => e.id === t);
      r && H({
       group_id: r.id,
       name: r.name ?? u("clean.search.unknownGroup"),
       permission: F,
       avatar_url: (0, o.e)(r),
       discoverability: r.discoverability
      })
     }
    }
   },
   recipients: {
    tags: N,
    people: R,
    groups: M,
    addPerson: U,
    addGroup: H,
    addCalendarGuests: e => {
     let t = e.filter(e => P({
      user_email: e.email,
      permission: F
     })).map(e => e.email);
     E([...new Set([...N, ...t])]), k(e => [...new Set([...e, ...t])]), S(!0)
    },
    removeCalendarGuests: e => {
     let t = new Set(e.map(e => e.email));
     for (let e of t) A(e);
     E(N.filter(e => !t.has(e))), k(e => e.filter(e => !t.has(e))), S(!1)
    },
    invalidTags: I,
    error: B ? u("errors.shareToDomainOnly") : Y,
    onTagChange: t => {
     z([]), q(null);
     let r = (0, l.f)({
      newTags: t,
      currentTags: N,
      contacts: f,
      groups: g,
      personShareeCandidates: R,
      groupShareeCandidates: M,
      groupSharees: c,
      personSharees: e,
      currentPersonSharee: x,
      shareToDomainsOnly: p,
      workspaceDomains: h,
      shareeCandidatePermission: F
     });
     for (let e of r.personCandidatesToAdd) P(e);
     for (let e of r.groupCandidatesToAdd) O(e);
     for (let e of r.personCandidatesToRemove) A(e);
     for (let e of r.groupCandidatesToRemove) L(e);
     null !== r.errorType && (q("externalDomain" === r.errorType ? u("errors.shareToDomainOnly") : u("errors.invalidEmailsPresent")), z(r.invalidTags)), k(r.resolvedTags), E(r.resolvedTags)
    }
   },
   settings: {
    permission: F,
    setPermission: D,
    note: _,
    setNote: T
   },
   canShare: G,
   getPayload: () => G ? {
    personShareeCandidates: R,
    groupShareeCandidates: M,
    shareeCandidatePermission: F,
    note: _,
    invalidateSpeech: C
   } : null,
   reset: () => {
    $(), k([]), T(""), S(!1), z([]), q(null), V()
   }
  }
 }])
}, 659971, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(262849);
 e.s(["f", 0, function({
  headline: e
 }) {
  let {
   after: n,
   before: a,
   highlight: i
  } = (0, r.Gm)(e);
  return (0, t.jsxs)(t.Fragment, {
   children: [a, i && (0, t.jsx)("span", {
    className: "text-primary",
    children: i
   }), n]
  })
 }])
}, 373209, e => {
 "use strict";
 var t = e.i(472293);
 e.s(["f", 0, function({
  ...e
 } = {}) {
  return {
   ...e,
   mutationFn: async () => (await t.No({
    throwOnError: !0
   })).data
  }
 }])
}, 775242, 407792, e => {
 "use strict";
 var t = e.i(472293);
 e.s(["f", 0, function({
  ...e
 } = {}) {
  return {
   ...e,
   mutationFn: async ({
    otids: e
   }) => (await t.Xr({
    body: {
     otid_list: e.join(",")
    },
    throwOnError: !0
   })).data
  }
 }], 775242), e.s(["f", 0, function({
  ...e
 } = {}) {
  return {
   ...e,
   mutationFn: async ({
    otids: e
   }) => (await t.C7({
    body: {
     otid_list: e.join(",")
    },
    throwOnError: !0
   })).data
  }
 }], 407792)
}, 260260, e => {
 "use strict";
 var t = e.i(146524);
 e.s(["f", 0, function({
  enabled: e = !0,
  eventKey: r,
  onTrack: n
 }) {
  let a = (0, t.useRef)(!1),
   i = (0, t.useRef)(r);
  (0, t.useEffect)(() => {
   Object.is(i.current, r) || (i.current = r, a.current = !1)
  }, [r]), (0, t.useEffect)(() => {
   e && !a.current && (a.current = !0, n?.())
  }, [e, r, n])
 }])
}, 546198, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(316057),
  n = e.i(491969),
  a = e.i(592116),
  i = e.i(146524),
  s = e.i(654986),
  l = e.i(823314);
 e.s(["f", 0, function(e) {
  let o = (0, a.r)("auth.failedAuthenticationError"),
   c = (0, i.useCallback)(() => ({
    UNSUPPORTED: o("unsupported", {
     service: e
    }),
    FAILED_INITIALIZATION: o("failedInitialization", {
     service: e
    }),
    OPERATION_FAILED: o("operationFailed", {
     service: e
    }),
    POPUP_CLOSED: null,
    USER_CANCELLED: null,
    POPUP_FAILED_TO_OPEN: o("popupFailedToOpen", {
     service: e
    })
   }), [o]),
   d = (0, i.useCallback)(a => {
    if (a instanceof l.C || a instanceof s.W) {
     let e = c()[a.popupAuthError];
     if (null === e) return;
     (0, r.a)((0, t.jsx)(n.F, {
      description: e
     }))
    } else(0, r.a)((0, t.jsx)(n.F, {
     description: o("generalErrorMessage", {
      service: e
     })
    }));
    console.error(`Failed to connect ${e}:`, a)
   }, [c, o]);
  return {
   getMessages: c,
   showAuthPopupErrorToast: d
  }
 }])
}, 752745, e => {
 "use strict";
 var t = e.i(146524);
 e.s(["f", 0, function(e) {
  let [r, n] = (0, t.useState)(null), [a, i] = (0, t.useState)(null);
  return (0, t.useEffect)(() => {
   e.then(e => {
    n(e)
   }).catch(e => {
    i(e)
   })
  }, [e]), (0, t.useEffect)(() => {
   if (a) throw i(null), a
  }, [a]), r
 }])
}]);

//# sourceMappingURL=2joiqvj_h2bl-.js.map