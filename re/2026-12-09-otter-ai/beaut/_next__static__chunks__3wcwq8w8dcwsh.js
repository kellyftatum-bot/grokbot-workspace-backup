(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 482263, e => {
 "use strict";
 var t = e.i(606214);
 let s = (0, e.i(108186).N)("getStartedPopup", {
   isOpened: !1
  }),
  a = (0, t.g)(null);
 e.s(["M", 0, a, "z", 0, s])
}, 61537, 415584, e => {
 "use strict";
 var t = e.i(888009),
  s = e.i(642112),
  a = e.i(706816),
  i = e.i(215435),
  l = e.i(899824),
  n = e.i(832531),
  o = e.i(376217),
  r = e.i(824504),
  c = e.i(437086),
  d = e.i(592116),
  p = e.i(146524),
  u = e.i(337602),
  m = e.i(536142),
  f = e.i(342429),
  x = e.i(562208),
  h = e.i(610387),
  _ = e.i(282185),
  g = e.i(970738),
  N = e.i(670477),
  j = e.i(665053),
  b = e.i(743354),
  O = e.i(24976),
  v = e.i(378215);
 e.i(319555);
 var C = e.i(818919),
  T = e.i(450232),
  k = e.i(487716),
  y = e.i(998028),
  E = e.i(538627);
 e.i(231143);
 var S = e.i(820094),
  w = e.i(711286),
  A = e.i(953470),
  I = e.i(482263),
  D = e.i(967847),
  P = e.i(385780),
  z = e.i(215083),
  $ = e.i(929089),
  R = e.i(186955),
  M = e.i(316057),
  L = e.i(341331),
  F = e.i(674609),
  G = e.i(491969),
  H = e.i(731214),
  W = e.i(952094),
  K = e.i(537846),
  U = e.i(823314),
  q = e.i(755027),
  B = e.i(606214),
  J = e.i(124423),
  Q = e.i(533653),
  V = e.i(997053),
  Z = e.i(162145),
  X = e.i(468463),
  Y = e.i(364660);
 let ee = (0, B.g)(!1),
  et = [{
   preActions: [{
    selector: '[data-tutorial="get-started-popup-calendar-connect-tutorial-backdrop"]',
    action: "style",
    style: "display",
    value: "block"
   }, {
    selector: '[data-tutorial="get-started-popup-calendar-connect-tutorial-highlight"]',
    action: "style",
    style: "z-index",
    value: "950"
   }],
   postActions: [{
    selector: '[data-tutorial="get-started-popup-calendar-connect-tutorial-backdrop"]',
    action: "style",
    style: "display",
    value: "none"
   }, {
    selector: '[data-tutorial="get-started-popup-calendar-connect-tutorial-highlight"]',
    action: "deletestyle",
    style: "z-index"
   }],
   selector: '[data-testid="right-sidebar-root"] [data-tutorial*="otterpilot-homepage-autojoin-tooltip"]',
   desc: (0, t.jsx)(function() {
    let e = (0, d.r)("get-started.notetaker_autojoin_tooltip"),
     s = (0, V.f)(),
     {
      autojoinEnforced: a,
      autojoinValue: i
     } = (0, Z.f)(),
     {
      status: l
     } = (0, Q.D)(),
     n = (0, Y.f)(i, a),
     o = (0, r.F)(ee);
    return s.isLoading ? null : (0, t.jsxs)("div", {
     className: "pl-1 py-2",
     children: [(0, t.jsx)("div", {
      className: "text-xl font-semibold mb-7",
      children: e("title")
     }), (0, t.jsx)(J.f, {
      user: {
       email: s.email,
       domains: s.domains,
       auto_start_enum: s.auto_start_enum,
       share_type: s.share_type,
       connectedToGoogleCalendar: s.connectedToGoogleCalendar,
       connectedToMicrosoftCalendar: s.connectedToMicrosoftCalendar
      },
      notetakerSettingStatus: l,
      autojoinEnforced: a,
      autojoinValue: i,
      tooltipCaption: n,
      handleConfirmCallback: () => {
       o(!0)
      }
     })]
    })
   }, {}),
   side: "left",
   themeColor: "white",
   sideOffset: 4
  }];

 function es({
  canForceDisplay: e = !1
 }) {
  let s = (0, r.F)(I.z),
   a = (0, r.F)(j.F),
   i = (0, r.F)(j.A),
   l = (0, r.y)(ee),
   n = (0, r.F)(ee);
  return (0, p.useEffect)(() => (a(!0), () => {
   a(!1)
  }), [a]), (0, p.useEffect)(() => {
   l && (n(!1), a(!1), s({
    isOpened: !0
   }), i(null))
  }, [l, n, a, s, i]), (0, t.jsx)(X.f, {
   "data-testid": "otterpilot-notetaker",
   name: "otterpilot_homepage_autojoin_tooltip",
   steps: et,
   className: "w-[445px] p-0",
   onClickCloseCallback: function() {
    a(!1), s({
     isOpened: !0
    })
   },
   canForceDisplay: e
  })
 }

 function ea({
  handleSuccessCallback: e,
  reopenGetStartedPopupOnClose: s = !1
 }) {
  let a = (0, d.r)("get-started.calendar_connect_dialog"),
   [l, n] = (0, p.useState)(!0),
   o = (0, r.F)(I.z),
   c = (0, r.F)(j.A),
   {
    userId: u
   } = (0, T.f)(),
   {
    isApplicationVisible: m,
    isLoading: f
   } = (0, k.f)();

  function x() {
   n(!1), c(null), s && o({
    isOpened: !0
   })
  }

  function h() {
   x(), e ? e() : c({
    key: "notetaker-autojoin-tooltip",
    component: (0, t.jsx)(es, {})
   })
  }

  function _(e) {
   (0, M.a)((0, t.jsx)(G.F, {
    description: e.message,
    descriptionContainerClassName: "text-sm font-semibold flex justify-center items-center"
   }))
  }
  let {
   connectGoogleCalendar: g,
   isPendingGoogleCalendar: N
  } = (0, U._)({
   userid: u,
   screen: i.Uc.home,
   requestedPermissions: {
    contacts: !1
   },
   onSuccess: h,
   onError: _
  }), {
   connectMicrosoftCalendar: b,
   isConnectingMicrosoftCalendar: O
  } = (0, q.f)({
   userid: u,
   screen: i.Uc.home,
   onSuccess: h,
   onError: _
  }), v = N || O, C = !f && m("google"), y = !f && m("microsoft"), E = [...C ? [{
   id: "google",
   title: a("google_calendar"),
   icon: (0, t.jsx)(W.f, {
    size: 40
   }),
   action: g
  }] : [], ...y ? [{
   id: "microsoft",
   title: a("microsoft_outlook"),
   icon: (0, t.jsx)(K.f, {
    width: 40,
    height: 40
   }),
   action: b
  }] : []];
  return (0, t.jsxs)(F.f, {
   "data-testid": "calendar-connect-dialog",
   className: "max-w-[484px] p-8",
   isOpen: l,
   onOpenChange: x,
   Header: (0, t.jsx)("div", {}),
   action: null,
   children: [(0, t.jsx)("div", {
    className: "mt-2 mb-4 text-xl text-center",
    children: a("title")
   }), (0, t.jsx)("div", {
    className: "text-sm text-center",
    children: a("desc")
   }), v && (0, t.jsx)("div", {
    className: "h-7 mt-3 mb-[-12px] flex items-center justify-center",
    children: (0, t.jsx)(H.f, {})
   }), (0, t.jsx)("div", {
    className: "flex flex-row gap-4 my-6",
    children: E.map(e => (0, t.jsxs)("div", {
     className: "w-full h-[202px] p-4 flex flex-col align-center justify-center gap-4 border rounded-lg",
     children: [(0, t.jsx)("div", {
      className: "mx-auto",
      children: e.icon
     }), (0, t.jsx)("div", {
      className: "text-sm font-semibold text-center",
      children: e.title
     }), (0, t.jsx)(L.f, {
      disabled: v,
      onClick: e.action,
      children: a("connect")
     })]
    }, e.id))
   }), (0, t.jsx)("div", {
    className: "py-2 text-sm font-semibold text-center cursor-pointer",
    role: "button",
    tabIndex: 0,
    onClick: x,
    onKeyDown: x,
    "data-testid": "calendar-connect-dialog-maybe-later",
    children: a("maybe_later")
   })]
  })
 }
 e.s(["f", 0, ea], 415584);
 var ei = e.i(45994),
  el = e.i(348629);

 function en({
  source: e,
  qrCode: s
 }) {
  let a = (0, d.r)("get-started.download_app_modal"),
   {
    hideModal: n
   } = (0, w.i)(S.f.GET_STARTED_DOWNLOAD_APP),
   o = (0, r.F)(I.z);

  function c(t) {
   (0, l.z)((0, i.eC)({
    PlatformType: t,
    SourceType: "get-started-modal" === e ? "getStartedPopup" : "connectedApps"
   }))
  }

  function p() {
   n(), "get-started-modal" === e && o({
    isOpened: !0
   })
  }
  return (0, t.jsx)(F.f, {
   isOpen: !0,
   Header: (0, t.jsx)("div", {
    className: "flex justify-end",
    children: (0, t.jsx)(ei.f, {
     variant: "ghost",
     onClick: p,
     children: (0, t.jsx)(el.f, {
      size: 20
     })
    })
   }),
   action: null,
   className: "max-w-[377px]",
   onOpenChange: p,
   "data-testid": "download-app-modal",
   children: (0, t.jsxs)("div", {
    className: "flex flex-col items-center text-center p-4",
    children: [(0, t.jsx)("div", {
     className: "mb-8 rounded-[30px] shadow-[0px_3px_5px_4px_rgba(224,87,176,0.03),0px_4px_5px_rgba(224,87,176,0.04),0px_6px_80px_rgba(29,37,226,0.45)]",
     children: (0, t.jsx)("img", {
      src: s,
      alt: "Download app QR code",
      className: "w-[200px] h-[200px] rounded-2xl"
     })
    }), (0, t.jsx)("div", {
     className: "text-2xl",
     children: a("title")
    }), (0, t.jsxs)("div", {
     className: "text-sm text-subtle mt-2",
     children: [(0, t.jsx)("p", {
      children: a("scan_to_download")
     }), (0, t.jsx)("p", {
      children: a("works_for_both")
     })]
    }), (0, t.jsxs)("div", {
     className: "flex mt-8 mb-8 gap-3",
     children: [(0, t.jsx)("a", {
      href: f.g,
      target: "_blank",
      rel: "noreferrer",
      "data-testid": "download-app-modal-google-play-link",
      onClick: () => {
       c("Android")
      },
      children: (0, t.jsx)("img", {
       alt: "Get it on Google Play",
       src: "/nextjs/svgs/google-play.svg",
       className: "max-h-[35px]"
      })
     }), (0, t.jsx)("a", {
      href: f.O,
      target: "_blank",
      rel: "noreferrer",
      "data-testid": "download-app-modal-app-store-link",
      onClick: () => {
       c("IOS")
      },
      children: (0, t.jsx)("img", {
       alt: "Download on the App Store",
       src: "/nextjs/svgs/app-store.svg",
       className: "max-h-[35px]"
      })
     })]
    })]
   })
  })
 }
 var eo = e.i(453484),
  er = e.i(743443),
  ec = e.i(962482),
  ed = e.i(304123),
  ep = e.i(965296),
  eu = e.i(431983);

 function em({
  numerator: e,
  denominator: s,
  radius: a = 50,
  stroke: i = 10,
  title: l = "Progress Bar"
 }) {
  let n = a - i / 2,
   o = 2 * Math.PI * n;
  return (0, t.jsxs)("svg", {
   width: 2 * a,
   height: 2 * a,
   role: "img",
   "aria-label": l,
   children: [(0, t.jsx)("title", {
    children: l
   }), (0, t.jsx)("circle", {
    className: "stroke-palette-blue-200 dark:stroke-palette-gray-300 fill-transparent",
    cx: a,
    cy: a,
    r: n,
    strokeWidth: i
   }), (0, t.jsx)("circle", {
    className: "stroke-palette-blue-700 fill-transparent",
    cx: a,
    cy: a,
    r: n,
    strokeWidth: i,
    strokeDasharray: `${o} ${o}`,
    strokeDashoffset: o * (1 - e / s),
    strokeLinecap: "round",
    transform: `rotate(-90 ${a} ${a})`
   }), (0, t.jsx)("text", {
    className: "fill-palette-gray-950",
    x: "50%",
    y: "50%",
    textAnchor: "middle",
    dy: ".3em",
    fontSize: "12px",
    fontWeight: "600",
    style: {
     lineHeight: "16px"
    },
    "data-testid": "get-started-modal-circular-progress-bar",
    children: `${e}/${s}`
   })]
  })
 }

 function ef({
  completedTasks: e,
  tasksCount: s,
  name: a
 }) {
  let i = (0, d.r)("get-started.progress_header"),
   l = [i("welcome", {
    name: a
   }), i.rich("almost_there", {
    minutes: e => (0, t.jsx)("span", {
     className: "font-semibold",
     children: e
    })
   }), i("one_final_step")];
  if (2 === s) {
   let s = 0 === e ? l[0] : l[2];
   return (0, t.jsx)("div", {
    className: "px-4 get-started-modal-desc",
    "data-testid": "get-started-modal-progress-header",
    children: s
   })
  }
  let n = l[e] || l[0];
  return (0, t.jsx)("div", {
   className: "px-4 get-started-modal-desc",
   "data-testid": "get-started-modal-progress-header",
   children: n
  })
 }
 var ex = e.i(181564),
  eh = e.i(101983),
  e_ = e.i(212386),
  e_ = e_;

 function eg({
  title: e,
  completed: s,
  action: a,
  closeModal: i
 }) {
  let l = () => {
   i(), s || a()
  };
  return (0, t.jsxs)("div", {
   className: (0, eo.P)("flex justify-between items-center py-2 px-3", !s && "hover:bg-default-hover hover:rounded-xl cursor-pointer"),
   role: "button",
   tabIndex: 0,
   onClick: () => l(),
   onKeyDown: e => {
    "Enter" === e.key && l()
   },
   "data-testid": "get-started-modal-item",
   children: [(0, t.jsxs)("div", {
    className: "flex space-x-3",
    children: [(0, t.jsx)("div", {
     className: "h-[24px] w-[24px]",
     children: s ? (0, t.jsx)("div", {
      "data-testid": "get-started-tutorial-completion-icon",
      "data-state": "completed",
      children: (0, t.jsx)(ex.r, {
       checked: !0,
       className: "rounded-full data-[state=checked]:bg-palette-green-700 pointer-events-none"
      })
     }) : (0, t.jsx)("div", {
      "data-testid": "get-started-tutorial-completion-icon",
      "data-state": "incomplete",
      children: (0, t.jsx)(e_.f, {})
     })
    }), (0, t.jsx)("div", {
     className: (0, eo.P)("text-sm text-palette-gray-800 content-center", s && "line-through text-state-disabled"),
     children: e
    })]
   }), !s && (0, t.jsx)("div", {
    className: "text-palette-gray-600",
    children: (0, t.jsx)(eh.f, {})
   })]
  })
 }
 let eN = "background";

 function ej() {
  return (0, t.jsx)("div", {
   className: "fixed top-0 left-0 w-full h-full z-[949] hidden",
   style: {
    background: "rgba(0, 0, 0, 0.3)"
   },
   "data-tutorial": "get-started-popup-calendar-connect-tutorial-backdrop"
  })
 }

 function eb({
  onClose: e
 }) {
  return (0, t.jsx)(ec.z, {
   children: (0, t.jsx)(er.f, {
    dimNativeTabs: !0,
    className: "z-[999]",
    onClick: e
   })
  })
 }

 function eO({
  title: e
 }) {
  return (0, t.jsx)("div", {
   className: "flex-none px-6 pt-6 pb-3",
   children: (0, t.jsx)("div", {
    className: "text-lg text-palette-gray-950 font-[400]",
    children: e
   })
  })
 }

 function ev({
  onClose: e
 }) {
  return (0, t.jsx)("div", {
   className: "absolute -bottom-[78px] right-0",
   "data-tutorial": "get-started-popup-calendar-connect-tutorial-close-button",
   onMouseDown: e => e.stopPropagation(),
   children: (0, t.jsx)(ei.f, {
    className: "h-[60px] w-[60px] get-started-icon-button",
    shape: "circle",
    size: "lg",
    variant: "ghost",
    onClick: e,
    "data-testid": "get-started-modal-close-button",
    children: (0, t.jsx)(el.f, {
     size: 32
    })
   })
  })
 }

 function eC({
  desc: e,
  firstName: s,
  checklistItems: a,
  showConfetti: i,
  completedItemsCount: l,
  onItemClose: n
 }) {
  return (0, t.jsxs)("div", {
   className: "flex flex-col pl-2 pr-2 space-y-3",
   children: [i && (0, t.jsx)("img", {
    src: "/nextjs/images/gif/confetti.gif",
    alt: "confetti",
    className: "confetti"
   }), e ? (0, t.jsx)("div", {
    className: "px-4 get-started-modal-desc",
    children: e
   }) : (0, t.jsx)(ef, {
    completedTasks: l,
    tasksCount: a.length,
    name: s
   }), (0, t.jsx)("div", {
    className: "flex flex-col",
    children: a.map(e => (0, t.jsx)(eg, {
     title: e.title,
     completed: e.completed,
     action: e.action,
     closeModal: n
    }, e.title))
   })]
  })
 }

 function eT({
  completedItemsCount: e,
  totalItems: s,
  isSidebarVisible: i,
  onOpen: l
 }) {
  let {
   isDesktop: n
  } = (0, a.z)(), o = (0, ed.I)(n);
  return (0, t.jsx)(ec.z, {
   children: (0, t.jsx)("div", {
    className: "fixed bottom-2 z-50 p-4",
    onMouseDown: e => e.stopPropagation(),
    style: {
     right: i ? eu.H + 16 * !!o : 0
    },
    children: (0, t.jsx)(L.f, {
     className: "relative get-started-box-shadow transition-shadow duration-300 z-10 bg-default py-7 pl-4 pr-2 border-2 border-palette-blue-100",
     variant: "ghost",
     size: "lg",
     shape: "pill",
     iconStart: (0, t.jsx)("div", {
      className: "-ml-2",
      children: (0, t.jsx)(em, {
       numerator: e,
       denominator: s,
       radius: 22,
       stroke: 4
      })
     }),
     onClick: l,
     children: (0, t.jsx)("div", {
      className: "flex items-center font-semibold",
      children: (0, t.jsx)("div", {
       className: "text-sm",
       children: "Get started"
      })
     })
    })
   })
  })
 }

 function ek({
  title: e,
  desc: s,
  firstName: a,
  checklistItems: n,
  showConfetti: o,
  emailDomainType: c
 }) {
  let {
   updateTutorial: d,
   isTutorialCompleted: u
  } = (0, b.f)(), m = (0, r.F)(I.z), f = (0, r.y)(I.z), {
   expanded: x
  } = (0, C.V)(), h = !(0, C.i)(), _ = (0, r.y)(N.k), g = (0, C.D)(), j = h && x, O = (0, p.useRef)(null), v = u("has_seen_get_started_popup"), T = n.filter(e => e.completed).length, k = 3 * ep.d, y = (0, p.useCallback)(() => {
   m({
    isOpened: !0
   }), (0, l.z)((0, i.EE)())
  }, [m]);
  (0, p.useEffect)(() => {
   if (!1 === v) return O.current = setTimeout(() => {
    y()
   }, k), () => {
    O.current && clearTimeout(O.current)
   }
  }, [y, v, k]);
  let E = e => {
    (e !== eN || !v) && (v || d("has_seen_get_started_popup", {
     canPrompt: !1,
     currentStep: 0,
     completed: !0
    }), m({
     isOpened: !1
    }), (0, l.z)((0, i.Y7)()), o && ((0, l.z)((0, i.kj)({
     CompletedStepNames: n.map(e => e.title),
     EmailDomainType: c
    })), d("get_started_perm_dismissed", {
     completed: !0
    })))
   },
   S = e => {
    e || E(eN)
   },
   w = !v;
  return _ || !h && "chat" === g ? null : (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(ej, {}), w && f.isOpened && (0, t.jsx)(eb, {
    onClose: () => S(!1)
   }), (0, t.jsxs)(F.f, {
    isOpen: f.isOpened,
    onOpenChange: S,
    className: (0, eo.P)("w-[330px] max-h-[516px] pt-0 pb-4 mb-[100px]", j ? "mr-[488px]" : "mr-4", !w && "get-started-box-shadow"),
    showOverlay: !1,
    Header: (0, t.jsx)(eO, {
     title: e
    }),
    action: null,
    "data-testid": "get-started",
    children: [(0, t.jsx)(eC, {
     desc: s,
     firstName: a,
     checklistItems: n,
     showConfetti: o,
     completedItemsCount: T,
     onItemClose: () => E("checklist-item")
    }), (0, t.jsx)(ev, {
     onClose: () => E("close-button")
    })]
   }), !f.isOpened && (0, t.jsx)(eT, {
    completedItemsCount: T,
    totalItems: n.length,
    isSidebarVisible: j,
    onOpen: () => {
     m({
      isOpened: !0
     }), O.current && (clearTimeout(O.current), O.current = null), (0, l.z)((0, i.kt)({
      StepNames: n.map(e => e.title),
      CompletedStepNames: n.filter(e => e.completed).map(e => e.title),
      EmailDomainType: c
     }))
    }
   })]
  })
 }
 e.s(["f", 0, function() {
  let e, M = (0, u.useConfig)("MAC_DESKTOP_DOWNLOAD_URL"),
   L = (0, u.useConfig)("WINDOWS_DESKTOP_DOWNLOAD_URL"),
   F = (0, d.r)("get-started"),
   G = (0, z.f)(),
   H = (0, r.F)(j.A),
   W = (0, r.F)(j.F),
   {
    data: K
   } = (0, n.f)((0, $.f)()),
   {
    actions: U
   } = (0, P.f)(),
   q = !!U,
   B = (0, o.d)(),
   {
    isOpened: J
   } = (0, r.y)(I.z),
   Q = (0, p.useRef)(J),
   {
    isTutorialCompleted: V,
    updateTutorial: Z
   } = (0, b.f)(),
   {
    isActive: X,
    showModal: Y
   } = (0, w.i)(S.f.GET_STARTED_DOWNLOAD_APP),
   {
    isActive: ee,
    showModal: et
   } = (0, w.i)(g.f),
   ei = (0, p.useRef)(ee),
   {
    openZoomAuthorizationPage: el
   } = (0, h.f)(),
   {
    isApplicationVisible: eo,
    isLoading: er
   } = (0, k.f)(),
   ec = !er && !eo("zoom"),
   {
    user: ed
   } = (0, T.f)(),
   {
    requestRecordingConfirmation: ep
   } = (0, y.f)(),
   {
    workspace: eu
   } = (0, E.f)(),
   em = eu?.settings?.disable_manual_import === !0,
   {
    startTutorial: ef
   } = (0, O.f)(),
   ex = (0, r.F)(I.z),
   eh = (0, C.b)(),
   {
    setExpanded: e_
   } = (0, C.V)(),
   eg = (0, r.F)(N.k),
   eN = (0, c.useRouter)(),
   {
    isDesktop: ej
   } = (0, a.z)(),
   eb = !ej,
   eO = K?.user.domain_category ?? "unknown";
  (0, p.useEffect)(() => {
   G && !1 === V("get_started_connect_calendar") && Z("get_started_connect_calendar", {
    completed: !0
   })
  }, [G, V, Z]), (0, p.useEffect)(() => {
   let e = J && !Q.current,
    t = !ee && ei.current;
   Q.current = J, ei.current = ee, (e || t) && q && B.invalidateQueries((0, $.f)())
  }, [J, ee, q, B]);
  let ev = ed?.agenda_settings?.raw_profile_auto_start_type,
   eC = (0, r.f)();
  (0, p.useEffect)(() => {
   if (!ed) return;
   let e = eC.get(I.M);
   eC.set(I.M, {
    isCalendarConnected: G,
    autoJoinSetting: ev
   }), null !== e && (e.isCalendarConnected !== G || e.autoJoinSetting !== ev) && q && B.invalidateQueries((0, $.f)())
  }, [ed, G, ev, q, B, eC]);
  let eT = V("get_started_connect_calendar"),
   ey = F("title"),
   eE = ed?.first_name ?? "",
   eS = (e = !1) => {
    let s = () => {
     eT || Z("get_started_connect_calendar", {
      completed: !0
     }), ex({
      isOpened: !1
     }), eh?.onSelect(_.t.MEETINGS), e_(!0), W(!0), H({
      key: "notetaker-autojoin-tooltip",
      component: (0, t.jsx)(es, {
       canForceDisplay: e
      })
     })
    };
    G ? s() : H({
     key: "calendar-connect-dialog",
     component: (0, t.jsx)(ea, {
      handleSuccessCallback: () => {
       q && B.invalidateQueries((0, $.f)()), s()
      },
      reopenGetStartedPopupOnClose: !0
     })
    })
   },
   ew = async e => {
    await Z(e, {
     completed: !0
    }), await B.invalidateQueries((0, $.f)())
   }, eA = (e, t) => ({
    title: F(`checklist.${e}`),
    completed: !!V("get_started_import_file"),
    action: () => {
     em || ((0, R.y)(F(`checklist.${e}`), t, eO), et(g.f), Z("get_started_import_file", {
      completed: !0
     }), ex({
      isOpened: !0
     }))
    }
   }), eI = (e, t) => ({
    title: F(`checklist.${e}`),
    completed: !!V("get_started_connect_zoom"),
    action: () => {
     (0, R.y)(F(`checklist.${e}`), t, eO), (0, l.z)((0, i.Cm)({
      Screen: "getStarted",
      ThirdPartyService: "zoom",
      ThirdPartyServiceCategory: "videoMeeting",
      ThirdPartyServiceOperation: "connect"
     })), ex({
      isOpened: !1
     }), el(), Z("get_started_connect_zoom", {
      completed: !0
     })
    }
   }), eD = (e, t) => ({
    title: F(`checklist.${e}`),
    completed: !!V("get_started_download_desktop_app"),
    action: () => {
     (0, R.y)(F(`checklist.${e}`), t, eO), Z("get_started_download_desktop_app", {
      completed: !0
     }), (0, s.G)() ? (0, A.L)(e => {
      e.open(m.A, "_blank")
     }) : (0, v.D)(i.Uc.home, {
      mac: M,
      windows: L,
      sourceType: "getStartedPopup"
     }), ex({
      isOpened: !0
     })
    }
   }), eP = (e, t) => ({
    title: F(`checklist.${e}`),
    completed: G || eT || V("agenda_basicpro") || V("agenda_unified_tooltip") || !1,
    action: () => {
     (0, R.y)(F(`checklist.${e}`), t, eO), eS()
    }
   }), ez = (e, t) => ({
    title: F(`checklist.${e}`),
    completed: !!V("recording_v2"),
    action: async () => {
     await ep() && ((0, R.y)(F(`checklist.${e}`), t, eO), ex({
      isOpened: !1
     }), ef("recording_v2"))
    }
   }), e$ = (e, t) => {
    switch (e) {
     case D.j.RECORD:
      return ez(D.m.ACTION_RECORD, t);
     case D.j.CONNECT_CALENDAR:
      return eP(D.m.ACTION_CONNECT_CALENDAR, t);
     case D.j.DOWNLOAD_DESKTOP_APP: {
      let e = eD(D.m.ACTION_DOWNLOAD_DESKTOP_APP, t);
      return {
       ...e,
       action: () => {
        e.action(), ew(D.j.DOWNLOAD_DESKTOP_APP)
       }
      }
     }
     case D.j.AUTOJOIN_SETTINGS:
      let s, a;
      return s = D.m.ACTION_AUTOJOIN_SETTINGS, a = t, {
       title: F(`checklist.${s}`),
       completed: !1,
       action: () => {
        (0, R.y)(F(`checklist.${s}`), a, eO), ew(D.j.AUTOJOIN_SETTINGS), eS(!0)
       }
      };
     case D.j.CONNECT_ZOOM:
      return eI(D.m.ACTION_CONNECT_ZOOM, t);
     case D.j.AI_CHAT:
      let i, l;
      return i = D.m.ACTION_AI_CHAT, l = t, {
       title: F(`checklist.${i}`),
       completed: !1,
       action: () => {
        (0, R.y)(F(`checklist.${i}`), l, eO), ex({
         isOpened: !1
        }), eg(!1), e_(!0), eh?.onSelect(_.t.CHAT)
       }
      };
     case D.j.CONNECT_INTEGRATIONS:
      let n, o;
      return n = D.m.ACTION_CONNECT_INTEGRATIONS, o = t, {
       title: F(`checklist.${n}`),
       completed: !1,
       action: () => {
        (0, R.y)(F(`checklist.${n}`), o, eO), ew(D.j.CONNECT_INTEGRATIONS), ex({
         isOpened: !1
        }), eN.push(x.H.SETTINGS_INTEGRATIONS)
       }
      };
     case D.j.IMPORT_FILE:
      return eA(D.m.ACTION_IMPORT_FILE, t);
     case D.j.DOWNLOAD_MOBILE_APP:
      let r, c;
      return r = D.m.ACTION_DOWNLOAD_MOBILE_APP, c = t, {
       title: F(`checklist.${r}`),
       completed: !1,
       action: () => {
        (0, R.y)(F(`checklist.${r}`), c, eO), (0, A.L)(e => {
         e.open(`${f.J}?utm_medium=downloadmobileapp&utm_source=getstartedpopup`, "_blank")
        }), ex({
         isOpened: !0
        })
       }
      };
     default:
      return null
    }
   }, eR = U ? (e => {
    let t = [];
    for (let s of e) {
     let e = e$(s.key, t.length + 1);
     e && t.push({
      ...e,
      completed: s.completed
     })
    }
    return t
   })(U) : (() => {
    let e = K?.user.speech_otid ?? null,
     t = t => e ? {
      stepId: "sample_speech",
      build: t => {
       let s, a, i;
       return s = e, a = D.m.SAMPLE_SPEECH, i = t, {
        title: F(`checklist.${a}`),
        completed: !!V("sample_speech"),
        action: () => {
         (0, R.y)(F(`checklist.${a}`), i, eO), ex({
          isOpened: !0
         }), s && (window.location.href = `/u/${s}`)
        }
       }
      }
     } : {
      stepId: "recording_tutorial",
      build: e => ez(t, e)
     },
     a = {
      stepId: "download_desktop_app",
      build: e => eD(D.m.DOWNLOAD_DESKTOP_APP, e)
     },
     n = e => (0, R.a)(e, K?.step_order, e => e.stepId).map((e, t) => e.build(t + 1));
    if ((0, D.z)(eO)) {
     let e = D.k[eO];
     return n([...em ? [] : [{
      stepId: "import_file",
      build: t => eA(e.importFile, t)
     }], eb ? a : {
      stepId: "download_app",
      build: t => {
       let a, n;
       return a = e.downloadApp, n = t, {
        title: F(`checklist.${a}`),
        completed: !!V("get_started_download_app"),
        action: () => {
         (0, R.y)(F(`checklist.${a}`), n, eO), Z("get_started_download_app", {
          completed: !0
         });
         let e = (e, t) => {
          window.open(t, "_blank"), (0, l.z)((0, i.eC)({
           PlatformType: e,
           SourceType: "get-started-modal"
          }))
         };
         (0, s.G)() ? /iphone|ipad|ipod/i.test(navigator.userAgent) ? e("IOS", f.O) : e("Android", f.g): Y()
        }
       }
      }
     }, t(e.recording)])
    }
    let o = V("get_started_get_chrome_ext"),
     r = V("get_started_download_desktop_app"),
     c = !ec && !o && !(eb && r) && (V("get_started_connect_zoom") || K?.user.zoom_connected === !1 && K?.user.has_zoom_meetings === !0),
     d = eb ? a : {
      stepId: "get_chrome_extension",
      build: e => {
       let t, s;
       return t = D.m.GET_CHROME_EXTENSION, s = e, {
        title: F(`checklist.${t}`),
        completed: !!V("get_started_get_chrome_ext"),
        action: () => {
         (0, R.y)(F(`checklist.${t}`), s, eO), window.open(f.F, "_blank"), Z("get_started_get_chrome_ext", {
          completed: !0
         }), ex({
          isOpened: !0
         })
        }
       }
      }
     };
    return n([{
     stepId: "connect_calendar",
     build: e => eP(D.m.CONNECT_CALENDAR_WORK_DOMAIN, e)
    }, c ? {
     stepId: "connect_zoom",
     build: e => eI(D.m.CONNECT_ZOOM, e)
    } : d, t(D.m.RECORDING_TUTORIAL_WORK_DOMAIN)])
   })(), eM = eR.length > 0 && eR.every(e => e.completed);
  return eM && (ey = F("completed_title"), e = F("completed_desc")), (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(ek, {
    title: ey,
    desc: e,
    firstName: eE,
    checklistItems: eR,
    showConfetti: eM,
    emailDomainType: eO
   }), X && (0, t.jsx)(en, {
    source: "get-started-modal",
    qrCode: "/nextjs/images/qr-codes/mobile-app-qr-code-get-started.svg"
   })]
  })
 }], 61537)
}, 282185, e => {
 "use strict";
 var t = e.i(123205),
  s = e.i(592116),
  a = e.i(146524),
  i = e.i(231546),
  l = e.i(450232);
 let n = {
   CHAT: "chat",
   MEETINGS: "meetings",
   ACTION_ITEMS: "action-items"
  },
  o = [n.MEETINGS, n.ACTION_ITEMS];
 e.s(["t", 0, n, "X", 0, function() {
  let {
   user: e
  } = (0, l.f)(), s = new Date(e?.date_joined ?? ""), a = Number.isNaN(s.getTime()) ? new Date : s, o = (0, t.f)(new Date, a);
  return (0, i.f)() && o > 14 ? n.CHAT : n.MEETINGS
 }, "R", 0, function() {
  let e = (0, s.r)("home.sidebar_tabs");
  return t => {
   switch (t) {
    case n.CHAT:
     return e("chat");
    case n.MEETINGS:
     return e("meetings");
    case n.ACTION_ITEMS:
     return e("action_items")
   }
  }
 }, "H", 0, function() {
  let e = (0, i.f)();
  return (0, a.useMemo)(() => e ? [n.CHAT, ...o] : o, [e])
 }])
}, 468463, 375718, e => {
 "use strict";
 var t = e.i(888009),
  s = e.i(341331),
  a = e.i(224977),
  i = e.i(146524),
  l = e.i(662365);
 let n = (0, i.forwardRef)((e, s) => {
  let {
   stepper: i,
   currentStep: n,
   totalSteps: o,
   Actions: r,
   Footer: c,
   "data-testid": d = "popover-walkthrough",
   ...p
  } = e, u = (0, t.jsxs)(t.Fragment, {
   children: [(i || (0, l.f)(r)) && (0, t.jsxs)("div", {
    className: "flex justify-between items-center p-4",
    "data-testid": `${d}-footer-actions`,
    children: [i ? (0, t.jsx)("div", {
     className: "text-sm",
     "data-testid": `${d}-stepper`,
     children: `${n} / ${o}`
    }) : (0, t.jsx)("div", {}), (0, l.f)(r) && (0, t.jsx)("div", {
     "data-testid": `${d}-actions`,
     children: r
    })]
   }), (0, l.f)(c) && (0, t.jsx)("div", {
    "data-testid": `${d}-footer`,
    children: c
   })]
  });
  return (0, t.jsx)(a.M, {
   ref: s,
   ...p,
   Footer: u,
   "data-testid": d
  })
 });
 var o = e.i(287775),
  r = e.i(953470),
  c = e.i(978613);
 let d = ({
  name: e,
  stepCount: l,
  stepSize: d,
  stepData: p,
  onClickNextCallback: u,
  onClickCloseCallback: m,
  ...f
 }) => {
  let {
   preActions: x,
   postActions: h,
   container: _,
   selector: g,
   Header: N,
   title: j,
   desc: b,
   align: O,
   alignOffset: v,
   side: C,
   sideOffset: T,
   badge: k,
   showArrow: y = !0,
   themeColor: E = "black",
   icontheme: S,
   buttonText: w,
   showDoneButtonOnSingleStep: A,
   buttonVariant: I = "outlineNeutral"
  } = p, [D, P] = (0, i.useState)(!1), [z, $] = (0, i.useState)(!1), [R, M] = (0, i.useState)(null), L = (0, i.useCallback)(async e => {
   if (e && e.length > 0)
    for (let t of e) {
     let {
      action: e,
      selector: s
     } = t;
     await new Promise(a => {
      let i = o.N.watch(s, () => {
       let l = document.querySelector(s);
       if ("click" === e) {
        let e = new PointerEvent("pointerdown", {
         bubbles: !0,
         cancelable: !0
        });
        l?.dispatchEvent(e);
        let t = new PointerEvent("pointerup", {
         bubbles: !0,
         cancelable: !0
        });
        l?.dispatchEvent(t);
        let s = new MouseEvent("click", {
         bubbles: !0,
         cancelable: !0,
         view: (0, r.I)()
        });
        l?.dispatchEvent(s), a()
       }
       if ("input" === e && l instanceof HTMLInputElement) {
        let {
         value: e
        } = t, s = (0, r.h)(e => Object.getOwnPropertyDescriptor(e.HTMLInputElement.prototype, "value")?.set, void 0);
        s?.call(l, e);
        let i = new Event("input", {
         bubbles: !0,
         cancelable: !0
        });
        l.dispatchEvent(i), a()
       }
       if ("delay" === e) {
        let {
         value: e
        } = t;
        setTimeout(a, e)
       }
       if ("scroll" === e && l) {
        let {
         value: e,
         containerSelector: s
        } = t, i = e ?? 120, n = o.N.watch(s, () => {
         let e = document.querySelector(s),
          t = l.getBoundingClientRect();
         if (e) {
          let s = e.getBoundingClientRect(),
           a = t.top - s.top,
           l = e.scrollTop + a - i;
          e.scrollTo({
           top: l,
           behavior: "smooth"
          })
         }
         n(), a()
        })
       }
       if ("style" === e && l) {
        let {
         style: e,
         value: s
        } = t;
        l.style.setProperty(e, String(s)), a()
       }
       if ("deletestyle" === e && l) {
        let {
         style: e
        } = t;
        l.style.removeProperty(e), a()
       }
       i()
      })
     })
    }
  }, []), F = (0, i.useRef)(x);
  F.current = x;
  let G = (0, i.useCallback)(() => setTimeout(() => {
    L(F.current)
   }, 200), [L]),
   H = (0, i.useRef)(!1),
   W = (0, i.useCallback)(() => {
    H.current = !0, $(!1), L(h)
   }, [h, L]),
   K = (0, i.useCallback)(() => {
    let e = document.querySelector(g);
    e ? (R && R.current === e || M({
     current: e
    }), P(!0)) : R && (M(null), W())
   }, [g, R, W]);
  (0, o.A)(g, K), (0, i.useEffect)(() => {
   let e = G();
   return () => {
    clearTimeout(e)
   }
  }, [G]);
  let U = (0, i.useRef)(h);
  if (U.current = h, (0, i.useEffect)(() => () => {
    H.current || L(U.current)
   }, [L]), (0, i.useEffect)(() => {
    D && (0, c.n)({
     name: e,
     currentStep: l
    })
   }, [D, e, l]), (0, i.useEffect)(() => {
    D && R?.current ? setTimeout(() => {
     $(!0)
    }, 300) : $(!1)
   }, [D, R]), (0, i.useEffect)(() => (document.addEventListener("click", K), () => {
    document.removeEventListener("click", K)
   }), [K]), !D || !R?.current) return null;
  let q = l < d || 1 !== d && l === d || w || A;
  return (0, t.jsxs)(a.v, {
   open: D,
   children: [(0, t.jsx)(a.r, {
    virtualRef: R
   }), (0, t.jsx)(a.H, {
    container: _ ? document.querySelector(_) ?? document.body : document.body,
    className: "relative z-[1200]",
    children: z && (0, t.jsx)(n, {
     theme: E,
     icontheme: S ?? E,
     arrow: y,
     badge: k,
     side: C,
     align: O,
     close: !0,
     onClose: () => {
      P(!1), M(null), W(), (0, c.I)({
       name: e
      }), m && m()
     },
     title: j,
     stepper: 1 !== d,
     currentStep: l,
     totalSteps: d,
     alignOffset: v,
     sideOffset: T,
     Header: N,
     className: "z-[9999]",
     Actions: q ? (0, t.jsx)("div", {
      className: "flex gap-2",
      children: (0, t.jsx)(s.f, {
       className: `text-palette-gray-0 ${"outlineNeutral"===I&&"bg-transparent hover:bg-transparent active:bg-transparent"}`,
       variant: I,
       size: "md",
       onClick: () => {
        P(!1), M(null), W(), l === d ? (0, c.l)({
         name: e
        }) : (0, c.q)({
         name: e,
         currentStep: l
        }), u && u()
       },
       children: w || (l === d ? "Done" : "Next")
      })
     }) : void 0,
     ...f,
     children: b
    })
   })]
  })
 };
 e.s(["f", 0, d], 375718);
 var p = e.i(743354);
 e.s(["f", 0, ({
  name: e,
  steps: s,
  onClickNextCallback: a,
  onClickLastStepCallback: l,
  onClickCloseCallback: n,
  tutorialNotInDatabase: o,
  canForceDisplay: r,
  ...c
 }) => {
  let {
   updateTutorial: u
  } = (0, p.f)(), {
   currentStep: m,
   goToNextStep: f,
   closeStep: x
  } = (({
   tutorialName: e,
   totalSteps: t,
   tutorialNotInDatabase: s,
   canForceDisplay: a
  }) => {
   let {
    getTutorial: l
   } = (0, p.f)(), [n, o] = (0, i.useState)(-1), [r, c] = (0, i.useState)(!1), d = l(e);
   return (0, i.useEffect)(() => {
    if (!r && s || !r && a) {
     c(!0), o(0);
     return
    }
    r || !d || d.completed || (c(!0), o(d.current_step))
   }, [r, d, s, a]), {
    currentStep: n,
    goToNextStep: () => {
     let e = n + 1;
     return e >= t && (e = -1), o(e), e
    },
    closeStep: () => {
     o(-1)
    },
    resetStep: () => {
     o(0)
    }
   }
  })({
   tutorialName: e,
   totalSteps: s.length,
   tutorialNotInDatabase: o,
   canForceDisplay: r
  });
  return m < 0 || m >= s.length ? null : (0, t.jsx)(d, {
   name: e,
   stepCount: m + 1,
   stepSize: s.length,
   stepData: {
    ...s[m]
   },
   onClickNextCallback: () => {
    let t = f();
    o || u(e, {
     canPrompt: !1,
     currentStep: t < 0 ? 0 : t,
     completed: t < 0
    }), m === s.length - 1 ? l && l() : a && a()
   },
   onClickCloseCallback: () => {
    x(), o || u(e, {
     canPrompt: !1,
     currentStep: 0,
     completed: !0
    }), n && n()
   },
   ...c
  })
 }], 468463)
}]);

//# sourceMappingURL=1sa7dgrz3hq0g.js.map