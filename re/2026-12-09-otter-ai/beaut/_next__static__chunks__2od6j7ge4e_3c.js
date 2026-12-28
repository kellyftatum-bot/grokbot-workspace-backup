(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 428663, e => {
 "use strict";
 var t = e.i(941796);
 e.s(["f", 0, function(e, r) {
  var n;
  let i, a = (n = t => new URL(e, t.location.origin).toString(), (i = window) ? n(i) : e),
   o = (0, t.Y)("activateExistingTab", {
    url: a
   });
  o ? o.then(t => {
   t?.activated || r(e)
  }, () => r(e)) : r(e)
 }], 428663)
}, 669158, e => {
 "use strict";
 e.s(["o", () => l, "Q", () => d, "B", () => u]);
 var t = e.i(592116),
  r = e.i(146524),
  n = e.i(469171),
  i = e.i(185710),
  a = e.i(760126),
  o = e.i(822273),
  s = e.i(410086),
  c = e.i(25483);
 let l = {
  AI_CHAT: "chat",
  OUTLINE: "outline",
  COMMENTS: "comments",
  COACH: "coach"
 };

 function u(e) {
  let t = (0, n.g)("sales_coach_experiment", "enabled"),
   {
    data: u
   } = (0, s.f)(),
   {
    data: d
   } = (0, o.t)(e, ["block_summary_display", "block_summary_display_data_retention", "block_transcript_display", "block_transcript_display_data_retention", "speech_outline", "speech_outline_status"]),
   {
    getParam: g
   } = (0, i.$)({
    tab: Object.values(l)
   }),
   m = g(i.B.VIEW) ?? a.w.SUMMARY;
  return (0, r.useMemo)(() => {
   if (!d || !u) return [];
   let e = u.allow_speech_outline || "success" === d.speech_outline_status || (d.speech_outline?.length ?? 0) > 0,
    r = !(0, c.o)(d),
    n = [...u.allow_ai_features ? [l.AI_CHAT] : [], ...e ? [l.OUTLINE] : [], ...r ? [l.COMMENTS] : [], ...t ? [l.COACH] : []];
   return m !== a.w.TRANSCRIPT || (0, c.r)(d) ? n.filter(e => e !== l.OUTLINE) : n
  }, [t, u, d, m])
 }

 function d() {
  let e = (0, t.r)("conversation.sidebar_tabs");
  return t => {
   switch (t) {
    case l.AI_CHAT:
     return e("ai_chat");
    case l.OUTLINE:
     return e("outline");
    case l.COMMENTS:
     return e("comments");
    case l.COACH:
     return e("coach")
   }
  }
 }
}, 521523, 958e3, 804231, 173731, 998997, 752235, 166696, 870058, e => {
 "use strict";
 e.s([], 521523), e.s(["G", () => N, "s", () => O, "v", () => L, "e", () => U, "x", () => D, "W", () => w, "F", () => x, "E", () => k], 752235), e.s(["t", () => T, "f", () => P, "s", () => v], 998997);
 var t = e.i(606214);
 let r = (0, t.g)({});
 e.s(["f", 0, r], 958e3);
 var n = e.i(265535),
  i = e.i(330436);
 e.i(825509);
 var a = e.i(184582),
  o = e.i(477422),
  s = e.i(723237),
  c = e.i(859220),
  l = e.i(820585),
  u = e.i(108186),
  d = e.i(143364),
  g = e.i(408491);

 function m(e) {
  let {
   initialValue: r,
   onInit: n,
   onCleanup: i
  } = e, a = (0, t.g)({
   value: r,
   counter: 0
  }), o = (0, t.g)(null, (e, t, r) => {
   switch (r) {
    case "mount":
     return void t(a, r => {
      let i = {
       ...r
      };
      return 0 === r.counter && (i.value = n(e, t)), i.counter++, i
     });
    case "unmount":
     return void t(a, r => {
      let n = {
       ...r
      };
      return 1 === r.counter && (n.value = i(e, t, r?.value)), n.counter--, n
     })
   }
  });
  return o.onMount = e => (e("mount"), () => e("unmount")), (0, t.g)(e => (e(o), e(a).value))
 }
 e.s(["f", 0, m], 804231);
 let p = (0, g.$)("shared.jotai.broadcast");

 function f(e, r) {
  let n = `atom.broadcast.${e}`,
   i = (0, t.g)(r),
   a = (0, t.g)(null),
   o = !!window.BroadcastChannel,
   s = (0, t.g)(null, (e, t, r) => {
    let n = e(a);
    n && n > r.timestamp || (t(i, r.value), t(a, r.timestamp))
   }),
   c = m({
    initialValue: null,
    onInit: (e, t) => {
     let c = o ? new BroadcastChannel(n) : null;
     if (!c) return null;
     let l = e => {
      try {
       c.postMessage(e)
      } catch (e) {
       p.error({
        eventName: "BroadcastAPI_PostMessageFailure",
        attributes: {
         BroadcastChannelKey: n
        },
        error: e
       })
      }
     };
     return c.onmessage = r => {
      let {
       type: n,
       value: o,
       timestamp: c
      } = r.data;
      switch (n) {
       case "mutate":
       case "snapshot":
        return void t(s, {
         value: o,
         timestamp: c
        });
       case "mount": {
        let t = e(a);
        if (!t) return;
        l({
         type: "snapshot",
         value: e(i),
         timestamp: t
        });
        return
       }
      }
     }, l({
      type: "mount",
      value: r,
      timestamp: Date.now()
     }), {
      reset: () => {
       try {
        c.onmessage = null, c.close()
       } catch {}
      },
      postMessage: l
     }
    },
    onCleanup: (e, t, r) => (r && r.reset(), null)
   }),
   l = (0, t.g)(e => e(i), (e, t, r) => {
    t(s, r), e(c)?.postMessage({
     type: "mutate",
     value: e(i),
     timestamp: r.timestamp
    })
   });
  return (0, t.g)(e => (e(c), e(i)), (e, t, r) => {
   t(l, {
    value: r,
    timestamp: Date.now()
   })
  })
 }
 var _ = e.i(939477),
  R = e.i(196552);
 let h = (0, u.k)(R.c, (e, t) => {
   if (null == e) return t ?? new Set;
   let r = new Set(t);
   return r.add(e), r
  }, Object.is),
  y = function(e, r) {
   let {
    wait: n,
    initialValue: i,
    ...a
   } = r, o = (0, t.g)(i);
   return o.onMount = t => {
    let r = (0, l.f)(),
     i = r.get(e),
     o = (0, _.default)(e => t(e), n, a);
    o(i);
    let s = r.sub(e, () => {
     o(r.get(e))
    });
    return () => {
     s(), o.cancel()
    }
   }, (0, t.g)(e => e(o))
  }(R.x, {
   initialValue: {},
   wait: o.N,
   maxWait: o.N,
   leading: !0,
   trailing: !0
  }),
  b = (0, u.k)(R.z, e => (0, c.A)(e, e => {
   if (e) return (0, c.O)(e, ["speechId", "speechOtid", "recordingState", "recordingControlDisplayState", "isMuted", "isControlMuted", "selectedAudioInputDevice", "orderedAudioInputDevices", "abnormalitiesDetected", "initTimestamp"])
  }), s.M),
  S = f("broadcastedRecordingsMapAtom", {}),
  A = f("broadcastedRecordingDurationMapAtom", {}),
  I = f("broadcastedRecordingWaveformMapAtom", {}),
  E = (0, t.g)(e => {
   let t = e(S),
    r = {};
   for (let e of Object.keys(t)) {
    let n = t[e];
    n?.speechOtid && (r[n.speechOtid] = {
     ...n,
     clientRecordingId: e
    })
   }
   return r
  }),
  C = (0, t.g)(e => {
   let t = e(S),
    r = (0, d.y)(Object.entries(t), e => e[1]?.initTimestamp ?? 0);
   return r?.[0] ?? null
  });

 function P(e, t) {
  let r = (0, l.f)().get(h),
   n = (0, c.O)(e, Array.from(r));
  t(e => ({
   ...e,
   ...n
  }))
 }

 function v(e, t, r) {
  let n = (0, l.f)().get(h),
   i = (0, c.O)(e, Array.from(n)),
   a = (0, c.O)(t, Array.from(n));
  (0, s.M)(i, a) || r(e => ({
   ...e,
   ...i
  }))
 }

 function T(e) {
  let {
   clientRecordingId: t,
   updates: r
  } = e;
  return e => {
   var n;
   let i = e[t] ?? o.P,
    a = "function" == typeof r ? r(i) : r,
    s = {
     ...i,
     ...a
    };
   return (n = s).recordingState && (n.recordingControlDisplayState = n.recordingState), {
    ...e,
    [t]: s
   }
  }
 }
 i.f && (h.debugLabel = "ownedClientRecordingIdsAtom", b.debugLabel = "broadcastableRecordingsMapAtom", y.debugLabel = "broadcastableRecordingDurationMapAtom", S.debugLabel = "broadcastedRecordingsMapAtom", A.debugLabel = "broadcastedRecordingDurationMapAtom", I.debugLabel = "broadcastedRecordingWaveformMapAtom", E.debugLabel = "otidToBroadcastedRecordingsMapAtom", C.debugLabel = "latestBroadcastedClientRecordingIdAtom"), e.s(["_", 0, y, "i", 0, b, "J", 0, A, "H", 0, I, "k", 0, S, "P", 0, C, "X", 0, E, "F", 0, h], 173731);
 let O = (0, t.g)(null, (e, t, r) => {
   let {
    clientRecordingId: i,
    broadcast: s,
    reason: c,
    subReason: l
   } = r, u = e(S)[i] ?? null;
   (0, n.f)(u, "invalid recording");
   let d = u?.recordingState !== a.F.PAUSING;
   t(S, T({
    clientRecordingId: i,
    updates: {
     recordingState: a.F.PAUSING
    }
   })), d && s({
    clientRecordingId: i,
    action: o.Q.PAUSE_RECORDING,
    reason: c,
    subReason: l
   })
  }),
  D = (0, t.g)(null, (e, t, r) => {
   let {
    clientRecordingId: i,
    broadcast: s,
    reason: c,
    subReason: l
   } = r, u = e(S)[i] ?? null;
   (0, n.f)(u, "invalid recording");
   let d = u?.recordingState !== a.F.RESUMING;
   t(S, T({
    clientRecordingId: i,
    updates: {
     recordingState: a.F.RESUMING
    }
   })), d && s({
    clientRecordingId: i,
    action: o.Q.RESUME_RECORDING,
    reason: c,
    subReason: l
   })
  }),
  w = (0, t.g)(null, (e, t, r) => {
   let {
    clientRecordingId: i,
    broadcast: s,
    reason: c,
    subReason: l
   } = r, u = e(S)[i] ?? null;
   (0, n.f)(u, "invalid recording"), (0, n.f)(i, "invalid recording"), t(S, T({
    clientRecordingId: i,
    updates: e => e.recordingState === a.F.STOPPED ? {} : {
     recordingState: a.F.STOPPING
    }
   })), s({
    clientRecordingId: i,
    action: o.Q.STOP_RECORDING,
    reason: c,
    subReason: l
   })
  }),
  N = (0, t.g)(null, (e, t, r) => {
   let {
    clientRecordingId: i,
    broadcast: a
   } = r, s = e(S)[i] ?? null;
   (0, n.f)(s, "invalid recording"), a({
    clientRecordingId: i,
    action: o.Q.MUTE_MIC_AUDIO
   })
  }),
  k = (0, t.g)(null, (e, t, r) => {
   let {
    clientRecordingId: i,
    broadcast: a
   } = r, s = e(S)[i] ?? null;
   (0, n.f)(s, "invalid recording"), a({
    clientRecordingId: i,
    action: o.Q.UNMUTE_MIC_AUDIO
   })
  }),
  x = (0, t.g)(null, (e, t, r) => {
   let {
    clientRecordingId: i,
    selectedInput: a,
    broadcast: s
   } = r, c = e(S)[i] ?? null;
   (0, n.f)(c, "invalid recording"), s({
    clientRecordingId: i,
    action: o.Q.SWITCH_MIC_INPUT,
    selectedInput: a
   })
  }),
  L = (0, t.g)(null, (e, t, r) => {
   let {
    clientRecordingId: i,
    broadcast: a
   } = r, s = e(S)[i] ?? null;
   (0, n.f)(s, "invalid recording"), a({
    clientRecordingId: i,
    action: o.Q.REFRESH_AUDIO_INPUTS
   })
  }),
  U = (0, t.g)(null, (e, t) => {
   t(S, e => ({
    ...e
   }))
  });
 i.f && (O.debugLabel = "recorderBroadcastPauseAtom", D.debugLabel = "recorderBroadcastResumeAtom", w.debugLabel = "recorderBroadcastStopAtom", x.debugLabel = "recorderBroadcastSwitchMicAtom", L.debugLabel = "recorderBroadcastRefreshAudioInputsAtom", U.debugLabel = "recorderBroadcastRefreshStateAtom");
 var M = e.i(230600),
  F = e.i(356305),
  j = e.i(766366),
  G = e.i(473512);

 function H(e) {
  return `recorder.tab_alive.${e.clientRecordingId}`
 }

 function $() {
  return "recorder.any_alive"
 }

 function B(e) {
  let {
   ifAvailable: t
  } = e;
  return (0, G.I)({
   resourceKey: H(e),
   options: {
    mode: "shared",
    steal: !1,
    ifAvailable: t
   }
  })
 }

 function z(e) {
  let {
   ifAvailable: t
  } = e;
  return (0, G.I)({
   resourceKey: $(),
   options: {
    mode: "shared",
    steal: !1,
    ifAvailable: t
   }
  })
 }
 e.s(["q", 0, z, "X", 0, function(e) {
  return (0, G.I)({
   resourceKey: $(),
   options: {
    mode: "exclusive",
    steal: !0
   },
   onError: e.onError
  })
 }, "W", 0, B, "a", 0, function(e) {
  return (0, G.I)({
   resourceKey: H(e),
   options: {
    mode: "exclusive",
    steal: !0
   },
   onError: e.onError
  })
 }], 166696);
 var q = e.i(941796),
  W = e.i(642112),
  Y = e.i(326730),
  K = e.i(965296);
 let V = (0, g.$)("media-controls"),
  Q = 30 * K.d,
  X = !1,
  Z = (0, t.g)(null),
  J = m({
   initialValue: null,
   onInit: (e, t) => {
    try {
     let e = function(e) {
      let t, r, n, i, a, o, s, c, {
        onChange: l
       } = e,
       u = !1,
       d = (n = !(0, W.y)(), i = !1, a = null, o = 0, s = async () => {
        let e = await (async () => {
         try {
          return await (0, q.h)("getIsRecording")
         } catch {
          return null
         }
        })();
        if (!n)
         if (!0 === a && !1 === e) {
          if (r ??= Date.now(), ++o >= 2 && !X) {
           X = !0;
           let e = Date.now() - r,
            t = (0, Y.t)().pageState;
           V.warn({
            eventName: "Recording_AnyHeartbeatMismatch",
            attributes: {
             NumDetections: o,
             TimeElapsedMs: e,
             DetectionPageState: t
            }
           })
          }
         } else o = 0, r = void 0
       }, c = async () => {
        n || X || (await Promise.all([s(), (0, F.s)(Q)]), n || c())
       }, {
        cleanup: function() {
         n = !0
        },
        update: function(e) {
         a = e, i || (i = !0, c())
        }
       }),
       g = e => {
        l(e), d.update(e)
       },
       m = async () => {
        if (!u) {
         try {
          let {
           requestPromise: e,
           release: r
          } = z({
           ifAvailable: !0
          });
          t = r;
          let {
           hasLock: n
          } = await (0, j.k)(e, {
           throwOnTimeout: !0,
           timeout: 5e3
          });
          if (u) return;
          g(!n), r?.()
         } catch {
          if (u) return;
          g(!1)
         }
         try {
          let {
           requestPromise: e,
           holdingPromise: r,
           release: n
          } = z({
           ifAvailable: !1
          });
          if (t = n, await e, u || (g(!1), await r?.catch(() => {}), u)) return;
          g(!0)
         } catch {}
        }
       }, p = async () => {
        u || (await Promise.all([m(), (0, F.s)(500)]), p())
       };
      return {
       init: function() {
        p()
       },
       cleanup: function() {
        u = !0, t?.(), d.cleanup()
       }
      }
     }({
      onChange: e => {
       t(Z, e)
      }
     });
     return e.init(), e
    } catch {
     return null
    }
   },
   onCleanup: (e, t, r) => {
    try {
     return r?.cleanup(), t(Z, null), null
    } catch {
     return null
    }
   }
  }),
  ee = (0, t.g)(e => (e(J), e(Z))),
  et = (0, M.f)(e => {
   let r = (0, t.g)(null),
    n = m({
     initialValue: null,
     onInit: (t, n) => {
      try {
       if (!e) return null;
       let t = function(e) {
        let t, {
          clientRecordingId: r,
          onChange: n
         } = e,
         i = !1;
        return {
         init: function() {
          try {
           let {
            requestPromise: e,
            release: a
           } = B({
            clientRecordingId: r,
            ifAvailable: !0
           });
           t = a, (async () => {
            try {
             let {
              hasLock: o
             } = await e;
             if (i || (n(!o), a?.(), o)) return;
             let {
              requestPromise: s,
              release: c
             } = B({
              clientRecordingId: r
             });
             if (t = c, await s, i) return;
             n(!1)
            } catch {
             n(!1)
            }
           })()
          } catch {
           n(!1)
          }
         },
         cleanup: function() {
          i = !0, t?.()
         }
        }
       }({
        clientRecordingId: e,
        onChange: e => {
         n(r, e)
        }
       });
       return t.init(), t
      } catch {
       return null
      }
     },
     onCleanup: (e, t, n) => {
      try {
       return n?.cleanup(), t(r, null), null
      } catch {
       return null
      }
     }
    });
   return (0, t.g)(e => (e(n), e(r)))
  });
 e.s(["q", 0, ee, "U", 0, et], 870058)
}, 85886, 196552, 587513, 773798, 496388, 373173, 703603, 91201, e => {
 "use strict";
 var t = e.i(606214),
  r = e.i(330436);
 let n = (0, t.g)(null),
  i = (0, t.g)(null),
  a = (0, t.g)(null),
  o = (0, t.g)({}),
  s = (0, t.g)({}),
  c = (0, t.g)({}),
  l = (0, t.g)({}),
  u = (0, t.g)(!1),
  d = (0, t.g)(0),
  g = (0, t.g)(null);
 r.f && (n.debugLabel = "recorderAtom", i.debugLabel = "recorderActiveClientRecordingIdAtom", o.debugLabel = "recorderRecordingsMapAtom", s.debugLabel = "recorderRecordingSpeechDurationMapAtom", c.debugLabel = "recorderOfflineSampleMapAtom", l.debugLabel = "recorderConfigsAtom", u.debugLabel = "recorderRequiredAtom", g.debugLabel = "preRecordingUsageAtom", a.debugLabel = "recorderLiveSpeechOtidAtom"), e.s(["H", 0, g, "c", 0, i, "$", 0, n, "f", 0, l, "d", 0, a, "w", 0, c, "l", 0, d, "x", 0, s, "z", 0, o, "Z", 0, u], 196552);
 var m = e.i(265535),
  p = e.i(987822),
  f = e.i(766366);
 e.i(825509);
 var _ = e.i(184582),
  R = e.i(818575),
  h = e.i(459625);

 function y(e) {
  let {
   clientRecordingId: t,
   updates: r
  } = e;
  return e => {
   var n;
   let i, a = e[t] ?? _.r,
    o = "function" == typeof r ? r(a) : r,
    s = {
     ...a,
     ...o
    };
   return i = (n = s).abnormalitiesDetected, n.recordingControlDisplayState = i[h.f.AUDIO_SUSPENDED] && n.recordingState === _.F.RECORDING ? _.F.PAUSED : n.recordingState, {
    ...e,
    [t]: s
   }
  }
 }

 function b(e) {
  let {
   clientRecordingId: t,
   updates: r
  } = e;
  return e => {
   let n = e[t] ?? _.W,
    i = "function" == typeof r ? r(n) : r;
   return {
    ...e,
    [t]: {
     ...n,
     ...i
    }
   }
  }
 }

 function S(e, ...t) {
  for (let r of Object.values(e ?? {})) try {
   r(...t)
  } catch (e) {
   console.error(e)
  }
 }
 var A = e.i(778733);

 function I(e) {
  try {
   if (!e.deviceId && !e.label) return;
   (0, A.O)(_.K, e)
  } catch (e) {
   console.error(e)
  }
 }
 e.s(["u", 0, function() {
  try {
   return (0, A.k)(_.K)
  } catch (e) {
   return console.error(e), null
  }
 }, "r", 0, I], 587513);
 var E = e.i(908175);
 let C = (0, t.g)(null, (e, t, r) => {
   let a = e(n);
   (0, m.f)(a, "recorder not initialized");
   let s = e(i);
   if (null != s) {
    let t = e(o)[s];
    if (t?.recordingState === _.F.STARTING) return;
    let r = null != t && t?.recordingState !== _.F.NOT_STARTED && t?.recordingState !== _.F.STOPPED;
    (0, m.f)(!r, "recording already in-progress")
   }
   let c = (0, E.y)();
   t(i, c), t(o, y({
    clientRecordingId: c,
    updates: {
     recordingParams: r,
     recordingState: _.F.STARTING,
     dismissalPromise: (0, f.X)(),
     initTimestamp: Date.now()
    }
   }));
   let u = e(l);
   return S(u.callbacks?.onRecorderRequestStart, {
    clientRecordingId: c,
    params: r
   }), a.startRecording(c, r), c
  }),
  P = (0, t.g)(null, (e, t, r) => {
   let {
    reason: a = R.b.USER_REQUEST,
    subReason: s
   } = r ?? {}, c = e(i), u = e(n);
   (0, m.f)(c, "invalid recording"), (0, m.f)(u, "recorder not initialized");
   let d = e(o)[c],
    g = d?.recordingState !== _.F.PAUSING;
   t(o, y({
    clientRecordingId: c,
    updates: {
     recordingState: _.F.PAUSING
    }
   }));
   let p = e(l);
   S(p.callbacks?.onRecorderRequestPause, {
    clientRecordingId: c,
    reason: a,
    subReason: s
   }), g && u.pauseRecording(c, {
    reason: a,
    subReason: s
   })
  }),
  v = (0, t.g)(null, (e, t, r) => {
   let {
    reason: a = R.W.USER_REQUEST,
    subReason: s
   } = r ?? {}, c = e(i), u = e(n);
   (0, m.f)(c, "invalid recording"), (0, m.f)(u, "recorder not initialized");
   let d = e(o)[c],
    g = d?.recordingState !== _.F.RESUMING;
   t(o, y({
    clientRecordingId: c,
    updates: {
     recordingState: _.F.RESUMING
    }
   }));
   let p = e(l);
   S(p.callbacks?.onRecorderRequestResume, {
    clientRecordingId: c,
    reason: a,
    subReason: s
   }), g && u.resumeRecording(c, {
    reason: a,
    subReason: s
   })
  }),
  T = (0, t.g)(null, (e, t, r) => {
   let {
    reason: a = R.t.USER_REQUEST,
    subReason: s
   } = r ?? {}, c = e(i), u = e(n);
   (0, m.f)(c, "invalid recording"), (0, m.f)(u, "recorder not initialized"), t(o, y({
    clientRecordingId: c,
    updates: e => e.recordingState === _.F.STOPPED ? {} : {
     recordingState: _.F.STOPPING
    }
   }));
   let d = e(l);
   S(d.callbacks?.onRecorderRequestStop, {
    clientRecordingId: c,
    reason: a,
    subReason: s
   }), u.stopRecording(c, {
    reason: a,
    subReason: s
   })
  }),
  O = (0, t.g)(null, (e, t, r) => {
   let a = e(i),
    o = e(n);
   (0, m.f)(a, "invalid recording"), (0, m.f)(o, "recorder not initialized"), o.downloadRecording(a, r)
  }),
  D = (0, t.g)(null, (e, t) => {
   let r = e(i),
    a = e(n);
   (0, m.f)(r, "invalid recording"), (0, m.f)(a, "recorder not initialized"), a.retryS3Upload(r)
  }),
  w = (0, t.g)(null, (e, t, r) => {
   let a = e(i),
    s = e(n);
   (0, m.f)(a, "invalid recording"), (0, m.f)(s, "recorder not initialized"), s.dismissRecording(a, r), t(o, y({
    clientRecordingId: a,
    updates: e => (e.dismissalPromise?.resolve(!0), {
     postProcessingHidden: !0,
     isDismissed: !0,
     suppressToasts: r === _.A.USER_DELETE
    })
   }));
   let c = e(l);
   S(c.callbacks?.onRecorderUIDismissed, {
    clientRecordingId: a,
    isUploadSuccess: r === _.A.AUTO_HIDE_SUCCESS || r === _.A.AUTO_HIDE_IN_BACKGROUND
   }), t(i, null)
  }),
  N = (0, t.g)(null, e => {
   let t = e(i),
    r = e(n);
   (0, m.f)(t, "invalid recording"), (0, m.f)(r, "recorder not initialized"), r.muteMicAudio(t)
  }),
  k = (0, t.g)(null, e => {
   let t = e(i),
    r = e(n);
   (0, m.f)(t, "invalid recording"), (0, m.f)(r, "recorder not initialized"), r.unmuteMicAudio(t)
  }),
  x = (0, t.g)(null, (e, t, r) => {
   I(r);
   let a = e(i),
    s = e(n);
   (0, m.f)(a, "invalid recording"), (0, m.f)(s, "recorder not initialized"), s.selectAudioInput(a, r), t(o, y({
    clientRecordingId: a,
    updates: {
     selectedAudioInputDevice: r
    }
   }))
  }),
  L = (0, t.g)(null, e => {
   let t = e(i),
    r = e(n);
   (0, m.f)(t, "invalid recording"), (0, m.f)(r, "recorder not initialized"), r.refreshAudioInputs(t)
  }),
  U = (0, t.g)(null, (e, t, r) => {
   let {
    clientRecordingId: i
   } = r, a = e(n);
   (0, m.f)(a, "recorder not initialized");
   let o = e(c);
   (0, m.f)(o[i], "invalid recording"), a.retryOfflineSample(i), t(c, b({
    clientRecordingId: i,
    updates: e => ({
     retryState: (() => {
      switch (e.retryState) {
       case _.D.IDLE:
        return _.D.STARTING_DISPLAYABLE;
       case _.D.IN_PROGRESS_HIDDEN:
        return _.D.IN_PROGRESS_DISPLAYABLE;
       case _.D.IN_PROGRESS_DISPLAYABLE:
       case _.D.STARTING_DISPLAYABLE:
        return e.retryState;
       default:
        (0, p.f)(e.retryState)
      }
     })()
    })
   }))
  }),
  M = (0, t.g)(null, (e, t, r) => {
   let {
    clientRecordingId: n
   } = r;
   e(c)[n] && t(c, b({
    clientRecordingId: n,
    updates: {
     isDismissed: !0
    }
   }))
  });
 r.f && (C.debugLabel = "recorderStartAtom", P.debugLabel = "recorderPauseAtom", v.debugLabel = "recorderResumeAtom", T.debugLabel = "recorderStopAtom", O.debugLabel = "recorderDownloadAtom", D.debugLabel = "recorderRetryUploadAtom", w.debugLabel = "recorderDismissAtom", N.debugLabel = "recorderMuteMicAtom", k.debugLabel = "recorderUnmuteMicAtom", x.debugLabel = "recorderSwitchMicAtom", L.debugLabel = "recorderRefreshAudioInputsAtom", U.debugLabel = "recorderRetryOfflineSamplesAtom", M.debugLabel = "recorderDismissOfflineSamplesAtom"), e.s(["l", 0, w, "G", 0, M, "E", 0, O, "A", 0, N, "z", 0, P, "Z", 0, L, "O", 0, v, "e", 0, U, "u", 0, D, "r", 0, C, "y", 0, T, "d", 0, x, "T", 0, k], 773798);
 var F = e.i(859220),
  j = e.i(230600);
 let G = (0, t.g)(e => !!e(n)),
  H = (0, t.g)(e => {
   let t = e(i),
    r = e(o);
   return t ? r[t] ?? null : null
  }),
  $ = (0, t.g)(e => (e(H) ?? _.r).recordingState),
  B = (0, t.g)(e => (e(H) ?? _.r).recordingControlDisplayState),
  z = (0, t.g)(e => (e(H) ?? _.r).recordingParams),
  q = (0, t.g)(e => {
   let t = e(z);
   return t?.configs
  }),
  W = (0, t.g)(e => {
   let t = e(i),
    r = e(s);
   return t ? r[t] ?? 0 : 0
  }),
  Y = (0, t.g)(e => (e(H) ?? _.r).speechOtid),
  K = (0, t.g)(e => (e(H) ?? _.r).audioReadiness),
  V = (0, t.g)(e => (e(H) ?? _.r).networkReadiness),
  Q = (0, t.g)(e => (e(H) ?? _.r).abnormalitiesDetected),
  X = (0, t.g)(e => (e(H) ?? _.r).isMuted),
  Z = (0, t.g)(e => (e(H) ?? _.r).isControlMuted),
  J = (0, t.g)(e => (e(H) ?? _.r).selectedAudioInputDevice),
  ee = (0, t.g)(e => (e(H) ?? _.r).orderedAudioInputDevices),
  et = (0, t.g)(e => (e(H) ?? _.r).postProcessingState),
  er = (0, t.g)(e => (e(H) ?? _.r).postProcessingProgress),
  en = (0, t.g)(e => (e(H) ?? _.r).postProcessingHidden),
  ei = (0, t.g)(e => (e(H) ?? _.r).postProcessingAttemptCount),
  ea = (0, t.g)(e => (e(H) ?? _.r).postProcessingAllowRetry),
  eo = (0, t.g)(e => (e(H) ?? _.r).dismissalPromise),
  es = (0, t.g)(e => {
   let t = e(n);
   if (!t) return () => null;
   let r = e(i);
   return r ? () => t.getAudioAnalyser(r) : () => null
  }),
  ec = (0, t.g)(e => {
   let t = e(H);
   return !t || t.recordingState === _.F.NOT_STARTED || t.postProcessingState === _.l.COMPLETE || t.postProcessingHidden && t.postProcessingState !== _.l.NOT_STARTED
  }),
  el = (0, t.g)(e => e(d) > 0),
  eu = (0, t.g)(e => {
   let t = e(c),
    r = {};
   for (let e of Object.keys(t)) {
    let n = t[e];
    n?.speechOtid && (r[n.speechOtid] = {
     ...n,
     clientRecordingId: e
    })
   }
   return r
  }),
  ed = (0, j.f)(e => (0, t.g)(t => t(s)[e] ?? null));
 r.f && (G.debugLabel = "recorderInitializedAtom", H.debugLabel = "recorderActiveRecordingAtom", $.debugLabel = "recorderStateAtom", B.debugLabel = "recorderControlDisplayStateAtom", z.debugLabel = "recorderRecordingParamsAtom", q.debugLabel = "recorderRecordingConfigsAtom", W.debugLabel = "recorderSpeechDurationAtom", Y.debugLabel = "recorderSpeechOtidAtom", K.debugLabel = "recorderAudioReadinessAtom", V.debugLabel = "recorderNetworkReadinessAtom", Q.debugLabel = "recorderAbnormalitiesDetectedAtom", X.debugLabel = "recorderIsMutedAtom", Z.debugLabel = "recorderIsControlMutedAtom", J.debugLabel = "recorderSelectedMicAtom", ee.debugLabel = "recorderOrderedMicsAtom", et.debugLabel = "recorderPostProcessingStateAtom", er.debugLabel = "recorderPostProcessingProgressAtom", en.debugLabel = "recorderPostProcessingHiddenAtom", ei.debugLabel = "recorderPostProcessingAttemptCountAtom", ea.debugLabel = "recorderPostProcessingAllowRetryAtom", eo.debugLabel = "recorderDismissalPromiseAtom", es.debugLabel = "recorderGetAudioAnalyserNodeAtom", ec.debugLabel = "recorderIsSafeToCloseAtom", eu.debugLabel = "otidToOfflineSampleMapAtom"), e.s(["p", 0, eu, "_", 0, Q, "e", 0, H, "Y", 0, B, "$", 0, eo, "A", 0, es, "q", 0, el, "B", 0, G, "R", 0, Z, "u", 0, X, "Q", 0, ec, "N", 0, ee, "d", 0, ea, "n", 0, ei, "D", 0, en, "w", 0, er, "T", 0, et, "C", 0, z, "K", 0, J, "L", 0, W, "b", 0, ed, "G", 0, Y, "H", 0, $], 496388);
 let eg = (0, t.g)(null, async (t, r, u) => {
   let d = await e.A(333702);
   r(n, e => e || d.createRecorder({
    getDynamicConfigs: u.getDynamicConfigs,
    callbacks: {
     onSpeechCreated: e => {
      let n = t(i);
      e.clientRecordingId === n && r(a, e.speech.otid);
      let s = t(l);
      S(s.callbacks?.onSpeechCreated, {
       clientRecordingId: e.clientRecordingId,
       speech: e.speech
      }), r(o, y({
       clientRecordingId: e.clientRecordingId,
       updates: t => ({
        speechOtid: e.speech.otid,
        speechId: e.speech.speech_id,
        initialSpeechObj: e.speech,
        ...t.recordingState === _.F.STARTING && {
         recordingState: _.F.RECORDING
        }
       })
      }))
     },
     onSpeechCreationSkipped: e => {
      let r = t(l);
      S(r.callbacks?.onSpeechCreationSkipped, {
       clientRecordingId: e.clientRecordingId
      })
     },
     onAudioSampleCapturePause: e => {
      r(o, y({
       clientRecordingId: e.clientRecordingId,
       updates: {
        recordingState: _.F.PAUSED
       }
      }))
     },
     onAudioSampleCaptureResume: e => {
      r(o, y({
       clientRecordingId: e.clientRecordingId,
       updates: {
        recordingState: _.F.RECORDING
       }
      }))
     },
     onAudioSampleCaptureStop: e => {
      let n = t(l);
      S(n.callbacks?.onRecorderStop, e), r(o, y({
       clientRecordingId: e.clientRecordingId,
       updates: {
        recordingState: _.F.STOPPED
       }
      }));
      let i = t(a),
       s = t(o)[e.clientRecordingId];
      s?.speechOtid === i && r(a, null)
     },
     onAudioSampleCapture: e => {
      r(s, t => ({
       ...t,
       [e.clientRecordingId]: (t[e.clientRecordingId] ?? 0) + e.durationCapturedMs
      }))
     },
     onAudioSampleS3UploadInit: e => {
      let n = e.numPendingSamples < _.G,
       a = t(Y),
       s = !a || n,
       c = t(i);
      r(o, y({
       clientRecordingId: e.clientRecordingId,
       updates: e => ({
        postProcessingHidden: e.isDismissed || s
       })
      })), s && c === e.clientRecordingId && r(w, a ? _.A.AUTO_HIDE_IN_BACKGROUND : _.A.AUTO_HIDE_INDETERMINATE)
     },
     onAudioSampleS3UploadStart: e => {
      r(o, y({
       clientRecordingId: e.clientRecordingId,
       updates: e => ({
        postProcessingState: _.l.ACTIVE,
        postProcessingProgress: 0,
        postProcessingAttemptCount: e.postProcessingAttemptCount + 1
       })
      }))
     },
     onAudioSampleS3UploadChunkAck: e => {
      r(o, y({
       clientRecordingId: e.clientRecordingId,
       updates: t => ({
        postProcessingProgress: t.postProcessingProgress + 1 / e.totalChunks * _.t
       })
      }))
     },
     onAudioDownloadSuccess: e => {
      let n = t(i);
      r(o, y({
       clientRecordingId: e.clientRecordingId,
       updates: {
        postProcessingState: _.l.COMPLETE,
        postProcessingHidden: !0
       }
      })), n === e.clientRecordingId && r(w, _.A.USER_DOWNLOAD_ON_FAILURE)
     },
     onAudioSampleS3UploadFailure: e => {
      r(o, y({
       clientRecordingId: e.clientRecordingId,
       updates: {
        postProcessingState: _.l.FAILED,
        postProcessingAllowRetry: e.canRetry
       }
      }))
     },
     onPostProcessingComplete: e => {
      let n = t(l),
       a = t(i);
      r(o, y({
       clientRecordingId: e.clientRecordingId,
       updates: t => (t.dismissalPromise?.resolve(!0), t.postProcessingHidden || S(n.callbacks?.onRecorderUIDismissed, {
        clientRecordingId: e.clientRecordingId,
        isUploadSuccess: e.reason === R.a.SUCCESS_COMPLETION
       }), {
        postProcessingState: _.l.COMPLETE,
        postProcessingHidden: !0
       })
      })), a === e.clientRecordingId && r(i, null)
     },
     onDeviceAudioReadinessChange: e => {
      let n = t(l);
      S(n.callbacks?.onAudioReadinessChange, e), r(o, y({
       clientRecordingId: e.clientRecordingId,
       updates: {
        audioReadiness: e.readinessState
       }
      }))
     },
     onDeviceNetworkReadinessChange: e => {
      let n = t(l);
      S(n.callbacks?.onNetworkReadinessChange, e), r(o, y({
       clientRecordingId: e.clientRecordingId,
       updates: {
        networkReadiness: e.readinessState
       }
      }))
     },
     onAudioMuteStateChange: e => {
      r(o, y({
       clientRecordingId: e.clientRecordingId,
       updates: {
        isMuted: e.isMuted,
        ...e.isControlled && {
         isControlMuted: e.isMuted
        }
       }
      }))
     },
     onAudioInputListUpdate: e => {
      r(o, y({
       clientRecordingId: e.clientRecordingId,
       updates: {
        orderedAudioInputDevices: e.orderedAudioInputDevices
       }
      }))
     },
     onAudioTrackConnect: e => {
      let n = t(l);
      S(n.callbacks?.onAudioConnectCallback, e), e.connectedDevice && r(o, y({
       clientRecordingId: e.clientRecordingId,
       updates: {
        selectedAudioInputDevice: e.connectedDevice
       }
      }))
     },
     onAudioInputChange: e => {
      let r = t(l);
      S(r.callbacks?.onAudioInputChange, e)
     },
     onAbnormalityChange: e => {
      let n = t(l);
      S(n.callbacks?.onAbnormalityCallback, e), r(o, y({
       clientRecordingId: e.clientRecordingId,
       updates: t => ({
        abnormalitiesDetected: {
         ...t.abnormalitiesDetected,
         [e.type]: e.isDetected
        }
       })
      }))
     },
     onOfflineSamplesRetryReady: e => {
      e.pendingSampleDurationMs >= _.U && r(c, b({
       clientRecordingId: e.clientRecordingId,
       updates: {
        speechOtid: e.speechOtid
       }
      }))
     },
     onOfflineSamplesRetryStart: e => {
      r(c, b({
       clientRecordingId: e.clientRecordingId,
       updates: e => ({
        retryState: (() => {
         switch (e.retryState) {
          case _.D.IDLE:
           return _.D.IN_PROGRESS_HIDDEN;
          case _.D.STARTING_DISPLAYABLE:
           return _.D.IN_PROGRESS_DISPLAYABLE;
          case _.D.IN_PROGRESS_HIDDEN:
          case _.D.IN_PROGRESS_DISPLAYABLE:
           return e.retryState;
          default:
           (0, p.f)(e.retryState)
         }
        })()
       })
      }))
     },
     onOfflineSamplesRetryComplete: e => {
      let n = e.startingReasons.includes(R.H.USER_REQUEST);
      r(c, b({
       clientRecordingId: e.clientRecordingId,
       updates: e => ({
        retryState: (() => {
         switch (e.retryState) {
          case _.D.IN_PROGRESS_DISPLAYABLE:
           return n ? _.D.IDLE : _.D.IN_PROGRESS_DISPLAYABLE;
          case _.D.STARTING_DISPLAYABLE:
          case _.D.IDLE:
          case _.D.IN_PROGRESS_HIDDEN:
           return e.retryState;
          default:
           (0, p.f)(e.retryState)
         }
        })()
       })
      }));
      let i = t(l);
      S(i.callbacks?.onOfflineSampleRetryComplete, e)
     },
     onOfflineSamplesDiscarded: e => {
      let n = {
       ...t(c)
      };
      delete n[e.clientRecordingId], r(c, n)
     },
     onError: e => {
      let r = t(l);
      S(r.callbacks?.onErrorCallback, e)
     }
    }
   }))
  }),
  em = (0, t.g)(null, async (e, t, r) => {
   let {
    handleId: n,
    ...i
   } = r ?? {};
   t(l, e => (0, F.r)(e, {
    callbacks: (0, F.A)((0, F.z)(i), e => ({
     [n]: e
    }))
   }))
  }),
  ep = (0, t.g)(null, async (e, t, r) => {
   let {
    handleId: n
   } = r ?? {};
   t(l, e => ({
    ...e,
    callbacks: (0, F.A)((0, F.z)(e.callbacks ?? {}), e => (0, F.i)(e, [n]))
   }))
  });
 r.f && (eg.debugLabel = "recorderInitAtom", em.debugLabel = "recorderUpdateConfigAtom", ep.debugLabel = "recorderClearConfigAtom"), e.s(["R", 0, ep, "m", 0, eg, "p", 0, em], 373173);
 let ef = (0, t.g)(null),
  e_ = (0, t.g)(e => {
   let t = e(ef);
   return t ? {
    current: t
   } : null
  }),
  eR = (0, t.g)({
   height: void 0,
   width: void 0
  });
 r.f && (ef.debugLabel = "recorderBarVisualEstateAtom", e_.debugLabel = "recorderBarVisualEstateRefAtom", eR.debugLabel = "recorderBarDimensionsAtom"), e.s(["X", 0, eR, "B", 0, ef, "c", 0, e_], 703603);
 let eh = (0, t.g)(null, (e, t) => {
   t(d, e => e + 1)
  }),
  ey = (0, t.g)(null, (e, t) => {
   t(d, e => e - 1)
  });
 r.f && (eh.debugLabel = "recorderStartPrecheckAtom", ey.debugLabel = "recorderCompletePrecheckAtom"), e.s(["Z", 0, ey, "J", 0, eh], 91201), e.s([], 85886)
}, 250651, 228127, e => {
 "use strict";
 var t = e.i(606214),
  r = e.i(330436);
 e.i(85886);
 var n = e.i(496388),
  i = e.i(703603),
  a = e.i(196552);
 let o = (0, t.g)(e => e(a.d)),
  s = n.G,
  c = (0, t.g)(e => e(i.X)),
  l = n._,
  u = n.Q;
 r.f && (o.debugLabel = "recorderLiveSpeechOtidSharedAtom", s.debugLabel = "recorderActiveSpeechOtidSharedAtom", c.debugLabel = "recorderBarDimensionsSharedAtom", u.debugLabel = "recorderIsSafeToCloseSharedAtom", l.debugLabel = "recorderAbnormalitiesDetectedSharedAtom"), e.s(["F", 0, l, "Y", 0, s, "r", 0, c, "n", 0, u, "w", 0, o], 228127), e.s([], 250651)
}, 866087, 254073, 959904, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(824504),
  n = e.i(146524),
  i = e.i(124447),
  a = e.i(609311);
 e.i(521523);
 var o = e.i(958e3),
  s = e.i(723237),
  c = e.i(606214),
  l = e.i(230600),
  u = e.i(356305),
  d = e.i(473512),
  g = e.i(804231);
 let m = /^atoms\.heartbeat\.resource_alive\.(.+)$/,
  p = (e, t) => `atoms.heartbeat.resource_alive.${e}.${t}`,
  f = e => `atoms.heartbeat.resource_alive_trap.${e}`,
  _ = (0, l.f)(e => {
   let t = (0, c.g)(null),
    r = (0, g.f)({
     initialValue: null,
     onInit: (r, n) => {
      try {
       let r = function(e) {
        let {
         resourceType: t,
         onChange: r
        } = e, n = f(t), i = new Set, a = new Set, o = {}, s = !1, c = !1;
        async function l() {
         if (c) return;
         let e = await navigator.locks.query();
         if (!c)
          for (let n of (s || (s = !0, r(i)), e.held ?? [])) {
           if (!n.name || "exclusive" !== n.mode) continue;
           let e = n.name.match(m)?.[1];
           if (!e?.startsWith(t)) continue;
           let a = e.substring(t.length + 1);
           if (!a) continue;
           let s = function(e) {
            let n, a = !1;
            return (async () => {
             i.has(e) || (i.add(e), r(i));
             let {
              requestPromise: o,
              release: s
             } = (0, d.I)({
              resourceKey: p(t, e),
              options: {
               mode: "shared"
              }
             });
             n = s, await o, s(), !a && i.has(e) && (i.delete(e), r(i))
            })(), () => {
             a = !0, n?.()
            }
           }(a);
           o[a]?.(), o[a] = s
          }
        }
        async function g() {
         try {
          let {
           release: e,
           holdingPromise: t,
           requestPromise: r
          } = (0, d.I)({
           resourceKey: n,
           options: {
            mode: "shared",
            steal: !1
           }
          });
          a.add(e), await r, await l(), await t?.catch(() => {}), e(), a.delete(e)
         } catch {}
        }
        let _ = async () => {
         c || (await Promise.all([g(), (0, u.s)(500)]), _())
        };
        return {
         init: function() {
          _()
         },
         cleanup: function() {
          for (let e of (c = !0, a)) e();
          for (let e in o) o[e]?.()
         }
        }
       }({
        resourceType: e,
        onChange: e => n(t, new Set(e))
       });
       return r.init(), r
      } catch {
       return null
      }
     },
     onCleanup: (e, r, n) => {
      try {
       return n?.cleanup(), r(t, null), null
      } catch {
       return null
      }
     }
    });
   return (0, c.g)(e => (e(r), e(t)))
  }),
  R = (0, l.f)(e => {
   let t = (0, g.f)({
    initialValue: null,
    onInit: () => {
     try {
      if (!e.resourceId || !e.resourceType) return;
      let t = function(e) {
       let {
        resourceType: t,
        resourceId: r
       } = e, n = f(t), i = p(t, r), a = new Set, o = !1, s = async () => {
        try {
         let {
          holdingPromise: e,
          requestPromise: t,
          release: r
         } = (0, d.I)({
          resourceKey: i,
          options: {
           mode: "exclusive",
           steal: !0
          }
         });
         if (a.add(r), await t, o) return;
         let {
          release: s,
          requestPromise: c
         } = (0, d.I)({
          resourceKey: n,
          options: {
           mode: "exclusive",
           steal: !0
          }
         });
         if (a.add(s), await c, a.delete(s), s(), await e?.catch(() => {}), a.delete(r), r(), o) return;
         let {
          release: l,
          requestPromise: u
         } = (0, d.I)({
          resourceKey: i,
          options: {
           mode: "shared"
          }
         });
         a.add(l), await u, a.delete(l), l()
        } catch {}
       }, c = async () => {
        o || (await Promise.all([s(), (0, u.s)(500)]), c())
       };
       return {
        init: function() {
         c()
        },
        cleanup: function() {
         for (let e of (o = !0, a)) e()
        }
       }
      }(e);
      return t.init(), t
     } catch {
      return null
     }
    },
    onCleanup: (e, t, r) => {
     try {
      return r?.cleanup(), null
     } catch {
      return null
     }
    }
   });
   return (0, c.g)(e => (e(t), null))
  }, s.M);
 e.s(["f", 0, _, "C", 0, R], 254073);
 var h = e.i(657034),
  y = e.i(477422),
  b = e.i(316057),
  S = e.i(491969),
  A = e.i(153138);

 function I(e) {
  let {
   clientRecordingId: r
  } = e;
  return ! function(e) {
   let {
    clientRecordingId: r
   } = e, i = (0, n.useRef)({}), a = (0, n.useCallback)(e => {
    let {
     action: n,
     clientRecordingId: a,
     sourceToastId: o
    } = e;
    if (r === a) switch (n) {
     case y.U.ADD_TOAST: {
      if (!e.toastProps) break;
      let r = "error" === e.toastType ? (0, t.jsx)(S.F, {
        ...e.toastProps
       }) : (0, t.jsx)(S.r, {
        ...e.toastProps
       }),
       n = (0, b.a)(r, e.toastOptions);
      i.current[o] = n;
      break
     }
     case y.U.REMOVE_TOAST: {
      let e = i.current[o];
      (0, b.X)(e)
     }
    }
   }, [r]);
   (0, A.f)(y.h, {
    onMessage: a
   }), (0, n.useEffect)(() => {
    i.current = {}
   }, [r])
  }({
   clientRecordingId: r
  }), null
 }
 let E = (0, n.memo)(function() {
  let e = Object.keys((0, r.y)(o.f));
  return ! function() {
   let {
    atom: e
   } = (0, h.f)(R, {
    resourceType: y.S,
    resourceId: y.R
   }, {
    comparator: s.M
   });
   (0, r.y)(e)
  }(), (0, t.jsx)(t.Fragment, {
   children: e.map(e => (0, t.jsx)(I, {
    clientRecordingId: e
   }, e))
  })
 });

 function C() {
  return (0, t.jsx)(i.m, {
   fallback: null,
   onError: (0, a.f)({
    loggerName: "media-controls",
    eventName: "MediaControlsError",
    section: "RecorderCrossTabRoot"
   }),
   children: (0, t.jsx)(E, {})
  })
 }
 var P = e.i(706816),
  v = e.i(832531),
  T = e.i(23830),
  O = e.i(437086),
  D = e.i(965296);
 let w = {
  AUTOSTART: "recorder_internal_ar_v1"
 };
 e.s(["f", 0, w], 959904);
 var N = e.i(841131),
  k = e.i(254616);
 e.i(85886);
 var x = e.i(196552);
 let L = (0, T.default)(() => e.A(88641).then(e => e.RecorderRoot), {
   loadableGenerated: {
    modules: [73468]
   },
   ssr: !1
  }),
  U = 5 * D.d,
  M = 60 * D.d;

 function F() {
  let {
   isDesktop: e
  } = (0, P.z)(), i = (0, O.useSearchParams)(), {
   data: a
  } = (0, v.f)((0, N.f)()), [o, s] = (0, r.q)(x.Z), c = a?.["logged-in"], l = (0, n.useRef)(!1);
  return ((0, n.useEffect)(() => {
   let e = setTimeout(() => {
    (0, k.f)(() => s(!0), {
     timeout: M
    })
   }, U);
   return () => clearTimeout(e)
  }, []), (0, n.useEffect)(() => {
   i.has(w.AUTOSTART) && s(!0)
  }, []), c && (o || e) && (l.current = !0), l.current) ? (0, t.jsx)(L, {}) : null
 }
 e.s(["MediaControlsRoot", 0, function() {
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(F, {}), (0, t.jsx)(C, {})]
  })
 }], 866087)
}, 477422, e => {
 "use strict";
 var t = e.i(859220),
  r = e.i(965296),
  n = e.i(184582);
 let i = (0, t.O)(n.r, ["speechOtid", "speechId", "recordingState", "recordingControlDisplayState", "isMuted", "isControlMuted", "selectedAudioInputDevice", "orderedAudioInputDevices", "abnormalitiesDetected", "initTimestamp"]),
  a = crypto.randomUUID(),
  o = r.d,
  s = "recorder.ui",
  c = `${s}.controls`,
  l = 5 * r.d,
  u = `${s}.toasts`;
 e.s(["N", 0, o, "X", 0, 250, "P", 0, i, "G", 0, c, "Q", 0, {
  PAUSE_RECORDING: "pause_recording",
  RESUME_RECORDING: "resume_recording",
  STOP_RECORDING: "stop_recording",
  MUTE_MIC_AUDIO: "mute_mic_audio",
  UNMUTE_MIC_AUDIO: "unmute_mic_audio",
  REFRESH_AUDIO_INPUTS: "refresh_audio_inputs",
  SWITCH_MIC_INPUT: "switch_mic_input"
 }, "r", 0, l, "h", 0, u, "U", 0, {
  ADD_TOAST: "add_toast",
  REMOVE_TOAST: "remove_toast"
 }, "R", 0, a, "S", 0, "recorder.ui.consumer"])
}, 825509, 184582, e => {
 "use strict";
 var t = e.i(562208),
  r = e.i(459625),
  n = e.i(965296),
  i = e.i(198423),
  a = e.i(334106);
 let o = {
   NOT_STARTED: "not_started",
   STARTING: "starting",
   RECORDING: "recording",
   PAUSING: "pausing",
   PAUSED: "paused",
   RESUMING: "resuming",
   STOPPING: "stopping",
   STOPPED: "stopped"
  },
  s = {
   NOT_STARTED: "not_started",
   ACTIVE: "active",
   COMPLETE: "complete",
   FAILED: "failed"
  },
  c = {
   IDLE: "idle",
   STARTING_DISPLAYABLE: "starting_displayable",
   IN_PROGRESS_DISPLAYABLE: "in_progress_displayable",
   IN_PROGRESS_HIDDEN: "in_progress_hidden"
  },
  l = {
   FOLDER: "folder",
   CHANNEL: "channel",
   DM: "dm",
   GLOBAL: "global"
  };
 new Set(Object.values(l));
 let u = new Set([o.RECORDING, o.RESUMING, o.STARTING]),
  d = new Set([o.PAUSED, o.PAUSING]),
  g = new Set([o.PAUSED, o.PAUSING, o.RECORDING, o.RESUMING, o.STARTING]),
  m = {
   recordingParams: null,
   recordingState: o.NOT_STARTED,
   recordingControlDisplayState: o.NOT_STARTED,
   postProcessingState: s.NOT_STARTED,
   postProcessingProgress: 0,
   postProcessingHidden: !0,
   postProcessingAttemptCount: 0,
   postProcessingAllowRetry: !0,
   isDismissed: !1,
   dismissalPromise: null,
   suppressToasts: !1,
   speechOtid: null,
   speechId: null,
   initialSpeechObj: null,
   audioReadiness: i.l.OK,
   networkReadiness: a.f.OK,
   isMuted: !1,
   isControlMuted: !1,
   selectedAudioInputDevice: null,
   orderedAudioInputDevices: [],
   abnormalitiesDetected: {},
   initTimestamp: null
  },
  p = {
   speechOtid: null,
   retryState: c.IDLE,
   isDismissed: !1
  },
  f = 8 * n.d,
  _ = 3 * n.H,
  R = 4 * n.H,
  h = 3 * n.I,
  y = {
   [t.H.NEW_ADHOC_RECORDING]: `/${t.H.HOME}`
  },
  b = 5 * n.I,
  S = 60 * n.d,
  A = +n.I,
  I = new Set([r.f.HEADPHONE_DETECTED, r.f.NETWORK_OFFLINE, r.f.NO_PROPER_STOP, r.f.TAB_FREEZE]);
 e.s(["W", 0, p, "r", 0, m, "p", 0, {
  languageCode: "",
  countryCode: "",
  network: "WIFI"
 }, "z", 0, "Note", "M", 0, S, "m", 0, _, "e", 0, R, "j", 0, [.25, .1], "K", 0, "RECORDING.SELECTED_MIC", "k", 0, 2, "C", 0, b, "U", 0, A, "D", 0, c, "b", 0, u, "G", 0, 8e4, "t", 0, .97, "E", 0, I, "x", 0, {
  DURATION_LIMIT_EXCEEDED: "max_duration_exceeded"
 }, "_", 0, f, "A", 0, {
  USER_CLOSE_MODAL: "user_close_modal",
  USER_ACK_FAILURE: "user_acknowledge_failure",
  USER_DOWNLOAD_ON_FAILURE: "user_download_on_failure",
  USER_DELETE: "user_delete",
  AUTO_HIDE_IN_BACKGROUND: "auto_background_permanent",
  AUTO_HIDE_SUCCESS: "auto_hide_success",
  AUTO_HIDE_INDETERMINATE: "auto_hide_indeterminate"
 }, "g", 0, 500, "o", 0, {
  CROSS_TAB_REQUEST: "cross_tab_request",
  DESKTOP_REQUEST: "desktop_request"
 }, "L", 0, {
  CROSS_TAB_REQUEST: "cross_tab_request",
  DESKTOP_REQUEST: "desktop_request"
 }, "X", 0, {
  CROSS_TAB_REQUEST: "cross_tab_request"
 }, "N", 0, h, "l", 0, s, "u", 0, y, "F", 0, o, "H", 0, d, "I", 0, l, "y", 0, g], 184582), e.s([], 825509)
}, 560485, 522227, 952506, 964512, 297931, 777152, e => {
 "use strict";
 e.s(["f", () => I], 297931);
 var t = e.i(291239),
  r = e.i(146524),
  n = e.i(820585);
 e.i(521523);
 var i = e.i(173731);
 e.s(["f", 0, function(e) {
  let {
   clientRecordingId: a
  } = e, o = (0, n.f)(), s = (0, r.useRef)(a);
  s.current = a;
  let c = (0, t.x)((0, r.useCallback)((e, t) => s.current ? e(i.H)[s.current] ?? null : null, []));
  return (0, r.useEffect)(() => {
   if (!a) return;
   let e = o.sub(i.H, () => {});
   return () => e()
  }, [a]), {
   readRecordingWaveform: c,
   configAudioWaveform: (0, r.useCallback)(() => {}, [])
  }
 }], 560485);
 var a = e.i(706816),
  o = e.i(824504),
  s = e.i(469171),
  c = e.i(605747);

 function l(e) {
  let {
   clientRecordingId: t
  } = e, r = (0, s.g)("web_recording_cross_tab_controls", "enabled"), n = (0, o.y)(i.k), a = (0, o.y)(i.F), l = t ? n[t] : null, u = !!t && a.has(t), d = (0, c.f)({
   clientRecordingId: t ?? null
  });
  return r && !!l && d && !u
 }
 e.s(["f", 0, function(e) {
  let t = !!e?.otid || !!e?.clientRecordingId,
   r = t ? e?.otid ? {
    otid: e.otid
   } : e?.clientRecordingId ? {
    clientRecordingId: e.clientRecordingId
   } : {
    clientRecordingId: null
   } : {
    clientRecordingId: null
   },
   {
    isEnabled: n,
    clientRecordingId: c
   } = function() {
    let {
     isDesktop: e
    } = (0, a.z)(), t = (0, o.y)(i.P), r = l({
     clientRecordingId: t
    });
    return ((0, s.g)("web_recording_no_concurrent_recording", "enabled") || e) && r && t ? {
     isEnabled: !0,
     clientRecordingId: t
    } : {
     isEnabled: !1,
     clientRecordingId: null
    }
   }(),
   {
    isEnabled: u,
    clientRecordingId: d
   } = function(e) {
    let {
     otid: t = null,
     clientRecordingId: r = null
    } = e, n = (0, o.y)(i.X), a = t ? n[t] : null, s = r ?? a?.clientRecordingId ?? null;
    return l({
     clientRecordingId: s
    }) && s ? {
     isEnabled: !0,
     clientRecordingId: s
    } : {
     isEnabled: !1,
     clientRecordingId: null
    }
   }(r),
   g = t ? d : c;
  return (t ? u : n) && g ? {
   isEnabled: !0,
   clientRecordingId: g
  } : {
   isEnabled: !1,
   clientRecordingId: null
  }
 }], 522227);
 var u = e.i(516772),
  d = e.i(153138),
  g = e.i(752235),
  m = e.i(477422),
  p = e.i(908175),
  f = e.i(958e3);
 e.s(["f", 0, function(e) {
  let {
   clientRecordingId: n
  } = e, {
   screen: a
  } = (0, u.f)();
  ! function(e) {
   let {
    clientRecordingId: t
   } = e, n = (0, o.F)(f.f);
   (0, r.useEffect)(() => {
    if (t) return n(e => {
     let r = {
       ...e
      },
      n = (r[t] ?? 0) + 1;
     return r[t] = n, r
    }), () => {
     n(e => {
      let r = {
        ...e
       },
       n = (r[t] ?? 0) - 1;
      return r[t] = n, n <= 0 && delete r[t], r
     })
    }
   }, [t, n])
  }({
   clientRecordingId: n
  });
  let s = (0, o.F)(g.s),
   c = (0, o.F)(g.x),
   l = (0, o.F)(g.W),
   _ = (0, o.F)(g.G),
   R = (0, o.F)(g.E),
   h = (0, o.F)(g.F),
   y = (0, o.F)(g.v),
   {
    getBroadcastedRecordingByClientId: b
   } = {
    getBroadcastedRecordingByClientId: (0, t.x)((0, r.useCallback)((e, t, r) => {
     let n = e(i.k)[r];
     return n || null
    }, []))
   },
   {
    broadcast: S
   } = (0, d.f)(m.G),
   A = (0, r.useCallback)(() => {
    if (!n) return {
     screen: a,
     otid: null
    };
    let e = b(n);
    return {
     screen: a,
     otid: e?.speechOtid ?? null
    }
   }, [n, a, b]),
   I = (0, r.useCallback)(e => {
    if (!n) return;
    let t = A();
    (0, p.P)(t), s({
     ...e,
     clientRecordingId: n,
     broadcast: S
    })
   }, [n, s, S, A]),
   E = (0, r.useCallback)(e => {
    if (!n) return;
    let t = A();
    (0, p.D)(t), c({
     ...e,
     clientRecordingId: n,
     broadcast: S
    })
   }, [n, c, S, A]),
   C = (0, r.useCallback)(e => {
    if (!n) return;
    let t = A();
    (0, p.o)(t), l({
     ...e,
     clientRecordingId: n,
     broadcast: S
    })
   }, [n, l, S, A]),
   P = (0, r.useCallback)(() => {
    if (!n) return;
    let e = A();
    (0, p._)({
     ...e,
     isMuting: !0
    }), _({
     clientRecordingId: n,
     broadcast: S
    })
   }, [n, _, S, A]),
   v = (0, r.useCallback)(() => {
    if (!n) return;
    let e = A();
    (0, p._)({
     ...e,
     isMuting: !1
    }), R({
     clientRecordingId: n,
     broadcast: S
    })
   }, [n, R, S, A]);
  return {
   pauseRecording: I,
   resumeRecording: E,
   stopRecording: C,
   muteMicAudio: P,
   unmuteMicAudio: v,
   switchMicInput: (0, r.useCallback)(e => {
    if (!n) return;
    let t = A();
    (0, p.l)({
     ...t,
     device: e
    }), h({
     clientRecordingId: n,
     broadcast: S,
     selectedInput: e
    })
   }, [n, h, S, A]),
   refreshAudioInputs: (0, r.useCallback)(() => {
    n && y({
     clientRecordingId: n,
     broadcast: S
    })
   }, [n, y, S])
  }
 }], 952506);
 var _ = e.i(428663),
  R = e.i(437086),
  h = e.i(562208),
  y = e.i(185710),
  b = e.i(669158),
  S = e.i(427907);

 function A(e) {
  let {
   clientRecordingId: t
  } = e, r = (0, o.y)(i.k);
  return t ? r[t] ?? null : null
 }

 function I(e) {
  let t = (0, R.useRouter)(),
   n = (0, R.usePathname)(),
   i = A(e),
   a = i?.speechOtid,
   o = a ? `/${h.H.CONVERSATION_PAGE}/${a}` : null,
   s = (0, r.useMemo)(() => o && (0, S.M)(n, o), [n, o]),
   c = (0, r.useCallback)(e => {
    if (!o) return null;
    let t = new URLSearchParams;
    for (let [r, n] of(t.set(y.B.TAB, b.o.AI_CHAT), Object.entries(e ?? {}))) null != n && t.set(r, n);
    return `${o}?${t.toString()}`
   }, [o]);
  return {
   isAtRecordingPage: s,
   beenToRecordingPage: !0,
   returnToRecordingPage: (0, r.useCallback)(e => {
    let {
     extraParam: r
    } = e ?? {};
    (0, _.f)(h.H.RECORDING, () => {
     let e = c(r);
     e && t.push(e)
    })
   }, [t, c])
  }
 }
 e.s(["f", 0, A], 964512), e.i(85886);
 var E = e.i(496388);
 e.s(["f", 0, function() {
  let e = (0, r.useRef)(null),
   t = (0, o.y)(E.A),
   n = (0, r.useRef)(t);
  return n.current = t, {
   readRecordingWaveform: (0, r.useCallback)(() => {
    let t = e.current;
    if (!t) return null;
    let r = n.current();
    return r ? (r.getFloatTimeDomainData(t), t) : null
   }, []),
   configAudioWaveform: (0, r.useCallback)(r => {
    if (r) {
     let n = t();
     n && (n.fftSize = 2 * r, e.current = new Float32Array(n.frequencyBinCount))
    } else e.current = null
   }, [t])
  }
 }], 777152)
}, 612452, e => {
 "use strict";
 e.s(["useActiveRecordingSpeech", () => i]);
 var t = e.i(824504),
  r = e.i(822273);
 e.i(85886);
 var n = e.i(496388);

 function i(e) {
  let i = (0, t.y)(n.G),
   {
    data: a
   } = (0, r.t)(i ?? "", e, {
    enabled: !!i
   });
  return {
   recordingSpeechOtid: i,
   recordingSpeech: a
  }
 }
}, 674813, e => {
 "use strict";
 var t = e.i(291239),
  r = e.i(146524);
 e.i(85886);
 var n = e.i(496388);
 e.s(["useReadSpeechDuration", 0, function() {
  return {
   getSpeechDuration: (0, t.x)((0, r.useCallback)(e => e(n.L), []))
  }
 }])
}, 562022, 605747, 919085, e => {
 "use strict";
 let t;
 var r = e.i(824504);
 e.i(85886);
 var n = e.i(196552),
  i = e.i(657034);
 e.i(521523);
 var a = e.i(870058);

 function o(e) {
  let {
   clientRecordingId: t
  } = e, {
   atom: n
  } = (0, i.f)(a.U, t), o = (0, r.y)(n);
  return !!t && !!o
 }
 e.s(["f", 0, o], 605747);
 var s = e.i(606214),
  c = e.i(108186),
  l = e.i(230600),
  u = e.i(330436),
  d = e.i(408491),
  g = e.i(965296);
 e.i(455707);
 var m = e.i(791525);
 let p = "keyValues",
  f = (0, d.$)("shared.jotai.indexeddb"),
  _ = {
   timeout: +g.I,
   numRetries: 1
  },
  R = function(e, r) {
   let n, i, a = (t || (t = (0, m.f)({
     dbName: "otterdefaultdb",
     dbVersion: 1,
     onUpgrade: e => {
      e.createObjectStore(p)
     }
    })), t),
    o = new Set,
    s = new Set,
    l = `atom.idb.${e}`;

   function u(e) {
    try {
     n?.postMessage(e)
    } catch (e) {
     f.error({
      eventName: "BroadcastAPI_PostMessageFailure",
      attributes: {
       BroadcastChannelKey: l
      },
      error: e
     })
    }
    s.forEach(t => {
     t(void 0 === e ? r : e)
    })
   }
   let d = Promise.resolve(r);
   return (0, c.N)(e, r, {
    getItem(e, t) {
     try {
      if (i) return i;
      if (!a) return d;
      a.connect();
      let r = a.query(t => t.get(p, e), _).then(e => void 0 === e ? t : e).catch(() => d);
      return i = r, r
     } catch {
      return d
     }
    },
    async setItem(e, t) {
     try {
      if (!a) return;
      a.connect(), await a.query(r => r.put(p, t, e), _), i = Promise.resolve(t), u(t)
     } catch {}
    },
    async removeItem(e) {
     try {
      if (!a) return;
      a.connect(), await a.query(t => t.delete(p, e), _), i = d, u(void 0)
     } catch {}
    },
    subscribe(e, t) {
     s.add(t),
      function() {
       try {
        if (n || !window.BroadcastChannel) return;
        (n = new BroadcastChannel(l)).onmessage = e => {
         o.forEach(t => {
          t(e)
         })
        }
       } catch {}
      }();
     let a = e => {
      void 0 === e.data ? (i = d, t(r)) : (i = Promise.resolve(e.data), t(e.data))
     };
     return o.add(a), () => {
      s.delete(t), o.delete(a),
       function() {
        try {
         if (!n || o.size > 0) return;
         n.close(), n = void 0
        } catch {}
       }()
     }
    }
   })
  }("media-controls.web-recordings", {}),
  h = (0, c.u)(R),
  y = (0, s.g)(e => {
   let t = {},
    r = e(h);
   if (!r) return t;
   for (let e in r) {
    let n = r[e],
     i = n?.data?.speechOtid;
    i && (t[i] = {
     ...n,
     clientRecordingId: e
    })
   }
   return t
  }),
  b = (0, l.f)(e => (0, s.g)(t => t(y)[e] ?? null));
 u.f && (R.debugLabel = "persistedRecordingsMetadataMapAtom", y.debugLabel = "otidToPersistedRecordingsMetadataMapAtom"), e.s(["c", 0, b, "o", 0, R], 919085), e.s(["useRecorderRecordingLiveStatus", 0, function(e) {
  let {
   otid: t
  } = e, a = (0, r.y)(n.d), {
   metadata: s
  } = function(e) {
   let {
    otid: t
   } = e, {
    atom: n
   } = (0, i.f)(b, t);
   return {
    metadata: (0, r.y)(n)
   }
  }({
   otid: t
  }), c = o({
   clientRecordingId: s?.clientRecordingId ?? null
  });
  return a === t || c ? {
   isLive: !0
  } : s ? {
   isLive: !1
  } : null
 }], 562022)
}, 120939, e => {
 "use strict";
 var t = e.i(247457),
  r = e.i(706816),
  n = e.i(824504),
  i = e.i(146524);
 e.i(85886);
 var a = e.i(496388),
  o = e.i(773798);
 e.i(825509);
 var s = e.i(184582),
  c = e.i(818575);
 e.s(["useRecordingLogoutIntegration", 0, function() {
  let {
   isDesktop: e
  } = (0, r.z)(), l = (0, n.F)(o.y), u = (0, n.y)(a.H), d = (0, n.y)(a.$);
  return {
   onRecorderLogoutIntegration: (0, i.useCallback)(async () => {
    try {
     if (u === s.F.NOT_STARTED) return !0;
     let r = u === s.F.STOPPED || u === s.F.STOPPING;
     if (e) return await (0, t.k)(!r);
     return r || l({
      reason: c.t.MANUAL_LOGOUT
     }), await d?.promise, !0
    } catch {}
   }, [u, d, e, l])
  }
 }])
}, 867599, e => {
 "use strict";
 e.s(["useRecordingNavigation", () => p]);
 var t = e.i(428663),
  r = e.i(824504),
  n = e.i(437086),
  i = e.i(146524),
  a = e.i(562208),
  o = e.i(185710),
  s = e.i(669158),
  c = e.i(323125),
  l = e.i(766366),
  u = e.i(427907),
  d = e.i(953470);
 e.i(85886);
 var g = e.i(496388);
 e.i(825509);
 var m = e.i(184582);

 function p() {
  let e = (0, n.useRouter)(),
   p = (0, n.usePathname)(),
   f = (0, n.useSearchParams)(),
   _ = (0, r.y)(g.G),
   R = (0, r.y)(g.Q),
   h = (0, i.useRef)(p);
  h.current = p;
  let [y, b] = (0, i.useState)(null), S = y === _, A = (0, i.useRef)(new Set), I = (0, i.useMemo)(() => (0, u.M)(p, a.H.RECORDING) || (0, u.M)(p, a.H.NEW_ADHOC_RECORDING), [p]), E = (0, i.useRef)(I);
  E.current = I;
  let C = (0, i.useCallback)(async () => {
    if (R) return;
    let e = (0, l.X)();
    A.current.add(e), await e.promise, A.current.delete(e)
   }, [R]),
   P = (0, i.useCallback)(async () => {
    if (R) return;
    let e = C();
    await Promise.race([e, (0, c.f)({
     forceRefetch: !0
    }).then(t => {
     if (!1 !== t) return e
    })])
   }, [R, C]),
   v = (0, i.useCallback)(e => {
    let t = new URLSearchParams,
     r = f.get("overlay");
    for (let [n, i] of(r && t.set("overlay", r), Object.entries(e ?? {}))) null != i && t.set(n, i);
    return t
   }, [f]),
   T = (0, i.useCallback)(e => {
    if ((0, u.M)(p, a.H.RECORDING)) return null;
    let t = Object.entries(m.u).find(([e]) => (0, u.M)(p, e))?.[1] ?? p,
     r = v({
      ...e,
      [o.B.TAB]: s.o.AI_CHAT,
      r: t
     });
    return `${a.H.RECORDING}?${r.toString()}`
   }, [p, v]),
   O = (0, i.useCallback)(e => {
    let t = window.navigation;
    if (!t) return;
    let r = (t.entries?.() ?? []).findLast(t => {
     try {
      return new URL(t.url).pathname === e
     } catch {
      return !1
     }
    });
    r && t.traverseTo?.(r.key)
   }, []),
   D = (0, i.useCallback)(r => {
    let {
     forceNavigate: n,
     extraParam: i
    } = r ?? {}, o = T(i);
    o && (0, t.f)(o, t => {
     n ? e.push(t) : (0, c.f)({
      forceRefetch: !0
     }).then(r => {
      h.current === p && (!1 === r ? e.push(t) : O(a.H.RECORDING))
     })
    })
   }, [e, p, T, O]),
   w = (0, i.useCallback)(async () => {
    if (await P(), !E.current) return;
    let t = f.get("r");
    if (t) {
     if ((0, u.M)(t, a.H.RECORDING)) return e.push(`/${a.H.HOME}`);
     e.push(t)
    } else e.back()
   }, [e, f, P]),
   N = (0, i.useCallback)(async () => {
    if (!_ || (await P(), !(0, u.M)(h.current, a.H.RECORDING))) return;
    let t = new URLSearchParams;
    t.set(o.B.SURFACE_CHAT, "true");
    let r = `/${a.H.CONVERSATION_PAGE}/${_}?${t.toString()}`;
    e.push(r)
   }, [e, _, P]),
   k = (0, i.useCallback)(e => {
    let t = v(e);
    (0, d.L)(e => {
     e.location.href = `${p}?${t.toString()}`
    })
   }, [e, p, v]);
  return (0, i.useEffect)(() => {
   !_ || I && b(_)
  }, [_, I, p]), (0, i.useEffect)(() => {
   if (R) {
    for (let e of A.current) e.resolve();
    A.current = new Set
   }
  }, [R]), {
   isAtRecordingPage: I,
   beenToRecordingPage: S,
   returnToRecordingPage: D,
   exitToStartingOrPrevPage: w,
   exitToConversationPage: N,
   reloadPreRecordingPage: k
  }
 }
}, 687631, 146265, 912134, 29290, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(491969),
  n = e.i(408491),
  i = e.i(265535),
  a = e.i(824504),
  o = e.i(592116),
  s = e.i(146524);
 e.i(85886);
 var c = e.i(496388),
  l = e.i(773798),
  u = e.i(196552);
 e.i(825509);
 var d = e.i(184582);
 let g = {
   StartRecordingError: "start_recording_error",
   GenericRecordingFailure: "generic_recording_failure",
   WarnReachedMaxDuration: "warn_reached_max_duration",
   WarnApproachingMaxDuration: "warn_approaching_max_duration",
   MicPermissionDenied: "mic_permission_denied",
   CreateRecordingFail: "create_recording_fail",
   AudioDeviceConnected: "audio_device_connected",
   RecordingSavedLocation: "recording_saved_location",
   OfflineSampleUpload: "offline_sample_upload",
   NonRecordingTabAudioPermission: "non_recording_tab_audio_permission"
  },
  m = {
   [g.StartRecordingError]: {
    clearOwnCategory: !0,
    clearOwnCategorySameRecording: !1,
    clearsCategory: new Set([]),
    clearOnNextRecording: !0,
    broadcastEnabled: !0,
    broadcastOnly: !1
   },
   [g.GenericRecordingFailure]: {
    clearOwnCategory: !0,
    clearOwnCategorySameRecording: !1,
    clearsCategory: new Set([]),
    clearOnNextRecording: !0,
    broadcastEnabled: !0,
    broadcastOnly: !1
   },
   [g.WarnReachedMaxDuration]: {
    clearOwnCategory: !0,
    clearOwnCategorySameRecording: !1,
    clearsCategory: new Set([g.WarnApproachingMaxDuration]),
    clearOnNextRecording: !0,
    broadcastEnabled: !0,
    broadcastOnly: !1
   },
   [g.WarnApproachingMaxDuration]: {
    clearOwnCategory: !0,
    clearOwnCategorySameRecording: !1,
    clearsCategory: new Set([]),
    clearOnNextRecording: !0,
    broadcastEnabled: !0,
    broadcastOnly: !1
   },
   [g.MicPermissionDenied]: {
    clearOwnCategory: !0,
    clearOwnCategorySameRecording: !1,
    clearsCategory: new Set([g.AudioDeviceConnected]),
    clearOnNextRecording: !0,
    broadcastEnabled: !0,
    broadcastOnly: !1
   },
   [g.CreateRecordingFail]: {
    clearOwnCategory: !0,
    clearOwnCategorySameRecording: !1,
    clearsCategory: new Set([g.AudioDeviceConnected]),
    clearOnNextRecording: !0,
    broadcastEnabled: !0,
    broadcastOnly: !1
   },
   [g.AudioDeviceConnected]: {
    clearOwnCategory: !0,
    clearOwnCategorySameRecording: !1,
    clearsCategory: new Set([g.MicPermissionDenied]),
    clearOnNextRecording: !0,
    broadcastEnabled: !0,
    broadcastOnly: !1
   },
   [g.RecordingSavedLocation]: {
    clearOwnCategory: !1,
    clearOwnCategorySameRecording: !1,
    clearsCategory: new Set([g.AudioDeviceConnected]),
    clearOnNextRecording: !1,
    broadcastEnabled: !0,
    broadcastOnly: !1
   },
   [g.OfflineSampleUpload]: {
    clearOwnCategory: !1,
    clearOwnCategorySameRecording: !0,
    clearsCategory: new Set,
    clearOnNextRecording: !1,
    broadcastEnabled: !1,
    broadcastOnly: !1
   },
   [g.NonRecordingTabAudioPermission]: {
    clearOwnCategory: !0,
    clearOwnCategorySameRecording: !1,
    clearsCategory: new Set,
    clearOnNextRecording: !0,
    broadcastEnabled: !0,
    broadcastOnly: !0
   }
  };
 e.s(["d", 0, m, "s", 0, g], 146265);
 var p = e.i(316057),
  f = e.i(859220),
  _ = e.i(153138),
  R = e.i(477422),
  h = e.i(291239);

 function y() {
  return {
   getRecordingByClientId: (0, h.x)((0, s.useCallback)((e, t, r) => {
    let n = e(u.z),
     i = e(u.x),
     a = n[r],
     o = i[r] ?? 0;
    return a ? {
     ...a,
     speechDuration: o
    } : null
   }, []))
  }
 }
 e.s(["f", 0, y], 912134);
 let b = (0, n.$)("media-controls");

 function S() {
  let {
   getRecordingByClientId: e
  } = y(), {
   broadcast: t
  } = (0, _.f)(R.h), n = (0, s.useRef)(-1), i = (0, s.useRef)({}), a = (0, s.useCallback)(e => {
   let {
    el: a,
    opts: o,
    broadcastEnabled: s,
    broadcastOnly: c
   } = e, l = c ? n.current-- : (0, p.a)(a, o);
   if (o.clientRecordingId && s) try {
    t({
     action: R.U.ADD_TOAST,
     clientRecordingId: o.clientRecordingId,
     sourceToastId: l,
     toastProps: (0, f.O)(a.props, ["description", "descriptionContainerClassName", "showCloseIcon"]),
     toastOptions: o,
     toastType: a.type === r.F ? "error" : "default"
    })
   } catch (e) {
    b.error({
     eventName: "MediaControlsError",
     attributes: {
      Section: "RecordingToast"
     },
     error: e
    })
   }
   return c && (i.current[l] = {
    id: l,
    element: null,
    open: !1,
    toastOptions: o
   }), l
  }, [t]), o = (0, s.useCallback)(e => {
   let {
    toastId: r,
    clientRecordingId: n,
    broadcastEnabled: a
   } = e;
   (0, p.X)(r), delete i.current[r], n && a && t({
    action: R.U.REMOVE_TOAST,
    clientRecordingId: n,
    sourceToastId: r
   })
  }, [t]);
  return {
   addToast: (0, s.useCallback)((t, r) => {
    let {
     category: n,
     clientRecordingId: i
    } = r ?? {};
    if (!n) return;
    if (i) {
     let t = e(i);
     if (t?.suppressToasts) return
    }
    let s = (0, p.m)(),
     {
      clearOwnCategory: c,
      clearOwnCategorySameRecording: l,
      clearsCategory: u,
      broadcastEnabled: d,
      broadcastOnly: g
     } = m[n];
    for (let e of s) {
     let {
      category: t,
      data: r
     } = e.toastOptions ?? {}, {
      clearOnNextRecording: a = !1,
      broadcastEnabled: s
     } = m[t] ?? {}, {
      isRecordingToast: d,
      clientRecordingId: g
     } = r ?? {}, p = g === i || null == g && null == i;
     d && (l && t === n && p || c && t === n || t && u.has(t) ? o({
      toastId: e.id,
      clientRecordingId: g,
      broadcastEnabled: s
     }) : a && !p && o({
      toastId: e.id,
      clientRecordingId: g,
      broadcastEnabled: s
     }))
    }
    return a({
     el: t,
     opts: {
      ...r,
      category: n,
      data: {
       clientRecordingId: i,
       isRecordingToast: !0
      }
     },
     broadcastEnabled: d,
     broadcastOnly: g
    })
   }, [a, o]),
   removeToast: (0, s.useCallback)(e => {
    let t = (0, p.m)(),
     r = i.current[e] ?? t.find(t => t.id === e);
    if (!r) return;
    let {
     data: n,
     category: a
    } = r.toastOptions ?? {}, s = n ?? {};
    if (!s.isRecordingToast) return;
    let {
     broadcastEnabled: c = !1
    } = m[a ?? "_other"] ?? {};
    o({
     toastId: r.id,
     clientRecordingId: s.clientRecordingId,
     broadcastEnabled: c
    })
   }, [o]),
   dismissToasts: (0, s.useCallback)(e => {
    for (let t of (0, p.m)()) {
     let {
      data: r,
      category: n
     } = t.toastOptions ?? {}, i = r ?? {};
     if (i.clientRecordingId !== e || !i.isRecordingToast) continue;
     let {
      broadcastEnabled: a = !1
     } = m[n ?? "_other"] ?? {};
     o({
      toastId: t.id,
      clientRecordingId: e,
      broadcastEnabled: a
     })
    }
   }, [o])
  }
 }
 e.s(["f", 0, S], 29290);
 let A = (0, n.$)("media-controls");
 e.s(["useRecordingOfflineSampleRetry", 0, function(e) {
  let {
   speechOtid: n,
   isDisabled: m = !1
  } = e, p = (0, o.r)("recording.adhoc_recording"), {
   addToast: f
  } = S(), _ = (0, a.F)(u.Z), R = (0, a.F)(l.e), h = (0, a.F)(l.G), y = (0, a.y)(c.B), b = (0, a.y)(c.p)[n] ?? null, I = !!b && y && !b.isDismissed, E = b?.retryState === d.D.STARTING_DISPLAYABLE || b?.retryState === d.D.IN_PROGRESS_DISPLAYABLE;
  return (0, s.useEffect)(() => {
   m || _(!0)
  }, [m, _]), {
   canRetryOfflineSamples: I,
   isRetryingOfflineSamples: E,
   retryOfflineSamples: (0, s.useCallback)(() => {
    try {
     (0, i.f)(b);
     let {
      clientRecordingId: e
     } = b;
     R({
      clientRecordingId: e
     });
     let n = p("toasts.retry_offline_sample_started");
     f((0, t.jsx)(r.r, {
      description: n
     }), {
      duration: 1e4,
      clientRecordingId: e,
      category: g.OfflineSampleUpload
     })
    } catch (n) {
     let e = p("toasts.retry_offline_sample_start_failed");
     f((0, t.jsx)(r.F, {
      description: e
     }), {
      duration: 5e3,
      clientRecordingId: b?.clientRecordingId ?? null,
      category: g.OfflineSampleUpload
     }), A.error({
      eventName: "MediaControlsError",
      attributes: {
       Section: "RetryOfflineSample"
      },
      error: n
     })
    }
   }, [n, b, f, R, p]),
   dismissOfflineSamples: (0, s.useCallback)(() => {
    try {
     (0, i.f)(b);
     let {
      clientRecordingId: e
     } = b;
     h({
      clientRecordingId: e
     })
    } catch (e) {
     A.error({
      eventName: "MediaControlsError",
      attributes: {
       Section: "DismissOfflineSample"
      },
      error: e
     })
    }
   }, [b, h])
  }
 }], 687631)
}, 507642, e => {
 "use strict";
 var t = e.i(824504),
  r = e.i(146524);
 e.i(85886);
 var n = e.i(496388),
  i = e.i(773798);
 e.i(825509);
 var a = e.i(184582);
 e.s(["useRecordingSimplifiedStop", 0, function() {
  let e = (0, t.F)(i.y),
   o = (0, t.y)(n.H),
   s = (0, t.y)(n.$);
  return {
   stopAndWaitRecording: (0, r.useCallback)(async (...t) => {
    try {
     if (!a.y.has(o)) return;
     e(...t), await s?.promise
    } catch {}
   }, [e, o, s])
  }
 }])
}, 660350, e => {
 "use strict";
 var t = e.i(437086),
  r = e.i(143364),
  n = e.i(146524),
  i = e.i(562208),
  a = e.i(427907);
 e.i(825509);
 var o = e.i(184582);
 e.s(["useRecordingStartContext", 0, function() {
  let e = (0, t.usePathname)();
  return {
   suggestedRecordStartParams: (0, n.useMemo)(() => {
    let t = (0, r.G)(e.split("/"));
    if ((0, a.M)(e, i.H.GROUP)) {
     let e = t[1];
     return {
      type: o.I.CHANNEL,
      ...e && {
       groupId: e
      }
     }
    }
    if ((0, a.M)(e, i.H.FOLDER)) {
     let e = t[1] || void 0;
     return {
      type: o.I.FOLDER,
      ...e && {
       folderId: e
      }
     }
    }
    return {
     type: o.I.GLOBAL
    }
   }, [e])
  }
 }])
}, 167058, 820094, 734432, 168519, 475213, 974969, e => {
 "use strict";
 e.s([], 167058), e.s(["useRecording", () => et], 475213), e.s(["f", () => J], 168519), e.s(["f", () => X], 734432), e.s(["useRecordingSimplifiedStart", () => en], 974969), e.i(250651), e.i(866087), e.i(612452), e.i(674813), e.i(562022), e.i(120939);
 var t = e.i(867599);
 e.i(687631), e.i(507642);
 var r = e.i(660350),
  n = e.i(560485),
  i = e.i(522227),
  a = e.i(952506),
  o = e.i(297931),
  s = e.i(964512),
  c = e.i(777152),
  l = e.i(888009),
  u = e.i(491969),
  d = e.i(706816),
  g = e.i(408491),
  m = e.i(265535),
  p = e.i(832531),
  f = e.i(824504),
  _ = e.i(437086),
  R = e.i(592116),
  h = e.i(723237),
  y = e.i(146524),
  b = e.i(534992),
  S = e.i(794678),
  A = e.i(323125),
  I = e.i(894930);
 e.i(85886);
 var E = e.i(196552),
  C = e.i(373173),
  P = e.i(91201),
  v = e.i(496388),
  T = e.i(773798),
  O = e.i(959904),
  D = e.i(184582),
  w = e.i(146265),
  N = e.i(645868),
  k = e.i(135193),
  x = e.i(503556),
  L = e.i(587513),
  U = e.i(908175),
  M = e.i(253211),
  F = e.i(98752),
  j = e.i(434376),
  G = e.i(29290),
  H = e.i(565729),
  $ = e.i(642112),
  B = e.i(987822),
  z = e.i(342429),
  q = e.i(562208);
 e.i(231143);
 let W = {
  SIGNUP_PUBLIC_PAGE: "signup-public-page",
  RECORDER_OVERLAY: "recorder-overlay",
  SUBSCRIPTION_USAGE_OVERLAY: "subscription-usage-overlay",
  DEPARTMENT_ROLE_SELECTOR: "department-role-selector",
  LANGUAGE_INTRO_OVERLAY: "language-intro-overlay",
  GET_STARTED_DOWNLOAD_APP: "get-started-download-app",
  CHANNEL_DISCOVERABILITY_MODAL_KEY: "channel-discoverability-modal",
  DELETE_CHANNEL_MODAL_KEY: "delete-channel-modal",
  LEAVE_CHANNEL_MODAL_KEY: "leave-channel-modal",
  RENAME_CHANNEL_MODAL_KEY: "rename-channel-modal"
 };
 e.s(["f", 0, W], 820094);
 var Y = e.i(711286),
  K = e.i(907811),
  V = e.i(215435),
  Q = e.i(899824);

 function X() {
  let e = (0, _.useRouter)(),
   t = (0, R.r)("subscription/notifications"),
   {
    data: r
   } = (0, p.f)((0, H.f)()),
   {
    showModal: n,
    hideModal: i
   } = (0, Y.i)(W.SUBSCRIPTION_USAGE_OVERLAY),
   a = r?.plan_type,
   o = (0, y.useMemo)(() => r ? (0, K.L)(r) : null, [r]),
   s = (0, y.useMemo)(() => a ? (0, K.K)(a) : null, [a]),
   c = (0, y.useCallback)(t => {
    switch (a) {
     case "free":
     case "reward":
     case "premium":
     case "premium_trial":
      if (!s) return;
      ! function(e) {
       let {
        upgradePlanType: t,
        notificationType: r,
        minutesUsed: n
       } = e;
       (0, Q.z)((0, V.Mu)({
        UpgradePlanType: t,
        PremiumFeature: V.wM.monthlyMinuteLimit,
        LimitStatus: "limit_reached" === r ? V.kZ.limitReached : V.kZ.limitApproaching,
        LimitUsage: n,
        UpgradeTrigger: V.wR.featureInteraction
       }))
      }({
       notificationType: "limit_reached",
       minutesUsed: t?.minutesUsed,
       upgradePlanType: s.upgradePlan
      }), window.open(function(e) {
       if (!e.includes("/purchase/")) return e;
       try {
        let t = /^https?:\/\//.test(e),
         r = new URL(e, window.location.origin);
        return r.searchParams.set("utm_content", (0, $.z)()), t ? r.toString() : `${r.pathname}${r.search}${r.hash}`
       } catch {
        let t = e.includes("?") ? "&" : "?";
        return `${e}${t}utm_content=${encodeURIComponent((0,$.z)())}`
       }
      }(s.url), "_blank");
      break;
     case "team":
      window.open(z.h, "_blank");
      break;
     case "team_free":
     case "team_free_pro":
      e.push(q.H.SETTINGS_PLAN)
    }
    i()
   }, [a, s, e, i]),
   u = (0, y.useCallback)(e => {
    if (!a) return;
    let r = function(e) {
     switch (e) {
      case "free":
      case "reward":
      case "premium":
      case "premium_trial":
       return {
        message: "message_basic_pro", ctaText: "cta_basic_pro"
       };
      case "team":
      case "enterprise":
       return {
        message: "message_business", ctaText: "cta_business"
       };
      case "team_free":
      case "team_free_pro":
       return {
        message: "message_team_free", ctaText: "cta_team_free"
       };
      default:
       (0, B.f)(e)
     }
    }(a);
    n(W.SUBSCRIPTION_USAGE_OVERLAY, {
     ...e,
     header: t("limit_reached.title"),
     message: s ? t(`limit_reached.${r.message}`, {
      upgradePlanName: `Otter ${s.name}`
     }) : null,
     actionText: t(`limit_reached.${r.ctaText}`),
     actionCallback: c
    })
   }, [n, a, s, c, t]),
   d = (0, y.useCallback)(e => {
    if (!a || !o) return;
    let r = function(e) {
     switch (e) {
      case "free":
      case "reward":
      case "premium":
      case "premium_trial":
       return {
        message: "message_basic_pro", ctaText: "cta_basic_pro"
       };
      case "team":
      case "enterprise":
       return {
        message: "message_business", ctaText: "cta_business"
       };
      default:
       return null
     }
    }(a);
    n(W.SUBSCRIPTION_USAGE_OVERLAY, {
     ...e,
     header: t("threshold_reached.title"),
     message: r && s ? t(`threshold_reached.${r.message}`, {
      daysLeft: o?.daysToCycleEnd,
      upgradePlanName: `Otter ${s.name}`
     }) : null,
     actionText: r ? t(`threshold_reached.${r.ctaText}`) : null,
     actionCallback: c
    })
   }, [n, a, o, s, c, t]),
   g = (0, y.useCallback)(e => {
    let r = t("out_of_minutes.email_subject"),
     i = t("out_of_minutes.email_body_header");
    e && (i += t("out_of_minutes.email_body_speech", {
     requiredMinutes: Math.ceil((e.duration - e.accessSeconds) / 60),
     speechTitle: e.title
    })), i += t("out_of_minutes.email_body_options");
    let a = `mailto:support@otter.ai?subject=${encodeURIComponent(r)}&body=${encodeURIComponent(i)}`,
     o = t.rich("out_of_minutes.cta", {
      link: e => (0, l.jsx)("a", {
       href: a,
       target: "_blank",
       rel: "noreferrer",
       className: "text-primary hover:underline",
       children: e
      })
     });
    n(W.SUBSCRIPTION_USAGE_OVERLAY, {
     header: t("out_of_minutes.title"),
     message: t("out_of_minutes.message"),
     messageNode: o
    })
   }, [n, t]);
  return {
   subscriptionUsage: o,
   openLimitReachedOverlay: u,
   openLimitThresholdOverlay: d,
   openSalesAssistedLimitReachedOverlay: (0, y.useCallback)(e => {
    if (!a) return;
    let {
     overrideRemainingMinutes: r,
     ...i
    } = e ?? {};
    n(W.SUBSCRIPTION_USAGE_OVERLAY, {
     ...i,
     header: t("limit_reached.title"),
     message: t("limit_reached.message_sales_assisted"),
     overrideRemainingMinutes: r
    })
   }, [n, t]),
   openOutOfMinutesOverlay: g
  }
 }
 e.i(825509);
 let Z = (0, g.$)("media-controls");

 function J(e) {
  return ee(e)
 }

 function ee(e) {
  let {
   isEntryPoint: n = !1
  } = e ?? {}, [i] = (0, y.useState)(`useRecording_${crypto.randomUUID()}`), a = (0, R.r)("recording.adhoc_recording"), {
   parsedResult: o
  } = (0, S.useDeviceInfo)(), {
   isDesktop: s
  } = (0, d.z)(), {
   data: c
  } = (0, p.f)((0, b.G)()), {
   userid: g,
   user: $
  } = c ?? {}, {
   name: B = ""
  } = $ ?? {}, z = (0, _.useSearchParams)().get(O.f.AUTOSTART), q = (0, f.y)(E.c), W = (0, f.y)(v.G), Y = (0, f.y)(v.H), V = (0, f.y)(v.Y), Q = (0, f.y)(v.u), J = (0, f.y)(v.R), ee = (0, f.y)(v.K), et = (0, f.y)(v.N), er = (0, f.y)(v.B), en = (0, h.H)(g) && er, ei = (0, f.y)(v.q), ea = (0, f.F)(P.J), eo = (0, f.F)(P.Z), es = (0, f.F)(T.r), ec = (0, f.F)(T.z), el = (0, f.F)(T.O), eu = (0, f.F)(T.y), ed = (0, f.F)(T.u), eg = (0, f.F)(T.E), em = (0, f.F)(T.l), ep = (0, f.F)(T.A), ef = (0, f.F)(T.T), e_ = (0, f.F)(T.d), eR = (0, f.F)(T.Z), eh = (0, f.F)(E.Z), ey = (0, f.F)(C.p), eb = (0, f.F)(C.R), {
   validatePreRecording: eS
  } = function() {
   let e = (0, f.F)(C.p),
    {
     refetch: t
    } = (0, p.f)((0, H.f)()),
    {
     subscriptionUsage: r,
     openLimitReachedOverlay: n,
     openLimitThresholdOverlay: i
    } = X(),
    [a, o] = (0, f.q)(E.H),
    s = (0, y.useCallback)(() => ((async () => {
     let {
      data: e
     } = await t();
     o((e ? (0, K.L)(e) : null) ?? r ?? null)
    })(), !!(!r || r?.hasRemainingQuota) || (n(), !1)), [r, o, t, n]),
    c = (0, y.useCallback)(async () => {
     let {
      data: e
     } = await t();
     if (!e) return;
     let r = (0, K.L)(e);
     if (r) {
      if (!r.hasRemainingQuota) return void n();
      if ("free" === e.plan_type) {
       if (!D.j.some(e => {
         let t = !a || null == a.remainingPercentage || a.remainingPercentage > e,
          n = r && null !== r.remainingPercentage && r.remainingPercentage <= e;
         return t && n
        })) return;
       i()
      }
     }
    }, [a, t, i]);
   return (0, y.useEffect)(() => {
    e({
     handleId: "useRecordingUsageCheck",
     onRecorderUIDismissed: c
    })
   }, [e, c]), {
    validatePreRecording: s
   }
  }(), {
   reloadPreRecordingPage: eA
  } = (0, t.useRecordingNavigation)(), {
   suggestedRecordStartParams: eI
  } = (0, r.useRecordingStartContext)(), {
   getConfigs: eE,
   isConfigReady: eC
  } = (0, j.f)(), {
   isConcurrentWebRecordingDisallowed: eP
  } = (0, F.f)(), {
   addToast: ev
  } = (0, G.f)(), {
   isDetected: eT,
   isDetectionReady: eO
  } = (0, M.f)(), eD = eC && en && eO, ew = !!z, eN = eD && Y === D.F.NOT_STARTED && (!eP || !eT) && !ew, ek = (0, y.useRef)(eN);
  ek.current = eN;
  let ex = a(ew ? "start_recording.disabled_reasons.recording_is_starting" : eD ? "start_recording.disabled_reasons.no_concurrent_recording" : "start_recording.disabled_reasons.recorder_not_ready"),
   eL = (0, y.useCallback)(async e => {
    try {
     ea();
     let {
      type: t = D.I.GLOBAL,
      skipReloadToStartOnVersionSkew: r = !1,
      ...n
     } = e ?? {}, i = (0, N.d)(t);
     if ((0, m.f)((0, h.H)(g), "Missing User ID"), (0, m.f)(eD, "Recorder Not Ready"), (0, m.f)(!ew, "Autostart in-progress"), !eS()) return;
     let a = await (0, A.f)({
       forceRefetch: !0
      }),
      s = !0 === a;
     if (r && s) Z.warn({
      eventName: "StartRecording_VersionSkewReloadSkipped"
     });
     else if (s) {
      Z.warn({
       eventName: "StartRecording_VersionSkewReload"
      }), eA((0, x.H)(e));
      return
     }
     let c = await eE(),
      {
       regionCode: l,
       languageCode: u
      } = (0, I.Q)(),
      d = (0, L.u)(),
      p = await (0, N.s)();
     if (!ek.current) throw new k.f;
     return es({
      ...D.p,
      ...u && {
       languageCode: u
      },
      ...l && {
       countryCode: l
      },
      ...i,
      ...n,
      ...p,
      type: t,
      userId: g,
      deviceInfo: o,
      userName: B,
      preferredAudioInput: d,
      configs: c
     })
    } catch (t) {
     let e = t instanceof k.f ? a("toasts.start_recording_fail_concurrency") : s ? a("toasts.start_recording_fail_desktop") : a("toasts.start_recording_fail");
     ev((0, l.jsx)(u.F, {
      description: e
     }), {
      duration: 5e3,
      clientRecordingId: null,
      category: w.s.StartRecordingError
     }), Z.error({
      eventName: "StartRecordingFailure",
      error: t
     })
    } finally {
     eo()
    }
   }, [s, i, g, B, o, eD, ew, eE, es, ey, eS, eA, ev, a]),
   eU = (0, y.useCallback)(e => {
    (0, U.W)({
     device: e,
     otid: W
    }), e_(e)
   }, [e_, W]);
  return (0, y.useEffect)(() => {
   n && eh(!0)
  }, [n, eh]), (0, y.useEffect)(() => () => {
   eb({
    handleId: i
   })
  }, [i]), {
   activeRecordingId: q,
   activeOtid: W,
   recorderState: Y,
   controlDisplayState: V,
   isReady: eD,
   canStart: eN,
   hasActivePrecheck: ei,
   isPendingAutoStart: ew,
   cannotStartReason: ex,
   suggestedRecordStartParams: eI,
   isMuted: Q,
   isControlMuted: J,
   selectedMic: ee,
   orderedMics: et,
   startRecording: n ? eL : null,
   pauseRecording: ec,
   resumeRecording: el,
   stopRecording: eu,
   dismissRecording: em,
   retryUpload: ed,
   downloadAudio: eg,
   muteMicAudio: ep,
   unmuteMicAudio: ef,
   switchMicInput: eU,
   refreshAudioInputs: eR
  }
 }

 function et(e) {
  return er(e)
 }

 function er(e) {
  let {
   isEntryPoint: r
  } = e ?? {}, l = !!e?.otid || !!e?.clientRecordingId, {
   activeRecordingId: u,
   activeOtid: d,
   isReady: g,
   canStart: m,
   hasActivePrecheck: p,
   isPendingAutoStart: f,
   cannotStartReason: _,
   suggestedRecordStartParams: R,
   recorderState: h,
   controlDisplayState: y,
   isMuted: b,
   isControlMuted: S,
   selectedMic: A,
   orderedMics: I,
   startRecording: E,
   pauseRecording: C,
   resumeRecording: P,
   stopRecording: v,
   muteMicAudio: T,
   unmuteMicAudio: O,
   switchMicInput: D,
   refreshAudioInputs: w
  } = ee(e), {
   isAtRecordingPage: N,
   beenToRecordingPage: k,
   returnToRecordingPage: x
  } = (0, t.useRecordingNavigation)(), {
   readRecordingWaveform: L,
   configAudioWaveform: U
  } = (0, c.f)(), {
   isEnabled: M,
   clientRecordingId: F
  } = (0, i.f)(e), j = (0, s.f)({
   clientRecordingId: F
  }), {
   pauseRecording: G,
   resumeRecording: H,
   stopRecording: $,
   muteMicAudio: B,
   unmuteMicAudio: z,
   switchMicInput: q,
   refreshAudioInputs: W
  } = (0, a.f)({
   clientRecordingId: F
  }), {
   isAtRecordingPage: Y,
   beenToRecordingPage: K,
   returnToRecordingPage: V
  } = (0, o.f)({
   clientRecordingId: F
  }), {
   readRecordingWaveform: Q,
   configAudioWaveform: X
  } = (0, n.f)({
   clientRecordingId: F
  }), Z = l ? null != e.clientRecordingId && e.clientRecordingId === u || null != e.otid && e.otid === d : !!u, J = M || Z, et = F ?? u, er = j?.speechOtid ?? d, en = j?.recordingState ?? h, ei = j?.recordingControlDisplayState ?? y, ea = j?.isMuted ?? b, eo = j?.isControlMuted ?? S, es = j?.selectedAudioInputDevice ?? A, ec = j?.orderedAudioInputDevices ?? I, el = r ? E : null;
  return J ? {
   hasManualRecording: J,
   isCrossTabRecording: M,
   activeRecordingId: et,
   activeOtid: er,
   isReady: g,
   canStart: m,
   hasActivePrecheck: p,
   isPendingAutoStart: f,
   cannotStartReason: _,
   suggestedRecordStartParams: R,
   recorderState: en,
   controlDisplayState: ei,
   isMuted: ea,
   isControlMuted: eo,
   selectedMic: es,
   orderedMics: ec,
   isAtRecordingPage: M ? Y : N,
   beenToRecordingPage: M ? K : k,
   startRecording: el,
   pauseRecording: M ? G : C,
   resumeRecording: M ? H : P,
   stopRecording: M ? $ : v,
   muteMicAudio: M ? B : T,
   unmuteMicAudio: M ? z : O,
   switchMicInput: M ? q : D,
   refreshAudioInputs: M ? W : w,
   returnToRecordingPage: M ? V : x,
   readRecordingWaveform: M ? Q : L,
   configAudioWaveform: M ? X : U
  } : {
   hasManualRecording: !1,
   isReady: g,
   canStart: m,
   hasActivePrecheck: p,
   isPendingAutoStart: f,
   cannotStartReason: _,
   suggestedRecordStartParams: R,
   startRecording: el
  }
 }

 function en() {
  let {
   activeRecordingId: e,
   suggestedRecordStartParams: t,
   canStart: r,
   isReady: n,
   hasActivePrecheck: i,
   isPendingAutoStart: a,
   cannotStartReason: o,
   recorderState: s,
   startRecording: c
  } = er({
   isEntryPoint: !0
  }), l = (0, R.r)("recording.adhoc_recording"), [u, d] = (0, y.useState)(), g = s === D.F.STARTING && null != u && u === e || a || i, m = !i && r;
  return {
   canStartRecording: m,
   cannotStartReason: g ? l("start_recording.disabled_reasons.recording_is_starting") : o,
   isBlockedByActiveRecording: !g && !m && n,
   isStartingRecording: g,
   suggestedRecordStartParams: t,
   startNewRecording: (0, y.useCallback)(async e => {
    let t = await c(e);
    return d(t), t
   }, [c])
  }
 }
}, 645868, 879406, 135193, 503556, 253211, 98752, 434376, e => {
 "use strict";
 var t = e.i(642112),
  r = e.i(536142),
  n = e.i(818575),
  i = e.i(941796),
  a = e.i(437201);
 async function o() {
  return await (0, i.h)("getDesktopAppId") ?? r.Y
 }
 async function s() {
  return await (0, i.h)("getDesktopAppId") ?? void 0
 }
 async function c() {
  return {
   appId: (0, t.y)() ? await o() : r.Y,
   snapshotAppId: (0, t.y)() ? await s() : void 0
  }
 }
 e.s(["y", 0, o, "A", 0, s, "Q", 0, function(e) {
  return !e || a.default.gt(e, "1.1.0")
 }], 879406), e.s(["s", 0, c, "d", 0, function(e) {
  return "folder" === e ? {
   trackingPrefix: n.g.STREAM
  } : {
   trackingPrefix: n.g.OTID
  }
 }], 645868), e.s(["f", 0, class extends Error {
  name = "StartConcurrentRecordingError"
 }], 135193);
 var l = e.i(959904);
 e.s(["W", 0, function(e) {
  try {
   if (!e) return null;
   return JSON.parse(e).params
  } catch {
   return null
  }
 }, "H", 0, function(e) {
  return {
   [l.f.AUTOSTART]: JSON.stringify({
    params: e ?? {}
   })
  }
 }], 503556);
 var u = e.i(824504);
 e.i(521523);
 var d = e.i(870058);
 e.s(["f", 0, function() {
  let e = (0, u.y)(d.q);
  return {
   isDetectionReady: null != e,
   isDetected: e
  }
 }], 253211);
 var g = e.i(706816),
  m = e.i(146524),
  p = e.i(469171);
 e.s(["f", 0, function() {
  let {
   isDesktop: e
  } = (0, g.z)(), t = (0, p.g)("web_recording_persistent_audio_upload", "enabled"), r = (0, p.g)("web_recording_no_concurrent_recording", "enabled"), n = (0, m.useCallback)(() => ({
   enablePersistentAudioAutoUpload: t
  }), [t]), i = (0, m.useRef)(n);
  return i.current = n, {
   getConfigs: n,
   getDynamicConfigs: (0, m.useCallback)(() => i.current(), []),
   isConcurrentWebRecordingDisallowed: r || e
  }
 }], 98752);
 var f = e.i(402576);
 e.s(["f", 0, function() {
  let e = (0, p.J)(),
   {
    isDesktopConfigReady: t,
    getDesktopConfigs: r
   } = function() {
    let {
     isDesktop: e,
     isSpeakerDiarizationGateEnabled: t,
     isDesktopReady: r
    } = (0, g.z)();
    return {
     getDesktopConfigs: (0, m.useCallback)(async () => {
      if (!e) return {};
      let r = (0, i.h)("getDesktopCapabilities"),
       n = r?.[f.f.RECORDING_AUDIO_INPUT_DEVICE_API_CONTROL]?.is_supported ?? !1,
       a = r?.[f.f.RSID_SPEAKER_DIARIZATION]?.is_supported ?? !1,
       o = await (0, i.h)("checkRsidMeetingActive") ?? !1;
      return {
       enableSpeakerDiarization: t && a && o,
       isAudioInputSwitchingSupported: n
      }
     }, [e, t]),
     isDesktopConfigReady: !e || r
    }
   }(),
   n = (0, p.g)("web_recording_pause_message_debug_variant", "control"),
   a = (0, p.g)("web_recording_heartbeat_reporting", "disabled"),
   o = (0, p.g)("web_recording_d2s3_filename_v2", "enabled"),
   s = (0, p.g)("web_recording_persistent_audio_write", "enabled"),
   c = (0, p.g)("web_recording_rolling_improvements", "enabled");
  return {
   getConfigs: (0, m.useCallback)(async () => ({
    includeTerminateSpeechOnFinishFlag: !n,
    enableHeartbeatReporting: !a,
    enabledD2S3V2Filename: o,
    enablePersistentAudioWriter: s,
    enableRollingImprovements: c,
    enableSpeakerDiarization: !1,
    isAudioInputSwitchingSupported: !0,
    ...await r()
   }), [n, a, s, o, c, r]),
   isConfigReady: !e && t
  }
 }], 434376)
}, 822273, 533053, e => {
 "use strict";
 e.s(["q", () => g, "J", () => p, "t", () => m], 822273), e.s(["f", () => d], 533053);
 var t = e.i(146524),
  r = e.i(832531),
  n = e.i(824504),
  i = e.i(469171);
 e.i(167058);
 var a = e.i(228127),
  o = e.i(810844),
  s = e.i(909112),
  c = e.i(143186),
  l = e.i(836456),
  u = e.i(369656);

 function d(e) {
  let {
   otid: t,
   options: d
  } = e, g = d?.enabled ?? !0, m = (0, i.f)(l.s), {
   isSharedSpeech: p
  } = (0, u.f)(t), f = (0, n.y)(a.w) === t, _ = (0, c.z)(t), R = (0, n.y)(_), h = f || !!R.size, y = (0, r.f)({
   ...(0, o.f)(t),
   ...d,
   structuralSharing: !h,
   select: d?.select,
   enabled: !!t && g && p
  }), b = (0, r.f)({
   ...(0, s.g)(t, {}, m),
   ...d,
   structuralSharing: !h,
   select: d?.select,
   enabled: !!t && g && !p
  });
  return p ? y : b
 }
 let g = ["otid", "live_status", "speech_processing_state", "can_edit", "can_comment", "link_share", "appid", "create_method", "permissions", "owner", "video_links", "hls_videos"];

 function m(e, r, n) {
  let i = (0, t.useRef)(null),
   a = (0, t.useCallback)(e => {
    let t = i.current,
     n = r.some(r => e[r] !== t?.[r]);
    if (null != t && !n) return t;
    let a = {};
    for (let t of r) a[t] = e[t];
    return i.current = a, a
   }, [...r]);
  return d({
   otid: e,
   options: {
    ...n,
    select: a
   }
  })
 }

 function p(e) {
  return m(e, g)
 }
}, 810844, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(427907);
 e.s(["f", 0, function(e, n = {}) {
  return {
   ...n,
   queryKey: ["shared_speech", e],
   queryFn: async () => {
    let n = await t.JB({
     query: {
      sharing_id: e,
      source: "web"
     }
    });
    if (n.error) throw n.error;
    let i = n.data.speech;
    return i.images && i.images.length > 0 && (i.images = i.images.map(e => ({
     ...e,
     image_url: (0, r.$)(e.image_url)
    }))), i
   }
  }
 }])
}, 143186, e => {
 "use strict";
 var t = e.i(606214),
  r = e.i(230600),
  n = e.i(330436);
 let i = (0, r.f)(e => (0, t.g)(new Set)),
  a = (0, t.g)(null, (e, t, r) => {
   let {
    otid: n,
    subscriberId: a
   } = r;
   t(i(n), e => new Set(e).add(a))
  }),
  o = (0, t.g)(null, (e, t, r) => {
   let {
    otid: n,
    subscriberId: a
   } = r;
   t(i(n), e => {
    let t = new Set(e);
    return t.delete(a), t
   })
  });
 n.f && (a.debugLabel = "addSpeechLiveUpdateSubscriberAtom", o.debugLabel = "removeSpeechLiveUpdateSubscriberAtom"), e.s(["c", 0, a, "e", 0, o, "z", 0, i])
}, 369656, e => {
 "use strict";
 e.s(["f", () => a]);
 var t = e.i(824504),
  r = e.i(437086),
  n = e.i(562208);
 e.i(167058);
 var i = e.i(228127);

 function a(e) {
  let a = (0, r.usePathname)().startsWith(`/${n.H.SHARE_SNIPPET}`);
  return {
   isSharedSpeech: (0, t.y)(i.w) !== e && a
  }
 }
}, 657034, e => {
 "use strict";
 var t = e.i(824504),
  r = e.i(146524),
  n = e.i(606214);
 let i = (0, e.i(230600).f)(e => (0, n.g)({
   referenceCounter: 0
  }), (e, t) => e.atomFamily === t.atomFamily && (t.comparator ? t.comparator(e.atomFamilyParams, t.atomFamilyParams) : e.atomFamilyParams === t.atomFamilyParams)),
  a = (0, n.g)(null, (e, t, r) => {
   let n = i(r);
   t(n, e => ({
    ...e,
    referenceCounter: e.referenceCounter - 1
   }));
   let {
    referenceCounter: a
   } = e(n);
   if (a > 0) return !1;
   i.remove(r);
   let {
    atomFamily: o,
    atomFamilyParams: s
   } = r;
   return o.remove(s), !0
  }),
  o = (0, n.g)(null, (e, t, r) => {
   t(i(r), e => ({
    ...e,
    referenceCounter: e.referenceCounter + 1
   }))
  });
 e.s(["f", 0, function(e, n, i) {
  let {
   comparator: s
  } = i ?? {}, c = e(n), l = (0, t.F)(o), u = (0, t.F)(a), d = (0, r.useRef)(n);
  (s ? s(d.current, n) : d.current === n) || (d.current = n);
  let g = d.current;
  return (0, r.useEffect)(() => (l({
   atomFamily: e,
   atomFamilyParams: g,
   comparator: s
  }), () => {
   u({
    atomFamily: e,
    atomFamilyParams: g,
    comparator: s
   })
  }), [e, g, s, l, u]), {
   atom: c
  }
 }], 657034)
}, 153138, e => {
 "use strict";
 var t = e.i(408491),
  r = e.i(146524);
 let n = (0, t.$)("shared.hooks.broadcast"),
  i = {};

 function a(e) {
  !i[e] || (i[e].counter--, i[e].counter > 0 || (i[e].channel.close(), delete i[e]))
 }
 e.s(["f", 0, function(e, t) {
  let {
   onMessage: o
  } = t ?? {}, [s, c] = (0, r.useState)(null);
  (0, r.useEffect)(() => (c(t => {
   t && a(t.name);
   if (!i[e]) {
    if (!window.BroadcastChannel) return null;
    i[e] = {
     channel: new BroadcastChannel(e),
     counter: 0
    }
   }
   return i[e].counter++, i[e].channel
  }), () => {
   c(e => (e && a(e.name), null))
  }), [e]);
  let l = (0, r.useCallback)(t => {
   if (s) try {
    s.postMessage(t)
   } catch (t) {
    n.error({
     eventName: "BroadcastAPI_PostMessageFailure",
     attributes: {
      BroadcastChannelKey: e
     },
     error: t
    })
   }
  }, [s]);
  return (0, r.useEffect)(() => {
   if (s && o) return s.addEventListener("message", e), () => {
    s.removeEventListener("message", e)
   };

   function e(e) {
    o?.(e.data)
   }
  }, [s, o]), {
   broadcast: l
  }
 }])
}, 85544, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(165123),
  n = e.i(820585),
  i = e.i(537472),
  a = e.i(922664);
 async function o({
  targetPlanType: s,
  onSuccess: c,
  premiumFeature: l,
  checkoutEntryPoint: u
 }) {
  let d = (0, n.f)();
  return d.set(i.c, a.r.planSelection), (void 0 !== l || void 0 !== u) && d.set(i.h, {
   premiumFeature: l ?? null,
   checkoutEntryPoint: u ?? null
  }), (0, r.G)(async ({
   done: r
  }) => {
   let {
    CCTrialDialog: n
   } = await e.A(437979);
   return (0, t.jsx)(n, {
    done: r,
    targetPlanType: s,
    onSuccess: c
   })
  })
 }
 e.s(["f", 0, o])
}, 20435, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(215435),
  n = e.i(899824);
 e.i(575213);
 var i = e.i(595641),
  a = e.i(646716),
  o = e.i(683060),
  s = e.i(832531),
  c = e.i(376217),
  l = e.i(824504),
  u = e.i(979585),
  d = e.i(565729),
  g = e.i(534992),
  m = e.i(57993),
  p = e.i(538627),
  f = e.i(537472),
  _ = e.i(894930);
 e.s(["f", 0, function({
  onCloseDialog: e,
  defaultPaymentMethodId: R,
  selectedPlan: h,
  onError: y,
  onPurchaseComplete: b,
  checkoutType: S,
  setPurchaseInProgress: A
 }) {
  let {
   confirm: I,
   id: E,
   total: C,
   minorUnitsAmountDivisor: P,
   lineItems: v,
   discountAmounts: T,
   recurring: O,
   shippingAddress: D
  } = (0, o.useCheckout)(), {
   logPurchaseSuccessEvent: w
  } = (0, i.y)({
   selectedPlanParam: h,
   planTypeParam: h?.type
  }), {
   workspace: N,
   adminStatus: k
  } = (0, p.f)(), {
   data: x
  } = (0, s.f)((0, g.G)()), L = (0, c.d)(), U = (0, l.y)(f.h), M = (0, u.f)({
   onSuccess: async () => {
    (0, n.z)((0, r.DI)({
     Status: "success",
     CheckoutType: S
    }));
    try {
     let e = N?.workspace_type === "basic",
      t = !!(e && k?.isAdmin),
      r = !!(e && !k?.isAdmin);
     await L.invalidateQueries({
      queryKey: (0, d.f)().queryKey
     });
     let n = await L.fetchQuery((0, d.f)());
     L.invalidateQueries({
      queryKey: (0, m.h)().queryKey
     }), w({
      session: {
       total: C,
       minorUnitsAmountDivisor: P,
       lineItems: v,
       discountAmounts: T,
       recurring: O,
       shippingAddress: D
      },
      userData: x?.user,
      usedSavedPayment: !!R,
      isPaymentRequired: !0,
      subscription: n,
      isBasicWorkspace: e,
      isBasicAdmin: t,
      isBasicMember: r,
      checkoutType: S,
      premiumFeature: U.premiumFeature,
      checkoutEntryPoint: U.checkoutEntryPoint
     })
    } catch (e) {
     console.error("Error logging purchase success event:", e)
    }
    b(), e?.()
   },
   onError: e => {
    (0, a.y)(e) ? ((0, a.I)(e), (0, n.z)((0, r.DI)({
     Status: "success",
     CheckoutType: S
    }))) : ((0, n.z)((0, r.DI)({
     Status: "failure",
     ErrorMessage: e.message,
     CheckoutType: S
    })), y?.(e.message ?? "Error generating subscription"))
   }
  }), F = h?.discount_type === "academic" || h?.discount_type === "education";
  return {
   handleCompleteCheckout: async () => {
    A(!0);
    try {
     if (F) {
      let e = await (0, t.ZN)();
      if (e.data?.status === "OK" && !e.data?.is_student) throw Error("Invalid educational email");
      if (e.error) throw Error(e.error.message)
     }
     try {
      let {
       data: e
      } = await (0, t.Gv)({
       query: {
        plan_id: h?.id.toString() ?? "",
        checkout_session_id: E
       },
       throwOnError: !0
      });
      if (!e?.is_eligible) {
       let t = e?.message || "Unable to complete purchase";
       (0, n.z)((0, r.nw)({
        Status: "failure",
        ErrorMessage: t
       })), y("Unable to complete the purchase.");
       return
      }(0, n.z)((0, r.nw)({
       Status: "success",
       CheckoutType: S
      }))
     } catch (t) {
      let e = t instanceof Error ? t.message : "Unable to complete purchase";
      (0, n.z)((0, r.nw)({
       Status: "failure",
       ErrorMessage: e,
       CheckoutType: S
      })), y("Unable to complete the purchase.");
      return
     }
     let e = await I({
      paymentMethod: R,
      redirect: "if_required"
     });
     if ("success" === e.type)(0, n.z)((0, r.cg)({
      Status: "success",
      CheckoutType: S
     })), await M.mutateAsync({
      checkout_session_id: E
     });
     else throw (0, n.z)((0, r.cg)({
      Status: "failure",
      ErrorMessage: e.error.message,
      CheckoutType: S
     })), Error(e.error.message)
    } catch (t) {
     let e = t instanceof Error ? t.message : "Payment failed";
     (0, n.z)((0, r.QT)({
      PlanType: h?.type,
      SeatCount: v[0].quantity,
      ErrorMessage: e,
      CheckoutType: S
     })), (0, n.z)(i.p.Purchase_FailureEvent, {
      ErrorType: e,
      CheckoutType: S,
      BrowserType: (0, _.k)(navigator.userAgent)
     }), y(e)
    } finally {
     A(!1), e?.()
    }
   },
   isGeneratingSubscription: M.isPending
  }
 }])
}, 202669, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(408491),
  n = e.i(215435),
  i = e.i(899824),
  a = e.i(683060),
  o = e.i(146524),
  s = e.i(552999),
  c = e.i(773265);
 let l = (0, r.$)("checkout-dialog.india-coupon");
 e.s(["f", 0, function({
  planType: e,
  settingsCountry: r,
  setSessionIsUpdating: u,
  alreadyApplied: d = !1,
  disabled: g = !1
 }) {
  let {
   runServerUpdate: m,
   id: p,
   discountAmounts: f
  } = (0, a.useCheckout)(), _ = d || (f?.length ?? 0) > 0, R = !g && !!p && !_ && (0, s.B)(e, r), h = `${e??""}:${r??""}`, y = (0, o.useRef)(null);
  return (0, o.useEffect)(() => {
   R && y.current !== h && (y.current = h, u(!0), m(() => (0, t.XZ)({
    body: {
     checkout_session_id: p,
     session_params: {
      discounts: (0, s.d)()
     }
    },
    throwOnError: !0
   })).then(() => {
    (0, i.z)((0, n.Le)({
     CouponCode: c.n,
     Status: "success"
    }))
   }).catch(t => {
    y.current = null, l.error({
     eventName: "CheckoutIndiaCouponApply_Failed",
     attributes: {
      PlanType: e,
      CountryCode: r
     },
     error: t
    }), (0, i.z)((0, n.Le)({
     CouponCode: c.n,
     Status: "failure",
     ErrorMessage: t instanceof Error ? t.message : "Failed to apply coupon"
    }))
   }).finally(() => {
    u(!1)
   }))
  }, [R, h, p, e, r, m, u]), {
   keepIndiaCoupon: !g && (0, s.B)(e, r)
  }
 }])
}, 111558, 719186, 957470, e => {
 "use strict";
 e.s(["L", () => ea, "w", () => es], 111558), e.s(["f", () => ei], 957470);
 var t = e.i(888009),
  r = e.i(472293),
  n = e.i(832531),
  i = e.i(146524),
  a = e.i(469171),
  o = e.i(285728),
  s = e.i(779831),
  c = e.i(565729),
  l = e.i(538627),
  u = e.i(85544),
  d = e.i(276508),
  g = e.i(820585),
  m = e.i(25535),
  p = e.i(537472),
  f = e.i(165123),
  _ = e.i(743651),
  R = e.i(592116),
  h = e.i(252809),
  y = e.i(316057),
  b = e.i(674609),
  S = e.i(491969),
  A = e.i(215435),
  I = e.i(899824),
  E = e.i(683060),
  C = e.i(824504),
  P = e.i(337602),
  v = e.i(688358),
  T = e.i(158299),
  O = e.i(722193),
  D = e.i(341331),
  w = e.i(536186),
  N = e.i(642112);
 e.i(575213);
 var k = e.i(116184),
  x = e.i(271958),
  L = e.i(437086),
  U = e.i(562208),
  M = e.i(965296);
 e.i(167058);
 var F = e.i(228127),
  j = e.i(57993),
  G = e.i(20435),
  H = e.i(202669),
  $ = e.i(966529),
  B = e.i(571479),
  z = e.i(118702);

 function q({
  total: e,
  lineItems: t,
  selectedPlan: r,
  minorUnitsAmountDivisor: n,
  checkoutType: i
 }) {
  return {
   SeatCount: t[0].quantity,
   BillingCycle: "month" === r.payment_period_type ? A.sX.monthly : A.sX.annually,
   SalesTaxAmount: e.taxExclusive.minorUnitsAmount / n,
   PriceDisplayed: e.total.minorUnitsAmount / n,
   CreditAmount: (e.appliedBalance?.minorUnitsAmount ?? 0) / n,
   CheckoutType: i,
   PlanType: r.type
  }
 }

 function W(e, t, r, n) {
  return !!(e?.total?.minorUnitsAmount !== void 0 && e?.taxExclusive?.minorUnitsAmount !== void 0 && e?.appliedBalance?.minorUnitsAmount !== void 0 && t?.length && r && !n)
 }
 var Y = e.i(552999),
  K = e.i(773265);
 let V = {
  premium: "pro",
  team: "business",
  enterprise: "enterprise",
  free: "basic",
  reward: "proLite",
  team_free_pro: "teamFreePro",
  team_free: "teamFree"
 };
 var Q = e.i(473846),
  X = e.i(970956);

 function Z(e, t) {
  return "premium" === e ? {
   new_onboarding: Q.v.POST_PURCHASE_V2
  } : {
   new_onboarding: "treatment_a" === t || "treatment_b" === t ? Q.v.POST_PURCHASE_V2 : Q.v.WORKSPACE_ADMIN
  }
 }
 let J = e => e?.country_iso_code || e?.zip_code ? {
   country: e.country_iso_code,
   postal_code: e.zip_code
  } : null,
  ee = (e, t) => t || `${e}'s Workspace`;
 e.s(["z", 0, J, "$", 0, ee], 719186);
 let et = (0, i.forwardRef)(function({
   onCloseDialog: e,
   selectedPlan: r,
   planOptions: s,
   setSelectedPlan: c,
   numWorkspaceMembers: l,
   sessionIsUpdating: u,
   setSessionIsUpdating: g,
   submitButtonText: m,
   checkoutType: f,
   purchaseInProgress: _,
   setPurchaseInProgress: h,
   indiaCouponExperimentEnabled: b = !1,
   indiaCouponSentOnCreate: P = !1
  }, v) {
   let O = (0, R.r)("settings/billing"),
    Y = (0, L.useRouter)(),
    Q = (0, C.y)(F.w),
    et = (0, C.y)(p.h),
    er = (0, a.d)("biz_post_purchase_v3"),
    {
     data: en
    } = (0, n.f)((0, o.f)()),
    {
     data: ei
    } = (0, n.f)((0, j.h)()),
    {
     data: ea
    } = (0, n.f)((0, T.f)()),
    eo = J(ei?.workspace?.settings ?? ea?.settings),
    {
     keepIndiaCoupon: es
    } = (0, H.f)({
     planType: r?.type,
     settingsCountry: eo?.country,
     setSessionIsUpdating: g,
     disabled: !b,
     alreadyApplied: P
    }),
    ec = (0, $.f)({
     selectedPlan: r,
     setSelectedPlan: c,
     setSessionIsUpdating: g,
     keepIndiaCoupon: es
    }),
    el = (0, R.B)(),
    eu = en?.payment_methods?.find(e => e.is_default),
    ed = (0, k.f)({
     setIsLoading: g
    }),
    {
     handleCompleteCheckout: eg,
     isGeneratingSubscription: em
    } = (0, G.f)({
     onCloseDialog: e,
     defaultPaymentMethodId: eu?.id,
     selectedPlan: r,
     checkoutType: f,
     setPurchaseInProgress: h,
     onError: e => {
      let n = e ? `${e} ${O("checkout.redirectingToPurchasePage")}` : O("checkout.redirectingToPurchasePage");
      (0, y.a)((0, t.jsx)(S.F, {
       description: n,
       duration: 2500
      })), setTimeout(() => {
       (0, y.w)();
       let e = O("checkout.pleaseTryAgain");
       Y.push(`${function(e,t=!1){let r=(0,N.z)(),n=e?.type===d.Y.TEAM?U.H.PURCHASE_TEAM_PLAN:U.H.PURCHASE_PRO_PLAN,i=t?`&code=${K.n}`:"";return`${n}?utm_content=${encodeURIComponent(r)}${i}`}(r,es)}&f=billing_page&message=${encodeURIComponent(e)}&h=${r?.payment_period_type}`)
      }, 2500)
     },
     onPurchaseComplete: () => {
      let e = r?.payment_period_type === "month" ? O("monthly") : O("annually"),
       n = r ? O(V[r.type]) : "",
       i = "upgrade" === f ? O("planUpgradeSuccess") : O("youHaveReactivatedYourPlan", {
        planName: n,
        billingCycle: e
       });
      (0, y.a)((0, t.jsx)(S.e, {
       description: i
      })), r?.type && function(e, t = {}) {
       let r, {
         isRecording: n = !1,
         bizV3Group: i
        } = t,
        a = (r = Object.entries(Z(e, i)).map(([e, t]) => `${encodeURIComponent(e)}=${encodeURIComponent(t)}`).join("&"), `/welcome${r?`?${r}`:""}`),
        o = Z(e, i),
        s = window.location.pathname + window.location.search;
       (0, X.S)({
        redirectUrl: a,
        redirectQueryParams: {
         ...(0, X.j)().redirectQueryParams,
         ...o,
         r: s
        }
       }), n ? window.open(a, "_blank") : window.location.href = a
      }(r.type, {
       isRecording: !!Q,
       bizV3Group: er.group
      })
     }
    }),
    ep = ee(ea?.user?.first_name || "", ei?.workspace?.name),
    ef = _ || em;
   (0, i.useEffect)(() => {
    ed.mutate({
     country: eo?.country || "",
     postal_code: eo?.postal_code || "",
     name: ep
    })
   }, [eo?.country, eo?.postal_code, ep]);
   let {
    total: e_,
    recurring: eR,
    minorUnitsAmountDivisor: eh,
    lineItems: ey,
    tax: eb,
    discountAmounts: eS
   } = (0, E.useCheckout)(), eA = (0, i.useRef)(!1);
   (0, i.useEffect)(() => {
    if (!eA.current && "ready" === eb.status && W(e_, ey, r, u) && r) {
     let e = q({
      total: e_,
      lineItems: ey,
      selectedPlan: r,
      minorUnitsAmountDivisor: eh,
      checkoutType: f
     });
     (0, I.z)((0, A.Dq)({
      ...e,
      ...et.premiumFeature && {
       PremiumFeature: et.premiumFeature
      },
      ...et.checkoutEntryPoint && {
       CheckoutEntryPoint: et.checkoutEntryPoint
      }
     })), eA.current = !0
    }
   }, [e_, ey, r, eh, f, u, et]);
   let eI = (0, i.useMemo)(() => {
    if (!eR) return null;
    let e = null;
    return e = "year" === eR.interval ? (0, x.f)(new Date, M._) : (0, x.f)(new Date, 1), el.dateTime(e, {
     year: "numeric",
     month: "long",
     day: "numeric"
    })
   }, [eR]);
   if (!r) return null;
   let eE = (0, N.z)(),
    eC = es ? `&code=${K.n}` : "",
    eP = `${r.type===d.Y.PREMIUM?U.H.PURCHASE_PRO_PLAN:U.H.PURCHASE_TEAM_PLAN}?utm_content=${encodeURIComponent(eE)}${eC}`;
   return (0, t.jsxs)("div", {
    ref: v,
    className: "px-4 pb-4 sm:px-6 sm:pb-6",
    children: [(0, t.jsx)("div", {
     className: "bg-palette-pink-250 h-[1px] mb-4 w-full"
    }), (0, t.jsxs)("div", {
     className: "flex flex-col gap-4",
     children: [(0, t.jsxs)("div", {
      className: "flex justify-between",
      children: [(0, t.jsx)("h3", {
       className: "text-md font-semibold",
       children: O("checkout.paymentMethod")
      }), eu && (0, t.jsxs)("div", {
       className: "text-sm sm:text-md font-semibold",
       children: [O("checkout.payWith"), " ", (0, t.jsxs)("a", {
        href: eP,
        className: "underline hover:text-palette-gray-700",
        target: "_blank",
        rel: "noopener noreferrer",
        children: [eu?.brand.charAt(0).toUpperCase() + eu?.brand.slice(1), " ", eu?.last4]
       })]
      })]
     }), (0, t.jsxs)("div", {
      className: "flex flex-col gap-2 sm:flex-row sm:justify-between text-sm sm:text-md",
      children: [(0, t.jsx)(B.f, {
       selectedPlan: r,
       planOptions: s,
       onPlanChange: e => {
        ec.mutate({
         plan: e,
         seatCount: l
        })
       },
       numSeats: l
      }), (0, t.jsx)("div", {
       className: "max-h-4 sm:ml-4",
       children: u ? (0, t.jsx)(w.l, {
        className: "h-4 my-0"
       }) : e_.subtotal.amount
      })]
     }), (0, t.jsx)(z.f, {
      sessionIsUpdating: u,
      total: e_,
      recurring: eR,
      renewalDate: eI,
      minorUnitsAmountDivisor: eh,
      discountAmounts: eS,
      indiaCouponApplied: es
     })]
    }), (0, t.jsxs)("div", {
     className: "flex flex-col-reverse gap-3 mt-6 sm:flex-row sm:justify-end sm:gap-4",
     children: [!ef && (0, t.jsx)(D.f, {
      className: "rounded-lg",
      variant: "outlineNeutral",
      version: "legacy",
      onClick: () => {
       (0, I.z)((0, A.$$)({
        Action: "cancel"
       })), e?.()
      },
      children: O("cancel")
     }), (0, t.jsx)(D.f, {
      variant: "primary",
      className: "rounded-lg",
      disabled: ef || u,
      onClick: () => {
       if (W(e_, ey, r, u) && r) {
        let e = q({
         total: e_,
         lineItems: ey,
         selectedPlan: r,
         minorUnitsAmountDivisor: eh,
         checkoutType: f
        });
        (0, I.z)((0, A.$$)({
         ...e,
         Action: "confirmPurchase"
        }))
       }
       eg()
      },
      children: m
     })]
    })]
   })
  }),
  er = e => e?.country_iso_code || e?.zip_code ? {
   country: e.country_iso_code,
   postal_code: e.zip_code
  } : null;

 function en({
  done: e,
  title: o,
  initialPlan: s,
  planOptions: c,
  submitButtonText: u,
  checkoutType: d,
  testId: g = "checkout-dialog",
  purchaseInProgress: m,
  setPurchaseInProgress: f,
  isEdu: R = !1
 }) {
  let [h, D] = (0, i.useState)(s), [w, N] = (0, i.useState)(!1), [k, x] = (0, i.useState)(!1), L = (0, C.y)(p.h), U = (0, P.useConfig)("STRIPE_KEY"), M = (0, i.useMemo)(() => (0, v.y)(U), [U]), {
   workspace: F,
   isLoading: j
  } = (0, l.f)(), {
   data: G
  } = (0, n.f)((0, T.f)()), [H, $] = (0, i.useState)(!1), B = (0, i.useCallback)(e => {
   e ? x(!0) : x(!1)
  }, []), z = (0, O.L)({
   isEdu: R,
   workspace: F,
   selectedPlan: h
  }), q = er(F?.settings ?? G?.settings)?.country, W = (0, a.f)(Y.a), K = W && (0, Y.B)(s?.type, q);
  return !s || j ? null : (0, t.jsxs)(b.f, {
   onOpenChange: t => {
    t || e()
   },
   "data-testid": g,
   title: o,
   action: null,
   className: "max-w-[612px]",
   children: [!k && (0, t.jsx)("div", {
    className: "flex justify-center items-center py-8",
    children: (0, t.jsx)(_.f, {
     "data-testid": "checkout-spinner"
    })
   }), (0, t.jsx)(E.CheckoutProvider, {
    stripe: M,
    options: {
     fetchClientSecret: async () => {
      let n = await (0, r.eC)({
       body: {
        session_params: {
         line_items: [{
          price: s.stripe_plan_id || "",
          quantity: z
         }],
         ...K && {
          discounts: (0, Y.d)()
         },
         subscription_data: {
          metadata: {
           source: "otter_server"
          }
         }
        }
       }
      });
      if (n.data) return $(K), (0, I.z)((0, A.Il)({
       Status: "success",
       CheckoutType: d,
       ...L.premiumFeature && {
        PremiumFeature: L.premiumFeature
       },
       ...L.checkoutEntryPoint && {
        CheckoutEntryPoint: L.checkoutEntryPoint
       }
      })), Promise.resolve(n.data?.checkout_session_client_secret || "");
      (0, I.z)((0, A.Il)({
       Status: "failure",
       ErrorMessage: n.error?.message,
       ErrorCode: n.error?.code,
       CheckoutType: d,
       ...L.premiumFeature && {
        PremiumFeature: L.premiumFeature
       },
       ...L.checkoutEntryPoint && {
        CheckoutEntryPoint: L.checkoutEntryPoint
       }
      }));
      let i = n.error?.message || "Unable to process purchase";
      return (0, y.a)((0, t.jsx)(S.F, {
       description: i
      })), e(), Promise.reject(Error(i))
     }
    },
    children: (0, t.jsx)(et, {
     ref: B,
     onCloseDialog: e,
     selectedPlan: h,
     planOptions: c,
     setSelectedPlan: D,
     numWorkspaceMembers: z,
     sessionIsUpdating: w,
     setSessionIsUpdating: N,
     submitButtonText: u,
     checkoutType: d,
     purchaseInProgress: m,
     setPurchaseInProgress: f,
     indiaCouponExperimentEnabled: W,
     indiaCouponSentOnCreate: H
    })
   })]
  })
 }

 function ei({
  done: e,
  planType: r,
  isEdu: n,
  cycle: a,
  checkoutType: o
 }) {
  let s = (0, R.r)("settings/billing"),
   c = (0, h.f)({
    planType: r,
    isEdu: n
   }),
   [l, u] = (0, i.useState)(!1),
   g = r === d.Y.PREMIUM ? s("plans.pro") : r === d.Y.TEAM ? s("plans.business") : "",
   m = s("upgrade" === o ? "actions.upgradeWithPlan" : "actions.reactivateWithPlan", {
    plan: g
   });
  if (!r) return null;
  let p = "year" === a ? c.annualPlan : c.monthlyPlan;
  return p ? (0, t.jsx)(en, {
   done: e,
   title: (0, t.jsxs)("div", {
    className: "text-2xl font-semibold mb-3 flex items-center justify-between",
    children: [m, l && (0, t.jsx)(_.f, {
     "data-testid": "checkout-confirmation-loader"
    })]
   }),
   initialPlan: p,
   planOptions: c,
   submitButtonText: m,
   checkoutType: o,
   testId: "upgrade-dialog",
   purchaseInProgress: l,
   setPurchaseInProgress: u,
   isEdu: n
  }) : null
 }

 function ea(e, t) {
  return !!e && (!(0, m.S)(e) || !!t)
 }

 function eo(e) {
  if (!Array.isArray(e) || 0 === e.length) return null;
  let t = [...e].sort((e, t) => t.plan_end_time - e.plan_end_time);
  return t[0]?.plan ?? null
 }

 function es() {
  let {
   data: e,
   isLoading: m
  } = (0, n.f)((0, c.f)()), {
   data: _,
   isLoading: R
  } = (0, n.f)((0, o.f)()), h = (0, a.f)("cc_trials_post_onboarding"), y = (0, a.f)("one_click_reactivation_paywalls"), b = (0, a.f)("one_click_upgrade_paywalls"), {
   workspace: S,
   isLoading: A
  } = (0, l.f)(), {
   data: I,
   isLoading: E
  } = (0, n.f)((0, s.M)(S?.id ?? 0, {
   enabled: h && !A && !!S?.id
  })), C = er(S?.settings), P = ea(C?.country, C?.postal_code), v = (0, i.useMemo)(() => P && !!_?.payment_methods?.find(e => e.is_default && !e.expired), [_, P]), T = (0, i.useMemo)(() => (t, n = !1) => {
   let i = function(e, t, r) {
     if (function(e, t) {
       if (e !== d.Y.FREE || !(Array.isArray(t) && t.length > 0)) return !1;
       let r = eo(t);
       return r?.type === d.Y.TEAM || r?.type === d.Y.PREMIUM
      }(e?.plan_type, e?.subscription_history)) {
      let n = eo(e?.subscription_history);
      if (!r || n?.type === d.Y.TEAM) return {
       planType: n?.type ?? t,
       cycle: n?.cycle ?? "year",
       checkoutType: "reactivate"
      }
     }
     return {
      planType: t,
      cycle: e?.plan?.cycle ?? "year",
      checkoutType: "upgrade"
     }
    }(e, t, n),
    a = "reactivate" === i.checkoutType;
   return h && I?.action === r.WA.CC_TRIAL ? {
    dialogType: "cc-trials",
    paramsToUse: i,
    showReactivateText: !1
   } : a && y ? {
    dialogType: "one-click-checkout",
    paramsToUse: i,
    showReactivateText: !0
   } : b ? {
    dialogType: "one-click-checkout",
    paramsToUse: {
     ...i,
     checkoutType: "upgrade"
    },
    showReactivateText: !1
   } : {
    dialogType: "none",
    paramsToUse: i,
    showReactivateText: !1
   }
  }, [e, h, y, b, I]), O = (0, i.useCallback)(e => !!v && ((0, f.G)(async ({
   done: r
  }) => (0, t.jsx)(ei, {
   done: r,
   planType: e.planType,
   isEdu: !1,
   cycle: e.cycle,
   checkoutType: e.checkoutType
  })), !0), [v]), D = (0, i.useCallback)(({
   config: e,
   premiumFeature: t,
   checkoutEntryPoint: r
  }) => ((0, g.f)().set(p.h, {
   premiumFeature: t ?? null,
   checkoutEntryPoint: r ?? null
  }), "cc-trials" === e.dialogType) ? ((0, u.f)({
   targetPlanType: e.paramsToUse.planType,
   premiumFeature: t,
   checkoutEntryPoint: r
  }), !0) : "one-click-checkout" === e.dialogType && O(e.paramsToUse), [O]);
  return {
   isLoading: m || R,
   isRecommendedActionLoading: E,
   canOneClickCheckout: v,
   getOneClickCheckoutConfig: T,
   tryOpenCheckoutDialog: O,
   tryOpenPaywallDialog: D
  }
 }
}, 966529, 733730, 571479, 39563, 118702, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(683060),
  n = e.i(491482),
  i = e.i(146524),
  a = e.i(552999);
 e.s(["f", 0, ({
  selectedPlan: e,
  setSelectedPlan: o,
  setSessionIsUpdating: s,
  keepIndiaCoupon: c = !1
 }) => {
  let {
   runServerUpdate: l,
   id: u
  } = (0, r.useCheckout)(), d = (0, n.f)({
   onMutate: t => {
    if (e) return {
     plan: t.plan,
     previousPlan: e
    }
   },
   mutationFn: async ({
    plan: r,
    seatCount: n
   }) => {
    if (e && r.id !== e.id) return o(r), await l(() => (0, t.XZ)({
     body: {
      checkout_session_id: u,
      session_params: {
       line_items: [{
        adjustable_quantity: {
         enabled: !0
        },
        price: r.stripe_plan_id ?? "",
        quantity: n
       }],
       ...c && {
        discounts: (0, a.d)()
       }
      }
     },
     throwOnError: !0
    })), r
   },
   onError: (e, t, r) => {
    r?.previousPlan && o(r.previousPlan)
   }
  });
  return (0, i.useEffect)(() => {
   s(d.isPending)
  }, [d.isPending, s]), d
 }], 966529);
 var o = e.i(888009),
  s = e.i(215435),
  c = e.i(899824),
  l = e.i(592116),
  u = e.i(562208),
  d = e.i(276508);

 function g(e, t) {
  if (e && t) {
   let r = 12 * t;
   return Math.round((r - e) / r * 100)
  }
 }
 e.s(["i", 0, function(e) {
  let t = Math.round(100 * e) / 100;
  return Intl.NumberFormat("en-US", {
   style: "currency",
   currency: "USD",
   minimumFractionDigits: 2,
   maximumFractionDigits: 2
  }).format(t)
 }, "D", 0, g], 733730), e.s(["f", 0, function({
  selectedPlan: e,
  planOptions: t,
  onPlanChange: r,
  numSeats: n
 }) {
  let i = (0, l.r)("settings/billing"),
   {
    annualPlan: a,
    monthlyPlan: m
   } = t,
   p = g(Number(a?.price), Number(m?.price));
  return (0, o.jsxs)("div", {
   className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-2 sm:flex-wrap",
   children: [(0, o.jsxs)("div", {
    className: "flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2 sm:gap-y-1",
    children: [(0, o.jsxs)("span", {
     className: "whitespace-nowrap",
     children: [i(e.type === d.Y.PREMIUM ? "plans.proPlan" : "plans.businessPlan"), ","]
    }), m && (0, o.jsxs)("div", {
     className: "flex items-center gap-2 font-semibold",
     children: [(0, o.jsx)("input", {
      "aria-label": m.name,
      type: "radio",
      name: "billingCycle",
      value: m.id,
      checked: e.payment_period_type === d.P.MONTH,
      onChange: e => {
       e.stopPropagation(), r(m)
      },
      onClick: e => {
       e.stopPropagation()
      },
      className: "h-4 w-[16.8px] text-palette-blue-700 accent-palette-blue-700 shrink-0"
     }), (0, o.jsx)("span", {
      children: i("monthly")
     })]
    }), a && (0, o.jsxs)("div", {
     className: "flex items-center font-semibold flex-wrap",
     children: [(0, o.jsx)("input", {
      "aria-label": a.name,
      type: "radio",
      name: "billingCycle",
      value: a.id,
      checked: e.payment_period_type === d.P.YEAR,
      onChange: e => {
       e.stopPropagation(), r(a)
      },
      onClick: e => {
       e.stopPropagation()
      },
      className: "h-4 w-[16.8px] text-palette-blue-700 accent-palette-blue-700 shrink-0 mr-2 "
     }), (0, o.jsx)("span", {
      children: i("annual")
     }), p && (0, o.jsx)("span", {
      className: "ml-1",
      children: `(${i("checkout.savePercentage",{percentage:p})})`
     }), ","]
    })]
   }), (0, o.jsx)("a", {
    className: "font-semibold underline",
    href: u.H.MANAGE_TEAM,
    target: "_blank",
    rel: "noopener noreferrer",
    onClick: () => {
     (0, c.z)((0, s.$$)({
      Action: "numSeatsClick"
     }))
    },
    children: i("checkout.numSeats", {
     count: n
    })
   })]
  })
 }], 571479);
 var m = e.i(453484),
  p = e.i(197384),
  f = e.i(462037),
  _ = e.i(84016),
  R = e.i(536186);

 function h({
  sessionIsUpdating: e,
  children: t,
  className: r = "h-4 my-0"
 }) {
  return e ? (0, o.jsx)(R.l, {
   className: r
  }) : (0, o.jsx)(o.Fragment, {
   children: t
  })
 }

 function y({
  sessionIsUpdating: e,
  children: t
 }) {
  return e ? (0, o.jsx)(R.l, {
   className: "h-4 my-0 w-80"
  }) : (0, o.jsx)(o.Fragment, {
   children: t
  })
 }
 e.s(["c", 0, y, "d", 0, h], 39563), e.s(["f", 0, function({
  sessionIsUpdating: e,
  total: t,
  recurring: r,
  renewalDate: n,
  minorUnitsAmountDivisor: i,
  discountAmounts: a,
  indiaCouponApplied: s = !1
 }) {
  var c;
  let u, d, g = (0, l.r)("settings/billing"),
   R = a?.filter(e => 0 !== e.minorUnitsAmount) ?? [];
  return (0, o.jsxs)("div", {
   className: "flex flex-col gap-4",
   children: [R.map((t, r) => (0, o.jsxs)("div", {
    className: (0, m.P)("flex justify-between items-center text-sm sm:text-md", s && "text-palette-purple-700"),
    "data-testid": "checkout-discount",
    children: [(0, o.jsx)("div", {
     className: "flex flex-row items-center gap-2",
     children: s ? (0, o.jsxs)(o.Fragment, {
      children: [(0, o.jsx)(f.f, {
       size: 16,
       className: "shrink-0",
       "data-testid": "checkout-india-coupon-badge"
      }), (0, o.jsx)("div", {
       children: g("checkout.indiaRegionalDiscount", {
        percentOff: t.percentOff ?? 50
       })
      })]
     }) : (0, o.jsx)("span", {
      className: "text-palette-gray-950 font-regular",
      children: g("checkout.discount")
     })
    }), (0, o.jsx)("div", {
     className: (0, m.P)(!s && "text-subtle"),
     children: (0, o.jsx)(h, {
      sessionIsUpdating: e,
      children: `-${t.amount}`
     })
    })]
   }, r)), t.taxExclusive.minorUnitsAmount > 0 && (0, o.jsxs)("div", {
    className: "flex justify-between text-sm text-palette-gray-950 font-regular",
    children: [(0, o.jsxs)("div", {
     className: "flex items-center",
     children: [(0, o.jsx)("span", {
      children: g("checkout.estimatedSalesTax")
     }), (0, o.jsx)(p.f, {
      delayDuration: 0,
      caption: g("checkout.salesTaxExplanation"),
      side: "top",
      children: (0, o.jsx)("span", {
       children: (0, o.jsx)(_.f, {
        color: "#5D7284",
        className: "dark:text-subtle"
       })
      })
     })]
    }), (0, o.jsx)("div", {
     className: "max-h-4",
     children: (0, o.jsx)(h, {
      sessionIsUpdating: e,
      children: t.taxExclusive.amount
     })
    })]
   }), (0, o.jsx)("div", {
    className: "bg-palette-pink-250 h-[1px] w-full"
   }), t.appliedBalance.minorUnitsAmount ? (0, o.jsxs)("div", {
    className: "flex justify-between text-palette-gray-950 font-regular",
    children: [(0, o.jsxs)("div", {
     className: "flex items-center",
     children: [(0, o.jsx)("span", {
      children: g("checkout.creditsApplied")
     }), (0, o.jsx)(p.f, {
      delayDuration: 0,
      caption: g("checkout.creditsAppliedExplanation", {
       credits: (c = -t.appliedBalance.minorUnitsAmount, d = Math.abs(u = c / i).toFixed(2), u < 0 ? `-$${d}` : `$${d}`)
      }),
      side: "top",
      children: (0, o.jsx)("span", {
       children: (0, o.jsx)(_.f, {
        color: "#5D7284",
        className: "dark:text-subtle"
       })
      })
     })]
    }), (0, o.jsx)("span", {
     children: `${t.appliedBalance.amount}`
    })]
   }) : null, (0, o.jsxs)("div", {
    className: "flex justify-between text-lg font-semibold items-center",
    children: [g("checkout.dueToday"), (0, o.jsx)("div", {
     className: "font-semibold max-h-5 flex items-center",
     children: (0, o.jsx)(h, {
      sessionIsUpdating: e,
      className: "h-5 my-0",
      children: `${g("checkout.US")}${t.total.amount}`
     })
    })]
   }), (0, o.jsxs)("div", {
    className: "text-sm text-palette-gray-600 font-regular max-h-4 flex justify-between w-full items-center",
    children: [(0, o.jsx)(y, {
     sessionIsUpdating: e,
     children: n && r ? g("checkout.autoRenewInfo", {
      renewal_date: n,
      renewal_price: r?.dueNext.subtotal.amount
     }) : null
    }), (0, o.jsx)("span", {
     className: "text-sm text-palette-gray-600 font-regular",
     children: g("checkout.USD")
    })]
   })]
  })
 }], 118702)
}, 739495, e => {
 "use strict";
 e.s([]), e.i(252809), e.i(20435), e.i(111558), e.i(966529), e.i(571479), e.i(39563), e.i(118702)
}, 552999, 773265, e => {
 "use strict";
 var t = e.i(642112),
  r = e.i(342429),
  n = e.i(562208);
 let i = "QGWSF502J98IND2026";
 e.s(["n", 0, i, "J", 0, function(e, a, o) {
  let s = (0, t.z)(),
   c = o && "pro" === e ? `&code=${i}` : "";
  return "enterprise" === e ? r.M : "business" === e ? `${n.H.PURCHASE_TEAM_PLAN}?h=${"monthly"===a?"month":"year"}&utm_content=${s}` : "pro" === e ? `${n.H.PURCHASE_PRO_PLAN}?h=${"monthly"===a?"month":"year"}&utm_content=${s}${c}` : `${n.H.PURCHASE_PRO_PLAN}?utm_content=${s}`
 }], 773265), e.s(["a", 0, "one_clicks_india_coupon", "d", 0, function() {
  return [{
   coupon: i
  }]
 }, "B", 0, function(e, t) {
  return "premium" === e && "IN" === t
 }], 552999)
}, 231143, e => {
 "use strict";
 e.s([]), e.i(739495), e.i(711286)
}, 323125, e => {
 "use strict";
 let t = ["__nextjs__version"];
 var r = e.i(650227);
 let n = !1;
 async function i(e) {
  try {
   if (n) return !0;
   let {
    queryKey: i,
    queryFn: a
   } = function(e = {}) {
    return {
     queryKey: t,
     queryFn: async ({
      signal: e
     }) => {
      let t = await fetch("/api/version", {
       cache: "no-cache",
       signal: e
      });
      if (!t.ok) throw Error(`request failed: ${t.status}`);
      return await t.text()
     },
     ...e
    }
   }(), o = await (0, r.f)().fetchQuery({
    queryKey: i,
    queryFn: a,
    ...e?.forceRefetch ? {
     staleTime: 0
    } : {}
   });
   if (!o) return null;
   let s = "9f47e1dfd5cfe8571e199683425def274b5c58c9" !== o;
   return s && (n = !0), s
  } catch {
   return null
  }
 }
 e.s(["f", 0, i], 323125)
}]);

//# sourceMappingURL=1oe4kzyvnzz5a.js.map