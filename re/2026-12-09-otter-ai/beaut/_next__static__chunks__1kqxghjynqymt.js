(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 679161, 899047, 941036, 665747, 954153, 306186, e => {
 "use strict";
 var t = e.i(215435),
  a = e.i(899824),
  n = e.i(832531),
  i = e.i(146524),
  r = e.i(20902),
  s = e.i(161719),
  l = e.i(642112);
 e.s(["f", 0, function() {
  let {
   data: e
  } = (0, n.f)((0, r.f)()), o = e?.["logged-in"] === !0, d = (0, i.useRef)(!1);
  (0, i.useEffect)(() => {
   if (!o || d.current || !(0, l.y)()) return;
   d.current = !0;
   let e = (0, s.v)();
   e && (e.utmParams && Object.keys(e.utmParams).length > 0 && (0, a.C)(e.utmParams), (0, a.z)((0, t.eF)({
    DesktopAction: "appOpenGranted",
    ...void 0 !== e.desktopDownloadId && {
     DesktopDownloadId: e.desktopDownloadId
    }
   })))
  }, [o])
 }], 679161);
 var o = e.i(376217),
  d = e.i(30519),
  c = e.i(941796),
  u = e.i(896029);
 e.s(["f", 0, function() {
  let e = (0, o.d)(),
   [t, a] = (0, i.useState)();
  return (0, i.useEffect)(() => {
   let t = () => {
     e.invalidateQueries({
      queryKey: d.f
     }, {
      cancelRefetch: !1
     })
    },
    n = !1,
    i = (0, c.h)("onAppSurfaceForegroundChanged", e => {
     let i = n && "focused" === e;
     n = !0, a(e), i && t()
    });
   if (i) return i;
   if ((0, l.y)()) {
    let n, i, r, s, l, o, d, m, f, h;
    return l = 0, o = s => {
     let o = ++l,
      d = performance.now(),
      m = (0, c.h)("isAppInForeground"),
      f = s => {
       if (o !== l) return;
       let c = !1 === n && s;
       if (n = s, a(s ? "focused" : "unfocused"), s || (i = d, clearTimeout(r)), c) {
        let a = (m ? Math.max(i ?? d, d - 5e3) : d) - 300;
        r = setTimeout(() => {
         (0, u.T)(e, a) || t()
        }, 300)
       }
      };
     return m ? m.then(f, () => f(s)) : f(s), null !== m
    }, d = e => {
     clearInterval(s), o(e) && !e && "visible" === document.visibilityState && (s = setInterval(() => o(!1), 5e3))
    }, m = () => d(!0), f = () => d(!1), h = () => d(document.hasFocus()), d(document.hasFocus()), window.addEventListener("focus", m), window.addEventListener("blur", f), document.addEventListener("visibilitychange", h), () => {
     l++, clearTimeout(r), clearInterval(s), window.removeEventListener("focus", m), window.removeEventListener("blur", f), document.removeEventListener("visibilitychange", h)
    }
   }
  }, [e]), t
 }], 899047);
 var m = e.i(606214);
 let f = (0, m.g)({});
 e.s(["f", 0, f], 941036);
 let h = (0, m.g)(null);
 e.s(["f", 0, h], 665747);
 var g = e.i(645199),
  p = e.i(965296);
 let x = 10 * p.o,
  _ = 30 * p.o;

 function v(e) {
  return "number" == typeof e && Number.isFinite(e)
 }

 function b(e) {
  return "string" == typeof e && e.length > 0
 }

 function j(e) {
  let t = e?.trim().toLowerCase();
  return t && t.length > 0 ? t : null
 }

 function y(e) {
  let t = e.owner?.id;
  return "number" == typeof t && Number.isFinite(t) ? t : null
 }

 function w(e, t, a, n) {
  return !!e && e === a && "number" == typeof t && "number" == typeof n && Math.abs(t - n) < _
 }

 function N(e) {
  return e.speech_processing_state === g.f.RECORDING || e.speech_processing_state === g.f.PAUSED || "live" === e.live_status || "intermission" === e.live_status
 }

 function k(e, t) {
  var a, n, i, r, s, l;
  return !!(b(e.meeting_otid) && e.meeting_otid === t.meeting_otid || v(e.calendar_meeting_id) && e.calendar_meeting_id === t.calendar_meeting_id || w(e.meeting_dedupe_key, e.start_time, t.meeting_dedupe_key, t.start_time)) || (a = j(e.title), n = y(e), i = e.start_time, r = j(t.title), s = y(t), l = t.start_time, null != a && null != r && a === r && null != n && n === s && "number" == typeof i && "number" == typeof l && Math.abs(i - l) <= x)
 }
 e.s(["Y", 0, w, "S", 0, function(e) {
  let t = [];
  for (let a of e) {
   if (!N(a)) {
    t.push(a);
    continue
   }
   let e = t.findIndex(e => N(e) && k(e, a));
   if (-1 === e) {
    t.push(a);
    continue
   }
   let n = t[e];
   null != n && function(e, t) {
    let a = e.duration ?? 0,
     n = t.duration ?? 0;
    if (a !== n) return a > n;
    let i = v(e.calendar_meeting_id),
     r = v(t.calendar_meeting_id);
    return i && !r
   }(a, n) && (t[e] = a)
  }
  return t
 }, "i", 0, function(e) {
  let t = new Set,
   a = new Set,
   n = new Set,
   i = [];
  for (let r of e) N(r) && (b(r.otid) && n.add(r.otid), v(r.calendar_meeting_id) && t.add(r.calendar_meeting_id), b(r.meeting_otid) && a.add(r.meeting_otid), r.meeting_dedupe_key && "number" == typeof r.start_time && i.push({
   key: r.meeting_dedupe_key,
   startTime: r.start_time
  }));
  return {
   liveCalendarMeetingIds: t,
   liveMeetingOtids: a,
   liveSpeechOtids: n,
   liveDedupeKeys: i
  }
 }, "Z", 0, function(e, t) {
  let a = e.speech_meta?.otid;
  return !!("string" == typeof a && t.liveSpeechOtids.has(a) || b(e.meeting_otid) && t.liveMeetingOtids.has(e.meeting_otid) || t.liveCalendarMeetingIds.has(e.id) || v(e.primary_calendar_meeting_id) && t.liveCalendarMeetingIds.has(e.primary_calendar_meeting_id)) || t.liveDedupeKeys.some(({
   key: t,
   startTime: a
  }) => w(e.meeting_dedupe_key, e.start_ts, t, a))
 }, "X", 0, k], 954153);
 var S = e.i(911662),
  C = e.i(651993);
 let P = 10 * p.o,
  E = 10 * p.o;

 function T(e) {
  return C.s.has(e)
 }
 e.s(["y", 0, P, "K", 0, function(e, t) {
  let a = e.primary_calendar_meeting_id;
  return (null == a ? void 0 : t[a]?.message) || t[e.id]?.message || e.current_oa_status || void 0
 }, "Y", 0, function(e) {
  return "number" == typeof e.start_ts && 0 !== e.start_ts ? (0, S.f)(e.start_ts) : new Date(0)
 }, "Z", 0, function(e) {
  if (!e.start_ts || !e.end_ts) return !1;
  let t = Date.now() / p.d,
   a = e.start_ts + E;
  return !!(e.start_ts <= t && t < a && e.end_ts > t)
 }, "Q", 0, function(e, t = P) {
  if (!e.start_ts || !e.end_ts) return !1;
  let a = Date.now() / p.d,
   n = e.start_ts + E;
  return !!(e.start_ts < a + t && a < n && e.end_ts > a)
 }, "$", 0, T, "O", 0, function(e) {
  let t = Number(e?.panel_lead_minutes);
  return !Number.isFinite(t) || t <= 0 ? P : t * p.o
 }, "a", 0, function(e) {
  return !T(e) && !C.e.has(e)
 }], 306186)
}, 332125, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(951741),
  n = e.i(453484),
  i = e.i(824504),
  r = e.i(23279),
  s = e.i(437086),
  l = e.i(146524),
  o = e.i(992151),
  d = e.i(772255),
  c = e.i(431983),
  u = e.i(818919),
  m = e.i(658839),
  f = e.i(825708);
 let h = f.D.map((e, t) => ({
  offset: t / (f.D.length - 1),
  transform: `translateX(${(Math.min(0,1-e)*c.H).toFixed(2)}px)`
 }));
 var g = e.i(939477),
  p = e.i(665747),
  x = e.i(275922),
  _ = e.i(376217),
  v = e.i(965296),
  b = e.i(941036),
  j = e.i(917937),
  y = e.i(555837),
  w = e.i(659334),
  N = e.i(829392);
 let k = 2 * v.d;
 var S = e.i(495814),
  C = e.i(199607),
  P = e.i(849796),
  E = e.i(197384),
  T = e.i(261684),
  M = e.i(286132),
  D = e.i(215435),
  R = e.i(899824),
  z = e.i(832531),
  A = e.i(123205),
  I = e.i(508987),
  O = e.i(758922),
  F = e.i(441597),
  L = e.i(592116),
  $ = e.i(469171),
  q = e.i(942065),
  B = e.i(754971),
  U = e.i(415243),
  G = e.i(407564),
  K = e.i(607317),
  V = e.i(828328),
  Q = e.i(997053),
  W = e.i(665053),
  Y = e.i(747542),
  H = e.i(565729),
  Z = e.i(213169),
  J = e.i(276508),
  X = e.i(81561),
  ee = e.i(606214);
 let et = (0, ee.g)(!1),
  ea = (0, ee.g)((0, X.f)(new Date)),
  en = (0, ee.g)((0, I.f)(new Date)),
  ei = (0, ee.g)("all_meetings"),
  er = (0, ee.g)(null);
 var es = e.i(475999),
  el = e.i(674609),
  eo = e.i(348629),
  ed = e.i(316057),
  ec = e.i(491969),
  eu = e.i(148612),
  em = e.i(472293),
  ef = e.i(520291),
  eh = e.i(803176),
  eg = e.i(483195),
  ep = e.i(454865),
  ex = e.i(918500),
  e_ = e.i(306186),
  ev = e.i(36696),
  eb = e.i(292626),
  ej = e.i(887384);
 let ey = 10 * v.o;

 function ew(e, t) {
  return e.start_ts - ey <= t && t < e.end_ts
 }
 let eN = new Set(["connecting", "waitingForHost", "joined", "removedByHost"]);

 function ek(e) {
  let t = e.speech_meta;
  return !!(t?.speech_start_info?.is_live || t?.speech_start_info?.has_started || (t?.duration ?? 0) > 0)
 }

 function eS({
  startDate: e,
  endDate: t,
  cacheKey: a,
  additionalOptions: n
 }) {
  let {
   data: i,
   error: r,
   isLoading: s,
   isFetching: o,
   isPlaceholderData: d,
   refetch: c
  } = (0, z.f)((0, y.Q)({
   start_ts: e,
   end_ts: t,
   sync_calendar: !1,
   cacheKey: a,
   additionalOptions: n
  })), u = i?.agenda_items, m = (0, l.useMemo)(() => u?.toSorted((e, t) => e.start_ts - t.start_ts), [u]);
  return {
   allAgendaItems: u,
   sortedAgendaItems: m,
   error: r,
   isLoading: s,
   isFetching: o,
   isPlaceholderData: d,
   refetch: c
  }
 }

 function eC(e) {
  let t = (0, i.y)(b.f);
  return (0, l.useCallback)(e => (function(e, t, a, n) {
   if (n || t >= e.end_ts) return !0;
   let i = (0, N.N)(a);
   return !!i && "scheduled" !== i.phase && (!!eN.has(i.phase) || "issue" === i.phase && null != i.copyKey || !!e.speech_meta?.otid)
  })(e, Date.now() / v.d, (0, e_.K)(e, t), ek(e)), [t, e])
 }

 function eP() {
  let e = (0, ev.f)(),
   t = (0, l.useMemo)(() => (0, ep.R)((0, O.f)(), "yyyy-MM-dd"), [e]),
   {
    startDate: a,
    endDate: n
   } = (0, l.useMemo)(() => {
    let e = new Date;
    return {
     startDate: (0, eh.f)((0, O.f)()),
     endDate: (0, eh.f)((0, ef.f)(e, 7))
    }
   }, [t]),
   {
    allAgendaItems: i,
    sortedAgendaItems: r,
    error: s,
    isLoading: o,
    isFetching: d,
    refetch: c
   } = eS({
    startDate: a,
    endDate: n
   }),
   u = eC(e),
   m = (0, l.useMemo)(() => r?.filter(e => !u(e)), [r, u]);
  return {
   allAgendaItems: i,
   error: s,
   isLoading: o,
   isFetching: d,
   refetch: c,
   agendaItems: m,
   filteredAgendaItems: m
  }
 }

 function eE() {
  let {
   agendaItems: e,
   isLoading: t
  } = eP();
  return !t && e?.length === 0
 }

 function eT() {
  let e = (0, _.d)(),
   t = (0, ev.f)(),
   a = (0, i.y)(ea),
   n = (0, i.y)(ei),
   r = (0, l.useMemo)(() => (0, ep.R)((0, O.f)(), "yyyy-MM-dd"), [t]),
   s = (0, l.useMemo)(() => (0, I.f)(a ?? (0, O.f)()), [a]),
   {
    startDate: o,
    endDate: d,
    cacheKey: c,
    isDefaultWindow: u
   } = (0, l.useMemo)(() => {
    let e, t, n, i, r, l;
    return e = new Date, t = (0, O.f)(), n = a && (0, ex.f)(a, e) && (0, ej.f)(a, t), i = (0, ex.f)(s, e) && !n, r = (0, eh.f)(i ? t : (0, I.f)(s)), {
     startDate: r,
     endDate: l = (0, eh.f)((0, eb.f)(s)),
     isDefaultWindow: i,
     cacheKey: `homepage-upcoming-clean-calendar-modal:${r}:${l}`
    }
   }, [s, a, r]),
   {
    allAgendaItems: m,
    sortedAgendaItems: f,
    isLoading: h,
    isFetching: g,
    isPlaceholderData: p
   } = eS({
    startDate: o,
    endDate: d,
    cacheKey: c,
    additionalOptions: u ? {
     placeholderData: () => e.getQueryData(y.r)
    } : void 0
   }),
   x = eC(t),
   v = (0, l.useMemo)(() => f?.filter(e => (0, ex.f)(new Date(1e3 * e.start_ts), s) && (!u || !x(e))), [f, s, u, x]),
   b = (0, l.useMemo)(() => "all_meetings" === n ? v : v?.filter(e => null !== e.conf_join_url), [v, n]);
  return {
   allAgendaItems: m,
   isLoading: h,
   isFetching: g,
   isPlaceholderData: p,
   agendaItems: v,
   filteredAgendaItems: b,
   isDefaultWindow: u,
   listMonth: s,
   isPastMeeting: x
  }
 }

 function eM({
  "data-testid": e = "clean-upcoming-refresh-button",
  side: a
 }) {
  let r = (0, L.r)("home.upcoming"),
   s = (0, _.d)(),
   o = (0, eg.f)(),
   [d, c] = (0, i.q)(K.f),
   [u, m] = (0, i.q)(er),
   f = r("sync_calendar"),
   h = r("sync_calendar_syncing_tooltip"),
   g = r("sync_calendar_error"),
   p = u ? o(u) : "",
   x = function({
    lastSyncedAt: e,
    relativeSyncedTime: t,
    syncCalendarLabel: a,
    t: n
   }) {
    return e ? n("sync_calendar_last_synced", {
     time: t.charAt(0).toLowerCase() + t.slice(1)
    }) : a
   }({
    lastSyncedAt: u,
    relativeSyncedTime: p,
    syncCalendarLabel: f,
    t: r
   }),
   v = (0, l.useCallback)(async () => {
    (0, R.z)("General_ButtonAction", {
     UIElementID: "calendarSyncClean",
     UIInteractionType: D.iJ.primaryActivate
    });
    try {
     c(!0), await (0, em.TI)({
      query: {
       start_ts: (0, eh.f)((0, O.f)()),
       end_ts: (0, eh.f)((0, ef.f)(new Date, 7)),
       sync_calendar: !0
      },
      throwOnError: !0
     }), m(new Date), s.invalidateQueries({
      queryKey: y.r
     })
    } catch {
     (0, ed.a)((0, t.jsx)(ec.F, {
      description: g,
      descriptionContainerClassName: "flex items-center justify-center text-sm font-semibold"
     }))
    } finally {
     c(!1)
    }
   }, [s, c, m, g]);
  return (0, t.jsx)(E.f, {
   caption: function({
    isSyncing: e,
    syncCalendarSyncingTooltipLabel: t,
    syncCalendarLastSyncedLabel: a
   }) {
    return e ? t : a
   }({
    isSyncing: d,
    syncCalendarSyncingTooltipLabel: h,
    syncCalendarLastSyncedLabel: x
   }),
   side: a,
   children: (0, t.jsx)(C.f, {
    "aria-label": f,
    variant: "tertiarySubtle",
    "data-testid": e,
    disabled: d,
    onClick: v,
    children: (0, t.jsx)(eu.f, {
     size: 20,
     className: (0, n.P)(d && "animate-spin")
    })
   })
  })
 }
 var eD = e.i(39674),
  eR = e.i(533653),
  ez = e.i(717579),
  eA = e.i(140789),
  eI = e.i(291920),
  eO = e.i(439927),
  eF = e.i(451593),
  eL = e.i(264695),
  e$ = e.i(265037),
  eq = e.i(162145),
  eB = e.i(745892),
  eU = e.i(364660),
  eG = e.i(856333),
  eK = e.i(450232),
  eV = e.i(538627),
  eQ = e.i(606339),
  eW = e.i(461006),
  eY = e.i(482427);

 function eH(e) {
  let a = e?.persistOnChange ?? !1,
   n = (0, L.r)("home.upcoming.notetaker_settings"),
   i = (0, _.d)(),
   r = (0, Q.f)(),
   {
    workspace: s,
    isLoading: o
   } = (0, eV.f)(),
   {
    user: d
   } = (0, eK.f)(),
   c = d?.agenda_settings?.auto_share_allowed_options,
   {
    autojoinEnforced: u,
    autojoinValue: m
   } = (0, eq.f)(),
   f = (0, Z.f)(),
   h = (0, eU.f)(m, u),
   g = (0, eG.J)(r.domains),
   {
    emailMeta: p
   } = (0, eF.f)(),
   x = p?.is_personal === !0,
   v = (0, l.useMemo)(() => (0, eB.f)(x).map(e => ({
    value: e.value,
    label: (0, eW.f)(e.text.replace("{{ domainString }}", g), g)
   })), [x, g]),
   b = (0, l.useMemo)(() => {
    let e = (0, eY.L)(c);
    return (0, eY.f)({
     workspace: s,
     filters: {
      customFilter: (t, a) => (t !== eO.f.DOMAIN || !x) && e(t, a)
     }
    })
   }, [s, x, c]),
   {
    formattedAutoshareOptions: j
   } = (0, eQ.f)({
    workspace: s,
    autoshareOptions: b,
    boldDomains: !0
   }),
   w = r.isLoading || o,
   N = (0, l.useMemo)(() => w ? void 0 : (v.find(e => e.value === r.auto_start_enum) ?? v[0])?.value, [v, r.auto_start_enum, w]),
   k = (0, l.useMemo)(() => (function({
    isProfileLoading: e,
    shareType: t,
    shareOptions: a
   }) {
    if (e) return;
    let n = a.find(e => e.value === t) ?? a[0];
    return n?.value
   })({
    isProfileLoading: w,
    shareType: r.share_type,
    shareOptions: j
   }), [j, r.share_type, w]),
   S = (0, l.useRef)(!1),
   [C, P] = (0, l.useState)(() => N),
   [E, T] = (0, l.useState)(() => k),
   M = (0, l.useRef)({
    join: N,
    share: k
   }),
   D = (0, l.useRef)(!1),
   [R, z] = (0, l.useState)(!1);
  (0, l.useEffect)(() => {
   S.current || void 0 !== N && void 0 !== k && (P(N), T(k), M.current = {
    join: N,
    share: k
   }, S.current = !0)
  }, [N, k]);
  let A = function({
    isVirtualAssistantDisabled: e,
    autojoinEnforced: t,
    autojoinValue: a
   }) {
    return e || t && "" !== a
   }({
    isVirtualAssistantDisabled: f,
    autojoinEnforced: u,
    autojoinValue: m
   }),
   I = C !== N || E !== k || R,
   {
    mutateAgendaSettings: O,
    isPending: F
   } = (0, eL._)(),
   {
    mutateAsync: $,
    isPending: q
   } = (0, e$.f)({
    onSuccess: () => {}
   }),
   [B, U] = (0, l.useState)(!1),
   G = (0, l.useCallback)(() => {
    (0, ed.a)((0, t.jsx)(ec.F, {
     description: n("save_error")
    }), {
     duration: 5e3
    })
   }, [n]),
   K = (0, l.useCallback)(async (e, t) => {
    await O({
     updates: function({
      nextJoinValue: e,
      nextShareValue: t
     }) {
      return {
       auto_start_enum: e,
       share_type: t,
       ...t === eO.f.OFF && {
        auto_share_in_meeting_chat: !1
       }
      }
     }({
      nextJoinValue: e,
      nextShareValue: t
     })
    }), i.invalidateQueries({
     queryKey: y.r
    }), M.current = {
     join: e,
     share: t
    }
   }, [O, i]),
   V = (0, l.useCallback)(async (e, t, a) => {
    let n = t === eO.f.OFF && (M.current.share !== eO.f.OFF || D.current);
    U(!0);
    try {
     try {
      await K(e, t)
     } catch (e) {
      throw a?.(), e
     }
     D.current = n, z(n), n && (await $({
      share_chat_to_zoom: !1
     }), D.current = !1, z(!1))
    } finally {
     U(!1)
    }
   }, [K, $]),
   W = (0, l.useRef)(Promise.resolve()),
   Y = (0, l.useRef)(0),
   H = (0, l.useCallback)((e, t) => {
    let a = ++Y.current;
    W.current = W.current.then(() => V(e, t, () => {
     a === Y.current && (P(M.current.join), T(M.current.share))
    })).catch(G)
   }, [V, G]),
   J = (0, l.useCallback)(e => {
    let t = v.find(t => t.value === e);
    t && (P(t.value), a && void 0 !== E && H(t.value, E))
   }, [v, a, E, H]),
   X = (0, l.useCallback)(e => {
    T(e), a && void 0 !== C && H(C, e)
   }, [a, C, H]),
   ee = (0, l.useCallback)(async () => {
    void 0 !== C && void 0 !== E && await V(C, E)
   }, [C, E, V]);
  return {
   joinOptions: v,
   joinValue: C,
   setJoinValue: J,
   isJoinDisabled: A,
   joinTooltip: h,
   isVirtualAssistantDisabled: f,
   isProfileLoading: r.isLoading,
   shareOptions: j,
   shareValue: E,
   setShareValue: X,
   isDirty: I,
   isSaving: B || F || q,
   save: ee
  }
 }
 var eZ = e.i(784682);

 function eJ(e, t) {
  t && (0, R.z)("General_ItemSelectorOpen", {
   UIElementID: e
  })
 }

 function eX() {
  let e = eH({
   persistOnChange: !0
  });
  return (0, t.jsx)(e0, {
   settings: e
  })
 }

 function e0({
  settings: e
 }) {
  let a = (0, L.r)("home.upcoming.notetaker_settings"),
   n = (0, l.useId)(),
   {
    joinOptions: i,
    joinValue: r,
    setJoinValue: s,
    isJoinDisabled: o,
    joinTooltip: d,
    isVirtualAssistantDisabled: c,
    isProfileLoading: u,
    shareOptions: m,
    shareValue: f,
    setShareValue: h
   } = e;
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsxs)("section", {
    className: "flex flex-col gap-3 py-3",
    children: [(0, t.jsxs)("div", {
     className: "flex flex-col gap-0.5",
     children: [(0, t.jsx)("div", {
      id: `${n}-join-label`,
      className: "text-sm font-semibold text-clean-foreground",
      children: a("join_label")
     }), (0, t.jsx)("div", {
      id: `${n}-join-description`,
      className: "text-sm text-clean-secondary-foreground",
      children: a("join_description")
     })]
    }), (0, t.jsx)(E.f, {
     caption: d,
     side: "bottom",
     disabled: !o || !d,
     children: (0, t.jsx)(eZ.f, {
      className: "w-full",
      variant: "field",
      options: i,
      value: r,
      onOpenChange: e => eJ("autoJoin", e),
      onChange: s,
      placeholder: a("join_label"),
      "aria-labelledby": `${n}-join-label`,
      "aria-describedby": `${n}-join-description`,
      disabled: o || u,
      "data-testid": "notetaker-settings-join-select"
     })
    })]
   }), (0, t.jsxs)("section", {
    className: "flex flex-col gap-3 py-3",
    children: [(0, t.jsxs)("div", {
     className: "flex flex-col gap-0.5",
     children: [(0, t.jsx)("div", {
      id: `${n}-share-label`,
      className: "text-sm font-semibold text-clean-foreground",
      children: a("share_label")
     }), (0, t.jsx)("div", {
      id: `${n}-share-description`,
      className: "text-sm text-clean-secondary-foreground",
      children: a("share_description")
     })]
    }), (0, t.jsx)(eZ.f, {
     className: "w-full",
     variant: "field",
     multiline: !0,
     options: m,
     value: f,
     onOpenChange: e => eJ("notetakerAutoShare", e),
     onChange: h,
     placeholder: a("share_label"),
     "aria-labelledby": `${n}-share-label`,
     "aria-describedby": `${n}-share-description`,
     disabled: c || u,
     "data-testid": "notetaker-settings-share-select"
    })]
   })]
  })
 }

 function e1({
  isOpen: e,
  onOpenChange: a
 }) {
  return (0, t.jsx)(eA.SectionalErrorBoundary, {
   loggerName: "notetaker-settings",
   children: e ? (0, t.jsx)(e2, {
    onOpenChange: a
   }) : null
  })
 }

 function e2({
  onOpenChange: e
 }) {
  let a = (0, L.r)("common.button"),
   n = (0, L.r)("home.upcoming.notetaker_settings"),
   i = eH(),
   {
    isDirty: r,
    isSaving: s,
    isProfileLoading: o,
    save: d
   } = i,
   {
    status: c
   } = (0, eR.D)(),
   u = (0, Q.f)(),
   m = u.connectedToGoogleCalendar || u.connectedToMicrosoftCalendar;
  (0, l.useEffect)(() => {
   c === eR.T.CONNECTED_NOT_CONFIRMED && m && (0, R.z)("OA_SettingsPopup_Impression", {})
  }, [c, m]);
  let f = async () => {
   (0, R.z)("OA_SettingsPopup_Confirm_Granular", {
    GranularAutoJoin: i.joinValue,
    autoShare: i.shareValue ? (0, eI.f)(i.shareValue) : void 0
   });
   try {
    await d(), e(!1)
   } catch {
    (0, ed.a)((0, t.jsx)(ec.F, {
     description: n("save_error")
    }), {
     duration: 5e3
    })
   }
  };
  return (0, t.jsx)(ez.f, {
   closeTooltip: a("close"),
   isOpen: !0,
   onOpenChange: e,
   title: n("title"),
   size: "cleanSm",
   "data-testid": "notetaker-settings-modal",
   Footer: (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)(eD.T, {
     variant: "outline",
     onClick: () => e(!1),
     "data-testid": "notetaker-settings-cancel-button",
     children: a("cancel")
    }), (0, t.jsx)(eD.T, {
     variant: "primary",
     disabled: !r || s || o,
     onClick: f,
     "data-testid": "notetaker-settings-save-button",
     children: n("save")
    })]
   }),
   children: (0, t.jsx)("div", {
    "data-testid": "notetaker-settings-content",
    children: (0, t.jsx)("div", {
     className: "flex flex-col p-4",
     children: (0, t.jsx)(e0, {
      settings: i
     })
    })
   })
  })
 }
 var e4 = e.i(562208),
  e3 = e.i(375398),
  e5 = e.i(953470),
  e6 = e.i(721753),
  e9 = e.i(271958),
  e7 = e.i(974809),
  e8 = e.i(42122),
  te = e.i(116576),
  tt = e.i(659708);
 let ta = new Date(2016, 0, 1);

 function tn() {
  let {
   user: e,
   isLoading: t
  } = (0, eK.f)(), {
   workspace: a,
   hasWorkspace: n
  } = (0, eV.f)(), i = e?.date_joined;
  return (0, l.useMemo)(() => {
   if (t || null === n) return (0, X.f)(ta);
   let e = [];
   if (i) {
    let t = (0, tt.f)(i);
    (0, te.f)(t) && e.push(t)
   }
   if (n && null != a) {
    let {
     created_at: t
    } = a, n = new Date(1e3 * t);
    (0, te.f)(n) && e.push(n)
   }
   if (0 === e.length) return (0, X.f)(ta);
   let r = e.reduce((e, t) => t < e ? t : e);
   return (0, X.f)(r)
  }, [i, a, n, t])
 }

 function ti({
  width: e,
  onDaySelected: a,
  "data-testid": n = "calendar-modal-mini-calendar"
 }) {
  let {
   labels: r,
   formatMonthYear: s,
   formatYear: o,
   formatDayLabel: d,
   formatMonth: c
  } = (0, e8.f)(), [u, m] = (0, i.q)(ea), [f, h] = (0, i.q)(en), g = tn(), p = (0, $.f)("meetings_tab_notetaker_debug"), x = (0, i.y)(V.f), _ = p && x, v = (0, O.f)(), b = (0, I.f)((0, e9.f)(v, 12));
  return (0, l.useEffect)(() => {
   u && h(e => (0, ex.f)(u, e) ? e : (0, I.f)(u))
  }, [u, h]), (0, t.jsx)(e6.f, {
   month: f,
   value: u,
   onMonthChange: h,
   onDayClick: e => {
    (0, R.z)((0, D.f3)({
     daysFromToday: (0, A.f)(e, v),
     IsNotetakerDebugEnabled: _
    })), m((0, X.f)(e)), a?.()
   },
   labels: r,
   formatMonthYear: s,
   formatYear: o,
   formatDayLabel: d,
   formatMonth: c,
   isDateDisabled: e => (0, ej.f)(e, g),
   minMonth: (0, I.f)(g),
   maxMonth: b,
   width: e,
   showTodayIndicator: !0,
   persistTodayIndicator: !0,
   onTodayClick: e => {
    (0, R.z)((0, D.Kx)()), u && (0, e7.f)(u, e) || m(e), a?.()
   },
   "data-testid": n
  })
 }
 let tr = `${e4.A.SETTINGS_MEETINGS}#notetaker-auto-join-setting`;

 function ts() {
  let e = (0, L.r)("home.upcoming"),
   a = (0, e3.f)("(min-width: 768px) and (min-height: 640px)");
  return (0, t.jsxs)("aside", {
   className: "hidden min-h-0 flex-col border-b border-clean-border-subtle px-4 pt-3 pb-4 calendar-pane:flex calendar-pane:border-r calendar-pane:border-b-0",
   "data-testid": "calendar-modal-calendar-pane",
   children: [(0, t.jsx)("div", {
    children: (0, t.jsx)(ti, {
     "data-testid": "calendar-modal-mini-calendar"
    })
   }), a && (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsxs)("div", {
     className: "-mx-4 mt-4 flex min-h-0 flex-col overflow-y-auto border-t border-clean-border-subtle px-5 pt-4",
     children: [(0, t.jsx)("h3", {
      className: "pb-2 text-base font-semibold text-clean-popover-foreground",
      children: e("notetaker_settings.quick_settings_title")
     }), (0, t.jsx)(eX, {})]
    }), (0, t.jsx)("div", {
     className: "-mx-4 -mb-4 mt-auto shrink-0 border-t border-clean-border-subtle p-2",
     children: (0, t.jsx)(eD.T, {
      variant: "tertiarySubtle",
      iconStart: (0, t.jsx)(M.f, {
       size: 20
      }),
      className: "w-full justify-center",
      "data-testid": "calendar-modal-advanced-settings-button",
      onClick: () => {
       (0, e5.L)(e => {
        e.open(tr, "_blank", "noopener,noreferrer")
       })
      },
      children: e("advanced_settings")
     })
    })]
   })]
  })
 }
 var tl = e.i(743651),
  to = e.i(795170),
  td = e.i(616179);

 function tc({
  className: e,
  "data-testid": a = "clean-day-separator",
  "data-flip-id": i
 }) {
  return (0, t.jsx)("div", {
   "aria-hidden": "true",
   className: (0, n.P)("mx-3 my-1 h-px shrink-0 bg-repeat-x [background-image:linear-gradient(to_right,var(--clean-border-subtle)_3.5px,transparent_3.5px)] [background-size:7px_1px]", e),
   "data-testid": a,
   "data-flip-id": i
  })
 }
 var tu = e.i(339068),
  tm = e.i(537846),
  tf = e.i(809371),
  th = e.i(487716),
  tg = e.i(546198),
  tp = e.i(823314),
  tx = e.i(755027);
 let t_ = "w-full justify-center gap-1";

 function tv({
  title: e,
  subtitle: a,
  testId: n
 }) {
  let i = (0, L.r)("home.upcoming"),
   {
    userId: r
   } = (0, eK.f)(),
   {
    isApplicationVisible: s,
    isLoading: o
   } = (0, th.f)(),
   {
    handleConnectCalendar: d,
    isUpdatingAgendaSettings: c
   } = (0, tf.f)(),
   [u, m] = (0, l.useState)(null),
   {
    connectGoogleCalendar: f,
    isConnectingGoogleCalendar: h,
    isPendingGoogleCalendar: g
   } = (0, tp._)({
    userid: r,
    screen: "myAgenda",
    requestedPermissions: {
     contacts: !1
    },
    onSuccess: d
   }),
   {
    connectMicrosoftCalendar: p,
    isConnectingMicrosoftCalendar: x
   } = (0, tx.f)({
    userid: r,
    screen: "myAgenda",
    onSuccess: d
   }),
   {
    showAuthPopupErrorToast: _
   } = (0, tg.f)("Google"),
   v = e => {
    e instanceof tp.C && e.source?.error === "access_denied" || _(e)
   },
   {
    showAuthPopupErrorToast: b
   } = (0, tg.f)("Microsoft"),
   j = h || g || x || c,
   [y, w] = (0, l.useState)(j);
  y !== j && (w(j), j || m(null));
  let N = !o && s("google"),
   k = !o && s("microsoft");
  return (0, t.jsxs)("div", {
   className: "flex flex-col items-center px-1.5 pt-2.5 pb-4",
   "data-testid": n,
   children: [(0, t.jsxs)("div", {
    className: "flex flex-col items-center gap-1 pb-6 text-center",
    children: [(0, t.jsx)("span", {
     className: "text-md font-semibold text-clean-foreground",
     children: e
    }), (0, t.jsx)("span", {
     className: "text-sm text-clean-secondary-foreground",
     children: a
    })]
   }), (0, t.jsxs)("div", {
    className: "flex w-full max-w-[320px] flex-col gap-3",
    "data-tutorial": "get-started-popup-calendar-connect-tutorial",
    children: [N && (0, t.jsx)(eD.T, {
     variant: "outlineSurface",
     className: t_,
     iconStart: (0, t.jsx)(tu.f, {
      width: 20,
      height: 20
     }),
     disabled: j && "google" !== u,
     loading: j && "google" === u,
     onClick: () => {
      m("google"), f().catch(v)
     },
     "data-testid": `${n}-google`,
     children: i("connect_google")
    }), k && (0, t.jsx)(eD.T, {
     variant: "outlineSurface",
     className: t_,
     iconStart: (0, t.jsx)(tm.f, {
      width: 20,
      height: 20
     }),
     disabled: j && "microsoft" !== u,
     loading: j && "microsoft" === u,
     onClick: () => {
      m("microsoft"), p().catch(b)
     },
     "data-testid": `${n}-outlook`,
     children: i("connect_outlook")
    })]
   })]
  })
 }

 function tb() {
  let e = (0, L.r)("home.upcoming"),
   {
    connectedCalendarAccounts: a
   } = (0, Q.f)();
  return (0, t.jsx)(tv, {
   title: e("empty_title"),
   subtitle: e.rich("empty_no_upcoming", {
    calendarAccounts: a,
    bold: e => (0, t.jsx)("strong", {
     children: e
    })
   }),
   testId: "empty-meeting"
  })
 }
 let tj = "pt-3",
  ty = "text-[13px] leading-5 font-regular text-clean-muted-foreground",
  tw = "p-3 upcoming-stack:-mx-3",
  tN = "rounded-lg before:pointer-events-none before:absolute before:inset-x-0 before:inset-y-0 before:-z-10 before:rounded-lg before:transition-colors before:content-[''] hover:before:bg-clean-interaction-hover after:pointer-events-none after:absolute after:inset-x-3 after:bottom-0 after:h-px after:bg-clean-border-subtle after:content-[''] last:after:hidden hover:after:hidden [&:has(+:hover)]:after:hidden",
  tk = 'after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:content-[""] after:bg-[linear-gradient(to_bottom,var(--clean-surface),transparent)]';

 function tS({
  dateLabel: e,
  children: a,
  className: i,
  sticky: r = !0,
  labelPlacement: s = "rail",
  stacked: o,
  flipId: d,
  scrollContainerRef: c,
  ...u
 }) {
  let m = (0, l.useRef)(null),
   f = function(e, t, a) {
    let [n, i] = (0, l.useState)(!1);
    return (0, l.useEffect)(() => {
     let n = e.current,
      r = n?.parentElement,
      s = t?.current,
      l = n?.ownerDocument.defaultView;
     if (!a || !n || !r || !s || !l) return;
     let o = () => {
      let e = Number.parseFloat(l.getComputedStyle(r).paddingTop) || 0,
       t = r.getBoundingClientRect().top + e;
      i(s.scrollTop > 0 && n.getBoundingClientRect().top > t + .5)
     };
     o(), s.addEventListener("scroll", o, {
      passive: !0
     });
     let d = "u" < typeof ResizeObserver ? null : new ResizeObserver(o);
     return d?.observe(r), d?.observe(s), () => {
      s.removeEventListener("scroll", o), d?.disconnect()
     }
    }, [a, e, t]), a && n
   }(m, c, "top" === s || r && !0 === o);
  if ("top" === s) return (0, t.jsxs)("div", {
   className: (0, n.P)("flex flex-col", i),
   "data-testid": "clean-upcoming-day-row",
   ...u,
   children: [(0, t.jsx)("div", {
    className: (0, n.P)("px-3 pb-2 text-sm font-semibold", 'sticky top-0 z-10 mb-2 pb-0 bg-clean-surface before:absolute before:inset-x-0 before:bottom-full before:h-6 before:bg-clean-surface before:content-[""]', f && [tk, "after:h-10"], "text-clean-foreground"),
    ref: m,
    "data-sticky-fade": f || void 0,
    "data-testid": "clean-upcoming-day-rail",
    children: e.date ? (0, t.jsxs)(t.Fragment, {
     children: [e.day, (0, t.jsxs)("span", {
      className: ty,
      children: [", ", e.date]
     })]
    }) : e.day
   }), (0, t.jsx)("div", {
    className: "flex flex-col gap-0",
    children: a
   })]
  });
  let h = !0 === o,
   g = !1 === o;
  return (0, t.jsxs)("div", {
   className: (0, n.P)(h && "flex flex-col gap-1", g && "grid grid-cols-[96px_minmax(0,1fr)] gap-0", void 0 === o && "flex flex-col gap-1 upcoming-rail:grid upcoming-rail:grid-cols-[96px_minmax(0,1fr)] upcoming-rail:gap-0", i),
   "data-testid": "clean-upcoming-day-row",
   ...u,
   children: [(0, t.jsx)("div", {
    className: (0, n.P)("text-sm leading-5 font-semibold", r && h && 'sticky top-0 z-10 -mx-5 px-5 mb-1 bg-clean-surface before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-px before:bg-clean-surface before:content-[""]', f && [tk, "after:h-[22px]"], "text-clean-foreground"),
    ref: m,
    "data-sticky-fade": f || void 0,
    "data-testid": "clean-upcoming-day-rail",
    children: (0, t.jsxs)("div", {
     className: (0, n.P)(h && "block", g && (0, n.P)("flex flex-col pl-3", tj), void 0 === o && (0, n.P)("flex flex-col pl-3 upcoming-stack:block upcoming-stack:pl-0 upcoming-stack:pt-0", tj), r && "sticky top-0"),
     children: [(0, t.jsx)("span", {
      className: "inline-block self-start",
      "data-flip-id": d ? `day-${d}` : void 0,
      children: e.day
     }), e.date ? (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsxs)("span", {
       className: (0, n.P)(ty, g && "hidden", void 0 === o && "upcoming-rail:hidden"),
       "data-flip-id": d ? `comma-${d}` : void 0,
       children: [",", " "]
      }), (0, t.jsx)("span", {
       className: (0, n.P)("inline-block self-start", ty),
       "data-flip-id": d ? `date-${d}` : void 0,
       children: e.date
      })]
     }) : null]
    })
   }), (0, t.jsx)("div", {
    className: "flex flex-col gap-0",
    children: a
   })]
  })
 }
 var tC = e.i(691260);

 function tP({
  animated: e,
  className: a
 }) {
  return (0, t.jsxs)("div", {
   className: (0, n.P)("flex min-w-0 items-center justify-between gap-3", a),
   "data-testid": "clean-upcoming-meeting-skeleton",
   children: [(0, t.jsxs)("div", {
    className: "flex min-w-0 flex-1 flex-col gap-1",
    children: [(0, t.jsx)("div", {
     className: "flex h-5 items-center",
     children: (0, t.jsx)(tC.f, {
      animated: e,
      className: "h-3.5 w-[180px] max-w-full"
     })
    }), (0, t.jsxs)("div", {
     className: "flex h-5 min-w-0 items-center gap-1.5",
     children: [(0, t.jsx)(tC.f, {
      animated: e,
      className: "h-2.5 w-14 shrink-0"
     }), (0, t.jsx)(tC.f, {
      animated: e,
      className: "h-2.5 w-[160px] min-w-0 shrink"
     })]
    })]
   }), (0, t.jsx)(tC.f, {
    animated: e,
    className: "h-[18px] w-8 shrink-0 rounded-full opacity-80"
   })]
  })
 }

 function tE({
  animated: e,
  className: a,
  meetingCount: n = 1,
  labelPlacement: i = "rail"
 }) {
  let r = "top" === i ? {
    day: (0, t.jsx)(tC.f, {
     animated: e,
     className: "h-4 w-[140px]"
    }),
    date: null
   } : {
    day: (0, t.jsx)(tC.f, {
     animated: e,
     className: "h-3 w-[30px] upcoming-stack:h-4 upcoming-stack:w-[140px]"
    }),
    date: (0, t.jsx)("div", {
     className: "pt-1.5 upcoming-stack:hidden",
     children: (0, t.jsx)(tC.f, {
      animated: e,
      className: "h-2.5 w-10 opacity-60"
     })
    })
   },
   s = "top" === i ? "p-3" : tw;
  return (0, t.jsx)(tS, {
   sticky: !1,
   className: a,
   labelPlacement: i,
   dateLabel: r,
   children: Array.from({
    length: n
   }, (a, n) => (0, t.jsx)(tP, {
    animated: e,
    className: s
   }, n))
  })
 }

 function tT() {
  let e = !(0, m.p)();
  return (0, t.jsx)("div", {
   className: "h-[226px] overflow-hidden",
   "data-testid": "clean-upcoming-loading",
   "aria-hidden": "true",
   children: (0, t.jsx)("div", {
    className: "flex flex-col",
    children: Array.from({
     length: 3
    }, (a, n) => (0, t.jsxs)(l.Fragment, {
     children: [n > 0 && (0, t.jsx)(tc, {}), (0, t.jsx)(tE, {
      animated: e
     })]
    }, `upcoming-skeleton-row-${n}`))
   })
  })
 }
 var tM = e.i(273289),
  tD = e.i(84669),
  tD = tD,
  tR = e.i(84016),
  tz = e.i(702790),
  tA = e.i(833581),
  tI = e.i(828457),
  tO = e.i(923365),
  tF = e.i(881200),
  tL = e.i(393710),
  t$ = e.i(678044),
  tq = e.i(329030);

 function tB(e) {
  let t = (0, G.V)(e);
  return "zoom" === t.key ? {
   ...t,
   Icon: tq.f
  } : t
 }
 var tU = e.i(656435),
  tG = e.i(57993);

 function tK(e) {
  let [t, a] = (0, l.useState)(!1);
  return {
   open: t,
   onOpenChange: t => {
    let n = e();
    a(t && !!n && n.scrollWidth > n.clientWidth)
   }
  }
 }
 var tV = e.i(696511),
  tQ = e.i(144499),
  tW = e.i(340862),
  tY = e.i(610387);
 let tH = f.U,
  tZ = {
   duration: .2,
   delay: .06,
   ease: tH
  },
  tJ = {
   duration: .14,
   ease: tH
  };

 function tX(e) {
  let {
   openZoomAuthorizationPage: t
  } = (0, tY.f)();
  return (0, l.useEffect)(() => {
   (0, R.z)((0, D.fQ)({
    Screen: e,
    ThirdPartyService: "zoom",
    ThirdPartyServiceCategory: "videoMeeting"
   }))
  }, [e]), () => {
   (0, R.z)((0, D.Cm)({
    Screen: e,
    ThirdPartyService: "zoom",
    ThirdPartyServiceCategory: "videoMeeting",
    ThirdPartyServiceOperation: "connect"
   })), t()
  }
 }

 function t0({
  className: e,
  ...a
 }) {
  let i = tX("meetingsTabMeetingCard");
  return (0, t.jsx)("button", {
   type: "button",
   className: (0, n.P)("relative z-10 min-w-0 cursor-pointer truncate text-left underline", e),
   "data-testid": "clean-zoom-connect-link",
   ...a,
   onClick: i
  })
 }

 function t1() {
  let e = (0, L.r)("home.upcoming"),
   a = (0, tW.f)(),
   n = tX("meetingsTabZoomBanner"),
   i = {
    duration: 0
   };
  return (0, t.jsx)(tQ.f.div, {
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
    opacity: 0,
    transition: a ? i : tJ
   },
   transition: a ? i : tZ,
   className: "relative z-10 overflow-hidden",
   "data-testid": "clean-zoom-connect-banner",
   children: (0, t.jsxs)(tQ.f.div, {
    initial: !a && {
     y: -4
    },
    animate: {
     y: 0
    },
    exit: {
     y: a ? 0 : -4,
     transition: a ? i : tJ
    },
    transition: a ? i : tZ,
    className: "flex items-center justify-between gap-4 px-3 pb-[15px] pt-[7px]",
    children: [(0, t.jsxs)("div", {
     className: "flex min-w-0 flex-1 items-center gap-2",
     children: [(0, t.jsx)(tq.f, {
      size: 20,
      className: "shrink-0"
     }), (0, t.jsxs)("div", {
      className: "min-w-0 flex-1",
      children: [(0, t.jsx)("div", {
       className: "text-sm font-semibold text-clean-foreground",
       children: e("zoom_connect_title")
      }), (0, t.jsx)("div", {
       className: "text-sm text-clean-secondary-foreground",
       children: e("zoom_connect_subtitle")
      })]
     })]
    }), (0, t.jsx)(eD.T, {
     variant: "inverse",
     "data-testid": "clean-zoom-connect-cta",
     onClick: n,
     children: e("zoom_connect_cta")
    })]
   })
  })
 }
 var t2 = e.i(124447),
  t4 = e.i(474321),
  t3 = e.i(18995),
  t5 = e.i(71143),
  t6 = e.i(527733),
  t9 = e.i(609311),
  t7 = e.i(166927),
  t8 = e.i(196897),
  ae = e.i(93436),
  at = e.i(679308),
  aa = e.i(89728);

 function an({
  shareeCandidatePermission: e,
  handlePermissionChange: a,
  onPermissionSelect: n
 }) {
  let i = (0, L.r)("sharing"),
   r = t8.X.filter(e => "deleted" !== e.value).map(({
    value: e,
    labelKey: t,
    descriptionKey: a
   }) => ({
    value: e,
    label: i(t),
    description: a ? i(a) : void 0
   }));
  return (0, t.jsxs)("div", {
   className: "flex justify-between items-center text-sm my-6",
   children: [(0, t.jsx)("p", {
    className: "font-semibold",
    children: i("searchAndShare.permissionLevel")
   }), (0, t.jsx)(eZ.f, {
    "data-testid": "share-candidate-permission-select",
    variant: "tertiary",
    multiline: !0,
    options: r,
    onOpenChange: e => eJ("SharePermission", e),
    onChange: e => {
     "deleted" !== e && (a(e), n?.(e))
    },
    placeholder: i("searchAndShare.selectPermission"),
    value: e
   })]
  })
 }
 var ai = e.i(268056),
  ar = e.i(965275);

 function as({
  label: e,
  person: a,
  group: n,
  slackChannel: i,
  isInvalid: r,
  onRemove: s,
  disabled: l
 }) {
  return (0, t.jsx)(ai.z, {
   className: r ? void 0 : "!bg-clean-secondary",
   appendStart: function({
    person: e,
    group: a,
    slackChannel: n
   }) {
    return e ? (0, t.jsx)(tM.E, {
     imageUrl: e.avatar_url ?? void 0,
     name: e.user_email,
     size: "xxxs"
    }) : a ? a.avatar_url ? (0, t.jsx)(tM.E, {
     imageUrl: a.avatar_url,
     name: a.name,
     size: "xxxs"
    }) : (0, t.jsx)(ar.f, {
     discoverability: a.discoverability,
     size: 16
    }) : n ? (0, t.jsx)(ar.f, {
     discoverability: n.is_private ? "private" : "globally_public",
     size: 16
    }) : void 0
   }({
    person: a,
    group: n,
    slackChannel: i
   }),
   onClose: s,
   disabled: l,
   color: r ? "red" : "gray",
   children: function({
    group: e,
    person: t,
    label: a
   }) {
    return (0, t8.l)(e?.name ?? t?.user_email ?? a)
   }({
    group: n,
    person: a,
    label: e
   })
  })
 }

 function al({
  draft: e,
  onShare: a,
  isSharePending: i = !1,
  sharingBlocked: r = !1
 }) {
  let s, o = (0, L.r)("sharing"),
   d = (0, L.r)("request-access"),
   {
    contacts: c,
    groups: u,
    workspaceDomains: m,
    shareToDomainsOnly: f,
    currentPersonSharee: h,
    personSharees: g,
    groupSharees: p,
    searchText: x,
    debouncedSearchText: _,
    isOpen: v,
    selectCandidate: b,
    setText: j,
    clear: y
   } = e.search,
   {
    tags: w,
    people: N,
    groups: k,
    addPerson: S,
    addGroup: C,
    invalidTags: P,
    error: T,
    onTagChange: M
   } = e.recipients,
   {
    permission: D,
    setPermission: R
   } = e.settings,
   z = !e.canShare || i || r,
   A = (0, l.useRef)(null),
   I = (0, aa.Y)({
    isOpen: v,
    onSelect: e => {
     b(e), y()
    },
    listboxId: aa.d
   });
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsxs)("div", {
    className: "flex gap-x-4 items-center",
    onKeyDownCapture: I.handleKeyDownCapture,
    children: [(0, t.jsx)("div", {
     ref: A,
     className: (0, n.P)("relative flex-1", r && "opacity-50 pointer-events-none"),
     children: (0, t.jsx)(ae.f, {
      "data-testid": "share-search-input",
      tags: w,
      onTagChange: M,
      placeholder: o("searchAndShare.searchPlaceholder"),
      createTagsOnBlur: !1,
      disabled: r,
      hasError: !!T,
      searchText: x,
      onSearchTextChange: j,
      delimiters: ",",
      emailDelimiters: " ",
      inputProps: {
       ...I.comboboxInputProps,
       className: "bg-transparent placeholder:text-clean-muted-foreground",
       autoFocus: !0
      },
      renderTag: ({
       label: e,
       onRemove: a,
       disabled: n
      }) => (0, t.jsx)(as, {
       label: e,
       person: N.find(t => t.user_email === e),
       group: k.find(t => String(t.group_id) === e),
       isInvalid: P.includes(e),
       onRemove: a,
       disabled: n ?? !1
      })
     })
    }), (s = (0, t.jsx)(eD.T, {
     variant: "primary",
     "data-testid": "share-button",
     disabled: z,
     onClick: a,
     children: o("searchAndShare.shareButton")
    }), r ? (0, t.jsx)(E.f, {
     caption: d("share.blocked_tooltip"),
     children: (0, t.jsx)("div", {
      children: s
     })
    }) : s)]
   }), T && (0, t.jsx)("p", {
    "data-testid": "share-error-message",
    className: "text-clean-status-danger-foreground text-xs",
    children: T
   }), v ? (0, t.jsx)(at.X, {
    searchText: _,
    clearSearchText: y,
    workspaceDomains: m,
    shareToDomainsOnly: f,
    groups: u,
    contacts: c,
    addPersonShareeCandidate: S,
    addGroupShareeCandidate: C,
    personShareeCandidates: N,
    groupShareeCandidates: k,
    groupSharees: p,
    personSharees: g,
    currentUser: h,
    shareeCandidatePermission: D,
    highlightedId: I.highlightedId,
    onHighlight: I.setHighlightedId,
    onOptionIdsChange: I.setOptionIds,
    onRequestInputFocus: () => {
     A.current?.querySelector("input")?.focus()
    },
    displayContext: "meeting",
    hideDirectMessages: !0
   }) : w.length > 0 ? (0, t.jsx)(an, {
    shareeCandidatePermission: D,
    handlePermissionChange: R
   }) : null]
  })
 }
 var ao = e.i(739082),
  ad = e.i(36043),
  ac = e.i(810803),
  au = e.i(408491),
  am = e.i(948466);
 let af = (0, au.$)("meeting-card.share-settings.permission");

 function ah(e) {
  let {
   meeting: a,
   shareeType: n,
   currentPermission: i,
   isManualShareBlocked: r,
   testIdPrefix: s
  } = e, o = (0, L.r)("sharing"), [d, c] = (0, l.useState)(i), {
   mutate: u,
   isPending: m
  } = (0, ac.f)({}), f = (0, l.useRef)(i);
  return (0, l.useEffect)(() => {
   m || (f.current = i, c(i))
  }, [i, m]), (0, t.jsx)(am.f, {
   className: "pr-1 font-normal",
   contentClassName: "",
   hideRemove: "calendar" === n || "link" === n,
   value: d,
   onOpenChange: e => eJ("SharePermission", e),
   onChange: i => {
    (i => {
     c(i);
     let r = () => {
      c(f.current), (0, ed.a)((0, t.jsx)(ec.F, {
       description: o("errors.updateShareSettings"),
       showCloseIcon: !0
      }))
     };
     if ("calendar" === n) {
      if ("deleted" === i) return;
      u({
       calendar_meeting_id: a.id.toString(),
       settings: {
        calendar_guest_share_permission: i
       }
      }, {
       onError: r
      })
     } else if ("link" === n) {
      if ("deleted" === i) return;
      u({
       calendar_meeting_id: a.id.toString(),
       settings: {
        meeting_recurring_permission: i,
        meeting_recurring_scope: (0, tU.v)(a.meeting_recurring_scope)
       }
      }, {
       onError: r
      })
     } else "direct" === n ? ((t, n) => {
      if (!e.email) {
       n(), af.error({
        eventName: "MeetingShareePermission_MissingEmailError",
        errorMessage: "Missing email for direct share permission update"
       });
       return
      }
      u({
       calendar_meeting_id: a.id.toString(),
       settings: {
        meeting_direct_shares: [{
         user_email: e.email,
         permission: t
        }]
       }
      }, {
       onError: n
      })
     })(i, r) : "group" === n && ((t, n) => {
      if (!e.groupId) {
       n(), af.error({
        eventName: "MeetingShareePermission_MissingGroupIdError",
        attributes: {
         ErrorMessage: "Missing group ID for group share permission update"
        }
       });
       return
      }
      u({
       calendar_meeting_id: a.id.toString(),
       settings: {
        meeting_share_groups: [{
         group_id: e.groupId,
         permission: t
        }]
       }
      }, {
       onError: n
      })
     })(i, r)
    })((0, tU.U)(i))
   },
   disabled: r,
   testIdPrefix: s
  })
 }

 function ag({
  meeting: e,
  initialShareType: a
 }) {
  let n = (0, L.r)("sharing"),
   i = (0, ad.f)(),
   [r, s] = (0, l.useState)(a),
   {
    mutate: o,
    isPending: d
   } = (0, ac.f)({}),
   c = (0, l.useRef)(a);
  return (0, l.useEffect)(() => {
   d || (c.current = a, s(a))
  }, [a, d]), (0, t.jsxs)("div", {
   className: "flex h-10 items-center justify-between gap-2 px-2",
   "data-testid": "clean-share-calendar-guests-row",
   children: [(0, t.jsxs)("div", {
    className: "flex min-w-0 items-center gap-3",
    children: [(0, t.jsx)("span", {
     className: "flex size-7 shrink-0 items-center justify-center rounded-full bg-clean-secondary",
     children: (0, t.jsx)(ao.f, {
      size: 16
     })
    }), (0, t.jsx)(eZ.f, {
     className: "pl-0",
     multiline: !0,
     placeholder: n("advanced.autosharePlaceholder"),
     variant: "tertiary",
     options: i,
     value: r,
     onOpenChange: e => eJ("shareGuestPermission", e),
     onChange: a => {
      s(a), o({
       calendar_meeting_id: e.id.toString(),
       settings: {
        share_type: a
       }
      }, {
       onError: () => {
        s(c.current), (0, ed.a)((0, t.jsx)(ec.F, {
         description: n("errors.updateShareSettings"),
         showCloseIcon: !0
        }))
       }
      })
     },
     "data-testid": "clean-share-autoshare-select"
    })]
   }), r !== eO.f.OFF && (0, t.jsx)(ah, {
    shareeType: "calendar",
    meeting: e,
    currentPermission: (0, tU.U)(e.calendar_guest_share_permission)
   })]
  })
 }
 var ap = e.i(329358),
  ax = e.i(514510),
  a_ = e.i(701746),
  av = e.i(811795),
  ab = e.i(882511);
 let aj = {
  [av.q.PUBLIC]: (0, t.jsx)(ax.f, {
   size: 16
  }),
  [av.q.WORKSPACE]: (0, t.jsx)(ap.f, {
   size: 16
  }),
  [av.q.RESTRICTED]: (0, t.jsx)(a_.f, {
   size: 16
  })
 };

 function ay({
  meeting: e,
  isManualShareBlocked: a
 }) {
  let n = (0, L.r)("sharing"),
   {
    data: i
   } = (0, z.f)((0, tG.h)()),
   [r, s] = (0, l.useState)(() => (0, tU.u)(e.meeting_recurring_scope)),
   {
    mutate: o,
    isPending: d
   } = (0, ac.f)({}),
   c = (0, l.useRef)((0, tU.u)(e.meeting_recurring_scope));
  (0, l.useEffect)(() => {
   if (!d) {
    let t = (0, tU.u)(e.meeting_recurring_scope);
    c.current = t, s(t)
   }
  }, [e.meeting_recurring_scope, d]);
  let {
   disablePublicScope: u,
   disableWorkspaceScope: m
  } = (0, ab.f)(!!i?.workspace.settings?.share_to_domain_only), f = void 0 === i || !!i?.workspace || r === av.q.WORKSPACE, h = (i?.workspace.name ?? "") || n("linkShare.scopeWorkspaceFallback"), g = [{
   value: av.q.PUBLIC,
   label: u ? n("linkShare.scopePublicDisabledByAdmin") : n("linkShare.scopePublic"),
   icon: aj[av.q.PUBLIC],
   disabled: u
  }, {
   value: av.q.WORKSPACE,
   label: m ? n("linkShare.scopeWorkspaceDisabledByAdmin", {
    workspaceName: h
   }) : n("linkShare.scopeWorkspace", {
    workspaceName: h
   }),
   icon: aj[av.q.WORKSPACE],
   disabled: m
  }, {
   value: av.q.RESTRICTED,
   label: n("linkShare.scopeRestricted"),
   icon: aj[av.q.RESTRICTED]
  }].filter(e => e.value !== av.q.WORKSPACE || f);
  return (0, t.jsxs)("div", {
   className: "flex h-10 items-center justify-between gap-2 px-2",
   "data-testid": "clean-share-link-scope-row",
   children: [(0, t.jsxs)("div", {
    className: "flex min-w-0 items-center gap-3",
    children: [(0, t.jsx)("span", {
     className: "flex size-7 shrink-0 items-center justify-center rounded-full bg-clean-secondary",
     children: aj[r]
    }), (0, t.jsx)(eZ.f, {
     className: "pl-0",
     placeholder: n("linkShare.scopePlaceholder"),
     variant: "tertiary",
     options: g,
     value: r,
     onOpenChange: e => eJ("ShareScope", e),
     onChange: a => {
      if (u && a === av.q.PUBLIC || m && a === av.q.WORKSPACE) return;
      s(a);
      let i = a === av.q.RESTRICTED ? tU.I.DELETED : a;
      o({
       calendar_meeting_id: e.id.toString(),
       settings: {
        meeting_recurring_permission: a === av.q.PUBLIC ? tU.I.VIEW : tU.I.COLLABORATE,
        meeting_recurring_scope: i
       }
      }, {
       onError: () => {
        s(c.current), (0, ed.a)((0, t.jsx)(ec.F, {
         description: n("errors.updateShareSettings"),
         showCloseIcon: !0
        }))
       }
      })
     },
     disabled: a,
     "data-testid": "clean-share-link-scope-select"
    })]
   }), r === av.q.WORKSPACE && (0, t.jsx)(ah, {
    shareeType: "link",
    meeting: e,
    currentPermission: (0, tU.U)(e.meeting_recurring_permission ?? tU.I.COLLABORATE),
    isManualShareBlocked: a,
    testIdPrefix: "clean-share-link"
   }), r === av.q.PUBLIC && (0, t.jsx)("p", {
    className: "text-sm text-clean-secondary-foreground",
    children: n("permission.view")
   })]
  })
 }
 var aw = e.i(997359);

 function aN({
  name: e,
  avatarUrl: a,
  suffix: n,
  right: i,
  isExternal: r,
  memberCount: s,
  "data-testid": l
 }) {
  return (0, t.jsxs)("div", {
   className: "flex h-10 items-center justify-between gap-2 px-2",
   "data-testid": l,
   children: [(0, t.jsxs)("div", {
    className: "flex min-w-0 items-center gap-3",
    children: [(0, t.jsx)("span", {
     className: "flex size-7 shrink-0 items-center justify-center",
     children: (0, t.jsx)(tM.E, {
      size: "sm",
      imageUrl: a ?? void 0,
      name: e
     })
    }), (0, t.jsxs)("span", {
     className: "flex min-w-0 items-center gap-1 text-sm text-clean-popover-foreground",
     title: e,
     children: [(0, t.jsx)("span", {
      className: "min-w-0 truncate",
      children: e
     }), n, r && (0, t.jsx)("span", {
      className: "shrink-0",
      children: (0, t.jsx)(aw.d, {
       size: "sm",
       children: (0, t.jsx)(aw.w, {
        children: "External"
       })
      })
     }), void 0 !== s && (0, t.jsx)("span", {
      className: "shrink-0",
      children: (0, t.jsx)(aw.d, {
       size: "sm",
       children: (0, t.jsx)(aw.w, {
        children: s
       })
      })
     })]
    })]
   }), i]
  })
 }

 function ak({
  meeting: e
 }) {
  let a = (0, L.r)("sharing"),
   {
    data: i
   } = (0, z.f)((0, tG.h)()),
   r = i?.workspace?.domains?.map(e => e.domain),
   {
    user: s
   } = (0, eK.f)(),
   o = (0, t5.f)(),
   {
    scrollRef: d,
    handleScroll: c,
    shadowClass: u
   } = (0, t7.f)(),
   m = (0, l.useMemo)(() => [...e.meeting_direct_shares?.filter(e => e.user_email !== s?.email).map(e => ({
    user_email: e.user_email
   })) ?? [], ...s?.email ? [{
    user_email: s.email
   }] : []], [e.meeting_direct_shares, s?.email]),
   f = (0, l.useMemo)(() => e.meeting_groups?.map(e => ({
    group_id: e.group_id
   })) ?? [], [e.meeting_groups]),
   {
    onShare: h,
    isPending: g
   } = (0, t3.f)({
    meetingId: String(e.id)
   }),
   p = (0, t4.f)({
    personSharees: m,
    groupSharees: f
   }),
   x = p.search.isOpen,
   _ = p.recipients.tags.length > 0,
   v = (0, t6.f)(),
   b = [e.share_type, s?.agenda_settings?.share_type].find(e => !!e && (0, tU.y)(e)) ?? eO.f.OFF,
   j = (e.meeting_direct_shares ?? []).filter(e => e.user_email !== s?.email),
   y = e.meeting_groups ?? [];
  return (0, t.jsxs)("div", {
   className: "flex min-h-0 flex-col px-2 py-4",
   children: [(0, t.jsx)("div", {
    inert: g || void 0,
    className: (0, n.P)("shrink-0 px-2 [&_input]:text-sm", "[&_.max-h-64]:!min-h-0", "[&_.max-h-64]:!mt-2", "[&_[role=listbox]]:gap-2", "[&_[role=listbox]]:after:hidden", "[&_[role=listbox]_.text-subtle]:py-6", "[&_[role=option]]:rounded-lg", "[&_[role=option]]:mx-2", "[&_[role=option]]:px-3", "[&_[role=option]]:py-1.5", "[&_[role=listbox]]:-mx-2", "[&_div:has([data-testid=share-suggestions-tabs])]:!pl-0", "[&_div:has([data-testid=share-suggestions-tabs])]:!pr-0"),
    children: (0, t.jsx)(al, {
     draft: p,
     onShare: () => {
      if (g || v) return;
      let e = p.getPayload();
      e && h(e, p.reset)
     },
     isSharePending: g,
     sharingBlocked: v
    })
   }), !x && !_ && (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)("div", {
     className: "flex shrink-0 items-center px-2 py-4",
     children: (0, t.jsx)("p", {
      className: "text-sm text-clean-secondary-foreground",
      children: a("meetingWillBeSharedWith")
     })
    }), (0, t.jsxs)("div", {
     ref: d,
     onScroll: c,
     "data-testid": "clean-share-recipients",
     className: (0, n.P)("clean-scrollbar min-h-0 max-h-80 overflow-y-auto overscroll-contain", u),
     children: [s && (0, t.jsx)(aN, {
      name: s.name,
      avatarUrl: s.avatar_url,
      suffix: (0, t.jsxs)("span", {
       className: "text-clean-secondary-foreground",
       children: [" ", a("you")]
      }),
      right: (0, t.jsx)("p", {
       className: "text-sm text-clean-secondary-foreground",
       children: a((0, t8.y)("owner"))
      }),
      "data-testid": "clean-share-owner-row"
     }), j.map(a => (0, t.jsx)(aN, {
      name: a.user_serialized?.name || a.user_email,
      avatarUrl: a.user_serialized?.avatar_url,
      isExternal: (0, t8.j)(a.user_email ?? "", r),
      right: (0, t.jsx)(t2.m, {
       fallback: null,
       onError: (0, t9.f)({
        loggerName: "clean-meeting-sharee-permission",
        eventName: "MeetingShareePermission_Error",
        section: "DirectShare"
       }),
       children: (0, t.jsx)(ah, {
        meeting: e,
        shareeType: "direct",
        email: a.user_email,
        currentPermission: (0, tU.U)(a.permission)
       })
      }),
      "data-testid": "clean-share-person-row"
     }, a.user_email)), y.map(a => {
      let n = o.get(a.group_id);
      return (0, t.jsx)(aN, {
       name: a.group_name,
       avatarUrl: n?.avatarUrl,
       memberCount: a.member_count,
       right: (0, t.jsx)(t2.m, {
        fallback: null,
        onError: (0, t9.f)({
         loggerName: "clean-meeting-sharee-permission",
         eventName: "MeetingShareePermission_Error",
         section: "GroupShare"
        }),
        children: (0, t.jsx)(ah, {
         meeting: e,
         shareeType: "group",
         groupId: a.group_id,
         currentPermission: (0, tU.U)(a.permission)
        })
       }),
       "data-testid": "clean-share-group-row"
      }, a.group_id)
     })]
    }), (0, t.jsxs)("div", {
     className: "shrink-0",
     "data-testid": "clean-share-access-settings",
     children: [(0, t.jsx)(ag, {
      meeting: e,
      initialShareType: b
     }), (0, t.jsx)(ay, {
      meeting: e,
      isManualShareBlocked: v
     })]
    })]
   })]
  })
 }

 function aS({
  meeting: e,
  isOpen: a,
  onOpenChange: n
 }) {
  let i = (0, L.r)("common.button"),
   r = (0, L.r)("home.upcoming");
  return (0, l.useEffect)(() => {
   if (!a) return;
   let e = e => {
    "Escape" !== e.key || document.querySelector('[data-radix-select-viewport], [role="combobox"][aria-expanded="true"]') || (e.preventDefault(), e.stopImmediatePropagation(), n(!1))
   };
   return document.addEventListener("keydown", e, !0), () => document.removeEventListener("keydown", e, !0)
  }, [a, n]), (0, t.jsx)(ez.f, {
   closeTooltip: i("close"),
   isOpen: a,
   onOpenChange: n,
   title: r("share_meeting_notes"),
   size: "cleanSm",
   "data-testid": "meeting-share-settings-modal",
   children: (0, t.jsx)("div", {
    className: "flex min-h-0 flex-col",
    "data-testid": "meeting-share-settings-content",
    children: (0, t.jsx)(eA.SectionalErrorBoundary, {
     loggerName: "meeting-card-share-settings",
     children: (0, t.jsx)(ak, {
      meeting: e
     })
    })
   })
  })
 }
 var aC = e.i(481170),
  aP = e.i(186209),
  aE = e.i(101983),
  aT = e.i(440377),
  aM = e.i(203579),
  aD = e.i(906533);
 e.i(167058);
 var aR = e.i(974969),
  az = e.i(998028);

 function aA({
  text: e,
  isPrivate: a,
  ...n
 }) {
  let i = (0, l.useRef)(null),
   r = tK(() => i.current?.querySelector("[data-label]"));
  return (0, t.jsx)(E.f, {
   ...r,
   caption: e,
   side: "bottom",
   delayDuration: 0,
   children: (0, t.jsx)("span", {
    ref: i,
    className: "relative z-10 flex min-w-0",
    children: (0, t.jsx)(eD.T, {
     variant: "metadata",
     size: "inline",
     iconStart: a ? (0, t.jsx)(a_.f, {
      size: 20
     }) : (0, t.jsx)(aT.f, {
      size: 20
     }),
     iconEnd: !n.disabled && (0, t.jsx)(aP.f, {
      size: 20
     }),
     ...n,
     className: "min-w-0",
     children: e
    })
   })
  })
 }

 function aI({
  meeting: e
 }) {
  let a = function(e) {
    let t = (0, L.r)("clean-home.upcoming"),
     a = (0, _.d)(),
     {
      startNewRecording: n,
      canStartRecording: i,
      isStartingRecording: r,
      cannotStartReason: s,
      isBlockedByActiveRecording: l
     } = (0, aR.useRecordingSimplifiedStart)(),
     {
      isManualRecordingBlocked: o,
      requestRecordingConfirmation: d
     } = (0, az.f)(),
     c = async () => {
      await d() && ((0, R.z)("General_ButtonAction", {
       UIElementID: "agendaCardRecordNow",
       Screen: "homeFeed"
      }), null != await n({
       type: "global",
       calendarMeetingId: String(e.id),
       meetingOtid: e.meeting_otid
      }) && a.invalidateQueries({
       queryKey: y.r
      }))
     };
    return {
     label: t("record_now"),
     isBlocked: o,
     disabled: !i || r,
     disabledReason: l ? t("record_blocked_by_active_recording") : s,
     isStartingRecording: r,
     recordNow: () => void c()
    }
   }(e),
   i = (0, aD.f)();
  if (a.isBlocked) return null;
  let r = a.disabled ? a.disabledReason : void 0;
  return (0, t.jsx)(E.f, {
   className: "text-[13px]",
   caption: r ?? i,
   side: "bottom",
   children: (0, t.jsxs)("span", {
    className: (0, n.P)("relative z-10 flex min-w-0 items-center gap-1.5", r && !a.isStartingRecording && "cursor-not-allowed"),
    children: [(0, t.jsx)("span", {
     "aria-hidden": "true",
     children: "•"
    }), (0, t.jsx)(eD.T, {
     variant: "metadata",
     size: "inline",
     className: "min-w-0",
     iconStart: (0, t.jsx)(aC.f, {
      size: 20
     }),
     iconEnd: (0, t.jsx)(aE.f, {
      size: 20
     }),
     disabled: a.disabled,
     loading: a.isStartingRecording,
     onClick: a.recordNow,
     "data-testid": "clean-upcoming-record-button",
     children: a.label
    })]
   })
  })
 }

 function aO({
  href: e,
  label: a,
  icon: i,
  className: r
 }) {
  return (0, t.jsx)(E.f, {
   caption: a,
   side: "bottom",
   children: (0, t.jsx)(C.f, {
    asChild: !0,
    variant: "tertiary",
    size: "sm",
    className: (0, n.P)("relative z-10", r),
    "aria-label": a,
    "data-testid": "clean-upcoming-open-platform",
    children: (0, t.jsx)("a", {
     href: e,
     target: "_blank",
     rel: "noopener noreferrer",
     onClick: e => {
      e.stopPropagation(), (0, R.z)("General_ButtonAction", {
       UIElementID: "upcomingOpenMeetingPlatform",
       Screen: "meetingsTabMeetingCard"
      })
     },
     children: i ?? (0, t.jsx)(aM.f, {
      size: 20
     })
    })
   })
  })
 }
 var aF = e.i(335387);

 function aL({
  meeting: e,
  mode: a,
  isToggleChecked: i,
  toggleDisabled: r,
  hasZoomGap: s,
  isVirtualAssistantDisabled: l,
  reachedMinutesLimit: o,
  otherRecorder: d,
  onToggle: c,
  "data-tutorial": u
 }) {
  let m = (0, L.r)("clean-home.upcoming"),
   f = (0, L.r)("home.meetings"),
   h = tA.$,
   g = d?.name,
   p = o && !e.auto_start_info?.va_blocked_by_domain && !e.auto_start_info?.disabled_by_filter,
   x = (() => {
    switch (a) {
     case "no_link":
      return m("notetaker_requires_link", {
       notetaker: h
      });
     case "other_recorder":
      return l ? g ? m("notetaker_admin_disabled_other_recorder", {
       notetaker: h,
       name: g
      }) : m("notetaker_admin_disabled_other_recorder_unnamed", {
       notetaker: h
      }) : g ? m("notetaker_wont_join_other_recorder", {
       notetaker: h,
       name: g
      }) : m("notetaker_wont_join_other_recorder_unnamed", {
       notetaker: h
      });
     case "admin_disabled":
      return m("notetaker_admin_disabled", {
       notetaker: h
      });
     case "locked":
      return p ? m("notetaker_minutes_limit", {
       notetaker: h
      }) : e.tooltip_text || f("notetaker_wont_join_this_meeting", {
       notetakerName: h
      });
     case "zoom_gap":
      return m("notetaker_zoom_disconnected", {
       notetaker: h
      });
     default:
      return i ? m("turn_off_notetaker", {
       notetaker: h
      }) : m("turn_on_notetaker", {
       notetaker: h
      })
    }
   })();
  return (0, t.jsx)("div", {
   className: "relative z-10 flex items-center gap-3",
   "data-testid": "clean-upcoming-notetaker-group",
   "data-tutorial": u,
   children: (0, t.jsx)(E.f, {
    className: "text-[13px]",
    caption: x,
    side: "bottom",
    children: "no_link" === a ? (0, t.jsx)("span", {
     className: "text-[13px] leading-5 text-clean-secondary-foreground",
     "data-testid": "clean-upcoming-no-meeting-link",
     children: m("no_meeting_link")
    }) : (0, t.jsx)("span", {
     className: (0, n.P)("flex", r && "cursor-not-allowed"),
     children: (0, t.jsx)(aF.f, {
      variant: "clean",
      className: (0, n.P)("disabled:pointer-events-none", s && "data-[state=checked]:bg-[color-mix(in_oklch,var(--clean-accent)_50%,transparent)]"),
      checked: i,
      disabled: r,
      "aria-label": tA.$,
      "data-testid": "clean-upcoming-notetaker-toggle",
      onCheckedChange: c
     })
    })
   })
  })
 }

 function a$({
  meeting: e,
  userid: a,
  connectedToZoomMeeting: i,
  isVirtualAssistantDisabled: r,
  reachedMinutesLimit: s,
  isNotetakerDebugEnabled: o,
  isUpNext: d = !1,
  isPastMeeting: c = !1,
  className: u,
  "data-tutorial": m
 }) {
  let f = (0, L.r)("home.upcoming"),
   h = (0, L.r)("clean-home.upcoming"),
   g = (0, L.r)("home.meetings"),
   p = (0, t$.f)(),
   x = (0, tI.f)(e),
   {
    isApplicationVisible: _,
    isLoading: b
   } = (0, th.f)(),
   j = !b && _("zoom"),
   {
    toggleDisabled: y,
    showPrimaryRecorder: w,
    shouldShowToggle: N,
    isToggleChecked: k
   } = (0, tO.f)({
    meeting: e,
    userid: a,
    reachedMinutesLimit: s,
    isVirtualAssistantDisabled: r,
    connectedToZoomMeeting: i
   }),
   S = e.auto_start_info,
   C = new Date(1e3 * e.start_ts),
   P = e.conf_join_url,
   T = (0, G.T)(P),
   M = function(e, {
    isPastMeeting: t,
    isShared: a
   }) {
    let n = (0, L.r)("home.meetings"),
     i = (0, L.r)("home.upcoming"),
     {
      user: r
     } = (0, eK.f)(),
     {
      data: s
     } = (0, z.f)((0, tG.h)()),
     l = s?.workspace,
     o = e.meeting_direct_shares?.filter(e => e.user_email !== r?.email).length ?? 0,
     d = o > 0 ? n("meeting_share.people_count", {
      count: o
     }) : void 0,
     c = e.meeting_groups?.length ?? 0,
     u = c > 0 ? n("meeting_share.channels_count", {
      count: c
     }) : void 0,
     m = (0, tU.y)(e.share_type) ? e.share_type : void 0,
     f = (() => {
      if (m && m !== eO.f.OFF) switch (m) {
       case eO.f.ALL:
        return n("meeting_share.auto_share_all");
       case eO.f.DOMAIN: {
        let e = (l?.domains ?? []).filter(e => e.is_verified).map(e => `@${e.domain}`).join(", ");
        return e ? i("share_guests_at", {
         domains: e
        }) : n("meeting_share.auto_share_domain_fallback")
       }
       case eO.f.WORKSPACE:
        return n("meeting_share.auto_share_workspace")
      }
     })(),
     h = (0, tU.u)(e.meeting_recurring_scope),
     g = (() => {
      if ("restricted" === h) return;
      if ("public" === h) return n("meeting_share.link_share_public");
      let e = l?.name,
       t = e && e.length > 10 ? `${e.slice(0,10)}…` : e ?? n("meeting_share.workspace_name_fallback");
      return n("meeting_share.link_share_workspace", {
       workspaceName: t
      })
     })(),
     p = [d, u, f].filter(Boolean).join(", ") || void 0;
    if (t) {
     let t = (e.speech_meta?.duration ?? 0) > 0,
      n = r?.id != null && e.auto_start_info?.primary_recorder?.id === r.id;
     return a && t && n ? {
      kind: "shared",
      sharedWith: p,
      access: g
     } : {
      kind: "none"
     }
    }
    return a ? {
     kind: "shared",
     sharedWith: p,
     access: g
    } : {
     kind: "status",
     text: n("meeting_share.private")
    }
   }(e, {
    isPastMeeting: c,
    isShared: x
   }),
   {
    mutate: I
   } = (0, tF.f)({
    meetingId: e.id,
    meetingOtid: e.meeting_otid
   }),
   O = c && o ? (0, tL.f)(e) : null,
   F = e.title?.trim() || f("untitled_meeting"),
   $ = (0, l.useRef)(null),
   q = tK(() => $.current),
   B = j && function({
    meeting: e,
    connectedToZoomMeeting: t
   }) {
    return !t && (0, tV.f)(e.conf_join_url) && e.auto_start_info?.meeting_level_enabled === !0
   }({
    meeting: e,
    connectedToZoomMeeting: i
   }) && !w,
   U = function({
    isPast: e,
    hasMeetingLink: t,
    hasOtherRecorder: a,
    isVirtualAssistantDisabled: n,
    isLocked: i,
    hasZoomGap: r,
    isChecked: s
   }) {
    return e ? "past" : t ? a ? "other_recorder" : n ? "admin_disabled" : i ? "locked" : r ? "zoom_gap" : s ? "on" : "off" : "no_link"
   }({
    isPast: c,
    hasMeetingLink: T,
    hasOtherRecorder: w,
    isVirtualAssistantDisabled: r,
    isLocked: y,
    hasZoomGap: B,
    isChecked: k
   }),
   K = "zoom_gap" !== U && "on" !== U && "off" !== U,
   V = k && !K,
   Q = "past" !== U && B && k && (!y || s),
   W = d && "past" !== U && !w && !V && !ek(e),
   Y = P ? tB(P) : null,
   H = S?.primary_recorder,
   Z = H?.name?.trim() || H?.first_name?.trim(),
   [J, X] = (0, l.useState)(!1),
   ee = f("change_share_settings", {
    title: F
   }),
   et = e.meeting_otid?.trim(),
   ea = et ? `/mt/${et}?agenda_id=${e.id}` : void 0,
   en = {
    ...q,
    caption: F,
    side: "bottom",
    delayDuration: 0
   },
   ei = (0, t.jsx)("span", {
    className: "shrink-0 lowercase",
    "data-testid": "clean-upcoming-time-range",
    children: p(C)
   }),
   er = Math.ceil((1e3 * e.start_ts - Date.now()) / v.I),
   es = "shared" === M.kind ? [M.sharedWith, M.access].filter(Boolean).join(", ") : "status" === M.kind ? M.text : "",
   el = (0, t.jsx)("div", {
    className: "min-w-0 flex-1",
    children: (0, t.jsx)(E.f, {
     ...en,
     disabled: !!ea,
     children: (0, t.jsx)("div", {
      className: "flex min-w-0 text-sm font-semibold leading-5 text-clean-foreground",
      children: (0, t.jsx)("div", {
       ref: $,
       className: "truncate",
       children: F
      })
     })
    })
   }),
   eo = !c && T && P && (0, t.jsx)(aO, {
    href: P,
    label: Y?.label ? g("open_platform", {
     platform: Y.label
    }) : g("open_generic"),
    icon: Y && (0, t.jsx)(Y.Icon, {
     size: 20
    }),
    className: (0, n.P)(!d && !B && "transition-opacity [@media(hover:hover)]:pointer-events-none [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-has-[:focus-visible]/row:pointer-events-auto [@media(hover:hover)]:group-has-[:focus-visible]/row:opacity-100 [@media(hover:hover)]:group-hover/row:pointer-events-auto [@media(hover:hover)]:group-hover/row:opacity-100")
   }),
   ed = (0, t.jsxs)("div", {
    className: "flex shrink-0 items-center gap-2",
    "data-flip-id": `actions-${e.id}`,
    children: [Q && (0, t.jsx)(E.f, {
     caption: f("connect_zoom_to_enable", {
      notetaker: tA.$
     }),
     side: "bottom",
     children: (0, t.jsx)(t0, {
      className: "relative z-10 flex text-clean-status-danger-foreground",
      "aria-label": f("zoom_connect_subtitle"),
      "data-testid": "clean-upcoming-zoom-gap-warning",
      children: (0, t.jsx)(tD.f, {
       size: 20
      })
     })
    }), O?.message && (0, t.jsx)(E.f, {
     side: "bottom",
     className: "pointer-events-auto",
     caption: (0, t.jsxs)("span", {
      children: [O.message, O.link && (0, t.jsxs)(t.Fragment, {
       children: [" ", (0, t.jsx)("a", {
        href: O.link,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "underline",
        onClick: () => (0, R.z)("General_ButtonAction", {
         UIElementID: "howToFixThis",
         CardType: "AgendaCard",
         Screen: "homeFeed"
        }),
        children: g("how_to_fix_this")
       })]
      })]
     }),
     children: (0, t.jsx)("span", {
      role: "img",
      tabIndex: 0,
      className: "relative z-10 inline-flex cursor-default text-clean-secondary-foreground outline-none focus-visible:ring-2 focus-visible:ring-clean-ring",
      "aria-label": O.message,
      "data-testid": "clean-upcoming-notetaker-status",
      children: (0, t.jsx)(tR.f, {
       size: 20
      })
     })
    }), eo, w && !c && (0, t.jsx)(E.f, {
     className: "text-[13px]",
     side: "bottom",
     caption: Z ? h("notetaker_status.other_recorder", {
      name: Z,
      notetaker: tA.$
     }) : h("notetaker_status.other_recorder_unnamed", {
      notetaker: tA.$
     }),
     children: (0, t.jsx)("span", {
      className: "relative z-10 flex size-7 items-center justify-center",
      "data-testid": "clean-upcoming-other-recorder",
      children: (0, t.jsx)(tM.E, {
       imageUrl: H?.avatar_url,
       name: Z,
       size: "xxs",
       hideTooltip: !0
      })
     })
    }), "past" !== U && (N || "no_link" === U || "other_recorder" === U) && (0, t.jsx)(aL, {
     meeting: e,
     mode: U,
     isToggleChecked: V,
     toggleDisabled: K,
     hasZoomGap: B,
     isVirtualAssistantDisabled: r,
     reachedMinutesLimit: s,
     otherRecorder: w ? {
      name: Z
     } : null,
     onToggle: () => {
      var e;
      return e = !k, void(!K && e !== k && ((0, R.z)("OA_AutoJoin_Update", {
       newAutoJoin: e ? "all" : "off",
       Screen: "meetingsTabMeetingCard"
      }), I(e)))
     },
     "data-tutorial": m
    })]
   });
  return (0, t.jsxs)("div", {
   className: (0, n.P)("group/row relative isolate flex min-w-0 flex-col gap-3", u),
   "data-testid": "clean-upcoming-row",
   "data-up-next": d || void 0,
   "data-flip-id": `row-${e.id}`,
   "data-flip-divider": !0,
   children: [(0, t.jsx)(aS, {
    meeting: e,
    isOpen: J,
    onOpenChange: X
   }), ea && (0, t.jsx)(E.f, {
    ...en,
    children: (0, t.jsx)(tz.default, {
     href: ea,
     className: "absolute inset-0 rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-clean-ring",
     "data-testid": "clean-upcoming-meeting-link",
     "aria-label": g("open_meeting_aria", {
      title: F
     }),
     onClick: () => {
      (0, R.z)((0, D.Kt)({
       daysFromToday: (0, A.f)(C, new Date)
      }))
     }
    })
   }), (0, t.jsxs)("div", {
    className: "flex min-w-0 items-center gap-3",
    "data-flip-id": `body-${e.id}`,
    children: [(0, t.jsxs)("div", {
     className: "flex min-w-0 flex-1 flex-col gap-1",
     children: [el, (0, t.jsxs)("div", {
      className: "flex h-5 min-w-0 items-center gap-1.5 text-[13px] leading-5 text-clean-secondary-foreground",
      "data-testid": "clean-upcoming-details",
      children: [d && (0, t.jsxs)(t.Fragment, {
       children: [(0, t.jsx)("span", {
        className: "shrink-0 text-clean-status-danger-foreground",
        "data-testid": "clean-upcoming-up-next-countdown",
        children: er > 0 ? f("in_minutes", {
         minutes: er
        }) : er < 0 ? h("started_minutes_ago", {
         minutes: -er
        }) : g("starting_now")
       }), (0, t.jsx)("span", {
        className: "shrink-0",
        "aria-hidden": "true",
        children: "•"
       })]
      }), ei, c && (0, t.jsxs)(t.Fragment, {
       children: [(0, t.jsx)("span", {
        className: "shrink-0",
        "aria-hidden": "true",
        children: "•"
       }), (0, t.jsx)(aq, {
        meeting: e
       })]
      }), V && (0, t.jsxs)(t.Fragment, {
       children: [(0, t.jsx)("span", {
        className: "shrink-0",
        "aria-hidden": "true",
        children: "•"
       }), (0, t.jsx)(aA, {
        text: "status" === M.kind ? es : [f("share_with"), es].filter(Boolean).join(" "),
        isPrivate: !x,
        disabled: !N,
        onClick: () => {
         (0, R.z)("General_ButtonAction", {
          UIElementID: "conversationShareSetting",
          Screen: "meetingsTabMeetingCard"
         }), X(!0)
        },
        "aria-label": ee,
        "data-testid": "clean-upcoming-share-line"
       })]
      }), W && (0, t.jsx)(aI, {
       meeting: e
      })]
     })]
    }), ed]
   })]
  })
 }

 function aq({
  meeting: e
 }) {
  let a = (0, L.r)("home.upcoming"),
   n = (e.speech_meta?.duration ?? 0) > 0,
   i = e.speech_meta?.otid?.trim(),
   r = a(n ? "past_recorded" : "past_no_recording");
  return n && i ? (0, t.jsx)(tz.default, {
   href: `/u/${i}`,
   className: "relative z-10 min-w-0 truncate underline decoration-clean-border underline-offset-2 hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clean-ring",
   "data-testid": "clean-upcoming-past-status",
   children: r
  }) : (0, t.jsx)("span", {
   className: "min-w-0 truncate",
   "data-testid": "clean-upcoming-past-status",
   children: r
  })
 }
 var aB = e.i(490784);

 function aU(e) {
  return (0, ep.R)((0, X.f)(e), "yyyy-MM-dd")
 }

 function aG(e, {
  currentDate: t = new Date,
  todayLabel: a = "Today",
  fullWeekday: n = !1
 } = {}) {
  let i = e.getFullYear() === t.getFullYear();
  return {
   day: (0, e7.f)(e, t) ? a : (0, ep.R)(e, n ? "EEEE" : "EEE"),
   date: (0, ep.R)(e, i ? "MMM d" : "MMM d, yyyy")
  }
 }

 function aK(e) {
  let t = new Map;
  for (let a of e) {
   let e = (0, X.f)(new Date(1e3 * a.start_ts)),
    n = aU(e),
    i = t.get(n);
   i ? i.meetings.push(a) : t.set(n, {
    date: e,
    meetings: [a]
   })
  }
  return Array.from(t, ([e, t]) => ({
   key: e,
   ...t
  }))
 }

 function aV(e, t, a) {
  return Math.min(Math.max(e, t), a)
 }
 let aQ = "max-w-[720px]",
  aW = "px-6 max-md:px-2",
  aY = {
   top: 8,
   bottom: 20
  };

 function aH({
  userid: e,
  connectedToZoomMeeting: r,
  isVirtualAssistantDisabled: s,
  reachedMinutesLimit: o,
  isNotetakerDebugEnabled: d
 }) {
  let c = (0, L.r)("home.upcoming"),
   u = (0, L.r)("calendar"),
   f = (0, i.y)(ea),
   {
    filteredAgendaItems: h,
    isLoading: g,
    isFetching: p,
    isPlaceholderData: x,
    listMonth: _,
    isDefaultWindow: b,
    isPastMeeting: j
   } = eT(),
   y = eE(),
   w = (0, l.useRef)(null),
   N = (0, l.useRef)(new Map),
   k = (0, l.useRef)(null),
   [S, C] = (0, l.useState)({
    scrolled: !1,
    nearBottom: !1
   }),
   P = (0, m.p)(),
   E = h ?? [],
   T = g || x && 0 === E.length;
  (T || 0 === E.length) && (S.scrolled || S.nearBottom) && C({
   scrolled: !1,
   nearBottom: !1
  });
  let M = f ? aU(f) : null,
   D = (0, l.useMemo)(() => aK(E), [E]),
   R = Math.floor(Date.now() / v.I) * v.o,
   z = new Date,
   A = D.length > 0 && !D.some(e => (0, td.f)(e.date)) && (0, ex.f)(_, z) && b,
   I = aU(z),
   {
    maskStyle: O,
    scrollRef: F
   } = (0, aB.f)(w, [D, M], aY);
  return ((0, l.useEffect)(() => {
   if (k.current?.date !== f && (k.current?.cancel?.(), k.current = null), !M || !f) return;
   let e = w.current;
   if (!e) {
    k.current?.cancel?.(), k.current = null;
    return
   }
   let t = N.current.has(M) ? M : function(e, t) {
     if (0 === e.length) return null;
     let a = (0, X.f)(t).getTime(),
      n = e[0].key,
      i = Math.abs(e[0].date.getTime() - a);
     for (let t of e) {
      let e = Math.abs(t.date.getTime() - a);
      e < i && (n = t.key, i = e)
     }
     return n
    }(D, f),
    a = t ? N.current.get(t) : void 0;
   a === k.current?.target || (k.current?.cancel?.(), k.current = null, a && (k.current = {
    date: f,
    target: a,
    cancel: function(e, t, a = 280) {
     let n = e.ownerDocument.defaultView,
      i = e.getBoundingClientRect(),
      r = t.getBoundingClientRect(),
      s = e.scrollTop,
      l = Math.max(0, e.scrollHeight - e.clientHeight),
      o = aV(s + r.top - i.top - 48, 0, l),
      d = o - s;
     if (!n?.requestAnimationFrame || !n.cancelAnimationFrame || !n.performance || a <= 0 || 1 > Math.abs(d)) {
      e.scrollTop = o;
      return
     }
     let c = n.performance.now(),
      u = null,
      m = t => {
       let i = aV((t - c) / a, 0, 1);
       e.scrollTop = s + d * (i < .5 ? 2 * i * i : 1 - (-2 * i + 2) ** 2 / 2), u = i < 1 ? n.requestAnimationFrame(m) : null
      };
     return u = n.requestAnimationFrame(m), () => {
      null !== u && n.cancelAnimationFrame(u)
     }
    }(e, a, (0, e5.h)(e => e.matchMedia("(prefers-reduced-motion: reduce)").matches, !1) ? 0 : void 0)
   }))
  }, [D, M, f, g]), (0, l.useEffect)(() => () => {
   k.current?.cancel?.(), k.current = null
  }, []), T) ? (0, t.jsx)("section", {
   className: "flex min-h-0 flex-col overflow-hidden",
   "data-testid": "calendar-modal-list-pane",
   children: (0, t.jsx)("div", {
    className: (0, n.P)("min-h-0 flex-1 overflow-hidden pt-6 pb-5", aW),
    "data-testid": "calendar-modal-loading",
    "aria-hidden": "true",
    children: (0, t.jsx)("div", {
     className: (0, n.P)("mx-auto flex w-full flex-col pb-4", aQ),
     children: Array.from({
      length: 5
     }, (e, a) => (0, t.jsxs)(l.Fragment, {
      children: [a > 0 && (0, t.jsx)(tc, {}), (0, t.jsx)(tE, {
       className: a > 0 ? "pt-8" : void 0,
       animated: !P,
       meetingCount: 3,
       labelPlacement: "top"
      })]
     }, `calendar-modal-skeleton-row-${a}`))
    })
   })
  }) : 0 === E.length ? (0, t.jsx)("section", {
   className: "flex min-h-0 flex-col overflow-hidden",
   "data-testid": "calendar-modal-list-pane",
   children: (0, t.jsx)("div", {
    className: "flex min-h-0 flex-1 items-center justify-center px-8 text-center",
    children: y ? (0, t.jsx)(tb, {}) : (0, t.jsx)("p", {
     className: "text-sm text-clean-muted-foreground",
     children: c(b || (0, to.f)(_, z) ? "no_upcoming_meetings_in_month" : "no_meetings_in_month", {
      month: (0, ep.R)(_, "MMMM yyyy")
     })
    })
   })
  }) : (0, t.jsxs)("section", {
   className: "relative flex min-h-0 flex-col overflow-hidden",
   "data-testid": "calendar-modal-list-pane",
   children: [S.scrolled && (0, t.jsx)("div", {
    "aria-hidden": "true",
    className: "pointer-events-none absolute inset-x-0 top-0 z-10 shadow-[0_4px_10px_-4px_var(--color-shadow)]",
    "data-testid": "calendar-modal-list-scroll-shadow"
   }), (0, t.jsx)("div", {
    ref: F,
    "data-testid": "calendar-modal-list-scroll",
    className: (0, n.P)("min-h-0 flex-1 overflow-y-auto overscroll-y-none pt-6 pb-5", aW, a.g),
    style: O,
    onScroll: e => {
     let t = e.currentTarget;
     C({
      scrolled: t.scrollTop > 0,
      nearBottom: t.scrollTop + t.clientHeight >= t.scrollHeight - 16
     })
    },
    children: (0, t.jsxs)("div", {
     className: (0, n.P)("mx-auto flex w-full flex-col pb-4", aQ),
     children: [A && (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsx)(tS, {
       scrollContainerRef: w,
       dateLabel: aG(z, {
        todayLabel: u("today"),
        fullWeekday: !0
       }),
       sticky: !1,
       labelPlacement: "top",
       "data-testid": "calendar-modal-day-section",
       "data-calendar-day": I,
       ref: e => {
        e ? N.current.set(I, e) : N.current.delete(I)
       },
       children: (0, t.jsx)("p", {
        className: "px-3 pb-4 text-sm text-clean-muted-foreground",
        "data-testid": "calendar-modal-no-more-meetings-today",
        children: c("no_more_meetings_today")
       })
      }), (0, t.jsx)(tc, {
       "data-testid": "calendar-modal-day-divider"
      })]
     }), D.map((a, i) => (0, t.jsxs)(l.Fragment, {
      children: [i > 0 && (0, t.jsx)(tc, {
       "data-testid": "calendar-modal-day-divider"
      }), (0, t.jsx)(tS, {
       scrollContainerRef: w,
       className: i > 0 || A ? "pt-8" : void 0,
       dateLabel: aG(a.date, {
        todayLabel: u("today"),
        fullWeekday: !0
       }),
       sticky: !1,
       labelPlacement: "top",
       "data-testid": "calendar-modal-day-section",
       "data-calendar-day": a.key,
       ref: e => {
        e ? N.current.set(a.key, e) : N.current.delete(a.key)
       },
       children: a.meetings.map(a => (0, t.jsx)(a$, {
        meeting: a,
        userid: e,
        connectedToZoomMeeting: r,
        isVirtualAssistantDisabled: s,
        reachedMinutesLimit: o,
        isNotetakerDebugEnabled: d,
        isPastMeeting: j(a),
        isUpNext: !j(a) && ew(a, R),
        className: (0, n.P)("p-3", tN)
       }, a.id))
      })]
     }, a.key)), p && S.nearBottom && (0, t.jsx)("div", {
      className: "flex items-center justify-center pt-6 pb-2",
      "data-testid": "calendar-modal-list-loading-more",
      children: (0, t.jsx)(tl.f, {
       size: "sm",
       variant: "clean",
       "data-testid": "calendar-modal-loading-more"
      })
     })]
    })
   }), (0, t.jsx)(a.E, {
    scrollRef: w
   })]
  })
 }
 var aZ = e.i(589100),
  aJ = e.i(105346);

 function aX({
  isOpen: e,
  onOpenChange: a
 }) {
  let n = (0, L.r)("home.upcoming")("pick_date");
  return (0, t.jsx)(aJ.g, {
   children: (0, t.jsxs)(aJ.D, {
    children: [(0, t.jsxs)(aZ.S, {
     modal: !1,
     open: e,
     onOpenChange: a,
     children: [(0, t.jsx)(aZ.P, {
      asChild: !0,
      children: (0, t.jsx)(aJ.y, {
       asChild: !0,
       children: (0, t.jsx)(C.f, {
        "aria-label": n,
        "aria-expanded": e,
        variant: "tertiarySubtle",
        className: "calendar-pane:hidden",
        "data-testid": "calendar-modal-header-calendar-button",
        children: (0, t.jsx)(ao.f, {
         size: 20
        })
       })
      })
     }), (0, t.jsx)(aZ.c, {
      children: (0, t.jsx)(aZ.b, {
       align: "end",
       onEscapeKeyDown: e => e.stopPropagation(),
       "data-testid": "calendar-modal-header-calendar-menu",
       children: (0, t.jsx)(ti, {
        width: "compact",
        onDaySelected: () => a(!1),
        "data-testid": "calendar-modal-header-calendar"
       })
      })
     })]
    }), (0, t.jsx)(aJ.n, {
     children: (0, t.jsx)(aJ.Y, {
      side: "bottom",
      children: n
     })
    })]
   })
  })
 }

 function a0({
  isNotetakerSettingsOpen: e,
  onNotetakerSettingsOpenChange: a
 }) {
  let n = (0, L.r)("home.upcoming")("notetaker_settings.tooltip");
  return (0, t.jsx)(E.f, {
   caption: n,
   side: "bottom",
   children: (0, t.jsx)(C.f, {
    "aria-label": n,
    "aria-expanded": e,
    variant: "tertiarySubtle",
    className: "calendar-pane:hidden",
    "data-testid": "calendar-modal-header-notetaker-settings-button",
    onClick: () => a(!0),
    children: (0, t.jsx)(M.f, {
     size: 20
    })
   })
  })
 }
 var a1 = e.i(357683);

 function a2({
  filter: e,
  onFilterChange: a
 }) {
  let n = (0, L.r)("home.upcoming"),
   i = [{
    value: "all_meetings",
    label: n("filter_all_meetings")
   }, {
    value: "with_conf_link",
    label: n("filter_with_conference_link")
   }],
   r = n("filter_meetings");
  return (0, t.jsx)(aJ.g, {
   children: (0, t.jsxs)(aJ.D, {
    children: [(0, t.jsx)(aZ.f, {
     trigger: (0, t.jsx)(aJ.y, {
      asChild: !0,
      children: (0, t.jsx)(C.f, {
       variant: "tertiarySubtle",
       "aria-label": r,
       "data-testid": "meetings-filter-button",
       children: (0, t.jsx)(a1.f, {
        size: 20
       })
      })
     }),
     align: "end",
     onEscapeKeyDown: e => e.stopPropagation(),
     selectionMode: "single",
     value: e,
     onValueChange: a,
     items: i.map(({
      value: e,
      label: t
     }) => ({
      value: e,
      label: t,
      "data-testid": `meetings-filter-${e}`
     }))
    }), (0, t.jsx)(aJ.n, {
     children: (0, t.jsx)(aJ.Y, {
      side: "bottom",
      children: r
     })
    })]
   })
  })
 }

 function a4({
  children: e
 }) {
  let [a, r] = (0, i.q)(ei), s = eE(), {
   agendaItems: l,
   isLoading: o,
   isPlaceholderData: d
  } = eT(), c = s && !o && !d && l?.length === 0;
  return (0, t.jsxs)(t.Fragment, {
   children: [!c && (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)(a2, {
     filter: a,
     onFilterChange: r
    }), (0, t.jsx)(eM, {
     "data-testid": "calendar-modal-refresh",
     side: "bottom"
    })]
   }), e, (0, t.jsx)("div", {
    "aria-hidden": "true",
    className: (0, n.P)("mx-2 h-6 w-px shrink-0 bg-clean-border", c && "calendar-pane:hidden"),
    "data-testid": "calendar-modal-header-separator"
   })]
  })
 }

 function a3({
  userid: e,
  connectedToZoomMeeting: a,
  isVirtualAssistantDisabled: n,
  reachedMinutesLimit: r,
  isNotetakerDebugEnabled: s
 }) {
  let o = (0, L.r)("common.button"),
   d = (0, L.r)("home.upcoming"),
   [c, u] = (0, i.q)(et),
   [m, f] = (0, l.useState)(!1),
   [h, g] = (0, l.useState)(!1),
   p = (0, l.useRef)(!1),
   x = (0, i.F)(ea),
   _ = (0, i.F)(en),
   v = (0, i.F)(ei),
   b = e => {
    p.current = e, f(e)
   },
   j = e => {
    (e || !p.current) && (u(e), e || (g(!1), b(!1), x((0, X.f)(new Date)), _((0, I.f)(new Date)), v("all_meetings")))
   },
   y = d("close_calendar");
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(el.f, {
    isOpen: c,
    onOpenChange: j,
    "data-testid": "calendar-modal",
    size: "lg",
    className: "rounded-2xl border-clean-border bg-clean-popover shadow-clean-500 h-[calc(100dvh-var(--space-4)*2)] w-[calc(100vw-var(--space-4)*2)] max-w-[calc(100vw-var(--space-4)*2)] overflow-hidden transition-none sm:h-[calc(100dvh-var(--space-16)*2)] sm:w-[min(calc(100vw-var(--space-16)*2),1064px)] sm:max-w-[min(calc(100vw-var(--space-16)*2),1064px)]",
    Header: (0, t.jsx)(t.Fragment, {}),
    action: null,
    children: (0, t.jsxs)(es.d, {
     className: "grid min-h-0 grid-cols-1 grid-rows-[auto_minmax(0,1fr)] overflow-hidden p-0 [--dialog-padding-x:0] calendar-pane:grid-cols-[272px_minmax(0,1fr)]",
     "data-testid": "calendar-modal-content",
     children: [(0, t.jsxs)("div", {
      className: "relative z-[2] flex items-center gap-4 border-b border-clean-border-subtle pt-4 pr-4 pb-3 pl-5 calendar-pane:col-span-2",
      children: [(0, t.jsx)("h2", {
       className: "min-w-0 truncate text-md font-semibold text-clean-popover-foreground",
       children: d("calendar")
      }), (0, t.jsxs)("div", {
       className: "ml-auto flex shrink-0 items-center",
       children: [(0, t.jsxs)(a4, {
        children: [(0, t.jsx)(a0, {
         isNotetakerSettingsOpen: m,
         onNotetakerSettingsOpenChange: e => {
          g(!1), b(e)
         }
        }), (0, t.jsx)(aX, {
         isOpen: h,
         onOpenChange: g
        })]
       }), (0, t.jsx)(E.f, {
        caption: o("close"),
        side: "bottom",
        children: (0, t.jsx)(C.f, {
         "aria-label": y,
         variant: "tertiarySubtle",
         "data-testid": "calendar-modal-close",
         onFocus: e => e.preventDefault(),
         onClick: () => j(!1),
         children: (0, t.jsx)(eo.f, {
          size: 20
         })
        })
       })]
      })]
     }), (0, t.jsx)(ts, {}), (0, t.jsx)(aH, {
      userid: e,
      connectedToZoomMeeting: a,
      isVirtualAssistantDisabled: n,
      reachedMinutesLimit: r,
      isNotetakerDebugEnabled: s
     })]
    })
   }), (0, t.jsx)(e1, {
    isOpen: m,
    onOpenChange: b
   })]
  })
 }
 let a5 = "cubic-bezier(0.2, 0, 0, 1)",
  a6 = "[data-flip-id]";

 function a9(e) {
  let [t, a] = (0, l.useState)(null), n = (0, l.useRef)(null);
  return (0, l.useEffect)(() => {
   let t = e.current;
   if (!t) return;
   let i = () => "1" === getComputedStyle(t).getPropertyValue("--flip-wide").trim(),
    r = i();
   a(r);
   let s = new ResizeObserver(() => {
    let e = i();
    e !== r && (r = e, n.current = function(e) {
     let t = new Map;
     for (let a of e.querySelectorAll(a6)) {
      let e = a.dataset.flipId;
      e && t.set(e, a.getBoundingClientRect())
     }
     return t
    }(t), a(e))
   });
   return s.observe(t), () => s.disconnect()
  }, [e]), (0, l.useLayoutEffect)(() => {
   let t = n.current,
    a = e.current;
   n.current = null, t && a && function(e, t) {
    let a = Array.from(e.querySelectorAll(a6));
    for (let e of a)
     for (let t of e.getAnimations()) t.cancel();
    if ((0, m.d)()) return;
    let n = a.map(e => ({
      node: e,
      next: e.getBoundingClientRect()
     })),
     i = new Map;
    for (let {
      node: e,
      next: a
     }
     of n) {
     let n = e.dataset.flipId;
     if (!n) continue;
     let r = t.get(n);
     if (!r) {
      a.width > 0 && a.height > 0 && e.animate([{
       opacity: 0
      }, {
       opacity: 1
      }], {
       duration: 320,
       easing: a5
      });
      continue
     }
     if (e.hasAttribute("data-flip-divider")) {
      ! function(e, t, a) {
       let n = Number.parseFloat(getComputedStyle(e, "::after").left),
        i = t.left - a.left,
        r = t.bottom - a.bottom,
        s = (t.width - 2 * n) / (a.width - 2 * n);
       .5 > Math.abs(i) && .5 > Math.abs(r) && .02 > Math.abs(s - 1) || e.animate([{
        transform: `translate(${i}px, ${r}px) scaleX(${s})`,
        transformOrigin: "left"
       }, {
        transform: "none",
        transformOrigin: "left"
       }], {
        duration: 320,
        easing: a5,
        pseudoElement: "::after"
       })
      }(e, r, a);
      continue
     }
     let s = e.hasAttribute("data-flip-scale"),
      l = e.parentElement?.closest(a6),
      o = (l && i.get(l)) ?? {
       dx: 0,
       dy: 0
      },
      d = {
       dx: r.left - a.left,
       dy: r.top - a.top
      };
     s || i.set(e, d);
     let c = d.dx - o.dx,
      u = d.dy - o.dy,
      m = s && 0 !== a.width ? r.width / a.width : 1,
      f = s && 0 !== a.height ? r.height / a.height : 1;
     .5 > Math.abs(c) && .5 > Math.abs(u) && .02 > Math.abs(m - 1) && .02 > Math.abs(f - 1) || e.animate([{
      transform: `translate(${c}px, ${u}px) scale(${m}, ${f})`,
      transformOrigin: "top left"
     }, {
      transform: "none",
      transformOrigin: "top left"
     }], {
      duration: 320,
      easing: a5
     })
    }
   }(a, t)
  }, [t, e]), t
 }

 function a7() {
  let e = (0, L.r)("home.upcoming");
  return (0, t.jsx)(tv, {
   title: e("connect_title"),
   subtitle: e("connect_subtitle"),
   testId: "clean-calendar-connect"
  })
 }

 function a8() {
  let e = (0, L.r)("home"),
   a = (0, t$.f)();
  return (0, t.jsxs)("div", {
   className: (0, n.P)("flex min-w-0 items-center gap-3", tw),
   children: [(0, t.jsxs)("div", {
    className: "flex min-w-0 flex-1 flex-col gap-1",
    children: [(0, t.jsx)("div", {
     className: "truncate text-sm font-semibold leading-5 text-clean-foreground",
     children: e("upcoming.mock_meeting_title")
    }), (0, t.jsxs)("div", {
     className: "flex h-5 items-center gap-1.5 text-[13px] leading-5 text-clean-secondary-foreground",
     children: [(0, t.jsx)("span", {
      className: "lowercase",
      children: a(new Date(Date.now() + v.H))
     }), (0, t.jsx)("span", {
      "aria-hidden": "true",
      children: "•"
     }), (0, t.jsx)("span", {
      className: "underline",
      children: e("meetings.not_shared")
     })]
    })]
   }), (0, t.jsx)(aF.f, {
    variant: "clean",
    checked: !1,
    disabled: !0,
    "aria-label": tA.$,
    "data-tutorial": "enable_notetaker_meeting_card"
   })]
  })
 }

 function ne() {
  let e = (0, L.r)("calendar");
  return (0, t.jsx)(tS, {
   dateLabel: aG(new Date, {
    todayLabel: e("today")
   }),
   sticky: !1,
   children: (0, t.jsx)(a8, {})
  })
 }
 let nt = e => `linear-gradient(to ${e}, #000, rgba(0, 0, 0, 0.45) 45%, transparent)`;

 function na({
  edges: e,
  fadePx: a,
  rightGutterPx: n = 0,
  topLeftGutterPx: i = 0
 }) {
  let r = "number" == typeof a ? {
   top: a,
   bottom: a
  } : a;
  return (0, t.jsxs)("div", {
   className: "pointer-events-none absolute inset-0",
   "aria-hidden": "true",
   children: [e.top && (0, t.jsx)("div", {
    className: "absolute top-0 bg-clean-surface",
    style: {
     left: i,
     right: n,
     height: r.top,
     maskImage: nt("bottom"),
     WebkitMaskImage: nt("bottom")
    }
   }), e.bottom && (0, t.jsx)("div", {
    className: "absolute bottom-0 left-0 bg-clean-surface",
    style: {
     right: n,
     height: r.bottom,
     maskImage: nt("top"),
     WebkitMaskImage: nt("top")
    }
   })]
  })
 }
 let nn = {
  top: 20,
  bottom: 20
 };

 function ni({
  agendaItems: e,
  notetakerTutorialMeetingId: i,
  showMockMeeting: r = !1,
  userid: s,
  connectedToZoomMeeting: o,
  isVirtualAssistantDisabled: d,
  reachedMinutesLimit: c,
  isNotetakerDebugEnabled: u,
  stacked: m
 }) {
  let f = (0, L.r)("calendar");
  (0, ev.f)();
  let h = Math.floor(Date.now() / v.I) * v.o,
   g = (0, l.useRef)(null),
   p = (0, l.useMemo)(() => {
    let t = aK(e);
    if (!r || t[0] && (0, td.f)(t[0].date)) return t;
    let a = new Date;
    return [{
     key: aU(a),
     date: a,
     meetings: []
    }, ...t]
   }, [e, r]),
   {
    edges: x,
    scrollRef: _
   } = (0, aB.f)(g, [p, h], nn);
  return (0, t.jsxs)("div", {
   className: "relative upcoming-rail:-my-2",
   "data-testid": "clean-upcoming-list",
   children: [(0, t.jsx)("div", {
    ref: _,
    className: (0, n.P)("-mx-2 max-h-[214px] overflow-y-auto overflow-x-hidden px-2 upcoming-rail:max-h-[242px] upcoming-rail:py-2", a.g, "upcoming-stack:-mx-5 upcoming-stack:px-5"),
    "data-testid": "clean-upcoming-scroll",
    children: (0, t.jsx)("div", {
     className: "flex flex-col",
     children: p.map((e, a) => (0, t.jsxs)(l.Fragment, {
      children: [a > 0 && (0, t.jsx)(tc, {
       "data-flip-id": `sep-${e.key}`
      }), (0, t.jsxs)(tS, {
       scrollContainerRef: g,
       dateLabel: aG(e.date, {
        todayLabel: f("today")
       }),
       stacked: m,
       flipId: e.key,
       "data-testid": "clean-upcoming-day-group",
       children: [0 === a && r && (0, t.jsx)(a8, {}), e.meetings.map(e => (0, t.jsx)(a$, {
        meeting: e,
        userid: s,
        connectedToZoomMeeting: o,
        isVirtualAssistantDisabled: d,
        reachedMinutesLimit: c,
        isNotetakerDebugEnabled: u,
        isUpNext: ew(e, h),
        "data-tutorial": e.id === i ? "enable_notetaker_meeting_card" : void 0,
        className: (0, n.P)(tw, tN)
       }, e.id))]
      })]
     }, e.key))
    })
   }), (0, t.jsx)(a.E, {
    scrollRef: g
   }), (0, t.jsx)(na, {
    edges: m ? {
     top: !1,
     bottom: x.bottom
    } : x,
    fadePx: nn,
    topLeftGutterPx: 96
   })]
  })
 }
 let nr = {
   open: !1,
   onOpenChange: () => {}
  },
  ns = {};
 var nl = e.i(366170),
  no = e.i(484402),
  nd = e.i(364149),
  nc = e.i(882662);

 function nu({
  scrollRef: e,
  upcomingRef: a,
  controlsRef: i
 }) {
  let r = (0, L.r)("clean-home.upcoming"),
   s = (0, m.p)(),
   [o, d] = (0, l.useState)(!1),
   [c, u] = (0, l.useState)(!0),
   f = (0, l.useRef)(null);
  return (0, l.useEffect)(() => {
   let t = e.current,
    n = a.current;
   if (!t || !n) return;
   let i = new IntersectionObserver(([e]) => d(!e.isIntersecting), {
    root: t
   });
   return i.observe(n), () => i.disconnect()
  }, [e, a]), (0, l.useLayoutEffect)(() => {
   let t = e.current,
    a = i.current,
    n = f.current;
   if (!o || !t || !a || !n) return;
   let r = new ResizeObserver(() => u(n.getBoundingClientRect().right + 8 <= a.getBoundingClientRect().left));
   return r.observe(t), r.observe(a), () => r.disconnect()
  }, [o, e, i]), (0, t.jsx)(F.f, {
   children: o && (0, t.jsx)(tQ.f.div, {
    className: (0, n.P)("pointer-events-none absolute inset-x-0 z-[23] flex justify-center", c ? "top-2 h-10 items-center" : "top-14"),
    initial: {
     opacity: 0,
     y: -4
    },
    animate: {
     opacity: 1,
     y: 0
    },
    exit: {
     opacity: 0,
     y: -4
    },
    transition: (0, nc.y)(s),
    children: (0, t.jsx)(eD.T, {
     ref: f,
     variant: "outlineSurface",
     className: "pointer-events-auto rounded-full shadow-clean-200 hover:bg-clean-secondary active:bg-clean-secondary",
     iconStart: (0, t.jsx)(nd.f, {
      size: 20
     }),
     "data-testid": "clean-home-back-to-upcoming",
     onClick: () => {
      (0, R.z)("General_ButtonAction", {
       UIElementID: "upcomingBackToUpcoming",
       Screen: "homeFeed"
      }), e.current?.scrollTo({
       top: 0,
       behavior: s ? "auto" : "smooth"
      })
     },
     children: r("back_to_upcoming")
    })
   })
  })
 }
 var nm = e.i(164891),
  nf = e.i(602855),
  nh = e.i(240470),
  ng = e.i(226236),
  np = e.i(473912),
  nx = e.i(64787),
  n_ = e.i(935078),
  nv = e.i(962911),
  nb = e.i(437091),
  nj = e.i(537041),
  ny = e.i(775283),
  nw = e.i(714758),
  nN = e.i(260260),
  nk = e.i(108186);
 let nS = (0, nk.N)("clean-home-conversation-view", "detailed", void 0, {
   getOnInit: !0
  }),
  nC = (0, ee.g)(null),
  nP = (0, ee.g)([]);

 function nE({
  hasNextPage: e,
  isFetchingNextPage: t,
  fetchNextPage: a,
  feedIdentity: n,
  pageCount: i
 }) {
  let [r, s] = (0, l.useState)(null), o = (0, l.useRef)(null), d = `${n}:${i}`, c = e && !t;
  return (0, l.useEffect)(() => {
   if (!r || !c) return;
   let e = o.current !== d,
    t = new IntersectionObserver(([n]) => {
     if (!n?.isIntersecting) {
      e = !0;
      return
     }
     e && (t.disconnect(), o.current = d, a())
    });
   return t.observe(r), () => t.disconnect()
  }, [r, c, d, a]), s
 }
 var nT = e.i(423997),
  nM = e.i(645199),
  nD = e.i(475213);
 e.i(825509);
 var nR = e.i(184582),
  nz = e.i(501977),
  nA = e.i(238523);
 let nI = ["current_oa_status", "duration", "live_status", "process_finished", "speech_processing_state"];

 function nO(e) {
  return "ended" === e.live_status || !0 === e.process_finished || e.speech_processing_state === nM.f.STOPPED || e.speech_processing_state === nM.f.ALL_DONE
 }
 var nF = e.i(16514),
  nL = e.i(536142),
  n$ = e.i(954153);
 let nq = 10 * v.o;

 function nB(e) {
  return "number" == typeof e && Number.isFinite(e)
 }

 function nU(e) {
  return e?.trim().toLowerCase() || null
 }

 function nG({
  agendaItem: e,
  speech: t
 }, a) {
  return (e && (0, e_.K)(e, a)) ?? (t.current_oa_status || void 0)
 }

 function nK(e) {
  return e.appid === nL.T.OTTER_VA && !(0, nA.r)(e) && (e.duration ?? 0) === 0
 }
 async function nV({
  pageParam: e = null,
  queryKey: t
 }) {
  let [, a, n] = t;
  if (null == a) throw Error("clean conversation feed source is required");
  let i = function({
    source: e,
    pageSize: t,
    pageParam: a
   }) {
    return {
     folder: "0",
     speech_metadata: !0,
     page_size: t,
     ..."all" !== e ? {
      source: e
     } : {},
     ...a ? {
      last_load_ts: a.lastLoadTS,
      modified_after: a.lastModifiedTS
     } : {}
    }
   }({
    source: a,
    pageSize: n,
    pageParam: e
   }),
   r = await (0, em.va)({
    query: i,
    throwOnError: !0
   });
  return {
   speeches: r.data.speeches,
   end_of_list: r.data.end_of_list,
   last_load_ts: r.data.last_load_ts,
   last_modified_at: r.data.last_modified_at
  }
 }

 function nQ({
  selectedDateKey: e
 }) {
  return ["conversations", "home", 6, e, "clean-for-you-feed"]
 }
 let nW = ["conversations", "home"];
 async function nY({
  pageParam: e = null,
  includeLastLoadSpeechId: t = !1
 }) {
  let a = {
    funnel: "home_feed",
    source: "home",
    speech_metadata: !0,
    use_serializer: "CleanHomeFeedSpeechSerializer",
    page_size: 6,
    ...(0, j.z)({
     pageParam: e,
     includeLastLoadSpeechId: t
    })
   },
   n = await (0, em.va)({
    query: a,
    throwOnError: !0
   });
  return {
   speeches: n.data.speeches,
   end_of_list: n.data.end_of_list,
   last_load_ts: n.data.last_load_ts,
   last_modified_at: n.data.last_modified_at
  }
 }
 let nH = [],
  nZ = (0, l.createContext)(null),
  nJ = {
   speechList: [],
   isForYouFeed: !1,
   error: null,
   isLoading: !1,
   hasNextPage: !1,
   isFetchingNextPage: !1,
   fetchNextPage: () => {},
   retry: () => {},
   isRetrying: !1,
   selectedDateKey: null,
   pageCount: 0,
   feedIdentity: "",
   lastModifiedTS: void 0,
   meetingCards: [],
   dateGroups: []
  };

 function nX(e) {
  return {
   speechList: (0, G.s)([], e.pages.flatMap(e => e.speeches)),
   lastModifiedTS: e.pages.at(-1)?.last_modified_at,
   pageCount: e.pages.length
  }
 }

 function n0(e) {
  return (e?.deleted_speeches ?? []).flatMap(({
   speech: e
  }) => e ? [e] : []).sort((e, t) => t.start_time - e.start_time)
 }

 function n1({
  feed: e,
  children: a
 }) {
  let n = no.C[e].source,
   r = "for-you" === e,
   s = (0, $.f)("es_sharing"),
   o = r && s,
   d = r || null != n,
   c = r ? 6 : 12,
   u = (0, i.y)(x.f),
   m = u?.toISOString() ?? null,
   f = `${e}:${m??"all"}`,
   h = u ? {
    lastLoadTS: Math.floor((0, ef.f)(u, 1).getTime() / v.d),
    lastModifiedTS: Math.floor(Date.now() / v.d)
   } : null,
   g = r ? nQ({
    selectedDateKey: m
   }) : function({
    source: e,
    selectedDateKey: t
   }) {
    return ["conversations", e, 12, t, "clean-home-feed"]
   }({
    source: n ?? null,
    selectedDateKey: m
   }),
   p = async e => "clean-for-you-feed" === e.queryKey[4] ? nY({
    pageParam: e.pageParam,
    includeLastLoadSpeechId: o
   }) : nV({
    pageParam: e.pageParam,
    queryKey: e.queryKey
   }), {
    data: _,
    error: y,
    fetchNextPage: w,
    hasNextPage: k,
    isFetchingNextPage: S,
    isFetchNextPageError: C,
    isLoading: P,
    isRefetching: E,
    refetch: T
   } = (0, nT.f)({
    queryKey: g,
    queryFn: p,
    enabled: d,
    initialPageParam: h,
    getNextPageParam: j.R,
    select: nX,
    ...r && {
     staleTime: 0,
     refetchOnWindowFocus: !1
    }
   });
  (0, nN.f)({
   enabled: d && null != _,
   eventKey: d && _ ? JSON.stringify([g, _.pageCount]) : null,
   onTrack: () => {
    _ && (0, G.E)(_.speechList, _.pageCount, c)
   }
  });
  let M = function(e) {
    let t = (0, nD.useRecording)(),
     a = t.hasManualRecording && (nR.y.has(t.recorderState) || t.recorderState === nR.F.STOPPING) ? t.activeOtid : null,
     [n, r] = (0, l.useState)(null),
     s = e.some(e => e.otid === n && nO(e) && !(0, nA.r)(e));
    a && a !== n ? r(a) : !a && n && s && r(null);
    let o = a ? null : n,
     d = (0, l.useMemo)(() => {
      let t = e.map(e => (0, nz.U)(e.otid)),
       n = (0, ee.g)(n => e.map((e, i) => {
        var r;
        let s = !(r = n(t[i])) || nO(e) && (0, nA.r)(r) ? e : {
         ...e,
         current_oa_status: r.current_oa_status,
         duration: r.duration,
         live_status: r.live_status,
         process_finished: r.process_finished,
         speech_processing_state: r.speech_processing_state
        };
        return e.otid === a ? {
         ...s,
         live_status: "live"
        } : e.otid === o && (0, nA.r)(s) ? {
         ...s,
         live_status: "ended",
         speech_processing_state: nM.f.STOPPED
        } : s
       }));
      return (0, nk.k)(n, e => e, (e, t) => e.length === t.length && e.every((e, a) => nI.every(n => e[n] === t[a][n])))
     }, [e, a, o]);
    return (0, i.y)(d)
   }(_?.speechList ?? nJ.speechList),
   {
    meetingCards: D,
    dateGroups: R
   } = function(e) {
    let {
     allAgendaItems: t
    } = eP(), a = (0, i.y)(b.f), n = (0, i.y)(nP), r = (0, i.y)(x.f), s = !r || (0, td.f)(r), o = (0, ev.f)();
    return (0, l.useMemo)(() => (function({
     speechList: e,
     showMeetingCards: t,
     ...a
    }) {
     let n, i, r = e.filter(t => !(nK(t) && e.some(e => e !== t && (0, n$.X)(t, e) && ((e.duration ?? 0) > 0 || (0, nA.r)(e) || e.start_time > t.start_time)))),
      s = t ? r.flatMap(e => (function(e, t) {
       var a;
       let n = (0, nA.r)(e);
       if (!n && e.appid !== nL.T.OTTER_VA) return null;
       let i = (a = t.agendaItems, {
        speech: e,
        agendaItem: function(e, t) {
         for (let a of ["meeting_otid", "calendar_meeting_id", "meeting_dedupe_key", "title_notetaker_start"]) {
          let n = t.find(t => (function(e, t) {
           var a;
           if ("string" == typeof(a = e.meeting_otid) && a.length > 0 && e.meeting_otid === t.meeting_otid) return "meeting_otid";
           if (nB(t.calendar_meeting_id) && (t.calendar_meeting_id === e.id || t.calendar_meeting_id === e.primary_calendar_meeting_id)) return "calendar_meeting_id";
           if ((0, n$.Y)(e.meeting_dedupe_key, e.start_ts, t.meeting_dedupe_key, t.start_time)) return "meeting_dedupe_key";
           let n = e.auto_start_info?.primary_recorder?.id,
            i = t.owner?.id,
            r = nU(e.title),
            s = nU(t.title);
           return (0, nA.r)(t) && null != r && r === s && nB(n) && n === i && Math.abs(e.start_ts - t.start_time) <= nq ? "title_notetaker_start" : null
          })(t, e) === a);
          if (n) return {
           agendaItem: n,
           reason: a
          }
         }
         return null
        }(e, a)?.agendaItem
       });
       return n ? i : ! function({
        agendaItem: e,
        speech: t
       }, a) {
        return a >= (e?.end_ts ?? t.start_time + (t.duration ?? 0) + v.Y)
       }(i, t.nowSeconds) ? (0, nA.H)(e) || t.stoppedSpeechOtids.has(e.otid) || (0, N.V)(nG(i, t.notetakerStatusByMeetingId)) ? i : null : null
      })(e, a) ?? []) : [],
      l = new Set(s.map(({
       speech: e
      }) => e.otid)),
      o = (function(e) {
       let t = new Map;
       for (let a of e) {
        let e = t.get(a.key);
        (null == e || function(e, t) {
         let a = (0, nA.r)(e);
         if (a !== (0, nA.r)(t)) return a;
         let n = e.duration ?? 0,
          i = t.duration ?? 0;
         if (n !== i) return n > i;
         let r = "number" == typeof e.calendar_meeting_id && Number.isFinite(e.calendar_meeting_id),
          s = "number" == typeof t.calendar_meeting_id && Number.isFinite(t.calendar_meeting_id);
         return r && !s
        }(a.speech, e.speech)) && t.set(a.key, a)
       }
       return Array.from(t.values())
      })((n = s.map(({
       speech: e
      }) => e).filter(e => (0, nA.r)(e)), i = new Set((0, n$.S)(n)), s.filter(({
       speech: e
      }) => (0, nA.r)(e) ? i.has(e) : !n.some(t => (0, n$.X)(t, e)))).map(({
       speech: e,
       agendaItem: t
      }) => {
       let a = null != t ? t.primary_calendar_meeting_id ?? t.id : e.calendar_meeting_id;
       return {
        key: null == a ? `meeting-otid-${e.otid}` : `meeting-${a}`,
        agendaItem: t,
        speech: e
       }
      })).sort((e, t) => t.speech.start_time - e.speech.start_time);
     return {
      dateGroups: (0, nb.f)(r.filter(e => !l.has(e.otid) && !(nK(e) && (a.stoppedSpeechOtids.has(e.otid) || !(0, N.V)(e.current_oa_status))))),
      meetingCards: o
     }
    })({
     speechList: e,
     showMeetingCards: s,
     agendaItems: t ?? [],
     notetakerStatusByMeetingId: a,
     stoppedSpeechOtids: new Set(n),
     nowSeconds: Date.now() / v.d
    }), [e, s, t, a, n, o])
   }(r ? M : nH),
   A = (0, l.useMemo)(() => ({
    speechList: M,
    isForYouFeed: r,
    error: y ?? null,
    isLoading: P,
    hasNextPage: !!k,
    isFetchingNextPage: S,
    fetchNextPage: w,
    retry: C ? w : T,
    isRetrying: E || S,
    selectedDateKey: m,
    pageCount: _?.pageCount ?? 0,
    feedIdentity: f,
    lastModifiedTS: _?.lastModifiedTS,
    meetingCards: D,
    dateGroups: R
   }), [_, M, D, R, r, y, P, k, S, w, C, E, T, m, f]),
   I = "trash" === e,
   O = (0, z.f)({
    ...(0, nF.f)(),
    enabled: I,
    select: n0
   }),
   F = (0, l.useMemo)(() => ({
    ...nJ,
    speechList: O.data ?? nH,
    error: O.error,
    isLoading: O.isLoading,
    retry: O.refetch,
    isRetrying: O.isRefetching,
    pageCount: +!!O.data,
    feedIdentity: f
   }), [O.data, O.error, O.isLoading, O.refetch, O.isRefetching, f]),
   L = d ? A : I ? F : nJ;
  return (0, t.jsx)(nZ.Provider, {
   value: L,
   children: a
  })
 }

 function n2() {
  let e = (0, l.useContext)(nZ);
  if (!e) throw Error("useCleanConversationFeedQuery must be used within a CleanConversationFeedQueryProvider");
  return e
 }
 var n4 = e.i(530151);

 function n3({
  message: e,
  dateString: a
 }) {
  return (0, t.jsxs)("div", {
   className: "empty-state",
   children: [(0, t.jsx)(n4.$, {
    dateString: a
   }), (0, t.jsx)("div", {
    className: (0, n.P)("mx-auto w-full pt-4", B.K, B.s),
    children: (0, t.jsx)("p", {
     className: "text-sm text-clean-muted-foreground",
     children: e
    })
   })]
  })
 }

 function n5(e, t = !1) {
  let a = (0, i.y)(x.f);
  if (!a || t) return null;
  let n = (0, X.f)(a),
   r = e.some(e => (0, e7.f)(e, n)),
   s = e.some(e => (0, ej.f)(e, n));
  return !r && s ? a : null
 }

 function n6({
  date: e
 }) {
  let a = (0, L.r)("home"),
   n = (0, nj.f)(),
   r = (0, i.y)(nS);
  return (0, t.jsx)(ng.O, {
   dateString: n(e),
   isSimplified: "simplified" === r,
   showSeparator: !1,
   isFirstGroup: !0,
   children: (0, t.jsx)("p", {
    className: "px-3 text-sm text-clean-muted-foreground",
    "data-testid": "clean-feed-missing-day",
    children: a("no_meetings_on_day")
   })
  })
 }
 var n9 = e.i(957674),
  n7 = e.i(151244),
  n8 = e.i(46949);
 let ie = (0, l.createContext)(null);

 function it({
  children: e
 }) {
  let {
   speechList: a,
   isForYouFeed: n,
   dateGroups: r,
   feedIdentity: s
  } = n2(), o = (0, l.useMemo)(() => n ? r.flatMap(e => e.speeches) : a, [n, r, a]), d = (0, n8.f)({
   conversations: o
  }), {
   handleClearSelection: c,
   selectedSpeechIds: u
  } = d, m = (0, i.F)(n7.D), f = (0, n9.F)({
   mutationKey: ["clean-trash-speeches"]
  }) > 0, h = (0, l.useMemo)(() => o.filter(({
   otid: e
  }) => u.has(e)), [o, u]);
  (0, l.useEffect)(() => {
   f || h.length === d.selectedConversations.length || m(h)
  }, [f, h, d.selectedConversations.length, m]), (0, l.useLayoutEffect)(() => c, [s, c]);
  let g = {
   ...d,
   selectedConversations: h
  };
  return (0, t.jsx)(ie.Provider, {
   value: g,
   children: e
  })
 }

 function ia() {
  let e = (0, l.useContext)(ie);
  if (!e) throw Error("useCleanFeedSelection must be used within a CleanFeedSelectionProvider");
  return e
 }

 function ii({
  source: e
 }) {
  let a, r = (0, L.r)("home"),
   s = (0, nj.f)(),
   l = (0, i.y)(nS),
   o = (0, no.g)(e),
   {
    speechList: d,
    error: c,
    isLoading: u,
    hasNextPage: m,
    isFetchingNextPage: f,
    fetchNextPage: h,
    retry: g,
    isRetrying: p,
    selectedDateKey: x,
    pageCount: _,
    feedIdentity: v
   } = n2(),
   b = nE({
    hasNextPage: m,
    isFetchingNextPage: f,
    fetchNextPage: h,
    feedIdentity: v,
    pageCount: _
   }),
   j = (0, nv.E)({
    identity: `${e}:${x??"all"}`,
    isLoading: u
   }),
   {
    selectedSpeechIds: y,
    handleToggleSpeechSelection: w
   } = ia(),
   N = n5(d.map(e => new Date(1e3 * e.start_time)));
  (0, nN.f)({
   enabled: !u,
   onTrack: () => (0, ny.E)({
    speechSource: e
   }),
   eventKey: e
  });
  let k = m && (0, t.jsx)(n_.f, {
    sentinelRef: b,
    isFetchingNextPage: f,
    conversationView: l,
    "data-testid": "clean-home-feed-loading-more"
   }),
   S = c && (0, t.jsx)(q.f, {
    message: r("load_error"),
    onRetry: g,
    isRetrying: p,
    className: "py-4"
   });
  if (u) a = (0, t.jsx)(nx.C, {
   conversationView: l,
   className: (0, n.P)("mt-4", o ? B.Y : "px-4"),
   enableCardMorph: j,
   "data-testid": "clean-home-feed-loading"
  });
  else if (c && 0 === _) a = (0, t.jsx)(q.f, {
   message: r("load_error"),
   onRetry: g,
   isRetrying: p,
   className: "py-16"
  });
  else {
   let i = (0, nb.f)(d);
   if (0 === i.length) {
    let i = "shared" === e ? "shared" : "own";
    a = (0, t.jsxs)("div", {
     className: (0, n.P)(x ? "mt-4" : "-mt-2", o ? B.Y : "px-4"),
     children: [m ? null : x ? (0, t.jsx)(n3, {
      message: r("no_conversations"),
      dateString: s(new Date(x))
     }) : (0, t.jsx)(np.f, {
      title: r(`clean_empty_state.${i}_title`),
      description: r(`clean_empty_state.${i}_description`),
      showActions: "own" === i
     }), S, k]
    })
   } else {
    let r = 0;
    a = (0, t.jsxs)("div", {
     className: (0, n.P)("mt-4", o ? B.Y : "px-4"),
     children: [N && (0, t.jsx)(n6, {
      date: N
     }), i.map(({
      key: a,
      date: n,
      speeches: i
     }, d) => (0, t.jsx)(ng.O, {
      dateString: s(n),
      isSimplified: "simplified" === l,
      showSeparator: "simplified" === l && (d > 0 || null != N),
      showTopSpacing: d > 0 || null != N,
      isFirstGroup: 0 === d && null == N,
      children: i.map(a => {
       let n = j ? (0, nv.w)(r) : void 0;
       return r += 1, (0, t.jsx)(ng.V, {
        morphSlot: n,
        children: (0, t.jsx)(nm.f, {
         speech: a,
         view: l,
         screen: D.Uc.homeFeed,
         isSelectable: o,
         isSelected: o && y.has(a.otid),
         onToggleSelection: o ? w : void 0,
         quickActions: o ? (0, t.jsx)(nh.f, {
          speech: a,
          screen: D.Uc.homeFeed
         }) : void 0,
         renderMoreButton: o ? (n, i) => (0, t.jsx)(nf.f, {
          speech: a,
          source: e,
          screen: D.Uc.homeFeed,
          isBare: n,
          onOpenChange: i
         }) : void 0
        })
       }, a.otid)
      })
     }, a)), S, k]
    })
   }
  }
  return (0, t.jsxs)(t.Fragment, {
   children: [a, o && (0, t.jsx)(nw.f, {})]
  })
 }
 var ir = e.i(888453),
  is = e.i(737814),
  il = e.i(945632),
  io = e.i(491482),
  id = e.i(575314),
  ic = e.i(775242),
  iu = e.i(407792),
  im = e.i(516772),
  ih = e.i(381401),
  ig = e.i(242405);

 function ip({
  selectedConversations: e,
  isAllSelected: a,
  onDone: n
 }) {
  let i = (0, L.r)("home.trash"),
   r = (0, L.r)("common.button"),
   s = (0, _.d)(),
   {
    screen: l
   } = (0, im.f)(),
   o = (0, io.f)((0, iu.f)()),
   d = (0, io.f)((0, ic.f)());
  return {
   run: async c => {
    let u = e.map(({
      otid: e
     }) => e),
     m = u.length,
     f = "restore" === c,
     h = {
      PromptType: f ? a ? D.hr.trashRestoreAll : D.hr.trashSelectedRestore : a ? D.hr.trashDeleteAll : D.hr.trashSelectedDelete,
      Screen: l
     };
    await (0, ih.f)({
     title: f ? i("restore_confirm_title", {
      count: m
     }) : i("delete_confirm_title"),
     message: i(`${c}_confirm_message`, {
      count: m
     }),
     confirmText: f ? i("restore") : i("delete_forever"),
     cancelText: r("cancel"),
     danger: !f,
     "data-testid": `trash-${c}-confirm-modal`,
     track: {
      openModal: () => (0, R.z)((0, D.Fz)(h)),
      cancel: () => (0, R.z)((0, D.pC)(h)),
      confirmed: () => (0, R.z)((0, D.Y3)(h))
     }
    }) && (f ? o : d).mutate({
     otids: u
    }, {
     onSuccess: () => {
      (0, ed.a)((0, t.jsx)(ec.e, {
       description: i(`${c}_success`, {
        count: m
       })
      })), n()
     },
     onError: () => {
      (0, ed.a)((0, t.jsx)(ec.F, {
       description: i(`${c}_error`)
      }))
     },
     onSettled: () => {
      s.invalidateQueries({
       queryKey: (0, nF.f)().queryKey
      })
     }
    })
   },
   t: i,
   restoreMutation: o,
   deleteMutation: d
  }
 }

 function ix(e) {
  let {
   run: a,
   t: n,
   restoreMutation: i,
   deleteMutation: r
  } = ip(e);
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(E.f, {
    caption: n("restore"),
    children: (0, t.jsx)(eD.T, {
     variant: "outline",
     "aria-label": n("restore"),
     iconStart: (0, t.jsx)(is.f, {
      size: 20
     }),
     className: ig.f,
     onClick: () => a("restore"),
     disabled: i.isPending,
     "data-testid": "trash-restore-button",
     children: n("restore")
    })
   }), (0, t.jsx)(E.f, {
    caption: n("delete_forever"),
    children: (0, t.jsx)(eD.T, {
     variant: "outline",
     "aria-label": n("delete_forever"),
     iconStart: (0, t.jsx)(il.f, {
      size: 20
     }),
     className: ig.f,
     onClick: () => a("delete"),
     disabled: r.isPending,
     "data-testid": "trash-delete-forever-button",
     children: n("delete_forever")
    })
   })]
  })
 }
 let i_ = () => {};

 function iv({
  speech: e,
  isBare: a,
  onOpenChange: n
 }) {
  let {
   run: i,
   t: r
  } = ip({
   selectedConversations: [e],
   isAllSelected: !1,
   onDone: i_
  });
  return (0, t.jsx)(id.f, {
   screen: D.Uc.homeFeed,
   isBare: a,
   onOpenChange: n,
   trackOpen: i_,
   items: [{
    label: r("restore"),
    icon: (0, t.jsx)(is.f, {
     size: 20
    }),
    onSelect: () => i("restore"),
    "data-testid": "trash-card-restore"
   }, {
    label: r("delete_forever"),
    icon: (0, t.jsx)(il.f, {
     size: 20
    }),
    onSelect: () => i("delete"),
    destructive: !0,
    "data-testid": "trash-card-delete-forever"
   }]
  })
 }

 function ib({
  feed: e
 }) {
  let a = no.C[e].source,
   {
    selectedConversations: n,
    isAllSelected: i,
    handleToggleSelectAll: r,
    handleClearSelection: s
   } = ia();
  return (0, no.g)(a, e) ? (0, t.jsx)(ir.f, {
   source: a,
   selectedConversations: n,
   isAllSelected: i,
   onToggleSelectAll: r,
   onDone: s,
   actions: "trash" === e ? (0, t.jsx)(ix, {
    selectedConversations: n,
    isAllSelected: i,
    onDone: s
   }) : void 0
  }) : null
 }
 var ij = e.i(679161),
  iy = e.i(899047);

 function iw({
  isSelectable: e = !1,
  selectedSpeechIds: a,
  onToggleSelection: n
 }) {
  let r = (0, L.r)("home"),
   s = (0, nj.f)(),
   l = (0, i.y)(x.f),
   o = (0, nv.E)({
    identity: l?.toISOString() ?? "all",
    isLoading: !1
   }),
   d = (0, i.y)(nS),
   {
    dateGroups: c,
    meetingCards: u
   } = n2(),
   m = n5(c.map(e => e.date), u.length > 0),
   f = 0;
  return (0, t.jsx)("div", {
   className: "relative",
   children: (0, t.jsx)("div", {
    children: 0 !== c.length || l || 0 !== u.length ? 0 === c.length ? l && u.length > 0 ? null : (0, t.jsx)(n3, {
     message: r("no_conversations"),
     dateString: s(l ?? void 0)
    }) : (0, t.jsxs)(t.Fragment, {
     children: [m && (0, t.jsx)(n6, {
      date: m
     }), c.map(({
      key: i,
      date: r,
      speeches: l
     }, c) => (0, t.jsx)(ng.O, {
      dateString: s(r),
      isSimplified: "simplified" === d,
      showSeparator: "simplified" === d && (c > 0 || null != m),
      showTopSpacing: c > 0 || null != m,
      isFirstGroup: 0 === c && null == m,
      withMiniControlsBoundary: !0,
      children: l.map(i => {
       let r = o ? (0, nv.w)(f) : void 0;
       return f += 1, (0, t.jsx)(ng.V, {
        morphSlot: r,
        children: (0, t.jsx)(nm.f, {
         speech: i,
         view: d,
         isLive: (0, nA.r)(i),
         screen: D.Uc.homeFeed,
         isSelectable: e,
         isSelected: e && (a?.has(i.otid) ?? !1),
         onToggleSelection: e ? n : void 0,
         quickActions: e ? (0, t.jsx)(nh.f, {
          speech: i,
          screen: D.Uc.homeFeed
         }) : void 0,
         renderMoreButton: e ? (e, a) => (0, t.jsx)(nf.f, {
          speech: i,
          screen: D.Uc.homeFeed,
          isBare: e,
          onOpenChange: a
         }) : () => !1
        })
       }, i.otid)
      })
     }, i))]
    }) : (0, t.jsx)(np.f, {
     title: r("clean_empty_state.own_title"),
     description: r("clean_empty_state.own_description"),
     showActions: !0
    })
   })
  })
 }
 let iN = 60 * v.d,
  ik = ["my_agenda"],
  iS = [{
   label: "0_5m",
   max: 300
  }, {
   label: "5_15m",
   max: 900
  }, {
   label: "15_30m",
   max: 1800
  }, {
   label: "30_60m",
   max: 3600
  }, {
   label: "60m_plus",
   max: 1 / 0
  }],
  iC = (0, au.K)("home-card.stale-live-monitor").createCounter("stale_live_speech_total");
 var iP = e.i(455074);
 let iE = (0, no.g)(void 0, "for-you"),
  iT = iE ? B.Y : B.c;

 function iM() {
  let e, a, r = (0, L.r)("home"),
   s = (0, i.y)(nS);
  (0, ij.f)();
  let o = (0, iy.f)(),
   d = (0, _.d)(),
   c = (0, $.f)("home_page_live_speech_telemetry"),
   {
    speechList: u,
    error: m,
    isLoading: f,
    hasNextPage: h,
    isFetchingNextPage: g,
    fetchNextPage: p,
    retry: x,
    isRetrying: b,
    selectedDateKey: y,
    lastModifiedTS: w,
    pageCount: N,
    feedIdentity: k
   } = n2();
  e = (0, _.d)(), a = (0, l.useMemo)(() => nQ({
   selectedDateKey: y
  }), [y]), (0, l.useEffect)(() => {
   if (!c) return;
   let t = () => null != e.getQueryData(ik) && null != e.getQueryData(a),
    n = () => {
     let t, n = function(e) {
      let t = e.getQueryData(ik),
       a = new Map;
      for (let e of t?.agenda_items ?? []) "number" == typeof e.end_ts && ("number" == typeof e.id && a.set(e.id, e.end_ts), "number" == typeof e.primary_calendar_meeting_id && a.set(e.primary_calendar_meeting_id, e.end_ts));
      return a
     }(e);
     if (0 === n.size) return;
     let i = (t = e.getQueryData(a), t?.pages.flatMap(e => e.speeches) ?? []);
     if (0 !== i.length) {
      let e = Math.floor(Date.now() / v.d);
      for (let t of i) {
       if (!(0, nA.r)(t) || null == t.calendar_meeting_id) continue;
       let a = n.get(t.calendar_meeting_id);
       if (null == a) continue;
       let i = e - a;
       i <= 0 || iC.add(1, {
        bucket: function(e) {
         for (let t of iS)
          if (e < t.max) return t.label;
         return iS[iS.length - 1].label
        }(i),
        mode: "otter-va" === t.appid ? "va" : "adhoc"
       })
      }
     }
    },
    i = null,
    r = null,
    s = () => {
     r?.(), r = null, n(), i = setInterval(n, iN)
    };
   return t() ? s() : r = e.getQueryCache().subscribe(() => {
    t() && s()
   }), () => {
    i && clearInterval(i), r?.()
   }
  }, [c, e, a]);
  let [S] = (0, l.useState)(() => Math.floor(Date.now() / v.d)), {
   selectedSpeechIds: C,
   handleToggleSpeechSelection: P
  } = ia(), E = (0, i.F)(iP.f);
  (0, l.useEffect)(() => {
   E(u.map(e => e.otid))
  }, [u, E]);
  let T = null != y && !(0, td.f)(new Date(y)),
   {
    data: M
   } = (0, z.f)((0, j.v)({
    lastModifiedTS: w ?? (f || y ? void 0 : S),
    selectedDateKey: y,
    desktopForeground: o,
    useSerializer: "CleanHomeFeedSpeechSerializer"
   }));
  (0, l.useEffect)(() => {
   if (!M?.length) return;
   let e = nQ({
     selectedDateKey: y
    }),
    t = d.getQueryData(e),
    a = new Set(t?.pages.flatMap(e => e.speeches.map(e => e.otid)));
   if (!T && M.some(e => !a.has(e.otid))) return void d.invalidateQueries({
    queryKey: nW
   });
   let n = new Map(M.map(e => [e.otid, e]));
   d.setQueryData(e, e => e && {
    ...e,
    pages: e.pages.map(e => ({
     ...e,
     speeches: e.speeches.map(e => n.get(e.otid) ?? e)
    }))
   })
  }, [M, d, y, T]);
  let D = nE({
   hasNextPage: h,
   isFetchingNextPage: g,
   fetchNextPage: p,
   feedIdentity: k,
   pageCount: N
  });
  return f ? (0, t.jsx)(nx.C, {
   conversationView: s,
   className: (0, n.P)("mt-2", iT)
  }) : m && 0 === N ? (0, t.jsx)(q.f, {
   message: r("load_error"),
   onRetry: x,
   isRetrying: b,
   className: (0, n.P)("py-16", iT)
  }) : (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsxs)("div", {
    className: (0, n.P)(0 === u.length ? "-mt-2" : "mt-2", iT),
    children: [(0, t.jsx)(iw, {
     isSelectable: iE,
     selectedSpeechIds: C,
     onToggleSelection: P
    }), m && (0, t.jsx)(q.f, {
     message: r("load_error"),
     onRetry: x,
     isRetrying: b,
     className: "py-4"
    }), h && (0, t.jsx)(n_.f, {
     sentinelRef: D,
     isFetchingNextPage: g,
     conversationView: s,
     "data-testid": "home-speech-cards-loading"
    })]
   }, y), iE && (0, t.jsx)(nw.f, {})]
  })
 }
 var iD = e.i(415440),
  iR = e.i(617971),
  iz = e.i(932750),
  iA = e.i(677659),
  iI = e.i(125432),
  iO = e.i(651207),
  iF = e.i(44565),
  iL = e.i(911662);

 function i$({
  agendaItem: e,
  speech: a
 }) {
  let n = (0, L.r)("home.meetings"),
   i = (0, t$.f)(),
   r = a.title?.trim() || e?.title?.trim() || n("note_fallback"),
   s = e?.start_ts || a.start_time,
   l = [s ? i((0, iL.f)(s)) : null, a.owner?.name].filter(Boolean).join(" • ");
  return (0, t.jsxs)("div", {
   className: "flex min-w-0 items-start gap-4",
   children: [(0, t.jsxs)("div", {
    className: "flex min-w-0 flex-1 flex-col",
    children: [(0, t.jsx)("h3", {
     className: "truncate text-sm font-semibold leading-5 text-clean-foreground",
     children: r
    }), (0, t.jsx)("p", {
     "data-testid": "clean-live-meeting-subtitle",
     className: "truncate text-[13px] leading-5 text-clean-muted-foreground",
     children: l
    })]
   }), (0, t.jsx)(iq, {
    speech: a
   })]
  })
 }

 function iq({
  speech: e
 }) {
  let a = (0, nh.j)({
   speech: e,
   screen: D.Uc.homeFeed
  });
  return a.some(e => !e.disabled) ? (0, t.jsx)(id.f, {
   items: a,
   screen: D.Uc.homeFeed
  }) : null
 }

 function iB({
  join: e,
  speech: a
 }) {
  let n = (0, L.r)("home.meetings");
  if (!e) return null;
  let {
   confUrl: i,
   confPlatform: r
  } = e, s = r.label ? n("open_platform", {
   platform: r.label
  }) : n("open_generic");
  return (0, t.jsx)("div", {
   className: "flex items-center gap-2",
   "data-testid": "clean-live-meeting-actions",
   children: (0, t.jsx)(E.f, {
    caption: s,
    children: (0, t.jsx)(C.f, {
     asChild: !0,
     variant: "tertiary",
     size: "sm",
     "data-testid": "live-actions-join-meeting-new",
     children: (0, t.jsx)("a", {
      href: i,
      "aria-label": s,
      target: "_blank",
      rel: "noopener noreferrer",
      onClick: e => {
       e.stopPropagation(), (0, iA.g)(a, D.EF.joinMeeting, D.Uc.homeFeed)
      },
      children: (0, t.jsx)(r.Icon, {
       size: 20
      })
     })
    })
   })
  })
 }
 var iU = e.i(826026),
  iG = e.i(567773),
  iK = e.i(252322),
  iV = e.i(569921);

 function iQ({
  controls: e,
  status: a,
  meetingLink: n
 }) {
  let i = (0, aD.f)(),
   r = (0, L.r)("recording.adhoc_recording")(e.isPaused ? "resume_button_label" : "pause_button_label"),
   s = e.isAdhocRecording ? (0, t.jsx)(C.f, {
    variant: "play",
    size: "sm",
    "aria-label": e.stopLabel,
    disabled: e.isAdhocStopping,
    onClick: e.handleStop,
    "data-testid": "live-actions-stop-recording",
    className: "text-[var(--clean-gray-900)] disabled:!text-[var(--clean-gray-900)]",
    children: (0, t.jsx)(iV.f, {
     size: 28
    })
   }) : (0, t.jsx)(eD.T, {
    variant: "criticalGhost",
    size: "sm",
    onClick: e.handleStop,
    "data-testid": "live-actions-stop-recording",
    className: "px-1.5 text-[13px] leading-5",
    children: e.stopLabel
   }),
   l = e => e.stopPropagation();
  return (0, t.jsxs)("div", {
   "data-testid": "clean-live-meeting-status-bar",
   className: "flex h-[44px] cursor-default items-center justify-between gap-3 px-3",
   onClick: l,
   onAuxClick: l,
   children: [(0, t.jsx)("div", {
    className: "flex min-w-0 items-center gap-2.5 text-sm leading-5",
    children: a
   }), (0, t.jsxs)("div", {
    className: "flex shrink-0 items-center gap-2",
    children: [n, e.shouldRenderSwitchAction && (0, t.jsx)(E.f, {
     "data-testid": "switch-recording-tooltip",
     caption: !e.canStartRecording && e.cannotStartReason ? e.cannotStartReason : i,
     children: (0, t.jsx)(eD.T, {
      variant: "outlineSurface",
      size: "sm",
      iconStart: (0, t.jsx)(aC.f, {
       size: 20
      }),
      onClick: e.handleSwitch,
      disabled: !e.canStartRecording,
      loading: e.isStartingRecording,
      "data-testid": "switch-recording-button",
      className: "text-clean-secondary-foreground",
      children: e.switchLabel
     })
    }), e.isAdhocRecording && e.shouldRenderStopAction && !!(n || e.shouldRenderSwitchAction) && (0, t.jsx)("div", {
     "aria-hidden": "true",
     "data-testid": "adhoc-controls-separator",
     className: "h-5 w-px shrink-0 bg-clean-border"
    }), e.isAdhoc && (0, t.jsx)(E.f, {
     caption: r,
     children: (0, t.jsx)(C.f, {
      variant: "play",
      size: "sm",
      "aria-label": r,
      "data-testid": "live-actions-pause-recording",
      onClick: e.handlePause,
      loading: e.isPauseResumePending,
      className: "text-[var(--clean-gray-900)] disabled:!text-[var(--clean-gray-900)]",
      children: e.isPaused ? (0, t.jsx)(iK.f, {
       size: 24
      }) : (0, t.jsx)(iG.f, {
       size: 24
      })
     })
    }), e.shouldRenderStopAction ? e.isAdhocRecording ? (0, t.jsx)(E.f, {
     caption: e.stopLabel,
     children: s
    }) : s : null]
   })]
  })
 }
 var iW = e.i(279967),
  iY = e.i(58591),
  iH = e.i(605298),
  iZ = e.i(25483),
  iJ = e.i(175772),
  iX = e.i(577962);

 function i0({
  chunks: e,
  wordSeparator: a
 }) {
  return e.map((n, i) => {
   var r;
   let s, o = (r = n.alignment, s = new Map, r.map(e => {
    let t = `${e.start}:${e.word}`,
     a = s.get(t) ?? 0;
    return s.set(t, a + 1), `${t}:${a}`
   }));
   return (0, t.jsxs)(l.Fragment, {
    children: [n.alignment.map((e, n) => (0, t.jsxs)(l.Fragment, {
     children: [n > 0 ? a : null, (0, t.jsx)("span", {
      className: "animate-canvasWordReveal inline-block whitespace-pre-wrap",
      children: e.word
     })]
    }, o[n])), i < e.length - 1 ? "\n" : null]
   }, n.id)
  })
 }

 function i1({
  speech: e
 }) {
  let a, n, i = (0, m.p)(),
   {
    latestSpeaker: r,
    latestCaption: s,
    latestSpeakerChunk: l,
    wordSeparator: o,
    avatarUrl: d
   } = (a = (0, iJ.f)(e), (0, iX.f)(e.otid), n = (0, L.r)("conversation.transcript"), {
    ...a,
    latestSpeaker: a.latestSpeaker ?? n("unknown_speaker")
   });
  return (0, iZ.o)(e) ? null : (0, t.jsx)(tQ.f.div, {
   initial: i ? {
    height: "auto",
    opacity: 0
   } : {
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
   transition: (0, nc.y)(i, nc.O.base),
   className: "overflow-hidden",
   children: (0, t.jsxs)("div", {
    className: "flex h-[88px] flex-col gap-2 border-l border-clean-border pl-2",
    children: [(0, t.jsxs)("div", {
     className: "flex min-w-0 items-center gap-1",
     children: [(0, t.jsx)("span", {
      className: "flex size-5 shrink-0 items-center justify-center",
      children: (0, t.jsx)(tM.E, {
       size: "xxs",
       name: r,
       imageUrl: d,
       "data-testid": "clean-live-speaker-avatar"
      })
     }), (0, t.jsx)("span", {
      className: "truncate text-sm font-semibold leading-5 text-clean-foreground",
      children: r
     })]
    }), (0, t.jsx)("div", {
     "data-testid": "clean-live-caption",
     className: "min-h-0 flex-1 whitespace-pre-line text-sm leading-5 text-clean-foreground",
     children: s && (0, t.jsx)(iY.f, {
      maxLines: 3,
      children: (0, t.jsx)(i0, {
       chunks: l,
       wordSeparator: o
      })
     })
    })]
   })
  }, "live-snippet")
 }

 function i2({
  speech: e,
  isMd: a
 }) {
  let i = (0, L.r)("home.meetings"),
   r = (0, m.p)(),
   s = (0, iH.f)(e.otid);
  return (0, t.jsx)(F.f, {
   children: s && !(0, iZ.o)(e) && (0, t.jsx)(tQ.f.div, {
    initial: r ? {
     height: "auto",
     opacity: 0
    } : {
     height: 0,
     opacity: 0
    },
    animate: {
     height: "auto",
     opacity: 1,
     transitionEnd: {
      overflow: "visible"
     }
    },
    exit: {
     height: 0,
     opacity: 0,
     overflow: "hidden"
    },
    transition: (0, nc.y)(r, nc.O.base),
    className: (0, n.P)("shrink-0 overflow-hidden", !0 === a && "w-[148px]", !1 === a && "w-full", null === a && "w-full md:w-[148px]"),
    children: (0, t.jsx)("div", {
     className: (0, n.P)(!1 === a && "pt-4", null === a && "pt-4 md:pt-0"),
     children: (0, t.jsx)("div", {
      "data-flip-id": "live-screenshot",
      "data-flip-scale": !0,
      className: "aspect-[5/3] overflow-hidden rounded-sm border border-[rgb(0_0_0/0.15)]",
      children: (0, t.jsx)(iW.f, {
       imageUrl: s.url,
       alt: i("live_shared_screen_alt"),
       ratio: 5 / 3,
       className: "rounded-sm",
       "data-testid": "clean-live-thumbnail"
      })
     })
    })
   }, "live-thumbnail")
  })
 }

 function i4({
  agendaItem: e,
  speech: a,
  isLive: i,
  status: r,
  controls: s
 }) {
  let o, d, c = (0, l.useRef)(null),
   u = a9(c),
   m = i || (a.duration ?? 0) > 0,
   f = (d = (o = e?.conf_join_url || a.conf_join_url) ? tB(o) : null, o && d?.key ? {
    confUrl: o,
    confPlatform: d
   } : null);
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(iQ, {
    controls: s,
    meetingLink: f ? (0, t.jsx)(iB, {
     join: f,
     speech: a
    }) : null,
    status: (0, t.jsx)(iU.W, {
     status: r,
     phase: s.phase,
     platform: f?.confPlatform.label
    })
   }), (0, t.jsxs)("div", {
    className: "-mx-px -mb-px flex flex-col gap-2 rounded-lg border border-clean-border bg-clean-surface p-3",
    children: [(0, t.jsx)(i$, {
     agendaItem: e,
     speech: a
    }), (0, t.jsxs)("div", {
     ref: c,
     className: (0, n.P)("flex md:[--flip-wide:1]", !m && "hidden", !0 === u && "flex-row items-start gap-3", !1 === u && "flex-col", null === u && "flex-col md:flex-row md:items-start md:gap-3"),
     children: [(0, t.jsx)("div", {
      className: "flex min-w-0 flex-1 flex-col gap-2",
      children: m && (0, t.jsx)(i1, {
       speech: a
      })
     }), m && (0, t.jsx)(i2, {
      speech: a,
      isMd: u
     })]
    })]
   })]
  })
 }
 var i3 = e.i(404868),
  i5 = e.i(184628),
  i6 = e.i(408568),
  i9 = e.i(752745);

 function i7({
  reduce: e,
  children: a,
  ref: n
 }) {
  let i = (0, iD.L)();
  return (0, t.jsx)(tQ.f.div, {
   ref: n,
   inert: !i || void 0,
   initial: e ? {
    opacity: 1
   } : {
    opacity: 0
   },
   animate: {
    opacity: 1
   },
   exit: e ? {
    opacity: 1
   } : {
    opacity: 0
   },
   transition: (0, nc.y)(e, nc.O.base),
   children: a
  })
 }

 function i8({
  agendaItem: e,
  speech: a
 }) {
  let r = (0, nA.r)(a),
   s = (0, L.r)("home.meetings"),
   o = (0, l.useRef)(null),
   d = (0, m.p)(),
   c = (0, i.y)(b.f),
   {
    handleLink: u,
    prefetchConversation: f,
    makeHref: h
   } = (0, iz.f)({
    speechOtid: a.otid
   }),
   {
    enabled: g
   } = (0, iI.f)(),
   p = (0, l.useMemo)(() => (0, iR.f)(a, {
    notesMvpEnabled: g
   }), [a.live_status, a.speech_processing_state, a.appid, a.duration, a.process_finished, g]),
   x = a.appid === nL.T.OTTER_VA ? (0, N.N)(nG({
    agendaItem: e,
    speech: a
   }, c)) : null,
   j = function({
    agendaItem: e,
    speech: a,
    isLive: n,
    status: r
   }) {
    let s = (0, L.r)("home.meetings"),
     o = (0, L.r)("clean-home.upcoming"),
     d = (0, L.r)("transcript:stop-notetaker"),
     c = (0, i6.f)(),
     u = (0, i9.f)((0, i5.e)("web_stop_va")) ?? !1,
     m = (0, _.d)(),
     {
      hasManualRecording: f,
      recorderState: h,
      pauseRecording: g,
      resumeRecording: p,
      stopRecording: x
     } = (0, nD.useRecording)({
      otid: a.otid
     }),
     {
      startNewRecording: b,
      canStartRecording: j,
      isStartingRecording: w,
      cannotStartReason: N
     } = (0, aR.useRecordingSimplifiedStart)(),
     {
      isManualRecordingBlocked: k,
      requestRecordingConfirmation: S
     } = (0, az.f)(),
     [C, P] = (0, i.q)(nP),
     E = (0, i3.Z)({
      isLive: n || f && nR.y.has(h),
      isNotetakerJoining: (0, nA.H)(a),
      hasStoppedNotetaker: C.includes(a.otid),
      status: r,
      isAdhocPaused: f && h === nR.F.PAUSED,
      isAdhocStopping: f && (h === nR.F.STOPPING || h === nR.F.STOPPED)
     }),
     T = f && ("live" === E || "livePaused" === E),
     M = "liveStopping" === E,
     D = "livePaused" === E,
     z = (0, i3.j)(E) || "joining" === E || "waitingForHost" === E,
     A = a.appid === nL.T.OTTER_VA,
     I = null != c && a.owner?.id === c,
     O = A && (I || u && !!a.can_be_stopped_by_non_owner),
     F = (f || A) && z,
     $ = A && !k && !!(r?.canSwitchToDevice || "stopped" === E && r?.phase !== "failed"),
     q = h === nR.F.PAUSING || h === nR.F.RESUMING,
     B = a.owner?.first_name || a.owner?.name || s("stop_notetaker_confirm_non_owner_fallback"),
     U = a.owner?.email,
     G = f ? s("stop_recording_action") : s("stop_notetaker_action", {
      notetaker: tA.$
     }),
     K = o("record_now"),
     V = (0, l.useCallback)(e => {
      e.stopPropagation(), !f || q || (D ? p() : g())
     }, [f, D, q, g, p]),
     Q = (0, l.useCallback)(async () => {
      let e = (0, ed.a)((0, t.jsx)(ec.r, {
       "data-testid": "stopping-notetaker-toast",
       description: s("stopping_notetaker", {
        notetaker: tA.$.toLowerCase()
       })
      }));
      try {
       await em.Uv({
        query: {
         speech_otid: a.otid
        },
        throwOnError: !0
       }), P(e => [...e, a.otid])
      } catch {
       (0, ed.X)(e), (0, ed.a)((0, t.jsx)(ec.F, {
        description: s("stop_notetaker_error", {
         notetaker: tA.$.toLowerCase()
        })
       }))
      }
     }, [P, a.otid, s]),
     W = (0, l.useCallback)(() => (0, ih.f)({
      title: d("confirmDialog.requestPermission.title", {
       notetakerName: tA.$
      }),
      message: U ? d("confirmDialog.requestPermission.descriptionWithEmail", {
       notetakerName: tA.$,
       ownerName: B,
       ownerEmail: U
      }) : d("confirmDialog.requestPermission.description", {
       notetakerName: tA.$,
       ownerName: B
      }),
      confirmText: d("confirmDialog.requestPermission.continue"),
      cancelText: d("confirmDialog.requestPermission.cancel")
     }), [U, B, d]),
     Y = (0, l.useCallback)(async e => {
      if (e?.stopPropagation(), !q) {
       if (f) {
        x(), (0, ed.a)((0, t.jsx)(ec.r, {
         "data-testid": "stopping-recording-toast",
         description: s("stopping_recording")
        }), {
         duration: v.d
        }), (0, R.z)("General_ButtonAction", {
         UIElementID: "agendaCardStopRecording",
         Screen: "homeFeed"
        });
        return
       }
       O ? await (0, ih.f)({
        title: s("stop_notetaker_confirm_title", {
         notetaker: tA.$.toLowerCase()
        }),
        message: I ? s("stop_notetaker_confirm_message", {
         notetaker: tA.$.toLowerCase()
        }) : s("stop_notetaker_confirm_non_owner_message", {
         ownerName: B,
         notetaker: tA.$.toLowerCase()
        }),
        confirmText: s("stop_notetaker_confirm_button"),
        cancelText: s("stop_notetaker_confirm_cancel"),
        size: "cleanSm"
       }) && ((0, R.z)("General_ButtonAction", {
        UIElementID: "agendaCardStopRecording",
        Screen: "homeFeed"
       }), await Q()) : await W()
      }
     }, [O, f, I, q, W, B, Q, x, s]),
     H = (0, l.useCallback)(async t => {
      if (t.stopPropagation(), !$ || !j || w || !await S()) return;
      (0, R.z)("General_ButtonAction", {
       UIElementID: "agendaCardRecordNow",
       Screen: "homeFeed"
      });
      let n = e?.id ?? a.calendar_meeting_id;
      null != await b({
       type: "global",
       calendarMeetingId: null == n ? void 0 : String(n),
       meetingOtid: e?.meeting_otid
      }) && (m.invalidateQueries({
       queryKey: y.r
      }), z && O && await Q())
     }, [e?.id, e?.meeting_otid, j, w, $, O, z, m, S, a.calendar_meeting_id, b, Q]);
    return {
     cannotStartReason: N,
     canStartRecording: j,
     handlePause: V,
     handleStop: Y,
     handleSwitch: H,
     isAdhoc: T,
     isAdhocRecording: f,
     isAdhocStopping: M,
     isPaused: D,
     isPauseResumePending: q,
     isStartingRecording: w,
     phase: E,
     shouldRenderStopAction: F,
     shouldRenderSwitchAction: $,
     stopLabel: G,
     switchLabel: K
    }
   }({
    agendaItem: e,
    speech: a,
    status: x,
    isLive: r
   }),
   {
    phase: w
   } = j,
   k = "stopped" !== w && (x?.isError || x?.phase === "issue" && null !== x.copyKey),
   S = a.title?.trim() || e?.title?.trim() || s("note_fallback"),
   C = h(p);
  (0, iO.f)({
   elementRef: o,
   onImpression: () => (0, iA.u)(a, D.Uc.homeFeed)
  });
  let P = (0, l.useCallback)(e => {
   "key" in e && (e.target !== e.currentTarget || "Enter" !== e.key && " " !== e.key) || ("key" in e && " " === e.key && e.preventDefault(), e.stopPropagation(), (0, iA.g)(a, D.EF.card, D.Uc.homeFeed), u(e, p))
  }, [u, p, a]);
  return (0, t.jsx)(tQ.f.div, {
   ref: o,
   layout: "position",
   transition: (0, nc.y)(d),
   role: "link",
   tabIndex: 0,
   "aria-label": s("open_meeting_aria", {
    title: S
   }),
   "data-testid": "clean-meeting-card",
   "data-variant": w,
   ...(0, iF.f)(C),
   onMouseDown: f,
   onClick: P,
   onAuxClick: P,
   onKeyDown: P,
   className: (0, n.P)("cursor-pointer overflow-hidden rounded-lg border bg-clean-secondary outline-none focus-visible:ring-2 focus-visible:ring-clean-ring", k ? "border-clean-status-warning-border shadow-[0_0_24px_4px_color-mix(in_oklch,var(--clean-status-warning-border)_20%,transparent)]" : (0, i3.j)(w) ? "border-clean-status-danger-border shadow-[0_0_24px_4px_color-mix(in_oklch,var(--clean-status-danger-border)_20%,transparent)]" : "border-clean-border"),
   children: (0, t.jsx)(F.f, {
    mode: "popLayout",
    children: (0, t.jsx)(i7, {
     reduce: d,
     children: (0, t.jsx)(i4, {
      agendaItem: e,
      speech: a,
      isLive: r,
      status: x,
      controls: j
     })
    }, r ? "live" : "joining")
   })
  })
 }

 function re({
  gutterClassName: e
 }) {
  let {
   meetingCards: a
  } = n2();
  return 0 === a.length ? null : (0, t.jsx)("div", {
   className: e,
   "data-testid": "clean-home-meeting-cards",
   children: (0, t.jsx)("div", {
    className: (0, n.P)("mx-auto flex flex-col gap-3", B.K),
    children: a.map(({
     key: e,
     agendaItem: a,
     speech: n
    }) => (0, t.jsx)(ng.V, {
     children: (0, t.jsx)(i8, {
      agendaItem: a,
      speech: n
     })
    }, e))
   })
  })
 }
 var rt = e.i(333173);
 let ra = "pointer-events-auto min-w-0 rounded-lg px-1.5 font-semibold [@container(min-width:480px)]:[&_[data-icon=start]]:hidden [@container_not_(min-width:480px)]:[&_[data-label]]:hidden";

 function rn({
  onDateChange: e
 }) {
  let a = (0, L.r)("home.navigation"),
   {
    labels: r,
    formatMonthYear: s,
    formatYear: o,
    formatDayLabel: d,
    formatMonth: c
   } = (0, e8.f)(),
   u = (0, nj.f)(),
   m = tn(),
   {
    screen: f
   } = (0, im.f)(),
   [h, g] = (0, i.q)(x.f),
   p = h ? u(h) : a("dateFilter"),
   [_, v] = (0, i.q)(nC),
   b = new Date,
   [j, y] = (0, l.useState)(() => (0, I.f)(h ?? b));
  return (0, t.jsxs)(aZ.S, {
   open: "date" === _,
   modal: !1,
   onOpenChange: e => {
    v(t => e ? "date" : "date" === t ? null : t), e && (y((0, I.f)(h ?? b)), (0, iA.P)({
     screen: f
    }))
   },
   children: [(0, t.jsxs)("div", {
    className: "pointer-events-auto flex min-w-0 items-center gap-1",
    children: [(0, t.jsx)(E.f, {
     caption: a("dateFilter"),
     children: (0, t.jsx)(aZ.P, {
      asChild: !0,
      children: (0, t.jsx)(eD.T, {
       "aria-label": h ? `${a("dateFilter")}: ${p}` : p,
       iconStart: (0, t.jsx)(ao.f, {
        size: 20
       }),
       iconEnd: (0, t.jsx)(aP.f, {}),
       variant: "tertiary",
       className: (0, n.P)(ra, null !== h && "bg-clean-interaction-pressed"),
       "data-testid": "clean-home-date-filter",
       children: p
      })
     })
    }), null !== h && (0, t.jsx)(E.f, {
     caption: a("clearDateFilter"),
     children: (0, t.jsx)(C.f, {
      variant: "tertiary",
      size: "sm",
      shape: "circle",
      "aria-label": a("clearDateFilter"),
      "data-testid": "clean-home-date-filter-clear",
      onClick: () => {
       (0, R.z)("General_ButtonAction", {
        UIElementID: "calendarFilterClear",
        Screen: "homeFeed"
       }), g(null), e?.()
      },
      children: (0, t.jsx)(eo.f, {})
     })
    })]
   }), (0, t.jsx)(aZ.c, {
    children: (0, t.jsx)(aZ.b, {
     align: "end",
     sideOffset: 6,
     children: (0, t.jsx)(e6.f, {
      value: h,
      month: j,
      onMonthChange: y,
      onDayClick: t => {
       (0, iA.V)({
        screen: f
       }), g(t), v(e => "date" === e ? null : e), e?.()
      },
      isDateDisabled: e => (0, ej.f)(e, m) || (0, to.f)(e, b),
      labels: r,
      formatMonthYear: s,
      formatYear: o,
      formatDayLabel: d,
      formatMonth: c,
      minMonth: (0, I.f)(m),
      maxMonth: (0, I.f)((0, e9.f)(b, 1)),
      width: "compact",
      showTodayIndicator: !0,
      persistTodayIndicator: !0,
      "data-testid": "clean-home-date-filter-calendar"
     })
    })
   })]
  })
 }
 var ri = e.i(644093);

 function rr({
  isFeedOverflowing: e
 }) {
  let [a, n] = (0, i.q)(nS), {
   speechList: r,
   isLoading: s
  } = n2();
  return "detailed" !== a || e ? (0, t.jsx)("div", {
   className: "pointer-events-auto",
   children: (0, t.jsx)(ri.f, {
    value: a,
    onValueChange: n,
    screen: "homeFeed",
    detailedTestId: "clean-home-navigation-card-view",
    simplifiedTestId: "clean-home-navigation-simplified-view",
    indicatorTestId: "clean-home-navigation-view-indicator",
    disabled: !s && 0 === r.length
   })
  }) : null
 }
 let rs = "var(--clean-background)",
  rl = `linear-gradient(to bottom, ${rs} 0%, ${rs} 38%, transparent 100%)`;

 function ro({
  feed: e,
  onDateChange: a,
  onFeedChange: r,
  rootRef: o,
  sectionLabelRef: d,
  controlsRef: c,
  isFeedOverflowing: u
 }) {
  let m = (0, L.r)("home.navigation"),
   f = (0, s.useSearchParams)(),
   h = (0, i.y)(x.f),
   [g, p] = (0, i.q)(nC);
  (0, l.useEffect)(() => () => p(null), [p]);
  let _ = "trash" !== e && h && !(0, td.f)(h) ? m("sectionPast") : m("sectionRecent"),
   v = m(no.C[e].labelKey),
   b = (0, no.M)(e);
  return (0, t.jsxs)("div", {
   ref: o,
   className: "group sticky top-2 z-[21] h-10 shrink-0 bg-clean-background pointer-events-none [container-type:inline-size] before:absolute before:inset-x-0 before:bottom-full before:h-2 before:bg-clean-background",
   "data-testid": "clean-home-navigation",
   children: [(0, t.jsx)("div", {
    className: (0, n.P)("h-full w-full", b),
    children: (0, t.jsxs)("div", {
     className: (0, n.P)("mx-auto flex h-full w-full items-center justify-between gap-2", B.K),
     children: [(0, t.jsx)("h2", {
      ref: d,
      className: (0, n.P)("min-w-0 flex-1 truncate text-sm font-semibold text-clean-foreground", B.s),
      "data-testid": "clean-home-section-heading",
      children: _
     }), (0, t.jsxs)("div", {
      ref: c,
      className: "flex min-w-0 items-center gap-2",
      children: [(0, t.jsx)("nav", {
       "aria-label": m("navigationLabel"),
       className: "flex min-w-0 items-center",
       children: (0, t.jsx)(aJ.g, {
        disableHoverableContent: !0,
        children: (0, t.jsxs)(aJ.D, {
         children: [(0, t.jsx)(aZ.f, {
          align: "end",
          open: "feed" === g,
          modal: !1,
          onOpenChange: e => {
           (0, R.z)((0, D.VY)({
            Screen: "homeFeed",
            UIElementID: "NavigationListDropdown"
           })), p(t => e ? "feed" : "feed" === t ? null : t)
          },
          className: "w-[191px]",
          trigger: (0, t.jsx)(aJ.y, {
           asChild: !0,
           children: (0, t.jsx)(eD.T, {
            variant: "tertiary",
            "aria-label": v,
            iconStart: (0, t.jsx)(rt.f, {
             size: 20
            }),
            iconEnd: (0, t.jsx)(aP.f, {}),
            className: ra,
            "data-testid": "clean-home-navigation-trigger",
            children: v
           })
          }),
          items: no.Q.map(t => ({
           label: m(no.C[t].labelKey),
           href: (0, no.Y)(t, f.toString()),
           onSelect: () => (function(t) {
            t !== e && ((0, iA.C)({
             pathUrl: no.C[t].legacyPathUrl
            }), p(null), r(t))
           })(t),
           selected: e === t,
           "aria-current": e === t ? "page" : void 0,
           "data-testid": `clean-home-navigation-${t}`
          }))
         }), (0, t.jsx)(aJ.n, {
          children: (0, t.jsx)(aJ.Y, {
           side: "top",
           children: m("filterConversations")
          })
         })]
        })
       })
      }), "trash" !== e && (0, t.jsx)(rn, {
       onDateChange: a
      }), (0, t.jsx)(rr, {
       isFeedOverflowing: u
      })]
     })]
    })
   }), (0, t.jsx)("div", {
    className: "pointer-events-none absolute inset-x-0 top-full h-7 opacity-0 group-data-[stuck]:opacity-100",
    "data-testid": "clean-home-navigation-fade",
    style: {
     background: rl
    },
    "aria-hidden": "true"
   })]
  })
 }
 var rd = e.i(373209);

 function rc() {
  let e = (0, L.r)("home.trash");
  return (0, t.jsx)("div", {
   className: "flex min-h-80 flex-col",
   children: (0, t.jsx)("div", {
    className: "flex-1 flex items-center justify-center p-2",
    children: (0, t.jsxs)("div", {
     className: "text-center -mt-20",
     children: [(0, t.jsx)("h2", {
      className: "text-lg font-medium text-clean-foreground",
      "data-testid": "trash-empty-state-title",
      children: e("empty_state_title")
     }), (0, t.jsx)("p", {
      className: "mt-1 text-sm text-clean-secondary-foreground",
      children: e("empty_state_message")
     }), (0, t.jsx)("p", {
      className: "mt-4 text-sm text-clean-muted-foreground",
      children: e("info_message")
     })]
    })
   })
  })
 }

 function ru() {
  let e = (0, L.r)("home.trash"),
   a = (0, L.r)("common.button"),
   r = (0, _.d)(),
   s = (0, nj.f)(),
   o = (0, i.y)(nS),
   {
    speechList: d,
    isLoading: c,
    error: u,
    retry: m,
    isRetrying: f,
    pageCount: h
   } = n2(),
   {
    selectedSpeechIds: g,
    handleToggleSpeechSelection: p,
    handleClearSelection: x
   } = ia(),
   v = (0, io.f)((0, rd.f)()),
   {
    screen: b
   } = (0, im.f)(),
   j = (0, l.useCallback)(async () => {
    await (0, ih.f)({
     title: e("clear_confirm_title"),
     message: e("clear_confirm_message"),
     confirmText: e("empty_trash_now"),
     cancelText: a("cancel"),
     danger: !0,
     "data-testid": "trash-empty-confirm-modal",
     track: {
      openModal: () => (0, R.z)((0, D.Fz)({
       PromptType: D.hr.trashEmptyNow,
       Screen: b
      })),
      cancel: () => (0, R.z)((0, D.pC)({
       PromptType: D.hr.trashEmptyNow,
       Screen: b
      })),
      confirmed: () => (0, R.z)((0, D.Y3)({
       PromptType: D.hr.trashEmptyNow,
       Screen: b
      }))
     }
    }) && v.mutate(void 0, {
     onSuccess: () => {
      (0, ed.a)((0, t.jsx)(ec.e, {
       description: e("clear_success")
      })), x()
     },
     onError: () => {
      (0, ed.a)((0, t.jsx)(ec.F, {
       description: e("clear_error")
      }))
     },
     onSettled: () => {
      r.invalidateQueries({
       queryKey: (0, nF.f)().queryKey
      })
     }
    })
   }, [v, e, a, b, r, x]);
  if (c) return (0, t.jsx)(nx.C, {
   conversationView: o,
   enableCardMorph: !1,
   "data-testid": "clean-trash-feed-loading"
  });
  let y = u && (0, t.jsx)(q.f, {
   message: e("load_error"),
   onRetry: m,
   isRetrying: f,
   className: h ? "py-4" : "py-16"
  });
  if (!h) return y;
  if (!d.length) return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(rc, {}), y]
  });
  let w = "simplified" === o;
  return (0, t.jsxs)("div", {
   children: [(0, t.jsxs)("div", {
    className: (0, n.P)("mx-auto mb-4 flex items-center justify-between gap-3", B.K, B.s),
    children: [(0, t.jsx)("p", {
     className: "min-w-0 text-sm text-clean-muted-foreground",
     children: e("info_message")
    }), (0, t.jsx)(eD.T, {
     variant: "criticalGhost",
     size: "sm",
     className: "shrink-0",
     onClick: j,
     disabled: v.isPending,
     "data-testid": "trash-empty-trash-now-button",
     children: e("empty_trash_now")
    })]
   }), (0, nb.f)(d).map(({
    key: e,
    date: a,
    speeches: n
   }, i) => (0, t.jsx)(ng.O, {
    dateString: s(a),
    isSimplified: w,
    showSeparator: w && i > 0,
    showTopSpacing: i > 0,
    isFirstGroup: 0 === i,
    children: n.map(e => (0, t.jsx)(ng.V, {
     children: (0, t.jsx)(nm.f, {
      speech: e,
      view: o,
      screen: D.Uc.homeFeed,
      isSelectable: !0,
      isSelected: g.has(e.otid),
      onToggleSelection: p,
      selectOnActivate: !0,
      renderMoreButton: (a, n) => (0, t.jsx)(iv, {
       speech: e,
       isBare: a,
       onOpenChange: n
      })
     })
    }, e.otid))
   }, e)), y]
  })
 }

 function rm() {
  return (0, t.jsx)(eA.SectionalErrorBoundary, {
   loggerName: "clean-trash-page",
   children: (0, t.jsx)("div", {
    className: (0, n.P)("mt-4", B.Y),
    children: (0, t.jsx)(ru, {})
   })
  })
 }

 function rf({
  feed: e
 }) {
  let a;
  if ("for-you" === e) a = (0, t.jsx)(iM, {});
  else if ("trash" === e) a = (0, t.jsx)(rm, {});
  else {
   let n = no.C[e].source;
   a = n ? (0, t.jsx)(ii, {
    source: n
   }) : null
  }
  return a
 }
 let rh = (0, l.memo)(function({
   gutterClassName: e = B.c,
   ref: a
  }) {
   let r = (0, L.r)("home.upcoming"),
    s = (0, Q.f)(),
    {
     allAgendaItems: o,
     error: d,
     isLoading: c,
     isFetching: u,
     refetch: f,
     filteredAgendaItems: h
    } = eP(),
    g = (0, Z.f)(),
    {
     data: p
    } = (0, z.f)((0, H.f)()),
    x = (0, $.f)("meetings_tab_notetaker_debug"),
    _ = (0, i.y)(V.f),
    b = (0, i.y)(K.f),
    j = (0, m.p)(),
    [y, w] = (0, l.useState)(!1),
    [N, k] = (0, l.useState)("idle"),
    S = (0, i.F)(et),
    [X, ee] = (0, i.q)(ea),
    ei = (0, i.F)(en),
    er = r("open_calendar"),
    es = r("sync_calendar_in_progress"),
    el = r("sync_calendar_complete"),
    eo = r("notetaker_settings.tooltip"),
    ed = function({
     agendaItems: e,
     connectedToZoomMeeting: t
    }) {
     let {
      isApplicationVisible: a,
      isLoading: n
     } = (0, th.f)();
     return !n && a("zoom") && !t && (e?.some(e => (0, tV.f)(e.conf_join_url)) ?? !1)
    }({
     agendaItems: h,
     connectedToZoomMeeting: s.connectedToZoomMeeting
    }),
    ec = !!h?.length,
    eu = function({
     connectedToGoogleCalendar: e,
     connectedToMicrosoftCalendar: t,
     connectedToZoomMeeting: a
    }) {
     return e || t || a
    }({
     connectedToGoogleCalendar: s.connectedToGoogleCalendar,
     connectedToMicrosoftCalendar: s.connectedToMicrosoftCalendar,
     connectedToZoomMeeting: s.connectedToZoomMeeting
    }),
    em = (0, U.o)(eu),
    ef = eu && b,
    eh = function({
     isProfileLoading: e,
     isMeetingsLoading: t,
     isCalendarConnected: a,
     hasLoadError: n,
     hasAgendaItems: i
    }) {
     return e || t ? "loading" : a ? n ? "error" : i ? "list" : "empty" : "connect"
    }({
     isProfileLoading: s.isLoading,
     isMeetingsLoading: c,
     isCalendarConnected: eu,
     hasLoadError: null != d && null == o,
     hasAgendaItems: ec
    }),
    eg = h?.find(e => (0, G.T)(e.conf_join_url))?.id,
    ep = (0, i.y)(W.A)?.key === Y.f && ("connect" === eh || "empty" === eh || "list" === eh && void 0 === eg),
    ex = "list" === eh && ed,
    e_ = function({
     subscription: e
    }) {
     return !!e && e.plan_type === J.Y.FREE && 0 >= Math.floor((e.seconds_left ?? 0) / v.o)
    }({
     subscription: p
    }),
    ev = x && _;
   (0, l.useEffect)(() => {
    (0, R.z)((0, D._X)())
   }, []);
   let eb = X ? (0, A.f)(X, new Date) : void 0,
    ej = (0, t.jsx)(q.f, {
     message: r("load_error"),
     onRetry: f,
     isRetrying: u,
     className: "error" === eh ? "py-8" : "pt-2"
    });
   (0, l.useEffect)(() => {
    k(e => ef ? "syncing" : "syncing" === e ? "done" : e)
   }, [ef]);
   let ey = (0, l.useEffectEvent)(() => (0, R.z)((0, D.TP)({
     daysFromToday: eb,
     Screen: "myAgenda"
    }))),
    ew = "empty" === eh;
   (0, l.useEffect)(() => {
    ew && ey()
   }, [ew]);
   let eN = (0, l.useRef)(null),
    ek = a9(eN),
    eS = (0, t.jsxs)("div", {
     className: "animate-fadeIn",
     children: [ep && "list" !== eh && (0, t.jsx)(ne, {}), "loading" === eh ? (0, t.jsx)(tT, {}) : "connect" === eh ? (0, t.jsx)(a7, {}) : "error" === eh ? ej : "empty" === eh ? (0, t.jsx)(tb, {}) : (0, t.jsx)(ni, {
      agendaItems: h ?? [],
      notetakerTutorialMeetingId: eg,
      showMockMeeting: ep,
      userid: s.userid,
      connectedToZoomMeeting: s.connectedToZoomMeeting,
      isVirtualAssistantDisabled: g,
      reachedMinutesLimit: e_,
      isNotetakerDebugEnabled: ev,
      stacked: null === ek ? void 0 : !ek
     }), d && ("empty" === eh || "list" === eh) && ej]
    }, eh);
   return (0, t.jsxs)("section", {
    ref: a,
    className: (0, n.P)("shrink-0 bg-clean-background pt-8", e),
    "data-testid": "clean-upcoming-card",
    children: [(0, t.jsxs)("div", {
     className: (0, n.P)("mx-auto w-full", B.K),
     children: [eu && (0, t.jsxs)("div", {
      className: "mb-2 flex h-8 items-center justify-between px-3",
      children: [(0, t.jsx)("h2", {
       className: "text-sm font-semibold text-clean-foreground",
       children: r("title")
      }), (0, t.jsxs)("div", {
       className: "flex items-center gap-3",
       children: [(0, t.jsxs)("div", {
        className: "flex items-center gap-2",
        children: ["empty" !== eh && (0, t.jsx)(eM, {}), (0, t.jsx)(P.f, {
         open: em.isTourtipOpen,
         onDismiss: em.dismissTourtip,
         text: r("notetaker_settings.tourtip"),
         dismissLabel: r("notetaker_settings.tourtip_dismiss"),
         children: (0, t.jsx)(E.f, {
          caption: eo,
          ...em.isTourtipOpen ? nr : ns,
          children: (0, t.jsx)(C.f, {
           "aria-label": eo,
           variant: "tertiarySubtle",
           "data-testid": "clean-upcoming-notetaker-settings-button",
           onClick: () => {
            (0, R.z)("General_ButtonAction", {
             UIElementID: "homepageOASettings"
            }), em.dismissTourtip(), w(!0)
           },
           children: (0, t.jsx)(M.f, {
            size: 20
           })
          })
         })
        })]
       }), (0, t.jsx)("div", {
        "aria-hidden": "true",
        className: "h-6 w-px shrink-0 bg-clean-border max-sm:hidden",
        "data-testid": "clean-upcoming-header-separator"
       }), (0, t.jsx)(E.f, {
        caption: er,
        children: (0, t.jsx)(C.f, {
         "aria-label": er,
         variant: "tertiarySubtle",
         "data-testid": "clean-upcoming-calendar-button",
         onClick: () => {
          (0, R.z)((0, D.rJ)({
           Screen: "myAgenda"
          })), ee((0, O.f)()), ei((0, I.f)(new Date)), S(!0)
         },
         children: (0, t.jsx)(T.f, {
          size: 20
         })
        })
       })]
      })]
     }), (0, t.jsx)("div", {
      className: "pb-4",
      children: (0, t.jsxs)("div", {
       ref: em.highlightRef,
       className: (0, n.P)("relative isolate overflow-hidden rounded-2xl p-2", "transition-[background-color,box-shadow] duration-base ease-settle", em.isHighlighted && "ring-2 ring-clean-accent", function({
        reduceMotion: e,
        isSyncActive: t
       }) {
        return e && t ? "bg-palette-gray-300" : "bg-clean-secondary"
       }({
        reduceMotion: j,
        isSyncActive: ef
       })),
       children: [(0, t.jsx)("span", {
        role: "status",
        className: "sr-only",
        "data-testid": "clean-upcoming-sync-status",
        children: function({
         syncStatus: e,
         syncInProgressLabel: t,
         syncCompleteLabel: a
        }) {
         return "idle" === e ? "" : "syncing" === e ? t : a
        }({
         syncStatus: N,
         syncInProgressLabel: es,
         syncCompleteLabel: el
        })
       }), !j && (0, t.jsx)("div", {
        "aria-hidden": "true",
        className: (0, n.P)("pointer-events-none absolute inset-0", "transition-opacity duration-base ease-out-strong", ef ? "opacity-100" : "opacity-0"),
        "data-testid": "clean-upcoming-sync-ticker",
        children: (0, t.jsx)("div", {
         className: "absolute top-1/2 left-1/2 aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2",
         children: (0, t.jsx)("div", {
          className: function({
           isSyncActive: e
          }) {
           return (0, n.P)("h-full w-full animate-spin rounded-full [animation-duration:2400ms]", "bg-[conic-gradient(from_0deg,transparent_0deg,transparent_210deg,var(--clean-border)_334deg,var(--clean-border)_342deg,transparent_360deg)]", !e && "[animation-play-state:paused]")
          }({
           isSyncActive: ef
          })
         })
        })
       }), (0, t.jsx)(F.f, {
        initial: !1,
        children: ex && (0, t.jsx)(t1, {})
       }), (0, t.jsx)("div", {
        className: "relative z-10 overflow-hidden rounded-xl border border-clean-border bg-clean-surface [container-name:upcoming] [container-type:inline-size]",
        children: (0, t.jsx)("div", {
         ref: eN,
         "data-upcoming-layout": null === ek ? void 0 : ek ? "rail" : "stack",
         className: (0, n.P)("p-2 [@container_upcoming_(width>=600px)]:[--flip-wide:1]", "upcoming-stack:px-5 upcoming-stack:pt-5"),
         children: eS
        })
       })]
      })
     })]
    }), (0, t.jsx)(a3, {
     userid: s.userid,
     connectedToZoomMeeting: s.connectedToZoomMeeting,
     isVirtualAssistantDisabled: g,
     reachedMinutesLimit: e_,
     isNotetakerDebugEnabled: ev
    }), (0, t.jsx)(e1, {
     isOpen: y,
     onOpenChange: w
    })]
   })
  }),
  rg = (e, t) => {
   let a = t.lastElementChild;
   return !!a && a.getBoundingClientRect().bottom >= t.getBoundingClientRect().bottom - 1
  };

 function rp(e) {
  let t = 0,
   a = e;
  for (; a;) t += a.offsetTop, a = a.offsetParent;
  return t
 }
 e.s(["CleanHomeFeed", 0, function({
  feed: e
 }) {
  let {
   scrollRef: f,
   onScroll: v
  } = function(e = !0) {
   let t = (0, l.useRef)(null),
    [a, n] = (0, i.q)(p.f),
    r = (0, i.y)(x.f),
    s = r?.toISOString() ?? null,
    o = (0, l.useRef)(s);
   (0, l.useEffect)(() => {
    o.current !== s && (o.current = s, e && n(null))
   }, [s, e, n]);
   let d = (0, l.useMemo)(() => (0, g.default)(() => {
    t.current && n(t.current.scrollTop)
   }, 100), [n]);
   return (0, l.useEffect)(() => {
    e && null !== a && t.current && requestAnimationFrame(() => {
     requestAnimationFrame(() => {
      t.current && (t.current.scrollTop = a)
     })
    })
   }, []), (0, l.useEffect)(() => () => {
    d.flush(), d.cancel()
   }, [d]), {
    scrollRef: t,
    onScroll: d
   }
  }();
  ! function(e) {
   let {
    expanded: t
   } = (0, u.V)({}), a = (0, m.p)(), n = (0, u.y)() < c.r, i = (0, l.useRef)(t);
   (0, l.useEffect)(() => {
    let r = i.current;
    if (i.current = t, r || !t) return;
    let s = e.current;
    !s || a || n || "function" == typeof s.animate && s.animate(h, {
     duration: c.b
    })
   }, [t, a, n, e])
  }(f),
  function() {
   let e = (0, _.d)(),
    {
     data: t
    } = (0, w.G)(),
    a = (0, i.F)(b.f),
    n = (0, l.useRef)(new Set),
    r = (0, l.useRef)(new Map);
   (0, l.useEffect)(() => {
    if ((0, w.u)(t)) {
     if ("start" === t.action || "stop" === t.action) {
      let t = setTimeout(() => {
       e.invalidateQueries({
        queryKey: j.L
       }), e.invalidateQueries({
        queryKey: y.r
       }), n.current.delete(t)
      }, k);
      n.current.add(t)
     }
     if ("status" === t.action && t.message) {
      let n = t.calendar_meeting_id,
       i = t.message;
      a(e => ({
       ...e,
       [n]: {
        message: i
       }
      }));
      let s = (0, N.N)(i)?.phase,
       l = r.current;
      s && l.get(n) !== s && (l.set(n, s), e.invalidateQueries({
       queryKey: y.r
      }), e.invalidateQueries({
       queryKey: j.L
      }))
     }
    }
   }, [e, t, a]), (0, l.useEffect)(() => {
    let e = n.current;
    return () => {
     for (let t of e) clearTimeout(t);
     e.clear()
    }
   }, [])
  }();
  let C = (0, i.y)(x.f),
   P = (0, l.useRef)(null),
   E = (0, l.useRef)(null),
   T = (0, l.useRef)(null),
   M = (0, l.useRef)(null),
   [D, R] = (0, l.useState)(null),
   z = (0, d.f)(f, D, rg);
  (0, S.f)(f, P, E);
  let A = (0, s.useSearchParams)(),
   I = (0, no.d)(A.get("feed") ?? void 0),
   [O, F] = (0, l.useState)(e),
   L = (0, l.useRef)(O);
  (0, o.P)((0, no.g)(no.C[O].source, O));
  let $ = (0, i.y)(o.b),
   q = (0, l.useCallback)(() => {
    let e = f.current,
     t = P.current;
    if (!e || !t) return;
    let a = Math.max(0, rp(t) - rp(e));
    e.scrollTop <= a || e.scrollTo?.({
     top: a
    })
   }, [f]),
   [B, U] = (0, l.useState)(I);
  B !== I && (U(I), F(I)), (0, l.useLayoutEffect)(() => {
   L.current !== O && (q(), L.current = O)
  }, [O, q]);
  let G = `clean-home-feed-${O}-${C?.getTime()??"all"}`;
  return (0, t.jsx)(nl.f.Provider, {
   value: O,
   children: (0, t.jsx)(n1, {
    feed: O,
    children: (0, t.jsx)(it, {
     children: (0, t.jsxs)("div", {
      className: "relative flex h-full w-full min-h-0 min-w-0 flex-col",
      children: [(0, t.jsxs)("div", {
       ref: f,
       onScroll: v,
       className: (0, n.P)("clean-home-feed clean-sticky-dates [--clean-date-dock-y:28px] flex h-full min-h-0 min-w-0 flex-col gap-4 overflow-y-auto", a.g),
       style: {
        paddingBottom: $
       },
       children: [(0, t.jsx)(eA.SectionalErrorBoundary, {
        loggerName: "homepage-upcoming-clean",
        children: (0, t.jsx)(rh, {
         ref: M,
         gutterClassName: (0, no.M)(O)
        })
       }), "for-you" === O && (0, t.jsx)(eA.SectionalErrorBoundary, {
        loggerName: "clean-home-meeting-cards",
        children: (0, t.jsx)(re, {
         gutterClassName: (0, no.M)(O)
        })
       }), (0, t.jsx)(eA.SectionalErrorBoundary, {
        loggerName: "clean-home-navigation",
        children: (0, t.jsx)(ro, {
         feed: O,
         onDateChange: q,
         onFeedChange: function(e) {
          e !== O && (q(), L.current = e, F(e), (0, e5.L)(t => {
           t.history.pushState(null, "", (0, no.Y)(e, A.toString()))
          }))
         },
         rootRef: P,
         sectionLabelRef: E,
         controlsRef: T,
         isFeedOverflowing: z
        })
       }), (0, t.jsx)("div", {
        ref: R,
        className: (0, n.P)("min-h-[calc(100%-3.5rem)]", "shrink-0"),
        children: (0, t.jsx)(eA.SectionalErrorBoundary, {
         loggerName: "clean-home-feed-body",
         children: (0, t.jsx)(r.f, {
          id: G,
          children: (0, t.jsx)(rf, {
           feed: O
          })
         })
        })
       })]
      }), (0, t.jsx)(a.E, {
       scrollRef: f
      }), (0, t.jsx)(nu, {
       scrollRef: f,
       upcomingRef: M,
       controlsRef: T
      }), (0, t.jsx)(eA.SectionalErrorBoundary, {
       loggerName: "clean-feed-bulk-bar",
       children: (0, t.jsx)(ib, {
        feed: O
       })
      })]
     })
    })
   })
  })
 }], 332125)
}, 262753, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(743651),
  n = e.i(453484),
  i = e.i(706816),
  r = e.i(679161),
  s = e.i(899047),
  l = e.i(423997),
  o = e.i(832531),
  d = e.i(376217),
  c = e.i(520291),
  u = e.i(824504),
  m = e.i(146524),
  f = e.i(390598),
  h = e.i(965296),
  g = e.i(469171),
  p = e.i(341331),
  x = e.i(45994),
  _ = e.i(348629),
  v = e.i(129131),
  b = e.i(491482),
  j = e.i(437086),
  y = e.i(262849),
  w = e.i(659971);

 function N({
  onVisibilityChange: e
 }) {
  let a = (0, d.d)(),
   n = (0, j.useRouter)(),
   [i, r] = (0, m.useState)(null),
   [s, l] = (0, m.useState)(!1),
   {
    data: c
   } = (0, o.f)({
    queryFn: y.pj,
    queryKey: y.EG,
    staleTime: 6e4
   }),
   u = (0, b.f)({
    mutationFn: y.Kf
   }),
   f = (0, b.f)({
    mutationFn: y.VY
   }),
   h = c?.suggestions[0];

  function g(e) {
   a.setQueryData(y.EG, t => t && {
    ...t,
    suggestions: t.suggestions.filter(t => t.suggestion_key !== e)
   })
  }
  async function k(e) {
   r(null);
   try {
    let t = await f.mutateAsync(e);
    g(e), a.invalidateQueries({
     queryKey: y.cM
    }), a.setQueryData((0, y.qu)(t.page_otid), t), n.push(`/pages/${t.page_otid}`)
   } catch (e) {
    r(e instanceof Error ? e.message : "Could not create this page.")
   }
  }
  return (0, m.useEffect)(() => {
   e?.(!!h && !s)
  }, [s, e, h]), !h || s ? null : (0, t.jsx)("section", {
   "aria-label": "Living Page suggestion",
   className: "mx-auto w-full max-w-[800px] px-4 pt-4",
   "data-testid": "living-canvas-home-entry",
   children: (0, t.jsxs)("div", {
    className: "rounded-[14px] border border-primary bg-[linear-gradient(180deg,var(--palette-blue-50)_0%,var(--palette-gray-0)_60%)] px-5 py-[18px]",
    children: [(0, t.jsxs)("div", {
     className: "flex items-center gap-2",
     children: [(0, t.jsx)(v.f, {
      size: 16,
      className: "text-primary"
     }), (0, t.jsx)("span", {
      className: "text-xs font-bold tracking-[0.06em] text-primary",
      children: "SUGGESTED LIVING PAGE"
     }), (0, t.jsx)(x.f, {
      "aria-label": "Dismiss Living Page suggestion",
      className: "ml-auto rounded-md text-muted",
      "data-testid": "living-canvas-home-entry-dismiss",
      disabled: f.isPending,
      onClick: () => {
       var e;
       return e = h.suggestion_key, void(l(!0), g(e), u.mutate(e))
      },
      size: "sm",
      variant: "ghost",
      children: (0, t.jsx)(_.f, {
       size: 16
      })
     })]
    }), (0, t.jsx)("h2", {
     className: "mt-3 text-[21px] font-semibold leading-7 tracking-tight text-default",
     children: (0, t.jsx)(w.f, {
      headline: h.headline || h.title
     })
    }), (0, t.jsx)("p", {
     className: "mt-1.5 max-w-[600px] text-sm leading-[23px] text-muted",
     children: h.pitch || h.rationale
    }), (0, t.jsxs)("p", {
     className: "mt-2 text-xs text-muted",
     children: [h.speech_count, " ", 1 === h.speech_count ? "meeting" : "meetings", (0, t.jsx)("span", {
      "aria-hidden": !0,
      children: " · "
     }), (0, y.tx)(h.page_type)]
    }), (0, t.jsx)(p.f, {
     className: "mt-4",
     "data-testid": "living-canvas-home-entry-create",
     disabled: f.isPending,
     iconStart: (0, t.jsx)(v.f, {
      size: 16
     }),
     onClick: () => void k(h.suggestion_key),
     variant: "primary",
     children: f.isPending ? "Creating…" : "Create living page"
    }), i && (0, t.jsx)("p", {
     className: "mt-3 text-sm text-negative",
     "data-testid": "living-canvas-home-entry-error",
     children: i
    })]
   })
  })
 }
 var k = e.i(504752),
  S = e.i(215435),
  C = e.i(899824);
 let P = {
  src: e.i(319381).default,
  width: 312,
  height: 208,
  blurWidth: 8,
  blurHeight: 5,
  blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAFCAIAAAD38zoCAAAAiElEQVR42gF9AIL/APj2/O7r+uLf+NbU9dXU9eLg9/Tv+Pr1+ADx7/vd2/ijqut3heN4he+xuPXp5Pbz7fcA6+n60M/2aoHlbIjoe5b2jaL339v07uj2AO3r+tLR95yq9GWN9m2V+6+79t7Z9O/p9gD18vzk4fnS0fbBxfbCxvbT0fXi3fbz7fjVj2Upm+gohgAAAABJRU5ErkJggg=="
 };
 var E = e.i(315819),
  T = e.i(592116),
  M = e.i(124447),
  D = e.i(70664),
  R = e.i(609311),
  z = e.i(450232),
  A = e.i(291566),
  I = e.i(165123),
  O = e.i(778733),
  F = e.i(475999),
  L = e.i(674609),
  $ = e.i(268056),
  q = e.i(337602);

 function B({
  done: e
 }) {
  let a = (0, T.r)("home.onboardingAgent"),
   n = (0, z.f)(),
   i = (0, q.useConfig)("STREAM_PORTAL_BASE_URL"),
   r = (0, q.useConfig)("ONBOARDING_AGENT_UUID") ?? "",
   s = encodeURIComponent(n?.user?.first_name ?? ""),
   l = encodeURIComponent(n?.user?.email ?? ""),
   o = `${i}/call/setup?agent_uuid=${encodeURIComponent(r)}&name=${s}&email=${l}&flow=onboarding`;
  return (0, t.jsx)(L.f, {
   title: (0, t.jsxs)("div", {
    className: "flex gap-3 items-center px-3",
    children: [(0, t.jsx)("span", {
     children: a("dialogTitle")
    }), (0, t.jsx)($.G, {
     size: "sm",
     color: "blue",
     children: a("betaLabel")
    })]
   }),
   size: "lg",
   className: "w-[95vw] max-w-[95vw]",
   "data-testid": "onboarding-agent-dialog",
   onOpenChange: t => {
    t || e()
   },
   children: (0, t.jsx)(F.d, {
    children: (0, t.jsx)("div", {
     className: "w-[91vw] h-[83vh] mb-3 justify-self-center",
     children: (0, t.jsx)("iframe", {
      src: o,
      title: "Native Agent",
      className: "w-full h-full",
      allow: "microphone; autoplay"
     })
    })
   })
  })
 }

 function U() {
  let e = (0, T.r)("home.onboardingAgent"),
   {
    user: a,
    userId: i
   } = (0, z.f)(),
   r = (0, g.f)("onboarding_agent"),
   s = i ? `${i}-${O.H.ONBOARDING_AGENT_CARD_DISMISSED}` : O.H.ONBOARDING_AGENT_CARD_DISMISSED,
   [l, d] = (0, m.useState)(() => !0 === (0, O.k)(s, !0)),
   c = i ? `${i}-${O.H.ONBOARDING_AGENT_DIALOG_OPEN_COUNT}` : O.H.ONBOARDING_AGENT_DIALOG_OPEN_COUNT,
   [u, f] = (0, m.useState)(() => {
    let e = (0, O.k)(c, !0);
    return "number" == typeof e && Number.isFinite(e) ? e : 0
   }),
   {
    data: v
   } = (0, o.f)((0, D.g)({
    name: "DAYS_SINCE_START_TO_DISPLAY_ONBOARDING_AGENT",
    type: "number"
   })),
   b = a?.date_joined ? Math.floor((Date.now() - new Date(a?.date_joined).getTime()) / h.A) : null,
   j = null !== b && null != v && b <= v,
   {
    emailMeta: y
   } = (0, A.f)({
    email: a?.email,
    enabled: j && r
   }),
   w = null != y && "edu" !== y.domainLabel;
  return !l && !(u >= 5) && j && r && w ? (0, t.jsx)(M.m, {
   fallback: null,
   onError: (0, R.f)({
    loggerName: "onboarding-agent",
    eventName: "OnboardingAgentCardError",
    section: "OnboardingAgentCard"
   }),
   children: (0, t.jsxs)("div", {
    className: (0, n.P)("p-2 rounded-xl bg-default ring-1 ring-inset ring-subtle hover:ring-subtle-hover", "mt-2 mb-4 mx-auto flex max-w-[712px] items-center justify-between gap-4 relative"),
    children: [(0, t.jsx)(x.f, {
     "aria-label": "Close",
     className: "top-2 right-2 rounded-md absolute z-50",
     onClick: () => {
      d(!0), (0, O.O)(s, !0, !0)
     },
     size: "sm",
     variant: "ghost",
     children: (0, t.jsx)(_.f, {
      size: 16
     })
    }), (0, t.jsx)("div", {
     className: "hidden md:flex w-max h-28 shrink-0 items-center justify-center overflow-hidden rounded-xl",
     children: (0, t.jsx)(E.default, {
      src: P,
      alt: e("orbAlt"),
      style: {
       width: "100%",
       height: "100%"
      },
      placeholder: "blur"
     })
    }), (0, t.jsxs)("div", {
     className: "flex flex-col flex-grow gap-4 mt-4",
     children: [(0, t.jsxs)("div", {
      className: "flex flex-col gap-1",
      children: [(0, t.jsxs)("h3", {
       className: "relative text-md font-semibold text-default",
       children: [e("title"), (0, t.jsx)("span", {
        "aria-hidden": "true",
        className: "onboarding-agent-title-gradient pointer-events-none absolute inset-0 select-none",
        children: e("title")
       })]
      }), (0, t.jsx)("p", {
       className: "text-subtle text-sm",
       children: e("description")
      })]
     }), (0, t.jsxs)("div", {
      className: "flex flex-row justify-start items-center gap-2",
      children: [(0, t.jsx)(p.f, {
       variant: "primary",
       onClick: () => {
        let e = u + 1;
        f(e), (0, O.O)(c, e, !0), (0, C.z)((0, S.vi)({
         ...null !== b && {
          DaysSinceSignup: b
         }
        })), (0, I.G)(async ({
         done: e
        }) => (0, t.jsx)(B, {
         done: e
        }))
       },
       children: e("start")
      }), (0, t.jsx)(p.f, {
       className: "rounded-md",
       onClick: () => {
        d(!0)
       },
       variant: "ghost",
       children: e("dismiss")
      })]
     })]
    })]
   })
  }) : null
 }
 var G = e.i(917937),
  K = e.i(555837),
  V = e.i(659334),
  Q = e.i(941036),
  W = e.i(275922),
  Y = e.i(455074),
  H = e.i(939477),
  Z = e.i(665747),
  J = e.i(408491),
  X = e.i(238523);
 let ee = 60 * h.d,
  et = ["my_agenda"],
  ea = [{
   label: "0_5m",
   max: 300
  }, {
   label: "5_15m",
   max: 900
  }, {
   label: "15_30m",
   max: 1800
  }, {
   label: "30_60m",
   max: 3600
  }, {
   label: "60m_plus",
   max: 1 / 0
  }],
  en = (0, J.K)("home-card.stale-live-monitor").createCounter("stale_live_speech_total");
 var ei = e.i(155520);
 let er = 30 * h.d,
  es = 120 * h.d;

 function el(e, t) {
  if (e >= 2) return !1;
  let a = (0, ei.K)(t);
  return void 0 === a || 429 === a || a >= 500
 }

 function eo(e, t) {
  return 429 === (0, ei.K)(t) ? Math.min(function(e) {
   if (e && "object" == typeof e && "retry_after" in e) {
    let {
     retry_after: t
    } = e;
    if ("number" == typeof t && t > 0) return t * h.d
   }
  }(t) ?? er, es) : Math.min(h.d * 2 ** e, 30 * h.d)
 }
 var ed = e.i(887384),
  ec = e.i(758922),
  eu = e.i(954153),
  em = e.i(762667),
  ef = e.i(652547),
  eh = e.i(273289),
  eg = e.i(197384),
  ep = e.i(705147),
  ex = e.i(315996),
  ex = ex,
  e_ = e.i(546691),
  ev = e.i(536142),
  eb = e.i(833581),
  ej = e.i(881200),
  ey = e.i(287421);
 e.i(167058);
 var ew = e.i(974969),
  eN = e.i(281465),
  ek = e.i(534992),
  eS = e.i(165713),
  eC = e.i(44565),
  eP = e.i(407564),
  eE = e.i(454865),
  eT = e.i(761314),
  eM = e.i(439927),
  eD = e.i(319524),
  eR = e.i(306186);

 function ez({
  agendaItem: e,
  showFullDate: a
 }) {
  let n = (0, eR.Y)(e),
   i = new Date,
   r = (0, eT.f)(n, i) ? "EEE, MMM d" : "EEE, MMM d, yyyy",
   s = (0, eE.R)(n, r),
   l = (0, eE.C)(n, "h:mm a"),
   o = e.auto_start_info?.primary_recorder?.name,
   d = e.end_ts - e.start_ts,
   c = [a && s, l, (0, eD.U)(d), o].filter(Boolean).join(" • "),
   u = e.share_type === eM.f.OFF ? "Not shared" : "Shared";
  return (0, t.jsxs)("div", {
   "data-testid": "subtitle-text",
   className: "text-xs text-muted truncate !leading-[20px]",
   children: [c, " • ", u]
  })
 }
 let eA = (0, n.P)("flex", "flex-row", "gap-3", "rounded-lg", "cursor-pointer", "mb-2"),
  eI = "flex items-center text-sm gap-1 font-semibold h-8 rounded-lg data-[loading=true]:[&_[data-label]]:opacity-0",
  eO = "bg-palette-blue-100 text-primary hover:bg-palette-blue-200 active:bg-palette-blue-300 disabled:!bg-palette-blue-100 disabled:!text-primary data-[loading=true]:!bg-palette-blue-200",
  eF = new Set(["Otter joined your meeting", "Host accepted recording access", "Otter joined to take notes without recording audio", "Otter acquired recording permissions", "Notetaker successfully joined meeting", "Meeting host granted Notetaker permission to record", "Notetaker took notes without recording audio", "Notetaker received permission to record from the meeting host"]);

 function eL({
  myAgendaItem: e,
  showAvatar: i = !0,
  showFullDate: r = !1
 }) {
  let {
   data: s
  } = (0, o.f)((0, ek.G)()), l = (0, T.r)("home.meetings"), d = (0, u.y)(Q.f), c = (0, j.useRouter)(), {
   startNewRecording: f,
   canStartRecording: h,
   cannotStartReason: g,
   isStartingRecording: x
  } = (0, ew.useRecordingSimplifiedStart)(), _ = (0, ej.f)({
   meetingId: e.id,
   meetingOtid: e.meeting_otid ?? ""
  }), v = (0, m.useMemo)(() => (0, eR.K)(e, d), [d, e]), b = e.auto_start_info?.primary_recorder?.name, y = b ? e.auto_start_info?.primary_recorder?.avatar_url ?? null : s?.user?.avatar_url, w = !e.auto_start_info?.meeting_level_enabled && !e.auto_start_info?.primary_recorder, N = !!e.auto_start_info?.meeting_level_enabled, k = e.conf_join_url, S = k ? (0, eP.V)(k) : null, P = !!(k && S?.key), E = !!(P && (0, eR.Z)(e)), M = e.auto_start_info?.primary_recorder?.first_name, D = M ? `${M}'s ${eb.$.toLowerCase()}` : void 0, R = !!(v && (0, eR.$)(v)), z = eF.has(v ?? "") ? `Stop ${eb.$}` : `Remove your ${eb.$}`, A = e.meeting_otid ? `/mt/${e.meeting_otid}?agenda_id=${e.id}` : void 0, I = (0, m.useCallback)(e => {
   if ("key" in e) {
    if (e.target !== e.currentTarget || "Enter" !== e.key && " " !== e.key) return;
    " " === e.key && e.preventDefault()
   } else if ("auxclick" === e.type && e.target instanceof Element && e.target.closest("a, button")) return;
   if (A) {
    if ("button" in e) return void(0, eC.P)(e, A, () => c.push(A));
    c.push(A)
   }
  }, [A, e, c]), O = (0, m.useCallback)(t => {
   t.stopPropagation(), f({
    type: "global",
    calendarMeetingId: String(e.id),
    meetingOtid: e.meeting_otid
   }), (0, C.z)("General_ButtonAction", {
    UIElementID: "agendaCardRecordNow",
    Screen: "homeFeed"
   })
  }, [f, e.id, e.meeting_otid]), F = (0, m.useCallback)(t => {
   t.stopPropagation(), e.meeting_otid && ((0, C.z)("General_ButtonAction", {
    UIElementID: "agendaCardStopRecording",
    Screen: "homeFeed"
   }), _.mutate(!1))
  }, [e.meeting_otid, _]), L = (0, m.useCallback)(t => {
   t.stopPropagation(), e.meeting_otid && ((0, C.z)("General_ButtonAction", {
    UIElementID: "agendaCardAddOtter",
    Screen: "homeFeed"
   }), _.mutate(!0))
  }, [e.meeting_otid, _]);
  return (0, t.jsxs)("div", {
   role: "link",
   tabIndex: 0,
   onClick: I,
   onAuxClick: I,
   onKeyDown: I,
   className: eA,
   "data-testid": "pre-meeting-card",
   ...A ? (0, eC.f)(A) : {},
   children: [i && (0, t.jsx)(eh.E, {
    size: "md",
    name: b ?? s?.user?.name,
    imageUrl: y,
    className: "mt-3"
   }), (0, t.jsxs)("div", {
    className: (0, n.P)("flex flex-col gap-3 p-4 border border-solid rounded-xl hover:bg-[#00000005] w-full min-w-0", R ? "border-palette-red-600" : "border-palette-gray-200"),
    children: [(0, t.jsxs)("div", {
     className: "flex flex-row items-center justify-between gap-4",
     children: [(0, t.jsxs)("div", {
      className: "flex flex-col min-w-0 flex-grow",
      children: [(0, t.jsxs)("div", {
       className: "flex items-center gap-1 min-w-0",
       children: [(0, t.jsx)("p", {
        "data-testid": "conversation-title-link",
        className: "font-regular truncate text-xl min-w-0",
        children: e.title || "Note"
       }), (0, t.jsx)(eN.f, {
        hasBrief: e.has_premeeting_brief,
        size: "md"
       })]
      }), (0, t.jsx)(ez, {
       agendaItem: e,
       showFullDate: r
      })]
     }), E && k && S && (0, t.jsx)(eS.f, {
      variant: "outlineNeutral",
      size: "md",
      shape: "rectangle",
      href: k,
      target: "_blank",
      onClick: e => {
       e.stopPropagation()
      },
      iconStart: (0, t.jsx)(S.Icon, {
       size: 20
      }),
      "data-testid": "agenda-card-open-meeting",
      className: "rounded-lg",
      children: S.label ? `Open ${S.label}` : "Open"
     })]
    }), (0, t.jsx)("div", {
     className: "border-t border-palette-gray-200 -mx-4"
    }), R ? (0, t.jsxs)("div", {
     className: "flex flex-row items-center gap-4",
     children: [(0, t.jsx)("div", {
      className: "flex flex-col gap-1 min-w-0 flex-1",
      children: (0, t.jsxs)("div", {
       className: "flex gap-2 items-center",
       children: [(0, t.jsx)(e_.f, {
        className: "text-negative shrink-0"
       }), (0, t.jsxs)("p", {
        className: "text-sm w-full",
        children: [D ? `${D}: ` : "", v, ".", (0, t.jsx)("a", {
         href: (0, ey.s)(v, ev.q),
         target: "_blank",
         rel: "noopener noreferrer",
         className: "ml-1 underline text-primary hover:text-primary-strong",
         onClick: e => {
          e.stopPropagation(), (0, C.z)("General_ButtonAction", {
           UIElementID: "howToFixThis",
           CardType: "AgendaCard",
           Screen: "homeFeed"
          })
         },
         "data-testid": "how-to-fix-oa-link",
         children: "How to fix this"
        })]
       })]
      })
     }), (0, t.jsx)(eg.f, {
      "data-testid": "record-on-device-tooltip",
      caption: g,
      disabled: h,
      children: (0, t.jsx)(p.f, {
       variant: "primary",
       size: "md",
       shape: "rectangle",
       onClick: O,
       disabled: !h,
       loading: x,
       "data-testid": "record-now-button",
       className: (0, n.P)(eI, "shrink-0"),
       children: "Record on device"
      })
     })]
    }) : w ? (0, t.jsxs)("div", {
     className: "flex flex-row items-center gap-4",
     children: [(0, t.jsxs)("div", {
      className: "flex gap-1 items-center min-w-0 flex-1",
      children: [(0, t.jsx)(ex.f, {
       size: 20,
       className: "shrink-0"
      }), (0, t.jsx)("p", {
       className: "text-sm",
       children: l("notetaker_wont_join_this_meeting", {
        notetakerName: eb.$
       })
      })]
     }), (0, t.jsxs)("div", {
      className: "flex flex-row gap-2 shrink-0 items-center",
      children: [P && (0, t.jsxs)(p.f, {
       variant: "primary",
       size: "md",
       shape: "rectangle",
       onClick: L,
       disabled: _.isPending,
       loading: _.isPending,
       "data-testid": "add-notetaker-button",
       className: eI,
       children: ["Add ", eb.$]
      }), (0, t.jsx)(eg.f, {
       "data-testid": "record-on-device-tooltip",
       caption: g,
       disabled: h,
       children: (0, t.jsx)(p.f, {
        variant: "softPrimary",
        size: "md",
        shape: "rectangle",
        onClick: O,
        loading: x,
        disabled: !h,
        "data-testid": "record-now-button",
        className: (0, n.P)(eI, eO),
        children: "Record on device"
       })
      })]
     })]
    }) : (0, t.jsxs)("div", {
     className: "flex flex-row items-center gap-4",
     children: [(0, t.jsxs)("div", {
      className: "flex gap-1 items-center min-w-0 flex-1",
      children: [v && (0, eR.a)(v) ? (0, t.jsx)(a.f, {
       "data-testid": "agenda-card-loading-spinner",
       size: "xxsm",
       className: "shrink-0"
      }) : (0, t.jsx)(ep.f, {
       size: 20,
       className: "shrink-0"
      }), (0, t.jsx)("p", {
       className: "text-sm",
       children: v ? `${D?`${D}: `:""}${v}.` : N || !D ? l("notetaker_will_join_this_meeting", {
        notetakerName: eb.$
       }) : l("others_notetaker_will_join_this_meeting", {
        recorderName: D
       })
      })]
     }), (0, t.jsxs)("div", {
      className: "flex flex-row gap-2 shrink-0 items-center",
      children: [N && (0, t.jsx)(p.f, {
       variant: _.isPending ? "softNeutral" : "ghost",
       size: "md",
       shape: "rectangle",
       onClick: F,
       disabled: _.isPending,
       loading: _.isPending,
       loadingSpinnerClassName: "text-default",
       "data-testid": "cancel-notetaker-button",
       className: (0, n.P)(eI, _.isPending && "disabled:!bg-button-soft-neutral-bg"),
       children: z
      }), (0, t.jsx)(eg.f, {
       "data-testid": "record-on-device-tooltip",
       caption: g,
       disabled: h,
       children: (0, t.jsx)(p.f, {
        variant: "softPrimary",
        size: "md",
        shape: "rectangle",
        onClick: O,
        loading: x,
        disabled: !h,
        "data-testid": "record-now-button",
        className: (0, n.P)(eI, eO),
        children: "Record on device"
       })
      })]
     })]
    })]
   })]
  })
 }
 var e$ = e.i(46187),
  eq = e.i(288566),
  eB = e.i(114980),
  eU = e.i(36696),
  eG = e.i(581491);

 function eK({
  speechList: e,
  showHomeFilter: a = !0
 }) {
  let n = (0, u.y)(W.f),
   i = function() {
    let {
     allAgendaItems: e
    } = (0, eG.f)(), t = (0, eU.f)(), {
     config: a
    } = (0, g.d)("premeeting_agenda_brief", {
     logCohort: !1
    }), n = (0, eR.O)(a);
    return (0, m.useCallback)(t => (function({
     allAgendaItems: e,
     speeches: t,
     preMeetingWindowSeconds: a = eR.y
    }) {
     if (!e) return [];
     let n = (0, eu.i)(t);
     return e.filter(e => (0, eP.T)(e.conf_join_url) && (0, eR.Q)(e, a) && !(0, eu.Z)(e, n))
    })({
     allAgendaItems: e,
     speeches: t,
     preMeetingWindowSeconds: n
    }), [e, t, n])
   }(),
   r = null != n && (0, ed.f)(n, (0, ec.f)()),
   s = (0, eu.S)(e),
   l = (0, eP.g)(s),
   o = r ? [] : i(e),
   d = l[0]?.[0],
   c = d?.startsWith("Today");
  if (0 === l.length && 0 === o.length) return (0, t.jsxs)("div", {
   className: "relative",
   children: [a && (0, t.jsx)(eB.f, {}), (0, t.jsx)("div", {
    className: a ? "-mt-14" : void 0,
    children: (0, t.jsx)(ef.f, {
     message: "No conversations",
     dateString: (0, eP.H)()
    })
   })]
  });
  let f = !c && o.length > 0;
  return (0, t.jsxs)("div", {
   className: "relative",
   children: [a && (0, t.jsx)(eB.f, {}), (0, t.jsxs)("div", {
    className: a ? "-mt-14" : void 0,
    children: [f && (0, t.jsxs)("div", {
     "data-mini-controls-boundary": "home-card-rail",
     className: "flex flex-col mx-auto mb-4 animate-pageSlideLeft max-w-[712px]",
     children: [(0, t.jsx)(em.W, {
      dateString: (0, eP.H)(),
      displayDate: new Date,
      isFirstGroup: !0
     }), (0, t.jsx)("div", {
      className: "mt-4",
      children: o.map(e => (0, t.jsx)("div", {
       className: "pb-2",
       children: (0, t.jsx)(eL, {
        myAgendaItem: e
       })
      }, `agenda-${e.id}`))
     })]
    }), l.map(([e, a], n) => {
     let i = 0 === n && !f;
     if (!(0 === n && c && o.length > 0)) return (0, t.jsx)(eq.f, {
      dateString: e,
      speeches: a,
      isFirstGroup: i
     }, e);
     let r = new Date(1e3 * a[0].start_time);
     return (0, t.jsxs)("div", {
      "data-mini-controls-boundary": "home-card-rail",
      className: "flex flex-col mx-auto mb-4 animate-pageSlideLeft max-w-[712px]",
      children: [(0, t.jsx)(em.W, {
       dateString: e,
       displayDate: r,
       isFirstGroup: i
      }), (0, t.jsxs)("div", {
       className: "mt-4",
       children: [o.map(e => (0, t.jsx)("div", {
        className: "pb-2",
        children: (0, t.jsx)(eL, {
         myAgendaItem: e
        })
       }, `agenda-${e.id}`)), a.map(e => (0, t.jsx)(e$.f, {
        speech: e
       }, e.otid))]
      })]
     }, e)
    })]
   })]
  })
 }
 var eV = e.i(3383);
 let eQ = 2 * h.d;
 e.s(["default", 0, function({
  className: e,
  isScrollContainer: p = !0
 }) {
  let x, _, v, b;
  (0, r.f)();
  let j = (0, s.f)(),
   {
    isDesktop: y
   } = (0, i.z)(),
   w = (0, u.y)(W.f),
   S = w?.toISOString() ?? null,
   C = (0, d.d)(),
   {
    data: P
   } = (0, V.G)(),
   E = (x = (0, g.f)("pre_meeting_cards"), _ = (0, g.g)("pre_post_meeting_card_experiment", "pre_meeting_treatment"), x || _),
   T = (0, g.f)("es_sharing"),
   M = (0, k.u)(),
   [D, R] = (0, m.useState)(!1),
   z = (0, u.F)(Q.f),
   A = (0, g.f)("home_page_live_speech_telemetry");
  v = (0, d.d)(), b = (0, m.useMemo)(() => [...G.K, {
   pageSize: 6,
   selectedDateKey: S
  }], [6, S]), (0, m.useEffect)(() => {
   if (!A) return;
   let e = () => null != v.getQueryData(et) && null != v.getQueryData(b),
    t = () => {
     let e, t = function(e) {
      let t = e.getQueryData(et),
       a = new Map;
      for (let e of t?.agenda_items ?? []) "number" == typeof e.end_ts && ("number" == typeof e.id && a.set(e.id, e.end_ts), "number" == typeof e.primary_calendar_meeting_id && a.set(e.primary_calendar_meeting_id, e.end_ts));
      return a
     }(v);
     if (0 === t.size) return;
     let a = (e = v.getQueryData(b), e?.pages.flatMap(e => e.speeches) ?? []);
     if (0 !== a.length) {
      let e = Math.floor(Date.now() / h.d);
      for (let n of a) {
       if (!(0, X.r)(n) || null == n.calendar_meeting_id) continue;
       let a = t.get(n.calendar_meeting_id);
       if (null == a) continue;
       let i = e - a;
       if (i <= 0) continue;
       let r = {
        bucket: function(e) {
         for (let t of ea)
          if (e < t.max) return t.label;
         return ea[ea.length - 1].label
        }(i),
        mode: "otter-va" === n.appid ? "va" : "adhoc"
       };
       en.add(1, r)
      }
     }
    },
    a = null,
    n = null,
    i = () => {
     n?.(), n = null, t(), a = setInterval(t, ee)
    };
   return e() ? i() : n = v.getQueryCache().subscribe(() => {
    e() && i()
   }), () => {
    a && clearInterval(a), n?.()
   }
  }, [A, v, b]);
  let {
   scrollRef: I,
   onScroll: O
  } = function(e = !0) {
   let t = (0, m.useRef)(null),
    [a, n] = (0, u.q)(Z.f),
    i = (0, u.y)(W.f),
    r = i?.toISOString() ?? null,
    s = (0, m.useRef)(r);
   (0, m.useEffect)(() => {
    s.current === r || (s.current = r, e && (n(null), t.current && (t.current.scrollTop = 0)))
   }, [e, r, n]);
   let l = (0, m.useMemo)(() => (0, H.default)(() => {
    t.current && n(t.current.scrollTop)
   }, 100), [n]);
   return (0, m.useEffect)(() => {
    e && null !== a && t.current && requestAnimationFrame(() => {
     requestAnimationFrame(() => {
      t.current && (t.current.scrollTop = a)
     })
    })
   }, []), (0, m.useEffect)(() => () => {
    l.flush(), l.cancel()
   }, [l]), {
    scrollRef: t,
    onScroll: l
   }
  }(p), F = (0, u.F)(Y.f), L = (0, m.useRef)(new Set), $ = (0, m.useRef)(new Set), q = w ? {
   lastLoadTS: Math.floor((0, c.f)(w, 1).getTime() / h.d),
   lastModifiedTS: Math.floor(Date.now() / h.d)
  } : null, {
   data: B,
   fetchNextPage: J,
   hasNextPage: ei,
   isFetchingNextPage: er,
   isLoading: es
  } = (0, l.f)({
   ...(0, G.W)({
    pageSize: 6,
    selectedDateKey: S,
    initialPageParam: q,
    includeLastLoadSpeechId: T,
    select: e => {
     let t = e.pages?.flatMap(e => e?.speeches ?? []) ?? [],
      a = (0, eP.s)([], t);
     return (0, eP.E)(a, e.pages?.length ?? 0, 6), {
      speechList: a,
      lastModifiedTS: e.pages?.[e.pages.length - 1]?.last_modified_at,
      pageCount: e.pages?.length ?? 0
     }
    }
   }),
   ...y ? {
    retry: el,
    retryDelay: eo
   } : {}
  }), {
   speechList: ed,
   lastModifiedTS: ec,
   pageCount: eu
  } = B ?? {
   speechList: [],
   lastModifiedTS: void 0,
   pageCount: 0
  };
  (0, m.useEffect)(() => {
   F(ed.map(e => e.otid))
  }, [ed, F]);
  let {
   data: em
  } = (0, o.f)((0, G.v)({
   lastModifiedTS: ec,
   selectedDateKey: S,
   desktopForeground: j
  }));
  (0, m.useEffect)(() => {
   if (!em?.length) return;
   let e = [...G.K, {
     pageSize: 6,
     selectedDateKey: S
    }],
    t = C.getQueryData(e),
    a = new Set(t?.pages.flatMap(e => e.speeches.map(e => e.otid)));
   if (em.some(e => !a.has(e.otid))) return void C.invalidateQueries({
    queryKey: G.K
   });
   let n = new Map(em.map(e => [e.otid, e]));
   C.setQueryData(e, e => e && {
    ...e,
    pages: e.pages.map(e => ({
     ...e,
     speeches: e.speeches.map(e => n.get(e.otid) ?? e)
    }))
   })
  }, [em, C, 6, S]), (0, m.useEffect)(() => {
   if (P) {
    if ("virtual_assistant" === P.type && ("start" === P.action || "stop" === P.action)) {
     let e = setTimeout(() => {
      C.invalidateQueries({
       queryKey: G.L
      }), C.invalidateQueries({
       queryKey: K.r
      }), L.current.delete(e)
     }, eQ);
     L.current.add(e)
    }
    if ("virtual_assistant" === P.type && "status" === P.action && null != P.calendar_meeting_id && P.message) {
     let e = P.calendar_meeting_id,
      t = P.message;
     z(a => ({
      ...a,
      [e]: {
       message: t
      }
     })), $.current.has(e) || ($.current.add(e), C.invalidateQueries({
      queryKey: K.r
     }))
    }
   }
  }, [C, P, z]), (0, m.useEffect)(() => () => {
   for (let e of L.current) clearTimeout(e);
   L.current.clear()
  }, []);
  let {
   isIntersecting: ef,
   ref: eh
  } = (0, f.A)({
   threshold: .5
  });
  (0, m.useEffect)(() => {
   !y && ef && ei && !er && J()
  }, [y, ef, ei, er, J]);
  let eg = (0, m.useRef)(!1),
   ep = (0, m.useRef)(er),
   ex = (0, m.useRef)(null);
  return ((0, m.useEffect)(() => {
   if (!y) return;
   let e = `${S??"all"}:${eu}`;
   ep.current && !er && ex.current === e && (ex.current = null), ep.current = er;
   let t = ef && !eg.current;
   eg.current = ef, t && ei && !er && ex.current !== e && (ex.current = e, J())
  }, [y, S, eu, ef, ei, er, J]), es) ? (0, t.jsx)("div", {
   className: "flex items-center justify-center h-dvh",
   children: (0, t.jsx)(a.f, {
    size: "md",
    "data-testid": null
   })
  }) : (0, t.jsxs)("div", {
   ref: p ? I : void 0,
   onScroll: p ? O : void 0,
   className: (0, n.P)(M && D ? "px-4" : "mt-6 px-4", p && "overflow-y-auto otter-scrollbar", e),
   children: [M && (0, t.jsx)(N, {
    onVisibilityChange: R
   }), (0, t.jsx)(U, {}), E ? (0, t.jsx)(eK, {
    speechList: ed
   }) : (0, t.jsx)(eV.f, {
    speechList: ed
   }), ei && (0, t.jsx)("div", {
    ref: eh,
    className: "w-full h-10 p-14 flex items-center justify-center",
    children: er && (0, t.jsx)(a.f, {
     "data-testid": "home-speech-cards-loading"
    })
   })]
  }, S)
 }], 262753)
}]);

//# sourceMappingURL=14_tb835t8_1u.js.map