(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 581603, 341023, e => {
 "use strict";
 let t, n;
 var r = e.i(888009),
  l = e.i(273289),
  o = e.i(453484),
  a = e.i(618339),
  u = e.i(574091),
  i = /[\\\/_+.#"@\[\(\{&]/,
  c = /[\\\/_+.#"@\[\(\{&]/g,
  s = /[\s-]/,
  d = /[\s-]/g;

 function f(e) {
  return e.toLowerCase().replace(d, " ")
 }
 var m = e.i(233417),
  v = e.i(146524);

 function p(e, t, {
  checkForDefaultPrevented: n = !0
 } = {}) {
  return function(r) {
   if (null == e || e(r), !1 === n || !r.defaultPrevented) return null == t ? void 0 : t(r)
  }
 }

 function h(...e) {
  return t => e.forEach(e => {
   "function" == typeof e ? e(t) : null != e && (e.current = t)
  })
 }

 function g(...e) {
  return (0, v.useCallback)(h(...e), e)
 }
 let E = (null == globalThis ? void 0 : globalThis.document) ? v.useLayoutEffect : () => {},
  b = v["useId".toString()] || (() => void 0),
  w = 0;

 function y(e) {
  let [t, n] = v.useState(b());
  return E(() => {
   e || n(e => null != e ? e : String(w++))
  }, [e]), e || (t ? `radix-${t}` : "")
 }

 function C(e) {
  let t = (0, v.useRef)(e);
  return (0, v.useEffect)(() => {
   t.current = e
  }), (0, v.useMemo)(() => (...e) => {
   var n;
   return null == (n = t.current) ? void 0 : n.call(t, ...e)
  }, [])
 }
 var x = e.i(971179);
 let S = (0, v.forwardRef)((e, t) => {
  let {
   children: n,
   ...r
  } = e, l = v.Children.toArray(n), o = l.find(L);
  if (o) {
   let e = o.props.children,
    n = l.map(t => t !== o ? t : v.Children.count(e) > 1 ? v.Children.only(null) : (0, v.isValidElement)(e) ? e.props.children : null);
   return (0, v.createElement)(R, (0, m.f)({}, r, {
    ref: t
   }), (0, v.isValidElement)(e) ? (0, v.cloneElement)(e, void 0, n) : null)
  }
  return (0, v.createElement)(R, (0, m.f)({}, r, {
   ref: t
  }), n)
 });
 S.displayName = "Slot";
 let R = (0, v.forwardRef)((e, t) => {
  let {
   children: n,
   ...r
  } = e;
  return (0, v.isValidElement)(n) ? (0, v.cloneElement)(n, {
   ... function(e, t) {
    let n = {
     ...t
    };
    for (let r in t) {
     let l = e[r],
      o = t[r];
     /^on[A-Z]/.test(r) ? n[r] = (...e) => {
      null == o || o(...e), null == l || l(...e)
     } : "style" === r ? n[r] = {
      ...l,
      ...o
     } : "className" === r && (n[r] = [l, o].filter(Boolean).join(" "))
    }
    return {
     ...e,
     ...n
    }
   }(r, n.props),
   ref: h(t, n.ref)
  }) : v.Children.count(n) > 1 ? v.Children.only(null) : null
 });
 R.displayName = "SlotClone";
 let N = ({
  children: e
 }) => (0, v.createElement)(v.Fragment, null, e);

 function L(e) {
  return (0, v.isValidElement)(e) && e.type === N
 }
 let k = ["a", "button", "div", "h2", "h3", "img", "li", "nav", "ol", "p", "span", "svg", "ul"].reduce((e, t) => {
   let n = (0, v.forwardRef)((e, n) => {
    let {
     asChild: r,
     ...l
    } = e, o = r ? S : t;
    return (0, v.useEffect)(() => {
     window[Symbol.for("radix-ui")] = !0
    }, []), (0, v.createElement)(o, (0, m.f)({}, l, {
     ref: n
    }))
   });
   return n.displayName = `Primitive.${t}`, {
    ...e,
    [t]: n
   }
  }, {}),
  P = "dismissableLayer.update",
  D = (0, v.createContext)({
   layers: new Set,
   layersWithOutsidePointerEventsDisabled: new Set,
   branches: new Set
  }),
  A = (0, v.forwardRef)((e, n) => {
   let r, l, o, a, u, i, {
     disableOutsidePointerEvents: c = !1,
     onEscapeKeyDown: s,
     onPointerDownOutside: d,
     onFocusOutside: f,
     onInteractOutside: h,
     onDismiss: E,
     ...b
    } = e,
    w = (0, v.useContext)(D),
    [y, x] = (0, v.useState)(null),
    [, S] = (0, v.useState)({}),
    R = g(n, e => x(e)),
    N = Array.from(w.layers),
    [L] = [...w.layersWithOutsidePointerEventsDisabled].slice(-1),
    A = N.indexOf(L),
    O = y ? N.indexOf(y) : -1,
    T = w.layersWithOutsidePointerEventsDisabled.size > 0,
    _ = O >= A,
    F = (r = C(e => {
     let t = e.target,
      n = [...w.branches].some(e => e.contains(t));
     _ && !n && (null == d || d(e), null == h || h(e), e.defaultPrevented || null == E || E())
    }), l = (0, v.useRef)(!1), o = (0, v.useRef)(() => {}), (0, v.useEffect)(() => {
     let e = e => {
       if (e.target && !l.current) {
        let n = {
         originalEvent: e
        };

        function t() {
         M("dismissableLayer.pointerDownOutside", r, n, {
          discrete: !0
         })
        }
        "touch" === e.pointerType ? (document.removeEventListener("click", o.current), o.current = t, document.addEventListener("click", o.current, {
         once: !0
        })) : t()
       }
       l.current = !1
      },
      t = window.setTimeout(() => {
       document.addEventListener("pointerdown", e)
      }, 0);
     return () => {
      window.clearTimeout(t), document.removeEventListener("pointerdown", e), document.removeEventListener("click", o.current)
     }
    }, [r]), {
     onPointerDownCapture: () => l.current = !0
    }),
    j = (a = C(e => {
     let t = e.target;
     ![...w.branches].some(e => e.contains(t)) && (null == f || f(e), null == h || h(e), e.defaultPrevented || null == E || E())
    }), u = (0, v.useRef)(!1), (0, v.useEffect)(() => {
     let e = e => {
      e.target && !u.current && M("dismissableLayer.focusOutside", a, {
       originalEvent: e
      }, {
       discrete: !1
      })
     };
     return document.addEventListener("focusin", e), () => document.removeEventListener("focusin", e)
    }, [a]), {
     onFocusCapture: () => u.current = !0,
     onBlurCapture: () => u.current = !1
    });
   return i = C(e => {
    O === w.layers.size - 1 && (null == s || s(e), !e.defaultPrevented && E && (e.preventDefault(), E()))
   }), (0, v.useEffect)(() => {
    let e = e => {
     "Escape" === e.key && i(e)
    };
    return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e)
   }, [i]), (0, v.useEffect)(() => {
    if (y) return c && (0 === w.layersWithOutsidePointerEventsDisabled.size && (t = document.body.style.pointerEvents, document.body.style.pointerEvents = "none"), w.layersWithOutsidePointerEventsDisabled.add(y)), w.layers.add(y), I(), () => {
     c && 1 === w.layersWithOutsidePointerEventsDisabled.size && (document.body.style.pointerEvents = t)
    }
   }, [y, c, w]), (0, v.useEffect)(() => () => {
    y && (w.layers.delete(y), w.layersWithOutsidePointerEventsDisabled.delete(y), I())
   }, [y, w]), (0, v.useEffect)(() => {
    let e = () => S({});
    return document.addEventListener(P, e), () => document.removeEventListener(P, e)
   }, []), (0, v.createElement)(k.div, (0, m.f)({}, b, {
    ref: R,
    style: {
     pointerEvents: T ? _ ? "auto" : "none" : void 0,
     ...e.style
    },
    onFocusCapture: p(e.onFocusCapture, j.onFocusCapture),
    onBlurCapture: p(e.onBlurCapture, j.onBlurCapture),
    onPointerDownCapture: p(e.onPointerDownCapture, F.onPointerDownCapture)
   }))
  });

 function I() {
  let e = new CustomEvent(P);
  document.dispatchEvent(e)
 }

 function M(e, t, n, {
  discrete: r
 }) {
  let l = n.originalEvent.target,
   o = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
   });
  if (t && l.addEventListener(e, t, {
    once: !0
   }), r) l && (0, x.flushSync)(() => l.dispatchEvent(o));
  else l.dispatchEvent(o)
 }
 let O = "focusScope.autoFocusOnMount",
  T = "focusScope.autoFocusOnUnmount",
  _ = {
   bubbles: !1,
   cancelable: !0
  },
  F = (0, v.forwardRef)((e, t) => {
   let {
    loop: n = !1,
    trapped: r = !1,
    onMountAutoFocus: l,
    onUnmountAutoFocus: o,
    ...a
   } = e, [u, i] = (0, v.useState)(null), c = C(l), s = C(o), d = (0, v.useRef)(null), f = g(t, e => i(e)), p = (0, v.useRef)({
    paused: !1,
    pause() {
     this.paused = !0
    },
    resume() {
     this.paused = !1
    }
   }).current;
   (0, v.useEffect)(() => {
    if (r) {
     function e(e) {
      if (p.paused || !u) return;
      let t = e.target;
      u.contains(t) ? d.current = t : U(d.current, {
       select: !0
      })
     }

     function t(e) {
      !p.paused && u && (u.contains(e.relatedTarget) || U(d.current, {
       select: !0
      }))
     }
     return document.addEventListener("focusin", e), document.addEventListener("focusout", t), () => {
      document.removeEventListener("focusin", e), document.removeEventListener("focusout", t)
     }
    }
   }, [r, u, p.paused]), (0, v.useEffect)(() => {
    if (u) {
     K.add(p);
     let e = document.activeElement;
     if (!u.contains(e)) {
      let t = new CustomEvent(O, _);
      u.addEventListener(O, c), u.dispatchEvent(t), t.defaultPrevented || (function(e, {
       select: t = !1
      } = {}) {
       let n = document.activeElement;
       for (let r of e)
        if (U(r, {
          select: t
         }), document.activeElement !== n) return
      }(j(u).filter(e => "A" !== e.tagName), {
       select: !0
      }), document.activeElement === e && U(u))
     }
     return () => {
      u.removeEventListener(O, c), setTimeout(() => {
       let t = new CustomEvent(T, _);
       u.addEventListener(T, s), u.dispatchEvent(t), t.defaultPrevented || U(null != e ? e : document.body, {
        select: !0
       }), u.removeEventListener(T, s), K.remove(p)
      }, 0)
     }
    }
   }, [u, c, s, p]);
   let h = (0, v.useCallback)(e => {
    if (!n && !r || p.paused) return;
    let t = "Tab" === e.key && !e.altKey && !e.ctrlKey && !e.metaKey,
     l = document.activeElement;
    if (t && l) {
     var o;
     let t, r = e.currentTarget,
      [a, u] = [$(t = j(o = r), o), $(t.reverse(), o)];
     a && u ? e.shiftKey || l !== u ? e.shiftKey && l === a && (e.preventDefault(), n && U(u, {
      select: !0
     })) : (e.preventDefault(), n && U(a, {
      select: !0
     })) : l === r && e.preventDefault()
    }
   }, [n, r, p.paused]);
   return (0, v.createElement)(k.div, (0, m.f)({
    tabIndex: -1
   }, a, {
    ref: f,
    onKeyDown: h
   }))
  });

 function j(e) {
  let t = [],
   n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: e => {
     let t = "INPUT" === e.tagName && "hidden" === e.type;
     return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
    }
   });
  for (; n.nextNode();) t.push(n.currentNode);
  return t
 }

 function $(e, t) {
  for (let n of e)
   if (! function(e, {
     upTo: t
    }) {
     if ("hidden" === getComputedStyle(e).visibility) return !0;
     for (; e && (void 0 === t || e !== t);) {
      if ("none" === getComputedStyle(e).display) return !0;
      e = e.parentElement
     }
     return !1
    }(n, {
     upTo: t
    })) return n
 }

 function U(e, {
  select: t = !1
 } = {}) {
  if (e && e.focus) {
   var n;
   let r = document.activeElement;
   e.focus({
    preventScroll: !0
   }), e !== r && (n = e) instanceof HTMLInputElement && "select" in n && t && e.select()
  }
 }
 let K = (n = [], {
  add(e) {
   let t = n[0];
   e !== t && (null == t || t.pause()), (n = B(n, e)).unshift(e)
  },
  remove(e) {
   var t;
   null == (t = (n = B(n, e))[0]) || t.resume()
  }
 });

 function B(e, t) {
  let n = [...e],
   r = n.indexOf(t);
  return -1 !== r && n.splice(r, 1), n
 }
 let W = (0, v.forwardRef)((e, t) => {
   var n;
   let {
    container: r = null == globalThis || null == (n = globalThis.document) ? void 0 : n.body,
    ...l
   } = e;
   return r ? x.default.createPortal((0, v.createElement)(k.div, (0, m.f)({}, l, {
    ref: t
   })), r) : null
  }),
  z = e => {
   let {
    present: t,
    children: n
   } = e, r = function(e) {
    var t, n;
    let [r, l] = (0, v.useState)(), o = (0, v.useRef)({}), a = (0, v.useRef)(e), u = (0, v.useRef)("none"), [i, c] = (t = e ? "mounted" : "unmounted", n = {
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
    }, (0, v.useReducer)((e, t) => {
     let r = n[e][t];
     return null != r ? r : e
    }, t));
    return (0, v.useEffect)(() => {
     let e = V(o.current);
     u.current = "mounted" === i ? e : "none"
    }, [i]), E(() => {
     let t = o.current,
      n = a.current;
     if (n !== e) {
      let r = u.current,
       l = V(t);
      e ? c("MOUNT") : "none" === l || (null == t ? void 0 : t.display) === "none" ? c("UNMOUNT") : n && r !== l ? c("ANIMATION_OUT") : c("UNMOUNT"), a.current = e
     }
    }, [e, c]), E(() => {
     if (r) {
      let e = e => {
        let t = V(o.current).includes(e.animationName);
        e.target === r && t && (0, x.flushSync)(() => c("ANIMATION_END"))
       },
       t = e => {
        e.target === r && (u.current = V(o.current))
       };
      return r.addEventListener("animationstart", t), r.addEventListener("animationcancel", e), r.addEventListener("animationend", e), () => {
       r.removeEventListener("animationstart", t), r.removeEventListener("animationcancel", e), r.removeEventListener("animationend", e)
      }
     }
     c("ANIMATION_END")
    }, [r, c]), {
     isPresent: ["mounted", "unmountSuspended"].includes(i),
     ref: (0, v.useCallback)(e => {
      e && (o.current = getComputedStyle(e)), l(e)
     }, [])
    }
   }(t), l = "function" == typeof n ? n({
    present: r.isPresent
   }) : v.Children.only(n), o = g(r.ref, l.ref);
   return "function" == typeof n || r.isPresent ? (0, v.cloneElement)(l, {
    ref: o
   }) : null
  };

 function V(e) {
  return (null == e ? void 0 : e.animationName) || "none"
 }
 z.displayName = "Presence";
 let q = 0;

 function Y() {
  let e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.cssText = "outline: none; opacity: 0; position: fixed; pointer-events: none", e
 }
 var X = e.i(477469),
  Z = e.i(383549),
  H = e.i(737272),
  G = (0, e.i(529481).f)(),
  J = function() {},
  Q = v.forwardRef(function(e, t) {
   var n = v.useRef(null),
    r = v.useState({
     onScrollCapture: J,
     onWheelCapture: J,
     onTouchMoveCapture: J
    }),
    l = r[0],
    o = r[1],
    a = e.forwardProps,
    u = e.children,
    i = e.className,
    c = e.removeScrollBar,
    s = e.enabled,
    d = e.shards,
    f = e.sideCar,
    m = e.noIsolation,
    p = e.inert,
    h = e.allowPinchZoom,
    g = e.as,
    E = (0, X.z)(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noIsolation", "inert", "allowPinchZoom", "as"]),
    b = (0, H.f)([n, t]),
    w = (0, X.u)((0, X.u)({}, E), l);
   return v.createElement(v.Fragment, null, s && v.createElement(f, {
    sideCar: G,
    removeScrollBar: c,
    shards: d,
    noIsolation: m,
    inert: p,
    setCallbacks: o,
    allowPinchZoom: !!h,
    lockRef: n
   }), a ? v.cloneElement(v.Children.only(u), (0, X.u)((0, X.u)({}, w), {
    ref: b
   })) : v.createElement(void 0 === g ? "div" : g, (0, X.u)({}, w, {
    className: i,
    ref: b
   }), u))
  });
 Q.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
 }, Q.classNames = {
  fullWidth: Z.l,
  zeroRight: Z.Y
 };
 var ee = e.i(270439);
 e.i(429645);
 var et = e.i(214053);
 e.i(655648);
 var en = e.i(852311),
  er = !1;
 if ("u" > typeof window) try {
  var el = Object.defineProperty({}, "passive", {
   get: function() {
    return er = !0, !0
   }
  });
  window.addEventListener("test", el, el), window.removeEventListener("test", el, el)
 } catch (e) {
  er = !1
 }
 var eo = !!er && {
   passive: !1
  },
  ea = function(e) {
   var t = window.getComputedStyle(e);
   return "hidden" !== t.overflowY && (t.overflowY !== t.overflowX || "visible" !== t.overflowY)
  },
  eu = function(e) {
   var t = window.getComputedStyle(e);
   return "hidden" !== t.overflowX && (t.overflowY !== t.overflowX || "visible" !== t.overflowX)
  },
  ei = function(e, t) {
   var n = t;
   do {
    if ("u" > typeof ShadowRoot && n instanceof ShadowRoot && (n = n.host), ec(e, n)) {
     var r = es(e, n);
     if (r[1] > r[2]) return !0
    }
    n = n.parentNode
   } while (n && n !== document.body) return !1
  },
  ec = function(e, t) {
   return "v" === e ? ea(t) : eu(t)
  },
  es = function(e, t) {
   return "v" === e ? [t.scrollTop, t.scrollHeight, t.clientHeight] : [t.scrollLeft, t.scrollWidth, t.clientWidth]
  },
  ed = function(e, t, n, r, l) {
   var o, a = (o = window.getComputedStyle(t).direction, "h" === e && "rtl" === o ? -1 : 1),
    u = a * r,
    i = n.target,
    c = t.contains(i),
    s = !1,
    d = u > 0,
    f = 0,
    m = 0;
   do {
    var v = es(e, i),
     p = v[0],
     h = v[1] - v[2] - a * p;
    (p || h) && ec(e, i) && (f += h, m += p), i = i.parentNode
   } while (!c && i !== document.body || c && (t.contains(i) || t === i)) return d && (l && 0 === f || !l && u > f) ? s = !0 : !d && (l && 0 === m || !l && -u > m) && (s = !0), s
  },
  ef = function(e) {
   return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0]
  },
  em = function(e) {
   return [e.deltaX, e.deltaY]
  },
  ev = function(e) {
   return e && "current" in e ? e.current : e
  },
  ep = 0,
  eh = [];
 let eg = (0, ee.f)(G, function(e) {
  var t = v.useRef([]),
   n = v.useRef([0, 0]),
   r = v.useRef(),
   l = v.useState(ep++)[0],
   o = v.useState(function() {
    return (0, en.f)()
   })[0],
   a = v.useRef(e);
  v.useEffect(function() {
   a.current = e
  }, [e]), v.useEffect(function() {
   if (e.inert) {
    document.body.classList.add("block-interactivity-".concat(l));
    var t = (0, X.p)([e.lockRef.current], (e.shards || []).map(ev), !0).filter(Boolean);
    return t.forEach(function(e) {
      return e.classList.add("allow-interactivity-".concat(l))
     }),
     function() {
      document.body.classList.remove("block-interactivity-".concat(l)), t.forEach(function(e) {
       return e.classList.remove("allow-interactivity-".concat(l))
      })
     }
   }
  }, [e.inert, e.lockRef.current, e.shards]);
  var u = v.useCallback(function(e, t) {
    if ("touches" in e && 2 === e.touches.length) return !a.current.allowPinchZoom;
    var l, o = ef(e),
     u = n.current,
     i = "deltaX" in e ? e.deltaX : u[0] - o[0],
     c = "deltaY" in e ? e.deltaY : u[1] - o[1],
     s = e.target,
     d = Math.abs(i) > Math.abs(c) ? "h" : "v";
    if ("touches" in e && "h" === d && "range" === s.type) return !1;
    var f = ei(d, s);
    if (!f) return !0;
    if (f ? l = d : (l = "v" === d ? "h" : "v", f = ei(d, s)), !f) return !1;
    if (!r.current && "changedTouches" in e && (i || c) && (r.current = l), !l) return !0;
    var m = r.current || l;
    return ed(m, t, e, "h" === m ? i : c, !0)
   }, []),
   i = v.useCallback(function(e) {
    if (eh.length && eh[eh.length - 1] === o) {
     var n = "deltaY" in e ? em(e) : ef(e),
      r = t.current.filter(function(t) {
       var r;
       return t.name === e.type && t.target === e.target && (r = t.delta, r[0] === n[0] && r[1] === n[1])
      })[0];
     if (r && r.should) return void e.preventDefault();
     if (!r) {
      var l = (a.current.shards || []).map(ev).filter(Boolean).filter(function(t) {
       return t.contains(e.target)
      });
      (l.length > 0 ? u(e, l[0]) : !a.current.noIsolation) && e.preventDefault()
     }
    }
   }, []),
   c = v.useCallback(function(e, n, r, l) {
    var o = {
     name: e,
     delta: n,
     target: r,
     should: l
    };
    t.current.push(o), setTimeout(function() {
     t.current = t.current.filter(function(e) {
      return e !== o
     })
    }, 1)
   }, []),
   s = v.useCallback(function(e) {
    n.current = ef(e), r.current = void 0
   }, []),
   d = v.useCallback(function(t) {
    c(t.type, em(t), t.target, u(t, e.lockRef.current))
   }, []),
   f = v.useCallback(function(t) {
    c(t.type, ef(t), t.target, u(t, e.lockRef.current))
   }, []);
  v.useEffect(function() {
   return eh.push(o), e.setCallbacks({
     onScrollCapture: d,
     onWheelCapture: d,
     onTouchMoveCapture: f
    }), document.addEventListener("wheel", i, eo), document.addEventListener("touchmove", i, eo), document.addEventListener("touchstart", s, eo),
    function() {
     eh = eh.filter(function(e) {
      return e !== o
     }), document.removeEventListener("wheel", i, eo), document.removeEventListener("touchmove", i, eo), document.removeEventListener("touchstart", s, eo)
    }
  }, []);
  var m = e.removeScrollBar,
   p = e.inert;
  return v.createElement(v.Fragment, null, p ? v.createElement(o, {
   styles: "\n  .block-interactivity-".concat(l, " {pointer-events: none;}\n  .allow-interactivity-").concat(l, " {pointer-events: all;}\n")
  }) : null, m ? v.createElement(et.f, {
   gapMode: "margin"
  }) : null)
 });
 var eE = v.forwardRef(function(e, t) {
  return v.createElement(Q, (0, X.u)({}, e, {
   ref: t,
   sideCar: eg
  }))
 });
 eE.classNames = Q.classNames;
 var eb = e.i(739045);
 let ew = "Dialog",
  [ey, eC] = function(e, t = []) {
   let n = [],
    r = () => {
     let t = n.map(e => (0, v.createContext)(e));
     return function(n) {
      let r = (null == n ? void 0 : n[e]) || t;
      return (0, v.useMemo)(() => ({
       [`__scope${e}`]: {
        ...n,
        [e]: r
       }
      }), [n, r])
     }
    };
   return r.scopeName = e, [function(t, r) {
    let l = (0, v.createContext)(r),
     o = n.length;

    function a(t) {
     let {
      scope: n,
      children: r,
      ...a
     } = t, u = (null == n ? void 0 : n[e][o]) || l, i = (0, v.useMemo)(() => a, Object.values(a));
     return (0, v.createElement)(u.Provider, {
      value: i
     }, r)
    }
    return n = [...n, r], a.displayName = t + "Provider", [a, function(n, a) {
     let u = (null == a ? void 0 : a[e][o]) || l,
      i = (0, v.useContext)(u);
     if (i) return i;
     if (void 0 !== r) return r;
     throw Error(`\`${n}\` must be used within \`${t}\``)
    }]
   }, function(...e) {
    let t = e[0];
    if (1 === e.length) return t;
    let n = () => {
     let n = e.map(e => ({
      useScope: e(),
      scopeName: e.scopeName
     }));
     return function(e) {
      let r = n.reduce((t, {
       useScope: n,
       scopeName: r
      }) => {
       let l = n(e)[`__scope${r}`];
       return {
        ...t,
        ...l
       }
      }, {});
      return (0, v.useMemo)(() => ({
       [`__scope${t.scopeName}`]: r
      }), [r])
     }
    };
    return n.scopeName = t.scopeName, n
   }(r, ...t)]
  }(ew),
  [ex, eS] = ey(ew),
  eR = "DialogPortal",
  [eN, eL] = ey(eR, {
   forceMount: void 0
  }),
  ek = "DialogOverlay",
  eP = (0, v.forwardRef)((e, t) => {
   let n = eL(ek, e.__scopeDialog),
    {
     forceMount: r = n.forceMount,
     ...l
    } = e,
    o = eS(ek, e.__scopeDialog);
   return o.modal ? (0, v.createElement)(z, {
    present: r || o.open
   }, (0, v.createElement)(eD, (0, m.f)({}, l, {
    ref: t
   }))) : null
  }),
  eD = (0, v.forwardRef)((e, t) => {
   let {
    __scopeDialog: n,
    ...r
   } = e, l = eS(ek, n);
   return (0, v.createElement)(eE, {
    as: S,
    allowPinchZoom: !0,
    shards: [l.contentRef]
   }, (0, v.createElement)(k.div, (0, m.f)({
    "data-state": eF(l.open)
   }, r, {
    ref: t,
    style: {
     pointerEvents: "auto",
     ...r.style
    }
   })))
  }),
  eA = "DialogContent",
  eI = (0, v.forwardRef)((e, t) => {
   let n = eL(eA, e.__scopeDialog),
    {
     forceMount: r = n.forceMount,
     ...l
    } = e,
    o = eS(eA, e.__scopeDialog);
   return (0, v.createElement)(z, {
    present: r || o.open
   }, o.modal ? (0, v.createElement)(eM, (0, m.f)({}, l, {
    ref: t
   })) : (0, v.createElement)(eO, (0, m.f)({}, l, {
    ref: t
   })))
  }),
  eM = (0, v.forwardRef)((e, t) => {
   let n = eS(eA, e.__scopeDialog),
    r = (0, v.useRef)(null),
    l = g(t, n.contentRef, r);
   return (0, v.useEffect)(() => {
    let e = r.current;
    if (e) return (0, eb.f)(e)
   }, []), (0, v.createElement)(eT, (0, m.f)({}, e, {
    ref: l,
    trapFocus: n.open,
    disableOutsidePointerEvents: !0,
    onCloseAutoFocus: p(e.onCloseAutoFocus, e => {
     var t;
     e.preventDefault(), null == (t = n.triggerRef.current) || t.focus()
    }),
    onPointerDownOutside: p(e.onPointerDownOutside, e => {
     let t = e.detail.originalEvent,
      n = 0 === t.button && !0 === t.ctrlKey;
     (2 === t.button || n) && e.preventDefault()
    }),
    onFocusOutside: p(e.onFocusOutside, e => e.preventDefault())
   }))
  }),
  eO = (0, v.forwardRef)((e, t) => {
   let n = eS(eA, e.__scopeDialog),
    r = (0, v.useRef)(!1);
   return (0, v.createElement)(eT, (0, m.f)({}, e, {
    ref: t,
    trapFocus: !1,
    disableOutsidePointerEvents: !1,
    onCloseAutoFocus: t => {
     var l, o;
     null == (l = e.onCloseAutoFocus) || l.call(e, t), t.defaultPrevented || (r.current || null == (o = n.triggerRef.current) || o.focus(), t.preventDefault()), r.current = !1
    },
    onInteractOutside: t => {
     var l, o;
     null == (l = e.onInteractOutside) || l.call(e, t), t.defaultPrevented || (r.current = !0);
     let a = t.target;
     (null == (o = n.triggerRef.current) ? void 0 : o.contains(a)) && t.preventDefault()
    }
   }))
  }),
  eT = (0, v.forwardRef)((e, t) => {
   let {
    __scopeDialog: n,
    trapFocus: r,
    onOpenAutoFocus: l,
    onCloseAutoFocus: o,
    ...a
   } = e, u = eS(eA, n), i = g(t, (0, v.useRef)(null));
   return (0, v.useEffect)(() => {
    var e, t;
    let n = document.querySelectorAll("[data-radix-focus-guard]");
    return document.body.insertAdjacentElement("afterbegin", null != (e = n[0]) ? e : Y()), document.body.insertAdjacentElement("beforeend", null != (t = n[1]) ? t : Y()), q++, () => {
     1 === q && document.querySelectorAll("[data-radix-focus-guard]").forEach(e => e.remove()), q--
    }
   }, []), (0, v.createElement)(v.Fragment, null, (0, v.createElement)(F, {
    asChild: !0,
    loop: !0,
    trapped: r,
    onMountAutoFocus: l,
    onUnmountAutoFocus: o
   }, (0, v.createElement)(A, (0, m.f)({
    role: "dialog",
    id: u.contentId,
    "aria-describedby": u.descriptionId,
    "aria-labelledby": u.titleId,
    "data-state": eF(u.open)
   }, a, {
    ref: i,
    onDismiss: () => u.onOpenChange(!1)
   }))), !1)
  }),
  e_ = "DialogTitle";

 function eF(e) {
  return e ? "open" : "closed"
 }
 let [ej, e$] = function(e, t) {
  let n = (0, v.createContext)(t);

  function r(e) {
   let {
    children: t,
    ...r
   } = e, l = (0, v.useMemo)(() => r, Object.values(r));
   return (0, v.createElement)(n.Provider, {
    value: l
   }, t)
  }
  return r.displayName = e + "Provider", [r, function(r) {
   let l = (0, v.useContext)(n);
   if (l) return l;
   if (void 0 !== t) return t;
   throw Error(`\`${r}\` must be used within \`${e}\``)
  }]
 }("DialogTitleWarning", {
  contentName: eA,
  titleName: e_,
  docsSlug: "dialog"
 }), eU = e => {
  let {
   __scopeDialog: t,
   children: n,
   open: r,
   defaultOpen: l,
   onOpenChange: o,
   modal: a = !0
  } = e, u = (0, v.useRef)(null), i = (0, v.useRef)(null), [c = !1, s] = function({
   prop: e,
   defaultProp: t,
   onChange: n = () => {}
  }) {
   let [r, l] = function({
    defaultProp: e,
    onChange: t
   }) {
    let n = (0, v.useState)(e),
     [r] = n,
     l = (0, v.useRef)(r),
     o = C(t);
    return (0, v.useEffect)(() => {
     l.current !== r && (o(r), l.current = r)
    }, [r, l, o]), n
   }({
    defaultProp: t,
    onChange: n
   }), o = void 0 !== e, a = o ? e : r, u = C(n);
   return [a, (0, v.useCallback)(t => {
    if (o) {
     let n = "function" == typeof t ? t(e) : t;
     n !== e && u(n)
    } else l(t)
   }, [o, e, l, u])]
  }({
   prop: r,
   defaultProp: l,
   onChange: o
  });
  return (0, v.createElement)(ex, {
   scope: t,
   triggerRef: u,
   contentRef: i,
   contentId: y(),
   titleId: y(),
   descriptionId: y(),
   open: c,
   onOpenChange: s,
   onOpenToggle: (0, v.useCallback)(() => s(e => !e), [s]),
   modal: a
  }, n)
 }, eK = e => {
  let {
   __scopeDialog: t,
   forceMount: n,
   children: r,
   container: l
  } = e, o = eS(eR, t);
  return (0, v.createElement)(eN, {
   scope: t,
   forceMount: n
  }, v.Children.map(r, e => (0, v.createElement)(z, {
   present: n || o.open
  }, (0, v.createElement)(W, {
   asChild: !0,
   container: l
  }, e))))
 };
 var eB = '[cmdk-group=""]',
  eW = '[cmdk-group-items=""]',
  ez = '[cmdk-item=""]',
  eV = `${ez}:not([aria-disabled="true"])`,
  eq = "cmdk-item-select",
  eY = "data-value",
  eX = (e, t) => (function e(t, n, r, l, o, a, u) {
   if (a === n.length) return o === t.length ? 1 : .99;
   var f = `${o},${a}`;
   if (void 0 !== u[f]) return u[f];
   for (var m, v, p, h, g = l.charAt(a), E = r.indexOf(g, o), b = 0; E >= 0;)(m = e(t, n, r, l, E + 1, a + 1, u)) > b && (E === o ? m *= 1 : i.test(t.charAt(E - 1)) ? (m *= .8, (p = t.slice(o, E - 1).match(c)) && o > 0 && (m *= Math.pow(.999, p.length))) : s.test(t.charAt(E - 1)) ? (m *= .9, (h = t.slice(o, E - 1).match(d)) && o > 0 && (m *= Math.pow(.999, h.length))) : (m *= .17, o > 0 && (m *= Math.pow(.999, E - o))), t.charAt(E) !== n.charAt(a) && (m *= .9999)), (m < .1 && r.charAt(E - 1) === l.charAt(a + 1) || l.charAt(a + 1) === l.charAt(a) && r.charAt(E - 1) !== l.charAt(a)) && .1 * (v = e(t, n, r, l, E + 1, a + 2, u)) > m && (m = .1 * v), m > b && (b = m), E = r.indexOf(g, E + 1);
   return u[f] = b, b
  })(e, t, f(e), f(t), 0, 0, {}),
  eZ = v.createContext(void 0),
  eH = v.createContext(void 0),
  eG = v.createContext(void 0),
  eJ = v.forwardRef((e, t) => {
   let n = v.useRef(null),
    r = e8(() => {
     var t, n, r;
     return {
      search: "",
      value: null != (r = null != (n = e.value) ? n : null == (t = e.defaultValue) ? void 0 : t.toLowerCase()) ? r : "",
      filtered: {
       count: 0,
       items: new Map,
       groups: new Set
      }
     }
    }),
    l = e8(() => new Set),
    o = e8(() => new Map),
    a = e8(() => new Map),
    u = e8(() => new Set),
    i = e9(e),
    {
     label: c,
     children: s,
     value: d,
     onValueChange: f,
     filter: m,
     shouldFilter: p,
     vimBindings: h = !0,
     ...g
    } = e,
    E = v.useId(),
    b = v.useId(),
    w = v.useId(),
    y = tn();
   e5(() => {
    if (void 0 !== d) {
     let e = d.trim().toLowerCase();
     r.current.value = e, y(6, k), C.emit()
    }
   }, [d]);
   let C = v.useMemo(() => ({
     subscribe: e => (u.current.add(e), () => u.current.delete(e)),
     snapshot: () => r.current,
     setState: (e, t, n) => {
      var l, o, a;
      if (!Object.is(r.current[e], t)) {
       if (r.current[e] = t, "search" === e) L(), R(), y(1, N);
       else if ("value" === e)
        if ((null == (l = i.current) ? void 0 : l.value) !== void 0) {
         null == (a = (o = i.current).onValueChange) || a.call(o, null != t ? t : "");
         return
        } else n || y(5, k);
       C.emit()
      }
     },
     emit: () => {
      u.current.forEach(e => e())
     }
    }), []),
    x = v.useMemo(() => ({
     value: (e, t) => {
      t !== a.current.get(e) && (a.current.set(e, t), r.current.filtered.items.set(e, S(t)), y(2, () => {
       R(), C.emit()
      }))
     },
     item: (e, t) => (l.current.add(e), t && (o.current.has(t) ? o.current.get(t).add(e) : o.current.set(t, new Set([e]))), y(3, () => {
      L(), R(), r.current.value || N(), C.emit()
     }), () => {
      a.current.delete(e), l.current.delete(e), r.current.filtered.items.delete(e);
      let t = P();
      y(4, () => {
       L(), (null == t ? void 0 : t.getAttribute("id")) === e && N(), C.emit()
      })
     }),
     group: e => (o.current.has(e) || o.current.set(e, new Set), () => {
      a.current.delete(e), o.current.delete(e)
     }),
     filter: () => i.current.shouldFilter,
     label: c || e["aria-label"],
     commandRef: n,
     listId: E,
     inputId: w,
     labelId: b
    }), []);

   function S(e) {
    var t, n;
    let l = null != (n = null == (t = i.current) ? void 0 : t.filter) ? n : eX;
    return e ? l(e, r.current.search) : 0
   }

   function R() {
    if (!n.current || !r.current.search || !1 === i.current.shouldFilter) return;
    let e = r.current.filtered.items,
     t = [];
    r.current.filtered.groups.forEach(n => {
     let r = o.current.get(n),
      l = 0;
     r.forEach(t => {
      l = Math.max(e.get(t), l)
     }), t.push([n, l])
    });
    let l = n.current.querySelector('[cmdk-list-sizer=""]');
    D().sort((t, n) => {
     var r, l;
     let o = t.getAttribute(eY),
      a = n.getAttribute(eY);
     return (null != (r = e.get(a)) ? r : 0) - (null != (l = e.get(o)) ? l : 0)
    }).forEach(e => {
     let t = e.closest(eW);
     t ? t.appendChild(e.parentElement === t ? e : e.closest(`${eW} > *`)) : l.appendChild(e.parentElement === l ? e : e.closest(`${eW} > *`))
    }), t.sort((e, t) => t[1] - e[1]).forEach(e => {
     let t = n.current.querySelector(`${eB}[${eY}="${e[0]}"]`);
     null == t || t.parentElement.appendChild(t)
    })
   }

   function N() {
    let e = D().find(e => !e.ariaDisabled),
     t = null == e ? void 0 : e.getAttribute(eY);
    C.setState("value", t || void 0)
   }

   function L() {
    if (!r.current.search || !1 === i.current.shouldFilter) {
     r.current.filtered.count = l.current.size;
     return
    }
    r.current.filtered.groups = new Set;
    let e = 0;
    for (let t of l.current) {
     let n = S(a.current.get(t));
     r.current.filtered.items.set(t, n), n > 0 && e++
    }
    for (let [e, t] of o.current)
     for (let n of t)
      if (r.current.filtered.items.get(n) > 0) {
       r.current.filtered.groups.add(e);
       break
      } r.current.filtered.count = e
   }

   function k() {
    var e, t, n;
    let r = P();
    r && ((null == (e = r.parentElement) ? void 0 : e.firstChild) === r && (null == (n = null == (t = r.closest(eB)) ? void 0 : t.querySelector('[cmdk-group-heading=""]')) || n.scrollIntoView({
     block: "nearest"
    })), r.scrollIntoView({
     block: "nearest"
    }))
   }

   function P() {
    var e;
    return null == (e = n.current) ? void 0 : e.querySelector(`${ez}[aria-selected="true"]`)
   }

   function D() {
    return Array.from(n.current.querySelectorAll(eV))
   }

   function A(e) {
    let t = D()[e];
    t && C.setState("value", t.getAttribute(eY))
   }

   function I(e) {
    var t;
    let n = P(),
     r = D(),
     l = r.findIndex(e => e === n),
     o = r[l + e];
    null != (t = i.current) && t.loop && (o = l + e < 0 ? r[r.length - 1] : l + e === r.length ? r[0] : r[l + e]), o && C.setState("value", o.getAttribute(eY))
   }

   function M(e) {
    let t = P(),
     n = null == t ? void 0 : t.closest(eB),
     r;
    for (; n && !r;) r = null == (n = e > 0 ? function(e, t) {
     let n = e.nextElementSibling;
     for (; n;) {
      if (n.matches(t)) return n;
      n = n.nextElementSibling
     }
    }(n, eB) : function(e, t) {
     let n = e.previousElementSibling;
     for (; n;) {
      if (n.matches(t)) return n;
      n = n.previousElementSibling
     }
    }(n, eB)) ? void 0 : n.querySelector(eV);
    r ? C.setState("value", r.getAttribute(eY)) : I(e)
   }
   let O = () => A(D().length - 1),
    T = e => {
     e.preventDefault(), e.metaKey ? O() : e.altKey ? M(1) : I(1)
    },
    _ = e => {
     e.preventDefault(), e.metaKey ? A(0) : e.altKey ? M(-1) : I(-1)
    };
   return v.createElement("div", {
    ref: e7([n, t]),
    ...g,
    "cmdk-root": "",
    onKeyDown: e => {
     var t;
     if (null == (t = g.onKeyDown) || t.call(g, e), !e.defaultPrevented) switch (e.key) {
      case "n":
      case "j":
       h && e.ctrlKey && T(e);
       break;
      case "ArrowDown":
       T(e);
       break;
      case "p":
      case "k":
       h && e.ctrlKey && _(e);
       break;
      case "ArrowUp":
       _(e);
       break;
      case "Home":
       e.preventDefault(), A(0);
       break;
      case "End":
       e.preventDefault(), O();
       break;
      case "Enter":
       if (!e.nativeEvent.isComposing) {
        e.preventDefault();
        let t = P();
        if (t) {
         let e = new Event(eq);
         t.dispatchEvent(e)
        }
       }
     }
    }
   }, v.createElement("label", {
    "cmdk-label": "",
    htmlFor: x.inputId,
    id: x.labelId,
    style: tr
   }, c), v.createElement(eH.Provider, {
    value: C
   }, v.createElement(eZ.Provider, {
    value: x
   }, s)))
  }),
  eQ = v.forwardRef((e, t) => {
   var n, r;
   let l = v.useId(),
    o = v.useRef(null),
    a = v.useContext(eG),
    u = v.useContext(eZ),
    i = e9(e),
    c = null != (r = null == (n = i.current) ? void 0 : n.forceMount) ? r : null == a ? void 0 : a.forceMount;
   e5(() => u.item(l, null == a ? void 0 : a.id), []);
   let s = tt(l, o, [e.value, e.children, o]),
    d = v.useContext(eH),
    f = te(e => e.value && e.value === s.current),
    m = te(e => !!c || !1 === u.filter() || !e.search || e.filtered.items.get(l) > 0);

   function p() {
    var e, t;
    h(), null == (t = (e = i.current).onSelect) || t.call(e, s.current)
   }

   function h() {
    d.setState("value", s.current, !0)
   }
   if (v.useEffect(() => {
     let t = o.current;
     if (!(!t || e.disabled)) return t.addEventListener(eq, p), () => t.removeEventListener(eq, p)
    }, [m, e.onSelect, e.disabled]), !m) return null;
   let {
    disabled: g,
    value: E,
    onSelect: b,
    forceMount: w,
    ...y
   } = e;
   return v.createElement("div", {
    ref: e7([o, t]),
    ...y,
    id: l,
    "cmdk-item": "",
    role: "option",
    "aria-disabled": g || void 0,
    "aria-selected": f || void 0,
    "data-disabled": g || void 0,
    "data-selected": f || void 0,
    onPointerMove: g ? void 0 : h,
    onClick: g ? void 0 : p
   }, e.children)
  }),
  e0 = v.forwardRef((e, t) => {
   let {
    heading: n,
    children: r,
    forceMount: l,
    ...o
   } = e, a = v.useId(), u = v.useRef(null), i = v.useRef(null), c = v.useId(), s = v.useContext(eZ), d = te(e => !!l || !1 === s.filter() || !e.search || e.filtered.groups.has(a));
   e5(() => s.group(a), []), tt(a, u, [e.value, e.heading, i]);
   let f = v.useMemo(() => ({
     id: a,
     forceMount: l
    }), [l]),
    m = v.createElement(eG.Provider, {
     value: f
    }, r);
   return v.createElement("div", {
    ref: e7([u, t]),
    ...o,
    "cmdk-group": "",
    role: "presentation",
    hidden: !d || void 0
   }, n && v.createElement("div", {
    ref: i,
    "cmdk-group-heading": "",
    "aria-hidden": !0,
    id: c
   }, n), v.createElement("div", {
    "cmdk-group-items": "",
    role: "group",
    "aria-labelledby": n ? c : void 0
   }, m))
  }),
  e1 = v.forwardRef((e, t) => {
   let {
    alwaysRender: n,
    ...r
   } = e, l = v.useRef(null), o = te(e => !e.search);
   return n || o ? v.createElement("div", {
    ref: e7([l, t]),
    ...r,
    "cmdk-separator": "",
    role: "separator"
   }) : null
  }),
  e3 = v.forwardRef((e, t) => {
   let {
    onValueChange: n,
    ...r
   } = e, l = null != e.value, o = v.useContext(eH), a = te(e => e.search), u = te(e => e.value), i = v.useContext(eZ), c = v.useMemo(() => {
    var e;
    let t = null == (e = i.commandRef.current) ? void 0 : e.querySelector(`${ez}[${eY}="${u}"]`);
    return null == t ? void 0 : t.getAttribute("id")
   }, [u, i.commandRef]);
   return v.useEffect(() => {
    null != e.value && o.setState("search", e.value)
   }, [e.value]), v.createElement("input", {
    ref: t,
    ...r,
    "cmdk-input": "",
    autoComplete: "off",
    autoCorrect: "off",
    spellCheck: !1,
    "aria-autocomplete": "list",
    role: "combobox",
    "aria-expanded": !0,
    "aria-controls": i.listId,
    "aria-labelledby": i.labelId,
    "aria-activedescendant": c,
    id: i.inputId,
    type: "text",
    value: l ? e.value : a,
    onChange: e => {
     l || o.setState("search", e.target.value), null == n || n(e.target.value)
    }
   })
  }),
  e2 = v.forwardRef((e, t) => {
   let {
    children: n,
    ...r
   } = e, l = v.useRef(null), o = v.useRef(null), a = v.useContext(eZ);
   return v.useEffect(() => {
    if (o.current && l.current) {
     let e = o.current,
      t = l.current,
      n, r = new ResizeObserver(() => {
       n = requestAnimationFrame(() => {
        let n = e.offsetHeight;
        t.style.setProperty("--cmdk-list-height", n.toFixed(1) + "px")
       })
      });
     return r.observe(e), () => {
      cancelAnimationFrame(n), r.unobserve(e)
     }
    }
   }, []), v.createElement("div", {
    ref: e7([l, t]),
    ...r,
    "cmdk-list": "",
    role: "listbox",
    "aria-label": "Suggestions",
    id: a.listId,
    "aria-labelledby": a.inputId
   }, v.createElement("div", {
    ref: o,
    "cmdk-list-sizer": ""
   }, n))
  }),
  e4 = v.forwardRef((e, t) => {
   let {
    open: n,
    onOpenChange: r,
    overlayClassName: l,
    contentClassName: o,
    container: a,
    ...u
   } = e;
   return v.createElement(eU, {
    open: n,
    onOpenChange: r
   }, v.createElement(eK, {
    container: a
   }, v.createElement(eP, {
    "cmdk-overlay": "",
    className: l
   }), v.createElement(eI, {
    "aria-label": e.label,
    "cmdk-dialog": "",
    className: o
   }, v.createElement(eJ, {
    ref: t,
    ...u
   }))))
  }),
  e6 = Object.assign(eJ, {
   List: e2,
   Item: eQ,
   Input: e3,
   Group: e0,
   Separator: e1,
   Dialog: e4,
   Empty: v.forwardRef((e, t) => {
    let n = v.useRef(!0),
     r = te(e => 0 === e.filtered.count);
    return v.useEffect(() => {
     n.current = !1
    }, []), n.current || !r ? null : v.createElement("div", {
     ref: t,
     ...e,
     "cmdk-empty": "",
     role: "presentation"
    })
   }),
   Loading: v.forwardRef((e, t) => {
    let {
     progress: n,
     children: r,
     ...l
    } = e;
    return v.createElement("div", {
     ref: t,
     ...l,
     "cmdk-loading": "",
     role: "progressbar",
     "aria-valuenow": n,
     "aria-valuemin": 0,
     "aria-valuemax": 100,
     "aria-label": "Loading..."
    }, v.createElement("div", {
     "aria-hidden": !0
    }, r))
   })
  });

 function e9(e) {
  let t = v.useRef(e);
  return e5(() => {
   t.current = e
  }), t
 }
 var e5 = "u" < typeof window ? v.useEffect : v.useLayoutEffect;

 function e8(e) {
  let t = v.useRef();
  return void 0 === t.current && (t.current = e()), t
 }

 function e7(e) {
  return t => {
   e.forEach(e => {
    "function" == typeof e ? e(t) : null != e && (e.current = t)
   })
  }
 }

 function te(e) {
  let t = v.useContext(eH),
   n = () => e(t.snapshot());
  return v.useSyncExternalStore(t.subscribe, n, n)
 }

 function tt(e, t, n) {
  let r = v.useRef(),
   l = v.useContext(eZ);
  return e5(() => {
   var o;
   let a = (() => {
    var e;
    for (let t of n) {
     if ("string" == typeof t) return t.trim().toLowerCase();
     if ("object" == typeof t && "current" in t) return t.current ? null == (e = t.current.textContent) ? void 0 : e.trim().toLowerCase() : r.current
    }
   })();
   l.value(e, a), null == (o = t.current) || o.setAttribute(eY, a), r.current = a
  }), r
 }
 var tn = () => {
   let [e, t] = v.useState(), n = e8(() => new Map);
   return e5(() => {
    n.current.forEach(e => e()), n.current = new Map
   }, [e]), (e, r) => {
    n.current.set(e, r), t({})
   }
  },
  tr = {
   position: "absolute",
   width: "1px",
   height: "1px",
   padding: "0",
   margin: "-1px",
   overflow: "hidden",
   clip: "rect(0, 0, 0, 0)",
   whiteSpace: "nowrap",
   borderWidth: "0"
  };

 function tl(e) {
  return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
 }
 let to = "h-[1px] bg-border-subtle",
  ta = "relative cursor-pointer select-none flex items-center gap-2 my-1 p-[4px] -m-[4px] rounded-lg text-[14px] font-semibold data-[current]:bg-palette-blue-100 data-[current]:text-palette-blue-800 data-[selected=true]:bg-default-hover data-[selected=true]:data-[current]:bg-palette-blue-200",
  tu = (0, v.forwardRef)((e, t) => {
   let {
    className: n,
    defaultValue: i,
    value: c,
    onChange: s,
    users: d,
    children: f,
    labels: m,
    maxVisibleUsers: p,
    trapFocus: h = !0,
    ...g
   } = e, [E, b] = (0, v.useState)(c ? String(c.id) : ""), [w, y] = (0, v.useState)(""), C = (0, v.useRef)(!1), x = (0, v.useMemo)(() => {
    let e = new Map;
    for (let t of d) {
     let n = {
      ...t,
      name: tl(t.name.toLowerCase())
     };
     e.set(String(t.id), n)
    }
    return e
   }, [d]), S = (0, v.useMemo)(() => {
    if (!w) return d;
    let e = tl(w.toLowerCase());
    return d.filter(t => tl(t.name.toLowerCase()).includes(e))
   }, [d, w]), R = null == p ? S : S.slice(0, p), N = (0, v.useRef)(!1), L = (0, v.useCallback)(e => {
    if (e) {
     let t = e.scrollIntoView;
     e.scrollIntoView = function(...e) {
      N.current || t.apply(this, e)
     }
    }
   }, []), k = (0, u.f)({
    trapFocus: h,
    setFocus: !0,
    cancelEvents: h
   });
   return (0, r.jsxs)(e6, {
    ref: t,
    className: "flex flex-col w-[280px] gap-3 p-4",
    value: E,
    onValueChange: e => {
     C.current ? b(e) : C.current = !0
    },
    shouldFilter: !1,
    onPointerMove: () => {
     N.current = !0
    },
    onPointerLeave: () => {
     N.current = !1
    },
    onKeyDown: () => {
     N.current = !1
    },
    ...g,
    children: [(0, r.jsxs)("label", {
     className: "flex items-center m-0 p-[3px] bg-secondary border border-transparent rounded-lg focus-within:bg-default focus-within:border-focus",
     children: [(0, r.jsxs)("svg", {
      className: "m-1",
      width: "16",
      height: "16",
      viewBox: "0 0 16 16",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      children: [(0, r.jsx)("title", {
       children: "Search Icon"
      }), (0, r.jsx)("path", {
       d: "M12.8333 12.8334L10.3333 10.3334M3.16663 7.33341C3.16663 5.03223 5.03211 3.16675 7.33329 3.16675C9.63448 3.16675 11.5 5.03223 11.5 7.33341C11.5 9.6346 9.63448 11.5001 7.33329 11.5001C5.03211 11.5001 3.16663 9.6346 3.16663 7.33341Z",
       stroke: "currentColor",
       strokeLinecap: "round",
       strokeLinejoin: "round",
       strokeWidth: 1.5
      })]
     }), (0, r.jsx)(e6.Input, {
      className: "flex w-full bg-transparent outline-none border-none text-[14px] leading-[20px] p-[2px] text-subtle",
      placeholder: m?.searchPlaceholder ?? "Search..",
      ref: k,
      value: w,
      onValueChange: y
     })]
    }), (0, r.jsx)("div", {
     className: to
    }), (0, r.jsxs)(e6.List, {
     className: "otter-scrollbar overflow-y-auto max-h-[300px] scroll-py-3 py-3 -my-3 pl-1 -ml-1 pr-4 -mr-4 [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-solid [&::-webkit-scrollbar-thumb]:border-transparent [&::-webkit-scrollbar-thumb]:bg-clip-content last:scroll-pb-4 last:pb-4 last:-mb-4",
     children: [(0, r.jsx)(e6.Empty, {
      className: "p-1 text-center text-sm",
      children: m?.noUserFound ?? "No user found."
     }), (0, r.jsxs)(e6.Group, {
      children: [(0, r.jsxs)(e6.Item, {
       ref: L,
       value: "",
       onSelect: () => s?.(null),
       "data-testid": "no-assignee-item",
       className: (0, o.P)("hover:bg-default-hover", ta),
       children: [(0, r.jsx)(l.E, {
        size: "sm"
       }), (0, r.jsx)("div", {
        className: "flex-1 truncate",
        children: m?.noAssignee ?? "No assignee"
       })]
      }), R.map(e => {
       let t = e.id === c?.id;
       return (0, r.jsxs)(e6.Item, {
        "data-testid": `${e.name.split(" ").join("-").toLocaleLowerCase()}-item`,
        ref: L,
        value: String(e.id),
        className: ta,
        onSelect: e => {
         s && (c && String(c.id) === e || s(x.get(e) ?? null))
        },
        "data-current": t ? "" : void 0,
        children: [(0, r.jsx)(l.E, {
         size: "sm",
         name: e.name,
         imageUrl: e.avatar_url,
         "data-testid": `${e.name.split(" ").join("-").toLocaleLowerCase()}-avatar`
        }), (0, r.jsx)("div", {
         "data-testid": `${e.name.split(" ").join("-").toLocaleLowerCase()}-name`,
         className: "flex-1 min-w-0 truncate",
         children: e.name
        }), t && (0, r.jsx)(a.f, {
         size: 24
        })]
       }, e.id)
      })]
     }), R.length < S.length && (0, r.jsxs)("p", {
      className: "px-1 pt-2 text-palette-gray-600 text-xs",
      children: ["Showing ", R.length, " of ", S.length, " people. Search to narrow the list."]
     })]
    }), !1 !== f && null != f && (0, r.jsx)("div", {
     className: to
    }), f]
   })
  });
 tu.displayName = "UserSelect", e.s(["f", 0, tu], 341023), e.s([], 581603)
}, 282950, e => {
 "use strict";
 var t = e.i(832531),
  n = e.i(146524),
  r = e.i(196897),
  l = e.i(197842);
 e.s(["f", 0, e => {
  let {
   data: o
  } = (0, t.f)((0, l.f)());
  return (0, n.useMemo)(() => (o?.contacts ?? []).filter(t => null != t.id && (!!t.first_name || !!t.last_name || !!t.email) && t.id !== e).map(e => {
   let t = function({
    first_name: e,
    last_name: t,
    email: n
   }) {
    var l;
    let o = (0, r.A)(e, t);
    return o || ((l = n).split("@")[0] ?? l).split(/[._-]+/).filter(Boolean).map(e => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase()).join(" ")
   }(e);
   return {
    id: e.id,
    name: t,
    email: e.email,
    avatar_url: e.avatar_url ?? "",
    first_name: e.first_name ?? "",
    last_name: e.last_name ?? ""
   }
  }), [o?.contacts, e])
 }], 282950)
}]);

//# sourceMappingURL=356r2hg2yvyr6.js.map