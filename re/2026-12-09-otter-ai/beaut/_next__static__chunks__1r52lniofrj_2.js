(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 287240, e => {
 "use strict";
 var t = e.i(888009),
  s = e.i(453484),
  a = e.i(819181);
 e.s(["f", 0, function({
  status: e,
  className: n,
  "data-testid": r
 }) {
  return (0, a.y)(e) ? (0, t.jsx)("span", {
   "data-testid": r,
   className: (0, s.P)("size-1.5 rounded-full", "needs_input" === e ? "bg-warning" : "bg-primary", n),
   "aria-hidden": !0
  }) : null
 }])
}, 130078, e => {
 "use strict";
 var t = e.i(832531),
  s = e.i(146524),
  a = e.i(469171),
  n = e.i(240326),
  r = e.i(819181),
  i = e.i(659334),
  l = e.i(484884);
 e.s(["f", 0, function({
  enabled: e = !0
 } = {}) {
  let o = (0, a.f)("chat_sandbox_agent") && e;
  ! function({
   enabled: e = !0
  } = {}) {
   let {
    data: t
   } = (0, i.G)(), {
    updateSessionStatus: a
   } = (0, l.f)();
   (0, s.useEffect)(() => {
    if (!e || !(t && "object" == typeof t && "chat_session" === t.type && "status" === t.action && "string" == typeof t.message?.thread_uuid && "string" == typeof t.message?.session_status)) return;
    let {
     thread_uuid: s,
     session_status: n,
     last_activity_at: r
    } = t.message;
    a(s, n, {
     last_activity_at: r
    })
   }, [e, t, a])
  }({
   enabled: o
  });
  let {
   data: d
  } = (0, t.f)((0, n.f)({
   enabled: o
  }));
  return (0, s.useMemo)(() => {
   if (o && d?.sessions) return (0, r.U)(d.sessions.map(e => e.session_status))
  }, [d?.sessions, o])
 }], 130078)
}, 828738, e => {
 "use strict";
 var t = e.i(423997),
  s = e.i(472293),
  a = e.i(333946);
 let n = ["chat-sessions"];
 e.s(["f", 0, function() {
  return (0, t.f)((0, a.f)({
   queryKey: n,
   queryFn: async ({
    pageParam: e
   }) => {
    let t = {
     limit: "100"
    };
    void 0 !== e && (t.last_load_activity_at = e.toString());
    let a = await s.qB({
     query: t
    });
    if (a.error) throw a.error;
    return a.data
   },
   refetchOnWindowFocus: !1,
   initialPageParam: void 0,
   getNextPageParam: e => e && e?.sessions.length > 0 ? e.sessions[e.sessions.length - 1].last_activity_at : null
  }))
 }], 828738)
}, 801574, 474889, 661077, e => {
 "use strict";
 var t = e.i(888009),
  s = e.i(453484),
  a = e.i(45994),
  n = e.i(988435),
  r = e.i(706816),
  i = e.i(19800),
  l = e.i(304123),
  o = e.i(215435),
  d = e.i(899824),
  c = e.i(423997),
  u = e.i(832531),
  f = e.i(376217),
  h = e.i(569597),
  m = e.i(824504),
  p = e.i(315819),
  x = e.i(437086),
  g = e.i(592116),
  _ = e.i(146524),
  v = e.i(124447),
  y = e.i(972065),
  b = e.i(593225),
  j = e.i(562208),
  w = e.i(89258),
  N = e.i(469171),
  C = e.i(822273),
  S = e.i(743354),
  E = e.i(364110),
  k = e.i(240326),
  M = e.i(188705),
  U = e.i(630060),
  I = e.i(995568),
  R = e.i(393915),
  D = e.i(609311),
  z = e.i(658839),
  P = e.i(659334),
  q = e.i(882662),
  F = e.i(820585),
  T = e.i(953470),
  A = e.i(800815),
  L = e.i(176584),
  B = e.i(39778),
  $ = e.i(828738),
  O = e.i(670477);

 function W() {
  let e = (0, m.F)(O.C),
   t = (0, _.useRef)(!1),
   {
    data: s,
    isFetching: a
   } = (0, $.f)();
  return (0, _.useEffect)(() => {
   t.current || a || (t.current = !0, e(s?.pages.flatMap(e => e?.sessions ?? []) ?? []))
  }, [s, a, e]), null
 }
 var H = e.i(348629);

 function K({
  onDismiss: e
 }) {
  let s = (0, g.r)("otter-chat.editMessageBanner");
  return (0, t.jsxs)("div", {
   className: "flex items-center",
   children: [(0, t.jsx)("span", {
    className: "text-subtle text-sm",
    children: s("title")
   }), (0, t.jsx)(a.f, {
    size: "md",
    variant: "ghost",
    className: "ml-auto hover:bg-palette-gray-300",
    onClick: e,
    children: (0, t.jsx)(H.f, {
     size: 20
    })
   })]
  })
 }
 e.i(370954);
 var Q = e.i(152744),
  X = e.i(181925),
  G = e.i(136021),
  Y = e.i(341331),
  V = e.i(197384),
  J = e.i(261684),
  Z = e.i(209599),
  ee = e.i(101409),
  et = e.i(821690),
  es = e.i(431983),
  ea = e.i(818919),
  en = e.i(68101),
  er = e.i(548701),
  ei = e.i(664951),
  el = e.i(663638),
  eo = e.i(316057),
  ed = e.i(224977),
  ec = e.i(731214),
  eu = e.i(491969),
  ef = e.i(186209),
  eh = e.i(315634),
  em = e.i(190673),
  ep = e.i(130078),
  ex = e.i(484884),
  eg = e.i(156679),
  e_ = e.i(472293),
  ev = e.i(491482);

 function ey({
  threadUUID: e,
  className: a
 }) {
  let n = (0, g.r)("otter-chat");
  return "Advanced" !== (0, er.W)(e) ? null : (0, t.jsx)("span", {
   "data-testid": "chat-session-mode-label",
   className: (0, s.P)("font-normal text-muted", a),
   children: n("inputActions.work")
  })
 }
 e.s(["f", 0, ey], 474889);
 var eb = e.i(287240),
  ej = e.i(475999),
  ew = e.i(674609);
 let eN = function(e) {
  let {
   onCancel: s,
   onConfirm: a
  } = e, n = (0, g.r)("otter-chat");
  return (0, t.jsx)("div", {
   onClick: e => e.stopPropagation(),
   children: (0, t.jsx)(ew.f, {
    "data-testid": "delete-chat-session-modal",
    title: n("deleteSessionModal.title"),
    size: "sm",
    onOpenChange: e => {
     e || s()
    },
    Footer: (0, t.jsxs)(t.Fragment, {
     children: [(0, t.jsx)(Y.f, {
      variant: "outlineNeutral",
      version: "legacy",
      onClick: s,
      onKeyDown: e => {
       "Enter" === e.key && (e.preventDefault(), e.stopPropagation(), s())
      },
      children: n("deleteSessionModal.cancel")
     }), (0, t.jsx)(Y.f, {
      variant: "negative",
      onClick: a,
      onKeyDown: e => {
       "Enter" === e.key && (e.preventDefault(), e.stopPropagation(), a())
      },
      children: n("deleteSessionModal.confirm")
     })]
    }),
    children: (0, t.jsx)(ej.d, {
     children: n("deleteSessionModal.body")
    })
   })
  })
 };
 e.s(["f", 0, eN], 661077);
 var eC = e.i(962482),
  eS = e.i(656612),
  eE = e.i(945632);
 let ek = (0, _.forwardRef)(function(e, a) {
  let {
   action: n,
   label: r,
   onDelete: i,
   onRename: l
  } = e;
  return (0, t.jsx)("div", {
   ref: a,
   role: "button",
   tabIndex: -1,
   "data-testid": `chat-session-${n}`,
   className: (0, s.P)("flex justify-start items-center pl-3 pr-[2px] w-full h-[32px] rounded-md bg-[linear-gradient(0deg,rgba(0,0,0,0.04)_0%,rgba(0,0,0,0.04)_100%),#FFF] focus:bg-default-hover focus:outline-none"),
   onMouseEnter: e => {
    e.currentTarget.focus()
   },
   onMouseLeave: e => {
    e.currentTarget.blur()
   },
   onClick: e => {
    e.stopPropagation(), "rename" === n ? l?.() : i?.()
   },
   onKeyDown: e => {
    "Enter" === e.key && (e.preventDefault(), e.stopPropagation(), "rename" === n ? l?.() : i?.())
   },
   children: (0, t.jsxs)("div", {
    className: "flex items-center gap-3",
    children: ["rename" === n && (0, t.jsx)(eS.f, {}), "delete" === n && (0, t.jsx)(eE.f, {
     className: "text-negative"
    }), (0, t.jsx)("span", {
     className: (0, s.P)("text-sm font-regular", "rename" === n ? "text-default" : "text-negative"),
     children: r
    })]
   })
  })
 });

 function eM({
  anchorEl: e,
  onChatSessionDelete: s,
  onChatSessionRename: a,
  setShowChatSessionOptions: n
 }) {
  let r = (0, g.r)("otter-chat"),
   i = (0, _.useRef)(null),
   l = (0, _.useRef)(null),
   o = (0, _.useRef)(null),
   [d, c] = (0, _.useState)({
    position: "fixed",
    visibility: "hidden"
   });
  return (0, _.useEffect)(() => {
   let t = t => {
    let s = t.target;
    !i.current || i.current.contains(s) || e?.contains(s) || n(!1)
   };
   return document.addEventListener("mousedown", t), () => {
    document.removeEventListener("mousedown", t)
   }
  }, [n, e]), (0, _.useLayoutEffect)(() => {
   if (!e || !i.current) return;
   let t = e.getBoundingClientRect(),
    s = t.bottom + 8,
    a = t.left,
    n = i.current.offsetHeight;
   s + n > window.innerHeight - 8 && (s = t.top - n - 8), c({
    position: "fixed",
    top: s,
    left: a,
    zIndex: 9999,
    visibility: "visible"
   }), requestAnimationFrame(() => {
    l.current?.focus()
   })
  }, [e]), (0, t.jsx)(eC.z, {
   children: (0, t.jsxs)("div", {
    ref: i,
    style: d,
    className: "w-[180px] flex flex-col items-start justify-center bg-default gap-[2px] p-2 fixed border border-subtle rounded-lg shadow-[0_4px_6px_-2px_rgba(0,13,51,0.05),_0_12px_15px_-3px_rgba(0,13,51,0.08)]",
    onClick: e => e.stopPropagation(),
    onKeyDown: e => {
     "Escape" === e.key && (e.stopPropagation(), n(!1)), ("Tab" === e.key || "ArrowDown" === e.key || "ArrowUp" === e.key) && (e.preventDefault(), e.stopPropagation(), ("ArrowDown" === e.key || "ArrowUp" === e.key) && document.activeElement === l.current ? (o.current?.focus(), l.current?.blur()) : (l.current?.focus(), o.current?.blur()))
    },
    children: [(0, t.jsx)(ek, {
     ref: l,
     action: "rename",
     label: r("sessionActions.rename"),
     onRename: a
    }), (0, t.jsx)(ek, {
     ref: o,
     action: "delete",
     label: r("sessionActions.delete"),
     onDelete: s
    })]
   })
  })
 }
 let eU = (0, _.forwardRef)((e, n) => {
  let {
   session: r,
   period: i,
   showStatus: l = !1,
   onClick: c,
   onKeyDown: u,
   ...f
  } = e, h = (0, g.r)("otter-chat"), [p, x] = (0, _.useState)(!1), [v, y] = (0, _.useState)(!1), [b, j] = (0, _.useState)(!1), w = (0, _.useRef)(null), [N, C] = (0, m.q)(O.W), S = (0, _.useRef)(null), {
   deleteSession: E,
   renameSession: k
  } = (0, ex.f)(), M = (0, m.F)(O.X), U = (0, m.F)(O.R), I = (0, m.F)(O.j), R = (0, ei.r)(), D = (0, m.y)(O.k), z = (0, m.F)(O.C), [P, q] = (0, _.useState)(!1);
  (0, _.useEffect)(() => {
   b && (w.current?.focus(), w.current?.select())
  }, [b]);
  let {
   mutate: F
  } = (0, ev.f)({
   mutationKey: ["delete-chat-session"],
   mutationFn: async ({
    sessionId: e
   }) => {
    let t = await e_.Ou({
     path: {
      thread_uuid: e
     }
    });
    if (t.error) throw t.error
   },
   onSuccess: (e, s) => {
    E(s.sessionId), z(e => e ? e.filter(e => e.thread_uuid !== s.sessionId) : e), (0, eo.w)(), (0, eo.a)((0, t.jsx)(eu.e, {
     description: h("sessionItem.chatDeleted")
    }), {
     duration: 1e3
    }), (0, d.z)((0, o.Nb)({
     Screen: R,
     Expanded: D
    })), N?.thread_uuid === s.sessionId && ((0, el.M)("delete", ["threadUUID"]), C(void 0))
   },
   onError: () => {
    (0, eo.w)(), (0, eo.a)((0, t.jsx)(eu.F, {
     description: h("sessionItem.failedToDelete")
    }))
   }
  }), {
   mutate: T
  } = (0, ev.f)({
   mutationKey: ["rename-chat-session"],
   mutationFn: async ({
    sessionId: e,
    newName: t
   }) => {
    if (t.trim().length > 50) throw Error(h("sessionItem.sessionNameMaxLength"));
    if (t.trim().length < 1) throw Error(h("sessionItem.sessionNameEmpty"));
    let s = await e_.Wu({
     body: {
      thread_uuid: e,
      title: t
     }
    });
    if (s.error) throw s.error
   },
   onSuccess: (e, t) => {
    let {
     sessionId: s,
     newName: a
    } = t;
    k(s, a), z(e => e ? e.map(e => e.thread_uuid === s ? {
     ...e,
     title: a
    } : e) : e), N?.thread_uuid === s && N.title !== a && C(e => {
     if (e) return {
      ...e,
      title: a
     }
    }), j(!1), (0, d.z)((0, o.$5)({
     Screen: R,
     Expanded: D
    }))
   },
   onError: e => {
    (0, eo.w)(), (0, eo.a)((0, t.jsx)(eu.F, {
     description: e.message || h("sessionItem.failedToRename")
    }))
   }
  }), A = () => {
   (0, el.M)("add", [JSON.stringify({
    threadUUID: r.thread_uuid
   })]), C({
    thread_uuid: r.thread_uuid,
    title: r.title,
    last_activity_at: r.last_activity_at,
    session_status: r.session_status,
    isNew: !1
   }), M(void 0), U(0), r?.metadata?.last_applied_context_ref ? I((0, ei.g)(r.metadata.last_applied_context_ref)) : I([]), (0, d.z)((0, o.Ga)({
    Screen: R,
    Expanded: D
   }))
  }, [L, B] = (0, _.useState)(null);
  (0, _.useEffect)(() => {
   if (!L) return;
   let e = () => {
    q(L.scrollWidth > L.clientWidth)
   };
   e();
   let t = new ResizeObserver(e);
   return t.observe(L), () => t.disconnect()
  }, [L, r.title]);
  let $ = (0, t.jsx)("span", {
   ref: B,
   className: "text-default text-sm font-semibold truncate w-full",
   children: r.title
  });
  return (0, t.jsxs)("div", {
   ref: n,
   role: "button",
   tabIndex: 0,
   className: (0, s.P)("group flex items-center pl-3 pr-[2px] py-[6px] gap-1 self-stretch rounded-md hover:cursor-pointer hover:bg-default-hover", N?.thread_uuid === r.thread_uuid && "bg-default-active"),
   onClick: e => {
    b || (A(), c?.(e))
   },
   onKeyDown: e => {
    "Enter" !== e.key || b || (A(), u?.(e))
   },
   ...f,
   children: [(0, t.jsxs)("div", {
    className: "flex min-w-0 flex-1 flex-col items-start gap-[2px]",
    children: [b ? (0, t.jsx)("input", {
     ref: w,
     defaultValue: r.title,
     className: "text-default text-sm font-semibold w-full p-0 border-0 bg-transparent outline-none",
     onClick: e => e.stopPropagation(),
     onKeyDown: async e => {
      "Enter" === e.key && (e.stopPropagation(), T({
       sessionId: r.thread_uuid,
       newName: w.current?.value || ""
      })), "Escape" === e.key && j(!1)
     },
     onBlur: async () => {
      T({
       sessionId: r.thread_uuid,
       newName: w.current?.value || ""
      })
     }
    }) : P ? (0, t.jsx)(V.f, {
     side: "top",
     caption: r.title,
     className: "mb-1",
     children: $
    }) : $, (0, t.jsx)("span", {
     className: (0, s.P)("text-muted text-xs font-normal truncate", "0" === r.thread_uuid && "hidden"),
     children: r.last_activity_at && (0, el.g)(i, r.last_activity_at)
    })]
   }), (0, t.jsx)(ey, {
    threadUUID: r.thread_uuid,
    className: "hidden shrink-0 self-center text-sm group-hover:inline"
   }), "0" !== r.thread_uuid && (0, t.jsxs)("div", {
    className: "relative flex size-7 shrink-0 items-center justify-center",
    children: [(0, t.jsx)("div", {
     role: "button",
     tabIndex: 0,
     ref: S,
     className: (0, s.P)("peer absolute inset-0 flex justify-center items-center", "opacity-0 group-hover:opacity-100 focus:opacity-100"),
     onClick: e => {
      e.stopPropagation(), x(!p)
     },
     onKeyDown: e => {
      "Enter" === e.key && (e.stopPropagation(), x(!p))
     },
     children: (0, t.jsx)(a.f, {
      "data-testid": "session-options",
      tabIndex: -1,
      variant: "ghost",
      className: "h-7 w-7 p-0 active:bg-transparent",
      children: (0, t.jsx)(eg.f, {
       size: 28
      })
     })
    }), l && (0, t.jsx)(eb.f, {
     status: r.session_status,
     "data-testid": "chat-session-status-dot",
     className: "group-hover:hidden peer-focus:hidden"
    })]
   }), p && (0, t.jsx)(eM, {
    anchorEl: S.current,
    onChatSessionDelete: () => {
     y(!0), x(!1)
    },
    onChatSessionRename: () => {
     j(!0), x(!1)
    },
    setShowChatSessionOptions: x
   }), v && (0, t.jsx)(eN, {
    onCancel: () => {
     y(!1)
    },
    onConfirm: () => {
     y(!1), F({
      sessionId: r.thread_uuid
     })
    }
   })]
  })
 });

 function eI(e) {
  let t = [],
   s = [],
   a = [];
  for (let n of e) switch ((0, el.h)(n.last_activity_at)) {
   case "today":
    t.push(n);
    break;
   case "past_week":
    s.push(n);
    break;
   case "older":
    a.push(n)
  }
  return {
   today: t,
   pastWeek: s,
   older: a
  }
 }

 function eR() {
  let e = (0, g.r)("otter-chat"),
   a = (0, _.useRef)(null),
   [n, r] = (0, m.q)(O.W),
   i = (0, F.f)(),
   l = (0, m.y)(O.k),
   c = (0, ei.r)(),
   [u, h] = (0, _.useState)(!1),
   [p, x] = (0, _.useState)(!1),
   v = (0, ep.f)(),
   y = (0, _.useRef)(!1),
   b = (0, N.f)("chat_sandbox_agent"),
   j = (0, m.F)(O.C),
   w = (0, m.y)(O.j),
   C = (0, m.y)(O.t),
   S = (0, f.d)(),
   {
    deleteSession: E,
    renameSession: k
   } = (0, ex.f)(),
   {
    data: M,
    fetchNextPage: U,
    hasNextPage: I,
    isFetchingNextPage: R,
    isFetching: D,
    refetch: z
   } = (0, $.f)(),
   P = (0, _.useMemo)(() => M?.pages.flatMap(e => e?.sessions ? e.sessions : []) ?? [], [M]),
   q = (0, _.useCallback)(() => {
    S.setQueryData(["chat-sessions"], e => e && {
     ...e,
     pages: e.pages?.slice(0, 1) ?? [],
     pageParams: (e.pageParams ?? [void 0]).slice(0, 1)
    }), z()
   }, [S, z]);
  (0, _.useEffect)(() => {
   y.current || D || (y.current = !0, j(P))
  }, [P, D]);
  let T = (0, _.useMemo)(() => {
    if ("home" === C || "otter-chat" === C) return;
    let e = C.split("/")[1];
    if (e) return w.find(t => t.context_id === e)
   }, [C, w]),
   A = (0, _.useMemo)(() => 0 === P.length && M?.pages?.at(-1)?.show_previous_history === !1, [P, M?.pages]),
   L = (0, _.useMemo)(() => {
    let {
     today: t,
     pastWeek: s,
     older: a
    } = eI(P);
    return M?.pages?.at(-1)?.show_previous_history && a.push({
     thread_uuid: "0",
     title: e("sessionsDropdown.previousChatHistory"),
     last_activity_at: Date.now()
    }), {
     today: t,
     pastWeek: s,
     older: a
    }
   }, [P, M, e]),
   B = (0, _.useMemo)(() => {
    let e = [];
    return T && (e = P.filter(e => {
     let t = e.metadata?.last_applied_context_ref;
     return !!t && t.some(e => T.context_id === e.id)
    })), eI(e)
   }, [P, T]),
   W = (0, _.useMemo)(() => B.today.length > 0 || B.pastWeek.length > 0 || B.older.length > 0, [B]),
   H = !!(T && W);
  (0, _.useEffect)(() => {
   T ? x(W) : x(!1)
  }, [T?.context_id, W]);
  let K = H && p ? B : L,
   Q = !b;
  (0, _.useEffect)(() => i.sub(O.s, () => {
   let s = i.get(O.s);
   s && ("delete" === s.action ? (E(s.thread_uuid), n?.thread_uuid === s.thread_uuid && r(void 0), (0, eo.w)(), (0, eo.a)((0, t.jsx)(eu.e, {
    description: e("sessionsDropdown.chatDeleted")
   }), {
    duration: 1e3
   })) : "update" === s.action && (k(s.thread_uuid, s.title), n?.thread_uuid === s.thread_uuid && n.title !== s.title && r(e => {
    if (e) return {
     ...e,
     title: s.title
    }
   })))
  }), [S, n, E, k]);
  let X = (0, _.useCallback)(e => {
   if (a.current && (a.current.disconnect(), a.current = null), e) {
    let t = new IntersectionObserver(([e]) => {
     e.isIntersecting && I && !R && U()
    }, {
     rootMargin: "50px"
    });
    t.observe(e), a.current = t
   }
  }, [U, I, R]);
  return (0, _.useEffect)(() => () => {
   a.current && (a.current.disconnect(), a.current = null)
  }, []), (0, _.useEffect)(() => {
   if (!u) return;
   let e = () => {
    h(!1)
   };
   return window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
  }, [u]), (0, t.jsxs)(ed.v, {
   open: u,
   onOpenChange: e => {
    h(e), e && !D && q()
   },
   children: [(0, t.jsx)(V.f, {
    caption: e("sessionsDropdown.sessionHistory"),
    side: "bottom",
    children: (0, t.jsx)(ed.J, {
     asChild: !0,
     children: (0, t.jsx)(Y.f, {
      disabled: D && 0 === P.length,
      "data-testid": "session-history",
      variant: "outlineNeutral",
      size: "md",
      className: "text-default text-sm font-semibold px-2 py-[6px] rounded-lg h-[32px] self-center before:border-0 max-w-[250px]",
      iconEnd: (0, t.jsxs)("span", {
       className: "flex items-center gap-1",
       children: [(0, t.jsx)(ef.f, {}), (0, t.jsx)(eb.f, {
        status: v,
        "data-testid": "chat-nav-status-dot",
        className: "shrink-0"
       })]
      }),
      onClick: () => {
       (0, d.z)((0, o.l1)({
        Screen: c,
        Expanded: l
       }))
      },
      children: (0, t.jsx)("span", {
       className: "min-w-0 truncate block",
       children: n?.title ?? e("sessionsDropdown.newChat")
      })
     })
    })
   }), (0, t.jsx)(ed.H, {
    children: (0, t.jsx)(em.c, {
     "data-testid": "session-group",
     align: "start",
     className: "w-[300px] h-[500px] flex flex-col items-start rounded-lg overflow-y-auto otter-scrollbar shadow-[0_4px_6px_-2px_rgba(0,13,51,0.05),0_12px_15px_-3px_rgba(0,13,51,0.08)] p-2 gap-[2px] border border-solid border-subtle mt-2 z-[1000] bg-default",
     children: A ? (0, t.jsxs)("div", {
      className: "w-full h-full flex flex-col items-center justify-center gap-[2px] text-subtle text-xs font-regular",
      children: [(0, t.jsx)(eh.f, {
       size: 20
      }), e("sessionsDropdown.noChatHistoryYet")]
     }) : (0, t.jsxs)(t.Fragment, {
      children: [H && (0, t.jsxs)("div", {
       className: "flex justify-start items-center p-2 gap-2",
       children: [(0, t.jsx)(Y.f, {
        variant: p ? "outlineNeutral" : "outlinePrimary",
        size: "sm",
        className: (0, s.P)("rounded-full", !p && "bg-palette-blue-200 text-primary"),
        onClick: () => x(!1),
        children: e("sessionsDropdown.showAllSessions")
       }), (0, t.jsx)(Y.f, {
        variant: p ? "outlinePrimary" : "outlineNeutral",
        size: "sm",
        className: (0, s.P)("rounded-full min-w-0 max-w-[200px]", p && "bg-palette-blue-200 text-primary"),
        onClick: () => x(!0),
        children: (0, t.jsxs)("span", {
         className: "min-w-0 truncate block",
         children: ["#", T?.display_label]
        })
       })]
      }), K.today.length > 0 && (0, t.jsxs)(t.Fragment, {
       children: [Q && (0, t.jsx)("div", {
        className: "w-full h-[32px] pl-3 py-2 pr-[2px] text-muted text-xs font-semibold",
        children: e("sessionsDropdown.today")
       }), K.today.map((e, s) => (0, t.jsx)(em.K, {
        asChild: !0,
        children: (0, t.jsx)(eU, {
         session: e,
         period: "today",
         showStatus: b
        })
       }, `${e.thread_uuid}-${s}`))]
      }), K.pastWeek.length > 0 && (0, t.jsxs)(t.Fragment, {
       children: [Q && (0, t.jsx)("div", {
        className: "w-full h-[32px] pl-3 py-2 pr-[2px] text-muted text-xs font-semibold",
        children: e("sessionsDropdown.pastWeek")
       }), K.pastWeek.map((e, s) => (0, t.jsx)(em.K, {
        asChild: !0,
        children: (0, t.jsx)(eU, {
         session: e,
         period: "past_week",
         showStatus: b
        })
       }, `${e.thread_uuid}-${s}-1`))]
      }), K.older.length > 0 && (0, t.jsxs)(t.Fragment, {
       children: [Q && (0, t.jsx)("div", {
        className: "w-full h-[32px] pl-3 py-2 pr-[2px] text-muted text-xs font-semibold",
        children: e("sessionsDropdown.older")
       }), K.older.map((e, s) => (0, t.jsx)(em.K, {
        asChild: !0,
        children: (0, t.jsx)(eU, {
         session: e,
         period: "older",
         showStatus: b
        })
       }, `${e.thread_uuid}-${s}-2`))]
      }), (0, t.jsx)("div", {
       ref: X,
       className: "w-full flex items-center justify-center",
       children: R && (0, t.jsx)(ec.f, {})
      })]
     })
    })
   })]
  })
 }

 function eD({
  onNewChat: e,
  defaultContext: n,
  collapseControl: i
 }) {
  let c = (0, g.r)("otter-chat"),
   [u, f] = (0, m.q)(O.W),
   [h, p] = (0, m.q)(O.k),
   v = (0, x.usePathname)(),
   y = (0, ei.r)(),
   b = (0, er.b)(),
   j = (0, m.F)(O.j),
   w = (0, m.F)(O.U),
   N = (0, ea.M)(es.H),
   {
    isDesktop: C
   } = (0, r.z)(),
   S = (0, l.I)(C),
   E = "/otter-chat" === v,
   k = h || E,
   M = (0, _.useCallback)(() => {
    h ? (0, d.z)((0, o.Ds)({
     Screen: y
    })) : (0, d.z)((0, o.w2)({
     Screen: y
    })), p(e => !e)
   }, [h, y, p]),
   U = (0, _.useCallback)(() => {
    (0, d.z)((0, o.fR)({
     Screen: y,
     Expanded: h,
     SelectedChatMode: b
    })), f(void 0), n ? j([n]) : j([]), e ? e() : (0, el.M)("delete", ["threadUUID"])
   }, [n, h, e, y, b, f, j]);
  (0, _.useEffect)(() => {
   w({
    onNewChat: U,
    onToggleFullscreen: M,
    hasActiveChatSession: !!u,
    isFullscreen: k,
    fullscreenDisabled: E || N
   })
  }, [u, M, U, k, E, N, w]), (0, _.useEffect)(() => () => w(null), [w]);
  let I = E && S;
  return (0, t.jsxs)("div", {
   className: "flex px-4 py-3 self-stretch",
   children: [(0, t.jsx)("div", {
    className: "self-center pr-1",
    children: (0, t.jsx)(et.f, {
     size: 18
    })
   }), (0, t.jsx)(eR, {}), (0, t.jsxs)("div", {
    className: "flex gap-2 ml-auto self-center",
    children: [!I && (0, t.jsxs)(t.Fragment, {
     children: [!i && k ? (0, t.jsx)(Y.f, {
      disabled: !u,
      size: "md",
      variant: "ghost",
      "aria-label": "New chat",
      iconStart: (0, t.jsx)(ee.f, {
       size: 20,
       className: (0, s.P)(!u && "text-state-disabled [&_path]:stroke-current")
      }),
      onClick: U,
      className: "h-8 rounded-lg px-2 py-[6px]",
      children: c("nav.new")
     }) : (0, t.jsx)(V.f, {
      caption: c("nav.newChat"),
      children: (0, t.jsx)(a.f, {
       disabled: !u,
       size: "md",
       variant: "ghost",
       shape: "square",
       "aria-label": "New chat",
       className: "w-8 h-8 rounded-lg",
       onClick: U,
       children: (0, t.jsx)(ee.f, {
        size: 20,
        className: (0, s.P)(!u && "text-state-disabled [&_path]:stroke-current")
       })
      })
     }), (0, t.jsx)(V.f, {
      caption: c(k ? "nav.collapse" : "nav.expand"),
      children: (0, t.jsx)(a.f, {
       size: "md",
       variant: "ghost",
       shape: "square",
       disabled: E || N,
       "aria-label": k ? "Minimize chat" : "Maximize chat",
       className: "w-8 h-8 rounded-lg",
       onClick: M,
       children: k ? (0, t.jsx)(Z.f, {
        size: 20
       }) : (0, t.jsx)(J.f, {
        size: 20
       })
      })
     })]
    }), i && (0, t.jsx)(en.f, {
     expanded: i.expanded,
     onToggleAction: () => {
      h && p(!1), i.onToggleAction()
     },
     className: "w-8 h-8 flex items-center justify-center"
    })]
   })]
  })
 }
 var ez = e.i(705147),
  eP = e.i(329358),
  eq = e.i(243438),
  eF = e.i(327617),
  eT = e.i(620368),
  eA = e.i(440377),
  eL = e.i(766348),
  eB = e.i(588407),
  e$ = e.i(849738),
  eO = e.i(480882),
  eW = e.i(165433),
  eH = e.i(749956),
  eK = e.i(875314),
  eQ = e.i(294848),
  eX = e.i(32035),
  eG = e.i(96932),
  eY = e.i(485888),
  eV = e.i(841510),
  eJ = e.i(552752),
  eZ = e.i(213223),
  e0 = e.i(280165);

 function e1() {
  let e = (0, g.r)("otter-chat"),
   s = (0, m.F)(O.M),
   a = (0, m.F)(O.T),
   n = (0, ei.r)(),
   r = (0, m.y)(O.k),
   i = (0, er.b)();
  return {
   rateMessage: (l, c, u) => {
    (0, e0.f)(l, c ?? null, u).then(() => {
     s(e => ({
      ...e,
      [l]: c
     })), u ? (a(e => {
      let t = new Set(e);
      return t.delete(l), t
     }), (0, d.z)((0, o.wT)({
      Screen: n,
      Expanded: r,
      ChatMessageUUID: l,
      Text: u,
      SelectedChatMode: i
     }))) : c ? (0, d.z)((0, o.U8)({
      Screen: n,
      Expanded: r,
      ChatMessageUUID: l,
      SelectedChatMode: i
     })) : !1 === c && (0, d.z)((0, o.OS)({
      Screen: n,
      Expanded: r,
      ChatMessageUUID: l,
      SelectedChatMode: i
     })), (0, eo.w)(), (0, eo.a)((0, t.jsx)(eu.r, {
      description: e("toasts.feedbackReceived"),
      altText: e("toasts.feedbackReceived")
     }))
    })
   }
  }
 }
 var e2 = e.i(164901);

 function e3() {
  let e = (0, f.d)(),
   t = (0, m.F)(O.$);
  return {
   deleteMessage: (0, _.useCallback)(s => {
    let a = e.getQueryData(["messages", s.thread_uuid]),
     n = a?.pages.flatMap(e => e.messages.filter(e => e.uuid === s.uuid).flatMap(e => e.attachments ?? []));
    t(e => {
     let t, a;
     return t = new Set(([...n ?? [], ...s.attachments ?? []] ?? []).flatMap(e => [e.file_id, e.source_file_id].filter(e => !!e))), (a = e.filter(e => ![e.fileId, e.sourceFileId].some(e => void 0 !== e && t.has(e)))).length === e.length ? e : a
    }), e.setQueryData(["messages", s.thread_uuid], e => e ? (0, h.o)(e, e => {
     for (let t of e.pages) t.messages = t.messages.filter(e => e.uuid !== s.uuid)
    }) : e)
   }, [e, t])
  }
 }
 var e8 = e.i(134396),
  e4 = e.i(557525),
  e5 = e.i(701746),
  e6 = e.i(344139),
  e6 = e6,
  e9 = e.i(519649),
  e7 = e.i(594404),
  te = e.i(128177),
  tt = e.i(262419),
  ts = e.i(579194);

 function ta(e) {
  let {
   queryMessageUUID: s
  } = e, n = (0, m.y)(O.W), r = (0, er.h)(n?.thread_uuid), i = (0, g.r)("otter-chat"), {
   regenerateResponse: l
  } = (0, e9.f)(), {
   retryInNewSession: c
  } = function() {
   let e = (0, g.r)("otter-chat"),
    s = (0, f.d)(),
    {
     postMessage: a
    } = (0, e7.f)(),
    {
     addNewSession: n
    } = (0, ex.f)(),
    r = (0, m.F)(O.W);
   return {
    retryInNewSession: (0, _.useCallback)(async ({
     mode: i,
     queryMessageUUID: l,
     sourceThreadUUID: o
    }) => {
     let d = function(e, t) {
      if (e)
       for (let s of e.pages) {
        let e = s.messages.find(e => e.uuid === t);
        if (e?.text) return e.text
       }
     }(s.getQueryData(["messages", o]), l);
     if (!d?.trim()) return void(0, eo.a)((0, t.jsx)(eu.r, {
      description: e("retryResponse.originalMessageNotFound")
     }));
     let c = crypto.randomUUID(),
      u = Math.floor(Date.now() / 1e3),
      f = e("untitledSession");
     r({
      thread_uuid: c,
      title: f,
      last_activity_at: u,
      isNew: !0
     }), (0, el.M)("add", [JSON.stringify({
      threadUUID: c
     })]), n({
      thread_uuid: c,
      title: f,
      last_activity_at: u
     });
     try {
      await a(c, d.trim(), void 0, void 0, void 0, i)
     } catch (s) {
      (0, eo.a)((0, t.jsx)(eu.r, {
       description: s instanceof Error ? s.message : e("retryResponse.newSessionFailed")
      }))
     }
    }, [n, a, s, r, e])
   }
  }(), u = (0, ei.r)(), h = (0, m.y)(O.k), p = (0, N.f)("chat_sandbox_agent"), {
   isWorkModeUpsellGated: x,
   isWorkModePendingPlan: v
  } = (0, te.f)(), [y, b] = (0, _.useState)(!1), [j, w] = (0, _.useState)(!1), [C, S] = (0, _.useState)(!1), E = e => {
   (0, d.z)((0, o.XO)({
    Screen: u,
    Expanded: h,
    ChatMessageUUID: s,
    SelectedChatMode: (0, tt.C)(e)
   }))
  }, k = e => {
   l({
    mode: e,
    queryMessageUUID: s
   }), E(e)
  }, M = e => {
   if (p) {
    let t = n?.thread_uuid;
    if (!t) return;
    c({
     mode: (0, tt.R)(e),
     queryMessageUUID: s,
     sourceThreadUUID: t
    }), E(e);
    return
   }
   k(e)
  }, U = (e, t) => {
   let s = (0, tt.o)(e, {
    useChatWorkModes: p
   });
   if ("Advanced" === e && p) {
    if (v) return;
    if (x) {
     w(!1), S(!0), (0, ts.f)({
      source: "retry",
      onSuccess: () => {
       t(s)
      }
     }).finally(() => {
      S(!1)
     });
     return
    }
   }
   t(s)
  }, I = e => "Advanced" === e && p && x, R = "Express" === r ? "Advanced" : "Express", D = (0, t.jsx)(e5.f, {
   size: 12,
   "aria-hidden": !0,
   "data-testid": "retry-work-mode-lock"
  });
  return (0, t.jsxs)(e4.G, {
   onOpenChange: e => {
    b(e), e && w(!1)
   },
   children: [(0, t.jsx)(V.f, {
    caption: "Retry",
    open: j && !y && !C,
    onOpenChange: e => {
     y || C || w(e)
    },
    children: (0, t.jsx)(e4.X, {
     asChild: !0,
     children: (0, t.jsx)(a.f, {
      size: "md",
      variant: "ghost",
      shape: "square",
      "aria-label": "Retry response generation",
      className: "w-8 h-8",
      children: (0, t.jsx)(e6.f, {
       size: 20
      })
     })
    })
   }), (0, t.jsx)(e4.t, {
    children: (0, t.jsxs)(e4.L, {
     side: "top",
     align: "start",
     className: "z-[20] min-w-[216px] p-2 gap-[2px]",
     children: [(0, t.jsx)(e4.r, {
      className: "pl-3 pr-[2px] rounded-md !m-0 !min-h-[32px]",
      disabled: "Advanced" === r && v,
      onClick: () => {
       U(r, k)
      },
      children: (0, t.jsxs)("div", {
       className: "flex gap-2 items-center justify-start self-stretch",
       children: [(0, t.jsx)("span", {
        className: "text-default text-sm font-regular",
        children: i("retryResponse.tryAgain")
       }), (0, t.jsx)("span", {
        className: "size-1 rounded-full bg-palette-gray-600 self-center"
       }), (0, t.jsx)("span", {
        className: "text-muted text-sm font-regular",
        children: p ? i("Express" === r ? "inputActions.chat" : "inputActions.work") : r
       }), I(r) && D]
      })
     }), (0, t.jsx)(e4.r, {
      className: "pl-3 pr-[2px] rounded-md !m-0 !min-h-[32px]",
      disabled: "Advanced" === R && v,
      onClick: () => {
       U(R, M)
      },
      children: (0, t.jsxs)("div", {
       className: "flex gap-2 items-center justify-start self-stretch",
       children: [(0, t.jsx)("span", {
        className: "text-default text-sm font-regular",
        children: i("Express" === r ? p ? "retryResponse.useWorkMode" : "retryResponse.useAdvancedMode" : p ? "retryResponse.useChatMode" : "retryResponse.useExpressMode")
       }), I(R) && D]
      })
     })]
    })
   })]
  })
 }

 function tn(e) {
  let {
   message: n,
   isQueryMessage: r = !1,
   isActivelyStreaming: i = !1
  } = e, l = (0, g.r)("otter-chat"), c = (0, m.F)(O.T), u = (0, m.y)(O.M), {
   rateMessage: f
  } = e1(), {
   deleteMessage: h
  } = e3(), p = (0, ei.r)(), x = (0, m.y)(O.k), _ = (0, er.b)(), v = (0, m.F)(O.N), y = (0, eJ.useExperimentEnabled)("stop_chat_response_streaming_web"), b = (0, ei.e)(n), j = e => {
   c(t => {
    let s = new Set(t);
    return s.delete(e), s
   })
  }, w = e => {
   let t;
   e ? !0 === u[n.uuid] ? t = void 0 : (t = !0, j(n.uuid)) : !1 === u[n.uuid] ? (t = void 0, j(n.uuid)) : (t = !1, c(e => {
    let t = new Set(e);
    return t.add(n.uuid), t
   })), f(n.uuid, t, null)
  }, N = async () => {
   await (0, el.W)(n.text, [], !1), (0, d.z)((0, o.LS)({
    Screen: p,
    Expanded: x,
    ChatMessageUUID: n.uuid,
    ResponseType: n.type,
    SelectedChatMode: _
   })), (0, eo.w)(), (0, eo.a)((0, t.jsx)(eu.r, {
    description: l("messageActions.messageCopied"),
    altText: l("messageActions.messageCopied")
   }))
  }, {
   mutate: C
  } = (0, ev.f)({
   mutationFn: async e => (0, eZ.f)(e.messageUuid),
   onSuccess: () => {
    h(n)
   }
  });
  return (0, t.jsxs)("div", {
   className: "flex items-center gap-2",
   children: [(r || n.finished) && (0, t.jsx)(V.f, {
    caption: l("messageActions.copyText"),
    children: (0, t.jsx)(a.f, {
     size: "md",
     variant: "ghost",
     shape: "square",
     "aria-label": "Copy response",
     className: "w-8 h-8",
     onClick: N,
     "data-testid": "chat-message-copy",
     children: (0, t.jsx)(eG.f, {
      size: 20
     })
    })
   }), !r && n.finished && (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)(V.f, {
     caption: l("messageActions.helpful"),
     children: (0, t.jsx)(a.f, {
      size: "md",
      variant: "ghost",
      shape: "square",
      "aria-label": "Upvote response",
      className: "w-8 h-8",
      onClick: () => w(!0),
      "data-testid": "chat-message-upvote",
      children: (0, t.jsx)(eV.f, {
       size: 20,
       className: (0, s.P)("stroke-current", !0 === u[n.uuid] && "text-palette-blue-700")
      })
     })
    }), (0, t.jsx)(V.f, {
     caption: l("messageActions.notHelpful"),
     children: (0, t.jsx)(a.f, {
      size: "md",
      variant: "ghost",
      shape: "square",
      "aria-label": "Downvote response",
      className: "w-8 h-8",
      onClick: () => w(!1),
      "data-testid": "chat-message-downvote",
      children: (0, t.jsx)(eY.f, {
       size: 20,
       className: (0, s.P)("stroke-current", !1 === u[n.uuid] && "text-palette-blue-700")
      })
     })
    })]
   }), r && !i && (0, t.jsxs)(t.Fragment, {
    children: [y && (0, t.jsx)(V.f, {
     caption: l("messageActions.edit"),
     children: (0, t.jsx)(a.f, {
      size: "md",
      variant: "ghost",
      shape: "square",
      "aria-label": "Edit message",
      className: "w-8 h-8",
      onClick: () => {
       v({
        uuid: n.uuid,
        text: n.text,
        blocks: n.blocks
       }), (0, d.z)((0, o.IJ)({
        Screen: p,
        Expanded: x,
        ChatMessageUUID: n.uuid,
        SelectedChatMode: _
       }))
      },
      "data-testid": "chat-message-edit",
      children: (0, t.jsx)(eS.f, {
       size: 20
      })
     })
    }), (0, t.jsx)(V.f, {
     caption: l("messageActions.delete"),
     children: (0, t.jsx)(a.f, {
      size: "md",
      variant: "ghost",
      shape: "square",
      "aria-label": "Delete message",
      className: "w-8 h-8",
      onClick: () => {
       (0, e8.Q)({
        Screen: p,
        SelectedChatMode: _,
        ChatMessageUUID: n.uuid
       }), C({
        messageUuid: n.uuid
       })
      },
      "data-testid": "chat-message-delete",
      children: (0, t.jsx)(eE.f, {
       size: 20
      })
     })
    })]
   }), !r && !i && y && b && (0, t.jsx)(ta, {
    queryMessageUUID: b
   })]
  })
 }
 var tr = e.i(51905);
 let ti = ({
  context: e,
  personNamesByEmail: s
 }) => {
  let a, n = (0, x.useRouter)(),
   r = (0, ei.r)(),
   i = (0, m.y)(O.k),
   [l, c] = (0, _.useState)(!1),
   u = (0, N.g)("people_tags_rollout", "enabled"),
   f = "person" === e.type || "calendar_meeting_participant_email" === e.type ? (0, ei.u)(e.ref_id, s?.get(e.ref_id.toLowerCase()) || e.display_label) : e.display_label,
   h = "";
  switch (e.type) {
   case "channel":
    h = `/group/${e.ref_id}`, a = (0, t.jsx)(eT.f, {
     size: 20
    });
    break;
   case "speech":
    h = `/u/${e.ref_id}`, a = (0, t.jsx)(ez.f, {
     size: 20
    });
    break;
   case "folder":
    h = `/folder/${e.ref_id}`, a = (0, t.jsx)(eF.f, {
     size: 20
    });
    break;
   case "company":
   case "calendar_meeting_participant_organization":
    h = `/view/company/${e.ref_id}`, a = (0, t.jsx)(eP.f, {
     size: 20
    });
    break;
   case "person":
   case "calendar_meeting_participant_email":
    a = (0, t.jsx)(eA.f, {
     size: 20
    }), u && (h = `${j.H.VIEW_PERSON}/${encodeURIComponent(e.ref_id)}`)
  }
  let p = (0, _.useCallback)(e => {
    e && c(e.scrollWidth > e.clientWidth)
   }, []),
   g = (0, t.jsx)(Y.f, {
    "data-testid": "query-context",
    variant: "outlineNeutral",
    version: "legacy",
    iconStart: a,
    className: "py-[6px] px-2 max-w-[216px] h-[28px] rounded-full text-subtle text-xs font-semibold ",
    onClick: () => {
     if ((0, d.z)((0, o.Qy)({
       Screen: r,
       Expanded: i,
       ChatMessageUUID: e.chat_message_uuid,
       MentionedEntity: e.type
      })), !h) return;
     let t = new URL(h, (0, T.h)(e => e.location.origin, ""));
     t.searchParams.set("viaMessage", "true"), n.push(t.toString())
    },
    children: (0, t.jsx)("span", {
     ref: p,
     className: "truncate block",
     children: f
    })
   }, e.ref_id);
  return l ? (0, t.jsx)(V.f, {
   side: "top",
   caption: f,
   className: "mr-1",
   children: g
  }) : g
 };

 function tl({
  file: e
 }) {
  let [a, n] = (0, _.useState)(!1), r = (0, eO.s)({
   mimeType: e.mimeType,
   fileName: e.name
  }), i = (0, _.useCallback)(e => {
   e && n(e.scrollWidth > e.clientWidth)
  }, []), l = (0, t.jsx)("span", {
   ref: i,
   className: "truncate block",
   children: e.name
  }), o = (0, t.jsx)(Y.f, {
   asChild: !0,
   "data-testid": "query-file-pill",
   variant: "outlineNeutral",
   version: "legacy",
   iconStart: (0, t.jsx)(eO.K, {
    fileType: r,
    size: 20,
    testId: "query-file-pill-icon"
   }),
   className: (0, s.P)("h-[28px] max-w-[216px] rounded-full px-2 text-xs font-semibold text-subtle", e.url ? "cursor-pointer" : "cursor-default", "[&_[data-icon=start]]:inline-flex [&_[data-icon=start]]:h-full [&_[data-icon=start]]:items-center [&_[data-icon=start]]:leading-none"),
   children: e.url ? (0, t.jsx)("a", {
    href: e.url,
    target: "_blank",
    rel: "noopener noreferrer",
    children: l
   }) : (0, t.jsx)("span", {
    children: l
   })
  });
  return a ? (0, t.jsx)(V.f, {
   side: "top",
   caption: e.name,
   className: "mr-1",
   children: o
  }) : o
 }
 let to = (0, _.memo)(function(e) {
  let {
   message: a,
   dataMessageUuid: n,
   isActivelyStreaming: r,
   personNamesByEmail: i
  } = e, {
   showMessageActions: l
  } = (0, eW.K)(), o = (0, N.f)("chat_local_file_upload"), d = (0, _.useMemo)(() => (0, tr.u)(a.uuid, a.attachments, o), [o, a]), c = d.filter(e => "pill" === e.presentation), u = d.filter(e => "card" === e.presentation), f = !!(a.context_refs?.length || c.length), h = u.length > 0 ? (0, t.jsx)("div", {
   className: (0, s.P)("mt-3", "flex", "flex-col", "gap-2"),
   children: u.map(e => (0, t.jsx)(eX.f, {
    isLoading: !1,
    fileName: e.name,
    mimeType: e.mimeType,
    fileUrl: e.url
   }, e.id))
  }) : null, m = eB.z.array(eL.P).safeParse(a.blocks), p = (0, _.useMemo)(() => (0, eQ.f)(a.text ?? ""), [a.text]), x = (0, _.useMemo)(() => (0, e$.H)(a.text ?? ""), [a.text]);
  return (0, t.jsxs)("div", {
   className: "flex flex-col items-end gap-3 w-full max-w-[380px]",
   "data-message-uuid": n,
   children: [f && (0, t.jsxs)("div", {
    className: "flex flex-wrap justify-end items-start gap-1",
    dir: "auto",
    children: [a.context_refs?.map(e => (0, t.jsx)(ti, {
     context: e,
     personNamesByEmail: i
    }, e.ref_id)), c.map(e => (0, t.jsx)(tl, {
     file: e
    }, e.id))]
   }), (0, t.jsxs)("div", {
    className: "flex flex-col gap-2 items-end",
    children: [(0, t.jsxs)("div", {
     className: "flex flex-wrap px-4 py-[10px] gap-2 rounded-2xl bg-secondary",
     dir: "auto",
     children: [p ? (0, t.jsx)(td, {
      message: p
     }) : m.success ? (0, t.jsx)(eK.f, {
      blocks: m.data
     }) : (0, t.jsx)("span", {
      className: "whitespace-pre-wrap break-words",
      children: x
     }), h]
    }), l && (0, t.jsx)(tn, {
     message: a,
     isQueryMessage: !0,
     isActivelyStreaming: r
    })]
   })]
  })
 }, eH.U);

 function td(e) {
  let {
   message: s
  } = e, [a, n] = (0, _.useState)(!1), {
   selectedText: r
  } = s.canvasContext;
  return r ? (0, t.jsxs)("div", {
   className: "flex flex-col items-start gap-3 w-full",
   children: [(0, t.jsxs)("button", {
    type: "button",
    onClick: () => n(e => !e),
    className: "flex items-start gap-1 text-left w-full cursor-pointer",
    "data-testid": "canvas-context-toggle",
    "aria-expanded": a,
    children: [(0, t.jsx)("span", {
     className: "whitespace-pre-wrap break-words flex-1",
     children: s.userPrompt
    }), (0, t.jsx)("span", {
     className: "flex-shrink-0 text-subtle mt-0.5",
     children: a ? (0, t.jsx)(eq.f, {
      size: 16
     }) : (0, t.jsx)(ef.f, {
      size: 16
     })
    })]
   }), a && (0, t.jsxs)("div", {
    className: "flex justify-start gap-3 w-full",
    "data-testid": "canvas-context-expanded",
    children: [(0, t.jsx)("div", {
     className: "w-0 flex-shrink-0 self-stretch border-l border-subtle"
    }), (0, t.jsxs)("div", {
     className: "flex flex-col gap-0.5 text-subtle text-xs min-w-0",
     children: [(0, t.jsx)("span", {
      className: "font-semibold",
      children: "Selected text"
     }), (0, t.jsx)("span", {
      className: "whitespace-pre-wrap break-words italic",
      children: r
     })]
    })]
   })]
  }) : (0, t.jsx)("span", {
   className: "whitespace-pre-wrap break-words",
   children: s.userPrompt
  })
 }
 var tc = e.i(973254),
  tu = e.i(546691);

 function tf() {
  let e = (0, g.r)("otter-chat.reconnectingBanner");
  return (0, t.jsxs)(tc.f, {
   color: "warning",
   className: "mb-3",
   role: "status",
   "data-testid": "chat-reconnecting-banner",
   children: [(0, t.jsx)(tc.f.Icon, {
    icon: (0, t.jsx)(tu.f, {})
   }), (0, t.jsx)(tc.f.Content, {
    description: e("title")
   })]
  })
 }
 var th = e.i(80400),
  tm = e.i(74766),
  tp = e.i(335387),
  tx = e.i(408491),
  tg = e.i(565729);
 e.i(231143);
 var t_ = e.i(711286),
  tv = e.i(276508),
  ty = e.i(156859),
  tb = e.i(215484),
  tj = e.i(978765),
  tw = e.i(153747),
  tN = e.i(90327);
 let tC = (0, tx.$)("otter-chat.connector-resume"),
  tS = [];
 var tE = e.i(556440),
  tk = e.i(531771),
  tM = e.i(333599);
 let tU = (0, tx.$)("otter-chat.connector-banners");

 function tI({
  displayName: e,
  iconUrl: s
 }) {
  let [a, n] = (0, _.useState)(!1);
  return !s || a ? (0, t.jsx)("span", {
   className: "inline-flex h-5 w-5 flex-none items-center justify-center rounded bg-subtle text-[10px] font-semibold text-palette-gray-600",
   children: e.slice(0, 1).toUpperCase()
  }) : (0, t.jsx)("img", {
   alt: "",
   className: "h-5 w-5 flex-none",
   height: 20,
   src: s,
   width: 20,
   onError: () => n(!0)
  })
 }

 function tR({
  integration: e,
  locked: a,
  messageUuid: n,
  screen: r,
  selectedChatMode: i,
  expanded: l,
  onDismiss: c,
  onToggle: u,
  onConnect: f,
  onUpgrade: h
 }) {
  let m = (0, g.r)("otter-chat"),
   p = tk.N[e.name],
   x = p?.displayName ?? e.display_name ?? e.name,
   v = a || !e.connected ? m("connectorBanner.connectTitle", {
    name: x
   }) : x,
   y = a ? "paywalled" : e.connected && e.needs_reconnect ? "needsReconnect" : e.connected ? "connected" : "disconnected";
  return (0, _.useEffect)(() => {
   (0, e8.D)({
    ChatMessageUUID: n,
    ChatConnectorBannerKind: y,
    IntegrationName: e.name,
    Screen: r,
    SelectedChatMode: i
   })
  }, [n, y, e.name, r, i]), (0, t.jsxs)("div", {
   className: (0, s.P)("flex w-full items-center gap-3 rounded-lg border border-subtle px-4 py-4", a ? "bg-palette-purple-100" : "bg-default"),
   "data-testid": `connector-banner-${e.name}`,
   children: [(0, t.jsx)(tI, {
    displayName: x,
    iconUrl: e.icon_url
   }), (0, t.jsxs)("div", {
    className: "flex min-w-0 flex-1 flex-col items-start gap-0.5",
    children: [(0, t.jsx)("span", {
     className: "w-full truncate text-left text-sm font-semibold text-palette-gray-950",
     children: v
    }), (0, t.jsx)("span", {
     className: "text-xs text-subtle",
     children: m("connectorBanner.subtitle")
    })]
   }), (0, t.jsxs)("div", {
    className: "flex shrink-0 items-center gap-2",
    children: [(0, t.jsx)(Y.f, {
     size: "sm",
     variant: "ghost",
     onClick: () => {
      (0, d.z)((0, o.AR)({
       ChatConnectorBannerKind: y,
       ChatIntegrationSource: o.X3.inChatBanner,
       ChatMessageUUID: n,
       IntegrationName: e.name,
       Screen: r,
       SelectedChatMode: i
      })), c()
     },
     children: m("workModeUpsell.notNow")
    }), a ? (0, t.jsx)(Y.f, {
     className: "bg-default hover:bg-default",
     size: "sm",
     variant: "outlineNeutral",
     version: "legacy",
     onClick: () => {
      (0, d.z)((0, o.FG)({
       ChatIntegrationSource: o.X3.inChatBanner,
       ChatMessageUUID: n,
       IntegrationName: e.name,
       Screen: r,
       SelectedChatMode: i
      })), h()
     },
     children: m("integrationsDropdown.upsellBanner.cta")
    }) : e.connected && e.needs_reconnect ? (0, t.jsx)(Y.f, {
     className: "hover:bg-default",
     size: "sm",
     variant: "outlineNeutral",
     version: "legacy",
     onClick: () => {
      (0, d.z)((0, o.yh)({
       Screen: r,
       IntegrationName: e.name,
       Expanded: l,
       ChatIntegrationSource: o.X3.inChatBanner,
       ChatMessageUUID: n,
       SelectedChatMode: i
      })), f()
     },
     children: m("connectorBanner.reconnect")
    }) : e.connected ? (0, t.jsx)(tp.f, {
     "aria-label": m("connectorBanner.enableLabel", {
      name: x
     }),
     checked: e.enabled,
     onCheckedChange: t => {
      (0, d.z)((0, o.VT)({
       Screen: r,
       IntegrationName: e.name,
       IsStateOn: t,
       Expanded: l,
       ChatIntegrationSource: o.X3.inChatBanner,
       ChatMessageUUID: n,
       SelectedChatMode: i
      })), u(t)
     }
    }) : (0, t.jsx)(Y.f, {
     className: "hover:bg-default",
     size: "sm",
     variant: "outlineNeutral",
     version: "legacy",
     onClick: () => {
      (0, d.z)((0, o.yh)({
       Screen: r,
       IntegrationName: e.name,
       Expanded: l,
       ChatIntegrationSource: o.X3.inChatBanner,
       ChatMessageUUID: n,
       SelectedChatMode: i
      })), f()
     },
     children: m("connectorBanner.addConnector")
    })]
   })]
  })
 }

 function tD({
  message: e,
  requestedNames: s
 }) {
  let {
   Screen: a,
   SelectedChatMode: n
  } = (0, e8.w)(), r = (0, m.y)(O.k), i = (0, m.y)(O.W), l = i?.thread_uuid, {
   data: o
  } = (0, tj.U)(l), {
   data: d
  } = (0, u.f)((0, tg.f)()), c = (0, tE.f)(l), {
   openAuthorizationPage: h
  } = (0, tb.f)(), {
   showModal: p
  } = (0, t_.i)(L.G), x = (0, N.f)("chat_sandbox_agent"), [v, y] = (0, _.useState)(() => new Set((0, tN.Y)((0, tN.E)(), e.uuid, l))), j = (0, _.useMemo)(() => Array.from(v), [v]), [w, C] = (0, _.useState)([]), S = !d || d.plan.type === tv.Y.FREE, {
   markPendingResume: E,
   stagePendingResume: k
  } = function({
   message: e,
   requestedNames: t,
   integrations: s,
   chatUuid: a,
   locked: n,
   blockedNames: r,
   declinedNames: i
  }) {
   let l = (0, f.d)(),
    {
     postMessage: o
    } = (0, e7.f)(),
    d = (0, g.r)("otter-chat"),
    c = (0, tw.X)(),
    u = r ?? tS,
    h = i ?? tS,
    m = (0, _.useRef)((0, tN.r)((0, tN.E)(), e.uuid, a)),
    [p, x] = (0, _.useState)(!m.current);
   (0, _.useEffect)(() => {
    m.current && a && l.invalidateQueries({
     queryKey: (0, tj.u)(a)
    }).finally(() => {
     x(!0)
    })
   }, [a, l]);
   let v = (0, _.useCallback)(() => {
     a && (0, tN.Q)({
      threadUuid: a,
      responseMessageUuid: e.uuid,
      queryMessageUuid: (0, ei.e)(e),
      requestedNames: t,
      declinedNames: h
     })
    }, [a, h, e, t]),
    y = (0, _.useCallback)(() => {
     a && (0, tN.b)({
      threadUuid: a,
      responseMessageUuid: e.uuid,
      queryMessageUuid: (0, ei.e)(e),
      requestedNames: t,
      declinedNames: h
     })
    }, [a, h, e, t]);
   return (0, _.useEffect)(() => {
    if (!a || !e.finished || 0 === t.length) return;
    let r = (0, tN.E)(),
     i = t.filter(t => new Set([...h, ...(0, tN.Y)(r, e.uuid, a)]).has(t)),
     f = (0, tN.w)(t, s, i, n);
    if (u.some(e => t.includes(e) && !i.includes(e)) || f.length > 0) return;
    let m = (0, tN.r)(r, e.uuid, a),
     x = (0, tN.s)(t, s, i);
    if (x.length > 0) {
     if (n || !m || !p) return
    } else if (0 === i.length) return;
    let g = l.getQueryData(["messages", a]);
    if ((0, tN.h)(g, e) || (0, tN.q)(g, e)) {
     m && (0, tN.i)();
     return
    }
    if (!(0, tN.k)(e.uuid)) return;
    let _ = r?.queryMessageUuid ?? (0, ei.e)(e),
     v = _ ? (0, tN.d)(g, _) : void 0;
    o(a, function({
     enabledNames: e,
     declinedNames: t,
     locale: s,
     t: a
    }) {
     let n = (0, tN.Z)(e),
      r = (0, tN.Z)(t),
      i = (0, tN.a)(r, s),
      l = (0, tN.a)(n, s);
     if (0 === n.length) {
      let [e] = r;
      return 1 === r.length && e ? a("connectorBanner.declineOne", {
       name: e
      }) : a("connectorBanner.declineMany", {
       names: i
      })
     }
     if (0 === r.length) {
      let [e] = n;
      return 1 === n.length && e ? a("connectorBanner.resumeOne", {
       name: e
      }) : a("connectorBanner.resumeMany", {
       names: l
      })
     }
     let [o] = n;
     return 1 === n.length && o ? a("connectorBanner.resumeOneWithDecline", {
      name: o,
      declined: i
     }) : a("connectorBanner.resumeManyWithDecline", {
      names: l,
      declined: i
     })
    }({
     enabledNames: x,
     declinedNames: i,
     locale: c,
     t: d
    }), void 0, void 0, void 0, void 0, {
     omitAmbientContext: !0,
     contextRefs: (0, tN.c)(v)
    }).then(t => {
     void 0 === t ? (0, tN.X)(e.uuid) : (0, tN.i)()
    }).catch(t => {
     (0, tN.X)(e.uuid), tC.error({
      eventName: "ConnectorResume_SendFailed",
      error: t
     })
    })
   }, [a, h, s, c, n, e, p, u, o, l, t, d]), {
    markPendingResume: v,
    stagePendingResume: y
   }
  }({
   message: e,
   requestedNames: s,
   integrations: o,
   chatUuid: l,
   locked: S,
   blockedNames: w,
   declinedNames: j
  });
  if ((0, _.useEffect)(() => {
    for (let t of s) {
     let s = tk.N[t];
     if (!s) {
      (0, e8.i)({
       ChatMessageUUID: e.uuid,
       ConnectorBannerSkippedReason: "unknownConnector",
       IntegrationName: t,
       Screen: a,
       SelectedChatMode: n
      }) && tU.warn({
       eventName: "UnknownConnectorName",
       attributes: {
        ConnectorName: t
       }
      });
      continue
     }
     if (void 0 === o) continue;
     let r = o.find(e => e.name === t);
     S || r || "toggle" === s.action || (0, e8.i)({
      ChatMessageUUID: e.uuid,
      ConnectorBannerSkippedReason: "unavailableToUser",
      IntegrationName: t,
      Screen: a,
      SelectedChatMode: n
     })
    }
   }, [s, o, S, e.uuid, a, n]), !d) return null;
  let M = new Map(tk.M.map(e => [e.name, e])),
   U = s.flatMap(e => {
    let t = tk.N[e];
    if (!t) return [];
    let s = o?.find(t => t.name === e);
    if (s) return [s];
    if ("toggle" === t.action) return [{
     name: e,
     display_name: t.displayName,
     connected: !0,
     enabled: !1,
     icon_url: t.iconUrl
    }];
    if (!S) return [];
    let a = M.get(e);
    return a ? [a] : [{
     name: e,
     display_name: t.displayName,
     connected: !1,
     enabled: !1,
     icon_url: ""
    }]
   }).filter(e => !v.has(e.name) && tk.N[e.name]);
  return 0 === U.length ? null : (0, t.jsx)("div", {
   className: "my-2 flex w-full flex-col gap-3",
   children: U.map(s => {
    let i = tk.N[s.name];
    return i ? (0, t.jsx)(tR, {
     integration: s,
     locked: S,
     messageUuid: e.uuid,
     screen: a,
     selectedChatMode: n,
     expanded: r,
     onConnect: () => {
      if (x && "google-drive" === s.name && !(s.connected && s.needs_reconnect)) {
       k(), p(L.G);
       return
      }
      if ("toggle" !== i.action) {
       if ("redirect" === i.action) {
        E(), (0, T.L)(e => {
         e.location.href = i.href
        });
        return
       }
       h({
        oauthClient: i.oauthClient,
        redirectPath: i.redirectPath,
        appName: i.displayName,
        scope: i.scope,
        beforeRedirect: () => {
         E(), l && ty.f.setItem(b.T, l)
        }
       })
      }
     },
     onDismiss: () => {
      y(e => {
       let t = new Set(e);
       return t.add(s.name), t
      })
     },
     onToggle: e => {
      e ? (C(e => e.includes(s.name) ? e : [...e, s.name]), c.mutateAsync({
       chatUuid: l,
       name: s.name,
       enabled: !0
      }).then(() => {
       E()
      }).catch(() => void 0).finally(() => {
       C(e => e.filter(e => e !== s.name))
      })) : c.mutate({
       chatUuid: l,
       name: s.name,
       enabled: e
      })
     },
     onUpgrade: () => {
      (0, ts.f)({
       feature: "connectors"
      })
     }
    }, s.name) : null
   })
  })
 }

 function tz({
  message: e
 }) {
  let s = (0, N.f)("connectors_banners_in_chat") ? (0, tM.x)(e.step_blocks ?? []) : [];
  return e.finished && 0 !== s.length ? (0, t.jsx)(v.m, {
   fallback: null,
   onError: (0, D.f)({
    loggerName: "otter-chat",
    eventName: "ConnectorBanners_Error",
    section: "ConnectorBanners"
   }),
   children: (0, t.jsx)(tD, {
    message: e,
    requestedNames: s
   })
  }) : null
 }
 var tP = e.i(105346),
  tq = e.i(84016);

 function tF(e) {
  let {
   messageUUID: n
  } = e, r = (0, g.r)("otter-chat"), [i, l] = (0, _.useState)(""), o = (0, _.useRef)(null), {
   rateMessage: d
  } = e1(), c = (0, m.F)(O.T);
  (0, _.useEffect)(() => {
   o.current?.focus()
  }, []);
  let u = (0, t.jsx)(tP.g, {
   children: (0, t.jsxs)(tP.D, {
    children: [(0, t.jsx)(tP.n, {
     children: (0, t.jsx)(tP.Y, {
      children: (0, t.jsxs)("div", {
       className: "flex flex-col items-start gap-1 p-3 rounded-md max-w-[225px]",
       children: [(0, t.jsx)("span", {
        className: "text-on-inverse font-semibold text-sm",
        children: r("downvoteFeedback.disclaimerTitle")
       }), (0, t.jsx)("span", {
        className: "text-on-inverse font-regular text-sm",
        children: r("downvoteFeedback.disclaimerBody")
       })]
      })
     })
    }), (0, t.jsx)(tP.y, {
     asChild: !0,
     children: (0, t.jsx)("span", {
      children: (0, t.jsx)(tq.f, {
       size: 24
      })
     })
    })]
   })
  });
  return (0, t.jsxs)("div", {
   className: "flex flex-col p-4 bg-secondary rounded-xl items-start self-stretch gap-6",
   children: [(0, t.jsxs)("div", {
    className: "flex items-start justify-between self-stretch",
    children: [(0, t.jsxs)("div", {
     className: "flex items-center gap-1",
     children: [(0, t.jsx)("span", {
      className: "text-default font-semibold text-lg",
      children: r("downvoteFeedback.whyNotHelpful")
     }), u]
    }), (0, t.jsx)(a.f, {
     size: "md",
     variant: "ghost",
     shape: "square",
     "aria-label": "Close feedback input",
     className: "w-6 h-6 active:bg-secondary",
     onClick: () => c(e => {
      let t = new Set(e);
      return t.delete(n), t
     }),
     children: (0, t.jsx)(H.f, {
      size: 24
     })
    })]
   }), (0, t.jsxs)("div", {
    className: "flex flex-col gap-3 items-end self-stretch",
    children: [(0, t.jsxs)("div", {
     className: "flex flex-col items-start gap-2 self-stretch",
     children: [(0, t.jsx)("textarea", {
      ref: o,
      className: (0, s.P)("w-full border-2 border-solid rounded-md bg-default px-3 py-2 h-24 resize-none focus:outline-none", i.length <= 500 ? "border-primary-strong" : "border-negative-strong"),
      placeholder: r("downvoteFeedback.placeholder"),
      value: i,
      onChange: e => l(e.target.value)
     }), i.length > 500 && (0, t.jsx)("p", {
      className: "text-sm font-regular text-[#EB5757]",
      children: r("downvoteFeedback.maxLength", {
       max: 500
      })
     })]
    }), (0, t.jsx)(Y.f, {
     className: (0, s.P)("rounded-lg"),
     disabled: 0 === i.length || i.length > 500,
     onClick: () => d(n, !1, i),
     children: r("downvoteFeedback.submit")
    })]
   })]
  })
 }
 var tT = e.i(3150);
 let tA = (0, _.memo)(function(e) {
  let {
   message: a,
   dataMessageUuid: n,
   isActivelyStreaming: r,
   scrollRootRef: i
  } = e, l = (0, g.r)("otter-chat.messageActions"), {
   showMessageActions: o
  } = (0, eW.K)(), c = (0, m.y)(O.T), u = (0, m.y)(O.W), f = (0, m.y)(O.l), h = (0, ei.r)(), p = (0, m.y)(O.k), x = (0, er.b)(), v = (0, _.useRef)(null), y = "bot_response" === a.type && (a.finished || f.includes(a.uuid)), b = (0, _.useCallback)(() => {
   (0, e8.P)({
    ChatMessageUUID: a.uuid,
    Screen: h,
    Expanded: p,
    SelectedChatMode: x
   })
  }, [p, a.uuid, h, x]);
  (0, th.f)({
   enabled: y,
   elementRef: v,
   rootRef: i,
   onImpression: b
  });
  let j = (0, el.B)(a.text),
   w = !a.finished && j;
  return (0, t.jsxs)("div", {
   ref: v,
   className: "flex flex-col items-start self-stretch gap-3",
   "data-message-uuid": n,
   children: [(0, t.jsxs)("div", {
    className: "flex flex-col items-start self-stretch gap-1",
    onCopy: () => {
     (0, d.z)("Chat2_Response_Inline_Copy", {
      Screen: h,
      Expanded: p,
      ChatMessageUUID: a.uuid,
      SelectedChatMode: x
     })
    },
    children: [(0, t.jsx)(tT.f, {
     message: a
    }), (0, t.jsx)("div", {
     className: "self-stretch",
     children: (0, t.jsx)(tz, {
      message: a
     })
    }), !w && (0, t.jsx)("div", {
     className: (0, s.P)(j && "self-stretch"),
     children: (0, t.jsx)(tm.V, {
      msgUUID: a.uuid,
      msgText: a.text,
      msgType: a.type
     })
    }), f.includes(a.uuid) && (0, t.jsx)("div", {
     className: "text-subtle text-md italic pt-4 pb-2",
     children: l("stoppedResponse")
    })]
   }), o && u?.thread_uuid !== "0" && (0, t.jsx)(tn, {
    message: a,
    isActivelyStreaming: r
   }), c.has(a.uuid) && (0, t.jsx)(tF, {
    messageUUID: a.uuid
   })]
  })
 }, eH.U);
 var tL = e.i(536186),
  tB = e.i(92716),
  t$ = e.i(387307),
  tO = e.i(608162),
  tW = e.i(358008);
 let tH = ["w-[75%]", "w-[45%]", "w-[60%]"];

 function tK({
  currentContextHash: e,
  variant: a = "default"
 }) {
  let n = (0, g.r)("otter-chat"),
   {
    postMessage: r
   } = (0, e7.f)(),
   [i, l] = (0, m.q)(O.W),
   {
    addNewSession: c
   } = (0, ex.f)(),
   u = (0, m.y)(O.a),
   f = (0, tB.i)(),
   h = (0, er.b)(),
   p = (0, N.f)("chat_sandbox_agent"),
   x = p ? (0, tt.o)(f, {
    useChatWorkModes: !0
   }) : void 0,
   _ = (0, ei.r)(),
   v = (0, m.y)(O.k),
   y = (0, t$.f)(i?.thread_uuid),
   b = "centered" === a,
   j = e !== u?.context_hash || p && x !== u?.mode,
   w = (0, s.P)("flex flex-col", b ? "w-full items-start gap-3" : "items-start justify-end gap-4 self-stretch h-full"),
   C = !b && (0, t.jsx)("p", {
    className: "text-xs font-semibold text-subtle px-1",
    children: n("suggestions")
   });
  return u?.state !== "ready" || j ? (0, t.jsxs)("div", {
   className: w,
   "data-testid": "suggested-questions",
   children: [C, tH.map(e => (0, t.jsx)("div", {
    className: (0, s.P)("flex w-full items-center", "h-9"),
    children: (0, t.jsx)(tL.l, {
     className: (0, s.P)(e, "h-9")
    })
   }, e))]
  }) : (0, t.jsxs)("div", {
   className: w,
   "data-testid": "suggested-questions",
   children: [C, u?.questions.map(e => {
    let s = e.short_question || e.question,
     a = p && !!e.short_question && e.short_question !== e.question,
     f = {
      Screen: _,
      Expanded: v,
      SuggestedQuestionID: e.uuid,
      SuggestedQuestionText: e.question,
      IsDynamic: e.is_dynamic,
      EnabledIntegrationList: y,
      SelectedChatMode: h
     };
    return (0, t.jsx)(tW.f, {
     caption: e.question,
     enabled: a,
     children: (0, t.jsx)(Y.f, {
      textWrap: !0,
      variant: "softNeutral",
      className: "flex items-center rounded-2xl py-2 px-4 text-sm font-semibold",
      dir: "auto",
      iconStart: e.icon_url ? (0, t.jsx)(tO.f, {
       iconUrl: e.icon_url
      }) : void 0,
      onMouseEnter: () => {
       (0, d.z)((0, o.DY)({
        ...f,
        SuggestedQuestionsList: u?.questions.map(e => ({
         query_content: e.query_content,
         question: e.question,
         isIconURLShown: !!e.icon_url
        })) ?? []
       }))
      },
      onClick: () => {
       (0, d.z)((0, o.zA)(f));
       let t = i?.thread_uuid || crypto.randomUUID();
       i || (l({
        thread_uuid: t,
        title: n("untitledSession"),
        last_activity_at: Math.floor(Date.now() / 1e3),
        isNew: !0
       }), c({
        thread_uuid: t,
        title: n("untitledSession"),
        last_activity_at: Math.floor(Date.now() / 1e3)
       })), r(t, e?.query_content || e.question, void 0, void 0, e.uuid)
      },
      children: s
     })
    }, e.uuid)
   })]
  })
 }
 var tQ = e.i(158299),
  tX = e.i(538627),
  tG = e.i(704786),
  tY = e.i(193949),
  tV = e.i(618372),
  tJ = e.i(341438),
  tZ = e.i(877139),
  t0 = e.i(277109),
  t1 = e.i(340932),
  t2 = e.i(751377),
  t3 = e.i(253603);
 let t8 = (e, t) => {
   let s = e.current;
   s && s.scrollTo({
    top: s.scrollHeight,
    behavior: t
   })
  },
  t4 = `cubic-bezier(${q._.join(",")})`;

 function t5({
  visible: e
 }) {
  let s = 1e3 * !(0, z.p)();
  return (0, t.jsx)(p.default, {
   src: "/nextjs/svgs/otter-chat/new-chat-gradient.svg",
   width: 1145,
   height: 169,
   alt: "",
   className: "pointer-events-none absolute top-0 left-0 h-auto w-full select-none",
   style: {
    transition: `opacity ${s}ms ${t4}, transform ${s}ms ${t4}`,
    opacity: +!!e,
    transform: e ? "translateY(0)" : "translateY(-100%)",
    zIndex: e ? -10 : 50
   }
  })
 }

 function t6({
  otid: e,
  collapseControl: p,
  forceFullscreen: q = !1,
  syncThreadToUrl: $ = !0
 }) {
  let H = (0, eW.K)(),
   Y = (0, g.r)("otter-chat"),
   {
    data: V
   } = (0, C.t)(e ?? "", ["otid", "title"]),
   J = (0, x.usePathname)(),
   Z = (0, x.useRouter)(),
   ee = (0, x.useSearchParams)(),
   et = (0, f.d)(),
   es = (0, F.f)(),
   [ea, en] = (0, m.q)(O.W),
   eo = J === `/${j.H.OTTER_CHAT}`;
  (0, i.f)(eo ? ea?.title ?? "Chat" : "", {
   contentType: "chat",
   contentCreatedAt: ea?.last_activity_at ? 1e3 * ea.last_activity_at : void 0
  });
  let ed = (0, m.F)(O.Q),
   ec = (0, m.F)(O.B),
   eu = (0, m.F)(O.M),
   ef = (0, _.useRef)(null),
   [eh, em] = (0, _.useState)(null),
   [ep, eg] = (0, m.q)(O.R),
   [ey, eb] = (0, _.useState)(null),
   ej = (0, _.useRef)(0),
   ew = (0, _.useRef)(!1),
   eN = (0, _.useRef)(!1),
   eC = (0, _.useRef)(!0),
   eS = (0, _.useRef)(0),
   eE = (0, _.useRef)(0),
   ek = (0, m.F)(O.j),
   [eM, eU] = (0, m.q)(O.X),
   eI = (0, _.useRef)(ea?.thread_uuid ?? null),
   {
    addNewSession: eR,
    renameSession: ez
   } = (0, ex.f)(),
   {
    postMessage: eP
   } = (0, e7.f)();
  ! function() {
   let e = (0, N.g)("people_tags_rollout", "enabled"),
    [t, s] = (0, m.q)(O.j),
    a = (0, _.useMemo)(() => [...new Set(t.filter(e => "person" === e.type).map(e => e.context_id.trim().toLowerCase()).filter(Boolean))], [t]),
    {
     data: n
    } = (0, u.f)((0, I.m)(a, {
     enabled: e && a.length > 0
    }));
   (0, _.useEffect)(() => {
    n?.length && s(e => (0, ei.b)(e, n))
   }, [n, s])
  }();
  let [eq, eF] = (0, m.q)(O.t), eT = (0, m.y)(O.C), eA = (0, m.F)(O.I), [eL, eB] = (0, _.useState)(!1), [e$, eO] = (0, _.useState)(0), eK = (0, _.useRef)(null), eQ = (0, _.useRef)(null), eX = (0, m.y)(O.k), {
   loadSessionBasedOnContext: eG
  } = function() {
   let e = (0, m.F)(O.W),
    t = (0, m.y)(O.I),
    s = (0, m.y)(O.C),
    a = (0, m.F)(O.j),
    {
     data: n
    } = (0, u.f)((0, U.f)({
     name: "CHAT_SESSION_TTL_IN_SECS"
    }));
   return {
    loadSessionBasedOnContext: r => {
     let i = null !== r ? s?.find(e => e.metadata?.last_applied_context_ref?.some(e => e.id === r)) : void 0;
     if (!i) {
      (0, el.M)("delete", ["threadUUID"]), e(void 0);
      return
     }
     let l = t[i.thread_uuid];
     if (l && n && (0, tZ.f)(new Date, l) > Number(n)) {
      (0, el.M)("delete", ["threadUUID"]), e(void 0);
      return
     }(0, el.M)("add", [JSON.stringify({
      threadUUID: i.thread_uuid
     })]), e({
      thread_uuid: i.thread_uuid,
      title: i.title,
      last_activity_at: i.last_activity_at,
      session_status: i.session_status,
      isNew: !1
     }), i.metadata?.last_applied_context_ref && a((0, ei.g)(i.metadata.last_applied_context_ref))
    }
   }
  }(), {
   isDesktop: eY
  } = (0, r.z)(), eV = (0, eH.g)(), eJ = (0, l.I)(eY), {
   deleteMessage: eZ
  } = e3(), {
   data: e0,
   readyState: e1
  } = (0, P.G)(), e8 = (0, N.f)("chat_sandbox_agent"), e4 = (0, tB.i)(), e5 = (0, tB.p)(), e6 = (0, er.b)(), e9 = (0, ei.r)(), ts = e8 ? (0, tt.o)(e4, {
   useChatWorkModes: !0
  }) : void 0, ta = (0, m.F)(O.a), tn = (0, N.f)("stop_chat_response_streaming_web"), tr = (0, N.g)("people_tags_rollout", "enabled"), ti = (0, N.f)("chat_sandbox_agent"), tl = (0, N.f)("connectors_banners_in_chat"), [td, tc] = (0, m.q)(O.l), [tu, th] = (0, _.useState)(!1), [tm, tp] = (0, _.useState)(!1), [tx, tg] = (0, _.useState)(!1), [t_, tv] = (0, m.q)(O.N), {
   updateTutorial: ty,
   isTutorialCompleted: tb,
   isTutorialsLoading: tj
  } = (0, S.f)(), {
   canShowPersonaEducation: tw,
   isLoading: tN
  } = function() {
   let e = (0, N.f)("user_edited_persona"),
    {
     workspace: t,
     isLoading: s
    } = (0, tX.f)(),
    {
     data: a,
     isLoading: n
    } = (0, u.f)((0, tQ.f)()),
    {
     isTutorialCompleted: r,
     isTutorialsLoading: i
    } = (0, S.f)(),
    l = t?.settings,
    o = e && l?.user_persona_enabled === !0 && l?.hipaa_compliance_enabled === !1 && a?.settings?.persona_storage_enabled === !0,
    d = e && (i || s || n);
   return {
    canShowPersonaEducation: !d && o && !1 === r("ai_persona_education"),
    isLoading: d
   }
  }(), tC = tw && !tm, tS = !tj && !1 === tb("chat_v2_private_chat"), tE = H.showPrivacyBanner && (tC || !tC && !tN && tS), {
   showArtifactPreview: tk,
   selectedArtifact: tU,
   isLoading: tI,
   isError: tR,
   closeArtifactPreview: tD
  } = function() {
   let e = (0, N.f)("chat_sandbox_agent"),
    [t, s] = (0, m.q)(O.Q),
    a = (0, m.y)(O.W),
    n = (0, x.usePathname)(),
    r = (0, x.useRouter)(),
    i = (0, x.useSearchParams)(),
    l = i.get("artifactId"),
    o = (0, u.f)({
     ...(0, tG._)(l),
     enabled: !!l && e
    }),
    d = t?.id === l ? t : null,
    c = o.data && d ? {
     ...d,
     ...o.data,
     preview_url: o.data.preview_url ?? d.preview_url,
     session_title: o.data.session_title ?? d.session_title
    } : o.data ?? d,
    f = e && !!l,
    h = (0, _.useCallback)(() => {
     let e = new URLSearchParams((0, T.h)(e => e.location.search, "") || i.toString());
     e.delete("artifactId");
     let t = e.toString();
     s(null), r.replace(t ? `${n}?${t}` : n)
    }, [n, r, i, s]),
    p = c?.thread_uuid,
    g = a?.thread_uuid;
   return (0, _.useEffect)(() => {
    if (!e || !l) return;
    let t = new URLSearchParams((0, T.h)(e => e.location.search, "")).get("threadUUID") ?? g;
    p && t && p !== t && h()
   }, [g, l, h, e, p]), {
    showArtifactPreview: f,
    selectedArtifact: c,
    isLoading: o.isLoading && !c,
    isError: o.isError && !c,
    closeArtifactPreview: h
   }
  }(), tz = (0, _.useRef)(!1), tP = (0, _.useRef)(null), tq = (0, _.useRef)(!1), tF = (0, _.useRef)(!1), tT = (0, _.useRef)(!1), {
   isWorkModeUpsellGated: tL,
   isWorkModePendingPlan: t$
  } = (0, te.f)(), tO = (0, _.useCallback)(e => {
   $ && (0, el.M)("add", [JSON.stringify({
    threadUUID: e
   })])
  }, [$]), tW = (0, _.useCallback)(() => {
   tz.current = !0;
   let e = new URLSearchParams(ee.toString());
   e.delete("threadUUID"), e8 && (ed(null), e.delete("artifactId"));
   let t = e.toString();
   Z.replace(t ? `${J}?${t}` : J)
  }, [e8, J, Z, ee, ed]);
  (0, _.useEffect)(() => {
   tz.current = !1
  }, [ee]), (0, tJ.f)(), (0, tV.f)();
  let tH = (0, _.useMemo)(() => J.startsWith(`${j.H.GROUP}/`) ? J.split("/")[2] : null, [J]),
   {
    data: t4
   } = (0, u.f)((0, M.f)(tH ?? "")),
   t9 = (0, _.useMemo)(() => {
    let e = J.split("/").filter(Boolean);
    return "view" === e[0] && "company" === e[1] && e[2] ? decodeURIComponent(e[2]) : null
   }, [J]),
   t7 = (0, _.useMemo)(() => {
    let e = J.split("/").filter(Boolean);
    return "view" === e[0] && "person" === e[1] && e[2] ? decodeURIComponent(e[2]).trim().toLowerCase() : null
   }, [J]),
   {
    data: se
   } = (0, u.f)((0, I.C)(t7 ?? "", {
    enabled: tr && !!t7
   })),
   st = (0, _.useMemo)(() => ee.get("artifactId"), [ee]),
   ss = (0, _.useMemo)(() => ea?.thread_uuid !== void 0 && ea?.isNew === !1, [ea]),
   sa = (0, _.useRef)(null);
  (0, _.useEffect)(() => {
   let e = ea?.thread_uuid ?? null;
   if (null === sa.current) {
    sa.current = e;
    return
   }
   e !== sa.current && (ec(), sa.current = e)
  }, [ea?.thread_uuid, ec]), (0, _.useEffect)(() => () => {
   let e = ea?.thread_uuid;
   e && eA(t => ({
    ...t,
    [e]: new Date
   })), tv(void 0)
  }, [ea?.thread_uuid]);
  let {
   data: sn,
   hasNextPage: sr,
   fetchNextPage: si,
   isFetching: sl
  } = (0, c.f)((0, E.t)({
   threadUuid: ea?.thread_uuid,
   enabled: ss,
   onRatings: e => {
    for (let t of e) eu(e => ({
     ...e,
     [t.chat_message_uuid]: t.rating
    }))
   }
  }));
  ! function({
   threadUuid: e,
   isNew: t,
   messages: s,
   isFetching: a
  }) {
   let n = (0, m.F)(O.$),
    r = (0, _.useRef)(void 0),
    i = (0, _.useRef)(new Set),
    l = (0, _.useRef)(new Set),
    o = (0, _.useRef)(void 0);
   (0, _.useEffect)(() => {
    let d = o.current;
    if (d !== e && (d && i.current.delete(d) && l.current.add(d), r.current = void 0, o.current = e), !e) return;
    if (t) {
     l.current.has(e) || (i.current.add(e), r.current = e);
     return
    }
    if (i.current.has(e)) {
     r.current = e;
     return
    }
    if (a || !s || r.current === e) return;
    let c = s.findLast(e => "bot_query" === e.type);
    n((c?.attachments ?? []).flatMap(e => {
     let t = e.file_id,
      s = e.status?.toLowerCase();
     if (!t || "failed" === s || "error" === s) return [];
     let a = e.filename || t,
      n = e.source?.toLowerCase() === "google_drive" ? "google_drive" : "local",
      r = e.type?.includes("/") ? e.type : void 0;
     return [{
      clientId: t,
      fileId: t,
      sourceFileId: e.source_file_id ?? void 0,
      name: a,
      mimeType: r ?? (0, e2.k)(a) ?? "application/octet-stream",
      source: n,
      url: e.link ?? void 0,
      size: null == e.file_size ? void 0 : String(e.file_size),
      status: "ready",
      isLoading: !1
     }]
    })), r.current = e
   }, [a, t, s, n, e])
  }({
   threadUuid: ea?.thread_uuid,
   isNew: ea?.isNew,
   messages: sn,
   isFetching: sl
  });
  let so = (0, _.useMemo)(() => [...new Set((sn ?? []).flatMap(e => (e.context_refs ?? []).filter(e => "person" === e.type || "calendar_meeting_participant_email" === e.type).map(e => e.ref_id.trim().toLowerCase()).filter(Boolean)))], [sn]),
   {
    data: sd
   } = (0, u.f)((0, I.m)(so, {
    enabled: tr && so.length > 0
   })),
   sc = (0, _.useMemo)(() => new Map((sd ?? []).map(e => [e.email.toLowerCase(), e.display_name])), [sd]);
  (0, t0.f)(sn), (0, tY.f)(sn), (0, er.o)(ea?.thread_uuid);
  let su = sn?.at(-1),
   sf = su?.finished === !1,
   sh = su?.uuid,
   sm = (0, ei.e)(su),
   sp = void 0 !== sh && sf && (!tn || !td.includes(sh)),
   {
    data: sx
   } = (0, u.f)((0, k.f)({
    enabled: e8 && !!ea?.thread_uuid
   })),
   sg = sx?.sessions.find(e => e.thread_uuid === ea?.thread_uuid)?.session_status ?? ea?.session_status,
   s_ = tl && (su?.step_blocks?.some(tM.E) ?? !1),
   sv = function({
    enabled: e,
    sessionUuid: t,
    messageUuid: s,
    rootRef: a
   }) {
    let n = (0, f.d)(),
     {
      updateSessionStatus: r
     } = (0, ex.f)(),
     [i, l] = (0, _.useState)(null),
     o = (0, _.useRef)(new Set),
     {
      mutate: d
     } = (0, ev.f)({
      mutationFn: async ({
       sessionId: e,
       messageId: t
      }) => {
       let s = await e_.NM({
        path: {
         session_uuid: e
        },
        body: {
         message_uuid: t
        }
       });
       if (s.error) throw s.error;
       return s.data
      },
      onMutate: ({
       sessionId: e
      }) => {
       r(e, "idle")
      },
      onSuccess: (e, {
       sessionId: t
      }) => {
       e?.session_status && r(t, e.session_status), n.invalidateQueries({
        queryKey: ["chat-sessions"]
       })
      },
      onError: (e, {
       sessionId: t
      }) => {
       r(t, "unread")
      }
     }),
     c = (0, _.useCallback)(() => {
      if (!e || !t || !s) return;
      let a = `${t}:${s}`;
      o.current.has(a) || (o.current.add(a), d({
       sessionId: t,
       messageId: s
      }))
     }, [e, t, s, d]);
    return (0, _.useEffect)(() => {
     if (!e || !i || !t || !s) return;
     let n = new IntersectionObserver(e => {
      e.some(e => e.isIntersecting) && c()
     }, {
      root: a.current,
      threshold: 0
     });
     return n.observe(i), () => n.disconnect()
    }, [e, i, t, s, a, c]), (0, _.useCallback)(e => {
     l(e)
    }, [])
   }({
    enabled: e8 && "unread" === sg && su?.type === "bot_response" && su?.finished === !0 && !s_,
    sessionUuid: ea?.thread_uuid,
    messageUuid: sh,
    rootRef: ef
   });
  (0, _.useEffect)(() => {
   tT.current = sp
  }, [sp]);
  let sy = tq.current && e1 !== y.ReadyState.OPEN && sp,
   sb = (0, _.useRef)(!1);
  (0, _.useEffect)(() => {
   if (!sy) {
    sb.current = !1;
    return
   }
   sb.current || (sb.current = !0, (0, d.z)((0, o.B_)({
    ChatMessageUUID: sh,
    SelectedChatMode: e6
   })))
  }, [sy, sh, e6]), (0, _.useEffect)(() => {
   if (e1 !== y.ReadyState.OPEN) {
    tq.current && (tF.current = !0);
    return
   }
   if (!tq.current) {
    tq.current = !0;
    return
   }
   if (!tF.current || !tT.current) return;
   tF.current = !1;
   let e = eI.current;
   e && (en(e => e?.isNew ? {
    ...e,
    isNew: !1
   } : e), et.invalidateQueries({
    queryKey: ["messages", e]
   }))
  }, [e1, et, en]), (0, _.useEffect)(() => {
   eI.current = ea?.thread_uuid ?? null, eN.current = !1, eC.current = !0, eS.current = 0, eB(!1), eU(void 0), tc([])
  }, [ea?.thread_uuid]), (0, _.useEffect)(() => {
   tg(!!t_?.uuid)
  }, [t_?.uuid]);
  let sj = (0, _.useCallback)((e, t) => {
    let s = crypto.randomUUID();
    eI.current = s, tO(s), en({
     thread_uuid: s,
     title: Y("untitledSession"),
     last_activity_at: Math.floor(Date.now() / 1e3),
     isNew: !0
    }), eR({
     thread_uuid: s,
     title: Y("untitledSession"),
     last_activity_at: Math.floor(Date.now() / 1e3)
    });
    let a = t?.toLowerCase(),
     n = "chat" === a || "work" === a ? tL ? "Express" : (0, tt.R)(a) : void 0;
    n && e5(n), eP(s, e.trim(), void 0, void 0, void 0, n), (0, el.M)("delete", ["suggested_question", "q", "mode"])
   }, [ee, eP, eR, en, tL, e5, tO]),
   {
    derivedChatContextRoute: sw,
    defaultContext: sN
   } = (0, _.useMemo)(() => {
    let e, t;
    return V ? (e = `speech/${V.otid}`, t = {
     type: "speech",
     context_id: V.otid || "",
     display_label: V.title || Y("note")
    }) : tH && t4 ? (e = `channel/${tH}`, t = {
     type: "channel",
     context_id: tH,
     display_label: t4?.name ?? void 0
    }) : t9 ? (e = `company/${t9}`, t = {
     type: "company",
     context_id: t9,
     display_label: t9
    }) : t7 ? (e = `person/${t7}`, t = {
     type: "person",
     context_id: t7,
     display_label: (0, ei.u)(t7, se?.display_name)
    }) : J === `/${j.H.OTTER_CHAT}` ? e = "otter-chat" : J === `/${j.H.HOME}` ? e = "home" : J === j.H.VIEW_COMPANY ? e = "companies" : J === j.H.VIEW_PERSON ? e = "people" : J === j.H.GROUP ? e = "channels" : J === `/${j.L.CHAT_ONBOARDING}` && (e = "chat-onboarding"), {
     derivedChatContextRoute: e,
     defaultContext: t
    }
   }, [V, tH, t4, t9, t7, J, se?.display_name]);
  (0, _.useEffect)(() => {
   t7 && ek(e => (0, ei.M)(e, t7, se?.display_name))
  }, [t7, se?.display_name, ek]), (0, _.useEffect)(() => {
   let e = new URL((0, T.h)(e => e.location.href, "")),
    t = e.searchParams.has("viaMessage"),
    s = e.searchParams.get("threadUUID"),
    a = e.searchParams.get("suggested_question"),
    n = e.searchParams.get("q"),
    r = e.searchParams.get("mode"),
    i = a || n;
   if (i) {
    if (t$) return;
    sj(i, r);
    return
   }
   if (sessionStorage.getItem(b.T)) return void sessionStorage.removeItem(b.T);
   if (eT && sw)
    if (sw !== eq)
     if (eF(sw), sN ? ek([sN]) : ek([]), s) {
      let e = eT?.find(e => e.thread_uuid === s);
      if (e) {
       if (ea?.thread_uuid === s && ea.isNew) return;
       en({
        thread_uuid: e.thread_uuid,
        title: e.title,
        last_activity_at: e.last_activity_at,
        isNew: !1
       }), e?.metadata?.last_applied_context_ref && ek((0, ei.g)(e.metadata.last_applied_context_ref))
      } else e8 && st && tP.current !== s && (tP.current = s, en({
       thread_uuid: s,
       title: Y("untitledSession"),
       last_activity_at: Math.floor(Date.now() / 1e3),
       isNew: !1
      }))
     } else !t && sN?.context_id && eG(sN.context_id);
   else ea?.thread_uuid && tO(ea.thread_uuid)
  }, [eT, sN, ea?.thread_uuid, eq, sw, e8, st, t$, tO]), (0, _.useEffect)(() => {
   let e = () => {
    eU(void 0)
   };
   return (0, T.L)(t => {
    t.addEventListener("beforeunload", e)
   }), () => {
    (0, T.L)(t => {
     t.removeEventListener("beforeunload", e)
    })
   }
  }, []), (0, _.useEffect)(() => {
   ey && (0, ei.t)(ef, ey, eg, 32)
  }, [ey]), (0, _.useEffect)(() => {
   let e = es.get(O.a);
   if (e?.state === "ready") return;
   let t = (0, t3.f)(e0, {
    localContextHash: e?.context_hash,
    expectedMode: e?.mode,
    unmatchedPendingCount: eE.current
   });
   if ("ignored" !== t.status) {
    if ("stale" === t.status) {
     eE.current = Math.max(0, eE.current - 1);
     return
    }
    eE.current = 0, ta({
     questions: t.data.questions,
     state: "ready",
     context_hash: t.data.context_hash,
     mode: t.data.mode ?? e?.mode
    }), et.setQueriesData({
     queryKey: ["suggestions"]
    }, e => e?.state === "pending" && e.context_hash === t.data.context_hash ? {
     ...e,
     questions: t.data.questions,
     state: "ready"
    } : e)
   }
  }, [et, e0]), (0, _.useEffect)(() => (0, t1.N)(eZ), [eZ]), (0, _.useEffect)(() => {
   if (!e0 || "chat_message" !== e0.type || e0.message.group_id) return;
   let {
    message: e,
    action: t
   } = e0, s = es.get(O.l);
   if (!("delete" === t || s.includes(e.uuid)) && ((0, t2.q)({
     message: e,
     context: {
      expanded: eX,
      screen: e9
     }
    }), et.setQueryData(["messages", e.thread_uuid], t => t ? (0, h.o)(t, t => {
     let s = t.pages[0].messages.findIndex(t => t.uuid === e.uuid);
     s > -1 ? t.pages[0].messages[s] = e : t.pages[0].messages.unshift(e)
    }) : {
     pages: [{
      messages: [e],
      total_count: 1,
      end_of_list: !0,
      last_load_message_uuid: e.uuid
     }],
     pageParams: [""]
    }), e.thread_uuid === eI.current && (("create" === t || "regenerate" === t) && "bot_response" === e.type && (eC.current = !0, eb((0, ei.e)(e) ?? "")), "update" === t && "bot_response" === e.type))) {
    let t = (0, ei.e)(e),
     s = !!(t && ef.current?.querySelector(`[data-message-uuid="${t}"]`));
    t && s && eg((0, ei.f)(ef, t, 32))
   }
  }, [e0, et, eb, eg, eX, e9]), (0, _.useEffect)(() => {
   if (e0 && "chat_session" === e0.type) {
    if ("delete" === e0.action) return void es.set(O.s, {
     thread_uuid: e0.message.thread_uuid,
     title: "",
     last_activity_at: 0,
     action: "delete"
    });
    if ("update" === e0.action) {
     let {
      message: e
     } = e0;
     es.set(O.s, {
      thread_uuid: e.thread_uuid,
      title: e.title,
      last_activity_at: e.last_activity_at,
      action: e.metadata?.last_renamed_at ? "update" : "create"
     })
    }
   }
  }, [e0]), (0, _.useEffect)(() => es.sub(O.s, () => {
   let e = es.get(O.s);
   if (!e || "create" !== e.action) return;
   if (e.thread_uuid !== eI.current) return void ez(e.thread_uuid, e.title);
   let t = {
    thread_uuid: e.thread_uuid,
    title: e.title,
    last_activity_at: e.last_activity_at,
    isNew: !0
   };
   tO(t.thread_uuid), en(e => e && e.thread_uuid === t.thread_uuid ? {
    ...e,
    title: t.title
   } : t), eR(t)
  }), [eR, ez, et, tO]), (0, _.useEffect)(() => {
   if (sn && 0 !== sn.length) {
    if (!eN.current) {
     if (!ef.current) return;
     eN.current = !0, requestAnimationFrame(() => {
      let e = ef.current;
      void 0 !== eM && e ? e.scrollTop = eM * (e.scrollHeight - e.clientHeight) : t8(ef, "auto")
     });
     return
    }
    if (sl) {
     let e;
     ew.current = !0, (e = ef.current) && (ej.current = e.scrollHeight)
    }
    if (!sl && ew.current) {
     ew.current = !1;
     let e = ef.current;
     if (e) {
      let t = e.style.scrollBehavior;
      e.style.scrollBehavior = "auto";
      let s = ej.current;
      requestAnimationFrame(() => {
       let a = e.scrollHeight;
       e.scrollTop = e.scrollTop + (a - s), ej.current = a, requestAnimationFrame(() => {
        e.style.scrollBehavior = t
       })
      })
     }
    }
   }
  }, [sl, sn]), (0, _.useEffect)(() => {
   if (!sn || 0 === sn.length) return;
   let e = sn.find(e => "bot_response" === e.type),
    t = e && (e.finished || td.includes(e.uuid));
   ea?.isNew && t && en({
    ...ea,
    isNew: !1
   })
  }, [sn, td]);
  let sC = (0, _.useCallback)(e => {
   if (eK.current && (eK.current.disconnect(), eK.current = null), !e) return;
   let t = new ResizeObserver(e => {
    let {
     height: t
    } = e[0].contentRect;
    t > 0 && eO(t)
   });
   t.observe(e), eK.current = t
  }, []);
  (0, _.useEffect)(() => {
   let e = ef.current;
   if (!e) return;
   let t = () => {
    if (!sn || 0 === sn.length) return;
    let t = sn[sn.length - 1],
     s = (0, ei.c)(ef, t.uuid);
    if (!s) return;
    let a = e.scrollHeight - e.clientHeight;
    eU(a > 0 ? e.scrollTop / a : 0);
    let {
     containerRect: n,
     queryMessageRect: r
    } = s, i = r.bottom - 16 <= n.bottom, l = eS.current;
    eS.current = e.scrollTop, i ? eC.current = !0 : e.scrollTop < l - 2 && (eC.current = !1), eB(!i && !(eC.current && sp))
   };
   return e.addEventListener("scroll", t, {
    passive: !0
   }), requestAnimationFrame(() => {
    t()
   }), () => e.removeEventListener("scroll", t)
  }, [eU, sn, sp]);
  let sS = (0, _.useCallback)(() => {
   let e = ef.current;
   if (!e) return;
   let t = e.querySelectorAll("[data-message-uuid]"),
    s = t[t.length - 1];
   if (!s) return;
   let a = s.getBoundingClientRect().bottom - e.getBoundingClientRect().bottom;
   a < 1 || e.scrollBy({
    top: a,
    behavior: "auto"
   })
  }, []);
  (0, _.useEffect)(() => {
   if (!eh || !sp) return;
   let e = 0,
    t = new ResizeObserver(() => {
     eC.current && 0 === e && (e = requestAnimationFrame(() => {
      e = 0, eC.current && sS()
     }))
    });
   return t.observe(eh), () => {
    t.disconnect(), 0 !== e && cancelAnimationFrame(e)
   }
  }, [eh, sp, sS]);
  let sE = (0, _.useMemo)(() => new IntersectionObserver(e => {
    ss && sr && !sl && e[0].isIntersecting && si()
   }), [si, sr, sl, ss]),
   sk = (0, _.useCallback)(e => {
    e && ss ? sE.observe(e) : sE.disconnect()
   }, [sE, ss]),
   sM = (0, _.useMemo)(() => V ? {
    type: "speech",
    id: V.otid
   } : J.includes(`${j.H.GROUP}/`) ? {
    type: "channel",
    id: J.split("/")[2]
   } : J.includes(`${j.H.VIEW_COMPANY}/`) ? {
    type: "calendar_meeting_participant_organization",
    id: J.split("/")[3]
   } : void 0, [J, V]),
   sU = (0, _.useMemo)(() => (0, R.f)({
    context: sM,
    mode: ts,
    additionalOptions: {
     enabled: !sl && (!sn || 0 === sn.length),
     refetchOnWindowFocus: !1
    }
   }), [sM, ts, sl, sn]),
   {
    data: sI,
    isFetchedAfterMount: sR
   } = (0, u.f)(sU),
   sD = sI?.context_hash,
   {
    data: sz
   } = (0, u.f)((0, U.f)({
    name: "CONTEXTUAL_SUGGESTED_QUESTION_DEFAULT_TIMEOUT_SEC",
    type: "number"
   })),
   sP = sz ? 1e3 * Number(sz) : 6e3;
  (0, _.useEffect)(() => {
   if (!sI) return;
   let e = es.get(O.a),
    t = e?.context_hash,
    s = e?.mode,
    a = sD === t && ts === s;
   if (!sR && sI?.state === "pending" && !a) return void et.invalidateQueries({
    queryKey: sU.queryKey,
    exact: !0
   });
   if (a) return;
   let n = (e => {
     if (0 === e.length) return [];
     if (e.length <= 3) return e;
     let t = [...e];
     for (let e = t.length - 1; e > 0; e--) {
      let s = Math.floor(Math.random() * (e + 1));
      [t[e], t[s]] = [t[s], t[e]]
     }
     return t.slice(0, 3)
    })(sI?.questions ?? []),
    r = sI?.state || "pending";
   "pending" === r && ts ? eE.current += 1 : eE.current = 0, ta({
    questions: n,
    state: r,
    context_hash: sI?.context_hash,
    mode: ts
   });
   let i = setTimeout(() => {
    let e = es.get(O.a);
    e?.state === "pending" && (eE.current = 0, ta({
     questions: n,
     state: "ready",
     context_hash: sI?.context_hash,
     mode: ts
    }))
   }, sP);
   return () => clearTimeout(i)
  }, [sI, sR, ts]);
  let sq = !sn || 0 === sn.length,
   sF = eX || q || J === `/${j.H.OTTER_CHAT}`,
   sT = e8 && sq && !sl && ea?.thread_uuid !== "0",
   sA = sT && sF,
   sL = (0, _.useRef)(!1),
   [sB, s$] = (0, _.useState)();
  (0, _.useEffect)(() => {
   sA && (sL.current = !0, s$(void 0))
  }, [sA]), (0, _.useEffect)(() => {
   ea?.isNew === !1 && (sL.current = !1)
  }, [ea?.thread_uuid, ea?.isNew]);
  let sO = sn?.[0];
  (0, _.useEffect)(() => {
   sL.current && sO?.type === "bot_query" && void 0 === sB && (s$(sO.uuid), sL.current = !1)
  }, [sO, sB]);
  let sW = !sl && (0, t.jsx)(v.m, {
    fallback: null,
    onError: (0, D.f)({
     loggerName: "private-chat",
     eventName: "PrivateChatError",
     section: "SuggestedQuestions"
    }),
    children: (0, t.jsx)(tK, {
     currentContextHash: sD,
     variant: sT ? "centered" : "default"
    })
   }),
   sH = (0, t.jsx)("div", {
    className: (0, s.P)("flex justify-center w-full", w.f),
    ref: sC,
    children: ea?.thread_uuid !== "0" && (0, t.jsxs)("div", {
     className: (0, s.P)("flex flex-col w-full max-w-[768px] px-4", sA && "py-0", !sA && (sT ? "pt-3 pb-2" : "pb-4 pt-3")),
     children: [sy && (0, t.jsx)(tf, {}), tx && (0, t.jsx)("div", {
      className: (0, s.P)("rounded-lg bg-palette-gray-200 px-4 py-3", "transition-[margin-bottom] duration-500 ease-in-out", !tE || tu ? "mb-3" : "mb-1"),
      children: (0, t.jsx)(K, {
       onDismiss: () => tg(!1)
      })
     }), tE && (0, t.jsx)(B.f, {
      variant: tC ? "personaEducation" : "privateChatEducation",
      dismissedPrivateChatBanner: tu,
      onClose: () => {
       let e = tC ? "ai_persona_education" : "chat_v2_private_chat",
        t = () => ty(e, {
         canPrompt: !1,
         completed: !0,
         currentStep: 0
        }).catch(() => {});
       if (tC && tS) {
        tp(!0), t();
        return
       }
       th(!0), setTimeout(t, 500)
      }
     }), ti && (0, t.jsx)(Q.f, {}), (0, t.jsx)(G.f, {
      inputRef: eQ,
      onNewSession: e => {
       eI.current = e, tO(e), en({
        thread_uuid: e,
        title: Y("untitledSession"),
        last_activity_at: Math.floor(Date.now() / 1e3),
        isNew: !0
       }), eR({
        thread_uuid: e,
        title: Y("untitledSession"),
        last_activity_at: Math.floor(Date.now() / 1e3)
       })
      },
      lastMessageUUID: sh,
      lastMessageQueryUUID: sm,
      isActivelyStreaming: sp
     })]
    })
   }),
   sK = (0, t.jsxs)("div", {
    className: "relative isolate h-full w-full flex flex-col",
    children: [sF && !eJ && (0, t.jsx)(t5, {
     visible: sT
    }), (0, t.jsx)(v.m, {
     fallback: null,
     onError: (0, D.f)({
      loggerName: "private-chat",
      eventName: "PrivateChatError",
      section: "ConnectDriveModal"
     }),
     children: (0, t.jsx)(L.S, {})
    }), !H.showNav && (0, t.jsx)(W, {}), H.showNav && (0, t.jsx)(v.m, {
     fallback: null,
     onError: (0, D.f)({
      loggerName: "private-chat",
      eventName: "PrivateChatError",
      section: "PrivateChatNav"
     }),
     children: (0, t.jsx)(eD, {
      onNewChat: e8 ? tW : void 0,
      defaultContext: sN,
      collapseControl: p
     })
    }), sT ? (0, t.jsxs)(t.Fragment, {
     children: [sA ? (0, t.jsx)("div", {
      className: "flex flex-1 min-h-0 w-full flex-col items-center justify-center overflow-auto otter-scrollbar-color px-4 py-6",
      children: (0, t.jsxs)("div", {
       className: "flex w-full max-w-[768px] flex-col items-center gap-5",
       children: [(0, t.jsx)("div", {
        className: "mb-4",
        children: (0, t.jsx)(X.f, {})
       }), sH, (0, t.jsx)("div", {
        className: "w-full px-4",
        children: sW
       })]
      })
     }) : (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsx)("div", {
       className: "flex-1 min-h-0"
      }), (0, t.jsx)("div", {
       className: "flex w-full justify-center",
       children: (0, t.jsx)("div", {
        className: "w-full max-w-[768px] px-4",
        children: sW
       })
      }), sH]
     }), (0, t.jsx)("p", {
      className: "px-4 pb-3 text-center text-xs text-muted",
      children: Y("newChat.disclaimer")
     })]
    }) : (0, t.jsxs)(t.Fragment, {
     children: [(0, t.jsx)("div", {
      ref: ef,
      className: (0, s.P)(w.f, "flex flex-col flex-1 w-full overflow-auto otter-scrollbar-color mx-auto h-full min-h-0 [scrollbar-gutter:stable_both-edges]", sF && sn?.length ? "items-center" : "items-start max-w-[768px]"),
      children: sn && sn.length > 0 ? (0, t.jsxs)("div", {
       ref: em,
       className: (0, s.P)("w-full max-w-[768px] px-4 pt-2 pb-1 flex flex-col flex-1 gap-6 self-center", ea?.thread_uuid === "0" && "mb-5"),
       children: [sr && !sl && ss && (0, t.jsx)("div", {
        ref: sk,
        className: "h-0",
        children: " "
       }), sn.map((e, a) => {
        let n = a === sn.length - 1,
         r = e.uuid === sB;
        return (0, t.jsx)("div", {
         className: (0, s.P)("bot_query" === e.type && "flex justify-end", r && "animate-chatFirstBubbleRise motion-reduce:animate-none"),
         style: {
          minHeight: n ? `${ep}px` : void 0
         },
         children: (0, t.jsx)("div", {
          ref: n ? sv : void 0,
          children: "bot_query" === e.type ? (0, t.jsx)(to, {
           message: e,
           dataMessageUuid: e.uuid,
           isActivelyStreaming: sp,
           personNamesByEmail: sc,
           skipUnchangedRender: eV
          }) : (0, t.jsx)(tA, {
           message: e,
           dataMessageUuid: e.uuid,
           isActivelyStreaming: sp,
           scrollRootRef: ef,
           skipUnchangedRender: eV
          })
         })
        }, e.uuid)
       })]
      }) : (0, t.jsx)("div", {
       className: "flex-1 overflow-auto otter-scrollbar-color px-4 py-1 w-full",
       children: sW
      })
     }), eL && (0, t.jsx)(a.f, {
      size: "md",
      variant: "outlineNeutral",
      shape: "circle",
      className: "absolute flex justify-center items-center bg-default z-[1] left-[50%] translate-x-[-50%]",
      style: {
       bottom: `calc(${e$}px + 8px)`
      },
      onClick: () => {
       eC.current = !0, eB(!1), t8(ef, (0, z.d)() ? "auto" : "smooth")
      },
      children: (0, t.jsx)(n.f, {
       size: 20
      })
     }), sH]
    })]
   });
  return e8 ? (0, t.jsx)(A.f, {
   show: tk,
   artifact: tU,
   isLoading: tI,
   isError: tR,
   onClose: tD,
   children: sK
  }) : sK
 }
 e.s(["f", 0, function({
  displayChatControls: e = "full",
  ...s
 }) {
  return (0, t.jsx)(eW.$, {
   preset: e,
   children: (0, t.jsx)(t6, {
    ...s
   })
  })
 }], 801574)
}, 393915, 800815, e => {
 "use strict";
 var t = e.i(472293);
 let s = 5 * e.i(965296).I;
 e.s(["f", 0, function({
  context: e,
  mode: a,
  additionalOptions: n = {}
 }) {
  return {
   staleTime: s,
   queryKey: e ? ["suggestions", e.type, e.id, a] : ["suggestions", a],
   queryFn: async () => {
    let s = await (0, t.Rn)({
     body: {
      context_refs: e ? [{
       type: e.type,
       id: e.id
      }] : void 0,
      metadata: a ? {
       mode: a
      } : void 0
     }
    });
    return {
     questions: s.data?.questions || [],
     state: s.data?.state || "pending",
     context_hash: s.data?.context_hash || ""
    }
   },
   ...n
  }
 }], 393915);
 var a = e.i(888009),
  n = e.i(824504),
  r = e.i(146524),
  i = e.i(124447),
  l = e.i(844966),
  o = e.i(609311),
  d = e.i(670477),
  c = e.i(134396);
 e.s(["f", 0, function({
  show: e,
  artifact: t,
  isLoading: s,
  isError: u,
  onClose: f,
  children: h
 }) {
  let m = (0, r.useRef)(null),
   p = (0, r.useRef)(null),
   [x, g] = (0, n.q)(d.y),
   _ = (0, r.useRef)(x),
   [v, y] = (0, r.useState)(!1),
   [b, j] = (0, r.useState)(!1),
   {
    Screen: w,
    SelectedChatMode: N,
    Expanded: C
   } = (0, c.w)(),
   S = (0, r.useRef)(null),
   E = (0, n.y)(d.Q),
   k = (E?.id === t?.id ? E?.chat_message_uuid : void 0) ?? t?.chat_message_uuid,
   M = {
    Screen: w,
    SelectedChatMode: N,
    Expanded: C,
    ArtifactType: t?.type,
    ChatMessageUUID: k
   },
   U = (0, r.useCallback)(e => {
    let s = `${t?.id??"unknown"}:${k??""}`;
    S.current !== s && (S.current = s, (0, c._)({
     Screen: w,
     SelectedChatMode: N,
     Expanded: C,
     ArtifactType: t?.type,
     ChatMessageUUID: k,
     Reason: e
    }))
   }, [w, N, C, t?.id, t?.type, k]);
  (0, r.useEffect)(() => {
   u && U("ArtifactFetchFailed")
  }, [u, U]), (0, r.useEffect)(() => {
   let e = window.matchMedia("(min-width: 1024px)"),
    t = () => j(e.matches);
   return t(), e.addEventListener("change", t), () => e.removeEventListener("change", t)
  }, []);
  let I = (0, r.useCallback)(e => {
    e.preventDefault();
    let t = m.current;
    if (!t) return;
    let {
     left: s,
     width: a
    } = t.getBoundingClientRect();
    if (0 === a) return;
    let n = 0,
     r = _.current,
     i = () => {
      n = 0, _.current = r, p.current && (p.current.style.width = `${r}%`)
     },
     l = e => {
      r = Math.min(70, Math.max(30, (e.clientX - s) / a * 100)), 0 === n && (n = window.requestAnimationFrame(i))
     },
     o = () => {
      document.removeEventListener("mousemove", l), document.removeEventListener("mouseup", o), document.body.style.removeProperty("cursor"), document.body.style.removeProperty("user-select"), 0 !== n && window.cancelAnimationFrame(n), _.current = r, g(r), y(!1)
     };
    document.addEventListener("mousemove", l), document.addEventListener("mouseup", o), document.body.style.cursor = "col-resize", document.body.style.userSelect = "none", y(!0)
   }, []),
   R = (0, r.useCallback)(e => {
    let t = e.shiftKey ? 10 : 2;
    "ArrowLeft" === e.key ? (e.preventDefault(), g(e => {
     let s = Math.max(30, e - t);
     return _.current = s, s
    })) : "ArrowRight" === e.key && (e.preventDefault(), g(e => {
     let s = Math.min(70, e + t);
     return _.current = s, s
    }))
   }, [g]);
  return (0, a.jsxs)("div", {
   ref: m,
   className: "h-full min-h-0 w-full flex",
   children: [(0, a.jsx)("div", {
    ref: p,
    className: e ? "relative min-h-0 flex-col hidden h-full lg:flex lg:w-1/2" : "h-full w-full flex flex-col",
    style: e && b ? {
     width: `${v?_.current:x}%`
    } : void 0,
    "data-testid": "chat-thread-pane",
    children: h
   }), e && (0, a.jsxs)(a.Fragment, {
    children: [(0, a.jsxs)("div", {
     role: "separator",
     "aria-orientation": "vertical",
     "aria-label": "Resize chat and artifact panels",
     "aria-valuenow": Math.round(x),
     "aria-valuemin": 30,
     "aria-valuemax": 70,
     tabIndex: 0,
     onMouseDown: I,
     onKeyDown: R,
     className: "group relative hidden w-2 shrink-0 cursor-col-resize outline-none lg:block",
     children: [(0, a.jsx)("div", {
      className: "absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-border-subtle transition-colors group-hover:bg-border-primary-strong group-focus-visible:bg-border-primary-strong"
     }), (0, a.jsx)("div", {
      className: "-translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2 h-6 w-1.5 rounded-full border border-subtle bg-default shadow-sm transition-colors group-hover:border-primary-strong group-focus-visible:border-primary-strong"
     })]
    }), (0, a.jsx)("div", {
     className: "flex h-full min-h-0 w-full lg:flex-1",
     children: (0, a.jsx)(i.m, {
      fallback: null,
      onError: e => {
       U("PreviewRenderFailed"), (0, o.f)({
        loggerName: "private-chat",
        eventName: "PrivateChatError",
        section: "ArtifactPreviewPanel"
       })(e)
      },
      children: (0, a.jsx)(l.f, {
       artifact: t,
       isLoading: s,
       isError: u,
       onClose: f,
       onDownload: () => (0, c.S)(M),
       onPreviewError: U
      })
     })
    }), v && (0, a.jsx)("div", {
     className: "fixed inset-0 z-50 cursor-col-resize"
    })]
   })]
  })
 }], 800815)
}]);

//# sourceMappingURL=31uh7n-u4x64k.js.map