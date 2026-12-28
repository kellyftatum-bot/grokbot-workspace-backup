(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 909305, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(394391),
  n = e.i(986787),
  o = e.i(585817),
  s = e.i(994891);

 function c(e, t) {
  let r = new Set(t);
  return e.filter(e => !r.has(e))
 }
 var u = class extends o.f {
   #e;
   #t;
   #r;
   #n;
   #o;
   #s;
   #c;
   #u;
   #a;
   #i = [];
   constructor(e, t, r) {
    super(), this.#e = e, this.#n = r, this.#r = [], this.#o = [], this.#t = [], this.setQueries(t)
   }
   onSubscribe() {
    1 === this.listeners.size && this.#o.forEach(e => {
     e.subscribe(t => {
      this.#l(e, t)
     })
    })
   }
   onUnsubscribe() {
    this.listeners.size || this.destroy()
   }
   destroy() {
    this.listeners = new Set, this.#o.forEach(e => {
     e.destroy()
    })
   }
   setQueries(e, t) {
    this.#r = e, this.#n = t, r.f.batch(() => {
     let e = this.#o,
      t = this.#f(this.#r);
     t.forEach(e => e.observer.setOptions(e.defaultedQueryOptions));
     let r = t.map(e => e.observer),
      n = r.map(e => e.getCurrentResult()),
      o = e.length !== r.length,
      u = r.some((t, r) => t !== e[r]),
      a = o || u,
      i = !!a || n.some((e, t) => {
       let r = this.#t[t];
       return !r || !(0, s.U)(e, r)
      });
     (a || i) && (a && (this.#i = t, this.#o = r), this.#t = n, this.hasListeners() && (a && (c(e, r).forEach(e => {
      e.destroy()
     }), c(r, e).forEach(e => {
      e.subscribe(t => {
       this.#l(e, t)
      })
     })), this.#d()))
    })
   }
   getCurrentResult() {
    return this.#t
   }
   getQueries() {
    return this.#o.map(e => e.getCurrentQuery())
   }
   getObservers() {
    return this.#o
   }
   getOptimisticResult(e, t) {
    let r = this.#f(e),
     n = r.map(e => e.observer.getOptimisticResult(e.defaultedQueryOptions)),
     o = r.map(e => e.defaultedQueryOptions.queryHash);
    return [n, e => this.#p(e ?? n, t, o), () => this.#v(n, r)]
   }
   #v(e, t) {
    return t.map((r, n) => {
     let o = e[n];
     return r.defaultedQueryOptions.notifyOnChangeProps ? o : r.observer.trackResult(o, e => {
      t.forEach(t => {
       t.observer.trackProp(e)
      })
     })
    })
   }
   #p(e, t, r) {
    if (t) {
     let n = this.#a,
      o = void 0 !== r && void 0 !== n && (n.length !== r.length || r.some((e, t) => e !== n[t]));
     return (!this.#s || this.#t !== this.#u || o || t !== this.#c) && (this.#c = t, this.#u = this.#t, void 0 !== r && (this.#a = r), this.#s = (0, s.B)(this.#s, t(e))), this.#s
    }
    return e
   }
   #f(e) {
    let t = new Map;
    this.#o.forEach(e => {
     let r = e.options.queryHash;
     if (!r) return;
     let n = t.get(r);
     n ? n.push(e) : t.set(r, [e])
    });
    let r = [];
    return e.forEach(e => {
     let o = this.#e.defaultQueryOptions(e),
      s = t.get(o.queryHash)?.shift() ?? new n.f(this.#e, o);
     r.push({
      defaultedQueryOptions: o,
      observer: s
     })
    }), r
   }
   #l(e, t) {
    let r = this.#o.indexOf(e);
    if (-1 !== r) {
     var n;
     let e;
     this.#t = (n = this.#t, (e = n.slice(0))[r] = t, e), this.#d()
    }
   }
   #d() {
    if (this.hasListeners()) {
     let e = this.#s,
      t = this.#v(this.#t, this.#i);
     e !== this.#p(t, this.#n?.combine) && r.f.batch(() => {
      this.listeners.forEach(e => {
       e(this.#t)
      })
     })
    }
   }
  },
  a = e.i(376217),
  i = e.i(126148),
  l = e.i(523361),
  f = e.i(288671),
  d = e.i(39754);
 e.s(["f", 0, function({
  queries: e,
  ...o
 }, c) {
  let p = (0, a.d)(c),
   v = (0, i.f)(),
   h = (0, l.f)(),
   b = t.useMemo(() => e.map(e => {
    let t = p.defaultQueryOptions(e);
    return t._optimisticResults = v ? "isRestoring" : "optimistic", t
   }), [e, p, v]);
  b.forEach(e => {
   (0, d.p)(e);
   let t = p.getQueryCache().get(e.queryHash);
   (0, f.l)(e, h, t)
  }), (0, f.E)(h);
  let [S] = t.useState(() => new u(p, b, o)), [y, E, O] = S.getOptimisticResult(b, o.combine), g = !v && !1 !== o.subscribed;
  t.useSyncExternalStore(t.useCallback(e => g ? S.subscribe(r.f.batchCalls(e)) : s.z, [S, g]), () => S.getCurrentResult(), () => S.getCurrentResult()), t.useEffect(() => {
   S.setQueries(b, o)
  }, [b, o, S]);
  let _ = y.some((e, t) => (0, d.Q)(b[t], e)) ? y.flatMap((e, t) => {
   let r = b[t];
   if (r) {
    let t = new n.f(p, r);
    if ((0, d.Q)(r, e)) return (0, d.X)(r, t, h);
    (0, d.t)(e, v) && (0, d.X)(r, t, h)
   }
   return []
  }) : [];
  if (_.length > 0) throw Promise.all(_);
  let R = y.find((e, t) => {
   let r = b[t];
   return r && (0, f.P)({
    result: e,
    errorResetBoundary: h,
    throwOnError: r.throwOnError,
    query: p.getQueryCache().get(r.queryHash),
    suspense: r.suspense
   })
  });
  if (R?.error) throw R.error;
  return E(O())
 }], 909305)
}, 108186, e => {
 "use strict";
 var t = e.i(606214);
 let r = Symbol(""),
  n = (e, t, r) => (t.has(r) ? t : t.set(r, e())).get(r),
  o = new WeakMap,
  s = e => "function" == typeof(null == e ? void 0 : e.then);

 function c(e = () => {
  try {
   return window.localStorage
  } catch (e) {
   return
  }
 }, t) {
  var r;
  let n, o, u, a, i = {
   getItem: (r, c) => {
    var u, a;
    let i = e => {
      if (n !== (e = e || "")) {
       try {
        o = JSON.parse(e, null == t ? void 0 : t.reviver)
       } catch (e) {
        return c
       }
       n = e
      }
      return o
     },
     l = null != (a = null == (u = e()) ? void 0 : u.getItem(r)) ? a : null;
    return s(l) ? l.then(i) : i(l)
   },
   setItem: (r, n) => {
    var o;
    return null == (o = e()) ? void 0 : o.setItem(r, JSON.stringify(n, null == t ? void 0 : t.replacer))
   },
   removeItem: t => {
    var r;
    return null == (r = e()) ? void 0 : r.removeItem(t)
   }
  };
  try {
   u = null == (r = e()) ? void 0 : r.subscribe
  } catch (e) {}
  return !u && "u" > typeof window && "function" == typeof window.addEventListener && window.Storage && (u = (t, r) => {
   if (!(e() instanceof window.Storage)) return () => {};
   let n = n => {
    n.storageArea === e() && n.key === t && r(n.newValue)
   };
   return window.addEventListener("storage", n), () => {
    window.removeEventListener("storage", n)
   }
  }), u && (a = u, i.subscribe = (e, t, r) => a(e, e => {
   let n;
   try {
    n = JSON.parse(e || "")
   } catch (e) {
    n = r
   }
   t(n)
  })), i
 }
 let u = c(),
  a = (e, t, r) => (t.has(r) ? t : t.set(r, e())).get(r),
  i = new WeakMap,
  l = () => void 0;
 e.s(["s", 0, r, "N", 0, function(e, n, o = u, c) {
  let a = null == c ? void 0 : c.getOnInit,
   i = (0, t.g)(a ? o.getItem(e, n) : n);
  return i.onMount = t => {
   var r;
   return t(o.getItem(e, n)), null == (r = o.subscribe) ? void 0 : r.call(o, e, t, n)
  }, (0, t.g)(e => e(i), (t, c, u) => {
   let a = "function" == typeof u ? u(t(i)) : u;
   return a === r ? (c(i, n), o.removeItem(e)) : s(a) ? a.then(t => (c(i, t), o.setItem(e, t))) : (c(i, a), o.setItem(e, a))
  })
 }, "j", 0, c, "k", 0, function(e, r, s = Object.is) {
  var c;
  let u, a;
  return c = () => {
   let n = Symbol(),
    o = (0, t.g)(t => {
     let c = t(o);
     return (([e, t]) => {
      if (t === n) return r(e);
      let o = r(e, t);
      return s(t, o) ? t : o
     })([t(e), c])
    });
   return o.init = n, o
  }, u = n(() => new WeakMap, o, e), a = n(() => new WeakMap, u, r), n(c, a, s)
 }, "u", 0, function(e, r = l) {
  var n;
  let o;
  return n = () => {
   let n = new WeakMap,
    o = new WeakMap,
    s = (0, t.g)(0),
    c = (0, t.g)([]);
   c.INTERNAL_onInit = e => {
    e.set(c, [() => e.set(s, e => e + 1)])
   };
   let u = (0, t.g)(t => {
    let a;
    t(s);
    try {
     a = t(u)
    } catch (e) {}
    let i = t(e);
    if ("function" != typeof(null == i ? void 0 : i.then)) return {
     v: i
    };
    if (i !== (null == a ? void 0 : a.p) && i.then(e => {
      o.set(i, e);
      let [r] = t(c);
      r()
     }, e => {
      n.set(i, e);
      let [r] = t(c);
      r()
     }), n.has(i)) throw n.get(i);
    return o.has(i) ? {
     p: i,
     v: o.get(i)
    } : a && "v" in a ? {
     p: i,
     f: r(a.v),
     v: a.v
    } : {
     p: i,
     f: r()
    }
   });
   return u.init = void 0, (0, t.g)(e => {
    let t = e(u);
    return "f" in t ? t.f : t.v
   }, (t, r, ...n) => r(e, ...n))
  }, o = a(() => new WeakMap, i, e), a(n, o, r)
 }])
}, 972065, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.resetGlobalState = r.useEventSource = r.ReadyState = r.useSocketIO = r.default = void 0;
 var n = e.r(724872);
 Object.defineProperty(r, "default", {
  enumerable: !0,
  get: function() {
   return n.useWebSocket
  }
 });
 var o = e.r(23544);
 Object.defineProperty(r, "useSocketIO", {
  enumerable: !0,
  get: function() {
   return o.useSocketIO
  }
 });
 var s = e.r(278254);
 Object.defineProperty(r, "ReadyState", {
  enumerable: !0,
  get: function() {
   return s.ReadyState
  }
 });
 var c = e.r(491343);
 Object.defineProperty(r, "useEventSource", {
  enumerable: !0,
  get: function() {
   return c.useEventSource
  }
 });
 var u = e.r(820578);
 Object.defineProperty(r, "resetGlobalState", {
  enumerable: !0,
  get: function() {
   return u.resetGlobalState
  }
 })
}, 823777, (e, t, r) => {
 "use strict";
 var n = e.e && e.e.__assign || function() {
  return (n = Object.assign || function(e) {
   for (var t, r = 1, n = arguments.length; r < n; r++)
    for (var o in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
   return e
  }).apply(this, arguments)
 };
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.attachListeners = void 0;
 var o = e.r(735241),
  s = e.r(578177),
  c = e.r(278254),
  u = e.r(820578),
  a = function(e, t, r, n) {
   e.onmessage = function(e) {
    var o;
    t.current.onMessage && t.current.onMessage(e), "number" == typeof(null == n ? void 0 : n.current) && (n.current = Date.now()), "function" == typeof t.current.filter && !0 !== t.current.filter(e) || t.current.heartbeat && "boolean" != typeof t.current.heartbeat && (null == (o = t.current.heartbeat) ? void 0 : o.returnMessage) === e.data || r(e)
   }
  },
  i = function(e, t, r, n, o) {
   e.onopen = function(u) {
    if (t.current.onOpen && t.current.onOpen(u), n.current = 0, r(c.ReadyState.OPEN), t.current.heartbeat && e instanceof WebSocket) {
     var a = "boolean" == typeof t.current.heartbeat ? void 0 : t.current.heartbeat;
     o.current = Date.now(), (0, s.heartbeat)(e, o, a)
    }
   }
  },
  l = function(e, t, r, n, o) {
   var s;
   return c.isEventSourceSupported && e instanceof EventSource ? function() {} : ((0, u.assertIsWebSocket)(e, t.current.skipAssert), e.onclose = function(e) {
    var u;
    if (t.current.onClose && t.current.onClose(e), r(c.ReadyState.CLOSED), t.current.shouldReconnect && t.current.shouldReconnect(e)) {
     var a = null != (u = t.current.reconnectAttempts) ? u : c.DEFAULT_RECONNECT_LIMIT;
     if (o.current < a) {
      var i = "function" == typeof t.current.reconnectInterval ? t.current.reconnectInterval(o.current) : t.current.reconnectInterval;
      s = window.setTimeout(function() {
       o.current++, n()
      }, null != i ? i : c.DEFAULT_RECONNECT_INTERVAL_MS)
     } else t.current.onReconnectStop && t.current.onReconnectStop(a), console.warn("Max reconnect attempts of ".concat(a, " exceeded"))
    }
   }, function() {
    return s && window.clearTimeout(s)
   })
  },
  f = function(e, t, r, o, s) {
   var u;
   return e.onerror = function(a) {
     var i;
     if (t.current.onError && t.current.onError(a), c.isEventSourceSupported && e instanceof EventSource && (t.current.onClose && t.current.onClose(n(n({}, a), {
       code: 1006,
       reason: "An error occurred with the EventSource: ".concat(a),
       wasClean: !1
      })), r(c.ReadyState.CLOSED), e.close()), t.current.retryOnError)
      if (s.current < (null != (i = t.current.reconnectAttempts) ? i : c.DEFAULT_RECONNECT_LIMIT)) {
       var l = "function" == typeof t.current.reconnectInterval ? t.current.reconnectInterval(s.current) : t.current.reconnectInterval;
       u = window.setTimeout(function() {
        s.current++, o()
       }, null != l ? l : c.DEFAULT_RECONNECT_INTERVAL_MS)
      } else t.current.onReconnectStop && t.current.onReconnectStop(t.current.reconnectAttempts), console.warn("Max reconnect attempts of ".concat(t.current.reconnectAttempts, " exceeded"))
    },
    function() {
     return u && window.clearTimeout(u)
    }
  };
 r.attachListeners = function(e, t, r, n, s, u, d) {
  var p, v, h, b = t.setLastMessage,
   S = t.setReadyState;
  return r.current.fromSocketIO && (p = (0, o.setUpSocketIOPing)(d)), a(e, r, b, u), i(e, r, S, s, u), v = l(e, r, S, n, s), h = f(e, r, S, n, s),
   function() {
    S(c.ReadyState.CLOSING), v(), h(), e.close(), p && clearInterval(p)
   }
 }
}, 684761, (e, t, r) => {
 "use strict";
 var n = e.e && e.e.__assign || function() {
  return (n = Object.assign || function(e) {
   for (var t, r = 1, n = arguments.length; r < n; r++)
    for (var o in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
   return e
  }).apply(this, arguments)
 };
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.attachSharedListeners = void 0;
 var o = e.r(20004),
  s = e.r(278254),
  c = e.r(361732),
  u = e.r(735241),
  a = e.r(578177),
  i = function(e, t, r) {
   e.onmessage = function(e) {
    (0, c.getSubscribers)(t).forEach(function(t) {
     var n;
     t.optionsRef.current.onMessage && t.optionsRef.current.onMessage(e), "number" == typeof(null == (n = null == t ? void 0 : t.lastMessageTime) ? void 0 : n.current) && (t.lastMessageTime.current = Date.now()), "function" == typeof t.optionsRef.current.filter && !0 !== t.optionsRef.current.filter(e) || r && "boolean" != typeof r && (null == r ? void 0 : r.returnMessage) === e.data || t.setLastMessage(e)
    })
   }
  },
  l = function(e, t, r) {
   e.onopen = function(n) {
    var o = (0, c.getSubscribers)(t);
    o.forEach(function(t) {
     t.reconnectCount.current = 0, t.optionsRef.current.onOpen && t.optionsRef.current.onOpen(n), t.setReadyState(s.ReadyState.OPEN), r && e instanceof WebSocket && (t.lastMessageTime.current = Date.now())
    }), r && e instanceof WebSocket && (0, a.heartbeat)(e, o.map(function(e) {
     return e.lastMessageTime
    }), "boolean" == typeof r ? void 0 : r)
   }
  },
  f = function(e, t) {
   e instanceof WebSocket && (e.onclose = function(e) {
    (0, c.getSubscribers)(t).forEach(function(t) {
     t.optionsRef.current.onClose && t.optionsRef.current.onClose(e), t.setReadyState(s.ReadyState.CLOSED)
    }), delete o.sharedWebSockets[t], (0, c.getSubscribers)(t).forEach(function(t) {
     var r;
     if (t.optionsRef.current.shouldReconnect && t.optionsRef.current.shouldReconnect(e)) {
      var n = null != (r = t.optionsRef.current.reconnectAttempts) ? r : s.DEFAULT_RECONNECT_LIMIT;
      if (t.reconnectCount.current < n) {
       var o = "function" == typeof t.optionsRef.current.reconnectInterval ? t.optionsRef.current.reconnectInterval(t.reconnectCount.current) : t.optionsRef.current.reconnectInterval;
       setTimeout(function() {
        t.reconnectCount.current++, t.reconnect.current()
       }, null != o ? o : s.DEFAULT_RECONNECT_INTERVAL_MS)
      } else t.optionsRef.current.onReconnectStop && t.optionsRef.current.onReconnectStop(t.optionsRef.current.reconnectAttempts), console.warn("Max reconnect attempts of ".concat(n, " exceeded"))
     }
    })
   })
  },
  d = function(e, t) {
   e.onerror = function(r) {
    (0, c.getSubscribers)(t).forEach(function(t) {
     t.optionsRef.current.onError && t.optionsRef.current.onError(r), s.isEventSourceSupported && e instanceof EventSource && (t.optionsRef.current.onClose && t.optionsRef.current.onClose(n(n({}, r), {
      code: 1006,
      reason: "An error occurred with the EventSource: ".concat(r),
      wasClean: !1
     })), t.setReadyState(s.ReadyState.CLOSED))
    }), s.isEventSourceSupported && e instanceof EventSource && e.close()
   }
  };
 r.attachSharedListeners = function(e, t, r, n) {
  var o;
  return r.current.fromSocketIO && (o = (0, u.setUpSocketIOPing)(n)), i(e, t, r.current.heartbeat), f(e, t), l(e, t, r.current.heartbeat), d(e, t),
   function() {
    o && clearInterval(o)
   }
 }
}, 278254, (e, t, r) => {
 "use strict";
 var n, o;
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.isEventSourceSupported = r.isReactNative = r.ReadyState = r.DEFAULT_HEARTBEAT = r.UNPARSABLE_JSON_OBJECT = r.DEFAULT_RECONNECT_INTERVAL_MS = r.DEFAULT_RECONNECT_LIMIT = r.SOCKET_IO_PING_CODE = r.SOCKET_IO_PATH = r.SOCKET_IO_PING_INTERVAL = r.DEFAULT_EVENT_SOURCE_OPTIONS = r.EMPTY_EVENT_HANDLERS = r.DEFAULT_OPTIONS = void 0, r.DEFAULT_OPTIONS = {}, r.EMPTY_EVENT_HANDLERS = {}, r.DEFAULT_EVENT_SOURCE_OPTIONS = {
  withCredentials: !1,
  events: r.EMPTY_EVENT_HANDLERS
 }, r.SOCKET_IO_PING_INTERVAL = 25e3, r.SOCKET_IO_PATH = "/socket.io/?EIO=3&transport=websocket", r.SOCKET_IO_PING_CODE = "2", r.DEFAULT_RECONNECT_LIMIT = 20, r.DEFAULT_RECONNECT_INTERVAL_MS = 5e3, r.UNPARSABLE_JSON_OBJECT = {}, r.DEFAULT_HEARTBEAT = {
  message: "ping",
  timeout: 6e4,
  interval: 25e3
 }, (o = n || (r.ReadyState = n = {}))[o.UNINSTANTIATED = -1] = "UNINSTANTIATED", o[o.CONNECTING = 0] = "CONNECTING", o[o.OPEN = 1] = "OPEN", o[o.CLOSING = 2] = "CLOSING", o[o.CLOSED = 3] = "CLOSED", r.isReactNative = "u" > typeof navigator && "ReactNative" === navigator.product, r.isEventSourceSupported = !r.isReactNative && function() {
  try {
   return "EventSource" in globalThis
  } catch (e) {
   return !1
  }
 }()
}, 969194, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.createOrJoinSocket = void 0;
 var n = e.r(20004),
  o = e.r(278254),
  s = e.r(823777),
  c = e.r(684761),
  u = e.r(361732);
 r.createOrJoinSocket = function(e, t, r, a, i, l, f, d, p) {
  if (!o.isEventSourceSupported && a.current.eventSourceOptions)
   if (o.isReactNative) throw Error("EventSource is not supported in ReactNative");
   else throw Error("EventSource is not supported");
  if (a.current.share) {
   var v, h = null;
   void 0 === n.sharedWebSockets[t] ? (n.sharedWebSockets[t] = a.current.eventSourceOptions ? new EventSource(t, a.current.eventSourceOptions) : new WebSocket(t, a.current.protocols), e.current = n.sharedWebSockets[t], r(o.ReadyState.CONNECTING), h = (0, c.attachSharedListeners)(n.sharedWebSockets[t], t, a, p)) : (e.current = n.sharedWebSockets[t], r(n.sharedWebSockets[t].readyState));
   var b = {
    setLastMessage: i,
    setReadyState: r,
    optionsRef: a,
    reconnectCount: f,
    lastMessageTime: d,
    reconnect: l
   };
   return (0, u.addSubscriber)(t, b), v = h,
    function() {
     if ((0, u.removeSubscriber)(t, b), !(0, u.hasSubscribers)(t)) {
      try {
       var e = n.sharedWebSockets[t];
       e instanceof WebSocket && (e.onclose = function(e) {
        a.current.onClose && a.current.onClose(e), r(o.ReadyState.CLOSED)
       }), e.close()
      } catch (e) {}
      v && v(), delete n.sharedWebSockets[t]
     }
    }
  }
  if (e.current = a.current.eventSourceOptions ? new EventSource(t, a.current.eventSourceOptions) : new WebSocket(t, a.current.protocols), r(o.ReadyState.CONNECTING), !e.current) throw Error("WebSocket failed to be created");
  return (0, s.attachListeners)(e.current, {
   setLastMessage: i,
   setReadyState: r
  }, a, l.current, f, d, p)
 }
}, 642666, (e, t, r) => {
 "use strict";
 var n = e.e && e.e.__awaiter || function(e, t, r, n) {
   return new(r || (r = Promise))(function(o, s) {
    function c(e) {
     try {
      a(n.next(e))
     } catch (e) {
      s(e)
     }
    }

    function u(e) {
     try {
      a(n.throw(e))
     } catch (e) {
      s(e)
     }
    }

    function a(e) {
     var t;
     e.done ? o(e.value) : ((t = e.value) instanceof r ? t : new r(function(e) {
      e(t)
     })).then(c, u)
    }
    a((n = n.apply(e, t || [])).next())
   })
  },
  o = e.e && e.e.__generator || function(e, t) {
   var r, n, o, s = {
     label: 0,
     sent: function() {
      if (1 & o[0]) throw o[1];
      return o[1]
     },
     trys: [],
     ops: []
    },
    c = Object.create(("function" == typeof Iterator ? Iterator : Object).prototype);
   return c.next = u(0), c.throw = u(1), c.return = u(2), "function" == typeof Symbol && (c[Symbol.iterator] = function() {
    return this
   }), c;

   function u(u) {
    return function(a) {
     var i = [u, a];
     if (r) throw TypeError("Generator is already executing.");
     for (; c && (c = 0, i[0] && (s = 0)), s;) try {
      if (r = 1, n && (o = 2 & i[0] ? n.return : i[0] ? n.throw || ((o = n.return) && o.call(n), 0) : n.next) && !(o = o.call(n, i[1])).done) return o;
      switch (n = 0, o && (i = [2 & i[0], o.value]), i[0]) {
       case 0:
       case 1:
        o = i;
        break;
       case 4:
        return s.label++, {
         value: i[1],
         done: !1
        };
       case 5:
        s.label++, n = i[1], i = [0];
        continue;
       case 7:
        i = s.ops.pop(), s.trys.pop();
        continue;
       default:
        if (!(o = (o = s.trys).length > 0 && o[o.length - 1]) && (6 === i[0] || 2 === i[0])) {
         s = 0;
         continue
        }
        if (3 === i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
         s.label = i[1];
         break
        }
        if (6 === i[0] && s.label < o[1]) {
         s.label = o[1], o = i;
         break
        }
        if (o && s.label < o[2]) {
         s.label = o[2], s.ops.push(i);
         break
        }
        o[2] && s.ops.pop(), s.trys.pop();
        continue
      }
      i = t.call(e, s)
     } catch (e) {
      i = [6, e], n = 0
     } finally {
      r = o = 0
     }
     if (5 & i[0]) throw i[1];
     return {
      value: i[0] ? i[1] : void 0,
      done: !0
     }
    }
   }
  },
  s = e.e && e.e.__spreadArray || function(e, t, r) {
   if (r || 2 == arguments.length)
    for (var n, o = 0, s = t.length; o < s; o++) !n && o in t || (n || (n = Array.prototype.slice.call(t, 0, o)), n[o] = t[o]);
   return e.concat(n || Array.prototype.slice.call(t))
  };
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.getUrl = void 0;
 var c = e.r(735241),
  u = e.r(278254);
 r.getUrl = function(e, t) {
  for (var a = [], i = 2; i < arguments.length; i++) a[i - 2] = arguments[i];
  return n(void 0, s([e, t], a, !0), void 0, function(e, t, n) {
   var s, a, i, l, f, d, p;
   return void 0 === n && (n = 0), o(this, function(o) {
    switch (o.label) {
     case 0:
      if ("function" != typeof e) return [3, 10];
      o.label = 1;
     case 1:
      return o.trys.push([1, 3, , 9]), [4, e()];
     case 2:
      return s = o.sent(), [3, 9];
     case 3:
      var v;
      if (o.sent(), !t.current.retryOnError) return [3, 7];
      if (a = null != (f = t.current.reconnectAttempts) ? f : u.DEFAULT_RECONNECT_LIMIT, !(n < a)) return [3, 5];
      return [4, (v = null != (i = "function" == typeof t.current.reconnectInterval ? t.current.reconnectInterval(n) : t.current.reconnectInterval) ? i : u.DEFAULT_RECONNECT_INTERVAL_MS, new Promise(function(e) {
       return window.setTimeout(e, v)
      }))];
     case 4:
      return o.sent(), [2, (0, r.getUrl)(e, t, n + 1)];
     case 5:
      return null == (p = (d = t.current).onReconnectStop) || p.call(d, n), [2, null];
     case 6:
      return [3, 8];
     case 7:
      return [2, null];
     case 8:
      return [3, 9];
     case 9:
      return [3, 11];
     case 10:
      s = e, o.label = 11;
     case 11:
      return l = t.current.fromSocketIO ? (0, c.parseSocketIOUrl)(s) : s, [2, t.current.queryParams ? (0, c.appendQueryParams)(l, t.current.queryParams) : l]
    }
   })
  })
 }
}, 20004, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.resetWebSockets = r.sharedWebSockets = void 0, r.sharedWebSockets = {}, r.resetWebSockets = function(e) {
  if (e && r.sharedWebSockets.hasOwnProperty(e)) delete r.sharedWebSockets[e];
  else
   for (var t in r.sharedWebSockets) r.sharedWebSockets.hasOwnProperty(t) && delete r.sharedWebSockets[t]
 }
}, 578177, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.heartbeat = function(e, t, r) {
  var o = r || {},
   s = o.interval,
   c = void 0 === s ? n.DEFAULT_HEARTBEAT.interval : s,
   u = o.timeout,
   a = void 0 === u ? n.DEFAULT_HEARTBEAT.timeout : u,
   i = o.message,
   l = void 0 === i ? n.DEFAULT_HEARTBEAT.message : i,
   f = Math.max(100, c / 10),
   d = Date.now(),
   p = setInterval(function() {
    var r = Date.now(),
     n = Array.isArray(t) ? t.reduce(function(e, t) {
      return e.current > t.current ? e : t
     }).current : t.current;
    if (n + a <= r) console.warn("Heartbeat timed out, closing connection, last message received ".concat(r - n, "ms ago, last ping sent ").concat(r - d, "ms ago")), e.close();
    else if (n + c <= r && d + c <= r) try {
     "function" == typeof l ? e.send(l()) : e.send(l), d = r
    } catch (t) {
     console.error("Heartbeat failed, closing connection", t instanceof Error ? t.message : t), e.close()
    }
   }, f);
  return e.addEventListener("close", function() {
    clearInterval(p)
   }),
   function() {}
 };
 var n = e.r(278254)
}, 361732, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.resetSubscribers = r.removeSubscriber = r.addSubscriber = r.hasSubscribers = r.getSubscribers = void 0;
 var n = {},
  o = [];
 r.getSubscribers = function(e) {
  return (0, r.hasSubscribers)(e) ? Array.from(n[e]) : o
 }, r.hasSubscribers = function(e) {
  var t;
  return (null == (t = n[e]) ? void 0 : t.size) > 0
 }, r.addSubscriber = function(e, t) {
  n[e] = n[e] || new Set, n[e].add(t)
 }, r.removeSubscriber = function(e, t) {
  n[e].delete(t)
 }, r.resetSubscribers = function(e) {
  if (e && n.hasOwnProperty(e)) delete n[e];
  else
   for (var t in n) n.hasOwnProperty(t) && delete n[t]
 }
}, 493362, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.websocketWrapper = void 0, r.websocketWrapper = function(e, t) {
  return new Proxy(e, {
   get: function(e, r) {
    var n = e[r];
    return "reconnect" === r ? t : "function" == typeof n ? (console.error("Calling methods directly on the websocket is not supported at this moment. You must use the methods returned by useWebSocket."), function() {}) : n
   },
   set: function(e, t, r) {
    return /^on/.test(t) ? (console.warn("The websocket's event handlers should be defined through the options object passed into useWebSocket."), !1) : (e[t] = r, !0)
   }
  })
 }, r.default = r.websocketWrapper
}, 735241, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.setUpSocketIOPing = r.appendQueryParams = r.parseSocketIOUrl = void 0;
 var n = e.r(278254);
 r.parseSocketIOUrl = function(e) {
  if (e) {
   var t = /^https|wss/.test(e),
    r = e.replace(/^(https?|wss?)(:\/\/)?/, "").replace(/\/$/, ""),
    o = t ? "wss" : "ws";
   return "".concat(o, "://").concat(r).concat(n.SOCKET_IO_PATH)
  }
  if ("" === e) {
   var t = /^https/.test(window.location.protocol),
    o = t ? "wss" : "ws",
    s = window.location.port ? ":".concat(window.location.port) : "";
   return "".concat(o, "://").concat(window.location.hostname).concat(s).concat(n.SOCKET_IO_PATH)
  }
  return e
 }, r.appendQueryParams = function(e, t) {
  void 0 === t && (t = {});
  var r = /\?([\w]+=[\w]+)/.test(e),
   n = "".concat(Object.entries(t).reduce(function(e, t) {
    var r = t[0],
     n = t[1];
    return e + "".concat(r, "=").concat(n, "&")
   }, "").slice(0, -1));
  return "".concat(e).concat(r ? "&" : "?").concat(n)
 }, r.setUpSocketIOPing = function(e, t) {
  return void 0 === t && (t = n.SOCKET_IO_PING_INTERVAL), window.setInterval(function() {
   return e(n.SOCKET_IO_PING_CODE)
  }, t)
 }
}, 491343, (e, t, r) => {
 "use strict";
 var n = e.e && e.e.__assign || function() {
   return (n = Object.assign || function(e) {
    for (var t, r = 1, n = arguments.length; r < n; r++)
     for (var o in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
    return e
   }).apply(this, arguments)
  },
  o = e.e && e.e.__rest || function(e, t) {
   var r = {};
   for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && 0 > t.indexOf(n) && (r[n] = e[n]);
   if (null != e && "function" == typeof Object.getOwnPropertySymbols)
    for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++) 0 > t.indexOf(n[o]) && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]]);
   return r
  };
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.useEventSource = void 0;
 var s = e.r(146524),
  c = e.r(724872),
  u = e.r(278254);
 r.useEventSource = function(e, t, r) {
  void 0 === t && (t = u.DEFAULT_EVENT_SOURCE_OPTIONS);
  var a = t.withCredentials,
   i = t.events,
   l = o(t, ["withCredentials", "events"]);
  void 0 === r && (r = !0);
  var f = n(n({}, l), {
    eventSourceOptions: {
     withCredentials: a
    }
   }),
   d = (0, s.useRef)(u.EMPTY_EVENT_HANDLERS);
  i && (d.current = i);
  var p = (0, c.useWebSocket)(e, f, r),
   v = p.lastMessage,
   h = p.readyState,
   b = p.getWebSocket;
  return (0, s.useEffect)(function() {
   (null == v ? void 0 : v.type) && Object.entries(d.current).forEach(function(e) {
    var t = e[0],
     r = e[1];
    t === v.type && r(v)
   })
  }, [v]), {
   lastEvent: v,
   readyState: h,
   getEventSource: b
  }
 }
}, 23544, (e, t, r) => {
 "use strict";
 var n = e.e && e.e.__assign || function() {
  return (n = Object.assign || function(e) {
   for (var t, r = 1, n = arguments.length; r < n; r++)
    for (var o in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
   return e
  }).apply(this, arguments)
 };
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.useSocketIO = void 0;
 var o = e.r(146524),
  s = e.r(724872),
  c = e.r(278254),
  u = {
   type: "empty",
   payload: null
  },
  a = function(e) {
   if (!e || !e.data) return u;
   var t = e.data.match(/\[.*]/);
   if (!t) return u;
   var r = JSON.parse(t);
   return Array.isArray(r) && r[1] ? {
    type: r[0],
    payload: r[1]
   } : u
  };
 r.useSocketIO = function(e, t, r) {
  void 0 === t && (t = c.DEFAULT_OPTIONS), void 0 === r && (r = !0);
  var u = (0, o.useMemo)(function() {
    return n(n({}, t), {
     fromSocketIO: !0
    })
   }, []),
   i = (0, s.useWebSocket)(e, u, r),
   l = i.sendMessage,
   f = i.sendJsonMessage,
   d = i.lastMessage,
   p = i.readyState,
   v = i.getWebSocket,
   h = (0, o.useMemo)(function() {
    return a(d)
   }, [d]);
  return {
   sendMessage: l,
   sendJsonMessage: f,
   lastMessage: h,
   lastJsonMessage: h,
   readyState: p,
   getWebSocket: v
  }
 }
}, 724872, (e, t, r) => {
 "use strict";
 var n = e.e && e.e.__assign || function() {
   return (n = Object.assign || function(e) {
    for (var t, r = 1, n = arguments.length; r < n; r++)
     for (var o in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
    return e
   }).apply(this, arguments)
  },
  o = e.e && e.e.__awaiter || function(e, t, r, n) {
   return new(r || (r = Promise))(function(o, s) {
    function c(e) {
     try {
      a(n.next(e))
     } catch (e) {
      s(e)
     }
    }

    function u(e) {
     try {
      a(n.throw(e))
     } catch (e) {
      s(e)
     }
    }

    function a(e) {
     var t;
     e.done ? o(e.value) : ((t = e.value) instanceof r ? t : new r(function(e) {
      e(t)
     })).then(c, u)
    }
    a((n = n.apply(e, t || [])).next())
   })
  },
  s = e.e && e.e.__generator || function(e, t) {
   var r, n, o, s = {
     label: 0,
     sent: function() {
      if (1 & o[0]) throw o[1];
      return o[1]
     },
     trys: [],
     ops: []
    },
    c = Object.create(("function" == typeof Iterator ? Iterator : Object).prototype);
   return c.next = u(0), c.throw = u(1), c.return = u(2), "function" == typeof Symbol && (c[Symbol.iterator] = function() {
    return this
   }), c;

   function u(u) {
    return function(a) {
     var i = [u, a];
     if (r) throw TypeError("Generator is already executing.");
     for (; c && (c = 0, i[0] && (s = 0)), s;) try {
      if (r = 1, n && (o = 2 & i[0] ? n.return : i[0] ? n.throw || ((o = n.return) && o.call(n), 0) : n.next) && !(o = o.call(n, i[1])).done) return o;
      switch (n = 0, o && (i = [2 & i[0], o.value]), i[0]) {
       case 0:
       case 1:
        o = i;
        break;
       case 4:
        return s.label++, {
         value: i[1],
         done: !1
        };
       case 5:
        s.label++, n = i[1], i = [0];
        continue;
       case 7:
        i = s.ops.pop(), s.trys.pop();
        continue;
       default:
        if (!(o = (o = s.trys).length > 0 && o[o.length - 1]) && (6 === i[0] || 2 === i[0])) {
         s = 0;
         continue
        }
        if (3 === i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
         s.label = i[1];
         break
        }
        if (6 === i[0] && s.label < o[1]) {
         s.label = o[1], o = i;
         break
        }
        if (o && s.label < o[2]) {
         s.label = o[2], s.ops.push(i);
         break
        }
        o[2] && s.ops.pop(), s.trys.pop();
        continue
      }
      i = t.call(e, s)
     } catch (e) {
      i = [6, e], n = 0
     } finally {
      r = o = 0
     }
     if (5 & i[0]) throw i[1];
     return {
      value: i[0] ? i[1] : void 0,
      done: !0
     }
    }
   }
  },
  c = e.e && e.e.__importDefault || function(e) {
   return e && e.__esModule ? e : {
    default: e
   }
  };
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.useWebSocket = void 0;
 var u = e.r(146524),
  a = e.r(971179),
  i = e.r(278254),
  l = e.r(969194),
  f = e.r(642666),
  d = c(e.r(493362)),
  p = e.r(820578);
 r.useWebSocket = function(e, t, r) {
  void 0 === t && (t = i.DEFAULT_OPTIONS), void 0 === r && (r = !0);
  var c = (0, u.useState)(null),
   v = c[0],
   h = c[1],
   b = (0, u.useState)({}),
   S = b[0],
   y = b[1],
   E = (0, u.useMemo)(function() {
    if (!t.disableJson && v) try {
     return JSON.parse(v.data)
    } catch (e) {
     return i.UNPARSABLE_JSON_OBJECT
    }
    return null
   }, [v, t.disableJson]),
   O = (0, u.useRef)(null),
   g = (0, u.useRef)(null),
   _ = (0, u.useRef)(function() {}),
   R = (0, u.useRef)(0),
   m = (0, u.useRef)(Date.now()),
   w = (0, u.useRef)([]),
   T = (0, u.useRef)(null),
   I = (0, u.useRef)(t);
  I.current = t;
  var N = O.current && void 0 !== S[O.current] ? S[O.current] : null !== e && !0 === r ? i.ReadyState.CONNECTING : i.ReadyState.UNINSTANTIATED,
   C = t.queryParams ? JSON.stringify(t.queryParams) : null,
   k = (0, u.useCallback)(function(e, t) {
    var r;
    (void 0 === t && (t = !0), i.isEventSourceSupported && g.current instanceof EventSource) ? console.warn("Unable to send a message from an eventSource"): (null == (r = g.current) ? void 0 : r.readyState) === i.ReadyState.OPEN ? ((0, p.assertIsWebSocket)(g.current, I.current.skipAssert), g.current.send(e)) : t && w.current.push(e)
   }, []),
   A = (0, u.useCallback)(function(e, t) {
    void 0 === t && (t = !0), k(JSON.stringify(e), t)
   }, [k]),
   M = (0, u.useCallback)(function() {
    return !0 !== I.current.share || i.isEventSourceSupported && g.current instanceof EventSource ? g.current : (null === T.current && g.current && ((0, p.assertIsWebSocket)(g.current, I.current.skipAssert), T.current = (0, d.default)(g.current, _)), T.current)
   }, []);
  return (0, u.useEffect)(function() {
   if (null !== e && !0 === r) {
    var t, c = !1,
     u = !0,
     d = function() {
      return o(void 0, void 0, void 0, function() {
       var r, o, d;
       return s(this, function(s) {
        switch (s.label) {
         case 0:
          return r = O, [4, (0, f.getUrl)(e, I)];
         case 1:
          if (r.current = s.sent(), null === O.current) return console.error("Failed to get a valid URL. WebSocket connection aborted."), O.current = "ABORTED", (0, a.flushSync)(function() {
           return y(function(e) {
            return n(n({}, e), {
             ABORTED: i.ReadyState.CLOSED
            })
           })
          }), [2];
          return o = function(e) {
           c || (0, a.flushSync)(function() {
            return h(e)
           })
          }, d = function(e) {
           c || (0, a.flushSync)(function() {
            return y(function(t) {
             var r;
             return n(n({}, t), O.current && ((r = {})[O.current] = e, r))
            })
           })
          }, u && (t = (0, l.createOrJoinSocket)(g, O.current, d, I, o, _, R, m, k)), [2]
        }
       })
      })
     };
    return _.current = function() {
      c || (T.current && (T.current = null), null == t || t(), d())
     }, d(),
     function() {
      c = !0, u = !1, T.current && (T.current = null), null == t || t(), h(null)
     }
   }(null === e || !1 === r) && (R.current = 0, y(function(e) {
    var t;
    return n(n({}, e), O.current && ((t = {})[O.current] = i.ReadyState.CLOSED, t))
   }))
  }, [e, r, C, k]), (0, u.useEffect)(function() {
   N === i.ReadyState.OPEN && w.current.splice(0).forEach(function(e) {
    k(e)
   })
  }, [N]), {
   sendMessage: k,
   sendJsonMessage: A,
   lastMessage: v,
   lastJsonMessage: E,
   readyState: N,
   getWebSocket: M
  }
 }
}, 820578, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), r.assertIsWebSocket = function(e, t) {
  if (!t && e instanceof WebSocket == !1) throw Error("")
 }, r.resetGlobalState = function(e) {
  (0, o.resetSubscribers)(e), (0, n.resetWebSockets)(e)
 };
 var n = e.r(20004),
  o = e.r(361732)
}]);

//# sourceMappingURL=3feclin-9c2k-.js.map