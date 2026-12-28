(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 710506, e => {
 "use strict";
 var t = e.i(994891);

 function r(e, {
  pages: t,
  pageParams: n
 }) {
  let o = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[o], t, n[o], n) : void 0
 }

 function n(e, {
  pages: t,
  pageParams: r
 }) {
  return t.length > 0 ? e.getPreviousPageParam?.(t[0], t, r[0], r) : void 0
 }
 e.s(["B", 0, function(e, t) {
  return !!t && null != r(e, t)
 }, "u", 0, function(e, t) {
  return !!t && !!e.getPreviousPageParam && null != n(e, t)
 }, "T", 0, function(e) {
  return {
   onFetch: (o, i) => {
    let a = o.options,
     s = o.fetchOptions?.meta?.fetchMore?.direction,
     u = o.state.data?.pages || [],
     l = o.state.data?.pageParams || [],
     c = {
      pages: [],
      pageParams: []
     },
     d = 0,
     f = async () => {
      let i = !1,
       f = (0, t.W)(o.options, o.fetchOptions),
       p = async (e, r, n) => {
        let a;
        if (i) return Promise.reject();
        if (null == r && e.pages.length) return Promise.resolve(e);
        let s = (a = {
          client: o.client,
          queryKey: o.queryKey,
          pageParam: r,
          direction: n ? "backward" : "forward",
          meta: o.options.meta
         }, (0, t.d)(a, () => o.signal, () => i = !0), a),
         u = await f(s),
         {
          maxPages: l
         } = o.options,
         c = n ? t.R : t.E;
        return {
         pages: c(e.pages, u, l),
         pageParams: c(e.pageParams, r, l)
        }
       };
      if (s && u.length) {
       let e = "backward" === s,
        t = {
         pages: u,
         pageParams: l
        },
        o = (e ? n : r)(a, t);
       c = await p(t, o, e)
      } else {
       let t = e ?? u.length;
       do {
        let e = 0 === d ? l[0] ?? a.initialPageParam : r(a, c);
        if (d > 0 && null == e) break;
        c = await p(c, e), d++
       } while (d < t)
      }
      return c
     };
    o.options.persister ? o.fetchFn = () => o.options.persister?.(f, {
     client: o.client,
     queryKey: o.queryKey,
     meta: o.options.meta,
     signal: o.signal
    }, i) : o.fetchFn = f
   }
  }
 }])
}, 199713, 410006, e => {
 "use strict";
 var t = e.i(994891),
  r = e.i(423024),
  n = e.i(394391),
  o = e.i(585817),
  i = class extends o.f {
   constructor(e = {}) {
    super(), this.config = e, this.#e = new Map
   }
   #e;
   build(e, n, o) {
    let i = n.queryKey,
     a = n.queryHash ?? (0, t.J)(i, n),
     s = this.get(a);
    return s || (s = new r.X({
     client: e,
     queryKey: i,
     queryHash: a,
     options: e.defaultQueryOptions(n),
     state: o,
     defaultOptions: e.getQueryDefaults(i)
    }), this.add(s)), s
   }
   add(e) {
    this.#e.has(e.queryHash) || (this.#e.set(e.queryHash, e), this.notify({
     type: "added",
     query: e
    }))
   }
   remove(e) {
    let t = this.#e.get(e.queryHash);
    t && (e.destroy(), t === e && this.#e.delete(e.queryHash), this.notify({
     type: "removed",
     query: e
    }))
   }
   clear() {
    n.f.batch(() => {
     this.getAll().forEach(e => {
      this.remove(e)
     })
    })
   }
   get(e) {
    return this.#e.get(e)
   }
   getAll() {
    return [...this.#e.values()]
   }
   find(e) {
    let r = {
     exact: !0,
     ...e
    };
    return this.getAll().find(e => (0, t.N)(r, e))
   }
   findAll(e = {}) {
    let r = this.getAll();
    return Object.keys(e).length > 0 ? r.filter(r => (0, t.N)(e, r)) : r
   }
   notify(e) {
    n.f.batch(() => {
     this.listeners.forEach(t => {
      t(e)
     })
    })
   }
   onFocus() {
    n.f.batch(() => {
     this.getAll().forEach(e => {
      e.onFocus()
     })
    })
   }
   onOnline() {
    n.f.batch(() => {
     this.getAll().forEach(e => {
      e.onOnline()
     })
    })
   }
  };
 e.s(["f", 0, i], 199713);
 var a = e.i(735838),
  s = o,
  u = class extends s.f {
   constructor(e = {}) {
    super(), this.config = e, this.#t = new Set, this.#r = new Map, this.#n = 0
   }
   #t;
   #r;
   #n;
   build(e, t, r) {
    let n = new a.I({
     client: e,
     mutationCache: this,
     mutationId: ++this.#n,
     options: e.defaultMutationOptions(t),
     state: r
    });
    return this.add(n), n
   }
   add(e) {
    this.#t.add(e);
    let t = l(e);
    if ("string" == typeof t) {
     let r = this.#r.get(t);
     r ? r.push(e) : this.#r.set(t, [e])
    }
    this.notify({
     type: "added",
     mutation: e
    })
   }
   remove(e) {
    if (this.#t.delete(e)) {
     let t = l(e);
     if ("string" == typeof t) {
      let r = this.#r.get(t);
      if (r)
       if (r.length > 1) {
        let t = r.indexOf(e); - 1 !== t && r.splice(t, 1)
       } else r[0] === e && this.#r.delete(t)
     }
    }
    this.notify({
     type: "removed",
     mutation: e
    })
   }
   canRun(e) {
    let t = l(e);
    if ("string" != typeof t) return !0;
    {
     let r = this.#r.get(t),
      n = r?.find(e => "pending" === e.state.status);
     return !n || n === e
    }
   }
   runNext(e) {
    let t = l(e);
    if ("string" != typeof t) return Promise.resolve();
    {
     let r = this.#r.get(t)?.find(t => t !== e && t.state.isPaused);
     return r?.continue() ?? Promise.resolve()
    }
   }
   clear() {
    n.f.batch(() => {
     this.#t.forEach(e => {
      this.notify({
       type: "removed",
       mutation: e
      })
     }), this.#t.clear(), this.#r.clear()
    })
   }
   getAll() {
    return Array.from(this.#t)
   }
   find(e) {
    let r = {
     exact: !0,
     ...e
    };
    return this.getAll().find(e => (0, t.L)(r, e))
   }
   findAll(e = {}) {
    return this.getAll().filter(r => (0, t.L)(e, r))
   }
   notify(e) {
    n.f.batch(() => {
     this.listeners.forEach(t => {
      t(e)
     })
    })
   }
   resumePausedMutations() {
    let e = this.getAll().filter(e => e.state.isPaused);
    return n.f.batch(() => Promise.all(e.map(e => e.continue().catch(t.z))))
   }
  };

 function l(e) {
  return e.options.scope?.id
 }
 e.s(["f", 0, u], 410006)
}, 827169, e => {
 "use strict";
 var t = e.i(994891),
  r = e.i(199713),
  n = e.i(410006),
  o = e.i(271974),
  i = e.i(175149),
  a = e.i(394391),
  s = e.i(710506),
  u = class {
   #o;
   #i;
   #a;
   #s;
   #u;
   #l;
   #c;
   #d;
   constructor(e = {}) {
    this.#o = e.queryCache || new r.f, this.#i = e.mutationCache || new n.f, this.#a = e.defaultOptions || {}, this.#s = new Map, this.#u = new Map, this.#l = 0
   }
   mount() {
    this.#l++, 1 === this.#l && (this.#c = o.f.subscribe(async e => {
     e && (await this.resumePausedMutations(), this.#o.onFocus())
    }), this.#d = i.f.subscribe(async e => {
     e && (await this.resumePausedMutations(), this.#o.onOnline())
    }))
   }
   unmount() {
    this.#l--, 0 === this.#l && (this.#c?.(), this.#c = void 0, this.#d?.(), this.#d = void 0)
   }
   isFetching(e) {
    return this.#o.findAll({
     ...e,
     fetchStatus: "fetching"
    }).length
   }
   isMutating(e) {
    return this.#i.findAll({
     ...e,
     status: "pending"
    }).length
   }
   getQueryData(e) {
    let t = this.defaultQueryOptions({
     queryKey: e
    });
    return this.#o.get(t.queryHash)?.state.data
   }
   ensureQueryData(e) {
    let r = this.defaultQueryOptions(e),
     n = this.#o.build(this, r),
     o = n.state.data;
    return void 0 === o ? this.fetchQuery(e) : (e.revalidateIfStale && n.isStaleByTime((0, t.H)(r.staleTime, n)) && this.prefetchQuery(r), Promise.resolve(o))
   }
   getQueriesData(e) {
    return this.#o.findAll(e).map(({
     queryKey: e,
     state: t
    }) => [e, t.data])
   }
   setQueryData(e, r, n) {
    let o = this.defaultQueryOptions({
      queryKey: e
     }),
     i = this.#o.get(o.queryHash),
     a = i?.state.data,
     s = (0, t.b)(r, a);
    if (void 0 !== s) return this.#o.build(this, o).setData(s, {
     ...n,
     manual: !0
    })
   }
   setQueriesData(e, t, r) {
    return a.f.batch(() => this.#o.findAll(e).map(({
     queryKey: e
    }) => [e, this.setQueryData(e, t, r)]))
   }
   getQueryState(e) {
    let t = this.defaultQueryOptions({
     queryKey: e
    });
    return this.#o.get(t.queryHash)?.state
   }
   removeQueries(e) {
    let t = this.#o;
    a.f.batch(() => {
     t.findAll(e).forEach(e => {
      t.remove(e)
     })
    })
   }
   resetQueries(e, t) {
    let r = this.#o;
    return a.f.batch(() => (r.findAll(e).forEach(e => {
     e.reset()
    }), this.refetchQueries({
     type: "active",
     ...e
    }, t)))
   }
   cancelQueries(e, r = {}) {
    let n = {
     revert: !0,
     ...r
    };
    return Promise.all(a.f.batch(() => this.#o.findAll(e).map(e => e.cancel(n)))).then(t.z).catch(t.z)
   }
   invalidateQueries(e, t = {}) {
    return a.f.batch(() => (this.#o.findAll(e).forEach(e => {
     e.invalidate()
    }), e?.refetchType === "none") ? Promise.resolve() : this.refetchQueries({
     ...e,
     type: e?.refetchType ?? e?.type ?? "active"
    }, t))
   }
   refetchQueries(e, r = {}) {
    let n = {
     ...r,
     cancelRefetch: r.cancelRefetch ?? !0
    };
    return Promise.all(a.f.batch(() => this.#o.findAll(e).filter(e => !e.isDisabled() && !e.isStatic()).map(e => {
     let r = e.fetch(void 0, n);
     return n.throwOnError || (r = r.catch(t.z)), "paused" === e.state.fetchStatus ? Promise.resolve() : r
    }))).then(t.z)
   }
   fetchQuery(e) {
    let r = this.defaultQueryOptions(e);
    void 0 === r.retry && (r.retry = !1);
    let n = this.#o.build(this, r);
    return n.isStaleByTime((0, t.H)(r.staleTime, n)) ? n.fetch(r) : Promise.resolve(n.state.data)
   }
   prefetchQuery(e) {
    return this.fetchQuery(e).then(t.z).catch(t.z)
   }
   fetchInfiniteQuery(e) {
    return e.behavior = (0, s.T)(e.pages), this.fetchQuery(e)
   }
   prefetchInfiniteQuery(e) {
    return this.fetchInfiniteQuery(e).then(t.z).catch(t.z)
   }
   ensureInfiniteQueryData(e) {
    return e.behavior = (0, s.T)(e.pages), this.ensureQueryData(e)
   }
   resumePausedMutations() {
    return i.f.isOnline() ? this.#i.resumePausedMutations() : Promise.resolve()
   }
   getQueryCache() {
    return this.#o
   }
   getMutationCache() {
    return this.#i
   }
   getDefaultOptions() {
    return this.#a
   }
   setDefaultOptions(e) {
    this.#a = e
   }
   setQueryDefaults(e, r) {
    this.#s.set((0, t.q)(e), {
     queryKey: e,
     defaultOptions: r
    })
   }
   getQueryDefaults(e) {
    let r = [...this.#s.values()],
     n = {};
    return r.forEach(r => {
     (0, t.P)(e, r.queryKey) && Object.assign(n, r.defaultOptions)
    }), n
   }
   setMutationDefaults(e, r) {
    this.#u.set((0, t.q)(e), {
     mutationKey: e,
     defaultOptions: r
    })
   }
   getMutationDefaults(e) {
    let r = [...this.#u.values()],
     n = {};
    return r.forEach(r => {
     (0, t.P)(e, r.mutationKey) && Object.assign(n, r.defaultOptions)
    }), n
   }
   defaultQueryOptions(e) {
    if (e._defaulted) return e;
    let r = {
     ...this.#a.queries,
     ...this.getQueryDefaults(e.queryKey),
     ...e,
     _defaulted: !0
    };
    return r.queryHash || (r.queryHash = (0, t.J)(r.queryKey, r)), void 0 === r.refetchOnReconnect && (r.refetchOnReconnect = "always" !== r.networkMode), void 0 === r.throwOnError && (r.throwOnError = !!r.suspense), !r.networkMode && r.persister && (r.networkMode = "offlineFirst"), r.queryFn === t.V && (r.enabled = !1), r
   }
   defaultMutationOptions(e) {
    return e?._defaulted ? e : {
     ...this.#a.mutations,
     ...e?.mutationKey && this.getMutationDefaults(e.mutationKey),
     ...e,
     _defaulted: !0
    }
   }
   clear() {
    this.#o.clear(), this.#i.clear()
   }
  };
 e.s(["f", 0, u])
}, 976400, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  WarningIcon: function() {
   return u
  },
  errorStyles: function() {
   return a
  },
  errorThemeCss: function() {
   return s
  }
 };
 for (var o in n) Object.defineProperty(r, o, {
  enumerable: !0,
  get: n[o]
 });
 e.r(692454);
 let i = e.r(888009);
 e.r(146524);
 let a = {
   container: {
    fontFamily: 'system-ui,"Segoe UI",Roboto,Helvetica,Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji"',
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
   },
   card: {
    marginTop: "-32px",
    maxWidth: "325px",
    padding: "32px 28px",
    textAlign: "left"
   },
   icon: {
    marginBottom: "24px"
   },
   title: {
    fontSize: "24px",
    fontWeight: 500,
    letterSpacing: "-0.02em",
    lineHeight: "32px",
    margin: "0 0 12px 0",
    color: "var(--next-error-title)"
   },
   message: {
    fontSize: "14px",
    fontWeight: 400,
    lineHeight: "21px",
    margin: "0 0 20px 0",
    color: "var(--next-error-message)"
   },
   form: {
    margin: 0
   },
   buttonGroup: {
    display: "flex",
    gap: "8px",
    alignItems: "center"
   },
   button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: "32px",
    padding: "0 12px",
    fontSize: "14px",
    fontWeight: 500,
    lineHeight: "20px",
    borderRadius: "6px",
    cursor: "pointer",
    color: "var(--next-error-btn-text)",
    background: "var(--next-error-btn-bg)",
    border: "var(--next-error-btn-border)"
   },
   buttonSecondary: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: "32px",
    padding: "0 12px",
    fontSize: "14px",
    fontWeight: 500,
    lineHeight: "20px",
    borderRadius: "6px",
    cursor: "pointer",
    color: "var(--next-error-btn-secondary-text)",
    background: "var(--next-error-btn-secondary-bg)",
    border: "var(--next-error-btn-secondary-border)"
   },
   digestFooter: {
    position: "fixed",
    bottom: "32px",
    left: "0",
    right: "0",
    textAlign: "center",
    fontFamily: 'ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,monospace',
    fontSize: "12px",
    lineHeight: "18px",
    fontWeight: 400,
    margin: "0",
    color: "var(--next-error-digest)"
   }
  },
  s = `
:root {
  --next-error-bg: #fff;
  --next-error-text: #171717;
  --next-error-title: #171717;
  --next-error-message: #171717;
  --next-error-digest: #666666;
  --next-error-btn-text: #fff;
  --next-error-btn-bg: #171717;
  --next-error-btn-border: none;
  --next-error-btn-secondary-text: #171717;
  --next-error-btn-secondary-bg: transparent;
  --next-error-btn-secondary-border: 1px solid rgba(0,0,0,0.08);
}
@media (prefers-color-scheme: dark) {
  :root {
    --next-error-bg: #0a0a0a;
    --next-error-text: #ededed;
    --next-error-title: #ededed;
    --next-error-message: #ededed;
    --next-error-digest: #a0a0a0;
    --next-error-btn-text: #0a0a0a;
    --next-error-btn-bg: #ededed;
    --next-error-btn-border: none;
    --next-error-btn-secondary-text: #ededed;
    --next-error-btn-secondary-bg: transparent;
    --next-error-btn-secondary-border: 1px solid rgba(255,255,255,0.14);
  }
}
body { margin: 0; color: var(--next-error-text); background: var(--next-error-bg); }
`.replace(/\n\s*/g, "");

 function u() {
  return (0, i.jsx)("svg", {
   width: "32",
   height: "32",
   viewBox: "-0.2 -1.5 32 32",
   fill: "none",
   style: a.icon,
   children: (0, i.jsx)("path", {
    d: "M16.9328 0C18.0839 0.000116771 19.1334 0.658832 19.634 1.69531L31.4299 26.1309C32.0708 27.4588 31.1036 28.9999 29.6291 29H2.00215C0.527541 29 -0.439628 27.4588 0.201371 26.1309L11.9973 1.69531C12.4979 0.658823 13.5474 7.75066e-05 14.6984 0H16.9328ZM3.59493 26H28.0363L16.9328 3H14.6984L3.59493 26ZM15.8156 19C16.9202 19.0001 17.8156 19.8955 17.8156 21C17.8156 22.1045 16.9202 22.9999 15.8156 23C14.7111 23 13.8156 22.1046 13.8156 21C13.8156 19.8954 14.7111 19 15.8156 19ZM17.3156 16.5H14.3156V8.5H17.3156V16.5Z",
    fill: "var(--next-error-title)"
   })
  })
 }("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
  value: !0
 }), Object.assign(r.default, r), t.exports = r.default)
}, 726709, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "default", {
  enumerable: !0,
  get: function() {
   return a
  }
 }), e.r(692454);
 let n = e.r(888009);
 e.r(146524);
 let o = e.r(208080),
  i = e.r(976400),
  a = function({
   error: e
  }) {
   let t = e?.digest,
    r = !!t;
   return (0, o.handleISRError)({
    error: e
   }), (0, n.jsxs)("html", {
    id: "__next_error__",
    children: [(0, n.jsx)("head", {
     children: (0, n.jsx)("style", {
      dangerouslySetInnerHTML: {
       __html: i.errorThemeCss
      }
     })
    }), (0, n.jsxs)("body", {
     children: [(0, n.jsx)("div", {
      style: i.errorStyles.container,
      children: (0, n.jsxs)("div", {
       style: i.errorStyles.card,
       children: [(0, n.jsx)(i.WarningIcon, {}), (0, n.jsx)("h1", {
        style: i.errorStyles.title,
        children: "This page couldn’t load"
       }), (0, n.jsx)("p", {
        style: i.errorStyles.message,
        children: r ? "A server error occurred. Reload to try again." : "Reload to try again, or go back."
       }), (0, n.jsxs)("div", {
        style: i.errorStyles.buttonGroup,
        children: [(0, n.jsx)("form", {
         style: i.errorStyles.form,
         children: (0, n.jsx)("button", {
          type: "submit",
          style: i.errorStyles.button,
          children: "Reload"
         })
        }), !r && (0, n.jsx)("button", {
         type: "button",
         style: i.errorStyles.buttonSecondary,
         onClick: () => {
          window.history.length > 1 ? window.history.back() : window.location.href = "/"
         },
         children: "Back"
        })]
       })]
      })
     }), t && (0, n.jsxs)("p", {
      style: i.errorStyles.digestFooter,
      children: ["ERROR ", t]
     })]
    })]
   })
  };
 ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
  value: !0
 }), Object.assign(r.default, r), t.exports = r.default)
}, 9105, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  ErrorBoundary: function() {
   return h
  },
  ErrorBoundaryHandler: function() {
   return _
  }
 };
 for (var o in n) Object.defineProperty(r, o, {
  enumerable: !0,
  get: n[o]
 });
 let i = e.r(288802),
  a = e.r(888009),
  s = i._(e.r(146524)),
  u = e.r(750266),
  l = e.r(214734);
 e.r(368567);
 let c = e.r(208080),
  d = e.r(319113),
  f = e.r(354489),
  p = "u" > typeof window && (0, d.isBot)(window.navigator.userAgent);
 class _ extends s.default.Component {
  static {
   this.contextType = f.AppRouterContext
  }
  constructor(e) {
   super(e), this.reset = () => {
    this.setState({
     error: null
    })
   }, this.retry = () => {
    (0, s.startTransition)(() => {
     this.context?.refresh(), this.reset()
    })
   }, this.state = {
    error: null,
    previousPathname: this.props.pathname
   }
  }
  static getDerivedStateFromError(e) {
   if ((0, l.isNextRouterError)(e)) throw e;
   return {
    error: {
     thrownValue: e
    }
   }
  }
  static getDerivedStateFromProps(e, t) {
   let {
    error: r
   } = t;
   return e.pathname !== t.previousPathname && t.error ? {
    error: null,
    previousPathname: e.pathname
   } : {
    error: t.error,
    previousPathname: e.pathname
   }
  }
  render() {
   if (this.state.error && !p) {
    let e = this.state.error.thrownValue;
    return (0, c.handleISRError)({
     error: e
    }), (0, a.jsxs)(a.Fragment, {
     children: [this.props.errorStyles, this.props.errorScripts, (0, a.jsx)(this.props.errorComponent, {
      error: e,
      reset: this.reset,
      retry: this.retry
     })]
    })
   }
   return this.props.children
  }
 }

 function h({
  errorComponent: e,
  errorStyles: t,
  errorScripts: r,
  children: n
 }) {
  let o = (0, u.useUntrackedPathname)();
  return e ? (0, a.jsx)(_, {
   pathname: o,
   errorComponent: e,
   errorStyles: t,
   errorScripts: r,
   children: n
  }) : (0, a.jsx)(a.Fragment, {
   children: n
  })
 }("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
  value: !0
 }), Object.assign(r.default, r), t.exports = r.default)
}, 208080, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "handleISRError", {
  enumerable: !0,
  get: function() {
   return o
  }
 });
 let n = e.r(410452);

 function o({
  error: e
 }) {
  if (!n.workUnitAsyncStorage) return;
  let t = n.workUnitAsyncStorage.getStore();
  switch (t?.type) {
   case "prerender":
   case "prerender-client":
   case "prerender-legacy":
    throw e && console.error(e), e;
   case "request":
   case "prerender-runtime":
   case "validation-client":
   case "cache":
   case "private-cache":
   case "unstable-cache":
   case "build-time-generator":
   case void 0:
    return
  }
 }("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
  value: !0
 }), Object.assign(r.default, r), t.exports = r.default)
}, 368567, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  handleHardNavError: function() {
   return a
  },
  useNavFailureHandler: function() {
   return s
  }
 };
 for (var o in n) Object.defineProperty(r, o, {
  enumerable: !0,
  get: n[o]
 });
 e.r(146524);
 let i = e.r(562266);

 function a(e) {
  return "u" > typeof window && !!window.next.__pendingUrl && (0, i.createHrefFromUrl)(new URL(window.location.href)) !== (0, i.createHrefFromUrl)(window.next.__pendingUrl) && (console.error("Error occurred during navigation, falling back to hard navigation", e), window.location.href = window.next.__pendingUrl.toString(), !0)
 }

 function s() {}("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
  value: !0
 }), Object.assign(r.default, r), t.exports = r.default)
}, 750266, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "useUntrackedPathname", {
  enumerable: !0,
  get: function() {
   return a
  }
 });
 let n = e.r(146524),
  o = e.r(789681),
  i = e.r(410452);

 function a() {
  return ! function() {
   if ("u" < typeof window) {
    let e = i.workUnitAsyncStorage.getStore();
    if (!e) return !1;
    switch (e.type) {
     case "prerender":
     case "prerender-client":
     case "validation-client":
      let t = e.fallbackRouteParams;
      return !!t && t.size > 0
    }
   }
   return !1
  }() ? (0, n.useContext)(o.PathnameContext) : null
 }("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
  value: !0
 }), Object.assign(r.default, r), t.exports = r.default)
}, 836775, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  RedirectBoundary: function() {
   return p
  },
  RedirectErrorBoundary: function() {
   return f
  }
 };
 for (var o in n) Object.defineProperty(r, o, {
  enumerable: !0,
  get: n[o]
 });
 let i = e.r(288802),
  a = e.r(888009),
  s = i._(e.r(146524)),
  u = e.r(580230),
  l = e.r(104144),
  c = e.r(46237);

 function d({
  redirect: e,
  reset: t,
  redirectType: r
 }) {
  let n = (0, u.useRouter)();
  return (0, s.useEffect)(() => {
   s.default.startTransition(() => {
    "push" === r ? n.push(e, {}) : n.replace(e, {}), t()
   })
  }, [e, r, t, n]), null
 }
 class f extends s.default.Component {
  constructor(e) {
   super(e), this.state = {
    redirect: null,
    redirectType: null
   }
  }
  static getDerivedStateFromError(e) {
   if ((0, c.isRedirectError)(e)) {
    let t = (0, l.getURLFromRedirectError)(e),
     r = (0, l.getRedirectTypeFromError)(e);
    return "handled" in e ? {
     redirect: null,
     redirectType: null
    } : {
     redirect: t,
     redirectType: r
    }
   }
   throw e
  }
  render() {
   let {
    redirect: e,
    redirectType: t
   } = this.state;
   return null !== e && null !== t ? (0, a.jsx)(d, {
    redirect: e,
    redirectType: t,
    reset: () => this.setState({
     redirect: null
    })
   }) : this.props.children
  }
 }

 function p({
  children: e
 }) {
  let t = (0, u.useRouter)();
  return (0, a.jsx)(f, {
   router: t,
   children: e
  })
 }("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
  value: !0
 }), Object.assign(r.default, r), t.exports = r.default)
}, 347152, (e, t, r) => {
 "use strict";

 function n(e) {
  return Array.isArray(e) ? `${e[0]}|${e[1]}|${e[2]}` : e
 }
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "createRouterCacheKey", {
  enumerable: !0,
  get: function() {
   return n
  }
 }), ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
  value: !0
 }), Object.assign(r.default, r), t.exports = r.default)
}, 684549, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  createHeadKey: function() {
   return a
  },
  createSegmentKey: function() {
   return i.createRouterCacheKey
  }
 };
 for (var o in n) Object.defineProperty(r, o, {
  enumerable: !0,
  get: n[o]
 });
 let i = e.r(347152);

 function a(e) {
  let t = [e.value],
   r = e.parent;
  for (; null !== r;) {
   let e = r.value;
   "string" == typeof e && t.push(e), r = r.parent
  }
  return JSON.stringify(t)
 }("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
  value: !0
 }), Object.assign(r.default, r), t.exports = r.default)
}, 223033, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "unresolvedThenable", {
  enumerable: !0,
  get: function() {
   return n
  }
 });
 let n = {
  then: () => {}
 };
 ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
  value: !0
 }), Object.assign(r.default, r), t.exports = r.default)
}, 675770, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "setAttributesFromProps", {
  enumerable: !0,
  get: function() {
   return a
  }
 });
 let n = {
   acceptCharset: "accept-charset",
   className: "class",
   htmlFor: "for",
   httpEquiv: "http-equiv",
   noModule: "noModule"
  },
  o = ["onLoad", "onReady", "dangerouslySetInnerHTML", "children", "onError", "strategy", "stylesheets"];

 function i(e) {
  return ["async", "defer", "noModule"].includes(e)
 }

 function a(e, t) {
  for (let [r, a] of Object.entries(t)) {
   if (!t.hasOwnProperty(r) || o.includes(r) || void 0 === a) continue;
   let s = n[r] || r.toLowerCase();
   "SCRIPT" === e.tagName && i(s) ? e[s] = !!a : e.setAttribute(s, String(a)), (!1 === a || "SCRIPT" === e.tagName && i(s) && (!a || "false" === a)) && (e.setAttribute(s, ""), e.removeAttribute(s))
  }
 }("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
  value: !0
 }), Object.assign(r.default, r), t.exports = r.default)
}, 212253, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  ACTION_SUFFIX: function() {
   return m
  },
  APP_DIR_ALIAS: function() {
   return H
  },
  CACHE_ONE_YEAR_SECONDS: function() {
   return C
  },
  DOT_NEXT_ALIAS: function() {
   return F
  },
  ESLINT_DEFAULT_DIRS: function() {
   return es
  },
  GSP_NO_RETURNED_VALUE: function() {
   return et
  },
  GSSP_COMPONENT_MEMBER_ERROR: function() {
   return eo
  },
  GSSP_NO_RETURNED_VALUE: function() {
   return er
  },
  HTML_CONTENT_TYPE_HEADER: function() {
   return a
  },
  INFINITE_CACHE: function() {
   return I
  },
  INSTRUMENTATION_HOOK_FILENAME: function() {
   return U
  },
  JSON_CONTENT_TYPE_HEADER: function() {
   return s
  },
  MATCHED_PATH_HEADER: function() {
   return c
  },
  MIDDLEWARE_FILENAME: function() {
   return M
  },
  MIDDLEWARE_LOCATION_REGEXP: function() {
   return D
  },
  NEXT_BODY_SUFFIX: function() {
   return y
  },
  NEXT_CACHE_IMPLICIT_TAG_ID: function() {
   return N
  },
  NEXT_CACHE_REVALIDATED_TAGS_HEADER: function() {
   return b
  },
  NEXT_CACHE_REVALIDATE_TAG_TOKEN_HEADER: function() {
   return v
  },
  NEXT_CACHE_ROOT_PARAM_TAG_ID: function() {
   return x
  },
  NEXT_CACHE_SOFT_TAG_MAX_LENGTH: function() {
   return w
  },
  NEXT_CACHE_TAGS_HEADER: function() {
   return A
  },
  NEXT_CACHE_TAG_MAX_ITEMS: function() {
   return P
  },
  NEXT_CACHE_TAG_MAX_LENGTH: function() {
   return S
  },
  NEXT_DATA_SUFFIX: function() {
   return g
  },
  NEXT_INTERCEPTION_MARKER_PREFIX: function() {
   return l
  },
  NEXT_META_SUFFIX: function() {
   return E
  },
  NEXT_NAV_DEPLOYMENT_ID_HEADER: function() {
   return O
  },
  NEXT_QUERY_PARAM_PREFIX: function() {
   return u
  },
  NEXT_RESUME_HEADER: function() {
   return T
  },
  NEXT_RESUME_STATE_LENGTH_HEADER: function() {
   return R
  },
  NON_STANDARD_NODE_ENV: function() {
   return ei
  },
  PAGES_DIR_ALIAS: function() {
   return k
  },
  PRERENDER_REVALIDATE_HEADER: function() {
   return d
  },
  PRERENDER_REVALIDATE_ONLY_GENERATED_HEADER: function() {
   return f
  },
  PROXY_FILENAME: function() {
   return L
  },
  PROXY_LOCATION_REGEXP: function() {
   return j
  },
  PUBLIC_DIR_MIDDLEWARE_CONFLICT: function() {
   return Q
  },
  ROOT_DIR_ALIAS: function() {
   return B
  },
  RSC_ACTION_CLIENT_WRAPPER_ALIAS: function() {
   return V
  },
  RSC_ACTION_ENCRYPTION_ALIAS: function() {
   return z
  },
  RSC_ACTION_PROXY_ALIAS: function() {
   return Y
  },
  RSC_ACTION_VALIDATE_ALIAS: function() {
   return q
  },
  RSC_CACHE_WRAPPER_ALIAS: function() {
   return K
  },
  RSC_DYNAMIC_IMPORT_WRAPPER_ALIAS: function() {
   return X
  },
  RSC_MOD_REF_PROXY_ALIAS: function() {
   return G
  },
  RSC_SEGMENTS_DIR_SUFFIX: function() {
   return p
  },
  RSC_SEGMENT_SUFFIX: function() {
   return _
  },
  RSC_SUFFIX: function() {
   return h
  },
  SERVER_PROPS_EXPORT_ERROR: function() {
   return ee
  },
  SERVER_PROPS_GET_INIT_PROPS_CONFLICT: function() {
   return $
  },
  SERVER_PROPS_SSG_CONFLICT: function() {
   return Z
  },
  SERVER_RUNTIME: function() {
   return eu
  },
  SSG_FALLBACK_EXPORT_ERROR: function() {
   return ea
  },
  SSG_GET_INITIAL_PROPS_CONFLICT: function() {
   return W
  },
  STATIC_STATUS_PAGE_GET_INITIAL_PROPS_ERROR: function() {
   return J
  },
  TEXT_PLAIN_CONTENT_TYPE_HEADER: function() {
   return i
  },
  UNSTABLE_REVALIDATE_RENAME_ERROR: function() {
   return en
  },
  WEBPACK_LAYERS: function() {
   return ed
  },
  WEBPACK_RESOURCE_QUERIES: function() {
   return ef
  },
  WEB_SOCKET_MAX_RECONNECTIONS: function() {
   return el
  }
 };
 for (var o in n) Object.defineProperty(r, o, {
  enumerable: !0,
  get: n[o]
 });
 let i = "text/plain",
  a = "text/html; charset=utf-8",
  s = "application/json; charset=utf-8",
  u = "nxtP",
  l = "nxtI",
  c = "x-matched-path",
  d = "x-prerender-revalidate",
  f = "x-prerender-revalidate-if-generated",
  p = ".segments",
  _ = ".segment.rsc",
  h = ".rsc",
  m = ".action",
  g = ".json",
  E = ".meta",
  y = ".body",
  O = "x-nextjs-deployment-id",
  A = "x-next-cache-tags",
  b = "x-next-revalidated-tags",
  v = "x-next-revalidate-tag-token",
  T = "next-resume",
  R = "x-next-resume-state-length",
  P = 128,
  S = 256,
  w = 1024,
  N = "_N_T_",
  x = "_N_RP_",
  C = 31536e3,
  I = 0xfffffffe,
  M = "middleware",
  D = `(?:src/)?${M}`,
  L = "proxy",
  j = `(?:src/)?${L}`,
  U = "instrumentation",
  k = "private-next-pages",
  F = "private-dot-next",
  B = "private-next-root-dir",
  H = "private-next-app-dir",
  G = "private-next-rsc-mod-ref-proxy",
  q = "private-next-rsc-action-validate",
  Y = "private-next-rsc-server-reference",
  K = "private-next-rsc-cache-wrapper",
  X = "private-next-rsc-track-dynamic-import",
  z = "private-next-rsc-action-encryption",
  V = "private-next-rsc-action-client-wrapper",
  Q = "You can not have a '_next' folder inside of your public folder. This conflicts with the internal '/_next' route. https://nextjs.org/docs/messages/public-next-folder-conflict",
  W = "You can not use getInitialProps with getStaticProps. To use SSG, please remove your getInitialProps",
  $ = "You can not use getInitialProps with getServerSideProps. Please remove getInitialProps.",
  Z = "You can not use getStaticProps or getStaticPaths with getServerSideProps. To use SSG, please remove getServerSideProps",
  J = "can not have getInitialProps/getServerSideProps, https://nextjs.org/docs/messages/404-get-initial-props",
  ee = "pages with `getServerSideProps` can not be exported. See more info here: https://nextjs.org/docs/messages/gssp-export",
  et = "Your `getStaticProps` function did not return an object. Did you forget to add a `return`?",
  er = "Your `getServerSideProps` function did not return an object. Did you forget to add a `return`?",
  en = "The `unstable_revalidate` property is available for general use.\nPlease use `revalidate` instead.",
  eo = "can not be attached to a page's component and must be exported from the page. See more info here: https://nextjs.org/docs/messages/gssp-component-member",
  ei = 'You are using a non-standard "NODE_ENV" value in your environment. This creates inconsistencies in the project and is strongly advised against. Read more: https://nextjs.org/docs/messages/non-standard-node-env',
  ea = "Pages with `fallback` enabled in `getStaticPaths` can not be exported. See more info here: https://nextjs.org/docs/messages/ssg-fallback-true-export",
  es = ["app", "pages", "components", "lib", "src"],
  eu = {
   edge: "edge",
   experimentalEdge: "experimental-edge",
   nodejs: "nodejs"
  },
  el = 12,
  ec = {
   shared: "shared",
   reactServerComponents: "rsc",
   serverSideRendering: "ssr",
   actionBrowser: "action-browser",
   apiNode: "api-node",
   apiEdge: "api-edge",
   middleware: "middleware",
   instrument: "instrument",
   edgeAsset: "edge-asset",
   appPagesBrowser: "app-pages-browser",
   pagesDirBrowser: "pages-dir-browser",
   pagesDirEdge: "pages-dir-edge",
   pagesDirNode: "pages-dir-node"
  },
  ed = {
   ...ec,
   GROUP: {
    builtinReact: [ec.reactServerComponents, ec.actionBrowser],
    serverOnly: [ec.reactServerComponents, ec.actionBrowser, ec.instrument, ec.middleware],
    neutralTarget: [ec.apiNode, ec.apiEdge],
    clientOnly: [ec.serverSideRendering, ec.appPagesBrowser],
    bundled: [ec.reactServerComponents, ec.actionBrowser, ec.serverSideRendering, ec.appPagesBrowser, ec.shared, ec.instrument, ec.middleware],
    appPages: [ec.reactServerComponents, ec.serverSideRendering, ec.appPagesBrowser, ec.actionBrowser]
   }
  },
  ef = {
   edgeSSREntry: "__next_edge_ssr_entry__",
   metadata: "__next_metadata__",
   metadataRoute: "__next_metadata_route__",
   metadataImageMeta: "__next_metadata_image_meta__"
  }
}, 133819, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  MetadataBoundary: function() {
   return s
  },
  OutletBoundary: function() {
   return l
  },
  RootLayoutBoundary: function() {
   return c
  },
  ViewportBoundary: function() {
   return u
  }
 };
 for (var o in n) Object.defineProperty(r, o, {
  enumerable: !0,
  get: n[o]
 });
 let i = e.r(838371),
  a = {
   [i.METADATA_BOUNDARY_NAME]: function({
    children: e
   }) {
    return e
   },
   [i.VIEWPORT_BOUNDARY_NAME]: function({
    children: e
   }) {
    return e
   },
   [i.OUTLET_BOUNDARY_NAME]: function({
    children: e
   }) {
    return e
   },
   [i.ROOT_LAYOUT_BOUNDARY_NAME]: function({
    children: e
   }) {
    return e
   }
  },
  s = a[i.METADATA_BOUNDARY_NAME.slice(0)],
  u = a[i.VIEWPORT_BOUNDARY_NAME.slice(0)],
  l = a[i.OUTLET_BOUNDARY_NAME.slice(0)],
  c = a[i.ROOT_LAYOUT_BOUNDARY_NAME.slice(0)]
}, 838371, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  METADATA_BOUNDARY_NAME: function() {
   return i
  },
  OUTLET_BOUNDARY_NAME: function() {
   return s
  },
  ROOT_LAYOUT_BOUNDARY_NAME: function() {
   return u
  },
  VIEWPORT_BOUNDARY_NAME: function() {
   return a
  }
 };
 for (var o in n) Object.defineProperty(r, o, {
  enumerable: !0,
  get: n[o]
 });
 let i = "__next_metadata_boundary__",
  a = "__next_viewport_boundary__",
  s = "__next_outlet_boundary__",
  u = "__next_root_layout_boundary__"
}, 684127, (e, t, r) => {
 "use strict";
 let n;
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var o = {
  getAssetToken: function() {
   return u
  },
  getAssetTokenQuery: function() {
   return l
  },
  getDeploymentId: function() {
   return a
  },
  getDeploymentIdQuery: function() {
   return s
  }
 };
 for (var i in o) Object.defineProperty(r, i, {
  enumerable: !0,
  get: o[i]
 });

 function a() {
  return n
 }

 function s(e = !1) {
  let t = n;
  return t ? `${e?"&":"?"}dpl=${t}` : ""
 }

 function u() {
  return !1
 }

 function l(e = !1) {
  return ""
 }
 "u" > typeof window ? (n = document.documentElement.dataset.dplId, document.documentElement.removeAttribute("data-dpl-id")) : n = void 0
}, 531631, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "HeadManagerContext", {
  enumerable: !0,
  get: function() {
   return n
  }
 });
 let n = (e.r(692454)._(e.r(146524))).default.createContext({})
}, 301752, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "InvariantError", {
  enumerable: !0,
  get: function() {
   return n
  }
 });
 class n extends Error {
  constructor(e, t) {
   super(`Invariant: ${e.endsWith(".")?e:e+"."} This is a bug in Next.js.`, t), this.name = "InvariantError"
  }
 }
}, 445910, (e, t, r) => {
 "use strict";

 function n() {
  let e, t, r = new Promise((r, n) => {
   e = r, t = n
  });
  return {
   resolve: e,
   reject: t,
   promise: r
  }
 }
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "createPromiseWithResolvers", {
  enumerable: !0,
  get: function() {
   return n
  }
 })
}, 546020, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "addPathPrefix", {
  enumerable: !0,
  get: function() {
   return o
  }
 });
 let n = e.r(85474);

 function o(e, t) {
  if (!e.startsWith("/") || !t) return e;
  let {
   pathname: r,
   query: o,
   hash: i
  } = (0, n.parsePath)(e);
  return `${t}${r}${o}${i}`
 }
}, 85474, (e, t, r) => {
 "use strict";

 function n(e) {
  let t = e.indexOf("#"),
   r = e.indexOf("?"),
   n = r > -1 && (t < 0 || r < t);
  return n || t > -1 ? {
   pathname: e.substring(0, n ? r : t),
   query: n ? e.substring(r, t > -1 ? t : void 0) : "",
   hash: t > -1 ? e.slice(t) : ""
  } : {
   pathname: e,
   query: "",
   hash: ""
  }
 }
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "parsePath", {
  enumerable: !0,
  get: function() {
   return n
  }
 })
}, 950843, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "pathHasPrefix", {
  enumerable: !0,
  get: function() {
   return o
  }
 });
 let n = e.r(85474);

 function o(e, t) {
  if ("string" != typeof e) return !1;
  let {
   pathname: r
  } = (0, n.parsePath)(e);
  return r === t || r.startsWith(t + "/")
 }
}, 678715, (e, t, r) => {
 "use strict";

 function n(e) {
  return 47 === e.charCodeAt(e.length - 1) && e.length > 1 ? e.slice(0, -1) : e
 }
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "removeTrailingSlash", {
  enumerable: !0,
  get: function() {
   return n
  }
 })
}, 356305, e => {
 "use strict";
 var t = e.i(143364),
  r = e.i(723237);
 class n extends Error {
  constructor(e = []) {
   super();
   let t = e.find(e => e.name)?.name ?? "";
   this.name = `AggregateError(${t}...)`, this.message = `AggregateError with ${e.length} errors`, this.stack = e.find(e => e.stack)?.stack ?? this.stack, this.errors = e
  }
 }
 let o = async (e, r, o) => {
  let i = r.map((e, t) => ({
    index: t,
    item: e
   })),
   a = async e => {
    let t = [];
    for (;;) {
     let r = i.pop();
     if (!r) return e(t);
     let [n, a] = await s(o)(r.item);
     t.push({
      error: n,
      result: a,
      index: r.index
     })
    }
   }, u = (0, t.B)(1, e).map(() => new Promise(a)), l = await Promise.all(u), [c, d] = (0, t.z)((0, t.f)(l.flat(), e => e.index), e => !!e.error);
  if (c.length > 0) throw new n(c.map(e => e.error));
  return d.map(e => e.result)
 }, i = async (e, r) => {
  let n = e?.times ?? 3,
   o = e?.delay,
   i = e?.backoff ?? null;
  for (let e of (0, t.j)(1, n)) {
   let [t, u] = await s(r)(e => {
    throw {
     _exited: e
    }
   });
   if (!t) return u;
   if (t._exited) throw t._exited;
   if (e === n) throw t;
   o && await a(o), i && await a(i(e))
  }
 }, a = e => new Promise(t => setTimeout(t, e)), s = e => (...t) => {
  try {
   let n = e(...t);
   if ((0, r.p)(n)) return n.then(e => [void 0, e]).catch(e => [e, void 0]);
   return [void 0, n]
  } catch (e) {
   return [e, void 0]
  }
 };
 e.s(["p", 0, o, "E", 0, i, "s", 0, a])
}, 92937, e => {
 "use strict";
 let t, r;
 var n = e.i(356305),
  o = e.i(527992),
  i = e.i(899824),
  a = e.i(408491);
 let s = "otter-onetrust-loader",
  u = ["/welcome"],
  l = (0, a.$)("onetrust"),
  c = !1,
  d = !1,
  f = null;

 function p(e) {
  (0, i.C)({
   onetrust_consent_categories: e.map(e => e.trim().toUpperCase()).filter(Boolean).sort().join(",")
  })
 }

 function _(e) {
  e ? t || (t = document.createElement("style"), document.head.appendChild(t), t.textContent = "#onetrust-consent-sdk { display: none !important; }") : (t?.remove(), t = void 0)
 }

 function h(e) {
  return u.some(t => e.startsWith(t) && (e.length === t.length || "/" === e[t.length]))
 }
 async function m() {
  "u" < typeof navigation || (_(h(window.location.pathname)), navigation.addEventListener("navigate", e => {
   _(h(new URL(e.destination.url).pathname))
  }))
 }
 async function g() {
  try {
   if (await r?.promise, !window.OneTrust) throw Error("onetrust not initialized");
   let e = window.OnetrustActiveGroups;
   (e?.length ?? 0) > 2 && p(e?.split(",") ?? []), window.OneTrust.OnConsentChanged(e => {
    e.detail && Array.isArray(e.detail) && p(e.detail)
   })
  } catch (e) {
   l.error({
    eventName: "OnetrustConsentWatchError",
    error: e
   })
  }
 }
 async function E() {
  try {
   if (f) return f;
   if (await r?.promise, !window.OneTrust.getGeolocationData) throw Error("onetrust geolocation not initialized");
   let e = window.OneTrust.getGeolocationData();
   if ("object" != typeof e) throw Error("invalid onetrust geolocation");
   return f = e
  } catch (e) {
   return l.error({
    eventName: "OnetrustGeolocationError",
    error: e
   }), null
  }
 }

 function y(e) {
  try {
   if (!o.$ || !o.$.oneTrust?.enabled || !e?.forceReinit && c || (c = !0, d)) return;
   if (! function() {
     if (!o.$?.oneTrust) throw Error("missing onetrust configs");
     if (d) return;
     let e = document.getElementById(s);
     e?.remove();
     let t = document.createElement("script");
     t.type = "text/javascript", t.setAttribute("data-domain-script", o.$.oneTrust.scriptId), t.src = "https://cdn.cookielaw.org/scripttemplates/otSDKStub.js", t.id = s;
     let r = document.getElementsByTagName("script")[0];
     document.head.insertBefore(t, r ?? null), t.addEventListener("load", () => {
      d = !0
     })
    }(), !r) {
    let e, t;
    r = Promise?.withResolvers ? Promise.withResolvers() : {
     promise: new Promise((r, n) => {
      e = r, t = n
     }),
     resolve: e,
     reject: t
    }, window.OptanonWrapper = () => {
     r?.resolve(!0)
    }, m(), g()
   }
  } catch (e) {
   l.error({
    eventName: "OnetrustInitError",
    error: e
   })
  }
 }
 async function O() {
  try {
   if (y({
     forceReinit: !0
    }), await Promise.race([r?.promise, (0, n.s)(1e4).then(() => Error("timeout"))]) instanceof Error) throw Error("onetrust init timeout");
   if ("function" != typeof Optanon?.ToggleInfoDisplay) throw Error("optanon not available");
   return Optanon.ToggleInfoDisplay(), !0
  } catch (e) {
   return l.error({
    eventName: "OnetrustOptanonError",
    error: e
   }), !1
  }
 }
 e.s(["O", 0, E, "R", 0, y, "q", 0, O], 92937)
}, 268497, e => {
 "use strict";
 e.s(["f", 0, {
  BYTES: "By",
  MILLISECONDS: "ms",
  SECONDS: "s",
  BYTES_PER_SECOND: "By/s",
  PERCENTAGE: "%"
 }])
}, 402596, e => {
 "use strict";
 let t;
 e.s(["S", () => c, "j", () => l], 402596);
 let r = /^:.*/,
  n = ":unknown",
  o = ["/", "/accept-terms", "/cxlogin", "/email-verify", "/forgot-password", "/invite/:token", "/password", "/referrals/:token", "/reset", "/setup-profile", "/signin", "/signin/:token", "/signin-desktop", "/signup", "/signup/:token", "/confirm/:token", "/saml/:workspace", "/sso-login", "/two-factor", "/two-factor-setup", "/unsubscribe", "/home", "/all-notes", "/deleted-notes", "/direct-messages", "/explore", "/folder", "/folder/:id", "/group", "/group/:id", "/mt/:otid", "/my-notes", "/otter-chat", "/shared-notes", "/suggested-channels", "/recording", "/newrecording", "/view/:property", "/view/:property/:value", "/bulk-export-download/:token", "/callback", "/coach-popout-cards", "/coach-popout-cards-nextjs", "/desktop-download", "/desktop-new-tab", "/inviting", "/join/:otid", "/join-team-warning", "/oauth-callback", "/oauth2/authorize", "/oauth2/authorize/success", "/oauth2/authorize/canceled", "/site-down", "/update_pm", "/verify/change_email", "/api/health-check", "/api/otel-token", "/.well-known/oauth-authorization-server", "/setting", "/setting/connected_apps", "/setting/notifications", "/setting/security", "/setting/share-notes", "/setting/plan", "/setting/plans", "/setting/personal-templates", "/setting/personal-templates/personal-template-builder", "/setting/developer", "/manage-vocabulary", "/manage-vocabulary/basic", "/manage-vocabulary/team/names", "/manage-vocabulary/team/other", "/manage-vocabulary/personal/names", "/manage-vocabulary/personal/other", "/zoom-connection-settings", "/zoom-connection-settings/cloud-sync", "/zoom-connection-settings/live-notes", "/zoom-connection-settings/live-notes/webinar", "/manage-team", "/manage-team/templates", "/manage-team/team-profile", "/manage-team/templates/workspace-template-builder", "/welcome", "/welcome/verify_email", "/welcome/otter_assistant_questionnaire", "/welcome/otter_assistant_fallback", "/welcome/otter_assistant_questionnaire_retry", "/welcome/otter_assistant_fallback_retry", "/welcome/join_workspace", "/welcome/invite_suggested_teammate", "/welcome/connect_zoom", "/welcome/workspace_discoverability", "/welcome/invite_teammate", "/welcome/basic_workspace_info", "/welcome/basic_workspace_invite_teammates", "/welcome/workspace_reverse_trial_info", "/welcome/credit_card_purchase", "/welcome/credit_card_trial_info", "/welcome/credit_card_trial_plan_selection", "/welcome/credit_card_trial_payment", "/welcome/credit_card_trial_merged_billing_payment", "/welcome/department_and_role_selector", "/welcome/contact_sales", "/welcome/basic_workspace_referral", "/welcome/annual_plan_switch", "/welcome/promote_apps", "/welcome/post_purchase_workspace_info", "/welcome/post_purchase_invite_teammate", "/purchase", "/purchase/team", "/purchase/pro", "/u/:id", "/s/:id"];
 var i = e.i(143364);
 class a {
  next = {};
  dynamicNext = null;
  terminalValue = null
 }
 class s {
  dynamicPattern;
  root = new a;
  constructor(e) {
   this.dynamicPattern = e
  }
  add(e, t) {
   let r = (0, i.G)(e.split("/")),
    n = this.root;
   for (let e of r) this.dynamicPattern.test(e) ? (n.dynamicNext ??= new a, n = n.dynamicNext) : (n.next[e] ??= new a, n = n.next[e]);
   n.terminalValue = {
    value: t,
    depth: r.length
   }
  }
  bestMatch(e) {
   let t = (0, i.G)(e.split("/")),
    r = this.bestMatchFromNode(t, this.root);
   return null == r ? null : {
    isFullMatch: t.length === r.depth,
    value: r.value
   }
  }
  bestMatchFromNode(e, t) {
   if (0 === e.length) return t.terminalValue;
   let r = t.next[e[0]],
    n = e.slice(1),
    o = r ? this.bestMatchFromNode(n, r) : null;
   return null != o ? o : (t.dynamicNext ? this.bestMatchFromNode(n, t.dynamicNext) : null) ?? t.terminalValue
  }
 }
 let u = function() {
  let e = new s(r);
  for (let t of o) {
   let r = l(t);
   r && e.add(r, t)
  }
  return {
   trie: e
  }
 }();

 function l(e, t = "https://otter.ai") {
  try {
   let r = new URL(e, t).pathname.replace(/\/+/g, "/");
   if (r.length > 1 && r.endsWith("/")) return r.slice(0, -1);
   return r
  } catch {
   return
  }
 }

 function c() {
  let e = globalThis.location?.pathname;
  if (!e) return;
  if (t?.input === e) return t.output;
  let r = function(e) {
   try {
    let t = l(e);
    if (!t) return `/${n}`;
    let r = u.trie.bestMatch(t);
    if (!r) return `/${n}`;
    if (r.isFullMatch) return r.value;
    let o = r.value.endsWith("/") ? "" : "/";
    return `${r.value}${o}${n}`
   } catch {
    return `/${n}`
   }
  }(e);
  return t = {
   input: e,
   output: r
  }, r
 }
}, 326730, e => {
 "use strict";
 let t, r, n, o, i;
 var a = e.i(547607);
 let s = {
   capture: !0
  },
  u = ["pageshow", "focus", "blur", "visibilitychange", "resume"],
  l = p(),
  c = Date.now(),
  d = 0,
  f = {};

 function p() {
  try {
   if ("hidden" === window.document.visibilityState) return "hidden";
   if (window.document.hasFocus()) return "active";
   return "passive"
  } catch (e) {
   return console.error(e), ""
  }
 }

 function _(e) {
  for (let t of Object.values(f)) t(e)
 }

 function h(e) {
  try {
   if (l === e) return;
   _({
    pageEvent: "PAGE_STATE_CHANGE",
    prevPageState: l,
    nextPageState: e,
    prevPageStateTimestamp: c
   }), l = e, c = Date.now()
  } catch (e) {
   console.error(e)
  }
 }

 function m() {
  if (r && clearInterval(r), n && window.removeEventListener("freeze", n, s), i && window.removeEventListener("pagehide", i, s), o)
   for (let e of u) window.removeEventListener(e, o, s)
 }
 e.s(["Q", 0, function(e) {
  try {
   let a = crypto.randomUUID();
   return 0 === Object.entries(f).length && function() {
    for (let e of (m(), o = () => {
      h(p())
     }, n = () => {
      h("frozen")
     }, i = e => {
      h(e.persisted ? "frozen" : "terminated")
     }, u)) window.addEventListener(e, o, s);
    window.addEventListener("freeze", n, s), window.addEventListener("pagehide", i, s), d = Date.now(), r = setInterval(() => {
     let e = Date.now();
     e > d + 3e4 && _({
      pageEvent: "PAGE_TIMER_UNFREEZE",
      inferredOSSleepTimeMS: e - (t = d),
      lastOSSleepTimestamp: t
     }), d = e
    }, 2e3)
   }(), f[a] = e, a
  } catch (e) {
   (0, a.N)("PAGE_LIFECYCLE_ERROR", {
    ErrorType: "LifeCycleAddListenerError",
    ErrorMessage: JSON.stringify(e)
   })
  }
  return ""
 }, "t", 0, function() {
  return {
   pageState: l,
   pageStateLastUpdated: c,
   ...t && {
    lastOSSleepTimestamp: t
   }
  }
 }, "a", 0, function(e) {
  try {
   if (!f[e]) return;
   delete f[e], 0 === Object.entries(f).length && m()
  } catch (e) {
   (0, a.N)("PAGE_LIFECYCLE_ERROR", {
    ErrorType: "LifeCycleRemoveListenerError",
    ErrorMessage: JSON.stringify(e)
   })
  }
 }])
}, 536142, e => {
 "use strict";
 var t = e.i(965296);
 let r = "otter-web",
  n = 2 * t.d;
 e.s(["Y", 0, r, "L", 0, {
  DEVICE_UUID_COOKIE_NAME: "b3R0ZXJfd2ViX2RldmljZV91dWlk",
  SIGNIN_EMAIL_COOKIE_NAME: "signin_email",
  IS_CREATE_ACCOUNT_COOKIE_NAME: "is_create_account"
 }, "A", 0, "https://otter.ai/integrations/desktop", "_", 0, n, "G", 0, 500, "Z", 0, "/desktop-download", "c", 0, "1.3.0", "a", 0, {
  UPDATE_PROFILE_EMAIL: "update_profile_email",
  INVITE_WORKSPACE_TEAMMATE: "invite_workspace_teammate",
  IMPORT_FILES: "import_files",
  SHARE_RECENT_CONVERSATION: "share_recent_coversation",
  TOOLTIP_CALENDAR_CONNECT: "CalendarConnect",
  TOOLTIP_OA_AUTO_SHARE: "OAAutoShare",
  CRM_TUTORIAL: "CRMConnect",
  GOOGLE_CALENDAR_CONNECT: "google_calendar_connect",
  MICROSOFT_CALENDAR_CONNECT: "microsoft_calendar_connect"
 }, "b", 0, /^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, "V", 0, "folder", "k", 0, "/forward", "H", 0, "group", "q", 0, "https://help.otter.ai/hc/en-us/articles/14149727495831-Troubleshooting-OtterPilot", "v", 0, 2, "T", 0, {
  OTTER_ANDROID_APP: "otter-android",
  OTTER_WEB_APP: r,
  OTTER_ZOOM_APP: "otter-zoom",
  OTTER_ZOOM_LIVE_APP: "otter-zoom-live",
  OTTER_ZOOM_WEBINAR_APP: "otter-zoom-webinar",
  OTTER_LIVE_STREAMING_APP: "otter-live",
  OTTER_APP_PREFIX: "otter",
  OTTER_DASHBOARD: "otter-dashboard",
  OTTER_VA: "otter-va"
 }, "M", 0, 16e3, "S", 0, 768, "r", 0, {
  MAC_OS: "macOS",
  WINDOWS: "Windows",
  LINUX: "Linux",
  UNKNOWN: "Unknown"
 }, "h", 0, "Zapier API Key"])
}, 965296, e => {
 "use strict";
 let t = 864e5;
 e.s(["A", 0, t, "R", 0, 86400, "N", 0, 14400, "H", 0, 36e5, "Y", 0, 3600, "I", 0, 6e4, "o", 0, 60, "_", 0, 12, "M", 0, 14, "d", 0, 1e3, "X", 0, 30, "L", 0, 7 * t])
}, 184587, e => {
 "use strict";
 var t = e.i(832531),
  r = e.i(650227);

 function n(e = {}) {
  return {
   staleTime: 1 / 0,
   ...e,
   queryKey: ["client-env"],
   queryFn: async () => {
    let e = await fetch("/api/env");
    if (!e.ok) throw Error("Failed to fetch client env");
    return e.json()
   }
  }
 }
 e.s(["ClientEnvInitializer", 0, function() {
  return (0, t.f)(n()), null
 }, "getClientEnv", 0, function() {
  return (0, r.f)().ensureQueryData(n())
 }])
}, 773528, e => {
 "use strict";
 var t = e.i(215435),
  r = e.i(894930);
 e.s(["U", 0, function(e) {
  return {
   app: {
    id: "otter-next"
   },
   amplitude: {
    enabled: (0, r.h)(e.AMPLITUDE_ENABLED),
    key: e.AMPLITUDE_KEY
   },
   rudderStack: {
    enabled: !0,
    key: e.RUDDERSTACK_KEY,
    desktopKey: e.RUDDERSTACK_DESKTOP_KEY,
    configUrl: e.RUDDERSTACK_CONFIG_URL,
    internalDataPlanUrl: e.RUDDERSTACK_DATA_PLAN_URL,
    pluginsSDKBaseURL: e.RUDDERSTACK_PLUGINS_SDK_BASE_URL,
    destSDKBaseURL: e.RUDDERSTACK_DEST_SDK_BASE_URL
   },
   statSig: {
    enabled: !0,
    key: e.STATSIG_KEY,
    proxy: e.STATSIG_PROXY,
    environmentTier: e.STATSIG_ENV_TIER
   },
   braze: {
    enabled: (0, r.h)(e.BRAZE_ENABLED),
    apiKey: e.BRAZE_API_KEY,
    sdkEndpoint: e.BRAZE_SDK_ENDPOINT,
    pushNotificationDomain: e.BRAZE_PUSH_NOTIFICATION_DOMAIN
   },
   googleAnalytics: {
    enabled: (0, r.h)(e.GOOGLE_ANALYTICS_ENABLED),
    key: e.GOOGLE_ANALYTICS_KEY
   },
   googleTagManager: {
    enabled: (0, r.h)(e.GOOGLE_TAG_MANAGER_ENABLED),
    key: e.GOOGLE_TAG_MANAGER_KEY
   },
   sprig: {
    enabled: (0, r.h)(e.SPRIG_ENABLED)
   },
   tatari: {
    enabled: (0, r.h)(e.TATARI_ENABLED),
    url: e.TATARI_URL,
    key: e.TATARI_KEY
   },
   oneTrust: {
    enabled: (0, r.h)(e.ONETRUST_ENABLED) && !0,
    scriptId: e.ONETRUST_SCRIPT_ID
   },
   openTelemetry: {
    enabled: (0, r.h)(e.OPENTELEMETRY_ENABLED),
    serverName: e.SERVER_NAME,
    token: {
     endpoint: e.OPENTELEMETRY_TOKEN_ENDPOINT
    },
    environmentTier: e.OPENTELEMETRY_ENV_TIER,
    collectorEndpoint: e.OPENTELEMETRY_COLLECTOR_ENDPOINT,
    options: {
     customInstrumentations: {
      "server/instrumentation-http": (0, r.h)(e.OPENTELEMETRY_SERVER_HTTP_ENABLED)
     }
    }
   },
   fingerprint: {
    enabled: (0, r.h)(e.FINGERPRINT_ENABLED)
   },
   production: !0,
   version: {
    number: e.APP_VERSION,
    commitHead: e.COMMIT_HEAD
   }
  }
 }, "p", 0, function(e) {
  if (!e) return null;
  switch (e) {
   case "work":
    return t.ZV.work;
   case "personal":
    return t.ZV.personal;
   case "edu":
    return t.ZV.edu;
   default:
    return t.ZV.unknown
  }
 }, "F", 0, function(e) {
  if (!e) return null;
  switch (e) {
   case "google":
    return t.Fe.Google;
   case "microsoft":
    return t.Fe.Microsoft;
   default:
    return t.Fe.Other
  }
 }])
}, 650227, e => {
 "use strict";
 let t;
 var r = e.i(994891),
  n = e.i(827169);

 function o() {
  return new n.f({
   defaultOptions: {
    queries: {
     staleTime: 6e4,
     retry: !1,
     retryOnMount: !1
    }
   }
  })
 }
 e.s(["f", 0, function() {
  return r.l ? o() : (t || (t = o()), t)
 }])
}, 894930, e => {
 "use strict";
 var t = e.i(536142);
 let r = {
  userid: ""
 };
 e.s(["X", 0, (e, t = !1) => t || !r.userid ? e : `${r.userid}-${e}`, "k", 0, function(e) {
  return e.includes("Firefox") ? "Mozilla Firefox" : e.includes("SamsungBrowser") ? "Samsung Internet" : e.includes("Opera") || e.includes("OPR") ? "Opera" : e.includes("Edge") ? "Microsoft Edge (Legacy)" : e.includes("Edg") ? "Microsoft Edge (Chromium)" : e.includes("Chrome") ? "Google Chrome or Chromium" : e.includes("Safari") ? "Apple Safari" : "unknown"
 }, "N", 0, function() {
  if (!navigator.platform) return t.r.UNKNOWN;
  let e = navigator.platform;
  return -1 !== e.indexOf("Mac") ? t.r.MAC_OS : -1 !== e.indexOf("Win") ? t.r.WINDOWS : -1 !== e.indexOf("Linux") ? t.r.LINUX : t.r.UNKNOWN
 }, "Q", 0, function() {
  try {
   let e, t;
   for (let r of navigator.languages) {
    let n = new Intl.Locale(r);
    if (e || (e = n.language), t || (t = n.region), e && t) break
   }
   return {
    languageCode: e,
    regionCode: t
   }
  } catch {
   return {}
  }
 }, "h", 0, function(e) {
  return "true" === e
 }, "I", 0, (e, t = 20) => e.length > t ? `${e.substring(0,t)}...` : e, "x", 0, r])
}]);

//# sourceMappingURL=2fyc4alma83-g.js.map