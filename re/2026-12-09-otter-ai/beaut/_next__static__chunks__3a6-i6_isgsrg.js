(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 970952, 389542, e => {
 "use strict";
 var t = e.i(304916),
  n = e.i(142830),
  r = e.i(120102);

 function i(e) {
  let n = (0, r.X)(e),
   i = parseFloat(n.width) || 0,
   o = parseFloat(n.height) || 0,
   l = (0, r.E)(e),
   a = l ? e.offsetWidth : i,
   s = l ? e.offsetHeight : o,
   u = (0, t.H)(i) !== a || (0, t.H)(o) !== s;
  return u && (i = a, o = s), {
   width: i,
   height: o,
   $: u
  }
 }

 function o(e) {
  return (0, r.m)(e) ? e : e.contextElement
 }

 function l(e) {
  let n = o(e);
  if (!(0, r.E)(n)) return (0, t.I)(1);
  let l = n.getBoundingClientRect(),
   {
    width: a,
    height: s,
    $: u
   } = i(n),
   f = (u ? (0, t.H)(l.width) : l.width) / a,
   c = (u ? (0, t.H)(l.height) : l.height) / s;
  return f && Number.isFinite(f) || (f = 1), c && Number.isFinite(c) || (c = 1), {
   x: f,
   y: c
  }
 }
 let a = (0, t.I)(0);

 function s(e) {
  let t = (0, r.K)(e);
  return (0, r.i)() && t.visualViewport ? {
   x: t.visualViewport.offsetLeft,
   y: t.visualViewport.offsetTop
  } : a
 }

 function u(e, n, i, a) {
  var u;
  void 0 === n && (n = !1), void 0 === i && (i = !1);
  let f = e.getBoundingClientRect(),
   c = o(e),
   d = (0, t.I)(1);
  n && (a ? (0, r.m)(a) && (d = l(a)) : d = l(e));
  let p = (void 0 === (u = i) && (u = !1), a && (!u || a === (0, r.K)(c)) && u) ? s(c) : (0, t.I)(0),
   m = (f.left + p.x) / d.x,
   h = (f.top + p.y) / d.y,
   g = f.width / d.x,
   y = f.height / d.y;
  if (c) {
   let e = (0, r.K)(c),
    t = a && (0, r.m)(a) ? (0, r.K)(a) : a,
    n = e,
    i = (0, r.w)(n);
   for (; i && a && t !== n;) {
    let e = l(i),
     t = i.getBoundingClientRect(),
     o = (0, r.X)(i),
     a = t.left + (i.clientLeft + parseFloat(o.paddingLeft)) * e.x,
     s = t.top + (i.clientTop + parseFloat(o.paddingTop)) * e.y;
    m *= e.x, h *= e.y, g *= e.x, y *= e.y, m += a, h += s, n = (0, r.K)(i), i = (0, r.w)(n)
   }
  }
  return (0, t._)({
   width: g,
   height: y,
   x: m,
   y: h
  })
 }

 function f(e, t) {
  let n = (0, r.Q)(e).scrollLeft;
  return t ? t.left + n : u((0, r.I)(e)).left + n
 }

 function c(e, t) {
  let n = e.getBoundingClientRect();
  return {
   x: n.left + t.scrollLeft - f(e, n),
   y: n.top + t.scrollTop
  }
 }

 function d(e, n, i) {
  var o;
  let a;
  if ("viewport" === n) a = function(e, t) {
   let n = (0, r.K)(e),
    i = (0, r.I)(e),
    o = n.visualViewport,
    l = i.clientWidth,
    a = i.clientHeight,
    s = 0,
    u = 0;
   if (o) {
    l = o.width, a = o.height;
    let e = (0, r.i)();
    (!e || e && "fixed" === t) && (s = o.offsetLeft, u = o.offsetTop)
   }
   let c = f(i);
   if (c <= 0) {
    let e = i.ownerDocument,
     t = e.body,
     n = getComputedStyle(t),
     r = "CSS1Compat" === e.compatMode && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0,
     o = Math.abs(i.clientWidth - t.clientWidth - r);
    o <= 25 && (l -= o)
   } else c <= 25 && (l += c);
   return {
    width: l,
    height: a,
    x: s,
    y: u
   }
  }(e, i);
  else if ("document" === n) {
   let n, i, l, s, u, c, d;
   o = (0, r.I)(e), n = (0, r.I)(o), i = (0, r.Q)(o), l = o.ownerDocument.body, s = (0, t.y)(n.scrollWidth, n.clientWidth, l.scrollWidth, l.clientWidth), u = (0, t.y)(n.scrollHeight, n.clientHeight, l.scrollHeight, l.clientHeight), c = -i.scrollLeft + f(o), d = -i.scrollTop, "rtl" === (0, r.X)(l).direction && (c += (0, t.y)(n.clientWidth, l.clientWidth) - s), a = {
    width: s,
    height: u,
    x: c,
    y: d
   }
  } else if ((0, r.m)(n)) {
   let e, o, s, f, c, d;
   o = (e = u(n, !0, "fixed" === i)).top + n.clientTop, s = e.left + n.clientLeft, f = (0, r.E)(n) ? l(n) : (0, t.I)(1), c = n.clientWidth * f.x, d = n.clientHeight * f.y, a = {
    width: c,
    height: d,
    x: s * f.x,
    y: o * f.y
   }
  } else {
   let t = s(e);
   a = {
    x: n.x - t.x,
    y: n.y - t.y,
    width: n.width,
    height: n.height
   }
  }
  return (0, t._)(a)
 }

 function p(e) {
  return "static" === (0, r.X)(e).position
 }

 function m(e, t) {
  if (!(0, r.E)(e) || "fixed" === (0, r.X)(e).position) return null;
  if (t) return t(e);
  let n = e.offsetParent;
  return (0, r.I)(e) === n && (n = n.ownerDocument.body), n
 }

 function h(e, t) {
  let n = (0, r.K)(e);
  if ((0, r.D)(e)) return n;
  if (!(0, r.E)(e)) {
   let t = (0, r.J)(e);
   for (; t && !(0, r.Z)(t);) {
    if ((0, r.m)(t) && !p(t)) return t;
    t = (0, r.J)(t)
   }
   return n
  }
  let i = m(e, t);
  for (; i && (0, r.S)(i) && p(i);) i = m(i, t);
  return i && (0, r.Z)(i) && p(i) && !(0, r.e)(i) ? n : i || (0, r.f)(e) || n
 }
 let g = async function(e) {
  let n = this.getOffsetParent || h,
   i = this.getDimensions,
   o = await i(e.floating);
  return {
   reference: function(e, n, i) {
    let o = (0, r.E)(n),
     l = (0, r.I)(n),
     a = "fixed" === i,
     s = u(e, !0, a, n),
     d = {
      scrollLeft: 0,
      scrollTop: 0
     },
     p = (0, t.I)(0);
    if (o || !o && !a)
     if (("body" !== (0, r.A)(n) || (0, r.B)(l)) && (d = (0, r.Q)(n)), o) {
      let e = u(n, !0, a, n);
      p.x = e.x + n.clientLeft, p.y = e.y + n.clientTop
     } else l && (p.x = f(l));
    a && !o && l && (p.x = f(l));
    let m = !l || o || a ? (0, t.I)(0) : c(l, d);
    return {
     x: s.left + d.scrollLeft - p.x - m.x,
     y: s.top + d.scrollTop - p.y - m.y,
     width: s.width,
     height: s.height
    }
   }(e.reference, await n(e.floating), e.strategy),
   floating: {
    x: 0,
    y: 0,
    width: o.width,
    height: o.height
   }
  }
 }, y = {
  convertOffsetParentRelativeRectToViewportRelativeRect: function(e) {
   let {
    elements: n,
    rect: i,
    offsetParent: o,
    strategy: a
   } = e, s = "fixed" === a, f = (0, r.I)(o), d = !!n && (0, r.D)(n.floating);
   if (o === f || d && s) return i;
   let p = {
     scrollLeft: 0,
     scrollTop: 0
    },
    m = (0, t.I)(1),
    h = (0, t.I)(0),
    g = (0, r.E)(o);
   if ((g || !g && !s) && (("body" !== (0, r.A)(o) || (0, r.B)(f)) && (p = (0, r.Q)(o)), g)) {
    let e = u(o);
    m = l(o), h.x = e.x + o.clientLeft, h.y = e.y + o.clientTop
   }
   let y = !f || g || s ? (0, t.I)(0) : c(f, p);
   return {
    width: i.width * m.x,
    height: i.height * m.y,
    x: i.x * m.x - p.scrollLeft * m.x + h.x + y.x,
    y: i.y * m.y - p.scrollTop * m.y + h.y + y.y
   }
  },
  getDocumentElement: r.I,
  getClippingRect: function(e) {
   let {
    element: n,
    boundary: i,
    rootBoundary: o,
    strategy: l
   } = e, a = [..."clippingAncestors" === i ? (0, r.D)(n) ? [] : function(e, t) {
    let n = t.get(e);
    if (n) return n;
    let i = (0, r.G)(e, [], !1).filter(e => (0, r.m)(e) && "body" !== (0, r.A)(e)),
     o = null,
     l = "fixed" === (0, r.X)(e).position,
     a = l ? (0, r.J)(e) : e;
    for (;
     (0, r.m)(a) && !(0, r.Z)(a);) {
     let t = (0, r.X)(a),
      n = (0, r.e)(a);
     n || "fixed" !== t.position || (o = null), (l ? n || o : !(!n && "static" === t.position && o && ("absolute" === o.position || "fixed" === o.position) || (0, r.B)(a) && !n && function e(t, n) {
      let i = (0, r.J)(t);
      return !(i === n || !(0, r.m)(i) || (0, r.Z)(i)) && ("fixed" === (0, r.X)(i).position || e(i, n))
     }(e, a))) ? o = t : i = i.filter(e => e !== a), a = (0, r.J)(a)
    }
    return t.set(e, i), i
   }(n, this._c) : [].concat(i), o], s = d(n, a[0], l), u = s.top, f = s.right, c = s.bottom, p = s.left;
   for (let e = 1; e < a.length; e++) {
    let r = d(n, a[e], l);
    u = (0, t.y)(r.top, u), f = (0, t.u)(r.right, f), c = (0, t.u)(r.bottom, c), p = (0, t.y)(r.left, p)
   }
   return {
    width: f - p,
    height: c - u,
    x: p,
    y: u
   }
  },
  getOffsetParent: h,
  getElementRects: g,
  getClientRects: function(e) {
   return Array.from(e.getClientRects())
  },
  getDimensions: function(e) {
   let {
    width: t,
    height: n
   } = i(e);
   return {
    width: t,
    height: n
   }
  },
  getScale: l,
  isElement: r.m,
  isRTL: function(e) {
   return "rtl" === (0, r.X)(e).direction
  }
 };

 function v(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
 }
 let w = n.k,
  x = n.T,
  b = n.p,
  E = n.e,
  R = n.x,
  A = n.o,
  O = n.c,
  C = n.P,
  P = n.g,
  S = n.n,
  T = (e, t, r) => {
   let i = new Map,
    o = {
     platform: y,
     ...r
    },
    l = {
     ...o.platform,
     _c: i
    };
   return (0, n.A)(e, t, {
    ...o,
    platform: l
   })
  };
 e.s(["P", 0, C, "p", 0, b, "n", 0, function(e, n, i, l) {
  let a;
  void 0 === l && (l = {});
  let {
   ancestorScroll: s = !0,
   ancestorResize: f = !0,
   elementResize: c = "function" == typeof ResizeObserver,
   layoutShift: d = "function" == typeof IntersectionObserver,
   animationFrame: p = !1
  } = l, m = o(e), h = s || f ? [...m ? (0, r.G)(m) : [], ...n ? (0, r.G)(n) : []] : [];
  h.forEach(e => {
   s && e.addEventListener("scroll", i, {
    passive: !0
   }), f && e.addEventListener("resize", i)
  });
  let g = m && d ? function(e, n) {
    let i, o = null,
     l = (0, r.I)(e);

    function a() {
     var e;
     clearTimeout(i), null == (e = o) || e.disconnect(), o = null
    }
    return ! function r(s, u) {
     void 0 === s && (s = !1), void 0 === u && (u = 1), a();
     let f = e.getBoundingClientRect(),
      {
       left: c,
       top: d,
       width: p,
       height: m
      } = f;
     if (s || n(), !p || !m) return;
     let h = {
       rootMargin: -(0, t.w)(d) + "px " + -(0, t.w)(l.clientWidth - (c + p)) + "px " + -(0, t.w)(l.clientHeight - (d + m)) + "px " + -(0, t.w)(c) + "px",
       threshold: (0, t.y)(0, (0, t.u)(1, u)) || 1
      },
      g = !0;

     function y(t) {
      let n = t[0].intersectionRatio;
      if (n !== u) {
       if (!g) return r();
       n ? r(!1, n) : i = setTimeout(() => {
        r(!1, 1e-7)
       }, 1e3)
      }
      1 !== n || v(f, e.getBoundingClientRect()) || r(), g = !1
     }
     try {
      o = new IntersectionObserver(y, {
       ...h,
       root: l.ownerDocument
      })
     } catch (e) {
      o = new IntersectionObserver(y, h)
     }
     o.observe(e)
    }(!0), a
   }(m, i) : null,
   y = -1,
   w = null;
  c && (w = new ResizeObserver(e => {
   let [t] = e;
   t && t.target === m && w && n && (w.unobserve(n), cancelAnimationFrame(y), y = requestAnimationFrame(() => {
    var e;
    null == (e = w) || e.observe(n)
   })), i()
  }), m && !p && w.observe(m), n && w.observe(n));
  let x = p ? u(e) : null;
  return p && function t() {
   let n = u(e);
   x && !v(x, n) && i(), x = n, a = requestAnimationFrame(t)
  }(), i(), () => {
   var e;
   h.forEach(e => {
    s && e.removeEventListener("scroll", i), f && e.removeEventListener("resize", i)
   }), null == g || g(), null == (e = w) || e.disconnect(), w = null, p && cancelAnimationFrame(a)
  }
 }, "A", 0, T, "k", 0, w, "x", 0, R, "c", 0, O, "g", 0, P, "o", 0, S, "T", 0, x, "q", 0, y, "e", 0, E, "r", 0, A], 389542);
 var L = e.i(146524),
  N = e.i(971179),
  D = "u" > typeof document ? L.useLayoutEffect : function() {};

 function I(e, t) {
  let n, r, i;
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if ("function" == typeof e && e.toString() === t.toString()) return !0;
  if (e && t && "object" == typeof e) {
   if (Array.isArray(e)) {
    if ((n = e.length) !== t.length) return !1;
    for (r = n; 0 != r--;)
     if (!I(e[r], t[r])) return !1;
    return !0
   }
   if ((n = (i = Object.keys(e)).length) !== Object.keys(t).length) return !1;
   for (r = n; 0 != r--;)
    if (!({}).hasOwnProperty.call(t, i[r])) return !1;
   for (r = n; 0 != r--;) {
    let n = i[r];
    if (("_owner" !== n || !e.$$typeof) && !I(e[n], t[n])) return !1
   }
   return !0
  }
  return e != e && t != t
 }

 function j(e) {
  return "u" < typeof window ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
 }

 function M(e, t) {
  let n = j(e);
  return Math.round(t * n) / n
 }

 function $(e) {
  let t = L.useRef(e);
  return D(() => {
   t.current = e
  }), t
 }
 e.s(["P", 0, (e, t) => {
  let n = {
   name: "arrow",
   options: e,
   fn(t) {
    let {
     element: n,
     padding: r
    } = "function" == typeof e ? e(t) : e;
    return n && ({}).hasOwnProperty.call(n, "current") ? null != n.current ? C({
     element: n.current,
     padding: r
    }).fn(t) : {} : n ? C({
     element: n,
     padding: r
    }).fn(t) : {}
   }
  };
  return {
   name: n.name,
   fn: n.fn,
   options: [e, t]
  }
 }, "p", 0, (e, t) => {
  let n = b(e);
  return {
   name: n.name,
   fn: n.fn,
   options: [e, t]
  }
 }, "x", 0, (e, t) => {
  let n = R(e);
  return {
   name: n.name,
   fn: n.fn,
   options: [e, t]
  }
 }, "c", 0, (e, t) => {
  let n = O(e);
  return {
   name: n.name,
   fn: n.fn,
   options: [e, t]
  }
 }, "g", 0, (e, t) => {
  let n = P(e);
  return {
   name: n.name,
   fn: n.fn,
   options: [e, t]
  }
 }, "n", 0, (e, t) => ({
  fn: S(e).fn,
  options: [e, t]
 }), "T", 0, (e, t) => {
  let n = x(e);
  return {
   name: n.name,
   fn: n.fn,
   options: [e, t]
  }
 }, "e", 0, (e, t) => {
  let n = E(e);
  return {
   name: n.name,
   fn: n.fn,
   options: [e, t]
  }
 }, "o", 0, (e, t) => {
  let n = A(e);
  return {
   name: n.name,
   fn: n.fn,
   options: [e, t]
  }
 }, "E", 0, function(e) {
  void 0 === e && (e = {});
  let {
   placement: t = "bottom",
   strategy: n = "absolute",
   middleware: r = [],
   platform: i,
   elements: {
    reference: o,
    floating: l
   } = {},
   transform: a = !0,
   whileElementsMounted: s,
   open: u
  } = e, [f, c] = L.useState({
   x: 0,
   y: 0,
   strategy: n,
   placement: t,
   middlewareData: {},
   isPositioned: !1
  }), [d, p] = L.useState(r);
  I(d, r) || p(r);
  let [m, h] = L.useState(null), [g, y] = L.useState(null), v = L.useCallback(e => {
   e !== E.current && (E.current = e, h(e))
  }, []), w = L.useCallback(e => {
   e !== R.current && (R.current = e, y(e))
  }, []), x = o || m, b = l || g, E = L.useRef(null), R = L.useRef(null), A = L.useRef(f), O = null != s, C = $(s), P = $(i), S = $(u), W = L.useCallback(() => {
   if (!E.current || !R.current) return;
   let e = {
    placement: t,
    strategy: n,
    middleware: d
   };
   P.current && (e.platform = P.current), T(E.current, R.current, e).then(e => {
    let t = {
     ...e,
     isPositioned: !1 !== S.current
    };
    k.current && !I(A.current, t) && (A.current = t, N.flushSync(() => {
     c(t)
    }))
   })
  }, [d, t, n, P, S]);
  D(() => {
   !1 === u && A.current.isPositioned && (A.current.isPositioned = !1, c(e => ({
    ...e,
    isPositioned: !1
   })))
  }, [u]);
  let k = L.useRef(!1);
  D(() => (k.current = !0, () => {
   k.current = !1
  }), []), D(() => {
   if (x && (E.current = x), b && (R.current = b), x && b) {
    if (C.current) return C.current(x, b, W);
    W()
   }
  }, [x, b, W, C, O]);
  let F = L.useMemo(() => ({
    reference: E,
    floating: R,
    setReference: v,
    setFloating: w
   }), [v, w]),
   H = L.useMemo(() => ({
    reference: x,
    floating: b
   }), [x, b]),
   _ = L.useMemo(() => {
    let e = {
     position: n,
     left: 0,
     top: 0
    };
    if (!H.floating) return e;
    let t = M(H.floating, f.x),
     r = M(H.floating, f.y);
    return a ? {
     ...e,
     transform: "translate(" + t + "px, " + r + "px)",
     ...j(H.floating) >= 1.5 && {
      willChange: "transform"
     }
    } : {
     position: n,
     left: t,
     top: r
    }
   }, [n, a, H.floating, f.x, f.y]);
  return L.useMemo(() => ({
   ...f,
   update: W,
   refs: F,
   elements: H,
   floatingStyles: _
  }), [f, W, F, H, _])
 }], 970952)
}, 120102, e => {
 "use strict";
 let t;

 function n() {
  return "u" > typeof window
 }

 function r(e) {
  return l(e) ? (e.nodeName || "").toLowerCase() : "#document"
 }

 function i(e) {
  var t;
  return (null == e || null == (t = e.ownerDocument) ? void 0 : t.defaultView) || window
 }

 function o(e) {
  var t;
  return null == (t = (l(e) ? e.ownerDocument : e.document) || window.document) ? void 0 : t.documentElement
 }

 function l(e) {
  return !!n() && (e instanceof Node || e instanceof i(e).Node)
 }

 function a(e) {
  return !!n() && (e instanceof Element || e instanceof i(e).Element)
 }

 function s(e) {
  return !!n() && (e instanceof HTMLElement || e instanceof i(e).HTMLElement)
 }

 function u(e) {
  return !(!n() || "u" < typeof ShadowRoot) && (e instanceof ShadowRoot || e instanceof i(e).ShadowRoot)
 }

 function f(e) {
  let {
   overflow: t,
   overflowX: n,
   overflowY: r,
   display: i
  } = v(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && "inline" !== i && "contents" !== i
 }

 function c(e) {
  try {
   if (e.matches(":popover-open")) return !0
  } catch (e) {}
  try {
   return e.matches(":modal")
  } catch (e) {
   return !1
  }
 }
 let d = /transform|translate|scale|rotate|perspective|filter/,
  p = /paint|layout|strict|content/,
  m = e => !!e && "none" !== e;

 function h(e) {
  let t = a(e) ? v(e) : e;
  return m(t.transform) || m(t.translate) || m(t.scale) || m(t.rotate) || m(t.perspective) || !g() && (m(t.backdropFilter) || m(t.filter)) || d.test(t.willChange || "") || p.test(t.contain || "")
 }

 function g() {
  return null == t && (t = "u" > typeof CSS && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), t
 }

 function y(e) {
  return /^(html|body|#document)$/.test(r(e))
 }

 function v(e) {
  return i(e).getComputedStyle(e)
 }

 function w(e) {
  if ("html" === r(e)) return e;
  let t = e.assignedSlot || e.parentNode || u(e) && e.host || o(e);
  return u(t) ? t.host : t
 }

 function x(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
 }
 e.s(["X", 0, v, "f", 0, function(e) {
  let t = w(e);
  for (; s(t) && !y(t);) {
   if (h(t)) return t;
   if (c(t)) break;
   t = w(t)
  }
  return null
 }, "I", 0, o, "w", 0, x, "A", 0, r, "Q", 0, function(e) {
  return a(e) ? {
   scrollLeft: e.scrollLeft,
   scrollTop: e.scrollTop
  } : {
   scrollLeft: e.scrollX,
   scrollTop: e.scrollY
  }
 }, "G", 0, function e(t, n, r) {
  var o;
  void 0 === n && (n = []), void 0 === r && (r = !0);
  let l = function e(t) {
    let n = w(t);
    return y(n) ? t.ownerDocument ? t.ownerDocument.body : t.body : s(n) && f(n) ? n : e(n)
   }(t),
   a = l === (null == (o = t.ownerDocument) ? void 0 : o.body),
   u = i(l);
  if (!a) return n.concat(l, e(l, [], r));
  {
   let t = x(u);
   return n.concat(u, u.visualViewport || [], f(l) ? l : [], t && r ? e(t) : [])
  }
 }, "J", 0, w, "K", 0, i, "e", 0, h, "m", 0, a, "E", 0, s, "Z", 0, y, "t", 0, l, "B", 0, f, "R", 0, u, "S", 0, function(e) {
  return /^(table|td|th)$/.test(r(e))
 }, "D", 0, c, "i", 0, g])
}, 304916, 142830, e => {
 "use strict";
 let t = ["top", "right", "bottom", "left"],
  n = t.reduce((e, t) => e.concat(t, t + "-start", t + "-end"), []),
  r = Math.min,
  i = Math.max,
  o = Math.round,
  l = Math.floor,
  a = {
   left: "right",
   right: "left",
   bottom: "top",
   top: "bottom"
  };

 function s(e, t, n) {
  return i(e, r(t, n))
 }

 function u(e, t) {
  return "function" == typeof e ? e(t) : e
 }

 function f(e) {
  return e.split("-")[0]
 }

 function c(e) {
  return e.split("-")[1]
 }

 function d(e) {
  return "x" === e ? "y" : "x"
 }

 function p(e) {
  return "y" === e ? "height" : "width"
 }

 function m(e) {
  let t = e[0];
  return "t" === t || "b" === t ? "y" : "x"
 }

 function h(e) {
  return d(m(e))
 }

 function g(e, t, n) {
  void 0 === n && (n = !1);
  let r = c(e),
   i = h(e),
   o = p(i),
   l = "x" === i ? r === (n ? "end" : "start") ? "right" : "left" : "start" === r ? "bottom" : "top";
  return t.reference[o] > t.floating[o] && (l = A(l)), [l, A(l)]
 }

 function y(e) {
  let t = A(e);
  return [v(e), t, v(t)]
 }

 function v(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start")
 }
 let w = ["left", "right"],
  x = ["right", "left"],
  b = ["top", "bottom"],
  E = ["bottom", "top"];

 function R(e, t, n, r) {
  let i = c(e),
   o = function(e, t, n) {
    switch (e) {
     case "top":
     case "bottom":
      if (n) return t ? x : w;
      return t ? w : x;
     case "left":
     case "right":
      return t ? b : E;
     default:
      return []
    }
   }(f(e), "start" === n, r);
  return i && (o = o.map(e => e + "-" + i), t && (o = o.concat(o.map(v)))), o
 }

 function A(e) {
  let t = f(e);
  return a[t] + e.slice(t.length)
 }

 function O(e) {
  return "number" != typeof e ? {
   top: 0,
   right: 0,
   bottom: 0,
   left: 0,
   ...e
  } : {
   top: e,
   right: e,
   bottom: e,
   left: e
  }
 }

 function C(e) {
  let {
   x: t,
   y: n,
   width: r,
   height: i
  } = e;
  return {
   width: r,
   height: i,
   top: n,
   left: t,
   right: t + r,
   bottom: n + i,
   x: t,
   y: n
  }
 }

 function P(e, t, n) {
  let r, {
    reference: i,
    floating: o
   } = e,
   l = m(t),
   a = h(t),
   s = p(a),
   u = f(t),
   d = "y" === l,
   g = i.x + i.width / 2 - o.width / 2,
   y = i.y + i.height / 2 - o.height / 2,
   v = i[s] / 2 - o[s] / 2;
  switch (u) {
   case "top":
    r = {
     x: g,
     y: i.y - o.height
    };
    break;
   case "bottom":
    r = {
     x: g,
     y: i.y + i.height
    };
    break;
   case "right":
    r = {
     x: i.x + i.width,
     y: y
    };
    break;
   case "left":
    r = {
     x: i.x - o.width,
     y: y
    };
    break;
   default:
    r = {
     x: i.x,
     y: i.y
    }
  }
  switch (c(t)) {
   case "start":
    r[a] -= v * (n && d ? -1 : 1);
    break;
   case "end":
    r[a] += v * (n && d ? -1 : 1)
  }
  return r
 }
 async function S(e, t) {
  var n;
  void 0 === t && (t = {});
  let {
   x: r,
   y: i,
   platform: o,
   rects: l,
   elements: a,
   strategy: s
  } = e, {
   boundary: f = "clippingAncestors",
   rootBoundary: c = "viewport",
   elementContext: d = "floating",
   altBoundary: p = !1,
   padding: m = 0
  } = u(t, e), h = O(m), g = a[p ? "floating" === d ? "reference" : "floating" : d], y = C(await o.getClippingRect({
   element: null == (n = await (null == o.isElement ? void 0 : o.isElement(g))) || n ? g : g.contextElement || await (null == o.getDocumentElement ? void 0 : o.getDocumentElement(a.floating)),
   boundary: f,
   rootBoundary: c,
   strategy: s
  })), v = "floating" === d ? {
   x: r,
   y: i,
   width: l.floating.width,
   height: l.floating.height
  } : l.reference, w = await (null == o.getOffsetParent ? void 0 : o.getOffsetParent(a.floating)), x = await (null == o.isElement ? void 0 : o.isElement(w)) && await (null == o.getScale ? void 0 : o.getScale(w)) || {
   x: 1,
   y: 1
  }, b = C(o.convertOffsetParentRelativeRectToViewportRelativeRect ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
   elements: a,
   rect: v,
   offsetParent: w,
   strategy: s
  }) : v);
  return {
   top: (y.top - b.top + h.top) / x.y,
   bottom: (b.bottom - y.bottom + h.bottom) / x.y,
   left: (y.left - b.left + h.left) / x.x,
   right: (b.right - y.right + h.right) / x.x
  }
 }
 e.s(["O", 0, s, "I", 0, e => ({
  x: e,
  y: e
 }), "h", 0, u, "w", 0, l, "R", 0, c, "i", 0, h, "N", 0, g, "T", 0, p, "P", 0, y, "o", 0, v, "J", 0, d, "K", 0, R, "t", 0, A, "j", 0, O, "m", 0, f, "$", 0, m, "y", 0, i, "u", 0, r, "Z", 0, n, "_", 0, C, "H", 0, o, "M", 0, t], 304916);
 let T = async (e, t, n) => {
  let {
   placement: r = "bottom",
   strategy: i = "absolute",
   middleware: o = [],
   platform: l
  } = n, a = l.detectOverflow ? l : {
   ...l,
   detectOverflow: S
  }, s = await (null == l.isRTL ? void 0 : l.isRTL(t)), u = await l.getElementRects({
   reference: e,
   floating: t,
   strategy: i
  }), {
   x: f,
   y: c
  } = P(u, r, s), d = r, p = 0, m = {};
  for (let n = 0; n < o.length; n++) {
   let h = o[n];
   if (!h) continue;
   let {
    name: g,
    fn: y
   } = h, {
    x: v,
    y: w,
    data: x,
    reset: b
   } = await y({
    x: f,
    y: c,
    initialPlacement: r,
    placement: d,
    strategy: i,
    middlewareData: m,
    rects: u,
    platform: a,
    elements: {
     reference: e,
     floating: t
    }
   });
   f = null != v ? v : f, c = null != w ? w : c, m[g] = {
    ...m[g],
    ...x
   }, b && p < 50 && (p++, "object" == typeof b && (b.placement && (d = b.placement), b.rects && (u = !0 === b.rects ? await l.getElementRects({
    reference: e,
    floating: t,
    strategy: i
   }) : b.rects), {
    x: f,
    y: c
   } = P(u, d, s)), n = -1)
  }
  return {
   x: f,
   y: c,
   placement: d,
   strategy: i,
   middlewareData: m
  }
 };

 function L(e, t) {
  return {
   top: e.top - t.height,
   right: e.right - t.width,
   bottom: e.bottom - t.height,
   left: e.left - t.width
  }
 }

 function N(e) {
  return t.some(t => e[t] >= 0)
 }

 function D(e) {
  let t = r(...e.map(e => e.left)),
   n = r(...e.map(e => e.top));
  return {
   x: t,
   y: n,
   width: i(...e.map(e => e.right)) - t,
   height: i(...e.map(e => e.bottom)) - n
  }
 }
 let I = new Set(["left", "top"]);
 async function j(e, t) {
  let {
   placement: n,
   platform: r,
   elements: i
  } = e, o = await (null == r.isRTL ? void 0 : r.isRTL(i.floating)), l = f(n), a = c(n), s = "y" === m(n), d = I.has(l) ? -1 : 1, p = o && s ? -1 : 1, h = u(t, e), {
   mainAxis: g,
   crossAxis: y,
   alignmentAxis: v
  } = "number" == typeof h ? {
   mainAxis: h,
   crossAxis: 0,
   alignmentAxis: null
  } : {
   mainAxis: h.mainAxis || 0,
   crossAxis: h.crossAxis || 0,
   alignmentAxis: h.alignmentAxis
  };
  return a && "number" == typeof v && (y = "end" === a ? -1 * v : v), s ? {
   x: y * p,
   y: g * d
  } : {
   x: g * d,
   y: y * p
  }
 }
 e.s(["P", 0, e => ({
  name: "arrow",
  options: e,
  async fn(t) {
   let {
    x: n,
    y: i,
    placement: o,
    rects: l,
    platform: a,
    elements: f,
    middlewareData: d
   } = t, {
    element: m,
    padding: g = 0
   } = u(e, t) || {};
   if (null == m) return {};
   let y = O(g),
    v = {
     x: n,
     y: i
    },
    w = h(o),
    x = p(w),
    b = await a.getDimensions(m),
    E = "y" === w,
    R = E ? "clientHeight" : "clientWidth",
    A = l.reference[x] + l.reference[w] - v[w] - l.floating[x],
    C = v[w] - l.reference[w],
    P = await (null == a.getOffsetParent ? void 0 : a.getOffsetParent(m)),
    S = P ? P[R] : 0;
   S && await (null == a.isElement ? void 0 : a.isElement(P)) || (S = f.floating[R] || l.floating[x]);
   let T = S / 2 - b[x] / 2 - 1,
    L = r(y[E ? "top" : "left"], T),
    N = r(y[E ? "bottom" : "right"], T),
    D = S - b[x] - N,
    I = S / 2 - b[x] / 2 + (A / 2 - C / 2),
    j = s(L, I, D),
    M = !d.arrow && null != c(o) && I !== j && l.reference[x] / 2 - (I < L ? L : N) - b[x] / 2 < 0,
    $ = M ? I < L ? I - L : I - D : 0;
   return {
    [w]: v[w] + $,
    data: {
     [w]: j,
     centerOffset: I - j - $,
     ...M && {
      alignmentOffset: $
     }
    },
    reset: M
   }
  }
 }), "p", 0, function(e) {
  return void 0 === e && (e = {}), {
   name: "autoPlacement",
   options: e,
   async fn(t) {
    var r, i, o, l;
    let {
     rects: a,
     middlewareData: s,
     placement: d,
     platform: p,
     elements: m
    } = t, {
     crossAxis: h = !1,
     alignment: y,
     allowedPlacements: w = n,
     autoAlignment: x = !0,
     ...b
    } = u(e, t), E = void 0 !== y || w === n ? ((l = y || null) ? [...w.filter(e => c(e) === l), ...w.filter(e => c(e) !== l)] : w.filter(e => f(e) === e)).filter(e => !l || c(e) === l || !!x && v(e) !== e) : w, R = await p.detectOverflow(t, b), A = (null == (r = s.autoPlacement) ? void 0 : r.index) || 0, O = E[A];
    if (null == O) return {};
    let C = g(O, a, await (null == p.isRTL ? void 0 : p.isRTL(m.floating)));
    if (d !== O) return {
     reset: {
      placement: E[0]
     }
    };
    let P = [R[f(O)], R[C[0]], R[C[1]]],
     S = [...(null == (i = s.autoPlacement) ? void 0 : i.overflows) || [], {
      placement: O,
      overflows: P
     }],
     T = E[A + 1];
    if (T) return {
     data: {
      index: A + 1,
      overflows: S
     },
     reset: {
      placement: T
     }
    };
    let L = S.map(e => {
      let t = c(e.placement);
      return [e.placement, t && h ? e.overflows.slice(0, 2).reduce((e, t) => e + t, 0) : e.overflows[0], e.overflows]
     }).sort((e, t) => e[1] - t[1]),
     N = (null == (o = L.filter(e => e[2].slice(0, c(e[0]) ? 2 : 3).every(e => e <= 0))[0]) ? void 0 : o[0]) || L[0][0];
    return N !== d ? {
     data: {
      index: A + 1,
      overflows: S
     },
     reset: {
      placement: N
     }
    } : {}
   }
  }
 }, "A", 0, T, "k", 0, S, "x", 0, function(e) {
  return void 0 === e && (e = {}), {
   name: "flip",
   options: e,
   async fn(t) {
    var n, r, i, o, l;
    let {
     placement: a,
     middlewareData: s,
     rects: c,
     initialPlacement: d,
     platform: p,
     elements: h
    } = t, {
     mainAxis: v = !0,
     crossAxis: w = !0,
     fallbackPlacements: x,
     fallbackStrategy: b = "bestFit",
     fallbackAxisSideDirection: E = "none",
     flipAlignment: O = !0,
     ...C
    } = u(e, t);
    if (null != (n = s.arrow) && n.alignmentOffset) return {};
    let P = f(a),
     S = m(d),
     T = f(d) === d,
     L = await (null == p.isRTL ? void 0 : p.isRTL(h.floating)),
     N = x || (T || !O ? [A(d)] : y(d)),
     D = "none" !== E;
    !x && D && N.push(...R(d, O, E, L));
    let I = [d, ...N],
     j = await p.detectOverflow(t, C),
     M = [],
     $ = (null == (r = s.flip) ? void 0 : r.overflows) || [];
    if (v && M.push(j[P]), w) {
     let e = g(a, c, L);
     M.push(j[e[0]], j[e[1]])
    }
    if ($ = [...$, {
      placement: a,
      overflows: M
     }], !M.every(e => e <= 0)) {
     let e = ((null == (i = s.flip) ? void 0 : i.index) || 0) + 1,
      t = I[e];
     if (t && ("alignment" !== w || S === m(t) || $.every(e => m(e.placement) !== S || e.overflows[0] > 0))) return {
      data: {
       index: e,
       overflows: $
      },
      reset: {
       placement: t
      }
     };
     let n = null == (o = $.filter(e => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]) ? void 0 : o.placement;
     if (!n) switch (b) {
      case "bestFit": {
       let e = null == (l = $.filter(e => {
        if (D) {
         let t = m(e.placement);
         return t === S || "y" === t
        }
        return !0
       }).map(e => [e.placement, e.overflows.filter(e => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]) ? void 0 : l[0];
       e && (n = e);
       break
      }
      case "initialPlacement":
       n = d
     }
     if (a !== n) return {
      reset: {
       placement: n
      }
     }
    }
    return {}
   }
  }
 }, "c", 0, function(e) {
  return void 0 === e && (e = {}), {
   name: "hide",
   options: e,
   async fn(t) {
    let {
     rects: n,
     platform: r
    } = t, {
     strategy: i = "referenceHidden",
     ...o
    } = u(e, t);
    switch (i) {
     case "referenceHidden": {
      let e = L(await r.detectOverflow(t, {
       ...o,
       elementContext: "reference"
      }), n.reference);
      return {
       data: {
        referenceHiddenOffsets: e,
        referenceHidden: N(e)
       }
      }
     }
     case "escaped": {
      let e = L(await r.detectOverflow(t, {
       ...o,
       altBoundary: !0
      }), n.floating);
      return {
       data: {
        escapedOffsets: e,
        escaped: N(e)
       }
      }
     }
     default:
      return {}
    }
   }
  }
 }, "g", 0, function(e) {
  return void 0 === e && (e = {}), {
   name: "inline",
   options: e,
   async fn(t) {
    let {
     placement: n,
     elements: o,
     rects: l,
     platform: a,
     strategy: s
    } = t, {
     padding: c = 2,
     x: d,
     y: p
    } = u(e, t), h = Array.from(await (null == a.getClientRects ? void 0 : a.getClientRects(o.reference)) || []), g = function(e) {
     let t = e.slice().sort((e, t) => e.y - t.y),
      n = [],
      r = null;
     for (let e = 0; e < t.length; e++) {
      let i = t[e];
      !r || i.y - r.y > r.height / 2 ? n.push([i]) : n[n.length - 1].push(i), r = i
     }
     return n.map(e => C(D(e)))
    }(h), y = C(D(h)), v = O(c), w = await a.getElementRects({
     reference: {
      getBoundingClientRect: function() {
       if (2 === g.length && g[0].left > g[1].right && null != d && null != p) return g.find(e => d > e.left - v.left && d < e.right + v.right && p > e.top - v.top && p < e.bottom + v.bottom) || y;
       if (g.length >= 2) {
        if ("y" === m(n)) {
         let e = g[0],
          t = g[g.length - 1],
          r = "top" === f(n),
          i = e.top,
          o = t.bottom,
          l = r ? e.left : t.left,
          a = r ? e.right : t.right;
         return {
          top: i,
          bottom: o,
          left: l,
          right: a,
          width: a - l,
          height: o - i,
          x: l,
          y: i
         }
        }
        let e = "left" === f(n),
         t = i(...g.map(e => e.right)),
         o = r(...g.map(e => e.left)),
         l = g.filter(n => e ? n.left === o : n.right === t),
         a = l[0].top,
         s = l[l.length - 1].bottom;
        return {
         top: a,
         bottom: s,
         left: o,
         right: t,
         width: t - o,
         height: s - a,
         x: o,
         y: a
        }
       }
       return y
      }
     },
     floating: o.floating,
     strategy: s
    });
    return l.reference.x !== w.reference.x || l.reference.y !== w.reference.y || l.reference.width !== w.reference.width || l.reference.height !== w.reference.height ? {
     reset: {
      rects: w
     }
    } : {}
   }
  }
 }, "n", 0, function(e) {
  return void 0 === e && (e = {}), {
   options: e,
   fn(t) {
    let {
     x: n,
     y: r,
     placement: i,
     rects: o,
     middlewareData: l
    } = t, {
     offset: a = 0,
     mainAxis: s = !0,
     crossAxis: c = !0
    } = u(e, t), p = {
     x: n,
     y: r
    }, h = m(i), g = d(h), y = p[g], v = p[h], w = u(a, t), x = "number" == typeof w ? {
     mainAxis: w,
     crossAxis: 0
    } : {
     mainAxis: 0,
     crossAxis: 0,
     ...w
    };
    if (s) {
     let e = "y" === g ? "height" : "width",
      t = o.reference[g] - o.floating[e] + x.mainAxis,
      n = o.reference[g] + o.reference[e] - x.mainAxis;
     y < t ? y = t : y > n && (y = n)
    }
    if (c) {
     var b, E;
     let e = "y" === g ? "width" : "height",
      t = I.has(f(i)),
      n = o.reference[h] - o.floating[e] + (t && (null == (b = l.offset) ? void 0 : b[h]) || 0) + (t ? 0 : x.crossAxis),
      r = o.reference[h] + o.reference[e] + (t ? 0 : (null == (E = l.offset) ? void 0 : E[h]) || 0) - (t ? x.crossAxis : 0);
     v < n ? v = n : v > r && (v = r)
    }
    return {
     [g]: y,
     [h]: v
    }
   }
  }
 }, "T", 0, function(e) {
  return void 0 === e && (e = 0), {
   name: "offset",
   options: e,
   async fn(t) {
    var n, r;
    let {
     x: i,
     y: o,
     placement: l,
     middlewareData: a
    } = t, s = await j(t, e);
    return l === (null == (n = a.offset) ? void 0 : n.placement) && null != (r = a.arrow) && r.alignmentOffset ? {} : {
     x: i + s.x,
     y: o + s.y,
     data: {
      ...s,
      placement: l
     }
    }
   }
  }
 }, "e", 0, function(e) {
  return void 0 === e && (e = {}), {
   name: "shift",
   options: e,
   async fn(t) {
    let {
     x: n,
     y: r,
     placement: i,
     platform: o
    } = t, {
     mainAxis: l = !0,
     crossAxis: a = !1,
     limiter: c = {
      fn: e => {
       let {
        x: t,
        y: n
       } = e;
       return {
        x: t,
        y: n
       }
      }
     },
     ...p
    } = u(e, t), h = {
     x: n,
     y: r
    }, g = await o.detectOverflow(t, p), y = m(f(i)), v = d(y), w = h[v], x = h[y];
    if (l) {
     let e = "y" === v ? "top" : "left",
      t = "y" === v ? "bottom" : "right",
      n = w + g[e],
      r = w - g[t];
     w = s(n, w, r)
    }
    if (a) {
     let e = "y" === y ? "top" : "left",
      t = "y" === y ? "bottom" : "right",
      n = x + g[e],
      r = x - g[t];
     x = s(n, x, r)
    }
    let b = c.fn({
     ...t,
     [v]: w,
     [y]: x
    });
    return {
     ...b,
     data: {
      x: b.x - n,
      y: b.y - r,
      enabled: {
       [v]: l,
       [y]: a
      }
     }
    }
   }
  }
 }, "o", 0, function(e) {
  return void 0 === e && (e = {}), {
   name: "size",
   options: e,
   async fn(t) {
    var n, o;
    let l, a, {
      placement: s,
      rects: d,
      platform: p,
      elements: h
     } = t,
     {
      apply: g = () => {},
      ...y
     } = u(e, t),
     v = await p.detectOverflow(t, y),
     w = f(s),
     x = c(s),
     b = "y" === m(s),
     {
      width: E,
      height: R
     } = d.floating;
    "top" === w || "bottom" === w ? (l = w, a = x === (await (null == p.isRTL ? void 0 : p.isRTL(h.floating)) ? "start" : "end") ? "left" : "right") : (a = w, l = "end" === x ? "top" : "bottom");
    let A = R - v.top - v.bottom,
     O = E - v.left - v.right,
     C = r(R - v[l], A),
     P = r(E - v[a], O),
     S = !t.middlewareData.shift,
     T = C,
     L = P;
    if (null != (n = t.middlewareData.shift) && n.enabled.x && (L = O), null != (o = t.middlewareData.shift) && o.enabled.y && (T = A), S && !x) {
     let e = i(v.left, 0),
      t = i(v.right, 0),
      n = i(v.top, 0),
      r = i(v.bottom, 0);
     b ? L = E - 2 * (0 !== e || 0 !== t ? e + t : i(v.left, v.right)) : T = R - 2 * (0 !== n || 0 !== r ? n + r : i(v.top, v.bottom))
    }
    await g({
     ...t,
     availableWidth: L,
     availableHeight: T
    });
    let N = await p.getDimensions(h.floating);
    return E !== N.width || R !== N.height ? {
     reset: {
      rects: !0
     }
    } : {}
   }
  }
 }], 142830)
}, 742598, e => {
 "use strict";
 var t = e.i(146524),
  n = e.i(888009);
 e.s(["e", 0, function(e, r) {
  let i = t.createContext(r),
   o = e => {
    let {
     children: r,
     ...o
    } = e, l = t.useMemo(() => o, Object.values(o));
    return (0, n.jsx)(i.Provider, {
     value: l,
     children: r
    })
   };
  return o.displayName = e + "Provider", [o, function(n) {
   let o = t.useContext(i);
   if (o) return o;
   if (void 0 !== r) return r;
   throw Error(`\`${n}\` must be used within \`${e}\``)
  }]
 }, "c", 0, function(e, r = []) {
  let i = [],
   o = () => {
    let n = i.map(e => t.createContext(e));
    return function(r) {
     let i = r?.[e] || n;
     return t.useMemo(() => ({
      [`__scope${e}`]: {
       ...r,
       [e]: i
      }
     }), [r, i])
    }
   };
  return o.scopeName = e, [function(r, o) {
   let l = t.createContext(o),
    a = i.length;
   i = [...i, o];
   let s = r => {
    let {
     scope: i,
     children: o,
     ...s
    } = r, u = i?.[e]?.[a] || l, f = t.useMemo(() => s, Object.values(s));
    return (0, n.jsx)(u.Provider, {
     value: f,
     children: o
    })
   };
   return s.displayName = r + "Provider", [s, function(n, i) {
    let s = i?.[e]?.[a] || l,
     u = t.useContext(s);
    if (u) return u;
    if (void 0 !== o) return o;
    throw Error(`\`${n}\` must be used within \`${r}\``)
   }]
  }, function(...e) {
   let n = e[0];
   if (1 === e.length) return n;
   let r = () => {
    let r = e.map(e => ({
     useScope: e(),
     scopeName: e.scopeName
    }));
    return function(e) {
     let i = r.reduce((t, {
      useScope: n,
      scopeName: r
     }) => {
      let i = n(e)[`__scope${r}`];
      return {
       ...t,
       ...i
      }
     }, {});
     return t.useMemo(() => ({
      [`__scope${n.scopeName}`]: i
     }), [i])
    }
   };
   return r.scopeName = n.scopeName, r
  }(o, ...r)]
 }])
}, 341179, 225472, e => {
 "use strict";
 var t, n = e.i(146524),
  r = e.i(119836),
  i = e.i(179086),
  o = e.i(353589),
  l = e.i(658160),
  a = e.i(888009),
  s = "dismissableLayer.update",
  u = n.createContext({
   layers: new Set,
   layersWithOutsidePointerEventsDisabled: new Set,
   branches: new Set
  }),
  f = n.forwardRef((e, f) => {
   let {
    disableOutsidePointerEvents: c = !1,
    onEscapeKeyDown: m,
    onPointerDownOutside: h,
    onFocusOutside: g,
    onInteractOutside: y,
    onDismiss: v,
    ...w
   } = e, x = n.useContext(u), [b, E] = n.useState(null), R = b?.ownerDocument ?? globalThis?.document, [, A] = n.useState({}), O = (0, o.j)(f, e => E(e)), C = Array.from(x.layers), [P] = [...x.layersWithOutsidePointerEventsDisabled].slice(-1), S = C.indexOf(P), T = b ? C.indexOf(b) : -1, L = x.layersWithOutsidePointerEventsDisabled.size > 0, N = T >= S, D = function(e, t = globalThis?.document) {
    let r = (0, l.f)(e),
     i = n.useRef(!1),
     o = n.useRef(() => {});
    return n.useEffect(() => {
     let e = e => {
       if (e.target && !i.current) {
        let n = function() {
          p("dismissableLayer.pointerDownOutside", r, i, {
           discrete: !0
          })
         },
         i = {
          originalEvent: e
         };
        "touch" === e.pointerType ? (t.removeEventListener("click", o.current), o.current = n, t.addEventListener("click", o.current, {
         once: !0
        })) : n()
       } else t.removeEventListener("click", o.current);
       i.current = !1
      },
      n = window.setTimeout(() => {
       t.addEventListener("pointerdown", e)
      }, 0);
     return () => {
      window.clearTimeout(n), t.removeEventListener("pointerdown", e), t.removeEventListener("click", o.current)
     }
    }, [t, r]), {
     onPointerDownCapture: () => i.current = !0
    }
   }(e => {
    let t = e.target,
     n = [...x.branches].some(e => e.contains(t));
    N && !n && (h?.(e), y?.(e), e.defaultPrevented || v?.())
   }, R), I = function(e, t = globalThis?.document) {
    let r = (0, l.f)(e),
     i = n.useRef(!1);
    return n.useEffect(() => {
     let e = e => {
      e.target && !i.current && p("dismissableLayer.focusOutside", r, {
       originalEvent: e
      }, {
       discrete: !1
      })
     };
     return t.addEventListener("focusin", e), () => t.removeEventListener("focusin", e)
    }, [t, r]), {
     onFocusCapture: () => i.current = !0,
     onBlurCapture: () => i.current = !1
    }
   }(e => {
    let t = e.target;
    ![...x.branches].some(e => e.contains(t)) && (g?.(e), y?.(e), e.defaultPrevented || v?.())
   }, R);
   return ! function(e, t = globalThis?.document) {
    let r = (0, l.f)(e);
    n.useEffect(() => {
     let e = e => {
      "Escape" === e.key && r(e)
     };
     return t.addEventListener("keydown", e, {
      capture: !0
     }), () => t.removeEventListener("keydown", e, {
      capture: !0
     })
    }, [r, t])
   }(e => {
    T === x.layers.size - 1 && (m?.(e), !e.defaultPrevented && v && (e.preventDefault(), v()))
   }, R), n.useEffect(() => {
    if (b) return c && (0 === x.layersWithOutsidePointerEventsDisabled.size && (t = R.body.style.pointerEvents, R.body.style.pointerEvents = "none"), x.layersWithOutsidePointerEventsDisabled.add(b)), x.layers.add(b), d(), () => {
     c && 1 === x.layersWithOutsidePointerEventsDisabled.size && (R.body.style.pointerEvents = t)
    }
   }, [b, R, c, x]), n.useEffect(() => () => {
    b && (x.layers.delete(b), x.layersWithOutsidePointerEventsDisabled.delete(b), d())
   }, [b, x]), n.useEffect(() => {
    let e = () => A({});
    return document.addEventListener(s, e), () => document.removeEventListener(s, e)
   }, []), (0, a.jsx)(i.V.div, {
    ...w,
    ref: O,
    style: {
     pointerEvents: L ? N ? "auto" : "none" : void 0,
     ...e.style
    },
    onFocusCapture: (0, r.f)(e.onFocusCapture, I.onFocusCapture),
    onBlurCapture: (0, r.f)(e.onBlurCapture, I.onBlurCapture),
    onPointerDownCapture: (0, r.f)(e.onPointerDownCapture, D.onPointerDownCapture)
   })
  });
 f.displayName = "DismissableLayer";
 var c = n.forwardRef((e, t) => {
  let r = n.useContext(u),
   l = n.useRef(null),
   s = (0, o.j)(t, l);
  return n.useEffect(() => {
   let e = l.current;
   if (e) return r.branches.add(e), () => {
    r.branches.delete(e)
   }
  }, [r.branches]), (0, a.jsx)(i.V.div, {
   ...e,
   ref: s
  })
 });

 function d() {
  let e = new CustomEvent(s);
  document.dispatchEvent(e)
 }

 function p(e, t, n, {
  discrete: r
 }) {
  let o = n.originalEvent.target,
   l = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
   });
  t && o.addEventListener(e, t, {
   once: !0
  }), r ? (0, i.u)(o, l) : o.dispatchEvent(l)
 }
 c.displayName = "DismissableLayerBranch", e.s(["L", 0, c, "V", 0, f, "F", 0, f], 341179);
 var m = e.i(971179),
  h = e.i(526077),
  g = n.forwardRef((e, t) => {
   let {
    container: r,
    ...o
   } = e, [l, s] = n.useState(!1);
   (0, h.f)(() => s(!0), []);
   let u = r || l && globalThis?.document?.body;
   return u ? m.default.createPortal((0, a.jsx)(i.V.div, {
    ...o,
    ref: t
   }), u) : null
  });
 g.displayName = "Portal", e.s(["f", 0, g], 225472)
}, 592932, 577228, e => {
 "use strict";
 var t = e.i(146524),
  n = e.i(526077),
  r = t[" useId ".trim().toString()] || (() => void 0),
  i = 0;
 e.s(["f", 0, function(e) {
  let [o, l] = t.useState(r());
  return (0, n.f)(() => {
   e || l(e => e ?? String(i++))
  }, [e]), e || (o ? `radix-${o}` : "")
 }], 592932);
 var o = e.i(970952),
  l = e.i(389542),
  a = e.i(179086),
  s = e.i(888009),
  u = t.forwardRef((e, t) => {
   let {
    children: n,
    width: r = 10,
    height: i = 5,
    ...o
   } = e;
   return (0, s.jsx)(a.V.svg, {
    ...o,
    ref: t,
    width: r,
    height: i,
    viewBox: "0 0 30 10",
    preserveAspectRatio: "none",
    children: e.asChild ? n : (0, s.jsx)("polygon", {
     points: "0,0 30,0 15,10"
    })
   })
  });
 u.displayName = "Arrow";
 var f = e.i(353589),
  c = e.i(742598),
  d = e.i(658160),
  p = e.i(760593),
  m = "Popper",
  [h, g] = (0, c.c)(m),
  [y, v] = h(m),
  w = e => {
   let {
    __scopePopper: n,
    children: r
   } = e, [i, o] = t.useState(null);
   return (0, s.jsx)(y, {
    scope: n,
    anchor: i,
    onAnchorChange: o,
    children: r
   })
  };
 w.displayName = m;
 var x = "PopperAnchor",
  b = t.forwardRef((e, n) => {
   let {
    __scopePopper: r,
    virtualRef: i,
    ...o
   } = e, l = v(x, r), u = t.useRef(null), c = (0, f.j)(n, u), d = t.useRef(null);
   return t.useEffect(() => {
    let e = d.current;
    d.current = i?.current || u.current, e !== d.current && l.onAnchorChange(d.current)
   }), i ? null : (0, s.jsx)(a.V.div, {
    ...o,
    ref: c
   })
  });
 b.displayName = x;
 var E = "PopperContent",
  [R, A] = h(E),
  O = t.forwardRef((e, r) => {
   let {
    __scopePopper: i,
    side: u = "bottom",
    sideOffset: c = 0,
    align: m = "center",
    alignOffset: h = 0,
    arrowPadding: g = 0,
    avoidCollisions: y = !0,
    collisionBoundary: w = [],
    collisionPadding: x = 0,
    sticky: b = "partial",
    hideWhenDetached: A = !1,
    updatePositionStrategy: O = "optimized",
    onPlaced: C,
    ...P
   } = e, S = v(E, i), [D, I] = t.useState(null), j = (0, f.j)(r, e => I(e)), [M, $] = t.useState(null), W = (0, p.f)(M), k = W?.width ?? 0, F = W?.height ?? 0, H = "number" == typeof x ? x : {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    ...x
   }, _ = Array.isArray(w) ? w : [w], B = _.length > 0, V = {
    padding: H,
    boundary: _.filter(T),
    altBoundary: B
   }, {
    refs: z,
    floatingStyles: X,
    placement: U,
    isPositioned: K,
    middlewareData: J
   } = (0, o.E)({
    strategy: "fixed",
    placement: u + ("center" !== m ? "-" + m : ""),
    whileElementsMounted: (...e) => (0, l.n)(...e, {
     animationFrame: "always" === O
    }),
    elements: {
     reference: S.anchor
    },
    middleware: [(0, o.T)({
     mainAxis: c + F,
     alignmentAxis: h
    }), y && (0, o.e)({
     mainAxis: !0,
     crossAxis: !1,
     limiter: "partial" === b ? (0, o.n)() : void 0,
     ...V
    }), y && (0, o.x)({
     ...V
    }), (0, o.o)({
     ...V,
     apply: ({
      elements: e,
      rects: t,
      availableWidth: n,
      availableHeight: r
     }) => {
      let {
       width: i,
       height: o
      } = t.reference, l = e.floating.style;
      l.setProperty("--radix-popper-available-width", `${n}px`), l.setProperty("--radix-popper-available-height", `${r}px`), l.setProperty("--radix-popper-anchor-width", `${i}px`), l.setProperty("--radix-popper-anchor-height", `${o}px`)
     }
    }), M && (0, o.P)({
     element: M,
     padding: g
    }), L({
     arrowWidth: k,
     arrowHeight: F
    }), A && (0, o.c)({
     strategy: "referenceHidden",
     ...V
    })]
   }), [Z, Q] = N(U), Y = (0, d.f)(C);
   (0, n.f)(() => {
    K && Y?.()
   }, [K, Y]);
   let G = J.arrow?.x,
    q = J.arrow?.y,
    ee = J.arrow?.centerOffset !== 0,
    [et, en] = t.useState();
   return (0, n.f)(() => {
    D && en(window.getComputedStyle(D).zIndex)
   }, [D]), (0, s.jsx)("div", {
    ref: z.setFloating,
    "data-radix-popper-content-wrapper": "",
    style: {
     ...X,
     transform: K ? X.transform : "translate(0, -200%)",
     minWidth: "max-content",
     zIndex: et,
     "--radix-popper-transform-origin": [J.transformOrigin?.x, J.transformOrigin?.y].join(" "),
     ...J.hide?.referenceHidden && {
      visibility: "hidden",
      pointerEvents: "none"
     }
    },
    dir: e.dir,
    children: (0, s.jsx)(R, {
     scope: i,
     placedSide: Z,
     onArrowChange: $,
     arrowX: G,
     arrowY: q,
     shouldHideArrow: ee,
     children: (0, s.jsx)(a.V.div, {
      "data-side": Z,
      "data-align": Q,
      ...P,
      ref: j,
      style: {
       ...P.style,
       animation: K ? void 0 : "none"
      }
     })
    })
   })
  });
 O.displayName = E;
 var C = "PopperArrow",
  P = {
   top: "bottom",
   right: "left",
   bottom: "top",
   left: "right"
  },
  S = t.forwardRef(function(e, t) {
   let {
    __scopePopper: n,
    ...r
   } = e, i = A(C, n), o = P[i.placedSide];
   return (0, s.jsx)("span", {
    ref: i.onArrowChange,
    style: {
     position: "absolute",
     left: i.arrowX,
     top: i.arrowY,
     [o]: 0,
     transformOrigin: {
      top: "",
      right: "0 0",
      bottom: "center 0",
      left: "100% 0"
     } [i.placedSide],
     transform: {
      top: "translateY(100%)",
      right: "translateY(50%) rotate(90deg) translateX(-50%)",
      bottom: "rotate(180deg)",
      left: "translateY(50%) rotate(-90deg) translateX(50%)"
     } [i.placedSide],
     visibility: i.shouldHideArrow ? "hidden" : void 0
    },
    children: (0, s.jsx)(u, {
     ...r,
     ref: t,
     style: {
      ...r.style,
      display: "block"
     }
    })
   })
  });

 function T(e) {
  return null !== e
 }
 S.displayName = C;
 var L = e => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
   let {
    placement: n,
    rects: r,
    middlewareData: i
   } = t, o = i.arrow?.centerOffset !== 0, l = o ? 0 : e.arrowWidth, a = o ? 0 : e.arrowHeight, [s, u] = N(n), f = {
    start: "0%",
    center: "50%",
    end: "100%"
   } [u], c = (i.arrow?.x ?? 0) + l / 2, d = (i.arrow?.y ?? 0) + a / 2, p = "", m = "";
   return "bottom" === s ? (p = o ? f : `${c}px`, m = `${-a}px`) : "top" === s ? (p = o ? f : `${c}px`, m = `${r.floating.height+a}px`) : "right" === s ? (p = `${-a}px`, m = o ? f : `${d}px`) : "left" === s && (p = `${r.floating.width+a}px`, m = o ? f : `${d}px`), {
    data: {
     x: p,
     y: m
    }
   }
  }
 });

 function N(e) {
  let [t, n = "center"] = e.split("-");
  return [t, n]
 }
 e.s(["g", 0, b, "j", 0, S, "c", 0, O, "F", 0, w, "y", 0, g], 577228)
}, 669439, e => {
 "use strict";
 var t = e.i(146524),
  n = e.i(353589),
  r = e.i(526077),
  i = e => {
   var i;
   let l, a, {
     present: s,
     children: u
    } = e,
    f = function(e) {
     var n, i;
     let [l, a] = t.useState(), s = t.useRef(null), u = t.useRef(e), f = t.useRef("none"), [c, d] = (n = e ? "mounted" : "unmounted", i = {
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
     }, t.useReducer((e, t) => i[e][t] ?? e, n));
     return t.useEffect(() => {
      let e = o(s.current);
      f.current = "mounted" === c ? e : "none"
     }, [c]), (0, r.f)(() => {
      let t = s.current,
       n = u.current;
      if (n !== e) {
       let r = f.current,
        i = o(t);
       e ? d("MOUNT") : "none" === i || t?.display === "none" ? d("UNMOUNT") : n && r !== i ? d("ANIMATION_OUT") : d("UNMOUNT"), u.current = e
      }
     }, [e, d]), (0, r.f)(() => {
      if (l) {
       let e, t = l.ownerDocument.defaultView ?? window,
        n = n => {
         let r = o(s.current).includes(CSS.escape(n.animationName));
         if (n.target === l && r && (d("ANIMATION_END"), !u.current)) {
          let n = l.style.animationFillMode;
          l.style.animationFillMode = "forwards", e = t.setTimeout(() => {
           "forwards" === l.style.animationFillMode && (l.style.animationFillMode = n)
          })
         }
        },
        r = e => {
         e.target === l && (f.current = o(s.current))
        };
       return l.addEventListener("animationstart", r), l.addEventListener("animationcancel", n), l.addEventListener("animationend", n), () => {
        t.clearTimeout(e), l.removeEventListener("animationstart", r), l.removeEventListener("animationcancel", n), l.removeEventListener("animationend", n)
       }
      }
      d("ANIMATION_END")
     }, [l, d]), {
      isPresent: ["mounted", "unmountSuspended"].includes(c),
      ref: t.useCallback(e => {
       s.current = e ? getComputedStyle(e) : null, a(e)
      }, [])
     }
    }(s),
    c = "function" == typeof u ? u({
     present: f.isPresent
    }) : t.Children.only(u),
    d = (0, n.j)(f.ref, (i = c, (a = (l = Object.getOwnPropertyDescriptor(i.props, "ref")?.get) && "isReactWarning" in l && l.isReactWarning) ? i.ref : (a = (l = Object.getOwnPropertyDescriptor(i, "ref")?.get) && "isReactWarning" in l && l.isReactWarning) ? i.props.ref : i.props.ref || i.ref));
   return "function" == typeof u || f.isPresent ? t.cloneElement(c, {
    ref: d
   }) : null
  };

 function o(e) {
  return e?.animationName || "none"
 }
 i.displayName = "Presence", e.s(["f", 0, i])
}, 179086, e => {
 "use strict";
 var t = e.i(146524),
  n = e.i(971179),
  r = e.i(84172),
  i = e.i(888009),
  o = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"].reduce((e, n) => {
   let o = (0, r.B)(`Primitive.${n}`),
    l = t.forwardRef((e, t) => {
     let {
      asChild: r,
      ...l
     } = e;
     return "u" > typeof window && (window[Symbol.for("radix-ui")] = !0), (0, i.jsx)(r ? o : n, {
      ...l,
      ref: t
     })
    });
   return l.displayName = `Primitive.${n}`, {
    ...e,
    [n]: l
   }
  }, {});
 e.s(["V", 0, o, "u", 0, function(e, t) {
  e && n.flushSync(() => e.dispatchEvent(t))
 }])
}, 84172, e => {
 "use strict";
 var t = e.i(146524),
  n = e.i(353589),
  r = e.i(888009),
  i = Symbol("radix.slottable");

 function o(e) {
  return t.isValidElement(e) && "function" == typeof e.type && "__radixId" in e.type && e.type.__radixId === i
 }
 e.s(["B", 0, function(e) {
  var i;
  let l, a = (i = e, (l = t.forwardRef((e, r) => {
    let {
     children: i,
     ...o
    } = e;
    if (t.isValidElement(i)) {
     var l;
     let e, a, s = (l = i, (a = (e = Object.getOwnPropertyDescriptor(l.props, "ref")?.get) && "isReactWarning" in e && e.isReactWarning) ? l.ref : (a = (e = Object.getOwnPropertyDescriptor(l, "ref")?.get) && "isReactWarning" in e && e.isReactWarning) ? l.props.ref : l.props.ref || l.ref),
      u = function(e, t) {
       let n = {
        ...t
       };
       for (let r in t) {
        let i = e[r],
         o = t[r];
        /^on[A-Z]/.test(r) ? i && o ? n[r] = (...e) => {
         let t = o(...e);
         return i(...e), t
        } : i && (n[r] = i) : "style" === r ? n[r] = {
         ...i,
         ...o
        } : "className" === r && (n[r] = [i, o].filter(Boolean).join(" "))
       }
       return {
        ...e,
        ...n
       }
      }(o, i.props);
     return i.type !== t.Fragment && (u.ref = r ? (0, n.Q)(r, s) : s), t.cloneElement(i, u)
    }
    return t.Children.count(i) > 1 ? t.Children.only(null) : null
   })).displayName = `${i}.SlotClone`, l),
   s = t.forwardRef((e, n) => {
    let {
     children: i,
     ...l
    } = e, s = t.Children.toArray(i), u = s.find(o);
    if (u) {
     let e = u.props.children,
      i = s.map(n => n !== u ? n : t.Children.count(e) > 1 ? t.Children.only(null) : t.isValidElement(e) ? e.props.children : null);
     return (0, r.jsx)(a, {
      ...l,
      ref: n,
      children: t.isValidElement(e) ? t.cloneElement(e, void 0, i) : null
     })
    }
    return (0, r.jsx)(a, {
     ...l,
     ref: n,
     children: i
    })
   });
  return s.displayName = `${e}.Slot`, s
 }, "S", 0, function(e) {
  let t = ({
   children: e
  }) => (0, r.jsx)(r.Fragment, {
   children: e
  });
  return t.displayName = `${e}.Slottable`, t.__radixId = i, t
 }])
}, 658160, e => {
 "use strict";
 var t = e.i(146524);
 e.s(["f", 0, function(e) {
  let n = t.useRef(e);
  return t.useEffect(() => {
   n.current = e
  }), t.useMemo(() => (...e) => n.current?.(...e), [])
 }])
}, 428118, e => {
 "use strict";
 var t = e.i(146524),
  n = e.i(526077);
 t[" useEffectEvent ".trim().toString()], t[" useInsertionEffect ".trim().toString()];
 var r = t[" useInsertionEffect ".trim().toString()] || n.f;
 Symbol("RADIX:SYNC_STATE"), e.s(["f", 0, function({
  prop: e,
  defaultProp: n,
  onChange: i = () => {},
  caller: o
 }) {
  let [l, a, s] = function({
   defaultProp: e,
   onChange: n
  }) {
   let [i, o] = t.useState(e), l = t.useRef(i), a = t.useRef(n);
   return r(() => {
    a.current = n
   }, [n]), t.useEffect(() => {
    l.current !== i && (a.current?.(i), l.current = i)
   }, [i, l]), [i, o, a]
  }({
   defaultProp: n,
   onChange: i
  }), u = void 0 !== e, f = u ? e : l;
  {
   let n = t.useRef(void 0 !== e);
   t.useEffect(() => {
    let e = n.current;
    if (e !== u) {
     let t = u ? "controlled" : "uncontrolled";
     console.warn(`${o} is changing from ${e?"controlled":"uncontrolled"} to ${t}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`)
    }
    n.current = u
   }, [u, o])
  }
  return [f, t.useCallback(t => {
   if (u) {
    let n = "function" == typeof t ? t(e) : t;
    n !== e && s.current?.(n)
   } else a(t)
  }, [u, e, a, s])]
 }], 428118)
}, 526077, e => {
 "use strict";
 var t = e.i(146524),
  n = globalThis?.document ? t.useLayoutEffect : () => {};
 e.s(["f", 0, n])
}, 760593, e => {
 "use strict";
 var t = e.i(146524),
  n = e.i(526077);
 e.s(["f", 0, function(e) {
  let [r, i] = t.useState(void 0);
  return (0, n.f)(() => {
   if (e) {
    i({
     width: e.offsetWidth,
     height: e.offsetHeight
    });
    let t = new ResizeObserver(t => {
     let n, r;
     if (!Array.isArray(t) || !t.length) return;
     let o = t[0];
     if ("borderBoxSize" in o) {
      let e = o.borderBoxSize,
       t = Array.isArray(e) ? e[0] : e;
      n = t.inlineSize, r = t.blockSize
     } else n = e.offsetWidth, r = e.offsetHeight;
     i({
      width: n,
      height: r
     })
    });
    return t.observe(e, {
     box: "border-box"
    }), () => t.unobserve(e)
   }
   i(void 0)
  }, [e]), r
 }])
}, 333074, e => {
 "use strict";
 var t = e.i(146524),
  n = e.i(179086),
  r = e.i(888009),
  i = Object.freeze({
   position: "absolute",
   border: 0,
   width: 1,
   height: 1,
   padding: 0,
   margin: -1,
   overflow: "hidden",
   clip: "rect(0, 0, 0, 0)",
   whiteSpace: "nowrap",
   wordWrap: "normal"
  }),
  o = t.forwardRef((e, t) => (0, r.jsx)(n.V.span, {
   ...e,
   ref: t,
   style: {
    ...i,
    ...e.style
   }
  }));
 o.displayName = "VisuallyHidden", e.s(["F", 0, o, "u", 0, i, "G", 0, o])
}, 962482, e => {
 "use strict";
 e.i(888009);
 var t = e.i(146524),
  n = e.i(971179);
 let r = (0, t.createContext)({}),
  i = () => (0, t.useContext)(r);
 e.s(["z", 0, function({
  children: e,
  container: t
 }) {
  let r = i().container,
   o = t instanceof HTMLElement ? t : r ?? document.body;
  return (0, n.createPortal)(e, o)
 }, "M", 0, i])
}]);

//# sourceMappingURL=2t2561i-qgnlk.js.map