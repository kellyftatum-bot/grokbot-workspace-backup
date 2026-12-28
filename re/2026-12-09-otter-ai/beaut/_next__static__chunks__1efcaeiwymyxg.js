(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 537662, 80917, 685692, 157403, 722424, 501784, e => {
 "use strict";
 var t, r;
 let n = new class e {
  constructor(t) {
   let r = this;
   r._currentContext = t ? new Map(t) : new Map, r.getValue = e => r._currentContext.get(e), r.setValue = (t, n) => {
    let i = new e(r._currentContext);
    return i._currentContext.set(t, n), i
   }, r.deleteValue = t => {
    let n = new e(r._currentContext);
    return n._currentContext.delete(t), n
   }
  }
 };
 e.s(["C", 0, n, "z", 0, function(e) {
  return Symbol.for(e)
 }], 80917);
 let i = "1.9.1",
  o = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/,
  s = function(e) {
   let t = new Set([e]),
    r = new Set,
    n = e.match(o);
   if (!n) return () => !1;
   let i = {
    major: +n[1],
    minor: +n[2],
    patch: +n[3],
    prerelease: n[4]
   };
   if (null != i.prerelease) return function(t) {
    return t === e
   };

   function s(e) {
    return r.add(e), !1
   }
   return function(e) {
    if (t.has(e)) return !0;
    if (r.has(e)) return !1;
    let n = e.match(o);
    if (!n) return s(e);
    let a = {
     major: +n[1],
     minor: +n[2],
     patch: +n[3],
     prerelease: n[4]
    };
    if (null != a.prerelease || i.major !== a.major) return s(e);
    if (0 === i.major) return i.minor === a.minor && i.patch <= a.patch ? (t.add(e), !0) : s(e);
    return i.minor <= a.minor ? (t.add(e), !0) : s(e)
   }
  }(i),
  a = i.split(".")[0],
  l = Symbol.for(`opentelemetry.js.api.${a}`),
  u = "object" == typeof globalThis ? globalThis : "object" == typeof self ? self : "object" == typeof window ? window : e.g;

 function c(e, t, r, n = !1) {
  var o;
  let s = u[l] = null != (o = u[l]) ? o : {
   version: i
  };
  if (!n && s[e]) {
   let t = Error(`@opentelemetry/api: Attempted duplicate registration of API: ${e}`);
   return r.error(t.stack || t.message), !1
  }
  if (s.version !== i) {
   let t = Error(`@opentelemetry/api: Registration of version v${s.version} for ${e} does not match previously registered API v${i}`);
   return r.error(t.stack || t.message), !1
  }
  return s[e] = t, r.debug(`@opentelemetry/api: Registered a global for ${e} v${i}.`), !0
 }

 function g(e) {
  var t, r;
  let n = null == (t = u[l]) ? void 0 : t.version;
  if (n && s(n)) return null == (r = u[l]) ? void 0 : r[e]
 }

 function h(e, t) {
  t.debug(`@opentelemetry/api: Unregistering a global for ${e} v${i}.`);
  let r = u[l];
  r && delete r[e]
 }
 e.s(["S", 0, g, "P", 0, c, "Y", 0, h], 685692);
 class f {
  constructor(e) {
   this._namespace = e.namespace || "DiagComponentLogger"
  }
  debug(...e) {
   return p("debug", this._namespace, e)
  }
  error(...e) {
   return p("error", this._namespace, e)
  }
  info(...e) {
   return p("info", this._namespace, e)
  }
  warn(...e) {
   return p("warn", this._namespace, e)
  }
  verbose(...e) {
   return p("verbose", this._namespace, e)
  }
 }

 function p(e, t, r) {
  let n = g("diag");
  if (n) return n[e](t, ...r)
 }(r = t || (t = {}))[r.NONE = 0] = "NONE", r[r.ERROR = 30] = "ERROR", r[r.WARN = 50] = "WARN", r[r.INFO = 60] = "INFO", r[r.DEBUG = 70] = "DEBUG", r[r.VERBOSE = 80] = "VERBOSE", r[r.ALL = 9999] = "ALL", e.s(["f", 0, t], 157403);
 class d {
  static instance() {
   return this._instance || (this._instance = new d), this._instance
  }
  constructor() {
   function e(e) {
    return function(...t) {
     let r = g("diag");
     if (r) return r[e](...t)
    }
   }
   let r = this;
   r.setLogger = (e, n = {
    logLevel: t.INFO
   }) => {
    var i, o, s;
    if (e === r) {
     let e = Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
     return r.error(null != (i = e.stack) ? i : e.message), !1
    }
    "number" == typeof n && (n = {
     logLevel: n
    });
    let a = g("diag"),
     l = function(e, r) {
      function n(t, n) {
       let i = r[t];
       return "function" == typeof i && e >= n ? i.bind(r) : function() {}
      }
      return e < t.NONE ? e = t.NONE : e > t.ALL && (e = t.ALL), r = r || {}, {
       error: n("error", t.ERROR),
       warn: n("warn", t.WARN),
       info: n("info", t.INFO),
       debug: n("debug", t.DEBUG),
       verbose: n("verbose", t.VERBOSE)
      }
     }(null != (o = n.logLevel) ? o : t.INFO, e);
    if (a && !n.suppressOverrideMessage) {
     let e = null != (s = Error().stack) ? s : "<failed to generate stacktrace>";
     a.warn(`Current logger will be overwritten from ${e}`), l.warn(`Current logger will overwrite one already registered from ${e}`)
    }
    return c("diag", l, r, !0)
   }, r.disable = () => {
    h("diag", r)
   }, r.createComponentLogger = e => new f(e), r.verbose = e("verbose"), r.debug = e("debug"), r.info = e("info"), r.warn = e("warn"), r.error = e("error")
  }
 }
 e.s(["f", 0, d], 722424);
 let b = "context",
  m = new class {
   active() {
    return n
   }
   with(e, t, r, ...n) {
    return t.call(r, ...n)
   }
   bind(e, t) {
    return t
   }
   enable() {
    return this
   }
   disable() {
    return this
   }
  };
 class y {
  static getInstance() {
   return this._instance || (this._instance = new y), this._instance
  }
  setGlobalContextManager(e) {
   return c(b, e, d.instance())
  }
  active() {
   return this._getContextManager().active()
  }
  with(e, t, r, ...n) {
   return this._getContextManager().with(e, t, r, ...n)
  }
  bind(e, t) {
   return this._getContextManager().bind(e, t)
  }
  _getContextManager() {
   return g(b) || m
  }
  disable() {
   this._getContextManager().disable(), h(b, d.instance())
  }
 }
 e.s(["f", 0, y], 501784);
 let v = y.getInstance();
 e.s(["f", 0, v], 537662)
}, 944718, e => {
 "use strict";
 var t = e.i(987776);
 let r = new class {
  getMeter(e, r, n) {
   return t.z
  }
 };
 var n = e.i(685692),
  i = e.i(722424);
 let o = "metrics",
  s = (class e {
   static getInstance() {
    return this._instance || (this._instance = new e), this._instance
   }
   setGlobalMeterProvider(e) {
    return (0, n.P)(o, e, i.f.instance())
   }
   getMeterProvider() {
    return (0, n.S)(o) || r
   }
   getMeter(e, t, r) {
    return this.getMeterProvider().getMeter(e, t, r)
   }
   disable() {
    (0, n.Y)(o, i.f.instance())
   }
  }).getInstance();
 e.s(["f", 0, s], 944718)
}, 987776, e => {
 "use strict";
 class t {}
 class r {
  addCallback(e) {}
  removeCallback(e) {}
 }
 let n = new class {
   createGauge(e, t) {
    return o
   }
   createHistogram(e, t) {
    return s
   }
   createCounter(e, t) {
    return i
   }
   createUpDownCounter(e, t) {
    return a
   }
   createObservableGauge(e, t) {
    return u
   }
   createObservableCounter(e, t) {
    return l
   }
   createObservableUpDownCounter(e, t) {
    return c
   }
   addBatchObservableCallback(e, t) {}
   removeBatchObservableCallback(e) {}
  },
  i = new class extends t {
   add(e, t) {}
  },
  o = new class extends t {
   record(e, t) {}
  },
  s = new class extends t {
   record(e, t) {}
  },
  a = new class extends t {
   add(e, t) {}
  },
  l = new class extends r {},
  u = new class extends r {},
  c = new class extends r {};
 e.s(["z", 0, n, "X", 0, function() {
  return n
 }])
}, 129460, e => {
 "use strict";
 e.s(["Q", 0, "error.type", "h", 0, "exception.message", "y", 0, "exception.stacktrace", "M", 0, "exception.type", "U", 0, "http.request.method", "i", 0, "http.response.status_code", "F", 0, "http.route", "x", 0, "service.name", "r", 0, "service.version", "E", 0, "url.path", "N", 0, "_OTHER"])
}, 143364, 723237, e => {
 "use strict";
 let t = Array.isArray,
  r = e => !!(e && e.constructor && e.call && e.apply),
  n = (e, t) => {
   if (Object.is(e, t)) return !0;
   if (e instanceof Date && t instanceof Date) return e.getTime() === t.getTime();
   if (e instanceof RegExp && t instanceof RegExp) return e.toString() === t.toString();
   if ("object" != typeof e || null === e || "object" != typeof t || null === t) return !1;
   let r = Reflect.ownKeys(e),
    i = Reflect.ownKeys(t);
   if (r.length !== i.length) return !1;
   for (let i = 0; i < r.length; i++)
    if (!Reflect.has(t, r[i]) || !n(e[r[i]], t[r[i]])) return !1;
   return !0
  };

 function* i(e, t, n = e => e, o = 1) {
  let s = r(n) ? n : () => n,
   a = t ? e : 0,
   l = t ?? e;
  for (let e = a; e <= l && (yield s(e), !(e + o > l)); e += o);
 }
 e.s(["o", 0, t, "M", 0, n, "U", 0, r, "H", 0, e => {
  try {
   return Number(e) === e
  } catch {
   return !1
  }
 }, "C", 0, e => !!e && e.constructor === Object, "n", 0, e => null == e || "object" != typeof e && "function" != typeof e, "p", 0, e => !!e && !!e.then && !!r(e.then)], 723237), e.s(["O", 0, (e, t) => e?.length > 0 ? e[0] : t, "z", 0, (e, t) => e ? e.reduce((e, r) => {
  let [n, i] = e;
  return t(r) ? [
   [...n, r], i
  ] : [n, [...i, r]]
 }, [
  [],
  []
 ]) : [
  [],
  []
 ], "W", 0, (e, t) => e.reduce((e, r) => {
  let n = t(r);
  return e[n] || (e[n] = []), e[n].push(r), e
 }, {}), "_", 0, (e, t) => e?.length > 0 ? e[e.length - 1] : t, "B", 0, (e, t, r, n) => Array.from(i(e, t, r, n)), "y", 0, function(e, t) {
  var r;
  let n = t ?? (e => e);
  return r = (e, t) => n(e) > n(t) ? e : t, e && (e.length ?? 0) !== 0 ? e.reduce(r) : null
 }, "Y", 0, (e, t, r = e => e) => e.reduce((e, n) => (e[t(n)] = r(n), e), {}), "j", 0, i, "G", 0, e => e?.filter(e => !!e) ?? [], "f", 0, (e, t, r = !1) => e ? e.slice().sort(!0 === r ? (e, r) => t(r) - t(e) : (e, r) => t(e) - t(r)) : [], "P", 0, function(e, t) {
  return (e || []).reduce((e, r) => e + (t ? t(r) : r), 0)
 }], 143364)
}, 859220, e => {
 "use strict";
 e.i(143364);
 var t = e.i(723237);
 let r = (e, n) => e && n ? Object.entries({
  ...e,
  ...n
 }).reduce((n, [i, o]) => ({
  ...n,
  [i]: (0, t.C)(e[i]) ? r(e[i], o) : o
 }), {}) : e ?? n ?? {};
 e.s(["r", 0, r, "R", 0, (e, t) => Object.keys(e).reduce((r, n) => (r[t(n, e[n])] = e[n], r), {}), "A", 0, (e, t) => Object.keys(e).reduce((r, n) => (r[n] = t(e[n], n), r), {}), "i", 0, (e, t) => e ? t && 0 !== t.length ? t.reduce((e, t) => (delete e[t], e), {
  ...e
 }) : e : {}, "O", 0, (e, t) => e ? t.reduce((t, r) => (Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]), t), {}) : {}, "z", 0, (e, t = e => void 0 === e) => e ? Object.keys(e).reduce((r, n) => (t(e[n]) || (r[n] = e[n]), r), {}) : {}])
}, 371240, 296628, 362481, 772625, e => {
 "use strict";
 var t, r;
 e.s(["f", 0, e => {
  if (!e || 0 === e.length) return "";
  let t = e.toLowerCase();
  return t.substring(0, 1).toUpperCase() + t.substring(1, t.length)
 }], 371240);
 let n = "object" == typeof globalThis ? globalThis : "object" == typeof self ? self : "object" == typeof window ? window : e.g,
  i = Symbol.for("io.opentelemetry.js.api.logs");
 class o {
  emit(e) {}
 }
 let s = new o;
 e.s(["y", 0, s, "N", 0, o], 296628);
 let a = new class {
  getLogger(e, t, r) {
   return new o
  }
 };
 class l {
  constructor(e, t, r, n) {
   this._provider = e, this.name = t, this.version = r, this.options = n
  }
  emit(e) {
   this._getLogger().emit(e)
  }
  _getLogger() {
   if (this._delegate) return this._delegate;
   let e = this._provider.getDelegateLogger(this.name, this.version, this.options);
   return e ? (this._delegate = e, this._delegate) : s
  }
 }
 class u {
  getLogger(e, t, r) {
   var n;
   return null != (n = this.getDelegateLogger(e, t, r)) ? n : new l(this, e, t, r)
  }
  getDelegate() {
   var e;
   return null != (e = this._delegate) ? e : a
  }
  setDelegate(e) {
   this._delegate = e
  }
  getDelegateLogger(e, t, r) {
   var n;
   return null == (n = this._delegate) ? void 0 : n.getLogger(e, t, r)
  }
 }
 let c = (class e {
  constructor() {
   this._proxyLoggerProvider = new u
  }
  static getInstance() {
   return this._instance || (this._instance = new e), this._instance
  }
  setGlobalLoggerProvider(e) {
   return n[i] ? this.getLoggerProvider() : (n[i] = t => 1 === t ? e : a, this._proxyLoggerProvider.setDelegate(e), e)
  }
  getLoggerProvider() {
   var e, t;
   return null != (t = null == (e = n[i]) ? void 0 : e.call(n, 1)) ? t : this._proxyLoggerProvider
  }
  getLogger(e, t, r) {
   return this.getLoggerProvider().getLogger(e, t, r)
  }
  disable() {
   delete n[i], this._proxyLoggerProvider = new u
  }
 }).getInstance();
 e.s(["f", 0, c], 362481), (r = t || (t = {}))[r.UNSPECIFIED = 0] = "UNSPECIFIED", r[r.TRACE = 1] = "TRACE", r[r.TRACE2 = 2] = "TRACE2", r[r.TRACE3 = 3] = "TRACE3", r[r.TRACE4 = 4] = "TRACE4", r[r.DEBUG = 5] = "DEBUG", r[r.DEBUG2 = 6] = "DEBUG2", r[r.DEBUG3 = 7] = "DEBUG3", r[r.DEBUG4 = 8] = "DEBUG4", r[r.INFO = 9] = "INFO", r[r.INFO2 = 10] = "INFO2", r[r.INFO3 = 11] = "INFO3", r[r.INFO4 = 12] = "INFO4", r[r.WARN = 13] = "WARN", r[r.WARN2 = 14] = "WARN2", r[r.WARN3 = 15] = "WARN3", r[r.WARN4 = 16] = "WARN4", r[r.ERROR = 17] = "ERROR", r[r.ERROR2 = 18] = "ERROR2", r[r.ERROR3 = 19] = "ERROR3", r[r.ERROR4 = 20] = "ERROR4", r[r.FATAL = 21] = "FATAL", r[r.FATAL2 = 22] = "FATAL2", r[r.FATAL3 = 23] = "FATAL3", r[r.FATAL4 = 24] = "FATAL4", e.s(["f", 0, t], 772625)
}, 444930, (e, t, r) => {
 "use strict";
 let {
  hasOwnProperty: n
 } = Object.prototype, i = f();
 i.configure = f, i.stringify = i, i.default = i, r.stringify = i, r.configure = f, t.exports = i;
 let o = /[\u0000-\u001f\u0022\u005c\ud800-\udfff]/;

 function s(e) {
  return e.length < 5e3 && !o.test(e) ? `"${e}"` : JSON.stringify(e)
 }

 function a(e, t) {
  if (e.length > 200 || t) return e.sort(t);
  for (let t = 1; t < e.length; t++) {
   let r = e[t],
    n = t;
   for (; 0 !== n && e[n - 1] > r;) e[n] = e[n - 1], n--;
   e[n] = r
  }
  return e
 }
 let l = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Object.getPrototypeOf(new Int8Array)), Symbol.toStringTag).get;

 function u(e) {
  return void 0 !== l.call(e) && 0 !== e.length
 }

 function c(e, t, r) {
  e.length < r && (r = e.length);
  let n = "," === t ? "" : " ",
   i = `"0":${n}${e[0]}`;
  for (let o = 1; o < r; o++) i += `${t}"${o}":${n}${e[o]}`;
  return i
 }

 function g(e, t) {
  let r;
  if (n.call(e, t)) {
   if ("number" != typeof(r = e[t])) throw TypeError(`The "${t}" argument must be of type number`);
   if (!Number.isInteger(r)) throw TypeError(`The "${t}" argument must be an integer`);
   if (r < 1) throw RangeError(`The "${t}" argument must be >= 1`)
  }
  return void 0 === r ? 1 / 0 : r
 }

 function h(e) {
  return 1 === e ? "1 item" : `${e} items`
 }

 function f(e) {
  let t = function(e) {
   if (n.call(e, "strict")) {
    let t = e.strict;
    if ("boolean" != typeof t) throw TypeError('The "strict" argument must be of type boolean');
    if (t) return e => {
     let t = `Object can not safely be stringified. Received type ${typeof e}`;
     throw "function" != typeof e && (t += ` (${e.toString()})`), Error(t)
    }
   }
  }(e = {
   ...e
  });
  t && (void 0 === e.bigint && (e.bigint = !1), "circularValue" in e || (e.circularValue = Error));
  let r = function(e) {
    if (n.call(e, "circularValue")) {
     let t = e.circularValue;
     if ("string" == typeof t) return `"${t}"`;
     if (null == t) return t;
     if (t === Error || t === TypeError) return {
      toString() {
       throw TypeError("Converting circular structure to JSON")
      }
     };
     throw TypeError('The "circularValue" argument must be of type string or the value null or undefined')
    }
    return '"[Circular]"'
   }(e),
   i = function(e, t) {
    let r;
    if (n.call(e, t) && "boolean" != typeof(r = e[t])) throw TypeError(`The "${t}" argument must be of type boolean`);
    return void 0 === r || r
   }(e, "bigint"),
   o = function(e) {
    let t;
    if (n.call(e, "deterministic") && "boolean" != typeof(t = e.deterministic) && "function" != typeof t) throw TypeError('The "deterministic" argument must be of type boolean or comparator function');
    return void 0 === t || t
   }(e),
   l = "function" == typeof o ? o : void 0,
   f = g(e, "maximumDepth"),
   p = g(e, "maximumBreadth");
  return function(e, n, g) {
   if (arguments.length > 1) {
    let d = "";
    if ("number" == typeof g ? d = " ".repeat(Math.min(g, 10)) : "string" == typeof g && (d = g.slice(0, 10)), null != n) {
     if ("function" == typeof n) return function e(n, c, g, d, b, m) {
      let y = c[n];
      switch ("object" == typeof y && null !== y && "function" == typeof y.toJSON && (y = y.toJSON(n)), typeof(y = d.call(c, n, y))) {
       case "string":
        return s(y);
       case "object": {
        if (null === y) return "null";
        if (-1 !== g.indexOf(y)) return r;
        let t = "",
         n = ",",
         i = m;
        if (Array.isArray(y)) {
         if (0 === y.length) return "[]";
         if (f < g.length + 1) return '"[Array]"';
         g.push(y), "" !== b && (m += b, t += `
${m}`, n = `,
${m}`);
         let r = Math.min(y.length, p),
          o = 0;
         for (; o < r - 1; o++) {
          let r = e(String(o), y, g, d, b, m);
          t += void 0 !== r ? r : "null", t += n
         }
         let s = e(String(o), y, g, d, b, m);
         if (t += void 0 !== s ? s : "null", y.length - 1 > p) {
          let e = y.length - p - 1;
          t += `${n}"... ${h(e)} not stringified"`
         }
         return "" !== b && (t += `
${i}`), g.pop(), `[${t}]`
        }
        let c = Object.keys(y),
         v = c.length;
        if (0 === v) return "{}";
        if (f < g.length + 1) return '"[Object]"';
        let $ = "",
         O = "";
        "" !== b && (m += b, n = `,
${m}`, $ = " ");
        let w = Math.min(v, p);
        o && !u(y) && (c = a(c, l)), g.push(y);
        for (let r = 0; r < w; r++) {
         let i = c[r],
          o = e(i, y, g, d, b, m);
         void 0 !== o && (t += `${O}${s(i)}:${$}${o}`, O = n)
        }
        return v > p && (t += `${O}"...":${$}"${h(v-p)} not stringified"`, O = n), "" !== b && O.length > 1 && (t = `
${m}${t}
${i}`), g.pop(), `{${t}}`
       }
       case "number":
        return isFinite(y) ? String(y) : t ? t(y) : "null";
       case "boolean":
        return !0 === y ? "true" : "false";
       case "undefined":
        return;
       case "bigint":
        if (i) return String(y);
       default:
        return t ? t(y) : void 0
      }
     }("", {
      "": e
     }, [], n, d, "");
     if (Array.isArray(n)) return function e(n, o, a, l, u, c) {
      switch ("object" == typeof o && null !== o && "function" == typeof o.toJSON && (o = o.toJSON(n)), typeof o) {
       case "string":
        return s(o);
       case "object": {
        if (null === o) return "null";
        if (-1 !== a.indexOf(o)) return r;
        let t = c,
         n = "",
         i = ",";
        if (Array.isArray(o)) {
         if (0 === o.length) return "[]";
         if (f < a.length + 1) return '"[Array]"';
         a.push(o), "" !== u && (c += u, n += `
${c}`, i = `,
${c}`);
         let r = Math.min(o.length, p),
          s = 0;
         for (; s < r - 1; s++) {
          let t = e(String(s), o[s], a, l, u, c);
          n += void 0 !== t ? t : "null", n += i
         }
         let g = e(String(s), o[s], a, l, u, c);
         if (n += void 0 !== g ? g : "null", o.length - 1 > p) {
          let e = o.length - p - 1;
          n += `${i}"... ${h(e)} not stringified"`
         }
         return "" !== u && (n += `
${t}`), a.pop(), `[${n}]`
        }
        a.push(o);
        let g = "";
        "" !== u && (c += u, i = `,
${c}`, g = " ");
        let d = "";
        for (let t of l) {
         let r = e(t, o[t], a, l, u, c);
         void 0 !== r && (n += `${d}${s(t)}:${g}${r}`, d = i)
        }
        return "" !== u && d.length > 1 && (n = `
${c}${n}
${t}`), a.pop(), `{${n}}`
       }
       case "number":
        return isFinite(o) ? String(o) : t ? t(o) : "null";
       case "boolean":
        return !0 === o ? "true" : "false";
       case "undefined":
        return;
       case "bigint":
        if (i) return String(o);
       default:
        return t ? t(o) : void 0
      }
     }("", e, [], function(e) {
      let t = new Set;
      for (let r of e)("string" == typeof r || "number" == typeof r) && t.add(String(r));
      return t
     }(n), d, "")
    }
    if (0 !== d.length) return function e(n, g, d, b, m) {
     switch (typeof g) {
      case "string":
       return s(g);
      case "object": {
       if (null === g) return "null";
       if ("function" == typeof g.toJSON) {
        if ("object" != typeof(g = g.toJSON(n))) return e(n, g, d, b, m);
        if (null === g) return "null"
       }
       if (-1 !== d.indexOf(g)) return r;
       let t = m;
       if (Array.isArray(g)) {
        if (0 === g.length) return "[]";
        if (f < d.length + 1) return '"[Array]"';
        d.push(g), m += b;
        let r = `
${m}`,
         n = `,
${m}`,
         i = Math.min(g.length, p),
         o = 0;
        for (; o < i - 1; o++) {
         let t = e(String(o), g[o], d, b, m);
         r += void 0 !== t ? t : "null", r += n
        }
        let s = e(String(o), g[o], d, b, m);
        if (r += void 0 !== s ? s : "null", g.length - 1 > p) {
         let e = g.length - p - 1;
         r += `${n}"... ${h(e)} not stringified"`
        }
        return r += `
${t}`, d.pop(), `[${r}]`
       }
       let i = Object.keys(g),
        y = i.length;
       if (0 === y) return "{}";
       if (f < d.length + 1) return '"[Object]"';
       m += b;
       let v = `,
${m}`,
        $ = "",
        O = "",
        w = Math.min(y, p);
       u(g) && ($ += c(g, v, p), i = i.slice(g.length), w -= g.length, O = v), o && (i = a(i, l)), d.push(g);
       for (let t = 0; t < w; t++) {
        let r = i[t],
         n = e(r, g[r], d, b, m);
        void 0 !== n && ($ += `${O}${s(r)}: ${n}`, O = v)
       }
       return y > p && ($ += `${O}"...": "${h(y-p)} not stringified"`, O = v), "" !== O && ($ = `
${m}${$}
${t}`), d.pop(), `{${$}}`
      }
      case "number":
       return isFinite(g) ? String(g) : t ? t(g) : "null";
      case "boolean":
       return !0 === g ? "true" : "false";
      case "undefined":
       return;
      case "bigint":
       if (i) return String(g);
      default:
       return t ? t(g) : void 0
     }
    }("", e, [], d, "")
   }
   return function e(n, g, d) {
    switch (typeof g) {
     case "string":
      return s(g);
     case "object": {
      if (null === g) return "null";
      if ("function" == typeof g.toJSON) {
       if ("object" != typeof(g = g.toJSON(n))) return e(n, g, d);
       if (null === g) return "null"
      }
      if (-1 !== d.indexOf(g)) return r;
      let t = "",
       i = void 0 !== g.length;
      if (i && Array.isArray(g)) {
       if (0 === g.length) return "[]";
       if (f < d.length + 1) return '"[Array]"';
       d.push(g);
       let r = Math.min(g.length, p),
        n = 0;
       for (; n < r - 1; n++) {
        let r = e(String(n), g[n], d);
        t += void 0 !== r ? r : "null", t += ","
       }
       let i = e(String(n), g[n], d);
       if (t += void 0 !== i ? i : "null", g.length - 1 > p) {
        let e = g.length - p - 1;
        t += `,"... ${h(e)} not stringified"`
       }
       return d.pop(), `[${t}]`
      }
      let b = Object.keys(g),
       m = b.length;
      if (0 === m) return "{}";
      if (f < d.length + 1) return '"[Object]"';
      let y = "",
       v = Math.min(m, p);
      i && u(g) && (t += c(g, ",", p), b = b.slice(g.length), v -= g.length, y = ","), o && (b = a(b, l)), d.push(g);
      for (let r = 0; r < v; r++) {
       let n = b[r],
        i = e(n, g[n], d);
       void 0 !== i && (t += `${y}${s(n)}:${i}`, y = ",")
      }
      return m > p && (t += `${y}"...":"${h(m-p)} not stringified"`), d.pop(), `{${t}}`
     }
     case "number":
      return isFinite(g) ? String(g) : t ? t(g) : "null";
     case "boolean":
      return !0 === g ? "true" : "false";
     case "undefined":
      return;
     case "bigint":
      if (i) return String(g);
     default:
      return t ? t(g) : void 0
    }
   }("", e, [])
  }
 }
}, 408491, 959223, e => {
 "use strict";
 var t = e.i(371240),
  r = e.i(537662),
  n = e.i(362481),
  i = e.i(296628),
  o = e.i(772625),
  s = e.i(129460),
  a = e.i(859220),
  l = e.i(944013),
  u = e.i(475122),
  c = e.i(603472),
  g = e.i(495180),
  h = e.i(723237),
  f = e.i(236227);

 function p() {
  let e = (0, f.U)(),
   t = (0, f.Y)(),
   r = (0, f.s)();
  return (0, a.z)({
   [u._]: (0, h.H)(e) ? e : void 0,
   [u.V]: t || void 0,
   [u.Q]: r || void 0
  })
 }

 function d() {
  return {
   ...p(),
   ...(0, a.z)({
    [s.E]: window.location.pathname
   })
  }
 }
 e.s(["N", 0, d, "D", 0, p], 959223);
 class b {
  name;
  version;
  options;
  logger;
  scopeAttrs;
  constructor(e, t = "1.0.0", r) {
   this.name = e, this.version = t, this.options = r, this.scopeAttrs = (0, a.R)({
    ...r?.scopeAttributes,
    name: e,
    version: t
   }, e => `${u.v}.${e}`)
  }
  get proxyLogger() {
   return !this.logger && (0, c.X)() && (this.logger = n.f.getLogger(this.name, this.version, this.options)), this.logger ?? i.y
  }
  emit(e) {
   try {
    let {
     eventName: t,
     userId: n
    } = e, i = {
     context: r.f.active(),
     attributes: {
      ...d(),
      ...null != n && {
       [u._]: n
      },
      ...t && {
       [u.g]: e.eventName
      },
      ...this.scopeAttrs
     }
    };
    this.proxyLogger.emit((0, l.f)(i, e))
   } catch {}
  }
  info(e) {
   this.emit({
    ...e,
    severityText: "INFO",
    severityNumber: o.f.INFO
   })
  }
  warn(e) {
   this.emit({
    ...e,
    severityText: "WARN",
    severityNumber: o.f.WARN
   })
  }
  error(e) {
   let {
    error: t,
    errorMessage: r,
    errorType: n,
    errorCause: i,
    exceptionMessage: l,
    exceptionType: c,
    exceptionStacktrace: h,
    attributes: f,
    options: p,
    ...d
   } = e, b = i instanceof Error ? i.message : null != i ? String(i) : void 0;
   this.emit({
    ...d,
    severityText: "ERROR",
    severityNumber: o.f.ERROR,
    attributes: (0, a.z)({
     ...f,
     ...(0, g.f)(t, p),
     ...(0, a.z)({
      [`data.${s.Q}`]: n,
      [`data.${u.e}`]: r,
      [`data.${u.N}`]: b,
      [`data.${s.M}`]: c,
      [`data.${s.h}`]: l,
      [`data.${s.y}`]: h
     })
    })
   })
  }
 }
 var m = e.i(944718);
 class y {
  meter;
  name;
  options;
  counter;
  constructor(e, t, r) {
   this.meter = e, this.name = t, this.options = r
  }
  get proxyCounter() {
   return this.counter || (this.counter = this.meter.proxyMeter?.createCounter(this.name, this.options)), this.counter
  }
  add(e, t, r) {
   try {
    this.proxyCounter?.add(e, t, r)
   } catch {}
  }
 }
 class v {
  meter;
  name;
  options;
  gauge;
  constructor(e, t, r) {
   this.meter = e, this.name = t, this.options = r
  }
  get proxyGauge() {
   return this.gauge || (this.gauge = this.meter.proxyMeter?.createGauge(this.name, this.options)), this.gauge
  }
  record(e, t, r) {
   try {
    this.proxyGauge?.record(e, t, r)
   } catch {}
  }
 }
 class $ {
  meter;
  name;
  options;
  histogram;
  constructor(e, t, r) {
   this.meter = e, this.name = t, this.options = r
  }
  get proxyHistogram() {
   return this.histogram || (this.histogram = this.meter.proxyMeter?.createHistogram(this.name, this.options)), this.histogram
  }
  record(e, t, r) {
   try {
    this.proxyHistogram?.record(e, t, r)
   } catch {}
  }
 }
 class O {
  meter;
  name;
  options;
  observableCounter;
  constructor(e, t, r) {
   this.meter = e, this.name = t, this.options = r
  }
  get proxyObservableCounter() {
   return this.observableCounter || (this.observableCounter = this.meter.proxyMeter?.createObservableCounter(this.name, this.options)), this.observableCounter
  }
  addCallback(e) {
   try {
    this.proxyObservableCounter?.addCallback(e)
   } catch {}
  }
  removeCallback(e) {
   try {
    this.proxyObservableCounter?.removeCallback(e)
   } catch {}
  }
 }
 class w {
  meter;
  name;
  options;
  observableGauge;
  constructor(e, t, r) {
   this.meter = e, this.name = t, this.options = r
  }
  get proxyObservableGauge() {
   return this.observableGauge || (this.observableGauge = this.meter.proxyMeter?.createObservableGauge(this.name, this.options)), this.observableGauge
  }
  addCallback(e) {
   try {
    this.proxyObservableGauge?.addCallback(e)
   } catch {}
  }
  removeCallback(e) {
   try {
    this.proxyObservableGauge?.removeCallback(e)
   } catch {}
  }
 }
 class C {
  meter;
  name;
  options;
  observableUpDownCounter;
  constructor(e, t, r) {
   this.meter = e, this.name = t, this.options = r
  }
  get proxyUpDownCounter() {
   return this.observableUpDownCounter || (this.observableUpDownCounter = this.meter.proxyMeter?.createObservableUpDownCounter(this.name, this.options)), this.observableUpDownCounter
  }
  addCallback(e) {
   try {
    this.proxyUpDownCounter?.addCallback(e)
   } catch {}
  }
  removeCallback(e) {
   try {
    this.proxyUpDownCounter?.removeCallback(e)
   } catch {}
  }
 }
 class R {
  meter;
  name;
  options;
  upDownCounter;
  constructor(e, t, r) {
   this.meter = e, this.name = t, this.options = r
  }
  get proxyInstrument() {
   return this.upDownCounter || (this.upDownCounter = this.meter.proxyMeter?.createUpDownCounter(this.name, this.options)), this.upDownCounter
  }
  add(e, t, r) {
   try {
    this.proxyInstrument?.add(e, t, r)
   } catch {}
  }
 }
 class x {
  name;
  version;
  options;
  meter;
  constructor(e, t = "1.0.0", r) {
   this.name = e, this.version = t, this.options = r
  }
  get proxyMeter() {
   return !this.meter && (0, c.X)() && (this.meter = m.f.getMeter(this.name, this.version, this.options)), this.meter
  }
  generateOptions(e) {
   let t = {
    advice: {
     _highPriority: e?.highPriority ?? !1,
     _instrumentationScope: {
      name: this.name,
      version: this.version,
      ...this.options?.schemaUrl && {
       schemaUrl: this.options.schemaUrl
      }
     }
    }
   };
   return e ? (0, l.f)(e ?? {}, t) : t
  }
  createGauge(e, t) {
   return new v(this, `${this.name}.${e}`, this.generateOptions(t))
  }
  createHistogram(e, t) {
   return new $(this, `${this.name}.${e}`, this.generateOptions(t))
  }
  createCounter(e, t) {
   return new y(this, `${this.name}.${e}`, this.generateOptions(t))
  }
  createUpDownCounter(e, t) {
   return new R(this, `${this.name}.${e}`, this.generateOptions(t))
  }
  createObservableGauge(e, t) {
   return new w(this, `${this.name}.${e}`, this.generateOptions(t))
  }
  createObservableCounter(e, t) {
   return new O(this, `${this.name}.${e}`, this.generateOptions(t))
  }
  createObservableUpDownCounter(e, t) {
   return new C(this, `${this.name}.${e}`, this.generateOptions(t))
  }
  addBatchObservableCallback(e, t) {
   this.proxyMeter?.addBatchObservableCallback(e, t)
  }
  removeBatchObservableCallback(e, t) {
   this.proxyMeter?.removeBatchObservableCallback(e, t)
  }
 }

 function E() {
  return {
   consumerName: (0, t.f)("@otter-ai/otter-next"),
   consumerVersion: "4.9.0"
  }
 }
 e.s(["$", 0, function(e, t = "1.0.0", r) {
  let {
   consumerName: n,
   consumerVersion: i
  } = E();
  return new b(`${n}.${e}`, t ?? i, r)
 }, "K", 0, function(e, t = "1.0.0", r) {
  let {
   consumerName: n,
   consumerVersion: i
  } = E();
  return new x(`${n}.${e}`, t ?? i, r)
 }], 408491)
}, 236227, 891917, e => {
 "use strict";
 let t;

 function r() {
  return !!window.electronAPI
 }
 e.s(["H", 0, r, "M", 0, function() {
  return r() && !1
 }, "G", 0, function() {
  return !1
 }, "P", 0, function() {
  return !!globalThis.WorkerGlobalScope
 }], 891917);
 let n = null,
  i = null,
  o = null,
  s = new Set,
  a = new Set,
  l = new Set;

 function u(e) {
  for (let t of e) try {
   t()
  } catch {}
 }
 e.s(["Y", 0, function() {
  return i
 }, "P", 0, function() {
  return t = t || crypto.randomUUID()
 }, "s", 0, function() {
  return o
 }, "U", 0, function() {
  return n
 }, "k", 0, function(e) {
  return a.add(e), () => {
   a.delete(e)
  }
 }, "u", 0, function(e) {
  return l.add(e), () => {
   l.delete(e)
  }
 }, "T", 0, function(e) {
  return s.add(e), () => {
   s.delete(e)
  }
 }, "V", 0, function(e) {
  let t = i !== e;
  i = e, t && u(a)
 }, "Z", 0, function(e) {
  let t = o !== e;
  o = e, t && u(l)
 }, "J", 0, function(e) {
  let t = n !== e;
  n = e, t && u(s)
 }], 236227)
}, 944013, 603472, 495180, e => {
 "use strict";
 let t = (e, r) => e && r ? Object.entries({
  ...e,
  ...r
 }).reduce((r, [n, i]) => {
  let o;
  return {
   ...r,
   [n]: (o = e[n]) && "Object" === o.constructor.name ? t(e[n], i) : i
  }
 }, {}) : e ?? r ?? {};
 e.s(["f", 0, t], 944013), e.s(["X", 0, function() {
  return globalThis.OpenTelemetryState?.isOpenTelemetryReady ?? !1
 }, "t", 0, function(e) {
  globalThis.OpenTelemetryState = {
   isOpenTelemetryReady: e
  }
 }], 603472);
 var r = e.i(129460),
  n = e.i(859220),
  i = e.i(444930);
 i.default.configure;
 let o = i.default;
 i.default;
 var s = e.i(475122);

 function a(e) {
  return e instanceof Error ? e.name : r.N
 }

 function l(e) {
  return e instanceof Error ? e.message || void 0 : "string" == typeof e ? e : o(e)
 }
 e.s(["f", 0, function(e, t) {
  try {
   if (null == e) return {};
   return (0, n.z)({
    ...!t?.isException && {
     [`data.${r.Q}`]: a(e),
     [`data.${s.e}`]: l(e)
    },
    ...t?.isException && {
     [`data.${r.M}`]: a(e),
     [`data.${r.h}`]: l(e)
    },
    ...!t?.excludeStackTrace && {
     [`data.${r.y}`]: function(e) {
      if (e instanceof Error) return e.stack
     }(e)
    }
   })
  } catch {
   return {}
  }
 }], 495180)
}]);

//# sourceMappingURL=25503lw84a41-.js.map