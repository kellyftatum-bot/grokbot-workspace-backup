(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 184304, 579194, 156431, e => {
 "use strict";
 var t = e.i(888009),
  s = e.i(341331),
  a = e.i(45994),
  n = e.i(348629),
  l = e.i(592116);
 e.s(["f", 0, function(e) {
  let {
   updateChatConnectorsTutorial: r
  } = e, i = (0, l.r)("otter-chat.chatConnectorsEducation");
  return (0, t.jsxs)("div", {
   className: "absolute w-[336px] translate-x-[-18px] translate-y-[-192px] flex flex-col items-center justify-center bg-palette-gray-950 rounded-lg gap-4 p-4",
   children: [(0, t.jsxs)("div", {
    className: "flex justify-start gap-2",
    children: [(0, t.jsxs)("div", {
     className: "flex flex-col gap-2",
     children: [(0, t.jsx)("p", {
      className: "text-on-inverse text-lg font-semibold",
      children: i("title")
     }), (0, t.jsx)("p", {
      className: "text-on-inverse text-sm font-regular",
      children: i("description")
     })]
    }), (0, t.jsx)(a.f, {
     variant: "ghost",
     size: "sm",
     className: "hover:bg-transparent active:bg-transparent",
     onClick: r,
     children: (0, t.jsx)(n.f, {
      size: 20,
      className: "text-on-inverse"
     })
    })]
   }), (0, t.jsx)(s.f, {
    className: "ml-auto text-on-inverse hover:bg-transparent active:bg-transparent",
    size: "md",
    variant: "outlineNeutral",
    onClick: r,
    children: i("closeButton")
   }), (0, t.jsx)("div", {
    className: "absolute left-[34px] top-full -translate-x-1/2 -mt-px size-0 border-x-[10px] border-x-transparent border-t-[8px] border-t-palette-gray-950",
    "aria-hidden": !0
   })]
  })
 }], 184304);
 var r = e.i(453484),
  i = e.i(557525),
  d = e.i(555767),
  o = e.i(335387),
  c = e.i(268056),
  u = e.i(197384),
  x = e.i(762062),
  p = e.i(101983),
  m = e.i(98331),
  f = e.i(3719),
  h = e.i(606095),
  g = e.i(286132),
  j = e.i(642112),
  b = e.i(215435),
  v = e.i(899824),
  N = e.i(506899),
  w = e.i(146524),
  y = e.i(562208),
  k = e.i(469171),
  C = e.i(264246),
  z = e.i(487716),
  S = e.i(375398),
  D = e.i(953470),
  T = e.i(215484),
  F = e.i(702622),
  P = e.i(548701),
  _ = e.i(531771),
  I = e.i(683889),
  E = e.i(743651),
  U = e.i(157053),
  A = e.i(619946),
  M = e.i(124447),
  R = e.i(965296),
  K = e.i(609311),
  q = e.i(480882);
 let O = R.d / 5;

 function $({
  listFiles: e,
  onSelectFile: s,
  onBack: n,
  closeKey: r,
  searchInputRef: i
 }) {
  let o = (0, l.r)("otter-chat.integrationsDropdown.driveTypeahead"),
   c = (0, l.r)("otter-chat.attachments.fileTypes"),
   [u, p] = (0, w.useState)(""),
   [m, f] = (0, w.useState)([]),
   [h, g] = (0, w.useState)(!0),
   [j, b] = (0, w.useState)(!1),
   [v, y] = (0, w.useState)();
  return (0, w.useEffect)(() => {
   let t = !0,
    s = setTimeout(() => {
     g(!0), b(!1), e(u).then(e => {
      t && f(e)
     }).catch(() => {
      t && (f([]), b(!0))
     }).finally(() => {
      t && g(!1)
     })
    }, u ? O : 0);
   return () => {
    t = !1, clearTimeout(s)
   }
  }, [e, u]), (0, t.jsxs)("div", {
   className: "flex w-full flex-col",
   children: [(0, t.jsxs)("div", {
    className: "flex h-12 w-full items-center gap-2 border-b border-subtle px-4",
    children: [n && (0, t.jsx)(a.f, {
     size: "sm",
     variant: "ghost",
     shape: "circle",
     "aria-label": o("back"),
     onClick: n,
     children: (0, t.jsx)(x.f, {
      size: 20
     })
    }), (0, t.jsx)(A.f, {
     size: 20
    }), (0, t.jsx)(U.f, {
     ref: i,
     autoFocus: !0,
     value: u,
     placeholder: o("searchPlaceholder"),
     className: "w-full text-sm font-regular placeholder:text-muted text-default [&>div]:border-0 [&_input]:!px-0",
     inputClassName: "[[data-input][data-focus-visible]~&]:!outline-none",
     onChange: e => p(e.target.value),
     onKeyDown: e => {
      "Escape" === e.key || "Tab" === e.key || void 0 !== r && e.key === r || (e.stopPropagation(), "ArrowDown" === e.key && (e.preventDefault(), e.currentTarget.closest('[role="menu"]')?.querySelector("[data-drive-file-row]")?.focus()))
     },
     onPointerDown: e => e.stopPropagation()
    })]
   }), (0, t.jsxs)("div", {
    className: "max-h-[280px] w-full overflow-y-auto p-2 otter-scrollbar",
    children: [!u && !h && m.length > 0 && (0, t.jsx)(N.Q, {
     className: "px-2 py-1 text-xs font-semibold text-muted",
     children: o("recent")
    }), h ? (0, t.jsx)("div", {
     className: "flex h-20 items-center justify-center",
     children: (0, t.jsx)(E.f, {
      size: "xsm",
      "data-testid": "drive-files-loading"
     })
    }) : j ? (0, t.jsx)("p", {
     className: "px-2 py-6 text-center text-sm text-muted",
     children: o("error")
    }) : 0 === m.length ? (0, t.jsx)("p", {
     className: "px-2 py-6 text-center text-sm text-muted",
     children: o("empty")
    }) : m.map((e, a) => {
     let n = (0, q.s)({
      mimeType: e.mimeType,
      fileName: e.name
     });
     return (0, t.jsx)(N.M, {
      asChild: !0,
      onSelect: () => {
       e.id && (y(e.id), s(e))
      },
      children: (0, t.jsx)(d.E, {
       "data-drive-file-row": "",
       "data-testid": `drive-file-${e.id}`,
       className: "h-10 w-full rounded-md",
       onKeyDown: e => {
        if ("ArrowUp" !== e.key || 0 !== a) return;
        let t = i?.current;
        t && (e.preventDefault(), t.focus(), t.setSelectionRange(t.value.length, t.value.length))
       },
       appendStart: (0, t.jsx)(q.K, {
        fileType: n,
        size: 20
       }),
       appendEnd: v === e.id ? (0, t.jsx)(E.f, {
        size: "xsm",
        "data-testid": `drive-file-${e.id}-loading`
       }) : (0, t.jsx)("span", {
        className: "text-xs text-muted",
        children: "googleDoc" === n ? o("docs") : c(n)
       }),
       children: (0, t.jsx)("span", {
        className: "truncate",
        children: e.name
       })
      })
     }, e.id)
    })]
   })]
  })
 }

 function B({
  listFiles: e,
  onSelectFile: s,
  onBack: a,
  closeKey: n,
  searchInputRef: l
 }) {
  return (0, t.jsx)(M.m, {
   fallback: null,
   onError: (0, K.f)({
    loggerName: "google-drive-typeahead",
    eventName: "GoogleDriveTypeaheadError",
    section: "GoogleDriveTypeahead"
   }),
   children: (0, t.jsx)($, {
    listFiles: e,
    onSelectFile: s,
    onBack: a,
    closeKey: n,
    searchInputRef: l
   })
  })
 }
 var G = e.i(165123);
 async function L({
  onSuccess: s,
  source: a = "toggle",
  feature: n = "workMode"
 } = {}) {
  return (0, G.G)(async ({
   done: l
  }) => {
   let {
    WorkModeUpsellDialog: r
   } = await e.A(526876);
   return (0, t.jsx)(r, {
    done: l,
    onSuccess: s,
    source: a,
    feature: n
   })
  }, {
   fallback: (0, t.jsx)(t.Fragment, {})
  })
 }

 function Q(e) {
  return "left" === e ? "ArrowRight" : "ArrowLeft"
 }

 function W(e, t, s, a) {
  if ("left" === t) {
   if ("ArrowRight" === e.key) {
    e.preventDefault(), a();
    return
   }
   "ArrowLeft" === e.key && (e.preventDefault(), s())
  }
 }

 function X(e, t, s) {
  "left" === t && "ArrowLeft" === e.key ? e.preventDefault() : e.key === Q(t) && (s(), "left" === t && e.preventDefault())
 }
 e.s(["f", 0, L], 579194);
 let H = (0, r.P)("z-[1000]", "w-[280px]", "flex", "flex-col", "items-start", "rounded-lg", "bg-default", "border", "border-solid", "border-subtle", "shadow-md"),
  J = (0, r.P)("flex", "w-full", "h-8", "pr-0.5", "first:mt-0", "last:mb-0", "mx-0", "rounded-md"),
  V = (0, r.P)("flex", "items-center", "gap-3", "font-regular"),
  Y = (0, r.P)("cursor-default", "hover:bg-default", "active:bg-default"),
  Z = ({
   iconUrl: e,
   displayName: s,
   isMonochrome: a
  }) => {
   let [n, l] = (0, w.useState)(!1);
   return !e || n ? (0, t.jsx)("span", {
    className: "inline-flex w-5 h-5 flex-none items-center justify-center rounded bg-subtle text-[10px] font-semibold text-palette-gray-600",
    children: s.slice(0, 1).toUpperCase()
   }) : (0, t.jsx)("img", {
    src: e,
    alt: "",
    width: 20,
    height: 20,
    className: (0, r.P)("w-5 h-5 flex-none", a && "dark:invert"),
    onError: () => l(!0)
   })
  },
  ee = ({
   screen: e,
   expanded: a,
   onUpgrade: n
  }) => {
   let r = (0, l.r)("otter-chat");
   return (0, C.f)({
    enabled: !!e,
    onTrack: () => {
     e && (0, v.z)((0, b.zt)({
      Screen: e,
      Expanded: a
     }))
    }
   }), (0, t.jsxs)("div", {
    className: "w-full flex flex-col items-start gap-3 rounded-lg bg-palette-purple-100 p-4",
    children: [(0, t.jsxs)("div", {
     className: "flex flex-col gap-1",
     children: [(0, t.jsx)("span", {
      className: "text-sm font-semibold text-palette-gray-950",
      children: r("integrationsDropdown.upsellBanner.title")
     }), (0, t.jsx)("span", {
      className: "text-sm text-palette-gray-800",
      children: r("integrationsDropdown.upsellBanner.description")
     })]
    }), (0, t.jsx)(N.M, {
     asChild: !0,
     onSelect: n,
     children: (0, t.jsx)(s.f, {
      size: "sm",
      variant: "outlineNeutral",
      version: "legacy",
      className: "bg-default hover:bg-default",
      "data-testid": "chat-connectors-upsell-upgrade-button",
      children: r("integrationsDropdown.upsellBanner.cta")
     })
    })]
   })
  },
  et = ({
   children: e
  }) => (0, t.jsx)(i.r, {
   disabled: !0,
   className: (0, r.P)(J, Y),
   children: (0, t.jsx)("div", {
    className: V,
    children: (0, t.jsx)("span", {
     className: "truncate text-xs text-muted font-semibold",
     children: e
    })
   })
  }),
  es = ({
   children: e
  }) => (0, t.jsx)(i.r, {
   disabled: !0,
   className: (0, r.P)(J, Y),
   children: (0, t.jsx)("div", {
    className: V,
    children: (0, t.jsx)("span", {
     className: "truncate text-sm text-muted font-regular",
     children: e
    })
   })
  }),
  ea = ({
   icon_url: e,
   name: a,
   displayName: n,
   connected: l,
   enabled: d,
   addLabel: u,
   proLabel: x,
   locked: p,
   reconnect: m,
   isRowClickable: f,
   onToggleIntegration: h,
   onAddIntegration: g,
   onTrackToggle: j
  }) => {
   let b = f && l && !p && !m,
    v = f && l && !p && !!m,
    N = f && !l && !p;
   return (0, t.jsx)(i.r, {
    className: (0, r.P)(J, p && Y),
    disabled: p,
    onSelect: e => {
     if (N || v || e.preventDefault(), b) {
      let e = !d;
      j(a, e), h(a, e);
      return
     }
     v ? m?.onClick() : N && g()
    },
    children: (0, t.jsxs)("div", {
     className: "flex justify-between",
     children: [(0, t.jsxs)("div", {
      className: V,
      children: [(0, t.jsx)(Z, {
       iconUrl: e,
       displayName: n,
       isMonochrome: "web-search" === a
      }), (0, t.jsx)("span", {
       className: "truncate text-default",
       children: n
      })]
     }), p ? (0, t.jsxs)("div", {
      className: "flex items-center gap-2",
      children: [(0, t.jsx)(c.G, {
       size: "sm",
       color: "gray",
       shape: "subtle",
       "data-testid": `${a}-pro-tag`,
       children: x
      }), (0, t.jsx)(o.f, {
       checked: !1,
       disabled: !0,
       "data-testid": `${a}-locked-toggle`
      })]
     }) : l && m ? (0, t.jsx)("div", {
      className: "flex items-center gap-2",
      children: (0, t.jsx)(s.f, {
       size: "sm",
       variant: "outlineNeutral",
       version: "legacy",
       className: "hover:bg-default",
       onClick: v ? void 0 : m.onClick,
       "data-testid": `${a}-reconnect-button`,
       children: m.label
      })
     }) : l ? (0, t.jsx)("div", {
      className: "flex items-center gap-2",
      onClick: e => e.stopPropagation(),
      children: (0, t.jsx)(o.f, {
       checked: d,
       onCheckedChange: e => {
        j(a, e), h(a, e)
       }
      })
     }) : (0, t.jsx)("div", {
      className: "flex items-center gap-2",
      children: (0, t.jsx)(s.f, {
       size: "sm",
       variant: "outlineNeutral",
       version: "legacy",
       className: "hover:bg-default",
       onClick: N ? void 0 : g,
       children: u
      })
     })]
    })
   })
  },
  en = (e, t) => e.displayName.localeCompare(t.displayName);
 e.s(["f", 0, ({
  disabled: e,
  chatMode: s,
  trackingContext: n,
  integrations: o,
  isGoogleDocsVisible: c,
  hasConnectedGoogleDocs: C,
  onAddGoogleDrive: E,
  onAddFromGoogleDrive: U,
  isGoogleDriveTypeaheadEnabled: A,
  listGoogleDriveFiles: M,
  onSelectGoogleDriveFile: R,
  onToggleIntegration: K,
  onAddLocalFiles: q,
  isAddLocalFilesDisabled: O = !1,
  addLocalFilesDisabledCaption: $,
  showConnectors: G = !0,
  onBeforeOAuthRedirect: Y,
  updateChatConnectorsTutorial: Z
 }) => {
  let el = (0, l.r)("otter-chat"),
   {
    openAuthorizationPage: er
   } = (0, T.f)(),
   ei = (0, P.b)(),
   ed = (0, k.f)("chat_sandbox_agent"),
   {
    getApplicationDetail: eo
   } = (0, z.f)({
    enabled: ed
   }),
   ec = (0, S.f)("(max-width: 599px)"),
   [eu, ex] = (0, w.useState)(!1),
   [ep, em] = (0, w.useState)("right"),
   [ef, eh] = (0, w.useState)(!1),
   [eg, ej] = (0, w.useState)("right"),
   [eb, ev] = (0, w.useState)(!1),
   [eN, ew] = (0, w.useState)(!1),
   ey = (0, w.useRef)(!1),
   ek = (0, w.useRef)(!1),
   eC = (0, w.useRef)(null),
   ez = (0, w.useRef)(null),
   eS = (0, w.useRef)(null),
   eD = (0, w.useRef)(!1);
  (0, w.useEffect)(() => {
   if (!eu) return;
   let e = requestAnimationFrame(() => {
    let e = (0, D.h)(e => e.innerWidth, 0),
     t = eC.current;
    if (t) {
     let {
      right: s
     } = t.getBoundingClientRect();
     em(s + 4 + 280 <= e ? "right" : "left")
    }
    let s = ez.current;
    if (s) {
     let {
      right: t
     } = s.getBoundingClientRect();
     ej(t + 4 + 360 <= e ? "right" : "left")
    }
   });
   return () => cancelAnimationFrame(e)
  }, [eu]);
  let eT = (0, F.$)(),
   eF = (0, k.g)("slack-mcp", "enabled"),
   eP = ed && eT,
   e_ = (e, t) => {
    n.screen && (0, v.z)((0, b.VT)({
     Screen: n.screen,
     IntegrationName: e,
     IsStateOn: t,
     Expanded: n.expanded,
     ChatIntegrationSource: b.X3.composerDropdown,
     SelectedChatMode: ei
    }))
   },
   eI = (0, w.useMemo)(() => (ed ? o : o.filter(e => _.N[e.name])).map(e => {
    let t = _.N[e.name];
    return {
     ...e,
     oauthConfig: t,
     displayName: t?.displayName ?? e.display_name ?? e.name
    }
   }), [o, ed]),
   eE = (0, w.useMemo)(() => eI.filter(e => e.connected).sort(en), [eI]),
   eU = (0, w.useMemo)(() => eI.filter(e => !e.connected).sort(en), [eI]),
   eA = (0, w.useMemo)(() => [...eI].sort(en), [eI]),
   eM = !eP && eF && eI.some(e => "slack" === e.name && e.connected && e.needs_reconnect),
   eR = () => {
    (0, D.L)(e => {
     e.location.href = y.A.SETTINGS_INTEGRATIONS
    })
   },
   eK = eI.find(e => "google-drive" === e.name),
   eq = !!(eK?.connected && eK.needs_reconnect),
   eO = eK ? eK.connected && eK.enabled && !eq : C,
   e$ = ed ? c && C && eO : c && !eq,
   eB = q && (0, t.jsx)(u.f, {
    "data-testid": "add-local-files",
    disabled: !O,
    caption: $ ?? el("localUploads.startNewChat"),
    children: (0, t.jsx)("span", {
     className: "flex w-full",
     children: (0, t.jsx)(i.r, {
      className: (0, r.P)(J, O && "pointer-events-none"),
      disabled: O,
      "data-testid": "add-local-files-row",
      onSelect: () => {
       eD.current = !0, q()
      },
      children: (0, t.jsxs)("div", {
       className: "flex w-full items-center justify-between gap-3",
       children: [(0, t.jsxs)("div", {
        className: V,
        children: [(0, t.jsx)(f.f, {
         size: 20
        }), (0, t.jsx)("span", {
         className: "truncate",
         children: el("localUploads.addFiles")
        })]
       }), (0, t.jsx)("span", {
        className: (0, r.P)("font-sans text-xs", !O && "text-subtle"),
        "aria-hidden": !0,
        children: (0, j.F)() ? "⌘U" : "Ctrl+U"
       })]
      })
     })
    })
   }),
   eG = (0, t.jsx)(i.r, {
    className: J,
    "data-testid": "add-from-google-drive-row",
    onClick: C ? U : E,
    children: (0, t.jsx)("div", {
     className: "flex justify-between",
     children: (0, t.jsxs)("div", {
      className: V,
      children: [(0, t.jsx)(m.f, {
       size: 20
      }), (0, t.jsx)("span", {
       className: "truncate",
       children: el("integrationsDropdown.addFromGoogleDrive")
      })]
     })
    })
   }),
   eL = M && R ? (0, t.jsx)(B, {
    listFiles: M,
    onSelectFile: R,
    onBack: ec ? () => ev(!1) : void 0,
    closeKey: ec ? void 0 : Q(eg),
    searchInputRef: eS
   }) : null,
   eQ = A && eL ? ec ? (0, t.jsx)(i.r, {
    className: J,
    "data-testid": "add-from-google-drive-row",
    onSelect: e => {
     e.preventDefault(), ev(!0)
    },
    children: (0, t.jsxs)("div", {
     className: "flex w-full items-center justify-between",
     children: [(0, t.jsxs)("div", {
      className: V,
      children: [(0, t.jsx)(m.f, {
       size: 20
      }), (0, t.jsx)("span", {
       className: "truncate",
       children: el("integrationsDropdown.addFromGoogleDrive")
      })]
     }), (0, t.jsx)(p.f, {
      size: 16
     })]
    })
   }) : (0, t.jsxs)(N.q, {
    open: eN,
    onOpenChange: e => {
     ey.current = e, ew(e)
    },
    children: [(0, t.jsx)(N.i, {
     asChild: !0,
     onKeyDown: e => {
      W(e, eg, () => {
       ey.current = !0, ew(!0), requestAnimationFrame(() => {
        eS.current?.focus()
       })
      }, () => {
       ey.current = !1, ew(!1)
      })
     },
     onFocus: e => {
      if (ek.current) {
       ek.current = !1;
       return
      }
      let t = e.currentTarget;
      if (ey.current && t.matches(":hover")) {
       e.preventDefault(), eS.current?.focus();
       return
      }
      t.matches(":hover") || t.matches(":focus-visible") || (e.preventDefault(), t.blur())
     },
     children: (0, t.jsx)(d.E, {
      ref: ez,
      className: (0, r.P)(J, "data-[state=open]:bg-default-hover"),
      appendStart: (0, t.jsx)(m.f, {
       size: 20
      }),
      appendEnd: "right" === eg ? (0, t.jsx)(p.f, {
       size: 16
      }) : (0, t.jsx)(x.f, {
       size: 16
      }),
      "data-testid": "add-from-google-drive-row",
      children: el("integrationsDropdown.addFromGoogleDrive")
     })
    }), (0, t.jsx)(i.t, {
     children: (0, t.jsx)(N._, {
      asChild: !0,
      sideOffset: 4,
      alignOffset: -8,
      collisionPadding: 12,
      onKeyDown: e => {
       X(e, eg, () => {
        ek.current = !0, "right" !== eg && (ey.current = !1, ew(!1), ez.current?.focus())
       })
      },
      children: (0, t.jsx)(d.D, {
       elevated: !0,
       className: (0, r.P)(H, "w-[360px]"),
       "data-testid": "google-drive-typeahead",
       children: eL
      })
     })
    })]
   }) : eG,
   eW = (0, t.jsx)(i.r, {
    className: J,
    onSelect: eR,
    children: (0, t.jsxs)("div", {
     className: V,
     children: [(0, t.jsx)(g.f, {
      size: 20
     }), (0, t.jsx)("span", {
      className: "truncate",
      children: el("integrationsDropdown.manageIntegrations")
     })]
    })
   }),
   eX = e => {
    let {
     icon_url: s,
     name: a,
     displayName: l,
     connected: r,
     enabled: i,
     needs_reconnect: d,
     oauthConfig: o
    } = e, c = () => {
     if (!o) {
      let e = (0, I.f)(eo(a));
      return e ? void er({
       oauthClient: e.oauthClient,
       redirectPath: e.redirectPath,
       appName: e.displayName,
       beforeRedirect: Y
      }) : void eR()
     }
     if ("toggle" !== o.action) {
      if ("redirect" === o.action) return void(0, D.L)(e => {
       e.location.href = o.href
      });
      er({
       oauthClient: o.oauthClient,
       redirectPath: o.redirectPath,
       appName: o.displayName,
       scope: o.scope,
       beforeRedirect: Y
      })
     }
    };
    return (0, t.jsx)(ea, {
     name: a,
     displayName: l,
     addLabel: el("integrationsDropdown.add"),
     proLabel: el("integrationsDropdown.proTag"),
     locked: eP,
     reconnect: r && d ? {
      label: el("integrationsDropdown.reconnectButton"),
      onClick: c
     } : void 0,
     isRowClickable: ed,
     onToggleIntegration: K,
     onTrackToggle: e_,
     onAddIntegration: () => {
      (n.screen && (0, v.z)((0, b.yh)({
       Screen: n.screen,
       IntegrationName: a,
       Expanded: n.expanded,
       ChatIntegrationSource: b.X3.composerDropdown,
       SelectedChatMode: ei
      })), ed && "google-drive" === a) ? E(): c()
     },
     icon_url: s,
     connected: r,
     enabled: i
    }, a)
   },
   eH = (0, t.jsxs)("div", {
    className: "w-full flex flex-col gap-2 p-2",
    "data-testid": "chat-connectors-locked-section",
    children: [(0, t.jsx)(ee, {
     screen: n.screen,
     expanded: n.expanded,
     onUpgrade: () => {
      eD.current = !0, n.screen && (0, v.z)((0, b.bH)({
       Screen: n.screen,
       Expanded: n.expanded
      })), L({
       source: "toggle",
       feature: "connectors"
      })
     }
    }), (0, t.jsx)(i.P, {
     className: "w-full gap-0.5",
     children: eA.map(eX)
    })]
   }),
   eJ = (0, t.jsxs)(i.P, {
    className: "w-full p-2 gap-0.5",
    "data-testid": "chat-connectors-connected-section",
    children: [(0, t.jsx)(es, {
     children: el("integrationsDropdown.title")
    }), eE.map(eX), e$ && eQ]
   }),
   eV = (0, t.jsxs)(i.P, {
    className: "w-full p-2 gap-0.5",
    "data-testid": "chat-connectors-empty-section",
    children: [(0, t.jsx)(es, {
     children: el("integrationsDropdown.title")
    }), (0, t.jsx)(es, {
     children: el("integrationsDropdown.noConnectors")
    })]
   }),
   eY = eP ? eA.length > 0 : eE.length > 0 || e$,
   eZ = !eP && eU.length > 0,
   e0 = (0, t.jsxs)(i.P, {
    className: "w-full p-2 gap-0.5",
    "data-testid": "chat-connectors-available-section",
    children: [(0, t.jsx)(es, {
     children: el("integrationsDropdown.availableTitle")
    }), eU.map(eX)]
   }),
   e1 = (0, t.jsxs)(N.q, {
    open: ef,
    onOpenChange: eh,
    children: [(0, t.jsx)(N.i, {
     asChild: !0,
     onKeyDown: e => {
      W(e, ep, () => eh(!0), () => eh(!1))
     },
     children: (0, t.jsx)(d.E, {
      ref: eC,
      className: J,
      appendStart: (0, t.jsx)(h.f, {
       size: 20
      }),
      appendEnd: "right" === ep ? (0, t.jsx)(p.f, {
       size: 16
      }) : (0, t.jsx)(x.f, {
       size: 16
      }),
      "data-testid": "add-connectors-trigger",
      children: el("integrationsDropdown.addConnectors")
     })
    }), (0, t.jsx)(i.t, {
     children: (0, t.jsx)(N._, {
      asChild: !0,
      sideOffset: 4,
      alignOffset: -8,
      collisionPadding: 12,
      onKeyDown: e => {
       X(e, ep, () => {
        "left" === ep && (eh(!1), eC.current?.focus())
       })
      },
      children: (0, t.jsx)(d.D, {
       elevated: !0,
       className: H,
       "data-testid": "chat-connectors-available-section",
       children: (0, t.jsx)("div", {
        className: "w-full max-h-[280px] overflow-y-auto",
        children: (0, t.jsx)(i.P, {
         className: "w-full p-2 gap-0.5",
         children: eU.map(eX)
        })
       })
      })
     })
    })]
   });
  return (0, t.jsxs)(i.G, {
   modal: !1,
   onOpenChange: e => {
    (ex(e), e) ? !G || (eM && (0, v.z)((0, b.JM)({
     SlackMcpReconnectSource: b.e9.aiChat
    })), n.screen && (Z?.(), (0, v.z)((0, b.M_)({
     Screen: n.screen,
     Expanded: n.expanded
    })))): ev(!1)
   },
   children: [(0, t.jsx)(u.f, {
    "data-testid": "add-file-tooltip",
    caption: ed || "Express" !== s ? el("integrationsDropdown.addFileTooltip") : el("inputActions.addFileTooltipExpress"),
    children: (0, t.jsx)(i.X, {
     asChild: !0,
     disabled: e,
     children: (0, t.jsx)(a.f, {
      size: "md",
      variant: ed ? "outlineNeutral" : "ghost",
      shape: "circle",
      "aria-label": "Add file",
      className: "flex-none",
      "data-testid": "add-scope-control-dropdown-button",
      children: (0, t.jsx)(h.f, {
       size: 20
      })
     })
    })
   }), (0, t.jsx)(i.t, {
    children: (0, t.jsx)(i.L, {
     side: "bottom",
     align: "start",
     sideOffset: 4,
     alignOffset: -12,
     itemFontWeight: "normal",
     className: H,
     onCloseAutoFocus: e => {
      eD.current && (eD.current = !1, e.preventDefault())
     },
     children: G && eb ? eL : (0, t.jsxs)(t.Fragment, {
      children: [eB && (0, t.jsxs)(t.Fragment, {
       children: [(0, t.jsx)(i.P, {
        className: "w-full p-2",
        children: eB
       }), G && (0, t.jsx)(i.U, {
        className: "w-full m-0"
       })]
      }), G && (0, t.jsxs)(t.Fragment, {
       children: [e$ && !ed && (0, t.jsxs)(t.Fragment, {
        children: [(0, t.jsx)(i.P, {
         className: "w-full p-2",
         children: eQ
        }), (0, t.jsx)(i.U, {
         className: "w-full m-0"
        })]
       }), ed ? (0, t.jsxs)(t.Fragment, {
        children: [(eY || ec && eZ) && (0, t.jsxs)("div", {
         className: "w-full max-h-[280px] overflow-y-auto",
         children: [eY && (eP ? eH : eJ), ec && eZ && (0, t.jsxs)(t.Fragment, {
          children: [eY && (0, t.jsx)(i.U, {
           className: "w-full m-0"
          }), e0]
         })]
        }), !eY && !eZ && eV, !ec && eZ && (0, t.jsxs)(t.Fragment, {
         children: [eY && (0, t.jsx)(i.U, {
          className: "w-full m-0"
         }), (0, t.jsx)(i.P, {
          className: "w-full p-2",
          children: e1
         })]
        })]
       }) : o.length > 0 && (0, t.jsxs)(t.Fragment, {
        children: [(0, t.jsxs)(i.P, {
         className: "w-full p-2 gap-0.5",
         children: [(0, t.jsx)(et, {
          children: el("integrationsDropdown.includeInSearchScope")
         }), eI.map(eX)]
        }), (0, t.jsx)(i.U, {
         className: "w-full m-0"
        }), (0, t.jsx)(i.P, {
         className: "w-full p-2",
         children: eW
        })]
       })]
      })]
     })
    })
   })]
  })
 }], 156431)
}, 367740, e => {
 "use strict";
 var t = e.i(888009),
  s = e.i(341331),
  a = e.i(453484),
  n = e.i(268056),
  l = e.i(186209),
  r = e.i(243438),
  i = e.i(813712),
  d = e.i(592116),
  o = e.i(146524);

 function c({
  field: e
 }) {
  return "tag" === e.kind ? (0, t.jsx)(n.G, {
   size: "md",
   shape: "subtle",
   className: "rounded-[6px] border border-palette-gray-200 bg-default font-regular text-default",
   children: e.value
  }) : "person" === e.kind ? (0, t.jsxs)("span", {
   className: "inline-flex h-6 items-center gap-1.5 rounded-full border border-palette-gray-200 bg-default py-0 pl-0.5 pr-2",
   children: [(0, t.jsx)("span", {
    className: "flex size-5 items-center justify-center rounded-full bg-palette-blue-200 text-[10px] font-semibold text-primary",
    children: e.initials
   }), (0, t.jsx)("span", {
    className: "text-default",
    children: e.value
   })]
  }) : (0, t.jsx)("span", {
   className: "break-words text-default",
   children: e.value
  })
 }
 e.s(["f", 0, function({
  card: e
 }) {
  let n = (0, d.r)("otter-chat.inputSurface"),
   [u, x] = (0, o.useState)(!1),
   [p, m] = (0, o.useState)(!1),
   f = !!(e.object_label || e.title),
   h = !!e.body,
   g = (e.body?.length ?? 0) > 140,
   j = e.raw.length > 0;
  return f || 0 !== e.fields.length || h || j ? (0, t.jsxs)("div", {
   className: "flex flex-col gap-2.5 rounded-lg border border-palette-gray-200 bg-palette-gray-100 px-3.5 py-3",
   "data-testid": "approval-card-details",
   children: [f && (0, t.jsxs)("div", {
    className: "flex flex-col gap-1",
    children: [e.object_label && (0, t.jsx)("span", {
     className: "text-xs uppercase tracking-[0.04em] text-muted",
     children: e.object_label
    }), e.title && (0, t.jsx)("span", {
     className: "text-md font-semibold text-default",
     children: e.title
    })]
   }), e.fields.length > 0 && (0, t.jsx)("dl", {
    className: "m-0 grid grid-cols-[76px_minmax(0,1fr)] items-center gap-x-3 gap-y-1.5 text-sm",
    children: e.fields.map(e => (0, t.jsxs)("div", {
     className: "contents",
     children: [(0, t.jsx)("dt", {
      className: "text-muted",
      children: e.label
     }), (0, t.jsx)("dd", {
      className: "m-0 flex min-w-0 flex-wrap gap-1.5",
      children: (0, t.jsx)(c, {
       field: e
      })
     })]
    }, `${e.kind}-${e.label}`))
   }), h && (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)("div", {
     className: "h-px bg-palette-gray-200"
    }), (0, t.jsx)("p", {
     className: (0, a.P)("m-0 whitespace-pre-wrap text-sm text-subtle", g && !u ? "max-h-10 overflow-hidden" : "max-h-40 overflow-y-auto"),
     "data-testid": "approval-card-body",
     children: e.body
    })]
   }), (g || j) && (0, t.jsxs)("div", {
    className: "-mt-1.5 flex items-center justify-between gap-3",
    children: [g && (0, t.jsx)(s.f, {
     size: "sm",
     variant: "ghost",
     className: (0, a.P)("-ml-2 rounded-md text-primary font-regular", "hover:!bg-palette-blue-200 aria-expanded:!bg-transparent aria-expanded:hover:!bg-palette-blue-200"),
     "aria-expanded": u,
     onClick: () => x(e => !e),
     iconEnd: u ? (0, t.jsx)(r.f, {
      size: 14
     }) : (0, t.jsx)(l.f, {
      size: 14
     }),
     children: n(u ? "showLess" : "showMore")
    }), j && (0, t.jsx)(s.f, {
     size: "sm",
     variant: "ghost",
     className: (0, a.P)("-mr-2 ml-auto rounded-md text-subtle font-regular", "hover:!bg-palette-gray-200 aria-expanded:!bg-transparent aria-expanded:hover:!bg-palette-gray-200"),
     "aria-expanded": p,
     onClick: () => m(e => !e),
     iconStart: (0, t.jsx)(i.f, {
      size: 14,
      viewBox: "0 0 24 24"
     }),
     children: n(p ? "hideDetails" : "technicalDetails")
    })]
   }), p && (0, t.jsx)("dl", {
    className: "m-0 grid grid-cols-[max-content_minmax(0,1fr)] gap-x-3.5 gap-y-1 max-h-40 overflow-y-auto rounded-md border border-palette-gray-200 bg-default px-3 py-2.5 font-mono text-xs leading-[18px]",
    "data-testid": "approval-card-raw",
    children: e.raw.map(e => (0, t.jsxs)("div", {
     className: "contents",
     children: [(0, t.jsx)("dt", {
      className: "text-muted",
      children: e.k
     }), (0, t.jsx)("dd", {
      className: "m-0 whitespace-pre-wrap break-words text-default",
      children: e.v
     })]
    }, e.k))
   })]
  }) : null
 }])
}, 433389, e => {
 "use strict";
 var t = e.i(606214);
 let s = (0, t.g)(null),
  a = (0, t.g)(new Set);
 e.s(["M", 0, a, "i", 0, s, "y", 0, function(e) {
  return e?.type === "buttons-pane" && "toolApproval" === e.answerContext.interactionKind
 }])
}, 370954, 91226, 152744, e => {
 "use strict";
 var t = e.i(888009),
  s = e.i(824504),
  a = e.i(146524),
  n = e.i(134396),
  l = e.i(341331),
  r = e.i(51524),
  i = e.i(701746),
  d = e.i(485566),
  o = e.i(592116),
  c = e.i(469171),
  u = e.i(367740),
  x = e.i(472293),
  p = e.i(491482),
  m = e.i(484884),
  f = e.i(433389);

 function h() {
  let e = (0, s.F)(f.i),
   t = (0, s.F)(f.M),
   {
    updateSessionStatus: a
   } = (0, m.f)(),
   {
    Screen: l,
    SelectedChatMode: r,
    Expanded: i
   } = (0, n.w)();
  return (0, p.f)({
   mutationFn: async e => (await (0, x.X$)({
    path: {
     session_uuid: e.answerContext.sessionUuid
    },
    body: {
     chat_message_uuid: e.answerContext.chatMessageUuid,
     request_id: e.answerContext.requestId,
     behavior: e.behavior,
     updated_input: e.updatedInput,
     message: e.message,
     ..."allow" === e.behavior && e.allowForSession ? {
      allow_for_session: !0
     } : {}
    },
    throwOnError: !0
   })).data,
   onMutate: e => {
    a(e.answerContext.sessionUuid, "running")
   },
   onSuccess: (s, a) => {
    t(e => new Set(e).add(a.answerContext.requestId)), e(null), a.skipInteractionTracking || (0, n.u)({
     ChatMessageUUID: a.answerContext.sourceMessageUuid,
     Expanded: i,
     InteractionKind: a.answerContext.interactionKind,
     Screen: l,
     SelectedChatMode: r,
     ToolAnswer: (0, n.W)(a.behavior),
     ToolName: a.answerContext.toolName
    })
   },
   onError: (e, t) => {
    a(t.answerContext.sessionUuid, "needs_input"), t.skipInteractionTracking || (0, n.x)({
     ChatMessageUUID: t.answerContext.sourceMessageUuid,
     Expanded: i,
     InteractionKind: t.answerContext.interactionKind,
     Reason: "UserAnswerFailed",
     Screen: l,
     SelectedChatMode: r
    })
   }
  })
 }
 e.s(["f", 0, h], 91226);
 let g = {
   primary: "primary",
   secondary: "outlineNeutral",
   destructive: "negative"
  },
  j = {
   notion: "https://public.otter.ai/img/icon-notion.svg",
   jira: "https://public.otter.ai/img/icon-jira.svg",
   gmail: "https://public.otter.ai/img/icon-gmail.svg",
   google_drive: "https://public.otter.ai/img/icon-gdrive.svg"
  };

 function b({
  app: e
 }) {
  if ("otter" === e) return (0, t.jsx)(d.f, {
   size: 20
  });
  let s = j[e];
  return s ? (0, t.jsx)("img", {
   src: s,
   alt: "",
   width: 20,
   height: 20
  }) : (0, t.jsx)(i.f, {
   size: 16
  })
 }

 function v({
  config: e
 }) {
  let {
   title: s,
   buttons: a,
   answerContext: n
  } = e, {
   mutate: d,
   isPending: x
  } = h(), p = (0, o.r)("otter-chat.inputSurface"), m = (0, c.f)("tool_approval_new_ui") ? e.approvalCard : void 0;
  return (0, t.jsxs)("div", {
   className: "flex flex-col gap-3",
   "data-testid": "buttons-pane-surface",
   children: [m ? (0, t.jsxs)("div", {
    className: "flex items-center gap-3",
    "data-testid": "buttons-pane-header",
    children: [(0, t.jsx)("span", {
     className: "flex size-9 flex-none items-center justify-center rounded-clean border border-palette-gray-200 bg-default text-default",
     children: (0, t.jsx)(b, {
      app: m.app
     })
    }), (0, t.jsxs)("div", {
     className: "flex flex-col",
     children: [(0, t.jsx)("span", {
      className: "text-md font-semibold text-default",
      children: m.question
     }), (0, t.jsx)("span", {
      className: "text-sm text-subtle",
      children: p("approvalCardDescription")
     })]
    })]
   }) : (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsxs)("div", {
     className: "flex items-center gap-3 border-b border-subtle pb-3",
     "data-testid": "buttons-pane-header",
     children: [(0, t.jsx)("span", {
      className: "flex size-8 flex-none items-center justify-center rounded-full bg-palette-blue-200 text-default",
      children: (0, t.jsx)(i.f, {
       size: 16
      })
     }), (0, t.jsxs)("div", {
      className: "flex flex-col",
      children: [(0, t.jsx)("span", {
       className: "text-sm font-semibold text-default",
       children: p("permissionNeededTitle")
      }), (0, t.jsx)("span", {
       className: "text-xs text-muted",
       children: p("permissionNeededDescription")
      })]
     })]
    }), s && (0, t.jsx)("span", {
     className: "whitespace-pre-wrap text-sm font-semibold text-default",
     children: s
    })]
   }), m && (0, t.jsx)(u.f, {
    card: m
   }), (0, t.jsxs)("div", {
    className: "flex flex-wrap items-center justify-end gap-2",
    children: [m?.note && (0, t.jsxs)("span", {
     className: "mr-auto flex items-center gap-1.5 text-sm text-subtle",
     "data-testid": "approval-card-note",
     children: [(0, t.jsx)(r.f, {
      size: 14,
      className: "flex-none opacity-60"
     }), m.note]
    }), a.filter(e => !e.allowForSession || m).map(e => {
     let s = m && "destructive" === e.variant ? "secondary" : e.variant ?? "secondary";
     return (0, t.jsx)(l.f, {
      size: m ? "md" : "sm",
      variant: g[s],
      className: e.allowForSession ? "!text-primary" : void 0,
      disabled: e.disabled || x,
      "data-testid": `input-surface-btn-${e.id}`,
      onClick: () => {
       e.behavior ? d({
        answerContext: n,
        behavior: e.behavior,
        allowForSession: e.allowForSession
       }) : e.onClick?.()
      },
      children: e.label
     }, e.id)
    })]
   })]
  })
 }
 var N = e.i(453484),
  w = e.i(181564),
  y = e.i(762062),
  k = e.i(101983),
  C = e.i(348629),
  z = e.i(656612);
 let S = "__other__";

 function D({
  config: e
 }) {
  let {
   steps: s,
   currentStep: n,
   stepAnswers: r,
   answerContext: i,
   toolInput: d,
   onSelect: c,
   onOtherTextChange: u,
   onGoToStep: x
  } = e, p = s[n], m = r[n], {
   mode: f,
   title: g,
   options: j
  } = p, {
   selectedIds: b,
   otherText: v
  } = m, T = n === s.length - 1, F = 0 === n, P = s.length > 1, _ = (0, o.r)("otter-chat.inputSurface"), I = (0, a.useRef)(null), {
   mutate: E,
   isPending: U
  } = h(), A = b.includes(S), M = b.filter(e => e !== S).length > 0 || A && v.trim().length > 0, R = (0, a.useCallback)(e => {
   let t = {},
    a = [];
   for (let n = 0; n < s.length; n++) {
    let l = s[n],
     r = e[n];
    if (r.skipped) continue;
    let i = l.options.filter(e => r.selectedIds.includes(e.id)).map(e => e.label);
    r.selectedIds.includes(S) && r.otherText.trim() && i.push(r.otherText.trim());
    let d = i.join(", ");
    t[l.questionText] = d, a.push(l.title ? `${l.title}
${d}` : d)
   }
   return {
    updatedInput: {
     ...d,
     answers: t
    },
    answerText: a.join("\n\n")
   }
  }, [s, d]), K = (0, a.useCallback)(e => {
   let {
    updatedInput: t,
    answerText: s
   } = R(e);
   E({
    answerContext: i,
    behavior: "allow",
    updatedInput: t,
    message: s
   })
  }, [i, R, E]), q = (0, a.useCallback)(e => {
   if ("single" === f) {
    let t = [e];
    if (e !== S) {
     let e = {
      selectedIds: t,
      otherText: ""
     };
     T ? K(r.map((t, s) => s === n ? e : t)) : x(n + 1, e)
    } else c(t), requestAnimationFrame(() => I.current?.focus());
    return
   }
   c(b.includes(e) ? b.filter(t => t !== e) : [...b, e]), e !== S || b.includes(e) || requestAnimationFrame(() => I.current?.focus())
  }, [f, b, c, T, n, r, x, K]), O = (0, a.useCallback)(() => {
   M ? x(n + 1) : x(n + 1, {
    selectedIds: [],
    otherText: "",
    skipped: !0
   })
  }, [n, M, x]), $ = (0, a.useCallback)(() => {
   x(n - 1)
  }, [n, x]), B = (0, a.useCallback)(() => {
   K(r)
  }, [r, K]), G = (0, a.useCallback)(() => {
   let e = {
    selectedIds: [],
    otherText: "",
    skipped: !0
   };
   T ? K(r.map((t, s) => s === n ? e : t)) : x(n + 1, e)
  }, [n, T, r, x, K]), L = (0, a.useCallback)(() => {
   E({
    answerContext: i,
    behavior: "deny"
   })
  }, [i, E]), Q = v.trim().length > 0, W = (0, a.useCallback)(() => {
   let e = {
    selectedIds: [S],
    otherText: v
   };
   T ? K(r.map((t, s) => s === n ? e : t)) : x(n + 1, e)
  }, [n, T, v, r, x, K]);
  return (0, t.jsxs)("div", {
   className: "flex flex-col gap-2",
   children: [n > 0 && (0, t.jsx)("div", {
    className: "flex flex-col gap-1 border-b border-subtle pb-2 mb-1",
    "data-testid": "answered-steps",
    children: s.slice(0, n).map((e, s) => {
     let a = r[s],
      n = e.options.filter(e => a.selectedIds.includes(e.id)).map(e => e.label);
     a.selectedIds.includes(S) && a.otherText.trim() && n.push(a.otherText.trim());
     let l = a.skipped ? _("skipped") : n.join(", ");
     return (0, t.jsxs)("button", {
      type: "button",
      onClick: () => x(s),
      disabled: U,
      className: "flex items-baseline justify-between gap-2 rounded-md px-2 py-1 text-left hover:bg-default-hover transition-colors",
      "data-testid": `answered-step-${s}`,
      children: [(0, t.jsx)("span", {
       className: "text-xs font-medium text-muted",
       children: e.title ?? e.questionText
      }), (0, t.jsx)("span", {
       className: "text-xs text-default truncate max-w-[50%] text-right",
       children: l
      })]
     }, e.questionText)
    })
   }), (0, t.jsxs)("div", {
    className: "flex items-center justify-between gap-2 px-2",
    children: [g && (0, t.jsx)("span", {
     className: "min-w-0 text-sm font-semibold text-default",
     children: g
    }), (0, t.jsxs)("div", {
     className: "flex flex-shrink-0 items-center gap-2",
     children: [P && (0, t.jsxs)("div", {
      className: "flex items-center gap-1",
      children: [(0, t.jsx)("button", {
       type: "button",
       onClick: $,
       disabled: F || U,
       className: (0, N.P)("rounded p-0.5 transition-colors", F ? "text-muted opacity-40 cursor-not-allowed" : "text-muted hover:bg-default-hover hover:text-default"),
       "data-testid": "input-surface-back",
       "aria-label": _("back"),
       children: (0, t.jsx)(y.f, {
        size: 16
       })
      }), (0, t.jsx)("span", {
       className: "whitespace-nowrap text-xs text-muted",
       "data-testid": "step-indicator",
       children: _("stepOf", {
        current: n + 1,
        total: s.length
       })
      }), (0, t.jsx)("button", {
       type: "button",
       onClick: O,
       disabled: T || U,
       className: (0, N.P)("rounded p-0.5 transition-colors", T ? "text-muted opacity-40 cursor-not-allowed" : "text-muted hover:bg-default-hover hover:text-default"),
       "data-testid": "input-surface-next",
       "aria-label": _("next"),
       children: (0, t.jsx)(k.f, {
        size: 16
       })
      })]
     }), (0, t.jsx)("button", {
      type: "button",
      onClick: L,
      disabled: U,
      className: "flex-shrink-0 rounded p-0.5 text-muted hover:bg-default-hover hover:text-default transition-colors",
      "data-testid": "input-surface-cancel",
      "aria-label": _("cancel"),
      children: (0, t.jsx)(C.f, {
       size: 16
      })
     })]
    })]
   }), (0, t.jsx)("div", {
    className: "flex flex-col gap-0.5",
    children: j.map(e => {
     let s = b.includes(e.id);
     return (0, t.jsxs)("button", {
      type: "button",
      onClick: () => q(e.id),
      disabled: U,
      className: (0, N.P)("flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors", s ? "bg-palette-blue-50 hover:bg-palette-blue-100 text-primary" : "text-default hover:bg-default-hover"),
      "data-testid": `user-select-option-${e.id}`,
      children: ["multi" === f && (0, t.jsx)(w.j, {
       "data-state": s ? "checked" : "unchecked"
      }), (0, t.jsxs)("div", {
       className: "flex flex-col items-start text-left",
       children: [(0, t.jsx)("span", {
        children: e.label
       }), e.description && (0, t.jsx)("span", {
        className: "text-xs text-muted font-normal",
        children: e.description
       })]
      })]
     }, e.id)
    })
   }), (0, t.jsxs)("div", {
    className: "flex items-center gap-2 rounded-full border border-subtle px-3 py-1.5",
    "data-testid": "user-select-other-row",
    children: [(0, t.jsx)("button", {
     type: "button",
     onClick: () => {
      A || q(S), requestAnimationFrame(() => I.current?.focus())
     },
     disabled: U,
     className: "flex-shrink-0 text-muted",
     "data-testid": "user-select-option-other",
     children: (0, t.jsx)(z.f, {
      size: 16
     })
    }), (0, t.jsx)("input", {
     ref: I,
     type: "text",
     value: v,
     onFocus: () => {
      A || q(S)
     },
     onChange: e => u(e.target.value),
     placeholder: _("somethingElse"),
     disabled: U,
     className: "flex-1 min-w-0 bg-transparent text-sm text-default placeholder:text-muted outline-none",
     "data-testid": "user-select-other-input"
    }), "single" === f && Q && (0, t.jsx)(l.f, {
     size: "sm",
     variant: "primary",
     onClick: W,
     disabled: U,
     loading: U,
     "data-testid": "input-surface-other-submit",
     children: _("submit")
    }), "single" === f && !Q && P && (0, t.jsx)(l.f, {
     size: "sm",
     variant: "ghost",
     onClick: G,
     disabled: U,
     "data-testid": "input-surface-skip",
     children: _("skip")
    })]
   }), "multi" === f && (0, t.jsx)("div", {
    className: "flex items-center justify-end",
    children: M ? T ? (0, t.jsx)(l.f, {
     size: "sm",
     variant: "primary",
     onClick: B,
     disabled: U,
     loading: U,
     "data-testid": "input-surface-submit",
     children: _("confirm")
    }) : (0, t.jsx)(l.f, {
     size: "sm",
     variant: "primary",
     onClick: O,
     disabled: U,
     "data-testid": "input-surface-next-submit",
     children: _("confirm")
    }) : (0, t.jsx)(l.f, {
     size: "sm",
     variant: "ghost",
     onClick: P ? G : L,
     disabled: U,
     "data-testid": "input-surface-skip-multi",
     children: _("skip")
    })
   })]
  })
 }
 e.s(["f", 0, function({
  embedded: e = !1
 }) {
  let l, r = (0, s.y)(f.i),
   {
    Screen: i,
    SelectedChatMode: d,
    Expanded: o
   } = (0, n.w)(),
   c = r?.answerContext.requestId,
   u = r?.answerContext.sourceMessageUuid,
   x = r?.answerContext.interactionKind,
   p = r?.answerContext.toolName;
  if ((0, a.useEffect)(() => {
    c && (0, n.T)({
     requestId: c,
     ChatMessageUUID: u,
     Expanded: o,
     InteractionKind: x,
     ToolName: p,
     Screen: i,
     SelectedChatMode: d
    })
   }, [c, u, x, p, i, d, o]), !r) return null;
  switch (r.type) {
   case "user-select":
    l = (0, t.jsx)(D, {
     config: r
    });
    break;
   case "buttons-pane":
    l = (0, t.jsx)(v, {
     config: r
    })
  }
  return e ? (0, t.jsx)("div", {
   "data-testid": "chat-input-surface",
   children: l
  }) : (0, t.jsx)("div", {
   className: "relative z-10 rounded-lg border border-subtle bg-default p-4 mb-2",
   "data-testid": "chat-input-surface",
   children: l
  })
 }], 152744), e.s([], 370954)
}, 692706, e => {
 "use strict";
 var t = e.i(472293),
  s = e.i(491482),
  a = e.i(824504),
  n = e.i(670477);
 e.s(["f", 0, function() {
  let e = (0, a.y)(n.W),
   {
    mutate: l
   } = (0, s.f)({
    mutationFn: async ({
     queryMessageUUID: s
    }) => {
     let a = e?.thread_uuid;
     if (!a) return void console.warn("Skipping chat stop: no active chat session");
     let n = await t.Sl({
      path: {
       session_uuid: a,
       query_message_uuid: s
      }
     });
     if (n.error) throw n.error
    },
    onError: e => {
     console.error("Failed to interrupt chat response", e)
    }
   });
  return {
   stopChatResponse: l
  }
 }])
}, 556440, e => {
 "use strict";
 var t = e.i(472293),
  s = e.i(491482),
  a = e.i(376217),
  n = e.i(978765);
 e.s(["f", 0, function(e) {
  let l = (0, n.u)(e),
   r = (0, a.d)();
  return (0, s.f)({
   mutationFn: async e => {
    let s = {
      integration_name: e.name
     },
     a = {
      chat_thread_uuid: e.chatUuid,
      enabled: e.enabled
     };
    return (await (0, t.Pz)({
     path: s,
     body: a,
     throwOnError: !0
    })).data
   },
   onMutate: e => {
    r.cancelQueries({
     queryKey: l
    });
    let t = r.getQueryData(l);
    return r.setQueryData(l, t => t ? t.map(t => t.name === e.name ? {
     ...t,
     enabled: e.enabled
    } : t) : t), {
     previous: t
    }
   },
   onError: (e, t, s) => {
    s?.previous && r.setQueryData(l, s.previous)
   }
  })
 }])
}]);

//# sourceMappingURL=2ebnw2qdfz6d8.js.map