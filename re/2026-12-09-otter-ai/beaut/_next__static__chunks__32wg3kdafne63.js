(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 795170, e => {
 "use strict";
 var t = e.i(222496);
 e.s(["f", 0, function(e, n) {
  let r = (0, t.f)(e),
   a = (0, t.f)(n);
  return r.getTime() > a.getTime()
 }])
}, 887384, e => {
 "use strict";
 var t = e.i(222496);
 e.s(["f", 0, function(e, n) {
  return +(0, t.f)(e) < +(0, t.f)(n)
 }])
}, 87107, e => {
 "use strict";
 var t = 'input:not([inert]),select:not([inert]),textarea:not([inert]),a[href]:not([inert]),button:not([inert]),[tabindex]:not(slot):not([inert]),audio[controls]:not([inert]),video[controls]:not([inert]),[contenteditable]:not([contenteditable="false"]):not([inert]),details>summary:first-of-type:not([inert]),details:not([inert])',
  n = "u" < typeof Element,
  r = n ? function() {} : Element.prototype.matches || Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector,
  a = !n && Element.prototype.getRootNode ? function(e) {
   var t;
   return null == e || null == (t = e.getRootNode) ? void 0 : t.call(e)
  } : function(e) {
   return null == e ? void 0 : e.ownerDocument
  },
  i = function e(t, n) {
   void 0 === n && (n = !0);
   var r, a = null == t || null == (r = t.getAttribute) ? void 0 : r.call(t, "inert");
   return "" === a || "true" === a || n && t && e(t.parentNode)
  },
  o = function(e) {
   var t, n = null == e || null == (t = e.getAttribute) ? void 0 : t.call(e, "contenteditable");
   return "" === n || "true" === n
  },
  s = function(e, n, a) {
   if (i(e)) return [];
   var o = Array.prototype.slice.apply(e.querySelectorAll(t));
   return n && r.call(e, t) && o.unshift(e), o = o.filter(a)
  },
  c = function e(n, a, o) {
   for (var s = [], c = Array.from(n); c.length;) {
    var u = c.shift();
    if (!i(u, !1))
     if ("SLOT" === u.tagName) {
      var l = u.assignedElements(),
       d = e(l.length ? l : u.children, !0, o);
      o.flatten ? s.push.apply(s, d) : s.push({
       scopeParent: u,
       candidates: d
      })
     } else {
      r.call(u, t) && o.filter(u) && (a || !n.includes(u)) && s.push(u);
      var f = u.shadowRoot || "function" == typeof o.getShadowRoot && o.getShadowRoot(u),
       h = !i(f, !1) && (!o.shadowRootFilter || o.shadowRootFilter(u));
      if (f && h) {
       var p = e(!0 === f ? u.children : f.children, !0, o);
       o.flatten ? s.push.apply(s, p) : s.push({
        scopeParent: u,
        candidates: p
       })
      } else c.unshift.apply(c, u.children)
     }
   }
   return s
  },
  u = function(e, t) {
   return e.tabIndex < 0 && (t || /^(AUDIO|VIDEO|DETAILS)$/.test(e.tagName) || o(e)) && isNaN(parseInt(e.getAttribute("tabindex"), 10)) ? 0 : e.tabIndex
  },
  l = function(e, t) {
   return e.tabIndex === t.tabIndex ? e.documentOrder - t.documentOrder : e.tabIndex - t.tabIndex
  },
  d = function(e) {
   return "INPUT" === e.tagName
  },
  f = function(e, t) {
   for (var n = 0; n < e.length; n++)
    if (e[n].checked && e[n].form === t) return e[n]
  },
  h = function(e) {
   if (!e.name) return !0;
   var t, n = e.form || a(e),
    r = function(e) {
     return n.querySelectorAll('input[type="radio"][name="' + e + '"]')
    };
   if ("u" > typeof window && void 0 !== window.CSS && "function" == typeof window.CSS.escape) t = r(window.CSS.escape(e.name));
   else try {
    t = r(e.name)
   } catch (e) {
    return console.error("Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s", e.message), !1
   }
   var i = f(t, e.form);
   return !i || i === e
  },
  p = function(e) {
   return d(e) && "radio" === e.type && !h(e)
  },
  g = function(e) {
   var t, n, r, i, o, s, c, u = e && a(e),
    l = null == (t = u) ? void 0 : t.host,
    d = !1;
   if (u && u !== e)
    for (d = !!(null != (n = l) && null != (r = n.ownerDocument) && r.contains(l) || null != e && null != (i = e.ownerDocument) && i.contains(e)); !d && l;) d = !!(null != (s = l = null == (o = u = a(l)) ? void 0 : o.host) && null != (c = s.ownerDocument) && c.contains(l));
   return d
  },
  m = function(e) {
   var t = e.getBoundingClientRect(),
    n = t.width,
    r = t.height;
   return 0 === n && 0 === r
  },
  S = function(e, t) {
   var n = t.displayCheck,
    i = t.getShadowRoot;
   if ("hidden" === getComputedStyle(e).visibility) return !0;
   var o = r.call(e, "details>summary:first-of-type") ? e.parentElement : e;
   if (r.call(o, "details:not([open]) *")) return !0;
   if (n && "full" !== n && "legacy-full" !== n) {
    if ("non-zero-area" === n) return m(e)
   } else {
    if ("function" == typeof i) {
     for (var s = e; e;) {
      var c = e.parentElement,
       u = a(e);
      if (c && !c.shadowRoot && !0 === i(c)) return m(e);
      e = e.assignedSlot ? e.assignedSlot : c || u === e.ownerDocument ? c : u.host
     }
     e = s
    }
    if (g(e)) return !e.getClientRects().length;
    if ("legacy-full" !== n) return !0
   }
   return !1
  },
  y = function(e) {
   if (/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName))
    for (var t = e.parentElement; t;) {
     if ("FIELDSET" === t.tagName && t.disabled) {
      for (var n = 0; n < t.children.length; n++) {
       var a = t.children.item(n);
       if ("LEGEND" === a.tagName) return !!r.call(t, "fieldset[disabled] *") || !a.contains(e)
      }
      return !0
     }
     t = t.parentElement
    }
   return !1
  },
  v = function(e, t) {
   return !(t.disabled || i(t) || d(t) && "hidden" === t.type || S(t, e) || "DETAILS" === t.tagName && Array.prototype.slice.apply(t.children).some(function(e) {
    return "SUMMARY" === e.tagName
   }) || y(t))
  },
  C = function(e, t) {
   return !(p(t) || 0 > u(t)) && !!v(e, t)
  },
  E = function(e) {
   var t = parseInt(e.getAttribute("tabindex"), 10);
   return !!isNaN(t) || !!(t >= 0)
  },
  w = function e(t) {
   var n = [],
    r = [];
   return t.forEach(function(t, a) {
    var i = !!t.scopeParent,
     o = i ? t.scopeParent : t,
     s = u(o, i),
     c = i ? e(t.candidates) : o;
    0 === s ? i ? n.push.apply(n, c) : n.push(o) : r.push({
     documentOrder: a,
     tabIndex: s,
     item: t,
     isScope: i,
     content: c
    })
   }), r.sort(l).reduce(function(e, t) {
    return t.isScope ? e.push.apply(e, t.content) : e.push(t.content), e
   }, []).concat(n)
  };
 e.s(["J", 0, function(e, t) {
  return (t = t || {}).getShadowRoot ? c([e], t.includeContainer, {
   filter: v.bind(null, t),
   flatten: !0,
   getShadowRoot: t.getShadowRoot
  }) : s(e, t.includeContainer, v.bind(null, t))
 }, "m", 0, function(e, n) {
  if (n = n || {}, !e) throw Error("No node provided");
  return !1 !== r.call(e, t) && C(n, e)
 }, "T", 0, function(e, t) {
  return w((t = t || {}).getShadowRoot ? c([e], t.includeContainer, {
   filter: C.bind(null, t),
   flatten: !1,
   getShadowRoot: t.getShadowRoot,
   shadowRootFilter: E
  }) : s(e, t.includeContainer, C.bind(null, t)))
 }])
}, 988435, e => {
 "use strict";
 var t = e.i(123045);
 e.s(["f", () => t.f])
}, 92716, 262419, e => {
 "use strict";
 var t = e.i(824504),
  n = e.i(469171),
  r = e.i(670477);

 function a(e) {
  return "Express" === e ? "Chat" : "Work"
 }

 function i(e) {
  return "Chat" === e ? "Express" : "Advanced"
 }

 function o(e) {
  switch (e) {
   case "Chat":
    return "Chat";
   case "Work":
    return "Work";
   default:
    return
  }
 }

 function s(e) {
  if (e && !e.optimistic) {
   if ("work_session" === e.scope) return "Work";
   if ("user_session" === e.scope) return "Chat"
  }
 }

 function c(e, t) {
  return e?.find(e => e.thread_uuid === t)
 }
 e.s(["H", 0, a, "o", 0, function(e, {
  useChatWorkModes: t
 }) {
  return t ? "Express" === e ? "chat" : "work" : "Express" === e ? "express" : "advanced"
 }, "R", 0, function(e) {
  return "express" === e || "chat" === e ? "Express" : "Advanced"
 }, "F", 0, function(e, {
  useChatWorkModes: t
 }) {
  return t ? "Express" === e ? "Chat" : "Work" : e
 }, "C", 0, function(e) {
  switch (e) {
   case "express":
    return "Express";
   case "advanced":
    return "Advanced";
   case "chat":
    return "Chat";
   case "work":
    return "Work"
  }
 }, "p", 0, function(e, t) {
  let n = [],
   r = e.getQueryData(["chat-sessions"]);
  for (let e of r?.pages ?? []) {
   let r = c(e.sessions, t);
   r && n.push(r)
  }
  let a = e.getQueryData(["chat-sessions", "list"]),
   i = c(a?.sessions, t);
  return i && n.push(i), n.find(e => !e.optimistic) ?? n[0]
 }, "K", 0, o, "l", 0, function({
  stored: e,
  session: t
 }) {
  return s(t) ?? o(e)
 }, "S", 0, s, "r", 0, function(e, {
  sandboxAgentEnabled: t
 }) {
  return !t || "Work" === e
 }, "k", 0, i], 262419), e.s(["i", 0, function() {
  let e = (0, n.f)("chat_sandbox_agent"),
   a = (0, t.y)(r.e),
   o = (0, t.y)(r.Y),
   s = (0, t.y)(r.Z);
  return a || (e ? s ? i(s) : "Express" : o ?? "Advanced")
 }, "p", 0, function() {
  let e = (0, n.f)("chat_sandbox_agent"),
   i = (0, t.F)(r.Y),
   o = (0, t.F)(r.Z);
  return t => {
   e ? o(a(t)) : i(t)
  }
 }], 92716)
}, 134396, 749956, 548701, e => {
 "use strict";
 var t = e.i(215435),
  n = e.i(899824),
  r = e.i(824504),
  a = e.i(376217),
  i = e.i(146524),
  o = e.i(469171),
  s = e.i(670477),
  c = e.i(262419),
  u = e.i(92716),
  l = e.i(706816);

 function d() {
  let {
   isDesktop: e
  } = (0, l.z)(), t = (0, o.f)("chat_skip_unchanged_renders", {
   enabled: e,
   logCohort: e
  });
  return e && t
 }

 function f(e, t, n) {
  let r = !0,
   a = e.getQueryCache().subscribe(e => {
    if (n(e.query.queryKey)) {
     if ("added" === e.type) return void queueMicrotask(() => {
      r && t()
     });
     t()
    }
   });
  return () => {
   r = !1, a()
  }
 }

 function h() {
  return (0, o.f)("chat_sandbox_agent")
 }

 function p(e) {
  let t = (0, a.d)();
  return (0, i.useSyncExternalStore)(n => e ? f(t, n, e => "chat-sessions" === e[0]) : () => {}, () => e ? (0, c.p)(t, e) : void 0, () => void 0)
 }

 function g(e, t, n, r) {
  let o = (0, a.d)(),
   s = (0, i.useSyncExternalStore)(n => t ? f(o, n, t => t.length === e.length && t.every((t, n) => t === e[n])) : () => {}, () => {
    let a = t ? o.getQueryState(e) : void 0;
    return r ? n(a) : a
   }, () => r ? n(void 0) : void 0);
  return r ? s : n(s)
 }

 function m(e) {
  return e?.status === "success" || e?.status === "error"
 }

 function S(e) {
  return (e?.pages ?? []).some(e => (e.messages?.length ?? 0) > 0)
 }

 function y(e) {
  let t = h(),
   n = (0, r.y)(s.S),
   a = p(t ? e : void 0);
  if (t && e) return (0, c.l)({
   stored: n[e],
   session: a
  })
 }

 function v(e) {
  let t = h(),
   n = (0, r.y)(s.W),
   a = p(t ? e : void 0),
   i = d(),
   o = g(["chat-sessions", "list"], t && !!e, m, i),
   u = g(e ? ["messages", e] : ["messages", "none"], t && !!e, e => m(e) ? S(e?.data) : void 0, i);
  return !(!t || !e || n?.thread_uuid !== e || n.isNew || (0, c.S)(a) || a?.optimistic) && (!o || void 0 === u || u)
 }

 function C(e) {
  let t = h(),
   n = (0, u.i)(),
   r = y(e),
   a = v(e);
  return t ? r ? (0, c.k)(r) : a ? "Express" : n : n
 }

 function E() {
  let e = C((0, r.y)(s.W)?.thread_uuid),
   t = h();
  return (0, c.F)(e, {
   useChatWorkModes: t
  })
 }

 function w() {
  let e = h(),
   t = (0, r.F)(s.S);
  return (0, i.useCallback)((n, r, a) => {
   if (!e) return;
   let i = (0, c.H)(r);
   t(e => {
    let t = e[n],
     r = (0, c.K)(t);
    if (r && !a?.overwrite) return t === r ? e : {
     ...e,
     [n]: r
    };
    if (t === i) return e;
    let o = {
      ...e,
      [n]: i
     },
     s = Object.keys(o);
    for (let e of s.slice(0, s.length - 100)) delete o[e];
    return o
   })
  }, [e, t])
 }
 e.s(["U", 0, function(e, t) {
  if (!t.skipUnchangedRender) return !1;
  let n = Object.keys(t);
  return n.length === Object.keys(e).length && n.every(n => Object.is(e[n], t[n]))
 }, "g", 0, d], 749956), e.s(["N", 0, function(e, t, n) {
  let r = function(e, t) {
    let n = e.get(s.e);
    if (n) return n;
    if (t) {
     let t = e.get(s.Z);
     return t ? (0, c.k)(t) : "Express"
    }
    return e.get(s.Y) ?? "Advanced"
   }(e, n),
   a = e.get(s.W)?.thread_uuid,
   i = r;
  if (n && a) {
   let n = (0, c.l)({
    stored: e.get(s.S)[a],
    session: (0, c.p)(t, a)
   });
   n ? i = (0, c.k)(n) : function(e, t, n) {
    let r = e.get(s.W);
    if (r?.thread_uuid !== n || r.isNew) return !1;
    let a = (0, c.p)(t, n);
    if ((0, c.S)(a) || a?.optimistic) return !1;
    let i = t.getQueryState(["chat-sessions", "list"]),
     o = t.getQueryState(["messages", n]);
    return !(m(i) && m(o)) || S(o?.data)
   }(e, t, a) && (i = "Express")
  }
  return (0, c.F)(i, {
   useChatWorkModes: n
  })
 }, "O", 0, v, "l", 0, h, "I", 0, w, "W", 0, function(e) {
  let t = y(e);
  if (t) return (0, c.k)(t)
 }, "o", 0, function(e) {
  let t = h(),
   n = (0, r.y)(s.S),
   a = (0, r.F)(s.S),
   o = p(e),
   u = w(),
   l = e ? n[e] : void 0,
   d = (0, c.S)(o),
   f = "Express" === l || "Advanced" === l;
  (0, i.useEffect)(() => {
   if (e && t) {
    if (!d) {
     if (!f) return;
     a(t => {
      if ("Express" !== t[e] && "Advanced" !== t[e]) return t;
      let n = {
       ...t
      };
      return delete n[e], n
     });
     return
    }
    l !== d && u(e, (0, c.k)(d), {
     overwrite: !0
    })
   }
  }, [e, t, d, l, f, u, a])
 }, "b", 0, E, "w", 0, function(e) {
  let t = h(),
   n = p(t ? e : void 0);
  if (t) return (0, c.S)(n)
 }, "h", 0, C], 548701);
 var b = e.i(664951);
 let x = new Set,
  U = new Set,
  M = new Set,
  k = new Set,
  I = new Set;
 e.s(["V", 0, function(e) {
  return "tool_approval" === e.request_kind ? "toolApproval" : "connector_request" === e.request_kind ? "connectorRequest" : "clarifying_question" === e.request_kind || "AskUserQuestion" === e.tool_name ? "askUserQuestion" : void 0
 }, "W", 0, function(e) {
  return "allow" === e ? "approve" : "deny"
 }, "a", 0, function({
  agenticActionType: e,
  summaryExperience: r
 }) {
  (0, n.z)((0, t.lh)({
   AgenticActionType: e,
   SummaryExperience: r
  }))
 }, "o", 0, function({
  agenticActionType: e,
  summaryExperience: r
 }) {
  (0, n.z)((0, t.g8)({
   AgenticActionType: e,
   SummaryExperience: r
  }))
 }, "f", 0, function(e) {
  (0, n.z)((0, t.K3)({
   AgenticActionType: e
  }))
 }, "S", 0, function(e) {
  (0, n.z)((0, t.oE)({
   ArtifactType: e.ArtifactType,
   ChatMessageUUID: e.ChatMessageUUID,
   Expanded: e.Expanded,
   Screen: e.Screen,
   SelectedChatMode: e.SelectedChatMode
  }))
 }, "p", 0, function(e) {
  let r = `${e.ChatMessageUUID??""}:${e.artifactId}`;
  x.has(r) || (x.add(r), (0, n.z)((0, t.kO)({
   ArtifactType: e.ArtifactType,
   ChatMessageUUID: e.ChatMessageUUID,
   Expanded: e.Expanded,
   Screen: e.Screen,
   SelectedChatMode: e.SelectedChatMode
  })))
 }, "A", 0, function(e) {
  (0, n.z)((0, t.Gh)({
   ArtifactType: e.ArtifactType,
   ChatMessageUUID: e.ChatMessageUUID,
   Expanded: e.Expanded,
   Screen: e.Screen,
   SelectedChatMode: e.SelectedChatMode
  }))
 }, "_", 0, function(e) {
  e.ChatMessageUUID && (0, n.z)((0, t.Zc)({
   ArtifactType: e.ArtifactType,
   ChatMessageUUID: e.ChatMessageUUID,
   Expanded: e.Expanded,
   Reason: e.Reason,
   Screen: e.Screen,
   SelectedChatMode: e.SelectedChatMode
  }))
 }, "x", 0, function(e) {
  (0, n.z)((0, t.WA)(e))
 }, "u", 0, function(e) {
  (0, n.z)((0, t.mD)(e))
 }, "T", 0, function(e) {
  U.has(e.requestId) || (U.add(e.requestId), (0, n.z)((0, t.RA)({
   ChatMessageUUID: e.ChatMessageUUID,
   Expanded: e.Expanded,
   InteractionKind: e.InteractionKind,
   Screen: e.Screen,
   SelectedChatMode: e.SelectedChatMode,
   ToolName: e.ToolName
  })))
 }, "P", 0, function(e) {
  M.has(e.ChatMessageUUID) || (M.add(e.ChatMessageUUID), (0, n.z)((0, t.FB)(e)))
 }, "v", 0, function(e) {
  (0, n.z)((0, t.aP)({
   ChatInputEventType: e.chatInputEventType,
   NumCharacters: e.numCharacters
  }))
 }, "Q", 0, function(e) {
  (0, n.z)((0, t.HE)(e))
 }, "D", 0, function(e) {
  let r = `${e.ChatMessageUUID}:${e.IntegrationName}:${e.ChatConnectorBannerKind}`;
  k.has(r) || (k.add(r), (0, n.z)((0, t.Km)({
   ChatConnectorBannerKind: e.ChatConnectorBannerKind,
   ChatMessageUUID: e.ChatMessageUUID,
   IntegrationName: e.IntegrationName,
   Screen: e.Screen,
   SelectedChatMode: e.SelectedChatMode
  })))
 }, "i", 0, function(e) {
  let r = `${e.ChatMessageUUID}:${e.IntegrationName}:${e.ConnectorBannerSkippedReason}`;
  return !I.has(r) && (I.add(r), (0, n.z)((0, t.f9)({
   ChatMessageUUID: e.ChatMessageUUID,
   ConnectorBannerSkippedReason: e.ConnectorBannerSkippedReason,
   IntegrationName: e.IntegrationName,
   Screen: e.Screen,
   SelectedChatMode: e.SelectedChatMode
  })), !0)
 }, "w", 0, function() {
  let e = (0, b.r)();
  return {
   Screen: e,
   SelectedChatMode: E(),
   Expanded: (0, r.y)(s.k)
  }
 }], 134396)
}, 663638, e => {
 "use strict";
 var t = e.i(353358),
  n = e.i(123205),
  r = e.i(534886),
  a = e.i(733783),
  i = e.i(923572),
  o = e.i(454865),
  s = e.i(911662),
  c = e.i(795170),
  u = e.i(887384),
  l = e.i(974809),
  d = e.i(747871),
  f = e.i(855185),
  h = e.i(146524),
  p = e.i(740964),
  g = e.i(255678),
  m = e.i(75190),
  S = e.i(953470);
 let y = "MMM d, yyyy",
  v = e => {
   let t = [],
    n = 0;
   for (; n < e.length;) {
    if ("[" !== e[n]) {
     t.push(e[n++]);
     continue
    }
    let r = n++,
     a = "";
    for (; n < e.length && "]" !== e[n];) a += e[n++];
    if (n >= e.length || "]" !== e[n] || ++n >= e.length || "(" !== e[n] || (n++, !e.slice(n).startsWith("mailto:"))) {
     t.push(e.slice(r, n));
     continue
    }
    let i = "",
     o = 1;
    for (; n < e.length && o > 0;) "(" === e[n] ? (o++, i += e[n]) : ")" === e[n] ? --o > 0 && (i += e[n]) : i += e[n], n++;
    t.push(`[${a}](<${i}>)`)
   }
   return t.join("")
  },
  C = ["<email", "<suggested_calendar_times", "<suggested-calendar-times"],
  E = e => e.replace(/<speech>(.*?)<\/speech>/gs, (e, t) => {
   try {
    let e = JSON.parse(t);
    if (e?.title && e?.otid) {
     let t = e.title.trim(),
      n = e.otid,
      r = `${(0,S.h)(e=>e.location.origin,"")}/u/${n}`;
     return `[${t}](${r})`
    }
   } catch {}
   return e
  }),
  w = /(\n*)[ \t]*<artifact>([\s\S]*?)<\/artifact>[ \t]*(\n*)/,
  b = e => {
   let t = (e, t, n, r, a, i) => {
     let o = a + e.length === i.length;
     return t.length > 0 && r.length > 0 ? "\n\n" : 0 === a || o ? "" : t.length > 0 || r.length > 0 ? "\n" : ""
    },
    n = e,
    r = n.replace(w, t);
   for (; r !== n;) r = (n = r).replace(w, t);
   return n
  },
  x = e => {
   let t = "",
    n = `${(0,S.h)(e=>e.location.origin,"")}`;
   for (let r of e)
    if ("text_block" === r.type)
     for (let e of r.children) switch (e.type) {
      case "text":
      case "user":
       t += e.text;
       break;
      case "channel":
       t += `[${e.text}](${n}/group/${e.group_id})`;
       break;
      case "speech":
       t += `[${e.text}](${n}/u/${e.otid})`;
       break;
      case "file":
       e.view_link ? t += `[${e.text}](${e.view_link})` : t += e.text;
       break;
      case "folder":
       t += `[${e.text}](${n}/folder/${e.folder_id})`
     } else t += `${x([r])}

`;
   return t
  },
  U = async t => {
   try {
    let {
     renderToStaticMarkup: n
    } = await e.A(963739), r = (0, S.h)(e => e.location.origin, "");
    return n((0, h.createElement)(p.f, {
     remarkPlugins: [g.f],
     components: {
      a: ({
       node: e,
       children: t,
       href: n,
       ...a
      }) => {
       if (!n) return (0, h.createElement)(h.Fragment, null, t);
       let i = n.startsWith("/") && !n.startsWith("//") ? `${r}${n}` : n;
       return (0, h.createElement)("a", {
        href: i,
        ...a
       }, t)
      }
     }
    }, v(t)))
   } catch {
    return null
   }
  }, M = async (e, t, n) => {
   let r = "",
    a = U(r = n && t.length > 0 ? x(t) : b(E(e))).then(e => e ?? r.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>"));
   await (0, m.Z)(a, r)
  };
 e.s(["U", 0, {
  DIRECT_MESSAGE: "direct_message",
  BOT_QUERY: "bot_query",
  BOT_RESPONSE: "bot_response",
  SUMMARY_QUERY: "summary_query",
  SERVICE_MESSAGE: "service_message",
  SHARED_SPEECH: "shared_speech",
  SERVICE_QUERY: "service_query"
 }, "h", 0, e => {
  let t, n;
  return (0, l.f)(new Date(1e3 * e), new Date) ? "today" : (t = new Date(1e3 * e), n = (0, f.f)(new Date, 1), (0, c.f)(t, n)) ? "past_week" : "older"
 }, "Q", 0, x, "L", 0, E, "W", 0, M, "g", 0, function(e, c) {
  let l = new Date,
   d = (0, s.f)(c);
  if ("today" === e) {
   let e = (0, r.f)(l, d);
   if (e > 0) return `${e}h ago`;
   let t = (0, a.f)(l, d);
   return t > 0 ? `${t}m ago` : "Just now"
  }
  if ("past_week" === e) {
   let e = (0, n.f)(l, d);
   return `${e}d ago`
  }
  let f = (0, i.f)(l, d),
   h = (0, t.f)(d, f);
  return ((0, u.f)(l, h) && f--, f > 0) ? `${f}y ago` : (0, o.R)(d, "MMM d")
 }, "b", 0, e => {
  let t = e / 1e3,
   n = (0, o.R)((0, s.f)(t), y),
   r = n.split(" ").pop(),
   a = (0, o.R)(new Date, y),
   i = a.split(" ").pop(),
   c = (0, o.R)((0, d.f)(new Date, 1), y),
   u = (0, o.R)((0, s.f)(t), "MMM d"),
   l = (0, o.R)((0, s.f)(t), "hh:mm a");
  return n === a ? u = `Today, ${u}` : n === c ? u = `Yesterday, ${u}` : r !== i && (u = (0, o.R)((0, s.f)(t), y)), [u, l]
 }, "B", 0, e => {
  if (/<(email|suggested[_-]calendar[_-]times)\b/i.test(e)) return !0;
  let t = e.trimStart().toLowerCase();
  return t.length > 0 && C.some(e => e.startsWith(t))
 }, "M", 0, (e, t) => {
  let n = new URL((0, S.h)(e => e.location.href, ""));
  switch (e) {
   case "add":
    t.forEach(e => {
     for (let [t, r] of Object.entries(JSON.parse(e))) n.searchParams.set(t, r)
    });
    break;
   case "delete":
    t.forEach(e => {
     n.searchParams.delete(e)
    })
  }
  window.history.replaceState({}, "", n)
 }, "R", 0, e => {
  let t = e.replace(/<speech>(.*?)<\/speech>/gs, (e, t) => `<speech>\`${t}\`</speech>`);
  return (t = (t = (t = (t = t.replace(/<email>(.*?)<\/email>/gs, (e, t) => `<email>\`${t}\`</email>`)).replace(/<suggested_calendar_times>(.*?)<\/suggested_calendar_times>/gs, (e, t) => `<suggested-calendar-times>\`${t}\`</suggested-calendar-times>`)).replace(/<file>(.*?)<\/file>/gs, (e, t) => `<file>\`${t}\`</file>`)).replace(/<artifact>(.*?)<\/artifact>/gs, (e, t) => `<artifact>\`${t}\`</artifact>`)).replace(/<timestamp>(.*?)<\/timestamp>/gs, (e, t) => `<timestamp>\`${t}\`</timestamp>`)
 }, "G", 0, b, "V", 0, v])
}, 821690, e => {
 "use strict";
 var t = e.i(888009),
  n = e.i(453484),
  r = e.i(334664),
  r = r,
  a = e.i(498227),
  a = a;
 e.s(["f", 0, function({
  className: e,
  ...i
 }) {
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(a.f, {
    ...i,
    className: (0, n.P)("dark:hidden", e)
   }), (0, t.jsx)(r.f, {
    ...i,
    className: (0, n.P)("hidden dark:block", e)
   })]
  })
 }], 821690)
}]);

//# sourceMappingURL=2axo8qlh91ked.js.map