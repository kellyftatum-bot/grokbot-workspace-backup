(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 401347, e => {
 "use strict";
 var t = e.i(32429);
 e.s(["f", () => t.f])
}, 164891, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(200004),
  n = e.i(453484),
  r = e.i(215435),
  o = e.i(824504),
  a = e.i(441597),
  s = e.i(144499),
  c = e.i(702790),
  l = e.i(592116),
  d = e.i(146524),
  u = e.i(617971),
  m = e.i(151244),
  p = e.i(449009),
  g = e.i(932750),
  h = e.i(677659),
  f = e.i(125432),
  v = e.i(362589),
  x = e.i(658839),
  _ = e.i(651207),
  b = e.i(882662),
  y = e.i(44565),
  j = e.i(73510),
  w = e.i(447015),
  k = e.i(304155),
  N = e.i(966671),
  O = e.i(536142),
  D = e.i(826026),
  S = e.i(829392);

 function T({
  speech: e,
  reduceMotion: i,
  screen: n
 }) {
  let r = (0, S.N)(e.current_oa_status);
  return (0, t.jsx)(s.f.div, {
   initial: !i && {
    opacity: 0
   },
   animate: {
    opacity: 1
   },
   exit: {
    opacity: 0
   },
   transition: {
    duration: i ? 0 : b.O.fast,
    ease: b._
   },
   "data-testid": "clean-conversation-card-status-footer",
   "data-oa-banner": !0,
   className: "flex h-[44px] cursor-default items-center px-3",
   children: r && (0, t.jsx)("div", {
    className: "flex min-w-0 items-center gap-2.5 text-sm leading-5",
    "data-testid": "clean-conversation-card-status",
    children: (0, t.jsx)(D.o, {
     status: r,
     cardType: "PastMeetingCard",
     screen: n
    })
   })
  }, "oa-status")
 }
 var E = e.i(503585),
  P = e.i(275577);
 e.s(["f", 0, function({
  speech: e,
  isSelectable: D = !1,
  isSelected: M = !1,
  onToggleSelection: C,
  view: z,
  screen: q,
  quickActions: F,
  renderMoreButton: K,
  onActivate: R,
  selectOnActivate: Z = !1,
  isLive: I
 }) {
  let A = (0, l.r)("home"),
   H = (0, d.useRef)(null),
   $ = (0, o.y)(m.h),
   B = (0, x.p)(),
   [L, U] = (0, d.useState)(null),
   {
    handleLink: Q,
    makeHref: W,
    navigateFromLink: G,
    prefetchConversation: Y
   } = (0, g.f)({
    speechOtid: e.otid
   }),
   {
    enabled: V
   } = (0, f.f)(),
   J = (0, u.f)(e, {
    notesMvpEnabled: V
   }),
   X = W(J),
   ee = e.title || "Note",
   et = (0, v.f)({
    otid: e.otid,
    cacheFallback: e
   }),
   ei = I ?? et.isLive,
   en = !ei && e.appid === O.T.OTTER_VA && (0, S.V)(e.current_oa_status),
   er = (e.images?.length ?? 0) > 0,
   eo = (0, P.l)(e),
   ea = "simplified" === z && !ei,
   es = {
    duration: B ? 0 : b.O.fast,
    ease: b._
   };
  "header" !== L || ea || U(null);
  let ec = (0, d.useCallback)(() => (0, h.u)(e, q), [e, q]);
  (0, _.f)({
   elementRef: H,
   onImpression: Z ? void 0 : ec
  });
  let el = (0, d.useCallback)(t => {
    t.preventDefault(), t.stopPropagation(), C?.({
     speech: e,
     checked: !M,
     shiftKey: t.shiftKey
    })
   }, [M, C, e]),
   ed = (0, d.useCallback)(t => {
    if ("key" in t && "Enter" !== t.key && " " !== t.key) return;
    if (Z) {
     if ("button" in t && 0 !== t.button) return;
     el(t);
     return
    }
    let i = t.target instanceof Element ? t.target.closest("a") : null;
    ("key" in t || null === i || i === t.currentTarget) && t.preventDefault(), t.stopPropagation(), (0, h.g)(e, r.EF.card, q), R?.(), Q(t, J)
   }, [Q, el, J, R, q, Z, e]),
   eu = $ || M,
   em = !ea && (K?.(!1, e => U(e ? "actions" : null)) ?? (F ? (0, t.jsx)(N.f, {}) : null)),
   ep = e => M ? "bg-clean-interaction-hover" : e,
   eg = "[&:hover:not(:has([data-select-gutter]:hover))]:bg-clean-interaction-hover";
  return (0, t.jsxs)(s.f.div, {
   layout: "position",
   transition: es,
   "data-testid": "clean-conversation-card",
   "data-otid": e.otid,
   "data-archived": e.access_status === p.w,
   onMouseDown: Z ? void 0 : Y,
   onClick: ed,
   onAuxClick: ed,
   ...Z ? {} : (0, y.f)(X),
   className: (0, n.P)("group relative flex cursor-pointer flex-col rounded-lg transition-colors duration-fast ease-out-strong motion-reduce:transition-none", ea ? (0, n.P)("px-3 py-1.5", ep(eg)) : en ? "bg-clean-secondary" : (0, n.P)("min-h-0 gap-3 border border-clean-border px-[11px] py-3 md:flex-row", ep((0, n.P)("bg-transparent", eg)))),
   children: [!Z && (0, t.jsx)(c.default, {
    href: X,
    "data-testid": "clean-conversation-card-link",
    onFocus: Y,
    onKeyDown: ed,
    onNavigate: e => {
     e.preventDefault(), G(X)
    },
    className: "absolute inset-0 z-10 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-clean-ring",
    children: (0, t.jsx)("span", {
     className: "sr-only",
     children: A("conversations.card.open_label", {
      title: ee
     })
    })
   }), !Z && en && !ea && (0, t.jsx)(c.default, {
    href: X,
    tabIndex: -1,
    "aria-hidden": !0,
    "data-oa-banner": !0,
    onNavigate: e => {
     e.preventDefault(), G(X)
    },
    className: "absolute inset-x-0 top-0 z-10 h-[44px]"
   }), D && (0, t.jsx)("div", {
    "data-select-gutter": !0,
    className: (0, n.P)("absolute inset-y-0 -left-8 flex w-8 justify-start", ea ? "items-center" : "items-start pt-6"),
    ...E.f,
    children: (0, t.jsx)(s.f.div, {
     layout: "position",
     transition: es,
     className: "flex",
     children: (0, t.jsx)(i._, {
      checked: M,
      onClick: el,
      "aria-label": A("conversations.card.select_label", {
       title: ee
      }),
      "data-testid": "clean-conversation-card-checkbox",
      className: (0, n.P)("ring-clean-input transition-opacity duration-fast ease-out-strong motion-reduce:transition-none", eu ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none group-hover:pointer-events-auto group-hover:opacity-100 group-has-[:focus-visible]:pointer-events-auto group-has-[:focus-visible]:opacity-100")
     })
    })
   }), (0, t.jsxs)("div", {
    className: (0, n.P)("flex min-w-0", !ea && "md:flex-1", en && !ea ? "flex-col overflow-hidden rounded-lg" : ea ? "flex-row" : "flex-col gap-3 md:flex-row"),
    children: [(0, t.jsx)(a.f, {
     initial: !1,
     mode: "popLayout",
     children: en && !ea && (0, t.jsx)(T, {
      speech: e,
      reduceMotion: B,
      screen: q
     })
    }), (0, t.jsxs)("div", {
     className: (0, n.P)("flex min-w-0", ea ? "flex-1" : "md:flex-1", en && !ea ? (0, n.P)("flex-row items-start gap-3 rounded-lg border border-clean-border p-4 transition-colors duration-fast ease-out-strong motion-reduce:transition-none md:p-3.5", M ? "bg-clean-surface-interaction-hover" : "bg-clean-surface group-hover:bg-clean-surface-interaction-hover group-has-[[data-oa-banner]:hover]:bg-clean-surface group-has-[[data-select-gutter]:hover]:bg-clean-surface") : ea ? "flex-row" : "flex-row gap-3 md:gap-4"),
     "data-testid": en && !ea ? "clean-conversation-card-content" : void 0,
     children: [(0, t.jsxs)("div", {
      className: (0, n.P)("min-w-0 flex-1", !ea && "flex flex-col gap-2"),
      children: [(0, t.jsx)(k.f, {
       speech: e,
       title: ee,
       impressionRef: H,
       isSimplified: ea,
       reduceMotion: B,
       isMoreMenuOpen: "header" === L,
       onMoreMenuOpenChange: e => U(e ? "header" : null),
       renderMoreButton: K,
       quickActions: F
      }), (0, t.jsx)(a.f, {
       initial: !1,
       mode: "popLayout",
       children: !ea && eo && (0, t.jsx)(s.f.div, {
        initial: !B && {
         opacity: 0
        },
        animate: {
         opacity: 1
        },
        exit: {
         opacity: 0
        },
        transition: es,
        children: (0, t.jsx)(w.f, {
         speech: e,
         screen: q,
         linksDisabled: Z
        })
       }, "details")
      })]
     }), !ea && (er || ei) && (0, t.jsx)("div", {
      "data-testid": "clean-conversation-card-thumbnail",
      className: "max-md:!hidden max-md:!h-0 max-md:!max-h-0 max-md:!overflow-hidden md:block shrink-0",
      children: (0, t.jsx)(a.f, {
       initial: !1,
       mode: "popLayout",
       children: (0, t.jsx)(s.f.div, {
        initial: !B && {
         opacity: 0
        },
        animate: {
         opacity: 1
        },
        exit: {
         opacity: 0
        },
        transition: es,
        children: (0, t.jsx)(j.f, {
         speech: e,
         isLive: ei,
         screen: q,
         linksDisabled: Z
        })
       }, "thumbnail")
      })
     }), em && (0, t.jsx)("div", {
      className: "relative z-20 flex shrink-0 self-start md:self-center",
      "data-testid": "clean-conversation-card-actions",
      children: em
     })]
    })]
   })]
  })
 }], 164891)
}, 575314, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(589100),
  n = e.i(105346),
  r = e.i(592116),
  o = e.i(677659),
  a = e.i(966671);
 e.s(["f", 0, function({
  items: e,
  screen: s,
  isBare: c = !1,
  open: l,
  onOpenChange: d,
  trackOpen: u = () => (0, o.i)({
   screen: s
  })
 }) {
  let m = (0, r.r)("home.conversations.actions");
  return (0, t.jsx)(n.g, {
   children: (0, t.jsxs)(n.D, {
    delayDuration: 500,
    children: [(0, t.jsx)(i.f, {
     trigger: (0, t.jsx)(n.y, {
      asChild: !0,
      "data-testid": "clean-conversation-card-more",
      children: (0, t.jsx)(a.f, {
       isBare: c,
       interactive: !0
      })
     }),
     items: e,
     align: "end",
     open: l,
     onOpenChange: e => {
      e && u(), d?.(e)
     }
    }), (0, t.jsx)(n.n, {
     children: (0, t.jsx)(n.Y, {
      side: "top",
      sideOffset: 8,
      "data-testid": "clean-conversation-card-more-tooltip",
      children: m("more_options")
     })
    })]
   })
  })
 }])
}, 602855, 240470, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(399550),
  n = e.i(945632),
  r = e.i(592116),
  o = e.i(146524),
  a = e.i(853277),
  s = e.i(449009),
  c = e.i(238523),
  l = e.i(575314),
  d = e.i(199607),
  u = e.i(197384),
  m = e.i(145895),
  p = e.i(401347),
  g = e.i(408491),
  h = e.i(717339),
  f = e.i(851283),
  v = e.i(922945),
  x = e.i(527733),
  _ = e.i(717734),
  b = e.i(503585);
 let y = (0, g.$)("clean-conversation-card.quick-actions");

 function j({
  speech: e,
  screen: i,
  showShareWithoutPermission: n = !1,
  hasShareScope: a = !0
 }) {
  let c = (0, r.r)("home"),
   l = (0, r.r)("global-header"),
   d = (0, x.f)(),
   u = (0, v.f)(e.otid, i, {
    scope: a ? (0, f.h)(e) : null
   }),
   g = (0, o.useCallback)(async () => {
    try {
     await (0, _.f)(e.otid)
    } catch (e) {
     (0, h.f)({
      logger: y,
      error: e,
      defaultToast: c("conversations.actions.share_error")
     })
    }
   }, [e.otid, c]);
  if (d) return [];
  let b = (0, s.c)(e),
   w = n && !b,
   k = b || w ? void 0 : c(e.access_status === s.w ? "conversations.actions.share_disabled_archived" : "conversations.actions.share_disabled_permission"),
   N = void 0 !== k;
  return [{
   label: c("conversations.actions.share"),
   icon: (0, t.jsx)(p.f, {
    size: 20
   }),
   onSelect: g,
   disabled: N,
   disabledReason: k,
   "data-testid": "clean-conversation-card-share"
  }, ...w ? [] : [{
   label: l("copy_link.action_label"),
   icon: (0, t.jsx)(m.f, {
    size: 20
   }),
   onSelect: u,
   disabled: N,
   disabledReason: k,
   "data-testid": "clean-conversation-card-copy-link"
  }]]
 }
 e.s(["f", 0, function(e) {
  let i = j(e);
  return 0 === i.length ? null : (0, t.jsx)("div", {
   className: "flex items-center gap-1",
   ...b.f,
   children: i.map(e => (0, t.jsx)(u.f, {
    caption: e.disabledReason ?? e.label,
    delayDuration: e.disabledReason ? 0 : void 0,
    "data-testid": e["data-testid"],
    children: (0, t.jsx)(d.f, {
     variant: "tertiarySubtle",
     size: "md",
     "aria-disabled": e.disabled || void 0,
     onClick: e.disabled ? void 0 : e.onSelect,
     "aria-label": e.label,
     "data-testid": e["data-testid"],
     className: e.disabled ? "cursor-default !bg-transparent !text-state-disabled" : void 0,
     children: e.icon
    })
   }, e["data-testid"]))
  })
 }, "j", 0, j], 240470), e.s(["f", 0, function({
  speech: e,
  source: d,
  screen: u,
  showShareWithoutPermission: m,
  hasShareScope: p,
  isBare: g,
  onOpenChange: h,
  trackOpen: f
 }) {
  let v = (0, r.r)("home.conversations.actions"),
   [x, _] = (0, o.useState)(!1),
   b = e => {
    _(e), h(e)
   },
   y = (0, o.useRef)(!0);
  (0, o.useEffect)(() => () => {
   y.current = !1
  }, []);
  let {
   handleDelete: w,
   handleExport: k,
   permissions: N
  } = (0, a.f)({
   conversations: [e],
   source: d,
   onActionComplete: () => {
    y.current && b(!1)
   }
  }), O = j({
   speech: e,
   screen: u,
   showShareWithoutPermission: m,
   hasShareScope: p
  }), D = e.access_status === s.w, S = N.canExport ? void 0 : v(e.process_finished ? D ? "export_disabled_archived" : "export_disabled_permission" : "export_disabled_processing"), T = N.showDelete && N.canDelete, E = T ? void 0 : v((0, c.r)(e) ? "delete_disabled_live" : "delete_disabled_permission"), P = [...!g && O.length > 0 ? [...O, {
   kind: "separator"
  }] : [], {
   label: v("export"),
   icon: (0, t.jsx)(i.f, {
    size: 20
   }),
   disabled: !N.canExport,
   disabledReason: S,
   onSelect: k,
   "data-testid": "clean-conversation-card-export"
  }, {
   label: v("delete"),
   icon: (0, t.jsx)(n.f, {
    size: 20
   }),
   disabled: !T,
   disabledReason: E,
   onSelect: w,
   destructive: !0,
   "data-testid": "clean-conversation-card-delete"
  }];
  return (0, t.jsx)(l.f, {
   items: P,
   screen: u,
   isBare: g,
   trackOpen: f,
   open: x,
   onOpenChange: b
  })
 }], 602855)
}, 73510, 275577, 447015, 503585, 966671, 304155, 404868, 826026, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(453484),
  n = e.i(215435),
  r = e.i(592116),
  o = e.i(146524),
  a = e.i(691260),
  s = e.i(605298),
  c = e.i(730351),
  l = e.i(427907),
  d = e.i(702790),
  u = e.i(932750),
  m = e.i(677659);

 function p({
  speech: e,
  params: n,
  location: r,
  screen: o,
  className: a,
  disabled: s,
  children: c,
  ...l
 }) {
  let {
   handleLink: g,
   makeHref: h,
   navigateFromLink: f
  } = (0, u.f)({
   speechOtid: e.otid
  }), v = h(n), x = t => {
   t.button > 1 || (t.stopPropagation(), (0, m.g)(e, r, o), g(t, n))
  };
  return s ? (0, t.jsx)("span", {
   className: a,
   children: c
  }) : (0, t.jsx)(d.default, {
   ...l,
   href: v,
   className: (0, i.P)("relative z-20", a),
   onClick: x,
   onAuxClick: x,
   onNavigate: e => {
    e.preventDefault(), f(v)
   },
   children: c
  })
 }
 let g = new Set;

 function h({
  src: e,
  alt: n,
  className: r
 }) {
  let s = g.has(e),
   [c, l] = (0, o.useState)(s ? "loaded" : "loading"),
   [d, u] = (0, o.useState)(s),
   [m, p] = (0, o.useState)(!1),
   f = (0, o.useRef)(null);
  (0, o.useEffect)(() => {
   if ("loaded" !== c || m) return;
   let e = requestAnimationFrame(() => p(!0));
   return () => cancelAnimationFrame(e)
  }, [c, m]), (0, o.useEffect)(() => {
   if (g.has(e)) return;
   let t = f.current;
   if (!t) return;
   if ("u" < typeof IntersectionObserver) return void u(!0);
   let i = new IntersectionObserver(e => {
    e.some(e => e.isIntersecting) && (u(!0), i.disconnect())
   }, {
    rootMargin: "200px"
   });
   return i.observe(t), () => i.disconnect()
  }, [e]);
  let v = (0, o.useCallback)(() => {
    g.add(e), l("loaded")
   }, [e]),
   x = (0, o.useCallback)(e => {
    e?.complete && e.naturalWidth > 0 && v()
   }, [v]);
  return "error" === c ? null : (0, t.jsxs)("span", {
   ref: f,
   className: "relative block h-full w-full",
   children: ["loading" === c && (0, t.jsx)(a.f, {
    className: "absolute inset-0 h-full w-full rounded-md"
   }), (0, t.jsx)("img", {
    ref: x,
    src: d ? e : void 0,
    alt: n,
    decoding: "async",
    onLoad: v,
    onError: () => l("error"),
    className: (0, i.P)("h-full w-full rounded-md border border-clean-border object-cover transition-opacity duration-150 ease-out focus:outline-clean-ring", m ? "opacity-100" : "opacity-0", r)
   })]
  })
 }
 let f = (0, i.P)("block cursor-pointer rounded-md outline-none focus-visible:ring-2 focus-visible:ring-clean-ring", "max-md:hidden md:h-[83px] md:w-[140px] empty:hidden");

 function v({
  speech: e,
  params: i,
  screen: o,
  linksDisabled: a
 }) {
  let c = (0, r.r)("conversation.transcript.image"),
   l = (0, s.f)(e.otid);
  return l ? (0, t.jsx)(p, {
   speech: e,
   params: i,
   location: n.EF.screenshot,
   screen: o,
   className: f,
   disabled: a,
   "aria-label": c("live_screenshot.view_live_screenshot"),
   children: (0, t.jsx)(h, {
    src: l.url,
    alt: c("live_screenshot.live_shared_screen_alt")
   }, l.url)
  }) : null
 }
 e.s(["f", 0, function({
  speech: e,
  isLive: r,
  screen: o,
  linksDisabled: a
 }) {
  let s = e.images?.[0],
   d = {
    t: (0, c.f)(Number(s?.offset ?? 0))
   };
  return r ? (0, t.jsx)(v, {
   speech: e,
   params: d,
   screen: o,
   linksDisabled: a
  }) : s ? (0, t.jsx)(p, {
   speech: e,
   params: d,
   location: n.EF.screenshot,
   screen: o,
   className: (0, i.P)(f, "overflow-hidden"),
   disabled: a,
   children: (0, t.jsx)(h, {
    src: (0, l.$)(s.image_url),
    alt: "Shared screen snapshot"
   }, s.image_url)
  }) : null
 }], 73510);
 var x = e.i(238523);
 let _ = new Set(["fail", "abort", "skip"]);

 function b(e) {
  return !e.short_abstract_summary && !e.speech_outline?.length && (e.duration ?? 0) > 0 && !(0, x.r)(e) && !e.process_failed && !_.has(e.speech_outline_status ?? "") && (!1 === e.process_finished || "processing" === e.speech_outline_status || e.process_status?.abstract_summary === "processing")
 }
 e.s(["l", 0, function(e) {
  return !!(e.short_abstract_summary || e.speech_outline?.length || b(e))
 }, "U", 0, b], 275577);
 var y = e.i(899824),
  j = e.i(309952),
  w = e.i(651207);

 function k({
  speech: e,
  screen: i,
  linksDisabled: r
 }) {
  let a = e.speech_outline || [],
   s = (0, o.useRef)(null);
  (0, w.f)({
   elementRef: s,
   onImpression: () => {
    (0, y.z)((0, n.q9)({
     speechOTID: e.otid,
     NumOutlineChapters: a.length
    }))
   }
  });
  let c = a.slice(0, 2);
  return (0, t.jsx)("div", {
   className: "flex flex-col gap-2 max-w-[90%] support-hebrew-arabic",
   children: (0, t.jsx)("div", {
    ref: s,
    "data-testid": "conversation-outline",
    className: "flex flex-col items-start gap-1 text-sm",
    children: c.map(o => (0, t.jsxs)(p, {
     speech: e,
     params: {
      t: String(Math.floor(o.start_offset / 16 / 1e3)),
      view: "transcript"
     },
     location: n.EF.summaryItem,
     screen: i,
     disabled: r,
     className: "flex flex-row max-w-full gap-1 px-1 text-sm cursor-pointer rounded-sm hover:bg-clean-interaction-hover before:content-['•']",
     children: [(0, t.jsx)("span", {
      className: "truncate",
      children: o.text
     }), (0, t.jsx)("span", {
      className: "text-clean-secondary-foreground",
      children: (0, j.f)(o.start_offset / 16 / 1e3)
     })]
    }, o.id))
   })
  })
 }
 e.s(["f", 0, function({
  speech: e,
  screen: i,
  linksDisabled: n
 }) {
  let o = (0, r.r)("home.meetings");
  return (0, t.jsxs)(t.Fragment, {
   children: [b(e) && (0, t.jsx)("p", {
    "data-testid": "clean-conversation-card-preparing-summary",
    className: "text-sm leading-5 text-clean-secondary-foreground",
    children: o("preparing_summary")
   }), e.short_abstract_summary && (0, t.jsx)("p", {
    "data-testid": "clean-conversation-card-summary",
    className: "line-clamp-2 text-sm leading-5 text-clean-secondary-foreground",
    children: e.short_abstract_summary
   }), !e.short_abstract_summary && e.speech_outline && e.speech_outline.length > 0 ? (0, t.jsx)(k, {
    speech: e,
    screen: i,
    linksDisabled: n
   }) : null]
  })
 }], 447015);
 var N = e.i(911662);
 e.i(457166);
 var O = e.i(516779),
  D = e.i(144499),
  S = e.i(882662),
  T = e.i(319524),
  E = e.i(199607),
  P = e.i(292916);
 let M = e => e.stopPropagation(),
  C = {
   onClick: M,
   onMouseDown: M,
   onKeyDown: e => {
    ("Enter" === e.key || " " === e.key) && e.stopPropagation()
   }
  };
 e.s(["f", 0, C], 503585);
 let z = (0, o.forwardRef)(({
  isBare: e,
  interactive: n = !1,
  className: r,
  ...o
 }, a) => (0, t.jsx)(E.f, {
  ref: a,
  ...o,
  ...!n && {
   tabIndex: -1,
   "aria-hidden": !0
  },
  ...n && {
   "aria-label": "More options"
  },
  "data-testid": "clean-conversation-card-more-icon",
  variant: "tertiarySubtle",
  size: "md",
  className: (0, i.P)(e && "bg-transparent p-0", r),
  ...C,
  children: (0, t.jsx)(P.f, {
   size: 20
  })
 }));
 e.s(["f", 0, z], 966671), e.s(["f", 0, function({
  speech: e,
  title: n,
  impressionRef: r,
  isSimplified: o,
  reduceMotion: a,
  quickActions: s,
  renderMoreButton: c,
  isMoreMenuOpen: l,
  onMoreMenuOpenChange: d
 }) {
  let u, m = e.owner?.name,
   p = [(0, O.f)((0, N.f)(e.start_time), "h:mm a").toLowerCase(), (0, T.U)(e.duration || 0).trim()].filter(Boolean).join(" • "),
   g = !!m || !!p,
   h = {
    duration: a ? 0 : S.O.fast,
    ease: S._
   };
  return (0, t.jsxs)("div", {
   ref: r,
   className: (0, i.P)("flex min-w-0 items-center gap-3", o && "flex-1"),
   "data-testid": o ? "clean-conversation-card-simplified" : void 0,
   children: [(0, t.jsxs)("div", {
    className: "min-w-0 flex-1",
    children: [(0, t.jsx)(D.f.h3, {
     layout: "position",
     transition: h,
     "data-testid": "clean-conversation-card-title",
     className: "truncate text-sm font-semibold leading-5 text-clean-foreground",
     children: n
    }), g && (0, t.jsxs)("div", {
     "data-testid": "clean-conversation-card-subtitle",
     className: (0, i.P)("flex h-5 min-w-0 items-center overflow-hidden text-[13px] leading-5 text-clean-muted-foreground", !o && "mt-0.5"),
     children: [p && (0, t.jsx)(D.f.span, {
      layout: "position",
      transition: h,
      className: "shrink-0 whitespace-pre",
      children: m ? `${p} • ` : p
     }, "prefix"), m && (0, t.jsx)(D.f.span, {
      layout: "position",
      transition: h,
      className: "min-w-0 origin-left truncate",
      children: m
     }, "owner")]
    })]
   }), o && (u = c?.(!0, d) ?? (0, t.jsx)(z, {
    isBare: !0
   }), s || u ? (0, t.jsxs)("div", {
    className: (0, i.P)("pointer-events-none relative z-20 flex shrink-0 translate-x-1 items-center gap-1 opacity-0 transition-[opacity,transform] duration-fast ease-out-strong group-hover:pointer-events-auto group-hover:translate-x-0 group-hover:opacity-100 group-has-[:focus-visible]:pointer-events-auto group-has-[:focus-visible]:translate-x-0 group-has-[:focus-visible]:opacity-100 motion-reduce:transition-none", l && "pointer-events-auto translate-x-0 opacity-100"),
    children: [s, u]
   }) : null)]
  })
 }], 304155);
 var q = e.i(743651),
  F = e.i(531818),
  K = e.i(569921),
  R = e.i(546691),
  Z = e.i(536142),
  I = e.i(833581),
  A = e.i(287421);

 function H(e) {
  return "live" === e || "livePaused" === e || "liveStopping" === e
 }

 function $({
  status: e,
  cardType: o,
  screen: a = n.Uc.homeFeed
 }) {
  let s = (0, r.r)("home.meetings"),
   c = e.copyKey ? s(`oa_status.${e.copyKey}`, {
    notetaker: I.$
   }) : e.message,
   l = e.isError || null !== e.copyKey,
   d = l ? "text-clean-status-warning-foreground" : "text-clean-foreground";
  return (0, t.jsxs)(t.Fragment, {
   children: [l && (0, t.jsx)(R.f, {
    size: 20,
    className: (0, i.P)("shrink-0", d)
   }), (0, t.jsxs)("span", {
    "data-testid": "clean-notetaker-status",
    className: "flex h-5 min-w-0 flex-wrap gap-x-1 overflow-hidden",
    children: [(0, t.jsxs)("span", {
     className: (0, i.P)("min-w-0 truncate", d),
     children: [c, /[.!?]$/.test(c) ? "" : "."]
    }), " ", e.isError && (0, t.jsx)("a", {
     href: (0, A.s)(e.message, Z.q),
     target: "_blank",
     rel: "noopener noreferrer",
     className: "relative z-20 shrink-0 whitespace-nowrap text-clean-secondary-foreground underline hover:text-clean-foreground",
     onClick: e => {
      e.stopPropagation(), (0, y.z)("General_ButtonAction", {
       UIElementID: "howToFixThis",
       CardType: o,
       Screen: a
      })
     },
     children: s("how_to_fix_this")
    })]
   })]
  })
 }

 function B({
  isPaused: e,
  isStopping: n
 }) {
  let o = (0, r.r)("home.meetings"),
   a = (0, r.r)("clean-home.meetings");
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsxs)("span", {
    className: "relative flex size-5 shrink-0 items-center justify-center",
    children: [(0, t.jsx)("span", {
     className: (0, i.P)("absolute size-4 rounded-full", n ? "bg-[color-mix(in_oklch,var(--clean-muted-foreground)_27%,transparent)]" : "bg-[color-mix(in_oklch,var(--clean-red-700)_27%,transparent)]")
    }), !e && !n && (0, t.jsx)("span", {
     className: "absolute size-2 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] rounded-full bg-clean-status-danger-foreground motion-reduce:animate-none"
    }), (0, t.jsx)(F.f, {
     tone: "danger",
     size: "medium",
     className: (0, i.P)("relative", n && "bg-clean-muted-foreground")
    })]
   }), (0, t.jsx)("span", {
    className: (0, i.P)("truncate", n ? "text-clean-muted-foreground" : "text-clean-foreground"),
    children: n || e ? o(n ? "recording_stopping" : "recording_paused") : a("recording_status")
   })]
  })
 }
 e.s(["Z", 0, function({
  isLive: e,
  isNotetakerJoining: t,
  hasStoppedNotetaker: i,
  status: n,
  isAdhocPaused: r,
  isAdhocStopping: o
 }) {
  return n?.phase === "removedByHost" ? "removed" : i ? "stopped" : e ? o ? "liveStopping" : r ? "livePaused" : "live" : n?.phase === "failed" ? "failed" : t ? n?.phase === "waitingForHost" ? "waitingForHost" : "joining" : "ended"
 }, "j", 0, H], 404868), e.s(["W", 0, function({
  status: e,
  phase: i,
  platform: n
 }) {
  let o = (0, r.r)("home.meetings"),
   a = (0, r.r)("clean-home.meetings");
  return "stopped" === i ? (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(K.f, {
    size: 20,
    className: "shrink-0 text-clean-muted-foreground"
   }), (0, t.jsx)("span", {
    className: "truncate text-clean-foreground",
    children: a("notetaker_stopped", {
     notetaker: I.$
    })
   })]
  }) : e && (e.isError || "issue" === e.phase || "failed" === e.phase) ? (0, t.jsx)($, {
   status: e,
   cardType: "AgendaCard"
  }) : H(i) ? (0, t.jsx)(B, {
   isPaused: "livePaused" === i,
   isStopping: "liveStopping" === i
  }) : "ended" === i ? null : (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)("span", {
    className: "flex size-5 shrink-0 items-center justify-center",
    children: (0, t.jsx)(q.f, {
     size: "xxsm",
     "data-testid": "clean-joining-spinner",
     className: "size-3 text-clean-foreground [&_circle]:stroke-current [&_circle]:opacity-30 [&_path]:stroke-current"
    })
   }), (0, t.jsx)("span", {
    className: "truncate text-clean-foreground",
    children: "waitingForHost" === i ? o("step_waiting_for_host") : n ? a("step_connecting_to", {
     platform: n
    }) : a("step_connecting")
   })]
  })
 }, "o", 0, $], 826026)
}, 530151, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(453484),
  n = e.i(144499),
  r = e.i(754971),
  o = e.i(658839),
  a = e.i(882662);
 let s = "h-10",
  c = "data-clean-date-label";
 e.s(["k", 0, c, "i", 0, s, "$", 0, function({
  dateString: e,
  isSimplified: l = !1,
  isFirstGroup: d = !1
 }) {
  let u = (0, o.p)();
  return (0, t.jsx)("div", {
   className: (0, i.P)("pointer-events-none flex [.clean-sticky-dates_&]:sticky [.clean-sticky-dates_&]:z-[22]", l && !d ? (0, i.P)(s, "top-[calc(var(--clean-date-dock-y)_-_20px)] justify-center") : "top-[calc(var(--clean-date-dock-y)_-_8px)] justify-start", d ? "items-start" : "items-center"),
   children: (0, t.jsx)("div", {
    className: (0, i.P)("mx-auto flex w-full items-center justify-start", r.K, r.s),
    children: (0, t.jsx)(n.f.span, {
     layout: "position",
     style: {
      originX: 0
     },
     transition: (0, a.y)(u),
     className: "origin-left truncate text-[var(--clean-gray-900)] text-xs font-semibold",
     "data-testid": "section-header-date-label",
     [c]: "",
     children: e
    })
   })
  })
 }])
}, 226236, 642611, 962911, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(453484),
  n = e.i(144499),
  r = e.i(530151);

 function o({
  className: e
 }) {
  return (0, t.jsx)("div", {
   "aria-hidden": "true",
   className: (0, i.P)("h-px bg-repeat-x [background-image:linear-gradient(to_right,var(--clean-border)_6px,transparent_6px)] [background-size:12px_1px]", e),
   "data-testid": "clean-day-separator"
  })
 }
 e.s(["f", 0, o], 642611);
 var a = e.i(146524),
  s = e.i(882662);

 function c(e) {
  return null == e ? void 0 : `clean-feed-card-morph-${e}`
 }
 e.s(["S", 0, 4, "T", 0, c, "w", 0, function(e) {
  return e < 4 ? e : void 0
 }, "E", 0, function({
  identity: e,
  isLoading: t
 }) {
  let [i, n] = (0, a.useState)(!0);
  return (0, a.useLayoutEffect)(() => {
   if (t) return void n(!0);
   let e = setTimeout(() => n(!1), 1e3 * s.O.fast);
   return () => clearTimeout(e)
  }, [e, t]), i
 }], 962911);
 var l = e.i(754971),
  d = e.i(658839);

 function u({
  isSimplified: e,
  showTopSpacing: t,
  isFirstGroup: n
 }) {
  return {
   separator: "mb-[22px]",
   group: e ? "mb-2" : t ? "mt-8" : "",
   cards: (0, i.P)(e && !n ? "mt-1" : "mt-4", e ? "gap-1.5" : "gap-3")
  }
 }
 e.s(["V", 0, function({
  children: e,
  morphSlot: i
 }) {
  let r = (0, d.p)(),
   o = c(i);
  return (0, t.jsx)(n.f.div, {
   layout: !!o || void 0,
   layoutId: o,
   initial: !r && {
    opacity: 0
   },
   animate: {
    opacity: 1
   },
   transition: (0, s.y)(r, s.O.fast),
   "data-clean-feed-morph-slot": i,
   children: e
  })
 }, "O", 0, function({
  children: e,
  dateString: a,
  showSeparator: c,
  isSimplified: m = !1,
  showTopSpacing: p = !1,
  isFirstGroup: g = !1,
  withMiniControlsBoundary: h = !1
 }) {
  let f = (0, d.p)(),
   v = u({
    isSimplified: m,
    showTopSpacing: p,
    isFirstGroup: g
   });
  return (0, t.jsxs)(n.f.div, {
   layout: "position",
   transition: (0, s.y)(f),
   children: [c && (0, t.jsx)(o, {
    className: (0, i.P)("mx-auto", v.separator, l.K)
   }), (0, t.jsxs)("div", {
    "data-mini-controls-boundary": h ? "home-card-rail" : void 0,
    className: (0, i.P)("mx-auto flex flex-col", v.group, l.K),
    children: [(0, t.jsx)(r.$, {
     dateString: a,
     isSimplified: m,
     isFirstGroup: g
    }), (0, t.jsx)("div", {
     className: (0, i.P)("flex flex-col", v.cards),
     children: e
    })]
   })]
  })
 }, "P", 0, u], 226236)
}, 437091, 537041, e => {
 "use strict";
 var t = e.i(454865),
  i = e.i(81561);
 e.s(["f", 0, function(e) {
  let n = new Map;
  for (let r of e) {
   let e = (0, i.f)(new Date(1e3 * r.start_time)),
    o = (0, t.R)(e, "yyyy-MM-dd"),
    a = n.get(o);
   a ? a.speeches.push(r) : n.set(o, {
    key: o,
    date: e,
    speeches: [r]
   })
  }
  return Array.from(n.values())
 }], 437091);
 var n = e.i(616179),
  r = e.i(701029),
  o = e.i(592116);
 e.s(["f", 0, function() {
  let e = (0, o.r)("home.day_label"),
   t = (0, o.B)();
  return function(i = new Date) {
   let o = (0, n.f)(i) ? e("today") : (0, r.f)(i) ? e("yesterday") : t.dateTime(i, {
    weekday: "long"
   });
   return e("with_date", {
    day: o,
    date: t.dateTime(i, {
     month: "short",
     day: "numeric",
     ...i.getFullYear() === new Date().getFullYear() ? {} : {
      year: "numeric"
     }
    })
   })
  }
 }], 537041)
}, 853277, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(316057),
  n = e.i(491969),
  r = e.i(215435),
  o = e.i(408491),
  a = e.i(899824),
  s = e.i(376217),
  c = e.i(824504),
  l = e.i(592116),
  d = e.i(146524),
  u = e.i(151244),
  m = e.i(449009),
  p = e.i(775283),
  g = e.i(964523),
  h = e.i(527733),
  f = e.i(580463),
  v = e.i(516772),
  x = e.i(450232),
  _ = e.i(381401),
  b = e.i(711286),
  y = e.i(238523),
  j = e.i(472293),
  w = e.i(491482),
  k = e.i(894930);
 let N = (0, o.$)("clean-feed.conversation-actions");
 e.s(["f", 0, function({
  conversations: e,
  source: o = "all",
  onActionComplete: O,
  onDeleteSuccess: D
 }) {
  let S = (0, l.r)(),
   T = (0, s.d)(),
   {
    userId: E
   } = (0, x.f)(),
   P = (0, h.f)(),
   M = (0, c.F)(b.J),
   C = (0, c.F)(g.J),
   z = (0, c.F)(g.T),
   q = (0, c.F)(g.g),
   F = (0, c.F)(u.D),
   {
    mutate: K,
    isPending: R
   } = (({
    onSuccess: e,
    onError: t
   } = {}) => {
    let i = (0, s.d)();
    return (0, w.f)({
     mutationKey: ["clean-trash-speeches"],
     mutationFn: async ({
      otids: e
     }) => {
      let t = i.getQueryData(["user/profile"]),
       n = t?.user?.id || Number(k.x.userid);
      return (await (0, j.Yt)({
       query: {
        userid: n
       },
       body: {
        otid_list: e.join(",")
       },
       throwOnError: !0
      })).data
     },
     onMutate: async ({
      otids: e
     }) => {
      let t = new Set(e);
      await i.cancelQueries({
       queryKey: ["conversations"]
      });
      let n = i.getQueriesData({
       queryKey: ["conversations"]
      }).filter(e => void 0 !== e[1]).map(([e, t]) => ({
       queryKey: e,
       data: t
      }));
      return n.forEach(({
       queryKey: e
      }) => {
       i.setQueryData(e, e => e ? {
        ...e,
        pages: e.pages.map(e => ({
         ...e,
         speeches: e.speeches?.filter(e => !t.has(e.otid)) ?? []
        }))
       } : e)
      }), {
       previousConversations: n
      }
     },
     onError: (e, n, r) => {
      r?.previousConversations && r.previousConversations.forEach(({
       queryKey: e,
       data: t
      }) => {
       i.setQueryData(e, t)
      }), t?.(e, n)
     },
     onSuccess: (t, n) => {
      let {
       otids: r
      } = n;
      i.invalidateQueries({
       queryKey: ["conversations"]
      }), i.setQueriesData({
       queryKey: ["speechMetadata"]
      }, e => {
       if (!e) return e;
       let t = new Map(e);
       for (let e of r) t.delete(e);
       return t
      }), i.invalidateQueries({
       queryKey: ["channelMessages"]
      }), e?.(t, n)
     }
    })
   })({
    onSuccess: (e, {
     otids: r
    }) => {
     (0, i.w)(), (0, i.a)((0, t.jsx)(n.e, {
      description: r.length > 1 ? S("home.conversations.delete.success_bulk", {
       count: r.length
      }) : S("home.conversations.delete.success_single")
     })), F(e => e.filter(e => !r.includes(e.otid))), T.invalidateQueries({
      queryKey: ["conversations"]
     }), T.invalidateQueries({
      queryKey: f.c
     }), D?.(), O?.()
    },
    onError: (e, {
     otids: r
    }) => {
     (0, i.w)(), (0, i.a)((0, t.jsx)(n.F, {
      description: r.length > 1 ? S("home.conversations.delete.error_bulk") : S("home.conversations.delete.error_single")
     })), N.error({
      eventName: "Conversations_DeleteFailed",
      error: e
     })
    }
   }),
   {
    screen: Z
   } = (0, v.f)(),
   I = (0, d.useCallback)(e => !(0, y.r)(e) && null != E && e.owner?.id === E, [E]),
   A = (0, d.useCallback)(() => 0 !== e.length && (1 !== e.length || !!e[0].process_finished) && e.every(e => e.can_export && e.access_status !== m.w), [e]),
   H = {
    canExport: !R && A(),
    canDelete: !R && e.every(I),
    canShare: !R && !P && e.length > 0 && e.every(m.c),
    showDelete: "shared" !== o,
    showShare: !P
   };
  return {
   handleExport: (0, d.useCallback)(() => {
    0 !== e.length && ((0, p.C)({
     numSpeeches: e.length,
     screen: Z
    }), M("ExportModal"), C(e), z(!1), q(!1), O?.())
   }, [e, Z, M, C, z, q, O]),
   handleDelete: (0, d.useCallback)(async () => {
    if (0 === e.length) return;
    (0, p.D)({
     numSpeeches: e.length,
     screen: Z
    });
    let i = e.length > 1,
     n = e.length,
     o = e[0].title || "Untitled",
     s = i ? r.hr.conversationDeleteMultiple : r.hr.conversationDelete,
     c = i ? S("home.conversations.delete.bulk_message") : S("home.conversations.delete.single_message", {
      name: o
     }),
     l = i ? S("home.conversations.delete.warning_plural") : S("home.conversations.delete.warning");
    await (0, _.f)({
     title: i ? S("home.conversations.delete.bulk_title", {
      count: n
     }) : S("home.conversations.delete.single_title"),
     message: (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsx)("p", {
       className: "font-bold text-lg mb-4",
       children: c
      }), (0, t.jsx)("p", {
       className: "text-base text-gray-600",
       children: l
      })]
     }),
     danger: !0,
     confirmText: S("home.conversations.delete.confirm_button"),
     cancelText: "Cancel",
     track: {
      openModal: () => (0, a.z)((0, r.Fz)({
       PromptType: s,
       Screen: Z
      })),
      cancel: () => (0, a.z)((0, r.pC)({
       PromptType: s,
       Screen: Z
      })),
      confirmed: () => (0, a.z)((0, r.Y3)({
       PromptType: s,
       Screen: Z
      }))
     }
    }) && ((0, p.N)({
     speeches: e,
     screen: Z
    }), K({
     otids: e.map(e => e.otid)
    }))
   }, [e, S, Z, K]),
   permissions: H
  }
 }], 853277)
}, 829392, e => {
 "use strict";
 var t = e.i(833581),
  i = e.i(651993),
  n = e.i(287421);
 let r = [{
   phase: "scheduled",
   canSwitchToDevice: !1,
   isError: !1,
   copy: {
    scheduled: ["Otter will join your scheduled meeting", "Notetaker will join this scheduled meeting"]
   }
  }, {
   phase: "connecting",
   canSwitchToDevice: !1,
   isError: !1,
   copy: {
    working_on_joining: ["Otter is still working on joining the meeting", "Notetaker is still working on joining the meeting", "Notetaker is working on joining the meeting"]
   }
  }, {
   phase: "waitingForHost",
   canSwitchToDevice: !1,
   isError: !1,
   copy: {
    waiting_for_host: ["Otter is waiting for host to join and approve recording request", "Notetaker waiting for meeting host to join and grant recording permission"]
   }
  }, {
   phase: "joined",
   canSwitchToDevice: !1,
   isError: !1,
   copy: {
    joined: ["Otter joined your meeting", "Notetaker successfully joined meeting"],
    host_granted_permission: ["Host accepted recording access", "Meeting host granted Notetaker permission to record"],
    received_permission: ["Otter acquired recording permissions", "Notetaker received permission to record from the meeting host"],
    notes_without_audio: ["Otter joined to take notes without recording audio", "Notetaker took notes without recording audio"],
    shared_transcription_link: ["Otter shared the transcription link to your meeting participants", "Otter posted the transcription link to your meeting participants", "Notetaker shared transcription link with participants"],
    shared_live_summary: ["Otter posted live summary notes to your meeting participants", "Notetaker shared live summary with participants"],
    generating_live_summary: ["Otter is generating a live summary to be shared soon", "Generating live summary to Notetaker to share"],
    notified_recording: ["Otter announced that it was recording", "Notetaker notified meeting participants of recording"],
    sent_direct_message: ["Otter attempted to send you a DM in the meeting", "Notetaker sent a direct message in the meeting"],
    speech_after_silence: ["Otter detected speech after sending a headsup message", "Notetaker detected speech after a period of silence"]
   }
  }, {
   phase: "issue",
   canSwitchToDevice: !0,
   isError: !0,
   copy: {
    conferencing_app_rejoining: ["Conferencing App restarted while joining your meeting", "Encountered issue with conferencing app, Notetaker attempting to rejoin meeting"],
    zoom_rejoining: ["Zoom restarted while joining your meeting", "Encountered issue with Zoom, Notetaker attempting to rejoin the meeting"],
    audio_reconnecting: ["Otter failed to stream meeting audio, retrying", "Audio connection lost, Notetaker is trying to reconnect"],
    google_meet_credentials_rejoining: ["Otter is updating its credentials to join Google Meeting", "Updating Google Meet credentials, Notetaker attempting to rejoin the meeting"],
    google_meet_rejoining: ["Google Meet restarted", "Encountered issues with Google Meet, Notetaker attempting to rejoin the meeting"],
    connection_lost_rejoining: ["Otter lost its connection to the meeting", "Meeting connection lost, Notetaker attempting to rejoin"],
    webex_rejoining: ["Webex restarted", "Encountered issues with Webex, Notetaker attempting to rejoin the meeting"],
    teams_rejoining: ["Microsoft Teams restarted", "Encountered issues with Microsoft Teams Meet, Notetaker attempting to rejoin the meeting"],
    rejoining: ["Encountered issues joining meeting, Notetaker attempting to rejoin"],
    audio_disruption: ["Otter re-enabled audio", "Disruption in audio, Notetaker reconnecting to audio"]
   }
  }, {
   phase: "issue",
   canSwitchToDevice: !1,
   isError: !0,
   copy: {
    share_link_failed: ["Otter was unable to share transcription link with participants", "Notetaker couldn't share transcription link with meeting participants"],
    recording_notification_failed: ["Otter was unable to announce that it was recording", "Notetaker couldn't send recording notification"],
    transcription_interrupted: ["Audio is being captured despite interruption in transcription", "Transcription interruption, audio still recording"]
   }
  }, {
   phase: "issue",
   canSwitchToDevice: !0,
   isError: !1,
   copy: {
    silence_detected: ["Otter detected silence and sent a headsup message before leaving", "Silence detected, Notetaker sent warning before leaving"]
   }
  }, {
   phase: "removedByHost",
   canSwitchToDevice: !0,
   isError: !0,
   copy: {
    removed_by_host: ["Otter was removed by the host before joining the meeting", "Otter was removed by the host", "Notetaker removed by meeting host"]
   }
  }, {
   phase: "failed",
   canSwitchToDevice: !1,
   isError: !0,
   copy: {
    host_denied_recording: ["Host denied recording access", "Meeting host denied Notetaker recording access"],
    host_disabled_recording: ["Host disabled recording for this meeting", "Meeting host disabled recording for this meeting"],
    permission_revoked: ["Host revoked recording access, transcription stopped", "Transcription stopped because meeting host revoked recording permission"],
    blocked_by_zoom_admin: ["Your Zoom account admin blocked Otter from joining", "Notetaker access blocked by Zoom admin"],
    meeting_ended_before_join: ["Host ended meeting before Otter was able to join", "Meeting ended before Notetaker could join"],
    name_update_failed: ["Otter is unable to customize your Otter participant", "Couldn't update Notetaker name"]
   }
  }, {
   phase: "failed",
   canSwitchToDevice: !0,
   isError: !0,
   copy: {
    connection_lost: ["Meeting connection lost"],
    webinar_consent_not_supported: ["Zoom Webinar does not support host recording consent", "Webinar recording consent not supported"],
    host_not_present: ["Host is not present to request recording permission", "Meeting host is not present to grant recording permission to Notetaker"],
    permission_request_timed_out: ["Otter timed out requesting recording access", "Notetaker timed out requesting permission to record from meeting host"],
    couldnt_request_permission: ["Otter is unable to request recording of meeting", "Notetaker couldn't request recording permission"],
    couldnt_start_recording: ["Otter is unable to start recording", "Notetaker couldn't start recording"],
    couldnt_join_meeting: ["Otter was unable to connect to your meeting", "Otter was unable to join your meeting", "Otter missed the transcription window of your meeting", "Notetaker couldn't join meeting"],
    couldnt_join: [`This ${t.$} platform does not support Webex`, "Otter was unable to launch Zoom", "Notetaker couldn't join"],
    unable_to_join_meeting: ["Otter.ai was unable to join the meeting", "Notetaker unable to join meeting"],
    unable_to_join_meeting_as_guest: ["Otter.ai was unable to join the meeting as a guest", "Notetaker unable to join meeting as a guest"],
    unable_to_join: ["Otter failed to launch Zoom", "Notetaker unable to join"],
    timed_out_waiting_to_admit: ["Otter timed out waiting for the host to admit it", "Timed out waiting for host to admit Notetaker"],
    timed_out_waiting_for_host: ["Otter timed out waiting for the host to start the meeting", "Timed out waiting for host to join and start the meeting"],
    timed_out_waiting_for_zoom: ["Otter timed out waiting for client to start transcription", "Timed out waiting for Zoom to start"],
    transcription_error: ["Otter failed while transcribing meeting", "Transcription error occurred"],
    max_time_limit: ["Otter left due to max transcription time limit", "Recording stopped because maximum time limit reached"],
    teams_not_responding: ["Otter was unable to launch Microsoft Teams", "Notetaker couldn't join because Microsoft Teams not responding"],
    no_meeting_audio: ["Otter is unable to listen to your meeting audio", "Notetaker couldn't access meeting audio"],
    invalid_meeting_id: ["Your meeting ID is Invalid", "Notetaker couldn't join because of the meeting ID was invalid"],
    password_required: ["Conferencing link requires a valid password or a signed in user to join this meeting", "Conferencing link requires a valid password to join", "Notetaker couldn't join because meeting requires a password"],
    ended_unexpectedly: ["Otter left your meeting pre-maturely, we are investigating", "Meeting ended unexpectedly, we're investigating"],
    invitation_issue: ["Otter encountered an issue with your meeting invitation", "Notetaker couldn't join because of an issue with the meeting invitation"],
    security_verification_required: ["Otter is prevented from joining your meeting at the moment", "Notetaker couldn't join because security verification required"],
    location_restricted: ["Meeting geo location rules prevented Otter from joining", "Notetaker couldn't join due to location restrictions"],
    teams_live_event_unsupported: ["Teams live event does not support on-demand viewing"],
    meeting_full: ["Otter is unable to join because meeting is at capacity", "Notetaker couldn't join because meeting is full"],
    same_email_as_host: ["Otter is unable to register with the same email as the host", "Notetaker couldn't register due to using the same email as the meeting host"],
    start_transcription_error: ["Encountered an error launching Otter", "Error occurred while starting transcription"],
    vanity_id_not_found: ["Otter detected that the meeting vanity ID does not exist", "Notetaker couldn't join because meeting vanity ID not found"],
    email_required: ["Otter is unable to enter your email to join", "Notetaker couldn't join because the conferencing app required participant to enter an email"],
    panelist_link: ["Otter cannot join a panelist URL, please use an attendee URL", "Notetaker couldn't join panelist link, use attendee link instead"],
    meeting_not_found: ["Conferencing system reported this meeting does not exist", "Notetaker couldn't join because the conferencing app could not find this meeting"],
    webex_unavailable: ["Otter temporarily unavailable to record Webex meeting", "Notetaker couldn't join because Webex recording temporarily unavailable"],
    zoom_auth_failed: ["Otter was unable to authenticate Zoom user", "Otter was unable to authenticate with Zoom", "Notetaker couldn't join because Otter couldn't authenticate in to Zoom"],
    zoom_connect_failed: ["Otter is unable communicate with Zoom", "Notetaker couldn't join because Otter couldn't connect to Zoom"],
    issues_joining: ["Otter ran into issues joining your meeting", "Notetaker encountered issues joining meeting"],
    registration_required: ["Otter was redirected to register prior to joining", "Notetaker couldn't join because this meeting URL requires registration"],
    computer_audio_disabled: ["Unable to transcribe meeting, computer audio disabled", "Notetaker couldn't transcribe because computer audio is disabled"],
    zoom_error: ["Otter encountered an internal Zoom error", "Otter is ineligible for launching Zoom", "Notetaker couldn't join due to an error with Zoom"],
    save_audio_error: ["Otter encountered an error saving recorded audio", "Error occurred while saving audio recording"]
   }
  }],
  o = new Set(["Otter left the meeting as per your request", "Notetaker left meeting at request of a participant", "Otter left due to your plan's transcription length time limit", "Recording stopped because plan limit reached"]),
  a = new Set(["Meeting is set in the future", "Meeting or Webinar has not been started"]),
  s = new Map(r.flatMap(({
   copy: e,
   ...t
  }) => Object.entries(e).flatMap(([e, i]) => i.map(i => [i, {
   ...t,
   copyKey: e
  }])))),
  c = (e, ...t) => t.some(t => t.has(e));

 function l(e) {
  if (!e) return null;
  let t = s.get(e);
  return t ? {
   ...t,
   message: e
  } : o.has(e) ? {
   phase: "issue",
   message: e,
   copyKey: null,
   canSwitchToDevice: !0,
   isError: !1
  } : c(e, i.s, n.Z, i.J, n.q) ? {
   phase: "failed",
   message: e,
   copyKey: null,
   canSwitchToDevice: !a.has(e),
   isError: !0
  } : {
   phase: c(e, i.x, i.e, n.x) ? "joined" : "issue",
   message: e,
   copyKey: null,
   canSwitchToDevice: !1,
   isError: !1
  }
 }
 e.s(["N", 0, l, "V", 0, function(e) {
  let t = l(e)?.phase;
  return "removedByHost" === t || "failed" === t
 }])
}]);

//# sourceMappingURL=0ibz1zz_0sz55.js.map