(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 262849, 352190, 288446, e => {
 "use strict";
 var t = e.i(38697);
 let n = "living-page-recent-emojis",
  i = [{
   className: "text-palette-gray-700",
   id: "gray",
   swatchClassName: "bg-palette-gray-500"
  }, {
   className: "text-palette-red-600",
   id: "red",
   swatchClassName: "bg-palette-red-600"
  }, {
   className: "text-palette-orange-700",
   id: "orange",
   swatchClassName: "bg-palette-orange-700"
  }, {
   className: "text-palette-yellow-700",
   id: "yellow",
   swatchClassName: "bg-palette-yellow-700"
  }, {
   className: "text-palette-green-700",
   id: "green",
   swatchClassName: "bg-palette-green-700"
  }, {
   className: "text-palette-blue-600",
   id: "blue",
   swatchClassName: "bg-palette-blue-600"
  }, {
   className: "text-palette-purple-600",
   id: "purple",
   swatchClassName: "bg-palette-purple-600"
  }, {
   className: "text-palette-pink-600",
   id: "pink",
   swatchClassName: "bg-palette-pink-600"
  }];

 function r(e) {
  if ("string" == typeof e) try {
   return r(JSON.parse(e))
  } catch {
   return null
  }
  if (!e || "object" != typeof e || !("kind" in e)) return null;
  if ("emoji" === e.kind && "emoji" in e && "string" == typeof e.emoji) {
   let t = e.emoji.trim();
   return t ? {
    emoji: t,
    kind: "emoji"
   } : null
  }
  if ("icon" === e.kind && "name" in e && "color" in e && "string" == typeof e.name && "string" == typeof e.color) {
   let t = e.name.trim(),
    n = i.find(t => t.id === e.color);
   return t && n ? {
    color: n.id,
    kind: "icon",
    name: t
   } : null
  }
  return null
 }

 function a() {
  try {
   let e = window.localStorage.getItem(n);
   if (!e) return [];
   let t = JSON.parse(e);
   if (!Array.isArray(t)) return [];
   return t.filter(e => "string" == typeof e)
  } catch {
   return []
  }
 }

 function o(e) {
  return !e || "owner" === e || "edit" === e
 }

 function s(e, t) {
  return e.sources.some(e => "channel" === e.source_type && e.source_otid === t)
 }

 function l(e, t) {
  return e.sources.some(e => "company" === e.source_type && e.source_otid === t)
 }
 e.s(["x", 0, 80, "h", 0, 20, "m", 0, 24, "z", 0, function(e) {
  return i.find(t => t.id === e)?.className ?? "text-palette-gray-700"
 }, "a", 0, i, "Z", 0, r, "E", 0, function(e) {
  return e[Math.floor(Math.random() * e.length)] ?? e[0]
 }, "M", 0, a, "S", 0, function(e) {
  let t = [e, ...a().filter(t => t !== e)].slice(0, 16);
  try {
   window.localStorage.setItem(n, JSON.stringify(t))
  } catch {}
  return t
 }], 352190), e.s(["f", 0, [{
  description: "Decisions, risks, owners",
  key: "account_brief",
  prompt: "Create an account brief from the selected sources. Include the account overview, what we heard, a table of evaluation signals, decisions, risks, owners, and next steps. Use only details supported by the sources.",
  title: "Account brief"
 }, {
  description: "Progress and milestones",
  key: "weekly_project_update",
  prompt: "Create a weekly project update from the selected sources. Include progress since the last update, milestones, risks, decisions needed, owners, and next steps. Use only details supported by the sources.",
  title: "Weekly project update"
 }, {
  description: "Context and follow-through",
  key: "decision_log",
  prompt: "Create a decision log from the selected sources. Capture each decision, its context, owner, status, open questions, and follow-through. Use only details supported by the sources.",
  title: "Decision log"
 }, {
  description: "Market and positioning",
  key: "competitive_brief",
  prompt: "Create a competitive brief from the selected sources. Include market context, competitors, positioning, evidence, risks, and recommended next steps. Use only details supported by the sources.",
  title: "Competitive brief"
 }]], 288446);
 let u = {
   account: "Account",
   channel: "Channel",
   decision_log: "Decision log",
   project: "Project",
   recurring: "Recurring",
   topic: "Topic"
  },
  c = /^(.*?)\[([^\]]+)\](.*)$/,
  d = ["living-pages"],
  g = ["living-pages", "shared"],
  p = [...d, "paginated"],
  f = [...g, "paginated"];

 function w(e) {
  return ["living-pages", e]
 }

 function _(e, t) {
  let n = r(e.icon);
  return n ? {
   ...e,
   icon: n
  } : void 0 !== t ? {
   ...e,
   icon: t
  } : e
 }

 function y(e, t) {
  return e && e.page_otid === t.page_otid ? {
   ...e,
   ...t,
   ottie_chat_uuid: Object.hasOwn(t, "ottie_chat_uuid") ? t.ottie_chat_uuid : e.ottie_chat_uuid,
   ottie_sidebar_open: Object.hasOwn(t, "ottie_sidebar_open") ? t.ottie_sidebar_open : e.ottie_sidebar_open,
   last_viewed_at: Object.hasOwn(t, "last_viewed_at") ? t.last_viewed_at : e.last_viewed_at,
   has_unseen_autosync: Object.hasOwn(t, "has_unseen_autosync") ? t.has_unseen_autosync : e.has_unseen_autosync
  } : t
 }
 async function m(e, t) {
  let n = await e.json().catch(() => null);
  if (e.ok) return n;
  let i = "object" == typeof n && n && "message" in n ? String(n.message) : e.statusText;
  throw Error(`${t} failed: ${e.status} ${i}`)
 }

 function h(e) {
  return new URLSearchParams(e).toString()
 }
 async function v(e = "Untitled") {
  let n = await (0, t.f)("create_living_page", {
   body: h({
    title: e
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  return (await m(n, "Create page")).living_page
 }
 async function b(e) {
  let n = await (0, t.f)("get_living_page", {
   queryParams: {
    page_otid: e
   }
  });
  return _((await m(n, "Load page")).living_page)
 }
 async function S(e) {
  let n = await (0, t.f)("mark_living_page_viewed", {
   body: h({
    page_otid: e
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  await m(n, "Mark page viewed")
 }
 async function O({
  pageOtid: e,
  version: n,
  visitId: i
 }) {
  let r = await (0, t.f)("mark_living_page_viewed", {
    body: h({
     page_otid: e,
     version: String(n),
     visit_id: i
    }),
    headers: {
     "content-type": "application/x-www-form-urlencoded"
    },
    method: "POST"
   }),
   a = await m(r, "Load changes since your last visit");
  if (!Object.hasOwn(a, "baseline")) throw Error("Page changes are not available yet.");
  return a
 }
 async function x(e, n, i) {
  let r = await (0, t.f)(e, {
    queryParams: {
     page_number: String(n)
    }
   }),
   a = await m(r, i),
   o = a.living_pages.map(e => _(e));
  return {
   pages: o,
   pagination: a.pagination ?? {
    has_next: !1,
    has_previous: n > 1,
    page_number: n,
    page_size: 10,
    total_count: o.length,
    total_pages: +(o.length > 0)
   }
  }
 }
 async function k() {
  let e = await (0, t.f)("list_living_pages");
  return (await m(e, "List pages")).living_pages.map(e => _(e))
 }
 async function P() {
  let e = await (0, t.f)("list_shared_living_pages");
  return (await m(e, "List shared pages")).living_pages.map(e => _(e))
 }
 async function I() {
  return m(await (0, t.f)("list_living_page_topics"), "List topics")
 }
 async function N() {
  return m(await (0, t.f)("cluster_living_page_topics", {
   method: "POST"
  }), "Find topics")
 }
 async function C({
  name: e,
  removeSpeechOtids: n,
  topicId: i
 }) {
  let r = {
   topic_id: i
  };
  return void 0 !== e && (r.name = e), void 0 !== n && (r.remove_speech_otids = JSON.stringify(n)), m(await (0, t.f)("update_living_page_topic", {
   body: h(r),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  }), "Update topic")
 }
 async function R({
  mode: e,
  pageOtid: n,
  people: i,
  permission: r
 }) {
  let a = await (0, t.f)("set_living_page_share", {
   body: h({
    mode: e,
    page_otid: n,
    people: JSON.stringify(i),
    permission: r
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  return (await m(a, "Update sharing")).living_page
 }
 async function T({
  pageOtid: e,
  threadUuid: n
 }) {
  let i = await (0, t.f)("set_living_page_ottie_chat", {
   body: h({
    page_otid: e,
    thread_uuid: n
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  return (await m(i, "Update Ottie chat")).living_page
 }
 async function L({
  pageOtid: e,
  open: n
 }) {
  let i = await (0, t.f)("set_living_page_ottie_sidebar", {
   body: h({
    page_otid: e,
    open: n ? "true" : "false"
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  return (await m(i, "Update Ottie sidebar")).living_page
 }
 async function j(e) {
  let n = await (0, t.f)("delete_living_page", {
   body: h({
    page_otid: e
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  await m(n, "Delete page")
 }
 async function E() {
  let e = await (0, t.f)("list_living_page_suggestions"),
   n = await m(e, "List suggestions");
  return {
   run: n.run,
   sandbox: n.sandbox,
   suggestions: n.suggestions
  }
 }
 async function q(e) {
  let n = await (0, t.f)("list_living_page_channel_suggestions", {
    queryParams: {
     channel_id: e
    }
   }),
   i = await m(n, "List channel suggestions");
  return {
   run: i.run,
   sandbox: i.sandbox,
   suggestions: i.suggestions
  }
 }
 async function M(e) {
  let n = await (0, t.f)("list_living_page_company_suggestions", {
    queryParams: {
     company_id: e
    }
   }),
   i = await m(n, "List company suggestions");
  return {
   run: i.run,
   sandbox: i.sandbox,
   suggestions: i.suggestions
  }
 }
 async function U() {
  let e = await (0, t.f)("refresh_living_page_suggestions", {
    method: "POST"
   }),
   n = await m(e, "Refresh suggestions");
  return {
   run: n.run,
   sandbox: n.sandbox,
   suggestions: n.suggestions
  }
 }

 function z(e) {
  return "string" == typeof e ? h({
   suggestion_key: e
  }) : h({
   suggestion_key: e.suggestionKey,
   ...e.channelId ? {
    channel_id: e.channelId
   } : {},
   ...e.companyId ? {
    company_id: e.companyId
   } : {}
  })
 }
 async function A(e) {
  let n = await (0, t.f)("dismiss_living_page_suggestion", {
   body: z(e),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  await m(n, "Dismiss suggestion")
 }
 async function D(e) {
  let n = await (0, t.f)("create_living_page_from_suggestion", {
   body: z(e),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  return (await m(n, "Create page from suggestion")).living_page
 }
 async function J(e) {
  let n = await (0, t.f)("retry_living_page_generation", {
   body: h({
    page_otid: e
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  return (await m(n, "Retry page generation")).living_page
 }
 async function $({
  endpoint: e,
  pageOtid: n,
  sourceOtid: i,
  sourceType: r
 }) {
  let a = await (0, t.f)(e, {
   body: h({
    page_otid: n,
    source_otid: i,
    source_type: r
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  return (await m(a, "add_living_page_source" === e ? "Add source" : "Remove source")).living_page
 }

 function B({
  pageOtid: e,
  sourceOtid: t,
  sourceType: n
 }) {
  return $({
   endpoint: "add_living_page_source",
   pageOtid: e,
   sourceOtid: t,
   sourceType: n
  })
 }
 async function F(e, t) {
  return !t || s(e, t) ? e : B({
   pageOtid: e.page_otid,
   sourceOtid: t,
   sourceType: "channel"
  })
 }
 async function W(e, t) {
  return !t || l(e, t) ? e : B({
   pageOtid: e.page_otid,
   sourceOtid: t,
   sourceType: "company"
  })
 }
 async function G({
  currentVersion: e,
  icon: n,
  pageOtid: i,
  spans: r,
  title: a
 }) {
  let o = {
   current_version: String(e),
   page_otid: i,
   spans: JSON.stringify(r),
   title: a
  };
  void 0 !== n && (o.icon = JSON.stringify(n));
  let s = await (0, t.f)("save_living_page", {
   body: h(o),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  return _((await m(s, "Save page")).living_page, n)
 }
 async function H({
  currentVersion: e,
  icon: n,
  ops: i,
  pageOtid: r,
  spanOrder: a,
  title: o
 }) {
  let s = {
   current_version: String(e),
   ops: JSON.stringify(i),
   page_otid: r,
   title: o
  };
  null != a && (s.span_order = JSON.stringify(a)), void 0 !== n && (s.icon = JSON.stringify(n));
  let l = await (0, t.f)("patch_living_page", {
   body: h(s),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  return _((await m(l, "Patch page")).living_page, n)
 }
 async function K({
  ops: e,
  pageOtid: n,
  pageVersion: i,
  patchSeq: r,
  selection: a,
  spanOrder: o,
  viewerId: s
 }) {
  let l = {
   ops: JSON.stringify(e),
   page_otid: n,
   page_version: String(i),
   viewer_id: s
  };
  null != r && (l.patch_seq = String(r)), null != o && (l.span_order = JSON.stringify(o)), void 0 !== a && (l.selection = null === a ? "null" : JSON.stringify(a));
  let u = await (0, t.f)("update_living_page_live_patch", {
   body: h(l),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  await m(u, "Live patch page")
 }
 async function Q({
  pageOtid: e,
  pageVersion: n,
  selection: i,
  viewerId: r
 }) {
  let a = await (0, t.f)("update_living_page_presence", {
   body: h({
    page_otid: e,
    page_version: String(n),
    selection: null === i ? "null" : JSON.stringify(i),
    viewer_id: r
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  await m(a, "Update living page presence")
 }
 async function V(e) {
  let n = await (0, t.f)("list_living_page_versions", {
    queryParams: {
     page_otid: e
    }
   }),
   i = await m(n, "List page versions"),
   r = Array.isArray(i.authors) ? i.authors : Object.values(i.authors ?? {}),
   a = {};
  for (let e of r) null != e.user_id && (a[String(e.user_id)] = e);
  return {
   ...i,
   authors: a
  }
 }
 async function Y({
  pageOtid: e,
  revisionId: n
 }) {
  let i = await (0, t.f)("get_living_page_version", {
   queryParams: {
    page_otid: e,
    revision_id: n
   }
  });
  return (await m(i, "Load page version")).version
 }
 async function X({
  currentVersion: e,
  pageOtid: n,
  revisionId: i
 }) {
  let r = await (0, t.f)("restore_living_page_version", {
   body: h({
    current_version: String(e),
    page_otid: n,
    revision_id: i
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  return _((await m(r, "Restore page version")).living_page)
 }
 async function Z({
  currentVersion: e,
  direction: n,
  pageOtid: i
 }) {
  let r = await (0, t.f)(`${n}_living_page`, {
   body: h({
    current_version: String(e),
    page_otid: i
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  return (await m(r, "undo" === n ? "Undo" : "Redo")).living_page
 }
 async function ee({
  currentVersion: e,
  pageOtid: n,
  prompt: i
 }) {
  let r = await (0, t.f)("generate_living_page", {
   body: h({
    current_version: String(e),
    page_otid: n,
    prompt: i
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  return (await m(r, "Generate page")).living_page
 }
 async function et(e, t) {
  if (!e.body) throw Error("Stream response body missing");
  let n = e.body.getReader(),
   i = new TextDecoder,
   r = "";

  function a(e) {
   let n = e.split("\n").find(e => e.startsWith("data: "));
   n && t(JSON.parse(n.slice(6)))
  }
  for (;;) {
   let {
    done: e,
    value: t
   } = await n.read(), o = (r += i.decode(t, {
    stream: !e
   })).indexOf("\n\n");
   for (; - 1 !== o;) a(r.slice(0, o)), o = (r = r.slice(o + 2)).indexOf("\n\n");
   if (e) break
  }
  r.trim() && a(r)
 }
 async function en(e, {
  mode: n = "update"
 } = {}) {
  let i = await (0, t.f)("sync_living_page", {
   body: h({
    mode: n,
    page_otid: e
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  return (await m(i, "rebuild" === n ? "Rebuild page" : "Update page")).generation
 }
 async function ei({
  action: e,
  editId: n,
  pageOtid: i
 }) {
  let r = await (0, t.f)("resolve_living_page_edit", {
   body: h({
    action: e,
    edit_id: n,
    page_otid: i
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  return (await m(r, "accept" === e ? "Accept suggestion" : "Dismiss suggestion")).living_page
 }
 async function er({
  editId: e,
  pageOtid: n
 }) {
  let i = await (0, t.f)("undo_applied_sync_edit", {
   body: h({
    edit_id: e,
    page_otid: n
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  return (await m(i, "Undo sync edit")).living_page
 }
 async function ea({
  generationMode: e,
  pageOtid: n
 }) {
  let i = await (0, t.f)("stop_living_page_run", {
   body: h({
    generation_mode: e,
    page_otid: n
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  return (await m(i, "Stop")).generation
 }
 async function eo({
  answers: e,
  generationMode: n,
  pageOtid: i,
  requestId: r
 }) {
  let a = await (0, t.f)("answer_living_page_question", {
   body: h({
    answers: JSON.stringify(e),
    behavior: "allow",
    generation_mode: n,
    page_otid: i,
    request_id: r
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST"
  });
  return (await m(a, "Answer question")).generation
 }
 async function es({
  draft: e,
  pageOtid: n,
  purpose: i = "write",
  signal: r
 }) {
  let a = await (0, t.f)("suggest_living_page_prompts", {
   body: h({
    draft: e,
    page_otid: n,
    purpose: i
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST",
   signal: r
  });
  return (await m(a, "Suggest prompts")).prompts
 }
 async function el({
  onChunk: e,
  pageOtid: n,
  prompt: i,
  selectedText: r,
  signal: a
 }) {
  let o = await (0, t.f)("generate_living_page_inline_edit_stream", {
   body: h({
    page_otid: n,
    prompt: i,
    selected_text: r
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST",
   signal: a
  });
  o.ok ? await et(o, function(t) {
   if ("delta" === t.type && e(t.text), "error" === t.type) throw Error(t.message)
  }) : await m(o, "Generate inline edit")
 }
 async function eu({
  history: e,
  onChunk: n,
  pageOtid: i,
  question: r,
  signal: a
 }) {
  let o = await (0, t.f)("ask_living_page_stream", {
   body: h({
    history: JSON.stringify(e),
    page_otid: i,
    question: r
   }),
   headers: {
    "content-type": "application/x-www-form-urlencoded"
   },
   method: "POST",
   signal: a
  });
  o.ok ? await et(o, function(e) {
   if ("delta" === e.type && n(e.text), "error" === e.type) throw Error(e.message)
  }) : await m(o, "Ask Ottie")
 }
 let ec = ["image/png", "image/jpeg", "image/webp", "image/gif"];
 async function ed({
  file: e,
  pageOtid: n
 }) {
  var i;
  let r = e.type;
  if (!ec.includes(r)) throw Error(`Unsupported image type: ${r||"unknown"}`);
  let a = new FormData;
  a.append("page_otid", n), a.append("file", e);
  let o = await (0, t.f)("upload_living_page_image", {
    body: a,
    method: "POST"
   }),
   s = await m(o, "Upload image"),
   l = await (i = e, new Promise((e, t) => {
    if ("function" == typeof createImageBitmap) return void createImageBitmap(i).then(t => {
     let {
      height: n,
      width: i
     } = t;
     t.close(), e({
      height: n,
      width: i
     })
    }).catch(t);
    if ("u" < typeof Image || "u" < typeof URL) return void t(Error("No image decoder available"));
    let n = URL.createObjectURL(i),
     r = new Image;
    r.onload = () => {
     e({
      height: r.naturalHeight,
      width: r.naturalWidth
     }), URL.revokeObjectURL(n)
    }, r.onerror = () => {
     URL.revokeObjectURL(n), t(Error("Could not decode image"))
    }, r.src = n
   })).catch(() => void 0);
  return {
   key: s.key,
   ...l ?? {}
  }
 }
 async function eg({
  key: e,
  pageOtid: n
 }) {
  let i = await (0, t.f)("resolve_living_page_image", {
   queryParams: {
    key: e,
    page_otid: n
   }
  });
  return (await m(i, "Resolve image")).url
 }
 e.s(["Ro", 0, 10, "oR", 0, B, "BI", 0, eo, "w4", 0, F, "s9", 0, W, "Sk", 0, o, "Db", 0, function(e) {
  return o(e)
 }, "qw", 0, N, "UX", 0, v, "VY", 0, D, "rU", 0, j, "Kf", 0, A, "O2", 0, ee, "dT", 0, b, "w3", 0, Y, "qv", 0, function(e) {
  e.invalidateQueries({
   exact: !0,
   queryKey: d
  }), e.invalidateQueries({
   exact: !0,
   queryKey: g
  }), e.invalidateQueries({
   queryKey: p
  }), e.invalidateQueries({
   queryKey: f
  })
 }, "Lk", 0, function(e) {
  return e?.status === "running" || e?.status === "waiting"
 }, "oW", 0, function(e) {
  return e?.status === "running" && "sync" === e.kind
 }, "mN", 0, q, "qB", 0, M, "pj", 0, E, "fB", 0, I, "Iw", 0, V, "t1", 0, k, "si", 0, function(e = 1) {
  return x("list_living_pages", e, "List pages")
 }, "gp", 0, P, "mJ", 0, function(e = 1) {
  return x("list_shared_living_pages", e, "List shared pages")
 }, "cb", 0, function(e) {
  return {
   source_otid: e,
   source_type: "channel"
  }
 }, "V$", 0, function(e) {
  return ["living-pages", "channel-suggestions", e]
 }, "nq", 0, function(e) {
  return {
   source_otid: e,
   source_type: "company"
  }
 }, "mf", 0, function(e) {
  return ["living-pages", "company-suggestions", e]
 }, "tY", 0, s, "RF", 0, l, "qu", 0, w, "Qz", 0, function({
  source_otid: e,
  source_type: t
 }) {
  return `${t}:${e}`
 }, "EG", 0, ["living-pages", "suggestions"], "Pj", 0, ["living-pages", "topics"], "tx", 0, function(e) {
  return u[e] ?? e
 }, "TN", 0, function(e, t) {
  return ["living-pages", e, "version", t]
 }, "G$", 0, function(e) {
  return ["living-pages", e, "versions"]
 }, "yC", 0, _, "cM", 0, d, "bj", 0, g, "_t", 0, S, "W6", 0, y, "Rp", 0, O, "Oj", 0, p, "Cl", 0, H, "i", 0, U, "q_", 0, function({
  pageOtid: e,
  sourceOtid: t,
  sourceType: n
 }) {
  return $({
   endpoint: "remove_living_page_source",
   pageOtid: e,
   sourceOtid: t,
   sourceType: n
  })
 }, "Yj", 0, ei, "Ac", 0, eg, "Lo", 0, X, "s6", 0, J, "pP", 0, G, "az", 0, function(e, t) {
  e.setQueryData(w(t.page_otid), e => y(e, t))
 }, "vl", 0, T, "GR", 0, L, "Up", 0, R, "M3", 0, f, "Gm", 0, function(e) {
  let t = c.exec(e);
  return t ? {
   after: t[3] ?? "",
   before: t[1] ?? "",
   highlight: t[2] ?? ""
  } : {
   after: "",
   before: e,
   highlight: ""
  }
 }, "at", 0, Z, "p5", 0, ea, "Le", 0, eu, "cN", 0, el, "q$", 0, es, "GH", 0, en, "Ir", 0, er, "Vq", 0, K, "SM", 0, Q, "xC", 0, C, "uL", 0, ed, "pS", 0, function(e, t) {
  function n(n) {
   e.setQueryData(n, e => e?.map(e => e.page_otid === t.page_otid ? {
    ...e,
    ...t
   } : e))
  }
  n(d), n(g)
 }], 262849)
}, 670477, e => {
 "use strict";
 var t = e.i(606214),
  n = e.i(108186),
  i = e.i(156859);
 let r = (0, n.j)(() => i.f),
  a = !1,
  o = {
   ...r,
   getItem: (e, t) => {
    let n = r.getItem(e, t),
     i = !a;
    if (a = !0, i && n && "object" == typeof n && "isNew" in n && n.isNew) {
     let t = {
      ...n,
      isNew: !1
     };
     return r.setItem(e, t), t
    }
    return n
   }
  },
  s = (0, n.N)("activeChatSession", void 0, o, {
   getOnInit: !0
  }),
  l = (0, n.N)("scrollPosition", void 0, (0, n.j)(() => i.f), {
   getOnInit: !0
  }),
  u = (0, n.N)("minHeight", 0, (0, n.j)(() => i.f), {
   getOnInit: !0
  }),
  c = (0, n.N)("msgContext", [], (0, n.j)(() => i.f), {
   getOnInit: !0
  }),
  d = (0, t.g)({}),
  g = (0, t.g)(new Set),
  p = (0, t.g)(!1),
  f = (0, t.g)(null),
  w = (0, t.g)(null),
  _ = (0, t.g)(50),
  y = (0, n.N)("pathname", "", (0, n.j)(() => i.f), {
   getOnInit: !0
  }),
  m = (0, t.g)(void 0),
  h = (0, n.N)("lastViewedAt", {}, (0, n.j)(() => i.f), {
   getOnInit: !0
  }),
  v = (0, t.g)([]),
  b = (0, t.g)(void 0),
  S = (0, t.g)(null);
 (0, t.g)(null);
 let O = (0, t.g)(void 0);
 (0, t.g)(null), (0, t.g)(null), (0, t.g)(null);
 let x = (0, t.g)([]),
  k = (0, t.g)(e => {
   let t = e(x).flatMap(e => !e.fileId || e.isLoading || "error" === e.status || e.error ? [] : [e.fileId]);
   return t.length > 0 ? t.join(",") : void 0
  }),
  P = (0, t.g)(null, (e, t, n) => {
   let i = [...e(x)];
   n.forEach(e => {
    let t = i.findIndex(t => t.clientId === e.clientId); - 1 === t ? i.push(e) : i[t] = {
     ...i[t],
     ...e
    }
   }), t(x, i)
  }),
  I = (0, t.g)(null, (e, t, n) => {
   if (!n.length) return;
   let i = new Map(n.map(e => [e.clientId, e])),
    r = e(x);
   t(x, r.map(e => {
    let t = i.get(e.clientId);
    return t ? {
     ...e,
     fileId: t.fileId ?? e.fileId,
     status: t.status ?? e.status,
     isLoading: t.isLoading ?? e.isLoading,
     error: "error" in t ? t.error : e.error
    } : e
   }))
  }),
  N = (0, t.g)(null, (e, t, n) => {
   let i = e(x);
   t(x, i.filter(e => e.clientId !== n))
  }),
  C = (0, t.g)([]),
  R = (0, t.g)(null, (e, t, n) => {
   if (!n || 0 === n.length) return;
   let i = new Set(n),
    r = e(x);
   t(x, r.map(e => [e.sourceFileId, e.fileId].filter(e => !!e).some(e => i.has(e)) ? {
    ...e,
    status: "ready",
    isLoading: !1,
    error: void 0
   } : e))
  }),
  T = (0, t.g)(null, (e, t, n, i = "processing_failed") => {
   let r = e(x),
    a = r.find(e => e.sourceFileId === n || e.fileId === n);
   if (!a) return;
   t(x, "local" === a.source ? r.map(e => e.clientId === a.clientId ? {
    ...e,
    status: "error",
    isLoading: !1,
    error: i
   } : e) : r.filter(e => e.clientId !== a.clientId));
   let o = e(C);
   t(C, [...o, a])
  }),
  L = (0, t.g)(null, (e, t) => {
   t(x, [])
  }),
  j = (0, t.g)(!1),
  E = (0, n.N)("chatModeSelection", null, void 0, {
   getOnInit: !0
  }),
  q = (0, n.N)("chatWorkModeSelection", null, void 0, {
   getOnInit: !0
  }),
  M = (0, t.g)(null);
 (0, t.g)(e => e(M) ?? e(E) ?? "Advanced", (e, t, n) => {
  t(E, n)
 });
 let U = (0, n.N)("chatModeBySession", {}),
  z = (0, t.g)(!1),
  A = (0, t.g)(!1),
  D = (0, t.g)(0),
  J = (0, t.g)(null),
  $ = (0, t.g)("");
 e.s(["W", 0, s, "r", 0, P, "Q", 0, w, "x", 0, k, "$", 0, x, "A", 0, z, "o", 0, A, "L", 0, $, "O", 0, J, "M", 0, d, "S", 0, U, "e", 0, M, "y", 0, _, "s", 0, S, "B", 0, L, "T", 0, g, "N", 0, b, "P", 0, D, "F", 0, T, "v", 0, R, "C", 0, m, "I", 0, h, "u", 0, j, "R", 0, u, "j", 0, c, "t", 0, y, "k", 0, p, "U", 0, f, "V", 0, N, "X", 0, l, "l", 0, v, "Y", 0, E, "Z", 0, q, "a", 0, O, "b", 0, I])
}, 932753, e => {
 "use strict";
 var t = e.i(606214);
 let n = new Map,
  i = new Map,
  r = new Map,
  a = new Map,
  o = new Map,
  s = new Map;
 e.s(["B", 0, function(e, i = !0) {
  let r = n.get(e);
  if (r) return r;
  let a = (0, t.g)(i);
  return n.set(e, a), a
 }, "P", 0, function(e) {
  let n = o.get(e);
  if (n) return n;
  let i = (0, t.g)(null);
  return o.set(e, i), i
 }, "D", 0, function(e) {
  let n = r.get(e);
  if (n) return n;
  let i = (0, t.g)("init");
  return r.set(e, i), i
 }, "C", 0, function(e) {
  let n = a.get(e);
  if (n) return n;
  let i = (0, t.g)(!1);
  return a.set(e, i), i
 }, "T", 0, function(e, n = !0) {
  let r = i.get(e);
  if (r) return r;
  let a = (0, t.g)(n);
  return i.set(e, a), a
 }, "m", 0, function(e) {
  let n = s.get(e);
  if (n) return n;
  let i = (0, t.g)(null);
  return s.set(e, i), i
 }])
}, 431983, e => {
 "use strict";
 e.s(["V", 0, 300, "r", 0, 1280, "W", 0, 420, "T", 0, 260, "b", 0, 540, "o", 0, 330, "z", 0, 60, "H", 0, 472, "K", 0, 10, "X", 0, 'px-4 [&>[role=tab]]:h-full [&>[role=tab]>div]:mb-0 [&>[role=tab][aria-selected=true]]:after:absolute [&>[role=tab][aria-selected=true]]:after:bottom-0 [&>[role=tab][aria-selected=true]]:after:left-0 [&>[role=tab][aria-selected=true]]:after:right-0 [&>[role=tab][aria-selected=true]]:after:h-0.5 [&>[role=tab][aria-selected=true]]:after:bg-state-selected [&>[role=tab][aria-selected=true]]:after:content-[""] [&>[role=tab]>div>span]:!border-transparent'])
}, 818919, 209475, 764009, e => {
 "use strict";
 var t = e.i(453484),
  n = e.i(642112),
  i = e.i(824504),
  r = e.i(437086),
  a = e.i(999265),
  o = e.i(146524),
  s = e.i(562208),
  l = e.i(670477),
  u = e.i(831033),
  c = e.i(427907),
  d = e.i(932753),
  g = e.i(431983);
 let p = "data-right-sidebar-portal-container";

 function f(e) {
  let t = e.parentElement;
  return t ? t.hasAttribute(p) ? t.parentElement ?? t : t : null
 }

 function w() {
  let e = (0, r.usePathname)(),
   t = e.split("/").filter(Boolean)[0];
  return t === s.H.CONVERSATION_PAGE || t === s.H.MEETING_URL ? "conversation" : t === s.H.RECORDING.replace("/", "") ? "recording" : (0, c.y)(e) ? "channels" : t === s.H.PAGES ? "livingPages" : "home"
 }

 function _() {
  let [e, t] = (0, o.useState)(window.innerWidth);
  return (0, o.useEffect)(() => {
   let e = () => t(window.innerWidth);
   return window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
  }, []), e
 }
 e.s(["f", 0, p, "I", 0, .5], 209475), e.s(["B", 0, function(e, t, n = .5) {
  return () => Math.max(t, Math.floor(e * n))
 }, "J", 0, function(e) {
  let [t, n] = (0, o.useState)(window.innerWidth), i = (0, o.useCallback)(() => {
   if (e.current) {
    let t = f(e.current);
    if (t) return void n(t.clientWidth)
   }
   n(window.innerWidth)
  }, [e]);
  return (0, o.useEffect)(() => {
   i();
   let t = () => i();
   window.addEventListener("resize", t);
   let n = () => {
     let t = e.current ? f(e.current) : null;
     if (!t || "u" < typeof ResizeObserver) return null;
     let n = new ResizeObserver(i);
     return n.observe(t), n
    },
    r = n(),
    a = null;
   return r || (a = requestAnimationFrame(() => {
    r = n(), a = null
   })), () => {
    r?.disconnect(), null !== a && cancelAnimationFrame(a), window.removeEventListener("resize", t)
   }
  }, [i, e]), t
 }], 764009), e.s(["$", 0, function({
  expanded: e,
  preferredExpanded: t,
  setExpanded: n,
  collapseOnShrink: i = !1
 }) {
  let r = _(),
   a = (0, o.useRef)(null);
  (0, o.useLayoutEffect)(() => {
   let o = a.current;
   if (null === o) {
    a.current = r, r < g.r && e && n(!1, {
     source: "init"
    });
    return
   }
   o >= g.r && r < g.r && e && i && n(!1, {
    source: "system"
   }), o < g.r && r >= g.r && t !== e && n(t, {
    source: "system"
   }), a.current = r
  }, [r, e, t, n, i])
 }, "b", 0, function() {
  let e = w(),
   [t] = (0, i.q)((0, d.P)(e));
  return t
 }, "i", 0, function() {
  return _() < g.r
 }, "M", 0, function(e) {
  return _() < e
 }, "H", 0, function(e) {
  let [t, n] = (0, o.useState)(0);
  return (0, o.useEffect)(() => {
   if (!e) return;
   let t = document.querySelector('[data-testid="clean-left-nav-panel"]');
   if (!t) return void n(0);
   let i = () => n(Math.round(t.getBoundingClientRect().right));
   i();
   let r = "u" > typeof ResizeObserver ? new ResizeObserver(i) : null;
   return r && r.observe(t), () => {
    r?.disconnect(), n(0)
   }
  }, [e]), t
 }, "f", 0, function() {
  let [e, t] = (0, o.useState)(0);
  return (0, o.useEffect)(() => {
   let e = document.querySelector('[data-testid="left-nav-bar"], [data-testid="desktop-left-nav-bar"]');
   if (!e) return void t(0);
   let i = +!(0, n.y)(),
    r = () => t(Math.round(e.getBoundingClientRect().width) - i);
   r();
   let a = "u" > typeof ResizeObserver ? new ResizeObserver(r) : null;
   return a && a.observe(e), () => {
    a?.disconnect(), t(0)
   }
  }, []), e
 }, "k", 0, function() {
  let e = w(),
   [t, n] = (0, i.q)((0, d.C)(e));
  return {
   isMiniControlsHidden: t,
   setIsMiniControlsHidden: n
  }
 }, "a", 0, function(e = {}) {
  let {
   minWidth: n = g.H,
   maxWidth: i = 2 * n,
   initialWidth: r = n,
   step: s = g.K,
   direction: l = "start",
   enabled: c = !0,
   isOverlayMode: d = !1,
   dragHandleCursorClass: p = "cursor-ew-resize",
   getDragHandleClassName: f,
   toggleOnClick: w = !1,
   getToggleMaxWidth: _,
   onToggle: y
  } = e, m = (0, o.useCallback)(() => "function" == typeof i ? i() : i, [i]), [h, v] = (0, o.useState)(r), [b, S] = (0, o.useState)(!1), O = (0, o.useRef)(0), x = (0, o.useRef)(0), k = (0, o.useRef)(0), P = (0, o.useRef)(!1), I = (0, o.useRef)(!1), N = (0, o.useRef)(d), C = m();
  (0, o.useEffect)(() => {
   N.current && !d && v(r), N.current = d
  }, [r, d]);
  let R = Math.max(n, Math.min(h, C)),
   T = (0, o.useCallback)(e => {
    v(Math.max(n, Math.min(e, m())))
   }, [m, n]),
   L = (0, o.useCallback)(e => {
    let t = (_ ?? m)();
    y?.(), T(e >= t - 1 ? n : t)
   }, [m, _, n, y, T]),
   j = (0, o.useCallback)(e => {
    if (!c) return;
    if (w && ("Enter" === e.key || " " === e.key)) {
     e.preventDefault(), e.stopPropagation(), L(R);
     return
    }
    let t = h;
    if ("start" === l)
     if ("ArrowLeft" === e.key) t = h + s;
     else {
      if ("ArrowRight" !== e.key) return;
      t = h - s
     }
    else if ("ArrowRight" === e.key) t = h + s;
    else {
     if ("ArrowLeft" !== e.key) return;
     t = h - s
    }
    e.preventDefault(), e.stopPropagation(), T(t)
   }, [l, c, s, h, T, w, L, R]),
   E = (0, o.useCallback)((0, a.N)({
    interval: 20
   }, e => {
    if (!I.current) return;
    let t = e.clientX - x.current;
    if (w && !P.current) {
     if (Math.hypot(t, e.clientY - k.current) <= u.C) return;
     P.current = !0, S(!0)
    }
    T("start" === l ? O.current - t : O.current + t)
   }), [l, T, w]),
   q = (0, o.useCallback)(e => {
    c && e.isPrimary && (e.preventDefault(), e.currentTarget.focus({
     preventScroll: !0
    }), I.current = !0, P.current = !1, w || S(!0), x.current = e.clientX, k.current = e.clientY, O.current = R, e.currentTarget.setPointerCapture(e.pointerId))
   }, [c, R, w]),
   M = (0, o.useCallback)(e => {
    if (!I.current) return;
    I.current = !1, S(!1);
    let t = !P.current && Math.hypot(e.clientX - x.current, e.clientY - k.current) <= u.C;
    w && t && L(O.current), e.currentTarget.releasePointerCapture(e.pointerId)
   }, [w, L]),
   U = (0, o.useCallback)(e => {
    I.current && (I.current = !1, S(!1))
   }, []);
  if (!c) return {
   width: n,
   dragHandleProps: null,
   isResizing: !1
  };
  let z = R === n,
   A = R === C,
   D = z ? p : "cursor-ew-resize",
   J = f ? f({
    cursorClass: D,
    isResizing: b,
    atMinWidth: z,
    atMaxWidth: A
   }) : (0, t.P)("absolute left-0 inset-y-0 w-1 bg-transparent hover:bg-palette-blue-700 transition-colors duration-150 z-10", D),
   $ = {
    role: "separator",
    "aria-orientation": "vertical",
    "aria-valuenow": Math.round(R),
    "aria-valuemin": n,
    "aria-valuemax": C,
    tabIndex: 0,
    onPointerDown: q,
    onPointerUp: M,
    onPointerCancel: U,
    ...w && {
     onLostPointerCapture: U
    },
    onPointerMove: E,
    onKeyDown: j,
    className: J
   };
  return {
   width: R,
   dragHandleProps: $,
   isResizing: b
  }
 }, "D", 0, function() {
  let e = w();
  return (0, i.y)((0, d.m)(e))
 }, "V", 0, function(e = {}) {
  let {
   expanded: t,
   defaultExpanded: n = !0,
   onExpandedChange: r
  } = e, a = void 0 !== t, s = w(), [l, u] = (0, i.q)((0, d.B)(s, n)), [c, g] = (0, i.q)((0, d.T)(s, n)), [p, f] = (0, i.q)((0, d.D)(s)), _ = a ? t : l, y = (0, o.useCallback)((e, t = {}) => {
   let n = t.source ?? "user";
   f(n), "user" === n && g(e), a || u(e), r?.(e)
  }, [a, r, u, f, g]), m = (0, o.useCallback)(() => {
   y(!_, {
    source: "user"
   })
  }, [_, y]);
  return {
   expanded: _,
   preferredExpanded: c,
   setExpanded: y,
   toggle: m,
   lastChangeSource: p
  }
 }, "U", 0, function({
  tabsList: e,
  expanded: t,
  onTabChange: n,
  initialTabIndex: r = 0
 }) {
  let [a, s] = (0, o.useState)(r), u = (0, i.F)(l.k), c = (0, o.useRef)(n);
  c.current = n;
  let g = (0, o.useCallback)(t => {
    let n = e.indexOf(t);
    if (n < 0) return;
    s(n);
    let i = e[n];
    i && c.current?.(i, n)
   }, [e]),
   p = (0, o.useCallback)(t => {
    let n = e[t];
    n && (s(t), c.current?.(n, t))
   }, [e]);
  (0, o.useEffect)(() => {
   u(!1)
  }, [a, u]);
  let f = t ? e[a] ?? null : null,
   _ = w(),
   y = (0, i.F)((0, d.m)(_));
  return (0, o.useEffect)(() => {
   y(f)
  }, [f, y]), ! function({
   onSelect: e
  }) {
   let t = w(),
    n = (0, i.F)((0, d.P)(t)),
    r = (0, o.useRef)(e);
   r.current = e;
   let a = (0, o.useCallback)(e => {
    r.current(e)
   }, []);
   (0, o.useEffect)(() => (n({
    onSelect: a
   }), () => n(null)), [a, n])
  }({
   onSelect: g
  }), {
   tabIndex: a,
   setTabIndex: s,
   selectedTabId: f,
   handleSelectTab: g,
   handleTabIndexChange: p
  }
 }, "E", 0, function(e) {
  let [t, n] = (0, o.useState)(0);
  return (0, o.useEffect)(() => {
   if (!e) return void n(0);
   let t = 0,
    i = null;
   return ! function e() {
    let r = document.querySelector('[data-testid="right-sidebar-root"]');
    if (!r) {
     t = requestAnimationFrame(e);
     return
    }

    function a() {
     n(r.getBoundingClientRect().width)
    }
    a(), i = "u" < typeof ResizeObserver ? null : new ResizeObserver(a), i?.observe(r)
   }(), () => {
    cancelAnimationFrame(t), i?.disconnect()
   }
  }, [e]), t
 }, "e", 0, w, "y", 0, _], 818919)
}, 831033, e => {
 "use strict";
 var t = e.i(453484),
  n = e.i(882662);
 let i = `cubic-bezier(${n._.join(", ")})`,
  r = {
   "--resize-pill-transition": `opacity 200ms ${i}, background-color 200ms ${i}, transform 240ms cubic-bezier(0.34, 1.8, 0.64, 1)`,
   "--resize-pill-transition-reduced": `opacity 200ms ${i}, background-color 200ms ${i}`
  },
  a = {
   sidebar: {
    base: "after:pointer-events-none after:absolute after:left-2 after:top-1/2 after:h-[60px] after:w-1.5 after:-translate-y-1/2 after:rounded-full after:bg-clean-input after:origin-center after:content-['']",
    puff: "after:scale-y-125",
    puffOnFocus: "focus-visible:after:scale-y-125"
   },
   nav: {
    base: "after:pointer-events-none after:absolute after:left-2 after:top-1/2 after:h-[50px] after:w-1.5 after:-translate-y-1/2 after:rounded-full after:bg-clean-input after:origin-center after:content-['']",
    puff: "after:scale-y-[1.32]",
    puffOnFocus: "focus-visible:after:scale-y-[1.32]"
   }
  };
 e.s(["C", 0, 4, "y", 0, 0, "t", 0, 140, "I", 0, r, "m", 0, function({
  isVisible: e,
  isClose: n,
  variant: i = "sidebar"
 }) {
  let {
   base: r,
   puff: o,
   puffOnFocus: s
  } = a[i];
  return (0, t.P)(r, "outline-none", "after:[transition:var(--resize-pill-transition)] motion-reduce:after:[transition:var(--resize-pill-transition-reduced)]", e ? "after:opacity-100" : "after:opacity-0", n ? o : "after:scale-y-100", s, "hover:after:bg-clean-control", "focus-visible:after:bg-clean-control focus-visible:after:opacity-100", "motion-reduce:after:scale-y-100")
 }, "U", 0, function(e, t, n, i = "right") {
  return e ? t ? "right" === i ? "cursor-e-resize" : "cursor-w-resize" : n ? "right" === i ? "cursor-w-resize" : "cursor-e-resize" : "cursor-grabbing" : "cursor-grab"
 }])
}, 156859, e => {
 "use strict";
 var t = e.i(953470);
 e.s(["f", 0, {
  getItem: e => (0, t.h)(t => t.sessionStorage.getItem(e), null),
  setItem(e, n) {
   (0, t.L)(t => {
    try {
     t.sessionStorage.setItem(e, n)
    } catch {}
   })
  },
  removeItem(e) {
   (0, t.L)(t => {
    t.sessionStorage.removeItem(e)
   })
  },
  clear() {
   (0, t.L)(e => {
    e.sessionStorage.clear()
   })
  },
  key: e => (0, t.h)(t => t.sessionStorage.key(e), null),
  get length() {
   return (0, t.h)(e => e.sessionStorage.length, 0)
  }
 }])
}]);

//# sourceMappingURL=2dkhynih7e26m.js.map