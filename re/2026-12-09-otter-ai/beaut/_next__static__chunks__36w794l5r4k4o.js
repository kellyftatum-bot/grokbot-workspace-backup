(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 617450, 613398, e => {
 "use strict";
 e.s(["f", 0, function(e) {
  return t => {
   let r = (e ? Math[e] : Math.trunc)(t);
   return 0 === r ? 0 : r
  }
 }], 617450);
 var t = e.i(222496);
 e.s(["f", 0, function(e, r) {
  return (0, t.f)(e) - (0, t.f)(r)
 }], 613398)
}, 806635, e => {
 "use strict";
 var t = e.i(222496);
 e.s(["f", 0, function(e, r) {
  let n = (0, t.f)(e),
   i = (0, t.f)(r),
   u = n.getTime() - i.getTime();
  return u < 0 ? -1 : u > 0 ? 1 : u
 }])
}, 534886, 733783, e => {
 "use strict";
 var t = e.i(617450),
  r = e.i(731145),
  n = e.i(613398);
 e.s(["f", 0, function(e, i, u) {
  let o = (0, n.f)(e, i) / r.r;
  return (0, t.f)(u?.roundingMethod)(o)
 }], 534886), e.s(["f", 0, function(e, i, u) {
  let o = (0, n.f)(e, i) / r.z;
  return (0, t.f)(u?.roundingMethod)(o)
 }], 733783)
}, 645687, e => {
 "use strict";
 var t = e.i(806635),
  r = e.i(222496),
  n = e.i(292626);
 e.s(["f", 0, function(e, i) {
  var u;
  let o, s, f, l = (0, r.f)(e),
   c = (0, r.f)(i),
   a = (0, t.f)(l, c),
   d = Math.abs((s = (0, r.f)(l), f = (0, r.f)(c), 12 * (s.getFullYear() - f.getFullYear()) + (s.getMonth() - f.getMonth())));
  if (d < 1) o = 0;
  else {
   let i, s;
   1 === l.getMonth() && l.getDate() > 27 && l.setDate(30), l.setMonth(l.getMonth() - a * d);
   let f = (0, t.f)(l, c) === -a;
   u = (0, r.f)(e), +(i = (0, r.f)(u), (s = (0, r.f)(i)).setHours(23, 59, 59, 999), s) == +(0, n.f)(i) && 1 === d && 1 === (0, t.f)(e, c) && (f = !1), o = a * (d - Number(f))
  }
  return 0 === o ? 0 : o
 }], 645687)
}, 877139, e => {
 "use strict";
 var t = e.i(617450),
  r = e.i(613398);
 e.s(["f", 0, function(e, n, i) {
  let u = (0, r.f)(e, n) / 1e3;
  return (0, t.f)(i?.roundingMethod)(u)
 }])
}, 923572, e => {
 "use strict";
 var t = e.i(806635),
  r = e.i(222496);
 e.s(["f", 0, function(e, n) {
  let i, u, o = (0, r.f)(e),
   s = (0, r.f)(n),
   f = (0, t.f)(o, s),
   l = Math.abs((i = (0, r.f)(o), u = (0, r.f)(s), i.getFullYear() - u.getFullYear()));
  o.setFullYear(1584), s.setFullYear(1584);
  let c = (0, t.f)(o, s) === -f,
   a = f * (l - c);
  return 0 === a ? 0 : a
 }], 923572)
}, 292626, e => {
 "use strict";
 var t = e.i(222496);
 e.s(["f", 0, function(e) {
  let r = (0, t.f)(e),
   n = r.getMonth();
  return r.setFullYear(r.getFullYear(), n + 1, 0), r.setHours(23, 59, 59, 999), r
 }])
}, 364638, e => {
 "use strict";
 var t = e.i(520291),
  r = e.i(271958),
  n = e.i(612855),
  i = e.i(222496);

 function u(e, u) {
  let {
   years: o = 0,
   months: s = 0,
   weeks: f = 0,
   days: l = 0,
   hours: c = 0,
   minutes: a = 0,
   seconds: d = 0
  } = u, h = (0, i.f)(e), p = s || o ? (0, r.f)(h, s + 12 * o) : h, v = l || f ? (0, t.f)(p, l + 7 * f) : p;
  return (0, n.f)(e, v.getTime() + 1e3 * (d + 60 * (a + 60 * c)))
 }
 var o = e.i(718441),
  s = e.i(534886),
  f = e.i(733783),
  l = e.i(645687),
  c = e.i(877139),
  a = e.i(923572);
 e.s(["f", 0, function(e) {
  let t = (0, i.f)(e.start),
   r = (0, i.f)(e.end),
   n = {},
   d = (0, a.f)(r, t);
  d && (n.years = d);
  let h = u(t, {
    years: n.years
   }),
   p = (0, l.f)(r, h);
  p && (n.months = p);
  let v = u(h, {
    months: n.months
   }),
   g = (0, o.f)(r, v);
  g && (n.days = g);
  let m = u(v, {
    days: n.days
   }),
   y = (0, s.f)(r, m);
  y && (n.hours = y);
  let b = u(m, {
    hours: n.hours
   }),
   w = (0, f.f)(r, b);
  w && (n.minutes = w);
  let E = u(b, {
    minutes: n.minutes
   }),
   x = (0, c.f)(r, E);
  return x && (n.seconds = x), n
 }], 364638)
}, 441597, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524),
  n = e.i(702032),
  i = e.i(27887),
  u = e.i(402285),
  o = e.i(781434),
  s = e.i(545279),
  f = r,
  l = e.i(616947);

 function c(e, t) {
  if ("function" == typeof e) return e(t);
  null != e && (e.current = t)
 }
 class a extends f.Component {
  getSnapshotBeforeUpdate(e) {
   let t = this.props.childRef.current;
   if ((0, s.f)(t) && e.isPresent && !this.props.isPresent && !1 !== this.props.pop) {
    let e = t.offsetParent,
     r = (0, s.f)(e) && e.offsetWidth || 0,
     n = (0, s.f)(e) && e.offsetHeight || 0,
     i = getComputedStyle(t),
     u = this.props.sizeRef.current;
    u.height = parseFloat(i.height), u.width = parseFloat(i.width), u.top = t.offsetTop, u.left = t.offsetLeft, u.right = r - u.width - u.left, u.bottom = n - u.height - u.top
   }
   return null
  }
  componentDidUpdate() {}
  render() {
   return this.props.children
  }
 }

 function d({
  children: e,
  isPresent: n,
  anchorX: i,
  anchorY: u,
  root: o,
  pop: s
 }) {
  let h = (0, f.useId)(),
   p = (0, f.useRef)(null),
   v = (0, f.useRef)({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
   }),
   {
    nonce: g
   } = (0, f.useContext)(l.f),
   m = function(...e) {
    return r.useCallback(function(...e) {
     return t => {
      let r = !1,
       n = e.map(e => {
        let n = c(e, t);
        return r || "function" != typeof n || (r = !0), n
       });
      if (r) return () => {
       for (let t = 0; t < n.length; t++) {
        let r = n[t];
        "function" == typeof r ? r() : c(e[t], null)
       }
      }
     }
    }(...e), e)
   }(p, e.props?.ref ?? e?.ref);
  return (0, f.useInsertionEffect)(() => {
   let {
    width: e,
    height: t,
    top: r,
    left: f,
    right: l,
    bottom: c
   } = v.current;
   if (n || !1 === s || !p.current || !e || !t) return;
   let a = "left" === i ? `left: ${f}` : `right: ${l}`,
    d = "bottom" === u ? `bottom: ${c}` : `top: ${r}`;
   p.current.dataset.motionPopId = h;
   let m = document.createElement("style");
   g && (m.nonce = g);
   let y = o ?? document.head;
   return y.appendChild(m), m.sheet && m.sheet.insertRule(`
          [data-motion-pop-id="${h}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${t}px !important;
            ${a}px !important;
            ${d}px !important;
          }
        `), () => {
    p.current?.removeAttribute("data-motion-pop-id"), y.contains(m) && y.removeChild(m)
   }
  }, [n]), (0, t.jsx)(a, {
   isPresent: n,
   childRef: p,
   sizeRef: v,
   pop: s,
   children: !1 === s ? e : f.cloneElement(e, {
    ref: m
   })
  })
 }
 let h = ({
  children: e,
  initial: n,
  isPresent: u,
  onExitComplete: s,
  custom: f,
  presenceAffectsLayout: l,
  mode: c,
  anchorX: a,
  anchorY: h,
  root: v
 }) => {
  let g = (0, i.f)(p),
   m = (0, r.useId)(),
   y = !0,
   b = (0, r.useMemo)(() => (y = !1, {
    id: m,
    initial: n,
    isPresent: u,
    custom: f,
    onExitComplete: e => {
     for (let t of (g.set(e, !0), g.values()))
      if (!t) return;
     s && s()
    },
    register: e => (g.set(e, !1), () => g.delete(e))
   }), [u, g, s]);
  return l && y && (b = {
   ...b
  }), (0, r.useMemo)(() => {
   g.forEach((e, t) => g.set(t, !1))
  }, [u]), r.useEffect(() => {
   u || g.size || !s || s()
  }, [u]), e = (0, t.jsx)(d, {
   pop: "popLayout" === c,
   isPresent: u,
   anchorX: a,
   anchorY: h,
   root: v,
   children: e
  }), (0, t.jsx)(o.f.Provider, {
   value: b,
   children: e
  })
 };

 function p() {
  return new Map
 }
 var v = e.i(415440);
 let g = e => e.key || "";

 function m(e) {
  let t = [];
  return r.Children.forEach(e, e => {
   (0, r.isValidElement)(e) && t.push(e)
  }), t
 }
 e.s(["f", 0, ({
  children: e,
  custom: o,
  initial: s = !0,
  onExitComplete: f,
  presenceAffectsLayout: l = !0,
  mode: c = "sync",
  propagate: a = !1,
  anchorX: d = "left",
  anchorY: p = "top",
  root: y
 }) => {
  let [b, w] = (0, v.X)(a), E = (0, r.useMemo)(() => m(e), [e]), x = a && !b ? [] : E.map(g), M = (0, r.useRef)(!0), R = (0, r.useRef)(E), j = (0, i.f)(() => new Map), F = (0, r.useRef)(new Set), [S, T] = (0, r.useState)(E), [C, I] = (0, r.useState)(E);
  (0, u.f)(() => {
   M.current = !1, R.current = E;
   for (let e = 0; e < C.length; e++) {
    let t = g(C[e]);
    x.includes(t) ? (j.delete(t), F.current.delete(t)) : !0 !== j.get(t) && j.set(t, !1)
   }
  }, [C, x.length, x.join("-")]);
  let $ = [];
  if (E !== S) {
   let e = [...E];
   for (let t = 0; t < C.length; t++) {
    let r = C[t],
     n = g(r);
    x.includes(n) || (e.splice(t, 0, r), $.push(r))
   }
   return "wait" === c && $.length && (e = $), I(m(e)), T(E), null
  }
  let {
   forceRender: O
  } = (0, r.useContext)(n.f);
  return (0, t.jsx)(t.Fragment, {
   children: C.map(e => {
    let r = g(e),
     n = (!a || !!b) && (E === C || x.includes(r));
    return (0, t.jsx)(h, {
     isPresent: n,
     initial: (!M.current || !!s) && void 0,
     custom: o,
     presenceAffectsLayout: l,
     mode: c,
     root: y,
     onExitComplete: n ? void 0 : () => {
      if (F.current.has(r) || !j.has(r)) return;
      F.current.add(r), j.set(r, !0);
      let e = !0;
      j.forEach(t => {
       t || (e = !1)
      }), e && (O?.(), I(R.current), a && w?.(), f && f())
     },
     anchorX: d,
     anchorY: p,
     children: e
    }, r)
   })
  })
 }], 441597)
}, 939477, (e, t, r) => {
 var n = /^\s+|\s+$/g,
  i = /^[-+]0x[0-9a-f]+$/i,
  u = /^0b[01]+$/i,
  o = /^0o[0-7]+$/i,
  s = parseInt,
  f = e.g && e.g.Object === Object && e.g,
  l = "object" == typeof self && self && self.Object === Object && self,
  c = f || l || Function("return this")(),
  a = Object.prototype.toString,
  d = Math.max,
  h = Math.min,
  p = function() {
   return c.Date.now()
  };

 function v(e) {
  var t = typeof e;
  return !!e && ("object" == t || "function" == t)
 }

 function g(e) {
  if ("number" == typeof e) return e;
  if ("symbol" == typeof(t = e) || t && "object" == typeof t && "[object Symbol]" == a.call(t)) return 0 / 0;
  if (v(e)) {
   var t, r = "function" == typeof e.valueOf ? e.valueOf() : e;
   e = v(r) ? r + "" : r
  }
  if ("string" != typeof e) return 0 === e ? e : +e;
  e = e.replace(n, "");
  var f = u.test(e);
  return f || o.test(e) ? s(e.slice(2), f ? 2 : 8) : i.test(e) ? 0 / 0 : +e
 }
 t.exports = function(e, t, r) {
  var n, i, u, o, s, f, l = 0,
   c = !1,
   a = !1,
   m = !0;
  if ("function" != typeof e) throw TypeError("Expected a function");

  function y(t) {
   var r = n,
    u = i;
   return n = i = void 0, l = t, o = e.apply(u, r)
  }

  function b(e) {
   var r = e - f,
    n = e - l;
   return void 0 === f || r >= t || r < 0 || a && n >= u
  }

  function w() {
   var e, r, n, i = p();
   if (b(i)) return E(i);
   s = setTimeout(w, (e = i - f, r = i - l, n = t - e, a ? h(n, u - r) : n))
  }

  function E(e) {
   return (s = void 0, m && n) ? y(e) : (n = i = void 0, o)
  }

  function x() {
   var e, r = p(),
    u = b(r);
   if (n = arguments, i = this, f = r, u) {
    if (void 0 === s) return l = e = f, s = setTimeout(w, t), c ? y(e) : o;
    if (a) return s = setTimeout(w, t), y(f)
   }
   return void 0 === s && (s = setTimeout(w, t)), o
  }
  return t = g(t) || 0, v(r) && (c = !!r.leading, u = (a = "maxWait" in r) ? d(g(r.maxWait) || 0, t) : u, m = "trailing" in r ? !!r.trailing : m), x.cancel = function() {
   void 0 !== s && clearTimeout(s), l = 0, n = f = i = s = void 0
  }, x.flush = function() {
   return void 0 === s ? o : E(p())
  }, x
 }
}, 390598, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(939477),
  n = "u" > typeof window ? t.useLayoutEffect : t.useEffect;

 function i(e, n = 500, u) {
  var o;
  let s, f = (0, t.useRef)();
  o = () => {
   f.current && f.current.cancel()
  }, (s = (0, t.useRef)(o)).current = o, (0, t.useEffect)(() => () => {
   s.current()
  }, []);
  let l = (0, t.useMemo)(() => {
   let t = (0, r.default)(e, n, u),
    i = (...e) => t(...e);
   return i.cancel = () => {
    t.cancel()
   }, i.isPending = () => !!f.current, i.flush = () => t.flush(), i
  }, [e, n, u]);
  return (0, t.useEffect)(() => {
   f.current = (0, r.default)(e, n, u)
  }, [e, n, u]), l
 }
 var u = "u" < typeof window;
 e.s(["t", 0, i, "r", 0, function(e, r, n) {
  let u = (null == n ? void 0 : n.equalityFn) ?? ((e, t) => e === t),
   o = e instanceof Function ? e() : e,
   [s, f] = (0, t.useState)(o),
   l = (0, t.useRef)(o),
   c = i(f, r, n);
  return u(l.current, o) || (c(o), l.current = o), [s, c]
 }, "A", 0, function({
  threshold: e = 0,
  root: r = null,
  rootMargin: n = "0%",
  freezeOnceVisible: i = !1,
  initialIsIntersecting: u = !1,
  onChange: o
 } = {}) {
  var s;
  let [f, l] = (0, t.useState)(null), [c, a] = (0, t.useState)(() => ({
   isIntersecting: u,
   entry: void 0
  })), d = (0, t.useRef)();
  d.current = o;
  let h = (null == (s = c.entry) ? void 0 : s.isIntersecting) && i;
  (0, t.useEffect)(() => {
   let t;
   if (!f || !("IntersectionObserver" in window) || h) return;
   let u = new IntersectionObserver(e => {
    let r = Array.isArray(u.thresholds) ? u.thresholds : [u.thresholds];
    e.forEach(e => {
     let n = e.isIntersecting && r.some(t => e.intersectionRatio >= t);
     a({
      isIntersecting: n,
      entry: e
     }), d.current && d.current(n, e), n && i && t && (t(), t = void 0)
    })
   }, {
    threshold: e,
    root: r,
    rootMargin: n
   });
   return u.observe(f), () => {
    u.disconnect()
   }
  }, [f, JSON.stringify(e), r, n, h, i]);
  let p = (0, t.useRef)(null);
  (0, t.useEffect)(() => {
   var e;
   f || null == (e = c.entry) || !e.target || i || h || p.current === c.entry.target || (p.current = c.entry.target, a({
    isIntersecting: u,
    entry: void 0
   }))
  }, [f, c.entry, i, h, u]);
  let v = [l, !!c.isIntersecting, c.entry];
  return v.ref = v[0], v.isIntersecting = v[1], v.entry = v[2], v
 }, "l", 0, function(e) {
  let [r, n] = (0, t.useState)(!!e);
  return [r, (0, t.useCallback)(() => {
   n(e => !e)
  }, []), n]
 }, "x", 0, function(e = {}) {
  var r;
  let o, {
   initializeWithValue: s = !0
  } = e;
  u && (s = !1);
  let [f, l] = (0, t.useState)(() => s ? {
   width: window.innerWidth,
   height: window.innerHeight
  } : {
   width: void 0,
   height: void 0
  }), c = i(l, e.debounceDelay);

  function a() {
   (e.debounceDelay ? c : l)({
    width: window.innerWidth,
    height: window.innerHeight
   })
  }
  return r = "resize", o = (0, t.useRef)(a), n(() => {
   o.current = a
  }, [a]), (0, t.useEffect)(() => {
   let e = (void 0) ?? window;
   if (!(e && e.addEventListener)) return;
   let t = e => {
    o.current(e)
   };
   return e.addEventListener(r, t, void 0), () => {
    e.removeEventListener(r, t, void 0)
   }
  }, [r, void 0, void 0]), n(() => {
   a()
  }, []), f
 }])
}]);

//# sourceMappingURL=0wtghdqwwap4e.js.map