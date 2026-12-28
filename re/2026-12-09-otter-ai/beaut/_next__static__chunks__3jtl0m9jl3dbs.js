(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 957674, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(394391),
  i = e.i(994891),
  n = e.i(376217);

 function a(e, t) {
  return e.findAll(t.filters).map(e => t.select ? t.select(e) : e.state)
 }

 function s(e = {}, o) {
  let c = (0, n.d)(o).getMutationCache(),
   l = t.useRef(e),
   u = t.useRef(null);
  return null === u.current && (u.current = a(c, e)), t.useEffect(() => {
   l.current = e
  }), t.useSyncExternalStore(t.useCallback(e => c.subscribe(() => {
   let t = (0, i.B)(u.current, a(c, l.current));
   u.current !== t && (u.current = t, r.f.schedule(e))
  }), [c]), () => u.current, () => u.current)
 }
 e.s(["F", 0, function(e, t) {
  let r = (0, n.d)(t);
  return s({
   filters: {
    ...e,
    status: "pending"
   }
  }, r).length
 }, "Z", 0, s])
}, 340862, e => {
 "use strict";
 var t = e.i(111499),
  r = e.i(776924),
  i = e.i(146524);
 e.s(["f", 0, function() {
  t.E.current || (0, r.f)();
  let [e] = (0, i.useState)(t.d.current);
  return e
 }])
}, 206877, e => {
 "use strict";
 var t = e.i(146524);

 function r(e, t, r) {
  return e[t] ? e[t][0] ? e[t][0][r] : e[t][r] : "contentBoxSize" === t ? e.contentRect["inlineSize" === r ? "width" : "height"] : void 0
 }
 e.s(["f", 0, function(e) {
  void 0 === e && (e = {});
  var i, n, a, s, o, c, l = e.onResize,
   u = (0, t.useRef)(void 0);
  u.current = l;
  var d = e.round || Math.round,
   f = (0, t.useRef)(),
   h = (0, t.useState)({
    width: void 0,
    height: void 0
   }),
   p = h[0],
   m = h[1],
   _ = (0, t.useRef)(!1);
  (0, t.useEffect)(function() {
   return _.current = !1,
    function() {
     _.current = !0
    }
  }, []);
  var g = (0, t.useRef)({
    width: void 0,
    height: void 0
   }),
   b = (i = (0, t.useCallback)(function(t) {
    return f.current && f.current.box === e.box && f.current.round === d || (f.current = {
      box: e.box,
      round: d,
      instance: new ResizeObserver(function(t) {
       var i = t[0],
        n = "border-box" === e.box ? "borderBoxSize" : "device-pixel-content-box" === e.box ? "devicePixelContentBoxSize" : "contentBoxSize",
        a = r(i, n, "inlineSize"),
        s = r(i, n, "blockSize"),
        o = a ? d(a) : void 0,
        c = s ? d(s) : void 0;
       if (g.current.width !== o || g.current.height !== c) {
        var l = {
         width: o,
         height: c
        };
        g.current.width = o, g.current.height = c, u.current ? u.current(l) : _.current || m(l)
       }
      })
     }), f.current.instance.observe(t, {
      box: e.box
     }),
     function() {
      f.current && f.current.instance.unobserve(t)
     }
   }, [e.box, d]), n = e.ref, a = (0, t.useRef)(null), (s = (0, t.useRef)(null)).current = n, o = (0, t.useRef)(null), (0, t.useEffect)(function() {
    c()
   }), c = (0, t.useCallback)(function() {
    var e = o.current,
     t = s.current,
     r = e || (t ? t instanceof Element ? t : t.current : null);
    a.current && a.current.element === r && a.current.subscriber === i || (a.current && a.current.cleanup && a.current.cleanup(), a.current = {
     element: r,
     subscriber: i,
     cleanup: r ? i(r) : void 0
    })
   }, [i]), (0, t.useEffect)(function() {
    return function() {
     a.current && a.current.cleanup && (a.current.cleanup(), a.current = null)
    }
   }, []), (0, t.useCallback)(function(e) {
    o.current = e, c()
   }, [c]));
  return (0, t.useMemo)(function() {
   return {
    ref: b,
    width: p.width,
    height: p.height
   }
  }, [b, p.width, p.height])
 }])
}, 32973, e => {
 "use strict";
 var t = e.i(477460);
 e.s(["f", () => t.f])
}, 145895, e => {
 "use strict";
 var t = e.i(59780);
 e.s(["f", () => t.f])
}, 524517, e => {
 "use strict";
 var t = e.i(887904);
 e.s(["f", () => t.f])
}, 905463, e => {
 "use strict";
 var t = e.i(100962);
 e.s(["f", () => t.f])
}, 203579, e => {
 "use strict";
 var t = e.i(772818);
 e.s(["f", () => t.f])
}, 833581, e => {
 "use strict";
 e.s(["$", 0, "Notetaker", "w", 0, "Notetaker (Otter.ai)"])
}, 38697, e => {
 "use strict";
 var t = e.i(184587),
  r = e.i(36240);
 async function i(e, i) {
  let n = "";
  if (i?.queryParams) {
   let e = new URLSearchParams(i.queryParams);
   n = `?${e.toString()}`
  }
  let a = `/forward/api/v1/${e}${n}`,
   s = (0, r.Z)("csrftoken"),
   o = await (0, t.getClientEnv)();
  return fetch(a, {
   ...i,
   headers: {
    ...i?.headers,
    "x-csrftoken": s,
    "x-source": "legacy-rest-fetch",
    "x-client-version": `v${o.APP_VERSION}`
   }
  })
 }
 e.s(["f", 0, i])
}, 997525, e => {
 "use strict";
 var t = e.i(469171);
 let r = {
  CF_2026_05_22: 3,
  CF_2026_05_29: 4,
  CF_2026_05_29_INTEGRATIONS: 5,
  CF_2026_06_05: 6,
  CF_2026_06_05_INTEGRATIONS: 7,
  CF_2026_06_12: 8
 };
 e.s(["Q", 0, r, "I", 0, function(e) {
  return (0, t.f)(function(e) {
   switch (e) {
    case r.CF_2026_05_22:
     return "legacy_rest_fetch_migrate-2026-05-22";
    case r.CF_2026_05_29:
     return "legacy_rest_fetch_migrate-2026-05-29";
    case r.CF_2026_05_29_INTEGRATIONS:
     return "legacy_rest_fetch_migrate-2026-05-29-integrations";
    case r.CF_2026_06_05:
     return "legacy_rest_fetch_migrate-2026-06-05";
    case r.CF_2026_06_05_INTEGRATIONS:
     return "legacy_rest_fetch_migrate-2026-06-05-integrations";
    case r.CF_2026_06_12:
     return "legacy_rest_fetch_migrate-2026-06-12"
   }
  }(e))
 }])
}, 11654, 883452, e => {
 "use strict";
 var t = e.i(536142),
  r = e.i(319524);
 e.s(["H", 0, function(e) {
  let r = e?.transcripts.at(-1);
  return r?.end_offset != null ? r.end_offset / t.M : e?.duration ?? 0
 }, "D", 0, function(e) {
  return Math.round((0, r.t)(e, "seconds", "none")) + 1
 }], 11654);
 var i = e.i(824504),
  n = e.i(627300),
  a = e.i(657034);
 e.s(["f", 0, function(e) {
  let {
   otid: t
  } = e, {
   atom: r
  } = (0, a.f)(n.S, t);
  return {
   freemiumStatus: (0, i.y)(r)
  }
 }], 883452)
}, 834521, e => {
 "use strict";
 var t = e.i(606214),
  r = e.i(230600);
 let i = (0, r.f)(e => (0, t.g)(!1)),
  n = (0, r.f)(e => (0, t.g)(null)),
  a = (0, r.f)(e => (0, t.g)(!1)),
  s = (0, r.f)(e => (0, t.g)(!1)),
  o = (0, r.f)(e => (0, t.g)(null)),
  c = (0, r.f)(e => (0, t.g)(!1)),
  l = (0, r.f)(e => (0, t.g)(null)),
  u = (0, r.f)(e => (0, t.g)(!1));
 e.s(["L", 0, l, "l", 0, o, "h", 0, u, "Y", 0, i, "j", 0, a, "a", 0, s, "T", 0, c, "z", 0, n])
}, 615511, 749679, e => {
 "use strict";
 var t = e.i(215435),
  r = e.i(899824),
  i = e.i(660532),
  n = e.i(459625);
 let a = {
   [n.f.NO_AUDIO]: "postRecordingBannerNoAudio",
   [n.f.NETWORK_OFFLINE]: "postRecordingBannerNetworkOffline",
   [n.f.NETWORK_SLOW]: "postRecordingBannerNetworkSlow",
   [n.f.HEADPHONE_DETECTED]: "postRecordingBannerHeadphone",
   [n.f.TAB_FREEZE]: "postRecordingBannerTabFreezeDetected",
   [n.f.NO_PROPER_STOP]: "postRecordingBannerNoManualStop"
  },
  s = [n.f.NO_PROPER_STOP, n.f.HEADPHONE_DETECTED, n.f.TAB_FREEZE, n.f.NETWORK_OFFLINE],
  o = {
   [n.f.HEADPHONE_DETECTED]: "post_recording.headphone",
   [n.f.NETWORK_OFFLINE]: "post_recording.offline",
   [n.f.TAB_FREEZE]: "post_recording.tab_freeze",
   [n.f.NO_PROPER_STOP]: "post_recording.no_proper_stop"
  };
 e.s(["x", 0, s, "C", 0, o, "s", 0, a], 749679), e.s(["v", 0, function(e) {
  (0, r.z)((0, t.kk)({
   Screen: e
  }))
 }, "z", 0, function(e) {
  let {
   speech: n,
   user: a,
   screen: s
  } = e, o = (0, i.f)(n, a);
  o && (0, r.z)((0, t.oA)({
   ...o,
   Screen: s,
   Method: t.zp.selection
  }))
 }, "L", 0, function(e) {
  let {
   speech: n,
   user: a,
   screen: s,
   emailCount: o
  } = e, c = (0, i.f)(n, a);
  c && (0, r.z)((0, t.Qo)({
   ...c,
   EmailCount: o,
   Screen: s
  }))
 }, "Z", 0, function(e) {
  (0, r.z)((0, t.VY)({
   Screen: t.Uc.conversationPage,
   UIInteractionType: t.iJ.primaryActivate,
   ConversationPageRightSidebarTab: e.tab,
   LiveStatus: e.speech?.live_status ?? "none"
  }))
 }, "e", 0, function(e) {
  let i = a[e];
  (0, r.z)((0, t.B1)({
   UIElementID: i
  }))
 }, "S", 0, function(e) {
  let i = a[e];
  (0, r.z)((0, t._A)({
   UIElementID: i
  }))
 }, "q", 0, function(e) {
  let {
   speech: n
  } = e, a = (0, i.f)(n, null);
  a && (0, r.z)((0, t.SU)(a))
 }, "X", 0, function(e) {
  let {
   speech: n
  } = e, a = (0, i.f)(n, null);
  a && (0, r.z)((0, t.r3)(a))
 }, "G", 0, function(e) {
  let {
   speech: n,
   user: a
  } = e, s = (0, i.f)(n, a);
  s && (0, r.z)((0, t.w)(s))
 }, "T", 0, function(e) {
  let {
   speech: n,
   user: a
  } = e, s = (0, i.f)(n, a);
  s && ((0, r.z)((0, t.Yc)(s)), "sample_speech" === n.create_method && (0, r.z)((0, t.TR)({
   targetPage: "sampleSpeech"
  })))
 }, "U", 0, function(e) {
  let {
   speech: n,
   user: a,
   tab: s
  } = e;
  (0, r.z)((0, t.m4)({
   ConversationViewTab: s
  }));
  let o = (0, i.f)(n, a);
  (0, r.z)((0, t.Yc)({
   ...o,
   ConversationViewTab: e.tab
  }))
 }], 615511)
}, 114072, e => {
 "use strict";
 e.s(["I", 0, ["action_items", "summary", "outline", "title", "transcription_quality", "notes", "user_experience", "other"], "q", 0, {
  action_items: "action_items",
  summary: "abstract_summary",
  outline: "outline",
  title: "title",
  transcription_quality: null,
  notes: null,
  user_experience: null,
  other: null
 }, "U", 0, {
  action_items: "speech_template_block",
  summary: "speech_template_block",
  outline: "speech_template_block",
  title: "title",
  transcription_quality: "transcript",
  notes: "page",
  user_experience: "page",
  other: "page"
 }, "D", 0, "general-feedback-modal", "m", 0, {
  action_items: ["not_actionable", "incorrect_content", "incomplete_broad", "wrong_assignee", "already_completed", "duplicate", "missing_action_items"],
  summary: ["incorrect_inaccurate", "missing_details", "too_short", "too_long", "irrelevant"],
  outline: ["incorrect", "missing_topics", "wrong_structure", "too_detailed", "not_detailed_enough"],
  title: ["incorrect", "not_descriptive", "too_long", "too_short", "missing_context"],
  transcription_quality: ["incorrect_transcription", "missing_content", "wrong_speaker", "formatting_issue"],
  notes: ["incorrect_inaccurate", "missing_details", "too_short", "too_long", "irrelevant"],
  user_experience: [],
  other: []
 }])
}, 758088, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(453484);
 e.s(["f", 0, function({
  size: e = "h-3 w-3",
  color: i = "bg-palette-red-700",
  pulseColor: n = "bg-palette-red-600"
 }) {
  return (0, t.jsxs)("span", {
   className: (0, r.P)("relative flex", e),
   "data-testid": "live-dot",
   children: [(0, t.jsx)("span", {
    className: (0, r.P)("animate-ping absolute inline-flex h-full w-full rounded-full opacity-75", n)
   }), (0, t.jsx)("span", {
    className: (0, r.P)("relative inline-flex rounded-full", e, i)
   })]
  })
 }])
}, 190944, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(185710),
  i = e.i(760126),
  n = e.i(358361);
 let a = new Intl.NumberFormat(void 0, {
  minimumIntegerDigits: 2
 });

 function s(e) {
  let t = Math.floor(e / 1e3 / 60 / 60),
   r = Math.floor(e / 1e3 / 60 % 60),
   i = Math.floor(e / 1e3 % 60);
  return `${t}:${a.format(r)}:${a.format(i)}`
 }
 e.s(["f", 0, e => {
  let {
   actionItems: a,
   title: o = "Action Items"
  } = e;
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)("h2", {
    children: o
   }), (0, t.jsx)("ul", {
    children: a.map(e => {
     let a;
     if (null != e.start_msec && null != e.end_msec) {
      let o = new URL((0, n.h)(e => e.location.pathname, ""), (0, n.h)(e => e.location.origin, ""));
      o.searchParams.set(r.B.VIEW, i.w.TRANSCRIPT), o.searchParams.set("t", `${Math.round(e.start_msec/1e3)}s`), a = (0, t.jsxs)("a", {
       href: o.toString(),
       children: ["[", s(e.start_msec), " -", " ", s(e.end_msec), "]"]
      })
     }
     return (0, t.jsxs)("li", {
      children: ["[", e.completed ? "x" : " ", "]", " ", e.assignee && (0, t.jsxs)(t.Fragment, {
       children: ["@", e.assignee.name, " - "]
      }), e.completed ? (0, t.jsx)("del", {
       children: e.text
      }) : e.text, a && (0, t.jsxs)(t.Fragment, {
       children: [" ", a]
      })]
     }, e.uuid)
    })
   })]
  })
 }])
}, 25047, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(185710),
  i = e.i(760126),
  n = e.i(358361),
  a = e.i(540987),
  s = e.i(495336);
 e.s(["f", 0, ({
  canvasDocument: e,
  speech: o,
  hideTranscriptLink: c = !1,
  translations: l
 }) => {
  if (!o) return null;
  let u = (0, a.w)(e),
   d = new URL(`/u/${o.otid}`, (0, n.h)(e => e.location.origin, ""));
  return d.searchParams.append(r.B.VIEW, i.w.SUMMARY), (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)("h1", {
    children: o.title
   }), !c && (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)("h2", {
     children: l.transcript
    }), (0, t.jsx)("p", {
     children: (0, t.jsx)("a", {
      href: d.toString(),
      children: d.toString()
     })
    })]
   }), (0, t.jsx)(s.f, {
    children: u
   })]
  })
 }])
}, 439416, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(832531),
  i = e.i(146524),
  n = e.i(467207),
  a = e.i(495336);
 e.s(["f", 0, function(e) {
  let {
   speech_otid: s,
   speech_tag_id: o
  } = e, {
   data: c
  } = (0, r.f)((0, n.f)(s, o)), l = c?.topic_matches || [];
  return (0, t.jsx)(t.Fragment, {
   children: l.map(e => e.text && (0, t.jsx)(i.Fragment, {
    children: (0, t.jsx)(a.f, {
     children: e.text
    }, e.id)
   }, e.id))
  })
 }])
}, 108987, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524);
 e.s(["f", 0, e => {
  let {
   speech: i,
   title: n = "Outline"
  } = e;
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)("h2", {
    children: n
   }), i?.speech_outline?.map(e => (0, t.jsxs)(r.Fragment, {
    children: [(0, t.jsx)("h3", {
     children: e.text
    }), (0, t.jsx)("ul", {
     children: e.segments?.map(e => (0, t.jsx)("li", {
      children: e.text
     }, e.id))
    })]
   }, e.id))]
  })
 }])
}, 663340, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(316057),
  i = e.i(491969),
  n = e.i(215435),
  a = e.i(899824),
  s = e.i(185710),
  o = e.i(760126),
  c = e.i(358361),
  l = e.i(25047),
  u = e.i(237322),
  d = e.i(376217),
  f = e.i(146524),
  h = e.i(495336),
  p = e.i(650227),
  m = e.i(190944),
  _ = e.i(439416),
  g = e.i(108987),
  b = e.i(401639);
 let v = e => {
   let {
    speech: r,
    speechIsSalesSpeech: i
   } = e, n = (0, b.f)(r, i), [a, s] = f.useMemo(() => {
    if (!n) return [
     [],
     []
    ];
    let e = [],
     t = [];
    for (let r of n.topics) {
     let i = n.topic_matches.filter(e => e.topic_name === r.name),
      a = {
       id: r.name,
       title: r.name,
       matches: i
      };
     i.length > 0 ? e.push(a) : t.push(a)
    }
    return [e, t]
   }, [n]);
   return (0, t.jsx)(t.Fragment, {
    children: a.map(e => (0, t.jsxs)(f.Fragment, {
     children: [(0, t.jsx)("h2", {
      children: e.title
     }), (0, t.jsx)("ul", {
      children: e.matches.map(e => (0, t.jsx)("li", {
       children: e.text
      }, e.id))
     })]
    }, e.id))
   })
  },
  y = ({
   shortSummary: e,
   actionItems: r,
   speech: i,
   appliedSpeechTemplateData: n,
   hideTranscriptLink: a = !1,
   translations: l
  }) => {
   if (!i) return null;
   let u = (0, p.f)(),
    b = new URL(`/u/${i.otid}`, (0, c.h)(e => e.location.origin, ""));
   b.searchParams.append(s.B.VIEW, o.w.SUMMARY);
   let y = (n?.block_statuses ?? []).filter(e => "finished" === e.status || "completed" === e.status);
   return (0, t.jsxs)(d.P, {
    client: u,
    children: [(0, t.jsx)("h1", {
     children: i.title
    }), !a && (0, t.jsxs)(t.Fragment, {
     children: [(0, t.jsx)("h2", {
      children: l.transcript
     }), (0, t.jsx)("p", {
      children: (0, t.jsx)("a", {
       href: b.toString(),
       children: b.toString()
      })
     })]
    }), y.length > 0 ? y.map(n => (0, t.jsx)(f.Fragment, {
     children: function({
      blockStatus: e,
      speech: r,
      shortSummary: i,
      actionItems: n,
      actionItemsTitle: a,
      outlineTitle: s
     }) {
      let o = e.template_block;
      switch (o.block_type) {
       case "abstract_summary":
        return (0, t.jsx)(h.f, {
         children: i
        });
       case "action_items":
        return (0, t.jsx)(m.f, {
         actionItems: n,
         title: a
        });
       case "insights":
        return (0, t.jsx)(v, {
         speech: r,
         speechIsSalesSpeech: !!r.sales_call_qualified
        });
       case "outline":
        return r.speech_outline?.length ? (0, t.jsx)(g.f, {
         speech: r,
         title: s
        }) : null;
       case "custom_prompt": {
        let e = o.block_metadata?.speech_tag_id;
        return e ? (0, t.jsx)(_.f, {
         speech_tag_id: e,
         speech_otid: r.otid
        }) : null
       }
       default:
        return null
      }
     }({
      blockStatus: n,
      speech: i,
      shortSummary: e,
      actionItems: r,
      actionItemsTitle: l.actionItems,
      outlineTitle: l.outline
     })
    }, n.template_block.id)) : (0, t.jsxs)(t.Fragment, {
     children: [e && (0, t.jsx)(h.f, {
      children: e
     }), r.length > 0 && (0, t.jsx)(m.f, {
      actionItems: r,
      title: l.actionItems
     }), (0, t.jsx)(v, {
      speech: i,
      speechIsSalesSpeech: !!i.sales_call_qualified
     }), (i?.speech_outline?.length ?? 0) > 0 && (0, t.jsx)(g.f, {
      speech: i,
      title: l.outline
     })]
    })]
   })
  };

 function x(e, t) {
  new URLSearchParams(new URL(e).search).get(s.B.VIEW) === o.w.SUMMARY ? (0, a.z)((0, n.Ef)({
   ConversationID: t
  })) : (0, a.z)((0, n.Na)({}))
 }
 async function w({
  shortSummary: e,
  actionItems: n,
  speech: a,
  appliedSpeechTemplateData: s,
  hideTranscriptLink: o = !1,
  translations: l
 }) {
  await (0, u.f)((0, t.jsx)(y, {
   shortSummary: e,
   actionItems: n,
   speech: a,
   appliedSpeechTemplateData: s,
   hideTranscriptLink: o,
   translations: {
    transcript: l.transcript,
    actionItems: l.actionItems,
    outline: l.outline
   }
  })), x((0, c.h)(e => e.location.href, ""), a.speech_id), (0, r.a)((0, t.jsx)(i.r, {
   description: l.copiedToClipboard,
   altText: l.copiedToClipboard
  }))
 }
 async function S({
  canvasDocument: e,
  speech: n,
  hideTranscriptLink: a = !1,
  translations: s
 }) {
  await (0, u.f)((0, t.jsx)(l.f, {
   canvasDocument: e,
   speech: n,
   hideTranscriptLink: a,
   translations: {
    transcript: s.transcript
   }
  })), x((0, c.h)(e => e.location.href, ""), n.speech_id), (0, r.a)((0, t.jsx)(i.r, {
   description: s.copiedToClipboard,
   altText: s.copiedToClipboard
  }))
 }
 e.s(["x", 0, S, "K", 0, w], 663340)
}, 739770, e => {
 "use strict";
 var t = e.i(832531),
  r = e.i(938770);
 e.s(["f", 0, ({
  speechOtid: e,
  canEditSpeech: i,
  enabled: n = !0,
  refetchInterval: a
 }) => (0, t.f)({
  ...(0, r.f)(e, {
   canEditSpeech: i,
   refetchInterval: a
  }),
  enabled: n,
  initialData: void 0
 })])
}, 401639, e => {
 "use strict";
 var t = e.i(146524);
 e.s(["f", 0, function(e, r) {
  return (0, t.useMemo)(() => ({
   topics: e?.topics ?? [],
   topic_matches: e?.topic_matches ?? [],
   topic_status: e?.topic_status ?? "pending",
   allow_topics: e?.allow_topics ?? !1,
   isSalesSpeech: r
  }), [r, e])
 }])
}, 237322, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(971179),
  i = e.i(141484),
  n = e.i(358361),
  a = e.i(75190);
 let s = async e => {
  let s = (0, t.jsx)("div", {
    children: e
   }),
   o = document.createElement("div");
  o.ariaHidden = "true", o.style.position = "fixed", o.style.top = "0px", o.style.clip = "rect(0, 0, 0, 0)", document.body.appendChild(o);
  let c = (0, i.createRoot)(o);
  try {
   if ((0, r.flushSync)(() => {
     c.render(s)
    }), "u" < typeof ClipboardItem) {
    let e = document.createRange();
    e.selectNodeContents(o);
    let t = (0, n.h)(e => e.getSelection(), null);
    t && (t.removeAllRanges(), t.addRange(e)), document.execCommand("copy");
    return
   }
   await (0, a.Z)(o.innerHTML, o.innerText)
  } finally {
   try {
    c.unmount()
   } catch (e) {}
   try {
    document.body.removeChild(o)
   } catch (e) {}
  }
 };
 e.s(["f", 0, s])
}, 294748, e => {
 "use strict";
 e.s(["s", () => w, "X", () => d, "v", () => h, "k", () => u, "t", () => k, "T", () => l, "p", () => f, "x", () => R, "h", () => E, "b", () => g, "j", () => S, "O", () => x, "u", () => T, "S", () => _, "J", () => m, "G", () => p, "P", () => b]);
 var t = e.i(408491),
  r = e.i(606214),
  i = e.i(330436),
  n = e.i(651543),
  a = e.i(904698),
  s = e.i(715490),
  o = e.i(734976);
 let c = (0, t.$)("transcript-view.audio"),
  l = (0, r.g)(!1),
  u = (0, r.g)(null),
  d = (0, r.g)(null),
  f = (0, r.g)(!1),
  h = (0, r.g)(0),
  p = (0, r.g)(0),
  m = (0, r.g)(!1),
  _ = (0, r.g)([]),
  g = (0, r.g)(0),
  b = (0, r.g)(null, (e, t) => t(g, e => e + 1)),
  v = (0, r.g)(1),
  y = (0, r.g)(null),
  x = (0, r.g)(e => e(v), (e, t, r) => {
   t(v, r);
   let i = e(d);
   i && (i.playbackRate = r)
  }),
  w = (0, r.g)(null, (e, t, r) => {
   if (!r) return () => {};
   let i = r,
    o = "";
   try {
    let e = new URL(r);
    i = `${e.origin}${e.pathname}`, o = e.host
   } catch {}
   let g = e(d);
   if (g && e(y) === i && g.readyState >= HTMLMediaElement.HAVE_METADATA) return () => {};
   t(l, !0), t(u, null), t(f, !1), t(h, 0);
   let b = e(d);
   b && (b.pause(), b.src = "");
   let x = new Audio(r);
   x.preload = "auto", t(d, x), t(y, i);
   let w = {},
    S = new AbortController,
    E = null,
    T = async () => {
     let {
      signal: i
     } = S;
     try {
      let n = await fetch(r, {
       signal: i,
       cache: "no-store"
      });
      if (!n.ok) throw Error(`Audio download failed with ${n.status}`);
      let a = await n.blob();
      if (i.aborted) return;
      E = URL.createObjectURL(a);
      let s = x.currentTime;
      x.addEventListener("loadedmetadata", () => {
       x.currentTime = s, e(f) && x.play().catch(() => t(f, !1))
      }, {
       once: !0
      }), x.src = E, x.playbackRate = e(v)
     } catch (e) {
      if (i.aborted) return;
      c.error({
       eventName: "Playback_SeekFallbackFailed",
       error: e
      })
     }
    };
   for (let [r, i] of(w.loadedmetadata = () => {
     x.removeEventListener("loadedmetadata", w.loadedmetadata), (0, a.f)(x) && (c.warn({
      eventName: "Playback_SeekUnsupported",
      attributes: {
       AudioHost: o
      }
     }), T())
    }, w.canplaythrough = () => {
     t(l, !1), x.removeEventListener("canplaythrough", w.canplaythrough)
    }, w.timeupdate = () => {
     let r = (0, n.G)(x.currentTime);
     if (e(m) && e(f)) {
      for (let i of e(_))
       if (i.startTime < r && r < i.endTime) {
        x.currentTime = i.endTime, t(h, i.endTime);
        return
       }
     }
     if (e(s.s) && e(f)) {
      let i = e(s.U);
      if (!i.some(e => e.startTime <= r && r <= e.endTime)) {
       let e = i.find(e => e.startTime > r);
       if (e) {
        x.currentTime = e.startTime, t(h, e.startTime);
        return
       }
       let n = i[0];
       n && (x.currentTime = n.startTime, t(h, n.startTime)), x.pause(), t(f, !1);
       return
      }
     }
     t(h, r)
    }, w.durationchange = () => {
     t(p, 1e3 * x.duration)
    }, w.ended = () => {
     t(f, !1)
    }, Object.entries(w))) x.addEventListener(r, i);
   return x.load(), x.playbackRate = e(v), () => {
    for (let [e, t] of(S.abort(), Object.entries(w))) x.removeEventListener(e, t);
    x.pause(), x.src = "", E && URL.revokeObjectURL(E), t(y, null)
   }
  }),
  S = (0, r.g)(null, (e, t) => {
   let r = e(l),
    i = e(u),
    n = e(d);
   r || i || n?.play().then(() => {
    t(f, !0)
   }).catch(() => {
    t(f, !1)
   })
  }),
  E = (0, r.g)(null, (e, t) => {
   e(d)?.pause(), t(f, !1)
  }),
  T = (0, r.g)(null, (e, t, r) => {
   let i = e(d);
   i && (t(o.S, {
    mode: "playback"
   }), i.currentTime = (0, n.G)(r))
  }),
  k = (0, r.g)(null, (e, t, r) => {
   let i = e(d);
   if (i) {
    let e = Math.min(Math.max((0, n.G)(i.currentTime) + r, 0), i.duration);
    t(o.S, {
     mode: "playback"
    }), i.currentTime = e
   }
  }),
  R = (0, r.g)(null, (e, t, r) => {
   let i = e(d),
    a = r.dataset.word;
   if (i && a) {
    let [e, t] = a.split(":").map(Number);
    void 0 !== e && void 0 !== t && (i.currentTime = (0, n.G)(e + t))
   }
   r.scrollIntoView()
  });
 i.f && (l.debugLabel = "isLoadingAtom", u.debugLabel = "errorAtom", d.debugLabel = "audioRefAtom", f.debugLabel = "isPlayingAtom", h.debugLabel = "currentTimeAtom", p.debugLabel = "totalDurationAtom", x.debugLabel = "playbackSpeedAtom")
}, 532749, e => {
 "use strict";
 var t = e.i(606214);
 let r = (0, t.g)("initial"),
  i = (0, t.g)(null),
  n = (0, t.g)(null),
  a = (0, t.g)(null),
  s = (0, t.g)(),
  o = (0, t.g)(),
  c = (0, t.g)(),
  l = (0, t.g)(),
  u = (0, t.g)(),
  d = (0, t.g)(!1),
  f = (0, t.g)(!1),
  h = (0, t.g)(0);
 e.s(["C", 0, a, "z", 0, f, "F", 0, d, "b", 0, r, "D", 0, n, "v", 0, u, "G", 0, s, "f", 0, c, "g", 0, o, "E", 0, h, "J", 0, i, "H", 0, l])
}, 715490, e => {
 "use strict";
 e.s(["U", () => i, "s", () => r]);
 var t = e.i(606214);
 e.i(294748), e.i(532749), e.i(734976);
 let r = (0, t.g)(!1),
  i = (0, t.g)([]);
 (0, t.g)(void 0)
}, 734976, e => {
 "use strict";
 var t = e.i(606214),
  r = e.i(330436);
 let i = (0, t.g)({
   height: void 0,
   width: void 0
  }),
  n = (0, t.g)({
   mode: "none"
  });
 r.f && (i.debugLabel = "mediaControlBarDimensionsAtom", n.debugLabel = "transcriptScrollRequestAtom"), e.s(["K", 0, i, "S", 0, n])
}, 76988, e => {
 "use strict";
 var t = e.i(376217),
  r = e.i(569597),
  i = e.i(824504),
  n = e.i(146524);
 e.i(715490);
 var a = e.i(532749);
 e.i(582307), e.s(["f", 0, function(e) {
  let i = (0, t.d)();
  return {
   setAccessRequest: (0, n.useCallback)(t => {
    i.setQueryData(["speech", e], e => e ? (0, r.o)(e, e => {
     e.access_request = {
      is_pending: t
     }
    }) : e)
   }, [e, i])
  }
 }, "V", 0, function(e) {
  let r = (0, t.d)();
  return {
   setBubbles: (0, n.useCallback)(t => {
    r.setQueryData(["speech", e], e => e ? {
     ...e,
     transcripts: t
    } : e)
   }, [r, e])
  }
 }, "G", 0, function(e) {
  let i = (0, t.d)();
  return {
   setFolder: (0, n.useCallback)(t => {
    i.setQueryData(["speech", e], e => e ? (0, r.o)(e, e => {
     e.folder = t
    }) : e)
   }, [i, e])
  }
 }, "S", 0, function(e) {
  let i = (0, t.d)();
  return {
   setRating: (0, n.useCallback)(t => {
    i.setQueryData(["speech", e], e => e ? (0, r.o)(e, e => {
     e.latest_rating = t
    }) : e)
   }, [i, e])
  }
 }, "Y", 0, function(e) {
  let i = (0, t.d)();
  return {
   setRematchFinished: (0, n.useCallback)(t => {
    i.setQueryData(["speech", e], e => e ? (0, r.o)(e, e => {
     e.rematch_finished = t
    }) : e)
   }, [i, e])
  }
 }, "A", 0, function(e) {
  let i = (0, t.d)();
  return {
   addSharedEmail: (0, n.useCallback)((t, n, a, s = "collaborate") => {
    i.setQueryData(["speech", e], e => e ? (0, r.o)(e, e => {
     e.shared_emails?.some(e => e.email === t) || (e.shared_emails || (e.shared_emails = []), e.shared_emails.push({
      id: -Date.now(),
      email: t,
      permission: s,
      shared_by: e.owner?.id ?? 0,
      speech_id: e.speech_id,
      speech_otid: e.otid,
      landing_offset: 0,
      note: null,
      user: {
       id: n,
       name: a,
       email: t,
       first_name: "",
       last_name: "",
       avatar_url: null
      }
     }))
    }) : e)
   }, [i, e]),
   removeSharedEmail: (0, n.useCallback)(t => {
    i.setQueryData(["speech", e], e => e ? (0, r.o)(e, e => {
     e.shared_emails && (e.shared_emails = e.shared_emails.filter(e => e.email !== t))
    }) : e)
   }, [i, e])
  }
 }, "X", 0, function(e) {
  let i = (0, t.d)();
  return {
   addSharedGroup: (0, n.useCallback)((t, n = !0) => {
    i.setQueryData(["speech", e], e => e ? (0, r.o)(e, e => {
     if (e.non_member_shared_groups && (e.non_member_shared_groups = e.non_member_shared_groups.filter(e => e.group.id !== t.group.id)), e.shared_groups && (e.shared_groups = e.shared_groups.filter(e => e.group.id !== t.group.id)), n) {
      e.shared_groups || (e.shared_groups = []), e.shared_groups.push(t);
      return
     }
     e.non_member_shared_groups || (e.non_member_shared_groups = []), e.non_member_shared_groups.push(t)
    }) : e)
   }, [i, e]),
   removeSharedGroup: (0, n.useCallback)(t => {
    i.setQueryData(["speech", e], e => e ? (0, r.o)(e, e => {
     e.shared_groups && (e.shared_groups = e.shared_groups.filter(e => e.group.id !== t)), e.non_member_shared_groups && (e.non_member_shared_groups = e.non_member_shared_groups.filter(e => e.group.id !== t))
    }) : e)
   }, [i, e])
  }
 }, "j", 0, function(e) {
  let s = (0, t.d)(),
   o = "editing" === (0, i.y)(a.b);
  return {
   setSpeaker: (0, n.useCallback)((t, i) => {
    s.setQueryData(["speech", e], e => (0, r.o)(e, e => {
     let r = e.transcripts.find(e => e.uuid === t);
     r && (r.speaker_id = i?.id ?? 0, i && !e.speakers.find(e => e.id === i.id) && e.speakers.push(i), o || !r.speaker_model_label || r.speaker_edited_at || e.transcripts.filter(e => e.speaker_model_label === r.speaker_model_label && !e.speaker_id && e.uuid !== t).forEach(e => {
      e.speaker_id = i?.id ?? 0, e.rematch_finished = !1
     }))
    }))
   }, [s, e, o]),
   renameSpeaker: (0, n.useCallback)((t, i) => {
    s.setQueryData(["speech", e], e => (0, r.o)(e, e => {
     let r = e?.speakers?.find(e => e.id === t);
     r && (r.speaker_name = i)
    }))
   }, [s, e])
  }
 }, "Q", 0, function(e) {
  let i = (0, t.d)();
  return {
   setTimecodeOffset: (0, n.useCallback)((t, n, a) => {
    let s = (3600 * (Number.parseInt(t, 10) || 0) + 60 * (Number.parseInt(n, 10) || 0) + (Number.parseInt(a, 10) || 0)) * 1e3;
    i.setQueryData(["speech", e], e => e ? (0, r.o)(e, e => {
     e.timecode_offset = s
    }) : e)
   }, [i, e]),
   resetTimecodeOffset: (0, n.useCallback)(() => {
    i.setQueryData(["speech", e], e => e ? (0, r.o)(e, e => {
     e.timecode_offset = null
    }) : e)
   }, [i, e])
  }
 }])
}, 904698, e => {
 "use strict";
 e.s(["f", 0, function(e) {
  let {
   duration: t,
   seekable: r
  } = e;
  return !!Number.isFinite(t) && !(t <= 1) && (0 === r.length || r.end(r.length - 1) < t - 1)
 }])
}, 540987, e => {
 "use strict";
 var t = e.i(847735),
  r = e.i(678300),
  i = e.i(854456);

 function n(e) {
  let t = Math.max(0, Math.min(e ?? 0, 2));
  return "  ".repeat(t)
 }

 function a(e) {
  return e.replace(/\n+/g, " ")
 }

 function s(e) {
  let s = [],
   o = [],
   c = null,
   l = 0;

  function u() {
   o.length && (s.push(o.join("\n")), o = []), c = null
  }
  for (let d of Array.isArray(e) ? e : []) {
   let e = (0, i.X)(d);
   if (e) switch (e.kind) {
    case "heading":
     u(), s.push(`${"#".repeat(e.level)} ${a(e.body)}`.trimEnd());
     break;
    case "paragraph": {
     u();
     let r = (0, t.G)(e.body).body.trim();
     r && s.push(r);
     break
    }
    case "list_item": {
     let t = n(e.indent_level);
     if ("ordered" === e.list_type) {
      let r = `o${e.indent_level}`;
      l = r === c ? l + 1 : 1, c = r, o.push(`${t}${l}. ${a(e.body)}`.trimEnd())
     } else c = null, o.push(`${t}- ${a(e.body)}`.trimEnd());
     break
    }
    case "action_item":
     c = null, o.push(function(e) {
      let {
       item: t
      } = e, r = t.completed ? "[x]" : "[ ]", i = t.assignee?.display_name ? ` (@${t.assignee.display_name})` : "";
      return `${n(e.indent_level)}- ${r} ${a(t.title)}${i}`.trimEnd()
     }(e));
     break;
    case "chart":
     u(), s.push(function(e) {
      let t = ["", ...e.datasets.map(e => e.label)],
       r = e.labels.map((t, r) => [t, ...e.datasets.map(e => String(e.data[r] ?? ""))]),
       i = [t, t.map(() => "---"), ...r].map(e => `| ${e.join(" | ")} |`).join("\n");
      return e.title ? `**${e.title}**

${i}` : i
     }(e.chart));
     break;
    case "database":
     u(), s.push((0, r.Y)(e.database))
   }
  }
  return u(), s.join("\n\n").trim()
 }
 e.s(["w", 0, function(e) {
  return s(e.spans)
 }, "v", 0, s])
}, 508881, e => {
 "use strict";
 var t = e.i(832531),
  r = e.i(514887),
  i = e.i(156364);
 e.s(["f", 0, function({
  speechOtid: e,
  isSummaryFinished: n,
  enabled: a = !0
 }) {
  let s = (0, i.f)(),
   o = a && s,
   {
    data: c,
    error: l
   } = (0, t.f)({
    ...(0, r.J)(e),
    enabled: o && !!e
   }),
   u = c?.canvas_document ?? void 0,
   d = c?.status === "completed" && !!u;
  return {
   canvasDocument: u,
   canvasReady: d,
   shouldUseCanvasCopy: o && !(0, r.L)({
    canvasData: c,
    error: l,
    isSummaryGenerating: !n
   })
  }
 }])
}, 197842, e => {
 "use strict";
 var t = e.i(472293);
 let r = ["contacts"];
 e.s(["f", 0, function(e) {
  return {
   queryKey: r,
   queryFn: async () => (await (0, t._w)({
    throwOnError: !0
   })).data,
   ...e
  }
 }])
}, 917937, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(965296);

 function i({
  pageParam: e,
  includeLastLoadSpeechId: t
 }) {
  return e ? {
   last_load_ts: e.lastLoadTS,
   modified_after: e.lastModifiedTS,
   ...t && e.lastLoadSpeechId ? {
    last_load_speech_id: e.lastLoadSpeechId
   } : {}
  } : {}
 }

 function n(e) {
  if (e?.end_of_list) return;
  let t = e.speeches.at(-1)?.speech_id;
  return {
   lastLoadTS: e.last_load_ts,
   lastModifiedTS: e.last_modified_at,
   ...t ? {
    lastLoadSpeechId: t
   } : {}
  }
 }
 let a = ["available_speeches"],
  s = ["available_speeches_recent"],
  o = 5 * r.I;
 e.s(["K", 0, a, "R", 0, n, "z", 0, i, "W", 0, function({
  pageSize: e = 6,
  selectedDateKey: r = null,
  initialPageParam: s = null,
  includeLastLoadSpeechId: o = !1,
  select: c,
  onFetchSpeeches: l
 } = {}) {
  let u = async ({
   pageParam: r
  }) => {
   let n = {
     funnel: "home_feed",
     source: "home",
     speech_metadata: !0,
     use_serializer: "HomeFeedSpeechWithoutSharedGroupsSerializer",
     page_size: e,
     ...i({
      pageParam: r,
      includeLastLoadSpeechId: o
     })
    },
    a = await (0, t.va)({
     query: n,
     throwOnError: !0
    });
   return {
    speeches: a.data.speeches,
    end_of_list: a.data.end_of_list,
    last_load_ts: a.data.last_load_ts,
    last_modified_at: a.data.last_modified_at
   }
  };
  return {
   queryKey: [...a, {
    pageSize: e,
    selectedDateKey: r
   }],
   queryFn: l ?? u,
   initialPageParam: s,
   getNextPageParam: n,
   select: c,
   staleTime: 0,
   refetchOnWindowFocus: !1,
   refetchOnReconnect: !0
  }
 }, "v", 0, function({
  lastModifiedTS: e,
  pageSize: i = 6,
  selectedDateKey: n = null,
  desktopForeground: a,
  useSerializer: c = "HomeFeedSpeechWithoutSharedGroupsSerializer"
 }) {
  let l = r.I;
  return "unselected" === a && (l = !1), "unfocused" === a && (l = o), {
   queryKey: [...s, {
    pageSize: i,
    selectedDateKey: n
   }],
   queryFn: async () => e ? (await (0, t.va)({
    query: {
     funnel: "home_feed",
     source: "home",
     speech_metadata: !0,
     use_serializer: c,
     modified_after: e
    },
    throwOnError: !0
   })).data.speeches : [],
   enabled: !!e,
   refetchInterval: l,
   refetchOnWindowFocus: void 0 === a,
   refetchOnReconnect: !0,
   staleTime: 0
  }
 }, "L", 0, s])
}, 202842, e => {
 "use strict";
 var t = e.i(472293);
 let r = e.i(965296).I;
 e.s(["f", 0, function(e) {
  return {
   queryKey: ["language-reprocessing-status", e],
   staleTime: r,
   queryFn: async () => (await (0, t.EE)({
    query: {
     speech_id: e
    },
    throwOnError: !0
   })).data.language_reprocessing_status
  }
 }])
}, 682543, 161152, e => {
 "use strict";
 var t = e.i(376217),
  r = e.i(569597),
  i = e.i(824504),
  n = e.i(146524);
 e.i(715490);
 var a = e.i(532749),
  s = e.i(909112);

 function o(e, ...t) {
  return (0, n.useMemo)(() => e(...t), [e, ...t])
 }
 e.s(["f", 0, o], 161152), e.s(["f", 0, function(e) {
  let {
   otid: c
  } = e, l = (0, t.d)(), u = o(s.g, c), d = (0, i.y)(a.G);
  return (0, n.useCallback)(e => {
   let t = () => {
    var t;
    return t = u.queryKey, void l.setQueryData(t, t => t ? (0, r.o)(t, t => {
     if ("delete" === e.action) {
      let r = new Set(e.annotations.map(e => e.uuid));
      t.annotations = (t.annotations || []).filter(e => !r.has(e.uuid));
      return
     }
     let r = t.annotations || [];
     for (let t of e.annotations) {
      let e = r.findIndex(e => e.uuid === t.uuid); - 1 === e ? r.push(t) : r[e] = t
     }
     t.annotations = r
    }) : t)
   };
   d?.otid === c ? d.run(t) : t()
  }, [c, l, d, u])
 }], 682543)
}, 71679, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(491482),
  i = e.i(376217);
 e.s(["f", 0, function(e = {}) {
  let {
   onSuccess: n,
   onError: a
  } = e, s = (0, i.d)();
  return (0, r.f)({
   mutationFn: async ({
    speechOtid: e,
    sessionId: r,
    waitForEditComplete: i
   }) => (await (0, t.WJ)({
    body: {
     speech_otid: e,
     ...r && {
      session_id: r
     },
     ...void 0 !== i && {
      wait_for_edit_complete: i
     }
    },
    throwOnError: !0
   })).data,
   onSuccess: (e, {
    speechOtid: t
   }) => {
    s.invalidateQueries({
     queryKey: ["canvas", t]
    }), n?.()
   },
   onError: a
  })
 }])
}, 63824, e => {
 "use strict";
 var t = e.i(472293);
 e.s(["f", 0, function(e, r = {}) {
  return {
   ...r,
   queryKey: ["speech-pending-requests", e],
   queryFn: async () => (await (0, t.mj)({
    query: {
     otid: e
    },
    throwOnError: !0
   })).data
  }
 }])
}, 337989, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(965296),
  i = e.i(672522);
 let n = ["user/workspace"];
 e.s(["f", 0, function({
  enabled: e
 } = {}) {
  return {
   queryKey: n,
   queryFn: async () => {
    let {
     data: e
    } = await t.M4({
     throwOnError: !0
    });
    return e.user
   },
   staleTime: r.H,
   enabled: !1 !== (0, i.f)() && e
  }
 }])
}, 574648, e => {
 "use strict";
 var t = e.i(606214),
  r = e.i(330436);
 let i = (0, t.g)(null);
 r.f && (i.debugLabel = "microsoftObjectAtom"), e.s(["f", 0, i])
}, 230113, e => {
 "use strict";
 var t = e.i(606214),
  r = e.i(330436);
 let i = (0, t.g)({
  google: !1,
  microsoft: !1,
  apple: !1,
  googleDrivePicker: !1
 });
 r.f && (i.debugLabel = "scriptLoadStateAtom"), e.s(["f", 0, i])
}, 627300, e => {
 "use strict";
 var t = e.i(606214),
  r = e.i(230600),
  i = e.i(330436);
 let n = (0, r.f)(e => (0, t.g)(null)),
  a = (0, t.g)(null, (e, t, r) => {
   let {
    otid: i,
    status: a
   } = r;
   t(n(i), a)
  });
 i.f && (a.debugLabel = "updateFreemiumAtom"), e.s(["S", 0, n, "$", 0, a])
}, 747899, e => {
 "use strict";
 var t = e.i(606214),
  r = e.i(230600),
  i = e.i(330436);
 let n = (0, r.f)(e => (0, t.g)({})),
  a = (0, t.g)(null, (e, t, r) => {
   let {
    otid: i,
    presence: a
   } = r;
   t(n(i), e => e[a.viewer_id] ? e : {
    ...e,
    [r.presence.viewer_id]: r.presence
   })
  }),
  s = (0, t.g)(null, (e, t, r) => {
   let {
    otid: i,
    presence: a
   } = r;
   t(n(i), e => {
    let t = {
     ...e
    };
    return delete t[a.viewer_id], t
   })
  });
 i.f && (a.debugLabel = "addLiveViewerAtom", s.debugLabel = "removeLiveViewerAtom"), e.s(["M", 0, a, "k", 0, n, "l", 0, s])
}, 450704, e => {
 "use strict";
 var t = e.i(832531),
  r = e.i(469171),
  i = e.i(822273),
  n = e.i(202842),
  a = e.i(137015),
  s = e.i(704879),
  o = e.i(39050);
 e.s(["f", 0, function(e) {
  let c = (0, r.f)("manual_language_reprocessing_banner"),
   {
    data: l
   } = (0, i.t)(e, ["speech_id", "language", "owner", "can_edit", "process_finished", "access_status", "block_audio_display_data_retention"]),
   u = (0, a.f)(l),
   {
    liveStatus: d,
    isLive: f
   } = (0, s.f)({
    otid: e
   }),
   h = l?.speech_id,
   {
    data: p
   } = (0, t.f)({
    ...(0, n.f)(String(h ?? "")),
    enabled: c && u && !!h
   }),
   m = p?.status === "reprocessing_in_progress" || p?.status === "reprocessing_in_progress_language_mismatch";
  return {
   speech: l,
   speechId: h,
   isReprocessingExperimentEnabled: c,
   isOwner: u,
   isLive: f,
   liveStatus: d,
   isProcessFinished: !!l?.process_finished && !m,
   isArchived: l?.access_status === 0,
   canEdit: !!l?.can_edit,
   audioRetentionBlocked: (0, o.f)(l)
  }
 }])
}, 572190, 10558, e => {
 "use strict";
 var t = e.i(822273),
  r = e.i(137015),
  i = e.i(704879),
  n = e.i(25483);
 e.s(["f", 0, function(e) {
  let {
   data: a
  } = (0, t.t)(e, ["speech_id", "owner", "can_edit", "language", "block_transcript_display_data_retention", "summary_language", "resolved_summary_language"]), s = (0, r.f)(a), {
   isLive: o
  } = (0, i.f)({
   otid: e
  });
  return {
   speech: a,
   speechId: a?.speech_id,
   summaryLanguage: a?.summary_language,
   resolvedSummaryLanguage: a?.resolved_summary_language,
   isOwner: s,
   isLive: o,
   canEdit: !!a?.can_edit,
   dataRetentionBlocked: (0, n.l)(a)
  }
 }], 572190);
 var a = e.i(888009),
  s = e.i(165123);
 async function o(t) {
  return (0, s.G)(async ({
   done: r
  }) => {
   let {
    ChangeSummaryLanguageModal: i
   } = await e.A(435917);
   return (0, a.jsx)(i, {
    ...t,
    done: r
   })
  })
 }
 e.s(["f", 0, o], 10558)
}, 137015, e => {
 "use strict";
 var t = e.i(408568);
 e.s(["f", 0, function(e) {
  let r = (0, t.f)();
  return void 0 !== r && e?.owner?.id === r
 }])
}, 582307, e => {
 "use strict";
 var t = e.i(569597),
  r = e.i(427907);
 e.s(["V", 0, function(e, r, i) {
  let n = "string" == typeof i ? Number(i) : i;
  e.setQueryData(r, e => e ? (0, t.o)(e, e => {
   e.images = (e.images || []).filter(e => e.id !== n)
  }) : e)
 }, "G", 0, function(e, i, n) {
  e.setQueryData(i, e => e ? (0, t.o)(e, e => {
   let t = (e.images || []).filter(e => e.id !== n.id);
   t.push({
    ...n,
    image_url: (0, r.$)(n.image_url)
   }), e.images = t
  }) : e)
 }])
}, 408568, e => {
 "use strict";
 var t = e.i(832531),
  r = e.i(534992);
 e.s(["f", 0, function() {
  let {
   data: e
  } = (0, t.f)((0, r.G)());
  return e?.user?.id ?? e?.userid
 }])
}, 218953, e => {
 "use strict";
 var t = e.i(146524);
 e.s(["f", 0, function(e, r) {
  let i = (0, t.useRef)(void 0),
   n = (0, t.useRef)(e),
   a = r?.(n.current, e);
  return (null != a ? a : e === n.current) || (i.current = n.current, n.current = e), i.current
 }])
}, 654986, e => {
 "use strict";
 var t = e.i(922813),
  r = e.i(593225),
  i = e.i(562208);
 let n = {
  profile: "https://graph.microsoft.com/User.Read",
  calendar: "https://graph.microsoft.com/Calendars.Read",
  contacts: "https://graph.microsoft.com/Contacts.Read",
  chat: "https://graph.microsoft.com/Chat.Read",
  calendar_write: "https://graph.microsoft.com/Calendars.ReadWrite",
  onlinemeeting_write: "https://graph.microsoft.com/OnlineMeetings.ReadWrite",
  offline_access: "offline_access",
  openid: "openid"
 };
 class a extends Error {
  constructor() {
   super("Missing Microsoft OAuth key. Check the environment variables.")
  }
 }
 async function s(e, r, n, s) {
  if (!s) throw new a;
  if (e) return e;
  let o = {
    auth: {
     clientId: s,
     authority: "https://login.microsoftonline.com/common",
     redirectUri: `${location.origin}/${i.H.SIGNIN}`
    },
    cache: {
     storeAuthStateInCookie: !0,
     cacheLocation: "localStorage"
    }
   },
   c = new t.f(o);
  return await c.initialize(), r(c), n(e => ({
   ...e,
   microsoft: !0
  })), c
 }
 e.s(["z", 0, ["profile", "offline_access", "openid"], "W", 0, class extends Error {
  popupAuthError;
  cause;
  name;
  constructor(e, t) {
   super(r.v[e]), this.popupAuthError = e, this.cause = t, this.name = "FailedMicrosoftAuth"
  }
 }, "k", 0, ["profile", "offline_access", "openid", "calendar"], "j", 0, n, "B", 0, a, "Z", 0, class extends Error {
  name = "MissingPublicClientApplicationInstanceError";
  message = "Was expecting a Microsoft PublicClientApplication instance."
 }, "c", 0, s, "K", 0, function(e) {
  return e.map(e => n[e])
 }])
}, 876126, e => {
 "use strict";
 var t = e.i(469171),
  r = e.i(836456);
 e.s(["f", 0, function(e) {
  let i = (0, t.f)(r.s);
  return (0, r.v)(e, i)
 }])
}]);

//# sourceMappingURL=1ucdjkwrxn68g.js.map