(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 182912, e => {
 "use strict";
 var t = e.i(61433);
 e.s(["f", () => t.f])
}, 318411, e => {
 "use strict";
 var t = e.i(606214),
  i = e.i(108186),
  s = e.i(230600),
  a = e.i(878620);
 let n = (0, s.f)(e => (0, i.N)(`live-assist-auto-tips-enabled-${e}`, !0)),
  r = (0, s.f)(e => {
   let i = (0, a.S)(e);
   return (0, t.g)(e => {
    let t = e(i);
    return "object" == typeof t && null !== t && "type" in t && "agent_session_live_card" === t.type && "message" in t ? t : null
   })
  });
 e.s(["T", 0, r, "M", 0, n], 318411)
}, 724153, e => {
 "use strict";
 let t = new Map,
  i = new Map,
  s = new Map;

 function a(e) {
  for (let t of s.get(e) ?? []) t()
 }

 function n(e) {
  t.delete(e) && a(e)
 }
 e.s(["X", 0, function(e, s) {
  let a = t.get(e);
  a?.targetSessionUuid === s ? a.resolve() : i.set(e, {
   sessionUuid: s,
   confirmedAt: Date.now()
  })
 }, "j", 0, function(e, s) {
  let r = i.get(e);
  if (r?.sessionUuid === s && Date.now() - r.confirmedAt <= 1e4) return i.delete(e), Promise.resolve();
  let u = t.get(e);
  return u && u.resolve(), new Promise((i, r) => {
   let u = setTimeout(() => {
    n(e), r(Error("Timed out waiting for agent hot-swap confirmation"))
   }, 6e4);
   t.set(e, {
    targetSessionUuid: s,
    timeout: u,
    resolve: () => {
     clearTimeout(u), n(e), i()
    },
    reject: r
   }), a(e)
  })
 }])
}, 206232, e => {
 "use strict";
 var t = e.i(606214),
  i = e.i(230600),
  s = e.i(536142);
 let a = (0, i.f)(e => (0, t.g)(null));
 e.s(["r", 0, function(e, t) {
  return t && e !== s.T.OTTER_VA
 }, "g", 0, function(e, t) {
  if ("CHECKOFF" === t.action) return {
   type: "live_assist",
   payload: {
    action: t.action,
    checkoff: {
     agentSessionUuid: e,
     objectiveId: t.objectiveId,
     status: t.status.toUpperCase(),
     source: "USER"
    }
   }
  };
  let i = t.action.toLowerCase();
  return {
   type: "live_assist",
   payload: {
    action: t.action,
    [i]: {
     agentSessionUuid: e
    }
   }
  }
 }, "f", 0, a])
}, 549205, e => {
 "use strict";
 var t = e.i(316057),
  i = e.i(491969),
  s = e.i(472293),
  a = e.i(491482),
  n = e.i(376217),
  r = e.i(824504),
  u = e.i(592116),
  o = e.i(146524),
  c = e.i(337602),
  l = e.i(469171),
  d = e.i(909112),
  f = e.i(724153),
  _ = e.i(206232),
  y = e.i(950064);
 e.s(["r", 0, function({
  speechOtid: e
 }) {
  let c = (0, n.d)(),
   l = (0, u.r)("conversation.live_assist"),
   p = (0, r.y)((0, _.f)(e)),
   g = (0, a.f)({
    mutationKey: ["live-assist/start", e],
    mutationFn: async t => {
     if (t) {
      let i = await (0, s.sq)({
       path: {
        speech_otid: e
       },
       body: {
        agent_uuid: t
       }
      });
      if (i.response?.status === 409) {
       if ("OK" !== (await (0, s.Am)({
         path: {
          speech_otid: e
         },
         body: {
          agent_uuid: t
         },
         throwOnError: !0
        })).data.status) throw Error("Failed to reload live assist");
       await c.invalidateQueries({
        queryKey: (0, d.g)(e).queryKey
       })
      } else {
       if (i.error) throw Error("Failed to create live assist");
       let t = i.data?.agent_session;
       if (!t?.uuid) throw Error("Live Assist response is missing session");
       await c.cancelQueries({
        queryKey: (0, d.g)(e).queryKey
       }), c.setQueryData((0, d.g)(e).queryKey, e => e ? {
        ...e,
        agent_session: t
       } : e), c.invalidateQueries({
        queryKey: (0, d.g)(e).queryKey
       })
      }
     }
     return c.getQueryData((0, d.g)(e).queryKey)?.agent_session?.uuid
    },
    onSuccess: () => c.invalidateQueries({
     queryKey: (0, y.j)(e)
    }),
    onError: () => {
     (0, t.a)((0, o.createElement)(i.F, {
      description: l("error_toast.action.start")
     }))
    }
   }),
   m = (0, a.f)({
    mutationFn: async e => {
     if (!p) throw Error("Live Assist session socket is not ready");
     p({
      action: {
       live_assist_enable: "ENABLE",
       live_assist_disable: "DISABLE",
       live_assist_generate: "GENERATE"
      } [e]
     })
    }
   }),
   v = (0, a.f)({
    mutationFn: async t => {
     let i = await (0, s.Am)({
      path: {
       speech_otid: e
      },
      body: {
       agent_uuid: t
      }
     });
     if (i.error || i.data?.status !== "OK") throw Error("Failed to reload live assist agent");
     let a = i.data;
     if (!a.agent_session_uuid) throw Error("Reload response did not include an agent session UUID");
     return await (0, f.j)(e, a.agent_session_uuid), a
    },
    onMutate: async () => {
     let t = (0, y.j)(e);
     await c.cancelQueries({
      queryKey: t
     });
     let i = c.getQueriesData({
      queryKey: t
     });
     return c.setQueriesData({
      queryKey: t
     }, e => e?.agent_session ? {
      ...e,
      agent_session: {
       ...e.agent_session,
       live_assist_status: "joining"
      }
     } : e), {
      previousQueries: i
     }
    },
    onError: (e, s, a) => {
     for (let [e, t] of a?.previousQueries ?? []) c.setQueryData(e, t);
     (0, t.a)((0, o.createElement)(i.F, {
      description: l("error_toast.action.reload")
     }))
    }
   }),
   h = (0, a.f)({
    mutationFn: async ({
     objectiveId: e,
     status: t
    }) => {
     if (!p) throw Error("Live Assist session socket is not ready");
     p({
      action: "CHECKOFF",
      objectiveId: e,
      status: t
     })
    },
    onSuccess: (t, {
     objectiveId: i,
     status: s
    }) => {
     c.setQueriesData({
      queryKey: (0, y.j)(e)
     }, e => (0, y.M)(e, [{
      id: i,
      status: s
     }]))
    },
    onError: () => {
     (0, t.a)((0, o.createElement)(i.F, {
      description: l("error_toast.action.objective_update")
     }), {
      duration: 5e3
     })
    }
   }),
   b = (0, o.useCallback)(e => m.mutate("live_assist_enable", e), [m.mutate]),
   w = (0, o.useCallback)(e => g.mutate(e), [g.mutate]),
   k = (0, o.useCallback)(e => m.mutate("live_assist_disable", e), [m.mutate]),
   K = (0, o.useCallback)(e => m.mutate("live_assist_generate", e), [m.mutate]),
   q = (0, o.useCallback)(e => v.mutate(e), [v.mutate]),
   E = (0, o.useCallback)((e, t, i) => h.mutate({
    objectiveId: e,
    status: t
   }, i), [h.mutate]),
   S = !!p;
  return {
   start: w,
   enable: S ? b : null,
   disable: S ? k : null,
   generate: S ? K : null,
   checkoff: S ? E : null,
   hotSwap: q,
   isActionPending: m.isPending,
   isStarting: g.isPending,
   isHotSwapping: v.isPending,
   isCheckoffPending: h.isPending
  }
 }, "F", 0, function(e) {
  let t = !!(0, c.useConfig)("SESSION_SERVER_WS_URL");
  return {
   shouldUseSessionSocket: t,
   isMultiAgentEnabled: (0, l.f)("live_assist_multi_agent") && t,
   areAdHocActionsEnabled: (0, _.r)(e, t)
  }
 }])
}, 950064, e => {
 "use strict";
 var t = e.i(472293),
  i = e.i(957674),
  s = e.i(832531);
 let a = (e, t) => ["live-assist", e, t];
 e.s(["i", 0, a, "j", 0, e => ["live-assist", e], "M", 0, function(e, t) {
  if (!e?.objectives) return e;
  let i = new Map(t.map(e => [e.id, e.status])),
   s = e.objectives.objectives,
   a = s.map(e => {
    let t = i.get(e.id);
    return null == t || t === e.status ? e : {
     ...e,
     status: t
    }
   });
  return a.every((e, t) => e === s[t]) ? e : {
   ...e,
   objectives: {
    ...e.objectives,
    objectives: a
   }
  }
 }, "n", 0, function(e, t) {
  return e?.agent_session && e.agent_session.uuid !== t ? {
   ...e,
   agent_session: {
    ...e.agent_session,
    uuid: t
   }
  } : e
 }, "F", 0, function({
  speechOtid: e,
  agentSessionUuid: n,
  enabled: r = !0
 }) {
  let u = (0, i.Z)({
   filters: {
    mutationKey: ["live-assist/start", e],
    status: "success"
   },
   select: e => e.state.data === n
  }).some(Boolean);
  return (0, s.f)({
   queryKey: a(e, n),
   queryFn: async () => {
    let i = await (0, t.Zr)({
     path: {
      speech_otid: e
     },
     query: {
      agent_session_uuid: n
     }
    });
    if (i.error || !i.data) throw Error("Failed to load live assist");
    return i.data
   },
   enabled: r && !!e && !!n,
   select: e => u && e.agent_session?.live_assist_status === "awaiting_user_start" ? {
    ...e,
    agent_session: {
     ...e.agent_session,
     live_assist_status: "joining"
    }
   } : e,
   staleTime: 0,
   refetchOnWindowFocus: !0,
   refetchOnMount: "always"
  })
 }])
}, 752050, 455150, e => {
 "use strict";
 var t = e.i(38697);
 let i = {
   RAW: "note",
   ENHANCED: "enhanced_note",
   OVERVIEW: "private_canvas"
  },
  s = [i.RAW, i.ENHANCED, i.OVERVIEW];
 async function a(e, s = i.RAW) {
  let n = await (0, t.f)("get_note", {
   queryParams: {
    speech_otid: e,
    note_type: s
   }
  });
  if (!n.ok) throw Error(`Failed to fetch note (${n.status})`);
  let r = await n.json();
  return {
   note: r.note ?? null,
   generationStatus: r.generation_status ?? null
  }
 }
 async function n(e, s, a = i.RAW) {
  let r = await (0, t.f)("set_note", {
   method: "POST",
   headers: {
    "Content-Type": "application/x-www-form-urlencoded"
   },
   body: new URLSearchParams({
    speech_otid: e,
    spans: JSON.stringify(s),
    note_type: a
   }).toString()
  });
  if (!r.ok) throw Error(`Failed to save note (${r.status})`);
  return await r.json()
 }
 async function r(e) {
  let i = await (0, t.f)("generate_enhanced_note", {
   method: "POST",
   headers: {
    "Content-Type": "application/x-www-form-urlencoded"
   },
   body: new URLSearchParams({
    speech_otid: e
   }).toString()
  });
  if (!i.ok) throw Error(`Failed to generate enhanced note (${i.status})`);
  return await i.json()
 }
 async function u(e) {
  let i = await (0, t.f)("generate_private_canvas", {
   method: "POST",
   headers: {
    "Content-Type": "application/x-www-form-urlencoded"
   },
   body: new URLSearchParams({
    speech_otid: e
   }).toString()
  });
  if (!i.ok) throw Error(`Failed to generate private canvas (${i.status})`);
  return await i.json()
 }

 function o(e) {
  if (!e) return [];
  if ("string" != typeof e.spans) return e.spans;
  try {
   return JSON.parse(e.spans)
  } catch {
   return []
  }
 }
 let c = /^([-*_])(\s*\1){2,}$/;

 function l(e, t = i.RAW, s = {}) {
  return {
   refetchInterval: e => e.state.data?.generationStatus === "processing" && 5e3,
   ...s,
   queryKey: ["conversation-note", e, t],
   queryFn: () => a(e, t)
  }
 }
 e.s(["I", 0, s, "U", 0, i, "z", 0, r, "X", 0, u, "M", 0, a, "$", 0, function(e) {
  return o(e).some(e => {
   switch (e.kind) {
    case "heading":
    case "paragraph":
    case "list_item":
     var t;
     let i;
     return t = e.body, "" !== (i = t?.trim() ?? "") && !c.test(i);
    case "action_item":
     return !!e.item.title?.trim();
    case "html":
     return !!e.body?.replace(/<[^>]*>/g, "").trim();
    default:
     return !1
   }
  })
 }, "L", 0, o, "_", 0, n], 752050), e.s(["w", 0, function(e, t, i) {
  e.setQueryData(l(t, i).queryKey, e => ({
   note: e?.note ?? null,
   generationStatus: "processing"
  }))
 }, "A", 0, l], 455150)
}, 432736, 925542, 856329, 658013, 443251, 313857, 637252, e => {
 "use strict";
 var t = e.i(408491),
  i = e.i(376217),
  s = e.i(824504),
  a = e.i(146524);
 e.i(167058);
 var n = e.i(228127),
  r = e.i(909112),
  u = e.i(161152);
 let o = (0, t.$)("premeeting-agenda-brief.socket-update");
 e.s(["f", 0, function({
  otid: e
 }) {
  let t = (0, i.d)(),
   c = (0, s.y)(n.w) === e,
   l = (0, u.f)(r.g, e);
  return {
   syncPremeetingAgendaBrief: (0, a.useCallback)(async () => {
    if (!c) return;
    let e = t.getQueryData(l.queryKey);
    if (e?.calendar_meeting_id != null && !e.premeeting_agenda_brief) try {
     let {
      premeeting_agenda_brief: e
     } = await l.queryFn();
     if (!e) return;
     t.setQueryData(l.queryKey, t => t ? {
      ...t,
      premeeting_agenda_brief: e
     } : t)
    } catch (e) {
     o.error({
      eventName: "PremeetingAgendaBrief_SocketRefreshFailed",
      error: e
     })
    }
   }, [c, t, l])
  }
 }], 432736);
 var c = e.i(215435),
  l = e.i(899824),
  d = e.i(514887);
 e.s(["f", 0, function(e) {
  let {
   otid: t
  } = e, s = (0, i.d)(), n = (0, a.useRef)(!1);
  (0, a.useEffect)(() => {
   n.current = !1
  }, [t]);
  let r = (0, a.useCallback)(e => {
    let i = e.canvas_processing;
    i?.speech_otid && i.speech_otid !== t || (i?.is_complete ? n.current = !1 : i && !n.current && ((0, l.z)((0, c.Sw)({
     speechOTID: t
    })), n.current = !0), s.invalidateQueries({
     queryKey: (0, d.J)(t).queryKey
    }))
   }, [t, s]),
   u = (0, a.useCallback)(e => {
    e.speech_otid === t && (n.current = !1, s.invalidateQueries({
     queryKey: (0, d.J)(t).queryKey
    }))
   }, [t, s]);
  return {
   syncCanvasActionItemCategorization: (0, a.useCallback)(e => {
    e.speech_otid === t && s.invalidateQueries({
     queryKey: (0, d.J)(t).queryKey,
     exact: !0
    })
   }, [t, s]),
   syncCanvasLocked: (0, a.useCallback)(e => {
    if (e.speech_otid !== t) return;
    let i = (0, d.J)(t).queryKey,
     a = s.getQueryData(i);
    null == a ? s.cancelQueries({
     queryKey: i
    }).then(() => s.invalidateQueries({
     queryKey: i
    })) : (s.cancelQueries({
     queryKey: i
    }), s.setQueryData(i, {
     ...a,
     canvas_locked: !0
    }))
   }, [t, s]),
   syncCanvasProcessing: r,
   syncNewCanvasVersion: u
  }
 }], 925542);
 var f = e.i(832531),
  _ = e.i(752050),
  y = e.i(455150),
  p = e.i(534992);
 e.s(["f", 0, function(e) {
  let t = (0, i.d)(),
   {
    data: s
   } = (0, f.f)((0, p.G)()),
   n = s?.user?.id ?? s?.userid;
  return {
   syncNewNoteVersion: (0, a.useCallback)(i => {
    i.speech_otid === e.otid && t.invalidateQueries({
     queryKey: (0, y.A)(e.otid, _.U.RAW).queryKey
    })
   }, [e.otid, t]),
   syncNewPrivateNoteVersion: (0, a.useCallback)(i => {
    var s;
    i.speech_otid === e.otid && null != n && i.user_id === n && (s = i.note_type, _.I.includes(s) && t.invalidateQueries({
     queryKey: (0, y.A)(e.otid, i.note_type).queryKey
    }))
   }, [n, e.otid, t])
  }
 }], 856329);
 var g = e.i(834521),
  m = e.i(917937);
 e.s(["f", 0, function(e) {
  let {
   otid: t
  } = e, n = (0, i.d)(), r = (0, s.F)((0, g.Y)(t)), u = (0, s.F)((0, g.z)(t)), o = (0, s.F)((0, g.j)(t)), c = (0, a.useRef)(!1);
  return (0, a.useEffect)(() => {
   c.current = !1
  }, [t]), {
   syncRegenerationStatus: (0, a.useCallback)(e => {
    let i = "finished" === e.abstract_summary,
     s = i && !c.current;
    void 0 !== e.abstract_summary && (c.current = i);
    let a = "finished" === e.action_item,
     l = "finished" === e.speech_outline,
     d = "finished" === e.insights,
     f = "finished" === e.custom_prompt;
    if (s && (n.invalidateQueries({
      queryKey: ["abstract-summary", t]
     }), n.invalidateQueries({
      queryKey: ["getAbstractSummaryCompare", t]
     }), n.invalidateQueries({
      queryKey: m.K
     }), n.invalidateQueries({
      queryKey: m.L
     })), a && n.invalidateQueries({
      queryKey: ["action-items", t]
     }), s || l || d) {
     let e = n.invalidateQueries({
      queryKey: ["speech", t]
     });
     s && e.finally(() => o(!1))
    }
    f && n.invalidateQueries({
     predicate: e => "speech/custom_prompt" === e.queryKey[0]
    }), n.invalidateQueries({
     queryKey: ["applied_speech_template", t]
    }), (i || a || l) && (r(!1), u(null))
   }, [t, n, r, u, o])
  }
 }], 658013);
 var v = e.i(582307);
 e.s(["f", 0, function(e) {
  let {
   otid: t
  } = e, s = (0, i.d)(), n = (0, u.f)(r.g, t);
  return {
   syncSpeechImageUpdate: (0, a.useCallback)(e => {
    (0, v.G)(s, n.queryKey, e)
   }, [n, s]),
   syncRemoveSpeechImageUpdate: (0, a.useCallback)(e => {
    (0, v.V)(s, n.queryKey, e)
   }, [n, s])
  }
 }], 443251);
 var h = e.i(569597);
 e.s(["f", 0, function(e) {
  let {
   otid: t
  } = e, s = (0, i.d)(), n = (0, u.f)(r.g, t);
  return {
   syncSpeechLiveStatusUpdate: (0, a.useCallback)(e => {
    s.setQueryData(n.queryKey, t => t ? (0, h.o)(t, t => {
     t.live_status = "finished" === e.status ? "ended" : e.status
    }) : t)
   }, [n, s])
  }
 }], 313857);
 var b = e.i(965296),
  w = e.i(469171),
  k = e.i(606214),
  K = e.i(230600),
  q = e.i(939477);
 let E = (0, K.f)(e => {
  let t = (0, k.g)(function() {
   let e, t, i = new Set,
    s = [];

   function a() {
    s.length && e && (e([...s]), s.length = 0, i.clear())
   }
   return {
    flushMutations: a,
    enqueueMutation: function(e) {
     if (null != e.index) {
      if (i.has(e.index)) return;
      i.add(e.index)
     }
     s.push(e), t && t()
    },
    configMutator: function(i) {
     let {
      mutator: s,
      throttleMs: n
     } = i;
     t?.flush(), e = s, t = (0, q.default)(a, n, {
      maxWait: n,
      leading: !0,
      trailing: !0
     })
    }
   }
  }());
  return t.onMount = e => () => {
   e(e => (e.flushMutations(), e))
  }, t
 });
 var S = e.i(143364),
  Q = e.i(804231);
 let C = (0, k.g)(null),
  F = (0, Q.f)({
   initialValue: null,
   onInit: (e, t) => {
    try {
     let e = window.PressureObserver;
     if (!e) return null;
     let i = new e(e => {
      let i = (0, S._)(e);
      i && t(C, i.state)
     });
     return i.observe("cpu", {
      sampleInterval: 5e3
     }).catch(() => {}), i
    } catch {
     return null
    }
   },
   onCleanup: (e, t, i) => {
    try {
     i?.disconnect()
    } catch {}
    return t(C, null), null
   }
  }),
  A = (0, k.g)(e => (e(F), e(C)));
 var P = e.i(410280),
  O = e.i(657034);
 let R = +b.d,
  T = 5 * b.d;
 e.s(["f", 0, function(e) {
  let {
   otid: t
  } = e, n = (0, i.d)(), o = (0, u.f)(r.g, t), {
   atom: c
  } = (0, O.f)(E, t), l = (0, w.g)("web_transcript_rolling_improvements", "enabled"), d = (0, s.y)(c), f = (0, P.f)(), _ = (0, s.y)(A), y = ("serious" === _ || "critical" === _) && l, p = (0, a.useCallback)(e => {
   d.enqueueMutation(e)
  }, [d]), g = (0, a.useCallback)(e => {
   n.setQueryData(o.queryKey, t => t ? (0, h.o)(t, t => {
    for (let i of e) ! function(e, t) {
     let i = e.transcripts;
     for (let e of t) {
      let t = i.find(t => t.uuid === e.uuid);
      if (t) {
       if (t.sig !== e.bs) continue;
       t.sig = e.sig, t.start_offset = e.start_offset, t.end_offset = e.end_offset, t.speaker_id = e.speaker_id, t.speaker_model_label = e.speaker_model_label, t.sdk_speaker = e.sdk_speaker, t.speaker_name = e.speaker_name
      } else t = {
       uuid: e.uuid,
       start_offset: e.start_offset,
       end_offset: e.end_offset,
       speaker_id: e.speaker_id,
       speaker_model_label: e.speaker_model_label,
       alignment: [],
       sig: e.sig,
       id: e.id,
       sdk_speaker: e.sdk_speaker,
       speaker_name: e.speaker_name
      }, i.push(t);
      for (let i of e.deletions) t.alignment.splice(i.begin, i.end - i.begin);
      for (let i of e.insertions) t.alignment.splice(i.at, 0, ...i.pieces.map(e => ({
       start: e.s / 1e3,
       end: e.e / 1e3,
       word: e.t,
       endOffset: 0,
       startOffset: 0
      })))
     }
     for (let e = i.length - 1; e >= 0; e--) 0 === i[e].alignment.length && i.splice(e, 1);
     i.sort((e, t) => e.start_offset - t.start_offset)
    }(t, i.speech_pieces.transcript_pieces), null != i.index && (t.pubsub_v2_index = i.index)
   }) : t)
  }, [o, n]);
  return (0, a.useEffect)(() => {
   d.configMutator({
    mutator: g,
    throttleMs: f ? y ? R : 200 : T
   })
  }, [f, y, d, g]), {
   syncSpeechTranscriptUpdate: p
  }
 }], 637252)
}, 602675, e => {
 "use strict";
 var t = e.i(472293),
  i = e.i(491482),
  s = e.i(376217),
  a = e.i(569597),
  n = e.i(146524),
  r = e.i(909112),
  u = e.i(161152);
 e.s(["f", 0, e => {
  let {
   otid: o,
   onSuccess: c,
   onError: l
  } = e, d = (0, s.d)(), f = (0, u.f)(r.g, o), _ = (0, n.useCallback)(e => {
   d.setQueryData(f.queryKey, t => t ? (0, a.o)(t, t => {
    let i = t.annotations.find(t => t.uuid === e.annotation_uuid);
    if (!i) return;
    let s = i.comments ?? [],
     a = s.findIndex(t => t.uuid === e.uuid); - 1 === a ? i.comments = [...s, e] : (s[a] = e, i.comments = s)
   }) : t)
  }, [f, d]), y = (0, i.f)({
   mutationFn: async ({
    annotation_uuid: e,
    text: i
   }) => (await (0, t.o8)({
    body: {
     annotation_uuid: e,
     text: i
    },
    throwOnError: !0
   })).data,
   onSuccess: e => {
    _(e.comment), c?.(e.comment)
   },
   onError: l
  });
  return {
   syncSpeechAnnotationComments: _,
   ...y
  }
 }])
}, 397555, 337412, e => {
 "use strict";
 var t = e.i(824504),
  i = e.i(146524),
  s = e.i(606214),
  a = e.i(230600),
  n = e.i(330436);
 let r = /^[-•] /gm,
  u = /^[-•]\s*$/;

 function o(e) {
  return !!e.trim() && !u.test(e)
 }
 let c = {
   uuid: "",
   loading: !1,
   error: !1,
   data: []
  },
  l = (0, a.f)(e => (0, s.g)(c)),
  d = (0, s.g)(null, (e, t, i) => {
   let {
    otid: s,
    uuid: a
   } = i;
   t(l(s), {
    uuid: a,
    loading: !0,
    error: !1,
    data: []
   })
  }),
  f = (0, s.g)(null, (e, t, i) => {
   let {
    otid: s,
    question_uuid: a,
    is_error: n,
    text: u
   } = i, c = l(s);
   e(c).uuid === a && t(c, n ? {
    uuid: a,
    loading: !1,
    error: !0,
    data: []
   } : {
    uuid: a,
    loading: !1,
    error: !1,
    data: u.replace(r, "").split("\n").filter(o)
   })
  }),
  _ = (0, s.g)(null, (e, t, i) => {
   t(l(i), c)
  });
 n.f && (d.debugLabel = "setTopicPreviewLoadingAtom", f.debugLabel = "updateTopicPreviewAtom", _.debugLabel = "clearTopicPreviewAtom"), e.s(["L", 0, _, "a", 0, d, "r", 0, l, "K", 0, f], 337412), e.s(["R", 0, function(e) {
  return "object" == typeof e && null !== e && "type" in e && "meeting_viewer_answer" === e.type
 }, "T", 0, function(e) {
  let {
   otid: s
  } = e, a = (0, t.F)(f);
  return {
   syncTopicPreviewUpdate: (0, i.useCallback)(e => {
    "OK" === e.status && a({
     otid: s,
     question_uuid: e.message.question_uuid,
     is_error: e.message.is_error,
     text: e.message.text
    })
   }, [s, a])
  }
 }], 397555)
}, 459865, e => {
 "use strict";
 var t = e.i(491482),
  i = e.i(376217),
  s = e.i(569597),
  a = e.i(824504),
  n = e.i(146524);
 e.i(715490);
 var r = e.i(532749),
  u = e.i(909112),
  o = e.i(161152),
  c = e.i(36240);
 e.s(["f", 0, ({
  otid: e,
  onSuccess: l,
  onError: d
 }) => {
  let f = (0, i.d)(),
   _ = (0, o.f)(u.g, e),
   y = (0, a.y)(r.G),
   p = (0, n.useCallback)((t, i) => {
    let a = () => {
     f.setQueryData(_.queryKey, e => e ? (0, s.o)(e, e => {
      let s = e.annotations.find(e => e.uuid === i);
      !s || s.comments && (s.comments = s.comments.filter(e => e.uuid !== t))
     }) : e)
    };
    y?.otid === e ? y.run(a) : a()
   }, [e, f, y, _]),
   g = (0, t.f)({
    mutationFn: async ({
     comment_uuid: e
    }) => {
     let t = new FormData;
     t.append("comment_uuid", e);
     let i = await fetch("/forward/api/v1/remove_comment", {
      method: "POST",
      body: t,
      headers: {
       "x-source": "recall-client",
       "x-csrftoken": (0, c.Z)("csrftoken") || ""
      }
     });
     if (!i.ok) throw Error(`Failed to remove comment: ${i.statusText}`);
     return await i.json()
    },
    onSuccess: (e, t) => {
     "OK" === e.status && p(t.comment_uuid, t.annotation_uuid), l?.(e)
    },
    onError: d
   });
  return {
   syncDeleteSpeechComment: p,
   ...g
  }
 }])
}, 266775, e => {
 "use strict";
 var t = e.i(606214);
 let i = (0, e.i(230600).f)(e => (0, t.g)(null)),
  s = (0, t.g)(null, (e, t, s) => {
   t(i(s.otid), s.receivedAt)
  });
 e.s(["s", 0, i, "j", 0, s])
}, 988726, e => {
 "use strict";
 var t = e.i(606214);
 let i = (0, e.i(230600).f)(e => (0, t.g)(null)),
  s = (0, t.g)(null, (e, t, s) => {
   let a = e(i(s.otid));
   a && a.index >= s.screenshot.index || t(i(s.otid), s.screenshot)
  });
 e.s(["G", 0, i, "w", 0, s])
}, 885524, e => {
 "use strict";
 var t = e.i(606214);
 let i = (0, e.i(230600).f)(e => (0, t.g)(null)),
  s = (0, t.g)(null, (e, t, s) => {
   t(i(s.otid), s.message)
  });
 e.s(["p", 0, i, "k", 0, s])
}, 878620, e => {
 "use strict";
 var t = e.i(606214),
  i = e.i(230600),
  s = e.i(330436);
 let a = (0, i.f)(e => (0, t.g)(null)),
  n = (0, t.g)(null, (e, t, i) => {
   let {
    otid: s,
    message: n
   } = i;
   t(a(s), n)
  });
 s.f && (n.debugLabel = "updateLastSpeechSocketMessageAtom"), e.s(["S", 0, a, "k", 0, n])
}, 557366, e => {
 "use strict";
 var t = e.i(953470);
 let i = new Set,
  s = new Set;

 function a(e, i) {
  (0, t.L)(t => {
   t.setTimeout(() => e.delete(i), 3e4)
  })
 }
 e.s(["z", 0, function(e) {
  return !s.delete(e) && (i.add(e), a(i, e), !0)
 }, "v", 0, function(e) {
  return !i.delete(e) && (s.add(e), a(s, e), !0)
 }])
}, 418817, e => {
 "use strict";
 var t = e.i(832531),
  i = e.i(376217),
  s = e.i(824504),
  a = e.i(437086),
  n = e.i(146524),
  r = e.i(337602),
  u = e.i(562208);
 e.i(167058);
 var o = e.i(228127),
  c = e.i(514887),
  l = e.i(841131),
  d = e.i(534992),
  f = e.i(143186),
  _ = e.i(878620),
  y = e.i(533053),
  p = e.i(592116),
  g = e.i(950064),
  m = e.i(432736),
  v = e.i(917937),
  h = e.i(202842),
  b = e.i(925542),
  w = e.i(856329),
  k = e.i(682543),
  K = e.i(602675),
  q = e.i(658013),
  E = e.i(443251),
  S = e.i(313857),
  Q = e.i(637252),
  C = e.i(397555),
  F = e.i(459865),
  A = e.i(63824),
  P = e.i(909112),
  O = e.i(266775),
  R = e.i(627300),
  T = e.i(988726),
  j = e.i(747899),
  D = e.i(885524),
  L = e.i(427907),
  I = e.i(657034),
  M = e.i(557366),
  x = e.i(316057),
  U = e.i(491969);
 let N = null;
 var V = e.i(112054),
  W = e.i(74865),
  $ = e.i(238523);
 let G = new WeakSet;
 e.s(["f", 0, function(e, J) {
  let {
   isDisabled: H,
   announcePresence: B = !0
  } = J ?? {}, z = (0, r.useConfig)("WS_URL"), X = (0, n.useId)(), Z = (0, a.usePathname)(), Y = (0, L.M)(Z, u.H.GO_LIVE_EVENT), ee = (0, i.d)(), {
   data: et
  } = (0, t.f)((0, d.G)()), {
   data: ei
  } = (0, y.f)({
   otid: e,
   options: {
    enabled: !H
   }
  }), es = (0, s.y)(o.w) === e, ea = (0, s.F)(f.c), en = (0, s.F)(f.e);
  (0, I.f)(_.S, e);
  let er = (0, s.F)(_.k),
   {
    speech_id: eu,
    pubsub_jwt: eo,
    pubsub_jwt_persistent: ec,
    pubsub_v2_index: el
   } = ei ?? {},
   ed = (0, n.useMemo)(() => {
    let e = eo ?? ec;
    if (!e || !eu) return null;
    let t = new URL(`${z}/speech_update`);
    for (let [i, s] of(el && t.searchParams.set("index", String(el)), t.searchParams.set("token", e), t.searchParams.set("speech_id", eu), et?.userid && t.searchParams.set("userid", et.userid.toString()), B || t.searchParams.set("presence", "false"), Object.entries((0, W.f)()))) t.searchParams.set(i, String(s));
    return t.toString()
   }, [eu, eo, ec, et?.userid, B, z]),
   ef = (0, n.useCallback)(() => {
    ee.invalidateQueries({
     queryKey: (0, c.J)(e).queryKey
    })
   }, [e, ee]),
   {
    lastMessage: e_
   } = (0, V.f)(ed, {
    onOpen: ef,
    disableJson: !0
   }, !H),
   {
    handleSocketMessages: ey
   } = function(e) {
    let {
     otid: t,
     isDisabled: r
    } = e, o = (0, a.usePathname)(), c = (0, p.r)("conversation.transcript.image"), l = (0, L.M)(o, `/${u.H.CONVERSATION_PAGE}`);
    (0, I.f)(j.k, t);
    let d = (0, s.F)(j.M),
     f = (0, s.F)(j.l);
    (0, I.f)(T.G, t);
    let _ = (0, s.F)(T.w);
    (0, I.f)(O.s, t);
    let y = (0, s.F)(O.j);
    (0, I.f)(R.S, t);
    let V = (0, s.F)(R.$);
    (0, I.f)(D.p, t);
    let W = (0, s.F)(D.k),
     {
      syncSpeechTranscriptUpdate: $
     } = (0, Q.f)({
      otid: t
     }),
     {
      syncSpeechImageUpdate: G,
      syncRemoveSpeechImageUpdate: J
     } = (0, E.f)({
      otid: t
     }),
     {
      syncSpeechLiveStatusUpdate: H
     } = (0, S.f)({
      otid: t
     }),
     B = (0, k.f)({
      otid: t
     }),
     {
      syncSpeechAnnotationComments: z
     } = (0, K.f)({
      otid: t
     }),
     {
      syncDeleteSpeechComment: X
     } = (0, F.f)({
      otid: t
     }),
     {
      syncRegenerationStatus: Z
     } = (0, q.f)({
      otid: t
     }),
     {
      syncTopicPreviewUpdate: Y
     } = (0, C.T)({
      otid: t
     }),
     {
      syncCanvasActionItemCategorization: ee,
      syncCanvasLocked: et,
      syncCanvasProcessing: ei,
      syncNewCanvasVersion: es
     } = (0, b.f)({
      otid: t
     }),
     {
      syncNewNoteVersion: ea,
      syncNewPrivateNoteVersion: en
     } = (0, w.f)({
      otid: t
     }),
     {
      syncPremeetingAgendaBrief: er
     } = (0, m.f)({
      otid: t
     }),
     eu = (0, i.d)(),
     eo = (0, n.useRef)(!1);
    return {
     handleSocketMessages: (0, n.useCallback)(e => {
      if (!r) {
       if ((0, C.R)(e)) return void Y(e);
       if ("speech_pending_request" === e.type) {
        eu.invalidateQueries({
         queryKey: (0, A.f)(t).queryKey
        }), eu.invalidateQueries({
         queryKey: ["notifications"]
        });
        return
       }
       switch (e.type) {
        case "ws_upload_start":
         return void er();
        case "speech_pieces":
         eo.current || (eo.current = !0, H({
          status: "live"
         })), $(e);
         return;
        case "annotation":
         switch (e.action) {
          case "create":
           B({
            action: "create",
            source: "websocket",
            annotations: e.annotations
           });
           return;
          case "delete":
           B({
            action: "delete",
            source: "websocket",
            annotations: e.annotations
           });
           return;
          default:
           return
         }
        case "comment":
         switch (e.action) {
          case "create":
           z(e.comment);
           return;
          case "delete":
           X(e.comment.uuid, e.comment.annotation_uuid);
           return;
          default:
           return
         }
        case "image":
         switch (e.action) {
          case "create": {
           let i = !!eu.getQueryData((0, P.g)(t).queryKey)?.images?.some(t => t.id === e.image.id);
           if (G(e.image), !i && "auto_screenshot" === e.image.source && l) {
            let t = c("live_screenshot.otter_added_screenshot");
            (0, M.v)(e.image.id) && (null !== N && (0, x.X)(N), N = (0, x.a)((0, n.createElement)(U.r, {
             description: t,
             altText: t
            })))
           }
           return
          }
          case "delete":
           J(e.image.id);
           return;
          default:
           return
         }
        case "event_status":
         H(e.event_status);
         return;
        case "presence":
         switch (e.action) {
          case "add":
           d({
            otid: t,
            presence: e.presence
           });
           return;
          case "delete":
           f({
            otid: t,
            presence: e.presence
           });
           return;
          default:
           return
         }
        case "freemium_status": {
         let i = e.freemium_status?.status;
         if (!i) return;
         V({
          otid: t,
          status: i
         });
         return
        }
        case "speech_status": {
         let t = e.process_status;
         t && "object" == typeof t && Z(t);
         return
        }
        case "virtual_assistant":
         if ("snapshot_uploaded" === e.action) return void _({
          otid: t,
          screenshot: {
           url: e.url,
           path: e.path,
           offset: e.offset,
           timestamp: e.timestamp,
           index: e.index,
           calendarMeetingId: e.calendar_meeting_id
          }
         });
         if ("start" === e.action) return;
         if ("stop" === e.action) return void setTimeout(() => {
          eu.invalidateQueries({
           queryKey: (0, P.g)(t).queryKey
          })
         }, 2e3);
         "status" === e.action && W({
          otid: t,
          message: e.message
         });
         return;
        case "desktop_slide_capture":
         "active" === e.action && y({
          otid: t,
          receivedAt: Date.now()
         });
         return;
        case "reprocessing_started":
        case "reprocessing_skipped_unsupported_language":
         return void eu.invalidateQueries({
          queryKey: (0, h.f)(e.speech_id).queryKey
         });
        case "reprocessing_completed":
         eu.invalidateQueries({
          queryKey: (0, h.f)(e.speech_id).queryKey
         }), eu.invalidateQueries({
          queryKey: (0, P.g)(e.speech_id).queryKey
         }), eu.invalidateQueries({
          queryKey: v.K
         }), eu.invalidateQueries({
          queryKey: v.L
         });
         return;
        case "agent_session_joined": {
         let i = e.message.agent_session_uuid;
         if (!i) return;
         let s = (0, g.i)(t, i);
         eu.setQueryData((0, P.g)(t).queryKey, t => t?.agent_session?.uuid === i ? {
          ...t,
          agent_session: {
           ...t.agent_session,
           live_assist_status: e.message.live_assist_status
          }
         } : t), eu.cancelQueries({
          queryKey: s
         }).then(() => {
          eu.setQueryData(s, t => t?.agent_session?.uuid === i ? {
           ...t,
           agent_session: {
            ...t.agent_session,
            live_assist_status: e.message.live_assist_status
           }
          } : t), eu.getQueryData(s) || eu.invalidateQueries({
           queryKey: s
          })
         });
         return
        }
        case "canvas_action_item_categorization_updated":
         return void ee(e);
        case "canvas_processing":
         return void ei(e);
        case "canvas_locked":
         return void et(e);
        case "new_canvas_version":
         return void es(e);
        case "new_note_version":
         return void ea(e);
        case "new_private_note_version":
         return void en(e);
        default:
         return
       }
      }
     }, [r, t, $, B, z, X, G, J, H, Z, Y, ee, et, ei, es, ea, en, d, f, V, _, y, W, er, c, eu, l])
    }
   }({
    otid: e,
    isDisabled: H
   });
  return (0, n.useEffect)(() => {
   if (H || !e_) return;
   let t = function(e) {
    try {
     return JSON.parse(e.data)
    } catch {
     return {}
    }
   }(e_);
   if (t?.type !== "pong" && !G.has(e_) && (G.add(e_), er({
     otid: e,
     message: t
    }), ey(t), !es && !Y && "event_status" === t.type && t.event_status?.status === "none")) {
    let t = ee.getQueryData((0, l.f)().queryKey);
    t?.["logged-in"] ? (ee.invalidateQueries({
     queryKey: ["speech", e]
    }), ee.invalidateQueries({
     queryKey: ["shared_speech", e]
    })) : window.location.href = "/signin"
   }
  }, [H, e_, es, Y]), (0, n.useEffect)(() => {
   if (!H && (0, $.r)(ei)) return ea({
    otid: e,
    subscriberId: X
   }), () => {
    en({
     otid: e,
     subscriberId: X
    })
   }
  }, [e, H, X, ei?.live_status, ei?.speech_processing_state, ea, en]), {
   speech: ei
  }
 }], 418817)
}, 410280, e => {
 "use strict";
 var t = e.i(146524);
 e.s(["f", 0, function() {
  let [e, i] = (0, t.useState)("u" < typeof document || !document.hidden);
  return (0, t.useEffect)(() => {
   if ("u" < typeof document) return;
   let e = () => {
    i(!document.hidden)
   };
   return document.addEventListener("visibilitychange", e), e(), () => {
    document.removeEventListener("visibilitychange", e)
   }
  }, []), e
 }])
}, 651207, e => {
 "use strict";
 var t = e.i(146524);
 e.s(["f", 0, function({
  elementRef: e,
  onImpression: i,
  threshold: s = .5
 }) {
  let a = (0, t.useRef)(!1);
  (0, t.useEffect)(() => {
   let t = e.current;
   if (!t || a.current || !i) return;
   let n = new IntersectionObserver(e => {
    let t = e[0];
    t?.isIntersecting && t.intersectionRatio >= s && !a.current && (i(), a.current = !0, n.disconnect())
   }, {
    threshold: s
   });
   return n.observe(t), () => {
    n.disconnect()
   }
  }, [e, i, s])
 }])
}]);

//# sourceMappingURL=05h8ugp2j2-kf.js.map