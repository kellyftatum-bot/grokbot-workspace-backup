(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 999265, e => {
 "use strict";
 e.s(["A", 0, ({
  delay: e
 }, t) => {
  let r, i = !0,
   n = (...n) => {
    i ? (clearTimeout(r), r = setTimeout(() => {
     i && t(...n), r = void 0
    }, e)) : t(...n)
   };
  return n.isPending = () => void 0 !== r, n.cancel = () => {
   i = !1
  }, n.flush = (...e) => t(...e), n
 }, "N", 0, ({
  interval: e
 }, t) => {
  let r, i = !0,
   n = (...n) => {
    i && (t(...n), i = !1, r = setTimeout(() => {
     i = !0, r = void 0
    }, e))
   };
  return n.isThrottled = () => void 0 !== r, n
 }])
}, 762787, e => {
 "use strict";
 e.s(["I", 0, 45, "K", 0, 74, "p", 0, 480, "w", 0, 240, "x", 0, 16, "z", 0, 16, "D", 0, 72, "N", 0, 36, "O", 0, 60, "y", 0, 8])
}, 84414, e => {
 "use strict";
 var t = e.i(31165);
 e.s(["f", () => t.f])
}, 261684, e => {
 "use strict";
 var t = e.i(575531);
 e.s(["f", () => t.f])
}, 367978, e => {
 "use strict";
 e.s(["E", 0, 56, "i", 0, 480, "V", 0, 240])
}, 320192, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(197384),
  i = e.i(592116),
  n = e.i(146524);
 e.s(["f", 0, function({
  side: e,
  isResizing: l,
  value: a,
  min: s,
  max: o,
  children: u
 }) {
  let c = (0, i.r)("clean-chat-entrypoint"),
   [d, f] = (0, n.useState)(!1);
  return (0, t.jsx)(r.f, {
   side: e,
   open: d && !l,
   onOpenChange: f,
   caption: (0, t.jsxs)("span", {
    className: "flex flex-col",
    children: [c("resizeHint.drag"), o - s >= 1 ? (0, t.jsx)("span", {
     children: c(a >= o - 1 ? "resizeHint.shrink" : "resizeHint.expand")
    }) : null]
   }),
   children: u
  })
 }])
}, 251491, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(453484),
  i = e.i(45994),
  n = e.i(197384),
  l = e.i(592116),
  a = e.i(146524),
  s = e.i(818919);
 e.s(["f", 0, function({
  items: e,
  onSelectItem: o,
  testIdPrefix: u = "mini-controls",
  isOverlayMode: c,
  hideInOverlayMode: d = !0,
  collisionBoundarySelector: f,
  collisionTargetSelector: h,
  collisionThresholdRatio: m = .5,
  collisionBoundaryBufferPx: p = 0,
  scrollContainerId: v,
  inert: g
 }) {
  let b = (0, l.r)("shared-component.rightSidebar"),
   {
    expanded: x,
    setExpanded: w
   } = (0, s.V)({}),
   {
    setIsMiniControlsHidden: y
   } = (0, s.k)(),
   E = (0, a.useRef)(null),
   C = e.filter(e => !e.hidden),
   S = d && c,
   z = function({
    containerRef: e,
    disabled: t,
    collisionBoundarySelector: r,
    collisionTargetSelector: i,
    collisionThresholdRatio: n,
    collisionBoundaryBufferPx: l = 0,
    scrollContainerId: s
   }) {
    let [o, u] = (0, a.useState)(!1), c = (0, a.useRef)(null);
    return (0, a.useEffect)(() => {
     if (t || !r && !i) return void u(!1);
     let a = () => {
      null === c.current && (c.current = requestAnimationFrame(() => {
       c.current = null, (() => {
        let t = e.current;
        if (!t) return u(!1);
        let a = t.getBoundingClientRect();
        if (a.width <= 0 || a.height <= 0) return u(!1);
        if (r) {
         let e = document.querySelector(r);
         if (e && Math.max(0, e.getBoundingClientRect().right + l - a.left) > a.width * n) return u(!0)
        }
        if (i)
         for (let e of document.querySelectorAll(i)) {
          let t = e.getBoundingClientRect();
          if (t.width <= 0 || t.height <= 0) continue;
          let r = Math.min(a.right, t.right) - Math.max(a.left, t.left),
           i = Math.min(a.bottom, t.bottom) - Math.max(a.top, t.top);
          if (r > 0 && i > 0) return u(!0)
         }
        u(!1)
       })()
      }))
     };
     a(), window.addEventListener("resize", a);
     let o = r ? document.querySelector(r) : null,
      d = o ? new ResizeObserver(a) : void 0;
     o && d?.observe(o);
     let f = s ? document.getElementById(s) : null;
     return f?.addEventListener("scroll", a, {
      passive: !0
     }), () => {
      null !== c.current && (cancelAnimationFrame(c.current), c.current = null), window.removeEventListener("resize", a), d?.disconnect(), f?.removeEventListener("scroll", a)
     }
    }, [e, t, r, i, n, l, s]), o
   }({
    containerRef: E,
    disabled: S || 0 === C.length,
    collisionBoundarySelector: f,
    collisionTargetSelector: h,
    collisionThresholdRatio: m,
    collisionBoundaryBufferPx: p,
    scrollContainerId: v
   }),
   $ = C.length > 0 && !S && !z,
   R = C.length > 0 && !$;
  return ((0, a.useEffect)(() => {
   y(R)
  }, [R, y]), (0, a.useEffect)(() => () => {
   y(!1)
  }, [y]), 0 === C.length) ? null : (0, t.jsx)("div", {
   ref: E,
   role: "group",
   "aria-label": b("quickAccess"),
   "data-testid": u,
   className: (0, r.P)("fixed right-4 top-1/2 -translate-y-1/2 z-[900]", "rounded-xl p-1 border border-subtle shadow-[0px_2px_4px_0px_rgba(0,13,51,0.06)] bg-default", "flex flex-col items-center gap-1", "transition-opacity duration-300", $ && !x ? "opacity-100" : "opacity-0 pointer-events-none"),
   inert: g || void 0,
   children: C.map(e => {
    let r = e.icon;
    return (0, t.jsx)(n.f, {
     caption: e.label,
     side: "left",
     children: (0, t.jsx)(i.f, {
      variant: "ghost",
      size: "lg",
      className: "rounded-lg hover:bg-default-hover",
      "data-testid": `${u}-${e.id}`,
      "data-tutorial-action": e.tutorialAction,
      onClick: () => {
       var t;
       return t = e.id, void(w(!0), o(t))
      },
      "aria-label": e.ariaLabel ?? e.label,
      children: (0, t.jsx)(r, {
       size: 24
      })
     })
    }, e.id)
   })
  })
 }], 251491)
}, 635888, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(606214),
  i = e.i(824504),
  n = e.i(146524);
 let l = (0, n.createContext)(!1),
  a = (0, r.g)(!1);
 e.s(["y", 0, function({
  children: e
 }) {
  let r = (0, i.y)(a);
  return (0, t.jsx)(l.Provider, {
   value: r,
   children: e
  })
 }, "l", 0, function({
  value: e,
  children: r
 }) {
  let s = (0, i.F)(a);
  return (0, n.useLayoutEffect)(() => (s(e), () => s(!1)), [e, s]), (0, t.jsx)(l.Provider, {
   value: e,
   children: r
  })
 }, "a", 0, function() {
  return (0, n.useContext)(l)
 }])
}, 68101, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(453484),
  i = e.i(197384),
  n = e.i(84414),
  l = e.i(592116),
  a = e.i(431983),
  s = e.i(818919),
  o = e.i(635888);
 e.s(["f", 0, function({
  expanded: e,
  onToggleAction: u,
  className: c
 }) {
  let d = (0, s.M)(a.H),
   f = (0, l.r)("shared-component.rightSidebar"),
   h = (0, o.a)();
  if (d) return null;
  let m = f(e ? "closeSidebar" : "openSidebar");
  return (0, t.jsx)("button", {
   type: "button",
   "data-testid": "right-sidebar-toggle",
   className: c,
   onClick: u,
   "aria-expanded": e,
   "aria-label": m,
   children: (0, t.jsx)(i.f, {
    caption: m,
    side: "left",
    children: (0, t.jsx)("div", {
     className: (0, r.P)("p-1 hover:bg-default-hover", h ? "rounded-clean" : "rounded-full"),
     children: (0, t.jsx)(n.f, {
      size: 24
     })
    })
   })
  })
 }])
}, 319555, 33183, 871798, 86639, 534201, e => {
 "use strict";
 var t = e.i(818919);
 e.i(251491);
 var r = e.i(888009),
  i = e.i(642112),
  n = e.i(304123),
  l = e.i(592116),
  a = e.i(146524),
  s = e.i(367978),
  o = e.i(209475),
  u = e.i(320192),
  c = e.i(953470);
 let d = (e, t, r, i) => e >= t - i && e <= r + i;

 function f({
  containerRef: e,
  handleRef: t,
  enabled: r,
  edge: i = "right",
  closeTolerance: n = 28,
  edgeTolerance: l = 12
 }) {
  let [s, o] = (0, a.useState)(!1), [u, h] = (0, a.useState)(!1);
  return (0, a.useEffect)(() => {
   let a, s, u, f;
   if (!r) {
    o(!1), h(!1);
    return
   }
   let m = (0, c.h)(e => e, void 0);
   if (!m) return;
   let p = m.matchMedia?.("(hover: hover) and (pointer: fine)"),
    v = "top" === i || "bottom" === i,
    g = (e, r) => {
     let i = t?.current;
     if (!i) return void h(!1);
     let l = i.getBoundingClientRect(),
      a = v ? d(e.clientY, l.top, l.bottom, n) : d(e.clientX, l.left, l.right, n),
      s = v ? d(e.clientX, l.left, l.right, n) : d(e.clientY, l.top, l.bottom, 0);
     h(!r && a && s)
    },
    b = () => {
     o(!p?.matches), h(!1)
    },
    x = () => {
     a = void 0;
     let r = s;
     if (!r || !p?.matches) return;
     let n = t?.current,
      c = (n ?? e.current)?.getBoundingClientRect();
     if (!c) return;
     let h = v ? r.clientY : r.clientX,
      b = d(r.clientX, c.left, c.right, l);
     "top" === i ? b &&= r.clientY >= c.top - l : "bottom" === i ? b &&= r.clientY <= c.bottom + l : b &&= d(r.clientY, c.top, c.bottom, 0), o(b);
     let x = u;
     u = {
      position: h,
      time: r.timeStamp
     };
     let w = x ? r.timeStamp - x.time : 0;
     g(r, (x && w > 0 ? Math.abs(h - x.position) / w : 0) > 1.2), m.clearTimeout(f), f = m.setTimeout(() => g(r, !1), 60)
    },
    w = e => {
     e.pointerType && "mouse" !== e.pointerType || (s = e, void 0 === a && (a = m.requestAnimationFrame(x)))
    };
   return b(), document.addEventListener("pointermove", w, {
    passive: !0
   }), p?.addEventListener("change", b), () => {
    document.removeEventListener("pointermove", w), p?.removeEventListener("change", b), void 0 !== a && m.cancelAnimationFrame(a), m.clearTimeout(f)
   }
  }, [e, t, r, i, n, l]), {
   isNear: s,
   isClose: u
  }
 }

 function h(e, t, r) {
  let {
   enabled: i = !0,
   excludePortals: n = !1,
   excludeSelectors: l
  } = r ?? {}, s = Array.isArray(l) ? l.join(",") : l ?? "";
  (0, a.useEffect)(() => {
   if (!i) return;
   let r = [l].flat().filter(e => !!e);

   function a(i) {
    !e.current || e.current.contains(i.target) || n && i.target.closest?.('[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [data-radix-popper-content-wrapper]') || r.length > 0 && r.some(e => i.target.closest?.(e)) || t(i)
   }
   return document.addEventListener("mousedown", a), () => document.removeEventListener("mousedown", a)
  }, [t, i, n, s, e])
 }
 e.s(["f", 0, f], 33183), e.s(["f", 0, h], 871798);
 var m = e.i(484315),
  p = e.i(658839),
  v = e.i(764009),
  g = e.i(831033),
  b = e.i(453484),
  x = e.i(762787),
  w = e.i(431983);
 let y = "rounded-[24px] border border-subtle";
 var E = e.i(825708),
  C = e.i(635888);
 e.s(["f", 0, function({
  children: e,
  isResizable: c = !1,
  fullWidth: d = !1,
  cleanFullWidthLeftInset: S = 4,
  minWidth: z = w.H,
  initialWidth: $,
  className: R,
  ariaLabel: T
 }) {
  let j = $ ?? z,
   L = (0, l.r)("shared-component.rightSidebar"),
   N = T ?? L("ariaLabel"),
   M = (0, C.a)(),
   k = (0, p.p)(),
   P = (0, a.useRef)(null),
   A = (0, t.y)(),
   _ = A < w.r,
   B = (0, i.y)(),
   I = (0, n.I)(B),
   [W, O] = (0, a.useState)(w.z),
   [V, H] = (0, a.useState)(!1);
  (0, a.useEffect)(() => {
   if (!_ || B) return;
   let e = P.current?.parentElement;
   if (!e) return;
   let t = () => {
    O(e.getBoundingClientRect().top + w.z)
   };
   t();
   let r = new ResizeObserver(t);
   return r.observe(e), window.addEventListener("resize", t), () => {
    r.disconnect(), window.removeEventListener("resize", t)
   }
  }, [_, B]);
  let {
   expanded: q,
   preferredExpanded: Y,
   setExpanded: F,
   lastChangeSource: X
  } = (0, t.V)({}), D = (0, a.useRef)(!1), U = (0, a.useRef)(!1), K = (0, a.useCallback)(() => {
   U.current = !0
  }, []), J = (0, a.useRef)(q), G = J.current !== q;
  (0, a.useEffect)(() => {
   H(!0)
  }, []), (0, a.useEffect)(() => {
   G && (D.current = !0), J.current = q
  }, [q, G]);
  let Q = (0, a.useRef)(!1),
   [Z, ee] = (0, a.useState)(!1),
   {
    holdsInlineChrome: et,
    suppressTransition: er
   } = function({
    enabled: e,
    isOverlayMode: t,
    expanded: r,
    expandedChanged: i
   }) {
    let [n, l] = (0, a.useState)(t), [s, o] = (0, a.useState)("idle");
    return n !== t && (l(t), o(e && t && r ? "collapsing" : "idle")), "released" === s && i && o("idle"), "collapsing" === s && i && r && o("idle"), (0, a.useEffect)(() => {
     if ("collapsing" !== s) return;
     let e = setTimeout(() => o("released"), w.W);
     return () => clearTimeout(e)
    }, [s]), {
     holdsInlineChrome: "collapsing" === s,
     suppressTransition: "released" === s
    }
   }({
    enabled: M,
    isOverlayMode: _,
    expanded: q,
    expandedChanged: G
   }),
   ei = _ && (q || Z) && !et,
   en = (0, a.useRef)(_),
   el = en.current !== _;
  (0, a.useEffect)(() => {
   en.current = _
  }), (0, a.useEffect)(() => {
   if (!_) {
    Q.current = !1, ee(!1);
    return
   }
   q ? (Q.current = !0, ee(!0)) : Q.current && ee(!0)
  }, [_, q]), (0, t.$)({
   expanded: q,
   preferredExpanded: Y,
   setExpanded: F,
   collapseOnShrink: M
  });
  let ea = (0, v.J)(P),
   es = (0, a.useCallback)(() => (0, v.B)(ea, z, o.I)(), [ea, z]),
   eo = function(e, t, r = []) {
    let [i, n] = (0, a.useState)(!1);
    return (0, a.useEffect)(() => {
     let r = document.querySelector(e);
     if (!r) return void n(!1);
     let i = () => {
      n(1 >= Math.abs(r.getBoundingClientRect().width - t))
     };
     if (i(), window.addEventListener("resize", i), "u" < typeof ResizeObserver) return () => window.removeEventListener("resize", i);
     let l = new ResizeObserver(i);
     return l.observe(r), () => {
      l.disconnect(), window.removeEventListener("resize", i)
     }
    }, [e, t, ...r]), i
   }('[data-testid="left-nav-bar"]', s.V, [q, _]),
   eu = (0, a.useRef)(null),
   {
    isNear: ec,
    isClose: ed
   } = f({
    containerRef: P,
    handleRef: eu,
    enabled: M && c && q && !_ && !d,
    closeTolerance: g.y,
    edgeTolerance: g.t
   }),
   {
    width: ef,
    dragHandleProps: eh,
    isResizing: em
   } = (0, t.a)({
    minWidth: z,
    initialWidth: j,
    maxWidth: es,
    enabled: c,
    isOverlayMode: _,
    dragHandleCursorClass: function({
     expanded: e,
     isOverlayMode: t,
     isLeftNavAtMinWidth: r
    }) {
     return e && !t && r ? "cursor-w-resize" : "cursor-ew-resize"
    }({
     expanded: q,
     isOverlayMode: _,
     isLeftNavAtMinWidth: eo
    }),
    toggleOnClick: M,
    onToggle: K,
    getDragHandleClassName: M ? e => (function({
     isResizing: e,
     atMinWidth: t,
     atMaxWidth: r,
     isNear: i,
     isClose: n
    }) {
     return (0, b.P)("absolute -left-px top-1/2 z-10 h-[33vh] w-4 -translate-y-1/2", (0, g.m)({
      isVisible: i || e,
      isClose: n || e
     }), (0, g.U)(e, t, r, "left"))
    })({
     ...e,
     isNear: ec,
     isClose: ed
    }) : void 0
   }),
   ep = (0, a.useCallback)(() => F(!1), [F]);
  (0, m.f)(ep, _ && q), h(P, ep, {
   enabled: _ && q,
   excludePortals: !0,
   excludeSelectors: "[data-right-sidebar-header-toggle]"
  });
  let ev = (0, t.f)(),
   eg = (0, t.H)(M),
   eb = c ? ef : z,
   ex = d ? ea : eb,
   ew = d ? ea - 4 : ex,
   ey = (0, a.useRef)(d),
   eE = ey.current !== d;
  (0, a.useEffect)(() => {
   ey.current = d
  });
  let eC = function({
    enabled: e,
    expanded: t,
    fullWidthChanged: r,
    isBreakpointCollapse: i,
    expandedWidth: n
   }) {
    let l = (0, a.useRef)(n);
    (0, a.useEffect)(() => {
     e && t && (l.current = n)
    }, [e, t, n]);
    let [s, o] = (0, a.useState)(t), [u, c] = (0, a.useState)(!1), [d, f] = (0, a.useState)(0), h = (0, a.useRef)(w.T);
    if (e && s !== t && (o(t), c(!0), f(e => e + 1), h.current = t ? w.b : i ? w.W : r ? w.o : w.T), (0, a.useEffect)(() => {
      if (!e || !u) return;
      let t = setTimeout(() => c(!1), h.current);
      return () => clearTimeout(t)
     }, [e, u, d]), !e || t && !u) return;
    let m = t ? n : l.current;
    return `${m-2}px`
   }({
    enabled: M && !ei,
    expanded: q,
    fullWidthChanged: eE,
    isBreakpointCollapse: et,
    expandedWidth: ew
   }),
   eS = (M ? function(e) {
    let {
     fullWidth: t,
     availableWidth: r,
     minWidth: i,
     containerWidth: n,
     dockedWidth: l,
     windowWidth: a,
     leftNavWidthPx: s,
     leftNavRightEdge: o,
     cleanFullWidthLeftInset: u,
     effectiveOverlayStyling: c,
     isDesktopApp: d,
     expanded: f,
     className: h,
     overlayTopOffset: m,
     frozenAsideWidth: p
    } = e, v = Math.max(0, a - (o > 0 ? o : s >= 0 ? s : 0) - 4 - (t ? u : 4)), g = `${t?v:Math.min(i,v)}px`, x = t ? r - 4 : n;
    return {
     containerClassName: (0, b.P)("flex bg-clean-surface", c ? [d ? "absolute" : "fixed", "transform z-40", f ? "translate-x-0" : "translate-x-[calc(100%+0.75rem)]", "right-1 overflow-hidden rounded-lg border border-clean-border shadow-[0_2px_8px_-4px_rgba(0,13,51,0.10)]"] : ["relative overflow-hidden", f && t ? "z-[11]" : "z-[5]", (0, b.P)("my-1 h-[calc(100%-0.5rem)] rounded-lg border", f ? "mr-1 border-clean-border" : "border-transparent")], h),
     containerStyle: {
      transition: function({
       shouldAnimate: e,
       reduceMotion: t,
       expandedChanged: r,
       expanded: i,
       fullWidthChanged: n,
       isBreakpointCollapse: l
      }) {
       if (!e || t) return "none";
       let a = r && i,
        s = a ? w.b : l ? w.W : n ? w.o : w.T,
        o = a ? E.t : E.W;
       return `width ${s}ms ${o}, transform ${s}ms ${o}, margin-left ${s}ms ${o}, margin-right ${s}ms ${o}, border-color ${s}ms ${E.W}`
      }(e),
      ...!c && {
       width: f ? `${x}px` : "0px",
       marginLeft: f ? `${4+(t?l-x:0)}px` : "0px"
      },
      ...c && (d ? {
       width: g,
       top: 4,
       bottom: 4
      } : {
       width: g,
       top: `${m+2}px`,
       height: `calc(100dvh - ${m}px - 6px)`
      })
     },
     asideClassName: "relative flex flex-col h-full w-full overflow-hidden",
     asideStyle: p ? {
      minWidth: 0,
      width: p,
      flexShrink: 0
     } : {
      minWidth: 0
     }
    }
   } : function({
    fullWidth: e,
    minWidth: t,
    containerWidth: r,
    windowWidth: i,
    leftNavWidthPx: n,
    effectiveOverlayStyling: l,
    isOverlayMode: a,
    isDesktopApp: s,
    isNativeTabsChrome: o,
    expanded: u,
    className: c,
    shouldAnimate: d,
    overlayTopOffset: f
   }) {
    let h = Math.max(0, i - (n >= 0 ? n : 0) - ((s ? x.y : 0) + 16 * !!o)),
     m = e ? Math.min(i, Math.max(t, h)) : Math.min(t, h),
     p = s && e ? o ? "calc(100% - 16px)" : "100%" : `${m}px`;
    return {
     containerClassName: (0, b.P)("flex bg-default", l ? [s ? "absolute" : "fixed", "transform z-40", u ? "translate-x-0" : o ? "translate-x-[calc(100%+1rem)]" : "translate-x-full", o ? (0, b.P)(y, "right-2 overflow-hidden") : (0, b.P)("right-0", !(e && s) && "border-l border-subtle")] : ["relative overflow-hidden", u && e ? "z-[11]" : "z-[5]", o && u ? (0, b.P)(y, "h-[calc(100%-0.5rem)] mb-2 mr-2 ml-2") : "h-full"], c),
     containerStyle: {
      transition: d ? `width ${w.V}ms, transform ${w.V}ms, margin-left ${w.V}ms, margin-right ${w.V}ms, border-color ${w.V}ms` : "none",
      ...!l && {
       width: u ? `${e&&o?r-16:r}px` : "0px",
       ...e && u && {
        marginLeft: o ? "-16px" : "0px"
       }
      },
      ...l && (s ? {
       width: p,
       top: 0,
       bottom: 8 * !!o
      } : {
       width: p,
       top: `${f}px`,
       height: `calc(100dvh - ${f}px )`
      })
     },
     asideClassName: (0, b.P)("relative flex flex-col h-full w-full overflow-hidden", u && !l && !e && !o && "border-l border-subtle"),
     asideStyle: {
      minWidth: a ? p : `${t}px`
     }
    }
   })({
    fullWidth: d,
    availableWidth: ea,
    width: ef,
    minWidth: z,
    containerWidth: ex,
    dockedWidth: eb,
    windowWidth: A,
    leftNavWidthPx: ev,
    leftNavRightEdge: eg,
    cleanFullWidthLeftInset: S,
    effectiveOverlayStyling: ei,
    isOverlayMode: _,
    isDesktopApp: B,
    isNativeTabsChrome: I,
    expanded: q,
    className: R,
    shouldAnimate: function({
     hasMounted: e,
     lastChangeSource: t,
     expandedChanged: r,
     hasEverChangedExpanded: i,
     widthToggled: n,
     isResizing: l,
     isModeTransition: a,
     fullWidthChanged: s
    }) {
     return e && ("init" !== t && (r || i) || n) && !l && !a || e && s && !a
    }({
     hasMounted: V,
     lastChangeSource: X,
     expandedChanged: G,
     hasEverChangedExpanded: D.current,
     widthToggled: U.current,
     isResizing: em,
     isModeTransition: el && !et || er,
     fullWidthChanged: eE
    }),
    isBreakpointCollapse: et,
    expandedChanged: G,
    fullWidthChanged: eE,
    reduceMotion: k,
    overlayTopOffset: W,
    frozenAsideWidth: eC
   });
  return (0, r.jsxs)("div", {
   ref: P,
   "data-testid": "right-sidebar-root",
   "data-tutorial": "get-started-popup-calendar-connect-tutorial-highlight",
   "data-bounds-occluder": !0,
   role: "complementary",
   "aria-label": N,
   "aria-hidden": !q && _,
   className: eS.containerClassName,
   style: eS.containerStyle,
   children: [c && q && !_ && (!M || !d) && eh && (M ? (0, r.jsx)(u.f, {
    side: "left",
    isResizing: em,
    value: eh["aria-valuenow"],
    min: eh["aria-valuemin"],
    max: eh["aria-valuemax"],
    children: (0, r.jsx)("div", {
     ...eh,
     ref: eu,
     style: g.I
    })
   }) : (0, r.jsx)("div", {
    ...eh,
    ref: eu,
    style: g.I
   })), (0, r.jsx)("aside", {
    style: eS.asideStyle,
    className: eS.asideClassName,
    children: (0, r.jsx)("div", {
     className: "flex-1 min-h-0 overflow-hidden",
     children: e
    })
   })]
  })
 }], 86639);
 var S = e.i(716541),
  z = e.i(706816),
  $ = e.i(68101);
 e.s(["f", 0, function({
  expanded: e,
  onTabIndexChange: t,
  onToggleAction: i,
  tabIndex: l,
  tabs: a,
  tabsTestId: s
 }) {
  let o = (0, C.a)(),
   {
    isDesktop: u
   } = (0, z.z)(),
   c = (0, n.I)(u),
   d = u && !c ? x.I : o ? 56 : 60;
  return (0, r.jsxs)("div", {
   className: "relative",
   style: {
    height: d
   },
   children: [(0, r.jsx)(S.I, {
    className: (0, b.P)("h-full w-full items-stretch", w.X, "pr-16", o && "mx-0 pl-5 [&>[role=tab]>div]:!rounded-lg [&>[role=tab]:hover>div]:bg-clean-interaction-hover"),
    "data-testid": s,
    tabIndex: l,
    onTabIndexChange: t,
    tabs: a
   }), (0, r.jsx)("div", {
    className: (0, b.P)("absolute", o ? "inset-y-0 right-3 flex items-center [&_svg]:block" : "bottom-2 right-4"),
    children: (0, r.jsx)($.f, {
     expanded: e,
     onToggleAction: i
    })
   })]
  })
 }], 534201), e.s([], 319555)
}, 484315, e => {
 "use strict";
 var t = e.i(146524);
 let r = [],
  i = !1;
 e.s(["f", 0, function(e, n = !0) {
  let l = (0, t.useRef)(e);
  l.current = e;
  let a = (0, t.useCallback)(() => l.current(), []);
  (0, t.useEffect)(() => {
   if (n) return "u" < typeof document || i || document.__escapeListenerAttached || (i = !0, document.__escapeListenerAttached = !0, document.addEventListener("keydown", e => {
    if ("Escape" !== e.key) return;
    let t = r[r.length - 1];
    t && !1 !== t() && e.preventDefault()
   })), r.push(a), () => {
    let e = r.lastIndexOf(a); - 1 !== e && r.splice(e, 1)
   }
  }, [a, n])
 }])
}, 658839, e => {
 "use strict";
 var t = e.i(146524);
 let r = "(prefers-reduced-motion: reduce)";
 e.s(["d", 0, function() {
  return "function" == typeof window.matchMedia && window.matchMedia(r).matches
 }, "p", 0, () => {
  let [e, i] = (0, t.useState)(!1);
  return (0, t.useEffect)(() => {
   if ("function" == typeof window.matchMedia) {
    let e = window.matchMedia(r);
    i(e.matches);
    let t = e => i(e.matches);
    return e.addEventListener("change", t), () => {
     e.removeEventListener("change", t)
    }
   }
  }, []), e
 }])
}, 825708, e => {
 "use strict";
 var t = e.i(882662),
  r = e.i(953470);
 let i = [0, .0317, .111, .2178, .337, .4574, .5715, .6745, .7639, .8386, .899, .946, .9811, 1.0061, 1.0226, 1.0326, 1.0373, 1.0384, 1.0368, 1.0335, 1.0293, 1.0247, 1.0201, 1.0157, 1.0119, 1.0085, 1.0058, 1.0035, 1.0018, 1.0005, .9996, .999, 1],
  n = `linear(${i.join(", ")})`,
  l = "cubic-bezier(0.34, 1.34, 0.64, 1)",
  a = `cubic-bezier(${t.u.join(", ")})`,
  s = t.u,
  o = (0, r.h)(e => e.CSS?.supports?.("transition-timing-function", "linear(0, 1)") ? n : l, l);
 e.s(["k", 0, 32, "o", 0, {
  type: "spring",
  stiffness: 500,
  damping: 24,
  mass: .9
 }, "t", 0, o, "D", 0, i, "W", 0, a, "U", 0, s])
}, 882662, e => {
 "use strict";
 let t = [.23, 1, .32, 1],
  r = {
   fast: .15,
   base: .2,
   slow: .3,
   slowest: .45
  };
 e.s(["O", 0, r, "c", 0, [.77, 0, .175, 1], "_", 0, t, "u", 0, [.25, .46, .45, .94], "y", 0, function(e, i = r.fast) {
  return {
   duration: e ? 0 : i,
   ease: t
  }
 }])
}]);

//# sourceMappingURL=2mnx5gnj74qg_.js.map