(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 705597, 544217, 464426, 150036, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(453484),
  s = e.i(674609),
  n = e.i(215435),
  r = e.i(899824),
  a = e.i(824504),
  o = e.i(146524);
 let l = (0, e.i(606214).g)(null);
 e.s(["f", 0, l], 544217);
 var c = e.i(324260),
  u = e.i(536186),
  d = e.i(348629),
  m = e.i(743449),
  p = e.i(706816),
  A = e.i(941796);
 let g = "desktopPermissionsFlowState",
  f = "desktopPermissionsSessionActive",
  h = "desktopPermissionsAwaitingRestart",
  y = "desktopPermissionsScreenRegistered",
  w = "desktopPermissionsSeen",
  b = "desktopPermissionsLoggedEvents",
  E = {
   NOT_LOGGED: null,
   INITIAL: "initial",
   REVOKED_MIC: "revoked_mic",
   REVOKED_SCREEN: "revoked_screen",
   GRANTED_AGAIN: "granted_again",
   REVOKED_MIC_AND_SCREEN: "revoked_mic_and_screen",
   REVOKED_ACCESSIBILITY: "revoked_accessibility"
  },
  P = {
   INITIATED: "initiated",
   PENDING_RESET: "pending_reset",
   COMPLETED: "completed"
  },
  S = {
   NOT_SEEN: "",
   SEEN: "seen",
   DISMISSED: "dismissed",
   SEEN_AGAIN: "seen_again"
  };

 function v(e) {
  return null == e ? "unknown" : !0 === e || "granted" === e ? "granted" : !1 === e || "denied" === e ? "denied" : "not-determined" === e || "notDetermined" === e ? "notDetermined" : "restricted" === e ? "restricted" : "unknown"
 }
 e.s(["j", 0, h, "g", 0, g, "R", 0, b, "M", 0, E, "$", 0, y, "C", 0, w, "_", 0, S, "k", 0, f, "A", 0, P], 464426);
 let x = ["microphone", "screenRecording", "accessibility"];

 function k() {
  let [e, t] = (0, o.useState)(null), [i, s] = (0, o.useState)(""), [n, r] = (0, o.useState)(!1), a = (0, o.useRef)(!0);
  return (0, o.useEffect)(() => (a.current = !0, (async () => {
   try {
    let e = await (0, A.w)("getFromLocalConfig", g);
    e ? t(e) : (t(P.INITIATED), await (0, A.w)("updateLocalConfig", {
     key: g,
     value: P.INITIATED
    }));
    let i = await (0, A.w)("getFromLocalConfig", w);
    i ? i === S.SEEN ? (await (0, A.w)("updateLocalConfig", {
     key: w,
     value: S.SEEN_AGAIN
    }), a.current && s(S.SEEN_AGAIN)) : a.current && s(i) : (await (0, A.w)("updateLocalConfig", {
     key: w,
     value: S.SEEN
    }), a.current && s(S.SEEN))
   } catch {
    a.current && t(P.INITIATED)
   } finally {
    a.current && r(!0)
   }
  })(), () => {
   a.current = !1
  }), []), {
   flowState: e,
   seenState: i,
   setSeenState: s,
   isLoaded: n,
   hasAppRestarted: () => {
    if ("u" < typeof sessionStorage) return !1;
    let t = e === P.PENDING_RESET,
     i = sessionStorage.getItem(f);
    return t && !i
   }
  }
 }

 function C() {
  if ("u" < typeof sessionStorage) return [];
  let e = sessionStorage.getItem(h);
  if (!e) return [];
  try {
   let t = JSON.parse(e);
   if (!Array.isArray(t)) return [];
   return t.filter(e => "microphone" === e || "screenRecording" === e || "accessibility" === e)
  } catch {
   return []
  }
 }

 function D(e) {
  if ("u" > typeof sessionStorage) {
   if (0 === e.length) return void sessionStorage.removeItem(h);
   sessionStorage.setItem(h, JSON.stringify(e))
  }
 }
 let R = !1,
  I = {
   writePendingReset() {
    "u" > typeof sessionStorage && sessionStorage.setItem(f, "true"), R || (R = !0, (0, A.w)("updateLocalConfig", {
     key: g,
     value: P.PENDING_RESET
    }))
   },
   writeCompleted() {
    R = !1, (0, A.w)("updateLocalConfig", {
     key: g,
     value: P.COMPLETED
    }), (0, A.w)("updateLocalConfig", {
     key: `${g}_timestamp`,
     value: Date.now()
    })
   },
   clearSessionMarker() {
    "u" > typeof sessionStorage && sessionStorage.removeItem(f), D([])
   },
   markAwaitingRestart(e) {
    let t = C();
    t.includes(e) || D([...t, e]), I.writePendingReset()
   },
   isAwaitingRestart: e => C().includes(e),
   hasAnyAwaitingRestart: () => C().length > 0,
   clearAwaitingRestart(e) {
    D(C().filter(t => t !== e))
   },
   hasScreenRegistered: async () => !0 === await (0, A.w)("getFromLocalConfig", y),
   markScreenRegistered() {
    (0, A.w)("updateLocalConfig", {
     key: y,
     value: !0
    })
   },
   clearScreenRegistered: () => (0, A.w)("deleteFromLocalConfig", y),
   writeLoggedEventsInitial() {
    (0, A.w)("updateLocalConfig", {
     key: b,
     value: E.INITIAL
    })
   },
   writeSeenDismissed() {
    (0, A.w)("updateLocalConfig", {
     key: w,
     value: S.DISMISSED
    })
   },
   getSessionActive: () => "u" < typeof sessionStorage ? null : sessionStorage.getItem(f)
  };
 var L = e.i(668001);
 let T = "x-apple.systempreferences:com.apple.preference.security?Privacy_ScreenCapture";

 function U({
  onGranted: e,
  onDenied: t,
  legacyCheckOnReturn: i
 }) {
  let s = (0, o.useRef)(null),
   n = (0, o.useRef)(e),
   r = (0, o.useRef)(t);
  n.current = e, r.current = t;
  let a = (0, o.useCallback)(() => {
    let e = s.current;
    s.current = null, e?.()
   }, []),
   l = (0, o.useCallback)(() => null !== s.current, []),
   c = (0, o.useCallback)(() => {
    a();
    let e = crypto.randomUUID(),
     t = !0,
     o = !1,
     l = !1,
     c = !1,
     u = !1,
     d = () => {},
     m = null,
     p = () => {
      if (t && l && c && !u) {
       u = !0;
       try {
        window.location.href = "x-apple.systempreferences:com.apple.preference.security?Privacy_Accessibility"
       } catch {
        a()
       }
      }
     },
     g = e => {
      t && ("granted" === e ? (a(), n.current()) : (c = !0, r.current?.(), p()))
     },
     f = () => {
      m?.(), m = null, o && ((0, A.r)(e)?.catch(() => {}), o = !1)
     };
    s.current = () => {
     t = !1, d(), f()
    };
    let h = () => {
     if (!t) return;
     f(), l = !0;
     let e = !0,
      s = "once" === i,
      n = !1,
      r = async (t = !1) => {
       let i = await (0, A.g)();
       (e || t) && null !== i && g(i ? "granted" : "denied")
      }, o = () => void r().catch(() => {}), c = () => {
       "once" === i ? (window.removeEventListener("focus", c), s = !1, n = !0, r(!0).catch(() => {}).finally(() => {
        n = !1, t && !e && a()
       })) : o()
      }, u = () => {
       "visible" === document.visibilityState && o()
      }, m = setInterval(o, 2e3), p = setTimeout(() => {
       e = !1, clearInterval(m), "always" === i && (window.removeEventListener("focus", c), document.removeEventListener("visibilitychange", u)), s || n || a()
      }, 6e4);
     d = () => {
      e = !1, clearInterval(m), clearTimeout(p), window.removeEventListener("focus", c), document.removeEventListener("visibilitychange", u)
     }, i && window.addEventListener("focus", c), "always" === i && document.addEventListener("visibilitychange", u), o()
    };
    try {
     let i = (m = (0, A.P)(e, g)) ? (0, A.R)(e) : null;
     null === i ? h() : (o = !0, i.then(e => {
      t && (e ? (l = !0, p()) : h())
     }).catch(h))
    } catch {
     h()
    }
   }, [i, a]);
  return (0, o.useEffect)(() => a, [a]), {
   request: c,
   stop: a,
   isWaiting: l
  }
 }

 function N(e, t) {
  let [i, s] = (0, o.useState)(() => I.isAwaitingRestart(e));
  (0, o.useEffect)(() => {
   t && (I.clearAwaitingRestart(e), s(!1))
  }, [e, t]);
  let n = (0, o.useCallback)(() => {
   t || (I.markAwaitingRestart(e), s(!0))
  }, [e, t]);
  return {
   awaitingRestart: i && !t,
   markAwaitingRestart: n
  }
 }

 function j(e, t) {
  let i = (0, o.useRef)(e),
   s = (0, o.useRef)(t?.onStatus);
  i.current = e, s.current = t?.onStatus;
  let n = t?.poll ?? !1,
   r = t?.pollIntervalMs ?? 2e3,
   a = t?.pollMaxDurationMs ?? 6e4,
   l = (0, o.useRef)(null),
   c = (0, o.useRef)(null),
   u = (0, o.useRef)(null),
   d = (0, o.useRef)(null),
   m = (0, o.useCallback)(() => {
    l.current && (window.removeEventListener("focus", l.current), l.current = null), c.current && (document.removeEventListener("visibilitychange", c.current), c.current = null), u.current && (clearInterval(u.current), u.current = null), d.current && (clearTimeout(d.current), d.current = null)
   }, []),
   p = (0, o.useCallback)(async () => {
    let e = await i.current();
    return s.current?.(e), e
   }, []),
   A = (0, o.useCallback)(() => {
    m();
    let e = () => {
     p()
    };
    l.current = e, window.addEventListener("focus", e);
    let t = () => {
     "visible" === document.visibilityState && e()
    };
    c.current = t, document.addEventListener("visibilitychange", t), n && (u.current = setInterval(() => {
     p()
    }, r), d.current = setTimeout(m, a))
   }, [m, n, r, a, p]);
  return (0, o.useEffect)(() => m, [m]), {
   arm: A,
   disarm: m,
   runCheck: p
  }
 }
 let O = {
  microphone: {
   prompt: "microphoneSystem",
   settings: "microphoneSettings"
  },
  screenRecording: {
   prompt: "systemAudioAndScreen",
   settings: "systemAudioAndScreen"
  },
  accessibility: {
   settings: "accessibility"
  }
 };

 function z(e, t) {
  if ("microphone" === e.id && t) return "microphoneSystem";
  let i = O[e.id];
  return i?.[e.phase] ?? null
 }

 function M() {
  (0, A.w)("requestScreenPermission")
 }
 let V = {
   src: e.i(838074).default,
   width: 386,
   height: 219,
   blurWidth: 8,
   blurHeight: 5,
   blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAFCAYAAAB4ka1VAAAAmElEQVR42jWI0QqCMBhG9wj2PhatC0EvvPEV1P4loi9aEFQQXWk6W9L+GKywLtYC/eBwPg4JgmBWliUtisKz9v4eP/V93yFZllHOeYuISkpU02xr8jxfEMaYVzVS3cTDaP02w/A1+vUx20P/BNisCAAsj6dzXV9b7DqBQvTWd9ztLxUAm5MwDJ04jl0LTZJkJKVpunajKHJ+krZg8IVF6EgAAAAASUVORK5CYII="
  },
  F = {
   src: e.i(486507).default,
   width: 527,
   height: 221,
   blurWidth: 8,
   blurHeight: 3,
   blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAADCAYAAACuyE5IAAAAZklEQVR42k3DOQqDQABA0bn/MUKKNClShARJYRdSBHEBLQQFF8QFRVxwHOdr6YMnrH+GaRa83kej4HqveH5KkiilzhOEUhtSKsZpoWxmbsbK5dFjfQNC20dwojXIVdO1A/7PI3Zcdoz1V1AVxi6aAAAAAElFTkSuQmCC"
  },
  Y = {
   src: e.i(312476).default,
   width: 386,
   height: 219,
   blurWidth: 8,
   blurHeight: 5,
   blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAFCAYAAAB4ka1VAAAAm0lEQVR42i3KwQqCMAAG4D2CvY9F6zDQgxdfQU0Rde9aDYwubrq1oi0HEuJhDfTw8f/w/yAMwx3GGDZNg1yiuq7R1mEQBB4oyxIyxgallFlpM47GcM77qqoOoCgK1PXKPOXHTtPPzvNiL4/FXlvxddsJ5Hl+vJGWUjZoIaSW8q0pe2lC7p077EEURV6SJL4D0zTdZDDLzn4cx94fdkFgpjRqBhcAAAAASUVORK5CYII="
  },
  G = {
   src: e.i(834301).default,
   width: 20,
   height: 20,
   blurWidth: 8,
   blurHeight: 8,
   blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAA2klEQVR42iWPPU4CURSFHyYmTmIjg6UY0coNsAMpZPCnstRFWJgIGFGJxsCU/AQSKsIKYAMwiyHDLIAJH+dmivPy5byTe+51h5UwOG6mUf6T+KxNUpTEG+91vczpzxmcNNndDuBpksk4L89rbCPnK10dQjmESi9TuQs1eX6L2JV+SWpjKP7A+xzqCzhvKzCCyz8SZ0+gwMEbPE/hZZZxVYGrfwUKWu5O40rf6u5DoP6Lr6yi0GLjvHq68j/Y3ct41KQHydg8O8DlbsLA4FTp6w6JSRwfNdLIztwD6eylP8OakosAAAAASUVORK5CYII="
  },
  K = {
   src: e.i(494466).default,
   width: 20,
   height: 20,
   blurWidth: 8,
   blurHeight: 8,
   blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAA1ElEQVR42h3MS6rCMACF4ezQwL070LoPB05axVRrLWrx0WqrEVpR8YGIII7EDroGH6tIj0kGH/w5ISGGUaVJusnTdCskaOudmE7nWaVsUOL742zJk4LzBI/HU+M8lZIijlc5CYJYzGYLyAM+n68WyQ7DBYIgEvKHCUajEMfjGa/XWzvIVps/nIC47gC93hD7/Qm3211TrTbX7YO0Wo6w7S48z8flctVUM9aFuiOWxfJms104joco4prT8aC2Wq2eEUr/qIpGwxamyWBaDJZs9bBU+qc/UDW1qPrU+f8AAAAASUVORK5CYII="
  },
  H = {
   src: e.i(100057).default,
   width: 20,
   height: 20,
   blurWidth: 8,
   blurHeight: 8,
   blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAA70lEQVR42iWJzUoCURxH76tEO1+gQpQocCEMXKhAiCAsC0nNhigxdzm1kMJFQZtqpc+ioIPMyo+9Ot47d1y4cDPz8/7HxYHDOeztOM7d5ztHPeYDVSlAVYognxSztnUU52ycO7c98yb0vxpQ7X+o1h/IPfM2nJeuHCavM4H/YUE0XiGeClu0+58W6DF5eYLl7zdkOYf1oKfpRx41/ZjIpLH8aULmL7DqdTTdyKnRY8JIBqJmwnspw82eaU6htIvaA+ixmZFwFvwwdKsliOY7pMat3oPaMLVvs3psh49Se/YifRDMjQQI8qmRdOqxXb4BfCOrbb/dkOMAAAAASUVORK5CYII="
  },
  B = {
   src: e.i(995448).default,
   width: 342,
   height: 220,
   blurWidth: 8,
   blurHeight: 5,
   blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAFCAYAAAB4ka1VAAAAnklEQVR42hXMPwqDMBgF8JxAryL0EGK2SFYVJxdRh/5JLtczFLq5RJ2aoS0Y/QJNIPUb3vB+Dx7JsiwSQqRSSna9SXa+CHZ0TEopjUhVVcmyLMpaC89pg/vjA/sOgFbXdUKKojhprV/e+/A1v6DfW3DOBTTcSFmWyTzPyhgDSk0wjiOs6wpo+E4YY/EwDLTve962LW+ahnddx9HyPI//qydhxmgAOK4AAAAASUVORK5CYII="
  },
  W = {
   src: e.i(427823).default,
   width: 386,
   height: 219,
   blurWidth: 8,
   blurHeight: 5,
   blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAFCAYAAAB4ka1VAAAAmklEQVR42j3GzwqCMBzA8T2CvY9F6zDQgxdfQe23xD8vWhBUEJ20bbakLYQV1mHtIB0+fL8oDMNZXde4qiriSsqyJNPjIAg8lOc5FkJwrfWglPpjjLOiKBaIUkoapoabfFhj3nYcv9a8PnZ76J8AmxUCgOXxdG7bK9ddJ7WUvetd7/aXBoDOURRFXpIkvoPTNJ1kOMvWfhzH3g+D9WDPrf62vwAAAABJRU5ErkJggg=="
  },
  Q = {
   minWidth: "50%",
   maxWidth: "70%",
   maxHeight: "220px"
  },
  J = {
   microphone: {
    name: "microphone.name",
    purpose: "microphone.purpose",
    icon: K
   },
   screenRecording: {
    name: "screen.name",
    purpose: "screen.purpose",
    icon: H
   },
   accessibility: {
    name: "accessibility.name",
    purpose: "accessibility.purpose",
    icon: G
   }
  },
  _ = {
   "microphone:prompt": {
    mac: {
     image: B,
     imageStyle: Q
    }
   },
   "microphone:settings": {
    mac: {
     image: B,
     imageStyle: Q
    },
    windows: {
     image: Y
    }
   },
   "screenRecording:settings": {
    mac: {
     image: W,
     imageStyle: Q
    }
   },
   "screenRecording:prompt": {
    mac: {
     image: W,
     imageStyle: Q
    }
   },
   "accessibility:settings": {
    mac: {
     image: V,
     imageStyle: Q
    }
   },
   "accessibility:prompt": {
    mac: {
     image: V,
     imageStyle: Q
    }
   },
   complete: {
    mac: {
     image: F,
     imageStyle: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      objectPosition: "top",
      marginTop: "0px",
      display: "block"
     }
    }
   }
  };

 function q(e) {
  let t = _[e.key],
   i = {
    ...t.mac
   };
  return e.isWindows && t.windows && Object.assign(i, t.windows), {
   ...i,
   frameHeight: 244
  }
 }
 let X = F.src,
  Z = [];

 function $(e) {
  return 0 === e.length ? Promise.resolve() : Promise.all(e.map(e => {
   let t = new window.Image;
   return Z.push(t), t.src = e, (t.complete ? Promise.resolve() : new Promise(e => {
    t.onload = () => e(), t.onerror = () => e()
   })).then(() => t.decode?.() ?? Promise.resolve()).then(() => void 0).catch(() => void 0)
  })).then(() => void 0)
 }
 let ee = null,
  et = !1;

 function ei() {
  return et
 }
 var es = e.i(341331);

 function en({
  ctaLabel: e,
  onCta: i,
  ctaTestId: s
 }) {
  let n = (0, m.r)("desktop.permissions");
  return (0, t.jsx)("div", {
   className: "flex flex-col items-center gap-4 w-full mt-2",
   children: (0, t.jsx)(es.f, {
    onClick: i,
    "data-testid": s,
    children: n(e)
   })
  })
 }
 var er = e.i(25278);

 function ea({
  artwork: e,
  listIndex: s,
  pool: n
 }) {
  let r = (0, m.r)("desktop.permissions"),
   a = (0, o.useRef)(null),
   l = (0, o.useRef)(null),
   [c, d] = (0, o.useState)(null),
   [p, A] = (0, o.useState)(null),
   [g, f] = (0, o.useState)(null),
   [h, y] = (0, o.useState)(!1),
   w = function(e) {
    let t = new Set,
     i = [];
    for (let s of e) t.has(s.image.src) || (t.add(s.image.src), i.push(s));
    return i
   }([...n, e]),
   b = e.image,
   E = e.imageStyle;
  (0, o.useLayoutEffect)(() => {
   let e = {
     key: b.src,
     image: b,
     imageStyle: E
    },
    t = l.current;
   if (t?.key === e.key) {
    a.current = s;
    return
   }
   if (!t) {
    l.current = e, a.current = s, d(e);
    return
   }
   let i = a.current;
   a.current = s, l.current = e, A(t), d(e), f(i === s ? null : null === s && null !== i ? "down" : null === i || null === s ? null : s > i ? "down" : "up"), y(!1);
   let n = requestAnimationFrame(() => y(!0)),
    r = setTimeout(() => {
     A(null), f(null), y(!1)
    }, 600);
   return () => {
    cancelAnimationFrame(n), clearTimeout(r)
   }
  }, [b, E, s]);
  let P = e.frameHeight,
   S = null === c && null === p,
   v = null !== p;
  return (0, t.jsxs)("div", {
   className: "relative flex items-center justify-center w-full overflow-hidden",
   style: {
    height: P,
    minHeight: P,
    background: "linear-gradient(to bottom, var(--color-surface-default, #FFFFFF) 0%, #b5c7ff 100%)"
   },
   children: [S && (0, t.jsx)(u.l, {
    className: "relative z-10 w-full",
    style: {
     minHeight: e.imageStyle?.maxHeight,
     marginTop: "24px",
     ...e.imageStyle
    }
   }), w.map(e => {
    let s = e.image.src,
     n = c?.key === s,
     a = p?.key === s,
     o = n || a;
    return (0, t.jsx)("img", {
     src: e.image.src,
     alt: n ? r("image_alt") : "",
     "aria-hidden": !n,
     className: (0, i.P)("absolute inset-x-0 mx-auto pointer-events-none", a && "z-10", n && "z-20", !o && "opacity-0", a && h && "transition-[transform,opacity]", a && h && "down" === g && "translate-y-full", a && h && "up" === g && "-translate-y-full", a && (h ? "opacity-0" : "translate-y-0 opacity-100"), n && h && "transition-transform", n && v && !h && "down" === g && "translate-y-full", n && v && !h && "up" === g && "-translate-y-full", n && (h || !v) && "translate-y-0 opacity-100"),
     style: {
      height: "auto",
      marginTop: "24px",
      ...a && h ? {
       transitionDuration: "600ms, 400ms",
       transitionTimingFunction: "ease-in",
       willChange: "transform, opacity"
      } : void 0,
      ...n && h ? {
       transitionDuration: "600ms",
       transitionTimingFunction: "cubic-bezier(0.22, 1.20, 0.36, 1)",
       willChange: "transform"
      } : void 0,
      ...e.imageStyle
     }
    }, s)
   })]
  })
 }

 function eo({
  permissionId: e,
  presentation: s,
  isSatisfied: n,
  isSelected: r,
  onSelect: a,
  onEnable: l,
  ctaTestId: c
 }) {
  let u = (0, m.r)("desktop.permissions"),
   [d, p] = (0, o.useState)(n),
   [A, g] = (0, o.useState)(!1);
  return (0, o.useEffect)(() => {
   if (!n) return void p(!1);
   let e = requestAnimationFrame(() => p(!0));
   return () => cancelAnimationFrame(e)
  }, [n]), (0, o.useEffect)(() => {
   if (!r || n) return void g(!1);
   let e = requestAnimationFrame(() => g(!0));
   return () => cancelAnimationFrame(e)
  }, [r, n]), (0, t.jsxs)("div", {
   role: n ? void 0 : "button",
   tabIndex: n ? void 0 : 0,
   onClick: n ? void 0 : a,
   onKeyDown: n ? void 0 : e => {
    ("Enter" === e.key || " " === e.key) && (e.preventDefault(), a())
   },
   className: (0, i.P)("flex items-center justify-between gap-4 w-full p-4 rounded-[20px] border transition-[border-color] ease-in-out", r ? "border-default" : "border-transparent", !n && "cursor-pointer hover:bg-palette-gray-100"),
   style: {
    transitionDuration: "700ms"
   },
   "data-testid": `desktop-permissions-row-${e}`,
   "data-selected": r ? "true" : "false",
   children: [(0, t.jsxs)("div", {
    className: (0, i.P)("flex flex-1 items-center gap-4 min-w-0 transition-opacity ease-in-out", n ? "opacity-50" : "opacity-100"),
    style: {
     transitionDuration: "700ms"
    },
    children: [(0, t.jsx)("div", {
     className: "flex items-center justify-center shrink-0 size-[46px] rounded-xl bg-secondary",
     children: (0, t.jsx)("img", {
      src: s.icon.src,
      alt: "",
      className: "size-5 rounded-md"
     })
    }), (0, t.jsxs)("div", {
     className: "flex flex-col gap-0.5 min-w-0",
     children: [(0, t.jsx)("div", {
      className: "text-md font-semibold text-default",
      children: u(s.name)
     }), (0, t.jsx)("div", {
      className: "text-sm text-muted",
      children: u(s.purpose)
     })]
    })]
   }), n ? (0, t.jsx)(er.f, {
    className: (0, i.P)("shrink-0 size-5 transition-opacity ease-in-out", d ? "opacity-100" : "opacity-0"),
    style: {
     transitionDuration: "700ms"
    },
    "data-testid": "desktop-permissions-row-granted-check"
   }) : r && (0, t.jsx)(es.f, {
    size: "sm",
    onClick: e => {
     e.stopPropagation(), l()
    },
    className: (0, i.P)("shrink-0 transition-opacity ease-in-out", A ? "opacity-100" : "opacity-0"),
    style: {
     transitionDuration: "700ms"
    },
    "data-testid": c,
    children: u("enable_button")
   })]
  })
 }

 function el({
  onClose: e,
  isOpen: s = !0,
  isTriggeredByRecording: l = !1
 }) {
  let c = (0, m.r)("desktop.permissions"),
   {
    isWindows: g,
    isDesktop: f
   } = (0, p.z)(),
   h = f && g,
   y = function({
    isTriggeredByRecording: e = !1,
    isOpen: t = !0,
    onClose: i,
    isWindows: s
   }) {
    let l, c = function() {
      let {
       isWindows: e
      } = (0, p.z)(), t = (0, a.f)(), {
       microphonePermission: i
      } = (0, a.y)(L.f), s = v(i), n = "granted" === s, {
       awaitingRestart: r,
       markAwaitingRestart: l
      } = N("microphone", n), c = e || "notDetermined" !== s ? "settings" : "prompt", u = (0, o.useCallback)(e => {
       t.set(L.f, {
        ...t.get(L.f),
        microphonePermission: e
       })
      }, [t]), {
       arm: d
      } = j(async () => {
       if (!e && "settings" === c) return l(), v(t.get(L.f).microphonePermission);
       let i = await (0, A.w)("checkMicrophonePermission") ? "granted" : "denied";
       return u(i), i
      }, {
       onStatus: e => {
        ("granted" === e || "denied" === e) && u(e)
       }
      }), m = (0, o.useCallback)(async () => {
       u(await (0, A.w)("checkMicrophonePermission") ? "granted" : "denied")
      }, [u]), g = (0, o.useCallback)(() => {
       if ("prompt" === c) {
        (0, A.w)("requestMicrophonePermission"), d();
        return
       }
       window.location.href = e ? "ms-settings:privacy-microphone" : "x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone", d()
      }, [d, e, c]), f = n || r;
      return (0, o.useMemo)(() => ({
       id: "microphone",
       status: s,
       phase: c,
       isApplicable: !0,
       isGranted: n,
       isSatisfied: f,
       awaitingRestart: r,
       canSkip: !1,
       request: g,
       refresh: m
      }), [r, n, f, c, m, g, s])
     }(),
     u = function() {
      let {
       isDesktop: e,
       isWindows: t
      } = (0, p.z)(), i = (0, a.f)(), {
       screenPermission: s
      } = (0, a.y)(L.f), n = v(s), r = "granted" === n, {
       awaitingRestart: l,
       markAwaitingRestart: c
      } = N("screenRecording", r), [u, d] = (0, o.useState)(!1), m = e && !t, A = u ? "settings" : "prompt";
      (0, o.useEffect)(() => {
       if ("unknown" === n) return;
       let e = !1;
       return (async () => {
        if ("notDetermined" === n || r) {
         await I.clearScreenRegistered(), e || d(!1);
         return
        }
        let t = await I.hasScreenRegistered();
        e || d(t)
       })(), () => {
        e = !0
       }
      }, [r, n]);
      let {
       arm: g
      } = j(async () => (c(), v(i.get(L.f).screenPermission))), f = (0, o.useCallback)(async () => {}, []), h = (0, o.useCallback)(() => {
       if (!u) {
        I.markScreenRegistered(), d(!0), M(), g();
        return
       }
       M(), window.location.href = T, g()
      }, [g, u]), y = r || l;
      return (0, o.useMemo)(() => ({
       id: "screenRecording",
       status: n,
       phase: A,
       isApplicable: m,
       isGranted: r,
       isSatisfied: y,
       awaitingRestart: l,
       canSkip: !1,
       request: h,
       refresh: f
      }), [l, m, r, y, A, f, h, n])
     }(),
     d = function(e = {}) {
      let {
       isTriggeredByRecording: t = !1,
       isOpen: i = !0
      } = e, {
       isDesktop: s,
       isWindows: n,
       isAccessibilityPermissionFlowEnabled: r
      } = (0, p.z)(), l = (0, a.f)(), {
       accessibilityPermission: c
      } = (0, a.y)(L.f), u = v(c), d = "granted" === u, [m, g] = (0, o.useState)(!1), f = s && !n && r && !t, h = (0, o.useCallback)(() => {
       "granted" !== l.get(L.f).accessibilityPermission && l.set(L.f, {
        ...l.get(L.f),
        accessibilityPermission: "granted"
       })
      }, [l]), y = (0, o.useCallback)(() => {
       "denied" !== l.get(L.f).accessibilityPermission && l.set(L.f, {
        ...l.get(L.f),
        accessibilityPermission: "denied"
       })
      }, [l]), w = (0, o.useCallback)(async () => {
       await (0, A.w)("checkAccessibilityPermission") ? h(): y()
      }, [y, h]), {
       request: b,
       stop: E
      } = U({
       onGranted: h,
       legacyCheckOnReturn: "always",
       onDenied: y
      });
      (0, o.useEffect)(() => {
       i && f || E()
      }, [E, f, i]);
      let P = (0, o.useCallback)(async () => {
        E(), await (0, A.w)("checkAccessibilityPermission") && h(), I.writeSeenDismissed(), g(!0)
       }, [h, E]),
       S = d || m;
      return (0, o.useMemo)(() => ({
       id: "accessibility",
       status: u,
       phase: "settings",
       isApplicable: f,
       isGranted: d,
       isSatisfied: S,
       awaitingRestart: !1,
       canSkip: !0,
       request: b,
       skip: P,
       refresh: w
      }), [f, d, S, w, b, P, u])
     }({
      isTriggeredByRecording: e,
      isOpen: t
     }),
     m = (0, o.useMemo)(() => [c, u, d], [c, u, d]),
     {
      flowState: g,
      seenState: f,
      setSeenState: h,
      isLoaded: y,
      hasAppRestarted: w
     } = k(),
     b = y && null !== g && m.filter(e => e.isApplicable).every(e => "unknown" !== e.status),
     E = (0, o.useRef)(null);
    b && null === E.current && null !== g && (E.current = function(e, t) {
     let i = new Map(t.map(e => [e.id, e])),
      s = {},
      n = {};
     for (let t of x) {
      let r = i.get(t);
      s[t] = e !== P.COMPLETED || "accessibility" === t ? "initial" : "turnoff", n[t] = r?.isGranted ?? !1
     }
     return {
      reasonByPermission: s,
      grantedAtEntry: n,
      actionsRequiredAtEntry: t.filter(e => e.isApplicable && !e.isGranted).length
     }
    }(g, m));
    let C = E.current,
     D = (l = m.find(e => e.isApplicable && !e.isSatisfied)) ? {
      kind: "permission",
      id: l.id
     } : {
      kind: "complete"
     },
     R = D.kind,
     O = "permission" === D.kind ? D.id : void 0,
     V = w();
    (0, o.useEffect)(() => {
     !b || !g || "complete" === R || g === P.COMPLETED || f === S.DISMISSED || "permission" === R && "accessibility" === O && c.isGranted && u.isGranted || I.writePendingReset()
    }, [g, b, c.isGranted, u.isGranted, f, O, R]);
    let F = c.awaitingRestart || u.awaitingRestart || I.hasAnyAwaitingRestart();
    (0, o.useEffect)(() => {
     !b || F || ("complete" !== R || g !== P.COMPLETED) && f !== S.DISMISSED || e || i?.()
    }, [F, g, b, e, i, f, R]);
    let Y = function(e) {
      let {
       controllers: t,
       entry: i,
       step: s,
       isWindows: a,
       hasRestarted: l,
       accessibilityApplicable: c,
       enabled: u
      } = e, d = (0, o.useRef)(new Set), m = (0, o.useRef)(!1);
      (0, o.useEffect)(() => {
       u && i && "complete" === s.kind && (m.current || (m.current = !0, (0, r.z)((0, n.Jm)({
        RestartState: l ? "HaveRestarted" : "HaventRestarted"
       }))))
      }, [u, i, l, s.kind]);
      let p = (0, o.useCallback)(e => {
        if (!u || !i || !e) return;
        let s = t.find(t => t.id === e);
        if (!s || s.isSatisfied) return;
        let o = z(s, a);
        if (!o) return;
        let l = `${e}:${s.phase}`;
        d.current.has(l) || (d.current.add(l), (0, r.z)((0, n.rh)({
         PermissionPromptType: o,
         PermissionPromptReason: i.reasonByPermission[e]
        })))
       }, [t, u, i, a]),
       A = (0, o.useCallback)(e => {
        if (!i) return;
        let t = z(e, a);
        t && (0, r.z)((0, n.VY)({
         UIElementID: "enableAccess",
         PermissionPromptType: t,
         PermissionPromptReason: i.reasonByPermission[e.id]
        }))
       }, [i, a]),
       g = (0, o.useCallback)(() => {
        i && (0, r.z)((0, n.VY)({
         UIElementID: "skipDesktopAccessibilityPermission",
         PermissionPromptType: "accessibility",
         PermissionPromptReason: i.reasonByPermission.accessibility
        }))
       }, [i]),
       f = (0, o.useCallback)(() => {
        (0, r.z)((0, n.VY)({
         UIElementID: "startUsingOtter"
        })), (0, r.z)((0, n.re)({
         PermissionPromptType: "microphoneSystem",
         PermissionPromptReason: n.CF.initial
        })), a || (0, r.z)((0, n.re)({
         PermissionPromptType: "systemAudioAndScreen",
         PermissionPromptReason: n.CF.initial
        })), c && (0, r.z)((0, n.re)({
         PermissionPromptType: "accessibility",
         PermissionPromptReason: n.CF.initial
        }))
       }, [c, a]),
       h = (0, o.useCallback)(() => {
        (0, r.z)((0, n.VY)({
         UIElementID: "restartToUseOtter"
        }))
       }, []);
      return (0, o.useMemo)(() => ({
       onPermissionSelected: p,
       trackEnableAccess: A,
       trackSkipAccessibility: g,
       trackStartUsingOtter: f,
       trackRestartToUseOtter: h
      }), [p, A, g, f, h])
     }({
      controllers: m,
      entry: C,
      step: D,
      isWindows: s,
      hasRestarted: V,
      accessibilityApplicable: d.isApplicable,
      enabled: b && null !== C && !e
     }),
     G = c.isGranted && (!u.isApplicable || u.isGranted);
    return {
     controllers: m,
     microphone: c,
     screenRecording: u,
     accessibility: d,
     step: D,
     entry: C,
     isEntryReady: b,
     flowState: g,
     seenState: f,
     setSeenState: h,
     hasRestarted: V,
     shouldUseStartButton: G,
     telemetry: Y
    }
   }({
    isTriggeredByRecording: l,
    isOpen: s,
    onClose: e,
    isWindows: h
   }),
   w = "permission" === y.step.kind ? y.step.id : null,
   [b, E] = (0, o.useState)(null),
   C = function(e, t, i) {
    if (null == e) return i;
    let s = t.find(t => t.id === e);
    return s && !s.isSatisfied ? e : i
   }(b, y.controllers, w);
  if ((0, o.useEffect)(() => {
    if (!b) return;
    let e = y.controllers.find(e => e.id === b);
    e?.isSatisfied && E(null)
   }, [y.controllers, b]), (0, o.useEffect)(() => {
    y.telemetry.onPermissionSelected(C)
   }, [y.telemetry, C]), !s) return null;
  if (!y.isEntryReady || !y.entry) return (0, t.jsxs)("div", {
   className: "flex flex-col items-center gap-4 w-full py-8",
   children: [(0, t.jsx)(u.l, {
    className: "w-full max-w-[300px] h-[145px]"
   }), (0, t.jsx)(u.l, {
    className: "w-64 h-8"
   }), (0, t.jsx)(u.l, {
    className: "w-80 h-4"
   })]
  });
  let {
   step: D,
   controllers: R,
   telemetry: O
  } = y, V = R.filter(e => e.isApplicable), F = "complete" === D.kind, Y = C ? R.find(e => e.id === C) : void 0, G = q({
   key: F ? "complete" : `${C??D.id}:${Y?.phase??"settings"}`,
   isWindows: h
  }), K = [...V.map(e => q({
   key: `${e.id}:${e.phase}`,
   isWindows: h
  })), q({
   key: "complete",
   isWindows: h
  })];
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsxs)("div", {
    className: (0, i.P)("relative w-full", F && "border-subtle border-b-[1px]"),
    children: [(0, t.jsx)("button", {
     type: "button",
     onClick: () => {
      I.writeSeenDismissed(), y.setSeenState(S.DISMISSED), e?.()
     },
     className: "absolute top-2 right-2 z-50 text-subtle hover:text-default hover:bg-palette-gray-100 rounded-full p-1 transition-all cursor-pointer",
     "aria-label": c("close_button_aria_label"),
     "data-testid": "desktop-permissions-dialog-close-button",
     children: (0, t.jsx)(d.f, {
      className: "w-4 h-4"
     })
    }), (0, t.jsx)(ea, {
     artwork: G,
     pool: K,
     listIndex: (() => {
      if (F || !C) return null;
      let e = V.findIndex(e => e.id === C);
      return e >= 0 ? e : null
     })()
    })]
   }), (0, t.jsxs)("div", {
    className: "flex flex-col items-center gap-5 w-full px-4 pb-6 pt-4",
    children: [(0, t.jsx)("div", {
     className: "flex flex-col items-center gap-2 text-center",
     children: (0, t.jsx)("div", {
      className: "text-xl text-default font-semibold",
      children: F ? c("granted.title_v2") : c("list_title", {
       count: V.length
      })
     })
    }), (0, t.jsx)("div", {
     className: "flex flex-col gap-1 w-full",
     children: V.map(e => (0, t.jsx)(eo, {
      permissionId: e.id,
      presentation: J[e.id],
      isSatisfied: e.isSatisfied,
      isSelected: e.id === C,
      onSelect: () => E(e.id),
      onEnable: () => {
       O.trackEnableAccess(e), e.request()
      },
      ctaTestId: `desktop-permissions-dialog-button-${e.id}-${e.phase}`
     }, e.id))
    }), F && (0, t.jsx)(en, {
     ctaLabel: y.shouldUseStartButton ? "granted.button_start" : "granted.button_restart",
     onCta: () => {
      I.writeCompleted(), I.clearSessionMarker(), y.shouldUseStartButton ? (O.trackStartUsingOtter(), e?.(), I.writeLoggedEventsInitial()) : (O.trackRestartToUseOtter(), (0, A.w)("relaunchApp"))
     },
     ctaTestId: "desktop-permissions-dialog-button-all-permissions-granted"
    })]
   })]
  })
 }

 function ec(e) {
  let [t, i] = (0, o.useState)(ei);
  return (0, o.useEffect)(() => {
   if (!e) return;
   if (ei()) return void i(!0);
   let t = !1;
   return (!ee && (ee = $((function() {
    let e = new Set;
    for (let t of Object.values(J)) e.add(t.icon.src);
    for (let t of Object.values(_)) e.add(t.mac.image.src), t.windows?.image && e.add(t.windows.image.src);
    return [...e]
   })().filter(e => e !== X)).then(() => {
    et = !0, $([X])
   })), Promise.race([ee ?? Promise.resolve(), new Promise(e => {
    setTimeout(e, 2e3)
   })])).then(() => {
    t || i(!0)
   }), () => {
    t = !0
   }
  }, [e]), !e || t
 }
 e.s(["f", 0, ec], 150036);
 var eu = e.i(733498);
 let ed = {
   src: e.i(676797).default,
   width: 1166,
   height: 390,
   blurWidth: 8,
   blurHeight: 3,
   blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAADCAYAAACuyE5IAAAAbklEQVR42gFjAJz/ANrT3P6/veL/rK3n/6ir6P+rreL/xMTk/+Dc4v/p4+D+APTz9v/t7fb/4+Py/9XY7/+HnPb/kJ/s/9LK2//e1Nn/AP7+/v7//////v7+//r7/v/f5v7/1Nbv/8/D1f/azdP+PyRVj0xSdYMAAAAASUVORK5CYII="
  },
  em = {
   src: e.i(256152).default,
   width: 611,
   height: 290,
   blurWidth: 8,
   blurHeight: 4,
   blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAYAAACzzX7wAAAAfklEQVR42jWNvQ6CMBgA++ZGeQpNmrioMQwuDhoXExZmmCAEQin9L1A+HoCPgeGmu+SItuFg3HziwkVCDZEbluOOQUeUBSpUuDFuKMYX6+G8wRXQtocr6SR8ajYmZcVeGDxQ3jfywr/TbPyTXtqv1D7VZvrhKt6DToZnw0O8AphVa8ZdtLMHAAAAAElFTkSuQmCC"
  },
  ep = {
   src: e.i(194935).default,
   width: 604,
   height: 384,
   blurWidth: 8,
   blurHeight: 5,
   blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAFCAYAAAB4ka1VAAAAsElEQVR42gGlAFr/AKytryvKy89Vy8zQVb7Ez2C1v89nysvQVsvM0FWtrrArALO0t0bt7/WA7e/1gMLU9aqtxe3O6ezzhe3v9YC1trlGALS1uEbs7vSJ6+3ymeLn8aLd4uys6uzxm+zu9Iq0tbhGALO0t0Xr7fOA6evwidnb36LU1tqo5+nujOvt84CztLdFAJmZmh2foKM5n6CjO5qbnUKUlZZKnZ6gPqChozmam5wd7A1uzBh0yn0AAAAASUVORK5CYII="
  },
  eA = {
   src: e.i(782823).default,
   width: 611,
   height: 290,
   blurWidth: 8,
   blurHeight: 4,
   blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAYAAACzzX7wAAAAfElEQVR42jXKvQ6CMBRA4b65kfgSmjRxUWMYXBw0LiYuzLIRQkhpuf2llMsDcBkYvukcZlzakUz2/gAmZn6Y9xtLjWmHXOl0EdJyGk8u4HElNfJW4Zl1gK9GxF9ViwcNN4rXVVmFZ/GPX6bAvcGEwtjxY/2Ub0MH6d7KlC+XyWvGcFRyOAAAAABJRU5ErkJggg=="
  },
  eg = {
   src: e.i(237400).default,
   width: 348,
   height: 278,
   blurWidth: 0,
   blurHeight: 0
  },
  ef = {
   src: e.i(434504).default,
   width: 611,
   height: 290,
   blurWidth: 8,
   blurHeight: 4,
   blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAYAAACzzX7wAAAAf0lEQVR42jXLuwqDMBQG4Ly5UH2KQqBLW4pDlw4tXQpdnHUTEcnFY3IS9JgXMCoO3/JfmEFKrKOTBpeq3mU7zDT41OCUsAED7we6CmV5DM7xsJEw806HC5MQ3q0Y/3UjnrG4ow+3VVX7V1GOP6YBP2B8Yez0tW7Oj4EEenSK8gV2k2t1f+oDxQAAAABJRU5ErkJggg=="
  };
 var eh = e.i(681022);
 let ey = {
   1: "microphone-prompt",
   2: "microphone-toggle",
   3: "screen-toggle",
   4: "accessibility-toggle",
   5: "all-permissions-granted"
  },
  ew = {
   3: "systemAudioAndScreen",
   1: "microphoneSystem",
   2: "microphoneSettings",
   4: "accessibility"
  },
  eb = {
   1: {
    mac: ep
   },
   2: {
    mac: eA,
    windows: eg
   },
   3: {
    mac: ef
   },
   4: {
    mac: em
   },
   5: {
    mac: ed
   }
  };

 function eE(e, t, i) {
  if (t) return "granted" === e.microphonePermission ? 5 : 2;
  let s = "granted" === e.microphonePermission,
   n = "granted" === e.screenPermission,
   r = "granted" === e.accessibilityPermission;
  return s && n ? i && !r ? 4 : 5 : "denied" === e.microphonePermission ? 2 : "granted" !== e.microphonePermission ? 1 : s && !n ? 3 : 5
 }

 function eP({
  onClose: e,
  isOpen: s = !0,
  isTriggeredByRecording: l = !1,
  autoJoinPrompt: c,
  autoJoinIntroType: h = "NoAutoJoin"
 }) {
  let y = (0, m.r)("desktop.permissions"),
   v = (0, a.y)(L.f),
   {
    isDesktop: x,
    isWindows: C,
    isAccessibilityPermissionFlowEnabled: D
   } = (0, p.z)(),
   R = (0, a.f)(),
   {
    flowState: I,
    seenState: N,
    setSeenState: j,
    isLoaded: O,
    hasAppRestarted: z
   } = k(),
   M = !C,
   V = x && C,
   F = x && M,
   Y = F && D,
   [G, K] = (0, o.useState)(!1),
   [H, B] = (0, o.useState)(void 0),
   [W, Q] = (0, o.useState)(!1),
   [J, _] = (0, o.useState)({
    1: null,
    2: null,
    3: null,
    4: null,
    5: null
   }),
   [q, X] = (0, o.useState)(!1),
   [Z, $] = (0, o.useState)(!1),
   [ee, et] = (0, o.useState)(!1),
   [ei, en] = (0, o.useState)(!1),
   er = (0, o.useRef)(!1),
   ea = (0, o.useCallback)(() => {
    er.current || (er.current = !0, "granted" !== R.get(L.f).accessibilityPermission && R.set(L.f, {
     ...R.get(L.f),
     accessibilityPermission: "granted"
    }), I === P.COMPLETED && ((0, A.w)("updateLocalConfig", {
     key: g,
     value: P.COMPLETED
    }), (0, A.w)("updateLocalConfig", {
     key: `${g}_timestamp`,
     value: Date.now()
    }), (0, A.w)("updateLocalConfig", {
     key: b,
     value: E.INITIAL
    })))
   }, [I, R]),
   {
    request: eo,
    stop: el,
    isWaiting: ec
   } = U({
    onGranted: ea,
    legacyCheckOnReturn: (I !== P.COMPLETED || "granted" !== v.microphonePermission || "granted" !== v.screenPermission) && "once",
    onDenied: () => {
     "denied" !== R.get(L.f).accessibilityPermission && R.set(L.f, {
      ...R.get(L.f),
      accessibilityPermission: "denied"
     })
    }
   });
  (0, o.useEffect)(() => {
   s && Y && !ei && "granted" === v.microphonePermission && "granted" === v.screenPermission && "granted" === v.accessibilityPermission && ec() && (el(), ea())
  }, [v, ea, ei, Y, s, ec, el]);
  let eu = async () => {
   el(), (0, r.z)((0, n.VY)({
    UIElementID: "skipDesktopAccessibilityPermission",
    PermissionPromptType: n.zc.accessibility,
    PermissionPromptReason: "initial"
   })), await (0, A.w)("checkAccessibilityPermission") && ea(), (0, A.w)("updateLocalConfig", {
    key: w,
    value: S.DISMISSED
   }), en(!0)
  };
  (0, o.useEffect)(() => {
   5 === eE(v, V, Y) && K(!0), "granted" !== v.microphonePermission && "granted" !== v.screenPermission && I === P.COMPLETED && Q(!0)
  }, []), (0, o.useEffect)(() => {
   if (!O) return;
   let t = eE(v, V, Y);
   ei && 4 === t && (t = 5);
   let i = 1 === H && 2 === t || 2 === H && 1 === t;
   t !== H && void 0 !== H ? ($(!0), et(!i), setTimeout(() => {
    B(t), setTimeout(() => {
     $(!1), et(!1)
    }, 50)
   }, .5 * eh.d)) : B(t), I !== P.COMPLETED && 5 !== t && N !== S.DISMISSED && (4 !== t || "granted" !== v.microphonePermission || "granted" !== v.screenPermission) ? (sessionStorage.setItem(f, "true"), (0, A.w)("updateLocalConfig", {
    key: g,
    value: P.PENDING_RESET
   })) : (5 !== t || I !== P.COMPLETED) && N !== S.DISMISSED || l || e?.()
  }, [v, e, O, N, Y, ei]), (0, o.useEffect)(() => {
   F && 3 === H && (0, A.w)("checkSystemAudioPermission")
  }, [H, F]);
  let ed = s && 4 === H && !ei && 4 === eE(v, V, Y);

  function em() {
   (0, A.w)("relaunchApp")
  }(0, o.useEffect)(() => {
   ed || el()
  }, [ed, el]), (0, o.useEffect)(() => {
   if (H)
    if (5 !== H) {
     let e = 4 === H && I === P.COMPLETED;
     (0, r.z)((0, n.rh)({
      PermissionPromptType: ew[H],
      PermissionPromptReason: I !== P.COMPLETED || e ? "initial" : "turnoff"
     }))
    } else(0, r.z)((0, n.Jm)({
     IntroType: h,
     RestartState: z() ? "HaveRestarted" : "HaventRestarted"
    }))
  }, [H, I]), (0, o.useEffect)(() => {
   let e = {
     1: null,
     2: null,
     3: null,
     4: null,
     5: null
    },
    t = function(e, t) {
     if (e) return [2, 5];
     let i = [1, 2, 3];
     return t && i.push(4), i.push(5), i
    }(V, Y),
    i = 0,
    s = t.length;
   if (0 === s) return void X(!0);
   for (let n of (X(!1), t)) {
    let t = new window.Image;
    t.onload = () => {
     e[n] = t, ++i === s && (_(e), X(!0))
    }, t.onerror = () => {
     ++i === s && (_(e), X(!0))
    }, t.src = function(e, t) {
     let i = eb[e];
     return (t && i.windows ? i.windows : i.mac).src
    }(n, V)
   }
  }, [V, Y]);
  let ep = Y && I === P.COMPLETED && "granted" === v.microphonePermission && "granted" === v.screenPermission && "granted" === v.accessibilityPermission,
   eA = G || z() || ep,
   eg = {
    1: {
     imageStyle: {
      maxHeight: "145px",
      maxWidth: "300px"
     },
     title: y("microphone.title"),
     description: y("microphone.description"),
     buttonText: y("microphone.button"),
     buttonFunc: () => {
      (0, r.z)((0, n.VY)({
       UIElementID: "enableAccess",
       PermissionPromptType: n.zc.microphoneSystem,
       PermissionPromptReason: "initial"
      })), (0, A.w)("requestMicrophonePermission");
      let e = async () => {
       let t = await (0, A.w)("checkMicrophonePermission");
       R.set(L.f, {
        ...R.get(L.f),
        microphonePermission: t ? "granted" : "denied"
       }), window.removeEventListener("focus", e)
      };
      window.addEventListener("focus", e)
     }
    },
    2: {
     imageStyle: {
      maxHeight: "145px",
      maxWidth: "300px"
     },
     title: y("microphone.title"),
     description: y("microphone.description"),
     buttonText: y("microphone.button"),
     buttonFunc: () => {
      if ((0, r.z)((0, n.VY)({
        UIElementID: "enableAccess",
        PermissionPromptType: V ? n.zc.microphoneSystem : n.zc.microphoneSettings,
        PermissionPromptReason: "initial"
       })), V ? window.location.href = "ms-settings:privacy-microphone" : window.location.href = "x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone", F && I === P.COMPLETED && "granted" === v.screenPermission) return;
      let t = async () => {
       V ? await (0, A.w)("checkMicrophonePermission") && (R.set(L.f, {
        ...R.get(L.f),
        screenPermission: "granted",
        microphonePermission: "granted"
       }), window.removeEventListener("focus", t), I === P.PENDING_RESET && (await (0, A.w)("updateLocalConfig", {
        key: g,
        value: P.COMPLETED
       }), await (0, A.w)("updateLocalConfig", {
        key: `${g}_timestamp`,
        value: Date.now()
       }), e?.())) : (R.set(L.f, {
        ...R.get(L.f),
        microphonePermission: "granted"
       }), window.removeEventListener("focus", t))
      };
      window.addEventListener("focus", t)
     }
    },
    3: {
     imageStyle: {
      maxHeight: "145px",
      maxWidth: "300px"
     },
     title: y("screen.title"),
     description: y("screen.description"),
     buttonText: y("screen.button"),
     buttonFunc: () => {
      var e;
      let t, i;
      if ((0, r.z)((0, n.VY)({
        UIElementID: "enableAccess",
        PermissionPromptType: n.zc.systemAudioAndScreen,
        PermissionPromptReason: "initial"
       })), e = () => {
        (0, A.w)("checkSystemAudioPermission")
       }, t = !1, i = () => {
        t = !0
       }, window.addEventListener("blur", i), Promise.resolve(e()).finally(() => {
        window.setTimeout(() => {
         window.removeEventListener("blur", i), t || (window.location.href = T)
        }, 3e3)
       }), I === P.COMPLETED && "granted" === v.microphonePermission) return;
      let s = () => {
       R.set(L.f, {
        ...R.get(L.f),
        screenPermission: "granted"
       }), window.removeEventListener("focus", s)
      };
      window.addEventListener("focus", s)
     }
    },
    4: {
     imageStyle: {
      maxHeight: "145px",
      maxWidth: "300px"
     },
     title: y("accessibility.title"),
     description: y("accessibility.description"),
     buttonText: y("accessibility.button"),
     buttonFunc: () => {
      (0, r.z)((0, n.VY)({
       UIElementID: "enableAccess",
       PermissionPromptType: n.zc.accessibility,
       PermissionPromptReason: "initial"
      })), er.current = !1, eo()
     }
    },
    5: {
     imageStyle: {
      maxHeight: "192px",
      marginTop: "0px",
      width: "580px"
     },
     title: y("granted.title"),
     description: y("granted.description"),
     buttonText: y(eA ? "granted.button_start" : "granted.button_restart"),
     buttonFunc: () => {
      let t = z();
      (0, A.w)("updateLocalConfig", {
       key: g,
       value: P.COMPLETED
      }), (0, A.w)("updateLocalConfig", {
       key: `${g}_timestamp`,
       value: Date.now()
      }), sessionStorage.removeItem(f), t || G || ep ? ((0, r.z)((0, n.VY)({
       UIElementID: "startUsingOtter"
      })), e?.(), (0, r.z)((0, n.re)({
       PermissionPromptType: n.zc.microphoneSystem,
       PermissionPromptReason: n.CF.initial
      })), F && (0, r.z)((0, n.re)({
       PermissionPromptType: n.zc.systemAudioAndScreen,
       PermissionPromptReason: n.CF.initial
      })), Y && (0, r.z)((0, n.re)({
       PermissionPromptType: n.zc.accessibility,
       PermissionPromptReason: n.CF.initial
      })), (0, A.w)("updateLocalConfig", {
       key: b,
       value: E.INITIAL
      })) : ((0, r.z)((0, n.VY)({
       UIElementID: "restartToUseOtter"
      })), em())
     }
    }
   };
  if (!H || !s || !O) return null;
  let ef = J[H]?.src,
   ev = V ? I === P.COMPLETED && 2 === H : I === P.COMPLETED && 3 === H || I === P.COMPLETED && 2 === H && "granted" === v.screenPermission,
   ex = (N === S.SEEN_AGAIN || l) && 5 !== H && 4 !== H;
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsxs)("div", {
    className: "relative flex items-center justify-center w-full transition-all duration-500 ease-in-out",
    children: [ex && (0, t.jsx)("button", {
     type: "button",
     onClick: () => {
      el(), (0, A.w)("updateLocalConfig", {
       key: w,
       value: S.DISMISSED
      }), j(S.DISMISSED), e?.()
     },
     className: "absolute top-2 right-2 z-50 text-subtle hover:text-default hover:bg-palette-gray-100 rounded-full p-1 transition-all cursor-pointer",
     "aria-label": y("close_button_aria_label"),
     "data-testid": "desktop-permissions-dialog-close-button",
     children: (0, t.jsx)(d.f, {
      className: "w-4 h-4"
     })
    }), (!q || !ef) && (0, t.jsx)(u.l, {
     className: "w-full",
     style: {
      minHeight: eg[H].imageStyle?.maxHeight,
      marginTop: "24px",
      ...eg[H].imageStyle
     }
    }), ef && (0, t.jsx)("img", {
     src: ef,
     alt: y("image_alt"),
     className: (0, i.P)("transition-all duration-500 ease-in-out transform", q && !Z ? "opacity-100 scale-100" : "opacity-0 scale-95"),
     style: {
      height: "auto",
      marginTop: "24px",
      ...eg[H].imageStyle
     }
    })]
   }), (0, t.jsxs)("div", {
    className: (0, i.P)("flex flex-col max-w-[466px] text-center items-center gap-2 transition-all duration-500 ease-in-out transform", ee ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"),
    children: [(0, t.jsx)("div", {
     className: "text-2xl text-default",
     children: eg[H].title
    }), (0, t.jsx)("div", {
     className: "text-subtle text-md",
     children: eg[H].description
    }), (0, t.jsxs)("div", {
     className: (0, i.P)("flex justify-center gap-3 mt-4", Z ? "opacity-0 scale-95" : "opacity-100 scale-100"),
     children: [4 === H && (0, t.jsx)(es.f, {
      variant: "softNeutral",
      onClick: eu,
      "data-testid": "desktop-permissions-dialog-skip-button",
      children: y("accessibility.skip")
     }), (0, t.jsx)(es.f, {
      onClick: () => {
       eg[H].buttonFunc()
      },
      "data-testid": `desktop-permissions-dialog-button-${ey[H]}`,
      children: eg[H].buttonText
     })]
    }), ev && (0, t.jsx)("div", {
     className: "text-md my-2 text-button-soft-primary-text",
     children: y.rich("restart_prompt", {
      link: e => (0, t.jsx)("button", {
       type: "button",
       className: "underline cursor-pointer font-semibold bg-transparent border-none p-0 text-inherit",
       onClick: em,
       children: e
      })
     })
    }), 5 === H && c && (0, t.jsx)("div", {
     className: (0, i.P)("transition-all duration-700 ease-in-out delay-300", ee ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"),
     children: c
    }), V && (5 === H || I === P.PENDING_RESET) ? (0, t.jsx)("div", {
     className: "h-6"
    }) : I !== P.COMPLETED || W ? (0, t.jsx)(eS, {
     currentStep: H,
     desktopPermissionFlowState: I,
     displayTwoStepFlow: W,
     isDesktopWindows: V,
     isAccessibilityFlowEnabled: Y
    }) : (0, t.jsx)("div", {
     className: "h-6"
    })]
   })]
  })
 }

 function eS({
  currentStep: e,
  displayTwoStepFlow: i,
  isDesktopWindows: s,
  isAccessibilityFlowEnabled: n
 }) {
  return s ? (0, t.jsxs)("div", {
   className: "flex flex-row gap-2 w-full justify-center my-4",
   children: [(0, t.jsx)(eu.f, {
    "data-testid": "permission-flow-progress-bar",
    value: 100,
    size: "sm",
    className: "w-12 h-0.5"
   }), (0, t.jsx)(eu.f, {
    "data-testid": "permission-all-permissions-granted-progress-bar",
    value: 100 * (5 === e),
    size: "sm",
    className: "w-12 h-0.5"
   })]
  }) : (0, t.jsxs)("div", {
   className: "flex flex-row gap-2 w-full justify-center my-4",
   children: [(0, t.jsx)(eu.f, {
    "data-testid": "permission-flow-progress-bar",
    value: 100,
    size: "sm",
    className: "w-12 h-0.5"
   }), (0, t.jsx)(eu.f, {
    "data-testid": "permission-screen-toggle-progress-bar",
    value: 100 * (5 === e || 4 === e || 3 === e),
    size: "sm",
    className: "w-12 h-0.5"
   }), !i && (0, t.jsx)(eu.f, {
    "data-testid": n ? "permission-accessibility-toggle-progress-bar" : "permission-all-permissions-granted-progress-bar",
    value: n ? 100 * (4 === e || 5 === e) : 100 * (5 === e),
    size: "sm",
    className: "w-12 h-0.5"
   })]
  })
 }
 e.s(["f", 0, function({
  autoJoinPrompt: e,
  autoJoinIntroType: u = "NoAutoJoin",
  onClose: d
 }) {
  let [m, A] = (0, o.useState)(!0), g = (0, a.y)(l), f = (0, a.F)(l), {
   isDesktop: h
  } = (0, p.z)(), y = (0, c.I)(), w = (0, c.J)(), b = ec(y);
  if ((0, o.useEffect)(() => {
    if (!g) return;
    let e = g.microphoneDenied ? n.zc.microphone : n.zc.systemAudioAndScreen;
    (0, r.z)((0, n.xw)({
     PermissionPromptType: e,
     PermissionPromptReason: n.CF.initial
    })), (0, r.z)((0, n.rh)({
     PermissionPromptType: e,
     PermissionPromptReason: n.CF.record
    }))
   }, [g]), h && w || y && !b) return null;
  let E = {
   onClose: () => {
    A(!1), null !== g && f(null), d?.()
   },
   isOpen: m,
   isTriggeredByRecording: null !== g
  };
  return (0, t.jsx)(s.f, {
   isOpen: m,
   onOpenChange: () => {},
   Header: (0, t.jsx)(t.Fragment, {}),
   Footer: null,
   action: null,
   className: (0, i.P)("flex flex-col items-center gap-6 w-[597px]", y ? "p-0 transition-none overflow-hidden border-0" : "p-2 transition-all duration-700 ease-in-out"),
   "data-testid": "desktop-permissions-dialog",
   children: y ? (0, t.jsx)(el, {
    ...E
   }) : (0, t.jsx)(eP, {
    ...E,
    autoJoinPrompt: e,
    autoJoinIntroType: u
   })
  })
 }], 705597)
}]);

//# sourceMappingURL=1hkk6e12khahb.js.map