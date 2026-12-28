(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 176584, e => {
 "use strict";
 var t = e.i(888009),
  s = e.i(824504),
  a = e.i(593225),
  n = e.i(715924),
  l = e.i(937525);
 e.i(231143);
 var i = e.i(711286),
  r = e.i(156859),
  o = e.i(670477),
  c = e.i(90327),
  d = e.i(341331),
  u = e.i(475999),
  p = e.i(674609),
  f = e.i(156679),
  h = e.i(327617),
  m = e.i(514510),
  x = e.i(98331),
  g = e.i(701746),
  v = e.i(538863),
  j = e.i(592116),
  y = e.i(487716);

 function b({
  children: e
 }) {
  return (0, t.jsx)("div", {
   className: "bg-default border border-subtle rounded-xl p-3 shadow-sm",
   children: e
  })
 }

 function w(e) {
  let {
   isActive: s,
   hideModal: a,
   onBeforeRedirect: n,
   openGoogleDocsAuthorizationPage: l
  } = e, i = (0, j.r)("otter-chat"), {
   isApplicationConnected: r
  } = (0, y.f)(), o = r("google-drive");
  if (s && o) return null;
  let c = [{
   icon: m.f,
   title: i("connectDrive.redirectTitle"),
   description: i("connectDrive.redirectDescription")
  }, {
   icon: g.f,
   title: i("connectDrive.privateTitle"),
   description: i("connectDrive.privateDescription"),
   link: {
    text: i("connectDrive.learnMore"),
    url: "https://help.otter.ai/hc/en-us/articles/25352082563863-Provide-feedback-to-Otter"
   }
  }, {
   icon: h.f,
   title: i("connectDrive.controlTitle"),
   description: i("connectDrive.controlDescription"),
   link: {
    text: i("connectDrive.learnMore"),
    url: "https://help.otter.ai/hc/en-us/articles/360048258953-Data-security-and-privacy-policies"
   }
  }];
  return (0, t.jsx)(p.f, {
   "data-testid": "connect-drive-details-modal",
   isOpen: s,
   onOpenChange: a,
   size: "sm",
   Footer: (0, t.jsx)(d.f, {
    variant: "primary",
    className: "w-full",
    onClick: () => {
     n?.(), a(), l()
    },
    children: i("connectDrive.continueToGoogle")
   }),
   children: (0, t.jsxs)(u.d, {
    className: "py-0",
    children: [(0, t.jsxs)("div", {
     className: "flex flex-row items-center justify-center mb-6",
     children: [(0, t.jsx)(b, {
      children: (0, t.jsx)(v.f, {
       className: "text-primary",
       size: 24
      })
     }), (0, t.jsx)(f.f, {
      className: "text-palette-gray-300",
      size: 48
     }), (0, t.jsx)(b, {
      children: (0, t.jsx)(x.f, {
       size: 24
      })
     })]
    }), (0, t.jsx)("div", {
     className: "text-center text-xl font-semibold mb-6",
     children: i("connectDrive.connectGoogleDrive")
    }), c.map(e => (0, t.jsxs)("div", {
     className: "flex items-start gap-2 pb-4 last:pb-0",
     children: [(0, t.jsx)(e.icon, {
      className: "flex-shrink-0"
     }), (0, t.jsxs)("div", {
      children: [(0, t.jsx)("div", {
       className: "font-semibold text-content-default mb-1",
       children: e.title
      }), (0, t.jsxs)("div", {
       className: "font-medium text-subtle text-sm",
       children: [e.description, " ", e.link && (0, t.jsx)("a", {
        href: e.link.url,
        className: "underline",
        target: "_blank",
        rel: "noreferrer",
        children: e.link.text
       })]
      })]
     })]
    }, e.title))]
   })
  })
 }
 let N = "connect-google-drive";
 e.s(["G", 0, N, "S", 0, function() {
  let {
   isActive: e,
   hideModal: d
  } = (0, i.i)(N), u = (0, s.y)(o.W), {
   openGoogleDocsAuthorizationPage: p
  } = function() {
   let {
    openAuthorizationPage: e,
    connectToOtterAccountAsync: t,
    isPending: s,
    isSuccess: i,
    isError: r
   } = (0, l.f)({
    oauthClient: "google-drive-oauth",
    redirectPath: a.U,
    appName: "Google Docs"
   });
   return (0, n.W)(a.w.GOOGLE_DOCS, e), {
    openGoogleDocsAuthorizationPage: e,
    connectGoogleDocsToOtterAccountAsync: t,
    isPending: s,
    isSuccess: i,
    isError: r
   }
  }();
  return (0, t.jsx)(w, {
   isActive: e,
   hideModal: () => {
    (0, c.K)(), d()
   },
   onBeforeRedirect: () => {
    let e;
    (0, c.D)(), (e = u?.thread_uuid) && r.f.setItem(a.T, e)
   },
   openGoogleDocsAuthorizationPage: p
  })
 }], 176584)
}, 181925, 165433, 851800, 519649, 885822, 261418, 13462, 607917, 842233, 32035, e => {
 "use strict";
 var t = e.i(888009),
  s = e.i(469171),
  a = e.i(726522),
  n = e.i(548701),
  l = e.i(262419);
 e.s(["f", 0, function() {
  let e = (0, s.f)("chat_sandbox_agent"),
   i = (0, n.h)(void 0),
   r = (0, l.o)(i, {
    useChatWorkModes: e
   }),
   o = (0, a.f)("work" === r ? "work" : "chat");
  return (0, t.jsx)("div", {
   className: "flex flex-col items-center gap-3",
   "data-testid": "new-chat-greeting",
   children: (0, t.jsx)("h1", {
    className: "text-3xl font-semibold text-default text-center",
    children: o
   })
  })
 }], 181925);
 var i = e.i(146524);
 let r = {
   full: {
    showNav: !0,
    showContextSelector: !0,
    showModeToggle: !0,
    showAddFiles: !0,
    showMic: !0,
    showMessageActions: !0,
    showPrivacyBanner: !0,
    showInputPlaceholder: !0
   },
   minimal: {
    showNav: !1,
    showContextSelector: !1,
    showModeToggle: !1,
    showAddFiles: !1,
    showMic: !0,
    showMessageActions: !1,
    showPrivacyBanner: !1,
    showInputPlaceholder: !1
   }
  },
  o = (0, i.createContext)(r.full);
 e.s(["$", 0, function({
  preset: e,
  children: s
 }) {
  return (0, t.jsx)(o.Provider, {
   value: r[e],
   children: s
  })
 }, "K", 0, function() {
  return (0, i.useContext)(o)
 }], 165433);
 var c = e.i(824504),
  d = e.i(953470),
  u = e.i(670477);
 e.s(["f", 0, function(e) {
  let [t, s] = (0, c.q)(u.O), a = (0, c.F)(u.L), [n, l] = (0, i.useState)(0);
  return (0, i.useEffect)(() => {
   if (null === t) return;
   let n = e.current;
   n && (a(t), (0, d.L)(e => {
    let s = Object.getOwnPropertyDescriptor(e.HTMLTextAreaElement.prototype, "value")?.set;
    s?.call(n, t)
   }), n.dispatchEvent(new Event("input", {
    bubbles: !0
   })), n.focus({
    preventScroll: !0
   }), n.setSelectionRange(n.value.length, n.value.length), s(null), l(e => e + 1))
  }, [t, s, a, e]), n
 }], 851800);
 var p = e.i(316057),
  f = e.i(491969),
  h = e.i(472293),
  m = e.i(491482),
  x = e.i(751377);
 e.s(["f", 0, function() {
  let e = (0, c.y)(u.W),
   {
    mutate: s
   } = (0, m.f)({
    mutationFn: async ({
     mode: t,
     queryMessageUUID: s,
     editedText: a
    }) => {
     let n = e?.thread_uuid;
     if (!n || !s) throw Error("Cannot regenerate: missing chat session or message.");
     (0, x.d)(n, {
      selectedChatMode: (0, l.C)(t)
     }, s);
     try {
      let e = await h.wO({
       path: {
        session_uuid: n,
        query_message_uuid: s
       },
       body: {
        mode: t,
        edited_text: a
       }
      });
      if (e.error) throw e.error
     } catch (e) {
      throw (0, x.S)(n, s), e
     }
    },
    onError: e => {
     (0, p.a)((0, t.jsx)(f.r, {
      description: e.message
     }))
    }
   });
  return {
   regenerateResponse: s
  }
 }], 519649), e.s(["f", 0, function() {
  return (0, c.F)(u.V)
 }], 885822);
 var g = e.i(215435),
  v = e.i(899824),
  j = e.i(376217),
  y = e.i(592116),
  b = e.i(433389),
  w = e.i(134396),
  N = e.i(164901),
  _ = e.i(748947);
 e.s(["f", 0, function() {
  let e = (0, y.r)("otter-chat.localUploads"),
   a = (0, c.f)(),
   l = (0, j.d)(),
   r = (0, s.f)("chat_sandbox_agent"),
   {
    Screen: o,
    Expanded: d
   } = (0, w.w)(),
   h = (0, _.m)();
  return (0, i.useCallback)((s, i) => {
   if (0 === s.length) return;
   if ((0, b.y)(a.get(b.i))) return void(0, p.a)((0, t.jsx)(f.F, {
    showCloseIcon: !0,
    description: e("approvalPending")
   }));
   let {
    accepted: c,
    rejected: m
   } = (0, N.U)(s, a.get(u.$));
   if (c.length > 0) {
    let e = c.map(e => ({
     file: e,
     attachment: (0, N.t)(e)
    }));
    a.set(u.r, e.map(({
     attachment: e
    }) => e)), h(e)
   }
   m.length > 0 && (0, p.a)((0, t.jsx)(f.F, {
    showCloseIcon: !0,
    description: (0, t.jsx)("div", {
     className: "flex flex-col gap-1",
     children: m.map(({
      file: s,
      reason: a
     }, n) => (0, t.jsx)("p", {
      children: e(`rejected.${a}`, {
       name: s.name
      })
     }, n))
    })
   }));
   let x = (0, n.N)(a, l, r),
    j = e => {
     (0, v.z)((0, g.h4)({
      Screen: o,
      Expanded: d,
      SelectedChatMode: x,
      LocalFileIntakePath: i,
      ...e ? {
       LocalFileRejectionReason: e
      } : {}
     }))
    };
   for (let {
     reason: e
    }
    of(c.forEach(() => {
     j()
    }), m)) j(e)
  }, [d, o, l, r, a, e, h])
 }], 261418);
 var k = e.i(487716);
 e.s(["f", 0, function(e) {
  let t = (0, s.f)("chat_local_file_upload"),
   a = (0, s.f)("chat_sandbox_agent"),
   l = (0, n.h)(e),
   i = (0, c.y)(u.u),
   {
    isApplicationVisible: r,
    isLoading: o
   } = (0, k.f)();
  return t && a && !i && !o && r("file-upload") ? "Advanced" === l ? "ready" : e ? "unavailable" : "needsSwitch" : "off"
 }], 13462);
 var C = e.i(595430),
  E = e.i(453484),
  z = e.i(45994),
  M = e.i(731214),
  S = e.i(329358),
  D = e.i(327617),
  A = e.i(620368),
  T = e.i(701746),
  F = e.i(440377),
  I = e.i(994891),
  U = e.i(832531),
  R = e.i(939084),
  P = e.i(664951),
  L = e.i(663638);
 let $ = {
   channels: [],
   speeches: [],
   folders: [],
   companies: [],
   people: []
  },
  O = (0, E.P)("relative flex w-full cursor-default select-none items-center gap-3 rounded-sm px-3 py-2", "outline-hidden data-[disabled]:pointer-events-none data-[highlighted]:bg-default-hover", "data-[highlighted]:text-default data-[disabled]:opacity-50");

 function q() {
  return (0, t.jsx)("span", {
   "aria-hidden": !0,
   className: "flex flex-none items-center justify-center",
   style: {
    width: 8
   },
   children: (0, t.jsx)("span", {
    className: "h-[3px] w-[3px] rounded-full bg-current opacity-25"
   })
  })
 }
 e.s(["F", 0, function({
  filterTerm: e = "",
  enabled: a = !1,
  onItemsLoad: n
 }) {
  let l = (0, y.r)("otter-chat"),
   r = (0, s.g)("people_tags_rollout", "enabled"),
   {
    data: o,
    isFetching: c
   } = (0, U.f)((0, R.f)({
    query: e.trim() || void 0,
    additionalOptions: {
     enabled: a,
     placeholderData: I.y
    }
   })),
   d = (0, i.useMemo)(() => {
    if (!o?.results) return $;
    let {
     channels: e,
     speeches: t,
     folders: s,
     calendar_meeting_participant_organizations: a,
     calendar_meeting_participant_emails: n
    } = o.results, i = r ? n ?? [] : [];
    return {
     channels: (e ?? []).map(e => ({
      type: "channel",
      group_id: e.group_id,
      text: e.text ?? l("channel"),
      discoverability: e.discoverability ?? "workspace"
     })),
     speeches: (t ?? []).map(e => ({
      type: "speech",
      otid: e.otid,
      speech_id: e.speech_id,
      text: e.text ?? l("note"),
      start_time: e.start_time
     })),
     folders: (s ?? []).map(e => ({
      type: "folder",
      folder_id: e.folder_id,
      text: e.text ?? l("folder")
     })),
     companies: (a ?? []).map(e => ({
      type: "company",
      ...e
     })),
     people: i.map(e => ({
      type: "person",
      ...e,
      display_name: e.display_name || e.name
     }))
    }
   }, [o, r, l]),
   u = (0, i.useMemo)(() => d.companies.slice(0, 6), [d.companies]),
   p = (0, i.useMemo)(() => d.people.slice(0, 6), [d.people]),
   f = (0, i.useMemo)(() => d.channels.slice(0, 6), [d.channels]),
   h = (0, i.useMemo)(() => d.speeches.slice(0, 6), [d.speeches]),
   m = (0, i.useMemo)(() => d.folders.slice(0, 6), [d.folders]),
   x = (0, i.useMemo)(() => [...u, ...p, ...f, ...h, ...m], [u, p, f, h, m]);
  if ((0, i.useEffect)(() => {
    n(x)
   }, [x, n]), 0 === x.length) return (0, t.jsxs)(t.Fragment, {
   children: [c ? (0, t.jsx)("div", {
    className: "flex items-center justify-center min-h-[120px]",
    children: (0, t.jsx)(M.f, {})
   }) : (0, t.jsx)("div", {
    className: "py-4 text-center text-sm text-muted",
    children: l("mentions.noChannelsOrConversationsFound")
   }), (0, t.jsx)(C.M, {
    value: "__mention_loading__",
    label: l("mentions.addContext"),
    disabled: !0,
    className: "hidden"
   })]
  });
  let g = u.length > 0,
   v = p.length > 0,
   j = f.length > 0,
   b = h.length > 0,
   w = m.length > 0;
  return (0, t.jsxs)(t.Fragment, {
   children: [g && (0, t.jsxs)("div", {
    className: "flex flex-col gap-0.5 py-1",
    children: [(0, t.jsx)("div", {
     className: "h-[24px] pl-3 pr-2 py-1 text-xs font-semibold text-muted",
     children: l("mentions.companies")
    }), u.map(e => (0, t.jsxs)(C.M, {
     value: (0, P.n)(e),
     className: O,
     children: [(0, t.jsx)(z.f, {
      variant: "ghost",
      shape: "square",
      className: "w-5 h-5",
      children: (0, t.jsx)(S.f, {
       size: 20
      })
     }), (0, t.jsx)("span", {
      className: "truncate flex-1 text-sm",
      children: e.name
     })]
    }, `company-${e.name}`))]
   }), v && (0, t.jsxs)("div", {
    className: "flex flex-col gap-0.5 py-1",
    children: [(0, t.jsx)("div", {
     className: "h-[24px] pl-3 pr-2 py-1 text-xs font-semibold text-muted",
     children: l("mentions.people")
    }), p.map(e => (0, t.jsxs)(C.M, {
     value: (0, P.n)(e),
     label: (0, P.U)(e),
     className: O,
     children: [(0, t.jsx)(z.f, {
      variant: "ghost",
      shape: "square",
      className: "w-5 h-5",
      children: (0, t.jsx)(F.f, {
       size: 20
      })
     }), (0, t.jsx)("span", {
      className: "truncate flex-1 text-sm",
      children: (0, P.U)(e)
     })]
    }, `person-${e.name}`))]
   }), j && (0, t.jsxs)("div", {
    className: "flex flex-col gap-0.5 py-1",
    children: [(0, t.jsx)("div", {
     className: "h-[24px] pl-3 pr-2 py-1 text-xs font-semibold text-muted",
     children: l("mentions.channels")
    }), f.map(e => (0, t.jsxs)(C.M, {
     value: (0, P.n)(e),
     className: O,
     children: [(0, t.jsx)(z.f, {
      variant: "ghost",
      shape: "square",
      className: "w-5 h-5",
      children: "private" === e.discoverability ? (0, t.jsx)(T.f, {
       size: 20
      }) : (0, t.jsx)(A.f, {
       size: 20
      })
     }), (0, t.jsx)("span", {
      className: "truncate flex-1 text-sm",
      children: e.text
     })]
    }, `channel-${e.group_id}`))]
   }), b && (0, t.jsxs)("div", {
    className: "flex flex-col gap-0.5 py-1",
    children: [(0, t.jsx)("div", {
     className: "h-[24px] pl-3 pr-2 py-1 text-xs font-semibold text-muted",
     children: l("mentions.conversations")
    }), h.map(e => {
     let [s, a] = (0, L.b)(1e3 * Number(e.start_time));
     return (0, t.jsx)(C.M, {
      value: (0, P.n)(e),
      className: O,
      children: (0, t.jsxs)("div", {
       className: "flex flex-col justify-center min-w-0 flex-1 gap-0.5",
       children: [(0, t.jsx)("span", {
        className: "text-default text-sm truncate block",
        children: e.text
       }), (0, t.jsxs)("span", {
        className: "text-subtle text-xs",
        children: [s, " ", a]
       })]
      })
     }, `speech-${e.speech_id}`)
    })]
   }), w && (0, t.jsxs)("div", {
    className: "flex flex-col gap-0.5 py-1",
    children: [(0, t.jsx)("div", {
     className: "h-[24px] pl-3 pr-2 py-1 text-xs font-semibold text-muted",
     children: l("mentions.folders")
    }), m.map(e => (0, t.jsxs)(C.M, {
     value: (0, P.n)(e),
     className: O,
     children: [(0, t.jsx)(z.f, {
      variant: "ghost",
      shape: "square",
      className: "w-5 h-5",
      children: (0, t.jsx)(D.f, {
       size: 20
      })
     }), (0, t.jsx)("span", {
      className: "truncate flex-1 text-sm",
      children: e.text
     })]
    }, `folder-${e.folder_id}`))]
   })]
  })
 }, "N", 0, function(e, t) {
  let s = t.find(t => (0, P.n)(t) === e);
  return s ? (0, P.I)(s) : null
 }], 607917), e.s(["f", 0, function({
  stream: e,
  isTranscribing: s
 }) {
  let [a, n] = (0, i.useState)(() => Array.from({
   length: 150
  }, () => 0)), l = (0, i.useRef)(null), r = (0, i.useRef)(performance.now());
  return ((0, i.useLayoutEffect)(() => {
   r.current = performance.now(), l.current && (l.current.style.transform = "translateX(8px)")
  }, [a]), (0, i.useEffect)(() => {
   if (s || (0, d.h)(e => e.matchMedia("(prefers-reduced-motion: reduce)").matches, !1)) return;
   let e = requestAnimationFrame(function t(s) {
    let a = Math.min((s - r.current) / 90, 1);
    l.current && (l.current.style.transform = `translateX(${8*(1-a)}px)`), e = requestAnimationFrame(t)
   });
   return () => cancelAnimationFrame(e)
  }, [s]), (0, i.useEffect)(() => {
   if (!e) return;
   let t = new AudioContext;
   t.resume();
   let s = t.createMediaStreamSource(e),
    a = t.createAnalyser();
   a.fftSize = 512, s.connect(a);
   let l = new Uint8Array(a.fftSize),
    i = setInterval(() => {
     a.getByteTimeDomainData(l);
     let e = 0;
     for (let t of l) {
      let s = (t - 128) / 128;
      e += s * s
     }
     let t = Math.sqrt(e / l.length),
      s = t > .02 ? Math.min(5 * t, 1) : 0;
     n(e => [...e.slice(1), s])
    }, 90);
   return () => {
    clearInterval(i), s.disconnect(), t.close()
   }
  }, [e]), s) ? (0, t.jsx)("div", {
   role: "status",
   "aria-label": "Transcribing",
   "data-testid": "chat-dictation-waveform",
   className: "flex h-6 w-full items-center justify-center bg-default text-subtle",
   children: (0, t.jsx)("span", {
    className: "whitespace-nowrap text-[16px] leading-6 text-subtle",
    children: "Transcribing"
   })
  }) : (0, t.jsx)("div", {
   role: "status",
   "aria-label": "Recording",
   "data-testid": "chat-dictation-waveform",
   className: "flex h-6 w-full items-center justify-end overflow-hidden bg-default text-subtle",
   children: (0, t.jsx)("div", {
    ref: l,
    className: "flex flex-none items-center",
    children: a.map((e, s) => e > 0 ? (0, t.jsx)("span", {
     "aria-hidden": !0,
     className: "flex flex-none items-center justify-center",
     style: {
      width: 8
     },
     children: (0, t.jsx)("span", {
      className: (0, E.P)("w-[3px] rounded-full bg-current opacity-90"),
      style: {
       height: 6 + 18 * e
      }
     })
    }, s) : (0, t.jsx)(q, {}, s))
   })
  })
 }], 842233);
 var G = e.i(282337),
  W = e.i(743651),
  K = e.i(348629),
  B = e.i(546691),
  V = e.i(480882);
 e.s(["f", 0, ({
  isLoading: e,
  fileName: s,
  mimeType: a,
  fileUrl: n,
  hasError: l = !1,
  onRemove: i,
  className: r
 }) => {
  let o = (0, y.r)("otter-chat.attachments.fileTypes"),
   c = (0, V.s)({
    mimeType: a,
    fileName: s
   });
  return (0, t.jsxs)(G.f, {
   variant: "surface",
   size: "sm",
   focusable: !1,
   onClick: n ? e => {
    e.preventDefault(), n && window.open(n, "_blank", "noopener,noreferrer")
   } : void 0,
   className: (0, E.P)("relative", "flex", "flex-none", "items-center", "gap-2", "rounded-lg", "w-80", "hover:bg-default", "hover:ring-subtle", n ? "cursor-pointer" : "cursor-default", r),
   children: [(0, t.jsx)("div", {
    className: "flex items-center justify-center p-2 rounded-sm bg-palette-gray-100",
    children: l ? (0, t.jsx)(B.f, {
     size: 20,
     className: "text-negative",
     "data-testid": "file-error-icon"
    }) : e ? (0, t.jsx)(W.f, {
     size: "xsm",
     className: "block",
     "data-testid": "file-loading-spinner"
    }) : (0, t.jsx)(V.K, {
     fileType: c,
     size: 24
    })
   }), (0, t.jsxs)("div", {
    className: "flex flex-1 flex-col min-w-0 gap-0.5 pr-4",
    children: [(0, t.jsx)("p", {
     className: "text-sm font-semibold text-content-default truncate",
     children: s
    }), (0, t.jsx)("p", {
     className: "text-xs text-subtle",
     children: o(c)
    })]
   }), i && (0, t.jsx)(z.f, {
    variant: "primary",
    size: "sm",
    shape: "circle",
    onClick: e => {
     e.preventDefault(), e.stopPropagation(), i()
    },
    "aria-label": "Remove file",
    className: "absolute top-1 right-1 w-4 h-4 bg-inverse hover:bg-inverse",
    children: (0, t.jsx)(K.f, {
     size: 16
    })
   })]
  })
 }], 32035)
}, 136021, 341438, e => {
 "use strict";
 var t = e.i(888009),
  s = e.i(595430),
  a = e.i(316057),
  n = e.i(453484),
  l = e.i(491969),
  i = e.i(638513),
  r = e.i(215435),
  o = e.i(899824),
  c = e.i(175899),
  d = e.i(832531),
  u = e.i(824504),
  p = e.i(437086),
  f = e.i(592116),
  h = e.i(146524),
  m = e.i(469171),
  x = e.i(150889),
  g = e.i(970932),
  v = e.i(932753),
  j = e.i(818919),
  y = e.i(165433),
  b = e.i(851800),
  w = e.i(898485),
  N = e.i(387307),
  _ = e.i(594404),
  k = e.i(519649),
  C = e.i(885822),
  E = e.i(548701),
  z = e.i(128177),
  M = e.i(164901),
  S = e.i(466952),
  D = e.i(261418),
  A = e.i(13462),
  T = e.i(58687),
  F = e.i(670477),
  I = e.i(262419),
  U = e.i(663559),
  R = e.i(664951),
  P = e.i(134396),
  L = e.i(607917),
  $ = e.i(842233),
  O = e.i(32035),
  q = e.i(976601),
  G = e.i(341331),
  W = e.i(475999),
  K = e.i(674609),
  B = e.i(557525),
  V = e.i(45994),
  H = e.i(197384),
  X = e.i(364149),
  Q = e.i(701746),
  Y = e.i(640757),
  J = e.i(606095),
  Z = e.i(569921),
  ee = e.i(408491),
  et = e.i(593225),
  es = e.i(665053),
  ea = e.i(743354),
  en = e.i(487716);
 e.i(231143);
 var el = e.i(711286),
  ei = e.i(156859),
  er = e.i(953470),
  eo = e.i(92716),
  ec = e.i(978765),
  ed = e.i(750756),
  eu = e.i(702622),
  ep = e.i(692706),
  ef = e.i(556440),
  eh = e.i(531771),
  em = e.i(176584),
  ex = e.i(184304),
  eg = e.i(156431);
 e.i(370954);
 var ev = e.i(433389),
  ej = e.i(579194);
 let ey = (0, ee.$)("otter-chat.input-actions");

 function eb(e) {
  let {
   handleSubmit: s,
   inputRef: i,
   isSendButtonDisabled: c,
   chatSessionUUID: d,
   lastMessageUUID: p,
   lastMessageQueryUUID: x,
   isActivelyStreaming: g,
   dictation: v,
   switchToWorkForUploadRef: j
  } = e, b = (0, f.r)("otter-chat"), {
   showModeToggle: w,
   showAddFiles: N
  } = (0, y.K)(), _ = (0, eo.i)(), k = (0, eo.p)(), S = (0, u.F)(F.e), {
   isWorkModeUpsellGated: T,
   isWorkModePendingPlan: U
  } = (0, z.f)(), P = (0, A.f)(d), L = (0, D.f)(), $ = (0, h.useRef)(null), O = (0, R.r)(), W = (0, u.y)(F.k), K = (0, E.b)(), {
   isApplicationConnected: ee,
   isApplicationVisible: eb
  } = (0, en.f)(), eN = ee("google-drive"), e_ = eb("google-drive"), [ek, eC] = (0, u.q)(F.l), {
   stopChatResponse: eE
  } = (0, ep.f)(), ez = (0, m.f)("chat_sandbox_agent"), eM = (0, u.y)(ev.i), eS = (0, ev.y)(eM), eD = ez && null !== eM, eA = (0, m.g)("google_docs_picker", "treatment"), eT = (0, m.f)("chat_drive_typeahead"), eF = (0, m.g)("chat_integration_dropdown", "enabled"), eI = (0, m.f)("stop_chat_response_streaming_web") && g && !eD, {
   showModal: eU
  } = (0, el.i)(em.G), {
   updateTutorial: eR
  } = (0, ea.f)(), eP = (0, u.y)(es.A), eL = (0, u.F)(es.A), e$ = (0, u.F)(F.A), eO = eP?.key === "chat_v2_connectors", eq = (0, u.y)(F.$), eG = (0, C.f)(), [eW, eK] = (0, h.useState)(!1), eB = eq.some(e => "local" === e.source), eV = eq.some(e => e.isLoading), eH = eq.some(e => "error" === e.status || !!e.error), {
   data: eX
  } = (0, ec.U)(d), eQ = (0, ef.f)(d), eY = (0, eu.$)(), eJ = (0, eu.j)(), eZ = ez && eJ && !eF, e0 = eY && !ez ? [] : eZ ? eh.M : eX ?? [], e1 = e0.some(e => e.connected && e.enabled), e2 = eA && e_, e3 = e2 || e0.length > 0, e4 = eF || eZ, e6 = N && e4 && e3, e5 = N && "off" !== P;
  (0, h.useEffect)(() => (e$(e6), () => e$(!1)), [e6, e$]);
  let e8 = (0, E.h)(d),
   e9 = (0, E.w)(d),
   e7 = (0, E.O)(d),
   te = (0, u.y)(F.S),
   tt = d ? (0, I.K)(te[d]) : void 0,
   ts = d ? e8 : _,
   ta = !ez && (eF && e3 && (eq.length > 0 || e1) || !eF && eq.length > 0),
   {
    requestGoogleDriveAccess: tn,
    listGoogleDriveFiles: tl,
    attachGoogleDriveFiles: ti
   } = (0, ed.O)({
    shouldOpenPicker: !0,
    onError: e => {
     (0, a.a)((0, t.jsx)(l.F, {
      showCloseIcon: !0,
      description: e.message
     }))
    }
   });
  (0, h.useEffect)(() => (S(T ? "Express" : ta ? "Advanced" : null), () => S(null)), [T, ta, S]);
  let tr = () => {
    eU(em.G)
   },
   to = () => {
    tn()
   },
   tc = (0, h.useCallback)(async () => {
    eO && (eL(null), await eR("chat_v2_connectors", {
     canPrompt: !1,
     completed: !0,
     currentStep: 0
    }).catch(() => {}))
   }, [eR, eO, eL]),
   td = (0, t.jsx)(H.f, {
    "data-testid": "add-file-tooltip",
    caption: ez || "Express" !== ts ? b("inputActions.addFileTooltipAdvanced") : b("inputActions.addFileTooltipExpress"),
    children: (0, t.jsx)(V.f, {
     disabled: !ez && "Express" === ts,
     size: "sm",
     variant: ez ? "outlineNeutral" : "ghost",
     shape: "circle",
     "aria-label": "Add file",
     className: "w-7 h-7 self-center",
     "data-testid": "chat-add-file-button",
     onClick: () => {
      eN ? to() : tr()
     },
     children: (0, t.jsx)(J.f, {
      size: 20
     })
    })
   }),
   tu = e => {
    k(e), setTimeout(() => {
     i.current?.focus()
    }, 50), (0, o.z)((0, r.ju)({
     Screen: O,
     SelectedChatMode: (0, I.F)(e, {
      useChatWorkModes: ez
     }),
     Expanded: W
    }))
   },
   tp = e => {
    ez && "Advanced" !== e && "Advanced" === _ && eB ? eK(!0) : tu(e)
   },
   tf = e => {
    "Advanced" === e && T ? (0, ej.f)({
     source: "toggle"
    }) : tp(e)
   },
   th = ta || U,
   tm = () => "ready" === P || "needsSwitch" === P && !th && (tf("Advanced"), !T);
  j && (j.current = tm);
  let tx = () => {
    !eS && tm() && $.current?.click()
   },
   tg = (0, h.useRef)(tx);
  tg.current = tx;
  let tv = (0, h.useRef)(P);
  tv.current = P, (0, h.useEffect)(() => {
   let e = e => {
    let t = tv.current;
    "off" === t || "unavailable" === t || "u" !== e.key.toLowerCase() || e.altKey || e.shiftKey || (e.metaKey || e.ctrlKey) && (e.preventDefault(), tg.current())
   };
   return (0, er.L)(t => t.addEventListener("keydown", e)), () => {
    (0, er.L)(t => t.removeEventListener("keydown", e))
   }
  }, []);
  let tj = (0, m.f)("work-mode-new-decorator"),
   ty = ez ? "inputActions.switchChatWorkModeTooltip" : "inputActions.switchModeTooltip",
   tb = ta ? b("inputActions.advancedRequiredTooltip") : b(ty),
   tw = (0, t.jsx)(H.f, {
    "data-testid": "chat-mode-tooltip",
    caption: tb,
    children: (0, t.jsxs)("div", {
     role: "group",
     "aria-label": b(ty),
     className: (0, n.P)("inline-grid grid-cols-2 self-center rounded-lg bg-secondary p-1", th && "opacity-60"),
     "data-testid": "chat-mode-toggle",
     children: [(0, t.jsx)("span", {
      "aria-hidden": "true",
      "data-testid": "chat-mode-toggle-indicator",
      className: (0, n.P)("col-start-1 row-start-1 rounded-[10px] border border-subtle bg-default", "transition-transform duration-fast ease-out-strong motion-reduce:transition-none", "Advanced" === _ ? "translate-x-full" : "translate-x-0")
     }), [{
      mode: "Express",
      label: b("inputActions.chat")
     }, {
      mode: "Advanced",
      label: b("inputActions.work")
     }].map(({
      mode: e,
      label: s
     }) => {
      let a = _ === e;
      return (0, t.jsxs)("button", {
       type: "button",
       disabled: th,
       "aria-pressed": a,
       "data-testid": "Express" === e ? "chat-mode-chat" : "chat-mode-work",
       onMouseDown: e => e.preventDefault(),
       onClick: () => tf(e),
       className: (0, n.P)("relative row-start-1 flex items-center justify-center gap-1 rounded-[7px] px-2 py-1 text-sm font-semibold transition-colors duration-fast ease-out-strong motion-reduce:transition-none", "Express" === e ? "col-start-1" : "col-start-2", a ? "text-default" : "text-palette-gray-600 hover:text-default", th && "cursor-not-allowed"),
       children: [s, "Advanced" === e && tj && ez && !T && !U && (0, t.jsx)(q.f, {
        size: "sm",
        "aria-hidden": !0,
        className: "absolute -right-2 -top-3 h-4 px-1.5 text-[10px]",
        "data-testid": "work-mode-new-badge",
        children: b("inputActions.new")
       }), "Advanced" === e && T && (0, t.jsx)(Q.f, {
        size: 12,
        "aria-hidden": !0,
        "data-testid": "work-mode-lock"
       })]
      }, e)
     })]
    })
   }),
   tN = (0, t.jsxs)(B.G, {
    onOpenChange: e => {
     e && (0, o.z)((0, r.K7)({
      Screen: O,
      SelectedChatMode: K
     }))
    },
    children: [(0, t.jsx)(B.X, {
     asChild: !0,
     className: "focus:outline-none",
     disabled: th,
     children: (0, t.jsx)(G.f, {
      variant: "ghost",
      size: "sm",
      className: "py-[6px] rounded-lg h-[28px] self-center",
      disabled: th,
      "data-testid": "chat-mode-dropdown-button",
      children: (0, t.jsx)(H.f, {
       "data-testid": "chat-mode-tooltip",
       caption: tb,
       children: (0, t.jsx)("span", {
        children: _
       })
      })
     })
    }), (0, t.jsx)(B.t, {
     children: (0, t.jsxs)(B.L, {
      align: "start",
      className: "z-[1000] flex flex-col items-start p-2 w-[260px]",
      children: [(0, t.jsx)(B.r, {
       onClick: () => tp("Express"),
       className: "flex gap-2 py-2 pl-3 pr-1 h-[56px] last:mb-0 first:mt-0 mx-0 w-full",
       "data-testid": "chat-mode-express",
       children: (0, t.jsxs)("div", {
        className: "flex flex-col gap-1",
        children: [(0, t.jsx)("p", {
         className: "text-sm font-semibold",
         children: b("inputActions.express")
        }), (0, t.jsx)("p", {
         className: "text-muted text-xs font-regular",
         children: b("inputActions.expressDescription")
        })]
       })
      }), (0, t.jsx)(B.r, {
       onClick: () => tp("Advanced"),
       className: "flex gap-2 py-2 pl-3 pr-1 h-[56px] last:mb-0 first:mt-0 mx-0 w-full",
       "data-testid": "chat-mode-advanced",
       children: (0, t.jsxs)("div", {
        className: "flex flex-col gap-1",
        children: [(0, t.jsx)("p", {
         className: "text-sm font-semibold",
         children: b("inputActions.advanced")
        }), (0, t.jsx)("p", {
         className: "text-muted text-xs font-regular",
         children: b("inputActions.advancedDescription")
        })]
       })
      })]
     })
    })]
   }),
   t_ = (0, t.jsx)(H.f, {
    "data-testid": "send-message-tooltip",
    caption: eH ? b("localUploads.sendBlockedByFailedFile") : b("inputActions.sendMessage"),
    children: (0, t.jsx)("span", {
     className: "flex ml-auto",
     children: (0, t.jsx)(V.f, {
      type: "submit",
      size: "sm",
      variant: "primary",
      shape: "circle",
      "aria-label": "Send message",
      disabled: c || eV || eH || e7 || U && "Advanced" === _,
      className: "w-8 h-8 flex-none",
      onClick: s,
      "data-testid": "chat-send-button",
      children: (0, t.jsx)(X.f, {
       size: 20
      })
     })
    })
   }),
   tk = (0, t.jsx)(H.f, {
    caption: b("inputActions.stopStreaming"),
    "data-testid": "stop-streaming-tooltip",
    children: (0, t.jsx)(V.f, {
     size: "sm",
     variant: "outlineNeutral",
     shape: "circle",
     "aria-label": "Stop streaming",
     className: "w-8 h-8 flex-none ml-auto",
     disabled: e7,
     "data-testid": "stop-streaming-button",
     onClick: () => {
      e7 || !p || ek.includes(p) || (eC([...ek, p]), x && (0, I.r)(ez ? e9 ?? tt : K, {
       sandboxAgentEnabled: ez
      }) ? eE({
       queryMessageUUID: x
      }) : x || ey.warn({
       eventName: "ChatStop_MissingQueryMessageUuid",
       attributes: {
        MessageUuid: p
       }
      }), (0, o.z)((0, r.WQ)({
       Screen: O,
       Expanded: W,
       ChatMessageUUID: p,
       SelectedChatMode: ez ? e9 ?? tt ?? "Chat" : K
      })))
     },
     children: (0, t.jsx)(Z.f, {
      size: 20
     })
    })
   });
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsxs)("div", {
    className: "flex w-full",
    children: [(0, t.jsxs)("div", {
     className: "flex gap-2 mr-auto",
     children: [e5 && (0, t.jsx)("input", {
      ref: $,
      type: "file",
      multiple: !0,
      accept: M.x,
      className: "hidden",
      "data-testid": "chat-local-file-input",
      onChange: e => {
       let t = Array.from(e.target.files ?? []);
       e.target.value = "", L(t, "os_picker"), i.current?.focus()
      }
     }), N && !e4 && e2 && td, (e6 || e5) && (0, t.jsxs)("div", {
      className: "relative self-center",
      children: [e6 && eO && "Advanced" === _ && (0, t.jsx)(ex.f, {
       updateChatConnectorsTutorial: tc
      }), (0, t.jsx)(eg.f, {
       disabled: e6 && !ez && "Express" === ts,
       chatMode: ts,
       trackingContext: {
        screen: O,
        expanded: W
       },
       integrations: e0,
       isGoogleDocsVisible: e2,
       hasConnectedGoogleDocs: eN,
       onAddGoogleDrive: tr,
       onAddFromGoogleDrive: to,
       isGoogleDriveTypeaheadEnabled: eT,
       listGoogleDriveFiles: tl,
       onSelectGoogleDriveFile: e => ti([e]),
       onToggleIntegration: (e, t) => {
        eQ.mutate({
         chatUuid: d,
         name: e,
         enabled: t
        })
       },
       onAddLocalFiles: e5 ? tx : void 0,
       isAddLocalFilesDisabled: "unavailable" === P || eS,
       addLocalFilesDisabledCaption: eS ? b("localUploads.approvalPending") : void 0,
       showConnectors: e6,
       onBeforeOAuthRedirect: () => {
        d && ei.f.setItem(et.T, d)
       },
       updateChatConnectorsTutorial: tc
      })]
     }), w && (ez ? !d && tw : tN)]
    }), (0, t.jsxs)("div", {
     className: "flex gap-2 ml-auto",
     children: [v && (0, t.jsx)(V.f, {
      type: "button",
      size: "sm",
      variant: "outlineNeutral",
      shape: "circle",
      "aria-label": "recording" === v.status ? "Stop dictation" : "Start dictation",
      disabled: "transcribing" === v.status || eI,
      className: "w-8 h-8 flex-none",
      onClick: v.onToggle,
      "data-testid": "chat-dictation-button",
      children: "recording" === v.status ? (0, t.jsx)(Z.f, {
       size: 20
      }) : (0, t.jsx)(Y.f, {
       size: 20
      })
     }), eI ? tk : t_]
    })]
   }), eW && (0, t.jsx)(ew, {
    onCancel: () => eK(!1),
    onConfirm: () => {
     for (let e of eq) "local" === e.source && eG(e.clientId);
     eK(!1), tu("Express")
    }
   })]
  })
 }

 function ew({
  onCancel: e,
  onConfirm: s
 }) {
  let a = (0, f.r)("otter-chat");
  return (0, t.jsx)(K.f, {
   "data-testid": "drop-local-files-dialog",
   title: a("localUploads.leaveWork.title"),
   size: "sm",
   onOpenChange: t => {
    t || e()
   },
   Footer: (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)(G.f, {
     variant: "outlineNeutral",
     version: "legacy",
     "data-testid": "drop-local-files-cancel",
     onClick: e,
     children: a("localUploads.leaveWork.cancel")
    }), (0, t.jsx)(G.f, {
     variant: "negative",
     "data-testid": "drop-local-files-confirm",
     onClick: s,
     children: a("localUploads.leaveWork.confirm")
    })]
   }),
   children: (0, t.jsx)(W.d, {
    children: a("localUploads.leaveWork.body")
   })
  })
 }
 var eN = e.i(743651),
  e_ = e.i(705147),
  ek = e.i(329358),
  eC = e.i(327617),
  eE = e.i(620368),
  ez = e.i(440377),
  eM = e.i(546691),
  eS = e.i(480882),
  eD = e.i(348629);

 function eA({
  label: e,
  icon: s,
  testId: a,
  onRemove: l,
  removeTestId: i,
  tooltip: r
 }) {
  let [o, c] = (0, h.useState)(!1), d = (0, h.useCallback)(e => {
   e && c(e.scrollWidth > e.clientWidth)
  }, []), u = (0, t.jsxs)(G.f, {
   "data-testid": a,
   dir: "auto",
   variant: "outlineNeutral",
   version: "legacy",
   className: (0, n.P)("relative h-[28px] max-w-[216px] rounded-full pr-6 text-xs font-semibold text-subtle", "[&_[data-icon=start]]:inline-flex [&_[data-icon=start]]:h-full [&_[data-icon=start]]:items-center [&_[data-icon=start]]:leading-none"),
   size: "sm",
   iconStart: s,
   children: [(0, t.jsx)("span", {
    ref: d,
    className: "block truncate",
    children: e
   }), (0, t.jsx)(eD.f, {
    "data-testid": i,
    className: "absolute right-1 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-secondary",
    size: 20,
    onClick: e => {
     e.preventDefault(), e.stopPropagation(), l()
    }
   })]
  });
  return o || r ? (0, t.jsx)(H.f, {
   side: "top",
   caption: r ?? e,
   children: u
  }) : u
 }
 var eT = e.i(157053),
  eF = e.i(536186),
  eI = e.i(586446),
  eU = e.i(619946),
  eR = e.i(939084),
  eP = e.i(663638);
 let eL = [{
  key: "mentions.companies",
  isConversation: !1
 }, {
  key: "mentions.people",
  isConversation: !1
 }, {
  key: "mentions.channels",
  isConversation: !1
 }, {
  key: "mentions.conversations",
  isConversation: !0
 }, {
  key: "mentions.folders",
  isConversation: !1
 }];

 function e$(e) {
  let {
   msgContext: s,
   onSelectMention: a,
   inputRef: l,
   hideAddContextLabel: i
  } = e, c = (0, f.r)("otter-chat"), p = (0, m.g)("people_tags_rollout", "enabled"), [x, g] = (0, h.useState)({
   channels: [],
   speeches: [],
   folders: [],
   companies: [],
   people: []
  }), v = (0, h.useRef)(null), j = (0, h.useRef)(null), [y, b] = (0, h.useState)(0), [w, N] = (0, h.useState)(!1), [_, k] = (0, h.useState)(""), C = (0, R.r)(), E = (0, u.y)(F.k), z = (0, h.useRef)("mouse"), {
   data: M,
   isFetching: S
  } = (0, d.f)((0, eR.f)({
   query: _.trim() || void 0,
   additionalOptions: {
    enabled: w
   }
  }));
  (0, h.useEffect)(() => {
   if (!M?.results) return;
   let {
    channels: e,
    speeches: t,
    folders: s,
    calendar_meeting_participant_organizations: a,
    calendar_meeting_participant_emails: n
   } = M.results, l = p ? n ?? [] : [];
   g({
    channels: (e ?? []).map(e => ({
     type: "channel",
     group_id: e.group_id,
     text: e.text ?? c("channel"),
     discoverability: e.discoverability ?? "workspace"
    })),
    speeches: (t ?? []).map(e => ({
     type: "speech",
     otid: e.otid,
     speech_id: e.speech_id,
     text: e.text ?? c("note"),
     start_time: e.start_time
    })),
    folders: (s ?? []).map(e => ({
     type: "folder",
     folder_id: e.folder_id,
     text: e.text ?? c("folder")
    })),
    companies: (a ?? []).map(e => ({
     type: "company",
     ...e
    })),
    people: l.map(e => ({
     type: "person",
     ...e,
     display_name: e.display_name || e.name
    }))
   })
  }, [M, p]);
  let D = (0, h.useMemo)(() => [...x.companies.slice(0, 6), ...x.people.slice(0, 6), ...x.channels.slice(0, 6), ...x.speeches.slice(0, 6), ...x.folders.slice(0, 6)], [x]),
   A = (0, h.useMemo)(() => D[y], [D, y]),
   T = (0, h.useMemo)(() => {
    let e = x.channels.length > 0 || x.companies.length > 0 || x.people.length > 0;
    return 0 === x.channels.length && 0 === x.companies.length && 0 === x.people.length && x.speeches.length > 0 && x.folders.length > 0 || e && x.speeches.length > 0 && x.folders.length > 0
   }, [x]);
  (0, h.useEffect)(() => {
   if (!w) return;
   let e = requestAnimationFrame(() => {
    v.current?.focus()
   });
   return () => cancelAnimationFrame(e)
  }, [w]), (0, h.useEffect)(() => {
   w && b(0)
  }, [w, x]), (0, h.useEffect)(() => {
   if (A) {
    let e;
    switch (A.type) {
     case "channel":
      e = `channel-${A.group_id}`;
      break;
     case "company":
      e = `company-${A.name}`;
      break;
     case "person":
      e = `person-${A.name}`;
      break;
     case "speech":
      e = `speech-${A.speech_id}`;
      break;
     case "folder":
      e = `folder-${A.folder_id}`
    }
    if (e) {
     let t = document.getElementById(e);
     t && t.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
     })
    }
   }
  }, [A]), (0, h.useEffect)(() => {
   if (!w) return;
   let e = () => {
    N(!1), I()
   };
   return window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
  }, [w]);
  let I = () => {
   setTimeout(() => {
    l.current?.focus()
   }, 20)
  };
  return (0, t.jsxs)(B.G, {
   open: w,
   onOpenChange: e => {
    N(e), e ? (k(""), (0, o.z)((0, r.JN)({
     Screen: C,
     Expanded: E
    }))) : I()
   },
   children: [(0, t.jsx)(H.f, {
    caption: c("mentions.tooltip"),
    children: (0, t.jsx)(B.X, {
     asChild: !0,
     children: (0, t.jsx)(G.f, {
      "data-testid": "add-context",
      variant: "outlineNeutral",
      version: "legacy",
      className: "text-xs font-semibold text-subtle rounded-full h-[28px]",
      iconStart: (0, t.jsx)(eI.f, {
       size: 20
      }),
      size: "sm",
      children: 0 === s.length && !i && c("mentions.addContext")
     })
    })
   }), (0, t.jsx)(B.t, {
    children: (0, t.jsxs)(B.L, {
     ref: j,
     align: "start",
     className: "z-[1000] w-[280px] h-[330px] overflow-y-auto otter-scrollbar",
     onMouseMove: () => {
      z.current = "mouse"
     },
     children: [(0, t.jsxs)("div", {
      className: "flex flex-row items-center w-full h-[48px] gap-2 px-5 py-2",
      children: [(0, t.jsx)(eU.f, {
       size: 20
      }), (0, t.jsx)(eT.f, {
       ref: v,
       value: _,
       placeholder: c("mentions.searchPlaceholder"),
       className: "w-full text-sm font-regular placeholder:text-muted text-default [&>div]:border-0 [&_input]:!pl-0 [&_input]:!pr-0",
       inputClassName: "[[data-input][data-focus-visible]~&]:!outline-none ",
       onChange: e => k(e.target.value),
       onKeyDown: e => {
        if ("ArrowDown" === e.key) e.preventDefault(), z.current = "keyboard", y < D.length - 1 && b(y + 1);
        else if ("ArrowUp" === e.key) e.preventDefault(), z.current = "keyboard", y > 0 ? b(y - 1) : j.current?.scrollTo({
         top: 0,
         behavior: "smooth"
        });
        else if ("Enter" === e.key) {
         if (A) {
          let e = (0, R.Y)(A);
          e && (s.some(t => t.context_id === e) || (a(A), (0, o.z)((0, r.VF)({
           Screen: C,
           Expanded: E,
           MentionedEntity: A.type,
           Count: s.length + 1
          })))), N(!1), I()
         }
        } else "Escape" === e.key && (N(!1), I())
       }
      })]
     }), (0, t.jsx)(B.U, {
      className: "m-0"
     }), S ? (0, t.jsx)("div", {
      className: "flex flex-col p-2 gap-1",
      children: eL.filter(e => "mentions.people" !== e.key || p).map(({
       key: e,
       isConversation: s
      }) => (0, t.jsxs)("div", {
       className: "flex flex-col gap-[2px]",
       children: [(0, t.jsx)("div", {
        className: "h-[32px] pl-3 pr-[2px] py-2 text-xs font-semibold text-muted",
        children: c(e)
       }), Array.from({
        length: 2
       }).map((e, a) => s ? (0, t.jsxs)("div", {
        className: "flex flex-col justify-center pl-3 h-[54px] gap-1",
        children: [(0, t.jsx)(eF.y, {
         size: "sm",
         className: a % 2 == 0 ? "w-3/5" : "w-2/4"
        }), (0, t.jsx)(eF.y, {
         size: "sm",
         className: "w-1/4"
        })]
       }, a) : (0, t.jsxs)("div", {
        className: "flex items-center gap-3 pl-3 h-[32px]",
        children: [(0, t.jsx)(eF.l, {
         className: "!w-5 !h-5 !min-w-0 rounded"
        }), (0, t.jsx)(eF.y, {
         size: "sm",
         className: a % 2 == 0 ? "w-2/5" : "w-3/5"
        })]
       }, a))]
      }, e))
     }) : (0, t.jsxs)(t.Fragment, {
      children: [x.companies.length > 0 && (0, t.jsxs)("div", {
       className: "flex flex-col items-start gap-[2px] p-2",
       children: [(0, t.jsx)("div", {
        className: "h-[32px] pl-3 pr-[2px] py-2 text-xs font-semibold text-muted",
        children: c("mentions.companies")
       }), x.companies.slice(0, 6).map(e => (0, t.jsxs)("div", {
        role: "button",
        tabIndex: 0,
        id: `company-${e.name}`,
        className: (0, n.P)("w-full h-[32px] min-h-[32px] flex items-center gap-3 pl-3 pr-[2px] m-0 rounded-md text-default text-sm font-regular overflow-hidden scroll-mb-3 scroll-mt-3", A?.type === "company" && A.name === e.name && "bg-default-hover"),
        onClick: () => {
         s.some(t => t.context_id === e.name) || (a(e), (0, o.z)((0, r.VF)({
          Screen: C,
          Expanded: E,
          MentionedEntity: "company",
          Count: s.length + 1
         }))), N(!1), I()
        },
        onMouseMove: () => {
         "keyboard" !== z.current && b(x.companies.findIndex(t => t.name === e.name))
        },
        children: [(0, t.jsx)(V.f, {
         variant: "ghost",
         shape: "square",
         className: "w-5 h-5",
         children: (0, t.jsx)(ek.f, {
          size: 20
         })
        }), (0, t.jsx)("span", {
         className: "truncate w-full",
         children: e.name
        })]
       }, e.name))]
      }), x.people.length > 0 && (0, t.jsxs)("div", {
       className: "flex flex-col items-start gap-[2px] p-2",
       children: [(0, t.jsx)("div", {
        className: "h-[32px] pl-3 pr-[2px] py-2 text-xs font-semibold text-muted",
        children: c("mentions.people")
       }), x.people.slice(0, 6).map(e => (0, t.jsxs)("div", {
        role: "button",
        tabIndex: 0,
        id: `person-${e.name}`,
        className: (0, n.P)("w-full h-[32px] min-h-[32px] flex items-center gap-3 pl-3 pr-[2px] m-0 rounded-md text-default text-sm font-regular overflow-hidden scroll-mb-3 scroll-mt-3", A?.type === "person" && A.name === e.name && "bg-default-hover"),
        onClick: () => {
         s.some(t => t.context_id === e.name) || (a(e), (0, o.z)((0, r.VF)({
          Screen: C,
          Expanded: E,
          MentionedEntity: "person",
          Count: s.length + 1
         }))), N(!1), I()
        },
        onMouseMove: () => {
         if ("keyboard" !== z.current) {
          let t = x.people.findIndex(t => t.name === e.name);
          b(x.companies.slice(0, 6).length + t)
         }
        },
        children: [(0, t.jsx)(V.f, {
         variant: "ghost",
         shape: "square",
         className: "w-5 h-5",
         children: (0, t.jsx)(ez.f, {
          size: 20
         })
        }), (0, t.jsx)("span", {
         className: "truncate w-full",
         children: (0, R.U)(e)
        })]
       }, e.name))]
      }), x.channels.length > 0 && (0, t.jsxs)("div", {
       className: "flex flex-col items-start gap-[2px] p-2",
       children: [(0, t.jsx)("div", {
        className: "h-[32px] pl-3 pr-[2px] py-2 text-xs font-semibold text-muted",
        children: c("mentions.channels")
       }), x.channels.slice(0, 6).map(e => (0, t.jsxs)("div", {
        role: "button",
        tabIndex: 0,
        id: `channel-${e.group_id}`,
        className: (0, n.P)("w-full h-[32px] min-h-[32px] flex items-center gap-3 pl-3 pr-[2px] m-0 rounded-md text-default text-sm font-regular overflow-hidden scroll-mb-3 scroll-mt-3", A?.type === "channel" && A.group_id === e.group_id && "bg-default-hover"),
        onClick: () => {
         s.some(t => t.context_id === e.group_id) || (a(e), (0, o.z)((0, r.VF)({
          Screen: C,
          Expanded: E,
          MentionedEntity: "channel",
          Count: s.length + 1
         }))), N(!1), I()
        },
        onMouseMove: () => {
         if ("keyboard" !== z.current) {
          let t = x.channels.findIndex(t => t.group_id === e.group_id);
          b(x.companies.slice(0, 6).length + x.people.slice(0, 6).length + t)
         }
        },
        children: [(0, t.jsx)(V.f, {
         variant: "ghost",
         shape: "square",
         className: "w-5 h-5",
         children: "private" === e.discoverability ? (0, t.jsx)(Q.f, {
          size: 20
         }) : (0, t.jsx)(eE.f, {
          size: 20
         })
        }), (0, t.jsx)("span", {
         className: "truncate w-full",
         children: e.text
        })]
       }, e.group_id))]
      }), (x.channels.length > 0 || x.companies.length > 0) && (x.speeches.length > 0 || x.folders.length > 0) && (0, t.jsx)(B.U, {
       className: "m-0"
      }), x.speeches.length > 0 && (0, t.jsxs)("div", {
       className: "flex flex-col items-start gap-[2px] p-2",
       children: [(0, t.jsx)("div", {
        className: "h-[32px] pl-3 pr-[2px] py-2 text-xs font-semibold text-muted",
        children: c("mentions.conversations")
       }), x.speeches.slice(0, 6).map(e => {
        let [l, i] = (0, eP.b)(1e3 * Number(e.start_time));
        return (0, t.jsx)("div", {
         role: "button",
         tabIndex: 0,
         id: `speech-${e.speech_id}`,
         className: (0, n.P)("w-full h-[54px] pl-3 py-[6px] pr-[2px] m-0 rounded-md scroll-mb-3 scroll-mt-3", A?.type === "speech" && A.speech_id === e.speech_id && "bg-default-hover"),
         onClick: () => {
          s.some(t => t.context_id === e.otid) || (a(e), (0, o.z)((0, r.VF)({
           Screen: C,
           Expanded: E,
           MentionedEntity: "speech",
           Count: s.length + 1
          }))), N(!1), I()
         },
         onMouseMove: () => {
          if ("keyboard" !== z.current) {
           let t = x.speeches.findIndex(t => t.speech_id === e.speech_id);
           b(x.companies.slice(0, 6).length + x.people.slice(0, 6).length + x.channels.slice(0, 6).length + t)
          }
         },
         children: (0, t.jsxs)("div", {
          className: "flex flex-col justify-center items-start gap-[2px] overflow-hidden w-full",
          children: [(0, t.jsx)("span", {
           className: "text-default text-sm font-regular truncate w-full",
           children: e.text || c("note")
          }), (0, t.jsxs)("span", {
           className: "text-subtle text-xs font-regular",
           children: [l, " ", i]
          })]
         })
        }, e.speech_id)
       })]
      }), T && (0, t.jsx)(B.U, {
       className: "m-0"
      }), x.folders.length > 0 && (0, t.jsxs)("div", {
       className: "flex flex-col items-start gap-[2px] p-2",
       children: [(0, t.jsx)("div", {
        className: "h-[32px] pl-3 pr-[2px] py-2 text-xs font-semibold text-muted",
        children: c("mentions.folders")
       }), x.folders.slice(0, 6).map(e => (0, t.jsxs)("div", {
        role: "button",
        tabIndex: 0,
        id: `folder-${e.folder_id}`,
        className: (0, n.P)("w-full h-[32px] min-h-[32px] flex items-center gap-3 pl-3 pr-[2px] m-0 rounded-md text-default text-sm font-regular overflow-hidden scroll-mb-3 scroll-mt-3", A?.type === "folder" && A.folder_id === e.folder_id && "bg-default-hover"),
        onClick: () => {
         s.some(t => t.context_id === e.folder_id) || (a(e), (0, o.z)((0, r.VF)({
          Screen: C,
          Expanded: E,
          MentionedEntity: "folder",
          Count: s.length + 1
         }))), N(!1), I()
        },
        onMouseMove: () => {
         if ("keyboard" !== z.current) {
          let t = x.folders.findIndex(t => t.folder_id === e.folder_id);
          b(x.companies.slice(0, 6).length + x.people.slice(0, 6).length + x.channels.slice(0, 6).length + x.speeches.slice(0, 6).length + t)
         }
        },
        children: [(0, t.jsx)(V.f, {
         variant: "ghost",
         shape: "square",
         className: "w-5 h-5",
         children: (0, t.jsx)(eC.f, {
          size: 20
         })
        }), (0, t.jsx)("span", {
         className: "truncate w-full",
         children: e.text
        })]
       }, e.folder_id))]
      })]
     })]
    })
   })]
  })
 }
 let eO = ({
  context: e
 }) => {
  let s, a = (0, R.r)(),
   n = (0, u.y)(F.k),
   [l, i] = (0, u.q)(F.j);
  switch (e.type) {
   case "channel":
    s = (0, t.jsx)(eE.f, {
     size: 20
    });
    break;
   case "speech":
    s = (0, t.jsx)(e_.f, {
     size: 20
    });
    break;
   case "folder":
    s = (0, t.jsx)(eC.f, {
     size: 20
    });
    break;
   case "company":
    s = (0, t.jsx)(ek.f, {
     size: 20
    });
    break;
   case "person":
    s = (0, t.jsx)(ez.f, {
     size: 20
    })
  }
  return (0, t.jsx)(eA, {
   label: e.display_label ?? "",
   icon: s,
   testId: "input-context",
   onRemove: () => {
    (0, o.z)((0, r._w)({
     Screen: a,
     Expanded: n,
     MentionedEntity: e.type,
     Count: l.length - 1
    })), i(l.filter(t => t.context_id !== e.context_id))
   }
  })
 };

 function eq({
  attachment: e
 }) {
  let s = (0, C.f)(),
   a = (0, f.r)("otter-chat.attachments"),
   n = (0, eS.s)({
    mimeType: e.mimeType,
    fileName: e.name
   }),
   l = (0, eS.L)({
    mimeType: e.mimeType,
    fileName: e.name
   }) ?? a(`fileTypes.${n}`),
   i = a(`sources.${e.source}`),
   r = e.size ? (0, eS.E)(Number(e.size)) : void 0;
  return (0, t.jsx)(eA, {
   label: e.name,
   icon: (0, t.jsx)("span", {
    className: "flex items-center justify-center p-1",
    children: "error" === e.status || e.error ? (0, t.jsx)(eM.f, {
     size: 16,
     className: "text-negative",
     "data-testid": "attachment-context-pill-error"
    }) : e.isLoading ? (0, t.jsx)(eN.f, {
     size: "xsm",
     className: "h-4 w-4",
     "data-testid": "attachment-context-pill-loading"
    }) : (0, t.jsx)(eS.K, {
     fileType: n,
     size: 16,
     testId: "attachment-context-pill-icon"
    })
   }),
   testId: "attachment-context-pill",
   removeTestId: "attachment-context-pill-remove",
   tooltip: (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)("span", {
     children: e.name
    }), (0, t.jsx)("span", {
     children: r ? a("sourceDetails", {
      type: l,
      size: r,
      source: i
     }) : a("sourceDetailsNoSize", {
      type: l,
      source: i
     })
    }), ("error" === e.status || e.error) && (0, t.jsx)("span", {
     className: "text-negative",
     children: a("unusable")
    })]
   }),
   onRemove: () => {
    s(e.clientId)
   }
  })
 }

 function eG(e) {
  let {
   inputRef: s
  } = e, [a, n] = (0, u.q)(F.j), l = (0, u.y)(F.$), i = (0, m.f)("chat_drive_typeahead") ? l : [];
  return (0, t.jsxs)("div", {
   className: "flex flex-wrap gap-2",
   children: [(0, t.jsx)(e$, {
    inputRef: s,
    msgContext: a,
    hideAddContextLabel: i.length > 0,
    onSelectMention: e => {
     n([...a, (0, R.I)(e)])
    }
   }), a.map(e => (0, t.jsx)(eO, {
    context: e
   }, e.context_id)), i.map(e => (0, t.jsx)(eq, {
    attachment: e
   }, e.clientId))]
  })
 }

 function eW(e, t) {
  (0, c.L)(s => {
   let a = Object.getOwnPropertyDescriptor(s.HTMLTextAreaElement.prototype, "value")?.set;
   a?.call(e, t)
  }), e.dispatchEvent(new Event("input", {
   bubbles: !0
  }))
 }
 e.s(["f", 0, function({
  onNewSession: e,
  inputRef: c,
  lastMessageUUID: q,
  lastMessageQueryUUID: G,
  isActivelyStreaming: W
 }) {
  let K, B = (0, f.r)("otter-chat"),
   V = (0, u.y)(F.W),
   H = (0, u.f)(),
   {
    postMessage: X
   } = (0, _.f)(),
   Q = (0, u.y)(F.$),
   Y = (0, C.f)(),
   J = Q.some(e => e.isLoading),
   Z = Q.some(e => "error" === e.status || !!e.error),
   ee = (0, R.r)(),
   et = (0, u.y)(F.k),
   [es, ea] = (0, u.q)(F.j),
   [en, el] = (0, u.q)(F.N),
   ei = (0, E.h)(V?.thread_uuid),
   er = (0, E.O)(V?.thread_uuid),
   eo = (0, E.b)(),
   {
    regenerateResponse: ec
   } = (0, k.f)(),
   ed = (0, N.f)(V?.thread_uuid),
   eu = (0, m.f)("chat_sandbox_agent"),
   ep = (0, m.f)("chat_drive_typeahead"),
   ef = (0, m.f)("chat_input_dictation"),
   {
    showContextSelector: eh,
    showAddFiles: em,
    showMic: ex,
    showInputPlaceholder: eg
   } = (0, y.K)(),
   {
    isWorkModePendingPlan: ev
   } = (0, z.f)(),
   ej = (0, I.o)(ei, {
    useChatWorkModes: eu
   }),
   ey = (0, A.f)(V?.thread_uuid),
   ew = (0, D.f)(),
   eN = (0, T.H)(),
   {
    captureChatMode: e_,
    trackLocalFileFailure: ek
   } = (0, S.f)(),
   eC = (0, u.F)(F.u),
   eE = B("input.placeholderWork"),
   ez = B("input.placeholder");
  eg && (K = "work" === ej ? eE : ez);
  let eM = (0, h.useRef)(null),
   [eS, eD] = (0, h.useState)(!1),
   eA = em && "off" !== ey,
   eT = em && ("ready" === ey || "needsSwitch" === ey),
   eF = (e, t) => {
    !eT || 0 === e.length || ("needsSwitch" !== ey || eM.current?.()) && ew(e, t)
   },
   [eI, eU] = (0, h.useState)(!1),
   eR = (0, u.F)(F.o),
   [eP, eL] = (0, h.useState)(!1),
   [e$, eO] = (0, h.useState)(""),
   [eq, eK] = (0, h.useState)(0),
   eB = (0, h.useRef)(null),
   eV = (0, h.useRef)(!1),
   [eH, eX] = (0, h.useState)([]),
   [eQ, eY] = (0, u.q)(F.L),
   eJ = (0, h.useRef)(eQ),
   eZ = !eQ.trim(),
   [e0, e1] = (0, h.useState)(void 0),
   e2 = (0, h.useRef)(null),
   {
    data: e3,
    isLoading: e4
   } = (0, d.f)((0, g.f)()),
   e6 = e3?.max_chat_input_char_limit,
   e5 = (0, p.usePathname)(),
   e8 = (0, j.e)(),
   e9 = (0, u.y)((0, v.B)(e8)),
   e7 = (0, m.f)("stop_chat_response_streaming_web"),
   te = (0, u.y)(F.P),
   tt = (0, b.f)(e2),
   [ts, ta] = (0, h.useState)(!1);
  (0, h.useEffect)(() => {
   if (0 === tt) return;
   ta(!1);
   let e = requestAnimationFrame(() => ta(!0));
   return () => cancelAnimationFrame(e)
  }, [tt]), (0, h.useEffect)(() => {
   if (!en) return;
   let e = e2.current;
   e && (eY(en.text), eW(e, en.text), e.focus(), e.setSelectionRange(e.value.length, e.value.length))
  }, [en, eY]), (0, h.useEffect)(() => {
   let e = setTimeout(() => {
    c.current && c.current.focus({
     preventScroll: !0
    })
   }, 50);
   return () => clearTimeout(e)
  }, [V?.thread_uuid, et, e9, e5, te, en]);
  let tn = (0, h.useRef)([]),
   tl = (0, h.useRef)(0),
   ti = (0, h.useCallback)(e => {
    let t = tn.current;
    if (tn.current = e, e.length > t.length)
     for (let s of e.filter(e => !t.includes(e))) {
      let e = (0, L.N)(s, eH);
      e && (es.some(t => t.context_id === e.context_id) || (ea(t => [...t, e]), (0, o.z)((0, r.VF)({
       Screen: ee,
       Expanded: et,
       MentionedEntity: e.type,
       Count: es.length + 1
      }))))
     }
   }, [eH, ea]),
   tr = (0, h.useCallback)(() => e2.current?.value ?? "", []),
   to = (0, h.useCallback)(e => {
    if (e4) return e1(""), !1;
    let t = e.replace(/[\r\n]/g, "").trim();
    if (!t) return e1(""), el(void 0), !1;
    if (!e6) return e1(""), !1;
    if (t.length > e6) {
     e1(B("input.maxLength", {
      max: e6
     }));
     let e = Date.now();
     return e - tl.current > 1e4 && (tl.current = e, (0, P.v)({
      chatInputEventType: "InvalidLength",
      numCharacters: t.length
     })), !1
    }
    return e1(void 0), !0
   }, [e4, e6]),
   tc = (0, h.useRef)(!1),
   td = (0, h.useRef)(() => {}),
   tu = (0, h.useRef)(null),
   tp = (0, w.J)({
    onTranscript: e => {
     tu.current = e
    },
    onError: e => {
     (0, o.z)((0, r.Td)({
      Screen: ee,
      SelectedChatMode: eo
     })), tc.current = !1, (0, a.a)((0, t.jsx)(l.F, {
      showCloseIcon: !0,
      description: e
     }))
    }
   }),
   tf = (0, h.useCallback)(() => {
    if (J || Z || er || ev && "Advanced" === ei) return;
    let s = tr();
    if (!to(s)) return;
    let n = s.trim();
    eY(""), e1(""), e2.current && (e2.current.value = "", e2.current.style.height = "auto");
    let i = V?.thread_uuid ?? crypto.randomUUID();
    if (V || e(i), en) ec({
     mode: ej,
     queryMessageUUID: en.uuid,
     editedText: n.trim()
    }), el(void 0);
    else {
     let e = H.get(F.$).some(e => "local" === e.source),
      s = e_();
     X(i, n.trim()).catch(r => {
      let o = H.get(F.W)?.thread_uuid === i,
       c = e2.current?.value === "" && "" === H.get(F.L);
      o && c && e2.current && (eY(n), eW(e2.current, n));
      let d = r instanceof x.a ? String(r.code) : void 0;
      ("attachment_storage_pending" === d || "attachment_rejected" === d) && eN();
      let u = "86" === d;
      u && eC(!0), e && ek("send", u ? "feature_disabled" : "send_unclassified", s);
      let p = "attachment_storage_pending" === d ? B("localUploads.sendErrors.processing") : "attachment_rejected" === d ? B("localUploads.sendErrors.rejected") : "attachment_access_denied" === d ? B("localUploads.sendErrors.accessDenied") : "attachment_limits_exceeded" === d ? B("localUploads.sendErrors.limits") : u ? B("localUploads.sendErrors.featureDisabled") : B("localUploads.sendErrors.failed");
      (0, a.a)((0, t.jsx)(l.F, {
       showCloseIcon: !0,
       description: p
      }))
     })
    }(0, o.z)((0, r.sO)({
     Screen: ee,
     Expanded: et,
     EnabledIntegrationList: ed,
     SelectedChatMode: eo
    }))
   }, [J, Z, er, ev, tr, V, e, X, ee, et, eY, to, en, ed, ei, ej, ec, el, eo, e_, eN, eC, H, ek]);
  td.current = tf;
  let th = "idle" !== tp.status;
  (0, h.useEffect)(() => {
   if ("idle" !== tp.status) return;
   let e = tu.current;
   if (null === e) return;
   tu.current = null;
   let t = e2.current;
   if (t && e) {
    let s = t.value;
    eW(t, s ? `${s.trimEnd()} ${e}` : e), t.focus(), t.setSelectionRange(t.value.length, t.value.length)
   }
   tc.current && (tc.current = !1, td.current())
  }, [tp.status]);
  let tm = (0, h.useCallback)(() => {
    if ("idle" !== tp.status) {
     (0, o.z)((0, r.e8)({
      Screen: ee,
      SelectedChatMode: eo
     })), tc.current = !0, tp.stop();
     return
    }
    tf()
   }, [tp.status, tp.stop, tf, ee, eo]),
   tx = (0, h.useCallback)(() => {
    "recording" === tp.status && (0, o.z)((0, r.Rz)({
     Screen: ee,
     SelectedChatMode: eo
    })), tp.toggle()
   }, [tp.status, tp.toggle, ee, eo]),
   tg = (0, h.useCallback)(e => {
    eY(e), to(e)
   }, [eY, to]);
  return (0, h.useEffect)(() => {
   let e = e2.current?.value ?? "";
   e.trim().length > 0 && to(e)
  }, [e4, e6, to]), (0, h.useEffect)(() => {
   eK(0)
  }, [e$]), (0, h.useLayoutEffect)(() => {
   eP && (0, U.G)(eB.current, eq)
  }, [eP, eq, eH]), (0, h.useLayoutEffect)(() => {
   let e = e2.current;
   e?.value && (e.style.height = "auto", e.style.height = `${e.scrollHeight}px`, e.style.overflowY = e.scrollHeight > 300 ? "auto" : "hidden", e.setSelectionRange(e.value.length, e.value.length))
  }, []), (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsxs)("div", {
    className: (0, n.P)("flex flex-col justify-center items-start pl-4 pr-3 py-3 gap-4 rounded-xl bg-default border text-default z-10", (eI || eS) && "border-primary-strong shadow-[0_0_0_3px_#D5E7FB] dark:shadow-[0_0_0_3px_theme(backgroundColor.palette.blue.400)]", ts && "chat-input-prefill-pulse"),
    "data-testid": "chat-input-composer",
    onDragEnter: e => {
     eA && (0, M.c)(e.dataTransfer) && (e.preventDefault(), eD(eT))
    },
    onDragOver: e => {
     eA && (0, M.c)(e.dataTransfer) && (e.preventDefault(), e.dataTransfer.dropEffect = eT ? "copy" : "none")
    },
    onDragLeave: e => {
     e.currentTarget.contains(e.relatedTarget) || eD(!1)
    },
    onDrop: e => {
     eA && (0, M.c)(e.dataTransfer) && (e.preventDefault(), eD(!1), eF(Array.from(e.dataTransfer.files), "drag"))
    },
    onAnimationEnd: e => {
     "chat-input-prefill-pulse-keyframes" === e.animationName && ta(!1)
    },
    "data-tutorial": "sample-speech-step-1",
    "data-canvas-chat-target": "",
    children: [eh && (0, t.jsx)(eG, {
     inputRef: c
    }), Q.length > 0 && !ep && (0, t.jsxs)("div", {
     className: "relative -mx-3 w-full",
     children: [(0, t.jsx)("div", {
      className: "flex gap-2 overflow-x-auto px-3",
      style: {
       scrollbarWidth: "none"
      },
      children: Q.map(e => (0, t.jsx)(O.f, {
       fileName: e.name,
       mimeType: e.mimeType,
       isLoading: e.isLoading,
       hasError: "error" === e.status || !!e.error,
       fileUrl: e.url || "",
       onRemove: () => Y(e.clientId)
      }, e.clientId))
     }), (0, t.jsx)("div", {
      className: "pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient--90deg from-transparent to-default"
     }), (0, t.jsx)("div", {
      className: "pointer-events-none absolute inset-y-0 right-0 w-4 bg-gradient--90deg from-default to-transparent"
     })]
    }), th && (0, t.jsx)($.f, {
     stream: tp.stream,
     isTranscribing: "transcribing" === tp.status
    }), (0, t.jsxs)(s.F, {
     trigger: "@",
     className: (0, n.P)("flex-1 w-full text-sm", th && "hidden", "[&_[data-tag]]:rounded-sm [&_[data-tag]]:bg-palette-blue-100 [&_[data-tag]]:p-[0.5px] [&_[data-tag]]:text-palette-blue-800"),
     inputValue: eQ,
     onInputValueChange: tg,
     open: eP,
     onOpenChange: e => {
      e && (eV.current || !eh) || (eL(e), e ? eK(0) : (eV.current = !0, eO("")))
     },
     onValueChange: ti,
     onFilter: (e, t) => (eO(t), e),
     children: [(0, t.jsx)(s.e, {
      placeholder: K,
      className: (0, n.P)("w-full p-0 border-0 bg-transparent outline-none resize-none overflow-hidden min-h-[24px] max-h-[300px]", "placeholder:text-muted"),
      asChild: !0,
      children: (0, t.jsx)("textarea", {
       ref: e => {
        e2.current = e, c && (c.current = e)
       },
       rows: 1,
       "aria-label": K ? void 0 : B("input.ariaLabel"),
       "data-testid": "chat-input",
       defaultValue: eJ.current,
       onInput: e => {
        let t = e.target;
        e.nativeEvent instanceof InputEvent && e.nativeEvent.data?.includes("@") && (eV.current = !1), t.style.height = "auto", t.style.height = `${t.scrollHeight}px`, t.scrollHeight > 300 ? t.style.overflowY = "auto" : t.style.overflowY = "hidden", tg(t.value)
       },
       onPaste: e => {
        let t = Array.from(e.clipboardData.files);
        if (t.length > 0 && eT) {
         e.preventDefault(), eF(t, "paste");
         return
        }
        let s = e.currentTarget,
         a = e.clipboardData.getData("text");
        a.includes("@") && (eV.current = !1), tg(s.value.slice(0, s.selectionStart) + a + s.value.slice(s.selectionEnd))
       },
       onFocus: () => eU(!0),
       onBlur: () => eU(!1),
       onClick: () => eR(!0),
       onKeyDown: (0, i.E)(e => {
        if ("@" === e.key && (eV.current = !1), eP && ("ArrowDown" === e.key || "ArrowUp" === e.key)) {
         e.preventDefault();
         let t = (0, U.R)(eB.current, "ArrowDown" === e.key ? 1 : -1);
         (0, U.G)(eB.current, t), eK(t);
         return
        }
        if ("Enter" === e.key && !e.shiftKey) {
         if (e.preventDefault(), e.stopPropagation(), eP) return void(0, U.M)(eB.current, eq);
         e.target.value?.trim() && void 0 === e0 && !W && tm()
        }
       })
      })
     }), eh && (0, t.jsx)(s.z, {
      children: (0, t.jsx)(s.c, {
       ref: eB,
       className: "z-[1000] min-w-[280px] max-w-[400px] max-h-[330px] bg-default shadow-lg rounded-lg border border-subtle overflow-y-auto otter-scrollbar",
       align: "start",
       children: (0, t.jsx)(L.F, {
        filterTerm: e$,
        enabled: eP,
        onItemsLoad: eX
       })
      })
     })]
    }), (0, t.jsx)(eb, {
     inputRef: c,
     handleSubmit: tm,
     isSendButtonDisabled: eZ && "idle" === tp.status || er || void 0 !== e0 && ("" !== e0 || "idle" === tp.status) || !e7 && W,
     chatSessionUUID: V?.thread_uuid,
     lastMessageUUID: q,
     lastMessageQueryUUID: G,
     isActivelyStreaming: W,
     dictation: ef && ex ? {
      status: tp.status,
      onToggle: tx
     } : void 0,
     switchToWorkForUploadRef: eM
    })]
   }), e0 && (0, t.jsx)("div", {
    className: (0, n.P)("text-xs mt-1 text-negative min-h-4", e0 ? "visible" : "invisible"),
    children: e0
   })]
  })
 }], 136021);
 var eK = e.i(972065),
  eB = e.i(659334),
  eV = e.i(820585),
  eH = e.i(34337),
  eX = e.i(850091),
  eQ = e.i(356161),
  eY = e.i(594565);
 e.s(["f", 0, function() {
  let {
   readyState: e
  } = (0, eB.G)(), t = (0, eY.f)(), s = (0, h.useRef)(!1), a = (0, h.useRef)(!1);
  (0, h.useEffect)(() => {
   let e = (0, eV.f)();
   return (0, eH.W)(s => {
    (0, eX.Q)(e, s, t)
   })
  }, [t]), (0, h.useEffect)(() => {
   if (e !== eK.ReadyState.OPEN) {
    s.current && (a.current = !0);
    return
   }
   if (s.current) {
    if (!a.current) return
   } else s.current = !0;
   a.current = !1;
   let n = (0, eV.f)();
   for (let e of n.get(F.$).flatMap(e => "local" === e.source && e.isLoading && e.fileId ? [e.fileId] : []))(0, eQ.M)(e).then(s => {
    (0, T.X)(n, e, s, t)
   }, () => {})
  }, [e, t])
 }], 341438)
}]);

//# sourceMappingURL=1pljuu4o7w75q.js.map