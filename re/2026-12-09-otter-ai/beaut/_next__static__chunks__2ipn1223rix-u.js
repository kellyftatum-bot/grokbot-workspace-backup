(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 578835, 373101, 925791, 224565, 239192, 161052, 741354, 805696, 538842, 348667, 562975, 324942, 973577, 30519, 896029, 349455, 668001, 749517, 55393, 907198, 307211, 568629, 100964, 888266, 992996, 22572, e => {
 "use strict";
 let t;
 e.s(["f", () => ti], 568629), e.s(["f", () => H], 741354);
 var s = e.i(606214);
 let n = (0, s.g)(null);
 e.s(["f", 0, n], 578835);
 let r = (0, s.g)(null);
 e.s(["f", 0, r], 373101);
 var i = e.i(146524),
  a = e.i(324260);
 let o = new Set;

 function u(e) {
  return e.newThread ? t = crypto.randomUUID() : e.threadUuid ? (t = e.threadUuid, e.threadUuid) : (t || (t = crypto.randomUUID()), t)
 }

 function d() {
  t = void 0
 }
 e.s(["p", 0, d, "d", 0, u], 925791), e.s(["f", 0, function({
  isLoggedIn: e,
  userId: t
 }) {
  let s = (0, a.f)("ask_otter"),
   n = (0, i.useRef)(t);
  (0, i.useEffect)(() => {
   e || d()
  }, [e]), (0, i.useEffect)(() => {
   let e = n.current;
   n.current = t, null != e && null != t && e !== t && d()
  }, [t]);
  let r = (0, i.useCallback)(e => {
   if (e && "chat_message" === e.type && !e.message.group_id) {
    var t = {
     type: "chat_message",
     action: e.action,
     message: e.message
    };
    for (let e of o) e(t)
   }
  }, []);
  return {
   isAskOtterEnabled: s,
   onSessionMessage: s ? r : void 0
  }
 }], 224565);
 var l = e.i(888009),
  c = e.i(341331),
  f = e.i(538863),
  p = e.i(215435),
  g = e.i(899824),
  h = e.i(832531),
  _ = e.i(437086),
  y = e.i(743449),
  m = e.i(681022),
  v = e.i(20902),
  w = e.i(941796),
  b = e.i(154265),
  S = e.i(402576),
  k = e.i(477535);
 async function E() {
  let e = await (0, w.h)("getDesktopCapabilities");
  return !!e?.[S.f.NEW_ONBOARDING]?.is_supported
 }

 function A(e, t) {
  return !!t || e === `/${m.J.WELCOME}` || e.startsWith(`/${m.J.WELCOME}/`)
 }
 let R = null,
  q = null,
  O = null,
  T = !1;

 function U() {
  return R ??= C()
 }
 async function C() {
  try {
   if (await (0, w.h)("getFromLocalConfig", "desktopNewOnboardingDismissed")) return {
    dismissed: !0,
    isSupported: !1
   };
   return {
    dismissed: !1,
    isSupported: await E()
   }
  } catch {
   return {
    dismissed: !1,
    isSupported: !1
   }
  }
 }

 function D() {
  return q ??= I()
 }
 async function I() {
  let {
   dismissed: e,
   isSupported: t
  } = await U();
  return e ? (await (0, w.h)("growToLoggedInMainWindow"), "ready") : t ? null : "ready"
 }
 async function M(e) {
  return e?.isLoggedIn ? (T = !0, await (0, w.h)("dismissDesktopNewOnboarding"), await (0, w.h)("growToLoggedInMainWindow"), "ready") : O ??= L()
 }
 async function L() {
  try {
   let e = await D();
   if (e) return e;
   if (T) return "ready";
   let t = !!await (0, k.m)(b.z.DESKTOP_NEW_ONBOARDING);
   if (T) return "ready";
   if (!t || !await (0, w.h)("setWindowSize", 500, 670)) return await j(), "ready";
   if (T) return await (0, w.h)("growToLoggedInMainWindow"), "ready";
   return "show-get-started"
  } catch {
   return await j()?.catch(() => {}), "ready"
  }
 }
 let P = "desktopNewOnboardingDefaultGrowDone";

 function j() {
  return sessionStorage.getItem(P) ? null : (sessionStorage.setItem(P, "true"), (0, w.h)("growToDefaultMainWindow"))
 }

 function x() {
  return (0, w.h)("dismissDesktopNewOnboarding")
 }

 function N({
  phase: e,
  onGetStarted: t
 }) {
  let s = (0, y.r)("desktop.new_onboarding"),
   [n, r] = (0, i.useState)(!1),
   [a, o] = (0, i.useState)("macos");
  (0, i.useEffect)(() => {
   (0, w.h)("getDesktopPlatform")?.then(e => {
    ("windows" === e || "macos" === e) && o(e)
   })
  }, []);
  let u = s("windows" === a ? "os_windows" : "os_macos");
  return (0, l.jsxs)("div", {
   className: "flex h-screen w-screen flex-col bg-default",
   "data-testid": "loading" === e ? "desktop-new-onboarding-loading" : "desktop-new-onboarding-get-started",
   children: [(0, l.jsx)("div", {
    className: "h-9 w-full shrink-0 select-none [&]:[-webkit-app-region:drag]"
   }), (0, l.jsxs)("div", {
    className: "flex min-h-0 flex-1 flex-col items-center justify-center gap-6 px-6 pb-9",
    children: [(0, l.jsx)(f.f, {
     "aria-hidden": !0,
     className: "h-8 text-palette-blue-700",
     width: 52
    }), "loading" !== e && (0, l.jsxs)(l.Fragment, {
     children: [(0, l.jsxs)("div", {
      className: "flex flex-col items-center gap-2 text-center",
      children: [(0, l.jsx)("h1", {
       className: "text-xl font-semibold text-default",
       children: s("title", {
        os: u
       })
      }), (0, l.jsx)("p", {
       className: "text-md text-subtle",
       children: s("subtitle")
      })]
     }), (0, l.jsx)(c.f, {
      className: "[-webkit-app-region:no-drag]",
      "data-testid": "desktop-new-onboarding-get-started-button",
      disabled: n,
      onClick: () => {
       r(!0), t()
      },
      children: s("get_started")
     })]
    })]
   })]
  })
 }
 e.s(["X", 0, M, "c", 0, D, "m", 0, x, "t", 0, j, "B", 0, A, "g", 0, function() {
  return (0, w.h)("moveCompactOnboardingWindowToTopRight")
 }, "d", 0, U], 239192), e.s(["f", 0, function({
  children: e,
  onDecisionResolved: t
 }) {
  let {
   data: s,
   isFetched: n
  } = (0, h.f)((0, v.f)()), r = s?.["logged-in"] === !0, a = (0, _.usePathname)(), o = (0, _.useSearchParams)(), u = (0, _.useRouter)(), d = a === `/${m.J.HOME}`, c = A(a, o.get("new_onboarding")), f = (0, i.useRef)(!1), [y, b] = (0, i.useState)("loading"), S = (0, i.useRef)(t);
  S.current = t;
  let k = (0, i.useRef)(!1),
   E = (0, i.useRef)(e => {
    b(e), k.current || (k.current = !0, S.current?.())
   }).current;
  (0, i.useEffect)(() => {
   let e = !1;
   return D().then(t => {
    e || null == t || E(t)
   }), () => {
    e = !0
   }
  }, [E]), (0, i.useEffect)(() => {
   if (!n) return;
   if (r) {
    let e = !1;
    return M({
     isLoggedIn: !0
    }).then(() => {
     e || E("ready")
    }), () => {
     e = !0
    }
   }
   let e = !1;
   return M({
    isLoggedIn: !1
   }).then(t => {
    e || E("show-get-started" === t ? "get-started" : "ready")
   }), () => {
    e = !0
   }
  }, [n, r, E]), (0, i.useEffect)(() => {
   r && (c ? (0, w.h)("growToLoggedInMainWindow") : d && !f.current && (f.current = !0, j()))
  }, [r, d, c]);
  let R = a === `/${m.J.SIGNUP}` || a.startsWith(`/${m.J.SIGNUP}/`);
  (0, i.useEffect)(() => {
   "get-started" === y && R && b("ready")
  }, [R, y]);
  let q = async () => {
   await x(), u.replace(`/${m.J.SIGNUP}`), (0, g.z)((0, p.VY)({
    Screen: "getStarted",
    UIElementID: "desktopGetStarted",
    UIInteractionType: "primaryActivate"
   }))
  };
  return "ready" === y ? e : (0, l.jsx)(N, {
   phase: y,
   onGetStarted: q
  })
 }], 161052);
 var F = e.i(376217),
  K = e.i(706816),
  $ = e.i(472293);
 let Q = ["my_agenda"];

 function z() {
  let e = new Date;
  return {
   startDate: Math.round(new Date().setHours(0, 0, 0, 0) / m.d),
   endDate: Math.round(e.setDate(e.getDate() + 1) / m.d)
  }
 }

 function W(e) {
  (0, w.w)("setAgendaItems", e.filter(e => !e.speech_meta?.otter_va_status?.is_manually_started))
 }
 async function V() {
  let {
   startDate: e,
   endDate: t
  } = z();
  try {
   let s = await (0, $.A0)({
    throwOnError: !0
   });
   if (s.data?.["logged-in"] !== !0) return {
    ok: !0
   };
   let n = await (0, $.TI)({
     query: {
      start_ts: e,
      end_ts: t,
      sync_calendar: !1
     },
     throwOnError: !0
    }),
    r = n.data?.agenda_items;
   return r && W(r), {
    ok: !0,
    items: r
   }
  } catch (e) {
   return console.error("[fetchAndPushAgendaToElectron] Sync failed:", e), {
    ok: !1
   }
  }
 }
 async function B() {
  try {
   let e = await (0, k.j)(b.x.CALENDAR_SYNC_SETTINGS, {
    logDynamicConfig: !0
   });
   if (!e) return;
   (0, w.w)("setCalendarSyncSettings", {
    enabled: !!e.enabled,
    interval_minutes: Number(e.interval_minutes) || 1e10
   })
  } catch (e) {
   console.error("[fetchAndPushCalendarSyncSettings] Error:", e)
  }
 }
 async function J() {
  try {
   let e = await (0, $.iE)({
    query: {
     appid: "otter-web"
    },
    throwOnError: !0
   });
   (0, w.w)("sendCurrentCalendarMeetings", e.data.calendar_meetings ?? [])
  } catch (e) {
   (0, w.w)("sendCurrentCalendarMeetings", [])
  }
 }
 var G = e.i(349694);

 function H() {
  let {
   isDesktop: e
  } = (0, K.z)(), t = function() {
   let e = (0, _.usePathname)(),
    t = e?.startsWith(`/${m.L.WELCOME}`) ?? !1,
    {
     data: s
    } = (0, h.f)((0, v.f)()),
    n = s?.["logged-in"] === !0,
    r = (0, h.f)({
     ...(0, G.f)(),
     enabled: n
    });
   return (0, i.useMemo)(() => {
    if (t || !n || r.error?.code === m.z) return !1;
    let e = r.data?.user;
    return !!e?.email_verified && !! function(e = []) {
     return e.some(e => e.source === m.q.GOOGLE && e.permission?.includes("calendar") || e.source === m.q.MICROSOFT && e.permission?.includes("calendar") || e.source === m.q.ZOOM && e.permission?.includes("meeting"))
    }(e.synced_accounts)
   }, [t, n, r.error, r.data])
  }(), s = (0, F.d)(), {
   startDate: n,
   endDate: r
  } = z(), {
   data: a
  } = (0, h.f)({
   ... function({
    start_ts: e,
    end_ts: t,
    sync_calendar: s,
    additionalOptions: n
   }) {
    return {
     queryKey: Q,
     queryFn: async () => (await (0, $.TI)({
      query: {
       start_ts: e,
       end_ts: t,
       sync_calendar: s
      },
      throwOnError: !0
     })).data,
     ...n
    }
   }({
    start_ts: n,
    end_ts: r,
    sync_calendar: !1
   }),
   enabled: e && t
  });
  return (0, i.useEffect)(() => {
   a?.agenda_items && W(a.agenda_items)
  }, [a]), (0, i.useEffect)(() => {
   e && t && B()
  }, [e, t]), {
   handleCalendarSync: async e => {
    if (!t) return void(0, w.w)("reportCalendarSyncResult", {
     requestId: e?.requestId,
     ok: !0
    });
    let {
     ok: n
    } = await V();
    (0, w.w)("reportCalendarSyncResult", {
     requestId: e?.requestId,
     ok: n
    }), s.invalidateQueries({
     queryKey: ["my_agenda"]
    })
   },
   handleGetCurrentCalendarMeetings: () => {
    t ? J() : (0, w.w)("sendCurrentCalendarMeetings", [])
   }
  }
 }
 var X = e.i(402596),
  Z = e.i(408491),
  Y = e.i(268497);
 let ee = "long-animation-frame",
  et = [100, 200, 300, 500, 750, 1e3, 2e3, 5e3];

 function es(e, t) {
  if (!e) return "";
  try {
   let s = new URL(e);
   if ("http:" !== s.protocol && "https:" !== s.protocol) return s.protocol;
   if (s.origin === t && !s.pathname.startsWith("/_next/")) return "inline-script";
   return `${s.origin}${s.pathname}`
  } catch {
   return ""
  }
 }

 function en(e) {
  return e.length > 200 ? e.slice(0, 200) : e
 }
 let er = new Set(["user-callback", "event-listener", "resolve-promise", "reject-promise", "classic-script", "module-script"]);

 function ei(e) {
  return e ? er.has(e) ? e : "other" : ""
 }
 let ea = /^[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*)*$/,
  eo = /^[A-Za-z][\w-]*/,
  eu = /^[a-z][a-z0-9_-]*$/i,
  ed = "url.path",
  el = null,
  ec = 0;
 e.s(["f", 0, function({
  userId: e,
  isRecording: t
 }) {
  let s = (0, _.usePathname)(),
   n = null !== e,
   {
    enabled: r
   } = (0, a.u)("desktop_observability_v2", {
    disabled: !n
   }),
   [o, u] = (0, i.useState)(null);
  (0, i.useEffect)(() => {
   if (!r || null !== o) return;
   let e = !1;
   return (0, w.W)().catch(() => null).then(t => {
    e || u(t || "unknown")
   }), () => {
    e = !0
   }
  }, [r, o]);
  let d = n && !t && r && null !== o && "u" > typeof PerformanceObserver && Array.isArray(PerformanceObserver.supportedEntryTypes) && PerformanceObserver.supportedEntryTypes.includes(ee),
   l = (0, i.useRef)({
    [ed]: "unknown",
    DesktopVersion: "unknown"
   }),
   c = (0, i.useRef)(null);
  (0, i.useEffect)(() => {
   d && null !== o && (c.current?.(), l.current = {
    [ed]: (0, X.S)() ?? "unknown",
    DesktopVersion: o
   })
  }, [d, s, o]), (0, i.useEffect)(() => {
   if (!d) return;
   let {
    longFrameHistogram: e,
    visibleTimeCounter: t
   } = function() {
    if (!el) {
     let e = (0, Z.K)("renderer-responsiveness");
     el = {
      longFrameHistogram: e.createHistogram("long_frame", {
       unit: Y.f.MILLISECONDS,
       advice: {
        explicitBucketBoundaries: et
       }
      }),
      visibleTimeCounter: e.createCounter("visible_time", {
       unit: Y.f.SECONDS
      })
     }
    }
    return el
   }(), s = null, n = null, r = null, i = () => {
    var e;
    if (null === n) return;
    let s = performance.now(),
     r = !((e = s - n) > 0) || e > 12e4 ? 0 : e / 1e3;
    n = s, r > 0 && t.add(r, l.current)
   }, a = t => {
    for (let s of t) {
     let t = l.current;
     e.record(s.duration, t),
      function({
       durationMs: e,
       sentCount: t,
       random: s
      }) {
       return e >= 1e3 && t < 3 && s < .1
      }({
       durationMs: s.duration,
       sentCount: ec,
       random: Math.random()
      }) && function(e) {
       let t = window.__SENTRY_IPC__?.["sentry-ipc"];
       if ("function" != typeof t?.sendEnvelope) return !1;
       try {
        return t.sendEnvelope(e), !0
       } catch {
        return !1
       }
      }(function({
       entry: e,
       route: t,
       pageOrigin: s,
       eventId: n,
       timestampSeconds: r
      }) {
       var i;
       let a = [...e.scripts ?? []].sort((e, t) => t.duration - e.duration).slice(0, 5).map(e => {
         var t;
         return {
          sourceURL: es(e.sourceURL, s),
          invoker: function(e, t, s) {
           if (!e) return "";
           let n = ei(t);
           if ("classic-script" === n || "module-script" === n) return es(e, s) || n;
           if ("event-listener" === n) {
            let t = e.match(eo)?.[0],
             s = e.slice(e.lastIndexOf(".") + 1);
            return t ? eu.test(s) && e.includes(".") ? `${t}.${s}` : t : n
           }
           return ea.test(e) ? en(e) : n || "other"
          }(e.invoker, e.invokerType, s),
          invokerType: ei(e.invokerType),
          sourceFunctionName: (t = e.sourceFunctionName) && ea.test(t) ? en(t) : "",
          duration: Math.round(e.duration),
          forcedStyleAndLayoutDuration: Math.round(e.forcedStyleAndLayoutDuration ?? 0)
         }
        }),
        o = a[0],
        u = {
         event_id: n,
         timestamp: r,
         platform: "javascript",
         level: "warning",
         message: "Renderer long animation frame",
         tags: {
          route: t,
          durationBucket: (i = e.duration) >= 1e3 ? "1000+" : i >= 500 ? "500-999" : i >= 200 ? "200-499" : "50-199",
          topScriptOrigin: o?.sourceURL.match(/^https?:\/\/[^/]+/)?.[0] ?? (o?.sourceURL || "none"),
          topScriptInvokerType: o?.invokerType || "none"
         },
         contexts: {
          longAnimationFrame: {
           duration: Math.round(e.duration),
           blockingDuration: Math.round(e.blockingDuration ?? 0),
           scriptCount: e.scripts?.length ?? 0,
           scripts: a
          }
         }
        };
       return [JSON.stringify({
        event_id: n,
        sent_at: new Date().toISOString()
       }), JSON.stringify({
        type: "event"
       }), JSON.stringify(u)].join("\n")
      }({
       entry: s,
       route: t[ed],
       pageOrigin: window.location.origin,
       eventId: crypto.randomUUID().replace(/-/g, ""),
       timestampSeconds: (performance.timeOrigin + s.startTime) / 1e3
      })) && (ec += 1)
    }
   }, o = () => {
    s && (a(s.takeRecords()), s.disconnect(), s = null, i(), n = null, r && clearInterval(r), r = null)
   }, u = () => {
    "visible" === document.visibilityState ? s || (n = performance.now(), (s = new PerformanceObserver(e => {
     "visible" === document.visibilityState && a(e.getEntries())
    })).observe({
     type: ee
    }), r = setInterval(i, 6e4)) : o()
   };
   return c.current = i, u(), document.addEventListener("visibilitychange", u), window.addEventListener("pagehide", o), window.addEventListener("pageshow", u), () => {
    document.removeEventListener("visibilitychange", u), window.removeEventListener("pagehide", o), window.removeEventListener("pageshow", u), o(), c.current = null
   }
  }, [d])
 }], 805696);
 var ef = e.i(491482);

 function ep(e) {
  return {
   queryKey: ["desktop/settings", e],
   queryFn: async () => {
    if (!e) throw Error("User ID is required");
    let {
     data: t
    } = await $.Dx({
     query: {
      User: e
     },
     throwOnError: !0
    });
    return t
   },
   staleTime: m.I
  }
 }
 e.s(["f", 0, ep], 538842), e.s(["f", 0, function({
  userId: e,
  isDesktop: t
 }) {
  let s, n = (0, F.d)(),
   {
    mutateAsync: r
   } = (s = (0, F.d)(), (0, ef.f)({
    mutationFn: async ({
     _event: e,
     setting_name: t,
     setting_value: s
    }) => (await $.bP({
     body: "boolean" == typeof s ? {
      setting_value_bool: s
     } : {
      setting_value_string: s
     },
     path: {
      setting_name: t
     },
     throwOnError: !0
    })).data,
    onSuccess: () => {
     s.invalidateQueries({
      queryKey: ["desktop/settings"]
     })
    }
   })),
   a = (0, i.useCallback)(async () => {
    if (!e) return void(0, w.w)("settingsResponse", null);
    try {
     let t = await n.fetchQuery(ep(e));
     (0, w.w)("settingsResponse", t)
    } catch {
     (0, w.w)("settingsResponse", null)
    }
   }, [n, e]);
  return (0, i.useEffect)(() => {
   t && e && a()
  }, [t, e, a]), {
   getDesktopSettings: a,
   updateDesktopSettings: (0, i.useCallback)(async (e, t, s) => {
    await r({
     _event: e,
     setting_name: t,
     setting_value: s
    })
   }, [r])
  }
 }], 348667), e.s(["f", 0, function() {
  let e, {
   mutateAsync: t
  } = (e = (0, F.d)(), (0, ef.f)({
   mutationFn: async ({
    name: e,
    completed: t
   }) => (await $.tM({
    body: {
     name: e,
     appid: "otter-web",
     completed: t
    },
    throwOnError: !0
   })).data,
   onSuccess: () => {
    e.invalidateQueries({
     queryKey: ["tutorials"]
    })
   }
  }));
  return {
   updateDesktopTutorial: (0, i.useCallback)(async (e, s, n) => {
    try {
     await t({
      name: s,
      completed: n
     })
    } catch {}
   }, [t])
  }
 }], 562975);
 var eg = e.i(824504),
  eh = e.i(244284),
  e_ = e.i(161719);

 function ey(e, t) {
  let s = "";
  if (t?.queryParams) {
   let e = new URLSearchParams(t.queryParams);
   s = `?${e.toString()}`
  }
  let n = `/forward/api/v1/${e}${s}`,
   r = (0, e_.Z)("csrftoken");
  return fetch(n, {
   ...t,
   headers: {
    ...t?.headers,
    "x-csrftoken": r,
    "x-source": "desktop-ask-chat-legacy-rest-fetch",
    "x-client-version": "v4.9.0"
   }
  })
 }
 e.s(["f", 0, ey], 324942);
 class em extends Error {
  status;
  constructor(e, t) {
   super(t), this.name = "DesktopAskChatPostMessageError", this.status = e
  }
 }
 async function ev(e) {
  let t = `chat/session/${e.thread_uuid}/message`,
   s = {
    text: e.text,
    mode: e.mode,
    appid: e.appid,
    thread_uuid: e.thread_uuid
   },
   n = await ey(t, {
    method: "POST",
    headers: {
     "Content-Type": "application/json"
    },
    body: JSON.stringify(s)
   });
  if (!n.ok) {
   let e = await n.text();
   throw new em(n.status, `Private chat post message failed: ${n.status} ${n.statusText}${e?` - ${e}`:""}`)
  }
  return n.json()
 }
 async function ew({
  threadUuid: e,
  pageSize: t = 30
 }) {
  let s = await ey("list_chat_message_history", {
   method: "GET",
   queryParams: {
    thread_scope: "user_session",
    page_size: String(t),
    thread_uuid: e
   }
  });
  if (!s.ok) {
   let e = await s.text();
   throw Error(`List chat message history failed: ${s.status} ${s.statusText}${e?` - ${e}`:""}`)
  }
  return (await s.json()).messages_history
 }

 function eb(e) {
  if (e) return "bot_query" === e.type || "service_query" === e.type ? e.uuid : e.query_message_uuid ?? e.chat_message_uuid ?? void 0
 }

 function eS(e) {
  return !e.group_id && "bot_response" === e.type && !0 === e.finished
 }

 function ek(e, t) {
  return !e.thread_uuid || e.thread_uuid === t
 }

 function eE(e, t) {
  var s, n;
  if (!eS(e) || !ek(e, t.threadUuid)) return !1;
  let r = eb(e);
  if (t.queryMessageUuid) return !!r && r === t.queryMessageUuid;
  return s = e, null == (n = t.queryCreatedAt) || null == s.created_at || !(s.created_at < n)
 }
 let eA = new Map;
 async function eR(e, t) {
  let s, n = eA.get(e) ?? Promise.resolve(),
   r = new Promise(e => {
    s = e
   });
  eA.set(e, r), await n;
  try {
   return await t()
  } finally {
   s(), eA.get(e) === r && eA.delete(e)
  }
 }
 let eq = (0, Z.$)("desktop.ask-chat"),
  eO = 5 * m.I,
  eT = 10 * m.d;
 async function eU({
  threadUuid: e,
  posted: t
 }) {
  try {
   let s = (await ew({
    threadUuid: e
   })).messages ?? [];
   if (t.queryMessageUuid) {
    for (let n of s)
     if (eS(n) && ek(n, e) && eb(n) === t.queryMessageUuid) return n
   }
   for (let n of s)
    if (eE(n, {
      threadUuid: e,
      ...t
     })) return n
  } catch (t) {
   eq.warn({
    eventName: "DesktopAskChat_HistoryPollFailed",
    attributes: {
     ThreadUuid: e,
     ErrorMessage: t instanceof Error ? t.message : "Unknown history poll error"
    }
   })
  }
  return null
 }
 async function eC(e) {
  let t = e.requestId || crypto.randomUUID(),
   s = u(e),
   n = e.mode ?? "express",
   r = e.question?.trim();
  return r ? eR(s, async () => {
   let e, i, a = function({
     threadUuid: e,
     timeoutMs: t
    }) {
     var s;
     let n, r, i, a = {},
      u = !1,
      d = !1,
      l = [],
      c = () => {},
      f = new Promise((e, t) => {
       r = e, i = t
      }),
      p = e => {
       d || (d = !0, n && clearTimeout(n), c(), r(e))
      },
      g = t => eE(t, {
       threadUuid: e,
       ...a
      }),
      h = e => !d && !!g(e) && (p(e), !0);
     return n = setTimeout(() => {
      d || (d = !0, c(), i(Error("Timed out waiting for chat answer")))
     }, t), s = t => {
      let s = t.message,
       n = eS(s) && ek(s, e);
      if (!u) {
       n && l.push(s);
       return
      }
      if (!g(s)) {
       n && console.info("[DesktopAskChat] Ignoring finished bot_response (not our query)", {
        threadUuid: e,
        expectedQueryUuid: a.queryMessageUuid,
        gotQueryUuid: eb(s),
        messageUuid: s.uuid
       });
       return
      }
      p(s)
     }, o.add(s), c = () => {
      o.delete(s)
     }, {
      promise: f,
      setPostedQuery: e => {
       for (let t of (a = e, u = !0, l))
        if (h(t)) return
      },
      tryResolve: h,
      cancel: () => {
       d || (d = !0, n && clearTimeout(n), c())
      }
     }
    }({
     threadUuid: s,
     timeoutMs: eO
    }),
    u = {};
   try {
    let o = await ev({
      text: r,
      mode: n,
      appid: "otter-web",
      thread_uuid: s
     }),
     d = o?.message?.uuid ?? o?.uuid,
     l = o?.message?.created_at ?? o?.created_at;
    u = {
     ...d ? {
      queryMessageUuid: d
     } : {},
     ...null != l ? {
      queryCreatedAt: l
     } : {}
    }, console.info("[DesktopAskChat] Posted question", {
     requestId: t,
     threadUuid: s,
     queryMessageUuid: d ?? null
    }), a.setPostedQuery(u);
    let c = () => {
     eU({
      threadUuid: s,
      posted: u
     }).then(e => {
      !e || a.tryResolve(e) && eq.info({
       eventName: "DesktopAskChat_ResolvedFromHistoryPoll",
       attributes: {
        RequestId: t,
        ThreadUuid: s,
        ...d ? {
         QueryMessageUuid: d
        } : {},
        MessageUuid: e.uuid
       }
      })
     })
    };
    i = setTimeout(c, 5 * m.d), e = setInterval(c, eT);
    let f = await a.promise;
    if (f.is_error) return eq.warn({
     eventName: "DesktopAskChat_BotResponseError",
     attributes: {
      RequestId: t,
      ThreadUuid: s,
      ...u.queryMessageUuid ? {
       QueryMessageUuid: u.queryMessageUuid
      } : {}
     }
    }), {
     requestId: t,
     threadUuid: s,
     ...u.queryMessageUuid ? {
      queryMessageUuid: u.queryMessageUuid
     } : {},
     error: f.text || "Chat returned an error response"
    };
    return {
     requestId: t,
     threadUuid: s,
     ...u.queryMessageUuid ? {
      queryMessageUuid: u.queryMessageUuid
     } : {},
     answer: f.text
    }
   } catch (e) {
    return a.cancel(), eq.error({
     eventName: "DesktopAskChat_AskFailed",
     error: e,
     attributes: {
      RequestId: t,
      ThreadUuid: s,
      ...u.queryMessageUuid ? {
       QueryMessageUuid: u.queryMessageUuid
      } : {}
     }
    }), {
     requestId: t,
     threadUuid: s,
     ...u.queryMessageUuid ? {
      queryMessageUuid: u.queryMessageUuid
     } : {},
     error: e instanceof Error ? e.message : "Unknown error occurred"
    }
   } finally {
    i && clearTimeout(i), e && clearInterval(e), i = void 0, e = void 0
   }
  }) : {
   requestId: t,
   threadUuid: s,
   error: "Question is required"
  }
 }
 async function eD(e, t, {
  isLoggedIn: s,
  isAskOtterEnabled: n
 }) {
  if (!s || !n) return void(0, w.w)("sendQuestionAnswer", {
   requestId: t.requestId,
   threadUuid: t.threadUuid ?? "",
   error: s ? "ask_otter experiment is not enabled" : "User is not logged in"
  });
  let r = await eC(t);
  (0, w.w)("sendQuestionAnswer", r)
 }
 var eI = e.i(547607);

 function eM(e, t) {
  try {
   (0, g.z)(t.eventObject, t.eventContext)
  } catch (e) {
   (0, eI.T)("DESKTOP_ANALYTICS_ERROR", {
    ErrorType: "TrackEventError",
    ErrorMessage: e instanceof Error ? e.message : JSON.stringify(e)
   })
  }
 }

 function eL(e, t) {
  try {
   (0, g.C)(t)
  } catch (e) {
   (0, eI.T)("DESKTOP_ANALYTICS_ERROR", {
    ErrorType: "SetUserPropertiesError",
    ErrorMessage: e instanceof Error ? e.message : JSON.stringify(e)
   })
  }
 }
 let eP = (0, s.g)({
  show: !1,
  shareType: null
 });
 async function ej(e, t, s) {
  try {
   let {
    speechId: e,
    shareType: n,
    dontShowAgain: r,
    calendarMeetingId: i
   } = "string" == typeof t ? JSON.parse(t) : t, a = {
    all: p.j7.All,
    domain: p.j7.Domain,
    off: p.j7.Off
   } [n];
   (0, g.z)((0, p.wo)({
    ...void 0 !== a ? {
     Desktop_SelectedShareScope: a
    } : {},
    Desktop_RememberShareConfirmation: r
   })), r ? await $.O0({
    body: {
     share_type: n,
     mobile_desktop_sharing_consent: !1
    }
   }) : i && await $.Ul({
    query: {
     calendar_meeting_id: String(i)
    },
    body: {
     share_type: n
    }
   }), await $.yp({
    body: {
     speech_id: e,
     ...i ? {
      calendar_meeting_id: Number(i)
     } : {}
    }
   }), "domain" !== n && "off" !== n || r || s.set(eP, {
    show: !0,
    shareType: n
   })
  } catch (e) {
   (0, eI.T)("handleUpdateShareSetting", {
    error_message: e instanceof Error ? e.message : String(e)
   })
  }
 }
 async function ex(e) {
  if ("production" !== await (0, w.m)()) try {
   await $.O0({
    body: {
     mobile_desktop_sharing_consent: !0
    }
   }), e.invalidateQueries({
    queryKey: (0, G.f)().queryKey
   })
  } catch (e) {
   (0, eI.T)("handleResetShareConsent", {
    error_message: e instanceof Error ? e.message : String(e)
   })
  }
 }
 e.s(["f", 0, eP], 973577);
 let eN = ["available_speeches_recent"];
 e.s(["f", 0, eN], 30519);
 let eF = new WeakMap;

 function eK(e) {
  eF.set(e, performance.now()), e.invalidateQueries({
   queryKey: eN
  })
 }
 async function e$(e, t) {
  try {
   let s = (await t.fetchQuery(function(e, t = {}) {
     return {
      ...t,
      queryKey: ["calendarMeetingParticipants", e],
      queryFn: async () => (await $.O({
       query: {
        calendar_meeting_id: e
       },
       throwOnError: !0
      })).data
     }
    }(e))).calendar_meeting,
    {
     auto_start_info: n
    } = (await t.fetchQuery(function(e, t, s = {}) {
     return {
      ...s,
      queryKey: ["meeting", e, t ?? null],
      queryFn: async () => (await $.US({
       query: {
        otid: e,
        ...null != t && {
         calendar_meeting_id: t
        }
       },
       throwOnError: !0
      })).data
     }
    }(s.meeting_otid, e.toString()))).meeting;
   return {
    ...s,
    auto_start_info: n
   }
  } catch (t) {
   return console.error(`[getCalendarMeetingDetails] Error fetching meeting details for ID ${e}:`, t), null
  }
 }
 async function eQ(e, t) {
  let {
   action: s,
   calendar_meeting_id: n,
   user_id: r,
   otid: i,
   is_manually_started: a
  } = e;
  if (!["va_failed_to_join", "start", "notified"].includes(s)) return;
  if ((0, eI.T)("handleVAStatusMessage", {
    feature: "desktop_va_failed_to_join",
    action: s,
    calendar_meeting_id: String(n),
    otid: i
   }), "notified" === s) {
   let {
    items: e
   } = await V();
   e && (0, eI.T)("refreshElectronAgendaAsync", {
    feature: "desktop_va_failed_to_join",
    item_count: e.length,
    item_ids: e.map(e => e.id).join(", ")
   })
  }
  let o = {
   action: s,
   calendarMeetingId: Number(n),
   userId: Number(r),
   isManuallyStarted: !!a ?? !1
  };
  if ("va_failed_to_join" === s) {
   let e = await e$(Number(n), t);
   e && (o.calendarMeeting = e, o.meetingOtid = e.meeting_otid, o.auto_start_info = Array.isArray(e.auto_start_info) ? e.auto_start_info[0] : e.auto_start_info)
  }(0, w.w)("vaStatusMessageReceived", o)
 }
 async function ez(e, t, s) {
  let {
   calendarMeetingId: n,
   meetingOtid: r,
   userId: i
  } = t;
  (0, eI.T)("handleRequestVAStatusCheck", {
   feature: "desktop_va_failed_to_join",
   action: "status_check_started",
   calendar_meeting_id: n,
   meeting_otid: r
  });
  try {
   let e = await $.KC({
     query: {
      meeting_otid: r
     }
    }),
    t = e.data?.speeches || [];
   if (0 === t.length) {
    (0, eI.T)("handleRequestVAStatusCheck", {
     feature: "desktop_va_failed_to_join",
     action: "no_speeches_found",
     calendar_meeting_id: n
    }), (0, w.w)("vaStatusCheckResponse", {
     calendarMeetingId: n,
     meetingOtid: r,
     userId: i,
     joined: !1,
     message: "No speeches found for meeting"
    });
    return
   }
   let a = null;
   for (let e of t) {
    let t = e.otid;
    (0, eI.T)("handleRequestVAStatusCheck", {
     feature: "desktop_va_failed_to_join",
     action: "checking_speech",
     speech_otid: t,
     calendar_meeting_id: n
    });
    try {
     let e = await s.fetchQuery(function(e, t, s = {}) {
       return {
        ...s,
        queryKey: ["getVirtualAssistantStatus", e],
        queryFn: async () => (await $.dm({
         query: {
          user_id: t,
          otid: e
         },
         throwOnError: !0
        })).data
       }
      }(t, i)),
      o = e?.otter_va_status,
      u = o?.in_progress ?? null;
     if (!0 !== a && (a = u), o?.joined) {
      (0, eI.T)("handleRequestVAStatusCheck", {
       feature: "desktop_va_failed_to_join",
       action: "va_joined",
       speech_otid: t,
       calendar_meeting_id: n
      });
      let e = {
       calendarMeetingId: n,
       meetingOtid: r,
       userId: i,
       joined: !0,
       inProgress: !1,
       message: `VA joined with speech ${t}`
      };
      (0, w.w)("vaStatusCheckResponse", e);
      return
     }(0, eI.T)("handleRequestVAStatusCheck", {
      feature: "desktop_va_failed_to_join",
      action: "speech_not_joined",
      speech_otid: t,
      calendar_meeting_id: n,
      in_progress: String(u)
     })
    } catch (e) {
     (0, eI.T)("handleRequestVAStatusCheck", {
      feature: "desktop_va_failed_to_join",
      action: "speech_status_error",
      speech_otid: t,
      calendar_meeting_id: n,
      error_message: e instanceof Error ? e.message : JSON.stringify(e)
     })
    }
   }(0, eI.T)("handleRequestVAStatusCheck", {
    feature: "desktop_va_failed_to_join",
    action: "va_not_joined",
    calendar_meeting_id: n,
    in_progress: String(a)
   });
   let o = {
    calendarMeetingId: n,
    meetingOtid: r,
    userId: i,
    joined: !1,
    inProgress: a,
    message: "VA not joined for any speech"
   };
   (0, w.w)("vaStatusCheckResponse", o)
  } catch (t) {
   console.error(`[handleRequestVAStatusCheck] Error checking VA status for meeting ${n}:`, t), (0, eI.T)("handleRequestVAStatusCheck", {
    feature: "desktop_va_failed_to_join",
    action: "status_check_error",
    calendar_meeting_id: n,
    meeting_otid: r,
    error_message: t instanceof Error ? t.message : JSON.stringify(t)
   });
   let e = {
    calendarMeetingId: n,
    meetingOtid: r,
    userId: i,
    error: t instanceof Error ? t.message : "Unknown error occurred"
   };
   (0, w.w)("vaStatusCheckResponse", e)
  }
 }
 e.s(["$", 0, eK, "T", 0, function(e, t) {
  let s = eF.get(e);
  return void 0 !== s && s >= t
 }], 896029), e.s(["R", 0, ez, "S", 0, eQ], 349455);
 let eW = (0, s.g)({
  microphonePermission: void 0,
  screenPermission: void 0,
  accessibilityPermission: void 0
 });
 e.s(["f", 0, eW], 668001), e.s(["f", 0, function(e) {
  let t = (0, F.d)(),
   s = (0, eg.f)(),
   r = (0, i.useRef)(!1),
   a = (0, i.useRef)(e.handleAutoSignIn),
   o = (0, i.useRef)(e.handleNavigateToSettings),
   u = (0, i.useRef)(e.getDesktopSettings),
   d = (0, i.useRef)(e.updateDesktopSettings),
   l = (0, i.useRef)(e.updateDesktopTutorial),
   c = (0, i.useRef)(e.handleCalendarSync),
   f = (0, i.useRef)(e.handleGetCurrentCalendarMeetings),
   p = (0, i.useRef)(e.handleLogout),
   g = (0, i.useRef)(e.handlePauseAudio),
   h = (0, i.useRef)(e.handleRequestRecordingConfirmation),
   _ = (0, i.useRef)(e.isLoggedIn),
   y = (0, i.useRef)(e.isAskOtterEnabled);
  return a.current = e.handleAutoSignIn, o.current = e.handleNavigateToSettings, u.current = e.getDesktopSettings, d.current = e.updateDesktopSettings, l.current = e.updateDesktopTutorial, c.current = e.handleCalendarSync, f.current = e.handleGetCurrentCalendarMeetings, p.current = e.handleLogout, g.current = e.handlePauseAudio, h.current = e.handleRequestRecordingConfirmation, _.current = e.isLoggedIn, y.current = e.isAskOtterEnabled, {
   setupElectronHandlers: (0, i.useCallback)(() => {
    r.current || (r.current = !0, (0, w.w)("handleAutoSignIn", (...e) => a.current(...e)), (0, w.w)("handleNavigateToSettings", (...e) => o.current(...e)), (0, w.w)("getDesktopSettings", (...e) => u.current(...e)), (0, w.w)("updateDesktopSettings", (...e) => d.current(...e)), (0, w.w)("updateDesktopTutorial", (...e) => l.current(...e)), (0, w.w)("handleRequestVAStatusCheck", (e, s) => ez(e, s, t)), (0, w.w)("handleCalendarSync", (...e) => c.current(...e)), (0, w.w)("handleGetCurrentCalendarMeetings", (...e) => f.current(...e)), (0, w.w)("handleLogout", (...e) => p.current(...e)), (0, w.w)("handlePauseAudio", (...e) => g.current(...e)), (0, w.w)("handleRequestRecordingConfirmation", async () => {
     let e = await h.current();
     (0, w.w)("sendRecordingConfirmationResponse", e)
    }), (0, w.h)("handleFetchNewSpeeches", (e, s) => {
     "window-focus" !== s && eK(t)
    }), (0, w.w)("handleTrackEvent", eM), (0, w.w)("handleSetUserProperties", eL), (0, w.w)("handleGetAutoShareSettings", () => (function(e) {
     let t = e.getQueryData((0, G.f)().queryKey);
     if (!t?.user?.agenda_settings) return void(0, w.w)("sendAutoShareSettings", null);
     let {
      auto_share: s,
      share_type: n,
      domains: r,
      mobile_desktop_sharing_consent: i
     } = t.user.agenda_settings;
     (0, w.w)("sendAutoShareSettings", {
      auto_share: s,
      share_type: n,
      domains: r,
      mobile_desktop_sharing_consent: i ?? !0
     })
    })(t)), (0, w.w)("handleUpdateShareSetting", (e, t) => ej(e, t, s)), (0, w.w)("handleResetShareConsent", () => ex(t)), (0, w.w)("getAskChat", (e, t) => eD(e, t, {
     isLoggedIn: _.current,
     isAskOtterEnabled: y.current
    })), (0, w.v)(e => {
     s.set(n, e)
    }), (0, w.C)(), (0, w.w)("updateMicrophonePermissionStatus", (e, t) => {
     s.set(eW, e => ({
      ...e,
      microphonePermission: t
     }))
    }), (0, w.w)("updateScreenPermissionStatus", (e, t) => {
     s.set(eW, e => ({
      ...e,
      screenPermission: t
     }))
    }), (0, w.w)("updateAccessibilityPermissionStatus", (e, t) => {
     s.set(eW, e => ({
      ...e,
      accessibilityPermission: t
     }))
    }))
   }, [t, s])
  }
 }], 749517);
 let eV = ["user/features"],
  eB = 30 * m.I;

 function eJ({
  enabled: e
 } = {}) {
  return {
   queryKey: eV,
   queryFn: async () => {
    let {
     data: e
    } = await $.wX({
     throwOnError: !0
    });
    return e.user.features
   },
   staleTime: eB,
   ...void 0 !== e && {
    enabled: e
   }
  }
 }
 e.s(["f", 0, eJ], 55393);
 let eG = ["user/workspace"];

 function eH({
  enabled: e
 } = {}) {
  return {
   queryKey: eG,
   queryFn: async () => {
    let {
     data: e
    } = await $.M4({
     throwOnError: !0
    });
    return e.user
   },
   staleTime: m.H,
   ...void 0 !== e && {
    enabled: e
   }
  }
 }
 e.s(["f", 0, function({
  ipcHandlersReady: e = !1
 } = {}) {
  let {
   data: t
  } = (0, h.f)((0, v.f)()), s = t?.["logged-in"] === !0, {
   data: n
  } = (0, h.f)({
   ...(0, G.f)(),
   enabled: s
  }), r = n?.userid ?? null, {
   data: o
  } = (0, h.f)(eH({
   enabled: s
  })), u = o?.workspace?.plan_type ?? null, {
   data: d
  } = (0, h.f)(eJ({
   enabled: s
  })), l = d?.allow_otter_chat, c = (0, i.useRef)(void 0);
  (0, i.useEffect)(() => {
   if (!e || void 0 === t || s && null === r) return;
   let n = c.current;
   c.current = s, (0, w.A)(s ? r : null, s, s ? u : null, s ? l : void 0), s && !0 !== n && ((0, a.S)(), (0, a.d)(), (0, a.p)())
  }, [e, t, s, r, u, l])
 }], 907198);
 var eX = e.i(909305);
 let eZ = (0, i.createContext)(null);

 function eY() {
  let e = (0, i.useContext)(eZ);
  return e || {
   macDesktopDownloadUrl: eh.default.env.NEXT_PUBLIC_MAC_DESKTOP_DOWNLOAD_URL,
   sessionServerWsUrl: eh.default.env.NEXT_PUBLIC_SESSION_SERVER_WS_URL,
   dictationWsUrl: eh.default.env.NEXT_PUBLIC_DICTATION_WS_URL,
   wsUrl: eh.default.env.NEXT_PUBLIC_WS_URL
  }
 }

 function e0(e = {}) {
  return {
   ...e,
   queryKey: ["getJwt"],
   queryFn: async () => (await $.d3({
    throwOnError: !0
   })).data
  }
 }
 e.s(["u", 0, function({
  children: e,
  value: t
 }) {
  return (0, l.jsx)(eZ.Provider, {
   value: t ?? null,
   children: e
  })
 }, "p", 0, eY], 307211);
 let e1 = 20 * m.I;
 var e2 = e.i(810770);
 let e4 = ["desktop_notif_improvements", "desktop_meeting_selection_phase2", "desktop_notifications_show_join_button", "desktop_send_recording_message_teams", "desktop_speaker_diarization", "desktop_auto_record", "desktop_auto_record_shortcut", "desktop_notification_links", "desktop_windows_audio_keep_alive", "desktop_audio_worklet_mixer", "desktop_network_recovery", "desktop_app_error_observability", "desktop_send_recording_message_zoom", "desktop_send_recording_message_meet", "desktop_react_widget", "desktop_audio_device_change_recovery", "desktop_slide_capture", "desktop_slide_capture_announcement", "desktop_slide_capture_phase2", "desktop_sync_meeting_mute", "desktop_dictation", "desktop_otter_live_assist", "desktop_otter_bar", "ask_otter", "desktop_accessibility_meeting_settings", "desktop_accessibility_drag_helper", "desktop_accessibility_permission_monitor", "sales_coach_experiment", "live_assist_desktop_notification", "desktop_frozen_ui_detection", "desktop_restart_loopback_on_silence", "desktop_tab_discard_restore", "desktop_enhanced_tray_popover", "desktop_mission_control_hint"];

 function e3() {
  return {
   queryKey: ["tutorials"],
   queryFn: async () => {
    let {
     data: e
    } = await $.LF({
     query: {
      appid: "otter-web"
     },
     throwOnError: !0
    });
    return e
   },
   staleTime: m.I
  }
 }

 function e5({
  badgeDays: e,
  now: t = Date.now(),
  tutorial: s
 }) {
  return s?.completed ? {
   needsFirstSeenStamp: !1,
   showNewBadge: !1
  } : s && 0 !== s.last_modified_at ? {
   needsFirstSeenStamp: !1,
   showNewBadge: t - 1e3 * s.last_modified_at < 24 * e * 36e5
  } : {
   needsFirstSeenStamp: !0,
   showNewBadge: !0
  }
 }

 function e9(e, t) {
  let {
   data: s,
   isError: n,
   isLoading: r,
   isSuccess: i
  } = (0, h.f)({
   ...ep(t ?? 0),
   enabled: !!t
  }), a = s?.user_settings;
  return {
   isSettingEnabled: a?.[e] !== !1,
   isSettingError: n,
   isSettingLoading: r,
   isSettingReady: i
  }
 }
 let e6 = {
   isEligible: !1,
   isLoading: !1,
   isError: !1,
   needsDesktopSyncMeetingMuteSettingFirstSeenStamp: !1,
   showDesktopSyncMeetingMuteSettingNewBadge: !1
  },
  e7 = "desktop_sync_meeting_mute",
  e8 = 0,
  te = e => {
   if (!(e.target instanceof Element)) return;
   let t = e.target;
   for (; t;) {
    if (t.matches("a[href]") || t.hasAttribute("data-desktop-tab-ignore")) return;
    if (t.hasAttribute("data-desktop-tab-url")) {
     let s = t.getAttribute("data-desktop-tab-url");
     if (!s) return;
     let n = window.electronAPI?.tabs;
     if ("function" != typeof n?.showLinkContextMenu) return;
     e.preventDefault(), n.showLinkContextMenu({
      url: s,
      hasSelection: !!window.getSelection()?.toString()
     });
     return
    }
    if (t.matches('[contenteditable="true"], input, textarea, select, button, [role="button"], [aria-disabled="true"], :disabled')) return;
    t = t.parentElement
   }
  };
 var tt = e.i(217174);
 let ts = ["desktop_auto_record_setting", "desktop_slide_capture_setting", "desktop_sync_meeting_mute_setting"];
 var tn = e.i(437201);
 let tr = {
  isEligible: !1,
  isLoading: !1,
  isError: !1,
  needsFirstSeenStamp: !1,
  showNewBadge: !1
 };

 function ti({
  isDesktop: e,
  isDesktopReady: t,
  isLoggedIn: s,
  isLoginReady: n
 }) {
  ! function({
   isDesktop: e,
   isDesktopReady: t,
   isLoggedIn: s
  }) {
   let {
    data: n
   } = (0, h.f)({
    ...a.a,
    enabled: s
   });
   (0, i.useEffect)(() => {
    if (e && t && s && n)
     for (let e of e4) {
      let t = n.get(e)?.group ?? "",
       s = a.b.has(t);
      (0, e2.h)({
       key: e,
       cohort: t
      }), (0, w.q)(e, s)
     }
   }, [e, t, s, n]), (0, i.useEffect)(() => {
    e && t && s && (0, w.w)("setDesktopAccessibilityPermissionFlowEnabled", !0)
   }, [e, t, s])
  }({
   isDesktop: e,
   isDesktopReady: t,
   isLoggedIn: s
  }),
  function({
   isDesktop: e,
   isDesktopReady: t,
   isLoggedIn: s
  }) {
   let n = (0, a.f)("desktop_dictation"),
    {
     dictationWsUrl: r,
     sessionServerWsUrl: o
    } = eY(),
    u = e && t && s && n,
    d = (0, G.f)(),
    l = e0(),
    [c, f] = (0, eX.f)({
     queries: [{
      queryKey: d.queryKey,
      queryFn: d.queryFn,
      enabled: u
     }, {
      queryKey: l.queryKey,
      queryFn: l.queryFn,
      enabled: u,
      refetchInterval: e1,
      refetchIntervalInBackground: !0
     }]
    }),
    p = c.data?.userid,
    g = f.data?.token;
   (0, i.useEffect)(() => {
    if (!u) return;
    let e = function(e = {
     dictation: eh.default.env.NEXT_PUBLIC_DICTATION_WS_URL,
     sessionServer: eh.default.env.NEXT_PUBLIC_SESSION_SERVER_WS_URL
    }) {
     if (e.dictation) return e.dictation;
     if (!e.sessionServer) return null;
     try {
      return `${new URL(e.sessionServer).origin}/api/v1/dictation`
     } catch {
      return null
     }
    }({
     dictation: r,
     sessionServer: o
    });
    e && null != p && g && (0, w.w)("setDictationAuth", {
     endpoint: e,
     userId: p,
     token: g
    })
   }, [u, r, o, p, g]), (0, i.useEffect)(() => {
    e && t && !u && (0, w.w)("setDictationAuth", null)
   }, [e, t, u])
  }({
   isDesktop: e,
   isDesktopReady: t,
   isLoggedIn: s
  }),
  function({
   isDesktop: e,
   isDesktopReady: t,
   isLoggedIn: s,
   isLoginReady: n
  }) {
   let r = (0, tt.f)(e),
    a = (0, m.t)((0, _.useSearchParams)().get("new_onboarding")),
    o = (0, m.F)((0, _.usePathname)()) && !a;
   (0, i.useEffect)(() => {
    if (!e || !t || !n) return;
    let i = s && r && !o;
    if ((0, w.Y)("setEnabled", {
      enabled: i
     }), i) return 1 === (e8 += 1) && document.addEventListener("contextmenu", te), () => {
     0 === (e8 = Math.max(0, e8 - 1)) && document.removeEventListener("contextmenu", te)
    }
   }, [e, t, n, s, r, o])
  }({
   isDesktop: e,
   isDesktopReady: t,
   isLoggedIn: s,
   isLoginReady: n
  }),
  function({
   isDesktop: e,
   isDesktopReady: t,
   isLoggedIn: s
  }) {
   let {
    data: n
   } = (0, h.f)({
    ...e3(),
    enabled: s
   });
   (0, i.useEffect)(() => {
    if (e && t && s && n)
     for (let e of ts) {
      let t = n.tutorials.find(t => t.name === e)?.completed ?? !1;
      (0, w.$)(e, t)
     }
   }, [e, t, s, n])
  }({
   isDesktop: e,
   isDesktopReady: t,
   isLoggedIn: s
  }),
  function({
   isDesktop: e,
   isDesktopReady: t,
   isLoggedIn: s,
   isLoginReady: n
  }) {
   let {
    isLoading: r,
    needsFirstSeenStamp: o,
    showNewBadge: u
   } = function() {
    let {
     desktopVersion: e,
     isDesktop: t
    } = (0, K.z)(), {
     data: s
    } = (0, h.f)((0, v.f)()), n = t && s?.["logged-in"] === !0, {
     data: r,
     isError: i,
     isLoading: o
    } = (0, h.f)(eH({
     enabled: n
    })), {
     data: u,
     isError: d,
     isLoading: l
    } = (0, h.f)({
     ...e3(),
     enabled: n
    }), {
     data: c,
     isError: f,
     isLoading: p
    } = (0, h.f)({
     ...a.a,
     enabled: n
    }), {
     isSettingEnabled: g,
     isSettingError: _,
     isSettingLoading: y,
     isSettingReady: m
    } = e9("desktop_slide_capture", n ? r?.id : null);
    if (!n) return tr;
    let w = o || l || p || y,
     b = i || d || f || _;
    if (w || b || !m || !c) return {
     ...tr,
     isLoading: w,
     isError: b
    };
    let S = r?.workspace;
    if (! function({
      desktopVersion: e,
      isAdminBlocked: t,
      isAnnouncementExperimentEnabled: s,
      isDesktop: n,
      isFeatureExperimentEnabled: r,
      isSettingEnabled: i
     }) {
      return !!n && !!r && !!s && !!i && !t && !!e && tn.default.gte(e, "1.13.0")
     }({
      desktopVersion: e,
      isAdminBlocked: S?.settings?.desktop_slide_capture === !1,
      isAnnouncementExperimentEnabled: a.b.has(c.get("desktop_slide_capture_announcement")?.group ?? ""),
      isDesktop: t,
      isFeatureExperimentEnabled: a.b.has(c.get("desktop_slide_capture")?.group ?? ""),
      isSettingEnabled: g
     })) return tr;
    let k = function(e, t = Date.now()) {
     return e5({
      badgeDays: 30,
      now: t,
      tutorial: e
     })
    }(u?.tutorials.find(e => "desktop_slide_capture_setting" === e.name));
    return {
     isEligible: !0,
     isLoading: !1,
     isError: !1,
     needsFirstSeenStamp: k.needsFirstSeenStamp,
     showNewBadge: k.showNewBadge
    }
   }();
   (0, i.useEffect)(() => {
    e && t && n && (s ? r || (0, w.l)({
     needsFirstSeenStamp: o,
     showNewBadge: u
    }) : (0, w.l)({
     needsFirstSeenStamp: !1,
     showNewBadge: !1
    }))
   }, [e, t, r, s, n, o, u])
  }({
   isDesktop: e,
   isDesktopReady: t,
   isLoggedIn: s,
   isLoginReady: n
  }),
  function({
   isDesktop: e,
   isDesktopReady: t,
   isLoggedIn: s,
   isLoginReady: n
  }) {
   let {
    isLoading: r,
    needsDesktopSyncMeetingMuteSettingFirstSeenStamp: o,
    showDesktopSyncMeetingMuteSettingNewBadge: u
   } = function() {
    let {
     isDesktop: e
    } = (0, K.z)(), {
     data: t
    } = (0, h.f)((0, v.f)()), s = e && t?.["logged-in"] === !0, {
     data: n,
     isError: r,
     isLoading: i
    } = (0, h.f)(eH({
     enabled: s
    })), {
     data: o,
     isError: u,
     isLoading: d
    } = (0, h.f)({
     ...e3(),
     enabled: s
    }), {
     data: l,
     isError: c,
     isLoading: f
    } = (0, h.f)({
     ...a.a,
     enabled: s
    }), {
     isSettingEnabled: p,
     isSettingError: g,
     isSettingLoading: _,
     isSettingReady: y
    } = e9("desktop_sync_meeting_mute", s ? n?.id : null);
    if (!s) return e6;
    let m = i || d || f || _,
     b = r || u || c || g;
    if (m || b || !y || !l || !o) return {
     ...e6,
     isLoading: m,
     isError: b
    };
    if (! function({
      isDesktop: e,
      isDesktopSettingPromoSupported: t,
      isExperimentEnabled: s,
      isSettingEnabled: n
     }) {
      return e && t && s && n
     }({
      isDesktop: e,
      isDesktopSettingPromoSupported: (0, w.h)("getDesktopCapabilities")?.[S.f.DESKTOP_SETTING_PROMO]?.is_supported ?? !1,
      isExperimentEnabled: a.b.has(l.get("desktop_sync_meeting_mute")?.group ?? ""),
      isSettingEnabled: p
     })) return e6;
    let k = e5({
     badgeDays: 30,
     tutorial: o.tutorials.find(e => "desktop_sync_meeting_mute_setting" === e.name)
    });
    return {
     isEligible: !0,
     isLoading: !1,
     isError: !1,
     needsDesktopSyncMeetingMuteSettingFirstSeenStamp: k.needsFirstSeenStamp,
     showDesktopSyncMeetingMuteSettingNewBadge: k.showNewBadge
    }
   }();
   (0, i.useEffect)(() => {
    e && t && n && (s ? r || (0, w.d)(e7, {
     needsFirstSeenStamp: o,
     showNewBadge: u
    }) : (0, w.d)(e7, {
     needsFirstSeenStamp: !1,
     showNewBadge: !1
    }))
   }, [e, t, r, s, n, o, u])
  }({
   isDesktop: e,
   isDesktopReady: t,
   isLoggedIn: s,
   isLoginReady: n
  });
  let {
   data: r,
   status: o
  } = (0, h.f)({
   ...eH({
    enabled: s
   }),
   staleTime: m.I,
   refetchOnWindowFocus: !0
  }), u = r?.workspace, d = u?.settings?.disable_manual_recording ?? "recording_allowed", l = u?.settings?.desktop_auto_record ?? "desktop_auto_record_allowed", c = "success" === o ? u?.settings?.desktop_slide_capture ?? !0 : void 0;
  (0, i.useEffect)(() => {
   e && t && ((0, w.w)("setManualRecordingPolicy", d), (0, w.w)("setAutoRecordPolicy", l), void 0 !== c && (0, w.w)("setSlideCapturePolicy", c))
  }, [e, t, d, l, c]);
  let f = u?.settings?.desktop_recording_message ?? !1,
   p = u?.settings?.desktop_recording_message_text ?? "I am using Otter to record this meeting",
   g = u?.settings?.desktop_recording_message_enforced ?? !1;
  return (0, i.useEffect)(() => {
   e && t && (0, w.w)("setRecordingMessagePolicy", {
    enabled: f,
    text: p,
    enforced: g
   })
  }, [e, t, f, p, g]), {
   getDesktopVersionThreshold: (0, i.useCallback)(async () => {
    try {
     let e, t = await (0, k.j)(b.x.DESKTOP_VERSION_THRESHOLD, {
      logDynamicConfig: !0
     });
     t && (e = Number(t.numVersions)), (0, w.w)("setDesktopVersionThreshold", e)
    } catch (e) {}
   }, [])
  }
 }
 e.s(["f", 0, function() {
  let e = (0, F.d)();
  (0, i.useEffect)(() => (0, w.h)("onNetworkResumed", () => {
   e.refetchQueries({
    predicate: e => "error" === e.state.status
   }, {
    cancelRefetch: !1
   })
  }) ?? void 0, [e])
 }], 100964);
 var ta = e.i(642112);
 let to = (0, Z.$)("desktop.native-notification");
 e.s(["f", 0, function(e, t) {
  if (!e || "object" != typeof e || !("type" in e) || "desktop_notification" !== e.type || !(0, ta.y)() || !Number.isSafeInteger(t) || t <= 0 || !("status" in e) || "OK" !== e.status || !("message" in e)) return;
  let s = e.message;
  if (!s || "object" != typeof s || "string" != typeof s.notification_id || "string" != typeof s.title || "string" != typeof s.body || void 0 !== s.url && "string" != typeof s.url) return;
  let n = {
   notification_id: s.notification_id,
   title: s.title,
   body: s.body,
   ..."string" == typeof s.url ? {
    url: s.url
   } : {}
  };
  try {
   let e = (0, w.h)("showNativeNotification", {
    accountId: t,
    notification: n
   });
   e?.catch(() => {
    to.warn({
     eventName: "DesktopNotification_BridgeRejected"
    })
   })
  } catch {
   to.warn({
    eventName: "DesktopNotification_BridgeThrew"
   })
  }
 }], 888266);
 var tu = e.i(972065);
 let td = JSON.stringify({
   action: "ping"
  }),
  tl = .5 + Math.random() / 2,
  tc = (e, t = {}, s, n = !1) => {
   let [r, a] = (0, i.useState)(null), o = !1 !== s, u = (0, i.useRef)(Date.now());
   (0, i.useEffect)(() => {
    o && (u.current = Date.now())
   }, [e, o]);
   let {
    sendMessage: d,
    sendJsonMessage: l,
    lastMessage: c,
    lastJsonMessage: f,
    readyState: p,
    getWebSocket: g
   } = (0, tu.default)(e, {
    ...t,
    share: !0,
    retryOnError: !1,
    onOpen: e => {
     u.current = Date.now(), t.onOpen?.(e)
    },
    onMessage: e => {
     u.current = Date.now(), t.onMessage?.(e)
    },
    onError: e => {
     a(e)
    },
    shouldReconnect: e => t.shouldReconnect ? t.shouldReconnect(e) : !e.wasClean || (n ? o : Date.now() - u.current >= 9e4),
    reconnectAttempts: 1 / 0,
    reconnectInterval: e => Math.min(1e3 * 2 ** e, 6e4) * tl,
    ...!n && {
     heartbeat: {
      message: td,
      returnMessage: '{"status": "OK", "type": "pong"}',
      interval: 25e3,
      timeout: 9e4
     }
    }
   }, o);
   return {
    sendMessage: d,
    sendJsonMessage: l,
    lastMessage: c,
    lastJsonMessage: f,
    readyState: p,
    getWebSocket: g,
    error: r
   }
  };
 e.s(["f", 0, tc], 992996), e.s(["f", 0, function({
  isLoggedIn: e,
  onSessionMessage: t,
  reconnectOnCleanClose: s = !1
 }) {
  let n = (0, i.useRef)(t);
  n.current = t;
  let r = (0, G.f)(),
   a = e0(),
   {
    wsUrl: o
   } = eY(),
   [u, d] = (0, eX.f)({
    queries: [{
     queryKey: r.queryKey,
     queryFn: r.queryFn,
     enabled: e
    }, {
     queryKey: a.queryKey,
     queryFn: a.queryFn,
     enabled: e
    }]
   }),
   l = u.data?.userid,
   c = d.data?.token,
   f = (0, i.useMemo)(() => {
    if (!o || !e || null == l || null == c) return null;
    let t = new URL(`${o}/session_update`);
    return t.searchParams.set("token", c), t.searchParams.set("userid", l.toString()), t.toString()
   }, [o, e, l, c]),
   p = (0, i.useMemo)(() => ({
    url: f,
    active: !0
   }), [f]),
   g = (0, i.useRef)(p);
  g.current = p, (0, i.useEffect)(() => (p.active = !0, () => {
   p.active = !1
  }), [p]);
  let {
   lastJsonMessage: h,
   readyState: _
  } = tc(f, (0, i.useMemo)(() => ({
   ...s ? {
    shouldReconnect: t => {
     let s = 1008 === t.code || t.code >= 4401 && t.code <= 4408;
     return e && p.active && g.current === p && !s
    }
   } : {},
   onMessage: t => {
    let s;
    try {
     s = JSON.parse(t.data)
    } catch {
     return
    }
    let r = t.currentTarget ?? t.target,
     i = n.current;
    if (p.active && g.current === p && e && p.url && null != l && i && (!r || !("url" in r) || r.url === p.url)) try {
     i(s, l)
    } catch {}
   }
  }), [p, e, l, s])), y = (0, i.useRef)(void 0), m = (0, i.useRef)(f);
  m.current !== f && (m.current = f, y.current = void 0);
  let v = h?.type === "pong";
  v || null == h || (y.current = h);
  let w = v ? y.current : h;
  return e && null != l && null != c ? {
   data: w,
   isLoading: !1,
   readyState: _
  } : {
   data: void 0,
   isLoading: !0,
   readyState: _
  }
 }], 22572)
}, 402576, e => {
 "use strict";
 e.s(["f", 0, {
  APPEARANCE: "desktopAppearance",
  RECORDING_AUDIO_INPUT_DEVICE_API_CONTROL: "recordingAudioInputDeviceAPIControl",
  RSID_SPEAKER_DIARIZATION: "rsidSpeakerDiarization",
  NEW_ONBOARDING: "desktopNewOnboarding",
  PERSISTS_MUTE_ACROSS_PAUSE: "persistsMuteAcrossPause",
  SLIDE_CAPTURE_LIVE_PREVIEW: "slideCaptureLivePreview",
  DESKTOP_SETTING_PROMO: "desktopSettingPromo"
 }])
}, 706816, 247457, 726658, e => {
 "use strict";
 e.s(["y", () => e0, "z", () => e1, "L", () => e2], 706816);
 var t = e.i(888009),
  s = e.i(832531),
  n = e.i(824504),
  r = e.i(146524),
  i = e.i(578835),
  a = e.i(376217),
  o = e.i(373101),
  u = e.i(224565),
  d = e.i(161052),
  l = e.i(239192),
  c = e.i(324260),
  f = e.i(741354),
  p = e.i(805696),
  g = e.i(348667),
  h = e.i(562975),
  _ = e.i(540391),
  y = e.i(749517),
  m = e.i(907198),
  v = e.i(568629),
  w = e.i(100964),
  b = e.i(888266),
  S = e.i(22572),
  k = e.i(20902),
  E = e.i(349694),
  A = e.i(118833),
  R = e.i(642112),
  q = e.i(941796),
  O = e.i(437201),
  T = e.i(973577),
  U = e.i(925791),
  C = e.i(681022);
 async function D(e) {
  if (!(0, R.y)()) return !0;
  let t = await (0, q.W)();
  return !(t && O.default.gte(t, "1.3.1")) || !1 !== await (0, q.w)("confirmLogoutDuringRecording") && (e && await new Promise(e => setTimeout(e, 2 * C.d)), !0)
 }
 async function I(e, t, s) {
  await D(t) && (s.set(T.f, {
   show: !1,
   shareType: null
  }), (0, U.p)(), await (0, q.w)("setWasManualLogout", !0), e())
 }
 e.s(["k", 0, D, "f", 0, I], 247457);
 var M = e.i(349455);

 function L({
  isLoggedIn: e,
  onSessionMessage: t
 }) {
  let s = (0, a.d)(),
   {
    data: n
   } = (0, S.f)({
    isLoggedIn: e,
    onSessionMessage: (e, s) => {
     (0, b.f)(e, s), t?.(e)
    }
   });
  return (0, r.useEffect)(() => {
   n && "virtual_assistant" === n.type && (0, M.S)(n, s)
  }, [n, s]), null
 }

 function P({
  children: e,
  ...s
 }) {
  let [n, i] = (0, r.useState)(!1), [a, o] = (0, r.useState)(!1);
  return (0, r.useEffect)(() => {
   (0, R.y)() && i(!0)
  }, []), (0, t.jsxs)(t.Fragment, {
   children: [n && (0, t.jsx)(j, {
    ...s,
    isOnboardingDecided: a
   }), n ? (0, t.jsx)(d.f, {
    onDecisionResolved: () => o(!0),
    children: e
   }) : e]
  })
 }

 function j({
  onLogout: e,
  onPauseAudio: i,
  onRequestRecordingConfirmation: a,
  feVersion: d,
  isOnboardingDecided: b
 }) {
  let [S, O] = (0, r.useState)(!1), [T, U] = (0, r.useState)(!1), C = (0, r.useRef)(!1), {
   isDesktop: D,
   isDesktopReady: M,
   isRecording: P
  } = e1(), {
   data: x
  } = (0, s.f)((0, k.f)()), N = x?.["logged-in"] === !0, {
   data: F
  } = (0, s.f)({
   ...(0, E.f)(),
   enabled: N
  }), K = F?.userid ?? null;
  (0, p.f)({
   userId: K,
   isRecording: P
  });
  let {
   isAskOtterEnabled: $,
   onSessionMessage: Q
  } = (0, u.f)({
   isLoggedIn: N,
   userId: K
  });
  (0, m.f)({
   ipcHandlersReady: S
  }), (0, w.f)();
  let {
   handleAutoSignIn: z,
   handleNavigateToSettings: W
  } = (0, _.f)(), {
   getDesktopSettings: V,
   updateDesktopSettings: B
  } = (0, g.f)({
   userId: K,
   isDesktop: D
  }), {
   updateDesktopTutorial: J
  } = (0, h.f)(), {
   getDesktopVersionThreshold: G
  } = (0, v.f)({
   isDesktop: D,
   isDesktopReady: M,
   isLoggedIn: N,
   isLoginReady: void 0 !== x
  }), {
   handleCalendarSync: H,
   handleGetCurrentCalendarMeetings: X
  } = (0, f.f)(), Z = (0, n.f)(), Y = (0, n.F)(o.f), {
   setupElectronHandlers: ee
  } = (0, y.f)({
   handleAutoSignIn: z,
   handleNavigateToSettings: W,
   getDesktopSettings: V,
   updateDesktopSettings: B,
   updateDesktopTutorial: J,
   handleCalendarSync: H,
   handleGetCurrentCalendarMeetings: X,
   handleLogout: () => I(e, P, Z),
   handlePauseAudio: i,
   handleRequestRecordingConfirmation: a,
   isLoggedIn: N,
   isAskOtterEnabled: $
  });
  return (0, r.useEffect)(() => {
   ee(), O(!0), (0, q.T)(d), (0, R.T)(), (0, c.K)(), (0, c.e)(), (0, c.t)(), Promise.all([G(), (0, l.d)(), Promise.race([(0, A.I)(), new Promise(e => setTimeout(e, 3e3))]).catch(() => void 0)]).finally(() => {
    U(!0)
   });
   let e = (0, q.h)("getDesktopCapabilities");
   e && Y(e)
  }, [ee, G, d, Y]), (0, r.useEffect)(() => {
   T && b && (C.current || (C.current = !0, (0, q.b)()))
  }, [T, b]), (0, t.jsx)(L, {
   isLoggedIn: N,
   ...Q ? {
    onSessionMessage: Q
   } : {}
  })
 }
 var x = e.i(304123),
  N = e.i(472293),
  F = e.i(899824),
  K = e.i(215435),
  $ = e.i(491482),
  Q = e.i(307211),
  z = e.i(538842);
 let W = ["workspace"];
 var V = e.i(108186);
 let B = new Map;

 function J(e) {
  let t = B.get(e);
  !t && (t = (0, V.N)(`live-assist-auto-tips-enabled-${e}`, !0), B.set(e, t));
  return t
 }
 class G {
  environment;
  edits = new Map;
  disposed = !1;
  constructor(e) {
   this.environment = e
  }
  statuses() {
   return [...this.edits].map(([e, t]) => ({
    id: e,
    status: t.desired
   }))
  }
  submit(e, t) {
   if (this.disposed) return Promise.reject(Error("The recording changed. Reopen Live Assist."));
   let s = this.edits.get(e);
   s || (s = {
    desired: t,
    revision: 0,
    pending: []
   }, this.edits.set(e, s)), s.desired = t;
   let n = ++s.revision,
    r = s.pending,
    i = new Promise((e, t) => r.push({
     revision: n,
     resolve: e,
     reject: t
    }));
   return this.environment.notify(), this.pump(e, s), i
  }
  pump(e, t) {
   if (t.inFlight || this.disposed) return;
   let s = {
    status: t.desired,
    revision: t.revision
   };
   t.inFlight = s, this.environment.send(e, s.status).then(() => {
    this.edits.get(e) === t && t.inFlight === s && (s.timer = setTimeout(() => this.fail(e, t, Error("Objective update was not confirmed. Try again.")), this.environment.confirmationTimeoutMs ?? 3e4))
   }).catch(n => {
    this.edits.get(e) === t && t.inFlight === s && this.fail(e, t, n instanceof Error ? n : Error("Unable to update objective."))
   })
  }
  confirm(e, t) {
   let s = this.edits.get(e),
    n = s?.inFlight;
   if (!s || !n || n.status !== t) return;
   clearTimeout(n.timer);
   let r = s.desired === t ? s.revision : n.revision,
    i = s.pending.filter(e => e.revision <= r);
   for (let t of (s.pending = s.pending.filter(e => e.revision > r), delete s.inFlight, s.pending.length || this.edits.delete(e), i)) t.resolve();
   s.pending.length && this.pump(e, s), this.environment.notify()
  }
  fail(e, t, s) {
   if (this.edits.get(e) === t) {
    for (let n of (clearTimeout(t.inFlight?.timer), this.edits.delete(e), t.pending)) n.reject(s);
    this.environment.notify()
   }
  }
  dispose() {
   for (let [e, t] of(this.disposed = !0, this.edits)) this.fail(e, t, Error("The recording changed. Reopen Live Assist."))
  }
 }

 function H(e, t) {
  return t?.isAdhocRecordingLive != null ? t.isAdhocRecordingLive : "RECORDING" === e.speech_processing_state || "PAUSED" === e.speech_processing_state || "live" === e.live_status || "intermission" === e.live_status
 }

 function X(e) {
  return !e.deleted && !H(e) && "ended" !== e.live_status && "STOPPED" !== e.speech_processing_state && "ALL_DONE" !== e.speech_processing_state
 }

 function Z(e, t) {
  return {
   queryKey: ["desktop-live-assist-speech", e, t],
   enabled: !!e && null != t,
   retry: !1,
   gcTime: 0,
   refetchOnReconnect: !0,
   queryFn: async ({
    signal: t
   }) => {
    let s = (await (0, N.ml)({
     query: {
      otid: e
     },
     signal: t,
     throwOnError: !0
    })).data.speech;
    if (!s || !("live_status" in s)) throw Error("Unable to load live speech status");
    return s
   }
  }
 }

 function Y(e, t = {}) {
  return {
   ...t,
   queryKey: ["live-assist/defaults", e],
   queryFn: async () => (await (0, N.Rh)({
    query: {
     workspace_id: e
    },
    throwOnError: !0
   })).data
  }
 }
 let ee = new WeakMap;
 class et {
  environment;
  state;
  attempted = !1;
  reconnect = !1;
  connectionUuid = crypto.randomUUID();
  constructor(e) {
   this.environment = e
  }
  enabled(e = !1) {
   return !!this.environment.speechOtid && !!this.environment.sessionUuid && this.environment.enabled(e)
  }
  context() {
   return {
    speechOTID: this.environment.speechOtid,
    AgentSessionUUID: this.environment.sessionUuid,
    LiveAssistConnectionUUID: this.connectionUuid,
    ...this.environment.desktopVersion ? {
     desktopVersion: this.environment.desktopVersion
    } : {}
   }
  }
  emit(e) {
   try {
    this.environment.track(e)
   } catch {}
  }
  transition(e, t, s) {
   this.enabled("stopped" === e) && this.state !== e && ("connecting" === e && (this.reconnect = this.attempted, this.attempted = !0), "connected" === e && (this.attempted = !0), ("stopped" !== e || void 0 !== this.state) && (this.state = e, this.emit((0, K.CW)({
    ...this.context(),
    LiveAssistConnectionState: e,
    LiveAssistConnectionReason: t,
    LiveAssistConnectionIntentional: "stopped" === e,
    LiveAssistReconnect: this.reconnect,
    ...void 0 === s ? {} : {
     LiveAssistCloseCode: s
    }
   }))))
  }
  delivered(e) {
   let {
    cards: t
   } = this.environment;
   !this.enabled() || !e || t.has(e) || t.size >= 5e3 || (t.add(e), this.emit((0, K.r7)({
    ...this.context(),
    CardUUID: e,
    LiveAssistTipAction: "delivered"
   })))
  }
 }
 let es = (e, t) => ["live-assist", e, t];

 function en(e, t) {
  if (!e?.objectives) return e;
  let s = new Map(t.map(e => [e.id, e.status])),
   n = e.objectives.objectives,
   r = n.map(e => {
    let t = s.get(e.id);
    return null == t || t === e.status ? e : {
     ...e,
     status: t
    }
   });
  return r.every((e, t) => e === n[t]) ? e : {
   ...e,
   objectives: {
    ...e.objectives,
    objectives: r
   }
  }
 }

 function er(e, t) {
  let s = e.message;
  return !!t && s?.agent_session_uuid === t && (void 0 === e.agent_session_uuid || e.agent_session_uuid === t)
 }

 function ei(e, t) {
  if ("live_assist_response" !== e.type || !e.payload || "object" != typeof e.payload) return null;
  let s = e.payload;
  if ("agent_session_live_card" !== s.type || !s.message || "object" != typeof s.message) return null;
  let n = s.message,
   r = s.agent_session_uuid ?? n.agent_session_uuid;
  if (void 0 !== r && r !== t || "string" != typeof n.uuid || !n.uuid) return null;
  let i = Array.isArray(n.blocks) ? n.blocks.flatMap(e => e && "string" == typeof e.content ? [e.content] : []) : [],
   a = (i.length > 1 ? [i[1], i[0], ...i.slice(2)] : i).join("\n\n") || ("string" == typeof n.text ? n.text : "");
  return a ? {
   uuid: n.uuid,
   ..."boolean" == typeof n.rating ? {
    rating: n.rating
   } : {},
   title: "string" == typeof n.title && n.title ? n.title : "Live Assist tip",
   text: a,
   durationMs: "number" == typeof n.display_msec && Number.isFinite(n.display_msec) && n.display_msec > 0 ? Math.min(n.display_msec, 6e4) : 1e4
  } : null
 }

 function ea() {
  return (0, q.n)()?.supportsStartNotification === !0
 }

 function eo(e, t) {
  let n = (0, a.d)(),
   i = ["desktop-live-assist-start-authorized", t, e],
   {
    data: o
   } = (0, s.f)({
    queryKey: i,
    queryFn: () => !1,
    initialData: !1,
    enabled: !1,
    staleTime: 1 / 0
   });
  return {
   authorized: !0 === o,
   authorize: (0, r.useCallback)(() => n.setQueryData(["desktop-live-assist-start-authorized", t, e], !0), [n, e, t])
  }
 }

 function eu(e, t, s = !0) {
  let n = e?.agent_session;
  if (!n) return e;
  let r = s && !t && ("joining" === n.live_assist_status || "joined" === n.live_assist_status) ? "awaiting_user_start" : t && "awaiting_user_start" === n.live_assist_status ? "joining" : n.live_assist_status;
  return r === n.live_assist_status ? e : {
   ...e,
   agent_session: {
    ...n,
    live_assist_status: r
   }
  }
 }
 e.s(["r", 0, eu, "l", 0, ea, "z", 0, eo], 726658);
 let ed = "desktop_live_assist_popover";
 var el = e.i(992996),
  ec = e.i(769728);
 let ef = new Map,
  ep = new Map,
  eg = new Map;

 function eh(e) {
  for (let t of eg.get(e) ?? []) t()
 }

 function e_(e) {
  ef.delete(e) && eh(e)
 }

 function ey(e, t) {
  if ("CHECKOFF" === t.action) return {
   type: "live_assist",
   payload: {
    action: t.action,
    checkoff: {
     agentSessionUuid: e,
     objectiveId: t.objectiveId,
     status: t.status.toUpperCase(),
     source: "USER"
    }
   }
  };
  let s = t.action.toLowerCase();
  return {
   type: "live_assist",
   payload: {
    action: t.action,
    [s]: {
     agentSessionUuid: e
    }
   }
  }
 }
 class em {
  endOffset;
  index = -1;
  receive(e, t) {
   if ("speech_pieces" !== e.type) return !1;
   let s = e.speech_pieces;
   if (s?.speech_id !== t || !Array.isArray(s.transcript_pieces) || !Number.isSafeInteger(e.index) || e.index <= this.index) return !1;
   this.index = e.index;
   let n = this.endOffset,
    r = !1;
   for (let e of s.transcript_pieces) "number" == typeof e.end_offset && Number.isFinite(e.end_offset) && !(e.end_offset < 0) && (void 0 === n || e.end_offset > n) && (n = e.end_offset, r ||= Array.isArray(e.insertions) && e.insertions.some(e => Array.isArray(e.pieces) && e.pieces.some(e => "string" == typeof e.t && !!e.t.trim())));
   let i = void 0 !== this.endOffset && void 0 !== n && n > this.endOffset;
   return this.endOffset = n, i && r
  }
 }
 let ev = e => `live-assist-continuation-token-${e}`,
  ew = ["live-assist/user-settings"];
 async function eb(e) {
  return (await N.OI.get({
   url: "/live_assist/settings/user",
   signal: e,
   throwOnError: !0
  })).data
 }
 async function eS(e, t) {
  return (await N.OI.patch({
   url: "/live_assist/settings/user",
   body: {
    live_assist_auto_start: e
   },
   headers: {
    "Content-Type": "application/json"
   },
   signal: t,
   throwOnError: !0
  })).data
 }

 function ek({
  target: e,
  generation: t,
  userId: i,
  desktopRecordingOtid: o,
  startAuthorized: u = !1
 }) {
  var d;
  let l, f, p, g, h = (0, q.n)(),
   _ = ea(),
   y = (0, a.d)(),
   {
    desktopVersion: m
   } = e1(),
   {
    sessionServerWsUrl: v
   } = (0, Q.p)(),
   w = (0, c.f)("sales_coach_experiment"),
   b = (0, c.J)(),
   [S, k] = (0, r.useState)(),
   E = (d = () => {
    let e = eI.data?.notification_settings?.desktop_live_assist_notifications ?? eI.data?.user_settings?.desktop_live_assist_notifications;
    !1 === e || I.signal.aborted || k({
     userId: i,
     event: (0, K.Pu)({
      ...m ? {
       desktopVersion: m
      } : {},
      LiveAssistSetting: "desktop_enabled",
      LiveAssistSettingSource: "onboarding",
      ...null == e ? {} : {
       LiveAssistPreviousValue: String(e)
      },
      LiveAssistNewValue: "false"
     })
    })
   }, l = (0, a.d)(), f = ["desktop-live-assist-onboarding", i], p = (0, s.f)({
    queryKey: f,
    queryFn: async ({
     signal: e
    }) => (await (0, N.LF)({
     query: {
      appid: "otter-web"
     },
     signal: e,
     throwOnError: !0
    })).data,
    staleTime: 6e4
   }), g = p.data?.tutorials?.find(e => e.name === ed), {
    status: p.isPending || p.isError ? "loading" : g ? g.completed ? "complete" : "new" : "unavailable",
    complete: async (e, t) => {
     if (!g) throw Error("The desktop tutorial is not available yet.");
     if (!t) {
      await (0, N.bP)({
       path: {
        setting_name: "desktop_live_assist_notifications"
       },
       body: {
        setting_value_bool: !1
       },
       signal: e,
       throwOnError: !0
      });
      try {
       d?.()
      } catch {}
      await l.invalidateQueries({
       queryKey: ["desktop/settings"]
      })
     }
     await (0, N.tM)({
      body: {
       name: ed,
       appid: "otter-web",
       completed: !0,
       can_prompt: !1
      },
      signal: e,
      throwOnError: !0
     }), l.setQueryData(f, {
      ...p.data,
      tutorials: p.data?.tutorials?.map(e => e.name === ed ? {
       ...e,
       completed: !0,
       can_prompt: !1
      } : e)
     })
    }
   }),
   A = (0, n.f)(),
   {
    workspace: R
   } = function({
    enabled: e
   } = {}) {
    let {
     data: t,
     isLoading: n,
     isError: r,
     error: i
    } = (0, s.f)(function({
     enabled: e
    } = {}) {
     return {
      queryKey: W,
      queryFn: async () => {
       let e = await (0, N.GJ)({
        query: {}
       });
       if (!e.error) return e.data;
       if (e.response?.status === 404) return null;
       throw e.error
      },
      staleTime: C.H,
      ...null != e && {
       enabled: e
      },
      retry: 3
     }
    }(null != e ? {
     enabled: e
    } : {})), a = t?.workspace ?? null;
    return {
     workspace: a,
     adminStatus: t ? {
      isSuperuser: t.is_superuser ?? null,
      isAdmin: t.is_admin ?? null
     } : null,
     isLoading: n,
     isError: r,
     error: i,
     hasWorkspace: n ? null : !!a
    }
   }(),
   O = (0, c.f)("live_assist_multi_agent") && !!v,
   T = (0, c.f)("agent_builder_link"),
   [U, D] = (0, r.useState)(),
   I = (0, r.useMemo)(() => new AbortController, []),
   M = (0, r.useRef)(!1);
  (0, r.useEffect)(() => (M.current = !0, () => {
   M.current = !1, queueMicrotask(() => {
    M.current || I.abort()
   })
  }), [I]), (0, r.useEffect)(() => {
   if (S) {
    if (S.userId !== i || I.signal.aborted) return void k(void 0);
    if (!b && (k(void 0), w)) try {
     (0, F.z)(S.event)
    } catch {}
   }
  }, [S, b, w, i, I]);
  let L = e.otid,
   P = eo(L, i);
  (0, r.useEffect)(() => {
   u && P.authorize()
  }, [u, P.authorize]);
  let j = u || P.authorized,
   [x, V] = (0, r.useState)(),
   B = (0, s.f)(Z(L, i)),
   X = B.data ?? e,
   eg = x ?? X.agent_session?.uuid ?? "",
   eE = es(L, eg),
   eA = (0, r.useMemo)(() => ({
    otid: L,
    sessionUuid: eg,
    generation: t,
    userId: i
   }), [L, eg, t, i]),
   eR = (0, r.useRef)(eA);
  eR.current = eA;
  let eq = !X.deleted && H(X, o === L ? {
    isAdhocRecordingLive: !0
   } : void 0),
   eO = eq && (O || X.owner?.id === i),
   eT = (0, s.f)({
    queryKey: eE,
    queryFn: async ({
     signal: e
    }) => (await (0, N.Zr)({
     path: {
      speech_otid: L
     },
     query: {
      agent_session_uuid: eg
     },
     signal: e,
     throwOnError: !0
    })).data,
    enabled: eq && eO && !!eg,
    staleTime: 1 / 0,
    refetchOnWindowFocus: !1,
    refetchOnReconnect: !1,
    retry: 1
   }),
   eU = eT.data?.agent_session?.live_assist_status,
   eC = function({
    sessionUuid: e,
    joining: t,
    reconcile: s
   }) {
    let n = (0, r.useRef)(s);
    n.current = s;
    let [i, a] = (0, r.useState)(null);
    return (0, r.useEffect)(() => {
     if (a(null), !t || !e) return;
     let s = !1,
      r = setTimeout(async () => {
       a(e);
       let t = !1;
       try {
        t = await n.current()
       } catch {}!s && t && a(null)
      }, 301e3);
     return () => {
      s = !0, clearTimeout(r)
     }
    }, [t, e]), t && i === e
   }({
    sessionUuid: eg,
    joining: eq && eO && (!_ || j || U === eg) && ("joining" === eU || "awaiting_user_start" === eU && (j || U === eg)),
    reconcile: async () => {
     let e = await eT.refetch(),
      t = e.data?.agent_session?.live_assist_status;
     return !e.isError && ("joined" === t || "failed" === t)
    }
   }),
   eD = (0, s.f)({
    queryKey: ew,
    queryFn: ({
     signal: e
    }) => eb(e),
    staleTime: 6e4
   }),
   eI = (0, s.f)((0, z.f)(i)),
   eM = (0, s.f)(function(e = {}, t = "") {
    return {
     ...e,
     queryKey: t ? ["sales-coach/agents", t] : ["sales-coach/agents"],
     queryFn: async () => {
      let e = [],
       t = 1,
       s = !0;
      for (; s;) {
       let n = await (0, N.f5)({
        query: {
         agent_type: "sales_coach",
         page_number: String(t),
         page_size: "100"
        },
        throwOnError: !0
       });
       e.push(...n.data.agents), s = n.data.pagination.has_next, t = n.data.pagination.page_number + 1
      }
      return e
     }
    }
   }({
    enabled: !!R
   }, String(R?.id ?? ""))),
   eL = (0, s.f)(Y(String(R?.id ?? ""), {
    enabled: !!R
   })),
   [eP, ej] = (0, r.useState)(null),
   ex = (0, n.y)(J(L), {
    store: A
   }),
   eN = (0, r.useRef)(null),
   [, eF] = (0, r.useReducer)(e => e + 1, 0),
   eK = (0, r.useRef)(null),
   e$ = (0, r.useRef)(null),
   eQ = (0, r.useMemo)(() => {
    let e = new G({
     notify: () => {
      M.current && eF()
     },
     send: async (t, s) => {
      if (e$.current !== e || !eK.current) throw Error("The recording changed. Reopen Live Assist.");
      await eK.current(t, s)
     }
    });
    return e
   }, [eg]);
  e$.current = eQ, (0, r.useEffect)(() => () => {
   queueMicrotask(() => {
    M.current && e$.current === eQ || eQ.dispose()
   })
  }, [eQ]);
  let ez = (0, r.useMemo)(() => ({
    otid: L,
    sessionUuid: eg,
    generation: t,
    userId: i
   }), [L, eg, t, i]),
   eW = (0, r.useRef)({
    session: ez,
    enabled: !1,
    desktopVersion: m
   });
  eW.current = {
   session: ez,
   enabled: w && !b,
   desktopVersion: m
  };
  let eV = function({
   observations: e,
   speech: t,
   sessionUuid: n,
   userId: i,
   canControl: o,
   shouldConnectSession: u,
   autoTipsEnabled: d = !0,
   signal: l,
   onEvent: c,
   onRefresh: f,
   onTranscriptActivity: p
  }) {
   let g = (0, a.d)(),
    {
     sessionServerWsUrl: h
    } = (0, Q.p)(),
    _ = (0, r.useRef)({
     onEvent: c,
     onRefresh: f,
     onTranscriptActivity: p
    });
   _.current = {
    onEvent: c,
    onRefresh: f,
    onTranscriptActivity: p
   };
   let y = t?.otid ?? "",
    m = t?.speech_id,
    v = (0, r.useMemo)(() => new em, [m]),
    w = !!h && o && u && !l.aborted && !!n && !!m,
    b = ["live-assist-session-token", y, n],
    S = (0, s.f)({
     queryKey: b,
     queryFn: async ({
      signal: e
     }) => (await (0, N.kP)({
      path: {
       speech_otid: y
      },
      query: {
       agent_session_uuid: n
      },
      signal: e,
      throwOnError: !0
     })).data.token,
     enabled: w,
     staleTime: 144e5,
     refetchOnWindowFocus: !1
    }),
    k = S.data,
    E = (0, r.useMemo)(() => {
     if (!h || !w || !k) return null;
     let e = new URL(h);
     return e.searchParams.set("userid", String(i)), e.searchParams.set("token", k), e.toString()
    }, [h, w, k, i]),
    A = (0, r.useRef)(n);
   A.current = n;
   let R = (0, r.useMemo)(() => ({
     otid: y,
     userId: i,
     sessionUuid: n,
     sessionUrl: E
    }), [y, i, n, E]),
    q = (0, r.useRef)(R);
   q.current = R;
   let O = () => q.current === R && !l.aborted,
    T = (t, s = !1) => {
     let r;
     if (l.aborted || s && A.current !== n) return;
     try {
      r = JSON.parse(t.data)
     } catch {
      return
     }
     if (!r || "object" != typeof r) return;
     !s && m && v.receive(r, m) && _.current.onTranscriptActivity?.();
     let i = "live_assist_response" === r.type ? r.payload : r;
     if ((!s || "live_assist_response" === r.type && i && ["agent_session_joined", "agent_session_live_card", "agent_session_objectives", "agent_session_agent_switched"].includes(i.type ?? "") && i.message && "object" == typeof i.message) && (!s || i?.type !== "agent_session_joined" || "OK" === i.status && "update" === i.action && er(i, n) && "joined" === i.message.live_assist_status)) {
      var a;
      let t;
      if (i?.type === "agent_session_agent_switched" && "string" == typeof i.agent_session_uuid && (a = i.agent_session_uuid, t = ef.get(y), t?.targetSessionUuid === a ? t.resolve() : ep.set(y, {
        sessionUuid: a,
        confirmedAt: Date.now()
       })), "string" == typeof r.continuation_token && n && (0, ec.O)(ev(n), r.continuation_token), s && O()) {
       let t = ei(r, n),
        s = i?.message?.agent_session_uuid;
       t && (void 0 === s || s === n) && e?.delivered(t.uuid)
      }
      _.current.onEvent(r, s), ("event_status" === r.type || "speech_id" === r.type) && _.current.onRefresh()
     }
    },
    U = (0, r.useRef)(!1),
    C = (0, r.useRef)(null),
    D = (0, el.f)(E, {
     disableJson: !0,
     filter: () => !1,
     onMessage: e => T(e, !0),
     onOpen: () => {
      O() && e?.transition("connected", "socket_opened"), U.current = !0, C.current = null, _.current.onRefresh()
     },
     onClose: t => {
      O() && w && e?.transition("disconnected", "socket_closed", t.code), C.current = null, w && U.current && !l.aborted && g.invalidateQueries({
       queryKey: b
      })
     }
    }, !!E, !0),
    I = e?.enabled() === !0;
   (0, r.useEffect)(() => {
    w && I && (S.isError ? e?.transition("unavailable", "credentials_failed") : 1 === D.readyState ? e?.transition("connected", "socket_opened") : 3 !== D.readyState && e?.transition("connecting", "connection_attempt"))
   }, [w, I, S.isError, D.readyState, e]);
   let M = (0, r.useRef)(void 0);
   (0, r.useEffect)(() => {
    if (w) return M.current = e, q.current = R, () => {
     q.current = null, M.current = void 0, queueMicrotask(() => {
      M.current !== e && e?.transition("stopped", "observer_stopped")
     })
    }
   }, [w, e, R]),
   function({
    speech: e,
    userId: t,
    enabled: s,
    onMessage: n,
    onRefresh: i
   }) {
    let {
     wsUrl: a
    } = (0, Q.p)(), o = (0, r.useMemo)(() => {
     let n = e?.pubsub_jwt ?? e?.pubsub_jwt_persistent;
     if (!a || !s || !n || !e?.speech_id) return null;
     let r = new URL(`${a}/speech_update`);
     return r.searchParams.set("token", n), r.searchParams.set("speech_id", e.speech_id), r.searchParams.set("userid", String(t)), e.pubsub_v2_index && r.searchParams.set("index", String(e.pubsub_v2_index)), r.toString()
    }, [a, s, e?.pubsub_jwt, e?.pubsub_jwt_persistent, e?.speech_id, t]);
    (0, el.f)(o, {
     disableJson: !0,
     filter: () => !1,
     onMessage: n,
     onOpen: i
    }, !!o)
   }({
    speech: t,
    userId: i,
    enabled: o && !l.aborted,
    onMessage: T,
    onRefresh: () => _.current.onRefresh()
   }), (0, r.useEffect)(() => {
    U.current = !1
   }, [n]), (0, r.useEffect)(() => {
    !o && n && localStorage.removeItem(ev(n))
   }, [o, n]), (0, r.useEffect)(() => {
    if (!E || 1 !== D.readyState || !k || !m) {
     C.current = null;
     return
    }
    let e = `${n}:${k}`;
    if (C.current === e) return;
    let t = (0, ec.k)(ev(n));
    D.sendJsonMessage({
     type: "live_assist",
     payload: {
      action: "SETUP",
      setup: {
       agentSessionUuid: n,
       speechId: m,
       token: k,
       ...t ? {
        continuationToken: t
       } : {}
      }
     }
    }, !1), d || D.sendJsonMessage(ey(n, {
     action: "DISABLE"
    }), !1), C.current = e
   }, [d, E, D.readyState, D.sendJsonMessage, k, m, n]);
   let L = E && 1 === D.readyState ? e => {
    if (C.current !== `${n}:${k}` || l.aborted) throw Error("Live Assist is reconnecting. Try again shortly.");
    D.sendJsonMessage(ey(n, e), !1)
   } : null;
   return {
    action: function({
     otid: e,
     userId: t,
     sessionUuid: s,
     canControl: n,
     signal: r,
     queryClient: i,
     sendSessionAction: a
    }) {
     return async function(o) {
      let u;
      if (!n || r.aborted) throw Error("This recording is no longer available for Live Assist.");
      if ("start" === o.type) {
       if (!o.agentUuid) {
        if (!s) throw Error("Choose a coach before starting Live Assist.");
        return s
       }
       let n = await (0, N.sq)({
        path: {
         speech_otid: e
        },
        body: {
         agent_uuid: o.agentUuid
        },
        signal: r
       });
       if (n.response?.status === 409) {
        if ("OK" !== (await (0, N.Am)({
          path: {
           speech_otid: e
          },
          body: {
           agent_uuid: o.agentUuid
          },
          signal: r,
          throwOnError: !0
         })).data.status) throw Error("Unable to switch coaches.");
        let s = (await (0, N.ml)({
         query: {
          otid: e
         },
         signal: r,
         throwOnError: !0
        })).data.speech;
        if (!s || !("agent_session" in s) || !s.agent_session?.uuid) throw Error("Live Assist response is missing session.");
        return i.setQueryData(Z(e, t).queryKey, s), s.agent_session.uuid
       }
       if (n.error) throw Error("Unable to create Live Assist.");
       let a = n.data,
        u = a?.agent_session,
        d = u?.uuid ?? a?.agent_session_uuid;
       if (!d) throw Error("Live Assist response is missing session.");
       let l = Z(e, t).queryKey;
       return u ? (await i.cancelQueries({
        queryKey: l
       }), i.setQueryData(l, e => e ? {
        ...e,
        agent_session: u
       } : e)) : await i.invalidateQueries({
        queryKey: l
       }), d
      }
      if ("select-coach" === o.type) {
       let t = await (0, N.Am)({
        path: {
         speech_otid: e
        },
        body: {
         agent_uuid: o.agentUuid
        },
        signal: r,
        throwOnError: !0
       });
       if ("OK" !== t.data.status) throw Error("Unable to switch coaches.");
       let s = t.data.agent_session_uuid;
       if (!s) throw Error("Coach switch returned no session.");
       return await new Promise((t, n) => {
        let i = () => n(Error("Recording changed during coach switch."));
        r.addEventListener("abort", i, {
         once: !0
        }), (function(e, t) {
         let s = ep.get(e);
         if (s?.sessionUuid === t && Date.now() - s.confirmedAt <= 1e4) return ep.delete(e), Promise.resolve();
         let n = ef.get(e);
         return n && n.resolve(), new Promise((s, n) => {
          let r = setTimeout(() => {
           e_(e), n(Error("Timed out waiting for agent hot-swap confirmation"))
          }, 6e4);
          ef.set(e, {
           targetSessionUuid: t,
           timeout: r,
           resolve: () => {
            clearTimeout(r), e_(e), s()
           },
           reject: n
          }), eh(e)
         })
        })(e, s).then(t, n).finally(() => r.removeEventListener("abort", i)), r.aborted && i()
       }), s
      }
      if ("checkoff" === o.type) u = {
       action: "CHECKOFF",
       objectiveId: o.objectiveId,
       status: o.complete ? "complete" : "incomplete"
      };
      else if ("generate-tip" === o.type) u = {
       action: "GENERATE"
      };
      else if ("set-auto-tips" === o.type) u = {
       action: o.enabled ? "ENABLE" : "DISABLE"
      };
      else throw Error("Unsupported session action.");
      if (!a || !s) throw Error("Live Assist is reconnecting. Try again shortly.");
      a(u)
     }
    }({
     otid: y,
     userId: i,
     sessionUuid: n,
     canControl: o,
     signal: l,
     queryClient: g,
     sendSessionAction: L
    }),
    connection: !h || S.isError ? "unavailable" : E && 1 === D.readyState ? "connected" : "connecting"
   }
  }({
   observations: (0, r.useMemo)(() => {
    var e;
    let t;
    return new et({
     speechOtid: L,
     sessionUuid: eg,
     get desktopVersion() {
      return eW.current.desktopVersion ?? void 0
     },
     enabled: e => eW.current.enabled && (eW.current.session === ez || !!e && eW.current.session.userId === i),
     track: F.z,
     cards: (e = `${i}:${L}:${eg}`, t = ee.get(y), t?.identity !== e && (t = {
      identity: e,
      cards: new Set
     }, ee.set(y, t)), t.cards)
    })
   }, [ez, L, eg, i, y]),
   speech: X,
   sessionUuid: eg,
   userId: i,
   canControl: eO && !b,
   autoTipsEnabled: ex,
   shouldConnectSession: !!eT.data && (_ ? j || U === eg : eT.data.agent_session?.live_assist_status !== "awaiting_user_start" || U === eg),
   signal: I.signal,
   onRefresh: () => {
    !I.signal.aborted && eN.current !== eg && eg && eT.refetch()
   },
   onTranscriptActivity: () => {
    eq && eO && !I.signal.aborted && h?.send({
     type: "transcript-activity",
     generation: t,
     speechOtid: L
    })
   },
   onEvent: (e, s) => {
    if (I.signal.aborted) return;
    let n = "live_assist_response" === e.type ? e.payload : e,
     r = s ? ei(e, eg) : null;
    r && eq && eO && !eN.current && eT.data?.agent_session?.live_assist_status === "joined" && h?.send({
     type: "tip",
     generation: t,
     speechOtid: L,
     agentSessionUuid: eg,
     tip: r
    });
    let a = () => {
     I.signal.aborted || y.setQueryData(eE, t => t ? function(e, t) {
      let s = "live_assist_response" === t.type ? t.payload : t;
      if (!s || !s.message || "object" != typeof s.message) return e;
      let n = s.message,
       r = "string" == typeof s.agent_session_uuid ? s.agent_session_uuid : n.agent_session_uuid;
      if ("agent_session_agent_switched" !== s.type && r && r !== e.agent_session?.uuid) return e;
      if ("agent_session_live_card" === s.type && "string" == typeof n.uuid) {
       let t = e.live_cards ?? [];
       return t.some(e => e.uuid === n.uuid) ? e : {
        ...e,
        live_cards: [...t, n]
       }
      }
      return "agent_session_objectives" === s.type && Array.isArray(n.objectives) ? en(e, n.objectives) ?? e : "agent_session_joined" === s.type && e.agent_session ? {
       ...e,
       agent_session: {
        ...e.agent_session,
        live_assist_status: n.live_assist_status ?? "joined"
       }
      } : "agent_session_agent_switched" === s.type && "string" == typeof r && e.agent_session && "string" == typeof n.agent_uuid && Array.isArray(n.objectives) ? {
       ...e,
       agent_session: {
        ...e.agent_session,
        uuid: r,
        agent_uuid: n.agent_uuid,
        agent_name: String(n.agent_name ?? ""),
        live_assist_status: "joining"
       },
       objectives: {
        objectives: n.objectives,
        version_id: Number(n.version_id ?? 0)
       },
       live_cards: []
      } : e
     }(t, e) : t)
    };
    if (n?.type === "agent_session_joined") {
     if (!M.current || eR.current !== eA || !er(n, eg)) return;
     y.cancelQueries({
      queryKey: eE,
      exact: !0
     }).then(() => {
      M.current && eR.current === eA && a()
     })
    } else a();
    if (n?.type === "agent_session_objectives") {
     let t = "live_assist_response" === e.type ? e.payload : e,
      s = t.agent_session_uuid ?? t.message?.agent_session_uuid;
     if (!s || s === eg)
      for (let e of t.message?.objectives ?? []) eQ.confirm(e.id, e.status)
    }
    if (n?.type === "agent_session_agent_switched" && n.agent_session_uuid) {
     let e = n.agent_session_uuid,
      t = y.getQueryData(eE);
     t && y.setQueryData(es(L, e), t), V(e), y.setQueryData(Z(L, i).queryKey, t => t?.agent_session ? {
      ...t,
      agent_session: {
       ...t.agent_session,
       uuid: e
      }
     } : t), B.refetch()
    }
   }
  });
  eK.current = async (e, t) => {
   await y.cancelQueries({
    queryKey: eE
   }), await eV.action({
    type: "checkoff",
    objectiveId: e,
    complete: "complete" === t
   })
  };
  let eB = (0, r.useRef)(!1),
   eJ = (0, $.f)({
    mutationFn: async e => {
     let t = e.request;
     if (t.speechOtid !== L || t.agentSessionUuid !== (eg || void 0) || I.signal.aborted) throw Error("The recording changed. Reopen Live Assist.");
     let s = t.action,
      n = I.signal;
     if ("finish-onboarding" === s.type) await E.complete(n, s.enabled);
     else if ("rate-tip" === s.type) await (0, N.mM)({
      path: {
       speech_otid: L
      },
      body: {
       element_type: "agent_session_live_card",
       element_uuid: s.tipUuid,
       ...null === s.rating ? {} : {
        rating: s.rating
       }
      },
      signal: n,
      throwOnError: !0
     }), y.setQueryData(eE, e => e && {
      ...e,
      live_cards: e.live_cards?.map(e => e.uuid === s.tipUuid ? {
       ...e,
       rating: s.rating
      } : e) ?? null
     });
     else if ("set-auto-start" === s.type) {
      let e = await eS(s.enabled, n);
      y.setQueryData(ew, {
       ...e,
       live_assist_auto_start: s.enabled
      })
     } else if ("set-desktop-tips" === s.type) await (0, N.bP)({
      path: {
       setting_name: "desktop_live_assist_notifications"
      },
      body: {
       setting_value_bool: s.enabled
      },
      signal: n,
      throwOnError: !0
     }), await y.invalidateQueries({
      queryKey: ["desktop/settings"]
     });
     else if ("set-default-coach" === s.type) {
      if (!R) throw Error("A workspace is required to set the default coach.");
      await (0, N.v9)({
       path: {
        workspace_id: R.id,
        user_id: i
       },
       body: {
        agent_uuid: s.agentUuid
       },
       signal: n,
       throwOnError: !0
      }), await y.invalidateQueries({
       queryKey: Y(String(R?.id ?? "")).queryKey
      })
     } else {
      if (!eO) throw Error("Only the recording owner can control Live Assist.");
      let e = eT.data,
       t = e?.agent_session?.live_assist_status;
      if ("start" !== s.type && (!eg || "joined" !== t)) throw Error("Wait for Live Assist to join before sending actions.");
      ("select-coach" === s.type || "start" === s.type) && (eN.current = eg, await y.cancelQueries({
       queryKey: ["live-assist", L]
      }), ej(null), "select-coach" === s.type && e?.agent_session && y.setQueryData(eE, {
       ...e,
       agent_session: {
        ...e.agent_session,
        live_assist_status: "joining"
       }
      }));
      try {
       let e = await eV.action(s);
       if (n.aborted) return;
       "start" === s.type && P.authorize(), e ? (("start" === s.type || "select-coach" === s.type) && D(e), V(e), await y.invalidateQueries({
        queryKey: es(L, e)
       })) : ("start" === s.type || "select-coach" === s.type) && await eT.refetch(), "set-auto-tips" === s.type && A.set(J(L), s.enabled)
      } catch (t) {
       throw !n.aborted && e && ("start" === s.type || "select-coach" === s.type) && y.setQueryData(eE, e), t
      } finally {
       eN.current = null
      }
     }
    }
   }),
   eG = (0, r.useRef)(() => {}),
   eH = (0, r.useRef)(() => {}),
   eX = eu(en(eT.data, eQ.statuses()), j || U === eg, _),
   eZ = eq ? eO ? eg ? eC ? {
    status: "error",
    message: "There was an error with Live Assist."
   } : eT.isError ? {
    status: "error",
    message: "Unable to load Live Assist. Click the sparkle button to retry."
   } : {
    status: "ready",
    speechOtid: L,
    agentSessionUuid: eg,
    data: eJ.isPending && (eJ.variables?.request.action.type === "select-coach" || eJ.variables?.request.action.type === "start") && eX?.agent_session ? {
     ...eX,
     agent_session: {
      ...eX.agent_session,
      live_assist_status: "joining"
     }
    } : eX ?? {
     agent_session: {
      uuid: eg,
      live_assist_status: "joining"
     }
    }
   } : {
    status: "no-session",
    speechOtid: L,
    data: {
     available_agents: (eM.data ?? []).map(e => ({
      agent_uuid: e.uuid,
      name: e.name,
      description: e.description
     }))
    }
   } : {
    status: "error",
    message: "Only the recording owner can use Live Assist."
   } : {
    status: "no-live-speech"
   },
   eY = eL.data?.user_default ?? eL.data?.workspace_default,
   e0 = {
    ...eZ,
    onboarding: E.status,
    agentBuilderLinkEnabled: T,
    startReady: !b && eM.isSuccess && eL.isSuccess && eD.isSuccess && (!eg || eT.isSuccess),
    canControl: eO,
    settings: {
     autoStart: eD.data ? eD.data.live_assist_auto_start ?? !0 : null,
     desktopTips: eI.data ? (eI.data.notification_settings?.desktop_live_assist_notifications ?? eI.data.user_settings?.desktop_live_assist_notifications) !== !1 : null,
     defaultCoachUuid: eY?.agent_uuid ?? null,
     defaultCoachName: eY?.agent_name ?? null
    },
    connection: eV.connection,
    autoTips: ex,
    pending: eJ.isPending,
    actionError: eP
   },
   e2 = JSON.stringify(e0);
  return eG.current = () => {
   I.signal.aborted || h?.send({
    type: "session-state",
    generation: t,
    result: e0
   })
  }, (0, r.useEffect)(() => {
   eG.current()
  }, [e2, h, t]), eH.current = e => {
   if ("checkoff" === e.request.action.type) {
    let s = e.request.action,
     n = e.request,
     r = eT.data?.objectives?.objectives.find(e => e.id === s.objectiveId),
     i = !eB.current && eO && n.speechOtid === L && n.agentSessionUuid === eg && eT.data?.agent_session?.live_assist_status === "joined" && r ? null : "This objective is no longer available. Reopen Live Assist.";
    return i ? void h?.send({
     type: "action-result",
     generation: t,
     requestId: e.requestId,
     error: i
    }) : (ej(null), void eQ.submit(s.objectiveId, s.complete ? "complete" : "incomplete").then(() => {
     I.signal.aborted || h?.send({
      type: "action-result",
      generation: t,
      requestId: e.requestId,
      error: null
     })
    }).catch(s => {
     I.signal.aborted || (e$.current === eQ && ej(s.message), h?.send({
      type: "action-result",
      generation: t,
      requestId: e.requestId,
      error: s.message
     }))
    }))
   }
   eB.current ? h?.send({
    type: "action-result",
    generation: t,
    requestId: e.requestId,
    error: "Another action is in progress."
   }) : (eB.current = !0, ej(null), eJ.mutateAsync(e).then(() => {
    eB.current = !1, I.signal.aborted || h?.send({
     type: "action-result",
     generation: t,
     requestId: e.requestId,
     error: null
    })
   }).catch(s => {
    if (eB.current = !1, I.signal.aborted) return;
    let n = s instanceof Error ? s.message : "Unable to complete this action.";
    ej(n), h?.send({
     type: "action-result",
     generation: t,
     requestId: e.requestId,
     error: n
    })
   }))
  }, (0, r.useEffect)(() => h?.subscribe(e => {
   if (e.generation === t && !I.signal.aborted && ("action" === e.type && eH.current(e), "load-preview" === e.type)) {
    eG.current();
    let e = eT.data?.agent_session?.live_assist_status;
    eq && eO && eg && (eT.isError || "joining" === e || "failed" === e) && eT.refetch(), eD.isError && eD.refetch(), eI.isError && eI.refetch(), eM.isError && eM.refetch(), eL.isError && eL.refetch()
   }
  }), [h, t, eT.isError, eT.data?.agent_session?.live_assist_status, eq, eO, eg, eD.isError, eI.isError, eM.isError, eL.isError, eT.refetch, eD.refetch, eI.refetch, eM.refetch, eL.refetch, I]), null
 }

 function eE() {
  return (0, s.f)((0, k.f)()).data?.["logged-in"] === !0
 }
 let eA = {
  useEnabled: () => (0, c.f)("sales_coach_experiment"),
  useLoggedIn: eE,
  useUserId: eR,
  useSpeech: e => (0, s.f)(Z(e, eR())),
  useSessionUpdates: (e, t = !0) => (0, S.f)({
   isLoggedIn: eE() && t,
   reconnectOnCleanClose: t,
   ...e ? {
    onSessionMessage: e
   } : {}
  }),
  useSpeechSocket: (e, t) => {
   (0, el.f)(e, {
    ...t,
    filter: () => !1
   })
  },
  useSpeechSocketUrl: () => (0, Q.p)().wsUrl,
  isSpeechLive: H
 };

 function eR() {
  let e = eE(),
   t = (0, s.f)((0, E.f)({
    enabled: e
   })).data?.userid;
  return e ? t : void 0
 }

 function eq({
  environment: e,
  otid: t,
  onReconcile: s
 }) {
  let {
   data: n,
   refetch: i
  } = e.useSpeech(t), a = e.useUserId(), o = e.useSpeechSocketUrl(), {
   speech_id: u,
   pubsub_jwt: d,
   pubsub_jwt_persistent: l,
   pubsub_v2_index: c
  } = n ?? {}, f = (0, r.useMemo)(() => {
   let e = d ?? l;
   if (!o || !e || !u) return null;
   let t = new URL(`${o}/speech_update`);
   return t.searchParams.set("token", e), t.searchParams.set("speech_id", u), null != a && t.searchParams.set("userid", String(a)), c && t.searchParams.set("index", String(c)), t.toString()
  }, [u, d, l, a, o]), p = (0, r.useRef)(!1);
  return (0, r.useEffect)(() => {
   n && (n.deleted || "ended" === n.live_status || !e.isSpeechLive(n) && ("STOPPED" === n.speech_processing_state || "ALL_DONE" === n.speech_processing_state)) && !p.current && (p.current = !0, s())
  }, [n, e, s]), e.useSpeechSocket(f, {
   onOpen: () => {},
   onMessage: e => {
    try {
     let t = JSON.parse(e.data);
     if ("event_status" === t.type && (t.event_status?.status === "ended" || t.event_status?.status === "finished" || t.event_status?.status === "none")) {
      if (t.event_status?.status === "none" && n && X(n)) return;
      p.current || (p.current = !0, s())
     } else("speech_id" === t.type || "event_status" === t.type && (t.event_status?.status === "live" || t.event_status?.status === "intermission")) && i()
    } catch {}
   }
  }), null
 }
 class eO {
  snapshot = {
   virtualAssistants: []
  };
  listeners = new Set;
  revisions = new Map;
  nextRevision = 0;
  discoveries = new Map;
  subscribe = e => (this.listeners.add(e), () => {
   this.listeners.delete(e)
  });
  getSnapshot = () => this.snapshot;
  publish(e) {
   for (let t of (this.snapshot = {
     virtualAssistants: e
    }, this.listeners)) t()
  }
  receive(e) {
   if (!e || "object" != typeof e || "virtual_assistant" !== e.type || "start" !== e.action && "stop" !== e.action || "string" != typeof e.otid || !e.otid) return;
   let t = e.otid;
   if ("stop" === e.action) return void this.remove(t);
   this.revisions.set(t, ++this.nextRevision);
   let s = this.snapshot.virtualAssistants.find(e => e.otid === t);
   if (s) {
    s.visible || this.publish(this.snapshot.virtualAssistants.map(e => e.otid === t ? {
     ...e,
     visible: !0
    } : e));
    return
   }
   let n = "number" == typeof e.start_time && Number.isFinite(e.start_time) ? e.start_time : 0;
   this.publish([...this.snapshot.virtualAssistants, {
    otid: t,
    startTime: n,
    visible: !0
   }].sort((e, t) => t.startTime - e.startTime || t.otid.localeCompare(e.otid)))
  }
  remove = e => {
   this.revisions.set(e, ++this.nextRevision);
   let t = this.snapshot.virtualAssistants.filter(t => t.otid !== e);
   t.length !== this.snapshot.virtualAssistants.length && this.publish(t)
  };
  async discover(e, t, s, n) {
   let r = this.revisions.get(e),
    i = this.snapshot.virtualAssistants.find(t => t.otid === e),
    a = this.discoveries.get(e);
   if (!(n.aborted || i?.visible) && (void 0 === r || i) && (!a || a.aborted)) {
    this.discoveries.set(e, n);
    try {
     let i = await s();
     if (n.aborted || this.revisions.get(e) !== r || !i) return;
     this.receive({
      type: "virtual_assistant",
      action: "start",
      otid: e,
      start_time: t
     })
    } catch {} finally {
     this.discoveries.get(e) === n && this.discoveries.delete(e)
    }
   }
  }
  suspend() {
   this.snapshot.virtualAssistants.some(e => e.visible) && this.publish(this.snapshot.virtualAssistants.map(e => ({
    ...e,
    visible: !1
   })))
  }
  async reconcile(e, t, s = !1) {
   let n = this.snapshot.virtualAssistants.filter(e => !s || !e.visible).map(({
    otid: e
   }) => ({
    otid: e,
    revision: this.revisions.get(e)
   }));
   await Promise.all(n.map(async ({
    otid: s,
    revision: n
   }) => {
    try {
     let r = await e(s);
     if (t.aborted || this.revisions.get(s) !== n) return;
     r ? this.snapshot.virtualAssistants.some(e => e.otid === s && !e.visible) && this.publish(this.snapshot.virtualAssistants.map(e => e.otid === s ? {
      ...e,
      visible: !0
     } : e)) : this.remove(s)
    } catch {}
   }))
  }
 }

 function eT({
  environment: e = eA
 } = {}) {
  let s = e.useEnabled(),
   n = e.useUserId(),
   i = e.useLoggedIn(),
   [o, u] = (0, r.useState)(null),
   d = (0, r.useRef)(void 0),
   l = d.current === n ? o : null,
   c = (0, r.useRef)(null),
   f = (0, r.useRef)(null),
   p = (0, q.n)(),
   g = !!p && s && i && null != n,
   h = l?.desktopRecordingOtid ?? null,
   _ = function({
    environment: e,
    enabled: t,
    userId: s,
    desktopRecordingOtid: n,
    ownerGeneration: i = null
   }) {
    let o = (0, r.useMemo)(() => new eO, [s, t]),
     u = (0, r.useSyncExternalStore)(o.subscribe, o.getSnapshot, o.getSnapshot),
     d = (0, r.useCallback)((e, n) => {
      t && n === s && o.receive(e)
     }, [o, t, s]),
     {
      readyState: l
     } = e.useSessionUpdates(d, t);
    ! function({
     detector: e,
     environment: t,
     enabled: s,
     userId: n,
     generation: i
    }) {
     let o = (0, a.d)(),
      u = (0, r.useRef)(n),
      d = (0, r.useRef)(new WeakSet);
     (0, r.useEffect)(() => {
      let r, a = o.getQueryCache();
      if (null != u.current && u.current !== n && (d.current = new WeakSet(a.getAll())), null != n && (u.current = n), !s || null == i || null == n) return;
      let l = new AbortController,
       c = s => {
        for (let n of function e(t) {
          return Array.isArray(t) ? t : t && "object" == typeof t ? "speeches" in t && Array.isArray(t.speeches) ? t.speeches : "pages" in t && Array.isArray(t.pages) ? t.pages.flatMap(e) : [] : []
         }(s)) {
         if (!n || "object" != typeof n) continue;
         let s = n;
         !("string" != typeof s.otid || !s.otid || "string" != typeof s.appid || s.appid.startsWith("otter-desktop-")) && !s.deleted && t.isSpeechLive(s) && e.discover(s.otid, s.start_time ?? 0, async () => {
          let e = (await (0, N.ml)({
           query: {
            otid: s.otid
           },
           signal: l.signal,
           throwOnError: !0
          })).data.speech;
          return !!e && "live_status" in e && !e.deleted && t.isSpeechLive(e)
         }, l.signal)
        }
       },
       f = e => "available_speeches" === e[0] || "available_speeches_recent" === e[0] || "conversations" === e[0] && "home" === e[1] && "clean-for-you-feed" === e[4];
      for (let e of a.getAll()) !d.current.has(e) && f(e.queryKey) && "success" === e.state.status && c(e.state.data);
      let p = a.subscribe(e => {
        "updated" === e.type && ("fetch" === e.action.type && d.current.delete(e.query), "success" === e.action.type && !d.current.has(e.query) && f(e.query.queryKey) && c(e.query.state.data))
       }),
       g = !1,
       h = (0, q.n)()?.subscribe(e => {
        "refresh-discovery" !== e.type || e.generation !== i || r || g || (r = setTimeout(() => {
         r = void 0, g = !0, (0, N.va)({
          query: {
           page_size: 6,
           source: "home",
           funnel: "home_feed",
           use_serializer: "HomeFeedSpeechWithoutSharedGroupsSerializer",
           speech_metadata: !0
          },
          signal: l.signal,
          throwOnError: !0
         }).then(e => {
          l.signal.aborted || c(e.data)
         }).catch(() => {}).finally(() => {
          g = !1
         })
        }, 1e4))
       });
      return () => {
       l.abort(), r && clearTimeout(r), p(), h?.()
      }
     }, [o, e, t, s, n, i])
    }({
     detector: o,
     environment: e,
     enabled: t,
     userId: s,
     generation: i
    }), (0, r.useEffect)(() => {
     if (!t || 1 !== l) return void o.suspend();
     let s = new AbortController;
     return o.reconcile(async t => {
      let n = await (0, N.ml)({
       query: {
        otid: t
       },
       signal: s.signal
      });
      if (n.error?.code === 13 || n.error?.code === 17 || n.data?.code === 65) return !1;
      let r = n.data?.speech;
      if (n.error || !r || !("live_status" in r)) throw Error("Unable to reconcile live speech");
      if (!r.deleted && !e.isSpeechLive(r) && "ended" !== r.live_status && "STOPPED" !== r.speech_processing_state && "ALL_DONE" !== r.speech_processing_state) throw Error("Live speech status is not ready");
      return !r.deleted && e.isSpeechLive(r)
     }, s.signal, !0), () => s.abort()
    }, [o, t, l, e]);
    let c = t ? u.virtualAssistants.find(e => e.visible)?.otid ?? null : null,
     f = t ? n : null;
    return {
     isLive: !!f || !!c,
     speechOtid: f ?? c,
     virtualAssistantOtid: c,
     endVirtualAssistant: o.remove
    }
   }({
    environment: e,
    enabled: g,
    userId: n,
    desktopRecordingOtid: h,
    ownerGeneration: l?.owner ? l.generation : null
   });
  (0, r.useEffect)(() => {
   if (!g || !p || null == n) return;
   let e = p.subscribe(e => {
     "ownership" === e.type && (e.owner && c.current?.generation === e.generation || (f.current = null), d.current = n, c.current = e, u(t => t?.generation === e.generation && t.owner === e.owner && t.desktopRecordingOtid === e.desktopRecordingOtid && t.startAuthorizedSpeechOtid === e.startAuthorizedSpeechOtid ? t : e))
    }),
    t = () => {
     p.send({
      type: "ready",
      userId: n
     }), c.current?.owner && f.current?.generation === c.current.generation && p.send(f.current)
    };
   t();
   let s = setInterval(t, 5e3);
   return () => {
    clearInterval(s), e(), p.send({
     type: "disconnect"
    }), c.current = null, f.current = null, u(null)
   }
  }, [g, p, n]);
  let {
   speechOtid: y,
   virtualAssistantOtid: m,
   endVirtualAssistant: v
  } = _;
  (0, r.useEffect)(() => {
   if (!g || !p || !l?.owner) return;
   let e = {
    type: "state",
    generation: l.generation,
    speech: m ? {
     otid: m,
     source: "non-desktop"
    } : null
   };
   f.current = e, p.send(e)
  }, [g, p, l, m]);
  let w = (0, r.useCallback)(() => {
   m && v(m)
  }, [m, v]);
  return g && l?.owner && null != n ? (0, t.jsxs)(t.Fragment, {
   children: [y ? (0, t.jsx)(eU, {
    speechOtid: y,
    generation: l.generation,
    userId: n,
    desktopRecordingOtid: h,
    startAuthorized: l.startAuthorizedSpeechOtid === y
   }, `${n}:${l.generation}:${y}`) : (0, t.jsx)(eC, {
    generation: l.generation,
    status: "no-live-speech"
   }), m && (0, t.jsx)(eq, {
    environment: e,
    otid: m,
    generation: l.generation,
    onReconcile: w
   }, `observer:${l.generation}:${m}`)]
  }) : null
 }

 function eU({
  speechOtid: e,
  generation: n,
  userId: i,
  desktopRecordingOtid: a,
  startAuthorized: o
 }) {
  let u = (0, q.n)(),
   d = (0, s.f)(Z(e, i)),
   [l, c] = (0, r.useState)(0),
   f = a === e,
   p = !!d.data && !f && X(d.data),
   g = d.isError || p;
  if ((0, r.useEffect)(() => {
    if (!g || d.isFetching || l >= 3) return;
    let e = setTimeout(() => {
     c(e => e + 1), d.refetch({
      cancelRefetch: !1
     })
    }, 2e3);
    return () => clearTimeout(e)
   }, [g, l, d.isFetching, d.refetch]), (0, r.useEffect)(() => u?.subscribe(e => {
    "load-preview" === e.type && e.generation === n && g && (c(0), d.refetch({
     cancelRefetch: !1
    }))
   }), [u, n, g, d.refetch]), d.data && !d.data.deleted && (f || H(d.data))) return (0, t.jsx)(ek, {
   target: d.data,
   generation: n,
   userId: i,
   desktopRecordingOtid: a,
   startAuthorized: o
  });
  let h = !!d.data && !p && !d.isError,
   _ = g && l >= 3 && !d.isFetching;
  return (0, t.jsx)(eC, {
   generation: n,
   status: h ? "no-live-speech" : _ ? "error" : "loading"
  })
 }

 function eC({
  generation: e,
  status: t
 }) {
  return (0, r.useEffect)(() => {
   let s = (0, q.n)(),
    n = "error" === t ? "Unable to load this recording. Reopen Live Assist to retry." : "loading" === t ? "This recording is still loading. Try again shortly." : "No live recording is available.",
    r = () => {
     "loading" !== t && s?.send({
      type: "session-state",
      generation: e,
      result: "error" === t ? {
       status: t,
       message: n
      } : {
       status: t
      }
     })
    };
   return r(), s?.subscribe(i => {
    i.generation === e && ("load-preview" === i.type && "error" !== t && r(), "action" === i.type && s?.send({
     type: "action-result",
     generation: e,
     requestId: i.requestId,
     error: n
    }))
   })
  }, [e, t]), null
 }
 var eD = e.i(972065),
  eI = e.i(571303),
  eM = e.i(324942),
  eL = e.i(55393);
 class eP extends Error {}
 let ej = e => e ? [{
  type: "speech",
  id: e
 }] : void 0;
 async function ex(e) {
  let {
   data: t
  } = await (0, N.ml)({
   query: {
    otid: e
   },
   throwOnError: !0
  }), s = t.speech.title;
  return "string" == typeof s ? s.trim() : ""
 }
 async function eN({
  threadUuid: e,
  messageUuid: t,
  text: s,
  mode: n,
  suggestedQuestionUuid: r,
  meetingOtid: i
 }) {
  let a = await (0, eM.f)(`chat/session/${e}/message`, {
   method: "POST",
   headers: {
    "Content-Type": "application/json"
   },
   body: JSON.stringify({
    text: s,
    mode: n,
    appid: "otter-web",
    thread_uuid: e,
    message_uuid: t,
    suggested_question_uuid: r,
    context_refs: ej(i)
   })
  });
  if (a.ok) return;
  let o = await a.text();
  if (404 === a.status && (/Thread has been deleted/i.test(o) || RegExp('"code"\\s*:\\s*"?21\\b').test(o))) throw new eP(o);
  throw Error(`Pill chat send failed: ${a.status}`)
 }
 async function eF(e) {
  let t = await (0, eM.f)("list_chat_message_history", {
   method: "GET",
   queryParams: {
    thread_scope: "user_session",
    page_size: String(30),
    thread_uuid: e
   }
  });
  if (!t.ok) {
   let e = await t.text();
   if (404 === t.status && RegExp('"code"\\s*:\\s*71\\b').test(e)) return [];
   throw Error(`Pill chat thread fetch failed: ${t.status}`)
  }
  return (await t.json()).messages_history.messages
 }
 async function eK(e, t) {
  let s = new FormData;
  s.append("chat_message_uuid", e), s.append("rating", String(t)), s.append("feedback", "");
  let n = await (0, eM.f)("chat_rate_message", {
   method: "POST",
   body: s
  });
  if (!n.ok) throw Error(`Pill chat rate failed: ${n.status}`)
 }
 async function e$(e, t) {
  await (0, N.Sl)({
   path: {
    session_uuid: e,
    query_message_uuid: t
   },
   throwOnError: !0
  })
 }
 async function eQ(e, t, s) {
  await (0, N.wO)({
   path: {
    session_uuid: e,
    query_message_uuid: t
   },
   body: {
    mode: s
   },
   throwOnError: !0
  })
 }
 async function ez(e, t) {
  let s = ej(t),
   {
    data: n
   } = await (0, N.Rn)({
    body: {
     ...e ? {
      metadata: {
       mode: e
      }
     } : {},
     ...s ? {
      context_refs: s
     } : {}
    },
    throwOnError: !0
   });
  return {
   state: n.state ?? "pending",
   contextHash: n.context_hash ?? "",
   questions: n.questions.map(({
    uuid: e,
    question: t,
    short_question: s,
    query_content: n
   }) => ({
    uuid: e,
    question: t,
    ...s ? {
     short_question: s
    } : {},
    ...n ? {
     query_content: n
    } : {}
   }))
  }
 }
 async function eW(e) {
  let t = (await e.fetchQuery((0, eL.f)())).max_chat_input_char_limit;
  return Number.isSafeInteger(t) && t > 0 ? t : void 0
 }
 let eV = (0, eI.f)("pillChat"),
  eB = () => ({
   generation: null,
   threadUuid: void 0,
   pendingSuggestions: void 0
  });
 async function eJ(e) {
  let t = await e.fetchQuery(c.a).catch(() => void 0);
  return c.b.has(t?.get("chat_sandbox_agent")?.group ?? "")
 }
 async function eG(e, t, s) {
  if ("load-suggestions" === e.type) {
   let n = await eJ(s) ? "chat" : void 0,
    {
     meetingOtid: r
    } = e,
    i = await ez(n, r);
   return t.pendingSuggestions = "pending" === i.state ? {
    contextHash: i.contextHash,
    mode: n,
    meetingOtid: r
   } : void 0, {
    error: null,
    suggestions: i
   }
  }
  if ("load-meeting" === e.type) return {
   error: null,
   meetingTitle: await ex(e.meetingOtid)
  };
  if ("load-limit" === e.type) {
   let e = await eW(s);
   return {
    error: null,
    ...e ? {
     maxLength: e
    } : {}
   }
  }
  if ("rate" === e.type) return await eK(e.messageUuid, e.rating), {
   error: null
  };
  if (t.threadUuid = e.threadUuid, "stop" === e.type) return await eJ(s) || await e$(e.threadUuid, e.queryMessageUuid), {
   error: null
  };
  let n = await eJ(s) ? "chat" : "advanced";
  return "send" === e.type ? await eN({
   threadUuid: e.threadUuid,
   messageUuid: e.messageUuid,
   text: e.text,
   mode: n,
   suggestedQuestionUuid: e.suggestedQuestionUuid,
   meetingOtid: e.meetingOtid
  }) : await eQ(e.threadUuid, e.queryMessageUuid, n), {
   error: null
  }
 }

 function eH() {
  let e = (0, q.J)(),
   n = (0, a.d)(),
   i = (0, s.f)((0, k.f)()).data?.["logged-in"] === !0,
   o = (0, s.f)((0, E.f)({
    enabled: i
   })).data?.userid,
   [u, d] = (0, r.useState)(null),
   l = (0, r.useRef)(eB()),
   c = !!e && i && null != o;
  return (0, r.useEffect)(() => {
   if (!c || !e || null == o) return;
   let t = eB();
   l.current = t;
   let s = e.subscribe(s => {
     if ("ownership" === s.type) {
      t.generation = s.owner ? s.generation : null, t.threadUuid = s.threadUuid, t.pendingSuggestions = void 0, d(t.generation);
      return
     }
     "continue" !== s.type || (0, q.B)("continue") ? "open-path" !== s.type || (0, q.B)("open-path") ? "request" === s.type && s.generation === t.generation && eG(s.request, t, n).catch(e => (eV.warn("request failed", {
      type: s.request.type,
      error: String(e)
     }), {
      error: e instanceof eP ? "thread-deleted" : "failed"
     })).then(t => e.send({
      type: "result",
      generation: s.generation,
      requestId: s.requestId,
      result: t
     })) : window.location.assign(s.path) : window.location.assign(s.threadUuid ? `/${C.J.OTTER_CHAT}?threadUUID=${s.threadUuid}` : `/${C.J.OTTER_CHAT}`)
    }),
    r = () => e.send({
     type: "ready",
     userId: o,
     generation: t.generation
    });
   r();
   let i = setInterval(r, 5e3);
   return () => {
    clearInterval(i), s(), e.send({
     type: "disconnect"
    }), t.generation = null, d(null)
   }
  }, [c, e, o, n]), c && e && null != o && null !== u ? (0, t.jsx)(eX, {
   bridge: e,
   generation: u,
   userId: o,
   state: l.current
  }, u) : null
 }

 function eX({
  bridge: e,
  generation: t,
  userId: s,
  state: n
 }) {
  let {
   readyState: i
  } = (0, S.f)({
   isLoggedIn: !0,
   reconnectOnCleanClose: !0,
   onSessionMessage: (r, i) => {
    if (i !== s || !r || "object" != typeof r) return;
    let a = r.message;
    if ("chat_message" === r.type && a && n.threadUuid && a.thread_uuid === n.threadUuid) return void e.send({
     type: "message",
     generation: t,
     action: r.action,
     message: a
    });
    let o = n.pendingSuggestions,
     u = a?.mode ?? a?.metadata?.mode;
    "contextual_suggested_question" === r.type && a && o && a.context_hash === o.contextHash && (!u || !o.mode || u === o.mode) && (n.pendingSuggestions = void 0, e.send({
     type: "suggestions",
     generation: t,
     contextHash: o.contextHash,
     questions: a.questions_json,
     ...o.meetingOtid ? {
      meetingOtid: o.meetingOtid
     } : {}
    }))
   }
  }), a = i === eD.ReadyState.OPEN;
  return (0, r.useEffect)(() => {
   var s;
   e.send({
    type: "connection",
    generation: t,
    connected: a
   }), a && n.threadUuid && eF(s = n.threadUuid).then(n => e.send({
    type: "thread",
    generation: t,
    threadUuid: s,
    messages: n
   }), e => eV.warn("thread re-send failed", {
    error: String(e)
   }))
  }, [e, t, a, n]), null
 }
 let eZ = (0, r.createContext)({
  desktopVersion: null,
  isDesktopReady: !1,
  isDesktop: !1,
  isWindows: !1,
  isUpdateAvailable: !1,
  isNavExpanded: !1,
  isRecording: !1,
  dashboardHeaderComponentMap: {},
  isDesktopContentActive: !1,
  isSpeakerDiarizationGateEnabled: !1,
  isAccessibilityPermissionFlowEnabled: !1,
  isLegacyForceRedownloadGateEnabled: !1,
  isLegacyForceRedownloadGateReady: !1,
  macDesktopDownloadUrl: void 0,
  setIsDesktopContentActive: () => {}
 });

 function eY({
  children: e,
  isNavExpanded: a,
  isRecording: o,
  dashboardHeaderComponentMap: u
 }) {
  let d = (0, R.y)(),
   l = (0, R.t)(),
   [f, p] = (0, r.useState)(!1),
   [g, h] = (0, r.useState)(null),
   _ = null !== (0, n.y)(i.f),
   [y, m] = (0, r.useState)(!1),
   [v, w] = (0, r.useState)(!1),
   [b, S] = (0, r.useState)(() => !(0, R.y)()),
   E = (0, c.f)("desktop_speaker_diarization"),
   {
    data: A
   } = (0, s.f)((0, k.f)()),
   O = A?.["logged-in"] === !0,
   T = (0, c.J)(),
   {
    macDesktopDownloadUrl: U
   } = (0, Q.p)();
  (0, r.useEffect)(() => {
   d && (async () => {
    try {
     let e = await (0, q.W)();
     h(e ?? null)
    } catch {
     h(null)
    } finally {
     p(!0)
    }
   })()
  }, [d]), (0, r.useEffect)(() => {
   d ? T ? S(!1) : (0, c.D)().then(e => {
    w(e), S(!0)
   }) : S(!0)
  }, [d, T]);
  let C = f && !T,
   D = (0, r.useMemo)(() => ({
    desktopVersion: g,
    isDesktop: d,
    isDesktopReady: C,
    isWindows: l,
    isUpdateAvailable: _,
    isNavExpanded: a,
    isRecording: o,
    dashboardHeaderComponentMap: u,
    isDesktopContentActive: y,
    isSpeakerDiarizationGateEnabled: E,
    isAccessibilityPermissionFlowEnabled: O,
    isLegacyForceRedownloadGateEnabled: v,
    isLegacyForceRedownloadGateReady: b,
    macDesktopDownloadUrl: U,
    setIsDesktopContentActive: m
   }), [g, d, C, l, _, a, o, u, y, E, O, v, b, U]);
  return (0, t.jsx)(eZ.Provider, {
   value: D,
   children: e
  })
 }

 function e0({
  children: e,
  isNavExpanded: s,
  isRecording: n,
  feVersion: r,
  dashboardHeaderComponentMap: i = {},
  onLogout: a,
  onPauseAudio: o = () => {},
  onRequestRecordingConfirmation: u,
  initialTabsChromeEnabled: d = !1,
  runtimeConfig: l
 }) {
  return (0, t.jsx)(Q.u, {
   value: l,
   children: (0, t.jsx)(x.K.Provider, {
    value: d,
    children: (0, t.jsx)(eY, {
     isNavExpanded: s,
     isRecording: n,
     dashboardHeaderComponentMap: i,
     children: (0, t.jsxs)(P, {
      onLogout: a,
      onPauseAudio: o,
      onRequestRecordingConfirmation: u,
      feVersion: r,
      children: [(0, R.y)() && (0, t.jsx)(eT, {}), (0, R.y)() && (0, t.jsx)(eH, {}), e]
     })
    })
   })
  })
 }

 function e1() {
  return (0, r.useContext)(eZ)
 }

 function e2() {
  return (0, r.useContext)(eZ).setIsDesktopContentActive
 }
}, 118833, e => {
 "use strict";
 let t;
 var s = e.i(154265),
  n = e.i(402576),
  r = e.i(477535),
  i = e.i(941796);

 function a() {
  return !!(0, i.h)("getDesktopCapabilities")?.[n.f.APPEARANCE]?.is_supported
 }
 async function o() {
  let e = await (0, i.h)("getFromLocalConfig", "desktopDarkModeEnabled"),
   t = await (0, r.m)(s.z.DESKTOP_DARK_MODE);
  return "boolean" != typeof t ? !1 !== e : (await (0, i.h)("setDesktopDarkModeGate", t), t)
 }
 e.s(["I", 0, function() {
  return a() ? t ??= o().catch(e => {
   throw t = void 0, e
  }) : Promise.resolve(!1)
 }, "f", 0, a])
}, 538863, e => {
 "use strict";
 var t = e.i(828167);
 e.s(["f", () => t.f])
}]);

//# sourceMappingURL=2cc0rd2u0cbxo.js.map