(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 190673, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(119836),
  a = e.i(353589),
  n = e.i(742598),
  i = e.i(341179),
  o = e.i(533631),
  l = e.i(126845),
  s = e.i(592932),
  d = e.i(577228),
  u = e.i(225472),
  c = e.i(669439),
  m = e.i(179086),
  p = e.i(84172),
  f = e.i(428118),
  g = e.i(739045),
  h = e.i(427938),
  v = e.i(888009),
  b = "Popover",
  [x, w] = (0, n.c)(b, [d.y]),
  j = (0, d.y)(),
  [y, C] = x(b),
  P = e => {
   let {
    __scopePopover: r,
    children: a,
    open: n,
    defaultOpen: i,
    onOpenChange: o,
    modal: l = !1
   } = e, u = j(r), c = t.useRef(null), [m, p] = t.useState(!1), [g, h] = (0, f.f)({
    prop: n,
    defaultProp: i ?? !1,
    onChange: o,
    caller: b
   });
   return (0, v.jsx)(d.F, {
    ...u,
    children: (0, v.jsx)(y, {
     scope: r,
     contentId: (0, s.f)(),
     triggerRef: c,
     open: g,
     onOpenChange: h,
     onOpenToggle: t.useCallback(() => h(e => !e), [h]),
     hasCustomAnchor: m,
     onCustomAnchorAdd: t.useCallback(() => p(!0), []),
     onCustomAnchorRemove: t.useCallback(() => p(!1), []),
     modal: l,
     children: a
    })
   })
  };
 P.displayName = b;
 var E = "PopoverAnchor",
  R = t.forwardRef((e, r) => {
   let {
    __scopePopover: a,
    ...n
   } = e, i = C(E, a), o = j(a), {
    onCustomAnchorAdd: l,
    onCustomAnchorRemove: s
   } = i;
   return t.useEffect(() => (l(), () => s()), [l, s]), (0, v.jsx)(d.g, {
    ...o,
    ...n,
    ref: r
   })
  });
 R.displayName = E;
 var S = "PopoverTrigger",
  M = t.forwardRef((e, t) => {
   let {
    __scopePopover: n,
    ...i
   } = e, o = C(S, n), l = j(n), s = (0, a.j)(t, o.triggerRef), u = (0, v.jsx)(m.V.button, {
    type: "button",
    "aria-haspopup": "dialog",
    "aria-expanded": o.open,
    "aria-controls": o.contentId,
    "data-state": W(o.open),
    ...i,
    ref: s,
    onClick: (0, r.f)(e.onClick, o.onOpenToggle)
   });
   return o.hasCustomAnchor ? u : (0, v.jsx)(d.g, {
    asChild: !0,
    ...l,
    children: u
   })
  });
 M.displayName = S;
 var k = "PopoverPortal",
  [I, N] = x(k, {
   forceMount: void 0
  }),
  _ = e => {
   let {
    __scopePopover: t,
    forceMount: r,
    children: a,
    container: n
   } = e, i = C(k, t);
   return (0, v.jsx)(I, {
    scope: t,
    forceMount: r,
    children: (0, v.jsx)(c.f, {
     present: r || i.open,
     children: (0, v.jsx)(u.f, {
      asChild: !0,
      container: n,
      children: a
     })
    })
   })
  };
 _.displayName = k;
 var F = "PopoverContent",
  A = t.forwardRef((e, t) => {
   let r = N(F, e.__scopePopover),
    {
     forceMount: a = r.forceMount,
     ...n
    } = e,
    i = C(F, e.__scopePopover);
   return (0, v.jsx)(c.f, {
    present: a || i.open,
    children: i.modal ? (0, v.jsx)(D, {
     ...n,
     ref: t
    }) : (0, v.jsx)($, {
     ...n,
     ref: t
    })
   })
  });
 A.displayName = F;
 var O = (0, p.B)("PopoverContent.RemoveScroll"),
  D = t.forwardRef((e, n) => {
   let i = C(F, e.__scopePopover),
    o = t.useRef(null),
    l = (0, a.j)(n, o),
    s = t.useRef(!1);
   return t.useEffect(() => {
    let e = o.current;
    if (e) return (0, g.f)(e)
   }, []), (0, v.jsx)(h.f, {
    as: O,
    allowPinchZoom: !0,
    children: (0, v.jsx)(T, {
     ...e,
     ref: l,
     trapFocus: i.open,
     disableOutsidePointerEvents: !0,
     onCloseAutoFocus: (0, r.f)(e.onCloseAutoFocus, e => {
      e.preventDefault(), s.current || i.triggerRef.current?.focus()
     }),
     onPointerDownOutside: (0, r.f)(e.onPointerDownOutside, e => {
      let t = e.detail.originalEvent,
       r = 0 === t.button && !0 === t.ctrlKey;
      s.current = 2 === t.button || r
     }, {
      checkForDefaultPrevented: !1
     }),
     onFocusOutside: (0, r.f)(e.onFocusOutside, e => e.preventDefault(), {
      checkForDefaultPrevented: !1
     })
    })
   })
  }),
  $ = t.forwardRef((e, r) => {
   let a = C(F, e.__scopePopover),
    n = t.useRef(!1),
    i = t.useRef(!1);
   return (0, v.jsx)(T, {
    ...e,
    ref: r,
    trapFocus: !1,
    disableOutsidePointerEvents: !1,
    onCloseAutoFocus: t => {
     e.onCloseAutoFocus?.(t), t.defaultPrevented || (n.current || a.triggerRef.current?.focus(), t.preventDefault()), n.current = !1, i.current = !1
    },
    onInteractOutside: t => {
     e.onInteractOutside?.(t), t.defaultPrevented || (n.current = !0, "pointerdown" === t.detail.originalEvent.type && (i.current = !0));
     let r = t.target;
     a.triggerRef.current?.contains(r) && t.preventDefault(), "focusin" === t.detail.originalEvent.type && i.current && t.preventDefault()
    }
   })
  }),
  T = t.forwardRef((e, t) => {
   let {
    __scopePopover: r,
    trapFocus: a,
    onOpenAutoFocus: n,
    onCloseAutoFocus: s,
    disableOutsidePointerEvents: u,
    onEscapeKeyDown: c,
    onPointerDownOutside: m,
    onFocusOutside: p,
    onInteractOutside: f,
    ...g
   } = e, h = C(F, r), b = j(r);
   return (0, o.f)(), (0, v.jsx)(l.f, {
    asChild: !0,
    loop: !0,
    trapped: a,
    onMountAutoFocus: n,
    onUnmountAutoFocus: s,
    children: (0, v.jsx)(i.V, {
     asChild: !0,
     disableOutsidePointerEvents: u,
     onInteractOutside: f,
     onEscapeKeyDown: c,
     onPointerDownOutside: m,
     onFocusOutside: p,
     onDismiss: () => h.onOpenChange(!1),
     children: (0, v.jsx)(d.c, {
      "data-state": W(h.open),
      role: "dialog",
      id: h.contentId,
      ...b,
      ...g,
      ref: t,
      style: {
       ...g.style,
       "--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)",
       "--radix-popover-content-available-width": "var(--radix-popper-available-width)",
       "--radix-popover-content-available-height": "var(--radix-popper-available-height)",
       "--radix-popover-trigger-width": "var(--radix-popper-anchor-width)",
       "--radix-popover-trigger-height": "var(--radix-popper-anchor-height)"
      }
     })
    })
   })
  }),
  z = "PopoverClose",
  B = t.forwardRef((e, t) => {
   let {
    __scopePopover: a,
    ...n
   } = e, i = C(z, a);
   return (0, v.jsx)(m.V.button, {
    type: "button",
    ...n,
    ref: t,
    onClick: (0, r.f)(e.onClick, () => i.onOpenChange(!1))
   })
  });
 B.displayName = z;
 var H = t.forwardRef((e, t) => {
  let {
   __scopePopover: r,
   ...a
  } = e, n = j(r);
  return (0, v.jsx)(d.j, {
   ...n,
   ...a,
   ref: t
  })
 });

 function W(e) {
  return e ? "open" : "closed"
 }
 H.displayName = "PopoverArrow", e.s(["g", 0, R, "j", 0, H, "K", 0, B, "c", 0, A, "r", 0, R, "T", 0, A, "H", 0, _, "J", 0, M, "z", 0, _, "F", 0, P, "d", 0, M])
}, 923266, e => {
 "use strict";
 var t = e.i(612855);
 e.s(["f", 0, function(e) {
  return (0, t.f)(e, Date.now())
 }])
}, 974809, e => {
 "use strict";
 var t = e.i(81561);
 e.s(["f", 0, function(e, r) {
  return +(0, t.f)(e) == +(0, t.f)(r)
 }])
}, 616179, e => {
 "use strict";
 var t = e.i(923266),
  r = e.i(974809);
 e.s(["f", 0, function(e) {
  return (0, r.f)(e, (0, t.f)(e))
 }])
}, 816903, (e, t, r) => {
 "use strict";
 var a = /^[-!#$%&'*+\/0-9=?A-Z^_a-z{|}~](\.?[-!#$%&'*+\/0-9=?A-Z^_a-z`{|}~])*@[a-zA-Z0-9](-*\.?[a-zA-Z0-9])*\.[a-zA-Z](-?[a-zA-Z0-9])+$/;
 r.validate = function(e) {
  if (!e || e.length > 254 || !a.test(e)) return !1;
  var t = e.split("@");
  return !(t[0].length > 64 || t[1].split(".").some(function(e) {
   return e.length > 63
  }))
 }
}, 648175, e => {
 "use strict";
 var t = e.i(146524),
  r = Object.defineProperty,
  a = Object.defineProperties,
  n = Object.getOwnPropertyDescriptors,
  i = Object.getOwnPropertySymbols,
  o = Object.prototype.hasOwnProperty,
  l = Object.prototype.propertyIsEnumerable,
  s = (e, t, a) => t in e ? r(e, t, {
   enumerable: !0,
   configurable: !0,
   writable: !0,
   value: a
  }) : e[t] = a,
  d = t.createContext({}),
  u = t.forwardRef((e, r) => {
   let u;
   var p, f, g, h, v, {
     value: b,
     onChange: x,
     maxLength: w,
     textAlign: j = "left",
     pattern: y,
     placeholder: C,
     inputMode: P = "numeric",
     onComplete: E,
     pushPasswordManagerStrategy: R = "increase-width",
     pasteTransformer: S,
     containerClassName: M,
     noScriptCSSFallback: k = m,
     render: I,
     children: N
    } = e,
    _ = ((e, t) => {
     var r = {};
     for (var a in e) o.call(e, a) && 0 > t.indexOf(a) && (r[a] = e[a]);
     if (null != e && i)
      for (var a of i(e)) 0 > t.indexOf(a) && l.call(e, a) && (r[a] = e[a]);
     return r
    })(e, ["value", "onChange", "maxLength", "textAlign", "pattern", "placeholder", "inputMode", "onComplete", "pushPasswordManagerStrategy", "pasteTransformer", "containerClassName", "noScriptCSSFallback", "render", "children"]);
   let [F, A] = t.useState("string" == typeof _.defaultValue ? _.defaultValue : ""), O = null != b ? b : F, D = (u = t.useRef(), t.useEffect(() => {
    u.current = O
   }), u.current), $ = t.useCallback(e => {
    null == x || x(e), A(e)
   }, [x]), T = t.useMemo(() => y ? "string" == typeof y ? new RegExp(y) : y : null, [y]), z = t.useRef(null), B = t.useRef(null), H = t.useRef({
    value: O,
    onChange: $,
    isIOS: "u" > typeof window && (null == (f = null == (p = null == window ? void 0 : window.CSS) ? void 0 : p.supports) ? void 0 : f.call(p, "-webkit-touch-callout", "none"))
   }), W = t.useRef({
    prev: [null == (g = z.current) ? void 0 : g.selectionStart, null == (h = z.current) ? void 0 : h.selectionEnd, null == (v = z.current) ? void 0 : v.selectionDirection]
   });
   t.useImperativeHandle(r, () => z.current, []), t.useEffect(() => {
    let e = z.current,
     t = B.current;
    if (!e || !t) return;

    function r() {
     if (document.activeElement !== e) {
      K(null), J(null);
      return
     }
     let t = e.selectionStart,
      r = e.selectionEnd,
      a = e.selectionDirection,
      n = e.maxLength,
      i = e.value,
      o = W.current.prev,
      l = -1,
      s = -1,
      d;
     if (0 !== i.length && null !== t && null !== r) {
      let e = t === r,
       a = t === i.length && i.length < n;
      if (e && !a) {
       if (0 === t) l = 0, s = 1, d = "forward";
       else if (t === n) l = t - 1, s = t, d = "backward";
       else if (n > 1 && i.length > 1) {
        let e = 0;
        if (null !== o[0] && null !== o[1]) {
         d = t < o[1] ? "backward" : "forward";
         let r = o[0] === o[1] && o[0] < n;
         "backward" !== d || r || (e = -1)
        }
        l = e + t, s = e + t + 1
       }
      } - 1 !== l && -1 !== s && l !== s && z.current.setSelectionRange(l, s, d)
     }
     let u = -1 !== l ? l : t,
      c = -1 !== s ? s : r,
      m = null != d ? d : a;
     K(u), J(c), W.current.prev = [u, c, m]
    }
    if (H.current.value !== e.value && H.current.onChange(e.value), W.current.prev = [e.selectionStart, e.selectionEnd, e.selectionDirection], document.addEventListener("selectionchange", r, {
      capture: !0
     }), r(), document.activeElement === e && U(!0), !document.getElementById("input-otp-style")) {
     let e = document.createElement("style");
     if (e.id = "input-otp-style", document.head.appendChild(e), e.sheet) {
      let t = "background: transparent !important; color: transparent !important; border-color: transparent !important; opacity: 0 !important; box-shadow: none !important; -webkit-box-shadow: none !important; -webkit-text-fill-color: transparent !important;";
      c(e.sheet, "[data-input-otp]::selection { background: transparent !important; color: transparent !important; }"), c(e.sheet, `[data-input-otp]:autofill { ${t} }`), c(e.sheet, `[data-input-otp]:-webkit-autofill { ${t} }`), c(e.sheet, "@supports (-webkit-touch-callout: none) { [data-input-otp] { letter-spacing: -.6em !important; font-weight: 100 !important; font-stretch: ultra-condensed; font-optical-sizing: none !important; left: -1px !important; right: 1px !important; } }"), c(e.sheet, "[data-input-otp] + * { pointer-events: all !important; }")
     }
    }
    let a = () => {
     t && t.style.setProperty("--root-height", `${e.clientHeight}px`)
    };
    a();
    let n = new ResizeObserver(a);
    return n.observe(e), () => {
     document.removeEventListener("selectionchange", r, {
      capture: !0
     }), n.disconnect()
    }
   }, []);
   let [L, Z] = t.useState(!1), [V, U] = t.useState(!1), [q, K] = t.useState(null), [G, J] = t.useState(null);
   t.useEffect(() => {
    var e;
    setTimeout(e = () => {
     var e, t, r, a;
     null == (e = z.current) || e.dispatchEvent(new Event("input"));
     let n = null == (t = z.current) ? void 0 : t.selectionStart,
      i = null == (r = z.current) ? void 0 : r.selectionEnd,
      o = null == (a = z.current) ? void 0 : a.selectionDirection;
     null !== n && null !== i && (K(n), J(i), W.current.prev = [n, i, o])
    }, 0), setTimeout(e, 10), setTimeout(e, 50)
   }, [O, V]), t.useEffect(() => {
    void 0 !== D && O !== D && D.length < w && O.length === w && (null == E || E(O))
   }, [w, E, D, O]);
   let Q = function({
     containerRef: e,
     inputRef: r,
     pushPasswordManagerStrategy: a,
     isFocused: n
    }) {
     let [i, o] = t.useState(!1), [l, s] = t.useState(!1), [d, u] = t.useState(!1), c = t.useMemo(() => "none" !== a && ("increase-width" === a || "experimental-no-flickering" === a) && i && l, [i, l, a]), m = t.useCallback(() => {
      let t = e.current,
       n = r.current;
      if (!t || !n || d || "none" === a) return;
      let i = t.getBoundingClientRect().left + t.offsetWidth,
       l = t.getBoundingClientRect().top + t.offsetHeight / 2;
      0 === document.querySelectorAll('[data-lastpass-icon-root],com-1password-button,[data-dashlanecreated],[style$="2147483647 !important;"]').length && document.elementFromPoint(i - 18, l) === t || (o(!0), u(!0))
     }, [e, r, d, a]);
     return t.useEffect(() => {
      let t = e.current;
      if (!t || "none" === a) return;

      function r() {
       s(window.innerWidth - t.getBoundingClientRect().right >= 40)
      }
      r();
      let n = setInterval(r, 1e3);
      return () => {
       clearInterval(n)
      }
     }, [e, a]), t.useEffect(() => {
      let e = n || document.activeElement === r.current;
      if ("none" === a || !e) return;
      let t = setTimeout(m, 0),
       i = setTimeout(m, 2e3),
       o = setTimeout(m, 5e3),
       l = setTimeout(() => {
        u(!0)
       }, 6e3);
      return () => {
       clearTimeout(t), clearTimeout(i), clearTimeout(o), clearTimeout(l)
      }
     }, [r, n, a, m]), {
      hasPWMBadge: i,
      willPushPWMBadge: c,
      PWM_BADGE_SPACE_WIDTH: "40px"
     }
    }({
     containerRef: B,
     inputRef: z,
     pushPasswordManagerStrategy: R,
     isFocused: V
    }),
    X = t.useCallback(e => {
     let t = e.currentTarget.value.slice(0, w);
     t.length > 0 && T && !T.test(t) ? e.preventDefault() : ("string" == typeof D && t.length < D.length && document.dispatchEvent(new Event("selectionchange")), $(t))
    }, [w, $, D, T]),
    Y = t.useCallback(() => {
     var e;
     if (z.current) {
      let t = Math.min(z.current.value.length, w - 1),
       r = z.current.value.length;
      null == (e = z.current) || e.setSelectionRange(t, r), K(t), J(r)
     }
     U(!0)
    }, [w]),
    ee = t.useCallback(e => {
     var t, r;
     let a = z.current;
     if (!S && (!H.current.isIOS || !e.clipboardData || !a)) return;
     let n = e.clipboardData.getData("text/plain"),
      i = S ? S(n) : n;
     e.preventDefault();
     let o = null == (t = z.current) ? void 0 : t.selectionStart,
      l = null == (r = z.current) ? void 0 : r.selectionEnd,
      s = (o !== l ? O.slice(0, o) + i + O.slice(l) : O.slice(0, o) + i + O.slice(o)).slice(0, w);
     if (s.length > 0 && T && !T.test(s)) return;
     a.value = s, $(s);
     let d = Math.min(s.length, w - 1),
      u = s.length;
     a.setSelectionRange(d, u), K(d), J(u)
    }, [w, $, T, O]),
    et = t.useMemo(() => ({
     position: "relative",
     cursor: _.disabled ? "default" : "text",
     userSelect: "none",
     WebkitUserSelect: "none",
     pointerEvents: "none"
    }), [_.disabled]),
    er = t.useMemo(() => ({
     position: "absolute",
     inset: 0,
     width: Q.willPushPWMBadge ? `calc(100% + ${Q.PWM_BADGE_SPACE_WIDTH})` : "100%",
     clipPath: Q.willPushPWMBadge ? `inset(0 ${Q.PWM_BADGE_SPACE_WIDTH} 0 0)` : void 0,
     height: "100%",
     display: "flex",
     textAlign: j,
     opacity: "1",
     color: "transparent",
     pointerEvents: "all",
     background: "transparent",
     caretColor: "transparent",
     border: "0 solid transparent",
     outline: "0 solid transparent",
     boxShadow: "none",
     lineHeight: "1",
     letterSpacing: "-.5em",
     fontSize: "var(--root-height)",
     fontFamily: "monospace",
     fontVariantNumeric: "tabular-nums"
    }), [Q.PWM_BADGE_SPACE_WIDTH, Q.willPushPWMBadge, j]),
    ea = t.useMemo(() => t.createElement("input", a(((e, t) => {
     for (var r in t || (t = {})) o.call(t, r) && s(e, r, t[r]);
     if (i)
      for (var r of i(t)) l.call(t, r) && s(e, r, t[r]);
     return e
    })({
     autoComplete: _.autoComplete || "one-time-code"
    }, _), n({
     "data-input-otp": !0,
     "data-input-otp-placeholder-shown": 0 === O.length || void 0,
     "data-input-otp-mss": q,
     "data-input-otp-mse": G,
     inputMode: P,
     pattern: null == T ? void 0 : T.source,
     "aria-placeholder": C,
     style: er,
     maxLength: w,
     value: O,
     ref: z,
     onPaste: e => {
      var t;
      ee(e), null == (t = _.onPaste) || t.call(_, e)
     },
     onChange: X,
     onMouseOver: e => {
      var t;
      Z(!0), null == (t = _.onMouseOver) || t.call(_, e)
     },
     onMouseLeave: e => {
      var t;
      Z(!1), null == (t = _.onMouseLeave) || t.call(_, e)
     },
     onFocus: e => {
      var t;
      Y(), null == (t = _.onFocus) || t.call(_, e)
     },
     onBlur: e => {
      var t;
      U(!1), null == (t = _.onBlur) || t.call(_, e)
     }
    }))), [X, Y, ee, P, er, w, G, q, _, null == T ? void 0 : T.source, O]),
    en = t.useMemo(() => ({
     slots: Array.from({
      length: w
     }).map((e, t) => {
      var r;
      let a = V && null !== q && null !== G && (q === G && t === q || t >= q && t < G),
       n = void 0 !== O[t] ? O[t] : null;
      return {
       char: n,
       placeholderChar: void 0 !== O[0] ? null : null != (r = null == C ? void 0 : C[t]) ? r : null,
       isActive: a,
       hasFakeCaret: a && null === n
      }
     }),
     isFocused: V,
     isHovering: !_.disabled && L
    }), [V, L, w, G, q, _.disabled, O]),
    ei = t.useMemo(() => I ? I(en) : t.createElement(d.Provider, {
     value: en
    }, N), [N, en, I]);
   return t.createElement(t.Fragment, null, null !== k && t.createElement("noscript", null, t.createElement("style", null, k)), t.createElement("div", {
    ref: B,
    "data-input-otp-container": !0,
    style: et,
    className: M
   }, ei, t.createElement("div", {
    style: {
     position: "absolute",
     inset: 0,
     pointerEvents: "none"
    }
   }, ea)))
  });

 function c(e, t) {
  try {
   e.insertRule(t)
  } catch (e) {
   console.error("input-otp could not insert CSS rule:", t)
  }
 }
 u.displayName = "Input";
 var m = `
[data-input-otp] {
  --nojs-bg: white !important;
  --nojs-fg: black !important;

  background-color: var(--nojs-bg) !important;
  color: var(--nojs-fg) !important;
  caret-color: var(--nojs-fg) !important;
  letter-spacing: .25em !important;
  text-align: center !important;
  border: 1px solid var(--nojs-fg) !important;
  border-radius: 4px !important;
  width: 100% !important;
}
@media (prefers-color-scheme: dark) {
  [data-input-otp] {
    --nojs-bg: black !important;
    --nojs-fg: white !important;
  }
}`;
 e.s(["f", 0, u])
}, 175899, e => {
 "use strict";

 function t() {
  return window
 }
 e.s(["L", 0, function(e) {
  let r = t();
  r && e(r)
 }, "I", 0, t, "h", 0, function(e, r) {
  let a = t();
  return a ? e(a) : r
 }])
}, 976601, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524);
 let a = (0, e.i(453484).F)({
   base: ["font-semibold", "inline-flex", "justify-center", "items-center", "flex-shrink-0", "rounded-full", "relative"],
   variants: {
    size: {
     sm: ["text-xs", "px-2", "h-5"],
     md: ["text-sm", "px-3", "h-6"],
     lg: ["text-md", "px-4", "h-7"]
    },
    variant: {
     primary: ["bg-primary", "text-on-primary"],
     primaryLight: ["bg-primary-light", "text-on-primary-light"],
     positive: ["bg-positive", "text-on-positive"],
     warning: ["bg-warning", "text-on-warning"],
     negative: ["bg-negative", "text-on-negative"]
    }
   }
  }),
  n = (0, r.forwardRef)((e, r) => {
   let {
    children: n,
    className: i,
    size: o = "md",
    variant: l = "primary",
    "data-testid": s = "badge",
    ...d
   } = e;
   return (0, t.jsx)("span", {
    ref: r,
    "data-testid": s,
    className: a({
     size: o,
     variant: l,
     className: i
    }),
    ...d,
    children: n
   })
  });
 e.s(["f", 0, n])
}, 952896, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524),
  a = e.i(144003),
  n = "horizontal",
  i = ["horizontal", "vertical"],
  o = r.forwardRef((e, r) => {
   var o;
   let {
    decorative: l,
    orientation: s = n,
    ...d
   } = e, u = (o = s, i.includes(o)) ? s : n;
   return (0, t.jsx)(a.f.div, {
    "data-orientation": u,
    ...l ? {
     role: "none"
    } : {
     "aria-orientation": "vertical" === u ? u : void 0,
     role: "separator"
    },
    ...d,
    ref: r
   })
  });
 o.displayName = "Separator";
 var l = e.i(453484);
 let s = (0, r.forwardRef)(({
  children: e,
  className: a,
  height: n,
  width: i,
  fullHeight: s,
  fullWidth: d,
  style: u,
  ...c
 }, m) => {
  let p = {
   ..."horizontal" === c.orientation ? {
    height: "string" == typeof n ? n : n ? `${n}px` : "1px",
    width: d ? "100%" : "string" == typeof i ? i : i ? `${i}px` : "100%"
   } : {
    height: s ? "100%" : "string" == typeof n ? n : n ? `${n}px` : "auto",
    width: "string" == typeof i ? i : i ? `${i}px` : "1px"
   },
   ...u
  };
  return (0, t.jsx)(o, {
   "data-testid": "divider",
   ref: m,
   className: (0, l.P)(["bg-border-subtle", a]),
   style: p,
   ...c,
   children: c.asChild && (0, r.isValidElement)(e) ? e : null
  })
 });
 e.s(["f", 0, s], 952896)
}, 485111, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(250170),
  a = e.i(146524),
  n = e.i(144003),
  i = a.forwardRef((e, r) => (0, t.jsx)(n.f.label, {
   ...e,
   ref: r,
   onMouseDown: t => {
    t.target.closest("button, input, select, textarea") || (e.onMouseDown?.(t), !t.defaultPrevented && t.detail > 1 && t.preventDefault())
   }
  }));
 i.displayName = "Label";
 var o = e.i(461945),
  l = e.i(453484);
 let s = "Den:Field",
  [d, u] = (0, r.f)(s),
  [c, m] = d(s),
  p = (0, a.forwardRef)((e, r) => {
   let {
    __scopeField: n,
    children: i,
    className: s,
    asChild: d,
    "data-testid": u = "field-root",
    ...m
   } = e, p = d ? o.M : "div", f = (0, a.useId)(), g = (0, a.useId)(), h = (0, a.useId)(), v = (0, a.useId)();
   return (0, t.jsx)(c, {
    scope: n,
    inputId: f,
    captionId: g,
    messageId: h,
    errorId: v,
    children: (0, t.jsx)(p, {
     ref: r,
     "data-testid": u,
     className: (0, l.P)("grid", "grid-cols-[auto,auto,minmax(0,1fr)]", "gap-y-2", "gap-x-1", s),
     ...m,
     children: i
    })
   })
  }),
  f = (0, a.forwardRef)((e, r) => {
   let {
    __scopeField: a,
    className: n,
    asChild: d,
    "data-testid": u = "field-label",
    ...c
   } = e, p = m(s, a), f = d ? o.M : i;
   return (0, t.jsx)(f, {
    ref: r,
    "data-testid": u,
    className: (0, l.P)("col-start-1", "row-start-1", "text-sm", "text-default", "font-semibold", n),
    ...c,
    htmlFor: p.inputId
   })
  }),
  g = (0, a.forwardRef)((e, r) => {
   let {
    __scopeField: a,
    className: n,
    asChild: i,
    "data-testid": d = "field-caption",
    ...u
   } = e, c = m(s, a), p = i ? o.M : "span";
   return (0, t.jsx)(p, {
    ref: r,
    "data-testid": d,
    className: (0, l.P)("col-start-2", "row-start-1", "text-sm", "text-subtle", n),
    ...u,
    id: c.captionId
   })
  }),
  h = (0, a.forwardRef)((e, r) => {
   let {
    __scopeField: a,
    className: n,
    "data-testid": i = "field-required",
    ...o
   } = e, d = m(s, a);
   return (0, t.jsx)("span", {
    ref: r,
    "data-testid": i,
    className: (0, l.P)("col-start-3", "row-start-1", "text-sm", "text-negative", n),
    ...o,
    "aria-details": d.inputId,
    children: (0, t.jsx)("span", {
     "aria-hidden": !0,
     children: "*"
    })
   })
  }),
  v = (0, a.forwardRef)((e, r) => {
   let {
    __scopeField: a,
    className: n,
    asChild: i,
    "data-testid": d = "field-input",
    ...u
   } = e, c = m(s, a), p = i ? o.M : "input";
   return (0, t.jsx)(p, {
    ref: r,
    "data-testid": d,
    className: (0, l.P)("col-start-1", "col-span-3", "row-start-2", n),
    ...u,
    id: c.inputId,
    "aria-describedby": [c.captionId, c.messageId, c.errorId].join(" "),
    "aria-errormessage": c.errorId
   })
  }),
  b = (0, a.forwardRef)((e, r) => {
   let {
    className: a,
    asChild: n,
    "data-testid": i = "field-messages",
    ...s
   } = e, d = n ? o.M : "div";
   return (0, t.jsx)(d, {
    ref: r,
    "data-testid": i,
    className: (0, l.P)("col-start-1", "col-span-3", "row-start-3", "flex", "flex-col", "text-sm", "min-h-[1em]", a),
    ...s
   })
  }),
  x = (0, a.forwardRef)((e, r) => {
   let {
    __scopeField: n,
    className: i,
    asChild: d,
    "data-testid": u = "field-error",
    ...c
   } = e, p = m(s, n), f = d ? o.M : "div";
   return (0, a.useEffect)(() => {}), (0, t.jsx)(f, {
    ref: r,
    "data-testid": u,
    className: (0, l.P)("text-sm", "text-negative", i),
    ...c,
    id: p.errorId
   })
  }),
  w = (0, a.forwardRef)((e, r) => {
   let {
    __scopeField: n,
    className: i,
    asChild: d,
    "data-testid": u = "field-description",
    ...c
   } = e, p = m(s, n), f = d ? o.M : "div";
   return (0, a.useEffect)(() => {}), (0, t.jsx)(f, {
    ref: r,
    "data-testid": u,
    className: (0, l.P)("text-sm", "text-subtle", i),
    ...c,
    id: p.messageId
   })
  });
 e.s(["B", 0, g, "H", 0, w, "E", 0, x, "I", 0, v, "u", 0, f, "T", 0, b, "N", 0, h, "n", 0, p], 485111)
}, 224977, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(348629),
  a = e.i(190673),
  n = e.i(470733),
  i = e.i(146524),
  o = e.i(453484),
  l = e.i(662365),
  s = e.i(976601),
  d = e.i(45994),
  u = e.i(962482);
 let c = a.F,
  m = a.d,
  p = a.g,
  f = ({
   theme: e = "white",
   arrow: r,
   "data-testid": n = "popover-arrow"
  }) => {
   let i = "white" === e ? "bg-palette-gray-0" : "bg-palette-gray-950";
   return (0, t.jsx)(a.j, {
    asChild: !0,
    children: (0, t.jsx)("div", {
     className: "relative h-[14px] -mt-[7px]",
     children: r && (0, t.jsxs)("div", {
      "data-testid": n,
      children: [(0, t.jsx)("div", {
       className: `w-[12px] h-[12px] transform rotate-45 rounded-[2px] ${"white"===e?"border border-subtle":""} ${i}`
      }), (0, t.jsx)("div", {
       className: `absolute w-[16px] h-[8px] -top-0.5 -left-0.5 ${i}`
      })]
     })
    })
   })
  },
  g = (0, o.F)({
   base: ["shrink-0"],
   variants: {
    theme: {
     white: ["text-palette-gray-950"],
     black: ["text-palette-gray-0", "hover:bg-transparent", "active:bg-transparent"]
    }
   }
  }),
  h = ({
   theme: e,
   onClick: n,
   "data-testid": i = "popover-close"
  }) => (0, t.jsx)(a.K, {
   asChild: !0,
   children: (0, t.jsx)(d.f, {
    className: g({
     theme: e
    }),
    variant: "ghost",
    shape: "circle",
    size: "sm",
    onClick: n,
    "data-testid": i,
    children: (0, t.jsx)(r.f, {})
   })
  }),
  v = (0, o.F)({
   base: ["w-[336px]", "text-sm", "rounded-lg", "shadow-lg", "overflow-hidden", "animate-in", "fade-in-0", "zoom-in-95", "data-[state=closed]:animate-out", "data-[state=closed]:fade-out-0", "data-[state=closed]:zoom-out-95", "data-[side=bottom]:slide-in-from-top-2", "data-[side=left]:slide-in-from-right-2", "data-[side=right]:slide-in-from-left-2", "data-[side=top]:slide-in-from-bottom-2"],
   variants: {
    theme: {
     white: ["bg-palette-gray-0", "border", "border-subtle"],
     black: ["bg-palette-gray-950", "text-palette-gray-0"]
    }
   }
  }),
  b = (0, i.forwardRef)((e, r) => {
   let {
    className: n,
    theme: i = "white",
    icontheme: o,
    arrow: d,
    badge: u,
    title: c,
    close: m,
    onClose: p,
    Header: g,
    Footer: b,
    children: x,
    "data-testid": w = "popover",
    ...j
   } = e, y = "white" === i ? "primaryLight" : "primary";
   return (0, t.jsxs)(a.c, {
    ref: r,
    className: v({
     className: n,
     theme: i
    }),
    "data-testid": w,
    ...j,
    children: [(0, t.jsx)(f, {
     theme: i,
     arrow: d,
     "data-testid": `${w}-arrow`
    }), (0, t.jsxs)("div", {
     "data-testid": `${w}-content`,
     children: [(0, l.f)(g) && g, (0, t.jsxs)("div", {
      className: "flex items-start justify-between p-4 gap-2 w-full",
      children: [(0, t.jsxs)("div", {
       className: "flex flex-col gap-2 w-full",
       children: [u && (0, t.jsx)(s.f, {
        size: "sm",
        variant: y,
        className: "w-fit mb-1",
        "data-testid": `${w}-badge`,
        children: u
       }), c && (0, t.jsx)("span", {
        className: "font-semibold text-lg leading-[20px]",
        "data-testid": `${w}-title`,
        children: c
       }), x]
      }), m && (0, t.jsx)(h, {
       theme: o ?? i,
       onClick: p,
       "data-testid": `${w}-close`
      })]
     }), (0, l.f)(b) && (0, t.jsx)("div", {
      "data-testid": `${w}-footer`,
      children: b
     })]
    })]
   })
  }),
  x = (0, i.forwardRef)((e, r) => {
   let {
    Header: a,
    Actions: n,
    "data-testid": i = "popover-content",
    ...o
   } = e, l = n ? (0, t.jsx)("div", {
    className: "flex justify-end gap-2 px-4 pb-4",
    "data-testid": `${i}-actions`,
    children: n
   }) : void 0;
   return (0, t.jsx)(b, {
    ref: r,
    Header: a,
    Footer: l,
    ...o
   })
  });
 e.s(["r", 0, p, "M", 0, b, "T", 0, x, "H", 0, e => {
  let {
   className: r,
   children: i,
   ...o
  } = e;
  return (0, t.jsx)(a.z, {
   ...(0, u.M)(),
   ...o,
   children: (0, t.jsx)("div", {
    className: (0, n.U)("__css_reset__", "__tailwind__", r),
    children: i
   })
  })
 }, "v", 0, c, "J", 0, m])
}, 741055, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524),
  a = e.i(485111);
 let n = (0, r.forwardRef)(({
  label: e,
  as: n = "Inputß",
  description: i,
  error: o,
  required: l,
  caption: s,
  className: d,
  children: u,
  "data-testid": c = "field",
  ...m
 }, p) => {
  let f = (0, r.useId)(),
   g = (0, r.useId)(),
   h = (0, r.useId)(),
   v = (0, r.useId)(),
   b = u ? (0, r.cloneElement)(u, {
    id: f,
    "aria-describedby": i ? g : void 0,
    "aria-errormessage": o ? h : void 0,
    "aria-invalid": !!o,
    required: l,
    "data-testid": `${c}-input`
   }) : null;
  return (0, t.jsxs)(a.n, {
   ref: p,
   className: d,
   "data-testid": c,
   ...m,
   children: [e && (0, t.jsxs)(a.u, {
    htmlFor: f,
    "data-testid": `${c}-label`,
    children: [e, l && (0, t.jsx)(a.N, {
     "data-testid": `${c}-required`,
     children: "*"
    })]
   }), s && (0, t.jsx)(a.B, {
    id: v,
    "data-testid": `${c}-caption`,
    children: s
   }), "Inputß" === n ? (0, t.jsx)(a.I, {
    asChild: !0,
    id: f,
    required: l,
    "data-testid": `${c}-input-wrapper`,
    children: b
   }) : b, (0, t.jsxs)(a.T, {
    "data-testid": `${c}-messages`,
    children: [i && (0, t.jsx)(a.H, {
     id: g,
     "data-testid": `${c}-description`,
     children: i
    }), o && (0, t.jsx)(a.E, {
     id: h,
     "data-testid": `${c}-error`,
     children: o
    })]
   })]
  })
 });
 e.s(["f", 0, n])
}, 983906, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(428118),
  a = e.i(34555),
  n = e.i(224977);
 e.s(["f", 0, function({
  triggerOnHover: e = !1,
  trigger: i,
  content: o,
  badge: l,
  title: s,
  arrow: d = !0,
  close: u = !1,
  Actions: c,
  theme: m = "white",
  side: p = "bottom",
  className: f,
  open: g,
  defaultOpen: h,
  onOpenChange: v,
  ...b
 }) {
  let [x, w] = (0, r.f)({
   prop: g,
   defaultProp: h ?? !1,
   onChange: v
  });
  if ("u" < typeof document) return null;
  let j = e ? (0, t.jsx)("div", {
   onMouseEnter: () => w(!0),
   onMouseLeave: () => w(!1),
   children: (0, t.jsx)(n.J, {
    asChild: !0,
    children: i
   })
  }) : (0, t.jsx)(n.J, {
   asChild: !0,
   children: i
  });
  return (0, t.jsxs)(n.v, {
   open: x,
   onOpenChange: w,
   children: [j, (0, t.jsx)(n.H, {
    container: document.body,
    children: (0, t.jsx)(n.M, {
     badge: l,
     side: p,
     title: s,
     arrow: d,
     close: u,
     theme: m,
     className: (0, a.P)("z-[1000]", f),
     ...b,
     children: o
    })
   })]
  })
 }])
}, 731214, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(470733);
 let a = {
   data: ""
  },
  n = /(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,
  i = /\/\*[^]*?\*\/|  +/g,
  o = /\n+/g,
  l = (e, t) => {
   let r = "",
    a = "",
    n = "";
   for (let i in e) {
    let o = e[i];
    "@" == i[0] ? "i" == i[1] ? r = i + " " + o + ";" : a += "f" == i[1] ? l(o, i) : i + "{" + l(o, "k" == i[1] ? "" : t) + "}" : "object" == typeof o ? a += l(o, t ? t.replace(/([^,])+/g, e => i.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g, t => /&/.test(t) ? t.replace(/&/g, e) : e ? e + " " + t : t)) : i) : null != o && (i = /^--/.test(i) ? i : i.replace(/[A-Z]/g, "-$&").toLowerCase(), n += l.p ? l.p(i, o) : i + ":" + o + ";")
   }
   return r + (t && n ? t + "{" + n + "}" : n) + a
  },
  s = {},
  d = e => {
   if ("object" == typeof e) {
    let t = "";
    for (let r in e) t += r + d(e[r]);
    return t
   }
   return e
  };

 function u(e) {
  let t, r, u = this || {},
   c = e.call ? e(u.p) : e;
  return ((e, t, r, a, u) => {
   var c;
   let m = d(e),
    p = s[m] || (s[m] = (e => {
     let t = 0,
      r = 11;
     for (; t < e.length;) r = 101 * r + e.charCodeAt(t++) >>> 0;
     return "go" + r
    })(m));
   if (!s[p]) {
    let t = m !== e ? e : (e => {
     let t, r, a = [{}];
     for (; t = n.exec(e.replace(i, ""));) t[4] ? a.shift() : t[3] ? (r = t[3].replace(o, " ").trim(), a.unshift(a[0][r] = a[0][r] || {})) : a[0][t[1]] = t[2].replace(o, " ").trim();
     return a[0]
    })(e);
    s[p] = l(u ? {
     ["@keyframes " + p]: t
    } : t, r ? "" : "." + p)
   }
   let f = r && s.g ? s.g : null;
   return r && (s.g = s[p]), c = s[p], f ? t.data = t.data.replace(f, c) : -1 === t.data.indexOf(c) && (t.data = a ? c + t.data : t.data + c), p
  })(c.unshift ? c.raw ? (t = [].slice.call(arguments, 1), r = u.p, c.reduce((e, a, n) => {
   let i = t[n];
   if (i && i.call) {
    let e = i(r),
     t = e && e.props && e.props.className || /^go/.test(e) && e;
    i = t ? "." + t : e && "object" == typeof e ? e.props ? "" : l(e, "") : !1 === e ? "" : e
   }
   return e + a + (null == i ? "" : i)
  }, "")) : c.reduce((e, t) => Object.assign(e, t && t.call ? t(u.p) : t), {}) : c, (e => {
   if ("object" == typeof window) {
    let t = (e ? e.querySelector("#_goober") : window._goober) || Object.assign(document.createElement("style"), {
     innerHTML: " ",
     id: "_goober"
    });
    return t.nonce = window.__nonce__, t.parentNode || (e || document.head).appendChild(t), t.firstChild
   }
   return e || a
  })(u.target), u.g, u.o, u.k)
 }
 u.bind({
  g: 1
 }), u.bind({
  k: 1
 });
 let c = u`
  .loader {
    font-size: 5px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    position: relative;
    text-indent: -9999em;
    animation: mulShdSpin 1.1s infinite ease;
    transform: translateZ(0);
  }

  @keyframes mulShdSpin {
    0%,
    100% {
      box-shadow: 0em -2.6em 0em 0em #000000, 1.8em -1.8em 0 0em rgba(0, 0, 0, 0.2), 2.5em 0em 0 0em rgba(0, 0, 0, 0.2), 1.75em 1.75em 0 0em rgba(0, 0, 0, 0.2), 0em 2.5em 0 0em rgba(0, 0, 0, 0.2), -1.8em 1.8em 0 0em rgba(0, 0, 0, 0.2), -2.6em 0em 0 0em rgba(0, 0, 0, 0.5), -1.8em -1.8em 0 0em rgba(0, 0, 0, 0.7);
    }
    12.5% {
      box-shadow: 0em -2.6em 0em 0em rgba(0, 0, 0, 0.7), 1.8em -1.8em 0 0em #000000, 2.5em 0em 0 0em rgba(0, 0, 0, 0.2), 1.75em 1.75em 0 0em rgba(0, 0, 0, 0.2), 0em 2.5em 0 0em rgba(0, 0, 0, 0.2), -1.8em 1.8em 0 0em rgba(0, 0, 0, 0.2), -2.6em 0em 0 0em rgba(0, 0, 0, 0.2), -1.8em -1.8em 0 0em rgba(0, 0, 0, 0.5);
    }
    25% {
      box-shadow: 0em -2.6em 0em 0em rgba(0, 0, 0, 0.5), 1.8em -1.8em 0 0em rgba(0, 0, 0, 0.7), 2.5em 0em 0 0em #000000, 1.75em 1.75em 0 0em rgba(0, 0, 0, 0.2), 0em 2.5em 0 0em rgba(0, 0, 0, 0.2), -1.8em 1.8em 0 0em rgba(0, 0, 0, 0.2), -2.6em 0em 0 0em rgba(0, 0, 0, 0.2), -1.8em -1.8em 0 0em rgba(0, 0, 0, 0.2);
    }
    37.5% {
      box-shadow: 0em -2.6em 0em 0em rgba(0, 0, 0, 0.2), 1.8em -1.8em 0 0em rgba(0, 0, 0, 0.5), 2.5em 0em 0 0em rgba(0, 0, 0, 0.7), 1.75em 1.75em 0 0em #000000, 0em 2.5em 0 0em rgba(0, 0, 0, 0.2), -1.8em 1.8em 0 0em rgba(0, 0, 0, 0.2), -2.6em 0em 0 0em rgba(0, 0, 0, 0.2), -1.8em -1.8em 0 0em rgba(0, 0, 0, 0.2);
    }
    50% {
      box-shadow: 0em -2.6em 0em 0em rgba(0, 0, 0, 0.2), 1.8em -1.8em 0 0em rgba(0, 0, 0, 0.2), 2.5em 0em 0 0em rgba(0, 0, 0, 0.5), 1.75em 1.75em 0 0em rgba(0, 0, 0, 0.7), 0em 2.5em 0 0em #000000, -1.8em 1.8em 0 0em rgba(0, 0, 0, 0.2), -2.6em 0em 0 0em rgba(0, 0, 0, 0.2), -1.8em -1.8em 0 0em rgba(0, 0, 0, 0.2);
    }
    62.5% {
      box-shadow: 0em -2.6em 0em 0em rgba(0, 0, 0, 0.2), 1.8em -1.8em 0 0em rgba(0, 0, 0, 0.2), 2.5em 0em 0 0em rgba(0, 0, 0, 0.2), 1.75em 1.75em 0 0em rgba(0, 0, 0, 0.5), 0em 2.5em 0 0em rgba(0, 0, 0, 0.7), -1.8em 1.8em 0 0em #000000, -2.6em 0em 0 0em rgba(0, 0, 0, 0.2), -1.8em -1.8em 0 0em rgba(0, 0, 0, 0.2);
    }
    75% {
      box-shadow: 0em -2.6em 0em 0em rgba(0, 0, 0, 0.2), 1.8em -1.8em 0 0em rgba(0, 0, 0, 0.2), 2.5em 0em 0 0em rgba(0, 0, 0, 0.2), 1.75em 1.75em 0 0em rgba(0, 0, 0, 0.2), 0em 2.5em 0 0em rgba(0, 0, 0, 0.5), -1.8em 1.8em 0 0em rgba(0, 0, 0, 0.7), -2.6em 0em 0 0em #000000, -1.8em -1.8em 0 0em rgba(0, 0, 0, 0.2);
    }
    87.5% {
      box-shadow: 0em -2.6em 0em 0em rgba(0, 0, 0, 0.2), 1.8em -1.8em 0 0em rgba(0, 0, 0, 0.2), 2.5em 0em 0 0em rgba(0, 0, 0, 0.2), 1.75em 1.75em 0 0em rgba(0, 0, 0, 0.2), 0em 2.5em 0 0em rgba(0, 0, 0, 0.2), -1.8em 1.8em 0 0em rgba(0, 0, 0, 0.5), -2.6em 0em 0 0em rgba(0, 0, 0, 0.7), -1.8em -1.8em 0 0em #000000;
    }
  }
`;
 e.s(["f", 0, function({
  className: e,
  "data-testid": a = "spinner"
 }) {
  return (0, t.jsx)("div", {
   className: (0, r.U)(c, e),
   "data-testid": a,
   children: (0, t.jsx)("div", {
    className: "loader",
    "data-testid": `${a}-loader`
   })
  })
 }], 731214)
}, 485566, e => {
 "use strict";
 var t = e.i(163164);
 e.s(["f", () => t.f])
}]);

//# sourceMappingURL=2utevg3oa0zue.js.map