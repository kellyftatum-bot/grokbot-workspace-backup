(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 354736, e => {
 "use strict";
 var t = e.i(706816),
  r = e.i(756139),
  i = e.i(304123);
 e.s(["f", 0, function(e = {}) {
  let {
   isDesktop: n
  } = (0, t.z)(), a = (0, i.I)(n);
  return {
   chipSizeClass: (0, r.D)({
    isDesktop: n,
    isDesktopTabs: a
   }),
   buttonSurfaceClass: (0, r.Y)({
    isDesktop: n,
    isDesktopTabs: a,
    softNeutralVariant: e.softNeutralVariant ?? !1
   })
  }
 }])
}, 756139, e => {
 "use strict";
 let t = "!rounded-lg",
  r = `bg-button-soft-neutral-bg border-none hover:bg-button-soft-neutral-bg-hover ${t}`,
  i = `!h-10 !w-10 ${t}`;
 e.s(["n", 0, i, "j", 0, "h-10", "L", 0, t, "Y", 0, function({
  isDesktop: e,
  isDesktopTabs: i,
  softNeutralVariant: n = !1
 }) {
  if (e) return i ? n ? t : r : n ? "!bg-default border-none shadow-sm hover:!bg-default-hover" : "bg-default border-none shadow-sm hover:bg-default-hover"
 }, "D", 0, function({
  isDesktop: e,
  isDesktopTabs: t
 }) {
  if (e) return t ? i : "!h-8 !w-8"
 }])
}, 608632, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(190673),
  i = e.i(146524),
  n = e.i(453484),
  a = e.i(516012),
  s = e.i(962482);
 let o = r.F,
  l = r.d,
  u = r.g,
  c = (0, i.forwardRef)((e, i) => {
   let {
    className: s,
    "data-testid": o = "clean-popover-content",
    ...l
   } = e;
   return (0, t.jsx)(r.c, {
    ref: i,
    className: (0, n.P)(a.T, s),
    "data-testid": (0, a.o)(o),
    ...l
   })
  });
 e.s(["G", 0, u, "l", 0, c, "F", 0, e => (0, t.jsx)(r.z, {
  ...(0, s.M)(),
  ...e
 }), "K", 0, o, "h", 0, l])
}, 335387, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524),
  i = e.i(119836),
  n = e.i(353589),
  a = e.i(742598),
  s = e.i(428118),
  o = e.i(275514),
  l = e.i(760593),
  u = e.i(179086),
  c = "Switch",
  [d, f] = (0, a.c)(c),
  [g, h] = d(c),
  p = r.forwardRef((e, a) => {
   let {
    __scopeSwitch: o,
    name: l,
    checked: d,
    defaultChecked: f,
    required: h,
    disabled: p,
    value: m = "on",
    onCheckedChange: v,
    form: y,
    ..._
   } = e, [w, j] = r.useState(null), C = (0, n.j)(a, e => j(e)), S = r.useRef(!1), k = !w || y || !!w.closest("form"), [E, N] = (0, s.f)({
    prop: d,
    defaultProp: f ?? !1,
    onChange: v,
    caller: c
   });
   return (0, t.jsxs)(g, {
    scope: o,
    checked: E,
    disabled: p,
    children: [(0, t.jsx)(u.V.button, {
     type: "button",
     role: "switch",
     "aria-checked": E,
     "aria-required": h,
     "data-state": x(E),
     "data-disabled": p ? "" : void 0,
     disabled: p,
     value: m,
     ..._,
     ref: C,
     onClick: (0, i.f)(e.onClick, e => {
      N(e => !e), k && (S.current = e.isPropagationStopped(), S.current || e.stopPropagation())
     })
    }), k && (0, t.jsx)(b, {
     control: w,
     bubbles: !S.current,
     name: l,
     value: m,
     checked: E,
     required: h,
     disabled: p,
     form: y,
     style: {
      transform: "translateX(-100%)"
     }
    })]
   })
  });
 p.displayName = c;
 var m = "SwitchThumb",
  v = r.forwardRef((e, r) => {
   let {
    __scopeSwitch: i,
    ...n
   } = e, a = h(m, i);
   return (0, t.jsx)(u.V.span, {
    "data-state": x(a.checked),
    "data-disabled": a.disabled ? "" : void 0,
    ...n,
    ref: r
   })
  });
 v.displayName = m;
 var b = r.forwardRef(({
  __scopeSwitch: e,
  control: i,
  checked: a,
  bubbles: s = !0,
  ...u
 }, c) => {
  let d = r.useRef(null),
   f = (0, n.j)(d, c),
   g = (0, o.f)(a),
   h = (0, l.f)(i);
  return r.useEffect(() => {
   let e = d.current;
   if (!e) return;
   let t = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "checked").set;
   if (g !== a && t) {
    let r = new Event("click", {
     bubbles: s
    });
    t.call(e, a), e.dispatchEvent(r)
   }
  }, [g, a, s]), (0, t.jsx)("input", {
   type: "checkbox",
   "aria-hidden": !0,
   defaultChecked: a,
   ...u,
   tabIndex: -1,
   ref: f,
   style: {
    ...u.style,
    ...h,
    position: "absolute",
    pointerEvents: "none",
    opacity: 0,
    margin: 0
   }
  })
 });

 function x(e) {
  return e ? "checked" : "unchecked"
 }
 b.displayName = "SwitchBubbleInput";
 var y = e.i(453484),
  _ = e.i(353660),
  w = e.i(684373);
 let j = (0, y.s)(w.f, (0, y.F)({
   base: ["relative", "rounded-full", "transition-colors", "duration-100"],
   variants: {
    variant: {
     default: ["text-on-primary", "w-9", "h-5", "bg-content-muted", "data-[state=checked]:bg-state-selected", "disabled:!bg-palette-gray-300"],
     clean: ["group/switch", "shrink-0", "text-clean-accent-foreground", "w-8", "h-[18px]", "bg-clean-control", "enabled:hover:[background-image:linear-gradient(var(--clean-interaction-hover),var(--clean-interaction-hover))]", "data-[state=checked]:bg-clean-accent", "disabled:cursor-not-allowed", "disabled:opacity-50"]
    }
   },
   defaultVariants: {
    variant: "default"
   }
  })),
  C = (0, y.F)({
   base: ["block", "w-4", "rounded-full", "bg-current", "will-change-transform", "translate-x-0.5", "transition-transform", "duration-100"],
   variants: {
    variant: {
     default: ["h-4", "data-[state=checked]:translate-x-[18px]"],
     clean: ["size-3.5", "shadow-[0_1px_2px_rgba(0,0,0,0.05)]", "transition-[transform,width,margin]", "data-[state=checked]:translate-x-4", "group-[:enabled:hover]/switch:w-[18px]", "data-[state=checked]:group-[:enabled:hover]/switch:-ml-1"]
    }
   },
   defaultVariants: {
    variant: "default"
   }
  }),
  S = (0, r.forwardRef)((e, r) => {
   let {
    className: i,
    variant: n,
    thumbProps: a = {},
    onFocus: s,
    onBlur: o,
    "data-testid": l = "switch",
    ...u
   } = e, {
    className: c,
    ...d
   } = a;
   return (0, t.jsx)(p, {
    ref: r,
    className: j({
     variant: n,
     className: i
    }),
    "data-testid": l,
    ...(0, _.f)({
     onFocus: s,
     onBlur: o
    }),
    ...u,
    children: (0, t.jsx)(v, {
     className: C({
      variant: n,
      className: c
     }),
     "data-testid": `${l}-thumb`,
     ...d
    })
   })
  });
 e.s(["f", 0, S], 335387)
}, 113327, e => {
 "use strict";
 var t = e.i(119464);
 e.s(["f", () => t.f])
}, 675685, e => {
 "use strict";
 var t = e.i(940831);
 e.s(["f", () => t.f])
}, 530506, e => {
 "use strict";
 var t = e.i(15472);
 e.s(["f", () => t.f])
}, 399550, e => {
 "use strict";
 var t = e.i(413800);
 e.s(["f", () => t.f])
}, 929466, e => {
 "use strict";
 var t = e.i(894727);
 e.s(["f", () => t.f])
}, 79852, e => {
 "use strict";
 var t = e.i(224604);
 e.s(["f", () => t.f])
}, 514510, e => {
 "use strict";
 var t = e.i(503734);
 e.s(["f", () => t.f])
}, 979169, e => {
 "use strict";
 var t = e.i(466750);
 e.s(["f", () => t.f])
}, 650155, e => {
 "use strict";
 var t = e.i(163417);
 e.s(["f", () => t.f])
}, 75192, e => {
 "use strict";
 var t = e.i(284913);
 e.s(["f", () => t.f])
}, 940730, e => {
 "use strict";
 var t = e.i(590652);
 e.s(["f", () => t.f])
}, 640757, e => {
 "use strict";
 var t = e.i(527195);
 e.s(["f", () => t.f])
}, 215919, e => {
 "use strict";
 var t = e.i(125883);
 e.s(["f", () => t.f])
}, 705249, e => {
 "use strict";
 var t = e.i(170206);
 e.s(["f", () => t.f])
}, 397942, e => {
 "use strict";
 var t = e.i(252705);
 e.s(["f", () => t.f])
}, 286132, e => {
 "use strict";
 var t = e.i(555775);
 e.s(["f", () => t.f])
}, 595427, e => {
 "use strict";
 var t = e.i(155252);
 e.s(["f", () => t.f])
}, 129131, e => {
 "use strict";
 var t = e.i(462838);
 e.s(["f", () => t.f])
}, 592755, e => {
 "use strict";
 var t = e.i(727120);
 e.s(["f", () => t.f])
}, 841510, e => {
 "use strict";
 var t = e.i(568367);
 e.s(["f", () => t.f])
}, 47685, e => {
 "use strict";
 e.s(["f", 0, {
  PROFILE: "profile",
  CALENDAR: "calendar",
  CONTACTS: "contacts",
  CHAT: "chat",
  USER: "user",
  MEETING: "meeting",
  RECORDING: "recording",
  USER_PROFILE: "user_profile",
  WEBINAR_TOKEN: "webinar_token",
  MEETING_TOKEN: "meeting_token"
 }])
}, 770926, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(450232);

 function i({
  user: e,
  service: t,
  permission: r
 }) {
  return e?.synced_accounts ? e.synced_accounts.filter(e => (!t || e.source === t) && (!r || !!r.every(t => e.permission?.includes(t) ?? !1))) : []
 }
 e.s(["f", 0, function({
  service: e,
  permission: n
 } = {}) {
  let {
   user: a,
   isLoading: s,
   refetch: o
  } = (0, r.f)(), l = (0, t.useMemo)(() => i({
   user: a,
   service: e,
   permission: n
  }), [a, e, n]), u = (0, t.useCallback)(e => {
   var t, r, i;
   return a ? (t = a, r = e, i = void 0, t.synced_accounts.filter(e => (!r || e.source === r) && (!i || !!i.every(t => e.permission?.includes(t) ?? !1)))) : []
  }, [a]), c = async () => {
   let {
    user: t
   } = await o();
   if (!t) return {
    accounts: [],
    hasSyncedAccounts: !1
   };
   let r = i({
    user: t,
    service: e,
    permission: n
   });
   return {
    accounts: r,
    hasSyncedAccounts: r.length > 0
   }
  };
  return {
   isLoading: s,
   accounts: l,
   hasSyncedAccounts: l.length > 0,
   getSyncedAccountsForService: u,
   refetch: c
  }
 }])
}, 396666, e => {
 "use strict";
 e.s(["f", 0, class extends Error {
  name = "MissingIntegrationConfigurationError";
  constructor(e, t) {
   super(`Missing ${e} configuration: ${t}`)
  }
 }])
}, 264695, 471119, e => {
 "use strict";
 var t = e.i(491482),
  r = e.i(376217),
  i = e.i(970932),
  n = e.i(534992),
  a = e.i(57993),
  s = e.i(472293),
  o = e.i(111241),
  l = e.i(38697);
 async function u(e, t, r) {
  if (r) {
   let e = await (0, s.O0)({
    body: t
   });
   if (!e.error) return;
   throw new c(e.error.message)
  }
  let i = new FormData;
  for (let [e, r] of Object.entries(t)) null != r && i.append(e, r.toString());
  let n = await (0, l.f)("update_agenda_settings", {
   method: "POST",
   body: i,
   queryParams: {
    userid: e.toString()
   }
  });
  if (!n.ok) throw new c("Failed to update agenda settings");
  let a = await n.json();
  if (a.status === o.y) throw new c(a.message)
 }
 class c extends Error {
  name = "UpdateAgendaSettingsApiError"
 }
 e.s(["f", 0, u], 471119);
 var d = e.i(997525);
 let f = ["update-agenda-settings"];
 e.s(["i", 0, f, "_", 0, function() {
  let e = (0, r.d)(),
   s = (0, d.I)(d.Q.CF_2026_05_22),
   {
    mutateAsync: o,
    isPending: l
   } = (0, t.f)({
    mutationKey: f,
    mutationFn: async ({
     updates: t
    }) => {
     let {
      userid: r
     } = await e.fetchQuery((0, n.G)());
     return u(r, t, s)
    },
    onSuccess: () => Promise.allSettled([e.invalidateQueries((0, n.G)()), e.invalidateQueries((0, i.f)()), e.invalidateQueries((0, a.h)())])
   });
  return {
   mutateAgendaSettings: o,
   isPending: l
  }
 }], 264695)
}, 532700, e => {
 "use strict";
 let t = (0, e.i(606214).g)(!1);
 e.s(["f", 0, t])
}, 222905, e => {
 "use strict";
 e.s(["H", 0, "enabled", "A", 0, "clean_ui_ux", "S", 0, "forced", "v", 0, "clean_ui_ux_phase_1", "W", 0, 120, "m", 0, "clean_ui_ux_override", "V", 0, "clean_ui_ux_remembered_group"])
}, 132248, 929972, e => {
 "use strict";
 e.i(532700);
 var t = e.i(888009),
  r = e.i(316057),
  i = e.i(453484),
  n = e.i(335387),
  a = e.i(491969),
  s = e.i(129131),
  o = e.i(592116),
  l = e.i(146524),
  u = e.i(953470),
  c = e.i(854208);
 e.s(["f", 0, function({
  isCohortEnabled: e,
  onCheckedChange: d,
  variant: f
 }) {
  let g = (0, o.r)("left-nav.common"),
   h = (0, o.r)("left-nav.globalMenu"),
   [p, m] = (0, l.useState)(!1),
   {
    effectiveEnabled: v,
    setOverride: b
   } = (0, c.f)({
    isCohortEnabled: e
   });
  if (!e) return null;
  let x = v ? g("cleanUiOnTooltip") : g("cleanUiOffTooltip");
  return (0, t.jsxs)("div", {
   className: (0, i.P)("flex items-center justify-between gap-3 px-1.5 py-2.5 hover:rounded-md", "clean" === f ? "hover:bg-clean-interaction-hover" : "hover:bg-default-hover"),
   children: [(0, t.jsxs)("div", {
    className: "flex gap-3 text-sm font-semibold",
    children: [(0, t.jsx)(s.f, {
     size: 20,
     "aria-hidden": !0
    }), h("cleanUi")]
   }), (0, t.jsx)(n.f, {
    variant: f,
    "data-testid": "clean-ui-ux-toggle",
    "aria-label": x,
    disabled: p,
    checked: v,
    onCheckedChange: e => {
     if (p) return;
     m(!0);
     let i = b(e ? "enabled" : "disabled", "globalMenu"),
      n = e ? g("cleanUiTurnedOnToast") : g("cleanUiTurnedOffToast");
     (0, r.a)((0, t.jsx)(a.r, {
      description: n,
      altText: n
     })), (0, u.L)(e => {
      e.setTimeout(() => {
       i.finally(() => e.location.reload())
      }, 1e3)
     }), d?.(e)
    }
   })]
  })
 }], 929972), e.s([], 132248)
}, 854208, 5864, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(215435),
  i = e.i(408491),
  n = e.i(899824),
  a = e.i(146524),
  s = e.i(36240),
  o = e.i(222905);

 function l(e) {
  return "enabled" === e || "disabled" === e ? e : null
 }

 function u({
  experimentGroup: e,
  newUsersGroup: t,
  override: r
 }) {
  let i = l(r);
  if (t === o.H || e === o.S) return {
   cohortEnabled: !1,
   effectiveEnabled: !0,
   override: i
  };
  let n = e === o.H;
  return {
   cohortEnabled: n,
   effectiveEnabled: n && (i ?? "enabled") === "enabled",
   override: i
  }
 }
 e.s(["s", 0, l, "t", 0, u], 5864);
 let c = (0, i.$)("clean-ui-experiment");
 e.s(["f", 0, function({
  isCohortEnabled: e
 }) {
  let [i, d] = (0, a.useState)(() => l((0, s.Z)(o.m))), f = (0, a.useCallback)((e, i) => ((0, n.z)((0, r.VY)({
   UIInteractionType: r.iJ.primaryActivate,
   UIElementID: r.vw.cleanUiToggle,
   SourceType: i,
   ControlEnabled: "enabled" === e
  })), (0, s.d)(o.m, e, o.W), d(e), (0, t.ZK)({
   body: {
    clean_ui: e
   },
   throwOnError: !0
  }).then(() => {}, e => c.error({
   eventName: "CleanUiChoiceSaveError",
   error: e
  }))), []);
  return {
   effectiveEnabled: u({
    experimentGroup: e ? o.H : null,
    override: i
   }).effectiveEnabled,
   override: i,
   setOverride: f
  }
 }], 854208)
}, 415243, 665702, 567773, 252322, e => {
 "use strict";
 var t = e.i(606214),
  r = e.i(824504),
  i = e.i(146524),
  n = e.i(665053);
 let a = "connect_your_calendar_v2";
 e.s(["f", 0, a], 665702);
 var s = e.i(743354),
  o = e.i(658839);
 let l = (0, t.g)(null);
 e.s(["n", 0, l, "o", 0, function(e) {
  let [t, u] = (0, r.q)(l), c = (0, r.F)(n.A), {
   updateTutorial: d
  } = (0, s.f)(), f = (0, o.p)(), g = (0, i.useRef)(null), [h, p] = (0, i.useState)(!1);
  return (0, i.useEffect)(() => {
   if (t?.stage !== "connect") return;
   if (e) {
    d("get_started_connect_calendar", {
     completed: !0
    }), c(e => e?.key === a ? null : e), u({
     stage: "tourtip"
    });
    return
   }
   g.current?.scrollIntoView({
    behavior: f ? "auto" : "smooth",
    block: "center"
   }), p(!0);
   let r = setTimeout(() => p(!1), 1500);
   return () => {
    clearTimeout(r), p(!1)
   }
  }, [t, e, f, u, c, d]), {
   highlightRef: g,
   isHighlighted: h,
   isTourtipOpen: t?.stage === "tourtip",
   dismissTourtip: () => u(null)
  }
 }], 415243);
 var u = e.i(925045);
 e.s(["f", () => u.f], 567773);
 var c = e.i(357403);
 e.s(["f", () => c.f], 252322)
}, 444285, e => {
 "use strict";
 var t = e.i(941796),
  r = e.i(437086),
  i = e.i(146524),
  n = e.i(953470);
 let a = "/desktop-new-tab";
 e.s(["e", 0, a, "F", 0, function() {
  let e = (0, r.useRouter)(),
   s = (0, r.usePathname)();
  return (0, i.useCallback)(async r => {
   if (s === a) {
    let e = (0, n.h)(e => new URL(r, e.location.origin).toString(), r),
     i = await (0, t.Y)("redirectToExistingTab", {
      url: e
     });
    if (i?.redirected) return
   }
   e.push(r)
  }, [e, s])
 }])
}, 208889, 532836, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(199607),
  i = e.i(453484),
  n = e.i(197384),
  a = e.i(75192),
  s = e.i(706816),
  o = e.i(354736),
  l = e.i(824504),
  u = e.i(592116);
 e.i(132248);
 var c = e.i(532700);
 e.i(187220);
 var d = e.i(869796),
  f = e.i(269079);

 function g({
  className: e
 }) {
  let r = (0, f.$)();
  return (0, t.jsx)("button", {
   className: e,
   onClick: r.toggle,
   "data-testid": "head-bar-nav-toggle",
   children: (0, t.jsx)(a.f, {})
  })
 }

 function h() {
  let e = (0, d.f)(),
   i = (0, u.r)("clean-left-nav")("toggle.open");
  return (0, t.jsx)(n.f, {
   caption: i,
   side: "bottom",
   delayDuration: 0,
   children: (0, t.jsx)(r.f, {
    "aria-label": i,
    variant: "tertiary",
    className: "text-button-ghost-text",
    "data-testid": "head-bar-nav-toggle",
    onClick: e.toggle,
    children: (0, t.jsx)(a.f, {
     size: 20
    })
   })
  })
 }
 e.s(["f", 0, function() {
  let e = (0, l.y)(c.f),
   {
    isDesktop: r
   } = (0, s.z)(),
   {
    buttonSurfaceClass: n,
    chipSizeClass: a
   } = (0, o.f)(),
   u = (0, i.P)("p-2 hover:bg-default-hover", r ? (0, i.P)(a, n) : "rounded-full");
  return e ? (0, t.jsx)(h, {}) : (0, t.jsx)(g, {
   className: u
  })
 }], 208889);
 var p = e.i(501698);
 e.s(["f", () => p.f], 532836)
}, 276155, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(199607),
  i = e.i(453484),
  n = e.i(45994),
  a = e.i(197384),
  s = e.i(532836),
  o = e.i(972263),
  o = o,
  l = e.i(706816),
  u = e.i(354736),
  c = e.i(824504),
  d = e.i(592116);
 e.i(132248);
 var f = e.i(532700);
 e.i(319555);
 var g = e.i(818919);
 e.s(["f", 0, function() {
  let {
   expanded: e,
   toggle: h
  } = (0, g.V)({}), {
   isMiniControlsHidden: p
  } = (0, g.k)(), m = (0, d.r)("shared-component.rightSidebar"), {
   isDesktop: v
  } = (0, l.z)(), {
   buttonSurfaceClass: b,
   chipSizeClass: x
  } = (0, u.f)(), y = (0, c.y)(f.f);
  if (!p) return null;
  let _ = m(e ? "closeSidebar" : "openSidebar"),
   w = {
    "aria-label": _,
    "aria-pressed": e,
    "data-right-sidebar-header-toggle": !0,
    onClick: h
   },
   j = (0, i.P)(x, b);
  return (0, t.jsx)(a.f, {
   caption: _,
   side: "bottom",
   children: y ? (0, t.jsx)(r.f, {
    variant: "tertiary",
    className: (0, i.P)(j, "text-button-ghost-text"),
    ...w,
    children: (0, t.jsx)(s.f, {
     size: 20
    })
   }) : (0, t.jsx)(n.f, {
    variant: "ghost",
    size: v ? "sm" : "lg",
    shape: v ? "square" : "circle",
    className: (0, i.P)("[-webkit-app-region:no-drag] !rounded-lg before:!rounded-lg", j),
    ...w,
    children: (0, t.jsx)(o.f, {
     size: 24
    })
   })
  })
 }], 276155)
}, 142248, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(341331),
  i = e.i(453484),
  n = e.i(197384),
  a = e.i(203579),
  s = e.i(706816),
  o = e.i(354736),
  l = e.i(304123),
  u = e.i(215435),
  c = e.i(899824),
  d = e.i(592116),
  f = e.i(931826),
  g = e.i(516772),
  h = e.i(711286),
  p = e.i(316057),
  m = e.i(475999),
  v = e.i(674609),
  b = e.i(491969),
  x = e.i(157053),
  y = e.i(640757),
  _ = e.i(832531),
  w = e.i(437086),
  j = e.i(146524),
  C = e.i(47685),
  S = e.i(833581),
  k = e.i(469171),
  E = e.i(610387),
  N = e.i(385604),
  P = e.i(534992),
  R = e.i(847740),
  M = e.i(696511),
  T = e.i(945530);
 let F = "recording-url-modal";

 function O(e) {
  let {
   modalKey: i = F
  } = e, {
   hideModal: n
  } = (0, h.i)(i), [s, o] = (0, j.useState)(""), [l, f] = (0, j.useState)(""), {
   data: g
  } = (0, _.f)((0, P.G)()), O = (0, w.useRouter)(), z = (0, T.f)(), D = (0, N.f)(), q = (0, d.r)("premeeting.meeting_input"), A = (0, d.r)("premeeting.record_live_meeting"), I = (0, d.r)("recording.adhoc_recording.record_in_channel_confirm"), U = (0, d.r)("common"), {
   openZoomAuthorizationPage: K
  } = (0, E.f)(), B = (0, k.g)("meetings_tab_ui_zoom", "treatment"), L = (g?.user?.synced_accounts ?? []).filter(e => e.source === R.Y.ZOOM).some(e => e.permission?.includes(C.f.MEETING)), G = B && !!g && !L && (0, M.f)(l);
  (0, j.useEffect)(() => {
   G && (0, c.z)((0, u.iR)({
    Screen: "topBarPasteUrl",
    ThirdPartyService: "zoom",
    ThirdPartyServiceCategory: "videoMeeting"
   }))
  }, [G]);
  let Q = G ? (0, t.jsxs)("div", {
    children: [(0, t.jsx)("button", {
     type: "button",
     onClick: () => {
      (0, c.z)((0, u.Cm)({
       Screen: "topBarPasteUrl",
       ThirdPartyService: "zoom",
       ThirdPartyServiceCategory: "videoMeeting",
       ThirdPartyServiceOperation: "connect"
      })), K().catch(() => {
       (0, p.a)((0, t.jsx)(b.F, {
        description: A("connect_zoom_error")
       }))
      })
     },
     className: "underline",
     children: A("connect_zoom")
    }), " ", A("connect_zoom_message", {
     notetaker: S.$
    })]
   }) : s ? q("error_message", {
    error: s
   }) : null,
   $ = l.length > 0 && !G && !D.isPending;

  function V() {
   if (!$ || !g || D.isPending) return;
   o("");
   let e = l;
   e.toLowerCase().startsWith("https") || (e = `https://${e}`), (0, c.z)((0, u.or)({
    UIElementID: u.vw.topBarButton
   })), D.mutate({
    user_id: g.user.id,
    conf_url: e,
    ..."channel" === z.type && {
     channel_id: z.id
    },
    ..."folder" === z.type && {
     folder_id: z.id
    }
   }, {
    onSuccess: e => {
     n(), O.push(`/u/${e.speech_otid}?view=transcript`)
    },
    onError: e => {
     o(e.message)
    }
   })
  }
  let W = (0, t.jsx)(x.f, {
    className: "w-full",
    appendStart: (0, t.jsx)(a.f, {
     size: 24,
     className: "shrink-0"
    }),
    placeholder: q("placeholder"),
    value: l,
    onChange: e => {
     f(e.currentTarget.value), s && o("")
    },
    onKeyDown: e => {
     "Enter" === e.key && V()
    },
    disabled: D.isPending
   }),
   H = Q && (0, t.jsx)("div", {
    className: "text-sm mt-2 text-center text-negative",
    children: Q
   });
  return "channel" === z.type ? (0, t.jsx)(v.f, {
   "data-testid": F,
   size: "sm",
   title: I("title"),
   onOpenChange: n,
   Footer: (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)(r.f, {
     variant: "softNeutral",
     version: "legacy",
     onClick: () => n(),
     "data-testid": `${F}-cancel-button`,
     children: U("button.cancel")
    }), (0, t.jsx)(r.f, {
     onClick: V,
     disabled: !$,
     "data-testid": `${F}-start-button`,
     children: U("button.start")
    })]
   }),
   children: (0, t.jsxs)(m.d, {
    "data-tutorial": "recording-paste-link-input",
    children: [(0, t.jsx)("p", {
     children: I("message")
    }), (0, t.jsx)("div", {
     className: "mt-3",
     children: W
    }), H]
   })
  }) : (0, t.jsx)(v.f, {
   "data-testid": F,
   onOpenChange: n,
   className: "max-w-[468px] dark:bg-palette-gray-200",
   action: null,
   Header: (0, t.jsx)(t.Fragment, {}),
   children: (0, t.jsxs)("div", {
    className: "p-2",
    "data-tutorial": "recording-paste-link-input",
    children: [(0, t.jsxs)("div", {
     className: "flex gap-2 w-full",
     children: [W, (0, t.jsx)(r.f, {
      className: "w-9 rounded-lg aspect-square p-0",
      "data-testid": "recording-button",
      onClick: V,
      disabled: !$,
      "data-tutorial": "start-recording-from-paste-link",
      children: (0, t.jsx)(y.f, {
       size: 24,
       className: "shrink-0"
      })
     })]
    }), H]
   })
  })
 }
 let z = "recording-url-button";
 e.s(["W", 0, z, "u", 0, function() {
  let {
   isActive: e,
   showModal: p
  } = (0, h.i)(z), {
   isDesktop: m
  } = (0, s.z)(), v = (0, l.I)(m), {
   buttonSurfaceClass: b,
   chipSizeClass: x
  } = (0, o.f)({
   softNeutralVariant: !0
  }), {
   execWithAppBlockPromo: y
  } = (0, f.f)(), _ = (0, d.r)("global-header.url_button"), {
   screen: w
  } = (0, g.f)();
  async function j() {
   await y(), p(), (0, c.z)((0, u.VY)({
    Screen: w,
    UIElementID: u.vw.PasteUrlAttempt
   }))
  }
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(n.f, {
    caption: _("tooltip"),
    side: "bottom",
    children: (0, t.jsx)("div", {
     className: "[-webkit-app-region:no-drag]",
     children: (0, t.jsx)(r.f, {
      variant: "softNeutral",
      size: v ? "lg" : "md",
      className: (0, i.P)("aspect-square p-0 [-webkit-app-region:no-drag]", v ? "!w-10 !rounded-lg" : x ?? (m ? "!h-8 !w-8" : void 0), m ? b : "rounded-lg"),
      "data-testid": "url-button",
      onClick: j,
      "data-tutorial": "open-recording-paste-url-button",
      children: (0, t.jsx)(a.f, {
       size: 24,
       className: "shrink-0"
      })
     })
    })
   }), e && (0, t.jsx)(O, {
    modalKey: z
   })]
  })
 }], 142248)
}, 945530, e => {
 "use strict";
 var t = e.i(437086);
 e.s(["f", 0, function() {
  let e = (0, t.usePathname)().split("/").filter(Boolean);
  return {
   type: "group" === e[0] ? "channel" : "folder" === e[0] ? "folder" : "global",
   id: e[1]
  }
 }])
}, 504752, e => {
 "use strict";
 var t = e.i(469171);

 function r() {
  return (0, t.f)("living_pages")
 }

 function i(e) {
  let i = r(),
   n = (0, t.f)(e);
  return i && n
 }
 e.s(["b", 0, function() {
  return i("living_pages_autosync")
 }, "f", 0, function() {
  return i("living_pages_channels")
 }, "z", 0, function() {
  return i("living_pages_companies")
 }, "G", 0, r, "u", 0, function() {
  return i("living_pages_home")
 }, "k", 0, function() {
  return i("living_pages_nav")
 }, "Y", 0, function() {
  return i("living_pages_topics")
 }], 504752)
}, 226836, 88597, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(316057),
  i = e.i(491969),
  n = e.i(472293),
  a = e.i(491482),
  s = e.i(832531),
  o = e.i(376217),
  l = e.i(146524),
  u = e.i(262849),
  c = e.i(504752),
  d = e.i(423997);

 function f(e, t = !0) {
  return (0, d.f)({
   enabled: t,
   queryKey: e ? u.M3 : u.Oj,
   queryFn: ({
    pageParam: t
   }) => (e ? u.mJ : u.si)(t),
   initialPageParam: 1,
   getNextPageParam: e => e.pagination.has_next ? e.pagination.page_number + 1 : void 0
  })
 }

 function g(e) {
  return {
   object_type: "living_page",
   object_id_str: e
  }
 }

 function h(e) {
  return !!e?.favorite_section_id
 }

 function p(e, t, r) {
  let i = r ? 1 : null;

  function n(e) {
   return e?.map(e => e.page_otid === t ? {
    ...e,
    favorite_section_id: i
   } : e)
  }
  for (let t of (e.setQueryData(u.cM, n), e.setQueryData(u.bj, n), [u.Oj, u.M3])) e.setQueryData(t, e => e && {
   ...e,
   pages: e.pages.map(e => ({
    ...e,
    pages: n(e.pages) ?? []
   }))
  });
  e.setQueryData((0, u.qu)(t), e => e ? {
   ...e,
   favorite_section_id: i
  } : e)
 }

 function m(e, t) {
  e.invalidateQueries({
   exact: !0,
   queryKey: u.cM
  }), e.invalidateQueries({
   exact: !0,
   queryKey: u.bj
  }), e.invalidateQueries({
   queryKey: (0, u.qu)(t)
  })
 }

 function v(e) {
  (0, r.w)(), (0, r.a)((0, t.jsx)(i.F, {
   description: e.message,
   duration: 2e3,
   showCloseIcon: !0
  }))
 }

 function b(e) {
  (0, r.a)((0, t.jsx)(i.r, {
   altText: e,
   description: e,
   descriptionContainerClassName: "text-sm flex justify-center items-center",
   duration: 2e3
  }))
 }
 e.s(["T", 0, f, "U", 0, function(e, t) {
  let r = f(e),
   i = (0, l.useMemo)(() => r.data?.pages.flatMap(e => e.pages) ?? [], [r.data]),
   n = r.data?.pages.at(-1)?.pagination.total_count ?? 0,
   a = Math.min(t, n),
   s = r.hasNextPage && i.length < a;
  return (0, l.useEffect)(() => {
   !s || r.isFetching || r.isFetchNextPageError || r.fetchNextPage()
  }, [s, r.isFetching, r.isFetchNextPageError, r.fetchNextPage]), {
   ...r,
   pages: i,
   total: n,
   coverage: r.hasNextPage ? Math.floor(i.length / u.Ro) : 1 / 0,
   needsMore: s,
   retry: () => r.isFetchNextPageError ? r.fetchNextPage() : r.refetch()
  }
 }], 88597), e.s(["x", 0, function() {
  let e = (0, c.k)(),
   {
    data: t = []
   } = (0, s.f)({
    enabled: e,
    queryFn: u.t1,
    queryKey: u.cM
   }),
   {
    data: r = []
   } = (0, s.f)({
    enabled: e,
    queryFn: u.gp,
    queryKey: u.bj
   });
  return (0, l.useMemo)(() => e ? [...new Map([...t, ...r].map(e => [e.page_otid, e])).values()].filter(h) : [], [e, t, r])
 }, "u", 0, function(e) {
  let t = (0, o.d)(),
   {
    data: r
   } = f(!1, !1),
   {
    data: i
   } = f(!0, !1),
   {
    data: c = []
   } = (0, s.f)({
    enabled: !1,
    queryFn: u.t1,
    queryKey: u.cM
   }),
   {
    data: d = []
   } = (0, s.f)({
    enabled: !1,
    queryFn: u.gp,
    queryKey: u.bj
   }),
   {
    data: x
   } = (0, s.f)({
    enabled: !1,
    queryFn: () => (0, u.dT)(e),
    queryKey: (0, u.qu)(e)
   }),
   y = [...r?.pages.flatMap(e => e.pages) ?? [], ...i?.pages.flatMap(e => e.pages) ?? [], ...c, ...d].find(t => t.page_otid === e),
   _ = y ? h(y) : h(x),
   w = (0, a.f)({
    mutationFn: async () => {
     await n.qJ({
      body: g(e),
      throwOnError: !0
     })
    },
    onMutate: () => p(t, e, !0),
    onSuccess: () => b("Added to favorites"),
    onError: r => {
     p(t, e, !1), v(r)
    },
    onSettled: () => m(t, e)
   }),
   j = (0, a.f)({
    mutationFn: async () => {
     await n.DD({
      query: g(e),
      throwOnError: !0
     })
    },
    onMutate: () => p(t, e, !1),
    onSuccess: () => b("Removed from favorites"),
    onError: r => {
     p(t, e, !0), v(r)
    },
    onSettled: () => m(t, e)
   }),
   C = (0, l.useCallback)(() => {
    e && (_ ? j.mutate() : w.mutate())
   }, [w, _, e, j]);
  return {
   isFavorited: _,
   toggleFavorite: C
  }
 }, "j", 0, function() {
  let e = (0, o.d)();
  return (0, l.useCallback)(t => {
   p(e, t, !1), n.DD({
    query: g(t),
    throwOnError: !0
   }).catch(() => {})
  }, [e])
 }], 226836)
}, 112102, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(453484),
  i = e.i(310566),
  n = e.i(146524),
  a = e.i(206877),
  s = e.i(319524),
  o = e.i(824504),
  l = e.i(657034);
 e.i(85886);
 var u = e.i(496388);
 e.i(521523);
 var c = e.i(173731);
 e.s(["f", 0, function(e) {
  let {
   clientRecordingId: d,
   classNames: f
  } = e, g = (0, n.useRef)(null), [h, p] = (0, n.useState)(0), m = function(e) {
   let {
    clientRecordingId: t
   } = e, {
    atom: r
   } = (0, l.f)(u.b, t), i = (0, o.y)(r), {
    durationMs: n
   } = function(e) {
    let {
     clientRecordingId: t
    } = e;
    return {
     durationMs: (0, o.y)(c.J)[t] ?? null
    }
   }({
    clientRecordingId: t
   });
   return i ?? n ?? 0
  }({
   clientRecordingId: d
  }), v = (0, i.m)((0, s.t)(m, "seconds")), {
   width: b
  } = (0, a.f)({
   ref: g
  });
  return (0, n.useEffect)(() => {
   null != b && p(e => Math.max(e, b))
  }, [b]), (0, t.jsx)("div", {
   className: (0, r.P)("flex flex-col min-w-fit", f),
   "data-testid": "recording-duration-label",
   style: {
    width: `${h}px`
   },
   children: (0, t.jsx)("span", {
    ref: g,
    children: v
   })
  })
 }], 112102)
}, 135130, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(453484),
  i = e.i(822273);
 e.i(825509);
 var n = e.i(184582);
 e.s(["f", 0, function(e) {
  let {
   otid: a,
   className: s,
   ...o
  } = e, {
   data: l
  } = (0, i.t)(a, ["title"]);
  return (0, t.jsx)("span", {
   "data-testid": "recorder-docked-title",
   className: (0, r.P)("truncate text-sm font-semibold", s),
   ...o,
   children: l?.title ?? n.z
  })
 }])
}, 654773, e => {
 "use strict";
 var t = e.i(939477),
  r = e.i(146524),
  i = e.i(965296);
 e.i(825509);
 var n = e.i(184582),
  a = e.i(475213);
 let s = 10 * i.d,
  o = s - i.d,
  l = (e, t, r, i, n) => {
   if (!r) return t;
   let a = r?.[e];
   return "number" != typeof a || Math.abs(a) <= Math.abs(t) || i >= n / 2 ? t : (t + 3 * a) / 4
  };
 e.s(["f", 0, function(e, i) {
  let {
   hasManualRecording: u,
   isCrossTabRecording: c,
   recorderState: d,
   selectedMic: f,
   configAudioWaveform: g,
   readRecordingWaveform: h
  } = (0, a.useRecording)(), {
   disableCenterEmphasis: p = !1,
   disableCurveSmoothing: m = !1
  } = i ?? {}, v = d === n.F.RECORDING, b = f?.deviceId, x = (0, r.useRef)(e);
  x.current = e;
  let y = (0, r.useRef)(0),
   _ = (0, r.useRef)(0),
   w = (0, r.useRef)(null),
   j = (0, r.useRef)([]),
   C = (0, r.useRef)(0),
   S = (0, r.useRef)(null),
   k = (0, r.useRef)(16),
   E = (0, r.useRef)(null),
   N = (0, r.useRef)(null),
   P = (0, r.useCallback)(() => {
    if (x.current) {
     N.current = [];
     for (let e = 0; e < x.current; e++) {
      let t = E.current?.[e] ?? 1,
       r = k.current * t;
      N.current.push(r)
     }
    }
   }, []),
   R = (0, r.useMemo)(() => (0, t.default)(() => {
    y.current < 1 / 64 || (y.current = y.current / 1.2, k.current = 1 / y.current, P())
   }, o), [P]);
  (0, r.useEffect)(() => {
   let e;
   y.current = 0, k.current = 64, P();
   let t = () => {
    R(), clearTimeout(e), e = setTimeout(t, s)
   };
   return t(), () => {
    R.cancel(), clearTimeout(e)
   }
  }, [b, R, P]), (0, r.useEffect)(() => {
   !u || (g(e ? (e => {
    let t = 32;
    if (e > 2048) return 2048;
    for (; t < e;) t <<= 1;
    return t
   })(e) : null), e && (j.current = Array(e).fill(0), p || (E.current = (e => {
    let t = [];
    for (let r = 0; r < e; r++) {
     let i = Math.abs(2 * r / e - 1);
     if (i < .75) t.push(1);
     else {
      let e = (i - .75) / .25,
       r = 1 - e * e * (3 - 2 * e);
      t.push(r * r)
     }
    }
    return t
   })(e)), P()))
  }, [u, p, e, g, P]);
  let M = (0, r.useCallback)(e => {
   if (e <= y.current) return;
   let t = (3 * y.current + e) / 4;
   y.current = t, t <= 1 / 64 || (k.current = 1 / t, P(), R.cancel())
  }, [R, P]);
  return {
   readProcessedWaveform: (0, r.useCallback)(e => {
    if (!u || !v) return null;
    let t = h();
    if (!t) return null;
    let r = x.current;
    if (!r) return null;
    if (!c || t !== S.current) {
     S.current = t, C.current = e;
     let i = Math.floor(t.length / r),
      n = 0;
     for (let e = 0; e < r; e++) {
      let r = N.current?.[e] ?? 1,
       a = e * i,
       s = (e + 1) * i,
       o = 0,
       l = 0;
      for (let e = a; e < s; e++) {
       let r = Math.abs(t[e]);
       r > l && (l = r, o = t[e])
      }
      l > n && (n = l), j.current[e] = o * r
     }
     if (!m)
      for (let e = 0; e < r; e++) {
       let t = l(e, j.current[e], w.current, n, _.current);
       j.current[e] = t
      }
     let a = j.current,
      s = w.current;
     return w.current = a, j.current = s?.length === r ? s : Array(r).fill(0), _.current = n, M(n), a
    }
    let i = w.current;
    if (!i) return null;
    let n = Math.max(0, 1 - (e - C.current) / 250),
     a = j.current;
    for (let e = 0; e < i.length; e++) a[e] = i[e] * n;
    return a
   }, [u, v, c, m, h, M])
  }
 }])
}, 130368, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(965296);
 e.s(["f", 0, function(e) {
  let {
   isEnabled: i,
   draw: n,
   onInit: a,
   onTeardown: s,
   options: o
  } = e, {
   maxFps: l
  } = o ?? {}, u = (0, t.useRef)(null), c = (0, t.useRef)(0), d = (0, t.useRef)(null);
  d.current = l ? r.d / l : null;
  let f = (0, t.useRef)(n);
  return f.current = n, (0, t.useEffect)(() => {
   let e;
   if (!i) return;
   let t = u.current;
   if (!t) return;
   let r = t.getContext("2d");
   if (!r) return;
   a?.(t, r);
   let n = i => {
    if (null == d.current) f.current?.(t, r, i);
    else {
     let e = Date.now();
     e - c.current > d.current && (c.current = e, f.current?.(t, r, i))
    }
    e = window.requestAnimationFrame(n)
   };
   return n(performance.now()), () => {
    void 0 !== e && (window.cancelAnimationFrame(e), s?.(t, r))
   }
  }, [i]), {
   canvasRef: u
  }
 }])
}, 949946, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(536142),
  i = e.i(970956);
 let n = ["check_email"];
 e.s(["f", 0, function({
  email: e,
  enabled: a = !0
 }) {
  return {
   queryKey: n,
   queryFn: async () => {
    let n = await (0, i.s)(e),
     a = {
      email: e,
      ...n
     },
     s = await t.xF({
      query: {
       appid: r.Y,
       email: e
      },
      body: a
     });
    if (s.error) throw s.data;
    return s.data
   },
   enabled: a && !!e
  }
 }])
}, 385604, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(899824),
  i = e.i(491482),
  n = e.i(376217),
  a = e.i(965296);
 e.s(["f", 0, function() {
  let e = (0, n.d)();
  return (0, i.f)({
   mutationFn: async ({
    user_id: e,
    conf_url: r,
    channel_id: i,
    folder_id: n
   }) => (await t.tc({
    body: {
     user_id: e,
     conf_url: r,
     action: "start",
     meeting_len: a.N,
     ...i && {
      group_id: i
     },
     ...n && {
      folder_id: n
     }
    },
    throwOnError: !0
   })).data,
   onSuccess: (t, i) => {
    e.invalidateQueries({
     queryKey: ["my_agenda"]
    }), (0, r.z)("MyAgenda_AddLiveMeetingDialogDismiss", {
     DialogDismissTrigger: "tapAddNow",
     urlUsed: i.conf_url
    })
   }
  })
 }])
}, 727846, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(965296);
 let i = ["team-apps"];
 e.s(["f", 0, function() {
  return {
   staleTime: 15 * r.I,
   queryKey: i,
   queryFn: async () => {
    let e = await (0, t.jP)();
    if (e.response?.status === 404) return null;
    if (e.error) throw e.error;
    return e.data
   }
  }
 }])
}, 739239, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(184628),
  i = e.i(702790),
  n = e.i(437086),
  a = e.i(469171),
  s = e.i(444285),
  o = e.i(953470);
 let l = [];

 function u(e) {
  return l.find(t => t.pathPrefixes.some(t => e.startsWith(t)))?.name ?? null
 }(0, r.Q)("nextjs_rollout_groups", {
  logDynamicConfig: !1
 }).then(e => {
  l = e?.rolloutGroupPaths ?? []
 }), e.s(["f", 0, function(e) {
  let r = (0, n.usePathname)(),
   l = (0, a.f)("nextjs_force_reload"),
   c = (0, s.F)(),
   d = r === s.e;
  return (l || d) && !e.target ? (0, t.jsx)(i.default, {
   prefetch: !1,
   ...e,
   onClick: t => {
    var i;
    if (t.defaultPrevented || t.ctrlKey || t.metaKey) return;
    let n = !!l && !!e.href && u(r) !== u("string" == typeof(i = e.href) ? (0, o.h)(e => new URL(i, e.location.origin).pathname, new URL(i, "http://localhost").pathname) : i.pathname ?? "");
    if (d && e.href && !n) {
     if (e.onClick?.(t), t.defaultPrevented) return;
     t.preventDefault(), c("string" == typeof e.href ? e.href : e.href.toString());
     return
    }!l || (e.onClick?.(t), e.href && n && (t.preventDefault(), (0, o.L)(t => {
     let r = "string" == typeof e.href ? new URL(e.href, t.location.origin) : e.href;
     t.location.href = r.toString()
    })))
   }
  }) : (0, t.jsx)(i.default, {
   prefetch: !1,
   ...e
  })
 }])
}, 68879, 117005, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(341331),
  i = e.i(453484),
  n = e.i(397942),
  a = e.i(330436);

 function s({
  error: e
 }) {
  return (0, t.jsxs)("details", {
   children: [(0, t.jsx)("summary", {
    className: "text-muted cursor-pointer",
    children: "Details"
   }), (0, t.jsx)("pre", {
    className: "font-mono p-1 text-xs",
    children: e.message
   })]
  })
 }

 function o({
  onClick: e,
  isReloading: i,
  buttonText: a
 }) {
  return (0, t.jsx)(r.f, {
   size: "sm",
   onClick: e,
   variant: "outlineNeutral",
   version: "legacy",
   disabled: i,
   iconEnd: (0, t.jsx)(n.f, {}),
   children: a
  })
 }

 function l({
  errorMessage: e
 }) {
  return (0, t.jsx)("div", {
   className: "font-semibold text-md",
   children: e
  })
 }
 e.s(["f", 0, function({
  isReloading: e,
  error: r,
  reloadContent: n,
  canReloadBoundary: u,
  text: c
 }) {
  return (0, t.jsxs)("div", {
   className: (0, i.P)("flex flex-col gap-1 justify-center items-center bg-palette-gray-50 text-palette-gray-800 p-4 rounded-md m-1 border border-negative-strong", e && "bg-palette-gray-100 text-palette-gray-600"),
   children: [(0, t.jsxs)("div", {
    className: "flex flex-row flex-wrap gap-1",
    children: [(0, t.jsx)(l, {
     errorMessage: c.errorMessage
    }), u && (0, t.jsx)(o, {
     onClick: n,
     isReloading: e,
     buttonText: c.reloadButton
    })]
   }), a.f && r?.message && (0, t.jsx)("div", {
    className: "w-full",
    children: (0, t.jsx)(s, {
     error: r
    })
   })]
  })
 }], 68879);
 var u = e.i(146524);
 e.s(["f", 0, function() {
  return "function" == typeof u.captureOwnerStack ? (0, u.captureOwnerStack)() : null
 }], 117005)
}, 140789, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(408491),
  i = e.i(592116),
  n = e.i(356305),
  a = e.i(146524),
  s = e.i(68879),
  o = e.i(117005);
 class l extends a.Component {
  state = {
   error: null,
   hasError: !1,
   errorCount: 0,
   isReloading: !1
  };
  #e = !1;
  #t;
  constructor(e) {
   super(e), this.#t = function({
    loggerName: e
   }) {
    let t = (0, r.$)(e);
    return (e, r) => {
     let i = (0, o.f)();
     t.error({
      eventName: "SectionalErrorBoundary",
      error: e,
      attributes: {
       CapturedErrorStack: i,
       ErrorInfoStack: r.componentStack
      }
     })
    }
   }({
    loggerName: e.loggerName
   })
  }
  static getDerivedStateFromError(e) {
   return {
    hasError: !0,
    error: e
   }
  }
  componentDidCatch(e, t) {
   this.#t(e, t), this.setState(e => ({
    errorCount: e.errorCount + 1
   }))
  }
  componentDidMount() {
   this.#e = !0
  }
  componentWillUnmount() {
   this.#e = !1
  }
  reloadSection = async () => {
   this.setState({
    isReloading: !0
   }), await (0, n.s)(500), this.#e && this.setState({
    isReloading: !1,
    hasError: !1
   })
  };
  render() {
   return (0, t.jsx)(t.Fragment, {
    children: this.state.hasError ? (0, t.jsx)(u, {
     isReloading: this.state.isReloading,
     error: this.state.error,
     reloadContent: this.reloadSection,
     canReloadBoundary: this.state.errorCount < 3
    }) : this.props.children
   })
  }
 }

 function u(e) {
  let r = (0, i.r)("errors"),
   n = {
    errorMessage: r("somethingWentWrong"),
    reloadButton: r("reloadSection")
   };
  return (0, t.jsx)(s.f, {
   ...e,
   text: n
  })
 }
 e.s(["SectionalErrorBoundary", 0, l])
}, 487716, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(832531),
  i = e.i(146524);
 e.s(["f", 0, function(e = {}) {
  let {
   includeStandard: n = !0,
   enabled: a = !0
  } = e, s = (0, r.f)({
   queryKey: ["applications", {
    includeStandard: n
   }],
   queryFn: async () => {
    let e = await (0, t.i2)(n ? {
     query: {
      include_standard: !0
     }
    } : {});
    if (e.error) throw e.error;
    return {
     applications: e.data?.applications ?? []
    }
   },
   enabled: a
  }), o = s.data?.applications ?? [], l = (0, i.useCallback)(e => {
   let t = o.find(t => t.name === e);
   return !(t && !1 === t.is_visible)
  }, [o]), u = (0, i.useCallback)(e => {
   let t = o.find(t => t.name === e);
   return t?.is_connected ?? !1
  }, [o]), c = (0, i.useCallback)(e => o.find(t => t.name === e) ?? null, [o]);
  return {
   ...s,
   applications: o,
   isApplicationVisible: l,
   isApplicationConnected: u,
   getApplicationDetail: c
  }
 }])
}, 381401, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524);
 e.i(132248);
 var i = e.i(532700),
  n = e.i(820585),
  a = e.i(165123);
 let s = (0, r.lazy)(() => e.A(423076).then(e => ({
   default: e.ConfirmModal
  }))),
  o = (0, r.lazy)(() => e.A(957064).then(e => ({
   default: e.CleanConfirmModal
  })));
 async function l(e) {
  let r = (0, n.f)().get(i.f),
   l = async ({
    done: i
   }) => (0, t.jsx)(r ? o : s, {
    ...e,
    done: i
   });
  return (0, a.G)(l, r ? {
   fallback: !1
  } : void 0)
 }
 e.s(["f", 0, l])
}, 847740, e => {
 "use strict";
 let t = {
  DROPBOX: "DropBox",
  GOOGLE: "Google",
  HUBSPOT: "HubSpot",
  MICROSOFT: "Microsoft",
  SALESFORCE: "Salesforce",
  SLACK: "Slack",
  ZAPIER: "Zapier",
  ZOOM: "Zoom"
 };
 e.s(["q", 0, t, "Y", 0, t])
}, 696511, e => {
 "use strict";
 e.s(["f", 0, function(e) {
  if (!e) return !1;
  let t = e.toLowerCase();
  return t.includes("zoom.us") || t.includes("zoomgov.com")
 }])
}]);

//# sourceMappingURL=2ol05lpv0u452.js.map