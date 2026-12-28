(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, [53835, e => {
 var t = e.i(153747),
  n = e.i(240863);
 e.s(["default", 0, function({
  locale: e,
  ...r
 }) {
  if (!e) throw Error(void 0);
  return (0, n.jsx)(t.R, {
   locale: e,
   ...r
  })
 }])
}, 349140, (e, t, n) => {
 Object.defineProperty(n, "__esModule", {
  value: !0
 });
 var r = {
  cancelIdleCallback: function() {
   return o
  },
  requestIdleCallback: function() {
   return a
  }
 };
 for (var i in r) Object.defineProperty(n, i, {
  enumerable: !0,
  get: r[i]
 });
 let a = "u" > typeof self && self.requestIdleCallback && self.requestIdleCallback.bind(window) || function(e) {
   let t = Date.now();
   return self.setTimeout(function() {
    e({
     didTimeout: !1,
     timeRemaining: function() {
      return Math.max(0, 50 - (Date.now() - t))
     }
    })
   }, 1)
  },
  o = "u" > typeof self && self.cancelIdleCallback && self.cancelIdleCallback.bind(window) || function(e) {
   return clearTimeout(e)
  };
 ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
  value: !0
 }), Object.assign(n.default, n), t.exports = n.default)
}, 604593, (e, t, n) => {
 Object.defineProperty(n, "__esModule", {
  value: !0
 });
 var r = {
  default: function() {
   return I
  },
  handleClientScriptLoad: function() {
   return m
  },
  initScriptLoader: function() {
   return y
  }
 };
 for (var i in r) Object.defineProperty(n, i, {
  enumerable: !0,
  get: r[i]
 });
 let a = e.r(692454),
  o = e.r(288802),
  l = e.r(240863),
  s = a._(e.r(465175)),
  c = o._(e.r(739818)),
  u = e.r(545476),
  d = e.r(676069),
  f = e.r(349140),
  p = e.r(452198),
  h = new Map,
  v = new Set,
  g = e => {
   let {
    src: t,
    id: n,
    onLoad: r = () => {},
    onReady: i = null,
    dangerouslySetInnerHTML: a,
    children: o = "",
    strategy: l = "afterInteractive",
    onError: c,
    stylesheets: u
   } = e, f = n || t;
   if (f && v.has(f)) return;
   if (h.has(t)) {
    v.add(f), h.get(t).then(r, c);
    return
   }
   let p = () => {
     i && i(), v.add(f)
    },
    g = document.createElement("script"),
    m = new Promise((e, t) => {
     g.addEventListener("load", function(t) {
      e(), r && r.call(this, t), p()
     }), g.addEventListener("error", function(e) {
      t(e)
     })
    }).catch(function(e) {
     c && c(e)
    });
   a ? (g.innerHTML = a.__html || "", p()) : o ? (g.textContent = "string" == typeof o ? o : Array.isArray(o) ? o.join("") : "", p()) : t && (g.src = t, h.set(t, m)), (0, d.setAttributesFromProps)(g, e), "worker" === l && g.setAttribute("type", "text/partytown"), g.setAttribute("data-nscript", l), u && (e => {
    if (s.default.preinit) return e.forEach(e => {
     s.default.preinit(e, {
      as: "style"
     })
    });
    if ("u" > typeof window) {
     let t = document.head;
     e.forEach(e => {
      let n = document.createElement("link");
      n.type = "text/css", n.rel = "stylesheet", n.href = e, t.appendChild(n)
     })
    }
   })(u), document.body.appendChild(g)
  };

 function m(e) {
  let {
   strategy: t = "afterInteractive"
  } = e;
  "lazyOnload" === t ? window.addEventListener("load", () => {
   (0, f.requestIdleCallback)(() => g(e))
  }) : g(e)
 }

 function y(e) {
  e.forEach(m), [...document.querySelectorAll('[data-nscript="beforeInteractive"]'), ...document.querySelectorAll('[data-nscript="beforePageRender"]')].forEach(e => {
   let t = e.id || e.getAttribute("src");
   v.add(t)
  })
 }

 function b(e) {
  let {
   id: t,
   src: n = "",
   onLoad: r = () => {},
   onReady: i = null,
   strategy: a = "afterInteractive",
   onError: o,
   stylesheets: d,
   ...h
  } = e, {
   updateScripts: m,
   scripts: y,
   getIsSsr: b,
   appDir: I,
   nonce: T
  } = (0, c.useContext)(u.HeadManagerContext);
  T = h.nonce || T;
  let S = (0, c.useRef)(!1);
  (0, c.useEffect)(() => {
   let e = t || n;
   S.current || (i && e && v.has(e) && i(), S.current = !0)
  }, [i, t, n]);
  let w = (0, c.useRef)(!1);
  if ((0, c.useEffect)(() => {
    if (!w.current) {
     if ("afterInteractive" === a) g(e);
     else "lazyOnload" === a && ("complete" === document.readyState ? (0, f.requestIdleCallback)(() => g(e)) : window.addEventListener("load", () => {
      (0, f.requestIdleCallback)(() => g(e))
     }));
     w.current = !0
    }
   }, [e, a]), ("beforeInteractive" === a || "worker" === a) && (m ? (y[a] = (y[a] || []).concat([{
    id: t,
    src: n,
    onLoad: r,
    onReady: i,
    onError: o,
    ...h,
    nonce: T
   }]), m(y)) : b && b() ? v.add(t || n) : b && !b() && g({
    ...e,
    nonce: T
   })), I) {
   if (d && d.forEach(e => {
     s.default.preinit(e, {
      as: "style"
     })
    }), "beforeInteractive" === a)
    if (!n) return h.dangerouslySetInnerHTML && (h.children = h.dangerouslySetInnerHTML.__html, delete h.dangerouslySetInnerHTML), (0, l.jsx)("script", {
     nonce: T,
     dangerouslySetInnerHTML: {
      __html: `(self.__next_s=self.__next_s||[]).push(${(0,p.htmlEscapeJsonString)(JSON.stringify([0,{...h,id:t}]))})`
     }
    });
    else return s.default.preload(n, h.integrity ? {
     as: "script",
     integrity: h.integrity,
     nonce: T,
     crossOrigin: h.crossOrigin
    } : {
     as: "script",
     nonce: T,
     crossOrigin: h.crossOrigin
    }), (0, l.jsx)("script", {
     nonce: T,
     dangerouslySetInnerHTML: {
      __html: `(self.__next_s=self.__next_s||[]).push(${(0,p.htmlEscapeJsonString)(JSON.stringify([n,{...h,id:t}]))})`
     }
    });
   "afterInteractive" === a && n && s.default.preload(n, h.integrity ? {
    as: "script",
    integrity: h.integrity,
    nonce: T,
    crossOrigin: h.crossOrigin
   } : {
    as: "script",
    nonce: T,
    crossOrigin: h.crossOrigin
   })
  }
  return null
 }
 Object.defineProperty(b, "__nextScript", {
  value: !0
 });
 let I = b;
 ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
  value: !0
 }), Object.assign(n.default, n), t.exports = n.default)
}, 490521, (e, t, n) => {
 Object.defineProperty(n, "__esModule", {
  value: !0
 }), Object.defineProperty(n, "useReportWebVitals", {
  enumerable: !0,
  get: function() {
   return a
  }
 });
 let r = e.r(739818),
  i = e.r(533544);

 function a(e) {
  (0, r.useEffect)(() => {
   (0, i.onCLS)(e, {
    reportSoftNavs: !0
   }), (0, i.onLCP)(e, {
    reportSoftNavs: !0
   }), (0, i.onINP)(e, {
    reportSoftNavs: !0
   }), (0, i.onFCP)(e, {
    reportSoftNavs: !0
   }), (0, i.onTTFB)(e)
  }, [e])
 }("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
  value: !0
 }), Object.assign(n.default, n), t.exports = n.default)
}, 452198, (e, t, n) => {
 Object.defineProperty(n, "__esModule", {
  value: !0
 });
 var r = {
  ESCAPE_REGEX: function() {
   return o
  },
  htmlEscapeAttributeString: function() {
   return u
  },
  htmlEscapeJsonString: function() {
   return c
  }
 };
 for (var i in r) Object.defineProperty(n, i, {
  enumerable: !0,
  get: r[i]
 });
 let a = {
   "&": "\\u0026",
   ">": "\\u003e",
   "<": "\\u003c",
   "\u2028": "\\u2028",
   "\u2029": "\\u2029"
  },
  o = /[&><\u2028\u2029]/g,
  l = {
   "&": "&amp;",
   '"': "&quot;",
   "'": "&#39;",
   "<": "&lt;",
   ">": "&gt;"
  },
  s = /[&"'<>]/g;

 function c(e) {
  return e.replace(o, e => a[e])
 }

 function u(e) {
  return e.replace(s, e => l[e])
 }
}, 477469, e => {
 var t = function(e, n) {
   return (t = Object.setPrototypeOf || ({
    __proto__: []
   }) instanceof Array && function(e, t) {
    e.__proto__ = t
   } || function(e, t) {
    for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
   })(e, n)
  },
  n = function() {
   return (n = Object.assign || function(e) {
    for (var t, n = 1, r = arguments.length; n < r; n++)
     for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
    return e
   }).apply(this, arguments)
  };
 "function" == typeof SuppressedError && SuppressedError, e.s(["u", () => n, "W", 0, function(e, t, n, r) {
  return new(n || (n = Promise))(function(i, a) {
   function o(e) {
    try {
     s(r.next(e))
    } catch (e) {
     a(e)
    }
   }

   function l(e) {
    try {
     s(r.throw(e))
    } catch (e) {
     a(e)
    }
   }

   function s(e) {
    var t;
    e.done ? i(e.value) : ((t = e.value) instanceof n ? t : new n(function(e) {
     e(t)
    })).then(o, l)
   }
   s((r = r.apply(e, t || [])).next())
  })
 }, "w", 0, function(e, n) {
  if ("function" != typeof n && null !== n) throw TypeError("Class extends value " + String(n) + " is not a constructor or null");

  function r() {
   this.constructor = e
  }
  t(e, n), e.prototype = null === n ? Object.create(n) : (r.prototype = n.prototype, new r)
 }, "t", 0, function(e, t) {
  var n, r, i, a = {
    label: 0,
    sent: function() {
     if (1 & i[0]) throw i[1];
     return i[1]
    },
    trys: [],
    ops: []
   },
   o = Object.create(("function" == typeof Iterator ? Iterator : Object).prototype);
  return o.next = l(0), o.throw = l(1), o.return = l(2), "function" == typeof Symbol && (o[Symbol.iterator] = function() {
   return this
  }), o;

  function l(l) {
   return function(s) {
    var c = [l, s];
    if (n) throw TypeError("Generator is already executing.");
    for (; o && (o = 0, c[0] && (a = 0)), a;) try {
     if (n = 1, r && (i = 2 & c[0] ? r.return : c[0] ? r.throw || ((i = r.return) && i.call(r), 0) : r.next) && !(i = i.call(r, c[1])).done) return i;
     switch (r = 0, i && (c = [2 & c[0], i.value]), c[0]) {
      case 0:
      case 1:
       i = c;
       break;
      case 4:
       return a.label++, {
        value: c[1],
        done: !1
       };
      case 5:
       a.label++, r = c[1], c = [0];
       continue;
      case 7:
       c = a.ops.pop(), a.trys.pop();
       continue;
      default:
       if (!(i = (i = a.trys).length > 0 && i[i.length - 1]) && (6 === c[0] || 2 === c[0])) {
        a = 0;
        continue
       }
       if (3 === c[0] && (!i || c[1] > i[0] && c[1] < i[3])) {
        a.label = c[1];
        break
       }
       if (6 === c[0] && a.label < i[1]) {
        a.label = i[1], i = c;
        break
       }
       if (i && a.label < i[2]) {
        a.label = i[2], a.ops.push(c);
        break
       }
       i[2] && a.ops.pop(), a.trys.pop();
       continue
     }
     c = t.call(e, a)
    } catch (e) {
     c = [6, e], r = 0
    } finally {
     n = i = 0
    }
    if (5 & c[0]) throw c[1];
    return {
     value: c[0] ? c[1] : void 0,
     done: !0
    }
   }
  }
 }, "z", 0, function(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && 0 > t.indexOf(r) && (n[r] = e[r]);
  if (null != e && "function" == typeof Object.getOwnPropertySymbols)
   for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) 0 > t.indexOf(r[i]) && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
  return n
 }, "p", 0, function(e, t, n) {
  if (n || 2 == arguments.length)
   for (var r, i = 0, a = t.length; i < a; i++) !r && i in t || (r || (r = Array.prototype.slice.call(t, 0, i)), r[i] = t[i]);
  return e.concat(r || Array.prototype.slice.call(t))
 }])
}, 966093, e => {
 var t = e.i(240863),
  n = e.i(706816);
 e.s(["DesktopLoggedOutDraggableArea", 0, function() {
  let {
   isDesktop: e,
   isDesktopContentActive: r
  } = (0, n.z)();
  return !e || r ? null : (0, t.jsx)("div", {
   "data-testid": "desktop-logged-out-draggable-area",
   className: "fixed top-0 left-0 h-9 w-full bg-transparent select-none [&]:[-webkit-app-region:drag]"
  })
 }])
}, 149623, e => {
 var t = e.i(240863),
  n = e.i(341331),
  r = e.i(408491),
  i = e.i(739818),
  a = i;
 let o = (0, a.createContext)(null),
  l = {
   didCatch: !1,
   error: null
  };
 class s extends a.Component {
  constructor(e) {
   super(e), this.resetErrorBoundary = this.resetErrorBoundary.bind(this), this.state = l
  }
  static getDerivedStateFromError(e) {
   return {
    didCatch: !0,
    error: e
   }
  }
  resetErrorBoundary() {
   let {
    error: e
   } = this.state;
   if (null !== e) {
    for (var t, n, r = arguments.length, i = Array(r), a = 0; a < r; a++) i[a] = arguments[a];
    null == (t = (n = this.props).onReset) || t.call(n, {
     args: i,
     reason: "imperative-api"
    }), this.setState(l)
   }
  }
  componentDidCatch(e, t) {
   var n, r;
   null == (n = (r = this.props).onError) || n.call(r, e, t)
  }
  componentDidUpdate(e, t) {
   let {
    didCatch: n
   } = this.state, {
    resetKeys: r
   } = this.props;
   if (n && null !== t.error && function() {
     let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
      t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
     return e.length !== t.length || e.some((e, n) => !Object.is(e, t[n]))
    }(e.resetKeys, r)) {
    var i, a;
    null == (i = (a = this.props).onReset) || i.call(a, {
     next: r,
     prev: e.resetKeys,
     reason: "keys"
    }), this.setState(l)
   }
  }
  render() {
   let {
    children: e,
    fallbackRender: t,
    FallbackComponent: n,
    fallback: r
   } = this.props, {
    didCatch: i,
    error: l
   } = this.state, s = e;
   if (i) {
    let e = {
     error: l,
     resetErrorBoundary: this.resetErrorBoundary
    };
    if ("function" == typeof t) s = t(e);
    else if (n) s = (0, a.createElement)(n, e);
    else if (void 0 !== r) s = r;
    else throw l
   }
   return (0, a.createElement)(o.Provider, {
    value: {
     didCatch: i,
     error: l,
     resetErrorBoundary: this.resetErrorBoundary
    }
   }, s)
  }
 }
 let c = (0, r.$)("zone-auth.global-error-boundary");

 function u(e, t) {
  c.error({
   eventName: "ZoneAuthGlobalErrorBoundary",
   error: e,
   attributes: {
    CapturedErrorStack: "function" == typeof i.captureOwnerStack ? (0, i.captureOwnerStack)() : null,
    ErrorInfoStack: t.componentStack ?? void 0
   }
  })
 }

 function d() {
  let [e, r] = (0, i.useState)(!1);
  return (0, t.jsx)("div", {
   className: "grid min-h-[100svh] place-items-center p-4",
   children: (0, t.jsxs)("div", {
    className: "flex flex-col items-center gap-4 text-center",
    children: [(0, t.jsx)("p", {
     className: "text-palette-gray-950 text-md font-semibold",
     children: "Whoops, something went wrong…"
    }), (0, t.jsx)(n.f, {
     onClick: () => {
      r(!0), window.location.reload()
     },
     disabled: e,
     children: e ? "Reloading…" : "Reload page"
    })]
   })
  })
 }
 e.s(["GlobalErrorBoundary", 0, function({
  children: e
 }) {
  return (0, t.jsx)(s, {
   FallbackComponent: d,
   onError: u,
   children: e
  })
 }], 149623)
}, 144300, e => {
 var t = e.i(240863),
  n = e.i(824504),
  r = e.i(854285),
  i = e.i(739818);
 e.i(884924);
 var a = e.i(230471),
  o = e.i(603703),
  l = e.i(497564);
 e.i(540672);
 var s = e.i(641902);
 e.s(["ThirdPartyLoader", 0, function() {
  let e = (0, n.F)(o.f),
   [c, u] = (0, n.q)(a.f);
  return (0, i.useEffect)(() => {
   (async () => {
    try {
     await (0, s.c)(c, u, e)
    } catch (e) {
     throw new s.W(l.H.FAILED_INITIALIZATION, e)
    }
   })()
  }, [c, u, e]), (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(r.default, {
    src: "https://accounts.google.com/gsi/client",
    onLoad: () => {
     e(e => ({
      ...e,
      google: !0
     }))
    },
    strategy: "afterInteractive"
   }), (0, t.jsx)(r.default, {
    src: "https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js",
    onLoad: () => {
     let t = document.querySelector('script[src="https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js"]');
     t && t.setAttribute("crossorigin", "anonymous"), e(e => ({
      ...e,
      apple: !0
     }))
    },
    strategy: "afterInteractive"
   })]
  })
 }])
}, 946936, e => {
 var t = e.i(240863),
  n = e.i(105346),
  r = e.i(376217),
  i = e.i(824504);
 e.i(121313);
 var a = e.i(689568),
  o = e.i(429381);
 e.i(540672);
 var l = e.i(771616),
  s = e.i(468149),
  c = e.i(170108),
  u = e.i(778497),
  d = e.i(316057),
  f = e.i(706816),
  p = e.i(304123),
  h = e.i(739818);
 let v = "--toast-inset-top";

 function g() {
  let {
   isDesktop: e
  } = (0, f.z)(), n = (0, p.I)(e), r = e && n ? 36 : 0;
  return (0, h.useEffect)(() => (document.documentElement.style.setProperty(v, `${r}px`), () => {
   document.documentElement.style.removeProperty(v)
  }), [r]), (0, t.jsx)(d.V, {
   viewportStyle: r > 0 ? {
    top: r
   } : void 0
  })
 }
 var m = e.i(215435),
  y = e.i(191178),
  b = e.i(832531),
  I = e.i(118833),
  T = e.i(642112);
 let S = "(prefers-color-scheme: dark)";

 function w(e) {
  let t = window.matchMedia(S);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e)
 }

 function C() {
  if ((0, T.y)()) return (0, I.f)() && window.matchMedia(S).matches ? "dark" : "light"
 }

 function x({
  initialTheme: e,
  children: t
 }) {
  let n = function(e) {
   let t = (0, h.useSyncExternalStore)(w, C, () => e),
    {
     data: n
    } = (0, b.f)({
     queryKey: ["desktop", "dark-mode-gate"],
     queryFn: I.I,
     enabled: void 0 !== t,
     staleTime: 1 / 0,
     retry: !1
    }),
    r = void 0 === t ? void 0 : !1 === n ? "light" : t;
   return (0, h.useEffect)(() => {
    void 0 !== r && (document.cookie = `nextjs_desktop_color_theme=${r}; Path=/; Max-Age=31536000; SameSite=Lax`)
   }, [r]), r
  }(e);
  return (0, h.useLayoutEffect)(() => {
   void 0 !== n && (document.documentElement.dataset.theme = n)
  }, [n]), t
 }

 function E({
  children: e,
  initialTheme: n
 }) {
  let {
   logout: r
  } = (0, y.f)({
   hardNavigate: !0,
   reason: m.B.desktopInitiated
  });
  return (0, t.jsx)(x, {
   initialTheme: n,
   children: (0, t.jsx)(f.y, {
    isNavExpanded: !1,
    isRecording: !1,
    feVersion: "1.3.0",
    onLogout: async () => r(),
    onRequestRecordingConfirmation: async () => !0,
    children: e
   })
  })
 }
 e.s(["default", 0, function({
  children: e,
  initialTheme: d
 }) {
  let f = (0, u.f)(),
   p = (0, c.f)();
  return (0, t.jsx)(r.P, {
   client: f,
   children: (0, t.jsx)(i.g, {
    store: p,
    children: (0, t.jsx)(n.g, {
     children: (0, t.jsxs)(E, {
      initialTheme: d,
      children: [(0, t.jsx)(a.f, {}), (0, t.jsx)(o.f, {}), (0, t.jsx)(s.o, {}), (0, t.jsx)(l.M, {}), e, (0, t.jsx)(g, {})]
     })
    })
   })
  })
 }], 946936)
}, 31459, e => {
 var t = e.i(129460),
  n = e.i(268497),
  r = e.i(408491),
  i = e.i(402596);
 let a = (0, r.K)("performance"),
  o = a.createHistogram("web-vitals.CLS", {
   advice: {
    explicitBucketBoundaries: [.01, .025, .05, .075, .1, .15, .2, .25, .3, .4, .5, .6, .8, 1]
   }
  }),
  l = a.createHistogram("web-vitals.FCP", {
   unit: n.f.MILLISECONDS,
   advice: {
    explicitBucketBoundaries: [200, 500, 1e3, 1500, 2e3, 2500, 3e3, 3500, 4e3, 5e3, 6e3, 8e3, 1e4, 15e3, 2e4]
   }
  }),
  s = a.createHistogram("web-vitals.INP", {
   unit: n.f.MILLISECONDS,
   advice: {
    explicitBucketBoundaries: [25, 50, 100, 150, 200, 250, 300, 400, 500, 700, 1e3, 1500, 2e3]
   }
  }),
  c = a.createHistogram("web-vitals.LCP", {
   unit: n.f.MILLISECONDS,
   advice: {
    explicitBucketBoundaries: [500, 1e3, 1500, 2e3, 2500, 3e3, 3500, 4e3, 4500, 5e3, 5500, 6e3, 7e3, 8e3, 1e4, 15e3, 2e4]
   }
  }),
  u = a.createHistogram("web-vitals.TTFB", {
   unit: n.f.MILLISECONDS,
   advice: {
    explicitBucketBoundaries: [100, 250, 500, 800, 1e3, 1200, 1500, 1800, 2e3, 2500, 3e3, 4e3, 5e3]
   }
  });
 var d = e.i(354428),
  f = e.i(739818);
 e.s(["WebVitals", 0, function(e) {
  let {
   deviceInfo: n
  } = e, r = (0, f.useRef)(n);
  r.current = n;
  let a = (0, f.useCallback)(e => {
   ! function(e, n) {
    try {
     let {
      value: r,
      name: a,
      navigationType: d
     } = e, {
      deviceInfo: f
     } = n ?? {}, p = f?.platform.type, h = (() => {
      switch (a) {
       case "CLS":
        return o;
       case "FCP":
        return l;
       case "INP":
        return s;
       case "LCP":
        return c;
       case "TTFB":
        return u;
       default:
        return
      }
     })();
     h?.record(r, {
      ...p && {
       "device.type": p
      },
      NavigationType: d,
      [t.E]: (0, i.S)()
     })
    } catch {}
   }(e, {
    deviceInfo: r.current
   })
  }, []);
  return (0, d.useReportWebVitals)(a), null
 }], 31459)
}, 140507, e => {
 var t = e.i(636234),
  n = e.i(739818);
 e.i(540672);
 var r = e.i(31323);
 e.s(["ClientApiInitializer", 0, function() {
  return (0, n.useInsertionEffect)(() => {
   t.OI.setConfig({
    baseUrl: "/forward/api/v1"
   }), t.OI.interceptors.request.use(async e => {
    let t = (0, r.Z)("csrftoken") ?? "";
    return e.headers.set("x-csrftoken", t), e.headers.set("x-source", "recall-client"), e
   })
  }, []), null
 }])
}, 978724, e => {
 e.S([121313, 0, 244099, "DeviceInfoProvider,K"])
}], 533544, (e, t, n) => {
 ! function() {
  "use strict";
  let e;
  var n = {};
  n.d = function(e, t) {
   for (var r in t) n.o(t, r) && !n.o(e, r) && Object.defineProperty(e, r, {
    enumerable: !0,
    get: t[r]
   })
  }, n.o = function(e, t) {
   return Object.prototype.hasOwnProperty.call(e, t)
  }, n.r = function(e) {
   "u" > typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
    value: "Module"
   }), Object.defineProperty(e, "__esModule", {
    value: !0
   })
  }, void 0 !== n && (n.ab = "/ROOT/node_modules/.bun/next@16.4.2+9612925ad0f0840d/node_modules/next/dist/compiled/web-vitals/");
  var r = {};
  n.r(r), n.d(r, {
   CLSThresholds: function() {
    return P
   },
   FCPThresholds: function() {
    return x
   },
   INPThresholds: function() {
    return N
   },
   LCPThresholds: function() {
    return q
   },
   TTFBThresholds: function() {
    return D
   },
   onCLS: function() {
    return O
   },
   onFCP: function() {
    return E
   },
   onINP: function() {
    return R
   },
   onLCP: function() {
    return H
   },
   onTTFB: function() {
    return z
   }
  });
  let i = -1,
   a = e => {
    addEventListener("pageshow", t => {
     t.persisted && (i = t.timeStamp, e(t))
    }, !0)
   },
   o = (e, t, n, r) => {
    let i, a;
    return o => {
     let l;
     t.value >= 0 && (o || r) && ((a = t.value - (i ?? 0)) || void 0 === i) && (i = t.value, t.delta = a, l = t.value, t.rating = l > n[1] ? "poor" : l > n[0] ? "needs-improvement" : "good", e(t))
    }
   },
   l = e => {
    requestAnimationFrame(() => requestAnimationFrame(() => e()))
   },
   s = () => {
    let e = performance.getEntriesByType("navigation")[0];
    if (e && e.responseStart > 0 && e.responseStart < performance.now()) return e
   },
   c = () => s()?.activationStart ?? 0,
   u = -1,
   d = new Set,
   f = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
   p = e => {
    if ("hidden" === document.visibilityState) {
     if ("visibilitychange" === e.type)
      for (let e of d) e();
     isFinite(u) || (u = "visibilitychange" === e.type ? e.timeStamp : 0, removeEventListener("prerenderingchange", p, !0))
    }
   },
   h = (e = !1) => {
    if (e && (u = 1 / 0), u < 0) {
     let e = c();
     u = (document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find(t => "hidden" === t.name && t.startTime >= e)?.startTime) ?? f(), addEventListener("visibilitychange", p, !0), addEventListener("prerenderingchange", p, !0), a(() => {
      setTimeout(() => {
       u = f()
      })
     })
    }
    return {
     get firstHiddenTime() {
      return u
     },
     onHidden(e) {
      d.add(e)
     }
    }
   },
   v = (e, t = -1, n, r = 0, a, o, l) => {
    let u = s(),
     d = u?.navigationId || 0,
     f = "navigate";
    return n ? f = n : i >= 0 ? f = "back-forward-cache" : u && (document.prerendering || c() > 0 ? f = "prerender" : document.wasDiscarded ? f = "restore" : u.type && (f = u.type.replace(/_/g, "-"))), {
     name: e,
     value: t,
     rating: "good",
     delta: 0,
     entries: [],
     id: `v6-${Date.now()}-${Math.floor(0x82f79cd8fff*Math.random())+1e12}`,
     navigationType: f,
     navigationId: r || d,
     navigationInteractionId: a,
     navigationURL: o || u?.name,
     navigationStartTime: l || 0
    }
   },
   g = new WeakMap;

  function m(e, t) {
   let n = g.get(t);
   return n || (n = new WeakMap, g.set(t, n)), n.get(e) || n.set(e, new t), n.get(e)
  }
  class y {
   t;
   i = 0;
   o = [];
   h(e) {
    if (e.hadRecentInput) return;
    let t = this.o[0],
     n = this.o.at(-1);
    this.i && t && n && e.startTime - n.startTime < 1e3 && e.startTime - t.startTime < 5e3 ? (this.i += e.value, this.o.push(e)) : (this.i = e.value, this.o = [e]), this.t?.(e)
   }
  }
  let b = (e, t, n = {}) => {
    try {
     let r = e.filter(e => PerformanceObserver.supportedEntryTypes.includes(e));
     if (r.length > 0) {
      let e = new PerformanceObserver(e => {
       queueMicrotask(() => {
        let n = e.getEntries();
        r.length > 1 && n.sort((e, t) => e.startTime + e.duration - (t.startTime + t.duration)), t(n)
       })
      });
      for (let t of r) e.observe({
       type: t,
       buffered: !0,
       ...n
      });
      return e
     }
    } catch {}
   },
   I = e => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && e && e.reportSoftNavs,
   T = (e, t) => {
    if (e.set(t.navigationId, t), e.size > 2) {
     let t = e.keys().next().value;
     void 0 !== t && e.delete(t)
    }
   },
   S = e => {
    let t = !1;
    return () => {
     t || (e(), t = !0)
    }
   };
  class w {
   l
  }
  let C = e => {
    document.prerendering ? addEventListener("prerenderingchange", e, !0) : e()
   },
   x = [1800, 3e3],
   E = (e, t = {}) => {
    let n = I(t);
    C(() => {
     let r = m(t, w),
      s = h(),
      u, d = v("FCP"),
      f = b(["paint"], e => {
       for (let t of e) "first-contentful-paint" === t.name && (f.disconnect(), t.startTime < s.firstHiddenTime && (d.value = Math.max(t.startTime - c(), 0), d.entries.push(t), d.navigationId = t.navigationId || d.navigationId, u(!0)))
      });
     f && (u = o(e, d, x, t.reportAllChanges), a(n => {
      u = o(e, d = v("FCP", -1, "back-forward-cache", d.navigationId, d.navigationInteractionId, d.navigationURL, i), x, t.reportAllChanges), l(() => {
       d.value = performance.now() - n.timeStamp, u(!0)
      })
     })), n && b(["soft-navigation"], n => {
      n.forEach(n => {
       r.l && n.navigationId && T(r.l, n), (u = o(e, d = v("FCP", Math.max((n.presentationTime || n.paintTime || 0) - n.startTime, 0), "soft-navigation", n.navigationId, n.interactionId, n.name, n.startTime), x, t.reportAllChanges))(!0)
      })
     }, t)
    })
   },
   P = [.1, .25],
   O = (e, t = {}) => {
    let n = h();
    E(S(() => {
     let r, s = v("CLS", 0),
      c = m(t, y),
      u = (n, i, a, l, u) => {
       s = v("CLS", 0, n, i, a, l, u), c.i = 0, r = o(e, s, P, t.reportAllChanges)
      },
      d = (e = !1) => {
       c.i > s.value && (s.value = c.i, s.entries = c.o), r(e)
      },
      f = e => {
       d(!0), u("soft-navigation", e.navigationId, e.interactionId, e.name, e.startTime)
      },
      p = e => {
       for (let t of e) "soft-navigation" !== t.entryType ? c.h(t) : f(t);
       d()
      },
      h = ["layout-shift"];
     I(t) && h.push("soft-navigation");
     let g = b(h, p);
     g && (r = o(e, s, P, t.reportAllChanges), n.onHidden(() => {
      p(g.takeRecords()), r(!0)
     }), a(() => {
      u("back-forward-cache", s.navigationId, s.navigationInteractionId, s.navigationURL, i), l(r)
     }), setTimeout(r))
    }))
   },
   _ = 0,
   j = 1 / 0,
   L = 0,
   k = e => {
    for (let t of e) t.interactionId && (j = Math.min(j, t.interactionId), _ = (L = Math.max(L, t.interactionId)) ? (L - j) / 7 + 1 : 0)
   },
   M = () => e ? _ : performance.interactionCount ?? 0;
  class A {
   u = 0;
   v = [];
   m = new Map;
   p;
   T;
   _() {
    return M() - this.u
   }
   M() {
    this.u = M(), this.v.length = 0, this.m.clear()
   }
   L(e) {
    let t = this._(),
     n = Math.min(this.v.length - 1, Math.floor(t / 50));
    return t && -1 === n && ("soft-navigation" === e || "back-forward-cache" === e) ? {
     P: 8,
     id: -1,
     entries: []
    } : this.v[n]
   }
   h(e) {
    if (this.p?.(e), !e.interactionId) return;
    let t = this.v.at(-1),
     n = this.m.get(e.interactionId);
    if (n || this.v.length < 10 || e.duration > t.P) {
     if (n ? e.duration > n.P ? (n.entries = [e], n.P = e.duration) : e.duration === n.P && e.startTime === n.entries[0].startTime && n.entries.push(e) : (n = {
       id: e.interactionId,
       entries: [e],
       P: e.duration
      }, this.m.set(n.id, n), this.v.push(n)), this.v.sort((e, t) => t.P - e.P), this.v.length > 10)
      for (let e of this.v.splice(10)) this.m.delete(e.id);
     this.T?.(n)
    }
   }
  }
  let B = e => {
    let t = 1e3 * ("requestIdleCallback" in globalThis),
     n = globalThis.requestIdleCallback || setTimeout,
     r = globalThis.cancelIdleCallback || clearTimeout;
    if ("hidden" === document.visibilityState) e();
    else {
     let i = S(e),
      a = -1,
      o = () => {
       r(a), i()
      };
     addEventListener("visibilitychange", o, {
      once: !0,
      capture: !0
     }), a = n(() => {
      removeEventListener("visibilitychange", o, {
       capture: !0
      }), i()
     }, {
      timeout: t
     })
    }
   },
   N = [200, 500],
   R = (t, n = {}) => {
    if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
    let r = h();
    C(() => {
     "interactionCount" in performance || e || (e = b(["event"], k, {
      durationThreshold: 0
     }));
     let l, s = v("INP"),
      c = m(n, A),
      u = (e, r, i, a, u) => {
       c.M(), l = o(t, s = v("INP", -1, e, r, i, a, u), N, n.reportAllChanges)
      },
      d = () => {
       let e = c.L(s.navigationType);
       e && e.P !== s.value && (s.value = e.P, s.entries = e.entries, l())
      },
      f = e => {
       d(), l(!0), u("soft-navigation", e.navigationId, e.interactionId, e.name, e.startTime)
      },
      p = (e, t = !1) => {
       B(() => {
        for (let t of e) "soft-navigation" !== t.entryType ? c.h(t) : f(t);
        d(), t && l(!0)
       })
      },
      h = ["event", "first-input"];
     I(n) && h.push("soft-navigation");
     let g = b(h, p, {
      ...n,
      durationThreshold: n.durationThreshold ?? 40
     });
     l = o(t, s, N, n.reportAllChanges), g && (r.onHidden(() => {
      p(g.takeRecords(), !0)
     }), a(() => {
      u("back-forward-cache", s.navigationId, s.navigationInteractionId, s.navigationURL, i)
     }))
    })
   };
  class F {
   p;
   l;
   h(e) {
    this.p?.(e)
   }
  }
  let q = [2500, 4e3],
   H = (e, t = {}) => {
    let n = !1,
     r = I(t);
    C(() => {
     let s, u = h(),
      d = v("LCP"),
      f = m(t, F),
      p = (r, i, a, l, c) => {
       s = o(e, d = v("LCP", -1, r, i, a, l, c), q, t.reportAllChanges), n = !1, "soft-navigation" === r && (u = h(!0))
      },
      g = e => {
       f.l && e.navigationId && T(f.l, e), n || s(!0), p("soft-navigation", e.navigationId, e.interactionId, e.name, e.startTime);
       let t = e.getLargestInteractionContentfulPaint?.();
       t && y([t])
      },
      y = e => {
       for (let n of (t.reportAllChanges || r || (e = e.slice(-1)), e)) {
        if (!n) continue;
        if ("soft-navigation" === n.entryType) {
         g(n);
         continue
        }
        let e = 0,
         t = [],
         r = n.startTime;
        if ("largest-contentful-paint" === n.entryType) e = Math.max(n.startTime - c(), 0), f.h(n), t = [n];
        else if ("interaction-contentful-paint" === n.entryType) {
         if (!d.navigationId || "interactionId" in n && n.interactionId != d.navigationInteractionId) continue;
         e = Math.max((r = n.largestContentfulPaint?.renderTime || 0) - n.startTime, 0), n.largestContentfulPaint && (f.h(n.largestContentfulPaint), t = [n.largestContentfulPaint])
        }
        r < u.firstHiddenTime && (d.value = e, d.entries = t, s())
       }
      },
      I = ["largest-contentful-paint"];
     r && I.push("interaction-contentful-paint", "soft-navigation");
     let S = b(I, y);
     if (S) {
      s = o(e, d, q, t.reportAllChanges);
      let c = ["keydown", "click", "visibilitychange"],
       u = e => {
        if (e.isTrusted && !n) {
         let e = d.id;
         B(() => {
          if (!n) {
           if (!r)
            for (let e of (S.disconnect(), c)) removeEventListener(e, u, {
             capture: !0
            });
           e === d.id && (n = !0, s(!0))
          }
         })
        }
       };
      for (let e of c) addEventListener(e, u, {
       capture: !0
      });
      a(r => {
       p("back-forward-cache", d.navigationId, d.navigationInteractionId, d.navigationURL, i), s = o(e, d, q, t.reportAllChanges), l(() => {
        d.value = performance.now() - r.timeStamp, n = !0, s(!0)
       })
      })
     }
    })
   },
   D = [800, 1800],
   U = e => {
    document.prerendering ? C(() => U(e)) : "complete" !== document.readyState ? addEventListener("load", () => U(e), !0) : setTimeout(e)
   },
   z = (e, t = {}) => {
    let n = I(t),
     r = v("TTFB"),
     l = o(e, r, D, t.reportAllChanges);
    U(() => {
     let u = s();
     if (u) {
      let s = u.responseStart;
      r.value = Math.max(s - c(), 0), r.entries = [u], l(!0), a(() => {
       (l = o(e, r = v("TTFB", 0, "back-forward-cache", r.navigationId, r.navigationInteractionId, r.navigationURL, i), D, t.reportAllChanges))(!0)
      }), n && b(["soft-navigation"], n => {
       n.forEach(n => {
        n.navigationId && ((r = v("TTFB", 0, "soft-navigation", n.navigationId, n.interactionId, n.name, n.startTime)).entries = [n], (l = o(e, r, D, t.reportAllChanges))(!0))
       })
      }, t)
     }
    })
   };
  t.exports = r
 }()
}, 854285, (e, t, n) => {
 t.exports = e.r(604593)
}, 354428, (e, t, n) => {
 t.exports = e.r(490521)
}]);