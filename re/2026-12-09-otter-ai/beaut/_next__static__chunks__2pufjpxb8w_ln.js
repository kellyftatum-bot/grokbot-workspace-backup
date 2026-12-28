(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 761314, e => {
 "use strict";
 var t = e.i(222496);
 e.s(["f", 0, function(e, s) {
  let a = (0, t.f)(e),
   i = (0, t.f)(s);
  return a.getFullYear() === i.getFullYear()
 }])
}, 275922, 279967, 58591, 175772, e => {
 "use strict";
 let t = (0, e.i(606214).g)(null);
 e.s(["f", 0, t], 275922);
 var s = e.i(888009),
  a = e.i(146524),
  i = e.i(144003),
  r = a.forwardRef((e, t) => {
   let {
    ratio: a = 1,
    style: r,
    ...n
   } = e;
   return (0, s.jsx)("div", {
    style: {
     position: "relative",
     width: "100%",
     paddingBottom: `${100/a}%`
    },
    "data-radix-aspect-ratio-wrapper": "",
    children: (0, s.jsx)(i.f.div, {
     ...n,
     ref: t,
     style: {
      ...r,
      position: "absolute",
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
     }
    })
   })
  });
 r.displayName = "AspectRatio";
 var n = e.i(34555);
 let l = (0, a.forwardRef)(({
  ratio: e = 16 / 9,
  imageUrl: t,
  alt: a = "Image Text",
  "data-testid": i = "thumbnail",
  className: l,
  children: o,
  ...c
 }, d) => (0, s.jsx)(r, {
  ratio: e,
  asChild: !0,
  children: (0, s.jsxs)("div", {
   "data-testid": i,
   ref: d,
   ...c,
   children: [(0, s.jsx)("img", {
    src: t,
    "data-testid": i,
    alt: a,
    className: (0, n.P)("object-cover w-full h-full rounded-md focus:outline-palette-blue-500", l)
   }), o]
  })
 }));
 e.s(["f", 0, l], 279967);
 var o = e.i(206877);
 e.s(["f", 0, e => {
  let {
   children: t,
   maxLines: i = 4
  } = e, r = (0, a.useRef)(null), [n, l] = (0, a.useState)({
   height: "0px"
  }), [c, d] = (0, a.useState)({
   transform: "translateY(0px)"
  }), h = (0, a.useCallback)(() => {
   if (!r.current) return;
   let e = (e => {
     let t = e.getClientRects(),
      s = [];
     for (let e = 0; e < t.length; e++) t[e - 1] ? t[e - 1].y !== t[e].y ? s.push([t[e].top, t[e].bottom]) : s[s.length - 1][1] = Math.max(s[s.length - 1][1], t[e].bottom) : s.push([t[e].top, t[e].bottom]);
     return s
    })(r.current),
    t = e[Math.max(0, e.length - i)],
    s = e[e.length - 1],
    a = `${Math.ceil(s[1]-t[0])+3}px`,
    n = Math.ceil(e[0][0] - t[0]),
    o = `translateY(${n}px)`;
   l(e => e.height !== a ? {
    ...e,
    height: a
   } : e), d(e => e.transform !== o ? {
    ...e,
    transform: o
   } : e)
  }, [i]), {
   ref: p
  } = (0, o.f)({
   onResize: h
  });
  return (0, a.useEffect)(h, [h]), (0, s.jsx)("div", {
   style: n,
   className: "overflow-hidden relative h-fit",
   children: (0, s.jsx)("div", {
    ref: p,
    style: c,
    className: "transition-transform",
    children: (0, s.jsx)("span", {
     ref: r,
     children: t
    })
   })
  })
 }], 58591);
 var c = e.i(592116),
  d = e.i(367919),
  h = e.i(418817),
  p = e.i(238523),
  x = e.i(876126),
  u = e.i(164098);
 e.s(["f", 0, function(e) {
  let {
   speech: t
  } = (0, h.f)(e.otid, {
   isDisabled: !(0, p.r)(e),
   announcePresence: !1
  }), {
   speakersList: s
  } = (0, d.f)(e.otid), a = (0, c.r)("conversation.transcript"), i = t?.transcripts ?? e.transcripts ?? [], r = [...t?.speakers ?? e.speakers ?? [], ...s ?? []], n = (0, x.f)(t ?? e), {
   latestSpeaker: l,
   latestSpeakerChunk: o,
   latestCaption: m
  } = (0, u.x)(i, r, n, e => a("speaker", {
   speaker_model_label: e
  })), f = o[o.length - 1]?.speaker_id;
  return {
   avatarUrl: null == f ? null : r.find(e => e.id === f)?.url ?? null,
   latestCaption: m,
   latestSpeaker: l,
   latestSpeakerChunk: o,
   wordSeparator: n
  }
 }], 175772)
}, 652547, 762667, e => {
 "use strict";
 var t = e.i(888009),
  s = e.i(341331),
  a = e.i(869932),
  i = e.i(453484),
  r = e.i(557525),
  n = e.i(186209),
  l = e.i(795170),
  o = e.i(824504),
  c = e.i(146524),
  d = e.i(516772),
  h = e.i(275922),
  p = e.i(677659);
 let x = "var(--color-surface-default, #FFFFFF)",
  u = `linear-gradient(color-mix(in srgb, ${x} 100%, transparent) 0%, color-mix(in srgb, ${x} 98%, transparent) 4.7%, color-mix(in srgb, ${x} 96%, transparent) 8.9%, color-mix(in srgb, ${x} 93%, transparent) 12.8%, color-mix(in srgb, ${x} 90%, transparent) 16.56%, color-mix(in srgb, ${x} 86%, transparent) 20.37%, color-mix(in srgb, ${x} 82%, transparent) 24.4%, color-mix(in srgb, ${x} 77%, transparent) 28.83%, color-mix(in srgb, ${x} 71%, transparent) 33.84%, color-mix(in srgb, ${x} 65%, transparent) 39.6%, color-mix(in srgb, ${x} 57%, transparent) 46.3%, color-mix(in srgb, ${x} 48%, transparent) 54.1%, color-mix(in srgb, ${x} 38%, transparent) 63.2%, color-mix(in srgb, ${x} 27%, transparent) 73.76%, color-mix(in srgb, ${x} 14%, transparent) 85.97%, color-mix(in srgb, ${x} 0%, transparent) 100%)`;

 function m({
  dateString: e,
  displayDate: x,
  showCheckbox: f = !1
 }) {
  let [g, v] = (0, c.useState)(x), j = new Date, {
   screen: b
  } = (0, d.f)(), w = (0, o.F)(h.f);
  return (0, t.jsx)("div", {
   className: "sticky top-0 z-[3] pointer-events-none",
   children: (0, t.jsxs)("div", {
    className: "flex justify-center items-center bg-default h-14",
    children: [(0, t.jsx)("div", {
     className: (0, i.P)("flex items-center justify-start w-full mx-auto pointer-events-auto", f ? "max-w-[752px] pl-10" : "max-w-[712px]"),
     children: (0, t.jsxs)(r.G, {
      onOpenChange: e => {
       e && ((0, p.P)({
        screen: b
       }), v(x))
      },
      children: [(0, t.jsx)(r.X, {
       asChild: !0,
       children: (0, t.jsx)(s.f, {
        iconEnd: (0, t.jsx)(n.f, {}),
        variant: "ghost",
        size: "md",
        "data-testid": "section-header-calendar-dropdown",
        children: e
       })
      }), (0, t.jsx)(r.t, {
       children: (0, t.jsx)(r.L, {
        align: "start",
        className: "z-[1000]",
        children: (0, t.jsx)(a.f, {
         "data-testid": "section-header-calendar",
         value: g,
         onChange: function(e) {
          (0, p.V)({
           screen: b
          }), w(e)
         },
         defaultMonth: g,
         isDateDisabled: e => (0, l.f)(e, j)
        })
       })
      })]
     })
    }), (0, t.jsx)("div", {
     className: "absolute left-0 right-0 h-4 pointer-events-none transition-opacity duration-200",
     style: {
      top: "100%",
      background: u
     },
     "aria-hidden": "true"
    })]
   })
  })
 }
 e.s(["W", 0, m, "f", 0, u], 762667), e.s(["f", 0, function({
  message: e,
  dateString: s
 }) {
  return (0, t.jsxs)("div", {
   className: "empty-state",
   children: [(0, t.jsx)(m, {
    dateString: s,
    displayDate: new Date,
    isFirstGroup: !0
   }), (0, t.jsx)("div", {
    className: "pt-4 w-full flex justify-center items-center",
    children: (0, t.jsx)("p", {
     className: "text-sm text-gray-500",
     children: e
    })
   })]
  })
 }], 652547)
}, 683641, 122555, 722099, 136502, 43014, e => {
 "use strict";
 var t = e.i(888009),
  s = e.i(45994),
  a = e.i(197384),
  i = e.i(32973),
  r = e.i(793696),
  n = e.i(736439),
  l = e.i(182912),
  o = e.i(215435),
  c = e.i(146524),
  d = e.i(25483),
  h = e.i(677659);
 let p = ["highlights", "comments", "screenshots"],
  x = {
   highlights: o.EF.highlights,
   comments: o.EF.comments,
   "action-items": o.EF.actionItems,
   screenshots: o.EF.screenshot
  },
  u = [{
   tab: "highlights",
   icon: r.f,
   getCount: e => e.speech_metadata?.highlights || 0,
   tooltip: "Highlights"
  }, {
   tab: "comments",
   icon: i.f,
   getCount: e => e.speech_metadata?.comments || 0,
   tooltip: "Comments"
  }, {
   tab: "action-items",
   icon: l.f,
   getCount: e => e.action_item_count || 0,
   tooltip: "Action Items"
  }, {
   tab: "screenshots",
   icon: n.f,
   getCount: e => e.images?.length ?? 0,
   tooltip: "Screenshots"
  }];
 e.s(["f", 0, function({
  onFacetClick: e,
  speech: i,
  screen: r
 }) {
  let n = (0, d.o)(i),
   l = (0, c.useCallback)((t, s) => {
    t.stopPropagation(), (0, h.g)(i, x[s], r), e(t, {
     tab: s
    })
   }, [i, r, e]);
  return (0, t.jsx)("div", {
   className: "flex flex-row gap-1",
   children: u.map(e => {
    let r = e.getCount(i);
    return 0 === r || n && p.includes(e.tab) ? null : (0, t.jsx)(a.f, {
     "data-testid": `facet-tooltip-${e.tab}`,
     caption: e.tooltip,
     children: (0, t.jsxs)(s.f, {
      variant: "ghost",
      className: "text-subtle dark:text-muted bg-alpha-5 hover:bg-alpha-10 rounded-lg w-[49px] h-[28px]",
      onClick: t => l(t, e.tab),
      onAuxClick: t => l(t, e.tab),
      "data-testid": `facet-button-${e.tab}`,
      children: [(0, t.jsx)(e.icon, {
       size: 20
      }), " ", r]
     })
    }, e.tooltip)
   })
  })
 }], 683641);
 var m = e.i(557525),
  f = e.i(156679),
  g = e.i(824504),
  v = e.i(151244),
  j = e.i(449009),
  b = e.i(527733),
  w = e.i(165123);
 e.s(["f", 0, function({
  speech: i,
  isHovered: r,
  isSelected: n,
  source: l = "all",
  screen: o
 }) {
  let [d, p] = (0, c.useState)(!1), x = (0, g.y)(v.h), u = (0, g.y)(v.D), N = (0, b.f)(), {
   handleExport: y,
   handleMove: k,
   handleDelete: C,
   permissions: _
  } = (0, j.M)({
   conversations: [i],
   source: l,
   onActionComplete: () => p(!1)
  }), S = (0, c.useCallback)(async () => {
   await (0, w.G)(async ({
    done: s
   }) => {
    let {
     ShareDialog: a
    } = await e.A(545881);
    return (0, t.jsx)(a, {
     otid: i.otid,
     done: s
    })
   })
  }, [i.otid]), F = (0, c.useCallback)(e => {
   e && (0, h.i)({
    screen: o
   }), p(e)
  }, [o]), $ = !N && i.permissions?.share;
  return (() => {
   if (x) {
    if (u.length > 1) return !1;
    if (1 === u.length) return n
   }
   return r
  })() || d ? (0, t.jsxs)(m.G, {
   open: d,
   onOpenChange: F,
   children: [(0, t.jsx)(m.X, {
    asChild: !0,
    children: (0, t.jsx)("div", {
     onClick: e => {
      e.stopPropagation(), e.preventDefault()
     },
     children: (0, t.jsx)(a.f, {
      caption: "More options",
      children: (0, t.jsx)(s.f, {
       type: "button",
       size: "md",
       variant: "ghost",
       shape: "circle",
       "aria-label": "More options",
       className: "hover:bg-[#00000008]",
       "data-testid": "home-card-more-options",
       children: (0, t.jsx)(f.f, {
        size: 24
       })
      })
     })
    })
   }), (0, t.jsx)(m.t, {
    children: (0, t.jsxs)(m.L, {
     align: "end",
     sideOffset: 8,
     className: "z-[99] min-w-[180px]",
     onClick: e => {
      e.stopPropagation()
     },
     children: [$ && (0, t.jsx)(m.r, {
      onClick: e => {
       e.stopPropagation(), S()
      },
      className: "cursor-pointer",
      "data-testid": "home-card-share",
      children: "Share"
     }), (0, t.jsx)(m.r, {
      onClick: e => {
       e.stopPropagation(), y()
      },
      disabled: !_.canExport,
      className: "cursor-pointer",
      "data-testid": "home-card-export",
      children: "Export"
     }), _.showMove && (0, t.jsx)(m.r, {
      onClick: e => {
       e.stopPropagation(), k()
      },
      disabled: !_.canMove,
      className: "cursor-pointer",
      "data-testid": "home-card-move-to-folder",
      children: "Move to folder"
     }), _.showDelete && (0, t.jsx)(m.r, {
      onClick: e => {
       e.stopPropagation(), C()
      },
      disabled: !_.canDelete,
      className: "cursor-pointer text-negative",
      "data-testid": "home-card-delete",
      children: "Delete"
     })]
    })
   })]
  }) : null
 }], 122555);
 var N = e.i(34555),
  y = e.i(279967);
 let k = (0, c.forwardRef)(({
   imageUrls: e,
   ratio: s = 16 / 9,
   slideWidth: a = "w-64",
   snap: i = !1,
   className: r,
   "data-testid": n = "scrollable-carousel",
   ...l
  }, o) => (0, t.jsx)("div", {
   ref: o,
   ...l,
   "data-testid": n,
   className: (0, N.P)("overflow-x-auto flex space-x-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]", i && "snap-x snap-mandatory", r),
   children: e.map(e => (0, t.jsx)("div", {
    className: (0, N.P)("flex-shrink-0 overflow-hidden", a, i && "snap-start"),
    children: (0, t.jsx)(y.f, {
     imageUrl: e,
     ratio: s,
     alt: e,
     className: "rounded-md"
    })
   }, e))
  })),
  C = (0, N.F)({
   base: ["flex", "items-center", "justify-center", "text-surface-default", "bg-inverse", "!opacity-65", "!hover:opacity-75", "!hover:bg-inverse", "hover:text-default"],
   variants: {
    shape: {
     square: "rounded-none px-1",
     circle: "px-0.5 rounded-full"
    }
   },
   defaultVariants: {
    shape: "square"
   }
  }),
  _ = (0, c.forwardRef)(({
   onClick: e,
   ariaLabel: i,
   children: r,
   shape: n = "square",
   className: l,
   caption: o
  }, c) => (o && (0, t.jsx)(a.f, {
   caption: o,
   side: "bottom",
   children: (0, t.jsx)(s.f, {
    ref: c,
    onClick: e,
    "aria-label": i,
    variant: "ghost",
    shape: n,
    size: "sm",
    className: (0, N.P)(C({
     shape: n
    }), l),
    children: r
   })
  }), (0, t.jsx)(s.f, {
   ref: c,
   onClick: e,
   "aria-label": i,
   variant: "ghost",
   shape: n,
   size: "sm",
   className: (0, N.P)(C({
    shape: n
   }), l),
   children: r
  })));
 var S = e.i(762062),
  F = e.i(101983),
  $ = e.i(730351),
  P = e.i(427907),
  z = e.i(592116),
  D = e.i(605298);

 function E({
  speechOtid: e,
  onClick: s,
  onAuxClick: a
 }) {
  let i = (0, z.r)("conversation.transcript.image"),
   r = (0, D.f)(e);
  return r ? (0, t.jsx)("div", {
   className: "h-[150px] w-[235px] cursor-pointer rounded-md",
   onClick: s,
   onAuxClick: a,
   onKeyDown: e => {
    ("Enter" === e.key || " " === e.key) && (e.preventDefault(), s?.(e))
   },
   role: "button",
   tabIndex: 0,
   "aria-label": i("live_screenshot.view_live_screenshot"),
   children: (0, t.jsx)(y.f, {
    imageUrl: r.url,
    alt: i("live_screenshot.live_shared_screen_alt"),
    ratio: 235 / 150,
    className: "rounded-md"
   })
  }) : null
 }
 e.s(["f", 0, function({
  speech: e,
  isLive: s,
  onScreenshotClick: a,
  isRow: i = !0,
  screen: r
 }) {
  let [n, l] = (0, c.useState)(0), d = e.images.length, p = (0, c.useCallback)(t => {
   t.stopPropagation(), (0, h.g)(e, o.EF.nextImage, r), l(e => (e + 1) % d)
  }, [e, r, d]), x = (0, c.useCallback)(t => {
   t.stopPropagation(), (0, h.g)(e, o.EF.previousImage, r), l(e => (e - 1 + d) % d)
  }, [e, r, d]), u = (0, c.useCallback)(t => {
   t.stopPropagation(), (0, h.g)(e, o.EF.screenshot, r), a(t, {
    t: (0, $.f)(Number(e.images[n]?.offset ?? 0))
   })
  }, [e, r, a, n]);
  return s ? (0, t.jsx)(E, {
   speechOtid: e.otid,
   onClick: u,
   onAuxClick: u
  }) : 0 === d ? null : i ? (0, t.jsx)("div", {
   className: "group h-[150px] w-[235px] rounded-md",
   onClick: u,
   onAuxClick: u,
   onKeyDown: u,
   children: (0, t.jsx)(y.f, {
    imageUrl: (0, P.$)(e.images[n].image_url),
    alt: "Shared screen snapshot",
    ratio: 235 / 150,
    className: "rounded-md",
    children: d > 1 && (0, t.jsxs)(t.Fragment, {
     children: [(0, t.jsxs)("div", {
      className: "pointer-events-none absolute top-2 right-2 flex flex-row gap-2 opacity-0 scale-95 transition-[opacity,transform] duration-150 ease-out group-hover:pointer-events-auto group-hover:opacity-100 group-hover:scale-100",
      children: [(0, t.jsx)(_, {
       onClick: x,
       ariaLabel: "Previous",
       shape: "circle",
       className: "bg-palette-gray-900 !opacity-70 transition-colors hover:!bg-palette-gray-800 hover:!opacity-70",
       children: (0, t.jsx)(S.f, {
        className: "text-palette-gray-0",
        size: 24
       })
      }), (0, t.jsx)(_, {
       onClick: p,
       ariaLabel: "Next",
       shape: "circle",
       className: "bg-palette-gray-900 !opacity-70 transition-colors hover:!bg-palette-gray-800 hover:!opacity-70",
       children: (0, t.jsx)(F.f, {
        className: "text-palette-gray-0",
        size: 24
       })
      })]
     }), (0, t.jsxs)("div", {
      className: "pointer-events-none absolute bottom-2 right-2 rounded-sm bg-palette-gray-900 px-1 py-0.5 text-xs text-palette-gray-0 opacity-0 scale-95 transition-[opacity,transform] duration-150 ease-out group-hover:pointer-events-auto group-hover:opacity-70 group-hover:scale-100",
      children: [n + 1, "/", d]
     })]
    })
   })
  }) : (0, t.jsx)(k, {
   imageUrls: e.images.map(e => (0, P.$)(e.image_url)),
   ratio: 235 / 150,
   snap: !0,
   slideWidth: "w-[235px]",
   className: "h-[150px] rounded-md",
   onClick: u,
   onAuxClick: u
  })
 }], 722099);
 var M = e.i(144499);
 e.s(["f", 0, function({
  summary: e
 }) {
  let [s, a] = (0, c.useState)(!1), [i, r] = (0, c.useState)(0), n = (0, c.useRef)(null);
  return ((0, c.useLayoutEffect)(() => {
   let e = n.current;
   if (!e) return;
   let t = () => r(e.offsetHeight);
   t();
   let s = new ResizeObserver(t);
   return s.observe(e), () => s.disconnect()
  }, [e]), e) ? (0, t.jsxs)("div", {
   className: "flex flex-col gap-1 support-hebrew-arabic",
   children: [(0, t.jsx)(M.f.div, {
    className: "text-sm overflow-hidden",
    initial: !1,
    animate: {
     maxHeight: s ? i : 80
    },
    transition: {
     duration: .2,
     ease: [.37, 1.04, .68, .98]
    },
    children: (0, t.jsx)("div", {
     ref: n,
     children: e
    })
   }), i > 80 && (0, t.jsx)("div", {
    className: "text-sm text-palette-gray-800 dark:text-muted cursor-pointer hover:text-default dark:hover:text-default",
    onClick: e => {
     e.stopPropagation(), a(e => !e)
    },
    onKeyDown: () => {},
    children: s ? "Show less" : "Show more"
   })]
  }) : null
 }], 136502);
 var I = e.i(899824),
  R = e.i(441597),
  A = e.i(309952),
  U = e.i(651207),
  T = e.i(932750);

 function L(e) {
  return String(Math.floor(e.start_offset / 16 / 1e3))
 }

 function O({
  outline: e,
  onClick: s
 }) {
  return (0, t.jsxs)("div", {
   className: "flex flex-row max-w-full gap-1 px-1 text-sm cursor-pointer rounded-sm hover:bg-[#00000005] before:content-['•']",
   onClick: s,
   onAuxClick: s,
   onKeyDown: () => {},
   children: [(0, t.jsx)("span", {
    className: "truncate",
    children: e.text
   }), (0, t.jsx)("span", {
    className: "text-palette-gray-800",
    children: (0, A.f)(e.start_offset / 16 / 1e3)
   })]
  })
 }
 e.s(["f", 0, function({
  speech: e,
  screen: s
 }) {
  let {
   handleLink: a
  } = (0, T.f)({
   speechOtid: e.otid
  }), i = (0, c.useCallback)((t, i) => {
   t.stopPropagation(), (0, h.g)(e, o.EF.summaryItem, s), a(t, {
    t: i,
    view: "transcript"
   })
  }, [e, s, a]), [r, n] = (0, c.useState)(!1), l = e.speech_outline || [], d = (0, c.useRef)(null);
  (0, U.f)({
   elementRef: d,
   onImpression: () => {
    (0, I.z)((0, o.q9)({
     speechOTID: e.otid,
     NumOutlineChapters: l.length
    }))
   }
  });
  let p = l.slice(0, 3),
   x = l.slice(3);
  return (0, t.jsxs)("div", {
   className: "flex flex-col gap-2 max-w-[90%] support-hebrew-arabic",
   children: [(0, t.jsxs)("div", {
    ref: d,
    "data-testid": "conversation-outline",
    className: "flex flex-col items-start gap-1 text-sm",
    children: [p.map(e => (0, t.jsx)(O, {
     outline: e,
     onClick: t => i(t, L(e))
    }, e.id)), (0, t.jsx)(R.f, {
     children: r && x.length > 0 && (0, t.jsx)(M.f.div, {
      className: "flex flex-col gap-1 overflow-hidden",
      initial: {
       height: 0,
       opacity: 0
      },
      animate: {
       height: "auto",
       opacity: 1
      },
      exit: {
       height: 0,
       opacity: 0
      },
      transition: {
       duration: .2,
       ease: [.37, 1.04, .68, .98]
      },
      children: x.map(e => (0, t.jsx)(O, {
       outline: e,
       onClick: t => i(t, L(e))
      }, e.id))
     })
    })]
   }), x.length > 0 && (0, t.jsx)("div", {
    className: "text-sm text-palette-gray-800 dark:text-muted cursor-pointer hover:text-default dark:hover:text-default",
    onClick: t => {
     t.stopPropagation(), (0, h.g)(e, o.EF.showMoreLessSummary, s), n(e => !e)
    },
    onKeyDown: () => {},
    children: r ? "Show less" : "Show more"
   })]
  })
 }], 43014)
}, 3383, 46187, 288566, e => {
 "use strict";
 var t = e.i(888009),
  s = e.i(453484),
  a = e.i(652547),
  i = e.i(762667),
  r = e.i(273289),
  n = e.i(105039),
  l = e.i(181564),
  o = e.i(638513),
  c = e.i(215435),
  d = e.i(832531),
  h = e.i(824504),
  p = e.i(592116),
  x = e.i(146524),
  u = e.i(206877),
  m = e.i(469171),
  f = e.i(617971),
  g = e.i(151244),
  v = e.i(449009),
  j = e.i(125432),
  b = e.i(534992),
  w = e.i(165713),
  N = e.i(362589),
  y = e.i(651207),
  k = e.i(44565),
  C = e.i(25483),
  _ = e.i(677659),
  S = e.i(683641),
  F = e.i(122555),
  $ = e.i(722099),
  P = e.i(136502),
  z = e.i(43014),
  D = e.i(491939),
  E = e.i(911662),
  M = e.i(761314);
 e.i(457166);
 var I = e.i(516779),
  R = e.i(965296),
  A = e.i(238523),
  U = e.i(319524);

 function T({
  speech: e,
  showFullDate: s
 }) {
  let [a, i] = (0, x.useState)("");
  (0, x.useEffect)(() => {
   if (!(0, A.r)(e)) return void i((0, U.U)(e.duration || 0));
   let t = setInterval(() => {
    let t = Math.floor(Date.now() / R.d),
     s = e.start_time;
    s && i((0, U.U)(t - s))
   }, R.d);
   return () => clearInterval(t)
  }, [e]);
  let r = "number" == typeof e.start_time && 0 !== e.start_time ? (0, E.f)(e.start_time) : "number" == typeof e.created_at && 0 !== e.created_at ? (0, E.f)(e.created_at) : new Date(0),
   n = new Date,
   l = (0, M.f)(r, n) ? "EEE, MMM d" : "EEE, MMM d, yyyy",
   o = (0, I.f)(r, l),
   c = (0, I.f)((0, D.f)((0, E.f)(e.start_time), 0), "h:mm a"),
   d = e.owner?.name,
   h = e.first_shared_group_name,
   p = [s && o, c, (e.duration || 0) > 0 && a, d, h].filter(Boolean).join(" • ");
  return (0, t.jsx)("div", {
   "data-testid": "subtitle-text",
   className: "text-xs text-muted truncate !leading-[20px]",
   children: p
  })
 }
 var L = e.i(702790),
  O = e.i(932750);

 function K({
  speech: e
 }) {
  let {
   title: s = "Note"
  } = e, {
   makeHref: a,
   openExistingDesktopTabOrPush: i
  } = (0, O.f)({
   speechOtid: e.otid
  }), {
   enabled: r
  } = (0, j.f)(), n = a((0, f.f)(e, {
   notesMvpEnabled: r
  }));
  return (0, t.jsx)("div", {
   className: "flex flex-row items-center gap-2",
   children: (0, t.jsx)(L.default, {
    "data-testid": "conversation-title-link",
    href: n,
    className: "font-regular truncate text-xl",
    onNavigate: e => {
     e.preventDefault(), i(n)
    },
    children: s || "Note"
   })
  })
 }
 var G = e.i(577962),
  B = e.i(58591),
  H = e.i(175772);

 function q({
  speech: e
 }) {
  let {
   latestSpeaker: s,
   latestSpeakerChunk: a,
   wordSeparator: i
  } = (0, H.f)(e);
  (0, G.f)(e.otid);
  let n = (0, p.r)("conversation.transcript"),
   l = a.length > 0;
  return (0, t.jsxs)("div", {
   "data-testid": "transcript-container",
   className: "flex flex-col gap-2",
   children: [(0, t.jsxs)("div", {
    className: "flex items-center gap-1 mb-1",
    children: [(0, t.jsx)(r.E, {
     size: "xs",
     name: s ?? ""
    }), (0, t.jsx)("div", {
     className: "text-xs font-semibold",
     children: s ?? n("unknown_speaker")
    })]
   }), (0, t.jsx)("div", {
    "data-testid": "transcript-text",
    className: "border-l-[1.5px] border-subtle pl-3 pb-1 text-sm h-16 support-hebrew-arabic",
    children: l && (0, t.jsx)(B.f, {
     maxLines: 3,
     children: a.map((e, s, a) => 0 === e.alignment.length ? null : (0, t.jsxs)(x.Fragment, {
      children: [e.alignment.map(e => e.word).join(i), s < a.length - 1 ? (0, t.jsx)("br", {}) : null]
     }, e.id))
    })
   })]
  })
 }

 function W({
  speech: e,
  userId: s,
  showFullDate: a,
  screen: i,
  showHeader: r = !0
 }) {
  let {
   short_abstract_summary: n,
   speech_outline: l,
   pubsub_jwt: o
  } = e;
  if (!s) return null;
  let c = l && l.length > 0,
   d = !!n;
  return (0, t.jsxs)("div", {
   className: "flex flex-col gap-2",
   children: [r && (0, t.jsxs)("div", {
    className: "flex flex-col gap-0",
    children: [(0, t.jsx)(K, {
     speech: e
    }), (0, t.jsx)(T, {
     speech: e,
     showFullDate: a
    })]
   }), o && !(0, C.S)(e) && (0, t.jsx)(q, {
    speech: e
   }), !o && (0, t.jsxs)(t.Fragment, {
    children: [d && (0, t.jsx)(P.f, {
     summary: n
    }), !d && c && (0, t.jsx)(z.f, {
     speech: e,
     screen: i
    })]
   })]
  })
 }
 var Y = e.i(316057),
  V = e.i(341331),
  X = e.i(491969),
  J = e.i(45994),
  Q = e.i(524517),
  Z = e.i(905463),
  ee = e.i(203579),
  et = e.i(472293),
  es = e.i(899824),
  ea = e.i(833581);
 e.i(167058);
 var ei = e.i(475213);
 e.i(825509);
 var er = e.i(184582),
  en = e.i(381401);

 function el({
  size: e = "h-3 w-3",
  color: s = "bg-palette-red-700",
  pulseColor: a = "bg-palette-red-600"
 }) {
  return (0, t.jsxs)("span", {
   className: `relative flex ${e}`,
   children: [(0, t.jsx)("span", {
    className: `animate-ping absolute inline-flex h-full w-full rounded-full ${a} opacity-75`
   }), (0, t.jsx)("span", {
    className: `relative inline-flex rounded-full ${e} ${s}`
   })]
  })
 }

 function eo({
  speech: e,
  screen: s
 }) {
  let a = (0, p.r)("home"),
   i = (0, m.f)("homecard_recording_stop_button"),
   {
    hasManualRecording: r,
    recorderState: n,
    controlDisplayState: l,
    pauseRecording: o,
    resumeRecording: d,
    stopRecording: h
   } = (0, ei.useRecording)({
    otid: e.otid
   }),
   u = r && er.y.has(n),
   f = l === er.F.PAUSED,
   g = (0, x.useCallback)(e => {
    e.stopPropagation(), r && (f ? d() : o())
   }, [r, f, o, d]),
   v = (0, x.useCallback)(async s => {
    if (s.stopPropagation(), u && r) {
     h(), (0, Y.a)((0, t.jsx)(X.r, {
      "data-testid": "stopping-recording-toast",
      description: "Stopping recording"
     }), {
      duration: R.d
     }), (0, es.z)("General_ButtonAction", {
      UIElementID: "agendaCardStopRecording",
      Screen: "homeFeed"
     });
     return
    }
    if (await (0, en.f)({
      title: `Are you sure you want to stop the ${ea.$.toLowerCase()}?`,
      message: `This will remove your ${ea.$.toLowerCase()} from the meeting and end the live meeting notes.`,
      confirmText: "Yes, turn it off",
      cancelText: "No"
     })) {
     (0, es.z)("General_ButtonAction", {
      UIElementID: "agendaCardStopRecording",
      Screen: "homeFeed"
     });
     try {
      (0, Y.a)((0, t.jsx)(X.r, {
       "data-testid": "stopping-notetaker-toast",
       description: `Stopping the ${ea.$.toLowerCase()}`
      })), await et.Uv({
       query: {
        speech_otid: e.otid
       },
       throwOnError: !0
      })
     } catch {
      (0, Y.a)((0, t.jsx)(X.F, {
       description: `Failed to stop the ${ea.$.toLowerCase()}`
      }))
     }
    }
   }, [u, h, e.otid]);
  if (i) {
   let e = u ? "Recording through your microphone" : `AI ${ea.$} is taking notes`;
   return (0, t.jsxs)("div", {
    className: "flex items-center justify-between",
    children: [(0, t.jsxs)("div", {
     className: "flex items-center gap-2",
     children: [(0, t.jsxs)("div", {
      className: "flex items-center gap-1",
      children: [(0, t.jsx)(el, {
       size: "w-1.5 h-1.5",
       color: "bg-palette-red-700",
       pulseColor: "bg-palette-red-600"
      }), (0, t.jsx)("span", {
       className: "text-palette-red-700 font-semibold text-xs leading-[16px]",
       children: a("live")
      })]
     }), (0, t.jsx)("span", {
      className: "text-xs text-muted",
      children: e
     })]
    }), (0, t.jsxs)("div", {
     className: "flex items-center gap-1",
     children: [u && (0, t.jsx)(J.f, {
      variant: "softNeutral",
      size: "sm",
      "data-testid": "live-actions-pause-recording",
      onClick: g,
      children: f ? (0, t.jsx)(Z.f, {
       size: 24,
       strokeWidth: 2
      }) : (0, t.jsx)(Q.f, {
       size: 24,
       strokeWidth: 2
      })
     }), (0, t.jsx)(V.f, {
      variant: "softNeutral",
      size: "sm",
      onClick: v,
      className: "text-negative bg-negative-light hover:bg-negative-light-hover",
      "data-testid": "live-actions-stop-recording",
      children: "Stop recording"
     })]
    })]
   })
  }
  return (0, t.jsx)("div", {
   className: "flex flex-row gap-2",
   children: e.conf_join_url && (0, t.jsx)(V.f, {
    variant: "softNeutral",
    size: "md",
    shape: "rectangle",
    iconStart: (0, t.jsx)(ee.f, {
     size: 20
    }),
    className: "rounded-lg hover:bg-[#00000005] bg-[rgba(0,0,0,0.04)]",
    "data-testid": "live-actions-join-meeting-new",
    asChild: !0,
    children: (0, t.jsx)("a", {
     href: e.conf_join_url,
     target: "_blank",
     rel: "noopener noreferrer",
     onClick: t => {
      t.stopPropagation(), (0, _.g)(e, c.EF.joinMeeting, s)
     },
     children: a("joinMeeting")
    })
   })
  })
 }
 var ec = e.i(84016),
  ed = e.i(536142),
  eh = e.i(164098);

 function ep({
  speech: e
 }) {
  let s = (0, m.f)("post_meeting_cards"),
   a = e.appid === ed.T.OTTER_VA,
   i = e.current_oa_status,
   r = (0, eh.$)(i) || (0, eh.K)(i),
   n = !(0, A.r)(e) && a && r && s,
   l = e.owner?.first_name,
   o = l ? `${l}'s ${ea.$.toLowerCase()}: ` : "";
  return n ? (0, t.jsxs)("div", {
   className: "flex flex-row gap-1 items-center mt-2",
   children: [(0, t.jsx)(ec.f, {
    className: "text-negative shrink-0"
   }), (0, t.jsxs)("p", {
    className: "text-sm truncate w-full",
    children: [o, i, " ", (0, t.jsx)("a", {
     href: ed.q,
     target: "_blank",
     rel: "noopener noreferrer",
     className: "underline text-primary hover:text-primary-strong",
     onClick: e => {
      e.stopPropagation(), (0, es.z)("General_ButtonAction", {
       UIElementID: "howToFixThis",
       CardType: "PastMeetingCard",
       Screen: "homeFeed"
      })
     },
     children: "How to fix this"
    })]
   })]
  }) : null
 }
 var ex = e.i(407564);
 let eu = (0, s.P)("flex", "flex-row", "gap-3", "rounded-lg", "cursor-pointer", "mb-2", "relative");

 function em({
  speech: e,
  showAvatar: a = !0,
  showFullDate: i = !1,
  showCheckbox: P = !1,
  source: z,
  screen: D = c.Uc.homeFeed,
  selectedSpeechIds: E,
  onToggleSelection: M
 }) {
  let {
   handleLink: I,
   prefetchConversation: R,
   makeHref: A
  } = (0, O.f)({
   speechOtid: e.otid
  }), U = (0, p.r)("home"), L = (0, o.z)(e.language ?? ""), {
   isLive: G
  } = (0, N.f)({
   otid: e.otid,
   cacheFallback: e
  }), {
   data: B
  } = (0, d.f)((0, b.G)()), H = B?.userid, q = (0, x.useRef)(null), [Y, V] = (0, x.useState)(!0), [X, J] = (0, x.useState)(!1);
  (0, y.f)({
   elementRef: q,
   onImpression: () => (0, _.u)(e, D)
  });
  let Q = (0, h.y)(g.h),
   Z = E?.has(e.otid) ?? !1,
   ee = (0, x.useCallback)(t => {
    M?.({
     speech: e,
     checked: !Z,
     shiftKey: t.shiftKey
    })
   }, [Z, M, e]),
   {
    ref: et
   } = (0, u.f)({
    onResize: ({
     width: e = 0
    }) => {
     V(e > 600)
    }
   }),
   es = (0, x.useMemo)(() => (e.speakers ?? []).map(e => ({
    id: e.id,
    name: e.speaker_name,
    imageUrl: e.url
   })), [e.speakers]),
   ea = (0, m.f)("homecard_recording_stop_button"),
   {
    enabled: ei
   } = (0, j.f)(),
   er = (0, x.useMemo)(() => (0, f.f)(e, {
    notesMvpEnabled: ei
   }), [e.live_status, e.speech_processing_state, e.appid, e.duration, e.process_finished, e.can_edit, ei]),
   en = (0, x.useMemo)(() => A(er), [A, er]),
   el = (0, x.useCallback)(t => {
    t.stopPropagation(), (0, _.g)(e, c.EF.card, D), I(t, er)
   }, [e, D, I, er]),
   ec = "otter-va" === e.appid,
   ed = G && (ec || !!e.conf_join_url || ea),
   eh = ea && ed,
   ef = ed && !!e.conf_join_url,
   eg = e.conf_join_url ? (0, ex.V)(e.conf_join_url) : null,
   ev = ef || es.length > 0,
   ej = e.speech_metadata?.highlights || 0,
   eb = e.speech_metadata?.comments || 0,
   ew = e.speech_metadata?.action_items || 0,
   eN = e.images?.length ?? 0,
   ey = (0, C.o)(e),
   ek = ej > 0 || eb > 0 || ew > 0 || eN > 0;
  return (0, t.jsxs)("div", {
   ref: q,
   role: "link",
   tabIndex: 0,
   onMouseDown: R,
   onClick: el,
   onAuxClick: el,
   onKeyDown: el,
   onMouseEnter: () => J(!0),
   onMouseLeave: () => J(!1),
   className: (0, s.P)(eu, P && "pl-10", L && "right-to-left"),
   "data-testid": "conversation-card",
   ...(0, k.f)(en),
   "data-archived": e.access_status === v.w,
   "aria-label": "Click to view conversation details",
   children: [P && (X || Q || Z) && (0, t.jsx)("div", {
    className: "absolute left-0 top-4 flex items-center justify-center w-10",
    onClick: e => {
     e.stopPropagation(), e.preventDefault()
    },
    children: (0, t.jsx)(l.r, {
     checked: Z,
     onClick: ee,
     "aria-label": `Select conversation ${e.title||"Untitled"}`
    })
   }), a && (0, t.jsx)(r.E, {
    size: "md",
    name: e.owner?.name,
    imageUrl: e.owner?.avatar_url,
    className: "mt-3"
   }), (0, t.jsxs)("div", {
    ref: et,
    style: {
     containerType: "inline-size"
    },
    className: (0, s.P)("flex flex-col p-4 border border-solid rounded-xl w-full min-w-0 bg-default hover:bg-default-hover relative", eh ? "gap-3" : "gap-4", G ? "border-palette-red-600" : "border-palette-gray-200 dark:border-subtle"),
    children: [P && (0, t.jsx)("div", {
     className: "absolute top-2 right-2 z-10",
     children: (0, t.jsx)(F.f, {
      speech: e,
      isHovered: X,
      isSelected: Z,
      source: z,
      screen: D
     })
    }), eh ? (0, t.jsxs)(t.Fragment, {
     children: [(0, t.jsxs)("div", {
      className: "flex flex-row items-center justify-between gap-4",
      children: [(0, t.jsxs)("div", {
       className: "flex flex-col min-w-0 flex-grow",
       children: [(0, t.jsx)(K, {
        speech: e
       }), (0, t.jsx)(T, {
        speech: e,
        showFullDate: i
       })]
      }), e.conf_join_url && eg && (0, t.jsx)(w.f, {
       variant: "outlineNeutral",
       size: "md",
       shape: "rectangle",
       href: e.conf_join_url,
       target: "_blank",
       onClick: t => {
        t.stopPropagation(), (0, _.g)(e, c.EF.joinMeeting, D)
       },
       iconStart: (0, t.jsx)(eg.Icon, {
        size: 20
       }),
       "data-testid": "live-actions-join-meeting-new",
       className: "rounded-lg",
       children: eg.label ? `${U("open")} ${eg.label}` : U("open")
      })]
     }), (0, t.jsx)("div", {
      className: "border-t border-palette-gray-200 dark:border-subtle -mx-4"
     }), (0, t.jsx)(eo, {
      speech: e,
      screen: D
     }), (0, t.jsxs)("div", {
      className: (0, s.P)("flex gap-4", Y ? "flex-row" : "flex-col"),
      children: [(0, t.jsxs)("div", {
       className: "flex-grow min-w-0",
       children: [(0, t.jsx)(W, {
        speech: e,
        userId: H,
        showFullDate: i,
        screen: D,
        showHeader: !1
       }), (0, t.jsx)(ep, {
        speech: e
       })]
      }), (e.images?.length ?? 0) > 0 && !ey && (0, t.jsx)("div", {
       className: (0, s.P)("h-full flex shrink-0", Y ? "w-60" : "w-full"),
       children: (0, t.jsx)($.f, {
        speech: e,
        isLive: G,
        onScreenshotClick: I,
        isRow: Y,
        screen: D
       })
      })]
     }), ek && (0, t.jsx)("div", {
      className: "flex justify-end",
      children: (0, t.jsx)(S.f, {
       speech: e,
       onFacetClick: I,
       screen: D
      })
     })]
    }) : (0, t.jsxs)(t.Fragment, {
     children: [(0, t.jsxs)("div", {
      className: (0, s.P)("flex flex-col", G ? "gap-2" : "gap-0"),
      children: [G && (0, t.jsxs)("div", {
       className: "flex items-center gap-1",
       children: [(0, t.jsx)("div", {
        className: "w-1.5 h-1.5 bg-palette-red-700 rounded-full"
       }), (0, t.jsx)("p", {
        className: "text-palette-red-700 font-semibold text-xs leading-[16px] uppercase",
        children: U("live")
       })]
      }), (0, t.jsxs)("div", {
       className: (0, s.P)("flex gap-4", Y ? "flex-row" : "flex-col"),
       children: [(0, t.jsxs)("div", {
        className: "flex-grow min-w-0",
        children: [(0, t.jsx)(W, {
         speech: e,
         userId: H,
         showFullDate: i,
         screen: D
        }), (0, t.jsx)(ep, {
         speech: e
        })]
       }), (e.images?.length ?? 0) > 0 && !ey && (0, t.jsx)("div", {
        className: (0, s.P)("h-full flex shrink-0", Y ? "w-60" : "w-full"),
        children: (0, t.jsx)($.f, {
         speech: e,
         isLive: G,
         onScreenshotClick: I,
         isRow: Y,
         screen: D
        })
       })]
      })]
     }), (ek || ev) && (0, t.jsxs)("div", {
      className: "flex items-start justify-between ml-1 flex-col min-[300px]:flex-row md:items-center md:gap-0 gap-2",
      children: [ef ? (0, t.jsx)(eo, {
       speech: e,
       screen: D
      }) : (0, t.jsx)(n.p, {
       items: es,
       visibleCount: 4,
       size: "xs",
       orientation: "horizontal",
       getKey: e => e.id,
       renderAvatar: ({
        item: e
       }) => (0, t.jsx)(r.E, {
        size: "xs",
        name: e.name,
        imageUrl: e.imageUrl
       }),
       renderOverflow: ({
        items: e
       }) => (0, t.jsx)(n._, {
        size: "xs",
        count: e.length,
        names: e.map(e => e.name).join(", ")
       })
      }), (0, t.jsx)(S.f, {
       speech: e,
       onFacetClick: I,
       screen: D
      })]
     })]
    })]
   })]
  })
 }

 function ef({
  dateString: e,
  speeches: s,
  isFirstGroup: a,
  showCheckbox: r = !1,
  source: n,
  selectedSpeechIds: l,
  onToggleSelection: o
 }) {
  if (0 === s.length) return null;
  let c = new Date(1e3 * s[0].start_time);
  return (0, t.jsxs)("div", {
   "data-mini-controls-boundary": "home-card-rail",
   className: `flex flex-col mx-auto mb-4 animate-pageSlideLeft ${r?"max-w-[752px]":"max-w-[712px]"}`,
   children: [!(0, ex.p)(n) && (0, t.jsx)(i.W, {
    dateString: e,
    displayDate: c,
    isFirstGroup: a,
    showCheckbox: r
   }), (0, t.jsx)("div", {
    className: "mt-4",
    children: s.map(e => (0, t.jsx)(em, {
     speech: e,
     showCheckbox: r,
     source: n,
     selectedSpeechIds: l,
     onToggleSelection: o
    }, e.otid))
   })]
  })
 }
 e.s(["f", 0, em], 46187), e.s(["f", 0, ef], 288566);
 var eg = e.i(114980);
 e.s(["f", 0, function({
  speechList: e,
  groupingFn: i,
  showCheckbox: r = !1,
  showHomeFilter: n = !0,
  source: l,
  selectedSpeechIds: o,
  onToggleSelection: c
 }) {
  let d = i ? i(e) : (0, ex.g)(e),
   h = n && !(0, ex.p)(l);
  return 0 === d.length ? (0, t.jsxs)("div", {
   className: "relative",
   children: [h && (0, t.jsx)(eg.f, {}), (0, t.jsx)("div", {
    className: (0, s.P)(n && "-mt-14"),
    children: (0, t.jsx)(a.f, {
     message: "No conversations",
     dateString: (0, ex.H)()
    })
   })]
  }) : (0, t.jsxs)("div", {
   className: "relative",
   children: [h && (0, t.jsx)(eg.f, {}), (0, t.jsx)("div", {
    className: (0, s.P)(h && "-mt-14"),
    children: d.map(([e, s], a) => (0, t.jsx)(ef, {
     dateString: e,
     speeches: s,
     isFirstGroup: 0 === a,
     showCheckbox: r,
     source: l,
     selectedSpeechIds: o,
     onToggleSelection: c
    }, e))
   })]
  })
 }], 3383)
}]);

//# sourceMappingURL=25wunpw1pk04-.js.map