(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 594457, e => {
 "use strict";
 let t = e.i(722424).f.instance();
 e.s(["f", 0, t])
}, 126258, e => {
 "use strict";
 var t, r, i, n, s, a, o = e.i(537662),
  c = e.i(594457),
  l = e.i(944718),
  u = e.i(803327),
  h = e.i(701747);
 let d = {
  context: o.f,
  diag: c.f,
  metrics: l.f,
  propagation: u.f,
  trace: h.f
 };
 var g = e.i(777927),
  m = e.i(80917);
 let p = [{
   n: "error",
   c: "error"
  }, {
   n: "warn",
   c: "warn"
  }, {
   n: "info",
   c: "info"
  }, {
   n: "debug",
   c: "debug"
  }, {
   n: "verbose",
   c: "trace"
  }],
  _ = {};
 if ("u" > typeof console)
  for (let e of ["error", "warn", "info", "debug", "trace", "log"]) "function" == typeof console[e] && (_[e] = console[e]);
 var f = e.i(157403),
  b = e.i(987776),
  y = e.i(298716),
  S = e.i(272231),
  v = e.i(377356),
  w = e.i(815737);
 (t = n || (n = {}))[t.NOT_RECORD = 0] = "NOT_RECORD", t[t.RECORD = 1] = "RECORD", t[t.RECORD_AND_SAMPLED = 2] = "RECORD_AND_SAMPLED", (r = s || (s = {}))[r.INTERNAL = 0] = "INTERNAL", r[r.SERVER = 1] = "SERVER", r[r.CLIENT = 2] = "CLIENT", r[r.PRODUCER = 3] = "PRODUCER", r[r.CONSUMER = 4] = "CONSUMER", (i = a || (a = {}))[i.UNSET = 0] = "UNSET", i[i.OK = 1] = "OK", i[i.ERROR = 2] = "ERROR";
 var T = e.i(497325);
 let A = "[_0-9a-z-*/]",
  M = `[a-z]${A}{0,255}`,
  E = `[a-z0-9]${A}{0,240}@[a-z]${A}{0,13}`,
  x = RegExp(`^(?:${M}|${E})$`),
  O = /^[ -~]{0,255}[!-~]$/,
  I = /,|=/;
 class R {
  constructor(e) {
   this._internalState = new Map, e && this._parse(e)
  }
  set(e, t) {
   let r = this._clone();
   return r._internalState.has(e) && r._internalState.delete(e), r._internalState.set(e, t), r
  }
  unset(e) {
   let t = this._clone();
   return t._internalState.delete(e), t
  }
  get(e) {
   return this._internalState.get(e)
  }
  serialize() {
   return Array.from(this._internalState.keys()).reduceRight((e, t) => (e.push(t + "=" + this.get(t)), e), []).join(",")
  }
  _parse(e) {
   !(e.length > 512) && (this._internalState = e.split(",").reduceRight((e, t) => {
    let r = t.trim(),
     i = r.indexOf("=");
    if (-1 !== i) {
     let n = r.slice(0, i),
      s = r.slice(i + 1, t.length);
     x.test(n) && O.test(s) && !I.test(s) && e.set(n, s)
    }
    return e
   }, new Map), this._internalState.size > 32 && (this._internalState = new Map(Array.from(this._internalState.entries()).reverse().slice(0, 32))))
  }
  _keys() {
   return Array.from(this._internalState.keys()).reverse()
  }
  _clone() {
   let e = new R;
   return e._internalState = new Map(this._internalState), e
  }
 }
 var C = e.i(584733),
  P = e.i(49825);
 e.s(["DiagConsoleLogger", 0, class {
  constructor() {
   for (let e = 0; e < p.length; e++) this[p[e].n] = function(e) {
    return function(...t) {
     let r = _[e];
     if ("function" != typeof r && (r = _.log), "function" != typeof r && console && "function" != typeof(r = console[e]) && (r = console.log), "function" == typeof r) return r.apply(console, t)
    }
   }(p[e].c)
  }
 }, "DiagLogLevel", () => f.f, "INVALID_SPANID", () => P.g, "INVALID_SPAN_CONTEXT", () => P.c, "INVALID_TRACEID", () => P.P, "ProxyTracer", () => v.f, "ProxyTracerProvider", () => w.f, "ROOT_CONTEXT", () => m.C, "SamplingDecision", 0, n, "SpanKind", 0, s, "SpanStatusCode", 0, a, "TraceFlags", () => T.f, "ValueType", () => y.f, "baggageEntryMetadataFromString", () => g.h, "context", () => o.f, "createContextKey", () => m.z, "createNoopMeter", () => b.X, "createTraceState", 0, function(e) {
  return new R(e)
 }, "default", 0, d, "defaultTextMapGetter", () => S.i, "defaultTextMapSetter", () => S.G, "diag", () => c.f, "isSpanContextValid", () => C.e, "isValidSpanId", () => C.r, "isValidTraceId", () => C.k, "metrics", () => l.f, "propagation", () => u.f, "trace", () => h.f], 126258)
}, 298716, e => {
 "use strict";
 var t, r;
 (r = t || (t = {}))[r.INT = 0] = "INT", r[r.DOUBLE = 1] = "DOUBLE", e.s(["f", 0, t])
}, 803327, 272231, 777927, e => {
 "use strict";
 var t = e.i(685692);
 let r = {
   get(e, t) {
    if (null != e) return e[t]
   },
   keys: e => null == e ? [] : Object.keys(e)
  },
  i = {
   set(e, t, r) {
    null != e && (e[t] = r)
   }
  };
 e.s(["i", 0, r, "G", 0, i], 272231);
 var n = e.i(501784);
 let s = (0, e.i(80917).z)("OpenTelemetry Baggage Key");

 function a(e) {
  return e.getValue(s) || void 0
 }

 function o() {
  return a(n.f.getInstance().active())
 }

 function c(e, t) {
  return e.setValue(s, t)
 }

 function l(e) {
  return e.deleteValue(s)
 }
 var u = e.i(722424);
 class h {
  constructor(e) {
   this._entries = e ? new Map(e) : new Map
  }
  getEntry(e) {
   let t = this._entries.get(e);
   if (t) return Object.assign({}, t)
  }
  getAllEntries() {
   return Array.from(this._entries.entries())
  }
  setEntry(e, t) {
   let r = new h(this._entries);
   return r._entries.set(e, t), r
  }
  removeEntry(e) {
   let t = new h(this._entries);
   return t._entries.delete(e), t
  }
  removeEntries(...e) {
   let t = new h(this._entries);
   for (let r of e) t._entries.delete(r);
   return t
  }
  clear() {
   return new h
  }
 }
 let d = Symbol("BaggageEntryMetadata"),
  g = u.f.instance();

 function m(e = {}) {
  return new h(new Map(Object.entries(e)))
 }
 e.s(["h", 0, function(e) {
  return "string" != typeof e && (g.error(`Cannot create baggage metadata from unknown type: ${typeof e}`), e = ""), {
   __TYPE__: d,
   toString: () => e
  }
 }, "a", 0, m], 777927);
 let p = "propagation",
  _ = new class {
   inject(e, t) {}
   extract(e, t) {
    return e
   }
   fields() {
    return []
   }
  },
  f = (class e {
   constructor() {
    this.createBaggage = m, this.getBaggage = a, this.getActiveBaggage = o, this.setBaggage = c, this.deleteBaggage = l
   }
   static getInstance() {
    return this._instance || (this._instance = new e), this._instance
   }
   setGlobalPropagator(e) {
    return (0, t.P)(p, e, u.f.instance())
   }
   inject(e, t, r = i) {
    return this._getGlobalPropagator().inject(e, t, r)
   }
   extract(e, t, i = r) {
    return this._getGlobalPropagator().extract(e, t, i)
   }
   fields() {
    return this._getGlobalPropagator().fields()
   }
   disable() {
    (0, t.Y)(p, u.f.instance())
   }
   _getGlobalPropagator() {
    return (0, t.S)(p) || _
   }
  }).getInstance();
 e.s(["f", 0, f], 803327)
}, 701747, 497325, 49825, 584733, 377356, 815737, e => {
 "use strict";
 var t, r, i = e.i(685692),
  n = e.i(501784),
  s = e.i(80917);
 (t = r || (r = {}))[t.NONE = 0] = "NONE", t[t.SAMPLED = 1] = "SAMPLED", e.s(["f", 0, r], 497325);
 let a = "0000000000000000",
  o = "00000000000000000000000000000000",
  c = {
   traceId: o,
   spanId: a,
   traceFlags: r.NONE
  };
 e.s(["g", 0, a, "c", 0, c, "P", 0, o], 49825);
 class l {
  constructor(e = c) {
   this._spanContext = e
  }
  spanContext() {
   return this._spanContext
  }
  setAttribute(e, t) {
   return this
  }
  setAttributes(e) {
   return this
  }
  addEvent(e, t) {
   return this
  }
  addLink(e) {
   return this
  }
  addLinks(e) {
   return this
  }
  setStatus(e) {
   return this
  }
  updateName(e) {
   return this
  }
  end(e) {}
  isRecording() {
   return !1
  }
  recordException(e, t) {}
 }
 let u = (0, s.z)("OpenTelemetry Context Key SPAN");

 function h(e) {
  return e.getValue(u) || void 0
 }

 function d() {
  return h(n.f.getInstance().active())
 }

 function g(e, t) {
  return e.setValue(u, t)
 }

 function m(e) {
  return e.deleteValue(u)
 }

 function p(e, t) {
  return g(e, new l(t))
 }

 function _(e) {
  var t;
  return null == (t = h(e)) ? void 0 : t.spanContext()
 }
 let f = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1]);

 function b(e, t) {
  if ("string" != typeof e || e.length !== t) return !1;
  let r = 0;
  for (let t = 0; t < e.length; t += 4) r += (0 | f[e.charCodeAt(t)]) + (0 | f[e.charCodeAt(t + 1)]) + (0 | f[e.charCodeAt(t + 2)]) + (0 | f[e.charCodeAt(t + 3)]);
  return r === t
 }

 function y(e) {
  return b(e, 32) && e !== o
 }

 function S(e) {
  return b(e, 16) && e !== a
 }

 function v(e) {
  return y(e.traceId) && S(e.spanId)
 }

 function w(e) {
  return new l(e)
 }
 e.s(["e", 0, v, "r", 0, S, "k", 0, y, "o", 0, w], 584733);
 let T = n.f.getInstance();
 class A {
  startSpan(e, t, r = T.active()) {
   var i;
   if (null == t ? void 0 : t.root) return new l;
   let n = r && _(r);
   return null !== (i = n) && "object" == typeof i && "spanId" in i && "string" == typeof i.spanId && "traceId" in i && "string" == typeof i.traceId && "traceFlags" in i && "number" == typeof i.traceFlags && v(n) ? new l(n) : new l
  }
  startActiveSpan(e, t, r, i) {
   let n, s, a;
   if (arguments.length < 2) return;
   2 == arguments.length ? a = t : 3 == arguments.length ? (n = t, a = r) : (n = t, s = r, a = i);
   let o = null != s ? s : T.active(),
    c = this.startSpan(e, n, o),
    l = g(o, c);
   return T.with(l, a, void 0, c)
  }
 }
 let M = new A;
 class E {
  constructor(e, t, r, i) {
   this._provider = e, this.name = t, this.version = r, this.options = i
  }
  startSpan(e, t, r) {
   return this._getTracer().startSpan(e, t, r)
  }
  startActiveSpan(e, t, r, i) {
   let n = this._getTracer();
   return Reflect.apply(n.startActiveSpan, n, arguments)
  }
  _getTracer() {
   if (this._delegate) return this._delegate;
   let e = this._provider.getDelegateTracer(this.name, this.version, this.options);
   return e ? (this._delegate = e, this._delegate) : M
  }
 }
 e.s(["f", 0, E], 377356);
 let x = new class {
  getTracer(e, t, r) {
   return new A
  }
 };
 class O {
  getTracer(e, t, r) {
   var i;
   return null != (i = this.getDelegateTracer(e, t, r)) ? i : new E(this, e, t, r)
  }
  getDelegate() {
   var e;
   return null != (e = this._delegate) ? e : x
  }
  setDelegate(e) {
   this._delegate = e
  }
  getDelegateTracer(e, t, r) {
   var i;
   return null == (i = this._delegate) ? void 0 : i.getTracer(e, t, r)
  }
 }
 e.s(["f", 0, O], 815737);
 var I = e.i(722424);
 let R = "trace",
  C = (class e {
   constructor() {
    this._proxyTracerProvider = new O, this.wrapSpanContext = w, this.isSpanContextValid = v, this.deleteSpan = m, this.getSpan = h, this.getActiveSpan = d, this.getSpanContext = _, this.setSpan = g, this.setSpanContext = p
   }
   static getInstance() {
    return this._instance || (this._instance = new e), this._instance
   }
   setGlobalTracerProvider(e) {
    let t = (0, i.P)(R, this._proxyTracerProvider, I.f.instance());
    return t && this._proxyTracerProvider.setDelegate(e), t
   }
   getTracerProvider() {
    return (0, i.S)(R) || this._proxyTracerProvider
   }
   getTracer(e, t) {
    return this.getTracerProvider().getTracer(e, t)
   }
   disable() {
    (0, i.Y)(R, I.f.instance()), this._proxyTracerProvider = new O
   }
  }).getInstance();
 e.s(["f", 0, C], 701747)
}, 903251, 358112, 191815, 566488, 48413, 735801, 270645, 711126, 780670, e => {
 "use strict";
 (t = r || (r = {}))[t.SUCCESS = 0] = "SUCCESS", t[t.FAILED = 1] = "FAILED", e.s(["f", 0, r], 903251);
 var t, r, i = e.i(594457);

 function n() {
  return e => {
   var t;
   i.f.error("string" == typeof(t = e) ? t : JSON.stringify(function(e) {
    let t = {},
     r = e;
    for (; null !== r;) Object.getOwnPropertyNames(r).forEach(e => {
     if (t[e]) return;
     let i = r[e];
     i && (t[e] = String(i))
    }), r = Object.getPrototypeOf(r);
    return t
   }(t)))
  }
 }
 e.s(["f", 0, n], 358112);
 let s = n();
 e.s(["g", 0, function(e) {
  try {
   s(e)
  } catch {}
 }, "F", 0, function(e) {
  s = e
 }], 191815), e.s(["f", 0, function(e) {}], 566488);
 var a = e.i(537662);
 let o = (0, e.i(80917).z)("OpenTelemetry SDK Context Key SUPPRESS_TRACING");

 function c(e) {
  return e.setValue(o, !0)
 }
 e.s(["m", 0, function(e) {
  return !0 === e.getValue(o)
 }, "B", 0, c, "K", 0, function(e) {
  return e.deleteValue(o)
 }], 48413), e.s(["f", 0, {
  _export: function(e, t) {
   return new Promise(r => {
    a.f.with(c(a.f.active()), () => {
     e.export(t, e => {
      r(e)
     })
    })
   })
  }
 }], 735801);
 var l = e.i(299580);
 let u = {
  [l.u]: "opentelemetry",
  "process.runtime.name": "browser",
  [l.a]: l.Z,
  [l.I]: "2.0.1"
 };
 e.s(["f", 0, u], 270645);
 let h = performance;

 function d(e) {
  return [Math.trunc(e / 1e3), Math.round(e % 1e3 * 1e6)]
 }

 function g() {
  let e = h.timeOrigin;
  return "number" != typeof e && (e = h.timing && h.timing.fetchStart), e
 }

 function m(e) {
  return _(d(g()), d("number" == typeof e ? e : h.now()))
 }

 function p(e) {
  return Array.isArray(e) && 2 === e.length && "number" == typeof e[0] && "number" == typeof e[1]
 }

 function _(e, t) {
  let r = [e[0] + t[0], e[1] + t[1]];
  return r[1] >= 1e9 && (r[1] -= 1e9, r[0] += 1), r
 }
 e.s(["f", 0, h], 711126), e.s(["r", 0, _, "i", 0, g, "G", 0, m, "A", 0, function(e, t) {
  let r = t[0] - e[0],
   i = t[1] - e[1];
  return i < 0 && (r -= 1, i += 1e9), [r, i]
 }, "u", 0, function(e) {
  return 1e6 * e[0] + e[1] / 1e3
 }, "H", 0, function(e) {
  return 1e3 * e[0] + e[1] / 1e6
 }, "O", 0, function(e) {
  return 1e9 * e[0] + e[1]
 }, "c", 0, function(e) {
  let t = `${"0".repeat(9)}${e[1]}Z`,
   r = t.substring(t.length - 9 - 1);
  return new Date(1e3 * e[0]).toISOString().replace("000Z", r)
 }, "B", 0, function(e) {
  return p(e) || "number" == typeof e || e instanceof Date
 }, "k", 0, p, "R", 0, d, "N", 0, function(e) {
  if (p(e)) return e;
  if ("number" == typeof e)
   if (e < g()) return m(e);
   else return d(e);
  if (e instanceof Date) return d(e.getTime());
  throw TypeError("Invalid input type")
 }], 780670)
}, 859699, e => {
 "use strict";
 var t, r = e.i(735801),
  i = e.i(803327),
  n = e.i(48413);
 let s = "baggage";
 var a = e.i(777927);

 function o(e) {
  let t, r = e.split(";");
  if (r.length <= 0) return;
  let i = r.shift();
  if (!i) return;
  let n = i.indexOf("=");
  if (n <= 0) return;
  let s = decodeURIComponent(i.substring(0, n).trim()),
   o = decodeURIComponent(i.substring(n + 1).trim());
  return r.length > 0 && (t = (0, a.h)(r.join(";"))), {
   key: s,
   value: o,
   metadata: t
  }
 }
 var c = e.i(824927),
  l = e.i(191815),
  u = e.i(358112),
  h = e.i(780670),
  d = e.i(903251),
  g = e.i(270645);
 let m = "object" == typeof globalThis ? globalThis : "object" == typeof self ? self : "object" == typeof window ? window : e.g;
 var p = e.i(406992),
  _ = e.i(711126),
  f = e.i(566488),
  b = e.i(594457),
  y = e.i(584733),
  S = e.i(701747),
  v = e.i(497325);
 let w = "[_0-9a-z-*/]",
  T = `[a-z]${w}{0,255}`,
  A = `[a-z0-9]${w}{0,240}@[a-z]${w}{0,13}`,
  M = RegExp(`^(?:${T}|${A})$`),
  E = /^[ -~]{0,255}[!-~]$/,
  x = /,|=/;
 class O {
  _internalState = new Map;
  constructor(e) {
   e && this._parse(e)
  }
  set(e, t) {
   let r = this._clone();
   return r._internalState.has(e) && r._internalState.delete(e), r._internalState.set(e, t), r
  }
  unset(e) {
   let t = this._clone();
   return t._internalState.delete(e), t
  }
  get(e) {
   return this._internalState.get(e)
  }
  serialize() {
   return this._keys().reduce((e, t) => (e.push(t + "=" + this.get(t)), e), []).join(",")
  }
  _parse(e) {
   !(e.length > 512) && (this._internalState = e.split(",").reverse().reduce((e, t) => {
    let r = t.trim(),
     i = r.indexOf("=");
    if (-1 !== i) {
     let n = r.slice(0, i),
      s = r.slice(i + 1, t.length);
     M.test(n) && E.test(s) && !x.test(s) && e.set(n, s)
    }
    return e
   }, new Map), this._internalState.size > 32 && (this._internalState = new Map(Array.from(this._internalState.entries()).reverse().slice(0, 32))))
  }
  _keys() {
   return Array.from(this._internalState.keys()).reverse()
  }
  _clone() {
   let e = new O;
   return e._internalState = new Map(this._internalState), e
  }
 }
 let I = "traceparent",
  R = "tracestate",
  C = RegExp("^\\s?((?!ff)[\\da-f]{2})-((?![0]{32})[\\da-f]{32})-((?![0]{16})[\\da-f]{16})-([\\da-f]{2})(-.*)?\\s?$");

 function P(e) {
  let t = C.exec(e);
  return !t || "00" === t[1] && t[5] ? null : {
   traceId: t[2],
   spanId: t[3],
   traceFlags: parseInt(t[4], 16)
  }
 }
 let N = (0, e.i(80917).z)("OpenTelemetry SDK Context Key RPC_METADATA");
 (t || (t = {})).HTTP = "http";
 var L = e.i(199490),
  k = e.i(294440);

 function U(e, t) {
  return "string" == typeof t ? e === t : !!e.match(t)
 }
 var B = e.i(845962),
  D = e.i(157403);
 let G = {
  ALL: D.f.ALL,
  VERBOSE: D.f.VERBOSE,
  DEBUG: D.f.DEBUG,
  INFO: D.f.INFO,
  WARN: D.f.WARN,
  ERROR: D.f.ERROR,
  NONE: D.f.NONE
 };
 e.s(["AnchoredClock", 0, class {
  _monotonicClock;
  _epochMillis;
  _performanceMillis;
  constructor(e, t) {
   this._monotonicClock = t, this._epochMillis = e.now(), this._performanceMillis = t.now()
  }
  now() {
   let e = this._monotonicClock.now() - this._performanceMillis;
   return this._epochMillis + e
  }
 }, "BindOnceFuture", () => B.f, "CompositePropagator", 0, class {
  _propagators;
  _fields;
  constructor(e = {}) {
   this._propagators = e.propagators ?? [], this._fields = Array.from(new Set(this._propagators.map(e => "function" == typeof e.fields ? e.fields() : []).reduce((e, t) => e.concat(t), [])))
  }
  inject(e, t, r) {
   for (let i of this._propagators) try {
    i.inject(e, t, r)
   } catch (e) {
    b.f.warn(`Failed to inject with ${i.constructor.name}. Err: ${e.message}`)
   }
  }
  extract(e, t, r) {
   return this._propagators.reduce((e, i) => {
    try {
     return i.extract(e, t, r)
    } catch (e) {
     b.f.warn(`Failed to extract with ${i.constructor.name}. Err: ${e.message}`)
    }
    return e
   }, e)
  }
  fields() {
   return this._fields.slice()
  }
 }, "ExportResultCode", () => d.f, "RPCType", 0, t, "SDK_INFO", () => g.f, "TRACE_PARENT_HEADER", 0, I, "TRACE_STATE_HEADER", 0, R, "TimeoutError", () => k.t, "TraceState", 0, O, "W3CBaggagePropagator", 0, class {
  inject(e, t, r) {
   let a = i.f.getBaggage(e);
   if (!a || (0, n.m)(e)) return;
   let o = a.getAllEntries().map(([e, t]) => {
    let r = `${encodeURIComponent(e)}=${encodeURIComponent(t.value)}`;
    return void 0 !== t.metadata && (r += ";" + t.metadata.toString()), r
   }).filter(e => e.length <= 4096).slice(0, 180).reduce((e, t) => {
    let r = `${e}${""!==e?",":""}${t}`;
    return r.length > 8192 ? e : r
   }, "");
   o.length > 0 && r.set(t, s, o)
  }
  extract(e, t, r) {
   let n = r.get(t, s),
    a = Array.isArray(n) ? n.join(",") : n;
   if (!a) return e;
   let c = {};
   return 0 === a.length || (a.split(",").forEach(e => {
    let t = o(e);
    if (t) {
     let e = {
      value: t.value
     };
     t.metadata && (e.metadata = t.metadata), c[t.key] = e
    }
   }), 0 === Object.entries(c).length) ? e : i.f.setBaggage(e, i.f.createBaggage(c))
  }
  fields() {
   return [s]
  }
 }, "W3CTraceContextPropagator", 0, class {
  inject(e, t, r) {
   let i = S.f.getSpanContext(e);
   if (!i || (0, n.m)(e) || !(0, y.e)(i)) return;
   let s = `00-${i.traceId}-${i.spanId}-0${Number(i.traceFlags||v.f.NONE).toString(16)}`;
   r.set(t, I, s), i.traceState && r.set(t, R, i.traceState.serialize())
  }
  extract(e, t, r) {
   let i = r.get(t, I);
   if (!i) return e;
   let n = Array.isArray(i) ? i[0] : i;
   if ("string" != typeof n) return e;
   let s = P(n);
   if (!s) return e;
   s.isRemote = !0;
   let a = r.get(t, R);
   if (a) {
    let e = Array.isArray(a) ? a.join(",") : a;
    s.traceState = new O("string" == typeof e ? e : void 0)
   }
   return S.f.setSpanContext(e, s)
  }
  fields() {
   return [I, R]
  }
 }, "_globalThis", 0, m, "addHrTimes", () => h.r, "callWithTimeout", () => k.x, "deleteRPCMetadata", 0, function(e) {
  return e.deleteValue(N)
 }, "diagLogLevelFromString", 0, function(e) {
  if (null == e) return;
  let t = G[e.toUpperCase()];
  return null == t ? (b.f.warn(`Unknown log level "${e}", expected one of ${Object.keys(G)}, using default`), D.f.INFO) : t
 }, "getBooleanFromEnv", () => p.r, "getNumberFromEnv", () => p.A, "getRPCMetadata", 0, function(e) {
  return e.getValue(N)
 }, "getStringFromEnv", () => p.O, "getStringListFromEnv", () => p.d, "getTimeOrigin", () => h.i, "globalErrorHandler", () => l.g, "hrTime", () => h.G, "hrTimeDuration", () => h.A, "hrTimeToMicroseconds", () => h.u, "hrTimeToMilliseconds", () => h.H, "hrTimeToNanoseconds", () => h.O, "hrTimeToTimeStamp", () => h.c, "internal", () => r.f, "isAttributeValue", () => c.d, "isTimeInput", () => h.B, "isTimeInputHrTime", () => h.k, "isTracingSuppressed", () => n.m, "isUrlIgnored", 0, function(e, t) {
  if (!t) return !1;
  for (let r of t)
   if (U(e, r)) return !0;
  return !1
 }, "loggingErrorHandler", () => u.f, "merge", () => L.f, "millisToHrTime", () => h.R, "otperformance", () => _.f, "parseKeyPairsIntoRecord", 0, function(e) {
  let t = {};
  return "string" == typeof e && e.length > 0 && e.split(",").forEach(e => {
   let r = o(e);
   void 0 !== r && r.value.length > 0 && (t[r.key] = r.value)
  }), t
 }, "parseTraceParent", 0, P, "sanitizeAttributes", () => c.w, "setGlobalErrorHandler", () => l.F, "setRPCMetadata", 0, function(e, t) {
  return e.setValue(N, t)
 }, "suppressTracing", () => n.B, "timeInputToHrTime", () => h.N, "unrefTimer", () => f.f, "unsuppressTracing", () => n.K, "urlMatches", 0, U], 859699)
}, 406992, 845962, 294440, 199490, 824927, e => {
 "use strict";
 e.s(["r", 0, function(e) {}, "A", 0, function(e) {}, "O", 0, function(e) {}, "d", 0, function(e) {}], 406992);
 class t {
  _promise;
  _resolve;
  _reject;
  constructor() {
   this._promise = new Promise((e, t) => {
    this._resolve = e, this._reject = t
   })
  }
  get promise() {
   return this._promise
  }
  resolve(e) {
   this._resolve(e)
  }
  reject(e) {
   this._reject(e)
  }
 }
 e.s(["f", 0, class {
  _callback;
  _that;
  _isCalled = !1;
  _deferred = new t;
  constructor(e, t) {
   this._callback = e, this._that = t
  }
  get isCalled() {
   return this._isCalled
  }
  get promise() {
   return this._deferred.promise
  }
  call(...e) {
   if (!this._isCalled) {
    this._isCalled = !0;
    try {
     Promise.resolve(this._callback.call(this._that, ...e)).then(e => this._deferred.resolve(e), e => this._deferred.reject(e))
    } catch (e) {
     this._deferred.reject(e)
    }
   }
   return this._deferred.promise
  }
 }], 845962);
 class r extends Error {
  constructor(e) {
   super(e), Object.setPrototypeOf(this, r.prototype)
  }
 }
 e.s(["t", 0, r, "x", 0, function(e, t) {
  let i;
  return Promise.race([e, new Promise(function(e, n) {
   i = setTimeout(function() {
    n(new r("Operation timed out."))
   }, t)
  })]).then(e => (clearTimeout(i), e), e => {
   throw clearTimeout(i), e
  })
 }], 294440);
 let i = Function.prototype.toString,
  n = i.call(Object),
  s = Object.getPrototypeOf,
  a = Object.prototype,
  o = a.hasOwnProperty,
  c = Symbol ? Symbol.toStringTag : void 0,
  l = a.toString;

 function u(e) {
  var t, r, a;
  if (null == (t = e) || "object" != typeof t || "[object Object]" !== (null == (r = e) ? void 0 === r ? "[object Undefined]" : "[object Null]" : c && c in Object(r) ? function(e) {
    let t = o.call(e, c),
     r = e[c],
     i = !1;
    try {
     e[c] = void 0, i = !0
    } catch (e) {}
    let n = l.call(e);
    return i && (t ? e[c] = r : delete e[c]), n
   }(r) : (a = r, l.call(a)))) return !1;
  let u = s(e);
  if (null === u) return !0;
  let h = o.call(u, "constructor") && u.constructor;
  return "function" == typeof h && h instanceof h && i.call(h) === n
 }

 function h(e) {
  return g(e) ? e.slice() : e
 }

 function d(e, t, r) {
  let i = r.get(e[t]) || [];
  for (let r = 0, n = i.length; r < n; r++) {
   let n = i[r];
   if (n.key === t && n.obj === e) return !0
  }
  return !1
 }

 function g(e) {
  return Array.isArray(e)
 }

 function m(e) {
  return "function" == typeof e
 }

 function p(e) {
  return !_(e) && !g(e) && !m(e) && "object" == typeof e
 }

 function _(e) {
  return "string" == typeof e || "number" == typeof e || "boolean" == typeof e || void 0 === e || e instanceof Date || e instanceof RegExp || null === e
 }
 e.s(["f", 0, function(...e) {
  let t = e.shift(),
   r = new WeakMap;
  for (; e.length > 0;) t = function e(t, r, i = 0, n) {
   let s;
   if (!(i > 20)) {
    if (i++, _(t) || _(r) || m(r)) s = h(r);
    else if (g(t)) {
     if (s = t.slice(), g(r))
      for (let e = 0, t = r.length; e < t; e++) s.push(h(r[e]));
     else if (p(r)) {
      let e = Object.keys(r);
      for (let t = 0, i = e.length; t < i; t++) {
       let i = e[t];
       s[i] = h(r[i])
      }
     }
    } else if (p(t))
     if (p(r)) {
      var a, o;
      if (a = t, o = r, !(u(a) && u(o))) return r;
      s = Object.assign({}, t);
      let c = Object.keys(r);
      for (let a = 0, o = c.length; a < o; a++) {
       let o = c[a],
        l = r[o];
       if (_(l)) void 0 === l ? delete s[o] : s[o] = l;
       else {
        let a = s[o];
        if (d(t, o, n) || d(r, o, n)) delete s[o];
        else {
         if (p(a) && p(l)) {
          let e = n.get(a) || [],
           i = n.get(l) || [];
          e.push({
           obj: t,
           key: o
          }), i.push({
           obj: r,
           key: o
          }), n.set(a, e), n.set(l, i)
         }
         s[o] = e(s[o], l, i, n)
        }
       }
      }
     } else s = r;
    return s
   }
  }(t, e.shift(), 0, r);
  return t
 }], 199490);
 var f = e.i(594457);

 function b(e) {
  return null == e || (Array.isArray(e) ? function(e) {
   let t;
   for (let r of e)
    if (null != r) {
     if (!t) {
      if (y(r)) {
       t = typeof r;
       continue
      }
      return !1
     }
     if (typeof r !== t) return !1
    } return !0
  }(e) : y(e))
 }

 function y(e) {
  switch (typeof e) {
   case "number":
   case "boolean":
   case "string":
    return !0
  }
  return !1
 }
 e.s(["d", 0, b, "w", 0, function(e) {
  let t = {};
  if ("object" != typeof e || null == e) return t;
  for (let [i, n] of Object.entries(e)) {
   var r;
   if (!("string" == typeof(r = i) && r.length > 0)) {
    f.f.warn(`Invalid attribute key: ${i}`);
    continue
   }
   if (!b(n)) {
    f.f.warn(`Invalid attribute value set for key: ${i}`);
    continue
   }
   Array.isArray(n) ? t[i] = n.slice() : t[i] = n
  }
  return t
 }], 824927)
}, 316860, e => {
 "use strict";
 var t, r = e.i(396982),
  i = e.i(803327),
  n = e.i(900819);
 let s = "baggage";
 var a = e.i(777927);

 function o(e) {
  let t, r, i;
  if (!e) return;
  let n = e.indexOf(";"),
   s = -1 === n ? e : e.substring(0, n),
   o = s.indexOf("=");
  if (o <= 0) return;
  let c = s.substring(0, o).trim(),
   l = s.substring(o + 1).trim();
  if (c && l) {
   try {
    t = decodeURIComponent(c), r = decodeURIComponent(l)
   } catch {
    return
   }
   if (-1 !== n && n < e.length - 1) {
    let t = e.substring(n + 1);
    i = (0, a.h)(t)
   }
   return {
    key: t,
    value: r,
    metadata: i
   }
  }
 }
 var c = e.i(594457);

 function l(e) {
  return null == e || (Array.isArray(e) ? function(e) {
   let t;
   for (let r of e) {
    if (null == r) continue;
    let e = typeof r;
    if (e !== t) {
     if (!t && u(e)) {
      t = e;
      continue
     }
     return !1
    }
   }
   return !0
  }(e) : u(typeof e))
 }

 function u(e) {
  switch (e) {
   case "number":
   case "boolean":
   case "string":
    return !0
  }
  return !1
 }

 function h() {
  return e => {
   var t;
   c.f.error("string" == typeof(t = e) ? t : JSON.stringify(function(e) {
    let t = {},
     r = e;
    for (; null !== r;) Object.getOwnPropertyNames(r).forEach(e => {
     if (t[e]) return;
     let i = r[e];
     i && (t[e] = String(i))
    }), r = Object.getPrototypeOf(r);
    return t
   }(t)))
  }
 }
 let d = h();
 var g = e.i(328569),
  m = e.i(839906),
  p = e.i(450973);
 let _ = globalThis;
 var f = e.i(905335),
  b = e.i(584733),
  y = e.i(701747),
  S = e.i(497325);
 let v = "[_0-9a-z-*/]",
  w = `[a-z]${v}{0,255}`,
  T = `[a-z0-9]${v}{0,240}@[a-z]${v}{0,13}`,
  A = RegExp(`^(?:${w}|${T})$`),
  M = /^[ -~]{0,255}[!-~]$/,
  E = /,|=/;
 class x {
  _internalState = new Map;
  constructor(e) {
   e && this._parse(e)
  }
  set(e, t) {
   let r = this._clone();
   return r._internalState.has(e) && r._internalState.delete(e), r._internalState.set(e, t), r
  }
  unset(e) {
   let t = this._clone();
   return t._internalState.delete(e), t
  }
  get(e) {
   return this._internalState.get(e)
  }
  serialize() {
   return this._keys().reduce((e, t) => (e.push(t + "=" + this.get(t)), e), []).join(",")
  }
  _parse(e) {
   !(e.length > 512) && (this._internalState = e.split(",").reverse().reduce((e, t) => {
    let r = t.trim(),
     i = r.indexOf("=");
    if (-1 !== i) {
     let n = r.slice(0, i),
      s = r.slice(i + 1, t.length);
     A.test(n) && M.test(s) && !E.test(s) && e.set(n, s)
    }
    return e
   }, new Map), this._internalState.size > 32 && (this._internalState = new Map(Array.from(this._internalState.entries()).reverse().slice(0, 32))))
  }
  _keys() {
   return Array.from(this._internalState.keys()).reverse()
  }
  _clone() {
   let e = new x;
   return e._internalState = new Map(this._internalState), e
  }
 }
 let O = "traceparent",
  I = "tracestate",
  R = RegExp("^\\s?((?!ff)[\\da-f]{2})-((?![0]{32})[\\da-f]{32})-((?![0]{16})[\\da-f]{16})-([\\da-f]{2})(-.*)?\\s?$");

 function C(e) {
  let t = R.exec(e);
  return !t || "00" === t[1] && t[5] ? null : {
   traceId: t[2],
   spanId: t[3],
   traceFlags: parseInt(t[4], 16)
  }
 }
 let P = (0, e.i(80917).z)("OpenTelemetry SDK Context Key RPC_METADATA");
 (t || (t = {})).HTTP = "http";
 let N = Function.prototype.toString,
  L = N.call(Object),
  k = Object.getPrototypeOf,
  U = Object.prototype,
  B = U.hasOwnProperty,
  D = Symbol ? Symbol.toStringTag : void 0,
  G = U.toString;

 function H(e) {
  var t, r, i;
  if (null == (t = e) || "object" != typeof t || "[object Object]" !== (null == (r = e) ? void 0 === r ? "[object Undefined]" : "[object Null]" : D && D in Object(r) ? function(e) {
    let t = B.call(e, D),
     r = e[D],
     i = !1;
    try {
     e[D] = void 0, i = !0
    } catch {}
    let n = G.call(e);
    return i && (t ? e[D] = r : delete e[D]), n
   }(r) : (i = r, G.call(i)))) return !1;
  let n = k(e);
  if (null === n) return !0;
  let s = B.call(n, "constructor") && n.constructor;
  return "function" == typeof s && s instanceof s && N.call(s) === L
 }

 function F(e) {
  return $(e) ? e.slice() : e
 }

 function V(e, t, r) {
  let i = r.get(e[t]) || [];
  for (let r = 0, n = i.length; r < n; r++) {
   let n = i[r];
   if (n.key === t && n.obj === e) return !0
  }
  return !1
 }

 function $(e) {
  return Array.isArray(e)
 }

 function j(e) {
  return "function" == typeof e
 }

 function z(e) {
  return !W(e) && !$(e) && !j(e) && "object" == typeof e
 }

 function W(e) {
  return "string" == typeof e || "number" == typeof e || "boolean" == typeof e || void 0 === e || e instanceof Date || e instanceof RegExp || null === e
 }
 class X extends Error {
  constructor(e) {
   super(e), Object.setPrototypeOf(this, X.prototype)
  }
 }

 function K(e, t) {
  return "string" == typeof t ? e === t : !!e.match(t)
 }
 class q {
  _promise;
  _resolve;
  _reject;
  constructor() {
   this._promise = new Promise((e, t) => {
    this._resolve = e, this._reject = t
   })
  }
  get promise() {
   return this._promise
  }
  resolve(e) {
   this._resolve(e)
  }
  reject(e) {
   this._reject(e)
  }
 }
 var J = e.i(157403);
 let Y = {
  ALL: J.f.ALL,
  VERBOSE: J.f.VERBOSE,
  DEBUG: J.f.DEBUG,
  INFO: J.f.INFO,
  WARN: J.f.WARN,
  ERROR: J.f.ERROR,
  NONE: J.f.NONE
 };
 e.s(["AnchoredClock", 0, class {
  _monotonicClock;
  _epochMillis;
  _performanceMillis;
  constructor(e, t) {
   this._monotonicClock = t, this._epochMillis = e.now(), this._performanceMillis = t.now()
  }
  now() {
   let e = this._monotonicClock.now() - this._performanceMillis;
   return this._epochMillis + e
  }
 }, "BindOnceFuture", 0, class {
  _isCalled = !1;
  _deferred = new q;
  _callback;
  _that;
  constructor(e, t) {
   this._callback = e, this._that = t
  }
  get isCalled() {
   return this._isCalled
  }
  get promise() {
   return this._deferred.promise
  }
  call(...e) {
   if (!this._isCalled) {
    this._isCalled = !0;
    try {
     Promise.resolve(this._callback.call(this._that, ...e)).then(e => this._deferred.resolve(e), e => this._deferred.reject(e))
    } catch (e) {
     this._deferred.reject(e)
    }
   }
   return this._deferred.promise
  }
 }, "CompositePropagator", 0, class {
  _propagators;
  _fields;
  constructor(e = {}) {
   this._propagators = e.propagators ?? [], this._fields = Array.from(new Set(this._propagators.map(e => "function" == typeof e.fields ? e.fields() : []).reduce((e, t) => e.concat(t), [])))
  }
  inject(e, t, r) {
   for (let i of this._propagators) try {
    i.inject(e, t, r)
   } catch (e) {
    c.f.warn(`Failed to inject with ${i.constructor.name}. Err: ${e.message}`)
   }
  }
  extract(e, t, r) {
   return this._propagators.reduce((e, i) => {
    try {
     return i.extract(e, t, r)
    } catch (e) {
     c.f.warn(`Failed to extract with ${i.constructor.name}. Err: ${e.message}`)
    }
    return e
   }, e)
  }
  fields() {
   return this._fields.slice()
  }
 }, "ExportResultCode", () => m.f, "RPCType", 0, t, "SDK_INFO", () => p.f, "TRACE_PARENT_HEADER", 0, O, "TRACE_STATE_HEADER", 0, I, "TimeoutError", 0, X, "TraceState", 0, x, "W3CBaggagePropagator", 0, class {
  inject(e, t, r) {
   let a = i.f.getBaggage(e);
   if (!a || (0, n.m)(e)) return;
   let o = a.getAllEntries().map(([e, t]) => {
    let r = `${encodeURIComponent(e)}=${encodeURIComponent(t.value)}`;
    return void 0 !== t.metadata && (r += ";" + t.metadata.toString()), r
   }).filter(e => e.length <= 4096).slice(0, 180).reduce((e, t) => {
    let r = `${e}${""!==e?",":""}${t}`;
    return r.length > 8192 ? e : r
   }, "");
   o.length > 0 && r.set(t, s, o)
  }
  extract(e, t, r) {
   let n = r.get(t, s),
    a = Array.isArray(n) ? n.join(",") : n;
   if (!a) return e;
   let c = {};
   return 0 === a.length || (a.split(",").forEach(e => {
    let t = o(e);
    if (t) {
     let e = {
      value: t.value
     };
     t.metadata && (e.metadata = t.metadata), c[t.key] = e
    }
   }), 0 === Object.entries(c).length) ? e : i.f.setBaggage(e, i.f.createBaggage(c))
  }
  fields() {
   return [s]
  }
 }, "W3CTraceContextPropagator", 0, class {
  inject(e, t, r) {
   let i = y.f.getSpanContext(e);
   if (!i || (0, n.m)(e) || !(0, b.e)(i)) return;
   let s = `00-${i.traceId}-${i.spanId}-0${Number(i.traceFlags||S.f.NONE).toString(16)}`;
   r.set(t, O, s), i.traceState && r.set(t, I, i.traceState.serialize())
  }
  extract(e, t, r) {
   let i = r.get(t, O);
   if (!i) return e;
   let n = Array.isArray(i) ? i[0] : i;
   if ("string" != typeof n) return e;
   let s = C(n);
   if (!s) return e;
   s.isRemote = !0;
   let a = r.get(t, I);
   if (a) {
    let e = Array.isArray(a) ? a.join(",") : a;
    s.traceState = new x("string" == typeof e ? e : void 0)
   }
   return y.f.setSpanContext(e, s)
  }
  fields() {
   return [O, I]
  }
 }, "_globalThis", 0, _, "addHrTimes", () => g.r, "callWithTimeout", 0, function(e, t) {
  let r;
  return Promise.race([e, new Promise(function(e, i) {
   r = setTimeout(function() {
    i(new X("Operation timed out."))
   }, t)
  })]).then(e => (clearTimeout(r), e), e => {
   throw clearTimeout(r), e
  })
 }, "deleteRPCMetadata", 0, function(e) {
  return e.deleteValue(P)
 }, "diagLogLevelFromString", 0, function(e) {
  if (null == e) return;
  let t = Y[e.toUpperCase()];
  return null == t ? (c.f.warn(`Unknown log level "${e}", expected one of ${Object.keys(Y)}, using default`), J.f.INFO) : t
 }, "getBooleanFromEnv", 0, function(e) {}, "getNumberFromEnv", 0, function(e) {}, "getRPCMetadata", 0, function(e) {
  return e.getValue(P)
 }, "getStringFromEnv", 0, function(e) {}, "getStringListFromEnv", 0, function(e) {}, "getTimeOrigin", () => g.i, "globalErrorHandler", 0, function(e) {
  try {
   d(e)
  } catch {}
 }, "hrTime", () => g.G, "hrTimeDuration", () => g.A, "hrTimeToMicroseconds", () => g.u, "hrTimeToMilliseconds", () => g.H, "hrTimeToNanoseconds", () => g.O, "hrTimeToTimeStamp", () => g.c, "internal", () => r.f, "isAttributeValue", 0, l, "isTimeInput", () => g.B, "isTimeInputHrTime", () => g.k, "isTracingSuppressed", () => n.m, "isUrlIgnored", 0, function(e, t) {
  if (!t) return !1;
  for (let r of t)
   if (K(e, r)) return !0;
  return !1
 }, "loggingErrorHandler", 0, h, "merge", 0, function(...e) {
  let t = e.shift(),
   r = new WeakMap;
  for (; e.length > 0;) t = function e(t, r, i = 0, n) {
   let s;
   if (!(i > 20)) {
    if (i++, W(t) || W(r) || j(r)) s = F(r);
    else if ($(t)) {
     if (s = t.slice(), $(r))
      for (let e = 0, t = r.length; e < t; e++) s.push(F(r[e]));
     else if (z(r)) {
      let e = Object.keys(r);
      for (let t = 0, i = e.length; t < i; t++) {
       let i = e[t];
       s[i] = F(r[i])
      }
     }
    } else if (z(t))
     if (z(r)) {
      var a, o;
      if (a = t, o = r, !(H(a) && H(o))) return r;
      s = Object.assign({}, t);
      let c = Object.keys(r);
      for (let a = 0, o = c.length; a < o; a++) {
       let o = c[a],
        l = r[o];
       if (W(l)) void 0 === l ? delete s[o] : s[o] = l;
       else {
        let a = s[o];
        if (V(t, o, n) || V(r, o, n)) delete s[o];
        else {
         if (z(a) && z(l)) {
          let e = n.get(a) || [],
           i = n.get(l) || [];
          e.push({
           obj: t,
           key: o
          }), i.push({
           obj: r,
           key: o
          }), n.set(a, e), n.set(l, i)
         }
         s[o] = e(s[o], l, i, n)
        }
       }
      }
     } else s = r;
    return s
   }
  }(t, e.shift(), 0, r);
  return t
 }, "millisToHrTime", () => g.R, "otperformance", () => f.f, "parseKeyPairsIntoRecord", 0, function(e) {
  let t = {};
  return "string" == typeof e && e.length > 0 && e.split(",").forEach(e => {
   let r = o(e);
   void 0 !== r && r.value.length > 0 && (t[r.key] = r.value)
  }), t
 }, "parseTraceParent", 0, C, "sanitizeAttributes", 0, function(e) {
  let t = {};
  if ("object" != typeof e || null == e) return t;
  for (let i in e) {
   var r;
   if (!Object.prototype.hasOwnProperty.call(e, i)) continue;
   if ("string" != typeof(r = i) || "" === r) {
    c.f.warn(`Invalid attribute key: ${i}`);
    continue
   }
   let n = e[i];
   if (!l(n)) {
    c.f.warn(`Invalid attribute value set for key: ${i}`);
    continue
   }
   Array.isArray(n) ? t[i] = n.slice() : t[i] = n
  }
  return t
 }, "setGlobalErrorHandler", 0, function(e) {
  d = e
 }, "setRPCMetadata", 0, function(e, t) {
  return e.setValue(P, t)
 }, "suppressTracing", () => n.B, "timeInputToHrTime", () => g.N, "unrefTimer", 0, function(e) {
  "number" != typeof e && e.unref()
 }, "unsuppressTracing", () => n.K, "urlMatches", 0, K], 316860)
}, 450973, 839906, 900819, 396982, 905335, 328569, e => {
 "use strict";
 var t, r, i = e.i(299580);
 let n = {
  [i.u]: "opentelemetry",
  "process.runtime.name": "browser",
  [i.a]: i.Z,
  [i.I]: "2.6.1"
 };
 e.s(["f", 0, n], 450973), (t = r || (r = {}))[t.SUCCESS = 0] = "SUCCESS", t[t.FAILED = 1] = "FAILED", e.s(["f", 0, r], 839906);
 var s = e.i(537662);
 let a = (0, e.i(80917).z)("OpenTelemetry SDK Context Key SUPPRESS_TRACING");

 function o(e) {
  return e.setValue(a, !0)
 }
 e.s(["m", 0, function(e) {
  return !0 === e.getValue(a)
 }, "B", 0, o, "K", 0, function(e) {
  return e.deleteValue(a)
 }], 900819), e.s(["f", 0, {
  _export: function(e, t) {
   return new Promise(r => {
    s.f.with(o(s.f.active()), () => {
     e.export(t, r)
    })
   })
  }
 }], 396982);
 let c = performance;

 function l(e) {
  return [Math.trunc(e / 1e3), Math.round(e % 1e3 * 1e6)]
 }

 function u(e) {
  return d(l(c.timeOrigin), l("number" == typeof e ? e : c.now()))
 }

 function h(e) {
  return Array.isArray(e) && 2 === e.length && "number" == typeof e[0] && "number" == typeof e[1]
 }

 function d(e, t) {
  let r = [e[0] + t[0], e[1] + t[1]];
  return r[1] >= 1e9 && (r[1] -= 1e9, r[0] += 1), r
 }
 e.s(["f", 0, c], 905335), e.s(["r", 0, d, "i", 0, function() {
  return c.timeOrigin
 }, "G", 0, u, "A", 0, function(e, t) {
  let r = t[0] - e[0],
   i = t[1] - e[1];
  return i < 0 && (r -= 1, i += 1e9), [r, i]
 }, "u", 0, function(e) {
  return 1e6 * e[0] + e[1] / 1e3
 }, "H", 0, function(e) {
  return 1e3 * e[0] + e[1] / 1e6
 }, "O", 0, function(e) {
  return 1e9 * e[0] + e[1]
 }, "c", 0, function(e) {
  let t = `${"0".repeat(9)}${e[1]}Z`,
   r = t.substring(t.length - 9 - 1);
  return new Date(1e3 * e[0]).toISOString().replace("000Z", r)
 }, "B", 0, function(e) {
  return h(e) || "number" == typeof e || e instanceof Date
 }, "k", 0, h, "R", 0, l, "N", 0, function(e) {
  if (h(e)) return e;
  if ("number" == typeof e)
   if (e < c.timeOrigin) return u(e);
   else return l(e);
  if (e instanceof Date) return l(e.getTime());
  throw TypeError("Invalid input type")
 }], 328569)
}, 410567, (e, t, r) => {
 "use strict";

 function i(e) {
  return e >= 48 && e <= 57 ? e - 48 : e >= 97 && e <= 102 ? e - 87 : e - 55
 }
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.hexToBinary = void 0, r.hexToBinary = function(e) {
  let t = new Uint8Array(e.length / 2),
   r = 0;
  for (let n = 0; n < e.length; n += 2) {
   let s = i(e.charCodeAt(n)),
    a = i(e.charCodeAt(n + 1));
   t[r++] = s << 4 | a
  }
  return t
 }
}, 354507, (e, t, r) => {
 "use strict";

 function i(e) {
  return Object.keys(e).map(t => n(t, e[t]))
 }

 function n(e, t) {
  return {
   key: e,
   value: s(t)
  }
 }

 function s(e) {
  let t = typeof e;
  return "string" === t ? {
   stringValue: e
  } : "number" === t ? Number.isInteger(e) ? {
   intValue: e
  } : {
   doubleValue: e
  } : "boolean" === t ? {
   boolValue: e
  } : e instanceof Uint8Array ? {
   bytesValue: e
  } : Array.isArray(e) ? {
   arrayValue: {
    values: e.map(s)
   }
  } : "object" === t && null != e ? {
   kvlistValue: {
    values: Object.entries(e).map(([e, t]) => n(e, t))
   }
  } : {}
 }
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.toAnyValue = r.toKeyValue = r.toAttributes = r.createInstrumentationScope = r.createResource = void 0, r.createResource = function(e) {
  return {
   attributes: i(e.attributes),
   droppedAttributesCount: 0
  }
 }, r.createInstrumentationScope = function(e) {
  return {
   name: e.name,
   version: e.version
  }
 }, r.toAttributes = i, r.toKeyValue = n, r.toAnyValue = s
}, 749864, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.getOtlpEncoder = r.encodeAsString = r.encodeAsLongBits = r.toLongBits = r.hrTimeToNanos = void 0;
 let i = e.r(859699),
  n = e.r(410567);

 function s(e) {
  let t = BigInt(1e9);
  return BigInt(e[0]) * t + BigInt(e[1])
 }

 function a(e) {
  return {
   low: Number(BigInt.asUintN(32, e)),
   high: Number(BigInt.asUintN(32, e >> BigInt(32)))
  }
 }

 function o(e) {
  return a(s(e))
 }

 function c(e) {
  return s(e).toString()
 }
 r.hrTimeToNanos = s, r.toLongBits = a, r.encodeAsLongBits = o, r.encodeAsString = c;
 let l = "u" > typeof BigInt ? c : i.hrTimeToNanoseconds;

 function u(e) {
  return e
 }

 function h(e) {
  if (void 0 !== e) return (0, n.hexToBinary)(e)
 }
 let d = {
  encodeHrTime: o,
  encodeSpanContext: n.hexToBinary,
  encodeOptionalSpanContext: h
 };
 r.getOtlpEncoder = function(e) {
  if (void 0 === e) return d;
  let t = e.useLongBits ?? !0,
   r = e.useHex ?? !1;
  return {
   encodeHrTime: t ? o : l,
   encodeSpanContext: r ? u : n.hexToBinary,
   encodeOptionalSpanContext: r ? u : h
  }
 }
}, 1678, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.toLogAttributes = r.createExportLogsServiceRequest = void 0;
 let i = e.r(749864),
  n = e.r(354507);

 function s(e) {
  return Object.keys(e).map(t => (0, n.toKeyValue)(t, e[t]))
 }
 r.createExportLogsServiceRequest = function(e, t) {
  var r, a;
  return {
   resourceLogs: (r = e, a = (0, i.getOtlpEncoder)(t), Array.from(function(e) {
    let t = new Map;
    for (let r of e) {
     let {
      resource: e,
      instrumentationScope: {
       name: i,
       version: n = "",
       schemaUrl: s = ""
      }
     } = r, a = t.get(e);
     a || (a = new Map, t.set(e, a));
     let o = `${i}@${n}:${s}`,
      c = a.get(o);
     c || (c = [], a.set(o, c)), c.push(r)
    }
    return t
   }(r), ([e, t]) => ({
    resource: (0, n.createResource)(e),
    scopeLogs: Array.from(t, ([, e]) => ({
     scope: (0, n.createInstrumentationScope)(e[0].instrumentationScope),
     logRecords: e.map(e => {
      var t, r;
      return t = e, {
       timeUnixNano: (r = a).encodeHrTime(t.hrTime),
       observedTimeUnixNano: r.encodeHrTime(t.hrTimeObserved),
       severityNumber: t.severityNumber,
       severityText: t.severityText,
       body: (0, n.toAnyValue)(t.body),
       eventName: t.eventName,
       attributes: s(t.attributes),
       droppedAttributesCount: t.droppedAttributesCount,
       flags: t.spanContext?.traceFlags,
       traceId: r.encodeOptionalSpanContext(t.spanContext?.traceId),
       spanId: r.encodeOptionalSpanContext(t.spanContext?.spanId)
      }
     }),
     schemaUrl: e[0].instrumentationScope.schemaUrl
    })),
    schemaUrl: void 0
   })))
  }
 }, r.toLogAttributes = s
}, 445044, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.JsonLogsSerializer = void 0;
 var i = e.r(663098);
 Object.defineProperty(r, "JsonLogsSerializer", {
  enumerable: !0,
  get: function() {
   return i.JsonLogsSerializer
  }
 })
}, 663098, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.JsonLogsSerializer = void 0;
 let i = e.r(1678);
 r.JsonLogsSerializer = {
  serializeRequest: e => {
   let t = (0, i.createExportLogsServiceRequest)(e, {
    useHex: !0,
    useLongBits: !1
   });
   return new TextEncoder().encode(JSON.stringify(t))
  },
  deserializeResponse: e => 0 === e.length ? {} : JSON.parse(new TextDecoder().decode(e))
 }
}, 261091, (e, t, r) => {
 "use strict";
 var i;
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.EAggregationTemporality = void 0, (i = r.EAggregationTemporality || (r.EAggregationTemporality = {}))[i.AGGREGATION_TEMPORALITY_UNSPECIFIED = 0] = "AGGREGATION_TEMPORALITY_UNSPECIFIED", i[i.AGGREGATION_TEMPORALITY_DELTA = 1] = "AGGREGATION_TEMPORALITY_DELTA", i[i.AGGREGATION_TEMPORALITY_CUMULATIVE = 2] = "AGGREGATION_TEMPORALITY_CUMULATIVE"
}, 334776, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.createExportMetricsServiceRequest = r.toMetric = r.toScopeMetrics = r.toResourceMetrics = void 0;
 let i = e.r(126258),
  n = e.r(419983),
  s = e.r(261091),
  a = e.r(749864),
  o = e.r(354507);

 function c(e, t) {
  let r = (0, a.getOtlpEncoder)(t);
  return {
   resource: (0, o.createResource)(e.resource),
   schemaUrl: void 0,
   scopeMetrics: l(e.scopeMetrics, r)
  }
 }

 function l(e, t) {
  return Array.from(e.map(e => ({
   scope: (0, o.createInstrumentationScope)(e.scope),
   metrics: e.metrics.map(e => u(e, t)),
   schemaUrl: e.scope.schemaUrl
  })))
 }

 function u(e, t) {
  var r, i, a, c;
  let l = {
    name: e.descriptor.name,
    description: e.descriptor.description,
    unit: e.descriptor.unit
   },
   u = function(e) {
    switch (e) {
     case n.AggregationTemporality.DELTA:
      return s.EAggregationTemporality.AGGREGATION_TEMPORALITY_DELTA;
     case n.AggregationTemporality.CUMULATIVE:
      return s.EAggregationTemporality.AGGREGATION_TEMPORALITY_CUMULATIVE
    }
   }(e.aggregationTemporality);
  switch (e.dataPointType) {
   case n.DataPointType.SUM:
    l.sum = {
     aggregationTemporality: u,
     isMonotonic: e.isMonotonic,
     dataPoints: h(e, t)
    };
    break;
   case n.DataPointType.GAUGE:
    l.gauge = {
     dataPoints: h(e, t)
    };
    break;
   case n.DataPointType.HISTOGRAM:
    l.histogram = {
     aggregationTemporality: u,
     dataPoints: (r = e, i = t, r.dataPoints.map(e => {
      let t = e.value;
      return {
       attributes: (0, o.toAttributes)(e.attributes),
       bucketCounts: t.buckets.counts,
       explicitBounds: t.buckets.boundaries,
       count: t.count,
       sum: t.sum,
       min: t.min,
       max: t.max,
       startTimeUnixNano: i.encodeHrTime(e.startTime),
       timeUnixNano: i.encodeHrTime(e.endTime)
      }
     }))
    };
    break;
   case n.DataPointType.EXPONENTIAL_HISTOGRAM:
    l.exponentialHistogram = {
     aggregationTemporality: u,
     dataPoints: (a = e, c = t, a.dataPoints.map(e => {
      let t = e.value;
      return {
       attributes: (0, o.toAttributes)(e.attributes),
       count: t.count,
       min: t.min,
       max: t.max,
       sum: t.sum,
       positive: {
        offset: t.positive.offset,
        bucketCounts: t.positive.bucketCounts
       },
       negative: {
        offset: t.negative.offset,
        bucketCounts: t.negative.bucketCounts
       },
       scale: t.scale,
       zeroCount: t.zeroCount,
       startTimeUnixNano: c.encodeHrTime(e.startTime),
       timeUnixNano: c.encodeHrTime(e.endTime)
      }
     }))
    }
  }
  return l
 }

 function h(e, t) {
  return e.dataPoints.map(r => (function(e, t, r) {
   let n = {
    attributes: (0, o.toAttributes)(e.attributes),
    startTimeUnixNano: r.encodeHrTime(e.startTime),
    timeUnixNano: r.encodeHrTime(e.endTime)
   };
   switch (t) {
    case i.ValueType.INT:
     n.asInt = e.value;
     break;
    case i.ValueType.DOUBLE:
     n.asDouble = e.value
   }
   return n
  })(r, e.descriptor.valueType, t))
 }
 r.toResourceMetrics = c, r.toScopeMetrics = l, r.toMetric = u, r.createExportMetricsServiceRequest = function(e, t) {
  return {
   resourceMetrics: e.map(e => c(e, t))
  }
 }
}, 301231, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.JsonMetricsSerializer = void 0;
 var i = e.r(549024);
 Object.defineProperty(r, "JsonMetricsSerializer", {
  enumerable: !0,
  get: function() {
   return i.JsonMetricsSerializer
  }
 })
}, 549024, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.JsonMetricsSerializer = void 0;
 let i = e.r(334776);
 r.JsonMetricsSerializer = {
  serializeRequest: e => {
   let t = (0, i.createExportMetricsServiceRequest)([e], {
    useLongBits: !1
   });
   return new TextEncoder().encode(JSON.stringify(t))
  },
  deserializeResponse: e => 0 === e.length ? {} : JSON.parse(new TextDecoder().decode(e))
 }
}, 61894, e => {
 "use strict";
 var t = e.i(594457),
  r = e.i(270645),
  i = e.i(299580);
 let n = e => null !== e && "object" == typeof e && "function" == typeof e.then;
 class s {
  _rawAttributes;
  _asyncAttributesPending = !1;
  _memoizedAttributes;
  static FromAttributeList(e) {
   let t = new s({});
   return t._rawAttributes = a(e), t._asyncAttributesPending = e.filter(([e, t]) => n(t)).length > 0, t
  }
  constructor(e) {
   let t = e.attributes ?? {};
   this._rawAttributes = Object.entries(t).map(([e, t]) => (n(t) && (this._asyncAttributesPending = !0), [e, t])), this._rawAttributes = a(this._rawAttributes)
  }
  get asyncAttributesPending() {
   return this._asyncAttributesPending
  }
  async waitForAsyncAttributes() {
   if (this.asyncAttributesPending) {
    for (let e = 0; e < this._rawAttributes.length; e++) {
     let [t, r] = this._rawAttributes[e];
     this._rawAttributes[e] = [t, n(r) ? await r : r]
    }
    this._asyncAttributesPending = !1
   }
  }
  get attributes() {
   if (this.asyncAttributesPending && t.f.error("Accessing resource attributes before async attributes settled"), this._memoizedAttributes) return this._memoizedAttributes;
   let e = {};
   for (let [r, i] of this._rawAttributes) {
    if (n(i)) {
     t.f.debug(`Unsettled resource attribute ${r} skipped`);
     continue
    }
    null != i && (e[r] ??= i)
   }
   return this._asyncAttributesPending || (this._memoizedAttributes = e), e
  }
  getRawAttributes() {
   return this._rawAttributes
  }
  merge(e) {
   return null == e ? this : s.FromAttributeList([...e.getRawAttributes(), ...this.getRawAttributes()])
  }
 }

 function a(e) {
  return e.map(([e, r]) => n(r) ? [e, r.catch(r => {
   t.f.debug("promise rejection for resource attribute: %s - %s", e, r)
  })] : [e, r])
 }
 e.s(["f", 0, function() {
  var e;
  return e = {
   [i.x]: "unknown_service",
   [i.a]: r.f[i.a],
   [i.u]: r.f[i.u],
   [i.I]: r.f[i.I]
  }, s.FromAttributeList(Object.entries(e))
 }], 61894)
}, 419983, e => {
 "use strict";
 (i = a || (a = {}))[i.DELTA = 0] = "DELTA", i[i.CUMULATIVE = 1] = "CUMULATIVE", (n = o || (o = {})).COUNTER = "COUNTER", n.GAUGE = "GAUGE", n.HISTOGRAM = "HISTOGRAM", n.UP_DOWN_COUNTER = "UP_DOWN_COUNTER", n.OBSERVABLE_COUNTER = "OBSERVABLE_COUNTER", n.OBSERVABLE_GAUGE = "OBSERVABLE_GAUGE", n.OBSERVABLE_UP_DOWN_COUNTER = "OBSERVABLE_UP_DOWN_COUNTER", (s = c || (c = {}))[s.HISTOGRAM = 0] = "HISTOGRAM", s[s.EXPONENTIAL_HISTOGRAM = 1] = "EXPONENTIAL_HISTOGRAM", s[s.GAUGE = 2] = "GAUGE", s[s.SUM = 3] = "SUM";
 var t, r, i, n, s, a, o, c, l, u, h = e.i(594457);

 function d(e) {
  return null != e
 }

 function g(e) {
  let t = Object.keys(e);
  return 0 === t.length ? "" : JSON.stringify((t = t.sort()).map(t => [t, e[t]]))
 }
 class m extends Error {
  constructor(e) {
   super(e), Object.setPrototypeOf(this, m.prototype)
  }
 }

 function p(e, t) {
  let r;
  return Promise.race([e, new Promise(function(e, i) {
   r = setTimeout(function() {
    i(new m("Operation timed out."))
   }, t)
  })]).then(e => (clearTimeout(r), e), e => {
   throw clearTimeout(r), e
  })
 }
 async function _(e) {
  return Promise.all(e.map(async e => {
   try {
    let t = await e;
    return {
     status: "fulfilled",
     value: t
    }
   } catch (e) {
    return {
     status: "rejected",
     reason: e
    }
   }
  }))
 }

 function f(e) {
  return "rejected" === e.status
 }

 function b(e, t) {
  let r = [];
  return e.forEach(e => {
   r.push(...t(e))
  }), r
 }(t = l || (l = {}))[t.DROP = 0] = "DROP", t[t.SUM = 1] = "SUM", t[t.LAST_VALUE = 2] = "LAST_VALUE", t[t.HISTOGRAM = 3] = "HISTOGRAM", t[t.EXPONENTIAL_HISTOGRAM = 4] = "EXPONENTIAL_HISTOGRAM";
 class y {
  startTime;
  monotonic;
  _current;
  reset;
  constructor(e, t, r = 0, i = !1) {
   this.startTime = e, this.monotonic = t, this._current = r, this.reset = i
  }
  record(e) {
   this.monotonic && e < 0 || (this._current += e)
  }
  setStartTime(e) {
   this.startTime = e
  }
  toPointValue() {
   return this._current
  }
 }
 class S {
  monotonic;
  kind = l.SUM;
  constructor(e) {
   this.monotonic = e
  }
  createAccumulation(e) {
   return new y(e, this.monotonic)
  }
  merge(e, t) {
   let r = e.toPointValue(),
    i = t.toPointValue();
   return t.reset ? new y(t.startTime, this.monotonic, i, t.reset) : new y(e.startTime, this.monotonic, r + i)
  }
  diff(e, t) {
   let r = e.toPointValue(),
    i = t.toPointValue();
   return this.monotonic && r > i ? new y(t.startTime, this.monotonic, i, !0) : new y(t.startTime, this.monotonic, i - r)
  }
  toMetricData(e, t, r, i) {
   return {
    descriptor: e,
    aggregationTemporality: t,
    dataPointType: c.SUM,
    dataPoints: r.map(([e, t]) => ({
     attributes: e,
     startTime: t.startTime,
     endTime: i,
     value: t.toPointValue()
    })),
    isMonotonic: this.monotonic
   }
  }
 }
 class v {
  kind = l.DROP;
  createAccumulation() {}
  merge(e, t) {}
  diff(e, t) {}
  toMetricData(e, t, r, i) {}
 }
 var w = e.i(780670);
 class T {
  startTime;
  _current;
  sampleTime;
  constructor(e, t = 0, r = [0, 0]) {
   this.startTime = e, this._current = t, this.sampleTime = r
  }
  record(e) {
   this._current = e, this.sampleTime = (0, w.R)(Date.now())
  }
  setStartTime(e) {
   this.startTime = e
  }
  toPointValue() {
   return this._current
  }
 }
 class A {
  kind = l.LAST_VALUE;
  createAccumulation(e) {
   return new T(e)
  }
  merge(e, t) {
   let r = (0, w.u)(t.sampleTime) >= (0, w.u)(e.sampleTime) ? t : e;
   return new T(e.startTime, r.toPointValue(), r.sampleTime)
  }
  diff(e, t) {
   let r = (0, w.u)(t.sampleTime) >= (0, w.u)(e.sampleTime) ? t : e;
   return new T(t.startTime, r.toPointValue(), r.sampleTime)
  }
  toMetricData(e, t, r, i) {
   return {
    descriptor: e,
    aggregationTemporality: t,
    dataPointType: c.GAUGE,
    dataPoints: r.map(([e, t]) => ({
     attributes: e,
     startTime: t.startTime,
     endTime: i,
     value: t.toPointValue()
    }))
   }
  }
 }
 class M {
  startTime;
  _boundaries;
  _recordMinMax;
  _current;
  constructor(e, t, r = !0, i = function(e) {
   let t = e.map(() => 0);
   return t.push(0), {
    buckets: {
     boundaries: e,
     counts: t
    },
    sum: 0,
    count: 0,
    hasMinMax: !1,
    min: 1 / 0,
    max: -1 / 0
   }
  }(t)) {
   this.startTime = e, this._boundaries = t, this._recordMinMax = r, this._current = i
  }
  record(e) {
   if (Number.isNaN(e)) return;
   this._current.count += 1, this._current.sum += e, this._recordMinMax && (this._current.min = Math.min(e, this._current.min), this._current.max = Math.max(e, this._current.max), this._current.hasMinMax = !0);
   let t = function(e, t) {
    let r = 0,
     i = e.length - 1,
     n = e.length;
    for (; i >= r;) {
     let s = r + Math.trunc((i - r) / 2);
     e[s] < t ? r = s + 1 : (n = s, i = s - 1)
    }
    return n
   }(this._boundaries, e);
   this._current.buckets.counts[t] += 1
  }
  setStartTime(e) {
   this.startTime = e
  }
  toPointValue() {
   return this._current
  }
 }
 class E {
  _boundaries;
  _recordMinMax;
  kind = l.HISTOGRAM;
  constructor(e, t) {
   this._boundaries = e, this._recordMinMax = t
  }
  createAccumulation(e) {
   return new M(e, this._boundaries, this._recordMinMax)
  }
  merge(e, t) {
   let r = e.toPointValue(),
    i = t.toPointValue(),
    n = r.buckets.counts,
    s = i.buckets.counts,
    a = Array(n.length);
   for (let e = 0; e < n.length; e++) a[e] = n[e] + s[e];
   let o = 1 / 0,
    c = -1 / 0;
   return this._recordMinMax && (r.hasMinMax && i.hasMinMax ? (o = Math.min(r.min, i.min), c = Math.max(r.max, i.max)) : r.hasMinMax ? (o = r.min, c = r.max) : i.hasMinMax && (o = i.min, c = i.max)), new M(e.startTime, r.buckets.boundaries, this._recordMinMax, {
    buckets: {
     boundaries: r.buckets.boundaries,
     counts: a
    },
    count: r.count + i.count,
    sum: r.sum + i.sum,
    hasMinMax: this._recordMinMax && (r.hasMinMax || i.hasMinMax),
    min: o,
    max: c
   })
  }
  diff(e, t) {
   let r = e.toPointValue(),
    i = t.toPointValue(),
    n = r.buckets.counts,
    s = i.buckets.counts,
    a = Array(n.length);
   for (let e = 0; e < n.length; e++) a[e] = s[e] - n[e];
   return new M(t.startTime, r.buckets.boundaries, this._recordMinMax, {
    buckets: {
     boundaries: r.buckets.boundaries,
     counts: a
    },
    count: i.count - r.count,
    sum: i.sum - r.sum,
    hasMinMax: !1,
    min: 1 / 0,
    max: -1 / 0
   })
  }
  toMetricData(e, t, r, i) {
   return {
    descriptor: e,
    aggregationTemporality: t,
    dataPointType: c.HISTOGRAM,
    dataPoints: r.map(([t, r]) => {
     let n = r.toPointValue(),
      s = e.type === o.GAUGE || e.type === o.UP_DOWN_COUNTER || e.type === o.OBSERVABLE_GAUGE || e.type === o.OBSERVABLE_UP_DOWN_COUNTER;
     return {
      attributes: t,
      startTime: r.startTime,
      endTime: i,
      value: {
       min: n.hasMinMax ? n.min : void 0,
       max: n.hasMinMax ? n.max : void 0,
       sum: s ? void 0 : n.sum,
       buckets: n.buckets,
       count: n.count
      }
     }
    })
   }
  }
 }
 class x {
  backing;
  indexBase;
  indexStart;
  indexEnd;
  constructor(e = new O, t = 0, r = 0, i = 0) {
   this.backing = e, this.indexBase = t, this.indexStart = r, this.indexEnd = i
  }
  get offset() {
   return this.indexStart
  }
  get length() {
   return 0 === this.backing.length || this.indexEnd === this.indexStart && 0 === this.at(0) ? 0 : this.indexEnd - this.indexStart + 1
  }
  counts() {
   return Array.from({
    length: this.length
   }, (e, t) => this.at(t))
  }
  at(e) {
   let t = this.indexBase - this.indexStart;
   return e < t && (e += this.backing.length), e -= t, this.backing.countAt(e)
  }
  incrementBucket(e, t) {
   this.backing.increment(e, t)
  }
  decrementBucket(e, t) {
   this.backing.decrement(e, t)
  }
  trim() {
   for (let e = 0; e < this.length; e++)
    if (0 !== this.at(e)) {
     this.indexStart += e;
     break
    } else if (e === this.length - 1) {
    this.indexStart = this.indexEnd = this.indexBase = 0;
    return
   }
   for (let e = this.length - 1; e >= 0; e--)
    if (0 !== this.at(e)) {
     this.indexEnd -= this.length - e - 1;
     break
    } this._rotate()
  }
  downscale(e) {
   this._rotate();
   let t = 1 + this.indexEnd - this.indexStart,
    r = 1 << e,
    i = 0,
    n = 0;
   for (let e = this.indexStart; e <= this.indexEnd;) {
    let s = e % r;
    s < 0 && (s += r);
    for (let a = s; a < r && i < t; a++) this._relocateBucket(n, i), i++, e++;
    n++
   }
   this.indexStart >>= e, this.indexEnd >>= e, this.indexBase = this.indexStart
  }
  clone() {
   return new x(this.backing.clone(), this.indexBase, this.indexStart, this.indexEnd)
  }
  _rotate() {
   let e = this.indexBase - this.indexStart;
   0 !== e && (e > 0 ? (this.backing.reverse(0, this.backing.length), this.backing.reverse(0, e), this.backing.reverse(e, this.backing.length)) : (this.backing.reverse(0, this.backing.length), this.backing.reverse(0, this.backing.length + e)), this.indexBase = this.indexStart)
  }
  _relocateBucket(e, t) {
   e !== t && this.incrementBucket(e, this.backing.emptyBucket(t))
  }
 }
 class O {
  _counts;
  constructor(e = [0]) {
   this._counts = e
  }
  get length() {
   return this._counts.length
  }
  countAt(e) {
   return this._counts[e]
  }
  growTo(e, t, r) {
   let i = Array(e).fill(0);
   i.splice(r, this._counts.length - t, ...this._counts.slice(t)), i.splice(0, t, ...this._counts.slice(0, t)), this._counts = i
  }
  reverse(e, t) {
   let r = Math.floor((e + t) / 2) - e;
   for (let i = 0; i < r; i++) {
    let r = this._counts[e + i];
    this._counts[e + i] = this._counts[t - i - 1], this._counts[t - i - 1] = r
   }
  }
  emptyBucket(e) {
   let t = this._counts[e];
   return this._counts[e] = 0, t
  }
  increment(e, t) {
   this._counts[e] += t
  }
  decrement(e, t) {
   this._counts[e] >= t ? this._counts[e] -= t : this._counts[e] = 0
  }
  clone() {
   return new O([...this._counts])
  }
 }

 function I(e) {
  let t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), ((0x7ff00000 & t.getUint32(0)) >> 20) - 1023
 }

 function R(e) {
  let t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), (1048575 & t.getUint32(0)) * 0x100000000 + t.getUint32(4)
 }

 function C(e, t) {
  return 0 === e || 1 / 0 === e || -1 / 0 === e || Number.isNaN(e) ? e : e * Math.pow(2, t)
 }
 class P extends Error {}
 class N {
  _shift;
  constructor(e) {
   this._shift = -e
  }
  mapToIndex(e) {
   return e < 22250738585072014e-324 ? this._minNormalLowerBoundaryIndex() : I(e) + this._rightShift(R(e) - 1, 52) >> this._shift
  }
  lowerBoundary(e) {
   let t = this._minNormalLowerBoundaryIndex();
   if (e < t) throw new P(`underflow: ${e} is < minimum lower boundary: ${t}`);
   let r = this._maxNormalLowerBoundaryIndex();
   if (e > r) throw new P(`overflow: ${e} is > maximum lower boundary: ${r}`);
   return C(1, e << this._shift)
  }
  get scale() {
   return 0 === this._shift ? 0 : -this._shift
  }
  _minNormalLowerBoundaryIndex() {
   let e = -1022 >> this._shift;
   return this._shift < 2 && e--, e
  }
  _maxNormalLowerBoundaryIndex() {
   return 1023 >> this._shift
  }
  _rightShift(e, t) {
   return Math.floor(e * Math.pow(2, -t))
  }
 }
 class L {
  _scale;
  _scaleFactor;
  _inverseFactor;
  constructor(e) {
   this._scale = e, this._scaleFactor = C(Math.LOG2E, e), this._inverseFactor = C(Math.LN2, -e)
  }
  mapToIndex(e) {
   if (e <= 22250738585072014e-324) return this._minNormalLowerBoundaryIndex() - 1;
   if (0 === R(e)) return (I(e) << this._scale) - 1;
   let t = Math.floor(Math.log(e) * this._scaleFactor),
    r = this._maxNormalLowerBoundaryIndex();
   return t >= r ? r : t
  }
  lowerBoundary(e) {
   let t = this._maxNormalLowerBoundaryIndex();
   if (e >= t) {
    if (e === t) return 2 * Math.exp((e - (1 << this._scale)) / this._scaleFactor);
    throw new P(`overflow: ${e} is > maximum lower boundary: ${t}`)
   }
   let r = this._minNormalLowerBoundaryIndex();
   if (e <= r) {
    if (e === r) return 22250738585072014e-324;
    if (e === r - 1) return Math.exp((e + (1 << this._scale)) / this._scaleFactor) / 2;
    throw new P(`overflow: ${e} is < minimum lower boundary: ${r}`)
   }
   return Math.exp(e * this._inverseFactor)
  }
  get scale() {
   return this._scale
  }
  _minNormalLowerBoundaryIndex() {
   return -1022 << this._scale
  }
  _maxNormalLowerBoundaryIndex() {
   return (1024 << this._scale) - 1
  }
 }
 let k = Array.from({
  length: 31
 }, (e, t) => t > 10 ? new L(t - 10) : new N(t - 10));

 function U(e) {
  if (e > 20 || e < -10) throw new P(`expected scale >= -10 && <= 20, got: ${e}`);
  return k[e + 10]
 }
 class B {
  low;
  high;
  static combine(e, t) {
   return new B(Math.min(e.low, t.low), Math.max(e.high, t.high))
  }
  constructor(e, t) {
   this.low = e, this.high = t
  }
 }
 class D {
  startTime;
  _maxSize;
  _recordMinMax;
  _sum;
  _count;
  _zeroCount;
  _min;
  _max;
  _positive;
  _negative;
  _mapping;
  constructor(e = e, t = 160, r = !0, i = 0, n = 0, s = 0, a = 1 / 0, o = -1 / 0, c = new x, l = new x, u = U(20)) {
   this.startTime = e, this._maxSize = t, this._recordMinMax = r, this._sum = i, this._count = n, this._zeroCount = s, this._min = a, this._max = o, this._positive = c, this._negative = l, this._mapping = u, this._maxSize < 2 && (h.f.warn(`Exponential Histogram Max Size set to ${this._maxSize}, \
                changing to the minimum size of: 2`), this._maxSize = 2)
  }
  record(e) {
   this.updateByIncrement(e, 1)
  }
  setStartTime(e) {
   this.startTime = e
  }
  toPointValue() {
   return {
    hasMinMax: this._recordMinMax,
    min: this.min,
    max: this.max,
    sum: this.sum,
    positive: {
     offset: this.positive.offset,
     bucketCounts: this.positive.counts()
    },
    negative: {
     offset: this.negative.offset,
     bucketCounts: this.negative.counts()
    },
    count: this.count,
    scale: this.scale,
    zeroCount: this.zeroCount
   }
  }
  get sum() {
   return this._sum
  }
  get min() {
   return this._min
  }
  get max() {
   return this._max
  }
  get count() {
   return this._count
  }
  get zeroCount() {
   return this._zeroCount
  }
  get scale() {
   return this._count === this._zeroCount ? 0 : this._mapping.scale
  }
  get positive() {
   return this._positive
  }
  get negative() {
   return this._negative
  }
  updateByIncrement(e, t) {
   if (!Number.isNaN(e)) {
    if (e > this._max && (this._max = e), e < this._min && (this._min = e), this._count += t, 0 === e) {
     this._zeroCount += t;
     return
    }
    this._sum += e * t, e > 0 ? this._updateBuckets(this._positive, e, t) : this._updateBuckets(this._negative, -e, t)
   }
  }
  merge(e) {
   0 === this._count ? (this._min = e.min, this._max = e.max) : 0 !== e.count && (e.min < this.min && (this._min = e.min), e.max > this.max && (this._max = e.max)), this.startTime = e.startTime, this._sum += e.sum, this._count += e.count, this._zeroCount += e.zeroCount;
   let t = this._minScale(e);
   this._downscale(this.scale - t), this._mergeBuckets(this.positive, e, e.positive, t), this._mergeBuckets(this.negative, e, e.negative, t)
  }
  diff(e) {
   this._min = 1 / 0, this._max = -1 / 0, this._sum -= e.sum, this._count -= e.count, this._zeroCount -= e.zeroCount;
   let t = this._minScale(e);
   this._downscale(this.scale - t), this._diffBuckets(this.positive, e, e.positive, t), this._diffBuckets(this.negative, e, e.negative, t)
  }
  clone() {
   return new D(this.startTime, this._maxSize, this._recordMinMax, this._sum, this._count, this._zeroCount, this._min, this._max, this.positive.clone(), this.negative.clone(), this._mapping)
  }
  _updateBuckets(e, t, r) {
   let i = this._mapping.mapToIndex(t),
    n = !1,
    s = 0,
    a = 0;
   if (0 === e.length ? (e.indexStart = i, e.indexEnd = e.indexStart, e.indexBase = e.indexStart) : i < e.indexStart && e.indexEnd - i >= this._maxSize ? (n = !0, a = i, s = e.indexEnd) : i > e.indexEnd && i - e.indexStart >= this._maxSize && (n = !0, a = e.indexStart, s = i), n) {
    let e = this._changeScale(s, a);
    this._downscale(e), i = this._mapping.mapToIndex(t)
   }
   this._incrementIndexBy(e, i, r)
  }
  _incrementIndexBy(e, t, r) {
   if (0 === r) return;
   if (0 === e.length && (e.indexStart = e.indexEnd = e.indexBase = t), t < e.indexStart) {
    let r = e.indexEnd - t;
    r >= e.backing.length && this._grow(e, r + 1), e.indexStart = t
   } else if (t > e.indexEnd) {
    let r = t - e.indexStart;
    r >= e.backing.length && this._grow(e, r + 1), e.indexEnd = t
   }
   let i = t - e.indexBase;
   i < 0 && (i += e.backing.length), e.incrementBucket(i, r)
  }
  _grow(e, t) {
   var r;
   let i = e.backing.length,
    n = e.indexBase - e.indexStart,
    s = (r = t, r--, r |= r >> 1, r |= r >> 2, r |= r >> 4, r |= r >> 8, r |= r >> 16, ++r);
   s > this._maxSize && (s = this._maxSize);
   let a = s - n;
   e.backing.growTo(s, i - n, a)
  }
  _changeScale(e, t) {
   let r = 0;
   for (; e - t >= this._maxSize;) e >>= 1, t >>= 1, r++;
   return r
  }
  _downscale(e) {
   if (0 === e) return;
   if (e < 0) throw Error(`impossible change of scale: ${this.scale}`);
   let t = this._mapping.scale - e;
   this._positive.downscale(e), this._negative.downscale(e), this._mapping = U(t)
  }
  _minScale(e) {
   let t = Math.min(this.scale, e.scale),
    r = B.combine(this._highLowAtScale(this.positive, this.scale, t), this._highLowAtScale(e.positive, e.scale, t)),
    i = B.combine(this._highLowAtScale(this.negative, this.scale, t), this._highLowAtScale(e.negative, e.scale, t));
   return Math.min(t - this._changeScale(r.high, r.low), t - this._changeScale(i.high, i.low))
  }
  _highLowAtScale(e, t, r) {
   if (0 === e.length) return new B(0, -1);
   let i = t - r;
   return new B(e.indexStart >> i, e.indexEnd >> i)
  }
  _mergeBuckets(e, t, r, i) {
   let n = r.offset,
    s = t.scale - i;
   for (let t = 0; t < r.length; t++) this._incrementIndexBy(e, n + t >> s, r.at(t))
  }
  _diffBuckets(e, t, r, i) {
   let n = r.offset,
    s = t.scale - i;
   for (let t = 0; t < r.length; t++) {
    let i = (n + t >> s) - e.indexBase;
    i < 0 && (i += e.backing.length), e.decrementBucket(i, r.at(t))
   }
   e.trim()
  }
 }
 class G {
  _maxSize;
  _recordMinMax;
  kind = l.EXPONENTIAL_HISTOGRAM;
  constructor(e, t) {
   this._maxSize = e, this._recordMinMax = t
  }
  createAccumulation(e) {
   return new D(e, this._maxSize, this._recordMinMax)
  }
  merge(e, t) {
   let r = t.clone();
   return r.merge(e), r
  }
  diff(e, t) {
   let r = t.clone();
   return r.diff(e), r
  }
  toMetricData(e, t, r, i) {
   return {
    descriptor: e,
    aggregationTemporality: t,
    dataPointType: c.EXPONENTIAL_HISTOGRAM,
    dataPoints: r.map(([t, r]) => {
     let n = r.toPointValue(),
      s = e.type === o.GAUGE || e.type === o.UP_DOWN_COUNTER || e.type === o.OBSERVABLE_GAUGE || e.type === o.OBSERVABLE_UP_DOWN_COUNTER;
     return {
      attributes: t,
      startTime: r.startTime,
      endTime: i,
      value: {
       min: n.hasMinMax ? n.min : void 0,
       max: n.hasMinMax ? n.max : void 0,
       sum: s ? void 0 : n.sum,
       positive: {
        offset: n.positive.offset,
        bucketCounts: n.positive.bucketCounts
       },
       negative: {
        offset: n.negative.offset,
        bucketCounts: n.negative.bucketCounts
       },
       count: n.count,
       scale: n.scale,
       zeroCount: n.zeroCount
      }
     }
    })
   }
  }
 }
 class H {
  static DEFAULT_INSTANCE = new v;
  createAggregator(e) {
   return H.DEFAULT_INSTANCE
  }
 }
 class F {
  static MONOTONIC_INSTANCE = new S(!0);
  static NON_MONOTONIC_INSTANCE = new S(!1);
  createAggregator(e) {
   switch (e.type) {
    case o.COUNTER:
    case o.OBSERVABLE_COUNTER:
    case o.HISTOGRAM:
     return F.MONOTONIC_INSTANCE;
    default:
     return F.NON_MONOTONIC_INSTANCE
   }
  }
 }
 class V {
  static DEFAULT_INSTANCE = new A;
  createAggregator(e) {
   return V.DEFAULT_INSTANCE
  }
 }
 class $ {
  static DEFAULT_INSTANCE = new E([0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4], !0);
  createAggregator(e) {
   return $.DEFAULT_INSTANCE
  }
 }
 class j {
  _recordMinMax;
  _boundaries;
  constructor(e, t = !0) {
   if (this._recordMinMax = t, null == e) throw Error("ExplicitBucketHistogramAggregation should be created with explicit boundaries, if a single bucket histogram is required, please pass an empty array");
   let r = (e = (e = e.concat()).sort((e, t) => e - t)).lastIndexOf(-1 / 0),
    i = e.indexOf(1 / 0); - 1 === i && (i = void 0), this._boundaries = e.slice(r + 1, i)
  }
  createAggregator(e) {
   return new E(this._boundaries, this._recordMinMax)
  }
 }
 class z {
  _maxSize;
  _recordMinMax;
  constructor(e = 160, t = !0) {
   this._maxSize = e, this._recordMinMax = t
  }
  createAggregator(e) {
   return new G(this._maxSize, this._recordMinMax)
  }
 }
 let W = new H,
  X = new F,
  K = new V,
  q = new $;
 new z;
 let J = new class {
  _resolve(e) {
   switch (e.type) {
    case o.COUNTER:
    case o.UP_DOWN_COUNTER:
    case o.OBSERVABLE_COUNTER:
    case o.OBSERVABLE_UP_DOWN_COUNTER:
     return X;
    case o.GAUGE:
    case o.OBSERVABLE_GAUGE:
     return K;
    case o.HISTOGRAM:
     if (e.advice.explicitBucketBoundaries) return new j(e.advice.explicitBucketBoundaries);
     return q
   }
   return h.f.warn(`Unable to recognize instrument type: ${e.type}`), W
  }
  createAggregator(e) {
   return this._resolve(e).createAggregator(e)
  }
 };

 function Y(e) {
  switch (e.type) {
   case u.DEFAULT:
    return J;
   case u.DROP:
    return W;
   case u.SUM:
    return X;
   case u.LAST_VALUE:
    return K;
   case u.EXPONENTIAL_HISTOGRAM:
    return new z(e.options?.maxSize, e.options?.recordMinMax);
   case u.EXPLICIT_BUCKET_HISTOGRAM:
    if (null == e.options) return q;
    return new j(e.options?.boundaries, e.options?.recordMinMax);
   default:
    throw Error("Unsupported Aggregation")
  }
 }(r = u || (u = {}))[r.DEFAULT = 0] = "DEFAULT", r[r.DROP = 1] = "DROP", r[r.SUM = 2] = "SUM", r[r.LAST_VALUE = 3] = "LAST_VALUE", r[r.EXPLICIT_BUCKET_HISTOGRAM = 4] = "EXPLICIT_BUCKET_HISTOGRAM", r[r.EXPONENTIAL_HISTOGRAM = 5] = "EXPONENTIAL_HISTOGRAM";
 let Z = e => ({
   type: u.DEFAULT
  }),
  Q = e => a.CUMULATIVE;
 class ee {
  _shutdown = !1;
  _metricProducers;
  _sdkMetricProducer;
  _aggregationTemporalitySelector;
  _aggregationSelector;
  _cardinalitySelector;
  constructor(e) {
   this._aggregationSelector = e?.aggregationSelector ?? Z, this._aggregationTemporalitySelector = e?.aggregationTemporalitySelector ?? Q, this._metricProducers = e?.metricProducers ?? [], this._cardinalitySelector = e?.cardinalitySelector
  }
  setMetricProducer(e) {
   if (this._sdkMetricProducer) throw Error("MetricReader can not be bound to a MeterProvider again.");
   this._sdkMetricProducer = e, this.onInitialized()
  }
  selectAggregation(e) {
   return this._aggregationSelector(e)
  }
  selectAggregationTemporality(e) {
   return this._aggregationTemporalitySelector(e)
  }
  selectCardinalityLimit(e) {
   return this._cardinalitySelector ? this._cardinalitySelector(e) : 2e3
  }
  onInitialized() {}
  async collect(e) {
   if (void 0 === this._sdkMetricProducer) throw Error("MetricReader is not bound to a MetricProducer");
   if (this._shutdown) throw Error("MetricReader is shutdown");
   let [t, ...r] = await Promise.all([this._sdkMetricProducer.collect({
    timeoutMillis: e?.timeoutMillis
   }), ...this._metricProducers.map(t => t.collect({
    timeoutMillis: e?.timeoutMillis
   }))]), i = t.errors.concat(b(r, e => e.errors));
   return {
    resourceMetrics: {
     resource: t.resourceMetrics.resource,
     scopeMetrics: t.resourceMetrics.scopeMetrics.concat(b(r, e => e.resourceMetrics.scopeMetrics))
    },
    errors: i
   }
  }
  async shutdown(e) {
   this._shutdown ? h.f.error("Cannot call shutdown twice.") : (e?.timeoutMillis == null ? await this.onShutdown() : await p(this.onShutdown(), e.timeoutMillis), this._shutdown = !0)
  }
  async forceFlush(e) {
   this._shutdown ? h.f.warn("Cannot forceFlush on already shutdown MetricReader.") : e?.timeoutMillis == null ? await this.onForceFlush() : await p(this.onForceFlush(), e.timeoutMillis)
  }
 }
 var et = e.i(735801),
  er = e.i(903251),
  ei = e.i(191815),
  en = e.i(566488);
 class es {
  _shutdown = !1;
  _temporalitySelector;
  constructor(e) {
   this._temporalitySelector = e?.temporalitySelector ?? Q
  }
  export (e, t) {
   return this._shutdown ? void setImmediate(t, {
    code: er.f.FAILED
   }) : es._sendMetrics(e, t)
  }
  forceFlush() {
   return Promise.resolve()
  }
  selectAggregationTemporality(e) {
   return this._temporalitySelector(e)
  }
  shutdown() {
   return this._shutdown = !0, Promise.resolve()
  }
  static _sendMetrics(e, t) {
   for (let t of e.scopeMetrics)
    for (let e of t.metrics) console.dir({
     descriptor: e.descriptor,
     dataPointType: e.dataPointType,
     dataPoints: e.dataPoints
    }, {
     depth: null
    });
   t({
    code: er.f.SUCCESS
   })
  }
 }
 var ea = e.i(987776),
  eo = e.i(61894);
 class ec {
  _registeredViews = [];
  addView(e) {
   this._registeredViews.push(e)
  }
  findViews(e, t) {
   return this._registeredViews.filter(r => this._matchInstrument(r.instrumentSelector, e) && this._matchMeter(r.meterSelector, t))
  }
  _matchInstrument(e, t) {
   return (void 0 === e.getType() || t.type === e.getType()) && e.getNameFilter().match(t.name) && e.getUnitFilter().match(t.unit)
  }
  _matchMeter(e, t) {
   return e.getNameFilter().match(t.name) && (void 0 === t.version || e.getVersionFilter().match(t.version)) && (void 0 === t.schemaUrl || e.getSchemaUrlFilter().match(t.schemaUrl))
  }
 }
 var el = e.i(298716);

 function eu(e, t, r) {
  return null == e.match(eh) && h.f.warn(`Invalid metric name: "${e}". The metric name should be a ASCII string with a length no greater than 255 characters.`), {
   name: e,
   type: t,
   description: r?.description ?? "",
   unit: r?.unit ?? "",
   valueType: r?.valueType ?? el.f.DOUBLE,
   advice: r?.advice ?? {}
  }
 }
 let eh = /^[a-z][a-z0-9_.\-/]{0,254}$/i;
 var ed = e.i(537662);
 class eg {
  _writableMetricStorage;
  _descriptor;
  constructor(e, t) {
   this._writableMetricStorage = e, this._descriptor = t
  }
  _record(e, t = {}, r = ed.f.active()) {
   "number" != typeof e ? h.f.warn(`non-number value provided to metric ${this._descriptor.name}: ${e}`) : (this._descriptor.valueType !== el.f.INT || Number.isInteger(e) || (h.f.warn(`INT value type cannot accept a floating-point value for ${this._descriptor.name}, ignoring the fractional digits.`), Number.isInteger(e = Math.trunc(e)))) && this._writableMetricStorage.record(e, t, r, (0, w.R)(Date.now()))
  }
 }
 class em extends eg {
  add(e, t, r) {
   this._record(e, t, r)
  }
 }
 class ep extends eg {
  add(e, t, r) {
   e < 0 ? h.f.warn(`negative value provided to counter ${this._descriptor.name}: ${e}`) : this._record(e, t, r)
  }
 }
 class e_ extends eg {
  record(e, t, r) {
   this._record(e, t, r)
  }
 }
 class ef extends eg {
  record(e, t, r) {
   e < 0 ? h.f.warn(`negative value provided to histogram ${this._descriptor.name}: ${e}`) : this._record(e, t, r)
  }
 }
 class eb {
  _observableRegistry;
  _metricStorages;
  _descriptor;
  constructor(e, t, r) {
   this._observableRegistry = r, this._descriptor = e, this._metricStorages = t
  }
  addCallback(e) {
   this._observableRegistry.addCallback(e, this)
  }
  removeCallback(e) {
   this._observableRegistry.removeCallback(e, this)
  }
 }
 class ey extends eb {}
 class eS extends eb {}
 class ev extends eb {}

 function ew(e) {
  return e instanceof eb
 }
 class eT {
  _meterSharedState;
  constructor(e) {
   this._meterSharedState = e
  }
  createGauge(e, t) {
   let r = eu(e, o.GAUGE, t);
   return new e_(this._meterSharedState.registerMetricStorage(r), r)
  }
  createHistogram(e, t) {
   let r = eu(e, o.HISTOGRAM, t);
   return new ef(this._meterSharedState.registerMetricStorage(r), r)
  }
  createCounter(e, t) {
   let r = eu(e, o.COUNTER, t);
   return new ep(this._meterSharedState.registerMetricStorage(r), r)
  }
  createUpDownCounter(e, t) {
   let r = eu(e, o.UP_DOWN_COUNTER, t);
   return new em(this._meterSharedState.registerMetricStorage(r), r)
  }
  createObservableGauge(e, t) {
   let r = eu(e, o.OBSERVABLE_GAUGE, t),
    i = this._meterSharedState.registerAsyncMetricStorage(r);
   return new eS(r, i, this._meterSharedState.observableRegistry)
  }
  createObservableCounter(e, t) {
   let r = eu(e, o.OBSERVABLE_COUNTER, t),
    i = this._meterSharedState.registerAsyncMetricStorage(r);
   return new ey(r, i, this._meterSharedState.observableRegistry)
  }
  createObservableUpDownCounter(e, t) {
   let r = eu(e, o.OBSERVABLE_UP_DOWN_COUNTER, t),
    i = this._meterSharedState.registerAsyncMetricStorage(r);
   return new ev(r, i, this._meterSharedState.observableRegistry)
  }
  addBatchObservableCallback(e, t) {
   this._meterSharedState.observableRegistry.addBatchCallback(e, t)
  }
  removeBatchObservableCallback(e, t) {
   this._meterSharedState.observableRegistry.removeBatchCallback(e, t)
  }
 }
 class eA {
  _instrumentDescriptor;
  constructor(e) {
   this._instrumentDescriptor = e
  }
  getInstrumentDescriptor() {
   return this._instrumentDescriptor
  }
  updateDescription(e) {
   this._instrumentDescriptor = eu(this._instrumentDescriptor.name, this._instrumentDescriptor.type, {
    description: e,
    valueType: this._instrumentDescriptor.valueType,
    unit: this._instrumentDescriptor.unit,
    advice: this._instrumentDescriptor.advice
   })
  }
 }
 class eM {
  _hash;
  _valueMap = new Map;
  _keyMap = new Map;
  constructor(e) {
   this._hash = e
  }
  get(e, t) {
   return t ??= this._hash(e), this._valueMap.get(t)
  }
  getOrDefault(e, t) {
   let r = this._hash(e);
   if (this._valueMap.has(r)) return this._valueMap.get(r);
   let i = t();
   return this._keyMap.has(r) || this._keyMap.set(r, e), this._valueMap.set(r, i), i
  }
  set(e, t, r) {
   r ??= this._hash(e), this._keyMap.has(r) || this._keyMap.set(r, e), this._valueMap.set(r, t)
  }
  has(e, t) {
   return t ??= this._hash(e), this._valueMap.has(t)
  }* keys() {
   let e = this._keyMap.entries(),
    t = e.next();
   for (; !0 !== t.done;) yield [t.value[1], t.value[0]], t = e.next()
  }* entries() {
   let e = this._valueMap.entries(),
    t = e.next();
   for (; !0 !== t.done;) yield [this._keyMap.get(t.value[0]), t.value[1], t.value[0]], t = e.next()
  }
  get size() {
   return this._valueMap.size
  }
 }
 class eE extends eM {
  constructor() {
   super(g)
  }
 }
 class ex {
  _aggregator;
  _activeCollectionStorage = new eE;
  _cumulativeMemoStorage = new eE;
  _cardinalityLimit;
  _overflowAttributes = {
   "otel.metric.overflow": !0
  };
  _overflowHashCode;
  constructor(e, t) {
   this._aggregator = e, this._cardinalityLimit = (t ?? 2e3) - 1, this._overflowHashCode = g(this._overflowAttributes)
  }
  record(e, t, r, i) {
   let n = this._activeCollectionStorage.get(t);
   if (!n) {
    if (this._activeCollectionStorage.size >= this._cardinalityLimit) {
     let t = this._activeCollectionStorage.getOrDefault(this._overflowAttributes, () => this._aggregator.createAccumulation(i));
     t?.record(e);
     return
    }
    n = this._aggregator.createAccumulation(i), this._activeCollectionStorage.set(t, n)
   }
   n?.record(e)
  }
  batchCumulate(e, t) {
   Array.from(e.entries()).forEach(([e, r, i]) => {
    let n = this._aggregator.createAccumulation(t);
    n?.record(r);
    let s = n;
    if (this._cumulativeMemoStorage.has(e, i)) {
     let t = this._cumulativeMemoStorage.get(e, i);
     s = this._aggregator.diff(t, n)
    } else if (this._cumulativeMemoStorage.size >= this._cardinalityLimit && (e = this._overflowAttributes, i = this._overflowHashCode, this._cumulativeMemoStorage.has(e, i))) {
     let t = this._cumulativeMemoStorage.get(e, i);
     s = this._aggregator.diff(t, n)
    }
    if (this._activeCollectionStorage.has(e, i)) {
     let t = this._activeCollectionStorage.get(e, i);
     s = this._aggregator.merge(t, s)
    }
    this._cumulativeMemoStorage.set(e, n, i), this._activeCollectionStorage.set(e, s, i)
   })
  }
  collect() {
   let e = this._activeCollectionStorage;
   return this._activeCollectionStorage = new eE, e
  }
 }
 class eO {
  _aggregator;
  _unreportedAccumulations = new Map;
  _reportHistory = new Map;
  constructor(e, t) {
   this._aggregator = e, t.forEach(e => {
    this._unreportedAccumulations.set(e, [])
   })
  }
  buildMetrics(e, t, r, i) {
   let n;
   this._stashAccumulations(r);
   let s = this._getMergedUnreportedAccumulations(e),
    o = s;
   if (this._reportHistory.has(e)) {
    let t = this._reportHistory.get(e),
     r = t.collectionTime;
    o = (n = t.aggregationTemporality) === a.CUMULATIVE ? eO.merge(t.accumulations, s, this._aggregator) : eO.calibrateStartTime(t.accumulations, s, r)
   } else n = e.selectAggregationTemporality(t.type);
   this._reportHistory.set(e, {
    accumulations: o,
    collectionTime: i,
    aggregationTemporality: n
   });
   let c = Array.from(o.entries());
   if (0 !== c.length) return this._aggregator.toMetricData(t, n, c, i)
  }
  _stashAccumulations(e) {
   for (let t of this._unreportedAccumulations.keys()) {
    let r = this._unreportedAccumulations.get(t);
    void 0 === r && (r = [], this._unreportedAccumulations.set(t, r)), r.push(e)
   }
  }
  _getMergedUnreportedAccumulations(e) {
   let t = new eE,
    r = this._unreportedAccumulations.get(e);
   if (this._unreportedAccumulations.set(e, []), void 0 === r) return t;
   for (let e of r) t = eO.merge(t, e, this._aggregator);
   return t
  }
  static merge(e, t, r) {
   let i = t.entries(),
    n = i.next();
   for (; !0 !== n.done;) {
    let [t, s, a] = n.value;
    if (e.has(t, a)) {
     let i = e.get(t, a),
      n = r.merge(i, s);
     e.set(t, n, a)
    } else e.set(t, s, a);
    n = i.next()
   }
   return e
  }
  static calibrateStartTime(e, t, r) {
   for (let [i, n] of e.keys()) {
    let e = t.get(i, n);
    e?.setStartTime(r)
   }
   return t
  }
 }
 class eI extends eA {
  _attributesProcessor;
  _aggregationCardinalityLimit;
  _deltaMetricStorage;
  _temporalMetricStorage;
  constructor(e, t, r, i, n) {
   super(e), this._attributesProcessor = r, this._aggregationCardinalityLimit = n, this._deltaMetricStorage = new ex(t, this._aggregationCardinalityLimit), this._temporalMetricStorage = new eO(t, i)
  }
  record(e, t) {
   let r = new eE;
   Array.from(e.entries()).forEach(([e, t]) => {
    r.set(this._attributesProcessor.process(e), t)
   }), this._deltaMetricStorage.batchCumulate(r, t)
  }
  collect(e, t) {
   let r = this._deltaMetricStorage.collect();
   return this._temporalMetricStorage.buildMetrics(e, this._instrumentDescriptor, r, t)
  }
 }

 function eR(e, t) {
  let r = "";
  return e.unit !== t.unit && (r += `	- Unit '${e.unit}' does not match '${t.unit}'
`), e.type !== t.type && (r += `	- Type '${e.type}' does not match '${t.type}'
`), e.valueType !== t.valueType && (r += `	- Value Type '${e.valueType}' does not match '${t.valueType}'
`), e.description !== t.description && (r += `	- Description '${e.description}' does not match '${t.description}'
`), r
 }

 function eC(e, t) {
  if (e.valueType !== t.valueType) return `	- use valueType '${e.valueType}' on instrument creation or use an instrument name other than '${t.name}'`;
  if (e.unit !== t.unit) return `	- use unit '${e.unit}' on instrument creation or use an instrument name other than '${t.name}'`;
  if (e.type !== t.type) {
   let r;
   return r = JSON.stringify({
    name: t.name,
    type: t.type,
    unit: t.unit
   }), `	- create a new view with a name other than '${e.name}' and InstrumentSelector '${r}'`
  }
  if (e.description !== t.description) {
   let r;
   return r = JSON.stringify({
    name: t.name,
    type: t.type,
    unit: t.unit
   }), `	- create a new view with a name other than '${e.name}' and InstrumentSelector '${r}'
    	- OR - create a new view with the name ${e.name} and description '${e.description}' and InstrumentSelector ${r}
    	- OR - create a new view with the name ${t.name} and description '${e.description}' and InstrumentSelector ${r}`
  }
  return ""
 }
 class eP {
  _sharedRegistry = new Map;
  _perCollectorRegistry = new Map;
  static create() {
   return new eP
  }
  getStorages(e) {
   let t = [];
   for (let e of this._sharedRegistry.values()) t = t.concat(e);
   let r = this._perCollectorRegistry.get(e);
   if (null != r)
    for (let e of r.values()) t = t.concat(e);
   return t
  }
  register(e) {
   this._registerStorage(e, this._sharedRegistry)
  }
  registerForCollector(e, t) {
   let r = this._perCollectorRegistry.get(e);
   null == r && (r = new Map, this._perCollectorRegistry.set(e, r)), this._registerStorage(t, r)
  }
  findOrUpdateCompatibleStorage(e) {
   let t = this._sharedRegistry.get(e.name);
   return void 0 === t ? null : this._findOrUpdateCompatibleStorage(e, t)
  }
  findOrUpdateCompatibleCollectorStorage(e, t) {
   let r = this._perCollectorRegistry.get(e);
   if (void 0 === r) return null;
   let i = r.get(t.name);
   return void 0 === i ? null : this._findOrUpdateCompatibleStorage(t, i)
  }
  _registerStorage(e, t) {
   let r = e.getInstrumentDescriptor(),
    i = t.get(r.name);
   void 0 === i ? t.set(r.name, [e]) : i.push(e)
  }
  _findOrUpdateCompatibleStorage(e, t) {
   let r = null;
   for (let i of t) {
    let t = i.getInstrumentDescriptor();
    ! function(e, t) {
     var r, i;
     return r = e.name, i = t.name, r.toLowerCase() === i.toLowerCase() && e.unit === t.unit && e.type === t.type && e.valueType === t.valueType
    }(t, e) ? h.f.warn("A view or instrument with the name ", e.name, " has already been registered and is incompatible with another registered view.\n", "Details:\n", eR(t, e), "To resolve the conflict:\n", eC(t, e)): (t.description !== e.description && (e.description.length > t.description.length && i.updateDescription(e.description), h.f.warn("A view or instrument with the name ", e.name, " has already been registered, but has a different description and is incompatible with another registered view.\n", "Details:\n", eR(t, e), "The longer description will be used.\nTo resolve the conflict:", eC(t, e))), r = i)
   }
   return r
  }
 }
 class eN {
  _backingStorages;
  constructor(e) {
   this._backingStorages = e
  }
  record(e, t, r, i) {
   this._backingStorages.forEach(n => {
    n.record(e, t, r, i)
   })
  }
 }
 class eL {
  _instrumentName;
  _valueType;
  _buffer = new eE;
  constructor(e, t) {
   this._instrumentName = e, this._valueType = t
  }
  observe(e, t = {}) {
   "number" != typeof e ? h.f.warn(`non-number value provided to metric ${this._instrumentName}: ${e}`) : (this._valueType !== el.f.INT || Number.isInteger(e) || (h.f.warn(`INT value type cannot accept a floating-point value for ${this._instrumentName}, ignoring the fractional digits.`), Number.isInteger(e = Math.trunc(e)))) && this._buffer.set(t, e)
  }
 }
 class ek {
  _buffer = new Map;
  observe(e, t, r = {}) {
   if (!ew(e)) return;
   let i = this._buffer.get(e);
   (null == i && (i = new eE, this._buffer.set(e, i)), "number" != typeof t) ? h.f.warn(`non-number value provided to metric ${e._descriptor.name}: ${t}`): (e._descriptor.valueType !== el.f.INT || Number.isInteger(t) || (h.f.warn(`INT value type cannot accept a floating-point value for ${e._descriptor.name}, ignoring the fractional digits.`), Number.isInteger(t = Math.trunc(t)))) && i.set(r, t)
  }
 }
 class eU {
  _callbacks = [];
  _batchCallbacks = [];
  addCallback(e, t) {
   this._findCallback(e, t) >= 0 || this._callbacks.push({
    callback: e,
    instrument: t
   })
  }
  removeCallback(e, t) {
   let r = this._findCallback(e, t);
   r < 0 || this._callbacks.splice(r, 1)
  }
  addBatchCallback(e, t) {
   let r = new Set(t.filter(ew));
   0 === r.size ? h.f.error("BatchObservableCallback is not associated with valid instruments", t) : this._findBatchCallback(e, r) >= 0 || this._batchCallbacks.push({
    callback: e,
    instruments: r
   })
  }
  removeBatchCallback(e, t) {
   let r = new Set(t.filter(ew)),
    i = this._findBatchCallback(e, r);
   i < 0 || this._batchCallbacks.splice(i, 1)
  }
  async observe(e, t) {
   let r = this._observeCallbacks(e, t),
    i = this._observeBatchCallbacks(e, t);
   return (await _([...r, ...i])).filter(f).map(e => e.reason)
  }
  _observeCallbacks(e, t) {
   return this._callbacks.map(async ({
    callback: r,
    instrument: i
   }) => {
    let n = new eL(i._descriptor.name, i._descriptor.valueType),
     s = Promise.resolve(r(n));
    null != t && (s = p(s, t)), await s, i._metricStorages.forEach(t => {
     t.record(n._buffer, e)
    })
   })
  }
  _observeBatchCallbacks(e, t) {
   return this._batchCallbacks.map(async ({
    callback: r,
    instruments: i
   }) => {
    let n = new ek,
     s = Promise.resolve(r(n));
    null != t && (s = p(s, t)), await s, i.forEach(t => {
     let r = n._buffer.get(t);
     null != r && t._metricStorages.forEach(t => {
      t.record(r, e)
     })
    })
   })
  }
  _findCallback(e, t) {
   return this._callbacks.findIndex(r => r.callback === e && r.instrument === t)
  }
  _findBatchCallback(e, t) {
   return this._batchCallbacks.findIndex(r => r.callback === e && function(e, t) {
    if (e.size !== t.size) return !1;
    for (let r of e)
     if (!t.has(r)) return !1;
    return !0
   }(r.instruments, t))
  }
 }
 class eB extends eA {
  _attributesProcessor;
  _aggregationCardinalityLimit;
  _deltaMetricStorage;
  _temporalMetricStorage;
  constructor(e, t, r, i, n) {
   super(e), this._attributesProcessor = r, this._aggregationCardinalityLimit = n, this._deltaMetricStorage = new ex(t, this._aggregationCardinalityLimit), this._temporalMetricStorage = new eO(t, i)
  }
  record(e, t, r, i) {
   t = this._attributesProcessor.process(t, r), this._deltaMetricStorage.record(e, t, r, i)
  }
  collect(e, t) {
   let r = this._deltaMetricStorage.collect();
   return this._temporalMetricStorage.buildMetrics(e, this._instrumentDescriptor, r, t)
  }
 }
 class eD {
  _processors;
  constructor(e) {
   this._processors = e
  }
  process(e, t) {
   let r = e;
   for (let e of this._processors) r = e.process(r, t);
   return r
  }
 }
 class eG {
  _allowedAttributeNames;
  constructor(e) {
   this._allowedAttributeNames = e
  }
  process(e, t) {
   let r = {};
   return Object.keys(e).filter(e => this._allowedAttributeNames.includes(e)).forEach(t => r[t] = e[t]), r
  }
 }
 class eH {
  _deniedAttributeNames;
  constructor(e) {
   this._deniedAttributeNames = e
  }
  process(e, t) {
   let r = {};
   return Object.keys(e).filter(e => !this._deniedAttributeNames.includes(e)).forEach(t => r[t] = e[t]), r
  }
 }
 let eF = new class {
  process(e, t) {
   return e
  }
 };
 class eV {
  _meterProviderSharedState;
  _instrumentationScope;
  metricStorageRegistry = new eP;
  observableRegistry = new eU;
  meter;
  constructor(e, t) {
   this._meterProviderSharedState = e, this._instrumentationScope = t, this.meter = new eT(this)
  }
  registerMetricStorage(e) {
   let t = this._registerMetricStorage(e, eB);
   return 1 === t.length ? t[0] : new eN(t)
  }
  registerAsyncMetricStorage(e) {
   return this._registerMetricStorage(e, eI)
  }
  async collect(e, t, r) {
   let i = await this.observableRegistry.observe(t, r?.timeoutMillis),
    n = this.metricStorageRegistry.getStorages(e);
   if (0 === n.length) return null;
   let s = n.map(r => r.collect(e, t)).filter(d);
   return 0 === s.length ? {
    errors: i
   } : {
    scopeMetrics: {
     scope: this._instrumentationScope,
     metrics: s
    },
    errors: i
   }
  }
  _registerMetricStorage(e, t) {
   let r = this._meterProviderSharedState.viewRegistry.findViews(e, this._instrumentationScope).map(r => {
    let i = {
      name: r.name ?? e.name,
      description: r.description ?? e.description,
      type: e.type,
      unit: e.unit,
      valueType: e.valueType,
      advice: e.advice
     },
     n = this.metricStorageRegistry.findOrUpdateCompatibleStorage(i);
    if (null != n) return n;
    let s = r.aggregation.createAggregator(i),
     a = new t(i, s, r.attributesProcessor, this._meterProviderSharedState.metricCollectors, r.aggregationCardinalityLimit);
    return this.metricStorageRegistry.register(a), a
   });
   if (0 === r.length) {
    let i = this._meterProviderSharedState.selectAggregations(e.type).map(([r, i]) => {
     let n = this.metricStorageRegistry.findOrUpdateCompatibleCollectorStorage(r, e);
     if (null != n) return n;
     let s = i.createAggregator(e),
      a = r.selectCardinalityLimit(e.type),
      o = new t(e, s, eF, [r], a);
     return this.metricStorageRegistry.registerForCollector(r, o), o
    });
    r = r.concat(i)
   }
   return r
  }
 }
 class e$ {
  resource;
  viewRegistry = new ec;
  metricCollectors = [];
  meterSharedStates = new Map;
  constructor(e) {
   this.resource = e
  }
  getMeterSharedState(e) {
   let t = `${e.name}:${e.version??""}:${e.schemaUrl??""}`,
    r = this.meterSharedStates.get(t);
   return null == r && (r = new eV(this, e), this.meterSharedStates.set(t, r)), r
  }
  selectAggregations(e) {
   let t = [];
   for (let r of this.metricCollectors) t.push([r, Y(r.selectAggregation(e))]);
   return t
  }
 }
 class ej {
  _sharedState;
  _metricReader;
  constructor(e, t) {
   this._sharedState = e, this._metricReader = t
  }
  async collect(e) {
   let t = (0, w.R)(Date.now()),
    r = [],
    i = [],
    n = Array.from(this._sharedState.meterSharedStates.values()).map(async n => {
     let s = await n.collect(this, t, e);
     s?.scopeMetrics != null && r.push(s.scopeMetrics), s?.errors != null && i.push(...s.errors)
    });
   return await Promise.all(n), {
    resourceMetrics: {
     resource: this._sharedState.resource,
     scopeMetrics: r
    },
    errors: i
   }
  }
  async forceFlush(e) {
   await this._metricReader.forceFlush(e)
  }
  async shutdown(e) {
   await this._metricReader.shutdown(e)
  }
  selectAggregationTemporality(e) {
   return this._metricReader.selectAggregationTemporality(e)
  }
  selectAggregation(e) {
   return this._metricReader.selectAggregation(e)
  }
  selectCardinalityLimit(e) {
   return this._metricReader.selectCardinalityLimit?.(e) ?? 2e3
  }
 }
 let ez = /[\^$\\.+?()[\]{}|]/g;
 class eW {
  _matchAll;
  _regexp;
  constructor(e) {
   "*" === e ? (this._matchAll = !0, this._regexp = /.*/) : (this._matchAll = !1, this._regexp = new RegExp(eW.escapePattern(e)))
  }
  match(e) {
   return !!this._matchAll || this._regexp.test(e)
  }
  static escapePattern(e) {
   return `^${e.replace(ez,"\\$&").replace("*",".*")}$`
  }
  static hasWildcard(e) {
   return e.includes("*")
  }
 }
 class eX {
  _matchAll;
  _pattern;
  constructor(e) {
   this._matchAll = void 0 === e, this._pattern = e
  }
  match(e) {
   return !!this._matchAll || e === this._pattern
  }
 }
 class eK {
  _nameFilter;
  _type;
  _unitFilter;
  constructor(e) {
   this._nameFilter = new eW(e?.name ?? "*"), this._type = e?.type, this._unitFilter = new eX(e?.unit)
  }
  getType() {
   return this._type
  }
  getNameFilter() {
   return this._nameFilter
  }
  getUnitFilter() {
   return this._unitFilter
  }
 }
 class eq {
  _nameFilter;
  _versionFilter;
  _schemaUrlFilter;
  constructor(e) {
   this._nameFilter = new eX(e?.name), this._versionFilter = new eX(e?.version), this._schemaUrlFilter = new eX(e?.schemaUrl)
  }
  getNameFilter() {
   return this._nameFilter
  }
  getVersionFilter() {
   return this._versionFilter
  }
  getSchemaUrlFilter() {
   return this._schemaUrlFilter
  }
 }
 class eJ {
  name;
  description;
  aggregation;
  attributesProcessor;
  instrumentSelector;
  meterSelector;
  aggregationCardinalityLimit;
  constructor(e) {
   if (null == e.instrumentName && null == e.instrumentType && null == e.instrumentUnit && null == e.meterName && null == e.meterVersion && null == e.meterSchemaUrl) throw Error("Cannot create view with no selector arguments supplied");
   if (null != e.name && (e?.instrumentName == null || eW.hasWildcard(e.instrumentName))) throw Error("Views with a specified name must be declared with an instrument selector that selects at most one instrument per meter.");
   null != e.attributesProcessors ? this.attributesProcessor = new eD(e.attributesProcessors) : this.attributesProcessor = eF, this.name = e.name, this.description = e.description, this.aggregation = Y(e.aggregation ?? {
    type: u.DEFAULT
   }), this.instrumentSelector = new eK({
    name: e.instrumentName,
    type: e.instrumentType,
    unit: e.instrumentUnit
   }), this.meterSelector = new eq({
    name: e.meterName,
    version: e.meterVersion,
    schemaUrl: e.meterSchemaUrl
   }), this.aggregationCardinalityLimit = e.aggregationCardinalityLimit
  }
 }
 e.s(["AggregationTemporality", 0, a, "AggregationType", 0, u, "ConsoleMetricExporter", 0, es, "DataPointType", 0, c, "InMemoryMetricExporter", 0, class {
  _shutdown = !1;
  _aggregationTemporality;
  _metrics = [];
  constructor(e) {
   this._aggregationTemporality = e
  }
  export (e, t) {
   this._shutdown ? setTimeout(() => t({
    code: er.f.FAILED
   }), 0) : (this._metrics.push(e), setTimeout(() => t({
    code: er.f.SUCCESS
   }), 0))
  }
  getMetrics() {
   return this._metrics
  }
  forceFlush() {
   return Promise.resolve()
  }
  reset() {
   this._metrics = []
  }
  selectAggregationTemporality(e) {
   return this._aggregationTemporality
  }
  shutdown() {
   return this._shutdown = !0, Promise.resolve()
  }
 }, "InstrumentType", 0, o, "MeterProvider", 0, class {
  _sharedState;
  _shutdown = !1;
  constructor(e) {
   if (this._sharedState = new e$(e?.resource ?? (0, eo.f)()), e?.views != null && e.views.length > 0)
    for (let t of e.views) this._sharedState.viewRegistry.addView(new eJ(t));
   if (e?.readers != null && e.readers.length > 0)
    for (let t of e.readers) {
     let e = new ej(this._sharedState, t);
     t.setMetricProducer(e), this._sharedState.metricCollectors.push(e)
    }
  }
  getMeter(e, t = "", r = {}) {
   return this._shutdown ? (h.f.warn("A shutdown MeterProvider cannot provide a Meter"), (0, ea.X)()) : this._sharedState.getMeterSharedState({
    name: e,
    version: t,
    schemaUrl: r.schemaUrl
   }).meter
  }
  async shutdown(e) {
   this._shutdown ? h.f.warn("shutdown may only be called once per MeterProvider") : (this._shutdown = !0, await Promise.all(this._sharedState.metricCollectors.map(t => t.shutdown(e))))
  }
  async forceFlush(e) {
   this._shutdown ? h.f.warn("invalid attempt to force flush after MeterProvider shutdown") : await Promise.all(this._sharedState.metricCollectors.map(t => t.forceFlush(e)))
  }
 }, "MetricReader", 0, ee, "PeriodicExportingMetricReader", 0, class extends ee {
  _interval;
  _exporter;
  _exportInterval;
  _exportTimeout;
  constructor(e) {
   if (super({
     aggregationSelector: e.exporter.selectAggregation?.bind(e.exporter),
     aggregationTemporalitySelector: e.exporter.selectAggregationTemporality?.bind(e.exporter),
     metricProducers: e.metricProducers
    }), void 0 !== e.exportIntervalMillis && e.exportIntervalMillis <= 0) throw Error("exportIntervalMillis must be greater than 0");
   if (void 0 !== e.exportTimeoutMillis && e.exportTimeoutMillis <= 0) throw Error("exportTimeoutMillis must be greater than 0");
   if (void 0 !== e.exportTimeoutMillis && void 0 !== e.exportIntervalMillis && e.exportIntervalMillis < e.exportTimeoutMillis) throw Error("exportIntervalMillis must be greater than or equal to exportTimeoutMillis");
   this._exportInterval = e.exportIntervalMillis ?? 6e4, this._exportTimeout = e.exportTimeoutMillis ?? 3e4, this._exporter = e.exporter
  }
  async _runOnce() {
   try {
    await p(this._doRun(), this._exportTimeout)
   } catch (e) {
    if (e instanceof m) return void h.f.error("Export took longer than %s milliseconds and timed out.", this._exportTimeout);
    (0, ei.g)(e)
   }
  }
  async _doRun() {
   let {
    resourceMetrics: e,
    errors: t
   } = await this.collect({
    timeoutMillis: this._exportTimeout
   });
   if (t.length > 0 && h.f.error("PeriodicExportingMetricReader: metrics collection errors", ...t), e.resource.asyncAttributesPending) try {
    await e.resource.waitForAsyncAttributes?.()
   } catch (e) {
    h.f.debug("Error while resolving async portion of resource: ", e), (0, ei.g)(e)
   }
   if (0 === e.scopeMetrics.length) return;
   let r = await et.f._export(this._exporter, e);
   if (r.code !== er.f.SUCCESS) throw Error(`PeriodicExportingMetricReader: metrics export failed (error ${r.error})`)
  }
  onInitialized() {
   this._interval = setInterval(() => {
    this._runOnce()
   }, this._exportInterval), (0, en.f)(this._interval)
  }
  async onForceFlush() {
   await this._runOnce(), await this._exporter.forceFlush()
  }
  async onShutdown() {
   this._interval && clearInterval(this._interval), await this.onForceFlush(), await this._exporter.shutdown()
  }
 }, "TimeoutError", 0, m, "createAllowListAttributesProcessor", 0, function(e) {
  return new eG(e)
 }, "createDenyListAttributesProcessor", 0, function(e) {
  return new eH(e)
 }], 419983)
}, 739055, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.isValidName = r.isDescriptorCompatibleWith = r.createInstrumentDescriptorWithView = r.createInstrumentDescriptor = void 0;
 let i = e.r(126258),
  n = e.r(5143);
 r.createInstrumentDescriptor = function(e, t, r) {
  return a(e) || i.diag.warn(`Invalid metric name: "${e}". The metric name should be a ASCII string with a length no greater than 255 characters.`), {
   name: e,
   type: t,
   description: r?.description ?? "",
   unit: r?.unit ?? "",
   valueType: r?.valueType ?? i.ValueType.DOUBLE,
   advice: r?.advice ?? {}
  }
 }, r.createInstrumentDescriptorWithView = function(e, t) {
  return {
   name: e.name ?? t.name,
   description: e.description ?? t.description,
   type: t.type,
   unit: t.unit,
   valueType: t.valueType,
   advice: t.advice
  }
 }, r.isDescriptorCompatibleWith = function(e, t) {
  return (0, n.equalsCaseInsensitive)(e.name, t.name) && e.unit === t.unit && e.type === t.type && e.valueType === t.valueType
 };
 let s = /^[a-z][a-z0-9_.\-/]{0,254}$/i;

 function a(e) {
  return s.test(e)
 }
 r.isValidName = a
}, 659579, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.isObservableInstrument = r.ObservableUpDownCounterInstrument = r.ObservableGaugeInstrument = r.ObservableCounterInstrument = r.ObservableInstrument = r.HistogramInstrument = r.GaugeInstrument = r.CounterInstrument = r.UpDownCounterInstrument = r.SyncInstrument = void 0;
 let i = e.r(126258),
  n = e.r(316860);
 class s {
  _writableMetricStorage;
  _descriptor;
  constructor(e, t) {
   this._writableMetricStorage = e, this._descriptor = t
  }
  _record(e, t = {}, r = i.context.active()) {
   "number" != typeof e ? i.diag.warn(`non-number value provided to metric ${this._descriptor.name}: ${e}`) : (this._descriptor.valueType !== i.ValueType.INT || Number.isInteger(e) || (i.diag.warn(`INT value type cannot accept a floating-point value for ${this._descriptor.name}, ignoring the fractional digits.`), Number.isInteger(e = Math.trunc(e)))) && this._writableMetricStorage.record(e, t, r, (0, n.millisToHrTime)(Date.now()))
  }
 }
 r.SyncInstrument = s, r.UpDownCounterInstrument = class extends s {
  add(e, t, r) {
   this._record(e, t, r)
  }
 }, r.CounterInstrument = class extends s {
  add(e, t, r) {
   e < 0 ? i.diag.warn(`negative value provided to counter ${this._descriptor.name}: ${e}`) : this._record(e, t, r)
  }
 }, r.GaugeInstrument = class extends s {
  record(e, t, r) {
   this._record(e, t, r)
  }
 }, r.HistogramInstrument = class extends s {
  record(e, t, r) {
   e < 0 ? i.diag.warn(`negative value provided to histogram ${this._descriptor.name}: ${e}`) : this._record(e, t, r)
  }
 };
 class a {
  _metricStorages;
  _descriptor;
  _observableRegistry;
  constructor(e, t, r) {
   this._descriptor = e, this._metricStorages = t, this._observableRegistry = r
  }
  addCallback(e) {
   this._observableRegistry.addCallback(e, this)
  }
  removeCallback(e) {
   this._observableRegistry.removeCallback(e, this)
  }
 }
 r.ObservableInstrument = a, r.ObservableCounterInstrument = class extends a {}, r.ObservableGaugeInstrument = class extends a {}, r.ObservableUpDownCounterInstrument = class extends a {}, r.isObservableInstrument = function(e) {
  return e instanceof a
 }
}, 429905, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.Meter = void 0;
 let i = e.r(739055),
  n = e.r(659579),
  s = e.r(226744);
 r.Meter = class {
  _meterSharedState;
  constructor(e) {
   this._meterSharedState = e
  }
  createGauge(e, t) {
   let r = (0, i.createInstrumentDescriptor)(e, s.InstrumentType.GAUGE, t),
    a = this._meterSharedState.registerMetricStorage(r);
   return new n.GaugeInstrument(a, r)
  }
  createHistogram(e, t) {
   let r = (0, i.createInstrumentDescriptor)(e, s.InstrumentType.HISTOGRAM, t),
    a = this._meterSharedState.registerMetricStorage(r);
   return new n.HistogramInstrument(a, r)
  }
  createCounter(e, t) {
   let r = (0, i.createInstrumentDescriptor)(e, s.InstrumentType.COUNTER, t),
    a = this._meterSharedState.registerMetricStorage(r);
   return new n.CounterInstrument(a, r)
  }
  createUpDownCounter(e, t) {
   let r = (0, i.createInstrumentDescriptor)(e, s.InstrumentType.UP_DOWN_COUNTER, t),
    a = this._meterSharedState.registerMetricStorage(r);
   return new n.UpDownCounterInstrument(a, r)
  }
  createObservableGauge(e, t) {
   let r = (0, i.createInstrumentDescriptor)(e, s.InstrumentType.OBSERVABLE_GAUGE, t),
    a = this._meterSharedState.registerAsyncMetricStorage(r);
   return new n.ObservableGaugeInstrument(r, a, this._meterSharedState.observableRegistry)
  }
  createObservableCounter(e, t) {
   let r = (0, i.createInstrumentDescriptor)(e, s.InstrumentType.OBSERVABLE_COUNTER, t),
    a = this._meterSharedState.registerAsyncMetricStorage(r);
   return new n.ObservableCounterInstrument(r, a, this._meterSharedState.observableRegistry)
  }
  createObservableUpDownCounter(e, t) {
   let r = (0, i.createInstrumentDescriptor)(e, s.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER, t),
    a = this._meterSharedState.registerAsyncMetricStorage(r);
   return new n.ObservableUpDownCounterInstrument(r, a, this._meterSharedState.observableRegistry)
  }
  addBatchObservableCallback(e, t) {
   this._meterSharedState.observableRegistry.addBatchCallback(e, t)
  }
  removeBatchObservableCallback(e, t) {
   this._meterSharedState.observableRegistry.removeBatchCallback(e, t)
  }
 }
}, 757243, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.BatchObservableResultImpl = r.ObservableResultImpl = void 0;
 let i = e.r(126258),
  n = e.r(533438),
  s = e.r(659579);
 r.ObservableResultImpl = class {
  _buffer = new n.AttributeHashMap;
  _instrumentName;
  _valueType;
  constructor(e, t) {
   this._instrumentName = e, this._valueType = t
  }
  observe(e, t = {}) {
   "number" != typeof e ? i.diag.warn(`non-number value provided to metric ${this._instrumentName}: ${e}`) : (this._valueType !== i.ValueType.INT || Number.isInteger(e) || (i.diag.warn(`INT value type cannot accept a floating-point value for ${this._instrumentName}, ignoring the fractional digits.`), Number.isInteger(e = Math.trunc(e)))) && this._buffer.set(t, e)
  }
 }, r.BatchObservableResultImpl = class {
  _buffer = new Map;
  observe(e, t, r = {}) {
   if (!(0, s.isObservableInstrument)(e)) return;
   let a = this._buffer.get(e);
   (null == a && (a = new n.AttributeHashMap, this._buffer.set(e, a)), "number" != typeof t) ? i.diag.warn(`non-number value provided to metric ${e._descriptor.name}: ${t}`): (e._descriptor.valueType !== i.ValueType.INT || Number.isInteger(t) || (i.diag.warn(`INT value type cannot accept a floating-point value for ${e._descriptor.name}, ignoring the fractional digits.`), Number.isInteger(t = Math.trunc(t)))) && a.set(r, t)
  }
 }
}, 624653, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.DropAggregator = void 0;
 let i = e.r(657623);
 r.DropAggregator = class {
  kind = i.AggregatorKind.DROP;
  createAccumulation() {}
  merge(e, t) {}
  diff(e, t) {}
  toMetricData(e, t, r, i) {}
 }
}, 526631, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.ExponentialHistogramAggregator = r.ExponentialHistogramAccumulation = void 0;
 let i = e.r(657623),
  n = e.r(226744),
  s = e.r(126258),
  a = e.r(863450),
  o = e.r(231756),
  c = e.r(653853);
 class l {
  static combine(e, t) {
   return new l(Math.min(e.low, t.low), Math.max(e.high, t.high))
  }
  low;
  high;
  constructor(e, t) {
   this.low = e, this.high = t
  }
 }
 class u {
  startTime;
  _maxSize;
  _recordMinMax;
  _sum;
  _count;
  _zeroCount;
  _min;
  _max;
  _positive;
  _negative;
  _mapping;
  constructor(e, t = 160, r = !0, i = 0, n = 0, c = 0, l = 1 / 0, u = -1 / 0, h = new a.Buckets, d = new a.Buckets, g = (0, o.getMapping)(20)) {
   this.startTime = e, this._maxSize = t, this._recordMinMax = r, this._sum = i, this._count = n, this._zeroCount = c, this._min = l, this._max = u, this._positive = h, this._negative = d, this._mapping = g, this._maxSize < 2 && (s.diag.warn(`Exponential Histogram Max Size set to ${this._maxSize}, \
                changing to the minimum size of: 2`), this._maxSize = 2)
  }
  record(e) {
   this.updateByIncrement(e, 1)
  }
  setStartTime(e) {
   this.startTime = e
  }
  toPointValue() {
   return {
    hasMinMax: this._recordMinMax,
    min: this.min,
    max: this.max,
    sum: this.sum,
    positive: {
     offset: this.positive.offset,
     bucketCounts: this.positive.counts()
    },
    negative: {
     offset: this.negative.offset,
     bucketCounts: this.negative.counts()
    },
    count: this.count,
    scale: this.scale,
    zeroCount: this.zeroCount
   }
  }
  get sum() {
   return this._sum
  }
  get min() {
   return this._min
  }
  get max() {
   return this._max
  }
  get count() {
   return this._count
  }
  get zeroCount() {
   return this._zeroCount
  }
  get scale() {
   return this._count === this._zeroCount ? 0 : this._mapping.scale
  }
  get positive() {
   return this._positive
  }
  get negative() {
   return this._negative
  }
  updateByIncrement(e, t) {
   if (!Number.isNaN(e)) {
    if (e > this._max && (this._max = e), e < this._min && (this._min = e), this._count += t, 0 === e) {
     this._zeroCount += t;
     return
    }
    this._sum += e * t, e > 0 ? this._updateBuckets(this._positive, e, t) : this._updateBuckets(this._negative, -e, t)
   }
  }
  merge(e) {
   0 === this._count ? (this._min = e.min, this._max = e.max) : 0 !== e.count && (e.min < this.min && (this._min = e.min), e.max > this.max && (this._max = e.max)), this.startTime = e.startTime, this._sum += e.sum, this._count += e.count, this._zeroCount += e.zeroCount;
   let t = this._minScale(e);
   this._downscale(this.scale - t), this._mergeBuckets(this.positive, e, e.positive, t), this._mergeBuckets(this.negative, e, e.negative, t)
  }
  diff(e) {
   this._min = 1 / 0, this._max = -1 / 0, this._sum -= e.sum, this._count -= e.count, this._zeroCount -= e.zeroCount;
   let t = this._minScale(e);
   this._downscale(this.scale - t), this._diffBuckets(this.positive, e, e.positive, t), this._diffBuckets(this.negative, e, e.negative, t)
  }
  clone() {
   return new u(this.startTime, this._maxSize, this._recordMinMax, this._sum, this._count, this._zeroCount, this._min, this._max, this.positive.clone(), this.negative.clone(), this._mapping)
  }
  _updateBuckets(e, t, r) {
   let i = this._mapping.mapToIndex(t),
    n = !1,
    s = 0,
    a = 0;
   if (0 === e.length ? (e.indexStart = i, e.indexEnd = e.indexStart, e.indexBase = e.indexStart) : i < e.indexStart && e.indexEnd - i >= this._maxSize ? (n = !0, a = i, s = e.indexEnd) : i > e.indexEnd && i - e.indexStart >= this._maxSize && (n = !0, a = e.indexStart, s = i), n) {
    let e = this._changeScale(s, a);
    this._downscale(e), i = this._mapping.mapToIndex(t)
   }
   this._incrementIndexBy(e, i, r)
  }
  _incrementIndexBy(e, t, r) {
   if (0 === r) return;
   if (0 === e.length && (e.indexStart = e.indexEnd = e.indexBase = t), t < e.indexStart) {
    let r = e.indexEnd - t;
    r >= e.backing.length && this._grow(e, r + 1), e.indexStart = t
   } else if (t > e.indexEnd) {
    let r = t - e.indexStart;
    r >= e.backing.length && this._grow(e, r + 1), e.indexEnd = t
   }
   let i = t - e.indexBase;
   i < 0 && (i += e.backing.length), e.incrementBucket(i, r)
  }
  _grow(e, t) {
   let r = e.backing.length,
    i = e.indexBase - e.indexStart,
    n = (0, c.nextGreaterSquare)(t);
   n > this._maxSize && (n = this._maxSize);
   let s = n - i;
   e.backing.growTo(n, r - i, s)
  }
  _changeScale(e, t) {
   let r = 0;
   for (; e - t >= this._maxSize;) e >>= 1, t >>= 1, r++;
   return r
  }
  _downscale(e) {
   if (0 === e) return;
   if (e < 0) throw Error(`impossible change of scale: ${this.scale}`);
   let t = this._mapping.scale - e;
   this._positive.downscale(e), this._negative.downscale(e), this._mapping = (0, o.getMapping)(t)
  }
  _minScale(e) {
   let t = Math.min(this.scale, e.scale),
    r = l.combine(this._highLowAtScale(this.positive, this.scale, t), this._highLowAtScale(e.positive, e.scale, t)),
    i = l.combine(this._highLowAtScale(this.negative, this.scale, t), this._highLowAtScale(e.negative, e.scale, t));
   return Math.min(t - this._changeScale(r.high, r.low), t - this._changeScale(i.high, i.low))
  }
  _highLowAtScale(e, t, r) {
   if (0 === e.length) return new l(0, -1);
   let i = t - r;
   return new l(e.indexStart >> i, e.indexEnd >> i)
  }
  _mergeBuckets(e, t, r, i) {
   let n = r.offset,
    s = t.scale - i;
   for (let t = 0; t < r.length; t++) this._incrementIndexBy(e, n + t >> s, r.at(t))
  }
  _diffBuckets(e, t, r, i) {
   let n = r.offset,
    s = t.scale - i;
   for (let t = 0; t < r.length; t++) {
    let i = (n + t >> s) - e.indexBase;
    i < 0 && (i += e.backing.length), e.decrementBucket(i, r.at(t))
   }
   e.trim()
  }
 }
 r.ExponentialHistogramAccumulation = u, r.ExponentialHistogramAggregator = class {
  kind = i.AggregatorKind.EXPONENTIAL_HISTOGRAM;
  _maxSize;
  _recordMinMax;
  constructor(e, t) {
   this._maxSize = e, this._recordMinMax = t
  }
  createAccumulation(e) {
   return new u(e, this._maxSize, this._recordMinMax)
  }
  merge(e, t) {
   let r = t.clone();
   return r.merge(e), r
  }
  diff(e, t) {
   let r = t.clone();
   return r.diff(e), r
  }
  toMetricData(e, t, r, i) {
   return {
    descriptor: e,
    aggregationTemporality: t,
    dataPointType: n.DataPointType.EXPONENTIAL_HISTOGRAM,
    dataPoints: r.map(([t, r]) => {
     let s = r.toPointValue(),
      a = e.type === n.InstrumentType.GAUGE || e.type === n.InstrumentType.UP_DOWN_COUNTER || e.type === n.InstrumentType.OBSERVABLE_GAUGE || e.type === n.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER;
     return {
      attributes: t,
      startTime: r.startTime,
      endTime: i,
      value: {
       min: s.hasMinMax ? s.min : void 0,
       max: s.hasMinMax ? s.max : void 0,
       sum: a ? void 0 : s.sum,
       positive: {
        offset: s.positive.offset,
        bucketCounts: s.positive.bucketCounts
       },
       negative: {
        offset: s.negative.offset,
        bucketCounts: s.negative.bucketCounts
       },
       count: s.count,
       scale: s.scale,
       zeroCount: s.zeroCount
      }
     }
    })
   }
  }
 }
}, 754210, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.HistogramAggregator = r.HistogramAccumulation = void 0;
 let i = e.r(657623),
  n = e.r(226744),
  s = e.r(5143);
 class a {
  startTime;
  _boundaries;
  _recordMinMax;
  _current;
  constructor(e, t, r = !0, i = function(e) {
   let t = e.map(() => 0);
   return t.push(0), {
    buckets: {
     boundaries: e,
     counts: t
    },
    sum: 0,
    count: 0,
    hasMinMax: !1,
    min: 1 / 0,
    max: -1 / 0
   }
  }(t)) {
   this.startTime = e, this._boundaries = t, this._recordMinMax = r, this._current = i
  }
  record(e) {
   if (Number.isNaN(e)) return;
   this._current.count += 1, this._current.sum += e, this._recordMinMax && (this._current.min = Math.min(e, this._current.min), this._current.max = Math.max(e, this._current.max), this._current.hasMinMax = !0);
   let t = (0, s.binarySearchUB)(this._boundaries, e);
   this._current.buckets.counts[t] += 1
  }
  setStartTime(e) {
   this.startTime = e
  }
  toPointValue() {
   return this._current
  }
 }
 r.HistogramAccumulation = a, r.HistogramAggregator = class {
  kind = i.AggregatorKind.HISTOGRAM;
  _boundaries;
  _recordMinMax;
  constructor(e, t) {
   this._boundaries = e, this._recordMinMax = t
  }
  createAccumulation(e) {
   return new a(e, this._boundaries, this._recordMinMax)
  }
  merge(e, t) {
   let r = e.toPointValue(),
    i = t.toPointValue(),
    n = r.buckets.counts,
    s = i.buckets.counts,
    o = Array(n.length);
   for (let e = 0; e < n.length; e++) o[e] = n[e] + s[e];
   let c = 1 / 0,
    l = -1 / 0;
   return this._recordMinMax && (r.hasMinMax && i.hasMinMax ? (c = Math.min(r.min, i.min), l = Math.max(r.max, i.max)) : r.hasMinMax ? (c = r.min, l = r.max) : i.hasMinMax && (c = i.min, l = i.max)), new a(e.startTime, r.buckets.boundaries, this._recordMinMax, {
    buckets: {
     boundaries: r.buckets.boundaries,
     counts: o
    },
    count: r.count + i.count,
    sum: r.sum + i.sum,
    hasMinMax: this._recordMinMax && (r.hasMinMax || i.hasMinMax),
    min: c,
    max: l
   })
  }
  diff(e, t) {
   let r = e.toPointValue(),
    i = t.toPointValue(),
    n = r.buckets.counts,
    s = i.buckets.counts,
    o = Array(n.length);
   for (let e = 0; e < n.length; e++) o[e] = s[e] - n[e];
   return new a(t.startTime, r.buckets.boundaries, this._recordMinMax, {
    buckets: {
     boundaries: r.buckets.boundaries,
     counts: o
    },
    count: i.count - r.count,
    sum: i.sum - r.sum,
    hasMinMax: !1,
    min: 1 / 0,
    max: -1 / 0
   })
  }
  toMetricData(e, t, r, i) {
   return {
    descriptor: e,
    aggregationTemporality: t,
    dataPointType: n.DataPointType.HISTOGRAM,
    dataPoints: r.map(([t, r]) => {
     let s = r.toPointValue(),
      a = e.type === n.InstrumentType.GAUGE || e.type === n.InstrumentType.UP_DOWN_COUNTER || e.type === n.InstrumentType.OBSERVABLE_GAUGE || e.type === n.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER;
     return {
      attributes: t,
      startTime: r.startTime,
      endTime: i,
      value: {
       min: s.hasMinMax ? s.min : void 0,
       max: s.hasMinMax ? s.max : void 0,
       sum: a ? void 0 : s.sum,
       buckets: s.buckets,
       count: s.count
      }
     }
    })
   }
  }
 }
}, 639765, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.LastValueAggregator = r.LastValueAccumulation = void 0;
 let i = e.r(657623),
  n = e.r(316860),
  s = e.r(226744);
 class a {
  startTime;
  _current;
  sampleTime;
  constructor(e, t = 0, r = [0, 0]) {
   this.startTime = e, this._current = t, this.sampleTime = r
  }
  record(e) {
   this._current = e, this.sampleTime = (0, n.millisToHrTime)(Date.now())
  }
  setStartTime(e) {
   this.startTime = e
  }
  toPointValue() {
   return this._current
  }
 }
 r.LastValueAccumulation = a, r.LastValueAggregator = class {
  kind = i.AggregatorKind.LAST_VALUE;
  createAccumulation(e) {
   return new a(e)
  }
  merge(e, t) {
   let r = (0, n.hrTimeToMicroseconds)(t.sampleTime) >= (0, n.hrTimeToMicroseconds)(e.sampleTime) ? t : e;
   return new a(e.startTime, r.toPointValue(), r.sampleTime)
  }
  diff(e, t) {
   let r = (0, n.hrTimeToMicroseconds)(t.sampleTime) >= (0, n.hrTimeToMicroseconds)(e.sampleTime) ? t : e;
   return new a(t.startTime, r.toPointValue(), r.sampleTime)
  }
  toMetricData(e, t, r, i) {
   return {
    descriptor: e,
    aggregationTemporality: t,
    dataPointType: s.DataPointType.GAUGE,
    dataPoints: r.map(([e, t]) => ({
     attributes: e,
     startTime: t.startTime,
     endTime: i,
     value: t.toPointValue()
    }))
   }
  }
 }
}, 415592, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.SumAggregator = r.SumAccumulation = void 0;
 let i = e.r(657623),
  n = e.r(226744);
 class s {
  startTime;
  monotonic;
  _current;
  reset;
  constructor(e, t, r = 0, i = !1) {
   this.startTime = e, this.monotonic = t, this._current = r, this.reset = i
  }
  record(e) {
   this.monotonic && e < 0 || (this._current += e)
  }
  setStartTime(e) {
   this.startTime = e
  }
  toPointValue() {
   return this._current
  }
 }
 r.SumAccumulation = s, r.SumAggregator = class {
  kind = i.AggregatorKind.SUM;
  monotonic;
  constructor(e) {
   this.monotonic = e
  }
  createAccumulation(e) {
   return new s(e, this.monotonic)
  }
  merge(e, t) {
   let r = e.toPointValue(),
    i = t.toPointValue();
   return t.reset ? new s(t.startTime, this.monotonic, i, t.reset) : new s(e.startTime, this.monotonic, r + i)
  }
  diff(e, t) {
   let r = e.toPointValue(),
    i = t.toPointValue();
   return this.monotonic && r > i ? new s(t.startTime, this.monotonic, i, !0) : new s(t.startTime, this.monotonic, i - r)
  }
  toMetricData(e, t, r, i) {
   return {
    descriptor: e,
    aggregationTemporality: t,
    dataPointType: n.DataPointType.SUM,
    dataPoints: r.map(([e, t]) => ({
     attributes: e,
     startTime: t.startTime,
     endTime: i,
     value: t.toPointValue()
    })),
    isMonotonic: this.monotonic
   }
  }
 }
}, 863450, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.Buckets = void 0, r.Buckets = class e {
  backing;
  indexBase;
  indexStart;
  indexEnd;
  constructor(e = new i, t = 0, r = 0, n = 0) {
   this.backing = e, this.indexBase = t, this.indexStart = r, this.indexEnd = n
  }
  get offset() {
   return this.indexStart
  }
  get length() {
   return 0 === this.backing.length || this.indexEnd === this.indexStart && 0 === this.at(0) ? 0 : this.indexEnd - this.indexStart + 1
  }
  counts() {
   return Array.from({
    length: this.length
   }, (e, t) => this.at(t))
  }
  at(e) {
   let t = this.indexBase - this.indexStart;
   return e < t && (e += this.backing.length), e -= t, this.backing.countAt(e)
  }
  incrementBucket(e, t) {
   this.backing.increment(e, t)
  }
  decrementBucket(e, t) {
   this.backing.decrement(e, t)
  }
  trim() {
   for (let e = 0; e < this.length; e++)
    if (0 !== this.at(e)) {
     this.indexStart += e;
     break
    } else if (e === this.length - 1) {
    this.indexStart = this.indexEnd = this.indexBase = 0;
    return
   }
   for (let e = this.length - 1; e >= 0; e--)
    if (0 !== this.at(e)) {
     this.indexEnd -= this.length - e - 1;
     break
    } this._rotate()
  }
  downscale(e) {
   this._rotate();
   let t = 1 + this.indexEnd - this.indexStart,
    r = 1 << e,
    i = 0,
    n = 0;
   for (let e = this.indexStart; e <= this.indexEnd;) {
    let s = e % r;
    s < 0 && (s += r);
    for (let a = s; a < r && i < t; a++) this._relocateBucket(n, i), i++, e++;
    n++
   }
   this.indexStart >>= e, this.indexEnd >>= e, this.indexBase = this.indexStart
  }
  clone() {
   return new e(this.backing.clone(), this.indexBase, this.indexStart, this.indexEnd)
  }
  _rotate() {
   let e = this.indexBase - this.indexStart;
   0 !== e && (e > 0 ? (this.backing.reverse(0, this.backing.length), this.backing.reverse(0, e), this.backing.reverse(e, this.backing.length)) : (this.backing.reverse(0, this.backing.length), this.backing.reverse(0, this.backing.length + e)), this.indexBase = this.indexStart)
  }
  _relocateBucket(e, t) {
   e !== t && this.incrementBucket(e, this.backing.emptyBucket(t))
  }
 };
 class i {
  _counts;
  constructor(e = [0]) {
   this._counts = e
  }
  get length() {
   return this._counts.length
  }
  countAt(e) {
   return this._counts[e]
  }
  growTo(e, t, r) {
   let i = Array(e).fill(0);
   i.splice(r, this._counts.length - t, ...this._counts.slice(t)), i.splice(0, t, ...this._counts.slice(0, t)), this._counts = i
  }
  reverse(e, t) {
   let r = Math.floor((e + t) / 2) - e;
   for (let i = 0; i < r; i++) {
    let r = this._counts[e + i];
    this._counts[e + i] = this._counts[t - i - 1], this._counts[t - i - 1] = r
   }
  }
  emptyBucket(e) {
   let t = this._counts[e];
   return this._counts[e] = 0, t
  }
  increment(e, t) {
   this._counts[e] += t
  }
  decrement(e, t) {
   this._counts[e] >= t ? this._counts[e] -= t : this._counts[e] = 0
  }
  clone() {
   return new i([...this._counts])
  }
 }
}, 616878, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.ExponentMapping = void 0;
 let i = e.r(586517),
  n = e.r(653853),
  s = e.r(354167);
 r.ExponentMapping = class {
  _shift;
  constructor(e) {
   this._shift = -e
  }
  mapToIndex(e) {
   return e < i.MIN_VALUE ? this._minNormalLowerBoundaryIndex() : i.getNormalBase2(e) + this._rightShift(i.getSignificand(e) - 1, i.SIGNIFICAND_WIDTH) >> this._shift
  }
  lowerBoundary(e) {
   let t = this._minNormalLowerBoundaryIndex();
   if (e < t) throw new s.MappingError(`underflow: ${e} is < minimum lower boundary: ${t}`);
   let r = this._maxNormalLowerBoundaryIndex();
   if (e > r) throw new s.MappingError(`overflow: ${e} is > maximum lower boundary: ${r}`);
   return n.ldexp(1, e << this._shift)
  }
  get scale() {
   return 0 === this._shift ? 0 : -this._shift
  }
  _minNormalLowerBoundaryIndex() {
   let e = i.MIN_NORMAL_EXPONENT >> this._shift;
   return this._shift < 2 && e--, e
  }
  _maxNormalLowerBoundaryIndex() {
   return i.MAX_NORMAL_EXPONENT >> this._shift
  }
  _rightShift(e, t) {
   return Math.floor(e * Math.pow(2, -t))
  }
 }
}, 129474, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.LogarithmMapping = void 0;
 let i = e.r(586517),
  n = e.r(653853),
  s = e.r(354167);
 r.LogarithmMapping = class {
  _scale;
  _scaleFactor;
  _inverseFactor;
  constructor(e) {
   this._scale = e, this._scaleFactor = n.ldexp(Math.LOG2E, e), this._inverseFactor = n.ldexp(Math.LN2, -e)
  }
  mapToIndex(e) {
   if (e <= i.MIN_VALUE) return this._minNormalLowerBoundaryIndex() - 1;
   if (0 === i.getSignificand(e)) return (i.getNormalBase2(e) << this._scale) - 1;
   let t = Math.floor(Math.log(e) * this._scaleFactor),
    r = this._maxNormalLowerBoundaryIndex();
   return t >= r ? r : t
  }
  lowerBoundary(e) {
   let t = this._maxNormalLowerBoundaryIndex();
   if (e >= t) {
    if (e === t) return 2 * Math.exp((e - (1 << this._scale)) / this._scaleFactor);
    throw new s.MappingError(`overflow: ${e} is > maximum lower boundary: ${t}`)
   }
   let r = this._minNormalLowerBoundaryIndex();
   if (e <= r) {
    if (e === r) return i.MIN_VALUE;
    if (e === r - 1) return Math.exp((e + (1 << this._scale)) / this._scaleFactor) / 2;
    throw new s.MappingError(`overflow: ${e} is < minimum lower boundary: ${r}`)
   }
   return Math.exp(e * this._inverseFactor)
  }
  get scale() {
   return this._scale
  }
  _minNormalLowerBoundaryIndex() {
   return i.MIN_NORMAL_EXPONENT << this._scale
  }
  _maxNormalLowerBoundaryIndex() {
   return (i.MAX_NORMAL_EXPONENT + 1 << this._scale) - 1
  }
 }
}, 231756, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.getMapping = void 0;
 let i = e.r(616878),
  n = e.r(129474),
  s = e.r(354167),
  a = Array.from({
   length: 31
  }, (e, t) => t > 10 ? new n.LogarithmMapping(t - 10) : new i.ExponentMapping(t - 10));
 r.getMapping = function(e) {
  if (e > 20 || e < -10) throw new s.MappingError(`expected scale >= -10 && <= 20, got: ${e}`);
  return a[e + 10]
 }
}, 586517, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.getSignificand = r.getNormalBase2 = r.MIN_VALUE = r.MAX_NORMAL_EXPONENT = r.MIN_NORMAL_EXPONENT = r.SIGNIFICAND_WIDTH = void 0, r.SIGNIFICAND_WIDTH = 52, r.MIN_NORMAL_EXPONENT = -1022, r.MAX_NORMAL_EXPONENT = 1023, r.MIN_VALUE = 22250738585072014e-324, r.getNormalBase2 = function(e) {
  let t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), ((0x7ff00000 & t.getUint32(0)) >> 20) - 1023
 }, r.getSignificand = function(e) {
  let t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), (1048575 & t.getUint32(0)) * 0x100000000 + t.getUint32(4)
 }
}, 354167, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.MappingError = void 0, r.MappingError = class extends Error {}
}, 653853, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.nextGreaterSquare = r.ldexp = void 0, r.ldexp = function(e, t) {
  return 0 === e || 1 / 0 === e || -1 / 0 === e || Number.isNaN(e) ? e : e * Math.pow(2, t)
 }, r.nextGreaterSquare = function(e) {
  return e--, e |= e >> 1, e |= e >> 2, e |= e >> 4, e |= e >> 8, e |= e >> 16, ++e
 }
}, 891583, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.SumAggregator = r.SumAccumulation = r.LastValueAggregator = r.LastValueAccumulation = r.ExponentialHistogramAggregator = r.ExponentialHistogramAccumulation = r.HistogramAggregator = r.HistogramAccumulation = r.DropAggregator = void 0;
 var i = e.r(624653);
 Object.defineProperty(r, "DropAggregator", {
  enumerable: !0,
  get: function() {
   return i.DropAggregator
  }
 });
 var n = e.r(754210);
 Object.defineProperty(r, "HistogramAccumulation", {
  enumerable: !0,
  get: function() {
   return n.HistogramAccumulation
  }
 }), Object.defineProperty(r, "HistogramAggregator", {
  enumerable: !0,
  get: function() {
   return n.HistogramAggregator
  }
 });
 var s = e.r(526631);
 Object.defineProperty(r, "ExponentialHistogramAccumulation", {
  enumerable: !0,
  get: function() {
   return s.ExponentialHistogramAccumulation
  }
 }), Object.defineProperty(r, "ExponentialHistogramAggregator", {
  enumerable: !0,
  get: function() {
   return s.ExponentialHistogramAggregator
  }
 });
 var a = e.r(639765);
 Object.defineProperty(r, "LastValueAccumulation", {
  enumerable: !0,
  get: function() {
   return a.LastValueAccumulation
  }
 }), Object.defineProperty(r, "LastValueAggregator", {
  enumerable: !0,
  get: function() {
   return a.LastValueAggregator
  }
 });
 var o = e.r(415592);
 Object.defineProperty(r, "SumAccumulation", {
  enumerable: !0,
  get: function() {
   return o.SumAccumulation
  }
 }), Object.defineProperty(r, "SumAggregator", {
  enumerable: !0,
  get: function() {
   return o.SumAggregator
  }
 })
}, 657623, (e, t, r) => {
 "use strict";
 var i;
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.AggregatorKind = void 0, (i = r.AggregatorKind || (r.AggregatorKind = {}))[i.DROP = 0] = "DROP", i[i.SUM = 1] = "SUM", i[i.LAST_VALUE = 2] = "LAST_VALUE", i[i.HISTOGRAM = 3] = "HISTOGRAM", i[i.EXPONENTIAL_HISTOGRAM = 4] = "EXPONENTIAL_HISTOGRAM"
}, 20794, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.DEFAULT_AGGREGATION_TEMPORALITY_SELECTOR = r.DEFAULT_AGGREGATION_SELECTOR = void 0;
 let i = e.r(277170),
  n = e.r(939937);
 r.DEFAULT_AGGREGATION_SELECTOR = e => ({
  type: n.AggregationType.DEFAULT
 }), r.DEFAULT_AGGREGATION_TEMPORALITY_SELECTOR = e => i.AggregationTemporality.CUMULATIVE
}, 277170, (e, t, r) => {
 "use strict";
 var i;
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.AggregationTemporality = void 0, (i = r.AggregationTemporality || (r.AggregationTemporality = {}))[i.DELTA = 0] = "DELTA", i[i.CUMULATIVE = 1] = "CUMULATIVE"
}, 226744, (e, t, r) => {
 "use strict";
 var i, n;
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.DataPointType = r.InstrumentType = void 0, (i = r.InstrumentType || (r.InstrumentType = {})).COUNTER = "COUNTER", i.GAUGE = "GAUGE", i.HISTOGRAM = "HISTOGRAM", i.UP_DOWN_COUNTER = "UP_DOWN_COUNTER", i.OBSERVABLE_COUNTER = "OBSERVABLE_COUNTER", i.OBSERVABLE_GAUGE = "OBSERVABLE_GAUGE", i.OBSERVABLE_UP_DOWN_COUNTER = "OBSERVABLE_UP_DOWN_COUNTER", (n = r.DataPointType || (r.DataPointType = {}))[n.HISTOGRAM = 0] = "HISTOGRAM", n[n.EXPONENTIAL_HISTOGRAM = 1] = "EXPONENTIAL_HISTOGRAM", n[n.GAUGE = 2] = "GAUGE", n[n.SUM = 3] = "SUM"
}, 306094, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.MetricReader = void 0;
 let i = e.r(126258),
  n = e.r(5143),
  s = e.r(20794);
 r.MetricReader = class {
  _shutdown = !1;
  _metricProducers;
  _sdkMetricProducer;
  _aggregationTemporalitySelector;
  _aggregationSelector;
  _cardinalitySelector;
  constructor(e) {
   this._aggregationSelector = e?.aggregationSelector ?? s.DEFAULT_AGGREGATION_SELECTOR, this._aggregationTemporalitySelector = e?.aggregationTemporalitySelector ?? s.DEFAULT_AGGREGATION_TEMPORALITY_SELECTOR, this._metricProducers = e?.metricProducers ?? [], this._cardinalitySelector = e?.cardinalitySelector
  }
  setMetricProducer(e) {
   if (this._sdkMetricProducer) throw Error("MetricReader can not be bound to a MeterProvider again.");
   this._sdkMetricProducer = e, this.onInitialized()
  }
  selectAggregation(e) {
   return this._aggregationSelector(e)
  }
  selectAggregationTemporality(e) {
   return this._aggregationTemporalitySelector(e)
  }
  selectCardinalityLimit(e) {
   return this._cardinalitySelector ? this._cardinalitySelector(e) : 2e3
  }
  onInitialized() {}
  async collect(e) {
   if (void 0 === this._sdkMetricProducer) throw Error("MetricReader is not bound to a MetricProducer");
   if (this._shutdown) throw Error("MetricReader is shutdown");
   let [t, ...r] = await Promise.all([this._sdkMetricProducer.collect({
    timeoutMillis: e?.timeoutMillis
   }), ...this._metricProducers.map(t => t.collect({
    timeoutMillis: e?.timeoutMillis
   }))]), i = t.errors.concat(r.flatMap(e => e.errors));
   return {
    resourceMetrics: {
     resource: t.resourceMetrics.resource,
     scopeMetrics: t.resourceMetrics.scopeMetrics.concat(r.flatMap(e => e.resourceMetrics.scopeMetrics))
    },
    errors: i
   }
  }
  async shutdown(e) {
   this._shutdown ? i.diag.error("Cannot call shutdown twice.") : (e?.timeoutMillis == null ? await this.onShutdown() : await (0, n.callWithTimeout)(this.onShutdown(), e.timeoutMillis), this._shutdown = !0)
  }
  async forceFlush(e) {
   this._shutdown ? i.diag.warn("Cannot forceFlush on already shutdown MetricReader.") : e?.timeoutMillis == null ? await this.onForceFlush() : await (0, n.callWithTimeout)(this.onForceFlush(), e.timeoutMillis)
  }
 }
}, 672564, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.PeriodicExportingMetricReader = void 0;
 let i = e.r(126258),
  n = e.r(316860),
  s = e.r(306094),
  a = e.r(5143);
 class o extends s.MetricReader {
  _interval;
  _exporter;
  _exportInterval;
  _exportTimeout;
  constructor(e) {
   let {
    exporter: t,
    exportIntervalMillis: r = 6e4,
    metricProducers: n
   } = e, {
    exportTimeoutMillis: s = 3e4
   } = e;
   if (super({
     aggregationSelector: t.selectAggregation?.bind(t),
     aggregationTemporalitySelector: t.selectAggregationTemporality?.bind(t),
     metricProducers: n
    }), r <= 0) throw Error("exportIntervalMillis must be greater than 0");
   if (s <= 0) throw Error("exportTimeoutMillis must be greater than 0");
   if (r < s)
    if ("exportIntervalMillis" in e && "exportTimeoutMillis" in e) throw Error("exportIntervalMillis must be greater than or equal to exportTimeoutMillis");
    else i.diag.info(`Timeout of ${s} exceeds the interval of ${r}. Clamping timeout to interval duration.`), s = r;
   this._exportInterval = r, this._exportTimeout = s, this._exporter = t
  }
  async _runOnce() {
   try {
    await (0, a.callWithTimeout)(this._doRun(), this._exportTimeout)
   } catch (e) {
    if (e instanceof a.TimeoutError) return void i.diag.error("Export took longer than %s milliseconds and timed out.", this._exportTimeout);
    (0, n.globalErrorHandler)(e)
   }
  }
  async _doRun() {
   let {
    resourceMetrics: e,
    errors: t
   } = await this.collect({
    timeoutMillis: this._exportTimeout
   });
   if (t.length > 0 && i.diag.error("PeriodicExportingMetricReader: metrics collection errors", ...t), e.resource.asyncAttributesPending) try {
    await e.resource.waitForAsyncAttributes?.()
   } catch (e) {
    i.diag.debug("Error while resolving async portion of resource: ", e), (0, n.globalErrorHandler)(e)
   }
   if (0 === e.scopeMetrics.length) return;
   let r = await n.internal._export(this._exporter, e);
   if (r.code !== n.ExportResultCode.SUCCESS) throw Error(`PeriodicExportingMetricReader: metrics export failed (error ${r.error})`)
  }
  onInitialized() {
   this._interval = setInterval(() => {
    this._runOnce()
   }, this._exportInterval), "number" != typeof this._interval && this._interval.unref()
  }
  async onForceFlush() {
   await this._runOnce(), await this._exporter.forceFlush()
  }
  async onShutdown() {
   this._interval && clearInterval(this._interval), await this.onForceFlush(), await this._exporter.shutdown()
  }
 }
 r.PeriodicExportingMetricReader = o
}, 281396, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.AsyncMetricStorage = void 0;
 let i = e.r(660582),
  n = e.r(666625),
  s = e.r(630971),
  a = e.r(533438);
 class o extends i.MetricStorage {
  _aggregationCardinalityLimit;
  _deltaMetricStorage;
  _temporalMetricStorage;
  _attributesProcessor;
  constructor(e, t, r, i, a) {
   super(e), this._aggregationCardinalityLimit = a, this._deltaMetricStorage = new n.DeltaMetricProcessor(t, this._aggregationCardinalityLimit), this._temporalMetricStorage = new s.TemporalMetricProcessor(t, i), this._attributesProcessor = r
  }
  record(e, t) {
   let r = new a.AttributeHashMap;
   Array.from(e.entries()).forEach(([e, t]) => {
    r.set(this._attributesProcessor.process(e), t)
   }), this._deltaMetricStorage.batchCumulate(r, t)
  }
  collect(e, t) {
   let r = this._deltaMetricStorage.collect();
   return this._temporalMetricStorage.buildMetrics(e, this._instrumentDescriptor, r, t)
  }
 }
 r.AsyncMetricStorage = o
}, 666625, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.DeltaMetricProcessor = void 0;
 let i = e.r(5143),
  n = e.r(533438);
 r.DeltaMetricProcessor = class {
  _activeCollectionStorage = new n.AttributeHashMap;
  _cumulativeMemoStorage = new n.AttributeHashMap;
  _cardinalityLimit;
  _overflowAttributes = {
   "otel.metric.overflow": !0
  };
  _overflowHashCode;
  _aggregator;
  constructor(e, t) {
   this._aggregator = e, this._cardinalityLimit = (t ?? 2e3) - 1, this._overflowHashCode = (0, i.hashAttributes)(this._overflowAttributes)
  }
  record(e, t, r, i) {
   let n = this._activeCollectionStorage.get(t);
   if (!n) {
    if (this._activeCollectionStorage.size >= this._cardinalityLimit) {
     let t = this._activeCollectionStorage.getOrDefault(this._overflowAttributes, () => this._aggregator.createAccumulation(i));
     t?.record(e);
     return
    }
    n = this._aggregator.createAccumulation(i), this._activeCollectionStorage.set(t, n)
   }
   n?.record(e)
  }
  batchCumulate(e, t) {
   Array.from(e.entries()).forEach(([e, r, i]) => {
    let n = this._aggregator.createAccumulation(t);
    n?.record(r);
    let s = n;
    if (this._cumulativeMemoStorage.has(e, i)) {
     let t = this._cumulativeMemoStorage.get(e, i);
     s = this._aggregator.diff(t, n)
    } else if (this._cumulativeMemoStorage.size >= this._cardinalityLimit && (e = this._overflowAttributes, i = this._overflowHashCode, this._cumulativeMemoStorage.has(e, i))) {
     let t = this._cumulativeMemoStorage.get(e, i);
     s = this._aggregator.diff(t, n)
    }
    if (this._activeCollectionStorage.has(e, i)) {
     let t = this._activeCollectionStorage.get(e, i);
     s = this._aggregator.merge(t, s)
    }
    this._cumulativeMemoStorage.set(e, n, i), this._activeCollectionStorage.set(e, s, i)
   })
  }
  collect() {
   let e = this._activeCollectionStorage;
   return this._activeCollectionStorage = new n.AttributeHashMap, e
  }
 }
}, 533438, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.AttributeHashMap = r.HashMap = void 0;
 let i = e.r(5143);
 class n {
  _valueMap = new Map;
  _keyMap = new Map;
  _hash;
  constructor(e) {
   this._hash = e
  }
  get(e, t) {
   return t ??= this._hash(e), this._valueMap.get(t)
  }
  getOrDefault(e, t) {
   let r = this._hash(e);
   if (this._valueMap.has(r)) return this._valueMap.get(r);
   let i = t();
   return this._keyMap.has(r) || this._keyMap.set(r, e), this._valueMap.set(r, i), i
  }
  set(e, t, r) {
   r ??= this._hash(e), this._keyMap.has(r) || this._keyMap.set(r, e), this._valueMap.set(r, t)
  }
  has(e, t) {
   return t ??= this._hash(e), this._valueMap.has(t)
  }* keys() {
   let e = this._keyMap.entries(),
    t = e.next();
   for (; !0 !== t.done;) yield [t.value[1], t.value[0]], t = e.next()
  }* entries() {
   let e = this._valueMap.entries(),
    t = e.next();
   for (; !0 !== t.done;) yield [this._keyMap.get(t.value[0]), t.value[1], t.value[0]], t = e.next()
  }
  get size() {
   return this._valueMap.size
  }
 }
 r.HashMap = n, r.AttributeHashMap = class extends n {
  constructor() {
   super(i.hashAttributes)
  }
 }
}, 642448, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.MeterProviderSharedState = void 0;
 let i = e.r(5143),
  n = e.r(602338),
  s = e.r(409991),
  a = e.r(939937);
 r.MeterProviderSharedState = class {
  viewRegistry = new n.ViewRegistry;
  metricCollectors = [];
  meterSharedStates = new Map;
  resource;
  constructor(e) {
   this.resource = e
  }
  getMeterSharedState(e) {
   let t = (0, i.instrumentationScopeId)(e),
    r = this.meterSharedStates.get(t);
   return null == r && (r = new s.MeterSharedState(this, e), this.meterSharedStates.set(t, r)), r
  }
  selectAggregations(e) {
   let t = [];
   for (let r of this.metricCollectors) t.push([r, (0, a.toAggregation)(r.selectAggregation(e))]);
   return t
  }
 }
}, 409991, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.MeterSharedState = void 0;
 let i = e.r(739055),
  n = e.r(429905),
  s = e.r(281396),
  a = e.r(835822),
  o = e.r(406642),
  c = e.r(708030),
  l = e.r(259632),
  u = e.r(809776);
 r.MeterSharedState = class {
  metricStorageRegistry = new a.MetricStorageRegistry;
  observableRegistry = new c.ObservableRegistry;
  meter;
  _meterProviderSharedState;
  _instrumentationScope;
  constructor(e, t) {
   this.meter = new n.Meter(this), this._meterProviderSharedState = e, this._instrumentationScope = t
  }
  registerMetricStorage(e) {
   let t = this._registerMetricStorage(e, l.SyncMetricStorage);
   return 1 === t.length ? t[0] : new o.MultiMetricStorage(t)
  }
  registerAsyncMetricStorage(e) {
   return this._registerMetricStorage(e, s.AsyncMetricStorage)
  }
  async collect(e, t, r) {
   let i = await this.observableRegistry.observe(t, r?.timeoutMillis),
    n = this.metricStorageRegistry.getStorages(e);
   if (0 === n.length) return null;
   let s = [];
   return (n.forEach(r => {
    let i = r.collect(e, t);
    null != i && s.push(i)
   }), 0 === s.length) ? {
    errors: i
   } : {
    scopeMetrics: {
     scope: this._instrumentationScope,
     metrics: s
    },
    errors: i
   }
  }
  _registerMetricStorage(e, t) {
   let r = this._meterProviderSharedState.viewRegistry.findViews(e, this._instrumentationScope).map(r => {
    let n = (0, i.createInstrumentDescriptorWithView)(r, e),
     s = this.metricStorageRegistry.findOrUpdateCompatibleStorage(n);
    if (null != s) return s;
    let a = r.aggregation.createAggregator(n),
     o = new t(n, a, r.attributesProcessor, this._meterProviderSharedState.metricCollectors, r.aggregationCardinalityLimit);
    return this.metricStorageRegistry.register(o), o
   });
   if (0 === r.length) {
    let i = this._meterProviderSharedState.selectAggregations(e.type).map(([r, i]) => {
     let n = this.metricStorageRegistry.findOrUpdateCompatibleCollectorStorage(r, e);
     if (null != n) return n;
     let s = i.createAggregator(e),
      a = r.selectCardinalityLimit(e.type),
      o = new t(e, s, (0, u.createNoopAttributesProcessor)(), [r], a);
     return this.metricStorageRegistry.registerForCollector(r, o), o
    });
    r = r.concat(i)
   }
   return r
  }
 }
}, 832151, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.MetricCollector = void 0;
 let i = e.r(316860);
 r.MetricCollector = class {
  _sharedState;
  _metricReader;
  constructor(e, t) {
   this._sharedState = e, this._metricReader = t
  }
  async collect(e) {
   let t = (0, i.millisToHrTime)(Date.now()),
    r = [],
    n = [],
    s = Array.from(this._sharedState.meterSharedStates.values()).map(async i => {
     let s = await i.collect(this, t, e);
     s?.scopeMetrics != null && r.push(s.scopeMetrics), s?.errors != null && n.push(...s.errors)
    });
   return await Promise.all(s), {
    resourceMetrics: {
     resource: this._sharedState.resource,
     scopeMetrics: r
    },
    errors: n
   }
  }
  async forceFlush(e) {
   await this._metricReader.forceFlush(e)
  }
  async shutdown(e) {
   await this._metricReader.shutdown(e)
  }
  selectAggregationTemporality(e) {
   return this._metricReader.selectAggregationTemporality(e)
  }
  selectAggregation(e) {
   return this._metricReader.selectAggregation(e)
  }
  selectCardinalityLimit(e) {
   return this._metricReader.selectCardinalityLimit?.(e) ?? 2e3
  }
 }
}, 660582, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.MetricStorage = void 0;
 let i = e.r(739055);
 r.MetricStorage = class {
  _instrumentDescriptor;
  constructor(e) {
   this._instrumentDescriptor = e
  }
  getInstrumentDescriptor() {
   return this._instrumentDescriptor
  }
  updateDescription(e) {
   this._instrumentDescriptor = (0, i.createInstrumentDescriptor)(this._instrumentDescriptor.name, this._instrumentDescriptor.type, {
    description: e,
    valueType: this._instrumentDescriptor.valueType,
    unit: this._instrumentDescriptor.unit,
    advice: this._instrumentDescriptor.advice
   })
  }
 }
}, 835822, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.MetricStorageRegistry = void 0;
 let i = e.r(739055),
  n = e.r(126258),
  s = e.r(343815);
 r.MetricStorageRegistry = class e {
  _sharedRegistry = new Map;
  _perCollectorRegistry = new Map;
  static create() {
   return new e
  }
  getStorages(e) {
   let t = [];
   for (let e of this._sharedRegistry.values()) t = t.concat(e);
   let r = this._perCollectorRegistry.get(e);
   if (null != r)
    for (let e of r.values()) t = t.concat(e);
   return t
  }
  register(e) {
   this._registerStorage(e, this._sharedRegistry)
  }
  registerForCollector(e, t) {
   let r = this._perCollectorRegistry.get(e);
   null == r && (r = new Map, this._perCollectorRegistry.set(e, r)), this._registerStorage(t, r)
  }
  findOrUpdateCompatibleStorage(e) {
   let t = this._sharedRegistry.get(e.name);
   return void 0 === t ? null : this._findOrUpdateCompatibleStorage(e, t)
  }
  findOrUpdateCompatibleCollectorStorage(e, t) {
   let r = this._perCollectorRegistry.get(e);
   if (void 0 === r) return null;
   let i = r.get(t.name);
   return void 0 === i ? null : this._findOrUpdateCompatibleStorage(t, i)
  }
  _registerStorage(e, t) {
   let r = e.getInstrumentDescriptor(),
    i = t.get(r.name);
   void 0 === i ? t.set(r.name, [e]) : i.push(e)
  }
  _findOrUpdateCompatibleStorage(e, t) {
   let r = null;
   for (let a of t) {
    let t = a.getInstrumentDescriptor();
    (0, i.isDescriptorCompatibleWith)(t, e) ? (t.description !== e.description && (e.description.length > t.description.length && a.updateDescription(e.description), n.diag.warn("A view or instrument with the name ", e.name, " has already been registered, but has a different description and is incompatible with another registered view.\n", "Details:\n", (0, s.getIncompatibilityDetails)(t, e), "The longer description will be used.\nTo resolve the conflict:", (0, s.getConflictResolutionRecipe)(t, e))), r = a) : n.diag.warn("A view or instrument with the name ", e.name, " has already been registered and is incompatible with another registered view.\n", "Details:\n", (0, s.getIncompatibilityDetails)(t, e), "To resolve the conflict:\n", (0, s.getConflictResolutionRecipe)(t, e))
   }
   return r
  }
 }
}, 406642, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.MultiMetricStorage = void 0, r.MultiMetricStorage = class {
  _backingStorages;
  constructor(e) {
   this._backingStorages = e
  }
  record(e, t, r, i) {
   this._backingStorages.forEach(n => {
    n.record(e, t, r, i)
   })
  }
 }
}, 708030, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.ObservableRegistry = void 0;
 let i = e.r(126258),
  n = e.r(659579),
  s = e.r(757243),
  a = e.r(5143);
 r.ObservableRegistry = class {
  _callbacks = [];
  _batchCallbacks = [];
  addCallback(e, t) {
   this._findCallback(e, t) >= 0 || this._callbacks.push({
    callback: e,
    instrument: t
   })
  }
  removeCallback(e, t) {
   let r = this._findCallback(e, t);
   r < 0 || this._callbacks.splice(r, 1)
  }
  addBatchCallback(e, t) {
   let r = new Set(t.filter(n.isObservableInstrument));
   0 === r.size ? i.diag.error("BatchObservableCallback is not associated with valid instruments", t) : this._findBatchCallback(e, r) >= 0 || this._batchCallbacks.push({
    callback: e,
    instruments: r
   })
  }
  removeBatchCallback(e, t) {
   let r = new Set(t.filter(n.isObservableInstrument)),
    i = this._findBatchCallback(e, r);
   i < 0 || this._batchCallbacks.splice(i, 1)
  }
  async observe(e, t) {
   let r = this._observeCallbacks(e, t),
    i = this._observeBatchCallbacks(e, t);
   return (await Promise.allSettled([...r, ...i])).filter(e => "rejected" === e.status).map(e => e.reason)
  }
  _observeCallbacks(e, t) {
   return this._callbacks.map(async ({
    callback: r,
    instrument: i
   }) => {
    let n = new s.ObservableResultImpl(i._descriptor.name, i._descriptor.valueType),
     o = Promise.resolve(r(n));
    null != t && (o = (0, a.callWithTimeout)(o, t)), await o, i._metricStorages.forEach(t => {
     t.record(n._buffer, e)
    })
   })
  }
  _observeBatchCallbacks(e, t) {
   return this._batchCallbacks.map(async ({
    callback: r,
    instruments: i
   }) => {
    let n = new s.BatchObservableResultImpl,
     o = Promise.resolve(r(n));
    null != t && (o = (0, a.callWithTimeout)(o, t)), await o, i.forEach(t => {
     let r = n._buffer.get(t);
     null != r && t._metricStorages.forEach(t => {
      t.record(r, e)
     })
    })
   })
  }
  _findCallback(e, t) {
   return this._callbacks.findIndex(r => r.callback === e && r.instrument === t)
  }
  _findBatchCallback(e, t) {
   return this._batchCallbacks.findIndex(r => r.callback === e && (0, a.setEquals)(r.instruments, t))
  }
 }
}, 259632, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.SyncMetricStorage = void 0;
 let i = e.r(660582),
  n = e.r(666625),
  s = e.r(630971);
 class a extends i.MetricStorage {
  _aggregationCardinalityLimit;
  _deltaMetricStorage;
  _temporalMetricStorage;
  _attributesProcessor;
  constructor(e, t, r, i, a) {
   super(e), this._aggregationCardinalityLimit = a, this._deltaMetricStorage = new n.DeltaMetricProcessor(t, this._aggregationCardinalityLimit), this._temporalMetricStorage = new s.TemporalMetricProcessor(t, i), this._attributesProcessor = r
  }
  record(e, t, r, i) {
   t = this._attributesProcessor.process(t, r), this._deltaMetricStorage.record(e, t, r, i)
  }
  collect(e, t) {
   let r = this._deltaMetricStorage.collect();
   return this._temporalMetricStorage.buildMetrics(e, this._instrumentDescriptor, r, t)
  }
 }
 r.SyncMetricStorage = a
}, 630971, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.TemporalMetricProcessor = void 0;
 let i = e.r(277170),
  n = e.r(533438);
 r.TemporalMetricProcessor = class e {
  _aggregator;
  _unreportedAccumulations = new Map;
  _reportHistory = new Map;
  constructor(e, t) {
   this._aggregator = e, t.forEach(e => {
    this._unreportedAccumulations.set(e, [])
   })
  }
  buildMetrics(t, r, n, s) {
   let a;
   this._stashAccumulations(n);
   let o = this._getMergedUnreportedAccumulations(t),
    c = o;
   if (this._reportHistory.has(t)) {
    let r = this._reportHistory.get(t),
     n = r.collectionTime;
    c = (a = r.aggregationTemporality) === i.AggregationTemporality.CUMULATIVE ? e.merge(r.accumulations, o, this._aggregator) : e.calibrateStartTime(r.accumulations, o, n)
   } else a = t.selectAggregationTemporality(r.type);
   this._reportHistory.set(t, {
    accumulations: c,
    collectionTime: s,
    aggregationTemporality: a
   });
   let l = Array.from(c.entries());
   if (0 !== l.length) return this._aggregator.toMetricData(r, a, l, s)
  }
  _stashAccumulations(e) {
   for (let t of this._unreportedAccumulations.keys()) {
    let r = this._unreportedAccumulations.get(t);
    void 0 === r && (r = [], this._unreportedAccumulations.set(t, r)), r.push(e)
   }
  }
  _getMergedUnreportedAccumulations(t) {
   let r = new n.AttributeHashMap,
    i = this._unreportedAccumulations.get(t);
   if (this._unreportedAccumulations.set(t, []), void 0 === i) return r;
   for (let t of i) r = e.merge(r, t, this._aggregator);
   return r
  }
  static merge(e, t, r) {
   let i = t.entries(),
    n = i.next();
   for (; !0 !== n.done;) {
    let [t, s, a] = n.value;
    if (e.has(t, a)) {
     let i = e.get(t, a),
      n = r.merge(i, s);
     e.set(t, n, a)
    } else e.set(t, s, a);
    n = i.next()
   }
   return e
  }
  static calibrateStartTime(e, t, r) {
   for (let [i, n] of e.keys()) {
    let e = t.get(i, n);
    e?.setStartTime(r)
   }
   return t
  }
 }
}, 5143, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.equalsCaseInsensitive = r.binarySearchUB = r.setEquals = r.callWithTimeout = r.TimeoutError = r.instrumentationScopeId = r.hashAttributes = void 0, r.hashAttributes = function(e) {
  let t = Object.keys(e);
  return 0 === t.length ? "" : JSON.stringify((t = t.sort()).map(t => [t, e[t]]))
 }, r.instrumentationScopeId = function(e) {
  return `${e.name}:${e.version??""}:${e.schemaUrl??""}`
 };
 class i extends Error {
  constructor(e) {
   super(e), Object.setPrototypeOf(this, i.prototype)
  }
 }
 r.TimeoutError = i, r.callWithTimeout = function(e, t) {
  let r;
  return Promise.race([e, new Promise(function(e, n) {
   r = setTimeout(function() {
    n(new i("Operation timed out."))
   }, t)
  })]).then(e => (clearTimeout(r), e), e => {
   throw clearTimeout(r), e
  })
 }, r.setEquals = function(e, t) {
  if (e.size !== t.size) return !1;
  for (let r of e)
   if (!t.has(r)) return !1;
  return !0
 }, r.binarySearchUB = function(e, t) {
  let r = 0,
   i = e.length - 1,
   n = e.length;
  for (; i >= r;) {
   let s = r + Math.trunc((i - r) / 2);
   e[s] < t ? r = s + 1 : (n = s, i = s - 1)
  }
  return n
 }, r.equalsCaseInsensitive = function(e, t) {
  return e.toLowerCase() === t.toLowerCase()
 }
}, 237465, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.DEFAULT_AGGREGATION = r.EXPONENTIAL_HISTOGRAM_AGGREGATION = r.HISTOGRAM_AGGREGATION = r.LAST_VALUE_AGGREGATION = r.SUM_AGGREGATION = r.DROP_AGGREGATION = r.DefaultAggregation = r.ExponentialHistogramAggregation = r.ExplicitBucketHistogramAggregation = r.HistogramAggregation = r.LastValueAggregation = r.SumAggregation = r.DropAggregation = void 0;
 let i = e.r(126258),
  n = e.r(891583),
  s = e.r(226744);
 class a {
  static DEFAULT_INSTANCE = new n.DropAggregator;
  createAggregator(e) {
   return a.DEFAULT_INSTANCE
  }
 }
 r.DropAggregation = a;
 class o {
  static MONOTONIC_INSTANCE = new n.SumAggregator(!0);
  static NON_MONOTONIC_INSTANCE = new n.SumAggregator(!1);
  createAggregator(e) {
   switch (e.type) {
    case s.InstrumentType.COUNTER:
    case s.InstrumentType.OBSERVABLE_COUNTER:
    case s.InstrumentType.HISTOGRAM:
     return o.MONOTONIC_INSTANCE;
    default:
     return o.NON_MONOTONIC_INSTANCE
   }
  }
 }
 r.SumAggregation = o;
 class c {
  static DEFAULT_INSTANCE = new n.LastValueAggregator;
  createAggregator(e) {
   return c.DEFAULT_INSTANCE
  }
 }
 r.LastValueAggregation = c;
 class l {
  static DEFAULT_INSTANCE = new n.HistogramAggregator([0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4], !0);
  createAggregator(e) {
   return l.DEFAULT_INSTANCE
  }
 }
 r.HistogramAggregation = l;
 class u {
  _boundaries;
  _recordMinMax;
  constructor(e, t = !0) {
   if (null == e) throw Error("ExplicitBucketHistogramAggregation should be created with explicit boundaries, if a single bucket histogram is required, please pass an empty array");
   let r = (e = (e = e.concat()).sort((e, t) => e - t)).lastIndexOf(-1 / 0),
    i = e.indexOf(1 / 0); - 1 === i && (i = void 0), this._boundaries = e.slice(r + 1, i), this._recordMinMax = t
  }
  createAggregator(e) {
   return new n.HistogramAggregator(this._boundaries, this._recordMinMax)
  }
 }
 r.ExplicitBucketHistogramAggregation = u;
 class h {
  _maxSize;
  _recordMinMax;
  constructor(e = 160, t = !0) {
   this._maxSize = e, this._recordMinMax = t
  }
  createAggregator(e) {
   return new n.ExponentialHistogramAggregator(this._maxSize, this._recordMinMax)
  }
 }
 r.ExponentialHistogramAggregation = h;
 class d {
  _resolve(e) {
   switch (e.type) {
    case s.InstrumentType.COUNTER:
    case s.InstrumentType.UP_DOWN_COUNTER:
    case s.InstrumentType.OBSERVABLE_COUNTER:
    case s.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER:
     return r.SUM_AGGREGATION;
    case s.InstrumentType.GAUGE:
    case s.InstrumentType.OBSERVABLE_GAUGE:
     return r.LAST_VALUE_AGGREGATION;
    case s.InstrumentType.HISTOGRAM:
     if (e.advice.explicitBucketBoundaries) return new u(e.advice.explicitBucketBoundaries);
     return r.HISTOGRAM_AGGREGATION
   }
   return i.diag.warn(`Unable to recognize instrument type: ${e.type}`), r.DROP_AGGREGATION
  }
  createAggregator(e) {
   return this._resolve(e).createAggregator(e)
  }
 }
 r.DefaultAggregation = d, r.DROP_AGGREGATION = new a, r.SUM_AGGREGATION = new o, r.LAST_VALUE_AGGREGATION = new c, r.HISTOGRAM_AGGREGATION = new l, r.EXPONENTIAL_HISTOGRAM_AGGREGATION = new h, r.DEFAULT_AGGREGATION = new d
}, 939937, (e, t, r) => {
 "use strict";
 var i, n;
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.toAggregation = r.AggregationType = void 0;
 let s = e.r(237465);
 (n = i = r.AggregationType || (r.AggregationType = {}))[n.DEFAULT = 0] = "DEFAULT", n[n.DROP = 1] = "DROP", n[n.SUM = 2] = "SUM", n[n.LAST_VALUE = 3] = "LAST_VALUE", n[n.EXPLICIT_BUCKET_HISTOGRAM = 4] = "EXPLICIT_BUCKET_HISTOGRAM", n[n.EXPONENTIAL_HISTOGRAM = 5] = "EXPONENTIAL_HISTOGRAM", r.toAggregation = function(e) {
  switch (e.type) {
   case i.DEFAULT:
    return s.DEFAULT_AGGREGATION;
   case i.DROP:
    return s.DROP_AGGREGATION;
   case i.SUM:
    return s.SUM_AGGREGATION;
   case i.LAST_VALUE:
    return s.LAST_VALUE_AGGREGATION;
   case i.EXPONENTIAL_HISTOGRAM:
    return new s.ExponentialHistogramAggregation(e.options?.maxSize, e.options?.recordMinMax);
   case i.EXPLICIT_BUCKET_HISTOGRAM:
    if (null == e.options) return s.HISTOGRAM_AGGREGATION;
    return new s.ExplicitBucketHistogramAggregation(e.options?.boundaries, e.options?.recordMinMax);
   default:
    throw Error("Unsupported Aggregation")
  }
 }
}, 809776, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.createDenyListAttributesProcessor = r.createAllowListAttributesProcessor = r.createMultiAttributesProcessor = r.createNoopAttributesProcessor = void 0;
 class i {
  _processors;
  constructor(e) {
   this._processors = e
  }
  process(e, t) {
   let r = e;
   for (let e of this._processors) r = e.process(r, t);
   return r
  }
 }
 class n {
  _allowedAttributeNames;
  constructor(e) {
   this._allowedAttributeNames = e
  }
  process(e, t) {
   let r = {};
   return Object.keys(e).forEach(t => {
    this._allowedAttributeNames.includes(t) && (r[t] = e[t])
   }), r
  }
 }
 class s {
  _deniedAttributeNames;
  constructor(e) {
   this._deniedAttributeNames = e
  }
  process(e, t) {
   let r = {};
   return Object.keys(e).forEach(t => {
    this._deniedAttributeNames.includes(t) || (r[t] = e[t])
   }), r
  }
 }
 r.createNoopAttributesProcessor = function() {
  return a
 }, r.createMultiAttributesProcessor = function(e) {
  return new i(e)
 }, r.createAllowListAttributesProcessor = function(e) {
  return new n(e)
 }, r.createDenyListAttributesProcessor = function(e) {
  return new s(e)
 };
 let a = new class {
  process(e, t) {
   return e
  }
 }
}, 462437, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.InstrumentSelector = void 0;
 let i = e.r(331781);
 r.InstrumentSelector = class {
  _nameFilter;
  _type;
  _unitFilter;
  constructor(e) {
   this._nameFilter = new i.PatternPredicate(e?.name ?? "*"), this._type = e?.type, this._unitFilter = new i.ExactPredicate(e?.unit)
  }
  getType() {
   return this._type
  }
  getNameFilter() {
   return this._nameFilter
  }
  getUnitFilter() {
   return this._unitFilter
  }
 }
}, 74502, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.MeterSelector = void 0;
 let i = e.r(331781);
 r.MeterSelector = class {
  _nameFilter;
  _versionFilter;
  _schemaUrlFilter;
  constructor(e) {
   this._nameFilter = new i.ExactPredicate(e?.name), this._versionFilter = new i.ExactPredicate(e?.version), this._schemaUrlFilter = new i.ExactPredicate(e?.schemaUrl)
  }
  getNameFilter() {
   return this._nameFilter
  }
  getVersionFilter() {
   return this._versionFilter
  }
  getSchemaUrlFilter() {
   return this._schemaUrlFilter
  }
 }
}, 331781, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.ExactPredicate = r.PatternPredicate = void 0;
 let i = /[\^$\\.+?()[\]{}|]/g;
 class n {
  _matchAll;
  _regexp;
  constructor(e) {
   "*" === e ? (this._matchAll = !0, this._regexp = /.*/) : (this._matchAll = !1, this._regexp = new RegExp(n.escapePattern(e)))
  }
  match(e) {
   return !!this._matchAll || this._regexp.test(e)
  }
  static escapePattern(e) {
   return `^${e.replace(i,"\\$&").replace("*",".*")}$`
  }
  static hasWildcard(e) {
   return e.includes("*")
  }
 }
 r.PatternPredicate = n, r.ExactPredicate = class {
  _matchAll;
  _pattern;
  constructor(e) {
   this._matchAll = void 0 === e, this._pattern = e
  }
  match(e) {
   return !!this._matchAll || e === this._pattern
  }
 }
}, 343815, (e, t, r) => {
 "use strict";

 function i(e, t) {
  return `	- use valueType '${e.valueType}' on instrument creation or use an instrument name other than '${t.name}'`
 }

 function n(e, t) {
  return `	- use unit '${e.unit}' on instrument creation or use an instrument name other than '${t.name}'`
 }

 function s(e, t) {
  let r = JSON.stringify({
   name: t.name,
   type: t.type,
   unit: t.unit
  });
  return `	- create a new view with a name other than '${e.name}' and InstrumentSelector '${r}'`
 }

 function a(e, t) {
  let r = JSON.stringify({
   name: t.name,
   type: t.type,
   unit: t.unit
  });
  return `	- create a new view with a name other than '${e.name}' and InstrumentSelector '${r}'
    	- OR - create a new view with the name ${e.name} and description '${e.description}' and InstrumentSelector ${r}
    	- OR - create a new view with the name ${t.name} and description '${e.description}' and InstrumentSelector ${r}`
 }
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.getConflictResolutionRecipe = r.getDescriptionResolutionRecipe = r.getTypeConflictResolutionRecipe = r.getUnitConflictResolutionRecipe = r.getValueTypeConflictResolutionRecipe = r.getIncompatibilityDetails = void 0, r.getIncompatibilityDetails = function(e, t) {
  let r = "";
  return e.unit !== t.unit && (r += `	- Unit '${e.unit}' does not match '${t.unit}'
`), e.type !== t.type && (r += `	- Type '${e.type}' does not match '${t.type}'
`), e.valueType !== t.valueType && (r += `	- Value Type '${e.valueType}' does not match '${t.valueType}'
`), e.description !== t.description && (r += `	- Description '${e.description}' does not match '${t.description}'
`), r
 }, r.getValueTypeConflictResolutionRecipe = i, r.getUnitConflictResolutionRecipe = n, r.getTypeConflictResolutionRecipe = s, r.getDescriptionResolutionRecipe = a, r.getConflictResolutionRecipe = function(e, t) {
  return e.valueType !== t.valueType ? i(e, t) : e.unit !== t.unit ? n(e, t) : e.type !== t.type ? s(e, t) : e.description !== t.description ? a(e, t) : ""
 }
}, 833230, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.View = void 0;
 let i = e.r(331781),
  n = e.r(809776),
  s = e.r(462437),
  a = e.r(74502),
  o = e.r(939937);
 r.View = class {
  name;
  description;
  aggregation;
  attributesProcessor;
  instrumentSelector;
  meterSelector;
  aggregationCardinalityLimit;
  constructor(e) {
   if (null == e.instrumentName && null == e.instrumentType && null == e.instrumentUnit && null == e.meterName && null == e.meterVersion && null == e.meterSchemaUrl) throw Error("Cannot create view with no selector arguments supplied");
   if (null != e.name && (e?.instrumentName == null || i.PatternPredicate.hasWildcard(e.instrumentName))) throw Error("Views with a specified name must be declared with an instrument selector that selects at most one instrument per meter.");
   null != e.attributesProcessors ? this.attributesProcessor = (0, n.createMultiAttributesProcessor)(e.attributesProcessors) : this.attributesProcessor = (0, n.createNoopAttributesProcessor)(), this.name = e.name, this.description = e.description, this.aggregation = (0, o.toAggregation)(e.aggregation ?? {
    type: o.AggregationType.DEFAULT
   }), this.instrumentSelector = new s.InstrumentSelector({
    name: e.instrumentName,
    type: e.instrumentType,
    unit: e.instrumentUnit
   }), this.meterSelector = new a.MeterSelector({
    name: e.meterName,
    version: e.meterVersion,
    schemaUrl: e.meterSchemaUrl
   }), this.aggregationCardinalityLimit = e.aggregationCardinalityLimit
  }
 }
}, 602338, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.ViewRegistry = void 0, r.ViewRegistry = class {
  _registeredViews = [];
  addView(e) {
   this._registeredViews.push(e)
  }
  findViews(e, t) {
   return this._registeredViews.filter(r => this._matchInstrument(r.instrumentSelector, e) && this._matchMeter(r.meterSelector, t))
  }
  _matchInstrument(e, t) {
   return (void 0 === e.getType() || t.type === e.getType()) && e.getNameFilter().match(t.name) && e.getUnitFilter().match(t.unit)
  }
  _matchMeter(e, t) {
   return e.getNameFilter().match(t.name) && (void 0 === t.version || e.getVersionFilter().match(t.version)) && (void 0 === t.schemaUrl || e.getSchemaUrlFilter().match(t.schemaUrl))
  }
 }
}, 299580, e => {
 "use strict";
 e.s(["x", 0, "service.name", "a", 0, "telemetry.sdk.language", "u", 0, "telemetry.sdk.name", "I", 0, "telemetry.sdk.version", "Z", 0, "webjs"])
}, 837520, e => {
 "use strict";
 let t, r, i;
 var n = e.i(547607),
  s = e.i(891917),
  a = e.i(94408),
  o = e.i(527992),
  c = e.i(408491);
 let l = !1;
 async function u() {
  try {
   if (!o.$?.fingerprint?.enabled || l || (0, s.H)()) return;
   l = !0, (t = h()).then(e => {
    r = e
   })
  } catch (e) {
   (0, n.N)("FINGERPRINT_ERROR", {
    ErrorType: "InitializationError",
    ErrorMessage: `Failed to initialize fingerprintjs: ${JSON.stringify(e)}`
   })
  }
 }
 async function h() {
  try {
   let {
    load: t
   } = await e.A(575510), r = (await t()).detect();
   return r.bot && (0, c.$)("telemetry.bot-detection").info({
    eventName: "Telemetry_BotDetected"
   }), {
    agent: r.bot ? "bot" : "unknown",
    method: "@fingerprintjs/botd"
   }
  } catch (e) {
   return (0, n.N)("FINGERPRINT_ERROR", {
    ErrorType: "DetectionError",
    ErrorMessage: `Failed to perform bot detection: ${JSON.stringify(e)}`
   }), null
  }
 }
 var d = e.i(92937),
  g = e.i(362481),
  m = e.i(406992),
  p = e.i(594457),
  _ = e.i(903251),
  f = e.i(191815),
  b = e.i(566488),
  y = e.i(845962),
  S = e.i(735801),
  v = e.i(294440);
 class w {
  _exporter;
  _maxExportBatchSize;
  _maxQueueSize;
  _scheduledDelayMillis;
  _exportTimeoutMillis;
  _finishedLogRecords = [];
  _timer;
  _shutdownOnce;
  constructor(e, t) {
   this._exporter = e, this._maxExportBatchSize = t?.maxExportBatchSize ?? (0, m.A)("OTEL_BLRP_MAX_EXPORT_BATCH_SIZE") ?? 512, this._maxQueueSize = t?.maxQueueSize ?? (0, m.A)("OTEL_BLRP_MAX_QUEUE_SIZE") ?? 2048, this._scheduledDelayMillis = t?.scheduledDelayMillis ?? (0, m.A)("OTEL_BLRP_SCHEDULE_DELAY") ?? 5e3, this._exportTimeoutMillis = t?.exportTimeoutMillis ?? (0, m.A)("OTEL_BLRP_EXPORT_TIMEOUT") ?? 3e4, this._shutdownOnce = new y.f(this._shutdown, this), this._maxExportBatchSize > this._maxQueueSize && (p.f.warn("BatchLogRecordProcessor: maxExportBatchSize must be smaller or equal to maxQueueSize, setting maxExportBatchSize to match maxQueueSize"), this._maxExportBatchSize = this._maxQueueSize)
  }
  onEmit(e) {
   this._shutdownOnce.isCalled || this._addToBuffer(e)
  }
  forceFlush() {
   return this._shutdownOnce.isCalled ? this._shutdownOnce.promise : this._flushAll()
  }
  shutdown() {
   return this._shutdownOnce.call()
  }
  async _shutdown() {
   this.onShutdown(), await this._flushAll(), await this._exporter.shutdown()
  }
  _addToBuffer(e) {
   this._finishedLogRecords.length >= this._maxQueueSize || (this._finishedLogRecords.push(e), this._maybeStartTimer())
  }
  _flushAll() {
   return new Promise((e, t) => {
    let r = [],
     i = Math.ceil(this._finishedLogRecords.length / this._maxExportBatchSize);
    for (let e = 0; e < i; e++) r.push(this._flushOneBatch());
    Promise.all(r).then(() => {
     e()
    }).catch(t)
   })
  }
  _flushOneBatch() {
   return (this._clearTimer(), 0 === this._finishedLogRecords.length) ? Promise.resolve() : new Promise((e, t) => {
    (0, v.x)(this._export(this._finishedLogRecords.splice(0, this._maxExportBatchSize)), this._exportTimeoutMillis).then(() => e()).catch(t)
   })
  }
  _maybeStartTimer() {
   void 0 === this._timer && (this._timer = setTimeout(() => {
    this._flushOneBatch().then(() => {
     this._finishedLogRecords.length > 0 && (this._clearTimer(), this._maybeStartTimer())
    }).catch(e => {
     (0, f.g)(e)
    })
   }, this._scheduledDelayMillis), (0, b.f)(this._timer))
  }
  _clearTimer() {
   void 0 !== this._timer && (clearTimeout(this._timer), this._timer = void 0)
  }
  _export(e) {
   let t = () => S.f._export(this._exporter, e).then(e => {
     e.code !== _.f.SUCCESS && (0, f.g)(e.error ?? Error(`BatchLogRecordProcessor: log record export failed (status ${e})`))
    }).catch(f.g),
    r = e.map(e => e.resource).filter(e => e.asyncAttributesPending);
   return 0 === r.length ? t() : Promise.all(r.map(e => e.waitForAsyncAttributes?.())).then(t, f.g)
  }
 }
 class T extends w {
  _visibilityChangeListener;
  _pageHideListener;
  constructor(e, t) {
   super(e, t), this._onInit(t)
  }
  onShutdown() {
   "u" > typeof document && (this._visibilityChangeListener && document.removeEventListener("visibilitychange", this._visibilityChangeListener), this._pageHideListener && document.removeEventListener("pagehide", this._pageHideListener))
  }
  _onInit(e) {
   e?.disableAutoFlushOnDocumentHide !== !0 && "u" > typeof document && (this._visibilityChangeListener = () => {
    "hidden" === document.visibilityState && this.forceFlush()
   }, this._pageHideListener = () => {
    this.forceFlush()
   }, document.addEventListener("visibilitychange", this._visibilityChangeListener), document.addEventListener("pagehide", this._pageHideListener))
  }
 }
 var A = e.i(296628),
  M = e.i(61894),
  E = e.i(199490),
  x = e.i(537662),
  O = e.i(701747),
  I = e.i(584733),
  R = e.i(780670),
  C = e.i(824927);
 class P {
  hrTime;
  hrTimeObserved;
  spanContext;
  resource;
  instrumentationScope;
  attributes = {};
  _severityText;
  _severityNumber;
  _body;
  _eventName;
  totalAttributesCount = 0;
  _isReadonly = !1;
  _logRecordLimits;
  set severityText(e) {
   this._isLogRecordReadonly() || (this._severityText = e)
  }
  get severityText() {
   return this._severityText
  }
  set severityNumber(e) {
   this._isLogRecordReadonly() || (this._severityNumber = e)
  }
  get severityNumber() {
   return this._severityNumber
  }
  set body(e) {
   this._isLogRecordReadonly() || (this._body = e)
  }
  get body() {
   return this._body
  }
  get eventName() {
   return this._eventName
  }
  set eventName(e) {
   this._isLogRecordReadonly() || (this._eventName = e)
  }
  get droppedAttributesCount() {
   return this.totalAttributesCount - Object.keys(this.attributes).length
  }
  constructor(e, t, r) {
   let {
    timestamp: i,
    observedTimestamp: n,
    eventName: s,
    severityNumber: a,
    severityText: o,
    body: c,
    attributes: l = {},
    context: u
   } = r, h = Date.now();
   if (this.hrTime = (0, R.N)(i ?? h), this.hrTimeObserved = (0, R.N)(n ?? h), u) {
    let e = O.f.getSpanContext(u);
    e && I.e(e) && (this.spanContext = e)
   }
   this.severityNumber = a, this.severityText = o, this.body = c, this.resource = e.resource, this.instrumentationScope = t, this._logRecordLimits = e.logRecordLimits, this._eventName = s, this.setAttributes(l)
  }
  setAttribute(e, t) {
   return this._isLogRecordReadonly() || null === t || (0 === e.length ? p.f.warn(`Invalid attribute key: ${e}`) : (0, C.d)(t) || "object" == typeof t && !Array.isArray(t) && Object.keys(t).length > 0 ? (this.totalAttributesCount += 1, Object.keys(this.attributes).length >= this._logRecordLimits.attributeCountLimit && !Object.prototype.hasOwnProperty.call(this.attributes, e)) ? 1 === this.droppedAttributesCount && p.f.warn("Dropping extra attributes.") : (0, C.d)(t) ? this.attributes[e] = this._truncateToSize(t) : this.attributes[e] = t : p.f.warn(`Invalid attribute value set for key: ${e}`)), this
  }
  setAttributes(e) {
   for (let [t, r] of Object.entries(e)) this.setAttribute(t, r);
   return this
  }
  setBody(e) {
   return this.body = e, this
  }
  setEventName(e) {
   return this.eventName = e, this
  }
  setSeverityNumber(e) {
   return this.severityNumber = e, this
  }
  setSeverityText(e) {
   return this.severityText = e, this
  }
  _makeReadonly() {
   this._isReadonly = !0
  }
  _truncateToSize(e) {
   let t = this._logRecordLimits.attributeValueLengthLimit;
   return t <= 0 ? (p.f.warn(`Attribute value limit must be positive, got ${t}`), e) : "string" == typeof e ? this._truncateToLimitUtil(e, t) : Array.isArray(e) ? e.map(e => "string" == typeof e ? this._truncateToLimitUtil(e, t) : e) : e
  }
  _truncateToLimitUtil(e, t) {
   return e.length <= t ? e : e.substring(0, t)
  }
  _isLogRecordReadonly() {
   return this._isReadonly && p.f.warn("Can not execute the operation on emitted log record"), this._isReadonly
  }
 }
 class N {
  instrumentationScope;
  _sharedState;
  constructor(e, t) {
   this.instrumentationScope = e, this._sharedState = t
  }
  emit(e) {
   let t = e.context || x.f.active(),
    r = new P(this._sharedState, this.instrumentationScope, {
     context: t,
     ...e
    });
   this._sharedState.activeProcessor.onEmit(r, t), r._makeReadonly()
  }
 }
 class L {
  forceFlush() {
   return Promise.resolve()
  }
  onEmit(e, t) {}
  shutdown() {
   return Promise.resolve()
  }
 }
 class k {
  processors;
  forceFlushTimeoutMillis;
  constructor(e, t) {
   this.processors = e, this.forceFlushTimeoutMillis = t
  }
  async forceFlush() {
   let e = this.forceFlushTimeoutMillis;
   await Promise.all(this.processors.map(t => (0, v.x)(t.forceFlush(), e)))
  }
  onEmit(e, t) {
   this.processors.forEach(r => r.onEmit(e, t))
  }
  async shutdown() {
   await Promise.all(this.processors.map(e => e.shutdown()))
  }
 }
 class U {
  resource;
  forceFlushTimeoutMillis;
  logRecordLimits;
  processors;
  loggers = new Map;
  activeProcessor;
  registeredLogRecordProcessors = [];
  constructor(e, t, r, i) {
   this.resource = e, this.forceFlushTimeoutMillis = t, this.logRecordLimits = r, this.processors = i, i.length > 0 ? (this.registeredLogRecordProcessors = i, this.activeProcessor = new k(this.registeredLogRecordProcessors, this.forceFlushTimeoutMillis)) : this.activeProcessor = new L
  }
 }
 class B {
  _shutdownOnce;
  _sharedState;
  constructor(e = {}) {
   var t;
   let r = (0, E.f)({}, {
     forceFlushTimeoutMillis: 3e4,
     logRecordLimits: {
      attributeValueLengthLimit: (0, m.A)("OTEL_LOGRECORD_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? 1 / 0,
      attributeCountLimit: (0, m.A)("OTEL_LOGRECORD_ATTRIBUTE_COUNT_LIMIT") ?? 128
     },
     includeTraceContext: !0
    }, e),
    i = e.resource ?? (0, M.f)();
   this._sharedState = new U(i, r.forceFlushTimeoutMillis, {
    attributeCountLimit: (t = r.logRecordLimits).attributeCountLimit ?? (0, m.A)("OTEL_LOGRECORD_ATTRIBUTE_COUNT_LIMIT") ?? (0, m.A)("OTEL_ATTRIBUTE_COUNT_LIMIT") ?? 128,
    attributeValueLengthLimit: t.attributeValueLengthLimit ?? (0, m.A)("OTEL_LOGRECORD_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? (0, m.A)("OTEL_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? 1 / 0
   }, e?.processors ?? []), this._shutdownOnce = new y.f(this._shutdown, this)
  }
  getLogger(e, t, r) {
   if (this._shutdownOnce.isCalled) return p.f.warn("A shutdown LoggerProvider cannot provide a Logger"), A.y;
   e || p.f.warn("Logger requested without instrumentation scope name.");
   let i = e || "unknown",
    n = `${i}@${t||""}:${r?.schemaUrl||""}`;
   return this._sharedState.loggers.has(n) || this._sharedState.loggers.set(n, new N({
    name: i,
    version: t,
    schemaUrl: r?.schemaUrl
   }, this._sharedState)), this._sharedState.loggers.get(n)
  }
  forceFlush() {
   return this._shutdownOnce.isCalled ? (p.f.warn("invalid attempt to force flush after LoggerProvider shutdown"), this._shutdownOnce.promise) : this._sharedState.activeProcessor.forceFlush()
  }
  shutdown() {
   return this._shutdownOnce.isCalled ? (p.f.warn("shutdown may only be called once per LoggerProvider"), this._shutdownOnce.promise) : this._shutdownOnce.call()
  }
  _shutdown() {
   return this._sharedState.activeProcessor.shutdown()
  }
 }
 var D = e.i(450973),
  G = e.i(299580);
 let H = e => null !== e && "object" == typeof e && "function" == typeof e.then;
 class F {
  _rawAttributes;
  _asyncAttributesPending = !1;
  _schemaUrl;
  _memoizedAttributes;
  static FromAttributeList(e, t) {
   let r = new F({}, t);
   return r._rawAttributes = $(e), r._asyncAttributesPending = e.filter(([e, t]) => H(t)).length > 0, r
  }
  constructor(e, t) {
   let r = e.attributes ?? {};
   this._rawAttributes = Object.entries(r).map(([e, t]) => (H(t) && (this._asyncAttributesPending = !0), [e, t])), this._rawAttributes = $(this._rawAttributes), this._schemaUrl = function(e) {
    if ("string" == typeof e || void 0 === e) return e;
    p.f.warn("Schema URL must be string or undefined, got %s. Schema URL will be ignored.", e)
   }(t?.schemaUrl)
  }
  get asyncAttributesPending() {
   return this._asyncAttributesPending
  }
  async waitForAsyncAttributes() {
   if (this.asyncAttributesPending) {
    for (let e = 0; e < this._rawAttributes.length; e++) {
     let [t, r] = this._rawAttributes[e];
     this._rawAttributes[e] = [t, H(r) ? await r : r]
    }
    this._asyncAttributesPending = !1
   }
  }
  get attributes() {
   if (this.asyncAttributesPending && p.f.error("Accessing resource attributes before async attributes settled"), this._memoizedAttributes) return this._memoizedAttributes;
   let e = {};
   for (let [t, r] of this._rawAttributes) {
    if (H(r)) {
     p.f.debug(`Unsettled resource attribute ${t} skipped`);
     continue
    }
    null != r && (e[t] ??= r)
   }
   return this._asyncAttributesPending || (this._memoizedAttributes = e), e
  }
  getRawAttributes() {
   return this._rawAttributes
  }
  get schemaUrl() {
   return this._schemaUrl
  }
  merge(e) {
   var t, r;
   let i, n, s;
   if (null == e) return this;
   let a = (t = this, r = e, i = t?.schemaUrl, s = void 0 === (n = r?.schemaUrl) || "" === n, void 0 === i || "" === i ? n : s || i === n ? i : void p.f.warn('Schema URL merge conflict: old resource has "%s", updating resource has "%s". Resulting resource will have undefined Schema URL.', i, n));
   return F.FromAttributeList([...e.getRawAttributes(), ...this.getRawAttributes()], a ? {
    schemaUrl: a
   } : void 0)
  }
 }

 function V(e, t) {
  return F.FromAttributeList(Object.entries(e), t)
 }

 function $(e) {
  return e.map(([e, t]) => H(t) ? [e, t.catch(t => {
   p.f.debug("promise rejection for resource attribute: %s - %s", e, t)
  })] : [e, t])
 }
 var j = e.i(129460),
  z = e.i(236227),
  W = e.i(475122);

 function X(e) {
  return {
   [j.r]: o.$?.version.number,
   [j.x]: o.$?.app.id,
   ... function() {
    if (!o.$?.openTelemetry) return {};
    let e = o.$.openTelemetry.environmentTier;
    return {
     [W.A]: e,
     [W.w]: window.location.hostname
    }
   }(),
   ...(0, s.G)() ? {
    [W.C]: "nodejs"
   } : {
    [W.C]: "client",
    [W.f]: (0, z.P)()
   },
   ...{
    "vercel.runtime": "client"
   },
   ...(0, s.H)() ? (0, s.M)() ? {
    [W.t]: "main"
   } : {
    [W.t]: "renderer"
   } : {},
   ...e
  }
 }
 let K = {
   ...W.i,
   timeoutMillis: 3e4
  },
  q = {
   timeoutMillis: 15e3
  };
 var J = e.i(445044),
  Y = e.i(723237),
  Z = e.i(944013),
  Q = e.i(839906);
 class ee {
  _concurrencyLimit;
  _sendingPromises = [];
  constructor(e) {
   this._concurrencyLimit = e
  }
  pushPromise(e) {
   if (this.hasReachedLimit()) throw Error("Concurrency Limit reached");
   this._sendingPromises.push(e);
   let t = () => {
    let t = this._sendingPromises.indexOf(e);
    this._sendingPromises.splice(t, 1)
   };
   e.then(t, t)
  }
  hasReachedLimit() {
   return this._sendingPromises.length >= this._concurrencyLimit
  }
  async awaitAll() {
   await Promise.all(this._sendingPromises)
  }
 }
 class et extends Error {
  code;
  name = "OTLPExporterError";
  data;
  constructor(e, t, r) {
   super(e), this.data = r, this.code = t
  }
 }
 class er {
  _transport;
  _serializer;
  _responseHandler;
  _promiseQueue;
  _timeout;
  _diagLogger;
  constructor(e, t, r, i, n) {
   this._transport = e, this._serializer = t, this._responseHandler = r, this._promiseQueue = i, this._timeout = n, this._diagLogger = p.f.createComponentLogger({
    namespace: "OTLPExportDelegate"
   })
  }
  export (e, t) {
   if (this._diagLogger.debug("items to be sent", e), this._promiseQueue.hasReachedLimit()) return void t({
    code: _.f.FAILED,
    error: Error("Concurrent export limit reached")
   });
   let r = this._serializer.serializeRequest(e);
   null == r ? t({
    code: _.f.FAILED,
    error: Error("Nothing to send")
   }) : this._promiseQueue.pushPromise(this._transport.send(r, this._timeout).then(e => {
    if ("success" === e.status) {
     if (null != e.data) try {
      this._responseHandler.handleResponse(this._serializer.deserializeResponse(e.data))
     } catch (t) {
      this._diagLogger.warn("Export succeeded but could not deserialize response - is the response specification compliant?", t, e.data)
     }
     t({
      code: _.f.SUCCESS
     });
     return
    }
    "failure" === e.status && e.error ? t({
     code: _.f.FAILED,
     error: e.error
    }) : "retryable" === e.status ? t({
     code: _.f.FAILED,
     error: new et("Export failed with retryable status")
    }) : t({
     code: _.f.FAILED,
     error: new et("Export failed with unknown error")
    })
   }, e => t({
    code: _.f.FAILED,
    error: e
   })))
  }
  forceFlush() {
   return this._promiseQueue.awaitAll()
  }
  async shutdown() {
   this._diagLogger.debug("shutdown started"), await this.forceFlush(), this._transport.shutdown()
  }
 }
 class ei {
  _delegate;
  constructor(e) {
   this._delegate = e
  }
  export (e, t) {
   this._delegate.export(e, t)
  }
  forceFlush() {
   return this._delegate.forceFlush()
  }
  shutdown() {
   return this._delegate.shutdown()
  }
 }

 function en() {
  return (0, s.H)() ? "Otter Desktop App" : (0, s.G)() ? "Otter Web Server" : "Otter Web App"
 }
 var es = e.i(184628),
  ea = e.i(154265);
 class eo extends Error {}

 function ec(e, t) {
  let r;
  if ("string" != typeof e) throw new eo("Invalid token specified: must be a string");
  t || (t = {});
  let i = +(!0 !== t.header),
   n = e.split(".")[i];
  if ("string" != typeof n) throw new eo(`Invalid token specified: missing part #${i+1}`);
  try {
   r = function(e) {
    let t = e.replace(/-/g, "+").replace(/_/g, "/");
    switch (t.length % 4) {
     case 0:
      break;
     case 2:
      t += "==";
      break;
     case 3:
      t += "=";
      break;
     default:
      throw Error("base64 string is not of the correct length")
    }
    try {
     var r;
     return r = t, decodeURIComponent(atob(r).replace(/(.)/g, (e, t) => {
      let r = t.charCodeAt(0).toString(16).toUpperCase();
      return r.length < 2 && (r = "0" + r), "%" + r
     }))
    } catch (e) {
     return atob(t)
    }
   }(n)
  } catch (e) {
   throw new eo(`Invalid token specified: invalid base64 for part #${i+1} (${e.message})`)
  }
  try {
   return JSON.parse(r)
  } catch (e) {
   throw new eo(`Invalid token specified: invalid json for part #${i+1} (${e.message})`)
  }
 }
 eo.prototype.name = "InvalidTokenError";
 var el = e.i(356305);
 let eu = null;
 async function eh() {
  return (0, el.E)(W.b, async () => {
   let e = await fetch(function() {
     let e = o.$?.openTelemetry?.token.endpoint;
     if (!e) throw Error("Missing OTEL Token Url");
     return e
    }(), {
     signal: AbortSignal.timeout(W.n)
    }),
    t = await e.text();
   return ec(t), t
  })
 }
 async function ed() {
  try {
   let e = await eh();
   return window.sessionStorage.setItem(W.u, e), eu = null, e
  } catch (e) {
   return eu = null, console.error("Failed to refresh OTEL token", e), null
  }
 }

 function eg() {
  try {
   let e = function() {
    let e = window.sessionStorage.getItem(W.u);
    if (!e) return null;
    let t = ec(e);
    if (!t.exp) return null;
    let r = 1e3 * t.exp - W.j;
    return Date.now() >= r ? null : e
   }();
   if (e) return {
    value: e
   };
   return {
    promise: eu = eu ?? ed()
   }
  } catch (e) {
   return console.error("Failed to retrieve OTEL token", e), {
    value: null
   }
  }
 }
 async function em() {
  let {
   value: e,
   promise: t
  } = eg();
  return e || (t ?? null)
 }
 class ep {
  _transport;
  constructor(e) {
   this._transport = e
  }
  retry(e, t, r) {
   return new Promise((i, n) => {
    setTimeout(() => {
     this._transport.send(e, t).then(i, n)
    }, r)
   })
  }
  async send(e, t) {
   let r = Date.now() + t,
    i = await this._transport.send(e, t),
    n = 5,
    s = 1e3;
   for (;
    "retryable" === i.status && n > 0;) {
    n--;
    let t = Math.max(Math.min(s, 5e3) + (.4 * Math.random() - .2), 0);
    s *= 1.5;
    let a = i.retryInMillis ?? t,
     o = r - Date.now();
    if (a > o) break;
    i = await this.retry(e, o, a)
   }
   return i
  }
  shutdown() {
   return this._transport.shutdown()
  }
 }
 class e_ {
  _options;
  constructor(e) {
   this._options = e
  }
  async send(e, t) {
   if (!this._options.url) throw Error("Missing URL for OTEL fetch transport");
   try {
    var r;
    let i = new URL(this._options.url),
     n = !!globalThis.location,
     s = !!this._options.keepAlive,
     a = await fetch(i.href, {
      method: "POST",
      body: e,
      headers: {
       ...this._options?.headers,
       "Content-Type": "application/json",
       "User-Agent": "OTel-OTLP-Exporter-JavaScript"
      },
      keepalive: s && n,
      signal: AbortSignal.timeout(t)
     });
    if (a.status && a.status < 299) return {
     status: "success"
    };
    if (r = a.status, [429, 502, 503, 504].includes(r)) {
     let e = a.headers.get("Retry-After"),
      t = function(e) {
       if (null == e) return;
       let t = Number.parseInt(e, 10);
       if (Number.isInteger(t)) return t > 0 ? 1e3 * t : -1;
       let r = new Date(e).getTime() - Date.now();
       return r >= 0 ? r : 0
      }(e);
     return {
      status: "retryable",
      retryInMillis: t
     }
    }
    return {
     status: "failure",
     error: Error("Fetch request failed with non-retryable status")
    }
   } catch (e) {
    if (e instanceof Error && e?.name === "AbortError") return {
     status: "failure",
     error: Error("Fetch request timed out", {
      cause: e
     })
    };
    return {
     status: "failure",
     error: Error("Fetch request errored", {
      cause: e
     })
    }
   }
  }
  shutdown() {}
 }
 class ef extends ei {
  _headers = {};
  reduceClientCardinality;
  alwaysSynchronousExport;
  constructor(e, t) {
   var r, i, n;
   let s = {
     headers: {},
     timeoutMillis: 1e4,
     concurrencyLimit: 30,
     compression: "none",
     ...e
    },
    a = new ep({
     transport: new e_(s)
    }.transport);
   super((r = s, i = {
    transport: a,
    serializer: t,
    promiseHandler: new ee(r.concurrencyLimit)
   }, n = {
    timeout: r.timeoutMillis
   }, new er(i.transport, i.serializer, {
    handleResponse(e) {
     null != e && Object.prototype.hasOwnProperty.call(e, "partialSuccess") && null != e.partialSuccess && 0 !== Object.keys(e.partialSuccess).length && p.f.warn("Received Partial Success response:", JSON.stringify(e.partialSuccess))
    }
   }, i.promiseHandler, n.timeout))), this._headers = s.headers, this.reduceClientCardinality = e.reduceClientCardinality ?? !1, this.alwaysSynchronousExport = e.alwaysSynchronousExport ?? !1
  }
  isExportedEnabled() {
   return !!(0, s.G)() || (0, es.P)(ea.z.OPENTELEMETRY_ENABLED, {
    fallback: !0
   })
  }
  export (e, i) {
   if (!this.isExportedEnabled()) return i({
    code: Q.f.SUCCESS
   });
   let n = ([t, r]) => {
     if (!t) return i({
      code: Q.f.FAILED
     });
     this._headers.Authorization = `Bearer ${t}`, this.mutateAtExportTime(e, {
      extraAttributes: {
       ...r && {
        [W.B]: r.agent,
        [W.$]: r.method
       },
       [W.s]: en()
      }
     }), super.export(e, i)
    },
    {
     promise: s,
     value: a
    } = eg(),
    {
     promise: o,
     value: c
    } = this.reduceClientCardinality ? {
     value: null,
     promise: null
    } : void 0 !== r ? {
     value: r
    } : t ? {
     promise: t
    } : {
     value: null
    };
   s || o && !this.alwaysSynchronousExport ? Promise.all([s ?? a, o ?? c]).then(e => {
    n(e)
   }) : n([a, c])
  }
 }
 class eb extends ef {
  constructor(e) {
   let t = `${e.baseUrl}/v1/logs`,
    r = !(0, s.G)();
   super((0, Z.f)({
    ...K,
    ...r && q
   }, {
    ...e,
    url: t
   }), J.JsonLogsSerializer)
  }
  mutateAtExportTime(e, t) {
   let {
    extraAttributes: r
   } = t;
   e.forEach(e => {
    let t = Object.keys(e.attributes).length;
    for (let [t, i] of Object.entries(r)) e.attributes[t] = i;
    if ((0, Y.H)(e.totalAttributesCount)) {
     let r = Object.keys(e.attributes).length;
     e.totalAttributesCount += r - t
    }
   })
  }
 }
 var ey = e.i(944718),
  eS = e.i(672564);
 let ev = {
   ...W.i,
   timeoutMillis: 3e4
  },
  ew = {
   exportIntervalMillis: 3e4
  },
  eT = {
   timeoutMillis: 15e3
  },
  eA = {
   exportIntervalMillis: 15e3
  };
 var eM = e.i(301231),
  eE = e.i(277170),
  ex = e.i(226744),
  eO = e.i(859220);
 class eI extends ef {
  constructor(e) {
   let t = `${e?.baseUrl}/v1/metrics`,
    r = !(0, s.G)();
   super((0, Z.f)({
    ...ev,
    ...r && eT
   }, {
    ...e,
    url: t,
    reduceClientCardinality: !0
   }), eM.JsonMetricsSerializer)
  }
  selectAggregationTemporality(e) {
   if (!(0, s.G)()) return eE.AggregationTemporality.DELTA;
   switch (e) {
    case ex.InstrumentType.COUNTER:
    case ex.InstrumentType.HISTOGRAM:
     return eE.AggregationTemporality.DELTA;
    default:
     return eE.AggregationTemporality.CUMULATIVE
   }
  }
  mutateAtExportTime(e, t) {
   let r = {
    ...(0, eO.i)(e.resource.attributes, W.F),
    ...t.extraAttributes,
    [W.E]: !0
   };
   e.resource = V(r)
  }
 }
 class eR extends eI {
  constructor(e) {
   super({
    ...e,
    keepAlive: !0,
    alwaysSynchronousExport: !0
   })
  }
 }
 var eC = e.i(959223);
 class eP {
  process(e) {
   return (0, eO.i)({
    ...e,
    ...(0, eC.D)()
   }, W.F)
  }
 }
 var eN = e.i(987776),
  eL = e.i(396982),
  ek = e.i(328569),
  eU = e.i(642448),
  eB = e.i(832151),
  eD = e.i(833230),
  eG = e.i(143364);
 class eH {
  _sharedState;
  _shutdown = !1;
  _exporters;
  constructor(e) {
   if (this._exporters = e.exporters, this._sharedState = new eU.MeterProviderSharedState(e?.resource ?? V({
     [G.x]: function() {
      if (void 0 === i) try {
       let e = globalThis.process.argv0;
       i = e ? `unknown_service:${e}` : "unknown_service"
      } catch {
       i = "unknown_service"
      }
      return i
     }(),
     [G.a]: D.f[G.a],
     [G.u]: D.f[G.u],
     [G.I]: D.f[G.I]
    })), e?.views != null && e.views.length > 0)
    for (let t of e.views) this._sharedState.viewRegistry.addView(new eD.View(t));
   if (e?.readers != null && e.readers.length > 0)
    for (let t of e.readers) {
     let e = new eB.MetricCollector(this._sharedState, t);
     t.setMetricProducer(e), this._sharedState.metricCollectors.push(e)
    }
  }
  getMeter(e, t = "", r = {}) {
   return this._shutdown ? (console.warn("A shutdown MeterProvider cannot provide a Meter"), (0, eN.X)()) : this._sharedState.getMeterSharedState({
    name: e,
    version: t,
    ...r.schemaUrl && {
     schemaUrl: r.schemaUrl
    }
   }).meter
  }
  async shutdown(e) {
   this._shutdown ? console.warn("shutdown may only be called once per MeterProvider") : (this._shutdown = !0, await Promise.all(this._sharedState.metricCollectors.map(t => t.shutdown(e))))
  }
  async forceFlush(e) {
   this._shutdown ? console.warn("invalid attempt to force flush after MeterProvider shutdown") : await Promise.all(this._sharedState.metricCollectors.map(t => t.forceFlush(e)))
  }
  collectSync() {
   let e = [],
    t = (0, ek.R)(Date.now());
   for (let r of this._sharedState.meterSharedStates.values()) {
    let i = r.metricStorageRegistry;
    for (let r of this._sharedState.metricCollectors) {
     let n = i.getStorages(r),
      s = [];
     for (let e of n) {
      let i = e.collect(r, t);
      null != i && s.push(i)
     }
     if (!s.length) continue;
     let a = (0, eG.O)(s)?.descriptor,
      o = a?.advice?._instrumentationScope;
     o ? e.push({
      scope: o,
      metrics: s
     }) : console.error("Invalid instrumentation scope for metrics")
    }
   }
   return {
    resourceMetrics: {
     resource: this._sharedState.resource,
     scopeMetrics: e
    },
    errors: []
   }
  }
  async exportMetrics(e, t) {
   try {
    if (!t.scopeMetrics.length) return;
    await eL.f._export(e, t)
   } catch (e) {
    console.error("Failed to export metrics in global provider", e)
   }
  }
  async forceFlushSync() {
   try {
    let {
     scopeMetrics: e,
     resource: t
    } = this.collectSync().resourceMetrics, r = [], i = [];
    for (let t of e) {
     let [e, n] = (0, eG.z)(t.metrics, e => {
      let t = e.descriptor;
      return t?.advice?._highPriority ?? !1
     });
     e.length && r.push({
      metrics: e,
      scope: t.scope
     }), n.length && i.push({
      metrics: n,
      scope: t.scope
     })
    }
    await this.exportMetrics(this._exporters.beacon, {
     resource: t,
     scopeMetrics: r
    }), await this.exportMetrics(this._exporters.default, {
     resource: t,
     scopeMetrics: i
    })
   } catch (e) {
    console.error("Failed to force flush synchronous metrics", e)
   }
  }
 }
 let eF = console.error.bind(console);

 function eV(e, t, r) {
  let i = !!e[t] && Object.prototype.propertyIsEnumerable.call(e, t);
  Object.defineProperty(e, t, {
   configurable: !0,
   enumerable: i,
   writable: !0,
   value: r
  })
 }
 let e$ = (e, t, r) => {
   if (!e || !e[t]) return void eF("no original function " + String(t) + " to wrap");
   if (!r) {
    eF("no wrapper function"), eF(Error().stack);
    return
   }
   let i = e[t];
   if ("function" != typeof i || "function" != typeof r) return void eF("original object and wrapper must be functions");
   let n = r(i, t);
   return eV(n, "__original", i), eV(n, "__unwrap", () => {
    e[t] === n && eV(e, t, i)
   }), eV(n, "__wrapped", !0), eV(e, t, n), n
  },
  ej = (e, t, r) => {
   if (e) Array.isArray(e) || (e = [e]);
   else {
    eF("must provide one or more modules to patch"), eF(Error().stack);
    return
   }
   t && Array.isArray(t) ? e.forEach(e => {
    t.forEach(t => {
     e$(e, t, r)
    })
   }) : eF("must provide one or more functions to wrap on modules")
  },
  ez = (e, t) => {
   if (!e || !e[t]) {
    eF("no function to unwrap."), eF(Error().stack);
    return
   }
   let r = e[t];
   r.__unwrap ? r.__unwrap() : eF("no original to unwrap to -- has " + String(t) + " already been unwrapped?")
  },
  eW = (e, t) => {
   if (e) Array.isArray(e) || (e = [e]);
   else {
    eF("must provide one or more modules to patch"), eF(Error().stack);
    return
   }
   t && Array.isArray(t) ? e.forEach(e => {
    t.forEach(t => {
     ez(e, t)
    })
   }) : eF("must provide one or more functions to unwrap on modules")
  };

 function eX(e) {
  e && e.logger && ("function" != typeof e.logger ? eF("new logger isn't a function, not replacing") : eF = e.logger)
 }
 eX.wrap = e$, eX.massWrap = ej, eX.unwrap = ez, eX.massUnwrap = eW;
 class eK {
  instrumentationName;
  instrumentationVersion;
  _config = {};
  _tracer;
  _meter;
  _logger;
  _diag;
  constructor(e, t, r) {
   this.instrumentationName = e, this.instrumentationVersion = t, this.setConfig(r), this._diag = p.f.createComponentLogger({
    namespace: e
   }), this._tracer = O.f.getTracer(e, t), this._meter = ey.f.getMeter(e, t), this._logger = g.f.getLogger(e, t), this._updateMetricInstruments()
  }
  _wrap = e$;
  _unwrap = ez;
  _massWrap = ej;
  _massUnwrap = eW;
  get meter() {
   return this._meter
  }
  setMeterProvider(e) {
   this._meter = e.getMeter(this.instrumentationName, this.instrumentationVersion), this._updateMetricInstruments()
  }
  get logger() {
   return this._logger
  }
  setLoggerProvider(e) {
   this._logger = e.getLogger(this.instrumentationName, this.instrumentationVersion)
  }
  getModuleDefinitions() {
   let e = this.init() ?? [];
   return Array.isArray(e) ? e : [e]
  }
  _updateMetricInstruments() {}
  getConfig() {
   return this._config
  }
  setConfig(e) {
   this._config = {
    enabled: !0,
    ...e
   }
  }
  setTracerProvider(e) {
   this._tracer = e.getTracer(this.instrumentationName, this.instrumentationVersion)
  }
  get tracer() {
   return this._tracer
  }
  _runSpanCustomizationHook(e, t, r, i) {
   if (e) try {
    e(r, i)
   } catch (e) {
    this._diag.error("Error running span customization hook due to exception in handler", {
     triggerName: t
    }, e)
   }
  }
 }
 class eq extends eK {
  constructor(e, t, r) {
   super(e, t, r), this._config.enabled && this.enable()
  }
 }
 var eJ = e.i(45455);

 function eY(e, t) {
  let r, i, n = !!window.requestIdleCallback,
   s = () => {
    null != r && clearTimeout(r), null != i && window.cancelIdleCallback(i)
   },
   a = () => {
    try {
     e()
    } finally {
     s()
    }
   };
  return n ? i = window.requestIdleCallback(a, t) : r = setTimeout(a, 0), s
 }
 var eZ = e.i(402596),
  eQ = e.i(326730);
 let e0 = 5 * eJ.w,
  e1 = 5 * eJ.Z;
 class e2 extends eq {
  enabled = !1;
  instrumentationsInit = !1;
  computePressureCounter;
  measurementInterval;
  cleanupObserver;
  cleanupIdleHandle;
  pressureState;
  constructor(e = {}) {
   super("@otter-ai/telemetry/browser-instrumentation-compute-pressure", "1.0.0", e)
  }
  init() {}
  enable() {
   this.enabled || window.PressureObserver && (this.enabled = !0, this.cleanupIdleHandle = eY(() => this.startInstrumentation()))
  }
  disable() {
   this.enabled && (this.cleanupObserver?.(), this.cleanupIdleHandle?.(), clearInterval(this.measurementInterval), this.pressureState = void 0, this.enabled = !1)
  }
  isEnabled() {
   return this.enabled
  }
  async startInstrumentation() {
   let e = window.PressureObserver;
   if (!e) return;
   let t = new e(e => {
    let t = (0, eG._)(e);
    t && (this.pressureState = t.state)
   });
   this.cleanupObserver = () => t.disconnect(), this.measurementInterval = setInterval(() => {
    this.recordInstrumentation()
   }, e0);
   try {
    await t.observe("cpu", {
     sampleInterval: e1
    })
   } catch {}
  }
  recordInstrumentation() {
   this.pressureState && (this.initInstrumentations(), this.computePressureCounter?.add(1, {
    [j.E]: (0, eZ.S)(),
    [W.H]: (0, eQ.t)().pageState,
    "browser.compute_pressure.state": this.pressureState
   }))
  }
  initInstrumentations() {
   if (this.instrumentationsInit) return;
   this.instrumentationsInit = !0;
   let e = (0, c.K)("compute-pressure");
   this.computePressureCounter = e.createCounter("compute_pressure_samples_total")
  }
 }
 var e5 = e.i(268497);
 let e3 = /\/\d+(?=\/|$)/g,
  e4 = /\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?=\/|$)/gi,
  e7 = /\/(?=[\w-]*[A-Za-z])(?=[\w-]*\d)[\w-]{27}(?=\/|$)/g;

 function e6(e) {
  return e.replace(e4, "/:uuid").replace(e7, "/:otid").replace(e3, "/:id")
 }

 function e9(e) {
  return (!(o.$?.production ?? !0) || e.origin.endsWith("otter.ai")) && e.pathname.startsWith("/forward/api/v1")
 }
 let e8 = [50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4, 2e4, 4e4, 6e4];
 class te extends eq {
  enabled = !1;
  originalFetch;
  constructor(e = {}) {
   super("@otter-ai/telemetry/browser-instrumentation-window-fetch", "1.1.0", e)
  }
  init() {}
  enable() {
   if (this.enabled || "function" != typeof window.fetch) return;
   let e = (0, c.K)("window-fetch"),
    t = e.createCounter("requests_total", {
     highPriority: !0
    }),
    r = e.createHistogram("request_duration", {
     unit: e5.f.MILLISECONDS,
     advice: {
      explicitBucketBoundaries: e8
     }
    });
   this.originalFetch || (this.originalFetch = window.fetch.bind(window));
   let i = this.originalFetch;
   window.fetch = (e, n) => {
    let s = performance.now();
    return i(e, n).then(i => {
     try {
      let a = performance.now() - s;
      te.recordFetchTelemetryWith(t, r, e, n, i, a)
     } catch {}
     return i
    }, i => {
     try {
      let a = performance.now() - s,
       o = i instanceof Error ? i : Error(String(i));
      te.recordFetchTelemetryWith(t, r, e, n, o, a)
     } catch {}
     throw i
    })
   }, this.enabled = !0
  }
  disable() {
   this.enabled && (this.originalFetch && (window.fetch = this.originalFetch), this.enabled = !1)
  }
  isEnabled() {
   return this.enabled
  }
  static recordFetchTelemetryWith(e, t, r, i, n, s) {
   let a = r instanceof Request ? r : new Request(r.toString(), i),
    o = new URL(a.url);
   if (!e9(o)) return;
   let c = e6(o.pathname),
    l = !(n instanceof Response) || n.status >= 400,
    u = {
     [j.F]: c,
     [j.U]: a.method,
     [j.E]: (0, eZ.S)()
    },
    h = {
     ...u,
     error: l
    },
    d = {
     ...u,
     error: l,
     ...n instanceof Response ? {
      [j.i]: n.status
     } : {
      [j.Q]: n.name
     }
    };
   e?.add(1, d), t?.record(s, h)
  }
 }
 let tt = 5 * eJ.w,
  tr = {
   unit: e5.f.PERCENTAGE,
   advice: {
    explicitBucketBoundaries: [0, .01, .1, .2, .5, 1, 2, 5, 10, 20]
   }
  };
 class ti extends eq {
  enabled = !1;
  instrumentationsInit = !1;
  longTasksHistogram;
  measurementTimeout;
  cleanupObserver;
  cleanupListeners;
  cleanupIdleHandle;
  currentRoute;
  blockingTotalMs = 0;
  visibleMs = 0;
  visibleSince;
  constructor(e = {}) {
   super("@otter-ai/telemetry/browser-instrumentation-long-task", "1.0.0", e)
  }
  init() {}
  enable() {
   this.enabled || "u" < typeof PerformanceObserver || PerformanceObserver.supportedEntryTypes?.includes("longtask") && (this.enabled = !0, this.cleanupIdleHandle = eY(() => this.startInstrumentation()))
  }
  disable() {
   this.enabled && (this.currentRoute = void 0, this.visibleMs = 0, this.blockingTotalMs = 0, this.visibleSince = void 0, clearTimeout(this.measurementTimeout), this.unpatchHistory(), this.cleanupObserver?.(), this.cleanupListeners?.(), this.cleanupIdleHandle?.(), this.enabled = !1)
  }
  isEnabled() {
   return this.enabled
  }
  startInstrumentation() {
   let e = new PerformanceObserver(e => {
    if ("hidden" === document.visibilityState) return;
    let t = (0, eG.P)(e.getEntries().map(e => e.duration - 50));
    this.blockingTotalMs += t
   });
   e.observe({
    type: "longtask"
   }), this.cleanupObserver = () => e.disconnect(), this.patchHistory();
   let t = () => this.handleRouteChange(),
    r = () => this.handleVisibilityChange();
   window.addEventListener("popstate", t), document.addEventListener("visibilitychange", r), this.cleanupListeners = () => {
    window.removeEventListener("popstate", t), document.removeEventListener("visibilitychange", r)
   }, this.handleRouteChange()
  }
  patchHistory() {
   let e = () => this.handleRouteChange(),
    t = t => function(...r) {
     let i = t.apply(this, r);
     return e(), i
    };
   this._wrap(window.history, "pushState", t), this._wrap(window.history, "replaceState", t)
  }
  unpatchHistory() {
   this._unwrap(window.history, "pushState"), this._unwrap(window.history, "replaceState")
  }
  handleVisibilityChange() {
   let e = "visible" === document.visibilityState;
   if (e) {
    if (e) {
     this.visibleSince = Date.now();
     let e = tt - this.visibleMs;
     clearTimeout(this.measurementTimeout), this.measurementTimeout = setTimeout(() => {
      this.visibleMs = tt, this.visibleSince = Date.now(), this.measureAndReset()
     }, e)
    }
   } else this.visibleSince && (this.visibleMs += Date.now() - this.visibleSince, this.visibleSince = void 0), clearTimeout(this.measurementTimeout)
  }
  handleRouteChange() {
   let e = (0, eZ.S)();
   if (this.currentRoute !== e) {
    if ("visible" === document.visibilityState && this.visibleSince) {
     let e = Date.now();
     this.visibleMs += e - this.visibleSince, this.visibleSince = e
    }
    this.measureAndReset(), this.currentRoute = e
   }
  }
  measureAndReset() {
   this.recordInstrumentation(), this.blockingTotalMs = 0, this.visibleMs = 0, this.visibleSince = void 0, this.handleVisibilityChange()
  }
  recordInstrumentation() {
   if (!this.currentRoute || this.visibleMs < tt) return;
   this.initInstrumentations();
   let e = this.blockingTotalMs / this.visibleMs * 100;
   this.longTasksHistogram?.record(e, {
    [j.E]: this.currentRoute
   })
  }
  initInstrumentations() {
   if (this.instrumentationsInit) return;
   this.instrumentationsInit = !0;
   let e = (0, c.K)("long-task");
   this.longTasksHistogram = e.createHistogram("blocking-ratio", tr)
  }
 }
 let tn = eJ.w,
  ts = [0, +eJ.w, 30 * eJ.w, +eJ.L, 2 * eJ.L, 3 * eJ.L, 5 * eJ.L, 12 * eJ.L, +eJ.E],
  ta = {
   unit: e5.f.BYTES,
   advice: {
    explicitBucketBoundaries: [50 * eJ.g, 100 * eJ.g, 150 * eJ.g, 250 * eJ.g, 300 * eJ.g, 500 * eJ.g, 750 * eJ.g, +eJ.M, 1500 * eJ.g, 2 * eJ.M, 3 * eJ.M, 5 * eJ.M]
   }
  },
  to = {
   unit: e5.f.BYTES,
   advice: {
    explicitBucketBoundaries: [50 * eJ.g, 100 * eJ.g, 150 * eJ.g, 250 * eJ.g, 300 * eJ.g, 500 * eJ.g, 750 * eJ.g, +eJ.M, 1500 * eJ.g, 2 * eJ.M, 3 * eJ.M, 5 * eJ.M]
   }
  };
 class tc extends eq {
  enabled = !1;
  instrumentationsInit = !1;
  heapUsageTotalHistogram;
  heapAllocTotalHistogram;
  cleanupIdleHandle;
  instrumentTimeout;
  startingTimestamp;
  sessionBucketIdx = 0;
  constructor(e = {}) {
   super("@otter-ai/telemetry/browser-instrumentation-memory", "1.0.0", e)
  }
  init() {}
  enable() {
   this.enabled || window.performance.memory && (this.enabled = !0, this.startingTimestamp = Date.now(), this.cleanupIdleHandle = eY(() => this.pollInstrumentation()))
  }
  disable() {
   this.enabled && (this.enabled = !1, clearTimeout(this.instrumentTimeout), this.cleanupIdleHandle?.())
  }
  isEnabled() {
   return this.enabled
  }
  pollInstrumentation() {
   clearTimeout(this.instrumentTimeout);
   let e = Date.now(),
    t = ts[this.sessionBucketIdx];
   if (null != t) {
    if (null == this.startingTimestamp && (this.startingTimestamp = e), e >= this.startingTimestamp + t) {
     for (;;) {
      let t = ts[this.sessionBucketIdx + 1];
      if (!t || e < this.startingTimestamp + t) break;
      this.sessionBucketIdx++
     }
     let t = ts[this.sessionBucketIdx];
     if (null == t) return;
     this.recordInstrumentation({
      sessionDuration: t
     }), this.sessionBucketIdx++
    }
    this.instrumentTimeout = setTimeout(() => this.pollInstrumentation(), tn)
   }
  }
  recordInstrumentation(e) {
   let {
    sessionDuration: t
   } = e;
   this.initInstrumentations();
   let r = window.performance.memory,
    i = {
     [W.G]: t,
     [W.H]: (0, eQ.t)().pageState,
     [j.E]: (0, eZ.S)()
    };
   r?.usedJSHeapSize != null && this.heapUsageTotalHistogram?.record(r.usedJSHeapSize, i), r?.totalJSHeapSize != null && this.heapAllocTotalHistogram?.record(r.totalJSHeapSize, i)
  }
  initInstrumentations() {
   if (this.instrumentationsInit) return;
   this.instrumentationsInit = !0;
   let e = (0, c.K)("browser-memory");
   this.heapUsageTotalHistogram = e.createHistogram("js-heap.total-used", ta), this.heapAllocTotalHistogram = e.createHistogram("js-heap.total-allocated", to)
  }
 }
 let tl = {
   unit: e5.f.BYTES,
   advice: {
    explicitBucketBoundaries: [1e3, 2e3, 3e3, 4e3, 5e3, 6e3, 7e3, 8e3]
   }
  },
  tu = {
   unit: e5.f.BYTES,
   advice: {
    explicitBucketBoundaries: [.1 * eJ.x, .5 * eJ.x, +eJ.x, 2 * eJ.x, 3 * eJ.x, 4 * eJ.x, 5 * eJ.x]
   }
  },
  th = {
   unit: e5.f.BYTES,
   advice: {
    explicitBucketBoundaries: [+eJ.g, 5 * eJ.g, 10 * eJ.g, 50 * eJ.g, 100 * eJ.g, 200 * eJ.g, 500 * eJ.g, +eJ.M, 2 * eJ.M]
   }
  },
  td = {
   unit: e5.f.BYTES,
   advice: {
    explicitBucketBoundaries: [+eJ.g, 5 * eJ.g, 10 * eJ.g, 50 * eJ.g, 100 * eJ.g, 200 * eJ.g, 500 * eJ.g, +eJ.M, 2 * eJ.M]
   }
  },
  tg = {
   unit: e5.f.BYTES,
   advice: {
    explicitBucketBoundaries: [+eJ.g, 2 * eJ.g, 5 * eJ.g, 10 * eJ.g, 20 * eJ.g, 50 * eJ.g, 100 * eJ.g, +eJ.M]
   }
  };
 class tm extends eq {
  enabled = !1;
  cleanupIdleHandle;
  constructor(e = {}) {
   super("@otter-ai/telemetry/browser-instrumentation-storage", "1.0.0", e)
  }
  init() {}
  enable() {
   this.enabled || (this.cleanupIdleHandle = eY(() => {
    let e = (0, c.K)("web-storage");
    tm.recordCookieUsage(e), tm.recordLocalStorageUsage(e), tm.recordTotalUsage(e)
   }), this.enabled = !0)
  }
  disable() {
   this.enabled && (this.cleanupIdleHandle?.(), this.enabled = !1)
  }
  isEnabled() {
   return this.enabled
  }
  static recordCookieUsage(e) {
   try {
    if (null == document.cookie) return;
    let t = document.cookie.length;
    e.createHistogram("cookie.usage-total", tl).record(t)
   } catch {}
  }
  static recordLocalStorageUsage(e) {
   try {
    if (null == window.localStorage) return;
    let t = 0;
    for (let e = 0; e < localStorage.length; e++) {
     let r = localStorage.key(e);
     if (null == r) continue;
     t += r.length;
     let i = localStorage.getItem(r);
     null != i && (t += i.length)
    }
    let r = 2 * t;
    e.createHistogram("localstorage.usage-total", tu).record(r)
   } catch {}
  }
  static async recordTotalUsage(e) {
   try {
    if (!navigator.storage?.estimate) return;
    let t = await navigator.storage.estimate();
    if (t.usageDetails?.indexedDB != null && e.createHistogram("indexeddb.usage-total", th).record(t.usageDetails.indexedDB), null != t.usage && e.createHistogram("usage-total", td).record(t.usage), null != t.usage && null != t.quota) {
     let r = Math.max(t.quota - t.usage, 0);
     e.createHistogram("quota-unused", tg).record(r)
    }
   } catch {}
  }
 }
 let tp = ["chrome-extension://", "moz-extension://", "safari-extension://", "@webkit-masked-url://", "ms-browser-extension://"],
  t_ = /https?:\/\/[^\s]+/,
  tf = ["otter.ai", "localhost"],
  tb = ["webpack-dev-server:", "webpack-internal:", "blob:", "data:", "file:"];

 function ty(e) {
  let t = e.stack;
  return !!t && tp.some(e => t.includes(e))
 }

 function tS(e) {
  let t = e.stack;
  if (!t) return !1;
  let r = t.match(t_);
  if (!r) return !1;
  try {
   let e = new URL(r[0]);
   if (tb.includes(e.protocol)) return !1;
   return !tf.some(t => e.hostname === t || e.hostname.endsWith(`.${t}`))
  } catch {
   return !1
  }
 }
 let tv = "unhandled-errors",
  tw = [/Object Not Found Matching Id:\d+, MethodName:\w+, ParamCount:\d+/];
 class tT extends eq {
  enabled = !1;
  errorHandler;
  rejectionHandler;
  constructor(e = {}) {
   super("@otter-ai/telemetry/browser-instrumentation-unhandled-errors", "1.0.0", e)
  }
  init() {}
  enable() {
   if (this.enabled || "u" < typeof globalThis) return;
   let e = (0, c.K)(tv).createCounter("errors_total"),
    t = (0, c.$)(tv);
   this.errorHandler = r => {
    try {
     tT.handleUncaughtException(e, t, r)
    } catch {}
   }, this.rejectionHandler = r => {
    try {
     tT.handleUnhandledRejection(e, t, r)
    } catch {}
   }, globalThis.addEventListener("error", this.errorHandler), globalThis.addEventListener("unhandledrejection", this.rejectionHandler), this.enabled = !0
  }
  disable() {
   this.enabled && (this.errorHandler && globalThis.removeEventListener("error", this.errorHandler), this.rejectionHandler && globalThis.removeEventListener("unhandledrejection", this.rejectionHandler), this.errorHandler = void 0, this.rejectionHandler = void 0, this.enabled = !1)
  }
  isEnabled() {
   return this.enabled
  }
  static shouldExcludeError(e) {
   return tw.some(t => t.test(e.message))
  }
  static recordError(e, t, r, i, n = "UnknownSource") {
   tT.shouldExcludeError(i) || (e?.add(1, {
    [j.Q]: i.name || j.N,
    [W.M]: r,
    [j.E]: (0, eZ.S)()
   }), t?.error({
    eventName: r,
    error: i,
    attributes: {
     "error.source": n
    }
   }))
  }
  static handleUncaughtException(e, t, r) {
   let i = r.error;
   !(i instanceof Error) || ty(i) || tS(i) || tT.recordError(e, t, "UncaughtException", i, r.filename)
  }
  static handleUnhandledRejection(e, t, r) {
   let i = r.reason,
    n = i instanceof Error ? i : Error(String(i ?? ""));
   i instanceof Error && (ty(i) || tS(i)) || tT.recordError(e, t, "UnhandledRejection", n)
  }
 }
 let tA = new Set(["/api/v2/client/speech_update", "/api/v2/client/speech", "/api/v2/client/session_update"]),
  tM = {
   unit: e5.f.MILLISECONDS,
   advice: {
    explicitBucketBoundaries: [50, 100, 200, 500, eJ.Z, 2 * eJ.Z, 5 * eJ.Z, 10 * eJ.Z, 20 * eJ.Z, 40 * eJ.Z, eJ.w]
   }
  },
  tE = {
   unit: e5.f.MILLISECONDS,
   advice: {
    explicitBucketBoundaries: [5 * eJ.Z, 20 * eJ.Z, +eJ.w, 5 * eJ.w, 20 * eJ.w, +eJ.L, 2 * eJ.L, 5 * eJ.L]
   }
  },
  tx = {
   unit: e5.f.BYTES_PER_SECOND,
   advice: {
    explicitBucketBoundaries: [+eJ.p, 2 * eJ.p, 5 * eJ.p, 10 * eJ.p, 20 * eJ.p, 50 * eJ.p, 100 * eJ.p]
   }
  },
  tO = {
   unit: e5.f.BYTES_PER_SECOND,
   advice: {
    explicitBucketBoundaries: [+eJ.p, 2 * eJ.p, 5 * eJ.p, 10 * eJ.p, 20 * eJ.p, 50 * eJ.p, 100 * eJ.p]
   }
  };
 class tI extends eq {
  textEncoder = new TextEncoder;
  enabled = !1;
  originalWebsocket;
  originalWebsocketConstructor;
  originalWebsocketSend;
  instrumentationsInit = !1;
  openCounter;
  errorCounter;
  closeCounter;
  connectionLatencyHistogram;
  openDurationHistogram;
  outgoingThroughputHistogram;
  incomingThroughputHistogram;
  instrumentedInstanceMeta = new Map;
  constructor(e = {}) {
   super("@otter-ai/telemetry/browser-instrumentation-websocket", "1.0.0", e)
  }
  init() {}
  enable() {
   this.enabled || (this.enabled = !0, this.wrapWebSocket())
  }
  disable() {
   this.enabled && (this.enabled = !1, this.unwrapWebSocket())
  }
  isEnabled() {
   return this.enabled
  }
  initInstrumentations() {
   if (this.instrumentationsInit) return;
   this.instrumentationsInit = !0;
   let e = (0, c.K)("websocket");
   this.openCounter = e.createCounter("open-event"), this.errorCounter = e.createCounter("error-event"), this.closeCounter = e.createCounter("close-event"), this.connectionLatencyHistogram = e.createHistogram("connection-latency", tM), this.openDurationHistogram = e.createHistogram("open-duration", tE), this.outgoingThroughputHistogram = e.createHistogram("outgoing-payload.throughput", tx), this.incomingThroughputHistogram = e.createHistogram("incoming-payload.throughput", tO)
  }
  wrapWebSocket() {
   let e = window.WebSocket;
   this.originalWebsocket = e;
   let t = e => this.instrumentWebSocket(e),
    r = (e, t) => this.instrumentWebSocketSend(e, t),
    i = function(r, n) {
     let s = [r, n];
     if (!new.target) return Reflect.apply(e, this, s);
     let a = new.target === i ? e : new.target,
      o = Reflect.construct(e, s, a);
     return t(o), o
    };
   for (let t of [...Object.getOwnPropertyNames(e), ...Object.getOwnPropertySymbols(e)]) {
    let r = Object.getOwnPropertyDescriptor(e, t);
    Object.defineProperty(i, t, r)
   }
   this.originalWebsocketConstructor = e.prototype.constructor, e.prototype.constructor = i, window.WebSocket = i;
   let n = window.WebSocket.prototype.send;
   this.originalWebsocketSend = n, WebSocket.prototype.send = function(...e) {
    n.apply(this, e), r(this, e[0])
   }
  }
  unwrapWebSocket() {
   this.originalWebsocket && (this.originalWebsocketSend && (window.WebSocket.prototype.send = this.originalWebsocketSend, this.originalWebsocketSend = void 0), this.originalWebsocketConstructor && (this.originalWebsocket.prototype.constructor = this.originalWebsocketConstructor, this.originalWebsocketConstructor = void 0), window.WebSocket = this.originalWebsocket, this.originalWebsocket = void 0)
  }
  instrumentWebSocket(e) {
   let t = new URL(e.url).pathname;
   if (!tA.has(t)) return;
   this.initInstrumentations();
   let r = Date.now(),
    i = {
     [j.E]: t
    };
   this.instrumentedInstanceMeta.set(e, {
    incomingMsgSize: 0,
    outgoingMsgSize: 0,
    openTimestamp: null
   }), e.addEventListener("open", () => {
    this.openCounter?.add(1, i);
    let t = Date.now();
    this.connectionLatencyHistogram?.record(t - r, i);
    let n = this.instrumentedInstanceMeta.get(e);
    n && (n.openTimestamp = t)
   }), e.addEventListener("message", t => {
    let r = this.instrumentedInstanceMeta.get(e);
    if (!r) return;
    let i = this.getMessageByteSize(t.data);
    r.incomingMsgSize = r.incomingMsgSize + (i ?? 0)
   }), e.addEventListener("error", () => {
    this.errorCounter?.add(1, i)
   }), e.addEventListener("close", t => {
    let r = t.code,
     n = {
      ...i,
      "websocket.close.code": r
     };
    this.closeCounter?.add(1, n);
    let s = this.instrumentedInstanceMeta.get(e);
    if (!s || (this.instrumentedInstanceMeta.delete(e), null == s.openTimestamp)) return;
    let a = Date.now() - s.openTimestamp;
    this.openDurationHistogram?.record(a, n), a <= 0 || (this.incomingThroughputHistogram?.record(s.incomingMsgSize / (a / eJ.Z), i), this.outgoingThroughputHistogram?.record(s.outgoingMsgSize / (a / eJ.Z), i))
   })
  }
  instrumentWebSocketSend(e, t) {
   let r = this.instrumentedInstanceMeta.get(e);
   if (!r) return;
   let i = this.getMessageByteSize(t);
   r.outgoingMsgSize = r.outgoingMsgSize + (i ?? 0)
  }
  getMessageByteSize(e) {
   return e instanceof ArrayBuffer || ArrayBuffer.isView(e) ? e.byteLength : "string" == typeof e ? this.textEncoder.encode(e).length : e instanceof Blob ? e.size : null
  }
 }
 let tR = [50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4, 2e4, 4e4, 6e4],
  tC = new WeakMap;
 class tP extends eq {
  enabled = !1;
  originalOpen;
  originalSend;
  constructor(e = {}) {
   super("@otter-ai/telemetry/browser-instrumentation-xml-http-request", "1.1.0", e)
  }
  init() {}
  enable() {
   if (this.enabled || "u" < typeof XMLHttpRequest) return;
   let e = (0, c.K)("xml-http-request"),
    t = e.createCounter("requests_total", {
     highPriority: !0
    }),
    r = e.createHistogram("request_duration", {
     unit: e5.f.MILLISECONDS,
     advice: {
      explicitBucketBoundaries: tR
     }
    }),
    i = XMLHttpRequest.prototype;
   this.originalOpen || (this.originalOpen = i.open), this.originalSend || (this.originalSend = i.send);
   let n = this.originalOpen,
    s = this.originalSend;
   i.open = function(e, t, r = !0, i, s) {
    return !1 !== r && tC.set(this, {
     method: e,
     url: t
    }), n.call(this, e, t, r, i, s)
   }, i.send = function(e) {
    let i = tC.get(this);
    i && (i.startTime = performance.now());
    let n = () => {
     let e = i?.startTime ? performance.now() - i.startTime : void 0;
     tC.delete(this);
     try {
      tP.recordXHRTelemetryWith(t, r, i, this, e)
     } catch {}
    };
    return this.addEventListener("loadend", n, {
     once: !0
    }), s.call(this, e)
   }, this.enabled = !0
  }
  disable() {
   if (!this.enabled) return;
   let e = XMLHttpRequest.prototype;
   this.originalOpen && (e.open = this.originalOpen), this.originalSend && (e.send = this.originalSend), this.enabled = !1
  }
  isEnabled() {
   return this.enabled
  }
  static recordXHRTelemetryWith(e, t, r, i, n) {
   let s;
   if (!r) return;
   try {
    s = new URL(r.url, window.location.origin)
   } catch {
    return
   }
   if (!e9(s)) return;
   let a = e6(s.pathname),
    o = i.status,
    c = 0 === o || o >= 400,
    l = {
     [j.F]: a,
     [j.U]: r.method,
     [j.E]: (0, eZ.S)()
    },
    u = {
     ...l,
     error: c
    },
    h = {
     ...l,
     error: c,
     ...o > 0 ? {
      [j.i]: o
     } : {
      [j.Q]: "NetworkError"
     }
    };
   e?.add(1, h), void 0 !== n && t?.record(n, u)
  }
 }
 var tN = e.i(603472);
 let tL = !1,
  tk = !1;
 async function tU() {
  try {
   if (!window.crashReport || tk) return;
   tk = !0, await window.crashReport.initialize(1024), tB(W.f, (0, z.P)()), tB(j.r, o.$?.version.number), tB(j.x, o.$?.app.id), tB(W.s, en()), tB(W.V, (0, z.Y)()), tB(W._, (0, z.U)()), tB(W.Q, (0, z.s)()), (0, z.k)(() => {
    tB(W.V, (0, z.Y)())
   }), (0, z.T)(() => {
    tB(W._, (0, z.U)())
   }), (0, z.u)(() => {
    tB(W.Q, (0, z.s)())
   })
  } catch {}
 }
 async function tB(e, t) {
  try {
   if (!window.crashReport) return;
   null == t ? window.crashReport.delete(e) : window.crashReport.set(e, String(t))
  } catch {}
 }
 var tD = e.i(463299),
  tG = e.i(117686),
  tH = e.i(855857);
 e.s(["f", 0, function() {
  try {
   (0, d.R)(), (0, tG.V)(), (0, tD.J)(), (0, tH.N)(), (0, a.G)(), u(), tU(),
    function(e) {
     try {
      {
       if (!o.$?.openTelemetry?.enabled || tL) return null;
       tL = !0;
       let t = o.$.openTelemetry.collectorEndpoint,
        r = o.$.openTelemetry.options;
       em(), e({
        baseUrl: t,
        ...r
       })
      }
     } catch (e) {
      return console.error("Failed to initialize OpenTelemetry", e), null
     }
    }(e => {
     ! function(e) {
      let {
       baseUrl: t,
       resourceAttrs: r
      } = e, i = new T(new eb({
       baseUrl: t
      })), n = new B({
       resource: V(X(r)),
       processors: [i],
       logRecordLimits: {
        attributeValueLengthLimit: 8192
       }
      });
      g.f.setGlobalLoggerProvider(n)
     }(e);
     let {
      forceFlush: t
     } = function(e) {
      let {
       baseUrl: t,
       resourceAttrs: r
      } = e, i = new eI({
       baseUrl: t
      }), n = new eR({
       baseUrl: t
      }), a = !(0, s.G)(), o = new eS.PeriodicExportingMetricReader({
       ...ew,
       ...a && eA,
       exporter: i
      }), c = new eH({
       exporters: {
        default: i,
        beacon: n
       },
       resource: V(X(r)),
       readers: [o],
       views: [{
        instrumentName: "*",
        attributesProcessors: [new eP]
       }]
      });
      return ey.f.setGlobalMeterProvider(c), {
       forceFlush: () => c.forceFlushSync()
      }
     }(e);
     (0, tN.t)(!0),
     function(e) {
      let t = e.tracerProvider || O.f.getTracerProvider(),
       r = e.meterProvider || ey.f.getMeterProvider(),
       i = e.loggerProvider || g.f.getLoggerProvider(),
       n = e.instrumentations?.flat() ?? [];
      for (let e = 0, s = n.length; e < s; e++) {
       let s = n[e];
       t && s.setTracerProvider(t), r && s.setMeterProvider(r), i && s.setLoggerProvider && s.setLoggerProvider(i), s.getConfig().enabled || s.enable()
      }
     }({
      instrumentations: [new te, new tP, new tT, new tc, new tm, new tI, new ti, new e2]
     }), window.addEventListener("pagehide", e => {
      e.persisted || t()
     }, {
      capture: !0
     })
    })
  } catch (e) {
   (0, n.N)("INTEGRATION_ERROR", {
    ErrorType: "IntegrationInitError",
    ErrorMessage: `Failed to initialize integrations: ${JSON.stringify(e)}`
   })
  }
 }], 837520)
}]);

//# sourceMappingURL=23tglm0j_okc3.js.map