(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 472293, e => {
 "use strict";
 let t = (e, t, n) => {
   "string" == typeof n || n instanceof Blob ? e.append(t, n) : n instanceof Date ? e.append(t, n.toISOString()) : e.append(t, JSON.stringify(n))
  },
  n = (e, t, n) => {
   "string" == typeof n ? e.append(t, n) : e.append(t, JSON.stringify(n))
  },
  r = {
   bodySerializer: e => {
    let n = new FormData;
    return Object.entries(e).forEach(([e, r]) => {
     null != r && (Array.isArray(r) ? r.forEach(r => t(n, e, r)) : t(n, e, r))
    }), n
   }
  },
  s = {
   bodySerializer: e => JSON.stringify(e, (e, t) => "bigint" == typeof t ? t.toString() : t)
  },
  l = {
   bodySerializer: e => {
    let t = new URLSearchParams;
    return Object.entries(e).forEach(([e, r]) => {
     null != r && (Array.isArray(r) ? r.forEach(r => n(t, e, r)) : n(t, e, r))
    }), t.toString()
   }
  };
 Object.entries({
  $body_: "body",
  $headers_: "headers",
  $path_: "path",
  $query_: "query"
 });
 let a = ({
   allowReserved: e,
   explode: t,
   name: n,
   style: r,
   value: s
  }) => {
   if (!t) {
    let t = (e ? s : s.map(e => encodeURIComponent(e))).join((e => {
     switch (e) {
      case "form":
      default:
       return ",";
      case "pipeDelimited":
       return "|";
      case "spaceDelimited":
       return "%20"
     }
    })(r));
    switch (r) {
     case "label":
      return `.${t}`;
     case "matrix":
      return `;${n}=${t}`;
     case "simple":
      return t;
     default:
      return `${n}=${t}`
    }
   }
   let l = (e => {
     switch (e) {
      case "label":
       return ".";
      case "matrix":
       return ";";
      case "simple":
       return ",";
      default:
       return "&"
     }
    })(r),
    a = s.map(t => "label" === r || "simple" === r ? e ? t : encodeURIComponent(t) : o({
     allowReserved: e,
     name: n,
     value: t
    })).join(l);
   return "label" === r || "matrix" === r ? l + a : a
  },
  o = ({
   allowReserved: e,
   name: t,
   value: n
  }) => {
   if (null == n) return "";
   if ("object" == typeof n) throw Error("Deeply-nested arrays/objects aren’t supported. Provide your own `querySerializer()` to handle these.");
   return `${t}=${e?n:encodeURIComponent(n)}`
  },
  i = ({
   allowReserved: e,
   explode: t,
   name: n,
   style: r,
   value: s,
   valueOnly: l
  }) => {
   if (s instanceof Date) return l ? s.toISOString() : `${n}=${s.toISOString()}`;
   if ("deepObject" !== r && !t) {
    let t = [];
    Object.entries(s).forEach(([n, r]) => {
     t = [...t, n, e ? r : encodeURIComponent(r)]
    });
    let l = t.join(",");
    switch (r) {
     case "form":
      return `${n}=${l}`;
     case "label":
      return `.${l}`;
     case "matrix":
      return `;${n}=${l}`;
     default:
      return l
    }
   }
   let a = (e => {
     switch (e) {
      case "label":
       return ".";
      case "matrix":
       return ";";
      case "simple":
       return ",";
      default:
       return "&"
     }
    })(r),
    i = Object.entries(s).map(([t, s]) => o({
     allowReserved: e,
     name: "deepObject" === r ? `${n}[${t}]` : t,
     value: s
    })).join(a);
   return "label" === r || "matrix" === r ? a + i : i
  },
  p = /\{[^{}]+\}/g;

 function c(e) {
  let t = void 0 !== e.body;
  return t && e.bodySerializer ? "serializedBody" in e ? void 0 !== e.serializedBody && "" !== e.serializedBody ? e.serializedBody : null : "" !== e.body ? e.body : null : t ? e.body : void 0
 }
 let u = async (e, t) => {
  let n = "function" == typeof t ? await t(e) : t;
  if (n) return "bearer" === e.scheme ? `Bearer ${n}` : "basic" === e.scheme ? `Basic ${btoa(n)}` : n
 }, d = ({
  parameters: e = {},
  ...t
 } = {}) => n => {
  let r = [];
  if (n && "object" == typeof n)
   for (let s in n) {
    let l = n[s];
    if (null == l) continue;
    let p = e[s] || t;
    if (Array.isArray(l)) {
     let e = a({
      allowReserved: p.allowReserved,
      explode: !0,
      name: s,
      style: "form",
      value: l,
      ...p.array
     });
     e && r.push(e)
    } else if ("object" == typeof l) {
     let e = i({
      allowReserved: p.allowReserved,
      explode: !0,
      name: s,
      style: "deepObject",
      value: l,
      ...p.object
     });
     e && r.push(e)
    } else {
     let e = o({
      allowReserved: p.allowReserved,
      name: s,
      value: l
     });
     e && r.push(e)
    }
   }
  return r.join("&")
 }, _ = (e, t) => !!t && !!(e.headers.has(t) || e.query?.[t] || e.headers.get("Cookie")?.includes(`${t}=`)), h = async ({
  security: e,
  ...t
 }) => {
  if (e)
   for (let n of e) {
    if (_(t, n.name)) continue;
    let e = await u(n, t.auth);
    if (!e) continue;
    let r = n.name ?? "Authorization";
    switch (n.in) {
     case "query":
      t.query || (t.query = {}), t.query[r] = e;
      break;
     case "cookie":
      t.headers.append("Cookie", `${r}=${e}`);
      break;
     default:
      t.headers.set(r, e)
    }
   }
 }, g = e => (({
  baseUrl: e,
  path: t,
  query: n,
  querySerializer: r,
  url: s
 }) => {
  let l = (e ?? "") + (s.startsWith("/") ? s : `/${s}`);
  t && (l = (({
   path: e,
   url: t
  }) => {
   let n = t,
    r = t.match(p);
   if (r)
    for (let t of r) {
     let r = !1,
      s = t.substring(1, t.length - 1),
      l = "simple";
     s.endsWith("*") && (r = !0, s = s.substring(0, s.length - 1)), s.startsWith(".") ? (s = s.substring(1), l = "label") : s.startsWith(";") && (s = s.substring(1), l = "matrix");
     let p = e[s];
     if (null == p) continue;
     if (Array.isArray(p)) {
      n = n.replace(t, a({
       explode: r,
       name: s,
       style: l,
       value: p
      }));
      continue
     }
     if ("object" == typeof p) {
      n = n.replace(t, i({
       explode: r,
       name: s,
       style: l,
       value: p,
       valueOnly: !0
      }));
      continue
     }
     if ("matrix" === l) {
      n = n.replace(t, `;${o({name:s,value:p})}`);
      continue
     }
     let c = encodeURIComponent("label" === l ? `.${p}` : p);
     n = n.replace(t, c)
    }
   return n
  })({
   path: t,
   url: l
  }));
  let c = n ? r(n) : "";
  return c.startsWith("?") && (c = c.substring(1)), c && (l += `?${c}`), l
 })({
  baseUrl: e.baseUrl,
  path: e.path,
  query: e.query,
  querySerializer: "function" == typeof e.querySerializer ? e.querySerializer : d(e.querySerializer),
  url: e.url
 }), y = (e, t) => {
  let n = {
   ...e,
   ...t
  };
  return n.baseUrl?.endsWith("/") && (n.baseUrl = n.baseUrl.substring(0, n.baseUrl.length - 1)), n.headers = C(e.headers, t.headers), n
 }, m = e => {
  let t = [];
  return e.forEach((e, n) => {
   t.push([n, e])
  }), t
 }, C = (...e) => {
  let t = new Headers;
  for (let n of e)
   if (n)
    for (let [e, r] of n instanceof Headers ? m(n) : Object.entries(n))
     if (null === r) t.delete(e);
     else if (Array.isArray(r))
   for (let n of r) t.append(e, n);
  else void 0 !== r && t.set(e, "object" == typeof r ? JSON.stringify(r) : r);
  return t
 };
 var T = class {
  fns = [];
  clear() {
   this.fns = []
  }
  eject(e) {
   let t = this.getInterceptorIndex(e);
   this.fns[t] && (this.fns[t] = null)
  }
  exists(e) {
   let t = this.getInterceptorIndex(e);
   return !!this.fns[t]
  }
  getInterceptorIndex(e) {
   return "number" == typeof e ? this.fns[e] ? e : -1 : this.fns.indexOf(e)
  }
  update(e, t) {
   let n = this.getInterceptorIndex(e);
   return !!this.fns[n] && (this.fns[n] = t, e)
  }
  use(e) {
   return this.fns.push(e), this.fns.length - 1
  }
 };
 let f = d({
   allowReserved: !1,
   array: {
    explode: !0,
    style: "form"
   },
   object: {
    explode: !0,
    style: "deepObject"
   }
  }),
  w = {
   "Content-Type": "application/json"
  },
  b = (e = {}) => ({
   ...s,
   headers: w,
   parseAs: "auto",
   querySerializer: f,
   ...e
  }),
  k = ((e = {}) => {
   let t = y(b(), e),
    n = () => ({
     ...t
    }),
    r = {
     error: new T,
     request: new T,
     response: new T
    },
    s = async e => {
     let n = {
      ...t,
      ...e,
      fetch: e.fetch ?? t.fetch ?? globalThis.fetch,
      headers: C(t.headers, e.headers),
      serializedBody: void 0
     };
     return n.security && await h({
      ...n,
      security: n.security
     }), n.requestValidator && await n.requestValidator(n), void 0 !== n.body && n.bodySerializer && (n.serializedBody = n.bodySerializer(n.body)), (void 0 === n.body || "" === n.serializedBody) && n.headers.delete("Content-Type"), {
      opts: n,
      url: g(n)
     }
    }, l = async e => {
     let n, l, a = e.throwOnError ?? t.throwOnError,
      o = e.responseStyle ?? t.responseStyle;
     try {
      let t, {
        opts: a,
        url: o
       } = await s(e),
       i = {
        redirect: "follow",
        ...a,
        body: c(a)
       };
      for (let e of (n = new Request(o, i), r.request.fns)) e && (n = await e(n, a));
      let p = a.fetch;
      for (let e of (l = await p(n), r.response.fns)) e && (l = await e(l, n, a));
      let u = {
       request: n,
       response: l
      };
      if (l.ok) {
       let e, t = ("auto" === a.parseAs ? (e => {
        if (!e) return "stream";
        let t = e.split(";")[0]?.trim();
        if (t) {
         if (t.startsWith("application/json") || t.endsWith("+json")) return "json";
         if ("multipart/form-data" === t) return "formData";
         if (["application/", "audio/", "image/", "video/"].some(e => t.startsWith(e))) return "blob";
         if (t.startsWith("text/")) return "text"
        }
       })(l.headers.get("Content-Type")) : a.parseAs) ?? "json";
       if (204 === l.status || "0" === l.headers.get("Content-Length")) {
        let e;
        switch (t) {
         case "arrayBuffer":
         case "blob":
         case "text":
          e = await l[t]();
          break;
         case "formData":
          e = new FormData;
          break;
         case "stream":
          e = l.body;
          break;
         default:
          e = {}
        }
        return "data" === a.responseStyle ? e : {
         data: e,
         ...u
        }
       }
       switch (t) {
        case "arrayBuffer":
        case "blob":
        case "formData":
        case "text":
         e = await l[t]();
         break;
        case "json": {
         let t = await l.text();
         e = t ? JSON.parse(t) : {};
         break
        }
        case "stream":
         return "data" === a.responseStyle ? l.body : {
          data: l.body,
          ...u
         }
       }
       return "json" === t && (a.responseValidator && await a.responseValidator(e), a.responseTransformer && (e = await a.responseTransformer(e))), "data" === a.responseStyle ? e : {
        data: e,
        ...u
       }
      }
      let d = await l.text();
      try {
       t = JSON.parse(d)
      } catch {}
      throw t ?? d
     } catch (s) {
      let t = s;
      for (let s of r.error.fns) s && (t = await s(t, l, n, e));
      if (t = t || {}, a) throw t;
      return "data" === o ? void 0 : {
       error: t,
       request: n,
       response: l
      }
     }
    }, a = e => t => l({
     ...t,
     method: e
    }), o = e => async t => {
     let {
      opts: n,
      url: l
     } = await s(t);
     return function({
      onRequest: e,
      onSseError: t,
      onSseEvent: n,
      responseTransformer: r,
      responseValidator: s,
      sseDefaultRetryDelay: l,
      sseMaxRetryAttempts: a,
      sseMaxRetryDelay: o,
      sseSleepFn: i,
      url: p,
      ...c
     }) {
      let u, d = i ?? (e => new Promise(t => setTimeout(t, e)));
      return {
       stream: async function*() {
        let i = l ?? 3e3,
         _ = 0,
         h = c.signal ?? new AbortController().signal;
        for (; !h.aborted;) {
         _++;
         let l = c.headers instanceof Headers ? c.headers : new Headers(c.headers);
         void 0 !== u && l.set("Last-Event-ID", u);
         try {
          let t = {
            redirect: "follow",
            ...c,
            body: c.serializedBody,
            headers: l,
            signal: h
           },
           a = new Request(p, t);
          e && (a = await e(p, t));
          let o = await (c.fetch ?? globalThis.fetch)(a);
          if (!o.ok) throw Error(`SSE failed: ${o.status} ${o.statusText}`);
          if (!o.body) throw Error("No body in SSE response");
          let d = o.body.pipeThrough(new TextDecoderStream).getReader(),
           _ = "",
           g = () => {
            try {
             d.cancel()
            } catch {}
           };
          h.addEventListener("abort", g);
          try {
           for (;;) {
            let {
             done: e,
             value: t
            } = await d.read();
            if (e) break;
            _ += t;
            let l = (_ = _.replace(/\r\n?/g, "\n")).split("\n\n");
            for (let e of (_ = l.pop() ?? "", l)) {
             let t, l, a = e.split("\n"),
              o = [];
             for (let e of a)
              if (e.startsWith("data:")) o.push(e.replace(/^data:\s*/, ""));
              else if (e.startsWith("event:")) t = e.replace(/^event:\s*/, "");
             else if (e.startsWith("id:")) u = e.replace(/^id:\s*/, "");
             else if (e.startsWith("retry:")) {
              let t = Number.parseInt(e.replace(/^retry:\s*/, ""), 10);
              Number.isNaN(t) || (i = t)
             }
             let p = !1;
             if (o.length) {
              let e = o.join("\n");
              try {
               l = JSON.parse(e), p = !0
              } catch {
               l = e
              }
             }
             p && (s && await s(l), r && (l = await r(l))), n?.({
              data: l,
              event: t,
              id: u,
              retry: i
             }), o.length && (yield l)
            }
           }
          } finally {
           h.removeEventListener("abort", g), d.releaseLock()
          }
          break
         } catch (e) {
          if (t?.(e), void 0 !== a && _ >= a) break;
          await d(Math.min(i * 2 ** (_ - 1), o ?? 3e4))
         }
        }
       }()
      }
     }({
      ...n,
      body: n.body,
      method: e,
      onRequest: async (e, t) => {
       let s = new Request(e, t);
       for (let e of r.request.fns) e && (s = await e(s, n));
       return s
      },
      serializedBody: c(n),
      url: l
     })
    };
   return {
    buildUrl: e => g({
     ...t,
     ...e
    }),
    connect: a("CONNECT"),
    delete: a("DELETE"),
    get: a("GET"),
    getConfig: n,
    head: a("HEAD"),
    interceptors: r,
    options: a("OPTIONS"),
    patch: a("PATCH"),
    post: a("POST"),
    put: a("PUT"),
    request: l,
    setConfig: e => (t = y(t, e), n()),
    sse: {
     connect: o("CONNECT"),
     delete: o("DELETE"),
     get: o("GET"),
     head: o("HEAD"),
     options: o("OPTIONS"),
     patch: o("PATCH"),
     post: o("POST"),
     put: o("PUT"),
     trace: o("TRACE")
    },
    trace: a("TRACE")
   }
  })(b());
 e.s(["EZ", 0, 38, "au", 0, 16, "cK", 0, 10, "pC", 0, 8, "w_", 0, 23, "Pd", 0, {
  IDENTITY_AND_ACCESS: "identity_and_access",
  NOTETAKER: "notetaker",
  RECORDING_AND_DATA: "recording_and_data",
  SHARING_AND_PERMISSIONS: "sharing_and_permissions",
  COMPLIANCE_AND_SECURITY: "compliance_and_security",
  INTEGRATIONS: "integrations"
 }, "j0", 0, {
  CONVERSATION_COMPLETED: "conversation_completed",
  CONVERSATION_SHARED: "conversation_shared"
 }, "_I", 0, {
  CHANNEL: "channel",
  WORKSPACE: "workspace",
  SUPER_ADMIN: "super_admin"
 }, "WA", 0, {
  CC_TRIAL: "cc_trial",
  DIRECT_PURCHASE: "direct_purchase"
 }, "LY", 0, {
  MANUAL: "manual",
  DIRECTORY_SYNC: "directory_sync",
  SYSTEM: "system"
 }, "QS", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/accept_invitation",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Pg", 0, e => (e.client ?? k).post({
  ...r,
  url: "/add_custom_vocabulary",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "eb", 0, e => (e.client ?? k).post({
  ...r,
  url: "/add_folder_speeches",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "MQ", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/add_group_members",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "pw", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/add_group_message",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "N5", 0, e => (e.client ?? k).post({
  url: "/workspaces/{workspace_id}/user-groups/{user_group_id}/members",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "du", 0, e => (e.client ?? k).post({
  ...r,
  url: "/add_workspace_user",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "qI", 0, e => (e?.client ?? k).post({
  url: "/agree_terms",
  ...e
 }), "vf", 0, e => (e.client ?? k).post({
  url: "/ai_edit_abstract_summary",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "Sj", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/apple_sign_in",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Oo", 0, e => (e?.client ?? k).post({
  ...l,
  url: "/apply_coupon",
  ...e,
  headers: {
   "Content-Type": "application/x-www-form-urlencoded",
   ...e?.headers
  }
 }), "IE", 0, e => (e.client ?? k).post({
  ...r,
  url: "/archive_speakers",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "sj", 0, e => (e.client ?? k).post({
  ...r,
  url: "/auto_login_create_setup_intent",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "iA", 0, e => (e.client ?? k).post({
  ...r,
  url: "/auto_login_finish_payment_method_setup",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "jd", 0, e => (e.client ?? k).get({
  url: "/auto_login_increment_token_attempt",
  ...e
 }), "a4", 0, e => (e.client ?? k).get({
  url: "/auto_login_validate_token",
  ...e
 }), "UV", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/bulk_deactivate_or_remove_workspace_user",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "oC", 0, e => (e.client ?? k).post({
  ...r,
  url: "/bulk_export",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "wd", 0, e => (e.client ?? k).get({
  url: "/bulk_fetch_speech_metadata",
  ...e
 }), "HW", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/bulk_update_auto_join_calendar",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Tw", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/cancel_subscription_stripe",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "ET", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/cancel_team_subscription",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Jy", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/change_group_owner",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "C9", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/change_group_to_autoshare",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "r_", 0, e => (e.client ?? k).post({
  ...r,
  url: "/change_user_email",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "xF", 0, e => (e.client ?? k).post({
  ...r,
  url: "/check_email",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "UL", 0, e => (e.client ?? k).post({
  ...r,
  url: "/eligibility_for_paid_media_onboarding",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "Ki", 0, e => (e.client ?? k).get({
  url: "/check_reset_password_token",
  ...e
 }), "Jg", 0, e => (e?.client ?? k).get({
  url: "/check_user_upsell_modal",
  ...e
 }), "OI", 0, k, "Cv", 0, e => (e.client ?? k).post({
  ...r,
  url: "/clone_speech_template",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "wA", 0, e => (e.client ?? k).post({
  ...r,
  url: "/config_totp_device_and_url",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "aA", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/confirm_email_by_invitation_link",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "wg", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/confirm_email_by_sharing_link",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "jH", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/confirm_email_by_slack_token",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Wn", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/confirm_user_email_change",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "DI", 0, e => (e.client ?? k).post({
  ...l,
  url: "/confirm_user_location",
  ...e,
  headers: {
   "Content-Type": "application/x-www-form-urlencoded",
   ...e.headers
  }
 }), "dL", 0, e => (e.client ?? k).post({
  url: "/connect_slack_oauth_redirect",
  ...e
 }), "ok", 0, e => (e.client ?? k).post({
  ...r,
  url: "/connect_zoom_account",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "EU", 0, e => (e?.client ?? k).post({
  url: "/convert_trial",
  ...e
 }), "fA", 0, e => (e?.client ?? k).post({
  url: "/convert_trial_confirm",
  ...e
 }), "ou", 0, e => (e?.client ?? k).get({
  url: "/coworker_suggestions",
  ...e
 }), "WZ", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/create_action_item",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "fO", 0, e => (e?.client ?? k).post({
  url: "/autofill-config",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e?.headers
  }
 }), "s9", 0, e => (e?.client ?? k).post({
  url: "/create_basic_workspace",
  ...e
 }), "eC", 0, e => (e?.client ?? k).post({
  ...l,
  url: "/create_checkout_session",
  ...e,
  headers: {
   "Content-Type": "application/x-www-form-urlencoded",
   ...e?.headers
  }
 }), "Oa", 0, e => (e.client ?? k).post({
  url: "/workspaces/{workspace_id}/directory-sync",
  ...e
 }), "qJ", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/favorites",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "aj", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/create_folder",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "nx", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/create_group",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "sq", 0, e => (e.client ?? k).post({
  ...l,
  url: "/live_assist/{speech_otid}/create_agent_session",
  ...e,
  headers: {
   "Content-Type": "application/x-www-form-urlencoded",
   ...e.headers
  }
 }), "e", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/create_personal_action_item",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "rK", 0, e => (e?.client ?? k).post({
  url: "/create_setup_intent",
  ...e
 }), "Rf", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/create_speaker",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Ch", 0, e => (e.client ?? k).get({
  url: "/speech_upload_params",
  ...e
 }), "FX", 0, e => (e.client ?? k).post({
  url: "/create_speech_template",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "RP", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/topic_match",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "GF", 0, e => (e.client ?? k).post({
  ...r,
  url: "/create_two_factor_settings",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "fr", 0, e => (e.client ?? k).post({
  ...r,
  url: "/create_user",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "qo", 0, e => (e.client ?? k).post({
  url: "/workspaces/{workspace_id}/user-groups",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "$3", 0, e => (e.client ?? k).post({
  url: "/workspaces/{workspace_id}/data-retention-rules",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "q9", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/create_workspace_invite_link",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Q3", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/create_workspace_topic_from_preview",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "HS", 0, e => (e?.client ?? k).get({
  url: "/custom_usage_report",
  ...e
 }), "VS", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/cx_login",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "T5", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/cx_login_request",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "QB", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/api_key/deactivate",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "hf", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/decline_invitation",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "HK", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/decode_registration_token",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "U1", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/decode_sharing_token",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "yp", 0, e => (e.client ?? k).post({
  ...r,
  url: "/delayed_speech_share",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "UW", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/delete_action_item",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "No", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/clear_trash_bin",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "nV", 0, e => (e.client ?? k).delete({
  url: "/automation/tasks/{task_id}",
  ...e
 }), "Ou", 0, e => (e.client ?? k).delete({
  url: "/chat_sessions/{thread_uuid}",
  ...e
 }), "rY", 0, e => (e.client ?? k).delete({
  url: "/crm/{service}/speech/{speech_id}/export",
  ...e
 }), "DD", 0, e => (e.client ?? k).delete({
  url: "/favorites",
  ...e
 }), "Py", 0, e => (e.client ?? k).post({
  ...r,
  url: "/delete_folder",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "NQ", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/delete_group",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "KW", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/delete_group_members",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "kR", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/delete_group_message",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "oP", 0, e => (e?.client ?? k).post({
  url: "/delete_hubspot_oauth",
  ...e
 }), "eY", 0, e => (e.client ?? k).post({
  ...r,
  url: "/delete_payment_method",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "WQ", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/delete_personal_action_item",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "In", 0, e => (e?.client ?? k).post({
  url: "/delete_salesforce_oauth",
  ...e
 }), "Zi", 0, e => (e.client ?? k).post({
  ...r,
  url: "/delete_speech_image",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "oD", 0, e => (e.client ?? k).post({
  ...r,
  url: "/delete_speech_template",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "Xr", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/bulk_delete_speech",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "UA", 0, e => (e?.client ?? k).post({
  url: "/delete_two_factor_settings",
  ...e
 }), "Kp", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/delete_user_account",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "P4", 0, e => (e.client ?? k).delete({
  url: "/workspaces/{workspace_id}/user-groups/{user_group_id}",
  ...e
 }), "Wy", 0, e => (e.client ?? k).delete({
  url: "/user_persona",
  ...e
 }), "gL", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/delete_webinar",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Pw", 0, e => (e.client ?? k).delete({
  url: "/workspaces/{workspace_id}/data-retention-rules/{rule_id}",
  ...e
 }), "lF", 0, e => (e.client ?? k).delete({
  url: "/workspaces/{workspace_id}/notetaker-image",
  ...e
 }), "LO", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/delete_workspace_user_speech",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Fj", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/disable_push_id",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "wC", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/disable_workspace_invite_link",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "ym", 0, e => (e.client ?? k).post({
  url: "/disconnect_slack",
  ...e
 }), "rU", 0, e => (e.client ?? k).post({
  ...r,
  url: "/disconnect_zoom_account",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "cP", 0, e => (e.client ?? k).post({
  ...l,
  url: "/dismiss_banner",
  ...e,
  headers: {
   "Content-Type": "application/x-www-form-urlencoded",
   ...e.headers
  }
 }), "ji", 0, e => (e.client ?? k).get({
  url: "/domain_matching_users",
  ...e
 }), "u$", 0, e => (e.client ?? k).get({
  url: "/download_transcript_file",
  ...e
 }), "tf", 0, e => (e.client ?? k).post({
  url: "/automation/tasks/draft",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "AO", 0, e => (e.client ?? k).post({
  ...r,
  url: "/dropbox_connection",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "hR", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/edit_group_discoverability",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "UY", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/edit_group_message_permission",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "zp", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/edit_profile_role_department",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "dr", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/edit_abstract_summary",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "UZ", 0, e => (e.client ?? k).post({
  ...r,
  url: "/edit_speech_outline",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "Cj", 0, e => (e?.client ?? k).post({
  url: "/edit_transcripts",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e?.headers
  }
 }), "DH", 0, e => (e.client ?? k).post({
  ...r,
  url: "/edit_user_name",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "QR", 0, e => (e.client ?? k).post({
  ...r,
  url: "/edit_user_pronouns",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "PI", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/email_confirm",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "r$", 0, e => (e.client ?? k).post({
  ...r,
  url: "/embed_speech_snapshot",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "lS", 0, e => (e.client ?? k).get({
  url: "/finish_speech_upload",
  ...e
 }), "Tq", 0, e => (e.client ?? k).post({
  ...l,
  url: "/desktop_exchange",
  ...e,
  headers: {
   "Content-Type": "application/x-www-form-urlencoded",
   ...e.headers
  }
 }), "aH", 0, e => (e.client ?? k).put({
  url: "/crm/{service}/speech/{speech_id}/export",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "Jh", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/dropbox_speech_pdf",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "SW", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/dropbox_speech_srt",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Qa", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/dropbox_speech_txt",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Xs", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/dropbox_speech_word",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "KL", 0, e => (e.client ?? k).post({
  ...l,
  url: "/feature_limit_admin_access_request",
  ...e,
  headers: {
   "Content-Type": "application/x-www-form-urlencoded",
   ...e.headers
  }
 }), "v3", 0, e => (e?.client ?? k).get({
  url: "/fetch_external_constants",
  ...e
 }), "Yj", 0, e => (e.client ?? k).get({
  url: "/fetch_onboarding_steps",
  ...e
 }), "xr", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/finish_edit_transcripts",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Sd", 0, e => (e.client ?? k).post({
  ...r,
  url: "/finish_onboarding_step",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "rN", 0, e => (e.client ?? k).post({
  ...r,
  url: "/finish_payment_method_setup",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "SF", 0, e => (e?.client ?? k).get({
  url: "/folders",
  ...e
 }), "fQ", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/api_key/create",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Ux", 0, e => (e.client ?? k).post({
  ...l,
  url: "/desktop_auth_code",
  ...e,
  headers: {
   "Content-Type": "application/x-www-form-urlencoded",
   ...e.headers
  }
 }), "g5", 0, e => (e?.client ?? k).post({
  ...l,
  url: "/generate_otter_subscription_entities",
  ...e,
  headers: {
   "Content-Type": "application/x-www-form-urlencoded",
   ...e?.headers
  }
 }), "Ag", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/generate_webinar_stream_keys",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "n$", 0, e => (e.client ?? k).get({
  url: "/abstract_summary",
  ...e
 }), "gl", 0, e => (e.client ?? k).get({
  url: "/abstract_summary_compare",
  ...e
 }), "RH", 0, e => (e.client ?? k).get({
  url: "/action_item_categorizations",
  ...e
 }), "Kq", 0, e => (e.client ?? k).get({
  url: "/speech_action_items",
  ...e
 }), "TI", 0, e => (e.client ?? k).get({
  url: "/my_agenda",
  ...e
 }), "KC", 0, e => (e.client ?? k).get({
  url: "/get_agenda_item_speech",
  ...e
 }), "oY", 0, e => (e.client ?? k).get({
  url: "/annotations_txt",
  ...e
 }), "h6", 0, e => (e.client ?? k).get({
  url: "/applied_speech_template",
  ...e
 }), "FY", 0, e => (e.client ?? k).get({
  url: "/autofill-configs",
  ...e
 }), "lN", 0, e => (e.client ?? k).get({
  url: "/automation/tasks/{task_id}",
  ...e
 }), "RI", 0, e => (e?.client ?? k).get({
  url: "/banner_notification",
  ...e
 }), "Pu", 0, e => (e.client ?? k).get({
  url: "/get_best_matches",
  ...e
 }), "O", 0, e => (e.client ?? k).get({
  url: "/calendar_meeting_with_participants",
  ...e
 }), "_6", 0, e => (e.client ?? k).get({
  url: "/get_canvas",
  ...e
 }), "M3", 0, e => (e.client ?? k).get({
  url: "/channels/relationships/messages",
  ...e
 }), "S5", 0, e => (e.client ?? k).get({
  url: "/chat/artifacts/{artifact_id}",
  ...e
 }), "c0", 0, e => (e?.client ?? k).get({
  url: "/chat/integrations",
  ...e
 }), "qB", 0, e => (e?.client ?? k).get({
  url: "/chat_sessions",
  ...e
 }), "P9", 0, e => (e.client ?? k).get({
  url: "/get_churn_deflection_eligibility",
  ...e
 }), "_w", 0, e => (e?.client ?? k).get({
  url: "/contacts",
  ...e
 }), "xs", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/coupon_info",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "hc", 0, e => (e?.client ?? k).get({
  url: "/get_credits_from_premium_plan",
  ...e
 }), "QJ", 0, e => (e?.client ?? k).get({
  url: "/get_crm_connection_usage",
  ...e
 }), "$U", 0, e => (e.client ?? k).get({
  url: "/crm/{service}/speech/{speech_id}/export",
  ...e
 }), "iE", 0, e => (e.client ?? k).get({
  url: "/get_current_calendar_meetings",
  ...e
 }), "jA", 0, e => (e?.client ?? k).get({
  url: "/get_custom_vocabulary",
  ...e
 }), "Dx", 0, e => (e.client ?? k).get({
  url: "/desktop_settings",
  ...e
 }), "a_", 0, e => (e.client ?? k).get({
  url: "/workspaces/{workspace_id}/directory-sync",
  ...e
 }), "Rd", 0, e => (e.client ?? k).get({
  url: "/domain_matching_workspaces",
  ...e
 }), "XM", 0, e => (e?.client ?? k).get({
  url: "/get_eligibility_for_refund",
  ...e
 }), "hj", 0, e => (e?.client ?? k).get({
  url: "/get_export_banner_seen",
  ...e
 }), "sM", 0, e => (e?.client ?? k).get({
  url: "/get_feature_limit_notifications",
  ...e
 }), "RQ", 0, e => (e?.client ?? k).get({
  url: "/feedback",
  ...e
 }), "MU", 0, e => (e.client ?? k).get({
  url: "/files/{file_id}",
  ...e
 }), "X5", 0, e => (e.client ?? k).get({
  url: "/gallery_template",
  ...e
 }), "k3", 0, e => (e.client ?? k).get({
  url: "/group",
  ...e
 }), "dh", 0, e => (e.client ?? k).get({
  url: "/get_group_members",
  ...e
 }), "B9", 0, e => (e.client ?? k).get({
  url: "/get_group",
  ...e
 }), "Pe", 0, e => (e?.client ?? k).get({
  url: "/desktop_promo_left_nav",
  ...e
 }), "qT", 0, e => (e.client ?? k).get({
  url: "/speeches/{otid}/integration-executions",
  ...e
 }), "d3", 0, e => (e?.client ?? k).get({
  url: "/get_jwt_token",
  ...e
 }), "QM", 0, e => (e?.client ?? k).get({
  url: "/get_language_options",
  ...e
 }), "Zr", 0, e => (e.client ?? k).get({
  url: "/live_assist/{speech_otid}",
  ...e
 }), "Rh", 0, e => (e?.client ?? k).get({
  url: "/live_assist/settings/default",
  ...e
 }), "kP", 0, e => (e.client ?? k).get({
  url: "/live_assist/{speech_otid}/session_token",
  ...e
 }), "iH", 0, e => (e.client ?? k).get({
  url: "/live_event_info",
  ...e
 }), "A0", 0, e => (e?.client ?? k).get({
  url: "/login_csrf",
  ...e
 }), "US", 0, e => (e.client ?? k).get({
  url: "/meeting",
  ...e
 }), "a7", 0, e => (e.client ?? k).get({
  url: "/get_meeting_slack_sharing_config",
  ...e
 }), "qj", 0, e => (e?.client ?? k).get({
  url: "/meetings",
  ...e
 }), "W", 0, e => (e.client ?? k).get({
  url: "/get_past_recurring_meetings",
  ...e
 }), "Wb", 0, e => (e?.client ?? k).get({
  url: "/action_items_assigned_to_user",
  ...e
 }), "Ox", 0, e => (e?.client ?? k).get({
  url: "/plans",
  ...e
 }), "Dl", 0, e => (e?.client ?? k).get({
  url: "/automation/pre-meeting-brief/settings",
  ...e
 }), "v4", 0, e => (e?.client ?? k).get({
  url: "/public_group",
  ...e
 }), "R_", 0, e => (e.client ?? k).get({
  url: "/get_public_group",
  ...e
 }), "zu", 0, e => (e.client ?? k).get({
  url: "/receipt_url",
  ...e
 }), "Cy", 0, e => (e?.client ?? k).get({
  url: "/get_sales_tax",
  ...e
 }), "fa", 0, e => (e.client ?? k).get({
  url: "/get_sample_speech",
  ...e
 }), "JB", 0, e => (e?.client ?? k).get({
  url: "/shared_speech",
  ...e
 }), "sv", 0, e => (e?.client ?? k).get({
  url: "/site-down",
  ...e
 }), "ZA", 0, e => (e?.client ?? k).get({
  url: "/speakers",
  ...e
 }), "ml", 0, e => (e?.client ?? k).get({
  url: "/speech",
  ...e
 }), "w8", 0, e => (e?.client ?? k).get({
  url: "/speech_mention_candidates",
  ...e
 }), "iv", 0, e => (e.client ?? k).get({
  url: "/speech_pdf",
  ...e
 }), "mj", 0, e => (e?.client ?? k).get({
  url: "/get_speech_pending_requests",
  ...e
 }), "EE", 0, e => (e.client ?? k).get({
  url: "/get_speech_reprocessing_status",
  ...e
 }), "SI", 0, e => (e.client ?? k).get({
  url: "/get_speech_session_content",
  ...e
 }), "zZ", 0, e => (e?.client ?? k).get({
  url: "/speech_sharees",
  ...e
 }), "Rm", 0, e => (e.client ?? k).get({
  url: "/get_speech_slack_share_recommendation",
  ...e
 }), "Ot", 0, e => (e.client ?? k).get({
  url: "/speech_word",
  ...e
 }), "va", 0, e => (e?.client ?? k).get({
  url: "/available_speeches",
  ...e
 }), "s0", 0, e => (e?.client ?? k).get({
  url: "/get_started_popup",
  ...e
 }), "sR", 0, e => (e?.client ?? k).get({
  url: "/subscription",
  ...e
 }), "kr", 0, e => (e.client ?? k).get({
  url: "/speech_template",
  ...e
 }), "SN", 0, e => (e?.client ?? k).get({
  url: "/speech_templates",
  ...e
 }), "VE", 0, e => (e?.client ?? k).get({
  url: "/get_token_for_file_picker",
  ...e
 }), "uz", 0, e => (e.client ?? k).get({
  url: "/speech/topics",
  ...e
 }), "vq", 0, e => (e.client ?? k).post({
  ...r,
  url: "/get_totp_static_recovery_tokens",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "lv", 0, e => (e?.client ?? k).get({
  url: "/get_deleted_speeches",
  ...e
 }), "LF", 0, e => (e.client ?? k).get({
  url: "/tutorials",
  ...e
 }), "w2", 0, e => (e?.client ?? k).get({
  url: "/user",
  ...e
 }), "D0", 0, e => (e.client ?? k).get({
  url: "/users/{user_id}/connector-configs/{connector_key}",
  ...e
 }), "dM", 0, e => (e?.client ?? k).get({
  url: "/get_user_country",
  ...e
 }), "eA", 0, e => (e?.client ?? k).get({
  url: "/user/experiments",
  ...e
 }), "ee", 0, e => (e?.client ?? k).get({
  url: "/user/feature_plan_map",
  ...e
 }), "wX", 0, e => (e?.client ?? k).get({
  url: "/user/features",
  ...e
 }), "y2", 0, e => (e?.client ?? k).get({
  url: "/get_user_location",
  ...e
 }), "xM", 0, e => (e?.client ?? k).get({
  url: "/get_user_notifications",
  ...e
 }), "m_", 0, e => (e?.client ?? k).get({
  url: "/user_persona",
  ...e
 }), "gg", 0, e => (e?.client ?? k).get({
  url: "/user/profile",
  ...e
 }), "OK", 0, e => (e.client ?? k).get({
  url: "/get_user_slack_channels",
  ...e
 }), "Tx", 0, e => (e?.client ?? k).get({
  url: "/get_user_slack_sharing_configs",
  ...e
 }), "M4", 0, e => (e?.client ?? k).get({
  url: "/user/workspace",
  ...e
 }), "dm", 0, e => (e.client ?? k).get({
  url: "/get_virtual_assistant_status",
  ...e
 }), "Ty", 0, e => (e?.client ?? k).get({
  url: "/get_web_recording_first_time_banner_seen",
  ...e
 }), "$g", 0, e => (e.client ?? k).get({
  url: "/get_webinars",
  ...e
 }), "GJ", 0, e => (e?.client ?? k).get({
  url: "/workspace",
  ...e
 }), "k4", 0, e => (e?.client ?? k).get({
  url: "/get_workspace_departments",
  ...e
 }), "dU", 0, e => (e.client ?? k).get({
  url: "/get_workspace_feature_usage_stats",
  ...e
 }), "V8", 0, e => (e.client ?? k).get({
  url: "/workspace_invite_link",
  ...e
 }), "l6", 0, e => (e.client ?? k).get({
  url: "/get_workspace_join_preview",
  ...e
 }), "C6", 0, e => (e.client ?? k).get({
  url: "/workspaces/{workspace_id}/notetaker-image",
  ...e
 }), "qU", 0, e => (e.client ?? k).get({
  url: "/onboarding/config",
  ...e
 }), "kI", 0, e => (e.client ?? k).get({
  url: "/get_zoom_meeting_settings",
  ...e
 }), "qb", 0, e => (e.client ?? k).post({
  ...r,
  url: "/go_live",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "t8", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/google_sign_in_server_auth",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Jr", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/google_sign_in_with_password",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "DQ", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/hide_speaker",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "TF", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/hubspot_oauth",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "zg", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/dropbox_download",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "G8", 0, e => (e.client ?? k).post({
  url: "/files",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "mG", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/invitation_decode",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Gv", 0, e => (e.client ?? k).get({
  url: "/is_user_eligible_to_upgrade",
  ...e
 }), "bj", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/join_public_group",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "vn", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/leave_group",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Ik", 0, e => (e.client ?? k).get({
  url: "/workspaces/{workspace_id}/admin-controls",
  ...e
 }), "f5", 0, e => (e.client ?? k).get({
  url: "/list_agents",
  ...e
 }), "i2", 0, e => (e?.client ?? k).get({
  url: "/applications",
  ...e
 }), "kA", 0, e => (e?.client ?? k).get({
  url: "/automation/tasks/runs",
  ...e
 }), "Ie", 0, e => (e?.client ?? k).get({
  url: "/automation/tasks/scheduled-runs",
  ...e
 }), "pX", 0, e => (e.client ?? k).get({
  url: "/automation/tasks/{task_id}/runs",
  ...e
 }), "BR", 0, e => (e?.client ?? k).get({
  url: "/automation/tasks",
  ...e
 }), "oQ", 0, e => (e?.client ?? k).get({
  url: "/chat/artifacts",
  ...e
 }), "pV", 0, e => (e.client ?? k).get({
  url: "/list_folder_speeches",
  ...e
 }), "ek", 0, e => (e?.client ?? k).get({
  url: "/gallery_template_previews",
  ...e
 }), "pK", 0, e => (e?.client ?? k).get({
  url: "/list_groups",
  ...e
 }), "jP", 0, e => (e?.client ?? k).get({
  url: "/team/apps",
  ...e
 }), "kg", 0, e => (e?.client ?? k).get({
  url: "/team/trials",
  ...e
 }), "Ug", 0, e => (e.client ?? k).get({
  url: "/workspaces/{workspace_id}/user-groups/{user_group_id}/settings",
  ...e
 }), "Yy", 0, e => (e.client ?? k).get({
  url: "/workspaces/{workspace_id}/user-groups",
  ...e
 }), "gJ", 0, e => (e.client ?? k).get({
  url: "/workspaces/{workspace_id}/data-retention-rules",
  ...e
 }), "eu", 0, e => (e?.client ?? k).get({
  url: "/list_workspace_public_groups",
  ...e
 }), "lt", 0, e => (e.client ?? k).post({
  url: "/login",
  ...e
 }), "NE", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/logout",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "tc", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/manage_virtual_assistant",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "m5", 0, e => (e?.client ?? k).post({
  url: "/manual_language_reprocessing",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e?.headers
  }
 }), "NM", 0, e => (e.client ?? k).post({
  url: "/chat/session/{session_uuid}/viewed",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "Z8", 0, e => (e.client ?? k).post({
  ...r,
  url: "/mark_upsell_modal_seen",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "_X", 0, e => (e.client ?? k).post({
  ...r,
  url: "/speakers/{parent_id}/children",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "qS", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/microsoft_sign_in",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Ji", 0, e => (e.client ?? k).post({
  ...r,
  url: "/move_to_trash_bin",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "pA", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/hubspot/notify_speech_processed",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Mr", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/salesforce/notify_speech_processed",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "IS", 0, e => (e.client ?? k).get({
  url: "/oauth/authorize",
  ...e
 }), "$H", 0, e => (e.client ?? k).post({
  ...l,
  url: "/oauth/authorize",
  ...e,
  headers: {
   "Content-Type": "application/x-www-form-urlencoded",
   ...e.headers
  }
 }), "hz", 0, e => (e.client ?? k).post({
  url: "/oauth/{oauth_client_name}/authorize",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "PW", 0, e => (e.client ?? k).post({
  url: "/oauth/{oauth_client_name}/callback",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "xf", 0, e => (e.client ?? k).patch({
  url: "/rules_engine/rules",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "zF", 0, e => (e.client ?? k).patch({
  url: "/users/{user_id}/connector-configs/{connector_key}",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "PX", 0, e => (e.client ?? k).post({
  ...r,
  url: "/payment_manual_approval",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "ms", 0, e => (e.client ?? k).post({
  ...r,
  url: "/chat/dictation",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "X$", 0, e => (e.client ?? k).post({
  url: "/chat/session/{session_uuid}/user-answer",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "zS", 0, e => (e.client ?? k).post({
  url: "/speeches/{otid}/integration-executions/exports",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "Xo", 0, e => (e.client ?? k).post({
  url: "/meeting_kg/entity_context",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "Q_", 0, e => (e.client ?? k).post({
  url: "/meeting_kg/entity_page",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "Av", 0, e => (e.client ?? k).post({
  url: "/phone-calls",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "Du", 0, e => (e?.client ?? k).get({
  url: "/post_purchase_activation_tutorial_eligibility",
  ...e
 }), "rc", 0, e => (e.client ?? k).get({
  url: "/post_purchase_activation_tutorials",
  ...e
 }), "Rn", 0, e => (e?.client ?? k).post({
  url: "/suggested_questions",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e?.headers
  }
 }), "d$", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/preview_workspace_topic",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "YK", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/push_id",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "mM", 0, e => (e.client ?? k).post({
  ...l,
  url: "/live_assist/{speech_otid}/rate",
  ...e,
  headers: {
   "Content-Type": "application/x-www-form-urlencoded",
   ...e.headers
  }
 }), "N6", 0, e => (e.client ?? k).post({
  ...r,
  url: "/reactivate_stripe_subscription",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "eZ", 0, e => (e.client ?? k).get({
  url: "/realign_speech",
  ...e
 }), "Tl", 0, e => (e.client ?? k).get({
  url: "/recommended_subscription_action",
  ...e
 }), "tu", 0, e => (e.client ?? k).get({
  url: "/recording_consent",
  ...e
 }), "Aw", 0, e => (e.client ?? k).post({
  ...r,
  url: "/recording_consent_record",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "OO", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/redo_canvas",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Ve", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/redo_speaker_match",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "gD", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/referral_decode",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "ge", 0, e => (e?.client ?? k).post({
  url: "/refund_payment",
  ...e
 }), "WJ", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/regenerate_speech_summary_page",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "wO", 0, e => (e.client ?? k).post({
  url: "/chat/session/{session_uuid}/message/{query_message_uuid}/regenerate",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "Am", 0, e => (e.client ?? k).post({
  ...l,
  url: "/live_assist/{speech_otid}/reload",
  ...e,
  headers: {
   "Content-Type": "application/x-www-form-urlencoded",
   ...e.headers
  }
 }), "_i", 0, e => (e.client ?? k).post({
  ...r,
  url: "/remove_annotation",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "tD", 0, e => (e.client ?? k).post({
  ...r,
  url: "/remove_custom_vocabulary",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "rg", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/remove_folder_speeches",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "EH", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/remove_topic_match",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Jx", 0, e => (e.client ?? k).delete({
  url: "/workspaces/{workspace_id}/user-groups/{user_group_id}/members/{workspace_member_id}",
  ...e
 }), "Wu", 0, e => (e.client ?? k).post({
  ...l,
  url: "/rename_chat_session",
  ...e,
  headers: {
   "Content-Type": "application/x-www-form-urlencoded",
   ...e.headers
  }
 }), "Ix", 0, e => (e.client ?? k).post({
  ...r,
  url: "/rename_folder",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "Vl", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/rename_group",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "qQ", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/rename_speaker",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "CY", 0, e => (e?.client ?? k).get({
  url: "/request_confirmation_email",
  ...e
 }), "Fq", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/request_join_team",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "gh", 0, e => (e?.client ?? k).get({
  url: "/request_microsoft_scopes",
  ...e
 }), "nw", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/request_retention_ai_agent_session",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "mt", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/request_speech_access",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "A5", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/resend_otp_token",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "dB", 0, e => (e.client ?? k).post({
  url: "/attribute/people",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "C7", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/bulk_back_from_trash_bin",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "oZ", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/revert_speech_timecode",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "fl", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/review_speech_pending_requests",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "jC", 0, e => (e?.client ?? k).get({
  url: "/revoke_speech_share",
  ...e
 }), "HX", 0, e => (e.client ?? k).post({
  url: "/automation/tasks/{task_id}/run-now",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "dW", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/salesforce_oauth",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "_y", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/saml_auth",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Os", 0, e => (e?.client ?? k).get({
  url: "/advanced_search",
  ...e
 }), "bF", 0, e => (e.client ?? k).get({
  url: "/crm/{service}/search",
  ...e
 }), "nt", 0, e => (e.client ?? k).post({
  ...r,
  url: "/reset_password",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "_e", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/send_referral_email",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "$l", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/send_sharee_nudge",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Cf", 0, e => (e.client ?? k).post({
  ...l,
  url: "/set_abstract_summary_preferred_model",
  ...e,
  headers: {
   "Content-Type": "application/x-www-form-urlencoded",
   ...e.headers
  }
 }), "xG", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/set_canvas",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Vz", 0, e => (e?.client ?? k).post({
  url: "/set_export_banner_seen",
  ...e
 }), "FA", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/feedback",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Fa", 0, e => (e.client ?? k).post({
  ...r,
  url: "/set_google_server_auth_token",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "Cb", 0, e => (e.client ?? k).post({
  url: "/set_group_visit",
  ...e
 }), "N1", 0, e => (e?.client ?? k).post({
  url: "/desktop_promo_left_nav",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e?.headers
  }
 }), "OB", 0, e => (e.client ?? k).post({
  url: "/set_meeting_slack_sharing_config",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "OS", 0, e => (e.client ?? k).post({
  ...r,
  url: "/set_microsoft_server_auth_token",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "gG", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/reset_password_confirm",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "uw", 0, e => (e?.client ?? k).get({
  url: "/set_transcript_speaker",
  ...e
 }), "o2", 0, e => (e.client ?? k).post({
  url: "/set_speech_read",
  ...e
 }), "i4", 0, e => (e?.client ?? k).get({
  url: "/set_speech_title",
  ...e
 }), "qR", 0, e => (e.client ?? k).post({
  ...r,
  url: "/user_persona",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "Az", 0, e => (e?.client ?? k).post({
  url: "/set_web_recording_first_time_banner_seen",
  ...e
 }), "xa", 0, e => (e.client ?? k).get({
  url: "/share_speech",
  ...e
 }), "Kg", 0, e => (e.client ?? k).post({
  url: "/share_speech_to_slack",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "wD", 0, e => (e.client ?? k).get({
  url: "/speech_export_eligibility",
  ...e
 }), "jR", 0, e => (e.client ?? k).post({
  url: "/speech_finish",
  ...e
 }), "Dm", 0, e => (e?.client ?? k).get({
  url: "/start_edit_transcripts",
  ...e
 }), "Gj", 0, e => (e?.client ?? k).post({
  url: "/speech_start",
  ...e
 }), "Sl", 0, e => (e.client ?? k).post({
  url: "/chat/session/{session_uuid}/message/{query_message_uuid}/stop",
  ...e
 }), "Uv", 0, e => (e?.client ?? k).get({
  url: "/stop_virtual_assistant",
  ...e
 }), "Pz", 0, e => (e.client ?? k).patch({
  url: "/chat/integrations/{integration_name}",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "d", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/toggle_group_member_autoshare",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Yt", 0, e => (e.client ?? k).post({
  ...r,
  url: "/bulk_to_trash_bin",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "lc", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/trigger_llm_action_items_generation",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Ay", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/turn_off_autoshare_group",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "ct", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/undo_canvas",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "EK", 0, e => (e.client ?? k).post({
  url: "/unfinish_last_completed_step",
  ...e
 }), "an", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/unlock_full_transcript",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "OZ", 0, e => (e.client ?? k).delete({
  url: "/speakers/{parent_id}/children",
  ...e
 }), "LE", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_action_item",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "V6", 0, e => (e.client ?? k).patch({
  url: "/workspaces/{workspace_id}/admin-controls/{setting_name}",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "O0", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_agenda_settings",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "KR", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_ai_feature_settings",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "qH", 0, e => (e.client ?? k).post({
  ...r,
  url: "/update_annotation",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "pY", 0, e => (e.client ?? k).put({
  url: "/applications/{app_name}",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "eB", 0, e => (e.client ?? k).post({
  ...r,
  url: "/update_applied_speech_template",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "Ul", 0, e => (e.client ?? k).post({
  url: "/update_calendar_meeting_settings",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "XZ", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_checkout_session",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "ZK", 0, e => (e.client ?? k).put({
  url: "/user/settings/clean_ui",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "N7", 0, e => (e?.client ?? k).post({
  url: "/update_collapsed_section",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e?.headers
  }
 }), "_z", 0, e => (e.client ?? k).put({
  url: "/user/settings/color_theme",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "o8", 0, e => (e.client ?? k).post({
  ...r,
  url: "/update_comment",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "m$", 0, e => (e.client ?? k).post({
  ...r,
  url: "/update_default_payment_method",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "bP", 0, e => (e.client ?? k).post({
  ...r,
  url: "/desktop_settings/{setting_name}",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "S7", 0, e => (e.client ?? k).patch({
  url: "/workspaces/{workspace_id}/directory-sync",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "jK", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_individual_subscription_plan",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "v9", 0, e => (e.client ?? k).patch({
  url: "/live_assist/settings/workspaces/{workspace_id}/users/{user_id}/default",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "r4", 0, e => (e.client ?? k).put({
  url: "/user/settings/nav_pinned_items",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "tK", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_notification_read_status",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "MX", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_notification_setting",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "xH", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_notification_setting_with_token",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "zP", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_personal_action_item",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "nz", 0, e => (e.client ?? k).put({
  url: "/automation/pre-meeting-brief/settings",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "d7", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_speech_chat_user_settings",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "BV", 0, e => (e.client ?? k).post({
  ...l,
  url: "/update_speech_setting",
  ...e,
  headers: {
   "Content-Type": "application/x-www-form-urlencoded",
   ...e.headers
  }
 }), "nu", 0, e => (e.client ?? k).post({
  url: "/speeches/{speech_id}/summary-language",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "JC", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_speech_timecode",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "nW", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_team_subscription_plan",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "YX", 0, e => (e.client ?? k).post({
  url: "/update_speech_template",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "dY", 0, e => (e.client ?? k).post({
  ...r,
  url: "/topic_match/{topic_match_id}",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "tM", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/tutorial_update",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Vm", 0, e => (e.client ?? k).patch({
  url: "/workspaces/{workspace_id}/user-groups/{user_group_id}",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "uc", 0, e => (e.client ?? k).patch({
  url: "/workspaces/{workspace_id}/user-groups/{user_group_id}/settings/{setting_name}",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "Re", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_user_language",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "RZ", 0, e => (e.client ?? k).post({
  ...r,
  url: "/update_user_password",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "R7", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_voice_chat_user_setting",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "V2", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_voice_chat_workspace_setting",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Wj", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_webinar",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "kc", 0, e => (e.client ?? k).patch({
  url: "/workspaces/{workspace_id}/data-retention-rules/{rule_id}",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "kd", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_workspace_setting",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "XS", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_workspace_setting/auto_share_options",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "Vs", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/update_zoom_meeting_settings",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "mQ", 0, e => (e.client ?? k).post({
  ...r,
  url: "/upload_profile_image",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "xR", 0, e => (e.client ?? k).post({
  ...r,
  url: "/upload_speech_image",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "ZC", 0, e => (e.client ?? k).post({
  ...r,
  url: "/workspaces/{workspace_id}/notetaker-image",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "tw", 0, e => (e.client ?? k).put({
  url: "/automation/tasks/{task_id}",
  ...e,
  headers: {
   "Content-Type": "application/json",
   ...e.headers
  }
 }), "ZN", 0, e => (e?.client ?? k).get({
  url: "/validate_email_domain",
  ...e
 }), "eH", 0, e => (e.client ?? k).get({
  url: "/validate_workspace_invite_link",
  ...e
 }), "Xe", 0, e => (e.client ?? k).post({
  ...r,
  url: "/verify_otp_token",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 }), "QL", 0, e => (e.client ?? k).get({
  url: "/auto_login_verify_google_captcha",
  ...e
 }), "BF", 0, e => (e?.client ?? k).post({
  ...r,
  url: "/verify_totp_static_recovery_token",
  ...e,
  headers: {
   "Content-Type": null,
   ...e?.headers
  }
 }), "bS", 0, e => (e.client ?? k).delete({
  url: "/webhooks/{id}",
  ...e
 }), "k7", 0, e => (e.client ?? k).get({
  url: "/webhooks",
  ...e
 }), "m9", 0, e => (e.client ?? k).post({
  ...r,
  url: "/webhooks",
  ...e,
  headers: {
   "Content-Type": null,
   ...e.headers
  }
 })])
}]);

//# sourceMappingURL=1tc0jafe5sg19.js.map