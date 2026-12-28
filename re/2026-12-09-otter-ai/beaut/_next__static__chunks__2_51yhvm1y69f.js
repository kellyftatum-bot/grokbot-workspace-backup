(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 595430, e => {
 "use strict";
 var t = e.i(660449),
  n = e.i(146524),
  r = e.i(413712),
  o = e.i(888009),
  l = e.i(120102),
  i = e.i(87107);
 e.i(971179), e.i(970952), e.i(304916);
 let u = {
   ...n
  },
  a = (u.useId, n.createContext(null));

 function s(e) {
  return "data-floating-ui-" + e
 }
 let c = 0;

 function f(e, t) {
  void 0 === t && (t = {});
  let {
   preventScroll: n = !1,
   cancelPrevious: r = !0,
   sync: o = !1
  } = t;
  r && cancelAnimationFrame(c);
  let l = () => null == e ? void 0 : e.focus({
   preventScroll: n
  });
  o ? l() : c = requestAnimationFrame(l)
 }
 let d = {
  inert: new WeakMap,
  "aria-hidden": new WeakMap,
  none: new WeakMap
 };

 function m(e) {
  return "inert" === e ? d.inert : "aria-hidden" === e ? d["aria-hidden"] : d.none
 }
 let v = new WeakSet,
  p = {},
  g = 0;

 function h(e, t, n) {
  var r, o, i;
  let u, a, s, c, f, h, b;
  void 0 === t && (t = !1), void 0 === n && (n = !1);
  let y = ((null == (r = e[0]) ? void 0 : r.ownerDocument) || document).body;
  return o = e.concat(Array.from(y.querySelectorAll('[aria-live],[role="status"],output'))), i = t, u = "data-floating-ui-inert", a = n ? "inert" : i ? "aria-hidden" : null, s = o.map(e => {
    if (y.contains(e)) return e;
    let t = function e(t) {
     return t ? (0, l.R)(t) ? t.host : e(t.parentNode) : null
    }(e);
    return y.contains(t) ? t : null
   }).filter(e => null != e), c = new Set, f = new Set(s), h = [], p[u] || (p[u] = new WeakMap), b = p[u], s.forEach(function e(t) {
    !(!t || c.has(t)) && (c.add(t), t.parentNode && e(t.parentNode))
   }),
   function e(t) {
    !t || f.has(t) || [].forEach.call(t.children, t => {
     if ("script" !== (0, l.A)(t))
      if (c.has(t)) e(t);
      else {
       let e = a ? t.getAttribute(a) : null,
        n = null !== e && "false" !== e,
        r = m(a),
        o = (r.get(t) || 0) + 1,
        l = (b.get(t) || 0) + 1;
       r.set(t, o), b.set(t, l), h.push(t), 1 === o && n && v.add(t), 1 === l && t.setAttribute(u, ""), !n && a && t.setAttribute(a, "inert" === a ? "" : "true")
      }
    })
   }(y), c.clear(), g++, () => {
    h.forEach(e => {
     let t = m(a),
      n = (t.get(e) || 0) - 1,
      r = (b.get(e) || 0) - 1;
     t.set(e, n), b.set(e, r), n || (!v.has(e) && a && e.removeAttribute(a), v.delete(e)), r || e.removeAttribute(u)
    }), --g || (d.inert = new WeakMap, d["aria-hidden"] = new WeakMap, d.none = new WeakMap, v = new WeakSet, p = {})
   }
 }
 let b = {
   border: 0,
   clip: "rect(0 0 0 0)",
   height: "1px",
   margin: "-1px",
   overflow: "hidden",
   padding: 0,
   position: "fixed",
   whiteSpace: "nowrap",
   width: "1px",
   top: 0,
   left: 0
  },
  y = n.forwardRef(function(e, t) {
   let [l, i] = n.useState();
   (0, r.D)(() => {
    (0, r.U)() && i("button")
   }, []);
   let u = {
    ref: t,
    tabIndex: 0,
    role: l,
    "aria-hidden": !l || void 0,
    [s("focus-guard")]: "",
    style: b
   };
   return (0, o.jsx)("span", {
    ...e,
    ...u
   })
  }),
  w = n.createContext(null);

 function E(e) {
  return n.useMemo(() => t => {
   e.forEach(e => {
    e && (e.current = t)
   })
  }, e)
 }
 let R = [];

 function C() {
  R = R.filter(e => {
   var t;
   return null == (t = e.deref()) ? void 0 : t.isConnected
  })
 }

 function x() {
  C();
  let e = R[R.length - 1];
  return null == e ? void 0 : e.deref()
 }

 function k(e, t) {
  var n;
  if (!t.current.includes("floating") && !(null != (n = e.getAttribute("role")) && n.includes("dialog"))) return;
  let o = (0, r.C)(),
   l = (0, i.J)(e, o).filter(e => {
    let t = e.getAttribute("data-tabindex") || "";
    return (0, i.m)(e, o) || e.hasAttribute("data-tabindex") && !t.startsWith("-")
   }),
   u = e.getAttribute("tabindex");
  t.current.includes("floating") || 0 === l.length ? "0" !== u && e.setAttribute("tabindex", "0") : ("-1" !== u || e.hasAttribute("data-tabindex") && "-1" !== e.getAttribute("data-tabindex")) && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"))
 }
 let I = n.forwardRef(function(e, t) {
  return (0, o.jsx)("button", {
   ...e,
   type: "button",
   ref: t,
   tabIndex: -1,
   style: b
  })
 });

 function M(e) {
  let {
   context: t,
   children: u,
   disabled: c = !1,
   order: d = ["content"],
   guards: m = !0,
   initialFocus: v = 0,
   returnFocus: p = !0,
   restoreFocus: g = !1,
   modal: M = !0,
   visuallyHiddenDismiss: S = !1,
   closeOnFocusOut: T = !0,
   outsideElementsInert: A = !1,
   getInsideElements: O = () => []
  } = e, {
   open: L,
   onOpenChange: D,
   events: P,
   dataRef: N,
   elements: {
    domReference: F,
    floating: H
   }
  } = t, W = (0, r.h)(() => {
   var e;
   return null == (e = N.current.floatingContext) ? void 0 : e.nodeId
  }), V = (0, r.h)(O), j = "number" == typeof v && v < 0, z = (0, r.a)(F) && j, _ = "u" > typeof HTMLElement && "inert" in HTMLElement.prototype, $ = !_ || m, K = !$ || _ && A, B = (0, r.m)(d), U = (0, r.m)(v), q = (0, r.m)(p), Y = n.useContext(a), X = n.useContext(w), G = n.useRef(null), Z = n.useRef(null), J = n.useRef(!1), Q = n.useRef(!1), ee = n.useRef(-1), et = n.useRef(-1), en = null != X, er = (0, r.G)(H), eo = (0, r.h)(function(e) {
   return void 0 === e && (e = er), e ? (0, i.T)(e, (0, r.C)()) : []
  }), el = (0, r.h)(e => {
   let t = eo(e);
   return B.current.map(e => F && "reference" === e ? F : er && "floating" === e ? er : t).filter(Boolean).flat()
  });
  n.useEffect(() => {
   if (c || !M) return;

   function e(e) {
    if ("Tab" === e.key) {
     (0, r.I)(er, (0, r.T)((0, r.O)(er))) && 0 === eo().length && !z && (0, r.g)(e);
     let t = el(),
      n = (0, r.Z)(e);
     "reference" === B.current[0] && n === F && ((0, r.g)(e), e.shiftKey ? f(t[t.length - 1]) : f(t[1])), "floating" === B.current[1] && n === er && e.shiftKey && ((0, r.g)(e), f(t[0]))
    }
   }
   let t = (0, r.O)(er);
   return t.addEventListener("keydown", e), () => {
    t.removeEventListener("keydown", e)
   }
  }, [c, F, er, M, B, z, eo, el]), n.useEffect(() => {
   if (!c && H) return H.addEventListener("focusin", e), () => {
    H.removeEventListener("focusin", e)
   };

   function e(e) {
    let t = (0, r.Z)(e),
     n = eo().indexOf(t); - 1 !== n && (ee.current = n)
   }
  }, [c, H, eo]), n.useEffect(() => {
   if (c || !T) return;

   function e() {
    Q.current = !0, setTimeout(() => {
     Q.current = !1
    })
   }

   function t(e) {
    let t = e.relatedTarget,
     n = e.currentTarget,
     o = (0, r.Z)(e);
    queueMicrotask(() => {
     let i = W(),
      u = !((0, r.I)(F, t) || (0, r.I)(H, t) || (0, r.I)(t, H) || (0, r.I)(null == X ? void 0 : X.portalNode, t) || null != t && t.hasAttribute(s("focus-guard")) || Y && ((0, r.R)(Y.nodesRef.current, i).find(e => {
       var n, o;
       return (0, r.I)(null == (n = e.context) ? void 0 : n.elements.floating, t) || (0, r.I)(null == (o = e.context) ? void 0 : o.elements.domReference, t)
      }) || (0, r.V)(Y.nodesRef.current, i).find(e => {
       var n, o, l;
       return [null == (n = e.context) ? void 0 : n.elements.floating, (0, r.G)(null == (o = e.context) ? void 0 : o.elements.floating)].includes(t) || (null == (l = e.context) ? void 0 : l.elements.domReference) === t
      })));
     if (n === F && er && k(er, B), g && n !== F && !(null != o && o.isConnected) && (0, r.T)((0, r.O)(er)) === (0, r.O)(er).body) {
      (0, l.E)(er) && er.focus();
      let e = ee.current,
       t = eo(),
       n = t[e] || t[t.length - 1] || er;
      (0, l.E)(n) && n.focus()
     }
     if (N.current.insideReactTree) {
      N.current.insideReactTree = !1;
      return
     }(z || !M) && t && u && !Q.current && t !== x() && (J.current = !0, D(!1, e, "focus-out"))
    })
   }
   let n = !!(!Y && X);

   function o() {
    -1 !== et.current && (clearTimeout(et.current), et.current = -1), N.current.insideReactTree = !0, et.current = window.setTimeout(() => {
     N.current.insideReactTree = !1
    })
   }
   if (H && (0, l.E)(F)) return F.addEventListener("focusout", t), F.addEventListener("pointerdown", e), H.addEventListener("focusout", t), n && H.addEventListener("focusout", o, !0), () => {
    F.removeEventListener("focusout", t), F.removeEventListener("pointerdown", e), H.removeEventListener("focusout", t), n && H.removeEventListener("focusout", o, !0)
   }
  }, [c, F, H, er, M, Y, X, D, T, g, eo, z, W, B, N]);
  let ei = n.useRef(null),
   eu = n.useRef(null),
   ea = E([ei, null == X ? void 0 : X.beforeInsideRef]),
   es = E([eu, null == X ? void 0 : X.afterInsideRef]);

  function ec(e) {
   return !c && S && M ? (0, o.jsx)(I, {
    ref: "start" === e ? G : Z,
    onClick: e => D(!1, e.nativeEvent),
    children: "string" == typeof S ? S : "Dismiss"
   }) : null
  }
  n.useEffect(() => {
   var e, t;
   if (c || !H) return;
   let n = Array.from((null == X || null == (e = X.portalNode) ? void 0 : e.querySelectorAll("[" + s("portal") + "]")) || []),
    o = [H, null == (t = (Y ? (0, r.V)(Y.nodesRef.current, W()) : []).find(e => {
     var t;
     return (0, r.a)((null == (t = e.context) ? void 0 : t.elements.domReference) || null)
    })) || null == (t = t.context) ? void 0 : t.elements.domReference, ...n, ...V(), G.current, Z.current, ei.current, eu.current, null == X ? void 0 : X.beforeOutsideRef.current, null == X ? void 0 : X.afterOutsideRef.current, B.current.includes("reference") || z ? F : null].filter(e => null != e),
    l = M || z ? h(o, !K, K) : h(o);
   return () => {
    l()
   }
  }, [c, F, H, M, B, X, z, $, K, Y, W, V]), (0, r.D)(() => {
   if (c || !(0, l.E)(er)) return;
   let e = (0, r.O)(er),
    t = (0, r.T)(e);
   queueMicrotask(() => {
    let e = el(er),
     n = U.current,
     o = ("number" == typeof n ? e[n] : n.current) || er,
     l = (0, r.I)(er, t);
    j || l || !L || f(o, {
     preventScroll: o === er
    })
   })
  }, [c, L, er, j, el, U]), (0, r.D)(() => {
   var e;
   if (c || !er) return;
   let t = (0, r.O)(er);

   function n(e) {
    let {
     reason: t,
     event: n,
     nested: o
    } = e;
    if (["hover", "safe-polygon"].includes(t) && "mouseleave" === n.type && (J.current = !0), "outside-press" === t)
     if (o) J.current = !1;
     else if ((0, r.E)(n) || (0, r.$)(n)) J.current = !1;
    else {
     let e = !1;
     document.createElement("div").focus({
      get preventScroll() {
       return e = !0, !1
      }
     }), e ? J.current = !1 : J.current = !0
    }
   }
   e = (0, r.T)(t), C(), e && "body" !== (0, l.A)(e) && (R.push(new WeakRef(e)), R.length > 20 && (R = R.slice(-20))), P.on("openchange", n);
   let o = t.createElement("span");
   return o.setAttribute("tabindex", "-1"), o.setAttribute("aria-hidden", "true"), Object.assign(o.style, b), en && F && F.insertAdjacentElement("afterend", o), () => {
    P.off("openchange", n);
    let e = (0, r.T)(t),
     u = (0, r.I)(H, e) || Y && (0, r.R)(Y.nodesRef.current, W(), !1).some(t => {
      var n;
      return (0, r.I)(null == (n = t.context) ? void 0 : n.elements.floating, e)
     }),
     a = function() {
      if ("boolean" == typeof q.current) {
       let e = F || x();
       return e && e.isConnected ? e : o
      }
      return q.current.current || o
     }();
    queueMicrotask(() => {
     let n, s = (n = (0, r.C)(), (0, i.m)(a, n) ? a : (0, i.T)(a, n)[0] || a);
     q.current && !J.current && (0, l.E)(s) && (s === e || e === t.body || u) && s.focus({
      preventScroll: !0
     }), o.remove()
    })
   }
  }, [c, H, er, q, N, P, Y, en, F, W]), n.useEffect(() => (queueMicrotask(() => {
   J.current = !1
  }), () => {
   queueMicrotask(C)
  }), [c]), (0, r.D)(() => {
   if (!c && X) return X.setFocusManagerState({
    modal: M,
    closeOnFocusOut: T,
    open: L,
    onOpenChange: D,
    domReference: F
   }), () => {
    X.setFocusManagerState(null)
   }
  }, [c, X, M, L, D, T, F]), (0, r.D)(() => {
   c || er && k(er, B)
  }, [c, er, B]);
  let ef = !c && $ && (!M || !z) && (en || M);
  return (0, o.jsxs)(o.Fragment, {
   children: [ef && (0, o.jsx)(y, {
    "data-type": "inside",
    ref: ea,
    onFocus: e => {
     if (M) {
      let e = el();
      f("reference" === d[0] ? e[0] : e[e.length - 1])
     } else if (null != X && X.preserveTabOrder && X.portalNode)
      if (J.current = !1, (0, r.A)(e, X.portalNode)) {
       let e = (0, r.Q)(F);
       null == e || e.focus()
      } else {
       var t;
       null == (t = X.beforeOutsideRef.current) || t.focus()
      }
    }
   }), !z && ec("start"), u, ec("end"), ef && (0, o.jsx)(y, {
    "data-type": "inside",
    ref: es,
    onFocus: e => {
     if (M) f(el()[0]);
     else if (null != X && X.preserveTabOrder && X.portalNode)
      if (T && (J.current = !0), (0, r.A)(e, X.portalNode)) {
       let e = (0, r.B)(F);
       null == e || e.focus()
      } else {
       var t;
       null == (t = X.afterOutsideRef.current) || t.focus()
      }
    }
   })]
  })
 }
 var S = "MentionRoot",
  [T, A] = (0, t.createContext)(S),
  O = n.forwardRef((e, r) => {
   let {
    children: o,
    open: l,
    defaultOpen: i = !1,
    onOpenChange: u,
    inputValue: a,
    onInputValueChange: s,
    value: c,
    defaultValue: f,
    onValueChange: d,
    onFilter: m,
    trigger: v = "@",
    dir: p,
    disabled: g = !1,
    exactMatch: h = !1,
    loop: b = !1,
    modal: y = !1,
    readonly: w = !1,
    required: E = !1,
    name: R,
    ...C
   } = e, x = n.useRef(null), k = n.useRef(null), I = (0, t.useId)(), M = (0, t.useId)(), S = (0, t.useId)(), {
    collectionRef: A,
    itemMap: O,
    getItems: L,
    onItemRegister: D
   } = (0, t.useCollection)(), {
    isFormControl: P,
    onTriggerChange: N
   } = (0, t.useFormControl)(), F = (0, t.composeRefs)(r, A, e => N(e)), H = (0, t.useDirection)(p), [W = !1, V] = (0, t.useControllableState)({
    prop: l,
    defaultProp: i,
    onChange: u
   }), [j = [], z] = (0, t.useControllableState)({
    prop: c,
    defaultProp: f,
    onChange: d
   }), [_ = "", $] = (0, t.useControllableState)({
    prop: a,
    defaultProp: "",
    onChange: s
   }), [K, B] = n.useState(v);
   K !== v && B(v);
   let [U, q] = n.useState(null), [Y, X] = n.useState(null), [G, Z] = n.useState([]), [J, Q] = n.useState(!1), {
    filterStore: ee,
    onItemsFilter: et,
    getIsItemVisible: en
   } = (0, t.useFilterStore)({
    itemMap: O,
    onFilter: m,
    exactMatch: h,
    onCallback: e => {
     0 === e && (V(!1), X(null), q(null))
    }
   }), er = n.useCallback(e => !!m || en(e), [m, en]), eo = n.useCallback(() => L().filter(e => !e.disabled), [L]), el = n.useCallback(e => {
    e && ee.search && 0 === ee.itemCount || (V(e), e ? requestAnimationFrame(() => {
     X(eo()[0] ?? null)
    }) : (X(null), q(null)))
   }, [V, eo, ee]), {
    onHighlightMove: ei
   } = (0, t.useListHighlighting)({
    highlightedItem: Y,
    onHighlightedItemChange: X,
    getItems: n.useCallback(() => L().filter(e => !e.disabled && er(e.value)), [L, er]),
    getIsItemSelected: e => j.includes(e.value),
    loop: b
   }), eu = n.useCallback((e, t) => {
    let n = k.current;
    if (!n) return;
    let r = eo().find(t => t.value === e)?.label ?? e,
     o = `${K}${r}`,
     l = n.value.slice(0, t),
     i = n.value.slice(n.selectionStart ?? t),
     u = `${l}${o} ${i}`,
     a = {
      value: e,
      start: t,
      end: t + o.length
     };
    Z(e => [...e, a]), n.value = u, $(u), z(t => [...t ?? [], e]);
    let s = t + o.length + 1;
    n.setSelectionRange(s, s), V(!1), X(null), ee.search = ""
   }, [K, $, z, V, eo, ee]), ea = n.useCallback(e => {
    Z(t => {
     let n = [...e].sort((e, t) => e.start - t.start);
     return t.filter(e => !n.some(t => t.value === e.value)).map(e => {
      let t = n.filter(t => t.start < e.start).reduce((e, t) => e + (t.end - t.start + 1), 0);
      return {
       ...e,
       start: e.start - t,
       end: e.end - t
      }
     })
    })
   }, []);
   return n.createElement(T, {
    open: W,
    onOpenChange: el,
    inputValue: _,
    onInputValueChange: $,
    value: j,
    onValueChange: z,
    virtualAnchor: U,
    onVirtualAnchorChange: q,
    trigger: K,
    onTriggerChange: B,
    getEnabledItems: eo,
    onItemRegister: D,
    filterStore: ee,
    onFilter: m,
    onItemsFilter: et,
    getIsItemVisible: er,
    highlightedItem: Y,
    onHighlightedItemChange: X,
    onHighlightMove: ei,
    mentions: G,
    onMentionsChange: Z,
    onMentionAdd: eu,
    onMentionsRemove: ea,
    isPasting: J,
    onIsPastingChange: Q,
    dir: H,
    disabled: g,
    exactMatch: h,
    loop: b,
    modal: y,
    readonly: w,
    inputRef: k,
    listRef: x,
    inputId: I,
    labelId: M,
    listId: S
   }, n.createElement(t.Primitive.div, {
    ref: F,
    ...C
   }, o, P && R && n.createElement(t.VisuallyHiddenInput, {
    type: "hidden",
    control: A.current,
    name: R,
    value: j,
    disabled: g,
    readOnly: w,
    required: E
   })))
  });
 O.displayName = S;
 var L = "MentionContent",
  [D, P] = (0, t.createContext)(L),
  N = n.forwardRef((e, r) => {
   let {
    side: o = "bottom",
    sideOffset: l = 4,
    align: i = "start",
    alignOffset: u = 0,
    arrowPadding: a = 0,
    collisionBoundary: s,
    collisionPadding: c,
    sticky: f = "partial",
    strategy: d = "absolute",
    avoidCollisions: m = !0,
    fitViewport: v = !1,
    forceMount: p = !1,
    hideWhenDetached: g = !1,
    trackAnchor: h = !0,
    onEscapeKeyDown: b,
    onPointerDownOutside: y,
    style: w,
    ...E
   } = e, R = A(L), C = n.useMemo(() => "rtl" !== R.dir ? i : "start" === i ? "end" : "end" === i ? "start" : i, [i, R.dir]), x = (0, t.useAnchorPositioner)({
    open: R.open,
    onOpenChange: R.onOpenChange,
    anchorRef: R.virtualAnchor,
    side: o,
    sideOffset: l,
    align: C,
    alignOffset: u,
    arrowPadding: a,
    collisionBoundary: s,
    collisionPadding: c,
    sticky: f,
    strategy: d,
    avoidCollisions: m,
    disableArrow: !0,
    fitViewport: v,
    hideWhenDetached: g,
    trackAnchor: h
   }), k = (0, t.useComposedRefs)(r, e => x.refs.setFloating(e)), I = n.useMemo(() => ({
    ...w,
    ...x.floatingStyles,
    ...!R.open && p ? {
     visibility: "hidden"
    } : {},
    ...R.isPasting ? t.visuallyHidden : {}
   }), [w, x.floatingStyles, p, R.open, R.isPasting]);
   return (0, t.useDismiss)({
    enabled: R.open,
    onDismiss: () => R.onOpenChange(!1),
    refs: [R.listRef, R.inputRef],
    onFocusOutside: e => e.preventDefault(),
    onEscapeKeyDown: b,
    onPointerDownOutside: y,
    disableOutsidePointerEvents: R.open && R.modal,
    preventScrollDismiss: R.open
   }), (0, t.useScrollLock)({
    referenceElement: R.inputRef.current,
    enabled: R.open && R.modal
   }), n.createElement(D, {
    side: o,
    align: C,
    arrowStyles: x.arrowStyles,
    arrowDisplaced: x.arrowDisplaced,
    onArrowChange: x.onArrowChange,
    forceMount: p
   }, n.createElement(M, {
    context: x.context,
    modal: !1,
    initialFocus: R.inputRef,
    returnFocus: !1,
    disabled: !R.open,
    visuallyHiddenDismiss: !0
   }, n.createElement(t.Presence, {
    present: p || R.open
   }, n.createElement(t.Primitive.div, {
    ref: k,
    role: "listbox",
    "aria-orientation": "vertical",
    "data-state": R.open ? "open" : "closed",
    dir: R.dir,
    ...x.getFloatingProps(E),
    style: I
   }))))
  });
 N.displayName = L;
 var F = "MentionHighlighter",
  H = {
   position: "absolute",
   top: 0,
   left: 0,
   right: 0,
   bottom: 0,
   color: "transparent",
   whiteSpace: "pre-wrap",
   wordWrap: "break-word",
   pointerEvents: "none",
   userSelect: "none",
   overflow: "hidden",
   width: "100%"
  },
  W = n.memo(n.forwardRef((e, r) => {
   let {
    style: o,
    ...l
   } = e, i = A(F), u = n.useRef(null), a = (0, t.useComposedRefs)(r, u), [s, c] = n.useState(), f = (0, t.useCallbackRef)(c), d = n.useCallback(() => {
    let e = i.inputRef.current;
    e && f(window.getComputedStyle(e))
   }, [i.inputRef, f]), m = n.useCallback(() => {
    let e = i.inputRef.current,
     t = u.current;
    e && t && requestAnimationFrame(() => {
     t.scrollTop = e.scrollTop, t.scrollLeft = e.scrollLeft, t.style.height = `${e.offsetHeight}px`
    })
   }, [i.inputRef]);
   n.useEffect(() => {
    let e = i.inputRef.current;
    if (!e) return;

    function t() {
     d(), m()
    }
    d();
    let n = new ResizeObserver(t),
     r = new MutationObserver(e => {
      e.some(e => "attributes" === e.type && "class" === e.attributeName) && t()
     });
    return e.addEventListener("scroll", m, {
     passive: !0
    }), window.addEventListener("resize", m, {
     passive: !0
    }), n.observe(e), r.observe(e, {
     attributes: !0,
     attributeFilter: ["class"]
    }), () => {
     e.removeEventListener("scroll", m), window.removeEventListener("resize", m), n.disconnect(), r.disconnect()
    }
   }, [i.inputRef, d, m]);
   let v = n.useMemo(() => s ? {
     ...H,
     fontStyle: s.fontStyle,
     fontVariant: s.fontVariant,
     fontWeight: s.fontWeight,
     fontSize: s.fontSize,
     lineHeight: s.lineHeight,
     fontFamily: s.fontFamily,
     letterSpacing: s.letterSpacing,
     textTransform: s.textTransform,
     textIndent: s.textIndent,
     padding: s.padding,
     borderWidth: s.borderWidth,
     borderStyle: s.borderStyle,
     borderColor: "currentColor",
     borderRadius: s.borderRadius,
     boxSizing: s.boxSizing,
     wordBreak: s.wordBreak,
     overflowWrap: s.overflowWrap,
     direction: i.dir,
     ...o
    } : H, [s, o, i.dir]),
    p = n.useCallback(() => {
     let e = i.inputRef.current;
     if (!e) return null;
     let {
      value: t
     } = e, r = [], o = 0;
     for (let {
       start: e,
       end: l
      }
      of i.mentions) e > o && r.push(n.createElement("span", {
      key: `text-${o}`
     }, t.slice(o, e))), r.push(n.createElement("span", {
      key: `mention-${e}`,
      "data-tag": ""
     }, t.slice(e, l))), o = l;
     return o < t.length && r.push(n.createElement("span", {
      key: `text-end-${t.length}`
     }, t.slice(o))), r.push(n.createElement("span", {
      key: "space"
     }, " ")), r
    }, [i.inputRef, i.mentions]);
   return s ? n.createElement("div", {
    ...l,
    ref: a,
    dir: i.dir,
    style: v
   }, p()) : null
  }), (e, t) => e.style === t.style && Object.keys(e).every(n => e[n] === t[n]));
 W.displayName = F;
 var V = "MentionInput",
  j = /[-_\s./\\|:;,]+/g,
  z = /[^\p{L}\p{N}\s]/gu,
  _ = n.forwardRef((e, r) => {
   let o = A(V),
    l = (0, t.useComposedRefs)(r, o.inputRef),
    i = n.useCallback((e, t) => {
     let n = window.getComputedStyle(t),
      r = document.createElement("span");
     r.style.cssText = `
        position: absolute;
        visibility: hidden;
        white-space: pre;
        font: ${n.font};
        letter-spacing: ${n.letterSpacing};
        text-transform: ${n.textTransform};
      `, r.textContent = e, document.body.appendChild(r);
     let o = r.offsetWidth;
     return document.body.removeChild(r), o
    }, []),
    u = n.useCallback(e => Number.parseInt(window.getComputedStyle(e).lineHeight, 10) ?? e.offsetHeight, []),
    a = n.useCallback((e, t) => {
     let n = e.getBoundingClientRect(),
      r = e.value.slice(0, t).split("\n"),
      l = r.length - 1,
      a = i(r[l] ?? "", e),
      s = window.getComputedStyle(e),
      c = u(e),
      f = Number.parseFloat(s.getPropertyValue("padding-left") ?? "0"),
      d = Number.parseFloat(s.getPropertyValue("padding-right") ?? "0"),
      m = Number.parseFloat(s.getPropertyValue("padding-top") ?? "0"),
      v = e.clientWidth - f - d,
      p = Math.floor(a / v),
      g = e.scrollTop,
      h = e.scrollLeft,
      b = a % v,
      y = "rtl" === o.dir ? Math.min(n.right - d - b + h, n.right - 10) : Math.min(n.left + f + b - h, n.right - 10),
      w = n.top + m + ((l + p) * c - g);
     return {
      width: 0,
      height: c,
      x: y,
      y: w,
      top: w,
      right: y,
      bottom: w + c,
      left: y,
      toJSON() {
       return this
      }
     }
    }, [i, u, o.dir]),
    s = n.useCallback((e, t) => {
     o.onVirtualAnchorChange({
      getBoundingClientRect: () => a(e, t),
      getClientRects() {
       let e = [this.getBoundingClientRect()];
       return Object.defineProperty(e, "item", {
        value: function(e) {
         return this[e]
        }
       }), e
      }
     })
    }, [o.onVirtualAnchorChange, a]),
    c = n.useCallback((e, t = null) => {
     if (o.disabled || o.readonly) return !1;
     let n = t ?? e.selectionStart;
     if (null === n) return !1;
     let r = e.value,
      l = r.lastIndexOf(o.trigger, n);
     if (-1 === l || o.mentions.some(e => e.start <= l && e.end > l) || function() {
       let e = r.slice(0, l);
       if (!/\S/.test(e)) return !1;
       let t = e.slice(-1);
       return " " !== t && "\n" !== t
      }()) return o.open && (o.onOpenChange(!1), o.onHighlightedItemChange(null), o.filterStore.search = ""), !1;
     let i = r.slice(l + 1, n),
      u = n > l,
      a = n === l + 1,
      c = r.slice(n).trim();
     return c.length > 0 && !c.startsWith(" ") ? (o.open && (o.onOpenChange(!1), o.onHighlightedItemChange(null), o.filterStore.search = ""), !1) : u || a ? (s(e, l), o.onOpenChange(!0), o.filterStore.search = a ? "" : i, o.onItemsFilter(), !0) : (o.open && (o.onOpenChange(!1), o.onHighlightedItemChange(null), o.filterStore.search = ""), !1)
    }, [o.open, o.onOpenChange, o.trigger, s, o.filterStore, o.onItemsFilter, o.onHighlightedItemChange, o.disabled, o.readonly, o.mentions]),
    f = n.useCallback(e => {
     if (o.disabled || o.readonly) return;
     let t = e.target,
      n = t.value,
      r = t.selectionStart ?? 0,
      l = o.inputValue,
      i = n.length - l.length;
     0 !== i && o.onMentionsChange(e => e.map(e => e.start >= r - (i > 0 ? i : 0) ? {
      ...e,
      start: e.start + i,
      end: e.end + i
     } : e)), o.onInputValueChange?.(n), c(t)
    }, [o.onInputValueChange, o.inputValue, o.onMentionsChange, c, o.disabled, o.readonly]),
    d = n.useCallback(e => {
     c(e.currentTarget)
    }, [c]),
    m = n.useCallback(e => {
     if (o.disabled || o.readonly) return;
     let t = e.currentTarget,
      n = t.selectionStart ?? 0,
      r = t.selectionEnd ?? n;
     if (n === r) return;
     let l = o.mentions.filter(e => e.start >= n && e.start < r || e.end > n && e.end <= r);
     l.length > 0 && requestAnimationFrame(() => {
      let e = o.value.filter(e => !l.some(t => t.value === e));
      o.onValueChange?.(e), o.onMentionsRemove(l)
     })
    }, [o.disabled, o.readonly, o.mentions, o.value, o.onValueChange, o.onMentionsRemove]),
    v = n.useCallback(e => {
     c(e.currentTarget)
    }, [c]),
    p = n.useCallback(e => {
     let t = e.currentTarget,
      n = t.selectionStart ?? 0,
      r = t.selectionEnd ?? n,
      l = n !== r;
     if (("ArrowLeft" === e.key || "ArrowRight" === e.key) && !l && !e.shiftKey) {
      let r = e.metaKey || e.ctrlKey,
       l = "ArrowLeft" === e.key,
       i = o.mentions.find(e => {
        if (l) {
         let o = t.value.slice(e.end, n),
          l = /^\s*$/.test(o);
         return r ? n > e.start && (n === e.end || n > e.end && l) : n === e.end || n > e.end && n <= e.end + 1 && l
        }
        let o = t.value.slice(n, e.start),
         i = /^\s*$/.test(o);
        return r ? n >= e.start && n < e.end || n < e.start && i : n === e.start || n < e.start && n >= e.start - 1 && i
       });
      if (i) {
       e.preventDefault();
       let o = r ? l ? i.start : i.end : l ? n > i.end ? i.end : i.start : n < i.start ? i.start : i.end;
       t.setSelectionRange(o, o);
       return
      }
      if (r) return
     }
     if (("Backspace" === e.key || "Delete" === e.key) && l) {
      let l = t.value.slice(0, n) + t.value.slice(r),
       i = o.mentions.filter(e => e.start >= n && e.start < r || e.end > n && e.end <= r);
      if (i.length > 0) {
       e.preventDefault(), t.value = l, o.onInputValueChange?.(l);
       let r = o.value.filter(e => !i.some(t => t.value === e));
       o.onValueChange?.(r), o.onMentionsRemove(i), t.setSelectionRange(n, n);
       return
      }
     }
     if ("Backspace" === e.key && !o.open && !l) {
      let r = e.metaKey || e.ctrlKey,
       l = o.mentions.find(e => {
        if (!r) return n === e.end || n === e.end + 1 && " " === t.value[e.end] || n > e.start && n <= e.end;
        let o = t.value.slice(e.end, n);
        return e.end <= n && /^\s*$/.test(o)
       });
      if (l) {
       let i = " " === t.value[l.end];
       if (n > l.start && n <= l.end || r) {
        e.preventDefault();
        let n = t.value.slice(0, l.start) + t.value.slice(l.end + +!!i);
        t.value = n, o.onInputValueChange?.(n);
        let r = o.value.filter(e => e !== l.value);
        o.onValueChange?.(r), o.onMentionsRemove([l]);
        let u = l.start;
        t.setSelectionRange(u, u);
        return
       }
       if (i && n === l.end + 1 && !r) {
        e.preventDefault();
        let n = t.value.slice(0, l.end) + t.value.slice(l.end + 1);
        t.value = n, o.onInputValueChange?.(n), t.setSelectionRange(l.end, l.end);
        return
       }
       e.preventDefault();
       let u = t.value.slice(0, l.start) + t.value.slice(l.end + +!!i);
       t.value = u, o.onInputValueChange?.(u);
       let a = o.value.filter(e => e !== l.value);
       o.onValueChange?.(a), o.onMentionsRemove([l]);
       let s = l.start;
       t.setSelectionRange(s, s);
       return
      }
     }
     if (o.open) switch (["ArrowDown", "ArrowUp", "Enter", "Escape", "Tab", "Home", "End"].includes(e.key) && "Tab" !== e.key && e.preventDefault(), e.key) {
      case "Enter":
       if (!o.highlightedItem) return void i();
       e.preventDefault(), u();
       break;
      case "Tab":
       if (o.modal) {
        e.preventDefault(), u();
        return
       }
       i();
       break;
      case "ArrowDown":
       if (o.readonly) return;
       o.onHighlightMove(o.highlightedItem ? "next" : "first");
       break;
      case "ArrowUp":
       if (o.readonly) return;
       o.onHighlightMove(o.highlightedItem ? "prev" : "last");
       break;
      case "Home":
       if (e.metaKey || e.ctrlKey || o.readonly) return;
       e.preventDefault(), o.onHighlightMove("first");
       break;
      case "End":
       if (e.metaKey || e.ctrlKey || o.readonly) return;
       e.preventDefault(), o.onHighlightMove("last");
       break;
      case "Escape":
       i()
     }

     function i() {
      o.onOpenChange(!1), o.onHighlightedItemChange(null), o.filterStore.search = ""
     }

     function u() {
      if (o.disabled || o.readonly || !o.highlightedItem) return;
      let e = o.highlightedItem.value;
      if (!e) return;
      let r = t.value.lastIndexOf(o.trigger, n); - 1 !== r && o.onMentionAdd(e, r)
     }
    }, [o.open, o.onOpenChange, o.value, o.onValueChange, o.onInputValueChange, o.trigger, o.highlightedItem, o.onHighlightedItemChange, o.onHighlightMove, o.filterStore, o.mentions, o.onMentionAdd, o.onMentionsRemove, o.disabled, o.readonly, o.modal]),
    g = n.useCallback(e => {
     if (o.disabled || o.readonly) return;
     let t = e.currentTarget,
      n = t.selectionStart ?? 0;
     if ("deleteContentBackward" === e.inputType) {
      let r = o.mentions.find(e => n > e.start && n <= e.end);
      if (r) {
       e.preventDefault();
       let n = " " === t.value[r.end],
        l = t.value.slice(0, r.start) + t.value.slice(r.end + +!!n);
       t.value = l, o.onInputValueChange?.(l);
       let i = o.value.filter(e => e !== r.value);
       o.onValueChange?.(i), o.onMentionsRemove([r]);
       let u = r.start;
       t.setSelectionRange(u, u)
      }
     }
    }, [o.disabled, o.readonly, o.mentions, o.value, o.onValueChange, o.onInputValueChange, o.onMentionsRemove]),
    h = n.useCallback(() => {
     if (o.disabled || o.readonly) return;
     let e = o.inputRef.current;
     e && c(e)
    }, [o.disabled, o.readonly, o.inputRef, c]),
    b = n.useCallback(e => {
     if (o.disabled || o.readonly) return;
     let t = e.currentTarget,
      n = t.getBoundingClientRect(),
      r = Number.parseFloat(window.getComputedStyle(t).paddingLeft),
      l = Math.round((e.clientX - n.left - r) / (i(t.value.slice(0, t.value.length), t) / t.value.length)),
      u = o.mentions.find(e => l >= e.start && l < e.end);
     u && (e.preventDefault(), requestAnimationFrame(() => {
      t.setSelectionRange(u.end, u.end)
     }))
    }, [o.disabled, o.readonly, o.mentions, i]),
    y = n.useCallback(e => {
     if (o.disabled || o.readonly) return;
     let t = e.currentTarget,
      n = e.clipboardData.getData("text"),
      r = t.selectionStart ?? 0,
      l = t.selectionEnd ?? r;
     if (-1 === n.indexOf(o.trigger)) return;
     e.preventDefault();
     let i = n.split(o.trigger),
      u = "";

     function a(e) {
      let t;
      if (!e || "string" != typeof e) return "";
      try {
       t = e.toLowerCase().normalize("NFC").replace(z, " ").replace(j, " ").trim().replace(/\s+/g, "")
      } catch (n) {
       t = e.toLowerCase().normalize("NFC").replace(/[^a-z0-9\s]/g, " ").trim().replace(/\s+/g, "")
      }
      return t
     }
     i[0] && (u += i[0]), requestAnimationFrame(async () => {
      o.onIsPastingChange(!0), o.onOpenChange(!0), await new Promise(e => requestAnimationFrame(e));
      let e = o.getEnabledItems(),
       s = [],
       c = [...o.value],
       f = n.match(/\s+$/)?.[0] ?? "";
      for (let t = 1; t < i.length; t++) {
       let n = i[t];
       if (!n) continue;
       let l = n.split(/(\s+)/),
        d = "",
        m = "",
        v = "",
        p = !1;
       for (let t = l.length; t > 0; t--) {
        let n = l.slice(0, t).filter((e, t) => t % 2 == 0),
         r = n.join(" ").trim();
        if (r && e.find(e => a(e.value) === a(r))) {
         d = r;
         let e = 2 * n.length - 1,
          t = l[e],
          o = l[e + 1];
         t?.match(/^\s+/) && o ? (m = t, v = l.slice(e + 1).join("")) : (m = "", v = l.slice(e).join("")), p = !0;
         break
        }
       }
       let g = r + u.length;
       if (p) {
        let n = e.find(e => a(e.value) === a(d));
        if (n) {
         let e = `${o.trigger}${n.label}`,
          r = t === i.length - 1 && !v;
         u += e + m + v + (r ? f : ""), c.push(n.value), s.push({
          value: n.value,
          start: g,
          end: g + e.length
         })
        }
       } else {
        let e = l[0] ?? "",
         n = l[1] ?? "";
        m = n?.match(/^\s+/) ? n : "", v = l.slice(2).join("");
        let r = t === i.length - 1;
        u += `${o.trigger}${e}${m}${v}${r?f:""}`
       }
      }
      let d = t.value.slice(0, r) + u + t.value.slice(l);
      t.value = d, o.onInputValueChange(d), s.length > 0 && (o.onValueChange(c), o.onMentionsChange(e => [...e, ...s]));
      let m = r + u.length;
      t.setSelectionRange(m, m), o.onIsPastingChange(!1), o.onOpenChange(!1)
     })
    }, [o.trigger, o.onOpenChange, o.onInputValueChange, o.value, o.onValueChange, o.getEnabledItems, o.onMentionsChange, o.onIsPastingChange, o.disabled, o.readonly]);
   return n.createElement("div", {
    style: {
     position: "relative"
    }
   }, n.createElement(W, null), n.createElement(t.Primitive.input, {
    role: "combobox",
    id: o.inputId,
    autoComplete: "off",
    "aria-expanded": o.open,
    "aria-controls": o.listId,
    "aria-labelledby": o.labelId,
    "aria-autocomplete": "list",
    "aria-activedescendant": o.highlightedItem?.ref.current?.id,
    "aria-disabled": o.disabled,
    "aria-readonly": o.readonly,
    disabled: o.disabled,
    readOnly: o.readonly,
    dir: o.dir,
    ...e,
    ref: l,
    onBeforeInput: (0, t.composeEventHandlers)(e.onBeforeInput, g),
    onChange: (0, t.composeEventHandlers)(e.onChange, f),
    onClick: (0, t.composeEventHandlers)(e.onClick, d),
    onCut: (0, t.composeEventHandlers)(e.onCut, m),
    onFocus: (0, t.composeEventHandlers)(e.onFocus, v),
    onKeyDown: (0, t.composeEventHandlers)(e.onKeyDown, p),
    onPaste: (0, t.composeEventHandlers)(e.onPaste, y),
    onPointerDown: (0, t.composeEventHandlers)(e.onPointerDown, b),
    onSelect: (0, t.composeEventHandlers)(e.onSelect, h)
   }))
  });
 _.displayName = V;
 var $ = "MentionItem",
  [K, B] = (0, t.createContext)($),
  U = n.forwardRef((e, r) => {
   let {
    value: o,
    label: l,
    disabled: i = !1,
    ...u
   } = e, a = A($), [s, c] = n.useState(null), f = (0, t.composeRefs)(r, e => c(e)), d = (0, t.useId)(), m = l ?? o, v = i || a.disabled, p = a.value.includes(o);
   return ((0, t.useIsomorphicLayoutEffect)(() => {
    if ("" === o) throw Error(`\`${$}\` value cannot be an empty string`);
    return a.onItemRegister({
     ref: {
      current: s
     },
     value: o,
     label: m,
     disabled: v
    })
   }, [m, o, v, s, a.onItemRegister]), a.getIsItemVisible(o)) ? n.createElement(K, {
    label: m,
    value: o,
    disabled: v
   }, n.createElement(t.Primitive.div, {
    role: "option",
    id: d,
    "aria-selected": p,
    ...{
     [t.DATA_ITEM_ATTR]: ""
    },
    "data-selected": p ? "" : void 0,
    "data-highlighted": a.highlightedItem?.ref.current?.id === d ? "" : void 0,
    "data-disabled": v ? "" : void 0,
    ...u,
    ref: f,
    onClick: (0, t.composeEventHandlers)(u.onClick, () => {
     if (v) return;
     let e = a.inputRef.current;
     if (!e) return;
     let t = e.selectionStart ?? 0,
      n = e.value.lastIndexOf(a.trigger, t); - 1 !== n && a.onMentionAdd(o, n), e.focus()
    }),
    onPointerDown: (0, t.composeEventHandlers)(u.onPointerDown, e => {
     if (v) return;
     let t = e.target;
     t instanceof HTMLElement && (t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), 0 === e.button && !1 === e.ctrlKey && e.preventDefault())
    }),
    onPointerMove: (0, t.composeEventHandlers)(u.onPointerMove, () => {
     !v && s && a.onHighlightedItemChange({
      ref: {
       current: s
      },
      label: m,
      value: o,
      disabled: v
     })
    })
   })) : null
  });
 U.displayName = $;
 var q = "MentionLabel";
 n.forwardRef((e, r) => {
  let o = A(q);
  return n.createElement(t.Primitive.label, {
   ref: r,
   id: o.labelId,
   htmlFor: o.inputId,
   ...e
  })
 }).displayName = q;
 var Y = n.forwardRef((e, r) => {
  let {
   container: o,
   ...l
  } = e;
  return n.createElement(t.Portal, {
   container: o,
   ...l,
   ref: r,
   asChild: !0
  })
 });
 Y.displayName = "MentionPortal", e.s(["c", 0, N, "e", 0, _, "M", 0, U, "z", 0, Y, "F", 0, O], 595430)
}, 660449, (e, t, n) => {
 "use strict";
 var r = e.r(146524),
  o = e.r(927369),
  l = e.r(971179);

 function i(e) {
  if (e && e.__esModule) return e;
  var t = Object.create(null);
  return e && Object.keys(e).forEach(function(n) {
   if ("default" !== n) {
    var r = Object.getOwnPropertyDescriptor(e, n);
    Object.defineProperty(t, n, r.get ? r : {
     enumerable: !0,
     get: function() {
      return e[n]
     }
    })
   }
  }), t.default = e, Object.freeze(t)
 }
 var u = i(r),
  a = i(l),
  s = "data-dice-collection-item",
  c = "data-dice-dismissable-layer",
  f = "data-dice-dismissable-layer-style",
  d = "--dice-transform-origin",
  m = "--dice-anchor-width",
  v = "--dice-anchor-height",
  p = "--dice-available-width",
  g = "--dice-available-height",
  h = u.createContext(void 0);

 function b(e) {
  let t = u.useContext(h);
  return e ?? t ?? "ltr"
 }
 var y = "u" > typeof window ? u.useLayoutEffect : u.useEffect,
  w = {
   top: "bottom",
   right: "left",
   bottom: "top",
   left: "right"
  },
  E = {
   top: "translateY(100%)",
   right: "translateY(50%) rotate(90deg) translateX(-50%)",
   bottom: "rotate(180deg)",
   left: "translateY(50%) rotate(-90deg) translateX(50%)"
  };

 function R(e) {
  return "number" == typeof e && !Number.isNaN(e) && Number.isFinite(e)
 }

 function C(e) {
  let t = u.useRef(e);
  return u.useEffect(() => {
   t.current = e
  }), u.useMemo(() => (...e) => t.current?.(...e), [])
 }

 function x(e, t) {
  let n = e.compareDocumentPosition(t);
  return n & Node.DOCUMENT_POSITION_FOLLOWING || n & Node.DOCUMENT_POSITION_CONTAINED_BY ? -1 : n & Node.DOCUMENT_POSITION_PRECEDING || n & Node.DOCUMENT_POSITION_CONTAINS ? 1 : 0
 }

 function k(e) {
  return e?.ownerDocument ?? globalThis.document
 }

 function I({
  document: e,
  onEscapeKeyDown: t,
  enabled: n
 }) {
  let r = C(t);
  u.useEffect(() => {
   if (n) return e.addEventListener("keydown", t, {
    capture: !0
   }), () => e.removeEventListener("keydown", t, {
    capture: !0
   });

   function t(e) {
    "Escape" === e.key && r?.(e)
   }
  }, [n, r, e])
 }
 var M = class {
   cache;
   maxSize;
   keyOrder;
   constructor(e) {
    this.cache = new Map, this.maxSize = e, this.keyOrder = []
   }
   get(e) {
    let t = this.cache.get(e);
    if (void 0 !== t) {
     let t = this.keyOrder.indexOf(e);
     t > -1 && (this.keyOrder.splice(t, 1), this.keyOrder.push(e))
    }
    return t
   }
   set(e, t) {
    if (this.cache.has(e)) {
     this.cache.set(e, t);
     let n = this.keyOrder.indexOf(e);
     n > -1 && this.keyOrder.splice(n, 1)
    } else {
     if (this.keyOrder.length >= this.maxSize) {
      let e = this.keyOrder.shift();
      void 0 !== e && this.cache.delete(e)
     }
     this.cache.set(e, t)
    }
    this.keyOrder.push(e)
   }
   clear() {
    this.cache.clear(), this.keyOrder.length = 0
   }
   get size() {
    return this.cache.size
   }
  },
  S = new M(10),
  T = new M(1e3),
  A = /[-_\s./\\|:;,]+/g,
  O = /[^\p{L}\p{N}\s]/gu;

 function L(e) {
  let t;
  if (!e || "string" != typeof e) return "";
  let n = T.get(e);
  if (void 0 !== n) return n;
  try {
   t = e.toLowerCase().normalize("NFC").replace(O, " ").replace(A, " ").trim().replace(/\s+/g, "")
  } catch (n) {
   t = e.toLowerCase().normalize("NFC").replace(/[^a-z0-9\s]/g, " ").trim().replace(/\s+/g, "")
  }
  return "" === t && e.length > 0 && (t = "\0"), T.set(e, t), t
 }

 function D(e) {
  let t = e ? Object.entries(e).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "",
   n = S.get(t);
  n || (n = new Intl.Collator("en", {
   ...e,
   sensitivity: "base"
  }), S.set(t, n));
  let r = u.useCallback((t, r) => {
    if (0 === r.length) return !0;
    if (e?.gapMatch) {
     let e = L(t),
      n = L(r);
     return e.startsWith(n)
    }
    let o = t.normalize("NFC"),
     l = r.normalize("NFC");
    return 0 === n.compare(o.slice(0, l.length), l)
   }, [n, e?.gapMatch]),
   o = u.useCallback((t, r) => {
    if (0 === r.length) return !0;
    if (e?.gapMatch) {
     let e = L(t),
      n = L(r);
     return e.endsWith(n)
    }
    let o = t.normalize("NFC"),
     l = r.normalize("NFC");
    return 0 === n.compare(o.slice(-l.length), l)
   }, [n, e?.gapMatch]),
   l = u.useCallback((t, r) => {
    if (0 === r.length) return !0;
    if (e?.gapMatch) {
     let e = L(t),
      n = L(r);
     return e.includes(n)
    }
    let o = t.normalize("NFC"),
     l = r.normalize("NFC"),
     i = 0,
     u = l.length;
    for (; i + u <= o.length; i++) {
     let e = o.slice(i, i + u);
     if (0 === n.compare(l, e)) return !0
    }
    return !1
   }, [n, e?.gapMatch]),
   i = u.useCallback((t, r) => {
    if (0 === r.length) return !0;
    if (0 === t.length) return !1;
    if (e?.gapMatch) {
     let e = L(t),
      n = L(r),
      o = 0,
      l = 0;
     for (; l < e.length && o < n.length;) e[l] === n[o] && o++, l++;
     return o === n.length
    }
    let o = t.normalize("NFC"),
     l = r.normalize("NFC"),
     i = 0,
     u = 0;
    for (; u < o.length && i < l.length;) 0 === n.compare(o[u] ?? "", l[i] ?? "") && i++, u++;
    return i === l.length
   }, [n, e?.gapMatch]);
  return u.useMemo(() => ({
   startsWith: r,
   endsWith: o,
   contains: l,
   fuzzy: i
  }), [r, o, l, i])
 }

 function P({
  form: e,
  defaultValue: t,
  onReset: n
 }) {
  let r = C(n);
  u.useEffect(() => {
   if (e) return e.addEventListener("reset", n), () => e.removeEventListener("reset", n);

   function n() {
    void 0 !== t && r?.(t)
   }
  }, [e, t, r])
 }
 var N = globalThis?.document ? u.useLayoutEffect : () => {},
  F = u[" useId ".trim().toString()] || (() => void 0),
  H = 0;

 function W() {
  let [e, t] = u.useState(!1);
  return N(() => {
   t(!0)
  }, []), e
 }

 function V(e) {
  let t = u.useRef({
   value: e,
   previous: e
  });
  return u.useMemo(() => (t.current.value !== e && (t.current.previous = t.current.value, t.current.value = e), t.current.previous), [e])
 }

 function j(e) {
  return "number" == typeof e
 }

 function z(e, t) {
  return null == e ? "indeterminate" : e === t ? "complete" : "loading"
 }

 function _() {
  return "u" > typeof window && /Firefox/.test(navigator.userAgent)
 }

 function $() {
  return Y(/^Mac/)
 }

 function K() {
  return Y(/^iPhone/)
 }

 function B() {
  return /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
 }

 function U() {
  return Y(/^iPad/) || $() && navigator.maxTouchPoints > 1
 }

 function q() {
  return K() || U()
 }

 function Y(e) {
  return "u" > typeof window && null != window.navigator ? e.test(window.navigator.platform) : void 0
 }
 var X = new Set(["checkbox", "radio", "range", "color", "file", "image", "button", "submit", "reset"]);

 function G(e) {
  if (!e) return !1;
  let t = window.getComputedStyle(e);
  return /(auto|scroll)/.test(t.overflow + t.overflowX + t.overflowY) && (e.scrollHeight !== e.clientHeight || e.scrollWidth !== e.clientWidth)
 }

 function Z(e) {
  let t = document.scrollingElement || document.documentElement,
   n = e;
  for (; n && n !== t;) {
   for (; n && !G(n);) n = n.parentElement;
   if (!n || n === t) break;
   let {
    top: r
   } = n.getBoundingClientRect(), {
    top: o
   } = e.getBoundingClientRect();
   o > r + e.clientHeight && (n.scrollTop += o - r), n = n.parentElement
  }
 }
 var J = 0,
  Q = {};

 function ee(e) {
  let [t, n] = u.useState(void 0);
  return N(() => {
   if (e) {
    n({
     width: e.offsetWidth,
     height: e.offsetHeight
    });
    let t = new ResizeObserver(t => {
     let r, o;
     if (!Array.isArray(t) || !t.length) return;
     let l = t[0];
     if (l && "borderBoxSize" in l) {
      let e = l.borderBoxSize,
       t = Array.isArray(e) ? e[0] : e;
      r = t.inlineSize, o = t.blockSize
     } else r = e.offsetWidth, o = e.offsetHeight;
     n({
      width: r,
      height: o
     })
    });
    return t.observe(e, {
     box: "border-box"
    }), () => t.unobserve(e)
   }
   n(void 0)
  }, [e]), t
 }

 function et(e) {
  let [t, n] = u.useState(e.initial);
  return [t, u.useCallback(t => {
   n(n => e.states[n]?.[t] ?? n)
  }, [e.states])]
 }

 function en(e, t) {
  return e.map((n, r) => e[(t + r) % e.length])
 }

 function er(e, t) {
  if ("function" == typeof e) return e(t);
  null != e && (e.current = t)
 }

 function eo(...e) {
  return t => {
   let n = !1,
    r = e.map(e => {
     let r = er(e, t);
     return n || "function" != typeof r || (n = !0), r
    });
   if (n) return () => {
    for (let t = 0; t < r.length; t++) {
     let n = r[t];
     "function" == typeof n ? n() : er(e[t], null)
    }
   }
  }
 }

 function el(...e) {
  return u.useCallback(eo(...e), e)
 }
 var ei = {
  border: 0,
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: "1px",
  margin: "-1px",
  overflow: "hidden",
  padding: 0,
  position: "absolute",
  whiteSpace: "nowrap",
  width: "1px"
 };

 function eu(e) {
  if (!u.isValidElement(e)) return;
  let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get,
   n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (n = (t = Object.getOwnPropertyDescriptor(e, "ref")?.get) && "isReactWarning" in t && t.isReactWarning) ? e.props.ref : e.props.ref || e.ref
 }
 var ea = function(e) {
   return u.isValidElement(e) && e.type === ef
  },
  es = u.forwardRef((e, t) => {
   let {
    children: n,
    ...r
   } = e;
   if (!u.isValidElement(n)) return u.Children.count(n) > 1 ? u.Children.only(null) : null;
   let o = eu(n),
    l = function(e, t) {
     let n = {
      ...t
     };
     for (let r in t) {
      let o = e[r],
       l = t[r];
      /^on[A-Z]/.test(r) ? "function" == typeof o && "function" == typeof l ? n[r] = (...e) => {
       l(...e), o(...e)
      } : "function" == typeof o && (n[r] = o) : "style" === r && o && l ? n[r] = {
       ...o,
       ...l
      } : "className" === r && (n[r] = [o, l].filter(Boolean).join(" "))
     }
     return {
      ...e,
      ...n
     }
    }(r, n.props);
   return n.type, u.cloneElement(n, {
    ...l,
    ref: t ? eo(t, o) : o
   })
  });
 es.displayName = "SlotClone";
 var ec = u.forwardRef((e, t) => {
  let {
   children: n,
   ...r
  } = e, o = u.Children.toArray(n), l = o.find(ea);
  if (!l) return u.createElement(es, {
   ...r,
   ref: t
  }, n);
  if (!u.isValidElement(l)) return null;
  let i = l.props.children,
   a = o.map(e => e === l ? u.Children.count(i) > 1 ? u.Children.only(null) : u.isValidElement(i) ? i.props.children : null : e);
  return u.createElement(es, {
   ...r,
   ref: t
  }, u.isValidElement(i) ? u.cloneElement(i, void 0, a) : null)
 });
 ec.displayName = "Slot";
 var ef = u.memo(function({
  children: e
 }) {
  return u.createElement(u.Fragment, null, e)
 });
 ef.displayName = "Slottable";
 var ed = new Map,
  em = new Proxy({}, {
   get: (e, t) => {
    let n;
    return ed.has(t) || ed.set(t, ((n = u.forwardRef((e, n) => {
     let {
      asChild: r,
      ...o
     } = e;
     return r ? u.createElement(ec, {
      ...o,
      ref: n
     }) : u.createElement(t, {
      ...o,
      ref: n
     })
    })).displayName = `Primitive.${String(t)}`, n)), ed.get(t)
   }
  }),
  ev = u.forwardRef((e, t) => {
   let {
    container: n,
    ...r
   } = e, o = W(), l = n ?? (o ? globalThis.document?.body : null);
   return l ? a.createPortal(u.createElement(em.div, {
    ...r,
    ref: t
   }), l) : null
  });
 ev.displayName = "Portal";
 var ep = e => {
  let {
   present: t,
   children: n
  } = e, r = function(e) {
   let [t, n] = u.useState(), r = u.useRef({}), o = u.useRef(e), l = u.useRef("none"), [i, a] = et({
    initial: e ? "mounted" : "unmounted",
    states: {
     mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
     },
     unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
     },
     unmounted: {
      MOUNT: "mounted"
     }
    }
   });
   return u.useEffect(() => {
    let e = eg(r.current);
    l.current = "mounted" === i ? e : "none"
   }, [i]), N(() => {
    let t = r.current,
     n = o.current;
    if (n !== e) {
     let r = l.current,
      i = eg(t);
     e ? a("MOUNT") : "none" === i || t?.display === "none" ? a("UNMOUNT") : n && r !== i ? a("ANIMATION_OUT") : a("UNMOUNT"), o.current = e
    }
   }, [e, a]), N(() => {
    if (t) {
     let e, n = function(n) {
       let l = eg(r.current).includes(n.animationName);
       if (n.target === t && l && (a("ANIMATION_END"), !o.current)) {
        let n = t.style.animationFillMode;
        t.style.animationFillMode = "forwards", e = u.setTimeout(() => {
         "forwards" === t.style.animationFillMode && (t.style.animationFillMode = n)
        })
       }
      },
      i = function(e) {
       e.target === t && (l.current = eg(r.current))
      },
      u = t.ownerDocument.defaultView ?? window;
     return t.addEventListener("animationstart", i), t.addEventListener("animationcancel", n), t.addEventListener("animationend", n), () => {
      u.clearTimeout(e), t.removeEventListener("animationstart", i), t.removeEventListener("animationcancel", n), t.removeEventListener("animationend", n)
     }
    }
    a("ANIMATION_END")
   }, [t, a]), {
    isPresent: ["mounted", "unmountSuspended"].includes(i),
    ref: u.useCallback(e => {
     e && (r.current = getComputedStyle(e)), n(e)
    }, [])
   }
  }(t), o = "function" == typeof n ? n({
   present: r.isPresent
  }) : u.Children.only(n), l = el(r.ref, eu(o));
  return "function" == typeof n || r.isPresent ? u.cloneElement(o, {
   ref: l
  }) : null
 };

 function eg(e) {
  return e?.animationName || "none"
 }
 ep.displayName = "Presence", n.DATA_DISMISSABLE_LAYER_ATTR = c, n.DATA_DISMISSABLE_LAYER_STYLE_ATTR = f, n.DATA_ITEM_ATTR = s, n.DATA_VALUE_ATTR = "data-value", n.Portal = ev, n.Presence = ep, n.Primitive = em, n.Slot = ec, n.Slottable = ef, n.VAR_ANCHOR_HEIGHT = v, n.VAR_ANCHOR_WIDTH = m, n.VAR_AVAILABLE_HEIGHT = g, n.VAR_AVAILABLE_WIDTH = p, n.VAR_TRANSFORM_ORIGIN = d, n.VisuallyHiddenInput = function(e) {
  let {
   control: t,
   value: n,
   checked: r,
   bubbles: o = !0,
   type: l = "hidden",
   onReset: i,
   style: a,
   ...s
  } = e, c = "checkbox" === l || "radio" === l || "switch" === l, f = u.useRef(null), d = V("hidden" === l ? n : r), m = ee(t);
  return u.useEffect(() => {
   let e = f.current;
   if (!e) return;
   let t = window.HTMLInputElement.prototype,
    l = c ? "checked" : "value",
    i = c ? r : JSON.stringify(n),
    u = Object.getOwnPropertyDescriptor(t, l).set;
   if (d !== i && u) {
    let t = new Event(c ? "click" : "input", {
     bubbles: o
    });
    u.call(e, i), e.dispatchEvent(t)
   }
  }, [d, n, r, o, c]), P({
   form: f.current?.form ?? null,
   defaultValue: c ? r : n,
   onReset: e => {
    i?.(e)
   }
  }), u.createElement("input", {
   type: l,
   ...s,
   ref: f,
   "aria-hidden": c,
   tabIndex: -1,
   defaultChecked: c ? r : void 0,
   style: {
    ...e.style,
    ...m,
    ...ei
   }
  })
 }, n.center = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
 }, n.compareNodePosition = x, n.composeEventHandlers = function(e, t, {
  checkForDefaultPrevented: n = !0
 } = {}) {
  return function(r) {
   if (e?.(r), !1 === n || !r.defaultPrevented) return t?.(r)
  }
 }, n.composeRefs = eo, n.createContext = function(e, t) {
  let n = u.createContext(t);

  function r(e) {
   let {
    children: t,
    ...r
   } = e, o = u.useMemo(() => r, Object.values(r));
   return u.createElement(n.Provider, {
    value: o
   }, t)
  }
  return n.displayName = e, r.displayName = `${e}Provider`, [r, function(r, o) {
   let l = u.useContext(n);
   if (!l && !o) throw Error(`\`${r}\` must be used within \`${e}\``);
   return l || (void 0 !== t ? t : void 0)
  }]
 }, n.dispatchDiscreteCustomEvent = function(e, t) {
  e && a.flushSync(() => e.dispatchEvent(t))
 }, n.findNextItem = function(e, t, n) {
  if (!t) return;
  let r = t.length > 1 && Array.from(t).every(e => e === t[0]) ? t[0] ?? "" : t,
   o = n ? e.indexOf(n) : -1,
   l = en(e, Math.max(o, 0));
  1 === r.length && (l = l.filter(e => e !== n));
  let i = l.find(e => !!e?.textValue && e.textValue.toLowerCase().startsWith(r.toLowerCase()));
  return i !== n ? i : void 0
 }, n.focusRing = {
  outline: "none",
  boxShadow: "0 0 0 2px rgba(66, 153, 225, 0.6)",
  borderRadius: "0.25rem"
 }, n.forwardRef = function(e) {
  return Object.assign(u.forwardRef(e), {
   displayName: e.displayName ?? e.name
  })
 }, n.fullSize = {
  position: "absolute",
  top: 0,
  right: 0,
  bottom: 0,
  left: 0
 }, n.getOwnerDocument = k, n.getOwnerWindow = function(e) {
  let t = k(e);
  return t?.defaultView ?? globalThis.window
 }, n.getPlatform = function() {
  return "u" > typeof window && null != window.navigator ? window.navigator.platform : void 0
 }, n.getProgressState = z, n.isFirefox = _, n.isIOS = q, n.isIPad = U, n.isIPhone = K, n.isMac = $, n.isMobileFirefox = function() {
  let e = navigator.userAgent;
  return "u" > typeof window && (/Firefox/.test(e) && /Mobile/.test(e) || /FxiOS/.test(e))
 }, n.isPinchZoomActive = function(e = globalThis.window) {
  return (e.visualViewport?.scale ?? 1) !== 1
 }, n.isSafari = B, n.noSelect = {
  userSelect: "none",
  WebkitUserSelect: "none",
  msUserSelect: "none"
 }, n.overlay = {
  position: "fixed",
  inset: 0,
  backgroundColor: "rgba(0, 0, 0, 0.4)",
  backdropFilter: "blur(2px)",
  zIndex: 50
 }, n.scrollableHidden = {
  overflow: "auto",
  scrollbarWidth: "none",
  msOverflowStyle: "none"
 }, n.testPlatform = Y, n.truncate = {
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap"
 }, n.useAnchor = function() {
  let e = u.useRef(null),
   [t, n] = u.useState(!1),
   r = u.useCallback(t => {
    e.current = t
   }, []),
   o = u.useCallback(e => {
    n(e)
   }, []);
  return {
   anchorRef: e,
   onAnchorChange: r,
   hasAnchor: t,
   onHasAnchorChange: o,
   onAnchorAdd: u.useCallback(() => {
    n(!0)
   }, []),
   onAnchorRemove: u.useCallback(() => {
    n(!1)
   }, [])
  }
 }, n.useAnchorPositioner = function({
  open: e,
  onOpenChange: t,
  anchorRef: n,
  side: r = "bottom",
  sideOffset: l = 4,
  align: i = "start",
  alignOffset: a = 0,
  collisionBoundary: s,
  collisionPadding: c = 0,
  arrowPadding: f = 0,
  sticky: h = "partial",
  strategy: C = "absolute",
  avoidCollisions: x = !1,
  disableArrow: k = !1,
  fitViewport: I = !1,
  forceMount: M = !1,
  hideWhenDetached: S = !1,
  trackAnchor: T = !0
 }) {
  let A = b(),
   [O, L] = u.useState(null),
   D = u.useMemo(() => "rtl" !== A ? i : "start" === i ? "end" : "end" === i ? "start" : "center", [i, A]),
   P = u.useMemo(() => `${r}-${D}`, [r, D]),
   N = u.useMemo(() => [o.offset({
    mainAxis: l,
    alignmentAxis: a
   }), o.inline()], [l, a]),
   F = u.useMemo(() => x ? [o.flip({
    boundary: s,
    padding: c,
    fallbackStrategy: "partial" === h ? "bestFit" : "initialPlacement"
   }), o.shift({
    boundary: s,
    padding: c,
    limiter: "partial" === h ? o.limitShift() : void 0
   })] : [], [x, s, c, h]),
   H = u.useMemo(() => [o.size({
    padding: c,
    apply({
     elements: {
      floating: e
     },
     rects: {
      reference: t
     },
     availableWidth: n,
     availableHeight: r
    }) {
     for (let [o, l] of Object.entries({
       [p]: `${n}px`,
       [g]: `${r}px`,
       [m]: `${t.width}px`,
       [v]: `${t.height}px`
      })) e.style.setProperty(o, l);
     I && Object.assign(e.style, {
      maxHeight: `${r}px`,
      maxWidth: `${n}px`
     })
    }
   })], [c, I]),
   W = u.useMemo(() => !k && O ? [o.arrow({
    element: O,
    padding: f
   })] : [], [k, O, f]),
   V = u.useMemo(() => [...N, ...F, ...H, ...S ? [o.hide()] : [], ...W], [N, F, H, S, W]),
   j = u.useMemo(() => ({
    ancestorScroll: T,
    ancestorResize: !0,
    elementResize: T && "u" > typeof ResizeObserver,
    layoutShift: T && "u" > typeof IntersectionObserver
   }), [T]),
   {
    x: z,
    y: _,
    refs: $,
    strategy: K,
    context: B,
    placement: U,
    middlewareData: q,
    isPositioned: Y,
    update: X,
    elements: G
   } = o.useFloating({
    open: e,
    onOpenChange: t,
    placement: P,
    middleware: V,
    whileElementsMounted: M ? void 0 : (...e) => o.autoUpdate(...e, j),
    strategy: C
   });
  y(() => {
   if (!e) return;
   let t = n && "getBoundingClientRect" in n,
    r = t ? n : n?.current;
   r && (t ? $.setPositionReference(r) : $.setReference(r), X())
  }, [e, n, $, X]), u.useEffect(() => {
   if (M && e && G.reference && G.floating) return o.autoUpdate(G.reference, G.floating, X, j)
  }, [M, e, G, X, j]);
  let [Z = "bottom", J = "start"] = U.split("-"), Q = u.useMemo(() => {
   let e = w[Z],
    t = "end" === J ? "start" : "start" === J ? "end" : "center";
   return `${t} ${e}`
  }, [Z, J]), ee = u.useCallback((e = {}) => ({
   ...e,
   "data-side": Z,
   "data-align": J
  }), [Z, J]), et = u.useMemo(() => ({
   position: K,
   top: R(_) ? _ : 0,
   left: R(z) ? z : 0,
   [d]: Q
  }), [K, z, _, Q]), en = !!q.hide?.referenceHidden, er = !k && q.arrow?.centerOffset !== 0, eo = u.useMemo(() => k ? {} : {
   position: "absolute",
   top: q.arrow?.y,
   left: q.arrow?.x,
   [Z]: 0,
   transformOrigin: Q,
   transform: E[Z]
  }, [q.arrow, Z, Q, k]);
  return u.useMemo(() => ({
   refs: $,
   floatingStyles: et,
   placement: U,
   isPositioned: Y,
   middlewareData: q,
   elements: G,
   update: X,
   context: B,
   getFloatingProps: ee,
   arrowStyles: eo,
   onArrowChange: k ? () => {} : L,
   side: Z,
   align: J,
   arrowDisplaced: er,
   anchorHidden: en
  }), [$, et, U, Y, q, G, X, B, ee, eo, Z, J, er, en, k])
 }, n.useCallbackRef = C, n.useCollection = function({
  grouped: e = !1
 } = {}) {
  let t = u.useRef(null),
   n = u.useRef(new Map).current,
   r = e ? u.useRef(new Map).current : null,
   o = u.useCallback(() => {
    if (!t.current) return [];
    let e = Array.from(n.values());
    return 0 === e.length ? [] : e.sort((e, t) => e?.ref.current && t?.ref.current ? x(e.ref.current, t.ref.current) : 0)
   }, [n]),
   l = u.useCallback((t, o) => (n.set(t.ref, t), e && o && r && (r.has(o) || r.set(o, new Set), r.get(o)?.add(t.ref)), () => {
    if (n.delete(t.ref), e && o && r) {
     let e = r.get(o);
     e?.delete(t.ref), e?.size === 0 && r.delete(o)
    }
   }), [n, r, e]);
  return {
   collectionRef: t,
   itemMap: n,
   groupMap: r,
   getItems: o,
   onItemRegister: l
  }
 }, n.useComposedRefs = el, n.useControllableState = function({
  prop: e,
  defaultProp: t,
  onChange: n = () => {}
 }) {
  let [r, o] = function({
   defaultProp: e,
   onChange: t
  }) {
   let n = u.useState(e),
    [r] = n,
    o = u.useRef(r),
    l = C(t);
   return u.useEffect(() => {
    o.current !== r && (l(r), o.current = r)
   }, [r, l]), n
  }({
   defaultProp: t,
   onChange: n
  }), l = void 0 !== e, i = l ? e : r, a = C(n);
  return [i, u.useCallback(t => {
   if (l) {
    let n = "function" == typeof t ? t(e) : t;
    n !== e && a(n)
   } else o(t)
  }, [l, e, o, a])]
 }, n.useDirection = b, n.useDismiss = function(e) {
  let {
   enabled: t,
   onDismiss: n,
   refs: r,
   onEscapeKeyDown: o,
   onPointerDownOutside: l,
   onFocusOutside: i,
   onInteractOutside: a,
   disableOutsidePointerEvents: s = !1,
   preventScrollDismiss: d = !1,
   delayMs: m = 0,
   layerAttr: v = c,
   layerStyleAttr: p = f
  } = e, g = k(r[0]?.current), h = u.useRef(!1), b = u.useRef(() => {});
  I({
   document: g,
   onEscapeKeyDown: e => {
    o && !e.defaultPrevented && (o(e), e.defaultPrevented || n(e))
   },
   enabled: t && !!n && !!o
  });
  let y = C(e => {
    l?.(e), a?.(e), e.defaultPrevented || n(e)
   }),
   w = C(e => {
    i?.(e), a?.(e), e.defaultPrevented || n(e)
   });
  return u.useEffect(() => {
   if (!t) return;

   function e(e) {
    let t = e.target;
    if (!t || h.current || r.some(e => e.current?.contains(t))) return;
    let n = {
     currentTarget: e.currentTarget,
     target: t,
     preventDefault: () => e.preventDefault(),
     defaultPrevented: e.defaultPrevented,
     detail: e.detail
    };
    if ("touch" === e.pointerType && d) {
     if (!g) return;
     g.removeEventListener("click", b.current), b.current = () => y(n), g.addEventListener("click", b.current, {
      once: !0
     })
    } else y(n)
   }

   function n(e) {
    let t = e.target;
    !t || r.some(e => e.current?.contains(t)) || w({
     currentTarget: e.currentTarget,
     target: t,
     preventDefault: () => e.preventDefault(),
     defaultPrevented: e.defaultPrevented
    })
   }
   if (s) {
    for (let e of r.map(e => e.current).filter(Boolean)) e && e.setAttribute(v, "");
    let e = g.createElement("style");
    e.setAttribute(p, ""), e.textContent = `[${v}] ~ *:not([${v}]) { pointer-events: none !important; }`, g.head.appendChild(e)
   }
   let o = window.setTimeout(() => {
    g.addEventListener("pointerdown", e), g.addEventListener("focusin", n)
   }, m);
   return () => {
    if (window.clearTimeout(o), g.removeEventListener("pointerdown", e), g.removeEventListener("focusin", n), g.removeEventListener("click", b.current), s) {
     for (let e of r) e.current && e.current.removeAttribute(v);
     g.querySelector(`[${p}]`)?.remove()
    }
   }
  }, [t, r, y, w, s, d, m, v, p, g]), {
   onPointerDownCapture: () => {
    h.current = !0
   },
   onPointerUpCapture: () => {
    window.setTimeout(() => {
     h.current = !1
    }, 0)
   }
  }
 }, n.useEscapeKeydown = I, n.useEvent = function(e) {
  let t = u.useRef(e);
  return u.useLayoutEffect(() => {
   t.current = e
  }), u.useCallback((...e) => (0, t.current)(...e), [])
 }, n.useEventCallback = function(e) {
  let t = u.useRef(e);
  return u.useLayoutEffect(() => {
   t.current = e
  }), u.useCallback((e, ...n) => (0, t.current)(e, ...n), [])
 }, n.useFilter = D, n.useFilterStore = function({
  itemMap: e,
  groupMap: t,
  onFilter: n,
  exactMatch: r,
  manualFiltering: o,
  onCallback: l
 }) {
  let i = u.useRef({
    search: "",
    itemCount: 0,
    items: new Map,
    groups: t ? new Map : void 0
   }).current,
   a = D({
    sensitivity: "base",
    gapMatch: !0
   }),
   s = u.useMemo(() => r ? a.contains : a.fuzzy, [a.fuzzy, a.contains, r]),
   c = u.useCallback((e, t) => t ? e ? "" === t ? 1 : e === t ? 2 : e.startsWith(t) ? 1.5 : n ? Number(n([e], t).length > 0) : Number(s(e, t)) : 0 : 1, [s, n]),
   f = u.useCallback(() => {
    if (!i.search || o) {
     i.itemCount = e.size;
     return
    }
    i.items.clear(), t && i.groups && i.groups.clear();
    let n = i.search,
     r = 0,
     u = [];

    function a() {
     if (!u.length) return;
     let e = new Map;
     for (let [t, o] of u) {
      let t = c(o.value, n);
      t > 0 && (e.set(o.value, t), r++)
     }
     for (let [t, n] of Array.from(e.entries()).sort(([, e], [, t]) => t - e)) i.items.set(t, n);
     u = []
    }
    for (let [t, n] of e) u.push([t, n]), u.length >= 250 && a();
    if (u.length > 0 && a(), i.itemCount = r, t && i.groups && t.size && r > 0) {
     let e = new Set(i.items.keys());
     for (let [n, r] of t) Array.from(r).some(t => e.has(t.current?.id ?? "")) && i.groups.set(n, new Set)
    }
    l?.(r)
   }, [o, i, e, t, c, l]),
   d = u.useCallback(e => !!o || !i.search || (i.items.get(e) ?? 0) > 0, [i, o]),
   m = u.useCallback((e = !1) => e || 0 === i.itemCount && "" !== i.search.trim(), [i]);
  return {
   filterStore: i,
   onItemsFilter: f,
   getIsItemVisible: d,
   getIsListEmpty: m
  }
 }, n.useFormControl = function(e) {
  let [t, n] = u.useState(null);
  return {
   isFormControl: !t || e || !!t.closest("form"),
   trigger: t,
   onTriggerChange: n
  }
 }, n.useFormReset = P, n.useId = function(e) {
  let [t, n] = u.useState("function" == typeof F ? F() : void 0);
  return N(() => {
   e || n(e => e ?? String(H++))
  }, [e]), e || (t ? `dice-${t}` : "")
 }, n.useIsomorphicLayoutEffect = y, n.useItemCollection = function({
  ref: e,
  attr: t = s
 }) {
  let n = u.useCallback(() => {
    let n = e.current;
    if (!n) return [];
    let r = Array.from(n.querySelectorAll(`[${t}]`));
    return 0 === r.length ? [] : r.sort(x)
   }, [e, t]),
   r = u.useCallback(() => n().filter(e => "true" !== e.getAttribute("aria-disabled")), [n]);
  return {
   getItems: n,
   getEnabledItems: r
  }
 }, n.useLabel = function({
  defaultValue: e
 }) {
  let [t, n] = u.useState(e ?? "");
  return {
   label: e ?? t,
   onLabelChange: u.useCallback(e => {
    n((e?.textContent ?? "").trim())
   }, [])
  }
 }, n.useLayoutEffect = N, n.useListHighlighting = function({
  highlightedItem: e,
  onHighlightedItemChange: t,
  getItems: n,
  getIsItemSelected: r,
  loop: o = !1
 }) {
  return {
   onHighlightMove: u.useCallback(l => {
    let i, u = n();
    if (0 === u.length) return;
    let a = u.findIndex(t => t.ref.current === e?.ref.current),
     s = u.length - 1;
    switch (l) {
     case "next":
      i = (i = a + 1) > s ? o ? 0 : s : i;
      break;
     case "prev":
      i = (i = a - 1) < 0 ? o ? s : 0 : i;
      break;
     case "first":
      i = 0;
      break;
     case "last":
      i = s;
      break;
     case "selected":
      i = -1 === (i = u.findIndex(r)) ? 0 : i
    }
    let c = u[i];
    c?.ref.current && (c.ref.current.scrollIntoView({
     block: "nearest"
    }), t(c))
   }, [n, r, e, t, o])
  }
 }, n.useMounted = W, n.usePrevious = V, n.useProgress = function({
  value: e = null,
  max: t
 }) {
  let n = u.useMemo(() => j(t) && !Number.isNaN(t) && t > 0 ? t : 100, [t]),
   r = u.useMemo(() => j(e) && !Number.isNaN(e) && e <= n && e >= 0 ? e : null, [e, n]),
   o = u.useMemo(() => z(r, n), [r, n]),
   l = u.useMemo(() => ({
    role: "progressbar",
    "aria-valuemin": 0,
    "aria-valuemax": n,
    ...j(r) && {
     "aria-valuenow": r
    },
    "data-state": o,
    "data-value": r ?? void 0,
    "data-max": n
   }), [n, r, o]);
  return {
   value: r,
   max: n,
   state: o,
   progressProps: l
  }
 }, n.useScrollLock = function({
  referenceElement: e,
  enabled: t = !1,
  allowPinchZoom: n = !1
 } = {}) {
  let r = u.useRef({
    top: 0,
    left: 0
   }),
   o = u.useRef(-1),
   l = u.useRef(null),
   i = u.useRef(null);
  y(() => {
   if (!t) return;
   let u = e?.ownerDocument ?? globalThis.document,
    a = u.defaultView ?? globalThis.window,
    s = u.documentElement,
    c = u.body,
    f = n ?? a.visualViewport?.scale !== 1;
   if (B() && !f || 1 != ++J) return;
   r.current = {
    top: a.scrollY,
    left: a.scrollX
   };
   let d = a.getComputedStyle(s),
    m = a.getComputedStyle(c);
   Q = {
    htmlOverflowY: s.style.overflowY,
    htmlOverflowX: s.style.overflowX,
    bodyPosition: c.style.position,
    bodyWidth: c.style.width,
    bodyHeight: c.style.height,
    bodyOverflow: c.style.overflow,
    bodyBoxSizing: c.style.boxSizing
   };
   let v = Math.max(0, a.innerWidth - u.documentElement.clientWidth),
    p = Math.max(0, a.innerHeight - u.documentElement.clientHeight),
    g = "u" > typeof CSS && "function" == typeof CSS.supports && CSS.supports("height", "1dvh"),
    h = function(e) {
     if ("u" < typeof document) return !1;
     let t = e?.ownerDocument ?? document;
     return (t.defaultView ?? window).innerWidth - t.documentElement.clientWidth > 0
    }(e);

   function b() {
    let e = d.scrollbarGutter?.includes("stable"),
     t = s.scrollHeight > s.clientHeight,
     n = s.scrollWidth > s.clientWidth,
     o = "scroll" === d.overflowY || "scroll" === m.overflowY,
     f = "scroll" === d.overflowX || "scroll" === m.overflowX,
     b = Number.parseFloat(m.marginTop) + Number.parseFloat(m.marginBottom),
     y = Number.parseFloat(m.marginLeft) + Number.parseFloat(m.marginRight);
    if (q()) {
     let e = function(e) {
       let t = e.target;
       for (; t && t !== s;) {
        if (G(t) && t instanceof HTMLElement) {
         l.current = t, "auto" === a.getComputedStyle(t).overscrollBehavior && (t.style.overscrollBehavior = "contain");
         break
        }
        t = t.parentElement
       }
       t && t !== s || (l.current = null)
      },
      t = function(e) {
       let t = l.current;
       t && t !== s && t !== c ? t.scrollHeight === t.clientHeight && t.scrollWidth === t.clientWidth && e.preventDefault() : e.preventDefault()
      },
      n = function(e) {
       let t = e.target;
       (t instanceof HTMLInputElement && !X.has(t.type) || t instanceof HTMLTextAreaElement || t instanceof HTMLElement && t.isContentEditable) && (t.style.transform = "translateY(-2000px)", requestAnimationFrame(() => {
        if (t.style.transform = "", a.visualViewport) {
         if (a.visualViewport.height < a.innerHeight) return void requestAnimationFrame(() => Z(t));
         a.visualViewport.addEventListener("resize", () => Z(t), {
          once: !0
         })
        }
       }))
      };
     Object.assign(c.style, {
      position: "fixed",
      width: y || v ? `calc(100vw - ${y+v}px)` : "100vw",
      height: b || p ? `calc(100vh - ${b+p}px)` : "100vh",
      top: `-${r.current.top}px`,
      left: `-${r.current.left}px`,
      overflow: "hidden",
      boxSizing: "border-box"
     }), u.addEventListener("touchstart", e, {
      passive: !1,
      capture: !0
     }), u.addEventListener("touchmove", t, {
      passive: !1,
      capture: !0
     }), u.addEventListener("focus", n, !0), i.current = () => {
      u.removeEventListener("touchstart", e, {
       capture: !0
      }), u.removeEventListener("touchmove", t, {
       capture: !0
      }), u.removeEventListener("focus", n, !0)
     }
    } else Object.assign(s.style, {
     overflowY: !e && (t || o) ? "scroll" : "hidden",
     overflowX: !e && (n || f) ? "scroll" : "hidden",
     paddingRight: v > 0 ? `${v}px` : ""
    }), Object.assign(c.style, {
     position: "relative",
     width: y || v ? `calc(100vw - ${y+v}px)` : "100vw",
     height: g ? b ? `calc(100dvh - ${b}px)` : "100dvh" : b ? `calc(100vh - ${b}px)` : "100vh",
     boxSizing: "border-box",
     overflow: "hidden"
    }), _() && !h && (c.style.marginRight = `${v}px`), c.scrollTop = r.current.top, c.scrollLeft = r.current.left, s.setAttribute("data-scroll-locked", "")
   }

   function y() {
    Object.assign(s.style, {
     overflowY: Q.htmlOverflowY,
     overflowX: Q.htmlOverflowX,
     paddingRight: ""
    }), Object.assign(c.style, {
     overflow: Q.bodyOverflow,
     position: Q.bodyPosition,
     width: Q.bodyWidth,
     height: Q.bodyHeight,
     boxSizing: Q.bodyBoxSizing,
     marginRight: "",
     top: "",
     left: ""
    }), s.removeAttribute("data-scroll-locked"), a.scrollTo(r.current.left, r.current.top)
   }

   function w() {
    cancelAnimationFrame(o.current), o.current = requestAnimationFrame(() => {
     y(), b()
    })
   }

   function E(e) {
    e.touches.length > 1 || e.preventDefault()
   }
   return b(), a.addEventListener("resize", w), q() && u.addEventListener("touchmove", E, {
    passive: !1
   }), () => {
    0 == --J && (cancelAnimationFrame(o.current), y(), a.removeEventListener("resize", w), q() && (u.removeEventListener("touchmove", E), i.current?.()))
   }
  }, [t, e, n])
 }, n.useSize = ee, n.useStateMachine = et, n.useTypeahead = function({
  onSearchChange: e,
  enabled: t = !0,
  immediate: n = !1
 }) {
  let r = C(e),
   o = u.useRef(""),
   l = u.useRef(0),
   i = u.useCallback(e => {
    if (!t) return;
    let i = o.current + e;
    n && r(i),
     function e(t) {
      o.current = t, window.clearTimeout(l.current), "" !== t && (l.current = window.setTimeout(() => {
       n || r(""), e("")
      }, 1e3))
     }(i)
   }, [r, t, n]),
   a = u.useCallback(() => {
    o.current = "", window.clearTimeout(l.current)
   }, []);
  return u.useEffect(() => () => window.clearTimeout(l.current), []), {
   searchRef: o,
   onTypeaheadSearch: i,
   onResetTypeahead: a,
   getCurrentSearch: () => o.current
  }
 }, n.visuallyHidden = ei, n.wrapArray = en
}, 927369, e => {
 "use strict";
 var t = e.i(146524),
  n = e.i(413712),
  r = e.i(888009),
  o = e.i(120102),
  l = e.i(87107),
  i = e.i(971179),
  u = e.i(970952),
  a = e.i(304916);

 function s(e) {
  let n = t.useRef(void 0),
   r = t.useCallback(t => {
    let n = e.map(e => {
     if (null != e) {
      if ("function" == typeof e) {
       let n = e(t);
       return "function" == typeof n ? n : () => {
        e(null)
       }
      }
      return e.current = t, () => {
       e.current = null
      }
     }
    });
    return () => {
     n.forEach(e => null == e ? void 0 : e())
    }
   }, e);
  return t.useMemo(() => e.every(e => null == e) ? null : e => {
   n.current && (n.current(), n.current = void 0), null != e && (n.current = r(e))
  }, e)
 }

 function c(e, t) {
  let n = e.compareDocumentPosition(t);
  return n & Node.DOCUMENT_POSITION_FOLLOWING || n & Node.DOCUMENT_POSITION_CONTAINED_BY ? -1 : n & Node.DOCUMENT_POSITION_PRECEDING || n & Node.DOCUMENT_POSITION_CONTAINS ? 1 : 0
 }
 let f = t.createContext({
  register: () => {},
  unregister: () => {},
  map: new Map,
  elementsRef: {
   current: []
  }
 });

 function d(e) {
  let {
   children: n,
   elementsRef: o,
   labelsRef: l
  } = e, [i, u] = t.useState(() => new Set), a = t.useCallback(e => {
   u(t => new Set(t).add(e))
  }, []), s = t.useCallback(e => {
   u(t => {
    let n = new Set(t);
    return n.delete(e), n
   })
  }, []), d = t.useMemo(() => {
   let e = new Map;
   return Array.from(i.keys()).sort(c).forEach((t, n) => {
    e.set(t, n)
   }), e
  }, [i]);
  return (0, r.jsx)(f.Provider, {
   value: t.useMemo(() => ({
    register: a,
    unregister: s,
    map: d,
    elementsRef: o,
    labelsRef: l
   }), [a, s, d, o, l]),
   children: n
  })
 }

 function m(e) {
  void 0 === e && (e = {});
  let {
   label: r
  } = e, {
   register: o,
   unregister: l,
   map: i,
   elementsRef: u,
   labelsRef: a
  } = t.useContext(f), [s, c] = t.useState(null), d = t.useRef(null), m = t.useCallback(e => {
   if (d.current = e, null !== s && (u.current[s] = e, a)) {
    var t;
    let n = void 0 !== r;
    a.current[s] = n ? r : null != (t = null == e ? void 0 : e.textContent) ? t : null
   }
  }, [s, u, a, r]);
  return (0, n.D)(() => {
   let e = d.current;
   if (e) return o(e), () => {
    l(e)
   }
  }, [o, l]), (0, n.D)(() => {
   let e = d.current ? i.get(d.current) : null;
   null != e && c(e)
  }, [i]), t.useMemo(() => ({
   ref: m,
   index: null == s ? -1 : s
  }), [s, m])
 }
 let v = "active",
  p = "selected",
  g = "ArrowLeft",
  h = "ArrowRight",
  b = "ArrowUp",
  y = "ArrowDown";

 function w(e, n) {
  return "function" == typeof e ? e(n) : e ? t.cloneElement(e, n) : (0, r.jsx)("div", {
   ...n
  })
 }
 let E = t.createContext({
   activeIndex: 0,
   onNavigate: () => {}
  }),
  R = [g, h],
  C = [b, y],
  x = [...R, ...C],
  k = t.forwardRef(function(e, o) {
   let {
    render: l,
    orientation: i = "both",
    loop: u = !0,
    rtl: a = !1,
    cols: s = 1,
    disabledIndices: c,
    activeIndex: f,
    onNavigate: m,
    itemSizes: v,
    dense: p = !1,
    ...k
   } = e, [I, M] = t.useState(0), S = null != f ? f : I, T = (0, n.h)(null != m ? m : M), A = t.useRef([]), O = l && "function" != typeof l ? l.props : {}, L = t.useMemo(() => ({
    activeIndex: S,
    onNavigate: T
   }), [S, T]), D = s > 1, P = {
    ...k,
    ...O,
    ref: o,
    "aria-orientation": "both" === i ? void 0 : i,
    onKeyDown(e) {
     null == k.onKeyDown || k.onKeyDown(e), null == O.onKeyDown || O.onKeyDown(e),
      function(e) {
       if (!x.includes(e.key)) return;
       let t = S,
        r = (0, n.J)(A, c),
        o = (0, n._)(A, c),
        l = a ? g : h,
        f = a ? h : g;
       if (D) {
        let f = v || Array.from({
          length: A.current.length
         }, () => ({
          width: 1,
          height: 1
         })),
         d = (0, n.N)(f, s, p),
         m = d.findIndex(e => null != e && !(0, n.K)(A, e, c)),
         g = d.reduce((e, t, r) => null == t || (0, n.K)(A, t, c) ? e : r, -1),
         h = d[(0, n.n)({
          current: d.map(e => e ? A.current[e] : null)
         }, {
          event: e,
          orientation: i,
          loop: u,
          rtl: a,
          cols: s,
          disabledIndices: (0, n.H)([...("function" != typeof c ? c : null) || A.current.map((e, t) => (0, n.K)(A, t, c) ? t : void 0), void 0], d),
          minIndex: m,
          maxIndex: g,
          prevIndex: (0, n.z)(S > o ? r : S, f, d, s, e.key === y ? "bl" : e.key === l ? "tr" : "tl")
         })];
        null != h && (t = h)
       }
       let d = {
         horizontal: [l],
         vertical: [y],
         both: [l, y]
        } [i],
        m = {
         horizontal: [f],
         vertical: [b],
         both: [f, b]
        } [i],
        w = D ? x : ({
         horizontal: R,
         vertical: C,
         both: x
        })[i];
       if (t === S && [...d, ...m].includes(e.key) && (t = u && t === o && d.includes(e.key) ? r : u && t === r && m.includes(e.key) ? o : (0, n.e)(A, {
         startingIndex: t,
         decrement: m.includes(e.key),
         disabledIndices: c
        })), t !== S && !(0, n.c)(A, t)) {
        var E;
        e.stopPropagation(), w.includes(e.key) && e.preventDefault(), T(t), null == (E = A.current[t]) || E.focus()
       }
      }(e)
    }
   };
   return (0, r.jsx)(E.Provider, {
    value: L,
    children: (0, r.jsx)(d, {
     elementsRef: A,
     children: w(l, P)
    })
   })
  }),
  I = t.forwardRef(function(e, n) {
   let {
    render: r,
    ...o
   } = e, l = r && "function" != typeof r ? r.props : {}, {
    activeIndex: i,
    onNavigate: u
   } = t.useContext(E), {
    ref: a,
    index: c
   } = m(), f = s([a, n, l.ref]), d = i === c;
   return w(r, {
    ...o,
    ...l,
    ref: f,
    tabIndex: d ? 0 : -1,
    "data-active": d ? "" : void 0,
    onFocus(e) {
     null == o.onFocus || o.onFocus(e), null == l.onFocus || l.onFocus(e), u(c)
    }
   })
  }),
  M = {
   ...t
  },
  S = !1,
  T = 0,
  A = () => "floating-ui-" + Math.random().toString(36).slice(2, 6) + T++,
  O = M.useId || function() {
   let [e, r] = t.useState(() => S ? A() : void 0);
   return (0, n.D)(() => {
    null == e && r(A())
   }, []), t.useEffect(() => {
    S = !0
   }, []), e
  },
  L = t.forwardRef(function(e, l) {
   let {
    context: {
     placement: i,
     elements: {
      floating: u
     },
     middlewareData: {
      arrow: a,
      shift: s
     }
    },
    width: c = 14,
    height: f = 7,
    tipRadius: d = 0,
    strokeWidth: m = 0,
    staticOffset: v,
    stroke: p,
    d: g,
    style: {
     transform: h,
     ...b
    } = {},
    ...y
   } = e, w = O(), [E, R] = t.useState(!1);
   if ((0, n.D)(() => {
     u && "rtl" === (0, o.X)(u).direction && R(!0)
    }, [u]), !u) return null;
   let [C, x] = i.split("-"), k = "top" === C || "bottom" === C, I = v;
   (k && null != s && s.x || !k && null != s && s.y) && (I = null);
   let M = 2 * m,
    S = M / 2,
    T = c / 2 * (-(d / 8) + 1),
    A = f / 2 * d / 4,
    L = !!g,
    D = I && "end" === x ? "bottom" : "top",
    P = I && "end" === x ? "right" : "left";
   I && E && (P = "end" === x ? "left" : "right");
   let N = (null == a ? void 0 : a.x) != null ? I || a.x : "",
    F = (null == a ? void 0 : a.y) != null ? I || a.y : "",
    H = g || "M0,0 H" + c + (" L" + (c - T)) + "," + (f - A) + (" Q" + c / 2 + "," + f + " " + T) + "," + (f - A) + " Z",
    W = {
     top: L ? "rotate(180deg)" : "",
     left: L ? "rotate(90deg)" : "rotate(-90deg)",
     bottom: L ? "" : "rotate(180deg)",
     right: L ? "rotate(-90deg)" : "rotate(90deg)"
    } [C];
   return (0, r.jsxs)("svg", {
    ...y,
    "aria-hidden": !0,
    ref: l,
    width: L ? c : c + M,
    height: c,
    viewBox: "0 0 " + c + " " + (f > c ? f : c),
    style: {
     position: "absolute",
     pointerEvents: "none",
     [P]: N,
     [D]: F,
     [C]: k || L ? "100%" : "calc(100% - " + M / 2 + "px)",
     transform: [W, h].filter(e => !!e).join(" "),
     ...b
    },
    children: [M > 0 && (0, r.jsx)("path", {
     clipPath: "url(#" + w + ")",
     fill: "none",
     stroke: p,
     strokeWidth: M + +!g,
     d: H
    }), (0, r.jsx)("path", {
     stroke: M && !g ? y.fill : "none",
     d: H
    }), (0, r.jsx)("clipPath", {
     id: w,
     children: (0, r.jsx)("rect", {
      x: -S,
      y: S * (L ? -1 : 1),
      width: c + M,
      height: c
     })
    })]
   })
  });

 function D() {
  let e = new Map;
  return {
   emit(t, n) {
    var r;
    null == (r = e.get(t)) || r.forEach(e => e(n))
   },
   on(t, n) {
    e.has(t) || e.set(t, new Set), e.get(t).add(n)
   },
   off(t, n) {
    var r;
    null == (r = e.get(t)) || r.delete(n)
   }
  }
 }
 let P = t.createContext(null),
  N = t.createContext(null),
  F = () => {
   var e;
   return (null == (e = t.useContext(P)) ? void 0 : e.id) || null
  },
  H = () => t.useContext(N);

 function W(e) {
  return "data-floating-ui-" + e
 }

 function V(e) {
  -1 !== e.current && (clearTimeout(e.current), e.current = -1)
 }
 let j = W("safe-polygon");

 function z(e, t, r) {
  if (r && !(0, n.L)(r)) return 0;
  if ("number" == typeof e) return e;
  if ("function" == typeof e) {
   let n = e();
   return "number" == typeof n ? n : null == n ? void 0 : n[t]
  }
  return null == e ? void 0 : e[t]
 }

 function _(e) {
  return "function" == typeof e ? e() : e
 }
 let $ = () => {},
  K = t.createContext({
   delay: 0,
   initialDelay: 0,
   timeoutMs: 0,
   currentId: null,
   setCurrentId: $,
   setState: $,
   isInstantPhase: !1
  }),
  B = () => t.useContext(K),
  U = t.createContext({
   hasProvider: !1,
   timeoutMs: 0,
   delayRef: {
    current: 0
   },
   initialDelayRef: {
    current: 0
   },
   timeoutIdRef: {
    current: -1
   },
   currentIdRef: {
    current: null
   },
   currentContextRef: {
    current: null
   }
  }),
  q = 0;

 function Y(e, t) {
  void 0 === t && (t = {});
  let {
   preventScroll: n = !1,
   cancelPrevious: r = !0,
   sync: o = !1
  } = t;
  r && cancelAnimationFrame(q);
  let l = () => null == e ? void 0 : e.focus({
   preventScroll: n
  });
  o ? l() : q = requestAnimationFrame(l)
 }

 function X(e, t) {
  if (!e || !t) return !1;
  let n = null == t.getRootNode ? void 0 : t.getRootNode();
  if (e.contains(t)) return !0;
  if (n && (0, o.R)(n)) {
   let n = t;
   for (; n;) {
    if (e === n) return !0;
    n = n.parentNode || n.host
   }
  }
  return !1
 }
 let G = {
  inert: new WeakMap,
  "aria-hidden": new WeakMap,
  none: new WeakMap
 };

 function Z(e) {
  return "inert" === e ? G.inert : "aria-hidden" === e ? G["aria-hidden"] : G.none
 }
 let J = new WeakSet,
  Q = {},
  ee = 0;

 function et(e, t, n) {
  var r, l, i;
  let u, a, s, c, f, d, m;
  void 0 === t && (t = !1), void 0 === n && (n = !1);
  let v = ((null == (r = e[0]) ? void 0 : r.ownerDocument) || document).body;
  return l = e.concat(Array.from(v.querySelectorAll('[aria-live],[role="status"],output'))), i = t, u = "data-floating-ui-inert", a = n ? "inert" : i ? "aria-hidden" : null, s = l.map(e => {
    if (v.contains(e)) return e;
    let t = function e(t) {
     return t ? (0, o.R)(t) ? t.host : e(t.parentNode) : null
    }(e);
    return v.contains(t) ? t : null
   }).filter(e => null != e), c = new Set, f = new Set(s), d = [], Q[u] || (Q[u] = new WeakMap), m = Q[u], s.forEach(function e(t) {
    !(!t || c.has(t)) && (c.add(t), t.parentNode && e(t.parentNode))
   }),
   function e(t) {
    !t || f.has(t) || [].forEach.call(t.children, t => {
     if ("script" !== (0, o.A)(t))
      if (c.has(t)) e(t);
      else {
       let e = a ? t.getAttribute(a) : null,
        n = null !== e && "false" !== e,
        r = Z(a),
        o = (r.get(t) || 0) + 1,
        l = (m.get(t) || 0) + 1;
       r.set(t, o), m.set(t, l), d.push(t), 1 === o && n && J.add(t), 1 === l && t.setAttribute(u, ""), !n && a && t.setAttribute(a, "inert" === a ? "" : "true")
      }
    })
   }(v), c.clear(), ee++, () => {
    d.forEach(e => {
     let t = Z(a),
      n = (t.get(e) || 0) - 1,
      r = (m.get(e) || 0) - 1;
     t.set(e, n), m.set(e, r), n || (!J.has(e) && a && e.removeAttribute(a), J.delete(e)), r || e.removeAttribute(u)
    }), --ee || (G.inert = new WeakMap, G["aria-hidden"] = new WeakMap, G.none = new WeakMap, J = new WeakSet, Q = {})
   }
 }
 let en = {
   border: 0,
   clip: "rect(0 0 0 0)",
   height: "1px",
   margin: "-1px",
   overflow: "hidden",
   padding: 0,
   position: "fixed",
   whiteSpace: "nowrap",
   width: "1px",
   top: 0,
   left: 0
  },
  er = t.forwardRef(function(e, o) {
   let [l, i] = t.useState();
   (0, n.D)(() => {
    (0, n.U)() && i("button")
   }, []);
   let u = {
    ref: o,
    tabIndex: 0,
    role: l,
    "aria-hidden": !l || void 0,
    [W("focus-guard")]: "",
    style: en
   };
   return (0, r.jsx)("span", {
    ...e,
    ...u
   })
  }),
  eo = {
   clipPath: "inset(50%)",
   position: "fixed",
   top: 0,
   left: 0
  },
  el = t.createContext(null),
  ei = W("portal");

 function eu(e) {
  void 0 === e && (e = {});
  let {
   id: r,
   root: l
  } = e, i = O(), u = ea(), [a, s] = t.useState(null), c = t.useRef(null);
  return (0, n.D)(() => () => {
   null == a || a.remove(), queueMicrotask(() => {
    c.current = null
   })
  }, [a]), (0, n.D)(() => {
   if (!i || c.current) return;
   let e = r ? document.getElementById(r) : null;
   if (!e) return;
   let t = document.createElement("div");
   t.id = i, t.setAttribute(ei, ""), e.appendChild(t), c.current = t, s(t)
  }, [r, i]), (0, n.D)(() => {
   if (null === l || !i || c.current) return;
   let e = l || (null == u ? void 0 : u.portalNode);
   e && !(0, o.t)(e) && (e = e.current), e = e || document.body;
   let t = null;
   r && ((t = document.createElement("div")).id = r, e.appendChild(t));
   let n = document.createElement("div");
   n.id = i, n.setAttribute(ei, ""), (e = t || e).appendChild(n), c.current = n, s(n)
  }, [r, l, i, u]), a
 }
 let ea = () => t.useContext(el);

 function es(e) {
  return t.useMemo(() => t => {
   e.forEach(e => {
    e && (e.current = t)
   })
  }, e)
 }
 let ec = [];

 function ef() {
  ec = ec.filter(e => {
   var t;
   return null == (t = e.deref()) ? void 0 : t.isConnected
  })
 }

 function ed() {
  ef();
  let e = ec[ec.length - 1];
  return null == e ? void 0 : e.deref()
 }

 function em(e, t) {
  var r;
  if (!t.current.includes("floating") && !(null != (r = e.getAttribute("role")) && r.includes("dialog"))) return;
  let o = (0, n.C)(),
   i = (0, l.J)(e, o).filter(e => {
    let t = e.getAttribute("data-tabindex") || "";
    return (0, l.m)(e, o) || e.hasAttribute("data-tabindex") && !t.startsWith("-")
   }),
   u = e.getAttribute("tabindex");
  t.current.includes("floating") || 0 === i.length ? "0" !== u && e.setAttribute("tabindex", "0") : ("-1" !== u || e.hasAttribute("data-tabindex") && "-1" !== e.getAttribute("data-tabindex")) && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"))
 }
 let ev = t.forwardRef(function(e, t) {
   return (0, r.jsx)("button", {
    ...e,
    type: "button",
    ref: t,
    tabIndex: -1,
    style: en
   })
  }),
  ep = 0,
  eg = "--floating-ui-scrollbar-width",
  eh = () => {},
  eb = t.forwardRef(function(e, t) {
   let {
    lockScroll: o = !1,
    ...l
   } = e;
   return (0, n.D)(() => {
    if (o) return 1 == ++ep && (eh = function() {
     let e = (0, n.W)(),
      t = /iP(hone|ad|od)|iOS/.test(e) || "MacIntel" === e && navigator.maxTouchPoints > 1,
      r = document.body.style,
      o = Math.round(document.documentElement.getBoundingClientRect().left) + document.documentElement.scrollLeft ? "paddingLeft" : "paddingRight",
      l = window.innerWidth - document.documentElement.clientWidth,
      i = r.left ? parseFloat(r.left) : window.scrollX,
      u = r.top ? parseFloat(r.top) : window.scrollY;
     if (r.overflow = "hidden", r.setProperty(eg, l + "px"), l && (r[o] = l + "px"), t) {
      var a, s;
      let e = (null == (a = window.visualViewport) ? void 0 : a.offsetLeft) || 0;
      Object.assign(r, {
       position: "fixed",
       top: -(u - Math.floor((null == (s = window.visualViewport) ? void 0 : s.offsetTop) || 0)) + "px",
       left: -(i - Math.floor(e)) + "px",
       right: "0"
      })
     }
     return () => {
      Object.assign(r, {
       overflow: "",
       [o]: ""
      }), r.removeProperty(eg), t && (Object.assign(r, {
       position: "",
       top: "",
       left: "",
       right: ""
      }), window.scrollTo(i, u))
     }
    }()), () => {
     0 == --ep && eh()
    }
   }, [o]), (0, r.jsx)("div", {
    ref: t,
    ...l,
    style: {
     position: "fixed",
     overflow: "auto",
     top: 0,
     right: 0,
     bottom: 0,
     left: 0,
     ...l.style
    }
   })
  });

 function ey(e) {
  return (0, o.E)(e.target) && "BUTTON" === e.target.tagName
 }

 function ew(e) {
  return null != e && null != e.clientX
 }
 let eE = {
   pointerdown: "onPointerDown",
   mousedown: "onMouseDown",
   click: "onClick"
  },
  eR = {
   pointerdown: "onPointerDownCapture",
   mousedown: "onMouseDownCapture",
   click: "onClickCapture"
  },
  eC = e => {
   var t, n;
   return {
    escapeKey: "boolean" == typeof e ? e : null != (t = null == e ? void 0 : e.escapeKey) && t,
    outsidePress: "boolean" == typeof e ? e : null == (n = null == e ? void 0 : e.outsidePress) || n
   }
  };

 function ex(e) {
  let {
   open: r = !1,
   onOpenChange: o,
   elements: l
  } = e, i = O(), u = t.useRef({}), [a] = t.useState(() => D()), s = null != F(), [c, f] = t.useState(l.reference), d = (0, n.h)((e, t, n) => {
   u.current.openEvent = e ? t : void 0, a.emit("openchange", {
    open: e,
    event: t,
    reason: n,
    nested: s
   }), null == o || o(e, t, n)
  }), m = t.useMemo(() => ({
   setPositionReference: f
  }), []), v = t.useMemo(() => ({
   reference: c || l.reference || null,
   floating: l.floating || null,
   domReference: l.reference
  }), [c, l.reference, l.floating]);
  return t.useMemo(() => ({
   dataRef: u,
   open: r,
   onOpenChange: d,
   elements: v,
   events: a,
   floatingId: i,
   refs: m
  }), [r, d, v, a, i, m])
 }

 function ek() {
  return (0, n.F)() && (0, n.U)()
 }

 function eI(e, t, n) {
  let r = new Map,
   o = "item" === n,
   l = e;
  if (o && e) {
   let {
    [v]: t, [p]: n, ...r
   } = e;
   l = r
  }
  return {
   ..."floating" === n && {
    tabIndex: -1,
    "data-floating-ui-focusable": ""
   },
   ...l,
   ...t.map(t => {
    let r = t ? t[n] : null;
    return "function" == typeof r ? e ? r(e) : null : r
   }).concat(e).reduce((e, t) => (t && Object.entries(t).forEach(t => {
    let [n, l] = t;
    if (!(o && [v, p].includes(n)))
     if (0 === n.indexOf("on")) {
      if (r.has(n) || r.set(n, []), "function" == typeof l) {
       var i;
       null == (i = r.get(n)) || i.push(l), e[n] = function() {
        for (var e, t = arguments.length, o = Array(t), l = 0; l < t; l++) o[l] = arguments[l];
        return null == (e = r.get(n)) ? void 0 : e.map(e => e(...o)).find(e => void 0 !== e)
       }
      }
     } else e[n] = l
   }), e), {})
  }
 }

 function eM(e, t, n) {
  switch (e) {
   case "vertical":
    return t;
   case "horizontal":
    return n;
   default:
    return t || n
  }
 }

 function eS(e, t) {
  return eM(t, e === b || e === y, e === g || e === h)
 }

 function eT(e, t, n) {
  return eM(t, e === y, n ? e === g : e === h) || "Enter" === e || " " === e || "" === e
 }

 function eA(e, t, n) {
  let r = e === y;
  return eM(t, n ? e === g : e === h, r)
 }

 function eO(e, t, n, r) {
  let o = e === b;
  return "both" === t || "horizontal" === t && r && r > 1 ? "Escape" === e : eM(t, n ? e === h : e === g, o)
 }
 let eL = new Map([
   ["select", "listbox"],
   ["combobox", "listbox"],
   ["label", !1]
  ]),
  eD = e => e.replace(/[A-Z]+(?![a-z])|[A-Z]/g, (e, t) => (t ? "-" : "") + e.toLowerCase());

 function eP(e, t) {
  return "function" == typeof e ? e(t) : e
 }

 function eN(e, r) {
  void 0 === r && (r = {});
  let {
   open: o,
   elements: {
    floating: l
   }
  } = e, {
   duration: u = 250
  } = r, a = ("number" == typeof u ? u : u.close) || 0, [s, c] = t.useState("unmounted"), f = function(e, n) {
   let [r, o] = t.useState(e);
   return e && !r && o(!0), t.useEffect(() => {
    if (!e && r) {
     let e = setTimeout(() => o(!1), n);
     return () => clearTimeout(e)
    }
   }, [e, r, n]), r
  }(o, a);
  return f || "close" !== s || c("unmounted"), (0, n.D)(() => {
   if (l) {
    if (o) {
     c("initial");
     let e = requestAnimationFrame(() => {
      i.flushSync(() => {
       c("open")
      })
     });
     return () => {
      cancelAnimationFrame(e)
     }
    }
    c("close")
   }
  }, [o, l]), {
   isMounted: f,
   status: s
  }
 }

 function eF(e, t) {
  return {
   ...e,
   rects: {
    ...e.rects,
    floating: {
     ...e.rects.floating,
     height: t
    }
   }
  }
 }

 function eH(e, t) {
  let [n, r] = e, o = !1, l = t.length;
  for (let e = 0, i = l - 1; e < l; i = e++) {
   let [l, u] = t[e] || [0, 0], [a, s] = t[i] || [0, 0];
   u >= r != s >= r && n <= (a - l) * (r - u) / (s - u) + l && (o = !o)
  }
  return o
 }
 var eW = e.i(389542);
 e.s(["Composite", 0, k, "CompositeItem", 0, I, "FloatingArrow", 0, L, "FloatingDelayGroup", 0, function(e) {
  let {
   children: o,
   delay: l,
   timeoutMs: i = 0
  } = e, [u, a] = t.useReducer((e, t) => ({
   ...e,
   ...t
  }), {
   delay: l,
   timeoutMs: i,
   initialDelay: l,
   currentId: null,
   isInstantPhase: !1
  }), s = t.useRef(null), c = t.useCallback(e => {
   a({
    currentId: e
   })
  }, []);
  return (0, n.D)(() => {
   u.currentId ? null === s.current ? s.current = u.currentId : u.isInstantPhase || a({
    isInstantPhase: !0
   }) : (u.isInstantPhase && a({
    isInstantPhase: !1
   }), s.current = null)
  }, [u.currentId, u.isInstantPhase]), (0, r.jsx)(K.Provider, {
   value: t.useMemo(() => ({
    ...u,
    setState: a,
    setCurrentId: c
   }), [u, c]),
   children: o
  })
 }, "FloatingFocusManager", 0, function(e) {
  let {
   context: i,
   children: u,
   disabled: a = !1,
   order: s = ["content"],
   guards: c = !0,
   initialFocus: f = 0,
   returnFocus: d = !0,
   restoreFocus: m = !1,
   modal: v = !0,
   visuallyHiddenDismiss: p = !1,
   closeOnFocusOut: g = !0,
   outsideElementsInert: h = !1,
   getInsideElements: b = () => []
  } = e, {
   open: y,
   onOpenChange: w,
   events: E,
   dataRef: R,
   elements: {
    domReference: C,
    floating: x
   }
  } = i, k = (0, n.h)(() => {
   var e;
   return null == (e = R.current.floatingContext) ? void 0 : e.nodeId
  }), I = (0, n.h)(b), M = "number" == typeof f && f < 0, S = (0, n.a)(C) && M, T = "u" > typeof HTMLElement && "inert" in HTMLElement.prototype, A = !T || c, O = !A || T && h, L = (0, n.m)(s), D = (0, n.m)(f), P = (0, n.m)(d), N = H(), F = ea(), j = t.useRef(null), z = t.useRef(null), _ = t.useRef(!1), $ = t.useRef(!1), K = t.useRef(-1), B = t.useRef(-1), U = null != F, q = (0, n.G)(x), X = (0, n.h)(function(e) {
   return void 0 === e && (e = q), e ? (0, l.T)(e, (0, n.C)()) : []
  }), G = (0, n.h)(e => {
   let t = X(e);
   return L.current.map(e => C && "reference" === e ? C : q && "floating" === e ? q : t).filter(Boolean).flat()
  });
  t.useEffect(() => {
   if (a || !v) return;

   function e(e) {
    if ("Tab" === e.key) {
     (0, n.I)(q, (0, n.T)((0, n.O)(q))) && 0 === X().length && !S && (0, n.g)(e);
     let t = G(),
      r = (0, n.Z)(e);
     "reference" === L.current[0] && r === C && ((0, n.g)(e), e.shiftKey ? Y(t[t.length - 1]) : Y(t[1])), "floating" === L.current[1] && r === q && e.shiftKey && ((0, n.g)(e), Y(t[0]))
    }
   }
   let t = (0, n.O)(q);
   return t.addEventListener("keydown", e), () => {
    t.removeEventListener("keydown", e)
   }
  }, [a, C, q, v, L, S, X, G]), t.useEffect(() => {
   if (!a && x) return x.addEventListener("focusin", e), () => {
    x.removeEventListener("focusin", e)
   };

   function e(e) {
    let t = (0, n.Z)(e),
     r = X().indexOf(t); - 1 !== r && (K.current = r)
   }
  }, [a, x, X]), t.useEffect(() => {
   if (a || !g) return;

   function e() {
    $.current = !0, setTimeout(() => {
     $.current = !1
    })
   }

   function t(e) {
    let t = e.relatedTarget,
     r = e.currentTarget,
     l = (0, n.Z)(e);
    queueMicrotask(() => {
     let i = k(),
      u = !((0, n.I)(C, t) || (0, n.I)(x, t) || (0, n.I)(t, x) || (0, n.I)(null == F ? void 0 : F.portalNode, t) || null != t && t.hasAttribute(W("focus-guard")) || N && ((0, n.R)(N.nodesRef.current, i).find(e => {
       var r, o;
       return (0, n.I)(null == (r = e.context) ? void 0 : r.elements.floating, t) || (0, n.I)(null == (o = e.context) ? void 0 : o.elements.domReference, t)
      }) || (0, n.V)(N.nodesRef.current, i).find(e => {
       var r, o, l;
       return [null == (r = e.context) ? void 0 : r.elements.floating, (0, n.G)(null == (o = e.context) ? void 0 : o.elements.floating)].includes(t) || (null == (l = e.context) ? void 0 : l.elements.domReference) === t
      })));
     if (r === C && q && em(q, L), m && r !== C && !(null != l && l.isConnected) && (0, n.T)((0, n.O)(q)) === (0, n.O)(q).body) {
      (0, o.E)(q) && q.focus();
      let e = K.current,
       t = X(),
       n = t[e] || t[t.length - 1] || q;
      (0, o.E)(n) && n.focus()
     }
     if (R.current.insideReactTree) {
      R.current.insideReactTree = !1;
      return
     }(S || !v) && t && u && !$.current && t !== ed() && (_.current = !0, w(!1, e, "focus-out"))
    })
   }
   let r = !!(!N && F);

   function l() {
    V(B), R.current.insideReactTree = !0, B.current = window.setTimeout(() => {
     R.current.insideReactTree = !1
    })
   }
   if (x && (0, o.E)(C)) return C.addEventListener("focusout", t), C.addEventListener("pointerdown", e), x.addEventListener("focusout", t), r && x.addEventListener("focusout", l, !0), () => {
    C.removeEventListener("focusout", t), C.removeEventListener("pointerdown", e), x.removeEventListener("focusout", t), r && x.removeEventListener("focusout", l, !0)
   }
  }, [a, C, x, q, v, N, F, w, g, m, X, S, k, L, R]);
  let Z = t.useRef(null),
   J = t.useRef(null),
   Q = es([Z, null == F ? void 0 : F.beforeInsideRef]),
   ee = es([J, null == F ? void 0 : F.afterInsideRef]);

  function eo(e) {
   return !a && p && v ? (0, r.jsx)(ev, {
    ref: "start" === e ? j : z,
    onClick: e => w(!1, e.nativeEvent),
    children: "string" == typeof p ? p : "Dismiss"
   }) : null
  }
  t.useEffect(() => {
   var e, t;
   if (a || !x) return;
   let r = Array.from((null == F || null == (e = F.portalNode) ? void 0 : e.querySelectorAll("[" + W("portal") + "]")) || []),
    o = [x, null == (t = (N ? (0, n.V)(N.nodesRef.current, k()) : []).find(e => {
     var t;
     return (0, n.a)((null == (t = e.context) ? void 0 : t.elements.domReference) || null)
    })) || null == (t = t.context) ? void 0 : t.elements.domReference, ...r, ...I(), j.current, z.current, Z.current, J.current, null == F ? void 0 : F.beforeOutsideRef.current, null == F ? void 0 : F.afterOutsideRef.current, L.current.includes("reference") || S ? C : null].filter(e => null != e),
    l = v || S ? et(o, !O, O) : et(o);
   return () => {
    l()
   }
  }, [a, C, x, v, L, F, S, A, O, N, k, I]), (0, n.D)(() => {
   if (a || !(0, o.E)(q)) return;
   let e = (0, n.O)(q),
    t = (0, n.T)(e);
   queueMicrotask(() => {
    let e = G(q),
     r = D.current,
     o = ("number" == typeof r ? e[r] : r.current) || q,
     l = (0, n.I)(q, t);
    M || l || !y || Y(o, {
     preventScroll: o === q
    })
   })
  }, [a, y, q, M, G, D]), (0, n.D)(() => {
   var e;
   if (a || !q) return;
   let t = (0, n.O)(q);

   function r(e) {
    let {
     reason: t,
     event: r,
     nested: o
    } = e;
    if (["hover", "safe-polygon"].includes(t) && "mouseleave" === r.type && (_.current = !0), "outside-press" === t)
     if (o) _.current = !1;
     else if ((0, n.E)(r) || (0, n.$)(r)) _.current = !1;
    else {
     let e = !1;
     document.createElement("div").focus({
      get preventScroll() {
       return e = !0, !1
      }
     }), e ? _.current = !1 : _.current = !0
    }
   }
   e = (0, n.T)(t), ef(), e && "body" !== (0, o.A)(e) && (ec.push(new WeakRef(e)), ec.length > 20 && (ec = ec.slice(-20))), E.on("openchange", r);
   let i = t.createElement("span");
   return i.setAttribute("tabindex", "-1"), i.setAttribute("aria-hidden", "true"), Object.assign(i.style, en), U && C && C.insertAdjacentElement("afterend", i), () => {
    E.off("openchange", r);
    let e = (0, n.T)(t),
     u = (0, n.I)(x, e) || N && (0, n.R)(N.nodesRef.current, k(), !1).some(t => {
      var r;
      return (0, n.I)(null == (r = t.context) ? void 0 : r.elements.floating, e)
     }),
     a = function() {
      if ("boolean" == typeof P.current) {
       let e = C || ed();
       return e && e.isConnected ? e : i
      }
      return P.current.current || i
     }();
    queueMicrotask(() => {
     let r, s = (r = (0, n.C)(), (0, l.m)(a, r) ? a : (0, l.T)(a, r)[0] || a);
     P.current && !_.current && (0, o.E)(s) && (s === e || e === t.body || u) && s.focus({
      preventScroll: !0
     }), i.remove()
    })
   }
  }, [a, x, q, P, R, E, N, U, C, k]), t.useEffect(() => (queueMicrotask(() => {
   _.current = !1
  }), () => {
   queueMicrotask(ef)
  }), [a]), (0, n.D)(() => {
   if (!a && F) return F.setFocusManagerState({
    modal: v,
    closeOnFocusOut: g,
    open: y,
    onOpenChange: w,
    domReference: C
   }), () => {
    F.setFocusManagerState(null)
   }
  }, [a, F, v, y, w, g, C]), (0, n.D)(() => {
   a || q && em(q, L)
  }, [a, q, L]);
  let el = !a && A && (!v || !S) && (U || v);
  return (0, r.jsxs)(r.Fragment, {
   children: [el && (0, r.jsx)(er, {
    "data-type": "inside",
    ref: Q,
    onFocus: e => {
     if (v) {
      let e = G();
      Y("reference" === s[0] ? e[0] : e[e.length - 1])
     } else if (null != F && F.preserveTabOrder && F.portalNode)
      if (_.current = !1, (0, n.A)(e, F.portalNode)) {
       let e = (0, n.Q)(C);
       null == e || e.focus()
      } else {
       var t;
       null == (t = F.beforeOutsideRef.current) || t.focus()
      }
    }
   }), !S && eo("start"), u, eo("end"), el && (0, r.jsx)(er, {
    "data-type": "inside",
    ref: ee,
    onFocus: e => {
     if (v) Y(G()[0]);
     else if (null != F && F.preserveTabOrder && F.portalNode)
      if (g && (_.current = !0), (0, n.A)(e, F.portalNode)) {
       let e = (0, n.B)(C);
       null == e || e.focus()
      } else {
       var t;
       null == (t = F.afterOutsideRef.current) || t.focus()
      }
    }
   })]
  })
 }, "FloatingList", 0, d, "FloatingNode", 0, function(e) {
  let {
   children: n,
   id: o
  } = e, l = F();
  return (0, r.jsx)(P.Provider, {
   value: t.useMemo(() => ({
    id: o,
    parentId: l
   }), [o, l]),
   children: n
  })
 }, "FloatingOverlay", 0, eb, "FloatingPortal", 0, function(e) {
  let {
   children: o,
   id: l,
   root: u,
   preserveTabOrder: a = !0
  } = e, s = eu({
   id: l,
   root: u
  }), [c, f] = t.useState(null), d = t.useRef(null), m = t.useRef(null), v = t.useRef(null), p = t.useRef(null), g = null == c ? void 0 : c.modal, h = null == c ? void 0 : c.open, b = !!c && !c.modal && c.open && a && !!(u || s);
  return t.useEffect(() => {
   if (s && a && !g) return s.addEventListener("focusin", e, !0), s.addEventListener("focusout", e, !0), () => {
    s.removeEventListener("focusin", e, !0), s.removeEventListener("focusout", e, !0)
   };

   function e(e) {
    s && (0, n.A)(e) && ("focusin" === e.type ? n.d : n.r)(s)
   }
  }, [s, a, g]), t.useEffect(() => {
   !s || h || (0, n.d)(s)
  }, [h, s]), (0, r.jsxs)(el.Provider, {
   value: t.useMemo(() => ({
    preserveTabOrder: a,
    beforeOutsideRef: d,
    afterOutsideRef: m,
    beforeInsideRef: v,
    afterInsideRef: p,
    portalNode: s,
    setFocusManagerState: f
   }), [a, s]),
   children: [b && s && (0, r.jsx)(er, {
    "data-type": "outside",
    ref: d,
    onFocus: e => {
     if ((0, n.A)(e, s)) {
      var t;
      null == (t = v.current) || t.focus()
     } else {
      let e = c ? c.domReference : null,
       t = (0, n.B)(e);
      null == t || t.focus()
     }
    }
   }), b && s && (0, r.jsx)("span", {
    "aria-owns": s.id,
    style: eo
   }), s && i.createPortal(o, s), b && s && (0, r.jsx)(er, {
    "data-type": "outside",
    ref: m,
    onFocus: e => {
     if ((0, n.A)(e, s)) {
      var t;
      null == (t = p.current) || t.focus()
     } else {
      let t = c ? c.domReference : null,
       r = (0, n.Q)(t);
      null == r || r.focus(), (null == c ? void 0 : c.closeOnFocusOut) && (null == c || c.onOpenChange(!1, e.nativeEvent, "focus-out"))
     }
    }
   })]
  })
 }, "FloatingTree", 0, function(e) {
  let {
   children: n
  } = e, o = t.useRef([]), l = t.useCallback(e => {
   o.current = [...o.current, e]
  }, []), i = t.useCallback(e => {
   o.current = o.current.filter(t => t !== e)
  }, []), [u] = t.useState(() => D());
  return (0, r.jsx)(N.Provider, {
   value: t.useMemo(() => ({
    nodesRef: o,
    addNode: l,
    removeNode: i,
    events: u
   }), [l, i, u]),
   children: n
  })
 }, "NextFloatingDelayGroup", 0, function(e) {
  let {
   children: n,
   delay: o,
   timeoutMs: l = 0
  } = e, i = t.useRef(o), u = t.useRef(o), a = t.useRef(null), s = t.useRef(null), c = t.useRef(-1);
  return (0, r.jsx)(U.Provider, {
   value: t.useMemo(() => ({
    hasProvider: !0,
    delayRef: i,
    initialDelayRef: u,
    currentIdRef: a,
    timeoutMs: l,
    currentContextRef: s,
    timeoutIdRef: c
   }), [l]),
   children: n
  })
 }, "arrow", () => u.P, "autoPlacement", () => u.p, "autoUpdate", () => eW.n, "computePosition", () => eW.A, "detectOverflow", () => eW.k, "flip", () => u.x, "getOverflowAncestors", () => o.G, "hide", () => u.c, "inline", () => u.g, "inner", 0, e => ({
  name: "inner",
  options: e,
  async fn(t) {
   let {
    listRef: n,
    overflowRef: r,
    onFallbackChange: o,
    offset: l = 0,
    index: s = 0,
    minItemsVisible: c = 4,
    referenceOverflowThreshold: f = 0,
    scrollRef: d,
    ...m
   } = (0, a.h)(e, t), {
    rects: v,
    platform: p,
    elements: {
     floating: g
    }
   } = t, h = n.current[s], b = (null == d ? void 0 : d.current) || g, y = g.clientTop || b.clientTop, w = 0 !== g.clientTop, E = 0 !== b.clientTop, R = g === b;
   if (!h) return {};
   let C = {
     ...t,
     ...await (0, u.T)(-h.offsetTop - g.clientTop - v.reference.height / 2 - h.offsetHeight / 2 - l).fn(t)
    },
    x = await p.detectOverflow(eF(C, b.scrollHeight + y + g.clientTop), m),
    k = await p.detectOverflow(C, {
     ...m,
     elementContext: "reference"
    }),
    I = (0, a.y)(0, x.top),
    M = C.y + I,
    S = (b.scrollHeight > b.clientHeight ? e => e : a.H)((0, a.y)(0, b.scrollHeight + (w && R || E ? 2 * y : 0) - I - (0, a.y)(0, x.bottom)));
   if (b.style.maxHeight = S + "px", b.scrollTop = I, o) {
    let e = b.offsetHeight < h.offsetHeight * (0, a.u)(c, n.current.length) - 1 || k.top >= -f || k.bottom >= -f;
    i.flushSync(() => o(e))
   }
   return r && (r.current = await p.detectOverflow(eF({
    ...C,
    y: M
   }, b.offsetHeight + y + g.clientTop), m)), {
    y: M
   }
  }
 }), "limitShift", () => u.n, "offset", () => u.T, "platform", () => eW.q, "safePolygon", 0, function(e) {
  void 0 === e && (e = {});
  let {
   buffer: t = .5,
   blockPointerEvents: n = !1,
   requireIntent: r = !0
  } = e, l = {
   current: -1
  }, i = !1, u = null, a = null, s = "u" > typeof performance ? performance.now() : 0, c = e => {
   let {
    x: n,
    y: c,
    placement: f,
    elements: d,
    onClose: m,
    nodeId: v,
    tree: p
   } = e;
   return function(e) {
    function g() {
     V(l), m()
    }
    if (V(l), !d.domReference || !d.floating || null == f || null == n || null == c) return;
    let {
     clientX: h,
     clientY: b
    } = e, y = [h, b], w = "composedPath" in e ? e.composedPath()[0] : e.target, E = "mouseleave" === e.type, R = X(d.floating, w), C = X(d.domReference, w), x = d.domReference.getBoundingClientRect(), k = d.floating.getBoundingClientRect(), I = f.split("-")[0], M = n > k.right - k.width / 2, S = c > k.bottom - k.height / 2, T = y[0] >= x.x && y[0] <= x.x + x.width && y[1] >= x.y && y[1] <= x.y + x.height, A = k.width > x.width, O = k.height > x.height, L = (A ? x : k).left, D = (A ? x : k).right, P = (O ? x : k).top, N = (O ? x : k).bottom;
    if (R && (i = !0, !E)) return;
    if (C && (i = !1), C && !E) {
     i = !0;
     return
    }
    if (E && (0, o.m)(e.relatedTarget) && X(d.floating, e.relatedTarget) || p && function e(t, n, r) {
      return void 0 === r && (r = !0), t.filter(e => {
       var t;
       return e.parentId === n && (!r || (null == (t = e.context) ? void 0 : t.open))
      }).flatMap(n => [n, ...e(t, n.id, r)])
     }(p.nodesRef.current, v).length) return;
    if ("top" === I && c >= x.bottom - 1 || "bottom" === I && c <= x.top + 1 || "left" === I && n >= x.right - 1 || "right" === I && n <= x.left + 1) return g();
    let F = [];
    switch (I) {
     case "top":
      F = [
       [L, x.top + 1],
       [L, k.bottom - 1],
       [D, k.bottom - 1],
       [D, x.top + 1]
      ];
      break;
     case "bottom":
      F = [
       [L, k.top + 1],
       [L, x.bottom - 1],
       [D, x.bottom - 1],
       [D, k.top + 1]
      ];
      break;
     case "left":
      F = [
       [k.right - 1, N],
       [k.right - 1, P],
       [x.left + 1, P],
       [x.left + 1, N]
      ];
      break;
     case "right":
      F = [
       [x.right - 1, N],
       [x.right - 1, P],
       [k.left + 1, P],
       [k.left + 1, N]
      ]
    }
    if (!eH([h, b], F)) {
     if (i && !T) return g();
     if (!E && r) {
      let t = function(e, t) {
       let n = performance.now(),
        r = n - s;
       if (null === u || null === a || 0 === r) return u = e, a = t, s = n, null;
       let o = e - u,
        l = t - a,
        i = Math.sqrt(o * o + l * l);
       return u = e, a = t, s = n, i / r
      }(e.clientX, e.clientY);
      if (null !== t && t < .1) return g()
     }
     eH([h, b], function(e) {
      let [n, r] = e;
      switch (I) {
       case "top": {
        let e = [
         [k.left, M || A ? k.bottom - t : k.top],
         [k.right, M ? A ? k.bottom - t : k.top : k.bottom - t]
        ];
        return [
         [A ? n + t / 2 : M ? n + 4 * t : n - 4 * t, r + t + 1],
         [A ? n - t / 2 : M ? n + 4 * t : n - 4 * t, r + t + 1], ...e
        ]
       }
       case "bottom": {
        let e = [
         [k.left, M || A ? k.top + t : k.bottom],
         [k.right, M ? A ? k.top + t : k.bottom : k.top + t]
        ];
        return [
         [A ? n + t / 2 : M ? n + 4 * t : n - 4 * t, r - t],
         [A ? n - t / 2 : M ? n + 4 * t : n - 4 * t, r - t], ...e
        ]
       }
       case "left":
        return [
         [S || O ? k.right - t : k.left, k.top],
         [S ? O ? k.right - t : k.left : k.right - t, k.bottom],
         [n + t + 1, O ? r + t / 2 : S ? r + 4 * t : r - 4 * t],
         [n + t + 1, O ? r - t / 2 : S ? r + 4 * t : r - 4 * t]
        ];
       case "right": {
        let e = [
         [S || O ? k.left + t : k.right, k.top],
         [S ? O ? k.left + t : k.right : k.left + t, k.bottom]
        ];
        return [
         [n - t, O ? r + t / 2 : S ? r + 4 * t : r - 4 * t],
         [n - t, O ? r - t / 2 : S ? r + 4 * t : r - 4 * t], ...e
        ]
       }
      }
     }([n, c])) ? !i && r && (l.current = window.setTimeout(g, 40)) : g()
    }
   }
  };
  return c.__options = {
   blockPointerEvents: n
  }, c
 }, "shift", () => u.e, "size", () => u.o, "useClick", 0, function(e, r) {
  void 0 === r && (r = {});
  let {
   open: l,
   onOpenChange: i,
   dataRef: u,
   elements: {
    domReference: a
   }
  } = e, {
   enabled: s = !0,
   event: c = "click",
   toggle: f = !0,
   ignoreMouse: d = !1,
   keyboardHandlers: m = !0,
   stickIfOpen: v = !0
  } = r, p = t.useRef(), g = t.useRef(!1), h = t.useMemo(() => ({
   onPointerDown(e) {
    p.current = e.pointerType
   },
   onMouseDown(e) {
    let t = p.current;
    0 !== e.button || "click" === c || (0, n.L)(t, !0) && d || (l && f && (!u.current.openEvent || !v || "mousedown" === u.current.openEvent.type) ? i(!1, e.nativeEvent, "click") : (e.preventDefault(), i(!0, e.nativeEvent, "click")))
   },
   onClick(e) {
    let t = p.current;
    if ("mousedown" === c && p.current) {
     p.current = void 0;
     return
    }(0, n.L)(t, !0) && d || (l && f && (!u.current.openEvent || !v || "click" === u.current.openEvent.type) ? i(!1, e.nativeEvent, "click") : i(!0, e.nativeEvent, "click"))
   },
   onKeyDown(e) {
    p.current = void 0, !(e.defaultPrevented || !m || ey(e)) && (" " !== e.key || (0, n.b)(a) || (e.preventDefault(), g.current = !0), (0, o.E)(e.target) && "A" === e.target.tagName || "Enter" !== e.key || (l && f ? i(!1, e.nativeEvent, "click") : i(!0, e.nativeEvent, "click")))
   },
   onKeyUp(e) {
    !(e.defaultPrevented || !m || ey(e) || (0, n.b)(a)) && " " === e.key && g.current && (g.current = !1, l && f ? i(!1, e.nativeEvent, "click") : i(!0, e.nativeEvent, "click"))
   }
  }), [u, a, c, d, m, i, l, v, f]);
  return t.useMemo(() => s ? {
   reference: h
  } : {}, [s, h])
 }, "useClientPoint", 0, function(e, r) {
  void 0 === r && (r = {});
  let {
   open: l,
   dataRef: i,
   elements: {
    floating: u,
    domReference: a
   },
   refs: s
  } = e, {
   enabled: c = !0,
   axis: f = "both",
   x: d = null,
   y: m = null
  } = r, v = t.useRef(!1), p = t.useRef(null), [g, h] = t.useState(), [b, y] = t.useState([]), w = (0, n.h)((e, t) => {
   if (!v.current && (!i.current.openEvent || ew(i.current.openEvent))) {
    var n;
    let r, o, l;
    s.setPositionReference((n = {
     x: e,
     y: t,
     axis: f,
     dataRef: i,
     pointerType: g
    }, r = null, o = null, l = !1, {
     contextElement: a || void 0,
     getBoundingClientRect() {
      var e;
      let t = (null == a ? void 0 : a.getBoundingClientRect()) || {
        width: 0,
        height: 0,
        x: 0,
        y: 0
       },
       i = "x" === n.axis || "both" === n.axis,
       u = "y" === n.axis || "both" === n.axis,
       s = ["mouseenter", "mousemove"].includes((null == (e = n.dataRef.current.openEvent) ? void 0 : e.type) || "") && "touch" !== n.pointerType,
       c = t.width,
       f = t.height,
       d = t.x,
       m = t.y;
      return null == r && n.x && i && (r = t.x - n.x), null == o && n.y && u && (o = t.y - n.y), d -= r || 0, m -= o || 0, c = 0, f = 0, !l || s ? (c = "y" === n.axis ? t.width : 0, f = "x" === n.axis ? t.height : 0, d = i && null != n.x ? n.x : d, m = u && null != n.y ? n.y : m) : l && !s && (f = "x" === n.axis ? t.height : f, c = "y" === n.axis ? t.width : c), l = !0, {
       width: c,
       height: f,
       x: d,
       y: m,
       top: m,
       right: d + c,
       bottom: m + f,
       left: d
      }
     }
    }))
   }
  }), E = (0, n.h)(e => {
   null == d && null == m && (l ? p.current || y([]) : w(e.clientX, e.clientY))
  }), R = (0, n.L)(g) ? u : l, C = t.useCallback(() => {
   if (!R || !c || null != d || null != m) return;
   let e = (0, o.K)(u);

   function t(r) {
    let o = (0, n.Z)(r);
    (0, n.I)(u, o) ? (e.removeEventListener("mousemove", t), p.current = null) : w(r.clientX, r.clientY)
   }
   if (!i.current.openEvent || ew(i.current.openEvent)) {
    e.addEventListener("mousemove", t);
    let n = () => {
     e.removeEventListener("mousemove", t), p.current = null
    };
    return p.current = n, n
   }
   s.setPositionReference(a)
  }, [R, c, d, m, u, i, s, a, w]);
  t.useEffect(() => C(), [C, b]), t.useEffect(() => {
   c && !u && (v.current = !1)
  }, [c, u]), t.useEffect(() => {
   !c && l && (v.current = !0)
  }, [c, l]), (0, n.D)(() => {
   c && (null != d || null != m) && (v.current = !1, w(d, m))
  }, [c, d, m, w]);
  let x = t.useMemo(() => {
   function e(e) {
    let {
     pointerType: t
    } = e;
    h(t)
   }
   return {
    onPointerDown: e,
    onPointerEnter: e,
    onMouseMove: E,
    onMouseEnter: E
   }
  }, [E]);
  return t.useMemo(() => c ? {
   reference: x
  } : {}, [c, x])
 }, "useDelayGroup", 0, function(e, t) {
  void 0 === t && (t = {});
  let {
   open: r,
   onOpenChange: o,
   floatingId: l
  } = e, {
   id: i,
   enabled: u = !0
  } = t, a = null != i ? i : l, s = B(), {
   currentId: c,
   setCurrentId: f,
   initialDelay: d,
   setState: m,
   timeoutMs: v
  } = s;
  return (0, n.D)(() => {
   !u || c && (m({
    delay: {
     open: 1,
     close: z(d, "close")
    }
   }), c !== a && o(!1))
  }, [u, a, o, m, c, d]), (0, n.D)(() => {
   function e() {
    o(!1), m({
     delay: d,
     currentId: null
    })
   }
   if (u && c && !r && c === a) {
    if (v) {
     let t = window.setTimeout(e, v);
     return () => {
      clearTimeout(t)
     }
    }
    e()
   }
  }, [u, r, m, c, a, o, d, v]), (0, n.D)(() => {
   !u || f !== $ && r && f(a)
  }, [u, r, f, a]), s
 }, "useDelayGroupContext", 0, B, "useDismiss", 0, function(e, r) {
  void 0 === r && (r = {});
  let {
   open: l,
   onOpenChange: i,
   elements: u,
   dataRef: a
  } = e, {
   enabled: s = !0,
   escapeKey: c = !0,
   outsidePress: f = !0,
   outsidePressEvent: d = "pointerdown",
   referencePress: m = !1,
   referencePressEvent: v = "pointerdown",
   ancestorScroll: p = !1,
   bubbles: g,
   capture: h
  } = r, b = H(), y = (0, n.h)("function" == typeof f ? f : () => !1), w = "function" == typeof f ? y : f, E = t.useRef(!1), {
   escapeKey: R,
   outsidePress: C
  } = eC(g), {
   escapeKey: x,
   outsidePress: k
  } = eC(h), I = t.useRef(!1), M = (0, n.h)(e => {
   var t;
   if (!l || !s || !c || "Escape" !== e.key || I.current) return;
   let r = null == (t = a.current.floatingContext) ? void 0 : t.nodeId,
    o = b ? (0, n.R)(b.nodesRef.current, r) : [];
   if (!R && (e.stopPropagation(), o.length > 0)) {
    let e = !0;
    if (o.forEach(t => {
      var n;
      if (null != (n = t.context) && n.open && !t.context.dataRef.current.__escapeKeyBubbles) {
       e = !1;
       return
      }
     }), !e) return
   }
   i(!1, (0, n.S)(e) ? e.nativeEvent : e, "escape-key")
  }), S = (0, n.h)(e => {
   var t;
   let r = () => {
    var t;
    M(e), null == (t = (0, n.Z)(e)) || t.removeEventListener("keydown", r)
   };
   null == (t = (0, n.Z)(e)) || t.addEventListener("keydown", r)
  }), T = (0, n.h)(e => {
   var t;
   let r = a.current.insideReactTree;
   a.current.insideReactTree = !1;
   let l = E.current;
   if (E.current = !1, "click" === d && l || r || "function" == typeof w && !w(e)) return;
   let s = (0, n.Z)(e),
    c = "[" + W("inert") + "]",
    f = (0, n.O)(u.floating).querySelectorAll(c),
    m = (0, o.m)(s) ? s : null;
   for (; m && !(0, o.Z)(m);) {
    let e = (0, o.J)(m);
    if ((0, o.Z)(e) || !(0, o.m)(e)) break;
    m = e
   }
   if (f.length && (0, o.m)(s) && !(0, n.Y)(s) && !(0, n.I)(s, u.floating) && Array.from(f).every(e => !(0, n.I)(m, e))) return;
   if ((0, o.E)(s) && L) {
    let t = (0, o.Z)(s),
     n = (0, o.X)(s),
     r = /auto|scroll/,
     l = t || r.test(n.overflowX),
     i = t || r.test(n.overflowY),
     u = l && s.clientWidth > 0 && s.scrollWidth > s.clientWidth,
     a = i && s.clientHeight > 0 && s.scrollHeight > s.clientHeight,
     c = "rtl" === n.direction,
     f = a && (c ? e.offsetX <= s.offsetWidth - s.clientWidth : e.offsetX > s.clientWidth),
     d = u && e.offsetY > s.clientHeight;
    if (f || d) return
   }
   let v = null == (t = a.current.floatingContext) ? void 0 : t.nodeId,
    p = b && (0, n.R)(b.nodesRef.current, v).some(t => {
     var r;
     return (0, n.X)(e, null == (r = t.context) ? void 0 : r.elements.floating)
    });
   if ((0, n.X)(e, u.floating) || (0, n.X)(e, u.domReference) || p) return;
   let g = b ? (0, n.R)(b.nodesRef.current, v) : [];
   if (g.length > 0) {
    let e = !0;
    if (g.forEach(t => {
      var n;
      if (null != (n = t.context) && n.open && !t.context.dataRef.current.__outsidePressBubbles) {
       e = !1;
       return
      }
     }), !e) return
   }
   i(!1, e, "outside-press")
  }), A = (0, n.h)(e => {
   var t;
   let r = () => {
    var t;
    T(e), null == (t = (0, n.Z)(e)) || t.removeEventListener(d, r)
   };
   null == (t = (0, n.Z)(e)) || t.addEventListener(d, r)
  });
  t.useEffect(() => {
   if (!l || !s) return;
   a.current.__escapeKeyBubbles = R, a.current.__outsidePressBubbles = C;
   let e = -1;

   function t(e) {
    i(!1, e, "ancestor-scroll")
   }

   function r() {
    window.clearTimeout(e), I.current = !0
   }

   function f() {
    e = window.setTimeout(() => {
     I.current = !1
    }, 5 * !!(0, o.i)())
   }
   let m = (0, n.O)(u.floating);
   c && (m.addEventListener("keydown", x ? S : M, x), m.addEventListener("compositionstart", r), m.addEventListener("compositionend", f)), w && m.addEventListener(d, k ? A : T, k);
   let v = [];
   return p && ((0, o.m)(u.domReference) && (v = (0, o.G)(u.domReference)), (0, o.m)(u.floating) && (v = v.concat((0, o.G)(u.floating))), !(0, o.m)(u.reference) && u.reference && u.reference.contextElement && (v = v.concat((0, o.G)(u.reference.contextElement)))), (v = v.filter(e => {
    var t;
    return e !== (null == (t = m.defaultView) ? void 0 : t.visualViewport)
   })).forEach(e => {
    e.addEventListener("scroll", t, {
     passive: !0
    })
   }), () => {
    c && (m.removeEventListener("keydown", x ? S : M, x), m.removeEventListener("compositionstart", r), m.removeEventListener("compositionend", f)), w && m.removeEventListener(d, k ? A : T, k), v.forEach(e => {
     e.removeEventListener("scroll", t)
    }), window.clearTimeout(e)
   }
  }, [a, u, c, w, d, l, i, p, s, R, C, M, x, S, T, k, A]), t.useEffect(() => {
   a.current.insideReactTree = !1
  }, [a, w, d]);
  let O = t.useMemo(() => ({
    onKeyDown: M,
    ...m && {
     [eE[v]]: e => {
      i(!1, e.nativeEvent, "reference-press")
     },
     ..."click" !== v && {
      onClick(e) {
       i(!1, e.nativeEvent, "reference-press")
      }
     }
    }
   }), [M, i, m, v]),
   L = t.useMemo(() => {
    function e(e) {
     0 === e.button && (E.current = !0)
    }
    return {
     onKeyDown: M,
     onMouseDown: e,
     onMouseUp: e,
     [eR[d]]: () => {
      a.current.insideReactTree = !0
     }
    }
   }, [M, d, a]);
  return t.useMemo(() => s ? {
   reference: O,
   floating: L
  } : {}, [s, O, L])
 }, "useFloating", 0, function(e) {
  void 0 === e && (e = {});
  let {
   nodeId: r
  } = e, l = ex({
   ...e,
   elements: {
    reference: null,
    floating: null,
    ...e.elements
   }
  }), i = e.rootContext || l, a = i.elements, [s, c] = t.useState(null), [f, d] = t.useState(null), m = (null == a ? void 0 : a.domReference) || s, v = t.useRef(null), p = H();
  (0, n.D)(() => {
   m && (v.current = m)
  }, [m]);
  let g = (0, u.E)({
    ...e,
    elements: {
     ...a,
     ...f && {
      reference: f
     }
    }
   }),
   h = t.useCallback(e => {
    let t = (0, o.m)(e) ? {
     getBoundingClientRect: () => e.getBoundingClientRect(),
     getClientRects: () => e.getClientRects(),
     contextElement: e
    } : e;
    d(t), g.refs.setReference(t)
   }, [g.refs]),
   b = t.useCallback(e => {
    ((0, o.m)(e) || null === e) && (v.current = e, c(e)), ((0, o.m)(g.refs.reference.current) || null === g.refs.reference.current || null !== e && !(0, o.m)(e)) && g.refs.setReference(e)
   }, [g.refs]),
   y = t.useMemo(() => ({
    ...g.refs,
    setReference: b,
    setPositionReference: h,
    domReference: v
   }), [g.refs, b, h]),
   w = t.useMemo(() => ({
    ...g.elements,
    domReference: m
   }), [g.elements, m]),
   E = t.useMemo(() => ({
    ...g,
    ...i,
    refs: y,
    elements: w,
    nodeId: r
   }), [g, y, w, r, i]);
  return (0, n.D)(() => {
   i.dataRef.current.floatingContext = E;
   let e = null == p ? void 0 : p.nodesRef.current.find(e => e.id === r);
   e && (e.context = E)
  }), t.useMemo(() => ({
   ...g,
   context: E,
   refs: y,
   elements: w
  }), [g, y, w, E])
 }, "useFloatingNodeId", 0, function(e) {
  let t = O(),
   r = H(),
   o = F(),
   l = e || o;
  return (0, n.D)(() => {
   if (!t) return;
   let e = {
    id: t,
    parentId: l
   };
   return null == r || r.addNode(e), () => {
    null == r || r.removeNode(e)
   }
  }, [r, t, l]), t
 }, "useFloatingParentNodeId", 0, F, "useFloatingPortalNode", 0, eu, "useFloatingRootContext", 0, ex, "useFloatingTree", 0, H, "useFocus", 0, function(e, r) {
  void 0 === r && (r = {});
  let {
   open: l,
   onOpenChange: i,
   events: u,
   dataRef: a,
   elements: s
  } = e, {
   enabled: c = !0,
   visibleOnly: f = !0
  } = r, d = t.useRef(!1), m = t.useRef(-1), v = t.useRef(!0);
  t.useEffect(() => {
   if (!c) return;
   let e = (0, o.K)(s.domReference);

   function t() {
    !l && (0, o.E)(s.domReference) && s.domReference === (0, n.T)((0, n.O)(s.domReference)) && (d.current = !0)
   }

   function r() {
    v.current = !0
   }

   function i() {
    v.current = !1
   }
   return e.addEventListener("blur", t), ek() && (e.addEventListener("keydown", r, !0), e.addEventListener("pointerdown", i, !0)), () => {
    e.removeEventListener("blur", t), ek() && (e.removeEventListener("keydown", r, !0), e.removeEventListener("pointerdown", i, !0))
   }
  }, [s.domReference, l, c]), t.useEffect(() => {
   if (c) return u.on("openchange", e), () => {
    u.off("openchange", e)
   };

   function e(e) {
    let {
     reason: t
    } = e;
    ("reference-press" === t || "escape-key" === t) && (d.current = !0)
   }
  }, [u, c]), t.useEffect(() => () => {
   V(m)
  }, []);
  let p = t.useMemo(() => ({
   onMouseLeave() {
    d.current = !1
   },
   onFocus(e) {
    if (d.current) return;
    let t = (0, n.Z)(e.nativeEvent);
    if (f && (0, o.m)(t)) {
     if (ek() && !e.relatedTarget) {
      if (!v.current && !(0, n.b)(t)) return
     } else if (!(0, n.f)(t)) return
    }
    i(!0, e.nativeEvent, "focus")
   },
   onBlur(e) {
    d.current = !1;
    let t = e.relatedTarget,
     r = e.nativeEvent,
     l = (0, o.m)(t) && t.hasAttribute(W("focus-guard")) && "outside" === t.getAttribute("data-type");
    m.current = window.setTimeout(() => {
     var e;
     let o = (0, n.T)(s.domReference ? s.domReference.ownerDocument : document);
     !t && o === s.domReference || (0, n.I)(null == (e = a.current.floatingContext) ? void 0 : e.refs.floating.current, o) || (0, n.I)(s.domReference, o) || l || i(!1, r, "focus")
    })
   }
  }), [a, s.domReference, i, f]);
  return t.useMemo(() => c ? {
   reference: p
  } : {}, [c, p])
 }, "useHover", 0, function(e, r) {
  void 0 === r && (r = {});
  let {
   open: l,
   onOpenChange: i,
   dataRef: u,
   events: a,
   elements: s
  } = e, {
   enabled: c = !0,
   delay: f = 0,
   handleClose: d = null,
   mouseOnly: m = !1,
   restMs: v = 0,
   move: p = !0
  } = r, g = H(), h = F(), b = (0, n.m)(d), y = (0, n.m)(f), w = (0, n.m)(l), E = (0, n.m)(v), R = t.useRef(), C = t.useRef(-1), x = t.useRef(), k = t.useRef(-1), I = t.useRef(!0), M = t.useRef(!1), S = t.useRef(() => {}), T = t.useRef(!1), A = (0, n.h)(() => {
   var e;
   let t = null == (e = u.current.openEvent) ? void 0 : e.type;
   return (null == t ? void 0 : t.includes("mouse")) && "mousedown" !== t
  });
  t.useEffect(() => {
   if (c) return a.on("openchange", e), () => {
    a.off("openchange", e)
   };

   function e(e) {
    let {
     open: t
    } = e;
    t || (V(C), V(k), I.current = !0, T.current = !1)
   }
  }, [c, a]), t.useEffect(() => {
   if (!c || !b.current || !l) return;

   function e(e) {
    A() && i(!1, e, "hover")
   }
   let t = (0, n.O)(s.floating).documentElement;
   return t.addEventListener("mouseleave", e), () => {
    t.removeEventListener("mouseleave", e)
   }
  }, [s.floating, l, i, c, b, A]);
  let O = t.useCallback(function(e, t, n) {
    void 0 === t && (t = !0), void 0 === n && (n = "hover");
    let r = z(y.current, "close", R.current);
    r && !x.current ? (V(C), C.current = window.setTimeout(() => i(!1, e, n), r)) : t && (V(C), i(!1, e, n))
   }, [y, i]),
   L = (0, n.h)(() => {
    S.current(), x.current = void 0
   }),
   D = (0, n.h)(() => {
    if (M.current) {
     let e = (0, n.O)(s.floating).body;
     e.style.pointerEvents = "", e.removeAttribute(j), M.current = !1
    }
   }),
   P = (0, n.h)(() => !!u.current.openEvent && ["click", "mousedown"].includes(u.current.openEvent.type));
  t.useEffect(() => {
   if (c && (0, o.m)(s.domReference)) {
    let n = s.domReference,
     o = s.floating;
    return l && n.addEventListener("mouseleave", r), p && n.addEventListener("mousemove", e, {
     once: !0
    }), n.addEventListener("mouseenter", e), n.addEventListener("mouseleave", t), o && (o.addEventListener("mouseleave", r), o.addEventListener("mouseenter", a), o.addEventListener("mouseleave", f)), () => {
     l && n.removeEventListener("mouseleave", r), p && n.removeEventListener("mousemove", e), n.removeEventListener("mouseenter", e), n.removeEventListener("mouseleave", t), o && (o.removeEventListener("mouseleave", r), o.removeEventListener("mouseenter", a), o.removeEventListener("mouseleave", f))
    }
   }

   function e(e) {
    if (V(C), I.current = !1, m && !(0, n.L)(R.current) || _(E.current) > 0 && !z(y.current, "open")) return;
    let t = z(y.current, "open", R.current);
    t ? C.current = window.setTimeout(() => {
     w.current || i(!0, e, "hover")
    }, t) : l || i(!0, e, "hover")
   }

   function t(e) {
    if (P()) return void D();
    S.current();
    let t = (0, n.O)(s.floating);
    if (V(k), T.current = !1, b.current && u.current.floatingContext) {
     l || V(C), x.current = b.current({
      ...u.current.floatingContext,
      tree: g,
      x: e.clientX,
      y: e.clientY,
      onClose() {
       D(), L(), P() || O(e, !0, "safe-polygon")
      }
     });
     let n = x.current;
     t.addEventListener("mousemove", n), S.current = () => {
      t.removeEventListener("mousemove", n)
     };
     return
    }
    "touch" === R.current && (0, n.I)(s.floating, e.relatedTarget) || O(e)
   }

   function r(e) {
    P() || u.current.floatingContext && (null == b.current || b.current({
     ...u.current.floatingContext,
     tree: g,
     x: e.clientX,
     y: e.clientY,
     onClose() {
      D(), L(), P() || O(e)
     }
    })(e))
   }

   function a() {
    V(C)
   }

   function f(e) {
    P() || O(e, !1)
   }
  }, [s, c, e, m, p, O, L, D, i, l, w, g, y, b, u, P, E]), (0, n.D)(() => {
   var e, t;
   if (c && l && null != (e = b.current) && null != (e = e.__options) && e.blockPointerEvents && A()) {
    M.current = !0;
    let e = s.floating;
    if ((0, o.m)(s.domReference) && e) {
     let r = (0, n.O)(s.floating).body;
     r.setAttribute(j, "");
     let o = s.domReference,
      l = null == g || null == (t = g.nodesRef.current.find(e => e.id === h)) || null == (t = t.context) ? void 0 : t.elements.floating;
     return l && (l.style.pointerEvents = ""), r.style.pointerEvents = "none", o.style.pointerEvents = "auto", e.style.pointerEvents = "auto", () => {
      r.style.pointerEvents = "", o.style.pointerEvents = "", e.style.pointerEvents = ""
     }
    }
   }
  }, [c, l, h, s, g, b, A]), (0, n.D)(() => {
   l || (R.current = void 0, T.current = !1, L(), D())
  }, [l, L, D]), t.useEffect(() => () => {
   L(), V(C), V(k), D()
  }, [c, s.domReference, L, D]);
  let N = t.useMemo(() => {
   function e(e) {
    R.current = e.pointerType
   }
   return {
    onPointerDown: e,
    onPointerEnter: e,
    onMouseMove(e) {
     let {
      nativeEvent: t
     } = e;

     function r() {
      I.current || w.current || i(!0, t, "hover")
     }
     m && !(0, n.L)(R.current) || l || 0 === _(E.current) || T.current && e.movementX ** 2 + e.movementY ** 2 < 2 || (V(k), "touch" === R.current ? r() : (T.current = !0, k.current = window.setTimeout(r, _(E.current))))
    }
   }
  }, [m, i, l, w, E]);
  return t.useMemo(() => c ? {
   reference: N
  } : {}, [c, N])
 }, "useId", 0, O, "useInnerOffset", 0, function(e, r) {
  let {
   open: o,
   elements: l
  } = e, {
   enabled: u = !0,
   overflowRef: a,
   scrollRef: s,
   onChange: c
  } = r, f = (0, n.h)(c), d = t.useRef(!1), m = t.useRef(null), v = t.useRef(null);
  t.useEffect(() => {
   if (!u) return;

   function e(e) {
    if (e.ctrlKey || !t || null == a.current) return;
    let r = e.deltaY,
     o = a.current.top >= -.5,
     l = a.current.bottom >= -.5,
     u = t.scrollHeight - t.clientHeight,
     s = r < 0 ? -1 : 1,
     c = r < 0 ? "max" : "min";
    !(t.scrollHeight <= t.clientHeight) && (!o && r > 0 || !l && r < 0 ? (e.preventDefault(), i.flushSync(() => {
     f(e => e + Math[c](r, u * s))
    })) : /firefox/i.test((0, n.M)()) && (t.scrollTop += r))
   }
   let t = (null == s ? void 0 : s.current) || l.floating;
   if (o && t) return t.addEventListener("wheel", e), requestAnimationFrame(() => {
    m.current = t.scrollTop, null != a.current && (v.current = {
     ...a.current
    })
   }), () => {
    m.current = null, v.current = null, t.removeEventListener("wheel", e)
   }
  }, [u, o, l.floating, a, s, f]);
  let p = t.useMemo(() => ({
   onKeyDown() {
    d.current = !0
   },
   onWheel() {
    d.current = !1
   },
   onPointerMove() {
    d.current = !1
   },
   onScroll() {
    let e = (null == s ? void 0 : s.current) || l.floating;
    if (a.current && e && d.current) {
     if (null !== m.current) {
      let t = e.scrollTop - m.current;
      (a.current.bottom < -.5 && t < -1 || a.current.top < -.5 && t > 1) && i.flushSync(() => f(e => e + t))
     }
     requestAnimationFrame(() => {
      m.current = e.scrollTop
     })
    }
   }
  }), [l.floating, f, a, s]);
  return t.useMemo(() => u ? {
   floating: p
  } : {}, [u, p])
 }, "useInteractions", 0, function(e) {
  void 0 === e && (e = []);
  let n = e.map(e => null == e ? void 0 : e.reference),
   r = e.map(e => null == e ? void 0 : e.floating),
   o = e.map(e => null == e ? void 0 : e.item),
   l = t.useCallback(t => eI(t, e, "reference"), n),
   i = t.useCallback(t => eI(t, e, "floating"), r),
   u = t.useCallback(t => eI(t, e, "item"), o);
  return t.useMemo(() => ({
   getReferenceProps: l,
   getFloatingProps: i,
   getItemProps: u
  }), [l, i, u])
 }, "useListItem", 0, m, "useListNavigation", 0, function(e, r) {
  let {
   open: l,
   onOpenChange: i,
   elements: u,
   floatingId: a
  } = e, {
   listRef: s,
   activeIndex: c,
   onNavigate: f = () => {},
   enabled: d = !0,
   selectedIndex: m = null,
   allowEscape: v = !1,
   loop: p = !1,
   nested: b = !1,
   rtl: w = !1,
   virtual: E = !1,
   focusItemOnOpen: R = "auto",
   focusItemOnHover: C = !0,
   openOnArrowKeyDown: x = !0,
   disabledIndices: k,
   orientation: I = "vertical",
   parentOrientation: M,
   cols: S = 1,
   scrollItemIntoView: T = !0,
   virtualItemRef: A,
   itemSizes: O,
   dense: L = !1
  } = r, D = (0, n.G)(u.floating), P = (0, n.m)(D), N = F(), W = H();
  (0, n.D)(() => {
   e.dataRef.current.orientation = I
  }, [e, I]);
  let V = (0, n.h)(() => {
    f(-1 === _.current ? null : _.current)
   }),
   j = (0, n.a)(u.domReference),
   z = t.useRef(R),
   _ = t.useRef(null != m ? m : -1),
   $ = t.useRef(null),
   K = t.useRef(!0),
   B = t.useRef(V),
   U = t.useRef(!!u.floating),
   q = t.useRef(l),
   X = t.useRef(!1),
   G = t.useRef(!1),
   Z = (0, n.m)(k),
   J = (0, n.m)(l),
   Q = (0, n.m)(T),
   ee = (0, n.m)(m),
   [et, en] = t.useState(),
   [er, eo] = t.useState(),
   el = (0, n.h)(() => {
    function e(e) {
     if (E) {
      var t;
      null != (t = e.id) && t.endsWith("-fui-option") && (e.id = a + "-" + Math.random().toString(16).slice(2, 10)), en(e.id), null == W || W.events.emit("virtualfocus", e), A && (A.current = e)
     } else Y(e, {
      sync: X.current,
      preventScroll: !0
     })
    }
    let t = s.current[_.current],
     n = G.current;
    t && e(t), (X.current ? e => e() : requestAnimationFrame)(() => {
     let r = s.current[_.current] || t;
     if (!r) return;
     t || e(r);
     let o = Q.current;
     o && eu && (n || !K.current) && (null == r.scrollIntoView || r.scrollIntoView("boolean" == typeof o ? {
      block: "nearest",
      inline: "nearest"
     } : o))
    })
   });
  (0, n.D)(() => {
   d && (l && u.floating ? z.current && null != m && (G.current = !0, _.current = m, V()) : U.current && (_.current = -1, B.current()))
  }, [d, l, u.floating, m, V]), (0, n.D)(() => {
   if (d && l && u.floating)
    if (null == c) {
     if (X.current = !1, null != ee.current) return;
     if (U.current && (_.current = -1, el()), (!q.current || !U.current) && z.current && (null != $.current || !0 === z.current && null == $.current)) {
      let e = 0,
       t = () => {
        null == s.current[0] ? (e < 2 && (e ? requestAnimationFrame : queueMicrotask)(t), e++) : (_.current = null == $.current || eT($.current, I, w) || b ? (0, n.J)(s, Z.current) : (0, n._)(s, Z.current), $.current = null, V())
       };
      t()
     }
    } else(0, n.c)(s, c) || (_.current = c, el(), G.current = !1)
  }, [d, l, u.floating, c, ee, b, s, I, w, V, el, Z]), (0, n.D)(() => {
   var e;
   if (!d || u.floating || !W || E || !U.current) return;
   let t = W.nodesRef.current,
    r = null == (e = t.find(e => e.id === N)) || null == (e = e.context) ? void 0 : e.elements.floating,
    o = (0, n.T)((0, n.O)(u.floating)),
    l = t.some(e => e.context && (0, n.I)(e.context.elements.floating, o));
   r && !l && K.current && r.focus({
    preventScroll: !0
   })
  }, [d, u.floating, W, N, E]), (0, n.D)(() => {
   if (d && W && E && !N) return W.events.on("virtualfocus", e), () => {
    W.events.off("virtualfocus", e)
   };

   function e(e) {
    eo(e.id), A && (A.current = e)
   }
  }, [d, W, E, N, A]), (0, n.D)(() => {
   B.current = V, q.current = l, U.current = !!u.floating
  }), (0, n.D)(() => {
   l || ($.current = null, z.current = R)
  }, [l, R]);
  let ei = null != c,
   eu = t.useMemo(() => {
    function e(e) {
     if (!J.current) return;
     let t = s.current.indexOf(e); - 1 !== t && _.current !== t && (_.current = t, V())
    }
    return {
     onFocus(t) {
      let {
       currentTarget: n
      } = t;
      X.current = !0, e(n)
     },
     onClick: e => {
      let {
       currentTarget: t
      } = e;
      return t.focus({
       preventScroll: !0
      })
     },
     onMouseMove(t) {
      let {
       currentTarget: n
      } = t;
      X.current = !0, G.current = !1, C && e(n)
     },
     onPointerLeave(e) {
      let {
       pointerType: t
      } = e;
      if (K.current && "touch" !== t && (X.current = !0, C && (_.current = -1, V(), !E))) {
       var n;
       null == (n = P.current) || n.focus({
        preventScroll: !0
       })
      }
     }
    }
   }, [J, P, C, s, V, E]),
   ea = t.useCallback(() => {
    var e;
    return null != M ? M : null == W || null == (e = W.nodesRef.current.find(e => e.id === N)) || null == (e = e.context) || null == (e = e.dataRef) ? void 0 : e.current.orientation
   }, [N, W, M]),
   es = (0, n.h)(e => {
    if (K.current = !1, X.current = !0, 229 === e.which || !J.current && e.currentTarget === P.current) return;
    if (b && eO(e.key, I, w, S)) {
     eS(e.key, ea()) || (0, n.g)(e), i(!1, e.nativeEvent, "list-navigation"), (0, o.E)(u.domReference) && (E ? null == W || W.events.emit("virtualfocus", u.domReference) : u.domReference.focus());
     return
    }
    let t = _.current,
     r = (0, n.J)(s, k),
     a = (0, n._)(s, k);
    if (j || ("Home" === e.key && ((0, n.g)(e), _.current = r, V()), "End" === e.key && ((0, n.g)(e), _.current = a, V())), S > 1) {
     let t = O || Array.from({
       length: s.current.length
      }, () => ({
       width: 1,
       height: 1
      })),
      o = (0, n.N)(t, S, L),
      l = o.findIndex(e => null != e && !(0, n.K)(s, e, k)),
      i = o.reduce((e, t, r) => null == t || (0, n.K)(s, t, k) ? e : r, -1),
      u = o[(0, n.n)({
       current: o.map(e => null != e ? s.current[e] : null)
      }, {
       event: e,
       orientation: I,
       loop: p,
       rtl: w,
       cols: S,
       disabledIndices: (0, n.H)([...("function" != typeof k ? k : null) || s.current.map((e, t) => (0, n.K)(s, t, k) ? t : void 0), void 0], o),
       minIndex: l,
       maxIndex: i,
       prevIndex: (0, n.z)(_.current > a ? r : _.current, t, o, S, e.key === y ? "bl" : e.key === (w ? g : h) ? "tr" : "tl"),
       stopEvent: !0
      })];
     if (null != u && (_.current = u, V()), "both" === I) return
    }
    if (eS(e.key, I)) {
     if ((0, n.g)(e), l && !E && (0, n.T)(e.currentTarget.ownerDocument) === e.currentTarget) {
      _.current = eT(e.key, I, w) ? r : a, V();
      return
     }
     eT(e.key, I, w) ? p ? _.current = t >= a ? v && t !== s.current.length ? -1 : r : (0, n.e)(s, {
      startingIndex: t,
      disabledIndices: k
     }) : _.current = Math.min(a, (0, n.e)(s, {
      startingIndex: t,
      disabledIndices: k
     })) : p ? _.current = t <= r ? v && -1 !== t ? s.current.length : a : (0, n.e)(s, {
      startingIndex: t,
      decrement: !0,
      disabledIndices: k
     }) : _.current = Math.max(r, (0, n.e)(s, {
      startingIndex: t,
      decrement: !0,
      disabledIndices: k
     })), (0, n.c)(s, _.current) && (_.current = -1), V()
    }
   }),
   ec = t.useMemo(() => E && l && ei && {
    "aria-activedescendant": er || et
   }, [E, l, ei, er, et]),
   ef = t.useMemo(() => ({
    "aria-orientation": "both" === I ? void 0 : I,
    ...!j ? ec : {},
    onKeyDown: es,
    onPointerMove() {
     K.current = !0
    }
   }), [ec, es, I, j]),
   ed = t.useMemo(() => {
    function e(e) {
     "auto" === R && (0, n.E)(e.nativeEvent) && (z.current = !0)
    }

    function t(e) {
     z.current = R, "auto" === R && (0, n.$)(e.nativeEvent) && (z.current = !0)
    }
    return {
     ...ec,
     onKeyDown(e) {
      K.current = !1;
      let t = e.key.startsWith("Arrow"),
       r = ["Home", "End"].includes(e.key),
       o = eA(e.key, I, w),
       u = eO(e.key, I, w, S),
       a = eA(e.key, ea(), w),
       c = eS(e.key, I),
       f = (b ? a : c) || "Enter" === e.key || "" === e.key.trim();
      if (E && l) {
       let l = null == W ? void 0 : W.nodesRef.current.find(e => null == e.parentId),
        i = W && l ? (0, n.P)(W.nodesRef.current, l.id) : null;
       if ((t || r) && i && A) {
        var d, v, p;
        let t = new KeyboardEvent("keydown", {
         key: e.key,
         bubbles: !0
        });
        if (o || u) {
         let r = (null == (d = i.context) ? void 0 : d.elements.domReference) === e.currentTarget,
          l = u && !r ? null == (v = i.context) ? void 0 : v.elements.domReference : o ? s.current.find(e => (null == e ? void 0 : e.id) === et) : null;
         l && ((0, n.g)(e), l.dispatchEvent(t), eo(void 0))
        }
        if ((c || r) && i.context && i.context.open && i.parentId && e.currentTarget !== i.context.elements.domReference) {
         (0, n.g)(e), null == (p = i.context.elements.domReference) || p.dispatchEvent(t);
         return
        }
       }
       return es(e)
      }
      if (l || x || !t) {
       if (f) {
        let t = eS(e.key, ea());
        $.current = b && t ? null : e.key
       }
       if (b) {
        a && ((0, n.g)(e), l ? (_.current = (0, n.J)(s, Z.current), V()) : i(!0, e.nativeEvent, "list-navigation"));
        return
       }
       c && (null != m && (_.current = m), (0, n.g)(e), !l && x ? i(!0, e.nativeEvent, "list-navigation") : es(e), l && V())
      }
     },
     onFocus() {
      l && !E && (_.current = -1, V())
     },
     onPointerDown: t,
     onPointerEnter: t,
     onMouseDown: e,
     onClick: e
    }
   }, [et, ec, S, es, Z, R, s, b, V, i, l, x, I, ea, w, m, W, E, A]);
  return t.useMemo(() => d ? {
   reference: ed,
   floating: ef,
   item: eu
  } : {}, [d, ed, ef, eu])
 }, "useMergeRefs", 0, s, "useNextDelayGroup", 0, function(e, r) {
  void 0 === r && (r = {});
  let {
   open: o,
   onOpenChange: l,
   floatingId: i
  } = e, {
   enabled: u = !0
  } = r, {
   currentIdRef: a,
   delayRef: s,
   timeoutMs: c,
   initialDelayRef: f,
   currentContextRef: d,
   hasProvider: m,
   timeoutIdRef: v
  } = t.useContext(U), [p, g] = t.useState(!1);
  return (0, n.D)(() => {
   function e() {
    var e;
    g(!1), null == (e = d.current) || e.setIsInstantPhase(!1), a.current = null, d.current = null, s.current = f.current
   }
   if (u && a.current && !o && a.current === i) {
    if (g(!1), c) return v.current = window.setTimeout(e, c), () => {
     clearTimeout(v.current)
    };
    e()
   }
  }, [u, o, i, a, s, c, f, d, v]), (0, n.D)(() => {
   if (!u || !o) return;
   let e = d.current,
    t = a.current;
   d.current = {
    onOpenChange: l,
    setIsInstantPhase: g
   }, a.current = i, s.current = {
    open: 0,
    close: z(f.current, "close")
   }, null !== t && t !== i ? (V(v), g(!0), null == e || e.setIsInstantPhase(!0), null == e || e.onOpenChange(!1)) : (g(!1), null == e || e.setIsInstantPhase(!1))
  }, [u, o, i, l, a, s, c, f, d, v]), (0, n.D)(() => () => {
   d.current = null
  }, [d]), t.useMemo(() => ({
   hasProvider: m,
   delayRef: s,
   isInstantPhase: p
  }), [m, s, p])
 }, "useRole", 0, function(e, r) {
  var o, l;
  void 0 === r && (r = {});
  let {
   open: i,
   elements: u,
   floatingId: a
  } = e, {
   enabled: s = !0,
   role: c = "dialog"
  } = r, f = O(), d = (null == (o = u.domReference) ? void 0 : o.id) || f, m = t.useMemo(() => {
   var e;
   return (null == (e = (0, n.G)(u.floating)) ? void 0 : e.id) || a
  }, [u.floating, a]), v = null != (l = eL.get(c)) ? l : c, p = null != F(), g = t.useMemo(() => "tooltip" === v || "label" === c ? {
   ["aria-" + ("label" === c ? "labelledby" : "describedby")]: i ? m : void 0
  } : {
   "aria-expanded": i ? "true" : "false",
   "aria-haspopup": "alertdialog" === v ? "dialog" : v,
   "aria-controls": i ? m : void 0,
   ..."listbox" === v && {
    role: "combobox"
   },
   ..."menu" === v && {
    id: d
   },
   ..."menu" === v && p && {
    role: "menuitem"
   },
   ..."select" === c && {
    "aria-autocomplete": "none"
   },
   ..."combobox" === c && {
    "aria-autocomplete": "list"
   }
  }, [v, m, p, i, d, c]), h = t.useMemo(() => {
   let e = {
    id: m,
    ...v && {
     role: v
    }
   };
   return "tooltip" === v || "label" === c ? e : {
    ...e,
    ..."menu" === v && {
     "aria-labelledby": d
    }
   }
  }, [v, m, d, c]), b = t.useCallback(e => {
   let {
    active: t,
    selected: n
   } = e, r = {
    role: "option",
    ...t && {
     id: m + "-fui-option"
    }
   };
   switch (c) {
    case "select":
    case "combobox":
     return {
      ...r, "aria-selected": n
     }
   }
   return {}
  }, [m, c]);
  return t.useMemo(() => s ? {
   reference: g,
   floating: h,
   item: b
  } : {}, [s, g, h, b])
 }, "useTransitionStatus", 0, eN, "useTransitionStyles", 0, function(e, r) {
  void 0 === r && (r = {});
  let {
   initial: o = {
    opacity: 0
   },
   open: l,
   close: i,
   common: u,
   duration: a = 250
  } = r, s = e.placement, c = s.split("-")[0], f = t.useMemo(() => ({
   side: c,
   placement: s
  }), [c, s]), d = "number" == typeof a, m = (d ? a : a.open) || 0, v = (d ? a : a.close) || 0, [p, g] = t.useState(() => ({
   ...eP(u, f),
   ...eP(o, f)
  })), {
   isMounted: h,
   status: b
  } = eN(e, {
   duration: a
  }), y = (0, n.m)(o), w = (0, n.m)(l), E = (0, n.m)(i), R = (0, n.m)(u);
  return (0, n.D)(() => {
   let e = eP(y.current, f),
    t = eP(E.current, f),
    n = eP(R.current, f),
    r = eP(w.current, f) || Object.keys(e).reduce((e, t) => (e[t] = "", e), {});
   if ("initial" === b && g(t => ({
     transitionProperty: t.transitionProperty,
     ...n,
     ...e
    })), "open" === b && g({
     transitionProperty: Object.keys(r).map(eD).join(","),
     transitionDuration: m + "ms",
     ...n,
     ...r
    }), "close" === b) {
    let r = t || e;
    g({
     transitionProperty: Object.keys(r).map(eD).join(","),
     transitionDuration: v + "ms",
     ...n,
     ...r
    })
   }
  }, [v, E, y, w, R, m, b, f]), {
   isMounted: h,
   styles: p
  }
 }, "useTypeahead", 0, function(e, r) {
  var o;
  let {
   open: l,
   dataRef: i
  } = e, {
   listRef: u,
   activeIndex: a,
   onMatch: s,
   onTypingChange: c,
   enabled: f = !0,
   findMatch: d = null,
   resetMs: m = 750,
   ignoreKeys: v = [],
   selectedIndex: p = null
  } = r, g = t.useRef(-1), h = t.useRef(""), b = t.useRef(null != (o = null != p ? p : a) ? o : -1), y = t.useRef(null), w = (0, n.h)(s), E = (0, n.h)(c), R = (0, n.m)(d), C = (0, n.m)(v);
  (0, n.D)(() => {
   l && (V(g), y.current = null, h.current = "")
  }, [l]), (0, n.D)(() => {
   if (l && "" === h.current) {
    var e;
    b.current = null != (e = null != p ? p : a) ? e : -1
   }
  }, [l, p, a]);
  let x = (0, n.h)(e => {
    e ? i.current.typing || (i.current.typing = e, E(e)) : i.current.typing && (i.current.typing = e, E(e))
   }),
   k = (0, n.h)(e => {
    function t(e, t, n) {
     let r = R.current ? R.current(t, n) : t.find(e => (null == e ? void 0 : e.toLocaleLowerCase().indexOf(n.toLocaleLowerCase())) === 0);
     return r ? e.indexOf(r) : -1
    }
    let r = u.current;
    if (h.current.length > 0 && " " !== h.current[0] && (-1 === t(r, r, h.current) ? x(!1) : " " === e.key && (0, n.g)(e)), null == r || C.current.includes(e.key) || 1 !== e.key.length || e.ctrlKey || e.metaKey || e.altKey) return;
    l && " " !== e.key && ((0, n.g)(e), x(!0)), r.every(e => {
     var t, n;
     return !e || (null == (t = e[0]) ? void 0 : t.toLocaleLowerCase()) !== (null == (n = e[1]) ? void 0 : n.toLocaleLowerCase())
    }) && h.current === e.key && (h.current = "", b.current = y.current), h.current += e.key, V(g), g.current = window.setTimeout(() => {
     h.current = "", b.current = y.current, x(!1)
    }, m);
    let o = b.current,
     i = t(r, [...r.slice((o || 0) + 1), ...r.slice(0, (o || 0) + 1)], h.current); - 1 !== i ? (w(i), y.current = i) : " " !== e.key && (h.current = "", x(!1))
   }),
   I = t.useMemo(() => ({
    onKeyDown: k
   }), [k]),
   M = t.useMemo(() => ({
    onKeyDown: k,
    onKeyUp(e) {
     " " === e.key && x(!1)
    }
   }), [k, x]);
  return t.useMemo(() => f ? {
   reference: I,
   floating: M
  } : {}, [f, I, M])
 }], 927369)
}, 413712, e => {
 "use strict";
 var t = e.i(120102),
  n = e.i(146524),
  r = e.i(304916),
  o = e.i(87107);

 function l() {
  let e = navigator.userAgentData;
  return null != e && e.platform ? e.platform : navigator.platform
 }

 function i() {
  let e = navigator.userAgentData;
  return e && Array.isArray(e.brands) ? e.brands.map(e => {
   let {
    brand: t,
    version: n
   } = e;
   return t + "/" + n
  }).join(" ") : navigator.userAgent
 }

 function u() {
  let e = /android/i;
  return e.test(l()) || e.test(i())
 }

 function a() {
  return i().includes("jsdom/")
 }
 let s = "data-floating-ui-focusable",
  c = "ArrowLeft",
  f = "ArrowRight";

 function d(e) {
  let t = e.activeElement;
  for (;
   (null == (n = t) || null == (n = n.shadowRoot) ? void 0 : n.activeElement) != null;) {
   var n;
   t = t.shadowRoot.activeElement
  }
  return t
 }

 function m(e, n) {
  if (!e || !n) return !1;
  let r = null == n.getRootNode ? void 0 : n.getRootNode();
  if (e.contains(n)) return !0;
  if (r && (0, t.R)(r)) {
   let t = n;
   for (; t;) {
    if (e === t) return !0;
    t = t.parentNode || t.host
   }
  }
  return !1
 }

 function v(e) {
  return (null == e ? void 0 : e.ownerDocument) || document
 }

 function p(e) {
  return (0, t.E)(e) && e.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])")
 }

 function g(e, t, n) {
  return void 0 === n && (n = !0), e.filter(e => {
   var r;
   return e.parentId === t && (!n || (null == (r = e.context) ? void 0 : r.open))
  }).flatMap(t => [t, ...g(e, t.id, n)])
 }

 function h(e) {
  e.preventDefault(), e.stopPropagation()
 }
 var b = "u" > typeof document ? n.useLayoutEffect : function() {};
 let y = {
  ...n
 }.useInsertionEffect || (e => e());

 function w(e, t, n) {
  return Math.floor(e / t) !== n
 }

 function E(e, t) {
  return t < 0 || t >= e.current.length
 }

 function R(e, t) {
  let {
   startingIndex: n = -1,
   decrement: r = !1,
   disabledIndices: o,
   amount: l = 1
  } = void 0 === t ? {} : t, i = n;
  do i += r ? -l : l; while (i >= 0 && i <= e.current.length - 1 && C(e, i, o)) return i
 }

 function C(e, t, n) {
  if ("function" == typeof n) return n(t);
  if (n) return n.includes(t);
  let r = e.current[t];
  return null == r || r.hasAttribute("disabled") || "true" === r.getAttribute("aria-disabled")
 }
 let x = () => ({
  getShadowRoot: !0,
  displayCheck: "function" == typeof ResizeObserver && ResizeObserver.toString().includes("[native code]") ? "full" : "none"
 });

 function k(e, t) {
  let n = (0, o.T)(e, x()),
   r = n.length;
  if (0 === r) return;
  let l = d(v(e)),
   i = n.indexOf(l);
  return n[-1 === i ? 1 === t ? 0 : r - 1 : i + t]
 }
 e.s(["T", 0, d, "I", 0, m, "N", 0, function(e, t, n) {
  let r = [],
   o = 0;
  return e.forEach((e, l) => {
   let {
    width: i,
    height: u
   } = e, a = !1;
   for (n && (o = 0); !a;) {
    let e = [];
    for (let n = 0; n < i; n++)
     for (let r = 0; r < u; r++) e.push(o + n + r * t);
    o % t + i <= t && e.every(e => null == r[e]) ? (e.forEach(e => {
     r[e] = l
    }), a = !0) : o++
   }
  }), [...r]
 }, "r", 0, function(e) {
  (0, o.T)(e, x()).forEach(e => {
   e.dataset.tabindex = e.getAttribute("tabindex") || "", e.setAttribute("tabindex", "-1")
  })
 }, "d", 0, function(e) {
  e.querySelectorAll("[data-tabindex]").forEach(e => {
   let t = e.dataset.tabindex;
   delete e.dataset.tabindex, t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex")
  })
 }, "e", 0, R, "P", 0, function(e, t) {
  let n, r = -1;
  return ! function t(o, l) {
   l > r && (n = o, r = l), g(e, o).forEach(e => {
    t(e.id, l + 1)
   })
  }(t, 0), e.find(e => e.id === n)
 }, "O", 0, v, "G", 0, function(e) {
  return e ? e.hasAttribute(s) ? e : e.querySelector("[" + s + "]") || e : null
 }, "z", 0, function(e, t, n, r, o) {
  if (-1 === e) return -1;
  let l = n.indexOf(e),
   i = t[e];
  switch (o) {
   case "tl":
    return l;
   case "tr":
    if (!i) return l;
    return l + i.width - 1;
   case "bl":
    if (!i) return l;
    return l + (i.height - 1) * r;
   case "br":
    return n.lastIndexOf(e)
  }
 }, "H", 0, function(e, t) {
  return t.flatMap((t, n) => e.includes(t) ? [n] : [])
 }, "n", 0, function(e, t) {
  let {
   event: n,
   orientation: o,
   loop: l,
   rtl: i,
   cols: u,
   disabledIndices: a,
   minIndex: s,
   maxIndex: d,
   prevIndex: m,
   stopEvent: v = !1
  } = t, p = m;
  if ("ArrowUp" === n.key) {
   if (v && h(n), -1 === m) p = d;
   else if (p = R(e, {
     startingIndex: p,
     amount: u,
     decrement: !0,
     disabledIndices: a
    }), l && (m - u < s || p < 0)) {
    let e = m % u,
     t = d % u,
     n = d - (t - e);
    p = t === e ? d : t > e ? n : n - u
   }
   E(e, p) && (p = m)
  }
  if ("ArrowDown" === n.key && (v && h(n), -1 === m ? p = s : (p = R(e, {
    startingIndex: m,
    amount: u,
    disabledIndices: a
   }), l && m + u > d && (p = R(e, {
    startingIndex: m % u - u,
    amount: u,
    disabledIndices: a
   }))), E(e, p) && (p = m)), "both" === o) {
   let t = (0, r.w)(m / u);
   n.key === (i ? c : f) && (v && h(n), m % u != u - 1 ? (p = R(e, {
    startingIndex: m,
    disabledIndices: a
   }), l && w(p, u, t) && (p = R(e, {
    startingIndex: m - m % u - 1,
    disabledIndices: a
   }))) : l && (p = R(e, {
    startingIndex: m - m % u - 1,
    disabledIndices: a
   })), w(p, u, t) && (p = m)), n.key === (i ? f : c) && (v && h(n), m % u != 0 ? (p = R(e, {
    startingIndex: m,
    decrement: !0,
    disabledIndices: a
   }), l && w(p, u, t) && (p = R(e, {
    startingIndex: m + (u - m % u),
    decrement: !0,
    disabledIndices: a
   }))) : l && (p = R(e, {
    startingIndex: m + (u - m % u),
    decrement: !0,
    disabledIndices: a
   })), w(p, u, t) && (p = m));
   let o = (0, r.w)(d / u) === t;
   E(e, p) && (p = l && o ? n.key === (i ? f : c) ? d : R(e, {
    startingIndex: m - m % u - 1,
    disabledIndices: a
   }) : m)
  }
  return p
 }, "_", 0, function(e, t) {
  return R(e, {
   decrement: !0,
   startingIndex: e.current.length,
   disabledIndices: t
  })
 }, "J", 0, function(e, t) {
  return R(e, {
   disabledIndices: t
  })
 }, "Q", 0, function(e) {
  return k(v(e).body, 1) || e
 }, "V", 0, function(e, t) {
  var n;
  let r = [],
   o = null == (n = e.find(e => e.id === t)) ? void 0 : n.parentId;
  for (; o;) {
   let t = e.find(e => e.id === o);
   o = null == t ? void 0 : t.parentId, t && (r = r.concat(t))
  }
  return r
 }, "R", 0, g, "W", 0, l, "B", 0, function(e) {
  return k(v(e).body, -1) || e
 }, "C", 0, x, "Z", 0, function(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target
 }, "M", 0, i, "X", 0, function(e, t) {
  return null != t && ("composedPath" in e ? e.composedPath().includes(t) : null != e.target && t.contains(e.target))
 }, "c", 0, E, "K", 0, C, "F", 0, function() {
  return l().toLowerCase().startsWith("mac") && !navigator.maxTouchPoints
 }, "L", 0, function(e, t) {
  let n = ["mouse", "pen"];
  return t || n.push("", void 0), n.includes(e)
 }, "A", 0, function(e, t) {
  let n = t || e.currentTarget,
   r = e.relatedTarget;
  return !r || !m(n, r)
 }, "S", 0, function(e) {
  return "nativeEvent" in e
 }, "Y", 0, function(e) {
  return e.matches("html,body")
 }, "U", 0, function() {
  return /apple/i.test(navigator.vendor)
 }, "a", 0, function(e) {
  return !!e && "combobox" === e.getAttribute("role") && p(e)
 }, "b", 0, p, "E", 0, function(e) {
  return 0 === e.mozInputSource && !!e.isTrusted || (u() && e.pointerType ? "click" === e.type && 1 === e.buttons : 0 === e.detail && !e.pointerType)
 }, "$", 0, function(e) {
  return !a() && (!u() && 0 === e.width && 0 === e.height || u() && 1 === e.width && 1 === e.height && 0 === e.pressure && 0 === e.detail && "mouse" === e.pointerType || e.width < 1 && e.height < 1 && 0 === e.pressure && 0 === e.detail && "touch" === e.pointerType)
 }, "f", 0, function(e) {
  if (!e || a()) return !0;
  try {
   return e.matches(":focus-visible")
  } catch (e) {
   return !0
  }
 }, "g", 0, h, "h", 0, function(e) {
  let t = n.useRef(() => {});
  return y(() => {
   t.current = e
  }), n.useCallback(function() {
   for (var e = arguments.length, n = Array(e), r = 0; r < e; r++) n[r] = arguments[r];
   return null == t.current ? void 0 : t.current(...n)
  }, [])
 }, "m", 0, function(e) {
  let t = n.useRef(e);
  return b(() => {
   t.current = e
  }), t
 }, "D", 0, b])
}]);

//# sourceMappingURL=43m7tbr18eaiw.js.map