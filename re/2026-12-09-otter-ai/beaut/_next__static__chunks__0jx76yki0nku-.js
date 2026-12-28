(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 786166, e => {
 "use strict";
 var t = e.i(146524);

 function r(e, r) {
  var n = (0, t.useState)(function() {
    return {
     inputs: r,
     result: e()
    }
   })[0],
   i = (0, t.useRef)(!0),
   a = (0, t.useRef)(n),
   s = i.current || r && a.current.inputs && function(e, t) {
    if (e.length !== t.length) return !1;
    for (var r = 0; r < e.length; r++)
     if (e[r] !== t[r]) return !1;
    return !0
   }(r, a.current.inputs) ? a.current : {
    inputs: r,
    result: e()
   };
  return (0, t.useEffect)(function() {
   i.current = !1, a.current = s
  }, [s]), s.result
 }
 e.s(["Z", 0, function(e, t) {
  return r(function() {
   return e
  }, t)
 }, "N", 0, r])
}, 932562, e => {
 "use strict";
 let t, r;
 var n = e.i(146524),
  i = e.i(941796);
 let a = new Map,
  s = !1,
  o = !1;

 function l(e) {
  t !== e && (t = e, (0, i.Y)("setDiscardEligibility", {
   discardable: e
  }))
 }

 function u() {
  if (!(s && o && ![...a.values()].some(Boolean))) {
   r && (clearTimeout(r), r = void 0), l(!1);
   return
  }!0 === t || r || (r = setTimeout(() => {
   r = void 0, s && o && ![...a.values()].some(Boolean) && l(!0)
  }, 0))
 }
 e.s(["$", 0, function(e, t = !1) {
  s = e, o = e && t, u()
 }, "p", 0, function(e) {
  let t = (0, n.useRef)(null);
  t.current || (t.current = Symbol("tab-discard-protection")), (0, n.useEffect)(() => {
   let r = t.current;
   if (r) return a.set(r, e), u(), () => {
    a.delete(r), u()
   }
  }, [e])
 }])
}, 282337, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(461945),
  n = e.i(146524),
  i = e.i(453484),
  a = e.i(353660),
  s = e.i(684373);
 let o = (0, i.F)({
   base: ["inline-block", "align-bottom", "bg-default", "rounded-[var(--card-radius)]", "hover:bg-default-hover"],
   variants: {
    size: {
     sm: ["[--card-padding:var(--space-2)]", "[--card-radius:var(--radius-xl)]"],
     md: ["[--card-padding:var(--space-4)]", "[--card-radius:var(--radius-2xl)]"],
     lg: ["[--card-padding:var(--space-6)]", "[--card-radius:var(--radius-3xl)]"]
    },
    variant: {
     surface: ["ring-1", "ring-inset", "ring-subtle", "hover:ring-subtle-hover", "active:ring-neutral-active"],
     ghost: []
    },
    inset: {
     true: [],
     false: ["p-[var(--card-padding)]"]
    }
   }
  }),
  l = (0, i.s)(s.f, o),
  u = (0, n.forwardRef)((e, n) => {
   let {
    className: i,
    inset: s = !1,
    size: u = "sm",
    variant: c = "surface",
    asChild: d,
    onFocus: f,
    onBlur: p,
    "data-testid": g = "card",
    focusable: m = !0,
    ...h
   } = e, v = d ? r.M : "div", _ = (m ? l : o)({
    size: u,
    inset: s,
    variant: c,
    className: i
   }), b = (0, a.f)({
    onFocus: f,
    onBlur: p
   });
   return (0, t.jsx)(v, {
    ref: n,
    "data-testid": g,
    className: _,
    ...m ? b : {},
    ...h
   })
  });
 e.s(["f", 0, u])
}, 972798, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(461945),
  n = e.i(146524),
  i = e.i(453484),
  a = e.i(662365);
 let s = (0, n.forwardRef)((e, n) => {
  let {
   asChild: s,
   className: o,
   caption: l,
   control: u,
   children: c,
   "data-testid": d = "label",
   ...f
  } = e, p = s ? r.M : "label";
  return (0, t.jsxs)(p, {
   ref: n,
   "data-testid": d,
   className: (0, i.P)("grid", "gap-x-2", "grid-flow-col", "grid-cols-[min-content_minmax(0,1fr)]", "content-start", "items-center", "text-sm", '[&>[role="switch"]]:mr-2', o),
   ...f,
   children: [(0, a.f)(u) ? u : null, (0, t.jsx)("span", {
    className: (0, i.P)("row-start-1", "font-semibold", "text-default", "[:disabled~&]:text-state-disabled"),
    children: c
   }), (0, a.f)(l) ? (0, t.jsx)("span", {
    className: (0, i.P)("col-start-2", "row-start-2", "font-regular", "text-subtle", "[:disabled~&]:text-state-disabled"),
    children: l
   }) : null]
  })
 });
 e.s(["f", 0, s])
}, 997359, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(461945),
  n = e.i(146524),
  i = e.i(453484),
  a = e.i(353660),
  s = e.i(684373);
 let o = (0, i.s)(s.f, (0, i.F)({
   base: ["grid", "grid-flow-col", "auto-cols-auto", "gap-1", "font-semibold", "items-center", "flex-0", "w-fit", "min-w-0", "max-w-full", "rounded-full", "[--tag-append-size:var(--space-4)]", "data-[interactive]:hover:bg-[var(--tag-bg-hover)]", "data-[interactive]:active:bg-[var(--tag-bg-active)]", "data-[highlighted]:bg-[var(--tag-bg-active)]"],
   variants: {
    size: {
     sm: ["text-xs", "px-0.5", "h-5"],
     md: ["text-sm", "px-1", "h-6"]
    },
    shape: {
     rounded: "rounded-full",
     subtle: "rounded-[4px]"
    },
    color: {
     gray: ["bg-tag-gray", "[--tag-bg-hover:var(--color-tag-gray-hover)]", "[--tag-bg-active:var(--color-tag-gray-active)]"],
     blue: ["bg-tag-blue", "[--tag-bg-hover:var(--color-tag-blue-hover)]", "[--tag-bg-active:var(--color-tag-blue-active)]"],
     yellow: ["bg-tag-yellow", "[--tag-bg-hover:var(--color-tag-yellow-hover)]", "[--tag-bg-active:var(--color-tag-yellow-active)]"],
     orange: ["bg-tag-orange", "[--tag-bg-hover:var(--color-tag-orange-hover)]", "[--tag-bg-active:var(--color-tag-orange-active)]"],
     green: ["bg-tag-green", "[--tag-bg-hover:var(--color-tag-green-hover)]", "[--tag-bg-active:var(--color-tag-green-active)]"],
     darkGreen: ["bg-tag-dark-green", "text-palette-gray-0", "dark:text-palette-gray-950", "[--tag-bg-hover:var(--color-tag-dark-green-hover)]", "[--tag-bg-active:var(--color-tag-dark-green-active)]"],
     purple: ["bg-tag-purple", "[--tag-bg-hover:var(--color-tag-purple-hover)]", "[--tag-bg-active:var(--color-tag-purple-active)]"],
     pink: ["bg-tag-pink", "[--tag-bg-hover:var(--color-tag-pink-hover)]", "[--tag-bg-active:var(--color-tag-pink-active)]"],
     red: ["bg-tag-red", "[--tag-bg-hover:var(--color-tag-red-hover)]", "[--tag-bg-active:var(--color-tag-red-active)]"]
    }
   }
  })),
  l = (0, n.forwardRef)((e, n) => {
   let {
    children: i,
    className: a,
    size: s = "sm",
    color: l = "gray",
    shape: u = "rounded",
    asChild: c,
    "data-testid": d = "tag-root",
    ...f
   } = e, p = c ? r.M : "span";
   return (0, t.jsx)(p, {
    ref: n,
    className: o({
     size: s,
     color: l,
     shape: u,
     className: a
    }),
    "data-testid": d,
    ...f,
    children: i
   })
  }),
  u = (0, n.forwardRef)((e, n) => {
   let {
    children: a,
    className: s,
    asChild: o,
    "data-testid": l = "tag-label",
    ...u
   } = e, c = o ? r.M : "span";
   return (0, t.jsx)(c, {
    ref: n,
    className: (0, i.P)("flex", "min-w-0", "items-center", "first:pl-1", "last:pr-1", s),
    "data-testid": l,
    ...u,
    children: o ? a : (0, t.jsx)("span", {
     className: "min-w-0 overflow-hidden text-ellipsis whitespace-nowrap",
     children: a
    })
   })
  }),
  c = (0, i.s)(s.f, (0, i.F)({
   base: ["flex", "items-center", "justify-center", "h-[var(--tag-append-size)]", "[--avatar-size:var(--tag-append-size)]", "[--icon-size:var(--tag-append-size)]", "rounded-full", "data-[interactive]:cursor-pointer", "data-[interactive]:hover:bg-[var(--tag-bg-hover)]", "data-[interactive]:active:bg-[var(--tag-bg-active)]"]
  })),
  d = (0, n.forwardRef)((e, n) => {
   let {
    children: i,
    className: s,
    asChild: o,
    onFocus: l,
    onBlur: u,
    "data-testid": d = "tag-append",
    ...f
   } = e, p = o ? r.M : "span";
   return (0, t.jsx)(p, {
    ref: n,
    className: c({
     className: s
    }),
    ...(0, a.f)({
     onFocus: l,
     onBlur: u
    }),
    "data-testid": d,
    ...f,
    children: i
   })
  });
 e.s(["H", 0, d, "w", 0, u, "d", 0, l])
}, 462682, e => {
 "use strict";
 let t = /[\\/_+.#"@[({&]/,
  r = /[\\/_+.#"@[({&]/g,
  n = /[\s-]/,
  i = /[\s-]/g;

 function a(e) {
  return e.toLowerCase().replace(i, " ")
 }
 e.s(["f", 0, function(e, s) {
  return function e(a, s, o, l, u, c, d) {
   let f, p, g, m;
   if (c === s.length) return u === a.length ? 1 : .99;
   let h = `${u},${c}`,
    v = d[h];
   if (void 0 !== v) return v;
   let _ = l.charAt(c),
    b = o.indexOf(_, u),
    y = 0;
   for (; b >= 0;)(f = e(a, s, o, l, b + 1, c + 1, d)) > y && (b === u ? f *= 1 : t.test(a.charAt(b - 1)) ? (f *= .8, (g = a.slice(u, b - 1).match(r)) && u > 0 && (f *= .999 ** g.length)) : n.test(a.charAt(b - 1)) ? (f *= .9, (m = a.slice(u, b - 1).match(i)) && u > 0 && (f *= .999 ** m.length)) : (f *= .17, u > 0 && (f *= .999 ** (b - u))), a.charAt(b) !== s.charAt(c) && (f *= .9999)), (f < .1 && o.charAt(b - 1) === l.charAt(c + 1) || l.charAt(c + 1) === l.charAt(c) && o.charAt(b - 1) !== l.charAt(c)) && .1 * (p = e(a, s, o, l, b + 1, c + 2, d)) > f && (f = .1 * p), f > y && (y = f), b = o.indexOf(_, b + 1);
   return d[h] = y, y
  }(e, s, a(e), a(s), 0, 0, {})
 }])
}, 545380, e => {
 "use strict";
 var t = e.i(119836),
  r = e.i(146524);
 e.s(["f", 0, function(e) {
  let n = (0, r.useRef)(e);
  n.current = e;
  let [i, a] = (0, r.useState)(e.open ?? !1), s = (0, r.useRef)(e.open);
  e.open !== s.current && (a(e.open ?? !1), s.current = e.open);
  let o = (0, r.useCallback)(e => {
    n.current.onOpenChange && n.current.onOpenChange(e), a(e)
   }, []),
   l = e.text.trim(),
   u = (0, r.useId)(),
   [c, d] = (0, r.useState)(null),
   [f, p] = (0, r.useState)(!1),
   g = (0, r.useMemo)(() => {
    if (!e.options || !e.getOptionScore) return [];
    let r = [];
    for (let n of e.options) {
     let i = e.getOptionKey(n),
      a = e.getOptionScore(n, l);
     0 !== a && r.push({
      getProps: r => {
       let {
        onMouseEnter: a,
        onClick: s,
        ...l
       } = r;
       return {
        ...l,
        key: i,
        id: `${u}${i}`,
        "aria-selected": i === c || void 0,
        "data-highlighted": i === c ? "" : void 0,
        onMouseEnter: (0, t.f)(a, () => {
         d(i)
        }),
        onClick: (0, t.f)(s, () => {
         o(!1), e.onInsert(n)
        }),
        role: "option",
        tabIndex: -1
       }
      },
      key: i,
      data: n,
      score: a
     })
    }
    return r.sort((e, t) => t.score - e.score), r.slice(0, 20)
   }, [e.getOptionKey, e.getOptionScore, e.onInsert, e.options, u, c, l, o]),
   m = (0, r.useRef)(g);
  if (m.current !== g) {
   let e = !1;
   if (m.current.length !== g.length) e = !0;
   else
    for (let t = 0; t < g.length; t++)
     if (m.current[t]?.key !== g[t]?.key) {
      e = !0;
      break
     } e && d(g[0]?.key ?? null), m.current = g
  }
  let h = (0, r.useRef)(l);
  h.current !== l && (f && !i && l ? (o(!0), d(g[0]?.key ?? null)) : i && !l && o(!1), h.current = l), i && g[0] && (!c || !g.some(({
   key: e
  }) => e === c)) && d(g[0].key);
  let v = (0, r.useRef)(null),
   _ = (0, r.useCallback)(e => {
    if (v.current = e, !c) return;
    let t = `${u}${c}`,
     r = document.getElementById(t);
    r && r.scrollIntoView({
     block: "nearest"
    })
   }, [c, u]),
   b = (0, r.useId)();
  return {
   options: g,
   trigger: {
    getProps: e => {
     let {
      onClick: r,
      ...n
     } = e;
     return {
      ...n,
      "aria-haspopup": g.length > 0 ? "listbox" : void 0,
      "aria-expanded": i && g.length > 0,
      "aria-controls": b,
      "aria-owns": b,
      onClick: (0, t.f)(r, () => {
       o(!i), d(g[0]?.key ?? null)
      })
     }
    }
   },
   listbox: {
    getProps: e => ({
     ...e,
     id: b,
     ref: _,
     role: "listbox",
     tabIndex: -1
    })
   },
   input: {
    getProps: r => {
     let {
      onKeyDown: n,
      onFocus: a,
      onBlur: s,
      ...l
     } = r;
     return {
      ...l,
      "aria-controls": b,
      "aria-owns": b,
      "aria-expanded": i && g.length > 0,
      "aria-haspopup": g.length > 0 ? "listbox" : void 0,
      "aria-autocomplete": "list",
      "aria-activedescendant": c ? `${u}${c}` : void 0,
      role: "combobox",
      onKeyDown: (0, t.f)(n, t => {
       if (" " === t.key && t.ctrlKey) {
        o(!0), d(g[0]?.key ?? null), t.preventDefault();
        return
       }
       if (g.length && i) {
        if ("ArrowUp" === t.key) {
         let e = g.findIndex(({
           key: e
          }) => e === c),
          r = g[e - 1];
         r && d(r.key), t.preventDefault();
         return
        }
        if ("ArrowDown" === t.key) {
         let e = g.findIndex(({
           key: e
          }) => e === c),
          r = g[e + 1];
         r && d(r.key), t.preventDefault();
         return
        }
        if ("Enter" === t.key || "Tab" === t.key) {
         let r = g.find(({
          key: e
         }) => e === c);
         r && (o(!1), e.onInsert(r.data)), t.preventDefault();
         return
        }
        if ("Escape" === t.key) {
         o(!1), t.preventDefault();
         return
        }
       }
       if (g.length && ("ArrowUp" === t.key || "ArrowDown" === t.key)) {
        o(!0), d(g[0]?.key ?? null), t.preventDefault();
        return
       }
      }),
      onFocus: (0, t.f)(a, () => {
       p(!0)
      }),
      onBlur: (0, t.f)(s, e => {
       e.relatedTarget && v.current instanceof Element && (v.current.contains(e.relatedTarget) || e.relatedTarget === v.current) ? e.preventDefault() : (o(!1), p(!1))
      })
     }
    }
   }
  }
 }])
}, 22383, e => {
 "use strict";
 var t = e.i(119836),
  r = e.i(146524);
 e.s(["f", 0, function(e) {
  let n = (0, r.useRef)(e);
  n.current = e;
  let {
   delimiters: i = [",", ";", "	", " "]
  } = e, [a, s] = (0, r.useState)(e.value ?? []), o = (0, r.useRef)(e.value);
  e.value !== o.current && (e.value ? s(function(e, t) {
   if (e.length < 2) return e;
   let r = new Set,
    n = [];
   for (let i of e) {
    let e = t(i);
    r.has(e) || (r.add(e), n.push(i))
   }
   return n
  }(e.value, e.getTagKey)) : s([]), o.current = e.value);
  let l = (0, r.useCallback)(e => {
    n.current.onChange && n.current.onChange(e), s(e)
   }, []),
   [u, c] = (0, r.useState)(e.inputValue ?? ""),
   d = (0, r.useRef)(e.inputValue);
  e.inputValue !== d.current && (c(e.inputValue ?? ""), d.current = e.inputValue);
  let f = (0, r.useId)(),
   [p, g] = (0, r.useState)(""),
   m = (0, r.useCallback)(e => {
    n.current.onInputChange && n.current.onInputChange(e), c(e)
   }, []),
   h = (0, r.useMemo)(() => a.map(e.getTagKey), [a, e.getTagKey]),
   v = function({
    value: e,
    setValue: t,
    setInputValue: r,
    valueKeys: n,
    delimiters: i,
    createTag: a,
    getTagKey: s
   }) {
    return (o, l) => {
     let u = l instanceof KeyboardEvent && "Enter" === l.key || l instanceof InputEvent && "insertFromPaste" === l.inputType || l instanceof FocusEvent;
     if ("" === o) return void r(o);
     let {
      tags: c,
      remaining: d
     } = function(e, t, r = !1) {
      let n = [],
       i = [],
       a = [],
       s = e => {
        if (a.length > 0) {
         let e = a.map(([, e]) => e).join("").trim();
         if (e) {
          let r = t(e);
          if (r) {
           n.push(r), a.length = 0;
           return
          }
         }
         i.push(...a), a.length = 0
        }
        e && i.push(e)
       };
      for (let t of e) {
       let [e] = t;
       0 === e ? a.push(t) : 1 === e && s(t)
      }
      if (r ? s() : a.length > 0 && i.push(...a), r && i.length > 0)
       for (let e = 0; e < i.length;) {
        if (1 === i[e][0]) {
         if (0 === e) {
          i.splice(e, 1);
          continue
         }
         if (1 === i[e - 1][0]) {
          i.splice(e - 1, 1);
          continue
         }
        }
        e++
       }
      return {
       tags: n,
       remaining: i
      }
     }(function(e, t) {
      let r = [],
       n = e;
      for (; n;) {
       let e = -1,
        i = "";
       for (let r of t)
        if (-1 !== (e = n.indexOf(r))) {
         i = r;
         break
        } i ? (e > 0 && r.push([0, n.slice(0, e)]), r.push([1, i]), n = n.slice(e + i.length)) : (r.push([0, n]), n = "")
      }
      return r
     }(o, i), a, u);
     if (c.length > 0) {
      let r = c.filter(e => !n.includes(s(e)));
      r.length > 0 && t(e.concat(r))
     }
     let f = d.map(([, e]) => e).join("");
     u && f && (f = f.trim()), r(f)
    }
   }({
    value: a,
    setValue: l,
    setInputValue: m,
    valueKeys: h,
    delimiters: i,
    createTag: e.createTag,
    getTagKey: e.getTagKey
   }),
   _ = (0, r.useRef)(null),
   b = (0, r.useRef)(null);
  return ! function({
   focusedTagKey: e,
   rootRef: t,
   inputRef: n
  }) {
   (0, r.useEffect)(() => {
    "" !== e ? t.current !== document.activeElement && t.current instanceof HTMLElement && t.current.focus() : document.activeElement === t.current && n.current instanceof HTMLElement && n.current.focus()
   }, [e])
  }({
   focusedTagKey: p,
   rootRef: _,
   inputRef: b
  }), {
   tags: (0, r.useMemo)(() => a.map((e, r) => {
    let n = h[r];
    return {
     key: n,
     data: e,
     getProps: e => {
      let {
       onClick: r,
       ...i
      } = e ?? {};
      return {
       key: n,
       role: "option",
       id: `${f}${n}`,
       "data-highlighted": n === p ? "" : void 0,
       "aria-describedby": `${f}${n}remove`,
       "aria-selected": n === p || void 0,
       onClick: (0, t.f)(r, e => {
        e.defaultPrevented || g(n)
       }),
       ...i
      }
     },
     removeButton: {
      getProps: e => {
       let {
        onClick: i,
        ...s
       } = e ?? {};
       return {
        "aria-label": "Press delete to remove this option",
        ...s,
        id: `${f}${n}remove`,
        "aria-hidden": !0,
        onClick: (0, t.f)(i, e => {
         e.preventDefault(), l(a.slice(0, r).concat(a.slice(r + 1))), g(""), b.current?.focus()
        })
       }
      }
     }
    }
   }), [a, h, l, f, p]),
   root: {
    getProps: function({
     rootRef: e,
     focusedTagKey: n,
     idPrefix: i,
     setFocusedTagKey: a,
     setInputValue: s,
     handleInputChange: o,
     inputRef: l,
     valueKeys: u,
     setValue: c,
     value: d
    }) {
     return (0, r.useCallback)(r => {
      let {
       onFocus: f,
       onBlur: p,
       onKeyDown: g,
       ...m
      } = r;
      return {
       ...m,
       ref: e,
       role: "listbox",
       "aria-activedescendant": n ? `${i}${n}` : void 0,
       tabIndex: -1,
       onFocus: (0, t.f)(f, t => {
        t.target === e.current && !n && l.current instanceof HTMLElement && l.current.focus()
       }),
       onBlur: (0, t.f)(p, t => {
        null !== l.current && null !== e.current && (t.target === e.current && a(""), e.current.contains(t.relatedTarget) || (s(""), o(l.current.value, t.nativeEvent)))
       }),
       onKeyDown: (0, t.f)(g, e => {
        let t = u.indexOf(n);
        if (-1 !== t && ("Backspace" === e.key || "Delete" === e.key)) {
         let r = u[t < u.length - 1 ? t : t - 1];
         r ? a(r) : a(""), c(d.slice(0, t).concat(d.slice(t + 1))), e.preventDefault();
         return
        }
        if ("ArrowLeft" === e.key || "ArrowUp" === e.key) {
         let r = u[t - 1];
         if (r) {
          a(r), e.preventDefault();
          return
         }
        }
        if (-1 !== t && ("ArrowRight" === e.key || "ArrowDown" === e.key)) {
         let r = u[t + 1];
         if (r) {
          a(r), e.preventDefault();
          return
         }
        }
        if ("ArrowRight" === e.key && -1 !== t && t === u.length - 1) {
         l.current instanceof HTMLElement && l.current.focus(), e.preventDefault();
         return
        }
       })
      }
     }, [e, n, i, a, s, o])
    }({
     rootRef: _,
     focusedTagKey: p,
     idPrefix: f,
     setFocusedTagKey: g,
     setInputValue: m,
     handleInputChange: v,
     inputRef: b,
     valueKeys: h,
     setValue: l,
     value: a
    })
   },
   input: {
    getProps: function({
     inputRef: e,
     inputValue: n,
     setInputValue: i,
     handleInputChange: a,
     valueKeys: s,
     setFocusedTagKey: o
    }) {
     return (0, r.useCallback)(r => {
      let {
       onKeyDown: l,
       onChange: u,
       ...c
      } = r;
      return {
       ...c,
       ref: e,
       value: n,
       onChange: (0, t.f)(u, e => {
        a(e.target.value, e.nativeEvent)
       }),
       onKeyDown: (0, t.f)(l, e => {
        let t = s[s.length - 1];
        if (("Backspace" === e.key || "ArrowLeft" === e.key) && t && 0 === e.currentTarget.selectionStart && 0 === e.currentTarget.selectionEnd) {
         o(t), e.preventDefault();
         return
        }
        if ("Escape" === e.key && "" !== n) return void i("");
        if ("Enter" === e.key && "" !== n) {
         a(n, e.nativeEvent), e.preventDefault();
         return
        }
       })
      }
     }, [e, n, i, a, s])
    }({
     inputRef: b,
     inputValue: u,
     setInputValue: m,
     handleInputChange: v,
     valueKeys: h,
     setFocusedTagKey: g
    })
   }
  }
 }])
}, 404773, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(34555),
  n = e.i(972798),
  i = e.i(550098);
 e.s(["f", 0, function({
  onValueChange: e,
  options: a,
  value: s,
  "data-testid": o = "radio-group",
  className: l,
  ...u
 }) {
  return (0, t.jsx)(i.x, {
   value: s,
   onValueChange: e,
   className: "!gap-4",
   ...u,
   children: a.map(({
    caption: e,
    disabled: a,
    key: s,
    label: u,
    value: c,
    ...d
   }, f) => (0, t.jsx)(n.f, {
    caption: e,
    className: (0, r.P)("cursor-pointer flex items-center", l),
    "data-testid": `${o}-label-${c??f}`,
    control: (0, t.jsx)(i.a, {
     "data-testid": `${o}-control-${c??f}`,
     value: c,
     disabled: a
    }, s ?? f),
    ...d,
    children: u
   }, s ?? f))
  })
 }])
}, 268056, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(348629),
  n = e.i(45994),
  i = e.i(997359);

 function a({
  className: e,
  size: r,
  shape: n,
  color: s,
  children: o,
  appendStart: l,
  appendEnd: u,
  "data-testid": c = "tag",
  ...d
 }) {
  return (0, t.jsxs)(i.d, {
   className: e,
   size: r,
   color: s,
   shape: n,
   "data-testid": c,
   ...d,
   children: [(0, t.jsx)(i.H, {
    "data-interactable": !0,
    "data-testid": `${c}-start`,
    children: l
   }), (0, t.jsx)(i.w, {
    children: o
   }), (0, t.jsx)(i.H, {
    "data-interactable": !0,
    "data-testid": `${c}-end`,
    children: u
   })]
  })
 }
 e.s(["z", 0, function({
  size: e = "sm",
  shape: i = "rounded",
  onClose: s,
  "data-testid": o = "tag-closable",
  disabled: l = !1,
  ...u
 }) {
  return (0, t.jsx)(a, {
   size: e,
   shape: i,
   ...u,
   "data-testid": o,
   appendEnd: (0, t.jsx)(n.f, {
    tabIndex: 0,
    variant: "ghost",
    size: e,
    onClick: s,
    asChild: !0,
    "data-testid": `${o}-close`,
    disabled: l,
    children: (0, t.jsx)(r.f, {})
   })
  })
 }, "G", 0, a])
}, 29246, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(888009),
  n = e.i(348629),
  i = e.i(190673),
  a = e.i(273289),
  s = e.i(453484),
  o = e.i(485111),
  l = e.i(346172),
  u = e.i(555767),
  c = e.i(462682),
  d = e.i(8570),
  f = e.i(997359),
  p = e.i(545380),
  g = e.i(22383);
 e.s(["f", 0, function(e) {
  let {
   autocompleteOptions: m,
   selectedEmails: h,
   errors: v,
   setErrors: _,
   "data-testid": b,
   customErrorFn: y,
   disabled: w,
   placeholder: x,
   showFieldMessage: E = !0,
   className: k,
   defaultTags: S,
   limit: A
  } = e, [I, D] = (0, t.useState)(S ?? []), [O, C] = (0, t.useState)(!1), [P, j] = (0, t.useState)("");
  (0, t.useEffect)(() => {
   h(I.map(e => e.email))
  }, [I]);
  let N = (0, g.f)({
    value: I,
    onChange: e => {
     let t = Number.isInteger(A) ? e.slice(0, A) : e;
     _(t.map((e, t) => e.email.length <= 0 || !e.email.includes("@") ? {
      message: "Please enter a valid email address",
      index: t
     } : y ? y(e, t) : void 0)), D(t)
    },
    delimiters: [",", ";", "	"],
    inputValue: P,
    onInputChange: e => {
     j(e), e.trim() && C(!0)
    },
    createTag: e => {
     let t = m?.find(t => t.email.toLowerCase() === e.toLowerCase());
     return t || {
      email: e,
      name: e,
      avatarUrl: null
     }
    },
    getTagKey: e => e.email
   }),
   M = (0, t.useMemo)(() => m ? m.filter(e => !I.some(t => e.email.toLowerCase() === t.email.toLowerCase())) : [], [I, m]),
   R = (0, t.useCallback)(e => {
    let t = (0, c.f)(e.email.toLowerCase(), P.toLowerCase()),
     r = 0;
    e.name && (r = (0, c.f)(e.name, P));
    let n = Math.max(t, r);
    return n < .1 ? 0 : n
   }, [P]),
   T = (0, t.useCallback)(e => e.email, []),
   U = (0, t.useCallback)(e => {
    if (A && I.length + e.length > A) {
     _([{
      message: `You can only add up to ${A} tags`,
      index: I.length
     }]), j("");
     return
    }
    D(t => [...t, e]), j("")
   }, [I, A]),
   z = (0, p.f)({
    text: P,
    open: O,
    onOpenChange: C,
    options: M,
    getOptionKey: T,
    getOptionScore: R,
    onInsert: U
   }),
   L = v.find(e => void 0 !== e);
  return (0, r.jsxs)(o.n, {
   className: "-mt-2 w-full",
   children: [(0, r.jsxs)(i.F, {
    open: O && z.options.length > 0,
    onOpenChange: C,
    children: [(0, r.jsx)(i.g, {
     asChild: !0,
     children: (0, r.jsx)(o.I, {
      asChild: !0,
      children: (0, r.jsx)(l.o, {
       className: k,
       showDisabledState: !1,
       children: (0, r.jsxs)(l.O, {
        ...N.root.getProps({}),
        children: [N.tags.map(({
         data: e,
         getProps: t,
         removeButton: i
        }, s) => {
         let o = v.find(e => e?.index === s),
          {
           key: l,
           ...u
          } = t({});
         return (0, r.jsxs)(f.d, {
          ...u,
          size: "sm",
          color: o ? "red" : "gray",
          "aria-invalid": !!o,
          "aria-describedby": [`${u.id}error`, u["aria-describedby"]].join(" "),
          "data-testid": `${b??"email-tag-input"}-tag`,
          children: [(0, r.jsx)(f.H, {
           asChild: !0,
           children: (0, r.jsx)(a.E, {
            name: e.name ?? e.email,
            imageUrl: e.avatarUrl
           })
          }), (0, r.jsx)(f.w, {
           "data-testid": `${b??"email-tag"}-${e.name||e.email}-label`,
           children: e.name ?? e.email
          }), (0, r.jsx)(f.H, {
           ...i.getProps({}),
           "data-interactive": !0,
           "data-testid": `${b??"email-tag"}-${e.name||e.email}-remove`,
           children: (0, r.jsx)(n.f, {})
          }), o && (0, r.jsx)("span", {
           className: "sr-only",
           id: `${u.id}error`,
           children: o.message
          })]
         }, l)
        }), (0, r.jsx)(l.H, {
         "data-testid": b ?? "email-tag-input",
         autoFocus: !0,
         placeholder: I.length <= 0 ? x ?? "Type email addresses here" : void 0,
         "aria-label": "Add users by email address",
         inputMode: "email",
         "data-1p-ignore": "true",
         "data-lpignore": "true",
         "data-form-type": "other",
         autoComplete: "off",
         disabled: w || !!(A && I.length >= A),
         ...N.input.getProps(z.input.getProps({}))
        })]
       })
      })
     })
    }), (0, r.jsx)(i.c, {
     className: "z-10",
     sideOffset: 8,
     onOpenAutoFocus: e => {
      e.preventDefault()
     },
     align: "start",
     asChild: !0,
     children: (0, r.jsx)(u.D, {
      ...z.listbox.getProps({}),
      elevated: !0,
      asChild: !0,
      children: (0, r.jsxs)(d.u, {
       children: [(0, r.jsx)(d.N, {
        className: (0, s.P)("w-[min(var(--radix-popper-available-width),var(--radix-popper-anchor-width))]", "max-h-[min(300px,var(--radix-popper-available-height))]"),
        children: z.options.map(({
         getProps: e,
         data: n
        }) => {
         let {
          key: i,
          ...s
         } = e({});
         return (0, t.createElement)(u.E, {
          ...s,
          key: i,
          appendStart: (0, r.jsx)(a.E, {
           size: "xs",
           imageUrl: n.avatarUrl,
           name: n.name ?? n.email
          })
         }, n.name ? (0, r.jsxs)(r.Fragment, {
          children: [(0, r.jsxs)("span", {
           children: [n.name, " "]
          }), (0, r.jsx)("span", {
           className: "font-normal text-subtle",
           children: n.email
          })]
         }) : (0, r.jsx)("span", {
          children: n.email
         }))
        })
       }), (0, r.jsx)(d.V, {
        orientation: "vertical",
        children: (0, r.jsx)(d.Y, {})
       })]
      })
     })
    })]
   }), (L || E) && (0, r.jsxs)(o.T, {
    className: "gap-2",
    children: [L ? (0, r.jsx)(o.E, {
     children: L?.message
    }) : null, E && (0, r.jsx)(o.H, {
     "data-testid": "channel-invite-modal-field-description",
     children: "Enter one or more email addresses, separated by a comma, and then press Return or Enter."
    })]
   })]
  })
 }])
}, 872004, e => {
 "use strict";
 var t = e.i(439943);
 e.s(["f", () => t.f])
}, 208283, e => {
 "use strict";
 var t = e.i(890982);
 e.s(["f", () => t.f])
}, 834873, e => {
 "use strict";
 var t = e.i(600884);
 e.s(["f", () => t.f])
}, 329358, e => {
 "use strict";
 var t = e.i(920202);
 e.s(["f", () => t.f])
}, 576655, e => {
 "use strict";
 var t = e.i(824077);
 e.s(["f", () => t.f])
}, 315634, e => {
 "use strict";
 var t = e.i(69083);
 e.s(["f", () => t.f])
}, 96932, e => {
 "use strict";
 var t = e.i(413508);
 e.s(["f", () => t.f])
}, 757319, e => {
 "use strict";
 var t = e.i(505224);
 e.s(["f", () => t.f])
}, 620368, e => {
 "use strict";
 var t = e.i(952489);
 e.s(["f", () => t.f])
}, 645646, e => {
 "use strict";
 var t = e.i(279719);
 e.s(["f", () => t.f])
}, 701746, e => {
 "use strict";
 var t = e.i(173629);
 e.s(["f", () => t.f])
}, 656612, e => {
 "use strict";
 var t = e.i(745978);
 e.s(["f", () => t.f])
}, 619946, e => {
 "use strict";
 var t = e.i(426369);
 e.s(["f", () => t.f])
}, 860887, e => {
 "use strict";
 var t = e.i(838413);
 e.s(["f", () => t.f])
}, 590643, e => {
 "use strict";
 e.i(395378), e.i(35021), e.i(710963), e.i(829458), e.i(53731), e.s([])
}, 794679, 614993, 670316, 272428, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524),
  n = e.i(829458);
 e.i(713098);
 var i = e.i(336320),
  a = e.i(472293),
  s = e.i(442914),
  o = e.i(395378);
 async function l({
  userId: e,
  deviceUuid: t,
  appName: r,
  appVersion: n
 }) {
  let a = (0, o.getOneSignalSingleton)(),
   s = e.toString();
  await a.login(s), a.User.addTag(s, "1"), a.User.addTag("app-version", `${r}@${n}`), i.f.send('oneSignal.User.PushSubscription.addEventListener("change")');
  let c = e => {
   let r = e.current.id;
   i.f.state("playerId", r), u(r, t)
  };
  return a.User.PushSubscription.addEventListener("change", c), u(a.User.PushSubscription.id, t), () => {
   i.f.send('oneSignal.User.PushSubscription.removeEventListener("change")'), a.User.PushSubscription.removeEventListener("change", c)
  }
 }

 function u(e, t) {
  e && (0, a.YK)({
   body: {
    player_id: e,
    device_uuid: t,
    os: (0, s.G)() || "web"
   }
  })
 }
 class c extends Error {
  name = "MissingUserIdForPushNotificationsError";
  message = "User ID is required when initializing push notifications"
 }
 e.s(["f", 0, function({
  userId: e,
  deviceUuid: a,
  appName: s,
  appVersion: o,
  onError: u,
  oneSignalConfig: d
 }) {
  let [f, p] = (0, r.useState)(!1), g = (0, r.useCallback)(() => {
   p(!0)
  }, []);
  return ((0, r.useEffect)(() => {
   if (!e) {
    let e = new c;
    i.f.error("missing user id for push notifications", e), u(e)
   }
  }, [e]), (0, r.useEffect)(() => {
   if (!f || !e) return;
   let t = (async () => {
    try {
     return i.f.send("watch for connection changes"), await l({
      userId: e,
      deviceUuid: a,
      appName: s,
      appVersion: o
     })
    } catch (e) {
     i.f.error("error watching for connection changes", e), u(e instanceof Error ? e : Error(String(e)))
    }
   })();
   return () => {
    t.then(e => e?.())
   }
  }, [f, e, a, s, o, u]), e) ? (0, t.jsx)(n.OneSignalPushNotifications, {
   oneSignalConfig: d,
   onError: u,
   onInitialized: g
  }) : null
 }], 614993);
 var d = e.i(377610),
  f = e.i(53731);

 function p({
  plans: e,
  subscription: t
 }) {
  var r, n;
  let i, a;
  return r = e, n = t, a = n?.plan_id, !!(i = r?.find(e => e.id === a)) && ("premium" === i.type || "reward" === i.type || "team" === i.type || "enterprise" === i.type)
 }
 let g = 864e5;

 function m({
  user: e,
  category: t
 }) {
  return e.notification_settings.some(e => e.category === t && !1 === e.push)
 }
 async function h({
  userId: e,
  deviceUuid: t
 }) {
  let r = (0, o.getOneSignalSingleton)();
  if (t) {
   let e = {
    device_uuid: t,
    os: (0, s.G)() || "web"
   };
   i.f.send("disablePushId", e);
   let r = await (0, a.Fj)({
    body: e
   });
   if (r.error) throw i.f.error("error from disablePushId", r.error), new v(r.response, r.error.code, r.error.message)
  }
  if (e) try {
   r.User.addTag(e.toString(), "0")
  } catch (e) {
   i.f.error("error adding userid tag to 0", e)
  }
 }
 class v extends Error {
  response;
  code;
  errorMessage;
  name = "CloseConnectionError";
  constructor(e, t, r) {
   super(`[${t??"000"}] ${r??"Unknown error"}`), this.response = e, this.code = t, this.errorMessage = r
  }
 }
 let _ = {
  WITHIN_TEMPORARILY_OPT_OUT_PERIOD: "within_temporarily_opt_out_period",
  PERMANENTLY_OPTED_OUT: "permanently_opted_out",
  USER_DENIED_TEMPORARILY: "user_denied_temporarily",
  USER_DISMISSED: "user_dismissed",
  USER_GRANTED: "user_granted",
  USER_DENIED_PERMANENTLY: "user_denied_permanently",
  BROWSER_ALREADY_OPTED_IN: "browser_already_opted_in",
  BROWSER_ALREADY_OPTED_OUT: "browser_already_opted_out",
  MISSING_INPUT_DATA: "missing_input_data",
  BROWSER_BLOCKED: "browser_blocked",
  DISABLED: "disabled"
 };

 function b(e, t) {
  let r = w(e),
   n = Date.now() + t;
  x().setItem(r, String(n)), i.f.state("temporarily wait until", new Date(n).toUTCString())
 }

 function y(e) {
  let t, r, n = (t = w(e), (r = x().getItem(t)) ? Number(r) : null);
  return !!n && n > Date.now()
 }

 function w(e) {
  return `PUSH_NOTIFICATIONS_WAIT_UNTIL-${e}`
 }

 function x() {
  return window.localStorage
 }
 e.s(["f", 0, _], 670316);
 class E extends Error {
  name = "UserDataIsNotReadyError"
 }
 class k extends Error {
  name = "FailedToUpdateNotificationSettingError"
 }
 e.s(["f", 0, function({
  user: e,
  plans: t,
  subscription: n,
  category: s,
  oneSignalConfig: o
 }) {
  let {
   canPushNotifications: l,
   canAskUserForPermission: u,
   requestPermission: c
  } = (0, f.useManagePushNotificationsPermission)(o), v = (0, r.useCallback)(async r => {
   if (!e || !t || !n) throw new E("user, plans, subscription");
   m({
    user: e,
    category: s
   }) || p({
    plans: t,
    subscription: n
   }) || "default" === (0, d.f)(o) && b(e.id, r)
  }, [e, t, n, s, o]), S = (0, r.useCallback)(async ({
   openPrompt: r,
   waitAtLeastMs: l = g,
   telemetry: u
  }) => {
   if (!e || !t || !n) return {
    userOptedIn: !1,
    reason: _.MISSING_INPUT_DATA
   };
   if (y(e.id)) return {
    userOptedIn: !1,
    reason: _.WITHIN_TEMPORARILY_OPT_OUT_PERIOD
   };
   if (m({
     user: e,
     category: s
    })) return {
    userOptedIn: !1,
    reason: _.PERMANENTLY_OPTED_OUT
   };
   let f = (0, d.f)(o);
   if ("default" !== f) {
    let e = "granted" === f;
    return {
     userOptedIn: e,
     reason: e ? _.BROWSER_ALREADY_OPTED_IN : _.BROWSER_ALREADY_OPTED_OUT
    }
   }
   let h = p({
    plans: t,
    subscription: n
   });
   u?.onPromptShown?.();
   let v = await r({
    canPermanentlyOptOut: h
   });
   if (null === v) return {
    userOptedIn: !1,
    reason: _.USER_DISMISSED
   };
   if (v) return u?.onUserGranted?.(), {
    userOptedIn: !0,
    reason: await c() ? _.USER_GRANTED : _.BROWSER_BLOCKED
   };
   if (h) {
    u?.onUserDenied?.({
     permanently: !0
    });
    let e = await (0, a.MX)({
     body: {
      updates: JSON.stringify([{
       category: s,
       channel: "push",
       opt_in: !1
      }])
     }
    });
    if (e.error) throw i.f.error("Failed to update notification setting", e.error), new k(e.error.message)
   } else u?.onUserDenied?.({
    permanently: !1
   }), b(e.id, l);
   return {
    userOptedIn: !1,
    reason: h ? _.USER_DENIED_PERMANENTLY : _.USER_DENIED_TEMPORARILY
   }
  }, [e, t, n, s, c, o]), A = (0, r.useCallback)(() => {
   if (e?.id) {
    let t;
    t = w(e.id), x().removeItem(t), i.f.state("temporarily wait until", null)
   }
  }, [e]), I = (0, r.useCallback)(async t => {
   e?.id && await h({
    userId: e.id,
    deviceUuid: t
   })
  }, [e]);
  return e?.id && t?.length && n ? m({
   user: e,
   category: s
  }) ? {
   ready: !0,
   canPushNotifications: !1,
   canAskUserForPermission: !1,
   requestPermission: S,
   denyPermissionTemporarily: v,
   deleteLocalData: A,
   closePushNotificationsConnection: I
  } : u ? y(e.id) ? {
   ready: !0,
   canPushNotifications: !1,
   canAskUserForPermission: !1,
   requestPermission: S,
   denyPermissionTemporarily: v,
   deleteLocalData: A,
   closePushNotificationsConnection: I
  } : {
   ready: !0,
   canPushNotifications: !1,
   canAskUserForPermission: !0,
   requestPermission: S,
   denyPermissionTemporarily: v,
   deleteLocalData: A,
   closePushNotificationsConnection: I
  } : {
   ready: !0,
   canPushNotifications: l,
   canAskUserForPermission: !1,
   requestPermission: S,
   denyPermissionTemporarily: v,
   deleteLocalData: A,
   closePushNotificationsConnection: I
  } : {
   ready: !1,
   canPushNotifications: !1,
   canAskUserForPermission: !1,
   requestPermission: S,
   denyPermissionTemporarily: v,
   deleteLocalData: A,
   closePushNotificationsConnection: I
  }
 }], 272428), e.s([], 794679)
}, 733026, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(146524),
  n = e.i(165123);
 let i = (0, r.lazy)(() => e.A(792710).then(e => ({
  default: e.RenameFolderModal
 })));
 async function a(e) {
  let r = async ({
   done: r
  }) => (0, t.jsx)(i, {
   ...e,
   done: r
  });
  return (0, n.G)(r)
 }
 e.s(["f", 0, a])
}, 922945, 270641, 851283, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(316057),
  n = e.i(491969),
  i = e.i(215435),
  a = e.i(899824),
  s = e.i(592116),
  o = e.i(146524),
  l = e.i(75190),
  u = e.i(562208),
  c = e.i(822273);

 function d(e) {
  let t = e.owner.email,
   r = e.non_member_shared_groups ?? [];
  return [...(e.shared_groups ?? []).filter(e => {
   let {
    group: r
   } = e;
   return 1 !== r.member_count || !r.dm_name || t !== r.owner?.email
  }), ...r]
 }

 function f(e) {
  let t = window.location.origin,
   r = new URL(`/${u.H.CONVERSATION_PAGE}/${e}`, t);
  return r.searchParams.append("utm_source", "copy_url"), r.toString()
 }

 function p(e) {
  if (e?.link_share?.scope === "public") return i.EQ.Public;
  if (e?.link_share?.scope === "workspace") return i.EQ.Workspace;
  if (!e?.owner) return i.EQ.Private;
  let t = d(e),
   r = (e.shared_emails?.length ?? 0) > 0,
   n = (e.non_member_shared_groups?.length ?? 0) > 0;
  return r || t.length > 0 || n ? i.EQ.Restricted : i.EQ.Private
 }

 function g(e) {
  let {
   data: t
  } = (0, c.t)(e ?? "", ["permissions", "link_share", "shared_emails", "shared_groups", "non_member_shared_groups", "owner"]);
  return {
   canShare: !!t?.permissions?.share,
   scope: p(t)
  }
 }
 e.s(["f", 0, d], 270641), e.s(["h", 0, p, "d", 0, f, "f", 0, g], 851283), e.s(["f", 0, function(e, u = "conversationPage", c) {
  let d = (0, s.r)("global-header"),
   {
    scope: p
   } = g(c?.scope === void 0 ? e : void 0),
   m = c?.scope === void 0 ? p : c.scope ?? void 0;
  return (0, o.useCallback)(() => {
   if (!e) return !1;
   let s = f(e),
    o = (0, l.y)(s);
   return (0, r.w)(), o ? ((0, r.a)((0, t.jsx)(n.r, {
    description: d("copy_link.success"),
    altText: d("copy_link.success"),
    showCloseIcon: !0
   })), (0, a.z)((0, i.pN)({
    Scope: m,
    Location: u
   }))) : (0, r.a)((0, t.jsx)(n.F, {
    description: d("copy_link.error")
   })), o
  }, [e, m, d, u])
 }], 922945)
}, 328509, e => {
 "use strict";
 var t = e.i(376217);
 e.s(["f", 0, function() {
  let e = (0, t.d)().getQueryData(["workspace"]);
  return {
   isPublicChannelsBlocked: e?.workspace?.settings.block_workspace_public_channel_display,
   isPrivateChannelsBlocked: e?.workspace?.settings.block_private_channel_display
  }
 }])
}, 89728, e => {
 "use strict";
 var t = e.i(146524);
 let r = "share-suggestion-person-",
  n = "share-suggestion-group-",
  i = "slack-suggestion-channel-";
 e.s(["j", 0, n, "c", 0, r, "d", 0, "share-suggestions-listbox", "M", 0, "slack-suggestions-listbox", "G", 0, i, "Z", 0, function(e) {
  return `${n}${e}`
 }, "$", 0, function(e) {
  return `${r}${e}`
 }, "L", 0, function(e) {
  return `${i}${e}`
 }, "Y", 0, function({
  isOpen: e,
  onSelect: r,
  onClose: n,
  listboxId: i
 }) {
  let [a, s] = (0, t.useState)(null), [o, l] = (0, t.useState)([]), u = (0, t.useCallback)(e => {
   l(t => t.length === e.length && t.every((t, r) => t === e[r]) ? t : e)
  }, []), c = (0, t.useRef)(a);
  c.current = a;
  let d = (0, t.useRef)(o);
  d.current = o, (0, t.useEffect)(() => {
   s(null)
  }, [o]), (0, t.useEffect)(() => {
   e || s(null)
  }, [e]);
  let f = (0, t.useCallback)(t => {
   let i = d.current;
   if (e && 0 !== i.length) {
    if ("ArrowDown" === t.key) {
     t.preventDefault(), t.stopPropagation(), s(e => {
      if (!e || !i.includes(e)) return i[0] ?? null;
      let t = i.indexOf(e);
      return i[Math.min(t + 1, i.length - 1)] ?? e
     });
     return
    }
    if ("ArrowUp" === t.key) {
     t.preventDefault(), t.stopPropagation(), s(e => {
      if (!e || !i.includes(e)) return i[i.length - 1] ?? null;
      let t = i.indexOf(e);
      return i[Math.max(t - 1, 0)] ?? e
     });
     return
    }
    if ("Enter" === t.key) {
     let e = c.current;
     e && i.includes(e) && (t.preventDefault(), t.stopPropagation(), r(e), s(null));
     return
    }
    if ("Escape" === t.key && n) {
     t.preventDefault(), t.stopPropagation(), s(null), n();
     return
    }
   }
  }, [e, r, n]);
  return {
   highlightedId: a,
   setHighlightedId: s,
   setOptionIds: u,
   handleKeyDownCapture: f,
   comboboxInputProps: {
    role: "combobox",
    "aria-expanded": e && o.length > 0,
    "aria-controls": i,
    "aria-activedescendant": a ?? void 0,
    "aria-autocomplete": "list"
   }
  }
 }])
}, 148398, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(273289),
  n = e.i(224977),
  i = e.i(8570),
  a = e.i(197384),
  s = e.i(485566),
  o = e.i(832531),
  l = e.i(824504),
  u = e.i(592116),
  c = e.i(999265),
  d = e.i(146524),
  f = e.i(965296),
  p = e.i(534992),
  g = e.i(747899),
  m = e.i(704879),
  h = e.i(657034),
  v = e.i(538722),
  _ = e.i(282187);
 let b = (e, t) => e.user_id !== t?.user.id && !e.first_name && !e.last_name && !e.avatar_url;

 function y({
  viewer: e,
  user: n,
  isCurrentUser: i,
  onImpression: o
 }) {
  let l = (0, u.r)("conversation.live_viewers"),
   c = b(e, n),
   f = (0, v.N)(e.viewer_id),
   p = e.first_name || e.last_name || "",
   [g, m] = (0, d.useState)(!1),
   h = c ? l("anonymous_user") : i ? l("viewer_name_you", {
    name: p
   }) : p || "viewer";
  return (0, t.jsx)("div", {
   className: "relative flex justify-center -mr-1.5 transition-scale duration-100 hover:z-[6] hover:scale-105",
   children: (0, t.jsx)(a.f, {
    "data-testid": "live-viewer-tooltip",
    delayDuration: 0,
    caption: h,
    open: g,
    side: "bottom",
    onOpenChange: e => {
     m(e), e && o?.()
    },
    children: (0, t.jsx)("div", {
     className: "h-9 w-9 rounded-full flex items-center justify-center text-sm font-medium border-2 bg-default",
     style: {
      borderColor: f
     },
     children: c ? (0, t.jsx)(s.f, {
      size: 28
     }) : (0, t.jsx)(r.E, {
      size: "md",
      imageUrl: e.avatar_url,
      name: e.first_name || e.last_name,
      hideTooltip: !0
     })
    })
   })
  }, e.viewer_id)
 }
 e.s(["f", 0, function(e) {
  let {
   otid: r,
   excludedUserId: a
  } = e, {
   isLive: s
  } = (0, m.f)({
   otid: r
  }), v = (0, u.r)("conversation.live_viewers"), {
   atom: w
  } = (0, h.f)(g.k, r), x = (0, l.y)(w), {
   data: E
  } = (0, o.f)((0, p.G)()), {
   allViewers: k,
   socialBarViewers: S
  } = (0, d.useMemo)(() => {
   let e = Object.values(x).filter(e => e.user_id !== a),
    t = e.filter(e => b(e, E)).sort((e, t) => e.conn_time - t.conn_time),
    r = e.filter(e => !b(e, E)).filter((e, t, r) => t === r.findIndex(t => t.user_id === e.user_id)).sort((e, t) => e.conn_time - t.conn_time),
    n = [...[...r].reverse(), ...t].slice(0, 4);
   return {
    allViewers: [...r, ...t],
    socialBarViewers: n
   }
  }, [x, a, E]), A = k.length - 4, I = (0, d.useMemo)(() => (0, c.A)({
   delay: 3 * f.d
  }, () => {
   (0, _.i)()
  }), []);
  return s && (void 0 === a || 0 !== k.length) ? (0, t.jsx)("div", {
   className: "md:block hidden [-webkit-app-region:no-drag] mr-2",
   children: (0, t.jsxs)("div", {
    className: "flex items-center",
    children: [S.map(e => (0, t.jsx)(y, {
     viewer: e,
     user: E,
     isCurrentUser: e.user_id === E?.user.id,
     onImpression: I
    }, e.viewer_id)), A > 0 && (0, t.jsx)("div", {
     className: "h-9 flex items-center",
     children: (0, t.jsxs)(n.v, {
      onOpenChange: e => {
       e && (0, _.v)()
      },
      children: [(0, t.jsx)(n.J, {
       asChild: !0,
       children: (0, t.jsxs)("button", {
        "data-testid": "live-viewers-button",
        className: "z-5 w-9 h-9 bg-palette-gray-100 text-palette-gray-700 rounded-full cursor-pointer text-sm font-semibold\n            duration-200 flex items-center justify-center hover:z-[2] duration-100",
        children: ["+", A]
       })
      }), (0, t.jsx)(n.H, {
       container: document.body,
       children: (0, t.jsxs)(n.T, {
        className: "z-50 w-[240px] h-[260px]",
        children: [(0, t.jsx)("div", {
         className: "text-sm font-semibold text-palette-blue-900",
         children: v("total_viewers", {
          count: k.length
         })
        }), (0, t.jsxs)(i.u, {
         children: [(0, t.jsx)(i.N, {
          className: "w-full",
          children: (0, t.jsx)("div", {
           className: "flex flex-col gap-2 text-sm font-semibold h-[200px]",
           children: k.map(e => (0, t.jsxs)("div", {
            className: "flex flex-row gap-4 items-center",
            children: [(0, t.jsx)(y, {
             viewer: e,
             user: E,
             isCurrentUser: e.user_id === E?.user.id
            }), (0, t.jsx)("span", {
             children: b(e, E) ? v("anonymous_user") : e.user_id === E?.user.id ? v("viewer_name_you", {
              name: e.first_name || e.last_name
             }) : e.first_name || e.last_name
            })]
           }, e.viewer_id))
          })
         }), (0, t.jsx)(i.V, {
          orientation: "vertical",
          children: (0, t.jsx)(i.Y, {})
         })]
        })]
       })
      })]
     })
    })]
   })
  }) : null
 }])
}, 660532, 432317, e => {
 "use strict";
 var t = e.i(215435),
  r = e.i(536142);

 function n(e, t) {
  return void 0 === e.owner || e.owner.id !== t
 }

 function i(e, t) {
  return void 0 !== t && e.owner.id === t
 }

 function a(e) {
  return e.video_links && e.video_links.length > 0 || e.hls_videos && e.hls_videos.length > 0
 }

 function s(e) {
  let n = null;
  switch (e) {
   case r.Y:
    n = t.Mr.otterWeb;
    break;
   case "otter-next":
    n = t.Mr.otterNext;
    break;
   case "otter-iOS":
    n = t.Mr.otterIOS;
    break;
   case "otter-android":
    n = t.Mr.otterAndroid;
    break;
   case "otter-zoom-live":
    n = t.Mr.zoomLive;
    break;
   case "otter-zoom":
    n = t.Mr.zoomCloud;
    break;
   case "dropbox":
    n = t.Mr.dropbox;
    break;
   case "otter-zoom-webinar":
    n = t.Mr.zoomWebinar;
    break;
   case "nll-android":
    n = t.Mr.nllAndroid;
    break;
   case "dashboard":
   case "otter-dashboard":
    n = t.Mr.otterDashboard;
    break;
   case "otter-live":
    n = t.Mr.otterLive;
    break;
   case "zoom-sync":
    n = t.Mr.zoomSync;
    break;
   case "otter-va":
    n = t.Mr.otterVa;
    break;
   case "otter":
    n = t.Mr.otter;
    break;
   case "otter-google-meet":
    n = t.Mr.googleMeet;
    break;
   case "ringcentral":
    n = t.Mr.ringCentral;
    break;
   case "jenkins_upload":
    n = t.Mr.jenkinsUpload;
    break;
   case "jenkins_streaming":
    n = t.Mr.jenkinsStreaming;
    break;
   case "braze":
    n = t.Mr.braze;
    break;
   default:
    n = null
  }
  return n
 }
 e.s(["o", 0, a, "u", 0, s, "_", 0, i, "w", 0, n, "J", 0, function(e) {
  let t = /((?:https?:\/\/|www\.)[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_+.~#?&//=]*)?)/gi,
   r = [],
   n = e.split(/@\[(.*?)\]/g),
   i = !1;
  for (let e of n) {
   if (i) r.push({
    text: "@" + e.split("|")[2],
    decoration: "userMention"
   });
   else {
    let n = e.split(t),
     i = !1;
    for (let e of n) i ? r.push({
     text: e,
     link: 0 > e.indexOf("http://") && 0 > e.indexOf("https://") ? `http://${e}` : e,
     decoration: "link"
    }) : r.push({
     text: e
    }), i = !i
   }
   i = !i
  }
  return r
 }], 432317), e.i(167058);
 var o = e.i(228127),
  l = e.i(820585);
 e.s(["f", 0, function(e, r) {
  try {
   if (!e.otid) return null;
   let u = r?.user?.id,
    c = (0, l.f)().get(o.w),
    d = "live" === e.live_status ? "stream" : n(e, u) ? "sharedSpeech" : "otid",
    f = i(e, u) ? t.S6.all : e.can_edit ? t.S6.collaborate : e.can_comment ? t.S6.comment : t.S6.view,
    p = i(e, u) ? t.tE.owner : "public" === e.link_share.scope ? t.tE.sharedPublic : "workspace" === e.link_share.scope ? t.tE.sharedWorkspace : t.tE.sharedPrivate,
    g = c === e.otid ? t.MK.live : "ended" === e.live_status ? t.MK.finished : e.live_status ?? null,
    m = e.appid ? s(e.appid) : null,
    h = "import-inapp" === e.create_method ? t.HR.importInApp : e.create_method ? e.create_method : null,
    v = !1 === e.permissions.share && f === t.S6.collaborate || !0 === e.permissions.share;
   return {
    ConversationID: `${d}: ${e.otid}`,
    ConversationAuthorizationType: p,
    ConversationPermission: f,
    HasVideo: a(e) ?? void 0,
    LiveStatus: g ?? void 0,
    ConversationCreatedByApp: m ?? void 0,
    ConversationCreateMethod: h ?? void 0,
    can_share: v
   }
  } catch {
   return {}
  }
 }], 660532)
}, 282187, e => {
 "use strict";
 var t = e.i(215435),
  r = e.i(899824),
  n = e.i(660532);
 e.s(["l", 0, function(e) {
  let {
   speech: i,
   user: a,
   inputMethod: s
  } = e;
  if (!i) return;
  let o = (0, n.f)(i, a ? {
   user: a
  } : null);
  o && (0, r.z)((0, t.t6)({
   ...o,
   InputMethod: s
  }))
 }, "$", 0, function(e) {
  let {
   accessReason: n,
   liveStatus: i,
   uiElementID: a
  } = e;
  (0, r.z)((0, t.Tc)({
   AccessReason: n,
   LiveStatus: i,
   EntryPoint: t.l2.transcript,
   UIElementID: a
  }))
 }, "R", 0, function(e) {
  (0, r.z)((0, t.F$)({
   Type: e
  }))
 }, "L", 0, function(e) {
  (0, r.z)((0, t.F$)({
   Type: e
  }))
 }, "v", 0, function() {
  (0, r.z)((0, t.VY)({
   UIElementID: t.vw.liveViewersViewAllMembers
  }))
 }, "i", 0, function() {
  (0, r.z)((0, t.XS)())
 }, "w", 0, function(e) {
  let {
   speech: i,
   user: a,
   direction: s,
   inputMethod: o
  } = e;
  if (!i) return;
  let l = (0, n.f)(i, a ? {
   user: a
  } : null);
  l && (0, r.z)((0, t.R2)({
   ...l,
   Direction: s,
   InputMethod: o
  }))
 }, "j", 0, function(e) {
  let {
   speech: i,
   screen: a,
   user: s,
   outlineId: o
  } = e;
  if (!i) return;
  let l = (0, n.f)(i, s);
  l && (0, r.z)((0, t.ug)({
   ...l,
   OutlineID: o,
   Paywall: !1,
   Screen: a
  }))
 }, "_", 0, function(e) {
  let {
   speechOtid: n,
   currentRating: i
  } = e;
  (0, r.z)((0, t._4)({
   speechOTID: n,
   CurrentRating: !0 === i ? "positive" : !1 === i ? "negative" : void 0
  }))
 }, "G", 0, function(e) {
  (0, r.z)((0, t.VZ)({
   rate: e.newRate
  }))
 }, "H", 0, function(e) {
  let {
   speech: i,
   user: a,
   annotation: s,
   screen: o
  } = e;
  if (!i) return;
  let l = (0, n.f)(i, a ? {
   user: a
  } : null);
  l && (0, r.z)((0, t.i4)({
   ...l,
   Screen: o,
   Method: t.zp.noteColumn,
   NoteType: s.type,
   AnnotationUUID: s.uuid
  }))
 }, "m", 0, function() {
  (0, r.z)((0, t.VY)({
   Screen: t.Uc.conversation,
   UIElementID: t.vw.nudgeLimitedConvo,
   UIInteractionType: t.iJ.primaryActivate
  }))
 }, "E", 0, function(e) {
  let {
   speech: i,
   user: a,
   annotation: s,
   screen: o
  } = e;
  if (!i) return;
  let l = (0, n.f)(i, a ? {
   user: a
  } : null);
  l && (0, r.z)((0, t.iH)({
   ...l,
   Paywall: !1,
   Screen: o,
   NoteType: t.NW.highlight,
   Method: t.zp.noteColumn,
   AnnotationUUID: s.uuid
  }))
 }, "F", 0, function(e) {
  let {
   speech: i,
   user: a,
   annotation: s,
   screen: o,
   willHide: l
  } = e;
  if (!i) return;
  let u = (0, n.f)(i, a ? {
   user: a
  } : null);
  u && (0, r.z)((l ? t.LK : t.Ms)({
   ...u,
   Method: t.zp.noteColumn,
   NoteType: s.type,
   uuid: s.uuid,
   Screen: o
  }))
 }, "A", 0, function(e) {
  let {
   speech: i,
   user: a,
   annotation: s,
   screen: o
  } = e;
  if (!i) return;
  let l = (0, n.f)(i, a ? {
   user: a
  } : null);
  l && (0, r.z)((0, t.mn)({
   ...l,
   Method: t.zp.noteColumn,
   NoteType: s.type,
   uuid: s.uuid,
   Screen: o
  }))
 }, "O", 0, function() {
  (0, r.z)((0, t.VY)({
   Name: "transcriptBlockEdit",
   Screen: t.Uc.conversation,
   UIInteractionType: t.iJ.primaryActivate
  }))
 }, "M", 0, function(e) {
  let {
   speech: i,
   user: a,
   metrics: s
  } = e;
  if (!i) return;
  let o = (0, n.f)(i, a ? {
   user: a
  } : null);
  o && (0, r.z)((0, t.VE)({
   ...o,
   ...s
  }))
 }, "S", 0, function(e) {
  let {
   speech: i,
   user: a,
   imageSource: s
  } = e;
  if (!i) return;
  let o = (0, n.f)(i, a ? {
   user: a
  } : null);
  o && (0, r.z)((0, t.fq)({
   ...o,
   ImageSource: s
  }))
 }])
}, 877321, e => {
 "use strict";
 var t = e.i(472293);
 async function r(e, r) {
  let n = await (0, t.pV)({
   query: {
    folder_id: e,
    speech_metadata: !0,
    page_size: 12,
    ...r ? {
     last_load_speech_id: r.lastLoadSpeechId
    } : {}
   }
  });
  if (n.data) return n.data;
  throw n.error
 }
 e.s(["f", 0, function(e) {
  return {
   queryKey: ["folderDetail", e],
   queryFn: ({
    pageParam: t
   }) => r(e, t),
   initialPageParam: null,
   getNextPageParam: e => {
    if (!e.end_of_list) return e.last_load_speech_id ? {
     lastLoadSpeechId: e.last_load_speech_id
    } : void 0
   },
   select: e => ({
    speechList: e.pages.flatMap(e => e.speeches)
   }),
   refetchOnMount: !0,
   staleTime: 0
  }
 }])
}, 960135, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(469171);
 let n = ["channels_lite"];

 function i(e = {}, {
  useOptimizedSerializer: r = !1,
  useOptimizedGroupList: a = !1
 } = {}) {
  return {
   ...e,
   queryKey: n,
   queryFn: async () => (await (0, t.pK)({
    query: {
     use_optimized_group_list: a,
     use_optimized_serializer: r,
     simple_group: !0
    },
    throwOnError: !0
   })).data
  }
 }
 e.s(["I", 0, i, "O", 0, n, "s", 0, function(e = {}) {
  return i(e, {
   useOptimizedSerializer: (0, r.g)("list_groups_serializer_optimization_experiment", "enabled"),
   useOptimizedGroupList: (0, r.g)("list_groups_get_group_list_optimization_experiment", "enabled")
  })
 }])
}, 730266, e => {
 "use strict";
 var t = e.i(472293);
 let r = ["channels"];
 e.s(["f", 0, function(e = {}) {
  return {
   ...e,
   queryKey: r,
   queryFn: async () => (await (0, t.pK)({
    query: {
     simple_group: !0
    },
    throwOnError: !0
   })).data
  }
 }])
}, 899577, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(491482),
  n = e.i(894930);
 e.s(["f", 0, ({
  onSuccess: e,
  onError: i
 } = {}) => (0, r.f)({
  mutationFn: async ({
   otid: e
  }) => (await (0, t.Ji)({
   query: {
    userid: Number(n.x.userid)
   },
   body: {
    otid: e
   },
   throwOnError: !0
  })).data,
  onSuccess: e,
  onError: i
 })])
}, 810803, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(491482),
  n = e.i(376217);
 e.s(["f", 0, ({
  onSuccess: e,
  onError: i
 }) => {
  let a = (0, n.d)();
  return (0, r.f)({
   mutationFn: async ({
    calendar_meeting_id: e,
    settings: r
   }) => (await (0, t.Ul)({
    query: {
     calendar_meeting_id: e
    },
    body: r,
    throwOnError: !0
   })).data,
   onMutate: async ({
    calendar_meeting_id: e,
    settings: t
   }) => {
    await a.cancelQueries({
     queryKey: ["my_agenda"]
    });
    let r = a.getQueriesData({
     queryKey: ["my_agenda"]
    });
    return a.setQueriesData({
     queryKey: ["my_agenda"]
    }, r => r ? {
     ...r,
     agenda_items: r.agenda_items.map(r => {
      if (r.id.toString() !== e) return r;
      let n = {
       ...r,
       ...t
      };
      if (t?.meeting_direct_shares) {
       let e = t.meeting_direct_shares;
       n.meeting_direct_shares = (r.meeting_direct_shares ?? []).map(t => {
        let r = e.find(e => e.user_email === t.user_email);
        return r ? {
         ...t,
         permission: r.permission
        } : t
       }).filter(e => "deleted" !== e.permission)
      }
      if (t?.meeting_share_groups) {
       let e = t.meeting_share_groups;
       n.meeting_groups = (r.meeting_groups ?? []).map(t => {
        let r = e.find(e => e.group_id === t.group_id);
        return r ? {
         ...t,
         permission: r.permission
        } : t
       }).filter(e => "deleted" !== e.permission)
      }
      return n
     })
    } : r), {
     previousData: r
    }
   },
   onError: (e, t, r) => {
    if (r?.previousData)
     for (let [e, t] of r.previousData) a.setQueryData(e, t);
    i?.(e)
   },
   onSuccess: async () => {
    await a.invalidateQueries({
     queryKey: ["my_agenda"]
    }), e?.()
   }
  })
 }])
}, 16514, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(965296);
 let n = r.I,
  i = r.I,
  a = ["trash", "list"];
 e.s(["f", 0, function() {
  return {
   queryKey: a,
   queryFn: async () => (await (0, t.lv)({
    throwOnError: !0
   })).data,
   staleTime: n,
   refetchInterval: i
  }
 }])
}, 776036, e => {
 "use strict";
 var t = e.i(472293);
 e.s(["f", 0, function(e = {}, r = {}) {
  let {
   filter_joined_only: n = !1,
   exclude_joined: i = !0,
   return_max_limit: a,
   include_groups_without_messages: s
  } = e, o = "return_max_limit" in e ? a : 20, l = {
   filter_joined_only: n,
   exclude_joined: i,
   ...void 0 !== o && {
    return_max_limit: o
   },
   ...void 0 !== s && {
    include_groups_without_messages: s
   }
  };
  return {
   ...r,
   queryKey: ["workspace_public_groups", l],
   queryFn: async () => {
    let e = await t.eu({
     query: l
    });
    if (e.data?.status === "OK") return e.data;
    throw e.error
   }
  }
 }])
}, 704879, e => {
 "use strict";
 e.i(167058);
 var t = e.i(562022),
  r = e.i(822273),
  n = e.i(238523);
 e.s(["f", 0, function(e) {
  let {
   otid: i,
   isDisabled: a
  } = e, {
   data: s
  } = (0, r.t)(i, ["live_status", "speech_processing_state"], {
   enabled: !!i && !a
  }), o = (0, t.useRecorderRecordingLiveStatus)({
   otid: i
  }), l = o?.isLive, u = null != l ? l ? "live" : "none" : s?.live_status;
  return {
   isLive: (0, n.r)(s, {
    isAdhocRecordingLive: l
   }),
   liveStatus: u
  }
 }])
}, 177324, 931393, e => {
 "use strict";
 e.i(590643);
 var t = e.i(626038),
  r = e.i(469171);
 e.s(["f", 0, function(e) {
  return (0, r.f)("rollout-push-notifications-2026-07") && (0, t.isOneSignalEnabled)(e)
 }], 177324);
 var n = e.i(146524),
  i = e.i(337602),
  a = e.i(894930);
 e.s(["f", 0, function() {
  let e = (0, i.useConfig)("ONESIGNAL_APP_ID"),
   t = (0, i.useConfig)("ONESIGNAL_ENABLED"),
   r = (0, i.useConfig)("ONESIGNAL_SAFARI_WEB_ID");
  return (0, n.useMemo)(() => ({
   appId: e,
   enabled: (0, a.h)(t),
   safariWebId: r
  }), [e, t, r])
 }], 931393)
}, 339169, e => {
 "use strict";
 var t = e.i(832531),
  r = e.i(565729);
 e.s(["f", 0, function() {
  let {
   isLoading: e,
   data: n
  } = (0, t.f)((0, r.f)());
  return {
   isLoading: e,
   subscription: n
  }
 }])
}, 606339, 461006, 482427, e => {
 "use strict";
 var t = e.i(592116),
  r = e.i(146524),
  n = e.i(888009);

 function i(e, t) {
  return "" !== t && e.includes(t) ? e.split(t).map((e, r) => (0, n.jsxs)("span", {
   children: [r > 0 && (0, n.jsx)("span", {
    className: "font-semibold",
    children: t
   }), e]
  }, r)) : e
 }
 e.s(["f", 0, i], 461006), e.s(["f", 0, function(e) {
  let {
   translationKey: n = "shared/workspace.autoshare",
   workspace: a,
   autoshareOptions: s,
   boldDomains: o = !1
  } = e, l = (0, t.r)(n), u = (0, t.B)(), c = (0, r.useMemo)(() => (a?.domains ?? []).filter(e => e.is_verified), [a?.domains]), d = (0, r.useMemo)(() => c?.length ? u.list(c.map(e => `@${e.domain}`), {
   type: "disjunction"
  }) : "", [c, u]);
  return {
   formattedAutoshareOptions: (0, r.useMemo)(() => s.map(e => {
    let t = l(`options.${e}.label`, {
     numDomains: c?.length ?? 0,
     domainOrList: d
    });
    return {
     value: e,
     label: o ? i(t, d) : t,
     description: l.has(`options.${e}.description`) ? l(`options.${e}.description`, {
      numDomains: c?.length ?? 0,
      domainOrList: d
     }) : void 0
    }
   }), [c, s, d, o, l])
  }
 }], 606339);
 var a = e.i(143364),
  s = e.i(439927);
 let o = [s.f.ALL, s.f.DOMAIN, s.f.WORKSPACE, s.f.USER_GROUP, s.f.OFF],
  l = (e, {
   hasWorkspace: t,
   hasVerifiedDomains: r
  }) => {
   switch (e) {
    case s.f.ALL:
     return !0;
    case s.f.DOMAIN:
     return r;
    case s.f.WORKSPACE:
    case s.f.USER_GROUP:
     return t;
    case s.f.OFF:
     return !0;
    default:
     return !1
   }
  },
  u = (e, {
   shareToDomainOnly: t,
   autoShareToAllAllowed: r,
   autoShareToDomainAllowed: n,
   autoShareToWorkspaceAllowed: i
  }) => {
   switch (e) {
    case s.f.ALL:
     return !t && r;
    case s.f.DOMAIN:
     return n;
    case s.f.WORKSPACE:
     return i;
    case s.f.USER_GROUP:
     return !1;
    case s.f.OFF:
     return !0;
    default:
     return !1
   }
  };
 e.s(["L", 0, function(e) {
  return (t, r) => t === s.f.OFF || (null == e ? l(t, r) : e.includes(t))
 }, "f", 0, function(e) {
  let {
   workspace: t,
   filters: r
  } = e, {
   defaultFilter: n = !0,
   settingsFilter: i = !1,
   customFilter: s
  } = r ?? {}, c = t?.domains ?? [], d = t?.settings, f = !!t, p = c.some(e => e.is_verified), {
   share_to_domain_only: g = !1,
   auto_share_to_all_allowed: m = !0,
   auto_share_to_domain_allowed: h = !0,
   auto_share_to_workspace_allowed: v = !0
  } = d ?? {}, _ = (0, a.G)([n && l, i && u, s]);
  return o.filter(e => {
   for (let t of _)
    if (!t(e, {
      hasWorkspace: f,
      hasVerifiedDomains: p,
      shareToDomainOnly: g,
      autoShareToAllAllowed: m,
      autoShareToDomainAllowed: h,
      autoShareToWorkspaceAllowed: v
     })) return !1;
   return !0
  })
 }], 482427)
}, 538722, e => {
 "use strict";

 function t(e) {
  let t = 5381,
   r = e.length;
  for (; r;) t = 33 * t ^ e.charCodeAt(--r);
  return t >>> 0
 }
 let r = ["#DE350B", "#FF5029", "#9912B1", "#A947BB", "#6A51FC", "#8A78F0", "#008000", "#15A234", "#007FAA", "#2997BC", "#3455DB", "#5873E4", "#DA540B", "#DE773F", "#574E4E", "#696969"],
  n = ["#CD2A20", "#C98208", "#50B428", "#6107D8", "#BD2386", "#515E71"];

 function i(e, r, n = 0) {
  let a = (Math.abs(t(e)) + n) % r.length;
  return r[a] ?? r[0] ?? "#DE350B"
 }
 e.s(["N", 0, function(e) {
  return i(e, r)
 }, "H", 0, t, "U", 0, function(e, t = 0) {
  return i(e, n, t)
 }, "D", 0, function({
  permission: e,
  rtmsEnabled: t = !1
 }) {
  let r = ["webinar_token", "meeting_token", "meeting", "recording", "user"];
  return t && r.push("rtms"), r.every(t => e.includes(t))
 }])
}, 175103, e => {
 "use strict";
 var t = e.i(917937);
 let r = [
  ["conversations"], t.K, t.L
 ];
 e.s(["f", 0, function(e, t) {
  for (let n of r) e.setQueriesData({
   queryKey: n
  }, e => void 0 === e ? e : function(e, t) {
   let r = e => e.otid !== t;
   return Array.isArray(e) ? e.filter(r) : e && "object" == typeof e && Array.isArray(e.pages) ? {
    ...e,
    pages: e.pages.map(e => e.speeches ? {
     ...e,
     speeches: e.speeches.filter(r)
    } : e)
   } : e
  }(e, t)), e.invalidateQueries({
   queryKey: n
  })
 }])
}, 196897, e => {
 "use strict";
 let t = 20;

 function r(e, t) {
  return [e, t].filter(Boolean).join(" ") || null
 }

 function n(e) {
  return "object" == typeof e && null !== e && "type" in e && ("contact" === e.type || "user" === e.type)
 }

 function i(e) {
  return n(e) ? r(e.first_name, e.last_name) ?? e.email ?? "" : e.name ?? ""
 }
 let a = (e, t) => i(e).localeCompare(i(t));

 function s(e, t, n, i, a) {
  let s = t.toLowerCase(),
   o = new Set;
  for (let e of n ?? []) o.add(e.user_email);
  for (let e of i ?? []) o.add(e.user_email);
  a && o.add(a.user_email);
  let l = o.size > 0 ? e.filter(e => !o.has(e.email)) : e,
   u = [],
   c = [],
   d = [];
  for (let e of l) {
   let t = r(e.first_name, e.last_name),
    n = e.email?.toLowerCase(),
    i = t?.toLowerCase();
   i?.startsWith(s) ? u.push(e) : n?.startsWith(s) ? c.push(e) : (n?.includes(s) || i?.includes(s)) && d.push(e)
  }
  return {
   nameStartsWithMatches: u,
   emailStartsWithMatches: c,
   includesMatches: d
  }
 }

 function o(e, t, r, n) {
  let i = t.toLowerCase(),
   a = new Set;
  for (let e of r ?? []) a.add(e.group_id);
  for (let e of n ?? []) a.add(e.group_id);
  let s = a.size > 0 ? e.filter(e => !a.has(e.id)) : e,
   o = [],
   l = [];
  for (let e of s) {
   let t = e.name?.toLowerCase();
   t?.startsWith(i) ? o.push(e) : t?.includes(i) && l.push(e)
  }
  return {
   startsWithMatches: o,
   includesMatches: l
  }
 }
 let l = {
  owner: "permission.owner",
  collaborate: "permission.collaborate",
  view: "permission.view",
  comment: "permission.comment",
  edit: "permission.edit"
 };

 function u(e) {
  return "string" == typeof e.dm_name && e.dm_name.length > 0
 }

 function c(e) {
  if ("member" in e) {
   let t = e.member;
   return "first_name" in t && t.first_name && t.last_name ? `${t.first_name} ${t.last_name}` : t.email
  }
  return e.name ?? e.email
 }
 e.s(["X", 0, [{
  value: "collaborate",
  labelKey: "permission.collaborate",
  descriptionKey: "permission.collaborateDescription"
 }, {
  value: "view",
  labelKey: "permission.view",
  descriptionKey: "permission.viewDescription"
 }, {
  value: "deleted",
  labelKey: "permission.noAccess"
 }], "k", 0, 10, "Y", 0, function(e, t, r, n, i, l, u, c) {
  let {
   startsWithMatches: d,
   includesMatches: f
  } = o(t, r, i, l), {
   nameStartsWithMatches: p,
   emailStartsWithMatches: g,
   includesMatches: m
  } = s(e, r, n, u, c), h = [...p, ...d], v = [...m, ...f];
  return h.sort(a), g.sort(a), v.sort(a), [...h, ...g, ...v]
 }, "s", 0, function(e, t, r, n, i) {
  let {
   nameStartsWithMatches: o,
   emailStartsWithMatches: l,
   includesMatches: u
  } = s(e, t, r, n, i);
  return o.sort(a), l.sort(a), u.sort(a), [...o, ...l, ...u]
 }, "u", 0, function(e, t, r, n) {
  let {
   startsWithMatches: i,
   includesMatches: s
  } = o(e, t, r, n);
  return i.sort(a), s.sort(a), [...i, ...s]
 }, "F", 0, function(e, t) {
  var r, n;
  return (void 0 === t && (t = e.length), 0 === e.length) ? null : (r = e.map(c), 1 === (n = t) ? r[0] : n <= 5 ? `${r.slice(0,-1).join(", ")} and ${r[r.length-1]}` : `${r.slice(0,5).join(", ")} and ${n-5} more`)
 }, "A", 0, r, "e", 0, function(e) {
  return e.avatar_url ? e.avatar_url : u(e) ? e.first_member?.avatar_url ?? null : null
 }, "y", 0, function(e) {
  return l[e] ?? e
 }, "t", 0, n, "V", 0, u, "j", 0, function(e, t) {
  return !!t?.length && !t.some(t => e.toLocaleLowerCase().endsWith(`@${t.toLocaleLowerCase()}`))
 }, "l", 0, (e, r = t) => e.length > r ? `${e.slice(0,r)}…` : e])
}]);

//# sourceMappingURL=239mo2i8uhnop.js.map