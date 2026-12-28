(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 428198, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(453484),
  n = e.i(146524),
  i = e.i(762787),
  r = e.i(932562),
  s = e.i(122298),
  l = e.i(304123),
  o = e.i(706816),
  d = e.i(941796),
  c = e.i(437086),
  u = e.i(390598);
 let m = [{
   component: "desktop-logo",
   hideWhenNavExpanded: !0,
   hideOnWindows: !0
  }, {
   component: "notification-bell",
   hideWhenNavExpanded: !0
  }, {
   component: "desktop-navigation-buttons"
  }],
  f = {
   ...Object.fromEntries([
    [
     ["home", "my-notes", "all-notes", "shared-notes", "desktop-new-tab"], {
      left: m,
      center: [{
       component: "advanced-search",
       minWidth: 769
      }],
      right: [{
       component: "advanced-search",
       maxWidth: 768
      }, {
       component: "desktop-update-button"
      }, {
       component: "recording-controls"
      }, {
       component: "sidebar-toggle"
      }]
     }
    ],
    [
     ["folder"], {
      left: m,
      center: [{
       component: "advanced-search",
       minWidth: 769
      }],
      right: [{
       component: "advanced-search",
       maxWidth: 768
      }, {
       component: "new-folder-button"
      }, {
       component: "sidebar-toggle"
      }]
     }
    ],
    [
     ["folder-detail"], {
      left: m,
      center: [{
       component: "advanced-search",
       minWidth: 769
      }],
      right: [{
       component: "advanced-search",
       maxWidth: 768
      }, {
       component: "recording-controls"
      }, {
       component: "folder-detail-options-menu"
      }, {
       component: "sidebar-toggle"
      }]
     }
    ],
    [
     ["manage-team"], {
      left: m,
      center: [{
       component: "advanced-search",
       minWidth: 769
      }],
      right: [{
       component: "advanced-search",
       maxWidth: 768
      }, {
       component: "invite-teammates-button"
      }]
     }
    ],
    [
     ["group"], {
      left: m,
      center: [{
       component: "advanced-search",
       minWidth: 769
      }],
      right: [{
       component: "advanced-search",
       maxWidth: 768
      }, {
       component: "new-channel-button"
      }, {
       component: "sidebar-toggle"
      }]
     }
    ],
    [
     ["group-channel"], {
      left: m,
      center: [{
       component: "advanced-search",
       minWidth: 769
      }],
      right: [{
       component: "advanced-search",
       maxWidth: 768
      }, {
       component: "recording-controls"
      }, {
       component: "sidebar-toggle"
      }]
     }
    ],
    [
     ["direct-messages"], {
      left: m,
      center: [{
       component: "advanced-search",
       minWidth: 769
      }],
      right: [{
       component: "advanced-search",
       maxWidth: 768
      }, {
       component: "new-message-button"
      }, {
       component: "sidebar-toggle"
      }]
     }
    ],
    [
     ["u", "mt"], {
      left: m,
      center: [{
       component: "advanced-search",
       minWidth: 769
      }],
      right: [{
       component: "advanced-search",
       maxWidth: 768
      }, {
       component: "live-viewers"
      }, {
       component: "conversation-actions"
      }, {
       component: "transcript-more-options"
      }, {
       component: "sidebar-toggle"
      }]
     }
    ],
    [
     ["recording"], {
      left: m,
      center: [{
       component: "advanced-search",
       minWidth: 769
      }],
      right: [{
       component: "advanced-search",
       maxWidth: 768
      }, {
       component: "recording-live-viewers"
      }, {
       component: "recording-conversation-actions"
      }, {
       component: "sidebar-toggle"
      }]
     }
    ],
    [
     ["otter-chat"], {
      left: m,
      center: [{
       component: "advanced-search",
       minWidth: 769
      }],
      right: [{
       component: "advanced-search",
       maxWidth: 768
      }, {
       component: "otter-chat-actions"
      }, {
       component: "sidebar-toggle"
      }]
     }
    ],
    [
     ["view"], {
      left: m,
      center: [{
       component: "advanced-search",
       minWidth: 769
      }],
      right: [{
       component: "advanced-search",
       maxWidth: 768
      }, {
       component: "sidebar-toggle"
      }]
     }
    ],
    [
     ["setting"], {
      left: [...m, {
       component: "page-title"
      }]
     }
    ]
   ].flatMap(([e, t]) => e.map(e => [e, t]))),
   "*": {
    left: m,
    center: [{
     component: "advanced-search",
     minWidth: 769
    }],
    right: [{
     component: "advanced-search",
     maxWidth: 768
    }, {
     component: "desktop-update-button"
    }]
   }
  };
 var p = e.i(341331),
  h = e.i(197384),
  x = e.i(208283),
  g = e.i(56952),
  v = e.i(3805),
  b = e.i(743449),
  _ = e.i(681022),
  j = e.i(756139),
  y = e.i(475999),
  N = e.i(674609);

 function w({
  done: e
 }) {
  let a = (0, b.r)("desktop.update_blocked_modal");
  return (0, t.jsx)(N.f, {
   "data-testid": "desktop-update-blocked-modal",
   title: (0, t.jsxs)("span", {
    className: "flex items-center gap-1",
    children: [(0, t.jsx)(v.f, {}), a("title")]
   }),
   size: "sm",
   isOpen: !0,
   onOpenChange: t => {
    t || e()
   },
   Footer: [(0, t.jsx)(p.f, {
    onClick: () => e(),
    children: a("ok_label")
   }, "ok")],
   children: (0, t.jsx)(y.d, {
    children: (0, t.jsx)("p", {
     children: a("message")
    })
   })
  })
 }
 let k = {
   "desktop-logo": e.i(703194).f,
   "desktop-navigation-buttons": function() {
    let [e, a] = (0, n.useState)(!1), [i, r] = (0, n.useState)(!1);
    return (0, n.useEffect)(() => {
     async function e() {
      let [e, t] = await Promise.all([(0, d.a)(), (0, d.Q)()]);
      a(e), r(t)
     }
     return e(), (0, d.w)("onNavigationUpdated", e, !0), () => {
      (0, d.w)("offNavigationUpdated", e, !1)
     }
    }, []), (0, t.jsxs)("div", {
     className: "flex items-center gap-2",
     children: [(0, t.jsx)(h.f, {
      caption: "Back in history",
      className: "[-webkit-app-region:no-drag]",
      children: (0, t.jsx)(p.f, {
       variant: "ghost",
       size: "sm",
       className: "bg-transparent hover:bg-secondary-hover text-subtle p-[2px] w-8 h-8 [-webkit-app-region:no-drag] active:bg-secondary-active disabled:!bg-transparent",
       onClick: e => {
        e.preventDefault(), e.stopPropagation(), (0, d._)()
       },
       disabled: !e,
       "data-testid": "desktop-title-bar-back-button",
       children: (0, t.jsx)(x.f, {
        size: 24
       })
      })
     }), (0, t.jsx)(h.f, {
      caption: "Forward in history",
      className: "[-webkit-app-region:no-drag]",
      children: (0, t.jsx)(p.f, {
       variant: "ghost",
       size: "sm",
       className: "bg-transparent hover:bg-secondary-hover text-subtle p-[2px] w-8 h-8 [-webkit-app-region:no-drag] active:bg-secondary-active disabled:!bg-transparent",
       onClick: e => {
        e.preventDefault(), e.stopPropagation(), (0, d.t)()
       },
       disabled: !i,
       "data-testid": "desktop-title-bar-forward-button",
       children: (0, t.jsx)(g.f, {
        size: 24
       })
      })
     })]
    })
   },
   "desktop-update-button": function() {
    let {
     isUpdateAvailable: e,
     isRecording: i,
     isDesktop: r
    } = (0, o.z)(), s = (0, l.I)(r), c = (0, b.r)("desktop.update_button"), {
     width: m = 0
    } = (0, u.x)(), f = m < _.j, [x, g] = (0, n.useState)(!1);
    return e ? (0, t.jsxs)(t.Fragment, {
     children: [(0, t.jsx)(h.f, {
      caption: c("label"),
      side: "bottom",
      disabled: !f,
      children: (0, t.jsx)(p.f, {
       variant: "outlinePrimary",
       className: (0, a.P)("text-primary rounded-lg [-webkit-app-region:no-drag]", !s && "bg-default", s && "!rounded-lg", s && (f ? j.n : j.j), f && "aspect-square p-0"),
       iconStart: !f && (0, t.jsx)(v.f, {}),
       "data-testid": "desktop-update-button",
       onClick: () => {
        i ? g(!0) : (0, d.w)("showUpdateReminder")
       },
       children: f ? (0, t.jsx)(v.f, {}) : (0, t.jsx)("span", {
        children: c("label")
       })
      })
     }), x && (0, t.jsx)(w, {
      done: () => g(!1)
     })]
    }) : null
   }
  },
  E = new Set(["desktop-logo", "notification-bell", "desktop-navigation-buttons"]);

 function C({
  bannerAbove: e = !1
 }) {
  let n, r, s, d, m, {
    isWindows: p,
    isDesktop: h,
    dashboardHeaderComponentMap: x
   } = (0, o.z)(),
   g = (0, l.I)(h),
   {
    layout: v,
    isVisible: b
   } = function() {
    let {
     isNavExpanded: e,
     isWindows: t
    } = (0, o.z)(), a = (0, c.usePathname)(), {
     width: n = 0
    } = (0, u.x)(), i = a.split("/").filter(Boolean), r = i[0] ?? "", s = r;
    return "group" === r && i.length >= 2 ? s = "group-channel" : "folder" === r && i.length >= 2 && (s = "folder-detail"), {
     layout: f[s] ?? f["*"] ?? {},
     isVisible: a => (void 0 === a.minWidth || !(n < a.minWidth)) && (void 0 === a.maxWidth || !(n > a.maxWidth)) && (!a.hideWhenNavExpanded || !e) && (!a.hideOnWindows || !t),
     screenWidth: n
    }
   }(),
   _ = g ? (n = (e = []) => e.filter(e => "advanced-search" !== e.component), r = [v.left, v.center, v.right].some(e => e?.some(e => "advanced-search" === e.component)), s = n(v.left).filter(e => !E.has(e.component)), d = n(v.center), m = n(v.right), r ? {
    left: [...s, {
     component: "advanced-search",
     minWidth: 769
    }],
    center: d,
    right: [{
     component: "advanced-search",
     maxWidth: 768
    }, ...m]
   } : {
    left: s,
    center: d,
    right: m
   }) : v,
   j = {
    ...x,
    ...k
   },
   y = (e = []) => e.filter(b).map(e => {
    let a = j[e.component];
    return a ? (0, t.jsx)(a, {}, `${e.component}-${e.minWidth??""}-${e.maxWidth??""}`) : null
   }),
   N = (_.center ?? []).filter(b).length > 0;
  return (0, t.jsx)("div", {
   "data-testid": "desktop-dashboard-header",
   style: {
    height: `${g?i.D:i.O}px`,
    WebkitAppRegion: g ? "no-drag" : "drag",
    ...g && {
     marginRight: `${i.y}px`
    }
   },
   className: (0, a.P)("flex select-none", g ? (0, a.P)("items-start bg-default p-4", e ? "rounded-t-none" : "rounded-t-lg") : (0, a.P)("items-center bg-secondary pr-2", p && "pr-[calc(9rem/var(--desktop-zoom-factor,1))]")),
   children: (0, t.jsxs)("div", {
    className: "flex w-full min-w-0 items-center gap-1",
    children: [(0, t.jsx)("div", {
     className: "flex flex-1 min-w-0 items-center gap-2",
     children: y(_.left)
    }), N && (0, t.jsx)("div", {
     className: "relative flex-1 min-w-0",
     children: y(_.center)
    }), (0, t.jsx)("div", {
     className: "flex flex-1 min-w-0 items-center justify-end gap-1",
     children: y(_.right)
    })]
   })
  })
 }

 function S() {
  return Array.from(document.querySelectorAll('[data-app-overlay]:not([data-state="closed"])'))
 }
 e.s(["DesktopContentWrapper", 0, function({
  isDesktop: e,
  children: c,
  banner: u
 }) {
  let m = (0, l.I)(e),
   f = (0, o.L)(),
   p = (0, n.useRef)(null),
   h = (0, n.useRef)(null),
   [x, g] = (0, n.useState)(!1),
   v = !!u;
  return ((0, s.f)(e), (0, n.useLayoutEffect)(() => {
   let e;
   if (!m) return;
   let t = () => {
    let t = S().length > 0;
    t !== e && (e = t, (0, d.X)("command", {
     type: "overlayChanged",
     open: t
    }))
   };
   t();
   let a = new MutationObserver(t),
    n = () => t();
   window.addEventListener("otter-app-overlay-changed", n), a.observe(document.body, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["data-app-overlay", "data-state"]
   });
   let i = (0, d.X)("onEvent", e => {
    if ("dismissRequested" !== e.type) return;
    let t = S().at(-1);
    if (t) {
     if (t.hasAttribute("data-app-overlay-clickable")) return void t.click();
     t.dispatchEvent(new Event("pointerdown", {
      bubbles: !0,
      composed: !0
     }))
    }
   });
   return () => {
    a.disconnect(), window.removeEventListener("otter-app-overlay-changed", n), "function" == typeof i && i(), (0, d.X)("command", {
     type: "overlayChanged",
     open: !1
    })
   }
  }, [m]), (0, n.useEffect)(() => {
   if (e) return f(!0), () => f(!1)
  }, [e, f]), (0, n.useEffect)(() => {
   let t;
   if (!e) return;
   let a = 0,
    n = () => {
     if (p.current?.childElementCount) {
      a = requestAnimationFrame(() => {
       t = setTimeout(() => {
        (0, d.Y)("setSurfaceReady", {
         surface: "content"
        }), (0, r.$)(!0, !0)
       }, 0)
      });
      return
     }
     a = requestAnimationFrame(n)
    };
   return a = requestAnimationFrame(() => {
    a = requestAnimationFrame(() => {
     n()
    })
   }), () => {
    (0, r.$)(!1), cancelAnimationFrame(a), t && clearTimeout(t)
   }
  }, [e]), (0, n.useLayoutEffect)(() => {
   if (!m || !v) return void g(!1);
   let e = h.current;
   if (!e) return void g(!1);
   let t = () => {
    let t = e.getBoundingClientRect().height > 0;
    g(e => e === t ? e : t)
   };
   if (t(), "u" < typeof ResizeObserver) return;
   let a = new ResizeObserver(t);
   return a.observe(e), () => a.disconnect()
  }, [m, v]), e) ? (0, t.jsxs)("div", {
   className: "bg-secondary h-screen flex flex-col w-full min-w-0",
   style: {
    paddingBottom: `${i.y}px`,
    paddingTop: m ? `${i.z}px` : 0
   },
   "data-testid": "desktop-content-wrapper",
   children: [u && m ? (0, t.jsx)("div", {
    ref: h,
    "data-testid": "desktop-content-banner",
    className: "overflow-hidden rounded-t-lg",
    style: {
     marginRight: `${i.y}px`
    },
    children: u
   }) : u, (0, t.jsx)(C, {
    bannerAbove: x
   }), (0, t.jsx)("div", {
    ref: p,
    className: (0, a.P)("relative rounded-xl bg-default flex flex-col flex-1 min-w-0", m && "rounded-t-none"),
    style: {
     marginRight: `${i.y}px`,
     overflow: "hidden"
    },
    children: c
   })]
  }) : (0, t.jsx)(t.Fragment, {
   children: c
  })
 }], 428198)
}, 703194, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(538863),
  n = e.i(899824),
  i = e.i(702790),
  r = e.i(681022);
 e.s(["f", 0, function() {
  return (0, t.jsx)("div", {
   className: "h-full flex items-center gap-1 w-[48px] mx-2",
   children: (0, t.jsx)(i.default, {
    "data-testid": "otter-logo",
    "aria-label": "Otter homepage link",
    href: `/${r.J.HOME}`,
    className: "w-fit transition-all duration-100 relative [-webkit-app-region:no-drag]",
    children: (0, t.jsx)(a.f, {
     "data-testid": "otter-logo",
     className: "text-primary ease-out max-h-[29px] transition-[height,width] w-[48px] [-webkit-app-region:no-drag]",
     style: {
      transitionDuration: `${r.A}ms`
     },
     onClick: () => {
      (0, n.z)("Navigate_Home", {
       UIElementID: "navBarHome",
       NavBarState: "wide"
      })
     },
     width: 48
    })
   })
  })
 }])
}, 812048, e => {
 "use strict";
 var t = e.i(146524),
  a = e.i(931826);
 e.s(["AppBlockPromoRoot", 0, function(e) {
  let {
   disableAutoShow: n = !1
  } = e, {
   execWithAppBlockPromo: i
  } = (0, a.f)(), r = (0, t.useRef)(!1);
  return (0, t.useEffect)(() => {
   if (n || r.current) return;
   let e = setTimeout(() => {
    i()
   }, 0);
   return () => clearTimeout(e)
  }, [n, i]), null
 }])
}, 577851, 62198, 137987, 759694, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(441597),
  n = e.i(144499),
  i = e.i(124447),
  r = e.i(609311),
  s = e.i(146524),
  l = e.i(341331),
  o = e.i(123040),
  d = e.i(453484),
  c = e.i(538863),
  u = e.i(642112),
  m = e.i(706816),
  f = e.i(215435),
  p = e.i(899824),
  h = e.i(824504),
  x = e.i(592116),
  g = e.i(342429);
 e.i(132248);
 var v = e.i(532700),
  b = e.i(953470),
  _ = e.i(377540);
 let j = function() {
  let {
   isDesktop: e
  } = (0, m.z)(), a = (0, x.r)("app-promotion.banner"), n = (0, h.y)(v.f);
  if (e || !(0, u.G)() || (0, _.G)()) return null;
  let i = () => {
    (0, p.z)("General_ButtonAction", {
     UIElementID: f.vw.useApp,
     Screen: f.Uc.mobileCrossPromote
    }), (0, b.L)(e => e.open(g.C, "_self"))
   },
   r = (0, t.jsx)("div", {
    className: "w-[44px] h-[44px] flex justify-center items-center bg-default rounded-lg",
    children: (0, t.jsx)(c.f, {
     className: "text-primary",
     size: 29
    })
   });
  return n ? (0, t.jsx)(o.f, {
   tone: "info",
   className: (0, d.P)("items-center py-2 pl-2 bg-primary text-on-primary [&_button:active]:bg-palette-gray-900 [&_button:hover]:bg-palette-gray-900 [&_button]:bg-inverse [&_button]:text-on-inverse", "[&>div>div]:py-0 [&>div>div:first-child]:flex-1 [&>div>div:last-child]:w-auto"),
   description: (0, t.jsxs)("span", {
    className: "flex items-center gap-2",
    children: [r, a("title")]
   }),
   actions: [{
    label: a("useApp"),
    onClick: i,
    testid: "use-app"
   }]
  }) : (0, t.jsxs)("div", {
   className: "w-full h-[66px] flex justify-start items-center bg-primary p-3",
   children: [r, (0, t.jsx)("div", {
    className: "text-on-primary font-sm font-semibold pl-2",
    children: a("title")
   }), (0, t.jsx)(l.f, {
    className: "rounded-full h-[36px] font-semibold bg-inverse text-on-inverse hover:bg-palette-gray-900 ml-auto",
    variant: "primary",
    onClick: i,
    children: a("useApp")
   })]
  })
 };
 var y = e.i(84016),
  N = e.i(832531),
  w = e.i(469171),
  k = e.i(165215),
  E = e.i(654813),
  C = e.i(565729),
  S = e.i(264246),
  I = e.i(538627),
  T = e.i(808211);
 let A = e.i(92773).f,
  z = e.i(529515).f,
  P = e.i(648285).f,
  O = e.i(468675).f;
 var D = e.i(461945),
  M = e.i(233591),
  L = e.i(183787);
 let R = ({
   action: e,
   __scopeBanner: a,
   ...n
  }) => {
   let {
    actionVariant: i = "primary"
   } = e;
   return "secondary" === i ? (0, t.jsx)(M.y, {
    action: e,
    __scopeBanner: a,
    ...n
   }) : (0, t.jsx)(M.N, {
    action: e,
    ...n
   })
  },
  F = (0, s.forwardRef)(({
   actions: e,
   buttonProps: a,
   asChild: n,
   className: i,
   children: r,
   ...s
  }, l) => {
   let o = n ? D.M : "div",
    {
     __scopeBanner: c
    } = s,
    {
     rootTestid: u
    } = (0, L.D)("Banner", c),
    [m, f] = e ?? [],
    p = `${u}-${m?.testid??"action1"}`,
    h = `${u}-${f?.testid??"action2"}`;
   return (0, t.jsx)(o, {
    ref: l,
    className: (0, d.P)("flex", "flex-row", "gap-2", i),
    ...s,
    children: r ?? (0, t.jsxs)(t.Fragment, {
     children: [m && (0, t.jsx)(R, {
      action: m,
      "data-testid": p,
      __scopeBanner: c,
      ...a
     }), f && (0, t.jsx)(R, {
      action: f,
      "data-testid": h,
      __scopeBanner: c,
      ...a
     })]
    })
   })
  });
 var U = e.i(139052);
 let H = Object.entries(U.f).map(([e, t], a) => ({
   breakpoint: e,
   query: `(min-width: ${t})`,
   order: a
  })),
  $ = () => {
   let e = {};
   for (let {
     breakpoint: t,
     query: a
    }
    of H) e[t] = window.matchMedia(a).matches;
   return e
  };

 function B(e) {
  let t = null;
  for (let {
    breakpoint: a
   }
   of H) {
   if (!e[a]) break;
   t = a
  }
  return t
 }
 let W = Object.fromEntries(Object.keys(U.f).map((e, t) => [e, t]));
 var q = e.i(296698),
  G = e.i(331129),
  V = e.i(936088);
 let K = {
   color: "accent",
   align: "center"
  },
  Q = (0, d.F)({
   base: "w-full flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-2 py-3",
   variants: {
    color: {
     black: "bg-palette-gray-950",
     accent: "bg-primary",
     green: "bg-palette-green-700",
     yellow: "bg-palette-yellow-700",
     red: "bg-palette-red-700",
     gray: "bg-palette-gray-200",
     lightBlue: "bg-palette-blue-200",
     lightGreen: "bg-palette-green-200",
     lightYellow: "bg-palette-yellow-200",
     lightRed: "bg-palette-red-200"
    },
    align: {
     center: "px-4 md:justify-center md:px-12",
     left: "px-4 md:pr-14"
    }
   },
   defaultVariants: K
  }),
  Y = {
   black: "inverse",
   accent: "onColor",
   green: "onColor",
   yellow: "base",
   red: "onColor",
   gray: "base",
   lightBlue: "base",
   lightGreen: "base",
   lightYellow: "base",
   lightRed: "base"
  },
  Z = {
   black: "themeInverse",
   accent: "fixedOnColor",
   green: "fixedOnColor",
   yellow: "base",
   red: "fixedOnColor",
   gray: "base",
   lightBlue: "base",
   lightGreen: "base",
   lightYellow: "base",
   lightRed: "base"
  },
  J = e => {
   let {
    color: a,
    children: n
   } = e, {
    bannerClose: i,
    bannerContent: r,
    bannerIcon: s,
    bannerInlineAction: l,
    bannerProminentAction: o
   } = (0, V.f)(n, {
    bannerClose: A,
    bannerContent: z,
    bannerIcon: P,
    bannerInlineAction: O,
    bannerProminentAction: F
   });
   return (0, t.jsxs)(t.Fragment, {
    children: [(0, G.Z)(s, {
     color: Y[a],
     className: "w-5 h-5"
    }), (0, t.jsxs)("div", {
     className: "flex flex-row items-center gap-3 flex-wrap",
     children: [(0, G.Z)(r, {
      color: Y[a],
      className: "inline",
      children: (0, t.jsxs)(t.Fragment, {
       children: [r?.props.children, (0, G.Z)(l, {
        color: Y[a],
        className: "inline ml-1",
        variant: "underline"
       })]
      })
     }), (0, G.Z)(o, {
      buttonProps: (0, G.E)({
       className: "rounded-[10px]",
       size: "sm"
      }, o?.props.buttonProps)
     })]
    }), (0, G.Z)(i, {
     className: "absolute h-full right-2",
     color: Y[a]
    })]
   })
  },
  X = e => {
   let {
    color: a,
    children: n
   } = e, {
    bannerClose: i,
    bannerContent: r,
    bannerInlineAction: s,
    bannerProminentAction: l
   } = (0, V.f)(n, {
    bannerClose: A,
    bannerContent: z,
    bannerInlineAction: O,
    bannerProminentAction: F
   });
   return (0, t.jsxs)(t.Fragment, {
    children: [(0, G.Z)(r, {
     color: Y[a],
     className: "flex flex-col gap-1 pr-10"
    }), (0, G.Z)(s, {
     color: Y[a],
     variant: "underline"
    }), (0, G.Z)(l, {
     className: "flex-row flex-wrap pt-0.5",
     buttonProps: (0, G.E)({
      className: "rounded-[10px]",
      size: "sm"
     }, l?.props.buttonProps)
    }), (0, G.Z)(i, {
     className: "absolute right-4 top-3",
     color: Y[a]
    })]
   })
  },
  ee = (0, s.forwardRef)((e, a) => {
   let n = function(e) {
     var t, a, n, i;
     let {
      lt: r,
      lte: l,
      gt: o,
      gte: d
     } = e, c = function() {
      let [e, t] = (0, s.useState)(B($()));
      return (0, s.useLayoutEffect)(() => {
       let e = $();
       t(B(e));
       let a = H.map(({
        breakpoint: a,
        query: n
       }) => {
        var i, r;
        return i = window.matchMedia(n), r = n => {
         e[a] = n.matches, t(B(e))
        }, i.addEventListener("change", r), () => i.removeEventListener("change", r)
       });
       return () => a.forEach(e => {
        e?.()
       })
      }, []), e
     }(), u = !r || !c || 0 > (t = c, a = r, W[t] - W[a]), m = !l || u || c === l, f = !o || !!c && (n = c, i = o, W[n] - W[i] > 0), p = !d || f || c === d;
     return u && m && f && p
    }({
     lt: "md"
    }),
    i = {
     ...K,
     ...e
    },
    {
     color: r,
     align: l,
     className: o,
     ...c
    } = i;
   return (0, t.jsx)(q.f, {
    ref: a,
    className: (0, d.P)(Q({
     color: r,
     align: l
    }), o),
    contentColor: Y[r],
    secondaryActionTone: Z[r],
    ...c,
    children: n ? (0, t.jsx)(X, {
     ...i
    }) : (0, t.jsx)(J, {
     ...i
    })
   })
  });
 ee.Content = z, ee.Close = A, ee.Icon = P, ee.InlineAction = O, ee.ProminentActions = F;
 let et = (0, s.createContext)(!1),
  ea = {
   yellow: "warning",
   lightYellow: "warning",
   red: "danger",
   lightRed: "danger"
  };

 function en({
  color: e,
  align: a,
  icon: n,
  title: i,
  description: r,
  actions: l,
  onDismiss: d,
  onClick: c,
  "data-testid": u
 }) {
  return (0, s.useContext)(et) ? (0, t.jsx)(o.f, {
   tone: ea[e] ?? "info",
   align: a,
   icon: n,
   title: i,
   description: r,
   actions: l,
   onDismiss: d,
   onClick: c,
   "data-testid": u
  }) : (0, t.jsxs)(ee, {
   "data-testid": u,
   color: e,
   ...a && {
    align: a
   },
   ...c && {
    onClick: c,
    className: "cursor-pointer"
   },
   children: [(0, t.jsx)(ee.Icon, {
    icon: n
   }), (0, t.jsx)(ee.Content, {
    title: i,
    description: r
   }), l && (0, t.jsx)(ee.ProminentActions, {
    actions: l
   }), d && (0, t.jsx)(ee.Close, {
    onClick: d
   })]
  })
 }

 function ei(e) {
  return Math.max(0, E.c - (e ?? 0))
 }

 function er() {
  let e = (0, x.r)("banner.bizCCTrialImportLimit"),
   {
    data: a
   } = (0, N.f)((0, C.f)()),
   {
    adminStatus: n
   } = (0, I.f)(),
   {
    confirmAndConvertTrial: i
   } = (0, k.f)();
  if ((0, S.f)({
    enabled: !!a,
    onTrack: () => {
     (0, p.z)((0, f._A)({
      UIElementID: f.vw.bizTrialImportLimit
     }))
    }
   }), !a) return null;
  let r = ei(a.import_usage),
   s = n?.isAdmin ?? !1;
  return (0, t.jsx)(en, {
   "data-testid": "biz-cc-trial-import-limit-banner",
   color: "accent",
   icon: (0, t.jsx)(y.f, {}),
   description: e("description", {
    remaining: r
   }),
   actions: s ? [{
    label: e("upgrade"),
    onClick: () => {
     (0, p.z)((0, f.bv)({
      UIElementID: f.vw.bizTrialImportLimit,
      UIInteractionType: f.iJ.primaryActivate
     })), i({
      checkoutEntryPoint: f.dt.banner,
      entryPointName: "trialImportLimitBanner"
     })
    }
   }] : void 0
  })
 }
 e.s(["A", 0, et, "s", 0, en], 62198);
 var es = e.i(546691),
  el = e.i(437086),
  eo = e.i(562208),
  ed = e.i(285728),
  ec = e.i(276508);

 function eu(e) {
  return e ? f.uf.paymentMethodExpired : f.uf.paymentMethodAboutToExpire
 }

 function em() {
  let e = (0, x.r)("banner.creditCard"),
   a = (0, el.useRouter)(),
   {
    data: n
   } = (0, N.f)((0, ed.f)()),
   i = (0, s.useRef)(!1),
   r = (0, T.G)(n?.payment_methods),
   l = (0, T.S)(n?.payment_methods),
   o = r?.expired ?? !1;
  if ((0, s.useEffect)(() => {
    r && !i.current && (i.current = !0, (0, p.z)((0, f.gT)({
     InvoluntaryChurnNotificationBannerAction: f.Nh.bannerShown,
     InvoluntaryChurnNotificationBannerType: eu(o)
    })))
   }, [r, o]), !r) return null;
  let d = o ? e("expired") : e("expiringSoon", {
   days: l ?? 0
  });
  return (0, t.jsx)(en, {
   color: o ? "red" : "yellow",
   "data-testid": "credit-card-banner",
   icon: (0, t.jsx)(es.f, {}),
   description: d,
   actions: [{
    testid: "update-credit-card",
    label: e("updateCard"),
    onClick: () => {
     (0, p.z)((0, f.gT)({
      InvoluntaryChurnNotificationBannerAction: f.Nh.bannerClicked,
      InvoluntaryChurnNotificationBannerType: eu(o)
     })), a.push(`${eo.H.SETTINGS_PLAN}?update_payment=add`)
    },
    size: "md"
   }]
  })
 }
 var ef = e.i(907811);

 function ep() {
  let e = (0, el.useRouter)(),
   a = (0, x.r)("banner.customTemplateLimit"),
   {
    data: n
   } = (0, N.f)((0, C.f)()),
   {
    workspace: i,
    adminStatus: r
   } = (0, I.f)(),
   l = n?.meeting_types,
   o = n?.plan_type;
  if ((0, s.useEffect)(() => {
    l && o && null !== l.quota && l.consumed >= .8 * l.quota && (0, p.z)((0, f._A)({
     HasReached: l.at_limit,
     UIElementID: f.vw.customTemplateLimit,
     LimitUsage: l.consumed,
     LimitQuota: l.quota,
     UpgradePlanType: (0, ef.K)(o).upgradePlan,
     IsAdmin: r?.isAdmin ?? !1
    }))
   }, [l?.consumed, l?.quota, l?.at_limit, o, r?.isAdmin]), !l || null === l.quota || !o) return null;
  let {
   consumed: d,
   quota: c,
   at_limit: u
  } = l, {
   name: m,
   url: h
  } = (0, ef.K)(o), g = !!i && !!r && (r.isAdmin || "basic" === i.workspace_type) && !i.settings?.sales_assisted, v = a.rich(u ? "usageLimitReached" : "approachingUsageLimit", {
   consumed: d,
   quota: c,
   planToUpgrade: m,
   b: e => (0, t.jsx)("b", {
    children: e
   })
  }), b = a(g ? "upgrade" : "requestUpgrade");
  return (0, t.jsx)(en, {
   color: "accent",
   "data-testid": "custom-template-limit-banner",
   icon: (0, t.jsx)(es.f, {}),
   description: v,
   actions: g ? [{
    testid: "upgrade-meeting-type",
    label: b,
    onClick: () => {
     (0, p.z)((0, f.bv)({
      UIElementID: f.vw.customTemplateLimit,
      UIInteractionType: f.iJ.primaryActivate,
      IsAdmin: r?.isAdmin ?? !1
     })), "Enterprise" === m ? window.open(h, "_blank") : e.push(h)
    }
   }] : void 0
  })
 }
 var eh = e.i(534992),
  ex = e.i(32247);
 let eg = "cxAdminBanner";

 function ev() {
  let e = (0, x.r)("banner.cxAdmin"),
   a = (0, s.useRef)(!1),
   {
    logout: n,
    isLoggingOut: i
   } = (0, ex.f)({
    reason: f.En.userInitiated,
    hardNavigate: !0
   });
  return (0, s.useEffect)(() => {
   a.current || (a.current = !0, (0, p.z)((0, f._A)({
    UIElementID: eg
   })))
  }, []), (0, t.jsx)("div", {
   className: "w-full h-[50px] flex justify-start items-center bg-palette-red-700 p-3",
   "data-testid": "cx-admin-banner",
   children: (0, t.jsxs)("div", {
    className: "flex items-center",
    children: [(0, t.jsx)(y.f, {
     size: 24,
     className: "text-on-primary"
    }), (0, t.jsxs)("div", {
     className: "text-on-primary text-sm pl-2",
     children: [e("description"), " ", (0, t.jsx)("button", {
      className: "underline font-semibold",
      onClick: () => {
       (0, p.z)((0, f.bv)({
        UIElementID: eg,
        UIInteractionType: f.iJ.primaryActivate
       })), (0, p.B)(), n()
      },
      disabled: i,
      "data-testid": "end-session",
      children: e("endSession")
     })]
    })]
   })
  })
 }
 var eb = e.i(316057),
  e_ = e.i(491969),
  ej = e.i(376217),
  ey = e.i(472293),
  eN = e.i(491482),
  ew = e.i(593225),
  ek = e.i(410280);

 function eE() {
  let e = (0, x.r)("banner.emailVerification"),
   [a, n] = (0, s.useState)(!1),
   {
    mutateAsync: i
   } = function({
    onSuccess: e,
    onError: t
   } = {}) {
    return (0, eN.f)({
     mutationFn: async ({
      userid: e,
      query_params: t
     }) => {
      let a = t ? decodeURIComponent(t) : "",
       n = (0, u.y)() && new URLSearchParams(a).has("new_onboarding") ? encodeURIComponent(`${a}&${ew.c}=true`) : t;
      return (await ey.CY({
       query: {
        userid: e,
        query_params: n
       },
       throwOnError: !0
      })).data
     },
     onSuccess: e,
     onError: t
    })
   }({
    onSuccess: () => {
     (0, eb.a)((0, t.jsx)(e_.r, {
      altText: e("resendEmailSuccess"),
      description: e("resendEmailSuccess")
     })), n(!0)
    },
    onError: e => {
     (0, eb.a)((0, t.jsx)(e_.F, {
      description: e.message
     }))
    }
   }),
   {
    data: r
   } = (0, N.f)((0, eh.G)());
  (0, s.useEffect)(() => {
   (0, p.z)((0, f.Zz)())
  }, []);
  let l = async () => {
   (0, p.z)((0, f.x_)()), r?.userid && await i({
    userid: r.userid.toString()
   })
  };
  return a ? null : (0, t.jsx)(en, {
   color: "lightBlue",
   align: "left",
   "data-testid": "email-verification-banner",
   icon: (0, t.jsx)(es.f, {}),
   description: e("description"),
   actions: [{
    testid: "resend-email",
    label: e("resendEmail"),
    onClick: l
   }]
  })
 }
 var eC = e.i(965296),
  eS = e.i(239896),
  eI = e.i(111558);
 let eT = (0, e.i(108186).N)("banners.conversation-history-30-day.dismissed", !1);

 function eA(e) {
  return e?.type === "conversation_history" && e?.is_time_based_archival === !0
 }

 function ez(e, t) {
  if ("conversation_history" === e) return t ? "conversationHistory30Day" : "conversationHistoryCount"
 }

 function eP(e, t) {
  switch (e) {
   case "conversation_history":
    return "conversationHistoryLimit";
   case "monthly_import":
    return t ? "lifetimeImport" : "monthlyImport";
   case "transcript_limit_minute":
    return "monthlyMinuteLimit";
   case "vocab_limit":
    return "vocabLimits"
  }
 }

 function eO(e, t) {
  return e >= t ? "limitReached" : "limitApproaching"
 }

 function eD() {
  let e = (0, x.r)("banner.featureLimit"),
   a = (0, x.B)(),
   {
    data: n
   } = (0, N.f)((0, C.f)()),
   {
    data: i
   } = (0, N.f)((0, eS.f)()),
   {
    workspace: r,
    adminStatus: l
   } = (0, I.f)(),
   {
    getOneClickCheckoutConfig: o,
    tryOpenPaywallDialog: d
   } = (0, eI.w)(),
   c = (0, h.F)(eT),
   u = (i?.feature_limit_notifications ?? [])[0],
   m = u?.is_time_based_archival === !0,
   g = eA(u),
   v = n?.plan_type,
   b = !!n && (0, T.c)(n),
   _ = !!n && (0, T.m)(n),
   j = n?.cycle_end_at,
   w = (0, s.useRef)(!1),
   k = u?.upgrade_plan ?? "premium",
   E = (0, s.useMemo)(() => o(k, !0), [k, o]);
  if ((0, s.useEffect)(() => {
    u && v && !w.current && (w.current = !0, (0, p.z)((0, f._A)({
     PremiumFeature: eP(u.type, b),
     PremiumSubFeature: ez(u.type, m),
     LimitStatus: eO(u.usage, u.limit)
    })))
   }, [u, v, b, m]), !u || !n) return null;
  let {
   type: S,
   usage: A,
   limit: z,
   upgrade_plan: P
  } = u, O = e("premium" === P ? "planName.pro" : "planName.business"), D = A >= z, M = Math.max(0, z - A), L = j ? a.dateTime(new Date(j * eC.d), {
   month: "long",
   day: "numeric"
  }) : "", R = _ ? "pro" : "basic", F = r?.settings?.sales_assisted ?? !1, U = !!r && "basic" !== r.workspace_type && !l?.isAdmin, H = !F && !U, $ = eP(S, b), B = ez(S, m), W = E.showReactivateText ? e("reactivate") : "cc-trials" === E.dialogType ? e("tryFree") : e("upgrade"), q = () => {
   if ((0, p.z)((0, f.Mu)({
     UpgradePlanType: P,
     PremiumFeature: $,
     PremiumSubFeature: B,
     LimitStatus: eO(A, z),
     LimitUsage: A,
     UpgradeTrigger: f.wR.banner
    })), d({
     config: E,
     premiumFeature: $,
     checkoutEntryPoint: f.dt.banner
    })) return;
   let e = "premium" === P ? eo.H.PURCHASE_PRO_PLAN : eo.H.PURCHASE_TEAM_PLAN;
   window.open(e, "_blank")
  };
  return (0, t.jsx)(en, {
   "data-testid": "feature-limit-banner",
   color: "accent",
   onClick: H ? q : void 0,
   icon: (0, t.jsx)(y.f, {}),
   ...(() => {
    let t = D ? "reached" : "approaching";
    switch (S) {
     case "conversation_history": {
      if (m) return {
       title: e("basic.conversationStorage.timeBased.title", {
        days: eC.X
       }),
       description: e("basic.conversationStorage.timeBased.description", {
        plan: O
       })
      };
      let a = `basic.conversationStorage.${t}`,
       n = {
        remaining: M,
        plan: O
       };
      return {
       title: e(`${a}.title`, n),
       description: e(`${a}.description`, n)
      }
     }
     case "monthly_import": {
      let a = `${R}.import.${t}`,
       n = {
        remaining: M,
        plan: O,
        cycleResetDate: L
       };
      return {
       title: e(`${a}.title`, n),
       description: e(`${a}.description`, n)
      }
     }
     case "transcript_limit_minute": {
      let a = `${R}.accountMinutes.${t}`,
       n = {
        remaining: M,
        plan: O,
        cycleResetDate: L
       };
      return {
       title: e(`${a}.title`, n),
       description: e(`${a}.description`, n)
      }
     }
     case "vocab_limit": {
      let a = `${R}.vocab.${t}`,
       n = {
        remaining: M,
        plan: O
       };
      return {
       title: e(`${a}.title`, n),
       description: e(`${a}.description`, n)
      }
     }
     default:
      return {
       title: "", description: ""
      }
    }
   })(),
   actions: H ? [{
    label: W,
    onClick: e => {
     e?.stopPropagation(), q()
    },
    actionVariant: "secondary"
   }] : void 0,
   onDismiss: g ? e => {
    e?.stopPropagation(), c(!0)
   } : void 0
  })
 }
 var eM = e.i(39392),
  eL = e.i(450232),
  eR = e.i(823314),
  eF = e.i(755027);
 let eU = ["google_calendar_reconnect", "microsoft_calendar_reconnect"],
  eH = ["conversation_minute_limit", "conversation_minute_limit_threshold", "workspace_member_limit", "workspace_member_limit_biz_admin", "workspace_member_limit_biz_admin_threshold", "workspace_member_limit_biz_member", "workspace_member_limit_biz_member_threshold", "workspace_member_limit_pro_admin", "workspace_member_limit_pro_admin_threshold", "account_minute_limit_admin", "account_minute_limit_notify_admin", "account_minute_limit_member", "account_minute_limit_admin_threshold", "account_minute_limit_notify_admin_threshold", "account_minute_limit_member_threshold", "vocab_limit_admin", "vocab_limit_notify_admin", "vocab_limit_admin_threshold", "vocab_limit_notify_admin_threshold", "vocab_limit_member_threshold", "vocab_limit_member", "import_limit_member_threshold", "import_limit_member", "import_limit_admin", "import_limit_notify_admin", "import_limit_admin_threshold", "import_limit_notify_admin_threshold", "crm_limit_pro_admin", "crm_limit_pro_member", "crm_limit_biz_admin", "crm_limit_biz_admin_threshold", "crm_limit_biz_member", "crm_limit_biz_member_threshold"],
  e$ = ["credit_card_expiry", "credit_card_expiry_lower_priority", "inactive_banner_notification_template", "credit_card_expiry_unit_test", "dual_ios_web_subscription", ...eU, ...eH];

 function eB() {
  let e = (0, x.r)("banner.generic"),
   a = (0, ej.d)(),
   {
    userId: n
   } = (0, eL.f)(),
   {
    data: i,
    isLoading: r
   } = (0, N.f)((0, eM.f)()),
   {
    data: l
   } = (0, N.f)((0, C.f)()),
   {
    mutate: o
   } = function({
    onSuccess: e
   }) {
    return (0, eN.f)({
     mutationFn: async ({
      bannerId: e
     }) => (await (0, ey.cP)({
      body: {
       banner_id: e.toString()
      },
      throwOnError: !0
     })).data,
     onSuccess: e
    })
   }({
    onSuccess: () => {
     a.invalidateQueries({
      queryKey: (0, eM.f)().queryKey
     })
    }
   }),
   d = (0, el.useRouter)(),
   {
    getOneClickCheckoutConfig: c,
    tryOpenPaywallDialog: u
   } = (0, eI.w)(),
   m = i?.banner_content,
   h = i?.banner_id,
   g = m?.banner_type,
   v = i?.banner_style ?? "info",
   _ = !!g && eU.includes(g),
   j = "google_calendar_reconnect" === g,
   w = () => {
    a.invalidateQueries({
     queryKey: ["my_agenda"]
    }), (0, eb.a)((0, t.jsx)(e_.e, {
     description: e("reconnect_success")
    })), V()
   },
   k = e => {
    (0, eb.a)((0, t.jsx)(e_.F, {
     description: e.message,
     showCloseIcon: !0
    }), {
     duration: 5e3
    })
   },
   {
    connectGoogleCalendar: E,
    isPendingGoogleCalendar: S,
    isConnectingGoogleCalendar: I
   } = (0, eR._)({
    userid: n,
    screen: f.Uc.home,
    requestedPermissions: {
     contacts: !1
    },
    onSuccess: w,
    onError: k
   }),
   {
    connectMicrosoftCalendar: A,
    isConnectingMicrosoftCalendar: z
   } = (0, eF.f)({
    userid: n,
    screen: f.Uc.home,
    onSuccess: w,
    onError: k
   }),
   P = S || I || z,
   O = i?.dismissible ?? m?.dismissible ?? !1,
   D = function(e) {
    switch (e) {
     case "warning":
      return "lightYellow";
     case "info":
      return "lightBlue";
     default:
      return "lightRed"
    }
   }(v),
   M = "info" === v ? y.f : es.f,
   L = function(e) {
    if (!e?.banner_content?.body?.content?.segments) return null;
    let a = e.banner_content.body.content.segments,
     n = [];
    for (let e = 0; e < a.length; e++) {
     let i = a[e];
     "plain" === i.type ? n.push((0, t.jsx)(s.Fragment, {
      children: i.text
     }, e)) : n.push((0, t.jsx)("b", {
      children: i.text
     }, e))
    }
    return n
   }(i ?? {}),
   R = e => {
    try {
     return new URL(e).pathname
    } catch {
     return e
    }
   },
   F = m?.button?.action,
   U = F?.target?.url,
   H = m?.button?.text && F?.type === "url" && U,
   $ = !!U && R(U).includes("purchase"),
   B = !!g && eH.includes(g),
   W = !!l && (0, T.c)(l),
   q = l && (0, T.m)(l) ? "team" : "premium",
   G = (0, s.useMemo)(() => B ? c(q, !0) : null, [B, q, c]);
  (0, s.useEffect)(() => {
   g && (0, p.z)((0, f._A)({
    UIElementID: g
   }))
  }, [g]);
  let V = e => {
    e?.stopPropagation(), h && o({
     bannerId: h
    })
   },
   K = () => {
    if (!((g && (0, p.z)((0, f.bv)({
      UIElementID: g,
      UIInteractionType: f.iJ.primaryActivate
     })), G && $) && u({
      config: G,
      premiumFeature: g ? g.startsWith("import_limit") ? W ? "lifetimeImport" : "monthlyImport" : g.startsWith("vocab_limit") ? "vocabLimits" : g.startsWith("account_minute_limit") ? "monthlyMinuteLimit" : g.startsWith("workspace_member_limit") ? "workspaceMemberLimit" : null : null,
      checkoutEntryPoint: f.dt.banner
     }))) U && (e => {
     let t = R(e);
     switch (t) {
      case "/setting/plan":
       d.push(`${eo.H.SETTINGS_PLAN}?update_payment=add`);
       break;
      case "/sales":
       window.open(`${e}?utm_content=${encodeURIComponent("SS Bus Admins")}`, "_blank");
       break;
      default:
       t.includes("purchase") ? window.open(t, "_blank") : e.includes("help.otter.ai") ? (0, b.L)(t => t.open(e, "_blank")) : d.push(t)
     }
    })(U)
   };
  return !r && m && L ? (0, t.jsx)(en, {
   "data-testid": "generic-banner",
   color: B ? "accent" : D,
   align: "center",
   onClick: H ? K : void 0,
   icon: B ? (0, t.jsx)(y.f, {}) : (0, t.jsx)(M, {}),
   description: L,
   actions: _ && g ? [{
    label: m.button?.text || e("reconnect"),
    className: "justify-center bg-palette-gray-0",
    variant: "outlineNeutral",
    disabled: P,
    loading: P,
    onClick: e => {
     e?.stopPropagation(), (0, p.z)((0, f.bv)({
      UIElementID: g,
      UIInteractionType: f.iJ.primaryActivate
     }));
     try {
      j ? E() : A()
     } catch (e) {
      k(e)
     }
    }
   }] : m.button?.text && H ? [{
    label: (() => {
     if ($) {
      if (G?.dialogType === "cc-trials") return e("tryFree");
      if (G?.showReactivateText) return e("reactivate")
     }
     return m?.button?.text ?? ""
    })(),
    onClick: e => {
     e?.stopPropagation(), K()
    }
   }] : void 0,
   onDismiss: O ? V : void 0
  }) : null
 }
 var eW = e.i(462037),
  eq = e.i(227520),
  eG = e.i(426331);

 function eV() {
  let e = (0, x.r)("banner.reverseTrial"),
   a = (0, x.B)(),
   {
    endAt: n,
    daysLeft: i
   } = (0, eq.W)(),
   {
    adminStatus: r
   } = (0, I.f)(),
   {
    getOneClickCheckoutConfig: s,
    tryOpenPaywallDialog: l
   } = (0, eI.w)(),
   o = (0, eG.f)();
  if ((0, S.f)({
    enabled: !!n,
    onTrack: () => {
     (0, p.z)((0, f._A)({
      UIElementID: f.vw.reverseTrialUpgrade,
      DaysLeft: i ?? void 0
     }))
    }
   }), !n) return null;
  let d = r?.isAdmin ?? !1,
   c = a.dateTime(n, {
    month: "long",
    day: "numeric"
   });
  return (0, t.jsx)(en, {
   "data-testid": "reverse-trial-banner",
   color: null !== i && i <= 2 ? "red" : "accent",
   icon: (0, t.jsx)(eW.f, {}),
   description: e("description", {
    daysLeft: i ?? 0,
    endDate: c
   }),
   actions: d ? [{
    testid: "reverse-trial-banner-keep-pro",
    label: e("upgrade"),
    onClick: () => {
     (0, p.z)((0, f.bv)({
      UIElementID: f.vw.reverseTrialUpgrade,
      UIInteractionType: f.iJ.primaryActivate,
      DaysLeft: i ?? void 0
     })), (0, p.z)((0, f.Mu)({
      UpgradeTrigger: "reverseTrial",
      UpgradePlanType: "premium",
      DaysLeft: i ?? void 0
     })), l({
      config: s(ec.Y.PREMIUM)
     }) || o(eo.H.PURCHASE_PRO_PLAN)
    }
   }] : void 0
  })
 }
 e.i(739495);
 var eK = e.i(139767),
  eQ = e.i(833581),
  eY = e.i(770926),
  eZ = e.i(610387),
  eJ = e.i(487716),
  eX = e.i(847740),
  e0 = e.i(538722),
  e1 = e.i(778733);

 function e2() {
  let {
   openZoomAuthorizationPage: e
  } = (0, eZ.f)(), a = (0, w.f)("zoom_rtms_reconnect_banner"), n = (0, x.r)("banner.zoomCompliance"), i = a ? e1.H.HAS_CLOSED_OR_CONNECTED_ZOOM_RTMS_BANNER : e1.H.HAS_CLOSED_OR_CONNECTED_ZOOM_COMPLIANCE_BANNER;
  return (0, s.useEffect)(() => {
   (0, p.z)((0, f._A)({
    UIElementID: f.vw.ZoomOAuth
   }))
  }, []), (0, t.jsxs)(ee, {
   "data-testid": "zoom-compliance-banner",
   className: "md:py-2",
   color: "black",
   children: [(0, t.jsx)(ee.Icon, {
    className: "size-6",
    icon: (0, t.jsx)(eK.f, {})
   }), (0, t.jsx)(ee.Content, {
    description: n("description", {
     virtualAssistantName: eQ.$
    })
   }), (0, t.jsx)(ee.ProminentActions, {
    actions: [{
     label: n("connect"),
     onClick: () => {
      (0, p.z)((0, f.bv)({
       UIElementID: f.vw.ZoomOAuth_Connect
      })), (0, e1.O)(i, !0), (0, p.z)((0, f.Cm)({
       Screen: "zoomBanner",
       ThirdPartyService: "zoom",
       ThirdPartyServiceCategory: "videoMeeting",
       ThirdPartyServiceOperation: "connect"
      })), e()
     },
     testid: "connect",
     className: "order-1 rounded-lg",
     size: "md",
     actionVariant: "primary"
    }, {
     label: n("learnMore"),
     onClick: () => {
      (0, p.z)((0, f.bv)({
       UIElementID: f.vw.ZoomOAuth_LearnMore
      })), window.open(g.N, "_blank")
     },
     testid: "learn-more",
     className: "order-0 rounded-lg",
     size: "md",
     actionVariant: "secondary"
    }]
   }), (0, t.jsx)(ee.Close, {
    onClick: () => {
     (0, e1.O)(i, !0)
    }
   })]
  })
 }
 let e4 = "cx-admin",
  e3 = "email-verification",
  e5 = "generic-banner",
  e8 = "custom-template-limit",
  e6 = "reverse-trial",
  e9 = "biz-cc-trial-import-limit",
  e7 = "zoom-compliance",
  te = "credit-card",
  tt = "feature-limit",
  ta = "app-promotion",
  tn = [e4, e3, te, e9, tt, e5, e8, e6, e7, ta];

 function ti() {
  let e = function() {
    let {
     status: e,
     isLoading: t
    } = function() {
     let {
      data: e,
      isLoading: t
     } = (0, N.f)((0, eh.G)());
     return {
      status: e?.user?.cx_login_request?.status ?? null,
      isLoading: t
     }
    }();
    return {
     canShow: "CX_LOGGED_IN_ACTIVE_SESSION" === e,
     isLoading: t
    }
   }(),
   a = function() {
    let e = (0, x.r)("auth.email_verify"),
     a = (0, ek.f)(),
     n = (0, s.useRef)(void 0),
     i = (0, ej.d)(),
     {
      data: r,
      isLoading: l
     } = (0, N.f)((0, eh.G)()),
     o = r?.userid,
     d = r?.user?.email_verified;
    return ((0, s.useEffect)(() => {
     a && void 0 !== o && !1 === d && i.invalidateQueries({
      queryKey: (0, eh.G)().queryKey
     })
    }, [a, i, o, d]), (0, s.useEffect)(() => {
     n.current = void 0
    }, [o]), (0, s.useEffect)(() => {
     if (void 0 === o || void 0 === d) return;
     let a = n.current;
     n.current = d, !1 === a && !0 === d && (0, eb.a)((0, t.jsx)(e_.r, {
      altText: e("email_verified"),
      description: e("email_verified")
     }))
    }, [d, o, e]), l || r?.user?.email_verified) ? {
     canShow: !1,
     isLoading: l
    } : {
     canShow: !0,
     isLoading: l
    }
   }(),
   n = function() {
    let {
     data: e,
     isLoading: t
    } = (0, N.f)((0, eM.f)());
    if (t || !e?.banner_content || !e?.banner_style || !e?.banner_id) return {
     canShow: !1,
     isLoading: t
    };
    let a = e.banner_content.banner_type;
    return a && e$.includes(a) ? {
     canShow: !0,
     isLoading: t
    } : {
     canShow: !1,
     isLoading: t
    }
   }(),
   i = function() {
    let {
     data: e,
     isLoading: t
    } = (0, N.f)((0, C.f)()), a = e?.meeting_types;
    if (t || !e || !a) return {
     canShow: !1,
     isLoading: t
    };
    let {
     consumed: n,
     quota: i
    } = a;
    return null === i || n < .8 * i ? {
     canShow: !1,
     isLoading: t
    } : {
     canShow: !0,
     isLoading: t
    }
   }(),
   r = function() {
    let {
     data: e
    } = (0, N.f)((0, eh.G)()), {
     hasSyncedAccounts: t
    } = (0, eY.f)({
     service: eX.q.ZOOM
    }), {
     isApplicationVisible: a,
     isLoading: n
    } = (0, eJ.f)(), i = (0, w.J)(), r = (0, w.f)("zoom_rtms_reconnect_banner"), [l, o] = (0, s.useState)(!1);
    return (0, s.useEffect)(() => {
     if (!e || n || i || !a("zoom")) return void o(!1);
     let s = e?.user?.synced_accounts?.find(e => e.source === eX.q.ZOOM);
     if (t && s && (0, e0.D)({
       permission: s.permission,
       rtmsEnabled: r
      })) return void o(!1);
     let l = r ? e1.H.HAS_CLOSED_OR_CONNECTED_ZOOM_RTMS_BANNER : e1.H.HAS_CLOSED_OR_CONNECTED_ZOOM_COMPLIANCE_BANNER;
     !0 === (0, e1.k)(l) ? o(!1) : o(!0)
    }, [e, t, n, a, i, r]), {
     canShow: l,
     isLoading: !1
    }
   }(),
   l = function() {
    let {
     data: e,
     isLoading: t
    } = (0, N.f)((0, C.f)()), {
     data: a,
     isLoading: n
    } = (0, N.f)((0, ed.f)()), i = t || n;
    if (i || !e) return {
     canShow: !1,
     isLoading: i
    };
    let r = (0, T.G)(a?.payment_methods);
    if (!r || e.payment_platform !== ec.e.PAYMENT_CREDIT_CARD) return {
     canShow: !1,
     isLoading: i
    };
    let s = (0, T.S)(a?.payment_methods);
    return {
     canShow: r.expired || null !== s && s <= 30,
     isLoading: i
    }
   }(),
   o = function() {
    let e = (0, h.y)(eT),
     {
      data: t,
      isLoading: a
     } = (0, N.f)((0, C.f)()),
     {
      data: n,
      isLoading: i
     } = (0, N.f)((0, eS.f)({
      enabled: !!t && t.plan_type !== ec.Y.TEAM && t.plan_type !== ec.Y.ENTERPRISE
     })),
     r = a || i;
    if (r || !t || !n) return {
     canShow: !1,
     isLoading: r
    };
    let s = n.feature_limit_notifications ?? [],
     l = e && eA(s[0]);
    return {
     canShow: s.length > 0 && !l,
     isLoading: r
    }
   }(),
   d = function() {
    let {
     data: e,
     isLoading: t
    } = (0, N.f)((0, C.f)()), a = (0, w.f)("trial_immediate_upgrade");
    if (t || !e) return {
     canShow: !1,
     isLoading: t
    };
    let n = ei(e.import_usage);
    return {
     canShow: a && (0, T.h)(e) && !!e.reverse_trial?.active && n <= 5,
     isLoading: t
    }
   }(),
   c = function() {
    let {
     isDesktop: e
    } = (0, m.z)();
    return e || !(0, u.G)() || (0, _.G)() ? {
     canShow: !1,
     isLoading: !1
    } : {
     canShow: !0,
     isLoading: !1
    }
   }(),
   f = function() {
    let {
     isLoading: e,
     isActive: t,
     endAt: a
    } = (0, eq.W)();
    return {
     canShow: t && !!a,
     isLoading: e
    }
   }(),
   p = (0, s.useRef)(null);
  if (e.isLoading || a.isLoading || n.isLoading || i.isLoading || r.isLoading || l.isLoading || o.isLoading || d.isLoading || c.isLoading || f.isLoading) return p.current;
  let g = {
    [e4]: e.canShow,
    [e3]: a.canShow,
    [te]: l.canShow,
    [tt]: o.canShow,
    [e5]: n.canShow,
    [e8]: i.canShow,
    [e7]: r.canShow,
    [e6]: f.canShow,
    [e9]: d.canShow,
    [ta]: c.canShow
   },
   v = tn.find(e => g[e]) ?? null;
  return p.current = v, v
 }
 e.s(["f", 0, ti], 137987);
 var tr = e.i(277067),
  ts = e.i(329030);

 function tl() {
  let {
   openZoomAuthorizationPage: e
  } = (0, eZ.f)(), a = (0, w.f)("zoom_rtms_reconnect_banner"), n = (0, x.r)("banner.zoomCompliance"), [i, r] = (0, s.useState)(!1), l = a ? e1.H.HAS_CLOSED_OR_CONNECTED_ZOOM_RTMS_BANNER : e1.H.HAS_CLOSED_OR_CONNECTED_ZOOM_COMPLIANCE_BANNER;
  (0, s.useEffect)(() => {
   (0, p.z)((0, f._A)({
    UIElementID: f.vw.ZoomOAuth
   }))
  }, []);
  let d = () => {
   (0, e1.O)(l, !0), r(!0)
  };
  return i ? null : (0, t.jsx)(o.f, {
   tone: "info",
   "data-testid": "zoom-compliance-banner",
   icon: (0, t.jsx)(ts.f, {}),
   description: n("description", {
    virtualAssistantName: eQ.$
   }),
   actions: [{
    label: n("learnMore"),
    onClick: () => {
     (0, p.z)((0, f.bv)({
      UIElementID: f.vw.ZoomOAuth_LearnMore
     })), (0, b.L)(e => e.open(g.N, "_blank"))
    },
    testid: "learn-more"
   }, {
    label: n("connect"),
    onClick: () => {
     (0, p.z)((0, f.bv)({
      UIElementID: f.vw.ZoomOAuth_Connect
     })), d(), (0, p.z)((0, f.Cm)({
      Screen: "zoomBanner",
      ThirdPartyService: "zoom",
      ThirdPartyServiceCategory: "videoMeeting",
      ThirdPartyServiceOperation: "connect"
     })), e()
    },
    testid: "connect",
    iconEnd: (0, t.jsx)(tr.f, {
     size: 20
    })
   }],
   onDismiss: d
  })
 }

 function to() {
  return (0, h.y)(v.f) ? (0, t.jsx)(tl, {}) : (0, t.jsx)(e2, {})
 }

 function td({
  activeBanner: e
 }) {
  switch (e) {
   case e4:
    return (0, t.jsx)(ev, {});
   case te:
    return (0, t.jsx)(em, {});
   case e3:
    return (0, t.jsx)(eE, {});
   case e9:
    return (0, t.jsx)(er, {});
   case e5:
    return (0, t.jsx)(eB, {});
   case tt:
    return (0, t.jsx)(eD, {});
   case e8:
    return (0, t.jsx)(ep, {});
   case e7:
    return (0, t.jsx)(to, {});
   case e6:
    return (0, t.jsx)(eV, {});
   case ta:
    return (0, t.jsx)(j, {});
   default:
    return null
  }
 }

 function tc() {
  let e = ti();
  return (0, t.jsx)("div", {
   "data-app-chrome-banner": !0,
   className: "z-[10] row-[1/2] overflow-hidden",
   children: (0, t.jsx)(a.f, {
    children: e && (0, t.jsx)(n.f.div, {
     className: "overflow-hidden",
     initial: {
      height: 0
     },
     animate: {
      height: "auto"
     },
     exit: {
      height: 0
     },
     transition: {
      duration: .3,
      ease: "easeInOut"
     },
     children: (0, t.jsx)(td, {
      activeBanner: e
     })
    })
   })
  })
 }
 e.s(["f", 0, td], 759694), e.s(["BannerContainer", 0, function() {
  return (0, t.jsx)(i.m, {
   fallback: null,
   onError: (0, r.f)({
    loggerName: "banner-container",
    eventName: "BannerContainerError"
   }),
   children: (0, t.jsx)(tc, {})
  })
 }], 577851)
}, 269502, e => {
 "use strict";
 var t = e.i(899824),
  a = e.i(832531),
  n = e.i(146524),
  i = e.i(534992);
 e.s(["CleanUiActiveReporter", 0, function({
  isCleanUiActive: e
 }) {
  let {
   data: r
  } = (0, a.f)({
   ...(0, i.G)(),
   select: e => e.userid
  });
  return (0, n.useEffect)(() => {
   r && (0, t.C)({
    clean_ui_active: e
   })
  }, [r, e]), null
 }])
}, 329619, e => {
 "use strict";
 var t = e.i(408491),
  a = e.i(832531),
  n = e.i(146524),
  i = e.i(158299),
  r = e.i(36240),
  s = e.i(953470),
  l = e.i(222905);
 let o = (0, t.$)("clean-ui-experiment");
 e.s(["CleanUiChoiceSync", 0, function({
  cookieChoice: e
 }) {
  let {
   data: t,
   isSuccess: d
  } = (0, a.f)({
   ...(0, i.f)(),
   select: e => e.settings?.clean_ui ?? null
  }), c = (0, n.useRef)(!1);
  return (0, n.useEffect)(() => {
   if (d && !c.current && (c.current = !0, t && t !== e)) {
    if ((0, r.d)(l.m, t, l.W), (0, r.Z)(l.m) !== t) return void o.warn({
     eventName: "CleanUiOverrideCookieNotPersisted"
    });
    (0, s.L)(e => e.location.reload())
   }
  }, [d, t, e]), null
 }])
}, 711939, e => {
 "use strict";
 var t = e.i(146524),
  a = e.i(408568),
  n = e.i(36240),
  i = e.i(222905);
 e.s(["CleanUiGroupMemory", 0, function({
  group: e
 }) {
  let r = (0, a.f)();
  return (0, t.useEffect)(() => {
   if (e && null == r) return;
   let t = e ? `${r}:${e}` : "";
   (0, n.Z)(i.V) !== t && (0, n.d)(i.V, t, t ? i.W : -1)
  }, [r, e]), null
 }])
}, 177935, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(824788),
  n = e.i(143859),
  i = e.i(552509);
 e.s(["CleanLeftNavBarWrapper", 0, function() {
  return (0, a.f)(), (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(i.f, {}), (0, t.jsx)(n.V, {})]
  })
 }])
}, 406905, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(932562),
  n = e.i(575477),
  i = e.i(832531),
  r = e.i(824504),
  s = e.i(146524),
  l = e.i(124447),
  o = e.i(469171),
  d = e.i(493030),
  c = e.i(271464),
  u = e.i(52981),
  m = e.i(654813),
  f = e.i(970932),
  p = e.i(534992),
  h = e.i(609311),
  x = e.i(140789),
  g = e.i(734432),
  v = e.i(538627);
 e.i(231143);
 var b = e.i(711286),
  _ = e.i(39674),
  j = e.i(453484),
  y = e.i(973254),
  N = e.i(23646);
 e.i(470992);
 var w = e.i(574194),
  k = e.i(269932),
  E = e.i(592116),
  C = e.i(633190),
  S = e.i(109237),
  I = e.i(565729),
  T = e.i(717579);
 e.i(521112);
 let A = (0, e.i(479871).f)(function({
  onClick: e,
  disabled: a
 }) {
  let n = (0, E.r)("clean-upload.dropzone");
  return (0, t.jsx)(_.T, {
   variant: "tertiarySubtle",
   className: (0, j.P)("bg-clean-muted text-clean-popover-foreground", !a && "hover:bg-clean-muted-hover"),
   disabled: a,
   "data-testid": "upload-choose-files",
   onClick: e,
   children: n("choose")
  })
 });

 function z({
  disabled: e
 }) {
  return (0, t.jsx)(A, {
   extraProps: {
    disabled: e
   },
   userData: u.q
  })
 }
 var P = e.i(733498),
  O = e.i(402281),
  D = e.i(437086),
  M = e.i(140828);
 e.i(77975);
 let L = ["transcriptionComplete", "transcriptionFailed", "uploadFailed", "cancelled"];

 function R(e) {
  return e.state === k.H.ADDED || e.state === k.H.PENDING || e.state === k.H.UPLOADING
 }

 function F(e, t) {
  var a, n;
  let i = function(e, t) {
   switch (e.state) {
    case k.H.ADDED:
    case k.H.PENDING:
     return "starting";
    case k.H.UPLOADING:
     return e.completed > 0 ? "uploading" : "starting";
    case k.H.CANCELLED:
    case k.H.ABORTED:
     return "cancelled";
    case k.H.ERROR:
     return "uploadFailed"
   }
   return t ? $(t) : e.otid ? "uploadComplete" : "preparing"
  }(e, t);
  return {
   kind: i,
   percent: H(t ? t.transcriptionProgress : e.state === k.H.UPLOADING || e.state === k.H.FINISHED ? Math.floor(e.completed) : 0),
   action: (a = e, n = i, R(a) ? "cancel" : a.state !== k.H.FINISHED || "transcriptionFailed" === n ? "none" : a.otid ? "view" : "view-pending"),
   settled: L.includes(i),
   hasUploadPhase: !0
  }
 }

 function U(e) {
  let t = $(e);
  return {
   kind: t,
   percent: H(e.transcriptionProgress),
   action: "transcriptionFailed" === t ? "none" : "view",
   settled: L.includes(t),
   hasUploadPhase: !1
  }
 }

 function H(e) {
  return Math.min(100, Math.max(0, e))
 }

 function $(e) {
  return e.hasFailed ? "transcriptionFailed" : e.isTranscriptionComplete ? "transcriptionComplete" : e.isTranscribing ? "transcribing" : "preparing"
 }

 function B({
  item: e,
  onViewTranscript: a
 }) {
  let n = (0, E.r)("clean-upload.row"),
   i = (0, O.f)(),
   {
    getSpeechTranscriptionStatus: r
   } = (0, c.e)(),
   s = r(e.otid);
  return (0, t.jsx)(q, {
   name: e.file.name,
   meta: n("meta", {
    extension: (0, m.D)(e.file.name).toUpperCase(),
    size: (e.file.size / M.f).toFixed(2)
   }),
   otid: e.otid,
   row: F(e, s),
   remainingMinutes: s?.remainingMinutes,
   onCancel: () => i(e.id),
   onViewTranscript: a
  })
 }

 function W({
  otid: e,
  title: a,
  onViewTranscript: n
 }) {
  let {
   getSpeechTranscriptionStatus: i
  } = (0, c.e)(), r = i(e);
  return r ? (0, t.jsx)(q, {
   name: a,
   otid: e,
   row: U(r),
   remainingMinutes: r.remainingMinutes,
   onViewTranscript: n
  }) : null
 }

 function q({
  name: e,
  meta: a,
  otid: n,
  row: i,
  remainingMinutes: r,
  onCancel: s,
  onViewTranscript: l
 }) {
  let o = (0, E.r)("clean-upload.row"),
   d = (0, D.useRouter)();
  return (0, t.jsxs)("div", {
   "data-testid": "upload-file-row",
   className: "flex h-[72px] w-full items-center border-b border-clean-border-subtle max-sm:h-auto max-sm:flex-wrap max-sm:py-3",
   children: [(0, t.jsxs)("div", {
    className: "flex min-w-0 flex-1 flex-col px-3",
    children: [(0, t.jsx)("span", {
     "data-testid": "upload-file-name",
     className: "truncate text-sm font-semibold text-clean-popover-foreground",
     children: e
    }), a && (0, t.jsx)("span", {
     "data-testid": "upload-file-size",
     className: "truncate text-xs text-clean-secondary-foreground",
     children: a
    })]
   }), (0, t.jsxs)("div", {
    className: "flex w-[330px] min-w-[250px] flex-col justify-center gap-2 px-3 max-sm:order-last max-sm:w-full max-sm:min-w-0 max-sm:pt-2",
    children: [(0, t.jsxs)("div", {
     "data-testid": "upload-file-row-progress-label",
     className: "flex items-center gap-2 text-xs text-clean-muted-foreground",
     children: [(0, t.jsx)("span", {
      className: "min-w-0 flex-1 truncate",
      children: o(i.kind, {
       percent: i.percent
      })
     }), (0, t.jsx)(G, {
      row: i,
      remainingMinutes: r
     })]
    }), (0, t.jsx)(P.f, {
     "data-testid": "upload-file-row-progress-bar",
     size: "sm",
     className: "h-1.5 bg-clean-secondary [&>div]:bg-clean-progress",
     value: i.percent
    })]
   }), (0, t.jsxs)("div", {
    className: "flex max-w-[160px] flex-1 items-center justify-end pl-3 max-sm:flex-none",
    children: ["cancel" === i.action && s && (0, t.jsx)(_.T, {
     variant: "tertiarySubtle",
     "data-testid": "upload-file-row-cancel",
     onClick: s,
     children: o("cancel")
    }), ("view" === i.action || "view-pending" === i.action) && (0, t.jsx)(_.T, {
     variant: "tertiarySubtle",
     "data-testid": "upload-file-row-view-transcript",
     disabled: "view-pending" === i.action,
     onClick: function() {
      n && (l(), d.push(`/u/${n}?view=transcript`))
     },
     children: o("viewTranscript")
    })]
   })]
  })
 }

 function G({
  row: e,
  remainingMinutes: a
 }) {
  let n, i = (0, E.r)("clean-upload.row");
  if ("preparing" === e.kind) return (0, t.jsx)("span", {
   className: "shrink-0 text-right",
   children: i("estimating")
  });
  if ("transcribing" !== e.kind || void 0 === a) return null;
  let {
   minutes: r,
   seconds: s
  } = {
   minutes: Math.floor((n = Math.max(0, Math.round(60 * a))) / 60),
   seconds: n % 60
  };
  return r <= 0 && s <= 0 ? (0, t.jsx)("span", {
   className: "shrink-0 text-right",
   children: i("estimating")
  }) : (0, t.jsx)("span", {
   className: "shrink-0 text-right",
   children: r <= 0 ? i("secondsLeft", {
    seconds: s
   }) : s <= 0 ? i("minutesLeft", {
    minutes: r
   }) : i("minutesSecondsLeft", {
    minutes: r,
    seconds: s
   })
  })
 }
 var V = e.i(316057),
  K = e.i(784682),
  Q = e.i(491969),
  Y = e.i(778133),
  Z = e.i(493824),
  J = e.i(450232),
  X = e.i(162396);

 function ee({
  disabled: e
 }) {
  let a = (0, E.r)("clean-upload.language"),
   n = (0, s.useId)(),
   {
    languages: i,
    isLoading: r
   } = (0, Z.f)(),
   {
    setLanguage: l,
    isPending: o
   } = (0, Y.f)(),
   {
    user: d
   } = (0, J.f)(),
   [c, u] = (0, s.useState)(),
   m = d?.language?.language ?? void 0;
  void 0 !== c && c === m && u(void 0);
  let f = c ?? m;
  return (0, s.useEffect)(() => {
   (0, X.r)("import")
  }, []), (0, t.jsxs)("div", {
   className: "flex flex-col gap-2",
   children: [(0, t.jsx)("span", {
    id: `${n}-label`,
    className: "text-sm font-semibold text-clean-popover-foreground",
    children: a("label")
   }), (0, t.jsx)(K.f, {
    options: i,
    value: f,
    onChange: function(e) {
     u(e), l({
      language: e
     }).then(() => (0, X.b)(e)).catch(() => {
      u(f), (0, V.a)((0, t.jsx)(Q.F, {
       description: a("updateError"),
       showCloseIcon: !0
      }))
     })
    },
    onOpenChange: e => e ? (0, X.a)("import") : (0, X.O)("import"),
    placeholder: a("placeholder"),
    "aria-labelledby": `${n}-label`,
    "aria-describedby": `${n}-helper`,
    disabled: e || r || o,
    "data-testid": "transcription-language-select",
    variant: "field",
    className: "w-full"
   }), (0, t.jsx)("p", {
    id: `${n}-helper`,
    className: "text-sm text-clean-secondary-foreground",
    children: a("helper")
   })]
  })
 }

 function et({
  list: e,
  remoteOtids: a,
  quota: n,
  isQuotaExceeded: r,
  sessionImportCount: l,
  onClose: d,
  onCancelAll: c
 }) {
  let f = (0, E.r)("clean-upload"),
   {
    statusMap: p
   } = (0, S.f)(),
   h = (0, o.f)("adhoc_recording_banners"),
   x = (0, o.g)("manual_language_reprocessing_banner", "enabled"),
   {
    data: g
   } = (0, i.f)((0, I.f)()),
   v = e.length + a.length,
   b = v > 0,
   A = e.filter(e => e.state === k.H.FINISHED).length + a.length,
   P = e.some(R),
   O = !n || (0, m.N)(n) && !(0, m.I)(n) || (0, m.Q)(n) || (0, m.X)({
    subscription: g
   }),
   D = (0, s.useCallback)(e => {
    e || d()
   }, [d]);
  return (0, t.jsx)(T.f, {
   closeTooltip: f("close"),
   "data-testid": "upload-files-modal",
   className: "h-[640px]",
   isOpen: !0,
   onOpenChange: D,
   title: f("title"),
   size: "cleanLg",
   children: (0, t.jsx)(w.f, {
    className: "min-h-0 flex-1",
    shouldHandleDrag: e => null !== n && (e.dataTransfer && (e.dataTransfer.dropEffect = "copy"), !0),
    userData: u.r,
    children: (0, t.jsxs)("div", {
     className: "flex h-full flex-col gap-5 p-4",
     children: [(0, t.jsxs)("div", {
      "data-testid": "upload-drop-zone",
      className: (0, j.P)("flex w-full flex-col items-center justify-center rounded-lg border border-dashed border-clean-input bg-clean-muted p-8", !b && "flex-1"),
      children: [(0, t.jsxs)("div", {
       className: "pointer-events-none flex flex-col items-center justify-center gap-4 text-center",
       children: [(0, t.jsx)(N.f, {
        size: 32,
        className: "text-clean-accent-text"
       }), (0, t.jsxs)("div", {
        className: "flex flex-col items-center gap-2",
        children: [(0, t.jsx)("span", {
         className: "text-sm text-clean-secondary-foreground",
         children: f("dropzone.prompt")
        }), (0, t.jsx)("span", {
         className: "text-xs text-clean-muted-foreground",
         children: f("dropzone.formats")
        })]
       })]
      }), (0, t.jsx)("div", {
       className: "mt-4",
       children: (0, t.jsx)(z, {
        disabled: O
       })
      })]
     }), h && b && (0, t.jsx)(y.f, {
      color: "brand",
      "data-testid": "upload-guidance-banner",
      children: (0, t.jsx)(y.f.Content, {
       description: f("guidanceBanner")
      })
     }), b && (0, t.jsxs)("div", {
      className: "clean-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto",
      children: [(0, t.jsxs)("div", {
       className: "flex h-10 shrink-0 items-center justify-between",
       children: [(0, t.jsx)("span", {
        className: "text-sm text-clean-secondary-foreground",
        children: f("counter", {
         completed: A,
         total: v
        })
       }), P && (0, t.jsx)(_.T, {
        variant: "tertiarySubtle",
        "data-testid": "upload-cancel-all",
        onClick: c,
        children: f("cancelAll")
       })]
      }), (0, t.jsxs)("div", {
       className: "flex flex-col",
       children: [e.map(e => (0, t.jsx)(B, {
        item: e,
        onViewTranscript: d
       }, e.id)), a.map(e => (0, t.jsx)(W, {
        otid: e,
        title: p.get(e)?.title ?? "",
        onViewTranscript: d
       }, e))]
      })]
     }), r && (0, t.jsx)("p", {
      "data-testid": "upload-quota-exceeded",
      className: "shrink-0 text-center text-sm font-semibold text-clean-status-danger-foreground",
      children: f("quotaExceeded")
     }), (0, t.jsx)("div", {
      className: "shrink-0 empty:hidden [&>[data-testid=upload-quota-info]]:mt-0 [&>[data-testid=upload-quota-info]]:h-auto [&>[data-testid=upload-quota-info]]:border-0 [&>[data-testid=upload-quota-info]]:pt-0",
      children: n && (0, t.jsx)(C.f, {
       quota: n,
       sessionImportCount: l
      })
     }), x && (0, t.jsx)("div", {
      className: "shrink-0",
      children: (0, t.jsx)(ee, {
       disabled: (0, m.Y)(e, p)
      })
     })]
    })
   })
  })
 }
 var ea = e.i(199607),
  en = e.i(962482),
  ei = e.i(197384),
  er = e.i(51524),
  es = e.i(348629),
  el = e.i(604279),
  eo = e.i(860887),
  ed = e.i(546691),
  ec = e.i(441597),
  eu = e.i(340862);
 e.i(187220);
 var em = e.i(539106),
  ef = e.i(866380),
  ep = e.i(896333),
  eh = e.i(869796),
  ex = e.i(588797);

 function eg({
  list: e,
  remoteOtids: a,
  hidden: n = !1,
  onRestore: i,
  onDismiss: l,
  onCancelAll: o
 }) {
  let d = (0, E.r)("clean-upload.widget"),
   u = (0, E.r)("clean-upload"),
   {
    getSpeechTranscriptionStatus: m
   } = (0, c.e)(),
   [f, p] = (0, s.useState)(!1),
   h = (0, r.y)(ef.Y),
   x = (0, r.y)(ef.l),
   {
    expanded: g
   } = (0, eh.f)(),
   {
    isInline: v
   } = (0, ep.f)(),
   b = (0, eu.f)(),
   _ = v && !g,
   j = (0, ex.f)({
    canRender: g,
    isCollapsed: _,
    shouldDelay: v && !b
   }),
   y = (0, ex.f)({
    canRender: _,
    isCollapsed: g,
    shouldDelay: v && !b
   }),
   N = a.flatMap(e => {
    let t = m(e);
    return t ? [U(t)] : []
   }),
   w = [...e.map(e => F(e, m(e.otid))), ...N].filter(e => "cancelled" !== e.kind),
   C = e.some(R);

  function S(e) {
   (e.stopPropagation(), C) ? p(!0): l()
  }
  f && !C && p(!1);
  let I = e.filter(e => e.state === k.H.FINISHED).length + N.length,
   T = w.filter(e => "preparing" === e.kind || "transcribing" === e.kind).length,
   A = w.some(e => "uploadFailed" === e.kind || "transcriptionFailed" === e.kind),
   z = C ? "uploading" : T > 0 ? "transcribing" : A ? "failed" : "complete",
   O = "uploading" === z ? d("uploading", {
    completed: I,
    total: w.length
   }) : "transcribing" === z ? d("transcribing", {
    remaining: T,
    total: w.length
   }) : d("failed" === z ? "someFailed" : "allComplete");
  if (0 === w.length || !v && !g) return null;
  let D = 0 === w.length ? 0 : Math.round(w.reduce((e, t) => e + function(e) {
    if (!e.hasUploadPhase) return e.percent;
    switch (e.kind) {
     case "preparing":
      return 50;
     case "transcribing":
     case "transcriptionFailed":
      return 50 + e.percent / 2;
     case "transcriptionComplete":
      return 100;
     default:
      return e.percent / 2
    }
   }(t), 0) / w.length),
   M = d(C ? "cancelUploads" : "dismiss"),
   L = {
    role: "button",
    tabIndex: 0,
    "data-testid": "clean-upload-widget",
    "aria-label": d("restore"),
    onClick: i,
    onKeyDown: e => {
     e.target === e.currentTarget && ("Enter" === e.key || " " === e.key) && (e.preventDefault(), i())
    }
   },
   H = (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsxs)("div", {
     className: "flex h-7 items-center justify-between pb-2",
     children: [(0, t.jsx)("span", {
      className: "truncate text-sm font-semibold text-clean-popover-foreground",
      children: u("title")
     }), (0, t.jsx)(ei.f, {
      caption: M,
      children: (0, t.jsx)(ea.f, {
       variant: "tertiary",
       size: "sm",
       className: "-mr-1",
       "aria-label": M,
       "data-testid": "clean-upload-widget-close",
       onClick: S,
       children: (0, t.jsx)(es.f, {
        size: 16
       })
      })
     })]
    }), (0, t.jsx)(P.f, {
     "data-testid": "clean-upload-widget-progress",
     size: "sm",
     className: "h-1.5 bg-clean-secondary [&>div]:bg-clean-progress",
     value: D
    }), (0, t.jsx)("p", {
     className: "pt-3 text-sm text-clean-popover-foreground",
     children: O
    })]
   });
  return (0, t.jsxs)(en.z, {
   children: [(0, t.jsxs)(ec.f, {
    initial: !1,
    children: [j && h && !n ? (0, t.jsx)(em.f, {
     ...L,
     elements: h,
     obstacle: x,
     zIndex: 910,
     fadeDuration: .1,
     className: "flex flex-col rounded-lg border border-clean-border bg-clean-popover p-3 text-left shadow-clean-400 focus-visible:ring-2 focus-visible:ring-clean-ring",
     children: () => H
    }, "nav") : null, y && h && !n ? (0, t.jsx)(em.f, {
     ...L,
     elements: h,
     layout: "collapsed",
     obstacle: x,
     zIndex: 910,
     fadeDuration: .1,
     className: "group rounded-lg focus-visible:ring-2 focus-visible:ring-clean-ring",
     children: e => (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsx)(ei.f, {
       caption: O,
       side: "right",
       sideOffset: 12,
       disabled: e,
       disableHoverableContent: !0,
       className: "rounded-sm py-1 text-xs",
       children: (0, t.jsx)("div", {
        className: "flex h-[52px] items-center justify-center rounded-lg border border-clean-border bg-clean-surface shadow-md",
        children: (0, t.jsx)(e_, {
         status: z,
         percent: D
        })
       })
      }), ("complete" === z || "failed" === z) && (0, t.jsx)(ei.f, {
       caption: M,
       children: (0, t.jsx)("button", {
        type: "button",
        "aria-label": M,
        "data-testid": "clean-upload-widget-close",
        className: "pointer-events-none absolute -right-[7px] -top-[7px] flex size-5 items-center justify-center rounded-full border border-clean-border bg-clean-surface text-clean-secondary-foreground opacity-0 shadow-sm hover:bg-clean-surface-hover focus-visible:pointer-events-auto focus-visible:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100",
        onPointerDown: e => e.stopPropagation(),
        onClick: S,
        children: (0, t.jsx)(es.f, {
         size: 14
        })
       })
      })]
     })
    }, "rail") : null]
   }), f && (0, t.jsx)(ej, {
    onCancel: () => p(!1),
    onConfirm: function() {
     p(!1), o?.(), l()
    }
   })]
  })
 }
 let ev = "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2.5px))",
  eb = "absolute left-1/2 top-0 size-[3px] -translate-x-1/2 rounded-full";

 function e_({
  status: e,
  percent: a
 }) {
  let n = "var(--clean-progress-start)",
   i = "var(--clean-progress-end)",
   r = "uploading" === e || "transcribing" === e,
   s = r ? `conic-gradient(${n} 0%, ${i} ${a}%, transparent ${a}%)` : i;
  return (0, t.jsxs)("div", {
   className: "relative size-10",
   "data-testid": "clean-upload-widget-ring",
   "data-status": e,
   children: [(0, t.jsx)("div", {
    className: "absolute inset-0 rounded-full border-[3px] border-clean-secondary"
   }), (0, t.jsx)("div", {
    className: "absolute inset-0 rounded-full",
    style: {
     background: s,
     mask: ev
    }
   }), r && a > 1 && (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)("span", {
     className: eb,
     style: {
      background: n
     }
    }), (0, t.jsx)("span", {
     className: "absolute inset-0",
     style: {
      transform: `rotate(${3.6*a}deg)`
     },
     children: (0, t.jsx)("span", {
      className: eb,
      style: {
       background: i
      }
     })
    })]
   }), (0, t.jsx)("div", {
    className: (0, j.P)("absolute inset-0 flex items-center justify-center", "complete" === e ? "text-clean-status-success-foreground" : "failed" === e ? "text-clean-status-danger-foreground" : "text-clean-secondary-foreground"),
    children: "uploading" === e ? (0, t.jsx)(eo.f, {
     size: 20
    }) : "transcribing" === e ? (0, t.jsx)(el.f, {
     size: 20
    }) : "complete" === e ? (0, t.jsx)(er.f, {
     size: 20
    }) : (0, t.jsx)(ed.f, {
     size: 20
    })
   })]
  })
 }

 function ej({
  onCancel: e,
  onConfirm: a
 }) {
  let n = (0, E.r)("clean-upload.closeConfirm"),
   i = (0, E.r)("clean-upload");
  return (0, t.jsx)(T.f, {
   "data-testid": "upload-close-confirmation-dialog",
   isOpen: !0,
   onOpenChange: e,
   title: n("title"),
   closeTooltip: i("close"),
   size: "cleanDefault",
   Footer: (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)(_.T, {
     variant: "outline",
     "data-testid": "upload-close-confirmation-cancel",
     onClick: e,
     children: n("cancel")
    }), (0, t.jsx)(_.T, {
     variant: "primary",
     "data-testid": "upload-close-confirmation-confirm",
     onClick: a,
     children: n("confirm")
    })]
   }),
   children: (0, t.jsxs)("div", {
    className: "flex flex-col gap-1 p-4",
    children: [(0, t.jsx)("p", {
     className: "text-sm font-semibold text-clean-popover-foreground",
     children: n("question")
    }), (0, t.jsx)("p", {
     className: "text-sm text-clean-secondary-foreground",
     children: n("description")
    })]
   })
  })
 }
 var ey = e.i(215435),
  eN = e.i(543291),
  eN = eN,
  ew = e.i(627989),
  ek = e.i(376217),
  eE = e.i(417332),
  eC = e.i(198605),
  eS = e.i(580463),
  eI = e.i(917937);
 let eT = "upload-file-modal",
  eA = new Set;

 function ez() {
  let {
   data: e
  } = (0, i.f)((0, p.G)()), {
   workspace: a,
   isLoading: n
  } = (0, v.f)(), l = e && !n ? `${e.user.id}:${a?.id??"personal"}` : null, o = (0, s.useMemo)(() => ({
   scope: l,
   active: !0
  }), [l]);
  (0, s.useLayoutEffect)(() => (o.active = !0, () => {
   o.active = !1
  }), [o]);
  let u = (0, s.useRef)(l),
   [f, h] = (0, s.useState)(null),
   [x, g] = (0, s.useState)({}),
   {
    isActive: _,
    modalData: j,
    showModal: y,
    hideModal: N
   } = (0, b.i)(eT),
   w = (0, r.y)(d.f),
   {
    getSpeechTranscriptionStatus: k,
    initializeSpeech: E
   } = (0, c.e)(),
   [C, S] = (0, s.useState)(eA),
   [I, T] = (0, s.useState)(eA),
   A = (0, s.useRef)(!1),
   z = (0, s.useCallback)((e, t) => {
    o.active && (A.current && T(t => new Set(t).add(e)), E(e, t))
   }, [o, E]),
   P = [...w.keys()].filter(e => !C.has(e));
  (0, s.useEffect)(() => {
   if (u.current === l) return;
   let e = null !== u.current;
   u.current = l, e && (h(null), g({}), S(new Set(w.keys())), T(eA), _ && N())
  }, [l, _, N, w]), l && _ && (f !== l || x !== j) && (h(l), g(j));
  let O = (0, s.useCallback)(() => {
    N()
   }, [N]),
   D = (0, s.useCallback)(() => {
    y(eT, x)
   }, [y, x]),
   M = (0, s.useCallback)(() => {
    (0, m.e)(), h(null)
   }, []),
   L = (0, s.useCallback)(() => {
    let e = [...w.keys()].filter(e => {
     let t = k(e);
     return null !== t && U(t).settled
    });
    S(t => new Set([...t, ...e]))
   }, [w, k]),
   R = (0, s.useRef)(_);
  (0, s.useLayoutEffect)(() => {
   let e = _ && !R.current;
   R.current = _, e && (A.current = !1, T(eA), L())
  }, [_, L]);
  let F = (0, s.useCallback)(() => {
    L(), T(new Set(w.keys()))
   }, [L, w]),
   H = (0, s.useCallback)(() => {
    A.current = !0, F(), M()
   }, [F, M]);
  return null === f || f !== l ? P.length > 0 ? (0, t.jsx)(eg, {
   list: [],
   remoteOtids: P,
   hidden: P.every(e => I.has(e)),
   onRestore: D,
   onDismiss: F
  }) : null : (0, t.jsx)(eP, {
   contextData: x,
   publishStatus: z,
   isDialogOpen: _,
   remoteOtids: P,
   onCloseDialog: O,
   onRestoreDialog: D,
   onEndSession: M,
   onDismiss: H
  })
 }

 function eP(e) {
  let {
   contextData: a,
   isDialogOpen: r
  } = e, {
   refetch: l
  } = (0, c.i)(), [o, d] = (0, s.useState)(null), {
   data: p
  } = (0, i.f)((0, f.f)());
  return (0, s.useEffect)(() => {
   if (!r) return;
   let e = !1;
   return l().then(({
    data: t,
    error: a
   }) => {
    if (e) return;
    let n = (0, m.F)(t, a);
    d(n), (0, u.i)(n)
   }), (0, u.s)(a.screen), () => {
    e = !0
   }
  }, [r, l, a.screen]), (0, t.jsx)(x.SectionalErrorBoundary, {
   loggerName: "import",
   children: (0, t.jsx)(n.f, {
    multiple: !0,
    maxConcurrent: 1,
    concurrent: !1,
    accept: (0, m.q)(p?.allowed_import_formats),
    children: (0, t.jsx)(eO, {
     ...e,
     quota: o,
     setQuota: d
    })
   })
  })
 }

 function eO({
  publishStatus: e,
  contextData: n,
  isDialogOpen: r,
  remoteOtids: l,
  onCloseDialog: d,
  onRestoreDialog: p,
  onEndSession: h,
  onDismiss: x,
  quota: v,
  setQuota: b
 }) {
  let {
   list: _,
   isQuotaExceeded: j,
   isValidating: y,
   sessionImportCount: N,
   removeItems: w
  } = function(e, t, a, n) {
   let r = (0, E.r)("import-errors"),
    [l, o] = (0, s.useState)({}),
    d = (0, s.useRef)(new Map),
    [p, h] = (0, s.useState)(!1),
    [x, g] = (0, s.useState)(0),
    v = (0, s.useRef)(new Set),
    b = (0, s.useRef)(0),
    [_, j] = (0, s.useState)(0),
    y = () => j(b.current + v.current.size),
    N = e => {
     v.current.delete(e) && y()
    },
    {
     processUploadedItem: w
    } = (0, c.H)(),
    {
     data: C
    } = (0, i.f)((0, f.f)()),
    {
     data: S
    } = (0, i.f)((0, I.f)()),
    {
     refetch: T
    } = (0, c.i)(),
    A = (0, c.d)(),
    z = (0, O.f)(),
    P = (0, eN.f)(),
    D = (0, s.useRef)(!0);
   (0, s.useEffect)(() => (D.current = !0, () => {
    D.current = !1, P()
   }), [P]);
   let M = (0, ek.d)(),
    {
     initializeBatchesFromItems: L,
     markItemSuccess: R,
     markItemFailure: F
    } = (0, eC.f)(),
    U = C?.allowed_import_formats,
    H = C?.max_recording_duration;
   (0, ew.F)(async ({
    items: t
   }, n) => {
    (0, u.E)(n?.userData, t.length);
    let i = {
     ...a
    };
    g(e => e + 1);
    let s = await (0, m.b)(t, z, r, U, H).finally(() => g(e => e - 1));
    if (!D.current) return;
    let l = v.current.size,
     c = l + b.current;
    if (!e || (0, m.A)(e, s.length, l) || (0, m.E)({
      subscription: S,
      itemCount: s.length,
      currentStagingCount: c
     })) {
     h(!0), A(t);
     return
    }
    s.forEach(e => {
     d.current.set(e.id, i), v.current.add(e.id)
    }), y(), h(!1), L(s), o(e => {
     let t = {
      ...e
     };
     return s.forEach(e => {
      (0, u.t)(e), t[e.id] = e
     }), t
    }), (0, u.h)(s)
   });
   let $ = (0, s.useCallback)(e => {
    o(t => t[e.id] ? {
     ...t,
     [e.id]: e
    } : t)
   }, [o]);
   (0, ew.O)(e => {
    (0, u.L)(e), o(t => t[e.id] ? {
     ...t,
     [e.id]: e
    } : t)
   }), (0, ew.j)(e => {
    N(e.id), $(e)
   }), (0, ew.k)(e => {
    N(e.id), (0, u.b)(e, ey.Bj.Cancel), e.batchId && F(e.batchId), o(t => t[e.id] ? {
     ...t,
     [e.id]: e
    } : t)
   }), (0, ew.A)(e => {
    N(e.id), (0, u.b)(e, ey.Bj.importS3Fail), (0, u.I)(e), e.batchId && F(e.batchId), o(t => t[e.id] ? {
     ...t,
     [e.id]: e
    } : t)
   }), (0, ew.d)($), (0, ew.K)(async e => {
    let a = d.current.get(e.id);
    if (!D.current || !a) return;
    v.current.delete(e.id) && (b.current += 1, y());
    let i = e.id,
     r = !1;
    o(t => t[i] ? {
     ...t,
     [i]: e
    } : t);
    try {
     let t = await w(e, a);
     if (!t) throw Error("Upload processing returned no speech");
     o(a => a[i] ? {
      ...a,
      [i]: {
       ...e,
       otid: t.otid
      }
     } : a), n(t.otid, e.file.name), M.invalidateQueries({
      queryKey: eI.K
     }), M.invalidateQueries({
      queryKey: eI.L
     }), "group" === a.type && a.id && (M.invalidateQueries({
      queryKey: [...eS.c, a.id]
     }), M.invalidateQueries({
      queryKey: ["channelMessages", a.id]
     })), (0, u._)(e)
    } catch (t) {
     r = !0, o(t => t[i] ? {
      ...t,
      [i]: {
       ...e,
       state: k.H.ERROR
      }
     } : t), e.batchId && F(e.batchId)
    }
    try {
     let {
      data: e,
      error: a
     } = await T(), n = (0, m.F)(e, a);
     t(n)
    } catch (e) {
     (0, eE.f)("Unable to verify upload quota. Please refresh and try again."), t(e => e && {
      ...e,
      outOfMinutes: !0
     })
    }!r && e.batchId && R(e.batchId)
   });
   let B = (0, s.useCallback)(e => {
    o(t => {
     let a = {
      ...t
     };
     for (let t of e) delete a[t];
     return a
    })
   }, []);
   return {
    list: Object.values(l),
    removeItems: B,
    isQuotaExceeded: p,
    isValidating: x > 0,
    sessionImportCount: _
   }
  }(v, b, n, e), {
   getSpeechTranscriptionStatus: C
  } = (0, c.e)(), S = _.some(R);
  (0, a.p)(S);
  let T = (0, c.d)();
  (0, c.O)(b);
  let {
   openSalesAssistedLimitReachedOverlay: A
  } = (0, g.f)(), z = (0, o.g)("external_asr_modal", "treatment"), P = (0, s.useEffectEvent)(() => {
   d(), A({
    overrideRemainingMinutes: 0
   })
  }), D = !!v?.externalASRError;
  (0, s.useEffect)(() => {
   D && z && P()
  }, [D, z]);
  let M = (0, s.useRef)(r);
  (0, s.useLayoutEffect)(() => {
   let e = r && !M.current;
   M.current = r, !e || S || w(_.filter(e => F(e, C(e.otid)).settled).map(e => e.id))
  }, [r, S, _, C, w]), (0, s.useEffect)(() => {
   r || 0 !== _.length || y || h()
  }, [r, _.length, y, h]);
  let L = new Set(_.map(e => e.otid)),
   U = l.filter(e => !L.has(e)),
   H = () => T(_.filter(R)),
   $ = (0, t.jsx)(eg, {
    list: _,
    remoteOtids: U,
    hidden: r,
    onRestore: p,
    onDismiss: x,
    onCancelAll: H
   });
  return r ? (0, t.jsxs)(t.Fragment, {
   children: [$, (0, t.jsx)(et, {
    list: _,
    remoteOtids: U,
    quota: v,
    isQuotaExceeded: j,
    sessionImportCount: N,
    onClose: d,
    onCancelAll: H
   })]
  }) : $
 }
 e.s(["CleanUploadHost", 0, function() {
  return (0, t.jsx)(l.m, {
   fallback: null,
   onError: (0, h.f)({
    loggerName: "import",
    eventName: "UploadFilesModalError",
    section: "UploadFilesModal"
   }),
   children: (0, t.jsx)(ez, {})
  })
 }], 406905)
}, 849311, e => {
 "use strict";
 var t = e.i(146524),
  a = e.i(562487);
 e.s(["DesktopActivationReporter", 0, function() {
  let {
   mutate: e
  } = (0, a.f)();
  return (0, t.useEffect)(() => {
   e("activated")
  }, [e]), null
 }])
}, 817806, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(453484),
  n = e.i(45994),
  i = e.i(733498),
  r = e.i(243438),
  s = e.i(348629),
  l = e.i(824504),
  o = e.i(702790),
  d = e.i(592116),
  c = e.i(146524),
  u = e.i(124447),
  m = e.i(609311),
  f = e.i(493030);

 function p() {
  let e = (0, d.r)("left-nav-bar.transcriptionStatus"),
   [u, m] = (0, l.q)(f.f),
   [p, h] = (0, c.useState)(!1),
   [x, g] = (0, c.useState)(!1),
   v = (0, c.useRef)(0),
   b = u.size,
   _ = (0, c.useMemo)(() => Array.from(u.values()).filter(e => "finished" !== e.status.asr && e.status.asr_percentage_done < 100).length, [u]),
   j = (0, c.useMemo)(() => {
    if (0 !== b) return Array.from(u.values()).every(e => "finished" === e.status.asr || 100 === e.status.asr_percentage_done)
   }, [u, b]),
   y = (0, c.useMemo)(() => 0 === b ? 0 : Math.floor(Array.from(u.values()).reduce((e, t) => e + t.status.asr_percentage_done, 0) / b), [u, b]),
   N = (0, c.useMemo)(() => {
    if (0 === b) return -1;
    let e = Array.from(u.values()).filter(e => "finished" !== e.status.asr && e.status.asr_percentage_done < 100);
    return 0 === e.length ? 0 : Math.max(...e.map(e => e.status.asr_remaining_minutes))
   }, [u, b]),
   w = (0, c.useMemo)(() => void 0 === j ? "" : j ? e("allCompleted") : e("transcribing", {
    count: _
   }), [j, _, e]),
   k = (0, c.useMemo)(() => void 0 === y || void 0 === N || N < 0 || 100 === y ? "" : e("timeRemaining", {
    hours: Math.floor(N / 60),
    minutes: N % 60
   }), [y, N, e]);
  return ((0, c.useEffect)(() => {
   let e = v.current;
   x && b > e && g(!1), v.current = b
  }, [b, x]), x || 0 === b) ? null : (0, t.jsxs)("div", {
   className: "absolute bottom-1 left-1 w-[230px] z-[9999] flex flex-col",
   "data-testid": "transcription-status-floating",
   children: [(0, t.jsx)(n.f, {
    type: "button",
    "aria-label": "Close",
    size: "sm",
    onClick: () => {
     g(!0), m(e => {
      let t = new Map(e);
      for (let [e, a] of t)("finished" === a.status.asr || 100 === a.status.asr_percentage_done) && t.delete(e);
      return t
     })
    },
    className: "absolute -top-2 -right-2 items-center justify-center rounded-full text-button-primary-text bg-palette-blue-600 hover:bg-palette-blue-600 z-[951]",
    "data-testid": "transcription-status-close-button",
    children: (0, t.jsx)(s.f, {
     size: 18,
     className: "w-4 h-4 text-button-primary-text"
    })
   }), (0, t.jsxs)("div", {
    className: "bg-default rounded-lg border border-gray-200 flex flex-col overflow-hidden relative shadow-lg p-1",
    children: [(0, t.jsxs)("div", {
     onClick: () => {
      h(e => !e)
     },
     className: "flex flex-col items-center w-full cursor-pointer hover:bg-gray-50 px-2 pb-2",
     "data-testid": "transcription-status-toggle",
     children: [(0, t.jsx)(r.f, {
      className: (0, a.P)("w-4 h-3 text-text-muted transition-transform", p ? "rotate-180" : "")
     }), (0, t.jsxs)("div", {
      className: "flex justify-between w-full items-center",
      children: [(0, t.jsx)("div", {
       className: "text-sm leading-5 tracking-wider",
       children: w
      }), (0, t.jsx)("div", {
       className: "flex justify-center items-center gap-2",
       children: k && (0, t.jsx)("div", {
        className: "text-sm leading-5 tracking-wider text-text-muted",
        children: k
       })
      })]
     }), y > 0 && (0, t.jsx)("div", {
      className: "mt-1 w-full",
      children: (0, t.jsx)(i.f, {
       value: y,
       size: "sm",
       "data-testid": "transcription-progress"
      })
     })]
    }), p && (0, t.jsx)("div", {
     className: (0, a.P)("flex flex-col border-t border-border-subtle bg-default", b >= 3 ? "max-h-[130px] overflow-y-auto" : "overflow-y-visible"),
     children: Array.from(u.entries()).map(([e, n]) => {
      let i;
      return (0, t.jsxs)(o.default, {
       href: `/u/${e}?view=transcript`,
       className: (0, a.P)("flex flex-row items-center justify-start", "p-1 bg-default hover:bg-default-hover", "border-b border-border-subtle last:border-b-0", "w-full no-underline"),
       "data-testid": "transcription-status-item",
       children: [(0, t.jsx)("div", {
        className: "text-sm truncate flex-1 mr-2",
        children: n.title || "Note"
       }), n.status.asr_percentage_done < 100 && (0, t.jsx)("div", {
        className: "text-sm text-muted text-right w-[40px] mr-2",
        children: (i = n.status, `${i.asr_percentage_done}%`)
       }), (0, t.jsx)("div", {
        className: "text-sm text-muted text-right w-[48px] mr-2 text-md",
        children: (e => {
         if (e.asr_remaining_minutes < 0) return "";
         if (100 === e.asr_percentage_done) return "Done";
         let t = e.asr_remaining_minutes,
          a = Math.floor(t / 60);
         return 0 === a ? `${t}m` : `${a}h${t%60}m`
        })(n.status)
       }), (0, t.jsx)("div", {
        className: "ml-auto",
        children: (0, t.jsx)(r.f, {
         className: "w-3 h-3 text-palette-blue-400 rotate-90"
        })
       })]
      }, e)
     })
    })]
   })]
  })
 }
 e.s(["TranscriptionStatusFloating", 0, function() {
  return (0, t.jsx)(u.m, {
   fallback: null,
   onError: (0, m.f)({
    loggerName: "import",
    eventName: "TranscriptionStatusFloatingError",
    section: "TranscriptionStatusFloating"
   }),
   children: (0, t.jsx)(p, {})
  })
 }])
}, 824788, e => {
 "use strict";
 var t = e.i(146524),
  a = e.i(659334),
  n = e.i(109237);
 e.s(["f", 0, function() {
  let {
   data: e
  } = (0, a.G)(), {
   updateStatusWithMessage: i
  } = (0, n.f)();
  (0, t.useEffect)(() => {
   e && "object" == typeof e && "type" in e && "transcript_status" === e.type && i(e)
  }, [e, i])
 }])
}, 811011, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(762787),
  n = e.i(453484),
  i = e.i(952896),
  r = e.i(8570),
  s = e.i(924132),
  s = s,
  l = e.i(146524),
  o = e.i(217174),
  d = e.i(706816),
  c = e.i(681022),
  u = e.i(941796);

 function m() {
  let [e, a] = (0, l.useState)("");
  return ((0, l.useEffect)(() => {
   !async function() {
    a(await (0, u.m)())
   }()
  }, []), e && "production" !== e) ? (0, t.jsxs)("div", {
   className: (0, n.P)("text-xs font-semibold text-subtle flex items-center justify-center whitespace-nowrap pointer-events-none"),
   children: ["(", e.toUpperCase(), ")"]
  }) : null
 }
 var f = e.i(703194);

 function p({
  className: e,
  navState: h,
  slots: x
 }) {
  let {
   isWindows: g,
   isDesktop: v
  } = (0, d.z)(), b = (0, o.f)(v), [_, j] = (0, l.useState)(!1), {
   activeModalKey: y,
   leftNavResize: N,
   leftNavIsHovered: w,
   width: k,
   isUserResizing: E,
   userResizeHandleRef: C,
   handleMouseDown: S,
   renderFooter: I,
   isChannelOrganizationTreatment: T,
   isPrivateChatEnabled: A,
   isNewChatUser: z
  } = h, {
   NewLeftNavBarCollapse: P,
   DarkModeToggleButton: O,
   NotificationBell: D,
   NewSection: M,
   UserProfileSection: L,
   NavItems: R,
   NavSections: F,
   NavModals: U,
   OverlayMenu: H,
   RecorderDocked: $
  } = x;
  (0, l.useEffect)(() => {
   if (!b) return;
   let e = (0, u.Y)("onLayout", e => {
    j(!0 === e.isFullScreen)
   });
   return "function" == typeof e ? e : void 0
  }, [b]);
  let B = (0, l.useRef)(null);
  return (0, l.useEffect)(() => {
   let e = B.current;
   if (!e) return;
   let t = () => {
    let t = e.getBoundingClientRect().width;
    Number.isFinite(t) && !(t <= 0) && (0, u.Y)("setLeftNavWidth", {
     width: t
    })
   };
   t();
   let a = new ResizeObserver(t);
   return a.observe(e), () => a.disconnect()
  }, []), (0, t.jsx)(t.Fragment, {
   children: (0, t.jsx)("div", {
    ref: B,
    "data-testid": "desktop-left-nav-bar",
    "data-bounds-occluder": !0,
    style: {
     width: N.isExpanded ? `${k}px` : `${a.K}px`,
     transitionDuration: b || !N.isResizing || E.current ? void 0 : `${c.A}ms`
    },
    className: (0, n.P)("h-full relative bg-secondary", !b && !E.current && "transition-[width]", e),
    children: (0, t.jsx)(H, {
     children: (0, t.jsxs)("div", {
      className: (0, n.P)("flex h-full overflow-visible ease-in-out", !E.current && "transition-[width]"),
      style: {
       width: N.isExpanded ? `${k}px` : `${a.K}px`,
       position: "relative",
       height: "100%",
       transitionDuration: N.isResizing && !E.current ? `${c.A}ms` : void 0
      },
      children: [(0, t.jsxs)("div", {
       className: "w-full h-full",
       children: [(0, t.jsxs)("div", {
        className: "h-full flex flex-col bg-transparent top-0 left-0 z-40 relative",
        onMouseEnter: () => {
         w.toggle(!0)
        },
        onMouseLeave: () => {
         w.toggle(!1)
        },
        onFocus: () => {
         w.toggle(!0)
        },
        onBlur: e => {
         "GlobalMenu" !== y && (e.currentTarget.contains(e.relatedTarget) || w.toggle(!1))
        },
        children: [(0, t.jsxs)("div", {
         className: (0, n.P)("flex flex-row flex-nowrap items-center justify-end flex-shrink-0", !b && "transition-all", N.showExpanded && "px-4 gap-1", g && N.showExpanded && "justify-between", b && "hidden"),
         style: {
          height: b ? 0 : `${a.O}px`,
          WebkitAppRegion: b ? "no-drag" : "drag"
         },
         children: [!b && (g || N.isExpanded) && (0, t.jsx)(f.f, {}), b ? N.showExpanded && O && (0, t.jsx)("div", {
          className: "flex bg-default text-subtle",
          children: (0, t.jsx)(O, {
           className: "relative bg-gray-200 [-webkit-app-region:no-drag]"
          })
         }) : N.showExpanded && (0, t.jsxs)("div", {
          className: "flex items-center gap-1",
          children: [(0, t.jsx)(P, {}), O && (0, t.jsx)(O, {
           className: "relative flex items-center justify-center rounded-full bg-gray-200 dark:bg-secondary-hover [-webkit-app-region:no-drag]"
          }), (0, t.jsx)(D, {
           className: "relative flex items-center justify-center rounded-full bg-gray-200 dark:bg-secondary-hover [-webkit-app-region:no-drag]"
          })]
         })]
        }), b && N.isExpanded && (0, t.jsx)("div", {
         inert: !0,
         "aria-hidden": !0,
         className: "pointer-events-none absolute left-4 top-0 opacity-0",
         children: (0, t.jsx)(D, {
          placement: "bottom"
         })
        }), b && (0, t.jsx)("div", {
         className: "flex-shrink-0 bg-secondary",
         style: {
          height: `${a.z}px`
         }
        }), !N.isExpanded && (0, t.jsxs)(M, {
         className: (0, n.P)("flex flex-col items-center justify-center m-0", b && "gap-2"),
         children: [(0, t.jsx)(P, {
          className: "text-subtle",
          collapsedIcon: b ? (0, t.jsx)(s.f, {
           className: "rotate-180"
          }) : void 0
         }), b && !(_ && !N.isExpanded) && (0, t.jsx)(D, {
          className: "relative flex items-center justify-center rounded-full text-subtle [-webkit-app-region:no-drag]"
         }), (0, t.jsx)(i.f, {
          className: (0, n.P)("my-2 bg-inverse opacity-20", b && "mb-4"),
          height: "1px",
          width: "42px",
          orientation: "horizontal"
         })]
        }), (0, t.jsx)(L, {
         navWidth: k
        }), (0, t.jsxs)(r.u, {
         className: "flex-1 basis-0",
         children: [(0, t.jsx)(r.N, {
          children: (0, t.jsx)("div", {
           className: (0, n.P)(N.showExpanded ? "px-4 mt-3" : "w-full"),
           children: (0, t.jsxs)("div", {
            className: (0, n.P)(!N.showExpanded && "flex flex-col items-center justify-center"),
            children: [(0, t.jsx)(R, {
             isPrivateChatEnabled: A,
             isNewChatUser: z
            }), (0, t.jsx)(F, {
             isChannelOrganizationTreatment: T
            })]
           })
          })
         }), (0, t.jsx)(r.V, {
          orientation: "vertical",
          children: (0, t.jsx)(r.Y, {})
         })]
        }), (0, t.jsx)(m, {}), I(!0, !N.isExpanded), N.isExpanded && (0, t.jsx)($, {})]
       }), (0, t.jsx)(U, {})]
      }), T && (0, t.jsx)("div", {
       ref: C,
       className: (0, n.P)('w-1 absolute right-0 z-50 before:absolute before:w-4 before:-left-2 before:h-full before:content-[""] ml-2', N.isExpanded && "hover:bg-primary cursor-col-resize"),
       style: {
        top: 0,
        height: "100%"
       },
       onPointerDown: S
      })]
     })
    })
   })
  })
 }

 function h({
  expanded: e = !1
 }) {
  return (0, t.jsx)("div", {
   "data-testid": "desktop-left-nav-skeleton",
   className: "h-full bg-secondary",
   style: {
    width: e ? a.w : a.K
   },
   "aria-hidden": !0
  })
 }
 e.i(3069);
 var x = e.i(370239),
  g = e.i(824788),
  v = e.i(269079),
  b = e.i(122895),
  _ = e.i(1396),
  j = e.i(119310),
  y = e.i(197384),
  N = e.i(113327),
  w = e.i(834873),
  k = e.i(329358),
  E = e.i(245002),
  C = e.i(79852),
  S = e.i(929466),
  I = e.i(979169),
  T = e.i(485566),
  A = e.i(440377),
  z = e.i(949290),
  P = e.i(215435),
  O = e.i(899824),
  D = e.i(824504),
  M = e.i(437086),
  L = e.i(592116),
  R = e.i(562208),
  F = e.i(469171),
  U = e.i(686169),
  H = e.i(616408),
  $ = e.i(504752),
  B = e.i(287240),
  W = e.i(130078),
  q = e.i(670477),
  G = e.i(821690),
  V = e.i(231546);
 e.i(231143);
 var K = e.i(711286),
  Q = e.i(131951);

 function Y({
  isPrivateChatEnabled: e,
  isNewChatUser: a
 }) {
  let i = (0, L.r)("left-nav.common"),
   r = (0, M.usePathname)(),
   {
    hideModal: s
   } = (0, K.C)(),
   l = (0, v.$)(),
   {
    isDesktop: o
   } = (0, d.z)(),
   {
    postPurchaseActivationTutorialEligibilityData: c,
    user: u
   } = (0, Q.f)(),
   m = (0, V.f)(),
   f = (0, W.f)({
    enabled: m
   }),
   p = (0, F.g)("people_tags_rollout", "enabled"),
   h = u?.user?.company_tags_left_nav_entry_enabled === !0 || p,
   x = c?.is_eligible_for_post_purchase_activation ?? !1,
   g = (0, F.f)("chat_sandbox_agent"),
   _ = (0, F.f)("ai_task_experiment"),
   j = (0, F.f)("chat_artifact_experiment"),
   Z = (0, $.k)(),
   J = (0, U.f)(),
   X = (0, H.f)(),
   ee = g && _,
   et = g && j,
   ea = !o || l.isExpanded,
   en = (0, D.F)(q.W),
   ei = (0, D.F)(q.j),
   er = () => {
    r !== `/${R.H.OTTER_CHAT}` && en(void 0)
   };
  return (0, t.jsxs)(b.T, {
   className: (0, n.P)("mt-1 overflow-visible", !l.showExpanded && "rounded-none"),
   children: [(0, t.jsx)(b.P, {
    "data-testid": "home",
    href: `/${R.H.HOME}`,
    onClick: () => {
     s(), er(), (0, O.z)("Navigate_Home", {
      UIElementID: "navBarHome",
      NavBarState: l.isExpanded ? "wide" : "slim"
     })
    },
    children: (0, t.jsx)(y.f, {
     "data-testid": "home",
     caption: i("home"),
     side: "right",
     className: (0, n.P)(l.showExpanded ? "opacity-0" : "opacity-100"),
     children: (0, t.jsx)("div", {
      children: (0, t.jsx)(b.k, {
       appendStart: (0, t.jsx)(I.f, {
        size: 24
       }),
       isSelected: r === `/${R.H.HOME}` || r === `${R.H.MY_NOTES}` || r === `/${R.H.ALL_CONVERSATION}` || r === `/${R.H.SHARED_CONVERSATION}` || r === `/${R.H.DELETED_CONVERSATION}`,
       "data-testid": "home",
       children: ea && i("home")
      })
     })
    })
   }), m && (0, t.jsx)(y.f, {
    caption: i("otterAIChatTooltip"),
    side: "right",
    "data-testid": "otter-chat",
    children: (0, t.jsx)(b.P, {
     "data-testid": "otter-chat",
     href: `/${R.H.OTTER_CHAT}`,
     onClick: () => {
      s(), en(void 0), ei([]), (0, O.z)("Navigate_Chat", {
       UIElementID: "navBarChat",
       NavBarState: l.showExpanded ? "wide" : "slim"
      })
     },
     children: (0, t.jsx)(b.k, {
      "data-testid": "otter-chat",
      appendStart: (0, t.jsxs)("span", {
       className: "relative flex items-center justify-center",
       children: [e || a ? (0, t.jsx)(G.f, {
        size: 18
       }) : (0, t.jsx)(T.f, {
        size: 24
       }), !l.showExpanded && (0, t.jsx)(B.f, {
        status: f,
        "data-testid": "otter-chat-status-dot",
        className: "absolute -right-0.5 -top-0.5 ring-2 ring-default"
       })]
      }),
      children: ea && (0, t.jsxs)("span", {
       className: "flex items-center gap-1.5",
       children: [i(e || a ? "aiChat" : "otterAIChat"), (0, t.jsx)(B.f, {
        status: f,
        "data-testid": "otter-chat-status-dot",
        className: "shrink-0"
       })]
      })
     })
    })
   }), X && (0, t.jsx)(y.f, {
    caption: i("dictation"),
    side: "right",
    "data-testid": "dictation",
    children: (0, t.jsx)(b.P, {
     "data-testid": "dictation",
     href: `/${R.H.DICTATION}`,
     onClick: () => {
      s(), er()
     },
     children: (0, t.jsx)(b.k, {
      "data-testid": "dictation",
      appendStart: (0, t.jsx)(z.f, {
       size: 24
      }),
      isSelected: r === `/${R.H.DICTATION}`,
      children: ea && i("dictation")
     })
    })
   }), Z && (0, t.jsx)(y.f, {
    caption: i("pages"),
    side: "right",
    "data-testid": "pages",
    children: (0, t.jsx)(b.P, {
     "data-testid": "pages",
     href: `/${R.H.PAGES}`,
     onClick: () => {
      s(), er()
     },
     children: (0, t.jsx)(b.k, {
      "data-testid": "pages",
      appendStart: (0, t.jsx)(S.f, {
       size: 24
      }),
      isSelected: r === `/${R.H.PAGES}`,
      children: ea && i("pages")
     })
    })
   }), J && (0, t.jsx)(y.f, {
    caption: i("automations"),
    side: "right",
    "data-testid": "automations",
    children: (0, t.jsx)(b.P, {
     "data-testid": "automations",
     href: `/${R.H.AUTOMATIONS}`,
     onClick: () => {
      s(), er()
     },
     children: (0, t.jsx)(b.k, {
      "data-testid": "automations",
      appendStart: (0, t.jsx)(w.f, {
       size: 24
      }),
      isSelected: r === `/${R.H.AUTOMATIONS}`,
      children: ea && i("automations")
     })
    })
   }), ee && (0, t.jsx)(y.f, {
    caption: i("tasks"),
    side: "right",
    "data-testid": "tasks",
    children: (0, t.jsx)(b.P, {
     "data-testid": "tasks",
     href: `/${R.H.TASKS}`,
     onClick: () => {
      s(), er()
     },
     children: (0, t.jsx)(b.k, {
      "data-testid": "tasks",
      appendStart: (0, t.jsx)(w.f, {
       size: 24
      }),
      isSelected: r === `/${R.H.TASKS}` || r.startsWith(`/${R.H.TASKS}/`),
      children: ea && i("tasks")
     })
    })
   }), et && (0, t.jsx)(y.f, {
    caption: i("artifacts"),
    side: "right",
    "data-testid": "artifacts",
    children: (0, t.jsx)(b.P, {
     "data-testid": "artifacts",
     href: `/${R.H.ARTIFACTS}`,
     onClick: () => {
      s(), er()
     },
     children: (0, t.jsx)(b.k, {
      "data-testid": "artifacts",
      appendStart: (0, t.jsx)(C.f, {
       size: 24
      }),
      isSelected: r === `/${R.H.ARTIFACTS}` || r.startsWith(`/${R.H.ARTIFACTS}/`),
      children: ea && i("artifacts")
     })
    })
   }), x && (0, t.jsx)(y.f, {
    caption: i("exploreTooltip"),
    side: "right",
    className: (0, n.P)(l.showExpanded ? "opacity-0" : "opacity-100"),
    children: (0, t.jsx)(b.P, {
     "data-testid": "explore",
     href: `/${R.v}`,
     onClick: () => {
      s(), (0, O.z)((0, P.Ww)({
       UIElementID: P.vw.navBarExplore,
       NavBarState: l.showExpanded ? "wide" : "slim"
      }))
     },
     children: (0, t.jsx)("div", {
      children: (0, t.jsx)(b.k, {
       "data-testid": "explore",
       isSelected: r === `/${R.v}`,
       appendStart: (0, t.jsx)(E.f, {
        size: 24
       }),
       children: ea && i("explore")
      })
     })
    })
   }), (0, t.jsx)(b.P, {
    "data-testid": "apps",
    href: R.H.SETTINGS_INTEGRATIONS,
    onClick: () => {
     s(), (0, O.z)("Navigate_Apps", {
      UIElementID: "navBarApps",
      NavBarState: l.isExpanded ? "wide" : "slim"
     })
    },
    children: (0, t.jsx)(y.f, {
     caption: i("integrations"),
     "data-testid": "apps",
     side: "right",
     className: (0, n.P)(l.showExpanded ? "opacity-0" : "opacity-100"),
     children: (0, t.jsx)("div", {
      children: (0, t.jsx)(b.k, {
       "data-testid": "apps",
       appendStart: (0, t.jsx)(N.f, {
        size: 24
       }),
       children: ea && i("integrations")
      })
     })
    })
   }), h && (0, t.jsx)(b.P, {
    "data-testid": "companies",
    href: R.H.VIEW_COMPANY,
    onClick: () => {
     (0, O.z)((0, P.VY)({
      UIElementID: P.vw.navBarCompanies,
      Screen: "sideNav"
     })), s(), er(), ei([])
    },
    children: (0, t.jsx)(y.f, {
     caption: i("companies"),
     "data-testid": "companies",
     side: "right",
     className: (0, n.P)(l.showExpanded ? "opacity-0" : "opacity-100"),
     children: (0, t.jsx)("div", {
      children: (0, t.jsx)(b.k, {
       "data-testid": "companies",
       appendStart: (0, t.jsx)(k.f, {
        size: 24
       }),
       isSelected: r === R.H.VIEW_COMPANY || r.startsWith(`${R.H.VIEW_COMPANY}/`),
       children: ea && i("companies")
      })
     })
    })
   }), p && (0, t.jsx)(b.P, {
    "data-testid": "people",
    href: R.H.VIEW_PERSON,
    onClick: () => {
     (0, O.z)((0, P.VY)({
      UIElementID: P.vw.navBarPeople,
      Screen: "sideNav"
     })), s(), er(), ei([])
    },
    children: (0, t.jsx)(y.f, {
     caption: i("people"),
     "data-testid": "people",
     side: "right",
     className: (0, n.P)(l.showExpanded ? "opacity-0" : "opacity-100"),
     children: (0, t.jsx)("div", {
      children: (0, t.jsx)(b.k, {
       "data-testid": "people",
       appendStart: (0, t.jsx)(A.f, {
        size: 24
       }),
       isSelected: r === R.H.VIEW_PERSON || r.startsWith(`${R.H.VIEW_PERSON}/`),
       children: ea && i("people")
      })
     })
    })
   })]
  })
 }
 var Z = e.i(735001),
  J = e.i(316057),
  X = e.i(341331),
  ee = e.i(475999),
  et = e.i(674609),
  ea = e.i(557525),
  en = e.i(29246),
  ei = e.i(491969),
  er = e.i(45994),
  es = e.i(335387),
  el = e.i(268056),
  eo = e.i(208283),
  ed = e.i(51524),
  ec = e.i(186209),
  eu = e.i(96932),
  em = e.i(286132),
  ef = e.i(472293),
  ep = e.i(491482),
  eh = e.i(832531),
  ex = e.i(376217),
  eg = e.i(342429),
  ev = e.i(556195),
  eb = e.i(389732),
  e_ = e.i(475147),
  ej = e.i(443876),
  ey = e.i(197842),
  eN = e.i(560290),
  ew = e.i(892606),
  ek = e.i(585957),
  eE = e.i(487723),
  eC = e.i(57993),
  eS = e.i(516772),
  eI = e.i(264246),
  eT = e.i(538627),
  eA = e.i(75190);
 let ez = "InviteTeammates",
  eP = ["other_workspace_blocked", "already_member", "already_requested"];

 function eO() {
  let e = (0, L.r)("left-nav.globalMenu.inviteTeammates"),
   [a, n] = (0, l.useState)([]),
   [i, r] = (0, l.useState)(!1),
   [s, o] = (0, l.useState)([]),
   [d, c] = (0, l.useState)(0),
   u = (0, F.f)("workspace_invite_errors"),
   {
    isActive: m,
    hideModal: f
   } = (0, K.i)(ez),
   {
    screen: p
   } = (0, eS.f)(),
   h = p ?? P.Uc.createTeam,
   {
    reset: x
   } = (0, eI.f)({
    enabled: m,
    onTrack: () => {
     (0, O.z)("General_ActionPrompt", {
      PromptType: "inviteTeamDialog",
      Screen: h
     })
    }
   });
  (0, l.useEffect)(() => {
   m || x()
  }, [m, x]);
  let g = (0, ex.d)(),
   [v, b] = (0, l.useState)([]),
   {
    workspace: _,
    adminStatus: j
   } = (0, eT.f)(),
   {
    data: N
   } = (0, eh.f)((0, ey.f)()),
   w = _?.id ? String(_.id) : void 0,
   k = j?.isAdmin === !0,
   {
    hasUserGroupsEnabled: E
   } = (0, eb.f)({
    workspaceId: _?.id ?? 0
   }),
   C = k && E,
   {
    data: S = []
   } = (0, e_.f)({
    workspaceId: _?.id ?? 0,
    isCurrentUserAdmin: k,
    enabled: C && (_?.id ?? 0) > 0
   }),
   [I, T] = (0, l.useState)([]),
   A = S.filter(e => I.includes(e.id)),
   {
    isLoading: z,
    inviteLinkQueryKey: D,
    isInviteLinkEnabled: M,
    isInviteLinkFeatureVisible: R,
    inviteLinkUrl: U
   } = (0, eE.f)({
    workspaceId: w,
    enabled: k && m
   }),
   H = (0, eN.f)(),
   $ = (0, ew.f)(),
   B = (0, ek.f)({}),
   W = H.isPending || $.isPending,
   q = B.isPending,
   G = _?.settings?.workspace_invite_link_require_admin_approval ?? !1,
   V = (0, ep.f)({
    mutationFn: async () => {
     let e = Array.from(new Set(a)).join(",");
     if (!_?.id) throw Error("Failed to invite teammates, workspace id not found");
     let t = await (0, ef.du)({
       body: {
        emails: e,
        workspace_id: String(_.id)
       },
       throwOnError: !0
      }),
      n = !1;
     if (C && I.length > 0) try {
      await (0, ev.f)({
       workspaceId: _.id,
       newMembers: t.data.new_members,
       groupIds: I
      })
     } catch {
      n = !0
     }
     return {
      ...t.data,
      hasGroupAssignmentIssue: n
     }
    },
    onSuccess: a => {
     let i = u ? a.skipped_invites ?? [] : [];
     if ((0 === i.length || a.new_members.length > 0) && (0, J.a)((0, t.jsx)(ei.r, {
       description: e("toastDescription"),
       altText: e("toastAltText"),
       showCloseIcon: !0
      })), u)
      if (0 === i.length) eD(), f();
      else
       for (let e of (n([]), b([]), c(e => e + 1), o(i), new Set(i.map(e => e.reason))))(0, O.z)("General_InfoPrompt", {
        PromptType: "inviteTeamDialog",
        Screen: h,
        ErrorMessage: e
       });
     a.hasGroupAssignmentIssue && (0, J.a)((0, t.jsx)(ei.F, {
      description: e("groupAssignmentError")
     })), g.invalidateQueries({
      queryKey: ["channels"]
     }), g.invalidateQueries({
      queryKey: ["channels_optimized_serializer"]
     }), g.invalidateQueries({
      queryKey: ["workspace-user-groups"]
     })
    },
    onError: () => {
     u && (0, J.a)((0, t.jsx)(ei.F, {
      description: e("inviteError")
     }))
    }
   });

  function Q(a) {
   let n = (0, eA.y)(a);
   (0, J.a)(n ? (0, t.jsx)(ei.e, {
    description: e("inviteLink.copySuccess")
   }) : (0, t.jsx)(ei.F, {
    description: e("inviteLink.copyError")
   }))
  }
  async function Y(a) {
   if (w && !W) {
    ej.f.toggleInviteLink(a);
    try {
     if (a) {
      let e = await H.mutateAsync({
       workspaceId: w
      });
      g.setQueryData(D, t => ({
       ...t,
       status: e.status,
       feature_visible: t?.feature_visible ?? !0,
       link: e.link
      })), e.link?.url && Q(e.link.url)
     } else await $.mutateAsync({
      workspaceId: w
     }), g.setQueryData(D, e => ({
      ...e,
      link: null,
      feature_visible: e?.feature_visible ?? !0
     }))
    } catch (n) {
     let a = n instanceof Error ? n.message : e("inviteLink.errorUpdate");
     (0, J.a)((0, t.jsx)(ei.F, {
      description: a
     }))
    }
   }
  }
  async function Z(a) {
   if (!w || q) return;
   ej.f.toggleRequireApproval(a), await g.cancelQueries({
    queryKey: eC.Q
   });
   let n = g.getQueryData(eC.Q);
   g.setQueryData(eC.Q, e => e && {
    ...e,
    workspace: {
     ...e.workspace,
     settings: {
      ...e.workspace.settings,
      workspace_invite_link_require_admin_approval: a
     }
    }
   });
   try {
    await B.mutateAsync({
     workspace_id: w,
     setting_name: "workspace_invite_link_require_admin_approval",
     setting_value_bool: String(a)
    }), await g.invalidateQueries({
     queryKey: eC.Q
    })
   } catch (i) {
    n && g.setQueryData(eC.Q, n);
    let a = i instanceof Error ? i.message : e("inviteLink.errorUpdate");
    (0, J.a)((0, t.jsx)(ei.F, {
     description: a
    }))
   }
  }
  let eO = 0 === a.length || (v?.length ?? 0) > 0 || u && V.isPending,
   eD = () => {
    n([]), b([]), T([]), o([])
   },
   eM = e => {
    e || (r(!1), eD(), f())
   };
  return (0, t.jsx)(et.f, {
   isOpen: m,
   onOpenChange: eM,
   title: i ? void 0 : e("title"),
   Header: function() {
    if (i) return (0, t.jsxs)("div", {
     className: "flex items-center gap-2 px-[var(--dialog-padding-x)] pt-6 pb-2",
     children: [(0, t.jsx)(er.f, {
      variant: "ghost",
      size: "md",
      onClick: () => r(!1),
      "data-testid": "workspace-invite-link-settings-back-button",
      children: (0, t.jsx)(eo.f, {
       size: 20
      })
     }), (0, t.jsx)("div", {
      className: "text-lg font-semibold text-default",
      children: e("inviteLink.settingsTitle")
     })]
    })
   }(),
   "data-testid": i ? "workspace-invite-link-settings-dialog" : "invite-teammates",
   children: i ? (0, t.jsx)(ee.d, {
    children: (0, t.jsxs)("div", {
     className: "flex items-start justify-between gap-4 pb-6",
     children: [(0, t.jsxs)("div", {
      className: "min-w-0 space-y-2",
      children: [(0, t.jsx)("div", {
       className: "text-sm font-semibold text-default",
       children: e("inviteLink.requireApproval")
      }), (0, t.jsx)("p", {
       className: "text-sm text-subtle",
       children: e("inviteLink.requireApprovalDescription")
      })]
     }), (0, t.jsx)("div", {
      className: "shrink-0 pt-0.5",
      children: (0, t.jsx)(es.f, {
       checked: G,
       onCheckedChange: Z,
       disabled: q,
       "data-testid": "workspace-invite-link-require-approval-switch"
      })
     })]
    })
   }) : (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsxs)(ee.d, {
     className: "flex flex-col gap-2",
     children: [(0, t.jsx)(en.f, {
      autocompleteOptions: N?.contacts?.map(e => ({
       email: e.email,
       name: e.first_name ? [e.first_name, e.last_name].filter(Boolean).join(" ") : void 0,
       avatar_url: e.avatar_url ?? void 0
      })),
      selectedEmails: e => {
       n(e), e.length > 0 && o([])
      },
      errors: v ?? [],
      setErrors: e => b(e.filter(e => void 0 !== e)),
      "data-testid": "invite-teammates-email-tag-input"
     }, d), s.length > 0 && (0, t.jsx)("div", {
      className: "flex flex-col gap-1",
      "data-testid": "invite-teammates-skipped-invites",
      children: (function(e) {
       let t = new Map;
       for (let {
         email: a,
         reason: n
        }
        of e) {
        let e = eP.includes(n) ? n : "other";
        t.set(e, [...t.get(e) ?? [], a])
       }
       return Array.from(t.entries())
      })(s).map(([a, n]) => (0, t.jsxs)("p", {
       className: "text-negative text-sm",
       children: [e.rich(`skippedInvites.${a}`, {
        count: n.length,
        emails: n.join(", "),
        supportLink: e => (0, t.jsx)("a", {
         href: eg.s,
         target: "_blank",
         rel: "noopener noreferrer",
         className: "underline",
         children: e
        })
       }), n.length > 1 && (0, t.jsxs)(t.Fragment, {
        children: [(0, t.jsx)("br", {}), n.join(", ")]
       })]
      }, a))
     }), C && S.length > 0 && (0, t.jsxs)("div", {
      className: "mt-4 flex flex-col gap-2",
      children: [(0, t.jsx)("p", {
       className: "font-semibold text-default text-sm",
       children: e("addToGroupLabel")
      }), (0, t.jsxs)(ea.G, {
       children: [(0, t.jsx)(ea.X, {
        asChild: !0,
        children: (0, t.jsxs)("div", {
         role: "button",
         tabIndex: 0,
         className: "flex min-h-8 w-full flex-wrap items-center justify-between gap-1 rounded-[var(--radius-md,12px)] border border-default px-3 py-1 text-sm hover:border-content-muted focus:border-state-selected focus:outline-none focus:ring-2",
         "data-testid": "invite-teammates-add-to-group-input",
         children: [0 === A.length ? (0, t.jsx)("span", {
          className: "select-none text-muted",
          children: e("addToGroupPlaceholder")
         }) : (0, t.jsx)("div", {
          className: "flex flex-1 flex-wrap items-center gap-1",
          children: A.map(e => (0, t.jsx)("span", {
           onPointerDown: e => e.stopPropagation(),
           children: (0, t.jsx)(el.z, {
            onClose: () => T(t => t.filter(t => t !== e.id)),
            children: e.name
           })
          }, e.id))
         }), (0, t.jsx)(ec.f, {
          size: 16,
          className: "shrink-0"
         })]
        })
       }), (0, t.jsx)(ea.t, {
        children: (0, t.jsx)(ea.L, {
         align: "start",
         itemFontWeight: "normal",
         className: "z-[1000] w-[min(var(--radix-popper-available-width),var(--radix-popper-anchor-width))]",
         children: S.map(e => {
          let a = I.includes(e.id);
          return (0, t.jsx)(ea.r, {
           onSelect: e => e.preventDefault(),
           onClick: () => T(t => a ? t.filter(t => t !== e.id) : [...t, e.id]),
           appendEnd: a ? (0, t.jsx)(ed.f, {
            size: 16
           }) : null,
           children: (0, t.jsx)("div", {
            className: "flex flex-col items-start gap-1 py-2",
            children: (0, t.jsx)("p", {
             className: "text-sm",
             children: e.name
            })
           })
          }, e.id)
         })
        })
       })]
      })]
     })]
    }), (0, t.jsxs)(ee.c, {
     className: "z-[-1] !justify-between",
     children: [(0, t.jsx)("div", {
      className: "flex items-center gap-3",
      children: k && R ? (0, t.jsxs)(t.Fragment, {
       children: [(0, t.jsxs)("div", {
        className: "flex items-center gap-2",
        children: [(0, t.jsx)(es.f, {
         checked: M,
         onCheckedChange: Y,
         disabled: z || W,
         "data-testid": "workspace-invite-link-switch"
        }), M ? null : (0, t.jsx)("span", {
         className: "text-sm font-semibold text-default",
         children: e("inviteLink.title")
        })]
       }), M ? (0, t.jsxs)("div", {
        className: "flex items-center gap-1",
        children: [(0, t.jsx)(X.f, {
         variant: "outlineNeutral",
         iconStart: (0, t.jsx)(eu.f, {
          size: 16
         }),
         onClick: function() {
          U && (ej.f.copyInviteLink(), Q(U))
         },
         disabled: !U,
         "data-testid": "copy-workspace-invite-link-button",
         children: e("inviteLink.copy")
        }), (0, t.jsx)(y.f, {
         delayDuration: 0,
         caption: e("inviteLink.settings"),
         children: (0, t.jsx)(er.f, {
          variant: "ghost",
          size: "md",
          onClick: () => {
           ej.f.openLinkSettings(), r(!0)
          },
          "data-testid": "workspace-invite-link-settings-button",
          children: (0, t.jsx)(em.f, {
           size: 20
          })
         })
        })]
       }) : null]
      }) : null
     }), (0, t.jsxs)("div", {
      className: "flex items-center gap-2",
      children: [(0, t.jsx)(X.f, {
       variant: "outlineNeutral",
       version: "legacy",
       onClick: () => eM(!1),
       children: e("cancel")
      }), (0, t.jsx)(X.f, {
       "data-testid": "invite-teammates-create-button",
       onClick: function() {
        let e;
        V.mutate(), e = j?.isAdmin ? "workspaceMenuInviteTeammatesAdmin" : "workspaceMenuInviteTeammates";
        let t = N?.contacts?.filter(e => a.includes(e.email) && e.suggested);
        ((0, O.z)("General_ButtonAction", {
         UIElementID: e,
         Screen: h,
         UIInteractionType: "primaryActivate",
         EmailCount: a.length,
         SuggestedEmailCount: t?.length ?? 0
        }), u) ? o([]): (eD(), f())
       },
       disabled: eO,
       children: e("invite")
      })]
     })]
    })]
   })
  })
 }

 function eD(e) {
  let {
   children: a
  } = e;
  return (0, t.jsx)(K.M, {
   modalKey: ez,
   children: a
  })
 }
 var eM = e.i(143859);

 function eL() {
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(eO, {}), (0, t.jsx)(eM.V, {}), (0, t.jsx)(Z.f, {})]
  })
 }
 var eR = e.i(124447),
  eF = e.i(609311),
  eU = e.i(328509),
  eH = e.i(228975),
  e$ = e.i(711726),
  eB = e.i(316073),
  eW = e.i(694555);

 function eq({
  isChannelOrganizationTreatment: e
 }) {
  let {
   isPrivateChannelsBlocked: a
  } = (0, eU.f)();
  return (0, t.jsxs)(t.Fragment, {
   children: [e && (0, t.jsx)(eR.m, {
    fallback: null,
    onError: (0, eF.f)({
     loggerName: "left-nav",
     eventName: "LeftNavSectionError",
     section: "FavoritesSection"
    }),
    children: (0, t.jsx)(eB.f, {})
   }), (0, t.jsx)(eR.m, {
    fallback: null,
    onError: (0, eF.f)({
     loggerName: "left-nav",
     eventName: "LeftNavSectionError",
     section: "ChannelsSection"
    }),
    children: (0, t.jsx)(eH.M, {})
   }), !a && (0, t.jsx)(eR.m, {
    fallback: null,
    onError: (0, eF.f)({
     loggerName: "left-nav",
     eventName: "LeftNavSectionError",
     section: "DmSection"
    }),
    children: (0, t.jsx)(e$.U, {})
   }), (0, t.jsx)(eR.m, {
    fallback: null,
    onError: (0, eF.f)({
     loggerName: "left-nav",
     eventName: "LeftNavSectionError",
     section: "FolderSection"
    }),
    children: (0, t.jsx)(eW.NewFolderSection, {})
   })]
  })
 }
 var eG = e.i(273289),
  eV = e.i(243438),
  eK = e.i(743443),
  eQ = e.i(168573),
  eY = e.i(287557),
  eZ = e.i(462037),
  eJ = e.i(75284),
  eX = e.i(725538),
  e0 = e.i(776049),
  e1 = e.i(209881),
  e2 = e.i(68342),
  e4 = e.i(642112),
  e3 = e.i(540391);
 e.i(655227);
 var e5 = e.i(864689),
  e8 = e.i(108186),
  e6 = e.i(702790),
  e9 = e.i(437201),
  e7 = e.i(337602),
  te = e.i(536142),
  tt = e.i(374617),
  ta = e.i(474762);
 e.i(132248);
 var tn = e.i(929972);
 e.i(167058);
 var ti = e.i(120939),
  tr = e.i(378215),
  ts = e.i(949946),
  tl = e.i(565729),
  to = e.i(534992),
  td = e.i(426331);
 e.i(739495);
 var tc = e.i(111558),
  tu = e.i(556778),
  tm = e.i(36240),
  tf = e.i(149162),
  tp = e.i(501055),
  th = e.i(812632),
  tx = e.i(358361),
  tg = e.i(500433);

 function tv() {
  let e = (0, L.r)("left-nav.globalMenu"),
   {
    hideModal: a
   } = (0, K.C)(),
   {
    data: i
   } = (0, eh.f)((0, to.G)()),
   r = i?.user.pending_invitations?.slice(0, 3);
  return (0, t.jsx)("div", {
   className: "w-full flex flex-col gap-2 py-2",
   children: r?.map(i => (0, t.jsx)("div", {
    className: "px-4 py-2 border-t",
    children: (0, t.jsx)("div", {
     className: "flex gap-1 flex-col",
     children: (0, t.jsxs)("div", {
      className: "flex flex-col p-1",
      children: [(0, t.jsx)("span", {
       className: "text-lg font-semibold",
       children: i?.name
      }), (0, t.jsxs)("div", {
       className: (0, n.P)("flex gap-2 w-full", 1 === r.length ? "flex-col" : "flex-row justify-between items-center"),
       children: [(0, t.jsxs)("span", {
        className: "text-subtle text-xs",
        children: [function(t) {
         switch (t.workspace_type) {
          case "business":
           return e("plans.otterBusiness");
          case "pro":
           return e("plans.otterPro");
          case "basic":
           return e("plans.otterBasic");
          default:
           return e("plans.unknown")
         }
        }(i), " • ", i?.member_count, " ", e("workspace.members", {
         count: i?.member_count ?? 0
        })]
       }), (0, t.jsx)("div", {
        "data-testid": "join-workspace",
        className: (0, n.P)(1 === r.length && "w-full"),
        children: (0, t.jsx)(e6.default, {
         href: R.H.TEAM_PROFILE,
         "data-testid": "join-workspace-manage-view",
         onClick: () => {
          (0, O.z)("General_ButtonAction", {
           UIElementID: "workspaceMenuManageTeam",
           UIInteractionType: "primaryActivate",
           Screen: "sideNav"
          }), a()
         },
         children: (0, t.jsx)(X.f, {
          "data-testid": "join-workspace-button",
          className: (0, n.P)("rounded-lg", 1 === r.length ? "w-full" : "h-[30px] px-2"),
          variant: "primary",
          children: e("workspace.join")
         })
        })
       })]
      })]
     })
    })
   }, i.id))
  })
 }

 function tb() {
  let e = (0, L.r)("left-nav.globalMenu"),
   {
    hideModal: a
   } = (0, K.C)(),
   {
    workspace: n,
    adminStatus: i
   } = (0, eT.f)(),
   {
    data: r
   } = (0, eh.f)((0, tl.f)()),
   s = i?.isAdmin || n?.invite_permission !== "admin",
   l = n?.name,
   o = r?.plan_type;
  return (0, t.jsx)("div", {
   className: "m-2 rounded-xl bg-default-hover p-2",
   "data-testid": "global-menu-manage-workspace",
   children: (0, t.jsxs)("div", {
    className: "flex flex-col gap-[3px]",
    children: [(0, t.jsxs)("div", {
     className: "flex flex-col p-1",
     children: [(0, t.jsx)("span", {
      className: "text-md font-semibold",
      "data-testid": "workspace-name",
      children: l
     }), (0, t.jsxs)("span", {
      className: "text-subtle text-xs",
      children: [e("enterprise" === o ? "plans.otterEnterprise" : "team" === o ? "plans.otterBusiness" : "premium" === o ? "plans.pro" : "premium_trial" === o ? "plans.proTrial" : "reward" === o ? "plans.proLite" : "plans.basic"), " • ", n?.members?.length ?? 0, " ", e("workspace.members", {
       count: n?.members?.length ?? 0
      })]
     })]
    }), (0, t.jsx)("div", {
     className: "w-full",
     children: (0, t.jsx)(e6.default, {
      href: R.H.TEAM_PROFILE,
      "data-testid": "manage-view-workspace",
      onClick: () => {
       (0, O.z)("General_ButtonAction", {
        UIElementID: "workspaceMenuManageTeam",
        UIInteractionType: "primaryActivate",
        Screen: "sideNav"
       }), a()
      },
      children: (0, t.jsx)(X.f, {
       className: "w-full rounded-lg before:rounded-lg hover:bg-palette-blue-100 dark:hover:bg-default-hover",
       variant: "outlinePrimary",
       version: "legacy",
       "data-testid": "manage-view-workspace-button",
       children: (0, t.jsx)("span", {
        className: "text-primary text-sm",
        children: e(i?.isAdmin ? "workspace.manageWorkspace" : "workspace.viewWorkspace")
       })
      })
     })
    }), s && (0, t.jsx)(eD, {
     children: (0, t.jsx)("div", {
      "data-testid": "invite-teammates-modal-trigger",
      children: (0, t.jsxs)(X.f, {
       "data-testid": "invite-teammates-button",
       className: "w-full rounded-lg",
       onClick: () => {
        (0, O.z)("General_ButtonAction", {
         UIElementID: "workspaceMenuInviteTeam",
         UIInteractionType: "primaryActivate",
         Screen: "sideNav"
        }), (0, O.z)("Navigate_TeamSettings", {})
       },
       children: [(0, t.jsx)(e2.f, {
        size: 20
       }), e("inviteTeammates.title")]
      })
     })
    })]
   })
  })
 }

 function t_(e) {
  let a = (0, L.r)("left-nav.globalMenu"),
   {
    hideUserInfo: i,
    isCleanUiUxCohortEnabled: r
   } = e,
   {
    hideModal: s,
    showModal: o
   } = (0, K.C)(),
   c = (0, v.$)(),
   {
    data: m
   } = (0, eh.f)((0, to.G)()),
   {
    data: f
   } = (0, eh.f)((0, ts.f)({
    email: m?.email || ""
   })),
   p = (0, e7.useConfig)("MAC_DESKTOP_DOWNLOAD_URL"),
   h = (0, e7.useConfig)("WINDOWS_DESKTOP_DOWNLOAD_URL"),
   x = ((0, e4.t)() ? h : p) ?? te.A,
   {
    isDesktop: g,
    desktopVersion: b
   } = (0, d.z)(),
   {
    markManualLogout: _,
    setIsLoggedInElectron: j
   } = (0, e3.f)(),
   y = (0, D.F)(ta.x),
   N = (0, D.F)(ta.z),
   k = (0, D.F)(tt.f),
   E = b && e9.default.gte(b, te.c),
   {
    workspace: C,
    adminStatus: S
   } = (0, eT.f)(),
   I = (0, ep.f)({
    mutationFn: async () => (await (0, ef.NE)({
     body: {
      os: (0, th.u)(),
      device_uuid: (0, tm.j)()
     },
     throwOnError: !0
    })).data,
    onSuccess: async () => {
     await _(), j(!1), y(e8.s), N(e8.s), k(e8.s), (0, e5.u)(), (0, tx.L)(e => {
      e.localStorage.removeItem("PartialLoginState"), e.sessionStorage.clear(), e.localStorage.removeItem("getStartedPopup"), e.location.href = "/signin"
     })
    },
    onError: e => {
     console.error(e)
    }
   }),
   {
    data: T
   } = (0, eh.f)((0, tl.f)()),
   A = (0, F.g)("left_nav_referral", "treatment"),
   z = (0, F.g)("agent_builder", "enabled"),
   {
    getOneClickCheckoutConfig: M,
    tryOpenPaywallDialog: U
   } = (0, tc.w)(),
   {
    onRecorderLogoutIntegration: H
   } = (0, ti.useRecordingLogoutIntegration)(),
   $ = (0, td.f)(),
   B = `${m?.first_name} ${m?.last_name}`,
   W = m?.email,
   q = m?.user?.avatar_url,
   G = T?.plan_type,
   V = "free" === G || "reward" === G || "team_free" === G || "team_free_pro" === G || "premium_trial" === G || "premium" === G && S?.isAdmin,
   Q = !!C,
   Y = m?.user?.pending_invitations && m?.user?.pending_invitations?.length > 0,
   Z = f?.domain_label === "personal" || f?.domain_label === "edu",
   J = G === tf.g.FREE,
   ee = A && Z && J,
   et = (0, l.useCallback)(() => "free" === G || "reward" === G || "premium_trial" === G || T?.coupon?.code?.startsWith("OTLI") ? "premium" : "team_free" === G || "team_free_pro" === G ? null : "team", [G, T?.coupon]),
   ea = (0, l.useMemo)(() => {
    let e = et();
    return e ? M(e, !1) : null
   }, [et, M]),
   en = a(ea?.showReactivateText ? "reactivate" : ea?.dialogType === "cc-trials" ? "tryProForFree" : "upgradePlan"),
   ei = (0, l.useCallback)(() => {
    let e;
    if ((0, O.z)("General_ButtonAction", {
      UIInteractionType: P.iJ.primaryActivate,
      UIElementID: "leftNavMenuUpgrade"
     }), ea && U({
      config: ea,
      checkoutEntryPoint: P.dt.globalMenu
     })) {
     s(), c.showOverlay && c.toggle(!1);
     return
    }
    $((e = (0, e4.z)(), "free" === G || "reward" === G || "premium_trial" === G || T?.coupon.code?.startsWith("OTLI") ? `/purchase/pro${e?`?utm_content=${e}`:""}` : "team_free" === G || "team_free_pro" === G ? "/setting/plan" : `/purchase/team${e?`?utm_content=${e}`:""}`)), s(), c.showOverlay && c.toggle(!1)
   }, [ea, U, s, c, $]);
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(eK.f, {
    onClick: () => {
     s()
    },
    className: (0, n.P)("z-[-1] bg-transparent", !c.isExpanded && "translate-x-[56px]")
   }), (0, t.jsxs)("div", {
    className: "flex flex-col rounded-lg w-[265px] overflow-hidden bg-default border-subtle border-[1px] shadow-lg",
    "data-testid": "global-menu-modal",
    children: [!i && (0, t.jsxs)("div", {
     className: "flex gap-3 px-4 pt-4",
     children: [(0, t.jsx)(eG.E, {
      size: "md",
      imageUrl: q,
      name: B,
      "data-testid": "global-menu-avatar"
     }), (0, t.jsxs)("div", {
      className: "flex flex-col w-48",
      children: [(0, t.jsx)("span", {
       className: "text-md font-semibold truncate w-48",
       "data-testid": "global-menu-username",
       children: B
      }), (0, t.jsx)("span", {
       className: "text-xs text-muted truncate w-48",
       "data-testid": "global-menu-useremail",
       children: W
      })]
     })]
    }), (0, t.jsx)("div", {
     children: (0, t.jsxs)("div", {
      className: "flex flex-col p-3 pb-0",
      children: [z ? (0, t.jsxs)(t.Fragment, {
       children: [(0, t.jsx)("a", {
        href: R.H.AGENT_BUILDER,
        className: "px-1.5 py-2.5 hover:bg-default-hover hover:rounded-md",
        onClick: e => {
         (0, tg.f)() && e.preventDefault(), s(), c.showOverlay && c.toggle(!1)
        },
        children: (0, t.jsxs)("div", {
         className: "flex gap-3 text-sm font-semibold",
         children: [(0, t.jsx)(e0.f, {
          size: 20
         }), a("agentBuilder")]
        })
       }), (0, t.jsx)("hr", {
        className: "my-2 flex gap-3"
       })]
      }) : null, V && (0, t.jsx)("div", {
       className: "cursor-pointer px-1.5 py-2.5 hover:bg-default-hover hover:rounded-md text-palette-blue-700 text-sm",
       "data-testid": "upgrade-plan",
       onClick: ei,
       children: (0, t.jsxs)("div", {
        className: "flex gap-3 font-semibold",
        children: [(0, t.jsx)(w.f, {
         size: 20
        }), en]
       })
      }), (0, t.jsx)(e6.default, {
       href: "/setting/share-notes",
       className: "px-1.5 py-2.5 hover:bg-default-hover hover:rounded-md ",
       "data-testid": "global-menu-account-settings",
       onClick: () => {
        s(), c.showOverlay && c.toggle(!1)
       },
       children: (0, t.jsxs)("div", {
        className: "flex gap-3 text-sm font-semibold",
        children: [(0, t.jsx)(em.f, {
         size: 20
        }), a("accountSettings")]
       })
      }), !g && (0, t.jsx)(tn.f, {
       isCohortEnabled: !!r
      }), g && E && (0, t.jsx)(X.f, {
       iconStart: (0, t.jsx)(eY.f, {
        size: 20
       }),
       className: "px-1.5 py-2.5 h-10 hover:bg-default-hover hover:rounded-md flex-auto justify-start font-normal text-default text-sm font-semibold m-0 gap-2",
       variant: "ghost",
       "data-testid": "global-menu-desktop-settings-link",
       onClick: () => {
        s(), (0, u.h)("openDesktopSettings"), c.showOverlay && c.toggle(!1)
       },
       onKeyDown: () => {},
       children: "Desktop App Settings"
      }), !ee && (0, t.jsx)(e6.default, {
       href: "/inviting",
       className: "px-1.5 py-2.5 hover:bg-default-hover hover:rounded-md",
       "data-testid": "global-menu-refer-earn",
       onClick: () => {
        s(), c.showOverlay && c.toggle(!1), (0, O.z)("General_ButtonAction", {
         UIInteractionType: P.iJ.primaryActivate,
         UIElementID: "referral"
        })
       },
       children: (0, t.jsxs)("div", {
        className: "flex gap-3 text-sm font-semibold",
        children: [(0, t.jsx)(eZ.f, {
         size: 20
        }), a("referAndEarn")]
       })
      }), ee ? Q ? (0, t.jsx)("div", {
       className: "cursor-pointer px-1.5 py-2.5 hover:bg-default-hover hover:rounded-md",
       "data-testid": "global-menu-invite-teammates",
       onClick: () => {
        o("InviteTeammates"), (0, O.z)("General_ButtonAction", {
         UIInteractionType: P.iJ.primaryActivate,
         UIElementID: "workspaceMenuInviteTeam"
        })
       },
       onKeyDown: () => {},
       children: (0, t.jsxs)("div", {
        className: "flex gap-3 text-sm font-semibold",
        children: [(0, t.jsx)(e2.f, {
         size: 20
        }), a("inviteTeammates.title")]
       })
      }) : (0, t.jsx)(e6.default, {
       href: R.H.TEAM_PROFILE,
       className: "px-1.5 py-2.5 hover:bg-default-hover hover:rounded-md ",
       "data-testid": "create-workspace",
       onClick: () => {
        (0, O.z)("General_ButtonAction", {
         UIElementID: "leftNavCreateTeam",
         UIInteractionType: P.iJ.primaryActivate,
         Screen: "sideNav"
        }), (0, O.z)("Navigate_TeamSettings", {}), s(), c.showOverlay && c.toggle(!1)
       },
       children: (0, t.jsxs)("div", {
        className: "flex gap-3 text-sm font-semibold",
        children: [(0, t.jsx)(eQ.f, {
         size: 20
        }), a("createWorkspace")]
       })
      }) : null, (0, t.jsx)(e6.default, {
       href: "https://help.otter.ai/hc",
       target: "_blank",
       className: "px-1.5 py-2.5 hover:bg-default-hover hover:rounded-md",
       "data-testid": "global-menu-help-center",
       onClick: () => {
        (0, O.z)((0, P.VY)({
         UIInteractionType: P.iJ.primaryActivate,
         UIElementID: P.vw.leftNavHelpCenter
        }))
       },
       children: (0, t.jsxs)("div", {
        className: "flex gap-3 text-sm font-semibold",
        children: [(0, t.jsx)(eX.f, {
         size: 20
        }), a("helpCenter")]
       })
      }), (0, t.jsx)(e6.default, {
       href: function() {
        let e = new URL("https://help.otter.ai/hc/en-us/requests/new"),
         [t, a, n] = [W, G, m?.user?.date_joined?.split(" ")[0]],
         i = g ? tf._.DESKTOP : tf._.WEB;
        return e.searchParams.set("tf_anonymous_requester_email", t ?? ""), e.searchParams.set("tf_360037313674", a ?? ""), e.searchParams.set("tf_12298874755735", n ?? ""), e.searchParams.set(tf.w, i), e.toString()
       }(),
       target: "_blank",
       className: "px-1.5 py-2.5 hover:bg-default-hover hover:rounded-md",
       "data-testid": "global-menu-contact-support",
       onClick: () => {
        (0, O.z)((0, P.VY)({
         UIInteractionType: P.iJ.primaryActivate,
         UIElementID: P.vw.leftNavContactSupport
        }))
       },
       children: (0, t.jsxs)("div", {
        className: "flex gap-3 text-sm font-semibold",
        children: [(0, t.jsx)(e1.f, {
         size: 20
        }), a("contactSupport")]
       })
      }), (0, t.jsx)(X.f, {
       variant: "ghost",
       iconStart: (0, t.jsx)(eJ.f, {
        size: 20
       }),
       onClick: async () => {
        (0, O.z)((0, P.VY)({
         UIInteractionType: P.iJ.primaryActivate,
         UIElementID: P.vw.leftNavLogout
        })), await H() && ((0, tu.f)({
         screen: P.Uc.sideNav,
         reason: P.En.userInitiated
        }), (0, O.B)(), I.mutate())
       },
       className: "px-1.5 py-2.5 h-10 hover:bg-default-hover hover:rounded-md flex-auto justify-start font-normal text-default text-sm font-semibold m-0 gap-2",
       "data-testid": "global-menu-logout",
       children: a("logout")
      }), (0, t.jsx)("hr", {
       className: "my-2 flex gap-3"
      }), (0, t.jsx)(e6.default, {
       href: "https://otter.ai/integrations/mobile?utm_medium=downloadmobileapp&utm_source=usermenu",
       target: "_blank",
       "data-testid": "global-menu-download-mobile-app",
       className: "flex gap-3 text-sm font-semibold px-1.5 py-2.5 hover:bg-default-hover hover:rounded-md",
       onClick: () => {
        (0, O.z)("General_ButtonAction", {
         UIInteractionType: P.iJ.primaryActivate,
         UIElementID: "userMenuDownloadMobile"
        })
       },
       children: a("downloadMobileApp")
      }), !g && (0, t.jsx)(e6.default, {
       href: `${x}?utm_medium=downloaddesktopapp&utm_source=usermenu`,
       target: "_blank",
       "data-testid": "global-menu-download-desktop-app",
       className: "flex gap-3 text-sm font-semibold px-1.5 py-2.5 hover:bg-default-hover hover:rounded-md",
       onClick: e => {
        (0, O.z)("General_ButtonAction", {
         UIInteractionType: P.iJ.primaryActivate,
         UIElementID: "downloadDesktopApp",
         SourceType: "classicLeftNavUserMenu"
        }), (0, tr.X)();
        let t = (0, tr.Y)();
        t && (e.preventDefault(), (0, tx.L)(e => e.open(t, "_blank")))
       },
       children: a("downloadDesktopApp")
      })]
     })
    }), Q && (0, t.jsx)(tb, {}), Y && !Q && (0, t.jsx)(tv, {})]
   })]
  })
 }
 let tj = "GlobalMenu";

 function ty(e) {
  let {
   children: a,
   navWidth: n,
   isCleanUiUxCohortEnabled: i
  } = e, {
   isActive: r
  } = (0, K.i)(tj), s = (0, v.$)(), o = (0, l.useMemo)(() => n > 280 ? 300 - n : 10, [n]);
  return (0, t.jsx)("div", {
   children: (0, t.jsx)(tp.f, {
    content: r && (0, t.jsx)(t_, {
     hideUserInfo: s.isExpanded,
     isCleanUiUxCohortEnabled: i
    }),
    offset: s.isExpanded ? -44 : 10,
    offsetX: s.isExpanded ? o : 0,
    placement: s.isExpanded ? "top-left" : "right",
    children: (0, t.jsx)(K.M, {
     modalKey: tj,
     children: a
    })
   })
  })
 }
 var tN = e.i(536186);
 let tw = ["domainMatchingWorkspaces"];

 function tk(e, t = {}) {
  return {
   ...t,
   queryKey: tw,
   queryFn: async () => (await (0, ef.Rd)({
    query: {
     userid: e
    },
    throwOnError: !0
   })).data
  }
 }
 var tE = e.i(545250),
  tC = e.i(976601);

 function tS() {
  let {
   isDesktop: e
  } = (0, d.z)(), a = (0, L.r)("left-nav.globalMenu.workspace"), {
   workspace: n
  } = (0, eT.f)(), i = n?.pending_members?.filter(e => "requested to join" === e.member_status).length ?? 0, r = e ? e6.default : "a";
  return (0, t.jsx)(r, {
   "data-testid": "workspace-join-requests-link",
   href: `${R.H.TEAM_PROFILE}?filter=requested`,
   className: "block px-4 py-2",
   onClick: () => {
    (0, O.z)("General_ButtonAction", {
     UIElementID: "leftNavJoinRequests",
     UIInteractionType: "primaryActivate",
     Screen: "sideNav"
    })
   },
   children: (0, t.jsxs)("div", {
    className: "flex gap-2 text-xs items-center align-middle justify-between",
    children: [a("joinRequests"), " ", i > 0 && (0, t.jsx)(tC.f, {
     size: "sm",
     variant: "primary",
     children: i
    })]
   })
  })
 }
 var tI = e.i(464291);

 function tT() {
  let {
   hideModal: e
  } = (0, K.C)(), {
   data: a
  } = (0, eh.f)((0, to.G)()), {
   handleJoinFor2FA: n,
   joiningWorkspaceId: i
  } = function() {
   let e = (0, L.r)("left-nav.globalMenu"),
    a = (0, M.useRouter)(),
    n = (0, M.usePathname)(),
    i = (0, ex.d)(),
    {
     data: r
    } = (0, eh.f)((0, to.G)()),
    [s, o] = (0, l.useState)(null),
    d = (0, tI.f)({
     onSuccess: () => {
      r?.user?.agenda_settings?.auto_start_on ? window.location.replace(`/${R.H.WELCOME}?new_onboarding=workspace_member&r=${n}`) : (o(null), i.invalidateQueries({
       queryKey: ["workspace"]
      }), i.invalidateQueries({
       queryKey: ["subscription"]
      }), i.invalidateQueries({
       queryKey: ["user"]
      }), i.invalidateQueries({
       queryKey: ["domainMatchingWorkspaces"]
      }), (0, J.a)((0, t.jsx)(ei.r, {
       description: e("joinWorkspaceSuccess"),
       altText: "Successfully joined workspace",
       showCloseIcon: !0
      })))
     },
     onError: e => {
      o(null), (0, J.a)((0, t.jsx)(ei.F, {
       description: e.message ?? "Failed to join workspace",
       showCloseIcon: !0
      }))
     }
    });
   return {
    handleJoinFor2FA: i => {
     if ((0, O.z)("General_ButtonAction", {
       Screen: "sideNav",
       UIElementID: "leftNavJoin",
       UIInteractionType: "primaryActivate",
       WorkspaceDiscoverability: i.settings?.discoverability
      }), i.settings?.discoverability === "private" && i.two_factor_required && !r?.user?.two_factor?.two_factor_type) {
      (0, J.a)((0, t.jsx)(ei.r, {
       description: e("twoFactorRequired", {
        workspace: i.name
       }),
       altText: "Two-factor authentication required",
       showCloseIcon: !0
      }));
      let r = encodeURIComponent(n);
      a.push(`/${R.H.TWO_FACTOR_SETUP}?r=${r}&j=true`);
      return
     }
     o(i.id), d.mutate(i.id.toString())
    },
    joiningWorkspaceId: s
   }
  }(), r = String(a?.user.id), {
   data: s,
   isLoading: o
  } = (0, eh.f)(tk(r)), d = a?.user.pending_requests;
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(eK.f, {
    onClick: () => {
     e()
    },
    className: "z-[-1] bg-transparent"
   }), (0, t.jsxs)("div", {
    className: "w-80 rounded-xl shadow-lg bg-default border border-default",
    children: [o && (0, t.jsx)("div", {
     className: "p-4 text-center text-subtle",
     children: "Loading..."
    }), s?.workspaces.length === 0 && (0, t.jsx)("div", {
     className: "p-4 text-center text-subtle",
     children: "No workspaces found"
    }), s?.workspaces.map(e => {
     let a = d?.some(t => t.id === e.id),
      r = i === e.id;
     return (0, t.jsx)("div", {
      "data-testid": "join-workspace",
      className: "flex justify-between items-center p-4 border-b last:border-b-0",
      children: (0, t.jsxs)("div", {
       className: "flex flex-col gap-1 items-start w-full",
       children: [(0, t.jsx)("div", {
        className: "text-lg font-semibold truncate whitespace-nowrap overflow-hidden",
        children: e.name
       }), (0, t.jsxs)("div", {
        className: "flex w-full justify-between items-center",
        children: [(0, t.jsxs)("div", {
         className: "flex items-center gap-x-2 text-sm text-subtle",
         children: [(0, t.jsx)("span", {
          children: e.workspace_type
         }), (0, t.jsx)("span", {
          children: "•"
         }), (0, t.jsxs)("span", {
          children: [e.member_count, " members"]
         })]
        }), (0, t.jsx)(X.f, {
         "data-testid": "join-workspace-button",
         onClick: () => {
          n(e)
         },
         variant: "primary",
         className: "h-[30px] px-2",
         disabled: a || r,
         children: a ? "Pending" : r ? "Joining..." : "Join"
        })]
       })]
      })
     }, e.id)
    })]
   })]
  })
 }
 let tA = "JoinWorkspaceMenu";

 function tz(e) {
  let {
   children: a
  } = e, {
   isActive: n
  } = (0, K.i)(tA);
  return (0, t.jsx)(tp.f, {
   content: n && (0, t.jsx)(tT, {}),
   offset: 9,
   placement: "bottom",
   align: "start",
   children: (0, t.jsx)(K.M, {
    modalKey: tA,
    children: a
   })
  })
 }

 function tP() {
  let e = (0, L.r)("left-nav.globalMenu"),
   {
    data: a,
    isLoading: n
   } = (0, eh.f)((0, to.G)()),
   {
    data: i,
    isLoading: r
   } = (0, eh.f)(tk(String(a?.user.id))),
   {
    workspace: s,
    adminStatus: l,
    isLoading: o
   } = (0, eT.f)(),
   {
    data: d,
    isLoading: c
   } = (0, eh.f)((0, tl.f)()),
   {
    data: u
   } = (0, eh.f)((0, ts.f)({
    email: a?.email || ""
   })),
   m = (0, v.$)(),
   f = !!s,
   p = (a?.user?.pending_requests?.length ?? 0) > 0,
   h = (i?.workspaces?.length ?? 0) > 0,
   x = (s?.pending_members?.filter(e => "requested to join" === e.member_status).length ?? 0) > 0,
   g = l?.isAdmin || s?.invite_permission !== "admin",
   b = (0, F.g)("left_nav_referral", "treatment"),
   _ = u?.domain_label === "personal" || u?.domain_label === "edu",
   j = d?.plan_type === tf.g.FREE,
   y = d?.plan_type === tf.g.PREMIUM || d?.plan_type === tf.g.TEAM || d?.plan_type === tf.g.ENTERPRISE || d?.plan_type === tf.g.PREMIUM_TRIAL,
   N = f && y,
   w = {
    JoinRequestMenu: (0, t.jsx)(tS, {}),
    CreateWorkspaceMenu: (0, t.jsx)(e6.default, {
     "data-testid": "create-workspace",
     href: R.H.TEAM_PROFILE,
     className: "block p-2",
     onClick: () => {
      (0, O.z)("General_ButtonAction", {
       UIElementID: "leftNavCreateTeam",
       UIInteractionType: "primaryActivate",
       Screen: "sideNav"
      }), (0, O.z)("Navigate_TeamSettings", {})
     },
     children: (0, t.jsxs)("div", {
      className: "flex gap-2 text-xs items-center align-middle",
      children: [(0, t.jsx)(eQ.f, {}), e("createWorkspace")]
     })
    }),
    InviteTeammates: (0, t.jsx)(eD, {
     children: (0, t.jsx)("div", {
      "data-testid": "invite-teammates-modal-trigger",
      className: "cursor-pointer",
      children: (0, t.jsx)("button", {
       className: "block p-2",
       onClick: () => {
        (0, O.z)("General_ButtonAction", {
         UIElementID: "workspaceMenuInviteTeam",
         UIInteractionType: "primaryActivate",
         Screen: "sideNav"
        }), (0, O.z)("Navigate_TeamSettings", {})
       },
       children: (0, t.jsxs)("div", {
        className: "flex gap-2 text-xs items-center align-middle",
        children: [(0, t.jsx)(e2.f, {}), e("inviteTeammates.title")]
       })
      })
     })
    }),
    JoinWorkspace: (0, t.jsx)(tz, {
     children: (0, t.jsx)("div", {
      "data-testid": "workspace-to-join-trigger",
      className: "block p-2",
      children: (0, t.jsxs)("div", {
       className: "flex gap-2 text-xs items-center align-middle cursor-pointer",
       children: [(0, t.jsx)(k.f, {}), e("workspaceToJoin")]
      })
     })
    }),
    GetProForFree: (0, t.jsx)(e6.default, {
     href: "/inviting",
     className: "block p-2",
     "data-testid": "global-menu-refer-earn",
     onClick: () => {
      (0, O.z)("General_ButtonAction", {
       UIInteractionType: "primaryActivate",
       UIElementID: "referral"
      }), m.showOverlay && m.toggle(!1)
     },
     children: (0, t.jsxs)("div", {
      className: "flex gap-2 text-xs items-center align-middle",
      children: [(0, t.jsx)(eZ.f, {}), e("getProForFree")]
     })
    })
   };
  return (0, t.jsx)(tE.E, {
   children: function() {
    let e = e => (0, t.jsx)("div", {
     className: "text-default font-semibold h-fit hover:bg-default-hover truncate",
     children: e
    });
    if (!u || n || o || r || c) return e((0, t.jsxs)("div", {
     className: "flex gap-2 text-xs items-center align-middle justify-center h-[37px]",
     children: [(0, t.jsx)(tN.l, {
      className: "h-4 w-5 "
     }), (0, t.jsx)(tN.l, {
      className: "h-4 w-32"
     })]
    }));
    if (b && _ && j) return e(w.GetProForFree);
    if (f) {
     if (x && l?.isAdmin) return e(w.JoinRequestMenu);
     if (g) return e(w.InviteTeammates);
     if (N) return null
    }
    return e(p || h ? w.JoinWorkspace : w.CreateWorkspaceMenu)
   }()
  })
 }

 function tO({
  navWidth: e,
  isCleanUiUxCohortEnabled: a
 }) {
  let {
   activeModalKey: i
  } = (0, K.C)(), r = (0, v.$)(), {
   user: s
  } = (0, Q.f)(), {
   isDesktop: l
  } = (0, d.z)(), o = `${s?.first_name} ${s?.last_name}`;
  return s ? (0, t.jsxs)(b.T, {
   className: (0, n.P)("gap-0", r.showExpanded ? (0, n.P)("rounded-lg border-solid border border-subtle divide-y divide-subtle flex-shrink-0 bg-default mt-0", l && "mx-4") : (0, n.P)("mt-0", !l && "pt-2")),
   children: [(0, t.jsx)(ty, {
    navWidth: e,
    isCleanUiUxCohortEnabled: a,
    children: (0, t.jsx)("div", {
     className: (0, n.P)("flex border-subtle w-full", r.showExpanded ? "hover:bg-default-hover" : "hover:rounded-full justify-center"),
     children: (0, t.jsx)(b.k, {
      "data-testid": "user_info_button",
      isSelected: "GlobalMenu" === i,
      boldWhenActive: !1,
      appendStart: (0, t.jsx)(eG.E, {
       size: "xs",
       imageUrl: s?.user?.avatar_url,
       name: o
      }),
      appendEnd: (0, t.jsx)("div", {
       className: (0, n.P)("transition-transform duration-200", "GlobalMenu" === i ? "rotate-0" : "rotate-180"),
       children: (0, t.jsx)(eV.f, {
        size: 24
       })
      }),
      className: (0, n.P)("h-fit", r.showExpanded ? "hover:bg-default-hover !rounded-none py-1 w-full" : "px-2 py-1.5 w-fit"),
      children: (0, t.jsxs)("div", {
       className: "flex flex-col items-start",
       children: [(0, t.jsx)("div", {
        "data-testid": "user_name_field",
        className: "font-semibold text-sm truncate w-full",
        children: o
       }), (0, t.jsx)("div", {
        className: "text-muted text-xs truncate w-full",
        "data-testid": "user_email",
        children: s?.email
       })]
      })
     })
    })
   }), (0, t.jsx)(tP, {})]
  }) : null
 }
 var tD = e.i(484315),
  tM = e.i(992209);
 let tL = new Set(["GlobalMenu", "JoinWorkspaceMenu", "OverlayMenu", "notificationModal"]);
 var tR = e.i(222905),
  tF = e.i(5864),
  tU = e.i(790534),
  tH = e.i(988871),
  t$ = e.i(348855);

 function tB(e) {
  let a, {
    minWidth: n,
    maxWidth: i
   } = e,
   {
    activeModalKey: r,
    hideModal: s
   } = (0, K.C)(),
   {
    user: o
   } = (0, Q.f)(),
   {
    renderFooter: d,
    showLeftNavFooter: c
   } = {
    renderFooter: (e, n = !1) => e && a ? (0, t.jsx)(tH.f, {
     isCollapsed: n
    }) : null,
    showLeftNavFooter: a = "tall" === (0, t$.E)()
   },
   {
    isChannelOrganizationTreatment: u,
    isPrivateChatEnabled: m,
    isNewChatUser: f,
    isNextJsDarkModeEnabled: p,
    isCleanUiUxCohortEnabled: h
   } = function() {
    let e = (0, L.r)("left-nav.common"),
     t = (0, F.g)("channel_organization", "treatment"),
     a = (0, F.f)("ai_chat_2.0_experiment"),
     n = (0, F.f)("ai_chat_2.0_experiment_new_user"),
     i = (0, F.g)(tU.X, tU.q),
     r = (0, F.d)(tR.A),
     s = (0, F.d)(tR.v),
     {
      cohortEnabled: l
     } = (0, tF.t)({
      experimentGroup: r.group,
      newUsersGroup: s.group
     });
    return {
     isChannelOrganizationTreatment: t,
     isPrivateChatEnabled: a,
     isNewChatUser: n,
     isNextJsDarkModeEnabled: i,
     isCleanUiUxCohortEnabled: l,
     appsPageCaption: e("integrations")
    }
   }(),
   x = `${o?.first_name} ${o?.last_name}`,
   g = (0, v.$)(),
   b = (0, tM.f)(tE.U),
   [_, j] = (0, l.useState)(n),
   y = (0, l.useRef)(!1),
   N = (0, l.useRef)(null),
   {
    handleMouseDown: w
   } = (0, th.e)({
    userResizeHandleRef: N,
    isUserResizing: y,
    minWidth: n,
    maxWidth: i,
    setWidth: j
   });
  (0, l.useEffect)(() => {
   null != r && tL.has(r) && s()
  }, [g.isExpanded]), (0, l.useEffect)(() => {
   if (!r) {
    let e = document.querySelector('[data-testid="left-nav-bar"]');
    e && !e.contains(document.activeElement) && b.toggle(!1)
   }
  }, [r]);
  let k = (0, l.useCallback)(() => g.toggle(!1), [g.toggle]);
  return (0, tD.f)(k, g.showOverlay), {
   user: o,
   user_name: x,
   activeModalKey: r,
   hideModal: s,
   leftNavResize: g,
   leftNavIsHovered: b,
   width: _,
   isUserResizing: y,
   userResizeHandleRef: N,
   handleMouseDown: w,
   renderFooter: d,
   showLeftNavFooter: c,
   isChannelOrganizationTreatment: u,
   isPrivateChatEnabled: m,
   isNewChatUser: f,
   isNextJsDarkModeEnabled: p,
   isCleanUiUxCohortEnabled: h
  }
 }
 e.i(347851);
 var tW = e.i(8495),
  tq = e.i(140789),
  tG = e.i(538863),
  tV = e.i(367978),
  tK = e.i(56952),
  tQ = e.i(348629);
 let tY = e.i(965296).A,
  tZ = (0, e8.N)("left-nav-bfcm-2026-dismissed-at", null, void 0, {
   getOnInit: !0
  });
 var tJ = e.i(187067),
  tX = e.i(393527),
  t0 = e.i(808211),
  t1 = e.i(935573),
  t2 = e.i(684126),
  t4 = e.i(929990);

 function t3() {
  let [e, a] = function() {
   let [e, t] = (0, D.q)(tZ);
   return [null !== e && Date.now() - e < tY, () => t(Date.now())]
  }(), n = (0, F.f)(tX.a, {
   enabled: !e
  });
  return e || !n ? null : (0, t.jsx)(t5, {
   onDismiss: a
  })
 }

 function t5({
  onDismiss: e
 }) {
  let a = (0, L.r)("left-nav.bfcmPromo"),
   n = (0, L.r)("common.button"),
   {
    isVisible: i,
    href: r,
    campaign: s,
    planType: l
   } = function() {
    let {
     data: e,
     isLoading: t
    } = (0, eh.f)((0, tl.f)()), {
     workspace: a,
     isLoading: n
    } = (0, eT.f)(), i = (0, t2.f)(), {
     campaign: r,
     isLoading: s
    } = (0, t1.f)(), l = (0, tJ.a)(r);
    if (t || n || s || !e || a?.settings?.sales_assisted) return {
     isVisible: !1,
     href: l,
     campaign: r
    };
    let o = e.plan?.type;
    if ((0, t0.c)(e)) return {
     isVisible: !0,
     href: l,
     campaign: r,
     planType: o
    };
    let d = (0, t0.W)(e),
     c = (0, t0.m)(e) || d,
     u = (0, tJ.T)({
      campaign: r,
      isBusiness: d
     });
    return {
     isVisible: c && i,
     href: (0, tJ.K)(u),
     campaign: r,
     planType: o
    }
   }();
  return i ? (0, t.jsxs)("div", {
   "data-testid": "bfcm-promo",
   className: "relative mx-4 mb-2 px-2.5 py-3 rounded-lg bg-secondary flex flex-col gap-1.5",
   children: [(0, t.jsx)(er.f, {
    variant: "ghost",
    size: "xs",
    className: "absolute top-2 right-2 rounded-full text-muted hover:bg-secondary-hover hover:text-default",
    "aria-label": n("close"),
    "data-testid": "bfcm-promo-dismiss",
    onClick: e,
    children: (0, t.jsx)(tQ.f, {
     size: 18
    })
   }), (0, t.jsx)("p", {
    className: "pr-6 text-sm leading-[normal] font-semibold text-default",
    children: a(`${s}.title`)
   }), (0, t.jsx)("p", {
    className: "text-xs leading-[normal] text-subtle",
    children: a(`${s}.description`)
   }), (0, t.jsxs)(e6.default, {
    href: r,
    "data-testid": "bfcm-promo-cta",
    onClick: () => (0, t4.z)({
     sourceType: "bfcm2026ClassicLeftNav",
     planType: l
    }),
    className: "text-xs leading-[normal] font-semibold text-primary hover:underline self-start mt-1.5 inline-flex items-center gap-1",
    children: [a("cta"), (0, t.jsx)(tK.f, {
     size: 16
    })]
   })]
  }) : null
 }
 var t8 = e.i(529118),
  t6 = e.i(420289),
  t9 = e.i(562487),
  t7 = e.i(897679),
  ae = e.i(946035),
  at = e.i(778733);

 function aa(e) {
  return (0, at.k)(e, !0) ?? !1
 }

 function an() {
  return aa(at.H.DESKTOP_PROMO_LEFT_NAV_SEEN)
 }

 function ai() {
  return aa(at.H.DESKTOP_PROMO_LEFT_NAV_BACKFILL_DONE)
 }
 async function ar() {
  if (an()) return !0;
  if (ai()) return !1;
  let {
   queryFn: e
  } = (0, t6.f)(), {
   has_seen_desktop_promo_left_nav: t
  } = await e();
  return t && (0, at.O)(at.H.DESKTOP_PROMO_LEFT_NAV_SEEN, !0, !0), (0, at.O)(at.H.DESKTOP_PROMO_LEFT_NAV_BACKFILL_DONE, !0, !0), t
 }

 function as() {
  return !(0, F.g)("desktop_promotion_left_nav", "enabled") || (0, e4.y)() || (0, e4.G)() ? null : (0, t.jsx)(al, {})
 }

 function al() {
  return (0, F.f)(tr.c) ? (0, t.jsx)(ad, {}) : (0, t.jsx)(ao, {})
 }

 function ao() {
  let e = (0, L.r)("left-nav.desktopPromo"),
   a = (0, e7.useConfig)("MAC_DESKTOP_DOWNLOAD_URL"),
   n = (0, e7.useConfig)("WINDOWS_DESKTOP_DOWNLOAD_URL"),
   [i, r] = (0, l.useState)(an),
   [s, o] = (0, l.useState)(() => an() || ai()),
   d = !i && !s;
  (0, l.useEffect)(() => {
   if (!d) return;
   let e = !1;
   return ar().then(t => {
    e || (t && r(!0), o(!0))
   }).catch(() => {
    e || o(!0)
   }), () => {
    e = !0
   }
  }, [d]);
  let c = !i && s;
  return ((0, t8.F)(c ? "classicLeftNavControl" : null), c) ? (0, t.jsxs)("div", {
   className: "mx-4 mb-2 p-3 rounded-lg bg-secondary flex flex-col gap-1",
   children: [(0, t.jsx)("p", {
    className: "text-sm font-semibold text-default",
    children: e("title")
   }), (0, t.jsx)("p", {
    className: "text-sm text-muted",
    children: e("description")
   }), (0, t.jsxs)("button", {
    "data-testid": "desktop-promo-download-btn",
    type: "button",
    onClick: () => {
     let e = "classicLeftNavControl";
     (0, t8.a)("desktopPromoDownload", e), r(!0), (0, tr.D)("sideNav", {
      mac: a,
      windows: n,
      sourceType: e
     })
    },
    className: "text-sm text-primary hover:underline self-start mt-0.5 inline-flex items-center gap-1",
    children: [e("download"), (0, t.jsx)(tK.f, {
     size: 16
    })]
   })]
  }) : null
 }

 function ad() {
  let e = (0, L.r)("left-nav.desktopPromo"),
   a = (0, L.r)("common.button"),
   i = (0, e7.useConfig)("MAC_DESKTOP_DOWNLOAD_URL"),
   r = (0, e7.useConfig)("WINDOWS_DESKTOP_DOWNLOAD_URL"),
   {
    data: s,
    isSuccess: o
   } = (0, eh.f)((0, t6.f)()),
   {
    mutate: d
   } = (0, t9.f)(),
   [c, u] = (0, l.useState)(!1),
   m = o && !c && "hidden" !== s.desktop_promo_state;
  (0, t7.f)(m);
  let f = o && "sign_in" === s.desktop_promo_state,
   p = f ? "classicLeftNavSignInState" : "classicLeftNavDownloadState";
  if ((0, t8.F)(m ? p : null), !m) return null;
  let h = e => {
   (0, t8.a)("desktopPromoDownload", e), d(void 0), (0, tr.D)("sideNav", {
    mac: i,
    windows: r,
    sourceType: e
   })
  };
  return (0, t.jsxs)("div", {
   className: "relative mx-4 mb-2 px-2.5 py-3 rounded-lg bg-secondary flex flex-col gap-1.5",
   children: [(0, t.jsx)(er.f, {
    variant: "ghost",
    size: "xs",
    className: "absolute top-2 right-2 rounded-full text-muted hover:bg-secondary-hover hover:text-default",
    "aria-label": a("close"),
    "data-testid": "desktop-promo-dismiss",
    onClick: () => {
     (0, t8.O)(p), u(!0), d("dismiss")
    },
    children: (0, t.jsx)(tQ.f, {
     size: 18
    })
   }), (0, t.jsx)("p", {
    className: "pr-6 text-sm leading-[normal] font-semibold text-default",
    children: e(f ? "signInTitle" : "title")
   }), (0, t.jsx)("p", {
    className: (0, n.P)("text-xs text-subtle", f ? "leading-[1.5]" : "leading-[normal]"),
    children: e(f ? "signInDescription" : "description")
   }), f ? (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsxs)("button", {
     "data-testid": "desktop-promo-open",
     type: "button",
     onClick: () => {
      (0, t8.a)("desktopPromoOpenApp", p), (0, ae.i)(`/${R.H.SIGNIN}`)
     },
     className: "text-xs leading-[normal] font-semibold text-primary hover:underline self-start mt-2 inline-flex items-center gap-1",
     children: [e("openApp"), (0, t.jsx)(tK.f, {
      size: 16
     })]
    }), (0, t.jsxs)("p", {
     className: "mt-2 text-xs leading-[1.5] text-subtle",
     children: [e("needApp"), " ", (0, t.jsx)("button", {
      "data-testid": "desktop-promo-download-again",
      type: "button",
      onClick: () => h("classicLeftNavSignInState"),
      className: "font-semibold text-primary hover:underline",
      children: e("downloadAgain")
     })]
    })]
   }) : (0, t.jsxs)("button", {
    "data-testid": "desktop-promo-download-btn",
    type: "button",
    onClick: () => h("classicLeftNavDownloadState"),
    className: "text-xs leading-[normal] font-semibold text-primary hover:underline self-start mt-1.5 inline-flex items-center gap-1",
    children: [e("download"), (0, t.jsx)(tK.f, {
     size: 16
    })]
   })]
  })
 }

 function ac({
  className: e
 }) {
  let a = (0, L.r)("left-nav.common"),
   i = (0, e4.y)(),
   {
    activeModalKey: s,
    leftNavResize: l,
    leftNavIsHovered: o,
    width: d,
    isUserResizing: c,
    userResizeHandleRef: u,
    handleMouseDown: m,
    renderFooter: f,
    showLeftNavFooter: p,
    isChannelOrganizationTreatment: h,
    isPrivateChatEnabled: g,
    isNewChatUser: b,
    isNextJsDarkModeEnabled: y,
    isCleanUiUxCohortEnabled: N
   } = tB({
    minWidth: tV.V,
    maxWidth: tV.i
   });
  return (0, t.jsxs)(t.Fragment, {
   children: [l.showOverlay && (0, t.jsx)(eK.f, {
    dimNativeTabs: !0,
    className: "z-[800]",
    onClick: () => l.toggle(!1)
   }), (0, t.jsx)("div", {
    "data-testid": "left-nav-bar",
    "data-bounds-occluder": !0,
    style: {
     transitionDuration: l.isResizing && !c.current ? `${tf.v}ms` : void 0,
     width: "mobile" === l.screenWidth ? "0px" : l.showOverlay || l.isNarrowWidth && !l.isExpanded ? `${tV.E}px` : `${d}px`
    },
    className: (0, n.P)("h-full", "relative", "web" === l.screenWidth ? !c.current && "transition-[width]" : "transition-[transform]", "mobile" === l.screenWidth && !l.isNarrowWidth && !l.isExpanded && "translate-x-[-100%] w-0"),
    children: (0, t.jsx)(_.b, {
     children: (0, t.jsxs)("div", {
      className: (0, n.P)("flex h-full overflow-visible ease-in-out transition-[width, transform]", e, !l.isNarrowWidth && !l.isExpanded && "translate-x-[-100%]", "web" === l.screenWidth ? "relative" : "absolute z-[900]"),
      style: {
       transitionDuration: l.isResizing && !c.current ? `${tf.v}ms` : void 0,
       width: l.isNarrowWidth && !l.isExpanded ? `${tV.E}px` : `${d}px`
      },
      children: [(0, t.jsxs)("div", {
       className: "w-full h-full",
       children: [(0, t.jsxs)("div", {
        className: (0, n.P)("h-full flex flex-col bg-default top-0 left-0 z-40 relative border-r border-subtle", i && "pb-8"),
        onMouseEnter: () => {
         o.toggle(!0)
        },
        onMouseLeave: () => {
         o.toggle(!1)
        },
        onFocus: () => {
         o.toggle(!0)
        },
        onBlur: e => {
         "GlobalMenu" !== s && (e.currentTarget.contains(e.relatedTarget) || e.currentTarget.matches(":hover") || o.toggle(!1))
        },
        children: [(0, t.jsxs)("div", {
         className: (0, n.P)("flex flex-col px-4", l.showExpanded ? "px-4" : "px-1"),
         children: [(0, t.jsxs)("div", {
          className: (0, n.P)("flex flex-row flex-nowrap items-center transition-all", l.showExpanded ? "pl-2 py-3.5 justify-between gap-5" : "justify-center pt-3 gap-0"),
          children: [(0, t.jsxs)("div", {
           className: (0, n.P)(!l.isExpanded && "flex justify-center items-center h-[38px] w-[38px]"),
           children: [(0, t.jsx)(e6.default, {
            "data-testid": "otter-logo",
            "aria-label": a("otterLogoAriaLabel"),
            href: "/home",
            className: (0, n.P)("w-fit absolute left-0 top-5 transition-all duration-100", l.isExpanded ? "left-5" : "left-2", !l.showExpanded && o.value ? "opacity-0" : "opacity-1"),
            children: (0, t.jsx)(tG.f, {
             "data-testid": "otter-logo",
             className: "text-palette-blue-700 ease-out max-h-[29px] transition-[height,width]",
             style: {
              transitionDuration: c.current ? "" : `${tf.v}ms`
             },
             onClick: () => {
              (0, O.z)("Navigate_Home", {
               UIElementID: "navBarHome",
               NavBarState: l.showExpanded ? "wide" : "slim"
              })
             },
             width: l.isExpanded || l.isExpanding ? 48 : 38
            })
           }), !l.isExpanded && !l.isResizing && (0, t.jsx)(v.d, {
            className: (0, n.P)(!l.isExpanded && "absolute")
           })]
          }), l.showExpanded && (0, t.jsxs)("div", {
           className: "flex items-center gap-1",
           children: [(0, t.jsx)(v.d, {}), y && !i && (0, t.jsx)(x.f, {
            className: (0, n.P)("relative flex items-center justify-center rounded-full bg-gray-200 dark:bg-secondary-hover transform transition-scale ease-out duration-50", l.showExpanded ? "scale-100" : "scale-0")
           }), (0, t.jsx)(j.F, {
            className: (0, n.P)("relative flex items-center justify-center rounded-full bg-gray-200 dark:bg-secondary-hover transform transition-scale ease-out duration-50", l.showExpanded ? "scale-100" : "scale-0")
           })]
          })]
         }), (0, t.jsx)(eR.m, {
          fallback: null,
          onError: (0, eF.f)({
           loggerName: "left-nav",
           eventName: "LeftNavSectionError",
           section: "UserProfileSection"
          }),
          children: (0, t.jsx)(tO, {
           navWidth: d,
           isCleanUiUxCohortEnabled: N
          })
         }), (0, t.jsx)("div", {
          className: (0, n.P)("flex flex-col justify-center items-center transform transition-height ease-out", l.showExpanded ? "h-0 p-0" : "h-fit pb-1.5"),
          style: {
           transitionDuration: c.current ? "" : `${tf.v}ms`
          },
          children: !l.showExpanded && (0, t.jsx)(j.F, {
           className: (0, n.P)("relative flex items-center justify-center w-10 h-10 rounded-lg bg-gray-200 dark:bg-secondary-hover ease-out duration-50", l.showExpanded ? " opacity-0" : "opacity-1", !l.showExpanded && l.isResizing ? "transisstion-all" : "")
          })
         })]
        }), (0, t.jsxs)(r.u, {
         children: [(0, t.jsx)(r.N, {
          children: (0, t.jsx)("div", {
           className: (0, n.P)("overflow-y-auto overflow-x-hidden grow transition-[margin-top]", l.showExpanded ? "px-4 mt-3" : "w-full"),
           style: {
            transitionDuration: c.current ? "" : `${tf.v}ms`
           },
           children: (0, t.jsxs)("div", {
            className: (0, n.P)(!l.showExpanded && "flex flex-col items-center justify-center"),
            children: [(0, t.jsx)(Y, {
             isPrivateChatEnabled: g,
             isNewChatUser: b
            }), (0, t.jsx)(eq, {
             isChannelOrganizationTreatment: h
            })]
           })
          })
         }), (0, t.jsx)(r.V, {
          orientation: "vertical",
          className: "otter-scrollbar-color p-0.5",
          children: (0, t.jsx)(r.Y, {
           className: "!bg-[var(--otter-scrollbar-thumb-color)] hover:!bg-[var(--otter-scrollbar-thumb-hover-color)] before:min-w-0 before:w-3"
          })
         })]
        }), l.isExpanded && (0, t.jsx)(eR.m, {
         fallback: null,
         onError: (0, eF.f)({
          loggerName: "left-nav",
          eventName: "LeftNavSectionError",
          section: "BFCMPromoBanner"
         }),
         children: (0, t.jsx)(t3, {})
        }), l.isExpanded && (0, t.jsx)(eR.m, {
         fallback: null,
         onError: (0, eF.f)({
          loggerName: "left-nav",
          eventName: "LeftNavSectionError",
          section: "DesktopPromoBanner"
         }),
         children: (0, t.jsx)(as, {})
        }), (0, t.jsx)(eR.m, {
         fallback: null,
         onError: (0, eF.f)({
          loggerName: "left-nav",
          eventName: "LeftNavSectionError",
          section: "LeftNavFooter"
         }),
         children: l.isExpanded && p && f(l.isExpanded)
        }), (0, t.jsx)(eR.m, {
         fallback: null,
         onError: (0, eF.f)({
          loggerName: "left-nav",
          eventName: "LeftNavSectionError",
          section: "RecorderDocked"
         }),
         children: l.isExpanded && (0, t.jsx)(tW.f, {})
        })]
       }), (0, t.jsx)(eR.m, {
        fallback: null,
        onError: (0, eF.f)({
         loggerName: "left-nav",
         eventName: "LeftNavSectionError",
         section: "NavModals"
        }),
        children: (0, t.jsx)(eL, {})
       })]
      }), h && (0, t.jsx)("div", {
       ref: u,
       className: (0, n.P)('w-1 absolute -right-1 top-0 h-full z-50 before:absolute before:w-2 before:left-0 before:h-full before:content-[""] transition-colors duration-150 ml-2', l.isExpanded && "hover:bg-primary cursor-col-resize"),
       onPointerDown: m
      })]
     })
    })
   })]
  })
 }
 e.s(["LeftNavBarWrapper", 0, function({
  className: e
 }) {
  (0, g.f)();
  let {
   isDesktop: n,
   isDesktopReady: i
  } = (0, d.z)(), {
   isExpanded: r
  } = (0, v.$)();
  ! function() {
   let {
    isExpanded: e
   } = (0, v.$)();
   (0, l.useEffect)(() => {
    (0, O.z)((0, P.jW)({
     NavBarState: e ? P._f.wide : P._f.slim
    })), (0, O.z)((0, P.VY)({
     UIElementID: P.vw.sideNavCollapse,
     UIInteractionType: P.iJ.primaryActivate
    }))
   }, [e])
  }();
  let s = tB({
   minWidth: a.w,
   maxWidth: a.p
  });
  return (! function({
   onToggleLeftNav: e,
   onToggleNotifications: t
  }) {
   let a = (0, l.useRef)(e);
   a.current = e;
   let n = (0, l.useRef)(t);
   n.current = t, (0, l.useEffect)(() => {
    let e = (0, u.X)("onEvent", e => {
     "toggleLeftNav" === e.type ? a.current() : "toggleNotifications" === e.type && n.current()
    });
    return "function" == typeof e ? e : void 0
   }, [])
  }({
   onToggleLeftNav: (0, v.e)(),
   onToggleNotifications: (0, K.i)(j.B).toggle
  }), n && !i) ? (0, t.jsx)(h, {
   expanded: r
  }) : (0, t.jsx)(tq.SectionalErrorBoundary, {
   loggerName: "left-nav",
   children: n ? (0, t.jsx)(p, {
    navState: s,
    slots: {
     NewLeftNavBarCollapse: v.d,
     DarkModeToggleButton: n ? void 0 : x.f,
     NotificationBell: j.F,
     NewSection: b.T,
     UserProfileSection: tO,
     NavItems: Y,
     NavSections: eq,
     NavModals: eL,
     OverlayMenu: _.b,
     RecorderDocked: tW.f
    }
   }) : (0, t.jsx)(ac, {
    className: e
   })
  })
 }], 811011)
}, 279112, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(654728),
  n = e.i(453484),
  i = e.i(428198),
  r = e.i(304123),
  s = e.i(146524),
  l = e.i(577851),
  o = e.i(62198),
  d = e.i(441597),
  c = e.i(144499),
  u = e.i(124447),
  m = e.i(759694),
  f = e.i(137987),
  p = e.i(609311);

 function h() {
  let e = (0, f.f)();
  return (0, t.jsx)("div", {
   "data-app-chrome-banner": !0,
   className: "z-[10] row-[1/2] overflow-hidden bg-clean-secondary",
   children: (0, t.jsx)(d.f, {
    children: e && (0, t.jsx)(c.f.div, {
     className: "overflow-hidden",
     initial: {
      height: 0
     },
     animate: {
      height: "auto"
     },
     exit: {
      height: 0
     },
     transition: {
      duration: .3,
      ease: "easeInOut"
     },
     children: (0, t.jsx)("div", {
      className: "pt-1 pr-1 pb-1 empty:hidden max-sm:pl-1",
      children: (0, t.jsx)(m.f, {
       activeBanner: e
      })
     })
    })
   })
  })
 }

 function x() {
  return (0, t.jsx)(u.m, {
   fallback: null,
   onError: (0, p.f)({
    loggerName: "banner-container",
    eventName: "BannerContainerError"
   }),
   children: (0, t.jsx)(h, {})
  })
 }
 var g = e.i(721),
  v = e.i(620368),
  b = e.i(824504),
  _ = e.i(437086),
  j = e.i(592116),
  y = e.i(562208),
  N = e.i(992151),
  w = e.i(390598),
  k = e.i(561773);

 function E() {
  let e, t, a = (0, _.usePathname)(),
   {
    width: n = 0
   } = (0, w.x)(),
   i = "group" === (t = (e = a.split("/").filter(Boolean))[0]) && e.length >= 2 ? "group-channel" : "folder" === t && e.length >= 2 ? "folder-detail" : t ?? "*";
  return {
   layout: k.a[i] ?? k.a["*"] ?? {},
   screenWidth: n,
   isVisible: e => (void 0 === e.minWidth || !(n < e.minWidth)) && (void 0 === e.maxWidth || !(n > e.maxWidth))
  }
 }
 var C = e.i(822273),
  S = e.i(652257),
  I = e.i(39674),
  T = e.i(606095),
  A = e.i(168869),
  z = e.i(228975);
 e.i(231143);
 var P = e.i(711286),
  O = e.i(197384),
  D = e.i(7023),
  M = e.i(90461),
  M = M,
  L = e.i(215435),
  R = e.i(899824),
  F = e.i(931826),
  U = e.i(976638),
  H = e.i(142248),
  $ = e.i(516772),
  B = e.i(512398);

 function W({
  isCompact: e = !1
 }) {
  let a = (0, j.r)("clean-add-to-meeting"),
   {
    isActive: i,
    showModal: r
   } = (0, P.i)(H.W),
   {
    execWithAppBlockPromo: l
   } = (0, F.f)(),
   {
    screen: o
   } = (0, $.f)(),
   {
    needsZoomConnect: d,
    start: c
   } = (0, B.u)(),
   [u, m] = (0, s.useState)(""),
   [f, p] = (0, s.useState)("");
  !i && f && p("");
  let [h, x] = (0, s.useState)(!1), g = u.trim().length > 0 && !h, v = (e = "") => {
   p(e), r()
  };
  async function b() {
   if (g) {
    x(!0);
    try {
     await l()
    } catch (e) {
     throw x(!1), e
    }
    if (d(u)) {
     x(!1), v();
     return
    }
    c(u, e => {
     x(!1), v(e)
    }) || x(!1)
   }
  }
  return (0, t.jsxs)(t.Fragment, {
   children: [e ? (0, t.jsx)(U.f, {
    isCompact: !0,
    isLarge: !0,
    withModal: !1,
    disabled: h
   }) : (0, t.jsxs)("form", {
    className: "flex h-10 w-80 shrink-0 items-center rounded-clean bg-clean-muted pr-1 shadow-[inset_0_2px_4px_0_rgb(0_0_0/0.05)]",
    "data-tutorial": "open-recording-paste-url-button",
    onSubmit: e => {
     e.preventDefault(), b()
    },
    children: [(0, t.jsxs)("label", {
     className: "flex h-full min-w-0 flex-1 cursor-text items-center gap-2 pl-2.5 pr-2",
     children: [(0, t.jsx)(D.f, {
      size: 20,
      className: "shrink-0 text-clean-muted-foreground"
     }), (0, t.jsx)("input", {
      className: "w-0 min-w-0 flex-1 bg-transparent text-sm text-clean-foreground outline-none placeholder:text-clean-foreground",
      placeholder: a("inline_placeholder"),
      "aria-label": a("url_label"),
      value: u,
      onChange: e => m(e.currentTarget.value),
      onFocus: () => (0, R.z)((0, L.VY)({
       Screen: o,
       UIElementID: L.vw.PasteUrlAttempt
      })),
      disabled: h,
      "data-testid": "clean-meeting-link-input"
     })]
    }), (0, t.jsx)(O.f, {
     caption: a("invalid_link_tooltip"),
     side: "bottom",
     disabled: h || g,
     children: (0, t.jsx)("span", {
      className: "shrink-0",
      children: (0, t.jsxs)("button", {
       type: "submit",
       className: (0, n.P)("flex h-8 items-center justify-center px-2 py-1.5 text-sm font-semibold leading-5 transition-colors enabled:hover:bg-clean-inverse-hover disabled:pointer-events-none", g || h ? "rounded-clean bg-clean-inverse text-clean-inverse-foreground" : "rounded-[6px] bg-clean-muted text-clean-foreground"),
       disabled: !g,
       "data-testid": "clean-meeting-link-start",
       children: [h && (0, t.jsx)(M.f, {
        size: 20,
        className: "shrink-0 animate-spin text-clean-inverse-foreground",
        "data-testid": "clean-meeting-link-spinner"
       }), (0, t.jsx)("span", {
        className: (0, n.P)("px-1", !g && !h && "opacity-50"),
        children: a(h ? "joining" : "send_notetaker")
       })]
      })
     })
    })]
   }), i && (0, t.jsx)(B.m, {
    initialUrl: u,
    initialError: f,
    onUrlChange: m
   })]
  })
 }
 var q = e.i(278736),
  G = e.i(968815);
 let V = {
   "recording-controls": function() {
    let e = (0, _.usePathname)() === `/${y.H.HOME}`,
     {
      containerRef: a,
      contentRef: n,
      isCompact: i
     } = function(e) {
      let t = (0, s.useRef)(null),
       a = (0, s.useRef)(null),
       [{
        compact: n
       }, i] = (0, s.useState)({
        compact: !1,
        expandedWidth: 0
       });
      return (0, s.useEffect)(() => {
       let e = t.current,
        n = a.current;
       if (!e || !n) return;
       let r = 0,
        s = !1,
        l = () => {
         cancelAnimationFrame(r), r = requestAnimationFrame(() => {
          if (s) return;
          let t = e.parentElement;
          if (!t) return;
          let a = t.clientWidth,
           r = Number.parseFloat(getComputedStyle(t).columnGap) || 0,
           l = Array.from(t.children),
           o = 0;
          for (let t of l) t !== e && 0 >= Number.parseFloat(getComputedStyle(t).flexGrow) && (o += t.offsetWidth);
          let d = a - o - r * Math.max(0, l.length - 1),
           c = n.scrollWidth;
          c <= 0 || i(({
           compact: e,
           expandedWidth: t
          }) => e ? {
           compact: d < t + 24 + 32,
           expandedWidth: t
          } : {
           compact: c + 24 > d,
           expandedWidth: c
          })
         })
        };
       l();
       let o = new ResizeObserver(l),
        d = e.parentElement;
       return d && o.observe(d), o.observe(e), o.observe(n), () => {
        s = !0, cancelAnimationFrame(r), o.disconnect(), i({
         compact: !1,
         expandedWidth: 0
        })
       }
      }, [e]), {
       containerRef: t,
       contentRef: a,
       isCompact: n
      }
     }(e);
    return (0, t.jsx)("div", {
     ref: a,
     className: "min-w-0 flex justify-end",
     children: (0, t.jsxs)("div", {
      ref: n,
      className: "flex items-center gap-2",
      children: [e && (0, t.jsx)(W, {
       isCompact: i
      }), (0, t.jsx)(S.f, {
       compactButton: i,
       isLarge: e
      }), !e && (0, t.jsx)(U.f, {
       isCompact: i
      }), (0, t.jsx)(q.f, {
       isCompact: i,
       isLarge: e
      })]
     })
    })
   },
   import: S.f,
   "new-channel-button": function() {
    let e = (0, j.r)("clean-global-header"),
     {
      showModal: a
     } = (0, P.i)(z.d);
    return (0, t.jsx)(I.T, {
     variant: "outline",
     iconStart: (0, t.jsx)(T.f, {
      size: 20
     }),
     onClick: () => {
      (0, A.y)(), a()
     },
     "data-testid": "new-channel-button",
     children: e("createChannel")
    })
   }
  },
  K = {
   [y.H.MY_CONVERSATION]: "header.myConversations",
   [y.H.ALL_CONVERSATION]: "header.allConversations",
   [y.H.SHARED_CONVERSATION]: "header.sharedWithMe",
   [y.H.DELETED_CONVERSATION]: "header.deletedConversations",
   [y.H.SUGGESTED_CHANNELS.slice(1)]: "header.suggestedChannels",
   [y.H.RECORDING.slice(1)]: "header.recording",
   [y.H.OTTER_CHAT]: "header.aiChat",
   [y.H.VIEW.slice(1)]: "header.explore",
   [y.H.MANAGE_TEAM.slice(1)]: "header.manageTeam",
   [y.H.MEETING_URL]: "header.meeting"
  };

 function Q({
  items: e = []
 }) {
  return e.map(e => {
   let a = V[e.component] ?? k.X[e.component];
   return (0, t.jsx)(u.m, {
    fallback: null,
    onError: (0, p.f)({
     loggerName: "clean-global-header",
     eventName: "CleanGlobalHeaderItemError",
     section: e.component
    }),
    children: (0, t.jsx)(a, {})
   }, e.component)
  })
 }

 function Y() {
  let e = (0, j.r)("global-header.conversation_breadcrumb"),
   a = (0, _.useParams)(),
   n = Array.isArray(a.otid) ? a.otid[0] : a.otid,
   {
    data: i
   } = (0, C.t)(n ?? "", ["title"]),
   r = i && (i.title || e("untitled"));
  return (0, t.jsxs)("div", {
   className: "flex min-w-0 items-center gap-2",
   "data-testid": "clean-conversation-breadcrumb",
   children: [(0, t.jsx)(G.s, {
    ariaLabel: e("back_to_home"),
    fallbackHref: `/${y.H.HOME}`
   }), (0, t.jsx)("span", {
    className: "min-w-0 truncate text-sm font-semibold",
    children: r
   })]
  })
 }

 function Z() {
  let e = (0, j.r)("global-header.conversation_breadcrumb"),
   a = (0, j.r)("clean-left-nav");
  return (0, t.jsxs)("div", {
   className: "flex min-w-0 items-center gap-2",
   "data-testid": "clean-meeting-breadcrumb",
   children: [(0, t.jsx)(G.s, {
    ariaLabel: e("back_to_home"),
    fallbackHref: `/${y.H.HOME}`
   }), (0, t.jsx)("span", {
    className: "min-w-0 truncate text-sm font-semibold",
    children: a("header.meeting")
   })]
  })
 }

 function J() {
  let e = (0, _.usePathname)(),
   a = (0, j.r)("clean-left-nav"),
   n = (0, j.r)("global-header.conversation_breadcrumb"),
   i = e.split("/").filter(Boolean)[0] ?? "",
   r = e.split("/").filter(Boolean).length > 1;
  if (i === y.H.CONVERSATION_PAGE) return (0, t.jsx)(Y, {});
  if (i === y.H.MEETING_URL) return (0, t.jsx)(Z, {});
  let s = (() => {
   if (i === y.H.GROUP.slice(1)) return a(r ? "header.channel" : "header.channelDirectory");
   let e = K[i];
   return e ? a(e) : null
  })();
  if (!s) return null;
  let l = i === y.H.GROUP.slice(1) && !r,
   o = (0, t.jsxs)("h1", {
    className: "flex min-w-0 items-center gap-2 text-sm font-semibold",
    "data-testid": "clean-header-breadcrumb",
    children: [l && (0, t.jsx)(v.f, {
     size: 20,
     className: "shrink-0"
    }), (0, t.jsx)("span", {
     className: "min-w-0 truncate",
     children: s
    })]
   });
  return l ? (0, t.jsxs)("div", {
   className: "flex min-w-0 items-center gap-2",
   children: [(0, t.jsx)(G.s, {
    ariaLabel: n("back_to_home"),
    fallbackHref: `/${y.H.HOME}`
   }), o]
  }) : o
 }

 function X() {
  let {
   layout: e,
   isVisible: a
  } = E(), i = (0, _.usePathname)(), r = (0, _.useParams)(), s = (0, b.y)(N.J);
  (0, G.R)(i);
  let [l, ...o] = i.split("/").filter(Boolean), d = l === y.H.GROUP.slice(1);
  if (d && o.length > 0) return null;
  let c = i === `/${y.H.HOME}`,
   u = (e.left ?? []).filter(e => "advanced-search" !== e.component && a(e)),
   m = (e.right ?? []).filter(a),
   f = e => c && "recording-controls" === e.component,
   p = [...(e.center ?? []).filter(a), ...m.filter(f)],
   h = m.filter(e => !f(e));
  return r.public_name && 0 === u.length && 0 === p.length && 0 === h.length ? null : (0, t.jsxs)("header", {
   inert: s,
   className: (0, n.P)("clean-global-header relative z-[10] h-14 w-full items-center bg-clean-background px-2", c ? "grid grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] gap-2" : "flex", l === y.H.CONVERSATION_PAGE ? "pr-3" : !d && "sm:pr-4", l === y.H.CONVERSATION_PAGE || d ? "pl-3" : "sm:pl-4"),
   "data-testid": "clean-global-header",
   children: [(0, t.jsxs)("div", {
    className: "flex max-w-[50%] shrink-0 items-center justify-start gap-2",
    children: [(0, t.jsx)(Q, {
     items: u
    }), !c && (0, t.jsx)(J, {})]
   }), p.length > 0 && (0, t.jsx)("div", {
    className: "relative flex min-w-0 flex-1 justify-center",
    children: (0, t.jsx)(Q, {
     items: p
    })
   }), (0, t.jsx)("div", {
    className: (0, n.P)("flex min-w-0 flex-auto items-center justify-end gap-2", 0 === p.length && "ml-auto"),
    "data-testid": "living-page-global-header-actions",
    children: (0, t.jsx)(Q, {
     items: h
    })
   }), (c || d) && (0, t.jsx)("div", {
    className: (0, n.P)("pointer-events-none absolute inset-x-0 top-full z-20 bg-gradient--180deg from-clean-background to-transparent", c ? "h-8 via-clean-background" : "h-4"),
    "data-testid": "clean-global-header-fade"
   })]
  })
 }

 function ee() {
  return (0, t.jsx)(u.m, {
   fallback: null,
   onError: (0, p.f)({
    loggerName: "clean-global-header",
    eventName: "CleanGlobalHeaderError"
   }),
   children: (0, t.jsx)(X, {})
  })
 }

 function et({
  cleanUi: e = !1
 }) {
  let {
   layout: a,
   isVisible: i
  } = E(), r = (a.left ?? []).filter(i), s = (a.center ?? []).filter(i), l = (a.right ?? []).filter(i), o = s.length > 0, d = (e = []) => e.map(e => {
   let a = k.X[e.component];
   return (0, t.jsx)(u.m, {
    fallback: null,
    onError: (0, p.f)({
     loggerName: "global-header",
     eventName: "GlobalHeaderItemError",
     section: e.component
    }),
    children: (0, t.jsx)(a, {})
   }, e.component)
  });
  return (0, t.jsxs)("header", {
   className: (0, n.P)("z-[10] flex w-full items-center bg-default px-2.5", e ? "py-2 max-[980px]:pt-3" : "min-h-[60px] border-b border-subtle"),
   children: [(0, t.jsx)("div", {
    className: "flex flex-1 min-w-0 justify-start gap-2",
    children: d(r)
   }), o && (0, t.jsx)("div", {
    className: "relative flex-1 min-w-0",
    children: d(s)
   }), (0, t.jsx)("div", {
    className: "flex flex-1 min-w-0 justify-end items-center gap-2",
    "data-testid": "living-page-global-header-actions",
    children: d(l)
   })]
  })
 }

 function ea({
  cleanUi: e = !1
 }) {
  return (0, t.jsx)(u.m, {
   fallback: null,
   onError: (0, p.f)({
    loggerName: "global-header",
    eventName: "GlobalHeaderError"
   }),
   children: (0, t.jsx)(et, {
    cleanUi: e
   })
  })
 }

 function en({
  isDesktop: e,
  cleanUiEnabled: a
 }) {
  return e ? null : a ? (0, t.jsx)(ee, {}) : (0, t.jsx)(ea, {})
 }
 var ei = e.i(635888),
  er = e.i(716541),
  es = e.i(821690);
 e.i(319555);
 var el = e.i(251491),
  eo = e.i(86639),
  ed = e.i(534201),
  ec = e.i(818919),
  eu = e.i(801574),
  em = e.i(670477),
  ef = e.i(231546);
 let ep = "chat",
  eh = {
   [ep]: es.f
  };

 function ex() {
  let e, a, {
    expanded: n,
    toggle: i
   } = (0, ec.V)({}),
   r = (0, ec.i)(),
   l = (0, b.y)(em.k),
   o = (e = (0, ef.f)(), (0, s.useMemo)(() => e ? [ep] : [], [e])),
   d = (a = (0, j.r)("conversation.sidebar_tabs"), e => {
    if (e === ep) return a("ai_chat")
   }),
   c = (0, s.useMemo)(() => o.map(e => ({
    id: e,
    icon: eh[e],
    label: d(e),
    ...e === ep && {
     tutorialAction: "sidebar-chat-tab"
    }
   })), [o, d]),
   {
    tabIndex: u,
    handleSelectTab: m,
    handleTabIndexChange: f
   } = (0, ec.U)({
    tabsList: o,
    expanded: n
   });
  return 0 === o.length ? null : (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(el.f, {
    items: c,
    onSelectItem: m,
    isOverlayMode: r,
    collisionBoundarySelector: '[data-mini-controls-boundary="home-card-rail"]',
    collisionThresholdRatio: 0,
    collisionBoundaryBufferPx: 32
   }), (0, t.jsx)(eo.f, {
    fullWidth: l,
    children: (0, t.jsxs)("div", {
     className: "flex flex-col h-full",
     children: [(0, t.jsx)(ed.f, {
      tabsTestId: "channels-sidebar-tabs",
      expanded: n,
      onToggleAction: i,
      tabIndex: u,
      onTabIndexChange: f,
      tabs: o.map(d)
     }), (0, t.jsx)(er.a, {
      tabIndex: u,
      className: "flex flex-col flex-1 min-h-0",
      children: o.map(e => (0, t.jsx)("div", {
       className: "h-full overflow-auto otter-scrollbar-color",
       children: e === ep && (0, t.jsx)(eu.f, {})
      }, e))
     })]
    })
   })]
  })
 }
 var eg = e.i(171605),
  ev = e.i(103336),
  eb = e.i(182912),
  e_ = e.i(408491),
  ej = e.i(140789),
  ey = e.i(282185),
  eN = e.i(367274),
  ew = e.i(469171),
  ek = e.i(364660),
  eE = e.i(487716),
  eC = e.i(213169),
  eS = e.i(953470),
  eI = e.i(696511),
  eT = e.i(607317),
  eA = e.i(828328),
  ez = e.i(583772),
  eP = e.i(316057),
  eO = e.i(341331),
  eD = e.i(743651),
  eM = e.i(491969),
  eL = e.i(952094),
  eR = e.i(537846),
  eF = e.i(450232),
  eU = e.i(823314),
  eH = e.i(755027),
  e$ = e.i(809371),
  eB = e.i(997053);

 function eW() {
  let e = (0, j.r)("home.meetings"),
   {
    userId: a
   } = (0, eF.f)(),
   n = (0, eB.f)(),
   {
    isApplicationVisible: i,
    isLoading: r
   } = (0, eE.f)(),
   s = n.connectedToGoogleCalendar || n.connectedToMicrosoftCalendar || n.connectedToZoomMeeting,
   {
    handleConnectCalendar: l,
    isUpdatingAgendaSettings: o
   } = (0, e$.f)(),
   {
    connectGoogleCalendar: d,
    isPendingGoogleCalendar: c
   } = (0, eU._)({
    userid: a,
    screen: L.Uc.myAgenda,
    requestedPermissions: {
     contacts: !1
    },
    onSuccess: () => {
     l()
    },
    onError: e => {
     (0, eP.a)((0, t.jsx)(eM.F, {
      description: e.message,
      showCloseIcon: !0
     }), {
      duration: 5e3
     })
    }
   }),
   {
    connectMicrosoftCalendar: u,
    isConnectingMicrosoftCalendar: m
   } = (0, eH.f)({
    userid: a,
    screen: L.Uc.myAgenda,
    onSuccess: () => {
     l()
    },
    onError: a => {
     (0, eP.a)((0, t.jsx)(eM.F, {
      description: a.message || e("connect_microsoft_error"),
      showCloseIcon: !0
     }), {
      duration: 5e3
     })
    }
   }),
   f = !r && i("google"),
   p = !r && i("microsoft");
  if (n.isLoading || s) return null;
  let h = c || m || o;
  return (0, t.jsxs)("div", {
   className: "flex-row space-y-4",
   children: [(0, t.jsx)("div", {
    className: "text-xs text-subtle",
    children: e("connect_prompt")
   }), h && (0, t.jsx)("div", {
    className: "flex items-center justify-center",
    children: (0, t.jsx)(eD.f, {
     size: "md",
     "data-testid": "calendar-connect-spinner"
    })
   }), (0, t.jsxs)("div", {
    className: "flex items-center justify-between space-x-2 pr-2",
    "data-tutorial": "get-started-popup-calendar-connect-tutorial",
    children: [f && (0, t.jsx)(eO.f, {
     variant: "outlinePrimary",
     size: "md",
     iconStart: (0, t.jsx)(eL.f, {
      width: 14,
      height: 14,
      className: "mr-2"
     }),
     className: "flex w-6/12 items-center justify-center text-sm text-primary",
     disabled: h,
     onClick: d,
     children: e("google")
    }), p && (0, t.jsx)(eO.f, {
     variant: "outlinePrimary",
     size: "md",
     iconStart: (0, t.jsx)(eR.f, {
      width: 14,
      height: 14,
      className: "mr-2"
     }),
     className: "flex w-6/12 items-center justify-center text-sm text-primary",
     disabled: h,
     onClick: u,
     children: e("outlook")
    })]
   })]
  })
 }
 var eq = e.i(869932),
  eG = e.i(557525),
  eV = e.i(45994),
  eK = e.i(739082),
  eQ = e.i(186209),
  eY = e.i(123205);

 function eZ({
  iconOnly: e = !1,
  isNotetakerDebugEnabled: a
 }) {
  let [n, i] = (0, s.useState)(!1), r = (0, b.F)(ez.f), l = (0, b.y)(ez.f);
  return (0, t.jsxs)(eG.G, {
   open: n,
   onOpenChange: e => {
    i(e), e && (0, R.z)((0, L.rJ)())
   },
   children: [(0, t.jsx)(eG.X, {
    asChild: !0,
    children: e ? (0, t.jsx)(eV.f, {
     variant: "outlineNeutral",
     shape: "square",
     size: "md",
     className: "rounded-lg before:rounded-lg",
     "aria-label": "Open calendar date picker",
     "data-testid": "meetings-calendar-button",
     children: (0, t.jsx)(eK.f, {
      size: 20
     })
    }) : (0, t.jsx)(eO.f, {
     iconStart: (0, t.jsx)(eK.f, {
      size: 16
     }),
     iconEnd: (0, t.jsx)(eQ.f, {
      size: 20
     }),
     variant: "softNeutral",
     size: "sm",
     className: "rounded-md",
     "data-testid": "meetings-calendar-button",
     children: "Calendar"
    })
   }), (0, t.jsx)(eG.t, {
    children: (0, t.jsx)(eG.L, {
     align: "start",
     className: "z-[1000]",
     children: (0, t.jsx)(eq.f, {
      "data-testid": "meetings-calendar",
      value: l ?? void 0,
      onChange: e => {
       r(e), i(!1), e && (0, R.z)((0, L.f3)({
        daysFromToday: (0, eY.f)(e, new Date),
        IsNotetakerDebugEnabled: a
       }))
      },
      defaultMonth: l ?? new Date
     })
    })
   })]
  })
 }

 function eJ({
  connectedCalendarAccounts: e
 }) {
  let a = (0, j.r)("home.meetings"),
   {
    userId: n
   } = (0, eF.f)(),
   {
    isApplicationVisible: i,
    isLoading: r
   } = (0, eE.f)(),
   l = (0, b.y)(ez.f),
   o = l ? (0, eY.f)(l, new Date) : void 0;
  (0, s.useEffect)(() => {
   (0, R.z)((0, L.TP)({
    daysFromToday: o
   }))
  }, [o]);
  let {
   connectGoogleCalendar: d,
   isPendingGoogleCalendar: c
  } = (0, eU._)({
   userid: n,
   screen: L.Uc.myAgenda,
   requestedPermissions: {
    contacts: !1
   },
   onError: e => {
    (0, eP.a)((0, t.jsx)(eM.F, {
     description: e.message,
     showCloseIcon: !0
    }), {
     duration: 5e3
    })
   }
  }), {
   connectMicrosoftCalendar: u,
   isConnectingMicrosoftCalendar: m
  } = (0, eH.f)({
   userid: n,
   screen: L.Uc.myAgenda,
   onError: e => {
    (0, eP.a)((0, t.jsx)(eM.F, {
     description: e.message || a("connect_microsoft_error"),
     showCloseIcon: !0
    }), {
     duration: 5e3
    })
   }
  }), f = c || m, p = !r && i("google"), h = !r && i("microsoft");
  return (0, t.jsxs)("div", {
   className: "flex-row space-y-4",
   children: [(0, t.jsx)("div", {
    className: "text-sm",
    children: a("empty_no_upcoming", {
     calendarAccounts: e
    })
   }), (0, t.jsx)("div", {
    className: "text-sm",
    children: a("empty_connect_additional")
   }), f && (0, t.jsx)("div", {
    className: "flex items-center justify-center",
    children: (0, t.jsx)(eD.f, {
     size: "md",
     "data-testid": "empty-meeting-spinner"
    })
   }), (0, t.jsxs)("div", {
    className: "flex items-center justify-between space-x-2 pr-2",
    children: [p && (0, t.jsx)(eO.f, {
     variant: "outlineNeutral",
     size: "md",
     iconStart: (0, t.jsx)(eL.f, {
      width: 16,
      height: 16
     }),
     className: "flex w-6/12 items-center justify-center",
     disabled: f,
     onClick: d,
     children: a("google")
    }), h && (0, t.jsx)(eO.f, {
     variant: "outlineNeutral",
     size: "md",
     iconStart: (0, t.jsx)(eR.f, {
      width: 16,
      height: 16
     }),
     className: "flex w-6/12 items-center justify-center",
     disabled: f,
     onClick: u,
     children: a("outlook")
    })]
   })]
  })
 }
 var eX = e.i(51524),
  e0 = e.i(357683),
  e1 = e.i(353832);
 let e2 = [{
  value: "with_conf_link",
  label: "With conference link"
 }, {
  value: "all_meetings",
  label: "All meetings"
 }];

 function e4({
  iconOnly: e = !1
 }) {
  let [a, n] = (0, b.q)(e1.f);
  return (0, t.jsxs)(eG.G, {
   children: [(0, t.jsx)(eG.X, {
    asChild: !0,
    children: (0, t.jsx)(eV.f, {
     variant: e ? "outlineNeutral" : "softNeutral",
     shape: "square",
     size: e ? "md" : "sm",
     className: e ? "rounded-lg before:rounded-lg" : "rounded-md before:rounded-md",
     "aria-label": "Filter meetings",
     "data-testid": "meetings-filter-button",
     children: (0, t.jsx)(e0.f, {
      size: e ? 20 : 16
     })
    })
   }), (0, t.jsx)(eG.t, {
    children: (0, t.jsx)(eG.L, {
     align: "start",
     className: "z-[1000]",
     children: e2.map(({
      value: e,
      label: i
     }) => (0, t.jsx)(eG.r, {
      onSelect: () => n(e),
      appendEnd: a === e ? (0, t.jsx)(eX.f, {
       size: 16
      }) : void 0,
      "data-testid": `meetings-filter-${e}`,
      children: i
     }, e))
    })
   })]
  })
 }
 var e3 = e.i(335387),
  e5 = e.i(156679);

 function e8({
  iconOnly: e = !1,
  isDebugToggledOn: a,
  setIsDebugToggledOn: n
 }) {
  let i = (0, j.r)("home.meetings");
  return (0, t.jsxs)(eG.G, {
   onOpenChange: e => {
    e && (0, R.z)((0, L.VY)({
     UIElementID: "meetingsTabDotMenuOpen"
    }))
   },
   children: [(0, t.jsx)(eG.X, {
    asChild: !0,
    children: (0, t.jsx)(eV.f, {
     type: "button",
     variant: e ? "outlineNeutral" : "softNeutral",
     shape: "square",
     size: e ? "md" : "sm",
     "aria-label": i("additional_settings_aria"),
     className: e ? "rounded-lg before:rounded-lg" : "rounded-md before:rounded-md",
     children: (0, t.jsx)(e5.f, {
      size: e ? 24 : 20
     })
    })
   }), (0, t.jsx)(eG.t, {
    children: (0, t.jsx)(eG.L, {
     align: "end",
     sideOffset: 8,
     className: "w-[240px] p-2 z-[1000]",
     children: (0, t.jsxs)("div", {
      className: "flex items-center justify-between px-2 py-1.5",
      children: [(0, t.jsx)("span", {
       className: "text-sm text-palette-gray-950",
       children: i("display_error_messages")
      }), (0, t.jsx)(e3.f, {
       checked: a,
       onCheckedChange: e => {
        n(e), (0, R.z)((0, L.hd)({
         IsNotetakerDebugEnabled: e
        }))
       }
      })]
     })
    })
   })]
  })
 }
 var e6 = e.i(153747),
  e9 = e.i(310566),
  e7 = e.i(832531),
  te = e.i(965296),
  tt = e.i(565729),
  ta = e.i(337989),
  tn = e.i(276508),
  ti = e.i(581491),
  tr = e.i(833581),
  ts = e.i(828457),
  tl = e.i(923365),
  to = e.i(881200),
  td = e.i(638777),
  tc = e.i(243438),
  tu = e.i(439927),
  tm = e.i(280607),
  tf = e.i(527733),
  tp = e.i(782392),
  th = e.i(57993),
  tx = e.i(18995),
  tg = e.i(656435),
  tv = e.i(811795),
  tb = e.i(514806),
  t_ = e.i(810803),
  tj = e.i(834315),
  ty = e.i(196897);
 let tN = (0, e_.$)("meeting-card.share-settings.permission");

 function tw(e) {
  let {
   meeting: a,
   shareeType: n,
   currentPermission: i,
   isManualShareBlocked: r,
   testIdPrefix: l
  } = e, o = (0, j.r)("sharing"), [d, c] = (0, s.useState)(i), {
   mutate: u,
   isPending: m
  } = (0, t_.f)({}), f = (0, s.useRef)(i);
  (0, s.useEffect)(() => {
   m || (f.current = i, c(i))
  }, [i]);
  let p = "calendar" === n || "link" === n,
   h = ty.X.filter(e => !p || "deleted" !== e.value);
  return (0, t.jsx)("div", {
   className: tb.P,
   "data-testid": l ? `${l}-permission-select` : void 0,
   children: (0, t.jsx)(tj.f, {
    variant: "ghost",
    multiline: !0,
    options: h.map(({
     value: e,
     labelKey: t,
     descriptionKey: a
    }) => ({
     value: e,
     label: o(t),
     description: a ? o(a) : void 0
    })),
    value: d,
    onChange: i => {
     (i => {
      c(i);
      let r = () => {
       c(f.current), (0, eP.a)((0, t.jsx)(eM.F, {
        description: o("errors.updateShareSettings"),
        showCloseIcon: !0
       }))
      };
      "calendar" === n ? u({
       calendar_meeting_id: a.id.toString(),
       settings: {
        calendar_guest_share_permission: i
       }
      }, {
       onError: r
      }) : "link" === n ? u({
       calendar_meeting_id: a.id.toString(),
       settings: {
        meeting_recurring_permission: i,
        meeting_recurring_scope: (0, tg.v)(a.meeting_recurring_scope)
       }
      }, {
       onError: r
      }) : "direct" === n ? ((t, n) => {
       if (!e.email) {
        n(), tN.error({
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
        n(), tN.error({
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
     })((0, tg.U)(i))
    },
    placeholder: o("permission.permissionPlaceholder"),
    disabled: r
   })
  })
 }

 function tk({
  meeting: e,
  isManualShareBlocked: a
 }) {
  let n = (0, j.r)("sharing"),
   {
    data: i
   } = (0, e7.f)((0, th.h)()),
   [r, l] = (0, s.useState)(() => (0, tg.u)(e.meeting_recurring_scope)),
   {
    mutate: o,
    isPending: d
   } = (0, t_.f)({}),
   c = (0, s.useRef)((0, tg.u)(e.meeting_recurring_scope));
  return (0, s.useEffect)(() => {
   if (!d) {
    let t = (0, tg.u)(e.meeting_recurring_scope);
    c.current = t, l(t)
   }
  }, [e.meeting_recurring_scope]), (0, t.jsx)(tv.l, {
   selectedScope: r,
   workspace: i,
   isSameWorkspace: !!i?.workspace,
   onChange: a => {
    l(a);
    let i = a === tv.q.RESTRICTED ? "deleted" : a,
     r = {
      [tv.q.PUBLIC]: tg.I.VIEW,
      [tv.q.WORKSPACE]: tg.I.COLLABORATE,
      [tv.q.RESTRICTED]: tg.I.COLLABORATE
     } [a];
    o({
     calendar_meeting_id: e.id.toString(),
     settings: {
      meeting_recurring_permission: r,
      meeting_recurring_scope: i
     }
    }, {
     onError: () => {
      l(c.current), (0, eP.a)((0, t.jsx)(eM.F, {
       description: n("errors.updateShareSettings"),
       showCloseIcon: !0
      }))
     }
    })
   },
   isDisabled: a,
   containerClassName: tb.t,
   rightPublicClassName: tb.u,
   rightDefaultClassName: tb.P,
   permissionControl: r === tv.q.WORKSPACE ? (0, t.jsx)(tw, {
    shareeType: "link",
    meeting: e,
    currentPermission: (0, tg.U)(e.meeting_recurring_permission ?? tg.I.COLLABORATE),
    isManualShareBlocked: a,
    testIdPrefix: "share-link"
   }) : void 0
  })
 }
 var tE = e.i(635069),
  tC = e.i(298881),
  tS = e.i(71143),
  tI = e.i(166927);

 function tT({
  meeting: e,
  workspaceDomains: a
 }) {
  let i = (0, j.r)("sharing"),
   {
    user: r
   } = (0, eF.f)(),
   {
    scrollRef: s,
    handleScroll: l,
    shadowClass: o
   } = (0, tI.f)(),
   d = (0, tS.f)(),
   c = (e.meeting_direct_shares ?? []).filter(e => e.user_email !== r?.email);
  return (0, t.jsxs)("div", {
   children: [(0, t.jsx)("p", {
    className: (0, n.P)(tb.x, "text-sm font-semibold mt-4 mb-2"),
    children: i("meetingWillBeSharedWith")
   }), (0, t.jsxs)("div", {
    ref: s,
    "data-testid": "share-sharees-list",
    onScroll: l,
    className: (0, n.P)(tb.x, "max-h-[200px] overflow-y-auto", o),
    children: [(0, t.jsx)("div", {
     className: "my-3",
     children: r && (0, t.jsx)(tC.f, {
      context: "meeting",
      email: r.email,
      name: r.name,
      isYou: !0,
      avatarUrl: r.avatar_url,
      permission: "owner",
      workspaceDomains: a,
      index: 0
     })
    }), (0, t.jsxs)("div", {
     children: [c.map((n, i) => (0, t.jsx)(tC.f, {
      context: "meeting",
      email: n.user_email,
      name: n.user_serialized?.name,
      isYou: !1,
      avatarUrl: n.user_serialized?.avatar_url,
      permission: n.permission,
      workspaceDomains: a,
      permissionControl: (0, t.jsx)(u.m, {
       fallback: null,
       onError: (0, p.f)({
        loggerName: "meeting-sharee-permission",
        eventName: "MeetingShareePermission_Error",
        section: "DirectShare"
       }),
       children: (0, t.jsx)(tw, {
        meeting: e,
        shareeType: "direct",
        email: n.user_email,
        currentPermission: n.permission
       })
      }),
      index: i + 1
     }, n.user_email)), (e.meeting_groups ?? []).map((a, n) => {
      let i = d.get(a.group_id);
      return (0, t.jsx)(tE.f, {
       name: a.group_name,
       memberCount: a.member_count,
       permission: a.permission,
       avatarUrl: i?.avatarUrl ?? null,
       isDm: i?.isDm ?? !1,
       discoverability: i?.discoverability ?? null,
       permissionControl: (0, t.jsx)(u.m, {
        fallback: null,
        onError: (0, p.f)({
         loggerName: "meeting-sharee-permission",
         eventName: "MeetingShareePermission_Error",
         section: "GroupShare"
        }),
        children: (0, t.jsx)(tw, {
         meeting: e,
         shareeType: "group",
         groupId: a.group_id,
         currentPermission: a.permission
        })
       }),
       index: n,
       context: "meeting"
      }, a.group_id)
     })]
    })]
   })]
  })
 }

 function tA({
  meeting: e
 }) {
  let {
   data: a
  } = (0, e7.f)((0, th.h)()), {
   user: n
  } = (0, eF.f)(), i = (0, s.useMemo)(() => a?.workspace.domains.map(e => e.domain), [a]), r = (0, s.useMemo)(() => [...e.meeting_direct_shares?.map(e => ({
   user_email: e.user_email
  })) ?? [], ...n?.email ? [{
   user_email: n.email
  }] : []], [e.meeting_direct_shares, n?.email]), l = (0, s.useMemo)(() => e.meeting_groups?.map(e => ({
   group_id: e.group_id
  })) ?? [], [e.meeting_groups]), {
   onShare: o,
   isPending: d
  } = (0, tx.f)({
   meetingId: String(e.id)
  }), [c, u] = (0, s.useState)(!1), [m, f] = (0, s.useState)(!1), p = (0, tf.f)(), h = [e.share_type, n?.agenda_settings?.share_type].find(e => !!e && (0, tg.y)(e)) ?? tu.f.OFF;
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(tm.f, {
    personSharees: r,
    groupSharees: l,
    onShare: o,
    isSharePending: d,
    sharingBlocked: p,
    displayContext: "meeting",
    onSearchOpenChange: u,
    setHasTags: f,
    showCandidateSettings: !0
   }), !c && !m && (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)(tT, {
     meeting: e,
     workspaceDomains: i
    }), (0, t.jsx)(tp.X, {
     initialShareType: h,
     displayContext: "meeting",
     calendarMeetingId: e.id,
     permissionControl: (0, t.jsx)(tw, {
      shareeType: "calendar",
      meeting: e,
      currentPermission: (0, tg.U)(e.calendar_guest_share_permission)
     })
    }), (0, t.jsx)(tk, {
     meeting: e
    })]
   })]
  })
 }

 function tz({
  meeting: e,
  isOpen: a,
  closeSettings: n
 }) {
  return a ? (0, t.jsxs)("div", {
   "data-testid": "share-settings",
   children: [(0, t.jsx)(ej.SectionalErrorBoundary, {
    loggerName: "meeting-card-share-settings",
    children: (0, t.jsx)(tA, {
     meeting: e
    })
   }), (0, t.jsx)("div", {
    className: "flex justify-center",
    children: (0, t.jsx)("div", {
     className: "flex justify-center cursor-pointer rounded-md hover:bg-palette-gray-100 w-1/2",
     "data-testid": "share-settings-close-button",
     onClick: n,
     onKeyDown: e => {
      ("Enter" === e.key || " " === e.key) && (e.preventDefault(), n())
     },
     role: "button",
     tabIndex: 0,
     "aria-label": "Close share settings",
     children: (0, t.jsx)(tc.f, {
      size: 20
     })
    })
   })]
  }) : null
 }
 var tP = e.i(595427),
  tO = e.i(702790),
  tD = e.i(281465),
  tM = e.i(678044);

 function tL({
  meeting: e,
  isShareSettingsOpen: a,
  openMeetingShareSettings: i,
  canOpenShareSettings: r,
  isPastMeeting: s,
  isShared: l
 }) {
  let o = (0, j.r)("home.meetings"),
   d = (0, tM.f)(),
   c = (0, ew.g)("premeeting_agenda_brief", "treatment"),
   u = new Date(1e3 * e.start_ts),
   m = d(u),
   {
    user: f
   } = (0, eF.f)(),
   {
    data: p
   } = (0, e7.f)((0, th.h)()),
   h = p?.workspace,
   x = () => {
    (0, R.z)((0, L.Kt)({
     daysFromToday: (0, eY.f)(u, new Date)
    }))
   },
   g = e.meeting_direct_shares?.filter(e => e.user_email !== f?.email).length ?? 0,
   v = g > 0 ? o("meeting_share.people_count", {
    count: g
   }) : void 0,
   b = e.meeting_groups?.length ?? 0,
   _ = b > 0 ? o("meeting_share.channels_count", {
    count: b
   }) : void 0,
   y = (0, tg.y)(e.share_type) ? e.share_type : void 0,
   N = (() => {
    if (y && y !== tu.f.OFF) switch (y) {
     case tu.f.ALL:
      return o("meeting_share.auto_share_all");
     case tu.f.DOMAIN: {
      let e = (h?.domains ?? []).filter(e => e.is_verified).map(e => `@${e.domain}`).join(", ");
      return e ? o("meeting_share.auto_share_domain", {
       domains: e
      }) : o("meeting_share.auto_share_domain_fallback")
     }
     case tu.f.WORKSPACE:
      return o("meeting_share.auto_share_workspace")
    }
   })(),
   w = (0, tg.u)(e.meeting_recurring_scope),
   k = [v, _, N, (() => {
    if ("restricted" === w) return;
    if ("public" === w) return o("meeting_share.link_share_public");
    let e = h?.name,
     t = e && e.length > 10 ? `${e.slice(0,10)}…` : e ?? o("meeting_share.workspace_name_fallback");
    return o("meeting_share.link_share_workspace", {
     workspaceName: t
    })
   })()].filter(Boolean).join(", "),
   E = (() => {
    if (s) {
     let t = (e.speech_meta.duration ?? 0) > 0,
      a = f?.id != null && e.auto_start_info?.primary_recorder?.id === f.id;
     return l && t && a ? k : void 0
    }
    return r ? l ? k : o("meeting_share.private") : o("meeting_share.not_recording")
   })();
  return (0, t.jsxs)("div", {
   className: (0, n.P)("flex-row space-y-1 w-3/4 flex-grow mr-6", r && !a && "cursor-pointer"),
   "data-testid": "meeting-tab-card-text",
   onClick: e => {
    e.preventDefault(), r && (x(), i())
   },
   onKeyDown: e => {
    r && (" " === e.key || "Enter" === e.key) && (e.preventDefault(), x(), i())
   },
   children: [c || a || s ? (0, t.jsxs)(tO.default, {
    href: `/mt/${e.meeting_otid}?agenda_id=${e.id}`,
    className: "group/title flex w-fit items-center max-w-full text-sm font-semibold whitespace-nowrap overflow-hidden text-inherit text-ellipsis no-underline",
    rel: "noopener noreferrer",
    "data-testid": "meeting-tab-card-title-link",
    "aria-label": "Open meeting transcript in current tab",
    onClick: e => {
     e.stopPropagation(), x()
    },
    children: [(0, t.jsx)("span", {
     className: "truncate",
     children: e.title
    }), (0, t.jsx)(tD.f, {
     hasBrief: e.has_premeeting_brief,
     size: "sm",
     className: "ml-1"
    }), (0, t.jsx)(tP.f, {
     size: 20,
     className: "shrink-0 ml-1 opacity-0 group-hover/title:opacity-100 transition-opacity"
    })]
   }) : (0, t.jsx)("div", {
    className: "overflow-hidden text-ellipsis whitespace-nowrap text-sm font-semibold",
    children: e.title
   }), (0, t.jsx)("div", {
    className: "text-xs text-palette-gray-700",
    "data-testid": "meeting-card-subtitle",
    children: s ? (0, t.jsxs)(t.Fragment, {
     children: [(0, t.jsx)("span", {
      "data-testid": "meeting-card-time",
      children: m
     }), E && (0, t.jsxs)(t.Fragment, {
      children: [" ", "•", " ", (0, t.jsx)(O.f, {
       side: "top",
       caption: E,
       children: (0, t.jsxs)("span", {
        className: "inline-flex items-baseline max-w-[200px]",
        "data-testid": "meeting-card-share-status",
        children: [(0, t.jsx)("span", {
         className: "shrink-0 mr-1",
         children: o("meeting_share.shared_prefix")
        }), (0, t.jsx)("span", {
         className: "truncate",
         children: E
        })]
       })
      })]
     })]
    }) : (0, t.jsxs)(t.Fragment, {
     children: [(0, t.jsx)("span", {
      "data-testid": "meeting-card-time",
      children: m
     }), " •", " ", r ? (0, t.jsx)(O.f, {
      side: "top",
      caption: E,
      children: (0, t.jsxs)("button", {
       className: "inline-flex items-baseline max-w-[200px]",
       "data-testid": "meeting-card-share-status",
       children: [l && (0, t.jsx)("span", {
        className: "shrink-0 mr-1",
        children: o("meeting_share.sharing_prefix")
       }), (0, t.jsx)("span", {
        className: "border-b border-current truncate",
        children: E
       })]
      })
     }) : (0, t.jsx)("p", {
      className: "inline-flex items-baseline max-w-[200px] m-0",
      "data-testid": "meeting-card-share-status",
      children: (0, t.jsx)("span", {
       className: "truncate",
       children: E
      })
     })]
    })
   })]
  })
 }
 var tR = e.i(273289),
  tF = e.i(546691),
  tU = e.i(610387);

 function tH({
  meeting: e,
  isVirtualAssistantDisabled: a,
  updateCalendarMeeting: n,
  toggleState: i
 }) {
  let {
   isZoomMeetingWithoutConnection: r,
   toggleDisabled: l,
   showPrimaryRecorder: o,
   shouldShowToggle: d,
   isToggleChecked: c
  } = i, {
   isApplicationVisible: u,
   isLoading: m
  } = (0, eE.f)(), f = !m && u("zoom"), {
   openZoomAuthorizationPage: p
  } = (0, tU.f)();
  (0, s.useEffect)(() => {
   r && f && (0, R.z)((0, L.fQ)({
    Screen: "meetingsTabMeetingCard",
    ThirdPartyService: "zoom",
    ThirdPartyServiceCategory: "videoMeeting"
   }))
  }, [r, f]);
  let [h, x] = (0, s.useState)(!1), g = e.auto_start_info;
  return (0, t.jsxs)("div", {
   className: "flex items-center space-x-2",
   "data-testid": "meeting-tab-card-oa",
   children: [r && f && (0, t.jsx)("div", {
    className: "flex",
    children: (0, t.jsx)(O.f, {
     className: "text-xs",
     side: "bottom",
     open: h,
     onOpenChange: e => {
      x(e), e && (0, R.z)((0, L.Y2)({
       Name: "connectZoomWarningMeetingCard"
      }))
     },
     caption: (0, t.jsxs)("div", {
      children: [(0, t.jsx)("span", {
       className: "underline",
       children: "Connect Zoom"
      }), " so", " ", tr.$, " can auto-join and record."]
     }),
     children: (0, t.jsx)("button", {
      type: "button",
      onClick: () => {
       (0, R.z)((0, L.Cm)({
        Screen: "meetingsTabMeetingCard",
        ThirdPartyService: "zoom",
        ThirdPartyServiceCategory: "videoMeeting",
        ThirdPartyServiceOperation: "connect"
       })), p()
      },
      children: (0, t.jsx)(tF.f, {
       size: 20,
       className: "text-palette-red-800"
      })
     })
    })
   }), o && (0, t.jsx)("div", {
    className: "flex",
    children: (0, t.jsx)(O.f, {
     className: "text-xs",
     caption: e.tooltip_text,
     side: "bottom",
     children: (0, t.jsx)(tR.E, {
      imageUrl: g?.primary_recorder?.avatar_url,
      size: "xxs"
     })
    })
   }), d && (0, t.jsx)("div", {
    className: "flex",
    children: (0, t.jsx)(O.f, {
     className: "text-xs",
     caption: e.tooltip_text,
     side: "bottom",
     children: (0, t.jsx)(e3.f, {
      disabled: l,
      checked: c,
      "data-testid": "meeting-card-notetaker-toggle",
      className: r ? "data-[state=checked]:bg-palette-blue-400" : void 0,
      onCheckedChange: () => {
       a || ((0, R.z)("OA_AutoJoin_Update", {
        newAutoJoin: g?.meeting_level_enabled ? "off" : "all"
       }), n(!g?.meeting_level_enabled))
      }
     })
    })
   })]
  })
 }
 var t$ = e.i(84016),
  tB = e.i(393710);

 function tW({
  agendaItem: e
 }) {
  let a = (0, j.r)("home.meetings"),
   {
    message: n,
    status: i,
    link: r
   } = (0, tB.f)(e);
  return n ? (0, t.jsxs)("div", {
   className: "flex items-center gap-2 border-t border-default px-4 py-3 text-sm",
   "data-testid": "meeting-card-notetaker-status",
   children: ["error" === i && (0, t.jsx)(tF.f, {
    size: 20,
    className: "shrink-0 text-subtle",
    "data-testid": "meeting-card-notetaker-status-error-icon"
   }), "success" === i && (0, t.jsx)(t$.f, {
    size: 20,
    className: "shrink-0 text-subtle",
    "data-testid": "meeting-card-notetaker-status-success-icon"
   }), (0, t.jsx)("span", {
    className: "flex-1 min-w-0 text-subtle",
    children: n
   }), "" !== r && (0, t.jsx)("a", {
    href: r,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "shrink-0 rounded-lg border border-default bg-default px-2 py-1 text-xs text-subtle no-underline",
    "data-testid": "meeting-card-notetaker-status-link",
    onClick: () => {
     (0, R.z)((0, L.VY)({
      UIElementID: "howToFixNotetakerDebug",
      Text: n
     }))
    },
    children: a("notetaker_status_how_to_fix")
   })]
  }) : null
 }

 function tq({
  userid: e,
  meeting: a,
  reachedMinutesLimit: i,
  isVirtualAssistantDisabled: r = !1,
  connectedToZoomMeeting: l = !1,
  openMeetingShareId: o,
  openMeetingShare: d,
  isNotetakerDebugEnabled: c
 }) {
  let u = (0, j.r)("home.meetings"),
   m = (0, _.useRouter)(),
   f = (0, _.useSearchParams)(),
   p = (0, s.useRef)(null),
   h = (0, s.useRef)(!1),
   [x, g] = (0, s.useState)(!1),
   {
    mutate: v
   } = (0, to.f)({
    meetingId: a.id,
    meetingOtid: a.meeting_otid
   }),
   b = (0, td.f)(a),
   y = (0, ts.f)(a),
   N = (0, tl.f)({
    meeting: a,
    userid: e,
    reachedMinutesLimit: i,
    isVirtualAssistantDisabled: r,
    connectedToZoomMeeting: l
   }),
   w = !b && N.shouldShowToggle && !N.toggleDisabled && N.isToggleChecked,
   k = w && o === a.id;
  return (0, s.useEffect)(() => {
   let e = f.get("calendar_meeting_id"),
    n = f.get("meeting_otid"),
    i = f.get("VA");
   if (!h.current && e === `${a.id}` && n === a.meeting_otid && ("on" === i && (h.current = !0, v(!0), (0, R.z)((0, L.hf)({})), (0, eP.a)((0, t.jsx)(eM.r, {
     description: u("va_will_join", {
      notetakerName: tr.$,
      meetingTitle: a.title
     }),
     altText: u("va_will_join", {
      notetakerName: tr.$,
      meetingTitle: a.title
     })
    }), {
     duration: 5e3
    })), "on" === i)) {
    let e = new URL((0, eS.h)(e => e.location.href, ""));
    e.searchParams.delete("calendar_meeting_id"), e.searchParams.delete("meeting_otid"), e.searchParams.delete("VA"), e.searchParams.delete("speech_name"), m.replace(e.pathname + e.search), p.current && (g(!0), p.current.scrollIntoView({
     behavior: "smooth",
     block: "center"
    }))
   }
  }, [f, a.id, a.meeting_otid, a.title, v, u]), (0, t.jsxs)("div", {
   className: (0, n.P)("rounded-lg border dark:border-subtle", x && "animate-[flashMeetingCard_5s_ease-out]", w && !k && "hover:bg-default-hover", k && "shadow-lg"),
   ref: p,
   "data-meeting-card": "true",
   "data-testid": "meeting-card",
   children: [(0, t.jsxs)("div", {
    className: "flex flex-row flex-grow justify-between min-w-0 pl-4 pr-6 py-3",
    children: [(0, t.jsx)(tL, {
     meeting: a,
     isPastMeeting: b,
     isShared: y,
     canOpenShareSettings: w,
     isShareSettingsOpen: k,
     openMeetingShareSettings: () => d(a.id)
    }), !b && (0, t.jsx)(tH, {
     meeting: a,
     isVirtualAssistantDisabled: r,
     updateCalendarMeeting: v,
     toggleState: N
    })]
   }), (0, t.jsx)(tz, {
    meeting: a,
    isOpen: k,
    closeSettings: () => d(null)
   }), c && (0, t.jsx)(tW, {
    agendaItem: a
   })]
  })
 }

 function tG({
  date: e
 }) {
  return (0, t.jsx)("div", {
   className: (0, n.P)("Today" === e ? "mt-2 mb-4" : "my-4"),
   "data-testid": "meeting-date-header",
   children: (0, t.jsx)("div", {
    className: (0, n.P)("text-sm", "Today" === e && "font-semibold text-palette-blue-700"),
    children: "Today" === e ? `Today, ${new Date().toLocaleDateString("en-us",{month:"short",day:"numeric"})}` : e
   }, `date-${e}`)
  })
 }

 function tV({
  userid: e,
  connectedToZoomMeeting: a,
  connectedCalendarAccounts: n,
  isNotetakerDebugEnabled: i
 }) {
  let {
   data: r
  } = (0, e7.f)((0, tt.f)()), {
   data: l
  } = (0, e7.f)((0, ta.f)()), o = (0, eC.f)(), {
   isLoading: d,
   agendaItems: c,
   filteredAgendaItems: u
  } = (0, ti.f)(), [m, f] = (0, s.useState)(null);
  if (d || !r || !c) return null;
  if (!u?.length) return (0, t.jsx)(eJ, {
   connectedCalendarAccounts: n
  });
  let p = r.plan_type === tn.Y.FREE && 0 >= Math.floor(r.seconds_left / te.o);
  return (0, t.jsx)("div", {
   className: "space-y-2 pb-[90px]",
   children: u?.map((n, r) => {
    let s = (0, e9.C)(new Date(1e3 * n.start_ts), {
     currentDate: new Date,
     weekday: !0
    });
    return (0, t.jsxs)("div", {
     ...0 === r && {
      "data-tutorial": "enable_notetaker_meeting_card"
     },
     children: [u.findIndex(e => !!e.start_ts && (0, e9.C)(new Date(1e3 * e.start_ts), {
      currentDate: new Date,
      weekday: !0
     }) === s) === u.findIndex(e => e.id === n.id) && (0, t.jsx)(tG, {
      date: s
     }), (0, t.jsx)(tq, {
      userid: e,
      meeting: n,
      reachedMinutesLimit: p,
      isVirtualAssistantDisabled: o,
      connectedToZoomMeeting: a,
      openMeetingShareId: m,
      openMeetingShare: f,
      isNotetakerDebugEnabled: i
     })]
    }, n.id)
   })
  })
 }

 function tK() {
  let e = (0, e6.X)(),
   a = (0, s.useMemo)(() => new Date(Date.now() + 36e5).toLocaleTimeString(e, {
    hour: "numeric",
    minute: "2-digit",
    hour12: !0
   }), [e]);
  return (0, t.jsxs)("div", {
   className: "space-y-2",
   "data-tutorial": "enable_notetaker_meeting_card",
   children: [(0, t.jsx)(tG, {
    date: "Today"
   }), (0, t.jsxs)("div", {
    className: "flex items-center justify-between bg-palette-gray-100 rounded-xl px-4 py-3",
    children: [(0, t.jsxs)("div", {
     className: "flex-row space-y-2 w-3/4",
     children: [(0, t.jsx)("div", {
      className: "text-sm font-semibold whitespace-nowrap overflow-hidden text-ellipsis",
      children: "Team Meeting (Demo)"
     }), (0, t.jsxs)("div", {
      className: "text-xs text-palette-gray-600",
      children: [a, " •", " ", (0, t.jsx)("button", {
       className: "underline",
       type: "button",
       disabled: !0,
       children: "Not shared"
      })]
     })]
    }), (0, t.jsx)("div", {
     className: "flex items-center space-x-2",
     children: (0, t.jsx)(e3.f, {
      disabled: !0,
      checked: !1
     })
    })]
   })]
  })
 }
 var tQ = e.i(101983),
  tY = e.i(706816),
  tZ = e.i(665053);
 let tJ = (0, e.i(606214).g)({
  isExternallyOpen: !1
 });
 var tX = e.i(533653),
  t0 = e.i(444332),
  t1 = e.i(560551),
  t2 = e.i(856333);

 function t4({
  autojoinValue: e,
  autoshareValue: a,
  domains: n,
  isVirtualAssistantDisabled: i = !1
 }) {
  let r = (0, t2.J)(n);
  return (0, s.useMemo)(() => {
   if (i) return (0, t.jsxs)("div", {
    className: "text-center text-palette-gray-0 font-[600]",
    children: ["Your admin has disabled ", tr.$]
   });
   let n = (() => {
     switch (e) {
      case t1.f.ALL:
       return "meetings with a video conference link";
      case t1.f.USER_SELECTED:
       return "meetings I manually select";
      case t1.f.ORGANIZED_BY_ME:
       return "meetings where I am the host";
      case t1.f.INTERNAL:
       return "meetings with only internal guests";
      case t1.f.EXTERNAL:
       return "meetings with external guests";
      default:
       return ""
     }
    })(),
    s = (() => {
     switch (a) {
      case tu.f.ALL:
       return "calendar event guests";
      case tu.f.DOMAIN:
       return `guests with an ${r} email`;
      case tu.f.OFF:
       return "just me";
      case tu.f.WORKSPACE:
       return "guests who are workspace members";
      default:
       return ""
     }
    })();
   return (0, t.jsxs)("div", {
    className: "text-center text-palette-gray-300 dark:text-palette-gray-600 font-[400]",
    children: ["AI ", tr.$, " will join and record", " ", (0, t.jsx)("span", {
     className: "font-[600] text-palette-gray-0",
     children: n
    }), ", and share the notes with", " ", (0, t.jsx)("span", {
     className: "font-[600] text-palette-gray-0",
     children: s
    }), "."]
   })
  }, [e, a, r, i])
 }

 function t3({
  user: e,
  autojoinEnforced: a,
  autojoinValue: i,
  tooltipCaption: r,
  compact: l = !1
 }) {
  let {
   status: o
  } = (0, tX.D)(), [d, c] = (0, b.q)(tJ), [u, m] = (0, s.useState)(!1), {
   isDesktop: f
  } = (0, tY.z)(), p = f && d.fromDesktopPermissionsFlow, h = (0, eC.f)(), x = (0, b.y)(tZ.F), g = !(e.connectedToGoogleCalendar || e.connectedToMicrosoftCalendar);
  if (g && !p) return null;
  let v = u || d.isExternallyOpen || o === tX.T.CONNECTED_NOT_CONFIRMED && !x;
  return (0, t.jsxs)(t.Fragment, {
   children: [!(p && g) && (0, t.jsx)("div", {
    "data-tutorial": "otterpilot-homepage-autojoin-tooltip",
    className: (0, n.P)(l ? "pt-2 pb-4" : "py-4", "cursor-pointer"),
    onClick: () => {
     h || ((0, R.z)("General_ButtonAction", {
      UIElementID: "homepageOASettings"
     }), m(!0))
    },
    onKeyUp: () => {},
    children: (0, t.jsx)(O.f, {
     caption: (0, t.jsx)(t4, {
      autojoinValue: e.auto_start_enum,
      autoshareValue: e.share_type,
      domains: e.domains,
      isVirtualAssistantDisabled: h
     }),
     side: "left",
     className: "mr-1",
     delayDuration: 0,
     children: (0, t.jsx)("div", {
      className: (0, n.P)("group flex-row border dark:border-subtle space-y-4 hover:bg-default-hover p-3.5 rounded-lg", v && "bg-default-hover", h && "cursor-not-allowed opacity-50 bg-default-hover"),
      children: (0, t.jsxs)("div", {
       className: "flex items-center justify-between h-3",
       children: [(0, t.jsxs)("div", {
        className: "text-sm text-subtle",
        children: ["AI ", tr.$, " settings"]
       }), (0, t.jsx)(eV.f, {
        size: "md",
        variant: "ghost",
        className: "-mr-3",
        children: (0, t.jsx)(tQ.f, {})
       })]
      })
     })
    })
   }), (0, t.jsx)(t0.f, {
    user: e,
    isOpen: v,
    notetakerSettingStatus: o,
    autojoinEnforced: a,
    autojoinValue: i,
    tooltipCaption: r,
    enableCloseButton: o === tX.T.CONNECTED_CONFIRMED,
    onClose: () => {
     m(!1), c({
      isExternallyOpen: !1
     })
    }
   })]
  })
 }
 var t5 = e.i(741055),
  t8 = e.i(157053),
  t6 = e.i(731214),
  t9 = e.i(203579),
  t7 = e.i(472293),
  ae = e.i(491482),
  at = e.i(376217);

 function aa({
  userid: e,
  isVirtualAssistantDisabled: a = !1,
  connectedToZoom: i = !1,
  compact: r = !1
 }) {
  let l = (0, j.r)("premeeting.record_live_meeting"),
   o = (0, at.d)(),
   d = (0, _.useRouter)(),
   [c, u] = (0, s.useState)(""),
   [m, f] = (0, s.useState)(""),
   p = (0, s.useRef)(!1),
   {
    openZoomAuthorizationPage: h
   } = (0, tU.f)(),
   x = (0, ew.f)("meetings_tab_ui_zoom") && !i && (0, eI.f)(c);
  (0, s.useEffect)(() => {
   x && (0, R.z)((0, L.iR)({
    Screen: "meetingsTabPasteUrl",
    ThirdPartyService: "zoom",
    ThirdPartyServiceCategory: "videoMeeting"
   }))
  }, [x]);
  let g = x ? (0, t.jsxs)("div", {
    className: "pl-1 pt-2",
    children: [(0, t.jsx)("button", {
     type: "button",
     onClick: () => {
      (0, R.z)((0, L.Cm)({
       Screen: "meetingsTabPasteUrl",
       ThirdPartyService: "zoom",
       ThirdPartyServiceCategory: "videoMeeting",
       ThirdPartyServiceOperation: "connect"
      })), h()
     },
     className: "underline",
     children: l("connect_zoom")
    }), " ", l("connect_zoom_message", {
     notetaker: tr.$
    })]
   }) : m,
   {
    mutate: v,
    isPending: b
   } = (0, ae.f)({
    mutationFn: async () => (await t7.tc({
     body: {
      user_id: e,
      conf_url: c,
      meeting_len: 14400,
      action: "start"
     },
     throwOnError: !0
    })).data,
    onSuccess: e => {
     p.current = !1;
     let t = `/u/${e.speech_otid}`;
     o.invalidateQueries({
      queryKey: ["my_agenda"]
     }), d.push(t)
    },
    onError: e => {
     p.current = !1, f(e.message)
    }
   }),
   y = c.length > 0 && !b && !x,
   N = () => {
    y && !p.current && (p.current = !0, (0, R.z)((0, L.or)({
     UIElementID: L.vw.meetingsTabTextField
    })), v())
   },
   w = c.length > 0,
   k = (0, t.jsx)(t5.f, {
    as: "Inputß",
    error: g,
    className: (0, n.P)(a && "cursor-not-allowed", r && "gap-y-0"),
    children: (0, t.jsx)(t8.f, {
     "data-testid": "record-live-meeting-input",
     appendStart: (0, t.jsx)(t9.f, {}),
     appendEnd: w && (0, t.jsx)("div", {
      className: "-mr-2",
      children: (0, t.jsx)(eO.f, {
       onClick: N,
       shape: "rectangle",
       size: "sm",
       variant: "primary",
       disabled: !y || a,
       className: "h-8 rounded-lg px-3",
       children: "Record"
      })
     }),
     as: "text",
     inputSize: "md",
     inputClassName: "dark:border-subtle",
     placeholder: l("placeholder_url"),
     onChange: e => {
      u(e.target.value), m && f("")
     },
     onBlur: () => {
      m && f("")
     },
     value: c,
     onKeyDown: e => {
      "Enter" === e.key && N()
     },
     className: (0, n.P)("focus-within:shadow-[0px_0px_0px_3px_#D5E7FB] dark:focus-within:shadow-[0px_0px_0px_3px_var(--color-focus)] focus-within:rounded-lg [&_div[data-focus-ring]]:rounded-lg [&_input]:placeholder:text-subtle h-10 flex items-center", a && "bg-default-hover opacity-50 pointer-events-none rounded-lg")
    })
   });
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsxs)("div", {
    className: (0, n.P)("flex-row pt-4 flex-grow", r ? "space-y-2" : "space-y-4", g ? "pb-6" : ""),
    children: [(0, t.jsxs)("div", {
     className: "flex-row space-y-1",
     children: [(0, t.jsx)("div", {
      className: "text-md font-semibold",
      children: "Record a live meeting"
     }), (0, t.jsx)("div", {
      className: "text-xs text-subtle",
      children: "Works with Zoom, Google Meet, or Microsoft Teams"
     })]
    }), (0, t.jsx)("span", {
     "data-vad": a ? "true" : "false"
    }), a ? (0, t.jsx)(O.f, {
     caption: `Your admin has disabled ${tr.$}`,
     side: "left",
     "data-testid": "record-live-meeting-disabled-tooltip",
     className: "mb-4",
     children: k
    }) : k]
   }), b && (0, t.jsx)("div", {
    className: "flex items-center justify-center pb-2",
    children: (0, t.jsx)(t6.f, {
     "data-testid": "record-meeting-spinner"
    })
   })]
  })
 }
 var an = e.i(3805),
  ai = e.i(520291),
  ar = e.i(803176),
  as = e.i(81561);

 function al({
  tooltipCaption: e,
  tooltipSide: a = "left",
  variant: n = "ghost",
  size: i = "md",
  className: r
 } = {}) {
  let l = (0, j.r)("home.meetings"),
   o = (0, at.d)(),
   [d, c] = (0, b.q)(eT.f),
   u = (0, b.y)(ez.f),
   m = (0, s.useCallback)(async () => {
    (0, R.z)("General_ButtonAction", {
     UIElementID: "calendarSync",
     UIInteractionType: L.iJ.primaryActivate
    });
    try {
     c(!0);
     let e = u ? (0, as.f)(u) : new Date,
      t = u ? 7 : 14,
      a = (0, ar.f)(e),
      n = (0, ar.f)((0, ai.f)(e, t));
     await (0, t7.TI)({
      query: {
       start_ts: a,
       end_ts: n,
       sync_calendar: !0
      },
      throwOnError: !0
     }), o.invalidateQueries({
      queryKey: ["my_agenda"]
     })
    } catch {
     (0, eP.a)((0, t.jsx)(eM.F, {
      description: l("refresh_error"),
      descriptionContainerClassName: "text-sm font-semibold flex justify-center items-center"
     }))
    } finally {
     c(!1)
    }
   }, [o, l, u, c]);
  return (0, t.jsx)("span", {
   children: (0, t.jsx)(O.f, {
    "data-testid": "refresh-meetings-tooltip",
    caption: e ?? l("refresh_tooltip"),
    side: a,
    delayDuration: 0,
    children: (0, t.jsx)(eV.f, {
     shape: "square",
     size: i,
     variant: n,
     className: r,
     onClick: m,
     disabled: d,
     children: (0, t.jsx)(an.f, {})
    })
   })
  })
 }

 function ao({
  today: e,
  isIconButtonVariant: a,
  onToday: i
 }) {
  return (0, t.jsx)(O.f, {
   caption: `Go to today - ${e.toLocaleDateString("en-us",{weekday:"short",month:"short",day:"numeric"})}`,
   side: "top",
   delayDuration: 0,
   children: (0, t.jsx)(eO.f, {
    variant: a ? "outlineNeutral" : "softNeutral",
    size: a ? "md" : "sm",
    className: (0, n.P)("text-default", a ? "rounded-lg" : "rounded-md"),
    onClick: () => {
     (0, R.z)((0, L.Kx)()), i()
    },
    "data-testid": "meetings-today-button",
    children: "Today"
   })
  })
 }

 function ad(e) {
  return `meetings_tab_zoom_connection_warning_dismissed_${e}`
 }

 function ac({
  connectedToZoom: e,
  userid: a,
  isCalendarConnected: n,
  hasZoomMeetings: i
 }) {
  let [r, l] = (0, s.useState)(() => "true" === localStorage.getItem(ad(a))), o = (0, ew.f)("meetings_tab_ui_zoom"), {
   openZoomAuthorizationPage: d
  } = (0, tU.f)(), c = o && !e && !r && n && i;
  return ((0, s.useEffect)(() => {
   c && (0, R.z)((0, L.fQ)({
    Screen: "meetingsTabZoomBanner",
    ThirdPartyService: "zoom",
    ThirdPartyServiceCategory: "videoMeeting"
   }))
  }, [c]), c) ? (0, t.jsx)("div", {
   className: "pt-4 pb-8",
   children: (0, t.jsx)("div", {
    className: "bg-palette-blue-200 rounded-xl py-3 px-4",
    children: (0, t.jsxs)("div", {
     className: "flex items-start gap-3",
     children: [(0, t.jsx)(tF.f, {
      size: 24,
      className: "text-palette-red-800 flex-shrink-0 mt-0.5"
     }), (0, t.jsxs)("div", {
      className: "flex-1 pt-1",
      children: [(0, t.jsxs)("div", {
       className: "font-semibold text-default text-sm",
       children: [tr.$, " requires Zoom connection"]
      }), (0, t.jsxs)("div", {
       className: "text-default text-sm mt-1",
       children: ["Connect Zoom so ", tr.$, " can auto-join and record."]
      })]
     }), (0, t.jsx)("div", {
      className: "flex h-full items-end",
      children: (0, t.jsxs)("div", {
       className: "flex flex-col gap-2",
       children: [(0, t.jsx)(eO.f, {
        variant: "outlineNeutral",
        version: "legacy",
        size: "md",
        onClick: () => {
         (0, R.z)((0, L.VY)({
          UIElementID: L.vw.zoomConnectWarningDismiss
         })), localStorage.setItem(ad(a), "true"), l(!0)
        },
        className: "rounded-lg",
        children: "Maybe later"
       }), (0, t.jsx)(eO.f, {
        variant: "primary",
        size: "md",
        onClick: () => {
         (0, R.z)((0, L.Cm)({
          Screen: "meetingsTabZoomBanner",
          ThirdPartyService: "zoom",
          ThirdPartyServiceCategory: "videoMeeting",
          ThirdPartyServiceOperation: "connect"
         })), d()
        },
        className: "rounded-lg",
        children: "Connect"
       })]
      })
     })]
    })
   })
  }) : null
 }
 var au = e.i(162145);

 function am() {
  let e = (0, eB.f)(),
   {
    autojoinEnforced: a,
    autojoinValue: i
   } = (0, au.f)(),
   {
    isApplicationVisible: r,
    isLoading: l
   } = (0, eE.f)(),
   o = (0, ek.f)(i, a),
   d = (0, eC.f)(),
   {
    agendaItems: c,
    filteredAgendaItems: u,
    isFetching: m
   } = (0, ti.f)(),
   f = (0, b.y)(eT.f),
   p = (0, ew.g)("meetings_tab_date_picker", "soft_button"),
   h = (0, ew.g)("meetings_tab_date_picker", "icon_button"),
   x = p || h,
   g = (0, s.useMemo)(() => new Date(new Date().setHours(0, 0, 0, 0)), []),
   v = (0, b.y)(ez.f),
   _ = (0, b.F)(ez.f),
   j = v && v < g,
   y = (0, s.useRef)(null),
   N = (0, s.useRef)(null),
   [w, k] = (0, s.useState)(!1),
   [E, C] = (0, b.q)(eA.f),
   S = (0, ew.f)("meetings_tab_notetaker_debug"),
   I = S && E;
  (0, s.useEffect)(() => {
   (0, R.z)((0, L._X)())
  }, []), (0, s.useEffect)(() => {
   var e;
   let t = (e = y.current, (0, eS.h)(t => {
    let a = e?.parentElement ?? null;
    for (; a;) {
     let {
      overflowY: e
     } = t.getComputedStyle(a);
     if ("auto" === e || "scroll" === e) return a;
     a = a.parentElement
    }
    return null
   }, null));
   if (!t) return;
   N.current = t;
   let a = () => k(t.scrollTop > 0);
   return t.addEventListener("scroll", a, {
    passive: !0
   }), () => t.removeEventListener("scroll", a)
  }, [e.isLoading]);
  let T = c?.some(e => (0, eI.f)(e.conf_join_url)) ?? !1;
  if (e.isLoading) return null;
  let A = !l && r("zoom"),
   z = e.connectedToZoomMeeting,
   P = e.connectedToGoogleCalendar || e.connectedToMicrosoftCalendar || e.connectedToZoomMeeting;
  return (0, t.jsxs)("div", {
   className: "flex-row",
   children: [(0, t.jsxs)("div", {
    className: "sticky top-0 bg-default z-[9]",
    children: [(0, t.jsxs)("div", {
     className: "px-4",
     children: [(0, t.jsx)(aa, {
      userid: e.userid,
      isVirtualAssistantDisabled: d,
      connectedToZoom: z,
      compact: x
     }), (0, t.jsxs)("div", {
      className: "flex items-center justify-between",
      children: [(0, t.jsx)("div", {
       className: "text-md font-semibold",
       children: "Record upcoming meetings"
      }), !x && P && (0, t.jsx)(al, {})]
     }), (0, t.jsx)(t3, {
      user: {
       email: e.email,
       domains: e.domains,
       auto_start_enum: e.auto_start_enum,
       share_type: e.share_type,
       connectedToGoogleCalendar: e.connectedToGoogleCalendar,
       connectedToMicrosoftCalendar: e.connectedToMicrosoftCalendar
      },
      autojoinEnforced: a,
      autojoinValue: i,
      tooltipCaption: o,
      compact: x
     }), A && (0, t.jsx)(ac, {
      connectedToZoom: z,
      userid: e.userid,
      isCalendarConnected: P,
      hasZoomMeetings: T
     }), x && P && (0, t.jsxs)("div", {
      className: (0, n.P)("flex items-center py-2 gap-2", h ? "justify-end" : "justify-between"),
      children: [(0, t.jsxs)("div", {
       className: "flex items-center gap-2",
       children: [!h && (0, t.jsxs)(t.Fragment, {
        children: [(0, t.jsx)(eZ, {
         iconOnly: !1,
         isNotetakerDebugEnabled: I
        }), S && (0, t.jsx)(e4, {})]
       }), (v || w) && (0, t.jsx)(ao, {
        today: g,
        isIconButtonVariant: h,
        onToday: () => {
         v && _(null), N.current?.scrollTo({
          top: 0,
          behavior: "smooth"
         })
        }
       })]
      }), (0, t.jsxs)("div", {
       className: "flex items-center gap-2",
       children: [h && (0, t.jsx)(eZ, {
        iconOnly: !0,
        isNotetakerDebugEnabled: I
       }), h && S && (0, t.jsx)(e4, {
        iconOnly: !0
       }), S && j && (0, t.jsx)(e8, {
        iconOnly: h,
        isDebugToggledOn: E,
        setIsDebugToggledOn: C
       }), (0, t.jsx)(al, {
        tooltipCaption: "Sync calendar",
        tooltipSide: "top",
        variant: h ? "outlineNeutral" : "softNeutral",
        size: h ? "md" : "sm",
        className: h ? "rounded-lg before:rounded-lg" : "rounded-md before:rounded-md"
       })]
      })]
     })]
    }), P && (m || f) && (0, t.jsx)(eN.f, {
     variant: "inline",
     className: "-mb-[3px]",
     "data-testid": "upcoming-meetings-loader"
    }), !!u?.length && (0, t.jsx)("div", {
     className: "absolute left-0 right-2 h-4 pointer-events-none",
     style: {
      top: "100%",
      background: "linear-gradient(to bottom, var(--color-surface-default), transparent)"
     }
    })]
   }), (0, t.jsxs)("div", {
    ref: y,
    className: "px-4",
    children: [P && (0, t.jsx)(tV, {
     userid: e.userid,
     connectedToZoomMeeting: e.connectedToZoomMeeting,
     connectedCalendarAccounts: e.connectedCalendarAccounts,
     isNotetakerDebugEnabled: I
    }), (0, t.jsx)("div", {
     "data-tutorial": "enable_notetaker_mock_meeting_card",
     className: "hidden",
     children: (0, t.jsx)(tK, {})
    }), (0, t.jsx)(eW, {})]
   })]
  })
 }
 var af = e.i(8570),
  ap = e.i(536186),
  ah = e.i(609245),
  ax = e.i(724715),
  ag = e.i(282950);
 let av = {
   Screen: "home"
  },
  ab = e => {
   let t = Object.assign({}, e, {
    properties: Object.assign({}, e.properties ?? {}, av)
   });
   (0, R.z)(t)
  };
 var a_ = e.i(423997),
  aj = e.i(809353),
  ay = e.i(410086);
 let aN = e => {
  let {
   user: t
  } = (0, eF.f)(), {
   data: a,
   isFetched: n
  } = (0, ay.f)(), i = a?.allow_ai_features ?? !1, r = (0, s.useCallback)(e => ({
   ...e,
   assignee: t
  }), [t]);
  return (0, a_.f)({
   ...(0, aj.I)({
    isAiFeaturesEnabled: i,
    mapper: r,
    select: t => (function(e, t) {
     let a = new Set,
      n = {
       actionItems: [],
       completed_total_count: 0,
       uncompleted_total_count: 0
      };
     for (let i of e) {
      for (let e of t ? i.completed_action_items : i.uncompleted_action_items) a.has(e.uuid) || (a.add(e.uuid), n.actionItems.push(e));
      n.completed_total_count = i.completed_total_count, n.uncompleted_total_count = i.uncompleted_total_count
     }
     return n
    })(t.pages, e)
   }),
   enabled: !!t && n
  })
 };
 var aw = e.i(763536);
 class ak extends Error {
  name = "ResponseError";
  status;
  body;
  constructor(e) {
   super(e.body.message ?? String(e.body)), this.status = e.status, this.body = e.body
  }
 }
 let aE = (e, t, a, n) => {
   let i = e?.pages ?? [],
    r = i.flatMap(e => e.completed_action_items) ?? [],
    s = i.flatMap(e => e.uncompleted_action_items) ?? [],
    l = e?.deletedItems ?? [],
    o = [],
    d = [],
    c = [],
    u = [...l],
    m = e => {
     for (let t of e) {
      let e = n(t);
      if (!e) {
       u.some(e => e.uuid === t.uuid) || u.push(t);
       continue
      }
      e.completed ? d.push(e) : c.push(e)
     }
    },
    f = () => {
     let e = {
      completed_action_items: [],
      uncompleted_action_items: [],
      page_number: o.length + 1,
      page_size: 10,
      total_pages: -1,
      completed_total_count: -1,
      uncompleted_total_count: -1
     };
     return o.push(e), e
    },
    p = e => {
     for (let t of (0 === o.length && f(), e)) {
      let e = o[o.length - 1],
       a = t.completed ? "completed_action_items" : "uncompleted_action_items";
      e[a].length >= 10 && (e = f()), e[a].push(t)
     }
    };
   if (m(r), m(s), a) {
    m(l.filter(e => a.includes(e.uuid)));
    let e = new Set(a);
    for (let t = u.length - 1; t >= 0; t--) e.has(u[t].uuid) && u.splice(t, 1)
   }
   t && m(t), d.sort((e, t) => t.created_at - e.created_at), c.sort((e, t) => t.created_at - e.created_at), p(d), p(c);
   let h = i[i.length - 1],
    x = d.length - r.length,
    g = c.length - s.length,
    v = o.length - i.length,
    b = Math.max(0, (h?.completed_total_count ?? 0) + x),
    _ = Math.max(0, (h?.uncompleted_total_count ?? 0) + g),
    j = Math.max(0, (h?.total_pages ?? 0) + v);
   for (let e of o) e.completed_total_count = b, e.uncompleted_total_count = _, e.total_pages = j;
   let y = u.length > 100 ? u.slice(-100) : u;
   return {
    pageParams: o.map((e, t) => t + 1),
    pages: o,
    deletedItems: y
   }
  },
  aC = () => {},
  aS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(e => {
   let a = (0, t.jsxs)("div", {
    className: "flex-auto",
    children: [(0, t.jsx)(ap.l, {
     className: "w-[16.8%]"
    }), (0, t.jsx)(ap.l, {
     className: "w-[89.9%]"
    }), (0, t.jsx)(ap.l, {
     className: "w-[84.3%]"
    }), (0, t.jsx)(ap.l, {
     className: "w-[44.9%]"
    })]
   });
   return (0, t.jsxs)("div", {
    className: "flex gap-2",
    children: [(0, t.jsx)(ap.l, {
     className: "w-4 h-4"
    }), a]
   }, e)
  }),
  aI = () => (0, t.jsx)("div", {
   "data-testid": "personal-action-items-loading",
   className: "flex-auto flex flex-col gap-6 p-4",
   children: aS
  }),
  aT = () => {
   let e = (0, j.r)("home.personal_action_items");
   return (0, t.jsx)("div", {
    "data-testid": "personal-action-items-empty",
    className: "flex-auto flex items-center justify-center text-center",
    children: (0, t.jsxs)("div", {
     className: "gap-3 flex flex-col items-center justify-center",
     children: [(0, t.jsx)(ah.f, {}), (0, t.jsxs)("div", {
      className: "gap-2 flex flex-col items-center justify-center",
      children: [(0, t.jsx)("div", {
       className: "font-semibold",
       children: e("empty_title")
      }), (0, t.jsx)("div", {
       className: "text-muted",
       children: e("empty_description")
      })]
     })]
    })
   })
  },
  aA = e => {
   let a = (0, j.r)("home.personal_action_items"),
    {
     completed: n,
     onCompletedAction: i
    } = e,
    {
     user: r
    } = (0, eF.f)(),
    l = (0, ag.f)(r?.id),
    [o, d] = (0, s.useState)(!1),
    {
     data: c,
     isLoading: u,
     hasNextPage: m,
     isFetchingNextPage: f,
     fetchNextPage: p
    } = aN(!!n),
    {
     createActionItemMutation: h,
     updateActionItemMutation: x,
     deleteActionItemMutation: g
    } = (({
     onCompleted: e,
     users: a,
     user: n
    }) => {
     let i = (0, j.r)("home.personal_action_items"),
      r = (0, at.d)(),
      l = (0, s.useCallback)(e => {
       (0, eP.a)((0, t.jsx)(eM.F, {
        description: `${e}`,
        descriptionContainerClassName: "text-sm font-semibold flex justify-center items-center"
       }), {
        duration: 5e3
       })
      }, []),
      o = (0, ae.f)({
       mutationFn: async e => {
        let {
         uuid: t,
         order: a,
         text: n,
         completed: r,
         assignee_id: s
        } = e, l = await (0, t7.zP)({
         body: {
          uuid: t,
          order: a,
          text: n,
          completed: r,
          ...(0, aw.f)(s)
         }
        });
        if (l.error || !l.data?.personal_action_item) throw new ak({
         status: l.response?.status ?? 0,
         body: l.error ?? {
          message: i("update_error_fallback")
         }
        });
        return l.data.personal_action_item
       },
       onMutate: async e => {
        let t = r.getQueryData(aj.Q);
        return r.setQueryData(aj.Q, t => aE(t, null, null, t => {
         if (t.uuid !== e.uuid) return t;
         let i = t.assignee;
         if (void 0 !== e.assignee_id) {
          if (e.assignee_id !== n?.id) return null;
          i = a.find(t => t.id === e.assignee_id) ?? null
         }
         return {
          ...t,
          order: void 0 !== e.order ? e.order : t.order,
          text: void 0 !== e.text ? e.text : t.text,
          completed: void 0 !== e.completed ? e.completed : t.completed,
          assignee: i
         }
        })), {
         previousState: t
        }
       },
       onError: (e, t, a) => {
        e instanceof ak && l(e.message), a && r.setQueryData(aj.Q, a.previousState)
       },
       onSuccess: (s, l, d) => {
        l.completed && e();
        let c = null;
        if (void 0 !== l.assignee_id) {
         let e;
         for (let t of (c = s.assignee_id ? a.find(e => e.id === s.assignee_id) ?? null : null, d?.previousState?.pages ?? []))
          if (e = t.completed_action_items.find(e => e.uuid === s.uuid) ?? t.uncompleted_action_items.find(e => e.uuid === s.uuid)) break;
         if (s.assignee_id && s.assignee_id !== n?.id) {
          let a = (0, eP.a)((0, t.jsx)(eM.r, {
           description: i("reassigned_to", {
            name: c?.name ?? i("unknown_assignee")
           }),
           action: i("undo"),
           altText: i("reassigned_alt"),
           onActionClick: () => {
            e?.assignee_id && o.mutate({
             uuid: e.uuid,
             assignee_id: e.assignee_id
            }), (0, eP.X)(a)
           },
           showCloseIcon: !0
          }), {
           duration: 1e4
          })
         }
        }
        r.setQueryData(aj.Q, e => aE(e, null, [s.uuid], e => {
         if (e.uuid === s.uuid) {
          let e = {
           ...s
          };
          if (void 0 !== l.assignee_id) {
           if (l.assignee_id !== n?.id) return null;
           e.assignee = c
          }
          return e
         }
         return e
        }))
       }
      });
     return {
      createActionItemMutation: (0, ae.f)({
       mutationFn: async e => {
        let t = await (0, t7.e)({
         body: e
        });
        if (t.error || !t.data?.personal_action_item) throw new ak({
         status: t.response?.status ?? 0,
         body: t.error ?? {
          message: i("create_error_fallback")
         }
        });
        return (0, R.z)((0, L.l9)({})), t.data.personal_action_item
       },
       onMutate: async e => {
        let t = r.getQueryData(aj.Q);
        if (!n) return {
         previousState: t
        };
        let a = {
         uuid: e.uuid,
         text: e.text,
         speech_otid: null,
         start_msec: null,
         end_msec: null,
         last_modified_at: 0,
         created_at: Math.round(Date.now() / 1e3),
         deleted_at: null,
         order: null,
         creator: n,
         creator_id: n.id,
         assignee: n,
         assignee_id: n.id,
         assigner: null,
         completed: !1
        };
        return r.setQueryData(aj.Q, e => aE(e, [a], null, e => e)), {
         previousState: t
        }
       },
       onError: (e, t, a) => {
        a && r.setQueryData(aj.Q, a.previousState)
       },
       onSuccess: e => {
        (0, eP.a)((0, t.jsx)(eM.r, {
         description: i("action_item_created"),
         altText: i("action_item_created"),
         showCloseIcon: !0
        })), r.setQueryData(aj.Q, t => aE(t, null, null, t => {
         if (t.uuid === e.uuid) {
          let t = {
           ...e
          };
          return n && (t.assignee = n, t.assignee_id = n.id), t
         }
         return t
        }))
       }
      }),
      updateActionItemMutation: o,
      deleteActionItemMutation: (0, ae.f)({
       mutationFn: async e => {
        let t = await (0, t7.WQ)({
         body: e
        });
        if (t.error || !t.data) throw new ak({
         status: t.response?.status ?? 0,
         body: t.error ?? {
          message: i("delete_error_fallback")
         }
        });
        return e.uuid
       },
       onMutate: async e => {
        let t = r.getQueryData(aj.Q);
        return r.setQueryData(aj.Q, t => aE(t, null, null, t => t.uuid === e.uuid ? null : t)), {
         previousState: t
        }
       },
       onError: (e, t, a) => {
        e instanceof ak && l(e.message), a && r.setQueryData(aj.Q, a.previousState)
       },
       onSuccess: e => {
        (0, eP.a)((0, t.jsx)(eM.r, {
         description: i("action_item_deleted"),
         altText: i("action_item_deleted"),
         showCloseIcon: !0
        })), r.setQueryData(aj.Q, t => aE(t, null, null, t => t.uuid === e ? null : t))
       }
      })
     }
    })({
     onCompleted: i,
     users: l,
     user: r
    }),
    {
     ref: v,
     isIntersecting: b
    } = (0, w.A)();
   (0, s.useEffect)(() => {
    b && m && !f && (o || n) && p()
   }, [p, m, f, b, o, n]);
   let _ = c?.actionItems ?? [],
    {
     recentItems: y,
     olderItems: N
    } = (0, s.useMemo)(() => {
     if (n) return {
      recentItems: _,
      olderItems: []
     };
     let e = Math.floor(Date.now() / te.d) - 7 * te.R;
     return {
      recentItems: _.filter(t => t.created_at >= e),
      olderItems: _.filter(t => t.created_at < e)
     }
    }, [_, n]),
    k = !n && (N.length > 0 || !!m),
    E = (c?.uncompleted_total_count ?? 0) - y.length,
    C = o ? _ : y;
   return u && !c ? (0, t.jsx)(aI, {}) : (0, t.jsxs)("div", {
    "data-testid": "personal-action-items",
    className: "py-4 px-2 flex-auto flex flex-col",
    children: [(0, t.jsx)(ax.f, {
     isPersonalActionItems: !0,
     compact: !0,
     actionItems: C,
     users: l,
     onAddActionItem: ({
      text: e
     }) => {
      h.mutate({
       uuid: crypto.randomUUID(),
       text: e
      })
     },
     onOrderActionItems: () => {},
     onCompletedChange: (e, t) => {
      ab((0, L.N_)({})), x.mutate({
       uuid: e.uuid,
       completed: t
      })
     },
     onAssigneeChange: (e, t) => {
      t ? ab((0, L.Yx)({})) : ab((0, L.kB)({})), x.mutate({
       uuid: e.uuid,
       assignee_id: t ? t.id : null
      })
     },
     onTextChange: (e, t) => {
      ab((0, L.f0)({
       Screen: "homeFeed"
      })), x.mutate({
       uuid: e.uuid,
       text: t
      })
     },
     onDelete: (e, t) => {
      ab((0, L.iy)({
       Screen: "homeFeed"
      })), g.mutate({
       uuid: t.uuid
      })
     },
     viewerCanOrder: !1,
     viewerCanCreate: !n,
     createAtTop: !0,
     viewerCanEdit: !0,
     canShowFeedback: !0,
     createNotification: aC,
     logCompiledEvent: ab
    }), !u && !n && 0 === y.length && N.length > 0 && !o && (0, t.jsx)("div", {
     "data-testid": "no-recent-action-items",
     className: "flex-auto flex items-center justify-center text-center text-muted py-4",
     children: "No action items within the last 7 days"
    }), k && !f && (0, t.jsx)("button", {
     "data-testid": o ? "show-less-action-items" : "show-more-action-items",
     className: "flex items-center justify-center gap-1 py-2 px-3 text-sm text-muted hover:text-default cursor-pointer",
     onClick: () => d(e => !e),
     children: o ? (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsx)(tc.f, {}), "Show less"]
     }) : (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsx)(eQ.f, {}), "Show older (", E, " more)"]
     })
    }), (0, t.jsx)("div", {
     className: "h-7",
     ref: v
    }), f && (0, t.jsx)("div", {
     className: "flex justify-center py-3",
     children: (0, t.jsx)(eD.f, {
      size: "xsm",
      "data-testid": "action-items-loading-more",
      "aria-label": a("loading_more")
     })
    }), !u && 0 === _.length && (0, t.jsx)(aT, {})]
   })
  },
  az = () => {
   let e = (0, j.r)("home.personal_action_items"),
    [a, i] = (0, s.useState)(!1),
    r = (0, s.useRef)(null),
    [l, o] = (0, s.useState)(!1),
    d = aN(!1),
    c = d.data?.completed_total_count;
   return (0, s.useEffect)(() => () => {
    r.current && clearTimeout(r.current)
   }, []), (0, t.jsxs)("div", {
    "data-testid": "action-items-container",
    className: "flex flex-col h-full overflow-hidden",
    children: [(0, t.jsx)("div", {
     className: "flex-1 overflow-y-auto otter-scrollbar-color",
     "data-testid": "uncompleted-items-section",
     children: (0, t.jsxs)(af.u, {
      children: [(0, t.jsx)(af.N, {
       children: (0, t.jsx)(aA, {
        onCompletedAction: () => {
         (0, eP.a)((0, t.jsx)(eM.r, {
          description: e("action_item_completed"),
          altText: e("action_item_completed"),
          showCloseIcon: !0
         })), r.current && clearTimeout(r.current), o(!0), r.current = setTimeout(() => {
          o(!1)
         }, 3e3)
        }
       })
      }), (0, t.jsx)(af.V, {
       orientation: "vertical",
       className: "otter-scrollbar-color",
       children: (0, t.jsx)(af.Y, {
        className: "!bg-[var(--otter-scrollbar-thumb-color)] hover:!bg-[var(--otter-scrollbar-thumb-hover-color)] before:min-w-[24px]"
       })
      })]
     })
    }), "number" == typeof c && c > 0 && (0, t.jsxs)("div", {
     className: "flex flex-col border-t border-t-subtle",
     "data-testid": "completed-items-section",
     children: [(0, t.jsx)("div", {
      className: (0, n.P)(l && "personal-action-items-pulse"),
      children: (0, t.jsxs)("button", {
       "data-testid": "toggle-completed-button",
       "aria-expanded": a,
       className: "flex gap-1 items-center cursor-pointer py-3 px-1",
       onClick: () => i(e => !e),
       children: [a ? (0, t.jsx)(eQ.f, {}) : (0, t.jsx)(tQ.f, {}), (0, t.jsx)("div", {
        className: "text-default font-semibold px-1",
        children: e("completed_with_count", {
         count: c
        })
       })]
      })
     }), a && (0, t.jsx)("div", {
      className: "h-96 overflow-y-auto otter-scrollbar-color",
      children: (0, t.jsxs)(af.u, {
       className: "h-full",
       children: [(0, t.jsx)(af.N, {
        className: "h-full",
        children: (0, t.jsx)(aA, {
         completed: !0,
         onCompletedAction: () => {}
        })
       }), (0, t.jsx)(af.V, {
        orientation: "vertical",
        className: "otter-scrollbar-color",
        children: (0, t.jsx)(af.Y, {
         className: "!bg-[var(--otter-scrollbar-thumb-color)] hover:!bg-[var(--otter-scrollbar-thumb-hover-color)] before:min-w-[24px]"
        })
       })]
      })
     })]
    })]
   })
  },
  aP = (0, e_.$)("homepage-sidebar"),
  aO = s.useLayoutEffect;

 function aD() {
  let e = (0, j.r)("home"),
   a = (0, _.useSearchParams)(),
   n = (0, ey.H)(),
   i = (0, ei.a)(),
   r = (0, s.useMemo)(() => i && n.includes(ey.t.CHAT) ? [ey.t.CHAT] : n, [i, n]),
   l = i && 1 === r.length && r[0] === ey.t.CHAT,
   o = (0, ey.X)(),
   d = (0, ey.R)(),
   c = (0, s.useRef)(!1),
   u = (0, ec.i)(),
   {
    expanded: m,
    toggle: f,
    setExpanded: p
   } = (0, ec.V)({
    defaultExpanded: !i
   }),
   h = (0, s.useRef)(!1);
  aO(() => {
   i && !h.current && (h.current = !0, p(!1, {
    source: "init"
   }))
  }, [i, p]);
  let x = (0, b.y)(em.k),
   g = aN(!1),
   v = g.data?.uncompleted_total_count,
   y = (0, s.useMemo)(() => {
    let e = [];
    return r.includes(ey.t.CHAT) && e.push({
     id: ey.t.CHAT,
     icon: es.f,
     label: d(ey.t.CHAT),
     tutorialAction: "sidebar-chat-tab"
    }), i || (e.push({
     id: ey.t.MEETINGS,
     icon: ev.f,
     label: d(ey.t.MEETINGS),
     tutorialAction: "sidebar-meetings-tab"
    }), e.push({
     id: ey.t.ACTION_ITEMS,
     icon: eb.f,
     label: d(ey.t.ACTION_ITEMS)
    })), e
   }, [r, d, i]),
   {
    tabIndex: N,
    setTabIndex: w,
    handleSelectTab: k,
    handleTabIndexChange: E
   } = (0, ec.U)({
    tabsList: r,
    expanded: m,
    onTabChange: e => {
     (0, R.z)((0, L.tO)({
      Right_Tab: e
     }))
    }
   });
  return (0, s.useEffect)(() => {
   if (!c.current) {
    c.current = !0;
    let e = a.get("tab");
    if (e) {
     let t = r.indexOf(e);
     if (t >= 0) return void w(t)
    }
   }
   let e = r.indexOf(o);
   w(e >= 0 ? e : 0)
  }, [r, o, w]), (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(el.f, {
    items: y,
    onSelectItem: k,
    isOverlayMode: u,
    collisionBoundarySelector: '[data-mini-controls-boundary="home-card-rail"]',
    collisionThresholdRatio: 0,
    collisionBoundaryBufferPx: 32
   }), (0, t.jsx)(eo.f, {
    ariaLabel: e("sidebar_aria_label"),
    fullWidth: x,
    cleanFullWidthLeftInset: i ? 0 : void 0,
    isResizable: i,
    children: (0, t.jsxs)("div", {
     className: "flex flex-col h-full",
     children: [!l && (0, t.jsx)(ed.f, {
      tabsTestId: "home-sidebar-tabs",
      expanded: m,
      onToggleAction: f,
      tabIndex: N,
      onTabIndexChange: E,
      tabs: r.map(e => {
       let t = d(e);
       return e === ey.t.ACTION_ITEMS && "number" == typeof v && v > 0 ? `${t} (${v})` : t
      })
     }), (0, t.jsx)(er.a, {
      tabIndex: N,
      className: "flex flex-col flex-1 min-h-0",
      children: r.map(e => (0, t.jsx)("div", {
       className: "h-full overflow-auto otter-scrollbar-color",
       children: (e => {
        switch (e) {
         case ey.t.CHAT:
          return (0, t.jsx)(ej.SectionalErrorBoundary, {
           loggerName: "homepage-chat",
           children: (0, t.jsx)(eu.f, {
            collapseControl: l ? {
             expanded: m,
             onToggleAction: f
            } : void 0
           })
          });
         case ey.t.MEETINGS:
          return (0, t.jsx)(ej.SectionalErrorBoundary, {
           loggerName: "homepage-meetings",
           children: (0, t.jsx)(am, {})
          });
         case ey.t.ACTION_ITEMS:
          return (0, t.jsx)(ej.SectionalErrorBoundary, {
           loggerName: "personal-action-items",
           children: (0, t.jsx)(az, {})
          });
         default:
          return aP.error({
           eventName: "HomepageSidebarError",
           error: Error(`Unexpected home sidebar tab: ${e}`)
          }), null
        }
       })(e)
      }, e))
     })]
    })
   })]
  })
 }
 var aM = e.i(645588),
  aL = e.i(262849),
  aR = e.i(327447),
  aF = e.i(558240),
  aU = e.i(101409),
  aH = e.i(437825),
  a$ = e.i(224977),
  aB = e.i(315634),
  aW = e.i(656612),
  aq = e.i(945632),
  aG = e.i(190673),
  aV = e.i(474889),
  aK = e.i(661077),
  aQ = e.i(548701),
  aY = e.i(484884),
  aZ = e.i(663638);

 function aJ({
  session: e,
  period: a,
  isBound: i,
  isSelected: r,
  onDelete: l,
  onRename: o,
  onSelect: d
 }) {
  let c = (0, j.r)("otter-chat"),
   u = (0, j.r)("unified-canvas.ottieSessions"),
   m = "Express" === (0, aQ.W)(e.thread_uuid) && !i,
   [f, p] = (0, s.useState)(!1),
   [h, x] = (0, s.useState)(!1),
   g = (0, s.useRef)(null);

  function v() {
   let t = g.current?.value.trim();
   t && t !== e.title && o(e, t), p(!1)
  }(0, s.useEffect)(() => {
   f && (g.current?.focus(), g.current?.select())
  }, [f]);
  let b = (0, t.jsxs)("div", {
   "aria-disabled": m || void 0,
   className: (0, n.P)("group flex items-center gap-1 self-stretch rounded-md py-[6px] pl-3 pr-[2px]", m ? "cursor-not-allowed opacity-50" : "hover:cursor-pointer hover:bg-default-hover", r && !m && "bg-default-active"),
   "data-testid": m ? "living-pages-chat-session-blocked" : "living-pages-chat-session",
   onClick: t => {
    !(t.target instanceof Element && t.target.closest('[role="menu"]')) && (f || m || d(e))
   },
   onKeyDown: t => {
    "Enter" !== t.key || f || m || d(e)
   },
   role: "button",
   tabIndex: m ? -1 : 0,
   children: [(0, t.jsxs)("div", {
    className: "flex min-w-0 flex-1 flex-col items-start gap-[2px]",
    children: [f ? (0, t.jsx)("input", {
     className: "w-full border-0 bg-transparent p-0 text-sm font-semibold text-default outline-none",
     "data-testid": "living-pages-chat-session-rename-input",
     defaultValue: e.title,
     onBlur: v,
     onClick: e => e.stopPropagation(),
     onKeyDown: e => {
      e.stopPropagation(), "Enter" === e.key && v(), "Escape" === e.key && p(!1)
     },
     ref: g
    }) : (0, t.jsx)("span", {
     className: (0, n.P)("w-full truncate text-sm font-semibold", m ? "text-muted" : "text-default"),
     children: e.title
    }), i && (0, t.jsx)("span", {
     className: "text-xs font-semibold text-primary",
     "data-testid": "living-pages-chat-session-bound-label",
     children: u("boundToPage")
    }), (0, t.jsx)("span", {
     className: "truncate text-xs font-normal text-muted",
     children: (0, aZ.g)(a, e.last_activity_at)
    })]
   }), (0, t.jsx)(aV.f, {
    className: "hidden shrink-0 self-center text-sm group-hover:inline",
    threadUUID: e.thread_uuid
   }), (0, t.jsxs)(eG.G, {
    children: [(0, t.jsx)(eG.X, {
     asChild: !0,
     children: (0, t.jsx)(eV.f, {
      "aria-label": u("moreOptions"),
      className: "size-7 shrink-0 opacity-0 group-hover:opacity-100 focus:opacity-100",
      "data-testid": "living-pages-chat-session-options",
      onClick: e => e.stopPropagation(),
      shape: "circle",
      size: "sm",
      type: "button",
      variant: "ghost",
      children: (0, t.jsx)(e5.f, {
       size: 20
      })
     })
    }), (0, t.jsx)(eG.t, {
     children: (0, t.jsxs)(eG.L, {
      align: "end",
      className: "z-[1000] w-[180px]",
      onCloseAutoFocus: e => e.preventDefault(),
      children: [(0, t.jsx)(eG.r, {
       appendStart: (0, t.jsx)(aW.f, {
        size: 16
       }),
       "data-testid": "living-pages-chat-session-rename",
       onSelect: e => {
        e.stopPropagation(), window.setTimeout(() => p(!0), 0)
       },
       children: c("sessionActions.rename")
      }), (0, t.jsx)(eG.r, {
       appendStart: (0, t.jsx)(aq.f, {
        className: "text-negative",
        size: 16
       }),
       "data-testid": "living-pages-chat-session-delete",
       onSelect: e => {
        e.stopPropagation(), x(!0)
       },
       children: (0, t.jsx)("span", {
        className: "text-negative",
        children: c("sessionActions.delete")
       })
      })]
     })
    })]
   }), h && (0, t.jsx)(aK.f, {
    onCancel: () => x(!1),
    onConfirm: () => {
     x(!1), l(e)
    }
   })]
  });
  return m ? (0, t.jsx)(O.f, {
   caption: u("workModeRequired"),
   side: "left",
   children: b
  }) : b
 }

 function aX({
  boundThreadUuid: e,
  onSelectSession: a,
  onSelectedSessionDeleted: n
 }) {
  let i = (0, j.r)("otter-chat"),
   r = (0, s.useRef)(null),
   [l, o] = (0, s.useState)(!1),
   d = (0, at.d)(),
   {
    deleteSession: c,
    renameSession: u
   } = (0, aY.f)(),
   {
    data: m,
    fetchNextPage: f,
    hasNextPage: p,
    isFetching: h,
    isFetchingNextPage: x,
    refetch: g
   } = (0, a_.f)({
    queryKey: ["chat-sessions"],
    queryFn: async ({
     pageParam: e
    }) => {
     let t = {
      limit: "100"
     };
     void 0 !== e && (t.last_load_activity_at = e.toString());
     let a = await t7.qB({
      query: t
     });
     if (a.error) throw a.error;
     return a.data
    },
    initialPageParam: void 0,
    getNextPageParam: e => e.sessions.at(-1)?.last_activity_at ?? null,
    refetchOnWindowFocus: !1
   }),
   v = (0, s.useMemo)(() => m?.pages.flatMap(e => e.sessions) ?? [], [m?.pages]),
   b = (0, s.useMemo)(() => (function(e) {
    let t = {
     today: [],
     pastWeek: [],
     older: []
    };
    for (let a of e) {
     let e = (0, aZ.h)(a.last_activity_at);
     "today" === e && t.today.push(a), "past_week" === e && t.pastWeek.push(a), "older" === e && t.older.push(a)
    }
    return t
   })(v), [v]),
   _ = v.find(t => t.thread_uuid === e)?.title,
   y = (0, ae.f)({
    mutationFn: async e => {
     let t = await t7.Ou({
      path: {
       thread_uuid: e.thread_uuid
      }
     });
     if (t.error) throw t.error;
     return e
    },
    onSuccess: a => {
     c(a.thread_uuid), a.thread_uuid === e && n(), (0, eP.w)(), (0, eP.a)((0, t.jsx)(eM.e, {
      description: i("sessionItem.chatDeleted")
     }))
    },
    onError: () => {
     (0, eP.w)(), (0, eP.a)((0, t.jsx)(eM.F, {
      description: i("sessionItem.failedToDelete")
     }))
    }
   }),
   N = (0, ae.f)({
    mutationFn: async ({
     session: e,
     title: t
    }) => {
     if (t.length > 50) throw Error(i("sessionItem.sessionNameMaxLength"));
     let a = await t7.Wu({
      body: {
       thread_uuid: e.thread_uuid,
       title: t
      }
     });
     if (a.error) throw a.error;
     return {
      session: e,
      title: t
     }
    },
    onSuccess: ({
     session: e,
     title: t
    }) => {
     u(e.thread_uuid, t)
    },
    onError: e => {
     (0, eP.w)(), (0, eP.a)((0, t.jsx)(eM.F, {
      description: e.message || i("sessionItem.failedToRename")
     }))
    }
   }),
   w = (0, s.useCallback)(() => {
    d.setQueryData(["chat-sessions"], e => e && {
     ...e,
     pages: e.pages.slice(0, 1),
     pageParams: e.pageParams.slice(0, 1)
    }), g()
   }, [m, d, g]),
   k = (0, s.useCallback)(e => {
    if (r.current?.disconnect(), r.current = null, !e) return;
    let t = new IntersectionObserver(([e]) => {
     e.isIntersecting && p && !x && f()
    }, {
     rootMargin: "50px"
    });
    t.observe(e), r.current = t
   }, [f, p, x]);

  function E(e) {
   o(!1), a(e)
  }

  function C(a, n, i) {
   return 0 === i.length ? null : (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)("div", {
     className: "h-8 w-full py-2 pl-3 pr-[2px] text-xs font-semibold text-muted",
     children: n
    }), i.map(n => (0, t.jsx)(aJ, {
     isBound: n.thread_uuid === e,
     isSelected: n.thread_uuid === e,
     onDelete: e => y.mutate(e),
     onRename: (e, t) => N.mutate({
      session: e,
      title: t
     }),
     onSelect: E,
     period: a,
     session: n
    }, n.thread_uuid))]
   })
  }
  return (0, t.jsxs)(a$.v, {
   onOpenChange: e => {
    o(e), e && !h && w()
   },
   open: l,
   children: [(0, t.jsx)(O.f, {
    caption: i("sessionsDropdown.sessionHistory"),
    side: "bottom",
    children: (0, t.jsx)(a$.J, {
     asChild: !0,
     children: (0, t.jsx)(eO.f, {
      className: "h-8 max-w-[250px] self-center rounded-lg px-2 py-[6px] text-sm font-semibold before:border-0",
      "data-testid": "session-history",
      disabled: h && 0 === v.length,
      iconEnd: (0, t.jsx)(eQ.f, {}),
      size: "md",
      variant: "outlineNeutral",
      children: (0, t.jsx)("span", {
       className: "block min-w-0 truncate",
       children: _ ?? i("sessionsDropdown.newChat")
      })
     })
    })
   }), (0, t.jsx)(a$.H, {
    children: (0, t.jsx)(aG.c, {
     align: "start",
     className: "z-[1000] mt-2 flex h-[500px] w-[300px] flex-col items-start gap-[2px] overflow-y-auto rounded-lg border border-solid border-subtle bg-default p-2 shadow-[0_4px_6px_-2px_rgba(0,13,51,0.05),0_12px_15px_-3px_rgba(0,13,51,0.08)] otter-scrollbar",
     "data-testid": "living-pages-session-group",
     children: v.length > 0 ? (0, t.jsxs)(t.Fragment, {
      children: [C("today", i("sessionsDropdown.today"), b.today), C("past_week", i("sessionsDropdown.pastWeek"), b.pastWeek), C("older", i("sessionsDropdown.older"), b.older), (0, t.jsx)("div", {
       className: "flex w-full items-center justify-center",
       ref: k,
       children: x && (0, t.jsx)(t6.f, {})
      })]
     }) : (0, t.jsxs)("div", {
      className: "flex size-full flex-col items-center justify-center gap-[2px] text-xs font-regular text-subtle",
      children: [(0, t.jsx)(aB.f, {
       size: 20
      }), i("sessionsDropdown.noChatHistoryYet")]
     })
    })
   })]
  })
 }

 function a0() {
  let e = (0, j.r)("otter-chat"),
   a = (0, aM.f)((0, _.usePathname)()),
   n = (0, at.d)(),
   i = (0, aH.f)(),
   r = (0, b.F)(aR.M),
   {
    data: l
   } = (0, e7.f)({
    queryKey: (0, aL.qu)(a ?? ""),
    queryFn: () => (0, aL.dT)(a ?? ""),
    enabled: !!a,
    refetchOnMount: !1
   }),
   o = l?.ottie_chat_uuid?.trim() || null,
   d = l?.title?.trim() || "",
   c = (0, s.useCallback)(e => r(e), [r]),
   u = (0, ae.f)({
    mutationFn: async e => {
     if (!a) throw Error("No living page in the path");
     return (0, aL.vl)({
      pageOtid: a,
      threadUuid: e
     })
    },
    onSuccess: (e, t) => {
     a && n.setQueryData((0, aL.qu)(a), a => a ? {
      ...a,
      ...e,
      ottie_chat_uuid: t || e.ottie_chat_uuid
     } : e)
    }
   });
  async function m() {
   a && await i({
    forceNew: !0,
    pageOtid: a,
    pageTitle: d
   })
  }
  return (0, t.jsx)("div", {
   className: "relative shrink-0 overflow-x-clip bg-default",
   "data-testid": "living-pages-chat-nav",
   children: (0, t.jsxs)("div", {
    className: "flex items-center self-stretch gap-2 px-4 pt-2 pb-1",
    children: [(0, t.jsx)("div", {
     className: "ottie-nav-slot relative flex size-9 shrink-0 items-center justify-center",
     "data-testid": "living-pages-ottie-nav-slot",
     ref: c
    }), (0, t.jsx)(aX, {
     boundThreadUuid: o,
     onSelectSession: function(e) {
      a && "0" !== e.thread_uuid && e.thread_uuid !== o && u.mutate(e.thread_uuid)
     },
     onSelectedSessionDeleted: function() {
      a && u.mutate("")
     }
    }), (0, t.jsx)(O.f, {
     caption: e("sessionsDropdown.newChat"),
     side: "bottom",
     children: (0, t.jsx)(eV.f, {
      "aria-label": e("sessionsDropdown.newChat"),
      className: "ml-auto size-8 shrink-0",
      "data-testid": "living-pages-new-chat",
      disabled: u.isPending || !a,
      onClick: () => {
       m()
      },
      shape: "circle",
      size: "sm",
      type: "button",
      variant: "ghost",
      children: (0, t.jsx)(aU.f, {
       size: 20
      })
     })
    })]
   })
  })
 }
 var a1 = e.i(268056),
  a2 = e.i(616179),
  a4 = e.i(701029),
  a3 = e.i(593180),
  a5 = e.i(704579),
  a8 = e.i(382348),
  a6 = e.i(911662),
  a9 = e.i(747871);
 let a7 = ["today", "last_week", "older"];

 function ne(e) {
  return null == e.created_at || e.created_at <= 0
 }

 function nt(e) {
  return e.revisions.every(ne)
 }

 function na(e, t) {
  let a = function(e) {
    let t = [];
    for (let a = e.length - 1; a >= 0; a -= 1) {
     let n = [...e[a].revisions].sort((e, t) => {
      let a = e.created_at ?? 0,
       n = t.created_at ?? 0;
      return a !== n ? a - n : e.revision_id.localeCompare(t.revision_id)
     });
     t.push(...n)
    }
    return t
   }(e),
   n = a.findIndex(e => e.revision_id === t);
  return n <= 0 ? null : a[n - 1]?.revision_id ?? null
 }

 function nn(e, t) {
  let a = [...t.revisions].sort((e, t) => {
   let a = e.created_at ?? 0,
    n = t.created_at ?? 0;
   return a !== n ? a - n : e.revision_id.localeCompare(t.revision_id)
  })[0];
  return a ? na(e, a.revision_id) : null
 }

 function ni(e) {
  return "agent" === e || "autosync" === e
 }
 let nr = "/images/ottie-version-avatar.svg";

 function ns(e) {
  if (null != e.user_id) return !1;
  let t = e.name?.trim().toLowerCase() ?? "";
  return "" === t || "otter" === t || "ottie" === t
 }

 function nl(e, t) {
  return null != e.user_id && e.user_id > 0 || null == t || t <= 0 ? e : {
   ...e,
   user_id: t
  }
 }

 function no(e, t) {
  if (!t) return null;
  if (e === t.owner_user_id && t.owner) return {
   avatar_url: t.owner.avatar_url ?? null,
   name: t.owner.name || "Page owner",
   user_id: e
  };
  let a = t.share?.people?.find(t => t.user_id === e);
  return a ? {
   avatar_url: a.avatar_url,
   name: a.name || a.email,
   user_id: e
  } : null
 }

 function nd(e, t, a) {
  let n = new Set,
   i = [];
  for (let r of e) {
   if (null == r || r <= 0 || n.has(r)) continue;
   n.add(r);
   let e = t?.[String(r)] ?? no(r, a) ?? {
    avatar_url: null,
    name: "?",
    user_id: r
   };
   i.push(nl(e, r))
  }
  return i
 }

 function nc(e) {
  return e.revisions.reduce((e, t) => Math.max(e, t.created_at ?? 0), e.ended_at ?? 0) || e.ended_at || e.started_at || 0
 }

 function nu(e) {
  return [...e.revisions].sort((e, t) => (t.created_at ?? 0) - (e.created_at ?? 0))
 }

 function nm({
  pageOtid: e
 }) {
  let a = (0, j.r)("unified-canvas.version_history"),
   n = (0, tM.f)(),
   i = (0, a3.f)(),
   r = (0, at.d)(),
   l = 1 === (0, b.y)(aR.t),
   [o, d] = (0, b.q)(aR.r),
   [c, u] = (0, s.useState)(() => new Set),
   [m, f] = (0, s.useState)(!1),
   p = (0, s.useRef)(0),
   {
    data: h
   } = (0, e7.f)({
    queryKey: (0, aL.qu)(e),
    queryFn: () => (0, aL.dT)(e),
    enabled: !!e,
    refetchOnMount: !1
   }),
   {
    data: x,
    isError: g,
    isFetching: v,
    isPending: _,
    refetch: y
   } = (0, e7.f)({
    queryKey: (0, aL.G$)(e),
    queryFn: () => (0, aL.Iw)(e),
    enabled: !!e && l,
    refetchOnMount: "always"
   });
  (0, s.useEffect)(() => {
   e && l && r.invalidateQueries({
    queryKey: (0, aL.G$)(e)
   })
  }, [l, e, h?.version, r]);
  let N = (0, s.useMemo)(() => Object.values(x?.authors ?? {}), [x?.authors]),
   {
    modernGroups: w,
    legacyGroups: k,
    hasLegacy: E
   } = (0, s.useMemo)(() => {
    let e = x?.groups ?? [],
     t = [],
     a = [];
    for (let n of e) nt(n) ? a.push(n) : t.push(n);
    return {
     modernGroups: t,
     legacyGroups: a,
     hasLegacy: a.length > 0
    }
   }, [x?.groups]),
   C = m ? [...w, ...k] : w,
   S = (0, s.useMemo)(() => {
    if (!C.length) return [];
    let e = new Map;
    for (let t of a7) e.set(t, []);
    for (let t of (e.set("legacy", []), [...C].sort((e, t) => nc(t) - nc(e)))) {
     if (nt(t)) {
      e.get("legacy")?.push(t);
      continue
     }
     let a = function(e) {
      let t = (0, a6.f)(e);
      return (0, a2.f)(t) ? "today" : t >= (0, a9.f)(new Date, 7) ? "last_week" : "older"
     }(nc(t));
     e.get(a)?.push(t)
    }
    let t = a7.map(t => ({
      key: t,
      groups: e.get(t) ?? []
     })).filter(e => e.groups.length > 0),
     a = e.get("legacy") ?? [];
    return a.length ? [...t, {
     key: "legacy",
     groups: a
    }] : t
   }, [C]);
  async function I({
   revision: t,
   previousId: i,
   group: s,
   selection: l
  }) {
   let o = ++p.current,
    c = t.revision_id === x?.current_revision_id,
    [u, m] = await Promise.all([c && h?.spans ? Promise.resolve({
     revision_id: t.revision_id,
     title: h.title || t.title,
     spans: h.spans,
     created_at: t.created_at,
     author_user_id: t.author_user_id,
     author: t.author,
     source: t.source,
     icon: t.icon,
     page_otid: e
    }) : r.fetchQuery({
     queryKey: (0, aL.TN)(e, t.revision_id),
     queryFn: () => (0, aL.w3)({
      pageOtid: e,
      revisionId: t.revision_id
     })
    }), i ? r.fetchQuery({
     queryKey: (0, aL.TN)(e, i),
     queryFn: () => (0, aL.w3)({
      pageOtid: e,
      revisionId: i
     })
    }) : Promise.resolve(null)]),
    f = m ? (0, a8.C)(m.spans ?? [], u.spans ?? []) : {
     spans: u.spans ?? [],
     marks: new Map
    },
    g = ne(t) ? a("legacy_version_label") : n(new Date((t.created_at ?? 0) * 1e3)),
    v = new Map;
   if ("group" === l) {
    let i = [...nu(s)].sort((e, t) => {
     let a = e.created_at ?? 0,
      n = t.created_at ?? 0;
     return a !== n ? a - n : e.revision_id.localeCompare(t.revision_id)
    });
    if (i.length > 1) {
     let s = await Promise.all(i.map(a => a.revision_id === t.revision_id ? Promise.resolve(u) : a.revision_id === x?.current_revision_id && h?.spans ? Promise.resolve({
      revision_id: a.revision_id,
      spans: h.spans,
      created_at: a.created_at
     }) : r.fetchQuery({
      queryKey: (0, aL.TN)(e, a.revision_id),
      queryFn: () => (0, aL.w3)({
       pageOtid: e,
       revisionId: a.revision_id
      })
     })));
     v = (0, a8.T)({
      baselineSpans: m?.spans ?? [],
      steps: i.map((e, t) => ({
       label: ne(e) ? a("legacy_version_label") : n(new Date((e.created_at ?? 0) * 1e3)),
       spans: s[t]?.spans ?? []
      }))
     })
    }
   }
   let b = L(s, t),
    _ = b.find(e => ns(e)),
    j = b.map(e => {
     let t = e.name?.trim() || a("authors_unknown");
     return {
      avatarUrl: ns(e) ? nr : e.avatar_url ?? null,
      color: (0, a5.l)(e, h, N),
      name: t,
      userId: e.user_id ?? null
     }
    });
   o === p.current && d({
    pageOtid: e,
    revisionId: t.revision_id,
    spans: f.spans,
    title: u.title,
    diffBySpanId: f.marks,
    authors: j,
    editedAtLabel: g,
    editedAtBySpanId: v,
    accentColor: (0, a5.g)(b, h, N),
    secondaryAccentColor: _ ? (0, a5.l)(_, h, N) : null,
    isCurrentTip: c,
    selection: l
   })
  }
  let T = v || _;
  async function A(e) {
   let t = nu(e)[0];
   if (!t || !x || T) return;
   let a = nn(x.groups, e);
   await I({
    revision: t,
    previousId: a,
    group: e,
    selection: "group"
   })
  }
  async function z(e, t) {
   if (!x || T) return;
   let a = na(x.groups, e.revision_id);
   await I({
    revision: e,
    previousId: a,
    group: t,
    selection: "revision"
   })
  }
  async function P() {
   if (!x) return;
   let e = x.current_revision_id;
   for (let t of x.groups) {
    let a = nu(t),
     n = a[0];
    if (!n) continue;
    if (n.revision_id === e) {
     let e = nn(x.groups, t);
     await I({
      revision: n,
      previousId: e,
      group: t,
      selection: "group"
     });
     return
    }
    let i = a.find(t => t.revision_id === e);
    if (i) {
     u(e => {
      let a = new Set(e);
      return a.add(t.group_id), a
     });
     let e = na(x.groups, i.revision_id);
     await I({
      revision: i,
      previousId: e,
      group: t,
      selection: "revision"
     });
     return
    }
   }
  }
  let O = (0, s.useRef)(!1);

  function D(e) {
   if (ne(e)) return a("legacy_version_label");
   let t = new Date(1e3 * (e.created_at ?? 0)),
    r = n(t);
   return (0, a2.f)(t) ? a("timestamp_today", {
    time: r
   }) : (0, a4.f)(t) ? a("timestamp_yesterday", {
    time: r
   }) : a("timestamp_date", {
    date: i(t),
    time: r
   })
  }(0, s.useEffect)(() => {
   if (!l) {
    O.current = !1;
    return
   }
   if (!x) return;
   let t = O.current && !v;
   if (O.current = v, v) return;
   let a = o?.pageOtid !== e;
   (t || a) && (o?.pageOtid === e && o.revisionId === x.current_revision_id && o.isCurrentTip || P())
  }, [v, l, e, o?.isCurrentTip, o?.pageOtid, o?.revisionId, x]);
  let M = {
   avatar_url: nr,
   name: a("author_otter")
  };

  function L(e, t) {
   var n;
   let i, r;
   if (t && ni(t.source)) {
    let e = null != t.author ? [nl(t.author, t.author_user_id)] : [],
     n = e.length > 0 && e[0]?.user_id != null ? e : nd([t.author_user_id], x?.authors, h);
    return !n.length && h?.owner && (n = [{
     avatar_url: h.owner.avatar_url ?? null,
     name: h.owner.name || a("authors_unknown"),
     user_id: h.owner_user_id
    }]), n.length ? [...n, M] : [M]
   }
   if (t) {
    let e = null != t.author ? [nl(t.author, t.author_user_id)] : nd([t.author_user_id], x?.authors, h);
    if (e.length) return e
   }
   let s = (n = x?.authors, (r = (r = (i = (e.authors ?? []).filter(e => null != e.user_id)).length > 0 ? i.map((t, a) => nl(t, t.user_id ?? e.author_user_ids?.[a] ?? e.author_user_id)) : null != e.author ? [nl(e.author, e.author_user_id)] : nd([e.author_user_id, ...e.author_user_ids ?? []], n, h)).map(e => null == e.user_id || e.name && "?" !== e.name ? e : no(e.user_id, h) ?? e), ni(e.source) && M) ? r.length ? [...r, M] : [M] : r.length ? r : e.authors?.length ? e.authors.map((t, a) => nl(t, t.user_id ?? e.author_user_ids?.[a] ?? e.author_user_id)) : e.author ? [nl(e.author, e.author_user_id)] : []);
   return ni(e.source) && 1 === s.length && s[0]?.user_id == null && h?.owner ? [{
    avatar_url: h.owner.avatar_url ?? null,
    name: h.owner.name || a("authors_unknown"),
    user_id: h.owner_user_id
   }, M] : s.map(e => ns(e) ? {
    ...e,
    avatar_url: nr,
    name: e.name || M.name
   } : e)
  }
  return _ ? (0, t.jsx)(nf, {
   ariaLabel: a("loading_aria_label"),
   label: a("loading")
  }) : g ? (0, t.jsxs)("div", {
   className: "flex flex-col items-start gap-3 px-4 py-6",
   "data-testid": "living-page-version-history-error",
   children: [(0, t.jsx)("p", {
    className: "text-sm text-negative",
    children: a("load_error")
   }), (0, t.jsx)(eO.f, {
    "data-testid": "living-page-version-history-retry",
    onClick: () => void y(),
    size: "sm",
    variant: "outlineNeutral",
    children: a("retry")
   })]
  }) : x?.groups.length ? C.length || !E || m ? (0, t.jsxs)("div", {
   className: "flex min-h-0 flex-1 flex-col",
   "data-testid": "living-page-version-history",
   children: [v && !_ ? (0, t.jsxs)("div", {
    className: "flex items-center gap-2 border-b border-subtle px-4 py-2",
    "data-testid": "living-page-version-history-refreshing",
    children: [(0, t.jsx)(eD.f, {
     "data-testid": null,
     size: "xxsm"
    }), (0, t.jsx)("span", {
     className: "text-xs text-muted",
     children: a("refreshing")
    })]
   }) : null, (0, t.jsxs)("div", {
    className: "min-h-0 flex-1 overflow-y-auto otter-scrollbar-color",
    children: [m ? (0, t.jsx)("p", {
     className: "px-4 pt-3 text-xs text-muted",
     "data-testid": "living-page-version-legacy-note",
     children: a("legacy_incomplete_note")
    }) : null, S.map(n => {
     var i;
     return (0, t.jsxs)("section", {
      className: "px-2 pb-2",
      children: [(0, t.jsx)("h3", {
       className: "px-2 py-2 text-xs font-semibold text-muted",
       children: "legacy" === (i = n.key) ? a("legacy_section") : ({
        today: a("today"),
        last_week: a("last_week"),
        older: a("older")
       })[i]
      }), (0, t.jsx)("ul", {
       className: "flex flex-col gap-1",
       children: n.groups.map(n => {
        let i = nu(n),
         r = i[0];
        if (!r) return null;
        let s = c.has(n.group_id),
         l = i.length > 1,
         d = L(n),
         m = o?.pageOtid === e && "group" === o.selection && o.revisionId === r.revision_id;
        return (0, t.jsxs)("li", {
         children: [(0, t.jsx)(nh, {
          aiLabel: a("ai_tag"),
          authors: d,
          authorsUnknownLabel: a("authors_unknown"),
          collapseLabel: a("collapse_revisions"),
          currentLabel: a("current_version"),
          disabled: T,
          expandLabel: a("expand_revisions"),
          isAiEdit: ni(n.source ?? r.source),
          isCurrent: r.revision_id === x.current_revision_id,
          isExpanded: s,
          isSelected: m,
          onSelect: () => void A(n),
          onToggleExpand: l && !T ? () => {
           var e;
           return e = n.group_id, void u(t => {
            let a = new Set(t);
            return a.has(e) ? a.delete(e) : a.add(e), a
           })
          } : void 0,
          page: h,
          showChevron: l,
          timestamp: D(r),
          versionAuthorFaces: N
         }), s ? (0, t.jsx)("div", {
          className: "ml-10 border-l border-subtle pl-[9px]",
          "data-testid": "living-page-version-nested-list",
          children: i.map(i => (0, t.jsx)(nh, {
           aiLabel: a("ai_tag"),
           authors: L(n, i),
           authorsUnknownLabel: a("authors_unknown"),
           collapseLabel: a("collapse_revisions"),
           currentLabel: a("current_version"),
           disabled: T,
           expandLabel: a("expand_revisions"),
           isAiEdit: ni(i.source),
           isCurrent: i.revision_id === x.current_revision_id,
           isSelected: o?.pageOtid === e && "revision" === o.selection && o.revisionId === i.revision_id,
           nested: !0,
           onSelect: () => void z(i, n),
           page: h,
           timestamp: D(i),
           versionAuthorFaces: N
          }, i.revision_id))
         }) : null]
        }, n.group_id)
       })
      })]
     }, n.key)
    })]
   }), (0, t.jsx)(np, {
    hasLegacy: E,
    hideLabel: a("hide_legacy"),
    hint: a("legacy_hidden_hint"),
    incompleteNote: a("legacy_incomplete_note"),
    label: a("legacy_hidden"),
    onToggle: () => f(e => !e),
    showLabel: a("show_legacy"),
    showLegacy: m
   })]
  }) : (0, t.jsxs)("div", {
   className: "flex min-h-0 flex-1 flex-col",
   "data-testid": "living-page-version-history",
   children: [(0, t.jsx)("p", {
    className: "px-4 py-6 text-sm text-muted",
    children: a("empty")
   }), (0, t.jsx)(np, {
    hasLegacy: E,
    hideLabel: a("hide_legacy"),
    hint: a("legacy_hidden_hint"),
    incompleteNote: a("legacy_incomplete_note"),
    label: a("legacy_hidden"),
    onToggle: () => f(e => !e),
    showLabel: a("show_legacy"),
    showLegacy: m
   })]
  }) : (0, t.jsx)("p", {
   className: "px-4 py-6 text-sm text-muted",
   "data-testid": "living-page-version-history-empty",
   children: a("empty")
  })
 }

 function nf({
  ariaLabel: e,
  label: a
 }) {
  return (0, t.jsxs)("div", {
   "aria-busy": !0,
   "aria-label": e,
   className: "flex min-h-0 flex-1 flex-col gap-4 px-4 py-6",
   "data-testid": "living-page-version-history-loading",
   role: "status",
   children: [(0, t.jsxs)("div", {
    className: "flex items-center gap-2",
    children: [(0, t.jsx)(eD.f, {
     "data-testid": null,
     size: "sm"
    }), (0, t.jsx)("span", {
     className: "text-sm text-muted",
     children: a
    })]
   }), (0, t.jsx)("div", {
    className: "animate-pulse space-y-3",
    children: [1, 2, 3, 4].map(e => (0, t.jsxs)("div", {
     className: "space-y-2 rounded-xl px-2 py-2",
     children: [(0, t.jsx)(ap.l, {
      className: "h-4 w-20"
     }), (0, t.jsx)(ap.l, {
      className: "h-3 w-4/5"
     }), (0, t.jsxs)("div", {
      className: "flex items-center gap-2 pt-1",
      children: [(0, t.jsx)(ap.l, {
       className: "size-5 rounded-full"
      }), (0, t.jsx)(ap.l, {
       className: "h-3 w-28"
      })]
     })]
    }, e))
   })]
  })
 }

 function np({
  hasLegacy: e,
  hideLabel: a,
  hint: n,
  incompleteNote: i,
  label: r,
  onToggle: s,
  showLabel: l,
  showLegacy: o
 }) {
  return e ? (0, t.jsxs)("div", {
   className: "shrink-0 border-t border-subtle px-4 py-3",
   "data-testid": "living-page-version-legacy-banner",
   children: [o ? (0, t.jsx)("p", {
    className: "text-xs text-muted",
    children: i
   }) : (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)("p", {
     className: "text-xs font-medium text-palette-gray-950",
     children: r
    }), (0, t.jsx)("p", {
     className: "mt-0.5 text-xs text-muted",
     children: n
    })]
   }), (0, t.jsx)(eO.f, {
    className: "mt-2",
    "data-testid": "living-page-version-legacy-toggle",
    onClick: s,
    size: "sm",
    variant: "outlineNeutral",
    children: o ? a : l
   })]
  }) : null
 }

 function nh({
  aiLabel: e = "AI",
  authors: a,
  authorsUnknownLabel: i,
  className: r,
  collapseLabel: s,
  currentLabel: l,
  disabled: o = !1,
  expandLabel: d,
  isAiEdit: c,
  isCurrent: u,
  isExpanded: m,
  isSelected: f,
  nested: p,
  onSelect: h,
  onToggleExpand: x,
  page: g,
  showChevron: v,
  timestamp: b,
  versionAuthorFaces: _ = []
 }) {
  let j = a.map(e => e.name).filter(Boolean).join(", ") || i;
  return (0, t.jsxs)("div", {
   className: (0, n.P)("flex items-start gap-1 rounded-xl px-2 py-2 transition-colors", f ? "bg-palette-gray-100" : !o && "hover:bg-default-hover", o && "pointer-events-none opacity-60", r),
   "data-testid": `living-page-version-row-${p?"nested":"group"}`,
   children: [v ? (0, t.jsx)(eV.f, {
    "aria-expanded": m,
    "aria-label": m ? s : d,
    className: "mt-0.5 shrink-0",
    "data-testid": "living-page-version-expand",
    disabled: o || !x,
    onClick: x,
    shape: "square",
    size: "sm",
    type: "button",
    variant: "ghost",
    children: (0, t.jsx)(tQ.f, {
     className: (0, n.P)("transition-transform", m && "rotate-90"),
     size: 16
    })
   }) : p ? null : (0, t.jsx)("span", {
    className: "w-7 shrink-0"
   }), (0, t.jsxs)("button", {
    className: "min-w-0 flex-1 text-left",
    "data-testid": "living-page-version-select",
    disabled: o,
    onClick: h,
    type: "button",
    children: [(0, t.jsxs)("div", {
     className: "flex flex-wrap items-center gap-x-2 gap-y-1",
     children: [(0, t.jsx)("span", {
      className: "text-sm font-semibold text-palette-gray-950",
      children: b
     }), c ? (0, t.jsx)(a1.G, {
      className: "shrink-0",
      color: "blue",
      "data-testid": "living-page-version-ai-label",
      shape: "subtle",
      size: "sm",
      children: e
     }) : null, u && (0, t.jsx)(a1.G, {
      className: "shrink-0",
      color: "gray",
      "data-testid": "living-page-version-current-label",
      shape: "subtle",
      size: "sm",
      children: l
     })]
    }), (0, t.jsxs)("div", {
     className: "mt-1 flex items-center gap-2",
     children: [(0, t.jsx)(nx, {
      authors: a,
      page: g,
      versionAuthorFaces: _
     }), (0, t.jsx)("span", {
      className: "truncate text-xs text-muted",
      children: j
     })]
    })]
   })]
  })
 }

 function nx({
  authors: e,
  page: a,
  versionAuthorFaces: i = []
 }) {
  let r = e.slice(0, 3);
  return r.length ? (0, t.jsx)("div", {
   className: "group/vh-avatars flex items-center",
   "data-testid": "living-page-version-author-dots",
   children: r.map((e, s) => {
    let l = e.name || "?",
     o = (0, a5.l)(e, a, i);
    return (0, t.jsx)(tR.E, {
     className: (0, n.P)("transition-[margin] duration-200 ease-out motion-reduce:transition-none", s > 0 && "-ml-1.5 group-hover/vh-avatars:ml-0.5"),
     color: (0, a5.m)(l),
     imageUrl: ns(e) ? nr : e.avatar_url,
     name: l,
     ringInset: !0,
     size: "xxxs",
     style: {
      "--avatar-ring-color": o,
      zIndex: r.length - s
     }
    }, `${e.user_id??e.name}-${s}`)
   })
  }) : (0, t.jsx)(tR.E, {
   name: "?",
   size: "xxxs"
  })
 }

 function ng() {
  let e = (0, j.r)("unified-canvas"),
   a = (0, j.r)("conversation.sidebar_tabs"),
   n = (0, aM.f)((0, _.usePathname)()),
   {
    data: i
   } = (0, e7.f)({
    queryKey: (0, aL.qu)(n ?? ""),
    queryFn: () => (0, aL.dT)(n ?? ""),
    enabled: !!n
   }),
   r = !!(i && (0, aL.Sk)(i.access)),
   {
    isDismissed: l,
    isPreferenceLoaded: o,
    setIsDismissed: d
   } = (0, aF.C)(),
   c = (0, b.F)(aR.q),
   [m, f] = (0, b.q)(aR.t),
   h = (0, b.F)(aR.r),
   {
    expanded: x,
    setExpanded: g
   } = (0, ec.V)({}),
   v = (0, ec.i)(),
   y = (0, s.useRef)(null);
  (0, s.useEffect)(() => {
   f(0), h(null)
  }, [n, f, h]), (0, s.useEffect)(() => {
   r || 0 === m || (f(0), h(null))
  }, [r, f, h, m]), (0, s.useEffect)(() => {
   if (!n || !o) return;
   let e = y.current;
   if (e?.pageOtid === n && e.dismissed === l) return;
   let t = e?.pageOtid !== n;
   y.current = {
    pageOtid: n,
    dismissed: l
   }, t && v && !l || g(!l, {
    source: "user"
   })
  }, [l, v, o, n, g]), (0, s.useEffect)(() => {
   0 !== m && c(null)
  }, [c, m]);
  let N = (0, s.useCallback)(e => {
   0 === m && c(e)
  }, [c, m]);
  return (0, t.jsx)(u.m, {
   fallback: null,
   onError: (0, p.f)({
    loggerName: "living-pages-sidebar",
    eventName: "LivingPagesSidebarError",
    section: "LivingPagesSidebar"
   }),
   children: (0, t.jsx)(eo.f, {
    isResizable: !0,
    minWidth: aF.N,
    initialWidth: aF.N,
    ariaLabel: e("living_page_sidebar_aria_label"),
    className: "z-20",
    children: (0, t.jsxs)("div", {
     className: "flex h-full min-h-0 min-w-0 flex-col",
     children: [(0, t.jsx)(ed.f, {
      tabsTestId: "living-pages-sidebar-tabs",
      expanded: x,
      onToggleAction: function() {
       let e = !l;
       d(e), g(!e, {
        source: "user"
       })
      },
      tabIndex: m,
      onTabIndexChange: function(e) {
       1 !== e && h(null), f(e)
      },
      tabs: r ? [a("ai_chat"), a("version_history")] : [a("ai_chat")]
     }), (0, t.jsxs)(er.a, {
      className: "flex min-h-0 min-w-0 flex-1 flex-col",
      tabIndex: m,
      children: [(0, t.jsxs)("div", {
       className: "flex min-h-0 min-w-0 flex-1 flex-col",
       children: [(0, t.jsx)(a0, {}), (0, t.jsx)(ej.SectionalErrorBoundary, {
        loggerName: "living-pages-sidebar-ottie",
        children: (0, t.jsx)("div", {
         className: "flex min-h-0 min-w-0 flex-1 flex-col",
         "data-testid": "living-pages-sidebar-panel",
         ref: N
        })
       })]
      }), n && r ? (0, t.jsx)(ej.SectionalErrorBoundary, {
       loggerName: "living-pages-sidebar-version-history",
       children: (0, t.jsx)(nm, {
        pageOtid: n
       })
      }) : null]
     })]
    })
   })
  })
 }
 var nv = e.i(932753);
 e.i(167058);
 var nb = e.i(228127),
  n_ = e.i(32973),
  nj = e.i(16173),
  ny = e.i(28612),
  nN = e.i(344571),
  nw = e.i(185710),
  nk = e.i(669158),
  nE = e.i(907056),
  nC = e.i(538627),
  nS = e.i(25483),
  nI = e.i(988518);
 let nT = {
  [nk.o.AI_CHAT]: es.f,
  [nk.o.OUTLINE]: ny.f,
  [nk.o.COMMENTS]: n_.f,
  [nk.o.COACH]: nj.f
 };

 function nA({
  otid: e
 }) {
  let a = (0, j.r)("conversation"),
   n = (0, ec.i)(),
   {
    expanded: i,
    toggle: r
   } = (0, ec.V)({}),
   l = function(e) {
    let t = (0, ew.g)("sales_coach_experiment", "enabled"),
     {
      data: a
     } = (0, ay.f)(),
     {
      data: n
     } = (0, C.t)(e, ["block_transcript_display", "block_transcript_display_data_retention", "speech_outline", "speech_outline_status"]),
     {
      workspace: i,
      isLoading: r
     } = (0, nC.f)(),
     {
      data: l,
      isLoading: o
     } = (0, e7.f)((0, ta.f)()),
     d = l?.workspace?.effective_settings;
    return (0, s.useMemo)(() => {
     if (!n || !a) return [];
     let e = a.allow_speech_outline || "success" === n.speech_outline_status || (n.speech_outline?.length ?? 0) > 0,
      s = !(0, nS.I)({
       speech: n,
       workspace: i,
       effectiveSettings: d,
       isWorkspaceLoading: r,
       isEffectiveSettingsLoading: o
      });
     return [...a.allow_ai_features ? [nk.o.AI_CHAT] : [], ...e ? [nk.o.OUTLINE] : [], ...s ? [nk.o.COMMENTS] : [], ...t ? [nk.o.COACH] : []]
    }, [t, a, n, i, d, r, o])
   }(e),
   {
    tab: o,
    setParam: d
   } = (0, nw.$)({
    tab: l
   }),
   c = (0, nk.Q)(),
   [m, f] = (0, b.q)(em.k),
   h = (0, s.useRef)(null),
   x = (0, s.useMemo)(() => l.map(e => ({
    id: e,
    icon: nT[e],
    label: c(e)
   })), [l, c]),
   {
    tabIndex: g,
    setTabIndex: v,
    handleSelectTab: _,
    handleTabIndexChange: y
   } = (0, ec.U)({
    tabsList: l,
    expanded: i,
    onTabChange: e => {
     h.current = e, d(nw.B.TAB, e)
    }
   });
  (0, s.useEffect)(() => {
   if (0 === l.length) return;
   let e = h.current;
   if (e)
    if (l.includes(e)) {
     if (o !== e) return;
     h.current = null
    } else h.current = null;
   if (o && l.includes(o)) return void v(l.indexOf(o));
   let t = l.includes(nk.o.AI_CHAT) ? nk.o.AI_CHAT : l[0] ?? null;
   t && (v(l.indexOf(t)), d(nw.B.TAB, t))
  }, [o, l, d, v]);
  let N = l.map(a => {
   let n = (a => {
    switch (a) {
     case nk.o.AI_CHAT:
      return (0, t.jsx)(ej.SectionalErrorBoundary, {
       loggerName: "recording-sidebar-ai-chat",
       children: (0, t.jsx)(eu.f, {
        otid: e
       })
      });
     case nk.o.OUTLINE:
      return (0, t.jsx)(ej.SectionalErrorBoundary, {
       loggerName: "recording-sidebar-outline",
       children: (0, t.jsx)(nI.f, {
        otid: e
       })
      });
     case nk.o.COMMENTS:
      return (0, t.jsx)(ej.SectionalErrorBoundary, {
       loggerName: "recording-sidebar-comments",
       children: (0, t.jsx)(nN.f, {
        otid: e
       })
      });
     case nk.o.COACH:
      return (0, t.jsx)(ej.SectionalErrorBoundary, {
       loggerName: "recording-sidebar-coach",
       children: (0, t.jsx)(nE.f, {
        otid: e
       })
      });
     default:
      return null
    }
   })(a);
   return n && (0, s.isValidElement)(n) ? (0, s.cloneElement)(n, {
    key: a
   }) : n
  });
  return (0, s.useEffect)(() => {
   f(!1)
  }, [g, f]), (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(u.m, {
    fallback: null,
    onError: (0, p.f)({
     loggerName: "recording-sidebar",
     eventName: "RecordingSidebarError",
     section: "MiniControls"
    }),
    children: (0, t.jsx)(el.f, {
     items: x,
     onSelectItem: _,
     testIdPrefix: "recording-mini-controls",
     isOverlayMode: n,
     collisionBoundarySelector: '[data-mini-controls-boundary="recording-content"]',
     collisionThresholdRatio: .5,
     collisionBoundaryBufferPx: 16,
     scrollContainerId: "recording-scroll-container"
    })
   }), (0, t.jsx)(eo.f, {
    isResizable: !0,
    ariaLabel: a("sidebar_aria_label"),
    fullWidth: m,
    className: "z-20",
    children: (0, t.jsx)("div", {
     className: "flex min-h-0 min-w-0 flex-col h-full",
     children: (0, t.jsxs)("div", {
      className: "flex min-h-0 min-w-0 flex-1 flex-col",
      children: [(0, t.jsx)(ed.f, {
       tabsTestId: "recording-sidebar-tabs",
       expanded: i,
       onToggleAction: r,
       tabIndex: g,
       onTabIndexChange: y,
       tabs: l.map(e => c(e))
      }), (0, t.jsx)(er.a, {
       "data-testid": "recording-sidebar-tab-content",
       tabIndex: g,
       className: "flex min-h-0 min-w-0 flex-1 flex-col",
       children: N
      })]
     })
    })
   })]
  })
 }

 function nz() {
  let e = (0, b.y)(nb.Y);
  return e ? (0, t.jsx)(nA, {
   otid: e
  }) : null
 }
 var nP = e.i(427907);
 let nO = new Set(["new", "starter", "suggestions"]);

 function nD() {
  let e, a, n, i;
  e = (0, _.usePathname)(), a = (0, b.F)(em.k), n = (0, ec.e)(), i = (0, b.y)((0, nv.B)(n, !0)), (0, s.useEffect)(() => {
   !1 === i && a(!1)
  }, [i, a, e]);
  let r = (0, _.usePathname)(),
   l = r.split("/").filter(Boolean)[0] ?? "",
   o = (0, s.useMemo)(() => new Set([y.H.HOME, y.H.MY_CONVERSATION, y.H.ALL_CONVERSATION, y.H.SHARED_CONVERSATION, y.H.DELETED_CONVERSATION, y.H.FOLDER]), []),
   d = l === y.H.RECORDING.replace("/", ""),
   c = [y.H.CONVERSATION_PAGE, y.H.MEETING_URL].map(e => e.replace("/", "")).includes(l),
   u = (0, nP.y)(r),
   m = r.startsWith("/view/"),
   f = o.has(l),
   p = function(e) {
    let t = e.split("/").filter(Boolean);
    if (t[0] !== y.H.PAGES) return !1;
    let a = t[1];
    return !!a && !nO.has(a)
   }(r);
  return d ? (0, t.jsx)(nz, {}) : c ? (0, t.jsx)(eg.t, {}) : p ? (0, t.jsx)(ng, {}) : u || m ? (0, t.jsx)(ex, {}) : f ? (0, t.jsx)(aD, {}) : null
 }
 e.s(["MainContentWrapper", 0, function({
  isDesktop: e,
  cleanUiEnabled: d = !1,
  children: c
 }) {
  let u = (0, r.I)(e),
   m = (0, s.useRef)(null),
   f = (0, s.useRef)(null),
   p = d && !e,
   h = (0, t.jsxs)("div", {
    ref: m,
    className: (0, n.P)("flex flex-1 min-h-0 min-w-0", e && "relative", d && "bg-clean-secondary text-clean-foreground"),
    children: [(0, t.jsxs)("div", {
     className: (0, n.P)("flex flex-col flex-1 min-w-0 bg-default", d && "isolate my-1 mr-1 max-sm:ml-1 rounded-lg border border-clean-border bg-clean-background overflow-hidden shadow-[0_2px_8px_-4px_rgba(0,13,51,0.10)] [--speech-title-background:transparent] [--conversation-tabs-background:var(--clean-background)] [--action-item-background:var(--clean-background)] dark:[--action-item-self-background:var(--palette-yellow-400)]", d && "[&_#conversation-detail-tabs_[role=tab]:hover>div]:bg-clean-interaction-hover", u && "mx-2 mb-2"),
     children: [(0, t.jsx)(a.ClientOnly, {
      children: (0, t.jsx)(en, {
       isDesktop: e,
       cleanUiEnabled: d
      })
     }), (0, t.jsx)("div", {
      ref: f,
      className: "flex flex-1 min-h-0 relative",
      children: c
     })]
    }), (0, t.jsx)(a.ClientOnly, {
     children: (0, t.jsx)(ei.l, {
      value: d,
      children: d && !e ? (0, t.jsx)(g.Z, {
       layoutRef: m,
       contentRef: f,
       fallback: (0, t.jsx)(nD, {})
      }) : (0, t.jsx)(nD, {})
     })
    })]
   });
  return (0, t.jsx)(o.A.Provider, {
   value: d,
   children: (0, t.jsxs)(i.DesktopContentWrapper, {
    isDesktop: e,
    banner: e && u ? (0, t.jsx)(a.ClientOnly, {
     children: (0, t.jsx)(l.BannerContainer, {})
    }) : void 0,
    children: [e && !u && (0, t.jsx)(a.ClientOnly, {
     children: d ? (0, t.jsx)(x, {}) : (0, t.jsx)(l.BannerContainer, {})
    }), p ? (0, t.jsxs)("div", {
     className: "flex min-h-0 min-w-0 flex-1 flex-col bg-clean-secondary",
     children: [(0, t.jsx)(a.ClientOnly, {
      children: (0, t.jsx)(x, {})
     }), h]
    }) : h]
   })
  })
 }], 279112)
}]);

//# sourceMappingURL=42vb_4-xv0e1y.js.map