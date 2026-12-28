(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 761575, 265108, e => {
 "use strict";
 var r = e.i(636273);
 e.s(["f", () => r.f], 761575);
 var t = e.i(984747);
 e.s(["f", () => t.f], 265108)
}, 883264, 22823, e => {
 "use strict";
 var r = e.i(888009),
  t = e.i(743651),
  s = e.i(824504),
  n = e.i(146524),
  o = e.i(124447),
  i = e.i(206877),
  a = e.i(609311);
 e.i(85886);
 var c = e.i(703603);
 e.i(825509);
 var l = e.i(184582),
  d = e.i(168519),
  u = e.i(214643),
  g = e.i(453484),
  p = e.i(408810),
  f = e.i(11654),
  m = e.i(674813),
  x = e.i(496388);
 let h = (0, n.memo)(function(e) {
  let {
   className: t
  } = e, n = (0, s.y)(x.G), {
   getSpeechDuration: o
  } = (0, m.useReadSpeechDuration)();
  return n ? (0, r.jsx)("div", {
   className: (0, g.P)("recorder-bar-annotations", "flex", "flex-row", "items-center", "gap-[5px]", t),
   "data-tutorial": "recording-v2-speech-controls",
   children: (0, r.jsx)(p.f, {
    otid: n,
    getOffsetInSeconds: () => (0, f.D)(o()),
    enableClipboardPasteOption: !0
   })
  }) : null
 });

 function b(e) {
  return (0, r.jsx)(o.m, {
   fallback: null,
   onError: (0, a.f)({
    loggerName: "media-controls",
    eventName: "MediaControlsError",
    section: "RecorderAnnotationBar"
   }),
   children: (0, r.jsx)(h, {
    ...e
   })
  })
 }
 var R = e.i(45994),
  E = e.i(168580),
  E = E,
  P = e.i(348629),
  S = e.i(702790),
  v = e.i(592116),
  C = e.i(908175),
  M = e.i(642112),
  N = e.i(832531),
  y = e.i(371240),
  A = e.i(822273),
  j = e.i(565729),
  I = e.i(970932),
  _ = e.i(218953),
  T = e.i(907811),
  w = e.i(319524),
  k = e.i(883452);

 function O(e) {
  let {
   otid: r
  } = e, [t, s] = (0, n.useState)(!1), {
   freemiumStatus: o
  } = (0, k.f)({
   otid: r
  }), {
   data: i
  } = (0, A.t)(r, ["access_seconds"]), {
   data: a
  } = (0, N.f)((0, j.f)({
   refetchOnWindowFocus: "always",
   refetchOnMount: "always",
   enabled: t
  })), {
   data: c,
   refetch: l
  } = (0, N.f)((0, I.f)()), d = a?.plan_type, u = d ? (0, T.K)(d) : null, g = u?.upgradePlan, p = `Otter ${(0,y.f)(u?.name??"")}`, f = (0, M.z)(), m = `${u?.url}?r=_close&utm_content=${f}`, x = "free_exceeded" === o, h = i?.access_seconds ?? 1 / 0, b = c?.max_transcription_length ?? 0, R = (0, w.b)(b, "minutes"), E = h < b, P = (0, _.f)(d), S = !!P && d !== P;
  return (0, n.useEffect)(() => {
   S && l()
  }, [S]), (0, n.useEffect)(() => {
   x && s(!!r && !E)
  }, [r, x, E]), {
   currentPlan: d,
   upgradeDetails: u,
   upgradePlanType: g,
   upgradePlanName: p,
   upgradeUrl: m,
   freemiumReached: x,
   limitSeconds: b,
   limitMinutes: R,
   canUnlockSpeech: E
  }
 }

 function F(e) {
  let {
   otid: t
  } = e, s = (0, v.r)("recording.adhoc_recording.transcript_limit_basic"), [o, i] = (0, n.useState)(!1), {
   currentPlan: a,
   upgradePlanType: c,
   limitMinutes: l,
   upgradeUrl: d
  } = O({
   otid: t
  }), u = (0, n.useCallback)(() => {
   (0, C.L)({
    upgradePlanType: c
   })
  }, [c]);
  return ((0, n.useEffect)(() => {
   "free" === a && i(!0)
  }, [t, a]), o && l) ? (0, r.jsxs)("div", {
   className: "flex flex-row items-center justify-between py-2.5 px-4",
   children: [(0, r.jsxs)("div", {
    className: "flex flex-row gap-2 items-center text-sm",
    children: [(0, r.jsx)(E.f, {
     height: "20px"
    }), (0, r.jsx)("span", {
     children: s("inline_description", {
      limitMinutes: l
     })
    })]
   }), (0, r.jsxs)("div", {
    className: "flex flex-row gap-2 items-center",
    children: [(0, r.jsx)(S.default, {
     href: d,
     onClick: u,
     target: "_blank",
     className: "text-primary text-sm font-semibold",
     "aria-label": "View plans",
     children: s("inline_cta_text")
    }), (0, r.jsx)(R.f, {
     variant: "ghost",
     className: "h-fit w-fit",
     "aria-label": "Close recording limit notice",
     onClick: () => i(!1),
     children: (0, r.jsx)(P.f, {
      height: "20px"
     })
    })]
   })]
  }) : null
 }
 e.s(["f", 0, O], 22823);
 let D = (0, n.memo)(function() {
  let e = (0, s.y)(x.G);
  return e ? (0, r.jsx)(F, {
   otid: e
  }) : null
 });

 function U() {
  return (0, r.jsx)(o.m, {
   fallback: null,
   onError: (0, a.f)({
    loggerName: "media-controls",
    eventName: "MediaControlsError",
    section: "RecordingBarLimitNotice"
   }),
   children: (0, r.jsx)(D, {})
  })
 }
 var $ = e.i(341331),
  G = e.i(197384),
  L = e.i(112102);

 function W(e) {
  let {
   className: t
  } = e, s = (0, v.r)("recording.adhoc_recording"), {
   activeRecordingId: n,
   controlDisplayState: o,
   stopRecording: i,
   pauseRecording: a,
   resumeRecording: c
  } = (0, d.f)(), u = o === l.F.STARTING || o === l.F.RECORDING || o === l.F.PAUSING || o === l.F.STOPPING || o === l.F.STOPPED, p = o === l.F.NOT_STARTED || o === l.F.STARTING || o === l.F.RESUMING || o === l.F.PAUSING || o === l.F.STOPPING || o === l.F.STOPPED, f = o === l.F.STOPPED || o === l.F.STOPPING || o === l.F.NOT_STARTED;
  return (0, r.jsxs)("div", {
   className: (0, g.P)("flex flex-row gap-2 items-center", t),
   "data-tutorial": "recording-v2-pause-stop-buttons",
   children: [u && (0, r.jsx)(G.f, {
    caption: s("pause_button_label"),
    children: (0, r.jsx)($.f, {
     size: "md",
     variant: "softNeutral",
     className: "rounded-lg min-w-[80px]",
     onClick: () => a(),
     disabled: p,
     "aria-label": "Pause Recording",
     "data-testid": "recorder-bar-record-pause-button",
     children: s("pause_button_label_short")
    })
   }), !u && (0, r.jsx)(G.f, {
    caption: s("resume_button_label"),
    children: (0, r.jsx)($.f, {
     size: "md",
     variant: "softNeutral",
     className: "rounded-lg min-w-[80px]",
     disabled: p,
     onClick: () => c(),
     "aria-label": "Resume Recording",
     "data-testid": "recorder-bar-record-resume-button",
     children: s("resume_button_label_short")
    })
   }), !!n && (0, r.jsx)(L.f, {
    clientRecordingId: n,
    classNames: (0, g.P)("recorder-bar-duration", "flex-row", "justify-center", "min-w-[80px]", "text-sm", "font-semibold")
   }), (0, r.jsx)(G.f, {
    caption: s("stop_button_label"),
    children: (0, r.jsx)($.f, {
     size: "md",
     variant: "softNeutral",
     className: (0, g.P)("rounded-lg", "min-w-[80px]", "bg-negative-light", "hover:bg-palette-red-300", "aria-pressed:bg-palette-red-300", "active:bg-palette-red-300"),
     onClick: () => i(),
     disabled: f,
     "aria-label": "Stop Recording",
     "data-testid": "recorder-bar-record-stop-button",
     children: (0, r.jsx)("span", {
      className: (0, g.P)(!f && "text-palette-red-700"),
      children: s("stop_button_label_short")
     })
    })
   })]
  })
 }

 function B() {
  let e = (0, s.F)(c.B);
  return (0, r.jsx)("div", {
   className: "relative w-0 h-0 left-[50%] bottom-0",
   children: (0, r.jsx)("div", {
    ref: e,
    className: "absolute bottom-0 translate-x-[-50%] flex flex-col items-center gap-2 py-3"
   })
  })
 }
 var z = e.i(654773),
  H = e.i(130368);
 let q = "#BEC5D0",
  K = 2 * Math.PI,
  J = (e, r, t, s) => {
   0 === t ? (s.lineWidth = 0, s.fillStyle = q, s.beginPath(), s.arc(e, r, 1, 0, K), s.fill()) : (s.lineWidth = 2, s.strokeStyle = q, s.lineCap = "round", s.beginPath(), s.moveTo(e, r + t), s.lineTo(e, r - t), s.stroke())
  },
  V = (e, r, t, s) => {
   s.fillStyle = "rgba(255, 255, 255, 0)", s.clearRect(0, 0, e, r);
   let n = r / 2;
   s.lineWidth = 0, s.fillStyle = q;
   for (let e = 0; e < t; e++) J(5 * e + 1, n, 0, s)
  },
  Q = (0, n.memo)(function(e) {
   let {
    width: t,
    height: s
   } = e, {
    recorderState: c
   } = (0, d.f)(), u = (0, n.useRef)(null), g = c !== l.F.NOT_STARTED && c !== l.F.STOPPED, {
    width: p
   } = (0, i.f)({
    ref: u
   });
   (0, n.useRef)(p).current = p;
   let f = Math.floor(((p ?? 0) + 3) / 5),
    m = (0, n.useRef)(null),
    x = (0, n.useRef)([]),
    {
     readProcessedWaveform: h
    } = (0, z.f)(f);
   (0, n.useEffect)(() => {
    if (m.current === f) return;
    m.current = f;
    let e = [];
    for (let r = 0; r < f; r++) e.push(5 * r + 1);
    x.current = e
   }, [f]);
   let b = (0, n.useCallback)((e, r) => {
     V(t, s, f, r)
    }, [t, s, f]),
    R = (0, n.useCallback)((e, r, n) => {
     let o = m.current ?? 0,
      i = h(n);
     if (i && i.length) {
      r.clearRect(0, 0, t, s), r.lineWidth = 2, r.strokeStyle = q, r.lineCap = "round";
      let e = s / 2,
       n = e - 1,
       a = Math.min(i.length, o);
      for (let t = 0; t < a; t++) J(x.current[t], e, n * Math.abs(i[t]), r)
     } else V(t, s, o, r)
    }, [t, s, h]),
    E = (0, n.useCallback)((e, r) => {
     V(t, s, f, r)
    }, [t, s, f]),
    {
     canvasRef: P
    } = (0, H.f)({
     isEnabled: g,
     onInit: b,
     draw: R,
     onTeardown: E,
     options: {
      maxFps: 60
     }
    });
   return (0, r.jsx)(o.m, {
    fallback: null,
    onError: (0, a.f)({
     loggerName: "media-controls",
     eventName: "MediaControlsError",
     section: "RecorderBarVisualization"
    }),
    children: (0, r.jsx)("div", {
     ref: u,
     className: "min-w-0",
     children: (0, r.jsx)("canvas", {
      ref: P,
      width: t,
      height: s
     })
    })
   })
  });

 function X(e) {
  return (0, r.jsx)(o.m, {
   fallback: null,
   onError: (0, a.f)({
    loggerName: "media-controls",
    eventName: "MediaControlsError",
    section: "RecorderBarVisualization"
   }),
   children: (0, r.jsx)(Q, {
    ...e
   })
  })
 }
 var Y = e.i(612452),
  Z = e.i(122274);
 let ee = (0, n.memo)(function() {
  let {
   recordingSpeech: e
  } = (0, Y.useActiveRecordingSpeech)(["live_status", "owner", "speech_id", "language"]);
  return e ? (0, r.jsx)(Z.f, {
   className: "recorder-bar-language-indicator",
   speech: e,
   isLive: !0
  }) : null
 });

 function er() {
  return (0, r.jsx)(o.m, {
   fallback: null,
   onError: (0, a.f)({
    loggerName: "media-controls",
    eventName: "MediaControlsError",
    section: "RecorderLanguageIndicator"
   }),
   children: (0, r.jsx)(ee, {})
  })
 }
 var et = e.i(557525),
  es = e.i(51524),
  en = e.i(186209),
  eo = e.i(761575),
  ei = e.i(640757),
  ea = e.i(265108),
  ec = e.i(398744);

 function el(e) {
  let {
   containerRef: t,
   isDisabled: s = !1
  } = e, n = (0, v.r)("recording.adhoc_recording"), {
   orderedMics: o,
   selectedMic: i,
   isMuted: a,
   switchMicInput: c,
   refreshAudioInputs: l
  } = (0, d.f)();
  return (0, r.jsxs)(et.G, {
   onOpenChange: e => {
    e && l()
   },
   children: [(0, r.jsx)(et.X, {
    asChild: !0,
    disabled: s,
    children: (0, r.jsx)("div", {
     className: "recorder-bar-microphone-switcher",
     children: (0, r.jsx)(G.f, {
      caption: n("mic_switcher.label"),
      children: (0, r.jsxs)($.f, {
       variant: "ghost",
       className: "px-1 py-1.5 rounded-lg",
       "aria-label": "Select a microphone",
       "data-testid": "recording-microphone-switcher",
       disabled: s,
       children: [!a && o.length ? (0, r.jsx)(ei.f, {
        height: "20px"
       }) : o.length ? (0, r.jsx)(ea.f, {
        className: "text-negative",
        height: "20px"
       }) : (0, r.jsx)(eo.f, {
        height: "20px"
       }), (0, r.jsx)(en.f, {
        height: "20px"
       })]
      })
     })
    })
   }), (0, r.jsx)(et.t, {
    container: t.current,
    children: (0, r.jsx)(et.L, {
     align: "start",
     children: (0, r.jsxs)(et.P, {
      className: "max-w-[100vw]",
      children: [(0, r.jsx)(et.B, {
       children: n("mic_switcher.label")
      }), o.map(e => {
       let t = (0, ec.$)(e, i);
       return (0, r.jsx)(et.Q, {
        checked: t,
        onClick: () => {
         t || c(e)
        },
        className: "font-regular",
        appendEnd: (0, r.jsx)(et.N, {
         children: (0, r.jsx)(es.f, {})
        }),
        children: e.label || n("mic_switcher.unknown_device_label")
       }, e.deviceId)
      })]
     })
    })
   })]
  })
 }
 var ed = e.i(706816),
  eu = e.i(879406);

 function eg(e) {
  let {
   isDisabled: t = !1
  } = e, s = (0, v.r)("recording.adhoc_recording"), {
   isDesktop: o,
   desktopVersion: i
  } = (0, ed.z)(), {
   isControlMuted: a,
   muteMicAudio: c,
   unmuteMicAudio: l
  } = (0, d.f)();
  return (0, n.useMemo)(() => o && (0, eu.Q)(i), [o, i]) ? (0, r.jsx)(r.Fragment, {
   children: a ? (0, r.jsx)(G.f, {
    caption: s("unmute_button.tooltip"),
    children: (0, r.jsx)($.f, {
     size: "md",
     variant: "softNeutral",
     className: "rounded-lg",
     onClick: l,
     "aria-label": "Unmute Recording",
     "data-testid": "record-unmute-button",
     disabled: t,
     children: s("unmute_button.label")
    })
   }) : (0, r.jsx)(G.f, {
    caption: s("mute_button.tooltip"),
    children: (0, r.jsx)($.f, {
     size: "md",
     variant: "softNeutral",
     className: "rounded-lg",
     onClick: c,
     "aria-label": "Mute Microphone",
     "data-testid": "record-mute-button",
     disabled: t,
     children: s("mute_button.label")
    })
   })
  }) : null
 }
 let ep = (0, n.memo)(function(e) {
  let {
   recordingBarRef: o
  } = e, a = (0, n.useRef)(null), g = (0, s.F)(c.X), {
   controlDisplayState: p
  } = (0, d.f)(), f = p === l.F.NOT_STARTED || p === l.F.STARTING || p === l.F.STOPPING || p === l.F.STOPPED, m = p === l.F.RESUMING || p === l.F.PAUSING, {
   height: x,
   width: h
  } = (0, i.f)({
   ref: a
  });
  (0, n.useEffect)(() => {
   g({
    height: x,
    width: h
   })
  }, [g, x, h]);
  let R = (0, n.useCallback)(e => {
   o && (o.current = e), a.current = e, e || g({})
  }, [o]);
  return (0, r.jsxs)(u.f, {
   ref: R,
   className: "recorder-bar-container bg-secondary p-0 border-none",
   outerProps: {
    "data-bounds-occluder-bottom-host": !0
   },
   "data-bounds-occluder-bottom": !0,
   children: [(0, r.jsx)(B, {}), (0, r.jsx)(U, {}), (0, r.jsx)("div", {
    className: "w-full rounded-lg border border-subtle bg-default p-4",
    children: (0, r.jsxs)("div", {
     className: "flex flex-col gap-3",
     children: [(0, r.jsx)("div", {
      className: "flex flex-row justify-center items-center h-6",
      children: (0, r.jsx)(X, {
       width: 217,
       height: 12
      })
     }), (0, r.jsxs)("div", {
      className: "recorder-bar-controls grid grid-cols-[1fr_auto_1fr] gap-x-4",
      children: [(0, r.jsxs)("div", {
       className: "justify-self-start flex flex-row items-center gap-1",
       children: [f && (0, r.jsx)(t.f, {
        size: "sm",
        "data-testid": "recording-bar-spinner"
       }), !f && (0, r.jsx)(el, {
        containerRef: a,
        isDisabled: m
       }), !f && (0, r.jsx)(eg, {
        isDisabled: m
       }), !f && (0, r.jsx)(er, {})]
      }), (0, r.jsx)(W, {
       className: "justify-self-center"
      }), (0, r.jsx)(b, {
       className: "justify-self-end"
      })]
     })]
    })
   })]
  })
 });
 e.s(["f", 0, function(e) {
  return (0, r.jsx)(o.m, {
   fallback: null,
   onError: (0, a.f)({
    loggerName: "media-controls",
    eventName: "MediaControlsError",
    section: "RecorderBar"
   }),
   children: (0, r.jsx)(ep, {
    ...e
   })
  })
 }], 883264)
}, 483043, 715594, 567391, e => {
 "use strict";
 var r = e.i(965296);
 let t = {
   maxPerRecording: 100
  },
  s = {
   maxPerRecording: 200,
   throttleIntervalMs: 100
  },
  n = {
   maxPerRecording: 100,
   throttleIntervalMs: 10 * r.d
  },
  o = {
   maxPerRecording: 20,
   throttleIntervalMs: +r.I
  },
  i = {
   maxPerRecording: 10,
   throttleIntervalMs: 5 * r.I
  },
  a = {
   MANUAL_CLOSE: "otter_client_manual_close",
   MANUAL_RECONNECT: "otter_client_manual_reconnect"
  },
  c = new Set([a.MANUAL_CLOSE, a.MANUAL_RECONNECT]);
 e.s(["H", 0, {
  reconnectionDelay: () => 1e4,
  minUptime: 5e3,
  connectionTimeout: 4e3,
  maxRetries: 1 / 0,
  activateHeartbeatOnOutboundMsg: !1,
  clearHeartbeatOnInbounceMsg: !0,
  activateHeartbeatOnInboundMsg: !0
 }, "C", 0, a, "y", 0, c, "$", 0, {
  CONNECTING: 0,
  OPEN: 1,
  CLOSING: 2,
  CLOSED: 3
 }], 715594);
 class l extends Error {
  name = "ReconnectingWebSocketError";
  event;
  reason;
  constructor(e) {
   let {
    event: r,
    reason: t,
    cause: s
   } = e;
   super(`Socket Connection Error: ${t}`, {
    cause: s
   }), this.event = r ?? null, this.reason = t ?? null
  }
 }
 e.s(["W", 0, l, "p", 0, function(e) {
  return 1e3 === e.code && c.has(e.reason)
 }], 567391);
 class d extends Error {
  name = "RecordingError";
  debugProperties;
  isRetryable = !0;
  static loggingConfig = t;
  constructor(e) {
   let {
    msgOrCause: r,
    defaultMsg: t,
    debugProperties: s
   } = e ?? {}, n = "string" == typeof r ? `${t}: ${r}` : t;
   super(`Recording Error: ${n}`, {
    cause: "string" == typeof r ? null : r
   }), this.debugProperties = s ?? {}
  }
  get loggingConfig() {
   return this.constructor.loggingConfig
  }
  onThrottled(e) {
   this.debugProperties.throttledCount = e
  }
 }
 class u extends d {
  name = "RecordingAudioPermissionError";
  isRetryable = !1;
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: "Audio input access denied",
    debugProperties: e
   })
  }
 }
 class g extends d {
  name = "RecordingSystemCompatibilityError";
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: "Device not compatible",
    debugProperties: e
   })
  }
 }
 class p extends d {
  name = "RecordingExpectedRecallError";
  isRetryable = !1;
  constructor(e, r, t) {
   super({
    msgOrCause: t,
    defaultMsg: r,
    debugProperties: {
     recallOp: e
    }
   })
  }
 }
 class f extends d {
  static loggingConfig = n;
  name = "RecordingBufferProcessingError";
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: "Failed to process buffer data",
    debugProperties: e
   })
  }
 }
 class m extends d {
  name = "RecordingDesktopInternalError";
  constructor(e, r) {
   let {
    operation: t,
    response: s
   } = e;
   super({
    msgOrCause: r,
    defaultMsg: `received failure from Electron API for operation ${t}`,
    debugProperties: {
     response: JSON.stringify(s),
     operation: t
    }
   })
  }
 }
 class x extends d {
  name = "RecordingTelemetryIntervalError";
  static loggingConfig = n;
  constructor(e) {
   super({
    msgOrCause: e,
    defaultMsg: "Encountered error when processing telemetry intervals"
   })
  }
 }
 class h extends d {
  name = "RecordingGenericPluginError";
  constructor(e, r, t) {
   super({
    msgOrCause: t,
    defaultMsg: `Encountered error in ${e} - ${r}`,
    debugProperties: {
     clientComponent: e,
     handler: r
    }
   })
  }
 }
 e.s(["DQ", 0, class extends h {
  name = "RecordingAudioCapturerError";
  constructor(e, r) {
   super("AudioCapturer", e, r)
  }
 }, "pJ", 0, class extends d {
  name = "RecordingAudioCapturerStateTransitionError";
  static loggingConfig = n;
  constructor(e) {
   super({
    defaultMsg: "Invalid state for audio operation",
    debugProperties: e
   })
  }
 }, "FS", 0, class extends d {
  name = "RecordingAudioContextInvalidStateError";
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: `Unable to start or resume audio context (${e})`,
    debugProperties: {
     state: e
    }
   })
  }
 }, "a_", 0, class extends d {
  name = "RecordingAudioContextOperationError";
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: `Error'd while performing audio context operation (${e})`,
    debugProperties: {
     operation: e
    }
   })
  }
 }, "I0", 0, class extends d {
  name = "RecordingAudioContextRecoverableStateError";
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: `Audio context entered state (${e})`
   })
  }
 }, "CA", 0, class extends d {
  name = "RecordingAudioContextTimeoutError";
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: `Timed out while performing audio context operation (${e})`,
    debugProperties: {
     operation: e
    }
   })
  }
 }, "Bb", 0, class extends h {
  name = "RecordingAudioDownloaderError";
  static loggingConfig = n;
  constructor(e, r) {
   super("AudioDownloader", e, r)
  }
 }, "MB", 0, u, "T$", 0, class extends h {
  name = "RecordingAudioReadinessMonitorError";
  constructor(e, r) {
   super("AudioReadinessMonitor", e, r)
  }
 }, "Ct", 0, class extends d {
  name = "RecordingAudioWorkletMessageError";
  static loggingConfig = n;
  constructor(e) {
   super({
    msgOrCause: e,
    defaultMsg: "Message deserialization failed in audio worklet"
   })
  }
 }, "O6", 0, class extends d {
  name = "RecordingAudioWorkletProcessorError";
  constructor(e, r) {
   let t = "object" == typeof e ? e.message : null;
   super({
    msgOrCause: r,
    defaultMsg: `Processor error from audio worklet: ${t??"Unknown"}`
   })
  }
 }, "Wn", 0, class extends d {
  name = "RecordingAudioWorkletPushSampleError";
  static loggingConfig = n;
  constructor(e) {
   super({
    msgOrCause: e,
    defaultMsg: "Sample push to audio worklet failed"
   })
  }
 }, "iL", 0, class extends d {
  name = "RecordingBroadcastAPIError";
  constructor(e) {
   super({
    msgOrCause: e,
    defaultMsg: "Broadcast API failure"
   })
  }
 }, "BR", 0, class extends f {
  name = "RecordingBufferArraySliceError";
  constructor(e) {
   super(e, "Slicing unexpected buffer length")
  }
 }, "Tl", 0, class extends d {
  static loggingConfig = i;
  name = "RecordingBufferDecryptionError";
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: "Failed to decrypt buffer data",
    debugProperties: {
     chunkOffset: e
    }
   })
  }
 }, "M0", 0, class extends d {
  static loggingConfig = i;
  name = "RecordingBufferEncryptionError";
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: "Failed to encrypt buffer data",
    debugProperties: {
     chunkOffset: e
    }
   })
  }
 }, "t_", 0, class extends f {
  name = "RecordingBufferSampleCountError";
  constructor(e) {
   super(e, "Failed to convert bytes to sample count")
  }
 }, "e$", 0, class extends d {
  name = "RecordingCreateSpeechError";
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: "Failed to create speech",
    debugProperties: e
   }), this.isRetryable = e.isRetryable
  }
 }, "fk", 0, class extends d {
  name = "RecordingDataIntegrityError";
  constructor(e, r) {
   let {
    dataType: t,
    corruptedDataToLog: s
   } = e;
   super({
    msgOrCause: r,
    defaultMsg: "Data corruption found",
    debugProperties: {
     dataType: t,
     corruptedData: JSON.stringify(s)
    }
   })
  }
 }, "El", 0, class extends h {
  name = "RecordingDesktopAudioCapturerError";
  constructor(e, r) {
   super("DesktopAudioCapturer", e, r)
  }
 }, "Vp", 0, class extends u {
  name = "RecordingDesktopAudioPermissionError";
  microphonePermissionDenied;
  sysAudioPermissionDenied;
  constructor(e, r) {
   super(e, r), this.microphonePermissionDenied = e.microphonePermissionDenied, this.sysAudioPermissionDenied = e.sysAudioPermissionDenied
  }
 }, "d2", 0, class extends m {
  name = "RecordingDesktopStartResumeError";
  operation;
  constructor(e) {
   super({
    operation: `startRecording:${e}`,
    response: !1
   }), this.operation = e
  }
 }, "Co", 0, class extends g {
  name = "RecordingDesktopSystemCompatibilityError";
  constructor(e) {
   super({}, e)
  }
 }, "nL", 0, class extends h {
  name = "RecordingDeviceReadinessMonitorError";
  constructor(e, r) {
   super("DeviceReadinessMonitor", e, r)
  }
 }, "bf", 0, class extends d {
  name = "RecordingElectronAPIGenericError";
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: "Electron API failed",
    debugProperties: {
     location: e
    }
   })
  }
 }, "jl", 0, d, "My", 0, class extends d {
  name = "RecordingErrorProcessingError";
  static loggingConfig = n;
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: "Unexpected failure occurred when processing error",
    debugProperties: {
     originalError: e
    }
   })
  }
 }, "ds", 0, class extends d {
  name = "RecordingEventProcessingError";
  static loggingConfig = s;
  constructor(e, r) {
   let {
    event: t
   } = e;
   super({
    msgOrCause: r,
    defaultMsg: `Unexpected failure occurred when processing event ${t}`
   })
  }
 }, "DZ", 0, p, "_g", 0, class extends d {
  name = "RecordingFileSystemError";
  constructor(e) {
   super({
    msgOrCause: e,
    defaultMsg: "File system access denied or failed"
   })
  }
 }, "Mf", 0, class extends d {
  name = "RecordingGetSpeechError";
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: `Failed to retrieve speech (otid=${e.speechOtid})`,
    debugProperties: e
   }), this.isRetryable = e.isRetryable
  }
 }, "Il", 0, class extends d {
  name = "RecordingGetSpeechSessionError";
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: `Failed to retrieve speech session (speechId=${e.speechId})`,
    debugProperties: e
   }), this.isRetryable = e.isRetryable
  }
 }, "mK", 0, class extends d {
  name = "RecordingGetUserError";
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: "Failed to retrieve current user",
    debugProperties: {
     entryPoint: e
    }
   })
  }
 }, "VW", 0, class extends d {
  name = "RecordingGetWebTokenError";
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: "Failed to retrieve web recording token",
    debugProperties: e
   }), this.isRetryable = e.isRetryable
  }
 }, "YI", 0, class extends d {
  name = "RecordingHeartbeatError";
  constructor(e) {
   super({
    msgOrCause: e,
    defaultMsg: "Encountered error during heartbeat"
   })
  }
 }, "qc", 0, class extends d {
  name = "RecordingInitializeSpeechError";
  constructor(e) {
   super({
    msgOrCause: e,
    defaultMsg: "Failed to initialize speech for recording"
   })
  }
 }, "nZ", 0, class extends d {
  name = "RecordingMethodNotSupportedError";
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: "Method not supported",
    debugProperties: {
     method: e
    }
   })
  }
 }, "YA", 0, class extends p {
  name = "RecordingOutOfMinuteError";
  constructor(e, r) {
   super(e, "Failed due to insufficient quota", r)
  }
 }, "kU", 0, class extends d {
  name = "RecordingPersistentAudioCompatibilityError";
  constructor(e) {
   super({
    msgOrCause: e,
    defaultMsg: "Persistent storage not supported"
   })
  }
 }, "d", 0, class extends d {
  name = "RecordingPersistentAudioLockError";
  constructor(e) {
   super({
    msgOrCause: e,
    defaultMsg: "Failed acquiring persistent audio lock"
   })
  }
 }, "Wp", 0, class extends h {
  name = "RecordingPersistentAudioReaderError";
  constructor(e, r) {
   super("PersistentAudioReader", e, r)
  }
 }, "nc", 0, class extends d {
  name = "RecordingPersistentAudioStorageEstimateError";
  constructor(e) {
   super({
    defaultMsg: "Failed to estimate storage usage",
    msgOrCause: e
   })
  }
 }, "$n", 0, class extends d {
  name = "RecordingPersistentAudioStorageQuotaError";
  constructor(e) {
   super({
    defaultMsg: "Storage quota reached for recording",
    debugProperties: e
   })
  }
 }, "XN", 0, class extends d {
  static loggingConfig = o;
  name = "RecordingPersistentAudioStoreError";
  constructor(e) {
   super({
    msgOrCause: e,
    defaultMsg: "Unexpected Data store failure"
   })
  }
 }, "tm", 0, class extends h {
  name = "RecordingPersistentAudioWriterError";
  constructor(e, r) {
   super("PersistentAudioWriter", e, r)
  }
 }, "Xb", 0, class extends d {
  name = "RecordingPersistentStateStoreError";
  constructor(e) {
   super({
    msgOrCause: e,
    defaultMsg: "Unexpected Data store failure"
   })
  }
 }, "Cn", 0, class extends d {
  name = "RecordingPluginClientIdMismatchError";
  static loggingConfig = n;
  constructor(e) {
   super({
    defaultMsg: "Unexpected Client Recording ID",
    debugProperties: e
   })
  }
 }, "nd", 0, class extends d {
  name = "RecordingPluginInitError";
  constructor(e) {
   super({
    msgOrCause: e,
    defaultMsg: "Failed to initialize recording plugin"
   })
  }
 }, "Sn", 0, class extends p {
  name = "RecordingPremiumQuotaError";
  constructor(e, r) {
   super(e, "Failed due to insufficient premium quota", r)
  }
 }, "KJ", 0, class extends h {
  name = "RecordingS3DirectAudioUploaderError";
  constructor(e, r) {
   super("S3DirectAudioUploader", e, r)
  }
 }, "og", 0, class extends d {
  name = "RecordingS3TokenRefreshError";
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: "Failed to refresh S3 token",
    debugProperties: e
   }), this.isRetryable = e.isRetryable
  }
 }, "Vs", 0, class extends d {
  name = "RecordingS3UploadError";
  constructor(e, r) {
   let {
    reason: t,
    audioBuffer: s,
    ...n
   } = e;
   super({
    msgOrCause: r,
    defaultMsg: `Failed to upload audio samples to S3 (${t})`,
    debugProperties: {
     audioBufferLength: s.byteLength,
     ...n
    }
   }), this.isRetryable = e.isRetryable
  }
 }, "JY", 0, class extends d {
  name = "RecordingSampleAcknowledgementError";
  constructor(e, r) {
   super({
    debugProperties: e,
    msgOrCause: r,
    defaultMsg: "Unexpected samples acknowledged by the server"
   })
  }
 }, "vx", 0, class extends d {
  name = "RecordingSpeechFinishLockError";
  constructor(e) {
   super({
    msgOrCause: e,
    defaultMsg: "Failed acquiring speech finish lock"
   })
  }
 }, "ja", 0, class extends d {
  name = "RecordingSpeechSessionMisalignmentError";
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: "Unexpected server processed offset received",
    debugProperties: e
   })
  }
 }, "jH", 0, class extends h {
  name = "RecordingSpeechSocketUploaderError";
  constructor(e, r) {
   super("SpeechSocketUploader", e, r)
  }
 }, "uK", 0, class extends d {
  name = "RecordingStaleAudioSampleIngestionError";
  static loggingConfig = i;
  constructor(e) {
   super({
    defaultMsg: "Stale audio samples ingested",
    msgOrCause: e
   })
  }
 }, "f6", 0, class extends d {
  name = "RecordingStaleAudioStreamError";
  constructor(e) {
   super({
    defaultMsg: "Stale audio stream discarded",
    debugProperties: e
   })
  }
 }, "Q6", 0, class extends d {
  name = "RecordingStreamingSocketError";
  constructor(e) {
   let r = e instanceof l ? {
    isTrusted: e.event?.isTrusted,
    reason: e.reason,
    online: "u" > typeof navigator ? navigator.onLine : void 0
   } : void 0;
   super({
    msgOrCause: e,
    defaultMsg: "Encountered error in Streaming API Socket",
    debugProperties: r
   })
  }
 }, "oc", 0, class extends d {
  name = "RecordingStreamingUploaderStateTransitionError";
  static loggingConfig = n;
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: "Invalid state transition uploading with Stream API",
    debugProperties: e
   })
  }
 }, "bq", 0, g, "DR", 0, class extends h {
  name = "RecordingTelemetryCollectorError";
  static loggingConfig = n;
  constructor(e, r) {
   super("TelemetryCollector", e, r)
  }
 }, "xK", 0, class extends x {
  name = "RecordingTelemetryIntervalEndIndexError";
  constructor(e) {
   let {
    start: r,
    end: t
   } = e;
   super({
    msgOrCause: `Cannot end at ${t} before start ${r}`
   })
  }
 }, "w8", 0, class extends x {
  name = "RecordingTelemetryIntervalNotStartedError";
  constructor(e) {
   let {
    end: r,
    toIdx: t,
    length: s
   } = e, n = null != r ? `Cannot end at ${r},` : null != s ? `Cannot increment by ${s},` : null != t ? `Cannot increment to ${t},` : "";
   super({
    msgOrCause: `${n} missing pending interval`
   })
  }
 }, "Dq", 0, class extends x {
  name = "RecordingTelemetryIntervalStartError";
  constructor(e) {
   let {
    start: r,
    prevStart: t,
    prevEnd: s
   } = e;
   super({
    msgOrCause: `Cannot start at ${r} while previous interval [${t}, ${s}) is in progress`
   })
  }
 }, "VS", 0, class extends h {
  name = "RecordingTerminationReporterError";
  static loggingConfig = n;
  constructor(e, r) {
   super("TerminationReporter", e, r)
  }
 }, "OK", 0, class extends d {
  name = "RecordingUnexpectedAudioChannelInputError";
  static loggingConfig = i;
  constructor(e) {
   super({
    defaultMsg: "Unexpected channel input size received",
    debugProperties: {
     expected: String(e.expected),
     actual: String(e.actual)
    }
   })
  }
 }, "LT", 0, class extends d {
  name = "RecordingUnexpectedOtidError";
  constructor(e) {
   super({
    defaultMsg: "Unexpected otid (server client mismatch)",
    debugProperties: e
   })
  }
 }, "_o", 0, class extends d {
  name = "RecordingWebAPIGenericError";
  constructor(e, r) {
   super({
    msgOrCause: r,
    defaultMsg: "Browser API failed",
    debugProperties: {
     location: e
    }
   })
  }
 }, "FF", 0, class extends h {
  name = "RecordingWebAudioCapturerError";
  constructor(e, r) {
   super("WebAudioCapturer", e, r)
  }
 }, "Pt", 0, class extends u {
  name = "RecordingWebAudioPermissionError";
  constructor(e, r) {
   let {
    isRetryable: t,
    constraintsApplied: s
   } = e;
   super({
    constraints: JSON.stringify(s ?? {}),
    isRetryable: t
   }, r), this.isRetryable = t
  }
 }, "yk", 0, class extends g {
  name = "RecordingWebSystemCompatibilityError";
  constructor(e) {
   super({}, e)
  }
 }, "Oz", 0, class extends d {
  name = "RecordingWebTokenParsingError";
  constructor(e) {
   super({
    msgOrCause: e,
    defaultMsg: "Failed to parse web recording token"
   })
  }
 }, "En", 0, class extends d {
  name = "RecordingWorkerTimerError";
  static loggingConfig = i;
  constructor(e) {
   super({
    defaultMsg: "Unexpected worker timer behavior",
    debugProperties: e
   })
  }
 }], 483043)
}, 398744, 446483, e => {
 "use strict";
 var r = e.i(143364),
  t = e.i(766366),
  s = e.i(483043);
 let n = 10 * e.i(965296).d;

 function o(e) {
  return !!e && "default" === e.deviceId
 }

 function i(e, r) {
  return e && r ? e.deviceId || r.deviceId ? e.deviceId === r.deviceId : a(e, r) : e === r
 }

 function a(e, r) {
  return e && r ? e.deviceId === r.deviceId && e.label === r.label : e === r
 }
 async function c(e) {
  let r = !1;
  try {
   let {
    operation: o,
    identifier: i
   } = e, a = async () => {
    try {
     await o
    } catch (e) {
     throw new s.a_(i, e)
    }
   };
   await (0, t.k)(a(), {
    timeout: n,
    throwOnTimeout: !0,
    timeoutError: new s.CA(i)
   }), r = !0
  } finally {
   e.options?.onComplete?.(r)
  }
 }
 e.s(["E", 0, {
  MANUAL_SELECTION: "manualSelection",
  AUTO_SWITCH_TO_PREFERRED: "autoSwitchToPreferred",
  AUTO_SWITCH_TO_DEFAULT: "autoSwitchToDefault",
  AUTO_SWITCH_IMPLICIT_CHANGE: "autoSwitchImplicitChange",
  ELECTRON_API_SYNC: "electronAPISync"
 }, "T", 0, 200, "U", 0, n, "R", 0, {
  PushSampleMsg: "pushSampleMsg",
  ConnectedNodes: "connectedNodes"
 }, "Z", 0, "application/javascript; charset=utf-8"], 446483), e.s(["m", 0, function(e, t) {
  let s = t.filter(r => i(r, e)),
   n = s.find(r => a(r, e));
  return n || ((0, r.O)(s) ?? null)
 }, "J", 0, c, "r", 0, function(e) {
  try {
   e.operation()
  } catch (r) {
   throw new s.a_(e.identifier, r)
  }
 }, "R", 0, function(e, r) {
  return !!o(e) && !!o(r) && !!e?.label && !!r?.label && e.label !== r.label
 }, "$", 0, i, "p", 0, function(e) {
  return e ? {
   deviceId: e.deviceId ?? null,
   label: e.label ?? null
  } : null
 }], 398744)
}]);

//# sourceMappingURL=2u66xhc7q4bxh.js.map