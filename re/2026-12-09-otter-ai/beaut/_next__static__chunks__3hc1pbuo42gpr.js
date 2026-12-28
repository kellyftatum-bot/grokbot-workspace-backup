(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 635069, 298881, e => {
 "use strict";
 var s = e.i(888009),
  a = e.i(273289),
  i = e.i(453484),
  t = e.i(997359),
  r = e.i(197384),
  n = e.i(592116),
  l = e.i(196897),
  o = e.i(514806),
  d = e.i(965275);
 e.s(["f", 0, function({
  name: e,
  permission: c,
  memberCount: h,
  avatarUrl: u,
  isDm: m,
  discoverability: g,
  permissionControl: p,
  memberNames: f,
  index: x,
  context: v
 }) {
  let S = (0, n.r)("sharing"),
   {
    rightClass: j,
    selectRightClass: b
   } = (0, o._)(v),
   C = (0, s.jsx)(t.d, {
    size: "sm",
    children: (0, s.jsx)(t.w, {
     children: h
    })
   });
  return (0, s.jsxs)("div", {
   "data-testid": `share-group-row-${x}`,
   className: (0, i.P)("flex items-center justify-between text-sm font-semibold my-2", p ? b : j),
   children: [(0, s.jsxs)("div", {
    className: "flex items-center gap-x-2 min-w-0 mr-2",
    children: [u || m ? (0, s.jsx)(a.E, {
     className: "flex-shrink-0",
     imageUrl: u ?? void 0,
     name: e,
     size: "xs"
    }) : (0, s.jsx)("div", {
     className: "h-6 w-6 rounded-full bg-palette-blue-200 flex items-center justify-center flex-shrink-0",
     children: (0, s.jsx)(d.f, {
      discoverability: g
     })
    }), (0, s.jsx)(r.f, {
     caption: e,
     children: (0, s.jsx)("p", {
      className: "truncate",
      children: e
     })
    }), f ? (0, s.jsx)(r.f, {
     caption: f,
     children: C
    }) : C]
   }), p ?? (0, s.jsx)("p", {
    children: S((0, l.y)(c))
   })]
  })
 }], 635069), e.s(["f", 0, function({
  email: e,
  name: d,
  isYou: c,
  avatarUrl: h,
  workspaceDomains: u,
  permission: m,
  permissionControl: g,
  index: p,
  context: f
 }) {
  let x = (0, n.r)("sharing"),
   v = (0, l.j)(e, u),
   S = v ? x("externalTooltip", {
    email: e
   }) : e,
   {
    rightClass: j,
    selectRightClass: b
   } = (0, o._)(f);
  return (0, s.jsxs)("div", {
   "data-testid": `share-person-row-${p}`,
   className: (0, i.P)("flex items-center justify-between text-sm font-semibold my-2", g ? b : j),
   children: [(0, s.jsxs)("div", {
    className: "flex items-center gap-x-2 min-w-0 mr-2",
    children: [(0, s.jsx)(a.E, {
     imageUrl: h,
     name: S,
     size: "xs"
    }), (0, s.jsx)("div", {
     className: "min-w-0 overflow-hidden",
     children: (0, s.jsx)(r.f, {
      caption: S,
      children: (0, s.jsxs)("div", {
       className: "flex items-center",
       children: [(0, s.jsx)("p", {
        className: "truncate min-w-0",
        children: d || e
       }), c && (0, s.jsx)("span", {
        className: "text-palette-gray-800 flex-shrink-0 ml-2 mr-2",
        children: x("you")
       })]
      })
     })
    }), v && (0, s.jsx)(t.d, {
     size: "sm",
     "data-testid": `share-person-external-tag-${p}`,
     children: (0, s.jsx)(t.w, {
      children: "External"
     })
    })]
   }), g ?? (0, s.jsx)("p", {
    children: x((0, l.y)(m))
   })]
  })
 }], 298881)
}, 811795, e => {
 "use strict";
 var s = e.i(888009),
  a = e.i(453484),
  i = e.i(834315),
  t = e.i(197384),
  r = e.i(329358),
  n = e.i(514510),
  l = e.i(701746),
  o = e.i(592116),
  d = e.i(527733),
  c = e.i(196897),
  h = e.i(882511),
  u = e.i(514806);
 let m = {
   PUBLIC: "public",
   WORKSPACE: "workspace",
   RESTRICTED: "restricted"
  },
  g = {
   [m.WORKSPACE]: (0, s.jsx)(r.f, {
    size: 24,
    className: "mr-1"
   }),
   [m.PUBLIC]: (0, s.jsx)(n.f, {
    size: 24,
    className: "mr-1"
   }),
   [m.RESTRICTED]: (0, s.jsx)(l.f, {
    size: 24,
    className: "mr-1"
   })
  };
 e.s(["l", 0, function({
  selectedScope: e,
  workspace: r,
  isSameWorkspace: n,
  onChange: l,
  permissionControl: p,
  isDisabled: f,
  containerClassName: x,
  rightPublicClassName: v,
  rightDefaultClassName: S
 }) {
  let j = (0, o.r)("sharing"),
   b = (0, o.r)("request-access"),
   C = (0, d.f)(),
   {
    disablePublicScope: _,
    disableWorkspaceScope: P
   } = (0, h.f)(!!r?.workspace.settings?.share_to_domain_only),
   w = (0, c.l)(r?.workspace.name ?? "", c.k),
   y = [{
    value: m.PUBLIC,
    label: j(_ ? "linkShare.scopePublicDisabledByAdmin" : "linkShare.scopePublic"),
    icon: g[m.PUBLIC],
    disabled: _
   }, {
    value: m.WORKSPACE,
    label: j(P ? "linkShare.scopeWorkspaceDisabledByAdmin" : "linkShare.scopeWorkspace", {
     workspaceName: w
    }),
    icon: g[m.WORKSPACE],
    disabled: P
   }, {
    value: m.RESTRICTED,
    label: j("linkShare.scopeRestricted"),
    icon: g[m.RESTRICTED]
   }].filter(e => e.value !== m.WORKSPACE || !!r && !0 === n),
   N = (0, s.jsx)(i.f, {
    "data-testid": "share-link-scope-select",
    iconStart: g[e],
    onChange: e => {
     _ && e === m.PUBLIC || P && e === m.WORKSPACE || l(e)
    },
    options: y,
    placeholder: j("linkShare.scopePlaceholder"),
    shape: "rectangle",
    size: "md",
    value: e,
    variant: "ghost",
    disabled: f || C
   }),
   I = C ? (0, s.jsx)(t.f, {
    caption: b("share.blocked_tooltip"),
    children: (0, s.jsx)("div", {
     className: "w-full",
     children: N
    })
   }) : N;
  return (0, s.jsx)("div", {
   className: (0, a.P)("flex flex-col mt-1 mb-3", x ?? u.y),
   children: (0, s.jsxs)("div", {
    className: (0, a.P)("flex justify-between items-center", e === m.PUBLIC ? v ?? u.q : S ?? u.r),
    children: [I, e === m.WORKSPACE && p, e === m.PUBLIC && (0, s.jsx)("p", {
     className: "font-semibold text-sm",
     children: j("permission.view")
    })]
   })
  })
 }, "q", 0, m])
}, 280607, e => {
 "use strict";
 var s = e.i(888009),
  a = e.i(341331),
  i = e.i(453484),
  t = e.i(93436),
  r = e.i(197384),
  n = e.i(592116),
  l = e.i(146524),
  o = e.i(390598),
  d = e.i(236194),
  c = e.i(196897),
  h = e.i(881967),
  u = e.i(89728),
  m = e.i(899429),
  g = e.i(514806),
  p = e.i(192875),
  f = e.i(665067),
  x = e.i(679308),
  v = e.i(42220);
 e.s(["f", 0, function({
  personSharees: e,
  groupSharees: S,
  onShare: j,
  isSharePending: b = !1,
  sharingBlocked: C = !1,
  onSearchOpenChange: _,
  setHasTags: P,
  onEnterCandidateSettings: w,
  onExitCandidateSettings: y,
  showCandidateSettings: N = !1,
  displayContext: I = "speech",
  otid: T,
  onTrackPermissionChange: k
 }) {
  let E, {
    leftClass: D,
    rightClass: O
   } = (0, g._)(I),
   U = (0, n.r)("sharing"),
   z = (0, n.r)("request-access"),
   {
    contacts: A,
    groups: R,
    workspaceDomains: G,
    shareToDomainsOnly: H,
    currentPersonSharee: V
   } = (0, h.f)(),
   [M, Y] = (0, l.useState)(""),
   [$, B] = (0, l.useState)(""),
   L = (0, o.t)(B, 200),
   [K, W] = (0, l.useState)(!1);
  (0, l.useEffect)(() => {
   _?.(K)
  }, [K, _]);
  let [F, q] = (0, l.useState)([]), [Z, X] = (0, l.useState)(""), [J, Q] = (0, l.useState)(!1), ee = (0, l.useRef)(0);
  (0, l.useEffect)(() => {
   P?.(F.length > 0)
  }, [F, P]), (0, l.useEffect)(() => {
   F.length > ee.current ? w?.() : ee.current > 0 && 0 === F.length && y?.(), ee.current = F.length
  }, [F, w, y]);
  let {
   personShareeCandidates: es,
   groupShareeCandidates: ea,
   shareeCandidatePermission: ei,
   setShareeCandidatePermission: et,
   addPersonShareeCandidate: er,
   addGroupShareeCandidate: en,
   removePersonShareeCandidate: el,
   removeGroupShareeCandidate: eo,
   clearShareeCandidates: ed
  } = (0, m.f)({
   shareToDomainsOnly: H,
   workspaceDomains: G
  }), [ec, eh] = (0, l.useState)([]), [eu, em] = (0, l.useState)(null), eg = (0, l.useRef)(null), ep = e => {
   q(s => s.includes(e) ? s : [...s, e])
  }, ef = e => {
   q(s => {
    let a = String(e);
    return s.includes(a) ? s : [...s, a]
   })
  }, ex = () => {
   Y(""), L(""), B(""), W(!1)
  }, ev = (0, u.Y)({
   isOpen: K,
   onSelect: e => {
    if (e.startsWith(u.c)) {
     let s = e.slice(u.c.length),
      a = A.find(e => e.email === s);
     er({
      user_email: s,
      permission: ei,
      avatar_url: a?.avatar_url
     }) && ep(s)
    } else if (e.startsWith(u.j)) {
     let s = Number(e.slice(u.j.length)),
      a = R.find(e => e.id === s);
     a && (en({
      group_id: a.id,
      name: a.name ?? "Unknown",
      permission: ei,
      avatar_url: (0, c.e)(a),
      discoverability: a.discoverability
     }), ef(a.id))
    }
    ex()
   },
   onClose: ex,
   listboxId: u.d
  });
  return (0, s.jsxs)(s.Fragment, {
   children: [(0, s.jsxs)("div", {
    className: (0, i.P)("flex gap-x-4 items-center", D, O),
    onKeyDownCapture: ev.handleKeyDownCapture,
    children: [(0, s.jsx)("div", {
     ref: eg,
     className: (0, i.P)("relative flex-1", C && "opacity-50 pointer-events-none"),
     children: (0, s.jsx)(t.f, {
      "data-testid": "share-search-input",
      tags: F,
      onTagChange: s => {
       eh([]), em(null);
       let a = (0, p.f)({
        newTags: s,
        currentTags: F,
        contacts: A,
        groups: R,
        personShareeCandidates: es,
        groupShareeCandidates: ea,
        groupSharees: S,
        personSharees: e,
        currentPersonSharee: V,
        shareToDomainsOnly: H,
        workspaceDomains: G,
        shareeCandidatePermission: ei
       });
       for (let e of a.personCandidatesToAdd) er(e);
       for (let e of a.groupCandidatesToAdd) en(e);
       for (let e of a.personCandidatesToRemove) el(e);
       for (let e of a.groupCandidatesToRemove) eo(e);
       null !== a.errorType && (em("externalDomain" === a.errorType ? U("errors.shareToDomainOnly") : U("errors.invalidEmailsPresent")), eh(a.invalidTags)), q(a.resolvedTags)
      },
      placeholder: U("searchAndShare.searchPlaceholder"),
      createTagsOnBlur: !1,
      disabled: C,
      hasError: !!eu,
      searchText: M,
      onSearchTextChange: e => {
       Y(e), L(e), W(e.length > 0)
      },
      delimiters: ",",
      emailDelimiters: " ",
      inputProps: {
       ...ev.comboboxInputProps,
       className: "bg-transparent placeholder:text-muted",
       autoFocus: !0
      },
      renderTag: ({
       label: e,
       onRemove: a,
       disabled: i
      }) => (0, s.jsx)(v.f, {
       label: e,
       person: es.find(s => s.user_email === e),
       group: ea.find(s => String(s.group_id) === e),
       isInvalid: ec.includes(e),
       onRemove: a,
       disabled: i ?? !1
      })
     })
    }), (E = (0, s.jsx)(a.f, {
     "data-testid": "share-button",
     disabled: b || C || 0 === F.length || ec.length > 0,
     onClick: () => {
      F.length > 0 && !N ? w?.() : j({
       personShareeCandidates: es,
       groupShareeCandidates: ea,
       shareeCandidatePermission: ei,
       note: Z,
       invalidateSpeech: J
      }, () => {
       ed(), q([]), X(""), Q(!1)
      })
     },
     children: U("searchAndShare.shareButton")
    }), C ? (0, s.jsx)(r.f, {
     caption: z("share.blocked_tooltip"),
     children: (0, s.jsx)("div", {
      children: E
     })
    }) : E)]
   }), eu && (0, s.jsx)("p", {
    "data-testid": "share-error-message",
    className: (0, i.P)("text-negative text-xs", D),
    children: eu
   }), !K && "speech" === I && T && (0, s.jsx)(d.f, {
    otid: T,
    shareToDomainsOnly: H ?? !1,
    workspaceDomains: G,
    pendingEmails: es.map(e => e.user_email),
    onAdd: e => {
     er({
      user_email: e,
      permission: ei
     }) && (ep(e), Q(!0))
    },
    onRemove: e => {
     el(e), q(s => s.filter(s => s !== e)), Q(!1)
    }
   }), K ? (0, s.jsx)(x.X, {
    searchText: $,
    clearSearchText: ex,
    workspaceDomains: G,
    shareToDomainsOnly: H,
    groups: R,
    contacts: A,
    addPersonShareeCandidate: e => {
     er(e) && ep(e.user_email)
    },
    addGroupShareeCandidate: e => {
     en(e), ef(e.group_id)
    },
    personShareeCandidates: es,
    groupShareeCandidates: ea,
    groupSharees: S,
    personSharees: e,
    currentUser: V,
    shareeCandidatePermission: ei,
    highlightedId: ev.highlightedId,
    onHighlight: ev.setHighlightedId,
    onOptionIdsChange: ev.setOptionIds,
    onRequestInputFocus: () => {
     eg.current?.querySelector("input")?.focus()
    },
    displayContext: I
   }) : F.length > 0 && N ? (0, s.jsx)(f.f, {
    shareeCandidatePermission: ei,
    handlePermissionChange: et,
    onPermissionSelect: k ? e => k(e, es.length, ea.length) : void 0,
    note: Z,
    onNoteChange: X,
    displayContext: I
   }) : null]
  })
 }])
}, 679308, e => {
 "use strict";
 e.s(["P", () => b, "R", () => C, "S", () => j, "X", () => P], 679308);
 var s = e.i(888009),
  a = e.i(453484),
  i = e.i(716541),
  t = e.i(146524),
  r = e.i(328509),
  n = e.i(514806),
  l = e.i(592116),
  o = e.i(196897),
  d = e.i(89728),
  c = e.i(273289),
  h = e.i(197384),
  u = e.i(965275);

 function m({
  id: e,
  name: i,
  memberCount: r,
  avatarUrl: n,
  isDm: l,
  discoverability: o,
  addGroupShareeCandidate: d,
  clearSearchText: g,
  shareeCandidatePermission: p,
  isHighlighted: f,
  optionId: x,
  onHighlight: v,
  index: S
 }) {
  let j = (0, t.useRef)(null),
   b = i ?? "Unknown";
  return (0, t.useEffect)(() => {
   f && j.current?.scrollIntoView({
    block: "nearest"
   })
  }, [f]), (0, s.jsxs)("div", {
   ref: j,
   id: x,
   className: (0, a.P)("flex items-center text-sm gap-x-2 cursor-pointer", f ? "bg-palette-gray-100" : ""),
   "data-testid": `share-group-suggestion-${S}`,
   "aria-label": `Add ${b}`,
   "aria-selected": f,
   role: "option",
   tabIndex: -1,
   onClick: () => {
    d({
     group_id: e,
     name: b,
     permission: p,
     avatar_url: n,
     discoverability: o
    }), g()
   },
   onMouseEnter: () => v(x),
   children: [(0, s.jsx)(h.f, {
    caption: b,
    children: n || l ? (0, s.jsx)(c.E, {
     className: "flex-shrink-0",
     imageUrl: n ?? void 0,
     name: b,
     size: "sm"
    }) : (0, s.jsx)("div", {
     className: "h-7 w-7 rounded-full bg-palette-blue-200 flex items-center justify-center flex-shrink-0",
     children: (0, s.jsx)(u.f, {
      discoverability: o
     })
    })
   }), (0, s.jsxs)("div", {
    className: "min-w-0 flex-1",
    children: [(0, s.jsx)(h.f, {
     caption: b,
     children: (0, s.jsx)("div", {
      className: "font-semibold truncate",
      children: b
     })
    }), !!i && (0, s.jsx)("div", {
     className: "text-palette-gray-800",
     children: `${r} member${1===r?"":"s"}`
    })]
   })]
  })
 }
 var g = e.i(997359);

 function p({
  name: e,
  email: i,
  avatarUrl: r,
  workspaceDomains: n,
  shareToDomainsOnly: d,
  addPersonShareeCandidate: u,
  clearSearchText: m,
  shareeCandidatePermission: f,
  isHighlighted: x,
  optionId: v,
  onHighlight: S,
  index: j
 }) {
  let b = (0, l.r)("sharing"),
   C = (0, t.useRef)(null);
  (0, t.useEffect)(() => {
   x && C.current?.scrollIntoView({
    block: "nearest"
   })
  }, [x]);
  let _ = (0, o.j)(i, n),
   P = d && _;
  return (0, s.jsxs)("div", {
   ref: C,
   id: v,
   className: (0, a.P)("flex items-center text-sm gap-x-2", P ? "opacity-50 cursor-not-allowed" : "cursor-pointer", x ? "bg-palette-gray-100" : ""),
   "data-testid": `share-person-suggestion-${j}`,
   "aria-label": P ? `${e??i} — ${b("errors.shareToDomainOnly")}` : `Add ${e??"Unknown"}`,
   "aria-selected": x,
   "aria-disabled": P,
   role: "option",
   tabIndex: -1,
   onClick: P ? void 0 : () => {
    u({
     user_email: i,
     permission: f,
     avatar_url: r
    }), m()
   },
   onMouseEnter: P ? void 0 : () => S(v),
   children: [(0, s.jsx)(c.E, {
    imageUrl: r ?? void 0,
    name: i,
    size: "sm"
   }), (0, s.jsxs)("div", {
    className: "min-w-0 overflow-hidden",
    children: [(0, s.jsx)(h.f, {
     caption: P ? b("errors.shareToDomainOnly") : i,
     children: (0, s.jsx)("div", {
      className: "font-semibold truncate",
      children: e || i
     })
    }), !!e && (0, s.jsx)("div", {
     className: "text-palette-gray-800 truncate",
     children: i
    })]
   }), _ && (0, s.jsx)(g.d, {
    size: "sm",
    children: (0, s.jsx)(g.w, {
     children: "External"
    })
   })]
  })
 }

 function f({
  groups: e,
  contacts: a,
  searchText: i,
  clearSearchText: r,
  workspaceDomains: n,
  shareToDomainsOnly: c,
  addPersonShareeCandidate: h,
  addGroupShareeCandidate: u,
  personShareeCandidates: g,
  groupShareeCandidates: x,
  groupSharees: v,
  personSharees: S,
  currentUser: _,
  shareeCandidatePermission: P,
  highlightedId: w,
  onHighlight: y,
  onOptionIdsChange: N
 }) {
  let I = (0, l.r)("sharing"),
   T = (0, t.useMemo)(() => (0, o.Y)(a, e, i, g, x, v, S, _).slice(0, j), [i, e, a, g, x, v, S, _]),
   k = (0, t.useMemo)(() => T.map(e => (0, o.t)(e) ? (0, d.$)(e.email) : (0, d.Z)(e.id)), [T]);
  return (0, t.useEffect)(() => {
   N(k)
  }, [k, N]), (0, s.jsxs)("div", {
   className: C,
   role: "listbox",
   id: d.d,
   "aria-label": "All suggestions",
   children: [0 === T.length && (0, s.jsx)("div", {
    className: b,
    children: I("searchAndShare.noMatchingAll")
   }), T.map((e, a) => {
    if ((0, o.t)(e)) {
     let i = (0, d.$)(e.email);
     return (0, s.jsx)(p, {
      name: (0, o.A)(e.first_name, e.last_name),
      email: e.email,
      avatarUrl: e.avatar_url,
      workspaceDomains: n,
      shareToDomainsOnly: c,
      addPersonShareeCandidate: h,
      clearSearchText: r,
      shareeCandidatePermission: P,
      index: a,
      optionId: i,
      isHighlighted: w === i,
      onHighlight: y
     }, e.email)
    }
    let i = (0, d.Z)(e.id);
    return (0, s.jsx)(m, {
     id: e.id,
     name: e.name,
     memberCount: e.member_count,
     avatarUrl: (0, o.e)(e),
     isDm: (0, o.V)(e),
     discoverability: e.discoverability,
     addGroupShareeCandidate: u,
     clearSearchText: r,
     shareeCandidatePermission: P,
     index: a,
     optionId: i,
     isHighlighted: w === i,
     onHighlight: y
    }, e.id ?? `group-sharee-suggestion-${a}`)
   })]
  })
 }

 function x({
  groups: e,
  searchText: a,
  clearSearchText: i,
  addGroupShareeCandidate: r,
  groupShareeCandidates: n,
  groupSharees: c,
  shareeCandidatePermission: h,
  highlightedId: u,
  onHighlight: g,
  onOptionIdsChange: p
 }) {
  let f = (0, l.r)("sharing"),
   v = (0, t.useMemo)(() => {
    let s = e.filter(e => !(0, o.V)(e));
    return (0, o.u)(s, a, n, c).slice(0, j)
   }, [a, e, n, c]),
   S = (0, t.useMemo)(() => v.map(e => (0, d.Z)(e.id)), [v]);
  return (0, t.useEffect)(() => {
   p(S)
  }, [S, p]), (0, s.jsxs)("div", {
   className: C,
   role: "listbox",
   id: d.d,
   "aria-label": "Channel suggestions",
   children: [0 === v.length && (0, s.jsx)("div", {
    className: b,
    children: f("searchAndShare.noMatchingChannels")
   }), v.map((e, a) => {
    let t = (0, d.Z)(e.id);
    return (0, s.jsx)(m, {
     id: e.id,
     name: e.name,
     memberCount: e.member_count,
     avatarUrl: (0, o.e)(e),
     isDm: (0, o.V)(e),
     discoverability: e.discoverability,
     addGroupShareeCandidate: r,
     clearSearchText: i,
     shareeCandidatePermission: h,
     index: a,
     optionId: t,
     isHighlighted: u === t,
     onHighlight: g
    }, e.id ?? `channel-sharee-suggestion-${a}`)
   })]
  })
 }

 function v({
  groups: e,
  searchText: a,
  clearSearchText: i,
  addGroupShareeCandidate: r,
  groupShareeCandidates: n,
  groupSharees: c,
  shareeCandidatePermission: h,
  highlightedId: u,
  onHighlight: g,
  onOptionIdsChange: p
 }) {
  let f = (0, l.r)("sharing"),
   x = (0, t.useMemo)(() => {
    let s = e.filter(e => (0, o.V)(e));
    return (0, o.u)(s, a, n, c).slice(0, j)
   }, [a, e, n, c]),
   S = (0, t.useMemo)(() => x.map(e => (0, d.Z)(e.id)), [x]);
  return (0, t.useEffect)(() => {
   p(S)
  }, [S, p]), (0, s.jsxs)("div", {
   className: C,
   role: "listbox",
   id: d.d,
   "aria-label": "Direct message suggestions",
   children: [0 === x.length && (0, s.jsx)("div", {
    className: b,
    children: f("searchAndShare.noMatchingDirectMessages")
   }), x.map((e, a) => {
    let t = (0, d.Z)(e.id);
    return (0, s.jsx)(m, {
     id: e.id,
     name: e.name,
     memberCount: e.member_count,
     avatarUrl: (0, o.e)(e),
     isDm: (0, o.V)(e),
     discoverability: e.discoverability,
     addGroupShareeCandidate: r,
     clearSearchText: i,
     shareeCandidatePermission: h,
     index: a,
     optionId: t,
     isHighlighted: u === t,
     onHighlight: g
    }, e.id ?? `dm-sharee-suggestion-${a}`)
   })]
  })
 }

 function S({
  contacts: e,
  searchText: a,
  clearSearchText: i,
  workspaceDomains: r,
  shareToDomainsOnly: n,
  addPersonShareeCandidate: c,
  personShareeCandidates: h,
  personSharees: u,
  currentUser: m,
  shareeCandidatePermission: g,
  highlightedId: f,
  onHighlight: x,
  onOptionIdsChange: v
 }) {
  let _ = (0, l.r)("sharing"),
   P = (0, t.useMemo)(() => (0, o.s)(e, a, h, u, m).slice(0, j), [a, e, h, u, m]),
   w = (0, t.useMemo)(() => P.map(e => (0, d.$)(e.email)), [P]);
  return (0, t.useEffect)(() => {
   v(w)
  }, [w, v]), (0, s.jsxs)("div", {
   className: C,
   role: "listbox",
   id: d.d,
   "aria-label": "People suggestions",
   children: [0 === P.length && (0, s.jsx)("div", {
    className: b,
    children: _("searchAndShare.noMatchingPeople")
   }), P.map((e, a) => {
    let t = (0, d.$)(e.email);
    return (0, s.jsx)(p, {
     name: (0, o.A)(e.first_name, e.last_name),
     email: e.email,
     avatarUrl: e.avatar_url,
     workspaceDomains: r,
     shareToDomainsOnly: n,
     addPersonShareeCandidate: c,
     clearSearchText: i,
     shareeCandidatePermission: g,
     index: a,
     optionId: t,
     isHighlighted: f === t,
     onHighlight: x
    }, e.email)
   })]
  })
 }
 let j = 50,
  b = "flex text-subtle text-sm justify-center",
  C = "flex flex-col gap-4 after:min-h-5 after:pointer-events-none after:sticky after:bottom-0 after:left-0 after:right-0 after:h-5 after:bg-[linear-gradient(to_bottom,transparent,var(--color-surface-default))]",
  _ = "relative mt-4 min-h-10 max-h-64 overflow-auto";

 function P({
  searchText: e,
  clearSearchText: l,
  workspaceDomains: o,
  shareToDomainsOnly: d,
  groups: c,
  contacts: h,
  addPersonShareeCandidate: u,
  addGroupShareeCandidate: m,
  personShareeCandidates: g,
  groupShareeCandidates: p,
  groupSharees: j,
  personSharees: b,
  currentUser: C,
  shareeCandidatePermission: w,
  highlightedId: y,
  onHighlight: N,
  onOptionIdsChange: I,
  onRequestInputFocus: T,
  displayContext: k = "speech",
  hideDirectMessages: E = !1
 }) {
  let {
   leftClass: D,
   rightClass: O
  } = (0, n._)(k), {
   isPublicChannelsBlocked: U,
   isPrivateChannelsBlocked: z
  } = (0, r.f)(), A = !(U && z), R = ["All", "People", ...A ? ["Channels"] : [], ...E ? [] : ["Direct Message"]], G = R.length, H = R.length - 1, [V, M] = (0, t.useState)(0), Y = (0, t.useRef)(V);
  Y.current = V;
  let $ = (0, t.useRef)(Array.from({
    length: G
   }, () => [])),
   B = (0, t.useCallback)(e => s => {
    $.current[e] = s, e === Y.current && I(s)
   }, [I]),
   L = (0, t.useCallback)(e => {
    M(e), I($.current[e] ?? [])
   }, [I]);
  return (0, s.jsxs)("div", {
   className: (0, a.P)("mt-4", D, O),
   children: [(0, s.jsx)(i.I, {
    "data-testid": "share-suggestions-tabs",
    tabIndex: V,
    onTabIndexChange: L,
    tabs: R,
    onVerticalArrowKey: e => {
     if (e.preventDefault(), T(), "ArrowDown" === e.key) {
      let e = $.current[V]?.[0];
      e && N(e)
     }
    }
   }), (0, s.jsx)(i.a, {
    tabIndex: V,
    id: "sharee-search",
    children: [(0, s.jsx)("div", {
     className: _,
     tabIndex: -1,
     children: (0, s.jsx)(f, {
      contacts: h,
      groups: c,
      searchText: e,
      clearSearchText: l,
      workspaceDomains: o,
      shareToDomainsOnly: d,
      addPersonShareeCandidate: u,
      addGroupShareeCandidate: m,
      personShareeCandidates: g,
      groupShareeCandidates: p,
      groupSharees: j,
      personSharees: b,
      currentUser: C,
      shareeCandidatePermission: w,
      highlightedId: y,
      onHighlight: N,
      onOptionIdsChange: B(0)
     })
    }, "All"), (0, s.jsx)("div", {
     className: _,
     tabIndex: -1,
     children: (0, s.jsx)(S, {
      contacts: h,
      searchText: e,
      clearSearchText: l,
      workspaceDomains: o,
      shareToDomainsOnly: d,
      addPersonShareeCandidate: u,
      personShareeCandidates: g,
      personSharees: b,
      currentUser: C,
      shareeCandidatePermission: w,
      highlightedId: y,
      onHighlight: N,
      onOptionIdsChange: B(1)
     })
    }, "People"), A && (0, s.jsx)("div", {
     className: _,
     tabIndex: -1,
     children: (0, s.jsx)(x, {
      groups: c,
      searchText: e,
      clearSearchText: l,
      addGroupShareeCandidate: m,
      groupShareeCandidates: p,
      groupSharees: j,
      shareeCandidatePermission: w,
      highlightedId: y,
      onHighlight: N,
      onOptionIdsChange: B(2)
     })
    }, "Channels"), !E && (0, s.jsx)("div", {
     className: _,
     tabIndex: -1,
     children: (0, s.jsx)(v, {
      groups: c,
      searchText: e,
      clearSearchText: l,
      addGroupShareeCandidate: m,
      groupShareeCandidates: p,
      groupSharees: j,
      shareeCandidatePermission: w,
      highlightedId: y,
      onHighlight: N,
      onOptionIdsChange: B(H)
     })
    }, "Direct Message")].filter(Boolean)
   })]
  })
 }
}, 42220, e => {
 "use strict";
 var s = e.i(888009),
  a = e.i(273289),
  i = e.i(268056),
  t = e.i(196897),
  r = e.i(965275);
 e.s(["f", 0, function({
  label: e,
  person: n,
  group: l,
  slackChannel: o,
  isInvalid: d,
  onRemove: c,
  disabled: h
 }) {
  return (0, s.jsx)(i.z, {
   appendStart: n ? (0, s.jsx)(a.E, {
    imageUrl: n.avatar_url ?? void 0,
    name: n.user_email,
    size: "xxxs"
   }) : l ? l.avatar_url ? (0, s.jsx)(a.E, {
    imageUrl: l.avatar_url,
    name: l.name,
    size: "xxxs"
   }) : (0, s.jsx)(r.f, {
    discoverability: l.discoverability,
    size: 16
   }) : o ? (0, s.jsx)(r.f, {
    discoverability: o.is_private ? "private" : "globally_public",
    size: 16
   }) : void 0,
   onClose: c,
   disabled: h,
   color: d ? "red" : "gray",
   children: (0, t.l)(l?.name ?? n?.user_email ?? e)
  })
 }])
}, 881967, 882511, 899429, 192875, e => {
 "use strict";
 var s = e.i(832531),
  a = e.i(337989);

 function i(e) {
  let {
   data: i
  } = (0, s.f)((0, a.f)()), t = i?.workspace?.effective_settings, r = t?.share_to_domain_only ?? e, n = t?.share_to_user_group_only ?? !1;
  return {
   disablePublicScope: r || n,
   disableWorkspaceScope: n
  }
 }
 e.s(["f", 0, i], 882511);
 var t = e.i(197842),
  r = e.i(960135),
  n = e.i(57993),
  l = e.i(450232);
 e.s(["f", 0, function() {
  let {
   data: e
  } = (0, s.f)((0, t.f)()), a = e?.contacts ?? [], o = (0, r.s)(), {
   data: d
  } = (0, s.f)(o), c = d?.groups ?? [], {
   data: h
  } = (0, s.f)((0, n.h)()), u = h?.workspace.domains.map(e => e.domain), {
   disablePublicScope: m
  } = i(!!h?.workspace.settings?.share_to_domain_only), {
   user: g
  } = (0, l.f)();
  return {
   contacts: a,
   groups: c,
   workspaceDomains: u,
   shareToDomainsOnly: m,
   currentPersonSharee: g?.email ? {
    user_email: g.email
   } : void 0
  }
 }], 881967);
 var o = e.i(888009),
  d = e.i(316057),
  c = e.i(491969),
  h = e.i(592116),
  u = e.i(146524),
  m = e.i(196897);
 e.s(["f", 0, function({
  shareToDomainsOnly: e,
  workspaceDomains: s
 }) {
  let a = (0, h.r)("sharing"),
   [i, t] = (0, u.useState)([]),
   [r, n] = (0, u.useState)([]),
   [l, g] = (0, u.useState)("collaborate");
  return {
   personShareeCandidates: i,
   groupShareeCandidates: r,
   shareeCandidatePermission: l,
   setShareeCandidatePermission: e => {
    t(s => s.map(s => ({
     ...s,
     permission: e
    }))), n(s => s.map(s => ({
     ...s,
     permission: e
    }))), g(e)
   },
   addPersonShareeCandidate: i => e && (0, m.j)(i.user_email, s) ? ((0, d.w)(), (0, d.a)((0, o.jsx)(c.r, {
    description: a("errors.shareToDomainOnly"),
    altText: a("errors.shareToDomainOnly")
   })), !1) : (t(e => e.some(e => e.user_email === i.user_email) ? e : [...e, i]), !0),
   addGroupShareeCandidate: e => {
    n(s => s.some(s => s.group_id === e.group_id) ? s : [...s, e])
   },
   removePersonShareeCandidate: e => {
    t(s => s.filter(s => s.user_email !== e))
   },
   removeGroupShareeCandidate: e => {
    n(s => s.filter(s => String(s.group_id) !== e))
   },
   clearShareeCandidates: () => {
    t([]), n([])
   }
  }
 }], 899429);
 var g = e.i(816903);
 e.s(["f", 0, function({
  newTags: e,
  currentTags: s,
  contacts: a,
  groups: i,
  personShareeCandidates: t,
  groupShareeCandidates: r,
  groupSharees: n,
  personSharees: l,
  currentPersonSharee: o,
  shareToDomainsOnly: d,
  workspaceDomains: c,
  shareeCandidatePermission: h
 }) {
  let u = [],
   p = [],
   f = [],
   x = [],
   v = !1,
   S = !1;
  for (let s of e) {
   if (t.some(e => e.user_email === s) || r.some(e => String(e.group_id) === s)) {
    u.push(s);
    continue
   }
   if ((0, g.validate)(s)) {
    if (d && (0, m.j)(s, c)) {
     p.push(s), u.push(s), v = !0;
     continue
    }
    let e = a.find(e => e.email === s);
    f.push({
     user_email: s,
     permission: h,
     avatar_url: e?.avatar_url
    }), u.push(s);
    continue
   }
   let e = (0, m.Y)(a, i, s, t, r, n, l, o);
   if (e.length > 0) {
    let s = e[0];
    if ((0, m.t)(s)) {
     if (d && (0, m.j)(s.email, c)) {
      p.push(s.email), u.push(s.email), v = !0;
      continue
     }
     f.push({
      user_email: s.email,
      permission: h,
      avatar_url: s.avatar_url
     }), u.push(s.email)
    } else x.push({
     group_id: s.id,
     name: s.name ?? "Unknown",
     permission: h,
     avatar_url: (0, m.e)(s),
     discoverability: s.discoverability
    }), u.push(String(s.id));
    continue
   }
   p.push(s), u.push(s), S = !0
  }
  let j = [],
   b = [];
  for (let e of s) !u.includes(e) && (t.some(s => s.user_email === e) ? j.push(e) : r.some(s => String(s.group_id) === e) && b.push(e));
  let C = 0 === p.length ? null : v && !S ? "externalDomain" : "invalid";
  return {
   resolvedTags: u,
   invalidTags: p,
   errorType: C,
   personCandidatesToAdd: f,
   groupCandidatesToAdd: x,
   personCandidatesToRemove: j,
   groupCandidatesToRemove: b
  }
 }], 192875)
}, 36043, e => {
 "use strict";
 var s = e.i(450232),
  a = e.i(538627),
  i = e.i(606339),
  t = e.i(482427);
 e.s(["f", 0, function() {
  let {
   workspace: e
  } = (0, a.f)(), {
   user: r
  } = (0, s.f)(), n = (0, t.f)({
   workspace: e,
   filters: {
    customFilter: (0, t.L)(r?.agenda_settings?.auto_share_allowed_options)
   }
  }), {
   formattedAutoshareOptions: l
  } = (0, i.f)({
   translationKey: "sharing.advanced.autoshare",
   workspace: e,
   autoshareOptions: n
  });
  return l
 }])
}, 514806, e => {
 "use strict";
 let s = "pl-2",
  a = "pr-0",
  i = "pr-4",
  t = "pl-4",
  r = "pr-1",
  n = "pr-6";
 e.s(["x", 0, t, "u", 0, n, "t", 0, "pl-2", "P", 0, r, "v", 0, s, "q", 0, i, "y", 0, "pl-0", "r", 0, a, "_", 0, function(e) {
  let l = "meeting" === e;
  return {
   leftClass: l ? t : s,
   rightClass: l ? n : i,
   selectRightClass: l ? r : a
  }
 }])
}, 236194, 665067, e => {
 "use strict";
 var s = e.i(888009),
  a = e.i(341331),
  i = e.i(453484),
  t = e.i(197384),
  r = e.i(739082),
  n = e.i(592116),
  l = e.i(124447),
  o = e.i(609311),
  d = e.i(196897),
  c = e.i(514806),
  h = e.i(344882),
  u = e.i(819767);
 e.s(["f", 0, function({
  otid: e,
  pendingEmails: m,
  shareToDomainsOnly: g,
  workspaceDomains: p,
  onAdd: f,
  onRemove: x
 }) {
  let v = (0, n.r)("sharing"),
   {
    totalGuests: S,
    guestsNotSharedTo: j
   } = (0, h.f)(e),
   b = g ? j.filter(e => !(0, d.j)(e.email, p)) : j;
  if (0 === b.length) return null;
  let C = b.every(e => m.includes(e.email)),
   _ = (0, d.F)(b),
   P = (0, s.jsx)(a.f, {
    variant: "outlineNeutral",
    size: "md",
    iconStart: (0, s.jsx)(r.f, {}),
    onClick: () => {
     if (C) {
      for (let e of b) x(e.email);
      (0, u.h)({
       totalGuests: S.length,
       guestsNotSharedYet: b.length
      })
     } else {
      for (let e of b) f(e.email);
      (0, u.L)({
       totalGuests: S.length,
       guestsNotSharedYet: b.length
      })
     }
    },
    "data-testid": "suggested-participants",
    children: v(C ? "calendarGuests.remove" : "calendarGuests.add", {
     count: b.length
    })
   });
  return (0, s.jsx)(l.m, {
   fallback: null,
   onError: (0, o.f)({
    loggerName: "calendar-guests-pill",
    eventName: "CalendarGuestsPillError",
    section: "CalendarGuestsPill"
   }),
   children: (0, s.jsx)("div", {
    className: (0, i.P)(c.v, "mt-4"),
    children: _ ? (0, s.jsx)(t.f, {
     caption: _,
     children: P
    }) : P
   })
  })
 }], 236194);
 var m = e.i(157053),
  g = e.i(834315);
 e.s(["f", 0, function({
  shareeCandidatePermission: e,
  handlePermissionChange: a,
  onPermissionSelect: t,
  note: r,
  onNoteChange: l,
  displayContext: o = "speech"
 }) {
  let {
   leftClass: h,
   rightClass: u,
   selectRightClass: p
  } = (0, c._)(o), f = (0, n.r)("sharing"), x = d.X.filter(e => "deleted" !== e.value).map(({
   value: e,
   labelKey: s,
   descriptionKey: a
  }) => ({
   value: e,
   label: f(s),
   description: a ? f(a) : void 0
  }));
  return (0, s.jsxs)(s.Fragment, {
   children: [(0, s.jsxs)("div", {
    className: (0, i.P)("flex justify-between items-center text-sm my-6", h, p),
    children: [(0, s.jsx)("p", {
     className: "font-semibold",
     children: f("searchAndShare.permissionLevel")
    }), (0, s.jsx)(g.f, {
     "data-testid": "share-candidate-permission-select",
     variant: "ghost",
     multiline: !0,
     options: x,
     onChange: e => {
      a(e), t?.(e)
     },
     placeholder: f("searchAndShare.selectPermission"),
     value: e
    })]
   }), "meeting" !== o && (0, s.jsx)("div", {
    className: (0, i.P)(h, u, "mb-4 otter-scrollbar"),
    children: (0, s.jsx)(m.f, {
     as: "multiline",
     "data-testid": "share-note-input",
     placeholder: f("searchAndShare.customMessagePlaceholder"),
     value: r,
     onChange: e => l(e.target.value),
     minRows: 3,
     maxRows: 6
    })
   })]
  })
 }], 665067)
}, 782392, e => {
 "use strict";
 var s = e.i(888009),
  a = e.i(316057),
  i = e.i(784682),
  t = e.i(453484),
  r = e.i(491969),
  n = e.i(834315),
  l = e.i(739082),
  o = e.i(215435),
  d = e.i(899824),
  c = e.i(592116),
  h = e.i(146524),
  u = e.i(439927),
  m = e.i(36043),
  g = e.i(810803),
  p = e.i(291920),
  f = e.i(514806);
 e.s(["X", 0, function({
  calendarMeetingId: e,
  initialShareType: x = u.f.OFF,
  permissionControl: v,
  displayContext: S = "meeting",
  onSuccess: j,
  selectClassName: b,
  isCleanUi: C = !1
 }) {
  let [_, P] = (0, h.useState)(x), {
   mutate: w,
   isPending: y
  } = (0, g.f)({
   onSuccess: j
  }), N = (0, h.useRef)(x);
  (0, h.useEffect)(() => {
   y || (N.current = x, P(x))
  }, [x]);
  let I = (0, m.f)(),
   T = (0, c.r)("sharing"),
   k = "meeting" === S,
   E = i => {
    P(i), "speech" === S && (0, d.z)((0, o.w_)({
     AutoShareSetting: (0, p.f)(i),
     AutoShareOptionsDisplayed: I.map(e => (0, p.f)(e.value))
    })), w({
     calendar_meeting_id: e.toString(),
     settings: {
      share_type: i
     }
    }, {
     onSuccess: () => {
      k || (0, a.a)((0, s.jsx)(r.e, {
       description: T("advanced.saveSuccess"),
       showCloseIcon: !0
      }))
     },
     onError: () => {
      P(N.current), (0, a.a)((0, s.jsx)(r.F, {
       description: T("errors.updateShareSettings"),
       showCloseIcon: !0
      }))
     }
    })
   };
  return (0, s.jsxs)("div", {
   className: (0, t.P)("flex items-center justify-between gap-4", k && f.t, k && f.P),
   children: [C ? (0, s.jsx)(i.f, {
    iconStart: (0, s.jsx)(l.f, {
     size: 24,
     className: "mr-1"
    }),
    multiline: !0,
    placeholder: T("advanced.autosharePlaceholder"),
    variant: "tertiary",
    options: I,
    value: _,
    onChange: E,
    "data-testid": "meeting-autoshare-select",
    className: (0, t.P)("shrink-0", b)
   }) : (0, s.jsx)(n.f, {
    iconStart: (0, s.jsx)(l.f, {
     size: 24,
     className: "mr-1"
    }),
    multiline: !0,
    placeholder: T("advanced.autosharePlaceholder"),
    variant: k ? "ghost" : "outlineNeutral",
    shape: "rectangle",
    size: "md",
    options: I,
    value: _,
    onChange: e => E(e),
    "data-testid": "meeting-autoshare-select",
    className: (0, t.P)("shrink-0", b)
   }), _ !== u.f.OFF && v]
  })
 }, "T", 0, "w-[270px]"])
}, 344882, e => {
 "use strict";
 var s = e.i(822273);
 e.s(["f", 0, function(e) {
  let {
   data: a
  } = (0, s.t)(e, ["calendar_guests", "owner"]);
  if (!a?.calendar_guests) return {
   totalGuests: [],
   guestsNotSharedTo: []
  };
  let i = a.calendar_guests.filter(e => null === e.permission && e.email !== a.owner?.email);
  return {
   totalGuests: a.calendar_guests,
   guestsNotSharedTo: i
  }
 }])
}, 819767, e => {
 "use strict";
 var s = e.i(215435),
  a = e.i(899824);
 e.s(["L", 0, function(e) {
  (0, a.z)((0, s.VY)({
   UIElementID: s.vw.CalendarGuestsPillAdded,
   NumberOfTotalGuests: e.totalGuests,
   NumberOfGuestsNotSharedYet: e.guestsNotSharedYet
  }))
 }, "z", 0, function() {
  (0, a.z)((0, s.VY)({
   UIElementID: s.vw.ConversationOwnerSetting
  }))
 }, "f", 0, function(e) {
  (0, a.z)((0, s.VY)({
   UIElementID: s.vw.ConversationOwnerSetting_AllowReshare,
   ControlEnabled: e.enabled
  }))
 }, "t", 0, function() {
  (0, a.z)((0, s.VY)({
   UIElementID: s.vw.ConversationOwnerSetting_LearnMoreLink
  }))
 }, "g", 0, function(e, i) {
  (0, a.z)((0, s.V_)({
   Position: "Link",
   Screen: e ? s.Uc.recording : s.Uc.conversation,
   SharePermission: i
  }))
 }, "h", 0, function(e) {
  (0, a.z)((0, s.VY)({
   UIElementID: s.vw.CalendarGuestsPillRemoved,
   NumberOfTotalGuests: e.totalGuests,
   NumberOfGuestsNotSharedYet: e.guestsNotSharedYet
  }))
 }, "V", 0, function() {
  (0, a.z)((0, s.D2)())
 }, "_", 0, function() {
  (0, a.z)((0, s.VY)({
   UIElementID: s.vw.shareModalDialogClose
  }))
 }, "q", 0, function() {
  (0, a.z)((0, s.VY)({
   UIElementID: s.vw.ConversationOwnerSetting_Close
  }))
 }, "B", 0, function() {
  (0, a.z)((0, s.VY)({
   UIElementID: s.vw.ConversationOwnerSetting_Back
  }))
 }, "r", 0, function(e) {
  (0, a.z)((0, s.V_)({
   ...e.convContext ?? {},
   UIElementID: s.vw.shareConfigPermission,
   SharePermission: e.permission,
   Screen: e.isLive ? s.Uc.recording : s.Uc.conversation,
   UserID: e.userId,
   ..."group" === e.shareeType ? {
    Position: "Group"
   } : {}
  }))
 }, "w", 0, function(e) {
  (0, a.z)((0, s.VY)({
   UIElementID: s.vw.ConversationOwnerSetting_ViewerExport,
   ControlEnabled: e.enabled
  }))
 }])
}, 166927, e => {
 "use strict";
 var s = e.i(146524);
 e.s(["f", 0, function() {
  let [e, a] = (0, s.useState)(null), [i, t] = (0, s.useState)(!0), [r, n] = (0, s.useState)(!1), [l, o] = (0, s.useState)(!1), d = (0, s.useCallback)(e => {
   a(e)
  }, []);
  (0, s.useEffect)(() => {
   if (!e) return;
   let s = () => {
    o(e.scrollHeight > e.clientHeight), t(e.scrollTop <= 1), n(e.scrollHeight - e.scrollTop <= e.clientHeight + 1)
   };
   s();
   let a = new ResizeObserver(s);
   return a.observe(e), () => a.disconnect()
  }, [e]);
  let c = (0, s.useCallback)(() => {
    e && (t(e.scrollTop <= 1), n(e.scrollHeight - e.scrollTop <= e.clientHeight + 1))
   }, [e]),
   h = l && !i,
   u = l && !r,
   m = "";
  return h && u ? m = "[mask-image:linear-gradient(to_bottom,transparent,white_var(--scroll-fade-size,48px),white_calc(100%_-_var(--scroll-fade-size,48px)),transparent)]" : h ? m = "[mask-image:linear-gradient(to_bottom,transparent,white_var(--scroll-fade-size,48px))]" : u && (m = "[mask-image:linear-gradient(to_top,transparent,white_var(--scroll-fade-size,48px))]"), {
   scrollRef: d,
   handleScroll: c,
   shadowClass: m
  }
 }])
}]);

//# sourceMappingURL=05f0r00te6xjw.js.map