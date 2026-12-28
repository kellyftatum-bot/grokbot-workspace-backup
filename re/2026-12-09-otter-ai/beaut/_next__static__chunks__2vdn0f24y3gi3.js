(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 423283, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(119836),
  n = e.i(353589),
  i = e.i(742598),
  s = e.i(592932),
  o = e.i(428118),
  a = e.i(341179),
  l = e.i(126845),
  u = e.i(225472),
  c = e.i(669439),
  d = e.i(179086),
  f = e.i(533631),
  p = e.i(427938),
  h = e.i(739045),
  m = e.i(84172),
  v = e.i(888009),
  g = "Dialog",
  [y, b] = (0, i.c)(g),
  [_, w] = y(g),
  S = e => {
   let {
    __scopeDialog: r,
    children: n,
    open: i,
    defaultOpen: a,
    onOpenChange: l,
    modal: u = !0
   } = e, c = t.useRef(null), d = t.useRef(null), [f, p] = (0, o.f)({
    prop: i,
    defaultProp: a ?? !1,
    onChange: l,
    caller: g
   });
   return (0, v.jsx)(_, {
    scope: r,
    triggerRef: c,
    contentRef: d,
    contentId: (0, s.f)(),
    titleId: (0, s.f)(),
    descriptionId: (0, s.f)(),
    open: f,
    onOpenChange: p,
    onOpenToggle: t.useCallback(() => p(e => !e), [p]),
    modal: u,
    children: n
   })
  };
 S.displayName = g;
 var x = "DialogTrigger",
  k = t.forwardRef((e, t) => {
   let {
    __scopeDialog: i,
    ...s
   } = e, o = w(x, i), a = (0, n.j)(t, o.triggerRef);
   return (0, v.jsx)(d.V.button, {
    type: "button",
    "aria-haspopup": "dialog",
    "aria-expanded": o.open,
    "aria-controls": o.contentId,
    "data-state": B(o.open),
    ...s,
    ref: a,
    onClick: (0, r.f)(e.onClick, o.onOpenToggle)
   })
  });
 k.displayName = x;
 var j = "DialogPortal",
  [C, F] = y(j, {
   forceMount: void 0
  }),
  I = e => {
   let {
    __scopeDialog: r,
    forceMount: n,
    children: i,
    container: s
   } = e, o = w(j, r);
   return (0, v.jsx)(C, {
    scope: r,
    forceMount: n,
    children: t.Children.map(i, e => (0, v.jsx)(c.f, {
     present: n || o.open,
     children: (0, v.jsx)(u.f, {
      asChild: !0,
      container: s,
      children: e
     })
    }))
   })
  };
 I.displayName = j;
 var R = "DialogOverlay",
  E = t.forwardRef((e, t) => {
   let r = F(R, e.__scopeDialog),
    {
     forceMount: n = r.forceMount,
     ...i
    } = e,
    s = w(R, e.__scopeDialog);
   return s.modal ? (0, v.jsx)(c.f, {
    present: n || s.open,
    children: (0, v.jsx)(D, {
     ...i,
     ref: t
    })
   }) : null
  });
 E.displayName = R;
 var P = (0, m.B)("DialogOverlay.RemoveScroll"),
  D = t.forwardRef((e, t) => {
   let {
    __scopeDialog: r,
    ...n
   } = e, i = w(R, r);
   return (0, v.jsx)(p.f, {
    as: P,
    allowPinchZoom: !0,
    shards: [i.contentRef],
    children: (0, v.jsx)(d.V.div, {
     "data-state": B(i.open),
     ...n,
     ref: t,
     style: {
      pointerEvents: "auto",
      ...n.style
     }
    })
   })
  }),
  N = "DialogContent",
  O = t.forwardRef((e, t) => {
   let r = F(N, e.__scopeDialog),
    {
     forceMount: n = r.forceMount,
     ...i
    } = e,
    s = w(N, e.__scopeDialog);
   return (0, v.jsx)(c.f, {
    present: n || s.open,
    children: s.modal ? (0, v.jsx)(z, {
     ...i,
     ref: t
    }) : (0, v.jsx)(A, {
     ...i,
     ref: t
    })
   })
  });
 O.displayName = N;
 var z = t.forwardRef((e, i) => {
   let s = w(N, e.__scopeDialog),
    o = t.useRef(null),
    a = (0, n.j)(i, s.contentRef, o);
   return t.useEffect(() => {
    let e = o.current;
    if (e) return (0, h.f)(e)
   }, []), (0, v.jsx)(T, {
    ...e,
    ref: a,
    trapFocus: s.open,
    disableOutsidePointerEvents: !0,
    onCloseAutoFocus: (0, r.f)(e.onCloseAutoFocus, e => {
     e.preventDefault(), s.triggerRef.current?.focus()
    }),
    onPointerDownOutside: (0, r.f)(e.onPointerDownOutside, e => {
     let t = e.detail.originalEvent,
      r = 0 === t.button && !0 === t.ctrlKey;
     (2 === t.button || r) && e.preventDefault()
    }),
    onFocusOutside: (0, r.f)(e.onFocusOutside, e => e.preventDefault())
   })
  }),
  A = t.forwardRef((e, r) => {
   let n = w(N, e.__scopeDialog),
    i = t.useRef(!1),
    s = t.useRef(!1);
   return (0, v.jsx)(T, {
    ...e,
    ref: r,
    trapFocus: !1,
    disableOutsidePointerEvents: !1,
    onCloseAutoFocus: t => {
     e.onCloseAutoFocus?.(t), t.defaultPrevented || (i.current || n.triggerRef.current?.focus(), t.preventDefault()), i.current = !1, s.current = !1
    },
    onInteractOutside: t => {
     e.onInteractOutside?.(t), t.defaultPrevented || (i.current = !0, "pointerdown" === t.detail.originalEvent.type && (s.current = !0));
     let r = t.target;
     n.triggerRef.current?.contains(r) && t.preventDefault(), "focusin" === t.detail.originalEvent.type && s.current && t.preventDefault()
    }
   })
  }),
  T = t.forwardRef((e, r) => {
   let {
    __scopeDialog: i,
    trapFocus: s,
    onOpenAutoFocus: o,
    onCloseAutoFocus: u,
    ...c
   } = e, d = w(N, i), p = t.useRef(null), h = (0, n.j)(r, p);
   return (0, f.f)(), (0, v.jsxs)(v.Fragment, {
    children: [(0, v.jsx)(l.f, {
     asChild: !0,
     loop: !0,
     trapped: s,
     onMountAutoFocus: o,
     onUnmountAutoFocus: u,
     children: (0, v.jsx)(a.V, {
      role: "dialog",
      id: d.contentId,
      "aria-describedby": d.descriptionId,
      "aria-labelledby": d.titleId,
      "data-state": B(d.open),
      ...c,
      ref: h,
      onDismiss: () => d.onOpenChange(!1)
     })
    }), (0, v.jsxs)(v.Fragment, {
     children: [(0, v.jsx)(W, {
      titleId: d.titleId
     }), (0, v.jsx)(G, {
      contentRef: p,
      descriptionId: d.descriptionId
     })]
    })]
   })
  }),
  U = "DialogTitle",
  q = t.forwardRef((e, t) => {
   let {
    __scopeDialog: r,
    ...n
   } = e, i = w(U, r);
   return (0, v.jsx)(d.V.h2, {
    id: i.titleId,
    ...n,
    ref: t
   })
  });
 q.displayName = U;
 var $ = "DialogDescription",
  L = t.forwardRef((e, t) => {
   let {
    __scopeDialog: r,
    ...n
   } = e, i = w($, r);
   return (0, v.jsx)(d.V.p, {
    id: i.descriptionId,
    ...n,
    ref: t
   })
  });
 L.displayName = $;
 var M = "DialogClose",
  K = t.forwardRef((e, t) => {
   let {
    __scopeDialog: n,
    ...i
   } = e, s = w(M, n);
   return (0, v.jsx)(d.V.button, {
    type: "button",
    ...i,
    ref: t,
    onClick: (0, r.f)(e.onClick, () => s.onOpenChange(!1))
   })
  });

 function B(e) {
  return e ? "open" : "closed"
 }
 K.displayName = M;
 var V = "DialogTitleWarning",
  [Q, H] = (0, i.e)(V, {
   contentName: N,
   titleName: U,
   docsSlug: "dialog"
  }),
  W = ({
   titleId: e
  }) => {
   let r = H(V),
    n = `\`${r.contentName}\` requires a \`${r.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${r.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${r.docsSlug}`;
   return t.useEffect(() => {
    e && (document.getElementById(e) || console.error(n))
   }, [n, e]), null
  },
  G = ({
   contentRef: e,
   descriptionId: r
  }) => {
   let n = H("DialogDescriptionWarning"),
    i = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${n.contentName}}.`;
   return t.useEffect(() => {
    let t = e.current?.getAttribute("aria-describedby");
    r && t && (document.getElementById(r) || console.warn(i))
   }, [i, e, r]), null
  };
 e.s(["K", 0, K, "c", 0, O, "u", 0, L, "k", 0, E, "z", 0, I, "F", 0, S, "Z", 0, q, "d", 0, k])
}, 257245, (e, t, r) => {}, 696548, (e, t, r) => {
 var n = e.i(244284);
 e.r(257245);
 var i = e.r(146524),
  s = i && "object" == typeof i && "default" in i ? i : {
   default: i
  },
  o = void 0 !== n.default && n.default.env && !0,
  a = function(e) {
   return "[object String]" === Object.prototype.toString.call(e)
  },
  l = function() {
   function e(e) {
    var t = void 0 === e ? {} : e,
     r = t.name,
     n = void 0 === r ? "stylesheet" : r,
     i = t.optimizeForSpeed,
     s = void 0 === i ? o : i;
    u(a(n), "`name` must be a string"), this._name = n, this._deletedRulePlaceholder = "#" + n + "-deleted-rule____{}", u("boolean" == typeof s, "`optimizeForSpeed` must be a boolean"), this._optimizeForSpeed = s, this._serverSheet = void 0, this._tags = [], this._injected = !1, this._rulesCount = 0;
    var l = "u" > typeof window && document.querySelector('meta[property="csp-nonce"]');
    this._nonce = l ? l.getAttribute("content") : null
   }
   var t, r = e.prototype;
   return r.setOptimizeForSpeed = function(e) {
     u("boolean" == typeof e, "`setOptimizeForSpeed` accepts a boolean"), u(0 === this._rulesCount, "optimizeForSpeed cannot be when rules have already been inserted"), this.flush(), this._optimizeForSpeed = e, this.inject()
    }, r.isOptimizeForSpeed = function() {
     return this._optimizeForSpeed
    }, r.inject = function() {
     var e = this;
     if (u(!this._injected, "sheet already injected"), this._injected = !0, "u" > typeof window && this._optimizeForSpeed) {
      this._tags[0] = this.makeStyleTag(this._name), this._optimizeForSpeed = "insertRule" in this.getSheet(), this._optimizeForSpeed || (o || console.warn("StyleSheet: optimizeForSpeed mode not supported falling back to standard mode."), this.flush(), this._injected = !0);
      return
     }
     this._serverSheet = {
      cssRules: [],
      insertRule: function(t, r) {
       return "number" == typeof r ? e._serverSheet.cssRules[r] = {
        cssText: t
       } : e._serverSheet.cssRules.push({
        cssText: t
       }), r
      },
      deleteRule: function(t) {
       e._serverSheet.cssRules[t] = null
      }
     }
    }, r.getSheetForTag = function(e) {
     if (e.sheet) return e.sheet;
     for (var t = 0; t < document.styleSheets.length; t++)
      if (document.styleSheets[t].ownerNode === e) return document.styleSheets[t]
    }, r.getSheet = function() {
     return this.getSheetForTag(this._tags[this._tags.length - 1])
    }, r.insertRule = function(e, t) {
     if (u(a(e), "`insertRule` accepts only strings"), "u" < typeof window) return "number" != typeof t && (t = this._serverSheet.cssRules.length), this._serverSheet.insertRule(e, t), this._rulesCount++;
     if (this._optimizeForSpeed) {
      var r = this.getSheet();
      "number" != typeof t && (t = r.cssRules.length);
      try {
       r.insertRule(e, t)
      } catch (t) {
       return o || console.warn("StyleSheet: illegal rule: \n\n" + e + "\n\nSee https://stackoverflow.com/q/20007992 for more info"), -1
      }
     } else {
      var n = this._tags[t];
      this._tags.push(this.makeStyleTag(this._name, e, n))
     }
     return this._rulesCount++
    }, r.replaceRule = function(e, t) {
     if (this._optimizeForSpeed || "u" < typeof window) {
      var r = "u" > typeof window ? this.getSheet() : this._serverSheet;
      if (t.trim() || (t = this._deletedRulePlaceholder), !r.cssRules[e]) return e;
      r.deleteRule(e);
      try {
       r.insertRule(t, e)
      } catch (n) {
       o || console.warn("StyleSheet: illegal rule: \n\n" + t + "\n\nSee https://stackoverflow.com/q/20007992 for more info"), r.insertRule(this._deletedRulePlaceholder, e)
      }
     } else {
      var n = this._tags[e];
      u(n, "old rule at index `" + e + "` not found"), n.textContent = t
     }
     return e
    }, r.deleteRule = function(e) {
     if ("u" < typeof window) return void this._serverSheet.deleteRule(e);
     if (this._optimizeForSpeed) this.replaceRule(e, "");
     else {
      var t = this._tags[e];
      u(t, "rule at index `" + e + "` not found"), t.parentNode.removeChild(t), this._tags[e] = null
     }
    }, r.flush = function() {
     this._injected = !1, this._rulesCount = 0, "u" > typeof window ? (this._tags.forEach(function(e) {
      return e && e.parentNode.removeChild(e)
     }), this._tags = []) : this._serverSheet.cssRules = []
    }, r.cssRules = function() {
     var e = this;
     return "u" < typeof window ? this._serverSheet.cssRules : this._tags.reduce(function(t, r) {
      return r ? t = t.concat(Array.prototype.map.call(e.getSheetForTag(r).cssRules, function(t) {
       return t.cssText === e._deletedRulePlaceholder ? null : t
      })) : t.push(null), t
     }, [])
    }, r.makeStyleTag = function(e, t, r) {
     t && u(a(t), "makeStyleTag accepts only strings as second parameter");
     var n = document.createElement("style");
     this._nonce && n.setAttribute("nonce", this._nonce), n.type = "text/css", n.setAttribute("data-" + e, ""), t && n.appendChild(document.createTextNode(t));
     var i = document.head || document.getElementsByTagName("head")[0];
     return r ? i.insertBefore(n, r) : i.appendChild(n), n
    }, t = [{
     key: "length",
     get: function() {
      return this._rulesCount
     }
    }],
    function(e, t) {
     for (var r = 0; r < t.length; r++) {
      var n = t[r];
      n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
     }
    }(e.prototype, t), e
  }();

 function u(e, t) {
  if (!e) throw Error("StyleSheet: " + t + ".")
 }
 var c = function(e) {
   for (var t = 5381, r = e.length; r;) t = 33 * t ^ e.charCodeAt(--r);
   return t >>> 0
  },
  d = {};

 function f(e, t) {
  if (!t) return "jsx-" + e;
  var r = String(t),
   n = e + r;
  return d[n] || (d[n] = "jsx-" + c(e + "-" + r)), d[n]
 }

 function p(e, t) {
  "u" < typeof window && (t = t.replace(/\/style/gi, "\\/style"));
  var r = e + t;
  return d[r] || (d[r] = t.replace(/__jsx-style-dynamic-selector/g, e)), d[r]
 }
 var h = function() {
   function e(e) {
    var t = void 0 === e ? {} : e,
     r = t.styleSheet,
     n = void 0 === r ? null : r,
     i = t.optimizeForSpeed,
     s = void 0 !== i && i;
    this._sheet = n || new l({
     name: "styled-jsx",
     optimizeForSpeed: s
    }), this._sheet.inject(), n && "boolean" == typeof s && (this._sheet.setOptimizeForSpeed(s), this._optimizeForSpeed = this._sheet.isOptimizeForSpeed()), this._fromServer = void 0, this._indices = {}, this._instancesCounts = {}
   }
   var t = e.prototype;
   return t.add = function(e) {
    var t = this;
    void 0 === this._optimizeForSpeed && (this._optimizeForSpeed = Array.isArray(e.children), this._sheet.setOptimizeForSpeed(this._optimizeForSpeed), this._optimizeForSpeed = this._sheet.isOptimizeForSpeed()), "u" > typeof window && !this._fromServer && (this._fromServer = this.selectFromServer(), this._instancesCounts = Object.keys(this._fromServer).reduce(function(e, t) {
     return e[t] = 0, e
    }, {}));
    var r = this.getIdAndRules(e),
     n = r.styleId,
     i = r.rules;
    if (n in this._instancesCounts) {
     this._instancesCounts[n] += 1;
     return
    }
    var s = i.map(function(e) {
     return t._sheet.insertRule(e)
    }).filter(function(e) {
     return -1 !== e
    });
    this._indices[n] = s, this._instancesCounts[n] = 1
   }, t.remove = function(e) {
    var t = this,
     r = this.getIdAndRules(e).styleId;
    if (function(e, t) {
      if (!e) throw Error("StyleSheetRegistry: " + t + ".")
     }(r in this._instancesCounts, "styleId: `" + r + "` not found"), this._instancesCounts[r] -= 1, this._instancesCounts[r] < 1) {
     var n = this._fromServer && this._fromServer[r];
     n ? (n.parentNode.removeChild(n), delete this._fromServer[r]) : (this._indices[r].forEach(function(e) {
      return t._sheet.deleteRule(e)
     }), delete this._indices[r]), delete this._instancesCounts[r]
    }
   }, t.update = function(e, t) {
    this.add(t), this.remove(e)
   }, t.flush = function() {
    this._sheet.flush(), this._sheet.inject(), this._fromServer = void 0, this._indices = {}, this._instancesCounts = {}
   }, t.cssRules = function() {
    var e = this,
     t = this._fromServer ? Object.keys(this._fromServer).map(function(t) {
      return [t, e._fromServer[t]]
     }) : [],
     r = this._sheet.cssRules();
    return t.concat(Object.keys(this._indices).map(function(t) {
     return [t, e._indices[t].map(function(e) {
      return r[e].cssText
     }).join(e._optimizeForSpeed ? "" : "\n")]
    }).filter(function(e) {
     return !!e[1]
    }))
   }, t.styles = function(e) {
    var t, r;
    return t = this.cssRules(), void 0 === (r = e) && (r = {}), t.map(function(e) {
     var t = e[0],
      n = e[1];
     return s.default.createElement("style", {
      id: "__" + t,
      key: "__" + t,
      nonce: r.nonce ? r.nonce : void 0,
      dangerouslySetInnerHTML: {
       __html: n
      }
     })
    })
   }, t.getIdAndRules = function(e) {
    var t = e.children,
     r = e.dynamic,
     n = e.id;
    if (r) {
     var i = f(n, r);
     return {
      styleId: i,
      rules: Array.isArray(t) ? t.map(function(e) {
       return p(i, e)
      }) : [p(i, t)]
     }
    }
    return {
     styleId: f(n),
     rules: Array.isArray(t) ? t : [t]
    }
   }, t.selectFromServer = function() {
    return Array.prototype.slice.call(document.querySelectorAll('[id^="__jsx-"]')).reduce(function(e, t) {
     return e[t.id.slice(2)] = t, e
    }, {})
   }, e
  }(),
  m = i.createContext(null);

 function v() {
  return new h
 }

 function g() {
  return i.useContext(m)
 }
 m.displayName = "StyleSheetContext";
 var y = s.default.useInsertionEffect || s.default.useLayoutEffect,
  b = "u" > typeof window ? v() : void 0;

 function _(e) {
  var t = b || g();
  return t && ("u" < typeof window ? t.add(e) : y(function() {
   return t.add(e),
    function() {
     t.remove(e)
    }
  }, [e.id, String(e.dynamic)])), null
 }
 _.dynamic = function(e) {
  return e.map(function(e) {
   return f(e[0], e[1])
  }).join(" ")
 }, r.StyleRegistry = function(e) {
  var t = e.registry,
   r = e.children,
   n = i.useContext(m),
   o = i.useState(function() {
    return n || t || v()
   })[0];
  return s.default.createElement(m.Provider, {
   value: o
  }, r)
 }, r.createStyleRegistry = v, r.style = _, r.useStyleRegistry = g
}, 645282, (e, t, r) => {
 t.exports = e.r(696548).style
}, 152226, e => {
 "use strict";
 var t = e.i(943812);
 e.s(["f", () => t.f])
}, 609245, e => {
 "use strict";
 var t = e.i(417617);
 e.s(["f", () => t.f])
}, 928707, e => {
 "use strict";
 var t = e.i(651575);
 e.s(["f", () => t.f])
}, 574091, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(87107);
 let n = [];

 function i() {
  n.sort((e, t) => 4 & e.element.compareDocumentPosition(t.element) ? 1 : -1)
 }

 function s(e) {
  for (let t of (i(), n)) t.handleFocusInCapture(e)
 }

 function o(e) {
  for (let t of (i(), n))
   if (t.handlePointerCapture(e)) break
 }

 function a(e) {
  for (let t of (i(), n))
   if (t.handleKeyDownCapture(e)) break
 }
 class l {
  options;
  element;
  restoreFocusElement = document.body;
  lastFocusedElement;
  constructor(e, t = {}) {
   this.element = e, this.options = t, n.unshift(this), 1 === n.length && (window.addEventListener("focusin", s, !0), window.addEventListener("mousedown", o, !0), window.addEventListener("touchstart", o, !0), window.addEventListener("keydown", a, !0)), document.activeElement instanceof HTMLElement && (this.restoreFocusElement = document.activeElement), this.setFocus()
  }
  setFocus() {
   if (this.lastFocusedElement) return void this.lastFocusedElement.focus({
    preventScroll: !0
   });
   if (!1 === this.options.setFocus) return;
   if ("function" == typeof this.options.setFocus) {
    let e = this.options.setFocus(this.element);
    requestAnimationFrame(() => {
     e && e.focus({
      preventScroll: !0
     })
    });
    return
   }
   let e = (0, r.T)(this.element);
   this.element.contains(document.activeElement) || requestAnimationFrame(() => {
    e[0] ? (e[0].focus({
     preventScroll: !0
    }), this.lastFocusedElement = e[0]) : this.element.focus({
     preventScroll: !0
    })
   })
  }
  remove(e) {
   let t;
   e && this.restoreFocusElement.focus({
    preventScroll: !0
   }), -1 !== (t = n.indexOf(this)) && n.splice(t, 1), 0 === n.length && (window.removeEventListener("focusin", s, !0), window.removeEventListener("mousedown", o, !0), window.removeEventListener("touchstart", o, !0), window.removeEventListener("keydown", a, !0))
  }
  setOptions(e = {}) {
   !this.options.trapFocus && e.trapFocus && this.setFocus(), this.options = e
  }
  handleFocusInCapture = e => {
   if (e.target instanceof HTMLElement && this.element.contains(e.target)) {
    this.lastFocusedElement = e.target;
    return
   }
   if (!(e.target instanceof Document)) {
    if (!this.options.trapFocus && this.options.onClose) return void this.options.onClose(e, "focus");
    this.options.trapFocus && this === n[0] && (e.stopImmediatePropagation(), this.setFocus())
   }
  };
  handlePointerCapture = e => {
   if (e.defaultPrevented) return !1;
   if (this.element.contains(e.target)) return !0;
   let t = !!this.options.trapFocus || !!this.options.cancelEvents;
   return this.options.onClose && this.options.onClose(e, "pointer"), t && (e.preventDefault(), e.stopImmediatePropagation()), t
  };
  handleKeyDownCapture = e => {
   if (e.defaultPrevented) return !1;
   let t = !!this.options.cancelEvents;
   if (this.options.onClose && /^(Esc|Escape)$/.test(e.key) && (t && (e.preventDefault(), e.stopImmediatePropagation()), this.options.onClose(e, "key")), this.options.trapFocus && this === n[0] && "Tab" === e.key) {
    let t = (0, r.T)(this.element),
     n = t[0],
     i = t[t.length - 1];
    e.shiftKey && e.target === n && (e.preventDefault(), e.stopImmediatePropagation(), i?.focus({
     preventScroll: !0
    })), e.shiftKey || e.target !== i || (e.preventDefault(), e.stopImmediatePropagation(), n?.focus({
     preventScroll: !0
    }))
   }
   return t
  }
 }
 e.s(["f", 0, function(e = {}, r = !0) {
  let n = t.useRef(null);
  n.current?.setOptions(e);
  let i = t.useRef(null),
   s = t.useRef(r),
   o = (t, r) => {
    let o = t !== i.current;
    i.current = t;
    let a = r !== s.current;
    if (s.current = r, o || a) {
     if (n.current) {
      let e = !t && n.current.element.contains(document.activeElement);
      n.current.remove(e), n.current = null
     }
     t && r && (n.current = new l(t, e))
    }
   };
  return o(i.current, r), t.useCallback(e => o(e, s.current), [])
 }], 574091)
}, 558240, 645588, e => {
 "use strict";
 var t = e.i(491482),
  r = e.i(832531),
  n = e.i(376217),
  i = e.i(606214),
  s = e.i(824504),
  o = e.i(437086),
  a = e.i(146524);
 let l = new Set(["new", "suggestions"]);

 function u(e) {
  let [t, r] = e.split("/").filter(Boolean);
  return "pages" !== t || !r || l.has(r) ? null : r
 }
 e.s(["f", 0, u], 645588);
 var c = e.i(262849);
 let d = (0, i.g)({});

 function f(e) {
  return e?.ottie_sidebar_open === !1
 }
 e.s(["N", 0, 400, "C", 0, function() {
  let e = u((0, o.usePathname)()),
   i = (0, n.d)(),
   [l, p] = (0, s.q)(d),
   h = (0, a.useRef)(l);
  h.current = l;
  let {
   data: m
  } = (0, r.f)({
   queryKey: (0, c.qu)(e ?? ""),
   queryFn: () => (0, c.dT)(e ?? ""),
   enabled: !!e,
   refetchOnMount: !1
  }), {
   mutate: v
  } = (0, t.f)({
   mutationFn: ({
    open: t
   }) => {
    if (!e) throw Error("No living page in the path");
    return (0, c.GR)({
     pageOtid: e,
     open: t
    })
   },
   onMutate: async ({
    open: t
   }) => {
    e && (await i.cancelQueries({
     queryKey: (0, c.qu)(e)
    }), i.setQueryData((0, c.qu)(e), e => e ? {
     ...e,
     ottie_sidebar_open: t
    } : e))
   },
   onSuccess: t => {
    e && i.setQueryData((0, c.qu)(e), e => (0, c.W6)(e, t))
   }
  }), g = e && Object.hasOwn(l, e) ? !!l[e] : f(m);
  return {
   isDismissed: g,
   isPreferenceLoaded: !!(m || e && Object.hasOwn(l, e)),
   setIsDismissed: (0, a.useCallback)(t => {
    if (!e) return;
    let r = h.current,
     n = Object.hasOwn(r, e) ? !!r[e] : f(i.getQueryData((0, c.qu)(e))),
     s = "function" == typeof t ? t(n) : t;
    s !== n && (h.current = {
     ...r,
     [e]: s
    }, p(t => ({
     ...t,
     [e]: s
    })), v({
     open: !s
    }))
   }, [v, e, i, p])
  }
 }], 558240)
}, 704579, e => {
 "use strict";
 var t = e.i(538722);
 let r = ["yellow", "green", "orange", "purple", "pink", "blue", "red", "gray"].filter(e => "blue" !== e);

 function n(e) {
  let t = e?.trim() || null;
  if (!t) return null;
  try {
   let e = new URL(t, "https://otter.ai");
   return `${e.origin}${e.pathname}`
  } catch {
   return t.split("?")[0]?.split("#")[0] || t
  }
 }

 function i(e, t) {
  return e.trim().toLowerCase() === t.trim().toLowerCase()
 }

 function s(e, t = []) {
  let r = [{
   imageUrl: e.owner?.avatar_url ?? null,
   name: e.owner?.name || "Page owner",
   userId: e.owner_user_id
  }];
  for (let t of e.share.people) r.some(e => e.userId === t.user_id) || r.push({
   imageUrl: t.avatar_url,
   name: t.name || t.email,
   userId: t.user_id
  });
  for (let e of t) null != e.user_id && !(e.user_id <= 0) && (r.some(t => t.userId === e.user_id) || r.push({
   imageUrl: e.avatar_url ?? null,
   name: e.name || "?",
   userId: e.user_id
  }));
  return r
 }

 function o(e) {
  let n = e.trim().toLowerCase();
  return "otter" === n || "ottie" === n ? "blue" : r[(0, t.H)(e) % r.length] ?? "gray"
 }

 function a(e, r, l = []) {
  let u = !!n(e?.avatar_url),
   c = function(e, t, r = []) {
    if (!e) return null;
    let o = t ? s(t, r) : [],
     a = n(e.avatar_url),
     l = e.name?.trim() || "";
    if (a) {
     let e = o.find(e => n(e.imageUrl) === a);
     if (e) return e.userId
    }
    let u = l ? o.filter(e => i(e.name, l)) : [];
    if (!a && u.length > 1) {
     let t = u.filter(e => !e.imageUrl);
     if (1 === t.length) return t[0]?.userId ?? null;
     if (null != e.user_id && e.user_id > 0) {
      let r = u.find(t => t.userId === e.user_id);
      if (r?.imageUrl) {
       let e = t.find(e => e.userId !== r.userId) ?? u.find(e => e.userId !== r.userId);
       if (e) return e.userId
      }
     }
     if (t.length > 0) return t[0]?.userId ?? null
    }
    if (a && u.length > 1) {
     let e = u.filter(e => e.imageUrl);
     if (1 === e.length) return e[0]?.userId ?? null
    }
    if (null != e.user_id && e.user_id > 0) {
     let t = o.find(t => t.userId === e.user_id);
     if (t) {
      if (!a && t.imageUrl && u.length > 1) {
       let e = u.find(e => e.userId !== t.userId && !e.imageUrl) ?? u.find(e => e.userId !== t.userId);
       if (e) return e.userId
      }
      return t.userId
     }
     return e.user_id
    }
    return 1 === u.length ? u[0]?.userId ?? null : a ? u.find(e => e.imageUrl)?.userId ?? null : u.find(e => !e.imageUrl)?.userId ?? null
   }(e, r, l);
  if (null == c) {
   var d;
   return e?.user_id != null && e.user_id > 0 ? (0, t.U)(String(e.user_id), +!u) : (d = o(e?.name?.trim() || "?"), `var(--color-avatar-solid-${d})`)
  }
  let f = (0, t.U)(String(c));
  if (u) return f;
  let p = e?.name?.trim() || "",
   h = r ? s(r, l) : [],
   m = h.find(e => e.userId === c),
   v = p ? h.find(e => e.userId !== c && i(e.name, p)) : void 0;
  return (v ? (0, t.U)(String(v.userId)) : m?.imageUrl ? f : null) === f ? (0, t.U)(String(c), 1) : f
 }
 e.s(["l", 0, a, "m", 0, o, "g", 0, function(e, t, r = []) {
  return a(e.find(e => null != e.user_id) ?? e[0], t, r)
 }])
}, 454134, e => {
 "use strict";
 var t = e.i(832531),
  r = e.i(822273),
  n = e.i(660532),
  i = e.i(534992);
 e.s(["f", 0, function(e, s, o) {
  let {
   data: a
  } = (0, r.J)(e), {
   data: l
  } = (0, t.f)((0, i.G)()), u = a && l ? (0, n.f)(a, l) : null;
  return u?.ConversationID ? {
   ConversationID: u.ConversationID,
   MeetingStatus: s ? "live" : "past",
   Screen: o
  } : null
 }])
}, 965275, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(620368),
  n = e.i(701746);
 e.s(["f", 0, function({
  discoverability: e,
  size: i = 20
 }) {
  return "private" === e ? (0, t.jsx)(n.f, {
   size: i
  }) : (0, t.jsx)(r.f, {
   size: i
  })
 }])
}, 71143, e => {
 "use strict";
 var t = e.i(832531),
  r = e.i(146524),
  n = e.i(960135),
  i = e.i(196897);
 e.s(["f", 0, function() {
  let e = (0, n.s)(),
   {
    data: s
   } = (0, t.f)(e);
  return (0, r.useMemo)(() => new Map((s?.groups ?? []).map(e => [e.id, {
   discoverability: e.discoverability,
   avatarUrl: (0, i.e)(e),
   isDm: (0, i.V)(e)
  }])), [s])
 }])
}, 492005, 30596, 786016, 307694, 248991, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(453484),
  n = e.i(45994),
  i = e.i(197384),
  s = e.i(146524);
 let o = (0, s.forwardRef)(({
  label: e,
  pinned: s,
  className: o,
  size: a = "sm",
  ...l
 }, u) => (0, t.jsx)(i.f, {
  "data-testid": "action-icon-tooltip",
  caption: e,
  delayDuration: 0,
  ephemeral: !0,
  children: (0, t.jsx)(n.f, {
   ref: u,
   "aria-label": e,
   variant: "ghost",
   size: a,
   className: (0, r.P)(!s && ["opacity-0", "relative", "group-data-[drag-overlay]/action-item:opacity-100", "group-data-[focus-within]/action-item:opacity-100", "group-hover/action-item:opacity-100", "hover:opacity-100", "focus-visible:opacity-100", "active:opacity-100", "group-data-[text-input-focused]/action-item:opacity-0", "group-data-[text-input-focused]/action-item:pointer-events-none", "group-data-[text-input-focused]/action-item:cursor-default", "[.action-item-icons:has(:focus-visible)_&]:opacity-100"], s && "group-data-[text-input-focused]/action-item:pointer-events-auto", "flex-none", o),
   ...l
  })
 }));
 o.displayName = "ActionIconButton", e.s(["f", 0, o], 492005);
 var a = e.i(645282),
  l = e.i(353589);
 let u = "read-only:!bg-transparent read-only:hover:!bg-transparent read-only:focus:!bg-transparent read-only:!border-transparent read-only:hover:!border-transparent read-only:focus:!border-transparent read-only:focus:!outline-none read-only:focus-visible:!outline-none disabled:!bg-default disabled:hover:!bg-default disabled:!border-transparent disabled:hover:!border-transparent disabled:focus:!border-transparent disabled:focus:!outline-none disabled:focus-visible:!outline-none disabled:opacity-100 disabled:text-default disabled:cursor-default";
 e.s(["f", 0, u], 30596);
 let c = (0, s.forwardRef)((e, n) => {
  let {
   value: i,
   onChange: o,
   containerProps: c = {},
   className: d,
   onKeyDown: f,
   onBlur: p,
   unifiedCanvas: h = !1,
   ...m
  } = e, {
   className: v,
   ...g
  } = c, [y, b] = (0, s.useState)(i), [_, w] = (0, s.useState)(!1), S = (0, s.useRef)(null), x = (0, s.useRef)(!1);
  return (0, s.useEffect)(() => {
   b(i)
  }, [i]), (0, t.jsxs)("div", {
   ...g,
   "data-value": `${_?y:i}​`,
   className: "jsx-4c9f2f511c242326 " + (g && null != g.className && g.className || (0, r.P)("grid relative w-full min-w-0 text-md leading-[24px]", "before:block before:min-w-0 before:whitespace-pre-wrap before:break-words before:invisible before:[grid-area:1/1/2/2] before:pr-6", v) || ""),
   children: [(0, t.jsx)(a.default, {
    id: "4c9f2f511c242326",
    children: "div[data-value].jsx-4c9f2f511c242326:before{content:attr(data-value)}"
   }), (0, t.jsx)("textarea", {
    "data-testid": "action-item-text-input",
    ref: (0, l.j)(n, S),
    rows: 1,
    value: y ?? i,
    onChange: e => {
     w(i !== e.target.value), b(e.target.value)
    },
    onKeyDown: e => {
     if (!f || (f(e), !e.defaultPrevented)) {
      if ("Enter" === e.key && e.altKey) {
       if (e.nativeEvent.isComposing) return;
       e.preventDefault(), e.stopPropagation(), w(!0);
       let t = e.currentTarget,
        {
         selectionStart: r,
         selectionEnd: n
        } = t;
       b(e => {
        let i = `${e?.slice(0,r)}
${e?.slice(n)}`;
        return setTimeout(() => {
         t.selectionStart = t.selectionEnd = r + 1
        }, 0), i
       });
       return
      }
      if ("Enter" === e.key && !e.shiftKey) {
       if (e.nativeEvent.isComposing) return;
       e.preventDefault(), e.stopPropagation(), _ && (o?.(e, y ?? ""), x.current = !0), setTimeout(() => {
        S.current?.blur()
       }, 0)
      }
      "Escape" === e.key && (b(i), w(!1), setTimeout(() => {
       S.current?.blur()
      }, 0))
     }
    },
    onBlur: e => {
     p && p(e), _ && !x.current && o?.(e, y ?? ""), x.current = !1, b(i), w(!1)
    },
    ...m,
    className: "jsx-4c9f2f511c242326 " + (m && null != m.className && m.className || (0, r.P)("font-[inherit]", "[grid-area:1/1/2/2]", "rounded border border-transparent outline-none", "py-0 pr-6", "resize-none overflow-hidden", "min-w-0", "text-default", "placeholder:text-muted placeholder:indent-[6px]", h ? "bg-transparent hover:bg-transparent" : "hover:bg-default-hover bg-transparent", "focus:bg-default focus:border focus:border-subtle", "read-only:hover:bg-transparent", "read-only:focus:bg-transparent", "read-only:focus:border-transparent", "read-only:focus:outline-none", "support-hebrew-arabic", u, d) || "")
   })]
  })
 });
 c.displayName = "ActionItemInput", e.s(["f", 0, c], 786016);
 var d = e.i(557525),
  f = e.i(485888),
  p = e.i(592116),
  h = e.i(513704);
 e.s(["T", 0, function(e) {
  let {
   displayID: n,
   speech_otid: i,
   displayType: s,
   displayName: o
  } = e, a = (0, p.r)("summary.action_items"), {
   handleThumbsDownClick: l,
   thumbsDownSelected: u
  } = (0, h.m)({
   displayID: n,
   speech_otid: i,
   displayType: s,
   displayName: o
  }), c = a(u ? "undo_not_helpful" : "not_helpful");
  return (0, t.jsx)(d.r, {
   "data-testid": `ai-feedback-thumbs-down-${n}`,
   appendStart: (0, t.jsx)(f.f, {
    className: (0, r.P)(u && "text-primary")
   }),
   onClick: l,
   children: c
  })
 }, "$", 0, function(e) {
  let {
   displayID: n,
   speech_otid: i,
   displayType: s,
   displayName: a,
   pinned: l,
   buttonClassName: u,
   buttonSize: c = "md",
   iconSize: d
  } = e, m = (0, p.r)("summary.action_items"), {
   handleThumbsDownClick: v,
   thumbsDownSelected: g,
   showAIFeedback: y
  } = (0, h.m)({
   displayID: n,
   speech_otid: i,
   displayType: s,
   displayName: a
  }), b = m(g ? "undo_not_helpful" : "not_helpful");
  return y ? (0, t.jsx)(o, {
   label: b,
   size: c,
   className: (0, r.P)("hover:bg-secondary-hover", u),
   "data-testid": `ai-feedback-thumbs-down-${n}`,
   onClick: v,
   pinned: l,
   children: (0, t.jsx)(f.f, {
    size: d,
    className: (0, r.P)(g && "text-primary")
   })
  }) : null
 }], 307694);
 var m = e.i(841510);
 e.s(["A", 0, function(e) {
  let {
   displayID: n,
   speech_otid: i,
   displayType: s,
   displayName: o
  } = e, a = (0, p.r)("summary.action_items"), {
   handleThumbsUpClick: l,
   thumbsUpSelected: u
  } = (0, h.m)({
   displayID: n,
   speech_otid: i,
   displayType: s,
   displayName: o
  }), c = a(u ? "undo_helpful" : "helpful");
  return (0, t.jsx)(d.r, {
   "data-testid": `ai-feedback-thumbs-up-${n}`,
   appendStart: (0, t.jsx)(m.f, {
    className: (0, r.P)(u && "text-primary")
   }),
   onClick: l,
   children: c
  })
 }, "T", 0, function(e) {
  let {
   displayID: n,
   speech_otid: i,
   displayType: s,
   displayName: a,
   pinned: l,
   buttonClassName: u,
   buttonSize: c = "md",
   iconSize: d
  } = e, f = (0, p.r)("summary.action_items"), {
   handleThumbsUpClick: v,
   thumbsUpSelected: g,
   showAIFeedback: y
  } = (0, h.m)({
   displayID: n,
   speech_otid: i,
   displayType: s,
   displayName: a
  }), b = f(g ? "undo_helpful" : "helpful");
  return y ? (0, t.jsx)(o, {
   label: b,
   size: c,
   className: (0, r.P)("hover:bg-secondary-hover", u),
   "data-testid": `ai-feedback-thumbs-up-${n}`,
   onClick: v,
   pinned: l,
   children: (0, t.jsx)(m.f, {
    size: d,
    className: (0, r.P)(g && "text-primary")
   })
  }) : null
 }], 248991)
}, 217159, 237336, e => {
 "use strict";
 var t, r = e.i(888009),
  n = e.i(453484),
  i = e.i(146524);
 let s = (t = `
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.167 8.5L6.667 10.167L10.833 5.833" stroke="black" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/>
</svg>
`, `data:image/svg+xml,${encodeURIComponent(t.replace(/\n+/,"").trim())}`),
  o = (0, i.forwardRef)((e, t) => {
   let {
    label: i,
    variant: o = "filled",
    alignLabel: a = "end",
    wrapperProps: l,
    ...u
   } = e, c = !1 !== i && null != i && (0, r.jsx)("div", {
    className: "font-averta text-base leading-5 flex-1 text-[#040d24]",
    children: i
   });
   return (0, r.jsxs)("label", {
    className: (0, n.P)("flex flex-row gap-2 items-center relative w-max h-max rounded-[3px]", l?.className),
    ref: t,
    ...l,
    children: [(0, r.jsx)("input", {
     type: "checkbox",
     className: "peer sr-only opacity-0 focus-visible:outline-none",
     ...u
    }), "end" !== a && c, (0, r.jsx)("div", {
     className: (0, n.P)("w-4 h-4 m-1 flex-none box-border border-[1.5px] rounded-[4px]", "bg-white border-[#525F72]", "cursor-pointer", "peer-focus-visible:border-2 peer-focus-visible:border-[#144FFF]", "filled" === o && "peer-checked:border-[#003df5] peer-checked:bg-[#003df5]", "filled" === o && "peer-checked:hover:border-[#062885] peer-checked:hover:bg-[#062885]", "filled" === o && "peer-checked:peer-focus-visible:border-[#062885] peer-checked:peer-focus-visible:bg-[#062885]", "outlined" === o && "peer-checked:border-[#003df5]", "outlined" === o && "peer-focus-visible:border-[#062885]", "peer-disabled:bg-[#f3f3f4] peer-disabled:border-[#f3f3f4]", "dark:peer-disabled:bg-palette-gray-300 dark:peer-disabled:border-palette-gray-300", "peer-disabled:cursor-default")
    }), (0, r.jsx)("div", {
     className: (0, n.P)("absolute flex pointer-events-none m-1 w-4 h-4", "[mask-size:16px] [mask-repeat:no-repeat] [mask-position:center]", "-webkit-[mask-size:16px] -webkit-[mask-repeat:no-repeat] -webkit-[mask-position:center]", "peer-checked:[mask-image:var(--check-mask)] peer-checked:[-webkit-mask-image:var(--check-mask)]", "peer-checked:bg-[#8097aa]", "filled" === o && "peer-enabled:peer-checked:bg-white", "outlined" === o && "peer-enabled:peer-checked:bg-[#003df5]", "outlined" === o && "peer-enabled:peer-checked:peer-focus-visible:bg-[#062885]"),
     style: {
      "--check-mask": `url("${s}")`
     }
    }), "end" === a && c]
   })
  });
 o.displayName = "Checkbox", e.s(["f", 0, o], 237336), e.s([], 217159)
}, 464740, 621077, e => {
 "use strict";
 e.s(["Q", 0, {
  abstract_summary: "abstract_summary",
  action_items: "action_items",
  insights: "insights",
  outline: "outline",
  custom_prompt: "custom_prompt",
  title: "title"
 }, "u", 0, {
  abstract_summary: "overview",
  action_items: "action item",
  insights: "insight",
  outline: "outline",
  custom_prompt: "custom prompt",
  title: "meeting title"
 }], 464740);
 let t = ["email", "calendar", "task"];
 e.s(["t", 0, function(e) {
  switch (e) {
   case "email":
    return "draft_email";
   case "calendar":
    return "propose_calendar_times";
   case "task":
    return "create_task";
   default:
    return null
  }
 }, "R", 0, function(e) {
  return !!e && t.includes(e)
 }, "y", 0, function(e, t, r) {
  return !!e && !r && !!t && ("calendar" === e || "email" === e)
 }], 621077)
}, 287775, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(358361);
 let n = new class {
  sheet = null;
  watches = {};
  usePolling = !1;
  pollingIntervalId = null;
  listener = e => {
   this.handleAnimationEnd(e)
  };
  constructor() {
   void 0 !== (0, r.I)() && (document.adoptedStyleSheets && "function" == typeof document.adoptedStyleSheets[Symbol.iterator] ? ((0, r.L)(e => {
    e.addEventListener("animationend", this.listener)
   }), this.sheet = new CSSStyleSheet, document.adoptedStyleSheets = [...document.adoptedStyleSheets, this.sheet]) : (this.usePolling = !0, this.pollingIntervalId = (0, r.h)(e => e.setInterval(this.poll, 5e3), null)))
  }
  updateCss() {
   if (this.usePolling || !this.sheet) return;
   let e = [];
   for (let t in this.watches) e.push(`
      @keyframes ${t} {
        from {
          caret-color: #000;
        }
        to {
          caret-color: #000;
        }
      }
      ${this.watches[t].selectors.map(e=>`
        ${e} {
          animation: 0s ${t} 0.001s !important;
        }`).join("\n")}
      `);
   let t = e.join("\n");
   this.sheet.replace(t)
  }
  poll = () => {
   for (let {
     selectors: e,
     fn: t
    }
    of Object.values(this.watches))
    for (let r of e)
     for (let e of document.querySelectorAll(r)) t(e)
  };
  immediateCheck = () => {
   setTimeout(() => {
    this.poll()
   }, 0)
  };
  watch(e, t) {
   let n = `a${Math.random().toString(36).substring(2)}`,
    i = Array.isArray(e) ? e : [e];
   for (let e of (this.watches[n] = {
     selectors: i,
     fn: t
    }, i))
    for (let n of document.querySelectorAll(e)) {
     let e = (0, r.I)()?.getComputedStyle(n);
     e?.display === "none" && t(n)
    }
   return this.updateCss(), () => {
    delete this.watches[n], this.updateCss()
   }
  }
  handleAnimationEnd(e) {
   this.watches[e.animationName] && this.watches[e.animationName].fn(e.target)
  }
 };
 e.s(["N", 0, n, "A", 0, (e, r) => {
  t.useEffect(() => n.watch(e, r), [e, r])
 }])
}, 968784, e => {
 "use strict";
 var t = e.i(606214);
 let r = (0, t.g)(!1),
  n = (0, t.g)(!1);
 e.s(["I", 0, r, "c", 0, n])
}, 366110, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(491482);
 e.s(["f", 0, ({
  onSuccess: e,
  onError: n
 }) => (0, r.f)({
  mutationFn: async ({
   userid: e,
   workspaceId: r
  }) => (await t.QS({
   query: {
    userid: e
   },
   body: {
    workspace_id: r
   },
   throwOnError: !0
  })).data,
  onSuccess: e,
  onError: n
 })])
}, 579610, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(491482);
 e.s(["f", 0, ({
  onSuccess: e,
  onError: n
 }) => (0, r.f)({
  mutationFn: async e => (await (0, t.pw)({
   body: e,
   throwOnError: !0
  })).data,
  onSuccess: e,
  onError: n
 })])
}, 33396, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(965296);
 e.s(["f", 0, function() {
  return {
   queryKey: ["user/featurePlanMap"],
   queryFn: async () => (await t.ee({
    throwOnError: !0
   })).data.user.feature_plan_map,
   staleTime: 15 * r.I
  }
 }])
}, 369955, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(491482),
  n = e.i(536142),
  i = e.i(111241),
  s = e.i(970956),
  o = e.i(807780);
 e.s(["f", 0, () => {
  let e = (0, r.f)({
    mutationFn: async e => {
     if (!e) throw Error("Email is required");
     let r = await (0, s.s)(e);
     return await (0, t.xF)({
      query: {
       appid: n.Y,
       email: e
      },
      body: {
       email: e,
       ...r
      }
     })
    }
   }),
   a = async t => {
    if (!t) throw Error("Email is required");
    let r = await e.mutateAsync(t);
    return (0, s.S)({
     workspace: r.data?.workspace,
     isEmailInUse: r.data?.user_email
    }), (0, o.Q)(o.g.AUTH_EMAIL, t), r
   }, l = async e => {
    let t = await a(e);
    if (!t.response || !t.response.ok) throw Error(t.response?.statusText ?? "Unknown error");
    if (t.data?.user_email) return !0;
    if (t.error?.code === i.F || t.data?.user_email === !1) return !1;
    throw Error(t.error?.message)
   };
  return {
   checkEmailAsync: a,
   isEmailInUse: l,
   isCheckingEmail: e.isPending,
   mutation: e
  }
 }])
}, 236574, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524);
 e.s(["f", 0, function(e, n) {
  let i = (0, r.lazy)(e);
  return e => (0, t.jsx)(r.Suspense, {
   fallback: n ?? null,
   children: (0, t.jsx)(i, {
    ...e
   })
  })
 }])
}]);

//# sourceMappingURL=3702gtg2wv49r.js.map