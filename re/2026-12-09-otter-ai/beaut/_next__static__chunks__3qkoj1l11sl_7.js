(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 596831, 543926, e => {
 "use strict";
 var t = e.i(146524),
  a = e.i(589202),
  s = e.i(994891);

 function i(e) {
  return e
 }

 function r(e) {
  return e.state.isPaused
 }

 function n(e) {
  return "success" === e.state.status
 }

 function l(e) {
  return !0
 }

 function d(e, t, r) {
  if ("object" != typeof t || null === t) return;
  let n = e.getMutationCache(),
   l = e.getQueryCache(),
   d = r?.defaultOptions?.deserializeData ?? e.getDefaultOptions().hydrate?.deserializeData ?? i,
   o = t.mutations || [],
   c = t.queries || [];
  o.forEach(({
   state: t,
   ...a
  }) => {
   n.build(e, {
    ...e.getDefaultOptions().hydrate?.mutations,
    ...r?.defaultOptions?.mutations,
    ...a
   }, t)
  }), c.forEach(({
   queryKey: t,
   state: i,
   queryHash: n,
   meta: o,
   promise: c,
   dehydratedAt: u
  }) => {
   let f = c ? (0, a.z)(c) : void 0,
    h = void 0 === i.data ? f?.data : i.data,
    m = void 0 === h ? h : d(h),
    p = l.get(n),
    x = p?.state.status === "pending",
    y = p?.state.fetchStatus === "fetching";
   if (p) {
    let e = f && void 0 !== u && u > p.state.dataUpdatedAt;
    if (i.dataUpdatedAt > p.state.dataUpdatedAt || e) {
     let {
      fetchStatus: e,
      ...t
     } = i;
     p.setState({
      ...t,
      data: m
     })
    }
   } else p = l.build(e, {
    ...e.getDefaultOptions().hydrate?.queries,
    ...r?.defaultOptions?.queries,
    queryKey: t,
    queryHash: n,
    meta: o
   }, {
    ...i,
    data: m,
    fetchStatus: "idle",
    status: void 0 !== m ? "success" : i.status
   });
   c && !x && !y && (void 0 === u || u > p.state.dataUpdatedAt) && p.fetch(void 0, {
    initialPromise: Promise.resolve(c).then(d)
   }).catch(s.z)
  })
 }
 e.s(["k", 0, function(e, t = {}) {
  let a = t.shouldDehydrateMutation ?? e.getDefaultOptions().dehydrate?.shouldDehydrateMutation ?? r,
   d = e.getMutationCache().getAll().flatMap(e => a(e) ? [{
    mutationKey: e.options.mutationKey,
    state: e.state,
    ...e.options.scope && {
     scope: e.options.scope
    },
    ...e.meta && {
     meta: e.meta
    }
   }] : []),
   o = t.shouldDehydrateQuery ?? e.getDefaultOptions().dehydrate?.shouldDehydrateQuery ?? n,
   c = t.shouldRedactErrors ?? e.getDefaultOptions().dehydrate?.shouldRedactErrors ?? l,
   u = t.serializeData ?? e.getDefaultOptions().dehydrate?.serializeData ?? i;
  return {
   mutations: d,
   queries: e.getQueryCache().getAll().flatMap(e => {
    let t;
    return o(e) ? [{
     dehydratedAt: Date.now(),
     state: {
      ...e.state,
      ...void 0 !== e.state.data && {
       data: u(e.state.data)
      }
     },
     queryKey: e.queryKey,
     queryHash: e.queryHash,
     ..."pending" === e.state.status && {
      promise: (t = e.promise?.then(u).catch(e => c(e) ? Promise.reject(Error("redacted")) : Promise.reject(e)), t?.catch(s.z), t)
     },
     ...e.meta && {
      meta: e.meta
     }
    }] : []
   })
  }
 }, "a", 0, d], 543926);
 var o = e.i(376217);
 e.s(["HydrationBoundary", 0, ({
  children: e,
  options: a = {},
  state: s,
  queryClient: i
 }) => {
  let r = (0, o.d)(i),
   n = t.useRef(a);
  t.useEffect(() => {
   n.current = a
  });
  let l = t.useMemo(() => {
   if (s) {
    if ("object" != typeof s) return;
    let e = r.getQueryCache(),
     t = s.queries || [],
     a = [],
     i = [];
    for (let s of t) {
     let t = e.get(s.queryHash);
     t ? (s.state.dataUpdatedAt > t.state.dataUpdatedAt || s.promise && "pending" !== t.state.status && "fetching" !== t.state.fetchStatus && void 0 !== s.dehydratedAt && s.dehydratedAt > t.state.dataUpdatedAt) && i.push(s) : a.push(s)
    }
    if (a.length > 0 && d(r, {
      queries: a
     }, n.current), i.length > 0) return i
   }
  }, [r, s]);
  return t.useEffect(() => {
   l && d(r, {
    queries: l
   }, n.current)
  }, [r, l]), e
 }], 596831)
}, 963739, e => {
 e.v(t => Promise.all(["static/chunks/1kkolnu2iq-wt.js"].map(t => e.l(t))).then(() => t(34152)))
}, 122298, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(316057),
  s = e.i(491969),
  i = e.i(437086),
  r = e.i(743449),
  n = e.i(146524),
  l = e.i(941796),
  d = e.i(304123);
 e.s(["f", 0, function(e) {
  let o = (0, i.useRouter)(),
   c = (0, r.r)("desktop.tabs"),
   u = (0, d.I)(e);
  return (0, n.useEffect)(() => {
   if (!u) return;
   let e = (0, l.X)("onEvent", e => {
    "navigateRequested" === e.type ? o.replace(e.url) : "tabLimitReached" === e.type && (0, a.a)((0, t.jsx)(s.r, {
     description: c("tab_limit_reached"),
     toastVariant: "info",
     showCloseIcon: !0
    }))
   });
   return "function" == typeof e ? e : void 0
  }, [u, o, c]), u
 }])
}, 882258, e => {
 e.v(e => Promise.resolve().then(() => e(975181)))
}, 743891, e => {
 e.v(e => Promise.resolve().then(() => e(303006)))
}, 397824, e => {
 e.v(t => Promise.all(["static/chunks/2fs8_letg663-.js", "static/chunks/25jo0szljnv39.js", "static/chunks/0xyznobxxtq95.js", "static/chunks/44s8edxm7pyvq.js"].map(t => e.l(t))).then(() => t(10611)))
}, 526876, e => {
 e.v(t => Promise.all(["static/chunks/25jo0szljnv39.js", "static/chunks/2m_8lvzmvfywi.js"].map(t => e.l(t))).then(() => t(429183)))
}, 512255, e => {
 e.v(e => Promise.resolve().then(() => e(770933)))
}, 821370, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(341331),
  s = e.i(453484),
  i = e.i(475999),
  r = e.i(743443),
  n = e.i(674609),
  l = e.i(45994),
  d = e.i(962482),
  o = e.i(731214),
  c = e.i(348629),
  u = e.i(832531),
  f = e.i(146524),
  h = e.i(124447),
  m = e.i(565729),
  p = e.i(609311);
 e.i(231143);
 var x = e.i(820094),
  y = e.i(711286),
  v = e.i(907811),
  j = e.i(144499),
  g = e.i(592116),
  b = e.i(723237);
 let k = 90 + 180 * (1 - .85),
  N = {
   cx: 100,
   cy: 100,
   r: 85,
   strokeWidth: 15
  };

 function E(e) {
  let {
   remainingPercentage: a,
   remainingMinutes: s
  } = e, i = (0, g.r)("subscription/notifications.usage_overlay"), r = function(e) {
   if ((0, b.H)(e)) {
    if (e <= .25) return "#FE565B";
    if (e <= .5) return "#FFA00B";
    if (e <= .75) return "#FEE36F";
    if (e > .75) return "#19C185"
   }
   return "#F0EFEF"
  }(a), n = .85 * a;
  return (0, t.jsxs)("div", {
   className: "relative flex items-center justify-center size-[140px]",
   style: {
    color: r
   },
   children: [(0, t.jsxs)(j.f.svg, {
    width: "200",
    height: "200",
    viewBox: "0 0 200 200",
    initial: "hidden",
    animate: "visible",
    style: {
     rotate: k
    },
    children: [(0, t.jsx)("title", {
     children: i("alt_title")
    }), (0, t.jsx)(j.f.circle, {
     ...N,
     stroke: "#F0EFEF",
     className: "dark:stroke-[var(--palette-gray-400)]",
     opacity: 1,
     strokeLinecap: "round",
     fillOpacity: 0,
     animate: {
      pathLength: .85
     }
    }), (0, t.jsx)(j.f.circle, {
     ...N,
     stroke: r,
     initial: {
      pathLength: 0
     },
     animate: {
      pathLength: n
     },
     strokeLinecap: "round",
     fillOpacity: 0,
     transition: {
      ease: "easeInOut",
      duration: .8
     }
    })]
   }), (0, t.jsxs)("div", {
    className: "absolute top-0 left-0 flex flex-col w-full h-full items-center justify-center",
    children: [(0, t.jsx)("span", {
     className: "text-[32px] leading-[39px] font-semibold text-[#05294b] dark:text-default",
     children: s
    }), (0, t.jsx)("span", {
     className: "text-md leading-[18px] text-[#05294b] dark:text-default",
     children: i("min_left_label", {
      minutesLeft: s
     })
    })]
   })]
  })
 }

 function O(e) {
  let {
   children: a,
   onClose: s
  } = e;
  return (0, t.jsxs)("div", {
   className: "flex flex-row px-6 pb-4 border-b border-[#dddfe2] dark:border-default items-center justify-between",
   children: [(0, t.jsx)("span", {
    className: "text-2xl font-semibold text-[#05294b] dark:text-default",
    children: a
   }), (0, t.jsx)(l.f, {
    "data-testid": "plan-limit-overlay-close",
    variant: "ghost",
    onClick: s,
    children: (0, t.jsx)(c.f, {})
   })]
  })
 }

 function A(e) {
  let {
   onClose: a
  } = e;
  return (0, t.jsx)(d.z, {
   children: (0, t.jsx)(r.f, {
    dimNativeTabs: !0,
    className: "z-[1000]",
    onClick: a,
    children: (0, t.jsx)("div", {
     className: "absolute w-0 h-0 left-[50%] top-[50%] flex items-center justify-center",
     children: (0, t.jsx)(o.f, {
      "data-testid": "usage-refresh-loader"
     })
    })
   })
  })
 }
 let P = (0, f.memo)(function() {
  let {
   isActive: e,
   hideModal: r,
   modalData: l
  } = (0, y.i)(x.f.SUBSCRIPTION_USAGE_OVERLAY), {
   header: d,
   message: o,
   messageNode: c,
   actionText: h,
   shouldRefreshUsage: p = !1,
   disableRefreshLoadingSpinner: j = !1,
   actionCallback: g,
   overrideRemainingMinutes: b
  } = l ?? {}, {
   data: k,
   refetch: N
  } = (0, u.f)((0, m.f)()), [P, q] = (0, f.useState)(!1), C = (0, f.useMemo)(() => k ? (0, v.L)(k) : null, [k]);
  (0, f.useEffect)(() => {
   q(!1), e && p && (q(!0), N().then(() => q(!1)))
  }, [e, p]);
  let D = () => {
    e && r()
   },
   z = !!h,
   S = !!o || !!c;
  return !e || P && j ? null : P ? (0, t.jsx)(A, {
   onClose: D
  }) : C ? (0, t.jsx)(n.f, {
   "data-testid": "plan-limit-overlay",
   action: null,
   className: "rounded-lg pt-4 max-w-[588px]",
   onOpenChange: e => !e && D(),
   Header: (0, t.jsx)(O, {
    onClose: D,
    children: d
   }),
   children: (0, t.jsx)(i.d, {
    className: (0, s.P)("pt-6 px-6", (!S || !z) && "mb-6"),
    children: (0, t.jsxs)("div", {
     className: "flex flex-col items-center justify-center gap-[38px]",
     children: [(0, t.jsxs)("div", {
      className: "flex flex-col items-center justify-center gap-6",
      children: [(0, t.jsx)(E, {
       remainingPercentage: void 0 !== b ? 0 : C.remainingPercentage ?? 0,
       remainingMinutes: b ?? C.remainingMinutes
      }), S && (0, t.jsxs)("div", {
       className: "flex flex-col items-center gap-[22px]",
       children: [o && (0, t.jsx)("span", {
        className: "text-center text-md text-[#05294b] dark:text-default",
        children: o
       }), c && (0, t.jsx)("span", {
        className: "text-center text-md text-[#05294b] dark:text-default",
        children: c
       })]
      })]
     }), z && (0, t.jsx)(a.f, {
      onClick: () => g?.(C),
      className: "w-full min-h-12",
      children: (0, t.jsx)("span", {
       className: "text-md font-semibold",
       children: h
      })
     })]
    })
   })
  }) : null
 });
 e.s(["SubscriptionUsageOverlay", 0, function() {
  return (0, t.jsx)(h.m, {
   fallback: null,
   onError: (0, p.f)({
    loggerName: "subscription",
    eventName: "SubscriptionError",
    section: "SubscriptionUsageOverlay"
   }),
   children: (0, t.jsx)(P, {})
  })
 }], 821370)
}]);

//# sourceMappingURL=0zxk88a5fae67.js.map