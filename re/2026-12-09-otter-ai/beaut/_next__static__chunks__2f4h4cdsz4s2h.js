(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 448898, e => {
 "use strict";
 var t = e.i(454614);
 e.s(["f", () => t.f])
}, 168573, e => {
 "use strict";
 var t = e.i(709396);
 e.s(["f", () => t.f])
}, 75284, e => {
 "use strict";
 var t = e.i(967334);
 e.s(["f", () => t.f])
}, 171912, 386548, 168869, e => {
 "use strict";
 var t = e.i(430200);
 e.s(["f", () => t.f], 171912);
 var a = e.i(957674),
  n = e.i(832531),
  i = e.i(472293),
  r = e.i(408491),
  s = e.i(491482),
  l = e.i(376217),
  o = e.i(158299);
 let c = (0, r.$)("clean-left-nav.pinned-items"),
  d = ["nav-pinned-items"],
  u = ["integrations", "explore", "dictation", "pages", "automations", "tasks", "artifacts", "companies", "people"],
  p = e => u.includes(e);
 e.s(["I", 0, ["integrations", "explore"], "c", 0, 8, "S", 0, function(e) {
  let t, {
    data: r
   } = (0, n.f)((0, o.f)()),
   {
    mutateAsync: u
   } = (t = (0, l.d)(), (0, s.f)({
    mutationKey: d,
    scope: {
     id: "nav-pinned-items"
    },
    mutationFn: async e => (await (0, i.r4)({
     body: {
      nav_pinned_items: e
     },
     throwOnError: !0
    })).data,
    onError: (e, t) => c.error({
     eventName: "CleanNav_PinnedItemsSaveFailed",
     error: e,
     attributes: {
      Count: t.length
     }
    }),
    onSettled: () => t.invalidateQueries({
     queryKey: (0, o.f)().queryKey
    })
   }));
  return {
   pinnedIds: ((0, a.Z)({
    filters: {
     mutationKey: d,
     status: "pending"
    },
    select: e => e.state.variables
   }).at(-1) ?? r?.settings?.nav_pinned_items ?? e).filter(p),
   isLoaded: void 0 !== r,
   savePinnedIds: (e, t) => u(e).then(t, () => {})
  }
 }], 386548);
 var f = e.i(215435),
  m = e.i(899824),
  x = e.i(267845);
 e.s(["y", 0, function() {
  (0, m.z)((0, f.vS)({
   Screen: f.Uc.group_list
  }))
 }, "L", 0, function(e) {
  e.speech && (0, m.z)((0, f.Dl)({
   Screen: e.screen,
   ConversationID: (0, x.I)(e.speech),
   ConversationCount: 1
  }))
 }], 168869)
}, 988871, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(469171),
  n = e.i(111558),
  i = e.i(125641),
  r = e.i(341331),
  s = e.i(55281),
  l = e.i(642112),
  o = e.i(215435),
  c = e.i(832531),
  d = e.i(592116),
  u = e.i(146524),
  p = e.i(342429),
  f = e.i(562208),
  m = e.i(965296),
  x = e.i(227520),
  h = e.i(502556),
  g = e.i(426331);
 e.i(739495);
 var v = e.i(165215),
  b = e.i(291566),
  y = e.i(538627),
  j = e.i(808211),
  _ = e.i(899824);
 async function N({
  daysLeft: e,
  ctaText: t,
  minutesUsed: a
 }) {
  (0, _.z)((0, o.VY)({
   UIInteractionType: "primaryActivate",
   UIElementID: "quotaTrackerUpgrade",
   DaysLeft: e,
   Text: t,
   MinutesUsed: a
  }))
 }
 var k = e.i(453484),
  w = e.i(834873),
  C = e.i(706816);

 function E({
  description: e,
  buttonText: a,
  href: n,
  onCtaClick: i
 }) {
  return (0, t.jsxs)("div", {
   className: "text-default flex flex-col w-full",
   "data-testid": "new-monthly-mins-used-content",
   children: [e && (0, t.jsx)("div", {
    className: "flex-1 text-sm",
    "data-testid": "new-monthly-mins-used-description",
    children: e
   }), n && (0, t.jsx)("button", {
    type: "button",
    className: "text-sm rounded-lg border-2 border-solid font-semibold px-2.5 py-2 w-full bg-transparent mt-2 text-center text-primary border-palette-blue-700 disabled:opacity-50",
    "data-testid": "new-monthly-mins-used-cta",
    onClick: () => i?.(n, a ?? ""),
    children: a
   })]
  })
 }

 function S({
  percentage: e = 0,
  isExpired: a = !1,
  bordered: n = !1
 }) {
  return n ? (0, t.jsx)("div", {
   "data-testid": "progress-bar",
   className: "h-1.5 w-full overflow-hidden rounded-full bg-clean-secondary",
   children: (0, t.jsx)("div", {
    className: (0, k.P)("h-full rounded-full", e <= 75 ? "bg-clean-progress" : "bg-clean-status-danger-solid"),
    "data-testid": "progress-bar-inner",
    style: {
     width: `${a?100:e}%`
    }
   })
  }) : (0, t.jsx)("div", {
   "data-testid": "progress-bar",
   className: "h-4 flex flex-col justify-end pb-1",
   children: (0, t.jsx)("div", {
    "data-testid": "progress-bar-outer",
    className: "h-1 bg-default-active",
    children: (0, t.jsx)("div", {
     className: (0, k.P)("h-full rounded-full", e <= 75 ? "bg-primary" : "bg-negative"),
     "data-testid": "progress-bar-inner",
     style: {
      width: `${e}%`
     }
    })
   })
  })
 }

 function I({
  planText: e,
  shouldRenderProgressBar: a,
  percentageUsed: n,
  isQuotaExceeded: i,
  description: r,
  shouldRenderCTAButton: s,
  button: l,
  onCtaClick: o,
  bordered: c = !1,
  compact: d = !1,
  hideWhenEmpty: u = !1
 }) {
  let {
   isDesktop: p
  } = (0, C.z)();
  if (u && !s && !r && !a) return null;
  let f = (0, k.P)("text-sm flex justify-center items-center", d ? "py-1" : (0, k.P)("px-4", p ? "py-2" : "py-4"));
  if (c) {
   let c = a || !!r;
   return (0, t.jsx)("div", {
    "data-testid": "new-monthly-mins-used-body",
    className: "text-sm",
    children: (0, t.jsxs)("div", {
     className: "flex w-full flex-col rounded-xl border border-clean-border bg-clean-surface p-3",
     children: [(0, t.jsxs)("div", {
      className: (0, k.P)("flex items-center gap-2", c && "pb-2"),
      children: [(0, t.jsx)("div", {
       className: "min-w-0 flex-1 truncate font-semibold leading-5 text-clean-surface-foreground",
       "data-testid": "new-mins-used-plan-text",
       children: e
      }), s && l?.href && (0, t.jsxs)("button", {
       type: "button",
       "data-testid": "new-monthly-mins-used-cta",
       onClick: () => o(l.href ?? "", l.text ?? ""),
       className: "flex shrink-0 items-center gap-1 text-xs font-semibold leading-4 text-clean-accent-text hover:shadow-[inset_0_-1px_currentColor]",
       children: [(0, t.jsx)(w.f, {
        size: 16
       }), l.text]
      })]
     }), a && (0, t.jsx)(S, {
      percentage: n,
      isExpired: i,
      bordered: !0
     }), r && (0, t.jsx)("div", {
      className: (0, k.P)("text-xs leading-4 text-clean-secondary-foreground", a && "pt-3"),
      "data-testid": "new-monthly-mins-used-description",
      children: r
     })]
    })
   })
  }
  return (0, t.jsx)("div", {
   "data-testid": "new-monthly-mins-used-body",
   className: f,
   children: (0, t.jsxs)("div", {
    className: "bg-secondary p-2 flex flex-col rounded-lg justify-center gap-1 w-full",
    children: [(0, t.jsxs)("div", {
     className: "flex gap-1.5 items-center",
     children: [(0, t.jsx)("div", {
      className: "font-semibold",
      "data-testid": "new-mins-used-plan-text",
      children: e
     }), (0, t.jsx)("div", {
      className: "flex-grow",
      children: a && (0, t.jsx)(S, {
       percentage: n,
       isExpired: i
      })
     })]
    }), (r || s) && (0, t.jsx)(E, {
     description: r,
     buttonText: l?.text,
     href: l?.href,
     onCtaClick: o
    })]
   })
  })
 }

 function T({
  subscription: e,
  isCollapsed: _ = !1,
  bordered: k = !1,
  compact: w = !1,
  hideWhenEmpty: C = !1
 }) {
  var E;
  let S = (0, d.r)("left-nav-bar.usageCta"),
   P = function() {
    var e, t, n, r, s, l;
    let o = (0, d.r)("left-nav-bar.usageCta"),
     {
      subscription: c
     } = (0, i.f)(),
     {
      workspace: u,
      adminStatus: p
     } = (0, y.f)(),
     f = u?.owner?.email ?? "",
     {
      emailMeta: m
     } = (0, b.f)({
      email: f,
      enabled: "" !== f
     }),
     x = (0, a.g)("new_monthly_minutes_ui", "treatment");
    if (!c) return null;
    let {
     cycle_end_at: h,
     plan_type: g,
     seconds_quota: v,
     seconds_left: _,
     trial_end_at: N,
     reverse_trial: k,
     coupon: w
    } = c, C = (p?.isAdmin || !p) ?? !1, E = !!u?.settings?.sales_assisted, S = m?.domainLabel === "work", I = (0, j.N)(c), T = (0, j.I)({
     seconds_quota: v
    }), P = "team_free" === g || "team_free_pro" === g, A = !_, z = Number.parseInt((0, j.D)({
     cycle_end_at: h
    }), 10), D = o("numberOfDays", {
     count: z
    }), L = !!N || !!k?.active, R = k?.trial_type === "cc_pro_ws_trial" || k?.trial_type === "cc_team_ws_trial", O = !!N && !k?.active, F = k?.trial_type === "np_pro_ws_trial" && !!k?.active, M = (0, j.H)(c), U = w && "code" in w && "string" == typeof w.code && w.code.startsWith("OTSG"), $ = P && o("planExpired", {
     plan: M
    }) || L && !U && o("planTrial", {
     plan: M
    }) || M, G = (e = E, t = O, n = F, r = A, s = g, l = L, !e && !n && (!!t || !!r && "enterprise" !== s || !l && "team" !== s && "enterprise" !== s)), B = f && !m && "team" === g && C && !E && !R;
    return {
     subscription: c,
     workspace: u,
     isAdmin: C,
     isSalesAssisted: E,
     isWorkDomain: S,
     minutesUsed: I,
     quotaMinutes: T,
     percentageUsed: 100 * I / T,
     isExpired: P,
     isQuotaExceeded: A,
     remainingDays: z,
     minutesResetDay: D,
     isInTrial: L,
     isCCTrialActive: R,
     isNonCCTrialActive: O,
     planName: M,
     planText: $,
     planType: g,
     shouldRenderProgressBar: G,
     shouldAwaitCheckEmail: B,
     isReverseTrialActive: k?.active ?? !1,
     isNewMonthlyMinutesEnabled: x,
     ownerEmail: f
    }
   }(),
   {
    isActive: A
   } = (0, x.W)(),
   {
    data: z
   } = (0, c.f)((0, h.f)(e?.coupon?.code, {
    enabled: !!e?.coupon?.code
   })),
   {
    getOneClickCheckoutConfig: D,
    tryOpenPaywallDialog: L
   } = (0, n.w)(),
   {
    confirmAndConvertTrial: R
   } = (0, v.f)(),
   O = (0, g.f)(),
   F = (0, a.f)("trial_immediate_upgrade"),
   M = (0, u.useCallback)(e => e.includes("/purchase/pro") ? "premium" : e.includes("/purchase/team") ? "team" : null, []);
  if (!P || P.shouldAwaitCheckEmail) return null;
  let {
   minutesUsed: U,
   quotaMinutes: $,
   percentageUsed: G,
   isExpired: B,
   isQuotaExceeded: H,
   remainingDays: W,
   planText: K,
   shouldRenderProgressBar: q,
   isAdmin: Q,
   isSalesAssisted: Y,
   isWorkDomain: V,
   isCCTrialActive: J,
   isNonCCTrialActive: Z,
   planType: X
  } = P, ee = function({
   daysLeft: e,
   minutesUsed: t
  }) {
   return ({
    href: a,
    buttonText: n
   }) => {
    N({
     daysLeft: e,
     ctaText: n,
     minutesUsed: t,
     href: a
    })
   }
  }({
   daysLeft: W,
   minutesUsed: U
  }), et = (0, t.jsx)("span", {
   children: S.rich("minutesWillResetIn", {
    days: W,
    remainingDays: e => (0, t.jsx)("span", {
     className: "font-semibold",
     "data-testid": "new-monthly-mins-used-remaining-days",
     children: e
    })
   })
  }), ea = S.rich("monthlyMinsUsed", {
   minutesUsed: U,
   quotaMinutes: $,
   bold: e => (0, t.jsx)("span", {
    className: "font-semibold",
    children: e
   })
  }), en = Math.ceil((new Date(Number(e?.trial_end_at) * m.d).getTime() - Date.now()) / m.A), ei = {
   isCCTrial: J,
   isNonCCTrial: Z,
   isReverseTrial: A,
   daysLeftOnTrial: e.reverse_trial?.details?.days_till_end ?? 0,
   isActiveCyclePercentTrial: null !== e.trial_end_at && z?.discount_type === "cycle_percent",
   daysLeftOnCyclePercentTrial: en
  }, {
   button: er,
   description: es
  } = function({
   isExpired: e,
   isAdmin: a,
   planType: n,
   isSalesAssisted: i,
   isWorkDomain: r,
   trialInfo: s,
   percentageUsed: l,
   minutesWillResetText: o,
   minutesUsedText: c,
   tLeftNavBarUsageCta: d,
   immediateUpgradeExperimentEnabled: u
  }) {
   var m, x, h, g, v, b;
   let y, {
     isCCTrial: j,
     isNonCCTrial: _,
     isReverseTrial: N,
     daysLeftOnTrial: k,
     isActiveCyclePercentTrial: w,
     daysLeftOnCyclePercentTrial: C
    } = s,
    E = j || _ || N,
    S = {
     button: null,
     description: ""
    },
    I = !a && "free" !== n || !r && "team" === n || i || j || w,
    T = !a && "free" !== n || ("premium" === n || "enterprise" === n) && !E || i;
   return (l >= 75 && !j && (S.description = o), e) ? (a && !I && (m = n, x = d, y = m.startsWith("team") ? f.H.PURCHASE_TEAM_PLAN : f.H.PURCHASE_PRO_PLAN, S.button = {
    text: x("buttons.reactivate"),
    href: y
   }), S.description = S.description || d("getMoreMinutes")) : (I || (S.button = function(e, t, a, n) {
    if (a) return {
     text: n("buttons.upgrade"),
     href: f.H.PURCHASE_PRO_PLAN
    };
    switch (e) {
     case "free":
     case "reward":
      return {
       text: n("buttons.getOtterPro"), href: f.H.PURCHASE_PRO_PLAN
      };
     case "premium":
      if (t) return {
       text: n("buttons.getOtterPro"),
       href: f.H.PURCHASE_PRO_PLAN
      };
      return {
       text: n("buttons.upgrade"), href: f.H.PURCHASE_TEAM_PLAN
      };
     case "team":
      return {
       text: n("buttons.contactSales"), href: `${p.q}?utm_content=${encodeURIComponent("SS Bus Admins")}`
      };
     default:
      return null
    }
   }(n, _, N, d)), j && u && (S.button = {
    text: d("buttons.upgradeNow"),
    href: f.H.SETTINGS_PLAN
   }), T || (j || N || w ? S.description = d("daysLeftOnTrial", {
    days: j || N ? k : w ? C : 0
   }) : S.description || (h = n, g = r, v = c, b = d, S.description = "team" === h ? g ? b.rich("unlockMoreWithCustomPlan", {
    bold: e => (0, t.jsx)("span", {
     className: "font-semibold",
     children: e
    }),
    br: () => (0, t.jsx)("br", {})
   }) : "" : v))), S
  }({
   isExpired: B,
   isAdmin: !!Q,
   planType: X,
   isSalesAssisted: Y,
   isWorkDomain: V,
   percentageUsed: G,
   minutesWillResetText: et,
   minutesUsedText: ea,
   trialInfo: ei,
   tLeftNavBarUsageCta: S,
   immediateUpgradeExperimentEnabled: F
  }), el = !!er?.href, eo = er?.href ? M(er.href) : null, ec = eo ? D(eo, !1) : null, {
   showReactivateText: ed,
   dialogType: eu
  } = ec ?? {
   showReactivateText: !1
  }, ep = async (e, t) => {
   if (ee({
     href: e,
     buttonText: t
    }), eo && ec && L({
     config: ec,
     premiumFeature: o.wM.monthlyMinuteLimit,
     checkoutEntryPoint: o.dt.bottomLeftNav
    })) return;
   if (ei.isCCTrial) return void await R({
    checkoutEntryPoint: o.dt.bottomLeftNav,
    entryPointName: "bottomLeftNav"
   });
   let a = (e => {
    if (!e) return;
    let t = (0, l.z)(),
     a = e.includes("?") ? "&" : "?";
    return `${e}${a}utm_content=${t}`
   })(e);
   a && O(a)
  }, ef = er?.text ? (E = er.text, ed ? S("buttons.reactivate") : "cc-trials" === eu ? S("buttons.tryProForFree") : E) : "";
  return _ && el && er?.text ? (0, t.jsxs)("div", {
   className: "flex flex-col gap-1 py-2 items-center text-center text-xs text-subtle font-semibold",
   children: [(0, t.jsx)(r.f, {
    "data-testid": "new-monthly-mins-used-cta",
    className: "text-sm rounded-full font-semibold bg-[#FFFFFF80] dark:bg-secondary h-8 w-8 p-0 hover:bg-[#FFFFFFA0] dark:hover:bg-secondary-hover active:bg-[#FFFFFFC0] dark:active:bg-secondary-active border-none active:border-none flex items-center justify-center",
    onClick: () => ep(er.href, er.text),
    children: (0, t.jsx)(s.f, {
     className: "text-default w-full h-full"
    })
   }), ef]
  }) : _ ? null : (0, t.jsx)(I, {
   planText: K,
   shouldRenderProgressBar: q,
   percentageUsed: G,
   isQuotaExceeded: H,
   description: es,
   shouldRenderCTAButton: el,
   button: er ? {
    ...er,
    text: ef
   } : void 0,
   onCtaClick: ep,
   bordered: k,
   compact: w,
   hideWhenEmpty: C
  })
 }
 e.s(["f", 0, function({
  isCollapsed: e = !1,
  bordered: r = !1,
  compact: s = !1,
  hideWhenEmpty: l = !1
 }) {
  let {
   subscription: o,
   isLoading: c
  } = (0, i.f)(), {
   isRecommendedActionLoading: d
  } = (0, n.w)(), u = (0, a.f)("cc_trials_post_onboarding");
  return !o || c || u && d ? null : (0, t.jsx)(T, {
   subscription: o,
   isCollapsed: e,
   bordered: r,
   compact: s,
   hideWhenEmpty: l
  })
 }], 988871)
}, 946415, e => {
 "use strict";
 e.s(["f", 0, 70])
}, 539106, 693646, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(453484),
  n = e.i(144499),
  i = e.i(415440),
  r = e.i(340862),
  s = e.i(146524),
  l = e.i(825708);
 e.s(["Y", 0, 4, "D", 0, 60, "E", 0, 8, "d", 0, 420, "v", 0, 920], 693646);
 var o = e.i(688822),
  c = e.i(590994),
  d = e.i(953470);
 let u = {
  minX: -9999,
  maxX: -9999,
  minY: 0,
  maxY: 0
 };

 function p(e, t, a = 8) {
  let n = t?.getBoundingClientRect();
  return n && n.width > 0 ? {
   left: n.left,
   width: n.width
  } : {
   left: e.left + a,
   width: Math.max(0, e.width - 2 * a)
  }
 }
 e.s(["f", 0, function({
  elements: e,
  layout: f = "expanded",
  obstacle: m,
  onRest: x,
  zIndex: h,
  fadeDuration: g = .15,
  className: v,
  children: b,
  ...y
 }) {
  let j = (0, i.L)(),
   _ = (0, r.f)(),
   {
    viewerRef: N,
    position: k,
    width: w,
    isDragging: C,
    snapping: E,
    onPointerDown: S,
    handleLostPointerCapture: I
   } = function({
    elements: {
     nav: e,
     scrollContainer: t,
     ceiling: a,
     floor: n
    },
    freezeLayout: i = !1,
    layout: r = "expanded",
    obstacle: l = null
   }) {
    let f = (0, s.useRef)(null),
     m = (0, s.useRef)(i);
    m.current = i;
    let x = (0, s.useRef)("BL"),
     [h, g] = (0, s.useState)(null),
     [v, b] = (0, s.useState)(!1),
     [y, j] = (0, s.useState)(null),
     _ = (0, s.useCallback)(() => {
      let t = e?.getBoundingClientRect(),
       i = a?.getBoundingClientRect(),
       s = n?.getBoundingClientRect(),
       o = f.current;
      if (!t || !s || !o) return u;
      let c = o.offsetHeight || 0,
       d = p(t, "collapsed" === r ? null : a, "collapsed" === r ? 4 : 8).left,
       m = t.top + 60,
       x = i ? i.top : m,
       h = Math.max(m, x - 8),
       g = Math.max(h, s.top - c - 8);
      return l && (l.top + l.bottom > h + g + c ? g = Math.max(h, l.top - c - 8) : h = Math.min(g, l.bottom + 8)), {
       minX: d,
       maxX: d,
       minY: h,
       maxY: g
      }
     }, [e, a, n, r, l]),
     N = (0, s.useCallback)(() => {
      let e = _();
      return (0, c.t)(x.current, e)
     }, [_]),
     k = (0, s.useCallback)(e => {
      b(!0), g(e)
     }, []),
     {
      isDragging: w,
      onPointerDown: C,
      handleLostPointerCapture: E
     } = (0, o.f)({
      viewerRef: f,
      cornerRef: x,
      getBounds: _,
      getDefaultPosition: N,
      position: h,
      setPosition: k
     }),
     S = (0, s.useRef)(w);
    return S.current = w, (0, s.useEffect)(() => {
     let i = 0,
      s = () => {
       cancelAnimationFrame(i), i = 0, m.current || (i = requestAnimationFrame(() => {
        if (i = 0, m.current || S.current) return;
        let t = e?.getBoundingClientRect();
        t && j(p(t, "collapsed" === r ? null : a, "collapsed" === r ? 4 : 8).width);
        let n = _();
        n !== u && (b(!1), g(() => (0, c.t)(x.current, n)))
       }))
      },
      l = new ResizeObserver(s);
     for (let t of [e, a, n, f.current]) t && l.observe(t);
     return t?.addEventListener("scroll", s, !0), (0, d.L)(e => {
      e.addEventListener("resize", s)
     }), s(), () => {
      cancelAnimationFrame(i), l.disconnect(), t?.removeEventListener("scroll", s, !0), (0, d.L)(e => {
       e.removeEventListener("resize", s)
      })
     }
    }, [_, e, a, n, t, r]), {
     viewerRef: f,
     position: h,
     width: y,
     isDragging: w,
     snapping: v,
     onPointerDown: C,
     handleLostPointerCapture: E
    }
   }({
    elements: e,
    freezeLayout: !j,
    layout: f,
    obstacle: m
   }),
   T = (0, s.useRef)(!1);
  return (0, s.useEffect)(() => {
   C && (T.current = !0)
  }, [C]), (0, s.useEffect)(() => {
   x && k && !C && x({
    top: k.y,
    bottom: k.y + (N.current?.offsetHeight ?? 0)
   })
  }, [x, k, C, N]), (0, s.useEffect)(() => () => x?.(null), [x]), (0, t.jsx)(n.f.div, {
   ...y,
   ref: N,
   className: (0, a.P)("fixed left-0 top-0 touch-none select-none", C ? "cursor-grabbing" : "cursor-grab", (!k || !j) && "pointer-events-none", v),
   initial: {
    opacity: 0
   },
   animate: {
    opacity: +!!k
   },
   exit: {
    opacity: 0
   },
   transition: {
    duration: _ ? 0 : g,
    ease: "easeOut"
   },
   style: {
    x: k?.x ?? 0,
    y: k?.y ?? 0,
    width: w ?? void 0,
    zIndex: h,
    transition: !E || C || _ ? void 0 : `transform 420ms ${l.t}`
   },
   onPointerDownCapture: () => {
    T.current = !1
   },
   onClickCapture: e => {
    T.current && e.stopPropagation()
   },
   onPointerDown: S,
   onLostPointerCapture: I,
   children: b(C)
  })
 }], 539106)
}, 552509, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(453484),
  n = e.i(743443),
  i = e.i(538863),
  r = e.i(899824),
  s = e.i(824504),
  l = e.i(340862),
  o = e.i(702790),
  c = e.i(437086),
  d = e.i(592116),
  u = e.i(146524),
  p = e.i(944844),
  f = e.i(320192),
  m = e.i(140789);
 e.i(319555);
 var x = e.i(818919),
  h = e.i(33183),
  g = e.i(871798),
  v = e.i(825708),
  b = e.i(831033),
  y = e.i(953470);
 e.i(536158);
 var j = e.i(896333),
  _ = e.i(869796),
  N = e.i(588797),
  k = e.i(866380),
  w = e.i(698176),
  C = e.i(516012),
  E = e.i(589100),
  S = e.i(199607),
  I = e.i(197384),
  T = e.i(912678),
  P = e.i(113327),
  A = e.i(364149),
  z = e.i(834873),
  D = e.i(329358),
  L = e.i(448898),
  R = e.i(277067),
  O = e.i(245002),
  F = e.i(292916),
  M = e.i(79852),
  U = e.i(929466),
  $ = e.i(979169),
  G = e.i(171912),
  B = e.i(440377),
  H = e.i(949290),
  W = e.i(832531),
  K = e.i(562208),
  q = e.i(469171),
  Q = e.i(686169),
  Y = e.i(490784),
  V = e.i(444285),
  J = e.i(616408),
  Z = e.i(504752),
  X = e.i(670477),
  ee = e.i(115667),
  et = e.i(534992),
  ea = e.i(231546);
 e.i(231143);
 var en = e.i(711286),
  ei = e.i(386548),
  er = e.i(620368),
  es = e.i(701746),
  el = e.i(606095),
  eo = e.i(168869),
  ec = e.i(328509),
  ed = e.i(665053),
  eu = e.i(352155),
  ep = e.i(960135),
  ef = e.i(730266),
  em = e.i(316057),
  ex = e.i(39674),
  eh = e.i(379022),
  eg = e.i(191609),
  ev = e.i(900105),
  eb = e.i(475999),
  ey = e.i(29246),
  ej = e.i(491969),
  e_ = e.i(972798),
  eN = e.i(472293),
  ek = e.i(491482),
  ew = e.i(376217),
  eC = e.i(292784),
  eE = e.i(158299),
  eS = e.i(717579),
  eI = e.i(421756),
  eT = e.i(538627),
  eP = e.i(946415);
 let eA = /^[A-Za-z0-9 ]+$/;

 function ez(e) {
  let a = (0, d.r)("common.button"),
   n = (0, d.r)("clean-left-nav.createChannel"),
   {
    data: i
   } = (0, W.f)((0, eE.f)()),
   s = (0, c.useRouter)(),
   l = (0, ew.d)(),
   {
    onClose: o
   } = e,
   [p, f] = (0, u.useState)("public"),
   [m, x] = (0, u.useState)(""),
   [h, g] = (0, u.useState)([]),
   [v, b] = (0, u.useState)([]),
   [y, j] = (0, u.useState)(null),
   _ = (0, eI.f)(),
   {
    isPublicChannelsBlocked: N,
    isPrivateChannelsBlocked: k
   } = (0, ec.f)(),
   {
    workspace: w,
    adminStatus: C
   } = (0, eT.f)(),
   E = !C?.isAdmin && w?.settings?.block_public_channel_creation_by_non_admin_member;
  (0, u.useEffect)(() => {
   (E || N) && f("private")
  }, [E, N]);
  let S = (0, u.useMemo)(() => w?.members?.filter(e => {
    if (e.member_email === i?.user?.email) return !1;
    if (w?.settings?.share_to_domain_only) {
     var t = e.member_email;
     for (let e of w?.domains?.map(e => e.domain) ?? [])
      if (t.endsWith(e)) return !0;
     return !1
    }
    return !0
   }) ?? [], [w, i?.user?.email]),
   I = (0, ek.f)({
    mutationFn: async () => {
     let e = await eN.nx({
      body: {
       group_name: m.trim(),
       discoverability: "public" === p ? "workspace" : "private",
       members: h.join(",") || ""
      }
     });
     if (e.data?.status === "OK") return e.data;
     throw Error("Failed to create group")
    },
    onSuccess: e => {
     (0, r.z)("NavBar_GroupsCreateGroup", {
      Screen: "group_list"
     }), (0, r.z)("Group_Create", {
      Type: "workspace" === e.group.discoverability || "globally_public" === e.group.discoverability ? "public" : "private"
     }), (0, eC.l)(l), x(""), g([]), b([]), j(null), o(), s.replace(`/group/${e.group.id}`)
    },
    onError: e => {
     (0, em.a)((0, t.jsx)(ej.F, {
      description: e.message ?? "Failed to create Channel",
      showCloseIcon: !0
     }))
    }
   }),
   T = (0, u.useMemo)(() => {
    let e = [];
    return N || E || e.push({
     value: "public",
     label: n("public"),
     caption: n("publicDescription")
    }), k || e.push({
     value: "private",
     label: n("private"),
     caption: n("privateDescription")
    }), e
   }, [N, k, E]);
  return (0, t.jsx)(eS.f, {
   closeTooltip: a("close"),
   onOpenChange: e => {
    e || I.isPending || o()
   },
   title: n("title"),
   size: "cleanSm",
   "data-testid": "clean-create-channel",
   Footer: (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)(ex.T, {
     size: "md",
     "data-testid": "create-channel-cancel-button",
     variant: "outline",
     disabled: I.isPending,
     onClick: () => {
      x(""), o()
     },
     children: n("cancel")
    }), (0, t.jsx)(ex.T, {
     size: "md",
     disabled: 0 === m.trim().length || v.length > 0 || !!y || 0 === T.length || I.isPending,
     variant: "primary",
     "data-testid": "create-channel-create-button",
     onClick: () => {
      I.mutate()
     },
     children: n("createButton")
    })]
   }),
   children: (0, t.jsxs)(eb.d, {
    className: "clean-scrollbar flex flex-col gap-5",
    children: [(0, t.jsx)(eh.u, {
     label: n("name"),
     required: !0,
     placeholder: n("namePlaceholder"),
     "data-testid": "create-channel-name-input",
     error: y,
     ref: _,
     onChange: e => {
      let t;
      e.stopPropagation(), x(t = e.target.value), t.length > 0 && !eA.test(t) ? j(n("nameError")) : t.trim().length > eP.f ? j(n("nameTooLong", {
       max: eP.f
      })) : j(null)
     },
     onKeyDown: e => {
      "Escape" !== e.key && e.stopPropagation()
     },
     value: m
    }), (0, t.jsxs)("div", {
     className: "flex flex-col gap-2",
     children: [(0, t.jsx)("span", {
      className: "font-semibold text-clean-popover-foreground text-sm",
      children: n("invitePeople")
     }), (0, t.jsx)(ey.f, {
      className: eh.n,
      "data-testid": "create-channel-invite-input",
      placeholder: n("invitePlaceholder"),
      autocompleteOptions: S?.map(e => ({
       email: e.member_email,
       name: e.member.name,
       avatarUrl: "string" == typeof e.member.avatar_url ? e.member.avatar_url : null
      })),
      selectedEmails: g,
      errors: v,
      setErrors: e => b(e.filter(e => void 0 !== e)),
      customErrorFn: w?.settings?.share_to_domain_only ? (e, t) => {
       if (!S.some(t => t.member_email === e.email)) return {
        message: n("domainError", {
         email: e.email
        }),
        index: t
       }
      } : void 0,
      showFieldMessage: !1
     })]
    }), (0, t.jsxs)("div", {
     className: "flex flex-col gap-3",
     children: [(0, t.jsx)("span", {
      id: "clean-channel-visibility-label",
      className: "font-semibold text-clean-popover-foreground text-sm",
      children: n("visibility")
     }), (0, t.jsx)(eg.f, {
      "aria-labelledby": "clean-channel-visibility-label",
      className: "gap-3",
      value: p,
      "data-testid": "create-channel-visibility-option",
      onValueChange: e => {
       ("public" === e || "private" === e) && f(e)
      },
      children: T.map(({
       value: e,
       label: a,
       caption: n
      }) => (0, t.jsx)(e_.f, {
       caption: n,
       className: "cursor-pointer",
       "data-testid": `create-channel-visibility-option-label-${e}`,
       control: (0, t.jsx)(ev.f, {
        value: e,
        dataTestId: `create-channel-visibility-option-control-${e}`
       }),
       children: a
      }, e))
     }), 0 === T.length && (0, t.jsx)("span", {
      className: "text-clean-status-danger-foreground text-sm",
      children: n("disabledError")
     })]
    })]
   })
  })
 }
 var eD = e.i(208339),
  eL = e.i(706816),
  eR = e.i(739239);
 let eO = "group/nav-item block w-full rounded-[10px] text-left outline-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-clean-ring";

 function eF({
  icon: e,
  label: n,
  labelRef: i,
  isLabelTruncated: r = !1,
  trailing: s,
  isActive: o = !1,
  isCollapsed: c = !1,
  isBolding: d
 }) {
  let u = (0, l.f)();
  return (0, t.jsxs)("div", {
   className: (0, a.P)("relative z-10 flex items-center gap-1.5 rounded-[10px] text-sm transition-[width,margin,padding] ease-out", u ? "duration-0" : "duration-slow", d ? "font-semibold" : "font-normal", c ? "h-8 w-10 px-2" : "h-8 w-full pr-1 pl-2", o ? "bg-clean-interaction-hover text-clean-foreground" : "text-clean-secondary-foreground hover:bg-clean-interaction-hover"),
   children: [(0, t.jsx)("span", {
    className: "flex h-6 w-6 shrink-0 items-center justify-center",
    children: e
   }), !c && (0, t.jsx)("span", {
    ref: i,
    "data-nav-label": !0,
    className: (0, a.P)("min-w-0 flex-1 overflow-hidden whitespace-nowrap text-clean-foreground", r && eD.f),
    children: n
   }), !c && null != s && (0, t.jsx)("span", {
    className: (0, a.P)("flex h-7 w-7 shrink-0 items-center justify-center opacity-0 transition-opacity", u ? "duration-0" : "duration-fast", "group-hover/nav-item:opacity-100 group-focus-visible/nav-item:opacity-100", "group-data-[state=open]/nav-item:opacity-100"),
    children: s
   })]
  })
 }

 function eM({
  icon: e,
  label: n,
  href: i,
  onClick: r,
  onMouseEnter: s,
  isActive: l = !1,
  isCollapsed: c = !1,
  isBolding: d,
  "data-testid": p
 }) {
  let {
   isDesktop: f
  } = (0, eL.z)(), m = f ? eR.f : o.default, x = (0, u.useRef)(null), [h, g] = (0, u.useState)(!1);
  (0, u.useLayoutEffect)(() => {
   let e = x.current;
   if (!e) return;
   let t = () => {
    g(e.scrollWidth > e.clientWidth)
   };
   if (t(), "u" < typeof ResizeObserver) return;
   let a = new ResizeObserver(t);
   return a.observe(e), () => a.disconnect()
  }, [n, c]);
  let v = (0, t.jsx)(eF, {
    icon: e,
    label: n,
    labelRef: x,
    isLabelTruncated: h,
    isActive: l,
    isCollapsed: c,
    isBolding: d
   }),
   b = {
    className: eO,
    "data-testid": p,
    onClick: r,
    onMouseEnter: s,
    "aria-current": l ? "page" : void 0,
    "aria-label": c ? n : void 0
   },
   y = i ? (0, t.jsx)(m, {
    href: i,
    prefetch: !1,
    ...b,
    children: v
   }) : (0, t.jsx)("button", {
    type: "button",
    ...b,
    children: v
   });
  return (0, t.jsx)(I.f, {
   caption: n,
   side: "right",
   delayDuration: 0,
   disableHoverableContent: !0,
   className: (0, a.P)(!c && !h && "pointer-events-none opacity-0"),
   children: y
  })
 }
 var eU = e.i(55281),
  e$ = e.i(186209),
  eG = e.i(778733);

 function eB({
  title: e,
  storageLabel: n,
  icon: i,
  isCollapsed: r = !1,
  children: s,
  headerAction: c,
  headerLink: p,
  "data-testid": f,
  revealHeaderActions: m = !1
 }) {
  let x = (0, d.r)("clean-left-nav"),
   {
    setExpanded: h
   } = (0, _.f)(),
   g = (0, l.f)(),
   v = `${n??e.toLocaleUpperCase()}-left-nav-bar-toggle`,
   [b, y] = (0, u.useState)(() => (0, eG.k)(v, !0, !0) ?? !0),
   j = e => {
    y(e), (0, eG.O)(v, String(e), !0, !0)
   },
   N = () => j(!b),
   k = (0, a.P)("absolute inset-0 transition-opacity ease-out", g ? "duration-0" : "duration-fast"),
   w = (0, a.P)("transition-opacity", m ? "opacity-100" : "opacity-0 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100", g ? "duration-0" : "duration-base"),
   C = b && !r;
  return (0, t.jsxs)("div", {
   className: "relative flex flex-col",
   children: [(0, t.jsx)("span", {
    "aria-hidden": !0,
    className: (0, a.P)("pointer-events-none absolute top-1 left-2 z-10 flex h-6 w-6 items-center justify-center text-clean-secondary-foreground transition-opacity ease-out", g ? "duration-0" : "duration-fast", r ? "opacity-100" : "opacity-0"),
    children: i
   }), (0, t.jsxs)("div", {
    className: "relative h-8",
    children: [(0, t.jsx)("div", {
     inert: !r || void 0,
     "aria-hidden": !r || void 0,
     className: (0, a.P)(k, r ? "opacity-100" : "pointer-events-none opacity-0"),
     children: (0, t.jsx)(eM, {
      icon: null,
      label: e,
      isCollapsed: !0,
      onClick: () => {
       j(!0), h(!0, "user")
      },
      "data-testid": f ? `${f}-collapsed` : void 0
     })
    }), (0, t.jsx)("div", {
     inert: r || void 0,
     "aria-hidden": r || void 0,
     "data-testid": f,
     className: (0, a.P)(k, r ? "pointer-events-none opacity-0" : "opacity-100"),
     children: (0, t.jsxs)("div", {
      onClick: N,
      className: "group flex h-8 w-full cursor-pointer items-center justify-between gap-2 rounded-[10px] pr-1 pl-2.5 text-xs leading-4 transition-colors hover:bg-clean-interaction-hover has-[:focus-visible]:bg-clean-interaction-hover",
      children: [(0, t.jsx)(I.f, {
       caption: x(b ? "section.collapse" : "section.expand", {
        title: e.toLocaleLowerCase()
       }),
       children: (0, t.jsxs)("button", {
        type: "button",
        "aria-expanded": b,
        onClick: e => {
         e.stopPropagation(), N()
        },
        "data-testid": f ? `${f}-toggle` : void 0,
        className: "flex min-w-0 items-center rounded-md font-semibold text-clean-muted-foreground",
        children: [(0, t.jsx)("span", {
         className: "truncate",
         children: e
        }), (0, t.jsx)(e$.f, {
         size: 20,
         className: (0, a.P)("shrink-0 transition-transform", g ? "duration-0" : "duration-base", b ? "rotate-0" : "-rotate-90")
        })]
       })
      }), (0, t.jsx)("div", {
       className: "flex-1 self-stretch",
       "data-testid": f ? `${f}-title-toggle` : void 0
      }), (0, t.jsxs)("div", {
       className: "flex shrink-0 items-center gap-px",
       children: [p && (0, t.jsx)("div", {
        onClick: e => e.stopPropagation(),
        className: w,
        children: (0, t.jsx)(I.f, {
         caption: p.label,
         children: (0, t.jsx)(S.f, {
          asChild: !0,
          variant: "tertiarySubtle",
          size: "xs",
          children: (0, t.jsx)(o.default, {
           href: p.href,
           "aria-label": p.label,
           "data-testid": f ? `${f}-link` : void 0,
           children: (0, t.jsx)(eU.f, {
            size: 20
           })
          })
         })
        })
       }), c && (0, t.jsx)("div", {
        onClick: e => e.stopPropagation(),
        className: w,
        children: c
       })]
      })]
     })
    })]
   }), (0, t.jsx)("div", {
    className: (0, a.P)("grid overflow-hidden transition-[grid-template-rows] ease-out", g ? "duration-0" : "duration-base", C ? "grid-rows-[1fr]" : "grid-rows-[0fr]"),
    children: (0, t.jsx)("div", {
     className: "overflow-hidden",
     children: (0, t.jsx)("div", {
      inert: !C || void 0,
      className: (0, a.P)("flex flex-col gap-0.5 transition-[opacity,transform] ease-out", g ? "duration-0" : "duration-base", C ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"),
      children: s
     })
    })
   })]
  })
 }
 let eH = e => "workspace" === e || "globally_public" === e;

 function eW({
  isCollapsed: e = !1
 }) {
  let a = (0, d.r)("left-nav.channels"),
   n = (0, d.r)("clean-left-nav.channels"),
   i = (0, c.usePathname)(),
   l = (0, s.y)(ed.A)?.key === eu.f,
   {
    isPublicChannelsBlocked: o,
    isPrivateChannelsBlocked: p
   } = (0, ec.f)(),
   {
    isActive: f,
    showModal: x,
    hideModal: h
   } = (0, en.i)("createChannel"),
   g = (0, q.g)("channel_organization", "treatment"),
   v = (0, q.f)("list_groups_serializer_optimization_experiment"),
   b = (0, q.f)("list_groups_get_group_list_optimization_experiment"),
   y = v || b,
   j = (0, ep.s)({
    enabled: y
   }),
   _ = (0, ef.f)({
    enabled: !y
   }),
   {
    data: N,
    isSuccess: k
   } = (0, W.f)(j),
   {
    data: w,
    isSuccess: C
   } = (0, W.f)(_),
   E = y ? N : w,
   T = (0, u.useMemo)(() => (E?.groups ?? []).filter(e => e.name && !e.dm_name).filter(e => eH(e.discoverability) ? !o : !p).sort((e, t) => (e.name ?? "").localeCompare(t.name ?? "")), [E?.groups, o, p]),
   P = (0, u.useMemo)(() => T.map(e => {
    let a = !!e.bolding,
     n = e.is_public || "globally_public" === e.discoverability,
     s = !!("favorite_section_id" in e && e.favorite_section_id),
     l = n ? `/${e.public_name}` : `/group/${e.id}`;
    return (0, t.jsx)(eM, {
     icon: eH(e.discoverability) ? (0, t.jsx)(er.f, {
      size: 20,
      strokeWidth: a ? 1.75 : 1.5
     }) : (0, t.jsx)(es.f, {
      size: 20,
      strokeWidth: a ? 1.75 : 1.5
     }),
     label: e.name ?? "",
     href: l,
     isActive: i === l,
     isBolding: a,
     onClick: () => {
      (0, r.z)("Navigate_Group", {
       GroupID: String(e.id),
       UnreadCount: e.new_unread_msg_count ?? 0,
       LiveStatus: e.has_live_speech ? "live" : "none",
       MemberCount: e.member_count ?? 0,
       IsDirectMessage: !1,
       Type: "joined",
       Privacy: eH(e.discoverability) ? "public" : "private",
       Screen: "group_list",
       IsGeneral: "General" === e.name,
       ...g && {
        IsFavorite: s
       }
      })
     }
    }, e.id)
   }), [T, i, g]);
  return (0, t.jsxs)(m.SectionalErrorBoundary, {
   loggerName: "clean-left-nav-channels",
   children: [(0, t.jsxs)(eB, {
    title: a("title"),
    storageLabel: a("titleUpper"),
    icon: (0, t.jsx)(er.f, {
     size: 20
    }),
    isCollapsed: e,
    headerLink: {
     href: K.H.GROUP,
     label: n("viewAll")
    },
    "data-testid": "clean-nav-channels",
    revealHeaderActions: l,
    headerAction: (0, t.jsx)(I.f, {
     caption: a("createChannel.title"),
     children: (0, t.jsx)(S.f, {
      variant: "tertiarySubtle",
      size: "xs",
      "data-testid": "clean-nav-create-channel",
      "data-tutorial": "channels-section-tutorial",
      "aria-label": a("createChannel.title"),
      onClick: () => {
       (0, eo.y)(), x()
      },
      children: (0, t.jsx)(el.f, {
       size: 20
      })
     })
    }),
    children: [(y ? k : C) && 0 === T.length && (0, t.jsx)("p", {
     className: "min-w-[calc(var(--clean-nav-expand-width)_-_18px)] text-pretty py-1.5 pr-1 pl-2.5 text-[13px] text-clean-muted-foreground leading-5",
     children: n("empty")
    }), P]
   }), f && (0, t.jsx)(ez, {
    onClose: h
   })]
  })
 }
 var eK = e.i(962482),
  eq = e.i(619946),
  eQ = e.i(642112),
  eY = e.i(2285),
  eV = e.i(23830),
  eJ = e.i(220219),
  eZ = e.i(765703),
  eX = e.i(967792);
 let e0 = (0, eV.default)(() => e.A(213048).then(e => e.CleanAdvancedSearch), {
   loadableGenerated: {
    modules: [18975]
   }
  }),
  e1 = null;

 function e2() {
  e.A(35402).then(e => {
   e1 = e.CleanAdvancedSearch
  })
 }

 function e5({
  context: e
 }) {
  let {
   hideModal: a
  } = (0, en.C)(), [i] = (0, u.useState)(() => e1 ?? e0);
  return (0, p.f)(a), (0, u.useEffect)(() => {
   let e = document.activeElement;
   return () => {
    e?.focus?.()
   }
  }, []), (0, t.jsxs)(eK.z, {
   children: [(0, t.jsx)(n.f, {
    dimNativeTabs: !0,
    onClick: a,
    className: "z-[998] [-webkit-app-region:no-drag]"
   }), (0, t.jsx)(u.Suspense, {
    fallback: null,
    children: (0, t.jsx)(i, {
     context: e
    })
   })]
  })
 }

 function e8({
  isCollapsed: e,
  onMouseEnter: n
 }) {
  let i = (0, d.r)("clean-left-nav"),
   r = (0, l.f)(),
   s = (0, c.usePathname)(),
   o = (0, c.useParams)(),
   [p, f] = (0, u.useState)(!1),
   {
    isActive: m,
    showModal: x,
    toggle: h
   } = (0, en.i)(eJ.j),
   [g, v] = (0, u.useState)(!1);
  (0, u.useEffect)(() => {
   v((0, eQ.F)())
  }, []), (0, eZ.f)(), (0, u.useEffect)(() => {
   e2()
  }, []);
  let b = (0, u.useMemo)(() => m ? (0, eX.T)(s, o) : null, [m, o, s]);
  (0, u.useEffect)(() => {
   e || f(!1)
  }, [e]);
  let y = (0, u.useCallback)(() => {
    e2(), x()
   }, [x]),
   j = (0, u.useCallback)(e => {
    e2(), n?.(e)
   }, [n]);
  (0, u.useEffect)(() => {
   let e = (0, eQ.F)() ? "cmd+k" : "ctrl+k";
   return (0, eY.f)(e, {
    keyup: !1,
    keydown: !0
   }, e => {
    e.preventDefault(), e2(), h()
   }), () => eY.f.unbind(e)
  }, [h]);
  let _ = (0, t.jsx)(I.f, {
   caption: i("search"),
   side: "right",
   open: p,
   onOpenChange: f,
   children: (0, t.jsxs)("button", {
    type: "button",
    "data-testid": "clean-nav-search",
    onClick: y,
    onMouseEnter: j,
    "aria-label": i("search"),
    className: (0, a.P)("relative z-10 flex h-8 items-center rounded-clean border text-sm outline-none transition-[background-color,border-color,color,gap,padding,width] ease-out focus-visible:border-clean-accent", r ? "duration-0" : "duration-slow", e ? "w-10 gap-0 border-transparent pl-[7px] pr-[7px] text-clean-secondary-foreground hover:bg-clean-interaction-hover" : "w-full gap-2 border-clean-input bg-clean-surface pl-[7px] pr-2 text-clean-secondary-foreground hover:[&:not(:focus-visible)]:border-clean-secondary-foreground"),
    children: [(0, t.jsx)("span", {
     className: "flex h-6 w-6 shrink-0 items-center justify-center",
     children: (0, t.jsx)(eq.f, {
      size: 20
     })
    }), (0, t.jsx)("span", {
     "aria-hidden": e,
     className: (0, a.P)("truncate transition-[max-width,opacity] duration-150 ease-out", e ? "max-w-0 overflow-hidden opacity-0" : "max-w-[160px] opacity-100"),
     children: i("search")
    }), (0, t.jsx)("span", {
     "aria-hidden": !0,
     className: (0, a.P)("ml-auto flex shrink-0 items-center transition-[max-width,opacity] duration-fast ease-out", e ? "max-w-0 overflow-hidden opacity-0" : "max-w-[64px] opacity-100"),
     children: (0, t.jsx)("kbd", {
      className: "flex h-[18px] shrink-0 items-center justify-center rounded-[6px] border border-clean-border px-1 font-sans font-medium text-[11px] text-clean-muted-foreground leading-none",
      children: g ? "⌘K" : "Ctrl K"
     })
    })]
   })
  });
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)("span", {
    className: "block",
    children: (0, t.jsx)(en.M, {
     modalKey: eJ.j,
     children: _
    })
   }), m && (0, t.jsx)(e5, {
    context: b
   })]
  })
 }
 var e4 = e.i(592755),
  e6 = e.i(159745),
  e9 = e.i(170193),
  e3 = e.i(226836);

 function e7({
  isCollapsed: e = !1,
  showPeople: a = !1,
  showCompanies: n = !1
 }) {
  let i = (0, d.r)("left-nav.favorites"),
   r = (0, d.r)("clean-left-nav.favorites"),
   s = (0, c.usePathname)(),
   l = (0, q.g)("channel_organization", "treatment"),
   {
    data: o,
    isLoading: u,
    error: p
   } = (0, e6.n)(),
   {
    data: f,
    isLoading: x,
    error: h
   } = (0, e6.U)(),
   g = (0, e3.x)(),
   v = (0, e9.C)({
    favoritePages: g,
    favoriteViewList: f,
    favorites: o
   }).filter(e => "channel" !== e.kind || "folder" !== e.data.type && !e.data.isDm);
  return l ? (0, t.jsx)(m.SectionalErrorBoundary, {
   loggerName: "clean-left-nav-favorites",
   children: (0, t.jsxs)(eB, {
    title: i("title"),
    storageLabel: i("titleUpper"),
    icon: (0, t.jsx)(e4.f, {
     size: 20
    }),
    isCollapsed: e,
    "data-testid": "clean-nav-favorites",
    children: [null != o && !u && !p && !x && !h && 0 === v.length && (0, t.jsx)("p", {
     className: "min-w-[calc(var(--clean-nav-expand-width)_-_18px)] text-pretty py-1.5 pr-1 pl-2.5 text-[13px] text-clean-muted-foreground leading-5",
     children: r("empty", {
      targets: a && n ? "all" : a ? "people" : n ? "companies" : "none"
     })
    }), v.map(e => {
     if ("view" === e.kind) {
      let a = `/view/${e.data.property}/${encodeURIComponent(e.data.id)}`;
      return (0, t.jsx)(eM, {
       icon: "person" === e.data.property ? (0, t.jsx)(B.f, {
        size: 20,
        strokeWidth: 1.5
       }) : (0, t.jsx)(D.f, {
        size: 20,
        strokeWidth: 1.5
       }),
       label: e.data.name,
       href: a,
       isActive: s === a
      }, `view-${e.data.property}-${e.data.id}`)
     }
     if ("page" === e.kind) {
      let a = `/${K.H.PAGES}/${e.data.page_otid}`;
      return (0, t.jsx)(eM, {
       icon: (0, t.jsx)(U.f, {
        size: 20,
        strokeWidth: 1.5
       }),
       label: e.data.title,
       href: a,
       isActive: s === a
      }, `page-${e.data.page_otid}`)
     }
     let a = !!e.data.bolding,
      n = (0, e9.T)(e.data);
     return (0, t.jsx)(eM, {
      icon: (0, t.jsx)(e9.k, {
       favorite: e.data,
       size: 20,
       strokeWidth: a ? 1.75 : 1.5
      }),
      label: e.data.name ?? "",
      href: n,
      isActive: s === n,
      isBolding: a,
      onClick: () => (0, e9.J)(e.data)
     }, `channel-${e.data.id}`)
    })]
   })
  }) : null
 }
 var te = e.i(205121),
  tt = e.i(391021),
  ta = e.i(839978),
  ta = ta;

 function tn({
  items: e,
  isCollapsed: a,
  onReorder: n,
  onUnpin: i
 }) {
  let r = (0, te.n)((0, te.J)(te.k, {
    activationConstraint: {
     distance: 4
    }
   }), (0, te.J)(te.y, {
    coordinateGetter: tt.j,
    keyboardCodes: {
     start: ["Space"],
     cancel: ["Escape"],
     end: ["Space", "Enter"]
    }
   })),
   s = (0, u.useRef)(!1),
   l = () => {
    setTimeout(() => {
     s.current = !1
    })
   },
   o = e.map(e => e.id);
  return (0, t.jsx)(te.H, {
   sensors: r,
   collisionDetection: te.P,
   onDragStart: () => {
    s.current = !0
   },
   onDragCancel: l,
   onDragEnd: ({
    active: e,
    over: t
   }) => {
    l(), t && e.id !== t.id && n((0, tt.e)(o, o.indexOf(e.id), o.indexOf(t.id)))
   },
   children: (0, t.jsx)(tt.V, {
    items: o,
    strategy: tt.W,
    children: (0, t.jsx)("div", {
     className: "contents",
     onClickCapture: e => {
      s.current && (e.preventDefault(), e.stopPropagation())
     },
     children: e.map(e => (0, t.jsx)(ti, {
      item: e,
      isCollapsed: a,
      onUnpin: i
     }, e.id))
    })
   })
  })
 }

 function ti({
  item: e,
  isCollapsed: n,
  onUnpin: i
 }) {
  let r = (0, d.r)("clean-left-nav"),
   {
    setNodeRef: s,
    attributes: l,
    listeners: o,
    transform: c,
    transition: u,
    isDragging: p
   } = (0, tt.s)({
    id: e.id
   });
  return (0, t.jsxs)("div", {
   ref: s,
   ...o,
   "aria-describedby": l["aria-describedby"],
   style: {
    transform: c ? `translate3d(0, ${c.y}px, 0)` : void 0,
    transition: u
   },
   className: (0, a.P)("group/pinned relative", p && "z-20"),
   children: [(0, t.jsx)(eM, {
    icon: e.icon,
    label: e.label,
    href: e.href,
    isActive: e.isActive,
    isCollapsed: n,
    "data-testid": `${e.testId}-pinned`,
    onClick: e.onNavigate
   }), !n && (0, t.jsx)(I.f, {
    caption: r("unpin"),
    children: (0, t.jsx)(S.f, {
     variant: "tertiarySubtle",
     size: "xs",
     className: "absolute top-1 right-1 z-20 opacity-0 focus-visible:opacity-100 group-hover/pinned:opacity-100",
     "aria-label": r("unpinItem", {
      label: e.label
     }),
     "data-testid": `${e.testId}-unpin`,
     onKeyDown: e => e.stopPropagation(),
     onClick: () => i(e),
     children: (0, t.jsx)(ta.f, {})
    })
   })]
  })
 }
 var tr = e.i(693646);
 let ts = new Set([`/${K.H.HOME}`, K.H.MY_NOTES, `/${K.H.ALL_CONVERSATION}`, `/${K.H.SHARED_CONVERSATION}`, `/${K.H.DELETED_CONVERSATION}`]);

 function tl({
  recorderCeilingRef: e,
  isNavHovered: n
 }) {
  let i = (0, d.r)("clean-left-nav"),
   o = (0, l.f)(),
   f = (0, c.usePathname)(),
   m = (0, V.F)(),
   {
    hideModal: x
   } = (0, en.C)(),
   {
    expanded: h
   } = (0, _.f)(),
   {
    isInline: g,
    breakpoint: b
   } = (0, j.f)(),
   y = (0, ea.f)(),
   N = (0, Z.k)(),
   er = (0, Q.f)(),
   es = (0, J.f)(),
   el = (0, s.F)(X.W),
   eo = (0, s.F)(X.j),
   ec = (0, s.y)(k.l),
   ed = () => {
    f !== `/${K.H.OTTER_CHAT}` && el(void 0)
   },
   eu = (0, q.f)("ai_chat_2.0_experiment"),
   ep = (0, q.f)("ai_chat_2.0_experiment_new_user"),
   ef = (0, q.f)("chat_sandbox_agent"),
   em = (0, q.f)("ai_task_experiment"),
   ex = (0, q.f)("chat_artifact_experiment"),
   {
    data: eh
   } = (0, W.f)((0, et.G)()),
   {
    data: eg
   } = (0, W.f)((0, ee.f)()),
   ev = eg?.is_eligible_for_post_purchase_activation ?? !1,
   eb = (0, q.g)("people_tags_rollout", "enabled"),
   ey = eh?.user?.company_tags_left_nav_entry_enabled === !0 || eb,
   [ej, e_] = (0, u.useState)(!1),
   eN = e => {
    e && !ej && (0, r.z)("General_ItemSelectorOpen", {
     UIElementID: "NavigationListDropdown",
     Screen: "sideNav"
    }), e_(e)
   },
   ek = (0, T.f)({
    open: ej,
    onOpenChange: eN
   });
  (0, p.f)(() => e_(!1), ej);
  let ew = (0, u.useRef)(null),
   eC = (0, u.useRef)(null),
   [eE, eS] = (0, u.useState)(!1),
   {
    maskStyle: eI,
    scrollRef: eT
   } = (0, Y.f)(ew, [h], 12),
   eP = g && !h,
   eA = `${g}:${h}`,
   [ez, eD] = (0, u.useState)(eA);
  ez !== eA && (eD(eA), e_(!1));
  let eL = "mobile" === b ? {
   side: "bottom",
   align: "end",
   sideOffset: 4
  } : {
   side: "right",
   align: "start",
   alignOffset: C.C,
   sideOffset: eP ? 10 : 12
  };
  (0, u.useLayoutEffect)(() => {
   let e = ew.current,
    t = e?.scrollTop;
   if (!eP || !e || !t || (e.scrollTop = 0, o)) return;
   let a = eC.current?.animate([{
    transform: `translateY(${-t}px)`
   }, {
    transform: "none"
   }], {
    duration: w.L,
    easing: v.W
   });
   return () => a?.cancel()
  }, [eP, o]);
  let eR = h ? "wide" : "slim",
   eU = ts.has(f),
   e$ = f === `/${K.H.OTTER_CHAT}` || f.startsWith(`/${K.H.OTTER_CHAT}/`),
   eG = [{
    id: "integrations",
    enabled: !0,
    href: K.H.SETTINGS_INTEGRATIONS,
    icon: (0, t.jsx)(P.f, {
     size: 20
    }),
    label: i("integrations"),
    testId: "clean-nav-integrations",
    trackingId: "navBarApps",
    navigateEvent: "Navigate_Apps"
   }, {
    id: "explore",
    enabled: ev,
    href: `/${K.v}`,
    icon: (0, t.jsx)(O.f, {
     size: 20
    }),
    label: i("explore"),
    testId: "clean-nav-explore",
    trackingId: "navBarExplore",
    navigateEvent: "Navigate_Explore"
   }, {
    id: "dictation",
    enabled: es,
    href: `/${K.H.DICTATION}`,
    icon: (0, t.jsx)(H.f, {
     size: 20
    }),
    label: i("dictation"),
    testId: "clean-nav-dictation"
   }, {
    id: "pages",
    enabled: N,
    href: `/${K.H.PAGES}`,
    icon: (0, t.jsx)(U.f, {
     size: 20
    }),
    label: i("pages"),
    testId: "clean-nav-more-pages",
    trackingId: "navBarPages"
   }, {
    id: "automations",
    enabled: er,
    href: `/${K.H.AUTOMATIONS}`,
    icon: (0, t.jsx)(z.f, {
     size: 20
    }),
    label: i("automations"),
    testId: "clean-nav-more-automations",
    trackingId: "navBarAutomations"
   }, {
    id: "tasks",
    enabled: ef && em,
    href: `/${K.H.TASKS}`,
    icon: (0, t.jsx)(z.f, {
     size: 20
    }),
    label: i("tasks"),
    testId: "clean-nav-more-tasks",
    trackingId: "navBarTasks"
   }, {
    id: "artifacts",
    enabled: ef && ex,
    href: `/${K.H.ARTIFACTS}`,
    icon: (0, t.jsx)(M.f, {
     size: 20
    }),
    label: i("artifacts"),
    testId: "clean-nav-more-artifacts",
    trackingId: "navBarArtifacts"
   }, {
    id: "companies",
    enabled: ey,
    href: K.H.VIEW_COMPANY,
    icon: (0, t.jsx)(D.f, {
     size: 20
    }),
    label: i("companies"),
    clearsMsgContext: !0,
    testId: "clean-nav-more-companies",
    trackingId: "navBarCompanies"
   }, {
    id: "people",
    enabled: eb,
    href: K.H.VIEW_PERSON,
    icon: (0, t.jsx)(B.f, {
     size: 20
    }),
    label: i("people"),
    clearsMsgContext: !0,
    testId: "clean-nav-more-people",
    trackingId: "navBarPeople"
   }].filter(e => e.enabled).map(e => ({
    ...e,
    isActive: f === e.href || f.startsWith(`${e.href}/`),
    onNavigate: () => {
     e.navigateEvent ? (0, r.z)(e.navigateEvent, {
      UIElementID: e.trackingId,
      NavBarState: eR
     }) : e.trackingId && (0, r.z)("General_ButtonAction", {
      UIElementID: e.trackingId,
      Screen: "sideNav"
     }), x(), ed(), e.clearsMsgContext && eo([])
    }
   })),
   {
    pinnedIds: eB,
    isLoaded: eH,
    savePinnedIds: eK
   } = (0, ei.S)(ei.I.filter(e => eG.some(t => t.id === e))),
   eq = eB.flatMap(e => eG.find(t => t.id === e) ?? []),
   eQ = eG.filter(e => !eB.includes(e.id)),
   eY = eQ.some(e => e.isActive),
   eV = eB.length >= ei.c,
   eJ = (e, t) => {
    if (!eH || t && eV) return;
    let a = t ? [...eB, e.id] : eB.filter(t => t !== e.id);
    t && 1 === eQ.length && e_(!1), eK(a, () => {
     e.trackingId && (0, r.z)("General_ButtonAction", {
      UIElementID: e.trackingId,
      ControlEnabled: t,
      Count: a.length,
      Screen: "sideNav"
     })
    })
   };
  return (0, t.jsxs)("div", {
   className: (0, a.P)("flex min-h-0 flex-1 flex-col gap-6 pt-4 transition-[padding] ease-out", o ? "duration-0" : "duration-slow", eP ? "pl-2.5 pr-1.5" : "pl-2.5 pr-2"),
   children: [(0, t.jsx)(e8, {
    isCollapsed: eP
   }), (0, t.jsxs)("div", {
    ref: e,
    className: "relative flex min-h-0 flex-1 flex-col",
    "data-adhoc-player-ceiling": !0,
    children: [(0, t.jsx)("div", {
     ref: eT,
     style: eI,
     onScroll: e => eS(e.currentTarget.scrollTop >= 32),
     className: (0, a.P)("min-h-0 flex-1 overflow-y-auto overflow-x-hidden clean-scrollbar", eP ? "pr-1.5 -mr-1.5" : "pr-2 -mr-2"),
     children: (0, t.jsxs)("div", {
      ref: eC,
      className: "flex flex-col gap-4",
      style: ec ? {
       paddingBottom: ec.bottom - ec.top + tr.E
      } : void 0,
      children: [(0, t.jsxs)("div", {
       className: "flex flex-col gap-0.5",
       children: [(0, t.jsx)(eM, {
        icon: (0, t.jsx)($.f, {
         size: 20
        }),
        label: i("home"),
        href: `/${K.H.HOME}`,
        isActive: eU,
        isCollapsed: eP,
        "data-testid": "clean-nav-home",
        onClick: () => {
         x(), ed(), (0, r.z)("Navigate_Home", {
          UIElementID: "navBarHome",
          NavBarState: eR
         })
        }
       }, "home"), y && (0, t.jsx)(eM, {
        icon: (0, t.jsx)(L.f, {
         size: 20
        }),
        label: eu || ep ? i("aiChat") : i("otterAIChat"),
        href: `/${K.H.OTTER_CHAT}`,
        isActive: e$,
        isCollapsed: eP,
        "data-testid": "clean-nav-otter-chat",
        onClick: () => {
         x(), el(void 0), (0, r.z)("Navigate_Chat", {
          UIElementID: "navBarChat",
          NavBarState: eR
         })
        }
       }, "chat"), (0, t.jsx)(tn, {
        items: eq,
        isCollapsed: eP,
        onUnpin: e => eJ(e, !1),
        onReorder: e => {
         if (!eH) return;
         let t = 0;
         eK(eB.map(a => e.includes(a) ? e[t++] : a))
        }
       }), eQ.length > 0 && (0, t.jsxs)(E.S, {
        open: ej,
        onOpenChange: eN,
        modal: !1,
        children: [(0, t.jsx)(E.P, {
         asChild: !0,
         ...ek.trigger,
         children: (0, t.jsx)("button", {
          type: "button",
          className: eO,
          "aria-label": eP ? i("more") : void 0,
          "data-testid": "clean-nav-more",
          children: (0, t.jsx)(eF, {
           icon: (0, t.jsx)(F.f, {
            size: 20
           }),
           label: i("more"),
           isActive: eY,
           isCollapsed: eP,
           trailing: (0, t.jsx)(R.f, {
            size: 20,
            className: "text-clean-muted-foreground"
           })
          })
         })
        }), (0, t.jsx)(E.c, {
         children: (0, t.jsx)(E.b, {
          ...eL,
          "data-testid": "clean-nav-more-menu",
          ...ek.content,
          children: eQ.map(e => (0, t.jsx)(E.h, {
           href: e.href,
           icon: e.icon,
           className: "group/more-row",
           trailing: eH && (0, t.jsx)(I.f, {
            caption: eV ? i("pinLimit", {
             count: ei.c
            }) : i("pin"),
            children: (0, t.jsx)(S.f, {
             variant: "tertiarySubtle",
             size: "xs",
             tabIndex: -1,
             "aria-disabled": eV || void 0,
             className: "-mr-1 aria-disabled:cursor-default aria-disabled:!text-state-disabled opacity-0 group-hover/more-row:opacity-100 group-data-[highlighted]/more-row:opacity-100",
             "aria-label": i("pinItem", {
              label: e.label
             }),
             "data-testid": `${e.testId}-pin`,
             onClick: t => {
              t.preventDefault(), t.stopPropagation(), eJ(e, !0)
             },
             children: (0, t.jsx)(G.f, {})
            })
           }),
           "aria-keyshortcuts": eH ? "Shift+Enter" : void 0,
           onKeyDown: t => {
            eH && "Enter" === t.key && t.shiftKey && (t.preventDefault(), eV || (e_(!1), eJ(e, !0)))
           },
           onSelect: () => {
            e.onNavigate(), m(e.href)
           },
           "aria-current": f === e.href ? "page" : void 0,
           "data-testid": e.testId,
           children: e.label
          }, e.href))
         })
        })]
       })]
      }), (0, t.jsxs)("div", {
       className: (0, a.P)("flex flex-col transition-[gap] ease-out", o ? "duration-0" : "duration-slow", eP ? "gap-0.5" : "gap-2"),
       children: [(0, t.jsx)(e7, {
        isCollapsed: eP,
        showPeople: eb,
        showCompanies: ey
       }), (0, t.jsx)(eW, {
        isCollapsed: eP
       })]
      })]
     })
    }), !eP && (0, t.jsx)(I.f, {
     caption: i("backToTop"),
     children: (0, t.jsx)(S.f, {
      className: (0, a.P)("absolute top-2 left-1/2 -translate-x-1/2 shadow-md transition-opacity duration-200 ease-out-strong hover:bg-clean-secondary", eE && n ? "opacity-100" : "pointer-events-none opacity-0", eE && "focus-visible:pointer-events-auto focus-visible:opacity-100"),
      tabIndex: eE ? void 0 : -1,
      "aria-hidden": !eE || void 0,
      shape: "circle",
      variant: "outlineSurface",
      "aria-label": i("backToTop"),
      "data-testid": "clean-nav-back-to-top",
      onClick: () => ew.current?.scrollTo({
       top: 0,
       behavior: o ? "instant" : "smooth"
      }),
      children: (0, t.jsx)(A.f, {})
     })
    })]
   })]
  })
 }
 var to = e.i(273289),
  tc = e.i(19855),
  tc = tc,
  td = e.i(441597),
  tu = e.i(144499),
  tp = e.i(988871),
  tf = e.i(882662);

 function tm({
  open: e,
  transformOrigin: a,
  className: n,
  style: i,
  onExitComplete: r,
  children: s,
  ...o
 }) {
  let c = (0, l.f)();
  return (0, t.jsx)(td.f, {
   initial: !1,
   onExitComplete: r,
   children: e && (0, t.jsx)(tu.f.div, {
    className: n,
    style: {
     transformOrigin: a,
     ...i
    },
    ...c ? {
     initial: {
      opacity: 0
     },
     animate: {
      opacity: 1
     },
     exit: {
      opacity: 0
     },
     transition: {
      duration: tf.O.fast,
      ease: tf._
     }
    } : {
     initial: {
      opacity: 0,
      scale: .96,
      y: 4
     },
     animate: {
      opacity: 1,
      scale: 1,
      y: 0
     },
     exit: {
      opacity: 0,
      scale: .96,
      y: 4
     },
     transition: {
      duration: tf.O.base,
      ease: tf._
     }
    },
    ...o,
    children: s
   })
  })
 }
 var tx = e.i(348855),
  th = e.i(131951),
  tg = e.i(735001);
 e.i(167058);
 var tv = e.i(120939),
  tb = e.i(949946),
  ty = e.i(565729),
  tj = e.i(926210),
  tj = tj,
  t_ = e.i(287557),
  tN = e.i(462037),
  tk = e.i(75284),
  tw = e.i(503929),
  tw = tw,
  tC = e.i(725538),
  tE = e.i(286132),
  tS = e.i(789803),
  tS = tS,
  tI = e.i(519393),
  tT = e.i(209881),
  tP = e.i(215435),
  tA = e.i(337602),
  tz = e.i(536142);
 e.i(132248);
 var tD = e.i(854208),
  tL = e.i(730567),
  tR = e.i(761516),
  tO = e.i(215083),
  tF = e.i(929089),
  tM = e.i(186955),
  tU = e.i(743354),
  t$ = e.i(487716),
  tG = e.i(967847);
 let tB = {
  importFile: "import_file",
  downloadDesktopApp: "download_desktop_app",
  connectZoom: "connect_zoom",
  connectCalendar: "connect_calendar",
  sampleSpeech: "sample_speech",
  recordingTutorial: "recording_tutorial"
 };

 function tH() {
  let e = (0, tR.M)(),
   {
    data: t
   } = (0, W.f)((0, tF.f)()),
   {
    isTutorialCompleted: a
   } = (0, tU.f)(),
   n = (0, tO.f)(),
   {
    workspace: i
   } = (0, eT.f)(),
   {
    isApplicationVisible: r,
    isLoading: s
   } = (0, t$.f)(),
   l = t?.user.domain_category ?? "unknown",
   o = t?.user.speech_otid ?? null,
   c = (0, tM.a)(function({
    domain: e,
    speechOtid: t,
    isManualImportBlocked: a,
    hideZoom: n,
    zoomConnected: i,
    hasZoomMeetings: r,
    isCalendarConnected: s,
    isTutorialCompleted: l
   }) {
    let o = e => t ? {
      id: "sampleSpeech",
      titleKey: tG.m.SAMPLE_SPEECH,
      stepNumber: 3,
      completed: !!l("sample_speech")
     } : {
      id: "recordingTutorial",
      titleKey: e,
      stepNumber: 3,
      completed: !!l("recording_v2")
     },
     c = {
      id: "downloadDesktopApp",
      titleKey: tG.m.DOWNLOAD_DESKTOP_APP,
      stepNumber: 2,
      completed: !!l("get_started_download_desktop_app")
     };
    if ((0, tG.z)(e)) {
     let t = tG.k[e];
     return [...a ? [] : [{
      id: "importFile",
      titleKey: t.importFile,
      stepNumber: 1,
      completed: !!l("get_started_import_file")
     }], c, o(t.recording)]
    }
    let d = !n && !l("get_started_get_chrome_ext") && !l("get_started_download_desktop_app") && (!!l("get_started_connect_zoom") || !1 === i && !0 === r);
    return [{
     id: "connectCalendar",
     titleKey: tG.m.CONNECT_CALENDAR_WORK_DOMAIN,
     stepNumber: 1,
     completed: s || !!l("get_started_connect_calendar") || !!l("agenda_basicpro") || !!l("agenda_unified_tooltip")
    }, d ? {
     id: "connectZoom",
     titleKey: tG.m.CONNECT_ZOOM,
     stepNumber: 2,
     completed: !!l("get_started_connect_zoom")
    } : c, o(tG.m.RECORDING_TUTORIAL_WORK_DOMAIN)]
   }({
    domain: l,
    speechOtid: o,
    isManualImportBlocked: i?.settings?.disable_manual_import === !0,
    hideZoom: !s && !r("zoom"),
    zoomConnected: t?.user.zoom_connected,
    hasZoomMeetings: t?.user.has_zoom_meetings,
    isCalendarConnected: n,
    isTutorialCompleted: a
   }), t?.step_order, e => tB[e.id]).map((e, t) => ({
    ...e,
    stepNumber: t + 1
   })),
   d = !(e.isTutorialsLoading || e.isWorkspaceLoading || e.isGetStartedDataLoading) && c.length > 0 && (0, tR.A)({
    ...e,
    isPermDismissed: !1,
    isBehaviorActionsUser: !1,
    hasNoBehaviorActionsToShow: !1
   }) ? e.isPermDismissed ? "removed" : "active" : "hidden";
  return {
   steps: c,
   domain: l,
   speechOtid: o,
   status: d,
   isComplete: c.every(e => e.completed)
  }
 }
 var tW = e.i(157186),
  tK = e.i(500433),
  tq = e.i(378215),
  tQ = e.i(556778),
  tY = e.i(335387);
 let tV = "flex min-h-8 w-full items-center gap-2 rounded-md px-2 py-1 text-left text-sm font-normal leading-5 text-clean-foreground hover:bg-clean-interaction-hover",
  tJ = "min-w-0 flex-1 truncate";

 function tZ() {
  return (0, t.jsx)("div", {
   className: "my-1 h-px bg-clean-border"
  })
 }

 function tX({
  href: e,
  target: a,
  icon: n,
  children: i,
  onClick: r,
  ...s
 }) {
  return (0, t.jsxs)(o.default, {
   href: e,
   target: a,
   className: tV,
   onClick: r,
   ...s,
   children: [n, (0, t.jsx)("span", {
    className: tJ,
    children: i
   })]
  })
 }

 function t0({
  icon: e,
  label: n,
  ...i
 }) {
  let r = (0, u.useId)();
  return (0, t.jsxs)("label", {
   htmlFor: r,
   className: (0, a.P)(tV, "cursor-pointer"),
   children: [e, (0, t.jsx)("span", {
    className: tJ,
    children: n
   }), (0, t.jsx)(tY.f, {
    id: r,
    variant: "clean",
    ...i
   })]
  })
 }

 function t1({
  isAgentBuilderEnabled: e,
  showReferAndEarn: a,
  helpCenterURL: n,
  onClose: i,
  onRecorderLogoutIntegration: s,
  logout: l
 }) {
  let o = (0, d.r)("left-nav.globalMenu"),
   c = (0, tA.useConfig)("MAC_DESKTOP_DOWNLOAD_URL"),
   u = (0, tA.useConfig)("WINDOWS_DESKTOP_DOWNLOAD_URL"),
   p = (0, eQ.t)() ? u : c;
  return (0, t.jsxs)(t.Fragment, {
   children: [e && (0, t.jsxs)("a", {
    href: K.H.AGENT_BUILDER,
    className: tV,
    "data-testid": "global-menu-agent-builder",
    onClick: e => {
     (0, tK.f)() && e.preventDefault(), i()
    },
    children: [(0, t.jsx)(tj.f, {
     size: 20
    }), (0, t.jsx)("span", {
     className: tJ,
     children: o("agentBuilder")
    })]
   }), e && (0, t.jsx)(tZ, {}), (0, t.jsx)(t5, {
    onClose: i
   }), (0, t.jsx)(t8, {}), (0, t.jsx)(tX, {
    href: "/setting/share-notes",
    "data-testid": "global-menu-account-settings",
    onClick: i,
    icon: (0, t.jsx)(tE.f, {
     size: 20
    }),
    children: o("settings")
   }), a && (0, t.jsx)(tX, {
    href: "/inviting",
    "data-testid": "global-menu-refer-earn",
    onClick: () => {
     (0, r.z)("General_ButtonAction", {
      UIInteractionType: tP.iJ.primaryActivate,
      UIElementID: "referral"
     }), i()
    },
    icon: (0, t.jsx)(tN.f, {
     size: 20
    }),
    children: o("referAndEarn")
   }), (0, t.jsx)(t2, {
    onClose: i
   }), (0, t.jsx)(tX, {
    href: "https://help.otter.ai/hc",
    target: "_blank",
    "data-testid": "global-menu-help-center",
    onClick: () => {
     (0, r.z)((0, tP.VY)({
      UIInteractionType: tP.iJ.primaryActivate,
      UIElementID: tP.vw.leftNavHelpCenter
     })), i()
    },
    icon: (0, t.jsx)(tC.f, {
     size: 20
    }),
    children: o("helpCenter")
   }), (0, t.jsx)(tX, {
    href: n(),
    target: "_blank",
    "data-testid": "global-menu-contact-support",
    onClick: () => {
     (0, r.z)((0, tP.VY)({
      UIInteractionType: tP.iJ.primaryActivate,
      UIElementID: tP.vw.leftNavContactSupport
     })), i()
    },
    icon: (0, t.jsx)(tT.f, {
     size: 20
    }),
    children: o("contactSupport")
   }), (0, t.jsxs)("button", {
    type: "button",
    className: tV,
    "data-testid": "global-menu-logout",
    onClick: async () => {
     (0, r.z)((0, tP.VY)({
      UIInteractionType: tP.iJ.primaryActivate,
      UIElementID: tP.vw.leftNavLogout
     })), await s() && (i(), (0, tQ.f)({
      screen: tP.Uc.sideNav,
      reason: tP.En.userInitiated
     }), (0, r.B)(), l())
    },
    children: [(0, t.jsx)(tk.f, {
     size: 20
    }), (0, t.jsx)("span", {
     className: tJ,
     children: o("logout")
    })]
   }), (0, t.jsx)(tZ, {}), (0, t.jsx)(tX, {
    href: "https://otter.ai/integrations/mobile?utm_medium=downloadmobileapp&utm_source=usermenu",
    target: "_blank",
    "data-testid": "global-menu-download-mobile-app",
    onClick: () => {
     (0, r.z)("General_ButtonAction", {
      UIInteractionType: tP.iJ.primaryActivate,
      UIElementID: "userMenuDownloadMobile"
     }), i()
    },
    icon: (0, t.jsx)(tS.f, {
     size: 20
    }),
    children: o("getMobileApp")
   }), (0, t.jsx)(tX, {
    href: `${p??tz.A}?utm_medium=downloaddesktopapp&utm_source=usermenu`,
    target: "_blank",
    "data-testid": "global-menu-download-desktop-app",
    onClick: e => {
     (0, r.z)("General_ButtonAction", {
      UIInteractionType: tP.iJ.primaryActivate,
      UIElementID: "downloadDesktopApp",
      SourceType: "cleanLeftNavAccountMenu"
     }), (0, tq.X)();
     let t = (0, tq.Y)();
     t && (e.preventDefault(), (0, y.L)(e => e.open(t, "_blank"))), i()
    },
    icon: (0, t.jsx)(t_.f, {
     size: 20
    }),
    children: o("getDesktopApp")
   })]
  })
 }

 function t2({
  onClose: e
 }) {
  let a = (0, d.r)("left-nav.globalMenu"),
   {
    status: n,
    isComplete: i
   } = tH(),
   {
    updateTutorial: s
   } = (0, tU.f)();
  return "removed" !== n || i ? null : (0, t.jsx)(tX, {
   href: "/home",
   "data-testid": "global-menu-show-get-started",
   onClick: () => {
    (0, r.z)((0, tP.VY)({
     UIInteractionType: tP.iJ.primaryActivate,
     UIElementID: tP.vw.leftNavShowGetStarted
    })), s("get_started_perm_dismissed", {
     completed: !1
    }), e()
   },
   icon: (0, t.jsx)(tw.f, {
    size: 20
   }),
   children: a("showGetStarted")
  })
 }

 function t5({
  onClose: e
 }) {
  let a = (0, d.r)("left-nav.common"),
   n = (0, d.r)("left-nav.globalMenu"),
   [i, r] = (0, u.useState)(!1),
   {
    effectiveEnabled: s,
    setOverride: l
   } = (0, tD.f)({
    isCohortEnabled: !0
   });
  return (0, tL.f)() ? null : (0, t.jsx)(t0, {
   icon: (0, t.jsx)(tI.f, {
    size: 20,
    "aria-hidden": !0
   }),
   label: n("newOtterLayout"),
   "data-testid": "clean-ui-ux-toggle",
   "aria-label": s ? a("cleanUiOnTooltip") : a("cleanUiOffTooltip"),
   disabled: i,
   checked: s,
   onCheckedChange: n => {
    if (i) return;
    r(!0);
    let s = l(n ? "enabled" : "disabled", "accountMenu"),
     o = n ? a("cleanUiTurnedOnToast") : a("cleanUiTurnedOffToast");
    (0, em.a)((0, t.jsx)(ej.r, {
     description: o,
     altText: o
    })), (0, y.L)(e => {
     e.setTimeout(() => void s.finally(() => e.location.reload()), 1e3)
    }), e()
   }
  })
 }

 function t8() {
  let e = (0, d.r)("left-nav.globalMenu"),
   {
    Icon: a,
    isDark: n,
    isExperimentEnabled: i,
    label: r,
    setTheme: s
   } = (0, tW.f)();
  return i ? (0, t.jsx)(t0, {
   icon: (0, t.jsx)(a, {
    size: 20,
    "aria-hidden": !0
   }),
   label: e("darkMode"),
   "data-testid": "dark-mode-menu-toggle",
   "aria-label": r,
   checked: n,
   onCheckedChange: e => s(e ? "dark" : "light", "accountMenu")
  }) : null
 }
 var t4 = e.i(540391);
 e.i(655227);
 var t6 = e.i(864689),
  t9 = e.i(408491),
  t3 = e.i(593225),
  t7 = e.i(812632),
  ae = e.i(36240),
  at = e.i(807780),
  aa = e.i(149162);

 function an({
  referralEnabled: e,
  domainLabel: t,
  planType: a
 }) {
  let n = a === aa.g.FREE;
  return e && ("personal" === t || "edu" === t) && n
 }

 function ai({
  name: e,
  planType: a,
  memberCount: n,
  actionHref: i,
  actionTestId: r,
  actionLabelTestId: s,
  actionLabel: l,
  onAction: c,
  cardTestId: u,
  nameTestId: p
 }) {
  let f = (0, d.r)("left-nav.globalMenu");
  return (0, t.jsxs)("div", {
   className: "mt-1 rounded-md border border-clean-border bg-clean-secondary p-[13px]",
   "data-testid": u,
   children: [(0, t.jsxs)("div", {
    className: "flex flex-col pb-2",
    children: [(0, t.jsx)("span", {
     className: "truncate text-sm font-semibold leading-5 text-clean-foreground",
     "data-testid": p,
     children: e
    }), (0, t.jsxs)("span", {
     className: "truncate text-xs leading-4 text-clean-secondary-foreground",
     children: [a, " • ", n, " ", f("workspace.members", {
      count: n
     })]
    })]
   }), (0, t.jsx)(o.default, {
    href: i,
    "data-testid": r,
    onClick: c,
    className: "flex h-8 w-full items-center justify-center rounded-clean border border-clean-border bg-clean-background px-2 py-1.5 text-sm font-semibold text-clean-foreground hover:bg-clean-interaction-hover",
    children: (0, t.jsx)("span", {
     "data-testid": s,
     children: l
    })
   })]
  })
 }

 function ar({
  onClose: e,
  user: a
 }) {
  let n = (0, d.r)("left-nav.globalMenu"),
   {
    data: i
   } = (0, W.f)((0, et.G)()),
   s = i ?? a,
   {
    data: l
   } = (0, W.f)((0, tb.f)({
    email: s?.email || ""
   })),
   {
    data: o
   } = (0, W.f)((0, ty.f)()),
   {
    workspace: c,
    adminStatus: p
   } = (0, eT.f)(),
   {
    onRecorderLogoutIntegration: f
   } = (0, tv.useRecordingLogoutIntegration)(),
   m = function() {
    let {
     markManualLogout: e,
     setIsLoggedInElectron: t
    } = (0, t4.f)(), {
     mutate: a
    } = (0, ek.f)({
     mutationFn: async () => (await (0, eN.NE)({
      body: {
       os: (0, t7.u)(),
       device_uuid: (0, ae.j)()
      },
      throwOnError: !0
     })).data,
     onSuccess: async () => {
      for (let a of (await e(), t(!1), (0, eG.G)("PartialLoginState", !0), (0, eG.G)("getStartedPopup", !0), t3.j))(0, eG.G)(a, !0);
      (0, t6.u)(), (0, at.x)(), (0, y.L)(e => {
       e.location.href = "/signin"
      })
     },
     onError: e => {
      (0, t9.$)("clean-left-nav-account-menu").error({
       eventName: "CleanLeftNav_LogoutFailed",
       attributes: {
        ErrorMessage: e instanceof Error ? e.message : String(e)
       }
      })
     }
    });
    return a
   }(),
   x = (0, q.g)("left_nav_referral", "treatment"),
   h = (0, q.g)("agent_builder", "enabled"),
   g = s?.email,
   v = o?.plan_type,
   b = !!c,
   j = s?.user?.pending_invitations?.slice(0, 3) ?? [],
   _ = j.length > 0,
   N = !an({
    referralEnabled: x,
    domainLabel: l?.domain_label,
    planType: v
   }),
   k = (0, u.useCallback)(() => (function({
    email: e,
    planType: t,
    dateJoined: a
   }) {
    let n = new URL("https://help.otter.ai/hc/en-us/requests/new");
    return n.searchParams.set("tf_anonymous_requester_email", e ?? ""), n.searchParams.set("tf_360037313674", t ?? ""), n.searchParams.set("tf_12298874755735", a?.split(" ")[0] ?? ""), n.searchParams.set(aa.w, aa._.WEB), n.toString()
   })({
    email: g,
    planType: v,
    dateJoined: s?.user?.date_joined
   }), [s?.user?.date_joined, g, v]);
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(t1, {
    isAgentBuilderEnabled: !!h,
    showReferAndEarn: N,
    helpCenterURL: k,
    onClose: e,
    onRecorderLogoutIntegration: f,
    logout: m
   }), b && (0, t.jsx)(ai, {
    name: c?.name,
    planType: function(e, t) {
     switch (e) {
      case aa.g.ENTERPRISE:
       return t("plans.otterEnterprise");
      case aa.g.TEAM:
       return t("plans.otterBusiness");
      case aa.g.PREMIUM:
       return t("plans.pro");
      case aa.g.PREMIUM_TRIAL:
       return t("plans.proTrial");
      case aa.g.REWARD:
       return t("plans.proLite");
      default:
       return t("plans.basic")
     }
    }(v, n),
    memberCount: c?.members?.length ?? 0,
    actionHref: K.H.TEAM_PROFILE,
    actionTestId: "manage-view-workspace",
    actionLabelTestId: "manage-view-workspace-button",
    actionLabel: p?.isAdmin ? n("workspace.manageWorkspace") : n("workspace.viewWorkspace"),
    onAction: () => {
     (0, r.z)("General_ButtonAction", {
      UIElementID: "workspaceMenuManageTeam",
      UIInteractionType: "primaryActivate",
      Screen: "sideNav"
     }), e()
    },
    cardTestId: "global-menu-manage-workspace",
    nameTestId: "workspace-name"
   }), _ && !b && j.map(a => (0, t.jsx)(ai, {
    name: a.name,
    planType: function(e, t) {
     switch (e) {
      case "business":
       return t("plans.otterBusiness");
      case "pro":
       return t("plans.otterPro");
      case "basic":
       return t("plans.otterBasic");
      default:
       return t("plans.unknown")
     }
    }(a.workspace_type, n),
    memberCount: a.member_count ?? 0,
    actionHref: K.H.TEAM_PROFILE,
    actionTestId: "join-workspace-manage-view",
    actionLabelTestId: "join-workspace-button",
    actionLabel: n("workspace.join"),
    onAction: () => {
     (0, r.z)("General_ButtonAction", {
      UIElementID: "workspaceMenuManageTeam",
      UIInteractionType: "primaryActivate",
      Screen: "sideNav"
     }), e()
    }
   }, a.id))]
  })
 }
 var as = e.i(79466),
  as = as,
  al = e.i(348629),
  ao = e.i(610387),
  ac = e.i(415243),
  ad = e.i(970738),
  au = e.i(24976),
  ap = e.i(998028),
  af = e.i(658839);
 let am = ["#007AFF", "#A550A7", "#F74F9E", "#FF5257", "#61BA47", "#FFC700"];

 function ax() {
  let e = tH(),
   a = (0, af.p)();
  return (0, t.jsx)(td.f, {
   initial: !1,
   children: "active" === e.status && (0, t.jsx)(tu.f.section, {
    initial: {
     height: 0,
     opacity: 0
    },
    animate: {
     height: "auto",
     opacity: 1
    },
    exit: {
     height: 0,
     opacity: 0
    },
    transition: (0, tf.y)(a, tf.O.base),
    className: "overflow-hidden pb-2",
    "data-testid": "clean-get-started-card",
    children: (0, t.jsx)(ah, {
     getStarted: e
    })
   }, "clean-get-started")
  })
 }

 function ah({
  getStarted: {
   steps: n,
   domain: i,
   speechOtid: l,
   isComplete: o
  }
 }) {
  let c = (0, d.r)("clean-left-nav.getStarted"),
   p = (0, d.r)("get-started"),
   f = (0, d.r)("get-started.checklist"),
   {
    updateTutorial: m
   } = (0, tU.f)(),
   {
    showModal: x
   } = (0, en.i)(ad.f),
   {
    openZoomAuthorizationPage: h
   } = (0, ao.f)(),
   {
    requestRecordingConfirmation: g
   } = (0, ap.f)(),
   {
    startTutorial: v
   } = (0, au.f)(),
   b = (0, s.F)(ac.n),
   [j, _] = (0, s.q)(k.X),
   N = (0, tf.y)((0, af.p)(), tf.O.base),
   w = (0, tA.useConfig)("MAC_DESKTOP_DOWNLOAD_URL"),
   C = (0, tA.useConfig)("WINDOWS_DESKTOP_DOWNLOAD_URL"),
   T = n.filter(e => e.completed).length,
   P = T / n.length,
   A = (0, u.useRef)(null),
   z = o && !j;
  (0, u.useEffect)(() => {
   let t;
   z && A.current && (t = A.current.getBoundingClientRect(), e.A(539240).then(({
    default: e
   }) => (0, y.L)(a => {
    e({
     particleCount: 150,
     spread: 160,
     startVelocity: 35,
     gravity: .9,
     ticks: 220,
     scalar: 1.4,
     shapes: ["square"],
     colors: am,
     disableForReducedMotion: !0,
     origin: {
      x: (t.left + t.width / 2) / a.innerWidth,
      y: (t.top + t.height / 2) / a.innerHeight
     }
    })
   })))
  }, [z]);
  let D = {
    importFile: () => {
     x(ad.f), m("get_started_import_file", {
      completed: !0
     })
    },
    connectZoom: () => {
     (0, r.z)((0, tP.Cm)({
      Screen: "getStarted",
      ThirdPartyService: "zoom",
      ThirdPartyServiceCategory: "videoMeeting",
      ThirdPartyServiceOperation: "connect"
     })), h(), m("get_started_connect_zoom", {
      completed: !0
     })
    },
    downloadDesktopApp: () => {
     m("get_started_download_desktop_app", {
      completed: !0
     }), (0, eQ.G)() ? (0, y.L)(e => e.open(tz.A, "_blank")) : (0, tq.D)(tP.Uc.sideNav, {
      mac: w,
      windows: C,
      sourceType: "cleanGetStartedCard"
     })
    },
    connectCalendar: () => {
     b({
      stage: "connect"
     }), v("connect_your_calendar_v2")
    },
    sampleSpeech: () => {
     l && (0, y.L)(e => {
      e.location.href = `/u/${l}`
     })
    },
    recordingTutorial: () => v("recording_v2")
   },
   L = async e => {
    e.completed || ("recordingTutorial" !== e.id || await g()) && ((0, tM.y)(f(e.titleKey), e.stepNumber, i), await D[e.id]())
   }, R = (0, u.useRef)(!1), O = (0, u.useRef)(!1), M = () => {
    R.current || (R.current = !0, o && !O.current && (O.current = !0, (0, r.z)((0, tP.kj)({
     CompletedStepNames: n.map(e => f(e.titleKey)),
     EmailDomainType: i
    }))), m("get_started_perm_dismissed", {
     completed: !0
    }).catch(() => {
     R.current = !1
    }))
   }, U = (0, u.useEffectEvent)(M);
  (0, u.useEffect)(() => {
   let e;
   if (!o) return;
   _(!1);
   let t = () => {
    clearTimeout(e), "visible" === document.visibilityState && (e = setTimeout(() => U(), 4e3))
   };
   return t(), document.addEventListener("visibilitychange", t), () => {
    clearTimeout(e), document.removeEventListener("visibilitychange", t)
   }
  }, [o, _]);
  let $ = e => {
    (0, r.z)(e ? (0, tP.Y7)() : (0, tP.kt)({
     StepNames: n.map(e => f(e.titleKey)),
     CompletedStepNames: n.filter(e => e.completed).map(e => f(e.titleKey)),
     EmailDomainType: i
    })), _(e)
   },
   G = c(z ? "close" : j ? "expand" : "collapse");
  return (0, t.jsxs)("div", {
   ref: A,
   className: "group/get-started flex w-full flex-col overflow-hidden rounded-lg border border-clean-border bg-clean-surface",
   children: [(0, t.jsxs)(tu.f.div, {
    className: "relative px-3 pt-3",
    initial: !1,
    animate: {
     paddingBottom: 12 * !!j
    },
    transition: N,
    children: [j && (0, t.jsx)("button", {
     type: "button",
     tabIndex: -1,
     "aria-hidden": !0,
     onClick: () => $(!1),
     className: "absolute inset-0",
     "data-testid": "clean-get-started-expand-area"
    }), (0, t.jsxs)(tu.f.div, {
     className: "flex items-center gap-2",
     initial: !1,
     animate: {
      height: j ? 24 : 20
     },
     transition: N,
     children: [(0, t.jsx)(td.f, {
      initial: !1,
      mode: "popLayout",
      children: j && (0, t.jsx)(tu.f.span, {
       className: "flex shrink-0",
       initial: {
        opacity: 0,
        scale: .5
       },
       animate: {
        opacity: 1,
        scale: 1
       },
       exit: {
        opacity: 0,
        scale: .5
       },
       transition: N,
       children: (0, t.jsx)(av, {
        progress: P
       })
      }, "ring")
     }), (0, t.jsx)(tu.f.h2, {
      layout: "position",
      layoutDependency: j,
      transition: N,
      className: "min-w-0 flex-1 truncate text-sm font-semibold leading-5 text-clean-surface-foreground",
      children: o ? p("completed_title") : c("title")
     }), (0, t.jsxs)("div", {
      className: (0, a.P)("grid shrink-0 grid-cols-[auto_0fr] items-center transition-[grid-template-columns] duration-base ease-settle", "group-hover/get-started:grid-cols-[auto_1fr] group-focus-within/get-started:grid-cols-[auto_1fr] group-has-[[aria-expanded=true]]/get-started:grid-cols-[auto_1fr] [@media(hover:none)]:grid-cols-[auto_1fr]"),
      children: [(0, t.jsx)("span", {
       className: "text-xs leading-4 text-clean-muted-foreground",
       children: c("progress", {
        completed: T,
        total: n.length
       })
      }), (0, t.jsxs)("div", {
       className: (0, a.P)("relative flex min-w-0 items-center gap-1 overflow-hidden opacity-0 transition-opacity group-focus-within/get-started:overflow-visible", "group-hover/get-started:opacity-100 group-focus-within/get-started:opacity-100 group-has-[[aria-expanded=true]]/get-started:opacity-100 [@media(hover:none)]:opacity-100"),
       children: [(0, t.jsx)(I.f, {
        caption: c("more_options"),
        children: (0, t.jsx)("span", {
         className: "ml-1 flex",
         children: (0, t.jsx)(E.f, {
          sideOffset: 8,
          className: "w-[200px]",
          trigger: (0, t.jsx)(S.f, {
           "aria-label": c("more_options"),
           size: "xs",
           variant: "tertiarySubtle",
           "data-testid": "clean-get-started-more-button",
           children: (0, t.jsx)(F.f, {
            size: 20
           })
          }),
          items: [{
           label: c("hide"),
           onSelect: () => {
            (0, r.z)((0, tP.VY)({
             UIInteractionType: tP.iJ.primaryActivate,
             UIElementID: tP.vw.getStartedRemoveFromHome,
             Screen: tP.Uc.sideNav
            })), M()
           },
           "data-testid": "clean-get-started-remove"
          }]
         })
        })
       }), (0, t.jsx)(I.f, {
        caption: G,
        children: (0, t.jsx)(S.f, {
         "aria-label": G,
         size: "xs",
         variant: "tertiarySubtle",
         onClick: () => {
          if (!z) return $(!j);
          (0, r.z)((0, tP.Y7)()), M()
         },
         "data-testid": "clean-get-started-collapse-button",
         children: z ? (0, t.jsx)(al.f, {
          size: 20
         }) : (0, t.jsx)(as.f, {
          size: 20,
          className: (0, a.P)("transition-transform duration-base ease-settle", j && "rotate-180")
         })
        })
       })]
      })]
     })]
    })]
   }), (0, t.jsx)(td.f, {
    initial: !1,
    children: !j && (0, t.jsxs)(tu.f.div, {
     initial: {
      height: 0,
      opacity: 0
     },
     animate: {
      height: "auto",
      opacity: 1
     },
     exit: {
      height: 0,
      opacity: 0
     },
     transition: N,
     children: [(0, t.jsx)("div", {
      className: "px-3 pt-2",
      children: (0, t.jsx)("div", {
       role: "progressbar",
       "aria-valuemin": 0,
       "aria-valuemax": n.length,
       "aria-valuenow": T,
       "aria-label": c("title"),
       className: "h-1.5 overflow-hidden rounded-full bg-clean-muted",
       children: (0, t.jsx)("div", {
        className: "h-full rounded-full bg-clean-accent transition-[width] duration-base ease-settle",
        style: {
         width: `${100*P}%`
        }
       })
      })
     }), (0, t.jsx)("ul", {
      className: "flex flex-col gap-px px-1 pt-3 pb-1",
      children: n.map(e => (0, t.jsx)("li", {
       children: (0, t.jsx)(I.f, {
        caption: f(e.titleKey),
        side: "right",
        children: (0, t.jsxs)("button", {
         type: "button",
         disabled: e.completed,
         onClick: () => L(e),
         className: (0, a.P)("flex h-8 w-full items-center gap-2 rounded-md px-2 text-left text-sm leading-5 text-clean-surface-foreground", !e.completed && "hover:bg-clean-interaction-hover active:bg-clean-interaction-pressed"),
         "data-testid": "clean-get-started-step",
         "data-state": e.completed ? "completed" : "incomplete",
         children: [(0, t.jsx)("span", {
          className: "flex size-5 shrink-0 items-center justify-center",
          children: (0, t.jsx)(ag, {
           completed: e.completed
          })
         }), (0, t.jsx)("span", {
          className: (0, a.P)("min-w-0 flex-1 truncate", e.completed && "line-through opacity-50"),
          children: f(e.titleKey)
         })]
        })
       })
      }, e.id))
     })]
    }, "clean-get-started-body")
   })]
  })
 }

 function ag({
  completed: e
 }) {
  return e ? (0, t.jsxs)("svg", {
   "aria-hidden": !0,
   viewBox: "0 0 16 16",
   className: "size-4",
   children: [(0, t.jsx)("circle", {
    cx: "8",
    cy: "8",
    r: "8",
    className: "fill-clean-accent"
   }), (0, t.jsx)("path", {
    d: "M5 8.41 7.01 10.42 11.43 6",
    fill: "none",
    strokeWidth: "1.33",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "stroke-clean-accent-foreground"
   })]
  }) : (0, t.jsx)("svg", {
   "aria-hidden": !0,
   viewBox: "0 0 16 16",
   className: "size-4",
   children: (0, t.jsx)("circle", {
    cx: "8",
    cy: "8",
    r: "7.25",
    fill: "none",
    strokeWidth: "1.5",
    className: "stroke-clean-input"
   })
  })
 }

 function av({
  progress: e
 }) {
  return (0, t.jsxs)("svg", {
   "aria-hidden": !0,
   viewBox: "0 0 16 16",
   className: "size-4 shrink-0 -translate-y-px -rotate-90",
   children: [(0, t.jsx)("circle", {
    cx: "8",
    cy: "8",
    r: "7",
    fill: "none",
    strokeWidth: "2",
    className: "stroke-clean-input"
   }), e > 0 && (0, t.jsx)("circle", {
    cx: "8",
    cy: "8",
    r: "7",
    fill: "none",
    strokeWidth: "2",
    strokeLinecap: "round",
    pathLength: 1,
    strokeDasharray: `${e} 1`,
    className: "stroke-clean-accent transition-[stroke-dasharray] duration-base ease-settle"
   })]
  })
 }
 var ab = e.i(168573),
  ay = e.i(68342);
 let aj = "flex h-8 w-full items-center justify-center gap-1 rounded-clean border border-clean-border px-2 py-1.5 font-semibold text-clean-foreground text-sm leading-5 hover:bg-clean-interaction-hover";

 function a_() {
  let e = (0, d.r)("clean-left-nav"),
   a = (0, d.r)("left-nav.globalMenu"),
   {
    showModal: n
   } = (0, en.C)(),
   {
    workspace: i,
    adminStatus: s
   } = (0, eT.f)(),
   {
    data: l
   } = (0, W.f)((0, et.G)()),
   {
    data: c
   } = (0, W.f)((0, tb.f)({
    email: l?.email || ""
   })),
   {
    data: u
   } = (0, W.f)((0, ty.f)()),
   p = (0, q.g)("left_nav_referral", "treatment"),
   f = s?.isAdmin || i?.invite_permission !== "admin",
   m = an({
    referralEnabled: p,
    domainLabel: c?.domain_label,
    planType: u?.plan_type
   });
  return i && (f || m) ? (0, t.jsxs)("button", {
   type: "button",
   "data-testid": "clean-nav-invite-team",
   className: aj,
   onClick: () => {
    (0, r.z)("General_ButtonAction", {
     UIElementID: "workspaceMenuInviteTeam",
     UIInteractionType: tP.iJ.primaryActivate,
     Screen: "sideNav"
    }), (0, r.z)("Navigate_TeamSettings", {}), n("InviteTeammates")
   },
   children: [(0, t.jsx)(ay.f, {
    size: 20
   }), (0, t.jsx)("span", {
    className: "px-1",
    children: e("inviteTeamMembers")
   })]
  }) : m ? (0, t.jsxs)(o.default, {
   href: K.H.TEAM_PROFILE,
   "data-testid": "clean-nav-create-workspace",
   className: aj,
   onClick: () => {
    (0, r.z)("General_ButtonAction", {
     UIElementID: "leftNavCreateTeam",
     UIInteractionType: tP.iJ.primaryActivate,
     Screen: "sideNav"
    }), (0, r.z)("Navigate_TeamSettings", {})
   },
   children: [(0, t.jsx)(ab.f, {
    size: 20
   }), (0, t.jsx)("span", {
    className: "px-1",
    children: a("createWorkspace")
   })]
  }) : null
 }
 var aN = e.i(268056),
  ak = e.i(208283),
  aw = e.i(96932),
  aC = e.i(342429),
  aE = e.i(556195),
  aS = e.i(389732),
  aI = e.i(475147),
  aT = e.i(443876),
  aP = e.i(197842),
  aA = e.i(560290),
  az = e.i(892606),
  aD = e.i(585957),
  aL = e.i(487723),
  aR = e.i(57993),
  aO = e.i(516772),
  aF = e.i(264246),
  aM = e.i(75190);
 let aU = ["other_workspace_blocked", "already_member", "already_requested"],
  a$ = "font-semibold text-clean-popover-foreground text-sm";

 function aG() {
  let e = (0, d.r)("left-nav.globalMenu.inviteTeammates"),
   a = (0, d.r)("common.button"),
   n = (0, d.r)("clean-left-nav"),
   [i, s] = (0, u.useState)([]),
   [l, o] = (0, u.useState)(!1),
   [c, p] = (0, u.useState)([]),
   [f, m] = (0, u.useState)(0),
   x = (0, q.f)("workspace_invite_errors"),
   {
    isActive: h,
    hideModal: g
   } = (0, en.i)("InviteTeammates"),
   {
    screen: v
   } = (0, aO.f)(),
   b = v ?? tP.Uc.createTeam,
   {
    reset: y
   } = (0, aF.f)({
    enabled: h,
    onTrack: () => {
     (0, r.z)("General_ActionPrompt", {
      PromptType: "inviteTeamDialog",
      Screen: b
     })
    }
   });
  (0, u.useEffect)(() => {
   h || y()
  }, [h, y]);
  let j = (0, ew.d)(),
   [_, N] = (0, u.useState)([]),
   {
    workspace: k,
    adminStatus: w
   } = (0, eT.f)(),
   {
    data: C
   } = (0, W.f)((0, aP.f)()),
   T = k?.id ? String(k.id) : void 0,
   P = w?.isAdmin === !0,
   {
    hasUserGroupsEnabled: A
   } = (0, aS.f)({
    workspaceId: k?.id ?? 0
   }),
   z = P && A,
   {
    data: D = []
   } = (0, aI.f)({
    workspaceId: k?.id ?? 0,
    isCurrentUserAdmin: P,
    enabled: z && (k?.id ?? 0) > 0
   }),
   [L, R] = (0, u.useState)([]),
   O = D.filter(e => L.includes(e.id)),
   {
    isLoading: F,
    inviteLinkQueryKey: M,
    isInviteLinkEnabled: U,
    isInviteLinkFeatureVisible: $,
    inviteLinkUrl: G
   } = (0, aL.f)({
    workspaceId: T,
    enabled: P && h
   }),
   B = (0, aA.f)(),
   H = (0, az.f)(),
   K = (0, aD.f)({}),
   Q = B.isPending || H.isPending,
   Y = K.isPending,
   V = k?.settings?.workspace_invite_link_require_admin_approval ?? !1,
   J = (0, ek.f)({
    mutationFn: async () => {
     let e = Array.from(new Set(i)).join(",");
     if (!k?.id) throw Error("Failed to invite teammates, workspace id not found");
     let t = await (0, eN.du)({
       body: {
        emails: e,
        workspace_id: String(k.id)
       },
       throwOnError: !0
      }),
      a = !1;
     if (z && L.length > 0) try {
      await (0, aE.f)({
       workspaceId: k.id,
       newMembers: t.data.new_members,
       groupIds: L
      })
     } catch {
      a = !0
     }
     return {
      ...t.data,
      hasGroupAssignmentIssue: a
     }
    },
    onSuccess: a => {
     let n = x ? a.skipped_invites ?? [] : [];
     if ((0 === n.length || a.new_members.length > 0) && (0, em.a)((0, t.jsx)(ej.r, {
       description: e("toastDescription"),
       altText: e("toastAltText"),
       showCloseIcon: !0
      })), x)
      if (0 === n.length) ea(), g();
      else
       for (let e of (s([]), N([]), m(e => e + 1), p(n), new Set(n.map(e => e.reason))))(0, r.z)("General_InfoPrompt", {
        PromptType: "inviteTeamDialog",
        Screen: b,
        ErrorMessage: e
       });
     a.hasGroupAssignmentIssue && (0, em.a)((0, t.jsx)(ej.F, {
      description: e("groupAssignmentError")
     })), j.invalidateQueries({
      queryKey: ["channels"]
     }), j.invalidateQueries({
      queryKey: ["channels_optimized_serializer"]
     }), j.invalidateQueries({
      queryKey: ["workspace-user-groups"]
     })
    },
    onError: () => {
     x && (0, em.a)((0, t.jsx)(ej.F, {
      description: e("inviteError")
     }))
    }
   });

  function Z(a) {
   let n = (0, aM.y)(a);
   (0, em.a)(n ? (0, t.jsx)(ej.e, {
    description: e("inviteLink.copySuccess")
   }) : (0, t.jsx)(ej.F, {
    description: e("inviteLink.copyError")
   }))
  }
  async function X(a) {
   if (T && !Q) {
    aT.f.toggleInviteLink(a);
    try {
     if (a) {
      let e = await B.mutateAsync({
       workspaceId: T
      });
      j.setQueryData(M, t => ({
       ...t,
       status: e.status,
       feature_visible: t?.feature_visible ?? !0,
       link: e.link
      })), e.link?.url && Z(e.link.url)
     } else await H.mutateAsync({
      workspaceId: T
     }), j.setQueryData(M, e => ({
      ...e,
      link: null,
      feature_visible: e?.feature_visible ?? !0
     }))
    } catch (n) {
     let a = n instanceof Error ? n.message : e("inviteLink.errorUpdate");
     (0, em.a)((0, t.jsx)(ej.F, {
      description: a
     }))
    }
   }
  }
  async function ee(a) {
   if (!T || Y) return;
   aT.f.toggleRequireApproval(a), await j.cancelQueries({
    queryKey: aR.Q
   });
   let n = j.getQueryData(aR.Q);
   j.setQueryData(aR.Q, e => e && {
    ...e,
    workspace: {
     ...e.workspace,
     settings: {
      ...e.workspace.settings,
      workspace_invite_link_require_admin_approval: a
     }
    }
   });
   try {
    await K.mutateAsync({
     workspace_id: T,
     setting_name: "workspace_invite_link_require_admin_approval",
     setting_value_bool: String(a)
    }), await j.invalidateQueries({
     queryKey: aR.Q
    })
   } catch (i) {
    n && j.setQueryData(aR.Q, n);
    let a = i instanceof Error ? i.message : e("inviteLink.errorUpdate");
    (0, em.a)((0, t.jsx)(ej.F, {
     description: a
    }))
   }
  }
  let et = 0 === i.length || (_?.length ?? 0) > 0 || x && J.isPending;

  function ea() {
   s([]), N([]), R([]), p([])
  }

  function ei(e) {
   e || (o(!1), ea(), g())
  }
  return (0, t.jsx)(eS.f, {
   isOpen: h,
   onOpenChange: ei,
   closeTooltip: a("close"),
   title: l ? e("inviteLink.settingsTitle") : e("title"),
   size: "cleanSm",
   leadingAction: l && (0, t.jsx)(S.f, {
    variant: "tertiarySubtle",
    size: "sm",
    "aria-label": n("back"),
    onClick: () => o(!1),
    "data-testid": "workspace-invite-link-settings-back-button",
    children: (0, t.jsx)(ak.f, {
     size: 20
    })
   }),
   "data-testid": l ? "workspace-invite-link-settings-dialog" : "invite-teammates",
   Footer: l ? void 0 : (0, t.jsxs)("div", {
    className: "flex w-full items-center justify-between gap-3",
    children: [(0, t.jsx)("div", {
     className: "flex items-center gap-3",
     children: P && $ ? (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsxs)("div", {
       className: "flex items-center gap-2",
       children: [(0, t.jsx)(tY.f, {
        variant: "clean",
        checked: U,
        onCheckedChange: X,
        disabled: F || Q,
        "aria-label": e("inviteLink.title"),
        "data-testid": "workspace-invite-link-switch"
       }), U ? null : (0, t.jsx)("span", {
        className: a$,
        children: e("inviteLink.title")
       })]
      }), U ? (0, t.jsxs)("div", {
       className: "flex items-center gap-1",
       children: [(0, t.jsx)(ex.T, {
        size: "md",
        variant: "outline",
        iconStart: (0, t.jsx)(aw.f, {
         size: 16
        }),
        onClick: function() {
         G && (aT.f.copyInviteLink(), Z(G))
        },
        disabled: !G,
        "data-testid": "copy-workspace-invite-link-button",
        children: e("inviteLink.copy")
       }), (0, t.jsx)(I.f, {
        delayDuration: 0,
        caption: e("inviteLink.settings"),
        children: (0, t.jsx)(S.f, {
         variant: "tertiarySubtle",
         size: "md",
         "aria-label": e("inviteLink.settings"),
         onClick: () => {
          aT.f.openLinkSettings(), o(!0)
         },
         "data-testid": "workspace-invite-link-settings-button",
         children: (0, t.jsx)(tE.f, {
          size: 20
         })
        })
       })]
      }) : null]
     }) : null
    }), (0, t.jsxs)("div", {
     className: "flex items-center gap-2",
     children: [(0, t.jsx)(ex.T, {
      size: "md",
      variant: "outline",
      onClick: () => ei(!1),
      children: e("cancel")
     }), (0, t.jsx)(ex.T, {
      size: "md",
      variant: "primary",
      "data-testid": "invite-teammates-create-button",
      onClick: function() {
       J.mutate();
       let e = w?.isAdmin ? "workspaceMenuInviteTeammatesAdmin" : "workspaceMenuInviteTeammates",
        t = C?.contacts?.filter(e => i.includes(e.email) && e.suggested);
       ((0, r.z)("General_ButtonAction", {
        UIElementID: e,
        Screen: b,
        UIInteractionType: "primaryActivate",
        EmailCount: i.length,
        SuggestedEmailCount: t?.length ?? 0
       }), x) ? p([]): (ea(), g())
      },
      disabled: et,
      children: e("invite")
     })]
    })]
   }),
   children: l ? (0, t.jsx)(eb.d, {
    className: "clean-scrollbar",
    children: (0, t.jsxs)("div", {
     className: "flex items-start justify-between gap-4 px-0.5 py-3.5",
     children: [(0, t.jsxs)("span", {
      className: "flex min-w-0 flex-col",
      children: [(0, t.jsx)("span", {
       className: "text-clean-popover-foreground text-sm",
       children: e("inviteLink.requireApproval")
      }), (0, t.jsx)("span", {
       className: "text-clean-muted-foreground text-sm",
       children: e("inviteLink.requireApprovalDescription")
      })]
     }), (0, t.jsx)(tY.f, {
      variant: "clean",
      checked: V,
      onCheckedChange: ee,
      disabled: Y,
      "aria-label": e("inviteLink.requireApproval"),
      "data-testid": "workspace-invite-link-require-approval-switch"
     })]
    })
   }) : (0, t.jsxs)(eb.d, {
    className: "clean-scrollbar flex flex-col gap-5",
    children: [(0, t.jsxs)("div", {
     className: "flex flex-col gap-2",
     children: [(0, t.jsx)(ey.f, {
      autocompleteOptions: C?.contacts?.map(e => ({
       email: e.email,
       name: e.first_name ? [e.first_name, e.last_name].filter(Boolean).join(" ") : void 0,
       avatar_url: e.avatar_url ?? void 0
      })),
      selectedEmails: e => {
       s(e), e.length > 0 && p([])
      },
      errors: _ ?? [],
      setErrors: e => N(e.filter(e => void 0 !== e)),
      "data-testid": "invite-teammates-email-tag-input"
     }, f), c.length > 0 && (0, t.jsx)("div", {
      className: "flex flex-col gap-1",
      "data-testid": "invite-teammates-skipped-invites",
      children: (function(e) {
       let t = new Map;
       for (let {
         email: a,
         reason: n
        }
        of e) {
        let e = aU.includes(n) ? n : "other";
        t.set(e, [...t.get(e) ?? [], a])
       }
       return Array.from(t.entries())
      })(c).map(([a, n]) => (0, t.jsxs)("p", {
       className: "text-clean-status-danger-foreground text-sm",
       children: [e.rich(`skippedInvites.${a}`, {
        count: n.length,
        emails: n.join(", "),
        supportLink: e => (0, t.jsx)("a", {
         href: aC.s,
         target: "_blank",
         rel: "noopener noreferrer",
         className: "underline",
         children: e
        })
       }), n.length > 1 && (0, t.jsxs)(t.Fragment, {
        children: [(0, t.jsx)("br", {}), n.join(", ")]
       })]
      }, a))
     })]
    }), z && D.length > 0 && (0, t.jsxs)("div", {
     className: "flex flex-col gap-2",
     children: [(0, t.jsx)("p", {
      className: a$,
      children: e("addToGroupLabel")
     }), (0, t.jsxs)(E.S, {
      children: [(0, t.jsx)(E.P, {
       asChild: !0,
       children: (0, t.jsxs)("div", {
        role: "button",
        tabIndex: 0,
        className: "flex min-h-8 w-full flex-wrap items-center justify-between gap-1 rounded-clean border border-clean-border px-3 py-1 text-clean-popover-foreground text-sm outline-none hover:bg-clean-interaction-hover focus-visible:ring-2 focus-visible:ring-clean-ring aria-expanded:bg-clean-interaction-pressed",
        "data-testid": "invite-teammates-add-to-group-input",
        children: [0 === O.length ? (0, t.jsx)("span", {
         className: "select-none text-clean-muted-foreground",
         children: e("addToGroupPlaceholder")
        }) : (0, t.jsx)("div", {
         className: "flex flex-1 flex-wrap items-center gap-1",
         children: O.map(e => (0, t.jsx)("span", {
          onPointerDown: e => e.stopPropagation(),
          children: (0, t.jsx)(aN.z, {
           onClose: () => R(t => t.filter(t => t !== e.id)),
           children: e.name
          })
         }, e.id))
        }), (0, t.jsx)(e$.f, {
         size: 16,
         className: "shrink-0"
        })]
       })
      }), (0, t.jsx)(E.c, {
       children: (0, t.jsx)(E.b, {
        align: "start",
        className: "z-[1000] w-[min(var(--radix-popper-available-width),var(--radix-popper-anchor-width))]",
        children: D.map(e => {
         let a = L.includes(e.id);
         return (0, t.jsx)(E.h, {
          selected: a,
          onSelect: t => {
           t.preventDefault(), R(t => a ? t.filter(t => t !== e.id) : [...t, e.id])
          },
          children: e.name
         }, e.id)
        })
       })
      })]
     })]
    })]
   })
  })
 }
 var aB = e.i(608632),
  aH = e.i(497536),
  aW = e.i(460915),
  aK = e.i(754799),
  aq = e.i(51524),
  aQ = e.i(806968),
  aQ = aQ,
  aY = e.i(911662);
 let aV = new WeakMap;
 var aJ = e.i(612162),
  aZ = e.i(486051),
  aX = e.i(909112);

 function a0({
  notifs: e,
  modalKey: n,
  testId: i = "clean-notification-menu",
  className: s
 }) {
  let l, c = (0, d.r)("left-nav.notifications"),
   {
    hideModal: f,
    isActive: m
   } = (0, en.i)(n),
   [x, h] = (0, u.useState)("inbox"),
   v = (0, ew.d)(),
   b = (0, u.useRef)(null);
  (0, p.f)(f), (0, g.f)(b, f, {
   enabled: m,
   excludeSelectors: '[data-testid="clean-notification-trigger"]'
  });
  let y = (0, u.useMemo)(() => (0, aJ.r)(e ?? []), [e]),
   j = (0, u.useMemo)(() => (0, aJ.r)(e ?? [], !0), [e]),
   _ = (0, u.useMemo)(() => (e ?? []).filter(e => !e.read).length, [e]),
   N = (l = (0, ew.d)(), (0, ek.f)({
    mutationFn: async e => {
     let t = await eN.tK({
      body: {
       notification_id: e,
       read: !0
      }
     });
     if (t.data?.status === "OK") return t.data;
     throw t.error ?? Error("Failed to mark notification read")
    },
    onMutate: async e => {
     await l.cancelQueries({
      queryKey: (0, aK.f)().queryKey
     });
     let t = l.getQueryData((0, aK.f)().queryKey),
      a = aV.get(l);
     a || (a = new Map, aV.set(l, a));
     let n = a.get(e) ?? {
      count: 0,
      previousRead: t?.notifications.find(t => t.notification_id === e)?.read,
      succeeded: !1
     };
     return n.count += 1, a.set(e, n), l.setQueryData((0, aK.f)().queryKey, t => {
      if (!t || !t.notifications) return t;
      let a = t.notifications.map(t => t.notification_id === e ? {
       ...t,
       read: !0
      } : t);
      return {
       ...t,
       notifications: a
      }
     }), n
    },
    onSettled: (e, t, a, n) => {
     if (!n || (n.succeeded ||= !t, n.count -= 1, n.count > 0)) return;
     let i = aV.get(l);
     if (i?.delete(a), n.succeeded || void 0 === n.previousRead || l.setQueryData((0, aK.f)().queryKey, e => e ? {
       ...e,
       notifications: e.notifications.map(e => e.notification_id === a ? {
        ...e,
        read: n.previousRead ?? !1
       } : e)
      } : e), i?.size === 0) return aV.delete(l), l.invalidateQueries((0, aK.f)())
    }
   })),
   k = "inbox" === x ? y : j,
   w = 0 === k.length;
  return (0, t.jsxs)("div", {
   ref: b,
   "data-testid": i,
   className: (0, a.P)("isolate flex h-[500px] w-[400px] max-w-[100dvw] flex-col overflow-hidden rounded-xl border border-clean-border bg-clean-popover text-clean-popover-foreground shadow-clean-400", s),
   children: [(0, t.jsxs)("div", {
    className: "shrink-0",
    children: [(0, t.jsxs)("div", {
     className: "flex items-center justify-between px-[18px] pb-[14px] pt-[18px]",
     children: [(0, t.jsx)("span", {
      className: "text-[17px] font-bold tracking-[-0.01em]",
      children: c("title")
     }), (0, t.jsx)("button", {
      type: "button",
      "data-testid": "mark-all-as-read-button",
      className: "rounded-md px-2 py-1.5 text-[13px] font-semibold text-clean-accent-text hover:bg-clean-interaction-hover disabled:text-clean-muted-foreground disabled:hover:bg-transparent",
      disabled: 0 === _,
      onClick: () => {
       let e = 0;
       for (let t of j)
        for (let a of t.notifications) e++, N.mutate(a.notification_id);
       (0, r.z)("NotificationCenter_MarkAll", {
        NotificationCenterNumUnread: e
       })
      },
      children: c("markAllAsRead")
     })]
    }), (0, t.jsxs)("div", {
     className: "flex gap-[22px] border-b border-clean-border-subtle px-5",
     children: [(0, t.jsx)(a1, {
      active: "inbox" === x,
      onClick: () => h("inbox"),
      label: c("tabs.inbox")
     }), (0, t.jsx)(a1, {
      active: "unread" === x,
      onClick: () => h("unread"),
      label: c("tabs.unread"),
      count: _
     })]
    })]
   }), (0, t.jsx)("div", {
    className: "clean-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain",
    "data-testid": "notification-center-body",
    children: "inbox" === x ? w ? (0, t.jsx)(a2, {
     testId: "empty-inbox",
     icon: (0, t.jsx)(aH.f, {
      size: 30,
      className: "shrink-0"
     }),
     title: c("empty.noNotifications"),
     description: c("empty.noNotificationsDescription")
    }) : (0, t.jsxs)(t.Fragment, {
     children: [C(k), (0, t.jsx)(a5, {
      children: c("footer.allNotificationsNeutral")
     })]
    }) : w ? (0, t.jsx)(a2, {
     testId: "empty-unread-inbox",
     icon: (0, t.jsx)(aQ.f, {
      size: 30,
      className: "shrink-0"
     }),
     iconClassName: "bg-clean-status-success-background text-clean-status-success-foreground",
     title: c("empty.allCaughtUp"),
     description: c("empty.allCaughtUpDescription")
    }) : (0, t.jsxs)(t.Fragment, {
     children: [C(k), (0, t.jsx)(a5, {
      children: c.rich("footer.allUnreadNotificationsNeutral", {
       bold: e => (0, t.jsx)("strong", {
        children: e
       })
      })
     })]
    })
   })]
  });

  function C(e) {
   return e.map(e => (0, t.jsxs)("div", {
    children: [(0, t.jsx)("div", {
     "data-testid": e.displayDate,
     className: "px-5 pb-2 pt-4 text-[11px] font-bold uppercase tracking-[0.06em] text-clean-muted-foreground",
     children: e.displayDate
    }), e.notifications.map((e, n) => {
     var i, s;
     let l, d;
     return i = e, s = n > 0, l = (0, aY.f)(Number(i.timestamp)), d = (0, aJ.y)(l, !0), (0, t.jsx)(o.default, {
      href: `/u/${i.speech_otid}`,
      onClick: () => {
       i.read || (N.mutate(i.notification_id), ("request_approved" === i.action || "manual_share" === i.action) && v.invalidateQueries({
        queryKey: (0, aX.g)(i.speech_otid).queryKey
       })), (0, r.z)("NotificationItem_Navigation", (0, aJ.Y)(i)), f()
      },
      children: (0, t.jsxs)("div", {
       "data-testid": "notification-items",
       className: (0, a.P)("group relative flex cursor-pointer gap-3 px-[18px] py-[14px] hover:bg-clean-interaction-hover", s && "border-t border-clean-border-subtle"),
       children: [(0, t.jsxs)("div", {
        className: "relative shrink-0 self-start",
        children: [(0, t.jsx)(to.E, {
         size: "md",
         hideTooltip: !0,
         name: i.payload.avatar.name,
         imageUrl: i.payload.avatar.avatar_url
        }), !i.read && (0, t.jsx)("span", {
         className: "absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-clean-popover bg-clean-status-info-foreground"
        })]
       }), (0, t.jsxs)("div", {
        className: "flex min-w-0 flex-1 flex-col gap-[3px]",
        children: [(0, t.jsx)("span", {
         className: "text-[13.5px] leading-[1.4] text-wrap",
         children: i.payload.content.title?.map(e => (0, t.jsx)("span", {
          className: "bold" === e.type ? "font-semibold" : "font-regular",
          children: e.text
         }, e.text))
        }), i.payload.content.body && i.payload.content.body.length > 0 && (0, t.jsx)("span", {
         className: "leading-[1.45] text-clean-secondary-foreground",
         children: i.payload.content.body.map(e => (0, aZ.f)(e))
        }), (0, t.jsx)("span", {
         className: "text-[11.5px] text-clean-muted-foreground",
         children: d
        })]
       }), !i.read && (0, t.jsx)(I.f, {
        caption: c("markAsRead"),
        children: (0, t.jsx)(S.f, {
         variant: "tertiary",
         size: "sm",
         "data-testid": "mark-read-button",
         className: "self-center text-clean-accent-text opacity-0 group-hover:opacity-100",
         onClick: e => {
          e.preventDefault(), e.stopPropagation(), N.mutate(i.notification_id), (0, r.z)("NotificationItem_MarkRead", (0, aJ.Y)(i))
         },
         children: (0, t.jsx)(aq.f, {
          size: 20
         })
        })
       })]
      })
     }, i.notification_id)
    })]
   }, e.date))
  }
 }

 function a1({
  active: e,
  onClick: n,
  label: i,
  count: r
 }) {
  return (0, t.jsxs)("button", {
   type: "button",
   onClick: n,
   className: (0, a.P)("relative cursor-pointer pb-3 pt-0 text-sm font-semibold", e ? "text-clean-popover-foreground" : "text-clean-muted-foreground"),
   children: [i, null != r && r > 0 && (0, t.jsx)("span", {
    className: "ml-1.5 rounded-full bg-clean-status-info-background px-1.5 py-px text-[11px] font-bold text-clean-status-info-foreground",
    children: r
   }), e && (0, t.jsx)("span", {
    className: "absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-clean-accent"
   })]
  })
 }

 function a2({
  testId: e,
  icon: n,
  iconClassName: i,
  title: r,
  description: s
 }) {
  return (0, t.jsxs)("div", {
   "data-testid": e,
   className: "flex flex-col items-center justify-center gap-2 px-[34px] py-10 text-center",
   children: [(0, t.jsx)("div", {
    className: (0, a.P)("mb-2 flex size-16 items-center justify-center rounded-full bg-clean-secondary text-clean-muted-foreground", i),
    children: n
   }), (0, t.jsx)("span", {
    className: "text-[15px] font-bold",
    children: r
   }), (0, t.jsx)("span", {
    className: "max-w-[260px] text-[12.5px] leading-normal text-clean-muted-foreground",
    children: s
   })]
  })
 }

 function a5({
  children: e
 }) {
  return (0, t.jsx)("div", {
   className: "flex items-center justify-center px-6 pb-[30px] pt-[26px] text-center text-[12.5px] text-clean-muted-foreground",
   children: (0, t.jsx)("span", {
    children: e
   })
  })
 }
 let a8 = "clean-notification-modal";

 function a4(e) {
  (0, r.z)((0, tP.Hb)({
   NotificationCenterNumUnread: e
  }))
 }

 function a6({
  onTriggerClick: e
 }) {
  let a = (0, d.r)("left-nav.notifications"),
   {
    isActive: n,
    showModal: i,
    hideModal: r
   } = (0, en.i)(a8),
   {
    data: s
   } = (0, W.f)((0, aK.f)());
  (0, aW.f)();
  let l = (0, u.useMemo)(() => s?.notifications?.filter(e => !e.read).length ?? 0, [s]),
   o = (0, u.useRef)(!1),
   c = e => {
    o.current = !1, a4(e)
   };
  return (0, u.useEffect)(() => {
   o.current && s && (o.current = !1, a4(l))
  }, [s, l]), (0, t.jsxs)(aB.K, {
   open: n,
   onOpenChange: e => {
    if (!e) {
     o.current && c(), r();
     return
    }
    s ? c(l) : o.current = !0, i()
   },
   children: [(0, t.jsx)(I.f, {
    caption: a("title"),
    side: "right",
    children: (0, t.jsx)(aB.h, {
     asChild: !0,
     children: (0, t.jsxs)(S.f, {
      variant: "tertiary",
      "aria-pressed": n,
      className: "relative h-8 w-8 rounded-[12px] text-clean-secondary-foreground hover:bg-transparent hover:text-clean-foreground active:bg-transparent aria-pressed:bg-transparent aria-pressed:text-clean-secondary-foreground",
      "data-testid": "clean-notification-trigger",
      "aria-label": "Notifications",
      onClick: e,
      children: [(0, t.jsx)(aH.f, {
       size: 20
      }), l > 0 && (0, t.jsx)("span", {
       "data-testid": "notification-unread-badge",
       className: "absolute right-1.5 top-1.5 size-1.5 rounded-full bg-clean-accent"
      })]
     })
    })
   }), (0, t.jsx)(aB.F, {
    children: (0, t.jsx)(aB.l, {
     side: "top",
     align: "start",
     sideOffset: 8,
     collisionPadding: 8,
     onOpenAutoFocus: e => e.preventDefault(),
     children: (0, t.jsx)(a0, {
      modalKey: a8,
      notifs: s?.notifications ?? void 0,
      testId: "clean-notification-menu",
      className: "max-h-[calc(100dvh-16px)] max-w-[calc(100dvw-16px)]"
     })
    })
   })]
  })
 }
 var a9 = e.i(56952),
  a3 = e.i(529118),
  a7 = e.i(420289),
  ne = e.i(562487),
  nt = e.i(897679),
  na = e.i(946035);

 function nn() {
  let {
   isDesktop: e
  } = (0, eL.z)(), a = (0, q.g)("desktop_promotion_left_nav", "enabled"), {
   data: n,
   isSuccess: i
  } = (0, W.f)((0, a7.f)());
  return !a || !i || e || (0, eQ.G)() ? null : (0, t.jsx)(ni, {
   data: n
  })
 }

 function ni({
  data: e
 }) {
  let a = (0, d.r)("clean-left-nav.desktopPromo"),
   n = (0, d.r)("common.button"),
   i = (0, tA.useConfig)("MAC_DESKTOP_DOWNLOAD_URL"),
   r = (0, tA.useConfig)("WINDOWS_DESKTOP_DOWNLOAD_URL"),
   s = (0, q.f)(tq.c),
   {
    mutate: l
   } = (0, ne.f)(),
   [o, c] = (0, u.useState)(!1),
   p = s && !o && "hidden" !== e.desktop_promo_state;
  (0, nt.f)(p);
  let f = "sign_in" === e.desktop_promo_state ? "cleanLeftNavSignInState" : "cleanLeftNavDownloadState",
   m = !s && !e.has_seen_desktop_promo_left_nav,
   x = null;
  m && (x = "cleanLeftNavControl"), p && (x = f), (0, a3.F)(x);
  let h = e => {
    (0, a3.a)("desktopPromoDownload", e), l(void 0), (0, tq.D)("sideNav", {
     mac: i,
     windows: r,
     sourceType: e
    })
   },
   g = (0, t.jsx)(S.f, {
    variant: "tertiarySubtle",
    size: "xs",
    className: "-m-0.5",
    "aria-label": n("close"),
    "data-testid": "clean-nav-desktop-promo-dismiss",
    onClick: () => {
     (0, a3.O)(f), c(!0), l("dismiss")
    },
    children: (0, t.jsx)(al.f, {
     size: 20
    })
   });
  if (o) return null;
  if (!s || "download" === e.desktop_promo_state) {
   if (!s && !m) return null;
   let e = s ? "cleanLeftNavDownloadState" : "cleanLeftNavControl";
   return (0, t.jsxs)("div", {
    "data-testid": "clean-nav-desktop-promo",
    className: "flex w-full flex-col rounded-lg border border-clean-border bg-clean-surface p-3",
    children: [(0, t.jsxs)("span", {
     className: "flex items-start justify-between gap-1 font-semibold text-clean-surface-foreground text-sm leading-5",
     children: [a("title"), s && g]
    }), (0, t.jsx)("span", {
     className: "pt-1 text-clean-secondary-foreground text-xs leading-4",
     children: a("description")
    }), (0, t.jsxs)("button", {
     type: "button",
     "data-testid": "clean-nav-desktop-promo-download",
     onClick: () => h(e),
     className: "mt-3 flex w-fit items-center gap-1 font-semibold text-clean-accent-text text-xs leading-4 hover:underline",
     children: [a("download"), (0, t.jsx)(a9.f, {
      size: 12
     })]
    })]
   })
  }
  return "hidden" === e.desktop_promo_state ? null : (0, t.jsxs)("div", {
   "data-testid": "clean-nav-desktop-promo",
   className: "flex w-full flex-col rounded-lg border border-clean-border bg-clean-surface p-3",
   children: [(0, t.jsxs)("span", {
    className: "flex items-start justify-between gap-1 font-semibold text-clean-surface-foreground text-sm leading-5",
    children: [a("signInTitle"), g]
   }), (0, t.jsx)("span", {
    className: "pt-1 text-clean-secondary-foreground text-xs leading-4",
    children: a("signInDescription")
   }), (0, t.jsxs)("button", {
    type: "button",
    "data-testid": "clean-nav-desktop-promo-open",
    onClick: () => {
     (0, a3.a)("desktopPromoOpenApp", f), (0, na.i)(`/${K.H.SIGNIN}`), (0, y.L)(e => {
      let n = e.setTimeout(() => {
        e.removeEventListener("blur", i), (0, em.a)((0, t.jsx)(ej.F, {
         description: a("openAppError"),
         showCloseIcon: !0
        }))
       }, tz._),
       i = () => e.clearTimeout(n);
      e.addEventListener("blur", i, {
       once: !0
      })
     })
    },
    className: "flex items-center gap-1 pt-2 font-semibold text-clean-accent-text text-xs leading-4 hover:underline",
    children: [a("openApp"), (0, t.jsx)(a9.f, {
     size: 16
    })]
   }), (0, t.jsxs)("span", {
    className: "mt-4 text-clean-secondary-foreground text-xs leading-4",
    children: [a("needApp"), " ", (0, t.jsx)("button", {
     type: "button",
     "data-testid": "clean-nav-desktop-promo-download-again",
     onClick: () => h("cleanLeftNavSignInState"),
     className: "font-semibold text-clean-accent-text hover:underline",
     children: a("downloadAgain")
    })]
   })]
  })
 }
 let nr = w.L / 1e3,
  ns = {
   mode: "popLayout",
   anchorY: "bottom",
   initial: !1
  };

 function nl({
  isResizing: e = !1,
  recorderFloorRef: n
 }) {
  var i;
  let r, o = (0, d.r)("clean-left-nav"),
   {
    user: c
   } = (0, th.f)(),
   {
    expanded: f
   } = (0, _.f)(),
   {
    isInline: x
   } = (0, j.f)(),
   h = (0, tx.E)(),
   v = (0, l.f)(),
   [b, y] = (0, s.q)(k.E),
   C = "open" === b,
   E = () => y(e => "open" === e ? "closing" : e),
   S = (0, u.useRef)(null);
  (0, u.useEffect)(() => () => y("closed"), [y]);
  let T = (0, u.useRef)(null);
  (0, p.f)(() => {
   E(), T.current?.focus()
  }, C), (0, u.useEffect)(() => {
   C && S.current?.querySelector('[data-testid="clean-nav-account-menu"] :is(a[href], button, input)')?.focus()
  }, [C]), (0, g.f)(S, E, {
   enabled: C,
   excludeSelectors: ['[role="separator"]', '[data-testid="clean-notification-menu"]']
  });
  let {
   isCollapsed: P,
   showMonthlyMinutes: A,
   isCollapsedBellVisible: z,
   showExpandedBell: D,
   onPlanCardExitComplete: L
  } = function({
   isInline: e,
   expanded: t,
   screenHeight: a,
   shouldDelayBell: n
  }) {
   let i = e && !t,
    r = !i && "tall" === a,
    s = (0, N.f)({
     canRender: !i,
     isCollapsed: i,
     shouldDelay: n
    }),
    l = !i && s,
    [o, c] = (0, u.useState)(r);
   r && !o && c(!0);
   let d = i && !o;
   return {
    isCollapsed: i,
    showMonthlyMinutes: r,
    isCollapsedBellVisible: d,
    showExpandedBell: l,
    onPlanCardExitComplete: () => c(!1)
   }
  }({
   isInline: x,
   expanded: f,
   screenHeight: h,
   shouldDelayBell: x && !v && !e
  }), R = {
   initial: {
    opacity: 0
   },
   animate: {
    opacity: 1,
    transition: {
     ...r = {
      duration: (i = v || e) ? 0 : tf.O.fast,
      ease: "easeOut"
     },
     delay: i ? 0 : nr
    }
   },
   exit: {
    opacity: 0,
    transition: r
   },
   style: {
    minWidth: w.E
   }
  };
  if (!c) return null;
  let O = `${c.first_name} ${c.last_name}`,
   {
    enterTransition: F,
    exitTransition: M
   } = function({
    isResizing: e,
    reduce: t
   }) {
    return {
     enterTransition: {
      duration: e || t ? 0 : w.L / 1e3,
      ease: "easeOut"
     },
     exitTransition: {
      duration: e || t ? 0 : w.L / 2 / 1e3,
      ease: "easeOut"
     }
    }
   }({
    isResizing: e,
    reduce: v
   }),
   {
    buttonClassName: U,
    bellSlotClassName: $
   } = function({
    isCollapsed: e,
    isInline: t
   }) {
    return {
     buttonClassName: (0, a.P)("group/account flex min-h-[48px] items-center", e ? "w-full" : "min-w-0 flex-1"),
     bellSlotClassName: (0, a.P)(t ? "mr-0" : "mr-0.5", "relative flex min-h-[48px] w-8 shrink-0 items-center justify-center rounded-l-none rounded-r-[10px] transition-colors after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-clean-interaction-hover after:opacity-0 after:transition-opacity group-hover:bg-clean-interaction-hover hover:after:opacity-100 group-has-[[aria-expanded=true]]:bg-clean-interaction-pressed")
    }
   }({
    isCollapsed: P,
    isInline: x
   }),
   G = (0, t.jsx)(to.E, {
    size: "xxs",
    imageUrl: c.user?.avatar_url,
    name: O,
    hideTooltip: !0
   }),
   B = (0, t.jsx)(m.SectionalErrorBoundary, {
    loggerName: "clean-nav-notification-bell",
    children: (0, t.jsx)(a6, {
     onTriggerClick: E
    })
   });
  return (0, t.jsxs)("div", {
   ref: S,
   className: "relative shrink-0 pb-2",
   children: [(0, t.jsx)("div", {
    ref: n,
    "data-adhoc-player-floor": !0,
    "aria-hidden": !0,
    className: "h-0"
   }), (0, t.jsx)(td.f, {
    ...ns,
    children: !P && (0, t.jsx)(tu.f.div, {
     ...R,
     className: "px-2 empty:hidden",
     children: (0, t.jsx)(m.SectionalErrorBoundary, {
      loggerName: "clean-get-started",
      children: (0, t.jsx)(ax, {})
     })
    }, "clean-nav-get-started")
   }), (0, t.jsx)(td.f, {
    ...ns,
    children: !P && (0, t.jsx)(tu.f.div, {
     ...R,
     className: "px-2 pb-2 empty:hidden",
     children: (0, t.jsx)(m.SectionalErrorBoundary, {
      loggerName: "clean-left-nav-desktop-promo",
      children: (0, t.jsx)(nn, {})
     })
    }, "clean-nav-desktop-promo")
   }), (0, t.jsx)(td.f, {
    ...ns,
    onExitComplete: L,
    children: A && (0, t.jsx)(tu.f.div, {
     ...R,
     className: "px-2 pb-2 empty:hidden",
     children: (0, t.jsx)(m.SectionalErrorBoundary, {
      loggerName: "clean-left-nav-minutes",
      children: (0, t.jsx)(tp.f, {
       isCollapsed: !1,
       bordered: !0,
       compact: !0,
       hideWhenEmpty: !0
      })
     })
    }, "clean-nav-plan-card")
   }), (0, t.jsx)(td.f, {
    ...ns,
    children: !P && (0, t.jsx)(tu.f.div, {
     ...R,
     className: "px-2 pb-2 empty:hidden",
     children: (0, t.jsx)(m.SectionalErrorBoundary, {
      loggerName: "clean-left-nav-invite-team",
      children: (0, t.jsx)(a_, {})
     })
    }, "clean-nav-invite-team")
   }), (0, t.jsx)("div", {
    className: "px-2",
    children: (0, t.jsxs)("div", {
     className: "relative",
     children: [(0, t.jsx)(td.f, {
      mode: "popLayout",
      anchorY: "bottom",
      children: z && (0, t.jsx)(tu.f.div, {
       initial: {
        opacity: 0
       },
       animate: {
        opacity: 1,
        transition: F
       },
       exit: {
        opacity: 0,
        transition: M
       },
       className: "mb-2 ml-0.5 flex h-8 w-10 items-center justify-center rounded-[10px] hover:bg-clean-interaction-hover has-[[aria-expanded=true]]:bg-clean-interaction-pressed",
       children: B
      }, "collapsed-bell-slot")
     }), (0, t.jsx)("div", {
      className: (0, a.P)("h-px bg-clean-border", P && "mx-0.5")
     }), (0, t.jsxs)("div", {
      className: "relative mt-2",
      children: [(0, t.jsx)(tm, {
       open: C,
       transformOrigin: "bottom left",
       "data-testid": "clean-nav-account-menu",
       onExitComplete: () => y(e => "closing" === e ? "closed" : e),
       className: "absolute bottom-full left-0 z-[950] mb-1 max-h-[calc(100vh-24px)] w-[224px] overflow-y-auto rounded-lg border border-clean-border bg-clean-popover p-1 shadow-clean-400 clean-scrollbar",
       children: (0, t.jsx)(ar, {
        onClose: E,
        user: c
       })
      }), (0, t.jsxs)("div", {
       className: "group flex min-h-[48px] items-center gap-px",
       children: [(0, t.jsx)("button", {
        ref: T,
        type: "button",
        "data-testid": "clean-nav-account",
        "aria-haspopup": "menu",
        "aria-expanded": C,
        "aria-label": o("accountMenuAriaLabel"),
        onClick: () => C ? E() : y("open"),
        className: U,
        children: P ? (0, t.jsx)(I.f, {
         caption: O,
         side: "right",
         children: (0, t.jsx)("span", {
          className: "ml-0.5 flex h-8 w-10 items-center justify-center rounded-[10px] transition-colors hover:bg-clean-interaction-hover group-has-[[aria-expanded=true]]:bg-clean-interaction-pressed",
          children: G
         })
        }) : (0, t.jsxs)("span", {
         className: "relative flex min-h-[48px] w-full items-center gap-3 rounded-l-[10px] rounded-r-none py-1.5 pl-3 pr-2.5 transition-colors after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-clean-interaction-hover after:opacity-0 after:transition-opacity group-hover:bg-clean-interaction-hover hover:after:opacity-100 group-has-[[aria-expanded=true]]:bg-clean-interaction-pressed",
         children: [G, (0, t.jsxs)("div", {
          className: "flex min-w-0 flex-1 flex-col items-start group-hover/account:pr-5",
          children: [(0, t.jsx)("span", {
           className: "w-full truncate text-left text-sm font-semibold",
           children: O
          }), (0, t.jsx)("span", {
           className: "w-full truncate text-left text-xs text-clean-secondary-foreground",
           children: c.email
          })]
         }), (0, t.jsx)("span", {
          className: (0, a.P)("pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-clean-secondary-foreground opacity-0 group-hover/account:opacity-100", !v && "transition-opacity duration-base"),
          children: (0, t.jsx)(tc.f, {
           size: 20,
           viewBox: "0 0 24 24"
          })
         })]
        })
       }), !P && (0, t.jsx)("div", {
        className: $,
        children: (0, t.jsx)(td.f, {
         children: D && (0, t.jsx)(tu.f.div, {
          initial: {
           opacity: 0
          },
          animate: {
           opacity: 1,
           transition: F
          },
          exit: {
           opacity: 0,
           transition: M
          },
          children: B
         }, "expanded-bell")
        })
       })]
      })]
     })]
    })
   }), (0, t.jsx)(aG, {}), (0, t.jsx)(tg.f, {})]
  })
 }
 var no = e.i(675235),
  no = no;

 function nc({
  expanded: e,
  className: n
 }) {
  let i = (0, d.r)("clean-left-nav"),
   {
    toggle: r
   } = (0, _.f)(),
   s = i(e ? "toggle.collapse" : "toggle.expand");
  return (0, t.jsx)("button", {
   type: "button",
   "data-testid": "clean-nav-toggle",
   className: (0, a.P)("[-webkit-app-region:no-drag]", n),
   onClick: r,
   "aria-expanded": e,
   "aria-label": s,
   children: (0, t.jsx)(I.f, {
    caption: s,
    side: "right",
    children: (0, t.jsx)("div", {
     className: "flex h-8 w-10 items-center justify-center rounded-[10px] text-clean-secondary-foreground hover:bg-clean-interaction-hover hover:text-clean-foreground [&_svg]:block",
     children: (0, t.jsx)(no.f, {
      size: 20
     })
    })
   })
  })
 }
 var nd = e.i(124447),
  nu = e.i(609311),
  np = e.i(743651),
  nf = e.i(567773),
  nm = e.i(252322);
 e.i(825509);
 var nx = e.i(184582),
  nh = e.i(475213);
 let ng = {
   scale: .7,
   opacity: 0
  },
  nv = {
   scale: 1,
   opacity: 1
  },
  nb = {
   type: "spring",
   bounce: .45,
   duration: .4
  };

 function ny({
  children: e
 }) {
  let a = (0, l.f)();
  return (0, t.jsx)(tu.f.span, {
   className: "inline-flex",
   initial: !1 === a && ng,
   animate: nv,
   transition: nb,
   children: e
  })
 }
 var nj = e.i(206877),
  n_ = e.i(130368),
  nN = e.i(654773);
 let nk = "#8896AA",
  nw = 2 * Math.PI,
  nC = (e, t, a, n, i) => {
   if (0 === a) {
    i.fillStyle = n, i.beginPath(), i.arc(e, t, 1.5, 0, nw), i.fill();
    return
   }
   i.lineWidth = 3, i.strokeStyle = n, i.lineCap = "round", i.beginPath(), i.moveTo(e, t + a), i.lineTo(e, t - a), i.stroke()
  },
  nE = (e, t, a, n, i) => {
   i.clearRect(0, 0, e, t);
   for (let e = 0; e < a; e++) nC(6.9 * e + 1.5, t / 2, 0, n, i)
  },
  nS = (0, u.memo)(function({
   width: e,
   height: a
  }) {
   let {
    hasManualRecording: n,
    recorderState: i
   } = (0, nh.useRecording)(), r = (0, u.useRef)(null), s = (0, u.useRef)(nk), l = n && i !== nx.F.NOT_STARTED && i !== nx.F.STOPPED, {
    width: o
   } = (0, nj.f)({
    ref: r
   });
   (0, u.useRef)(o).current = o;
   let c = Math.floor(((o ?? 0) + 3.9) / 6.9),
    d = (0, u.useRef)(null),
    p = (0, u.useRef)([]),
    {
     readProcessedWaveform: f
    } = (0, nN.f)(c, {
     disableCenterEmphasis: !0,
     disableCurveSmoothing: !0
    });
   (0, u.useEffect)(() => {
    if (d.current === c) return;
    d.current = c;
    let e = [];
    for (let t = 0; t < c; t++) e.push(6.9 * t + 1.5);
    p.current = e
   }, [c]);
   let m = (0, u.useCallback)((t, n) => {
     let i = (0, y.h)(e => e.devicePixelRatio || 1, 1);
     t.width = e * i, t.height = a * i, n.scale(i, i), s.current = (0, y.h)(e => e.getComputedStyle(t).getPropertyValue("--clean-muted-foreground"), "").trim() || nk
    }, [e, a]),
    x = (0, u.useCallback)((t, n) => {
     m(t, n), nE(e, a, d.current ?? 0, s.current, n)
    }, [e, a]),
    h = (0, u.useCallback)((t, n, i) => {
     let r = d.current ?? 0,
      l = f(i);
     if (l && l.length) {
      n.clearRect(0, 0, e, a);
      let t = a / 2,
       i = t - 1.5,
       o = Math.min(l.length, r);
      for (let e = 0; e < o; e++) nC(p.current[e], t, i * Math.abs(l[e]), s.current, n)
     } else nE(e, a, r, s.current, n)
    }, [e, a, f]),
    g = (0, u.useCallback)((t, n) => {
     nE(e, a, d.current ?? 0, s.current, n)
    }, [e, a]),
    {
     canvasRef: v
    } = (0, n_.f)({
     isEnabled: l,
     onInit: x,
     draw: h,
     onTeardown: g,
     options: {
      maxFps: 60
     }
    });
   return (0, u.useEffect)(() => {
    let e = v.current,
     t = e?.getContext("2d");
    e && t && m(e, t)
   }, [v, m]), (0, t.jsx)("div", {
    ref: r,
    className: "min-w-0 opacity-[0.38]",
    children: (0, t.jsx)("canvas", {
     ref: v,
     style: {
      width: e,
      height: a
     }
    })
   })
  });

 function nI(e) {
  return (0, t.jsx)(nd.m, {
   fallback: null,
   onError: (0, nu.f)({
    loggerName: "media-controls",
    eventName: "MediaControlsError",
    section: "RecorderDockedCleanVisualization"
   }),
   children: (0, t.jsx)(nS, {
    ...e
   })
  })
 }
 var nT = e.i(112102);
 let nP = "rounded-sm py-1 text-xs";

 function nA({
  className: e
 }) {
  let n = (0, d.r)("recording.adhoc_recording"),
   {
    hasManualRecording: i,
    activeRecordingId: r,
    controlDisplayState: s = nx.F.NOT_STARTED,
    stopRecording: l,
    pauseRecording: o,
    resumeRecording: c
   } = (0, nh.useRecording)(),
   u = s === nx.F.STARTING || s === nx.F.STOPPING,
   p = s === nx.F.PAUSING,
   f = s === nx.F.RESUMING,
   m = s === nx.F.PAUSED || s === nx.F.RESUMING,
   x = s === nx.F.RECORDING || s === nx.F.PAUSING,
   h = s === nx.F.STARTING || s === nx.F.PAUSING || s === nx.F.RESUMING || s === nx.F.STOPPING,
   g = s === nx.F.STOPPED || s === nx.F.STOPPING || s === nx.F.NOT_STARTED;
  return i ? (0, t.jsxs)("div", {
   className: (0, a.P)("flex w-full flex-col items-center gap-2 rounded-lg border border-clean-border bg-clean-surface pt-4 px-1 pb-3 shadow-md", e),
   "data-testid": "clean-recorder-collapsed",
   children: [(0, t.jsx)(I.f, {
    side: "right",
    sideOffset: 4,
    disableHoverableContent: !0,
    caption: n("stop_button_label"),
    className: nP,
    children: (0, t.jsx)(S.f, {
     variant: "critical",
     size: "md",
     shape: "circle",
     "data-pip-control": "true",
     className: "transition-transform hover:scale-110",
     "data-testid": "clean-record-stop-button",
     onClick: () => l(),
     disabled: g,
     children: (0, t.jsx)(ny, {
      children: (0, t.jsx)("span", {
       className: "size-3 rounded-[2px] bg-current"
      })
     })
    })
   }), (0, t.jsx)(nI, {
    width: 32,
    height: 20
   }), !!r && (0, t.jsx)("span", {
    className: "text-sm tabular-nums text-clean-secondary-foreground",
    children: (0, t.jsx)(nT.f, {
     clientRecordingId: r,
     classNames: "items-center"
    })
   }), u && (0, t.jsx)(np.f, {
    "data-testid": "clean-recorder-loading",
    size: "xxsm",
    className: "[&>circle]:stroke-transparent"
   }), x && (0, t.jsx)(I.f, {
    side: "right",
    sideOffset: 4,
    disableHoverableContent: !0,
    caption: n("pause_button_label"),
    className: nP,
    children: (0, t.jsx)(S.f, {
     variant: "play",
     size: "md",
     "data-pip-control": "true",
     "data-testid": "clean-record-pause-button",
     onClick: () => o(),
     disabled: h && !p,
     loading: p,
     "aria-label": n("pause_button_label"),
     children: (0, t.jsx)(ny, {
      children: (0, t.jsx)(nf.f, {
       size: 20
      })
     })
    })
   }), m && (0, t.jsx)(I.f, {
    side: "right",
    sideOffset: 4,
    disableHoverableContent: !0,
    caption: n("resume_button_label"),
    className: nP,
    children: (0, t.jsx)(S.f, {
     variant: "play",
     size: "md",
     "data-pip-control": "true",
     "data-testid": "clean-record-resume-button",
     onClick: () => c(),
     disabled: h && !f,
     loading: f,
     "aria-label": n("resume_button_label"),
     children: (0, t.jsx)(ny, {
      children: (0, t.jsx)(nm.f, {
       size: 20
      })
     })
    })
   })]
  }) : null
 }
 var nz = e.i(261684),
  nD = e.i(135130);
 let nL = "rounded-sm py-1 text-xs";

 function nR({
  className: e
 }) {
  let n = (0, d.r)("recording.adhoc_recording"),
   {
    hasManualRecording: i,
    activeRecordingId: r,
    activeOtid: s,
    controlDisplayState: l = nx.F.NOT_STARTED,
    stopRecording: o,
    pauseRecording: c,
    resumeRecording: u,
    returnToRecordingPage: p
   } = (0, nh.useRecording)(),
   f = l === nx.F.STARTING || l === nx.F.STOPPING,
   m = l === nx.F.PAUSING,
   x = l === nx.F.RESUMING,
   h = l === nx.F.PAUSED || l === nx.F.RESUMING,
   g = l === nx.F.RECORDING || l === nx.F.PAUSING,
   v = l === nx.F.STARTING || l === nx.F.PAUSING || l === nx.F.RESUMING || l === nx.F.STOPPING,
   b = l === nx.F.STOPPED || l === nx.F.STOPPING || l === nx.F.NOT_STARTED;
  return i ? (0, t.jsxs)("div", {
   className: (0, a.P)("flex w-full flex-col rounded-lg border border-clean-border bg-clean-surface pt-1 px-3 pb-3 shadow-md", e),
   children: [(0, t.jsxs)("div", {
    className: "flex h-10 flex-row items-center justify-between gap-2",
    children: [s && (0, t.jsx)(nD.f, {
     className: "min-w-0 flex-1 text-clean-surface-foreground",
     otid: s
    }), (0, t.jsx)(I.f, {
     sideOffset: 4,
     disableHoverableContent: !0,
     caption: n("expand_button_label"),
     className: nL,
     children: (0, t.jsx)(S.f, {
      variant: "play",
      size: "sm",
      "data-pip-control": "true",
      className: "rounded-lg",
      onClick: () => p(),
      children: (0, t.jsx)(nz.f, {
       size: 19,
       strokeWidth: 2.25
      })
     })
    })]
   }), (0, t.jsxs)("div", {
    className: "flex flex-row items-center justify-between gap-2",
    children: [(0, t.jsxs)("div", {
     className: "flex flex-row items-center gap-2",
     children: [(0, t.jsx)(nI, {
      width: 38,
      height: 20
     }), !!r && (0, t.jsx)("span", {
      className: "text-sm tabular-nums text-clean-secondary-foreground",
      children: (0, t.jsx)(nT.f, {
       clientRecordingId: r,
       classNames: "items-center"
      })
     })]
    }), (0, t.jsxs)("div", {
     className: "flex flex-row items-center gap-2",
     children: [f && (0, t.jsx)(np.f, {
      "data-testid": "clean-recorder-loading",
      size: "xxsm",
      className: "[&>circle]:stroke-transparent"
     }), g && (0, t.jsx)(I.f, {
      sideOffset: 4,
      disableHoverableContent: !0,
      caption: n("pause_button_label"),
      className: nL,
      children: (0, t.jsx)(S.f, {
       variant: "play",
       size: "md",
       "data-pip-control": "true",
       "data-testid": "clean-record-pause-button",
       onClick: () => c(),
       disabled: v && !m,
       loading: m,
       "aria-label": n("pause_button_label"),
       children: (0, t.jsx)(ny, {
        children: (0, t.jsx)(nf.f, {
         size: 20
        })
       })
      })
     }), h && (0, t.jsx)(I.f, {
      sideOffset: 4,
      disableHoverableContent: !0,
      caption: n("resume_button_label"),
      className: nL,
      children: (0, t.jsx)(S.f, {
       variant: "play",
       size: "md",
       "data-pip-control": "true",
       "data-testid": "clean-record-resume-button",
       onClick: () => u(),
       disabled: v && !x,
       loading: x,
       "aria-label": n("resume_button_label"),
       children: (0, t.jsx)(ny, {
        children: (0, t.jsx)(nm.f, {
         size: 20
        })
       })
      })
     }), (0, t.jsx)(I.f, {
      sideOffset: 4,
      disableHoverableContent: !0,
      caption: n("stop_button_label"),
      className: nL,
      children: (0, t.jsx)(S.f, {
       variant: "critical",
       size: "md",
       shape: "circle",
       "data-pip-control": "true",
       className: "transition-transform hover:scale-110",
       "data-testid": "clean-record-stop-button",
       onClick: () => o(),
       disabled: b,
       children: (0, t.jsx)(ny, {
        children: (0, t.jsx)("span", {
         className: "size-3 rounded-[2px] bg-current"
        })
       })
      })
     })]
    })]
   })]
  }) : null
 }
 let nO = (0, u.memo)(function({
  className: e,
  layout: a = "expanded"
 }) {
  return "collapsed" === a ? (0, t.jsx)(nA, {
   className: e
  }) : (0, t.jsx)(nR, {
   className: e
  })
 });

 function nF(e) {
  return (0, t.jsx)(nd.m, {
   fallback: null,
   onError: (0, nu.f)({
    loggerName: "media-controls",
    eventName: "MediaControlsError",
    section: "RecorderDockedClean"
   }),
   children: (0, t.jsx)(nO, {
    ...e
   })
  })
 }
 var nM = e.i(539106);

 function nU({
  elements: e,
  layout: n = "expanded"
 }) {
  let i = (0, s.F)(k.l),
   r = (0, s.f)(),
   l = (0, u.useRef)(null),
   o = (0, u.useCallback)(e => {
    e ? (l.current = e, i(e)) : r.get(k.l) === l.current && i(null)
   }, [i, r]);
  return (0, t.jsx)(nM.f, {
   "data-testid": "clean-recorder-floating",
   elements: e,
   layout: n,
   zIndex: tr.v,
   onRest: o,
   children: e => (0, t.jsx)(nF, {
    layout: n,
    className: (0, a.P)(e && "shadow-lg", "transition-shadow")
   })
  })
 }
 var n$ = e.i(867599);

 function nG({
  elements: e
 }) {
  let a = function() {
    let {
     hasManualRecording: e,
     isAtRecordingPage: t,
     recorderState: a = nx.F.NOT_STARTED
    } = (0, nh.useRecording)(), {
     beenToRecordingPage: n
    } = (0, n$.useRecordingNavigation)();
    return !!e && a !== nx.F.NOT_STARTED && a !== nx.F.STARTING && a !== nx.F.STOPPED && !t && !!n
   }(),
   {
    expanded: n
   } = (0, _.f)(),
   {
    isInline: i
   } = (0, j.f)(),
   r = (0, l.f)(),
   s = i && !n,
   o = i || n,
   [c, d] = (0, u.useState)(n),
   [p, f] = (0, u.useState)(!1);
  return c !== n && (d(n), f(!r)), (0, u.useEffect)(() => {
   if (!p) return;
   let e = setTimeout(() => f(!1), w.L);
   return () => clearTimeout(e)
  }, [p, n]), (0, t.jsx)(td.f, {
   children: a && !p && o ? (0, t.jsx)(nU, {
    elements: e,
    layout: s ? "collapsed" : "expanded"
   }, s ? "collapsed" : "floating") : null
  })
 }

 function nB({
  elements: e
 }) {
  return (0, t.jsx)(nd.m, {
   fallback: null,
   onError: (0, nu.f)({
    loggerName: "clean-left-nav",
    eventName: "CleanRecorderMiniPlayerError",
    section: "CleanRecorderMiniPlayer"
   }),
   children: (0, t.jsx)(nG, {
    elements: e
   })
  })
 }
 e.s(["f", 0, function() {
  let e = (0, d.r)("clean-left-nav"),
   C = (0, l.f)(),
   E = (0, u.useRef)(null),
   [S, I] = (0, u.useState)(null),
   [T, P] = (0, u.useState)(null),
   [A, z] = (0, u.useState)(null),
   [D, L] = (0, u.useState)(null),
   R = (0, s.F)(k.Y);
  (0, u.useEffect)(() => (R({
   nav: S,
   scrollContainer: T,
   ceiling: A,
   floor: D
  }), () => R(null)), [R, S, T, A, D]);
  let O = (0, u.useCallback)(e => {
    E.current = e, I(e)
   }, []),
   F = (0, u.useRef)(null),
   {
    expanded: M,
    changeSource: U,
    setExpanded: $
   } = (0, _.f)(),
   {
    breakpoint: G,
    showOverlay: B,
    isInline: H
   } = (0, j.f)(),
   {
    isNear: W,
    isClose: K
   } = (0, h.f)({
    containerRef: E,
    handleRef: F,
    enabled: H && M,
    closeTolerance: b.y,
    edgeTolerance: b.t
   }),
   q = function({
    containerRef: e,
    enabled: t
   }) {
    let [a, n] = (0, u.useState)(!1);
    return (0, u.useEffect)(() => {
     if (!t) return void n(!1);
     let a = (0, y.h)(e => e, void 0);
     if (!a) return void n(!1);
     let i = e.current,
      r = document.querySelector('[data-testid="right-sidebar-root"]'),
      s = () => {
       if (!i) return void n(!1);
       let e = i.getBoundingClientRect().right,
        t = r?.getBoundingClientRect();
       n(!!t && t.width > 0 && t.left <= e + 16)
      };
     s();
     let l = "u" > typeof ResizeObserver ? new ResizeObserver(s) : null;
     return l && i && l.observe(i), l && r && l.observe(r), a.addEventListener("resize", s), () => {
      l?.disconnect(), a.removeEventListener("resize", s)
     }
    }, [e, t]), a
   }({
    containerRef: E,
    enabled: H && M
   }),
   Q = (0, u.useCallback)(() => (function(e) {
    if (!e) return w.P;
    let t = e.offsetWidth,
     a = e.ownerDocument.createRange(),
     n = w.E;
    for (let i of e.querySelectorAll("[data-nav-label]")) a.selectNodeContents(i), n = Math.max(n, t - i.clientWidth + a.getBoundingClientRect().width + 10);
    return n > w.E ? Math.min(Math.ceil(n), w.P) : w.P
   })(E.current), []),
   {
    width: Y,
    dragHandleProps: V,
    isResizing: J
   } = (0, x.a)({
    enabled: H && M,
    minWidth: w.E,
    maxWidth: w.P,
    getToggleMaxWidth: Q,
    initialWidth: w.u,
    step: w.A,
    direction: "end",
    toggleOnClick: !0,
    getDragHandleClassName: ({
     isResizing: e,
     atMinWidth: t,
     atMaxWidth: n
    }) => (0, a.P)("absolute left-full top-1/2 z-[60] h-[33vh] w-6 -translate-y-1/2", (0, b.m)({
     isVisible: W && !q || e,
     isClose: K && !q || e,
     variant: "nav"
    }), (0, b.U)(e, t, n))
   }),
   Z = () => (0, r.z)("General_ButtonAction", {
    UIElementID: "resize",
    Screen: "sideNav"
   }),
   X = V && {
    ...V,
    onPointerUp: e => {
     let t = e.currentTarget.hasPointerCapture(e.pointerId);
     V.onPointerUp(e), t && Z()
    },
    onKeyDown: e => {
     V.onKeyDown(e), e.defaultPrevented && !e.repeat && Z()
    }
   },
   ee = (0, u.useRef)("web"),
   et = ee.current !== G;
  (0, u.useLayoutEffect)(() => {
   ee.current !== G && (ee.current = G, "web" === G ? (0, k.e)() && $(!0, "system") : $(!1, "system"))
  }, [G, $]);
  let ea = (0, s.y)(k.I),
   [en, ei] = (0, u.useState)(!1),
   er = (0, u.useRef)(en);
  (0, u.useEffect)(() => {
   er.current = en
  }, [en]);
  let [es, el] = (0, u.useState)(!1);
  (0, u.useEffect)(() => {
   el(!0)
  }, []);
  let eo = (0, u.useRef)(M),
   ec = (0, u.useRef)(Y),
   ed = eo.current !== M,
   eu = ec.current !== Y,
   ep = (0, u.useRef)(!1);
  (0, u.useEffect)(() => {
   (ed || eu) && (ep.current = !0), eo.current = M, ec.current = Y
  }, [M, ed, Y, eu]);
  let ef = es && (ed || eu || ep.current) && !J && !et && !(ed && "system" === U) && !C,
   em = !M && ed,
   ex = (0, u.useRef)(!1);
  (0, u.useEffect)(() => {
   !M && es && "init" !== U && (ex.current = er.current)
  }, [U, M, es]);
  let eh = !M && en && !em && !ex.current,
   eg = (0, u.useCallback)(() => $(!1, "user"), [$]);
  (0, p.f)(eg, B), (0, g.f)(E, eg, {
   enabled: B,
   excludePortals: !0
  });
  let ev = (0, c.usePathname)(),
   eb = (0, u.useRef)(ev);
  (0, u.useEffect)(() => {
   eb.current !== ev && (eb.current = ev, B && eg())
  }, [ev, B, eg]);
  let ey = "mobile" === G ? 0 : "tablet" === G ? w.t : M ? Y : w.t,
   ej = H ? M ? Y : w.t : w.v,
   e_ = (0, N.f)({
    canRender: !0,
    isCollapsed: H && !M,
    shouldDelay: !C
   }),
   eN = {
    width: `${ey}px`,
    transition: ef ? `width ${w.L}ms ${v.W}` : "none"
   },
   ek = {
    width: `${ej}px`,
    ...!e_ && {
     "--clean-nav-expand-width": `${ej}px`
    },
    transition: ef ? `transform ${w.L}ms ${v.W}, width ${w.L}ms ${v.W}` : "none"
   };
  return (0, t.jsxs)(m.SectionalErrorBoundary, {
   loggerName: "clean-left-nav",
   children: [B && (0, t.jsx)(n.f, {
    dimNativeTabs: !0,
    className: "z-[800]",
    onClick: eg
   }), (0, t.jsxs)("nav", {
    ref: O,
    "aria-label": "Primary",
    "data-testid": "left-nav-bar",
    "data-bounds-occluder": !0,
    "aria-hidden": !H && !M,
    inert: !H && !M || void 0,
    className: "relative h-full text-clean-foreground",
    style: eN,
    children: [(0, t.jsxs)("div", {
     className: (0, a.P)("flex flex-col h-full bg-clean-secondary", "web" === G ? ["relative w-full", ea ? "overflow-visible" : "overflow-hidden"] : ["absolute left-0 top-0 z-[900] transform", M && "rounded-r-2xl", "mobile" !== G || M ? "translate-x-0" : "-translate-x-full"]),
     style: ek,
     "data-testid": "clean-left-nav-panel",
     onMouseEnter: () => ei(!0),
     onMouseLeave: () => {
      ei(!1), ex.current = !1
     },
     onFocus: () => {
      ei(!0), ex.current = !1
     },
     onBlur: e => {
      e.currentTarget.contains(e.relatedTarget) || (ei(!1), ex.current = !1)
     },
     children: [(0, t.jsxs)("div", {
      className: "relative flex h-[60px] translate-y-[3px] items-center px-2.5",
      children: [(0, t.jsx)(o.default, {
       href: "/home",
       "data-testid": "otter-logo",
       "aria-label": e("otterLogoAriaLabel"),
       className: (0, a.P)("absolute top-1/2 left-2.5 -translate-y-1/2 transition-[transform,opacity] ease-out", C ? "duration-0" : "duration-slow", M ? "translate-x-[9px]" : "-translate-x-px", eh ? "pointer-events-none opacity-0" : "opacity-100"),
       children: (0, t.jsx)("span", {
        className: (0, a.P)("block origin-left text-clean-accent-text transition-transform ease-out", C ? "duration-0" : "duration-slow", M ? "scale-100" : "scale-[0.875]"),
        children: (0, t.jsx)(i.f, {
         className: "block",
         width: 48
        })
       })
      }), M ? (0, t.jsx)("div", {
       className: "absolute top-1/2 right-2 -translate-y-1/2",
       children: (0, t.jsx)(nc, {
        expanded: !0
       })
      }, "nav-toggle-expanded") : (0, t.jsx)("div", {
       className: (0, a.P)("absolute left-2.5 top-1/2 flex h-[38px] w-10 -translate-y-1/2 items-center justify-center transition-opacity duration-fast", eh ? "opacity-100" : "pointer-events-none opacity-0"),
       children: (0, t.jsx)(nc, {
        expanded: !1
       })
      }, "nav-toggle-collapsed")]
     }), (0, t.jsxs)("div", {
      ref: P,
      "data-testid": "clean-nav-body",
      className: "flex flex-1 min-h-0 flex-col",
      children: [(0, t.jsx)(tl, {
       recorderCeilingRef: z,
       isNavHovered: en || !H
      }), (0, t.jsx)(nl, {
       isResizing: J,
       recorderFloorRef: L
      })]
     })]
    }), (0, t.jsx)(nB, {
     elements: {
      nav: S,
      scrollContainer: T,
      ceiling: A,
      floor: D
     }
    }), H && M && X && (0, t.jsx)(f.f, {
     side: "right",
     isResizing: J,
     value: X["aria-valuenow"],
     min: X["aria-valuemin"],
     max: Q(),
     children: (0, t.jsx)("div", {
      ...X,
      ref: F,
      style: b.I
     })
    })]
   })]
  })
 }], 552509)
}, 536158, 866380, 896333, 869796, 588797, e => {
 "use strict";
 var t = e.i(824504),
  a = e.i(348855),
  n = e.i(606214),
  i = e.i(108186),
  r = e.i(778733),
  s = e.i(698176);

 function l() {
  return !1 !== (0, r.k)(s.f, !0, !0)
 }
 let o = (0, n.g)(l()),
  c = (0, n.g)(e => e(o), (e, t, a) => {
   t(o, a), (0, r.O)(s.f, String(a), !0, !0)
  }),
  d = (0, n.g)("init");
 (0, n.g)(!1);
 let u = (0, n.g)("closed"),
  p = (0, n.g)(e => "closed" !== e(u)),
  f = (0, n.g)(null),
  m = (0, n.g)(null),
  x = (0, i.N)("clean-left-nav-get-started-collapsed", !1, void 0, {
   getOnInit: !0
  });
 e.s(["q", 0, o, "X", 0, x, "I", 0, p, "E", 0, u, "y", 0, d, "_", 0, c, "Y", 0, f, "l", 0, m, "e", 0, l], 866380), e.s(["f", 0, function() {
  let e = (0, t.y)(a.T),
   n = (0, t.y)(c),
   i = "web" === e || "tablet" === e && !n;
  return {
   breakpoint: e,
   showOverlay: !i && n,
   isInline: i
  }
 }], 896333);
 var h = e.i(899824),
  g = e.i(146524);
 e.s(["f", 0, function() {
  let e = (0, t.y)(c),
   a = (0, t.F)(c),
   n = (0, t.F)(o),
   [i, r] = (0, t.q)(d),
   s = (0, g.useCallback)((t, i = "user") => {
    r(i), "user" === i ? (t !== e && (0, h.z)("General_ButtonAction", {
     UIElementID: t ? "sideNavExpand" : "sideNavCollapse",
     Screen: "sideNav"
    }), a(t)) : n(t)
   }, [e, a, n, r]),
   l = (0, g.useCallback)(() => {
    s(!e, "user")
   }, [e, s]);
  return {
   expanded: e,
   toggle: l,
   changeSource: i,
   setExpanded: s
  }
 }], 869796), e.s(["f", 0, function({
  canRender: e,
  isCollapsed: t,
  shouldDelay: a
 }) {
  let [n, i] = (0, g.useState)(t), [r, l] = (0, g.useState)(!1);
  return n !== t && (i(t), l(!t && a)), (0, g.useEffect)(() => {
   if (!r) return;
   let e = setTimeout(() => l(!1), s.L);
   return () => clearTimeout(e)
  }, [r]), e && !r
 }], 588797), e.s([], 536158)
}, 187220, e => {
 "use strict";
 e.i(539106), e.i(552509), e.i(536158), e.i(866380), e.i(698176), e.s([])
}, 698176, e => {
 "use strict";
 e.i(348855), e.s(["L", 0, 300, "t", 0, 60, "f", 0, "cleanLeftNavExpanded", "u", 0, 240, "P", 0, 480, "E", 0, 240, "v", 0, 300, "A", 0, 16])
}, 529118, 897679, e => {
 "use strict";
 var t = e.i(215435),
  a = e.i(899824),
  n = e.i(146524);
 e.s(["a", 0, function(e, n) {
  (0, a.z)((0, t.VY)({
   Screen: "sideNav",
   UIInteractionType: "primaryActivate",
   UIElementID: e,
   SourceType: n
  }))
 }, "O", 0, function(e) {
  (0, a.z)((0, t.B1)({
   UIElementID: "desktopPromoLeftNav",
   SourceType: e
  }))
 }, "F", 0, function(e) {
  (0, n.useEffect)(() => {
   e && (0, a.z)((0, t._A)({
    UIElementID: "desktopPromoLeftNav",
    SourceType: e
   }))
  }, [e])
 }], 529118);
 var i = e.i(376217),
  r = e.i(420289),
  s = e.i(953470);
 e.s(["f", 0, function(e) {
  let t = (0, i.d)();
  (0, n.useEffect)(() => {
   if (!e) return;
   let a = () => t.invalidateQueries({
    queryKey: r.d
   });
   return (0, s.h)(e => (e.addEventListener("focus", a), () => e.removeEventListener("focus", a)), void 0)
  }, [e, t])
 }], 897679)
}, 159745, e => {
 "use strict";
 var t = e.i(832531),
  a = e.i(146524),
  n = e.i(469171),
  i = e.i(455756),
  r = e.i(960135),
  s = e.i(730266),
  l = e.i(995568),
  o = e.i(610659);
 let c = e => ({
   id: e.id,
   type: "group",
   name: e.name,
   unreadMessageCount: e.new_unread_msg_count,
   discoverability: e.discoverability,
   avatarUrl: (e.first_member?.avatar_url || e.avatar_url) ?? void 0,
   isDm: e.is_dm_visible && 2 === e.member_count,
   hasLiveSpeech: e.has_live_speech,
   memberCount: e.member_count,
   favoriteSectionId: "favorite_section_id" in e && e.favorite_section_id || void 0,
   bolding: e.bolding
  }),
  d = e => ({
   id: e.id,
   type: "folder",
   name: e.folder_name,
   unreadMessageCount: e.new_unread_msg_count,
   hasLiveSpeech: e?.has_live_speech,
   favoriteSectionId: e.favorite_section_id ?? void 0
  });
 e.s(["U", 0, function() {
  let {
   data: e,
   isLoading: r,
   error: s
  } = (0, t.f)((0, i.Z)()), o = (0, n.g)("people_tags_rollout", "enabled"), c = (0, a.useMemo)(() => (0, i.y)(e), [e]), d = (0, a.useMemo)(() => o ? (0, i.Y)(e) : [], [e, o]), {
   data: u
  } = (0, t.f)((0, l.m)(d, {
   enabled: d.length > 0
  }));
  return {
   data: (0, a.useMemo)(() => {
    let e = new Map(u?.map(e => [e.email.toLowerCase(), e]));
    return [...d.map(t => ({
     id: t,
     name: e.get(t.toLowerCase())?.display_name ?? t,
     type: "view",
     property: "person"
    })), ...c.map(e => ({
     id: e,
     name: e,
     type: "view",
     property: "company"
    }))]
   }, [c, u, d]),
   isLoading: r,
   error: s
  }
 }, "n", 0, function() {
  let e = (0, n.f)("list_groups_serializer_optimization_experiment"),
   i = (0, n.f)("list_groups_get_group_list_optimization_experiment"),
   l = e || i,
   u = (0, r.s)({
    enabled: l
   }),
   p = (0, s.f)({
    enabled: !l
   }),
   {
    data: f,
    isLoading: m,
    error: x
   } = (0, t.f)(u),
   {
    data: h,
    isLoading: g,
    error: v
   } = (0, t.f)(p),
   {
    data: b,
    isLoading: y,
    error: j
   } = (0, t.f)((0, o.f)()),
   _ = l ? f : h,
   N = m || g || y,
   k = x ?? v ?? j,
   w = (0, a.useMemo)(() => _ && b ? [..._.groups?.map(c) ?? [], ...b.folders?.map(d) ?? []] : [], [_, b]);
  return _ && b ? {
   data: w.filter(e => e?.favoriteSectionId),
   isLoading: N,
   error: k
  } : {
   data: null,
   isLoading: N,
   error: k
  }
 }])
}, 170193, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(273289),
  n = e.i(327617),
  i = e.i(620368),
  r = e.i(701746),
  s = e.i(215435),
  l = e.i(899824),
  o = e.i(536142);
 e.s(["k", 0, function({
  favorite: e,
  strokeWidth: s = 1.5,
  size: l = 24
 }) {
  switch (e.type) {
   case "group":
    if (e.isDm) return (0, t.jsx)(a.E, {
     size: "xs",
     name: e.name ?? "",
     imageUrl: e.avatarUrl
    });
    return "workspace" === e.discoverability || "globally_public" === e.discoverability ? (0, t.jsx)(i.f, {
     size: l,
     strokeWidth: s
    }) : (0, t.jsx)(r.f, {
     size: l,
     strokeWidth: s
    });
   case "folder":
    return (0, t.jsx)(n.f, {
     size: l,
     strokeWidth: s
    });
   default:
    return null
  }
 }, "T", 0, function(e) {
  switch (e.type) {
   case "group":
    return `/${o.H}/${e.id}`;
   case "folder":
    return `/${o.V}/${e.id}`;
   default:
    return ""
  }
 }, "C", 0, function({
  favoritePages: e,
  favoriteViewList: t,
  favorites: a
 }) {
  return [...(t ?? []).map(e => ({
   name: e.name,
   kind: "view",
   data: e
  })), ...(!a ? [] : [...a].sort((e, t) => (e.name || "").localeCompare(t.name || ""))).map(e => ({
   name: e.name ?? "",
   kind: "channel",
   data: e
  })), ...e.map(e => ({
   name: e.title,
   kind: "page",
   data: e
  }))].sort((e, t) => e.name.localeCompare(t.name))
 }, "J", 0, function(e) {
  var t;
  "folder" === e.type ? (0, l.z)((0, s.qq)({
   FolderID: `${e.id}`,
   Screen: "favoriteList",
   IsFavorite: !0
  })) : "group" === e.type && (0, l.z)((0, s.mj)({
   GroupID: `${e.id}`,
   Screen: "favoriteList",
   UnreadCount: e.unreadMessageCount,
   LiveStatus: e.hasLiveSpeech ? "live" : "none",
   MemberCount: e.memberCount,
   IsDirectMessage: !!e.isDm,
   Type: "joined",
   Privacy: "workspace" === (t = e.discoverability) || "globally_public" === t ? "public" : "private",
   IsGeneral: "General" === e.name,
   IsFavorite: !0
  }))
 }])
}, 149162, e => {
 "use strict";
 e.s(["v", 0, 100, "g", 0, {
  REWARD: "reward",
  FREE: "free",
  PREMIUM: "premium",
  TEAM: "team",
  FREE_TEAM: "team_free",
  FREE_TEAM_PRO: "team_free_pro",
  ENTERPRISE: "enterprise",
  PREMIUM_TRIAL: "premium_trial"
 }, "_", 0, {
  WEB: "platform_web",
  DESKTOP: "platform_desktop"
 }, "w", 0, "tf_31832106849559"])
}, 460915, 754799, 612162, 486051, e => {
 "use strict";
 var t = e.i(376217),
  a = e.i(146524),
  n = e.i(472293);
 let i = ["notifications"];

 function r(e = {}) {
  return {
   ...e,
   queryKey: i,
   queryFn: async () => {
    let e = await (0, n.xM)();
    if (e.data?.notifications) return e.data;
    throw e.error
   }
  }
 }
 e.s(["f", 0, r], 754799);
 var s = e.i(909112),
  l = e.i(659334);
 e.s(["f", 0, function() {
  let {
   data: e
  } = (0, l.G)(), n = (0, t.d)();
  (0, a.useEffect)(() => {
   if (e?.type === "notification_center") {
    n.invalidateQueries({
     queryKey: r().queryKey
    });
    let t = e.notification;
    (t?.action === "request_approved" || t?.action === "request_denied") && t.speech_otid && n.invalidateQueries({
     queryKey: (0, s.g)(t.speech_otid).queryKey
    })
   }
  }, [e, n])
 }], 460915);
 var o = e.i(718441),
  c = e.i(534886),
  d = e.i(733783),
  u = e.i(877139),
  p = e.i(911662),
  f = e.i(616179),
  m = e.i(701029);
 e.i(457166);
 var x = e.i(516779);
 e.s(["y", 0, function(e, t) {
  if (t) {
   let t = new Date;
   if (60 > (0, u.f)(t, e)) return "Just now";
   let a = (0, d.f)(t, e);
   if (a < 60) return `${a}m ago`;
   let n = (0, c.f)(t, e);
   if (n < 24) return `${n}h ago`
  }
  return (0, x.f)(e, "h:mm a")
 }, "r", 0, function(e, t = !1) {
  return Object.values(e.filter(({
   read: e
  }) => !t || !e).reduce((e, t) => {
   let a = new Date(1e3 * Number(t.timestamp)),
    n = (0, x.f)(a, "MMMM d, yyyy");
   return e[n] || (e[n] = {
    date: n,
    displayDate: (0, f.f)(a) ? "Today" : (0, m.f)(a) ? "Yesterday" : (0, x.f)(a, "EEEE, MMMM dd"),
    notifications: []
   }), e[n]?.notifications.push(t), e
  }, {})).sort((e, t) => {
   let a = new Date(e.date).getTime();
   return new Date(t.date).getTime() - a
  })
 }, "Y", 0, function(e) {
  let {
   notification_id: t,
   action: a,
   read: n,
   timestamp: i
  } = e, r = (0, p.f)(Number(i)), s = new Date;
  return {
   NotificationID: t,
   NotificationType: a,
   NotificationReadStatus: n,
   NotificationElapsedDays: (0, o.f)(s, r)
  }
 }], 612162);
 var h = e.i(888009),
  g = e.i(536142);
 e.s(["f", 0, function(e) {
  let t = e.text;
  switch (e.type) {
   case "plain":
    return (0, h.jsx)("span", {
     className: "text-xs font-regular",
     children: t
    }, t);
   case "bold":
    return (0, h.jsx)("span", {
     className: "text-xs font-semibold",
     children: t
    }, t);
   case "mention": {
    let e = t.match(/@\[user\|[0-9]+\|([^|]+?)(?:\|[^|]*)?\]/),
     a = t;
    return e?.[1] && (a = `@${e[1]}`.trim()), (0, h.jsx)("span", {
     className: "text-xs font-regular text-palette-blue-700 cursor-pointer",
     children: a
    }, t)
   }
   case "image_url": {
    var a;
    let t = e.text;
    if (t && (a = t, !/.s3(?:\.[a-z0-9-]+[a-z0-9])?.amazonaws.com/g.test(a))) try {
     let e = t.split("//")[1];
     t = g.k + e.substr(e.indexOf("/"), e.length)
    } catch {
     throw Error("Invalid image URL")
    }
    return (0, h.jsx)("span", {
     className: "text-xs font-regular",
     children: t
    }, t)
   }
  }
 }], 486051)
}, 131951, 735001, e => {
 "use strict";
 var t = e.i(832531),
  a = e.i(376217),
  n = e.i(824504),
  i = e.i(146524);
 e.i(167058);
 var r = e.i(228127),
  s = e.i(115667),
  l = e.i(970932),
  o = e.i(534992);
 e.s(["f", 0, function() {
  let e = (0, n.y)(r.n),
   {
    data: c
   } = (0, t.f)((0, o.G)()),
   d = (0, a.d)(),
   {
    data: u
   } = (0, t.f)((0, l.f)()),
   {
    data: p
   } = (0, t.f)((0, s.f)());
  return (0, i.useEffect)(() => {
   e || (d.invalidateQueries({
    queryKey: ["channels"]
   }), d.invalidateQueries({
    queryKey: ["channels_optimized_serializer"]
   }))
  }, [e, d]), {
   user: c,
   userFeatures: u,
   postPurchaseActivationTutorialEligibilityData: p
  }
 }], 131951);
 var c = e.i(888009),
  d = e.i(341331),
  u = e.i(181564),
  p = e.i(475999),
  f = e.i(674609),
  m = e.i(215435),
  x = e.i(899824),
  h = e.i(162736),
  g = e.i(469171),
  v = e.i(908648),
  b = e.i(533053);
 e.i(231143);
 var y = e.i(711286),
  j = e.i(69248);
 let _ = [{
   key: "not_actionable",
   label: "Not an action item"
  }, {
   key: "incorrect_content",
   label: "Incorrect or inaccurate"
  }, {
   key: "incomplete_broad",
   label: "Incomplete or missing details"
  }, {
   key: "wrong_assignee",
   label: "Wrong assignee"
  }, {
   key: "already_completed",
   label: "Already completed"
  }, {
   key: "duplicate",
   label: "Duplicate action item"
  }],
  N = [{
   key: "incorrect_inaccurate",
   label: "Incorrect or inaccurate"
  }, {
   key: "missing_details",
   label: "Missing the important details"
  }, {
   key: "too_short",
   label: "Too short"
  }, {
   key: "too_long",
   label: "Too long"
  }];
 var k = e.i(513704),
  w = e.i(72090);
 e.s(["f", 0, function() {
  let {
   isActive: e,
   hideModal: t
  } = (0, y.i)("AIFeedbackModal"), [a, r] = (0, i.useState)([]), [s, l] = (0, i.useState)(!0), o = (0, n.y)(k.t), C = (0, n.y)(k.s), {
   data: E
  } = (0, b.f)({
   otid: C ?? "",
   options: {
    enabled: !!C,
    select: e => ({
     checkboxValue: e.feedback_permission_checkbox_value,
     showCheckbox: e.feedback_permission_show_checkbox,
     type: e.feedback_permission_type
    })
   }
  }), S = (0, g.g)("ai_feedback_checkboxes", "enabled"), [I, T] = (0, i.useState)("");
  (0, i.useEffect)(() => {
   o?.displayID && (T(""), r([]))
  }, [o?.displayID]);
  let P = e => {
    r(t => t.includes(e) ? t.filter(t => t !== e) : [...t, e])
   },
   {
    mutate: A
   } = (0, j.f)(),
   z = (0, i.useMemo)(() => {
    var e;
    return (e = o?.displayName) ? "summary" === e ? "Help us improve summaries" : `Help us improve ${e}s` : "Help us improve feedback"
   }, [o]),
   D = (0, i.useMemo)(() => o?.feedbackValue === 0 ? `Let us know why this ${o?.displayName} was not helpful.` : `Let us know what made this ${o?.displayName} helpful.`, [o]),
   L = E ?? null;
  async function R() {
   t();
   let e = o?.displayID,
    n = o?.displayType,
    i = o?.feedbackValue ?? null;
   e && n ? (A({
    display_type: n,
    display_id: e,
    feedback_value: i,
    feedback_type: "binary",
    feedback_text: JSON.stringify({
     reasons: 0 === i ? a : "",
     feedback_text: I,
     ...o?.feedbackContext ?? {}
    }),
    ...L?.type ? {
     feedback_permission_type: L.type
    } : {},
    ...C ? {
     speech_otid: C
    } : {},
    ...L?.showCheckbox ? {
     contribute: s
    } : {}
   }), (0, x.z)((0, m.VY)({
    Screen: "conversationPage",
    UIElementID: "feedbackHelpful",
    DisplayID: e,
    DisplayType: n,
    ShareSpeechesCheckbox: s,
    FromFeedbackModal: !0
   })), (0, w.b)()) : (0, w.J)()
  }
  return (0, c.jsxs)(f.f, {
   isOpen: e,
   onOpenChange: t,
   title: z,
   "data-testid": "ai-feedback-dialog",
   className: "max-w-[530px]",
   children: [(0, c.jsxs)(p.d, {
    className: "flex flex-col gap-4",
    children: [S && o?.feedbackValue === 0 && (0, c.jsxs)("div", {
     className: "flex flex-col gap-2 pb-4 w-full",
     children: [o?.displayName === "action item" && _.map(({
      key: e,
      label: t
     }) => (0, c.jsxs)("div", {
      className: "flex items-center gap-3 justify-start w-full",
      children: [(0, c.jsx)(u.r, {
       "data-testid": `reason-${e}`,
       checked: a.includes(e),
       onCheckedChange: () => P(e)
      }), (0, c.jsx)("p", {
       className: "text-sm text-default font-semibold cursor-pointer",
       "data-testid": `reason-label-${e}`,
       onClick: () => P(e),
       children: t
      })]
     }, e)), (o?.displayName === "overview" || o?.displayName === "summary") && N.map(({
      key: e,
      label: t
     }) => (0, c.jsxs)("div", {
      className: "flex items-center gap-3 justify-start w-full",
      children: [(0, c.jsx)(u.r, {
       "data-testid": `reason-${e}`,
       checked: a.includes(e),
       onCheckedChange: () => P(e)
      }), (0, c.jsx)("p", {
       className: "text-sm text-default font-semibold cursor-pointer",
       "data-testid": `reason-label-${e}`,
       onClick: () => P(e),
       children: t
      })]
     }, e))]
    }), (0, c.jsx)(h.f, {
     className: "p-2 border border-default bg-default rounded-md focus:border-transparent focus:outline-none focus:ring-2 focus:ring-focus",
     placeholder: D,
     autoFocus: !0,
     minRows: 3,
     value: I,
     onChange: e => T(e.target.value)
    }), L && (0, c.jsx)(v.f, {
     permissionConfig: L,
     permissionCheckboxChecked: s,
     setPermissionCheckboxCheckedAction: l,
     resetTrigger: o?.displayID
    })]
   }), (0, c.jsxs)(p.c, {
    className: "z-[-1]",
    children: [(0, c.jsx)(d.f, {
     variant: "outlineNeutral",
     version: "legacy",
     onClick: t,
     children: "Cancel"
    }), (0, c.jsx)(d.f, {
     "data-testid": "submit-ai-feedback",
     onClick: R,
     children: "Submit feedback"
    })]
   })]
  })
 }], 735001)
}, 500433, e => {
 "use strict";
 var t = e.i(941796),
  a = e.i(642112),
  n = e.i(562208);
 async function i(e) {
  try {
   let a = await (0, t.h)("openExternalUrl", e);
   if (a?.success === !0) return
  } catch {}
  window.open(e, "_blank")
 }
 e.s(["f", 0, function() {
  return !!(0, a.y)() && (i(new URL(n.H.AGENT_BUILDER, window.location.origin).toString()), !0)
 }])
}, 556195, 389732, 475147, 560290, 892606, 487723, e => {
 "use strict";
 var t = e.i(472293);
 async function a({
  workspaceId: e,
  newMembers: n,
  groupIds: i
 }) {
  if (0 === n.length || 0 === i.length) return {
   resolvedCount: 0
  };
  let r = n.map(e => e.id);
  return await Promise.all(i.map(a => (0, t.N5)({
   path: {
    workspace_id: e,
    user_group_id: a
   },
   body: {
    workspace_member_ids: r
   },
   throwOnError: !0
  }))), {
   resolvedCount: r.length
  }
 }
 e.s(["f", 0, a], 556195);
 var n = e.i(313911);
 e.s(["f", 0, function({
  workspaceId: e
 }) {
  let {
   settingByName: t,
   isLoading: a
  } = (0, n.f)({
   workspaceId: e,
   additionalOptions: {
    enabled: e > 0
   }
  });
  return {
   hasUserGroupsEnabled: t.user_groups_enabled?.value === !0,
   isLoading: a
  }
 }], 389732);
 var i = e.i(832531),
  r = e.i(965296);
 e.s(["f", 0, function({
  workspaceId: e,
  isCurrentUserAdmin: a,
  enabled: n
 }) {
  return (0, i.f)({
   queryKey: ["workspace-user-groups", e, a ? "all" : "self"],
   queryFn: async () => (await (0, t.Yy)({
    path: {
     workspace_id: e
    },
    query: {
     include_members: !0,
     ...a ? {} : {
      membership: "self"
     }
    },
    throwOnError: !0
   })).data.groups,
   enabled: n,
   staleTime: r.H
  })
 }], 475147);
 var s = e.i(491482);
 e.s(["f", 0, function() {
  return (0, s.f)({
   mutationFn: async ({
    workspaceId: e
   }) => (await (0, t.q9)({
    body: {
     workspace_id: e
    },
    throwOnError: !0
   })).data
  })
 }], 560290), e.s(["f", 0, function() {
  return (0, s.f)({
   mutationFn: async ({
    workspaceId: e
   }) => (await (0, t.wC)({
    body: {
     workspace_id: e
    },
    throwOnError: !0
   })).data
  })
 }], 892606);
 let l = e => ["workspace-invite-link-admin", e];
 e.s(["f", 0, function({
  workspaceId: e,
  enabled: a = !0
 }) {
  let n = (0, i.f)(function({
   workspaceId: e,
   enabled: a = !0
  }) {
   return {
    queryKey: l(e ?? ""),
    queryFn: async () => {
     if (!e) throw Error("workspaceId is required");
     return (await (0, t.V8)({
      query: {
       workspace_id: e
      },
      throwOnError: !0
     })).data
    },
    enabled: a && !!e,
    retry: !1
   }
  }({
   workspaceId: e,
   enabled: a
  }));
  return {
   ...n,
   inviteLinkQueryKey: l(e ?? ""),
   isInviteLinkEnabled: !!n.data?.link,
   isInviteLinkFeatureVisible: n.data?.feature_visible === !0,
   inviteLinkUrl: n.data?.link?.url ?? null
  }
 }], 487723)
}, 352155, e => {
 "use strict";
 e.s(["f", 0, "channels_v2"])
}, 562487, e => {
 "use strict";
 var t = e.i(472293),
  a = e.i(408491),
  n = e.i(491482),
  i = e.i(376217),
  r = e.i(420289);
 let s = (0, a.$)("desktop-promo.left-nav-state");
 e.s(["f", 0, function() {
  let e = (0, i.d)();
  return (0, n.f)({
   mutationFn: async e => (await t.N1({
    body: e ? {
     action: e
    } : void 0,
    throwOnError: !0
   })).data,
   onError: (e, t) => {
    s.error({
     eventName: "DesktopPromo_StateUpdateFailed",
     error: e,
     attributes: {
      Action: t ?? "download"
     }
    })
   },
   onSettled: () => {
    e.invalidateQueries({
     queryKey: r.d
    })
   }
  })
 }])
}]);

//# sourceMappingURL=24iebj4nh5vpb.js.map