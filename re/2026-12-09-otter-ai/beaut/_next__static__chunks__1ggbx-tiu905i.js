(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 3805, e => {
 "use strict";
 var t = e.i(923877);
 e.s(["f", () => t.f])
}, 76819, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(453484),
  i = e.i(197384),
  s = e.i(243438),
  n = e.i(592116);
 e.s(["f", 0, function(e) {
  let o = (0, n.r)("summary"),
   {
    dataTestId: l,
    isCollapsed: r,
    isEnabled: c,
    label: d,
    leftAddon: p,
    onToggle: m,
    rightContent: u,
    sectionName: h
   } = e,
   g = o(r ? "collapse.expand_section" : "collapse.collapse_section", {
    sectionName: h
   });
  return (0, t.jsxs)("div", {
   className: "flex items-center justify-between gap-3",
   children: [(0, t.jsxs)("div", {
    className: "flex items-center gap-2",
    children: [c ? (0, t.jsxs)("button", {
     "aria-expanded": !r,
     "aria-label": g,
     className: "flex items-center gap-1 bg-transparent border-0 cursor-pointer p-0 text-left",
     "data-testid": l,
     onClick: m,
     type: "button",
     children: [(0, t.jsx)(i.f, {
      caption: g,
      delayDuration: 0,
      ephemeral: !0,
      children: (0, t.jsx)("span", {
       className: "flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-default-hover",
       children: (0, t.jsx)(s.f, {
        className: (0, a.P)("h-4 w-4 transition-transform duration-200", r ? "rotate-90" : "rotate-180")
       })
      })
     }), d]
    }) : (0, t.jsx)("div", {
     className: "flex items-center",
     "data-testid": l,
     children: d
    }), p]
   }), u]
  })
 }])
}, 724715, 907834, e => {
 "use strict";
 var t = e.i(888009),
  a = e.i(205121),
  i = e.i(391021),
  s = e.i(838923),
  n = e.i(453484),
  o = e.i(557525),
  l = e.i(96932),
  r = e.i(182912),
  c = e.i(215435),
  d = e.i(824504),
  p = e.i(592116),
  m = e.i(146524),
  u = e.i(76819),
  h = e.i(190944),
  g = e.i(237322),
  x = e.i(968784);
 let f = (0, e.i(606214).g)(!1);
 var y = e.i(464740),
  _ = e.i(341331),
  v = e.i(310566),
  b = e.i(45994),
  j = e.i(156679),
  C = e.i(800097),
  w = e.i(519393),
  N = e.i(702790),
  k = e.i(469171),
  I = e.i(513704),
  D = e.i(651207),
  T = e.i(621077),
  P = e.i(316057),
  S = e.i(491969),
  A = e.i(489235),
  E = e.i(492005);

 function z(e) {
  let {
   actionItem: a,
   inMenu: i,
   pinned: s,
   className: o
  } = e, r = (0, p.r)("summary.action_items"), c = r("copy_action_item"), d = (0, m.useCallback)(() => {
   let e = a.assignee ? `@${a.assignee.name} - ${a.text}` : a.text;
   (0, A.default)(e), (0, P.w)(), (0, P.a)((0, t.jsx)(S.r, {
    description: r("toast_action_item_copied"),
    altText: r("toast_action_item_copied")
   }))
  }, [a, r]);
  return i ? null : (0, t.jsx)(E.f, {
   label: c,
   pinned: s,
   onClick: d,
   className: (0, n.P)(o, "w-8 h-8"),
   size: "md",
   children: (0, t.jsx)(l.f, {
    size: 24
   })
  })
 }
 var O = e.i(945632);

 function $(e) {
  let {
   onDelete: a,
   actionItem: i,
   inMenu: s,
   pinned: l,
   className: r
  } = e, c = (0, p.r)("summary.action_items"), d = (0, m.useCallback)(e => {
   a(e, i)
  }, [a, i]), u = c("delete");
  return s ? (0, t.jsx)(o.r, {
   "data-testid": "delete-action-items",
   appendStart: (0, t.jsx)(O.f, {}),
   onClick: d,
   children: u
  }) : (0, t.jsx)(E.f, {
   "data-testid": "delete-action-item",
   label: u,
   onClick: d,
   pinned: l,
   className: (0, n.P)(r, "w-8 h-8"),
   size: "md",
   children: (0, t.jsx)(O.f, {
    size: 24
   })
  })
 }
 var F = e.i(786016);

 function M({
  speech: e,
  short: a
 }) {
  let i = (0, p.r)("summary.action_items"),
   s = new Date(e?.speech_start_time * 1e3);
  return (0, t.jsxs)(t.Fragment, {
   children: [e?.speech_title || i("note_fallback"), " •", " ", (0, v.C)(s, {
    weekday: !0,
    currentDate: new Date
   }), !a && ` ${i("at_time",{time:(0,v.P)(s)})}`]
  })
 }
 var R = e.i(307694),
  U = e.i(248991),
  q = e.i(273289),
  K = e.i(555767),
  B = e.i(68342),
  G = e.i(506899);
 e.i(581603);
 var X = e.i(341023);

 function L(e) {
  let {
   actionItem: a,
   inMenu: i,
   users: s,
   onOpenChange: n,
   open: l,
   onAssigneeChange: r,
   pinned: c,
   readOnly: d = !1
  } = e, u = (0, p.r)("summary.action_items"), {
   assignee: h,
   assigner: g
  } = a, x = (0, m.useMemo)(() => s.find(e => e.id === h?.id) ?? null, [s, h?.id]), f = u("assigned_by", {
   assigner: g ? g.name : "otter"
  }), y = (0, t.jsx)(K.D, {
   children: (0, t.jsx)(X.f, {
    users: s,
    value: x,
    onChange: e => {
     r(e), n?.(!1)
    },
    labels: {
     searchPlaceholder: u("search_placeholder"),
     noUserFound: u("no_user_found"),
     noAssignee: u("no_assignee")
    },
    children: (0, t.jsx)("div", {
     className: "text-sm text-muted",
     role: "note",
     "aria-label": f,
     children: f
    })
   })
  });
  if (i) return (0, t.jsxs)(G.q, {
   onOpenChange: n,
   open: l,
   children: [(0, t.jsx)(G.i, {
    asChild: !0,
    children: (0, t.jsx)(K.E, {
     "data-testid": "reassign-user",
     appendStart: (0, t.jsx)(B.f, {}),
     children: u("reassign")
    })
   }), (0, t.jsx)(o.t, {
    children: (0, t.jsx)(G._, {
     asChild: !0,
     className: "z-[99]",
     children: y
    })
   })]
  });
  let _ = h ? u("assigned_to", {
    name: h.name
   }) : u("assign"),
   v = h ? (0, t.jsx)(q.E, {
    size: "xs",
    name: h.name,
    imageUrl: h.avatar_url,
    hideTooltip: !0
   }) : (0, t.jsx)(B.f, {});
  return d ? h ? (0, t.jsx)(E.f, {
   inert: !0,
   "data-testid": "readonly-assignee-chip",
   "data-mini-controls-collision-target": "action-item-assignee",
   pinned: !0,
   label: _,
   className: "cursor-default h-8 w-8 hover:bg-transparent active:bg-transparent focus:bg-transparent focus-visible:bg-transparent",
   "aria-label": _,
   children: v
  }) : null : (0, t.jsxs)(o.G, {
   onOpenChange: n,
   open: l,
   children: [(0, t.jsx)(o.X, {
    asChild: !0,
    children: (0, t.jsx)(E.f, {
     "data-testid": `assign-user-icon-${_}`,
     "data-mini-controls-collision-target": h ? "action-item-assignee" : void 0,
     pinned: c,
     label: _,
     "data-tutorial": "sample-speech-step-2",
     className: "hover:bg-secondary-hover h-8 w-8",
     children: v
    })
   }), (0, t.jsx)(o.t, {
    children: (0, t.jsx)(o.L, {
     className: "z-[99]",
     children: y
    })
   })]
  })
 }
 var W = e.i(928707),
  J = e.i(832531),
  Q = e.i(57993);

 function H(e) {
  let {
   actionItem: a,
   logCompiledEvent: i,
   inMenu: s,
   pinned: l,
   className: r
  } = e, d = (0, p.r)("summary.action_items"), m = a.speech_otid ?? a.speech?.speech_otid, {
   start_msec: u
  } = a, h = null != u ? `/u/${m}?view=transcript&t=${Math.floor(u/1e3)}s` : `/u/${m}?view=transcript`, g = d("view_in_transcript"), x = () => i((0, c.o4)({})), {
   data: f
  } = (0, J.f)((0, Q.h)());
  return f?.workspace.settings?.block_transcript_display ? null : s ? (0, t.jsx)(o.r, {
   appendStart: (0, t.jsx)(W.f, {}),
   asChild: !0,
   children: (0, t.jsx)(N.default, {
    "data-testid": "view-in-transcript",
    href: h,
    onClick: x,
    children: g
   })
  }) : (0, t.jsx)(E.f, {
   "data-testid": "view-in-transcript-action-item-button",
   label: g,
   pinned: l,
   asChild: !0,
   className: (0, n.P)(r, "w-8 h-8"),
   size: "md",
   children: (0, t.jsx)(N.default, {
    href: h,
    onClick: x,
    children: (0, t.jsx)(W.f, {
     size: 24
    })
   })
  })
 }
 e.i(217159);
 var V = e.i(237336);
 let Y = (0, m.forwardRef)((e, a) => {
  let {
   onCompletedChange: i,
   onAssigneeChange: s,
   onTextChange: l,
   onTextBlur: r,
   users: u,
   actionItem: h,
   className: g,
   dragOverlay: x,
   dragging: f,
   handleProps: P = {},
   onDelete: S,
   viewerCanEdit: A,
   viewerCanDelete: E,
   viewerCanAssign: O,
   viewerCanComplete: q,
   viewerCanOrder: K,
   canShowFeedback: B,
   compact: G,
   logCompiledEvent: X,
   showSampleSpeechTutorial: W,
   isPersonalActionItems: J,
   actionItemCategory: Q,
   showAgenticActions: Y,
   onSendToChat: Z,
   style: ee,
   ...et
  } = e, ea = (0, p.r)("summary.action_items"), {
   completed: ei,
   text: es
  } = h, {
   className: en,
   ...eo
  } = P, [el, er] = (0, m.useState)(!1), [ec, ed] = (0, m.useState)(!1), [ep, em] = (0, m.useState)(!1), eu = (0, d.y)(I.s), eh = (0, k.g)("ai_feedback", "treatment"), eg = (0, k.g)("agentic_actions_in_action_items", "treatment"), ex = (0, T.t)(Q), ef = !!Y && !!ex && !!Q && (0, T.y)(Q, eg, !!G), ey = (0, m.useRef)(null), e_ = (0, m.useCallback)(() => {
   ("email" === Q || "calendar" === Q) && X((0, c.g8)({
    AgenticActionType: Q,
    SummaryExperience: "legacySummary"
   }))
  }, [Q, X]);
  (0, D.f)({
   elementRef: ey,
   onImpression: ef ? e_ : void 0
  });
  let ev = (0, t.jsx)(b.f, {
    "data-testid": "action-item-drag-handle",
    variant: "ghost",
    "aria-label": ea("drag_handle"),
    className: (0, n.P)("opacity-0", "relative", "group-data-[drag-overlay]/action-item:opacity-100", "group-data-[focus-within]/action-item:opacity-100", "group-hover/action-item:opacity-100", "hover:opacity-100", "focus-visible:opacity-100", "active:opacity-100", "group-data-[text-input-focused]/action-item:opacity-0", "group-data-[text-input-focused]/action-item:group-hover/action-item:opacity-100", "-ml-6", "cursor-grab", "[&_svg]:opacity-50", "data-[drag-overlay]:opacity-100", "data-[drag-overlay]:cursor-grabbing", "-left-3 w-8 h-8", en),
    ...eo,
    children: (0, t.jsx)(C.f, {
     size: 32
    })
   }),
   eb = !!G,
   ej = !O && !!h.assignee,
   eC = !A && !E && !O && !q && !K,
   ew = [{
    disabled: !h.speech_otid && !h.speech || !h.start_msec,
    element: (0, t.jsx)(H, {
     actionItem: h,
     logCompiledEvent: X,
     inMenu: eb,
     pinned: W
    }, "view-in-transcript")
   }, {
    disabled: !O,
    element: (0, t.jsx)(L, {
     users: u,
     inMenu: eb,
     actionItem: h,
     onAssigneeChange: s,
     onOpenChange: e => {
      O && er(e)
     },
     open: el,
     pinned: W || !!h.assignee
    }, "assign")
   }, {
    disabled: !E,
    element: (0, t.jsx)($, {
     actionItem: h,
     onDelete: S,
     inMenu: eb,
     pinned: W
    }, "delete")
   }],
   eN = ew.filter(e => !e.disabled).length > 0 || eh && B,
   ek = [{
    disabled: !1,
    element: (0, t.jsx)(U.A, {
     displayID: h.uuid,
     displayType: "single_action_item",
     speech_otid: h.speech_otid ?? "",
     displayName: y.u.action_items
    }, "AI-feedback-thumbs-up")
   }, {
    disabled: !1,
    element: (0, t.jsx)(R.T, {
     displayID: h.uuid,
     displayType: "single_action_item",
     speech_otid: h.speech_otid ?? "",
     displayName: y.u.action_items
    }, "AI-feedback-thumbs-down")
   }],
   eI = (0, t.jsxs)(o.G, {
    onOpenChange: ed,
    open: ec,
    children: [(0, t.jsx)(o.X, {
     asChild: !0,
     children: (0, t.jsx)(b.f, {
      "data-testid": "action-items-more-actions",
      variant: "ghost",
      size: "sm",
      className: (0, n.P)("opacity-0", "relative", "group-data-[drag-overlay]/action-item:opacity-100", "group-data-[focus-within]/action-item:opacity-100", "group-hover/action-item:opacity-100", "hover:opacity-100", "focus-visible:opacity-100", "active:opacity-100", "group-data-[text-input-focused]/action-item:opacity-0", "group-data-[text-input-focused]/action-item:group-hover/action-item:opacity-100"),
      children: (0, t.jsx)(j.f, {
       size: 24
      })
     })
    }), (0, t.jsx)(o.t, {
     children: (0, t.jsxs)(o.L, {
      align: "end",
      className: "z-[99]",
      children: [(0, t.jsx)(o.P, {
       children: ew.filter(e => !e.disabled).map(e => e.element)
      }), eh && B && (0, t.jsxs)(t.Fragment, {
       children: [(0, t.jsx)(o.U, {}), (0, t.jsx)(o.P, {
        children: ek.map(e => e.element)
       })]
      })]
     })
    })]
   }),
   eD = !h.speech && (eh ? J : G);
  return (0, t.jsxs)("li", {
   ref: a,
   "aria-label": es,
   style: ee,
   className: (0, n.P)("list-none", "text-default", "font-averta", "text-base", "font-normal", "leading-6", "mb-2", "flex", "relative", "items-start", "group/action-item", f && "opacity-0", x && "", !G && "m-0 p-0.5 group rounded-md", !K && "pb-1", G && "pb-0", g),
   "data-focus-within": el || ec ? "" : void 0,
   "data-text-input-focused": ep ? "" : void 0,
   "data-drag-overlay": x ? "" : void 0,
   ...et,
   "data-value": ei ? "completed" : "not-completed",
   children: [K && ev, (0, t.jsxs)("div", {
    className: "flex flex-col gap-1 w-full",
    children: [(0, t.jsxs)("div", {
     className: "flex ",
     children: [(0, t.jsx)("div", {
      "data-testid": "action-item-checkbox-container",
      className: (0, n.P)("flex-shrink-0 flex-grow-0 mr-2", !G && "m-0 mr-2 -ml-2 pt-1", !K && "pl-2 pt-1"),
      children: (0, t.jsx)(V.f, {
       "data-testid": "action-item-checkbox",
       disabled: !q,
       variant: "outlined",
       checked: ei,
       onChange: q ? e => {
        i(e.target.checked)
       } : void 0
      })
     }), (0, t.jsx)("div", {
      "data-testid": "action-item-text-container",
      className: "flex-1 flex gap-2 justify-between relative min-w-0 self-center my-1",
      children: (0, t.jsxs)("div", {
       className: (0, n.P)("flex flex-auto flex-col min-w-0 relative", !G && h.assignee && "pr-10"),
       children: [(0, t.jsx)(F.f, {
        readOnly: !A,
        containerProps: {
         className: "flex-grow"
        },
        value: es,
        onChange: l,
        onBlur: e => {
         em(!1), r?.(e)
        },
        className: (0, n.P)(ei && "line-through"),
        onKeyDown: e => {
         e.stopPropagation()
        },
        onFocus: e => {
         A && "TEXTAREA" === e.target.tagName && (em(!0), X((0, c.mK)({})))
        }
       }), eD && (0, t.jsx)("div", {
        className: "text-subtle text-xs mt-1 truncate",
        children: (0, v.C)(new Date(1e3 * h.created_at), {
         weekday: !0,
         currentDate: new Date
        })
       }), h.speech && (0, t.jsx)("div", {
        className: "text-subtle text-xs mt-1 truncate",
        children: (0, t.jsx)(N.default, {
         onClick: () => {
          X((0, c.Nu)({}))
         },
         href: `/u/${h.speech.speech_otid}?view=summary`,
         className: "rounded-md hover:font-semibold hover:bg-default-hover",
         children: (0, t.jsx)(M, {
          short: !0,
          speech: h.speech
         })
        })
       }), !G && (0, t.jsxs)("div", {
        "data-testid": "action-item-inline-actions",
        className: (0, n.P)("action-item-icons", "flex flex-auto justify-end items-center gap-2", "absolute right-0 top-0 rounded-md", eC ? h.assignee || W ? "opacity-100 group-hover:bg-secondary hover:bg-secondary active:bg-secondary group-data-[focus-within]:bg-secondary has-[:focus-visible]:bg-secondary group-data-[text-input-focused]:bg-transparent" : "bg-secondary opacity-0 group-hover:opacity-100 hover:opacity-100 active:opacity-100 group-data-[focus-within]:opacity-100 group-data-[text-input-focused]:opacity-0" : ["has-[:focus-visible]:opacity-100", "group-data-[text-input-focused]:pointer-events-none", h.assignee || W ? "group-hover:bg-secondary hover:bg-secondary active:bg-secondary group-data-[focus-within]:bg-secondary has-[:focus-visible]:bg-secondary group-data-[text-input-focused]:bg-transparent" : "bg-secondary opacity-0 group-hover:opacity-100 hover:opacity-100 active:opacity-100 group-data-[focus-within]:opacity-100 group-data-[text-input-focused]:opacity-0"]),
        style: {
         maskImage: ep ? void 0 : "linear-gradient(to right, transparent, black 20%)"
        },
        children: [(0, t.jsx)("div", {
         className: "min-w-10"
        }), null != h.start_msec && (0, t.jsx)(H, {
         actionItem: h,
         logCompiledEvent: X,
         inMenu: !1,
         pinned: W,
         className: "hover:bg-secondary-hover"
        }, "view-in-transcript"), (0, t.jsx)(z, {
         actionItem: h,
         inMenu: !1,
         pinned: W,
         className: "hover:bg-secondary-hover"
        }, "copy"), E && (0, t.jsx)($, {
         actionItem: h,
         onDelete: S,
         inMenu: !1,
         pinned: W,
         className: "hover:bg-secondary-hover"
        }, "delete"), eh && B && h.speech_otid && (0, t.jsx)(U.T, {
         speech_otid: eu,
         displayID: h.uuid,
         displayType: "single_action_item",
         displayName: y.u.action_items,
         pinned: W
        }), eh && B && h.speech_otid && (0, t.jsx)(R.$, {
         speech_otid: eu,
         displayID: h.uuid,
         displayType: "single_action_item",
         displayName: y.u.action_items,
         pinned: W
        }), (O || ej) && (0, t.jsx)(L, {
         users: u,
         inMenu: !1,
         actionItem: h,
         onAssigneeChange: s,
         onOpenChange: e => {
          O && er(e)
         },
         open: el,
         pinned: W || !!h.assignee,
         readOnly: !O
        }, "assign")]
       })]
      })
     }), G && eN && (0, t.jsx)("div", {
      className: "mr-2 mt-1",
      children: eI
     })]
    }), ef && ex && (0, t.jsx)("div", {
     ref: ey,
     className: "pl-5",
     children: (0, t.jsx)(_.f, {
      shape: "pill",
      variant: "outlineNeutral",
      version: "legacy",
      iconStart: (0, t.jsx)(w.f, {}),
      "data-testid": "agentic-action-item-cta",
      onClick: () => {
       Q && (("email" === Q || "calendar" === Q) && X((0, c.lh)({
        AgenticActionType: Q,
        SummaryExperience: "legacySummary"
       })), Z?.(h, Q))
      },
      children: ea(ex)
     })
    })]
   })]
  })
 });
 Y.displayName = "ActionItem";
 var Z = e.i(197384),
  ee = e.i(954720);

 function et(e) {
  let {
   menuItems: a,
   showFeedback: i,
   speech_otid: s,
   blockType: n,
   displayName: l
  } = e, r = (0, p.r)("summary.action_items"), c = function(e) {
   let {
    blockType: t,
    speech_otid: a
   } = e, {
    data: i
   } = (0, J.f)((0, ee.f)({
    speechOtid: a,
    enabled: !!a
   }));
   return {
    displayID: (0, m.useMemo)(() => "title" === t ? a : String(i?.data?.applied_speech_template?.block_statuses.find(e => e.template_block.block_type === t)?.template_block.id ?? ""), [i, t, a])
   }
  }({
   speech_otid: s ?? "",
   blockType: n
  }), d = (0, I.m)({
   speech_otid: s ?? "",
   displayID: c.displayID,
   displayType: "speech_template_block",
   displayName: l
  }), u = a?.map((e, t) => {
   let a = e.props.id || `${c.displayID}-${t}`;
   return m.default.cloneElement(e, {
    key: a
   })
  });
  if (!a && !d.showAIFeedback) return null;
  let h = r("more_options");
  return (0, t.jsxs)(o.G, {
   modal: !1,
   children: [(0, t.jsx)(Z.f, {
    caption: h,
    delayDuration: 0,
    children: (0, t.jsx)(o.X, {
     asChild: !0,
     children: (0, t.jsxs)(b.f, {
      variant: "ghost",
      size: "md",
      id: "more-options",
      "aria-labelledby": "action-items more-options",
      "data-testid": "block-menu-more-options",
      children: [(0, t.jsx)(j.f, {
       size: 32
      }), (0, t.jsx)("span", {
       className: "sr-only",
       children: h
      })]
     })
    })
   }), (0, t.jsx)(o.t, {
    children: (0, t.jsxs)(o.L, {
     align: "end",
     alignOffset: -12,
     className: "min-w-[260px]",
     "data-testid": "block-menu-portal",
     children: [u, i && d.showAIFeedback && (0, t.jsxs)(t.Fragment, {
      children: [a && (0, t.jsx)(o.U, {}), (0, t.jsxs)(o.P, {
       children: [(0, t.jsx)(U.A, {
        displayID: d.displayID ?? "",
        speech_otid: s ?? "",
        displayType: "title" === n ? "title" : "speech_template_block",
        displayName: l
       }, `${d.displayID}-thumbs-up`), (0, t.jsx)(R.T, {
        displayID: d.displayID ?? "",
        speech_otid: s ?? "",
        displayType: "title" === n ? "title" : "speech_template_block",
        displayName: l
       }, `${d.displayID}-thumbs-down`)]
      })]
     })]
    })
   })]
  })
 }
 e.s(["f", 0, et], 907834);
 var ea = e.i(606095);
 let ei = e => {
   let a = (0, m.useRef)(null),
    {
     compact: i,
     logCompiledEvent: s,
     onAddActionItem: o,
     createAtTop: l
    } = e,
    [r, c] = (0, m.useState)(!1),
    d = (0, p.r)("summary.action_items"),
    u = (0, m.useCallback)(() => {
     c(!0), setTimeout(() => {
      if (!a.current) return;
      let e = a.current.querySelector("textarea");
      e && e.focus()
     }, 0)
    }, []),
    h = r && (0, t.jsx)(Y, {
     ref: a,
     compact: i,
     actionItem: {
      completed: !1,
      last_modified_at: Math.round(Date.now() / 1e3),
      created_at: Math.round(Date.now() / 1e3),
      start_msec: null,
      text: "",
      uuid: crypto.randomUUID()
     },
     users: [],
     onCompletedChange: () => {},
     onAssigneeChange: () => {},
     onTextBlur: () => {
      c(!1)
     },
     onTextChange: (e, t) => {
      c(!1), "" !== t && o({
       text: t
      })
     },
     onDelete: () => {},
     viewerCanAssign: !1,
     viewerCanComplete: !1,
     viewerCanDelete: !1,
     viewerCanEdit: !0,
     viewerCanOrder: !1,
     canShowFeedback: !1,
     logCompiledEvent: s,
     showSampleSpeechTutorial: !1
    });
   return r ? h : (0, t.jsx)("li", {
    className: "list-none relative flex flex-col mb-2 text-md",
    children: (0, t.jsx)("div", {
     className: (0, n.P)("flex", l ? "items-center max-h-9" : "items-end min-h-8", i && "pl-1.5"),
     children: (0, t.jsx)(_.f, {
      className: "flex flex-auto justify-start pl-[3px] max-h-[32px] text-muted",
      variant: "ghost",
      size: "md",
      iconStart: (0, t.jsx)(ea.f, {
       size: 24
      }),
      "aria-label": d("add_action_item"),
      onClick: u,
      "data-testid": "add-action-item-button",
      children: (0, t.jsx)("p", {
       className: "text-md font-regular pl-1",
       children: d("add_action_item")
      })
     })
    })
   })
  },
  es = e => {
   let {
    attributes: a,
    listeners: n,
    setNodeRef: o,
    setActivatorNodeRef: l,
    transform: r,
    transition: c,
    isDragging: d
   } = (0, i.s)({
    id: e.actionItem.uuid
   }), {
    isPersonalActionItems: p,
    actionItemCategorizations: m,
    actionItem: u,
    ...h
   } = e, g = m?.[u.uuid];
   return (0, t.jsx)(Y, {
    actionItem: u,
    actionItemCategory: g,
    isPersonalActionItems: p,
    ref: o,
    style: {
     transform: s.r.Translate.toString(r),
     transition: c
    },
    handleProps: {
     ref: l,
     ...a,
     ...n
    },
    dragging: d,
    ...h
   })
  };
 e.s(["f", 0, e => {
  let {
   isPersonalActionItems: s,
   compact: _ = !1,
   actionItems: v,
   onAddActionItem: b,
   onCompletedChange: j,
   onAssigneeChange: C,
   onTextChange: w,
   onOrderActionItems: N,
   onDelete: k,
   viewerCanCreate: I,
   viewerCanEdit: D,
   canShowFeedback: T,
   viewerCanOrder: P = D,
   createAtTop: S,
   users: A,
   createNotification: E,
   logCompiledEvent: z,
   speechOtid: O,
   collapseControl: $,
   actionItemCategorizations: F,
   showAgenticActions: M,
   onSendToChat: R
  } = e, U = (0, p.r)("summary.action_items"), q = (0, a.n)((0, a.J)(a.k), (0, a.J)(a.y, {
   coordinateGetter: i.j
  })), [K, B] = (0, m.useState)(null), G = (0, d.y)(x.I), X = (0, m.useMemo)(() => {
   if (K) {
    for (let e of v)
     if (e.uuid === K) return e
   }
   return null
  }, [K, v]), L = (0, m.useRef)(null), W = (0, m.useRef)(!1), J = (0, m.useRef)(v);
  v !== J.current && (J.current = v, W.current = !1);
  let [Q, H] = (0, m.useState)(v), V = W.current ? Q : v, Z = I && (0, t.jsx)(ei, {
   onAddActionItem: b,
   logCompiledEvent: z,
   compact: _,
   createAtTop: !!S
  }), ee = (0, d.y)(f), ea = v.length > 0, en = !G && $?.isEnabled === !0 && $.isCollapsed;
  return (0, t.jsxs)("div", {
   className: (0, n.P)("flex flex-col rounded-lg gap-2", ee && "border-2 border-primary-strong"),
   "data-testid": "action-items",
   children: [_ ? null : (0, t.jsx)(u.f, {
    dataTestId: "action-items-collapse-toggle",
    isCollapsed: en,
    isEnabled: $?.isEnabled ?? !1,
    label: (0, t.jsxs)("div", {
     className: "flex justify-between items-center p-0.5 gap-1.5",
     children: [(0, t.jsx)(r.f, {}), (0, t.jsx)("span", {
      className: "text-lg text-default font-semibold",
      id: "action-items",
      "data-testid": "action-items-title",
      children: U("title")
     })]
    }),
    onToggle: $?.toggle ?? (() => {}),
    rightContent: ea && O ? (0, t.jsx)(et, {
     showFeedback: T,
     speech_otid: O,
     blockType: y.Q.action_items,
     displayName: y.u.action_items,
     menuItems: [(0, t.jsx)(o.r, {
      id: "copy-all-action-items",
      "data-testid": "copy-all-action-items",
      appendStart: (0, t.jsx)(l.f, {}),
      onClick: async () => {
       await (0, g.f)((0, t.jsx)(h.f, {
        actionItems: v,
        title: U("title")
       })), E(U("toast_copied_to_clipboard")), z((0, c.F7)({}))
      },
      children: U("copy_all")
     }, "copy-all-action-items")]
    }) : void 0,
    sectionName: U("title")
   }), (_ || !en) && (0, t.jsxs)(a.H, {
    sensors: q,
    collisionDetection: a.P,
    accessibility: {
     announcements: {
      onDragOver: () => U("drag_action_item_start"),
      onDragMove: () => U("drag_move"),
      onDragStart: () => U("drag_action_item_start"),
      onDragEnd({
       over: e
      }) {
       let t;
       if (!e) return U("drag_action_item_end_fallback");
       let a = (t = e.id, v.findIndex(e => e.uuid === t) + 1);
       return U("drag_action_item_end", {
        position: `${a}`,
        total: `${v.length}`
       })
      },
      onDragCancel: () => U("drag_cancel")
     },
     screenReaderInstructions: {
      draggable: U("drag_instructions")
     }
    },
    onDragEnd: e => {
     let {
      active: t,
      over: a
     } = e;
     if (B(null), a && t.id !== a.id) {
      N(t.id, a.id);
      let e = v.findIndex(e => e.uuid === t.id),
       i = v.findIndex(e => e.uuid === a.id),
       s = [...v],
       [n] = s.splice(e, 1);
      s.splice(i, 0, n), H(s), W.current = !0
     }
    },
    onDragStart: e => {
     let {
      active: t
     } = e;
     B(t.id)
    },
    onDragCancel: () => {
     B(null)
    },
    children: [(0, t.jsxs)(i.V, {
     items: V.map(({
      uuid: e
     }) => e),
     strategy: i.W,
     disabled: !D,
     children: [(0, t.jsx)("span", {
      id: "sr-action-items-sort-instructions",
      className: "sr-only",
      "aria-hidden": !0,
      children: U("sortable_list")
     }), (0, t.jsxs)("ul", {
      "aria-describedby": "sr-action-items-sort-instructions",
      "data-testid": "action-items-list",
      className: (0, n.P)("list-none", !_ && "pl-8"),
      children: [S && Z, V.map((e, a) => (0, t.jsx)(es, {
       isPersonalActionItems: s,
       compact: _,
       users: A,
       actionItem: e,
       actionItemCategorizations: F,
       showAgenticActions: M,
       onSendToChat: R,
       onCompletedChange: t => j(e, t),
       onAssigneeChange: t => {
        C(e, t)
       },
       onTextChange: (t, a) => {
        "" === (a = a.trim()) ? k(t, e): w(e, a), "keydown" === t.type && "Enter" === t.key && L.current?.focus()
       },
       onDelete: t => k(t, e),
       viewerCanAssign: D,
       viewerCanComplete: D,
       viewerCanDelete: D,
       viewerCanEdit: D,
       viewerCanOrder: P,
       canShowFeedback: T,
       logCompiledEvent: z,
       showSampleSpeechTutorial: 0 === a && G
      }, e.uuid)), !S && Z]
     })]
    }), (0, t.jsx)(a.N, {
     children: X ? (0, t.jsx)(Y, {
      compact: _,
      actionItem: X,
      users: [],
      onCompletedChange: () => {},
      onAssigneeChange: () => {},
      onTextChange: () => {},
      dragOverlay: !0,
      handleProps: {
       "data-active": !0
      },
      onDelete: () => {},
      viewerCanAssign: D,
      viewerCanComplete: D,
      viewerCanDelete: D,
      viewerCanEdit: D,
      viewerCanOrder: D,
      canShowFeedback: T,
      logCompiledEvent: z,
      showSampleSpeechTutorial: !1
     }) : null
    })]
   })]
  })
 }], 724715)
}, 809353, 763536, e => {
 "use strict";
 var t = e.i(472293);
 let a = ["personal-action-items"];
 e.s(["I", 0, function({
  isAiFeaturesEnabled: e = !1,
  mapper: i,
  select: s
 } = {}) {
  let n = i ?? (e => e);
  return {
   queryKey: a,
   queryFn: async ({
    pageParam: a
   }) => {
    let i = await (0, t.Wb)({
     query: {
      page_number: a,
      include_completed: !0,
      include_llm_generated: e
     },
     throwOnError: !0
    });
    return {
     completed_action_items: (i.data.completed_action_items ?? []).map(n),
     uncompleted_action_items: i.data.uncompleted_action_items.map(n),
     page_number: i.data.page_number,
     page_size: i.data.page_size,
     total_pages: i.data.total_pages,
     completed_total_count: i.data.completed_total_count ?? 0,
     uncompleted_total_count: i.data.uncompleted_total_count
    }
   },
   initialPageParam: 1,
   getNextPageParam: e => {
    if (!(e.page_number >= e.total_pages)) return e.page_number + 1
   },
   select: s,
   refetchOnWindowFocus: !1
  }
 }, "Q", 0, a], 809353), e.s(["f", 0, function(e) {
  return void 0 === e ? {} : null === e ? {
   clear_assignee: !0
  } : {
   assignee_id: e
  }
 }], 763536)
}]);

//# sourceMappingURL=2vufo3sztoinw.js.map