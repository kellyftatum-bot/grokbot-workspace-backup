(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 105039, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(146524),
  a = e.i(453484),
  n = e.i(197384),
  r = e.i(273289);
 let o = (0, a.s)(r.T, (0, a.F)({
   base: ["flex", "data-[orientation=horizontal]:flex-row", "data-[orientation=vertical]:flex-col", "data-[orientation=vertical]:min-w-[var(--avatar-size)]", "data-[orientation=horizontal]:min-h-[var(--avatar-size)]", "[&[data-orientation=horizontal]>*:not(:last-child)]:-ml-[var(--avatar-group-spacing)]", "[&[data-orientation=vertical]>*:not(:last-child)]:-mt-[var(--avatar-group-spacing)]", "pt-[var(--avatar-group-spacing)]"],
   variants: {
    size: {
     xxxs: "[--avatar-group-spacing:var(--space-0p5)]",
     xs: "[--avatar-group-spacing:theme(spacing.1)]",
     md: "[--avatar-group-spacing:var(--space-1p5)]"
    },
    overlapRing: {
     outset: "[--avtar-group-ring-width:2px]",
     inset: "[--avtar-group-ring-width:0px]"
    },
    stackingOrder: {
     normal: ["justify-start", "[&[data-orientation=vertical]>*:nth-last-child(n+3)]:[mask:radial-gradient(calc(var(--avatar-size)*0.5+var(--avtar-group-ring-width))_at_50%_calc(var(--avatar-size)*1.5-var(--avatar-group-spacing)),#0000_calc(var(--avatar-size)*0.5+var(--avtar-group-ring-width)-0.4px),_#000)]", "[&[data-orientation=horizontal]>*:nth-last-child(n+3)]:[mask:radial-gradient(calc(var(--avatar-size)*0.5+var(--avtar-group-ring-width))_at_calc(var(--avatar-size)*1.5-var(--avatar-group-spacing))_50%,#0000_calc(var(--avatar-size)*0.5+var(--avtar-group-ring-width)-0.4px),_#000)]"],
     reverse: ["justify-end", "[&[data-orientation=vertical]>*:not(:first-child):not(:last-child)]:[mask:radial-gradient(calc(var(--avatar-size)*0.5+var(--avtar-group-ring-width))_at_50%_calc(var(--avatar-size)*-0.5+var(--avatar-group-spacing)),#0000_calc(var(--avatar-size)*0.5+var(--avtar-group-ring-width)-0.4px),_#000)]", "[&[data-orientation=horizontal]>*:not(:first-child):not(:last-child)]:[mask:radial-gradient(calc(var(--avatar-size)*0.5+var(--avtar-group-ring-width))_at_calc(var(--avatar-size)*-0.5+var(--avatar-group-spacing))_50%,#0000_calc(var(--avatar-size)*0.5+var(--avtar-group-ring-width)-0.4px),_#000)]"]
    }
   }
  })),
  s = (0, i.forwardRef)((e, a) => {
   let n, {
     className: s,
     orientation: l = "horizontal",
     size: d,
     stackingOrder: u = "normal",
     overlapRing: g = "outset",
     visibleCount: m = 5,
     getKey: p,
     getName: h,
     getImageUrl: b,
     renderAvatar: f,
     renderOverflow: v,
     items: x,
     "data-testid": k = "avatar-group",
     ...j
    } = e,
    w = Math.min(m, 5),
    N = ({
     item: e,
     "data-testid": i
    }) => {
     let a = h?.(e),
      n = b?.(e);
     return (0, t.jsx)(r.E, {
      size: d,
      name: a,
      imageUrl: n,
      "data-testid": i
     })
    };
   if (w >= x.length)(n = x.map((e, a) => {
    let n = p?.(e, a) ?? a,
     r = (f || N)({
      item: e,
      index: a,
      "data-testid": `${k}-avatar-${a}`
     });
    return (0, t.jsx)(i.default.Fragment, {
     children: r
    }, n)
   })).push((0, t.jsx)("span", {}, "__balance__"));
   else {
    let e = Math.max(2, w);
    (n = x.slice(0, e).map((e, a) => {
     let n = p?.(e, a) ?? a,
      r = (f || N)({
       item: e,
       index: a,
       "data-testid": `${k}-avatar-${a}`
      });
     return (0, t.jsx)(i.default.Fragment, {
      children: r
     }, n)
    })).push((0, t.jsx)(i.default.Fragment, {
     children: (v || (({
      items: e,
      "data-testid": i
     }) => {
      let a = h ? e.map(e => h(e)).join(", ") : void 0;
      return (0, t.jsx)(c, {
       size: d,
       count: e.length,
       names: a,
       "data-testid": i
      })
     }))({
      items: x.slice(e),
      index: e,
      "data-testid": `${k}-overflow`
     })
    }, e))
   }
   return (0, t.jsx)("div", {
    ref: a,
    className: o({
     size: d,
     stackingOrder: u,
     overlapRing: g,
     className: s
    }),
    "data-orientation": l,
    "data-overlap-ring": g,
    "data-testid": k,
    ...j,
    children: n
   })
  }),
  c = (0, i.forwardRef)((e, i) => {
   let {
    count: a,
    names: o,
    size: s,
    "data-testid": c = "avatar-group-overflow",
    ...l
   } = e, d = (() => {
    switch (s) {
     case "xxxs":
      return "[font-size:8px]";
     case "xs":
      return "[font-size:theme(fontSize.xs)]";
     case "md":
      return "[font-size:theme(fontSize.sm)]";
     default:
      return ""
    }
   })(), u = (0, t.jsx)(r.U, {
    ref: i,
    size: s,
    "aria-label": `Overflow avatars: ${o}`,
    ...l,
    children: (0, t.jsx)(r.b, {
     "data-testid": `${c}-fallback`,
     className: d,
     children: a < 100 ? `+${a}` : "99+"
    })
   });
   return o ? (0, t.jsx)(n.f, {
    caption: o,
    children: u
   }) : u
  });
 e.s(["p", 0, s, "_", 0, c])
}, 123040, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(348629),
  a = e.i(146524),
  n = e.i(453484),
  r = e.i(39674),
  o = e.i(199607);
 let s = {
  info: {
   root: "bg-clean-status-info-background text-clean-status-info-foreground-emphasis",
   border: "border-clean-status-info-border",
   action: "bg-clean-status-info-background-emphasis hover:bg-clean-status-info-background-emphasis-hover active:bg-clean-status-info-background-emphasis-hover data-[loading=true]:bg-clean-status-info-background-emphasis-hover disabled:!bg-clean-status-info-background-emphasis"
  },
  success: {
   root: "bg-clean-status-success-background text-clean-status-success-foreground-emphasis",
   border: "border-clean-status-success-border",
   action: "bg-clean-status-success-background-emphasis hover:bg-clean-status-success-background-emphasis-hover active:bg-clean-status-success-background-emphasis-hover data-[loading=true]:bg-clean-status-success-background-emphasis-hover disabled:!bg-clean-status-success-background-emphasis"
  },
  warning: {
   root: "bg-clean-status-caution-background text-clean-status-caution-foreground-emphasis",
   border: "border-clean-status-caution-border",
   action: "bg-clean-status-caution-background-emphasis hover:bg-clean-status-caution-background-emphasis-hover active:bg-clean-status-caution-background-emphasis-hover data-[loading=true]:bg-clean-status-caution-background-emphasis-hover disabled:!bg-clean-status-caution-background-emphasis"
  },
  danger: {
   root: "bg-clean-status-danger-background text-clean-status-danger-foreground-emphasis",
   border: "border-clean-status-danger-border",
   action: "bg-clean-status-danger-background-emphasis hover:bg-clean-status-danger-background-emphasis-hover active:bg-clean-status-danger-background-emphasis-hover data-[loading=true]:bg-clean-status-danger-background-emphasis-hover disabled:!bg-clean-status-danger-background-emphasis"
  }
 };
 e.s(["f", 0, function({
  tone: e,
  bordered: c = !0,
  align: l = "center",
  icon: d,
  title: u,
  description: g,
  actions: m,
  onDismiss: p,
  onClick: h,
  className: b,
  "data-testid": f = "clean-banner"
 }) {
  let [v, x] = (0, a.useState)(!1);
  return v ? null : (0, t.jsxs)("div", {
   "data-testid": f,
   className: (0, n.P)("flex min-h-14 w-full items-start gap-3 px-4 py-1.5 text-sm max-md:flex-wrap md:items-center md:gap-4", s[e].root, p && "pr-2.5", c && (0, n.P)("rounded-lg border", s[e].border), h && "cursor-pointer", b),
   onClick: h,
   children: [(0, t.jsxs)("div", {
    className: (0, n.P)("max-md:contents md:flex md:min-w-0 md:flex-1 md:flex-wrap md:items-center md:gap-3", "center" === l && "md:justify-center"),
    children: [(0, t.jsxs)("div", {
     className: "flex min-w-0 items-start gap-2 max-md:flex-1 max-md:py-1.5 md:items-center",
     children: [d ? (0, t.jsx)("span", {
      "aria-hidden": "true",
      className: "flex size-5 shrink-0 items-center justify-center [--icon-size:20px]",
      children: d
     }) : null, (0, t.jsxs)("div", {
      className: "min-w-0",
      children: [u ? (0, t.jsx)("span", {
       className: "mr-2 font-semibold",
       children: u
      }) : null, g]
     })]
    }), m ? (0, t.jsx)("div", {
     className: (0, n.P)("flex shrink-0 gap-2 max-md:order-last max-md:grid max-md:w-full max-md:auto-cols-fr max-md:grid-flow-col max-md:pb-1.5", p && "max-md:pr-1.5"),
     children: m.map((i, a) => (0, t.jsx)(r.T, {
      variant: "secondary",
      className: (0, n.P)(s[e].action, "text-inherit disabled:!text-inherit max-md:justify-center"),
      "data-testid": `${f}-${i.testid??`action${a+1}`}`,
      onClick: i.onClick,
      iconEnd: i.iconEnd,
      loading: i.loading,
      disabled: i.disabled,
      children: i.label
     }, a))
    }) : null]
   }), p ? (0, t.jsx)(o.f, {
    variant: "tertiary",
    className: "text-inherit",
    "aria-label": "Close Banner",
    "data-testid": `${f}-close-button`,
    onClick: e => {
     e.stopPropagation(), x(!0), p(e)
    },
    children: (0, t.jsx)(i.f, {})
   }) : null]
  })
 }])
}, 139767, e => {
 "use strict";
 var t = e.i(64354);
 e.s(["f", () => t.f])
}, 7023, e => {
 "use strict";
 var t = e.i(670997);
 e.s(["f", () => t.f])
}, 481170, e => {
 "use strict";
 var t = e.i(244013);
 e.s(["f", () => t.f])
}, 41049, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(824504),
  a = e.i(437086),
  n = e.i(146524),
  r = e.i(532700);
 let o = (0, n.createContext)(null);
 e.s(["CleanUiShellGuard", 0, function({
  isCleanUiActive: e
 }) {
  let t = (0, n.useContext)(o);
  if (null === t) throw Error("CleanUiShellGuard must render inside CleanUiShellProvider");
  let i = (0, a.useRouter)();
  return (0, n.useEffect)(() => {
   t !== e && i.refresh()
  }, [t, e, i]), null
 }, "CleanUiShellProvider", 0, function({
  isCleanUiActive: e,
  children: a
 }) {
  let s = (0, i.F)(r.f);
  return (0, n.useLayoutEffect)(() => (s(e), () => s(!1)), [e, s]), (0, t.jsx)(o.Provider, {
   value: e,
   children: a
  })
 }])
}, 325118, 193613, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(453484),
  a = e.i(640757),
  n = e.i(567773),
  r = e.i(252322),
  o = e.i(569921),
  s = e.i(592116);
 e.i(167058);
 var c = e.i(475213);
 e.i(825509);
 var l = e.i(184582),
  d = e.i(39674),
  u = e.i(197384);

 function g({
  className: e,
  label: a,
  caption: n = a,
  icon: r,
  isCompact: o,
  disabled: s,
  ...c
 }) {
  return (0, t.jsx)(u.f, {
   caption: n,
   side: "bottom",
   disabled: !o && !s,
   className: "!max-w-[240px]",
   children: (0, t.jsx)(d.T, {
    className: (0, i.P)(o && "justify-center p-0", e),
    iconStart: !o && r,
    "aria-label": o ? a : void 0,
    disabled: s,
    ...c,
    children: o ? r : a
   })
  })
 }

 function m({
  state: e,
  isCompact: c,
  isLarge: d,
  onPause: u,
  onResume: p,
  onStop: h
 }) {
  let b = (0, s.r)("recording.adhoc_recording"),
   f = e === l.F.RESUMING,
   v = e === l.F.PAUSING,
   x = e === l.F.PAUSED || f,
   k = e === l.F.RECORDING || v,
   j = (0, i.P)(d && "h-10", c && (d ? "w-10" : "w-8")),
   w = b(x ? "resume_button_label_short" : "pause_button_label_short");
  return e === l.F.STARTING || e === l.F.NOT_STARTED ? (0, t.jsx)(g, {
   variant: "primary",
   className: j,
   caption: b("start_recording.disabled_reasons.recording_is_starting"),
   label: b("start_button_label"),
   icon: (0, t.jsx)(a.f, {
    size: 20
   }),
   isCompact: c,
   disabled: !0,
   loading: e === l.F.STARTING
  }) : (0, t.jsxs)("div", {
   className: "flex items-center gap-2",
   children: [(x || k) && (0, t.jsx)(g, {
    variant: "outline",
    className: j,
    label: w,
    icon: x ? (0, t.jsx)(r.f, {
     size: 20
    }) : (0, t.jsx)(n.f, {
     size: 20
    }),
    onClick: x ? p : u,
    isCompact: c,
    disabled: f || v,
    loading: f || v,
    "data-testid": x ? "recording-resume-button" : "recording-pause-button"
   }), (0, t.jsx)(g, {
    variant: "critical",
    className: j,
    label: b("stop_button_label"),
    icon: (0, t.jsx)(o.f, {
     size: 23
    }),
    onClick: h,
    isCompact: c,
    disabled: e === l.F.STOPPING || e === l.F.STOPPED,
    "data-testid": "recording-stop-button"
   })]
  })
 }
 e.s(["f", 0, g], 193613), e.s(["f", 0, function({
  isCompact: e,
  isLarge: i = !0
 }) {
  let {
   hasManualRecording: a,
   controlDisplayState: n,
   pauseRecording: r,
   resumeRecording: o,
   stopRecording: s
  } = (0, c.useRecording)();
  return a ? (0, t.jsx)(m, {
   state: n,
   isCompact: e,
   isLarge: i,
   onPause: () => r(),
   onResume: () => o(),
   onStop: () => s()
  }) : null
 }], 325118)
}, 652257, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(39674),
  a = e.i(589100),
  n = e.i(453484),
  r = e.i(197384),
  o = e.i(327617),
  s = e.i(23646),
  c = e.i(824504),
  l = e.i(437086),
  d = e.i(592116),
  u = e.i(146524),
  g = e.i(469171),
  m = e.i(931826),
  p = e.i(970738),
  h = e.i(117863),
  b = e.i(417332),
  f = e.i(270997),
  v = e.i(939587),
  x = e.i(665053),
  k = e.i(743354),
  j = e.i(734432),
  w = e.i(538627);
 e.i(231143);
 var N = e.i(711286);
 e.s(["f", 0, function({
  tooltipPosition: e = "bottom",
  compactButton: y = !1,
  isLarge: _ = !1,
  renderAction: O
 }) {
  let {
   showModal: z
  } = (0, N.i)(p.f), {
   openLimitReachedOverlay: T
  } = (0, j.f)(), {
   execWithAppBlockPromo: P
  } = (0, m.f)(), C = (0, u.useRef)(null), S = (0, l.usePathname)(), {
   updateTutorial: M
  } = (0, k.f)(), E = (0, c.f)(), R = (0, c.F)(x.A), {
   workspace: U
  } = (0, w.f)(), I = (0, d.r)("global-header.import_button"), F = (0, g.f)("trial_immediate_upgrade"), {
   getPrerequisites: A,
   isLoading: q
  } = (0, v.f)(), Z = U?.settings?.disable_manual_import === !0, {
   canUseDropboxImport: D,
   openDropboxChooser: L
  } = (0, f.f)(), G = D && !Z, $ = async (e, t) => {
   if (Z) return;
   let i = await A();
   i && (t?.(), await P(), await (0, h.r)({
    pathname: S,
    ...i,
    showModal: e,
    openLimitReachedOverlay: T,
    immediateUpgradeExperimentEnabled: F
   }))
  }, B = () => {
   E.get(x.A)?.key === "import" && (M("import", {
    completed: !0,
    canPrompt: !1
   }), R(null))
  }, W = () => $(z, B), H = () => $(() => L().catch(() => (0, b.f)(I("dropbox_error")))), K = (0, t.jsx)(i.T, {
   ref: C,
   variant: "outline",
   className: (0, n.P)(y && "aspect-square p-0", _ && "h-10"),
   onClick: G ? void 0 : W,
   "data-testid": "upload-button",
   "data-tutorial": "import-recording-button",
   "aria-label": I("clean_label"),
   iconStart: !y && (0, t.jsx)(s.f, {
    size: 20
   }),
   disabled: q || Z,
   children: y ? (0, t.jsx)(s.f, {
    size: _ ? 24 : 20,
    className: "shrink-0"
   }) : (0, t.jsx)("span", {
    className: "text-sm font-semibold",
    children: I("clean_label")
   })
  });
  return (0, t.jsx)(t.Fragment, {
   children: O ? O({
    label: I("clean_label"),
    disabled: q || Z,
    disabledReason: Z ? I("manual_import_disabled_tooltip") : void 0,
    onImport: W,
    sourceMenu: G ? {
     label: I("source_dropbox"),
     browseLabel: I("clean_label"),
     onSelect: H
    } : void 0
   }) : (0, t.jsx)(r.f, {
    caption: Z ? I("manual_import_disabled_tooltip") : I("clean_tooltip"),
    side: e,
    className: "!max-w-[240px]",
    children: (0, t.jsx)("div", {
     className: (0, n.P)(_ ? "h-10" : "h-8", y ? _ ? "w-10" : "w-8" : "w-fit"),
     children: G ? (0, t.jsx)(a.f, {
      trigger: K,
      align: "end",
      className: "w-52",
      items: [{
       label: I("clean_label"),
       icon: (0, t.jsx)(o.f, {
        size: 20
       }),
       onSelect: W,
       "data-testid": "import-source-browse"
      }, {
       label: I("source_dropbox"),
       icon: (0, t.jsx)(o.f, {
        size: 20
       }),
       onSelect: H,
       "data-testid": "import-source-dropbox"
      }]
     }) : K
    })
   })
  })
 }])
}, 278736, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(453484),
  a = e.i(197384),
  n = e.i(481170),
  r = e.i(472293),
  o = e.i(215435),
  s = e.i(899824),
  c = e.i(592116),
  l = e.i(931826),
  d = e.i(360308);
 e.i(167058);
 var u = e.i(475213);
 e.i(825509);
 var g = e.i(184582),
  m = e.i(223307),
  p = e.i(998028),
  h = e.i(381401),
  b = e.i(812380),
  f = e.i(325118),
  v = e.i(193613),
  x = e.i(906533);
 e.s(["f", 0, function({
  isCompact: e = !1,
  isLarge: k = !1,
  renderAction: j
 }) {
  let w = (0, c.r)("recording.adhoc_recording"),
   N = (0, c.r)("clean-global-header"),
   y = (0, x.f)(),
   _ = (0, c.r)("common"),
   {
    recorderState: O = g.F.NOT_STARTED,
    isReady: z,
    suggestedRecordStartParams: T,
    canStart: P,
    cannotStartReason: C,
    hasManualRecording: S,
    startRecording: M
   } = (0, u.useRecording)({
    isEntryPoint: !0
   }),
   {
    isManualRecordingBlocked: E,
    requestRecordingConfirmation: R
   } = (0, p.f)(),
   {
    execWithAppBlockPromo: U
   } = (0, l.f)(),
   I = (0, m.f)(),
   F = O === g.F.STARTING,
   A = !F && O !== g.F.NOT_STARTED,
   q = A && S,
   Z = F || A || E || !P,
   D = E ? w("manual_recording_disabled_tooltip") : P || F || q ? void 0 : C,
   L = async () => {
    if (Z || !await R()) return;
    let e = T.type ?? g.I.GLOBAL,
     t = (0, b.f)(T.groupId),
     i = {
      ...T,
      ignoreEvent: !0
     };
    if ((0, s.z)((0, o.VY)({
      Screen: e === g.I.GLOBAL ? "homeFeed" : "group",
      UIInteractionType: "primaryActivate",
      UIElementID: "adhocCalendarNewRecordingButton"
     })), e === g.I.CHANNEL && !await (0, h.f)({
      title: w("record_in_channel_confirm.title"),
      message: w("record_in_channel_confirm.message"),
      confirmText: _("button.ok"),
      cancelText: _("button.cancel"),
      isDismissible: !0
     })) return;
    if (await U(), e === g.I.CHANNEL && t) {
     let e = !1;
     try {
      let i = await (0, r.B9)({
       query: {
        group_id: t
       }
      });
      e = !!i.data?.group?.can_post
     } catch {}
     if (!e) return void M(i)
    }
    let {
     pickerOpened: a
    } = await I({
     id: t,
     type: e
    });
    a || M(i)
   }, G = q ? k || j ? (0, t.jsx)(f.f, {
    isCompact: e,
    isLarge: k
   }) : (0, t.jsx)(d.f, {
    isCompact: e,
    controlRadiusClassName: "rounded-clean"
   }) : null, $ = N("recordLocally");
  return j ? j({
   label: $,
   tooltip: y,
   disabled: Z,
   disabledReason: D,
   loading: F,
   ready: z,
   onSelect: L,
   activeControls: G
  }) : G ?? (0, t.jsx)(a.f, {
   caption: y,
   side: "bottom",
   className: "!max-w-[240px]",
   disabled: e || Z,
   children: (0, t.jsx)(v.f, {
    caption: D ?? y,
    label: $,
    icon: (0, t.jsx)(n.f, {
     size: e && k ? 24 : 20
    }),
    variant: "primary",
    className: (0, i.P)(k && "h-10", e && (k ? "w-10" : "w-8")),
    isCompact: e,
    disabled: Z,
    loading: F,
    onClick: L,
    "data-testid": "recording-start-button",
    "data-tutorial": "recording-v2-start-recording-button"
   })
  })
 }])
}, 976638, 954653, 512398, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(39674),
  a = e.i(453484),
  n = e.i(197384),
  r = e.i(7023),
  o = e.i(633043);
 e.s(["f", () => o.f], 954653);
 var o = o,
  s = e.i(215435),
  c = e.i(899824),
  l = e.i(592116),
  d = e.i(931826),
  u = e.i(316057),
  g = e.i(379022),
  m = e.i(475999),
  p = e.i(491969),
  h = e.i(832531),
  b = e.i(146524),
  f = e.i(47685),
  v = e.i(833581),
  x = e.i(469171),
  k = e.i(610387),
  j = e.i(376217),
  w = e.i(437086),
  N = e.i(965296),
  y = e.i(909112),
  _ = e.i(836456),
  O = e.i(953470);

 function z() {
  return (0, O.h)(e => e.location.pathname, null)
 }
 var T = e.i(945530),
  P = e.i(142248),
  C = e.i(385604),
  S = e.i(534992),
  M = e.i(717579),
  E = e.i(711286),
  R = e.i(847740),
  U = e.i(696511);

 function I() {
  let e, t, i, a, {
    data: n
   } = (0, h.f)((0, S.G)()),
   r = (e = (0, w.useRouter)(), t = (0, j.d)(), i = (0, x.f)(_.s), a = (0, b.useRef)(null), (0, b.useCallback)(async n => {
    if (a.current === n) return;
    a.current = n;
    let r = z(),
     o = (0, y.g)(n, {}, i);
    try {
     await t.fetchQuery({
      ...o,
      retry: (e, t) => z() === r && t instanceof y.b && e < 5,
      retryDelay: N.d
     }).catch(() => t.removeQueries({
      queryKey: o.queryKey,
      exact: !0
     })), z() === r && e.push(`/u/${n}?view=transcript`)
    } finally {
     a.current = null
    }
   }, [t, e, i])),
   o = (0, T.f)(),
   l = (0, C.f)(),
   d = (0, x.g)("meetings_tab_ui_zoom", "treatment"),
   u = (n?.user?.synced_accounts ?? []).some(e => e.source === R.Y.ZOOM && e.permission?.includes(f.f.MEETING));
  return {
   pathname: o,
   needsZoomConnect: e => d && !!n && !u && (0, U.f)(e),
   start: function(e, t, i) {
    if (!n || l.isPending) return !1;
    let a = e.trim(),
     d = /^https?:\/\//i.test(a) ? a : `https://${a}`;
    return (0, c.z)((0, s.or)({
     UIElementID: s.vw.topBarButton
    })), l.mutate({
     user_id: n.user.id,
     conf_url: d,
     ..."channel" === o.type && {
      channel_id: o.id
     }
    }, {
     onSuccess: e => {
      i?.(), r(e.speech_otid)
     },
     onError: e => t(e.message)
    }), !0
   },
   isPending: l.isPending
  }
 }

 function F({
  modalKey: e = P.W,
  initialUrl: a = "",
  initialError: n = "",
  onUrlChange: r
 }) {
  let {
   hideModal: o
  } = (0, E.i)(e), [d, h] = (0, b.useState)(n), [f, x] = (0, b.useState)(a), {
   pathname: j,
   needsZoomConnect: w,
   start: N,
   isPending: y
  } = I(), _ = (0, l.r)("clean-add-to-meeting"), O = (0, l.r)("premeeting.record_live_meeting"), z = (0, l.r)("recording.adhoc_recording.record_in_channel_confirm"), T = (0, l.r)("common"), {
   openZoomAuthorizationPage: C
  } = (0, k.f)(), S = w(f);
  (0, b.useEffect)(() => {
   S && (0, c.z)((0, s.iR)({
    Screen: "topBarPasteUrl",
    ThirdPartyService: "zoom",
    ThirdPartyServiceCategory: "videoMeeting"
   }))
  }, [S]);
  let R = S && (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)("button", {
     type: "button",
     onClick: () => {
      (0, c.z)((0, s.Cm)({
       Screen: "topBarPasteUrl",
       ThirdPartyService: "zoom",
       ThirdPartyServiceCategory: "videoMeeting",
       ThirdPartyServiceOperation: "connect"
      })), C().catch(() => {
       (0, u.a)((0, t.jsx)(p.F, {
        description: O("connect_zoom_error")
       }))
      })
     },
     className: "underline",
     children: O("connect_zoom")
    }), " ", O("connect_zoom_message", {
     notetaker: v.$
    })]
   }),
   U = f.length > 0 && !S && !y && !d;

  function A() {
   U && N(f, h, o)
  }
  let q = "channel" === j.type;
  return (0, t.jsx)(M.f, {
   "data-testid": "clean-add-to-meeting",
   size: "cleanSm",
   title: q ? z("title") : _("title"),
   closeTooltip: T("button.close"),
   onOpenChange: () => !y && o(),
   Footer: (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)(i.T, {
     variant: "outline",
     onClick: () => o(),
     disabled: y,
     "data-testid": "clean-add-to-meeting-cancel-button",
     children: T("button.cancel")
    }), (0, t.jsx)(i.T, {
     variant: "primary",
     onClick: A,
     disabled: !U,
     "data-testid": "clean-add-to-meeting-start-button",
     "data-tutorial": q ? void 0 : "start-recording-from-paste-link",
     children: q ? T("button.start") : _("start_recording")
    })]
   }),
   children: (0, t.jsxs)(m.d, {
    className: q ? "clean-scrollbar" : "clean-scrollbar flex flex-col gap-5",
    "data-tutorial": "recording-paste-link-input",
    children: [(0, t.jsx)("p", {
     className: "text-sm text-clean-popover-foreground",
     children: q ? z("message") : _("description")
    }), (0, t.jsx)(g.u, {
     autoFocus: !0,
     label: q ? void 0 : _("url_label"),
     className: q ? "mt-3" : void 0,
     placeholder: _("url_placeholder"),
     value: f,
     onChange: e => {
      x(e.currentTarget.value), r?.(e.currentTarget.value), d && h("")
     },
     onKeyDown: e => {
      "Enter" === e.key && A()
     },
     disabled: y,
     helperText: R,
     error: d && _("error_message", {
      error: d
     })
    }, q ? "channel" : "global")]
   })
  })
 }
 e.s(["m", 0, F, "u", 0, I], 512398);
 var A = e.i(516772);
 e.s(["f", 0, function({
  isCompact: e = !1,
  isLarge: u = !1,
  withModal: g = !0,
  disabled: m = !1,
  renderAction: p
 }) {
  let {
   isActive: h,
   showModal: b
  } = (0, E.i)(P.W), {
   execWithAppBlockPromo: f
  } = (0, d.f)(), v = (0, l.r)("clean-global-header.send_notetaker_button"), {
   screen: x
  } = (0, A.f)(), k = u ? r.f : o.f;
  async function j() {
   await f(), b(), (0, c.z)((0, s.VY)({
    Screen: x,
    UIElementID: s.vw.PasteUrlAttempt
   }))
  }
  return (0, t.jsxs)(t.Fragment, {
   children: [p ? p({
    label: v("label"),
    onSelect: j
   }) : (0, t.jsx)(n.f, {
    caption: v("tooltip"),
    side: "bottom",
    className: "!max-w-[240px]",
    children: (0, t.jsx)("div", {
     className: (0, a.P)(u ? "h-10" : "h-8", e ? u ? "w-10" : "w-8" : "w-fit"),
     children: (0, t.jsx)(i.T, {
      variant: "outline",
      className: (0, a.P)(e && "aspect-square p-0", u && "h-10"),
      "data-testid": "url-button",
      "data-tutorial": "open-recording-paste-url-button",
      "aria-label": v("label"),
      onClick: j,
      disabled: m,
      iconStart: !e && (0, t.jsx)(k, {
       size: 20
      }),
      children: e ? (0, t.jsx)(k, {
       size: u ? 24 : 20,
       className: "shrink-0"
      }) : (0, t.jsx)("span", {
       className: "text-sm font-semibold",
       children: v("label")
      })
     })
    })
   }), g && h && (0, t.jsx)(F, {
    modalKey: P.W
   })]
  })
 }], 976638)
}, 968815, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(208283),
  a = e.i(899824),
  n = e.i(437086),
  r = e.i(146524),
  o = e.i(953470);
 let s = {
  stack: [],
  index: -1,
  pathname: null,
  pending: null,
  fellBack: !1
 };
 e.s(["s", 0, function({
  ariaLabel: e,
  fallbackHref: r
 }) {
  let c = (0, n.useRouter)();
  return (0, t.jsx)("button", {
   type: "button",
   "aria-label": e,
   className: "flex size-8 shrink-0 items-center justify-center rounded-md hover:bg-clean-interaction-hover focus-visible:outline-clean-ring",
   onClick: () => {
    if ((0, a.z)("General_ButtonAction", {
      UIElementID: "headerBack"
     }), s.index > 0 || !s.fellBack && (0, o.h)(e => e.history.length > 1 && e.document.referrer.startsWith(e.location.origin), !1)) {
     s.index > 0 && (s.index -= 1), c.back();
     return
    }
    s.pending = {
     kind: "fallback",
     pathname: r
    }, c.push(r)
   },
   children: (0, t.jsx)(i.f, {
    size: 20
   })
  })
 }, "R", 0, function(e) {
  let t = (0, r.useRef)(null);
  (0, r.useEffect)(() => (0, o.h)(e => {
   let t = () => {
    let t = e.location.pathname;
    if (t === s.pathname) {
     s.stack[s.index] !== t && (s.index += 1);
     return
    }
    s.pending = {
     kind: "traversal",
     pathname: t
    }
   };
   return e.addEventListener("popstate", t), () => e.removeEventListener("popstate", t)
  }, () => void 0), []), (0, r.useEffect)(() => {
   if (null === t.current) s.stack[s.index] !== e && (s.stack = [e], s.index = 0);
   else if (t.current !== e) {
    let {
     pending: t
    } = s;
    if (t?.kind === "traversal" && t.pathname === e) {
     if (s.stack[s.index] !== e) {
      let t = s.index > 0 ? s.stack.lastIndexOf(e, s.index - 1) : -1,
       i = s.stack.indexOf(e, s.index + 1);
      t >= 0 ? s.index = t : i >= 0 ? s.index = i : (s.stack = [e], s.index = 0)
     }
    } else t?.kind === "fallback" && t.pathname === e ? (s.stack = [e], s.index = 0, s.fellBack = !0) : (s.stack = s.stack.slice(0, s.index + 1), s.stack.push(e), s.index += 1);
    s.pending = null
   }
   s.pathname = e, t.current = e
  }, [e])
 }])
}, 906533, e => {
 "use strict";
 var t = e.i(706816),
  i = e.i(592116);
 e.s(["f", 0, function() {
  let {
   isDesktop: e
  } = (0, t.z)();
  return (0, i.r)("clean-global-header")(e ? "recordDesktopTooltip" : "recordTooltip")
 }])
}, 287421, e => {
 "use strict";
 var t = e.i(833581);
 let i = new Set(["Host is not present to request recording permission", "Host denied recording access", "Otter timed out requesting recording access", "Host disabled recording for this meeting", "Otter is unable to request recording of meeting", "Otter is unable to start recording", "Host revoked recording access, transcription stopped", "Zoom Webinar does not support host recording consent", "Otter is waiting for host to join and approve recording request", "Meeting host is not present to grant recording permission to Notetaker", "Meeting host denied Notetaker recording access", "Notetaker timed out requesting permission to record from meeting host", "Meeting host disabled recording for this meeting", "Notetaker couldn't request recording permission", "Notetaker couldn't start recording", "Transcription stopped because meeting host revoked recording permission", "Webinar recording consent not supported", "Notetaker waiting for meeting host to join and grant recording permission"]),
  a = new Set(["Your Zoom account admin blocked Otter from joining", "Otter ran into issues joining your meeting", "VA could not load the google meet page", "Join URL requires user to sign into conferencing app", "Otter was unable to connect to your meeting", "Otter timed out waiting for the host to admit it", "Otter timed out waiting for the host to start the meeting", "URL is an unsupported conferencing link", "Conferencing URL link missing", "Otter left due to max transcription time limit", "Otter failed while transcribing meeting", "Otter was unable to join your meeting", "Otter was unable to launch Microsoft Teams", "Zoom restarted while joining your meeting", "Otter failed to stream meeting audio, retrying", "Otter is unable to customize your Otter participant", "Otter is unable to listen to your meeting audio", "Your meeting ID is Invalid", "Otter was removed by the host before joining the meeting", "Host ended meeting before Otter was able to join", "Conferencing link requires a valid password or a signed in user to join this meeting", "Conferencing App restarted while joining your meeting", "Google Meet restarted", "Meeting is set in the future", "Meeting Id is missing", "Passcode is missing", "Passcode is invalid", "Unable to enter meeting ID to join", "Unable to enter passcode to join", "Otter missed the transcription window of your meeting", "Otter was redirected to register prior to joining", "Otter was removed by the host", "Otter left your meeting pre-maturely, we are investigating", "Otter.ai was unable to join the meeting", "Otter.ai was unable to join the meeting as a guest", "Webex restarted", "Microsoft Teams restarted", "Conferencing App restarted while joining your meeting", "Otter encountered an issue with your meeting invitation", "Unable to transcribe meeting, computer audio disabled", "Otter is unable to enter your email to join", "Otter re-enabled audio", "Otter is prevented from joining your meeting at the moment", "Meeting geo location rules prevented Otter from joining", "Unable to sign into conferencing system and join meeting", "Otter was unable to launch Zoom", "Otter was unable to authenticate Zoom user", "Otter is unable communicate with Zoom", "Otter is unable to join because meeting is at capacity", "Otter lost its connection to the meeting", "Otter timed out waiting for client to start transcription", "Unable to join. Meeting reached maximum attendee capacity", "Otter failed to launch Zoom", "Personal Zoom meeting link provided", "Otter was unable to share transcription link with participants", "Conferencing system reported this meeting does not exist", "Otter was unable to launch Webex", "Otter temporarily unavailable to record Webex meeting", "Otter detected silence and sent a headsup message before leaving", "Otter detected speech after sending a headsup message", `This ${t.$} platform does not support Webex`, "Meeting or Webinar has not been started", "Otter encountered an internal Zoom error", "Otter is unable to register with the same email as the host", "Otter detected that the meeting vanity ID does not exist", "Audio is being captured despite interruption in transcription", "Otter is ineligible for launching Zoom", "Teams live event does not support on-demand viewing", "Notetaker access blocked by Zoom admin", "Notetaker encountered issues joining meeting", "VA could not load the google meet page", "Join URL requires user to sign into conferencing app", "Notetaker couldn't join meeting", "Timed out waiting for host to admit Notetaker", "Timed out waiting for host to join and start the meeting", "URL is an unsupported conferencing link", "Conferencing URL link missing", "Recording stopped because maximum time limit reached", "Transcription error occurred", "Notetaker couldn't join meeting", "Notetaker couldn't join because Microsoft Teams not responding", "Encountered issue with Zoom, Notetaker attempting to rejoin the meeting", "Audio connection lost, Notetaker is trying to reconnect", "Couldn't update Notetaker name", "Notetaker couldn't access meeting audio", "Notetaker couldn't join because of the meeting ID was invalid", "Notetaker removed by meeting host", "Meeting ended before Notetaker could join", "Notetaker couldn't join because meeting requires a password", "Encountered issue with conferencing app, Notetaker attempting to rejoin meeting", "Encountered issues with Google Meet, Notetaker attempting to rejoin the meeting", "Meeting is set in the future", "Meeting Id is missing", "Passcode is missing", "Passcode is invalid", "Unable to enter meeting ID to join", "Unable to enter passcode to join", "Notetaker couldn't join meeting", "Notetaker couldn't join because this meeting URL requires registration", "Notetaker removed by meeting host", "Meeting ended unexpectedly, we're investigating", "Notetaker unable to join meeting", "Notetaker unable to join meeting as a guest", "Encountered issues with Webex, Notetaker attempting to rejoin the meeting", "Encountered issues with Microsoft Teams Meet, Notetaker attempting to rejoin the meeting", "Encountered issues joining meeting, Notetaker attempting to rejoin", "Notetaker couldn't join because of an issue with the meeting invitation", "Notetaker couldn't transcribe because computer audio is disabled", "Notetaker couldn't join because the conferencing app required participant to enter an email", "Disruption in audio, Notetaker reconnecting to audio", "Notetaker couldn't join because security verification required", "Notetaker couldn't join due to location restrictions", "Unable to sign into conferencing system and join meeting", "Notetaker couldn't join", "Notetaker couldn't join because Otter couldn't authenticate in to Zoom", "Notetaker couldn't join because Otter couldn't connect to Zoom", "Notetaker couldn't join because meeting is full", "Meeting connection lost, Notetaker attempting to rejoin", "Timed out waiting for Zoom to start", "Unable to join. Meeting reached maximum attendee capacity", "Notetaker unable to join", "Personal Zoom meeting link provided", "Notetaker couldn't share transcription link with meeting participants", "Notetaker couldn't join because the conferencing app could not find this meeting", "Otter was unable to launch Webex", "Notetaker couldn't join because Webex recording temporarily unavailable", "Silence detected, Notetaker sent warning before leaving", "Notetaker detected speech after a period of silence", "Notetaker couldn't join", "Meeting or Webinar has not been started", "Notetaker couldn't join due to an error with Zoom", "Notetaker couldn't register due to using the same email as the meeting host", "Notetaker couldn't join because meeting vanity ID not found", "Transcription interruption, audio still recording", "Notetaker couldn't join due to an error with Zoom", "Teams live event does not support on-demand viewing", "Error occurred while starting transcription", "Notetaker couldn't join panelist link, use attendee link instead", "Error occurred while saving audio recording", "Notetaker ran into a problem. Try recording from the Otter app", "Notetaker couldn't join because you didn't join the meeting", "Notetaker couldn't join because your Zoom authorization is invalid"]),
  n = new Set(["Otter transcribed your meeting successfully", "Otter joined your meeting", "Meeting ended and transcribed successfully", "Otter left the meeting as per your request", "Meeting ended for unknown_reasons, recorded successfully", "Meeting ended due to silence, recorded successfully", "Otter left due to your plan's transcription length time limit", "Otter shared the transcription link to your meeting participants", "Otter posted live summary notes to your meeting participants", "Otter is generating a live summary to be shared soon", "Host accepted recording access", "Otter will join your scheduled meeting", "Otter joined to take notes without recording audio", "Otter is still working on joining the meeting", "Otter acquired recording permissions", "Meeting transcribed successfully", "Notetaker successfully joined meeting", "Meeting ended, recorded successfully", "Notetaker left meeting at request of a participant", "Meeting ended unexpectedly, transcript saved", "Meeting ended when all other participants left the meeting, transcript saved", "Recording stopped because plan limit reached", "Notetaker shared transcription link with participants", "Notetaker shared live summary with participants", "Generating live summary to Notetaker to share", "Meeting host granted Notetaker permission to record", "Notetaker will join this scheduled meeting", "Notetaker took notes without recording audio", "Notetaker is still working on joining the meeting", "Notetaker received permission to record from the meeting host", "Notetaker left the meeting because you left"]);
 e.s(["D", 0, "https://help.otter.ai/hc/en-us/articles/14149727495831", "I", 0, "https://help.otter.ai/hc/en-us/articles/19504911385495-Zoom-requirements-for-OtterPilot#h_01HH0KX3HFZQ26JGWJKVF1P59P:~:text=Allow%20OtterPilot%20to%20record%20(host%20instructions)", "s", 0, (e, t) => "Join URL requires user to sign into conferencing app" === e ? "https://help.otter.ai/hc/en-us/articles/14149727495831-Troubleshooting-Notetaker#join-url-requires-user-to-sign-into-conferencing-app" : t, "Z", 0, a, "x", 0, n, "q", 0, i])
}]);

//# sourceMappingURL=112o248zqhc9h.js.map