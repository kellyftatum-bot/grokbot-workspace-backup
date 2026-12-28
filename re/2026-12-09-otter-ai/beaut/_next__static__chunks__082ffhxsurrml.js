(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 614628, 787722, e => {
 "use strict";
 var t, r = "basil",
  n = "https://js.stripe.com",
  i = "".concat(n, "/").concat(r, "/stripe.js"),
  o = /^https:\/\/js\.stripe\.com\/v3\/?(\?.*)?$/,
  a = /^https:\/\/js\.stripe\.com\/(v3|[a-z]+)\/stripe\.js(\?.*)?$/,
  s = function() {
   for (var e = document.querySelectorAll('script[src^="'.concat(n, '"]')), t = 0; t < e.length; t++) {
    var r, i = e[t];
    if (r = i.src, o.test(r) || a.test(r)) return i
   }
   return null
  },
  u = function(e) {
   var t = e && !e.advancedFraudSignals ? "?advancedFraudSignals=false" : "",
    r = document.createElement("script");
   r.src = "".concat(i).concat(t);
   var n = document.head || document.body;
   if (!n) throw Error("Expected document.body not to be null. Stripe.js requires a <body> element.");
   return n.appendChild(r), r
  },
  l = function(e, t) {
   e && e._registerWrapper && e._registerWrapper({
    name: "stripe-js",
    version: "7.9.0",
    startTime: t
   })
  },
  c = null,
  d = null,
  f = null,
  p = function(e, t, n) {
   if (null === e) return null;
   var i, o = t[0].match(/^pk_test/),
    a = 3 === (i = e.version) ? "v3" : i;
   o && a !== r && console.warn("Stripe.js@".concat(a, " was loaded on the page, but @stripe/stripe-js@").concat("7.9.0", " expected Stripe.js@").concat(r, ". This may result in unexpected behavior. For more information, see https://docs.stripe.com/sdks/stripejs-versioning"));
   var s = e.apply(void 0, t);
   return l(s, n), s
  },
  m = !1,
  h = function() {
   return t || (t = (null !== c ? c : (c = new Promise(function(e, t) {
    if ("u" < typeof window || "u" < typeof document) return void e(null);
    if (window.Stripe, window.Stripe) return void e(window.Stripe);
    try {
     var r, n = s();
     n ? n && null !== f && null !== d && (n.removeEventListener("load", f), n.removeEventListener("error", d), null == (r = n.parentNode) || r.removeChild(n), n = u(null)) : n = u(null), f = function() {
      window.Stripe ? e(window.Stripe) : t(Error("Stripe.js not available"))
     }, d = function(e) {
      t(Error("Failed to load Stripe.js", {
       cause: e
      }))
     }, n.addEventListener("load", f), n.addEventListener("error", d)
    } catch (e) {
     t(e);
     return
    }
   })).catch(function(e) {
    return c = null, Promise.reject(e)
   })).catch(function(e) {
    return t = null, Promise.reject(e)
   }))
  };
 Promise.resolve().then(function() {
  return h()
 }).catch(function(e) {
  m || console.warn(e)
 }), e.s(["f", 0, function() {
  for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
  m = !0;
  var n = Date.now();
  return h().then(function(e) {
   return p(e, t, n)
  })
 }], 787722), e.s([], 614628)
}, 457166, 131756, 589971, 516779, 571529, 650363, e => {
 "use strict";
 var t = e.i(454865),
  r = e.i(15272);

 function n() {
  return Object.assign({}, (0, r.f)())
 }

 function i(e, t, r) {
  var i, o, a, s, u;
  let l, c, d = n(),
   f = (i = e, o = r.timeZone, a = r.locale ?? d.locale, new Intl.DateTimeFormat(a ? [a.code, "en-US"] : void 0, {
    timeZone: o,
    timeZoneName: i
   }));
  return "formatToParts" in f ? function(e, t) {
   let r = e.formatToParts(t);
   for (let e = r.length - 1; e >= 0; --e)
    if ("timeZoneName" === r[e].type) return r[e].value
  }(f, t) : (s = f, u = t, l = s.format(u).replace(/\u200E/g, ""), (c = / [\w-+ ]+$/.exec(l)) ? c[0].substr(1) : "")
 }
 e.s(["f", 0, n], 131756);
 let o = {
   year: 0,
   month: 1,
   day: 2,
   hour: 3,
   minute: 4,
   second: 5
  },
  a = {},
  s = new Intl.DateTimeFormat("en-US", {
   hourCycle: "h23",
   timeZone: "America/New_York",
   year: "numeric",
   month: "2-digit",
   day: "2-digit",
   hour: "2-digit",
   minute: "2-digit",
   second: "2-digit"
  }).format(new Date("2014-06-25T04:00:00.123Z")),
  u = "06/25/2014, 00:00:00" === s || "‎06‎/‎25‎/‎2014‎ ‎00‎:‎00‎:‎00" === s;

 function l(e, t, r, n, i, o, a) {
  let s = new Date(0);
  return s.setUTCFullYear(e, t, r), s.setUTCHours(n, i, o, a), s
 }
 let c = /^(Z)$/,
  d = /^([+-]\d{2})$/,
  f = /^([+-])(\d{2}):?(\d{2})$/;

 function p(e, t, r) {
  let n, i;
  if (!e) return 0;
  let o = c.exec(e);
  if (o) return 0;
  if (o = d.exec(e)) return h(n = parseInt(o[1], 10)) ? -(36e5 * n) : 0 / 0;
  if (o = f.exec(e)) {
   n = parseInt(o[2], 10);
   let e = parseInt(o[3], 10);
   return h(n, e) ? (i = 36e5 * Math.abs(n) + 6e4 * e, "+" === o[1] ? -i : i) : 0 / 0
  }
  if (function(e) {
    if (g[e]) return !0;
    try {
     return new Intl.DateTimeFormat(void 0, {
      timeZone: e
     }), g[e] = !0, !0
    } catch (e) {
     return !1
    }
   }(e)) {
   var a;
   t = new Date(t || Date.now());
   let n = m(r ? t : l((a = t).getFullYear(), a.getMonth(), a.getDate(), a.getHours(), a.getMinutes(), a.getSeconds(), a.getMilliseconds()), e);
   return -(r ? n : function(e, t, r) {
    let n = e.getTime() - t,
     i = m(new Date(n), r);
    if (t === i) return t;
    let o = m(new Date(n -= i - t), r);
    return i === o ? i : Math.max(i, o)
   }(t, n, e))
  }
  return 0 / 0
 }

 function m(e, t) {
  var r, n, i;
  let s, c, d, f = (a[r = t] || (a[r] = u ? new Intl.DateTimeFormat("en-US", {
    hourCycle: "h23",
    timeZone: r,
    year: "numeric",
    month: "numeric",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
   }) : new Intl.DateTimeFormat("en-US", {
    hour12: !1,
    timeZone: r,
    year: "numeric",
    month: "numeric",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
   })), "formatToParts" in (d = a[r]) ? function(e, t) {
    try {
     let r = e.formatToParts(t),
      n = [];
     for (let e = 0; e < r.length; e++) {
      let t = o[r[e].type];
      void 0 !== t && (n[t] = parseInt(r[e].value, 10))
     }
     return n
    } catch (e) {
     if (e instanceof RangeError) return [0 / 0];
     throw e
    }
   }(d, e) : (n = d, i = e, s = n.format(i), [parseInt((c = /(\d+)\/(\d+)\/(\d+),? (\d+):(\d+):(\d+)/.exec(s))[3], 10), parseInt(c[1], 10), parseInt(c[2], 10), parseInt(c[4], 10), parseInt(c[5], 10), parseInt(c[6], 10)])),
   p = l(f[0], f[1] - 1, f[2], f[3] % 24, f[4], f[5], 0).getTime(),
   m = e.getTime(),
   h = m % 1e3;
  return p - (m -= h >= 0 ? h : 1e3 + h)
 }

 function h(e, t) {
  return -23 <= e && e <= 23 && (null == t || 0 <= t && t <= 59)
 }
 let g = {},
  E = {
   X: function(e, t, r) {
    let n = w(r.timeZone, e);
    if (0 === n) return "Z";
    switch (t) {
     case "X":
      return I(n);
     case "XXXX":
     case "XX":
      return _(n);
     default:
      return _(n, ":")
    }
   },
   x: function(e, t, r) {
    let n = w(r.timeZone, e);
    switch (t) {
     case "x":
      return I(n);
     case "xxxx":
     case "xx":
      return _(n);
     default:
      return _(n, ":")
    }
   },
   O: function(e, t, r) {
    let n = w(r.timeZone, e);
    switch (t) {
     case "O":
     case "OO":
     case "OOO":
      return "GMT" + function(e, t = "") {
       let r = e > 0 ? "-" : "+",
        n = Math.abs(e),
        i = Math.floor(n / 60),
        o = n % 60;
       return 0 === o ? r + String(i) : r + String(i) + t + y(o, 2)
      }(n, ":");
     default:
      return "GMT" + _(n, ":")
    }
   },
   z: function(e, t, r) {
    switch (t) {
     case "z":
     case "zz":
     case "zzz":
      return i("short", e, r);
     default:
      return i("long", e, r)
    }
   }
  };

 function w(e, t) {
  let r = e ? p(e, t, !0) / 6e4 : t?.getTimezoneOffset() ?? 0;
  if (Number.isNaN(r)) throw RangeError("Invalid time zone specified: " + e);
  return r
 }

 function y(e, t) {
  let r = Math.abs(e).toString();
  for (; r.length < t;) r = "0" + r;
  return (e < 0 ? "-" : "") + r
 }

 function _(e, t = "") {
  let r = Math.abs(e);
  return (e > 0 ? "-" : "+") + y(Math.floor(r / 60), 2) + t + y(Math.floor(r % 60), 2)
 }

 function I(e, t) {
  return e % 60 == 0 ? (e > 0 ? "-" : "+") + y(Math.abs(e) / 60, 2) : _(e, t)
 }

 function v(e) {
  let t = new Date(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate(), e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()));
  return t.setUTCFullYear(e.getFullYear()), e - t
 }
 let b = /^([0-9W+-]+)(T| )(.*)/,
  O = /^([0-9W+-]+)(.*)/,
  S = /^(\d{2})$/,
  T = [/^([+-]\d{2})$/, /^([+-]\d{3})$/, /^([+-]\d{4})$/],
  A = /^(\d{4})/,
  D = [/^([+-]\d{4})/, /^([+-]\d{5})/, /^([+-]\d{6})/],
  M = /^-(\d{2})$/,
  R = /^-?(\d{3})$/,
  N = /^-?(\d{2})-?(\d{2})$/,
  C = /^-?W(\d{2})$/,
  P = /^-?W(\d{2})-?(\d{1})$/,
  U = /^(\d{2}([.,]\d*)?)$/,
  x = /^(\d{2}):?(\d{2}([.,]\d*)?)$/,
  L = /^(\d{2}):?(\d{2}):?(\d{2}([.,]\d*)?)$/,
  k = /(Z|[+-]\d{2}(?::?\d{2})?| UTC| [a-zA-Z]+\/[a-zA-Z_]+(?:\/[a-zA-Z_]+)?)$/;

 function j(e, t = {}) {
  if (arguments.length < 1) throw TypeError("1 argument required, but only " + arguments.length + " present");
  if (null === e) return new Date(0 / 0);
  let r = null == t.additionalDigits ? 2 : Number(t.additionalDigits);
  if (2 !== r && 1 !== r && 0 !== r) throw RangeError("additionalDigits must be 0, 1 or 2");
  if (e instanceof Date || "object" == typeof e && "[object Date]" === Object.prototype.toString.call(e)) return new Date(e.getTime());
  if ("number" == typeof e || "[object Number]" === Object.prototype.toString.call(e)) return new Date(e);
  if ("[object String]" !== Object.prototype.toString.call(e)) return new Date(0 / 0);
  let n = function(e) {
    let t, r = {},
     n = b.exec(e);
    if (n ? (r.date = n[1], t = n[3]) : (n = O.exec(e)) ? (r.date = n[1], t = n[2]) : (r.date = null, t = e), t) {
     let e = k.exec(t);
     e ? (r.time = t.replace(e[1], ""), r.timeZone = e[1].trim()) : r.time = t
    }
    return r
   }(e),
   {
    year: i,
    restDateString: o
   } = function(e, t) {
    if (e) {
     let r = T[t],
      n = D[t],
      i = A.exec(e) || n.exec(e);
     if (i) {
      let t = i[1];
      return {
       year: parseInt(t, 10),
       restDateString: e.slice(t.length)
      }
     }
     if (i = S.exec(e) || r.exec(e)) {
      let t = i[1];
      return {
       year: 100 * parseInt(t, 10),
       restDateString: e.slice(t.length)
      }
     }
    }
    return {
     year: null
    }
   }(n.date, r),
   a = function(e, t) {
    let r, n, i;
    if (null === t) return null;
    if (!e || !e.length) return (r = new Date(0)).setUTCFullYear(t), r;
    let o = M.exec(e);
    if (o) return (r = new Date(0), B(t, n = parseInt(o[1], 10) - 1)) ? (r.setUTCFullYear(t, n), r) : new Date(0 / 0);
    if (o = R.exec(e)) {
     r = new Date(0);
     let e = parseInt(o[1], 10);
     return ! function(e, t) {
      if (t < 1) return !1;
      let r = q(e);
      return (!r || !(t > 366)) && (!!r || !(t > 365))
     }(t, e) ? new Date(0 / 0) : (r.setUTCFullYear(t, 0, e), r)
    }
    if (o = N.exec(e)) {
     r = new Date(0), n = parseInt(o[1], 10) - 1;
     let e = parseInt(o[2], 10);
     return B(t, n, e) ? (r.setUTCFullYear(t, n, e), r) : new Date(0 / 0)
    }
    if (o = C.exec(e)) return Y(i = parseInt(o[1], 10) - 1) ? $(t, i) : new Date(0 / 0);
    if (o = P.exec(e)) {
     i = parseInt(o[1], 10) - 1;
     let e = parseInt(o[2], 10) - 1;
     return Y(i, e) ? $(t, i, e) : new Date(0 / 0)
    }
    return null
   }(o, i);
  if (null === a || isNaN(a.getTime()) || !a) return new Date(0 / 0);
  {
   let e, r = a.getTime(),
    i = 0;
   if (n.time && (null === (i = function(e) {
     let t, r, n = U.exec(e);
     if (n) return W(t = parseFloat(n[1].replace(",", "."))) ? t % 24 * 36e5 : 0 / 0;
     if (n = x.exec(e)) return W(t = parseInt(n[1], 10), r = parseFloat(n[2].replace(",", "."))) ? t % 24 * 36e5 + 6e4 * r : 0 / 0;
     if (n = L.exec(e)) {
      t = parseInt(n[1], 10), r = parseInt(n[2], 10);
      let e = parseFloat(n[3].replace(",", "."));
      return W(t, r, e) ? t % 24 * 36e5 + 6e4 * r + 1e3 * e : 0 / 0
     }
     return null
    }(n.time)) || isNaN(i))) return new Date(0 / 0);
   if (n.timeZone || t.timeZone) {
    if (isNaN(e = p(n.timeZone || t.timeZone, new Date(r + i)))) return new Date(0 / 0)
   } else e = v(new Date(r + i)), e = v(new Date(r + i + e));
   return new Date(r + i + e)
  }
 }

 function $(e, t, r) {
  t = t || 0, r = r || 0;
  let n = new Date(0);
  n.setUTCFullYear(e, 0, 4);
  let i = 7 * t + r + 1 - (n.getUTCDay() || 7);
  return n.setUTCDate(n.getUTCDate() + i), n
 }
 let F = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
  H = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

 function q(e) {
  return e % 400 == 0 || e % 4 == 0 && e % 100 != 0
 }

 function B(e, t, r) {
  if (t < 0 || t > 11) return !1;
  if (null != r) {
   if (r < 1) return !1;
   let n = q(e);
   if (n && r > H[t] || !n && r > F[t]) return !1
  }
  return !0
 }

 function Y(e, t) {
  return !(e < 0) && !(e > 52) && (null == t || !(t < 0) && !(t > 6))
 }

 function W(e, t, r) {
  return !(e < 0) && !(e >= 25) && (null == t || !(t < 0) && !(t >= 60)) && (null == r || !(r < 0) && !(r >= 60))
 }
 e.s(["f", 0, j], 589971);
 let G = /([xXOz]+)|''|'(''|[^'])+('|$)/g;

 function V(e, r, n = {}) {
  let i = (r = String(r)).match(G);
  if (i) {
   let t = j(n.originalDate || e, n);
   r = i.reduce(function(e, r) {
    if ("'" === r[0]) return e;
    let i = e.indexOf(r),
     o = "'" === e[i - 1],
     a = e.replace(r, "'" + E[r[0]](t, r, n) + "'");
    return o ? a.substring(0, i - 1) + a.substring(i + 1) : a
   }, r)
  }
  return (0, t.R)(e, r, n)
 }

 function z(e, t, r) {
  let n = p(t, e = j(e, r), !0),
   i = new Date(e.getTime() - n),
   o = new Date(0);
  return o.setFullYear(i.getUTCFullYear(), i.getUTCMonth(), i.getUTCDate()), o.setHours(i.getUTCHours(), i.getUTCMinutes(), i.getUTCSeconds(), i.getUTCMilliseconds()), o
 }
 e.s(["f", 0, V], 516779), e.s(["f", 0, z], 571529), e.s(["f", 0, function(e, t, r, n) {
  return n = {
   ...n,
   timeZone: t,
   originalDate: e
  }, V(z(e, t, {
   timeZone: n.timeZone
  }), r, n)
 }], 650363), e.s([], 457166)
}, 230600, e => {
 "use strict";
 e.s(["f", 0, function(e, t) {
  let r = null,
   n = new Map,
   i = new Set;

  function o(i) {
   let s;
   if (void 0 === t) s = n.get(i);
   else
    for (let [e, r] of n)
     if (t(e, i)) {
      s = r;
      break
     } if (void 0 !== s)
    if (!r?.(s[1], i)) return s[0];
    else o.remove(i);
   let u = e(i);
   return n.set(i, [u, Date.now()]), a("CREATE", i, u), u
  }

  function a(e, t, r) {
   for (let n of i) n({
    type: e,
    param: t,
    atom: r
   })
  }
  return o.unstable_listen = e => (i.add(e), () => {
   i.delete(e)
  }), o.getParams = () => n.keys(), o.remove = e => {
   if (void 0 === t) {
    if (!n.has(e)) return;
    let [t] = n.get(e);
    n.delete(e), a("REMOVE", e, t)
   } else
    for (let [r, [i]] of n)
     if (t(r, e)) {
      n.delete(r), a("REMOVE", r, i);
      break
     }
  }, o.setShouldRemove = e => {
   if (r = e)
    for (let [e, [t, i]] of n) r(i, e) && (n.delete(e), a("REMOVE", e, t))
  }, o
 }])
}, 291239, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(824504);
 e.i(108186);
 var n = e.i(606214);
 let i = new WeakMap;
 e.s(["x", 0, function(e, i) {
  let o = (0, t.useMemo)(() => (0, n.g)(null, (t, r, ...n) => e(t, r, ...n)), [e]);
  return (0, r.F)(o, i)
 }, "y", 0, function(e, t) {
  var n;
  let o, a = (0, r.f)(t),
   s = (n = a, (o = i.get(n)) || (o = new WeakSet, i.set(n, o)), o);
  for (let [r, ...n] of e)(!s.has(r) || (null == t ? void 0 : t.dangerouslyForceHydrate)) && (s.add(r), a.set(r, ...n))
 }])
}, 393696, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  bindSnapshot: function() {
   return c
  },
  createAsyncLocalStorage: function() {
   return u
  },
  createSnapshot: function() {
   return d
  },
  getOrCreateGlobalAsyncLocalStorage: function() {
   return l
  }
 };
 for (var i in n) Object.defineProperty(r, i, {
  enumerable: !0,
  get: n[i]
 });
 let o = Error("Invariant: AsyncLocalStorage accessed in runtime where it is not available");
 class a {
  disable() {
   throw o
  }
  getStore() {}
  run() {
   throw o
  }
  exit() {
   throw o
  }
  enterWith() {
   throw o
  }
  static bind(e) {
   return e
  }
 }
 let s = "u" > typeof globalThis && globalThis.AsyncLocalStorage;

 function u() {
  return s ? new s : new a
 }

 function l(e) {
  let t = Symbol.for(`@next/${e}@16.4.6`),
   r = globalThis;
  return r[t] ??= u()
 }

 function c(e) {
  return s ? s.bind(e) : a.bind(e)
 }

 function d() {
  return s ? s.snapshot() : function(e, ...t) {
   return e(...t)
  }
 }
}, 139217, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "workAsyncStorageInstance", {
  enumerable: !0,
  get: function() {
   return n
  }
 });
 let n = (0, e.r(393696).getOrCreateGlobalAsyncLocalStorage)("work-async-storage")
}, 932830, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "workAsyncStorage", {
  enumerable: !0,
  get: function() {
   return n.workAsyncStorageInstance
  }
 });
 let n = e.r(139217)
}, 23830, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "default", {
  enumerable: !0,
  get: function() {
   return i
  }
 });
 let n = e.r(692454)._(e.r(198721));

 function i(e, t) {
  let r = {};
  "function" == typeof e && (r.loader = e);
  let i = {
   ...r,
   ...t
  };
  return (0, n.default)({
   ...i,
   modules: i.loadableGenerated?.modules
  })
 }("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
  value: !0
 }), Object.assign(r.default, r), t.exports = r.default)
}, 127077, (e, t, r) => {
 "use strict";

 function n(e) {
  return e.split("/").map(e => encodeURIComponent(e)).join("/")
 }
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "encodeURIPath", {
  enumerable: !0,
  get: function() {
   return n
  }
 })
}, 511608, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "BailoutToCSRForNextDynamic", {
  enumerable: !0,
  get: function() {
   return a
  }
 });
 let n = e.r(146524),
  i = e.r(971179);
 e.r(475710);
 let o = e.r(781091).createReactBrowserBailoutReason.bind(null, "next/dynamic");

 function a({
  children: e
 }) {
  return (0, n.use)((0, i.browser)(o)), e
 }
}, 198721, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "default", {
  enumerable: !0,
  get: function() {
   return l
  }
 });
 let n = e.r(888009),
  i = e.r(146524),
  o = e.r(511608),
  a = e.r(739049);

 function s(e) {
  return {
   default: e && "default" in e ? e.default : e
  }
 }
 let u = {
   loader: () => Promise.resolve(s(() => null)),
   loading: null,
   ssr: !0
  },
  l = function(e) {
   let t = {
     ...u,
     ...e
    },
    r = (0, i.lazy)(() => t.loader().then(s)),
    l = t.loading;

   function c(e) {
    let s = l ? (0, n.jsx)(l, {
      isLoading: !0,
      pastDelay: !0,
      error: null
     }) : null,
     u = !t.ssr || !!t.loading,
     c = u ? i.Suspense : i.Fragment,
     d = t.ssr ? (0, n.jsxs)(n.Fragment, {
      children: ["u" < typeof window ? (0, n.jsx)(a.PreloadChunks, {
       moduleIds: t.modules
      }) : null, (0, n.jsx)(r, {
       ...e
      })]
     }) : (0, n.jsx)(o.BailoutToCSRForNextDynamic, {
      children: (0, n.jsx)(r, {
       ...e
      })
     });
    return (0, n.jsx)(c, {
     ...u ? {
      fallback: s
     } : {},
     children: d
    })
   }
   return c.displayName = "LoadableComponent", c
  }
}, 739049, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "PreloadChunks", {
  enumerable: !0,
  get: function() {
   return u
  }
 });
 let n = e.r(888009),
  i = e.r(971179),
  o = e.r(932830),
  a = e.r(127077),
  s = e.r(684127);

 function u({
  moduleIds: e
 }) {
  if ("u" > typeof window) return null;
  let t = o.workAsyncStorage.getStore();
  if (void 0 === t) return null;
  let r = [];
  if (t.reactLoadableManifest && e) {
   let n = t.reactLoadableManifest;
   for (let t of e) {
    if (!n[t]) continue;
    let e = n[t].files;
    r.push(...e)
   }
  }
  if (0 === r.length) return null;
  let l = (0, s.getAssetTokenQuery)();
  return (0, n.jsx)(n.Fragment, {
   children: r.map(e => {
    let r = `${t.assetPrefix}/_next/${(0,a.encodeURIPath)(e)}${l}`;
    return e.endsWith(".css") ? (0, n.jsx)("link", {
     precedence: "dynamic",
     href: r,
     rel: "stylesheet",
     as: "style",
     nonce: t.nonce
    }, e) : ((0, i.preload)(r, {
     as: "script",
     fetchPriority: "low",
     nonce: t.nonce
    }), null)
   })
  })
 }
}, 781091, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  createReactBrowserBailoutReason: function() {
   return a
  },
  getReactBrowserBailoutReason: function() {
   return s
  },
  isNextBrowserBailoutError: function() {
   return u
  }
 };
 for (var i in n) Object.defineProperty(r, i, {
  enumerable: !0,
  get: n[i]
 });
 let o = Symbol.for("next.browser-bailout-reason");

 function a(e) {
  return {
   $$typeof: o,
   reason: e
  }
 }

 function s(e) {
  let t = e?.cause;
  return t?.$$typeof === o ? t.reason : void 0
 }

 function u(e) {
  return void 0 !== s(e)
 }
}, 124447, e => {
 "use strict";
 var t = e.i(146524);
 let r = (0, t.createContext)(null),
  n = {
   didCatch: !1,
   error: null
  };
 class i extends t.Component {
  constructor(e) {
   super(e), this.resetErrorBoundary = this.resetErrorBoundary.bind(this), this.state = n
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
    for (var t, r, i = arguments.length, o = Array(i), a = 0; a < i; a++) o[a] = arguments[a];
    null == (t = (r = this.props).onReset) || t.call(r, {
     args: o,
     reason: "imperative-api"
    }), this.setState(n)
   }
  }
  componentDidCatch(e, t) {
   var r, n;
   null == (r = (n = this.props).onError) || r.call(n, e, t)
  }
  componentDidUpdate(e, t) {
   let {
    didCatch: r
   } = this.state, {
    resetKeys: i
   } = this.props;
   if (r && null !== t.error && function() {
     let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
      t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
     return e.length !== t.length || e.some((e, r) => !Object.is(e, t[r]))
    }(e.resetKeys, i)) {
    var o, a;
    null == (o = (a = this.props).onReset) || o.call(a, {
     next: i,
     prev: e.resetKeys,
     reason: "keys"
    }), this.setState(n)
   }
  }
  render() {
   let {
    children: e,
    fallbackRender: n,
    FallbackComponent: i,
    fallback: o
   } = this.props, {
    didCatch: a,
    error: s
   } = this.state, u = e;
   if (a) {
    let e = {
     error: s,
     resetErrorBoundary: this.resetErrorBoundary
    };
    if ("function" == typeof n) u = n(e);
    else if (i) u = (0, t.createElement)(i, e);
    else if (void 0 !== o) u = o;
    else throw s
   }
   return (0, t.createElement)(r.Provider, {
    value: {
     didCatch: a,
     error: s,
     resetErrorBoundary: this.resetErrorBoundary
    }
   }, u)
  }
 }
 e.s(["m", 0, i, "O", 0, function(e, r) {
  let n = (0, t.forwardRef)((n, o) => (0, t.createElement)(i, r, (0, t.createElement)(e, {
    ...n,
    ref: o
   }))),
   o = e.displayName || e.name || "Unknown";
  return n.displayName = "withErrorBoundary(".concat(o, ")"), n
 }])
}, 575213, e => {
 "use strict";
 e.i(368524), e.i(407678), e.i(411909), e.i(595641), e.s([])
}, 646716, e => {
 "use strict";
 e.s(["I", 0, function(e) {
  console.warn("generateOtterEntities failed with error: ", e.message, "Continuing with purchase confirmation.")
 }, "y", 0, function(e) {
  return e && "object" == typeof e && e.message?.includes("missing Stripe subscription ID") && 25 === e.code
 }])
}, 462037, e => {
 "use strict";
 var t = e.i(856926);
 e.s(["f", () => t.f])
}, 987822, e => {
 "use strict";
 var t = e.i(664177);
 e.s(["f", 0, function(e) {
  throw new t.f(e)
 }])
}, 265535, e => {
 "use strict";
 class t extends Error {
  name = "AssertTruthyError"
 }
 e.s(["f", 0, function(e, r) {
  if (!e) throw new t(r)
 }])
}, 664177, e => {
 "use strict";
 e.s(["f", 0, class extends Error {
  name = "UnreachableCaseError";
  constructor(e) {
   super(`This case should be unreachable but was reached with value: ${e}`)
  }
 }])
}, 337602, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524);
 let n = (0, r.createContext)({});
 e.s(["ConfigProvider", 0, function({
  children: e,
  value: r
 }) {
  return (0, t.jsx)(n.Provider, {
   value: r,
   children: e
  })
 }, "useConfig", 0, function(e) {
  return (0, r.use)(n)[e]
 }])
}, 330436, e => {
 "use strict";
 e.s(["f", 0, !1])
}, 342429, e => {
 "use strict";
 let t = "https://help.otter.ai/hc",
  r = {
   INVITE_MEMBERS: `${t}/articles/360049123413-Invite-members-to-join-your-Workspace`,
   CONVERSATION_PAGE_OVERVIEW: `${t}/articles/5093228433687-Conversation-Page-Overview#h_01HNXZWNHJ62WNTN3WBM75ZWDY`,
   STOP_FROM_JOINING_MEETINGS: `${t}/articles/12906714508823-Stop-Otter-Notetaker-from-automatically-joining-your-meetings`,
   CANCEL_OR_DOWNGRADE_ARTICLE: `${t}/articles/26011568967447-Will-I-still-have-access-to-my-conversations-if-I-cancel-downgrade-or-change-plans`,
   TRANSCRIPTION_ACCURACY_FAQ: `${t}/articles/360048322533-Transcription-accuracy-FAQ`,
   TROUBLE_SHOOT_AUDIO: `${t}/articles/4403627500951-Troubleshooting-audio-problems`
  },
  n = "https://otter.ai/integrations",
  i = `${n}/mobile`;
 e.s(["C", 0, "https://go.onelink.me/KBef/iibsnxjg", "O", 0, "https://itunes.apple.com/us/app/otter-ai/id1276437113?ls=1&mt=8", "F", 0, "https://chrome.google.com/webstore/detail/otterai/bnmojkbbkkonlmlfgejehefjldooiedp", "H", 0, "https://help.otter.ai/hc/en-us/articles/35973988280215-Otter-Desktop-App-Mac-Windows", "v", 0, "https://help.otter.ai/hc/en-us/articles/360048070254-Dropbox-for-Otter", "g", 0, "https://play.google.com/store/apps/details?id=com.aisense.otter", "V", 0, r, "s", 0, "https://help.otter.ai/hc/en-us/articles/1500000001541-Contact-Otter-ai-Support", "h", 0, "https://help.otter.ai/hc/en-us/requests/new", "a", 0, t, "I", 0, "https://help.otter.ai/hc/en-us/articles/19439009788951-Otter-ai-HubSpot-Integration-Guide", "n", 0, n, "J", 0, i, "o", 0, {
  APPLE_HELP_ARTICLE: "https://support.apple.com/en-us/HT202039",
  GOOGLE_HELP_ARTICLE: "https://support.google.com/googleplay/answer/7018481?hl=en&co=GENIE.Platform%3DAndroid&oco=1",
  APPLE_MANAGE_SUBSCRIPTIONS: "https://apps.apple.com/account/subscriptions",
  GOOGLE_MANAGE_SUBSCRIPTIONS: "https://play.google.com/store/account/subscriptions"
 }, "M", 0, "https://otter.ai/pricing-demo", "K", 0, "https://otter.ai/pricing", "L", 0, "https://otter.ai/privacy-policy", "p", 0, "https://developer.salesforce.com/blogs/2025/01/secure-your-org-with-external-client-apps", "W", 0, "https://help.otter.ai/hc/en-us/articles/15671309340183-Otter-ai-Salesforce-Integration-Guide", "c", 0, "https://help.otter.ai/hc/en-us/articles/26572931927959-Sales-Tax-FAQ", "q", 0, "https://otter.ai/sales", "d", 0, "https://help.otter.ai/hc/en-us/articles/13627121851799-Otter-ai-integration-for-Slack", "U", 0, "https://otter.ai/terms-of-service", "N", 0, "https://help.otter.ai/hc/en-us/articles/19504911385495-Zoom-compliance-requirements-for-OtterPilot", "_", 0, "https://help.otter.ai/hc/en-us/sections/11947382408727-Zoom-Integration"])
}, 459625, 198423, 334106, e => {
 "use strict";
 e.s(["f", 0, {
  NO_AUDIO: "no_audio",
  NETWORK_OFFLINE: "network_offline",
  NETWORK_SLOW: "network_slow",
  TAB_FREEZE: "tab_freeze",
  HEADPHONE_DETECTED: "headphone_detected",
  NO_PROPER_STOP: "no_proper_stop",
  UNLOAD_ATTEMPTED: "unload_attempted",
  AUDIO_PERMISSION_PENDING: "audio_permission_pending",
  AUDIO_SUSPENDED: "audio_suspended"
 }], 459625);
 let t = 3 * e.i(965296).d;
 e.s(["l", 0, {
  PERMISSION_PENDING: "audio_permission_pending",
  MIC_MUTED_WITH_CONTROL: "mic_muted_with_control",
  MIC_MUTED: "mic_muted",
  NO_SOUND: "no_sound",
  LOW_VOLUME: "low_volume",
  OK: "audio_ok"
 }, "h", 0, t, "w", 0, 500], 198423), e.s(["f", 0, {
  OFFLINE: "network_offline",
  UNSTABLE: "network_unstable",
  OK: "network_ok"
 }], 334106)
}, 439927, e => {
 "use strict";
 e.s(["f", 0, {
  ALL: "all",
  DOMAIN: "domain",
  OFF: "off",
  USER_GROUP: "user_group",
  WORKSPACE: "workspace"
 }])
}, 688358, e => {
 "use strict";
 e.i(614628);
 var t = e.i(787722);
 let r = {
   betas: ["custom_checkout_server_updates_1"]
  },
  n = new Map;

 function i(e, r) {
  let i = `${e}:${JSON.stringify(r??{})}`,
   o = n.get(i);
  return o || (o = (0, t.f)(e, r), n.set(i, o)), o
 }
 e.s(["y", 0, function(e) {
  return i(e, r)
 }, "e", 0, i])
}, 754971, e => {
 "use strict";
 let t = "transition-[padding] duration-slow ease-out-strong motion-reduce:transition-none",
  r = `px-4 md:px-6 ${t}`,
  n = `px-8 min-[980px]:px-14 ${t}`,
  i = {
   base: 16,
   wide: 24,
   from: 768
  },
  o = {
   base: 32,
   wide: 56,
   from: 980
  };
 e.s(["c", 0, r, "h", 0, 736, "K", 0, "max-w-[736px]", "s", 0, "pl-3", "Y", 0, n, "b", 0, function(e, t, r = !1) {
  let n = r ? o : i,
   a = t >= n.from ? n.wide : n.base,
   s = Math.max(0, e - 2 * a),
   u = Math.min(s, 736);
  return {
   left: a + (s - u) / 2,
   width: u
  }
 }])
}, 185710, 812599, e => {
 "use strict";
 var t = e.i(437086),
  r = e.i(146524);
 let n = {
   TAB: "tab",
   ACTION: "action",
   INFO: "info",
   VIEW: "view",
   IMAGE: "image",
   SURFACE_CHAT: "surfaceChat"
  },
  i = Object.values(n);
 e.s(["B", 0, n, "$", 0, function(e) {
  let n = (0, t.useSearchParams)(),
   o = (0, t.usePathname)(),
   a = (0, r.useMemo)(() => {
    let t = {
     tab: null,
     action: null,
     info: null,
     view: null,
     image: null,
     surfaceChat: null
    };
    for (let r of i) {
     let i = function(e, t, r) {
      let n = t.get(e);
      return r ? null == n ? null : r.includes(n) ? n : null : n
     }(r, n, e?.[r]);
     null !== i && (t[r] = i)
    }
    return t
   }, [n, e]),
   s = (0, r.useCallback)(e => n.get(e), [n]),
   u = (0, r.useCallback)((e, t) => {
    let r = new URLSearchParams(window.location.search);
    null === t ? r.delete(e) : r.set(e, t);
    let n = r.toString(),
     i = `${o}${n?`?${n}`:""}`;
    window.history.replaceState(null, "", i)
   }, [o]);
  return {
   ...a,
   getParam: s,
   setParam: u
  }
 }], 185710);
 let o = (0, e.i(606214).g)(null);
 e.s(["f", 0, o], 812599)
}, 760126, e => {
 "use strict";
 var t = e.i(832531),
  r = e.i(824504),
  n = e.i(437086),
  i = e.i(146524),
  o = e.i(562208),
  a = e.i(812599),
  s = e.i(125432),
  u = e.i(909112),
  l = e.i(534992),
  c = e.i(238523),
  d = e.i(185710);
 let f = {
   SUMMARY: "summary",
   TRANSCRIPT: "transcript",
   NOTES: "notes"
  },
  p = Object.values(f);
 e.s(["w", 0, f, "d", 0, function({
  otid: e
 }) {
  let {
   data: m
  } = (0, t.f)((0, u.g)(e)), {
   data: h,
   isFetched: g
  } = (0, t.f)((0, l.G)()), E = h?.user?.id ?? h?.userid, {
   getParam: w,
   setParam: y
  } = (0, d.$)(), _ = (0, n.usePathname)(), I = `/${o.H.SHARE_SNIPPET}`, v = _ === I || _.startsWith(`${I}/`), {
   enabled: b,
   isLoading: O
  } = (0, s.f)(), S = b ? (0, c.E)(m) : (0, c.r)(m), T = !!(!v && b && m && (g ? !!E : S)), A = (0, i.useMemo)(() => {
   let e = [];
   return S || v || e.push(f.SUMMARY), T && e.push(f.NOTES), e.push(f.TRANSCRIPT), e
  }, [S, T, v]), D = (0, n.useSearchParams)().has("t"), M = w(d.B.VIEW), R = (0, i.useMemo)(() => M && p.includes(M) ? M : null, [M]), N = (0, i.useMemo)(() => v || S || D ? f.TRANSCRIPT : f.SUMMARY, [D, S, v]), C = (0, i.useMemo)(() => R && A.includes(R) ? R : A.includes(N) ? N : A[0] ?? N, [A, N, R]), [P, U] = (0, r.q)(a.f), x = null != P && P.otid === e ? P.view : null;
  (0, i.useEffect)(() => {
   P && (P.otid === e && P.view !== C && A.includes(P.view) || U(null))
  }, [e, C, A, P, U]);
  let L = (0, i.useCallback)(t => {
    let r = A.includes(t) ? t : A[0] ?? f.SUMMARY;
    U({
     otid: e,
     view: r
    }), y(d.B.VIEW, r)
   }, [A, e, U, y]),
   k = void 0 !== m;
  return (0, i.useEffect)(() => {
   !k || O || S && !g || b && S && g && E && !T || null != R && A.includes(R) || R === C || y(d.B.VIEW, C)
  }, [C, A, E, S, b, T, O, g, R, y, k]), {
   view: x ?? C,
   setView: L,
   availableViews: A,
   isSummaryPageNotesLoading: O
  }
 }])
}, 818575, e => {
 "use strict";
 e.s(["l", 0, {
  DATA_EXPIRY: "dataExpiry",
  AUDIO_RETENTION_DISABLED: "audioRetentionDisabled",
  SPEECH_DELETION: "speechDeletion",
  NOT_ENOUGH_DATA: "notEnoughData",
  DATA_CORRUPTION: "dataCorruption"
 }, "H", 0, {
  USER_REQUEST: "userRequest",
  AUTOMATED_REQUEST: "automatedRequest"
 }, "s", 0, {
  ATTEMPT_SUCCESS: "attemptSuccess",
  PAGE_TERMINATION: "pageTermination",
  ATTEMPT_FAILED: "attemptFailed",
  ATTEMPT_DISCARDED: "attemptDiscarded"
 }, "a", 0, {
  SUCCESS_COMPLETION: "successCompletion",
  PAGE_TERMINATION: "pageTermination",
  FAILURE_DISMISSED: "failureDismissed",
  NOT_COMPATIBLE: "notCompatible"
 }, "b", 0, {
  USER_REQUEST: "userRequest",
  USER_ACTION_REQUIRED: "userActionRequired",
  AUTOMATED_REQUEST: "automatedRequest"
 }, "r", 0, {
  NO_MEDIA_SOURCE: "noMediaSource",
  SYSTEM_SLEEP: "systemSleep",
  CONTEXT_SUSPENSION: "contextSuspension"
 }, "W", 0, {
  USER_REQUEST: "userRequest",
  AUTOMATED_REQUEST: "automatedRequest"
 }, "X", 0, {
  SYSTEM_WAKE: "systemWake"
 }, "t", 0, {
  INTERNAL_ERROR: "internalError",
  USER_REQUEST: "userRequest",
  AUTOMATED_REQUEST: "automatedRequest",
  CANNOT_PROCEED: "cannotProceed",
  MANUAL_LOGOUT: "userLogout"
 }, "Y", 0, {
  NO_MEDIA_SOURCE: "noMediaSource",
  NO_SPEECH_CREATED: "noSpeechCreated",
  PAGE_TERMINATED: "pageTerminated",
  STREAM_API_CLOSE: "streamApiClose"
 }, "g", 0, {
  STREAM: "stream",
  OTID: "otid"
 }, "B", 0, "clientUI", "o", 0, "unknown"])
}, 908175, e => {
 "use strict";
 var t = e.i(215435),
  r = e.i(899824),
  n = e.i(265535),
  i = e.i(319524),
  o = e.i(953470);
 let a = /=+$/;
 e.s(["y", 0, function(e) {
  let t = (0, o.h)(t => {
   let r = e ?? new Uint8Array(20);
   return t.crypto.getRandomValues(r), btoa(String.fromCharCode(...r)).replace(a, "").replaceAll("+", "-").replaceAll("/", "_")
  }, null);
  return (0, n.f)(t), t
 }, "c", 0, function(e, t) {
  return t ? `${t}: ${e}` : e
 }, "Q", 0, function(e) {
  if (null != e) return (0, i.t)(e ?? 0, "minutes", "floor")
 }, "L", 0, function(e) {
  let {
   upgradePlanType: n
  } = e;
  (0, r.z)((0, t.Mu)({
   UpgradePlanType: n,
   PremiumFeature: t.wM.maxTranscriptionLength,
   UpgradeTrigger: t.wR.featureInteraction,
   UIElementID: t.vw.recordingBar
  }))
 }, "z", 0, function() {
  (0, r.z)((0, t.VY)({
   UIElementID: t.vw.downloadMobileApp,
   Screen: t.Uc.recordCompatibilityOverlay
  }))
 }, "M", 0, function() {
  (0, r.z)((0, t._A)({
   UIElementID: t.vw.recordCompatibilityOverlay
  }))
 }, "l", 0, function(e) {
  let {
   otid: n,
   device: i
  } = e;
  (0, r.z)((0, t.VY)({
   Screen: e.screen,
   UIElementID: t.vw.crossTabRecordingMicSwitcher,
   Name: i.label ?? "Unknown",
   ...n && {
    speechOTID: n
   }
  }))
 }, "_", 0, function(e) {
  let {
   otid: n,
   screen: i,
   isMuting: o
  } = e;
  (0, r.z)((0, t.VY)({
   Screen: i,
   UIElementID: o ? t.vw.crossTabRecordingMute : t.vw.crossTabRecordingUnmute,
   ...n && {
    speechOTID: n
   }
  }))
 }, "P", 0, function(e) {
  let {
   otid: n,
   screen: i
  } = e;
  (0, r.z)((0, t.VY)({
   Screen: i,
   UIElementID: t.vw.crossTabRecordingPause,
   ...n && {
    speechOTID: n
   }
  }))
 }, "D", 0, function(e) {
  let {
   otid: n,
   screen: i
  } = e;
  (0, r.z)((0, t.VY)({
   Screen: i,
   UIElementID: t.vw.crossTabRecordingResume,
   ...n && {
    speechOTID: n
   }
  }))
 }, "o", 0, function(e) {
  let {
   otid: n,
   screen: i
  } = e;
  (0, r.z)((0, t.VY)({
   Screen: i,
   UIElementID: t.vw.crossTabRecordingStop,
   ...n && {
    speechOTID: n
   }
  }))
 }, "W", 0, function(e) {
  let {
   otid: n,
   device: i
  } = e;
  (0, r.z)((0, t.VY)({
   Screen: t.Uc.recording,
   UIElementID: t.vw.recordingMicSwitcher,
   Name: i.label ?? "Unknown",
   ...n && {
    speechOTID: n
   }
  }))
 }, "u", 0, function() {
  (0, r.z)((0, t.VY)({
   Screen: t.Uc.recording,
   UIElementIDList: [t.vw.autoUploadPromptCancelUpload],
   UIInteractionType: t.iJ.secondaryActivate
  }))
 }, "X", 0, function() {
  (0, r.z)((0, t.VY)({
   Screen: t.Uc.recording,
   UIElementIDList: [t.vw.autoUploadPromptDownload],
   UIInteractionType: t.iJ.primaryActivate
  }))
 }, "p", 0, function() {
  (0, r.z)((0, t.VY)({
   Screen: t.Uc.recording,
   UIElementIDList: [t.vw.autoUploadMinimizedProgress],
   UIInteractionType: t.iJ.primaryActivate
  }))
 }, "h", 0, function() {
  (0, r.z)((0, t.VY)({
   Screen: t.Uc.recording,
   UIElementIDList: [t.vw.autoUploadPromptRetryUpload],
   UIInteractionType: t.iJ.secondaryActivate
  }))
 }])
}, 125432, e => {
 "use strict";
 var t = e.i(469171);
 e.s(["f", 0, function() {
  let e = (0, t.f)("summary_page_notes"),
   r = (0, t.f)("summary_page_holdout_group");
  return {
   enabled: e && !r,
   isLoading: (0, t.J)()
  }
 }])
}, 651543, e => {
 "use strict";
 e.s(["A", () => u, "p", () => l, "x", () => a, "h", () => i, "s", () => o, "B", () => f, "F", () => c, "k", () => d, "G", () => n, "H", () => s]);
 var t = e.i(536142),
  r = e.i(851691);

 function n(e) {
  return Number.parseFloat(e.toFixed(2))
 }

 function i(e, r) {
  return e + Math.round(n(r) * t.M)
 }

 function o(e) {
  return (0, r.J)(e / t.M)
 }

 function a(e, t, r) {
  return `${e}:${t}:${r}`
 }

 function s(e) {
  let t = [];
  if (!e) return t;
  for (let r = 0; r < e.length; r++) {
   let n = e[r];
   for (let e = 0; e < n.alignment.length; e++) {
    let r = n.alignment[e],
     o = i(n.start_offset, r.start);
    t.push(o)
   }
  }
  return t
 }

 function u(e, t) {
  let r = 0,
   n = e.length - 1,
   i = -1;
  for (; r <= n;) {
   let o = Math.floor((r + n) / 2);
   if (e[o] === t) return e[o];
   e[o] < t ? (i = e[o], r = o + 1) : n = o - 1
  }
  return i
 }

 function l({
  currBubble: e,
  annotations: t
 }) {
  let r = e.start_offset,
   n = e.end_offset,
   o = [];
  for (let e of t) {
   let t = i(0, e.start_msec / 1e3),
    a = i(0, e.end_msec / 1e3);
   if (r <= a && n >= t) {
    let e = Math.max(r, t),
     i = Math.min(n, a);
    o.push({
     start: e,
     end: i
    })
   }
  }
  return o
 }

 function c(e) {
  let t = null;
  if (e) {
   let e = document.querySelectorAll('[data-id="transcript-bubble"]'),
    r = e?.[e.length - 1],
    n = r?.querySelectorAll(".transcript-word");
   t = n?.[n.length - 1] ?? r
  } else t = document.querySelector('span[data-selected="true"]');
  return t
 }

 function d(e) {
  return !!e.closest('[data-block-editing="true"]') && !e.textContent?.trim()
 }

 function f(e, t) {
  if (!t) return null;
  let r = s(t),
   n = u(r, i(0, e)),
   o = -1 === n ? r[0] : n;
  return null == o ? null : document.querySelector(`span[data-offset='${o}']`)
 }
}, 851691, e => {
 "use strict";
 e.s(["i", () => P, "t", () => c, "r", () => p, "Z", () => _, "p", () => U, "x", () => m, "c", () => y, "u", () => l, "o", () => O, "L", () => b, "V", () => S, "q", () => v, "h", () => w, "R", () => E, "F", () => h, "v", () => g, "S", () => M, "d", () => D, "z", () => T, "H", () => A, "j", () => R, "M", () => s, "I", () => d, "J", () => u, "w", () => N, "K", () => I]);
 var t = e.i(536142),
  r = e.i(894930),
  n = e.i(651543);
 let i = 0;

 function o() {
  return i += 1, `w${i.toString(36)}`
 }

 function a(e) {
  return e.map(e => ({
   ...e,
   wordId: e.wordId ?? o()
  }))
 }

 function s(e, t, r = !1) {
  let n = structuredClone(e);
  if (!t || 0 === n.alignment.length) return n.alignment = a(n.alignment), n;
  let i = n.transcript ?? "";
  if (r && / {2,}/.test(i)) {
   let e = new Uint32Array(i.length + 1);
   for (let t = 0; t < i.length; t++) e[t + 1] = e[t] + +(" " !== i[t] || " " !== i[t - 1]);
   n.alignment = n.alignment.map(t => ({
    ...t,
    word: t.word.replace(/ {2,}/g, " "),
    startOffset: e[t.startOffset] ?? t.startOffset,
    endOffset: e[t.endOffset] ?? t.endOffset
   })), n.transcript = i = i.replace(/ {2,}/g, " ")
  }
  return n.alignment.map(e => e.word).join("") === i ? n.alignment = a(n.alignment) : n.alignment = a(n.alignment.map((e, t, r) => {
   let n = 0 === t ? 0 : e.startOffset,
    o = r[t + 1]?.startOffset ?? i.length;
   return {
    ...e,
    word: i.slice(n, o)
   }
  })), n
 }

 function u(e) {
  return Math.round(1e4 * e) / 1e4
 }

 function l(e, t) {
  let r = Object.keys(e).map(e => t.findIndex(t => t.uuid === e)).filter(e => -1 !== e);
  if (0 === r.length) return {
   leading_uuid: void 0,
   trailing_uuid: void 0,
   hasEditedRange: !1
  };
  let n = Math.min(...r),
   i = Math.max(...r),
   o = e => {
    var t;
    return !("transcript" in (t = e) && !t.transcript?.trim())
   };
  return {
   leading_uuid: t.slice(0, n).findLast(o)?.uuid,
   trailing_uuid: t.slice(i + 1).find(o)?.uuid,
   hasEditedRange: !0
  }
 }

 function c(e, t) {
  if (0 === Object.keys(e).length || !t) return [];
  let r = t?.findIndex(t => t.uuid in e) ?? -1,
   n = t?.findLastIndex(t => t.uuid in e) ?? -1;
  return t.slice(r, n + 1).map(t => {
   let r = t.uuid in e && void 0 !== e[t.uuid].newText ? e[t.uuid].newText : t.transcript,
    n = t.uuid in e ? e[t.uuid].newSpeaker : void 0,
    i = void 0 === n ? t.speaker_id : n;
   return {
    uuid: t.uuid,
    start_offset: t.start_offset,
    end_offset: t.end_offset,
    speaker_id: i ?? 0,
    speaker_model_label: t.speaker_model_label,
    transcript: r
   }
  }).filter(e => !!e.transcript?.trim())
 }

 function d(e, t) {
  for (let [r, n] of Object.entries(t)) e[r] === n && delete e[r]
 }

 function f(e, t) {
  return e.start >= 0 && e.end >= e.start && e.start >= t
 }

 function p(e, t) {
  var r;
  let i, o, a;
  if (i = e.alignment.map(e => e.word).join(t ? " " : ""), o = e.alignment.map(e => e.word).join(""), (i === e.transcript || o === e.transcript) && (r = e.alignment ?? [], a = 0, !r.some(e => !f(e, a) || (a = e.start, !1)))) return e.alignment;
  let s = e.transcript ?? "",
   l = e.alignment ?? [],
   c = !t,
   d = c ? "" : " ",
   p = [],
   m = 0,
   h = e => {
    let t = s.substr(e.startOffset, e.endOffset - e.startOffset),
     r = p.at(-1)?.start ?? 0;
    if (t === e.word && f(e, r)) return e
   },
   g = (e, t, r, n) => {
    let i = e.split(d),
     o = i.filter(e => e.length > 0).length;
    if (0 === o) return;
    let a = Math.max(r - t, .001 * o) / o,
     s = n,
     l = 0;
    i.forEach((e, r) => {
     if (0 !== r && (s += +!c), e.length > 0) {
      let r = s + e.length;
      p.push({
       word: e,
       startOffset: s,
       endOffset: r,
       start: u(t + a * l),
       end: u(t + a * (l + 1))
      }), s = r, l += 1
     }
    })
   };
  if (l.forEach(e => {
    if (m === e.startOffset) {
     let t = h(e);
     void 0 !== t && (p.push(t), m = t.endOffset);
     return
    }
    if (m < e.startOffset) {
     let t = h(e);
     if (void 0 !== t) {
      let r = p[p.length - 1]?.end ?? 0;
      g(s.substr(m, e.startOffset - m), r, t.start, m), p.push(t), m = t.endOffset
     }
     return
    }
   }), m < s.length || 0 === s.length) {
   let t = p[p.length - 1],
    r = t?.end ?? 0,
    i = Math.max((0, n.s)((e.end_offset ?? 0) - (e.start_offset ?? 0)), r);
   g(s.substr(m, s.length - m), r, i, m)
  }
  return p
 }

 function m(e) {
  let t = document.querySelector(`[data-uuid="${e}"]`);
  t && t.focus()
 }

 function h(e, t) {
  return t?.[0].uuid === e.uuid
 }

 function g(e, t) {
  return t?.at(-1)?.uuid === e.uuid
 }

 function E() {
  let e = window.getSelection();
  if (!e || !e.isCollapsed || 0 === e.rangeCount) return !1;
  let t = e.anchorNode;
  if (!t) return !1;
  let r = t.nodeType === Node.ELEMENT_NODE ? t : t.parentElement;
  if (!r) return !1;
  let n = r.closest("[data-uuid]");
  if (!n || !n.contains(t)) return !1;
  let i = e.getRangeAt(0),
   o = document.createRange();
  return o.setStart(n, 0), o.setEnd(i.startContainer, i.startOffset), 0 === o.toString().length
 }

 function w() {
  let e = window.getSelection();
  if (!e || !e.isCollapsed || 0 === e.rangeCount) return !1;
  let t = e.anchorNode;
  if (!t) return !1;
  let r = t.nodeType === Node.ELEMENT_NODE ? t : t.parentElement;
  if (!r) return !1;
  let n = r.closest("[data-uuid]");
  if (!n || !n.contains(t)) return !1;
  let i = e.getRangeAt(0),
   o = document.createRange();
  return o.setStart(i.endContainer, i.endOffset), o.setEnd(n, n.childNodes.length), 0 === o.toString().length
 }

 function y() {
  let e = window.getSelection();
  if (!e || !e.anchorNode) return null;
  let t = e.anchorNode,
   r = t instanceof Element ? t.closest("[data-word]") : t.parentElement?.closest("[data-word]"),
   n = t instanceof Element ? t.closest("[data-uuid]") : t.parentElement?.closest("[data-uuid]");
  return !r && n instanceof HTMLElement ? function(e, t, r) {
   if (t.nodeType !== Node.TEXT_NODE || t.parentNode !== e) return null;
   let n = r;
   for (let e = t.previousSibling; e; e = e.previousSibling) {
    let t = e.dataset?.wordId;
    if (t) return {
     wordId: t,
     cursorIndexInWord: (e.textContent?.length ?? 0) + n
    };
    e.nodeType === Node.TEXT_NODE && (n += e.textContent?.length ?? 0)
   }
   for (let e = t.nextSibling; e; e = e.nextSibling) {
    let t = e.dataset?.wordId;
    if (t) return {
     wordId: t,
     cursorIndexInWord: n
    }
   }
   return null
  }(n, t, e.anchorOffset) ?? {
   cursorIndexInWord: e.anchorOffset,
   fallbackUUID: n.dataset.uuid
  } : r instanceof HTMLElement && r.dataset.wordId ? {
   wordId: r.dataset.wordId,
   cursorIndexInWord: function(e) {
    let t = 0;
    for (let r = e.previousSibling; r; r = r.previousSibling) {
     if (r.dataset?.wordId) return 0;
     r.nodeType === Node.TEXT_NODE && (t += r.textContent?.length ?? 0)
    }
    return t
   }(r) + e.anchorOffset
  } : null
 }

 function _(e) {
  var t;
  return {
   word: "",
   start: 0,
   end: (t = e, Math.max(0, (0, n.s)(t.end_offset - t.start_offset))),
   startOffset: 0,
   endOffset: 0,
   wordId: o()
  }
 }

 function I(e, r, n = !0) {
  let i = S(e);
  if (!i || !r) return null;
  let {
   wordId: a,
   cursorIndexInWord: s
  } = r;
  if (!a) return null;
  let l = i.findIndex(e => e.wordId === a);
  if (-1 === l) return null;
  let c = i[l],
   d = l,
   f = [...i],
   p = n ? c.word.trimEnd().length : c.word.length;
  if (s > 0 && s < p) {
   let e, t, r, {
    firstPart: n,
    secondPart: i
   } = ((t = s / ((e = c.word).length || 1)) > 1 ? t = 1 : t < 0 ? t = 0 : Number.isNaN(t) && (t = .5), r = u(c.start * (1 - t) + c.end * t), {
    firstPart: {
     ...c,
     word: e.substring(0, s),
     end: r,
     endOffset: 0
    },
    secondPart: {
     ...c,
     word: e.substring(s),
     start: r,
     startOffset: 0,
     wordId: o()
    }
   });
   f[l] = n, f.splice(l + 1, 0, i), d = l + 1
  } else 0 === s ? d = l : s >= p && (d = l + 1);
  let m = f[d],
   h = e.start_offset + (m?.start ?? c.end) * t.M,
   g = f.slice(0, d),
   E = f.slice(d);
  if (n) {
   let e = g.at(-1);
   e && (e.word = e.word.trimEnd());
   let t = E[0];
   t && (t.word = t.word.trimStart())
  }
  let w = g.filter(e => e.word.length > 0),
   y = E.filter(e => e.word.length > 0);
  return {
   updatedBubble: {
    ...structuredClone(e),
    uuid: e.uuid,
    alignment: w,
    end_offset: Math.round(h),
    transcript: w.map(e => e.word).join("")
   },
   newBubble: {
    ...structuredClone(e),
    uuid: crypto.randomUUID(),
    alignment: y.map(e => ({
     ...e,
     start: u(e.start - (m?.start || 0)),
     end: u(e.end - (m?.start || 0))
    })),
    id: 0,
    start_offset: Math.round(h),
    transcript: y.map(e => e.word).join("")
   }
  }
 }

 function v({
  bubblesToAdd: e,
  bubbles: t,
  deleteCount: r
 }) {
  let n = [...t],
   i = t.findIndex(t => t.uuid === e[0]?.uuid);
  return -1 === i ? t : (n.splice(i, r, ...e), n)
 }

 function b(e, t) {
  let r = t.findIndex(t => t.uuid === e.uuid);
  return r > 0 ? t[r - 1] : null
 }

 function O(e, t) {
  let r = t.findIndex(t => t.uuid === e.uuid);
  return r < t.length - 1 ? t[r + 1] : null
 }

 function S(e) {
  let r = document.querySelector(`[data-uuid="${e.uuid}"]`);
  if (!r || e.alignment.some(e => !e.wordId)) return null;
  let n = function(e) {
   let t, r = new Map,
    n = "";
   for (let i of e.childNodes) {
    let e = i.dataset?.wordId;
    e ? (r.set(e, `${n}${i.textContent??""}`), n = "", t = e) : i.nodeType !== Node.TEXT_NODE || (t ? r.set(t, `${r.get(t)}${i.textContent}`) : n += i.textContent)
   }
   return r
  }(r);
  if (0 === n.size) {
   let n = r.textContent ?? "";
   return [{
    start: 0,
    end: e.end_offset / t.M,
    startOffset: 0,
    endOffset: n.length,
    word: n,
    wordId: o()
   }]
  }
  return e.alignment.map(e => ({
   ...e,
   word: e.wordId ? n.get(e.wordId) : void 0
  })).filter(e => void 0 !== e.word)
 }

 function T(e, r, n = !0) {
  let i = function(e, r, n) {
   var i;
   let o = (i = e, Math.round((r.start_offset - i.start_offset) / t.M * 100) / 100),
    a = S(e),
    s = S(r);
   if (!a || !s) return null;
   let l = a.at(-1),
    c = s[0];
   n && l && c && !/\s$/.test(l.word) && !/^\s/.test(c.word) && (l.word += " ");
   let d = a.map(e => e.word).join("").length;
   return [...a, ...s.map(e => ({
    word: e.word,
    start: u(e.start + o),
    end: u(e.end + o),
    startOffset: e.startOffset + d,
    endOffset: e.endOffset + d,
    wordId: e.wordId
   }))]
  }(e, r, n);
  return i ? {
   ...structuredClone(e),
   alignment: i,
   end_offset: r.end_offset,
   transcript: i.map(e => e.word).join("")
  } : null
 }

 function A(e) {
  let t = e.alignment.at(-1);
  if (!t?.wordId) return;
  let r = document.querySelector(`[data-word-id="${t.wordId}"]`),
   n = document.createRange(),
   i = window.getSelection();
  r && i && (n.selectNodeContents(r.lastChild ?? r), n.collapse(!1), i.removeAllRanges(), i.addRange(n))
 }

 function D(e) {
  return "macOS" === (0, r.N)() ? e.metaKey && "z" === e.key && !e.shiftKey : e.ctrlKey && "z" === e.key && !e.shiftKey
 }

 function M(e) {
  return "macOS" === (0, r.N)() ? e.metaKey && "z" === e.key && e.shiftKey : e.ctrlKey && ("y" === e.key || "z" === e.key && e.shiftKey)
 }

 function R() {
  return new Promise(e => setTimeout(e, 0))
 }

 function N(e) {
  if (e.fallbackUUID && !e.wordId) {
   m(e.fallbackUUID);
   let t = document.querySelector(`[data-uuid="${e.fallbackUUID}"]`)?.firstChild?.firstChild;
   t instanceof Node && C(t, e.cursorIndexInWord);
   return
  }
  if (!e.wordId) return;
  let t = document.querySelector(`span[data-word-id="${e.wordId}"]`),
   r = t?.firstChild;
  if (!r) return;
  let n = t?.closest("[contenteditable]");
  n && document.activeElement !== n && n.focus(), C(r, e.cursorIndexInWord)
 }

 function C(e, t) {
  try {
   let r = document.createRange();
   r.setStart(e, t), r.setEnd(e, t);
   let n = window.getSelection();
   n?.removeAllRanges(), n?.addRange(r)
  } catch {
   console.warn("Unable to move cursor!")
  }
 }

 function P(e, t) {
  return (r, n) => [e(r, n), t(r)]
 }

 function U(e, t) {
  let r = new Map(e.map(e => [e.uuid, e])),
   n = new Map(t.map(e => [e.uuid, e])),
   i = [];
  for (let e of t) {
   let t = r.get(e.uuid);
   t ? t.transcript !== e.transcript && i.push({
    uuid: e.uuid,
    text: e.transcript,
    bubble: e
   }) : i.push({
    uuid: e.uuid,
    text: e.transcript,
    bubble: e
   })
  }
  for (let t of e) n.has(t.uuid) || i.push({
   uuid: t.uuid,
   text: null,
   bubble: t
  });
  return i.length > 0 ? i : null
 }
}, 979585, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(491482);
 e.s(["f", 0, ({
  onSuccess: e,
  onError: n
 }) => (0, r.f)({
  mutationFn: async ({
   checkout_session_id: e
  }) => (await t.g5({
   body: {
    checkout_session_id: e
   },
   throwOnError: !0
  })).data,
  onSuccess: e,
  onError: n
 })])
}, 285728, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(965296),
  n = e.i(672522),
  i = e.i(715835),
  o = e.i(272390);
 e.s(["f", 0, function(e = {}) {
  let {
   enabled: a
  } = e;
  return {
   queryKey: o.l,
   queryFn: async ({
    client: e
   }) => {
    if (!(0, i.A)(e)) {
     let t = await (0, i.C)(e);
     return (0, i.v)(t)
    }
    let r = (await t.sR({
     query: {
      payment_details: !0,
      subscription_history: !0
     },
     throwOnError: !0
    })).data.subscription;
    return e.setQueryData(o.R, r), (0, i.v)(r)
   },
   staleTime: r.A,
   ...e,
   enabled: !1 !== (0, n.f)() && a
  }
 }])
}, 195736, e => {
 "use strict";
 var t = e.i(472293);
 let r = 2 * e.i(965296).H;
 e.s(["f", 0, function(e = {}) {
  return {
   ...e,
   staleTime: r,
   queryKey: ["plans"],
   queryFn: async () => {
    let e = await (0, t.Ox)();
    if (e.error) throw e.data;
    return e.data.plans
   }
  }
 }])
}, 779831, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(965296);
 let n = ["recommended_subscription_action"],
  i = 15 * r.I;
 e.s(["M", 0, function(e, r = {}) {
  return {
   staleTime: i,
   queryKey: n,
   queryFn: async () => (await (0, t.Tl)({
    query: {
     workspace_id: e
    },
    throwOnError: !0
   })).data.data,
   enabled: !!e,
   ...r
  }
 }, "Z", 0, n])
}, 909112, 705296, 836456, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(851691);

 function n(e) {
  return !("created_at" in e) || !("speech_id" in e) || !("transcript" in e)
 }

 function i(e) {
  return !!e && 0 !== e.length && e.every(e => !n(e))
 }
 e.s(["G", 0, 0, "k", 0, function(e) {
  return !!e && !n(e)
 }, "p", 0, i], 705296);
 var o = e.i(638513);

 function a(e, t) {
  if (t) return e?.language_config?.word_separator ?? " ";
  return (0, o.v)(e?.language ?? void 0) ? "" : " "
 }
 e.s(["s", 0, "language_word_separator", "v", 0, a], 836456);
 var s = e.i(427907);
 class u extends Error {
  otid;
  name;
  constructor(e) {
   super(`No access to speech ${e}`), this.otid = e, this.name = "NoAccessSpeechError"
  }
 }
 class l extends Error {
  otid;
  name;
  constructor(e) {
   super(`Speech not found: ${e}`), this.otid = e, this.name = "SpeechNotFoundError"
  }
 }
 class c extends Error {
  speech;
  name;
  constructor(e) {
   super(`Live event has ended for speech ${e.otid}`), this.speech = e, this.name = "LiveEventEndedSpeechError"
  }
 }
 e.s(["x", 0, c, "a", 0, u, "b", 0, l, "g", 0, function(e, n = {}, o = !1) {
  return {
   ...n,
   queryKey: ["speech", e],
   queryFn: async () => {
    let n = await t.ml({
     query: {
      otid: e
     }
    });
    if (n.error?.code === 17) throw new u(e);
    if (n.error?.code === 13) throw new l(e);
    if (n.data?.code === 65) throw new c(n.data.speech);
    if (n.error) throw Error("Failed to fetch user speech");
    let d = n.data.speech;
    if (i(d.transcripts) && (d.transcripts = d.transcripts.map((e, t) => ({
      ...e,
      source_block_index: t
     })).filter(e => !!e.transcript)), d.images && d.images.length > 0 && (d.images = d.images.map(e => ({
      ...e,
      image_url: (0, s.$)(e.image_url)
     }))), d.transcripts && d.transcripts.length > 0) {
     let e = "" !== a(d, o);
     d.transcripts = d.transcripts.map(t => ({
      ...t,
      alignment: (0, r.r)(t, e)
     }))
    }
    return d
   }
  }
 }], 909112)
}, 715835, 272390, e => {
 "use strict";
 var t = e.i(472293);
 let r = ["subscription"],
  n = ["payment-details"];
 e.s(["l", 0, n, "R", 0, r], 272390);
 let i = new WeakMap;

 function o(e) {
  return {
   billing_contact_email: e.billing_contact_email,
   payment_history: e.payment_history ?? [],
   payment_methods: e.payment_methods ?? [],
   stripe_credits: e.stripe_credits ?? 0
  }
 }
 e.s(["C", 0, function(e) {
  let a = e.getQueryData(r);
  if (a) return Promise.resolve(a);
  let s = i.get(e);
  if (s) return s;
  let u = t.sR({
   query: {
    payment_details: !0,
    subscription_history: !0
   },
   throwOnError: !0
  }).then(t => {
   let i = t.data.subscription;
   return e.setQueryData(r, i), e.setQueryData(n, o(i)), i
  }).finally(() => {
   i.delete(e)
  });
  return i.set(e, u), u
 }, "A", 0, function(e) {
  return void 0 !== e.getQueryData(r)
 }, "v", 0, o], 715835)
}, 565729, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(965296),
  n = e.i(672522),
  i = e.i(715835),
  o = e.i(272390);
 e.s(["f", 0, function(e = {}) {
  let {
   enabled: a
  } = e;
  return {
   queryKey: o.R,
   queryFn: async ({
    client: e
   }) => (0, i.A)(e) ? (await t.sR({
    query: {
     subscription_history: !0
    },
    throwOnError: !0
   })).data.subscription : (0, i.C)(e),
   staleTime: 15 * r.I,
   ...e,
   enabled: !1 !== (0, n.f)() && a
  }
 }])
}, 970932, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(965296),
  n = e.i(672522);
 e.s(["f", 0, function() {
  return {
   queryKey: ["user/features"],
   queryFn: async () => (await t.wX({
    throwOnError: !0
   })).data.user.features,
   staleTime: 30 * r.I,
   enabled: !1 !== (0, n.f)()
  }
 }])
}, 158299, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(965296);
 let n = ["user"],
  i = 2 * r.H;
 e.s(["f", 0, function(e = {}) {
  return {
   staleTime: i,
   queryKey: n,
   queryFn: async () => (await (0, t.w2)({
    throwOnError: !0
   })).data,
   ...e
  }
 }])
}, 57993, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(965296),
  n = e.i(672522);
 let i = ["workspace"];
 e.s(["Q", 0, i, "h", 0, function({
  enabled: e,
  serializer: o
 } = {}) {
  return {
   queryKey: o ? [...i, o] : i,
   enabled: !1 !== (0, n.f)() && e,
   queryFn: async () => {
    let e = await (0, t.GJ)({
     query: o ? {
      serializer: o
     } : {}
    });
    if (!e.error) return e.data;
    if (e.response?.status === 404) return null;
    throw e.error
   },
   staleTime: r.H,
   retry: 3
  }
 }])
}, 609311, e => {
 "use strict";
 var t = e.i(408491);
 e.s(["f", 0, function({
  loggerName: e,
  eventName: r,
  section: n
 }) {
  let i = (0, t.$)(e);
  return e => {
   i.error({
    eventName: r,
    error: e,
    attributes: n ? {
     Section: n
    } : void 0
   })
  }
 }])
}, 516772, 366170, 484402, e => {
 "use strict";
 var t = e.i(215435),
  r = e.i(437086),
  n = e.i(146524),
  i = e.i(562208);
 let o = (0, n.createContext)(null);
 e.s(["f", 0, o], 366170);
 var a = e.i(408491),
  s = e.i(754971);
 let u = ["for-you", "mine", "all", "shared", "trash"],
  l = (0, a.$)("clean-home.feed");

 function c(e) {
  return u.some(t => t === e)
 }
 i.H.MY_CONVERSATION, i.H.SHARED_CONVERSATION, i.H.ALL_CONVERSATION, i.H.DELETED_CONVERSATION;
 let d = {
  "for-you": {
   labelKey: "forYou",
   legacyPathUrl: i.H.HOME
  },
  mine: {
   labelKey: "myConversationsClean",
   legacyPathUrl: i.H.MY_CONVERSATION,
   source: "nofolder"
  },
  shared: {
   labelKey: "sharedWithMeClean",
   legacyPathUrl: i.H.SHARED_CONVERSATION,
   source: "shared"
  },
  all: {
   labelKey: "allConversationsClean",
   legacyPathUrl: i.H.ALL_CONVERSATION,
   source: "all"
  },
  trash: {
   labelKey: "trash",
   legacyPathUrl: i.H.DELETED_CONVERSATION
  }
 };

 function f(e, t) {
  return "for-you" === t || "trash" === t || "nofolder" === e || "shared" === e || "all" === e
 }
 e.s(["C", 0, d, "Q", 0, u, "d", 0, function(e) {
  let t = Array.isArray(e) ? e[0] : e;
  return t && !c(t) && l.warn({
   eventName: "CleanHomeFeed_UnknownFeedValue",
   attributes: {
    value: String(t)
   }
  }), c(t) ? t : "for-you"
 }, "M", 0, function(e) {
  return f(d[e].source, e) ? s.Y : s.c
 }, "Y", 0, function(e, t = "") {
  let r = new URLSearchParams(t);
  return r.set("feed", e), `/${i.H.HOME}?${r.toString()}`
 }, "g", 0, f], 484402);
 var p = e.i(427907);
 let m = {
  [i.H.FOLDER]: {
   default: t.Uc.folders,
   children: t.Uc.folderDetail
  },
  [i.H.GROUP]: {
   default: t.Uc.group_list,
   children: t.Uc.group
  },
  [i.H.MY_NOTES]: {
   default: t.Uc.myConversations
  },
  [i.H.SHARED_CONVERSATION]: {
   default: t.Uc.sharedWithMe
  },
  [i.H.ALL_CONVERSATION]: {
   default: t.Uc.allConversations
  },
  [i.H.HOME]: {
   default: t.Uc.homeFeed
  },
  [i.H.RECORDING]: {
   default: t.Uc.recording
  },
  [i.H.CONVERSATION_PAGE]: {
   default: t.Uc.conversation
  },
  [i.H.MEETING_URL]: {
   default: t.Uc.emptyState
  },
  [i.H.MANAGE_TEAM]: {
   default: t.Uc.manageWorkspace
  }
 };
 e.s(["f", 0, function() {
  let e = (0, r.usePathname)(),
   t = (0, n.useContext)(o);
  return {
   screen: (0, n.useMemo)(() => {
    let r = t ? d[t].legacyPathUrl : e;
    for (let [e, t] of Object.entries(m))
     if ((0, p.M)(r, e)) return t.children && (0, p.M)(r, e, {
      isChildren: !0
     }) ? t.children : t.default
   }, [e, t])
  }
 }], 516772)
}, 410086, e => {
 "use strict";
 var t = e.i(832531),
  r = e.i(970932);
 e.s(["f", 0, function() {
  return (0, t.f)((0, r.f)())
 }])
}, 252809, e => {
 "use strict";
 var t = e.i(832531),
  r = e.i(146524),
  n = e.i(195736),
  i = e.i(276508),
  o = e.i(907811);
 e.s(["f", 0, ({
  planType: e,
  isEdu: a
 }) => {
  let {
   data: s,
   isLoading: u
  } = (0, t.f)((0, n.f)()), l = (0, r.useMemo)(() => s?.filter(e => null !== e.stripe_plan_id), [s]), {
   annualPlan: c,
   monthlyPlan: d
  } = (0, r.useMemo)(() => {
   let t = l?.filter(t => a && e === i.Y.PREMIUM ? (0, o.m)(t) : (0, o.$)(t, e));
   return {
    annualPlan: t?.find(e => e.payment_period_type === i.P.YEAR),
    monthlyPlan: t?.find(e => e.payment_period_type === i.P.MONTH)
   }
  }, [l, a, e]);
  return {
   annualPlan: c,
   monthlyPlan: d,
   isLoading: u
  }
 }])
}, 794678, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524);
 let n = {
   browser: {},
   os: {},
   platform: {},
   engine: {}
  },
  i = (0, r.createContext)({
   parsedResult: n
  });
 e.s(["DeviceInfoProvider", 0, function(e) {
  let {
   children: o,
   parsedResult: a
  } = e, s = (0, r.useMemo)(() => ({
   parsedResult: a ?? n
  }), [a]);
  return (0, t.jsx)(i.Provider, {
   value: s,
   children: o
  })
 }, "useDeviceInfo", 0, function() {
  return (0, r.useContext)(i)
 }])
}, 538627, e => {
 "use strict";
 var t = e.i(832531),
  r = e.i(57993);
 e.s(["f", 0, function({
  enabled: e
 } = {}) {
  let {
   data: n,
   isLoading: i,
   isError: o,
   error: a
  } = (0, t.f)((0, r.h)({
   enabled: e
  })), s = n?.workspace ?? null, u = null == n ? null : n.workspace_role ?? null, l = n ? {
   isSuperuser: n.is_superuser ?? null,
   isAdmin: n.is_admin ?? null,
   isSuperAdmin: !!s?.settings?.enable_super_admin && 2 === u
  } : null, c = i ? null : !!s;
  return {
   workspace: s,
   adminStatus: l,
   isLoading: i,
   isError: o,
   error: a,
   hasWorkspace: c,
   workspaceRole: u
  }
 }], 538627)
}, 808655, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(743651),
  n = e.i(475999),
  i = e.i(674609);

 function o() {
  return (0, t.jsx)("div", {
   "data-testid": "loading-modal-content",
   className: "flex justify-center items-center min-h-[min(200px,50vh)]",
   children: (0, t.jsx)(r.f, {
    "data-testid": "loading-modal-spinner",
    size: "xlg"
   })
  })
 }
 e.s(["f", 0, function({
  size: e = "sm",
  isOpen: r = !0,
  title: a,
  Header: s,
  ...u
 }) {
  let l = a || s ? {
   title: a,
   Header: s
  } : {
   Header: (0, t.jsx)("span", {})
  };
  return (0, t.jsx)(i.f, {
   size: e,
   isOpen: r,
   ...u,
   ...l,
   "data-testid": "loading-modal",
   children: (0, t.jsx)(n.d, {
    children: (0, t.jsx)(o, {})
   })
  })
 }])
}, 711286, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(606214),
  n = e.i(824504);
 let i = (0, r.g)(null),
  o = (0, r.g)({});
 e.s(["M", 0, function(e) {
  let {
   children: r,
   modalKey: a,
   modalData: s,
   ...u
  } = e, [l, c] = (0, n.q)(i), d = (0, n.F)(o);
  return (0, t.jsx)("span", {
   onClick: () => {
    l === a ? (c(null), d({})) : (c(a), d(s))
   },
   ...u,
   children: r
  })
 }, "J", 0, i, "C", 0, function() {
  let [e, t] = (0, n.q)(i), [r, a] = (0, n.q)(o);
  return {
   activeModalKey: e,
   modalData: r,
   showModal: (e, r) => {
    t(e), a(r ?? {})
   },
   hideModal() {
    t(null), a({})
   }
  }
 }, "i", 0, function(e) {
  let [t, r] = (0, n.q)(i), [a, s] = (0, n.q)(o);
  return {
   activeModalKey: t,
   modalData: a,
   showModal(t, n) {
    r(t ?? e), s(n ?? {})
   },
   hideModal() {
    r(null), s({})
   },
   isActive: t === e,
   toggle() {
    r(t => t === e ? (s({}), null) : (s({}), e))
   }
  }
 }])
}, 537472, 922664, e => {
 "use strict";
 var t = e.i(606214);
 let r = {
  planInfo: "plan-info",
  planSelection: "plan-selection",
  checkout: "checkout"
 };
 e.s(["N", 0, "MMMM d, yyyy", "r", 0, r], 922664);
 let n = (0, t.g)(r.planSelection),
  i = (0, t.g)("yearly"),
  o = (0, t.g)({
   premiumFeature: null,
   checkoutEntryPoint: null
  });
 e.s(["m", 0, i, "h", 0, o, "c", 0, n], 537472)
}, 165123, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(962482),
  n = e.i(994891),
  i = e.i(606214),
  o = e.i(824504),
  a = e.i(146524),
  s = e.i(330436),
  u = e.i(808655),
  l = e.i(820585);
 let c = (0, i.g)([]);
 s.f && (c.debugLabel = "inlineDialogsAtom");
 let d = 0;

 function f(e, t) {
  t.set(c, t => t.filter(t => t.id !== e))
 }

 function p(e, t, r) {
  r.set(c, r => [{
   id: e,
   element: t
  }, ...r.filter(t => t.id !== e)])
 }
 class m extends Error {
  name = "DialogAborted";
  message = "Dialog was aborted by AbortSignal"
 }
 e.s(["M", 0, function() {
  let [e, n] = (0, a.useState)(!1), i = (0, o.f)(), s = (0, o.y)(c, {
   store: i
  });
  if ((0, a.useEffect)(() => n(!0)), !e) return null;
  let u = s[0]?.element ?? null;
  return (0, t.jsx)(r.z, {
   children: u
  })
 }, "G", 0, function(e, r) {
  if (n.l) throw Error("Expect to only run on client");
  let i = (0, l.f)();
  return new Promise((n, o) => {
   let a = r?.abortSignal;
   a?.aborted && o(new m);
   let s = ++d;
   a?.addEventListener("abort", () => {
    f(s, i), o(new m)
   }, {
    once: !0
   }), p(s, r?.fallback ?? (0, t.jsx)(u.f, {}), i), e({
    done: e => {
     f(s, i), n(e)
    },
    abortSignal: a
   }).then(e => {
    a?.aborted || p(s, (0, t.jsx)(t.Fragment, {
     children: e
    }), i)
   })
  })
 }])
}, 276508, e => {
 "use strict";
 e.s(["V", 0, {
  ACADEMIC: "academic",
  REGULAR: "regular",
  EDUCATION: "education",
  NONPROFIT: "nonprofit"
 }, "Y", 0, {
  REWARD: "reward",
  FREE: "free",
  PREMIUM: "premium",
  TEAM: "team",
  FREE_TEAM: "team_free",
  FREE_TEAM_PRO: "team_free_pro",
  ENTERPRISE: "enterprise",
  PREMIUM_TRIAL: "premium_trial"
 }, "e", 0, {
  PAYMENT_CREDIT_CARD: "credit_card",
  PAYMENT_APPLE_IN_APP_PURCHASE: "apple_iap",
  PAYMENT_GOOGLE_IN_APP_PURCHASE: "google_iap",
  PAYMENT_COUPON: "coupon",
  PAYMENT_FREE: "free",
  PAYMENT_REWARD: "reward"
 }, "P", 0, {
  YEAR: "year",
  MONTH: "month"
 }, "k", 0, {
  CC_PRO_WS_TRIAL: "cc_pro_ws_trial",
  CC_TEAM_WS_TRIAL: "cc_team_ws_trial",
  NP_PRO_WS_TRIAL: "np_pro_ws_trial"
 }])
}, 455707, 791525, e => {
 "use strict";
 let t, r, n, i;
 var o = e.i(265535);
 let a = (e, t) => t.some(t => e instanceof t),
  s = new WeakMap,
  u = new WeakMap,
  l = new WeakMap,
  c = {
   get(e, t, r) {
    if (e instanceof IDBTransaction) {
     if ("done" === t) return s.get(e);
     if ("store" === t) return r.objectStoreNames[1] ? void 0 : r.objectStore(r.objectStoreNames[0])
    }
    return d(e[t])
   },
   set: (e, t, r) => (e[t] = r, !0),
   has: (e, t) => e instanceof IDBTransaction && ("done" === t || "store" === t) || t in e
  };

 function d(e) {
  if (e instanceof IDBRequest) {
   let t;
   return t = new Promise((t, r) => {
    let n = () => {
      e.removeEventListener("success", i), e.removeEventListener("error", o)
     },
     i = () => {
      t(d(e.result)), n()
     },
     o = () => {
      r(e.error), n()
     };
    e.addEventListener("success", i), e.addEventListener("error", o)
   }), l.set(t, e), t
  }
  if (u.has(e)) return u.get(e);
  let n = function(e) {
   if ("function" == typeof e) return (r || (r = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(e) ? function(...t) {
    return e.apply(f(this), t), d(this.request)
   } : function(...t) {
    return d(e.apply(f(this), t))
   };
   return (e instanceof IDBTransaction && function(e) {
    if (s.has(e)) return;
    let t = new Promise((t, r) => {
     let n = () => {
       e.removeEventListener("complete", i), e.removeEventListener("error", o), e.removeEventListener("abort", o)
      },
      i = () => {
       t(), n()
      },
      o = () => {
       r(e.error || new DOMException("AbortError", "AbortError")), n()
      };
     e.addEventListener("complete", i), e.addEventListener("error", o), e.addEventListener("abort", o)
    });
    s.set(e, t)
   }(e), a(e, t || (t = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction]))) ? new Proxy(e, c) : e
  }(e);
  return n !== e && (u.set(e, n), l.set(n, e)), n
 }
 let f = e => l.get(e),
  p = ["get", "getKey", "getAll", "getAllKeys", "count"],
  m = ["put", "add", "delete", "clear"],
  h = new Map;

 function g(e, t) {
  if (!(e instanceof IDBDatabase && !(t in e) && "string" == typeof t)) return;
  if (h.get(t)) return h.get(t);
  let r = t.replace(/FromIndex$/, ""),
   n = t !== r,
   i = m.includes(r);
  if (!(r in (n ? IDBIndex : IDBObjectStore).prototype) || !(i || p.includes(r))) return;
  let o = async function(e, ...t) {
   let o = this.transaction(e, i ? "readwrite" : "readonly"),
    a = o.store;
   return n && (a = a.index(t.shift())), (await Promise.all([a[r](...t), i && o.done]))[0]
  };
  return h.set(t, o), o
 }
 c = {
  ...n = c,
  get: (e, t, r) => g(e, t) || n.get(e, t, r),
  has: (e, t) => !!g(e, t) || n.has(e, t)
 };
 let E = ["continue", "continuePrimaryKey", "advance"],
  w = {},
  y = new WeakMap,
  _ = new WeakMap,
  I = {
   get(e, t) {
    if (!E.includes(t)) return e[t];
    let r = w[t];
    return r || (r = w[t] = function(...e) {
     y.set(this, _.get(this)[t](...e))
    }), r
   }
  };
 async function* v(...e) {
  let t = this;
  if (t instanceof IDBCursor || (t = await t.openCursor(...e)), !t) return;
  let r = new Proxy(t, I);
  for (_.set(r, t), l.set(r, f(t)); t;) yield r, t = await (y.get(r) || t.continue()), y.delete(r)
 }

 function b(e, t) {
  return t === Symbol.asyncIterator && a(e, [IDBIndex, IDBObjectStore, IDBCursor]) || "iterate" === t && a(e, [IDBIndex, IDBObjectStore])
 }
 c = {
  ...i = c,
  get: (e, t, r) => b(e, t) ? v : i.get(e, t, r),
  has: (e, t) => b(e, t) || i.has(e, t)
 };
 var O = e.i(356305),
  S = e.i(766366),
  T = e.i(965296);
 let A = {
  reconnectionDelay: () => T.I
 };
 class D extends Error {
  name = "IndexedDBError"
 }
 class M extends D {
  name = "IndexedDBConnectionError";
  reason;
  constructor(e, t) {
   super(`IndexedDb connection error: ${e}`, {
    cause: t
   }), this.reason = e
  }
 }
 class R extends D {
  name = "IndexedDBQueryError";
  constructor(e) {
   super("IndexedDb query failed", {
    cause: e
   })
  }
 }
 e.s(["f", 0, function(e) {
  let t, r, n, {
    dbName: i,
    dbVersion: a,
    ...s
   } = e,
   u = {
    ...A,
    ...s
   },
   l = !1,
   c = !1,
   f = !1,
   p = -1,
   m = a;
  async function h() {
   if (l || !c) return;
   l = !0;
   let e = r = r ?? (0, S.X)();
   p++;
   try {
    let o = u.reconnectionDelay({
     retryCount: p
    });
    if (p > 0 && o && await (0, O.s)(o), await g(), f) {
     l = !1;
     return
    }
    n = (0, S.X)(), t = await
    function(e, t, {
     blocked: r,
     upgrade: n,
     blocking: i,
     terminated: o
    } = {}) {
     let a = indexedDB.open(e, t),
      s = d(a);
     return n && a.addEventListener("upgradeneeded", e => {
      n(d(a.result), e.oldVersion, e.newVersion, d(a.transaction), e)
     }), r && a.addEventListener("blocked", e => r(e.oldVersion, e.newVersion, e)), s.then(e => {
      o && e.addEventListener("close", () => o()), i && e.addEventListener("versionchange", e => i(e.oldVersion, e.newVersion, e))
     }).catch(() => {}), s
    }(i, m, {
     upgrade: (e, t, r, ...n) => {
      if (a < m) throw m = t, new M("cannot upgrade");
      u.onUpgrade?.(e, t, r, ...n)
     },
     blocking: (e, t) => {
      m = Math.max(m, t ?? m), y()
     },
     terminated: () => {
      t = void 0, r?.resolve(!1), r = void 0;
      let e = new M("terminated");
      u.onError?.(e), h()
     }
    }), l = !1, p = -1, e.resolve(!0), n.resolve(!0)
   } catch (t) {
    l = !1, n?.resolve(!1);
    let e = new M("unexpected", t);
    u.onError?.(e), h(), await r?.promise
   }
  }
  async function g() {
   try {
    if ("function" != typeof window?.indexedDB?.databases) return;
    let e = await indexedDB.databases(),
     t = e.find(e => e.name === i)?.version ?? null;
    if (null == t) return;
    t > m && (m = t)
   } catch (t) {
    let e = new M("version check failed", t);
    u.onError?.(e)
   }
  }
  async function E(e, n) {
   let {
    timeout: i,
    numRetries: a = 0,
    retryDelay: s,
    retryBackoff: l
   } = n ?? {};
   return await (0, O.E)({
    times: a + 1,
    delay: s,
    backoff: l
   }, async () => {
    let n = !1,
     a = async () => {
      if (!n) {
       if (!t) {
        if ((0, o.f)(r, "connection closed"), await r.promise, n) return;
        (0, o.f)(t, "missing connection")
       }
       return await e(t)
      }
     };
    try {
     if (null == i) return await a();
     return await (0, S.k)(a(), {
      timeout: i,
      throwOnTimeout: !0
     })
    } catch (t) {
     n = !0;
     let e = t instanceof D ? t : new R(t);
     throw u.onError?.(e), e
    }
   })
  }
  async function w(e, t, r, n) {
   return await E(async n => {
    let i = await n.transaction(e, t);
    try {
     let e = await r(i);
     return await i.done, e
    } catch (e) {
     throw i.abort(), e
    }
   }, n)
  }
  async function y() {
   c = !0, f = !1, t && await _(), h(), await r?.promise
  }
  async function _() {
   await n?.promise, t && (t.close(), t = void 0, r?.resolve(!1), r = void 0, p = -1)
  }
  return {
   connect: function() {
    c || (c = !0, f = !1, t ? y() : h())
   },
   reconnect: y,
   query: E,
   transaction: w,
   close: async function() {
    c = !1, f = !0, r?.resolve(!1), r = void 0, await _()
   }
  }
 }], 791525), e.s([], 455707)
}, 820585, e => {
 "use strict";
 let t;
 var r = e.i(606214);
 e.s(["f", 0, function() {
  return t || (t = (0, r.s)()), t
 }])
}, 25535, e => {
 "use strict";
 var t = e.i(852495),
  r = e.i(491359);
 t.registerLocale(e.r(266446));
 let n = [...Object.entries(t.getNames("en", {
   select: "alias"
  })).map(([e, t]) => ({
   value: e,
   label: t
  }))],
  i = new Set(["AE"]);

 function o(e) {
  return !i.has(e)
 }
 let a = new Set(["US", "CA"]);
 e.s(["v", 0, n, "S", 0, function(e) {
  return a.has(e)
 }, "d", 0, o, "a", 0, function(e) {
  return n.find(t => t.value === e)?.label ?? ""
 }, "B", 0, function(e, t) {
  return !!t && (!o(t) || "CA" === t || !(0, r.$)(t) || (0, r.d)(e, t))
 }])
}, 254616, e => {
 "use strict";
 var t = e.i(953470);
 e.s(["f", 0, function(e, r) {
  return (0, t.h)(t => {
   let n, i, o = !!t.requestIdleCallback,
    a = () => {
     null != n && clearTimeout(n), null != i && t.cancelIdleCallback(i)
    },
    s = () => {
     try {
      e(t)
     } finally {
      a()
     }
    };
   return o ? i = t.requestIdleCallback(s, r) : n = setTimeout(s, 0), a
  }, () => {})
 }])
}, 907811, e => {
 "use strict";
 e.i(575213);
 var t = e.i(393527),
  r = e.i(342429),
  n = e.i(562208),
  i = e.i(965296),
  o = e.i(276508),
  a = e.i(319524);

 function s(e, t) {
  let r = t?.new_plan?.id ?? t?.plan_id;
  return e?.find(e => e.id === r)
 }
 let u = [o.Y.PREMIUM, o.Y.REWARD, o.Y.TEAM, o.Y.ENTERPRISE];
 e.s(["q", 0, s, "z", 0, function(e) {
  return e.new_plan ?? e.plan
 }, "X", 0, function(e) {
  if (e) {
   if (e?.import_quota === null) return "unlimited";
   if (e?.import_quota === 0) return "three_lifetime";
   if (e?.import_quota && Number(e.import_quota) > 0) return Number(e.import_quota)
  }
  return null
 }, "U", 0, function(e, r) {
  var n = function(e, t) {
   let r = t[e];
   if (!r) throw Error(`Feature ${e} is not found`);
   if (!Array.isArray(r)) throw Error(`Expected an array of plan types for feature ${e}`);
   let n = new Set(Object.values(o.Y));
   if (r.some(e => !n.has(e))) throw Error(`Invalid plan type: ${r.join(", ")}`);
   return r
  }(e, r);
  for (let e of t.M)
   if (n.includes(e)) return e;
  return null
 }, "v", 0, function(e) {
  return "year" === e.payment_period_type ? Number(e.price) / 12 : Number(e.price)
 }, "E", 0, function(e) {
  return "year" === e.cycle ? Number(e.price) / 12 : Number(e.price)
 }, "L", 0, function(e) {
  let {
   seconds_left: t,
   seconds_quota: r,
   cycle_end_at: n
  } = e, o = Math.max(0, r - t), s = (0, a.b)(o, "minutes", "round"), u = (0, a.b)(t, "minutes", "floor"), l = r > 0 ? t / r : null, c = !(r > 0) || t > 0, d = new Date(1e3 * n);
  return {
   minutesUsed: s,
   remainingMinutes: u,
   remainingPercentage: l,
   hasRemainingQuota: c,
   daysToCycleEnd: Math.ceil(Math.max(0, d.getTime() - Date.now()) / i.A),
   cycleEndDate: d
  }
 }, "K", 0, function(e) {
  switch (e) {
   case "free":
   case "team_free":
   case "team_free_pro":
   case "reward":
    return {
     url: n.H.PURCHASE_PRO_PLAN, name: "Pro", upgradePlan: "premium"
    };
   case "premium":
   case "premium_trial":
    return {
     url: n.H.PURCHASE_TEAM_PLAN, name: "Business", upgradePlan: "team"
    };
   case "team":
    return {
     url: r.q, name: "Enterprise", upgradePlan: "enterprise"
    };
   default:
    return {
     url: `${n.H.SETTINGS_PLAN}`, name: "Upgrade"
    }
  }
 }, "o", 0, function(e, t) {
  let r, n = ((r = t?.new_plan) && "object" == typeof r ? r.type : t?.plan?.type) ?? s(e, t)?.type;
  return null != n && u.includes(n)
 }, "D", 0, function(e) {
  return e.type === o.Y.ENTERPRISE
 }, "w", 0, function(e) {
  return e.type === o.Y.FREE_TEAM
 }, "m", 0, e => e.type === o.Y.PREMIUM && e.discount_type === o.V.ACADEMIC, "N", 0, function(e) {
  return e.type === o.Y.TEAM
 }, "$", 0, (e, t) => e.is_team && e.type === t && e.discount_type !== o.V.ACADEMIC])
}, 766366, e => {
 "use strict";
 async function t(e, t) {
  let r;
  try {
   let {
    timeout: n,
    throwOnTimeout: i = !1,
    timeoutError: o
   } = t, a = await Promise.race([e, new Promise(e => {
    r = setTimeout(e, n)
   }).then(() => {
    if (i) throw o ?? Error("timeout")
   })]);
   return clearTimeout(r), a
  } catch (e) {
   throw clearTimeout(r), e
  }
 }
 e.s(["X", 0, function() {
  let e, t;
  return Promise?.withResolvers ? Promise.withResolvers() : {
   promise: new Promise((r, n) => {
    e = r, t = n
   }),
   resolve: e,
   reject: t
  }
 }, "k", 0, t])
}, 238523, 645199, e => {
 "use strict";
 var t = e.i(536142);
 let r = {
  UNSPECIFIED: "UNSPECIFIED",
  RECORDING: "RECORDING",
  PAUSED: "PAUSED",
  STOPPED: "STOPPED",
  CONNECTION_LOST: "CONNECTION_LOST",
  ALL_DONE: "ALL_DONE"
 };

 function n(e, t) {
  return t?.isAdhocRecordingLive != null ? t.isAdhocRecordingLive : e?.speech_processing_state === r.RECORDING || e?.speech_processing_state === r.PAUSED || e?.live_status === "live" || e?.live_status === "intermission"
 }

 function i(e) {
  return !(!e || e.appid !== t.T.OTTER_VA || (e.duration ?? 0) > 0 || !0 === e.process_finished || n(e)) && "ended" !== e.live_status
 }
 e.s(["f", 0, r], 645199), e.s(["H", 0, i, "r", 0, n, "E", 0, function(e, t) {
  return n(e, t) || i(e)
 }], 238523)
}, 25483, e => {
 "use strict";
 let t = e => !!(e?.block_transcript_display || e?.block_transcript_display_data_retention);
 e.s(["I", 0, ({
  speech: e,
  workspace: r,
  effectiveSettings: n,
  isWorkspaceLoading: i,
  isEffectiveSettingsLoading: o
 }) => !!(i || o || (n?.block_transcript_display ?? !!r?.settings?.block_transcript_display) || t(e)), "l", 0, e => !!e?.block_transcript_display_data_retention, "d", 0, e => !!e?.block_summary_display_data_retention, "r", 0, e => !!(e?.block_summary_display || e?.block_summary_display_data_retention), "o", 0, t, "Z", 0, t, "S", 0, e => !!e?.block_transcript_display])
}, 319524, 491939, e => {
 "use strict";
 var t = e.i(664177),
  r = e.i(222496),
  n = e.i(612855);

 function i(e, t) {
  var i;
  let o;
  return i = 1e3 * t, o = +(0, r.f)(e), (0, n.f)(e, o + i)
 }
 e.s(["f", 0, i], 491939), e.i(457166);
 var o = e.i(516779),
  a = e.i(571529),
  s = e.i(965296);

 function u(e, r, n = "round") {
  switch (r) {
   case "seconds":
    return l(e, n);
   case "minutes":
    return l(e / s.o, n);
   case "hours":
    return l(e / s.Y, n);
   case "days":
    return l(e / s.R, n);
   default:
    throw new t.f(r)
  }
 }

 function l(e, r) {
  switch (r) {
   case "floor":
    return Math.floor(e);
   case "round":
    return Math.round(e);
   case "ceil":
    return Math.ceil(e);
   case "none":
    return e;
   default:
    throw new t.f(r)
  }
 }
 e.s(["t", 0, function(e, t, r = "round") {
  return u(e / s.d, t, r)
 }, "b", 0, u, "u", 0, function(e, t) {
  let r = 1e3 * e,
   n = i(new Date(0), e),
   u = (0, a.f)(n, "UTC");
  return t ? (0, o.f)(u, "HH:mm:ss") : r < s.H ? (0, o.f)(u, "m:ss") : (0, o.f)(u, "H:mm:ss")
 }, "f", 0, function(e) {
  let t = Math.floor(e / 3600),
   r = Math.floor(e / 60) % 60,
   n = Math.floor(e % 60),
   i = "";
  return 0 === t ? i += `${r}:` : (i = `${t}:`, r < 10 ? i += `0${r}:` : i += `${r}:`), n < 10 ? i += `0${n}` : i += `${n}`, i
 }, "j", 0, function(e) {
  let t = Math.max(0, Math.round(e)),
   r = Math.floor(t / s.Y),
   n = Math.floor(t % s.Y / s.o),
   i = t % s.o,
   o = "";
  return r > 0 && (o += `${r}h`), n > 0 && (o += `${n}m`), (i > 0 || "" === o) && (o += `${i}s`), o
 }, "U", 0, function(e) {
  let t = Math.floor(e / 3600),
   r = Math.floor((e - 3600 * t) / 60),
   n = Math.floor(e - 3600 * t - 60 * r),
   i = "";
  return t > 0 && (i += `${t} h `), r > 0 && (i += `${r} min `), n > 0 && "" === i && (i += `${n} sec `), i.trim()
 }], 319524)
}, 427907, e => {
 "use strict";
 var t = e.i(536142),
  r = e.i(562208);
 let n = "https://assets.staging.otter.ai";

 function i(e, t, r) {
  let {
   isChildren: n = !1
  } = r ?? {};

  function i(e) {
   let t = e;
   return "/" === t.charAt(0) && (t = t.substring(1)), "/" === t.charAt(t.length - 1) && (t = t.substring(0, t.length - 1)), t
  }
  let o = i(e),
   a = i(t);
  return !!o.startsWith(a) && (o.length === a.length ? !n : "/" === o[a.length])
 }
 e.s(["c", 0, n, "d", 0, function(e, t) {
  let r = new URL(e, window.location.origin);
  return r.searchParams.set("r", t), r.pathname + r.search
 }, "x", 0, function(e) {
  return e || n
 }, "y", 0, function(e) {
  return i(e, r.H.GROUP) || i(e, r.H.DIRECT_MESSAGES) || i(e, r.H.SUGGESTED_CHANNELS)
 }, "o", 0, function(e) {
  try {
   return new URL(e), !0
  } catch {
   return !1
  }
 }, "M", 0, i, "$", 0, function(e) {
  if (!e) return "";
  if (/.s3(?:\.[a-z0-9-]+[a-z0-9])?.amazonaws.com/g.test(e)) return e;
  try {
   let r = e.split("//")[1];
   return t.k + r.slice(r.indexOf("/"))
  } catch {
   return ""
  }
 }])
}, 473512, e => {
 "use strict";
 var t = e.i(766366);
 class r extends Error {
  name = "LockRequestAbortError";
  constructor() {
   super("abort: lock released")
  }
 }
 e.s(["K", 0, r, "I", 0, function(e) {
  let {
   resourceKey: n,
   options: i,
   onError: o
  } = e;
  try {
   let e, {
     promise: a,
     resolve: s
    } = (0, t.X)(),
    u = !1,
    l = new AbortController,
    c = l.signal,
    d = !i.ifAvailable && !i.steal,
    f = navigator.locks.request(n, {
     ...i,
     ...d && {
      signal: c
     }
    }, async r => {
     if (s(!!r), r && !u) {
      let {
       promise: r,
       resolve: n
      } = (0, t.X)();
      return e = () => n(), r
     }
    });
   return {
    requestPromise: (async () => {
     try {
      await Promise.race([a, f]);
      let e = await a;
      if (!e) throw Error("lock denied");
      return {
       hasLock: e
      }
     } catch (e) {
      return o?.(e), s(!1), {
       hasLock: !1
      }
     }
    })(),
    holdingPromise: f,
    release: () => {
     l.abort(new r), u = !0, e?.()
    }
   }
  } catch (e) {
   throw o?.(e), e
  }
 }])
}, 722193, e => {
 "use strict";
 var t = e.i(439927);

 function r(e) {
  return !e || "basic" === e.workspace_type
 }
 e.s(["L", 0, function({
  isEdu: e,
  workspace: t,
  selectedPlan: r
 }) {
  return e || !t ? 1 : Math.max(r?.min_seats ?? 0, Math.max(t.min_seats, t.seats))
 }, "Z", 0, function(e) {
  return Math.max(e?.seats ?? 0, e?.min_seats ?? 0, e?.seats_invoiced ?? 0) || 1
 }, "X", 0, r, "j", 0, function(e, t) {
  return !(!r(t) || e?.isAdmin || e?.isSuperuser || e?.isSuperAdmin)
 }, "M", 0, function(e) {
  return null == e || e.includes(t.f.ALL) || e.includes(t.f.DOMAIN) || e.includes(t.f.WORKSPACE) || e.includes(t.f.USER_GROUP)
 }, "c", 0, function(e) {
  return !e || (e.settings?.allow_oa_chat ?? !1)
 }, "q", 0, function(e) {
  return null !== e.workspace && e.workspace.owner.id === e.id
 }])
}]);

//# sourceMappingURL=2rrdqaj3u_9hh.js.map