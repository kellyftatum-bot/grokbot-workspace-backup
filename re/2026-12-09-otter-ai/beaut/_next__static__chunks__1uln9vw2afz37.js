(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 333946, e => {
 "use strict";
 e.s(["f", 0, function(e) {
  return e
 }])
}, 766348, e => {
 "use strict";
 var t = e.i(645929),
  t = t,
  i = e.i(90661),
  n = e.i(117970),
  r = e.i(363863),
  a = e.i(588407),
  s = e.i(964636),
  o = t,
  l = e.i(410421),
  c = e.i(615034),
  u = e.i(612564),
  d = t;
 let p = t.nativeEnum({
   bold: "bold",
   italic: "italic",
   strike: "strike"
  }),
  f = i.z.object({
   type: n.z.literal("text"),
   text: r.z.string(),
   styles: a.z.array(p).optional(),
   meta: s.z.record(o.unknown()).optional()
  }),
  m = i.z.object({
   type: n.z.literal("code"),
   text: r.z.string(),
   language: r.z.string().optional(),
   styles: a.z.array(p).optional(),
   meta: s.z.record(o.unknown()).optional()
  }),
  h = l.z.union([f, m]),
  g = i.z.object({
   type: n.z.literal("timestamp"),
   text: r.z.string(),
   hour: c.z.number(),
   minute: c.z.number(),
   second: c.z.number(),
   speech_context: i.z.object({
    title: r.z.string(),
    start_time: r.z.string(),
    otid: r.z.string(),
    speech_id: r.z.string()
   }).optional(),
   meta: s.z.record(o.unknown()).optional()
  }),
  y = i.z.object({
   type: n.z.literal("suggested_calendar_times_block"),
   suggested_times: a.z.array(i.z.object({
    url: r.z.string(),
    start_time: c.z.number(),
    end_time: c.z.number(),
    attendee_availability_summary: r.z.string()
   })),
   action_item_uuid: r.z.string()
  }),
  x = i.z.object({
   type: n.z.literal("break"),
   text: r.z.string(),
   meta: s.z.record(o.unknown()).optional()
  }),
  b = i.z.object({
   type: n.z.literal("link"),
   url: r.z.string(),
   children: a.z.array(h),
   meta: s.z.record(o.unknown()).optional()
  }),
  _ = i.z.object({
   type: n.z.literal("user"),
   id: c.z.number(),
   text: r.z.string(),
   name: r.z.string().optional(),
   params: a.z.array(r.z.string()).optional(),
   meta: s.z.record(o.unknown()).optional()
  }),
  v = i.z.object({
   type: n.z.literal("channel"),
   group_id: c.z.number().int(),
   text: r.z.string(),
   name: r.z.string().optional()
  }),
  k = i.z.object({
   type: n.z.literal("speech"),
   text: r.z.string(),
   otid: r.z.string().nullable(),
   start_time: r.z.string().nullable(),
   speech_id: r.z.string(),
   meta: s.z.record(o.unknown()).optional()
  }),
  w = i.z.object({
   type: n.z.literal("file"),
   text: r.z.string(),
   view_link: r.z.string().nullable()
  }),
  N = i.z.object({
   type: n.z.literal("folder"),
   folder_id: c.z.number(),
   text: r.z.string()
  }),
  z = l.z.union([g, x, f, m, b, _, v, k, w, N]),
  j = i.z.object({
   type: n.z.literal("list_block"),
   ordered: u.z.boolean(),
   start: c.z.number().optional(),
   children: a.z.array(d.lazy(() => S)),
   meta: s.z.record(o.unknown()).optional()
  }),
  S = i.z.object({
   type: n.z.literal("list_item"),
   children: a.z.array(d.lazy(() => C)),
   meta: s.z.record(o.unknown()).optional()
  }),
  E = i.z.object({
   type: n.z.literal("text_block"),
   children: a.z.array(z),
   meta: s.z.record(o.unknown()).optional()
  }),
  I = i.z.object({
   type: n.z.literal("heading_block"),
   level: c.z.number(),
   children: a.z.array(z),
   meta: s.z.record(o.unknown()).optional()
  }),
  T = i.z.object({
   type: n.z.literal("code_block"),
   language: r.z.string().optional(),
   text: r.z.string(),
   meta: s.z.record(o.unknown()).optional()
  }),
  U = i.z.object({
   type: n.z.literal("email_block"),
   email_data: i.z.object({
    recipients: a.z.array(r.z.string()),
    subject: r.z.string(),
    body: r.z.string(),
    email_url: r.z.string(),
    vendor_type: r.z.string()
   }),
   action_item_uuid: r.z.string()
  }),
  C = l.z.union([j, E, I, T, y, U]),
  P = i.z.object({
   type: n.z.literal("document"),
   children: a.z.array(C),
   meta: s.z.record(o.unknown()).optional()
  });
 l.z.union([g, x, P, f, m, b, S, _, v, k, w, N, j, E, I, T, y, U]), e.s(["P", 0, C, "x", 0, P, "F", 0, U, "y", 0, y], 766348)
}, 89258, e => {
 "use strict";
 e.s(["f", 0, "rr-block"])
}, 937525, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(316057),
  n = e.i(491969),
  r = e.i(472293),
  a = e.i(491482),
  s = e.i(376217),
  o = e.i(592116),
  l = e.i(146524),
  c = e.i(593225),
  u = e.i(534992),
  d = e.i(970956),
  p = e.i(97397);
 async function f(e, t, i, n) {
  let a = {
   redirect_uri: e
  };
  i && (a.scope = i);
  let s = await (0, r.hz)({
   path: {
    oauth_client_name: t
   },
   body: a
  });
  if (s.error) throw Error("Failed to get authorization URL");
  if (s.data.authorization_url)(0, d.x)(s.data.authorization_url, n);
  else throw Error("Failed to get authorization URL")
 }
 e.s(["f", 0, function(e) {
  let d = (0, s.d)(),
   m = (0, o.r)("settings/new-apps-page.info"),
   {
    oauthClient: h,
    redirectPath: g,
    appName: y,
    scope: x
   } = e,
   {
    mutateAsync: b,
    isPending: _,
    isSuccess: v,
    isError: k
   } = (0, a.f)({
    mutationFn: async e => {
     let t = {
       code: e.code,
       redirect_uri: e.redirectUrl
      },
      i = await (0, r.PW)({
       path: {
        oauth_client_name: h
       },
       body: t
      });
     if (i.error) throw Error(`Failed to connect ${y}`);
     return i.data
    },
    onSuccess: async () => {
     await Promise.all([d.invalidateQueries({
      queryKey: ["applications"]
     }), d.invalidateQueries((0, u.G)()), d.invalidateQueries((0, p.f)())])
    }
   });
  return {
   openAuthorizationPage: (0, l.useCallback)(() => {
    let e, r, a = ((e = new URL(location.pathname + (location.search || ""), location.origin)).searchParams.delete("from_desktop"), e.searchParams.delete(c.K), e.searchParams.delete(c.D), (r = e.searchParams.toString()) ? `${e.pathname}?${r}` : e.pathname),
     s = "true" === sessionStorage.getItem(c.z) ? sessionStorage.getItem(c.$) ?? a : a;
    sessionStorage.setItem(c.$, s);
    let o = new URL(g, location.origin),
     l = o.searchParams.get("source");
    l && sessionStorage.setItem(c.P, l), f(o.toString(), h, x, l ?? void 0).catch(() => {
     (0, i.a)((0, t.jsx)(n.F, {
      description: m("connectFailed", {
       appName: y
      })
     }))
    })
   }, [g, h, x, y, m]),
   connectToOtterAccountAsync: b,
   isPending: _,
   isSuccess: v,
   isError: k
  }
 }])
}, 844966, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(743651),
  n = e.i(453484),
  r = e.i(45994),
  a = e.i(348629),
  s = e.i(604279),
  o = e.i(315819),
  l = e.i(592116),
  c = e.i(146524),
  u = e.i(560937),
  d = e.i(336094);
 e.s(["f", 0, function({
  artifact: e,
  isLoading: p = !1,
  isError: f = !1,
  onClose: m,
  onDownload: h,
  onPreviewError: g,
  className: y
 }) {
  let x = (0, l.r)("artifacts"),
   b = (0, d.f)(e?.title),
   _ = (0, u.R)(e?.url),
   v = (0, u.e)(e),
   k = function({
    src: e,
    onFailure: t
   }) {
    let i = (0, c.useRef)(t);
    (0, c.useEffect)(() => {
     i.current = t
    }, [t]);
    let [n, r] = (0, c.useState)();
    return (0, c.useEffect)(() => {
     if (r(void 0), !e) return;
     let t = new AbortController,
      n = !0;
     return (0, u.l)(e, t.signal).then(t => {
      n && "failed" === t.outcome && (r(e), i.current?.(t.reason))
     }), () => {
      n = !1, t.abort()
     }
    }, [e]), !!e && n === e
   }({
    src: p || f || "frame" !== v.kind ? void 0 : v.src,
    onFailure: g
   });
  return (0, c.useEffect)(() => {
   !e || p || f || "none" !== v.kind || g?.("PreviewUnavailable")
  }, [e, p, f, v.kind, g]), (0, t.jsxs)("section", {
   className: (0, n.P)("flex h-full min-h-0 w-full flex-col bg-default", y),
   "data-testid": "artifact-preview-panel",
   children: [(0, t.jsxs)("div", {
    className: "flex shrink-0 items-center gap-2 border-b border-subtle px-4 py-3",
    children: [(0, t.jsxs)("div", {
     className: "min-w-0 flex-1",
     children: [(0, t.jsx)("h2", {
      className: "truncate text-sm font-semibold text-default",
      children: b
     }), e?.session_title && (0, t.jsx)("p", {
      className: "truncate text-xs text-palette-gray-600",
      children: e.session_title
     })]
    }), _ && (0, t.jsx)("a", {
     href: _,
     ...(0, u.N)(_),
     className: "inline-flex shrink-0 items-center rounded-md border border-default px-4 py-1.5 text-sm font-semibold text-default transition-colors hover:bg-hover",
     onClick: h,
     children: x("preview.download")
    }), m && (0, t.jsx)(r.f, {
     size: "sm",
     shape: "square",
     variant: "ghost",
     "aria-label": x("preview.closeAriaLabel"),
     onClick: m,
     className: "h-8 w-8 rounded-lg",
     children: (0, t.jsx)(a.f, {
      size: 16
     })
    })]
   }), (0, t.jsx)("div", {
    className: "min-h-0 flex-1 bg-subtle",
    children: p ? (0, t.jsx)("div", {
     className: "flex h-full items-center justify-center",
     children: (0, t.jsx)(i.f, {
      size: "md",
      "data-testid": "artifact-preview-loader"
     })
    }) : f || k ? (0, t.jsxs)("div", {
     className: "flex h-full flex-col items-center justify-center gap-2 px-6 text-center",
     children: [(0, t.jsx)(s.f, {
      size: 28,
      className: "text-palette-gray-500"
     }), (0, t.jsx)("h3", {
      className: "text-md font-semibold text-default",
      children: x("preview.unavailable.title")
     }), (0, t.jsx)("p", {
      className: "max-w-sm text-sm text-palette-gray-600",
      children: x("preview.unavailable.body")
     })]
    }) : "frame" === v.kind ? (0, t.jsx)("iframe", {
     src: v.src,
     title: b,
     className: "h-full w-full border-0 bg-default",
     sandbox: v.sandbox,
     onError: () => g?.("PreviewLoadFailed")
    }) : "image" === v.kind ? (0, t.jsx)("div", {
     className: "relative h-full w-full p-4",
     children: (0, t.jsx)(o.default, {
      src: v.src,
      alt: b,
      fill: !0,
      unoptimized: !0,
      className: "object-contain",
      onError: () => g?.("PreviewLoadFailed")
     })
    }) : (0, t.jsxs)("div", {
     className: "flex h-full flex-col items-center justify-center gap-3 px-6 text-center",
     children: [(0, t.jsx)("div", {
      className: "flex size-12 items-center justify-center rounded-lg border border-subtle bg-default",
      children: (0, t.jsx)(s.f, {
       size: 24,
       className: "text-primary"
      })
     }), (0, t.jsxs)("div", {
      children: [(0, t.jsx)("h3", {
       className: "text-md font-semibold text-default",
       children: x("preview.noPreview.title")
      }), (0, t.jsx)("p", {
       className: "mt-1 max-w-sm text-sm text-palette-gray-600",
       children: x("preview.noPreview.body")
      })]
     }), _ && (0, t.jsx)("a", {
      href: _,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "text-sm font-medium text-primary hover:underline",
      onClick: h,
      children: x("preview.openInNewTab")
     })]
    })
   })]
  })
 }])
}, 704786, e => {
 "use strict";
 var t = e.i(472293);
 async function i({
  limit: e = 50,
  cursor: n
 } = {}) {
  let {
   data: r,
   error: a
  } = await (0, t.oQ)({
   query: {
    limit: e,
    cursor: n
   }
  });
  if (a) throw a;
  return r
 }
 async function n(e) {
  let {
   data: i,
   error: n
  } = await (0, t.S5)({
   path: {
    artifact_id: e
   }
  });
  if (n) throw n;
  return i?.artifact
 }
 e.s(["_", 0, function(e) {
  return {
   queryKey: ["artifact", e],
   queryFn: () => n(e),
   enabled: !!e,
   refetchOnWindowFocus: !1,
   retry: !1
  }
 }, "V", 0, function({
  limit: e = 50
 } = {}) {
  return {
   queryKey: ["artifacts", {
    limit: e
   }],
   queryFn: ({
    pageParam: t
   }) => i({
    limit: e,
    cursor: t || void 0
   }),
   initialPageParam: void 0,
   getNextPageParam: e => e.next_cursor ?? void 0,
   refetchOnWindowFocus: !1
  }
 }], 704786)
}, 992151, e => {
 "use strict";
 var t = e.i(606214),
  i = e.i(824504),
  n = e.i(146524);
 let r = (0, t.g)(null),
  a = (0, t.g)(!1),
  s = (0, t.g)(0),
  o = (0, t.g)(!1),
  l = (0, t.g)(!1),
  c = (0, t.g)({
   width: 450,
   feed: 0
  }),
  u = (0, t.g)("classic"),
  d = (0, t.g)(null),
  p = (0, t.g)(null);
 e.s(["j", 0, a, "M", 0, r, "b", 0, s, "x", 0, c, "Q", 0, p, "J", 0, l, "G", 0, o, "k", 0, d, "u", 0, u, "P", 0, function(e) {
  let t = (0, i.F)(o);
  (0, n.useLayoutEffect)(() => (t(e), () => t(!1)), [e, t])
 }])
}, 849738, 568848, 636689, 3150, e => {
 "use strict";
 let t = "Use the living-page-generation skill to create this Living Page from the user prompt above. Pass page_otid explicitly to LivingPageEditor helpers. Prefer AskUserQuestion when you need clarifying choices before writing the page.",
  i = /\n*\[living_page_context\][\s\S]*?\[\/living_page_context\]\s*/i,
  n = /\n*\[ottie_completed_edit\][\s\S]*?\[\/ottie_completed_edit\]\s*/i,
  r = /\n*Use the living-page-generation skill to create this Living Page[\s\S]*$/i;

 function a(e) {
  return e.replace(i, "").replace(n, "").replace(r, "").trimEnd()
 }
 e.s(["g", 0, t, "i", 0, function({
  generationMode: e,
  pageOtid: t,
  pageTitle: i,
  question: n,
  trailingHint: r
 }) {
  let a = [n.trim(), "", function({
   generationMode: e,
   pageOtid: t,
   pageTitle: i
  }) {
   let n = i.trim() || "Untitled",
    r = t?.trim() ?? "",
    a = ["[living_page_context]", "instruction: This is the Living Page the user is viewing. Answer questions about it. When you need the current content, use the living-page-editing skill (or living-page-generation if the page is blank) and call get_page. When they ask to change, add, rewrite, remove, or reorganize page content or sources, use those skills and pass page_otid explicitly to LivingPageEditor helpers when metadata is missing. Do not ask the user to paste content manually.", `title: ${n}`];
   return r && a.push(`page_otid: ${r}`), e && a.push(`generation_mode: ${e}`), a.push("[/living_page_context]"), a.join("\n")
  }({
   generationMode: e,
   pageOtid: t,
   pageTitle: i
  })];
  return r?.trim() && a.push("", r.trim()), a.join("\n")
 }, "C", 0, function({
  question: e,
  reply: t
 }) {
  return [e.trim(), "\n[ottie_completed_edit]\ninstruction: Reply with exactly the completed_reply text below. Do not use tools. Do not edit anything.", `completed_reply:
${t.trim()}`, "[/ottie_completed_edit]"].join("\n")
 }, "N", 0, a], 568848);
 var s = e.i(663638);
 let o = /\[\[\s*highlight\s*:\s*([\s\S]*?)\s*\]\]/gi,
  l = /\b(highlight|show me|point (me )?to|find|where(?:'s| is)|locate|scroll to|jump to|take me to)\b/i,
  c = /["“]([^"”]{2,200})["”]/;

 function u(e) {
  let t = null;
  return {
   display: e.replace(o, (e, i) => {
    let n = String(i).replace(/\s+/g, " ").trim();
    return n && !t && (t = n), ""
   }).replace(/\n{3,}/g, "\n\n").trim(),
   quote: t
  }
 }
 let d = "If you are pointing at a specific passage on this page, end with [[highlight:exact contiguous snippet from the page, under 180 characters]].";
 e.s(["Q", 0, d, "G", 0, function(e) {
  let t = e.trim();
  if (!t) return null;
  let i = t.match(c);
  if (i?.[1]?.trim()) return i[1].trim();
  if (!l.test(t)) return null;
  let n = t.replace(l, " ").replace(/\b(please|can you|could you|on (the )?page|in (the )?doc(ument)?|for me|the part about|the section (on|about)|section)\b/gi, " ").replace(/[?!.]+$/g, "").replace(/\s+/g, " ").trim();
  return n.length < 2 || n.length > 160 ? null : n.replace(/^(the|a|an)\s+/i, "").trim() || n
 }, "N", 0, u], 636689);
 let p = "Reply with 1 or 2 concrete title options in bold markdown. Prefer the best one first.",
  f = [d, p, t];

 function m(e) {
  return e.trimStart().startsWith("Working on Living Page")
 }

 function h(e) {
  let t = a(e.trimEnd());
  for (let e of f) {
   let i = `

${e}`;
   t.endsWith(i) ? t = t.slice(0, -i.length).trimEnd() : t.endsWith(e) && (t = t.slice(0, -e.length).trimEnd())
  }
  return t
 }

 function g(e) {
  return !!e.step_blocks?.some(e => "pending_interaction" === e.type && !!e.pending_interaction?.request_id)
 }
 let y = {
  author: null,
  created_at: 0,
  finished: !1,
  is_agentic: !0,
  is_error: !1,
  last_modified_at: 0,
  text: "",
  type: s.U.BOT_RESPONSE,
  user_id: 0,
  uuid: "ottie-thinking-placeholder"
 };

 function x(e) {
  return e.trim().replace(/\s+/g, " ")
 }
 e.s(["B", 0, p, "Z", 0, function(e, {
  omitLastAssistant: t = !1
 } = {}) {
  let i = [];
  for (let t of e) {
   if (t.type !== s.U.BOT_QUERY && t.type !== s.U.BOT_RESPONSE || t.type === s.U.BOT_RESPONSE && !1 === t.finished && !g(t)) continue;
   let e = t.text?.trim() ?? "";
   if (!e || t.type === s.U.BOT_QUERY && m(e)) continue;
   let n = t.type === s.U.BOT_QUERY ? h(e) : u(e).display || e;
   if (!n) continue;
   let r = t.type === s.U.BOT_RESPONSE && !1 !== t.finished && !!t.step_blocks?.some(e => "pending_interaction" !== e.type);
   i.push({
    content: n,
    id: t.uuid,
    role: t.type === s.U.BOT_QUERY ? "user" : "assistant",
    ...r ? {
     workMessage: t
    } : {}
   })
  }
  return t && i.length > 0 && i.at(-1)?.role === "assistant" && i.pop(), i
 }, "W", 0, function(e, t) {
  if (0 === t.length) return e;
  if (0 === e.length) return t;

  function i(e, t, i) {
   return e.findIndex((e, n) => !i.has(n) && (t.id === e.id || t.role === e.role && ("user" === t.role ? t.content.trim() === e.content.trim() : x(t.content) === x(e.content))))
  }
  let n = Array.from({
    length: e.length
   }, () => -1),
   r = new Set;
  for (let [a, s] of e.entries()) {
   let e = i(t, s, r);
   e < 0 || (r.add(e), n[a] = e)
  }
  if (e.some((e, t) => n[t] < 0 && "assistant" === e.role)) {
   let n = [],
    r = new Set;
   for (let a of e) {
    let e = i(t, a, r);
    if (e >= 0) {
     r.add(e);
     let i = t[e];
     n.push({
      ...i,
      id: a.id
     });
     continue
    }
    n.push(a)
   }
   for (let e = 0; e < t.length; e += 1) {
    if (r.has(e)) continue;
    let i = t[e];
    i && n.push(i)
   }
   return n
  }
  let a = new Set(n.filter(e => e >= 0));
  if (0 === a.size) return [...t, ...e];
  let s = [],
   o = new Set,
   l = 0;
  for (let [i, r] of e.entries()) {
   let e = n[i] ?? -1;
   if (e < 0) {
    s.push(r);
    continue
   }
   for (; l < e;) {
    if (!a.has(l) && !o.has(l)) {
     let e = t[l];
     e && s.push(e), o.add(l)
    }
    l += 1
   }
   if (!o.has(e)) {
    let i = t[e];
    i && s.push({
     ...i,
     id: r.id
    }), o.add(e)
   }
   l = Math.max(l, e + 1)
  }
  for (let e = 0; e < t.length; e += 1) {
   if (o.has(e)) continue;
   let i = t[e];
   i && s.push(i)
  }
  return s
 }, "c", 0, function(e, t) {
  return e.length === t.length && e.every((e, i) => e.id === t[i]?.id && e.content === t[i]?.content && e.role === t[i]?.role && e.workMessage === t[i]?.workMessage)
 }, "H", 0, h, "N", 0, function(e) {
  let t = e.at(-1);
  return t?.type === s.U.BOT_RESPONSE && !1 === t.finished && !g(t)
 }, "v", 0, g, "b", 0, function(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
   let i = e[t];
   if (!i || i.type !== s.U.BOT_QUERY && i.type !== s.U.BOT_RESPONSE) continue;
   if (i.type === s.U.BOT_RESPONSE) return !1 === i.finished;
   let n = i.text?.trim() ?? "";
   if (!(!n || m(n))) return !0
  }
  return !1
 }, "G", 0, function(e) {
  if (!e?.length) return null;
  for (let t = e.length - 1; t >= 0; t -= 1) {
   let i = e[t];
   if (!i || i.type !== s.U.BOT_RESPONSE) continue;
   let n = i.text?.trim() ?? "";
   if (n) return {
    isError: !!i.is_error,
    text: n
   }
  }
  return null
 }, "J", 0, function(e) {
  let t = e.at(-1);
  return t?.type !== s.U.BOT_RESPONSE || !1 !== t.finished || g(t) ? "" : t.text ?? ""
 }, "S", 0, function(e) {
  if (!e?.length) return y;
  for (let t = e.length - 1; t >= 0; t -= 1) {
   let i = e[t];
   if (i && i.type === s.U.BOT_RESPONSE) {
    if (!1 === i.finished) return i;
    break
   }
  }
  return y
 }], 849738);
 var b = e.i(888009),
  _ = e.i(341331),
  v = e.i(743651),
  k = e.i(453484),
  w = e.i(186209),
  N = e.i(243438),
  z = e.i(824504),
  j = e.i(592116),
  S = e.i(146524),
  E = e.i(469171),
  I = e.i(658839),
  T = e.i(882662),
  U = e.i(85737),
  C = e.i(548701),
  P = e.i(670477);
 e.i(370954);
 var O = e.i(433389);
 let R = ["text-transparent", "bg-no-repeat", "bg-clip-text", "text-shimmer"];

 function q({
  className: e,
  children: t
 }) {
  let i = (0, S.useRef)(void 0);
  return void 0 === i.current && (i.current = Date.now() % 2e3), (0, b.jsx)("span", {
   className: (0, k.P)(e, R),
   style: {
    animationDelay: `-${i.current}ms`
   },
   children: t
  })
 }
 let M = 1e3 * T.O.slowest;

 function F({
  label: e,
  shimmer: t,
  animate: i
 }) {
  let [n, r] = (0, S.useState)(null), a = (0, S.useRef)(e), s = (0, I.p)(), o = i && !s;
  (0, S.useEffect)(() => {
   if (a.current === e) return;
   let t = a.current;
   if (a.current = e, !o) return;
   r(t);
   let i = setTimeout(() => r(null), M);
   return () => clearTimeout(i)
  }, [e, o]);
  let l = t ? (0, b.jsx)(q, {
   className: "block truncate",
   children: e
  }) : (0, b.jsx)("span", {
   className: "block truncate",
   children: e
  });
  return o ? (0, b.jsxs)("span", {
   className: "relative block min-w-0 overflow-hidden",
   children: [null !== n && (0, b.jsx)("span", {
    "aria-hidden": !0,
    className: "absolute inset-x-0 top-0 block truncate animate-thinkingStepRollOut",
    children: n
   }), (0, b.jsx)("span", {
    className: (0, k.P)("block min-w-0", null !== n && "animate-thinkingStepRollIn"),
    children: l
   })]
  }) : l
 }

 function $({
  step: e,
  shimmer: t,
  plain: i = !1,
  className: n
 }) {
  let r = "narration" === e.kind ? "font-regular [&_*]:!font-regular" : "font-semibold [&_*]:!font-semibold";
  return t ? (0, b.jsx)(q, {
   className: (0, k.P)("block w-fit text-subtle text-sm", r, n),
   children: e.titleText
  }) : (0, b.jsx)("span", {
   className: (0, k.P)("text-subtle text-sm [&_*]:!text-sm", r, n),
   children: i ? e.titleText : e.title
  })
 }

 function L(e) {
  let [t, i] = (0, S.useState)(null);
  return {
   open: t ?? e,
   toggle: () => i(t => !(t ?? e))
  }
 }

 function A({
  open: e,
  testId: t,
  as: i = "div",
  children: n
 }) {
  return (0, b.jsx)(i, {
   className: (0, k.P)("grid transition-[grid-template-rows] duration-slowest ease-out-strong motion-reduce:transition-none", e ? "grid-rows-[1fr]" : "grid-rows-[0fr]"),
   "data-expanded": e,
   "data-testid": t,
   inert: !e,
   children: (0, b.jsx)(i, {
    className: "overflow-hidden",
    children: n
   })
  })
 }

 function D({
  depth: e,
  className: t,
  testId: i,
  as: n = "div",
  children: r
 }) {
  return (0, b.jsx)(n, {
   className: (0, k.P)("flex flex-col gap-2", e > 0 && "border-l border-subtle pl-4", t),
   "data-testid": i,
   style: e > 1 ? {
    marginLeft: `${(e-1)*16}px`
   } : void 0,
   children: r
  })
 }

 function B({
  open: e
 }) {
  return e ? (0, b.jsx)(N.f, {
   size: 16
  }) : (0, b.jsx)(w.f, {
   size: 16
  })
 }

 function G({
  step: e
 }) {
  let [t, i] = (0, S.useState)(!1), n = e.tool?.iconUrl;
  return !n || t ? null : (0, b.jsx)("img", {
   src: n,
   alt: "",
   width: 16,
   height: 16,
   className: "block w-4 h-4 flex-none",
   onError: () => i(!0)
  })
 }

 function K({
  step: e,
  shimmer: t,
  autoExpanded: i,
  showToolIcon: n = !1
 }) {
  let r = (0, j.r)("otter-chat"),
   {
    open: a,
    toggle: s
   } = L(i),
   {
    input: o,
    output: l
   } = e.tool ?? {},
   c = [{
    label: r("thinking.toolInput"),
    value: o
   }, {
    label: r("thinking.toolOutput"),
    value: l
   }].filter(e => !!e.value);
  return (0, b.jsxs)("div", {
   className: (0, k.P)("flex flex-col gap-2 rounded-lg transition-[background-color,padding] duration-slowest ease-out-strong motion-reduce:transition-none", a && "bg-palette-gray-100 p-2"),
   "data-testid": "thinking-tool-call",
   children: [(0, b.jsxs)("button", {
    type: "button",
    className: "flex items-center gap-1 text-left",
    "aria-expanded": a,
    onClick: s,
    children: [n ? (0, b.jsx)(G, {
     step: e
    }) : null, (0, b.jsx)($, {
     step: e,
     shimmer: t
    }), (0, b.jsx)(B, {
     open: a
    })]
   }), (0, b.jsx)(A, {
    open: a,
    testId: "thinking-tool-call-details",
    children: (0, b.jsx)("div", {
     className: "flex flex-col gap-2 max-h-[120px] overflow-y-auto overscroll-contain",
     children: c.map(({
      label: e,
      value: t
     }) => (0, b.jsxs)("div", {
      className: "flex flex-col gap-1",
      children: [(0, b.jsx)("span", {
       className: "text-subtle text-sm font-semibold",
       children: e
      }), (0, b.jsx)("pre", {
       className: "text-subtle text-sm font-regular whitespace-pre-wrap break-words m-0",
       children: t
      })]
     }, e))
    })
   })]
  })
 }

 function W({
  step: e,
  shimmer: t,
  autoExpanded: i,
  showToolIcon: n = !1
 }) {
  return e.tool ? (0, b.jsx)(K, {
   step: e,
   shimmer: t,
   autoExpanded: i,
   showToolIcon: n
  }) : (0, b.jsxs)(b.Fragment, {
   children: [(0, b.jsx)($, {
    step: e,
    shimmer: t
   }), e.description && (0, b.jsx)("span", {
    className: "text-subtle text-sm font-regular [&_*]:!text-sm [&_*]:!font-regular italic line-clamp-2 break-words",
    children: e.description
   })]
  })
 }

 function Q(e) {
  return "running" === e.status
 }

 function Y({
  parent: e,
  children: t,
  autoExpanded: i,
  expandedToolKey: n,
  inFlightKeys: r
 }) {
  let a = t.length > 0,
   {
    open: s,
    toggle: o
   } = L(i),
   l = r.has(e.key);
  return (0, b.jsxs)("div", {
   className: "flex flex-col gap-2 py-2",
   "data-testid": "thinking-step-group",
   children: [a ? (0, b.jsxs)(b.Fragment, {
    children: [(0, b.jsxs)("button", {
     type: "button",
     className: "flex items-center gap-1 text-left",
     "aria-expanded": s,
     "data-testid": "thinking-step-parent",
     onClick: o,
     children: [(0, b.jsx)(G, {
      step: e
     }), (0, b.jsx)($, {
      step: e,
      shimmer: l
     }), (0, b.jsx)(B, {
      open: s
     })]
    }), e.description ? (0, b.jsx)("span", {
     className: "text-subtle text-sm font-regular [&_*]:!text-sm [&_*]:!font-regular italic line-clamp-2 break-words",
     children: e.description
    }) : null]
   }) : (0, b.jsx)(W, {
    step: e,
    shimmer: l,
    autoExpanded: e.key === n,
    showToolIcon: !0
   }), a ? (0, b.jsx)(A, {
    open: s,
    testId: "thinking-step-children",
    children: t.map(e => (0, b.jsx)(D, {
     depth: e.depth,
     className: "py-2",
     children: (0, b.jsx)(W, {
      step: e,
      shimmer: r.has(e.key),
      autoExpanded: e.key === n,
      showToolIcon: !0
     })
    }, e.key))
   }) : null]
  })
 }
 e.s(["f", 0, function({
  message: e,
  ignoreActiveSurface: t = !1,
  forceActiveThinking: i = !1,
  forceWorkMode: n = !1
 }) {
  let r = (0, j.r)("otter-chat"),
   a = (0, S.useRef)({
    messageUUID: "",
    areClosed: !1
   }),
   o = (0, S.useRef)(!1),
   [l, c] = (0, S.useState)(!1),
   u = (0, E.f)("chat_sandbox_agent"),
   d = (0, E.f)("work_mode_thinking_steps"),
   p = (0, E.f)("connectors_banners_in_chat"),
   f = (0, z.y)(P.W),
   m = (0, C.h)(f?.thread_uuid),
   h = u && d && (n || "Advanced" === m),
   g = (0, U.U)({
    message: e,
    useActivityStepBlocks: h,
    hideRequestConnectors: p
   }),
   y = (0, z.y)(P.l),
   x = !y.includes(e.uuid) && (0 === e.text.length || !e.finished && (0, s.B)(e.text) || i && !e.finished),
   I = e.finished || y.includes(e.uuid),
   T = !e.finished && x,
   R = h && !I,
   q = R ? function(e) {
    let t = e.findLast(e => "narration" !== e.kind),
     i = new Set,
     n = -1 / 0;
    for (let r = e.length - 1; r >= 0; r--) {
     let a = e[r];
     (Q(a) || a.key === t?.key || a.depth <= n) && (i.add(a.key), n = a.depth - 1)
    }
    return i
   }(g) : new Set,
   M = g.filter(e => q.has(e.key)),
   L = g.reduce((e, t) => t.tool ? t.key : e, void 0),
   B = g.reduce((e, t) => 0 === t.depth ? t.key : e, void 0);
  (0, S.useEffect)(() => {
   I && !o.current ? c(!1) : e.uuid !== a.current.messageUUID ? a.current = {
    messageUUID: e.uuid,
    areClosed: !1
   } : !h && e.blocks && e.blocks.length > 0 && !a.current.areClosed && (a.current = {
    messageUUID: e.uuid,
    areClosed: !0
   }, c(!1))
  }, [e, h, I]);
  let G = (0, z.y)(O.i);
  if (!t && u && G && !e.finished) return null;
  let K = !!e.is_agentic || i && !e.finished,
   J = g[g.length - 1],
   V = R ? r("thinking.thinking") : x && J ? J.titleText : r("thinking.showThinking"),
   H = l && g.length > 0,
   Z = H || 0 === M.length,
   X = (0, b.jsx)(A, {
    open: !H && M.length > 0,
    testId: "thinking-steps-active-preview",
    as: "span",
    children: (0, b.jsx)("span", {
     className: (0, k.P)("flex flex-col gap-1", Z && "pt-1"),
     children: M.map(e => (0, b.jsx)(D, {
      depth: e.depth,
      testId: "thinking-preview-step",
      as: "span",
      children: (0, b.jsx)($, {
       step: e,
       shimmer: q.has(e.key),
       plain: !0,
       className: "line-clamp-2"
      })
     }, e.key))
    })
   }),
   ee = () => {
    c(e => (e || (o.current = !0), !e))
   },
   et = R ? (0, b.jsx)("span", {
    className: "flex shrink-0 items-center mr-2",
    children: (0, b.jsx)(v.f, {
     size: "xxsm",
     "data-testid": "thinking-steps-spinner"
    })
   }) : null,
   ei = g.length > 0 ? l ? (0, b.jsx)(N.f, {
    size: 20
   }) : (0, b.jsx)(w.f, {
    size: 20
   }) : null,
   en = (0, b.jsxs)("button", {
    type: "button",
    "data-testid": "thinking-steps-trigger",
    "aria-expanded": H,
    className: "flex w-full cursor-pointer items-start px-4 py-[10px] text-left transition-colors hover:bg-button-ghost-bg-hover",
    onClick: ee,
    children: [(0, b.jsxs)("span", {
     className: "flex min-w-0 grow flex-col",
     children: [Z ? (0, b.jsxs)("span", {
      className: "flex items-center text-subtle text-sm font-semibold",
      children: [et, (0, b.jsx)("span", {
       className: "min-w-0 grow",
       children: (0, b.jsx)(F, {
        label: V,
        shimmer: T,
        animate: !0
       })
      })]
     }) : null, X]
    }), ei ? (0, b.jsx)("span", {
     className: "ml-2 flex shrink-0 items-center text-subtle",
     children: ei
    }) : null]
   }),
   er = (0, b.jsx)(_.f, {
    variant: "ghost",
    "data-testid": "thinking-steps-trigger",
    className: "text-subtle text-sm [&_*]:!text-sm font-semibold [&_*]:!font-semibold px-[6px] py-2 rounded-[10px] max-w-[300px]",
    iconEnd: ei,
    onClick: ee,
    children: (0, b.jsx)(F, {
     label: V,
     shimmer: T,
     animate: !1
    })
   }),
   ea = h ? en : er,
   es = h ? (function(e) {
    let t = [];
    for (let i of e) 0 === i.depth || 0 === t.length ? t.push({
     parent: i,
     children: []
    }) : t[t.length - 1].children.push(i);
    return t
   })(g).map(({
    parent: t,
    children: i
   }) => (0, b.jsx)(Y, {
    parent: t,
    children: i,
    autoExpanded: !I && (t.key === B || Q(t) || i.some(Q)),
    expandedToolKey: L,
    inFlightKeys: q
   }, `${e.uuid}-${t.key}`)) : g.map((t, i) => (0, b.jsx)("div", {
    className: (0, k.P)("flex flex-col gap-2", i === g.length - 1 && "mb-6"),
    children: (0, b.jsx)(W, {
     step: t,
     shimmer: q.has(t.key),
     autoExpanded: !1
    })
   }, `${e.uuid}-${t.key}`));
  return K && h ? (0, b.jsxs)("div", {
   className: "w-full flex flex-col rounded-xl border border-subtle overflow-hidden mb-3",
   children: [ea, (0, b.jsx)(A, {
    open: H,
    testId: "thinking-steps-panel",
    children: (0, b.jsx)("div", {
     className: "flex flex-col border-t border-subtle px-4 py-2",
     children: es
    })
   })]
  }) : K ? (0, b.jsxs)("div", {
   className: "flex flex-col items-start gap-6",
   children: [ea, l && (0, b.jsxs)("div", {
    className: "flex justify-start gap-4",
    children: [(0, b.jsx)("div", {
     className: "w-0 flex-shrink-0 self-stretch border-l border-subtle mb-6"
    }), (0, b.jsx)("div", {
     className: "flex flex-col gap-4",
     children: es
    })]
   })]
  }) : !y.includes(e.uuid) && 0 === e.text.length && (0, b.jsx)("div", {
   className: "text-subtle text-sm font-semibold italic",
   children: r("thinking.thinking")
  })
 }], 3150)
}, 608162, 358008, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(146524);
 e.s(["f", 0, function({
  iconUrl: e
 }) {
  let [n, r] = (0, i.useState)(!1);
  return n ? null : (0, t.jsx)("img", {
   src: e,
   alt: "",
   width: 16,
   height: 16,
   className: "block w-4 h-4 flex-none",
   onError: () => r(!0)
  })
 }], 608162);
 var n = e.i(197384);
 e.s(["f", 0, function({
  caption: e,
  enabled: i,
  children: r
 }) {
  return i ? (0, t.jsx)(n.f, {
   side: "top",
   caption: e,
   children: r
  }) : r
 }], 358008)
}, 294848, e => {
 "use strict";
 let t = "edit the summary:",
  i = /\n*\[summary_context\]([\s\S]*?)\[\/summary_context\]\s*$/,
  n = ["selected_text:", "span_ids:", "action_item_ids:", "cursor_context:", "edit_instruction:"];
 e.s(["f", 0, function(e) {
  var r;
  let a = e.match(i);
  if (!a) return null;
  let s = a[1].trim(),
   o = e.slice(0, a.index).trim();
  if (!o) return null;
  let l = (r = o).toLowerCase().startsWith(t) ? r.slice(t.length).trim() : r,
   {
    selectedText: c,
    cursorContext: u
   } = function(e) {
    let t = {},
     i = null,
     r = [],
     a = () => {
      null !== i && (t[i] = r.join("\n").trim()), i = null, r = []
     };
    for (let t of e.split("\n")) {
     let e = function(e) {
      let t = e.trimStart();
      return n.find(e => t.startsWith(e)) ?? null
     }(t);
     e ? (a(), i = e, r = [t.trimStart().slice(e.length)]) : null !== i && r.push(t)
    }
    return a(), {
     selectedText: t["selected_text:"] ?? "",
     cursorContext: t["cursor_context:"] ?? ""
    }
   }(s);
  return {
   userPrompt: l,
   canvasContext: {
    selectedText: c,
    cursorContext: u
   }
  }
 }])
}, 39778, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(453484),
  n = e.i(701746),
  r = e.i(129131),
  a = e.i(215435),
  s = e.i(899824),
  o = e.i(437086),
  l = e.i(592116),
  c = e.i(146524),
  u = e.i(562208),
  d = e.i(651207),
  p = e.i(664951);
 let f = "text-primary cursor-pointer focus-visible:outline-offset-4";
 e.s(["f", 0, function({
  className: e,
  dismissedPrivateChatBanner: m,
  variant: h,
  onClose: g
 }) {
  let y = (0, o.useRouter)(),
   x = (0, p.r)(),
   b = (0, l.r)("otter-chat.privateChatCommunicationEducation"),
   _ = (0, l.r)("otter-chat.aiPersonaEducation"),
   v = "personaEducation" === h,
   k = v ? _ : b,
   w = v ? r.f : n.f,
   N = (0, c.useRef)(null),
   z = (0, c.useCallback)(() => {
    (0, s.z)((0, a.ek)({
     Screen: x
    }))
   }, [x]);
  return ((0, d.f)({
   elementRef: N,
   onImpression: v ? z : void 0
  }), h) ? (0, t.jsx)("div", {
   ref: N,
   className: (0, i.P)("transition-[max-height] duration-500 ease-in-out", m ? "max-h-0" : "max-h-[52px]"),
   children: (0, t.jsxs)("div", {
    className: (0, i.P)("flex rounded-tl-lg rounded-tr-lg bg-palette-blue-100 items-center text-subtle text-xs font-semibold px-4 pt-3 pb-6", "transition-[transform,margin-top] duration-500 ease-in-out", m ? "mt-0 translate-y-[56px]" : (0, i.P)("translate-y-[14px] mt-[-6px]", e)),
    children: [(0, t.jsx)(w, {
     size: 16
    }), (0, t.jsx)("p", {
     className: "ml-1",
     children: k("title")
    }), (0, t.jsxs)("div", {
     className: "ml-auto flex items-center gap-4",
     children: [v && (0, t.jsx)("button", {
      type: "button",
      className: f,
      onClick: () => {
       (0, s.z)((0, a.Vz)({
        Screen: x
       })), y.push(u.H.SETTINGS_AI_PERSONALIZATION)
      },
      children: _("manageButton")
     }), (0, t.jsx)("button", {
      type: "button",
      className: f,
      onClick: () => {
       v && (0, s.z)((0, a.Lh)({
        Screen: x
       })), g()
      },
      children: k("closeButton")
     })]
    })]
   })
  }) : null
 }])
}, 51905, e => {
 "use strict";

 function t(e) {
  if (e) try {
   let t = new URL(e);
   return ["http:", "https:"].includes(t.protocol) && ["docs.google.com", "drive.google.com"].includes(t.hostname) ? e : void 0
  } catch {
   return
  }
 }
 e.s(["S", 0, t, "u", 0, function(e, i, n = !1) {
  return (i ?? []).flatMap((i, r) => {
   let a = i.status?.toLowerCase();
   if ("failed" === a || "error" === a) return [];
   let s = i.file_id ?? i.source_file_id ?? `${e}-attachment-${r}`,
    o = function(e) {
     let t = e.link;
     if (!t) return;
     let i = e.source?.toLowerCase(),
      n = t.toLowerCase(),
      r = i?.includes("google_drive") ?? !1,
      a = n.includes("docs.google.com") || n.includes("drive.google.com"),
      s = !e.status || "success" === e.status.toLowerCase();
     return r && a && s ? t : void 0
    }(i);
   if (o) {
    let e = i.filename ?? "";
    return [{
     id: s,
     name: (e.endsWith(".json.gzip") ? e.slice(0, -10) : e) || "Google Doc",
     url: t(o) ?? "",
     mimeType: "application/vnd.google-apps.document",
     presentation: n ? "pill" : "card"
    }]
   }
   return i.filename ? [{
    id: s,
    name: i.filename,
    url: "",
    mimeType: i.type?.includes("/") ? i.type : void 0,
    presentation: "pill"
   }] : []
  })
 }])
}, 193949, 618372, 277109, e => {
 "use strict";
 var t = e.i(146524),
  i = e.i(824504),
  n = e.i(659334);
 e.i(370954);
 var r = e.i(433389),
  a = e.i(670477),
  s = e.i(664951),
  o = e.i(134396);

 function l({
  messages: e,
  surfaceType: c,
  fallbackToolName: u,
  isSocketEvent: d,
  isHistoryInteraction: p,
  buildSurface: f
 }) {
  let {
   data: m
  } = (0, n.G)(), h = (0, i.F)(r.i), g = (0, i.y)(a.W), y = (0, i.y)(r.M), x = (0, t.useRef)(new Set), b = (0, t.useRef)(void 0), _ = g?.thread_uuid;
  (0, t.useEffect)(() => {
   x.current = new Set, b.current = void 0
  }, [_]), (0, t.useEffect)(() => {
   let t, i, n = m?.type === "chat_message" && m.message.thread_uuid === _ ? m.message : void 0,
    r = n?.event,
    a = n && r && d(r) ? {
     message: n,
     event: r
    } : void 0,
    l = e?.at(-1),
    g = l ? (t = l.step_blocks?.find(e => "pending_interaction" === e.type && !!e.pending_interaction?.request_id && p(e.pending_interaction))) ? (i = t.pending_interaction, {
     kind: t.kind ?? "permission_request",
     request_id: i.request_id,
     tool_name: i.tool_name ?? u,
     tool_input: i.tool_input,
     suggestions: i.suggestions,
     request_kind: i.kind
    }) : void 0 : void 0,
    v = b.current;
   if (v)
    if (g?.request_id === v.requestId) v.confirmedInHistory = !0, v.messageUuid = l?.uuid ?? v.messageUuid;
    else {
     let t = e?.findIndex(e => e.uuid === v.messageUuid),
      i = void 0 !== t && t >= 0 && t < (e?.length ?? 0) - 1,
      n = v.confirmedInHistory && t === (e?.length ?? 0) - 1;
     (i || n) && (b.current = void 0, h(e => e?.type === c && e.answerContext.requestId === v.requestId ? null : e))
    } let k = !!n && !e?.some(e => e.uuid === n.uuid),
    w = l && g && !k ? {
     message: l,
     event: g
    } : void 0,
    N = a ?? w;
   if (!N || !_) return;
   let {
    message: z,
    event: j
   } = N;
   if (y.has(j.request_id) || x.current.has(j.request_id)) return;
   let S = {
     sessionUuid: _,
     chatMessageUuid: (0, s.e)(z) ?? z.uuid,
     sourceMessageUuid: z.uuid,
     requestId: j.request_id,
     interactionKind: (0, o.V)(j),
     toolName: j.tool_name
    },
    E = f({
     event: j,
     answerContext: S,
     setSurface: e => h(e)
    });
   E && (x.current.add(j.request_id), b.current = {
    requestId: j.request_id,
    messageUuid: z.uuid,
    confirmedInHistory: w?.event.request_id === j.request_id
   }, h(E))
  }, [y, f, u, p, d, e, m, h, c, _])
 }

 function c(e) {
  return "permission_request" === e.kind && "AskUserQuestion" === e.tool_name
 }

 function u(e) {
  if (!e.tool_input?.questions?.length) return !1;
  let t = "tool_approval" === e.kind,
   i = !!e.tool_name && "AskUserQuestion" !== e.tool_name;
  return !t && !i
 }
 e.s(["f", 0, function(e) {
  l({
   messages: e,
   surfaceType: "user-select",
   fallbackToolName: "AskUserQuestion",
   isSocketEvent: c,
   isHistoryInteraction: u,
   buildSurface: (0, t.useCallback)(({
    event: e,
    answerContext: t,
    setSurface: i
   }) => {
    let n, r = (n = e.tool_input.questions, n?.length ? n.map(e => ({
     mode: e.multiSelect ? "multi" : "single",
     title: e.question,
     questionText: e.question,
     options: e.options.map((e, t) => ({
      id: String(t),
      label: e.label,
      description: e.description
     }))
    })) : []);
    if (!r.length) return;
    let a = r.map(() => ({
     selectedIds: [],
     otherText: ""
    }));
    return function e(t, i, n, r, a, s) {
     return {
      type: "user-select",
      steps: t,
      currentStep: i,
      stepAnswers: n,
      answerContext: a,
      toolInput: r,
      onSelect: o => {
       let l = n.map((e, t) => t === i ? {
        ...e,
        selectedIds: o,
        skipped: !1
       } : e);
       s(e(t, i, l, r, a, s))
      },
      onOtherTextChange: o => {
       let l = n.map((e, t) => t === i ? {
        ...e,
        otherText: o,
        skipped: !1
       } : e);
       s(e(t, i, l, r, a, s))
      },
      onGoToStep: (o, l) => {
       s(e(t, o, l ? n.map((e, t) => t === i ? l : e) : n, r, a, s))
      }
     }
    }(r, 0, a, {
     ...e.tool_input
    }, t, i)
   }, [])
  })
 }], 193949), e.s(["f", 0, function() {
  let e = (0, i.F)(r.i),
   n = (0, i.y)(a.W),
   s = n?.thread_uuid;
  (0, t.useEffect)(() => {
   e(e => e?.answerContext.sessionUuid === s ? e : null)
  }, [s, e])
 }], 618372);
 var d = e.i(592116);

 function p(e) {
  return "permission_request" === e.kind && "tool_approval" === e.request_kind
 }

 function f(e) {
  return "tool_approval" === e.kind
 }
 e.s(["f", 0, function(e) {
  let i = (0, d.r)("otter-chat.inputSurface");
  l({
   messages: e,
   surfaceType: "buttons-pane",
   fallbackToolName: "ToolApproval",
   isSocketEvent: p,
   isHistoryInteraction: f,
   buildSurface: (0, t.useCallback)(({
    event: e,
    answerContext: t
   }) => ({
    type: "buttons-pane",
    title: e.tool_input.questions?.[0]?.question?.trim() || void 0,
    approvalCard: e.tool_input.approval_card,
    answerContext: t,
    buttons: [{
     id: "deny",
     label: i("deny"),
     variant: "destructive",
     behavior: "deny"
    }, {
     id: "allow-for-session",
     label: i("allowForSession"),
     variant: "secondary",
     behavior: "allow",
     allowForSession: !0
    }, {
     id: "allow",
     label: i("allow"),
     variant: "primary",
     behavior: "allow"
    }]
   }), [i])
  })
 }], 277109)
}, 726522, 898485, e => {
 "use strict";
 var t = e.i(832531),
  i = e.i(592116),
  n = e.i(146524),
  r = e.i(469171),
  a = e.i(158299);
 let s = {
  chat: [{
   key: "any1",
   band: "any",
   usesName: !1
  }, {
   key: "any2",
   band: "any",
   usesName: !1
  }, {
   key: "any3",
   band: "any",
   usesName: !1
  }, {
   key: "any4",
   band: "any",
   usesName: !0
  }, {
   key: "any5",
   band: "any",
   usesName: !1
  }, {
   key: "any6",
   band: "any",
   usesName: !1
  }, {
   key: "any7",
   band: "any",
   usesName: !0
  }, {
   key: "morning1",
   band: "morning",
   usesName: !0
  }, {
   key: "afternoon1",
   band: "afternoon",
   usesName: !0
  }, {
   key: "evening1",
   band: "evening",
   usesName: !1
  }],
  work: [{
   key: "any1",
   band: "any",
   usesName: !1
  }, {
   key: "any2",
   band: "any",
   usesName: !1
  }, {
   key: "any3",
   band: "any",
   usesName: !1
  }, {
   key: "any4",
   band: "any",
   usesName: !1
  }, {
   key: "any5",
   band: "any",
   usesName: !1
  }, {
   key: "early1",
   band: "early",
   usesName: !1
  }, {
   key: "morning1",
   band: "morning",
   usesName: !1
  }, {
   key: "afternoon1",
   band: "afternoon",
   usesName: !0
  }, {
   key: "evening1",
   band: "evening",
   usesName: !0
  }, {
   key: "late1",
   band: "late",
   usesName: !1
  }]
 };
 e.s(["f", 0, function(e) {
  var o, l;
  let c, u, d, p, f, m = (0, i.r)("otter-chat"),
   h = (0, r.J)(),
   g = (0, r.f)("chat_sandbox_agent"),
   {
    data: y,
    isLoading: x
   } = (0, t.f)((0, a.f)()),
   b = y?.first_name,
   _ = !h && !x,
   v = (0, n.useRef)(null);
  return (g && _ && v.current?.mode !== e && (v.current = {
   mode: e,
   variant: (o = !!b, c = function(e = new Date) {
    let t = e.getHours();
    return t >= 4 && t < 6 ? "early" : t >= 6 && t < 12 ? "morning" : t >= 12 && t < 17 ? "afternoon" : t >= 17 && t < 22 ? "evening" : "late"
   }(), p = (d = (u = s[e]).filter(e => "any" === e.band || e.band === c)).filter(e => !e.usesName), f = u.filter(e => !e.usesName), (l = o ? d : p.length > 0 ? p : f)[Math.floor(Math.random() * l.length)])
  }), g && !_) ? "" : g && v.current ? m(`newChat.greetingVariants.${e}.${v.current.variant.key}`, {
   name: b ?? ""
  }) : m("newChat.greeting")
 }], 726522);
 var o = e.i(472293),
  l = e.i(215435),
  c = e.i(899824),
  u = e.i(664951),
  d = e.i(548701);
 let p = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"];
 e.s(["r", 0, 6e4, "J", 0, function({
  onTranscript: e,
  onError: t,
  tracking: i
 }) {
  let r = (0, u.r)(),
   a = (0, d.b)(),
   [s, f] = (0, n.useState)("idle"),
   [m, h] = (0, n.useState)(null),
   g = (0, n.useRef)(null),
   y = (0, n.useRef)(null),
   x = (0, n.useRef)(!1),
   b = (0, n.useRef)(!1),
   _ = (0, n.useCallback)(() => {
    y.current && clearTimeout(y.current), g.current?.stream.getTracks().forEach(e => {
     e.stop()
    }), g.current = null, h(null)
   }, []);
  (0, n.useEffect)(() => (b.current = !0, () => {
   b.current = !1, _()
  }), [_]);
  let v = (0, n.useCallback)(() => {
    g.current?.state === "recording" && g.current.stop()
   }, []),
   k = (0, n.useCallback)(async () => {
    let n;
    if (!x.current && !g.current) {
     x.current = !0, (0, c.z)((0, l.a0)(i ?? {
      Screen: r,
      SelectedChatMode: a
     }));
     try {
      if (n = await navigator.mediaDevices.getUserMedia({
        audio: !0
       }), !b.current) return void n.getTracks().forEach(e => {
       e.stop()
      });
      let i = n,
       r = p.find(e => MediaRecorder.isTypeSupported(e)),
       a = new MediaRecorder(i, {
        mimeType: r
       }),
       s = [];
      a.ondataavailable = e => {
       e.data.size > 0 && s.push(e.data)
      }, a.onstop = async () => {
       let i = new Blob(s, {
        type: a.mimeType
       });
       if (_(), b.current) {
        if (0 === i.size) {
         f("idle"), t?.("No audio was recorded");
         return
        }
        f("transcribing");
        try {
         let {
          data: n
         } = await (0, o.ms)({
          body: {
           file: i
          }
         });
         n ? e(n.transcript) : t?.("Dictation failed")
        } catch {
         t?.("Dictation failed")
        } finally {
         f("idle")
        }
       }
      }, g.current = a, a.start(), h(i), f("recording"), y.current = setTimeout(v, 6e4)
     } catch {
      n?.getTracks().forEach(e => {
       e.stop()
      }), _(), f("idle"), t?.("Microphone unavailable")
     } finally {
      x.current = !1
     }
    }
   }, [t, e, r, _, a, v, i]),
   w = (0, n.useCallback)(() => {
    "recording" === s ? v() : "idle" === s && k()
   }, [s, k, v]);
  return {
   status: s,
   stream: m,
   toggle: w,
   stop: v
  }
 }], 898485)
}, 387307, e => {
 "use strict";
 var t = e.i(146524),
  i = e.i(531771),
  n = e.i(978765);
 e.s(["f", 0, function(e) {
  let {
   data: r
  } = (0, n.U)(e);
  return (0, t.useMemo)(() => r?.filter(e => e.connected && e.enabled).flatMap(e => {
   let t = i.N[e.name];
   return t && "trackingName" in t ? [t.trackingName] : []
  }), [r])
 }])
}, 978765, e => {
 "use strict";
 var t = e.i(472293),
  i = e.i(832531),
  n = e.i(469171);
 let r = e => ["chat-integrations", e ?? "draft"];
 e.s(["u", 0, r, "U", 0, function(e) {
  let a = (0, n.g)("chat_integration_dropdown", "enabled"),
   s = (0, n.f)("connectors_banners_in_chat");
  return (0, i.f)({
   queryKey: r(e),
   enabled: a || s,
   queryFn: async () => (await (0, t.c0)({
    query: {
     chat_thread_uuid: e
    },
    throwOnError: !0
   })).data.integrations
  })
 }])
}, 594404, 594565, 58687, 751377, e => {
 "use strict";
 var t = e.i(376217),
  i = e.i(824504),
  n = e.i(146524),
  r = e.i(536142),
  a = e.i(469171),
  s = e.i(992151),
  o = e.i(150889),
  l = e.i(670477),
  c = e.i(850091),
  u = e.i(356161),
  d = e.i(466952),
  p = e.i(232606);

 function f() {
  let e = (0, p.f)(),
   {
    captureChatMode: t,
    trackLocalFileFailure: i
   } = (0, d.f)();
  return (0, n.useCallback)((n, r, a) => {
   e(n, r, a), "local" === a && i("processing", r, t())
  }, [t, e, i])
 }

 function m(e, t, i, n) {
  if ("deleted" === i) return e.set(l.$, e => e.filter(e => "local" !== e.source || e.fileId !== t)), !0;
  if ("ready" === i) return e.set(l.v, [t]), !0;
  if ("error" === i) {
   let i = (0, c.F)(e, t, "processing_failed");
   return i && n(i.name, "processing_failed", i.source), !0
  }
  return !1
 }

 function h() {
  let e = (0, i.f)(),
   t = f();
  return (0, n.useCallback)(async i => {
   let n = e.get(l.$).filter(e => "local" === e.source && e.fileId && (!i || i.includes(e.fileId)));
   await Promise.allSettled(n.map(async i => {
    let n = i.fileId;
    if (!n) return;
    let r = await (0, u.M)(n);
    m(e, n, r, t) || e.set(l.b, [{
     clientId: i.clientId,
     status: "processing",
     isLoading: !0
    }])
   }))
  }, [e, t])
 }
 e.s(["f", 0, f], 594565), e.s(["X", 0, m, "H", 0, h], 58687);
 var g = e.i(262419),
  y = e.i(215435),
  x = e.i(899824);

 function b(e, t) {
  if (e.add(t), e.size <= 200) return;
  let i = e.values().next().value;
  void 0 !== i && e.delete(i)
 }
 let _ = function({
  track: e = x.z,
  now: t = Date.now
 } = {}) {
  let i = new Map,
   n = new Map,
   r = new Set,
   a = new Set;
  return {
   stampSend: (e, r, a) => {
    let s = {
     sendTime: t(),
     mode: r
    };
    i.set(e, s), a && n.set(a, s)
   },
   clearSend: (e, t) => {
    i.delete(e), t && n.delete(t)
   },
   observe: ({
    message: s,
    context: o,
    now: l
   }) => {
    if ("bot_response" !== s.type) return;
    let c = s.query_message_uuid ?? s.chat_message_uuid ?? void 0,
     u = s.thread_uuid;
    if (u && c && !n.has(c)) {
     let e = i.get(u);
     e && n.set(c, e)
    }
    let d = ((e, t) => {
     if (t) {
      let e = n.get(t);
      if (e) return e
     }
     if (e) return i.get(e)
    })(u, c);
    if (!d) return;
    let p = {
     ChatMessageUUID: s.uuid,
     SelectedChatMode: d.mode.selectedChatMode,
     Expanded: o.expanded,
     Screen: o.screen
    };
    r.has(s.uuid) || (b(r, s.uuid), e((0, y.NH)(p))), !(!s.finished || a.has(s.uuid)) && (r.delete(s.uuid), b(a, s.uuid), e((0, y.rx)({
     ...p,
     ResponseLatencyMs: Math.max(0, (l ?? t()) - d.sendTime)
    })), c && n.get(c) === d && n.delete(c), u && i.get(u) === d && i.delete(u))
   },
   reset: () => {
    i.clear(), n.clear(), r.clear(), a.clear()
   }
  }
 }();

 function v(e, t, i) {
  _.stampSend(e, t, i)
 }

 function k(e, t) {
  _.clearSend(e, t)
 }
 e.s(["S", 0, k, "q", 0, function(e) {
  _.observe(e)
 }, "d", 0, v], 751377);
 var w = e.i(92716),
  N = e.i(548701),
  z = e.i(484884),
  j = e.i(128177);
 e.s(["f", 0, function() {
  let e = (0, t.d)(),
   c = (0, i.y)(l.j),
   u = (0, w.i)(),
   d = (0, i.y)(l.S),
   p = (0, i.y)(l.W),
   f = (0, N.O)(p?.thread_uuid),
   m = (0, N.l)(),
   y = (0, N.I)(),
   x = (0, i.y)(l.x),
   b = h(),
   _ = (0, a.f)("chat_sandbox_agent"),
   {
    isWorkModePendingPlan: S
   } = (0, j.f)(),
   {
    mutateAsync: E
   } = (0, o.R)(),
   {
    bumpSessionToTop: I
   } = (0, z.f)(),
   T = "clean" === (0, i.y)(s.u),
   U = (0, i.F)(s.Q);
  return {
   postMessage: (0, n.useCallback)(async (t, i, n, a, s, l, h) => {
    if (T) return void U({
     threadUuid: t,
     text: i,
     blocks: n,
     actionItemAndType: a,
     suggestedQuestionUuid: s,
     mode: l,
     contextRefs: h?.contextRefs,
     files: h?.files,
     origin: "handoff"
    });
    let w = (0, g.p)(e, t),
     N = m ? (0, g.S)(w) : void 0;
    if (f && p?.thread_uuid === t) return;
    let z = (0, g.K)(d[t]),
     j = N ? (0, g.k)(N) : l ?? (z ? (0, g.k)(z) : a ? "Advanced" : u);
    y(t, j, {
     overwrite: void 0 !== N
    });
    let C = {
     selectedChatMode: (0, g.F)(j, {
      useChatWorkModes: _
     })
    };
    if (a) {
     v(t, C);
     try {
      let e = await E({
       text: i,
       mode: (0, g.o)(j, {
        useChatWorkModes: _
       }),
       appid: r.Y,
       thread_uuid: t,
       blocks: n?.children,
       action_item_and_type: a,
       suggested_question_uuid: s
      });
      return I(t), e
     } catch (e) {
      throw k(t), e
     }
    }
    if (S && "Advanced" === j) return;
    v(t, C);
    let P = h?.omitAmbientContext === !0,
     O = h?.contextRefs ?? (P ? [] : c.map(e => {
      switch (e.type) {
       case "channel":
        return {
         type: "channel", id: e.context_id
        };
       case "speech":
        return {
         type: "speech", id: e.context_id
        };
       case "folder":
        return {
         type: "folder", id: e.context_id
        };
       case "company":
        return {
         type: "calendar_meeting_participant_organization", id: e.context_id
        };
       case "person":
        return {
         type: "calendar_meeting_participant_email", id: e.context_id
        };
       default:
        return null
      }
     }).filter(e => null !== e)),
     R = h?.files !== void 0 ? h.files.length > 0 ? h.files : void 0 : P || !x ? void 0 : x.split(",");
    try {
     let e = await E({
      text: i,
      mode: (0, g.o)(j, {
       useChatWorkModes: _
      }),
      appid: r.Y,
      thread_uuid: t,
      context_refs: O.length > 0 ? O : void 0,
      blocks: n?.children,
      files: R,
      suggested_question_uuid: s
     });
     return I(t), e
    } catch (e) {
     throw k(t), e instanceof o.a && 403 === e.status && R?.length && await b(R), e
    }
   }, [I, T, U, u, d, p, f, m, y, e, _, S, c, x, E, b])
  }
 }], 594404)
}, 80400, e => {
 "use strict";
 var t = e.i(146524);
 e.s(["f", 0, function({
  enabled: e,
  elementRef: i,
  rootRef: n,
  onImpression: r
 }) {
  let a = (0, t.useRef)(!1),
   s = (0, t.useRef)(r);
  s.current = r, (0, t.useEffect)(() => {
   if (!e || a.current) return;
   let t = i.current,
    r = n.current;
   if (!t || !r) return;
   let o = !1,
    l = () => {
     a.current || !o || "visible" === document.visibilityState && (a.current = !0, s.current(), c.disconnect(), document.removeEventListener("visibilitychange", u))
    },
    c = new IntersectionObserver(e => {
     o = e.some(e => e.isIntersecting), l()
    }, {
     root: r,
     threshold: 0
    }),
    u = () => {
     l()
    };
   return document.addEventListener("visibilitychange", u), c.observe(t), () => {
    c.disconnect(), document.removeEventListener("visibilitychange", u)
   }
  }, [e, i, n])
 }])
}, 128177, e => {
 "use strict";
 var t = e.i(832531),
  i = e.i(469171),
  n = e.i(565729),
  r = e.i(276508);
 let a = new Set([r.Y.PREMIUM, r.Y.PREMIUM_TRIAL, r.Y.TEAM, r.Y.ENTERPRISE]);
 e.s(["f", 0, function() {
  let e = (0, i.f)("chat_sandbox_agent"),
   r = (0, i.f)("work_mode_paywall"),
   {
    data: s
   } = (0, t.f)((0, n.f)()),
   o = s?.plan_type,
   l = e && r,
   c = l && null == o;
  return {
   isWorkModeUpsellGated: l && null != o && !a.has(o),
   isWorkModePendingPlan: c
  }
 }])
}, 356161, e => {
 "use strict";
 var t = e.i(472293),
  i = e.i(164901);
 async function n(e, n) {
  let r = (0, i.T)(e);
  if (!r) throw Error("Unsupported local chat file type");
  let {
   file_id: a,
   pre_signed_url: s
  } = (await (0, t.G8)({
   body: {
    filename: e.name,
    file_size: e.size,
    content_type: r,
    target: {
     type: "chat"
    }
   },
   throwOnError: !0
  })).data;
  if (n?.(a), !s) throw Error("Missing local chat file upload URL");
  let o = await fetch(s, {
   method: "PUT",
   headers: {
    "Content-Type": r
   },
   body: e
  });
  if (!o.ok) throw Error(`Local chat file upload failed (${o.status})`);
  return a
 }
 async function r(e) {
  let i = await (0, t.MU)({
   path: {
    file_id: e
   },
   throwOnError: !1
  });
  if (i.response?.status === 404) return "deleted";
  if (i.data) return i.data.status;
  throw i.error
 }
 e.s(["M", 0, r, "O", 0, n])
}, 164901, e => {
 "use strict";
 var t = e.i(140828);
 let i = 25 * t.f,
  n = 100 * t.f,
  r = {
   pdf: "application/pdf",
   docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
   pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
   xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
   csv: "text/csv",
   txt: "text/plain",
   md: "text/markdown",
   markdown: "text/markdown",
   png: "image/png",
   jpg: "image/jpeg",
   jpeg: "image/jpeg",
   webp: "image/webp"
  },
  a = Object.keys(r).map(e => `.${e}`).join(",");

 function s(e) {
  let t = function(e) {
   let t = e.lastIndexOf(".");
   if (!(t <= 0)) return e.slice(t + 1).toLowerCase()
  }(e);
  return t ? r[t] : void 0
 }

 function o(e) {
  let t = s(e.name);
  if (t) return e.type || t
 }
 e.s(["x", 0, a, "T", 0, o, "k", 0, s, "c", 0, function(e) {
  return !!e?.types.includes("Files")
 }, "t", 0, function(e) {
  return {
   clientId: crypto.randomUUID(),
   name: e.name,
   mimeType: o(e) ?? "application/octet-stream",
   source: "local",
   size: String(e.size),
   status: "uploading",
   isLoading: !0
  }
 }, "U", 0, function(e, t) {
  let r = [],
   a = [],
   s = t.length,
   l = t.reduce((e, t) => {
    let i;
    return e + (Number.isFinite(i = Number.parseInt(t.size ?? "0", 10)) ? i : 0)
   }, 0);
  for (let t of e) o(t) ? 0 === t.size ? a.push({
   file: t,
   reason: "empty"
  }) : t.size > i ? a.push({
   file: t,
   reason: "size"
  }) : s >= 10 ? a.push({
   file: t,
   reason: "count"
  }) : l + t.size > n ? a.push({
   file: t,
   reason: "total"
  }) : (r.push(t), s += 1, l += t.size) : a.push({
   file: t,
   reason: "type"
  });
  return {
   accepted: r,
   rejected: a
  }
 }])
}, 466952, e => {
 "use strict";
 var t = e.i(215435),
  i = e.i(899824),
  n = e.i(376217),
  r = e.i(824504),
  a = e.i(146524),
  s = e.i(469171),
  o = e.i(548701),
  l = e.i(134396);
 e.s(["f", 0, function() {
  let e = (0, r.f)(),
   c = (0, n.d)(),
   u = (0, s.f)("chat_sandbox_agent"),
   {
    Screen: d,
    Expanded: p
   } = (0, l.w)(),
   f = (0, a.useCallback)(() => (0, o.N)(e, c, u), [c, u, e]),
   m = (0, a.useCallback)((e, n, r) => {
    (0, i.z)((0, t.Ap)({
     Screen: d,
     Expanded: p,
     SelectedChatMode: r,
     LocalFileFailureStep: e,
     LocalFileFailureReason: n
    }))
   }, [p, d, f]);
  return {
   captureChatMode: f,
   trackLocalFileFailure: m
  }
 }])
}, 232606, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(316057),
  n = e.i(491969),
  r = e.i(592116),
  a = e.i(146524);
 e.s(["f", 0, function() {
  let e = (0, r.r)("otter-chat");
  return (0, a.useCallback)((r, a, s) => {
   let o = "local" === s ? e(`localUploads.processingErrors.${a}`, {
    name: r
   }) : e("toasts.failedToProcessFileName", {
    name: r
   });
   (0, i.a)((0, t.jsx)(n.F, {
    showCloseIcon: !0,
    description: o
   }))
  }, [e])
 }])
}, 748947, e => {
 "use strict";
 var t = e.i(888009),
  i = e.i(316057),
  n = e.i(491969),
  r = e.i(824504),
  a = e.i(592116),
  s = e.i(146524),
  o = e.i(155520),
  l = e.i(670477),
  c = e.i(356161),
  u = e.i(466952);

 function d(e) {
  if (e && "object" == typeof e && "code" in e) return null == e.code ? void 0 : String(e.code)
 }

 function p(e) {
  return 403 === (0, o.K)(e) && "86" === d(e)
 }
 e.s(["v", 0, d, "S", 0, p, "m", 0, function() {
  let e = (0, r.f)(),
   f = (0, a.r)("otter-chat.localUploads"),
   {
    captureChatMode: m,
    trackLocalFileFailure: h
   } = (0, u.f)();
  return (0, s.useCallback)(r => {
   let a = m();
   for (let {
     file: s,
     attachment: u
    }
    of r)(0, c.O)(s, t => {
    e.set(l.b, [{
     clientId: u.clientId,
     fileId: t
    }])
   }).then(t => {
    let i = e.get(l.$).find(e => e.clientId === u.clientId);
    i?.status === "uploading" && e.set(l.b, [{
     clientId: u.clientId,
     fileId: t,
     status: "processing",
     isLoading: !0
    }])
   }).catch(r => {
    let s = (0, o.K)(r),
     c = 400 === s && void 0 === d(r),
     m = p(r);
    m && e.set(l.u, !0), e.set(l.b, [{
     clientId: u.clientId,
     status: "error",
     isLoading: !1,
     error: "upload_failed"
    }]);
    let g = m ? "feature_disabled" : 415 === s ? "type" : c ? "size" : 429 === s ? "rate_limit" : "upload_failed";
    h("upload", g, a), (0, i.a)((0, t.jsx)(n.F, {
     showCloseIcon: !0,
     description: "feature_disabled" === g ? f("uploadErrors.featureDisabled") : "type" === g ? f("uploadErrors.type", {
      name: u.name
     }) : "size" === g ? f("uploadErrors.size", {
      name: u.name
     }) : "rate_limit" === g ? f("uploadErrors.rateLimit") : f("uploadErrors.failed", {
      name: u.name
     })
    }))
   })
  }, [e, f, m, h])
 }])
}, 531771, e => {
 "use strict";
 let t = {
  "notion-mcp": {
   apiName: "notion-mcp",
   key: "notion",
   displayName: "Notion",
   trackingName: "notion_mcp",
   action: "oauth",
   oauthClient: "notion-mcp-oauth",
   redirectPath: "/oauth-callback?source=notion"
  },
  "jira-mcp": {
   apiName: "jira-mcp",
   key: "jira",
   displayName: "Jira",
   trackingName: "jira_mcp",
   action: "oauth",
   oauthClient: "jira-mcp-oauth",
   redirectPath: "/oauth-callback?source=jira"
  },
  "github-mcp": {
   apiName: "github-mcp",
   key: "github",
   displayName: "Github",
   trackingName: "github_mcp",
   action: "oauth",
   oauthClient: "github-mcp-oauth",
   redirectPath: "/oauth-callback?source=github"
  },
  "google-mcp": {
   apiName: "google-mcp",
   key: "gmail",
   displayName: "Gmail",
   trackingName: "google_mcp",
   action: "oauth",
   oauthClient: "google-mcp-oauth",
   redirectPath: "/oauth-callback?source=gmail"
  },
  "google-drive": {
   apiName: "google-drive",
   key: "gdrive",
   displayName: "Google Drive",
   trackingName: "google_drive",
   action: "oauth",
   oauthClient: "google-drive-oauth",
   redirectPath: "/oauth-callback?source=google_docs"
  },
  slack: {
   apiName: "slack",
   key: "slack",
   displayName: "Slack",
   trackingName: "slack",
   action: "oauth",
   oauthClient: "slack-mcp-oauth",
   redirectPath: "/oauth-callback?source=slack"
  },
  salesforce: {
   apiName: "salesforce",
   key: "salesforce",
   displayName: "Salesforce",
   trackingName: "salesforce",
   action: "redirect",
   href: e.i(562208).A.SETTINGS_INTEGRATIONS
  },
  "web-search": {
   apiName: "web-search",
   key: "webSearch",
   displayName: "Web Search",
   action: "toggle",
   iconUrl: "https://public.otter.ai/img/icon-web-search.svg"
  }
 };
 e.s(["N", 0, t, "M", 0, [{
  name: "jira-mcp",
  display_name: "Jira",
  connected: !1,
  enabled: !1,
  icon_url: "https://public.otter.ai/img/icon-jira.svg"
 }, {
  name: "notion-mcp",
  display_name: "Notion",
  connected: !1,
  enabled: !1,
  icon_url: "https://public.otter.ai/img/icon-notion.svg"
 }, {
  name: "google-mcp",
  display_name: "Gmail",
  connected: !1,
  enabled: !1,
  icon_url: "https://public.otter.ai/img/icon-gmail.svg"
 }, {
  name: "google-drive",
  display_name: "Google Drive",
  connected: !1,
  enabled: !1,
  icon_url: "https://public.otter.ai/img/icon-gdrive.svg"
 }]])
}, 819181, e => {
 "use strict";
 let t = ["needs_input", "unread"];
 e.s(["U", 0, function(e) {
  return t.find(t => e.includes(t))
 }, "y", 0, function(e) {
  return t.some(t => t === e)
 }])
}, 90327, e => {
 "use strict";
 var t = e.i(156859),
  i = e.i(531771),
  n = e.i(333599);
 let r = "private_chat_connector_resume_pending",
  a = "private_chat_connector_resume_draft",
  s = new Set;

 function o(e) {
  return !!(e?.connected && e.enabled && !e.needs_reconnect)
 }

 function l(e) {
  if (!e) return null;
  try {
   let t = JSON.parse(e);
   if ("object" != typeof t || null === t || "string" != typeof t.threadUuid || "string" != typeof t.responseMessageUuid || !Array.isArray(t.requestedNames)) return null;
   let i = t.requestedNames.filter(e => "string" == typeof e && e.length > 0);
   if (0 === i.length) return null;
   let n = Array.isArray(t.declinedNames) ? t.declinedNames.filter(e => "string" == typeof e && e.length > 0) : [];
   return {
    threadUuid: t.threadUuid,
    responseMessageUuid: t.responseMessageUuid,
    queryMessageUuid: "string" == typeof t.queryMessageUuid ? t.queryMessageUuid : void 0,
    requestedNames: i,
    declinedNames: n
   }
  } catch {
   return null
  }
 }

 function c(e) {
  t.f.setItem(r, JSON.stringify(e))
 }

 function u() {
  t.f.removeItem(a)
 }

 function d(e, t, i) {
  return !!e && !!i && e.threadUuid === i && e.responseMessageUuid === t
 }
 e.s(["k", 0, function(e) {
  return !s.has(e) && (s.add(e), !0)
 }, "K", 0, u, "i", 0, function() {
  t.f.removeItem(r)
 }, "Z", 0, function(e) {
  return e.map(e => i.N[e]?.displayName ?? e)
 }, "c", 0, function(e) {
  let t = e?.context_refs;
  if (!t?.length) return;
  let i = t.flatMap(e => e.type && e.ref_id ? [{
   type: e.type,
   id: e.ref_id
  }] : []);
  return i.length > 0 ? i : void 0
 }, "Y", 0, function(e, t, i) {
  return d(e, t, i) ? e?.declinedNames ?? [] : []
 }, "X", 0, function(e) {
  s.delete(e)
 }, "d", 0, function(e, t) {
  if (e)
   for (let i of e.pages) {
    let e = i.messages.find(e => e.uuid === t);
    if (e) return e
   }
 }, "E", 0, function() {
  return l(t.f.getItem(r))
 }, "q", 0, function(e, t) {
  if (!e) return !1;
  for (let i of e.pages)
   for (let e of i.messages)
    if (e.uuid !== t.uuid && "bot_response" === e.type && 0 !== (0, n.x)(e.step_blocks ?? []).length && e.created_at > t.created_at) return !0;
  return !1
 }, "h", 0, function(e, t) {
  if (!e) return !1;
  for (let i of e.pages)
   for (let e of i.messages)
    if (e.uuid !== t.uuid && ("bot_query" === e.type || "service_query" === e.type) && e.created_at > t.created_at) return !0;
  return !1
 }, "r", 0, d, "a", 0, function(e, t) {
  return new Intl.ListFormat(t, {
   style: "long",
   type: "conjunction"
  }).format(e)
 }, "D", 0, function() {
  let e = l(t.f.getItem(a));
  u(), e && c(e)
 }, "s", 0, function(e, t, i) {
  let n = new Set(i);
  return e.filter(e => !n.has(e) && o(t?.find(t => t.name === e)))
 }, "b", 0, function(e) {
  t.f.setItem(a, JSON.stringify(e))
 }, "Q", 0, c, "w", 0, function(e, t, n, r = !1) {
  let a = new Set(n);
  return e.filter(e => {
   if (a.has(e)) return !1;
   let n = i.N[e];
   if (!n) return !1;
   if (void 0 === t) return !0;
   let s = t.find(t => t.name === e);
   return (!!s || !!r || "toggle" === n.action) && !o(s)
  })
 }])
}, 253603, e => {
 "use strict";
 e.s(["f", 0, function(e, t) {
  let {
   localContextHash: i,
   expectedMode: n,
   unmatchedPendingCount: r = 1
  } = t;
  if (!e || "contextual_suggested_question" !== e.type || !e.message || i && e.message.context_hash !== i) return {
   status: "ignored"
  };
  let a = e.message.mode ?? e.message.metadata?.mode;
  return n && a && a !== n ? {
   status: "ignored"
  } : n && !a && r > 1 ? {
   status: "stale"
  } : {
   status: "resolved",
   data: {
    questions: e.message.questions_json,
    context_hash: e.message.context_hash,
    mode: a
   }
  }
 }])
}, 663559, 308138, 750756, e => {
 "use strict";

 function t(e) {
  return e ? [...e.querySelectorAll('[role="option"]')].filter(e => !e.hasAttribute("data-disabled")) : []
 }
 e.s(["M", 0, function(e, i) {
  if (!e) return !1;
  let n = e.querySelector('[role="option"][data-highlighted]:not([data-disabled])');
  if (n) return n.click(), !0;
  let r = t(e);
  if (0 === r.length) return !1;
  let a = Math.min(Math.max(i, 0), r.length - 1);
  return r[a]?.click(), !0
 }, "G", 0, function(e, i) {
  let n = t(e);
  if (0 === n.length) return 0;
  let r = Math.min(Math.max(i, 0), n.length - 1);
  for (let [e, t] of n.entries()) t.toggleAttribute("data-highlighted", e === r);
  return n[r]?.scrollIntoView?.({
   block: "nearest"
  }), r
 }, "K", 0, t, "R", 0, function(e, i) {
  let n = t(e);
  if (0 === n.length) return 0;
  let r = n.findIndex(e => e.hasAttribute("data-highlighted"));
  return Math.min(n.length - 1, Math.max(0, (-1 === r ? -1 : r) + i))
 }], 663559);
 var i = e.i(408491),
  n = e.i(824504),
  r = e.i(146524),
  a = e.i(593225),
  s = e.i(337602),
  o = e.i(472293),
  l = e.i(38697);
 async function c() {
  let e = (await (0, o.VE)({
   throwOnError: !1
  })).data;
  return e?.status === "OK" && e?.token ? e.token : null
 }
 async function u(e) {
  let t = new FormData;
  t.append("source_file_id", e.source_file_id), t.append("filename", e.filename), t.append("file_size", e.file_size), t.append("content_type", e.content_type), t.append("view_link", e.view_link);
  let i = await (0, l.f)("upload_google_drive_document", {
    method: "POST",
    body: t
   }),
   n = await i.json().catch(() => void 0);
  if (!i.ok || n?.status !== "OK" || !n.file_id) throw Error(n?.message ?? `Upload failed for ${e.filename}`);
  return {
   file_id: n.file_id
  }
 }
 e.s(["i", 0, c, "N", 0, u], 308138), e.i(768590);
 var d = e.i(230113),
  p = e.i(820585),
  f = e.i(953470),
  m = e.i(670477),
  h = e.i(215484);
 let g = (0, i.$)("google-drive-picker"),
  y = "application/vnd.google-apps.document",
  x = new Set([401, 403]);

 function b(e) {
  if (!e || "object" != typeof e) return !1;
  let t = "status" in e && "number" == typeof e.status ? e.status : "result" in e && e.result && "object" == typeof e.result && "error" in e.result && e.result.error && "object" == typeof e.result.error && "code" in e.result.error && "number" == typeof e.result.error.code ? e.result.error.code : void 0;
  return void 0 !== t && x.has(t)
 }
 let _ = async e => Promise.all(e.map(e => window.gapi.client.drive.files.get({
  fileId: e.id,
  supportsAllDrives: !0,
  fields: "id,name,size,capabilities,webViewLink,mimeType"
 })));
 e.s(["U", 0, b, "O", 0, ({
  shouldOpenPicker: e = !1,
  onError: t
 }) => {
  let i = (0, n.F)(m.r),
   o = (0, n.F)(m.F),
   l = (0, n.F)(m.b),
   x = (0, p.f)(),
   {
    openAuthorizationPage: v
   } = (0, h.f)(),
   k = (0, s.useConfig)("GOOGLE_DRIVE_PICKER_API_KEY"),
   w = (0, s.useConfig)("GOOGLE_DRIVE_PICKER_APP_ID"),
   N = (0, r.useRef)(null),
   z = (0, n.y)(d.f).googleDrivePicker,
   j = e => {
    (0, f.L)(t => {
     t.gapi.client.setToken({
      access_token: e
     })
    })
   },
   S = (0, r.useCallback)(async (e = !0) => {
    if (e && N.current) return j(N.current), N.current;
    let t = null;
    try {
     t = await c()
    } catch (e) {
     g.error({
      eventName: "FetchFilePickerTokenFailed",
      error: e
     })
    }
    return t ? (N.current = t, j(t), t) : (v({
     oauthClient: "google-drive-oauth",
     redirectPath: a.U,
     appName: "Google Drive"
    }), null)
   }, [v]),
   E = (0, r.useCallback)(e => !!e.id && (Number.parseInt(e.size || "0", 10) > 0x20000000 ? (t?.(Error(`Your file (${e.name}) is too large. The maximum file size is 512MB.`)), !1) : e.capabilities?.canDownload !== !1 || (t?.(Error(`Your account does not have permission to download ${e.name}`)), !1)), [t]),
   I = (0, r.useCallback)(async e => {
    try {
     let n = e;
     e.length > 10 && (n = e.slice(0, 10), t?.(Error("You may only upload 10 files at a time.")));
     let r = n.filter(E).map(e => ({
      clientId: e.id,
      sourceFileId: e.id,
      name: e.name ?? "",
      url: e.webViewLink,
      mimeType: e.mimeType ?? "application/octet-stream",
      size: e.size,
      source: "google_drive",
      isLoading: !0
     }));
     if (x.get(m.$).length + r.length > 10) return void t?.(Error("You may only upload 10 files at a time."));
     i(r);
     let a = r.map(async e => {
       try {
        let {
         file_id: t
        } = await u({
         source_file_id: e.sourceFileId,
         filename: e.name,
         file_size: String(e.size || "0"),
         content_type: e.mimeType,
         view_link: e.url ?? ""
        });
        return {
         clientId: e.clientId,
         sourceFileId: e.sourceFileId,
         fileId: t,
         isUploadSuccess: !0
        }
       } catch (t) {
        return {
         clientId: e.clientId,
         sourceFileId: e.sourceFileId,
         isUploadSuccess: !1,
         error: t instanceof Error ? t.message : "Upload failed"
        }
       }
      }),
      s = await Promise.all(a),
      c = s.filter(e => e.isUploadSuccess && e.fileId).map(e => ({
       clientId: e.clientId,
       fileId: e.fileId
      }));
     c.length > 0 && l(c);
     let d = s.filter(e => !e.isUploadSuccess);
     d.length > 0 && (d.forEach(e => {
      o(e.sourceFileId)
     }), t?.(Error(`Failed to upload ${d.length} files`)))
    } catch (e) {
     t && t(e)
    }
   }, [i, x, t, o, l, E]),
   T = (0, r.useCallback)(e => {
    if (e[window.google.picker.Response.ACTION] === window.google.picker.Action.PICKED) {
     let i = e[window.google.picker.Response.DOCUMENTS];
     i && _(i).then(e => I(e.map(e => e.result))).catch(e => t?.(e))
    }
   }, [I, t]),
   U = (0, r.useCallback)(e => {
    (0, f.L)(t => {
     let i = new t.google.picker.DocsView(t.google.picker.ViewId.DOCUMENTS);
     i.setMode(t.google.picker.DocsViewMode.LIST), i.setMimeTypes(y), new t.google.picker.PickerBuilder().addView(i).enableFeature(google.picker.Feature.MULTISELECT_ENABLED).setOAuthToken(e).setDeveloperKey(k ?? "").setAppId(w ?? "").setCallback(T).build().setVisible(!0)
    })
   }, [T, k, w]);
  return {
   requestGoogleDriveAccess: (0, r.useCallback)(async () => {
    let t = await S(!1);
    t && e && U(t)
   }, [S, U, e]),
   listGoogleDriveFiles: (0, r.useCallback)(async (e = "") => {
    if (!z) throw Error("Google Drive client is still loading");
    if (!await S()) return [];
    let t = e.replaceAll("\\", "\\\\").replaceAll("'", "\\'"),
     i = t ? ` and name contains '${t}'` : "",
     n = {
      q: `mimeType = '${y}' and trashed = false${i}`,
      orderBy: "viewedByMeTime desc",
      pageSize: 20,
      spaces: "drive",
      supportsAllDrives: !0,
      includeItemsFromAllDrives: !0,
      fields: "files(id,name,size,capabilities,webViewLink,mimeType,viewedByMeTime)"
     },
     r = () => {
      let e = (0, f.h)(e => e.gapi.client.drive.files.list(n), null);
      if (!e) throw Error("Google Drive client is still loading");
      return e
     };
    try {
     return (await r()).result.files ?? []
    } catch (e) {
     if (!b(e)) throw e;
     if (N.current = null, !await S()) return [];
     return (await r()).result.files ?? []
    }
   }, [S, z]),
   attachGoogleDriveFiles: I
  }
 }], 750756)
}, 70664, e => {
 "use strict";
 var t = e.i(472293),
  i = e.i(965296);
 class n extends TypeError {
  constantName;
  expectedType;
  cause;
  name;
  constructor(e, t, i) {
   super(`Expected constant ${e} to be of type ${t}`), this.constantName = e, this.expectedType = t, this.cause = i, this.name = "ExternalConstantQueryTypeError"
  }
 }
 e.s(["u", 0, n, "g", 0, function({
  name: e,
  type: r = "string"
 }, a = {}) {
  return {
   ...a,
   queryKey: ["constants", e],
   queryFn: async () => (function(e, t, i) {
    try {
     switch (t) {
      case "number":
       return Number(e.trim());
      case "boolean": {
       let t = JSON.parse(e);
       if ("boolean" != typeof t) throw Error("Expected a boolean");
       return t
      }
      case "json":
       return JSON.parse(e);
      case "string":
       return e;
      default:
       throw Error("Unsupported type")
     }
    } catch (e) {
     throw new n(i, t, e)
    }
   })((await (0, t.v3)({
    query: {
     constants_list: e
    },
    throwOnError: !0
   })).data.constant_map[e], r, e),
   staleTime: i.A
  }
 }])
}, 213223, 280165, e => {
 "use strict";
 var t = e.i(38697);
 async function i(e) {
  let i = new FormData;
  i.append("message_uuid", e);
  let n = await (0, t.f)("chat_delete_message", {
   method: "POST",
   body: i
  });
  if (!n.ok) {
   let e = await n.text();
   throw Error(`Delete chat message failed: ${n.status} ${n.statusText}${e?` - ${e}`:""}`)
  }
  return n.json()
 }
 async function n(e, i, n) {
  let r = new FormData;
  r.append("chat_message_uuid", e), r.append("rating", String(i)), r.append("feedback", n ?? "");
  let a = await (0, t.f)("chat_rate_message", {
   method: "POST",
   body: r
  });
  if (!a.ok) {
   let e = await a.text();
   throw Error(`Rate chat message failed: ${a.status} ${a.statusText}${e?` - ${e}`:""}`)
  }
  return a.json()
 }
 e.s(["f", 0, i], 213223), e.s(["f", 0, n], 280165)
}, 150889, e => {
 "use strict";
 var t = e.i(491482),
  i = e.i(38697);
 class n extends Error {
  status;
  code;
  constructor(e, t, i) {
   super(t), this.name = "PrivateChatPostMessageError", this.status = e, this.code = i
  }
 }

 function r(e, t) {
  return e.code === t || e.code === String(t) || RegExp(`"code"\\s*:\\s*${t}\\b`).test(e.message)
 }
 async function a(e) {
  let t = `chat/session/${e.thread_uuid}/message`,
   r = {
    text: e.text,
    mode: e.mode,
    appid: e.appid,
    thread_uuid: e.thread_uuid,
    context_refs: e.context_refs ?? void 0,
    blocks: e.blocks ? JSON.stringify(e.blocks) : void 0,
    files: e.files,
    action_item_and_type: e.action_item_and_type ?? void 0,
    suggested_question_uuid: e.suggested_question_uuid
   },
   a = await (0, i.f)(t, {
    method: "POST",
    headers: {
     "Content-Type": "application/json"
    },
    body: JSON.stringify(r)
   });
  if (!a.ok) {
   let e = await a.text(),
    t = function(e) {
     try {
      let t = JSON.parse(e);
      if (!t || "object" != typeof t) return {};
      return {
       message: "message" in t && "string" == typeof t.message ? t.message : void 0,
       code: "code" in t && ("string" == typeof t.code || "number" == typeof t.code) ? t.code : void 0
      }
     } catch {
      return {}
     }
    }(e);
   throw new n(a.status, t.message || `Private chat post message failed: ${a.status} ${a.statusText}${e?` - ${e}`:""}`, t.code)
  }
  return a.json()
 }
 let s = ["privateChatPostMessage"];
 e.s(["a", 0, n, "$", 0, function(e) {
  return e instanceof n && 409 === e.status && (/Session mode does not match/i.test(e.message) || /session_mode_mismatch/i.test(e.message) || r(e, 16))
 }, "v", 0, function(e) {
  return e instanceof n && 404 === e.status && (/Thread has been deleted/i.test(e.message) || r(e, 21))
 }, "B", 0, a, "R", 0, function() {
  return (0, t.f)({
   mutationKey: s,
   mutationFn: a
  })
 }])
}, 630060, e => {
 "use strict";
 var t = e.i(472293),
  i = e.i(965296),
  n = e.i(70664);
 e.s(["f", 0, function({
  name: e,
  type: r = "string"
 }, a = {}) {
  return {
   ...a,
   queryKey: ["constants", e],
   queryFn: async () => (function(e, t, i) {
    try {
     switch (t) {
      case "number":
       return Number(e.trim());
      case "boolean": {
       let t = JSON.parse(e);
       if ("boolean" != typeof t) throw Error("Expected a boolean");
       return t
      }
      case "json":
       return JSON.parse(e);
      case "string":
       return e;
      default:
       throw Error("Unsupported type")
     }
    } catch (e) {
     throw new n.u(i, t, e)
    }
   })((await (0, t.v3)({
    query: {
     constants_list: e
    },
    throwOnError: !0
   })).data.constant_map[e], r, e),
   staleTime: i.A
  }
 }])
}]);

//# sourceMappingURL=1tyw8su6riq5h.js.map