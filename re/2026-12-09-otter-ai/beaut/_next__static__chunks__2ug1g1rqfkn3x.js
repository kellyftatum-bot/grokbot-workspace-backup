(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 374617, 474762, e => {
 "use strict";
 var t = e.i(108186),
  a = e.i(778733);
 let s = (0, t.N)(a.H.REFERRAL_SIGNUP_ENABLED, !1);
 e.s(["f", 0, s], 374617);
 let i = (0, t.N)(a.H.SHARING_TOKEN_FLOW, null),
  n = (0, t.N)(a.H.SHARING_TOKEN_DATA, null);
 e.s(["z", 0, n, "x", 0, i], 474762)
}, 561773, e => {
 "use strict";
 var t = e.i(23830),
  a = e.i(220219),
  s = e.i(888009),
  i = e.i(316057),
  n = e.i(557525),
  r = e.i(491969),
  o = e.i(45994),
  l = e.i(197384),
  c = e.i(156679),
  d = e.i(656612),
  p = e.i(945632),
  u = e.i(491482),
  m = e.i(832531),
  f = e.i(376217),
  h = e.i(437086),
  x = e.i(592116),
  _ = e.i(146524),
  g = e.i(610659),
  b = e.i(472293),
  v = e.i(877321),
  j = e.i(894930),
  y = e.i(381401),
  w = e.i(733026);

 function N(e = 32) {
  let t = (0, _.useRef)(null),
   a = (0, _.useRef)(null),
   [s, i] = (0, _.useState)(!1),
   n = (0, _.useRef)(0);
  return (0, _.useEffect)(() => {
   let s = t.current,
    r = a.current;
   if (!s || !r) return;
   let o = 0,
    l = !1,
    c = () => {
     cancelAnimationFrame(o), o = requestAnimationFrame(() => {
      if (l) return;
      let t = s.parentElement;
      if (!t) return;
      let a = t.clientWidth,
       o = Number.parseFloat(getComputedStyle(t).columnGap) || 0,
       c = Array.from(t.children),
       d = 0;
      for (let e of c) e !== s && 0 >= Number.parseFloat(getComputedStyle(e).flexGrow) && (d += e.offsetWidth);
      let p = a - d - o * Math.max(0, c.length - 1),
       u = r.scrollWidth;
      u <= 0 || i(t => t ? p < n.current + e : (n.current = u, u > p))
     })
    };
   c();
   let d = new ResizeObserver(c),
    p = s.parentElement;
   return p && d.observe(p), d.observe(s), d.observe(r), () => {
    l = !0, cancelAnimationFrame(o), d.disconnect(), n.current = 0
   }
  }, [e]), {
   containerRef: t,
   contentRef: a,
   isCompact: s
  }
 }
 var k = e.i(199607),
  C = e.i(453484),
  S = e.i(399550),
  E = e.i(706816),
  I = e.i(354736),
  z = e.i(824504);
 e.i(132248);
 var O = e.i(532700),
  D = e.i(215435),
  F = e.i(899824),
  P = e.i(964523),
  M = e.i(810844),
  T = e.i(909112),
  $ = e.i(516772),
  L = e.i(533053),
  q = e.i(711286),
  U = e.i(25483);

 function A(e) {
  return e ? (0, U.l)(e) ? "data_retention_blocked" : 0 === e.access_status ? "archived" : e.process_finished ? e.can_export ? null : "no_export_access" : "processing" : null
 }

 function R(e) {
  return e ? (0, U.l)(e) ? "data_retention_blocked" : (0, U.S)(e) ? "blocked" : A(e) : null
 }

 function K(e, t, a, s) {
  switch (a) {
   case "data_retention_blocked":
    return e(`${t}.tooltip_data_retention_blocked`, s);
   case "blocked":
    return e(`${t}.tooltip_blocked`, s);
   case "archived":
    return e(`${t}.tooltip_archived`, s);
   case "processing":
    return e(`${t}.tooltip_processing`, s);
   case "no_export_access":
    return e(`${t}.tooltip_no_export_access`, s);
   default:
    return e(`${t}.menu_description`, s)
  }
 }

 function H() {
  let e = (0, f.d)(),
   {
    otid: t
   } = (0, h.useParams)(),
   {
    screen: a
   } = (0, $.f)(),
   {
    data: s
   } = (0, L.f)({
    otid: t,
    options: {
     enabled: !!t,
     select: e => ({
      access_status: e.access_status,
      block_transcript_display: e.block_transcript_display,
      block_transcript_display_data_retention: e.block_transcript_display_data_retention,
      can_export: e.can_export,
      crm_export_urls: e.crm_export_urls,
      process_finished: e.process_finished,
      speech_id: e.speech_id
     })
    }
   }),
   i = (0, z.F)(P.J),
   n = (0, z.F)(P.T),
   r = (0, z.F)(P.g),
   o = (0, z.F)(q.J),
   l = A(s),
   c = !s || null !== l,
   d = R(s),
   p = !s || null !== d,
   u = (0, _.useCallback)((s = !1) => {
    if (!t) return;
    let l = e.getQueryData((0, T.g)(t).queryKey) ?? e.getQueryData((0, M.f)(t).queryKey);
    !l || (s ? R(l) : A(l)) || ((0, F.z)((0, D.sc)({
     Screen: a
    })), o("ExportModal"), i([l]), n(s), r(!1))
   }, [t, a, e, o, i, n, r]);
  return {
   otid: t,
   speech: s,
   disableReason: l,
   isDisabled: c,
   transcriptContentDisableReason: d,
   isTranscriptContentDisabled: p,
   openConversationExport: u
  }
 }

 function G() {
  let e = (0, x.r)("global-header"),
   {
    speech: t,
    disableReason: a,
    isDisabled: i,
    openConversationExport: n
   } = H(),
   {
    isDesktop: r
   } = (0, E.z)(),
   {
    buttonSurfaceClass: c,
    chipSizeClass: d
   } = (0, I.f)(),
   p = (0, z.y)(O.f);
  return t ? (0, s.jsx)(l.f, {
   caption: a ? K(e, "export", a) : e("export.toolbar_description"),
   side: "bottom",
   delayDuration: 0,
   className: "[-webkit-app-region:no-drag]",
   children: p ? (0, s.jsx)(k.f, {
    variant: "tertiary",
    "aria-label": e("transcript_more_options.export"),
    "aria-disabled": i || void 0,
    onClick: i ? void 0 : () => n(),
    className: (0, C.P)("[-webkit-app-region:no-drag]", d, c, "text-button-ghost-text", i && "!cursor-default !text-state-disabled hover:!bg-transparent active:!bg-transparent"),
    "data-testid": "export-button",
    children: (0, s.jsx)(S.f, {
     size: 20
    })
   }) : (0, s.jsx)(o.f, {
    type: "button",
    size: r ? "sm" : "lg",
    variant: "ghost",
    shape: r ? "square" : "circle",
    "aria-label": e("transcript_more_options.export"),
    "aria-disabled": i || void 0,
    onClick: i ? void 0 : () => n(),
    className: (0, C.P)("[-webkit-app-region:no-drag] !rounded-lg before:!rounded-lg", d, c, i && "!cursor-default !text-button-ghost-text-disabled !bg-transparent hover:!bg-transparent active:!bg-transparent"),
    "data-testid": "export-button",
    children: (0, s.jsx)(S.f, {
     size: 24
    })
   })
  }) : null
 }
 var W = e.i(341331),
  B = e.i(145895),
  V = e.i(701746),
  Q = e.i(440377),
  Y = e.i(756139),
  Z = e.i(304123),
  J = e.i(527733),
  X = e.i(717734),
  ee = e.i(822273),
  et = e.i(63824),
  ea = e.i(538627),
  es = e.i(270641),
  ei = e.i(922945);

 function en({
  otid: e,
  isCompact: t = !1
 } = {}) {
  let {
   otid: a
  } = (0, h.useParams)(), i = e ?? a, n = (0, x.r)("global-header"), r = (0, x.r)("request-access"), {
   isDesktop: o
  } = (0, E.z)(), c = (0, Z.I)(o), d = c ? Y.j : "h-8", {
   data: p
  } = (0, ee.t)(i ?? "", ["permissions", "link_share", "shared_emails", "shared_groups", "non_member_shared_groups", "owner"]), {
   workspace: u
  } = (0, ea.f)(), f = !!p?.permissions?.share, g = (p?.shared_emails?.length ?? 0) > 0 || !!p && (0, es.f)(p).length > 0, b = p?.link_share?.scope === "public" || p?.link_share?.scope === "workspace" || g, v = p?.link_share?.scope === "public" ? n("share_tooltip.public") : p?.link_share?.scope === "workspace" ? n("share_tooltip.workspace", {
   workspace: u?.name ?? ""
  }) : n(g ? "share_tooltip.restricted" : "share_tooltip.private"), j = (0, J.f)(), y = function(e) {
   let {
    data: t
   } = (0, m.f)({
    ...(0, et.f)(e ?? ""),
    enabled: !!e
   });
   return t?.pending_requests?.length ?? 0
  }(i), w = (0, ei.f)(i), N = (0, _.useCallback)(async () => {
   i && await (0, X.f)(i)
  }, [i]);
  if (!f || !i) return null;
  let k = (0, s.jsxs)("div", {
   className: "relative flex items-center",
   children: [(0, s.jsxs)("div", {
    className: (0, C.P)("flex items-stretch rounded-lg bg-state-selected", j && "opacity-50"),
    children: [(0, s.jsx)(l.f, {
     caption: v,
     delayDuration: 0,
     children: (0, s.jsx)(W.f, {
      variant: "primary",
      size: "md",
      className: (0, C.P)(d, c ? "!rounded-l-lg" : "rounded-l-lg", "rounded-r-none border-r border-blue-500 px-2 [-webkit-app-region:no-drag]", t && "[&_[data-label]]:hidden"),
      onClick: N,
      disabled: j,
      "data-testid": "share-button",
      "data-tutorial": "recording-v2-share-button",
      "aria-label": t ? n("share") : void 0,
      iconStart: b ? (0, s.jsx)(Q.f, {
       size: 20
      }) : (0, s.jsx)(V.f, {
       size: 20
      }),
      children: !t && n("share")
     })
    }), j ? (0, s.jsx)(W.f, {
     variant: "primary",
     size: "md",
     className: (0, C.P)(d, "rounded-l-none", c ? "!rounded-r-lg" : "rounded-r-lg", "px-2 [&_[data-label]]:px-0 [-webkit-app-region:no-drag]"),
     disabled: !0,
     "aria-label": n("copy_link.action_label"),
     "data-testid": "copy-link-button",
     children: (0, s.jsx)(B.f, {
      size: 20
     })
    }) : (0, s.jsx)(l.f, {
     caption: n("copy_link.action_label"),
     delayDuration: 0,
     className: "[-webkit-app-region:no-drag]",
     children: (0, s.jsx)(W.f, {
      variant: "primary",
      size: "md",
      className: (0, C.P)(d, "rounded-l-none", c ? "!rounded-r-lg" : "rounded-r-lg", "px-2 [&_[data-label]]:px-0 [-webkit-app-region:no-drag]"),
      onClick: w,
      "aria-label": n("copy_link.action_label"),
      "data-testid": "copy-link-button",
      children: (0, s.jsx)(B.f, {
       size: 20
      })
     })
    })]
   }), y > 0 && !j && (0, s.jsx)("span", {
    className: (0, C.P)("pointer-events-none absolute -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-negative px-1 text-xs font-semibold text-on-negative [-webkit-app-region:no-drag]", t ? "right-[42%]" : "right-[30%]"),
    children: y
   })]
  });
  return j ? (0, s.jsx)(l.f, {
   caption: r("share.blocked_tooltip"),
   delayDuration: 0,
   children: (0, s.jsx)("div", {
    children: k
   })
  }) : k
 }
 e.i(231143);
 var er = e.i(562208),
  eo = e.i(360308);
 e.i(970738);
 var el = e.i(117863),
  ec = e.i(142248);
 e.i(167058);
 var ed = e.i(228127),
  ep = e.i(148398),
  eu = e.i(534992),
  em = e.i(823347),
  em = em,
  ef = e.i(766349),
  ef = ef,
  eh = e.i(368833),
  eh = eh,
  ex = e.i(124447),
  e_ = e.i(609311),
  eg = e.i(450232),
  eb = e.i(794678),
  ev = e.i(953470);
 let ej = "Otter Present View",
  ey = "menubar=no,toolbar=no,location=yes,resizable=yes,scrollbars=yes,status=no";

 function ew() {
  return (0, ev.h)(e => {
   let t = e.screen,
    a = Math.round(.8 * t.availWidth),
    s = Math.round(.8 * t.availHeight),
    i = Math.round((t.availLeft ?? 0) + (t.availWidth - a) / 2),
    n = Math.round((t.availTop ?? 0) + (t.availHeight - s) / 2);
   return `${ey},width=${a},height=${s},left=${i},top=${n}`
  }, ey)
 }
 let eN = (0, e_.f)({
  loggerName: "go-live",
  eventName: "PresentMenuError",
  section: "PresentMenu"
 });

 function ek({
  otid: e
 }) {
  let t, a, c, d, p = (0, x.r)("go-live"),
   {
    user: m
   } = (0, eg.f)(),
   {
    parsedResult: f
   } = (0, eb.useDeviceInfo)(),
   {
    isStartingPresent: h,
    startPresent: g
   } = (t = (0, x.r)("go-live"), a = (0, u.f)({
    mutationFn: async e => (await (0, b.qb)({
     body: e,
     throwOnError: !0
    })).data
   }), c = (0, _.useRef)(null), d = (0, _.useCallback)(async n => {
    if (a.isPending) return;
    let o = c.current?.otid === e ? c.current : null;
    if (o) {
     let e = o.popup;
     if (e && !e.closed) return void e.focus();
     let t = window.open(o.url, ej, ew());
     return void(c.current = {
      ...o,
      popup: t
     })
    }
    let l = window.open("", ej, ew());
    try {
     let t = await a.mutateAsync({
      otid: e,
      new_url_key: n
     });
     if ("OK" !== t.status) throw Error("Go Live returned a non-OK response");
     let s = `${window.location.origin}/evt/${t.event_url}`,
      i = l;
     i && !i.closed ? i.location.href = s : i = window.open(s, ej, ew()), c.current = {
      otid: e,
      url: s,
      popup: i
     }
    } catch {
     l?.close(), (0, i.a)((0, s.jsx)(r.F, {
      description: t("errors.present_failed"),
      showCloseIcon: !0
     }))
    }
   }, [a, e, t]), {
    isStartingPresent: a.isPending,
    startPresent: d
   }),
   v = "mobile" === f.platform.type;
  return !m?.can_go_live || v ? null : (0, s.jsxs)(n.G, {
   children: [(0, s.jsx)(l.f, {
    caption: p("present"),
    side: "bottom",
    children: (0, s.jsx)(n.X, {
     asChild: !0,
     children: (0, s.jsx)(o.f, {
      "aria-label": p("present"),
      variant: "ghost",
      size: "lg",
      disabled: h,
      "data-testid": "present-menu-trigger",
      children: (0, s.jsx)(eh.f, {})
     })
    })
   }), (0, s.jsx)(n.t, {
    children: (0, s.jsxs)(n.L, {
     align: "end",
     sideOffset: 8,
     className: "z-[9999] w-[320px]",
     children: [(0, s.jsx)(n.r, {
      className: "h-auto p-3 [&_[data-label]]:overflow-visible [&_[data-label]]:whitespace-normal [&_[data-label]]:text-clip",
      disabled: h,
      onSelect: () => void g(!1),
      "data-testid": "present-static-link",
      children: (0, s.jsxs)("div", {
       className: "flex items-start gap-3",
       children: [(0, s.jsx)(ef.f, {
        size: 18,
        className: "mt-0.5 shrink-0"
       }), (0, s.jsxs)("div", {
        className: "flex min-w-0 flex-col",
        children: [(0, s.jsx)("span", {
         className: "text-sm font-semibold",
         children: p("static_link.title")
        }), (0, s.jsx)("span", {
         className: "whitespace-normal text-xs text-muted",
         children: p("static_link.description")
        })]
       })]
      })
     }), (0, s.jsx)(n.r, {
      className: "h-auto p-3 [&_[data-label]]:overflow-visible [&_[data-label]]:whitespace-normal [&_[data-label]]:text-clip",
      disabled: h,
      onSelect: () => void g(!0),
      "data-testid": "present-dynamic-link",
      children: (0, s.jsxs)("div", {
       className: "flex items-start gap-3",
       children: [(0, s.jsx)(em.f, {
        size: 18,
        className: "mt-0.5 shrink-0"
       }), (0, s.jsxs)("div", {
        className: "flex min-w-0 flex-col",
        children: [(0, s.jsx)("span", {
         className: "text-sm font-semibold",
         children: p("dynamic_link.title")
        }), (0, s.jsx)("span", {
         className: "whitespace-normal text-xs text-muted",
         children: p("dynamic_link.description")
        })]
       })]
      })
     })]
    })
   })]
  })
 }

 function eC({
  otid: e
 }) {
  return (0, s.jsx)(ex.m, {
   fallback: null,
   onError: eN,
   children: (0, s.jsx)(ek, {
    otid: e
   })
  })
 }
 var eS = e.i(348855),
  eE = e.i(119310),
  eI = e.i(261684),
  ez = e.i(209599),
  eO = e.i(101409),
  eD = e.i(670477),
  eF = e.i(208889),
  eP = e.i(606095),
  eM = e.i(228975),
  eT = e.i(168869),
  e$ = e.i(694555),
  eL = e.i(711726),
  eq = e.i(276155),
  eU = e.i(292916),
  eA = e.i(743651),
  eR = e.i(475999),
  eK = e.i(674609),
  eH = e.i(348629);
 let eG = (e, t) => ["crm_speech_export", e, t];

 function eW({
  service: e,
  speechId: t
 }) {
  return {
   queryKey: eG(e, t),
   queryFn: async () => (await (0, b.$U)({
    path: {
     service: e,
     speech_id: t
    },
    throwOnError: !0
   })).data
  }
 }

 function eB(e) {
  return (0, i.a)((0, s.jsx)(r.r, {
   toastVariant: "info",
   icon: (0, s.jsx)(eA.f, {
    size: "xsm",
    "data-testid": null
   }),
   description: e
  }))
 }

 function eV(e, t) {
  (0, i.X)(e), (0, i.a)(t)
 }
 var eQ = e.i(208283);
 let eY = {
   open: D.vw.crmManualSelectOpen,
   searchSuccess: D.vw.crmManualSelectSearchSuccess,
   exportSuccess: D.vw.crmManualSelectExportSuccess,
   close: D.vw.crmManualSelectClose,
   deleteDialogOpen: D.vw.crmManualSelectDeleteDialogOpen,
   deleteSuccess: D.vw.crmManualSelectDeleteSuccess,
   unlinkSuccess: D.vw.crmManualSelectUnlinkSuccess,
   deleteDialogClose: D.vw.crmManualSelectDeleteDialogClose
  },
  eZ = (0, _.createContext)(null);

 function eJ({
  service: e,
  speechOtid: t,
  children: a
 }) {
  let i = (0, _.useMemo)(() => ({
   service: e,
   speechOtid: t
  }), [e, t]);
  return (0, s.jsx)(eZ.Provider, {
   value: i,
   children: a
  })
 }

 function eX({
  action: e,
  service: t,
  speechOtid: a,
  mode: s,
  count: i
 }) {
  (0, F.z)((0, D.VY)({
   UIElementID: eY[e],
   Name: t,
   Screen: D.Uc.conversationPage,
   speechOTID: a,
   ...s ? {
    Text: s
   } : {},
   ...void 0 === i ? {} : {
    Count: i
   }
  }))
 }

 function e0({
  isOpen: e,
  service: t,
  displayName: a,
  speechId: i,
  speechOtid: n,
  onBack: o,
  onDone: l
 }) {
  let c = (0, x.r)("crm-export"),
   d = function({
    onSuccess: e,
    onError: t
   } = {}) {
    let a = (0, f.d)();
    return (0, u.f)({
     mutationFn: async ({
      service: e,
      speechId: t,
      keepRecord: a
     }) => {
      let s = await (0, b.rY)({
       path: {
        service: e,
        speech_id: t
       },
       query: {
        keep_record: a
       }
      });
      if (s.error) throw Error(s.error.message);
      return s.data
     },
     onSuccess: (t, s) => {
      a.invalidateQueries({
       queryKey: eG(s.service, s.speechId)
      }), e?.(s)
     },
     onError: t
    })
   }();

  function p() {
   eX({
    action: "deleteDialogClose",
    service: t,
    speechOtid: n
   }), o()
  }

  function m(e) {
   l();
   let o = eB(c("toast.remove_in_progress", {
    crmName: a
   }));
   d.mutateAsync({
    service: t,
    speechId: i,
    keepRecord: e
   }).then(() => {
    eX({
     action: e ? "unlinkSuccess" : "deleteSuccess",
     service: t,
     speechOtid: n
    }), eV(o, (0, s.jsx)(r.e, {
     description: c(e ? "toast.remove_success_soft" : "toast.remove_success_hard", {
      crmName: a
     }),
     showCloseIcon: !0
    }))
   }).catch(e => {
    eV(o, (0, s.jsx)(r.F, {
     description: e.message || c("toast.remove_error", {
      crmName: a
     }),
     showCloseIcon: !0
    }))
   })
  }
  return (0, s.jsx)(eK.f, {
   "data-testid": "crm-delete-confirm-modal",
   isOpen: e,
   onOpenChange: e => {
    e || p()
   },
   size: "sm",
   action: null,
   Header: (0, s.jsxs)(s.Fragment, {
    children: [(0, s.jsx)("div", {
     className: "px-[var(--dialog-padding-x)] pt-6 pb-1",
     children: (0, s.jsx)(W.f, {
      variant: "ghost",
      size: "md",
      onClick: p,
      iconStart: (0, s.jsx)(eQ.f, {}),
      "data-testid": "crm-delete-confirm-back",
      children: c("delete_confirm.back")
     })
    }), (0, s.jsx)(eR.s, {
     title: c(`delete_confirm.${t}.title`),
     description: c(`delete_confirm.${t}.description`),
     className: "pt-0"
    })]
   }),
   Footer: (0, s.jsxs)(s.Fragment, {
    children: [(0, s.jsx)(W.f, {
     variant: "outlineNeutral",
     onClick: () => m(!0),
     "data-testid": "crm-delete-confirm-keep",
     children: c(`delete_confirm.${t}.keep`)
    }), (0, s.jsx)(W.f, {
     variant: "negative",
     onClick: () => m(!1),
     "data-testid": "crm-delete-confirm-delete",
     children: c(`delete_confirm.${t}.delete`)
    })]
   }),
   children: null
  })
 }
 let e1 = "CrmExportModal";

 function e2(e, t) {
  return e.filter(e => t.includes(e.object_type))
 }

 function e4(e, t, a) {
  return [...e.filter(e => !t.includes(e.object_type)), ...a]
 }
 var e3 = e.i(196897);

 function e5({
  service: e,
  name: t,
  objectType: a
 }) {
  return {
   queryKey: ["crm_search", e, t, a ?? "all"],
   queryFn: async () => (await (0, b.bF)({
    path: {
     service: e
    },
    query: a ? {
     name: t,
     object_type: a
    } : {
     name: t
    },
    throwOnError: !0
   })).data.crm_objects
  }
 }
 var e6 = e.i(346172),
  e7 = e.i(972798),
  e9 = e.i(997359),
  e8 = e.i(22383),
  te = e.i(190673),
  tt = e.i(812632),
  ta = e.i(555767),
  ts = e.i(8570);

 function ti(e) {
  return `search-select-option-${e.id}`
 }

 function tn(e) {
  return ti(e.item)
 }

 function tr({
  text: e,
  isHighlighted: t,
  className: a
 }) {
  let [i, n] = (0, _.useState)(!1), r = (0, _.useRef)(null), o = (0, _.useCallback)(() => {
   let e = r.current;
   !e || t ? n(!1) : n(e.scrollWidth > e.clientWidth)
  }, [t]);
  (0, _.useEffect)(() => {
   o()
  }, [o, e]);
  let c = (0, s.jsx)("span", {
   ref: r,
   className: (0, C.P)(t ? "whitespace-normal break-words" : "block truncate", a),
   children: e
  });
  return t || !i ? c : (0, s.jsx)(l.f, {
   side: "top",
   caption: e,
   children: c
  })
 }

 function to({
  option: e,
  optionId: t,
  isHighlighted: a,
  onHighlight: i,
  onSelect: n,
  getOptionTestId: r
 }) {
  let o = (0, _.useRef)(null),
   {
    primaryText: l,
    secondaryText: c
   } = e.item;
  return (0, _.useEffect)(() => {
   a && o.current?.scrollIntoView({
    block: "nearest"
   })
  }, [a]), (0, s.jsx)(ta.E, {
   ref: o,
   id: t,
   role: "option",
   tabIndex: -1,
   "aria-selected": a,
   "data-highlighted": a ? "" : void 0,
   className: "py-1.5",
   onMouseEnter: i,
   onMouseDown: e => e.preventDefault(),
   onClick: n,
   "data-testid": r?.(e) ?? `search-select-option-${t}`,
   children: (0, s.jsxs)("span", {
    className: "flex min-w-0 flex-col",
    children: [(0, s.jsx)(tr, {
     text: l,
     isHighlighted: a
    }), c && (0, s.jsx)(tr, {
     text: c,
     isHighlighted: a,
     className: "text-subtle text-xs"
    })]
   })
  })
 }

 function tl({
  options: e,
  listboxId: t,
  highlightedId: a,
  onHighlight: i,
  onSelectOption: n,
  minSearchLength: r,
  statusLabels: o,
  isSearching: l,
  isEmpty: c,
  isError: d,
  isBelowMinLength: p,
  getOptionTestId: u,
  "data-testid": m = "search-select-results"
 }) {
  return (0, s.jsx)(te.c, {
   className: "z-10",
   align: "start",
   sideOffset: 8,
   onOpenAutoFocus: e => e.preventDefault(),
   asChild: !0,
   children: (0, s.jsx)(ta.D, {
    id: t,
    role: "listbox",
    elevated: !0,
    itemFontWeight: "normal",
    "data-testid": m,
    asChild: !0,
    children: (0, s.jsxs)(ts.u, {
     children: [(0, s.jsxs)(ts.N, {
      className: (0, C.P)("w-[min(var(--radix-popper-available-width),var(--radix-popper-anchor-width))]", "max-h-[min(300px,var(--radix-popper-available-height))]"),
      children: [e.map(e => {
       let t = tn(e);
       return (0, s.jsx)(to, {
        option: e,
        optionId: t,
        isHighlighted: a === t,
        onHighlight: () => i(t),
        onSelect: () => n(e),
        getOptionTestId: u
       }, t)
      }), p ? (0, s.jsx)(ta.m, {
       children: o.minLengthHint(r)
      }) : d ? (0, s.jsx)(ta.m, {
       className: "text-negative",
       children: o.error
      }) : l ? (0, s.jsxs)(ta.m, {
       className: "gap-2",
       children: [(0, s.jsx)(eA.f, {
        size: "xsm",
        "data-testid": null
       }), o.searching]
      }) : c && (0, s.jsx)(ta.m, {
       children: o.noResults
      })]
     }), (0, s.jsx)(ts.V, {
      orientation: "vertical",
      children: (0, s.jsx)(ts.Y, {})
     })]
    })
   })
  })
 }
 var tc = e.i(89728);

 function td({
  results: e,
  excludedItemIds: t = [],
  setText: a,
  pinnedItem: s,
  onSelectItem: i
 }) {
  let [n, r] = (0, _.useState)(!1), o = (0, _.useId)(), l = (0, _.useMemo)(() => new Set(t), [t]), c = (0, _.useMemo)(() => {
   let t = e.filter(e => e.id !== s?.id && !l.has(e.id));
   return [...s ? [{
    kind: "item",
    item: s
   }] : [], ...t.map(e => ({
    kind: "item",
    item: e
   }))]
  }, [s, e, l]), d = (0, _.useMemo)(() => c.map(tn), [c]), p = (0, _.useCallback)(e => {
   i(e.item), a(""), r(!1)
  }, [i, a]), u = (0, _.useCallback)(e => {
   let t = c.find(t => tn(t) === e);
   t && p(t)
  }, [c, p]), m = (0, tc.Y)({
   isOpen: n,
   onSelect: u,
   onClose: () => r(!1),
   listboxId: o
  });
  return (0, _.useEffect)(() => {
   m.setOptionIds(d)
  }, [d, m.setOptionIds]), {
   options: c,
   isOpen: n,
   setIsOpen: r,
   comboboxNav: m,
   selectOption: p,
   listboxId: o
  }
 }

 function tp({
  label: e,
  value: t,
  onChange: a,
  getItemKey: i,
  getItemLabel: n,
  searchResults: r,
  searchStatus: o,
  statusLabels: l,
  minSearchLength: c,
  excludedItemIds: d = [],
  onSelectItem: p,
  onSearchTextChange: u,
  placeholder: m,
  disabled: f = !1,
  getChipTestId: h,
  getOptionTestId: x,
  resultsTestId: g,
  "data-testid": b
 }) {
  let v = (0, _.useId)(),
   j = (0, _.useRef)(null),
   [y, w] = (0, _.useState)(""),
   N = (0, _.useCallback)(e => {
    w(e), u?.(e)
   }, [u]),
   k = t.map(i).join("\0"),
   C = (0, _.useMemo)(() => [...t], [k]),
   {
    options: S,
    isOpen: E,
    setIsOpen: I,
    comboboxNav: z,
    selectOption: O,
    listboxId: D
   } = td({
    results: r,
    excludedItemIds: d,
    setText: N,
    onSelectItem: p
   }),
   F = (0, e8.f)({
    value: C,
    onChange: a,
    delimiters: [],
    inputValue: y,
    onInputChange: e => {
     N(e), e.trim() && I(!0)
    },
    createTag: () => null,
    getTagKey: i
   }),
   {
    ref: P,
    ...M
   } = F.input.getProps({
    ...z.comboboxInputProps,
    onKeyDown: tt.G
   });
  return (0, s.jsxs)("div", {
   className: "flex flex-col gap-1.5",
   children: [(0, s.jsx)(e7.f, {
    htmlFor: v,
    className: "whitespace-nowrap",
    children: e
   }), (0, s.jsxs)(te.F, {
    open: E,
    onOpenChange: I,
    children: [(0, s.jsx)(te.g, {
     asChild: !0,
     children: (0, s.jsx)(e6.o, {
      disabled: f,
      "data-testid": b,
      onKeyDownCapture: z.handleKeyDownCapture,
      children: (0, s.jsxs)(e6.O, {
       ...F.root.getProps({}),
       children: [F.tags.map(({
        data: e,
        getProps: t,
        removeButton: a
       }) => {
        let {
         key: r,
         ...o
        } = t({}), l = h?.(e);
        return (0, s.jsxs)(e9.d, {
         ...o,
         size: "sm",
         className: "max-w-[calc(100%-2.5rem)] min-w-0",
         "data-testid": l ?? `search-select-chip-${i(e)}`,
         children: [(0, s.jsx)(e9.w, {
          className: "min-w-0 truncate",
          title: n(e),
          children: n(e)
         }), !f && (0, s.jsx)(e9.H, {
          ...a.getProps({}),
          "data-interactive": !0,
          className: "shrink-0",
          "data-testid": l ? `${l}-remove` : `search-select-chip-${i(e)}-remove`,
          children: (0, s.jsx)(eH.f, {})
         })]
        }, r)
       }), (0, s.jsx)(e6.H, {
        id: v,
        className: y ? "min-w-[8rem]" : "min-w-[1.5rem]",
        style: {
         flexBasis: y ? "8rem" : 0
        },
        placeholder: 0 === t.length ? m : void 0,
        autoComplete: "off",
        "data-testid": b ? `${b}-input` : "search-multi-select-input",
        ref: e => {
         "function" == typeof P ? P(e) : P && "object" == typeof P && "current" in P && (P.current = e), j.current = e
        },
        onBlur: function() {
         requestAnimationFrame(() => {
          document.activeElement !== j.current && (N(""), I(!1))
         })
        },
        ...M
       })]
      })
     })
    }), (0, s.jsx)(tl, {
     options: S,
     listboxId: D,
     highlightedId: z.highlightedId,
     onHighlight: z.setHighlightedId,
     onSelectOption: O,
     minSearchLength: c,
     statusLabels: l,
     getOptionTestId: x,
     "data-testid": g,
     ...o
    })]
   })]
  })
 }

 function tu({
  label: e,
  value: t,
  onChange: a,
  getItemKey: i,
  getItemLabel: n,
  getSearchSelectItem: r,
  searchResults: l,
  searchStatus: c,
  statusLabels: d,
  minSearchLength: p,
  excludedItemIds: u = [],
  clearable: m = !1,
  clearLabel: f,
  onSelectItem: h,
  onSearchTextChange: x,
  placeholder: g,
  disabled: b = !1,
  getOptionTestId: v,
  resultsTestId: j,
  "data-testid": y
 }) {
  let w = (0, _.useId)(),
   N = (0, _.useRef)(null),
   k = (0, _.useRef)(!1),
   [S, E] = (0, _.useState)(""),
   [I, z] = (0, _.useState)(!1),
   O = (0, _.useCallback)(e => {
    e.length > 0 && (k.current = !0), E(e), x?.(e)
   }, [x]),
   D = !!(t && !I),
   F = I && 0 === S.length && !!t,
   P = F && !k.current,
   M = t ? r?.(t) ?? {
    id: i(t),
    primaryText: n(t)
   } : null,
   {
    options: T,
    isOpen: $,
    setIsOpen: L,
    comboboxNav: q,
    selectOption: U,
    listboxId: A
   } = td({
    results: l,
    excludedItemIds: u,
    setText: O,
    pinnedItem: F ? M : null,
    onSelectItem: e => {
     h(e), requestAnimationFrame(() => {
      N.current?.blur()
     })
    }
   });

  function R() {
   let e = N.current;
   e && (e.focus(), e.setSelectionRange(0, 0))
  }

  function K() {
   requestAnimationFrame(() => {
    requestAnimationFrame(() => {
     let e = N.current;
     if (!e) return;
     let t = e.value.length;
     e.setSelectionRange(t, t)
    })
   })
  }

  function H() {
   k.current = !1, z(!0), L(!0), requestAnimationFrame(R)
  }
  let G = q.highlightedId ?? (F && M ? ti(M) : null),
   W = t ? n(t) : "",
   B = D || F ? W : S;
  return (0, _.useLayoutEffect)(() => {
   if (!F || !k.current) return;
   let e = N.current;
   if (!e) return;
   let t = e.value.length;
   e.setSelectionRange(t, t)
  }, [F, B]), (0, s.jsxs)("div", {
   className: "flex flex-col gap-1.5",
   children: [(0, s.jsx)(e7.f, {
    htmlFor: w,
    className: "whitespace-nowrap",
    children: e
   }), (0, s.jsxs)(te.F, {
    open: $,
    onOpenChange: L,
    children: [(0, s.jsx)(te.g, {
     asChild: !0,
     children: (0, s.jsxs)(e6.o, {
      id: w,
      disabled: b,
      "data-testid": y,
      onKeyDownCapture: q.handleKeyDownCapture,
      onClick: () => {
       D ? H() : (P ? R() : N.current?.focus(), L(!0))
      },
      children: [(0, s.jsx)(e6.p, {
       ref: N,
       readOnly: D,
       className: (0, C.P)(F && "text-muted"),
       value: B,
       placeholder: D || F ? void 0 : g,
       autoComplete: "off",
       "data-testid": y ? `${y}-input` : "search-single-select-input",
       ...q.comboboxInputProps,
       "aria-activedescendant": G ?? void 0,
       onChange: e => {
        let a = e.target.value;
        if (F && t) {
         let e = n(t);
         if (a === e) return;
         a = a.replace(e, "") || a
        }
        O(a), L(!0), F && K()
       },
       onFocus: () => {
        t && !I ? H() : (z(!0), L(!0), P && requestAnimationFrame(R))
       },
       onBlur: function() {
        requestAnimationFrame(() => {
         document.activeElement !== N.current && (k.current = !1, z(!1), O(""), L(!1))
        })
       },
       onMouseDown: e => {
        P && (e.preventDefault(), R())
       },
       onSelect: () => {
        P && requestAnimationFrame(R)
       },
       onKeyDown: function(e) {
        if ((0, tt.G)(e), F && t) {
         if (1 === e.key.length && !e.ctrlKey && !e.metaKey && !e.altKey) {
          O(e.key), L(!0), e.preventDefault(), K();
          return
         }("Backspace" === e.key || "Delete" === e.key || "ArrowRight" === e.key || "End" === e.key || "ArrowLeft" === e.key || "Home" === e.key) && (e.preventDefault(), P && requestAnimationFrame(R))
        }
       }
      }), m && t && !b && (0, s.jsx)(e6.U, {
       end: "end",
       children: (0, s.jsx)(o.f, {
        type: "button",
        size: "sm",
        variant: "ghost",
        className: "h-5 w-5",
        "aria-label": f,
        "data-testid": y ? `${y}-clear` : "search-single-select-clear",
        onMouseDown: e => e.preventDefault(),
        onClick: e => {
         e.stopPropagation(), a(null), k.current = !1, z(!1), O(""), L(!1), requestAnimationFrame(() => {
          N.current?.blur()
         })
        },
        children: (0, s.jsx)(eH.f, {
         size: 16
        })
       })
      })]
     })
    }), (0, s.jsx)(tl, {
     options: T,
     listboxId: A,
     highlightedId: G,
     onHighlight: q.setHighlightedId,
     onSelectOption: U,
     minSearchLength: p,
     statusLabels: d,
     getOptionTestId: v,
     "data-testid": j,
     ...c
    })]
   })]
  })
 }

 function tm(e) {
  let t = [e.email, e.company, e.job_title].filter(Boolean).join(" · ");
  return {
   id: e.object_id,
   primaryText: e.object_name,
   secondaryText: t || void 0
  }
 }

 function tf(e, ...t) {
  for (let a of t)
   if (a) {
    if (Array.isArray(a)) {
     let t = a.find(t => t.object_id === e);
     if (t) return t
    } else if (a.object_id === e) return a
   }
 }

 function th(e) {
  return `crm-object-option-${e.item.id}`
 }

 function tx() {
  let e = (0, x.r)("crm-export");
  return (0, _.useMemo)(() => ({
   minLengthHint: t => e("search.min_length_hint", {
    minLength: t
   }),
   searching: e("search.searching"),
   error: e("search.error"),
   noResults: e("search.no_results")
  }), [e])
 }
 var t_ = e.i(390598),
  tg = e.i(965296);
 let tb = tg.d;

 function tv({
  service: e,
  objectTypes: t,
  excludedObjectIds: a,
  searchText: s
 }) {
  let i = (0, _.useContext)(eZ),
   n = (0, _.useRef)(i);
  n.current = i;
  let [r, o] = (0, _.useState)(""), l = (0, t_.t)(o, tb);
  (0, _.useEffect)(() => (l(s), () => l.cancel()), [s, l]);
  let c = r.trim(),
   d = c.length >= 3,
   p = e5({
    service: e,
    name: c,
    objectType: 1 === t.length ? t[0] : void 0
   }),
   {
    data: u,
    isFetching: f,
    isError: h
   } = (0, m.f)({
    ...p,
    queryFn: async () => {
     let e = await p.queryFn(),
      t = n.current;
     return t && eX({
      action: "searchSuccess",
      service: t.service,
      speechOtid: t.speechOtid,
      count: e.length
     }), e
    },
    enabled: d
   }),
   x = t.join(","),
   g = a.join(","),
   b = (0, _.useMemo)(() => {
    let e = new Set(x ? x.split(",") : []),
     t = new Set(g ? g.split(",") : []);
    return (u ?? []).filter(a => e.has(a.object_type) && !t.has(a.object_id))
   }, [u, x, g]),
   v = s.trim(),
   j = v.length >= 3,
   y = v !== c;
  return {
   results: b,
   status: {
    isSearching: j && (y || f),
    isError: h,
    isEmpty: d && !f && !h && 0 === b.length,
    isBelowMinLength: v.length < 3
   }
  }
 }

 function tj({
  label: e,
  service: t,
  objectTypes: a,
  value: i,
  onChange: n,
  disabled: r = !1,
  "data-testid": o
 }) {
  let l = (0, x.r)("crm-export"),
   c = tx(),
   [d, p] = (0, _.useState)(""),
   {
    results: u,
    status: m
   } = tv({
    service: t,
    objectTypes: a,
    excludedObjectIds: i.map(e => e.object_id),
    searchText: d
   }),
   f = (0, _.useMemo)(() => u.map(tm), [u]);
  return (0, s.jsx)(tp, {
   label: e,
   value: i,
   onChange: n,
   getItemKey: e => e.object_id,
   getItemLabel: e => e.object_name,
   searchResults: f,
   searchStatus: m,
   statusLabels: c,
   minSearchLength: 3,
   excludedItemIds: i.map(e => e.object_id),
   onSearchTextChange: p,
   onSelectItem: e => {
    let t = tf(e.id, u);
    t && n([...i, t])
   },
   placeholder: l("search.placeholder", {
    field: e.toLowerCase()
   }),
   disabled: r,
   getChipTestId: e => `crm-object-chip-${e.object_id}`,
   getOptionTestId: th,
   resultsTestId: "crm-object-results",
   "data-testid": o
  })
 }
 var ty = e.i(129131);
 let tw = ["contact"],
  tN = ["deal"],
  tk = ["contact", "lead"],
  tC = ["opportunity"],
  tS = {
   contact: null,
   associated: null
  };

 function tE(e, t) {
  return e.object_type === t.object_type ? 0 : "contact" === e.object_type ? -1 : +("contact" === t.object_type)
 }
 async function tI(e, t, a) {
  return (await (0, b.bF)({
   path: {
    service: e
   },
   query: {
    name: t
   },
   throwOnError: !0,
   signal: a
  })).data.crm_objects
 }

 function tz(e, t) {
  return new Promise((a, s) => {
   if (t?.aborted) return void s(tO(t));
   let i = () => {
     clearTimeout(n), s(tO(t))
    },
    n = setTimeout(() => {
     t?.removeEventListener("abort", i), a()
    }, e);
   t?.addEventListener("abort", i, {
    once: !0
   })
  })
 }

 function tO(e) {
  return e?.reason instanceof Error ? e.reason : new DOMException("The operation was aborted.", "AbortError")
 }

 function tD(e) {
  if (e?.aborted) throw tO(e)
 }
 async function tF({
  service: e,
  emails: t,
  queryClient: a,
  signal: s,
  searchObjects: i = tI,
  wait: n = tz,
  waitMs: r = tg.d
 }) {
  let o = t.filter(e => e.trim().length >= 3),
   l = !1;
  for (let t of o) {
   tD(s), l && (await n(r, s), tD(s)), l = !0;
   let o = [];
   try {
    o = await i(e, t, s)
   } catch (e) {
    if (tD(s), e instanceof Error && "AbortError" === e.name) throw e;
    o = []
   }
   tD(s), a.setQueryData(e5({
    service: e,
    name: t
   }).queryKey, o);
   let c = function(e, t, a) {
    let s = "hubspot" === e ? tw : tk,
     i = "hubspot" === e ? tN : tC,
     n = t.filter(e => s.includes(e.object_type)),
     r = t.filter(e => i.includes(e.object_type)),
     o = a.toLowerCase(),
     l = n.filter(e => e.email?.toLowerCase() === o);
    return {
     contact: (l.length > 0 ? l : n).slice().sort(tE)[0] ?? null,
     associated: r[0] ?? null
    }
   }(e, o, t);
   if (null != c.contact || null != c.associated) return c
  }
  return tS
 }

 function tP({
  crmObject: e,
  onClick: t,
  "data-testid": a
 }) {
  let i = (0, x.r)("crm-export");
  return (0, s.jsxs)("div", {
   className: "flex items-center gap-1 max-w-full",
   children: [(0, s.jsx)(l.f, {
    caption: i("suggestion.tooltip"),
    delayDuration: 0,
    children: (0, s.jsx)("span", {
     className: "flex w-5 shrink-0 justify-center",
     children: (0, s.jsx)(ty.f, {
      size: 16,
      "aria-hidden": !0
     })
    })
   }), (0, s.jsx)("span", {
    className: "truncate",
    children: (0, s.jsx)(W.f, {
     variant: "softNeutral",
     size: "sm",
     shape: "pill",
     onClick: t,
     "aria-label": i("suggestion.accept", {
      name: e.object_name
     }),
     "data-testid": a,
     children: (0, s.jsx)("span", {
      className: "truncate",
      children: e.object_name
     })
    })
   })]
  })
 }

 function tM({
  suggestion: e,
  selected: t,
  onAccept: a,
  suggestionTestId: i,
  children: n
 }) {
  let r = !e || t.some(t => t.object_id === e.object_id) ? null : e;
  return (0, s.jsxs)("div", {
   className: "flex flex-col gap-2",
   children: [n, r ? (0, s.jsx)(tP, {
    crmObject: r,
    onClick: () => a(r),
    "data-testid": i
   }) : null]
  })
 }
 let tT = ["contact"],
  t$ = ["deal"];

 function tL({
  selection: e,
  onChange: t,
  suggestions: a,
  disabled: i
 }) {
  let n = (0, x.r)("crm-export"),
   r = e2(e, tT),
   o = e2(e, t$);
  return (0, s.jsxs)(s.Fragment, {
   children: [(0, s.jsx)(tM, {
    suggestion: a?.contact ?? null,
    selected: r,
    suggestionTestId: "crm-export-suggestion-contact",
    onAccept: a => t(e4(e, tT, [...r, a])),
    children: (0, s.jsx)(tj, {
     label: n("field.contact"),
     service: "hubspot",
     objectTypes: tT,
     value: r,
     onChange: a => t(e4(e, tT, a)),
     disabled: i,
     "data-testid": "crm-export-hubspot-contact"
    })
   }), (0, s.jsx)(tM, {
    suggestion: a?.associated ?? null,
    selected: o,
    suggestionTestId: "crm-export-suggestion-deal",
    onAccept: a => t(e4(e, t$, [...o, a])),
    children: (0, s.jsx)(tj, {
     label: n("field.deal"),
     service: "hubspot",
     objectTypes: t$,
     value: o,
     onChange: a => t(e4(e, t$, a)),
     disabled: i,
     "data-testid": "crm-export-hubspot-deal"
    })
   })]
  })
 }

 function tq({
  label: e,
  service: t,
  objectTypes: a,
  value: i,
  onChange: n,
  disabled: r = !1,
  "data-testid": o
 }) {
  let l = (0, x.r)("crm-export"),
   c = tx(),
   [d, p] = (0, _.useState)(""),
   {
    results: u,
    status: m
   } = tv({
    service: t,
    objectTypes: a,
    excludedObjectIds: i ? [i.object_id] : [],
    searchText: d
   }),
   f = (0, _.useMemo)(() => u.map(tm), [u]);
  return (0, s.jsx)(tu, {
   label: e,
   value: i,
   onChange: n,
   getItemKey: e => e.object_id,
   getItemLabel: e => e.object_name,
   getSearchSelectItem: tm,
   searchResults: f,
   searchStatus: m,
   statusLabels: c,
   minSearchLength: 3,
   excludedItemIds: i ? [i.object_id] : [],
   clearable: !0,
   clearLabel: l("search.clear", {
    field: e
   }),
   onSearchTextChange: p,
   onSelectItem: e => {
    let t = tf(e.id, u, i);
    t && n(t)
   },
   placeholder: l("search.placeholder", {
    field: e.toLowerCase()
   }),
   disabled: r,
   getOptionTestId: th,
   resultsTestId: "crm-object-results",
   "data-testid": o
  })
 }
 let tU = ["contact", "lead"],
  tA = ["opportunity"];

 function tR({
  selection: e,
  onChange: t,
  suggestions: a,
  disabled: i
 }) {
  let n = (0, x.r)("crm-export"),
   r = e2(e, tU),
   o = e2(e, tA);

  function l(a, s) {
   t(e4(e, a, s ? [s] : []))
  }
  return (0, s.jsxs)(s.Fragment, {
   children: [(0, s.jsx)(tM, {
    suggestion: a?.contact ?? null,
    selected: r,
    suggestionTestId: "crm-export-suggestion-contact",
    onAccept: e => l(tU, e),
    children: (0, s.jsx)(tq, {
     label: n("field.contact_or_lead"),
     service: "salesforce",
     objectTypes: tU,
     value: r[0] ?? null,
     onChange: e => l(tU, e),
     disabled: i,
     "data-testid": "crm-export-salesforce-contact-or-lead"
    })
   }), (0, s.jsx)(tM, {
    suggestion: a?.associated ?? null,
    selected: o,
    suggestionTestId: "crm-export-suggestion-opportunity",
    onAccept: e => l(tA, e),
    children: (0, s.jsx)(tq, {
     label: n("field.opportunity"),
     service: "salesforce",
     objectTypes: tA,
     value: o[0] ?? null,
     onChange: e => l(tA, e),
     disabled: i,
     "data-testid": "crm-export-salesforce-opportunity"
    })
   })]
  })
 }

 function tK() {
  let {
   isActive: e,
   modalData: t,
   hideModal: a
  } = (0, q.i)(e1), i = (0, x.r)("crm-export"), {
   service: n,
   displayName: l,
   speechId: c,
   otid: d,
   mode: p
  } = t ?? {}, h = e && !!(n && c), {
   data: g,
   isLoading: v
  } = (0, m.f)({
   ...eW({
    service: n ?? "hubspot",
    speechId: c ?? ""
   }),
   enabled: h
  }), j = h && !!d, {
   data: y
  } = (0, ee.t)(d ?? "", ["calendar_guests"], {
   enabled: j
  }), {
   workspace: w
  } = (0, ea.f)(), {
   suggestions: N
  } = function({
   service: e,
   emails: t,
   enabled: a
  }) {
   let s = (0, f.d)(),
    i = (0, m.f)({
     queryKey: ["crm_export_suggestions", e, t],
     queryFn: ({
      signal: a
     }) => tF({
      service: e,
      emails: t,
      queryClient: s,
      signal: a
     }),
     enabled: a && t.length > 0,
     staleTime: 5 * tg.I,
     retry: !1
    });
   return {
    suggestions: i.data ?? tS,
    isLoading: i.isFetching
   }
  }({
   service: n ?? "hubspot",
   emails: (0, _.useMemo)(() => (function(e, t) {
    if (!e?.length) return [];
    let a = new Set,
     s = [];
    for (let i of e) {
     let e = i.email.trim().toLowerCase();
     !(!e || a.has(e)) && (0, e3.j)(e, t) && (a.add(e), s.push(e))
    }
    return s
   })(y?.calendar_guests, w?.domains?.map(e => e.domain)), [y?.calendar_guests, w?.domains]),
   enabled: j
  }), [k, C] = (0, _.useState)(null), [S, E] = (0, _.useState)(!1);
  (0, _.useEffect)(() => {
   h && (C(null), E(!1))
  }, [h, n, c]);
  let I = g?.crm_objects ?? [],
   z = k ?? I,
   O = function({
    onSuccess: e,
    onError: t
   } = {}) {
    let a = (0, f.d)();
    return (0, u.f)({
     mutationFn: async ({
      service: e,
      speechId: t,
      crmObjects: a
     }) => {
      let s = await (0, b.aH)({
       path: {
        service: e,
        speech_id: t
       },
       body: {
        crm_objects: a
       }
      });
      if (s.error) throw Error(s.error.message);
      return s.data
     },
     onSuccess: (t, s) => {
      a.invalidateQueries({
       queryKey: eG(s.service, s.speechId)
      }), e?.(t)
     },
     onError: t
    })
   }();
  if (!h || !n || !c || !l) return null;
  let D = "update" === p && 0 === z.length,
   F = "update" === p ? !v : z.length > 0;

  function P() {
   eX({
    action: "close",
    service: n,
    speechOtid: d ?? "",
    mode: p
   }), a()
  }
  return (0, s.jsxs)(eJ, {
   service: n,
   speechOtid: d ?? "",
   children: [(0, s.jsx)(eK.f, {
    "data-testid": "crm-export-modal",
    isOpen: !S,
    onOpenChange: e => {
     e || P()
    },
    action: (0, s.jsx)(o.f, {
     "data-testid": "crm-export-modal-close",
     "aria-label": i("action.close"),
     variant: "ghost",
     onClick: P,
     children: (0, s.jsx)(eH.f, {})
    }),
    title: i("title", {
     crmName: l
    }),
    description: i("description"),
    size: "sm",
    Footer: (0, s.jsx)(W.f, {
     "data-testid": "crm-export-submit",
     variant: "primary",
     onClick: function() {
      if (D) {
       eX({
        action: "deleteDialogOpen",
        service: n,
        speechOtid: d ?? ""
       }), E(!0);
       return
      }
      let e = "update" === p,
       t = {
        service: n,
        speechId: c,
        crmObjects: z.map(({
         object_type: e,
         object_id: t
        }) => ({
         object_type: e,
         object_id: t
        }))
       };
      a();
      let o = eB(i(e ? "toast.update_in_progress" : "toast.export_in_progress", {
       crmName: l
      }));
      O.mutateAsync(t).then(() => {
       eX({
        action: "exportSuccess",
        service: n,
        speechOtid: d ?? "",
        mode: p,
        count: t.crmObjects.length
       }), eV(o, (0, s.jsx)(r.e, {
        description: i(e ? "toast.update_success" : "toast.export_success", {
         crmName: l
        }),
        showCloseIcon: !0
       }))
      }).catch(t => {
       eV(o, (0, s.jsx)(r.F, {
        description: t.message || i(e ? "toast.update_error" : "toast.export_error", {
         crmName: l
        }),
        showCloseIcon: !0
       }))
      })
     },
     disabled: !F,
     children: "update" === p ? i("action.update") : i("action.export")
    }),
    children: (0, s.jsx)(eR.d, {
     className: "flex flex-col gap-4",
     children: v ? (0, s.jsx)("div", {
      className: "flex justify-center py-6",
      children: (0, s.jsx)(eA.f, {
       "data-testid": "crm-export-loading"
      })
     }) : "hubspot" === n ? (0, s.jsx)(tL, {
      selection: z,
      onChange: C,
      suggestions: N
     }) : (0, s.jsx)(tR, {
      selection: z,
      onChange: C,
      suggestions: N
     })
    })
   }), (0, s.jsx)(e0, {
    isOpen: S,
    service: n,
    displayName: l,
    speechId: c,
    speechOtid: d ?? "",
    onBack: () => E(!1),
    onDone: a
   })]
  })
 }
 var tH = e.i(714758),
  tG = e.i(648175),
  tW = e.i(441597),
  tB = e.i(144499),
  tV = e.i(76988);

 function tQ({
  value: e,
  placeholder: t,
  className: a
 }) {
  return (0, s.jsx)("div", {
   className: (0, C.P)("relative flex items-center justify-center overflow-hidden", a),
   children: (0, s.jsx)(tW.f, {
    initial: !1,
    mode: "wait",
    children: (0, s.jsx)(tB.f.span, {
     initial: {
      opacity: .25,
      y: 15
     },
     animate: {
      opacity: 1,
      y: 0
     },
     exit: {
      opacity: 0,
      y: 0
     },
     transition: {
      duration: .08,
      ease: "easeInOut"
     },
     className: (0, C.P)("absolute", null === e ? "text-state-disabled" : ""),
     children: e ?? t
    }, e)
   })
  })
 }

 function tY({
  delay: e,
  char: t,
  isActive: a,
  isShaking: i,
  isLoading: n,
  slotIndex: r,
  layoutId: o,
  testIdPrefix: l,
  slotClassName: c,
  numberClassName: d,
  placeholder: p = "0"
 }) {
  return (0, s.jsxs)(tB.f.div, {
   layout: !0,
   className: (0, C.P)("relative flex items-center justify-center rounded-[10px] bg-palette-gray-100 font-semibold text-palette-gray-950", n && "animate-hide duration-100 opacity-60", c),
   style: {
    animationDelay: `${e}ms`
   },
   "data-testid": `${l}-slot-${r}`,
   children: [(0, s.jsx)(tQ, {
    value: t,
    placeholder: p,
    className: d
   }), a && (0, s.jsx)(tB.f.div, {
    layoutId: o,
    className: (0, C.P)("absolute inset-0 z-10 rounded-[10px] border-2", i ? "border-negative" : "border-primary", n && "border-none"),
    transition: {
     duration: .12,
     ease: "easeInOut"
    }
   })]
  })
 }
 let tZ = "change-start-time-modal";

 function tJ() {
  return (0, s.jsx)("span", {
   className: "text-2xl font-semibold text-palette-gray-500 mx-1",
   children: ":"
  })
 }

 function tX({
  otid: e
 }) {
  let {
   isActive: t,
   toggle: a
  } = (0, q.i)(tZ), n = (0, x.r)("global-header.change_start_time_modal"), o = (0, x.r)("common"), [l, c] = (0, _.useState)(""), [d, p] = (0, _.useState)(!1), m = (0, _.useRef)(null), {
   setTimecodeOffset: f
  } = (0, tV.Q)(e), {
   mutate: h,
   isPending: g
  } = (({
   onSuccess: e,
   onError: t
  } = {}) => (0, u.f)({
   mutationFn: async ({
    otid: e,
    hours: t,
    minutes: a,
    seconds: s
   }) => (await b.JC({
    body: {
     otid: e,
     timecode_hh: t,
     timecode_mm: a,
     timecode_ss: s
    },
    throwOnError: !0
   })).data,
   onSuccess: e,
   onError: t
  }))({
   onSuccess: () => {
    f(l.slice(0, 2), l.slice(2, 4), l.slice(4, 6)), a(), (0, i.a)((0, s.jsx)(r.r, {
     description: n("success"),
     altText: n("success"),
     showCloseIcon: !0
    }))
   },
   onError: e => {
    p(!0), (0, i.a)((0, s.jsx)(r.F, {
     description: e.message || n("error"),
     showCloseIcon: !0
    }))
   }
  });
  (0, _.useEffect)(() => {
   t && (c(""), setTimeout(() => {
    m.current?.focus()
   }, 100))
  }, [t]);
  let v = () => {
   g || 6 !== l.length || h({
    otid: e,
    hours: l.slice(0, 2),
    minutes: l.slice(2, 4),
    seconds: l.slice(4, 6)
   })
  };
  return (0, s.jsx)(eK.f, {
   "data-testid": "change-start-time-modal",
   isOpen: t,
   onOpenChange: () => a(),
   title: n("title"),
   size: "sm",
   className: "w-[490px] h-[330px]",
   children: (0, s.jsxs)(eR.d, {
    className: "p-6 pt-4 flex flex-col items-center",
    children: [(0, s.jsx)(tB.f.div, {
     animate: d ? {
      x: [0, -5, 5, -2.5, 2.5, 0]
     } : {
      x: 0
     },
     transition: {
      duration: .3
     },
     onAnimationComplete: () => p(!1),
     children: (0, s.jsx)(tG.f, {
      ref: m,
      value: l,
      maxLength: 6,
      containerClassName: "flex items-center justify-center mb-6",
      onChange: e => {
       var t;
       /^\d*$/.test(e) && (0 === (t = e).length || !(t.length >= 1 && Number.parseInt(t[0], 10) > 2 || t.length >= 2 && Number.parseInt(t.slice(0, 2), 10) > 23 || t.length >= 3 && Number.parseInt(t[2], 10) > 5 || t.length >= 4 && Number.parseInt(t.slice(2, 4), 10) > 59 || t.length >= 5 && Number.parseInt(t[4], 10) > 5 || t.length >= 6 && Number.parseInt(t.slice(4, 6), 10) > 59) && 1) ? c(e) : p(!0)
      },
      "data-testid": "time-input",
      onKeyDown: e => {
       e.stopPropagation(), "Enter" === e.key && (e.preventDefault(), v())
      },
      render: ({
       slots: e
      }) => (0, s.jsxs)(s.Fragment, {
       children: [(0, s.jsx)("div", {
        className: "flex gap-1",
        "data-testid": "time-input-hours",
        children: e.slice(0, 2).map((e, t) => (0, s.jsx)(tY, {
         ...e,
         isShaking: d,
         isLoading: g,
         delay: 50 * t,
         slotIndex: t,
         layoutId: "time-indicator",
         testIdPrefix: "time-input",
         slotClassName: "h-[48px] w-[40px]",
         numberClassName: "h-[48px] w-[40px] text-xl"
        }, t.toString()))
       }), (0, s.jsx)(tJ, {}), (0, s.jsx)("div", {
        className: "flex gap-1",
        "data-testid": "time-input-minutes",
        children: e.slice(2, 4).map((e, t) => (0, s.jsx)(tY, {
         ...e,
         isShaking: d,
         isLoading: g,
         delay: (t + 2) * 50,
         slotIndex: t + 2,
         layoutId: "time-indicator",
         testIdPrefix: "time-input",
         slotClassName: "h-[48px] w-[40px]",
         numberClassName: "h-[48px] w-[40px] text-xl"
        }, t.toString()))
       }), (0, s.jsx)(tJ, {}), (0, s.jsx)("div", {
        className: "flex gap-1",
        "data-testid": "time-input-seconds",
        children: e.slice(4, 6).map((e, t) => (0, s.jsx)(tY, {
         ...e,
         isShaking: d,
         isLoading: g,
         delay: (t + 4) * 50,
         slotIndex: t + 4,
         layoutId: "time-indicator",
         testIdPrefix: "time-input",
         slotClassName: "h-[48px] w-[40px]",
         numberClassName: "h-[48px] w-[40px] text-xl"
        }, t.toString()))
       })]
      })
     })
    }), (0, s.jsx)("p", {
     className: "text-sm text-subtle mb-6 text-center w-[330px]",
     children: n("description")
    }), (0, s.jsx)(W.f, {
     disabled: g || 6 !== l.length,
     onClick: v,
     className: (0, C.P)("w-[200px] h-[44px] disabled:cursor-not-allowed", "transform transition-transform duration-200 ease-out hover:scale-[0.98] active:scale-[0.98] disabled:scale-100", g ? "text-muted disabled:bg-white" : "bg-primary disabled:bg-primary/50"),
     "data-testid": "change-start-time-submit",
     children: (0, s.jsx)(tW.f, {
      initial: !1,
      mode: "wait",
      children: g ? (0, s.jsxs)(tB.f.div, {
       className: "flex items-center gap-2",
       initial: {
        opacity: 0,
        y: -20
       },
       animate: {
        opacity: 1,
        y: 0
       },
       exit: {
        opacity: 0,
        y: -20
       },
       children: [(0, s.jsx)(eA.f, {
        size: "xsm",
        "data-testid": "change-start-time-loading"
       }), n("applying")]
      }, "updating") : (0, s.jsx)(tB.f.span, {
       initial: {
        opacity: 0,
        y: 20
       },
       animate: {
        opacity: 1,
        y: 0
       },
       exit: {
        opacity: 0,
        y: 20
       },
       children: o("button.apply")
      }, "apply")
     })
    })]
   })
  })
 }
 var t0 = e.i(181564),
  t1 = e.i(834315),
  t2 = e.i(485888),
  t4 = e.i(841510),
  t3 = e.i(162736),
  t5 = e.i(125432),
  t6 = e.i(72090),
  t7 = e.i(908648),
  t9 = e.i(954720),
  t8 = e.i(69248),
  ae = e.i(114072);

 function at() {
  let e = (0, x.r)("global-header"),
   {
    otid: t
   } = (0, h.useParams)(),
   {
    isActive: a,
    hideModal: i,
    modalData: n
   } = (0, q.i)(ae.D),
   {
    mutate: r
   } = (0, t8.f)(),
   {
    enabled: o
   } = (0, t5.f)(),
   [l, c] = (0, _.useState)(null),
   [d, p] = (0, _.useState)(null),
   [u, f] = (0, _.useState)([]),
   [g, b] = (0, _.useState)(""),
   [v, j] = (0, _.useState)(!0),
   {
    data: y
   } = (0, ee.t)(t, ["otid", "feedback_permission_checkbox_value", "feedback_permission_show_checkbox", "feedback_permission_type"]),
   {
    data: w
   } = (0, m.f)((0, t9.f)({
    speechOtid: t,
    enabled: !!t
   })),
   N = y ? {
    checkboxValue: y.feedback_permission_checkbox_value,
    showCheckbox: y.feedback_permission_show_checkbox,
    type: y.feedback_permission_type
   } : null,
   k = d ?? n?.category ?? null,
   C = l ?? n?.feedbackValue ?? null,
   S = n?.noteType,
   E = ae.I.filter(e => "notes" !== e || o || n?.category === "notes"),
   I = k ? ae.m[k] : [];

  function z() {
   c(null), p(null), f([]), b(""), j(!0), i()
  }

  function O(e) {
   f(t => t.includes(e) ? t.filter(t => t !== e) : [...t, e])
  }

  function P(e) {
   c(e), "helpful" === e && f([])
  }
  let M = null !== C && null !== k && ("other" !== k || g.trim().length > 0);
  return a ? (0, s.jsxs)(eK.f, {
   isOpen: a,
   onOpenChange: e => {
    e || z()
   },
   title: e("give_feedback.title"),
   "data-testid": "general-feedback-dialog",
   className: "max-w-[530px]",
   children: [(0, s.jsxs)(eR.d, {
    className: "flex flex-col gap-6",
    children: [(0, s.jsxs)("div", {
     className: "flex flex-col gap-2",
     children: [(0, s.jsx)("p", {
      className: "text-sm font-medium text-default",
      children: e("give_feedback.experience_label")
     }), (0, s.jsxs)("div", {
      className: "flex gap-3",
      children: [(0, s.jsxs)("button", {
       type: "button",
       className: `flex items-center gap-2 rounded-lg border px-4 py-2 transition-all ${"helpful"===C?"border-primary text-primary":"border-palette-gray-300 text-default hover:border-palette-gray-400"}`,
       onClick: () => P("helpful"),
       "data-testid": "feedback-helpful-btn",
       children: [(0, s.jsx)(t4.f, {
        className: "h-4 w-4"
       }), (0, s.jsx)("span", {
        className: "text-sm font-medium",
        children: e("give_feedback.helpful")
       })]
      }), (0, s.jsxs)("button", {
       type: "button",
       className: `flex items-center gap-2 rounded-lg border px-4 py-2 transition-all ${"not_helpful"===C?"border-primary text-primary":"border-palette-gray-300 text-default hover:border-palette-gray-400"}`,
       onClick: () => P("not_helpful"),
       "data-testid": "feedback-not-helpful-btn",
       children: [(0, s.jsx)(t2.f, {
        className: "h-4 w-4"
       }), (0, s.jsx)("span", {
        className: "text-sm font-medium",
        children: e("give_feedback.not_helpful")
       })]
      })]
     })]
    }), (0, s.jsxs)("div", {
     className: "flex flex-col gap-2",
     children: [(0, s.jsx)("p", {
      className: "text-sm font-medium text-default",
      children: e("give_feedback.category_label")
     }), (0, s.jsx)(t1.f, {
      variant: "outlineNeutral",
      version: "legacy",
      placeholder: e("give_feedback.category_placeholder"),
      options: E.map(t => ({
       value: t,
       label: e(`give_feedback.category_options.${t}`)
      })),
      value: k ?? void 0,
      onChange: function(e) {
       p(e), f([])
      },
      className: "w-full justify-between",
      "data-testid": "feedback-category-select"
     })]
    }), "not_helpful" === C && k && I.length > 0 && (0, s.jsxs)("div", {
     className: "flex flex-col gap-2",
     children: [(0, s.jsx)("p", {
      className: "text-sm font-medium text-default",
      children: e("give_feedback.reasons_label")
     }), (0, s.jsx)("div", {
      className: "flex flex-col gap-2",
      children: I.map(t => (0, s.jsxs)("div", {
       className: "flex w-full items-center justify-start gap-3",
       children: [(0, s.jsx)(t0.r, {
        "data-testid": `reason-${t}`,
        checked: u.includes(t),
        onCheckedChange: () => O(t)
       }), (0, s.jsx)("p", {
        className: "cursor-pointer text-sm text-default",
        "data-testid": `reason-label-${t}`,
        onClick: () => O(t),
        children: e(`give_feedback.reason_options.${t}`)
       })]
      }, t))
     })]
    }), (0, s.jsxs)("div", {
     className: "flex flex-col gap-2",
     children: [(0, s.jsx)("p", {
      className: "text-sm font-medium text-default",
      children: "other" === k ? e("give_feedback.feedback_label_other") : e("give_feedback.feedback_label")
     }), (0, s.jsx)(t3.f, {
      className: "resize-none rounded-lg border border-default bg-default p-3 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-focus",
      placeholder: "other" === k ? e("give_feedback.feedback_placeholder_other") : e("give_feedback.feedback_placeholder"),
      minRows: 3,
      maxRows: 6,
      value: g,
      onChange: e => b(e.target.value),
      "data-testid": "feedback-text-area"
     })]
    }), N && (0, s.jsx)(t7.f, {
     permissionConfig: N,
     permissionCheckboxChecked: v,
     setPermissionCheckboxCheckedAction: j,
     resetTrigger: a
    })]
   }), (0, s.jsxs)(eR.c, {
    children: [(0, s.jsx)(W.f, {
     variant: "outlineNeutral",
     onClick: z,
     children: e("give_feedback.cancel")
    }), (0, s.jsx)(W.f, {
     onClick: function() {
      if (!C || !k || !y?.otid || "other" === k && !g.trim()) return;
      let t = function(e) {
       let t = ae.q[e];
       if (!t || "title" === t) return y?.otid ?? null;
       let a = w?.data?.applied_speech_template?.block_statuses.find(e => e.template_block.block_type === t)?.template_block.id;
       return a ? String(a) : null
      }(k);
      if (!t) return void(0, t6.J)(void 0, e("give_feedback.error"));
      let a = +("helpful" === C),
       s = ae.U[k];
      z(), r({
       display_type: s,
       display_id: t,
       feedback_value: a,
       feedback_type: "binary",
       feedback_text: JSON.stringify({
        source: S ? "notes_toolbar" : "general_feedback_modal",
        category: k,
        reasons: 0 === a ? u : [],
        feedback_text: g,
        ...S ? {
         note_type: S
        } : {}
       }),
       speech_otid: y.otid,
       ...y.feedback_permission_type ? {
        feedback_permission_type: y.feedback_permission_type
       } : {},
       ...y.feedback_permission_show_checkbox ? {
        contribute: v
       } : {}
      }, {
       onSuccess: () => (0, t6.b)(e("give_feedback.success"))
      }), (0, F.z)((0, D.VY)({
       Screen: "conversationPage",
       UIElementID: "feedbackHelpful",
       DisplayID: t,
       DisplayType: s,
       ShareSpeechesCheckbox: v,
       FromFeedbackModal: !0,
       ...S ? {
        SourceType: S
       } : {}
      }))
     },
     disabled: !M,
     "data-testid": "submit-general-feedback",
     children: e("give_feedback.submit")
    })]
   })]
  }) : null
 }
 var aa = e.i(327617),
  as = e.i(668610),
  ai = e.i(399138);
 let an = "move-to-folder-modal";

 function ar() {
  let {
   isActive: e,
   toggle: t
  } = (0, q.i)(an), {
   otid: a
  } = (0, h.useParams)(), n = (0, x.r)("global-header"), {
   data: o
  } = (0, ee.t)(a, ["folder"]), {
   setFolder: l
  } = (0, tV.G)(a), {
   data: {
    folders: c = []
   } = {}
  } = (0, m.f)({
   ...(0, g.f)(),
   enabled: e
  }), {
   mutate: d,
   isPending: p
  } = (0, ai.l)({
   onSuccess: e => {
    l(e), t(), (0, i.a)((0, s.jsx)(r.r, {
     description: n("move_modal.success", {
      folder_name: e.folder_name
     }),
     altText: n("move_modal.success", {
      folder_name: e.folder_name
     }),
     showCloseIcon: !0
    }))
   },
   onError: () => {
    (0, i.a)((0, s.jsx)(r.F, {
     description: n("move_modal.error"),
     showCloseIcon: !0
    }))
   }
  }), {
   mutate: u,
   isPending: f
  } = (0, ai.M)({
   onSuccess: () => {
    l(null), t(), (0, i.a)((0, s.jsx)(r.r, {
     description: n("move_modal.move_to_my_conversations_success"),
     altText: n("move_modal.move_to_my_conversations_success"),
     showCloseIcon: !0
    }))
   },
   onError: () => {
    (0, i.a)((0, s.jsx)(r.F, {
     description: n("move_modal.error"),
     showCloseIcon: !0
    }))
   }
  });
  if (!o) return null;
  let _ = null !== o.folder,
   b = o.folder?.id,
   v = p || f;
  return (0, s.jsxs)(eK.f, {
   "data-testid": "move-to-folder-modal",
   isOpen: e,
   onOpenChange: () => t(),
   title: n("move_modal.title"),
   size: "sm",
   className: (0, C.P)("w-[360px]"),
   children: [(0, s.jsx)("div", {
    className: "border-t border-subtle my-2"
   }), (0, s.jsx)(eR.d, {
    className: "flex flex-col p-4 pt-1 max-h-[60vh]",
    children: (0, s.jsxs)("div", {
     className: "flex-1 flex flex-col ",
     children: [_ && (0, s.jsxs)(s.Fragment, {
      children: [(0, s.jsx)(W.f, {
       variant: "ghost",
       className: "justify-start h-10 w-full px-3 [&>span]:!m-0",
       onClick: () => {
        !v && b && u({
         otid: a,
         currentFolderId: b
        })
       },
       disabled: v,
       "data-testid": "move-to-my-conversations",
       children: (0, s.jsxs)("div", {
        className: "flex items-center gap-3",
        children: [(0, s.jsx)(as.f, {
         size: 20
        }), (0, s.jsx)("span", {
         className: "text-sm font-medium",
         children: n("move_modal.my_conversations")
        })]
       })
      }), (0, s.jsx)("div", {
       className: "border-t border-subtle my-2"
      })]
     }), (0, s.jsx)("div", {
      className: "flex flex-col gap-1 h-[300px] overflow-y-auto otter-scrollbar",
      children: c.map(e => {
       let t = e.id === b;
       return (0, s.jsx)(W.f, {
        variant: "ghost",
        className: (0, C.P)("justify-start h-10 w-full px-3 [&>span]:!m-0", t && "opacity-40 cursor-not-allowed"),
        onClick: () => {
         !v && e.id !== b && d({
          otid: a,
          targetFolder: e
         })
        },
        disabled: v || t,
        "data-testid": `move-to-folder-${e.id}`,
        children: (0, s.jsxs)("div", {
         className: "flex items-center gap-3",
         children: [(0, s.jsx)(aa.f, {
          size: 24
         }), (0, s.jsx)("span", {
          className: "text-sm truncate",
          children: e.folder_name
         })]
        })
       }, e.id)
      })
     }), 0 === c.length && !_ && (0, s.jsx)("div", {
      className: "py-4 text-center text-sm text-subtle",
      children: n("move_modal.no_folders_available")
     })]
    })
   })]
  })
 }
 var ao = e.i(834927),
  al = e.i(645646),
  ac = e.i(469171),
  ad = e.i(450704),
  ap = e.i(520780),
  au = e.i(162396);

 function am({
  otid: e
 }) {
  let t = (0, x.r)("global-header"),
   a = (0, ac.f)("speech_language_setting"),
   {
    speech: i,
    speechId: r,
    isReprocessingExperimentEnabled: o,
    isOwner: c,
    isLive: d,
    liveStatus: p,
    isProcessFinished: u,
    isArchived: m,
    canEdit: f,
    audioRetentionBlocked: h
   } = (0, ad.f)(e),
   g = h || d || !c || !f || !u || m;
  return ((0, _.useEffect)(() => {
   o && (0, au.r)("conversation")
  }, [o]), o) ? (0, s.jsx)(l.f, {
   caption: t(h ? "change_language.tooltip_audio_retention_blocked" : d ? "change_language.tooltip_live" : c ? u ? m ? "change_language.tooltip_archived" : f ? "change_language.menu_description" : "change_language.tooltip_no_edit_access" : "change_language.tooltip_processing" : "change_language.tooltip_not_owner"),
   side: "left",
   sideOffset: 16,
   delayDuration: 0,
   children: (0, s.jsx)(n.r, {
    className: "h-[44px] data-[disabled]:pointer-events-auto",
    onClick: g ? void 0 : () => {
     r && ((0, au.a)("conversation", p), (0, ap.f)({
      defaultLanguageCode: i?.language,
      speechId: String(r),
      isLive: !1
     }))
    },
    disabled: g,
    "data-testid": "more-options-change-language",
    children: (0, s.jsxs)("div", {
     className: "flex items-center gap-3",
     children: [a ? (0, s.jsx)(ao.f, {
      size: 24
     }) : (0, s.jsx)(al.f, {
      size: 24
     }), (0, s.jsx)("span", {
      className: "text-sm",
      children: t(a ? "transcript_more_options.change_language_v2" : "transcript_more_options.change_language")
     })]
    })
   })
  }) : null
 }
 var af = e.i(315634),
  ah = e.i(410086);

 function ax({
  otid: e
 }) {
  let t = (0, x.r)("global-header"),
   {
    toggle: a
   } = (0, q.i)(tZ),
   {
    data: i
   } = (0, ah.f)(),
   {
    data: r
   } = (0, ee.t)(e, ["access_status", "can_edit", "process_finished", "block_transcript_display", "block_transcript_display_data_retention"]),
   o = !!i?.allow_timecode,
   c = (0, U.l)(r),
   d = (0, U.Z)(r),
   p = r?.access_status === 0,
   u = !!r?.can_edit,
   m = !!r?.process_finished,
   f = !o || c || d || p || !u || !m;
  return (0, s.jsx)(l.f, {
   caption: t(o ? c ? "change_start_time.tooltip_data_retention_blocked" : d ? "change_start_time.tooltip_transcript_change_blocked" : p ? "change_start_time.tooltip_archived" : m ? u ? "change_start_time.menu_description" : "change_start_time.tooltip_no_edit_access" : "change_start_time.tooltip_processing" : "change_start_time.tooltip_no_timecode"),
   side: "left",
   sideOffset: 16,
   delayDuration: 0,
   children: (0, s.jsx)(n.r, {
    className: "h-[44px] data-[disabled]:pointer-events-auto",
    onClick: f ? void 0 : a,
    disabled: f,
    "data-testid": "more-options-change-start-time",
    children: (0, s.jsxs)("div", {
     className: "flex items-center gap-3",
     children: [(0, s.jsx)(af.f, {
      size: 24
     }), (0, s.jsx)("span", {
      className: "text-sm",
      children: t("transcript_more_options.change_start_time")
     })]
    })
   })
  })
 }
 var a_ = e.i(572190),
  ag = e.i(10558);

 function ab({
  otid: e
 }) {
  let t = (0, x.r)("global-header"),
   a = (0, ac.f)("speech_language_setting"),
   {
    speech: i,
    speechId: r,
    summaryLanguage: o,
    isOwner: c,
    isLive: d,
    canEdit: p,
    dataRetentionBlocked: u
   } = (0, a_.f)(e),
   m = d || !c || !p || u;
  return ((0, _.useEffect)(() => {
   a && (0, au.m)()
  }, [a]), a) ? (0, s.jsx)(l.f, {
   caption: t(d ? "change_summary_language.tooltip_live" : c ? u ? "change_summary_language.tooltip_data_retention_blocked" : p ? "change_summary_language.menu_description" : "change_summary_language.tooltip_no_edit_access" : "change_summary_language.tooltip_not_owner"),
   side: "left",
   sideOffset: 16,
   delayDuration: 0,
   children: (0, s.jsx)(n.r, {
    className: "h-[44px] data-[disabled]:pointer-events-auto",
    onClick: m ? void 0 : () => {
     r && ((0, au.v)(), (0, ag.f)({
      otid: e,
      speechId: String(r),
      defaultLanguageCode: o,
      transcriptLanguageCode: i?.language
     }))
    },
    disabled: m,
    "data-testid": "more-options-change-summary-language",
    children: (0, s.jsxs)("div", {
     className: "flex items-center gap-3",
     children: [(0, s.jsx)(ao.f, {
      size: 24
     }), (0, s.jsx)("span", {
      className: "text-sm",
      children: t("transcript_more_options.change_summary_language")
     })]
    })
   })
  }) : null
 }
 var av = e.i(75190),
  aj = e.i(851283);

 function ay({
  otid: e
 }) {
  let t = (0, x.r)("global-header"),
   a = (0, x.r)("request-access"),
   {
    canShare: o,
    scope: c
   } = (0, aj.f)(e),
   d = (0, J.f)(),
   p = !o || d;
  return (0, s.jsx)(l.f, {
   caption: d ? a("share.blocked_tooltip") : o ? t("copy_link.copy_tooltip") : a("share.no_share_access_tooltip"),
   side: "left",
   sideOffset: 16,
   delayDuration: 0,
   children: (0, s.jsx)(n.r, {
    className: "h-[44px] data-[disabled]:pointer-events-auto",
    onClick: p ? void 0 : () => {
     (0, av.y)((0, aj.d)(e)) && ((0, i.w)(), (0, i.a)((0, s.jsx)(r.r, {
      description: t("copy_link.success"),
      altText: t("copy_link.success"),
      showCloseIcon: !0
     })), (0, F.z)((0, D.pN)({
      Scope: c,
      Location: "conversationPage"
     })))
    },
    disabled: p,
    "data-testid": "more-options-copy-link",
    children: (0, s.jsxs)("div", {
     className: "flex items-center gap-3",
     children: [(0, s.jsx)(B.f, {
      size: 24
     }), (0, s.jsx)("span", {
      className: "text-sm",
      children: t("copy_link.action_label")
     })]
    })
   })
  })
 }
 var aw = e.i(96932),
  aN = e.i(663340),
  ak = e.i(141852),
  aC = e.i(739770),
  aS = e.i(508881);

 function aE({
  speech: e
 }) {
  let t = (0, x.r)("global-header"),
   a = (0, x.r)("transcript-header.speech_header"),
   i = (0, x.r)("transcript-header.clipboard"),
   {
    workspace: r
   } = (0, ea.f)(),
   o = (0, J.f)(),
   c = (0, ak.f)({
    speechOtid: e.otid
   }),
   d = (0, aC.f)({
    speechOtid: e.otid,
    canEditSpeech: !0 === e.can_edit
   }),
   {
    data: p
   } = (0, m.f)((0, t9.f)({
    speechOtid: e.otid,
    enabled: !!e.otid
   })),
   u = 0 === e.access_status,
   f = !!e.process_finished,
   {
    canvasDocument: h,
    canvasReady: _,
    shouldUseCanvasCopy: g
   } = (0, aS.f)({
    speechOtid: e.otid,
    isSummaryFinished: e.process_status?.abstract_summary === "finished"
   }),
   b = p?.data?.applied_speech_template?.block_statuses?.every(e => "finished" === e.status || "completed" === e.status),
   v = !!c.data?.short_summary || (d.data?.length ?? 0) > 0 || (e.speech_outline?.length ?? 0) > 0,
   j = !r?.settings.block_summary_display,
   y = !((g ? _ : b || v || j) && !(0, U.r)(e)) || u || !f,
   w = async () => {
    g && h ? await (0, aN.x)({
     canvasDocument: h,
     speech: e,
     hideTranscriptLink: o,
     translations: {
      copiedToClipboard: a("copied_to_clipboard"),
      transcript: i("transcript")
     }
    }) : await (0, aN.K)({
     shortSummary: c.data?.short_summary ?? "",
     actionItems: d.data ?? [],
     speech: e,
     appliedSpeechTemplateData: p?.data?.applied_speech_template,
     hideTranscriptLink: o,
     translations: {
      copiedToClipboard: a("copied_to_clipboard"),
      transcript: i("transcript"),
      actionItems: i("action_items"),
      outline: i("outline")
     }
    })
   };
  return (0, s.jsx)(l.f, {
   caption: t(u ? "copy_summary.tooltip_archived" : f ? "copy_summary.menu_description" : "copy_summary.tooltip_processing"),
   side: "left",
   sideOffset: 16,
   delayDuration: 0,
   children: (0, s.jsx)(n.r, {
    className: "h-[44px] data-[disabled]:pointer-events-auto",
    onClick: y ? void 0 : w,
    disabled: y,
    "data-testid": "more-options-copy-summary",
    children: (0, s.jsxs)("div", {
     className: "flex items-center gap-3",
     children: [(0, s.jsx)(aw.f, {
      size: 24
     }), (0, s.jsx)("span", {
      className: "text-sm",
      children: t("transcript_more_options.copy_summary")
     })]
    })
   })
  })
 }
 var aI = e.i(615511),
  az = e.i(141576),
  aO = e.i(763018);

 function aD({
  speech: e
 }) {
  let t = (0, x.r)("global-header"),
   a = (0, x.r)("export-modal"),
   i = (0, h.usePathname)().startsWith(er.H.RECORDING) ? D.Uc.recording : D.Uc.conversation,
   {
    data: r
   } = (0, ee.J)(e.otid),
   {
    data: o
   } = (0, m.f)((0, eu.G)()),
   c = (0, U.Z)(e),
   d = c ? null : (0, aO.j)(e, {
    speakers: !0,
    timestamps: !0,
    mergeSpeakers: !1,
    monologue: !1,
    removeBranding: !1
   }),
   p = 0 === e.access_status,
   u = !!e.process_finished,
   f = c || !d || p || !u;
  return (0, s.jsx)(l.f, {
   caption: t(c ? "copy_transcription.tooltip_blocked" : p ? "copy_transcription.tooltip_archived" : u ? d ? "copy_transcription.menu_description" : "copy_transcription.tooltip_no_transcript" : "copy_transcription.tooltip_processing"),
   side: "left",
   sideOffset: 16,
   delayDuration: 0,
   children: (0, s.jsx)(n.r, {
    className: "h-[44px] data-[disabled]:pointer-events-auto",
    onClick: f ? void 0 : () => {
     !d || (0, av.y)(d) && ((0, az.P)(a("toasts.transcriptCopiedToClipboard")), r && (0, aI.z)({
      speech: r,
      user: o,
      screen: i
     }))
    },
    disabled: f,
    "data-testid": "more-options-copy-transcription",
    children: (0, s.jsxs)("div", {
     className: "flex items-center gap-3",
     children: [(0, s.jsx)(aw.f, {
      size: 24
     }), (0, s.jsx)("span", {
      className: "text-sm",
      children: t("transcript_more_options.copy_transcription")
     })]
    })
   })
  })
 }
 var aF = e.i(899577),
  aP = e.i(16514),
  aM = e.i(704879),
  aT = e.i(276508),
  a$ = e.i(175103);

 function aL({
  otid: e
 }) {
  let t = (0, x.r)("global-header"),
   a = (0, h.useRouter)(),
   o = (0, f.d)(),
   {
    data: c
   } = (0, ee.t)(e, ["otid", "live_status", "owner"]),
   {
    isLive: d
   } = (0, aM.f)({
    otid: e
   }),
   {
    data: u
   } = (0, m.f)((0, eu.G)()),
   {
    adminStatus: _,
    workspace: g
   } = (0, ea.f)(),
   {
    screen: b
   } = (0, $.f)(),
   {
    mutate: v,
    isPending: j
   } = (0, aF.f)({
    onSuccess: () => {
     (0, F.z)((0, D.yl)({})), (0, i.a)((0, s.jsx)(r.r, {
      description: t("delete_conversation.success"),
      altText: t("delete_conversation.success"),
      showCloseIcon: !0
     })), a.replace(`/${er.H.HOME}`), o.removeQueries({
      queryKey: ["speech", e]
     }), (0, a$.f)(o, e), o.setQueriesData({
      queryKey: ["speechMetadata"]
     }, t => {
      if (!t) return t;
      let a = new Map(t);
      return a.delete(e), a
     }), o.invalidateQueries({
      queryKey: ["channelMessages"]
     }), o.invalidateQueries({
      queryKey: (0, aP.f)().queryKey
     })
    },
    onError: e => {
     (0, i.a)((0, s.jsx)(r.F, {
      description: e?.message || t("delete_conversation.error"),
      showCloseIcon: !0
     }))
    }
   }),
   w = !!(u && c),
   N = u?.user?.id === c?.owner?.id,
   k = !w || d || !N,
   C = !!(_?.isAdmin && (g?.plan_type === aT.Y.ENTERPRISE || g?.settings?.admin_speech_access)),
   S = async () => {
    await (0, y.f)({
     title: t("delete_conversation.confirm_title"),
     message: t("delete_conversation.confirm_warning"),
     danger: !0,
     confirmText: t("delete_conversation.confirm_button"),
     track: {
      openModal: () => (0, F.z)((0, D.Fz)({
       PromptType: D.hr.conversationDelete,
       Screen: b
      })),
      cancel: () => (0, F.z)((0, D.pC)({
       PromptType: D.hr.conversationDelete,
       Screen: b
      })),
      confirmed: () => (0, F.z)((0, D.Y3)({
       PromptType: D.hr.conversationDelete,
       Screen: b
      }))
     }
    }) && ((0, eT.L)({
     speech: c,
     screen: b
    }), v({
     otid: e
    }))
   };
  return (0, s.jsx)(l.f, {
   caption: w ? d ? t("delete_conversation.tooltip_live") : N ? t("delete_conversation.menu_description") : C ? t("delete_conversation.tooltip_admin") : t("delete_conversation.tooltip_not_owner") : t("delete_conversation.menu_description"),
   side: "left",
   sideOffset: 16,
   delayDuration: 0,
   children: (0, s.jsx)(n.r, {
    className: "h-[44px] data-[disabled]:pointer-events-auto",
    onClick: k || j ? void 0 : S,
    disabled: k || j,
    "data-testid": "more-options-delete-conversation",
    children: (0, s.jsxs)("div", {
     className: "flex items-center gap-3 text-error",
     children: [(0, s.jsx)(p.f, {
      size: 24
     }), (0, s.jsx)("span", {
      className: "text-sm",
      children: t("transcript_more_options.delete")
     })]
    })
   })
  })
 }
 var aq = e.i(872004),
  aU = e.i(523758);
 let aA = e => ["integration_results", e];
 var aR = e.i(195736),
  aK = e.i(565729),
  aH = e.i(487716),
  aG = e.i(847740),
  aW = e.i(907811),
  aB = e.i(339169);
 let aV = ["salesforce", "hubspot"];

 function aQ() {
  let e = (0, ac.f)("salesforce_manual_sync"),
   t = (0, ac.f)("hubspot_manual_sync"),
   {
    subscription: a
   } = (0, aB.f)();
  return (0, _.useMemo)(() => {
   let s = e => e && null != a ? a.plan_type === aT.Y.ENTERPRISE ? "manual_select" : "legacy" : "none";
   return {
    salesforce: s(e),
    hubspot: s(t)
   }
  }, [a, e, t])
 }
 let aY = {
  "microsoft-onedrive": "OneDrive",
  "microsoft-sharepoint": "SharePoint"
 };
 var aZ = e.i(909305),
  aJ = e.i(51524),
  aX = e.i(25278),
  a0 = e.i(595427);

 function a1({
  integrationName: e,
  appName: t,
  iconUrl: a,
  externalLink: i,
  onUpdate: n,
  isUpdating: r = !1,
  isUpdateDisabled: o = !1,
  updateTooltip: c,
  showUpdate: d = !0
 }) {
  let p = (0, x.r)("global-header"),
   u = !!i || d;
  return (0, s.jsxs)("div", {
   className: "mx-1.5 flex flex-col rounded-sm py-1.5 px-3 gap-0.5 hover:bg-default-hover",
   "data-testid": `more-options-exported-${e}`,
   children: [(0, s.jsxs)("div", {
    className: "flex items-center gap-3",
    children: [(0, s.jsxs)("span", {
     className: "relative flex size-6 shrink-0 items-center justify-center",
     children: [a ? (0, s.jsx)("img", {
      src: a,
      alt: "",
      width: 20,
      height: 20
     }) : (0, s.jsx)(aJ.f, {
      size: 24
     }), (0, s.jsx)("span", {
      className: "absolute -bottom-1 -right-1 flex items-center justify-center rounded-full bg-white",
      children: (0, s.jsx)(aX.f, {
       size: 14
      })
     })]
    }), (0, s.jsx)("span", {
     className: "text-sm",
     children: p("export_to_integration.exported_label", {
      appName: t
     })
    })]
   }), u && (0, s.jsxs)("div", {
    className: "flex items-center gap-1 pl-9 text-xs text-palette-gray-800",
    children: [i && (0, s.jsxs)(s.Fragment, {
     children: [(0, s.jsxs)("a", {
      href: i,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "inline-flex items-center gap-0.5",
      "data-testid": `more-options-view-in-${e}`,
      "aria-label": p("export_to_integration.view_in_integration", {
       appName: t
      }),
      children: [(0, s.jsx)("span", {
       children: p("export_to_integration.view")
      }), (0, s.jsx)(a0.f, {
       size: 14
      })]
     }), d && (0, s.jsx)("span", {
      "aria-hidden": !0,
      children: "•"
     })]
    }), d && (0, s.jsx)(l.f, {
     caption: c ?? "",
     disabled: !c,
     side: "left",
     sideOffset: 16,
     delayDuration: 0,
     children: (0, s.jsx)("span", {
      children: (0, s.jsx)("button", {
       type: "button",
       className: "disabled:opacity-50",
       disabled: r || o,
       onClick: n,
       "data-testid": `more-options-update-${e}`,
       children: p("export_to_integration.update")
      })
     })
    })]
   })]
  })
 }

 function a2({
  speechId: e,
  otid: t,
  disableReason: a,
  isDisabled: i,
  onCloseMenu: r,
  service: o
 }) {
  let c = (0, x.r)("global-header"),
   {
    showModal: d
   } = (0, q.C)(),
   p = function() {
    let {
     applications: e
    } = (0, aH.f)(), t = aQ();
    return (0, _.useMemo)(() => {
     let a = [];
     for (let s of aV) {
      if ("manual_select" !== t[s]) continue;
      let i = e.find(e => e.name === s);
      i?.is_visible && i.is_connected && a.push({
       service: s,
       displayName: i.display_name,
       iconUrl: i.icon_url
      })
     }
     return a
    }, [e, t])
   }(),
   u = (0, _.useMemo)(() => p.filter(e => e.service === o), [p, o]),
   m = (0, _.useMemo)(() => u.map(e => e.service), [u]),
   {
    exportByCrm: f,
    isCrmSpeechExportLoading: h
   } = (0, aZ.f)({
    queries: m.map(t => ({
     ...eW({
      service: t,
      speechId: e
     }),
     enabled: !!e
    })),
    combine: e => {
     let t = {};
     return e.forEach((e, a) => {
      var s;
      let i = m[a];
      i && e.data && ((s = e.data).last_exported_at || s.crm_objects.length > 0) && (t[i] = e.data)
     }), {
      exportByCrm: t,
      isCrmSpeechExportLoading: e.some(e => e.isLoading)
     }
    }
   });
  if (h) return null;

  function g(a, s) {
   eX({
    action: "open",
    service: a.service,
    speechOtid: t,
    mode: s
   }), r(), d(e1, {
    service: a.service,
    displayName: a.displayName,
    speechId: e,
    otid: t,
    mode: s
   })
  }
  return (0, s.jsx)(s.Fragment, {
   children: u.map(e => {
    let t = e.displayName,
     r = f[e.service],
     o = K(c, "export_to_integration", a, {
      appName: t
     });
    return r ? (0, s.jsx)(a1, {
     integrationName: e.service,
     appName: t,
     iconUrl: e.iconUrl,
     externalLink: r.export_url,
     onUpdate: () => g(e, "update"),
     isUpdateDisabled: i,
     updateTooltip: i ? o : void 0
    }, e.service) : (0, s.jsx)(l.f, {
     caption: o,
     side: "left",
     sideOffset: 16,
     delayDuration: 0,
     children: (0, s.jsx)(n.r, {
      className: "h-[44px] data-[disabled]:pointer-events-auto",
      onSelect: e => e.preventDefault(),
      onClick: i ? void 0 : () => g(e, "export"),
      disabled: i,
      "data-testid": `more-options-export-${e.service}`,
      children: (0, s.jsxs)("div", {
       className: "flex items-center gap-3",
       children: [(0, s.jsx)("span", {
        className: "flex size-6 shrink-0 items-center justify-center",
        children: (0, s.jsx)("img", {
         src: e.iconUrl,
         alt: "",
         width: 20,
         height: 20
        })
       }), (0, s.jsx)("span", {
        className: "text-sm",
        children: c("transcript_more_options.export_to_integration", {
         appName: t
        })
       })]
      })
     })
    }, e.service)
   })
  })
 }

 function a4({
  service: e,
  appName: t,
  iconUrl: a,
  exportedUrl: i,
  exportLabel: r,
  tooltipCaption: o,
  isDisabled: c,
  isExporting: d,
  showUpdate: p = !0,
  onExport: u
 }) {
  return i ? (0, s.jsx)(a1, {
   integrationName: e,
   appName: t,
   iconUrl: a,
   externalLink: i,
   onUpdate: u,
   isUpdating: d,
   isUpdateDisabled: c,
   showUpdate: p,
   updateTooltip: p && c ? o : void 0
  }) : (0, s.jsx)(l.f, {
   caption: o,
   side: "left",
   sideOffset: 16,
   delayDuration: 0,
   children: (0, s.jsx)(n.r, {
    className: "h-[44px] data-[disabled]:pointer-events-auto",
    onClick: c ? void 0 : u,
    disabled: c,
    "data-testid": `more-options-export-${e}`,
    children: (0, s.jsxs)("div", {
     className: "flex items-center gap-3",
     children: [(0, s.jsx)("span", {
      className: "flex size-6 shrink-0 items-center justify-center",
      children: a ? (0, s.jsx)("img", {
       src: a,
       alt: "",
       width: 20,
       height: 20
      }) : null
     }), (0, s.jsx)("span", {
      className: "text-sm",
      children: r
     })]
    })
   })
  })
 }

 function a3({
  onCloseMenu: e
 }) {
  let t = (0, x.r)("global-header"),
   a = (0, ac.f)("hubspot_features_config"),
   o = aQ(),
   {
    applications: c
   } = (0, aH.f)(),
   {
    otid: d,
    speech: p,
    disableReason: h,
    isDisabled: g,
    transcriptContentDisableReason: v,
    isTranscriptContentDisabled: j,
    openConversationExport: y
   } = H(),
   w = p?.speech_id ? String(p.speech_id) : "",
   N = function() {
    let {
     applications: e
    } = (0, aH.f)();
    return (0, _.useMemo)(() => {
     let t = [];
     for (let s of e) {
      var a;
      if (!s.is_visible || !s.is_connected) continue;
      let e = (a = s.connector_keys, a?.find(e => e.includes("export")));
      e && t.push({
       integrationName: s.name,
       connectorKey: e,
       displayName: aY[s.name] ?? s.display_name,
       iconUrl: s.icon_url
      })
     }
     return t
    }, [e])
   }(),
   {
    exportResultByIntegration: k,
    isIntegrationExportsLoading: C
   } = function(e, t = !0) {
    let {
     data: a,
     isLoading: s
    } = (0, m.f)({
     ... function({
      otid: e
     }) {
      return {
       queryKey: aA(e),
       queryFn: async () => (await (0, b.qT)({
        path: {
         otid: e
        },
        throwOnError: !0
       })).data.results
      }
     }({
      otid: e
     }),
     enabled: !!e && t
    });
    return {
     exportResultByIntegration: (0, _.useMemo)(() => {
      let e = {};
      for (let t of a ?? []) "export" !== t.integration_type || !t.external_link || t.integration_name in e || (e[t.integration_name] = t);
      return e
     }, [a]),
     isIntegrationExportsLoading: s
    }
   }(d, N.length > 0),
   {
    data: E
   } = (0, m.f)((0, aR.f)()),
   {
    data: I
   } = (0, m.f)((0, eu.G)()),
   {
    data: z
   } = (0, m.f)((0, aK.f)()),
   {
    data: O
   } = (0, m.f)({
    ... function({
     speechId: e
    }) {
     return {
      queryKey: ["eligible_for_export", e],
      queryFn: async () => (await (0, b.wD)({
       query: {
        speech_id: e
       },
       throwOnError: !0
      })).data
     }
    }({
     speechId: w
    }),
    enabled: !!w && ("legacy" === o.salesforce || "legacy" === o.hubspot)
   }),
   D = I?.user?.synced_accounts?.find(e => e.source === aG.q.DROPBOX),
   F = I?.user?.synced_accounts?.find(e => e.source === aG.q.SALESFORCE),
   P = I?.user?.synced_accounts?.find(e => e.source === aG.q.HUBSPOT),
   M = E && z && D && (0, aW.o)(E, z),
   T = !!O?.eligible_for_export,
   $ = "legacy" === o.salesforce && !!F && T,
   L = "legacy" === o.hubspot && a && !!P && T,
   q = c.find(e => "salesforce" === e.name)?.icon_url,
   U = c.find(e => "hubspot" === e.name)?.icon_url,
   A = p?.crm_export_urls?.salesforce?.[0] ?? null,
   R = p?.crm_export_urls?.hubspot?.[0] ?? null,
   G = !!A && "manual_select" !== o.salesforce || $,
   W = !!R && "manual_select" !== o.hubspot || L,
   B = p?.access_status === 0,
   {
    mutate: V,
    isPending: Q
   } = (0, u.f)({
    mutationFn: async () => {
     if (!p?.speech_id) throw Error("Missing speech id");
     let e = await (0, b.Mr)({
      body: {
       speech_id: p.speech_id
      }
     });
     if (e.error) throw e.error;
     return e.data
    },
    onSuccess: () => {
     (0, i.a)((0, s.jsx)(r.r, {
      description: "Syncing notes...",
      altText: "Syncing notes...",
      duration: 4 * tg.d,
      showCloseIcon: !0
     }))
    },
    onError: e => {
     let t = e.message || "Failed to sync to Salesforce";
     (0, i.a)((0, s.jsx)(r.F, {
      description: t
     }))
    }
   }),
   {
    mutate: Y,
    isPending: Z
   } = (0, u.f)({
    mutationFn: async () => {
     if (!p?.speech_id) throw Error("Missing speech id");
     let e = await (0, b.pA)({
      body: {
       speech_id: p.speech_id
      }
     });
     if (e.error) throw e.error;
     return e.data
    },
    onSuccess: () => {
     (0, i.a)((0, s.jsx)(r.r, {
      description: t("export_to_hubspot.toast_syncing_notes"),
      altText: t("export_to_hubspot.toast_syncing_notes"),
      duration: 4 * tg.d,
      showCloseIcon: !0
     }))
    },
    onError: e => {
     let t = e.message || "Failed to sync to HubSpot";
     (0, i.a)((0, s.jsx)(r.F, {
      description: t
     }))
    }
   }),
   J = (({
    otid: e,
    onSuccess: t,
    onError: a
   }) => {
    let s = (0, f.d)();
    return (0, u.f)({
     mutationFn: async ({
      connectorKey: t
     }) => {
      let a = await (0, b.zS)({
       path: {
        otid: e
       },
       body: {
        connector_key: t
       }
      });
      if (a.error) throw Error(a.error.message);
      return a.data
     },
     onSuccess: (a, i) => {
      s.invalidateQueries({
       queryKey: aA(e)
      }), t?.(a, i)
     },
     onError: a
    })
   })({
    otid: d
   });
  if (!p) return null;
  let X = B || Q,
   ee = B || Z;

  function et(e) {
   let a = e.displayName;
   return h ? K(t, "export_to_integration", h, {
    appName: a
   }) : t("export_to_integration.menu_description", {
    appName: a
   })
  }
  return (0, s.jsxs)(ex.m, {
   fallback: null,
   onError: (0, e_.f)({
    loggerName: "export-menu-items",
    eventName: "ExportMenuItemsError",
    section: "ExportMenuItems"
   }),
   children: [(0, s.jsx)(l.f, {
    caption: h ? K(t, "export", h) : t("export.menu_description"),
    side: "left",
    sideOffset: 16,
    delayDuration: 0,
    children: (0, s.jsx)(n.r, {
     className: "h-[44px] data-[disabled]:pointer-events-auto",
     onClick: g ? void 0 : () => y(),
     disabled: g,
     "data-testid": "more-options-export",
     children: (0, s.jsxs)("div", {
      className: "flex items-center gap-3",
      children: [(0, s.jsx)("span", {
       className: "flex size-6 shrink-0 items-center justify-center",
       children: (0, s.jsx)(S.f, {
        size: 24
       })
      }), (0, s.jsx)("span", {
       className: "text-sm",
       children: t("transcript_more_options.export")
      })]
     })
    })
   }), M && (0, s.jsx)(l.f, {
    caption: K(t, "export_to_dropbox", v),
    side: "left",
    sideOffset: 16,
    delayDuration: 0,
    children: (0, s.jsx)(n.r, {
     className: "h-[44px] data-[disabled]:pointer-events-auto",
     onClick: j ? void 0 : () => y(!0),
     disabled: j,
     "data-testid": "more-options-export-dropbox",
     children: (0, s.jsxs)("div", {
      className: "flex items-center gap-3",
      children: [(0, s.jsx)("span", {
       className: "flex size-6 shrink-0 items-center justify-center",
       children: (0, s.jsx)(aq.f, {
        size: 20
       })
      }), (0, s.jsx)("span", {
       className: "text-sm",
       children: t("transcript_more_options.export_to_dropbox")
      })]
     })
    })
   }), G ? (0, s.jsx)(a4, {
    service: "salesforce",
    appName: t("export_to_salesforce.app_name"),
    iconUrl: q,
    exportedUrl: A,
    exportLabel: t("transcript_more_options.export_to_salesforce"),
    tooltipCaption: B ? t("export_to_salesforce.tooltip_archived") : Q ? t("export_to_salesforce.tooltip_pending") : t("export_to_salesforce.menu_description"),
    isDisabled: X,
    isExporting: Q,
    showUpdate: $,
    onExport: () => {
     e(), V()
    }
   }) : (0, s.jsx)(a2, {
    service: "salesforce",
    speechId: w,
    otid: d ?? "",
    disableReason: h,
    isDisabled: g,
    onCloseMenu: e
   }), W ? (0, s.jsx)(a4, {
    service: "hubspot",
    appName: t("export_to_hubspot.app_name"),
    iconUrl: U,
    exportedUrl: R,
    exportLabel: t("transcript_more_options.export_to_hubspot"),
    tooltipCaption: B ? t("export_to_hubspot.tooltip_archived") : Z ? t("export_to_hubspot.tooltip_pending") : t("export_to_hubspot.menu_description"),
    isDisabled: ee,
    isExporting: Z,
    showUpdate: L,
    onExport: () => {
     e(), Y()
    }
   }) : (0, s.jsx)(a2, {
    service: "hubspot",
    speechId: w,
    otid: d ?? "",
    disableReason: h,
    isDisabled: g,
    onCloseMenu: e
   }), !C && N.map(a => {
    let i = k[a.integrationName],
     o = a.displayName,
     d = c.find(e => e.name === a.integrationName),
     p = (0, aU.t)(d),
     u = i => {
      if (g || !p) return;
      e();
      let n = eB(t(i ? "export_to_integration.toast_update_in_progress" : "export_to_integration.toast_in_progress", {
       appName: o
      }));
      J.mutateAsync({
       connectorKey: a.connectorKey,
       displayName: o
      }).then(() => {
       let e = t(i ? "export_to_integration.toast_update_success" : "export_to_integration.toast_success", {
        appName: o
       });
       eV(n, (0, s.jsx)(r.e, {
        description: e,
        altText: e,
        duration: 4 * tg.d,
        showCloseIcon: !0
       }))
      }).catch(e => {
       let a = e.message || t(i ? "export_to_integration.toast_update_error" : "export_to_integration.toast_error", {
        appName: o
       });
       eV(n, (0, s.jsx)(r.F, {
        description: a
       }))
      })
     };
    if (i) {
     let e = g ? et(a) : void 0;
     return (0, s.jsx)(a1, {
      integrationName: a.integrationName,
      appName: a.displayName,
      iconUrl: a.iconUrl,
      externalLink: i.external_link,
      onUpdate: () => u(!0),
      isUpdateDisabled: g || !p,
      updateTooltip: e,
      showUpdate: p
     }, a.connectorKey)
    }
    return p ? (0, s.jsx)(l.f, {
     caption: et(a),
     side: "left",
     sideOffset: 16,
     delayDuration: 0,
     children: (0, s.jsx)(n.r, {
      className: "h-[44px] data-[disabled]:pointer-events-auto",
      onSelect: e => e.preventDefault(),
      onClick: g ? void 0 : () => u(!1),
      disabled: g,
      "data-testid": `more-options-export-${a.integrationName}`,
      children: (0, s.jsxs)("div", {
       className: "flex items-center gap-3",
       children: [(0, s.jsx)("span", {
        className: "flex size-6 shrink-0 items-center justify-center",
        children: (0, s.jsx)("img", {
         src: a.iconUrl,
         alt: "",
         width: 20,
         height: 20
        })
       }), (0, s.jsx)("span", {
        className: "text-sm",
        children: t("transcript_more_options.export_to_integration", {
         appName: a.displayName
        })
       })]
      })
     })
    }, a.connectorKey) : null
   })]
  })
 }
 var a5 = e.i(940730);

 function a6({
  otid: e
 }) {
  let t = (0, x.r)("global-header"),
   {
    showModal: a
   } = (0, q.i)(ae.D),
   {
    data: i
   } = (0, ee.t)(e, ["otid", "can_edit", "feedback_allowed"]),
   {
    isLive: r
   } = (0, aM.f)({
    otid: e
   }),
   o = !!i?.can_edit,
   c = !!i?.feedback_allowed,
   d = !!i?.otid,
   p = r || !o || !c || !d;
  return (0, s.jsx)(l.f, {
   caption: t(r ? "give_feedback.tooltip_live" : o ? c ? d ? "give_feedback.menu_description" : "give_feedback.tooltip_missing_otid" : "give_feedback.tooltip_feedback_unavailable" : "give_feedback.tooltip_no_edit_access"),
   side: "left",
   sideOffset: 16,
   delayDuration: 0,
   children: (0, s.jsx)(n.r, {
    className: "h-[44px] data-[disabled]:pointer-events-auto",
    onClick: p ? void 0 : () => a(),
    disabled: p,
    "data-testid": "more-options-give-feedback",
    children: (0, s.jsxs)("div", {
     className: "flex items-center gap-3",
     children: [(0, s.jsx)(a5.f, {
      size: 24
     }), (0, s.jsx)("span", {
      className: "text-sm",
      children: t("transcript_more_options.give_feedback")
     })]
    })
   })
  })
 }
 var a7 = e.i(650155);
 let a9 = "keyboard-shortcuts-modal";

 function a8() {
  let e = (0, x.r)("global-header"),
   {
    showModal: t
   } = (0, q.i)(a9);
  return (0, s.jsx)(l.f, {
   caption: e("keyboard_shortcuts.menu_description"),
   side: "left",
   sideOffset: 16,
   delayDuration: 0,
   children: (0, s.jsx)(n.r, {
    className: "h-[44px]",
    onClick: () => t(a9),
    "data-testid": "more-options-keyboard-shortcuts",
    children: (0, s.jsxs)("div", {
     className: "flex items-center gap-3",
     children: [(0, s.jsx)(a7.f, {
      size: 24
     }), (0, s.jsx)("span", {
      className: "text-sm",
      children: e("transcript_more_options.keyboard_shortcuts")
     })]
    })
   })
  })
 }
 var se = e.i(166237),
  se = se;

 function st({
  otid: e
 }) {
  let t = (0, x.r)("global-header"),
   {
    showModal: a
   } = (0, q.i)(an),
   {
    data: i
   } = (0, ee.t)(e, ["access_status", "owner"]),
   {
    data: r
   } = (0, m.f)((0, eu.G)()),
   o = i?.access_status === 0,
   c = r?.user?.id === i?.owner?.id,
   d = o || !c;
  return (0, s.jsx)(l.f, {
   caption: t(o ? "move_to_folder.tooltip_archived" : c ? "move_to_folder.menu_description" : "move_to_folder.tooltip_not_owner"),
   side: "left",
   sideOffset: 16,
   delayDuration: 0,
   children: (0, s.jsx)(n.r, {
    className: "h-[44px] data-[disabled]:pointer-events-auto",
    onClick: d ? void 0 : () => {
     a(an)
    },
    disabled: d,
    "data-testid": "more-options-move-to-folder",
    children: (0, s.jsxs)("div", {
     className: "flex items-center gap-3",
     children: [(0, s.jsx)(se.f, {
      size: 24
     }), (0, s.jsx)("span", {
      className: "text-sm",
      children: t("transcript_more_options.move_to_folder")
     })]
    })
   })
  })
 }
 var sa = e.i(397942),
  ss = e.i(834521),
  si = e.i(185710),
  sn = e.i(760126),
  sr = e.i(514887),
  so = e.i(71679),
  sl = e.i(238523);

 function sc({
  otid: e
 }) {
  let t = (0, x.r)("global-header"),
   {
    data: a
   } = (0, ee.t)(e, ["can_edit", "block_transcript_display_data_retention", "use_unified_canvas", "appid", "duration", "process_finished", "live_status", "speech_processing_state"]),
   {
    isLive: o
   } = (0, aM.f)({
    otid: e
   }),
   c = (0, sl.H)(a),
   d = (0, z.F)((0, ss.Y)(e)),
   {
    setParam: p
   } = (0, si.$)(),
   u = (0, U.l)(a),
   f = !!(a?.can_edit && !0 === a.use_unified_canvas),
   {
    data: h,
    error: _,
    isFetching: g
   } = (0, m.f)({
    ...(0, sr.J)(e),
    enabled: f
   }),
   b = (0, sr.v)(h?.canvas_locked),
   v = (0, sr.Y)(_),
   {
    mutate: j
   } = (0, so.f)({
    onSuccess: () => {
     d(!0), p(si.B.VIEW, sn.w.SUMMARY), (0, i.a)((0, s.jsx)(r.r, {
      description: t("regenerate_summary.success"),
      altText: t("regenerate_summary.success"),
      showCloseIcon: !0
     })), (0, F.z)((0, D.VY)({
      UIElementID: D.vw.regenerateSummary,
      UIInteractionType: D.iJ.primaryActivate
     }))
    },
    onError: e => {
     (0, i.a)((0, s.jsx)(r.F, {
      description: e.message || t("regenerate_summary.error"),
      showCloseIcon: !0
     }))
    }
   }),
   y = !!a?.can_edit,
   w = c || o || u || !y || b || v || f && g;
  return (0, s.jsx)(l.f, {
   caption: c ? t("regenerate_summary.tooltip_joining") : o ? t("regenerate_summary.tooltip_live") : u ? t("regenerate_summary.tooltip_data_retention_blocked") : y ? b ? t("regenerate_summary.tooltip_ai_editing") : v || f && g ? t("regenerate_summary.tooltip_canvas_unavailable") : t("regenerate_summary.menu_description") : t("regenerate_summary.tooltip_no_edit_access"),
   side: "left",
   sideOffset: 16,
   delayDuration: 0,
   children: (0, s.jsx)(n.r, {
    className: "h-[44px] data-[disabled]:pointer-events-auto",
    onClick: w ? void 0 : () => {
     j({
      speechOtid: e
     })
    },
    disabled: w,
    "data-testid": "more-options-regenerate-summary",
    children: (0, s.jsxs)("div", {
     className: "flex items-center gap-3",
     children: [(0, s.jsx)(sa.f, {
      size: 24
     }), (0, s.jsx)("span", {
      className: "text-sm",
      children: t("transcript_more_options.regenerate_summary")
     })]
    })
   })
  })
 }
 var sd = e.i(373333),
  sd = sd,
  sp = e.i(39050);

 function su({
  otid: e
 }) {
  let t = (0, x.r)("global-header"),
   {
    data: a
   } = (0, ee.t)(e, ["audio_enabled", "can_edit", "process_finished", "access_status", "block_transcript_display_data_retention", "block_audio_display_data_retention"]),
   {
    mutate: o,
    isPending: c
   } = (({
    onSuccess: e,
    onError: t
   } = {}) => (0, u.f)({
    mutationFn: async ({
     speechId: e,
     otid: t
    }) => {
     let a = {};
     return e && (a.speech_id = e), t && (a.otid = t), (await b.Ve({
      body: a,
      throwOnError: !0
     })).data
    },
    onSuccess: e,
    onError: t
   }))({
    onSuccess: e => {
     e?.message && (0, i.a)((0, s.jsx)(r.r, {
      description: e.message,
      altText: e.message,
      showCloseIcon: !0
     }))
    },
    onError: e => {
     e?.message && (0, i.a)((0, s.jsx)(r.F, {
      description: e.message,
      showCloseIcon: !0
     }))
    }
   }),
   d = (0, U.l)(a),
   p = !!a?.audio_enabled,
   m = (0, sp.f)(a),
   f = a?.access_status === 0,
   h = !!a?.can_edit,
   _ = !!a?.process_finished,
   g = m || !p || d || f || !h || !_;
  return (0, s.jsx)(l.f, {
   caption: t(m ? "rematch_speakers.tooltip_audio_retention_blocked" : p ? d ? "rematch_speakers.tooltip_data_retention_blocked" : f ? "rematch_speakers.tooltip_archived" : _ ? h ? "rematch_speakers.menu_description" : "rematch_speakers.tooltip_no_edit_access" : "rematch_speakers.tooltip_processing" : "rematch_speakers.tooltip_no_audio"),
   side: "left",
   sideOffset: 16,
   delayDuration: 0,
   children: (0, s.jsx)(n.r, {
    className: "h-[44px] data-[disabled]:pointer-events-auto",
    onClick: g || c ? void 0 : () => {
     o({
      otid: e
     })
    },
    disabled: g || c,
    "data-testid": "more-options-rematch-speakers",
    children: (0, s.jsxs)("div", {
     className: "flex items-center gap-3",
     children: [(0, s.jsx)(sd.f, {
      size: 24
     }), (0, s.jsx)("span", {
      className: "text-sm",
      children: t("transcript_more_options.rematch_speakers")
     })]
    })
   })
  })
 }
 var sm = e.i(841247),
  sm = sm;
 let sf = ({
  onSuccess: e,
  onError: t
 } = {}) => (0, u.f)({
  mutationFn: async e => (await (0, b.oZ)({
   body: e,
   throwOnError: !0
  })).data,
  onSuccess: e,
  onError: t
 });

 function sh({
  otid: e
 }) {
  let t = (0, x.r)("global-header"),
   a = (0, f.d)(),
   {
    data: o
   } = (0, ah.f)(),
   {
    data: c
   } = (0, ee.t)(e, ["access_status", "can_edit", "process_finished", "block_transcript_display", "block_transcript_display_data_retention"]),
   {
    mutate: d,
    isPending: p
   } = sf({
    onSuccess: () => {
     a.invalidateQueries({
      queryKey: ["speech", e]
     }), (0, i.a)((0, s.jsx)(r.r, {
      description: t("reset_start_time.success"),
      altText: t("reset_start_time.success"),
      showCloseIcon: !0
     }))
    },
    onError: e => {
     (0, i.a)((0, s.jsx)(r.F, {
      description: e?.message || t("reset_start_time.error"),
      showCloseIcon: !0
     }))
    }
   }),
   u = !!o?.allow_timecode,
   m = (0, U.l)(c),
   h = (0, U.Z)(c),
   _ = c?.access_status === 0,
   g = !!c?.can_edit,
   b = !!c?.process_finished,
   v = !u || m || h || _ || !g || !b;
  return (0, s.jsx)(l.f, {
   caption: u ? m ? t("reset_start_time.tooltip_data_retention_blocked") : h ? t("reset_start_time.tooltip_transcript_change_blocked") : _ ? t("reset_start_time.tooltip_archived") : b ? g ? t("reset_start_time.menu_description") : t("reset_start_time.tooltip_no_edit_access") : t("reset_start_time.tooltip_processing") : t("reset_start_time.tooltip_no_timecode"),
   side: "left",
   sideOffset: 16,
   delayDuration: 0,
   children: (0, s.jsx)(n.r, {
    className: "h-[44px] data-[disabled]:pointer-events-auto",
    onClick: v || p ? void 0 : () => {
     d({
      otid: e,
      reset: !0
     })
    },
    disabled: v || p,
    "data-testid": "more-options-reset-start-time",
    children: (0, s.jsxs)("div", {
     className: "flex items-center gap-3",
     children: [(0, s.jsx)(sm.f, {
      size: 24
     }), (0, s.jsx)("span", {
      className: "text-sm",
      children: t("transcript_more_options.reset_start_time")
     })]
    })
   })
  })
 }
 var sx = e.i(576655);

 function s_({
  otid: e
 }) {
  let t = (0, x.r)("global-header"),
   {
    data: a
   } = (0, ah.f)(),
   {
    data: o
   } = (0, ee.t)(e, ["access_status", "can_edit", "process_finished", "block_transcript_display", "block_transcript_display_data_retention"]),
   {
    resetTimecodeOffset: c
   } = (0, tV.Q)(e),
   {
    mutate: d,
    isPending: p
   } = sf({
    onSuccess: () => {
     c(), (0, i.a)((0, s.jsx)(r.r, {
      description: t("show_relative_time.success"),
      altText: t("show_relative_time.success"),
      showCloseIcon: !0
     }))
    },
    onError: e => {
     (0, i.a)((0, s.jsx)(r.F, {
      description: e?.message || t("show_relative_time.error"),
      showCloseIcon: !0
     }))
    }
   }),
   u = !!a?.allow_timecode,
   m = (0, U.l)(o),
   f = (0, U.Z)(o),
   h = o?.access_status === 0,
   _ = !!o?.can_edit,
   g = !!o?.process_finished,
   b = !u || m || f || h || !_ || !g;
  return (0, s.jsx)(l.f, {
   caption: u ? m ? t("show_relative_time.tooltip_data_retention_blocked") : f ? t("show_relative_time.tooltip_transcript_change_blocked") : h ? t("show_relative_time.tooltip_archived") : g ? _ ? t("show_relative_time.menu_description") : t("show_relative_time.tooltip_no_edit_access") : t("show_relative_time.tooltip_processing") : t("show_relative_time.tooltip_no_timecode"),
   side: "left",
   sideOffset: 16,
   delayDuration: 0,
   children: (0, s.jsx)(n.r, {
    className: "h-[44px] data-[disabled]:pointer-events-auto",
    onClick: b || p ? void 0 : () => {
     d({
      otid: e,
      reset: !1
     })
    },
    disabled: b || p,
    "data-testid": "more-options-show-relative-time",
    children: (0, s.jsxs)("div", {
     className: "flex items-center gap-3",
     children: [(0, s.jsx)(sx.f, {
      size: 24
     }), (0, s.jsx)("span", {
      className: "text-sm",
      children: t("transcript_more_options.show_relative_time")
     })]
    })
   })
  })
 }
 var sg = e.i(757319);

 function sb({
  otid: e
 }) {
  let t = (0, f.d)(),
   a = (0, x.r)("global-header"),
   [o, c] = (0, _.useState)(!1),
   {
    data: d
   } = (0, ee.t)(e, ["speech_id", "audio_enabled", "access_status", "can_edit", "process_finished", "block_transcript_display", "block_transcript_display_data_retention", "block_audio_display_data_retention"]),
   [, p] = (0, z.q)((0, ss.T)(e)),
   {
    setRematchFinished: u
   } = (0, tV.Y)(e),
   m = !!d?.audio_enabled,
   h = (0, sp.f)(d),
   g = (0, U.l)(d),
   v = (0, U.Z)(d),
   j = d?.access_status === 0,
   y = !!d?.can_edit,
   w = !!d?.process_finished,
   N = h || !m || g || v || j || !y || !w,
   k = async () => {
    if (d && !o) {
     c(!0);
     try {
      await t.fetchQuery(function({
       speech_id: e,
       userid: t,
       pipeline: a
      }) {
       return {
        queryKey: ["realign_speech", e],
        queryFn: async () => (await (0, b.eZ)({
         query: {
          speech_id: e,
          ...t && {
           userid: t
          },
          ...a && {
           pipeline: a
          }
         },
         throwOnError: !0
        })).data
       }
      }({
       speech_id: d.speech_id
      })), u(!1), p(!1), (0, i.a)((0, s.jsx)(r.r, {
       description: a("sync_text_to_audio.success"),
       altText: a("sync_text_to_audio.success"),
       showCloseIcon: !0
      }))
     } catch (e) {
      (0, i.a)((0, s.jsx)(r.F, {
       description: e?.message ?? a("sync_text_to_audio.error"),
       showCloseIcon: !0
      }))
     } finally {
      c(!1)
     }
    }
   };
  return (0, s.jsx)(l.f, {
   caption: h ? a("sync_text_to_audio.tooltip_audio_retention_blocked") : m ? g ? a("sync_text_to_audio.tooltip_data_retention_blocked") : v ? a("sync_text_to_audio.tooltip_transcript_change_blocked") : j ? a("sync_text_to_audio.tooltip_archived") : w ? y ? a("sync_text_to_audio.menu_description") : a("sync_text_to_audio.tooltip_no_edit_access") : a("sync_text_to_audio.tooltip_processing") : a("sync_text_to_audio.tooltip_no_audio"),
   side: "left",
   sideOffset: 16,
   delayDuration: 0,
   children: (0, s.jsx)(n.r, {
    className: "h-[44px] data-[disabled]:pointer-events-auto",
    onClick: N || o ? void 0 : k,
    disabled: N || o,
    "data-testid": "more-options-sync-text-to-audio",
    children: (0, s.jsxs)("div", {
     className: "flex items-center gap-3",
     children: [(0, s.jsx)(sg.f, {
      size: 24
     }), (0, s.jsx)("span", {
      className: "text-sm",
      children: a("transcript_more_options.sync_text_to_audio")
     })]
    })
   })
  })
 }

 function sv(e) {
  return e.replace(/^\//, "")
 }
 let sj = [sv(er.H.HOME), sv(er.H.MY_CONVERSATION), sv(er.H.ALL_CONVERSATION), sv(er.H.SHARED_CONVERSATION), sv(er.H.FOLDER)],
  sy = (0, t.default)(() => e.A(141621).then(e => e.LivingPageHeaderActions), {
   loadableGenerated: {
    modules: [994464]
   },
   ssr: !1
  }),
  sw = {
   "nav-toggle": eF.f,
   "advanced-search": a.B,
   "recording-controls": function() {
    let {
     containerRef: e,
     contentRef: t,
     isCompact: a
    } = N();
    return (0, s.jsx)("div", {
     ref: e,
     className: "min-w-0 flex justify-end overflow-hidden",
     children: (0, s.jsxs)("div", {
      ref: t,
      className: (0, C.P)("flex items-center", a ? "gap-1" : "gap-2"),
      children: [(0, s.jsx)(ec.u, {}), (0, s.jsx)(el.j, {
       compactButton: a
      }), (0, s.jsx)(eo.f, {
       isCompact: a
      })]
     })
    })
   },
   import: el.j,
   "recorder-header": eo.f,
   "conversation-actions": function() {
    let {
     containerRef: e,
     contentRef: t,
     isCompact: a
    } = N();
    return (0, s.jsx)("div", {
     ref: e,
     className: "min-w-0 flex justify-end",
     children: (0, s.jsxs)("div", {
      ref: t,
      className: "flex items-center gap-2",
      children: [(0, s.jsx)(en, {
       isCompact: a
      }), !a && (0, s.jsx)(G, {})]
     })
    })
   },
   "recording-conversation-actions": function() {
    let {
     containerRef: e,
     contentRef: t,
     isCompact: a
    } = N(), i = (0, z.y)(ed.Y);
    return i ? (0, s.jsx)("div", {
     ref: e,
     className: "min-w-0 flex justify-end",
     children: (0, s.jsx)("div", {
      ref: t,
      className: "flex items-center gap-2",
      children: (0, s.jsx)(en, {
       otid: i,
       isCompact: a
      })
     })
    }) : null
   },
   "recording-present-menu": function() {
    let e = (0, z.y)(ed.Y);
    return e ? (0, s.jsx)(eC, {
     otid: e
    }) : null
   },
   "living-page-actions": sy,
   "live-viewers": function() {
    let {
     otid: e
    } = (0, h.useParams)();
    return e ? (0, s.jsx)(ep.f, {
     otid: e
    }) : null
   },
   "recording-live-viewers": function() {
    let e = (0, z.y)(ed.Y),
     {
      data: t
     } = (0, m.f)((0, eu.G)()),
     a = t?.userid;
    return e ? (0, s.jsx)(ep.f, {
     otid: e,
     excludedUserId: a
    }) : null
   },
   "transcript-more-options": function() {
    let [e, t] = (0, _.useState)(!1), {
     otid: a
    } = (0, h.useParams)(), {
     data: i
    } = (0, L.f)({
     otid: a
    }), {
     isDesktop: r
    } = (0, E.z)(), {
     buttonSurfaceClass: l,
     chipSizeClass: d
    } = (0, I.f)(), {
     workspace: p
    } = (0, ea.f)(), u = (0, z.y)(O.f), m = (0, x.r)("global-header"), f = p?.timecode_enabled === !0;
    return i ? (0, s.jsxs)("div", {
     children: [(0, s.jsxs)(n.G, {
      open: e,
      onOpenChange: t,
      children: [(0, s.jsx)(n.X, {
       asChild: !0,
       children: u ? (0, s.jsx)(k.f, {
        variant: "tertiary",
        "aria-label": m("transcript_more_options.more_options"),
        "data-testid": "transcript-more-options-button",
        className: (0, C.P)("[-webkit-app-region:no-drag]", d, l, "text-button-ghost-text"),
        children: (0, s.jsx)(eU.f, {
         size: 20
        })
       }) : (0, s.jsx)(o.f, {
        type: "button",
        size: r ? "sm" : "lg",
        variant: "ghost",
        shape: r ? "square" : "circle",
        "aria-label": m("transcript_more_options.more_options"),
        "data-testid": "transcript-more-options-button",
        className: (0, C.P)("[-webkit-app-region:no-drag] !rounded-lg before:!rounded-lg", d, l),
        children: (0, s.jsx)(c.f, {
         size: 36
        })
       })
      }), (0, s.jsx)(n.t, {
       children: (0, s.jsxs)(n.L, {
        align: "end",
        sideOffset: 8,
        itemFontWeight: "normal",
        className: (0, C.P)("z-[9999] w-[280px]", "max-h-[calc(100dvh-32px)]", "overflow-y-auto overscroll-contain otter-scrollbar", "[&_[role=menuitem]]:!h-[35px]", "[&_[role=menuitem]]:mx-1.5", "[&_[data-testid=dropdown-menu-separator]]:my-1.5"),
        children: [(0, s.jsx)(ay, {
         otid: a
        }), (0, s.jsx)(a3, {
         onCloseMenu: () => t(!1)
        }), (0, s.jsx)(st, {
         otid: a
        }), (0, s.jsx)(n.U, {}), (0, s.jsx)(aE, {
         speech: i
        }), (0, s.jsx)(sc, {
         otid: a
        }), (0, s.jsx)(ab, {
         otid: a
        }), (0, s.jsx)(n.U, {}), (0, s.jsx)(aD, {
         speech: i
        }), (0, s.jsx)(su, {
         otid: a
        }), (0, s.jsx)(am, {
         otid: a
        }), (0, s.jsx)(sb, {
         otid: a
        }), f ? (0, s.jsxs)(s.Fragment, {
         children: [(0, s.jsx)(n.U, {}), (0, s.jsx)(ax, {
          otid: a
         }), (0, s.jsx)(sh, {
          otid: a
         }), (0, s.jsx)(s_, {
          otid: a
         })]
        }) : null, (0, s.jsx)(n.U, {}), (0, s.jsx)(a8, {}), (0, s.jsx)(n.U, {}), (0, s.jsx)(a6, {
         otid: a
        }), (0, s.jsx)(n.U, {}), (0, s.jsx)(aL, {
         otid: a
        })]
       })
      })]
     }), (0, s.jsx)(tH.f, {}), (0, s.jsx)(tK, {}), (0, s.jsx)(at, {}), (0, s.jsx)(ar, {}), (0, s.jsx)(tX, {
      otid: a
     })]
    }) : null
   },
   "page-title": function() {
    let e = (0, h.usePathname)().split("/").filter(Boolean)[0],
     t = (0, x.r)("settings"),
     a = "";
    return e === er.H.SETTINGS_GENERAL.slice(1) && (a = t("accountSettings")), (0, s.jsx)("h1", {
     className: "flex items-center text-md font-semibold whitespace-nowrap",
     children: a
    })
   },
   "notification-bell": eE.F,
   "invite-teammates-button": function() {
    let e = (0, x.r)("global-header"),
     {
      showModal: t
     } = (0, q.i)("InviteTeammates"),
     {
      isDesktop: a
     } = (0, E.z)(),
     {
      workspace: i,
      adminStatus: n
     } = (0, ea.f)(),
     r = n?.isAdmin || i?.invite_permission !== "admin";
    return i && r ? (0, s.jsx)(W.f, {
     variant: "outlineNeutral",
     version: "legacy",
     onClick: () => t("InviteTeammates"),
     className: (0, C.P)("[-webkit-app-region:no-drag]", a ? "" : "m-2"),
     children: e("invite")
    }) : null
   },
   "new-channel-button": function() {
    let e = (0, x.r)("global-header"),
     {
      showModal: t
     } = (0, q.i)(eM.d);
    return (0, s.jsx)(W.f, {
     variant: "outlinePrimary",
     iconStart: (0, s.jsx)(eP.f, {
      size: 20,
      className: "text-primary"
     }),
     onClick: () => {
      (0, eT.y)(), t()
     },
     className: "text-primary [-webkit-app-region:no-drag]",
     "data-testid": "new-channel-button",
     children: e("newChannel")
    })
   },
   "new-message-button": function() {
    let e = (0, x.r)("global-header"),
     {
      showModal: t
     } = (0, q.i)(eL.T);
    return (0, s.jsx)(W.f, {
     variant: "outlinePrimary",
     iconStart: (0, s.jsx)(eP.f, {
      size: 20,
      className: "text-primary"
     }),
     onClick: () => t(),
     className: "text-primary [-webkit-app-region:no-drag]",
     "data-testid": "new-message-button",
     children: e("newMessage")
    })
   },
   "new-folder-button": function() {
    let e = (0, x.r)("folder.list"),
     {
      showModal: t
     } = (0, q.i)(e$.CREATE_FOLDER_MODAL_KEY);
    return (0, s.jsxs)(W.f, {
     variant: "outlinePrimary",
     size: "md",
     onClick: () => t(),
     "data-testid": "new-folder-button",
     className: "!text-primary",
     children: [(0, s.jsx)(eP.f, {
      className: "w-5 h-5"
     }), e("new_folder_button")]
    })
   },
   "folder-detail-options-menu": function() {
    let e = Number((0, h.useParams)().id),
     [t, a] = (0, _.useState)(!1),
     N = (0, x.r)("folder"),
     k = (0, h.useRouter)(),
     C = (0, f.d)(),
     {
      data: S
     } = (0, m.f)((0, g.f)()),
     E = S?.folders.find(t => t.id === e),
     I = (0, u.f)({
      mutationFn: async ({
       folderId: e
      }) => (await (0, b.Py)({
       query: {
        userid: String(j.x.userid),
        folder_id: String(e)
       },
       throwOnError: !0
      })).data,
      onMutate: ({
       folderId: e
      }) => {
       C.setQueryData((0, g.f)().queryKey, t => t ? {
        ...t,
        folders: t.folders.filter(t => t.id !== e)
       } : t)
      },
      onSettled: (e, t, a) => {
       C.invalidateQueries({
        queryKey: (0, g.f)().queryKey
       }), C.invalidateQueries({
        queryKey: (0, v.f)(a.folderId).queryKey
       })
      }
     }),
     z = async () => {
      if (a(!1), !E || null === await (0, w.f)({
        currentName: E.folder_name,
        folderId: e
       })) return
     }, O = async () => {
      if ((a(!1), E) && await (0, y.f)({
        title: N("delete_modal_title"),
        message: N("delete_modal_message", {
         folderName: E.folder_name
        }),
        danger: !0,
        confirmText: N("delete_confirm_button"),
        cancelText: N("delete_cancel_button"),
        "data-testid": "delete-folder-confirm-modal"
       })) try {
       await I.mutateAsync({
        folderId: e
       }), (0, i.a)((0, s.jsx)(r.e, {
        description: N("delete_success", {
         folderName: E.folder_name
        })
       }), {
        duration: 3e3
       }), k.push("/folder")
      } catch (e) {
       (0, i.a)((0, s.jsx)(r.F, {
        description: e instanceof Error ? e.message : N("delete_error")
       }), {
        duration: 2e3
       })
      }
     };
    return E ? (0, s.jsxs)(n.G, {
     open: t,
     onOpenChange: a,
     children: [(0, s.jsx)(l.f, {
      caption: N("options_tooltip"),
      side: "bottom",
      children: (0, s.jsx)(n.X, {
       asChild: !0,
       children: (0, s.jsx)(o.f, {
        variant: "ghost",
        "data-testid": "folder-detail-options-menu-trigger",
        className: "[-webkit-app-region:no-drag]",
        children: (0, s.jsx)(c.f, {
         size: 32
        })
       })
      })
     }), (0, s.jsx)(n.t, {
      children: (0, s.jsxs)(n.L, {
       align: "end",
       className: "min-w-[180px] z-50",
       "data-testid": "folder-detail-options-menu-content",
       children: [(0, s.jsx)(n.r, {
        appendStart: (0, s.jsx)(d.f, {
         className: "w-4 h-4"
        }),
        onClick: z,
        "data-testid": "folder-detail-rename-option",
        children: N("rename_option")
       }), (0, s.jsx)(n.r, {
        appendStart: (0, s.jsx)(p.f, {
         className: "w-4 h-4 text-palette-red-700"
        }),
        onClick: O,
        "data-testid": "folder-detail-delete-option",
        className: "text-palette-red-700",
        children: N("delete_option")
       })]
      })
     })]
    }) : null
   },
   "sidebar-toggle": eq.f,
   "otter-chat-actions": function() {
    let e = (0, x.r)("otter-chat"),
     {
      isDesktop: t
     } = (0, E.z)(),
     a = (0, Z.I)(t),
     i = (0, z.y)(eD.U);
    if (!a || !i) return null;
    let n = i.isFullscreen;
    return (0, s.jsxs)("div", {
     className: "flex items-center gap-2",
     children: [(0, s.jsx)(l.f, {
      caption: e("nav.newChat"),
      children: (0, s.jsx)(o.f, {
       disabled: !i.hasActiveChatSession,
       size: "md",
       variant: "ghost",
       shape: "square",
       "aria-label": "New chat",
       className: "w-8 h-8 rounded-lg",
       onClick: i.onNewChat,
       children: (0, s.jsx)(eO.f, {
        size: 20
       })
      })
     }), (0, s.jsx)(l.f, {
      caption: e(n ? "nav.collapse" : "nav.expand"),
      children: (0, s.jsx)(o.f, {
       size: "md",
       variant: "ghost",
       shape: "square",
       disabled: i.fullscreenDisabled,
       "aria-label": n ? "Minimize chat" : "Maximize chat",
       className: "w-8 h-8 rounded-lg",
       onClick: i.onToggleFullscreen,
       children: n ? (0, s.jsx)(ez.f, {
        size: 20
       }) : (0, s.jsx)(eI.f, {
        size: 20
       })
      })
     })]
    })
   }
  },
  sN = eS.S - 1,
  sk = {
   ...Object.fromEntries([
    [sj, {
     left: [{
      component: "nav-toggle",
      maxWidth: sN
     }, {
      component: "advanced-search"
     }],
     right: [{
      component: "recording-controls"
     }, {
      component: "sidebar-toggle"
     }]
    }],
    [
     ["folder"], {
      left: [{
       component: "nav-toggle",
       maxWidth: sN
      }, {
       component: "advanced-search"
      }],
      right: [{
       component: "new-folder-button"
      }, {
       component: "sidebar-toggle"
      }]
     }
    ],
    [
     ["folder-detail"], {
      left: [{
       component: "nav-toggle",
       maxWidth: sN
      }, {
       component: "advanced-search"
      }],
      right: [{
       component: "recording-controls"
      }, {
       component: "folder-detail-options-menu"
      }]
     }
    ],
    [
     ["group-channel"], {
      left: [{
       component: "nav-toggle",
       maxWidth: sN
      }, {
       component: "advanced-search"
      }],
      right: [{
       component: "recording-controls"
      }, {
       component: "sidebar-toggle"
      }]
     }
    ],
    [
     ["u", "mt"], {
      left: [{
       component: "nav-toggle",
       maxWidth: sN
      }, {
       component: "advanced-search"
      }],
      right: [{
       component: "live-viewers"
      }, {
       component: "conversation-actions"
      }, {
       component: "transcript-more-options"
      }, {
       component: "sidebar-toggle"
      }]
     }
    ],
    [
     ["pages"], {
      left: [{
       component: "nav-toggle",
       maxWidth: sN
      }, {
       component: "advanced-search"
      }],
      right: [{
       component: "living-page-actions"
      }]
     }
    ],
    [
     ["setting"], {
      left: [{
       component: "nav-toggle",
       maxWidth: sN
      }, {
       component: "page-title"
      }]
     }
    ],
    [
     ["manage-team"], {
      left: [{
       component: "nav-toggle",
       maxWidth: sN
      }, {
       component: "advanced-search"
      }],
      right: [{
       component: "invite-teammates-button"
      }]
     }
    ],
    [
     ["group"], {
      left: [{
       component: "nav-toggle",
       maxWidth: sN
      }, {
       component: "advanced-search"
      }],
      right: [{
       component: "new-channel-button"
      }, {
       component: "sidebar-toggle"
      }]
     }
    ],
    [
     ["direct-messages"], {
      left: [{
       component: "nav-toggle",
       maxWidth: sN
      }, {
       component: "advanced-search"
      }],
      right: [{
       component: "new-message-button"
      }, {
       component: "sidebar-toggle"
      }]
     }
    ],
    [
     ["suggested-channels"], {
      left: [{
       component: "nav-toggle",
       maxWidth: sN
      }, {
       component: "advanced-search"
      }],
      right: [{
       component: "sidebar-toggle"
      }]
     }
    ],
    [
     ["recording"], {
      left: [{
       component: "nav-toggle",
       maxWidth: sN
      }, {
       component: "advanced-search"
      }],
      right: [{
       component: "recording-live-viewers"
      }, {
       component: "recording-present-menu"
      }, {
       component: "recording-conversation-actions"
      }, {
       component: "sidebar-toggle"
      }]
     }
    ],
    [
     ["otter-chat"], {
      left: [{
       component: "nav-toggle",
       maxWidth: sN
      }, {
       component: "advanced-search"
      }],
      right: [{
       component: "sidebar-toggle"
      }]
     }
    ],
    [
     ["view"], {
      left: [{
       component: "nav-toggle",
       maxWidth: sN
      }, {
       component: "advanced-search"
      }],
      right: [{
       component: "sidebar-toggle"
      }]
     }
    ]
   ].flatMap(([e, t]) => e.map(e => [e, t]))),
   "*": {
    left: [{
     component: "nav-toggle",
     maxWidth: sN
    }, {
     component: "advanced-search"
    }]
   }
  };
 e.s(["X", 0, sw, "a", 0, sk], 561773)
}, 228975, e => {
 "use strict";
 e.s(["d", () => R, "M", () => K], 228975);
 var t = e.i(888009),
  a = e.i(453484),
  s = e.i(197384),
  i = e.i(620368),
  n = e.i(701746),
  r = e.i(899824),
  o = e.i(832531),
  l = e.i(824504),
  c = e.i(592116),
  d = e.i(146524),
  p = e.i(469171),
  u = e.i(960135),
  m = e.i(730266);
 e.i(231143);
 var f = e.i(711286),
  h = e.i(269079),
  x = e.i(545250),
  _ = e.i(122895),
  g = e.i(1396),
  b = e.i(328509),
  v = e.i(316057),
  j = e.i(341331),
  y = e.i(475999),
  w = e.i(674609),
  N = e.i(29246),
  k = e.i(491969),
  C = e.i(346172),
  S = e.i(404773),
  E = e.i(472293),
  I = e.i(491482),
  z = e.i(376217),
  O = e.i(437086),
  D = e.i(292784),
  F = e.i(158299),
  P = e.i(421756),
  M = e.i(538627),
  T = e.i(812632);
 let $ = /^[A-Za-z0-9 ]+$/;

 function L(e) {
  let a = (0, c.r)("left-nav.channels.createChannel"),
   {
    data: s
   } = (0, o.f)((0, F.f)()),
   l = (0, O.useRouter)(),
   p = (0, z.d)(),
   {
    onClose: u
   } = e,
   [m, f] = (0, d.useState)("public"),
   [h, x] = (0, d.useState)(""),
   [_, g] = (0, d.useState)([]),
   [L, q] = (0, d.useState)([]),
   [U, A] = (0, d.useState)(null),
   R = (0, P.f)(),
   {
    isPublicChannelsBlocked: K,
    isPrivateChannelsBlocked: H
   } = (0, b.f)(),
   {
    workspace: G,
    adminStatus: W
   } = (0, M.f)(),
   B = !W?.isAdmin && G?.settings?.block_public_channel_creation_by_non_admin_member;
  (0, d.useEffect)(() => {
   (B || K) && f("private")
  }, [B, K]);
  let V = (0, d.useMemo)(() => G?.members?.filter(e => {
    if (e.member_email === s?.user?.email) return !1;
    if (G?.settings?.share_to_domain_only) {
     var t = e.member_email;
     for (let e of G?.domains?.map(e => e.domain) ?? [])
      if (t.endsWith(e)) return !0;
     return !1
    }
    return !0
   }) ?? [], [G, s?.user?.email]),
   Q = (0, I.f)({
    mutationFn: async () => {
     let e = await E.nx({
      body: {
       group_name: h,
       discoverability: "public" === m ? "workspace" : "private",
       members: _.join(",") || ""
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
     }), (0, D.l)(p);
     let t = new URL(`/group/${e.group.id}`, window.location.origin);
     l.replace(t.toString())
    },
    onError: e => {
     (0, v.a)((0, t.jsx)(k.F, {
      description: e.message ?? "Failed to create Channel",
      showCloseIcon: !0
     }))
    }
   }),
   Y = (0, d.useMemo)(() => {
    let e = [];
    return K || B || e.push({
     value: "public",
     label: (0, t.jsxs)("div", {
      className: "flex flex-row gap-2",
      children: [(0, t.jsx)(i.f, {
       className: "bg-primary-light text-button-soft-primary-text",
       size: "40px"
      }), (0, t.jsxs)("div", {
       className: "flex flex-col",
       children: [(0, t.jsx)("span", {
        className: "font-semibold text-sm",
        children: a("public")
       }), (0, t.jsx)("span", {
        className: "text-subtle font-regular text-sm",
        children: a("publicDescription")
       })]
      })]
     })
    }), H || e.push({
     value: "private",
     label: (0, t.jsxs)("div", {
      className: "flex flex-row gap-2",
      children: [(0, t.jsx)(n.f, {
       className: "bg-primary-light text-button-soft-primary-text",
       size: "40px"
      }), (0, t.jsxs)("div", {
       className: "flex flex-col",
       children: [(0, t.jsx)("span", {
        className: "font-semibold text-sm",
        children: a("private")
       }), (0, t.jsx)("span", {
        className: "text-subtle font-regular text-sm",
        children: a("privateDescription")
       })]
      })]
     })
    }), e
   }, [K, H, B]);
  return (0, t.jsx)("div", {
   children: (0, t.jsx)(w.f, {
    onOpenChange: u,
    title: a("title"),
    description: a("description"),
    className: "p-4 w-full max-w-[650px] rounded-md",
    "data-testid": "create-channel",
    Footer: (0, t.jsxs)(t.Fragment, {
     children: [(0, t.jsx)(j.f, {
      "data-testid": "create-channel-cancel-button",
      variant: "outlineNeutral",
      version: "legacy",
      onClick: () => {
       x(""), u()
      },
      children: a("cancel")
     }), (0, t.jsx)(j.f, {
      disabled: 0 === h.length || L.length > 0 || !!U || 0 === Y.length,
      variant: "primary",
      "data-testid": "create-channel-create-button",
      onClick: () => {
       Q.mutate(), x(""), u()
      },
      children: a("createButton")
     })]
    }),
    children: (0, t.jsxs)(y.d, {
     className: "flex flex-col gap-2 px-6",
     children: [(0, t.jsx)("span", {
      className: "font-semibold  text-lg",
      children: a("channelName")
     }), (0, t.jsx)(C.o, {
      children: (0, t.jsx)(C.p, {
       placeholder: a("channelNamePlaceholder"),
       "data-testid": "create-channel-name-input",
       ref: R,
       onChange: e => {
        let t;
        e.stopPropagation(), 0 === (t = e.target.value).length && A(null), x(t), t.length > 0 && !$.test(t) ? A(a("channelNameError")) : A(null)
       },
       onKeyDown: T.G,
       value: h
      })
     }), U && (0, t.jsx)("span", {
      className: "text-palette-red-500 text-sm",
      children: U
     }), (0, t.jsx)("span", {
      className: "font-semibold text-lg pt-4",
      children: a("inviteOthers")
     }), (0, t.jsx)(N.f, {
      "data-testid": "create-channel-invite-input",
      autocompleteOptions: V?.map(e => ({
       email: e.member_email,
       name: e.member.name,
       avatarUrl: e.member.avatar_url ?? null
      })),
      selectedEmails: g,
      errors: L,
      setErrors: e => q(e.filter(e => void 0 !== e)),
      customErrorFn: G?.settings?.share_to_domain_only ? (e, t) => {
       if (!V.some(t => t.member_email === e.email)) return {
        message: a("domainError", {
         email: e.email
        }),
        index: t
       }
      } : void 0,
      showFieldMessage: !1
     }), (0, t.jsx)("span", {
      className: "font-semibold text-lg pt-4",
      children: a("visibility")
     }), (0, t.jsx)(S.f, {
      value: m,
      "data-testid": "create-channel-visibility-option",
      options: Y,
      onValueChange: e => f(e)
     }), 0 === Y.length && (0, t.jsx)("span", {
      className: "text-palette-red-500 text-sm",
      children: a("disabledError")
     })]
    })
   })
  })
 }
 var q = e.i(702790),
  U = e.i(776036);

 function A(e) {
  let s = (0, c.r)("left-nav.channels"),
   {
    overlayView: n
   } = e,
   l = (0, p.f)("left_nav_channel_bolding_only"),
   {
    data: d
   } = (0, o.f)((0, U.f)());
  return 0 === (d?.groups ?? []).length ? null : (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)("p", {
    className: "font-semibold text-xs pl-4 py-2",
    "data-testid": "suggested-channels-section",
    children: s("suggested")
   }), d?.groups?.slice(0, 3).map(e => (0, t.jsx)(_.P, {
    "data-testId": e.name?.split(" ").join("-") ?? void 0,
    href: `/group/${e.id}`,
    onClick: () => {
     (0, r.z)("Navigate_Group", {
      GroupID: String(e.id),
      UnreadCount: e.new_unread_msg_count ?? 0,
      LiveStatus: e.has_live_speech ? "live" : "none",
      MemberCount: e.member_count ?? 0,
      IsDirectMessage: "string" == typeof e.dm_name && e.dm_name.length > 0,
      Type: "suggested",
      Privacy: "workspace" === e.discoverability || "globally_public" === e.discoverability ? "public" : "private",
      Screen: "group_list",
      IsGeneral: "General" === e.name
     })
    },
    children: (0, t.jsx)(_.k, {
     "data-testid": e.name?.split(" ").join("-") ?? void 0,
     appendStart: (0, t.jsx)(i.f, {
      strokeWidth: l && e.bolding ? 2 : 1.5,
      className: (0, a.P)(l && "text-subtle")
     }),
     count: !l && e.new_unread_msg_count ? e.new_unread_msg_count : void 0,
     forceExpanded: n,
     className: (0, a.P)(l && e.bolding ? "font-semibold" : "text-subtle"),
     children: e.name
    })
   }, e.id)), (d?.groups?.length ?? 0) > 3 && (0, t.jsx)(q.default, {
    href: "/suggested-channels",
    "data-testid": "view-all-suggested-channels",
    children: (0, t.jsx)(_.k, {
     className: "text-xs font-semibold",
     forceExpanded: n,
     children: s("viewAllSuggested", {
      count: d?.groups?.length ?? 0
     })
    })
   })]
  })
 }
 let R = "createChannel";

 function K(e) {
  let v = (0, c.r)("left-nav.channels"),
   {
    overlayView: j
   } = e,
   [y, w] = (0, d.useState)(null),
   {
    isActive: N,
    showModal: k,
    hideModal: C,
    activeModalKey: S
   } = (0, f.i)(R),
   E = (0, h.$)(),
   [I, z] = (0, l.q)(g.X),
   {
    isPublicChannelsBlocked: O,
    isPrivateChannelsBlocked: D
   } = (0, b.f)(),
   F = (0, p.f)("filtered_channels_left_nav"),
   P = (0, p.f)("list_groups_serializer_optimization_experiment"),
   M = (0, p.f)("list_groups_get_group_list_optimization_experiment"),
   T = (0, p.g)("channel_organization", "treatment"),
   $ = (0, p.f)("left_nav_channel_bolding_only"),
   q = P || M,
   U = (0, u.s)({
    enabled: q
   }),
   K = (0, m.f)({
    enabled: !q
   }),
   {
    data: H
   } = (0, o.f)(U),
   {
    data: G
   } = (0, o.f)(K),
   W = q ? H : G,
   B = W?.groups?.filter(e => e.new_unread_msg_count && !("string" == typeof e?.dm_name && e.dm_name.length > 0)).length ?? 0,
   V = (0, d.useMemo)(() => {
    if (F) {
     if (!W?.groups) return [];
     let e = new Map;
     for (let t of W.groups)
      if (("string" != typeof t.dm_name || !(t.dm_name.length > 0)) && t.name)
       if (e.has(t.name)) {
        let a = e.get(t.name);
        a && new Date(t.latest_message_time) > new Date(a.latest_message_time) && e.set(t.name, t)
       } else e.set(t.name, t);
     return Array.from(e.values()).sort((e, t) => e.name && t.name ? e.name.localeCompare(t.name) : 0)
    }
    return W?.groups?.filter(e => !("string" == typeof e?.dm_name && e.dm_name.length > 0)).sort((e, t) => e.name && t.name ? e.name.localeCompare(t.name) : 0) || []
   }, [F, W?.groups]);
  return D && O ? null : (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)("div", {
    "data-tutorial": "channels-section-tutorial",
    children: (0, t.jsx)(_.T, {
     forceExpanded: j,
     "data-testid": E.isExpanded ? "channels-section" : "channels-section-collapsed",
     className: "overflow-visible",
     Header: j ? (0, t.jsx)(_.t, {
      "data-testid": "section_header_title",
      forceExpanded: !0,
      appendEnd: (0, t.jsxs)("div", {
       className: "flex items-center gap-1",
       children: [(0, t.jsx)(x.K, {
        "data-testid": "create-channel-modal-trigger",
        onClick: () => k()
       }), (0, t.jsx)(x.q, {
        onClick: () => C()
       })]
      }),
      children: v("titleUpper")
     }) : (0, t.jsx)(s.f, {
      caption: v("title"),
      side: "right",
      className: (0, a.P)(E.isExpanded ? "opacity-0" : "opacity-100"),
      children: (0, t.jsx)(_.P, {
       href: "/group",
       onClick: e => {
        if (!E.isExpanded) {
         if (e.preventDefault(), "OverlayMenu" === S && "channels" === I) return void C();
         k("OverlayMenu"), z("channels")
        }
       },
       children: (0, t.jsx)(_.t, {
        isSelected: "channels" === I && "OverlayMenu" === S,
        appendStart: !E.showExpanded && (0, t.jsxs)(t.Fragment, {
         children: [(0, t.jsx)(i.f, {
          size: 24
         }), W?.groups?.some(e => e.new_unread_msg_count) && (0, t.jsx)(x.Z, {})]
        }),
        appendEnd: (0, t.jsx)(x.T, {
         "data-testid": "create-channel-modal-trigger",
         "aria-label": v("createChannel.title"),
         onClick: () => k()
        }),
        "data-testid": "section_header_title",
        count: B,
        children: v("titleUpper")
       })
      })
     }),
     children: (E.showExpanded || j) && (0, t.jsxs)(t.Fragment, {
      children: [V.map(e => {
       if (O && ("workspace" === e.discoverability || "globally_public" === e.discoverability) || D && "private" === e.discoverability) return null;
       let o = !!("favorite_section_id" in e && e.favorite_section_id);
       return (0, t.jsx)(s.f, {
        "data-testid": e.name?.split(" ").join("-").toLocaleLowerCase() ?? void 0,
        caption: e.name ?? "",
        className: (0, a.P)(T && "hidden"),
        side: "right",
        children: (0, t.jsx)(_.P, {
         "data-testid": e.name?.split(" ").join("-").toLocaleLowerCase() ?? void 0,
         href: e.is_public || "globally_public" === e.discoverability ? `/${e.public_name}` : `/group/${e.id}`,
         onClick: () => {
          (0, r.z)("Navigate_Group", {
           GroupID: String(e.id),
           UnreadCount: e.new_unread_msg_count ?? 0,
           LiveStatus: e.has_live_speech ? "live" : "none",
           MemberCount: e.member_count ?? 0,
           IsDirectMessage: "string" == typeof e.dm_name && e.dm_name.length > 0,
           Type: "joined",
           Privacy: "workspace" === e.discoverability || "globally_public" === e.discoverability ? "public" : "private",
           Screen: "group_list",
           IsGeneral: "General" === e.name,
           ...T && {
            IsFavorite: o
           }
          }), C()
         },
         children: (0, t.jsx)(_.k, {
          appendStart: null !== e.discoverability && ("workspace" === e.discoverability || "globally_public" === e.discoverability) ? (0, t.jsx)(i.f, {
           size: 24,
           strokeWidth: $ && e.bolding ? 2 : 1.5,
           className: (0, a.P)($ && "text-subtle")
          }) : (0, t.jsx)(n.f, {
           size: 24,
           strokeWidth: $ && e.bolding ? 2 : 1.5,
           className: (0, a.P)($ && "text-subtle")
          }),
          count: !$ && e.new_unread_msg_count ? e.new_unread_msg_count > 99 ? "99+" : e.new_unread_msg_count : void 0,
          appendEnd: (0, _.M)(y, e.id, "group", o, w, e.has_live_speech, T),
          className: (0, a.P)($ ? e.bolding ? "font-semibold" : "text-subtle" : e.new_unread_msg_count && "font-semibold"),
          "data-testid": "section_item_title",
          forceExpanded: j,
          children: e.name
         }, `${e.id}${y===e.id?"-favorite-menu-expanded":""}`)
        }, e.id)
       }, e.id)
      }), O ? null : (0, t.jsx)(A, {
       overlayView: j
      })]
     })
    })
   }), N && (0, t.jsx)(L, {
    onClose: C
   })]
  })
 }
}, 122895, 982688, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(976601),
  s = e.i(453484),
  i = e.i(555767),
  n = e.i(706816),
  r = e.i(606214),
  o = e.i(824504),
  l = e.i(264545),
  c = e.i(702790),
  d = e.i(437086),
  p = e.i(146524);
 let u = {
   animation: "ping 1s cubic-bezier(0, 0, 0.2, 1) infinite",
   position: "absolute",
   height: "6px",
   width: "6px",
   borderRadius: "9999px",
   backgroundColor: "#CD2A20",
   opacity: .75,
   top: 0,
   left: 0,
   transform: "scale(1)"
  },
  m = `
  @keyframes ping {
    75%, 100% {
      transform: scale(2);
      opacity: 0;
    }
  }
`;

 function f({
  label: e
 }) {
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)("style", {
    children: m
   }), (0, t.jsxs)("span", {
    className: "text-negative px-1 h-4 flex gap-1 items-center justify-center font-semibold rounded-sm text-xs",
    children: [(0, t.jsxs)("span", {
     className: "relative flex h-1.5 w-1.5",
     children: [(0, t.jsx)("span", {
      style: u
     }), (0, t.jsx)("span", {
      className: "relative inline-flex rounded-full h-1.5 w-1.5 bg-negative"
     })]
    }), e]
   })]
  })
 }
 e.s(["f", 0, f], 982688);
 var h = e.i(778733),
  x = e.i(269079),
  _ = e.i(545250);
 let g = (0, r.g)(!0);

 function b(e) {
  let r = (0, p.useRef)(null),
   {
    count: o,
    className: l,
    children: c,
    appendStart: d,
    hoverAppendEnd: u,
    isSelected: m,
    forceExpanded: f,
    boldWhenActive: h = !0,
    "data-testid": g = "new-section-row",
    ...b
   } = e,
   v = g.split(" ").join("-").toLocaleLowerCase(),
   j = e.appendEnd || o && (0, t.jsx)(a.f, {
    size: "sm",
    variant: "primary",
    children: (0, t.jsx)("span", {
     className: "text-center min-w-[7px]",
     children: o
    })
   }),
   [y, w] = (0, p.useState)(!1),
   {
    isDesktop: N
   } = (0, n.z)(),
   {
    showExpanded: k
   } = (0, x.$)(),
   C = u && (y || m) ? (0, t.jsxs)("div", {
    className: "flex flex-row items-center justify-center gap-1",
    children: [j, " ", u]
   }) : j && (0, t.jsx)("div", {
    className: "flex flex-row",
    children: j
   }),
   S = (0, p.useContext)(_.M),
   E = (0, s.P)("p-2 font-regular h-9 rounded-full hover:bg-default-hover bg-inherit mx-0 first:mt-0 last:mb-0", k || f ? "gap-2" : "flex justify-center align-items gap-0 w-8 p-0 w-[40px]", l, (S || m) && "!bg-palette-blue-100 hover:bg-palette-blue-100 text-palette-blue-800", (S || m) && h && "font-semibold", (S || m) && N && "!bg-default text-palette-blue-800 shadow-sm hover:shadow-md");
  return (0, t.jsx)(i.E, {
   "data-testid": "new-section-row" === v ? v : `${v}-row`,
   tabIndex: -1,
   ref: r,
   "data-label": "NewSectionRow",
   ...b,
   className: E,
   appendStart: d && (0, t.jsx)("div", {
    className: "w-6 h-6 flex justify-center text-lg shrink-0 items-center",
    children: d
   }),
   appendEnd: (k || f) && C,
   onMouseEnter: () => w(!0),
   onMouseLeave: () => w(!1),
   onFocus: () => w(!0),
   onBlur: e => {
    r.current?.contains(e.relatedTarget) || w(!1)
   },
   children: (k || f) && c
  })
 }

 function v({
  className: e,
  children: a,
  Header: n,
  forceExpanded: r,
  "data-testid": l = "new-section"
 }) {
  let c = (0, o.y)(g),
   {
    showExpanded: d
   } = (0, x.$)();
  return (0, t.jsxs)(i.D, {
   className: (0, s.P)("flex flex-col border-none bg-inherit mt-4 gap-1", d ? "mt-4" : "mt-0", e),
   "data-label": "NewSection",
   "data-testid": l.toLocaleLowerCase(),
   children: [n, (c || r) && a]
  })
 }
 let j = (0, p.forwardRef)(({
  children: e,
  href: a,
  "data-testId": s,
  ...i
 }, n) => {
  let r = (0, d.usePathname)(),
   o = s ? `${s.split(" ").join("-").toLocaleLowerCase()}-link` : "new-section-link";
  return (0, t.jsx)(c.default, {
   "data-testid": o,
   prefetch: !1,
   ...i,
   ref: n,
   href: a,
   className: "rounded-full",
   children: (0, t.jsx)(_.M.Provider, {
    value: r === a,
    children: e
   })
  })
 });
 e.s(["T", 0, function(e) {
  return (0, t.jsx)(l.f, {
   atoms: [g],
   children: (0, t.jsx)(v, {
    ...e
   })
  })
 }, "t", 0, function({
  children: e,
  appendStart: i,
  appendEnd: n,
  count: r,
  disableHoverBg: l,
  isEmpty: c = !1,
  ...d
 }) {
  let {
   forceExpanded: u,
   menuButtonProps: m
  } = d, f = (0, x.$)(), [v, j] = (0, o.q)(g), y = !c && v, w = (0, o.y)(_.a) || y, N = r ? (0, t.jsx)(a.f, {
   size: "sm",
   variant: "primary",
   children: (0, t.jsx)("span", {
    className: "text-center min-w-[7px]",
    children: r
   })
  }) : null;
  return (0, p.useEffect)(() => {
   let t = (0, h.k)(`${e}-left-nav-bar-toggle`, !0, !0) ?? !0;
   j(!c && t)
  }, []), (0, t.jsx)(b, {
   className: (0, s.P)("font-semibold text-xs", u && "hover:bg-transparent", l && "cursor-default hover:!bg-transparent"),
   "data-label": "NewSectionHeader",
   tabIndex: -1,
   "data-testid": e.toLocaleLowerCase(),
   appendStart: f.showExpanded ? (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)(_.S, {
     isOpen: y,
     disabled: c,
     toggleIsOpen: () => {
      j(!v), (0, h.O)(`${e}-left-nav-bar-toggle`, v ? "false" : "true", !0, !0)
     },
     "aria-label": c ? `No ${e.toLowerCase()}` : `${y?"Collapse":"Expand"} ${e.toLowerCase()} list`,
     ...m
    }), i]
   }) : i,
   appendEnd: N && n ? (0, t.jsxs)("div", {
    className: "grid items-center justify-items-end",
    children: [(0, t.jsx)("div", {
     "aria-hidden": w,
     className: (0, s.P)("col-start-1 row-start-1 transition-all duration-300", w ? "opacity-0 scale-75 pointer-events-none" : "opacity-100 scale-100"),
     children: N
    }), (0, t.jsx)("div", {
     "aria-hidden": !w,
     className: (0, s.P)("col-start-1 row-start-1 transition-all duration-300", w ? "opacity-100 scale-100" : "opacity-0 scale-75 pointer-events-none"),
     children: n
    })]
   }) : N ?? n,
   ...d,
   children: e
  })
 }, "P", 0, j, "k", 0, b, "M", 0, function(e, a, s, i, n, r, o) {
  return o && e === a || r ? (0, t.jsx)("div", {
   className: "flex items-center gap-1",
   children: r && (0, t.jsx)(f, {
    label: "LIVE"
   })
  }) : null
 }], 122895)
}, 1396, 711726, 316073, 694555, e => {
 "use strict";
 e.s(["b", () => em, "X", () => ed], 1396), e.s(["T", () => L, "U", () => q], 711726), e.s(["f", () => ee], 316073), e.s(["CREATE_FOLDER_MODAL_KEY", () => er, "CreateFolderModalOwner", () => eo, "NewFolderSection", () => el], 694555);
 var t = e.i(888009),
  a = e.i(743443),
  s = e.i(762787),
  i = e.i(706816),
  n = e.i(606214),
  r = e.i(824504);
 e.i(231143);
 var o = e.i(711286),
  l = e.i(228975),
  c = e.i(273289),
  d = e.i(453484),
  p = e.i(197384),
  u = e.i(223900),
  u = u,
  m = e.i(899824),
  f = e.i(832531),
  h = e.i(592116),
  x = e.i(146524),
  _ = e.i(469171),
  g = e.i(197842),
  b = e.i(960135),
  v = e.i(730266),
  j = e.i(998028),
  y = e.i(269079),
  w = e.i(545250);

 function N(e) {
  let {
   title: a,
   description: s,
   "data-testid": i
  } = e;
  return (0, t.jsxs)("div", {
   "data-testid": i,
   className: "flex flex-col items-center text-center px-4 py-8",
   children: [(0, t.jsx)("p", {
    className: "font-semibold text-palette-gray-950 text-sm mb-1",
    children: a
   }), (0, t.jsx)("p", {
    className: "text-palette-gray-600 text-center text-xs",
    children: s
   })]
  })
 }
 var k = e.i(122895),
  C = e.i(475999),
  S = e.i(674609),
  E = e.i(45994),
  I = e.i(346172),
  z = e.i(640757),
  O = e.i(376217),
  D = e.i(816903),
  F = e.i(32121),
  P = e.i(421756),
  M = e.i(143859),
  T = e.i(812632);

 function $(e) {
  let a = (0, h.r)("left-nav.directMessages.createDM"),
   s = (0, h.r)("recording.adhoc_recording"),
   {
    onClose: i,
    contacts: n
   } = e,
   l = (0, O.d)(),
   [u, _] = (0, x.useState)(""),
   g = (0, P.f)(),
   b = (0, r.F)(M.c),
   v = (0, o.C)(),
   {
    isManualRecordingBlocked: y,
    requestRecordingConfirmation: w
   } = (0, j.f)(),
   N = (0, x.useMemo)(() => (0, D.validate)(u), [u]),
   {
    data: k
   } = (0, f.f)((0, F.f)()),
   $ = "" === u ? n : n.filter(e => e.email.toLowerCase().includes(u.toLowerCase()));
  async function L(e, t) {
   return !!await w() && (b({
    emails: [e],
    type: "dm",
    name: t,
    currentMeetingPresent: (k?.calendar_meetings?.length ?? 0) > 0
   }), v.showModal("recordInShared"), l.invalidateQueries({
    queryKey: ["channels"]
   }), l.invalidateQueries({
    queryKey: ["channels_optimized_serializer"]
   }), !0)
  }
  return (0, t.jsx)(S.f, {
   onOpenChange: () => {
    i(), (0, m.z)("General_ButtonAction", {
     UIElementID: "allContactsClose",
     UIInteractionType: "secondaryActivate",
     Screen: "navBar"
    })
   },
   title: a("title"),
   className: "max-h-[50vh]",
   size: "sm",
   "data-testid": "create-dm",
   children: (0, t.jsxs)(C.d, {
    className: "px-4 gap-3 flex flex-col overflow-y-auto",
    children: [(0, t.jsxs)(I.o, {
     border: !1,
     size: "lg",
     children: [(0, t.jsx)(I.p, {
      placeholder: a("emailPlaceholder"),
      ref: g,
      onChange: e => {
       e.stopPropagation(), _(e.target.value)
      },
      onKeyDown: T.G,
      "data-testid": "create-dm-email-input",
      value: u,
      className: (0, d.P)(N || "" === u ? "border-primary-strong border-[1px]" : "border-negative-strong border-[1px]")
     }), (0, t.jsx)(I.U, {
      end: "end",
      children: (0, t.jsx)(p.f, {
       caption: a("recordAndShare"),
       side: "bottom",
       "data-testid": "record-and-share",
       children: (0, t.jsx)(E.f, {
        disabled: !N || y,
        variant: "softPrimary",
        size: "md",
        title: y ? s("manual_recording_disabled_tooltip") : void 0,
        onClick: async () => {
         await L(u.trim(), u.trim()) && (0, m.z)("General_ButtonAction", {
          UIElementID: u.trim() && n.filter(e => e.email.toLowerCase().includes(u.trim().toLowerCase())) ? "allContactsRecord" : "allContactsRecordAndShareToNewContact",
          UIInteractionType: "primaryActivate",
          ContactsEmails: [u.trim()]
         })
        },
        "data-testid": "create-dm-create-button",
        children: (0, t.jsx)(z.f, {})
       })
      })
     })]
    }), (0, t.jsx)(C.t, {
     children: $.length > 0 || "" === u ? $.map(e => (0, t.jsxs)("button", {
      type: "button",
      onClick: async () => {
       await L(e.email, `${e.first_name} ${e.last_name}`) && (0, m.z)("General_ButtonAction", {
        UIElementID: "allContactsRecord",
        UIInteractionType: "primaryActivate",
        ContactsEmails: [e.email]
       })
      },
      onKeyDown: async t => {
       (0, T.G)(t), "Enter" !== t.key && " " !== t.key || await L(e.email, `${e.first_name} ${e.last_name}`) && (0, m.z)("General_ButtonAction", {
        UIElementID: "allContactsRecord",
        UIInteractionType: "primaryActivate",
        Screen: "navBar",
        ContactsEmails: [e.email]
       })
      },
      className: "p-2 w-full justify-between flex hover:bg-default-hover items-center cursor-pointer group",
      children: [(0, t.jsxs)("div", {
       className: "flex flex-row gap-4",
       children: [(0, t.jsx)(c.E, {
        name: e.first_name || e.last_name ? `${e?.first_name} ${e?.last_name}` : `${e.email}`,
        imageUrl: e?.avatar_url,
        className: "flex-none",
        size: "xl"
       }), (0, t.jsxs)("div", {
        className: "flex flex-col items-start",
        children: [(0, t.jsx)("span", {
         className: "font-semibold truncate",
         children: e.first_name || e.last_name ? `${e?.first_name} ${e?.last_name}` : `${e.email}`
        }), (0, t.jsx)("span", {
         className: "text-sm text-subtle",
         children: e?.email
        })]
       })]
      }), (0, t.jsx)(z.f, {
       className: "group-hover:text-palette-blue-700"
      })]
     }, e.id)) : (0, t.jsxs)("div", {
      className: "p-2 text-center flex flex-col",
      children: [!N && (0, t.jsx)("span", {
       children: a("notValidEmail")
      }), (0, t.jsx)("span", {
       className: "font-semibold",
       children: u
      })]
     })
    })]
   })
  })
 }
 let L = "createDM";

 function q(e) {
  let a = (0, h.r)("left-nav.directMessages"),
   s = (0, h.r)("channels.list"),
   {
    overlayView: i
   } = e,
   {
    isActive: n,
    showModal: l,
    hideModal: C,
    activeModalKey: S
   } = (0, o.i)(L),
   E = (0, y.$)(),
   [I, z] = (0, r.q)(ed),
   O = (0, _.g)("left_nav_channel_bolding_only", "enabled"),
   D = (0, _.g)("list_groups_serializer_optimization_experiment", "enabled"),
   F = (0, _.g)("list_groups_get_group_list_optimization_experiment", "enabled"),
   P = D || F,
   M = (0, b.s)({
    enabled: P
   }),
   T = (0, v.f)({
    enabled: !P
   }),
   {
    data: q,
    isSuccess: U
   } = (0, f.f)(M),
   {
    data: A,
    isSuccess: R
   } = (0, f.f)(T),
   K = P ? q : A,
   {
    data: H
   } = (0, f.f)((0, g.f)()),
   {
    isManualRecordingBlocked: G
   } = (0, j.f)(),
   [W, B] = (0, x.useState)(null),
   V = (0, _.g)("channel_organization", "treatment"),
   Q = (0, _.g)("dm_deprecation_rollout", "enabled"),
   Y = (0, _.J)(),
   Z = K?.groups?.filter(e => e.is_dm_visible && 2 === e.member_count),
   J = Z?.filter(e => e.new_unread_msg_count).length ?? 0,
   X = (P ? U : R) && (Z?.length ?? 0) === 0,
   ee = i && X,
   et = (E.showExpanded || i) && !ee;
  return Y || Q ? null : (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsxs)(k.T, {
    forceExpanded: i,
    "data-testid": E.isExpanded ? "dms-section" : "dms-section-collapsed",
    className: "overflow-visible",
    Header: i ? (0, t.jsx)(k.t, {
     "data-testid": "direct-messages",
     forceExpanded: !0,
     isEmpty: X,
     appendEnd: (0, t.jsx)("div", {
      className: "flex items-center gap-1",
      children: (0, t.jsxs)(t.Fragment, {
       children: [(0, t.jsx)(w.K, {
        "data-testid": "create-dm-modal-trigger",
        onClick: () => {
         l()
        },
        disabled: G,
        tooltipCaption: G ? a("manualRecordingDisabled") : void 0,
        tooltipSide: "bottom",
        tooltipDisabled: !G
       }), (0, t.jsx)(w.q, {
        onClick: () => C()
       })]
      })
     }),
     children: a("titleUpper")
    }) : (0, t.jsx)(p.f, {
     caption: a("title"),
     "data-testid": "direct-messages",
     side: "right",
     className: (0, d.P)(E.isExpanded ? "opacity-0" : "opacity-100"),
     children: (0, t.jsx)(k.P, {
      href: "/direct-messages",
      onClick: e => {
       if (!E.isExpanded) {
        if (e.preventDefault(), "OverlayMenu" === S && "dms" === I) return void C();
        l("OverlayMenu"), z("dms")
       }
      },
      children: (0, t.jsx)(k.t, {
       isSelected: "dms" === I && "OverlayMenu" === S,
       isEmpty: X,
       appendStart: !E.showExpanded && (0, t.jsxs)(t.Fragment, {
        children: [(0, t.jsx)(u.f, {
         size: 24
        }), Z?.some(e => e.new_unread_msg_count) && (0, t.jsx)(w.Z, {})]
       }),
       appendEnd: (0, t.jsx)(w.T, {
        "data-testid": "create-dm-modal-trigger",
        "aria-label": a("createDM.title"),
        onClick: () => {
         l()
        },
        disabled: G,
        tooltipCaption: G ? a("manualRecordingDisabled") : void 0,
        tooltipSide: "right",
        tooltipDisabled: !G
       }),
       count: J,
       children: a("titleUpper")
      })
     })
    }),
    children: [ee && (0, t.jsx)(N, {
     "data-testid": "dms-overlay-empty",
     title: s("empty.dms.title"),
     description: s("empty.dms.description")
    }), et && Z?.slice(0, 20).map((e, a) => (0, t.jsx)(p.f, {
     caption: e.name ?? "",
     "data-testid": e.name ?? `direct-message-${a}`,
     className: (0, d.P)(V && "hidden"),
     side: "right",
     children: (0, t.jsx)(k.P, {
      "data-testid": e.name ?? `direct-message-name-${a}`,
      href: `/group/${e.id}`,
      onClick: () => {
       (0, m.z)("Navigate_Group", {
        GroupID: String(e.id),
        UnreadCount: e.new_unread_msg_count ?? 0,
        LiveStatus: e.has_live_speech ? "live" : "none",
        MemberCount: e.member_count ?? 0,
        IsDirectMessage: "string" == typeof e.dm_name && e.dm_name.length > 0,
        Type: "dm",
        Privacy: "workspace" === e.discoverability || "globally_public" === e.discoverability ? "public" : "private",
        Screen: "group_list",
        IsGeneral: "General" === e.name,
        ...V && {
         IsFavorite: !!("favorite_section_id" in e && e.favorite_section_id)
        }
       }), C()
      },
      children: (0, t.jsx)(k.k, {
       "data-testid": e.name ?? `direct-message-row-${a}`,
       appendStart: (0, t.jsx)(c.E, {
        size: "xs",
        name: e.name ?? "",
        imageUrl: e.first_member?.avatar_url ?? e.avatar_url
       }),
       count: O || e.has_live_speech || !e.new_unread_msg_count ? void 0 : e.new_unread_msg_count > 99 ? "99+" : e.new_unread_msg_count,
       appendEnd: (0, k.M)(W, e.id, "group", !!("favorite_section_id" in e && e.favorite_section_id), B, e.has_live_speech, V),
       className: (0, d.P)(O ? e.bolding ? "font-semibold" : "text-subtle" : e.new_unread_msg_count && "font-semibold"),
       forceExpanded: i,
       children: e.name
      }, `${e.id}${W===e.id?"-favorite-menu-expanded":""}`)
     }, e.id)
    }, e.id))]
   }), n && (0, t.jsx)($, {
    contacts: H?.contacts ?? [],
    onClose: C
   })]
  })
 }
 var U = e.i(592755),
  A = e.i(226836),
  R = e.i(982688),
  K = e.i(170193);

 function H(e) {
  let {
   favorite: a,
   openMenuChannelId: s,
   overlayView: i
  } = e, {
   hideModal: n
  } = (0, o.C)(), r = (0, _.f)("left_nav_channel_bolding_only"), l = s === a.id || a?.hasLiveSpeech ? (0, t.jsx)("div", {
   className: "flex items-center gap-1",
   children: a.hasLiveSpeech && (0, t.jsx)(R.f, {
    label: "LIVE"
   })
  }) : null;
  return (0, t.jsx)(k.P, {
   "data-testid": a.name?.split(" ").join("-").toLocaleLowerCase(),
   href: (0, K.T)(a),
   onClick: () => {
    n(), (0, K.J)(a)
   },
   children: (0, t.jsx)(k.k, {
    appendStart: (0, t.jsx)(K.k, {
     favorite: a,
     strokeWidth: r && a.bolding ? 2 : 1.5
    }),
    appendEnd: l,
    count: r ? void 0 : function(e) {
     if (e) return e > 99 ? "99+" : e
    }(a.unreadMessageCount),
    className: (0, d.P)(r ? a.bolding && "font-semibold" : a.unreadMessageCount && "font-semibold"),
    "data-testid": "section-item-title",
    forceExpanded: i,
    children: a.name
   })
  }, a.id)
 }
 var G = e.i(929466),
  W = e.i(562208);

 function B({
  overlayView: e,
  page: a
 }) {
  let {
   hideModal: s
  } = (0, o.C)();
  return (0, t.jsx)(k.P, {
   "data-testid": `favorite-page-${a.page_otid}`,
   href: `/${W.H.PAGES}/${a.page_otid}`,
   onClick: () => s(),
   children: (0, t.jsx)(k.k, {
    appendStart: (0, t.jsx)(G.f, {
     size: 24,
     strokeWidth: 1.5
    }),
    "data-testid": "favorite-page-item-title",
    forceExpanded: e,
    children: a.title
   })
  })
 }
 var V = e.i(329358),
  Q = e.i(440377);

 function Y(e) {
  let {
   favorite: a,
   overlayView: s
  } = e, {
   hideModal: i
  } = (0, o.C)();
  return (0, t.jsx)(k.P, {
   "data-testid": `favorite-view-${a.name.split(" ").join("-").toLocaleLowerCase()}`,
   href: `/view/${a.property}/${encodeURIComponent(a.id)}`,
   onClick: () => {
    i()
   },
   children: (0, t.jsx)(k.k, {
    appendStart: "person" === a.property ? (0, t.jsx)(Q.f, {
     size: 24,
     strokeWidth: 1.5
    }) : (0, t.jsx)(V.f, {
     size: 24,
     strokeWidth: 1.5
    }),
    "data-testid": "favorite-view-item-title",
    forceExpanded: s,
    children: a.name
   })
  }, a.id)
 }
 var Z = e.i(159745);
 let J = "favorites",
  X = "OverlayMenu";

 function ee(e) {
  let {
   overlayView: a
  } = e, [s, i] = (0, x.useState)(null), [n, l] = (0, r.q)(ed), {
   showModal: c,
   hideModal: d,
   activeModalKey: p
  } = (0, o.C)(), u = (0, y.$)(), {
   data: m
  } = (0, Z.n)(), {
   data: f
  } = (0, Z.U)(), h = (0, A.x)(), _ = (0, K.C)({
   favoritePages: h,
   favoriteViewList: f,
   favorites: m
  }), g = u.showExpanded || a;
  return _.length > 0 ? (0, t.jsx)(k.T, {
   forceExpanded: a,
   "data-testid": u.isExpanded ? "favorites-section" : "favorites-section-collapsed",
   className: "overflow-visible",
   Header: (0, t.jsx)(et, {
    onCloseButtonClick: () => d(),
    onHeaderClick: () => {
     if (!u.isExpanded) {
      if (p === X && n === J) return void d();
      c(X), l(J)
     }
    },
    overlayView: a,
    isSelected: p === X && n === J
   }),
   children: g && _.map(e => "view" === e.kind ? (0, t.jsx)(Y, {
    favorite: e.data,
    overlayView: a
   }, `view-${e.data.id}`) : "page" === e.kind ? (0, t.jsx)(B, {
    overlayView: a,
    page: e.data
   }, `page-${e.data.page_otid}`) : (0, t.jsx)(H, {
    favorite: e.data,
    openMenuChannelId: s,
    setOpenMenuChannelId: i,
    overlayView: a
   }, `channel-${e.data.id}`))
  }) : null
 }

 function et({
  onCloseButtonClick: e,
  onHeaderClick: a,
  overlayView: s,
  isSelected: i
 }) {
  let n = (0, h.r)("left-nav.favorites"),
   r = (0, y.$)();
  return s ? (0, t.jsx)(k.t, {
   "data-testid": "section-header-title",
   forceExpanded: !0,
   disableHoverBg: !0,
   appendEnd: (0, t.jsx)("div", {
    className: "flex items-center gap-1",
    children: (0, t.jsx)(w.q, {
     onClick: e
    })
   }),
   children: n("titleUpper")
  }) : (0, t.jsx)(p.f, {
   caption: n("title"),
   side: "right",
   className: (0, d.P)(!r.showExpanded && "cursor-pointer", r.isExpanded ? "opacity-0" : "opacity-100"),
   children: (0, t.jsx)(k.t, {
    "data-testid": "section-header-title",
    disableHoverBg: r.showExpanded,
    appendStart: !r.showExpanded && (0, t.jsx)(U.f, {
     size: 24
    }),
    onClick: a,
    isSelected: i,
    children: n("titleUpper")
   })
  })
 }
 var ea = e.i(327617),
  es = e.i(215435),
  ei = e.i(610659),
  en = e.i(110137);
 let er = "createFolder";

 function eo() {
  let {
   isActive: e,
   hideModal: a
  } = (0, o.i)(er);
  return e ? (0, t.jsx)(en.f, {
   onClose: a
  }) : null
 }

 function el(e) {
  let a = (0, h.r)("left-nav.folders"),
   s = (0, h.r)("folder"),
   {
    overlayView: i
   } = e,
   {
    showModal: n,
    hideModal: l,
    activeModalKey: c
   } = (0, o.i)(er),
   u = (0, y.$)(),
   [g, b] = (0, r.q)(ed),
   [v, j] = (0, x.useState)(null),
   C = (0, _.g)("channel_organization", "treatment"),
   {
    data: S,
    isSuccess: E
   } = (0, f.f)((0, ei.f)()),
   I = S?.folders ?? [],
   z = I.filter(e => e.new_unread_msg_count).length ?? 0,
   O = E && 0 === I.length,
   D = i && O,
   F = (u.showExpanded || i) && !D;
  return (0, t.jsxs)(k.T, {
   "data-testid": u.isExpanded ? "folder-section" : "folder-section-collapsed",
   forceExpanded: i,
   className: "pb-[120px] overflow-visible",
   Header: i ? (0, t.jsx)(k.t, {
    isSelected: "channels" === g && "OverlayMenu" === c,
    forceExpanded: !0,
    isEmpty: O,
    appendEnd: (0, t.jsxs)("div", {
     className: "flex items-center gap-1",
     children: [(0, t.jsx)(w.K, {
      "data-testid": "create-folder-modal-trigger",
      onClick: () => {
       n()
      }
     }), (0, t.jsx)(w.q, {
      onClick: () => l()
     })]
    }),
    children: a("titleUpper")
   }) : (0, t.jsx)(p.f, {
    caption: a("title"),
    side: "right",
    className: (0, d.P)(u.isExpanded ? "opacity-0" : "opacity-100"),
    children: (0, t.jsx)(k.P, {
     href: "/folder",
     onClick: e => {
      if (!u.isExpanded) {
       if (e.preventDefault(), "OverlayMenu" === c && "folders" === g) return void l();
       n("OverlayMenu"), b("folders")
      }
     },
     children: (0, t.jsx)(k.t, {
      isSelected: "folders" === g && "OverlayMenu" === c,
      isEmpty: O,
      appendStart: !u.showExpanded && (0, t.jsx)(ea.f, {
       size: 24
      }),
      appendEnd: (0, t.jsxs)(t.Fragment, {
       children: [(0, t.jsx)(w.T, {
        "data-testid": "create-folder-modal-trigger",
        "aria-label": a("createFolder.title"),
        onClick: () => {
         n()
        }
       }), I?.some(e => e.new_unread_msg_count) && (0, t.jsx)(w.Z, {})]
      }),
      count: z,
      children: a("titleUpper")
     })
    })
   }),
   children: [D && (0, t.jsx)(N, {
    "data-testid": "folders-overlay-empty",
    title: s("list.empty_title"),
    description: s("list.empty_message")
   }), F && I.sort((e, t) => e.folder_name && t.folder_name ? e.folder_name.localeCompare(t.folder_name) : 0).map(e => (0, t.jsx)(p.f, {
    caption: e.folder_name,
    side: "right",
    className: (0, d.P)(C && "hidden"),
    "data-testid": e.folder_name,
    children: (0, t.jsx)(k.P, {
     "data-testid": e.folder_name,
     href: `/folder/${e.id}`,
     onClick: () => {
      l(), (0, m.z)((0, es.qq)({
       FolderID: `${e.id}`,
       ...C && {
        IsFavorite: !!e.favorite_section_id
       }
      }))
     },
     children: (0, t.jsx)(k.k, {
      "data-testid": e.folder_name,
      appendStart: (0, t.jsx)(ea.f, {
       size: 24
      }),
      count: !e.has_live_speech && e.new_unread_msg_count ? e.new_unread_msg_count > 99 ? "99+" : e.new_unread_msg_count : void 0,
      appendEnd: (0, k.M)(v, e.id, "folder", !!e.favorite_section_id, j, e.has_live_speech, C),
      className: (0, d.P)(e.new_unread_msg_count && "font-semibold"),
      forceExpanded: i,
      children: e.folder_name
     }, `${e.id}${v===e.id?"-favorite-menu-expanded":""}`)
    }, e.id)
   }, e.id))]
  })
 }
 var ec = e.i(501055);
 (0, n.g)({
  sharedWithMe: !0,
  trash: !0
 });
 let ed = (0, n.g)(void 0),
  ep = "OverlayMenu";

 function eu() {
  let e = (0, r.y)(ed),
   {
    hideModal: n
   } = (0, o.i)(ep),
   {
    isDesktop: c
   } = (0, i.z)();
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(a.f, {
    onClick: n,
    className: "z-[-1] bg-transparent translate-x-[56px]"
   }), (0, t.jsxs)("div", {
    className: "w-64 h-[100dvh] z-[1000] bg-default border-r border-subtle overflow-y-auto pb-24 px-4 pt-[11px] after:content-[''] after:absolute after:top-0 after:right-0 after:bottom-0 after:left-[10px] after:shadow-lg after:z-[-1]",
    style: {
     height: c ? `calc(100dvh - ${s.O}px - ${s.y}px) ` : "100dvh",
     top: c ? `${s.O}px` : 0,
     borderTopLeftRadius: c ? `${s.x}px` : 0,
     borderBottomLeftRadius: c ? `${s.x}px` : 0
    },
    children: ["channels" === e && (0, t.jsx)(l.M, {
     overlayView: !0
    }), "dms" === e && (0, t.jsx)(q, {
     overlayView: !0
    }), "folders" === e && (0, t.jsx)(el, {
     overlayView: !0
    }), "favorites" === e && (0, t.jsx)(ee, {
     overlayView: !0
    })]
   })]
  })
 }

 function em(e) {
  let {
   children: a
  } = e, {
   isActive: n
  } = (0, o.i)(ep), r = (0, y.$)(), {
   isDesktop: l
  } = (0, i.z)();
  return (0, t.jsx)(ec.f, {
   content: n && (0, t.jsx)(eu, {}),
   offset: l ? -1 * s.O : 56 * ("web" !== r.screenWidth),
   offsetX: l ? r.isExpanded ? -1 * s.w : -1 * s.K : 0,
   placement: l ? "top-left" : "right",
   children: a
  })
 }
}, 119310, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(273289),
  s = e.i(341331),
  i = e.i(453484),
  n = e.i(743443),
  r = e.i(45994),
  o = e.i(555767),
  l = e.i(716541),
  c = e.i(197384),
  d = e.i(497536),
  p = e.i(51524),
  u = e.i(941796),
  m = e.i(472293),
  f = e.i(899824),
  h = e.i(491482),
  x = e.i(832531),
  _ = e.i(376217),
  g = e.i(911662),
  b = e.i(702790),
  v = e.i(592116),
  j = e.i(146524),
  y = e.i(909112),
  w = e.i(484315);
 e.i(231143);
 var N = e.i(711286),
  k = e.i(754799),
  C = e.i(269079),
  S = e.i(501055),
  E = e.i(460915),
  I = e.i(612162),
  z = e.i(486051);

 function O({
  notifs: e,
  modalKey: u,
  testId: x = "notification-modal",
  overlayClassName: C,
  className: S
 }) {
  let E = (0, v.r)("left-nav.notifications"),
   {
    hideModal: D
   } = (0, N.i)(u),
   [F, P] = (0, j.useState)(0),
   M = (0, _.d)(),
   T = (0, j.useMemo)(() => (0, I.r)(e ?? []), [e]),
   $ = (0, j.useMemo)(() => (0, I.r)(e ?? [], !0), [e]);
  (0, w.f)(D);
  let L = (0, h.f)({
   mutationFn: async e => {
    let t = await m.tK({
     body: {
      notification_id: e,
      read: !0
     }
    });
    if (t.data?.status === "OK") return t.data;
    throw t.error
   },
   onMutate: async e => {
    await M.cancelQueries({
     queryKey: (0, k.f)().queryKey
    });
    let t = M.getQueryData((0, k.f)().queryKey);
    return M.setQueryData((0, k.f)().queryKey, t => {
     if (!t || !t.notifications) return t;
     let a = t.notifications.map(t => t.notification_id === e ? {
      ...t,
      read: !0
     } : t);
     return {
      ...t,
      notifications: a
     }
    }), {
     previousData: t
    }
   },
   onError: (e, t, a) => {
    M.setQueryData((0, k.f)().queryKey, a?.previousData)
   }
  });
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(n.f, {
    onClick: D,
    className: (0, i.P)("z-[-1] bg-transparent", C)
   }), (0, t.jsxs)("div", {
    className: (0, i.P)("flex flex-col shadow-lg rounded-md w-[400px] h-[500px] overflow-hidden border z-[100] bg-default max-w-[100dvw]", S),
    "data-testid": x,
    children: [(0, t.jsxs)("div", {
     className: "shrink-0 bg-default z-10 pt-3",
     children: [(0, t.jsxs)("div", {
      className: "flex flex-row justify-between items-center border-b-subtle w-full px-4 pb-2 border-b",
      children: [(0, t.jsx)("span", {
       className: "font-semibold text-md",
       children: E("title")
      }), (0, t.jsx)(s.f, {
       "data-testid": "mark-all-as-read-button",
       onClick: () => {
        let e = 0;
        for (let t of $)
         for (let a of t.notifications) e++, L.mutate(a.notification_id);
        (0, f.z)("NotificationCenter_MarkAll", {
         NotificationCenterNumUnread: e
        })
       },
       variant: "ghost",
       className: "text-palette-blue-700 [-webkit-app-region:no-drag]",
       disabled: 0 === $.length,
       children: E("markAllAsRead")
      })]
     }), (0, t.jsx)(l.I, {
      className: "px-4 pt-1",
      tabIndex: F,
      onTabIndexChange: P,
      tabs: [E("tabs.inbox"), E("tabs.unread")]
     })]
    }), (0, t.jsx)("div", {
     className: "min-h-0 flex-1 overflow-y-auto overscroll-contain otter-scrollbar bg-default pb-3",
     "data-testid": "notification-center-body",
     children: (0, t.jsxs)(l.a, {
      tabIndex: F,
      children: [(0, t.jsx)("div", {
       className: "font-regular",
       children: 0 === T.length ? (0, t.jsx)("div", {
        "data-testid": "empty-inbox",
        className: "bg-default pt-14",
        children: (0, t.jsxs)("div", {
         className: "flex flex-col items-center text-center justify-center m-[32px] gap-2",
         children: [(0, t.jsx)("div", {
          className: "p-4 bg-default-hover rounded-full aspect-square mb-6",
          children: (0, t.jsx)(d.f, {
           size: 45,
           className: "shrink-0"
          })
         }), (0, t.jsx)("span", {
          className: "font-semibold",
          children: E("empty.noNotifications")
         }), (0, t.jsx)("span", {
          className: "text-xs font-regular text-subtle px-6",
          children: E("empty.noNotificationsDescription")
         })]
        })
       }) : (0, t.jsxs)(t.Fragment, {
        children: [q(T), (0, t.jsx)("div", {
         className: "bg-default flex w-full justify-center items-center py-8",
         children: (0, t.jsx)("span", {
          className: "text-sm text-subtle",
          children: E("footer.allNotifications")
         })
        })]
       })
      }, "Inbox"), (0, t.jsx)("div", {
       className: "font-regular",
       children: 0 === $.length ? (0, t.jsx)("div", {
        "data-testid": "empty-unread-inbox",
        className: "bg-default pt-14",
        children: (0, t.jsxs)("div", {
         className: "flex flex-col items-center text-center justify-center m-[32px] gap-2",
         children: [(0, t.jsx)("div", {
          className: "p-4 bg-default-hover rounded-full aspect-square mb-6",
          children: (0, t.jsx)(p.f, {
           size: 45,
           className: "shrink-0"
          })
         }), (0, t.jsx)("span", {
          className: "font-semibold",
          children: E("empty.allCaughtUp")
         }), (0, t.jsx)("span", {
          className: "text-xs font-regular text-subtle px-6",
          children: E("empty.allCaughtUpDescription")
         })]
        })
       }) : (0, t.jsxs)(t.Fragment, {
        children: [q($), (0, t.jsx)("div", {
         className: " bg-default flex w-full justify-center items-center py-8",
         children: (0, t.jsx)("span", {
          className: "text-sm text-subtle",
          children: E.rich("footer.allUnreadNotifications", {
           bold: e => (0, t.jsx)("strong", {
            children: e
           })
          })
         })
        })]
       })
      }, "Unread")]
     })
    })]
   })]
  });

  function q(e) {
   return (0, t.jsx)("div", {
    className: "border-t first:border-t-0",
    children: (0, t.jsx)(o.D, {
     className: "border-none rounded-none",
     children: e.map(e => (0, t.jsxs)("div", {
      className: "pt-2",
      children: [(0, t.jsx)("div", {
       "data-testid": `${e.displayDate}`,
       className: "border-b px-2 py-1 pb-3",
       children: (0, t.jsx)("span", {
        children: e.displayDate
       })
      }), e.notifications.map(e => {
       let s = (0, g.f)(Number(e.timestamp)),
        n = (0, I.y)(s, !0);
       return (0, t.jsx)(b.default, {
        onClick: () => {
         e.read || (L.mutate(e.notification_id), ("request_approved" === e.action || "manual_share" === e.action) && M.invalidateQueries({
          queryKey: (0, y.g)(e.speech_otid).queryKey
         })), (0, f.z)("NotificationItem_Navigation", (0, I.Y)(e)), D()
        },
        href: `/u/${e.speech_otid}`,
        children: (0, t.jsx)("div", {
         className: "group",
         children: (0, t.jsx)(o.E, {
          "data-testid": "notification-items",
          appendStart: (0, t.jsxs)("div", {
           className: "relative self-start",
           children: [(0, t.jsx)(a.E, {
            size: "md",
            imageUrl: e.payload.avatar.avatar_url
           }), !e.read && (0, t.jsx)("div", {
            className: "absolute top-0 right-0 rounded-full h-1.5 w-1.5 bg-palette-red-600 translate-x-1 -translate-y-1"
           })]
          }),
          appendEnd: e.read ? (0, t.jsx)(r.f, {
           inert: !0,
           variant: "ghost"
          }) : (0, t.jsx)(c.f, {
           caption: E("markAsRead"),
           children: (0, t.jsx)(r.f, {
            onClick: t => {
             t.preventDefault(), t.stopPropagation(), L.mutate(e.notification_id), (0, f.z)("NotificationItem_MarkRead", (0, I.Y)(e))
            },
            variant: "ghost",
            shape: "square",
            className: "text-palette-blue-700 opacity-0 group-hover:opacity-100 hover:bg-palette-blue-200",
            "data-testid": "mark-read-button",
            children: (0, t.jsx)(p.f, {
             size: 30
            })
           })
          }),
          className: (0, i.P)("flex flex-row items-center m-0 p-4 h-fit rounded-none text-wrap last:mb-0 first:mt-0 border-b", e.read ? "bg-default" : "bg-default-hover"),
          children: (0, t.jsxs)("div", {
           className: "flex flex-col gap-1 w-full",
           children: [(0, t.jsx)("span", {
            className: "text-wrap",
            children: e.payload.content.title?.map(e => (0, t.jsx)("span", {
             className: `${"bold"===e.type?"font-semibold":"font-regular"}`,
             children: e.text
            }, e.text))
           }), (0, t.jsx)("span", {
            className: "text-xs font-regular text-subtle",
            children: n
           }), (0, t.jsx)("span", {
            className: "font-regular",
            children: e.payload.content.body?.map(e => (0, z.f)(e))
           })]
          })
         })
        })
       }, e.notification_id)
      })]
     }, e.date))
    })
   })
  }
 }
 let D = "notificationModal";
 e.s(["B", 0, D, "F", 0, function(e) {
  let {
   className: a,
   placement: s,
   tooltipPlacement: n,
   iconSize: r = 24
  } = e, o = (0, C.B)(), {
   isActive: l
  } = (0, N.i)(D), {
   data: p
  } = (0, x.f)((0, k.f)()), m = (0, C.$)(), f = (0, v.r)("left-nav.notifications"), h = s ?? ("web" === m.screenWidth ? "right" : o), _ = "web" === m.screenWidth && m.isExpanded ? 26 : 18;
  (0, E.f)();
  let g = (0, j.useMemo)(() => p?.notifications?.filter(e => !e.read).length ?? 0, [p]);
  return (0, j.useEffect)(() => {
   (0, u.X)("command", {
    type: "notificationUnread",
    unread: g > 0
   })
  }, [g]), (0, t.jsx)(S.f, {
   content: l && (0, t.jsx)(O, {
    modalKey: D,
    notifs: p?.notifications ?? void 0,
    overlayClassName: m.isExpanded ? void 0 : "translate-x-[56px]"
   }),
   offset: _,
   placement: h,
   clampToViewport: "x",
   children: (0, t.jsx)(N.M, {
    modalKey: D,
    children: (0, t.jsx)(c.f, {
     caption: f("title"),
     side: n ?? "right",
     className: (0, i.P)(m.showExpanded && null == n ? "opacity-0" : "opacity-100"),
     children: (0, t.jsxs)("button", {
      className: (0, i.P)("[-webkit-app-region:no-drag] relative flex items-center", a),
      "data-testid": "notification-trigger",
      "aria-label": "Notifications",
      children: [(0, t.jsx)("div", {
       className: "p-1 hover:bg-default-hover rounded-full",
       children: (0, t.jsx)(d.f, {
        size: r
       })
      }), g > 0 && (0, t.jsx)("div", {
       "data-testid": "notification-unread-badge",
       className: (0, i.P)("size-2 bg-negative rounded-full flex top-1.5 right-1.5 absolute")
      })]
     })
    })
   })
  })
 }])
}, 32247, e => {
 "use strict";
 var t = e.i(540391);
 e.i(794679);
 var a = e.i(272428),
  s = e.i(472293);
 e.i(655227);
 var i = e.i(864689),
  n = e.i(491482),
  r = e.i(376217),
  o = e.i(824504),
  l = e.i(108186),
  c = e.i(437086),
  d = e.i(146524),
  p = e.i(593225),
  u = e.i(562208),
  m = e.i(374617),
  f = e.i(474762),
  h = e.i(358361),
  x = e.i(841131),
  _ = e.i(36240),
  g = e.i(778733),
  b = e.i(807780),
  v = e.i(556778),
  j = e.i(970956),
  y = e.i(516772),
  w = e.i(450232),
  N = e.i(177324),
  k = e.i(931393);
 e.s(["f", 0, ({
  onSuccess: e,
  onError: C,
  hardNavigate: S = !1,
  reason: E
 }) => {
  let I = (0, c.useRouter)(),
   z = (0, r.d)(),
   O = (0, o.F)(f.x),
   D = (0, o.F)(f.z),
   F = (0, o.F)(m.f),
   {
    setIsLoggedInElectron: P,
    markManualLogout: M
   } = (0, t.f)(),
   {
    screen: T
   } = (0, y.f)(),
   [$, L] = (0, d.useState)(!1),
   q = function() {
    let e = (0, k.f)(),
     t = (0, N.f)(e),
     {
      user: s
     } = (0, w.f)(),
     {
      deleteLocalData: i,
      closePushNotificationsConnection: n
     } = (0, a.f)({
      user: s,
      plans: null,
      subscription: null,
      category: "transcript_ready",
      oneSignalConfig: e
     });
    return async () => {
     if (t) {
      i();
      try {
       await n((0, _.j)())
      } catch {}
     }
    }
   }(),
   {
    mutate: U,
    isPending: A
   } = (0, n.f)({
    mutationFn: async () => {
     (0, v.f)({
      screen: T,
      reason: E
     }), S && I.prefetch(`/${u.H.SIGNIN}`);
     let e = {
      device_uuid: (0, _.j)(),
      os: "web"
     };
     return (await s.NE({
      body: e
     })).data
    },
    onSuccess: async () => {
     for (let e of (P(!1), (0, j.R)(), (0, b.x)(), (0, i.u)(), p.j))(0, g.G)(e, !0);
     if (await q(), await M(), S) {
      window.location.href = `/${u.H.SIGNIN}`;
      return
     }
     if (z.clear(), O(l.s), D(l.s), F(l.s), L(!0), (0, h.L)(e => {
       e.dataLayer?.push({
        isLoggedIn: !1,
        event: "auth_status_changed"
       })
      }), e && e(), !S) try {
      await z.fetchQuery((0, x.f)())
     } finally {
      I.push(`/${u.H.SIGNIN}`)
     }
    },
    onError: e => {
     z.clear(), (0, j.R)(), (0, g.B)(), (0, b.x)(), O(l.s), D(l.s), F(l.s), C && C(e)
    }
   });
  return {
   logout: U,
   isLoggingOut: A,
   isLoggedOut: $
  }
 }])
}]);

//# sourceMappingURL=3dr2pln1ga-z2.js.map