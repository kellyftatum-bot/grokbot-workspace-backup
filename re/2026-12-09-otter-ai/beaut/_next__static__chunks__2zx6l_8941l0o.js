(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 271974, 585817, t => {
 "use strict";
 var e = class {
  constructor() {
   this.listeners = new Set, this.subscribe = this.subscribe.bind(this)
  }
  subscribe(t) {
   return this.listeners.add(t), this.onSubscribe(), () => {
    this.listeners.delete(t), this.onUnsubscribe()
   }
  }
  hasListeners() {
   return this.listeners.size > 0
  }
  onSubscribe() {}
  onUnsubscribe() {}
 };
 t.s(["f", 0, e], 585817);
 var s = t.i(994891),
  i = new class extends e {
   #t;
   #e;
   #s;
   constructor() {
    super(), this.#s = t => {
     if (!s.l && window.addEventListener) {
      let e = () => t();
      return window.addEventListener("visibilitychange", e, !1), () => {
       window.removeEventListener("visibilitychange", e)
      }
     }
    }
   }
   onSubscribe() {
    this.#e || this.setEventListener(this.#s)
   }
   onUnsubscribe() {
    this.hasListeners() || (this.#e?.(), this.#e = void 0)
   }
   setEventListener(t) {
    this.#s = t, this.#e?.(), this.#e = t(t => {
     "boolean" == typeof t ? this.setFocused(t) : this.onFocus()
    })
   }
   setFocused(t) {
    this.#t !== t && (this.#t = t, this.onFocus())
   }
   onFocus() {
    let t = this.isFocused();
    this.listeners.forEach(e => {
     e(t)
    })
   }
   isFocused() {
    return "boolean" == typeof this.#t ? this.#t : globalThis.document?.visibilityState !== "hidden"
   }
  };
 t.s(["f", 0, i], 271974)
}, 735838, t => {
 "use strict";
 var e = t.i(394391),
  s = t.i(749903),
  i = t.i(323618),
  r = class extends s.f {
   #i;
   #r;
   #n;
   #a;
   constructor(t) {
    super(), this.#i = t.client, this.mutationId = t.mutationId, this.#n = t.mutationCache, this.#r = [], this.state = t.state || n(), this.setOptions(t.options), this.scheduleGc()
   }
   setOptions(t) {
    this.options = t, this.updateGcTime(this.options.gcTime)
   }
   get meta() {
    return this.options.meta
   }
   addObserver(t) {
    this.#r.includes(t) || (this.#r.push(t), this.clearGcTimeout(), this.#n.notify({
     type: "observerAdded",
     mutation: this,
     observer: t
    }))
   }
   removeObserver(t) {
    this.#r = this.#r.filter(e => e !== t), this.scheduleGc(), this.#n.notify({
     type: "observerRemoved",
     mutation: this,
     observer: t
    })
   }
   optionalRemove() {
    this.#r.length || ("pending" === this.state.status ? this.scheduleGc() : this.#n.remove(this))
   }
   continue () {
    return this.#a?.continue() ?? this.execute(this.state.variables)
   }
   async execute(t) {
    let e = () => {
      this.#o({
       type: "continue"
      })
     },
     s = {
      client: this.#i,
      meta: this.options.meta,
      mutationKey: this.options.mutationKey
     };
    this.#a = (0, i.v)({
     fn: () => this.options.mutationFn ? this.options.mutationFn(t, s) : Promise.reject(Error("No mutationFn found")),
     onFail: (t, e) => {
      this.#o({
       type: "failed",
       failureCount: t,
       error: e
      })
     },
     onPause: () => {
      this.#o({
       type: "pause"
      })
     },
     onContinue: e,
     retry: this.options.retry ?? 0,
     retryDelay: this.options.retryDelay,
     networkMode: this.options.networkMode,
     canRun: () => this.#n.canRun(this)
    });
    let r = "pending" === this.state.status,
     n = !this.#a.canStart();
    try {
     if (r) e();
     else {
      this.#o({
       type: "pending",
       variables: t,
       isPaused: n
      }), this.#n.config.onMutate && await this.#n.config.onMutate(t, this, s);
      let e = await this.options.onMutate?.(t, s);
      e !== this.state.context && this.#o({
       type: "pending",
       context: e,
       variables: t,
       isPaused: n
      })
     }
     let i = await this.#a.start();
     return await this.#n.config.onSuccess?.(i, t, this.state.context, this, s), await this.options.onSuccess?.(i, t, this.state.context, s), await this.#n.config.onSettled?.(i, null, this.state.variables, this.state.context, this, s), await this.options.onSettled?.(i, null, t, this.state.context, s), this.#o({
      type: "success",
      data: i
     }), i
    } catch (e) {
     try {
      await this.#n.config.onError?.(e, t, this.state.context, this, s)
     } catch (t) {
      Promise.reject(t)
     }
     try {
      await this.options.onError?.(e, t, this.state.context, s)
     } catch (t) {
      Promise.reject(t)
     }
     try {
      await this.#n.config.onSettled?.(void 0, e, this.state.variables, this.state.context, this, s)
     } catch (t) {
      Promise.reject(t)
     }
     try {
      await this.options.onSettled?.(void 0, e, t, this.state.context, s)
     } catch (t) {
      Promise.reject(t)
     }
     throw this.#o({
      type: "error",
      error: e
     }), e
    } finally {
     this.#n.runNext(this)
    }
   }
   #o(t) {
    this.state = (e => {
     switch (t.type) {
      case "failed":
       return {
        ...e, failureCount: t.failureCount, failureReason: t.error
       };
      case "pause":
       return {
        ...e, isPaused: !0
       };
      case "continue":
       return {
        ...e, isPaused: !1
       };
      case "pending":
       return {
        ...e, context: t.context, data: void 0, failureCount: 0, failureReason: null, error: null, isPaused: t.isPaused, status: "pending", variables: t.variables, submittedAt: Date.now()
       };
      case "success":
       return {
        ...e, data: t.data, failureCount: 0, failureReason: null, error: null, status: "success", isPaused: !1
       };
      case "error":
       return {
        ...e, data: void 0, error: t.error, failureCount: e.failureCount + 1, failureReason: t.error, isPaused: !1, status: "error"
       }
     }
    })(this.state), e.f.batch(() => {
     this.#r.forEach(e => {
      e.onMutationUpdate(t)
     }), this.#n.notify({
      mutation: this,
      type: "updated",
      action: t
     })
    })
   }
  };

 function n() {
  return {
   context: void 0,
   data: void 0,
   error: null,
   failureCount: 0,
   failureReason: null,
   isPaused: !1,
   status: "idle",
   variables: void 0,
   submittedAt: 0
  }
 }
 t.s(["I", 0, r, "r", 0, n])
}, 394391, t => {
 "use strict";
 let e, s, i, r, n, a;
 var o = t.i(633533).T,
  u = (e = [], s = 0, i = t => {
   t()
  }, r = t => {
   t()
  }, n = o, {
   batch: t => {
    let a;
    s++;
    try {
     a = t()
    } finally {
     let t;
     --s || (t = e, e = [], t.length && n(() => {
      r(() => {
       t.forEach(t => {
        i(t)
       })
      })
     }))
    }
    return a
   },
   batchCalls: t => (...e) => {
    a(() => {
     t(...e)
    })
   },
   schedule: a = t => {
    s ? e.push(t) : n(() => {
     i(t)
    })
   },
   setNotifyFunction: t => {
    i = t
   },
   setBatchNotifyFunction: t => {
    r = t
   },
   setScheduler: t => {
    n = t
   }
  });
 t.s(["f", 0, u])
}, 423024, t => {
 "use strict";
 var e = t.i(994891),
  s = t.i(394391),
  i = t.i(323618),
  r = t.i(749903),
  n = class extends r.f {
   #u;
   #c;
   #h;
   #i;
   #a;
   #l;
   #d;
   constructor(t) {
    super(), this.#d = !1, this.#l = t.defaultOptions, this.setOptions(t.options), this.observers = [], this.#i = t.client, this.#h = this.#i.getQueryCache(), this.queryKey = t.queryKey, this.queryHash = t.queryHash, this.#u = u(this.options), this.state = t.state ?? this.#u, this.scheduleGc()
   }
   get meta() {
    return this.options.meta
   }
   get promise() {
    return this.#a?.promise
   }
   setOptions(t) {
    if (this.options = {
      ...this.#l,
      ...t
     }, this.updateGcTime(this.options.gcTime), this.state && void 0 === this.state.data) {
     let t = u(this.options);
     void 0 !== t.data && (this.setState(o(t.data, t.dataUpdatedAt)), this.#u = t)
    }
   }
   optionalRemove() {
    this.observers.length || "idle" !== this.state.fetchStatus || this.#h.remove(this)
   }
   setData(t, s) {
    let i = (0, e.M)(this.state.data, t, this.options);
    return this.#o({
     data: i,
     type: "success",
     dataUpdatedAt: s?.updatedAt,
     manual: s?.manual
    }), i
   }
   setState(t, e) {
    this.#o({
     type: "setState",
     state: t,
     setStateOptions: e
    })
   }
   cancel(t) {
    let s = this.#a?.promise;
    return this.#a?.cancel(t), s ? s.then(e.z).catch(e.z) : Promise.resolve()
   }
   destroy() {
    super.destroy(), this.cancel({
     silent: !0
    })
   }
   reset() {
    this.destroy(), this.setState(this.#u)
   }
   isActive() {
    return this.observers.some(t => !1 !== (0, e.O)(t.options.enabled, this))
   }
   isDisabled() {
    return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === e.V || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
   }
   isStatic() {
    return this.getObserversCount() > 0 && this.observers.some(t => "static" === (0, e.H)(t.options.staleTime, this))
   }
   isStale() {
    return this.getObserversCount() > 0 ? this.observers.some(t => t.getCurrentResult().isStale) : void 0 === this.state.data || this.state.isInvalidated
   }
   isStaleByTime(t = 0) {
    return void 0 === this.state.data || "static" !== t && (!!this.state.isInvalidated || !(0, e.C)(this.state.dataUpdatedAt, t))
   }
   onFocus() {
    let t = this.observers.find(t => t.shouldFetchOnWindowFocus());
    t?.refetch({
     cancelRefetch: !1
    }), this.#a?.continue()
   }
   onOnline() {
    let t = this.observers.find(t => t.shouldFetchOnReconnect());
    t?.refetch({
     cancelRefetch: !1
    }), this.#a?.continue()
   }
   addObserver(t) {
    this.observers.includes(t) || (this.observers.push(t), this.clearGcTimeout(), this.#h.notify({
     type: "observerAdded",
     query: this,
     observer: t
    }))
   }
   removeObserver(t) {
    this.observers.includes(t) && (this.observers = this.observers.filter(e => e !== t), this.observers.length || (this.#a && (this.#d ? this.#a.cancel({
     revert: !0
    }) : this.#a.cancelRetry()), this.scheduleGc()), this.#h.notify({
     type: "observerRemoved",
     query: this,
     observer: t
    }))
   }
   getObserversCount() {
    return this.observers.length
   }
   invalidate() {
    this.state.isInvalidated || this.#o({
     type: "invalidate"
    })
   }
   async fetch(t, s) {
    let r;
    if ("idle" !== this.state.fetchStatus && this.#a?.status() !== "rejected") {
     if (void 0 !== this.state.data && s?.cancelRefetch) this.cancel({
      silent: !0
     });
     else if (this.#a) return this.#a.continueRetry(), this.#a.promise
    }
    if (t && this.setOptions(t), !this.options.queryFn) {
     let t = this.observers.find(t => t.options.queryFn);
     t && this.setOptions(t.options)
    }
    let n = new AbortController,
     a = t => {
      Object.defineProperty(t, "signal", {
       enumerable: !0,
       get: () => (this.#d = !0, n.signal)
      })
     },
     o = () => {
      let t, i = (0, e.W)(this.options, s),
       r = (a(t = {
        client: this.#i,
        queryKey: this.queryKey,
        meta: this.meta
       }), t);
      return (this.#d = !1, this.options.persister) ? this.options.persister(i, r, this) : i(r)
     },
     u = (a(r = {
      fetchOptions: s,
      options: this.options,
      queryKey: this.queryKey,
      client: this.#i,
      state: this.state,
      fetchFn: o
     }), r);
    this.options.behavior?.onFetch(u, this), this.#c = this.state, ("idle" === this.state.fetchStatus || this.state.fetchMeta !== u.fetchOptions?.meta) && this.#o({
     type: "fetch",
     meta: u.fetchOptions?.meta
    }), this.#a = (0, i.v)({
     initialPromise: s?.initialPromise,
     fn: u.fetchFn,
     onCancel: t => {
      t instanceof i.x && t.revert && this.setState({
       ...this.#c,
       fetchStatus: "idle"
      }), n.abort()
     },
     onFail: (t, e) => {
      this.#o({
       type: "failed",
       failureCount: t,
       error: e
      })
     },
     onPause: () => {
      this.#o({
       type: "pause"
      })
     },
     onContinue: () => {
      this.#o({
       type: "continue"
      })
     },
     retry: u.options.retry,
     retryDelay: u.options.retryDelay,
     networkMode: u.options.networkMode,
     canRun: () => !0
    });
    try {
     let t = await this.#a.start();
     if (void 0 === t) throw Error(`${this.queryHash} data is undefined`);
     return this.setData(t), this.#h.config.onSuccess?.(t, this), this.#h.config.onSettled?.(t, this.state.error, this), t
    } catch (t) {
     if (t instanceof i.x) {
      if (t.silent) return this.#a.promise;
      else if (t.revert) {
       if (void 0 === this.state.data) throw t;
       return this.state.data
      }
     }
     throw this.#o({
      type: "error",
      error: t
     }), this.#h.config.onError?.(t, this), this.#h.config.onSettled?.(this.state.data, t, this), t
    } finally {
     this.scheduleGc()
    }
   }
   #o(t) {
    let e = e => {
     switch (t.type) {
      case "failed":
       return {
        ...e, fetchFailureCount: t.failureCount, fetchFailureReason: t.error
       };
      case "pause":
       return {
        ...e, fetchStatus: "paused"
       };
      case "continue":
       return {
        ...e, fetchStatus: "fetching"
       };
      case "fetch":
       return {
        ...e, ...a(e.data, this.options), fetchMeta: t.meta ?? null
       };
      case "success":
       let s = {
        ...e,
        ...o(t.data, t.dataUpdatedAt),
        dataUpdateCount: e.dataUpdateCount + 1,
        ...!t.manual && {
         fetchStatus: "idle",
         fetchFailureCount: 0,
         fetchFailureReason: null
        }
       };
       return this.#c = t.manual ? s : void 0, s;
      case "error":
       let i = t.error;
       return {
        ...e, error: i, errorUpdateCount: e.errorUpdateCount + 1, errorUpdatedAt: Date.now(), fetchFailureCount: e.fetchFailureCount + 1, fetchFailureReason: i, fetchStatus: "idle", status: "error", isInvalidated: !0
       };
      case "invalidate":
       return {
        ...e, isInvalidated: !0
       };
      case "setState":
       return {
        ...e, ...t.state
       }
     }
    };
    this.state = e(this.state), s.f.batch(() => {
     this.observers.forEach(t => {
      t.onQueryUpdate()
     }), this.#h.notify({
      query: this,
      type: "updated",
      action: t
     })
    })
   }
  };

 function a(t, e) {
  return {
   fetchFailureCount: 0,
   fetchFailureReason: null,
   fetchStatus: (0, i.e)(e.networkMode) ? "fetching" : "paused",
   ...void 0 === t && {
    error: null,
    status: "pending"
   }
  }
 }

 function o(t, e) {
  return {
   data: t,
   dataUpdatedAt: e ?? Date.now(),
   error: null,
   isInvalidated: !1,
   status: "success"
  }
 }

 function u(t) {
  let e = "function" == typeof t.initialData ? t.initialData() : t.initialData,
   s = void 0 !== e,
   i = s ? "function" == typeof t.initialDataUpdatedAt ? t.initialDataUpdatedAt() : t.initialDataUpdatedAt : 0;
  return {
   data: e,
   dataUpdateCount: 0,
   dataUpdatedAt: s ? i ?? Date.now() : 0,
   error: null,
   errorUpdateCount: 0,
   errorUpdatedAt: 0,
   fetchFailureCount: 0,
   fetchFailureReason: null,
   fetchMeta: null,
   isInvalidated: !1,
   status: s ? "success" : "pending",
   fetchStatus: "idle"
  }
 }
 t.s(["X", 0, n, "W", 0, a])
}, 986787, t => {
 "use strict";
 var e = t.i(271974),
  s = t.i(394391),
  i = t.i(423024),
  r = t.i(585817),
  n = t.i(589202),
  a = t.i(994891),
  o = t.i(633533),
  u = class extends r.f {
   constructor(t, e) {
    super(), this.options = e, this.#i = t, this.#p = null, this.#f = (0, n.D)(), this.bindMethods(), this.setOptions(e)
   }
   #i;
   #y = void 0;
   #v = void 0;
   #m = void 0;
   #b;
   #g;
   #f;
   #p;
   #R;
   #O;
   #C;
   #S;
   #w;
   #T;
   #I = new Set;
   bindMethods() {
    this.refetch = this.refetch.bind(this)
   }
   onSubscribe() {
    1 === this.listeners.size && (this.#y.addObserver(this), c(this.#y, this.options) ? this.#Q() : this.updateResult(), this.#F())
   }
   onUnsubscribe() {
    this.hasListeners() || this.destroy()
   }
   shouldFetchOnReconnect() {
    return h(this.#y, this.options, this.options.refetchOnReconnect)
   }
   shouldFetchOnWindowFocus() {
    return h(this.#y, this.options, this.options.refetchOnWindowFocus)
   }
   destroy() {
    this.listeners = new Set, this.#E(), this.#P(), this.#y.removeObserver(this)
   }
   setOptions(t) {
    let e = this.options,
     s = this.#y;
    if (this.options = this.#i.defaultQueryOptions(t), void 0 !== this.options.enabled && "boolean" != typeof this.options.enabled && "function" != typeof this.options.enabled && "boolean" != typeof(0, a.O)(this.options.enabled, this.#y)) throw Error("Expected enabled to be a boolean or a callback that returns a boolean");
    this.#U(), this.#y.setOptions(this.options), e._defaulted && !(0, a.U)(this.options, e) && this.#i.getQueryCache().notify({
     type: "observerOptionsUpdated",
     query: this.#y,
     observer: this
    });
    let i = this.hasListeners();
    i && l(this.#y, s, this.options, e) && this.#Q(), this.updateResult(), i && (this.#y !== s || (0, a.O)(this.options.enabled, this.#y) !== (0, a.O)(e.enabled, this.#y) || (0, a.H)(this.options.staleTime, this.#y) !== (0, a.H)(e.staleTime, this.#y)) && this.#x();
    let r = this.#D();
    i && (this.#y !== s || (0, a.O)(this.options.enabled, this.#y) !== (0, a.O)(e.enabled, this.#y) || r !== this.#T) && this.#j(r)
   }
   getOptimisticResult(t) {
    var e, s;
    let i = this.#i.getQueryCache().build(this.#i, t),
     r = this.createResult(i, t);
    return e = this, s = r, (0, a.U)(e.getCurrentResult(), s) || (this.#m = r, this.#g = this.options, this.#b = this.#y.state), r
   }
   getCurrentResult() {
    return this.#m
   }
   trackResult(t, e) {
    return new Proxy(t, {
     get: (t, s) => (this.trackProp(s), e?.(s), "promise" === s && (this.trackProp("data"), this.options.experimental_prefetchInRender || "pending" !== this.#f.status || this.#f.reject(Error("experimental_prefetchInRender feature flag is not enabled"))), Reflect.get(t, s))
    })
   }
   trackProp(t) {
    this.#I.add(t)
   }
   getCurrentQuery() {
    return this.#y
   }
   refetch({
    ...t
   } = {}) {
    return this.fetch({
     ...t
    })
   }
   fetchOptimistic(t) {
    let e = this.#i.defaultQueryOptions(t),
     s = this.#i.getQueryCache().build(this.#i, e);
    return s.fetch().then(() => this.createResult(s, e))
   }
   fetch(t) {
    return this.#Q({
     ...t,
     cancelRefetch: t.cancelRefetch ?? !0
    }).then(() => (this.updateResult(), this.#m))
   }
   #Q(t) {
    this.#U();
    let e = this.#y.fetch(this.options, t);
    return t?.throwOnError || (e = e.catch(a.z)), e
   }
   #x() {
    this.#E();
    let t = (0, a.H)(this.options.staleTime, this.#y);
    if (a.l || this.#m.isStale || !(0, a.u)(t)) return;
    let e = (0, a.C)(this.#m.dataUpdatedAt, t);
    this.#S = o.U.setTimeout(() => {
     this.#m.isStale || this.updateResult()
    }, e + 1)
   }
   #D() {
    return ("function" == typeof this.options.refetchInterval ? this.options.refetchInterval(this.#y) : this.options.refetchInterval) ?? !1
   }
   #j(t) {
    this.#P(), this.#T = t, !a.l && !1 !== (0, a.O)(this.options.enabled, this.#y) && (0, a.u)(this.#T) && 0 !== this.#T && (this.#w = o.U.setInterval(() => {
     (this.options.refetchIntervalInBackground || e.f.isFocused()) && this.#Q()
    }, this.#T))
   }
   #F() {
    this.#x(), this.#j(this.#D())
   }
   #E() {
    this.#S && (o.U.clearTimeout(this.#S), this.#S = void 0)
   }
   #P() {
    this.#w && (o.U.clearInterval(this.#w), this.#w = void 0)
   }
   createResult(t, e) {
    let s, r = this.#y,
     o = this.options,
     u = this.#m,
     h = this.#b,
     p = this.#g,
     f = t !== r ? t.state : this.#v,
     {
      state: y
     } = t,
     v = {
      ...y
     },
     m = !1;
    if (e._optimisticResults) {
     let s = this.hasListeners(),
      n = !s && c(t, e),
      a = s && l(t, r, e, o);
     (n || a) && (v = {
      ...v,
      ...(0, i.W)(y.data, t.options)
     }), "isRestoring" === e._optimisticResults && (v.fetchStatus = "idle")
    }
    let {
     error: b,
     errorUpdatedAt: g,
     status: R
    } = v;
    s = v.data;
    let O = !1;
    if (void 0 !== e.placeholderData && void 0 === s && "pending" === R) {
     let t;
     u?.isPlaceholderData && e.placeholderData === p?.placeholderData ? (t = u.data, O = !0) : t = "function" == typeof e.placeholderData ? e.placeholderData(this.#C?.state.data, this.#C) : e.placeholderData, void 0 !== t && (R = "success", s = (0, a.M)(u?.data, t, e), m = !0)
    }
    if (e.select && void 0 !== s && !O)
     if (u && s === h?.data && e.select === this.#R) s = this.#O;
     else try {
      this.#R = e.select, s = e.select(s), s = (0, a.M)(u?.data, s, e), this.#O = s, this.#p = null
     } catch (t) {
      this.#p = t
     }
    this.#p && (b = this.#p, s = this.#O, g = Date.now(), R = "error");
    let C = "fetching" === v.fetchStatus,
     S = "pending" === R,
     w = "error" === R,
     T = S && C,
     I = void 0 !== s,
     Q = {
      status: R,
      fetchStatus: v.fetchStatus,
      isPending: S,
      isSuccess: "success" === R,
      isError: w,
      isInitialLoading: T,
      isLoading: T,
      data: s,
      dataUpdatedAt: v.dataUpdatedAt,
      error: b,
      errorUpdatedAt: g,
      failureCount: v.fetchFailureCount,
      failureReason: v.fetchFailureReason,
      errorUpdateCount: v.errorUpdateCount,
      isFetched: v.dataUpdateCount > 0 || v.errorUpdateCount > 0,
      isFetchedAfterMount: v.dataUpdateCount > f.dataUpdateCount || v.errorUpdateCount > f.errorUpdateCount,
      isFetching: C,
      isRefetching: C && !S,
      isLoadingError: w && !I,
      isPaused: "paused" === v.fetchStatus,
      isPlaceholderData: m,
      isRefetchError: w && I,
      isStale: d(t, e),
      refetch: this.refetch,
      promise: this.#f,
      isEnabled: !1 !== (0, a.O)(e.enabled, t)
     };
    if (this.options.experimental_prefetchInRender) {
     let e = void 0 !== Q.data,
      s = "error" === Q.status && !e,
      i = t => {
       s ? t.reject(Q.error) : e && t.resolve(Q.data)
      },
      a = () => {
       i(this.#f = Q.promise = (0, n.D)())
      },
      o = this.#f;
     switch (o.status) {
      case "pending":
       t.queryHash === r.queryHash && i(o);
       break;
      case "fulfilled":
       (s || Q.data !== o.value) && a();
       break;
      case "rejected":
       s && Q.error === o.reason || a()
     }
    }
    return Q
   }
   updateResult() {
    let t = this.#m,
     e = this.createResult(this.#y, this.options);
    if (this.#b = this.#y.state, this.#g = this.options, void 0 !== this.#b.data && (this.#C = this.#y), (0, a.U)(e, t)) return;
    this.#m = e;
    let s = () => {
     if (!t) return !0;
     let {
      notifyOnChangeProps: e
     } = this.options, s = "function" == typeof e ? e() : e;
     if ("all" === s || !s && !this.#I.size) return !0;
     let i = new Set(s ?? this.#I);
     return this.options.throwOnError && i.add("error"), Object.keys(this.#m).some(e => this.#m[e] !== t[e] && i.has(e))
    };
    this.#q({
     listeners: s()
    })
   }
   #U() {
    let t = this.#i.getQueryCache().build(this.#i, this.options);
    if (t === this.#y) return;
    let e = this.#y;
    this.#y = t, this.#v = t.state, this.hasListeners() && (e?.removeObserver(this), t.addObserver(this))
   }
   onQueryUpdate() {
    this.updateResult(), this.hasListeners() && this.#F()
   }
   #q(t) {
    s.f.batch(() => {
     t.listeners && this.listeners.forEach(t => {
      t(this.#m)
     }), this.#i.getQueryCache().notify({
      query: this.#y,
      type: "observerResultsUpdated"
     })
    })
   }
  };

 function c(t, e) {
  return !1 !== (0, a.O)(e.enabled, t) && void 0 === t.state.data && ("error" !== t.state.status || !1 !== e.retryOnMount) || void 0 !== t.state.data && h(t, e, e.refetchOnMount)
 }

 function h(t, e, s) {
  if (!1 !== (0, a.O)(e.enabled, t) && "static" !== (0, a.H)(e.staleTime, t)) {
   let i = "function" == typeof s ? s(t) : s;
   return "always" === i || !1 !== i && d(t, e)
  }
  return !1
 }

 function l(t, e, s, i) {
  return (t !== e || !1 === (0, a.O)(i.enabled, t)) && (!s.suspense || "error" !== t.state.status) && d(t, s)
 }

 function d(t, e) {
  return !1 !== (0, a.O)(e.enabled, t) && t.isStaleByTime((0, a.H)(e.staleTime, t))
 }
 t.s(["f", 0, u])
}, 749903, t => {
 "use strict";
 var e = t.i(633533),
  s = t.i(994891),
  i = class {
   #M;
   destroy() {
    this.clearGcTimeout()
   }
   scheduleGc() {
    this.clearGcTimeout(), (0, s.u)(this.gcTime) && (this.#M = e.U.setTimeout(() => {
     this.optionalRemove()
    }, this.gcTime))
   }
   updateGcTime(t) {
    this.gcTime = Math.max(this.gcTime || 0, t ?? (s.l ? 1 / 0 : 3e5))
   }
   clearGcTimeout() {
    this.#M && (e.U.clearTimeout(this.#M), this.#M = void 0)
   }
  };
 t.s(["f", 0, i])
}, 323618, 175149, t => {
 "use strict";
 var e = t.i(271974),
  s = t.i(585817),
  i = t.i(994891),
  r = new class extends s.f {
   #A = !0;
   #e;
   #s;
   constructor() {
    super(), this.#s = t => {
     if (!i.l && window.addEventListener) {
      let e = () => t(!0),
       s = () => t(!1);
      return window.addEventListener("online", e, !1), window.addEventListener("offline", s, !1), () => {
       window.removeEventListener("online", e), window.removeEventListener("offline", s)
      }
     }
    }
   }
   onSubscribe() {
    this.#e || this.setEventListener(this.#s)
   }
   onUnsubscribe() {
    this.hasListeners() || (this.#e?.(), this.#e = void 0)
   }
   setEventListener(t) {
    this.#s = t, this.#e?.(), this.#e = t(this.setOnline.bind(this))
   }
   setOnline(t) {
    this.#A !== t && (this.#A = t, this.listeners.forEach(e => {
     e(t)
    }))
   }
   isOnline() {
    return this.#A
   }
  };
 t.s(["f", 0, r], 175149);
 var n = t.i(589202);

 function a(t) {
  return Math.min(1e3 * 2 ** t, 3e4)
 }

 function o(t) {
  return (t ?? "online") !== "online" || r.isOnline()
 }
 var u = class extends Error {
  constructor(t) {
   super("CancelledError"), this.revert = t?.revert, this.silent = t?.silent
  }
 };
 t.s(["x", 0, u, "e", 0, o, "v", 0, function(t) {
  let s, c = !1,
   h = 0,
   l = (0, n.D)(),
   d = () => e.f.isFocused() && ("always" === t.networkMode || r.isOnline()) && t.canRun(),
   p = () => o(t.networkMode) && t.canRun(),
   f = t => {
    "pending" === l.status && (s?.(), l.resolve(t))
   },
   y = t => {
    "pending" === l.status && (s?.(), l.reject(t))
   },
   v = () => new Promise(e => {
    s = t => {
     ("pending" !== l.status || d()) && e(t)
    }, t.onPause?.()
   }).then(() => {
    s = void 0, "pending" === l.status && t.onContinue?.()
   }),
   m = () => {
    let e;
    if ("pending" !== l.status) return;
    let s = 0 === h ? t.initialPromise : void 0;
    try {
     e = s ?? t.fn()
    } catch (t) {
     e = Promise.reject(t)
    }
    Promise.resolve(e).then(f).catch(e => {
     if ("pending" !== l.status) return;
     let s = t.retry ?? 3 * !i.l,
      r = t.retryDelay ?? a,
      n = "function" == typeof r ? r(h, e) : r,
      o = !0 === s || "number" == typeof s && h < s || "function" == typeof s && s(h, e);
     c || !o ? y(e) : (h++, t.onFail?.(h, e), (0, i.s)(n).then(() => d() ? void 0 : v()).then(() => {
      c ? y(e) : m()
     }))
    })
   };
  return {
   promise: l,
   status: () => l.status,
   cancel: e => {
    if ("pending" === l.status) {
     let s = new u(e);
     y(s), t.onCancel?.(s)
    }
   },
   continue: () => (s?.(), l),
   cancelRetry: () => {
    c = !0
   },
   continueRetry: () => {
    c = !1
   },
   canStart: p,
   start: () => (p() ? m() : v().then(m), l)
  }
 }, "M", 0, function(t) {
  return t instanceof u
 }], 323618)
}, 589202, 633533, 994891, t => {
 "use strict";
 var e = {
   setTimeout: (t, e) => setTimeout(t, e),
   clearTimeout: t => clearTimeout(t),
   setInterval: (t, e) => setInterval(t, e),
   clearInterval: t => clearInterval(t)
  },
  s = new class {
   #k = e;
   #L = !1;
   setTimeoutProvider(t) {
    this.#k = t
   }
   setTimeout(t, e) {
    return this.#k.setTimeout(t, e)
   }
   clearTimeout(t) {
    this.#k.clearTimeout(t)
   }
   setInterval(t, e) {
    return this.#k.setInterval(t, e)
   }
   clearInterval(t) {
    this.#k.clearInterval(t)
   }
  };
 t.s(["T", 0, function(t) {
  setTimeout(t, 0)
 }, "U", 0, s], 633533);
 var i = "u" < typeof window || "Deno" in globalThis;

 function r() {}

 function n(t, e) {
  return (e?.queryKeyHashFn || a)(t)
 }

 function a(t) {
  return JSON.stringify(t, (t, e) => l(e) ? Object.keys(e).sort().reduce((t, s) => (t[s] = e[s], t), {}) : e)
 }

 function o(t, e) {
  return t === e || typeof t == typeof e && !!t && !!e && "object" == typeof t && "object" == typeof e && Object.keys(e).every(s => o(t[s], e[s]))
 }
 var u = Object.prototype.hasOwnProperty;

 function c(t, e, s = 0) {
  if (t === e) return t;
  if (s > 500) return e;
  let i = h(t) && h(e);
  if (!i && !(l(t) && l(e))) return e;
  let r = (i ? t : Object.keys(t)).length,
   n = i ? e : Object.keys(e),
   a = n.length,
   o = i ? Array(a) : {},
   d = 0;
  for (let h = 0; h < a; h++) {
   let a = i ? h : n[h],
    l = t[a],
    p = e[a];
   if (l === p) {
    o[a] = l, (i ? h < r : u.call(t, a)) && d++;
    continue
   }
   if (null === l || null === p || "object" != typeof l || "object" != typeof p) {
    o[a] = p;
    continue
   }
   let f = c(l, p, s + 1);
   o[a] = f, f === l && d++
  }
  return r === a && d === r ? t : o
 }

 function h(t) {
  return Array.isArray(t) && t.length === Object.keys(t).length
 }

 function l(t) {
  if (!d(t)) return !1;
  let e = t.constructor;
  if (void 0 === e) return !0;
  let s = e.prototype;
  return !!d(s) && !!s.hasOwnProperty("isPrototypeOf") && Object.getPrototypeOf(t) === Object.prototype
 }

 function d(t) {
  return "[object Object]" === Object.prototype.toString.call(t)
 }
 var p = Symbol();
 t.s(["d", 0, function(t, e, s) {
  let i, r = !1;
  return Object.defineProperty(t, "signal", {
   enumerable: !0,
   get: () => (i ??= e(), r || (r = !0, i.aborted ? s() : i.addEventListener("abort", s, {
    once: !0
   })), i)
  }), t
 }, "E", 0, function(t, e, s = 0) {
  let i = [...t, e];
  return s && i.length > s ? i.slice(1) : i
 }, "R", 0, function(t, e, s = 0) {
  let i = [e, ...t];
  return s && i.length > s ? i.slice(0, -1) : i
 }, "W", 0, function(t, e) {
  return !t.queryFn && e?.initialPromise ? () => e.initialPromise : t.queryFn && t.queryFn !== p ? t.queryFn : () => Promise.reject(Error(`Missing queryFn: '${t.queryHash}'`))
 }, "b", 0, function(t, e) {
  return "function" == typeof t ? t(e) : t
 }, "q", 0, a, "J", 0, n, "l", 0, i, "u", 0, function(t) {
  return "number" == typeof t && t >= 0 && 1 / 0 !== t
 }, "y", 0, function(t) {
  return t
 }, "L", 0, function(t, e) {
  let {
   exact: s,
   status: i,
   predicate: r,
   mutationKey: n
  } = t;
  if (n) {
   if (!e.options.mutationKey) return !1;
   if (s) {
    if (a(e.options.mutationKey) !== a(n)) return !1
   } else if (!o(e.options.mutationKey, n)) return !1
  }
  return (!i || e.state.status === i) && (!r || !!r(e))
 }, "N", 0, function(t, e) {
  let {
   type: s = "all",
   exact: i,
   fetchStatus: r,
   predicate: a,
   queryKey: u,
   stale: c
  } = t;
  if (u) {
   if (i) {
    if (e.queryHash !== n(u, e.options)) return !1
   } else if (!o(e.queryKey, u)) return !1
  }
  if ("all" !== s) {
   let t = e.isActive();
   if ("active" === s && !t || "inactive" === s && t) return !1
  }
  return ("boolean" != typeof c || e.isStale() === c) && (!r || r === e.state.fetchStatus) && (!a || !!a(e))
 }, "z", 0, r, "P", 0, o, "M", 0, function(t, e, s) {
  return "function" == typeof s.structuralSharing ? s.structuralSharing(t, e) : !1 !== s.structuralSharing ? c(t, e) : e
 }, "B", 0, c, "O", 0, function(t, e) {
  return "function" == typeof t ? t(e) : t
 }, "H", 0, function(t, e) {
  return "function" == typeof t ? t(e) : t
 }, "U", 0, function(t, e) {
  if (!e || Object.keys(t).length !== Object.keys(e).length) return !1;
  for (let s in t)
   if (t[s] !== e[s]) return !1;
  return !0
 }, "Z", 0, function(t, e) {
  return "function" == typeof t ? t(...e) : !!t
 }, "V", 0, p, "s", 0, function(t) {
  return new Promise(e => {
   s.setTimeout(e, t)
  })
 }, "C", 0, function(t, e) {
  return Math.max(t + (e || 0) - Date.now(), 0)
 }], 994891), t.s(["D", 0, function() {
  let t, e, s = new Promise((s, i) => {
   t = s, e = i
  });

  function i(t) {
   Object.assign(s, t), delete s.resolve, delete s.reject
  }
  return s.status = "pending", s.catch(() => {}), s.resolve = e => {
   i({
    status: "fulfilled",
    value: e
   }), t(e)
  }, s.reject = t => {
   i({
    status: "rejected",
    reason: t
   }), e(t)
  }, s
 }, "z", 0, function(t) {
  let e;
  if (t.then(t => (e = t, t), r)?.catch(r), void 0 !== e) return {
   data: e
  }
 }], 589202)
}, 126148, t => {
 "use strict";
 var e = t.i(146524),
  s = e.createContext(!1);
 s.Provider, t.s(["f", 0, () => e.useContext(s)])
}, 376217, t => {
 "use strict";
 var e = t.i(146524),
  s = t.i(888009),
  i = e.createContext(void 0);
 t.s(["P", 0, ({
  client: t,
  children: r
 }) => (e.useEffect(() => (t.mount(), () => {
  t.unmount()
 }), [t]), (0, s.jsx)(i.Provider, {
  value: t,
  children: r
 })), "d", 0, t => {
  let s = e.useContext(i);
  if (t) return t;
  if (!s) throw Error("No QueryClient set, use QueryClientProvider to set one");
  return s
 }])
}, 523361, 288671, t => {
 "use strict";
 let e;
 var s = t.i(146524);
 t.i(888009);
 var i = s.createContext((e = !1, {
  clearReset: () => {
   e = !1
  },
  reset: () => {
   e = !0
  },
  isReset: () => e
 }));
 t.s(["f", 0, () => s.useContext(i)], 523361);
 var r = t.i(994891);
 t.s(["l", 0, (t, e, s) => {
  let i = s?.state.error && "function" == typeof t.throwOnError ? (0, r.Z)(t.throwOnError, [s.state.error, s]) : t.throwOnError;
  (t.suspense || t.experimental_prefetchInRender || i) && !e.isReset() && (t.retryOnMount = !1)
 }, "P", 0, ({
  result: t,
  errorResetBoundary: e,
  throwOnError: s,
  query: i,
  suspense: n
 }) => t.isError && !e.isReset() && !t.isFetching && i && (n && void 0 === t.data || (0, r.Z)(s, [t.error, i])), "E", 0, t => {
  s.useEffect(() => {
   t.clearReset()
  }, [t])
 }], 288671)
}, 832531, 39754, 979303, t => {
 "use strict";
 var e = t.i(986787),
  s = t.i(146524),
  i = t.i(994891),
  r = t.i(394391),
  n = t.i(376217),
  a = t.i(523361),
  o = t.i(288671),
  u = t.i(126148),
  c = t => {
   if (t.suspense) {
    let e = t => "static" === t ? t : Math.max(t ?? 1e3, 1e3),
     s = t.staleTime;
    t.staleTime = "function" == typeof s ? (...t) => e(s(...t)) : e(s), "number" == typeof t.gcTime && (t.gcTime = Math.max(t.gcTime, 1e3))
   }
  },
  h = (t, e) => t.isLoading && t.isFetching && !e,
  l = (t, e) => t?.suspense && e.isPending,
  d = (t, e, s) => e.fetchOptimistic(t).catch(() => {
   s.clearReset()
  });

 function p(t, e, p) {
  let f = (0, u.f)(),
   y = (0, a.f)(),
   v = (0, n.d)(p),
   m = v.defaultQueryOptions(t);
  v.getDefaultOptions().queries?._experimental_beforeQuery?.(m);
  let b = v.getQueryCache().get(m.queryHash);
  m._optimisticResults = f ? "isRestoring" : "optimistic", c(m), (0, o.l)(m, y, b), (0, o.E)(y);
  let g = !v.getQueryCache().get(m.queryHash),
   [R] = s.useState(() => new e(v, m)),
   O = R.getOptimisticResult(m),
   C = !f && !1 !== t.subscribed;
  if (s.useSyncExternalStore(s.useCallback(t => {
    let e = C ? R.subscribe(r.f.batchCalls(t)) : i.z;
    return R.updateResult(), e
   }, [R, C]), () => R.getCurrentResult(), () => R.getCurrentResult()), s.useEffect(() => {
    R.setOptions(m)
   }, [m, R]), l(m, O)) throw d(m, R, y);
  if ((0, o.P)({
    result: O,
    errorResetBoundary: y,
    throwOnError: m.throwOnError,
    query: b,
    suspense: m.suspense
   })) throw O.error;
  if (v.getDefaultOptions().queries?._experimental_afterQuery?.(m, O), m.experimental_prefetchInRender && !i.l && h(O, f)) {
   let t = g ? d(m, R, y) : b?.promise;
   t?.catch(i.z).finally(() => {
    R.updateResult()
   })
  }
  return m.notifyOnChangeProps ? O : R.trackResult(O)
 }
 t.s(["A", 0, (t, e) => void 0 === e.state.data, "p", 0, c, "X", 0, d, "Q", 0, l, "t", 0, h], 39754), t.s(["f", 0, p], 979303), t.s(["f", 0, function(t, s) {
  return p(t, e.f, s)
 }], 832531)
}, 475122, 45455, t => {
 "use strict";
 t.s(["E", 0, 864e5, "L", 0, 36e5, "w", 0, 6e4, "Z", 0, 1e3, "M", 0, 1e9, "p", 0, 1e3, "x", 0, 1048576, "g", 0, 1e6], 45455);
 let e = "enduser.id",
  s = "enduser.device_id",
  i = "enduser.statsig.stable_id",
  r = "client.instance.id",
  n = [e, s, i, r];
 t.s(["E", 0, "advice.prometheus_export_resource_attributes", "G", 0, "browser.page.session.duration", "H", 0, "browser.page.state", "f", 0, r, "d", 0, "cloud.availability_zone", "A", 0, "deployment.environment.name", "w", 0, "deployment.host.name", "V", 0, s, "_", 0, e, "Q", 0, i, "N", 0, "error.cause.message", "M", 0, "error.event", "e", 0, "error.message", "g", 0, "event.name", "v", 0, "scope", "h", 0, "service.instance.id", "s", 0, "service.platform", "t", 0, "service.process.runtime.name", "C", 0, "service.runtime", "$", 0, "user_agent.synthetic.source", "B", 0, "user_agent.synthetic.type", "i", 0, {
  headers: {},
  concurrencyLimit: 2
 }, "F", 0, n, "b", 0, {
  times: 3,
  delay: 5e3
 }, "n", 0, 1e4, "u", 0, "telemetry.otel_token", "j", 0, 6e5], 475122)
}]);

//# sourceMappingURL=32m0w-5o--ly-.js.map