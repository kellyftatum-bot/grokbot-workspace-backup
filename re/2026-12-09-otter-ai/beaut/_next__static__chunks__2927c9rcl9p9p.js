(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 484278, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(119836),
  a = e.i(391924),
  n = e.i(353589),
  i = e.i(742598),
  l = e.i(592932),
  o = e.i(179086),
  s = e.i(658160),
  d = e.i(428118),
  c = e.i(80441),
  u = e.i(888009),
  f = "rovingFocusGroup.onEntryFocus",
  p = {
   bubbles: !1,
   cancelable: !0
  },
  h = "RovingFocusGroup",
  [v, m, x] = (0, a.f)(h),
  [g, b] = (0, i.c)(h, [x]),
  [w, j] = g(h),
  y = t.forwardRef((e, t) => (0, u.jsx)(v.Provider, {
   scope: e.__scopeRovingFocusGroup,
   children: (0, u.jsx)(v.Slot, {
    scope: e.__scopeRovingFocusGroup,
    children: (0, u.jsx)(k, {
     ...e,
     ref: t
    })
   })
  }));
 y.displayName = h;
 var k = t.forwardRef((e, a) => {
   let {
    __scopeRovingFocusGroup: i,
    orientation: l,
    loop: v = !1,
    dir: x,
    currentTabStopId: g,
    defaultCurrentTabStopId: b,
    onCurrentTabStopIdChange: j,
    onEntryFocus: y,
    preventScrollOnEntryFocus: k = !1,
    ...C
   } = e, R = t.useRef(null), S = (0, n.j)(a, R), E = (0, c.f)(x), [P, I] = (0, d.f)({
    prop: g,
    defaultProp: b ?? null,
    onChange: j,
    caller: h
   }), [T, D] = t.useState(!1), M = (0, s.f)(y), L = m(i), V = t.useRef(!1), [F, A] = t.useState(0);
   return t.useEffect(() => {
    let e = R.current;
    if (e) return e.addEventListener(f, M), () => e.removeEventListener(f, M)
   }, [M]), (0, u.jsx)(w, {
    scope: i,
    orientation: l,
    dir: E,
    loop: v,
    currentTabStopId: P,
    onItemFocus: t.useCallback(e => I(e), [I]),
    onItemShiftTab: t.useCallback(() => D(!0), []),
    onFocusableItemAdd: t.useCallback(() => A(e => e + 1), []),
    onFocusableItemRemove: t.useCallback(() => A(e => e - 1), []),
    children: (0, u.jsx)(o.V.div, {
     tabIndex: T || 0 === F ? -1 : 0,
     "data-orientation": l,
     ...C,
     ref: S,
     style: {
      outline: "none",
      ...e.style
     },
     onMouseDown: (0, r.f)(e.onMouseDown, () => {
      V.current = !0
     }),
     onFocus: (0, r.f)(e.onFocus, e => {
      let t = !V.current;
      if (e.target === e.currentTarget && t && !T) {
       let t = new CustomEvent(f, p);
       if (e.currentTarget.dispatchEvent(t), !t.defaultPrevented) {
        let e = L().filter(e => e.focusable);
        N([e.find(e => e.active), e.find(e => e.id === P), ...e].filter(Boolean).map(e => e.ref.current), k)
       }
      }
      V.current = !1
     }),
     onBlur: (0, r.f)(e.onBlur, () => D(!1))
    })
   })
  }),
  C = "RovingFocusGroupItem",
  R = t.forwardRef((e, a) => {
   let {
    __scopeRovingFocusGroup: n,
    focusable: i = !0,
    active: s = !1,
    tabStopId: d,
    children: c,
    ...f
   } = e, p = (0, l.f)(), h = d || p, x = j(C, n), g = x.currentTabStopId === h, b = m(n), {
    onFocusableItemAdd: w,
    onFocusableItemRemove: y,
    currentTabStopId: k
   } = x;
   return t.useEffect(() => {
    if (i) return w(), () => y()
   }, [i, w, y]), (0, u.jsx)(v.ItemSlot, {
    scope: n,
    id: h,
    focusable: i,
    active: s,
    children: (0, u.jsx)(o.V.span, {
     tabIndex: g ? 0 : -1,
     "data-orientation": x.orientation,
     ...f,
     ref: a,
     onMouseDown: (0, r.f)(e.onMouseDown, e => {
      i ? x.onItemFocus(h) : e.preventDefault()
     }),
     onFocus: (0, r.f)(e.onFocus, () => x.onItemFocus(h)),
     onKeyDown: (0, r.f)(e.onKeyDown, e => {
      if ("Tab" === e.key && e.shiftKey) return void x.onItemShiftTab();
      if (e.target !== e.currentTarget) return;
      let t = function(e, t, r) {
       var a;
       let n = (a = e.key, "rtl" !== r ? a : "ArrowLeft" === a ? "ArrowRight" : "ArrowRight" === a ? "ArrowLeft" : a);
       if (!("vertical" === t && ["ArrowLeft", "ArrowRight"].includes(n)) && !("horizontal" === t && ["ArrowUp", "ArrowDown"].includes(n))) return S[n]
      }(e, x.orientation, x.dir);
      if (void 0 !== t) {
       if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
       e.preventDefault();
       let n = b().filter(e => e.focusable).map(e => e.ref.current);
       if ("last" === t) n.reverse();
       else if ("prev" === t || "next" === t) {
        var r, a;
        "prev" === t && n.reverse();
        let i = n.indexOf(e.currentTarget);
        n = x.loop ? (r = n, a = i + 1, r.map((e, t) => r[(a + t) % r.length])) : n.slice(i + 1)
       }
       setTimeout(() => N(n))
      }
     }),
     children: "function" == typeof c ? c({
      isCurrentTabStop: g,
      hasTabStop: null != k
     }) : c
    })
   })
  });
 R.displayName = C;
 var S = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
 };

 function N(e, t = !1) {
  let r = document.activeElement;
  for (let a of e)
   if (a === r || (a.focus({
     preventScroll: t
    }), document.activeElement !== r)) return
 }
 e.s(["M", 0, R, "F", 0, y, "B", 0, b])
}, 667314, 265655, 285485, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(971179),
  a = e.i(440556),
  n = e.i(119836),
  i = e.i(391924),
  l = e.i(353589),
  o = e.i(742598),
  s = e.i(80441),
  d = e.i(341179),
  c = e.i(533631),
  u = e.i(126845),
  f = e.i(592932),
  p = e.i(577228),
  h = e.i(225472),
  v = e.i(179086),
  m = e.i(84172),
  x = e.i(658160),
  g = e.i(428118),
  b = e.i(526077),
  w = e.i(275514),
  j = e.i(333074),
  y = e.i(739045),
  k = e.i(427938),
  C = e.i(888009),
  R = [" ", "Enter", "ArrowUp", "ArrowDown"],
  S = [" ", "Enter"],
  N = "Select",
  [E, P, I] = (0, i.f)(N),
  [T, D] = (0, o.c)(N, [I, p.y]),
  M = (0, p.y)(),
  [L, V] = T(N),
  [F, A] = T(N),
  B = e => {
   let {
    __scopeSelect: r,
    children: a,
    open: n,
    defaultOpen: i,
    onOpenChange: l,
    value: o,
    defaultValue: d,
    onValueChange: c,
    dir: u,
    name: h,
    autoComplete: v,
    disabled: m,
    required: x,
    form: b
   } = e, w = M(r), [j, y] = t.useState(null), [k, R] = t.useState(null), [S, P] = t.useState(!1), I = (0, s.f)(u), [T, D] = (0, g.f)({
    prop: n,
    defaultProp: i ?? !1,
    onChange: l,
    caller: N
   }), [V, A] = (0, g.f)({
    prop: o,
    defaultProp: d,
    onChange: c,
    caller: N
   }), B = t.useRef(null), _ = !j || b || !!j.closest("form"), [K, H] = t.useState(new Set), O = Array.from(K).map(e => e.props.value).join(";");
   return (0, C.jsx)(p.F, {
    ...w,
    children: (0, C.jsxs)(L, {
     required: x,
     scope: r,
     trigger: j,
     onTriggerChange: y,
     valueNode: k,
     onValueNodeChange: R,
     valueNodeHasChildren: S,
     onValueNodeHasChildrenChange: P,
     contentId: (0, f.f)(),
     value: V,
     onValueChange: A,
     open: T,
     onOpenChange: D,
     dir: I,
     triggerPointerDownPosRef: B,
     disabled: m,
     children: [(0, C.jsx)(E.Provider, {
      scope: r,
      children: (0, C.jsx)(F, {
       scope: e.__scopeSelect,
       onNativeOptionAdd: t.useCallback(e => {
        H(t => new Set(t).add(e))
       }, []),
       onNativeOptionRemove: t.useCallback(e => {
        H(t => {
         let r = new Set(t);
         return r.delete(e), r
        })
       }, []),
       children: a
      })
     }), _ ? (0, C.jsxs)(ek, {
      "aria-hidden": !0,
      required: x,
      tabIndex: -1,
      name: h,
      autoComplete: v,
      value: V,
      onChange: e => A(e.target.value),
      disabled: m,
      form: b,
      children: [void 0 === V ? (0, C.jsx)("option", {
       value: ""
      }) : null, Array.from(K)]
     }, O) : null]
    })
   })
  };
 B.displayName = N;
 var _ = "SelectTrigger",
  K = t.forwardRef((e, r) => {
   let {
    __scopeSelect: a,
    disabled: i = !1,
    ...o
   } = e, s = M(a), d = V(_, a), c = d.disabled || i, u = (0, l.j)(r, d.onTriggerChange), f = P(a), h = t.useRef("touch"), [m, x, g] = eR(e => {
    let t = f().filter(e => !e.disabled),
     r = t.find(e => e.value === d.value),
     a = eS(t, e, r);
    void 0 !== a && d.onValueChange(a.value)
   }), b = e => {
    c || (d.onOpenChange(!0), g()), e && (d.triggerPointerDownPosRef.current = {
     x: Math.round(e.pageX),
     y: Math.round(e.pageY)
    })
   };
   return (0, C.jsx)(p.g, {
    asChild: !0,
    ...s,
    children: (0, C.jsx)(v.V.button, {
     type: "button",
     role: "combobox",
     "aria-controls": d.contentId,
     "aria-expanded": d.open,
     "aria-required": d.required,
     "aria-autocomplete": "none",
     dir: d.dir,
     "data-state": d.open ? "open" : "closed",
     disabled: c,
     "data-disabled": c ? "" : void 0,
     "data-placeholder": eC(d.value) ? "" : void 0,
     ...o,
     ref: u,
     onClick: (0, n.f)(o.onClick, e => {
      e.currentTarget.focus(), "mouse" !== h.current && b(e)
     }),
     onPointerDown: (0, n.f)(o.onPointerDown, e => {
      h.current = e.pointerType;
      let t = e.target;
      t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), 0 === e.button && !1 === e.ctrlKey && "mouse" === e.pointerType && (b(e), e.preventDefault())
     }),
     onKeyDown: (0, n.f)(o.onKeyDown, e => {
      let t = "" !== m.current;
      e.ctrlKey || e.altKey || e.metaKey || 1 !== e.key.length || x(e.key), (!t || " " !== e.key) && R.includes(e.key) && (b(), e.preventDefault())
     })
    })
   })
  });
 K.displayName = _;
 var H = "SelectValue",
  O = t.forwardRef((e, t) => {
   let {
    __scopeSelect: r,
    className: a,
    style: n,
    children: i,
    placeholder: o = "",
    ...s
   } = e, d = V(H, r), {
    onValueNodeHasChildrenChange: c
   } = d, u = void 0 !== i, f = (0, l.j)(t, d.onValueNodeChange);
   return (0, b.f)(() => {
    c(u)
   }, [c, u]), (0, C.jsx)(v.V.span, {
    ...s,
    ref: f,
    style: {
     pointerEvents: "none"
    },
    children: eC(d.value) ? (0, C.jsx)(C.Fragment, {
     children: o
    }) : i
   })
  });
 O.displayName = H, t.forwardRef((e, t) => {
  let {
   __scopeSelect: r,
   children: a,
   ...n
  } = e;
  return (0, C.jsx)(v.V.span, {
   "aria-hidden": !0,
   ...n,
   ref: t,
   children: a || "▼"
  })
 }).displayName = "SelectIcon";
 var $ = e => (0, C.jsx)(h.f, {
  asChild: !0,
  ...e
 });
 $.displayName = "SelectPortal";
 var z = "SelectContent",
  U = t.forwardRef((e, a) => {
   let n = V(z, e.__scopeSelect),
    [i, l] = t.useState();
   return ((0, b.f)(() => {
    l(new DocumentFragment)
   }, []), n.open) ? (0, C.jsx)(X, {
    ...e,
    ref: a
   }) : i ? r.createPortal((0, C.jsx)(W, {
    scope: e.__scopeSelect,
    children: (0, C.jsx)(E.Slot, {
     scope: e.__scopeSelect,
     children: (0, C.jsx)("div", {
      children: e.children
     })
    })
   }), i) : null
  });
 U.displayName = z;
 var [W, G] = T(z), q = (0, m.B)("SelectContent.RemoveScroll"), X = t.forwardRef((e, r) => {
  let {
   __scopeSelect: a,
   position: i = "item-aligned",
   onCloseAutoFocus: o,
   onEscapeKeyDown: s,
   onPointerDownOutside: f,
   side: p,
   sideOffset: h,
   align: v,
   alignOffset: m,
   arrowPadding: x,
   collisionBoundary: g,
   collisionPadding: b,
   sticky: w,
   hideWhenDetached: j,
   avoidCollisions: R,
   ...S
  } = e, N = V(z, a), [E, I] = t.useState(null), [T, D] = t.useState(null), M = (0, l.j)(r, e => I(e)), [L, F] = t.useState(null), [A, B] = t.useState(null), _ = P(a), [K, H] = t.useState(!1), O = t.useRef(!1);
  t.useEffect(() => {
   if (E) return (0, y.f)(E)
  }, [E]), (0, c.f)();
  let $ = t.useCallback(e => {
    let [t, ...r] = _().map(e => e.ref.current), [a] = r.slice(-1), n = document.activeElement;
    for (let r of e)
     if (r === n || (r?.scrollIntoView({
       block: "nearest"
      }), r === t && T && (T.scrollTop = 0), r === a && T && (T.scrollTop = T.scrollHeight), r?.focus(), document.activeElement !== n)) return
   }, [_, T]),
   U = t.useCallback(() => $([L, E]), [$, L, E]);
  t.useEffect(() => {
   K && U()
  }, [K, U]);
  let {
   onOpenChange: G,
   triggerPointerDownPosRef: X
  } = N;
  t.useEffect(() => {
   if (E) {
    let e = {
      x: 0,
      y: 0
     },
     t = t => {
      e = {
       x: Math.abs(Math.round(t.pageX) - (X.current?.x ?? 0)),
       y: Math.abs(Math.round(t.pageY) - (X.current?.y ?? 0))
      }
     },
     r = r => {
      e.x <= 10 && e.y <= 10 ? r.preventDefault() : E.contains(r.target) || G(!1), document.removeEventListener("pointermove", t), X.current = null
     };
    return null !== X.current && (document.addEventListener("pointermove", t), document.addEventListener("pointerup", r, {
     capture: !0,
     once: !0
    })), () => {
     document.removeEventListener("pointermove", t), document.removeEventListener("pointerup", r, {
      capture: !0
     })
    }
   }
  }, [E, G, X]), t.useEffect(() => {
   let e = () => G(!1);
   return window.addEventListener("blur", e), window.addEventListener("resize", e), () => {
    window.removeEventListener("blur", e), window.removeEventListener("resize", e)
   }
  }, [G]);
  let [Q, J] = eR(e => {
   let t = _().filter(e => !e.disabled),
    r = t.find(e => e.ref.current === document.activeElement),
    a = eS(t, e, r);
   a && setTimeout(() => a.ref.current.focus())
  }), ee = t.useCallback((e, t, r) => {
   let a = !O.current && !r;
   (void 0 !== N.value && N.value === t || a) && (F(e), a && (O.current = !0))
  }, [N.value]), et = t.useCallback(() => E?.focus(), [E]), er = t.useCallback((e, t, r) => {
   let a = !O.current && !r;
   (void 0 !== N.value && N.value === t || a) && B(e)
  }, [N.value]), ea = "popper" === i ? Y : Z, en = ea === Y ? {
   side: p,
   sideOffset: h,
   align: v,
   alignOffset: m,
   arrowPadding: x,
   collisionBoundary: g,
   collisionPadding: b,
   sticky: w,
   hideWhenDetached: j,
   avoidCollisions: R
  } : {};
  return (0, C.jsx)(W, {
   scope: a,
   content: E,
   viewport: T,
   onViewportChange: D,
   itemRefCallback: ee,
   selectedItem: L,
   onItemLeave: et,
   itemTextRefCallback: er,
   focusSelectedItem: U,
   selectedItemText: A,
   position: i,
   isPositioned: K,
   searchRef: Q,
   children: (0, C.jsx)(k.f, {
    as: q,
    allowPinchZoom: !0,
    children: (0, C.jsx)(u.f, {
     asChild: !0,
     trapped: N.open,
     onMountAutoFocus: e => {
      e.preventDefault()
     },
     onUnmountAutoFocus: (0, n.f)(o, e => {
      N.trigger?.focus({
       preventScroll: !0
      }), e.preventDefault()
     }),
     children: (0, C.jsx)(d.V, {
      asChild: !0,
      disableOutsidePointerEvents: !0,
      onEscapeKeyDown: s,
      onPointerDownOutside: f,
      onFocusOutside: e => e.preventDefault(),
      onDismiss: () => N.onOpenChange(!1),
      children: (0, C.jsx)(ea, {
       role: "listbox",
       id: N.contentId,
       "data-state": N.open ? "open" : "closed",
       dir: N.dir,
       onContextMenu: e => e.preventDefault(),
       ...S,
       ...en,
       onPlaced: () => H(!0),
       ref: M,
       style: {
        display: "flex",
        flexDirection: "column",
        outline: "none",
        ...S.style
       },
       onKeyDown: (0, n.f)(S.onKeyDown, e => {
        let t = e.ctrlKey || e.altKey || e.metaKey;
        if ("Tab" === e.key && e.preventDefault(), t || 1 !== e.key.length || J(e.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
         let t = _().filter(e => !e.disabled).map(e => e.ref.current);
         if (["ArrowUp", "End"].includes(e.key) && (t = t.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(e.key)) {
          let r = e.target,
           a = t.indexOf(r);
          t = t.slice(a + 1)
         }
         setTimeout(() => $(t)), e.preventDefault()
        }
       })
      })
     })
    })
   })
  })
 });
 X.displayName = "SelectContentImpl";
 var Z = t.forwardRef((e, r) => {
  let {
   __scopeSelect: n,
   onPlaced: i,
   ...o
  } = e, s = V(z, n), d = G(z, n), [c, u] = t.useState(null), [f, p] = t.useState(null), h = (0, l.j)(r, e => p(e)), m = P(n), x = t.useRef(!1), g = t.useRef(!0), {
   viewport: w,
   selectedItem: j,
   selectedItemText: y,
   focusSelectedItem: k
  } = d, R = t.useCallback(() => {
   if (s.trigger && s.valueNode && c && f && w && j && y) {
    let e = s.trigger.getBoundingClientRect(),
     t = f.getBoundingClientRect(),
     r = s.valueNode.getBoundingClientRect(),
     n = y.getBoundingClientRect();
    if ("rtl" !== s.dir) {
     let i = n.left - t.left,
      l = r.left - i,
      o = e.left - l,
      s = e.width + o,
      d = Math.max(s, t.width),
      u = window.innerWidth - 10,
      f = (0, a.f)(l, [10, Math.max(10, u - d)]);
     c.style.minWidth = s + "px", c.style.left = f + "px"
    } else {
     let i = t.right - n.right,
      l = window.innerWidth - r.right - i,
      o = window.innerWidth - e.right - l,
      s = e.width + o,
      d = Math.max(s, t.width),
      u = window.innerWidth - 10,
      f = (0, a.f)(l, [10, Math.max(10, u - d)]);
     c.style.minWidth = s + "px", c.style.right = f + "px"
    }
    let l = m(),
     o = window.innerHeight - 20,
     d = w.scrollHeight,
     u = window.getComputedStyle(f),
     p = parseInt(u.borderTopWidth, 10),
     h = parseInt(u.paddingTop, 10),
     v = parseInt(u.borderBottomWidth, 10),
     g = p + h + d + parseInt(u.paddingBottom, 10) + v,
     b = Math.min(5 * j.offsetHeight, g),
     k = window.getComputedStyle(w),
     C = parseInt(k.paddingTop, 10),
     R = parseInt(k.paddingBottom, 10),
     S = e.top + e.height / 2 - 10,
     N = j.offsetHeight / 2,
     E = p + h + (j.offsetTop + N);
    if (E <= S) {
     let e = l.length > 0 && j === l[l.length - 1].ref.current;
     c.style.bottom = "0px";
     let t = Math.max(o - S, N + (e ? R : 0) + (f.clientHeight - w.offsetTop - w.offsetHeight) + v);
     c.style.height = E + t + "px"
    } else {
     let e = l.length > 0 && j === l[0].ref.current;
     c.style.top = "0px";
     let t = Math.max(S, p + w.offsetTop + (e ? C : 0) + N);
     c.style.height = t + (g - E) + "px", w.scrollTop = E - S + w.offsetTop
    }
    c.style.margin = "10px 0", c.style.minHeight = b + "px", c.style.maxHeight = o + "px", i?.(), requestAnimationFrame(() => x.current = !0)
   }
  }, [m, s.trigger, s.valueNode, c, f, w, j, y, s.dir, i]);
  (0, b.f)(() => R(), [R]);
  let [S, N] = t.useState();
  (0, b.f)(() => {
   f && N(window.getComputedStyle(f).zIndex)
  }, [f]);
  let E = t.useCallback(e => {
   e && !0 === g.current && (R(), k?.(), g.current = !1)
  }, [R, k]);
  return (0, C.jsx)(Q, {
   scope: n,
   contentWrapper: c,
   shouldExpandOnScrollRef: x,
   onScrollButtonChange: E,
   children: (0, C.jsx)("div", {
    ref: u,
    style: {
     display: "flex",
     flexDirection: "column",
     position: "fixed",
     zIndex: S
    },
    children: (0, C.jsx)(v.V.div, {
     ...o,
     ref: h,
     style: {
      boxSizing: "border-box",
      maxHeight: "100%",
      ...o.style
     }
    })
   })
  })
 });
 Z.displayName = "SelectItemAlignedPosition";
 var Y = t.forwardRef((e, t) => {
  let {
   __scopeSelect: r,
   align: a = "start",
   collisionPadding: n = 10,
   ...i
  } = e, l = M(r);
  return (0, C.jsx)(p.c, {
   ...l,
   ...i,
   ref: t,
   align: a,
   collisionPadding: n,
   style: {
    boxSizing: "border-box",
    ...i.style,
    "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
    "--radix-select-content-available-width": "var(--radix-popper-available-width)",
    "--radix-select-content-available-height": "var(--radix-popper-available-height)",
    "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
    "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
   }
  })
 });
 Y.displayName = "SelectPopperPosition";
 var [Q, J] = T(z, {}), ee = "SelectViewport", et = t.forwardRef((e, r) => {
  let {
   __scopeSelect: a,
   nonce: i,
   ...o
  } = e, s = G(ee, a), d = J(ee, a), c = (0, l.j)(r, s.onViewportChange), u = t.useRef(0);
  return (0, C.jsxs)(C.Fragment, {
   children: [(0, C.jsx)("style", {
    dangerouslySetInnerHTML: {
     __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
    },
    nonce: i
   }), (0, C.jsx)(E.Slot, {
    scope: a,
    children: (0, C.jsx)(v.V.div, {
     "data-radix-select-viewport": "",
     role: "presentation",
     ...o,
     ref: c,
     style: {
      position: "relative",
      flex: 1,
      overflow: "hidden auto",
      ...o.style
     },
     onScroll: (0, n.f)(o.onScroll, e => {
      let t = e.currentTarget,
       {
        contentWrapper: r,
        shouldExpandOnScrollRef: a
       } = d;
      if (a?.current && r) {
       let e = Math.abs(u.current - t.scrollTop);
       if (e > 0) {
        let a = window.innerHeight - 20,
         n = Math.max(parseFloat(r.style.minHeight), parseFloat(r.style.height));
        if (n < a) {
         let i = n + e,
          l = Math.min(a, i),
          o = i - l;
         r.style.height = l + "px", "0px" === r.style.bottom && (t.scrollTop = o > 0 ? o : 0, r.style.justifyContent = "flex-end")
        }
       }
      }
      u.current = t.scrollTop
     })
    })
   })]
  })
 });
 et.displayName = ee;
 var er = "SelectGroup",
  [ea, en] = T(er),
  ei = t.forwardRef((e, t) => {
   let {
    __scopeSelect: r,
    ...a
   } = e, n = (0, f.f)();
   return (0, C.jsx)(ea, {
    scope: r,
    id: n,
    children: (0, C.jsx)(v.V.div, {
     role: "group",
     "aria-labelledby": n,
     ...a,
     ref: t
    })
   })
  });
 ei.displayName = er;
 var el = "SelectLabel",
  eo = t.forwardRef((e, t) => {
   let {
    __scopeSelect: r,
    ...a
   } = e, n = en(el, r);
   return (0, C.jsx)(v.V.div, {
    id: n.id,
    ...a,
    ref: t
   })
  });
 eo.displayName = el;
 var es = "SelectItem",
  [ed, ec] = T(es),
  eu = t.forwardRef((e, r) => {
   let {
    __scopeSelect: a,
    value: i,
    disabled: o = !1,
    textValue: s,
    ...d
   } = e, c = V(es, a), u = G(es, a), p = c.value === i, [h, m] = t.useState(s ?? ""), [x, g] = t.useState(!1), b = (0, l.j)(r, e => u.itemRefCallback?.(e, i, o)), w = (0, f.f)(), j = t.useRef("touch"), y = () => {
    o || (c.onValueChange(i), c.onOpenChange(!1))
   };
   if ("" === i) throw Error("A <Select.Item /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.");
   return (0, C.jsx)(ed, {
    scope: a,
    value: i,
    disabled: o,
    textId: w,
    isSelected: p,
    onItemTextChange: t.useCallback(e => {
     m(t => t || (e?.textContent ?? "").trim())
    }, []),
    children: (0, C.jsx)(E.ItemSlot, {
     scope: a,
     value: i,
     disabled: o,
     textValue: h,
     children: (0, C.jsx)(v.V.div, {
      role: "option",
      "aria-labelledby": w,
      "data-highlighted": x ? "" : void 0,
      "aria-selected": p && x,
      "data-state": p ? "checked" : "unchecked",
      "aria-disabled": o || void 0,
      "data-disabled": o ? "" : void 0,
      tabIndex: o ? void 0 : -1,
      ...d,
      ref: b,
      onFocus: (0, n.f)(d.onFocus, () => g(!0)),
      onBlur: (0, n.f)(d.onBlur, () => g(!1)),
      onClick: (0, n.f)(d.onClick, () => {
       "mouse" !== j.current && y()
      }),
      onPointerUp: (0, n.f)(d.onPointerUp, () => {
       "mouse" === j.current && y()
      }),
      onPointerDown: (0, n.f)(d.onPointerDown, e => {
       j.current = e.pointerType
      }),
      onPointerMove: (0, n.f)(d.onPointerMove, e => {
       j.current = e.pointerType, o ? u.onItemLeave?.() : "mouse" === j.current && e.currentTarget.focus({
        preventScroll: !0
       })
      }),
      onPointerLeave: (0, n.f)(d.onPointerLeave, e => {
       e.currentTarget === document.activeElement && u.onItemLeave?.()
      }),
      onKeyDown: (0, n.f)(d.onKeyDown, e => {
       (u.searchRef?.current === "" || " " !== e.key) && (S.includes(e.key) && y(), " " === e.key && e.preventDefault())
      })
     })
    })
   })
  });
 eu.displayName = es;
 var ef = "SelectItemText",
  ep = t.forwardRef((e, a) => {
   let {
    __scopeSelect: n,
    className: i,
    style: o,
    ...s
   } = e, d = V(ef, n), c = G(ef, n), u = ec(ef, n), f = A(ef, n), [p, h] = t.useState(null), m = (0, l.j)(a, e => h(e), u.onItemTextChange, e => c.itemTextRefCallback?.(e, u.value, u.disabled)), x = p?.textContent, g = t.useMemo(() => (0, C.jsx)("option", {
    value: u.value,
    disabled: u.disabled,
    children: x
   }, u.value), [u.disabled, u.value, x]), {
    onNativeOptionAdd: w,
    onNativeOptionRemove: j
   } = f;
   return (0, b.f)(() => (w(g), () => j(g)), [w, j, g]), (0, C.jsxs)(C.Fragment, {
    children: [(0, C.jsx)(v.V.span, {
     id: u.textId,
     ...s,
     ref: m
    }), u.isSelected && d.valueNode && !d.valueNodeHasChildren ? r.createPortal(s.children, d.valueNode) : null]
   })
  });
 ep.displayName = ef;
 var eh = "SelectItemIndicator",
  ev = t.forwardRef((e, t) => {
   let {
    __scopeSelect: r,
    ...a
   } = e;
   return ec(eh, r).isSelected ? (0, C.jsx)(v.V.span, {
    "aria-hidden": !0,
    ...a,
    ref: t
   }) : null
  });
 ev.displayName = eh;
 var em = "SelectScrollUpButton",
  ex = t.forwardRef((e, r) => {
   let a = G(em, e.__scopeSelect),
    n = J(em, e.__scopeSelect),
    [i, o] = t.useState(!1),
    s = (0, l.j)(r, n.onScrollButtonChange);
   return (0, b.f)(() => {
    if (a.viewport && a.isPositioned) {
     let e = function() {
       o(t.scrollTop > 0)
      },
      t = a.viewport;
     return e(), t.addEventListener("scroll", e), () => t.removeEventListener("scroll", e)
    }
   }, [a.viewport, a.isPositioned]), i ? (0, C.jsx)(ew, {
    ...e,
    ref: s,
    onAutoScroll: () => {
     let {
      viewport: e,
      selectedItem: t
     } = a;
     e && t && (e.scrollTop = e.scrollTop - t.offsetHeight)
    }
   }) : null
  });
 ex.displayName = em;
 var eg = "SelectScrollDownButton",
  eb = t.forwardRef((e, r) => {
   let a = G(eg, e.__scopeSelect),
    n = J(eg, e.__scopeSelect),
    [i, o] = t.useState(!1),
    s = (0, l.j)(r, n.onScrollButtonChange);
   return (0, b.f)(() => {
    if (a.viewport && a.isPositioned) {
     let e = function() {
       let e = t.scrollHeight - t.clientHeight;
       o(Math.ceil(t.scrollTop) < e)
      },
      t = a.viewport;
     return e(), t.addEventListener("scroll", e), () => t.removeEventListener("scroll", e)
    }
   }, [a.viewport, a.isPositioned]), i ? (0, C.jsx)(ew, {
    ...e,
    ref: s,
    onAutoScroll: () => {
     let {
      viewport: e,
      selectedItem: t
     } = a;
     e && t && (e.scrollTop = e.scrollTop + t.offsetHeight)
    }
   }) : null
  });
 eb.displayName = eg;
 var ew = t.forwardRef((e, r) => {
   let {
    __scopeSelect: a,
    onAutoScroll: i,
    ...l
   } = e, o = G("SelectScrollButton", a), s = t.useRef(null), d = P(a), c = t.useCallback(() => {
    null !== s.current && (window.clearInterval(s.current), s.current = null)
   }, []);
   return t.useEffect(() => () => c(), [c]), (0, b.f)(() => {
    let e = d().find(e => e.ref.current === document.activeElement);
    e?.ref.current?.scrollIntoView({
     block: "nearest"
    })
   }, [d]), (0, C.jsx)(v.V.div, {
    "aria-hidden": !0,
    ...l,
    ref: r,
    style: {
     flexShrink: 0,
     ...l.style
    },
    onPointerDown: (0, n.f)(l.onPointerDown, () => {
     null === s.current && (s.current = window.setInterval(i, 50))
    }),
    onPointerMove: (0, n.f)(l.onPointerMove, () => {
     o.onItemLeave?.(), null === s.current && (s.current = window.setInterval(i, 50))
    }),
    onPointerLeave: (0, n.f)(l.onPointerLeave, () => {
     c()
    })
   })
  }),
  ej = t.forwardRef((e, t) => {
   let {
    __scopeSelect: r,
    ...a
   } = e;
   return (0, C.jsx)(v.V.div, {
    "aria-hidden": !0,
    ...a,
    ref: t
   })
  });
 ej.displayName = "SelectSeparator";
 var ey = "SelectArrow";
 t.forwardRef((e, t) => {
  let {
   __scopeSelect: r,
   ...a
  } = e, n = M(r), i = V(ey, r), l = G(ey, r);
  return i.open && "popper" === l.position ? (0, C.jsx)(p.j, {
   ...n,
   ...a,
   ref: t
  }) : null
 }).displayName = ey;
 var ek = t.forwardRef(({
  __scopeSelect: e,
  value: r,
  ...a
 }, n) => {
  let i = t.useRef(null),
   o = (0, l.j)(n, i),
   s = (0, w.f)(r);
  return t.useEffect(() => {
   let e = i.current;
   if (!e) return;
   let t = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, "value").set;
   if (s !== r && t) {
    let a = new Event("change", {
     bubbles: !0
    });
    t.call(e, r), e.dispatchEvent(a)
   }
  }, [s, r]), (0, C.jsx)(v.V.select, {
   ...a,
   style: {
    ...j.u,
    ...a.style
   },
   ref: o,
   defaultValue: r
  })
 });

 function eC(e) {
  return "" === e || void 0 === e
 }

 function eR(e) {
  let r = (0, x.f)(e),
   a = t.useRef(""),
   n = t.useRef(0),
   i = t.useCallback(e => {
    let t = a.current + e;
    r(t),
     function e(t) {
      a.current = t, window.clearTimeout(n.current), "" !== t && (n.current = window.setTimeout(() => e(""), 1e3))
     }(t)
   }, [r]),
   l = t.useCallback(() => {
    a.current = "", window.clearTimeout(n.current)
   }, []);
  return t.useEffect(() => () => window.clearTimeout(n.current), []), [a, i, l]
 }

 function eS(e, t, r) {
  var a, n;
  let i = t.length > 1 && Array.from(t).every(e => e === t[0]) ? t[0] : t,
   l = r ? e.indexOf(r) : -1,
   o = (a = e, n = Math.max(l, 0), a.map((e, t) => a[(n + t) % a.length]));
  1 === i.length && (o = o.filter(e => e !== r));
  let s = o.find(e => e.textValue.toLowerCase().startsWith(i.toLowerCase()));
  return s !== r ? s : void 0
 }
 ek.displayName = "SelectBubbleInput", e.s(["c", 0, U, "x", 0, ei, "M", 0, eu, "j", 0, ev, "s", 0, ep, "Q", 0, eo, "z", 0, $, "F", 0, B, "t", 0, eb, "Z", 0, ex, "g", 0, ej, "d", 0, K, "A", 0, O, "n", 0, et], 667314), e.s(["f", 0, function(e) {
  return null == e ? "" : "number" == typeof e ? e.toString(10) : e
 }], 265655), e.s(["f", 0, function(e, r) {
  let a = (0, t.useMemo)(() => void 0 === e || r.some(t => t.value === e) ? null : `Value ${e} is not in the options`, [e, r]);
  (0, t.useEffect)(() => {
   a && console.warn(a)
  }, [a])
 }], 285485)
}, 275514, e => {
 "use strict";
 var t = e.i(146524);
 e.s(["f", 0, function(e) {
  let r = t.useRef({
   value: e,
   previous: e
  });
  return t.useMemo(() => (r.current.value !== e && (r.current.previous = r.current.value, r.current.value = e), r.current.previous), [e])
 }])
}, 181564, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524),
  a = e.i(353589),
  n = e.i(742598),
  i = e.i(119836),
  l = e.i(428118),
  o = e.i(275514),
  s = e.i(760593),
  d = e.i(669439),
  c = e.i(179086),
  u = "Checkbox",
  [f, p] = (0, n.c)(u),
  [h, v] = f(u);

 function m(e) {
  let {
   __scopeCheckbox: a,
   checked: n,
   children: i,
   defaultChecked: o,
   disabled: s,
   form: d,
   name: c,
   onCheckedChange: f,
   required: p,
   value: v = "on",
   internal_do_not_use_render: m
  } = e, [x, g] = (0, l.f)({
   prop: n,
   defaultProp: o ?? !1,
   onChange: f,
   caller: u
  }), [b, w] = r.useState(null), [j, y] = r.useState(null), k = r.useRef(!1), R = !b || !!d || !!b.closest("form"), S = {
   checked: x,
   disabled: s,
   setChecked: g,
   control: b,
   setControl: w,
   name: c,
   form: d,
   value: v,
   hasConsumerStoppedPropagationRef: k,
   required: p,
   defaultChecked: !C(o) && o,
   isFormControl: R,
   bubbleInput: j,
   setBubbleInput: y
  };
  return (0, t.jsx)(h, {
   scope: a,
   ...S,
   children: "function" == typeof m ? m(S) : i
  })
 }
 var x = "CheckboxTrigger",
  g = r.forwardRef(({
   __scopeCheckbox: e,
   onKeyDown: n,
   onClick: l,
   ...o
  }, s) => {
   let {
    control: d,
    value: u,
    disabled: f,
    checked: p,
    required: h,
    setControl: m,
    setChecked: g,
    hasConsumerStoppedPropagationRef: b,
    isFormControl: w,
    bubbleInput: j
   } = v(x, e), y = (0, a.j)(s, m), k = r.useRef(p);
   return r.useEffect(() => {
    let e = d?.form;
    if (e) {
     let t = () => g(k.current);
     return e.addEventListener("reset", t), () => e.removeEventListener("reset", t)
    }
   }, [d, g]), (0, t.jsx)(c.V.button, {
    type: "button",
    role: "checkbox",
    "aria-checked": C(p) ? "mixed" : p,
    "aria-required": h,
    "data-state": R(p),
    "data-disabled": f ? "" : void 0,
    disabled: f,
    value: u,
    ...o,
    ref: y,
    onKeyDown: (0, i.f)(n, e => {
     "Enter" === e.key && e.preventDefault()
    }),
    onClick: (0, i.f)(l, e => {
     g(e => !!C(e) || !e), j && w && (b.current = e.isPropagationStopped(), b.current || e.stopPropagation())
    })
   })
  });
 g.displayName = x;
 var b = r.forwardRef((e, r) => {
  let {
   __scopeCheckbox: a,
   name: n,
   checked: i,
   defaultChecked: l,
   required: o,
   disabled: s,
   value: d,
   onCheckedChange: c,
   form: u,
   ...f
  } = e;
  return (0, t.jsx)(m, {
   __scopeCheckbox: a,
   checked: i,
   defaultChecked: l,
   disabled: s,
   required: o,
   onCheckedChange: c,
   name: n,
   form: u,
   value: d,
   internal_do_not_use_render: ({
    isFormControl: e
   }) => (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)(g, {
     ...f,
     ref: r,
     __scopeCheckbox: a
    }), e && (0, t.jsx)(k, {
     __scopeCheckbox: a
    })]
   })
  })
 });
 b.displayName = u;
 var w = "CheckboxIndicator",
  j = r.forwardRef((e, r) => {
   let {
    __scopeCheckbox: a,
    forceMount: n,
    ...i
   } = e, l = v(w, a);
   return (0, t.jsx)(d.f, {
    present: n || C(l.checked) || !0 === l.checked,
    children: (0, t.jsx)(c.V.span, {
     "data-state": R(l.checked),
     "data-disabled": l.disabled ? "" : void 0,
     ...i,
     ref: r,
     style: {
      pointerEvents: "none",
      ...e.style
     }
    })
   })
  });
 j.displayName = w;
 var y = "CheckboxBubbleInput",
  k = r.forwardRef(({
   __scopeCheckbox: e,
   ...n
  }, i) => {
   let {
    control: l,
    hasConsumerStoppedPropagationRef: d,
    checked: u,
    defaultChecked: f,
    required: p,
    disabled: h,
    name: m,
    value: x,
    form: g,
    bubbleInput: b,
    setBubbleInput: w
   } = v(y, e), j = (0, a.j)(i, w), k = (0, o.f)(u), R = (0, s.f)(l);
   r.useEffect(() => {
    if (!b) return;
    let e = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "checked").set,
     t = !d.current;
    if (k !== u && e) {
     let r = new Event("click", {
      bubbles: t
     });
     b.indeterminate = C(u), e.call(b, !C(u) && u), b.dispatchEvent(r)
    }
   }, [b, k, u, d]);
   let S = r.useRef(!C(u) && u);
   return (0, t.jsx)(c.V.input, {
    type: "checkbox",
    "aria-hidden": !0,
    defaultChecked: f ?? S.current,
    required: p,
    disabled: h,
    name: m,
    value: x,
    form: g,
    ...n,
    tabIndex: -1,
    ref: j,
    style: {
     ...n.style,
     ...R,
     position: "absolute",
     pointerEvents: "none",
     opacity: 0,
     margin: 0,
     transform: "translateX(-100%)"
    }
   })
  });

 function C(e) {
  return "indeterminate" === e
 }

 function R(e) {
  return C(e) ? "indeterminate" : e ? "checked" : "unchecked"
 }
 k.displayName = y;
 var S = e.i(453484),
  N = e.i(353660),
  E = e.i(684373);
 let P = (0, t.jsxs)("svg", {
   width: "16",
   height: "16",
   viewBox: "0 0 16 16",
   xmlns: "http://www.w3.org/2000/svg",
   strokeWidth: "1.5",
   strokeLinecap: "round",
   strokeLinejoin: "round",
   stroke: "currentColor",
   fill: "none",
   children: [(0, t.jsx)("title", {
    children: "Checkbox Indicator"
   }), (0, t.jsx)("path", {
    className: (0, S.P)("invisible", "group-data-[state=checked]/checkbox:visible"),
    d: "M5 8.25L7.25 10.5L11.5 6"
   }), (0, t.jsx)("path", {
    className: (0, S.P)("invisible", "group-data-[state=indeterminate]/checkbox:visible"),
    d: "M10.5 8L6 8"
   })]
  }),
  I = (0, S.s)(E.f, (0, S.F)({
   base: ["group/checkbox", "inline-block", "m-1", "h-4", "w-4", "rounded-sm", "shrink-0", "bg-default", "text-surface-default", "ring-1.5", "ring-inset", "ring-content-default", "bg-default", "hover:bg-default-hover", "data-[state=checked]:bg-state-selected", "data-[state=checked]:ring-transparent", "data-[state=checked]:hover:bg-state-selected-hover", "data-[state=indeterminate]:bg-state-selected", "data-[state=indeterminate]:ring-transparent", "data-[state=indeterminate]:hover:bg-state-selected-hover", "disabled:!ring-1.5", "disabled:!ring-content-state-disabled", "disabled:!text-state-disabled", "disabled:!bg-default", "data-[disabled]:!ring-1.5", "data-[disabled]:!ring-content-state-disabled", "data-[disabled]:!text-state-disabled", "data-[disabled]:!bg-default"]
  })),
  T = (0, S.F)({
   base: ["flex", "items-center", "justify-center"]
  }),
  D = (0, r.forwardRef)((e, r) => {
   let {
    className: a,
    indicatorProps: n = {},
    onFocus: i,
    onBlur: l,
    "data-testid": o = "checkbox",
    ...s
   } = e, {
    className: d,
    ...c
   } = n;
   return (0, t.jsx)(b, {
    ref: r,
    "data-testid": `${o}-root`,
    className: I({
     className: a
    }),
    ...(0, N.f)({
     onFocus: i,
     onBlur: l
    }),
    ...s,
    children: (0, t.jsx)(j, {
     "data-testid": `${o}-indicator`,
     className: T({
      className: d
     }),
     ...c,
     children: P
    })
   })
  }),
  M = (0, S.s)(I, (0, S.F)({
   base: ["pointer-events-none", "group-hover/checkbox:bg-default-hover", "group-data-[state=checked]/checkbox:bg-state-selected", "group-data-[state=checked]/checkbox:ring-transparent", "group-data-[state=checked]:group-hover/checkbox:bg-state-selected-hover", "group-data-[state=indeterminate]/checkbox:bg-state-selected", "group-data-[state=indeterminate]/checkbox:ring-transparent", "group-data-[state=indeterminate]:group-hover/checkbox:bg-state-selected-hover", "group-disabled/checkbox:!ring-1.5", "group-disabled/checkbox:!ring-content-state-disabled", "group-disabled/checkbox:!text-state-disabled", "group-disabled/checkbox:!bg-default", "group-data-[disabled]/checkbox:!ring-1.5", "group-data-[disabled]/checkbox:!ring-content-state-disabled", "group-data-[disabled]/checkbox:!text-state-disabled", "group-data-[disabled]/checkbox:!bg-default"]
  })),
  L = (0, r.forwardRef)((e, r) => {
   let {
    className: a,
    indicatorProps: n = {},
    "data-testid": i = "checkbox",
    ...l
   } = e, {
    className: o,
    "data-testid": s = `${i}-indicator`,
    ...d
   } = n;
   return (0, t.jsx)("span", {
    ref: r,
    "data-testid": i,
    className: M({
     className: a
    }),
    ...l,
    children: (0, t.jsx)("span", {
     "data-testid": s,
     className: T({
      className: o
     }),
     ...d,
     children: P
    })
   })
  });
 e.s(["r", 0, D, "j", 0, L], 181564)
}, 555767, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(461945),
  a = e.i(146524),
  n = e.i(453484),
  i = e.i(662365),
  l = e.i(353660),
  o = e.i(181564),
  s = e.i(684373),
  d = e.i(550098);
 let c = (0, a.forwardRef)((e, a) => {
   let {
    className: i,
    asChild: l,
    elevated: o,
    itemFontWeight: s = "semibold",
    "data-testid": d = "menu-list",
    ...c
   } = e, u = l ? r.M : "div";
   return (0, t.jsx)(u, {
    ref: a,
    className: (0, n.P)("border-subtle", "border", "rounded-lg", "overflow-hidden", "bg-default", "normal" === s ? "[--menu-list-item-font-weight:400]" : "[--menu-list-item-font-weight:600]", o && "shadow-lg", i),
    role: "menu",
    tabIndex: -1,
    "data-testid": d,
    ...c
   })
  }),
  u = (0, n.s)(s.f, (0, n.F)({
   base: ["group/radio", "group/checkbox", "relative", "text-default", "bg-default", "[&:hover:not([data-disabled])]:bg-default-hover", "[&[data-highlighted]:not(:hover):not([data-disabled])]:bg-default-active", "[&:active:not([data-disabled])]:bg-default-active", "text-sm", "font-[var(--menu-list-item-font-weight)]", "relative", "rounded-sm", "flex", "items-center", "gap-3", "px-3", "mx-2", "first:mt-2", "last:mb-2", "min-h-9", "cursor-pointer", "select-none", "[--icon-size:1.4em]", "disabled:pointer-events-none", "disabled:text-state-disabled", "disabled:cursor-default", "data-[disabled]:pointer-events-none", "data-[disabled]:text-state-disabled", "data-[disabled]:cursor-not-allowed", "data-[focus-visible]:z-[1]", "data-[state=checked]:bg-default", "data-[state=checked]:hover:bg-default-active", "data-[state=checked]:data-[highlighted]:[&:not(:hover)]:bg-default-hover", "data-[state=checked]:active:bg-default-active", "[-webkit-app-region:no-drag]"],
   variants: {
    fontWeight: {
     normal: "font-normal",
     semibold: "font-semibold"
    }
   }
  })),
  f = (0, n.P)("flex-1", "truncate"),
  p = (0, a.forwardRef)((e, n) => {
   let {
    className: o,
    appendStart: s,
    appendEnd: d,
    children: c,
    onFocus: p,
    onBlur: h,
    asChild: v,
    fontWeight: m,
    "data-testid": x = "menu-list-item",
    ...g
   } = e, b = v ? r.M : "div", w = (0, i.f)(s) ? (0, t.jsx)("span", {
    "data-append-start": "",
    "data-testid": `${x}-start`,
    children: s
   }) : null, j = (0, i.f)(d) ? (0, t.jsx)("span", {
    "data-append-end": "",
    "data-testid": `${x}-end`,
    children: d
   }) : null;
   return (0, t.jsx)(b, {
    ref: n,
    className: u({
     className: o,
     fontWeight: m
    }),
    ...(0, l.f)({
     onFocus: p,
     onBlur: h
    }),
    role: "menuitem",
    tabIndex: 0,
    "data-testid": x,
    ...g,
    children: v && (0, a.isValidElement)(c) ? (0, a.cloneElement)(c, void 0, w, (0, t.jsx)("span", {
     "data-label": !0,
     className: f,
     "data-testid": `${x}-label`,
     children: c.props.children
    }), j) : (0, t.jsxs)(t.Fragment, {
     children: [w, (0, i.f)(c) ? (0, t.jsx)("span", {
      "data-label": !0,
      className: f,
      "data-testid": `${x}-label`,
      children: c
     }) : null, j]
    })
   })
  }),
  h = (0, a.forwardRef)((e, a) => {
   let {
    className: i,
    asChild: l,
    "data-testid": o = "menu-list-label",
    ...s
   } = e, d = l ? r.M : "div";
   return (0, t.jsx)(d, {
    ref: a,
    className: (0, n.P)("text-xs", "h-9", "text-muted", "relative", "flex", "cursor-default", "select-none", "items-center", "px-3", "mx-2", "first:mt-2", "last:mb-2", "font-semibold", "truncate", i),
    "data-testid": o,
    ...s
   })
  }),
  v = (0, a.forwardRef)((e, a) => {
   let {
    className: i,
    asChild: l,
    "data-testid": o = "menu-list-separator",
    ...s
   } = e, d = l ? r.M : "div";
   return (0, t.jsx)(d, {
    ref: a,
    className: (0, n.P)("h-px", "mt-2", "mb-2", "bg-border-subtle", i),
    "data-testid": o,
    ...s
   })
  }),
  m = (0, a.forwardRef)((e, a) => {
   let {
    className: i,
    asChild: l,
    "data-testid": o = "menu-list-icon-indicator",
    ...s
   } = e, d = l ? r.M : "div";
   return (0, t.jsx)(d, {
    ref: a,
    className: (0, n.P)("invisible", "data-[state=checked]:visible", "[[data-state=checked]_&]:visible", "text-default", i),
    "data-testid": o,
    ...s
   })
  }),
  x = (0, a.forwardRef)((e, a) => {
   let {
    asChild: n,
    "data-testid": i = "menu-list-checkbox-indicator",
    ...l
   } = e, s = n ? r.M : "div";
   return (0, t.jsx)(s, {
    ref: a,
    "data-testid": i,
    ...l,
    children: (0, t.jsx)(o.j, {
     className: "pointer-events-none",
     children: (0, t.jsx)("span", {})
    })
   })
  }),
  g = (0, a.forwardRef)((e, a) => {
   let {
    asChild: n,
    "data-testid": i = "menu-list-radio-indicator",
    ...l
   } = e, o = n ? r.M : "div";
   return (0, t.jsx)(o, {
    ref: a,
    "data-testid": i,
    ...l,
    children: (0, t.jsx)(d.l, {
     className: "pointer-events-none"
    })
   })
  });
 e.s(["D", 0, c, "P", 0, x, "g", 0, m, "E", 0, p, "m", 0, h, "w", 0, g, "y", 0, v])
}, 550098, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524),
  a = e.i(119836),
  n = e.i(353589),
  i = e.i(742598),
  l = e.i(179086),
  o = e.i(484278),
  s = e.i(428118),
  d = e.i(80441),
  c = e.i(760593),
  u = e.i(275514),
  f = e.i(669439),
  p = "Radio",
  [h, v] = (0, i.c)(p),
  [m, x] = h(p),
  g = r.forwardRef((e, i) => {
   let {
    __scopeRadio: o,
    name: s,
    checked: d = !1,
    required: c,
    disabled: u,
    value: f = "on",
    onCheck: p,
    form: h,
    ...v
   } = e, [x, g] = r.useState(null), b = (0, n.j)(i, e => g(e)), w = r.useRef(!1), k = !x || h || !!x.closest("form");
   return (0, t.jsxs)(m, {
    scope: o,
    checked: d,
    disabled: u,
    children: [(0, t.jsx)(l.V.button, {
     type: "button",
     role: "radio",
     "aria-checked": d,
     "data-state": y(d),
     "data-disabled": u ? "" : void 0,
     disabled: u,
     value: f,
     ...v,
     ref: b,
     onClick: (0, a.f)(e.onClick, e => {
      d || p?.(), k && (w.current = e.isPropagationStopped(), w.current || e.stopPropagation())
     })
    }), k && (0, t.jsx)(j, {
     control: x,
     bubbles: !w.current,
     name: s,
     value: f,
     checked: d,
     required: c,
     disabled: u,
     form: h,
     style: {
      transform: "translateX(-100%)"
     }
    })]
   })
  });
 g.displayName = p;
 var b = "RadioIndicator",
  w = r.forwardRef((e, r) => {
   let {
    __scopeRadio: a,
    forceMount: n,
    ...i
   } = e, o = x(b, a);
   return (0, t.jsx)(f.f, {
    present: n || o.checked,
    children: (0, t.jsx)(l.V.span, {
     "data-state": y(o.checked),
     "data-disabled": o.disabled ? "" : void 0,
     ...i,
     ref: r
    })
   })
  });
 w.displayName = b;
 var j = r.forwardRef(({
  __scopeRadio: e,
  control: a,
  checked: i,
  bubbles: o = !0,
  ...s
 }, d) => {
  let f = r.useRef(null),
   p = (0, n.j)(f, d),
   h = (0, u.f)(i),
   v = (0, c.f)(a);
  return r.useEffect(() => {
   let e = f.current;
   if (!e) return;
   let t = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "checked").set;
   if (h !== i && t) {
    let r = new Event("click", {
     bubbles: o
    });
    t.call(e, i), e.dispatchEvent(r)
   }
  }, [h, i, o]), (0, t.jsx)(l.V.input, {
   type: "radio",
   "aria-hidden": !0,
   defaultChecked: i,
   ...s,
   tabIndex: -1,
   ref: p,
   style: {
    ...s.style,
    ...v,
    position: "absolute",
    pointerEvents: "none",
    opacity: 0,
    margin: 0
   }
  })
 });

 function y(e) {
  return e ? "checked" : "unchecked"
 }
 j.displayName = "RadioBubbleInput";
 var k = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"],
  C = "RadioGroup",
  [R, S] = (0, i.c)(C, [o.B, v]),
  N = (0, o.B)(),
  E = v(),
  [P, I] = R(C),
  T = r.forwardRef((e, r) => {
   let {
    __scopeRadioGroup: a,
    name: n,
    defaultValue: i,
    value: c,
    required: u = !1,
    disabled: f = !1,
    orientation: p,
    dir: h,
    loop: v = !0,
    onValueChange: m,
    ...x
   } = e, g = N(a), b = (0, d.f)(h), [w, j] = (0, s.f)({
    prop: c,
    defaultProp: i ?? null,
    onChange: m,
    caller: C
   });
   return (0, t.jsx)(P, {
    scope: a,
    name: n,
    required: u,
    disabled: f,
    value: w,
    onValueChange: j,
    children: (0, t.jsx)(o.F, {
     asChild: !0,
     ...g,
     orientation: p,
     dir: b,
     loop: v,
     children: (0, t.jsx)(l.V.div, {
      role: "radiogroup",
      "aria-required": u,
      "aria-orientation": p,
      "data-disabled": f ? "" : void 0,
      dir: b,
      ...x,
      ref: r
     })
    })
   })
  });
 T.displayName = C;
 var D = "RadioGroupItem",
  M = r.forwardRef((e, i) => {
   let {
    __scopeRadioGroup: l,
    disabled: s,
    ...d
   } = e, c = I(D, l), u = c.disabled || s, f = N(l), p = E(l), h = r.useRef(null), v = (0, n.j)(i, h), m = c.value === d.value, x = r.useRef(!1);
   return r.useEffect(() => {
    let e = e => {
      k.includes(e.key) && (x.current = !0)
     },
     t = () => x.current = !1;
    return document.addEventListener("keydown", e), document.addEventListener("keyup", t), () => {
     document.removeEventListener("keydown", e), document.removeEventListener("keyup", t)
    }
   }, []), (0, t.jsx)(o.M, {
    asChild: !0,
    ...f,
    focusable: !u,
    active: m,
    children: (0, t.jsx)(g, {
     disabled: u,
     required: c.required,
     checked: m,
     ...p,
     ...d,
     name: c.name,
     ref: v,
     onCheck: () => c.onValueChange(d.value),
     onKeyDown: (0, a.f)(e => {
      "Enter" === e.key && e.preventDefault()
     }),
     onFocus: (0, a.f)(d.onFocus, () => {
      x.current && h.current?.click()
     })
    })
   })
  });
 M.displayName = D;
 var L = r.forwardRef((e, r) => {
  let {
   __scopeRadioGroup: a,
   ...n
  } = e, i = E(a);
  return (0, t.jsx)(w, {
   ...i,
   ...n,
   ref: r
  })
 });
 L.displayName = "RadioGroupIndicator";
 var V = e.i(453484),
  F = e.i(353660),
  A = e.i(684373);
 let B = (0, r.forwardRef)((e, r) => {
   let {
    className: a,
    "data-testid": n = "radio-group",
    ...i
   } = e;
   return (0, t.jsx)(T, {
    "data-testid": n,
    className: (0, V.P)("flex", "gap-1", "flex-col", a),
    ...i,
    ref: r
   })
  }),
  _ = (0, t.jsxs)("svg", {
   width: "16",
   height: "16",
   viewBox: "0 0 16 16",
   xmlns: "http://www.w3.org/2000/svg",
   strokeWidth: "1.5",
   strokeLinecap: "round",
   strokeLinejoin: "round",
   fill: "currentColor",
   children: [(0, t.jsx)("title", {
    children: "Radio Indicator"
   }), (0, t.jsx)("circle", {
    className: (0, V.P)("invisible", "group-data-[state=checked]/radio:visible"),
    cx: "8",
    cy: "8",
    r: "4"
   })]
  }),
  K = (0, V.s)(A.f, (0, V.F)({
   base: ["group/radio", "inline-block", "m-1", "h-4", "w-4", "rounded-full", "shrink-0", "ring-1.5", "ring-inset", "ring-content-default", "data-[state=checked]:ring-surface-state-selected", "data-[state=checked]:hover:ring-surface-state-selected-hover", "bg-default", "text-surface-state-selected", "hover:text-surface-state-selected-hover", "hover:bg-default-hover", "disabled:!ring-content-state-disabled", "disabled:!text-state-disabled", "data-[disabled]:!ring-content-state-disabled", "data-[disabled]:!text-state-disabled"]
  })),
  H = (0, V.F)({
   base: ["flex", "items-center", "justify-center"]
  }),
  O = (0, r.forwardRef)((e, r) => {
   let {
    className: a,
    children: n,
    indicatorProps: i = {},
    dataTestId: l = "radio-group-control",
    onFocus: o,
    onBlur: s,
    ...d
   } = e, {
    className: c,
    ...u
   } = i;
   return (0, t.jsx)(M, {
    ref: r,
    "data-testid": l,
    className: K({
     className: a
    }),
    ...(0, F.f)({
     onFocus: o,
     onBlur: s
    }),
    ...d,
    children: (0, t.jsx)(L, {
     className: H({
      className: c
     }),
     "data-testid": `${l}-indicator`,
     ...u,
     children: _
    })
   })
  }),
  $ = (0, V.s)(K, (0, V.F)({
   base: ["group-data-[state=checked]/radio:ring-surface-state-selected", "group-data-[state=checked]/radio:group-hover/radio:ring-surface-state-selected-hover", "group-hover/radio:text-surface-state-selected-hover", "group-hover/radio:bg-default-hover", "group-disabled/radio:!ring-content-state-disabled", "group-disabled/radio:!text-state-disabled", "group-data-[disabled]/radio:!ring-content-state-disabled", "group-data-[disabled]/radio:!text-state-disabled"]
  })),
  z = (0, r.forwardRef)((e, r) => {
   let {
    className: a,
    indicatorProps: n = {},
    ...i
   } = e, {
    className: l,
    ...o
   } = n;
   return (0, t.jsx)("span", {
    ref: r,
    className: $({
     className: a
    }),
    ...i,
    children: (0, t.jsx)("span", {
     className: H({
      className: l
     }),
     ...o,
     children: _
    })
   })
  });
 e.s(["x", 0, B, "l", 0, z, "a", 0, O], 550098)
}, 834315, 196779, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(186209),
  a = e.i(34555),
  n = e.i(341331),
  i = e.i(51524),
  l = e.i(243438),
  o = e.i(667314),
  s = e.i(146524),
  d = e.i(555767),
  c = e.i(962482);
 let u = o.F,
  f = o.d,
  p = o.A,
  h = e => (0, t.jsx)(o.z, {
   ...(0, c.M)(),
   ...e
  }),
  v = (0, s.forwardRef)((e, r) => {
   let {
    asChild: n,
    children: i,
    className: l,
    sideOffset: s = 8,
    "data-testid": c = "select-content",
    ...u
   } = e;
   return (0, t.jsx)(o.c, {
    ref: r,
    asChild: !0,
    sideOffset: s,
    className: (0, a.P)("relative", "min-w-[min(var(--radix-popper-available-width),var(--radix-popper-anchor-width))]", "max-w-[var(--radix-popper-available-width)]", "max-h-[var(--radix-popper-available-height)]", "z-[2000]", l),
    "data-testid": c,
    ...u,
    children: (0, t.jsx)(d.D, {
     asChild: n,
     elevated: !0,
     children: i
    })
   })
  }),
  m = o.n;
 o.x;
 let x = (0, s.forwardRef)((e, r) => {
   let {
    className: a,
    appendStart: n,
    appendEnd: l = (0, t.jsx)(o.j, {
     asChild: !0,
     children: (0, t.jsx)(d.g, {
      children: (0, t.jsx)(i.f, {})
     })
    }),
    asChild: s,
    children: c,
    "data-testid": u = "select-item",
    ...f
   } = e;
   return (0, t.jsx)(o.M, {
    ref: r,
    asChild: !0,
    "data-testid": u,
    ...f,
    children: (0, t.jsx)(d.E, {
     asChild: s,
     appendStart: n,
     appendEnd: l,
     children: (0, t.jsx)(o.s, {
      children: c
     })
    })
   })
  }),
  g = (0, s.forwardRef)((e, r) => {
   let {
    className: n,
    "data-testid": i = "select-scroll-up",
    ...s
   } = e;
   return (0, t.jsx)(o.Z, {
    ref: r,
    className: (0, a.P)("flex", "justify-center", "absolute", "bg-default", "top-0", "left-0", "right-0", "z-[2]", n),
    "data-testid": i,
    ...s,
    children: (0, t.jsx)(l.f, {})
   })
  }),
  b = (0, s.forwardRef)((e, n) => {
   let {
    className: i,
    "data-testid": l = "select-scroll-down",
    ...s
   } = e;
   return (0, t.jsx)(o.t, {
    ref: n,
    className: (0, a.P)("flex", "justify-center", "absolute", "bg-default", "bottom-0", "left-0", "right-0", "z-[2]", i),
    "data-testid": l,
    ...s,
    children: (0, t.jsx)(r.f, {})
   })
  });
 e.s(["r", 0, v, "T", 0, x, "y", 0, h, "w", 0, u, "A", 0, b, "z", 0, g, "P", 0, f, "U", 0, p, "K", 0, m], 196779);
 var w = e.i(265655),
  j = e.i(285485);

 function y({
  itemVal: e,
  label: r,
  description: n,
  testId: i,
  disabled: l = !1,
  icon: o
 }) {
  return (0, t.jsxs)("div", {
   className: "flex items-center gap-2 w-full py-2",
   children: [o && (0, t.jsx)("span", {
    className: "flex-shrink-0",
    children: o
   }), (0, t.jsxs)("div", {
    className: "flex flex-col justify-center items-start w-full",
    children: [(0, t.jsx)("p", {
     "data-testid": `${i}-item-label-${e}`,
     className: "text-sm font-semibold overflow-hidden text-ellipsis w-full truncate",
     children: r
    }), (0, t.jsx)("p", {
     "data-testid": `${i}-item-label-${e}-description`,
     className: (0, a.P)("text-xs font-regular overflow-hidden text-ellipsis", l ? "text-state-disabled" : "text-subtle"),
     children: n
    })]
   })]
  })
 }
 e.s(["f", 0, function({
  options: e,
  value: a,
  onChange: i,
  onOpenChange: l,
  size: o,
  shape: s,
  variant: d,
  version: c,
  disabled: k = !1,
  placeholder: C,
  iconStart: R,
  multiline: S,
  showChevronEnd: N = !0,
  className: E,
  contentProps: P,
  "data-testid": I = "select",
  ...T
 }) {
  return (0, j.f)(a, e), (0, t.jsxs)(u, {
   onValueChange: i,
   onOpenChange: l,
   value: (0, w.f)(a),
   "data-testid": I,
   disabled: k,
   children: [(0, t.jsx)(f, {
    asChild: !0,
    children: (0, t.jsx)(n.f, {
     iconEnd: N && (0, t.jsx)(r.f, {}),
     iconStart: R,
     size: o,
     shape: s,
     disabled: k,
     variant: d,
     version: c,
     className: E,
     "aria-label": "selectButtonTrigger",
     "data-testid": `${I}-trigger`,
     ...T,
     children: (0, t.jsx)(p, {
      placeholder: C,
      children: (0, t.jsx)("span", {
       className: "truncate",
       "data-testid": `${I}-value`,
       children: e.find(e => (0, w.f)(e.value) === (0, w.f)(a))?.label ?? C
      })
     })
    })
   }), (0, t.jsx)(h, {
    children: (0, t.jsxs)(v, {
     position: "popper",
     ...P,
     children: [(0, t.jsx)(g, {}), (0, t.jsx)(m, {
      children: e.map(({
       value: e,
       label: r,
       description: a,
       icon: n,
       disabled: i
      }) => S ? (0, t.jsx)(x, {
       value: (0, w.f)(e),
       disabled: i,
       children: (0, t.jsx)(y, {
        itemVal: e,
        label: r,
        description: a ?? "",
        icon: n,
        testId: I,
        disabled: i
       })
      }, e) : (0, t.jsx)(x, {
       "data-testid": `${I}-item-${e}`,
       value: (0, w.f)(e),
       disabled: i,
       children: (0, t.jsxs)("div", {
        className: "flex items-center gap-2",
        children: [n && (0, t.jsx)("span", {
         className: "flex-shrink-0",
         children: n
        }), r]
       })
      }, e))
     }), (0, t.jsx)(b, {
      "data-testid": `${I}-scroll-down`
     })]
    })
   })]
  })
 }], 834315)
}, 51524, e => {
 "use strict";
 var t = e.i(33848);
 e.s(["f", () => t.f])
}]);

//# sourceMappingURL=0dpk-9osoxezw.js.map