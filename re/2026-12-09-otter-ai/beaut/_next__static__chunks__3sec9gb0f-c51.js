(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 506899, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(119836),
  n = e.i(353589),
  a = e.i(742598),
  o = e.i(428118),
  i = e.i(179086),
  d = e.i(391924),
  s = e.i(80441),
  l = e.i(341179),
  c = e.i(533631),
  u = e.i(126845),
  p = e.i(592932),
  f = e.i(577228),
  g = e.i(225472),
  b = e.i(669439),
  h = e.i(484278),
  v = e.i(84172),
  x = e.i(658160),
  m = e.i(739045),
  w = e.i(427938),
  y = e.i(888009),
  j = ["Enter", " "],
  C = ["ArrowUp", "PageDown", "End"],
  k = ["ArrowDown", "PageUp", "Home", ...C],
  M = {
   ltr: [...j, "ArrowRight"],
   rtl: [...j, "ArrowLeft"]
  },
  R = {
   ltr: ["ArrowLeft"],
   rtl: ["ArrowRight"]
  },
  P = "Menu",
  [D, N, _] = (0, d.f)(P),
  [E, T] = (0, a.c)(P, [_, f.y, h.B]),
  I = (0, f.y)(),
  O = (0, h.B)(),
  [S, F] = E(P),
  [A, L] = E(P),
  K = e => {
   let {
    __scopeMenu: r,
    open: n = !1,
    children: a,
    dir: o,
    onOpenChange: i,
    modal: d = !0
   } = e, l = I(r), [c, u] = t.useState(null), p = t.useRef(!1), g = (0, x.f)(i), b = (0, s.f)(o);
   return t.useEffect(() => {
    let e = () => {
      p.current = !0, document.addEventListener("pointerdown", t, {
       capture: !0,
       once: !0
      }), document.addEventListener("pointermove", t, {
       capture: !0,
       once: !0
      })
     },
     t = () => p.current = !1;
    return document.addEventListener("keydown", e, {
     capture: !0
    }), () => {
     document.removeEventListener("keydown", e, {
      capture: !0
     }), document.removeEventListener("pointerdown", t, {
      capture: !0
     }), document.removeEventListener("pointermove", t, {
      capture: !0
     })
    }
   }, []), (0, y.jsx)(f.F, {
    ...l,
    children: (0, y.jsx)(S, {
     scope: r,
     open: n,
     onOpenChange: g,
     content: c,
     onContentChange: u,
     children: (0, y.jsx)(A, {
      scope: r,
      onClose: t.useCallback(() => g(!1), [g]),
      isUsingKeyboardRef: p,
      dir: b,
      modal: d,
      children: a
     })
    })
   })
  };
 K.displayName = P;
 var V = t.forwardRef((e, t) => {
  let {
   __scopeMenu: r,
   ...n
  } = e, a = I(r);
  return (0, y.jsx)(f.g, {
   ...a,
   ...n,
   ref: t
  })
 });
 V.displayName = "MenuAnchor";
 var z = "MenuPortal",
  [U, B] = E(z, {
   forceMount: void 0
  }),
  $ = e => {
   let {
    __scopeMenu: t,
    forceMount: r,
    children: n,
    container: a
   } = e, o = F(z, t);
   return (0, y.jsx)(U, {
    scope: t,
    forceMount: r,
    children: (0, y.jsx)(b.f, {
     present: r || o.open,
     children: (0, y.jsx)(g.f, {
      asChild: !0,
      container: a,
      children: n
     })
    })
   })
  };
 $.displayName = z;
 var G = "MenuContent",
  [X, Q] = E(G),
  Y = t.forwardRef((e, t) => {
   let r = B(G, e.__scopeMenu),
    {
     forceMount: n = r.forceMount,
     ...a
    } = e,
    o = F(G, e.__scopeMenu),
    i = L(G, e.__scopeMenu);
   return (0, y.jsx)(D.Provider, {
    scope: e.__scopeMenu,
    children: (0, y.jsx)(b.f, {
     present: n || o.open,
     children: (0, y.jsx)(D.Slot, {
      scope: e.__scopeMenu,
      children: i.modal ? (0, y.jsx)(H, {
       ...a,
       ref: t
      }) : (0, y.jsx)(W, {
       ...a,
       ref: t
      })
     })
    })
   })
  }),
  H = t.forwardRef((e, a) => {
   let o = F(G, e.__scopeMenu),
    i = t.useRef(null),
    d = (0, n.j)(a, i);
   return t.useEffect(() => {
    let e = i.current;
    if (e) return (0, m.f)(e)
   }, []), (0, y.jsx)(Z, {
    ...e,
    ref: d,
    trapFocus: o.open,
    disableOutsidePointerEvents: o.open,
    disableOutsideScroll: !0,
    onFocusOutside: (0, r.f)(e.onFocusOutside, e => e.preventDefault(), {
     checkForDefaultPrevented: !1
    }),
    onDismiss: () => o.onOpenChange(!1)
   })
  }),
  W = t.forwardRef((e, t) => {
   let r = F(G, e.__scopeMenu);
   return (0, y.jsx)(Z, {
    ...e,
    ref: t,
    trapFocus: !1,
    disableOutsidePointerEvents: !1,
    disableOutsideScroll: !1,
    onDismiss: () => r.onOpenChange(!1)
   })
  }),
  q = (0, v.B)("MenuContent.ScrollLock"),
  Z = t.forwardRef((e, a) => {
   let {
    __scopeMenu: o,
    loop: i = !1,
    trapFocus: d,
    onOpenAutoFocus: s,
    onCloseAutoFocus: p,
    disableOutsidePointerEvents: g,
    onEntryFocus: b,
    onEscapeKeyDown: v,
    onPointerDownOutside: x,
    onFocusOutside: m,
    onInteractOutside: j,
    onDismiss: M,
    disableOutsideScroll: R,
    ...P
   } = e, D = F(G, o), _ = L(G, o), E = I(o), T = O(o), S = N(o), [A, K] = t.useState(null), V = t.useRef(null), z = (0, n.j)(a, V, D.onContentChange), U = t.useRef(0), B = t.useRef(""), $ = t.useRef(0), Q = t.useRef(null), Y = t.useRef("right"), H = t.useRef(0), W = R ? w.f : t.Fragment;
   t.useEffect(() => () => window.clearTimeout(U.current), []), (0, c.f)();
   let Z = t.useCallback(e => {
    var t, r;
    let n = Y.current;
    return "pointerleave" === e.type && e.clientX !== H.current && (n = e.clientX > H.current ? "right" : "left"), n === Q.current?.side && (t = e, !!(r = Q.current?.area) && function(e, t) {
     let {
      x: r,
      y: n
     } = e, a = !1;
     for (let e = 0, o = t.length - 1; e < t.length; o = e++) {
      let i = t[e],
       d = t[o],
       s = i.x,
       l = i.y,
       c = d.x,
       u = d.y;
      l > n != u > n && r < (c - s) * (n - l) / (u - l) + s && (a = !a)
     }
     return a
    }({
     x: t.clientX,
     y: t.clientY
    }, r))
   }, []);
   return (0, y.jsx)(X, {
    scope: o,
    searchRef: B,
    onItemEnter: t.useCallback(e => {
     Z(e) && e.preventDefault()
    }, [Z]),
    onItemLeave: t.useCallback(e => {
     Z(e) || (V.current?.focus(), K(null))
    }, [Z]),
    onTriggerLeave: t.useCallback(e => {
     Z(e) && e.preventDefault()
    }, [Z]),
    pointerGraceTimerRef: $,
    onPointerGraceIntentChange: t.useCallback(e => {
     Q.current = e
    }, []),
    children: (0, y.jsx)(W, {
     ...R ? {
      as: q,
      allowPinchZoom: !0
     } : void 0,
     children: (0, y.jsx)(u.f, {
      asChild: !0,
      trapped: d,
      onMountAutoFocus: (0, r.f)(s, e => {
       e.preventDefault(), V.current?.focus({
        preventScroll: !0
       })
      }),
      onUnmountAutoFocus: p,
      children: (0, y.jsx)(l.V, {
       asChild: !0,
       disableOutsidePointerEvents: g,
       onEscapeKeyDown: v,
       onPointerDownOutside: x,
       onFocusOutside: m,
       onInteractOutside: j,
       onDismiss: M,
       children: (0, y.jsx)(h.F, {
        asChild: !0,
        ...T,
        dir: _.dir,
        orientation: "vertical",
        loop: i,
        currentTabStopId: A,
        onCurrentTabStopIdChange: K,
        onEntryFocus: (0, r.f)(b, e => {
         _.isUsingKeyboardRef.current || e.preventDefault()
        }),
        preventScrollOnEntryFocus: !0,
        children: (0, y.jsx)(f.c, {
         role: "menu",
         "aria-orientation": "vertical",
         "data-state": eR(D.open),
         "data-radix-menu-content": "",
         dir: _.dir,
         ...E,
         ...P,
         ref: z,
         style: {
          outline: "none",
          ...P.style
         },
         onKeyDown: (0, r.f)(P.onKeyDown, e => {
          let t = e.target.closest("[data-radix-menu-content]") === e.currentTarget,
           r = e.ctrlKey || e.altKey || e.metaKey,
           n = 1 === e.key.length;
          if (t) {
           var a;
           let t, o, i, d, s, l;
           "Tab" === e.key && e.preventDefault(), !r && n && (a = e.key, t = B.current + a, o = S().filter(e => !e.disabled), i = document.activeElement, d = o.find(e => e.ref.current === i)?.textValue, s = function(e, t, r) {
            var n;
            let a = t.length > 1 && Array.from(t).every(e => e === t[0]) ? t[0] : t,
             o = r ? e.indexOf(r) : -1,
             i = (n = Math.max(o, 0), e.map((t, r) => e[(n + r) % e.length]));
            1 === a.length && (i = i.filter(e => e !== r));
            let d = i.find(e => e.toLowerCase().startsWith(a.toLowerCase()));
            return d !== r ? d : void 0
           }(o.map(e => e.textValue), t, d), l = o.find(e => e.textValue === s)?.ref.current, function e(t) {
            B.current = t, window.clearTimeout(U.current), "" !== t && (U.current = window.setTimeout(() => e(""), 1e3))
           }(t), l && setTimeout(() => l.focus()))
          }
          let o = V.current;
          if (e.target !== o || !k.includes(e.key)) return;
          e.preventDefault();
          let i = S().filter(e => !e.disabled).map(e => e.ref.current);
          C.includes(e.key) && i.reverse(),
           function(e) {
            let t = document.activeElement;
            for (let r of e)
             if (r === t || (r.focus(), document.activeElement !== t)) return
           }(i)
         }),
         onBlur: (0, r.f)(e.onBlur, e => {
          e.currentTarget.contains(e.target) || (window.clearTimeout(U.current), B.current = "")
         }),
         onPointerMove: (0, r.f)(e.onPointerMove, eN(e => {
          let t = e.target,
           r = H.current !== e.clientX;
          e.currentTarget.contains(t) && r && (Y.current = e.clientX > H.current ? "right" : "left", H.current = e.clientX)
         }))
        })
       })
      })
     })
    })
   })
  });
 Y.displayName = G;
 var J = t.forwardRef((e, t) => {
  let {
   __scopeMenu: r,
   ...n
  } = e;
  return (0, y.jsx)(i.V.div, {
   role: "group",
   ...n,
   ref: t
  })
 });
 J.displayName = "MenuGroup";
 var ee = t.forwardRef((e, t) => {
  let {
   __scopeMenu: r,
   ...n
  } = e;
  return (0, y.jsx)(i.V.div, {
   ...n,
   ref: t
  })
 });
 ee.displayName = "MenuLabel";
 var et = "MenuItem",
  er = "menu.itemSelect",
  en = t.forwardRef((e, a) => {
   let {
    disabled: o = !1,
    onSelect: d,
    ...s
   } = e, l = t.useRef(null), c = L(et, e.__scopeMenu), u = Q(et, e.__scopeMenu), p = (0, n.j)(a, l), f = t.useRef(!1);
   return (0, y.jsx)(ea, {
    ...s,
    ref: p,
    disabled: o,
    onClick: (0, r.f)(e.onClick, () => {
     let e = l.current;
     if (!o && e) {
      let t = new CustomEvent(er, {
       bubbles: !0,
       cancelable: !0
      });
      e.addEventListener(er, e => d?.(e), {
       once: !0
      }), (0, i.u)(e, t), t.defaultPrevented ? f.current = !1 : c.onClose()
     }
    }),
    onPointerDown: t => {
     e.onPointerDown?.(t), f.current = !0
    },
    onPointerUp: (0, r.f)(e.onPointerUp, e => {
     f.current || e.currentTarget?.click()
    }),
    onKeyDown: (0, r.f)(e.onKeyDown, e => {
     let t = "" !== u.searchRef.current;
     o || t && " " === e.key || j.includes(e.key) && (e.currentTarget.click(), e.preventDefault())
    })
   })
  });
 en.displayName = et;
 var ea = t.forwardRef((e, a) => {
   let {
    __scopeMenu: o,
    disabled: d = !1,
    textValue: s,
    ...l
   } = e, c = Q(et, o), u = O(o), p = t.useRef(null), f = (0, n.j)(a, p), [g, b] = t.useState(!1), [v, x] = t.useState("");
   return t.useEffect(() => {
    let e = p.current;
    e && x((e.textContent ?? "").trim())
   }, [l.children]), (0, y.jsx)(D.ItemSlot, {
    scope: o,
    disabled: d,
    textValue: s ?? v,
    children: (0, y.jsx)(h.M, {
     asChild: !0,
     ...u,
     focusable: !d,
     children: (0, y.jsx)(i.V.div, {
      role: "menuitem",
      "data-highlighted": g ? "" : void 0,
      "aria-disabled": d || void 0,
      "data-disabled": d ? "" : void 0,
      ...l,
      ref: f,
      onPointerMove: (0, r.f)(e.onPointerMove, eN(e => {
       d ? c.onItemLeave(e) : (c.onItemEnter(e), e.defaultPrevented || e.currentTarget.focus({
        preventScroll: !0
       }))
      })),
      onPointerLeave: (0, r.f)(e.onPointerLeave, eN(e => c.onItemLeave(e))),
      onFocus: (0, r.f)(e.onFocus, () => b(!0)),
      onBlur: (0, r.f)(e.onBlur, () => b(!1))
     })
    })
   })
  }),
  eo = t.forwardRef((e, t) => {
   let {
    checked: n = !1,
    onCheckedChange: a,
    ...o
   } = e;
   return (0, y.jsx)(ef, {
    scope: e.__scopeMenu,
    checked: n,
    children: (0, y.jsx)(en, {
     role: "menuitemcheckbox",
     "aria-checked": eP(n) ? "mixed" : n,
     ...o,
     ref: t,
     "data-state": eD(n),
     onSelect: (0, r.f)(o.onSelect, () => a?.(!!eP(n) || !n), {
      checkForDefaultPrevented: !1
     })
    })
   })
  });
 eo.displayName = "MenuCheckboxItem";
 var ei = "MenuRadioGroup",
  [ed, es] = E(ei, {
   value: void 0,
   onValueChange: () => {}
  }),
  el = t.forwardRef((e, t) => {
   let {
    value: r,
    onValueChange: n,
    ...a
   } = e, o = (0, x.f)(n);
   return (0, y.jsx)(ed, {
    scope: e.__scopeMenu,
    value: r,
    onValueChange: o,
    children: (0, y.jsx)(J, {
     ...a,
     ref: t
    })
   })
  });
 el.displayName = ei;
 var ec = "MenuRadioItem",
  eu = t.forwardRef((e, t) => {
   let {
    value: n,
    ...a
   } = e, o = es(ec, e.__scopeMenu), i = n === o.value;
   return (0, y.jsx)(ef, {
    scope: e.__scopeMenu,
    checked: i,
    children: (0, y.jsx)(en, {
     role: "menuitemradio",
     "aria-checked": i,
     ...a,
     ref: t,
     "data-state": eD(i),
     onSelect: (0, r.f)(a.onSelect, () => o.onValueChange?.(n), {
      checkForDefaultPrevented: !1
     })
    })
   })
  });
 eu.displayName = ec;
 var ep = "MenuItemIndicator",
  [ef, eg] = E(ep, {
   checked: !1
  }),
  eb = t.forwardRef((e, t) => {
   let {
    __scopeMenu: r,
    forceMount: n,
    ...a
   } = e, o = eg(ep, r);
   return (0, y.jsx)(b.f, {
    present: n || eP(o.checked) || !0 === o.checked,
    children: (0, y.jsx)(i.V.span, {
     ...a,
     ref: t,
     "data-state": eD(o.checked)
    })
   })
  });
 eb.displayName = ep;
 var eh = t.forwardRef((e, t) => {
  let {
   __scopeMenu: r,
   ...n
  } = e;
  return (0, y.jsx)(i.V.div, {
   role: "separator",
   "aria-orientation": "horizontal",
   ...n,
   ref: t
  })
 });
 eh.displayName = "MenuSeparator";
 var ev = t.forwardRef((e, t) => {
  let {
   __scopeMenu: r,
   ...n
  } = e, a = I(r);
  return (0, y.jsx)(f.j, {
   ...a,
   ...n,
   ref: t
  })
 });
 ev.displayName = "MenuArrow";
 var ex = "MenuSub",
  [em, ew] = E(ex),
  ey = e => {
   let {
    __scopeMenu: r,
    children: n,
    open: a = !1,
    onOpenChange: o
   } = e, i = F(ex, r), d = I(r), [s, l] = t.useState(null), [c, u] = t.useState(null), g = (0, x.f)(o);
   return t.useEffect(() => (!1 === i.open && g(!1), () => g(!1)), [i.open, g]), (0, y.jsx)(f.F, {
    ...d,
    children: (0, y.jsx)(S, {
     scope: r,
     open: a,
     onOpenChange: g,
     content: c,
     onContentChange: u,
     children: (0, y.jsx)(em, {
      scope: r,
      contentId: (0, p.f)(),
      triggerId: (0, p.f)(),
      trigger: s,
      onTriggerChange: l,
      children: n
     })
    })
   })
  };
 ey.displayName = ex;
 var ej = "MenuSubTrigger",
  eC = t.forwardRef((e, a) => {
   let o = F(ej, e.__scopeMenu),
    i = L(ej, e.__scopeMenu),
    d = ew(ej, e.__scopeMenu),
    s = Q(ej, e.__scopeMenu),
    l = t.useRef(null),
    {
     pointerGraceTimerRef: c,
     onPointerGraceIntentChange: u
    } = s,
    p = {
     __scopeMenu: e.__scopeMenu
    },
    f = t.useCallback(() => {
     l.current && window.clearTimeout(l.current), l.current = null
    }, []);
   return t.useEffect(() => f, [f]), t.useEffect(() => {
    let e = c.current;
    return () => {
     window.clearTimeout(e), u(null)
    }
   }, [c, u]), (0, y.jsx)(V, {
    asChild: !0,
    ...p,
    children: (0, y.jsx)(ea, {
     id: d.triggerId,
     "aria-haspopup": "menu",
     "aria-expanded": o.open,
     "aria-controls": d.contentId,
     "data-state": eR(o.open),
     ...e,
     ref: (0, n.Q)(a, d.onTriggerChange),
     onClick: t => {
      e.onClick?.(t), e.disabled || t.defaultPrevented || (t.currentTarget.focus(), o.open || o.onOpenChange(!0))
     },
     onPointerMove: (0, r.f)(e.onPointerMove, eN(t => {
      s.onItemEnter(t), !t.defaultPrevented && (e.disabled || o.open || l.current || (s.onPointerGraceIntentChange(null), l.current = window.setTimeout(() => {
       o.onOpenChange(!0), f()
      }, 100)))
     })),
     onPointerLeave: (0, r.f)(e.onPointerLeave, eN(e => {
      f();
      let t = o.content?.getBoundingClientRect();
      if (t) {
       let r = o.content?.dataset.side,
        n = "right" === r,
        a = t[n ? "left" : "right"],
        i = t[n ? "right" : "left"];
       s.onPointerGraceIntentChange({
        area: [{
         x: e.clientX + (n ? -5 : 5),
         y: e.clientY
        }, {
         x: a,
         y: t.top
        }, {
         x: i,
         y: t.top
        }, {
         x: i,
         y: t.bottom
        }, {
         x: a,
         y: t.bottom
        }],
        side: r
       }), window.clearTimeout(c.current), c.current = window.setTimeout(() => s.onPointerGraceIntentChange(null), 300)
      } else {
       if (s.onTriggerLeave(e), e.defaultPrevented) return;
       s.onPointerGraceIntentChange(null)
      }
     })),
     onKeyDown: (0, r.f)(e.onKeyDown, t => {
      let r = "" !== s.searchRef.current;
      e.disabled || r && " " === t.key || M[i.dir].includes(t.key) && (o.onOpenChange(!0), o.content?.focus(), t.preventDefault())
     })
    })
   })
  });
 eC.displayName = ej;
 var ek = "MenuSubContent",
  eM = t.forwardRef((e, a) => {
   let o = B(G, e.__scopeMenu),
    {
     forceMount: i = o.forceMount,
     ...d
    } = e,
    s = F(G, e.__scopeMenu),
    l = L(G, e.__scopeMenu),
    c = ew(ek, e.__scopeMenu),
    u = t.useRef(null),
    p = (0, n.j)(a, u);
   return (0, y.jsx)(D.Provider, {
    scope: e.__scopeMenu,
    children: (0, y.jsx)(b.f, {
     present: i || s.open,
     children: (0, y.jsx)(D.Slot, {
      scope: e.__scopeMenu,
      children: (0, y.jsx)(Z, {
       id: c.contentId,
       "aria-labelledby": c.triggerId,
       ...d,
       ref: p,
       align: "start",
       side: "rtl" === l.dir ? "left" : "right",
       disableOutsidePointerEvents: !1,
       disableOutsideScroll: !1,
       trapFocus: !1,
       onOpenAutoFocus: e => {
        l.isUsingKeyboardRef.current && u.current?.focus(), e.preventDefault()
       },
       onCloseAutoFocus: e => e.preventDefault(),
       onFocusOutside: (0, r.f)(e.onFocusOutside, e => {
        e.target !== c.trigger && s.onOpenChange(!1)
       }),
       onEscapeKeyDown: (0, r.f)(e.onEscapeKeyDown, e => {
        l.onClose(), e.preventDefault()
       }),
       onKeyDown: (0, r.f)(e.onKeyDown, e => {
        let t = e.currentTarget.contains(e.target),
         r = R[l.dir].includes(e.key);
        t && r && (s.onOpenChange(!1), c.trigger?.focus(), e.preventDefault())
       })
      })
     })
    })
   })
  });

 function eR(e) {
  return e ? "open" : "closed"
 }

 function eP(e) {
  return "indeterminate" === e
 }

 function eD(e) {
  return eP(e) ? "indeterminate" : e ? "checked" : "unchecked"
 }

 function eN(e) {
  return t => "mouse" === t.pointerType ? e(t) : void 0
 }
 eM.displayName = ek;
 var e_ = "DropdownMenu",
  [eE, eT] = (0, a.c)(e_, [T]),
  eI = T(),
  [eO, eS] = eE(e_),
  eF = e => {
   let {
    __scopeDropdownMenu: r,
    children: n,
    dir: a,
    open: i,
    defaultOpen: d,
    onOpenChange: s,
    modal: l = !0
   } = e, c = eI(r), u = t.useRef(null), [f, g] = (0, o.f)({
    prop: i,
    defaultProp: d ?? !1,
    onChange: s,
    caller: e_
   });
   return (0, y.jsx)(eO, {
    scope: r,
    triggerId: (0, p.f)(),
    triggerRef: u,
    contentId: (0, p.f)(),
    open: f,
    onOpenChange: g,
    onOpenToggle: t.useCallback(() => g(e => !e), [g]),
    modal: l,
    children: (0, y.jsx)(K, {
     ...c,
     open: f,
     onOpenChange: g,
     dir: a,
     modal: l,
     children: n
    })
   })
  };
 eF.displayName = e_;
 var eA = "DropdownMenuTrigger",
  eL = t.forwardRef((e, t) => {
   let {
    __scopeDropdownMenu: a,
    disabled: o = !1,
    ...d
   } = e, s = eS(eA, a), l = eI(a);
   return (0, y.jsx)(V, {
    asChild: !0,
    ...l,
    children: (0, y.jsx)(i.V.button, {
     type: "button",
     id: s.triggerId,
     "aria-haspopup": "menu",
     "aria-expanded": s.open,
     "aria-controls": s.open ? s.contentId : void 0,
     "data-state": s.open ? "open" : "closed",
     "data-disabled": o ? "" : void 0,
     disabled: o,
     ...d,
     ref: (0, n.Q)(t, s.triggerRef),
     onPointerDown: (0, r.f)(e.onPointerDown, e => {
      !o && 0 === e.button && !1 === e.ctrlKey && (s.onOpenToggle(), s.open || e.preventDefault())
     }),
     onKeyDown: (0, r.f)(e.onKeyDown, e => {
      !o && (["Enter", " "].includes(e.key) && s.onOpenToggle(), "ArrowDown" === e.key && s.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(e.key) && e.preventDefault())
     })
    })
   })
  });
 eL.displayName = eA;
 var eK = e => {
  let {
   __scopeDropdownMenu: t,
   ...r
  } = e, n = eI(t);
  return (0, y.jsx)($, {
   ...n,
   ...r
  })
 };
 eK.displayName = "DropdownMenuPortal";
 var eV = "DropdownMenuContent",
  ez = t.forwardRef((e, n) => {
   let {
    __scopeDropdownMenu: a,
    ...o
   } = e, i = eS(eV, a), d = eI(a), s = t.useRef(!1);
   return (0, y.jsx)(Y, {
    id: i.contentId,
    "aria-labelledby": i.triggerId,
    ...d,
    ...o,
    ref: n,
    onCloseAutoFocus: (0, r.f)(e.onCloseAutoFocus, e => {
     s.current || i.triggerRef.current?.focus(), s.current = !1, e.preventDefault()
    }),
    onInteractOutside: (0, r.f)(e.onInteractOutside, e => {
     let t = e.detail.originalEvent,
      r = 0 === t.button && !0 === t.ctrlKey,
      n = 2 === t.button || r;
     (!i.modal || n) && (s.current = !0)
    }),
    style: {
     ...e.style,
     "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
     "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
     "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
     "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
     "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
    }
   })
  });
 ez.displayName = eV;
 var eU = t.forwardRef((e, t) => {
  let {
   __scopeDropdownMenu: r,
   ...n
  } = e, a = eI(r);
  return (0, y.jsx)(J, {
   ...a,
   ...n,
   ref: t
  })
 });
 eU.displayName = "DropdownMenuGroup";
 var eB = t.forwardRef((e, t) => {
  let {
   __scopeDropdownMenu: r,
   ...n
  } = e, a = eI(r);
  return (0, y.jsx)(ee, {
   ...a,
   ...n,
   ref: t
  })
 });
 eB.displayName = "DropdownMenuLabel";
 var e$ = t.forwardRef((e, t) => {
  let {
   __scopeDropdownMenu: r,
   ...n
  } = e, a = eI(r);
  return (0, y.jsx)(en, {
   ...a,
   ...n,
   ref: t
  })
 });
 e$.displayName = "DropdownMenuItem";
 var eG = t.forwardRef((e, t) => {
  let {
   __scopeDropdownMenu: r,
   ...n
  } = e, a = eI(r);
  return (0, y.jsx)(eo, {
   ...a,
   ...n,
   ref: t
  })
 });
 eG.displayName = "DropdownMenuCheckboxItem";
 var eX = t.forwardRef((e, t) => {
  let {
   __scopeDropdownMenu: r,
   ...n
  } = e, a = eI(r);
  return (0, y.jsx)(el, {
   ...a,
   ...n,
   ref: t
  })
 });
 eX.displayName = "DropdownMenuRadioGroup";
 var eQ = t.forwardRef((e, t) => {
  let {
   __scopeDropdownMenu: r,
   ...n
  } = e, a = eI(r);
  return (0, y.jsx)(eu, {
   ...a,
   ...n,
   ref: t
  })
 });
 eQ.displayName = "DropdownMenuRadioItem";
 var eY = t.forwardRef((e, t) => {
  let {
   __scopeDropdownMenu: r,
   ...n
  } = e, a = eI(r);
  return (0, y.jsx)(eb, {
   ...a,
   ...n,
   ref: t
  })
 });
 eY.displayName = "DropdownMenuItemIndicator";
 var eH = t.forwardRef((e, t) => {
  let {
   __scopeDropdownMenu: r,
   ...n
  } = e, a = eI(r);
  return (0, y.jsx)(eh, {
   ...a,
   ...n,
   ref: t
  })
 });
 eH.displayName = "DropdownMenuSeparator", t.forwardRef((e, t) => {
  let {
   __scopeDropdownMenu: r,
   ...n
  } = e, a = eI(r);
  return (0, y.jsx)(ev, {
   ...a,
   ...n,
   ref: t
  })
 }).displayName = "DropdownMenuArrow";
 var eW = t.forwardRef((e, t) => {
  let {
   __scopeDropdownMenu: r,
   ...n
  } = e, a = eI(r);
  return (0, y.jsx)(eC, {
   ...a,
   ...n,
   ref: t
  })
 });
 eW.displayName = "DropdownMenuSubTrigger";
 var eq = t.forwardRef((e, t) => {
  let {
   __scopeDropdownMenu: r,
   ...n
  } = e, a = eI(r);
  return (0, y.jsx)(eM, {
   ...a,
   ...n,
   ref: t,
   style: {
    ...e.style,
    "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
    "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
    "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
    "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
    "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
   }
  })
 });
 eq.displayName = "DropdownMenuSubContent", e.s(["s", 0, eG, "c", 0, ez, "x", 0, eU, "M", 0, e$, "j", 0, eY, "Q", 0, eB, "z", 0, eK, "y", 0, eX, "X", 0, eQ, "F", 0, eF, "g", 0, eH, "q", 0, e => {
  let {
   __scopeDropdownMenu: t,
   children: r,
   open: n,
   onOpenChange: a,
   defaultOpen: i
  } = e, d = eI(t), [s, l] = (0, o.f)({
   prop: n,
   defaultProp: i ?? !1,
   onChange: a,
   caller: "DropdownMenuSub"
  });
  return (0, y.jsx)(ey, {
   ...d,
   open: s,
   onOpenChange: l,
   children: r
  })
 }, "_", 0, eq, "i", 0, eW, "d", 0, eL], 506899)
}, 423997, e => {
 "use strict";
 var t = e.i(986787),
  r = e.i(710506),
  n = class extends t.f {
   constructor(e, t) {
    super(e, t)
   }
   bindMethods() {
    super.bindMethods(), this.fetchNextPage = this.fetchNextPage.bind(this), this.fetchPreviousPage = this.fetchPreviousPage.bind(this)
   }
   setOptions(e) {
    super.setOptions({
     ...e,
     behavior: (0, r.T)()
    })
   }
   getOptimisticResult(e) {
    return e.behavior = (0, r.T)(), super.getOptimisticResult(e)
   }
   fetchNextPage(e) {
    return this.fetch({
     ...e,
     meta: {
      fetchMore: {
       direction: "forward"
      }
     }
    })
   }
   fetchPreviousPage(e) {
    return this.fetch({
     ...e,
     meta: {
      fetchMore: {
       direction: "backward"
      }
     }
    })
   }
   createResult(e, t) {
    let {
     state: n
    } = e, a = super.createResult(e, t), {
     isFetching: o,
     isRefetching: i,
     isError: d,
     isRefetchError: s
    } = a, l = n.fetchMeta?.fetchMore?.direction, c = d && "forward" === l, u = o && "forward" === l, p = d && "backward" === l, f = o && "backward" === l;
    return {
     ...a,
     fetchNextPage: this.fetchNextPage,
     fetchPreviousPage: this.fetchPreviousPage,
     hasNextPage: (0, r.B)(t, n.data),
     hasPreviousPage: (0, r.u)(t, n.data),
     isFetchNextPageError: c,
     isFetchingNextPage: u,
     isFetchPreviousPageError: p,
     isFetchingPreviousPage: f,
     isRefetchError: s && !c && !p,
     isRefetching: i && !u && !f
    }
   }
  },
  a = e.i(979303);
 e.s(["f", 0, function(e, t) {
  return (0, a.f)(e, n, t)
 }], 423997)
}, 701029, e => {
 "use strict";
 var t = e.i(923266),
  r = e.i(974809),
  n = e.i(747871);
 e.s(["f", 0, function(e) {
  return (0, r.f)(e, (0, n.f)((0, t.f)(e), 1))
 }])
}, 747871, e => {
 "use strict";
 var t = e.i(520291);
 e.s(["f", 0, function(e, r) {
  return (0, t.f)(e, -r)
 }])
}, 39674, 378928, 202962, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(461945),
  n = e.i(146524);
 let a = ["relative", "rounded-clean", "text-clean-foreground", "!font-regular", "before:absolute", "before:inset-0", "before:pointer-events-none", "before:rounded-[inherit]", "before:border", "before:border-clean-input"];
 e.s(["f", 0, a], 378928);
 var o = e.i(453484),
  i = e.i(662365),
  d = e.i(353660),
  s = e.i(558077),
  l = e.i(320590);

 function c(e) {
  e.preventDefault(), e.stopPropagation()
 }

 function u(e) {
  if ("Enter" === e.key || " " === e.key) return !0;
  if ("ArrowDown" !== e.key && "ArrowUp" !== e.key) return !1;
  let t = e.currentTarget.getAttribute("aria-haspopup") ?? ("combobox" === e.currentTarget.getAttribute("role") ? "listbox" : void 0);
  return "menu" === t || "true" === t || "listbox" === t
 }

 function p(e, t) {
  return {
   "data-loading": e,
   "aria-busy": e || void 0,
   onClickCapture: e ? c : t.onClickCapture,
   onAuxClickCapture: e ? c : t.onAuxClickCapture,
   onPointerDownCapture: e ? c : t.onPointerDownCapture,
   onKeyDownCapture: e ? e => {
    u(e) ? c(e) : t.onKeyDownCapture?.(e)
   } : t.onKeyDownCapture,
   onKeyUpCapture: e ? e => {
    u(e) ? c(e) : t.onKeyUpCapture?.(e)
   } : t.onKeyUpCapture
  }
 }

 function f({
  inline: e = !1
 }) {
  return (0, t.jsx)("span", {
   "aria-hidden": "true",
   className: e ? "pointer-events-none flex" : "pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
   children: (0, t.jsx)(l.f, {
    size: e ? 16 : void 0,
    style: {
     animation: "spin 1s linear infinite"
    },
    "data-testid": "loading-spinner"
   })
  })
 }
 e.s(["a", 0, f, "L", 0, p], 202962);
 let g = (0, o.F)({
   variants: {
    variant: {
     primary: ["bg-clean-accent", "text-clean-accent-foreground", "hover:bg-clean-accent-hover", "aria-expanded:bg-clean-accent-pressed", "active:bg-clean-accent-pressed", "aria-pressed:bg-clean-accent-pressed", "data-[state=on]:bg-clean-accent-pressed", "data-[loading=true]:bg-clean-accent-pressed", "disabled:!text-clean-accent-foreground", "disabled:!bg-clean-accent", "disabled:opacity-40"],
     secondary: ["bg-clean-muted", "text-clean-foreground", "hover:bg-clean-muted-hover", "aria-expanded:bg-clean-muted-pressed", "active:bg-clean-muted-pressed", "aria-pressed:bg-clean-muted-pressed", "data-[state=on]:bg-clean-muted-pressed", "data-[loading=true]:bg-clean-muted-pressed", "disabled:!text-clean-foreground", "disabled:!bg-clean-muted", "disabled:opacity-50"],
     tertiary: ["bg-transparent", "text-clean-foreground", "hover:bg-clean-interaction-hover", "aria-expanded:bg-clean-interaction-pressed", "active:bg-clean-interaction-pressed", "aria-pressed:bg-alpha-10", "data-[state=on]:bg-alpha-10", "data-[loading=true]:bg-alpha-10", "disabled:!text-clean-foreground", "disabled:!bg-transparent", "disabled:opacity-50"],
     tertiarySubtle: ["bg-transparent", "text-clean-muted-foreground", "hover:text-clean-foreground", "hover:bg-clean-interaction-hover", "aria-expanded:text-clean-foreground", "aria-expanded:bg-clean-interaction-pressed", "active:text-clean-foreground", "active:bg-clean-interaction-pressed", "aria-pressed:text-clean-foreground", "aria-pressed:bg-alpha-10", "data-[state=on]:text-clean-foreground", "data-[state=on]:bg-alpha-10", "disabled:!text-state-disabled", "disabled:!bg-transparent"],
     metadata: ["bg-transparent", "text-clean-secondary-foreground", "hover:text-clean-foreground", "hover:bg-clean-interaction-hover", "aria-expanded:bg-clean-interaction-pressed", "active:bg-clean-interaction-pressed", "disabled:!text-clean-secondary-foreground", "disabled:!bg-transparent"],
     link: ["bg-transparent", "text-clean-accent-text", "hover:text-clean-accent-hover", "dark:hover:text-clean-accent-text", "hover:bg-clean-interaction-hover", "aria-expanded:bg-clean-interaction-pressed", "active:bg-clean-interaction-pressed", "aria-pressed:bg-clean-interaction-pressed", "data-[loading=true]:bg-clean-interaction-hover", "disabled:!text-clean-muted-foreground", "disabled:!bg-transparent"],
     outline: ["bg-transparent", "text-clean-foreground", "before:border", "before:border-clean-border", "hover:bg-clean-interaction-hover", "aria-expanded:bg-clean-interaction-pressed", "active:bg-clean-interaction-pressed", "aria-pressed:bg-alpha-10", "data-[state=on]:bg-alpha-10", "data-[loading=true]:bg-alpha-10", "disabled:!bg-transparent", "disabled:opacity-50"],
     outlineSurface: ["bg-clean-surface", "text-clean-foreground", "before:border", "before:border-clean-border", "hover:bg-clean-interaction-hover", "aria-expanded:bg-clean-interaction-pressed", "active:bg-clean-interaction-pressed", "aria-pressed:bg-alpha-10", "data-[state=on]:bg-alpha-10", "data-[loading=true]:bg-alpha-10", "disabled:!bg-clean-surface", "disabled:opacity-50"],
     field: [...a, "bg-clean-popover", "pl-2.5", "gap-2", "[&_[data-label]]:px-0", "![--icon-size:var(--space-5)]", "data-[placeholder]:text-clean-muted-foreground", "enabled:hover:bg-clean-interaction-hover", "aria-expanded:before:border-clean-border-accent", "data-[focus-visible]:before:border-clean-border-accent", "data-[focus-visible]:!outline-none", "aria-[invalid=true]:before:!border-clean-border-error", "disabled:opacity-50"],
     inverse: ["bg-clean-inverse", "text-clean-inverse-foreground", "hover:bg-clean-inverse-hover", "aria-expanded:bg-clean-inverse-hover", "active:bg-clean-inverse-hover", "aria-pressed:bg-clean-inverse-hover", "data-[state=on]:bg-clean-inverse-hover", "data-[loading=true]:bg-clean-inverse-hover", "disabled:!text-clean-muted-foreground", "disabled:!bg-clean-muted", "disabled:opacity-50"],
     critical: ["bg-clean-status-danger-background", "text-clean-status-danger-foreground", "hover:bg-clean-status-danger-background-hover", "aria-expanded:bg-clean-status-danger-background-hover", "active:bg-clean-status-danger-background-hover", "aria-pressed:bg-clean-status-danger-background-hover", "data-[state=on]:bg-clean-status-danger-background-hover", "data-[loading=true]:bg-clean-status-danger-background-hover", "disabled:!text-clean-status-danger-foreground", "disabled:!bg-clean-status-danger-background", "disabled:opacity-50"],
     criticalGhost: ["bg-transparent", "text-clean-status-danger-solid", "dark:text-clean-status-danger-foreground", "hover:bg-clean-status-danger-background-hover", "aria-expanded:bg-clean-status-danger-background-hover", "active:bg-clean-status-danger-background-hover", "aria-pressed:bg-clean-status-danger-background-hover", "data-[state=on]:bg-clean-status-danger-background-hover", "data-[loading=true]:bg-clean-status-danger-background-hover", "disabled:!text-clean-status-danger-solid", "dark:disabled:!text-clean-status-danger-foreground", "disabled:!bg-transparent", "disabled:opacity-50"],
     play: ["bg-transparent", "text-clean-muted-foreground", "transition-transform", "hover:scale-[1.15]", "hover:text-clean-secondary-foreground", "data-[loading=true]:hover:scale-100", "data-[loading=true]:hover:text-clean-muted-foreground", "disabled:!bg-transparent", "disabled:!text-clean-muted-foreground", "disabled:opacity-50"]
    }
   }
  }),
  b = (0, o.s)(s.p, g, (0, o.F)({
   base: ["group", "inline-flex", "justify-between", "items-center", "rounded-clean", "[--icon-size:1.4em]", "[--avatar-size:1em]", "[--avatar-font-size:theme(fontSize.xs)]", "flex-none"],
   variants: {
    size: {
     inline: ["text-[13px]", "font-normal", "h-5", "px-0", "rounded-md", "min-w-0", "flex-initial", "[--icon-size:var(--space-5)]"],
     xs: ["text-xs", "h-6", "px-1.5", "rounded-md"],
     sm: ["text-xs", "h-7", "px-2"],
     md: ["text-sm", "h-8", "px-2"]
    }
   }
  })),
  h = (0, o.F)({
   base: ["flex", "only:mx-auto", "truncate"],
   variants: {
    size: {
     inline: ["block", "px-1"],
     xs: "px-0.5",
     sm: "px-0.5",
     md: "px-1"
    }
   }
  }),
  v = (0, n.forwardRef)((e, a) => {
   let {
    className: s,
    variant: l,
    size: c = "md",
    iconStart: u,
    iconEnd: g,
    asChild: v,
    loading: x = !1,
    children: m,
    onBlur: w,
    onFocus: y,
    "data-testid": j = `clean-button-${l}`,
    ...C
   } = e, k = x && "inline" === c, M = x && !k ? "opacity-0" : void 0, R = (0, i.f)(u) ? (0, t.jsx)("span", {
    "data-icon": "start",
    className: M,
    children: u
   }) : null, P = k ? (0, t.jsx)("span", {
    "data-icon": "end",
    children: (0, t.jsx)(f, {
     inline: !0
    })
   }) : (0, i.f)(g) ? (0, t.jsx)("span", {
    "data-icon": "end",
    className: M,
    children: g
   }) : null, D = (0, o.P)(h({
    size: c
   }), M), N = x && !k && (0, t.jsx)(f, {}), _ = v ? r.M : "button";
   return (0, t.jsx)(_, {
    ref: a,
    "data-testid": j,
    type: v ? void 0 : "button",
    className: b({
     variant: l,
     size: c,
     className: s
    }),
    ...(0, d.f)({
     onFocus: y,
     onBlur: w
    }),
    ...C,
    ...p(x, C),
    children: v && (0, n.isValidElement)(m) ? (0, n.cloneElement)(m, x ? p(!0, m.props) : void 0, R, (0, t.jsx)("span", {
     "data-label": !0,
     className: D,
     children: m.props.children
    }), P, N) : (0, t.jsxs)(t.Fragment, {
     children: [R, (0, t.jsx)("span", {
      "data-label": !0,
      className: D,
      children: m
     }), P, N]
    })
   })
  });
 Object.assign(v, {
  displayName: "CleanButton"
 }), e.s(["T", 0, v, "f", 0, g], 39674)
}, 199607, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(461945),
  n = e.i(146524),
  a = e.i(453484),
  o = e.i(353660),
  i = e.i(558077),
  d = e.i(39674),
  s = e.i(202962);
 let l = (0, a.s)(i.p, d.f, (0, a.F)({
   base: ["group", "flex", "items-center", "justify-center", "[--icon-size:1.4em]", "flex-none"],
   variants: {
    size: {
     xs: ["text-xs", "w-6", "h-6", "rounded-md"],
     sm: ["text-xs", "w-7", "h-7", "rounded-clean"],
     md: ["text-sm", "w-8", "h-8", "rounded-clean"]
    },
    shape: {
     circle: "rounded-full"
    }
   }
  })),
  c = (0, n.forwardRef)((e, i) => {
   let {
    className: d,
    variant: c,
    size: u = "md",
    shape: p,
    asChild: f,
    children: g,
    loading: b = !1,
    onBlur: h,
    onFocus: v,
    "data-testid": x = "clean-icon-button",
    ...m
   } = e, w = f ? r.M : "button", y = f && (0, n.isValidElement)(g), j = (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)("span", {
     className: (0, a.P)("inline-flex", b && "opacity-0"),
     children: y ? g.props.children : g
    }), b && (0, t.jsx)(s.a, {})]
   });
   return (0, t.jsx)(w, {
    ref: i,
    type: f ? void 0 : "button",
    "data-testid": x,
    className: l({
     variant: c,
     size: u,
     shape: p,
     className: d
    }),
    ...(0, o.f)({
     onFocus: v,
     onBlur: h
    }),
    ...m,
    ...(0, s.L)(b, m),
    children: y ? (0, n.cloneElement)(g, b ? (0, s.L)(!0, g.props) : void 0, j) : j
   })
  });
 Object.assign(c, {
  displayName: "CleanIconButton"
 }), e.s(["f", 0, c])
}, 557525, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(506899),
  n = e.i(146524),
  a = e.i(555767),
  o = e.i(962482);
 let i = r.F,
  d = r.d,
  s = r.x,
  l = e => e.split(" ").join("-").toLocaleLowerCase(),
  c = r.y,
  u = (0, n.forwardRef)((e, n) => {
   let {
    sideOffset: o = 8,
    asChild: i,
    children: d,
    itemFontWeight: s,
    "data-testid": c = "dropdown-menu-content",
    ...u
   } = e, p = l(c);
   return (0, t.jsx)(r.c, {
    ref: n,
    sideOffset: o,
    asChild: !0,
    ...u,
    children: (0, t.jsx)(a.D, {
     asChild: i,
     elevated: !0,
     itemFontWeight: s,
     "data-testid": p,
     children: d
    })
   })
  }),
  p = (0, n.forwardRef)((e, n) => {
   let {
    appendStart: o,
    appendEnd: i,
    asChild: d,
    children: s,
    "data-testid": c = "dropdown-menu-item",
    className: u,
    ...p
   } = e, f = l(c);
   return (0, t.jsx)(r.M, {
    ref: n,
    asChild: !0,
    ...p,
    children: (0, t.jsx)(a.E, {
     asChild: d,
     appendStart: o,
     appendEnd: i,
     className: u,
     "data-testid": f,
     children: s
    })
   })
  }),
  f = (0, n.forwardRef)((e, n) => {
   let {
    appendStart: o,
    appendEnd: i,
    "data-testid": d = "dropdown-menu-checkbox-item",
    asChild: s,
    children: c,
    checked: u,
    disabled: p,
    ...f
   } = e, g = l(d), b = !!p || void 0;
   return (0, t.jsx)(r.s, {
    ref: n,
    checked: u,
    ...f,
    disabled: b,
    asChild: !0,
    children: (0, t.jsx)(a.E, {
     asChild: s,
     appendStart: o,
     appendEnd: i,
     "data-testid": g,
     "data-state": !0 === u ? "checked" : "indeterminate" === u ? "indeterminate" : void 0,
     "data-disabled": b,
     children: c
    })
   })
  }),
  g = (0, n.forwardRef)((e, n) => {
   let {
    appendStart: o,
    appendEnd: i,
    asChild: d,
    children: s,
    "data-testid": c = "dropdown-menu-radio-item",
    ...u
   } = e, p = l(c);
   return (0, t.jsx)(r.X, {
    ref: n,
    asChild: !0,
    ...u,
    children: (0, t.jsx)(a.E, {
     appendStart: o,
     appendEnd: i,
     asChild: d,
     "data-testid": p,
     children: s
    })
   })
  }),
  b = (0, n.forwardRef)((e, n) => {
   let {
    asChild: o,
    children: i,
    "data-testid": d = "dropdown-menu-label",
    ...s
   } = e, c = l(d);
   return (0, t.jsx)(r.Q, {
    ref: n,
    asChild: !0,
    ...s,
    children: (0, t.jsx)(a.m, {
     asChild: o,
     "data-testid": c,
     children: i
    })
   })
  }),
  h = (0, n.forwardRef)((e, n) => {
   let {
    asChild: o,
    children: i,
    "data-testid": d = "dropdown-menu-separator",
    ...s
   } = e, c = l(d);
   return (0, t.jsx)(r.g, {
    ref: n,
    asChild: !0,
    ...s,
    children: (0, t.jsx)(a.y, {
     asChild: o,
     "data-testid": c,
     children: i
    })
   })
  }),
  v = (0, n.forwardRef)((e, n) => {
   let {
    asChild: o,
    children: i,
    "data-testid": d = "dropdown-menu-icon-item-indicator",
    ...s
   } = e, c = l(d);
   return (0, t.jsx)(r.j, {
    forceMount: !0,
    ref: n,
    asChild: !0,
    ...s,
    children: (0, t.jsx)(a.g, {
     asChild: o,
     "data-testid": c,
     children: i
    })
   })
  }),
  x = (0, n.forwardRef)((e, n) => {
   let {
    "data-testid": o = "dropdown-menu-checkbox-item-indicator",
    ...i
   } = e, d = l(o);
   return (0, t.jsx)(a.P, {
    asChild: !0,
    "data-testid": d,
    children: (0, t.jsx)(r.j, {
     forceMount: !0,
     ref: n,
     ...i
    })
   })
  });
 e.s(["G", 0, i, "Q", 0, f, "Y", 0, x, "L", 0, u, "P", 0, s, "r", 0, p, "B", 0, b, "t", 0, e => {
  let {
   "data-testid": n = "dropdown-menu-portal",
   ...a
  } = e, i = l(n);
  return (0, t.jsx)(r.z, {
   "data-testid": i,
   ...(0, o.M)(),
   ...a
  })
 }, "O", 0, c, "T", 0, g, "U", 0, h, "X", 0, d, "N", 0, v])
}, 716541, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524),
  n = e.i(453484);
 let a = (0, r.forwardRef)((e, a) => {
   let {
    className: i,
    fixed: d = !1,
    id: s,
    onTabIndexChange: l,
    onVerticalArrowKey: c,
    size: u = "md",
    tabIndex: p,
    tabs: f,
    "data-testid": g = "tabs-container"
   } = e, b = (0, r.useRef)([]), h = (0, r.useCallback)(e => {
    let t = null;
    if ("ArrowRight" === e.key) t = (p + 1) % f.length;
    else if ("ArrowLeft" === e.key) t = (p - 1 + f.length) % f.length;
    else if ("Home" === e.key) t = 0;
    else if ("End" === e.key) t = f.length - 1;
    else if (("ArrowUp" === e.key || "ArrowDown" === e.key) && c) return void c(e);
    null !== t && (e.preventDefault(), l?.(t), b.current[t]?.focus())
   }, [p, f.length, l, c]);
   return (0, t.jsx)("div", {
    ref: a,
    role: "tablist",
    className: o({
     fixed: d,
     size: u,
     className: i
    }),
    "data-testid": g,
    onKeyDown: h,
    children: f.map((e, r) => {
     let {
      label: a,
      icon: o,
      "data-testid": i
     } = "string" == typeof e ? {
      label: e
     } : e, c = p === r;
     return (0, t.jsx)("div", {
      role: "tab",
      ...s && {
       id: `${s}-tab-${r}`,
       "aria-controls": `${s}-tabpanel-${r}`
      },
      tabIndex: c ? 0 : -1,
      "aria-selected": c,
      ref: e => {
       b.current[r] = e
      },
      onClick: () => l?.(r),
      onKeyDown: e => {
       ("Enter" === e.key || " " === e.key) && (e.preventDefault(), l?.(r))
      },
      className: (0, n.P)("flex items-center justify-center whitespace-nowrap text-center", "font-semibold text-subtle hover:text-default", "relative -mb-[2px] group", d && "border-b-2 border-transparent data-[state=active]:border-state-selected", c && "text-default", "cursor-pointer", "outline-none focus-visible:ring-2 focus-visible:ring-state-selected focus-visible:ring-offset-1 focus-visible:rounded"),
      "data-testid": i ?? `tab-${a}`,
      children: (0, t.jsx)("div", {
       className: (0, n.P)("py-[var(--tabs-padding-y)] px-2.5 -mx-2 mb-3", "group-hover:bg-[rgba(5,5,5,0.04)]", "group-hover:rounded-lg", d && "w-full"),
       children: (0, t.jsx)("span", {
        className: (0, n.P)(!d && ["border-b-2", "border-transparent", "pb-[var(--tabs-padding-bottom)]", c && "border-state-selected"]),
        children: (0, t.jsxs)("span", {
         className: "inline-flex items-center gap-1",
         children: [a, null != o && (0, t.jsx)("span", {
          className: "inline-flex shrink-0 [&_svg]:block",
          children: o
         })]
        })
       })
      })
     }, `${a}-${r}`)
    })
   })
  }),
  o = (0, n.F)({
   base: ["flex", "border-b", "border-subtle", "[--tabs-padding-x:var(--space-4)]", "-mx-0.5"],
   variants: {
    fixed: {
     true: ["gap-0", "[&>*]:flex-auto"],
     false: "gap-4"
    },
    size: {
     md: ["text-sm", "[--tabs-padding-y:var(--space-1p5)]", "[--tabs-padding-bottom:17px]"],
     lg: ["text-md", "[--tabs-padding-y:var(--space-2)]", "[--tabs-padding-bottom:19.5px]"]
    }
   }
  });
 e.s(["a", 0, function({
  tabIndex: e,
  children: r,
  className: n,
  id: a,
  "data-testid": o = "tab-content"
 }) {
  return (0, t.jsx)("div", {
   role: "tabpanel",
   ...a && {
    id: `${a}-tabpanel-${e}`,
    "aria-labelledby": `${a}-tab-${e}`
   },
   "data-testid": o,
   className: n,
   children: r?.[e] ?? null
  })
 }, "I", 0, a])
}, 762062, e => {
 "use strict";
 var t = e.i(32143);
 e.s(["f", () => t.f])
}, 101983, e => {
 "use strict";
 var t = e.i(732160);
 e.s(["f", () => t.f])
}, 156679, e => {
 "use strict";
 var t = e.i(240028);
 e.s(["f", () => t.f])
}, 793696, e => {
 "use strict";
 var t = e.i(202787);
 e.s(["f", () => t.f])
}, 606095, e => {
 "use strict";
 var t = e.i(946308);
 e.s(["f", () => t.f])
}, 945632, e => {
 "use strict";
 var t = e.i(900062);
 e.s(["f", () => t.f])
}]);

//# sourceMappingURL=3umoc6c2dbxjl.js.map