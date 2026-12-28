(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 838074, e => {
 e.q("https://assets.otter.ai/_next/static/media/accessibilityPermissions.1s6k9zl_vnysh.png")
}, 486507, e => {
 e.q("https://assets.otter.ai/_next/static/media/allPermissionsGranted.0xa20zh9bj91p.png")
}, 676797, e => {
 e.q("https://assets.otter.ai/_next/static/media/desktopAllPermissionsGranted.2_r2594r8kl6c.png")
}, 256152, e => {
 e.q("https://assets.otter.ai/_next/static/media/desktopEnableAccessibilityAccessToggle.1ucgufpte_m4n.png")
}, 194935, e => {
 e.q("https://assets.otter.ai/_next/static/media/desktopEnableMicrophoneAccessPrompt.1bz854tpccw6n.png")
}, 782823, e => {
 e.q("https://assets.otter.ai/_next/static/media/desktopEnableMicrophoneAccessToggle.07gwmwyjmw-9m.png")
}, 237400, e => {
 e.q("https://assets.otter.ai/_next/static/media/desktopEnableMicrophoneAccessToggleWindows.3_go28gvfrqeo.svg")
}, 312476, e => {
 e.q("https://assets.otter.ai/_next/static/media/desktopEnableMicrophoneAccessToggleWindowsV2.3hhp4x0qbf7do.png")
}, 434504, e => {
 e.q("https://assets.otter.ai/_next/static/media/desktopEnableScreenAndAudioRecording.2w4_ug6ifry8k.png")
}, 834301, e => {
 e.q("https://assets.otter.ai/_next/static/media/desktopPermissionIconAccessibility.2gj1zuehnnnqm.png")
}, 494466, e => {
 e.q("https://assets.otter.ai/_next/static/media/desktopPermissionIconMicrophone.2d_y0qcqtc6b6.png")
}, 100057, e => {
 e.q("https://assets.otter.ai/_next/static/media/desktopPermissionIconScreenRecording.2rtz6jfxtqsc2.png")
}, 995448, e => {
 e.q("https://assets.otter.ai/_next/static/media/microphonePermissions.0m3wfbbv12alq.png")
}, 427823, e => {
 e.q("https://assets.otter.ai/_next/static/media/screenAndSystemAudioPermissions.0msiyay16derc.png")
}, 952094, e => {
 "use strict";
 var t = e.i(969421);
 e.s(["f", () => t.f])
}, 314002, e => {
 "use strict";
 var t = e.i(227741);
 e.s(["f", () => t.f])
}, 420096, e => {
 "use strict";
 e.s(["n", 0, ["Customer Support", "HR/People", "IT", "Marketing", "Product/Engineering", "Operations", "Research", "Sales"], "S", 0, {
  "Customer Support": "customerSupport",
  "HR/People": "hr",
  IT: "it",
  Marketing: "marketing",
  "Product/Engineering": "productEngineering",
  Operations: "operations",
  Research: "research",
  Sales: "sales"
 }, "d", 0, ["Senior Leader", "Manager", "Individual Contributor"], "a", 0, {
  "Senior Leader": "seniorLeader",
  Manager: "manager",
  "Individual Contributor": "individualContributor"
 }])
}, 102340, 539587, e => {
 "use strict";
 var t = e.i(957674),
  i = e.i(534992),
  s = e.i(450232);

 function a(e, i) {
  var a;
  let n, {
    user: r,
    isLoading: o
   } = (0, s.f)(),
   l = (a = e, n = (0, t.Z)({
    filters: {
     mutationKey: ["ai_feature_settings"],
     status: "pending"
    },
    select: e => e.state.variables.updates
   }), n.findLast(e => e && a in e)?.[a]);
  return o || !r ? i : l ?? r.ai_feature_settings[e]
 }
 e.s(["j", 0, function(e, t) {
  e.setQueryData((0, i.G)().queryKey, e => {
   if (!e) return e;
   let i = Object.fromEntries(Object.entries(t).filter(([e, t]) => void 0 !== t));
   return {
    ...e,
    ai_feature_settings: {
     ...e.ai_feature_settings,
     ...i
    }
   }
  })
 }, "H", 0, a], 539587), e.s(["f", 0, function() {
  return a("ai_feature_enabled") ?? null
 }], 102340)
}, 354332, e => {
 "use strict";
 var t = e.i(450232);
 e.s(["u", 0, function(e, i) {
  let {
   user: s
  } = (0, t.f)();
  return s?.synced_calendar_accounts?.some(t => t.source === e && (void 0 === i || t.account === i) && t.needs_reconnect) ?? !1
 }, "W", 0, function(e) {
  let {
   user: i,
   isLoading: s
  } = (0, t.f)();
  return {
   needsReconnect: i?.synced_calendar_accounts?.some(t => t.source === e && t.needs_reconnect) ?? !1,
   isLoading: s
  }
 }, "U", 0, function(e) {
  let {
   user: i
  } = (0, t.f)();
  return i?.synced_calendar_accounts?.find(t => t.source === e && t.needs_reconnect)?.account ?? null
 }])
}, 265037, e => {
 "use strict";
 var t = e.i(472293),
  i = e.i(491482),
  s = e.i(376217),
  a = e.i(970932),
  n = e.i(534992),
  r = e.i(57993);
 e.s(["f", 0, function({
  onSuccess: e,
  onError: o
 } = {}) {
  let l = (0, s.d)();
  return (0, i.f)({
   mutationFn: async e => {
    let i = await t.KR({
     body: e
    });
    if (i.data?.status !== "OK") throw i.data;
    return i.data
   },
   onSuccess: async () => {
    e ? e() : await Promise.allSettled([l.invalidateQueries((0, n.G)()), l.invalidateQueries((0, a.f)()), l.invalidateQueries((0, r.h)())])
   },
   onError: o
  })
 }])
}, 124423, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(976601),
  s = e.i(341331),
  a = e.i(743651),
  n = e.i(557525),
  r = e.i(197384),
  o = e.i(186209),
  l = e.i(899824),
  c = e.i(376217),
  u = e.i(146524),
  d = e.i(833581),
  m = e.i(439927),
  p = e.i(264695),
  h = e.i(265037),
  f = e.i(856333),
  g = e.i(450232),
  v = e.i(369955),
  _ = e.i(213169),
  y = e.i(538627),
  b = e.i(606339),
  x = e.i(291920),
  w = e.i(482427),
  T = e.i(533653),
  A = e.i(745892);
 let P = {
   [m.f.ALL]: (0, t.jsx)(i.f, {
    size: "sm",
    variant: "primary",
    children: "Get unlimited minutes"
   })
  },
  E = {
   text: "All calendar event guests",
   value: m.f.ALL,
   badge: P[m.f.ALL] ?? null
  };
 e.s(["f", 0, function({
  user: e,
  notetakerSettingStatus: i,
  autojoinEnforced: j,
  autojoinValue: C,
  tooltipCaption: S,
  handleConfirmCallback: O
 }) {
  let N = (0, c.d)(),
   K = (0, f.J)(e.domains),
   [k, I] = (0, u.useState)((0, A.f)(!0)),
   [L, R] = (0, u.useState)(k[0]),
   [M, q] = (0, u.useState)(E),
   {
    mutation: F
   } = (0, v.f)();
  (0, u.useEffect)(() => {
   e.email && F.mutate(e.email)
  }, [e.email]);
  let D = F.data?.data?.is_personal === !0,
   {
    workspace: G
   } = (0, y.f)(),
   {
    user: U
   } = (0, g.f)(),
   z = U?.agenda_settings?.auto_share_allowed_options,
   H = (0, _.f)(),
   V = (0, u.useMemo)(() => {
    let e = (0, w.L)(z);
    return (0, w.f)({
     workspace: G,
     filters: {
      customFilter: (t, i) => (t !== m.f.DOMAIN || !D) && e(t, i)
     }
    })
   }, [G, D, z]),
   {
    formattedAutoshareOptions: Q
   } = (0, b.f)({
    workspace: G,
    autoshareOptions: V
   }),
   Y = (0, u.useMemo)(() => Q.map(e => ({
    text: e.label,
    value: e.value,
    badge: P[e.value] ?? null
   })), [Q]);
  (0, u.useEffect)(() => {
   let t = Y.find(t => t.value === e.share_type) ?? Y[0];
   t && q(t)
  }, [Y, e.share_type]), (0, u.useEffect)(() => {
   R(k.find(t => t.value === e.auto_start_enum) ?? k[0])
  }, [k, e.auto_start_enum]), (0, u.useEffect)(() => {
   I((0, A.f)(D))
  }, [D]);
  let $ = (0, u.useRef)(null),
   {
    updateStatus: W
   } = (0, T.D)(),
   {
    mutate: J
   } = (0, h.f)({
    onSuccess: () => {}
   }),
   {
    mutateAgendaSettings: B,
    isPending: X
   } = (0, p._)();
  (0, u.useEffect)(() => {
   i === T.T.CONNECTED_NOT_CONFIRMED && (e.connectedToGoogleCalendar || e.connectedToMicrosoftCalendar) && (0, l.z)("OA_SettingsPopup_Impression", {})
  }, [i, e.connectedToGoogleCalendar, e.connectedToMicrosoftCalendar]);
  let Z = H || j && "" !== C;
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsxs)("div", {
    className: "pb-6 space-y-4",
    children: [(0, t.jsxs)("div", {
     className: "space-y-2",
     children: [(0, t.jsxs)("div", {
      className: "text-sm font-semibold",
      children: ["AI ", d.$, " will join and record"]
     }), (0, t.jsxs)(n.G, {
      children: [(0, t.jsx)(r.f, {
       caption: H ? `Your admin has disabled ${d.$}` : S,
       side: "bottom",
       disabled: C !== e.auto_start_enum && !H,
       children: (0, t.jsx)(n.X, {
        asChild: !0,
        className: "border",
        disabled: Z,
        children: (0, t.jsx)(s.f, {
         ref: $,
         iconEnd: (0, t.jsx)(o.f, {}),
         variant: "ghost",
         className: "w-full font-regular",
         disabled: X || Z,
         children: H ? "Disabled" : L.text.replace("{{ domainString }}", K)
        })
       })
      }), (0, t.jsx)(n.t, {
       children: (0, t.jsx)(n.L, {
        align: "start",
        className: "z-[1200]",
        style: {
         minWidth: $.current?.offsetWidth
        },
        children: (0, t.jsx)(n.P, {
         children: k.map(e => (0, t.jsx)(n.r, {
          className: "font-light",
          onClick: () => {
           R(e)
          },
          children: (0, t.jsx)("div", {
           className: "flex justify-between",
           children: e.text.replace("{{ domainString }}", K)
          })
         }, e.text))
        })
       })
      })]
     })]
    }), (0, t.jsxs)("div", {
     className: "space-y-2",
     children: [(0, t.jsx)("div", {
      className: "text-sm font-semibold",
      children: "Share meeting notes with"
     }), (0, t.jsxs)(n.G, {
      children: [(0, t.jsx)(n.X, {
       asChild: !0,
       className: "border",
       children: (0, t.jsx)(s.f, {
        iconEnd: (0, t.jsx)(o.f, {}),
        variant: "ghost",
        className: "w-full font-regular",
        disabled: X,
        children: M.text
       })
      }), (0, t.jsx)(n.t, {
       children: (0, t.jsx)(n.L, {
        align: "start",
        className: "z-[1200]",
        children: (0, t.jsx)(n.P, {
         children: Y.map(e => (0, t.jsx)(n.r, {
          onClick: () => {
           q(e)
          },
          appendEnd: e.badge,
          className: "font-light",
          children: e.text
         }, e.value))
        })
       })
      })]
     })]
    })]
   }), X && (0, t.jsx)("div", {
    className: "flex justify-center items-center",
    children: (0, t.jsx)(a.f, {
     "data-testid": "otter-assistant-setting-loader"
    })
   }), (0, t.jsxs)("div", {
    className: "flex-row space-y-3 sm:flex sm:space-y-0 items-center justify-between pt-6",
    children: [(0, t.jsx)("div", {
     className: "text-sm text-palette-gray-800",
     children: "You can change these settings at any time."
    }), (0, t.jsx)(s.f, {
     shape: "rectangle",
     size: "md",
     variant: "primary",
     className: "w-full sm:w-auto",
     disabled: X,
     onClick: () => {
      (0, l.z)("OA_SettingsPopup_Confirm_Granular", {
       GranularAutoJoin: L.value,
       autoShare: M?.value ? (0, x.f)(M.value) : void 0
      }), M?.value === m.f.OFF && J({
       share_chat_to_zoom: !1
      }), B({
       updates: {
        auto_start_enum: L.value,
        share_type: M?.value,
        ...M?.value === m.f.OFF && {
         auto_share_in_meeting_chat: !1
        }
       }
      }).then(() => {
       W(T.T.CONNECTED_CONFIRMED), N.invalidateQueries({
        queryKey: ["my_agenda"]
       }), O?.()
      })
     },
     children: "Confirm"
    })]
   })]
  })
 }])
}, 444332, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(475999),
  s = e.i(674609),
  a = e.i(124423);
 e.s(["f", 0, function({
  user: e,
  isOpen: n,
  notetakerSettingStatus: r,
  autojoinEnforced: o,
  autojoinValue: l,
  tooltipCaption: c,
  enableCloseButton: u,
  onClose: d,
  onConfirm: m
 }) {
  return (0, t.jsx)(s.f, {
   "data-testid": "otter-assistant-setting-dialog",
   isOpen: n,
   className: "max-w-[506px] max-h-[516px]",
   title: "Choose meetings for automatic notes",
   onOpenChange: d,
   action: u ? void 0 : null,
   children: (0, t.jsx)(i.d, {
    className: "max-w-[506px] max-h-[516px]",
    children: (0, t.jsx)(a.f, {
     user: e,
     notetakerSettingStatus: r,
     autojoinEnforced: o,
     autojoinValue: l,
     tooltipCaption: c,
     handleConfirmCallback: () => {
      d(), m?.()
     }
    })
   })
  })
 }])
}, 533653, e => {
 "use strict";
 var t = e.i(376217),
  i = e.i(146524),
  s = e.i(536142),
  a = e.i(743354),
  n = e.i(424706);
 let r = {
   NEVER_CONNECTED: 0,
   CONNECTED_NOT_CONFIRMED: 1,
   CONNECTED_CONFIRMED: 2
  },
  o = "homepage_otterpilot";
 e.s(["T", 0, r, "D", 0, function() {
  let e = (0, t.d)(),
   {
    getTutorial: l
   } = (0, a.f)(),
   c = l(o),
   u = c?.current_step ?? r.NEVER_CONNECTED,
   {
    mutateAsync: d
   } = (0, n.f)({
    onSuccess: () => {
     e.invalidateQueries({
      queryKey: ["tutorials"]
     })
    }
   });
  return {
   status: u,
   updateStatus: (0, i.useCallback)(async e => {
    await d({
     name: o,
     appid: s.Y,
     current_step: e
    })
   }, [d])
  }
 }])
}, 997053, e => {
 "use strict";
 var t = e.i(146524),
  i = e.i(47685),
  s = e.i(450232),
  a = e.i(847740);
 e.s(["f", 0, function() {
  let {
   user: e,
   userId: n,
   isLoading: r
  } = (0, s.f)();
  return (0, t.useMemo)(() => {
   let t = e?.synced_accounts ?? [],
    s = t.filter(e => e.source === a.Y.GOOGLE).some(e => e.permission?.includes(i.f.CALENDAR)),
    o = t.filter(e => e.source === a.Y.MICROSOFT).some(e => e.permission?.includes(i.f.CALENDAR)),
    l = t.filter(e => e.source === a.Y.ZOOM).some(e => e.permission?.includes(i.f.MEETING)),
    c = t.filter(e => e.source === a.Y.MICROSOFT || e.source === a.Y.GOOGLE).map(e => e.account).join(", ");
   return {
    userid: n ?? 0,
    isLoading: r,
    email: e?.email ?? "",
    connectedToGoogleCalendar: s,
    connectedToMicrosoftCalendar: o,
    connectedToZoomMeeting: l,
    connectedCalendarAccounts: c,
    domains: e?.agenda_settings?.domains,
    auto_start_enum: e?.agenda_settings?.raw_profile_auto_start_type,
    share_type: e?.agenda_settings?.share_type
   }
  }, [e, n, r])
 }])
}, 162145, e => {
 "use strict";
 var t = e.i(832531),
  i = e.i(337989);
 e.s(["f", 0, function() {
  let {
   data: e
  } = (0, t.f)((0, i.f)());
  return {
   autojoinEnforced: e?.workspace?.settings?.autojoin_enforced || !1,
   autojoinValue: e?.workspace?.settings?.autojoin_value || ""
  }
 }])
}, 745892, e => {
 "use strict";
 let t = {
   value: "auto_join_all",
   text: "Meetings with a video conference link",
   needsDomain: !1
  },
  i = {
   value: "auto_join_my_mtgs",
   text: "Meetings where I am the host",
   needsDomain: !1
  },
  s = {
   value: "auto_join_external",
   text: "External meetings: includes guests without an {{ domainString }} email",
   needsDomain: !0
  },
  a = {
   value: "auto_join_internal",
   text: "Internal meetings: all guests have an {{ domainString }} email",
   needsDomain: !0
  },
  n = {
   value: "auto_join_user_sel",
   text: "Meetings I manually select",
   needsDomain: !1
  };
 e.s(["f", 0, function(e) {
  return e ? [t, i, n] : [t, i, a, s, n]
 }])
}, 692630, e => {
 "use strict";
 var t = e.i(593225),
  i = e.i(111241),
  s = e.i(778733);
 e.s(["e", 0, function(e) {
  (0, s.G)(s.H.IS_CURRENTLY_IN_WORKSPACE_INVITE_LINK_FLOW);
  let t = e ? `${e}-${s.H.HAS_JUST_SETUP_2FA}` : s.H.HAS_JUST_SETUP_2FA;
  (0, s.G)(t, !0)
 }, "v", 0, function() {
  (0, s.G)(t.A, !0)
 }, "Q", 0, function({
  workspaceType: e,
  isOwner: t,
  fallbackMessage: i,
  basicOwnerMessage: s,
  paidOwnerMessage: a
 }) {
  return t && e ? "basic" === e ? s : a : i
 }, "g", 0, function(e) {
  if (e?.valid === !1) return "invalid";
  if (e?.valid !== !0) return "unknown";
  switch (e.join_status) {
   case "already_member":
    return "already_member";
   case "already_pending":
    return "already_pending";
   default:
    return null
  }
 }, "J", 0, function({
  toastReason: e,
  workspaceName: t,
  t: i
 }) {
  switch (e) {
   case "already_member":
    return i("workspaceInviteLinkOverlay.alreadyMemberToast", {
     workspaceName: t
    });
   case "already_pending":
    return i("workspaceInviteLinkOverlay.alreadyPendingToast", {
     workspaceName: t
    });
   case "invalid":
    return i("workspaceInviteLinkOverlay.invalidToast");
   default:
    return i("workspaceInviteLinkOverlay.unusableToast")
  }
 }, "w", 0, function(e) {
  return e?.valid === !0 && "can_join" === e.join_status
 }, "S", 0, function(e) {
  return e.code === i.P
 }, "h", 0, function(e) {
  return e.code === i.G
 }])
}, 962785, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(705147),
  s = e.i(739082),
  a = e.i(609245),
  n = e.i(620368),
  r = e.i(145895),
  o = e.i(640757),
  l = e.i(705249),
  c = e.i(129131),
  u = e.i(23646);
 let d = [{
   tutorialName: "connect_your_calendar_v2",
   titleKey: "postPurchaseActivation.tutorials.connectYourCalendarV2.title",
   subtitleKey: "postPurchaseActivation.tutorials.connectYourCalendarV2.subtitle",
   v2TitleKey: "v2.suggestedTutorials.connectYourCalendarV2.title",
   v2SubtitleKey: "v2.suggestedTutorials.connectYourCalendarV2.subtitle",
   icon: (0, t.jsx)(s.f, {}),
   stepCount: 1
  }, {
   tutorialName: "recording_v2",
   titleKey: "postPurchaseActivation.tutorials.recordingV2.title",
   subtitleKey: "postPurchaseActivation.tutorials.recordingV2.subtitle",
   v2TitleKey: "v2.suggestedTutorials.recordingV2.title",
   v2SubtitleKey: "v2.suggestedTutorials.recordingV2.subtitle",
   icon: (0, t.jsx)(o.f, {}),
   stepCount: 3
  }, {
   tutorialName: "enable_notetaker",
   titleKey: "postPurchaseActivation.tutorials.enableNotetaker.title",
   subtitleKey: "postPurchaseActivation.tutorials.enableNotetaker.subtitle",
   v2TitleKey: "v2.suggestedTutorials.enableNotetaker.title",
   v2SubtitleKey: "v2.suggestedTutorials.enableNotetaker.subtitle",
   icon: (0, t.jsx)(c.f, {}),
   stepCount: 1
  }, {
   tutorialName: "import",
   titleKey: "postPurchaseActivation.tutorials.import.title",
   subtitleKey: "postPurchaseActivation.tutorials.import.subtitle",
   v2TitleKey: "v2.suggestedTutorials.import.title",
   v2SubtitleKey: "v2.suggestedTutorials.import.subtitle",
   icon: (0, t.jsx)(u.f, {}),
   stepCount: 1
  }, {
   tutorialName: "sample_speech",
   titleKey: "postPurchaseActivation.tutorials.sampleSpeech.title",
   subtitleKey: "postPurchaseActivation.tutorials.sampleSpeech.subtitle",
   v2TitleKey: "v2.suggestedTutorials.sampleSpeech.title",
   v2SubtitleKey: "v2.suggestedTutorials.sampleSpeech.subtitle",
   icon: (0, t.jsx)(i.f, {}),
   stepCount: 3
  }, {
   tutorialName: "meeting_types_template_list",
   titleKey: "postPurchaseActivation.tutorials.meetingTypesTemplateList.title",
   subtitleKey: "postPurchaseActivation.tutorials.meetingTypesTemplateList.subtitle",
   v2TitleKey: "v2.suggestedTutorials.meetingTypesTemplateList.title",
   v2SubtitleKey: "v2.suggestedTutorials.meetingTypesTemplateList.subtitle",
   icon: (0, t.jsx)(a.f, {}),
   stepCount: 2
  }, {
   tutorialName: "playback_v2",
   titleKey: "postPurchaseActivation.tutorials.playbackV2.title",
   subtitleKey: "postPurchaseActivation.tutorials.playbackV2.subtitle",
   v2TitleKey: "v2.suggestedTutorials.playbackV2.title",
   v2SubtitleKey: "v2.suggestedTutorials.playbackV2.subtitle",
   icon: (0, t.jsx)(l.f, {}),
   stepCount: 3
  }, {
   tutorialName: "channels_v2",
   titleKey: "postPurchaseActivation.tutorials.channelsV2.title",
   subtitleKey: "postPurchaseActivation.tutorials.channelsV2.subtitle",
   v2TitleKey: "v2.suggestedTutorials.channelsV2.title",
   v2SubtitleKey: "v2.suggestedTutorials.channelsV2.subtitle",
   icon: (0, t.jsx)(n.f, {}),
   stepCount: 1
  }, {
   tutorialName: "recording_paste_url",
   titleKey: "postPurchaseActivation.tutorials.recordingPasteUrl.title",
   subtitleKey: "postPurchaseActivation.tutorials.recordingPasteUrl.subtitle",
   v2TitleKey: "v2.suggestedTutorials.recordingPasteUrl.title",
   v2SubtitleKey: "v2.suggestedTutorials.recordingPasteUrl.subtitle",
   icon: (0, t.jsx)(r.f, {}),
   stepCount: 3
  }],
  m = [{
   titleKey: "postPurchaseActivation.titles.welcome",
   subtitleKey: "postPurchaseActivation.subtitles.welcome",
   maxDays: 7,
   thumbnailSrc: "/nextjs/images/activation-modal/FirstActivationModal.png"
  }, {
   titleKey: "postPurchaseActivation.titles.welcomeBack",
   subtitleKey: "postPurchaseActivation.subtitles.welcomeBack",
   maxDays: 13,
   thumbnailSrc: "/nextjs/images/activation-modal/SecondActivationModal.png"
  }, {
   titleKey: "postPurchaseActivation.titles.rhythm",
   subtitleKey: "postPurchaseActivation.subtitles.rhythm",
   maxDays: 28,
   thumbnailSrc: "/nextjs/images/activation-modal/ThirdActivationModal.png"
  }],
  p = [{
   titleKey: "postPurchaseActivation.titlesTrial.startStrong",
   subtitleKey: "postPurchaseActivation.subtitlesTrial.startStrong",
   maxDays: 7,
   thumbnailSrc: "/nextjs/images/activation-modal/FirstActivationModal.png"
  }, {
   titleKey: "postPurchaseActivation.titlesTrial.momentum",
   subtitleKey: "postPurchaseActivation.subtitlesTrial.momentum",
   maxDays: 13,
   thumbnailSrc: "/nextjs/images/activation-modal/SecondActivationModal.png"
  }, {
   titleKey: "postPurchaseActivation.titlesTrial.beforeEnd",
   subtitleKey: "postPurchaseActivation.subtitlesTrial.beforeEnd",
   maxDays: 28,
   thumbnailSrc: "/nextjs/images/activation-modal/ThirdActivationModal.png"
  }];
 e.s(["J", 0, function(e, t = !1) {
  let i = t ? p : m;
  return i.find(t => e <= t.maxDays) || i[i.length - 1]
 }, "H", 0, function(e) {
  return d.find(t => t.tutorialName === e)
 }])
}, 578096, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(316057),
  s = e.i(491969),
  a = e.i(965296);
 let n = 2 * a.I,
  r = 5 * a.I;

 function o(e, t) {
  return e.live_speech || (t ? e.speeches?.find(e => e?.calendar_meeting_id?.toString() === t) : null) || e.shared_speeches?.find(e => e?.duration > 0) || null
 }
 e.s(["t", 0, function(e) {
  return new Date(e.getTime() - 6 * n)
 }, "F", 0, function(e) {
  if (e) return e.charAt(0).toUpperCase() + e.slice(1)
 }, "e", 0, function(e, a) {
  a ? (0, i.a)((0, t.jsx)(s.F, {
   description: e,
   descriptionContainerClassName: "text-sm font-semibold flex justify-center items-center"
  })) : (0, i.a)((0, t.jsx)(s.r, {
   description: e,
   altText: e,
   showCloseIcon: !0
  }))
 }, "O", 0, function(e, t, i = {}) {
  let {
   interval: s = 15e3,
   duration: a = r
  } = i, n = setInterval(() => {
   e()
  }, s), o = setTimeout(() => {
   clearInterval(n), t?.(!0)
  }, a);
  return () => {
   clearInterval(n), clearTimeout(o)
  }
 }, "y", 0, function({
  meeting: e,
  calendarMeetingId: t
 }) {
  if (e) return o(e, t)?.otid
 }, "u", 0, o, "_", 0, function(e, t) {
  return e?.speeches?.some(e => 0 === e.duration && e.calendar_meeting_id?.toString() === t)
 }, "v", 0, function(e) {
  if (e) return e.charAt(0).toLowerCase() + e.slice(1)
 }])
}, 747542, e => {
 "use strict";
 e.s(["f", 0, "enable_notetaker"])
}, 639441, 870821, 396016, 639909, 190545, 807720, 992146, e => {
 "use strict";
 e.s(["f", 0, "import"], 639441), e.s(["f", 0, "meeting_types_template_list"], 870821), e.s(["f", 0, "playback_v2"], 396016), e.s(["f", 0, "recording_paste_url"], 639909), e.s(["f", 0, "recording_v2"], 190545), e.s(["f", 0, "sample_speech"], 807720), e.s(["f", 0, "sales_self_serve_crm"], 992146)
}, 601803, e => {
 "use strict";
 var t = e.i(642112),
  i = e.i(469171),
  s = e.i(76781),
  a = e.i(189368);

 function n(e) {
  let a = (0, s.K)(e) && !(0, t.y)(),
   {
    group: n
   } = (0, i.d)(s.l, {
    enabled: a,
    logCohort: a
   }),
   r = (0, i.J)({
    enabled: a
   });
  return a ? {
   group: (0, s.j)(n) ? n : null,
   isLoading: r
  } : {
   group: null,
   isLoading: !1
  }
 }
 e.s(["m", 0, function(e) {
  return n((0, a.t)(e))
 }, "$", 0, n])
}, 76781, e => {
 "use strict";
 var t = e.i(473846);
 let i = {
   control: "control",
   treatmentB: "treatment_b",
   treatmentC: "treatment_c"
  },
  s = Object.values(i),
  a = [t.v.GENERAL_EMAIL, t.v.GENERAL_THIRD_PARTY];
 e.s(["l", 0, "shorten_nonviral_onboarding", "J", 0, i, "K", 0, function(e) {
  return !!e && a.includes(e)
 }, "j", 0, function(e) {
  return "string" == typeof e && s.includes(e)
 }, "A", 0, function(e) {
  return e === i.treatmentB || e === i.treatmentC
 }])
}, 189368, e => {
 "use strict";
 var t = e.i(473846),
  i = e.i(778733);
 let s = Object.values(t.v);

 function a(e) {
  return "string" == typeof e && s.includes(e)
 }

 function n(e) {
  return `${e}-${i.H.SIGNUP_ONBOARDING_FLOW}`
 }
 let r = new Map;

 function o(e) {
  if (!e) return null;
  let t = (0, i.k)(n(e), !0) ?? r.get(e);
  return a(t) ? t : null
 }
 e.s(["t", 0, o, "j", 0, function(e, t) {
  !a(t) || o(e) || ((0, i.O)(n(e), t, !0), (0, i.k)(n(e), !0) !== t && r.set(e, t))
 }])
}, 39392, 362941, e => {
 "use strict";
 var t = e.i(472293),
  i = e.i(965296);
 let s = ["banner_notification"];
 e.s(["f", 0, function(e = {}) {
  return {
   ...e,
   queryKey: s,
   queryFn: async () => (await (0, t.RI)({
    throwOnError: !0
   })).data,
   staleTime: 15 * i.I
  }
 }], 39392), e.s(["X", 0, ["meetings"], "z", 0, function({
  pageSize: e = 20,
  recurringOnly: s = !1,
  slackRecommendation: a = !1
 } = {}) {
  return {
   queryKey: ["meetings", {
    pageSize: e,
    recurringOnly: s,
    slackRecommendation: a
   }],
   queryFn: async ({
    pageParam: i
   }) => (await (0, t.qj)({
    query: {
     page_size: e,
     recurring_only: s,
     slack_recommendation: a,
     last_load_meeting_otid: i?.lastLoadMeetingOtid
    },
    throwOnError: !0
   })).data,
   initialPageParam: {
    lastLoadMeetingOtid: void 0
   },
   getNextPageParam: e => e?.end_of_list ? null : {
    lastLoadMeetingOtid: e?.last_load_meeting_otid
   },
   staleTime: 15 * i.I
  }
 }], 362941)
}, 564180, e => {
 "use strict";
 var t = e.i(472293),
  i = e.i(491482);
 e.s(["f", 0, ({
  onSuccess: e,
  onError: s
 }) => (0, i.f)({
  mutationFn: async ({
   department: e,
   role: i,
   use_case: s,
   use_case_other: a
  }) => (await t.zp({
   body: {
    department: e,
    role: i,
    use_case: s,
    use_case_other: a
   },
   throwOnError: !0
  })).data,
  onSuccess: e,
  onError: s
 })])
}, 424706, e => {
 "use strict";
 var t = e.i(472293),
  i = e.i(491482);
 e.s(["f", 0, ({
  onSuccess: e,
  onError: s
 }) => (0, i.f)({
  mutationFn: async ({
   name: e,
   appid: i,
   current_step: s,
   can_prompt: a,
   completed: n
  }) => (await t.tM({
   body: {
    name: e,
    appid: i,
    current_step: s,
    can_prompt: a,
    completed: n
   },
   throwOnError: !0
  })).data,
  onSuccess: e,
  onError: s
 })])
}, 151140, e => {
 "use strict";
 var t = e.i(472293),
  i = e.i(536142),
  s = e.i(965296);
 e.s(["f", 0, function({
  skipModalCheck: e = !1,
  maxNumberOfTutorials: a,
  ...n
 } = {}) {
  return {
   ...n,
   queryKey: ["post-purchase-activation", {
    skipModalCheck: e,
    maxNumberOfTutorials: a
   }],
   queryFn: async () => (await (0, t.rc)({
    query: {
     appid: i.Y,
     skip_modal_check: e,
     ...void 0 !== a && {
      max_number_of_tutorials: a
     }
    },
    throwOnError: !0
   })).data,
   staleTime: 10 * s.I
  }
 }])
}, 788125, e => {
 "use strict";
 var t = e.i(472293);
 let i = e => ["workspace-invite-link", e];
 e.s(["j", 0, function({
  inviteLinkSlug: e,
  enabled: s = !0
 }) {
  return {
   queryKey: i(e),
   queryFn: async () => {
    if (!e) throw Error("inviteLinkSlug is required");
    return (await (0, t.eH)({
     query: {
      slug: e
     },
     throwOnError: !0
    })).data
   },
   retry: !1,
   enabled: s && !!e
  }
 }, "f", 0, i])
}, 989997, e => {
 "use strict";
 var t = e.i(437086),
  i = e.i(146524),
  s = e.i(593225),
  a = e.i(562208),
  n = e.i(358361),
  r = e.i(970956),
  o = e.i(807780);
 let l = new Set(s.u);

 function c(e) {
  return e.has("code") || e.has("error")
 }
 e.s(["f", 0, function() {
  let e = (0, t.useRouter)(),
   u = (0, t.useSearchParams)(),
   d = (0, i.useCallback)(({
    redirectUrl: t,
    shouldRefreshPage: i = !1
   }) => {
    let s = (0, r.j)().twoFactorSettings,
     n = (0, r.j)().redirectQueryParams ?? {},
     o = s?.two_factor_type ? a.H.TWO_FACTOR : a.H.TWO_FACTOR_SETUP,
     d = new URL(`/${o}`, window.location.origin),
     m = c(u);
    for (let [e, t] of u.entries()) m && l.has(e) || d.searchParams.set(e, t);
    for (let [e, t] of Object.entries(n)) d.searchParams.set(e, t);
    s?.two_factor_type && d.searchParams.set("twofa", s.two_factor_type), d.searchParams.set("r", t), i || e.push(d.pathname + d.search)
   }, [e, u]);
  return {
   goToSignedInApp: (0, i.useCallback)(({
    skipRedirect: t = !1,
    emailVerifyRequired: i
   }) => {
    let m = (0, o.D)(s.R, void 0, {
     useRawKey: !0
    });
    (0, o.$)(s.R, {
     useRawKey: !0
    });
    let p = (0, r.j)().redirectUrl || u.get("r") || m || a.H.HOME,
     h = (0, r.j)().redirectQueryParams ?? {},
     f = (0, r.j)().twoFactorSettings,
     g = [a.H.WELCOME, a.H.EMAIL_VERIFY, a.H.PURCHASE_PRO_PLAN, a.H.PURCHASE_TEAM_PLAN].map(e => e.replace(/^\//, ""));
    if (f?.two_factor_required || f?.two_factor_type) d({
     redirectUrl: p
    });
    else if (i && !g.includes(p)) e.push(`/${a.H.EMAIL_VERIFY}`);
    else if (t) return;
    else if ("outlook-addin" === u.get("from"))(0, n.L)(e => {
     let t;
     e.location.href = (t = ["title", "start_time", "end_time"].map(e => {
      let t = u.get(e);
      return `${e}=${encodeURIComponent(t||"")}`
     }).join("&"), `/outlook-addin/login.html?${t}`)
    });
    else if (p.startsWith("otter://") || p.startsWith("otter-dev://"))(0, n.L)(t => {
     try {
      let e = new URL(p);
      for (let [t, i] of Object.entries(h)) e.searchParams.set(t, i);
      t.location.href = e.toString()
     } catch {
      e.push(`/${a.H.HOME}`)
     }
    });
    else {
     let t = new URL(p.startsWith("/") ? p : `/${p}`, window.location.origin),
      i = c(u);
     for (let [e, s] of(u.forEach((e, s) => {
       "r" === s || i && l.has(s) || t.searchParams.set(s, e)
      }), Object.entries(h))) t.searchParams.set(e, s);
     e.push(t.pathname + t.search)
    }
   }, [d, e, u]),
   goTo2FACode: d
  }
 }], 989997)
}, 823314, e => {
 "use strict";
 var t = e.i(472293),
  i = e.i(215435),
  s = e.i(899824),
  a = e.i(491482),
  n = e.i(376217),
  r = e.i(146524),
  o = e.i(593225),
  l = e.i(337602),
  c = e.i(39392),
  u = e.i(362941),
  d = e.i(727846),
  m = e.i(534992),
  p = e.i(337989),
  h = e.i(57993),
  f = e.i(766366);

 function g(e) {
  let t = e.split(" ");
  return ["email", "profile", "openid", "https://www.googleapis.com/auth/userinfo.profile", "https://www.googleapis.com/auth/userinfo.email"].every(e => t.includes(e))
 }

 function v(e) {
  return e.split(" ").includes("https://www.googleapis.com/auth/calendar.readonly")
 }
 class _ extends Error {
  name = "NoActiveGoogleCodeClientError";
  message = "No active Google code client found."
 }
 class y extends Error {
  name = "MissingGoogleOAuthKeyError";
  message = "Missing Google OAuth key. Check the environment variables."
 }
 class b extends Error {
  popupAuthError;
  source;
  name;
  message;
  constructor(e, t) {
   super(o.v[e]), this.popupAuthError = e, this.source = t, this.name = "FailedGoogleAuth", this.message = "Failed to connect to your Google account"
  }
 }
 e.s(["C", 0, b, "_", 0, ({
  userid: e,
  screen: x,
  requestedPermissions: w = {
   contacts: !0
  },
  onSuccess: T,
  onError: A
 }) => {
  let P = (0, n.d)(),
   E = (0, l.useConfig)("GOOGLE_OAUTH_KEY"),
   [j, C] = (0, r.useState)(!1),
   [S, O] = (0, r.useState)(null),
   N = {
    Screen: x,
    ThirdPartyService: i.oh.google,
    ThirdPartyServiceCategory: i.zy.calendar,
    ThirdPartyServiceOperation: i.D6.connect
   },
   {
    mutateAsync: K,
    isPending: k
   } = (0, a.f)({
    mutationFn: async i => {
     if (!e) throw Error("User ID is required");
     let s = {
      server_auth_token: i.code
     };
     return {
      responseBody: (await (0, t.Fa)({
       query: {
        userid: e
       },
       body: s,
       throwOnError: !0
      })).data,
      googleAuthResponse: i
     }
    },
    onSuccess: async ({
     googleAuthResponse: e
    }) => {
     var t, a;
     await Promise.all([P.invalidateQueries((0, d.f)()), P.invalidateQueries((0, m.G)()), P.invalidateQueries((0, p.f)()), P.invalidateQueries((0, h.h)()), P.invalidateQueries({
      queryKey: u.X
     }), P.invalidateQueries((0, c.f)())]), e.scope && (0, s.z)((0, i.jU)((t = e.scope, a = N, v(t) && g(t) ? {
      ...a,
      ThirdPartyServiceCategory: i.zy.calendar
     } : !v(t) && g(t) ? {
      ...a,
      ThirdPartyServiceCategory: i.zy.signin
     } : {
      ...a,
      ThirdPartyServiceCategory: i.zy.individualConnection
     }))), T && T()
    },
    onError: e => {
     (0, s.z)((0, i.QJ)(N)), A?.(e)
    }
   });
  return {
   connectGoogleCalendar: () => {
    let {
     promise: e,
     resolve: t,
     reject: a
    } = (0, f.X)();
    if ((0, s.z)((0, i.Cm)(N)), !window.google) throw Error("Google OAuth is disabled.");
    if (!E) throw new y;
    let n = ["email", "profile", "https://www.googleapis.com/auth/calendar.readonly"];
    w.contacts && n.push("https://www.googleapis.com/auth/contacts.readonly");
    let r = globalThis.google.accounts.oauth2.initCodeClient({
     client_id: E,
     scope: n.join(" "),
     ux_mode: "popup",
     enable_serial_consent: !1,
     login_hint: void 0,
     callback: e => {
      if (O(null), C(!1), e.code) K(e).then(t).catch(a);
      else {
       (0, s.z)((0, i.FA)(N));
       let t = new b(o.Q.OPERATION_FAILED, e);
       A?.(t), a(t)
      }
     },
     error_callback: e => {
      O(null), C(!1);
      let t = new b(o.Q.OPERATION_FAILED, e),
       n = e?.type;
      "popup_closed" === n ? ((0, s.z)((0, i.FA)(N)), t = new b(o.Q.POPUP_CLOSED, e)) : "popup_failed_to_open" === n ? ((0, s.z)((0, i.QJ)(N)), t = new b(o.Q.POPUP_FAILED_TO_OPEN, e)) : (0, s.z)((0, i.QJ)(N)), A?.(e), a(t)
     }
    });
    return O(r), C(!0), r.requestCode(), e
   },
   focusOnGooglePopup: () => {
    if (S) S.requestCode();
    else throw new _
   },
   isConnectingGoogleCalendar: j,
   isPendingGoogleCalendar: k
  }
 }])
}, 213169, e => {
 "use strict";
 var t = e.i(450232),
  i = e.i(538627);
 e.s(["f", 0, function() {
  let {
   userId: e
  } = (0, t.f)(), {
   workspace: s
  } = (0, i.f)(), a = s?.members?.find(t => t.member_id === e);
  return a?.allow_virtual_assistant === !1
 }])
}]);

//# sourceMappingURL=34vo4u6uux0m4.js.map