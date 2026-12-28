(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 803176, e => {
 "use strict";
 var t = e.i(222496);
 e.s(["f", 0, function(e) {
  return Math.trunc((0, t.f)(e) / 1e3)
 }])
}, 2285, e => {
 "use strict";
 let t = "u" > typeof navigator && navigator.userAgent.toLowerCase().indexOf("firefox") > 0;

 function r(e, t, r, i) {
  e.addEventListener ? e.addEventListener(t, r, i) : e.attachEvent && e.attachEvent(`on${t}`, r)
 }

 function i(e, t, r, i) {
  e && (e.removeEventListener ? e.removeEventListener(t, r, i) : e.detachEvent && e.detachEvent(`on${t}`, r))
 }

 function a(e, t) {
  let r = t.slice(0, t.length - 1),
   i = [];
  for (let t = 0; t < r.length; t++) i.push(e[r[t].toLowerCase()]);
  return i
 }

 function n(e) {
  "string" != typeof e && (e = "");
  let t = (e = e.replace(/\s/g, "")).split(","),
   r = t.lastIndexOf("");
  for (; r >= 0;) t[r - 1] += ",", t.splice(r, 1), r = t.lastIndexOf("");
  return t
 }

 function o(e) {
  let t = e.keyCode || e.which || e.charCode;
  return e.code && /^Key[A-Z]$/.test(e.code) && (t = e.code.charCodeAt(3)), t
 }
 let s = {
   backspace: 8,
   "⌫": 8,
   tab: 9,
   clear: 12,
   enter: 13,
   "↩": 13,
   return: 13,
   esc: 27,
   escape: 27,
   space: 32,
   left: 37,
   up: 38,
   right: 39,
   down: 40,
   arrowup: 38,
   arrowdown: 40,
   arrowleft: 37,
   arrowright: 39,
   del: 46,
   delete: 46,
   ins: 45,
   insert: 45,
   home: 36,
   end: 35,
   pageup: 33,
   pagedown: 34,
   capslock: 20,
   num_0: 96,
   num_1: 97,
   num_2: 98,
   num_3: 99,
   num_4: 100,
   num_5: 101,
   num_6: 102,
   num_7: 103,
   num_8: 104,
   num_9: 105,
   num_multiply: 106,
   num_add: 107,
   num_enter: 108,
   num_subtract: 109,
   num_decimal: 110,
   num_divide: 111,
   "⇪": 20,
   ",": 188,
   ".": 190,
   "/": 191,
   "`": 192,
   "-": t ? 173 : 189,
   "=": t ? 61 : 187,
   ";": t ? 59 : 186,
   "'": 222,
   "{": 219,
   "}": 221,
   "[": 219,
   "]": 221,
   "\\": 220
  },
  u = {
   "⇧": 16,
   shift: 16,
   "⌥": 18,
   alt: 18,
   option: 18,
   "⌃": 17,
   ctrl: 17,
   control: 17,
   "⌘": 91,
   cmd: 91,
   meta: 91,
   command: 91
  },
  l = {
   16: "shiftKey",
   18: "altKey",
   17: "ctrlKey",
   91: "metaKey",
   shiftKey: 16,
   ctrlKey: 17,
   altKey: 18,
   metaKey: 91
  },
  c = {
   16: !1,
   18: !1,
   17: !1,
   91: !1
  },
  d = {};
 for (let e = 1; e < 20; e++) s[`f${e}`] = 111 + e;
 let f = [],
  p = null,
  y = null,
  _ = "all",
  m = new Map,
  h = e => s[e.toLowerCase()] || u[e.toLowerCase()] || e.toUpperCase().charCodeAt(0),
  g = e => {
   _ = e || "all"
  },
  v = () => _ || "all",
  w = e => {
   let t = e.target || e.srcElement,
    {
     tagName: r
    } = t,
    i = !0,
    a = "INPUT" === r && !["checkbox", "radio", "range", "button", "file", "reset", "submit", "color"].includes(t.type);
   return (t.isContentEditable || (a || "TEXTAREA" === r || "SELECT" === r) && !t.readOnly) && (i = !1), i
  },
  b = (e, ...t) => {
   if (void 0 === e) Object.keys(d).forEach(e => {
    Array.isArray(d[e]) && d[e].forEach(e => O(e)), delete d[e]
   }), A(null);
   else if (Array.isArray(e)) e.forEach(e => {
    e.key && O(e)
   });
   else if ("object" == typeof e) e.key && O(e);
   else if ("string" == typeof e) {
    let [r, i] = t;
    "function" == typeof r && (i = r, r = ""), O({
     key: e,
     scope: r,
     method: i,
     splitKey: "+"
    })
   }
  },
  O = ({
   key: e,
   scope: t,
   method: r,
   splitKey: i = "+"
  }) => {
   n(e).forEach(e => {
    let n = e.split(i),
     o = n.length,
     s = n[o - 1],
     l = "*" === s ? "*" : h(s);
    if (!d[l]) return;
    t || (t = v());
    let c = o > 1 ? a(u, n) : [],
     f = [];
    d[l] = d[l].filter(e => {
     let i = (!r || e.method === r) && e.scope === t && function(e, t) {
      let r = e.length >= t.length ? e : t,
       i = e.length >= t.length ? t : e,
       a = !0;
      for (let e = 0; e < r.length; e++) - 1 === i.indexOf(r[e]) && (a = !1);
      return a
     }(e.mods, c);
     return i && f.push(e.element), !i
    }), f.forEach(e => A(e))
   })
  };

 function k(e, t, r, i) {
  let a;
  if (t.element === i && (t.scope === r || "all" === t.scope)) {
   for (let e in a = t.mods.length > 0, c) Object.prototype.hasOwnProperty.call(c, e) && (!c[e] && t.mods.indexOf(+e) > -1 || c[e] && -1 === t.mods.indexOf(+e)) && (a = !1);
   (0 !== t.mods.length || c[16] || c[18] || c[17] || c[91]) && !a && "*" !== t.shortcut || (t.keys = [], t.keys = t.keys.concat(f), !1 === t.method(e, t) && (e.preventDefault ? e.preventDefault() : e.returnValue = !1, e.stopPropagation && e.stopPropagation(), e.cancelBubble && (e.cancelBubble = !0)))
  }
 }

 function E(e, t) {
  let r = d["*"],
   i = o(e);
  if (e.key && "capslock" === e.key.toLowerCase() || !(I.filter || w).call(this, e)) return;
  if ((93 === i || 224 === i) && (i = 91), -1 === f.indexOf(i) && 229 !== i && f.push(i), ["metaKey", "ctrlKey", "altKey", "shiftKey"].forEach(t => {
    let r = l[t];
    e[t] && -1 === f.indexOf(r) ? f.push(r) : !e[t] && f.indexOf(r) > -1 ? f.splice(f.indexOf(r), 1) : "metaKey" === t && e[t] && (f = f.filter(e => e in l || e === i))
   }), i in c) {
   for (let t in c[i] = !0, u)
    if (Object.prototype.hasOwnProperty.call(u, t)) {
     let r = l[u[t]];
     I[t] = e[r]
    } if (!r) return
  }
  for (let t in c) Object.prototype.hasOwnProperty.call(c, t) && (c[t] = e[l[t]]);
  e.getModifierState && !(e.altKey && !e.ctrlKey) && e.getModifierState("AltGraph") && (-1 === f.indexOf(17) && f.push(17), -1 === f.indexOf(18) && f.push(18), c[17] = !0, c[18] = !0);
  let a = v();
  if (r)
   for (let i = 0; i < r.length; i++) r[i].scope === a && ("keydown" === e.type && r[i].keydown || "keyup" === e.type && r[i].keyup) && k(e, r[i], a, t);
  if (!(i in d)) return;
  let n = d[i],
   s = n.length;
  for (let r = 0; r < s; r++)
   if (("keydown" === e.type && n[r].keydown || "keyup" === e.type && n[r].keyup) && n[r].key) {
    let i = n[r],
     {
      splitKey: o
     } = i,
     s = i.key.split(o),
     u = [];
    for (let e = 0; e < s.length; e++) u.push(h(s[e]));
    u.sort().join("") === f.sort().join("") && k(e, i, a, t)
   }
 }
 let I = function e(t, i, s) {
  f = [];
  let l = n(t),
   _ = [],
   g = "all",
   v = document,
   w = 0,
   O = !1,
   k = !0,
   A = "+",
   T = !1,
   D = !1;
  for (void 0 === s && "function" == typeof i && (s = i), "[object Object]" === Object.prototype.toString.call(i) && (i.scope && (g = i.scope), i.element && (v = i.element), i.keyup && (O = i.keyup), void 0 !== i.keydown && (k = i.keydown), void 0 !== i.capture && (T = i.capture), "string" == typeof i.splitKey && (A = i.splitKey), !0 === i.single && (D = !0)), "string" == typeof i && (g = i), D && b(t, g); w < l.length; w++) {
   let e = l[w].split(A);
   _ = [], e.length > 1 && (_ = a(u, e));
   let t = e[e.length - 1];
   (t = "*" === t ? "*" : h(t)) in d || (d[t] = []), d[t].push({
    keyup: O,
    keydown: k,
    scope: g,
    mods: _,
    shortcut: l[w],
    method: s,
    key: l[w],
    splitKey: A,
    element: v
   })
  }
  if (void 0 !== v && "u" > typeof window) {
   if (!m.has(v)) {
    let e = (e = window.event) => E(e, v),
     t = (e = window.event) => {
      E(e, v);
      let t = o(e);
      e.key && "capslock" === e.key.toLowerCase() && (t = h(e.key));
      let r = f.indexOf(t);
      if (r >= 0 && f.splice(r, 1), e.key && "meta" === e.key.toLowerCase() && f.splice(0, f.length), (93 === t || 224 === t) && (t = 91), t in c)
       for (let e in c[t] = !1, u) u[e] === t && (I[e] = !1)
     };
    m.set(v, {
     keydownListener: e,
     keyupListenr: t,
     capture: T
    }), r(v, "keydown", e, T), r(v, "keyup", t, T)
   }
   if (!p) {
    let e = () => {
     f = []
    };
    p = {
     listener: e,
     capture: T
    }, r(window, "focus", e, T)
   }
   if (!y && "u" > typeof document) {
    let t = () => {
     for (let e in f = [], c) c[e] = !1;
     for (let t in u) e[t] = !1
    };
    document.addEventListener("fullscreenchange", t), document.addEventListener("webkitfullscreenchange", t), y = {
     fullscreen: t,
     webkit: t
    }
   }
  }
 };

 function A(e) {
  let t = Object.values(d).flat();
  if (0 > t.findIndex(({
    element: t
   }) => t === e) && e) {
   let {
    keydownListener: t,
    keyupListenr: r,
    capture: a
   } = m.get(e) || {};
   t && r && (i(e, "keyup", r, a), i(e, "keydown", t, a), m.delete(e))
  }
  if (t.length <= 0 || m.size <= 0) {
   if (Array.from(m.keys()).forEach(e => {
     let {
      keydownListener: t,
      keyupListenr: r,
      capture: a
     } = m.get(e) || {};
     t && r && (i(e, "keyup", r, a), i(e, "keydown", t, a), m.delete(e))
    }), m.clear(), Object.keys(d).forEach(e => delete d[e]), p) {
    let {
     listener: e,
     capture: t
    } = p;
    i(window, "focus", e, t), p = null
   }
   y && "u" > typeof document && (document.removeEventListener("fullscreenchange", y.fullscreen), document.removeEventListener("webkitfullscreenchange", y.webkit), y = null)
  }
 }
 let T = {
  getPressedKeyString: () => f.map(e => Object.keys(s).find(t => s[t] === e) || Object.keys(u).find(t => u[t] === e) || String.fromCharCode(e)),
  setScope: g,
  getScope: v,
  deleteScope: (e, t) => {
   let r, i;
   for (let t in e || (e = v()), d)
    if (Object.prototype.hasOwnProperty.call(d, t))
     for (r = d[t], i = 0; i < r.length;) r[i].scope === e ? r.splice(i, 1).forEach(({
      element: e
     }) => A(e)) : i++;
   v() === e && g(t || "all")
  },
  getPressedKeyCodes: () => f.slice(0),
  getAllKeyCodes: () => {
   let e = [];
   return Object.keys(d).forEach(t => {
    d[t].forEach(({
     key: t,
     scope: r,
     mods: i,
     shortcut: a
    }) => {
     e.push({
      scope: r,
      shortcut: a,
      mods: i,
      keys: t.split("+").map(e => h(e))
     })
    })
   }), e
  },
  isPressed: e => ("string" == typeof e && (e = h(e)), -1 !== f.indexOf(e)),
  filter: w,
  trigger: function(e, t = "all") {
   Object.keys(d).forEach(r => {
    d[r].filter(r => r.scope === t && r.shortcut === e).forEach(e => {
     e && e.method && e.method({}, e)
    })
   })
  },
  unbind: b,
  keyMap: s,
  modifier: u,
  modifierMap: l
 };
 for (let e in T) Object.prototype.hasOwnProperty.call(T, e) && (I[e] = T[e]);
 if ("u" > typeof window) {
  let e = window.hotkeys;
  I.noConflict = t => (t && window.hotkeys === I && (window.hotkeys = e), I), window.hotkeys = I
 }
 e.s(["f", 0, I])
}, 191609, 900105, e => {
 "use strict";
 var t = e.i(550098);
 e.s(["f", () => t.x], 191609);
 var r = e.i(888009),
  i = e.i(146524),
  a = e.i(453484),
  n = e.i(353660);
 let o = (0, i.forwardRef)(({
  className: e,
  onFocus: i,
  onBlur: o,
  ...s
 }, u) => (0, r.jsx)(t.a, {
  ref: u,
  className: (0, a.P)("relative inline-grid place-items-center after:absolute after:-inset-1", "bg-clean-surface text-clean-accent-foreground ring-clean-control-border", "hover:bg-clean-surface-hover hover:text-clean-accent-foreground", "data-[state=checked]:bg-clean-accent data-[state=checked]:ring-transparent", "data-[state=checked]:hover:bg-clean-accent-hover data-[state=checked]:hover:ring-transparent", "data-[focus-visible]:outline-clean-ring data-[focus-visible]:outline-offset-2", "disabled:!ring-clean-input disabled:!text-clean-muted-foreground disabled:!bg-clean-surface", "data-[disabled]:!ring-clean-input data-[disabled]:!text-clean-muted-foreground data-[disabled]:!bg-clean-surface", e),
  ...(0, n.f)({
   onFocus: i,
   onBlur: o
  }),
  ...s
 }));
 e.s(["f", 0, o], 900105)
}, 208339, e => {
 "use strict";
 e.s(["f", 0, "overflow-hidden whitespace-nowrap [mask-image:linear-gradient(to_right,#000_calc(100%-24px),transparent)]"])
}, 733498, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524),
  i = e.i(250170),
  a = e.i(144003),
  n = "Progress",
  [o, s] = (0, i.f)(n),
  [u, l] = o(n),
  c = r.forwardRef((e, r) => {
   var i, n;
   let {
    __scopeProgress: o,
    value: s = null,
    max: l,
    getValueLabel: c = p,
    ...d
   } = e;
   (l || 0 === l) && !m(l) && console.error((i = `${l}`, `Invalid prop \`max\` of value \`${i}\` supplied to \`Progress\`. Only numbers greater than 0 are valid max values. Defaulting to \`100\`.`));
   let f = m(l) ? l : 100;
   null === s || h(s, f) || console.error((n = `${s}`, `Invalid prop \`value\` of value \`${n}\` supplied to \`Progress\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or 100 if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`));
   let g = h(s, f) ? s : null,
    v = _(g) ? c(g, f) : void 0;
   return (0, t.jsx)(u, {
    scope: o,
    value: g,
    max: f,
    children: (0, t.jsx)(a.f.div, {
     "aria-valuemax": f,
     "aria-valuemin": 0,
     "aria-valuenow": _(g) ? g : void 0,
     "aria-valuetext": v,
     role: "progressbar",
     "data-state": y(g, f),
     "data-value": g ?? void 0,
     "data-max": f,
     ...d,
     ref: r
    })
   })
  });
 c.displayName = n;
 var d = "ProgressIndicator",
  f = r.forwardRef((e, r) => {
   let {
    __scopeProgress: i,
    ...n
   } = e, o = l(d, i);
   return (0, t.jsx)(a.f.div, {
    "data-state": y(o.value, o.max),
    "data-value": o.value ?? void 0,
    "data-max": o.max,
    ...n,
    ref: r
   })
  });

 function p(e, t) {
  return `${Math.round(e/t*100)}%`
 }

 function y(e, t) {
  return null == e ? "indeterminate" : e === t ? "complete" : "loading"
 }

 function _(e) {
  return "number" == typeof e
 }

 function m(e) {
  return _(e) && !isNaN(e) && e > 0
 }

 function h(e, t) {
  return _(e) && !isNaN(e) && e <= t && e >= 0
 }
 f.displayName = d;
 var g = e.i(453484);
 let v = (0, g.F)({
   base: "relative overflow-hidden rounded-full bg-default-active"
  }),
  w = (0, g.F)({
   variants: {
    size: {
     sm: "h-1",
     md: "h-2",
     lg: "h-3"
    }
   },
   defaultVariants: {
    size: "md"
   }
  });
 (0, g.s)(w, v), e.s(["f", 0, function({
  value: e = 0,
  size: r = "md",
  label: i,
  className: a,
  "data-testid": n
 }) {
  let o = n ?? "linear-spinner",
   s = Math.min(Math.max(e, 0), 100);
  return (0, t.jsxs)("div", {
   className: (0, g.P)(i && "flex flex-col gap-3"),
   children: [(0, t.jsx)(c, {
    value: s,
    "data-testid": `${o}-linear-loader`,
    className: (0, g.P)(w({
     size: r
    }), "w-full bg-default-hover relative overflow-hidden rounded-full", a),
    children: (0, t.jsx)(f, {
     className: "h-full bg-primary transition-all duration-200 ease-linear",
     style: {
      transform: `translateX(-${100-s}%)`
     }
    })
   }), i && (0, t.jsx)("span", {
    "data-testid": `${o}-label`,
    className: "text-default",
    children: i
   })]
  })
 }], 733498)
}, 287557, e => {
 "use strict";
 var t = e.i(445247);
 e.s(["f", () => t.f])
}, 245002, e => {
 "use strict";
 var t = e.i(286226);
 e.s(["f", () => t.f])
}, 292916, e => {
 "use strict";
 var t = e.i(447178);
 e.s(["f", () => t.f])
}, 725538, e => {
 "use strict";
 var t = e.i(694313);
 e.s(["f", () => t.f])
}, 209881, e => {
 "use strict";
 var t = e.i(400269);
 e.s(["f", () => t.f])
}, 23646, e => {
 "use strict";
 var t = e.i(8942);
 e.s(["f", () => t.f])
}, 949290, e => {
 "use strict";
 var t = e.i(871406);
 e.s(["f", () => t.f])
}, 907729, e => {
 e.q("https://assets.otter.ai/_next/static/media/import-illustration-new.1uepsz080siyk.svg")
}, 610387, e => {
 "use strict";
 var t = e.i(642112),
  r = e.i(715924),
  i = e.i(491482),
  a = e.i(376217),
  n = e.i(146524),
  o = e.i(593225),
  s = e.i(337602),
  u = e.i(111241),
  l = e.i(965296),
  c = e.i(38697),
  d = e.i(396666),
  f = e.i(856333),
  p = e.i(565729),
  y = e.i(727846),
  _ = e.i(970932),
  m = e.i(534992),
  h = e.i(337989),
  g = e.i(57993),
  v = e.i(797253),
  w = e.i(970956),
  b = e.i(791187),
  O = e.i(97397),
  k = e.i(215435),
  E = e.i(408491),
  I = e.i(899824);
 let A = (0, E.K)("integrations.zoom.oauth"),
  T = A.createCounter("connection_success"),
  D = A.createCounter("connection_failed"),
  S = A.createCounter("disconnect_success"),
  N = A.createCounter("disconnect_failed"),
  C = () => {
   T.add(1), (0, I.z)((0, k.jU)({
    Screen: k.Uc.apps,
    ThirdPartyService: k.oh.zoom,
    ThirdPartyServiceCategory: k.zy.videoMeeting,
    ThirdPartyServiceOperation: k.D6.connect
   }))
  },
  x = () => {
   D.add(1), (0, I.z)((0, k.QJ)({
    Screen: k.Uc.apps,
    ThirdPartyService: k.oh.zoom,
    ThirdPartyServiceCategory: k.zy.videoMeeting,
    ThirdPartyServiceOperation: k.D6.connect
   }))
  };
 var L = e.i(907811);
 let K = "Zoom account already associated with another Otter account";
 async function P({
  user: e,
  code: t,
  feature: r,
  redirectUrl: i,
  zoomOAuthKey: a,
  zoomOAuthDefaultRedirectPath: n,
  zoomOAuthDefaultRedirectBase: o
 }) {
  let s = new FormData;
  s.append("zoom_code", t), s.append("client_id", R(a)), r && s.append("feature", r), s.append("redirect_url", i ?? q(n, o));
  let l = await (0, c.f)("connect_zoom_account", {
   method: "POST",
   body: s,
   queryParams: {
    userid: e.id.toString()
   }
  });
  if (500 === l.status) throw new b.f("Failed to connect Zoom to Otter account");
  let d = await l.json();
  if (d.status === u.y) {
   if (d.code === u.z) throw new M("Missing input", d.code, d);
   if (d.code === u.W && d.message.includes(K) && d.message.includes(K)) throw new F(d.code, d);
   throw new M(d.message, d.code, d)
  }
  return d
 }

 function R(e) {
  if (!e) throw new d.f("Zoom", "OAuth key");
  return e
 }

 function q(e, t) {
  if (!e) throw new d.f("Zoom", "default redirect path");
  return new URL(e, t ?? location.href).toString()
 }
 class M extends Error {
  errorCode;
  source;
  name;
  constructor(e, t, r) {
   super(e), this.errorCode = t, this.source = r, this.name = "FailedToConnectZoomToOtterAccountError"
  }
 }
 class j extends Error {
  errorCode;
  source;
  name;
  constructor(e, t, r) {
   super(e), this.errorCode = t, this.source = r, this.name = "FailedToDisconnectZoomFromOtterAccountError"
  }
 }
 class F extends Error {
  errorCode;
  source;
  name;
  constructor(e, t) {
   super("Zoom account already associated with another Otter account"), this.errorCode = e, this.source = t, this.name = "AlreadyAssociatedWithAnotherOtterAccountError"
  }
 }
 e.s(["f", 0, function() {
  let e = (0, a.d)(),
   d = (0, n.useRef)(!1),
   b = (0, s.useConfig)("ZOOM_OAUTH_KEY"),
   k = (0, s.useConfig)("ZOOM_OAUTH_DEFAULT_REDIRECT_PATH"),
   E = (0, s.useConfig)("ZOOM_OAUTH_DEFAULT_REDIRECT_BASE"),
   {
    mutate: I,
    mutateAsync: A,
    isPending: T,
    isSuccess: D,
    isError: S
   } = (0, i.f)({
    mutationFn: async t => {
     let {
      user: r
     } = await e.fetchQuery((0, m.G)());
     return await P({
      ...t,
      user: r,
      zoomOAuthKey: b,
      zoomOAuthDefaultRedirectPath: k,
      zoomOAuthDefaultRedirectBase: E
     })
    },
    onSuccess: () => (C(), Promise.allSettled([e.invalidateQueries((0, y.f)()), e.invalidateQueries((0, O.f)()), e.invalidateQueries((0, m.G)()), e.invalidateQueries((0, h.f)()), e.invalidateQueries((0, g.h)())])),
    onError: () => {
     x()
    }
   }),
   N = (0, n.useCallback)(async ({
    redirectUri: r
   } = {}) => {
    ! function(e, r, i, a, n, s) {
     var u, l, c;
     let d, p, y;
     u = r.plan, ((0, L.N)(u) || (0, L.D)(u)) && e.allow_zoom_sync && (y = btoa(encodeURIComponent(JSON.stringify(v.z.LIVE_NOTES)).replace(/%([0-9A-F]{2})/g, function(e, t) {
      return String.fromCharCode(Number(`0x${t}`))
     })), localStorage.setItem("ZOOM_SVC_TYPE", y));
     let _ = new URL(i ?? o.Y, q(n, s));
     if (_.searchParams.set(o.i, o.w.ZOOM), (0, t.y)() && i) try {
      let e = new URL(i, location.origin),
       t = e.searchParams.get("new_onboarding");
      if (t) {
       let r = new URLSearchParams({
         new_onboarding: t,
         zoom_connected: "true"
        }),
        i = e.searchParams.get(f.S);
       i && r.set(f.S, i), d = `${e.pathname}?${r.toString()}`
      }
     } catch {}
     l = _.toString(), c = d, (p = new URL(o.g)).searchParams.set("response_type", "code"), p.searchParams.set("client_id", R(a)), p.searchParams.set("redirect_uri", l ?? q(n, s)), (0, w.x)(p.toString(), o.w.ZOOM, c)
    }(await e.fetchQuery((0, _.f)()), await e.fetchQuery((0, p.f)()), r, b, k, E)
   }, [e, b, k, E]),
   {
    mutateAsync: K
   } = (0, i.f)({
    mutationFn: async ({
     email: t
    }) => {
     let {
      user: r
     } = await e.fetchQuery((0, m.G)()), i = new FormData;
     i.append("zoom_email", t);
     let a = await (0, c.f)("disconnect_zoom_account", {
      method: "POST",
      body: i,
      queryParams: {
       userid: r.id.toString()
      }
     });
     if (!a.ok) throw new j("API error when disconnecting Zoom from Otter account");
     let n = await a.json();
     if (n.status === u.Y) return n;
     if (n.code === u.z) throw new j("Missing Zoom email address", n.code, n);
     if (n.code === u.q) throw new j("Zoom account to disconnect was not found", n.code, n);
     throw new j("Failed to disconnect Zoom from Otter account", n.code, n)
    },
    onSuccess: () => Promise.allSettled([e.invalidateQueries((0, y.f)()), e.invalidateQueries((0, O.f)()), e.invalidateQueries((0, m.G)()), e.invalidateQueries((0, h.f)()), e.invalidateQueries((0, g.h)())])
   });
  return (0, r.W)(o.w.ZOOM, N), {
   openZoomAuthorizationPage: N,
   connectZoomToOtterAccount: I,
   connectZoomToOtterAccountAsync: A,
   disconnectZoomFromOtterAccount: K,
   isPending: T,
   isSuccess: D,
   isError: S,
   prefetchData: () => {
    d.current || (d.current = !0, setTimeout(() => {
     e.prefetchQuery((0, _.f)()), e.prefetchQuery((0, p.f)())
    }, 15 * l.d))
   }
  }
 }], 610387)
}, 125641, e => {
 "use strict";
 var t = e.i(832531),
  r = e.i(565729);
 e.s(["f", 0, function() {
  let {
   isLoading: e,
   data: i
  } = (0, t.f)((0, r.f)());
  return {
   isLoading: e,
   subscription: i
  }
 }])
}, 132272, e => {
 "use strict";
 let t = (0, e.i(606214).g)(null);
 e.s(["f", 0, t])
}, 686169, e => {
 "use strict";
 var t = e.i(469171);
 let r = ["enabled"];
 e.s(["f", 0, function() {
  return (0, t.g)("rules_engine", r)
 }], 686169)
}, 292784, 856291, 649451, 361760, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(316057),
  i = e.i(491969),
  a = e.i(472293),
  n = e.i(491482),
  o = e.i(909305),
  s = e.i(376217),
  u = e.i(146524),
  l = e.i(469171),
  c = e.i(743354);
 let d = ["channel-members"];

 function f(e) {
  return {
   queryKey: [...d, e],
   queryFn: async () => {
    let t = await a.dh({
     query: {
      group_id: Number.parseInt(e, 10)
     }
    });
    if (t.error) throw t.error;
    return t.data
   }
  }
 }
 e.s(["f", 0, f], 856291);
 var p = e.i(610659),
  y = e.i(188705),
  _ = e.i(960135),
  m = e.i(730266),
  h = e.i(215435),
  g = e.i(899824);

 function v(e, n, o) {
  return {
   mutationFn: async ({
    id: e,
    type: t
   }) => (await a.qJ({
    body: {
     object_id: e,
     object_type: t
    },
    throwOnError: !0
   })).data,
   onMutate: ({
    id: t,
    type: r
   }) => {
    (0, g.z)((0, h.NR)({
     GroupID: String(t)
    }));
    let i = n ? _.O : (0, m.f)().queryKey,
     a = (0, p.f)(),
     o = (0, y.f)(String(t)),
     s = e.getQueryData(a.queryKey),
     u = e.getQueryData(i),
     l = e.getQueryData(o.queryKey);
    "group" === r ? (e.setQueryData(i, {
     groups: u?.groups?.map(e => e.id === t ? {
      ...e,
      favorite_section_id: 1
     } : e) || []
    }), l && e.setQueryData(o.queryKey, {
     ...l,
     favorite_section_id: 1
    })) : "folder" === r && e.setQueryData(a.queryKey, {
     folders: s?.folders?.map(e => e.id === t ? {
      ...e,
      favorite_section_id: 1
     } : e) || []
    })
   },
   onSuccess: () => {
    (0, r.a)((0, t.jsx)(i.r, {
     description: "Added to favorites",
     descriptionContainerClassName: "text-sm flex justify-center items-center",
     altText: "Added to favorites",
     duration: 2e3
    }))
   },
   onError: e => {
    (0, r.w)(), (0, r.a)((0, t.jsx)(i.F, {
     description: e.message,
     duration: 2e3,
     showCloseIcon: !0
    }))
   },
   onSettled: (e, t, r) => {
    let {
     id: i,
     type: a
    } = r;
    o(i, a)
   }
  }
 }

 function w(e, n, o) {
  return {
   mutationFn: async ({
    id: e,
    type: t
   }) => (await a.DD({
    query: {
     object_id: e,
     object_type: t
    },
    throwOnError: !0
   })).data,
   onMutate: ({
    id: t,
    type: r
   }) => {
    (0, g.z)((0, h.Kj)({
     GroupID: String(t)
    }));
    let i = n ? _.O : (0, m.f)().queryKey,
     a = (0, p.f)(),
     o = (0, y.f)(String(t)),
     s = e.getQueryData(a.queryKey),
     u = e.getQueryData(i),
     l = e.getQueryData(o.queryKey);
    "group" === r ? (e.setQueryData(i, {
     groups: u?.groups?.map(e => e.id === t ? {
      ...e,
      favorite_section_id: null
     } : e) || []
    }), l && e.setQueryData(o.queryKey, {
     ...l,
     favorite_section_id: null
    })) : "folder" === r && e.setQueryData(a.queryKey, {
     folders: s?.folders?.map(e => e.id === t ? {
      ...e,
      favorite_section_id: null
     } : e) || []
    })
   },
   onSuccess: () => {
    (0, r.a)((0, t.jsx)(i.r, {
     description: "Removed from favorites",
     descriptionContainerClassName: "text-sm flex justify-center items-center",
     altText: "Removed from favorites",
     duration: 2e3
    }))
   },
   onError: e => {
    (0, r.w)(), (0, r.a)((0, t.jsx)(i.F, {
     description: e.message,
     duration: 2e3,
     showCloseIcon: !0
    }))
   },
   onSettled: (e, t, r) => {
    let {
     id: i,
     type: a
    } = r;
    o(i, a)
   }
  }
 }
 e.s(["f", 0, v], 649451), e.s(["f", 0, w], 361760);
 var b = e.i(239013);
 let O = "favorites_tourtip",
  k = e => ({
   id: e.id,
   type: "group",
   name: e.name,
   unreadMessageCount: e.new_unread_msg_count,
   discoverability: e.discoverability,
   avatarUrl: (e.first_member?.avatar_url || e.avatar_url) ?? void 0,
   isDm: e.is_dm_visible && 2 === e.member_count,
   hasLiveSpeech: e.has_live_speech,
   memberCount: e.member_count,
   favoriteSectionId: "favorite_section_id" in e && e.favorite_section_id || void 0,
   bolding: e.bolding
  }),
  E = e => ({
   id: e.id,
   type: "folder",
   name: e.folder_name,
   unreadMessageCount: e.new_unread_msg_count,
   hasLiveSpeech: e?.has_live_speech,
   favoriteSectionId: e.favorite_section_id ?? void 0
  });

 function I() {
  let e = (0, l.g)("list_groups_serializer_optimization_experiment", "enabled"),
   t = (0, l.g)("list_groups_get_group_list_optimization_experiment", "enabled"),
   r = e || t ? (0, _.I)({}, {
    useOptimizedSerializer: e,
    useOptimizedGroupList: t
   }) : (0, m.f)(),
   i = (0, p.f)(),
   a = (0, o.f)({
    queries: [{
     queryKey: r.queryKey,
     queryFn: r.queryFn
    }, {
     queryKey: i.queryKey,
     queryFn: i.queryFn
    }]
   }),
   [n, s] = a,
   {
    data: c
   } = n,
   {
    data: d
   } = s,
   f = a.some(e => e.isLoading),
   y = a.find(e => e.error)?.error,
   h = (0, u.useMemo)(() => c && d ? [...c.groups.map(k), ...d.folders.map(E)] : [], [c, d]);
  return c && d ? {
   data: h,
   isLoading: f,
   error: y
  } : {
   data: null,
   isLoading: f,
   error: y
  }
 }

 function A() {
  let e = (0, s.d)();
  return (0, u.useCallback)((t, r) => {
   let i = (0, p.f)(),
    a = (0, y.f)(String(t));
   T(e), e.invalidateQueries({
    queryKey: i.queryKey
   }), "group" === r && e.invalidateQueries({
    queryKey: a.queryKey
   })
  }, [e])
 }

 function T(e) {
  e.invalidateQueries({
   queryKey: ["channels"]
  }), e.invalidateQueries({
   queryKey: ["channels_lite"]
  }), e.invalidateQueries({
   queryKey: ["channels_optimized_serializer"]
  })
 }

 function D() {
  let e = (0, l.g)("list_groups_serializer_optimization_experiment", "enabled"),
   t = (0, l.g)("list_groups_get_group_list_optimization_experiment", "enabled");
  return e || t
 }
 e.s(["l", 0, T, "e", 0, function() {
  let e = (0, s.d)(),
   t = D(),
   r = A(),
   {
    mutate: i
   } = (0, n.f)(v(e, t, r));
  return i
 }, "V", 0, function(e) {
  let o = (0, s.d)();
  return (0, n.f)({
   mutationFn: async t => {
    let r = await (0, a.Jy)({
     body: {
      group_id: e,
      new_owner_email: t
     }
    });
    if (r.error) throw r.error;
    return r.data
   },
   onMutate: async t => {
    await o.cancelQueries({
     queryKey: f(e).queryKey
    });
    let r = o.getQueryData(f(e).queryKey);
    return o.setQueryData(f(e).queryKey, e => e ? {
     ...e,
     group: {
      ...e.group,
      ownerId: t
     }
    } : e), {
     previousGroup: r
    }
   },
   onError: (a, n, s) => {
    s?.previousGroup && o.setQueryData(f(e).queryKey, s.previousGroup), (0, r.a)((0, t.jsx)(i.F, {
     description: a.message
    }), {
     duration: 5e3
    })
   },
   onSettled: () => {
    o.invalidateQueries({
     queryKey: f(e).queryKey
    }), o.invalidateQueries({
     queryKey: (0, y.f)(e).queryKey
    })
   }
  })
 }, "d", 0, function(e) {
  let o = (0, s.d)(),
   u = ["delete-channel-member", e];
  return (0, n.f)({
   mutationKey: u,
   mutationFn: async t => {
    let r = await (0, a.KW)({
     body: {
      group_id: e,
      members: t
     }
    });
    if (r.error) throw r.error;
    return r.data
   },
   onMutate: async t => {
    await o.cancelQueries({
     queryKey: f(e).queryKey
    });
    let r = o.getQueryData(f(e).queryKey);
    return o.setQueryData(f(e).queryKey, e => e ? {
     ...e,
     group: {
      ...e.group,
      members: e.group.members.filter(e => e.member.email !== t)
     }
    } : e), {
     previousGroup: r
    }
   },
   onError: (a, n, s) => {
    s?.previousGroup && o.setQueryData(f(e).queryKey, s.previousGroup), (0, r.a)((0, t.jsx)(i.F, {
     description: a.message
    }), {
     duration: 5e3
    })
   },
   onSettled: () => {
    o.isMutating({
     mutationKey: u
    }) > 1 || (o.invalidateQueries({
     queryKey: f(e).queryKey
    }), o.invalidateQueries({
     queryKey: (0, y.f)(e).queryKey
    }))
   }
  })
 }, "G", 0, A, "p", 0, function(e, t) {
  let {
   data: r
  } = function() {
   let {
    data: e,
    isLoading: t,
    error: r
   } = I();
   return e ? {
    data: e.filter(e => e?.favoriteSectionId),
    isLoading: t,
    error: r
   } : {
    data: null,
    isLoading: t,
    error: r
   }
  }();
  return !!r && r.some(r => r.id === e && r.type === t)
 }, "D", 0, function() {
  let e = (0, s.d)(),
   t = D(),
   r = A(),
   {
    mutate: i
   } = (0, n.f)(w(e, t, r));
  return i
 }, "q", 0, function() {
  let {
   data: e
  } = I(), t = (0, s.d)(), {
   isTutorialCompleted: r,
   isTutorialsLoading: i,
   updateTutorial: a
  } = (0, c.f)();
  return {
   shouldShowTourTip: !!e && e.length >= 10 && !i && !1 === r(O),
   dismissTourtip: () => {
    t.setQueryData((0, b.u)().queryKey, e => e && {
     ...e,
     tutorials: e.tutorials.map(e => e.name === O ? {
      ...e,
      completed: !0
     } : e)
    }), a(O, {
     canPrompt: !1,
     completed: !0,
     currentStep: 0
    }).catch(() => t.invalidateQueries({
     queryKey: (0, b.u)().queryKey
    }))
   }
  }
 }, "H", 0, function(e) {
  let o = (0, s.d)();
  return (0, n.f)({
   mutationFn: async ({
    email: t,
    enabled: r
   }) => {
    let i = await (0, a.d)({
     body: {
      group_id: e,
      group_member_email: t,
      autoshare_value: r
     }
    });
    if (i.error) throw i.error;
    return i.data
   },
   onMutate: async ({
    email: t,
    enabled: r
   }) => {
    await o.cancelQueries({
     queryKey: f(e).queryKey
    });
    let i = o.getQueryData(f(e).queryKey);
    return o.setQueryData(f(e).queryKey, e => e ? {
     ...e,
     group: {
      ...e.group,
      members: e.group.members.map(e => e.member.email === t ? {
       ...e,
       has_autoshare_enabled: r
      } : e)
     }
    } : e), {
     previousGroup: i
    }
   },
   onError: (a, n, s) => {
    s?.previousGroup && o.setQueryData(f(e).queryKey, s.previousGroup), (0, r.a)((0, t.jsx)(i.F, {
     description: a.message
    }), {
     duration: 5e3
    })
   },
   onSettled: () => {
    o.invalidateQueries({
     queryKey: f(e).queryKey
    }), o.invalidateQueries({
     queryKey: (0, y.f)(e).queryKey
    })
   }
  })
 }], 292784)
}, 616408, e => {
 "use strict";
 var t = e.i(469171);
 e.s(["f", 0, function() {
  return (0, t.f)("desktop_dictation")
 }])
}, 761516, 967847, 929089, 385780, e => {
 "use strict";
 var t = e.i(706816),
  r = e.i(832531),
  i = e.i(469171),
  a = e.i(743354),
  n = e.i(450232),
  o = e.i(538627);
 let s = {
   CONNECT_CALENDAR: "connect_calendar",
   SAMPLE_SPEECH: "sample_speech",
   RECORDING_TUTORIAL: "recording_tutorial",
   IMPORT_FILE_PERSONAL_DOMAIN: "import_file_personal",
   DOWNLOAD_APP_PERSONAL_DOMAIN: "download_app_personal",
   RECORDING_TUTORIAL_PERSONAL_DOMAIN: "recording_tutorial_personal",
   IMPORT_FILE_EDU_DOMAIN: "import_file_edu",
   DOWNLOAD_APP_EDU_DOMAIN: "download_app_edu",
   RECORDING_TUTORIAL_EDU_DOMAIN: "recording_tutorial_edu",
   CONNECT_CALENDAR_WORK_DOMAIN: "connect_calendar_work",
   RECORDING_TUTORIAL_WORK_DOMAIN: "recording_tutorial_work",
   CONNECT_ZOOM: "connect_zoom",
   GET_CHROME_EXTENSION: "get_chrome_extension",
   DOWNLOAD_DESKTOP_APP: "download_desktop_app",
   ACTION_RECORD: "action_record",
   ACTION_CONNECT_CALENDAR: "action_connect_calendar",
   ACTION_DOWNLOAD_DESKTOP_APP: "action_download_desktop_app",
   ACTION_AUTOJOIN_SETTINGS: "action_autojoin_settings",
   ACTION_CONNECT_ZOOM: "action_connect_zoom",
   ACTION_AI_CHAT: "action_ai_chat",
   ACTION_CONNECT_INTEGRATIONS: "action_connect_integrations",
   ACTION_IMPORT_FILE: "action_import_file",
   ACTION_DOWNLOAD_MOBILE_APP: "action_download_mobile_app"
  },
  u = "get_started_behavior_based_actions",
  l = {
   RECORD: "get_started_private_record",
   CONNECT_CALENDAR: "get_started_private_connect_calendar",
   DOWNLOAD_DESKTOP_APP: "get_started_private_download_desktop_app",
   AUTOJOIN_SETTINGS: "get_started_private_autojoin_settings",
   CONNECT_ZOOM: "get_started_private_connect_zoom",
   AI_CHAT: "get_started_private_ai_chat",
   CONNECT_INTEGRATIONS: "get_started_private_connect_integrations",
   IMPORT_FILE: "get_started_private_import_file",
   DOWNLOAD_MOBILE_APP: "get_started_private_download_mobile_app"
  },
  c = {
   personal: {
    importFile: s.IMPORT_FILE_PERSONAL_DOMAIN,
    downloadApp: s.DOWNLOAD_APP_PERSONAL_DOMAIN,
    recording: s.RECORDING_TUTORIAL_PERSONAL_DOMAIN
   },
   edu: {
    importFile: s.IMPORT_FILE_EDU_DOMAIN,
    downloadApp: s.DOWNLOAD_APP_EDU_DOMAIN,
    recording: s.RECORDING_TUTORIAL_EDU_DOMAIN
   }
  };
 e.s(["m", 0, s, "k", 0, c, "j", 0, l, "H", 0, u, "t", 0, 14, "z", 0, function(e) {
  return "personal" === e || "edu" === e
 }], 967847);
 var d = e.i(472293);
 let f = ["get-started-popup"];

 function p(e = {}) {
  return {
   queryKey: f,
   queryFn: async () => {
    let e = await (0, d.s0)();
    if (e.data?.status === "OK") return e.data;
    throw e.error
   },
   ...e
  }
 }
 e.s(["f", 0, p], 929089);
 var y = e.i(186955),
  _ = e.i(810770),
  m = e.i(146524);
 e.i(132248);
 var h = e.i(222905),
  g = e.i(730567),
  v = e.i(231546),
  w = e.i(410086),
  b = e.i(487716);

 function O() {
  let {
   isDesktop: e
  } = (0, t.z)(), {
   group: a
  } = (0, i.d)(u, {
   logCohort: !1
  }), n = (0, i.g)(h.A, h.H), s = (0, g.f)(), c = (0, i.J)(), {
   data: d
  } = (0, r.f)(p()), f = d?.user.domain_category, {
   isApplicationVisible: y,
   isLoading: O
  } = (0, b.f)(), k = !O && !y("zoom"), {
   workspace: E
  } = (0, o.f)(), I = E?.settings?.disable_manual_import === !0, A = (0, v.f)(), {
   isLoading: T
  } = (0, w.f)(), D = !T && !A, S = !n && !s && !e && !!f && "edu" !== f && !d?.step_order, N = S && "enabled" === a;
  (0, m.useEffect)(() => {
   S && (0, _.h)({
    key: u,
    cohort: a
   })
  }, [S, a]);
  let C = N ? d?.user.actions : void 0;
  return {
   isBehaviorActionsUser: N,
   isExperimentsLoading: c,
   isActionsLoading: !!C?.some(e => e.key === l.CONNECT_ZOOM && O || e.key === l.AI_CHAT && T),
   actions: C ? C.filter(e => (e => {
    switch (e) {
     case l.RECORD:
     case l.CONNECT_CALENDAR:
     case l.DOWNLOAD_DESKTOP_APP:
     case l.AUTOJOIN_SETTINGS:
     case l.CONNECT_INTEGRATIONS:
     case l.DOWNLOAD_MOBILE_APP:
      return !0;
     case l.CONNECT_ZOOM:
      return !k;
     case l.AI_CHAT:
      return !D;
     case l.IMPORT_FILE:
      return !I;
     default:
      return !1
    }
   })(e.key)) : null
  }
 }
 e.s(["f", 0, O], 385780), e.s(["A", 0, function(e) {
  if (e.isSalesAssisted && !e.hasStepOrder && !e.isGetStartedDataLoading || e.isPermDismissed) return !1;
  let t = e.isBehaviorActionsUser ? 14 : 30;
  return !(0, y.S)(e.dateJoined, t) && !e.hasNoBehaviorActionsToShow && (!e.isDesktopApp || !!e.isGetStartedPopupEnabledForDesktop)
 }, "M", 0, function() {
  let {
   isTutorialCompleted: e,
   isTutorialsLoading: s
  } = (0, a.f)(), {
   user: u
  } = (0, n.f)(), {
   isDesktop: l
  } = (0, t.z)(), {
   workspace: c,
   isLoading: d
  } = (0, o.f)(), f = (0, i.g)("get_started_popup_enabled_for_desktop", "treatment"), {
   data: y,
   isLoading: _
  } = (0, r.f)(p()), {
   isBehaviorActionsUser: m,
   isExperimentsLoading: h,
   isActionsLoading: g,
   actions: v
  } = O();
  return {
   isTutorialsLoading: s,
   hasSeenGetStartedPopup: e("has_seen_get_started_popup"),
   isPermDismissed: e("get_started_perm_dismissed"),
   dateJoined: u?.date_joined ?? "",
   isDesktopApp: l,
   isGetStartedPopupEnabledForDesktop: f,
   isSalesAssisted: !!c?.settings?.sales_assisted,
   hasStepOrder: !!y?.step_order,
   isWorkspaceLoading: d,
   isGetStartedDataLoading: _,
   isExperimentsLoading: h,
   isBehaviorActionsLoading: g,
   isBehaviorActionsUser: m,
   hasNoBehaviorActionsToShow: v?.length === 0
  }
 }], 761516)
}, 215083, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(47685),
  i = e.i(450232),
  a = e.i(847740);
 e.s(["f", 0, function() {
  let {
   user: e
  } = (0, i.f)();
  return (0, t.useMemo)(() => (e?.synced_accounts ?? []).some(e => e.source === a.Y.GOOGLE && e.permission?.includes(r.f.CALENDAR) || e.source === a.Y.MICROSOFT && e.permission?.includes(r.f.CALENDAR) || e.source === a.Y.ZOOM && e.permission?.includes(r.f.MEETING)), [e])
 }])
}, 186955, e => {
 "use strict";
 var t = e.i(215435),
  r = e.i(899824),
  i = e.i(965296);
 e.s(["S", 0, function(e, t) {
  if ("" === e) return !1;
  let r = new Date,
   a = new Date(e);
  return (r.getTime() - a.getTime()) / i.A > t
 }, "a", 0, function(e, t, r) {
  return t ? t.flatMap(t => e.filter(e => r(e) === t)) : e
 }, "y", 0, function(e, i, a) {
  (0, r.z)((0, t.aR)({
   StepName: e,
   StepNumber: i,
   EmailDomainType: a
  }))
 }])
}, 313911, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(832531),
  i = e.i(146524),
  a = e.i(965296);
 e.s(["f", 0, function({
  workspaceId: e,
  additionalOptions: n
 }) {
  let o = function({
    workspaceId: e,
    additionalOptions: i
   }) {
    return (0, r.f)({
     queryKey: ["admin-control-settings", e],
     queryFn: async () => (await (0, t.Ik)({
      path: {
       workspace_id: e
      },
      throwOnError: !0
     })).data,
     staleTime: a.H,
     ...i
    })
   }({
    workspaceId: e,
    additionalOptions: n
   }),
   s = (0, i.useMemo)(() => {
    let e = {};
    return o.data?.admin_controls.forEach(t => {
     e[t.name] = t
    }), e
   }, [o.data]),
   u = (0, i.useMemo)(() => {
    let e = {};
    return o.data?.admin_controls.forEach(t => {
     let r = e[t.display_category] ?? [];
     r.push(t), e[t.display_category] = r
    }), e
   }, [o.data]);
  return {
   ...o,
   settingByName: s,
   settingsByCategory: u
  }
 }])
}, 227520, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(957674),
  i = e.i(491482),
  a = e.i(832531),
  n = e.i(376217),
  o = e.i(108186),
  s = e.i(146524),
  u = e.i(469171),
  l = e.i(186955),
  c = e.i(565729),
  d = e.i(272390),
  f = e.i(450232),
  p = e.i(276508),
  y = e.i(808211);
 let _ = (0, o.N)("overlays.reverse-trial-welcome.seen-start-at", null, void 0, {
   getOnInit: !0
  }),
  m = !1,
  h = ["grant_reverse_trial_after_cc_trial_exit"];
 e.s(["s", 0, _, "J", 0, function() {
  let e = (0, n.d)(),
   {
    data: o
   } = (0, a.f)((0, c.f)()),
   {
    user: p
   } = (0, f.f)(),
   _ = (0, u.f)("reverse_trial_after_cc_skip"),
   g = (0, u.J)(),
   v = (0, r.F)({
    mutationKey: h
   }) > 0,
   {
    mutate: w
   } = (0, i.f)({
    mutationKey: h,
    retry: 2,
    mutationFn: async () => {
     await t.OI.post({
      url: "/grant_reverse_trial_after_cc_trial_exit",
      throwOnError: !0
     }), await e.invalidateQueries({
      queryKey: d.R
     })
    }
   }),
   b = !m && !!o && (0, y.c)(o) && !o.reverse_trial?.trial_type && !!p?.date_joined && !(0, l.S)(p.date_joined, 30),
   O = b && _;
  return (0, s.useEffect)(() => {
   O && !m && (m = !0, w())
  }, [O, w]), v || O || b && g
 }, "W", 0, function() {
  let {
   data: e,
   isLoading: t
  } = (0, a.f)((0, c.f)()), r = e?.reverse_trial, i = Number(r?.details?.start_at) || null, n = Number(r?.details?.end_at) || null, o = n ? new Date(1e3 * n) : null, s = r?.trial_type === p.k.NP_PRO_WS_TRIAL, u = !!o && Date.now() - o.getTime() < 2592e6;
  return {
   isLoading: t,
   isActive: s && !!r?.active,
   isEndedUnacknowledged: s && !!r?.downgrade_popup_due && u,
   startAt: i,
   endAt: o,
   trialDays: i && n ? Math.round((n - i) * 1e3 / 864e5) : null,
   daysLeft: r?.details?.days_till_end ?? null
  }
 }])
}, 443876, e => {
 "use strict";
 var t = e.i(215435),
  r = e.i(899824);
 e.s(["f", 0, {
  validation: ({
   inviteData: e,
   error: i
  }) => {
   (0, r.z)((0, t.R6)({
    IsSuccess: e?.valid === !0,
    Status: function(e) {
     if (e && !1 !== e.valid) return e.join_status
    }(e),
    ErrorCode: i?.code,
    ErrorMessage: i?.message
   }))
  },
  impression: () => {
   (0, r.z)((0, t.Fz)({
    Screen: "home",
    PromptType: t.hr.workspaceInviteLinkDialog
   }))
  },
  confirm: () => {
   (0, r.z)((0, t.VY)({
    Screen: "home",
    UIElementID: t.vw.workspaceInviteLinkDialogJoin,
    UIInteractionType: t.iJ.primaryActivate
   }))
  },
  skip: () => {
   (0, r.z)((0, t.VY)({
    Screen: "home",
    UIElementID: t.vw.workspaceInviteLinkDialogSkip,
    UIInteractionType: t.iJ.primaryActivate
   }))
  },
  twoFactorRedirect: () => {
   (0, r.z)((0, t.VY)({
    Screen: "home",
    UIElementID: t.vw.workspaceInviteLinkDialog2FARedirect,
    UIInteractionType: t.iJ.primaryActivate
   }))
  },
  joinSuccess: ({
   workspaceId: e,
   status: i
  }) => {
   (0, r.z)((0, t.tu)({
    Screen: "home",
    WorkspaceId: e,
    Status: i
   }))
  },
  joinFail: ({
   errorCode: e,
   errorMessage: i
  }) => {
   (0, r.z)((0, t.vl)({
    Screen: "home",
    ErrorCode: e,
    ErrorMessage: i
   }))
  },
  toggleInviteLink: e => {
   (0, r.z)((0, t.kK)({
    UIElementID: t.vw.workspaceInviteLinkToggle,
    IsStateOn: e
   }))
  },
  copyInviteLink: () => {
   (0, r.z)((0, t.VY)({
    UIElementID: t.vw.workspaceInviteLinkCopy,
    UIInteractionType: t.iJ.primaryActivate
   }))
  },
  openLinkSettings: () => {
   (0, r.z)((0, t.VY)({
    UIElementID: t.vw.workspaceInviteLinkSettings,
    UIInteractionType: t.iJ.primaryActivate
   }))
  },
  toggleRequireApproval: e => {
   (0, r.z)((0, t.kK)({
    UIElementID: t.vw.workspaceInviteLinkRequireApprovalToggle,
    IsStateOn: e
   }))
  }
 }])
}, 513704, 72090, 30560, 69248, e => {
 "use strict";
 var t = e.i(899824),
  r = e.i(832531),
  i = e.i(376217),
  a = e.i(606214),
  n = e.i(824504),
  o = e.i(592116),
  s = e.i(146524),
  u = e.i(965296),
  l = e.i(469171),
  c = e.i(909112),
  d = e.i(57993);
 e.i(231143);
 var f = e.i(711286),
  p = e.i(472293),
  y = e.i(491482),
  _ = e.i(534992),
  m = e.i(888009),
  h = e.i(316057),
  g = e.i(491969),
  v = e.i(25278),
  w = e.i(603926);

 function b(e = "Feedback submitted", {
  duration: t,
  showCloseIcon: r = !0
 } = {}) {
  (0, h.a)((0, m.jsx)(g.r, {
   icon: (0, m.jsx)(v.f, {
    size: 24
   }),
   description: e,
   altText: "feedback submitted",
   showCloseIcon: r
  }), void 0 !== t ? {
   duration: t
  } : void 0)
 }

 function O(e, t = "Error submitting feedback", {
  duration: r,
  showCloseIcon: i = !0
 } = {}) {
  (0, h.a)((0, m.jsx)(g.r, {
   icon: (0, m.jsx)(w.f, {
    size: 24
   }),
   description: e ?? t,
   altText: "feedback error",
   showCloseIcon: i
  }), void 0 !== r ? {
   duration: r
  } : void 0)
 }
 e.s(["J", 0, O, "b", 0, b], 72090);
 let k = ["getFeedback"];

 function E(e = {}) {
  let {
   speech_otid: t,
   display_type: r,
   display_ids: i,
   staleTime: a = u.d,
   ...n
  } = e;
  return {
   ...n,
   queryKey: [...k, t ?? "", ...r ? [r, ...i ?? []] : []],
   queryFn: async () => (await p.RQ({
    query: {
     ...t ? {
      speech_otid: t
     } : {},
     ...r ? {
      display_type: r
     } : {},
     ...i ? {
      display_ids: i
     } : {}
    },
    throwOnError: !0
   })).data,
   staleTime: a
  }
 }

 function I({
  showErrorToast: e = !0
 } = {}) {
  let t = (0, i.d)();
  return (0, y.f)({
   mutationFn: e => {
    let {
     display_id: t,
     display_type: r,
     feedback_value: i,
     feedback_type: a,
     speech_otid: n,
     feedback_text: o,
     contribute: s,
     feedback_permission_type: u
    } = e;
    return p.FA({
     body: {
      display_id: t,
      display_type: r,
      feedback_value: i,
      feedback_type: a,
      feedback_text: o,
      ...n ? {
       speech_otid: n
      } : {},
      ...void 0 !== s ? {
       contribute: s
      } : {},
      ...void 0 !== u ? {
       feedback_permission_type: u
      } : {}
     },
     throwOnError: !0
    })
   },
   onMutate: e => {
    let {
     display_id: r,
     feedback_value: i,
     speech_otid: a
    } = e || {};
    t.setQueriesData({
     queryKey: E({
      speech_otid: a
     }).queryKey
    }, e => e?.data ? {
     ...e,
     data: e.data.map(e => e.display_id === r ? {
      ...e,
      feedback_value: i
     } : e)
    } : e)
   },
   onSuccess: (e, r) => {
    if (!r) return;
    let {
     contribute: i,
     feedback_permission_type: a
    } = r;
    void 0 !== i && "user" === a && ((0, _.V)(t, e => (e?.user?.agenda_settings && (e.user.agenda_settings.feedback_training_user_permission = i ? "share" : "no_share"), e)), t.invalidateQueries({
     queryKey: (0, _.G)().queryKey
    }))
   },
   onSettled: (e, r, i) => {
    if (!i) return;
    let {
     speech_otid: a,
     contribute: n
    } = i;
    t.invalidateQueries({
     queryKey: E({
      speech_otid: a
     }).queryKey
    }), void 0 !== n && a && t.invalidateQueries({
     queryKey: (0, c.g)(a).queryKey
    })
   },
   onError: t => {
    e && O(t.message)
   }
  })
 }
 e.s(["f", 0, E], 30560), e.s(["f", 0, I], 69248);
 let A = (0, a.g)(void 0),
  T = (0, a.g)(void 0);

 function D({
  feedbackItems: e,
  displayID: t,
  feedbackValue: r,
  displayType: i
 }) {
  if ("unified_canvas" !== i) return e?.find(e => e.display_id === t && e.feedback_value === r)
 }
 e.s(["s", 0, T, "t", 0, A, "m", 0, function(e) {
  let {
   displayID: a,
   speech_otid: p,
   displayType: y,
   displayName: _,
   getFeedbackContext: m
  } = e, h = (0, o.r)("transcript-header.ai_feedback"), g = (0, l.g)("ai_feedback", "treatment"), v = (0, l.g)("asr_training_checkbox_disabled", "enabled"), {
   showModal: w
  } = (0, f.i)("AIFeedbackModal"), O = (0, n.F)(A), [k, S] = (0, n.q)(T), N = (0, i.d)(), {
   mutate: C
  } = I(), {
   data: x
  } = (0, r.f)(E({
   ...p ? {
    speech_otid: p
   } : {
    display_type: "single_action_item"
   },
   staleTime: 30 * u.d
  })), {
   data: L
  } = (0, r.f)((0, d.h)()), {
   data: K
  } = (0, r.f)((0, c.g)(p ?? ""));
  async function P() {
   if (!a) return;
   let e = D({
     feedbackItems: x?.data,
     displayID: a,
     feedbackValue: 1,
     displayType: y
    }),
    r = e?.feedback_value === 1 ? null : 1,
    i = e?.feedback_value !== 1,
    n = m?.();
   (0, t.z)("General_ButtonAction", {
    Screen: p ? "conversationPage" : "rightSidebar",
    UIElementID: "feedbackHelpful",
    DisplayID: a,
    DisplayType: y
   }), C({
    display_type: y,
    display_id: a,
    feedback_value: r,
    feedback_type: "binary",
    ...n && null !== r ? {
     feedback_text: JSON.stringify(n)
    } : {},
    ...p ? {
     speech_otid: p
    } : {}
   }), i ? (O({
    displayID: a,
    displayType: y,
    feedbackValue: 1,
    displayName: _,
    feedbackContext: n
   }), w()) : null !== r && b(h("feedback_submitted"))
  }
  async function R() {
   if (!a) return;
   let e = D({
     feedbackItems: x?.data,
     displayID: a,
     feedbackValue: 0,
     displayType: y
    }),
    r = e?.feedback_value === 0 ? null : 0,
    i = e?.feedback_value !== 0,
    n = m?.();
   (0, t.z)("General_ButtonAction", {
    Screen: p ? "conversationPage" : "rightSidebar",
    UIElementID: "feedbackNotHelpful",
    DisplayID: a,
    DisplayType: y
   }), C({
    display_type: y,
    display_id: a,
    feedback_value: r,
    feedback_type: "binary",
    ...n && null !== r ? {
     feedback_text: JSON.stringify(n)
    } : {},
    ...p ? {
     speech_otid: p
    } : {}
   }), i ? (O({
    displayID: a,
    displayType: y,
    feedbackValue: 0,
    displayName: _,
    feedbackContext: n
   }), w()) : null !== r && b(h("feedback_submitted"))
  }(0, s.useEffect)(() => {
   k !== p && (S(p), p && N.invalidateQueries({
    queryKey: E({
     speech_otid: p
    }).queryKey
   }))
  }, [p, k, N, S]);
  let q = (0, s.useMemo)(() => K?.can_edit && K?.feedback_allowed && !!a, [g, v, L, p, K?.can_edit, a]);
  return {
   handleThumbsUpClick: P,
   handleThumbsDownClick: R,
   thumbsUpSelected: D({
    feedbackItems: x?.data,
    displayID: a,
    feedbackValue: 1,
    displayType: y
   }),
   thumbsDownSelected: D({
    feedbackItems: x?.data,
    displayID: a,
    feedbackValue: 0,
    displayType: y
   }),
   displayID: a,
   showAIFeedback: q
  }
 }], 513704)
}, 908648, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(181564),
  i = e.i(592116),
  a = e.i(146524),
  n = e.i(469171);
 e.s(["f", 0, function(e) {
  let {
   permissionConfig: o,
   permissionCheckboxChecked: s,
   setPermissionCheckboxCheckedAction: u,
   resetTrigger: l
  } = e, c = (0, i.r)("conversation.transcript.feedback"), d = (0, n.g)("ai_feedback_permissions", "treatment"), f = (0, a.useMemo)(() => "user" === o.type ? {
   checkboxText: (0, t.jsx)("span", {
    children: c("permission_checkbox_user")
   }),
   disclaimerText: (0, t.jsx)("span", {
    children: c.rich("permission_disclaimer_user", {
     link: e => (0, t.jsx)("a", {
      href: "https://otter.ai/privacy-policy",
      target: "_blank",
      rel: "noopener noreferrer",
      className: "underline",
      children: e
     })
    })
   })
  } : {
   checkboxText: (0, t.jsx)("span", {
    children: c("permission_checkbox_conversation")
   }),
   disclaimerText: (0, t.jsx)("span", {
    children: c.rich("permission_disclaimer_conversation", {
     link: e => (0, t.jsx)("a", {
      href: "https://otter.ai/privacy-policy",
      target: "_blank",
      rel: "noopener noreferrer",
      className: "underline",
      children: e
     })
    })
   })
  }, [o.type, c]);
  return ((0, a.useEffect)(() => {
   u(o.checkboxValue ?? !1)
  }, [o.checkboxValue, l, u]), o.showCheckbox && d) ? (0, t.jsxs)("div", {
   className: "flex flex-col gap-2",
   children: [(0, t.jsxs)("div", {
    className: "flex gap-2",
    children: [(0, t.jsx)(r.r, {
     checked: s,
     onCheckedChange: () => {
      u(!s)
     }
    }), (0, t.jsx)("p", {
     className: "text-default text-sm",
     children: f.checkboxText
    })]
   }), (0, t.jsx)("p", {
    className: "text-subtle text-sm",
    children: f.disclaimerText
   })]
  }) : null
 }])
}, 24976, 469235, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(316057),
  i = e.i(491969),
  a = e.i(832531),
  n = e.i(437086),
  o = e.i(562208),
  s = e.i(472293),
  u = e.i(965296);

 function l(e, t = {}) {
  return {
   ...t,
   queryKey: ["sample-speech", e],
   queryFn: async () => (await (0, s.fa)({
    query: {
     sample_speech_type: e
    },
    throwOnError: !0
   })).data.otid,
   staleTime: 30 * u.I
  }
 }
 e.s(["f", 0, l], 469235), e.s(["f", 0, function() {
  let e = (0, n.useRouter)(),
   {
    data: s
   } = (0, a.f)(l("default"));
  return {
   startTutorial: async a => {
    switch (a) {
     case "sample_speech":
     case "playback_v2":
      s ? e.push(`/${o.H.CONVERSATION_PAGE}/${s}?view=transcript&tab=chat&overlay=${a}`) : (0, r.a)((0, t.jsx)(i.F, {
       description: "Tutorial not available"
      }));
      break;
     case "connect_your_calendar_v2":
     case "recording_paste_url":
     case "enable_notetaker":
     case "import":
     case "channels_v2":
      e.push(`/${o.H.HOME}?overlay=${a}`);
      break;
     case "recording_v2":
      e.push(`${o.H.NEW_ADHOC_RECORDING}?type=global&overlay=${a}`);
      break;
     case "sales_self_serve_crm":
      e.push(`${o.H.SETTINGS_INTEGRATIONS}?overlay=${a}`);
      break;
     case "meeting_types_template_list":
      e.push(`${o.H.TEAM_TEMPLATES}?overlay=${a}`);
      break;
     default:
      console.log("startTutorial", a)
    }
   }
  }
 }], 24976)
}, 378215, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(215435),
  i = e.i(408491),
  a = e.i(810770),
  n = e.i(899824),
  o = e.i(536142),
  s = e.i(148274),
  u = e.i(420289),
  l = e.i(778733),
  c = e.i(650227),
  d = e.i(894930),
  f = e.i(953470);
 let p = (0, i.$)("desktop-promo.download-click"),
  y = "desktop_promotion_left_nav_signin";

 function _() {
  t.N1({
   body: {
    action: "download_click"
   },
   throwOnError: !0
  }).then(() => (0, c.f)().invalidateQueries({
   queryKey: u.d
  }), e => p.error({
   eventName: "DesktopPromo_DownloadClickFailed",
   error: e
  }))
 }

 function m() {
  let e = (0, d.N)();
  if (e !== o.r.MAC_OS && e !== o.r.WINDOWS) return null;
  let t = (0, c.f)().getQueryData(s.a.queryKey),
   r = t?.get(y)?.group;
  return ((0, a.h)({
   key: y,
   cohort: r
  }), r && s.j.includes(r)) ? (0, f.h)(e => `${e.location.origin}${o.Z}`, null) : null
 }
 e.s(["c", 0, y, "D", 0, function(e, t = {}) {
  (0, l.O)(l.H.DESKTOP_PROMO_LEFT_NAV_SEEN, !0, !0), _();
  let i = e => {
   let r = t.skipDownloadPage ? null : m();
   (0, f.L)(t => {
    r ? t.open(r, "_blank") : t.location.href = e
   })
  };
  if ((0, d.N)() === o.r.WINDOWS) return void((0, n.z)((0, r.VY)({
   Screen: e,
   UIInteractionType: "primaryActivate",
   SourceType: t.sourceType,
   UIElementID: "downloadDesktopWindows"
  })), i(t.windows ?? o.A));
  if ((0, d.N)() !== o.r.MAC_OS) {
   (0, n.z)((0, r.VY)({
    Screen: e,
    UIInteractionType: "primaryActivate",
    SourceType: t.sourceType,
    UIElementID: "downloadDesktopUnsupportedPlatform"
   })), window.open(o.A, "_blank");
   return
  }(0, n.z)((0, r.VY)({
   Screen: e,
   UIInteractionType: "primaryActivate",
   SourceType: t.sourceType,
   UIElementID: "downloadDesktopApp"
  })), i(t.mac ?? o.A)
 }, "Y", 0, m, "X", 0, _])
}, 502556, e => {
 "use strict";
 var t = e.i(965296),
  r = e.i(472293),
  i = e.i(803176),
  a = e.i(377109),
  n = e.i(536142),
  o = e.i(184587),
  s = e.i(395934);
 let u = async ({
  coupon_code: e,
  token: t
 }) => {
  let u = "AS2-HMAC-SHA256",
   l = n.Y,
   c = (0, i.f)(new Date),
   d = await (0, o.getClientEnv)(),
   f = await (0, s.n)(a.stringify({
    appid: l,
    ts: c,
    algorithm: u
   }), d.CREATE_USER_SIGNIN_SECRET ?? "");
  return (await (0, r.xs)({
   throwOnError: !0,
   body: {
    coupon_code: e,
    algorithm: u,
    appid: l,
    signature: f,
    ts: c,
    ...t && {
     token: t
    }
   }
  })).data.coupon
 }, l = 15 * t.I;
 e.s(["f", 0, function(e, t = {}) {
  return {
   ...t,
   staleTime: l,
   queryKey: ["couponInfo", e],
   queryFn: () => {
    if (!e) throw Error("Coupon code is required");
    return u({
     coupon_code: e
    })
   }
  }
 }], 502556)
}, 455756, e => {
 "use strict";
 var t = e.i(965296);
 let r = ["favorites"],
  i = 5 * t.I;

 function a(e, t) {
  if (!e) return [];
  let r = [];
  for (let i of Object.values(e)) {
   let e = i[t];
   e && r.push(...e)
  }
  return r
 }
 e.s(["y", 0, function(e) {
  return a(e, "participant_organizations")
 }, "Y", 0, function(e) {
  return a(e, "participant_persons")
 }, "Z", 0, function(e = {}) {
  return {
   ...e,
   staleTime: i,
   queryKey: r,
   queryFn: async () => {
    let e = await fetch("/forward/api/v1/attribute_search/speech/attribute_values/favorites", {
     method: "GET",
     credentials: "include"
    });
    if (!e.ok) throw Error("Failed to fetch favorites list");
    return e.json()
   }
  }
 }, "p", 0, r])
}, 420289, e => {
 "use strict";
 var t = e.i(472293);
 let r = ["hasSeenDesktopPromoLeftNav"];
 e.s(["f", 0, function(e = {}) {
  return {
   ...e,
   queryKey: r,
   queryFn: async () => (await t.Pe({
    throwOnError: !0
   })).data
  }
 }, "d", 0, r])
}, 585957, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(491482);
 e.s(["f", 0, ({
  onSuccess: e,
  onError: i
 }) => (0, r.f)({
  mutationFn: async ({
   workspace_id: e,
   setting_name: r,
   setting_value_bool: i,
   setting_value_char: a,
   override_members_change: n
  }) => {
   let o = {
    workspace_id: e,
    setting_name: r,
    ...void 0 !== i && {
     setting_value_bool: i
    },
    ...void 0 !== a && {
     setting_value_char: a
    },
    ...void 0 !== n && {
     override_members_change: n
    }
   };
   return (await t.kd({
    body: o,
    throwOnError: !0
   })).data
  },
  onSuccess: e,
  onError: i
 })])
}, 115667, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(965296);
 let i = ["post-purchase-activation-tutorial-eligibility"];
 e.s(["f", 0, function(e = {}) {
  return {
   ...e,
   queryKey: i,
   queryFn: async () => (await (0, t.Du)({
    throwOnError: !0
   })).data,
   staleTime: 10 * r.I
  }
 }])
}, 288047, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(672522);
 e.s(["f", 0, function(e = {}, i = {}) {
  let a = {
   otid: e.otid,
   manageable: e.manageable ?? !1,
   userId: e.userId
  };
  return {
   ...i,
   queryKey: ["speakers", a],
   enabled: !1 !== (0, r.f)() && i.enabled,
   queryFn: async () => (await t.ZA({
    throwOnError: !0,
    query: {
     ...a.otid ? {
      otid: a.otid
     } : {},
     ...a.manageable ? {
      manageable: !0
     } : {},
     ...a.userId ? {
      user_id: a.userId
     } : {}
    }
   })).data
  }
 }])
}, 231546, e => {
 "use strict";
 var t = e.i(410086);
 e.s(["f", 0, function() {
  let {
   data: e
  } = (0, t.f)();
  return !!e?.allow_otter_chat
 }])
}, 688822, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(590994),
  i = e.i(953470);
 e.s(["f", 0, function({
  viewerRef: e,
  cornerRef: a,
  getBounds: n,
  getDefaultPosition: o,
  position: s,
  setPosition: u
 }) {
  let [l, c] = (0, t.useState)(!1), d = (0, t.useRef)(s), f = (0, t.useRef)(null), p = (0, t.useRef)(null), y = (0, t.useRef)(null), _ = (0, t.useRef)(() => {}), m = (0, t.useRef)(n);
  (0, t.useLayoutEffect)(() => {
   f.current || (d.current = s)
  }, [s]), (0, t.useLayoutEffect)(() => {
   m.current = n
  }, [n]);
  let h = (0, t.useCallback)(e => {
    let t = f.current,
     i = p.current;
    if (!t || null === i || e.pointerId !== i) return;
    if (0 === e.buttons) return void _.current();
    let a = e.clientX - t.startPointer.x,
     o = e.clientY - t.startPointer.y;
    if (!t.hasStarted) {
     if (10 > Math.hypot(a, o)) return;
     t.hasStarted = !0, c(!0)
    }
    e.preventDefault();
    let s = n();
    u((0, r.l)({
     x: t.startPosition.x + a,
     y: t.startPosition.y + o
    }, s))
   }, [n, u]),
   g = (0, t.useCallback)(() => {
    let e = y.current;
    e && ((0, i.L)(t => {
     t.removeEventListener("pointermove", e.move), t.removeEventListener("pointerup", e.end), t.removeEventListener("pointercancel", e.end), t.removeEventListener("blur", e.blur)
    }), y.current = null)
   }, []),
   v = (0, t.useCallback)(t => {
    let r = e.current;
    if (r && null !== t) try {
     r.hasPointerCapture(t) && r.releasePointerCapture(t)
    } catch {}
   }, [e]),
   w = (0, t.useCallback)(e => {
    if (void 0 !== e && (null === p.current || e !== p.current)) return;
    let t = f.current,
     i = p.current;
    t?.hasStarted && (u(e => {
     let i = n(),
      o = e ?? t.startPosition,
      s = (0, r.X)(o, i);
     return (0, r.s)(i) && (a.current = (0, r.v)(s, i)), s
    }), c(!1)), f.current = null, p.current = null, g(), v(i)
   }, [g, a, n, v, u]);
  (0, t.useLayoutEffect)(() => {
   _.current = w
  }, [w]);
  let b = (0, t.useCallback)(e => {
   w(e.pointerId)
  }, [w]);
  return (0, t.useEffect)(() => () => {
   let e = f.current;
   if (e?.hasStarted && d.current) {
    let e = m.current();
    (0, r.s)(e) && (a.current = (0, r.v)(d.current, e))
   }
   let t = p.current;
   g(), f.current = null, p.current = null, v(t)
  }, [g, a, v]), {
   isDragging: l,
   onPointerDown: (0, t.useCallback)(t => {
    if (null !== p.current && "touch" === t.pointerType || 0 !== t.button) return;
    let r = t.target.closest('[data-pip-control="true"],button,[role="button"],[role="switch"],input,select,textarea,a[href]');
    if (r && r !== e.current) return;
    null !== p.current && _.current();
    let a = d.current ?? o();
    f.current = {
     startPointer: {
      x: t.clientX,
      y: t.clientY
     },
     startPosition: a,
     hasStarted: !1
    }, p.current = t.pointerId;
    try {
     t.currentTarget.setPointerCapture(t.pointerId)
    } catch {}
    let n = e => _.current(e.pointerId),
     s = () => _.current();
    y.current = {
     move: h,
     end: n,
     blur: s
    }, (0, i.L)(e => {
     e.addEventListener("pointermove", h, {
      passive: !1
     }), e.addEventListener("pointerup", n), e.addEventListener("pointercancel", n), e.addEventListener("blur", s)
    })
   }, [o, h]),
   handleLostPointerCapture: b
  }
 }])
}, 998028, 433758, e => {
 "use strict";
 var t = e.i(832531),
  r = e.i(376217),
  i = e.i(146524),
  a = e.i(337989),
  n = e.i(592116),
  o = e.i(381401);

 function s() {
  let e = (0, n.r)("recording.recording_permission_confirm");
  return (0, i.useCallback)(() => (0, o.f)({
   title: e("title"),
   message: e("message"),
   confirmText: e("confirm_button"),
   "data-testid": "recording-permission-confirm-modal"
  }), [e])
 }
 e.s(["f", 0, s], 433758);
 var u = e.i(538627);
 let l = "recording_blocked",
  c = "recording_need_confirm";
 e.s(["f", 0, function() {
  let {
   workspace: e
  } = (0, u.f)(), n = (0, r.d)(), {
   data: o,
   isLoading: d
  } = (0, t.f)((0, a.f)()), f = e?.settings?.disable_manual_recording, p = o?.workspace?.effective_settings?.disable_manual_recording ?? f, {
   isManualRecordingBlocked: y,
   requiresRecordingConfirmation: _
  } = p ? {
   isManualRecordingBlocked: p === l,
   requiresRecordingConfirmation: p === c
  } : {
   isManualRecordingBlocked: !1,
   requiresRecordingConfirmation: !1
  }, m = s();
  return {
   isManualRecordingBlocked: y,
   requiresRecordingConfirmation: _,
   requestRecordingConfirmation: (0, i.useCallback)(async () => {
    let e = p;
    if (d) try {
     let t = await n.fetchQuery((0, a.f)());
     e = t.workspace?.effective_settings?.disable_manual_recording ?? f
    } catch {}
    return e !== l && (e !== c || m())
   }, [p, f, d, n, m])
  }
 }], 998028)
}, 426331, e => {
 "use strict";
 var t = e.i(706816),
  r = e.i(824504),
  i = e.i(437086),
  a = e.i(146524),
  n = e.i(469171);
 e.i(167058);
 var o = e.i(228127);
 e.s(["f", 0, function() {
  let e = (0, i.useRouter)(),
   {
    isDesktop: s
   } = (0, t.z)(),
   u = (0, r.y)(o.n),
   l = (0, n.f)("purchase_page_in_desktop");
  return (0, a.useCallback)(t => {
   var r;
   l && s && u && (r = t).startsWith("/") && !r.startsWith("//") ? e.push(t) : window.open(t, "_blank")
  }, [l, s, u, e])
 }])
}, 556778, e => {
 "use strict";
 var t = e.i(215435),
  r = e.i(899824);
 e.s(["f", 0, function(e) {
  (0, r.z)((0, t.Wc)({
   Screen: e.screen,
   LogoutReason: e.reason
  }))
 }])
}, 946035, e => {
 "use strict";
 var t = e.i(642112),
  r = e.i(408491),
  i = e.i(593225),
  a = e.i(536142),
  n = e.i(184587);
 let o = (0, r.$)("shared-utils.deeplink"),
  s = async (e, r = a._) => {
   let i;
   if ((0, t.y)() || (0, t.G)() || !(0, t.F)() && !(0, t.t)()) return;
   try {
    i = await (0, n.getClientEnv)()
   } catch (e) {
    o.error({
     eventName: "DesktopDeeplink_ClientEnvFetchFailed",
     error: e
    });
    return
   }
   let s = new URL(e, i.DESKTOP_DEEPLINK_BASE_URL);
   s.searchParams.set("fromDeeplink", "true");
   let u = window,
    l = u.document.createElement("iframe");
   l.style.display = "none", u.document.body.appendChild(l);
   try {
    l.src = s.toString(), u.setTimeout(() => {
     l.parentNode && l.parentNode.removeChild(l)
    }, r)
   } catch (e) {
    o.error({
     eventName: "DesktopDeeplink_SilentDetectionFailed",
     error: e
    }), l.parentNode && l.parentNode.removeChild(l)
   }
  };

 function u(e) {
  return e.startsWith("/") && !e.startsWith("//")
 }
 e.s(["i", 0, s, "M", 0, (e = "/setting/connected_apps", {
  redirectBrowser: t = !1,
  browserReturnUrl: r
 } = {}) => {
  if ("true" !== sessionStorage.getItem(i.z)) return;
  let n = sessionStorage.getItem(i.$);
  sessionStorage.removeItem(i.z), sessionStorage.removeItem(i.$);
  let o = "/setting/connected_apps";
  n && u(n) ? o = n : u(e) && (o = e);
  let l = s(o, a.G);
  if (t) {
   let e = r && u(r) ? r : o;
   l.then(() => {
    setTimeout(() => {
     location.replace(e)
    }, a.G)
   })
  }
 }])
}, 590994, e => {
 "use strict";
 let t = "[data-bounds-occluder]",
  r = "[data-bounds-occluder-top]",
  i = "[data-bounds-occluder-bottom]";
 e.s(["V", 0, "[data-bounds-occluder-bottom-host]", "h", 0, i, "i", 0, t, "N", 0, r, "r", 0, 280, "m", 0, function(e) {
  let a = e.top,
   n = e.top + e.height,
   o = e.left,
   s = e.left + e.width;
  for (let e of document.querySelectorAll(t)) {
   let t = e.getBoundingClientRect();
   !(t.width <= 0) && !(t.height <= 0) && t.bottom > a && t.top < n && (t.left <= o && t.right > o && (o = Math.min(t.right, s)), t.right >= s && t.left < s && (s = Math.max(o, t.left)))
  }
  for (let e of document.querySelectorAll(r)) {
   let t = e.getBoundingClientRect();
   !(t.width <= 0) && !(t.height <= 0) && t.right > o && t.left < s && t.bottom > a && (a = Math.min(t.bottom, n))
  }
  for (let e of document.querySelectorAll(i)) {
   let t = e.getBoundingClientRect();
   !(t.width <= 0) && !(t.height <= 0) && t.right > o && t.left < s && t.bottom > a && t.top < n && (n = Math.max(a, Math.min(n, t.top)))
  }
  return {
   left: o,
   top: a,
   width: Math.max(0, s - o),
   height: Math.max(0, n - a)
  }
 }, "l", 0, function(e, t) {
  return {
   x: Math.max(t.minX, Math.min(t.maxX, e.x)),
   y: Math.max(t.minY, Math.min(t.maxY, e.y))
  }
 }, "c", 0, function(e, t, r, i) {
  let a = i ?? {
    left: 0,
    top: 0,
    width: e,
    height: t
   },
   n = a.left + 12,
   o = a.top + (i ? 12 : 72),
   s = Math.max(n, a.left + a.width - 280 - 12),
   u = Math.max(o, a.top + a.height - 158 - (i ? 12 : r ? 102 : 12));
  return {
   minX: n,
   maxX: s,
   minY: o,
   maxY: u
  }
 }, "s", 0, function(e) {
  return e.maxX > e.minX && e.maxY > e.minY
 }, "v", 0, function(e, t) {
  let r = Math.abs(e.x - t.minX) <= Math.abs(e.x - t.maxX);
  return Math.abs(e.y - t.minY) <= Math.abs(e.y - t.maxY) ? r ? "TL" : "TR" : r ? "BL" : "BR"
 }, "t", 0, function(e, t) {
  return {
   x: "TL" === e || "BL" === e ? t.minX : t.maxX,
   y: "TL" === e || "TR" === e ? t.minY : t.maxY
  }
 }, "X", 0, function(e, t) {
  return [{
   x: t.minX,
   y: t.minY
  }, {
   x: t.maxX,
   y: t.minY
  }, {
   x: t.minX,
   y: t.maxY
  }, {
   x: t.maxX,
   y: t.maxY
  }].reduce((t, r) => Math.hypot(r.x - e.x, r.y - e.y) < Math.hypot(t.x - e.x, t.y - e.y) ? r : t)
 }])
}]);

//# sourceMappingURL=3e60u73upw6or.js.map