(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 709485, e => {
 "use strict";
 var t = e.i(153747),
  n = e.i(888009);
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
}, 143792, (e, t, n) => {
 "use strict";
 Object.defineProperty(n, "__esModule", {
  value: !0
 });
 var r = {
  cancelIdleCallback: function() {
   return s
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
  s = "u" > typeof self && self.cancelIdleCallback && self.cancelIdleCallback.bind(window) || function(e) {
   return clearTimeout(e)
  };
 ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
  value: !0
 }), Object.assign(n.default, n), t.exports = n.default)
}, 525530, (e, t, n) => {
 "use strict";
 Object.defineProperty(n, "__esModule", {
  value: !0
 });
 var r = {
  default: function() {
   return _
  },
  handleClientScriptLoad: function() {
   return v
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
  s = e.r(288802),
  o = e.r(888009),
  l = a._(e.r(971179)),
  c = s._(e.r(146524)),
  u = e.r(531631),
  d = e.r(675770),
  f = e.r(143792),
  p = e.r(959761),
  h = new Map,
  g = new Set,
  m = e => {
   let {
    src: t,
    id: n,
    onLoad: r = () => {},
    onReady: i = null,
    dangerouslySetInnerHTML: a,
    children: s = "",
    strategy: o = "afterInteractive",
    onError: c,
    stylesheets: u
   } = e, f = n || t;
   if (f && g.has(f)) return;
   if (h.has(t)) {
    g.add(f), h.get(t).then(r, c);
    return
   }
   let p = () => {
     i && i(), g.add(f)
    },
    m = document.createElement("script"),
    v = new Promise((e, t) => {
     m.addEventListener("load", function(t) {
      e(), r && r.call(this, t), p()
     }), m.addEventListener("error", function(e) {
      t(e)
     })
    }).catch(function(e) {
     c && c(e)
    });
   a ? (m.innerHTML = a.__html || "", p()) : s ? (m.textContent = "string" == typeof s ? s : Array.isArray(s) ? s.join("") : "", p()) : t && (m.src = t, h.set(t, v)), (0, d.setAttributesFromProps)(m, e), "worker" === o && m.setAttribute("type", "text/partytown"), m.setAttribute("data-nscript", o), u && (e => {
    if (l.default.preinit) return e.forEach(e => {
     l.default.preinit(e, {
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
   })(u), document.body.appendChild(m)
  };

 function v(e) {
  let {
   strategy: t = "afterInteractive"
  } = e;
  "lazyOnload" === t ? window.addEventListener("load", () => {
   (0, f.requestIdleCallback)(() => m(e))
  }) : m(e)
 }

 function y(e) {
  e.forEach(v), [...document.querySelectorAll('[data-nscript="beforeInteractive"]'), ...document.querySelectorAll('[data-nscript="beforePageRender"]')].forEach(e => {
   let t = e.id || e.getAttribute("src");
   g.add(t)
  })
 }

 function x(e) {
  let {
   id: t,
   src: n = "",
   onLoad: r = () => {},
   onReady: i = null,
   strategy: a = "afterInteractive",
   onError: s,
   stylesheets: d,
   ...h
  } = e, {
   updateScripts: v,
   scripts: y,
   getIsSsr: x,
   appDir: _,
   nonce: w
  } = (0, c.useContext)(u.HeadManagerContext);
  w = h.nonce || w;
  let b = (0, c.useRef)(!1);
  (0, c.useEffect)(() => {
   let e = t || n;
   b.current || (i && e && g.has(e) && i(), b.current = !0)
  }, [i, t, n]);
  let j = (0, c.useRef)(!1);
  if ((0, c.useEffect)(() => {
    if (!j.current) {
     if ("afterInteractive" === a) m(e);
     else "lazyOnload" === a && ("complete" === document.readyState ? (0, f.requestIdleCallback)(() => m(e)) : window.addEventListener("load", () => {
      (0, f.requestIdleCallback)(() => m(e))
     }));
     j.current = !0
    }
   }, [e, a]), ("beforeInteractive" === a || "worker" === a) && (v ? (y[a] = (y[a] || []).concat([{
    id: t,
    src: n,
    onLoad: r,
    onReady: i,
    onError: s,
    ...h,
    nonce: w
   }]), v(y)) : x && x() ? g.add(t || n) : x && !x() && m({
    ...e,
    nonce: w
   })), _) {
   if (d && d.forEach(e => {
     l.default.preinit(e, {
      as: "style"
     })
    }), "beforeInteractive" === a)
    if (!n) return h.dangerouslySetInnerHTML && (h.children = h.dangerouslySetInnerHTML.__html, delete h.dangerouslySetInnerHTML), (0, o.jsx)("script", {
     nonce: w,
     dangerouslySetInnerHTML: {
      __html: `(self.__next_s=self.__next_s||[]).push(${(0,p.htmlEscapeJsonString)(JSON.stringify([0,{...h,id:t}]))})`
     }
    });
    else return l.default.preload(n, h.integrity ? {
     as: "script",
     integrity: h.integrity,
     nonce: w,
     crossOrigin: h.crossOrigin
    } : {
     as: "script",
     nonce: w,
     crossOrigin: h.crossOrigin
    }), (0, o.jsx)("script", {
     nonce: w,
     dangerouslySetInnerHTML: {
      __html: `(self.__next_s=self.__next_s||[]).push(${(0,p.htmlEscapeJsonString)(JSON.stringify([n,{...h,id:t}]))})`
     }
    });
   "afterInteractive" === a && n && l.default.preload(n, h.integrity ? {
    as: "script",
    integrity: h.integrity,
    nonce: w,
    crossOrigin: h.crossOrigin
   } : {
    as: "script",
    nonce: w,
    crossOrigin: h.crossOrigin
   })
  }
  return null
 }
 Object.defineProperty(x, "__nextScript", {
  value: !0
 });
 let _ = x;
 ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
  value: !0
 }), Object.assign(n.default, n), t.exports = n.default)
}, 536050, (e, t, n) => {
 "use strict";
 Object.defineProperty(n, "__esModule", {
  value: !0
 }), Object.defineProperty(n, "useReportWebVitals", {
  enumerable: !0,
  get: function() {
   return a
  }
 });
 let r = e.r(146524),
  i = e.r(524699);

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
}, 524699, (e, t, n) => {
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
  }, void 0 !== n && (n.ab = "/ROOT/node_modules/.bun/next@16.4.6+4cfa5cc688f45f4b/node_modules/next/dist/compiled/web-vitals/");
  var r = {};
  n.r(r), n.d(r, {
   CLSThresholds: function() {
    return S
   },
   FCPThresholds: function() {
    return E
   },
   INPThresholds: function() {
    return M
   },
   LCPThresholds: function() {
    return U
   },
   TTFBThresholds: function() {
    return D
   },
   onCLS: function() {
    return P
   },
   onFCP: function() {
    return I
   },
   onINP: function() {
    return F
   },
   onLCP: function() {
    return $
   },
   onTTFB: function() {
    return q
   }
  });
  let i = -1,
   a = e => {
    addEventListener("pageshow", t => {
     t.persisted && (i = t.timeStamp, e(t))
    }, !0)
   },
   s = (e, t, n, r) => {
    let i, a;
    return s => {
     let o;
     t.value >= 0 && (s || r) && ((a = t.value - (i ?? 0)) || void 0 === i) && (i = t.value, t.delta = a, o = t.value, t.rating = o > n[1] ? "poor" : o > n[0] ? "needs-improvement" : "good", e(t))
    }
   },
   o = e => {
    requestAnimationFrame(() => requestAnimationFrame(() => e()))
   },
   l = () => {
    let e = performance.getEntriesByType("navigation")[0];
    if (e && e.responseStart > 0 && e.responseStart < performance.now()) return e
   },
   c = () => l()?.activationStart ?? 0,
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
   g = (e, t = -1, n, r = 0, a, s, o) => {
    let u = l(),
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
     navigationURL: s || u?.name,
     navigationStartTime: o || 0
    }
   },
   m = new WeakMap;

  function v(e, t) {
   let n = m.get(t);
   return n || (n = new WeakMap, m.set(t, n)), n.get(e) || n.set(e, new t), n.get(e)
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
  let x = (e, t, n = {}) => {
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
   _ = e => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && e && e.reportSoftNavs,
   w = (e, t) => {
    if (e.set(t.navigationId, t), e.size > 2) {
     let t = e.keys().next().value;
     void 0 !== t && e.delete(t)
    }
   },
   b = e => {
    let t = !1;
    return () => {
     t || (e(), t = !0)
    }
   };
  class j {
   l
  }
  let T = e => {
    document.prerendering ? addEventListener("prerenderingchange", e, !0) : e()
   },
   E = [1800, 3e3],
   I = (e, t = {}) => {
    let n = _(t);
    T(() => {
     let r = v(t, j),
      l = h(),
      u, d = g("FCP"),
      f = x(["paint"], e => {
       for (let t of e) "first-contentful-paint" === t.name && (f.disconnect(), t.startTime < l.firstHiddenTime && (d.value = Math.max(t.startTime - c(), 0), d.entries.push(t), d.navigationId = t.navigationId || d.navigationId, u(!0)))
      });
     f && (u = s(e, d, E, t.reportAllChanges), a(n => {
      u = s(e, d = g("FCP", -1, "back-forward-cache", d.navigationId, d.navigationInteractionId, d.navigationURL, i), E, t.reportAllChanges), o(() => {
       d.value = performance.now() - n.timeStamp, u(!0)
      })
     })), n && x(["soft-navigation"], n => {
      n.forEach(n => {
       r.l && n.navigationId && w(r.l, n), (u = s(e, d = g("FCP", Math.max((n.presentationTime || n.paintTime || 0) - n.startTime, 0), "soft-navigation", n.navigationId, n.interactionId, n.name, n.startTime), E, t.reportAllChanges))(!0)
      })
     }, t)
    })
   },
   S = [.1, .25],
   P = (e, t = {}) => {
    let n = h();
    I(b(() => {
     let r, l = g("CLS", 0),
      c = v(t, y),
      u = (n, i, a, o, u) => {
       l = g("CLS", 0, n, i, a, o, u), c.i = 0, r = s(e, l, S, t.reportAllChanges)
      },
      d = (e = !1) => {
       c.i > l.value && (l.value = c.i, l.entries = c.o), r(e)
      },
      f = e => {
       d(!0), u("soft-navigation", e.navigationId, e.interactionId, e.name, e.startTime)
      },
      p = e => {
       for (let t of e) "soft-navigation" !== t.entryType ? c.h(t) : f(t);
       d()
      },
      h = ["layout-shift"];
     _(t) && h.push("soft-navigation");
     let m = x(h, p);
     m && (r = s(e, l, S, t.reportAllChanges), n.onHidden(() => {
      p(m.takeRecords()), r(!0)
     }), a(() => {
      u("back-forward-cache", l.navigationId, l.navigationInteractionId, l.navigationURL, i), o(r)
     }), setTimeout(r))
    }))
   },
   L = 0,
   C = 1 / 0,
   N = 0,
   O = e => {
    for (let t of e) t.interactionId && (C = Math.min(C, t.interactionId), L = (N = Math.max(N, t.interactionId)) ? (N - C) / 7 + 1 : 0)
   },
   R = () => e ? L : performance.interactionCount ?? 0;
  class k {
   u = 0;
   v = [];
   m = new Map;
   p;
   T;
   _() {
    return R() - this.u
   }
   M() {
    this.u = R(), this.v.length = 0, this.m.clear()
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
  let A = e => {
    let t = 1e3 * ("requestIdleCallback" in globalThis),
     n = globalThis.requestIdleCallback || setTimeout,
     r = globalThis.cancelIdleCallback || clearTimeout;
    if ("hidden" === document.visibilityState) e();
    else {
     let i = b(e),
      a = -1,
      s = () => {
       r(a), i()
      };
     addEventListener("visibilitychange", s, {
      once: !0,
      capture: !0
     }), a = n(() => {
      removeEventListener("visibilitychange", s, {
       capture: !0
      }), i()
     }, {
      timeout: t
     })
    }
   },
   M = [200, 500],
   F = (t, n = {}) => {
    if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
    let r = h();
    T(() => {
     "interactionCount" in performance || e || (e = x(["event"], O, {
      durationThreshold: 0
     }));
     let o, l = g("INP"),
      c = v(n, k),
      u = (e, r, i, a, u) => {
       c.M(), o = s(t, l = g("INP", -1, e, r, i, a, u), M, n.reportAllChanges)
      },
      d = () => {
       let e = c.L(l.navigationType);
       e && e.P !== l.value && (l.value = e.P, l.entries = e.entries, o())
      },
      f = e => {
       d(), o(!0), u("soft-navigation", e.navigationId, e.interactionId, e.name, e.startTime)
      },
      p = (e, t = !1) => {
       A(() => {
        for (let t of e) "soft-navigation" !== t.entryType ? c.h(t) : f(t);
        d(), t && o(!0)
       })
      },
      h = ["event", "first-input"];
     _(n) && h.push("soft-navigation");
     let m = x(h, p, {
      ...n,
      durationThreshold: n.durationThreshold ?? 40
     });
     o = s(t, l, M, n.reportAllChanges), m && (r.onHidden(() => {
      p(m.takeRecords(), !0)
     }), a(() => {
      u("back-forward-cache", l.navigationId, l.navigationInteractionId, l.navigationURL, i)
     }))
    })
   };
  class H {
   p;
   l;
   h(e) {
    this.p?.(e)
   }
  }
  let U = [2500, 4e3],
   $ = (e, t = {}) => {
    let n = !1,
     r = _(t);
    T(() => {
     let l, u = h(),
      d = g("LCP"),
      f = v(t, H),
      p = (r, i, a, o, c) => {
       l = s(e, d = g("LCP", -1, r, i, a, o, c), U, t.reportAllChanges), n = !1, "soft-navigation" === r && (u = h(!0))
      },
      m = e => {
       f.l && e.navigationId && w(f.l, e), n || l(!0), p("soft-navigation", e.navigationId, e.interactionId, e.name, e.startTime);
       let t = e.getLargestInteractionContentfulPaint?.();
       t && y([t])
      },
      y = e => {
       for (let n of (t.reportAllChanges || r || (e = e.slice(-1)), e)) {
        if (!n) continue;
        if ("soft-navigation" === n.entryType) {
         m(n);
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
        r < u.firstHiddenTime && (d.value = e, d.entries = t, l())
       }
      },
      _ = ["largest-contentful-paint"];
     r && _.push("interaction-contentful-paint", "soft-navigation");
     let b = x(_, y);
     if (b) {
      l = s(e, d, U, t.reportAllChanges);
      let c = ["keydown", "click", "visibilitychange"],
       u = e => {
        if (e.isTrusted && !n) {
         let e = d.id;
         A(() => {
          if (!n) {
           if (!r)
            for (let e of (b.disconnect(), c)) removeEventListener(e, u, {
             capture: !0
            });
           e === d.id && (n = !0, l(!0))
          }
         })
        }
       };
      for (let e of c) addEventListener(e, u, {
       capture: !0
      });
      a(r => {
       p("back-forward-cache", d.navigationId, d.navigationInteractionId, d.navigationURL, i), l = s(e, d, U, t.reportAllChanges), o(() => {
        d.value = performance.now() - r.timeStamp, n = !0, l(!0)
       })
      })
     }
    })
   },
   D = [800, 1800],
   z = e => {
    document.prerendering ? T(() => z(e)) : "complete" !== document.readyState ? addEventListener("load", () => z(e), !0) : setTimeout(e)
   },
   q = (e, t = {}) => {
    let n = _(t),
     r = g("TTFB"),
     o = s(e, r, D, t.reportAllChanges);
    z(() => {
     let u = l();
     if (u) {
      let l = u.responseStart;
      r.value = Math.max(l - c(), 0), r.entries = [u], o(!0), a(() => {
       (o = s(e, r = g("TTFB", 0, "back-forward-cache", r.navigationId, r.navigationInteractionId, r.navigationURL, i), D, t.reportAllChanges))(!0)
      }), n && x(["soft-navigation"], n => {
       n.forEach(n => {
        n.navigationId && ((r = g("TTFB", 0, "soft-navigation", n.navigationId, n.interactionId, n.name, n.startTime)).entries = [n], (o = s(e, r, D, t.reportAllChanges))(!0))
       })
      }, t)
     }
    })
   };
  t.exports = r
 }()
}, 959761, (e, t, n) => {
 "use strict";
 Object.defineProperty(n, "__esModule", {
  value: !0
 });
 var r = {
  ESCAPE_REGEX: function() {
   return s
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
  s = /[&><\u2028\u2029]/g,
  o = {
   "&": "&amp;",
   '"': "&quot;",
   "'": "&#39;",
   "<": "&lt;",
   ">": "&gt;"
  },
  l = /[&"'<>]/g;

 function c(e) {
  return e.replace(s, e => a[e])
 }

 function u(e) {
  return e.replace(l, e => o[e])
 }
}, 26289, (e, t, n) => {
 t.exports = e.r(525530)
}, 223758, (e, t, n) => {
 t.exports = e.r(536050)
}, 966093, e => {
 "use strict";
 var t = e.i(888009),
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
}, 678141, e => {
 "use strict";
 var t = e.i(888009),
  n = e.i(638513),
  r = e.i(470733);
 let i = (0, e.i(146524).forwardRef)((e, i) => {
  let {
   value: a,
   onChange: s,
   className: o,
   containerProps: l = {},
   onKeyDown: c,
   ...u
  } = e, {
   className: d,
   ...f
  } = l;
  return (0, t.jsx)("div", {
   className: (0, r.U)("grid relative before:block before:content-[attr(data-value)] before:whitespace-pre-wrap before:invisible before:col-start-1 before:col-end-2 before:row-start-1 before:row-end-2", d),
   ...f,
   "data-value": `${a}&#10;`,
   children: (0, t.jsx)("textarea", {
    ref: i,
    className: (0, r.U)("row-start-1 row-end-2 col-start-1 col-end-2 resize-none overflow-hidden py-0 rounded", "bg-default border border-transparent text-default transition-colors", "hover:bg-default-hover", "focus:bg-default focus:border-subtle focus:outline-none", "[readonly]:cursor-default [readonly]:focus:outline-none", o),
    value: a,
    onChange: e => s(e, e.target.value),
    onKeyDown: (0, n.E)(c),
    ...u
   })
  })
 });
 e.s(["f", 0, i])
}, 339068, e => {
 "use strict";
 var t = e.i(911782);
 e.s(["f", () => t.f])
}, 637438, e => {
 "use strict";
 var t = e.i(730688);
 e.s(["f", () => t.f])
}, 555886, e => {
 "use strict";
 var t = e.i(846520);
 e.s(["f", () => t.f])
}, 734060, e => {
 "use strict";
 var t = e.i(834488);
 e.s(["f", () => t.f])
}, 41787, e => {
 "use strict";
 var t = e.i(651218);
 e.s(["f", () => t.f])
}, 562273, e => {
 "use strict";
 var t = e.i(619497);
 e.s(["f", () => t.f])
}, 206965, e => {
 "use strict";
 var t = e.i(888009),
  n = e.i(472293),
  r = e.i(437086),
  i = e.i(146524),
  a = e.i(111241),
  s = e.i(562208),
  o = e.i(970956);
 let l = [...s.R, ...s.D, s.H.TWO_FACTOR, s.H.TWO_FACTOR_SETUP],
  c = [s.H.EMAIL_VERIFY, s.H.CONFIRM_EMAIL, s.H.WELCOME];
 e.s(["AuthStatusInitializer", 0, function({
  children: e
 }) {
  let u = (0, r.usePathname)(),
   [d, f] = (0, i.useState)(!1),
   p = (0, i.useRef)(!1),
   h = u.split("/").filter(Boolean)[0],
   g = l.includes(h);
  return ((0, i.useEffect)(() => {
   if (g || p.current) return;
   let e = !1;
   return (async () => {
    try {
     let t = await (0, n.gg)();
     if (e) return;
     let r = t.data,
      i = t.error;
     if (i?.code === a._) {
      let e = (0, o.j)().redirectUrl ?? s.H.HOME;
      ! function({
       redirectUrl: e,
       twoFactorType: t
      }) {
       let n = (0, o.j)().redirectQueryParams ?? {},
        r = t ? s.H.TWO_FACTOR : s.H.TWO_FACTOR_SETUP,
        i = new URL(`/${r}`, window.location.origin);
       for (let [e, t] of new URLSearchParams(window.location.search)) i.searchParams.set(e, t);
       for (let [e, t] of Object.entries(n)) i.searchParams.set(e, t);
       t && i.searchParams.set("twofa", t), i.searchParams.set("r", e), window.location.assign(i.pathname + i.search)
      }({
       redirectUrl: e,
       twoFactorType: i.two_factor_type ?? null
      });
      return
     }
     if (r?.email_verification_required && !r.user.email_verified && !c.includes(h)) return void window.location.assign(`/${s.H.EMAIL_VERIFY}`);
     p.current = !0, f(!0)
    } catch (t) {
     e || (p.current = !0, f(!0))
    }
   })(), () => {
    e = !0
   }
  }, [g, h]), g || d) ? (0, t.jsx)(t.Fragment, {
   children: e
  }) : null
 }])
}, 443578, e => {
 "use strict";
 var t = e.i(888009),
  n = e.i(105346);
 e.i(590643);
 var r = e.i(35021);
 e.i(794679);
 var i = e.i(614993),
  a = e.i(408491),
  s = e.i(170108),
  o = e.i(771616),
  l = e.i(551862),
  c = e.i(5261),
  u = e.i(566453),
  d = e.i(376217),
  f = e.i(824504),
  p = e.i(146524),
  h = e.i(337602),
  g = e.i(469171),
  m = e.i(247622);
 e.i(3069);
 var v = e.i(959832),
  y = e.i(941796),
  x = e.i(19800),
  _ = e.i(437086),
  w = e.i(592116);
 e.i(167058);
 var b = e.i(612452),
  j = e.i(953470);
 let T = ["/u/", "/group/", "/folder/", "/otter-chat"],
  E = new Set(["Otter Voice Meeting Notes", "Otter Voice Meeting Notes - Otter.ai", "Otter.ai"]),
  I = ["/manage-team", "/manage-vocabulary", "/setting", "/settings", "/zoom-connection-settings"];

 function S() {
  let e = (0, _.usePathname)() ?? "",
   t = (0, _.useSearchParams)().toString(),
   n = (0, p.useRef)(""),
   r = (0, p.useRef)(!1),
   i = (0, p.useRef)(null),
   a = function() {
    let [e, t] = (0, p.useState)("");
    return (0, p.useEffect)(() => {
     let e = () => t(document.title);
     e();
     let n = new MutationObserver(e);
     return n.observe(document.head, {
      characterData: !0,
      childList: !0,
      subtree: !0
     }), () => n.disconnect()
    }, []), e
   }(),
   {
    recordingSpeech: s
   } = (0, b.useActiveRecordingSpeech)(["title"]),
   o = (0, w.r)("home"),
   l = (0, w.r)("left-nav.common"),
   c = (0, w.r)("left-nav-bar"),
   u = (0, w.r)("clean-left-nav.header"),
   d = (0, w.r)("otter-chat"),
   f = function(e, t, n = "") {
    if (T.some(t => e.startsWith(t))) return null;
    let r = {
     "/home": {
      title: t.home,
      contentType: "home"
     },
     "/my-notes": {
      title: t.myNotes,
      contentType: "home"
     },
     "/all-notes": {
      title: t.allNotes,
      contentType: "home"
     },
     "/shared-notes": {
      title: t.sharedNotes,
      contentType: "home"
     },
     "/deleted-notes": {
      title: t.deletedNotes,
      contentType: "home"
     },
     "/group": {
      title: t.channels,
      contentType: "channel"
     },
     "/suggested-channels": {
      title: t.channels,
      contentType: "channel"
     },
     "/folder": {
      title: t.folders,
      contentType: "folder"
     },
     "/explore": {
      title: t.explore,
      contentType: "explore"
     },
     "/tasks": {
      title: t.tasks,
      contentType: "tasks"
     },
     "/automations": {
      title: t.automations,
      contentType: "automations"
     },
     "/dictation": {
      title: t.dictation,
      contentType: "dictation"
     },
     "/artifacts": {
      title: t.artifacts,
      contentType: "artifacts"
     },
     "/pages": {
      title: t.pages,
      contentType: "pages"
     }
    } [e];
    if (r) return r;
    if (e.startsWith("/automations/")) return {
     title: t.automations,
     contentType: "automations"
    };
    if (e.startsWith("/artifacts/")) return {
     title: t.artifacts,
     contentType: "artifacts"
    };
    if ("/recording" === e || "/newrecording" === e) {
     var i;
     let e, r;
     return {
      title: (i = t.recording, r = (e = n.trim()).replace(/ \| Otter\.ai$/, ""), E.has(e) || E.has(r) ? i : r || i),
      contentType: "recording"
     }
    }
    return I.some(t => e === t || e.startsWith(`${t}/`)) ? {
     title: n.replace(/ \| Otter\.ai$/, ""),
     contentType: "settings"
    } : null
   }(e, {
    home: o("tab_title"),
    myNotes: u("myConversations"),
    allNotes: u("allConversations"),
    sharedNotes: u("sharedWithMe"),
    deletedNotes: u("deletedConversations"),
    channels: c("channels"),
    folders: c("folders"),
    explore: l("explore"),
    tasks: l("tasks"),
    automations: l("automations"),
    dictation: l("dictation"),
    artifacts: l("artifacts"),
    pages: l("pages"),
    recording: d("note")
   }, a),
   h = "/recording" === e ? s?.title || f?.title || "" : f?.title ?? "";
  return (0, x.f)(h, f ?? void 0), (0, p.useEffect)(() => {
   let e = () => {
    (0, j.L)(e => {
     let t = new URLSearchParams(e.location.search).toString();
     i.current = t ? `${e.location.pathname}?${t}` : e.location.pathname
    })
   };
   return (0, j.L)(t => t.addEventListener("popstate", e)), () => (0, j.L)(t => t.removeEventListener("popstate", e))
  }, []), (0, p.useEffect)(() => {
   let a = function(e, t, n, r) {
    if (!e) return null;
    let i = t ? `${e}?${t}` : e;
    return i === r ? {
     route: i,
     shouldRedirect: !1
    } : i === n ? null : {
     route: i,
     shouldRedirect: !0
    }
   }(e, t, n.current, i.current);
   if (!a) {
    i.current = null;
    return
   }
   let {
    route: s,
    shouldRedirect: o
   } = a;
   if (!r.current) {
    r.current = !0, n.current = s;
    return
   }
   if (i.current = null, n.current = s, !o) return;
   let l = (0, j.h)(e => new URL(s, e.location.origin).toString(), s),
    c = (0, y.Y)("redirectToExistingTab", {
     url: l
    });
   c?.catch(() => void 0)
  }, [e, t]), null
 }
 var P = e.i(348855),
  L = e.i(965296),
  C = e.i(504752),
  N = e.i(282559),
  O = e.i(262849);
 let R = new WeakSet;

 function k() {
  return (0, N.f)(), null
 }

 function A() {
  let e = (0, d.d)(),
   n = (0, C.G)(),
   r = (0, C.Y)();
  return ((0, p.useEffect)(() => {
   !n || R.has(e) || (R.add(e), M(e, {
    topicsEnabled: r
   }))
  }, [n, e, r]), n) ? (0, t.jsx)(k, {}) : null
 }
 async function M(e, {
  topicsEnabled: t
 }) {
  if (t) try {
   await e.fetchQuery({
    queryFn: O.fB,
    queryKey: O.Pj,
    staleTime: L.I
   })
  } catch {
   e.removeQueries({
    exact: !0,
    queryKey: O.Pj
   })
  }
  try {
   await e.fetchQuery({
    queryFn: O.pj,
    queryKey: O.EG,
    staleTime: L.I
   })
  } catch {
   e.removeQueries({
    exact: !0,
    queryKey: O.EG
   })
  }
 }
 var F = e.i(75190);

 function H() {
  let e = (0, h.useConfig)("DEBUG_COPY_TO_CLIPBOARD");
  return (0, p.useEffect)(() => {
   (0, F.N)(!!e)
  }, [e]), null
 }
 var U = e.i(316057),
  $ = e.i(762787),
  D = e.i(706816),
  z = e.i(304123);
 let q = "--toast-inset-top";

 function B() {
  let {
   isDesktop: e,
   isDesktopContentActive: n
  } = (0, D.z)(), r = (0, z.I)(e), i = 0;
  return e && r ? i = $.N : e && n && (i = $.O), (0, p.useEffect)(() => (document.documentElement.style.setProperty(q, `${i}px`), () => {
   document.documentElement.style.removeProperty(q)
  }), [i]), (0, t.jsx)(U.V, {
   viewportStyle: i > 0 ? {
    top: i
   } : void 0
  })
 }
 var K = e.i(330436),
  W = e.i(894930);
 let X = (0, p.lazy)(() => e.A(339319).then(({
   JotaiDevTools: e
  }) => ({
   default: e
  }))),
  G = (0, p.lazy)(() => e.A(911615).then(({
   TanstackQueryDevTools: e
  }) => ({
   default: e
  })));

 function V() {
  let e = (0, W.h)((0, h.useConfig)("DEBUG_JOTAI")),
   n = (0, W.h)((0, h.useConfig)("DEBUG_TANSTACK_QUERY"));
  return K.f ? (0, t.jsxs)(t.Fragment, {
   children: [e && (0, t.jsx)(X, {}), n && (0, t.jsx)(G, {})]
  }) : null
 }
 var Y = e.i(491969);

 function J() {
  let e, n;
  return e = (0, _.useRouter)(), n = (0, _.useSearchParams)(), (0, p.useEffect)(() => {
   let r = n.get("toast");
   if (!r) return;
   try {
    let e = decodeURIComponent(r),
     {
      variant: n,
      description: i,
      duration: a
     } = JSON.parse(e);
    "error" === n && (0, U.a)((0, t.jsx)(Y.F, {
     description: i,
     duration: a
    }))
   } catch (e) {
    console.error(e)
   }
   let i = new URL(window.location.href);
   i.searchParams.delete("toast"), e.replace(i.pathname + i.search)
  }, [n, e]), null
 }
 var Q = e.i(450232),
  Z = e.i(899824),
  ee = e.i(837520),
  et = e.i(527992),
  en = e.i(832531),
  er = e.i(841131),
  ei = e.i(565729),
  ea = e.i(534992),
  es = e.i(337989);

 function eo() {
  let {
   data: e
  } = (0, en.f)((0, er.f)()), t = e?.["logged-in"], {
   data: n
  } = (0, en.f)((0, ea.G)({
   enabled: !0 === t
  })), {
   data: r
  } = (0, en.f)((0, ei.f)({
   enabled: !0 === t
  })), {
   data: i
  } = (0, en.f)((0, es.f)({
   enabled: !0 === t
  }));
  return (0, p.useEffect)(() => {
   n?.userid ? (0, Z.v)({
    id: n.userid,
    email: n.email,
    isStaff: n.user.is_staff,
    department: n.user.department,
    role: n.user.role,
    hasAutoJoin: n.user.agenda_settings?.auto_start_on
   }) : (0, Z.v)(null)
  }, [n?.userid, n?.email, n?.user.is_staff, n?.user.department, n?.user.role, n?.user.agenda_settings?.auto_start_on]), (0, p.useEffect)(() => {
   if (!r) return;
   let e = null !== r.coupon_trial_end_at || null !== r.trial_end_at;
   ! function(e) {
    let {
     planType: t,
     isInTrial: n,
     paymentPlatform: r,
     planId: i,
     planCycle: a
    } = e;
    (0, Z.C)({
     ...null != t && {
      subscription_plan: t,
      plan_type: t
     },
     ...null != n && {
      subscription_user_trial: n
     },
     ...null != r && {
      payment_platform: r
     },
     ...null != i && {
      plan_id: String(i)
     },
     ...null != a && {
      billing_cycle: a ?? ""
     }
    })
   }({
    planType: r.plan_type,
    isInTrial: e,
    planCycle: r.plan?.cycle,
    planId: r.plan?.id,
    paymentPlatform: r.payment_platform
   })
  }, [n?.userid, r?.coupon_trial_end_at, r?.trial_end_at, r?.plan_type, r?.plan?.cycle, r?.plan?.id, r?.payment_platform]), (0, p.useEffect)(() => {
   i?.workspace && function(e) {
    let {
     isSalesAssist: t,
     isEdu: n,
     numSeats: r,
     numSeatsInvoiced: i
    } = e;
    (0, Z.C)({
     ...null != t && {
      workspace_sales_assist: t
     },
     ...null != n && {
      workspace_edu: n
     },
     ...null != r && {
      workspace_seats: r
     },
     ...null != i && {
      workspace_seats_invoiced: i
     }
    })
   }({
    isSalesAssist: i.workspace.settings?.sales_assisted,
    isEdu: "edu" === i.workspace.type,
    numSeats: i.workspace.seats,
    numSeatsInvoiced: i.workspace.seats_invoiced
   })
  }, [n?.userid, i?.workspace?.settings?.sales_assisted, i?.workspace?.type, i?.workspace?.seats, i?.workspace?.seats_invoiced]), (0, p.useEffect)(() => {
   null != t && ((0, et.S)({
    isLoggedIn: t
   }), (0, ee.f)(), window.dataLayer && window.dataLayer.push({
    isLoggedIn: t,
    event: "auth_status_changed"
   }))
  }, [t]), null
 }
 var el = e.i(177324),
  ec = e.i(931393),
  eu = e.i(215435),
  ed = e.i(320253);

 function ef() {
  let e = (0, _.usePathname)(),
   t = (0, p.useRef)(null);
  (0, p.useEffect)(() => {
   let n;
   e !== t.current && (n = {
    ...(0, ed.H)(),
    origin: window.location.origin,
    search: window.location.search,
    path: window.location.pathname,
    page_location: window.location.href,
    page_path: window.location.pathname,
    page_url: `${window.location.origin}${window.location.pathname}`,
    referrer: window.document.referrer,
    page_domain: window.location.hostname,
    referring_domain: window.document.referrer ? new URL(window.document.referrer).hostname : "",
    page_title: window.document.title
   }, (0, Z.z)((0, eu.TR)(n))), t.current = e
  }, [e]);
  let n = (0, p.useRef)(!1);
  return (0, p.useEffect)(() => {
   n.current || (! function() {
    let {
     number: e,
     commitHead: t
    } = et.$?.version ?? {}, n = `${e||"unknown"} - ${t||"unknown"}`;
    (0, Z.z)((0, eu.Jb)({
     ...!!n && {
      AppVersion: n
     }
    }))
   }(), n.current = !0)
  }, []), null
 }
 var ep = e.i(228127);

 function eh() {
  let e = (0, d.d)(),
   t = (0, f.y)(ep.Y),
   n = (0, p.useRef)(t);
  return n.current = t, (0, p.useEffect)(() => {
   function t() {
    let t = n.current;
    e.resetQueries({
     predicate: e => "speech" === e.queryKey[0] && e.queryKey[1] !== t
    }), e.resetQueries({
     predicate: e => "shared_speech" === e.queryKey[0] && e.queryKey[1] !== t
    })
   }
   return (0, j.L)(e => e.addEventListener("popstate", t)), () => (0, j.L)(e => e.removeEventListener("popstate", t))
  }, [e]), null
 }
 var eg = e.i(711286),
  em = e.i(165123),
  ev = e.i(36240),
  ey = e.i(820585),
  ex = e.i(650227),
  e_ = e.i(561773),
  ew = e.i(269079),
  eb = e.i(562208),
  ej = e.i(670477),
  eT = e.i(484884);
 e.i(715490);
 var eE = e.i(294748),
  eI = e.i(32247),
  eS = e.i(433758);

 function eP({
  children: e,
  initialTabsChromeEnabled: n = !1
 }) {
  let r, i, a, s, o = (0, h.useConfig)("APP_VERSION") ?? "unknown",
   l = (0, h.useConfig)("MAC_DESKTOP_DOWNLOAD_URL"),
   c = (0, h.useConfig)("SESSION_SERVER_WS_URL"),
   u = (0, h.useConfig)("DICTATION_WS_URL"),
   d = (0, h.useConfig)("WS_URL"),
   g = (0, p.useMemo)(() => ({
    macDesktopDownloadUrl: l,
    sessionServerWsUrl: c,
    dictationWsUrl: u,
    wsUrl: d
   }), [l, c, u, d]),
   [m, v] = (0, f.q)(ew.O);
  (r = (0, p.useRef)(v)).current = v, (i = (0, p.useRef)(m)).current = m, a = (0, p.useRef)(!1), s = (0, p.useRef)(!0), (0, p.useEffect)(() => {
    if (s.current) {
     s.current = !1;
     return
    }
    if (a.current) {
     a.current = !1;
     return
    }(0, y.Y)("setLeftNavExpanded", {
     expanded: m
    })
   }, [m]), (0, p.useEffect)(() => {
    let e = (0, y.Y)("onLayout", e => {
     e?.enabled && void 0 === e.leftNavExpanded ? (0, y.Y)("setLeftNavExpanded", {
      expanded: i.current,
      initializeOnly: !0
     }) : e?.leftNavExpanded !== void 0 && e.leftNavExpanded !== i.current && (a.current = !0, r.current(e.leftNavExpanded))
    });
    return "function" == typeof e ? e : void 0
   }, []),
   function() {
    let e = (0, w.r)("otter-chat"),
     t = (0, _.useRouter)(),
     n = (0, f.F)(ej.W),
     r = (0, f.F)(ej.j),
     i = (0, f.F)(ej.X),
     a = (0, f.F)(ej.R),
     {
      addNewSession: s
     } = (0, eT.f)();
    (0, p.useEffect)(() => (0, y.S)(o => {
     if (r([]), i(void 0), a(0), !o) {
      n(void 0), t.push(`/${eb.H.OTTER_CHAT}`);
      return
     }
     let l = {
      thread_uuid: o,
      title: e("untitledSession"),
      last_activity_at: Math.floor(Date.now() / 1e3)
     };
     n({
      ...l,
      isNew: !1
     }), s(l), t.push(`/${eb.H.OTTER_CHAT}?threadUUID=${o}`)
    }), [e, t, n, r, i, a, s]), (0, p.useEffect)(() => (0, y.o)(e => t.push(e)), [t])
   }();
  let x = (0, f.y)(ep.n),
   b = (0, f.F)(eE.P),
   {
    logout: j
   } = (0, eI.f)({
    hardNavigate: !0,
    reason: eu.En.desktopInitiated
   }),
   T = async () => j(), E = (0, eS.f)();
  return (0, t.jsx)(D.y, {
   dashboardHeaderComponentMap: e_.X,
   isNavExpanded: m,
   isRecording: !x,
   feVersion: o,
   onLogout: T,
   onPauseAudio: b,
   onRequestRecordingConfirmation: E,
   initialTabsChromeEnabled: n,
   runtimeConfig: g,
   children: e
  })
 }
 let eL = (0, a.$)("app-providers");

 function eC() {
  let [e, t] = (0, f.q)(c.J), n = (0, f.y)(c.n), {
   showModal: r
  } = (0, eg.C)();
  return (0, p.useEffect)(() => {
   e && (r(e, n), t(null))
  }, [e, n, r, t]), null
 }

 function eN() {
  let e = (0, ec.f)(),
   n = (0, el.f)(e),
   {
    user: a
   } = (0, Q.f)(),
   s = (0, h.useConfig)("APP_VERSION") ?? "unknown";
  return a && n ? (0, t.jsx)(i.f, {
   oneSignalConfig: e,
   userId: a.id,
   deviceUuid: (0, ev.j)(),
   appName: "otter-next",
   appVersion: s,
   onError: e => {
    e instanceof r.OneSignalIsDisabledError || eL.error({
     eventName: "OneSignal_Error",
     error: e,
     attributes: {
      ErrorName: e.name,
      ErrorMessage: e.message,
      ErrorStack: e.stack
     }
    })
   }
  }) : null
 }
 e.s(["default", 0, function({
  children: e,
  initialDarkModeCleanEnabled: r = !1,
  initialExperimentEnabled: i = !1,
  initialTheme: a = "light",
  initialDesktopTabsEnabled: c = !1,
  initialIsForced: p = !1
 }) {
  let h = (0, ex.f)(),
   y = (0, ey.f)();
  return (0, t.jsx)(d.P, {
   client: h,
   children: (0, t.jsx)(f.g, {
    store: y,
    children: (0, t.jsx)(P.F, {
     children: (0, t.jsx)(n.g, {
      children: (0, t.jsx)(m.CleanUiUxForcedProvider, {
       initialIsForced: p,
       children: (0, t.jsx)(v.J, {
        initialDarkModeCleanEnabled: r,
        initialExperimentEnabled: i,
        initialTheme: a,
        children: (0, t.jsxs)(eP, {
         initialTabsChromeEnabled: c,
         children: [(0, t.jsx)(S, {}), (0, t.jsx)(V, {}), (0, t.jsx)(H, {}), (0, t.jsx)(eo, {}), (0, t.jsx)(g.o, {}), (0, t.jsx)(A, {}), (0, t.jsx)(em.M, {}), (0, t.jsx)(f.g, {
          store: (0, s.f)(),
          children: (0, t.jsx)(o.M, {})
         }), (0, t.jsx)(f.g, {
          store: (0, u.f)(),
          children: (0, t.jsx)(l.M, {})
         }), (0, t.jsx)(eC, {}), (0, t.jsx)(J, {}), (0, t.jsx)(eN, {}), (0, t.jsx)(ef, {}), (0, t.jsx)(eh, {}), e, (0, t.jsx)(B, {})]
        })
       })
      })
     })
    })
   })
  })
 }], 443578)
}, 601212, e => {
 "use strict";
 var t = e.i(129460),
  n = e.i(268497),
  r = e.i(408491),
  i = e.i(402596);
 let a = (0, r.K)("performance"),
  s = a.createHistogram("web-vitals.CLS", {
   advice: {
    explicitBucketBoundaries: [.01, .025, .05, .075, .1, .15, .2, .25, .3, .4, .5, .6, .8, 1]
   }
  }),
  o = a.createHistogram("web-vitals.FCP", {
   unit: n.f.MILLISECONDS,
   advice: {
    explicitBucketBoundaries: [200, 500, 1e3, 1500, 2e3, 2500, 3e3, 3500, 4e3, 5e3, 6e3, 8e3, 1e4, 15e3, 2e4]
   }
  }),
  l = a.createHistogram("web-vitals.INP", {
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
 var d = e.i(223758),
  f = e.i(146524);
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
        return s;
       case "FCP":
        return o;
       case "INP":
        return l;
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
 }], 601212)
}, 90717, e => {
 "use strict";
 var t = e.i(472293),
  n = e.i(146524),
  r = e.i(337602),
  i = e.i(155520),
  a = e.i(672364),
  s = e.i(36240);
 e.s(["ClientApiInitializer", 0, function() {
  let e = (0, r.useConfig)("APP_VERSION");
  return (0, n.useInsertionEffect)(() => {
   t.OI.setConfig({
    baseUrl: "/forward/api/v1"
   }), t.OI.interceptors.request.use(async t => {
    let n = (0, s.Z)("csrftoken") ?? "";
    return t.headers.set("x-csrftoken", n), t.headers.set("x-source", "recall-client"), t.headers.set("x-client-version", `v${e}`), t.headers.set("credentials", "same-origin"), t
   }), t.OI.interceptors.response.use(async e => (await (0, a.L)(e), e)), t.OI.interceptors.error.use(i.n)
  }, [e]), null
 }])
}, 535507, e => {
 "use strict";
 var t = e.i(888009),
  n = e.i(437086),
  r = e.i(146524),
  i = e.i(642112),
  a = e.i(184628),
  s = e.i(832531),
  o = e.i(593225),
  l = e.i(562208),
  c = e.i(841131),
  u = e.i(155520),
  d = e.i(672364),
  f = e.i(970956),
  p = e.i(427907),
  h = e.i(953470);

 function g(e) {
  return void 0 !== e && d.W.includes(e)
 }
 var m = e.i(215435),
  v = e.i(32247);
 e.s(["ClientMiddleware", 0, function({
  children: e
 }) {
  ! function() {
   let e = (0, n.useRouter)(),
    {
     data: t,
     isLoading: i
    } = (0, s.f)((0, c.f)()),
    a = t?.["logged-in"] ?? !1,
    l = (0, r.useRef)(null),
    {
     logout: u
    } = (0, v.f)({
     reason: m.En.queryParams,
     onSuccess: () => {
      l.current && ((0, f.S)({
       redirectUrl: l.current.path,
       redirectQueryParams: {
        ...l.current.query
       }
      }), l.current = null)
     }
    });
   (0, r.useEffect)(() => {
    if (i) return;
    let t = new URLSearchParams(window.location.search).get("intent");
    if (!(null !== t && t in o.G)) return;
    let n = o.G[t];
    if (n.forceLogout && a) l.current = n, u();
    else if (a) {
     let t = new URL(`/${n.path}`, window.location.origin);
     for (let [e, r] of Object.entries(n.query)) t.searchParams.set(e, r);
     e.replace(t.pathname + t.search)
    } else {
     (0, f.S)({
      redirectUrl: n.path,
      redirectQueryParams: {
       ...n.query
      }
     });
     let t = new URL(window.location.href);
     t.searchParams.delete("intent"), e.replace(t.pathname + t.search)
    }
   }, [i, a, u, e])
  }();
  let d = (0, n.useRouter)(),
   {
    isLoading: y,
    redirectPath: x
   } = function() {
    let e = (0, n.usePathname)(),
     t = (0, n.useSearchParams)(),
     {
      data: d,
      error: m,
      isLoading: v,
      refetch: y
     } = (0, s.f)((0, c.f)()),
     x = (0, u.K)(m),
     _ = (0, a.P)("nextjs_api_auth_handling"),
     w = (0, i.y)() && _ && g(x);
    (0, r.useEffect)(() => {
     if (!w) return;
     let e = () => void y();
     return (0, h.L)(t => t.addEventListener("focus", e)), () => (0, h.L)(t => t.removeEventListener("focus", e))
    }, [y, w]);
    let b = (0, r.useRef)(null),
     j = (0, r.useRef)(null),
     T = (0, r.useRef)(null),
     E = (0, r.useRef)({
      isLoading: !1,
      redirectPath: null
     }),
     I = m ? (0, u.K)(m) ?? "no-status" : null;
    j.current !== I && (j.current = I, b.current = null);
    let S = d?.["logged-in"] ?? null;
    if ((0, i.y)() && !0 === T.current && !1 === S && (b.current = null), null !== S && (T.current = S), v) return {
     isLoading: !0,
     redirectPath: null
    };
    if (b.current === e) return E.current;
    b.current = e;
    let P = e.split("/").filter(Boolean),
     L = P[0];
    if (m) {
     if (P.includes(l.H.SIGNIN) || P.includes(l.H.SITE_DOWN)) return E.current = {
      isLoading: !1,
      redirectPath: null
     }, E.current;
     if (_ && g(x)) {
      if ((0, i.y)()) return E.current = {
       isLoading: !1,
       redirectPath: null
      }, E.current;
      let n = e + (t.toString() ? `?${t.toString()}` : "");
      return E.current = {
       isLoading: !1,
       redirectPath: (0, p.d)(`/${l.H.SITE_DOWN}`, n)
      }, E.current
     }
     return 401 === x ? E.current = {
      isLoading: !1,
      redirectPath: `/${l.H.SIGNIN}`
     } : E.current = {
      isLoading: !1,
      redirectPath: null
     }, E.current
    }
    if (!d) return E.current = {
     isLoading: !1,
     redirectPath: null
    }, E.current;
    let C = d["logged-in"];
    if (l.R.includes(L)) return E.current = {
     isLoading: !1,
     redirectPath: null
    }, E.current;
    let N = (L === l.H.TWO_FACTOR || L === l.H.TWO_FACTOR_SETUP) && t.get("source") === o.s;
    if (C) {
     if ("/" === e) return E.current = {
      isLoading: !1,
      redirectPath: `/${l.H.HOME}`
     }, E.current;
     let n = t.get("source") === o.s,
      r = n && ("signup" === t.get("mode") || "login" === t.get("prompt"));
     if (L === l.H.SIGNIN && n && !r) {
      let e = new URLSearchParams(t.toString());
      return E.current = {
       isLoading: !1,
       redirectPath: `/${l.H.SIGNIN_DESKTOP}?${e.toString()}`
      }, E.current
     }
     if (l.D.includes(L) && !t.get("desktop_auth_code") && !r) return E.current = {
      isLoading: !1,
      redirectPath: (0, f.B)() ?? `/${l.H.HOME}`
     }, E.current
    } else {
     if ("/" === e) return E.current = {
      isLoading: !1,
      redirectPath: `/${l.H.SIGNIN}`
     }, E.current;
     if (!l.D.includes(L) && !N) {
      let n = e + (t.toString() ? `?${t.toString()}` : "");
      return E.current = {
       isLoading: !1,
       redirectPath: (0, p.d)(`/${l.H.SIGNIN}`, n)
      }, E.current
     }
    }
    return E.current = {
     isLoading: !1,
     redirectPath: null
    }, E.current
   }();
  return ((0, r.useEffect)(() => {
   x && d.push(x)
  }, [x, d]), y || x) ? null : (0, t.jsx)(t.Fragment, {
   children: e
  })
 }], 535507)
}, 684541, e => {
 "use strict";
 var t = e.i(888009),
  n = e.i(475999),
  r = e.i(674609),
  i = e.i(952896),
  a = e.i(461945),
  s = e.i(146524);
 let o = (0, e.i(453484).F)({
   base: ["group", "inline-flex", "items-center", "justify-center", "flex-none", "border", "border-subtle", "bg-secondary", "rounded-sm", "bg-white", "p-1", "text-center", "font-semibold"],
   variants: {
    size: {
     "3Xsmall": ["h-4", "text-xs"],
     "2Xsmall": ["h-5", "text-sm"]
    }
   }
  }),
  l = (0, s.forwardRef)(({
   asChild: e = !1,
   children: n,
   size: r = "2Xsmall",
   className: i,
   variant: s,
   "data-testid": l = "keyboardKey",
   ...c
  }, u) => {
   let d = e ? a.M : "div";
   return (0, t.jsx)(d, {
    ref: u,
    className: o({
     size: r,
     className: i,
     ...c
    }),
    "data-testid": l,
    children: "cmd" === s ? (0, t.jsx)("div", {
     children: "⌘"
    }) : n
   })
  });
 var c = e.i(642112),
  u = e.i(2285),
  d = e.i(592116),
  f = e.i(711286),
  p = e.i(953470);
 e.s(["KeyboardShortcutsModal", 0, function() {
  let {
   isActive: e,
   toggle: a
  } = (0, f.i)("keyboard-shortcuts-modal"), o = (0, d.r)("global-header.keyboard_shortcuts_modal"), h = (0, c.F)() ? "⌘" : "ctrl", g = (0, s.useRef)(a);
  return g.current = a, (0, s.useEffect)(() => {
   let e = (0, c.F)(),
    t = t => {
     if ("/" !== t.key || (e ? !t.metaKey : !t.ctrlKey)) return;
     let n = t.target;
     n?.isContentEditable || ["INPUT", "SELECT", "TEXTAREA"].includes(n?.tagName ?? "") || (t.preventDefault(), g.current())
    };
   return (0, p.L)(e => e.addEventListener("keydown", t)), () => {
    (0, p.L)(e => e.removeEventListener("keydown", t))
   }
  }, []), (0, s.useEffect)(() => {
   u.f.filter = function(e) {
    if (e.metaKey && "y" === e.key || (e.metaKey || e.ctrlKey) && "k" === e.key || e.ctrlKey && !e.metaKey && "r" === e.key.toLowerCase() || e.ctrlKey && !e.metaKey && (" " === e.key || "Space" === e.code)) return !0;
    let t = e.target || e.srcElement,
     n = t?.tagName;
    return !(t?.isContentEditable || "INPUT" === n || "SELECT" === n || "TEXTAREA" === n)
   }
  }, []), (0, t.jsx)(r.f, {
   "data-testid": "keyboard-shortcuts-modal",
   isOpen: e,
   onOpenChange: () => a(),
   title: o("title"),
   size: "sm",
   children: (0, t.jsxs)(n.d, {
    className: "pt-1",
    children: [(0, t.jsx)(i.f, {
     orientation: "horizontal",
     className: "mb-2"
    }), (0, t.jsx)("div", {
     className: "flex flex-col gap-2 py-1.5",
     children: (0, t.jsx)("div", {
      children: (0, t.jsxs)("div", {
       className: "flex text-sm gap-1.5",
       children: [(0, t.jsxs)("div", {
        className: "flex gap-x-1.5",
        children: [(0, t.jsx)(l, {
         size: "2Xsmall",
         children: h
        }), (0, t.jsx)(l, {
         size: "2Xsmall",
         children: "/"
        })]
       }), (0, t.jsx)("div", {
        children: o("toggle_panel")
       })]
      })
     })
    }), (0, t.jsx)(i.f, {
     orientation: "horizontal",
     className: "my-2"
    }), (0, t.jsxs)("div", {
     className: "flex flex-col gap-2 py-1.5",
     children: [(0, t.jsx)("div", {
      children: (0, t.jsx)("div", {
       className: "font-semibold text-sm",
       children: o("search_section")
      })
     }), (0, t.jsx)("div", {
      children: (0, t.jsxs)("div", {
       className: "flex justify-between text-sm",
       children: [(0, t.jsx)("div", {
        children: o("open_search")
       }), (0, t.jsxs)("div", {
        className: "flex gap-x-1.5",
        children: [(0, t.jsx)(l, {
         size: "2Xsmall",
         children: h
        }), (0, t.jsx)(l, {
         size: "2Xsmall",
         children: "K"
        })]
       })]
      })
     }), (0, t.jsx)(i.f, {
      orientation: "horizontal",
      className: "my-2"
     }), (0, t.jsx)("div", {
      children: (0, t.jsx)("div", {
       className: "font-semibold text-sm",
       children: o("audio_playback_section")
      })
     }), (0, t.jsx)("div", {
      children: (0, t.jsxs)("div", {
       className: "flex justify-between text-sm",
       children: [(0, t.jsx)("div", {
        children: o("play_or_pause")
       }), (0, t.jsx)("div", {
        className: "flex gap-x-1.5",
        children: (0, t.jsx)(l, {
         size: "2Xsmall",
         children: "Space"
        })
       })]
      })
     }), (0, t.jsx)("div", {
      children: (0, t.jsxs)("div", {
       className: "flex justify-between text-sm",
       children: [(0, t.jsx)("div", {
        children: o("rewind_five_seconds")
       }), (0, t.jsxs)("div", {
        className: "flex flex-col items-end gap-1",
        children: [(0, t.jsx)("div", {
         className: "flex gap-x-1.5",
         children: (0, t.jsx)(l, {
          size: "2Xsmall",
          children: "Left arrow"
         })
        }), (0, t.jsxs)("div", {
         className: "flex gap-x-1.5",
         children: [(0, t.jsx)(l, {
          size: "2Xsmall",
          children: "ctrl"
         }), (0, t.jsx)(l, {
          size: "2Xsmall",
          children: "R"
         })]
        })]
       })]
      })
     }), (0, t.jsx)("div", {
      children: (0, t.jsxs)("div", {
       className: "flex justify-between text-sm",
       children: [(0, t.jsx)("div", {
        children: o("forward_five_seconds")
       }), (0, t.jsx)("div", {
        className: "flex gap-x-1.5",
        children: (0, t.jsx)(l, {
         size: "2Xsmall",
         children: "Right arrow"
        })
       })]
      })
     }), (0, t.jsx)("div", {
      children: (0, t.jsxs)("div", {
       className: "flex justify-between text-sm",
       children: [(0, t.jsx)("div", {
        children: o("slow_down")
       }), (0, t.jsx)("div", {
        className: "flex gap-x-1.5",
        children: (0, t.jsx)(l, {
         size: "2Xsmall",
         children: "F3"
        })
       })]
      })
     }), (0, t.jsx)("div", {
      children: (0, t.jsxs)("div", {
       className: "flex justify-between text-sm",
       children: [(0, t.jsx)("div", {
        children: o("speed_up")
       }), (0, t.jsx)("div", {
        className: "flex gap-x-1.5",
        children: (0, t.jsx)(l, {
         size: "2Xsmall",
         children: "F4"
        })
       })]
      })
     }), (0, t.jsx)(i.f, {
      orientation: "horizontal",
      className: "my-2"
     }), (0, t.jsx)("div", {
      children: (0, t.jsx)("div", {
       className: "font-semibold text-sm",
       children: o("transcript_editing_section")
      })
     }), (0, t.jsx)("div", {
      children: (0, t.jsxs)("div", {
       className: "flex justify-between text-sm",
       children: [(0, t.jsx)("div", {
        children: o("insert_paragraph_break")
       }), (0, t.jsx)("div", {
        className: "flex gap-x-1.5",
        children: (0, t.jsx)(l, {
         size: "2Xsmall",
         children: "Return"
        })
       })]
      })
     }), (0, t.jsx)("div", {
      children: (0, t.jsxs)("div", {
       className: "flex justify-between text-sm",
       children: [(0, t.jsx)("div", {
        children: o("delete_paragraph_break")
       }), (0, t.jsx)("div", {
        className: "flex gap-x-1.5",
        children: (0, t.jsx)(l, {
         size: "2Xsmall",
         children: "Delete"
        })
       })]
      })
     }), (0, t.jsx)("div", {
      children: (0, t.jsxs)("div", {
       className: "flex justify-between text-sm",
       children: [(0, t.jsx)("div", {
        children: o("undo_action")
       }), (0, t.jsxs)("div", {
        className: "flex gap-x-1.5",
        children: [(0, t.jsx)(l, {
         size: "2Xsmall",
         children: h
        }), (0, t.jsx)(l, {
         size: "2Xsmall",
         children: "Z"
        })]
       })]
      })
     }), (0, t.jsx)("div", {
      children: (0, t.jsxs)("div", {
       className: "flex justify-between text-sm",
       children: [(0, t.jsx)("div", {
        children: o("redo_action")
       }), (0, t.jsxs)("div", {
        className: "flex gap-x-1.5",
        children: [(0, t.jsx)(l, {
         size: "2Xsmall",
         children: h
        }), (0, t.jsx)(l, {
         size: "2Xsmall",
         children: "Y"
        })]
       })]
      })
     })]
    })]
   })
  })
 }], 684541)
}, 282559, e => {
 "use strict";
 var t = e.i(376217),
  n = e.i(146524),
  r = e.i(659334),
  i = e.i(539013);
 e.s(["f", 0, function(e) {
  let a = (0, t.d)(),
   {
    livingPageVersionMessage: s
   } = (0, r.G)(),
   o = (0, n.useRef)(null);
  (0, n.useEffect)(() => {
   let t = (0, i.X)(s);
   if (!t || null != e && t.page_otid !== e) return;
   let n = !!t.sources_changed;
   if (!n) {
    let e = `${t.page_otid}:${t.new_version}`;
    if (o.current === e) return;
    o.current = e
   }(0, i.k)(a, {
    pageOtid: t.page_otid,
    sourcesChanged: n,
    targetVersion: t.new_version
   })
  }, [s, e, a])
 }])
}, 672364, e => {
 "use strict";
 var t = e.i(941796),
  n = e.i(642112),
  r = e.i(184628),
  i = e.i(562208),
  a = e.i(427907);
 let s = [502, 503, 504],
  o = ["/login_csrf"];
 async function l(e) {
  if ((0, r.P)("nextjs_api_auth_handling") && s.includes(e.status) && o.some(t => e.url.includes(t))) {
   if (!(0, n.y)() || !1 !== await (0, t.h)("isAppInForeground")) ! function() {
    if (window.location.pathname.includes(i.H.SITE_DOWN)) return;
    let e = window.location.pathname + window.location.search;
    window.location.replace((0, a.d)(`/${i.H.SITE_DOWN}`, e))
   }()
  }
 }
 e.s(["W", 0, s, "L", 0, l])
}, 714015, e => {
 "use strict";
 var t = e.i(888009),
  n = e.i(824504),
  r = e.i(26289),
  i = e.i(146524),
  a = e.i(593225),
  s = e.i(337602);
 e.i(768590);
 var o = e.i(230113),
  l = e.i(574648),
  c = e.i(654986);
 e.s(["ThirdPartyLoader", 0, function() {
  let e = (0, n.F)(o.f),
   [u, d] = (0, n.q)(l.f),
   f = (0, s.useConfig)("GOOGLE_DRIVE_PICKER_API_KEY"),
   p = (0, s.useConfig)("MICROSOFT_OAUTH_KEY");
  return (0, i.useEffect)(() => {
   (async () => {
    try {
     await (0, c.c)(u, d, e, p)
    } catch (e) {
     throw new c.W(a.Q.FAILED_INITIALIZATION, e)
    }
   })()
  }, [u, d, e, p]), (0, t.jsxs)(t.Fragment, {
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
   }), "string" == typeof f && f.length > 0 && (0, t.jsx)(r.default, {
    src: "https://apis.google.com/js/api.js",
    onLoad: () => {
     let t = window.gapi,
      n = f ?? "";
     t && n && t.load("picker:client", () => {
      t.client.init({
       apiKey: n,
       discoveryDocs: ["https://www.googleapis.com/discovery/v1/apis/drive/v3/rest", "https://docs.googleapis.com/$discovery/rest?version=v1"]
      }).then(() => {
       e(e => ({
        ...e,
        googleDrivePicker: !0
       }))
      })
     })
    },
    strategy: "afterInteractive"
   })]
  })
 }])
}, 216854, e => {
 "use strict";
 var t = e.i(888009),
  n = e.i(408491),
  r = e.i(146524),
  i = e.i(124447),
  a = e.i(68879),
  s = e.i(117005);
 let o = (0, n.$)("global-error-boundary");

 function l(e, t) {
  let n = (0, s.f)();
  o.error({
   eventName: "GlobalErrorBoundary",
   error: e,
   attributes: {
    CapturedErrorStack: n,
    ErrorInfoStack: t.componentStack ?? void 0
   }
  })
 }

 function c({
  error: e
 }) {
  let [n, i] = r.default.useState(!1);
  return (0, t.jsx)("div", {
   className: "min-h-[100svh] grid p-4",
   children: (0, t.jsx)(a.f, {
    isReloading: n,
    error: e,
    reloadContent: () => {
     i(!0), window.location.reload()
    },
    canReloadBoundary: !0,
    text: {
     errorMessage: "Whoops, something went wrong…",
     reloadButton: "Reload page"
    }
   })
  })
 }
 e.s(["GlobalErrorBoundary", 0, function({
  children: e
 }) {
  return (0, t.jsx)(i.m, {
   FallbackComponent: c,
   onError: l,
   children: e
  })
 }])
}]);

//# sourceMappingURL=25icpwminz0qq.js.map