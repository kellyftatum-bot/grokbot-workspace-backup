(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 907323, e => {
 "use strict";
 var t = e.i(425104);
 e.s(["f", () => t.f])
}, 392380, e => {
 "use strict";
 var t = e.i(469171),
  i = e.i(450232),
  r = e.i(264695);

 function a() {
  return (0, t.f)("user_based_audio_deletion")
 }

 function n() {
  let {
   user: e,
   isLoading: t
  } = (0, i.f)();
  return {
   value: e?.audio_deletion_settings?.user_audio_deletion_enabled ?? !1,
   isLoading: t
  }
 }
 e.s(["W", 0, function() {
  let {
   value: e,
   isLoading: t
  } = n(), {
   mutateAgendaSettings: i,
   isPending: a
  } = (0, r._)();
  return {
   value: e,
   isLoading: t,
   isPending: a,
   mutate: e => i({
    updates: {
     audio_deletion_enabled: e
    }
   })
  }
 }, "s", 0, a, "B", 0, function() {
  let e = a(),
   {
    value: t
   } = n();
  return e && t
 }])
}, 360308, 812380, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(472293),
  r = e.i(215435),
  a = e.i(899824),
  n = e.i(592116),
  l = e.i(146524),
  s = e.i(931826);
 e.i(167058);
 var o = e.i(660350);
 e.i(347851);
 var d = e.i(732626);
 e.i(825509);
 var c = e.i(184582),
  u = e.i(223307),
  f = e.i(381401);

 function m(e) {
  if (!e || !/^\d+$/.test(e)) return;
  let t = Number(e);
  return Number.isSafeInteger(t) && t > 0 ? t : void 0
 }
 e.s(["f", 0, m], 812380), e.s(["f", 0, function({
  isCompact: e = !1,
  controlRadiusClassName: g
 }) {
  let h = (0, n.r)("recording.adhoc_recording.record_in_channel_confirm"),
   p = (0, n.r)("common"),
   {
    suggestedRecordStartParams: x
   } = (0, o.useRecordingStartContext)(),
   {
    execWithAppBlockPromo: b
   } = (0, s.f)(),
   v = (0, u.f)(),
   j = x.type ?? c.I.GLOBAL,
   N = m(x.groupId ?? x.folderId),
   y = {
    ...x,
    ignoreEvent: !0
   },
   _ = (0, l.useCallback)(async () => {
    if ((0, a.z)((0, r.VY)({
      Screen: j === c.I.GLOBAL ? "homeFeed" : j === c.I.FOLDER ? "folderDetail" : "group",
      UIInteractionType: "primaryActivate",
      UIElementID: j === c.I.FOLDER ? "folderRecordingButton" : "adhocCalendarNewRecordingButton"
     })), j === c.I.CHANNEL && !await (0, f.f)({
      title: h("title"),
      message: h("message"),
      confirmText: p("button.ok"),
      cancelText: p("button.cancel"),
      isDismissible: !0
     })) return !1;
    if (await b(), j === c.I.CHANNEL && N) try {
     let e = await (0, i.B9)({
      query: {
       group_id: N
      }
     });
     if (!e.data?.group?.can_post) return y
    } catch {
     return y
    }
    let {
     pickerOpened: e
    } = await v({
     id: N,
     type: j
    });
    return !e && y
   }, [j, N, x, h, p, v, b]);
  return (0, t.jsx)(d.f, {
   isCompact: e,
   controlRadiusClassName: g,
   onBeforeRecordStart: _
  })
 }], 360308)
}, 143859, e => {
 "use strict";
 e.s(["V", () => q, "c", () => $], 143859);
 var t = e.i(888009),
  i = e.i(341331),
  r = e.i(475999),
  a = e.i(674609),
  n = e.i(197384),
  l = e.i(899824),
  s = e.i(987822),
  o = e.i(606214),
  d = e.i(824504),
  c = e.i(592116);
 e.i(167058);
 var u = e.i(974969);
 e.i(223307), e.i(998028), e.i(231143);
 var f = e.i(711286),
  m = e.i(832531),
  g = e.i(32121),
  h = e.i(316057),
  p = e.i(491969),
  x = e.i(550098),
  b = e.i(180328),
  b = b,
  v = e.i(215435),
  j = e.i(376217),
  N = e.i(437086),
  y = e.i(146524),
  _ = e.i(965296),
  w = e.i(439927),
  C = e.i(810803),
  k = e.i(516772),
  I = e.i(264246),
  S = e.i(450232),
  R = e.i(538627),
  E = e.i(606339),
  F = e.i(482427),
  T = e.i(282337),
  O = e.i(453484),
  D = e.i(812632),
  P = e.i(834315);

 function A({
  meetingId: e,
  selectedOption: i,
  onChange: r,
  options: a
 }) {
  return (0, t.jsxs)("div", {
   className: "flex flex-col gap-1 w-full min-w-0 mt-2",
   children: [(0, t.jsx)("span", {
    className: "text-xs text-subtle",
    children: "Share with"
   }), (0, t.jsx)(P.f, {
    options: a,
    value: i,
    onChange: t => r(e, t),
    placeholder: a[0]?.label ?? "",
    variant: "outlineNeutral",
    version: "legacy",
    size: "md",
    className: "w-full max-w-full min-w-0 font-normal",
    "data-testid": "adhoc-meeting-share-select"
   })]
  })
 }
 let z = _.I / _.d;

 function M({
  value: e,
  isSelected: i,
  onSelect: r,
  ...a
 }) {
  let n = (0, y.useId)(),
   s = (0, y.useId)();
  return (0, t.jsxs)(T.f, {
   tabIndex: 0,
   className: (0, O.P)("flex cursor-pointer items-start gap-3 p-4 overflow-hidden", i && "!ring-2 !ring-primary-strong"),
   onClick: r,
   role: "radio",
   "aria-checked": i,
   "aria-labelledby": n,
   "aria-describedby": s,
   "data-testid": `recording-option-${e}`,
   children: [(0, t.jsx)(x.a, {
    value: e,
    className: "pointer-events-none mt-0.5",
    "aria-hidden": "true"
   }), (0, t.jsx)("div", {
    className: "flex flex-col gap-1 flex-1 min-w-0",
    children: "meeting" === a.variant ? (0, t.jsxs)(t.Fragment, {
     children: [(0, t.jsx)("span", {
      id: n,
      className: "font-semibold text-default text-sm break-words",
      children: a.meeting.title
     }), (0, t.jsxs)("span", {
      id: s,
      className: "text-sm text-subtle",
      children: [(0, t.jsx)("span", {
       children: function(e, t) {
        let i = Date.now() / _.d;
        if (i >= t) return "Ended";
        if (i < e) {
         let t = Math.ceil((e - i) / z);
         return `Upcoming in ${t} min`
        }
        if ((i - e) / z <= 5) return "Now";
        let r = Math.ceil((t - i) / z);
        return `${r} min left`
       }(a.meeting.start_ts, a.meeting.end_ts)
      }), (0, t.jsx)("span", {
       className: "mx-1",
       children: "·"
      }), (0, D.j)(new Date(a.meeting.start_ts * _.d))]
     }), (0, t.jsx)(A, {
      meetingId: a.meeting.id,
      selectedOption: a.sharingOption,
      onChange: (e, t) => {
       var i;
       i = a.sharingOption ?? w.f.OFF, (0, l.z)((0, v.Mi)({
        CalendarMeetingId: String(e),
        PreviousShareType: i,
        NewShareType: t
       })), a.onSharingChange(e, t)
      },
      options: a.sharingOptions
     })]
    }) : (0, t.jsxs)(t.Fragment, {
     children: [(0, t.jsx)("span", {
      id: n,
      className: "font-semibold text-default text-sm break-words",
      children: "New recording"
     }), (0, t.jsx)("span", {
      id: s,
      className: "text-sm text-subtle",
      children: "Not linked to a meeting"
     })]
    })
   })]
  })
 }
 let U = "new-recording";

 function L(e) {
  return e.end_ts * _.d > Date.now()
 }

 function G({
  id: e,
  type: s,
  emails: o,
  onClose: d,
  calendarMeetings: f
 }) {
  let m = (0, c.r)("left-nav.recording"),
   g = (0, N.useRouter)(),
   {
    workspace: T
   } = (0, R.f)(),
   {
    user: O
   } = (0, S.f)(),
   D = O?.agenda_settings?.auto_share_allowed_options,
   {
    screen: P
   } = (0, k.f)(),
   {
    startNewRecording: A,
    canStartRecording: z,
    isStartingRecording: B,
    cannotStartReason: $
   } = (0, u.useRecordingSimplifiedStart)();
  (0, I.f)({
   onTrack: () => (0, l.z)((0, v.xq)({
    PromptType: v.hr.adhocCalendarRecording,
    Screen: P
   }))
  });
  let [q, V] = (0, y.useState)(() => {
   let e = (f ?? []).find(L);
   return e ? `meeting-${e.id}` : U
  }), [W, K] = (0, y.useState)(!1), [Y, H] = (0, y.useState)(!1), X = (0, y.useRef)(null), Q = (0, y.useRef)(new Map), J = (0, j.d)(), {
   mutate: Z
  } = (0, C.f)({}), [ee, et] = (0, y.useState)(() => (f ?? []).filter(L)), [ei, er] = (0, y.useState)(() => (f ?? []).reduce((e, t) => (e[t.id] = t.share_type ?? w.f.OFF, e), {})), ea = (0, y.useRef)(ee.length), en = (0, y.useRef)(!1), el = (0, y.useMemo)(() => (0, F.f)({
   workspace: T,
   filters: {
    customFilter: (0, F.L)(D)
   }
  }), [T, D]), {
   formattedAutoshareOptions: es
  } = (0, E.f)({
   workspace: T,
   translationKey: "shared/workspace.autoshare",
   autoshareOptions: el
  }), eo = e => (0, h.a)((0, t.jsx)(p.F, {
   description: e,
   showCloseIcon: !0
  }), {
   duration: 3 * _.d
  }), ed = e => {
   V(e)
  };
  (0, y.useEffect)(() => {
   et((f ?? []).filter(L)), er(e => {
    let t = {
     ...e
    };
    for (let e of f ?? []) void 0 === t[e.id] && (t[e.id] = e.share_type ?? w.f.OFF);
    return t
   })
  }, [f]), (0, y.useEffect)(() => (X.current = setInterval(() => {
   et(e => e.filter(L))
  }, _.I), () => {
   X.current && clearInterval(X.current)
  }), []), (0, y.useEffect)(() => {
   ee.length <= 2 && K(!1), V(e => {
    if (e.startsWith("meeting-") && !ee.some(t => `meeting-${t.id}` === e)) {
     let e = ee[0];
     return e ? `meeting-${e.id}` : U
    }
    return e
   })
  }, [ee]), (0, y.useEffect)(() => {
   ea.current > 0 && 0 === ee.length && (q.startsWith("meeting-") || !q) && !en.current && (en.current = !0, (async () => {
    try {
     await A({
      type: s,
      shareeContactEmails: o,
      ignoreEvent: !0,
      ..."channel" === s && {
       groupId: e
      },
      ..."folder" === s && {
       folderId: e
      },
      ..."dm" === s && !!o.length && {
       enableAutoShare: !0
      }
     }), d()
    } catch (e) {
     console.error("Failed to start recording:", e), eo("Failed to start recording. Please try again.")
    }
   })())
  }, [ee.length, q, e, s, o, g, d, A]);
  let ec = async () => {
   if (Y) return;
   let t = q || U;
   H(!0);
   try {
    var i;
    let r = ee.find(e => `meeting-${e.id}` === t),
     a = t === U || !r,
     n = a ? void 0 : String(r.id),
     c = r && (ei[r.id] ?? r.share_type ?? w.f.OFF);
    await A({
     type: s,
     shareeContactEmails: o,
     ...a && {
      ignoreEvent: !0
     },
     ..."channel" === s && {
      groupId: e
     },
     ..."folder" === s && {
      folderId: e
     },
     ..."dm" === s && !!o.length && {
      enableAutoShare: !0
     },
     ...n && {
      calendarMeetingId: n,
      meetingOtid: r?.meeting_otid
     }
    }), i = r?.id, (0, l.z)((0, v.VY)({
     Screen: "homeFeed",
     UIInteractionType: "secondaryActivate",
     UIElementID: "adhocCalendarMeetingRecordingButton",
     ...i && {
      CalendarMeetingId: String(i)
     },
     ...c && {
      MeetingShareType: c
     }
    })), d()
   } catch (e) {
    console.error("Failed to start recording:", e), eo("Failed to start recording. Please try again.")
   } finally {
    H(!1)
   }
  }, eu = (e, t) => {
   if (!Number.isFinite(e)) return void console.error("Invalid meeting ID for sharing change:", e);
   let i = ei[e] ?? w.f.OFF,
    r = (Q.current.get(e) ?? 0) + 1;
   Q.current.set(e, r), er(i => ({
    ...i,
    [e]: t
   })), Z({
    calendar_meeting_id: String(e),
    settings: {
     share_type: t
    }
   }, {
    onSuccess: () => {
     Q.current.get(e) !== r && J.invalidateQueries({
      queryKey: ["calendar_meetings"]
     })
    },
    onError: t => {
     Q.current.get(e) === r && er(t => ({
      ...t,
      [e]: i
     })), console.error("Failed to update calendar meeting settings:", t), eo("Failed to update sharing settings. Please try again.")
    }
   })
  }, ef = W || ee.length <= 2 ? ee : ee.slice(0, 2), em = ee.length > ef.length ? ee.length - ef.length : 0;
  return (0, t.jsx)(a.f, {
   "data-testid": "adhoc-recording-modal-with-sharing-controls",
   onOpenChange: e => {
    e || ((0, l.z)((0, v.qv)({
     PromptType: v.hr.adhocCalendarRecording,
     DialogDismissTrigger: v.zx.tapClose
    })), d())
   },
   size: "sm",
   title: (0, t.jsx)("span", {
    className: "block w-full text-center",
    children: m("chooseWhichMeetingToRecord")
   }),
   action: null,
   className: "pb-0 max-h-[min(820px,85vh)] !max-w-[560px]",
   children: (0, t.jsxs)(r.d, {
    className: "flex flex-col gap-4 !overflow-x-hidden",
    children: [(0, t.jsx)("div", {
     className: "flex-1 overflow-y-auto overflow-x-hidden pr-1 otter-scrollbar",
     children: (0, t.jsx)(x.x, {
      value: q,
      onValueChange: ed,
      children: (0, t.jsxs)("div", {
       id: "adhoc-recording-options-list",
       className: "flex flex-col gap-4",
       children: [ef.map(e => {
        let i = `meeting-${e.id}`;
        return (0, t.jsx)(M, {
         variant: "meeting",
         meeting: e,
         value: i,
         isSelected: q === i,
         onSelect: () => ed(i),
         sharingOption: ei[e.id] ?? e.share_type ?? w.f.OFF,
         onSharingChange: eu,
         sharingOptions: es
        }, e.id)
       }), em > 0 && (0, t.jsxs)("button", {
        type: "button",
        className: "flex items-center justify-center gap-2 text-primary text-sm font-semibold hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded",
        "aria-controls": "adhoc-recording-options-list",
        "aria-expanded": W,
        onClick: () => K(!0),
        children: [(0, t.jsx)(b.f, {
         className: "text-primary",
         size: 20
        }), `Show ${em} more`]
       }), (0, t.jsx)(M, {
        variant: "new",
        value: U,
        isSelected: q === U,
        onSelect: () => ed(U)
       })]
      })
     })
    }), (0, t.jsx)("div", {
     className: "sticky bottom-0 left-0 right-0 bg-default pt-2 pb-4",
     children: (0, t.jsx)(n.f, {
      "data-testid": "record-on-device-tooltip",
      caption: $,
      disabled: z,
      children: (0, t.jsx)(i.f, {
       className: "w-full rounded-lg justify-center",
       disabled: !z,
       loading: Y || B,
       variant: "primary",
       onClick: ec,
       children: "Continue"
      })
     })
    })]
   })
  })
 }

 function B() {
  let e = (0, d.F)($),
   i = (0, d.y)($),
   {
    data: r
   } = (0, m.f)((0, g.f)());
  if (!i) return null;
  let {
   id: a,
   type: n,
   emails: l
  } = i;
  return (0, t.jsx)(G, {
   id: a?.toString(),
   type: n,
   emails: l ?? [],
   calendarMeetings: r?.calendar_meetings,
   onClose: () => e(null)
  })
 }
 e.i(545250);
 let $ = (0, o.g)(null, (e, t, i) => {
  t(f.J, i ? "recordInShared" : null), t($, i)
 });

 function q(e) {
  let i = (0, d.y)($),
   {
    isActive: r
   } = (0, f.i)("recordInShared");
  if (!(r && null !== i)) return null;
  let {
   currentMeetingPresent: a
  } = i;
  return a ? (0, t.jsx)(B, {}) : (0, t.jsx)(V, {
   ...e
  })
 }

 function V(e) {
  let {
   onClose: o
  } = e, f = (0, d.F)($), m = (0, d.y)($), g = (0, c.r)("left-nav.recording"), {
   isStartingRecording: h,
   canStartRecording: p,
   startNewRecording: x,
   cannotStartReason: b
  } = (0, u.useRecordingSimplifiedStart)();
  m || (0, s.f)(m);
  let {
   id: v,
   type: j,
   emails: N
  } = m;
  return (0, t.jsx)(a.f, {
   "data-testid": "record-in-shared",
   title: {
    channel: g("recordInChannel"),
    dm: g("recordInDM"),
    folder: g("recordInFolder"),
    global: g("chooseOne")
   } [j],
   onOpenChange: e => {
    e || (f(null), (0, l.z)("General_InfoPromptDismiss", {
     PromptType: "adhocCalendarRecording",
     DialogDismissTrigger: "tapClose"
    }), o?.())
   },
   size: "sm",
   Footer: (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)(i.f, {
     variant: "outlineNeutral",
     onClick: () => {
      (0, l.z)("General_InfoPromptDismiss", {
       PromptType: "adhocCalendarRecording",
       DialogDismissTrigger: "tapClose"
      }), f(null)
     },
     children: g("cancel")
    }), (0, t.jsx)(n.f, {
     "data-testid": "record-on-device-tooltip",
     caption: b,
     disabled: p,
     children: (0, t.jsx)(i.f, {
      "data-testid": "record-in-shared-ok-button",
      disabled: !p,
      loading: h,
      onClick: async () => {
       await x({
        type: j,
        shareeContactEmails: N,
        ...null != v && {
         ..."channel" === j && {
          groupId: String(v)
         },
         ..."folder" === j && {
          folderId: String(v)
         }
        },
        ..."dm" === j && !!N?.length && {
         enableAutoShare: !0
        }
       }), (0, l.z)("General_ButtonAction", {
        Screen: "homeFeed",
        UIInteractionType: "primaryActivate",
        UIElementID: "adhocCalendarNewRecordingButton"
       }), f(null)
      },
      children: g("ok")
     })
    })]
   }),
   children: (0, t.jsx)(r.d, {
    "data-testid": "record-in-shared-description",
    className: "font-subtle",
    children: g("sharedDescription")
   })
  })
 }
}, 347851, 8495, 732626, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(743651),
  r = e.i(45994),
  a = e.i(197384),
  n = e.i(261684),
  l = e.i(907323),
  s = e.i(705249),
  o = e.i(569921),
  d = e.i(592116),
  c = e.i(146524),
  u = e.i(124447),
  f = e.i(609311);
 e.i(825509);
 var m = e.i(184582),
  g = e.i(475213),
  h = e.i(758088),
  p = e.i(206877),
  x = e.i(130368),
  b = e.i(654773);
 let v = "#007aff",
  j = (0, c.memo)(function(e) {
   let {
    width: i,
    height: r
   } = e, {
    hasManualRecording: a,
    recorderState: n
   } = (0, g.useRecording)(), l = (0, c.useRef)(null), s = a && n !== m.F.NOT_STARTED && n !== m.F.STOPPED, {
    width: o
   } = (0, p.f)({
    ref: l
   }), d = (0, c.useRef)(o);
   d.current = o;
   let {
    readProcessedWaveform: u
   } = (0, b.f)(64, {
    disableCenterEmphasis: !0,
    disableCurveSmoothing: !0
   }), f = (0, c.useCallback)((e, t) => {
    a && (t.fillStyle = "rgba(255, 255, 255, 0)", t.fillRect(0, 0, i, r))
   }, [i, r, a]), h = (0, c.useCallback)((e, t, a) => {
    let n = d.current ?? 0,
     l = u(a);
    if (l && l.length) {
     t.clearRect(0, 0, i, r), t.lineWidth = 2, t.strokeStyle = v, t.beginPath();
     let e = n / (l.length - 1),
      a = r / 2,
      s = 0,
      o = e => a * (1 - e),
      d = o(l[0]);
     t.moveTo(0, d);
     for (let i = 1; i < l.length - 1; i++) {
      let r = s + e,
       a = o(l[i]);
      t.quadraticCurveTo(s, d, (s + r) / 2, (d + a) / 2), s = r, d = a
     }
     let c = o(l[l.length - 1]);
     t.quadraticCurveTo(n, c, n, c), t.stroke()
    } else t.clearRect(0, 0, i, r), t.lineWidth = 2, t.strokeStyle = v, t.beginPath(), t.moveTo(0, r / 2), t.lineTo(i, r / 2), t.stroke()
   }, [i, r, u]), j = (0, c.useCallback)((e, t) => {
    t.clearRect(0, 0, i, r)
   }, [i, r]), {
    canvasRef: N
   } = (0, x.f)({
    isEnabled: s,
    onInit: f,
    draw: h,
    onTeardown: j
   });
   return (0, t.jsx)("div", {
    ref: l,
    className: "min-w-0",
    children: (0, t.jsx)("canvas", {
     ref: N,
     width: i,
     height: r
    })
   })
  });

 function N(e) {
  return (0, t.jsx)(u.m, {
   fallback: null,
   onError: (0, f.f)({
    loggerName: "media-controls",
    eventName: "MediaControlsError",
    section: "RecorderDockedVisualization"
   }),
   children: (0, t.jsx)(j, {
    ...e
   })
  })
 }
 var y = e.i(112102),
  _ = e.i(135130);
 let w = (0, c.memo)(function() {
  let e = (0, d.r)("recording.adhoc_recording"),
   {
    activeOtid: c,
    activeRecordingId: u,
    hasManualRecording: f,
    recorderState: p,
    controlDisplayState: x,
    isAtRecordingPage: b,
    beenToRecordingPage: v,
    stopRecording: j,
    pauseRecording: w,
    resumeRecording: C,
    returnToRecordingPage: k
   } = (0, g.useRecording)(),
   I = x === m.F.PAUSED || x === m.F.RESUMING,
   S = x === m.F.RECORDING || x === m.F.PAUSING,
   R = x === m.F.RECORDING,
   E = !I && !S,
   F = !E,
   T = x === m.F.STARTING || x === m.F.RESUMING || x === m.F.PAUSING;
  return f && p !== m.F.NOT_STARTED && p !== m.F.STARTING && p !== m.F.STOPPED && !b && v ? (0, t.jsx)("div", {
   className: "absolute bottom-0 w-[240px] left-0",
   "data-testid": "recorder-docked",
   children: (0, t.jsxs)("div", {
    className: "flex flex-col bg-[#05294b] dark:bg-palette-blue-500 rounded-lg gap-2 p-4 m-2",
    children: [(0, t.jsxs)("div", {
     className: "flex flex-row justify-between items-center gap-4",
     children: [c && (0, t.jsx)(_.f, {
      className: "text-on-primary",
      otid: c
     }), (0, t.jsx)(r.f, {
      variant: "ghost",
      onClick: () => k(),
      className: "group w-fit h-fit hover:bg-[#05294b] left-[2px] active:bg-[#05294b]",
      children: (0, t.jsx)(n.f, {
       className: "text-on-primary group-hover:stroke-palette-blue-300 dark:group-hover:stroke-palette-blue-900",
       size: 20,
       strokeWidth: 2.5
      })
     })]
    }), (0, t.jsxs)("div", {
     className: "flex flex-row items-center justify-between",
     children: [(0, t.jsxs)("div", {
      className: "flex flex-row items-center gap-2 py-1",
      children: [E && (0, t.jsx)(i.f, {
       "data-testid": "recorder-docked-loading",
       size: "xxsm"
      }), S && (0, t.jsx)(a.f, {
       delayDuration: 0,
       caption: e("pause_button_label"),
       className: "text-xs rounded-sm m-3 py-1",
       children: (0, t.jsx)(r.f, {
        variant: "ghost",
        size: "sm",
        className: "group rounded-[6px] hover:bg-palette-blue-300 dark:group-hover:stroke-palette-blue-900 disabled:!bg-button-ghost-bg",
        "data-testid": "record-pause-docked-button",
        disabled: E || T,
        onClick: () => w(),
        children: (0, t.jsx)(l.f, {
         fill: "white",
         size: 20,
         strokeWidth: 0,
         className: "group-hover:group-enabled:fill-[#05294b] dark:group-hover:group-enabled:fill-palette-blue-900"
        })
       })
      }), I && (0, t.jsx)(a.f, {
       delayDuration: 0,
       caption: e("resume_button_label"),
       className: "text-xs rounded-sm m-3 py-1",
       children: (0, t.jsx)(r.f, {
        variant: "ghost",
        size: "sm",
        className: "group rounded-[6px] hover:bg-palette-blue-300 dark:group-hover:stroke-palette-blue-900 disabled:!bg-button-ghost-bg",
        "data-testid": "record-resume-docked-button",
        disabled: E || T,
        onClick: () => C(),
        children: (0, t.jsx)(s.f, {
         fill: "white",
         size: 24,
         stroke: "white",
         strokeWidth: 2,
         className: "group-hover:group-enabled:fill-[#05294b] dark:group-hover:stroke-palette-blue-900 group-hover:group-enabled:stroke-[#05294b]"
        })
       })
      }), F && (0, t.jsx)(a.f, {
       delayDuration: 0,
       caption: e("stop_button_label"),
       className: "text-xs rounded-sm m-3 py-1",
       children: (0, t.jsx)(r.f, {
        variant: "ghost",
        size: "sm",
        className: "group rounded-[6px] hover:bg-palette-blue-300 dark:group-hover:stroke-palette-blue-900",
        "data-testid": "record-stop-docked-button",
        onClick: () => j(),
        children: (0, t.jsx)(o.f, {
         color: "white",
         size: 24,
         className: "group-hover:text-[#05294b] dark:group-hover:text-palette-blue-900 group-hover:scale-90"
        })
       })
      })]
     }), (0, t.jsxs)("div", {
      className: "flex flex-row items-center gap-4",
      children: [(0, t.jsxs)("div", {
       className: "flex flex-row items-center gap-2",
       children: [R && (0, t.jsx)(h.f, {}), (0, t.jsx)(N, {
        width: 42,
        height: 38
       })]
      }), !!u && (0, t.jsx)("span", {
       className: "text-xs font-semibold text-on-primary",
       children: (0, t.jsx)(y.f, {
        clientRecordingId: u
       })
      })]
     })]
    })]
   })
  }) : null
 });
 e.s(["f", 0, function() {
  return (0, t.jsx)(u.m, {
   fallback: null,
   onError: (0, f.f)({
    loggerName: "media-controls",
    eventName: "MediaControlsError",
    section: "RecorderDocked"
   }),
   children: (0, t.jsx)(w, {})
  })
 }], 8495), e.i(883264);
 var C = e.i(453484),
  k = e.i(640757),
  I = e.i(524517),
  S = e.i(905463),
  R = e.i(706816),
  E = e.i(354736),
  F = e.i(304123),
  T = e.i(824504);
 e.i(132248);
 var O = e.i(532700),
  D = e.i(998028),
  P = e.i(341331);

 function A() {
  return (0, t.jsx)("span", {
   className: "inline-flex h-5 w-5 shrink-0 items-center justify-center leading-none [&_svg]:block",
   children: (0, t.jsx)(i.f, {
    size: "xxsm",
    className: "h-5 w-5",
    "data-testid": "loading-spinner"
   })
  })
 }

 function z(e) {
  let {
   caption: i,
   icon: r,
   label: n,
   isCompact: l,
   className: s,
   loading: o,
   disabled: d,
   radiusClassName: c = "rounded-lg",
   size: u = "md",
   ...f
  } = e, m = l || d;
  return (0, t.jsx)(a.f, {
   "data-testid": "recording-control-tooltip",
   caption: i,
   side: "bottom",
   disabled: !m,
   className: "!max-w-[240px]",
   children: (0, t.jsx)(P.f, {
    size: u,
    className: (0, C.P)("lg" === u ? "!rounded-lg" : c, "[&_[data-icon=start]]:inline-flex [&_[data-icon=start]]:items-center [&_[data-icon=start]]:leading-none", o && l && "[&_[data-label]]:items-center [&_[data-label]]:justify-center", l && (0, C.P)("aspect-square p-0", "lg" === u ? "!w-10" : "!w-9"), s),
    iconStart: !l && (o ? (0, t.jsx)(A, {}) : r),
    disabled: d,
    ...f,
    children: o && l ? (0, t.jsx)(A, {}) : l ? r : n
   })
  })
 }
 let M = (0, c.memo)(function(e) {
  let {
   isCompact: i = !1,
   controlRadiusClassName: r,
   onBeforeRecordStart: a
  } = e, n = (0, d.r)("recording.adhoc_recording"), {
   isManualRecordingBlocked: l,
   requestRecordingConfirmation: s
  } = (0, D.f)(), {
   controlDisplayState: c = m.F.NOT_STARTED,
   suggestedRecordStartParams: u,
   canStart: f,
   cannotStartReason: h,
   isPendingAutoStart: p,
   startRecording: x,
   stopRecording: b,
   resumeRecording: v,
   pauseRecording: j
  } = (0, g.useRecording)({
   isEntryPoint: !0
  }), {
   isDesktop: N
  } = (0, R.z)(), y = (0, F.I)(N), {
   buttonSurfaceClass: _,
   chipSizeClass: w
  } = (0, E.f)({
   softNeutralVariant: !0
  }), P = (0, T.y)(O.f) ? 20 : 24, A = y ? void 0 : i ? w ?? "h-8 w-8" : void 0, M = y ? "lg" : void 0, U = (0, C.P)(_, A, y ? "!rounded-lg" : "rounded-md"), L = (0, C.P)(A, y ? "!rounded-lg" : "rounded-md"), G = p || c === m.F.STARTING, B = G || c === m.F.NOT_STARTED, $ = c === m.F.RESUMING, q = c === m.F.PAUSED || $, V = c === m.F.PAUSING, W = V || c === m.F.RECORDING, K = c === m.F.STOPPING || c === m.F.STOPPED, Y = async () => {
   if (!await s()) return;
   let e = u;
   if (a) {
    let t = await a?.(u);
    if (!t) return;
    "object" == typeof t && (e = t)
   }
   x(e)
  };
  return (0, t.jsxs)("div", {
   className: "flex flex-row items-center gap-1 [-webkit-app-region:no-drag]",
   children: [q && (0, t.jsx)(z, {
    className: (0, C.P)(N && U),
    size: M,
    radiusClassName: r,
    caption: n("resume_button_label_short"),
    icon: (0, t.jsx)(S.f, {
     size: P
    }),
    onClick: () => v?.(),
    variant: "softNeutral",
    "data-testid": "recording-resume-button",
    label: n("resume_button_label_short"),
    isCompact: i,
    disabled: $,
    loading: $
   }), W && (0, t.jsx)(z, {
    className: (0, C.P)(N && U),
    size: M,
    radiusClassName: r,
    caption: n("pause_button_label_short"),
    icon: (0, t.jsx)(I.f, {
     size: P
    }),
    onClick: () => j?.(),
    variant: "softNeutral",
    "data-testid": "recording-pause-button",
    label: n("pause_button_label_short"),
    isCompact: i,
    disabled: V,
    loading: V
   }), B && (0, t.jsx)(z, {
    className: (0, C.P)(N && L),
    size: M,
    caption: l ? n("manual_recording_disabled_tooltip") : f || G ? n("start_button_label") : h,
    variant: "primary",
    radiusClassName: r,
    "data-testid": "recording-start-button",
    "data-tutorial": "recording-v2-start-recording-button",
    onClick: Y,
    icon: (0, t.jsx)(k.f, {
     size: P
    }),
    label: n("start_button_label"),
    isCompact: i,
    disabled: G || l || !f,
    loading: G
   }), !B && (0, t.jsx)(z, {
    className: (0, C.P)(N && L),
    size: M,
    caption: n("stop_button_label"),
    icon: (0, t.jsx)(o.f, {
     size: P
    }),
    onClick: () => b?.(),
    variant: "negative",
    radiusClassName: r,
    "data-testid": "recording-stop-button",
    disabled: K,
    label: n("stop_button_label"),
    isCompact: i
   })]
  })
 });
 e.s(["f", 0, function(e) {
  return (0, t.jsx)(u.m, {
   fallback: null,
   onError: (0, f.f)({
    loggerName: "media-controls",
    eventName: "MediaControlsError",
    section: "RecorderHeader"
   }),
   children: (0, t.jsx)(M, {
    ...e
   })
  })
 }], 732626), e.i(295502), e.s([], 347851)
}, 295502, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(453484),
  r = e.i(475999),
  a = e.i(674609),
  n = e.i(146524),
  l = e.i(124447),
  s = e.i(609311);
 e.i(231143);
 var o = e.i(820094),
  d = e.i(711286),
  c = e.i(184582),
  u = e.i(612452),
  f = e.i(824504);
 e.i(85886);
 var m = e.i(496388),
  g = e.i(168519),
  h = e.i(908175),
  p = e.i(341331),
  x = e.i(592116);
 let b = (0, n.memo)(function(e) {
  let {
   allowRetry: i,
   onRetry: r,
   onDownload: a,
   onDismiss: n
  } = e, l = (0, x.r)("recording.adhoc_recording.s3_upload.failure");
  return (0, t.jsxs)("div", {
   className: "flex flex-col h-full w-full justify-between gap-6",
   children: [(0, t.jsx)("div", {
    className: "flex flex-row w-full justify-center",
    children: (0, t.jsx)("span", {
     className: "font-semibold text-[18px] leading-[normal]",
     children: l("title")
    })
   }), (0, t.jsxs)("div", {
    className: "flex flex-col w-full items-center gap-2",
    children: [(0, t.jsx)("span", {
     className: "font-semibold text-[18px] leading-[normal] text-center",
     children: l("subtitle")
    }), (0, t.jsx)("span", {
     className: "text-sm text-palette-gray-800 text-center",
     children: l("message")
    })]
   }), (0, t.jsxs)("div", {
    className: "flex flex-row w-full justify-center gap-14 mt-2",
    children: [i ? (0, t.jsx)(p.f, {
     className: "text-primary",
     size: "lg",
     variant: "ghost",
     onClick: r,
     children: l("retry_button_label")
    }) : (0, t.jsx)(p.f, {
     className: "text-primary",
     size: "lg",
     variant: "ghost",
     onClick: n,
     children: l("cancel_button_label")
    }), (0, t.jsx)(p.f, {
     className: "rounded-sm",
     size: "lg",
     onClick: a,
     children: l("download_button_label")
    })]
   })]
  })
 });
 var v = e.i(392380),
  j = e.i(144499);
 let N = (0, n.memo)(function(e) {
   let {
    progressPct: i
   } = e;
   return (0, t.jsxs)("div", {
    className: "bg-[#c1cffb] relative overflow-x-hidden w-full h-1 flex",
    children: [(0, t.jsx)(j.f.div, {
     className: "absolute left-0 top-0 h-full bg-[#144fff]",
     transition: {
      duration: .2
     },
     animate: {
      width: `${(i??0)*100}%`
     }
    }), (0, t.jsx)(j.f.div, {
     className: "absolute left-0 top-0 h-full w-full bg-[#144fff]",
     animate: {
      scaleX: [0, .4, .5],
      translateX: [0, 0, "100%"],
      opacity: +!i
     },
     transition: {
      times: [0, .4, 1],
      ease: ["easeIn", "easeOut"],
      repeat: 1 / 0,
      duration: 1.2,
      bounce: 0,
      opacity: {
       times: void 0,
       repeat: 0,
       duration: .5,
       ease: "easeInOut"
      }
     },
     style: {
      transformOrigin: "0% 50%"
     }
    })]
   })
  }),
  y = (0, n.memo)(function(e) {
   let {
    progress: i,
    onDismiss: r
   } = e, a = (0, v.B)(), n = (0, x.r)(a ? "recording.adhoc_recording.s3_upload.in_progress_audio_deletion" : "recording.adhoc_recording.s3_upload.in_progress");
   return (0, t.jsxs)("div", {
    className: "flex flex-col h-full w-full justify-between gap-6",
    children: [(0, t.jsx)("div", {
     className: "flex flex-row w-full",
     children: (0, t.jsx)("span", {
      className: "font-semibold text-[18px] leading-[normal]",
      children: n("title")
     })
    }), (0, t.jsxs)("div", {
     className: "flex flex-col w-full items-center gap-2",
     children: [(0, t.jsx)("span", {
      className: "text-sm text-palette-gray-800",
      children: n("message")
     }), (0, t.jsx)(N, {
      progressPct: i
     })]
    }), (0, t.jsx)("div", {
     className: "flex flex-row w-full justify-center mt-4",
     children: (0, t.jsx)(p.f, {
      className: "rounded-sm",
      size: "lg",
      onClick: r,
      children: n("okay_button_label")
     })
    })]
   })
  }),
  _ = (0, n.memo)(function() {
   let e, l, s, {
     downloadAudio: p,
     retryUpload: x,
     dismissRecording: v
    } = (0, g.f)(),
    {
     recordingSpeech: j
    } = (0, u.useActiveRecordingSpeech)(["title"]),
    {
     postProcessingState: N,
     postProcessingProgress: _,
     postProcessingHidden: w,
     postProcessingAttemptCount: C,
     postProcessingAllowRetry: k
    } = (e = (0, f.y)(m.T), l = (0, f.y)(m.w), s = (0, f.y)(m.D), {
     postProcessingState: e,
     postProcessingProgress: l,
     postProcessingHidden: s,
     postProcessingAttemptCount: (0, f.y)(m.n),
     postProcessingAllowRetry: (0, f.y)(m.d)
    }),
    I = k && C < c.k,
    {
     isActive: S,
     showModal: R,
     hideModal: E
    } = (0, d.i)(o.f.RECORDER_OVERLAY);
   (0, n.useEffect)(() => {
    w ? S && E() : R(o.f.RECORDER_OVERLAY)
   }, [S, w]);
   let F = (0, n.useCallback)(() => {
     (0, h.X)(), p({
      speechTitle: j?.title || c.z
     })
    }, [j, p]),
    T = (0, n.useCallback)(() => {
     (0, h.h)(), x()
    }, [x]),
    O = (0, n.useCallback)(() => {
     v(N === c.l.FAILED ? c.A.USER_ACK_FAILURE : c.A.USER_CLOSE_MODAL)
    }, [N, v]),
    D = (0, n.useCallback)(() => {
     (0, h.p)(), O()
    }, [O]),
    P = (0, n.useCallback)(() => {
     (0, h.u)(), O()
    }, [O]);
   return S ? (0, t.jsx)(a.f, {
    "data-testid": "recorder-overlay",
    action: null,
    className: (0, i.P)("rounded-lg", N === c.l.FAILED ? "max-w-[475px]" : "max-w-[430px]"),
    children: (0, t.jsx)(r.d, {
     className: "pt-0 pb-12 flex flex-col items-center",
     children: (0, t.jsxs)("div", {
      className: (0, i.P)("w-full flex justify-center", N === c.l.FAILED ? "max-w-[380px]" : "max-w-[330px]"),
      children: [(N === c.l.ACTIVE || N === c.l.NOT_STARTED || N === c.l.COMPLETE) && (0, t.jsx)(y, {
       progress: N === c.l.NOT_STARTED ? null : _,
       onDismiss: D
      }), N === c.l.FAILED && (0, t.jsx)(b, {
       allowRetry: I,
       onRetry: T,
       onDownload: F,
       onDismiss: P
      })]
     })
    })
   }) : null
  });
 e.s(["RecorderOverlay", 0, function() {
  return (0, t.jsx)(l.m, {
   fallback: null,
   onError: (0, s.f)({
    loggerName: "media-controls",
    eventName: "MediaControlsError",
    section: "RecorderOverlay"
   }),
   children: (0, t.jsx)(_, {})
  })
 }], 295502)
}, 32121, e => {
 "use strict";
 var t = e.i(472293),
  i = e.i(536142),
  r = e.i(965296);
 e.s(["f", 0, function(e = {}) {
  return {
   staleTime: r.I,
   ...e,
   queryKey: ["calendar_meetings"],
   queryFn: async () => (await (0, t.iE)({
    query: {
     appid: i.Y
    },
    throwOnError: !0
   })).data
  }
 }])
}, 223307, e => {
 "use strict";
 e.s(["f", () => d]);
 var t = e.i(941796),
  i = e.i(408491),
  r = e.i(376217),
  a = e.i(824504),
  n = e.i(146524),
  l = e.i(143859),
  s = e.i(32121);
 let o = (0, i.$)("meeting-picker");

 function d() {
  let e = (0, r.d)(),
   i = (0, a.F)(l.c);
  return (0, n.useCallback)(async r => {
   let a = !1;
   try {
    let t = await e.fetchQuery((0, s.f)({
     staleTime: 0
    }));
    a = (t?.calendar_meetings?.length ?? 0) > 0
   } catch (e) {
    if (o.error({
      eventName: "FetchCurrentCalendarMeetingsFailed",
      error: e
     }), !r.alwaysOpenModal) return {
     pickerOpened: !1
    }
   }
   return a || r.alwaysOpenModal ? ((0, t.s)(), i({
    id: r.id,
    type: r.type,
    emails: r.emails,
    name: r.name,
    currentMeetingPresent: a
   }), {
    pickerOpened: !0
   }) : {
    pickerOpened: !1
   }
  }, [e, i])
 }
}]);

//# sourceMappingURL=0-h1xncbhjb_j.js.map