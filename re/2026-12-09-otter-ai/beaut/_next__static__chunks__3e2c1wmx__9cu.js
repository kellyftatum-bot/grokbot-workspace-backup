(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 10157, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(742598),
  n = e.i(179086),
  a = e.i(484278),
  i = e.i(119836),
  l = e.i(428118),
  s = e.i(888009),
  o = "Toggle",
  u = t.forwardRef((e, t) => {
   let {
    pressed: r,
    defaultPressed: a,
    onPressedChange: u,
    ...c
   } = e, [d, f] = (0, l.f)({
    prop: r,
    onChange: u,
    defaultProp: a ?? !1,
    caller: o
   });
   return (0, s.jsx)(n.V.button, {
    type: "button",
    "aria-pressed": d,
    "data-state": d ? "on" : "off",
    "data-disabled": e.disabled ? "" : void 0,
    ...c,
    ref: t,
    onClick: (0, i.f)(e.onClick, () => {
     e.disabled || f(!d)
    })
   })
  });
 u.displayName = o;
 var c = e.i(80441),
  d = "ToggleGroup",
  [f, m] = (0, r.c)(d, [a.B]),
  p = (0, a.B)(),
  g = t.default.forwardRef((e, t) => {
   let {
    type: r,
    ...n
   } = e;
   if ("single" === r) return (0, s.jsx)(v, {
    ...n,
    ref: t
   });
   if ("multiple" === r) return (0, s.jsx)(x, {
    ...n,
    ref: t
   });
   throw Error(`Missing prop \`type\` expected on \`${d}\``)
  });
 g.displayName = d;
 var [h, y] = f(d), v = t.default.forwardRef((e, r) => {
  let {
   value: n,
   defaultValue: a,
   onValueChange: i = () => {},
   ...o
  } = e, [u, c] = (0, l.f)({
   prop: n,
   defaultProp: a ?? "",
   onChange: i,
   caller: d
  });
  return (0, s.jsx)(h, {
   scope: e.__scopeToggleGroup,
   type: "single",
   value: t.default.useMemo(() => u ? [u] : [], [u]),
   onItemActivate: c,
   onItemDeactivate: t.default.useCallback(() => c(""), [c]),
   children: (0, s.jsx)(w, {
    ...o,
    ref: r
   })
  })
 }), x = t.default.forwardRef((e, r) => {
  let {
   value: n,
   defaultValue: a,
   onValueChange: i = () => {},
   ...o
  } = e, [u, c] = (0, l.f)({
   prop: n,
   defaultProp: a ?? [],
   onChange: i,
   caller: d
  }), f = t.default.useCallback(e => c((t = []) => [...t, e]), [c]), m = t.default.useCallback(e => c((t = []) => t.filter(t => t !== e)), [c]);
  return (0, s.jsx)(h, {
   scope: e.__scopeToggleGroup,
   type: "multiple",
   value: u,
   onItemActivate: f,
   onItemDeactivate: m,
   children: (0, s.jsx)(w, {
    ...o,
    ref: r
   })
  })
 });
 g.displayName = d;
 var [b, _] = f(d), w = t.default.forwardRef((e, t) => {
  let {
   __scopeToggleGroup: r,
   disabled: i = !1,
   rovingFocus: l = !0,
   orientation: o,
   dir: u,
   loop: d = !0,
   ...f
  } = e, m = p(r), g = (0, c.f)(u), h = {
   role: "group",
   dir: g,
   ...f
  };
  return (0, s.jsx)(b, {
   scope: r,
   rovingFocus: l,
   disabled: i,
   children: l ? (0, s.jsx)(a.F, {
    asChild: !0,
    ...m,
    orientation: o,
    dir: g,
    loop: d,
    children: (0, s.jsx)(n.V.div, {
     ...h,
     ref: t
    })
   }) : (0, s.jsx)(n.V.div, {
    ...h,
    ref: t
   })
  })
 }), j = "ToggleGroupItem", T = t.default.forwardRef((e, r) => {
  let n = y(j, e.__scopeToggleGroup),
   i = _(j, e.__scopeToggleGroup),
   l = p(e.__scopeToggleGroup),
   o = n.value.includes(e.value),
   u = i.disabled || e.disabled,
   c = {
    ...e,
    pressed: o,
    disabled: u
   },
   d = t.default.useRef(null);
  return i.rovingFocus ? (0, s.jsx)(a.M, {
   asChild: !0,
   ...l,
   focusable: !u,
   active: o,
   ref: d,
   children: (0, s.jsx)(k, {
    ...c,
    ref: r
   })
  }) : (0, s.jsx)(k, {
   ...c,
   ref: r
  })
 });
 T.displayName = j;
 var k = t.default.forwardRef((e, t) => {
  let {
   __scopeToggleGroup: r,
   value: n,
   ...a
  } = e, i = y(j, r), l = {
   role: "radio",
   "aria-checked": e.pressed,
   "aria-pressed": void 0
  }, o = "single" === i.type ? l : void 0;
  return (0, s.jsx)(u, {
   ...o,
   ...a,
   ref: t,
   onPressedChange: e => {
    e ? i.onItemActivate(n) : i.onItemDeactivate(n)
   }
  })
 });
 e.s(["M", 0, T, "F", 0, g, "U", 0, m], 10157)
}, 751964, e => {
 "use strict";
 let t = (() => {
   if ("u" < typeof self) return !1;
   if ("top" in self && self !== top) try {
    top.window.document._ = 0
   } catch (e) {
    return !1
   }
   return "showOpenFilePicker" in self
  })(),
  r = t ? Promise.resolve().then(function() {
   return s
  }) : Promise.resolve().then(function() {
   return f
  });
 async function n(...e) {
  return (await r).default(...e)
 }
 t ? Promise.resolve().then(function() {
  return c
 }) : Promise.resolve().then(function() {
  return m
 });
 let a = t ? Promise.resolve().then(function() {
  return d
 }) : Promise.resolve().then(function() {
  return p
 });
 async function i(...e) {
  return (await a).default(...e)
 }
 let l = async e => {
  let t = await e.getFile();
  return t.handle = e, t
 };
 var s = {
  __proto__: null,
  default: async (e = [{}]) => {
   Array.isArray(e) || (e = [e]);
   let t = [];
   e.forEach((e, r) => {
    t[r] = {
     description: e.description || "Files",
     accept: {}
    }, e.mimeTypes ? e.mimeTypes.map(n => {
     t[r].accept[n] = e.extensions || []
    }) : t[r].accept["*/*"] = e.extensions || []
   });
   let r = await window.showOpenFilePicker({
     id: e[0].id,
     startIn: e[0].startIn,
     types: t,
     multiple: e[0].multiple || !1,
     excludeAcceptAllOption: e[0].excludeAcceptAllOption || !1
    }),
    n = await Promise.all(r.map(l));
   return e[0].multiple ? n : n[0]
  }
 };

 function o(e) {
  function t(e) {
   if (Object(e) !== e) return Promise.reject(TypeError(e + " is not an object."));
   var t = e.done;
   return Promise.resolve(e.value).then(function(e) {
    return {
     value: e,
     done: t
    }
   })
  }
  return (o = function(e) {
   this.s = e, this.n = e.next
  }).prototype = {
   s: null,
   n: null,
   next: function() {
    return t(this.n.apply(this.s, arguments))
   },
   return: function(e) {
    var r = this.s.return;
    return void 0 === r ? Promise.resolve({
     value: e,
     done: !0
    }) : t(r.apply(this.s, arguments))
   },
   throw: function(e) {
    var r = this.s.return;
    return void 0 === r ? Promise.reject(e) : t(r.apply(this.s, arguments))
   }
  }, new o(e)
 }
 let u = async (e, t, r = e.name, n) => {
  let a = [],
   i = [];
  var l, s = !1,
   c = !1;
  try {
   for (var d, f = function(e) {
     var t, r, n, a = 2;
     for ("u" > typeof Symbol && (r = Symbol.asyncIterator, n = Symbol.iterator); a--;) {
      if (r && null != (t = e[r])) return t.call(e);
      if (n && null != (t = e[n])) return new o(t.call(e));
      r = "@@asyncIterator", n = "@@iterator"
     }
     throw TypeError("Object is not async iterable")
    }(e.values()); s = !(d = await f.next()).done; s = !1) {
    let l = d.value,
     s = `${r}/${l.name}`;
    "file" === l.kind ? i.push(l.getFile().then(t => (t.directoryHandle = e, t.handle = l, Object.defineProperty(t, "webkitRelativePath", {
     configurable: !0,
     enumerable: !0,
     get: () => s
    })))) : "directory" !== l.kind || !t || n && n(l) || a.push(u(l, t, s, n))
   }
  } catch (e) {
   c = !0, l = e
  } finally {
   try {
    s && null != f.return && await f.return()
   } finally {
    if (c) throw l
   }
  }
  return [...(await Promise.all(a)).flat(), ...await Promise.all(i)]
 };
 var c = {
   __proto__: null,
   default: async (e = {}) => {
    e.recursive = e.recursive || !1, e.mode = e.mode || "read";
    let t = await window.showDirectoryPicker({
     id: e.id,
     startIn: e.startIn,
     mode: e.mode
    });
    return (await (await t.values()).next()).done ? [t] : u(t, e.recursive, void 0, e.skipDirectory)
   }
  },
  d = {
   __proto__: null,
   default: async (e, t = [{}], r = null, n = !1, a = null) => {
    Array.isArray(t) || (t = [t]), t[0].fileName = t[0].fileName || "Untitled";
    let i = [],
     l = null;
    if (e instanceof Blob && e.type ? l = e.type : e.headers && e.headers.get("content-type") && (l = e.headers.get("content-type")), t.forEach((e, t) => {
      i[t] = {
       description: e.description || "Files",
       accept: {}
      }, e.mimeTypes ? (0 === t && l && e.mimeTypes.push(l), e.mimeTypes.map(r => {
       i[t].accept[r] = e.extensions || []
      })) : l ? i[t].accept[l] = e.extensions || [] : i[t].accept["*/*"] = e.extensions || []
     }), r) try {
     await r.getFile()
    } catch (e) {
     if (r = null, n) throw e
    }
    let s = r || await window.showSaveFilePicker({
     suggestedName: t[0].fileName,
     id: t[0].id,
     startIn: t[0].startIn,
     types: i,
     excludeAcceptAllOption: t[0].excludeAcceptAllOption || !1
    });
    !r && a && a(s);
    let o = await s.createWritable();
    if ("stream" in e) {
     let t = e.stream();
     return await t.pipeTo(o), s
    }
    return "body" in e ? await e.body.pipeTo(o) : (await o.write(await e), await o.close()), s
   }
  },
  f = {
   __proto__: null,
   default: async (e = [{}]) => (Array.isArray(e) || (e = [e]), new Promise((t, r) => {
    let n = document.createElement("input");
    n.type = "file";
    let a = [...e.map(e => e.mimeTypes || []), ...e.map(e => e.extensions || [])].join();
    n.multiple = e[0].multiple || !1, n.accept = a || "", n.style.display = "none", document.body.append(n), n.addEventListener("cancel", () => {
     n.remove(), r(new DOMException("The user aborted a request.", "AbortError"))
    }), n.addEventListener("change", () => {
     n.remove(), t(n.multiple ? Array.from(n.files) : n.files[0])
    }), "showPicker" in HTMLInputElement.prototype ? n.showPicker() : n.click()
   }))
  },
  m = {
   __proto__: null,
   default: async (e = [{}]) => (Array.isArray(e) || (e = [e]), e[0].recursive = e[0].recursive || !1, new Promise((t, r) => {
    let n = document.createElement("input");
    n.type = "file", n.webkitdirectory = !0, n.style.display = "none", document.body.append(n), n.addEventListener("cancel", () => {
     n.remove(), r(new DOMException("The user aborted a request.", "AbortError"))
    }), n.addEventListener("change", () => {
     n.remove();
     let r = Array.from(n.files);
     e[0].recursive ? e[0].recursive && e[0].skipDirectory && (r = r.filter(t => t.webkitRelativePath.split("/").every(t => !e[0].skipDirectory({
      name: t,
      kind: "directory"
     })))) : r = r.filter(e => 2 === e.webkitRelativePath.split("/").length), t(r)
    }), "showPicker" in HTMLInputElement.prototype ? n.showPicker() : n.click()
   }))
  },
  p = {
   __proto__: null,
   default: async (e, t = {}) => {
    Array.isArray(t) && (t = t[0]);
    let r = document.createElement("a"),
     n = e;
    "body" in e && (n = await async function(e, t) {
     let r = e.getReader(),
      n = new Response(new ReadableStream({
       start: e => (async function t() {
        return r.read().then(({
         done: r,
         value: n
        }) => {
         if (!r) return e.enqueue(n), t();
         e.close()
        })
       })()
      })),
      a = await n.blob();
     return r.releaseLock(), new Blob([a], {
      type: t
     })
    }(e.body, e.headers.get("content-type"))), r.download = t.fileName || "Untitled", r.href = URL.createObjectURL(await n);
    let a = () => {
      "function" == typeof i && i()
     },
     i = t.legacySetup && t.legacySetup(a, () => i(), r);
    return r.addEventListener("click", () => {
     setTimeout(() => URL.revokeObjectURL(r.href), 3e4), a()
    }), r.click(), null
   }
  };
 e.s(["T", 0, n, "a", 0, i])
}, 580381, (e, t, r) => {
 "use strict";
 t.exports = function(e, t) {
  t || (t = {}), "function" == typeof t && (t = {
   cmp: t
  });
  var r, n = "boolean" == typeof t.cycles && t.cycles,
   a = t.cmp && (r = t.cmp, function(e) {
    return function(t, n) {
     return r({
      key: t,
      value: e[t]
     }, {
      key: n,
      value: e[n]
     })
    }
   }),
   i = [];
  return function e(t) {
   if (t && t.toJSON && "function" == typeof t.toJSON && (t = t.toJSON()), void 0 !== t) {
    if ("number" == typeof t) return isFinite(t) ? "" + t : "null";
    if ("object" != typeof t) return JSON.stringify(t);
    if (Array.isArray(t)) {
     for (r = 0, l = "["; r < t.length; r++) r && (l += ","), l += e(t[r]) || "null";
     return l + "]"
    }
    if (null === t) return "null";
    if (-1 !== i.indexOf(t)) {
     if (n) return JSON.stringify("__cycle__");
     throw TypeError("Converting circular structure to JSON")
    }
    var r, l, s = i.push(t) - 1,
     o = Object.keys(t).sort(a && a(t));
    for (r = 0, l = ""; r < o.length; r++) {
     var u = o[r],
      c = e(t[u]);
     c && (l && (l += ","), l += JSON.stringify(u) + ":" + c)
    }
    return i.splice(s, 1), "{" + l + "}"
   }
  }(e)
 }
}, 310566, 945988, e => {
 "use strict";
 var t = e.i(580381);

 function r(e) {
  let r = new Map;
  return (...n) => {
   let a = (0, t.default)(n),
    i = r.get(a);
   return i || (i = new e(...n), r.set(a, i)), i
  }
 }
 e.s(["f", 0, r], 945988);
 let n = r(Intl.NumberFormat),
  a = ["years", "months", "weeks", "days", "hours", "minutes", "seconds", "milliseconds"];

 function i(e, t, r = {}) {
  let {
   includeZero: n = !1,
   maximumUnit: a = "years"
  } = r;
  if (e > t) {
   let r = e;
   e = t, t = r
  }
  let l = new Date(t),
   s = 0;
  "years" === a && (s = l.getUTCFullYear() - e.getUTCFullYear(), l.setUTCFullYear(l.getUTCFullYear() - s));
  let o = 0;
  ("years" === a || "months" === a) && (o = l.getUTCMonth() - e.getUTCMonth(), l.setUTCMonth(l.getUTCMonth() - o));
  let u = 0;
  ("years" === a || "months" === a || "weeks" === a) && (u = Math.floor((l.getTime() - e.getTime()) / 6048e5), l.setTime(l.getTime() - 1e3 * u * 604800));
  let c = 0;
  ("years" === a || "months" === a || "weeks" === a || "days" === a) && (c = Math.floor((l.getTime() - e.getTime()) / 864e5), l.setTime(l.getTime() - 1e3 * c * 86400));
  let d = 0;
  ("years" === a || "months" === a || "weeks" === a || "days" === a || "hours" === a) && (d = Math.floor((l.getTime() - e.getTime()) / 36e5), l.setTime(l.getTime() - 1e3 * d * 3600));
  let f = 0;
  ("years" === a || "months" === a || "weeks" === a || "days" === a || "hours" === a || "minutes" === a) && (f = Math.floor((l.getTime() - e.getTime()) / 6e4), l.setTime(l.getTime() - 1e3 * f * 60));
  let m = 0;
  ("years" === a || "months" === a || "weeks" === a || "days" === a || "hours" === a || "minutes" === a || "seconds" === a) && (m = Math.floor((l.getTime() - e.getTime()) / 1e3), l.setTime(l.getTime() - 1e3 * m * 1));
  let p = l.getTime() - e.getTime();
  if (n) return {
   years: s,
   months: o,
   weeks: u,
   days: c,
   hours: d,
   minutes: f,
   seconds: m,
   milliseconds: p
  };
  let g = {};
  return s && (g.years = s), o && (g.months = o), u && (g.weeks = u), c && (g.days = c), d && (g.hours = d), f && (g.minutes = f), m && (g.seconds = m), p && (g.milliseconds = p), g
 }
 let l = r(Intl.DateTimeFormat),
  s = r(Intl.RelativeTimeFormat);
 e.s(["C", 0, function(e, t = {}) {
  let {
   currentDate: r,
   weekday: n = !1
  } = t, a = !1, i = !1;
  if (r && e.getFullYear() === r.getFullYear() && (a = !0, i = e.getMonth() === r.getMonth() && e.getDate() === r.getDate()), i) {
   var o;
   return (o = s("en-us", {
    numeric: "auto"
   }).format(0, "day")).charAt(0).toUpperCase() + o.slice(1)
  }
  let u = [];
  return n && u.push(l("en-us", {
   weekday: "short"
  }).format(e)), u.push(`${l("en-us",{month:"short"}).format(e)}\xa0${l("en-us",{day:"numeric"}).format(e)}`), a || u.push(l("en-us", {
   year: "numeric"
  }).format(e)), u.join(", ")
 }, "M", 0, function(e, t) {
  if (e > t) {
   let r = e;
   e = t, t = r
  }
  return function(e, t, r = {}) {
   return (function(e, t, r, i) {
    let {
     includeZero: l = !1,
     maximumPrecision: s,
     maximumVisibleParts: o
    } = r, u = [], c = a.length;
    s && (c = a.indexOf(s) + 1);
    for (let s = 0; s < c; s++) {
     let c = a[s];
     if (void 0 !== t[c] && (0 !== t[c] || !1 !== l) && (u.push(n(e, {
       ...r,
       style: "unit",
       unit: c.slice(0, -1)
      })[i](t[c])), o && u.length >= o)) break
    }
    return 0 === u.length && "auto" === l && u.push(n(e, {
     ...r,
     style: "unit",
     unit: s?.slice(0, -1) ?? "ms"
    })[i](0)), u
   })(e, t, r, "format").join(" ")
  }("en-us", i(e, t, {
   maximumUnit: "hours"
  }), {
   unitDisplay: "short",
   maximumPrecision: t.getTime() - e.getTime() < 6e4 ? "seconds" : "minutes",
   includeZero: "auto"
  })
 }, "P", 0, function(e) {
  return l("en-us", {
   timeStyle: "short"
  }).format(e).toLowerCase()
 }, "m", 0, function(e) {
  let {
   hours: t = 0,
   minutes: r = 0,
   seconds: a = 0
  } = i(new Date(0), new Date(1e3 * e), {
   maximumUnit: "hours"
  }), l = [];
  return t && l.push(n("en-us", {
   minimumIntegerDigits: 2,
   maximumFractionDigits: 0
  }).format(t)), l.push(n("en-us", {
   minimumIntegerDigits: 2,
   maximumFractionDigits: 0
  }).format(r)), l.push(n("en-us", {
   minimumIntegerDigits: 2,
   maximumFractionDigits: 0
  }).format(a)), l.join(":")
 }], 310566)
}, 834927, e => {
 "use strict";
 var t = e.i(51422);
 e.s(["f", () => t.f])
}, 408810, 121391, 125379, 884911, 757335, 134777, 300105, 922435, 974561, 907251, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(461945),
  n = e.i(146524),
  a = e.i(119836),
  i = e.i(742598),
  l = e.i(484278),
  s = e.i(179086),
  o = "horizontal",
  u = ["horizontal", "vertical"],
  c = n.forwardRef((e, r) => {
   var n;
   let {
    decorative: a,
    orientation: i = o,
    ...l
   } = e, c = (n = i, u.includes(n)) ? i : o;
   return (0, t.jsx)(s.V.div, {
    "data-orientation": c,
    ...a ? {
     role: "none"
    } : {
     "aria-orientation": "vertical" === c ? c : void 0,
     role: "separator"
    },
    ...l,
    ref: r
   })
  });
 c.displayName = "Separator";
 var d = e.i(10157),
  f = e.i(80441),
  m = "Toolbar",
  [p, g] = (0, i.c)(m, [l.B, d.U]),
  h = (0, l.B)(),
  y = (0, d.U)(),
  [v, x] = p(m),
  b = n.forwardRef((e, r) => {
   let {
    __scopeToolbar: n,
    orientation: a = "horizontal",
    dir: i,
    loop: o = !0,
    ...u
   } = e, c = h(n), d = (0, f.f)(i);
   return (0, t.jsx)(v, {
    scope: n,
    orientation: a,
    dir: d,
    children: (0, t.jsx)(l.F, {
     asChild: !0,
     ...c,
     orientation: a,
     dir: d,
     loop: o,
     children: (0, t.jsx)(s.V.div, {
      role: "toolbar",
      "aria-orientation": a,
      dir: d,
      ...u,
      ref: r
     })
    })
   })
  });
 b.displayName = m;
 var _ = "ToolbarSeparator";
 n.forwardRef((e, r) => {
  let {
   __scopeToolbar: n,
   ...a
  } = e, i = x(_, n);
  return (0, t.jsx)(c, {
   orientation: "horizontal" === i.orientation ? "vertical" : "horizontal",
   ...a,
   ref: r
  })
 }).displayName = _;
 var w = n.forwardRef((e, r) => {
  let {
   __scopeToolbar: n,
   ...a
  } = e, i = h(n);
  return (0, t.jsx)(l.M, {
   asChild: !0,
   ...i,
   focusable: !e.disabled,
   children: (0, t.jsx)(s.V.button, {
    type: "button",
    ...a,
    ref: r
   })
  })
 });
 w.displayName = "ToolbarButton", n.forwardRef((e, r) => {
  let {
   __scopeToolbar: n,
   ...i
  } = e, o = h(n);
  return (0, t.jsx)(l.M, {
   asChild: !0,
   ...o,
   focusable: !0,
   children: (0, t.jsx)(s.V.a, {
    ...i,
    ref: r,
    onKeyDown: (0, a.f)(e.onKeyDown, e => {
     " " === e.key && e.currentTarget.click()
    })
   })
  })
 }).displayName = "ToolbarLink";
 var j = "ToolbarToggleGroup",
  T = n.forwardRef((e, r) => {
   let {
    __scopeToolbar: n,
    ...a
   } = e, i = x(j, n), l = y(n);
   return (0, t.jsx)(d.F, {
    "data-orientation": i.orientation,
    dir: i.dir,
    ...l,
    ...a,
    ref: r,
    rovingFocus: !1
   })
  });
 T.displayName = j;
 var k = n.forwardRef((e, r) => {
  let {
   __scopeToolbar: n,
   ...a
  } = e, i = y(n), l = {
   __scopeToolbar: e.__scopeToolbar
  };
  return (0, t.jsx)(w, {
   asChild: !0,
   ...l,
   children: (0, t.jsx)(d.M, {
    ...i,
    ...a,
    ref: r
   })
  })
 });
 k.displayName = "ToolbarToggleItem";
 var C = e.i(453484),
  N = e.i(341331),
  S = e.i(45994);
 let M = (0, n.forwardRef)((e, n) => {
   let {
    className: a,
    asChild: i,
    "data-testid": l = "toolbar-card",
    ...s
   } = e, o = i ? r.M : "div";
   return (0, t.jsx)(o, {
    ref: n,
    ...s,
    "data-testid": l,
    className: (0, C.P)("inline-flex", "gap-0.5", "align-bottom", "ring-1", "ring-inset", "rounded-lg", "p-1", "ring-subtle", "bg-default", a)
   })
  }),
  P = (0, n.createContext)(!1),
  E = (0, n.forwardRef)((e, r) => {
   let {
    className: n,
    "data-testid": a = "toolbar-root",
    disableKeyboardNavigation: i = !1,
    ...l
   } = e;
   return (0, t.jsx)(P.Provider, {
    value: i,
    children: (0, t.jsx)(b, {
     ...l,
     ref: r,
     "data-testid": a,
     className: (0, C.P)("flex", "gap-0.5", n)
    })
   })
  }),
  A = (0, n.forwardRef)((e, r) => {
   let {
    "data-testid": a,
    tabIndex: i,
    ...l
   } = e, s = (0, n.useContext)(P), o = (0, t.jsx)(N.f, {
    ref: r,
    variant: "ghost",
    "data-testid": a ?? "toolbar-button",
    ...l,
    tabIndex: s ? -1 : i
   });
   return s ? o : (0, t.jsx)(w, {
    asChild: !0,
    children: o
   })
  }),
  F = (0, n.forwardRef)((e, r) => {
   let {
    className: n,
    "data-testid": a = "toolbar-toggle-group",
    ...i
   } = e;
   return (0, t.jsx)(T, {
    ...i,
    ref: r,
    "data-testid": a,
    className: (0, C.P)("flex", "gap-0.5", "items-center", "gap-1.5", "text-sm", n)
   })
  }),
  I = (0, n.forwardRef)((e, r) => {
   let {
    value: n,
    disabled: a,
    "data-testid": i,
    ...l
   } = e, s = i ?? `toolbar-icon-toggle-item-${n}`;
   return (0, t.jsx)(k, {
    asChild: !0,
    value: n,
    disabled: a,
    children: (0, t.jsx)(S.f, {
     ref: r,
     variant: "ghost",
     "data-testid": s,
     ...l
    })
   })
  });
 e.s(["B", 0, A, "o", 0, M, "y", 0, I, "V", 0, E, "K", 0, F], 121391);
 var O = e.i(124447),
  R = e.i(822273),
  U = e.i(609311),
  D = e.i(25483),
  z = e.i(197384),
  L = e.i(32973),
  B = e.i(824504),
  q = e.i(592116);
 e.i(715490);
 var $ = e.i(294748),
  G = e.i(532749),
  W = e.i(832531),
  V = e.i(841131);
 let Y = e => {
  let {
   data: t
  } = (0, W.f)((0, V.f)()), r = t?.["logged-in"], {
   data: n
  } = (0, R.t)(e, ["public_view"]);
  return !r && n?.public_view
 };
 e.s(["f", 0, Y], 125379);
 var H = e.i(606214),
  J = e.i(330436);
 e.i(231143);
 var K = e.i(820094),
  Z = e.i(711286);
 let Q = (0, H.g)(!1);
 J.f && (Q.debugLabel = "hasShownSignupModalAtom");
 let X = () => {
  let {
   showModal: e
  } = (0, Z.i)(K.f.SIGNUP_PUBLIC_PAGE), t = (0, B.F)(Q);
  return () => {
   t(!0), e()
  }
 };
 e.s(["y", 0, X, "A", 0, (e, t, r = 3e3) => {
  let [a, i] = (0, B.q)(Q);
  (0, n.useEffect)(() => {
   let n;
   if (!e && !a) return n = setTimeout(() => {
    t(), i(!0)
   }, r), () => clearTimeout(n)
  }, [e, t, a, i, r])
 }], 884911);
 var ee = e.i(704879),
  et = e.i(636676),
  er = e.i(820732),
  en = e.i(691294),
  ea = e.i(844421);
 let ei = ({
  otid: e,
  bubbleUuid: r
 }) => {
  let n = (0, q.r)("annotations.comment"),
   a = (0, B.y)(G.b),
   i = (0, B.F)($.x),
   l = (0, B.F)(et.V),
   {
    isLive: s
   } = (0, ee.f)({
    otid: e
   }),
   {
    data: o
   } = (0, R.t)(e, ["can_comment"]),
   {
    trackStartComment: u
   } = (0, en.f)({
    otid: e
   }),
   c = (0, B.F)(et.Z),
   {
    getActiveSentenceSelection: d,
    getLast2SentencesSelection: f
   } = (0, er.f)({
    otid: e
   }),
   m = Y(e),
   p = X();
  return (0, t.jsx)(z.f, {
   side: "top",
   className: "p-1",
   caption: n("comment"),
   children: (0, t.jsx)(A, {
    className: "px-1",
    "data-testid": "annotation-comment",
    onClick: () => (() => {
     if (m) p();
     else if (o?.can_comment) {
      let e = ea.B.current;
      if ("lazy" === e) {
       let e = s ? f() : d(),
        t = e?.lastWord;
       if (c(e), !t) return;
       i(t)
      } else if ("hover" === e && r) {
       let {
        firstWord: e,
        lastWord: t,
        text: n
       } = (0, ea.L)(r);
       c({
        firstWord: e,
        lastWord: t,
        text: n
       })
      }
      u(e), l(!0)
     }
    })(),
    disabled: "starting" === a || "saving" === a,
    children: (0, t.jsx)(L.f, {
     size: 25
    })
   })
  })
 };
 e.s(["f", 0, ei], 757335);
 var el = e.i(316057),
  es = e.i(491969),
  eo = e.i(793696),
  eu = e.i(995361),
  eu = eu;
 e.i(360775);
 var ec = e.i(533975),
  ed = e.i(845922),
  ef = e.i(36240);
 let em = ({
  otid: e,
  bubbleUuid: r
 }) => {
  let a = (0, q.r)("annotations.highlight"),
   i = (0, B.y)(G.b),
   {
    isLive: l
   } = (0, ee.f)({
    otid: e
   }),
   {
    data: s
   } = (0, R.t)(e, ["annotations", "can_highlight"]),
   o = s?.annotations ?? [],
   [u] = (0, B.q)(et.Z),
   [c, d] = (0, n.useState)(!0),
   [f, m] = (0, B.q)(et.Y),
   p = Y(e),
   g = X(),
   {
    addHighlight: h,
    removeHighlight: y
   } = function(e) {
    let {
     otid: r
    } = e, a = (0, q.r)("annotations.highlight"), {
     trackCreateHighlight: i,
     trackRemoveHighlight: l
    } = (0, en.f)({
     otid: r
    }), {
     mutate: s
    } = (0, ec.f)({
     otid: r,
     onSuccess: e => {
      i(e.method), (0, el.w)(), (0, el.a)((0, t.jsx)(es.r, {
       description: a("highlight_added"),
       altText: a("highlight_added")
      }))
     },
     onError: () => {
      (0, el.w)(), (0, el.a)((0, t.jsx)(es.r, {
       description: a("highlight_failed"),
       altText: a("highlight_failed")
      }))
     }
    }), {
     mutate: o
    } = (0, ed.f)({
     otid: r,
     onSuccess: e => {
      l(e.method), (0, el.w)(), (0, el.a)((0, t.jsx)(es.r, {
       description: a("highlight_removed"),
       altText: a("highlight_removed")
      }))
     },
     onError: () => {
      (0, el.w)(), (0, el.a)((0, t.jsx)(es.r, {
       description: a("highlight_failed_to_remove"),
       altText: a("highlight_failed_to_remove")
      }))
     }
    });
    return {
     addHighlight: (0, n.useCallback)(e => {
      let {
       startMsec: t,
       endMsec: n,
       text: a,
       method: i
      } = e;
      s({
       speech_otid: r,
       uuid: (0, ef.v)(),
       start_msec: t,
       end_msec: n,
       text: a,
       type: "highlight",
       method: i
      })
     }, [r, s]),
     removeHighlight: (0, n.useCallback)(e => {
      let {
       annotationUuid: t,
       method: r
      } = e;
      t && o({
       annotationUUID: t,
       method: r
      })
     }, [o])
    }
   }({
    otid: e
   }),
   {
    getLast2SentencesSelection: v,
    getActiveSentenceSelection: x
   } = (0, er.f)({
    otid: e
   });
  return (0, n.useEffect)(() => {
   let {
    startMsec: e,
    endMsec: t
   } = "hover" === ea.B.current ? (0, ea.L)(r ?? "") : (0, ea.V)(u);
   d(!(0, ea.l)(o, e, t))
  }, [u, o, r]), (0, t.jsx)(z.f, {
   side: "top",
   className: "p-1",
   caption: `${c?a("highlight"):a("remove_highlight")}`,
   children: (0, t.jsx)(A, {
    className: "px-1",
    "data-testid": "annotation-highlight",
    "data-tutorial": "playback-v2-highlight-button",
    onClick: () => (() => {
     let e = 0,
      n = 0,
      i = "",
      d = ea.B.current;
     if ("lazy" === d) {
      let t = l ? v() : x();
      if (!t) return;
      let r = (0, ea.V)(t);
      e = r.startMsec, n = r.endMsec, i = t?.text ?? ""
     } else if ("selection" === d) {
      let t = (0, ea.V)(u);
      e = t.startMsec, n = t.endMsec, i = u?.text ?? ""
     } else if ("hover" === d) {
      let t = (0, ea.L)(r ?? "");
      e = t.startMsec, n = t.endMsec, i = t.text
     }
     if (m(!1), e === n) {
      (0, el.w)(), (0, el.a)((0, t.jsx)(es.r, {
       description: a("no_text_selected"),
       altText: a("no_text_selected")
      }));
      return
     }
     if (p) return void g();
     if (!s?.can_highlight) {
      (0, el.w)(), (0, el.a)((0, t.jsx)(es.r, {
       description: a("no_highlight_permission"),
       altText: a("no_highlight_permission")
      }));
      return
     }
     if (c) h({
      startMsec: e,
      endMsec: n,
      text: i ?? "",
      method: d
     });
     else {
      let t = (0, ea.l)(o, e, n);
      t && y({
       annotationUuid: t.uuid,
       method: d
      })
     }
    })(),
    disabled: "starting" === i || "saving" === i,
    children: c ? (0, t.jsx)(eo.f, {
     size: 25
    }) : (0, t.jsx)(eu.f, {
     size: 25
    })
   })
  })
 };
 e.s(["f", 0, em], 134777);
 var ep = e.i(224977),
  eg = e.i(530506),
  eh = e.i(215919),
  ey = e.i(860887),
  ev = e.i(190673),
  ex = e.i(751964),
  eb = e.i(538627);

 function e_() {
  let {
   workspace: e
  } = (0, eb.f)();
  return e?.settings?.disable_image_upload === !0
 }
 e.s(["f", 0, e_], 300105);
 var ew = e.i(651543),
  ej = e.i(932562),
  eT = e.i(472293),
  ek = e.i(491482),
  eC = e.i(376217),
  eN = e.i(569597),
  eS = e.i(909112),
  eM = e.i(161152),
  eP = e.i(427907);

 function eE(e) {
  let {
   otid: t,
   onSuccess: r,
   onError: a
  } = e, i = (0, eC.d)(), l = (0, eM.f)(eS.g, t), s = (0, n.useCallback)(e => {
   i.setQueryData(l.queryKey, t => t ? (0, eN.o)(t, t => {
    let r, n;
    r = (t.images || []).filter(t => t.id !== e.id), n = {
     ...e,
     image_url: (0, eP.$)(e.image_url)
    }, r.push(n), t.images = r
   }) : t)
  }, [l, i]), o = (0, ek.f)({
   mutationFn: async e => (await (0, eT.xR)({
    body: e,
    throwOnError: !0
   })).data,
   onSuccess: e => {
    s({
     ...e.image,
     offset: e.image.offset
    }), r?.()
   },
   onError: () => {
    a?.()
   }
  });
  return {
   syncSpeechImageUpdate: s,
   ...o
  }
 }
 e.s(["f", 0, eE], 922435);
 let eA = ({
  otid: e,
  canAddImage: r,
  bubbleUuid: a,
  getOffsetInSeconds: i
 }) => {
  let {
   uploadImage: l,
   isUploading: s
  } = (e => {
   let {
    otid: r
   } = e, a = (0, q.r)("annotations.image"), {
    mutateAsync: i
   } = eE({
    otid: r,
    onSuccess: () => {
     (0, el.w)(), (0, el.a)((0, t.jsx)(es.e, {
      description: a("image_added")
     }))
    },
    onError: () => {
     (0, el.w)(), (0, el.a)((0, t.jsx)(es.F, {
      description: a("image_failed")
     }))
    }
   }), [l, s] = (0, n.useState)(0);
   return (0, ej.p)(l > 0), {
    uploadImage: (0, n.useCallback)(async (e, n) => {
     if (e.size > 10380902.4) return void(0, el.a)((0, t.jsx)(es.F, {
      description: a("image_too_large")
     }));
     s(e => e + 1);
     try {
      await i({
       image: e,
       offset: n,
       otid: r
      })
     } finally {
      s(e => e - 1)
     }
    }, [r, i]),
    isUploading: l > 0
   }
  })({
   otid: e
  }), [o] = (0, B.q)(et.Z), {
   isLive: u
  } = (0, ee.f)({
   otid: e
  });
  return {
   uploadImageWithSelection: (0, n.useCallback)(async e => {
    let t;
    if (!r) return;
    let n = ea.B.current,
     s = null != (t = (() => {
      let e = (() => {
       switch (n) {
        case "hover": {
         if (!a) return null;
         let e = document.getElementById("transcript-block-content");
         return e?.querySelector(`[data-uuid="${a}"] .transcript-word`) ?? null
        }
        case "selection":
         return o?.firstWord ?? null;
        case "lazy":
         return (0, ew.F)(u);
        default:
         return null
       }
      })();
      if (!e) return null;
      let t = e.dataset.word;
      return t ? Number(t.split(":")[0]) + Number(t.split(":")[1]) : null
     })()) ? t : i?.() ?? null;
    if (null == s) return;
    let c = e instanceof File ? e : new File([e], "clipboard-image.png", {
     type: e.type
    });
    await l(c, s)
   }, [a, r, i, u, o, l]),
   checkClipboard: (0, n.useCallback)(async () => {
    try {
     if (!(navigator.permissions && navigator.clipboard?.read)) return null;
     let e = await navigator.permissions.query({
      name: "clipboard-read"
     });
     if ("granted" !== e.state && "prompt" !== e.state) return null;
     let t = await navigator.clipboard.read();
     for (let e = 0; e < t.length; e++)
      if (t[e].types.includes("image/png")) return await t[e].getType("image/png");
     return null
    } catch {
     return null
    }
   }, []),
   isUploading: s
  }
 };
 e.s(["f", 0, eA], 974561);
 let eF = "image/png";
 async function eI() {
  try {
   let e = (await navigator.clipboard.read()).find(e => e.types.includes(eF));
   if (!e) return null;
   return e.getType(eF)
  } catch (e) {
   return console.error(e), null
  }
 }
 let eO = ({
  otid: e,
  bubbleUuid: r,
  getOffsetInSeconds: a,
  enableClipboardPasteOption: i = !1
 }) => {
  let l = (0, q.r)("annotations.image"),
   s = (0, B.y)(G.b),
   {
    data: o
   } = (0, R.t)(e, ["can_edit", "can_highlight", "can_comment"]),
   u = (0, ea.d)(o),
   c = e_(),
   d = (0, n.useRef)(null),
   [f, m] = (0, n.useState)(!1),
   p = (0, n.useRef)(null),
   g = !!p.current,
   h = Y(e),
   y = X(),
   {
    trackAddPhoto: v
   } = (0, en.f)({
    otid: e
   }),
   {
    uploadImageWithSelection: x,
    isUploading: b
   } = eA({
    otid: e,
    canAddImage: u,
    bubbleUuid: r,
    getOffsetInSeconds: a
   }),
   _ = (0, n.useCallback)(() => {
    m(!1), p.current = null
   }, [m]),
   w = (0, n.useCallback)(async () => {
    try {
     _(), v(ea.B.current);
     let e = await (0, ex.T)({
      mimeTypes: ["image/*"],
      multiple: !0
     });
     await Promise.all(e.map(e => x(e)))
    } catch (e) {
     e instanceof DOMException && "SecurityError" === e.name && m(!0)
    }
   }, [v, x, _]),
   j = (0, n.useCallback)(async () => {
    try {
     let e = p.current;
     if (!e) return;
     v(ea.B.current, {
      isClipboard: !0
     }), _(), await x(e)
    } catch {}
   }, [v, x, _]),
   T = (0, n.useCallback)(async () => {
    if (c) return;
    if (h) return void y();
    if (!u) {
     (0, el.w)(), (0, el.a)((0, t.jsx)(es.r, {
      description: l("no_image_edit_permission")
     }));
     return
    }
    let e = i ? await eI() : null;
    p.current = e, e ? m(!0) : await w()
   }, [u, i, y, c, h, l, m, w]);
  return (0, t.jsx)("div", {
   ref: d,
   children: (0, t.jsxs)(ep.v, {
    open: f,
    onOpenChange: e => !e && _(),
    children: [(0, t.jsx)(ev.r, {
     children: (0, t.jsx)(z.f, {
      side: "top",
      className: "p-1",
      caption: "initial" !== s ? l("finish_editing_to_add_images") : c ? l("image_upload_disabled_tooltip") : l("add_image"),
      children: (0, t.jsx)(A, {
       className: "px-1",
       "data-testid": "annotation-photo",
       "aria-label": "Add Image",
       onClick: T,
       disabled: "initial" !== s || b || c,
       children: (0, t.jsx)(eh.f, {
        size: 25
       })
      })
     })
    }), (0, t.jsx)(ep.H, {
     container: d?.current,
     children: (0, t.jsx)(ep.T, {
      side: "top",
      className: "w-fit relative left-3 [&_[data-testid=popover-content]>div]:p-0",
      align: "end",
      children: (0, t.jsxs)("div", {
       className: "flex flex-col items-start p-0",
       children: [(0, t.jsx)(N.f, {
        variant: "ghost",
        className: "w-full h-fit rounded-none px-4 py-4 [&>span:only-child]:ml-0",
        "aria-label": "Upload image",
        onClick: w,
        "data-testid": "annotation-upload-from-device",
        children: (0, t.jsxs)("div", {
         className: "flex flex-row gap-2 items-center",
         children: [(0, t.jsx)(ey.f, {}), l("option_upload_from_device")]
        })
       }), g && (0, t.jsx)(N.f, {
        variant: "ghost",
        className: "w-full h-fit rounded-none px-4 py-4 [&>span:only-child]:ml-0",
        "aria-label": "Paste from Clipboard",
        onClick: j,
        "data-testid": "annotation-paste-from-clipboard",
        children: (0, t.jsxs)("div", {
         className: "flex flex-row gap-2 items-center",
         children: [(0, t.jsx)(eg.f, {}), l("option_paste_from_clipboard")]
        })
       })]
      })
     })
    })]
   })
  })
 };
 e.s(["f", 0, eO], 907251);
 let eR = ({
  otid: e,
  getOffsetInSeconds: r,
  enableClipboardPasteOption: n
 }) => {
  let {
   data: a,
   isLoading: i
  } = (0, R.t)(e, ["block_transcript_display", "block_transcript_display_data_retention"]);
  return i || (0, D.o)(a) ? null : (0, t.jsxs)(E, {
   onClickCapture: () => {
    ea.B.current = "lazy"
   },
   children: [(0, t.jsx)(em, {
    otid: e
   }), (0, t.jsx)(ei, {
    otid: e
   }), (0, t.jsx)(eO, {
    otid: e,
    getOffsetInSeconds: r,
    enableClipboardPasteOption: n
   })]
  })
 };
 e.s(["f", 0, function(e) {
  return (0, t.jsx)(O.m, {
   fallback: null,
   onError: (0, U.f)({
    loggerName: "annotations",
    eventName: "AnnotationError",
    section: "AnnotationMediaBar"
   }),
   children: (0, t.jsx)(eR, {
    ...e
   })
  })
 }], 408810)
}, 360775, 636676, e => {
 "use strict";
 var t = e.i(606214);
 let r = (0, t.g)(null),
  n = (0, t.g)(!1),
  a = (0, t.g)({
   x: 0,
   y: 0
  }),
  i = (0, t.g)(!1),
  l = (0, t.g)(!1),
  s = (0, t.g)(!1),
  o = (0, t.g)([]),
  u = (0, t.g)(null);
 e.s(["O", 0, o, "V", 0, l, "N", 0, a, "G", 0, u, "f", 0, s, "Y", 0, i, "Z", 0, r, "$", 0, n], 636676), e.s([], 360775)
}, 820732, 189905, 593952, 691294, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(704879),
  n = e.i(876126),
  a = e.i(822273),
  i = e.i(651543),
  l = e.i(143364),
  s = e.i(844421);

 function o(e) {
  try {
   let {
    transcript: t,
    language: r,
    wordOffset: n,
    wordSeparator: a
   } = e, l = c({
    transcript: t,
    language: r,
    wordSeparator: a
   });
   if (!l) return null;
   for (let e of l) {
    let {
     alignmentIdx: r,
     content: a
    } = e, [l, s] = r, o = t.alignment[s], u = (0, i.h)(t.start_offset, o.start);
    if (n <= u) {
     let e = (0, i.x)((0, i.s)(t.start_offset), t.alignment[l].start, t.alignment[l].end),
      r = (0, i.x)((0, i.s)(t.start_offset), t.alignment[s].start, t.alignment[s].end);
     return {
      boundary: [e, r],
      content: a.trim()
     }
    }
   }
   return null
  } catch (e) {
   return console.error(e), null
  }
 }

 function u(e) {
  let {
   transcripts: t,
   language: r,
   wordSeparator: n,
   lastN: a
  } = e, s = [];
  for (let e = t.length - 1; e >= 0; e--) {
   let i = t[e],
    l = c({
     transcript: i,
     language: r,
     wordSeparator: n
    });
   if (l) {
    for (let e = l.length - 1; e >= 0 && (s.push({
      ...l[e],
      transcript: i
     }), !(s.length >= a)); e--);
    if (s.length >= a) break
   }
  }
  let o = [...s].reverse(),
   u = (0, l.O)(o),
   d = (0, l._)(o);
  if (!u || !d) return null;
  let f = u.transcript,
   [m] = u.alignmentIdx,
   p = (0, i.x)((0, i.s)(f.start_offset), f.alignment[m].start, f.alignment[m].end),
   g = d.transcript,
   [h, y] = d.alignmentIdx,
   v = (0, i.x)((0, i.s)(g.start_offset), g.alignment[y].start, g.alignment[y].end),
   x = (0, l.W)(o, ({
    transcript: e
   }) => e.id);
  return {
   boundary: [p, v],
   content: (0, l.G)(Object.values(x)).map(e => e.map(e => e.content).join(n)).join("\n").trim()
  }
 }

 function c(e) {
  try {
   if (!Intl.Segmenter) return null;
   let {
    transcript: t,
    language: r,
    wordSeparator: n
   } = e, a = new Intl.Segmenter(r, {
    granularity: "sentence"
   }), i = f({
    transcript: t,
    wordSeparator: n
   });
   if (!i) return null;
   let l = Array.from(a.segment(i))[Symbol.iterator](),
    s = 0,
    o = 0,
    u = 0,
    c = [];
   for (;;) {
    let e = l.next().value;
    if (!e) break;
    let r = s,
     a = e.segment;
    for (; s < t.alignment.length;) {
     let e = t.alignment[s];
     o += e.word.length, o += n.length, s++;
     let r = u + a.length;
     if (o >= r) break
    }
    u += a.length;
    let i = s - 1;
    c.push({
     alignmentIdx: [r, i],
     content: a.trim()
    })
   }
   return c
  } catch (e) {
   return console.error(e), null
  }
 }

 function d(e) {
  let {
   transcript: t,
   wordSeparator: r
  } = e, n = (0, l.O)(t.alignment), a = (0, l._)(t.alignment);
  return n && a ? {
   boundary: [(0, i.x)((0, i.s)(t.start_offset), n.start, n.end), (0, i.x)((0, i.s)(t.start_offset), a.start, a.end)],
   alignment: [(0, s.v)({
    transcript_startTime: (0, i.s)(t.start_offset),
    start: n.start,
    end: n.end
   }), (0, s.v)({
    transcript_startTime: (0, i.s)(t.start_offset),
    start: a.start,
    end: a.end
   })],
   content: f({
    transcript: t,
    wordSeparator: r
   }) ?? ""
  } : null
 }

 function f(e) {
  let {
   transcript: t,
   wordSeparator: r
  } = e;
  return t.alignment.map(e => e.word).join(r)
 }

 function m(e) {
  let {
   boundary: t,
   content: r
  } = e, n = document.querySelector(`span.transcript-word[data-word="${t[0]}"]`), a = document.querySelector(`span.transcript-word[data-word="${t[1]}"]`);
  return n && a ? {
   firstWord: n,
   lastWord: a,
   text: r
  } : null
 }
 e.s(["b", 0, m, "t", 0, d, "h", 0, u, "I", 0, o], 189905), e.s(["f", 0, function(e) {
  let {
   otid: l
  } = e, {
   isLive: s
  } = (0, r.f)({
   otid: l
  }), {
   data: c
  } = (0, a.t)(l, ["annotations", "can_comment", "transcripts", "language", "language_config"]), f = (0, n.f)(c);
  return {
   getLast2SentencesSelection: (0, t.useCallback)(() => {
    if (!c) return null;
    let e = u({
     lastN: 2,
     transcripts: c.transcripts,
     language: c.language ?? "en",
     wordSeparator: f
    });
    if (!e) return null;
    let t = m(e);
    return t || null
   }, [c?.language, c?.transcripts, f]),
   getActiveSentenceSelection: () => {
    if (!c) return null;
    let e = (0, i.F)(s);
    if (!e) return null;
    let t = e.closest('div[data-id="transcript-bubble"]');
    if (!t) return null;
    let r = t.getAttribute("data-uuid");
    if (!r) return null;
    let n = c.transcripts.find(e => e.uuid === r);
    if (!n) return null;
    let a = o({
     wordOffset: Number.parseFloat(e.getAttribute("data-offset") ?? "0"),
     transcript: n,
     language: c.language ?? "en",
     wordSeparator: f
    }) ?? d({
     transcript: n,
     wordSeparator: f
    });
    if (!a) return null;
    let l = m(a);
    return l || null
   }
  }
 }], 820732);
 var p = e.i(215435),
  g = e.i(899824),
  h = e.i(832531),
  y = e.i(437086),
  v = e.i(562208),
  x = e.i(660532),
  b = e.i(534992);

 function _(e) {
  let {
   speech: t,
   user: r,
   screen: n,
   method: a
  } = e;
  if (!t) return;
  let i = (0, x.f)(t, r);
  i && (0, g.z)((0, p._L)({
   ...i,
   Screen: n,
   Method: a,
   NoteType: p.NW.highlight
  }))
 }
 e.s(["q", 0, _, "C", 0, function(e) {
  let {
   speech: t,
   user: r,
   screen: n,
   method: a,
   targetType: i
  } = e;
  if (!t) return;
  let l = (0, x.f)(t, r);
  l && (0, g.z)(("copy-link" === i ? p.sE : p.qs)({
   ...l,
   Screen: n,
   Method: a,
   Network: i
  }))
 }], 593952), e.s(["f", 0, function(e) {
  let {
   otid: r
  } = e, {
   data: n
  } = (0, a.J)(r), {
   data: i
  } = (0, h.f)((0, b.G)()), l = (0, y.usePathname)().startsWith(v.H.RECORDING), s = l ? p.Uc.recording : p.Uc.conversation, o = (0, t.useCallback)(e => {
   (0, g.z)((0, p.U9)({
    ...n && i ? (0, x.f)(n, i) : null,
    Screen: s,
    Method: e,
    Editing: !1
   }))
  }, [n, i, s]), u = (0, t.useCallback)(e => {
   (0, g.z)((0, p.Lm)({
    ...n && i ? (0, x.f)(n, i) : null,
    Screen: s,
    Method: e,
    Editing: !1
   }))
  }, [n, i, s]), c = (0, t.useCallback)((e, t) => {
   let {
    isClipboard: r = !1
   } = t ?? {}, a = {
    ...n && i ? (0, x.f)(n, i) : null,
    Screen: s,
    Method: e,
    Clipboard: r
   };
   l ? (0, g.z)((0, p.Ei)(a)) : (0, g.z)((0, p.SC)(a))
  }, [n, i, s, l]);
  return {
   trackCreateHighlight: o,
   trackRemoveHighlight: u,
   trackAddPhoto: c,
   trackAddComment: (0, t.useCallback)(e => {
    (0, g.z)((0, p.Yz)({
     ...n && i ? (0, x.f)(n, i) : null,
     Screen: s,
     Editing: !1,
     Method: e
    }))
   }, [n, i, s]),
   trackStartComment: (0, t.useCallback)(e => {
    _({
     speech: n,
     user: i,
     screen: s,
     method: e
    })
   }, [n, i, s])
  }
 }], 691294)
}, 844421, e => {
 "use strict";
 let t = {
   startMsec: 0,
   endMsec: 0,
   text: "",
   firstWord: null,
   lastWord: null
  },
  r = e => Math.round((e.transcript_startTime + e.start + (e.transcript_startTime + e.end)) / 2 * 1e3);

 function n(e) {
  if (!e?.firstWord || !e?.lastWord) return {
   startMsec: 0,
   endMsec: 0
  };
  let [t, n, a] = e.firstWord?.dataset.word?.split(":").map(Number) ?? [], i = r({
   transcript_startTime: t ?? 0,
   start: n ?? 0,
   end: a ?? 0
  });
  return [t, n, a] = e.lastWord?.dataset.word?.split(":").map(Number) ?? [], {
   startMsec: i,
   endMsec: r({
    transcript_startTime: t ?? 0,
    start: n ?? 0,
    end: a ?? 0
   })
  }
 }
 e.s(["B", 0, {
  current: "lazy"
 }, "l", 0, function(e, t, r) {
  let n;
  if (0 !== t || 0 !== r) {
   for (let a of e) a.start_msec <= t && a.end_msec >= r && (!n || a.start_msec > n.start_msec || a.start_msec === n.start_msec && a.end_msec < n.end_msec) && (n = a);
   return n
  }
 }, "v", 0, r, "d", 0, function(e) {
  return !!e?.can_edit || !!e?.can_highlight && !!e?.can_comment
 }, "V", 0, n, "L", 0, function(e) {
  if (!e) return t;
  let r = document.querySelector(`[data-uuid="${e}"]`);
  if (!r) return t;
  let a = r.querySelectorAll(".transcript-word");
  if (0 === a.length) return t;
  let i = a[0],
   l = a[a.length - 1],
   {
    startMsec: s,
    endMsec: o
   } = n({
    firstWord: i,
    lastWord: l,
    text: ""
   });
  return {
   startMsec: s,
   endMsec: o,
   text: r.textContent?.trim() ?? "",
   firstWord: i,
   lastWord: l
  }
 }])
}, 214643, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(453484);
 e.s(["f", 0, function(e) {
  let {
   ref: n,
   children: a,
   className: i,
   outerProps: l,
   ...s
  } = e, {
   className: o,
   ...u
  } = l ?? {};
  return (0, t.jsxs)("div", {
   ref: n,
   className: (0, r.P)("sticky bottom-0 z-20 max-w-[1027px] mx-auto w-full media-control-slide-up pb-4", o),
   ...u,
   children: [(0, t.jsx)("div", {
    className: (0, r.P)("w-full", "rounded-xl", "border", "border-subtle", "bg-default", "shadow-[0_2px_4px_-1px_rgba(0,13,51,0.06)]", "p-4", i),
    "data-testid": "media-container-with-gradient",
    ...s,
    children: a
   }), (0, t.jsx)("div", {
    className: "relative w-full",
    children: (0, t.jsx)("div", {
     className: "absolute bg-default opacity-85 -top-4 h-10 w-full -z-10"
    })
   })]
  })
 }])
}, 122274, 520780, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(341331),
  n = e.i(197384),
  a = e.i(514510),
  i = e.i(834927),
  l = e.i(638513),
  s = e.i(832531),
  o = e.i(592116),
  u = e.i(146524),
  c = e.i(469171),
  d = e.i(472293);
 let f = ["get_language_options"];
 var m = e.i(137015),
  p = e.i(165123);
 async function g(r) {
  return (0, p.G)(async ({
   done: n
  }) => {
   let {
    ChangeLanguageModal: a
   } = await e.A(532678);
   return (0, t.jsx)(a, {
    ...r,
    done: n
   })
  })
 }
 e.s(["f", 0, g], 520780);
 var h = e.i(162396);
 e.s(["f", 0, function(e) {
  let {
   speech: p,
   isLive: y,
   ...v
  } = e, x = (0, c.f)("manual_language_reprocessing_banner"), b = (0, c.f)("speech_language_setting"), _ = (0, o.r)("recording.adhoc_recording.language_indicator"), w = (0, o.r)("shared/languages"), {
   data: j
  } = (0, s.f)(function(e = {}) {
   return {
    ...e,
    queryKey: f,
    queryFn: async () => (await (0, d.QM)({
     throwOnError: !0
    })).data
   }
  }()), T = (0, m.f)(p), k = p.language, C = p.speech_id, N = (0, u.useMemo)(() => {
   if (!k) return null;
   let e = j?.language_options,
    t = e?.[k]?.display_name ?? (0, l.q)(k);
   return t ? {
    value: k,
    text: t
   } : null
  }, [k, j]), S = (0, u.useCallback)(() => {
   C && ((0, h.a)("recording", p.live_status), g({
    defaultLanguageCode: k,
    speechId: String(C),
    isLive: y
   }))
  }, [y, C, k, p.live_status]), M = x && !!N && T;
  if ((0, u.useEffect)(() => {
    M && (0, h.r)("recording")
   }, [M]), !x || !N || !T) return null;
  let P = w.has(`${N.value}.short_label`),
   E = w.has(`${N.value}.label`),
   A = P ? w(`${N.value}.short_label`) : E ? w(`${N.value}.label`) : N.text,
   F = E ? w(`${N.value}.label`) : N.text;
  return (0, t.jsx)("div", {
   ...v,
   children: (0, t.jsx)(n.f, {
    caption: _("caption", {
     language: F
    }),
    children: (0, t.jsx)(r.f, {
     size: "md",
     variant: "ghost",
     className: "rounded-lg font-regular",
     "aria-label": "Select a language",
     "data-testid": "recorder-bar-language-indicator",
     iconStart: b ? (0, t.jsx)(i.f, {}) : (0, t.jsx)(a.f, {}),
     onClick: S,
     children: A
    })
   })
  })
 }], 122274)
}, 533975, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(491482),
  n = e.i(859220),
  a = e.i(682543);
 e.s(["f", 0, function(e) {
  let {
   otid: i,
   onSuccess: l,
   onError: s
  } = e, o = (0, a.f)({
   otid: i
  });
  return (0, r.f)({
   mutationFn: async e => ({
    ...(await (0, t.qH)({
     body: (0, n.O)(e, ["speech_otid", "uuid", "start_msec", "end_msec", "text", "type", "skip_notification"]),
     throwOnError: !0
    })).data,
    method: e.method
   }),
   onSuccess: e => {
    o({
     action: "create",
     source: "http",
     annotations: [e.annotation]
    }), l?.({
     method: e.method
    })
   },
   onError: () => {
    s?.()
   }
  })
 }])
}, 845922, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(491482),
  n = e.i(682543);
 e.s(["f", 0, function(e) {
  let {
   otid: a,
   onSuccess: i,
   onError: l
  } = e, s = (0, n.f)({
   otid: a
  });
  return (0, r.f)({
   mutationFn: async e => {
    let {
     annotationUUID: r,
     method: n
    } = e;
    return await (0, t._i)({
     body: {
      uuid: r
     },
     throwOnError: !0
    }), {
     uuid: r,
     method: n
    }
   },
   onSuccess: e => {
    s({
     action: "delete",
     source: "http",
     annotations: [e]
    }), i?.({
     method: e.method
    })
   },
   onError: () => {
    l?.()
   }
  })
 }])
}]);

//# sourceMappingURL=2gyt2-be0gyk3.js.map