(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 855185, e => {
 "use strict";
 var t = e.i(520291);
 e.s(["f", 0, function(e, r) {
  var a;
  return a = -r, (0, t.f)(e, 7 * a)
 }], 855185)
}, 588407, e => {
 "use strict";
 var t = e.i(645929);
 e.s(["z", 0, t])
}, 612564, e => {
 "use strict";
 var t = e.i(645929);
 e.s(["z", 0, t])
}, 117970, e => {
 "use strict";
 var t = e.i(645929);
 e.s(["z", 0, t])
}, 615034, e => {
 "use strict";
 var t = e.i(645929);
 e.s(["z", 0, t])
}, 90661, e => {
 "use strict";
 var t = e.i(645929);
 e.s(["z", 0, t])
}, 964636, e => {
 "use strict";
 var t = e.i(645929);
 e.s(["z", 0, t])
}, 410421, e => {
 "use strict";
 var t = e.i(645929);
 e.s(["z", 0, t])
}, 892542, e => {
 "use strict";
 let t = {}.hasOwnProperty;
 e.s(["f", 0, function(e, r) {
  let a = r || {};

  function s(r, ...a) {
   let i = s.invalid,
    n = s.handlers;
   if (r && t.call(r, e)) {
    let a = String(r[e]);
    i = t.call(n, a) ? n[a] : s.unknown
   }
   if (i) return i.call(this, r, ...a)
  }
  return s.handlers = a.handlers || {}, s.invalid = a.invalid, s.unknown = a.unknown, s
 }])
}, 19800, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(941796);
 let a = 0;
 e.s(["f", 0, function(e, s) {
  let {
   discoverability: i,
   contentType: n,
   channelOwner: o,
   contentCreatedAt: u
  } = s ?? {}, l = (0, t.useRef)(!1), c = (0, t.useRef)(null), d = (0, t.useRef)(null);
  (0, t.useEffect)(() => {
   let t = !1,
    s = () => {
     null !== d.current && (clearTimeout(d.current), d.current = null)
    };
   if (!e) return void s();
   let p = () => {
    if (t) return;
    c.current = ++a, s();
    let p = () => {
     d.current = null, (0, r.Y)("setTitle", {
      title: e,
      ...void 0 !== i && {
       discoverability: i
      },
      ...void 0 !== n && {
       contentType: n
      },
      ...void 0 !== o && {
       channelOwner: o
      },
      ...void 0 !== u && {
       contentCreatedAt: u
      }
     }), l.current = !0
    };
    l.current ? d.current = setTimeout(p, 120) : p()
   };
   p();
   let f = (0, r.Y)("onLayout", p);
   return () => {
    t = !0, s(), "function" == typeof f && f()
   }
  }, [e, i, n, o, u]), (0, t.useEffect)(() => () => {
   l.current && c.current === a && (0, r.Y)("setTitle", {
    clear: !0
   })
  }, [])
 }])
}, 715924, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(437086),
  a = e.i(146524);
 let s = "desktop_connect_app",
  i = "oauth_return_to",
  n = (0, a.createContext)({
   connectApp: null,
   clearConnectApp: () => {}
  });
 e.s(["z", 0, function({
  children: e
 }) {
  let o = (0, r.useSearchParams)(),
   u = (0, r.useRouter)(),
   l = (0, r.usePathname)(),
   [c, d] = (0, a.useState)(() => o.get(s)),
   p = (0, a.useCallback)(() => d(null), []);
  return (0, a.useEffect)(() => {
   let e = o.get("from_desktop"),
    t = o.get(s),
    r = o.get(i),
    a = "true" === e;
   if (a || t || r) {
    var n;
    a && sessionStorage.setItem("oauth_from_desktop", "true"), a && "string" == typeof(n = r) && n.startsWith("/") && !n.startsWith("//") && sessionStorage.setItem("oauth_redirect_url", r);
    let e = new URLSearchParams(o.toString());
    e.delete("from_desktop"), e.delete(s), e.delete(i);
    let t = e.toString();
    u.replace(t ? `${l}?${t}` : l)
   }
  }, [o, u, l]), (0, t.jsx)(n.Provider, {
   value: {
    connectApp: c,
    clearConnectApp: p
   },
   children: e
  })
 }, "W", 0, function(e, t, r) {
  let {
   enabled: s = !0
  } = r ?? {}, {
   connectApp: i,
   clearConnectApp: o
  } = (0, a.useContext)(n), u = s && i === e, l = (0, a.useRef)(t);
  l.current = t, (0, a.useEffect)(() => {
   u && l.current && (o(), l.current())
  }, [u, o])
 }], 715924)
}, 231294, 885784, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(461945),
  a = e.i(146524),
  s = e.i(453484);
 let i = ["text-md", "[&_:is([data-link],a:link,a:visited,a:hover,a:active)]:text-primary", "[&_:is([data-link],a:link,a:visited,a:hover,a:active):hover]:underline", "[&_:is(code,div[data-lang])]:font-mono", "[&_:is(div[data-lang])]:bg-overlay", "[&_:is(div[data-lang])]:rounded-sm", "[&_div[data-lang]]:p-2", "[&_div[data-lang]]:overflow-auto", "[&_:is(p,ul,ol,dl,table,blockquote,div[data-lang],h4,h5,h6):not(:first-child)]:mt-2", "[&_:is(p,ul,ol,dl,table,blockquote,div[data-lang],h3,h4,h5,h6):not(:last-child)]:mb-2", "[&_:is(hr):not(:first-child)]:mt-5", "[&_:is(hr):not(:last-child)]:mb-5", "[&_:is(hr)]:border-subtle", "[&_:is(ul)]:pl-5", "[&_ul]:list-disc", "[&_ol]:list-decimal", "[&_ol>li>ol]:list-[lower-alpha]", "[&_ol>li>ol>li>ol]:list-[lower-roman]", "[&_ol>li>ol>li>ol>li>ol]:list-[list-decimal]", "[&_[data-user]]:text-primary", "[&_:is(pre)]:overflow-auto", "[&_:is(table)]:w-full", "[&_:is(table,th,td)]:border", "[&_:is(table,th,td)]:border-collapse", "[&_:is(table,th,td)]:border-gray-300", "[&_:is(table,th,td)]:p-2", "[&_:is(strong,h1,h2,h3,h4,h5,h6)]:font-semibold", "[&_:is(h1)]:text-2xl", "[&_:is(h2)]:text-lg", "[&_:is(h3)]:text-md", "[&_h1:not(:first-child)]:mt-8", "[&_h1:not(:last-child)]:mb-6", "[&_h2:not(:first-child)]:mt-6", "[&_h2:not(:last-child)]:mb-4", "[&_h3:not(:first-child)]:mt-4", "[&_pre]:bg-palette-gray-200", "[&_pre>code]:bg-transparent", "[&_pre>code]:px-0", "[&_pre>code]:py-0", "[&_pre]:px-[6px]", "[&_pre]:py-[2px]", "[&_pre]:m-0", "[&_pre]:rounded-[4px]", "[&_code]:bg-palette-gray-200", "[&_code]:px-[6px]", "[&_code]:py-[2px]", "[&_code]:m-0", "[&_code]:rounded-[4px]", "[&_blockquote]:m-0", "[&_blockquote]:px-[16px]", "[&_blockquote]:py-0", "[&_blockquote]:text-subtle", "[&_blockquote]:border-l-[4px]", "[&_blockquote]:border-palette-gray-200", "overflow-x-auto"];
 e.s(["f", 0, i], 885784);
 let n = (0, a.forwardRef)((e, a) => {
  let {
   asChild: n,
   className: o,
   "data-testid": u = "rich-text",
   ...l
  } = e, c = n ? r.M : "div";
  return (0, t.jsx)(c, {
   ref: a,
   "data-testid": u,
   className: (0, s.P)(...i, o),
   ...l
  })
 });
 e.s(["f", 0, n], 231294)
}, 705147, e => {
 "use strict";
 var t = e.i(136330);
 e.s(["f", () => t.f])
}, 55281, e => {
 "use strict";
 var t = e.i(955955);
 e.s(["f", () => t.f])
}, 364149, e => {
 "use strict";
 var t = e.i(574380);
 e.s(["f", () => t.f])
}, 604279, e => {
 "use strict";
 var t = e.i(110150);
 e.s(["f", () => t.f])
}, 327617, e => {
 "use strict";
 var t = e.i(326943);
 e.s(["f", () => t.f])
}, 209599, e => {
 "use strict";
 var t = e.i(33053);
 e.s(["f", () => t.f])
}, 569921, e => {
 "use strict";
 var t = e.i(277634);
 e.s(["f", () => t.f])
}, 485888, e => {
 "use strict";
 var t = e.i(803734);
 e.s(["f", () => t.f])
}, 440377, e => {
 "use strict";
 var t = e.i(832927);
 e.s(["f", () => t.f])
}, 546691, e => {
 "use strict";
 var t = e.i(47359);
 e.s(["f", () => t.f])
}, 101409, e => {
 "use strict";
 var t = e.i(213990);
 e.s(["f", () => t.f])
}, 140828, e => {
 "use strict";
 e.s(["f", 0, 1048576])
}, 97397, e => {
 "use strict";
 var t = e.i(965296),
  r = e.i(38697);
 class a extends Error {
  name = "GetConnectedAppsError"
 }
 e.s(["f", 0, function() {
  return {
   queryKey: ["connected-apps"],
   queryFn: async () => {
    let e = await (0, r.f)("get_connected_apps");
    if (!e.ok) throw new a("Unable to fetch connected apps");
    return (await e.json()).connected_apps
   },
   staleTime: 15 * t.I
  }
 }])
}, 523758, e => {
 "use strict";
 let t = {
   "notion-mcp": {
    key: "notion",
    source: "notion",
    thirdPartyService: "notion"
   },
   "jira-mcp": {
    key: "jira",
    source: "jira",
    thirdPartyService: "jira"
   },
   "google-mcp": {
    key: "gmail",
    source: "gmail"
   },
   "google-drive": {
    key: "google_drive",
    anchorSlug: "google-docs",
    source: "google_docs"
   },
   "microsoft-onedrive": {
    key: "microsoft_onedrive",
    source: "microsoft_onedrive",
    excludeSourceFromRedirectUri: !0
   },
   "microsoft-sharepoint": {
    key: "sharepoint",
    source: "sharepoint",
    excludeSourceFromRedirectUri: !0
   }
  },
  r = "workspace";

 function a(e) {
  var t;
  let r = e.oauth_client;
  return !!r && (t = r, !/api[-_]?key/i.test(t))
 }
 e.s(["X", 0, t, "r", 0, "sharepoint", "f", 0, function(e, t) {
  let r = new URL("/oauth-callback", window.location.origin);
  return r.searchParams.set("source", e), t && r.searchParams.delete("source"), r.toString()
 }, "C", 0, function(e) {
  return !!e && (e.owner_type !== r || !0 === e.can_configure)
 }, "t", 0, function(e) {
  return !!e && (e.owner_type !== r || !0 === e.can_export)
 }, "c", 0, function(e) {
  let r = Object.entries(t).find(([, t]) => t.key === e);
  return r ? r[0] : e
 }, "g", 0, function(e) {
  var r;
  let s;
  if (!a(e) || !e.oauth_client) return null;
  let i = t[e.name];
  return {
   oauthClient: e.oauth_client,
   source: i?.source ?? e.name,
   excludeSourceFromRedirectUri: i?.excludeSourceFromRedirectUri,
   thirdPartyService: (s = t[(r = e).name], s?.thirdPartyService ?? r.name.replace(/[-_]+(.)?/g, (e, t) => t ? t.toUpperCase() : ""))
  }
 }, "d", 0, a])
}, 765145, 27259, e => {
 "use strict";
 let t = new Set,
  r = new WeakSet;
 e.s(["z", 0, function(e) {
  var a;
  let s;
  if (!("string" != typeof e.data || r.has(e))) {
   r.add(e);
   try {
    s = JSON.parse(e.data)
   } catch {
    return
   }
   if ("object" == typeof(a = s) && null !== a && "type" in a && "living_page_live_patch" === a.type && "status" in a && "OK" === a.status && "page_otid" in a && "string" == typeof a.page_otid && "page_version" in a && "number" == typeof a.page_version && "user_id" in a && "number" == typeof a.user_id && "ops" in a && Array.isArray(a.ops) && 1)
    for (let e of t) e(s)
  }
 }, "N", 0, function(e) {
  return t.add(e), () => {
   t.delete(e)
  }
 }], 765145);
 let a = new Set,
  s = new WeakSet;
 e.s(["Q", 0, function(e) {
  let t;
  if (!("string" != typeof e.data || s.has(e))) {
   s.add(e);
   try {
    t = JSON.parse(e.data)
   } catch {
    return
   }
   if (function(e) {
     if (!e || "object" != typeof e || "OK" !== e.status || "living_page_presence" !== e.type || "add" !== e.action && "update" !== e.action && "delete" !== e.action) return !1;
     let t = e.presence;
     return !!t && "string" == typeof t.viewer_id && "string" == typeof t.page_otid && "number" == typeof t.page_version
    }(t))
    for (let e of a) e(t)
  }
 }, "T", 0, function(e) {
  return a.add(e), () => {
   a.delete(e)
  }
 }], 27259)
}, 539013, 34337, e => {
 "use strict";
 var t = e.i(965296),
  r = e.i(262849);
 let a = new Map,
  s = new Map,
  i = new Map,
  n = new Map,
  o = new Set,
  u = new Set,
  l = t.d / 2;

 function c(e, t) {
  t <= (s.get(e) ?? 0) || t > (n.get(e) ?? 0) && n.set(e, t)
 }

 function d(e, t) {
  i.set(e, t)
 }
 async function p(e, t) {
  let a = (0, r.qu)(t),
   s = e.getQueryData(a),
   i = s?.version ?? 0,
   n = await (0, r.dT)(t);
  return n.version < i ? s ?? null : (e.setQueryData(a, n), n)
 }
 async function f(e, {
  pageOtid: t,
  sourcesChanged: n = !1,
  targetVersion: u
 }) {
  let h = (0, r.qu)(t),
   y = e.getQueryData(h),
   _ = `${t}:${u}`,
   m = s.get(t);
  if (n || i.get(t) !== u) {
   if (!n && (a.get(t) ?? 0) > 0) return void c(t, u);
   if (!n && null != m && u <= m || y && y.version >= u && !n) return void d(t, u);
   if (!o.has(_)) {
    o.add(_);
    try {
     let r = await p(e, t);
     if (r && r.version >= u && !n || n && r) return void d(t, u);
     await new Promise(e => {
      setTimeout(e, l)
     });
     let a = e.getQueryData(h);
     if (a && a.version >= u && !n) return void d(t, u);
     let s = await p(e, t);
     s && s.version >= u && d(t, u)
    } finally {
     o.delete(_)
    }
   }
  }
 }
 async function h(e, t) {
  let a, s = (a = n.get(t), n.delete(t), a);
  if (null == s) return;
  let i = e.getQueryData((0, r.qu)(t));
  i && i.version >= s ? d(t, s) : await f(e, {
   pageOtid: t,
   targetVersion: s
  })
 }
 e.s(["S", 0, function(e) {
  a.set(e, (a.get(e) ?? 0) + 1)
 }, "O", 0, function(e) {
  let t = (a.get(e) ?? 1) - 1;
  t <= 0 ? a.delete(e) : a.set(e, t)
 }, "P", 0, function(e, t) {
  s.set(e, t)
 }, "H", 0, d, "X", 0, function(e) {
  if (!e || "object" != typeof e || "OK" !== e.status || "new_page_version" !== e.type || "string" != typeof e.page_otid) return null;
  let t = "number" == typeof e.new_version ? e.new_version : Number(e.new_version);
  return Number.isFinite(t) && (null == e.sources_changed || "boolean" == typeof e.sources_changed) ? {
   new_version: t,
   page_otid: e.page_otid,
   sources_changed: e.sources_changed,
   status: "OK",
   type: "new_page_version"
  } : null
 }, "k", 0, f, "y", 0, h, "h", 0, c, "t", 0, function(e, t) {
  t ? u.add(e) : u.delete(e)
 }], 539013);
 var y = e.i(850091);
 let _ = new Set,
  m = new WeakSet;
 e.s(["Y", 0, function(e) {
  if (m.has(e)) return;
  m.add(e);
  let t = (0, y.D)(e);
  if (t)
   for (let e of _) e(t)
 }, "W", 0, function(e) {
  return _.add(e), () => {
   _.delete(e)
  }
 }], 34337)
}, 484884, 240326, e => {
 "use strict";
 var t = e.i(376217),
  r = e.i(146524),
  a = e.i(472293);
 let s = ["chat-sessions", "list"];

 function i(e = {}) {
  return {
   ...e,
   queryKey: s,
   queryFn: async () => {
    let e = await (0, a.qB)({
     query: {
      limit: "100"
     }
    });
    if (e.data?.sessions) return e.data;
    throw e.error
   }
  }
 }
 e.s(["f", 0, i], 240326);
 var n = e.i(534992),
  o = e.i(820585),
  u = e.i(670477);
 e.s(["f", 0, function() {
  let e = (0, t.d)(),
   a = (0, o.f)(),
   s = (0, r.useCallback)(async t => {
    let r = await e.fetchQuery((0, n.G)()),
     s = r?.user?.id,
     o = a.get(u.j),
     l = {
      uuid: t.thread_uuid,
      scope: "user_session",
      optimistic: !0,
      user_id: s ?? 0,
      thread_uuid: t.thread_uuid,
      title: t.title,
      last_activity_at: t.last_activity_at,
      session_status: t.session_status,
      metadata: {
       title: t.title,
       last_applied_context_ref: o.map(e => ({
        id: e.context_id,
        type: e.type,
        display_label: e.display_label
       }))
      }
     },
     c = e => ({
      ...l,
      session_status: t.session_status ?? e?.session_status
     });
    e.setQueryData(["chat-sessions"], e => {
     if (!e || !e.pages || 0 === e.pages.length) return {
      pages: [{
       sessions: [l]
      }],
      pageParams: [void 0]
     };
     let r = e.pages[0].sessions.find(e => e.thread_uuid === t.thread_uuid);
     return r && "Untitled Session" !== r.title ? e : {
      ...e,
      pageParams: e.pageParams ?? [void 0],
      pages: [{
       ...e.pages[0],
       sessions: [c(r), ...e.pages[0].sessions.filter(e => e.thread_uuid !== t.thread_uuid)]
      }, ...e.pages.slice(1)]
     }
    }), e.setQueryData(i().queryKey, e => {
     if (!e) return e;
     let r = e.sessions.find(e => e.thread_uuid === t.thread_uuid);
     return r && "Untitled Session" !== r.title ? e : {
      ...e,
      sessions: [c(r), ...e.sessions.filter(e => e.thread_uuid !== t.thread_uuid)]
     }
    }), a.set(u.C, e => {
     let r = e?.find(e => e.thread_uuid === t.thread_uuid);
     return r && "Untitled Session" !== r.title ? e : e ? [c(r), ...e.filter(e => e.thread_uuid !== t.thread_uuid)] : [l]
    })
   }, [e, a]),
   l = (0, r.useCallback)(t => {
    e.setQueryData(["chat-sessions"], e => e && -1 !== e.pages.flatMap(e => e.sessions).findIndex(e => e.thread_uuid === t) ? {
     ...e,
     pages: e.pages.map(e => ({
      ...e,
      sessions: e.sessions.filter(e => e.thread_uuid !== t)
     }))
    } : e), e.setQueryData(i().queryKey, e => e ? {
     ...e,
     sessions: e.sessions.filter(e => e.thread_uuid !== t)
    } : e), a.set(u.C, e => e?.filter(e => e.thread_uuid !== t))
   }, [e, a]),
   c = (0, r.useCallback)((t, r) => {
    e.setQueryData(["chat-sessions"], e => ({
     ...e,
     pages: e.pages.map(e => ({
      ...e,
      sessions: e.sessions.map(e => e.thread_uuid === t ? {
       ...e,
       title: r
      } : e)
     }))
    }))
   }, [e]);
  return {
   addNewSession: s,
   deleteSession: l,
   renameSession: c,
   bumpSessionToTop: (0, r.useCallback)((t, r = Math.floor(Date.now() / 1e3)) => {
    e.setQueryData(["chat-sessions"], e => {
     if (!e || 0 === e.pages.length) return e;
     let a = e.pages.flatMap(e => e.sessions).find(e => e.thread_uuid === t);
     if (!a) return e;
     let s = {
      ...a,
      last_activity_at: r
     };
     return {
      ...e,
      pages: e.pages.map((e, r) => ({
       ...e,
       sessions: 0 === r ? [s, ...e.sessions.filter(e => e.thread_uuid !== t)] : e.sessions.filter(e => e.thread_uuid !== t)
      }))
     }
    }), e.setQueryData(i().queryKey, e => {
     if (!e) return e;
     let a = e.sessions.find(e => e.thread_uuid === t);
     if (!a) return e;
     let s = {
      ...a,
      last_activity_at: r
     };
     return {
      ...e,
      sessions: [s, ...e.sessions.filter(e => e.thread_uuid !== t)]
     }
    }), a.set(u.C, e => {
     if (!e) return e;
     let a = e.find(e => e.thread_uuid === t);
     return a ? [{
      ...a,
      last_activity_at: r
     }, ...e.filter(e => e.thread_uuid !== t)] : e
    }), a.set(u.W, e => e && e.thread_uuid === t ? {
     ...e,
     last_activity_at: r
    } : e)
   }, [e, a]),
   updateSessionStatus: (0, r.useCallback)((t, r, s) => {
    let n = e => e.thread_uuid !== t ? e : {
     ...e,
     session_status: r,
     ...s?.last_activity_at != null ? {
      last_activity_at: s.last_activity_at
     } : {}
    };
    e.setQueryData(["chat-sessions"], e => e ? {
     ...e,
     pages: e.pages.map(e => ({
      ...e,
      sessions: e.sessions.map(n)
     }))
    } : e), e.setQueryData(i().queryKey, e => e ? {
     ...e,
     sessions: e.sessions.map(n)
    } : e), a.set(u.C, e => e ? e.map(e => e.thread_uuid === t ? {
     ...e,
     session_status: r,
     ...s?.last_activity_at != null ? {
      last_activity_at: s.last_activity_at
     } : {}
    } : e) : e), a.set(u.W, e => e && e.thread_uuid === t ? {
     ...e,
     session_status: r,
     ...s?.last_activity_at != null ? {
      last_activity_at: s.last_activity_at
     } : {}
    } : e)
   }, [e, a])
  }
 }], 484884)
}, 850091, e => {
 "use strict";
 var t = e.i(670477);
 e.s(["Q", 0, function(e, r, a) {
  let {
   message: s
  } = r, i = s.file_id ?? s.source_file_id;
  if (!i) return;
  let n = e.get(t.$).find(e => e.fileId === i || e.sourceFileId === i);
  if (!n?.isLoading) return;
  if ("success" === s.status) return void e.set(t.v, [i]);
  let o = "virus_detected" === s.status || "virus_detected" === s.error_code ? "virus_detected" : "processing_failed";
  e.set(t.F, i, o), a(n.name, o, n.source)
 }, "F", 0, function(e, r, a) {
  let s = e.get(t.$).find(e => "local" === e.source && "error" !== e.status && (e.fileId === r || e.sourceFileId === r));
  if (s) return e.set(t.F, r, a), s
 }, "D", 0, function(e) {
  let t;
  if ("string" != typeof e.data || !e.data.includes('"file_import"')) return;
  try {
   t = JSON.parse(e.data)
  } catch {
   return
  }
  if (!t || "object" != typeof t || !("type" in t) || "file_import" !== t.type || !("message" in t) || !t.message) return;
  let r = t.message;
  return "success" === r.status || "failed" === r.status || "virus_detected" === r.status ? t : void 0
 }])
}, 340932, e => {
 "use strict";
 let t = new Set,
  r = new WeakSet;
 e.s(["$", 0, function(e) {
  let a;
  if ("string" != typeof e.data || !e.data.includes('"delete"') || r.has(e)) return;
  r.add(e);
  try {
   a = JSON.parse(e.data)
  } catch {
   return
  }
  if (!a || "object" != typeof a || !("type" in a) || "chat_message" !== a.type || !("action" in a) || "delete" !== a.action || !("message" in a)) return;
  let s = a.message;
  if (s && "object" == typeof s && (!("group_id" in s) || !s.group_id) && "uuid" in s && "string" == typeof s.uuid && "thread_uuid" in s && "string" == typeof s.thread_uuid)
   for (let e of t) e({
    uuid: s.uuid,
    thread_uuid: s.thread_uuid
   })
 }, "N", 0, function(e) {
  return t.add(e), () => {
   t.delete(e)
  }
 }])
}, 664951, e => {
 "use strict";
 var t = e.i(437086);
 let r = (e, t) => {
  let r = e.current,
   a = r?.querySelector(`[data-message-uuid="${t}"]`);
  if (!r || !a) return null;
  let s = r.getBoundingClientRect();
  return {
   containerEl: r,
   containerRect: s,
   queryMessageRect: a.getBoundingClientRect()
  }
 };

 function a(e) {
  switch (e.type) {
   case "channel":
   case "speech":
   case "folder":
    return e.text;
   case "company":
    return e.name;
   case "person":
    return s(e.name, e.display_name)
  }
 }

 function s(e, t) {
  return t?.trim() || e
 }
 e.s(["M", 0, function(e, t, r) {
  let a = r?.trim();
  if (!t || !a) return e;
  let s = !1,
   i = e.map(e => "person" !== e.type || e.context_id !== t || e.display_label === a ? e : (s = !0, {
    ...e,
    display_label: a
   }));
  return s ? i : e
 }, "b", 0, function(e, t) {
  let r = new Map(t.map(e => [e.email.trim().toLowerCase(), e.display_name?.trim()]).filter(e => !!e[1]));
  if (0 === r.size) return e;
  let a = !1,
   s = e.map(e => {
    if ("person" !== e.type) return e;
    let t = r.get(e.context_id.toLowerCase());
    return t && e.display_label !== t ? (a = !0, {
     ...e,
     display_label: t
    }) : e
   });
  return a ? s : e
 }, "g", 0, function(e) {
  return e.flatMap(e => {
   var t;
   return e.id ? [{
    context_id: e.id,
    type: "calendar_meeting_participant_organization" === (t = e.type) ? "company" : "calendar_meeting_participant_email" === t ? "person" : t,
    display_label: e.display_label
   }] : []
  })
 }, "c", 0, r, "Y", 0, e => {
  switch (e.type) {
   case "channel":
    return e.group_id;
   case "speech":
    return e.otid;
   case "folder":
    return e.folder_id;
   case "company":
   case "person":
    return e.name
  }
 }, "e", 0, function(e) {
  if (e) return "bot_query" === e.type || "service_query" === e.type ? e.uuid : e.query_message_uuid ?? e.chat_message_uuid ?? void 0
 }, "U", 0, a, "n", 0, function(e) {
  return "person" === e.type ? e.name : a(e)
 }, "I", 0, function(e) {
  switch (e.type) {
   case "channel":
    return {
     type: "channel", context_id: e.group_id, display_label: e.text
    };
   case "speech":
    return {
     type: "speech", context_id: e.otid || "", display_label: e.text
    };
   case "folder":
    return {
     type: "folder", context_id: e.folder_id, display_label: e.text
    };
   case "company":
    return {
     type: "company", context_id: e.name, display_label: e.name
    };
   case "person":
    return {
     type: "person", context_id: e.name, display_label: s(e.name, e.display_name)
    }
  }
 }, "u", 0, s, "t", 0, (e, t, a, s) => {
  let i = r(e, t);
  if (!i) return;
  let {
   containerEl: n,
   containerRect: o,
   queryMessageRect: u
  } = i;
  a(o.height - u.height - s);
  let l = u.top - o.top - s;
  setTimeout(() => {
   n.scrollBy({
    top: l,
    behavior: "smooth"
   })
  }, 100)
 }, "f", 0, (e, t, a) => {
  let s = r(e, t);
  if (!s) return 0;
  let {
   containerRect: i,
   queryMessageRect: n
  } = s, o = i.height - n.height - a;
  return o <= 0 ? 0 : o
 }, "r", 0, () => {
  let e = (0, t.usePathname)(),
   r = (0, t.useSearchParams)();
  return "/otter-chat" === e ? "chat" : e.startsWith("/group/") ? "channel" : r.has("tab") ? "conversation" : "home"
 }])
}, 665053, e => {
 "use strict";
 var t = e.i(606214);
 let r = (0, t.g)(null),
  a = (0, t.g)(null),
  s = (0, t.g)(!1);
 e.s(["A", 0, r, "F", 0, s, "H", 0, a])
}, 743354, 239013, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(491482),
  a = e.i(832531),
  s = e.i(376217),
  i = e.i(146524),
  n = e.i(536142),
  o = e.i(965296);

 function u(e = {}) {
  return {
   staleTime: 2 * o.H,
   queryKey: ["tutorials"],
   queryFn: async () => (await (0, t.LF)({
    query: {
     appid: n.Y
    },
    throwOnError: !0
   })).data,
   ...e
  }
 }
 e.s(["q", 0, function(e, t) {
  return e?.find(e => e.name === t)
 }, "u", 0, u], 239013);
 class l extends Error {
  tutorialName;
  name;
  constructor(e) {
   super(`Failed to update tutorial with name "${e}".`), this.tutorialName = e, this.name = "FailedToUpdateTutorialError"
  }
 }
 e.s(["f", 0, () => {
  let e = (0, s.d)(),
   {
    data: o,
    isError: c,
    isLoading: d
   } = (0, a.f)(u()),
   p = (0, i.useMemo)(() => o?.tutorials ? o.tutorials : [], [o]),
   f = (0, i.useCallback)(e => p.find(t => t.name === e), [p]),
   h = (0, i.useCallback)(e => {
    let t = f(e);
    if (t) return t.completed
   }, [f]),
   {
    mutateAsync: y,
    isPending: _
   } = (0, r.f)({
    mutationFn: async e => {
     let {
      name: r,
      canPrompt: a,
      currentStep: s,
      completed: i
     } = e;
     try {
      let e = await t.tM({
       body: {
        name: r,
        appid: n.Y,
        current_step: s,
        can_prompt: a,
        completed: i
       }
      });
      if (e.data) return e.data;
      throw new l(r)
     } catch (e) {
      throw console.error(`Error updating tutorial "${r}":`, e), new l(r)
     }
    },
    onSuccess: () => e.invalidateQueries({
     queryKey: ["tutorials"]
    }),
    onError: e => {
     console.error("Error updating tutorial:", e)
    }
   });
  return {
   getTutorial: f,
   updateTutorial: (0, i.useCallback)(async (e, t) => {
    try {
     await y({
      name: e,
      ...t
     })
    } catch (t) {
     throw console.error("Failed to update tutorial:", t), new l(e)
    }
   }, [y]),
   tutorialIsUpdating: _,
   isTutorialCompleted: h,
   isTutorialsError: c,
   isTutorialsLoading: d
  }
 }], 743354)
}, 188705, e => {
 "use strict";
 var t = e.i(472293);
 e.s(["f", 0, function(e) {
  let r = Number.parseInt(e, 10);
  return {
   queryKey: ["group-v2", e],
   queryFn: async () => {
    let e = await (0, t.B9)({
     query: {
      group_id: r
     },
     throwOnError: !0
    });
    if (!e.data?.group) throw Error("Group not found");
    return e.data.group
   },
   enabled: Number.isInteger(r)
  }
 }])
}, 995568, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(965296);
 let a = ["resolvePeople"];
 e.s(["m", 0, function(e, s = {}) {
  let i = [...new Set(e.map(e => e.trim().toLowerCase()))].sort();
  return {
   ...s,
   staleTime: 5 * r.I,
   queryKey: [...a, "batch", ...i],
   queryFn: async () => (await (0, t.dB)({
    body: {
     emails: i
    },
    throwOnError: !0
   })).data.people ?? []
  }
 }, "C", 0, function(e, s = {}) {
  let i = e.toLowerCase();
  return {
   ...s,
   staleTime: 5 * r.I,
   queryKey: [...a, i],
   queryFn: async () => {
    let e = await (0, t.dB)({
     body: {
      emails: [i]
     },
     throwOnError: !0
    });
    return e.data.people?.[0] ?? null
   }
  }
 }])
}, 155520, e => {
 "use strict";
 e.s(["n", 0, function(e, t) {
  if (!e || "object" != typeof e) return e;
  if (e instanceof Error) {
   let r = Error(e.message, {
    cause: e
   });
   return r.stack = e.stack, t && (r.httpStatusCode = t.status), r
  }
  return t ? {
   ...e,
   httpStatusCode: t.status
  } : e
 }, "K", 0, function(e) {
  if (e && "object" == typeof e && "httpStatusCode" in e) {
   let {
    httpStatusCode: t
   } = e;
   return "number" == typeof t ? t : void 0
  }
 }])
}, 768590, e => {
 "use strict";
 e.i(230113), e.s([])
}, 495336, 851026, 781545, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(231294),
  a = e.i(740964),
  s = e.i(272898),
  i = e.i(894168);
 let n = ["ariaDescribedBy", "ariaLabel", "ariaLabelledBy"],
  o = {
   ancestors: {
    tbody: ["table"],
    td: ["table"],
    th: ["table"],
    thead: ["table"],
    tfoot: ["table"],
    tr: ["table"]
   },
   attributes: {
    a: [...n, "dataFootnoteBackref", "dataFootnoteRef", ["className", "data-footnote-backref"], "href"],
    blockquote: ["cite"],
    code: [
     ["className", /^language-./]
    ],
    del: ["cite"],
    div: ["itemScope", "itemType"],
    dl: [...n],
    h2: [
     ["className", "sr-only"]
    ],
    img: [...n, "longDesc", "src"],
    input: [
     ["disabled", !0],
     ["type", "checkbox"]
    ],
    ins: ["cite"],
    li: [
     ["className", "task-list-item"]
    ],
    ol: [...n, ["className", "contains-task-list"]],
    q: ["cite"],
    section: ["dataFootnotes", ["className", "footnotes"]],
    source: ["srcSet"],
    summary: [...n],
    table: [...n],
    ul: [...n, ["className", "contains-task-list"]],
    "*": ["abbr", "accept", "acceptCharset", "accessKey", "action", "align", "alt", "axis", "border", "cellPadding", "cellSpacing", "char", "charOff", "charSet", "checked", "clear", "colSpan", "color", "cols", "compact", "coords", "dateTime", "dir", "encType", "frame", "hSpace", "headers", "height", "hrefLang", "htmlFor", "id", "isMap", "itemProp", "label", "lang", "maxLength", "media", "method", "multiple", "name", "noHref", "noShade", "noWrap", "open", "prompt", "readOnly", "rev", "rowSpan", "rows", "rules", "scope", "selected", "shape", "size", "span", "start", "summary", "tabIndex", "title", "useMap", "vAlign", "value", "width"]
   },
   clobber: ["ariaDescribedBy", "ariaLabelledBy", "id", "name"],
   clobberPrefix: "user-content-",
   protocols: {
    cite: ["http", "https"],
    href: ["http", "https", "irc", "ircs", "mailto", "xmpp"],
    longDesc: ["http", "https"],
    src: ["http", "https"]
   },
   required: {
    input: {
     disabled: !0,
     type: "checkbox"
    }
   },
   strip: ["script"],
   tagNames: ["a", "b", "blockquote", "br", "code", "dd", "del", "details", "div", "dl", "dt", "em", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "i", "img", "input", "ins", "kbd", "li", "ol", "p", "picture", "pre", "q", "rp", "rt", "ruby", "s", "samp", "section", "source", "span", "strike", "strong", "sub", "summary", "sup", "table", "tbody", "td", "tfoot", "th", "thead", "tr", "tt", "ul", "var"]
  };
 e.s(["f", 0, o], 851026);
 let u = {}.hasOwnProperty;

 function l(e, t) {
  if (t && "object" == typeof t) switch ("string" == typeof t.type ? t.type : "") {
   case "comment":
    var r, a, s = e,
     i = t;
    if (s.schema.allowComments) {
     let e = "string" == typeof i.value ? i.value : "",
      t = e.indexOf("-->"),
      r = {
       type: "comment",
       value: t < 0 ? e : e.slice(0, t)
      };
     return f(r, i), r
    }
    return;
   case "doctype":
    var n = e,
     o = t;
    if (n.schema.allowDoctypes) {
     let e = {
      type: "doctype"
     };
     return f(e, o), e
    }
    return;
   case "element":
    return function(e, t) {
     let r = "string" == typeof t.tagName ? t.tagName : "";
     e.stack.push(r);
     let a = c(e, t.children),
      s = function(e, t) {
       let r, a = e.stack[e.stack.length - 1],
        s = e.schema.attributes,
        i = e.schema.required,
        n = s && u.call(s, a) ? s[a] : void 0,
        o = s && u.call(s, "*") ? s["*"] : void 0,
        l = t && "object" == typeof t ? t : {},
        c = {};
       for (r in l)
        if (u.call(l, r)) {
         let t = l[r],
          a = d(e, h(n, r), r, t);
         null == a && (a = d(e, h(o, r), r, t)), null != a && (c[r] = a)
        } if (i && u.call(i, a)) {
        let e = i[a];
        for (r in e) u.call(e, r) && !u.call(c, r) && (c[r] = e[r])
       }
       return c
      }(e, t.properties);
     e.stack.pop();
     let i = !1;
     if (r && "*" !== r && (!e.schema.tagNames || e.schema.tagNames.includes(r)) && (i = !0, e.schema.ancestors && u.call(e.schema.ancestors, r))) {
      let t = e.schema.ancestors[r],
       a = -1;
      for (i = !1; ++a < t.length;) e.stack.includes(t[a]) && (i = !0)
     }
     if (!i) return e.schema.strip && !e.schema.strip.includes(r) ? a : void 0;
     let n = {
      type: "element",
      tagName: r,
      properties: s,
      children: a
     };
     return f(n, t), n
    }(e, t);
   case "root":
    let l;
    return f(l = {
     type: "root",
     children: c(e, (r = t).children)
    }, r), l;
   case "text":
    let p;
    return f(p = {
     type: "text",
     value: "string" == typeof(a = t).value ? a.value : ""
    }, a), p
  }
 }

 function c(e, t) {
  let r = [];
  if (Array.isArray(t)) {
   let a = -1;
   for (; ++a < t.length;) {
    let s = l(e, t[a]);
    s && (Array.isArray(s) ? r.push(...s) : r.push(s))
   }
  }
  return r
 }

 function d(e, t, r, a) {
  return t ? Array.isArray(a) ? function(e, t, r, a) {
   let s = -1,
    i = [];
   for (; ++s < a.length;) {
    let n = p(e, t, r, a[s]);
    ("number" == typeof n || "string" == typeof n) && i.push(n)
   }
   return i
  }(e, t, r, a) : p(e, t, r, a) : void 0
 }

 function p(e, t, r, a) {
  if (("boolean" == typeof a || "number" == typeof a || "string" == typeof a) && function(e, t, r) {
    let a = e.schema.protocols && u.call(e.schema.protocols, t) ? e.schema.protocols[t] : void 0;
    if (!a || 0 === a.length) return !0;
    let s = String(r),
     i = s.indexOf(":"),
     n = s.indexOf("?"),
     o = s.indexOf("#"),
     l = s.indexOf("/");
    if (i < 0 || l > -1 && i > l || n > -1 && i > n || o > -1 && i > o) return !0;
    let c = -1;
    for (; ++c < a.length;) {
     let e = a[c];
     if (i === e.length && s.slice(0, e.length) === e) return !0
    }
    return !1
   }(e, r, a)) {
   if ("object" == typeof t && t.length > 1) {
    let e = !1,
     r = 0;
    for (; ++r < t.length;) {
     let s = t[r];
     if (s && "object" == typeof s && "flags" in s) {
      if (s.test(String(a))) {
       e = !0;
       break
      }
     } else if (s === a) {
      e = !0;
      break
     }
    }
    if (!e) return
   }
   return e.schema.clobber && e.schema.clobberPrefix && e.schema.clobber.includes(r) ? e.schema.clobberPrefix + a : a
  }
 }

 function f(e, t) {
  let r = (0, i.B)(t);
  t.data && (e.data = (0, s.f)(t.data)), r && (e.position = r)
 }

 function h(e, t) {
  let r, a = -1;
  if (e)
   for (; ++a < e.length;) {
    let s = e[a],
     i = "string" == typeof s ? s : s[0];
    if (i === t) return s;
    "data*" === i && (r = s)
   }
  if (t.length > 4 && "data" === t.slice(0, 4).toLowerCase()) return r
 }

 function y(e) {
  return function(t) {
   let r, a;
   return r = {
    type: "root",
    children: []
   }, (a = l({
    schema: e ? {
     ...o,
     ...e
    } : o,
    stack: []
   }, t)) && (Array.isArray(a) ? 1 === a.length ? r = a[0] : r.children = a : r = a), r
  }
 }
 e.s(["f", 0, y], 781545);
 var _ = e.i(255678);
 e.s(["f", 0, function(e) {
  let {
   children: s,
   allowImages: i = !0
  } = e;
  return (0, t.jsx)(r.f, {
   "data-testid": "render-markdown",
   className: "[&_ol]:pl-5 [&_li]:my-2 [&_:is(p,ul,ol):not(:first-child)]:mt-3 [&_:is(p,ul,ol):not(:last-child)]:mb-3",
   children: (0, t.jsx)(a.f, {
    rehypePlugins: [y],
    remarkPlugins: [_.f],
    disallowedElements: i ? void 0 : ["img"],
    children: s
   })
  })
 }], 495336)
}, 264246, e => {
 "use strict";
 var t = e.i(146524);
 e.s(["f", 0, function(e) {
  let {
   enabled: r = !0,
   onTrack: a
  } = e, s = (0, t.useRef)(!1);
  return (0, t.useEffect)(() => {
   !r || s.current || (s.current = !0, a?.())
  }, [r, a]), {
   reset: (0, t.useCallback)(() => {
    s.current = !1
   }, [])
  }
 }])
}, 659334, e => {
 "use strict";
 var t = e.i(909305),
  r = e.i(146524),
  a = e.i(337602),
  s = e.i(765145),
  i = e.i(27259),
  n = e.i(539013),
  o = e.i(34337),
  u = e.i(340932),
  l = e.i(472293),
  c = e.i(534992),
  d = e.i(112054),
  p = e.i(74865);

 function f(e) {
  try {
   let t = JSON.parse(e.data);
   return !!t && "object" == typeof t && "type" in t && "desktop_notification" === t.type
  } catch {
   return !1
  }
 }
 e.s(["u", 0, function(e) {
  if ("object" != typeof e || null === e || !("type" in e) || "virtual_assistant" !== e.type || !("action" in e)) return !1;
  let {
   action: t
  } = e;
  return "start" === t || "stop" === t || "status" === t && "calendar_meeting_id" in e && "number" == typeof e.calendar_meeting_id && "message" in e && "string" == typeof e.message
 }, "G", 0, function() {
  let e = (0, c.G)(),
   h = function(e = {}) {
    return {
     ...e,
     queryKey: ["getJwt"],
     queryFn: async () => (await l.d3({
      throwOnError: !0
     })).data
    }
   }(),
   [y, _] = (0, t.f)({
    queries: [{
     queryKey: e.queryKey,
     queryFn: e.queryFn
    }, {
     queryKey: h.queryKey,
     queryFn: h.queryFn
    }]
   }),
   {
    data: m
   } = y,
   {
    data: g
   } = _,
   v = (0, a.useConfig)("WS_URL"),
   b = (0, r.useMemo)(() => {
    if (!m || !g || !v) return null;
    let e = new URL(`${v}/session_update`);
    for (let [t, r] of(e.searchParams.set("token", g.token), e.searchParams.set("userid", m.userid.toString()), Object.entries((0, p.f)()))) e.searchParams.set(t, String(r));
    return e.toString()
   }, [m?.userid, g?.token, v]),
   w = (0, r.useMemo)(() => ({
    filter: e => !f(e),
    onMessage: e => {
     f(e) || ((0, s.z)(e), (0, i.Q)(e), (0, o.Y)(e), (0, u.$)(e))
    }
   }), []),
   {
    lastJsonMessage: k,
    readyState: x,
    sendJsonMessage: S
   } = (0, d.f)(b, w),
   [q, C] = (0, r.useState)();
  (0, r.useEffect)(() => {
   (0, n.X)(k) && C(k)
  }, [k]);
  let P = (0, r.useRef)(void 0),
   F = (0, r.useRef)(b);
  F.current !== b && (F.current = b, P.current = void 0);
  let O = k?.type === "pong",
   N = k?.type === "desktop_notification";
  O || N || null == k || (P.current = k);
  let E = O || N ? P.current : k;
  return m && g ? {
   data: E,
   isLoading: !1,
   livingPageVersionMessage: q,
   readyState: x,
   sendJsonMessage: S
  } : {
   data: void 0,
   isLoading: !0,
   livingPageVersionMessage: q,
   readyState: x,
   sendJsonMessage: S
  }
 }], 659334)
}, 112054, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(972065);
 let a = JSON.stringify({
   action: "ping"
  }),
  s = .5 + Math.random() / 2;
 e.s(["f", 0, (e, i = {}, n, o = !1) => {
  let [u, l] = (0, t.useState)(null), c = !1 !== n, d = (0, t.useRef)(Date.now());
  (0, t.useEffect)(() => {
   c && (d.current = Date.now())
  }, [e, c]);
  let {
   sendMessage: p,
   sendJsonMessage: f,
   lastMessage: h,
   lastJsonMessage: y,
   readyState: _,
   getWebSocket: m
  } = (0, r.default)(e, {
   ...i,
   share: !0,
   retryOnError: !1,
   onOpen: e => {
    d.current = Date.now(), i.onOpen?.(e)
   },
   onMessage: e => {
    d.current = Date.now(), i.onMessage?.(e)
   },
   onError: e => {
    l(e)
   },
   shouldReconnect: e => !e.wasClean || (o ? c : !!(!o && Date.now() - d.current >= 9e4) || !1),
   reconnectAttempts: 1 / 0,
   reconnectInterval: e => Math.min(1e3 * 2 ** e, 6e4) * s,
   ...!o && {
    heartbeat: {
     message: a,
     returnMessage: '{"status": "OK", "type": "pong"}',
     interval: 25e3,
     timeout: 9e4
    }
   }
  }, c);
  return {
   sendMessage: p,
   sendJsonMessage: f,
   lastMessage: h,
   lastJsonMessage: y,
   readyState: _,
   getWebSocket: m,
   error: u
  }
 }])
}, 75190, e => {
 "use strict";
 var t = e.i(489235);
 let r = !1;
 e.s(["y", 0, function(e) {
  return (0, t.default)(e, {
   debug: r,
   format: "text/plain"
  })
 }, "N", 0, function(e) {
  r = e
 }, "Z", 0, function(e, t) {
  let r = e => new Blob([`<html><head><meta charset="utf-8"></head><body><!--StartFragment-->${e}<!--EndFragment--></body></html>`], {
   type: "text/html"
  });
  return navigator.clipboard.write([new ClipboardItem({
   "text/html": e instanceof Promise ? e.then(r) : r(e),
   "text/plain": new Blob([t], {
    type: "text/plain"
   })
  })])
 }])
}, 74865, e => {
 "use strict";
 var t = e.i(184628),
  r = e.i(154265),
  a = e.i(953470);
 e.s(["f", 0, function() {
  try {
   return (0, a.h)(e => "true" === new URLSearchParams(e.location.search).get("debug_stream_api") || (0, t.P)(r.z.DEBUG_STREAM_API) ? {
    debug_stream_api: !0
   } : {}, {})
  } catch (e) {
   return console.error(e), {}
  }
 }])
}]);

//# sourceMappingURL=3d28bild7ndo0.js.map