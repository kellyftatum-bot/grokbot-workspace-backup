(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 335553, e => {
 "use strict";
 var t = e.i(750134);
 e.s(["f", () => t.f])
}, 277067, e => {
 "use strict";
 var t = e.i(957348);
 e.s(["f", () => t.f])
}, 220219, 629172, 874992, 542011, 457832, 430540, 114818, 931033, 682709, 364269, 254593, 214839, 718980, 967792, 188787, 765703, e => {
 "use strict";
 e.s(["j", () => tS, "B", () => tb], 220219);
 var t = e.i(888009),
  r = e.i(453484),
  n = e.i(743443),
  s = e.i(642112),
  a = e.i(706816),
  i = e.i(304123),
  l = e.i(2285),
  o = e.i(824504),
  c = e.i(437086),
  d = e.i(146524),
  u = e.i(390598),
  f = e.i(536142),
  p = e.i(469171),
  m = e.i(501055),
  h = e.i(995739),
  x = e.i(484315),
  g = e.i(711286),
  y = e.i(427907),
  N = e.i(264246),
  v = e.i(132272),
  C = e.i(341331),
  w = e.i(45994),
  S = e.i(348629),
  E = e.i(619946),
  b = e.i(179596),
  k = e.i(891497),
  j = e.i(58505),
  _ = e.i(832553);

 function R({
  getSuggestions: e,
  searchQuery: n,
  setSearchQuery: s,
  parsedSearchParams: i,
  currentItemId: l,
  allSuggestions: o,
  onFocusChange: c,
  totalResults: u = 0,
  moveCursorToEndRef: f,
  variant: p = "classic"
 }) {
  let {
   hideModal: m
  } = (0, g.C)(), {
   isDesktop: h
  } = (0, a.z)(), x = "desktop-tabs" === p, y = (0, d.useRef)(null), N = (0, d.useRef)(!1), v = (0, d.useRef)(""), O = (0, d.useRef)(!1), T = (0, d.useMemo)(() => l && [...o.conversations, ...o.channels, ...o.folders].find(e => e.id === l) || null, [l, o]), A = (0, d.useMemo)(() => (0, _.f)(n, i, T), [n, i, T]), I = (0, d.useCallback)(() => {
   let e = y.current,
    t = window.getSelection();
   if (!e || !t || 0 === t.rangeCount) return 0;
   let r = t.getRangeAt(0),
    n = r.cloneRange();
   return n.selectNodeContents(e), n.setEnd(r.startContainer, r.startOffset), n.toString().length
  }, []), L = (0, d.useCallback)(e => {
   let t = y.current;
   if (!t) return;
   let r = window.getSelection();
   if (!r) return;
   let n = 0,
    s = document.createTreeWalker(t, NodeFilter.SHOW_TEXT, null),
    a = s.nextNode();
   for (; a;) {
    let t = a.textContent?.length || 0;
    if (n + t >= e) {
     let t = document.createRange();
     t.setStart(a, e - n), t.collapse(!0), r.removeAllRanges(), r.addRange(t);
     return
    }
    n += t, a = s.nextNode()
   }
   let i = document.createRange();
   i.selectNodeContents(t), i.collapse(!1), r.removeAllRanges(), r.addRange(i)
  }, []), M = () => {
   s("");
   let e = y.current;
   e && (e.textContent = "", e.focus()), (0, b.J)()
  }, F = (0, d.useCallback)(() => {
   let e = y.current;
   if (!e) return;
   let t = JSON.stringify(i);
   if (v.current === t || (e.textContent || "") === n && 0 === i.length) return;
   N.current = !0;
   let r = I();
   if (0 === i.length) e.textContent = n || "";
   else {
    e.textContent = "";
    let t = 0;
    if (i.forEach(r => {
      let s = r.rawText,
       a = n.indexOf(s, t);
      if (-1 !== a && !(a < t)) {
       if (a > t) {
        let r = n.substring(t, a);
        e.appendChild(document.createTextNode(r))
       }
       if ("term" === r.type) {
        let t = document.createElement("span");
        t.className = "text-black", t.textContent = r.rawText, e.appendChild(t)
       } else {
        let t = r.rawText.indexOf(":"),
         n = r.rawText.substring(0, t + 1),
         s = r.rawText.substring(t + 1),
         a = r.value && r.value.trim().length > 0,
         i = document.createElement("span");
        if (i.className = a ? "text-blue-600" : "text-black", i.textContent = n, e.appendChild(i), a) {
         let t = s.match(/^(\s*)/),
          r = s.match(/(\s*)$/),
          n = t ? t[0] : "",
          a = r ? r[0] : "",
          i = s.trim();
         n && e.appendChild(document.createTextNode(n));
         let l = document.createElement("span");
         l.className = "font-semibold text-black", l.textContent = i, e.appendChild(l), a && e.appendChild(document.createTextNode(a))
        } else e.appendChild(document.createTextNode(s))
       }
       t = a + s.length
      }
     }), t < n.length) {
     let r = n.substring(t);
     e.appendChild(document.createTextNode(r))
    }
   }
   if (v.current = t, N.current = !1, f?.current) {
    f.current = !1, L(n.length);
    return
   }
   L(r)
  }, [i, n, I, L]);
  (0, d.useEffect)(() => {
   let e = y.current;
   e && e.focus()
  }, []);
  let P = (0, d.useMemo)(() => (0, k.M)(i), [i]);
  return (0, d.useEffect)(() => {
   e(P)
  }, [P, e]), (0, d.useLayoutEffect)(() => {
   F()
  }, [F]), (0, d.useEffect)(() => {
   let e = y.current;
   if (!e) return;
   let t = e => {
    if (!e.isComposing) {
     if ("Tab" === e.key && A) {
      e.preventDefault();
      let t = n + A;
      s(t), requestAnimationFrame(() => {
       L(t.length)
      });
      return
     }
     "Enter" === e.key && e.preventDefault()
    }
   };
   return e.addEventListener("keydown", t), () => e.removeEventListener("keydown", t)
  }, [A, n, s, L]), (0, t.jsx)("div", {
   className: "flex gap-2 items-center min-w-0",
   children: (0, t.jsxs)("div", {
    className: (0, r.P)("border border-palette-blue-600 flex-1 min-w-0 relative flex items-center overflow-hidden", x ? "h-10 min-h-[40px] px-3 rounded-[10px]" : (0, r.P)("rounded-lg px-1", h ? "min-h-[36px]" : "min-h-8")),
    children: [x ? (0, t.jsx)("span", {
     className: "flex items-center justify-center text-muted flex-shrink-0",
     children: (0, t.jsx)(E.f, {
      size: 20
     })
    }) : (0, t.jsx)(w.f, {
     onClick: M,
     "aria-label": "Clear search",
     className: "flex items-center justify-center",
     size: "sm",
     variant: "ghost",
     "data-testid": "search-icon-button",
     children: (0, t.jsx)(E.f, {
      size: 20
     })
    }), A && (0, t.jsxs)("div", {
     className: (0, r.P)("absolute inset-y-0 right-0 flex items-center pointer-events-none whitespace-pre-wrap break-words text-sm text-transparent", x ? "left-[44px] px-0 py-1" : (0, r.P)("left-[32px] px-1.5", h ? "py-1" : "py-0.5")),
     "aria-hidden": "true",
     children: [n, (0, t.jsx)("span", {
      className: "text-muted",
      children: A
     })]
    }), (0, t.jsx)("div", {
     ref: y,
     contentEditable: !0,
     suppressContentEditableWarning: !0,
     spellCheck: !1,
     autoCorrect: "off",
     autoCapitalize: "off",
     "data-gramm": "false",
     "data-gramm_editor": "false",
     "data-enable-grammarly": "false",
     "data-ms-editor": "false",
     onInput: e => {
      if (e.nativeEvent && e.nativeEvent.isComposing) return;
      if (N.current) return void e.preventDefault();
      let t = y.current;
      if (!t) return;
      let r = t.textContent || "";
      /[\u00A0\u1680\u2000-\u200B\u202F\u205F\u3000]/.test(r) && (r = r.replace(/[\u00A0\u1680\u2000-\u200B\u202F\u205F\u3000]/g, " ")), s(r)
     },
     onPaste: e => {
      e.preventDefault();
      let t = e.clipboardData?.getData("text/plain") ?? "";
      t && document.execCommand("insertText", !1, t.replace(/\r?\n/g, " "))
     },
     onFocus: () => {
      O.current = !0, c?.(!0)
     },
     onBlur: () => {
      O.current = !1, c?.(!1), (0, b.H)({
       CriteriaCount: (0, j.k)(i)
      })
     },
     className: (0, r.P)("min-w-0 flex-1 text-sm outline-none empty:before:content-[attr(data-placeholder)] empty:before:text-muted relative z-10 whitespace-pre-wrap break-words overflow-hidden", x ? "pl-3 py-1" : (0, r.P)("px-1.5", h ? "py-1" : "py-0.5")),
     "data-placeholder": "Search conversations, people, channels, folder, time frame",
     "data-testid": "search-input"
    }), n.length > 0 && (x ? (0, t.jsx)(w.f, {
     onClick: M,
     "aria-label": "Clear search",
     variant: "ghost",
     size: "sm",
     className: "flex-shrink-0",
     "data-testid": "search-clear-button",
     children: (0, t.jsx)(S.f, {
      size: 20
     })
    }) : (0, t.jsx)(C.f, {
     variant: "ghost",
     onClick: M,
     className: "pr-1.5",
     "data-testid": "search-clear-button",
     children: "Clear"
    })), !x && (0, t.jsx)(C.f, {
     variant: "ghost",
     "data-testid": "search-close-button",
     onClick: () => {
      (0, b.I)({
       ListItemImpressionsCount: 0,
       ListItemViewsCount: 0,
       SearchCount: u
      }), m()
     },
     className: "font-semibold",
     children: (0, t.jsx)(S.f, {
      size: 24
     })
    })]
   })
  })
 }
 var O = e.i(743651),
  T = e.i(834315),
  A = e.i(364149),
  I = e.i(592116);

 function L(e) {
  let t = new Set,
   r = new Set,
   n = new Set,
   s = new Set,
   a = [];
  for (let i of e)
   if ("in" === i.type || "start" === i.type || "end" === i.type) t.has(i.type) || (t.add(i.type), a.push(i));
   else if ("speaker" === i.type) {
   let e = i.speaker?.id;
   e && !r.has(e) && (r.add(e), a.push(i))
  } else if ("channel" === i.type) {
   let e = i.channel?.id;
   e && !n.has(e) && (n.add(e), a.push(i))
  } else if ("folder" === i.type) {
   let e = i.folder?.id;
   e && !s.has(e) && (s.add(e), a.push(i))
  } else a.push(i);
  return a
 }

 function M() {
  let e = (0, I.r)("advanced-search.empty_state");
  return (0, t.jsxs)("div", {
   className: "flex flex-col justify-start items-start py-12 px-6",
   children: [(0, t.jsx)("p", {
    className: "text-[27px] mb-6",
    children: e("title")
   }), (0, t.jsx)("p", {
    className: "mb-4 max-w-md text-lg text-palette-gray-800",
    children: e("description")
   }), (0, t.jsxs)("ul", {
    className: " text-palette-gray-800 text-left space-y-2 list-disc list-inside text-lg",
    children: [(0, t.jsx)("li", {
     children: e("suggestions.0")
    }), (0, t.jsx)("li", {
     children: e("suggestions.1")
    }), (0, t.jsx)("li", {
     children: e("suggestions.2")
    })]
   })]
  })
 }
 e.s(["f", 0, L], 629172);
 var F = e.i(273289),
  P = e.i(869932),
  $ = e.i(983906),
  H = e.i(739082),
  z = e.i(215435),
  D = e.i(454865),
  q = e.i(191039);

 function K(e, t, r) {
  let n = new Set(r.filter(e => "speaker" === e.type).map(e => e.speaker).filter(e => null !== e).map(e => e.id)),
   s = new Set;
  if (e?.aggs?.speaker_id?.buckets) s = new Set(e.aggs.speaker_id.buckets.map(e => e.key).filter(e => void 0 !== e));
  else if (e?.hits && e.hits.length > 0) {
   let t = e.hits[0];
   t.speaker_id && Array.isArray(t.speaker_id) && (s = new Set(t.speaker_id))
  }
  let a = Array.from(new Set([...n, ...s])).map(r => {
    let s = t.find(e => e.id === r);
    if (!s) return null;
    let a = e?.aggs?.speaker_id?.buckets?.find(e => e.key === r);
    return {
     model: s,
     count: a?.doc_count || 0,
     selected: n.has(r)
    }
   }).filter(e => null !== e),
   i = new Map;
  for (let e of a) {
   let t = e.model.speaker_name,
    r = i.get(t);
   r ? (r.count += e.count, r.selected = r.selected || e.selected) : i.set(t, e)
  }
  return Array.from(i.values()).sort((e, t) => e.selected && !t.selected ? -1 : !e.selected && t.selected ? 1 : t.count - e.count)
 }

 function V(e, t, r) {
  let n = new Set(r.filter(e => "channel" === e.type).map(e => e.channel).filter(e => null !== e).map(e => e.id)),
   s = Array.from(new Set([...n, ...new Set(e?.buckets?.map(e => e.key).filter(e => void 0 !== e) || [])])).map(r => {
    let s = t.find(e => e.id === r);
    if (!s) return null;
    let a = e?.buckets?.find(e => e.key === r);
    return {
     model: s,
     count: a?.doc_count || 0,
     selected: n.has(r)
    }
   }).filter(e => null !== e),
   a = new Map;
  for (let e of s) {
   let t = e.model.name || "Unnamed Channel",
    r = a.get(t);
   r ? (r.count += e.count, r.selected = r.selected || e.selected) : a.set(t, e)
  }
  return Array.from(a.values()).sort((e, t) => e.selected && !t.selected ? -1 : !e.selected && t.selected ? 1 : t.count - e.count)
 }

 function B(e, t, r) {
  let n = new Set(r.filter(e => "folder" === e.type).map(e => e.folder).filter(e => null !== e).map(e => e.id)),
   s = Array.from(new Set([...n, ...new Set(e?.buckets?.map(e => e.key).filter(e => void 0 !== e) || [])])).map(r => {
    let s = t.find(e => e.id === r);
    if (!s) return null;
    let a = e?.buckets?.find(e => e.key === r);
    return {
     model: s,
     count: a?.doc_count || 0,
     selected: n.has(r)
    }
   }).filter(e => null !== e),
   a = new Map;
  for (let e of s) {
   let t = e.model.folder_name || "Unnamed Folder",
    r = a.get(t);
   r ? (r.count += e.count, r.selected = r.selected || e.selected) : a.set(t, e)
  }
  return Array.from(a.values()).sort((e, t) => e.selected && !t.selected ? -1 : !e.selected && t.selected ? 1 : t.count - e.count)
 }

 function W(e, t, r) {
  let n = new Set(t.map(e => r(e.model)));
  return e.filter(e => !n.has(r(e)))
 }

 function U(e, t) {
  return W(e, t, e => String(e.id))
 }

 function Y(e, t) {
  return W(e, t, e => String(e.id))
 }

 function Q(e, t) {
  return W(e, t, e => String(e.id))
 }
 e.s(["M", 0, B, "o", 0, V, "j", 0, K], 874992), e.s(["g", 0, Y, "T", 0, Q, "r", 0, U], 542011);
 var J = e.i(181564),
  X = e.i(972798);

 function G({
  title: e,
  items: r,
  onSelectionChange: n,
  renderLabel: s,
  renderAvatar: a,
  searchPlaceholder: i = "Search...",
  maxVisibleItems: l = 10,
  emptyMessage: o = "No options available",
  showTypeBelow: c = !1,
  itemsNotInAggregations: u = []
 }) {
  let [f, p] = (0, d.useState)(!1), [m, h] = (0, d.useState)(""), x = f ? r : r.slice(0, l), g = r.length > l, y = u.map((e, t) => {
   let r = s({
     model: e,
     count: 0,
     selected: !1
    }),
    n = r.length > 30 ? `${r.substring(0,30)}...` : r;
   return {
    value: String(t),
    label: n
   }
  });
  return 0 === r.length ? (0, t.jsxs)("div", {
   className: "space-y-2",
   children: [(0, t.jsx)("h3", {
    className: "font-semibold text-palette-gray-700",
    children: e
   }), (0, t.jsx)("p", {
    className: "text-sm text-palette-gray-700",
    children: o
   })]
  }) : (0, t.jsxs)("div", {
   className: "space-y-2",
   children: [(0, t.jsx)("h3", {
    className: "font-semibold text-palette-gray-700 ",
    children: e
   }), (0, t.jsx)("div", {
    className: "space-y-1",
    children: 0 === x.length ? (0, t.jsx)("p", {
     className: "text-xs text-subtle py-2",
     children: "No matches found"
    }) : x.map(r => {
     let i = `filter-${e}-${s(r)}`;
     return (0, t.jsx)("div", {
      className: "flex items-center justify-between gap-2 py-1",
      children: (0, t.jsxs)("div", {
       className: "flex items-center gap-2 flex-1 min-w-0",
       children: [(0, t.jsx)(J.r, {
        checked: r.selected,
        onCheckedChange: e => n(r, !0 === e),
        id: i,
        className: "flex-shrink-0"
       }), (0, t.jsx)(X.f, {
        htmlFor: i,
        className: "text-sm text-default cursor-pointer flex-1 min-w-0 block overflow-hidden",
        children: (0, t.jsxs)("div", {
         className: "flex items-center gap-2 w-full",
         children: [a && (0, t.jsx)("div", {
          className: "flex-shrink-0",
          children: a(r)
         }), c ? (0, t.jsx)("div", {
          className: "flex flex-col gap-0 flex-1 min-w-0 overflow-hidden",
          children: (0, t.jsx)("div", {
           className: "truncate text-palette-gray-800 text-md font-regular",
           children: s(r)
          })
         }) : (0, t.jsx)("div", {
          className: "flex-1 min-w-0 overflow-hidden",
          children: (0, t.jsx)("div", {
           className: "truncate text-palette-gray-800 text-md font-regular",
           children: s(r)
          })
         })]
        })
       })]
      })
     }, i)
    })
   }), g && r.length > 0 && (0, t.jsx)(C.f, {
    size: "sm",
    variant: "ghost",
    onClick: () => p(!f),
    className: "text-xs text-blue-600 hover:text-blue-700 font-medium",
    children: f ? "Show less" : `Show ${r.length-l} more`
   }), u.length > 0 && (0, t.jsx)("div", {
    className: "w-[222px]",
    children: (0, t.jsx)(T.f, {
     options: y,
     value: m,
     onChange: e => {
      if (!e) return;
      let t = u[Number.parseInt(e, 10)];
      t && (n({
       model: t,
       count: 0,
       selected: !0
      }, !0), h(""))
     },
     placeholder: i,
     className: "w-full",
     variant: "outlineNeutral",
     version: "legacy"
    })
   })]
  })
 }

 function Z({
  results: e,
  dataSources: r,
  parsedSearchParams: n,
  onFilterChange: s,
  isLoading: a = !1,
  context: i
 }) {
  let l = (0, I.r)("advanced-search.filters"),
   [o, c] = (0, d.useState)(!1),
   [u, f] = (0, d.useState)(!1),
   p = n.find(e => e.type === q.f.START),
   m = n.find(e => e.type === q.f.END),
   h = p && p.type === q.f.START ? p.date : void 0,
   x = m && m.type === q.f.END ? m.date : void 0,
   g = n.find(e => e.type === q.f.IN),
   y = g && g.type === q.f.IN ? g.scope : "all-conversations",
   [N, v] = (0, d.useState)(y);
  if ((0, d.useEffect)(() => {
    v(y)
   }, [y]), !a && (!e || !e.aggs)) return (0, t.jsxs)("div", {
   className: "w-64 p-4",
   children: [(0, t.jsx)("h2", {
    className: "text-base font-semibold text-strong mb-4",
    children: l("filter_by")
   }), (0, t.jsx)("p", {
    className: "text-sm text-subtle",
    children: l("run_search_prompt")
   })]
  });
  let w = K(e, r.speakers, n),
   S = V(e?.aggs?.groups, r.groups, n),
   E = B(e?.aggs?.folders, r.folders, n),
   k = U(r.speakers, w),
   _ = Y(r.groups, S),
   R = Q(r.folders, E);
  return (0, t.jsxs)("div", {
   className: "w-[250px] flex-shrink-0",
   "data-filter-sidebar": !0,
   children: [(0, t.jsx)("div", {
    className: "p-3 pl-4",
    children: (0, t.jsx)("h2", {
     className: "text-base font-semibold text-strong",
     children: l("filter_by")
    })
   }), (0, t.jsxs)("div", {
    className: "flex flex-col pl-4 pr-3 py-2",
    children: [(0, t.jsx)("div", {
     className: "mb-5",
     children: (0, t.jsx)(T.f, {
      options: [{
       value: "all-conversations",
       label: "All Conversations"
      }, {
       value: "my-conversations",
       label: "My Conversations"
      }, {
       value: "shared-with-me",
       label: "Shared with Me"
      }, {
       value: "this-conversation",
       label: "This Conversation",
       disabled: !i?.otid
      }],
      value: N,
      onChange: e => {
       v(e);
       let t = {
         "all-conversations": "All Conversations",
         "my-conversations": "My Conversations",
         "shared-with-me": "Shared with Me",
         "this-conversation": "This Conversation"
        },
        r = {
         type: q.f.IN,
         value: t[e],
         rawText: `in:${t[e]}`,
         scope: e
        },
        a = n.some(e => e.type === q.f.IN) ? n.map(e => e.type === q.f.IN ? r : e) : [...n, r];
       (0, b.$)({
        FilterType: (0, j.M)(q.f.IN),
        EditOperation: z.zT.change,
        CriteriaCount: (0, j.k)(a, !1)
       }), s(r, !0)
      },
      placeholder: l("select_scope"),
      className: "w-full",
      variant: "outlineNeutral",
      version: "legacy"
     })
    }), (0, t.jsx)("div", {
     className: "mb-8",
     children: (0, t.jsx)(G, {
      title: l("speakers"),
      items: w,
      onSelectionChange: (e, t) => {
       let r = {
         type: q.f.SPEAKER,
         value: e.model.speaker_name,
         rawText: `speaker:${e.model.speaker_name}`,
         speaker: e.model
        },
        a = t ? [...n, r] : n.filter(t => t.type !== q.f.SPEAKER || t.speaker?.id !== e.model.id);
       (0, b.$)({
        FilterType: (0, j.M)(q.f.SPEAKER),
        EditOperation: (0, j.s)(t),
        CriteriaCount: (0, j.k)(a, !1)
       }), s(r, t)
      },
      renderLabel: e => e.model.speaker_name,
      renderAvatar: e => (0, t.jsx)(F.E, {
       name: e.model.speaker_name,
       imageUrl: e.model?.url,
       size: "xxs"
      }),
      searchPlaceholder: l("type_speaker"),
      emptyMessage: l("no_speakers_found"),
      showTypeBelow: !0,
      itemsNotInAggregations: k
     })
    }), (0, t.jsx)("div", {
     className: "mb-8",
     children: (0, t.jsx)(G, {
      title: l("channels"),
      items: S,
      onSelectionChange: (e, t) => {
       let r = e.model.name || "Unnamed Channel",
        a = {
         type: q.f.CHANNEL,
         value: r,
         rawText: `channel:${r}`,
         channel: e.model
        },
        i = t ? [...n, a] : n.filter(t => t.type !== q.f.CHANNEL || t.channel?.id !== e.model.id);
       (0, b.$)({
        FilterType: (0, j.M)(q.f.CHANNEL),
        EditOperation: (0, j.s)(t),
        CriteriaCount: (0, j.k)(i, !1)
       }), s(a, t)
      },
      renderLabel: e => e.model.name || "Unnamed Channel",
      searchPlaceholder: l("type_channel"),
      emptyMessage: l("no_channels_found"),
      showTypeBelow: !0,
      itemsNotInAggregations: _
     })
    }), (0, t.jsx)("div", {
     className: "mb-8",
     children: (0, t.jsx)(G, {
      title: l("folders"),
      items: E,
      onSelectionChange: (e, t) => {
       let r = e.model.folder_name || "Unnamed Folder",
        a = {
         type: q.f.FOLDER,
         value: r,
         rawText: `folder:${r}`,
         folder: e.model
        },
        i = t ? [...n, a] : n.filter(t => t.type !== q.f.FOLDER || t.folder?.id !== e.model.id);
       (0, b.$)({
        FilterType: (0, j.M)(q.f.FOLDER),
        EditOperation: (0, j.s)(t),
        CriteriaCount: (0, j.k)(i, !1)
       }), s(a, t)
      },
      renderLabel: e => e.model.folder_name || "Unnamed Folder",
      searchPlaceholder: l("type_folder"),
      emptyMessage: l("no_folders_found"),
      showTypeBelow: !0,
      itemsNotInAggregations: R
     })
    }), (0, t.jsxs)("div", {
     className: "space-y-2",
     children: [(0, t.jsx)("h3", {
      className: "font-semibold text-palette-gray-700",
      children: l("date")
     }), (0, t.jsxs)("div", {
      className: "space-y-3",
      children: [(0, t.jsx)("div", {
       className: "space-y-1",
       children: (0, t.jsx)($.f, {
        open: o,
        onOpenChange: c,
        trigger: (0, t.jsx)(C.f, {
         variant: "outlineNeutral",
         version: "legacy",
         className: "w-full justify-between text-left font-normal",
         iconEnd: (0, t.jsx)(H.f, {
          size: 16
         }),
         children: h ? (0, D.R)(h, "MMM d, yyyy") : l("start_date")
        }),
        content: (0, t.jsx)(P.f, {
         value: h ?? void 0,
         onChange: e => {
          if (c(!1), e) {
           let t = (0, D.R)(e, "M-d-yyyy"),
            r = {
             type: q.f.START,
             value: t,
             rawText: `start:${t}`,
             date: e
            },
            a = n.some(e => e.type === q.f.START),
            i = a ? n.map(e => e.type === q.f.START ? r : e) : [...n, r];
           (0, b.$)({
            FilterType: (0, j.M)(q.f.START),
            EditOperation: a ? z.zT.change : (0, j.s)(!0),
            CriteriaCount: (0, j.k)(i, !1)
           }), s(r, !0)
          }
         },
         maxDate: x ?? void 0,
         "data-testid": "start-date-calendar"
        }),
        arrow: !1,
        sideOffset: 8,
        className: "z-[2000]"
       })
      }), (0, t.jsx)("div", {
       className: "space-y-1",
       children: (0, t.jsx)($.f, {
        open: u,
        onOpenChange: f,
        trigger: (0, t.jsx)(C.f, {
         variant: "outlineNeutral",
         version: "legacy",
         className: "w-full justify-between text-left font-normal",
         iconEnd: (0, t.jsx)(H.f, {
          size: 16
         }),
         children: x ? (0, D.R)(x, "MMM d, yyyy") : l("end_date")
        }),
        content: (0, t.jsx)(P.f, {
         value: x ?? void 0,
         onChange: e => {
          if (f(!1), e) {
           let t = (0, D.R)(e, "M-d-yyyy"),
            r = {
             type: q.f.END,
             value: t,
             rawText: `end:${t}`,
             date: e
            },
            a = n.some(e => e.type === q.f.END),
            i = a ? n.map(e => e.type === q.f.END ? r : e) : [...n, r];
           (0, b.$)({
            FilterType: (0, j.M)(q.f.END),
            EditOperation: a ? z.zT.change : (0, j.s)(!0),
            CriteriaCount: (0, j.k)(i, !1)
           }), s(r, !0)
          }
         },
         minDate: h ?? void 0,
         "data-testid": "end-date-calendar"
        }),
        arrow: !1,
        sideOffset: 8,
        className: "z-[2000]"
       })
      })]
     })]
    })]
   })]
  })
 }
 var ee = e.i(675685),
  et = e.i(186209),
  er = e.i(243438),
  en = e.i(327617),
  es = e.i(440377),
  ea = e.i(702790),
  ei = e.i(562208),
  el = e.i(185710),
  eo = e.i(760126),
  ec = e.i(319524);

 function ed(e, t, r, n) {
  let s = new URLSearchParams({
   i: String(t),
   [el.B.VIEW]: eo.w.TRANSCRIPT
  });
  return r && s.set("q", r), null != n && s.set("t", (0, ec.j)(n)), `/${ei.H.CONVERSATION_PAGE}/${e}?${s.toString()}`
 }
 e.s(["f", 0, ed], 457832);

 function eu(e, t) {
  if (!t || 0 === t.length) return [{
   text: e,
   isHit: !1
  }];
  let r = [],
   n = 0;
  for (let s of t) {
   let t = s.match_start,
    a = s.match_end;
   if (t > n) {
    let s = e.substring(n, t);
    s.length > 0 && r.push({
     text: s,
     isHit: !1
    })
   }
   let i = e.substring(t, a);
   i.length > 0 && r.push({
    text: i,
    isHit: !0
   }), n = a
  }
  if (n < e.length) {
   let t = e.substring(n);
   t.length > 0 && r.push({
    text: t,
    isHit: !1
   })
  }
  return r
 }

 function ef(e) {
  let t = e.title || "Untitled";
  if (e.matched_title?.highlight_spans && e.matched_title.highlight_spans.length > 0) {
   let r = e.matched_title.highlight_spans.filter(e => "number" == typeof e.match_start && "number" == typeof e.match_end && "string" == typeof e.span_text).map(e => ({
    match_start: e.match_start,
    match_end: e.match_end,
    span_text: e.span_text
   }));
   return eu(e.matched_title.matched_title || t, r)
  }
  return [{
   text: t,
   isHit: !1
  }]
 }

 function ep(e) {
  return eu(e.matched_transcript || "", (e.highlight_spans || []).filter(e => "number" == typeof e.match_start && "number" == typeof e.match_end && "string" == typeof e.span_text).map(e => ({
   match_start: e.match_start,
   match_end: e.match_end,
   span_text: e.span_text
  })))
 }

 function em(e) {
  return 0 === e.access_status
 }

 function eh({
  data: e,
  groups: r,
  folders: n,
  contentLimit: s = 3,
  showAbsoluteTime: a = !1,
  onLinkActivate: i,
  index: l = 0,
  totalResults: o = 0,
  searchQuery: c = ""
 }) {
  let [u, p] = (0, d.useState)(!1), m = (0, I.r)("advanced-search.status"), h = (0, d.useMemo)(() => {
   let e = new Map;
   for (let t of r) e.set(t.id, t);
   return e
  }, [r]), x = n.find(t => t.id === e.folder_id)?.folder_name, g = em(e), y = ef(e), N = e.matched_transcripts || [], v = u ? N : N.slice(0, s), C = N.length > s, w = null != e.start_time && e.start_time > 0, S = 1e3 * (e.start_time || 0), E = w ? (0, D.R)(S, "MMM d, yyyy") : null, k = w ? a ? (0, D.R)(S, "HH:mm:ss") : (0, D.R)(S, "h:mm a") : null, j = t => {
   if (!e.speech_otid) return "#";
   let r = 0;
   for (let e = 0; e < t; e++) r += N[e].highlight_spans?.length || 0;
   let n = N[t]?.start_offset,
    s = null != n ? n / f.M : void 0;
   return ed(e.speech_otid, r, c, s)
  }, _ = t => {
   t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || 0 !== t.button || e.speech_otid && ((0, b.O)({
    ConversationID: e.speech_otid,
    ListItemImpressionsCount: 0,
    ListItemOrdinal: l,
    ListItemViewsCount: 0,
    SearchCount: o
   }), i?.())
  };
  return (0, t.jsxs)("div", {
   className: "flex flex-col justify-start items-center bg-default w-full rounded-md transition-colors py-3 px-4 mb-4",
   "data-testid": "search-result-card",
   "data-archived": g,
   children: [(0, t.jsxs)(ea.default, {
    href: j(0),
    onClick: _,
    className: "block w-full cursor-pointer",
    children: [(0, t.jsxs)("div", {
     className: `flex flex-row items-center justify-start text-base pt-0.5 pb-0.5 ${g?"text-palette-gray-700":"text-default"}`,
     children: [g && (0, t.jsx)(ee.f, {
      className: "h-4 w-4 shrink-0 mr-2"
     }), (0, t.jsx)("h3", {
      className: "font-semibold text-base leading-normal",
      children: y.map((e, r) => (0, t.jsx)("span", {
       className: e.isHit ? "bg-palette-yellow-300" : "",
       children: e.text
      }, `${r}-${e.isHit}`))
     })]
    }), (0, t.jsxs)("div", {
     className: "w-full flex flex-row flex-wrap items-start text-sm text-palette-gray-700",
     children: [E && (0, t.jsxs)("div", {
      className: "flex items-center mr-3 basis-[195px] shrink-0",
      children: [(0, t.jsx)(H.f, {
       className: "h-4 w-4 mr-2"
      }), (0, t.jsxs)("span", {
       className: "whitespace-nowrap text-sm",
       children: [E, k && ` \xb7 ${k}`]
      })]
     }), x && (0, t.jsxs)("div", {
      className: "flex items-center mr-3",
      children: [(0, t.jsx)(en.f, {
       className: "h-4 w-4 mr-2 shrink-0"
      }), (0, t.jsx)("span", {
       className: "truncate overflow-hidden text-ellipsis whitespace-nowrap max-w-[130px] text-sm",
       children: x
      })]
     }), e.groups && e.groups.length > 0 && h.get(e.groups[0])?.name && (0, t.jsxs)("div", {
      className: "flex items-center mr-3",
      children: [(0, t.jsx)(es.f, {
       className: "h-4 w-4 mr-2 shrink-0"
      }), (0, t.jsxs)("span", {
       className: "truncate overflow-hidden text-ellipsis whitespace-nowrap max-w-[350px] text-sm",
       children: [h.get(e.groups[0])?.name, e.groups.length > 1 && ` +${e.groups.length-1} more`]
      })]
     })]
    })]
   }), s > 0 && v.length > 0 && (0, t.jsxs)("div", {
    className: "relative w-full flex flex-col justify-start items-stretch text-base",
    children: [g && (0, t.jsx)("div", {
     className: "absolute top-1/2 left-0 right-0 -translate-y-1/2 text-center text-base font-semibold text-palette-blue-800 pointer-events-none z-10",
     children: m("conversation_archived")
    }), v.map((e, r) => {
     let n = ep(e),
      s = 0 === r,
      a = r === v.length - 1;
     return (0, t.jsxs)(ea.default, {
      href: j(r),
      onClick: _,
      className: `flex flex-col cursor-pointer ${s?"mt-5":""} ${!a?"mb-5":""}`,
      children: [e.speaker_name && (0, t.jsxs)("div", {
       className: `flex flex-row items-center mb-1 ${g?"blur-[1px] opacity-10":""}`,
       children: [(0, t.jsx)(F.E, {
        name: e.speaker_name,
        size: "xxxs",
        hideTooltip: !0,
        className: "mr-2.5 h-[18px] w-[18px] text-[11px] leading-[11px] font-bold"
       }), (0, t.jsx)("span", {
        className: "text-base leading-normal text-palette-gray-700",
        children: e.speaker_name
       })]
      }), (0, t.jsx)("div", {
       className: `text-base leading-normal ${g?"text-transparent [text-shadow:0_0_8px_rgba(0,0,0,0.25)]":"text-default"}`,
       children: n.map((e, n) => (0, t.jsx)("span", {
        className: `whitespace-pre-wrap ${e.isHit&&!g?"bg-palette-yellow-300":g&&e.isHit?"bg-transparent":""}`,
        children: e.text
       }, `${r}-${n}-${e.isHit}`))
      })]
     }, e.transcript_id)
    })]
   }), g && s > 0 && 0 === v.length && (0, t.jsx)("div", {
    className: "relative mt-3 text-base font-semibold text-palette-blue-800",
    children: m("conversation_archived")
   }), s > 0 && C && (0, t.jsx)("div", {
    className: "flex items-center justify-center w-full",
    children: (0, t.jsx)("button", {
     type: "button",
     onClick: () => p(!u),
     className: "m-0 p-[5px] border-0 bg-transparent flex items-center text-xs leading-normal text-palette-gray-700",
     children: u ? (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsx)("span", {
       children: "Show less"
      }), (0, t.jsx)(er.f, {
       className: "h-[18px] w-[18px]"
      })]
     }) : (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsxs)("span", {
       children: ["Show ", N.length - s, " more"]
      }), (0, t.jsx)(et.f, {
       className: "h-[18px] w-[18px]"
      })]
     })
    })
   })]
  })
 }

 function ex({
  results: e,
  groups: r,
  dataSources: n,
  parsedSearchParams: s,
  setSearchQueryAndFetch: a,
  onMoveCursorToEnd: i,
  contentLimit: l = 3,
  showAbsoluteTime: o = !1,
  isLoading: c = !1,
  searchQuery: u = "",
  context: f
 }) {
  let p = (0, I.r)("advanced-search.filters"),
   [m, h] = (0, d.useState)("relevant"),
   {
    hideModal: x
   } = (0, g.i)(tS),
   y = (0, d.useMemo)(() => {
    if (!e?.hits) return null;
    if ("relevant" === m) return e;
    let t = [...e.hits].sort((e, t) => {
     let r = e.start_time || 0;
     return (t.start_time || 0) - r
    });
    return {
     ...e,
     hits: t
    }
   }, [e, m]),
   N = y?.hits?.length || 0;
  return (0, t.jsxs)("div", {
   className: "relative h-[88vh] overflow-y-auto bg-palette-gray-100 border-t border-subtle",
   id: "search-results-container",
   children: [(0, t.jsx)("div", {
    className: "flex gap-4 px-4",
    children: (0, t.jsxs)("div", {
     className: "flex w-full",
     children: [(0, t.jsxs)("div", {
      className: "flex-1",
      children: [!c && (0, t.jsxs)("div", {
       className: "flex items-center justify-between pb-1 pt-1.5",
       children: [(0, t.jsx)("div", {
        className: "flex items-center",
        children: (0, t.jsx)(T.f, {
         options: [{
          value: "relevant",
          label: "Most relevant"
         }, {
          value: "recent",
          label: "Most recent"
         }],
         value: m,
         onChange: e => {
          h(e), (0, b.N)({
           SortByField: (0, j.N)(e),
           SortOrder: (0, j.J)()
          })
         },
         placeholder: "Sort by",
         className: "text-md text-palette-gray-700 pl-0 font-regular",
         variant: "ghost",
         showChevronEnd: !0,
         "data-testid": "search-results-sort"
        })
       }), (0, t.jsx)("div", {
        className: "flex items-center gap-4",
        children: (0, t.jsx)("span", {
         className: "text-palette-gray-700",
         children: p("results_count", {
          count: N
         })
        })
       })]
      }), c ? (0, t.jsx)("div", {
       className: "flex flex-col items-center justify-center py-32 px-6",
       children: (0, t.jsx)(O.f, {
        "data-testid": "loading-state-spinner",
        size: "lg"
       })
      }) : y && y.hits?.length !== 0 ? (0, t.jsx)(t.Fragment, {
       children: y.hits?.map((e, s) => (0, t.jsx)(eh, {
        data: e,
        groups: r,
        folders: n.folders,
        contentLimit: l,
        showAbsoluteTime: o,
        onLinkActivate: x,
        index: s,
        totalResults: N,
        searchQuery: u
       }, e.speech_otid || e.speech_id))
      }) : (0, t.jsx)(M, {})]
     }), (0, t.jsx)(Z, {
      results: e,
      dataSources: n,
      parsedSearchParams: s,
      onFilterChange: (e, t) => {
       let r = [...s];
       if ("folder" === e.type || "channel" === e.type || "speaker" === e.type) {
        let n = "speaker" === e.type ? e.speaker?.id : "channel" === e.type ? e.channel?.id : e.folder?.id;
        t ? r.some(t => t.type === e.type && ("speaker" === t.type ? t.speaker?.id : "channel" === t.type ? t.channel?.id : "folder" === t.type ? t.folder?.id : null) === n) || r.push(e) : r = r.filter(t => t.type !== e.type || ("speaker" === t.type ? t.speaker?.id : "channel" === t.type ? t.channel?.id : "folder" === t.type ? t.folder?.id : null) !== n)
       } else("in" === e.type || "start" === e.type || "end" === e.type) && (r = r.filter(t => t.type !== e.type)).push(e);
       a(L(r).map(e => e.rawText).join(" ").trim()), i && setTimeout(() => {
        i()
       }, 0)
      },
      isLoading: c,
      context: f
     })]
    })
   }), (0, t.jsx)("div", {
    className: "fixed bottom-12 right-10 flex justify-end pointer-events-none z-10",
    children: (0, t.jsx)(C.f, {
     variant: "outlinePrimary",
     version: "legacy",
     type: "button",
     onClick: () => {
      let e = document.querySelector("[data-filter-sidebar]");
      e && e.scrollIntoView({
       behavior: "smooth",
       block: "start"
      })
     },
     className: "pointer-events-auto px-4 py-2 text-sm rounded-full shadow-lg font-medium flex items-center opacity-100 text-palette-blue-700",
     iconStart: (0, t.jsx)(A.f, {
      size: 16
     }),
     children: p("back_to_filters")
    })
   })]
  })
 }
 e.s(["w", 0, ef, "M", 0, ep, "x", 0, em, "i", 0, eu], 430540);
 let eg = {
   classic: "font-semibold",
   "desktop-tabs": "font-normal"
  },
  ey = {
   classic: "px-4 pt-1 pb-1 font-averta font-semibold text-palette-gray-700 tracking-[0.02em]",
   "desktop-tabs": "pb-2 font-normal text-palette-gray-700"
  },
  eN = {
   classic: "rounded-lg pb-1",
   "desktop-tabs": "rounded-2xl p-6 gap-4"
  },
  ev = {
   classic: "max-h-[calc(100vh-162px)]",
   "desktop-tabs": "flex flex-col gap-4"
  },
  eC = {
   classic: "gap-3 px-4 py-2",
   "desktop-tabs": "gap-3 h-8 pl-3"
  },
  ew = {
   classic: "px-3.5 text-base -tracking-[0.25px] last:mb-2",
   "desktop-tabs": "h-8 overflow-hidden pl-3 -tracking-[0.25px]"
  },
  eS = {
   classic: "h-8 gap-2",
   "desktop-tabs": "gap-3 h-full min-w-0"
  };
 var eE = e.i(584448),
  eb = e.i(536186),
  ek = e.i(208283),
  ej = e.i(444285);

 function e_() {
  let e = (0, c.useRouter)();
  return (0, d.useCallback)(t => {
   let r = new URLSearchParams;
   r.set("suggested_question", t), e.push(`/${ei.H.OTTER_CHAT}?${r.toString()}`)
  }, [e])
 }
 var eR = e.i(664951),
  eO = e.i(44565),
  eT = e.i(953470),
  eA = e.i(329358),
  eI = e.i(620368),
  eL = e.i(701746),
  eM = e.i(668610),
  eF = e.i(335553),
  eP = e.i(485566);

 function e$(e, t) {
  switch (e) {
   case eE.f.CONVERSATIONS:
    return `/${ei.H.CONVERSATION_PAGE}/${t}`;
   case eE.f.CHANNELS:
    return `${ei.H.GROUP}/${t}`;
   case eE.f.FOLDERS:
    return `${ei.H.FOLDER}/${t}`;
   default:
    return `/${ei.H.HOME}`
  }
 }

 function eH({
  id: e,
  data: n,
  currentItemId: s,
  setCurrentItemId: a,
  type: i,
  setSearchQueryAndFetch: l,
  deleteFromHistory: o,
  onMoveCursorToEnd: c,
  onRecentQueryExecute: u,
  variant: f = "classic"
 }) {
  let p = (0, ej.F)(),
   m = e_(),
   {
    hideModal: h
   } = (0, g.i)(tS),
   x = e === s,
   [y, N] = (0, d.useState)(!1),
   v = "desktop-tabs" === f,
   C = eg[f],
   k = i === eE.f.COMPANIES && "name" in n ? `${ei.H.VIEW_COMPANY}/${encodeURIComponent(n.name)}` : i === eE.f.PEOPLE && "name" in n ? `${ei.H.VIEW_PERSON}/${encodeURIComponent(n.name)}` : (i === eE.f.CONVERSATIONS || i === eE.f.CHANNELS || i === eE.f.FOLDERS) && "id" in n ? e$(i, n.id) : void 0,
   j = "name" in n ? n.name : "rawText" in n ? n.rawText : "",
   _ = function(e, r, n = "classic") {
    let s = `w-4 h-4 flex-shrink-0 ${"desktop-tabs"===n?"text-default":"text-muted"}`;
    switch (e) {
     case eE.f.CONVERSATIONS:
      return (0, t.jsx)(eM.f, {
       className: `${s} [&_g]:!fill-current [&_path]:!fill-current`,
       size: 14
      });
     case eE.f.CHANNELS:
      if ("discoverability" in r && "private" === r.discoverability) return (0, t.jsx)(eL.f, {
       className: s,
       size: 18
      });
      return (0, t.jsx)(eI.f, {
       className: s,
       size: 18
      });
     case eE.f.FOLDERS:
      return (0, t.jsx)(en.f, {
       className: s,
       size: 18
      });
     case eE.f.COMPANIES:
      return (0, t.jsx)(eA.f, {
       className: s,
       size: 18
      });
     case eE.f.PEOPLE:
      return (0, t.jsx)(es.f, {
       className: s,
       size: 18
      });
     case eE.f.NARROW_SEARCH:
     case eE.f.HISTORY:
      return (0, t.jsx)(E.f, {
       className: s,
       size: 18
      });
     case eE.f.ACTIONS:
      return "desktop-tabs" === n ? (0, t.jsx)(eF.f, {
       className: s,
       size: 18
      }) : (0, t.jsx)(eP.f, {
       className: s,
       size: 18
      });
     default:
      return null
    }
   }(i, n, f),
   R = i === eE.f.CONVERSATIONS && "start_time" in n && null != n.start_time && n.start_time > 0 ? (0, D.R)(1e3 * n.start_time, "MMM dd") : null,
   O = i === eE.f.ACTIONS && "type" in n && "text" in n ? (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)("span", {
     className: "text-muted",
     children: "Ask AI"
    }), " ", (0, t.jsxs)("span", {
     className: C,
     children: ['"', n.text, '"']
    })]
   }) : i === eE.f.NARROW_SEARCH && "rawText" in n || i === eE.f.HISTORY && "rawText" in n ? function(e, n, s) {
    let a = e.indexOf(":");
    if (-1 === a) return (0, t.jsx)("span", {
     children: e
    });
    let i = e.substring(0, a + 1),
     l = e.substring(a + 1).trim();
    return (0, t.jsxs)(t.Fragment, {
     children: [(0, t.jsx)("span", {
      className: (0, r.P)("text-muted", n && "capitalize"),
      children: i
     }), " ", (0, t.jsx)("span", {
      className: s,
      children: l
     })]
    })
   }(n.rawText, v, C) : i === eE.f.COMPANIES && "name" in n ? (0, t.jsx)("span", {
    className: C,
    children: n.name
   }) : i === eE.f.PEOPLE && "name" in n ? (0, t.jsx)("span", {
    className: C,
    children: (0, eR.u)(n.name, "display_name" in n ? n.display_name : void 0)
   }) : i === eE.f.CONVERSATIONS || i === eE.f.CHANNELS || i === eE.f.FOLDERS ? (0, t.jsx)("span", {
    className: C,
    children: j
   }) : j,
   T = i === eE.f.CONVERSATIONS || i === eE.f.CHANNELS || i === eE.f.FOLDERS || i === eE.f.COMPANIES || i === eE.f.PEOPLE,
   A = x && T,
   I = y && i === eE.f.HISTORY,
   L = T || i === eE.f.HISTORY;
  return (0, t.jsxs)("li", {
   className: (0, r.P)("flex items-center leading-5 text-sm", ew[f], x && "bg-secondary-hover", x && v && "rounded-lg"),
   onMouseEnter: () => {
    a(e), N(!0)
   },
   onMouseLeave: () => {
    a(null), N(!1)
   },
   children: [(0, t.jsxs)("button", {
    className: (0, r.P)("flex-1 flex items-center bg-transparent border border-transparent p-0 outline-none cursor-pointer text-left overflow-hidden font-normal", eS[f]),
    type: "button",
    onClick: e => {
     if (i === eE.f.ACTIONS) {
      "ask-ai" === n.type && ((0, b.X)(), m(n.text), h());
      return
     }
     if (i === eE.f.HISTORY) {
      u?.(n.rawText), l(n.rawText);
      return
     }
     if (i === eE.f.NARROW_SEARCH) {
      l(n.rawText), c?.();
      return
     }
     if (i === eE.f.COMPANIES && "name" in n) {
      if ((0, b.F)({
        BestMatchesSection: "company"
       }), !k) return;
      e.metaKey || e.ctrlKey ? (0, eT.L)(e => e.open(k, "_blank")) : p(k), h();
      return
     }
     if (i === eE.f.PEOPLE && "name" in n) {
      if ((0, b.F)({
        BestMatchesSection: "person"
       }), !k) return;
      e.metaKey || e.ctrlKey ? (0, eT.L)(e => e.open(k, "_blank")) : p(k), h();
      return
     }
     if (i !== eE.f.CONVERSATIONS && i !== eE.f.CHANNELS && i !== eE.f.FOLDERS) return;
     let t = "";
     i === eE.f.CONVERSATIONS ? t = "speech" : i === eE.f.CHANNELS ? t = "channel" : i === eE.f.FOLDERS && (t = "folder"), t && (0, b.F)({
      BestMatchesSection: t
     }), k && (e.metaKey || e.ctrlKey ? window.open(k, "_blank") : p(k), h())
    },
    ...k ? (0, eO.f)(k) : {},
    children: [(0, t.jsx)("span", {
     className: (0, r.P)("flex-shrink-0 p-0", v ? "text-default" : "text-muted"),
     children: _
    }), (0, t.jsxs)("div", {
     className: "leading-5 truncate min-w-0 flex-1",
     children: [O, R && (0, t.jsxs)("span", {
      className: (0, r.P)("text-muted", C),
      children: [" ", "— ", R]
     })]
    })]
   }), L && (0, t.jsxs)("span", {
    className: "flex h-full w-6 flex-shrink-0 items-center justify-center",
    children: [A && (0, t.jsx)(ek.f, {
     className: "block h-4 w-4 text-muted"
    }), I && (0, t.jsx)(w.f, {
     onClick: e => {
      e.stopPropagation(), "rawText" in n && o(n.rawText)
     },
     variant: "ghost",
     size: "sm",
     "aria-label": "Delete from history",
     className: "!h-6 !w-6",
     children: (0, t.jsx)(S.f, {
      size: 16
     })
    })]
   })]
  })
 }

 function ez({
  width: e,
  variant: n
 }) {
  return (0, t.jsxs)("li", {
   className: (0, r.P)("flex items-center", eC[n]),
   children: [(0, t.jsx)(eb.l, {
    className: "!w-4 !h-4 !min-w-0 rounded"
   }), (0, t.jsx)(eb.y, {
    size: "sm",
    className: e
   })]
  })
 }
 e.s(["f", 0, e$], 114818);
 let eD = ["w-2/5", "w-3/5"];

 function eq({
  title: e,
  suggestions: n,
  currentItemId: s,
  setCurrentItemId: a,
  type: i,
  setSearchQueryAndFetch: l,
  deleteFromHistory: o,
  onMoveCursorToEnd: c,
  onRecentQueryExecute: d,
  isLoading: u,
  variant: f = "classic"
 }) {
  return 0 === n.length ? u ? (0, t.jsxs)("div", {
   "data-testid": `search-suggestion-section-${i}`,
   children: [(0, t.jsx)("div", {
    className: (0, r.P)("text-sm leading-5", ey[f]),
    children: e
   }), (0, t.jsx)("ul", {
    className: "list-none m-0 p-0",
    children: Array.from({
     length: 2
    }).map((e, r) => (0, t.jsx)(ez, {
     width: eD[r % eD.length],
     variant: f
    }, r))
   })]
  }) : null : (0, t.jsxs)("div", {
   "data-testid": `search-suggestion-section-${i}`,
   children: [(0, t.jsx)("div", {
    className: (0, r.P)("text-sm leading-5", ey[f]),
    children: e
   }), (0, t.jsx)("ul", {
    className: "list-none m-0 p-0",
    children: n.map(({
     id: e,
     model: r
    }) => (0, t.jsx)(eH, {
     id: e,
     data: r,
     currentItemId: s,
     setCurrentItemId: a,
     type: i,
     setSearchQueryAndFetch: l,
     deleteFromHistory: o,
     onMoveCursorToEnd: c,
     onRecentQueryExecute: d,
     variant: f
    }, e))
   })]
  })
 }

 function eK({
  allSuggestions: e,
  currentItemId: n,
  setCurrentItemId: s,
  setSearchQueryAndFetch: a,
  deleteFromHistory: i,
  onMoveCursorToEnd: l,
  onRecentQueryExecute: o,
  isCompaniesLoading: c,
  isPeopleLoading: d,
  isOthersLoading: u,
  variant: f = "classic"
 }) {
  let p = (0, I.r)("advanced-search.suggestion_sections"),
   m = [{
    title: p("actions"),
    suggestions: e.actions,
    type: eE.f.ACTIONS
   }, {
    title: p("companies"),
    suggestions: e.companies,
    type: eE.f.COMPANIES,
    isLoading: c
   }, {
    title: p("people"),
    suggestions: e.people,
    type: eE.f.PEOPLE,
    isLoading: d
   }, {
    title: p("conversations"),
    suggestions: e.conversations,
    type: eE.f.CONVERSATIONS,
    isLoading: u
   }, {
    title: p("channels"),
    suggestions: e.channels,
    type: eE.f.CHANNELS,
    isLoading: u
   }, {
    title: p("folders"),
    suggestions: e.folders,
    type: eE.f.FOLDERS,
    isLoading: u
   }, {
    title: p("narrow_search"),
    suggestions: e.narrowSearch,
    type: eE.f.NARROW_SEARCH
   }, {
    title: p("recent_searches"),
    suggestions: e.history,
    type: eE.f.HISTORY
   }];
  return (0, t.jsx)("div", {
   className: (0, r.P)("overflow-y-auto", ev[f]),
   children: m.map(e => (0, t.jsx)(eq, {
    title: e.title,
    suggestions: e.suggestions,
    currentItemId: n,
    setCurrentItemId: s,
    type: e.type,
    setSearchQueryAndFetch: a,
    deleteFromHistory: i,
    onMoveCursorToEnd: l,
    onRecentQueryExecute: o,
    isLoading: e.isLoading,
    variant: f
   }, e.title))
  })
 }
 var eV = e.i(491482),
  eB = e.i(376217),
  eW = e.i(148274),
  eU = e.i(408491),
  eY = e.i(268497);
 let eQ = (0, eU.K)("conversation-search").createHistogram("duration", {
   unit: eY.f.MILLISECONDS,
   highPriority: !0,
   advice: {
    explicitBucketBoundaries: [0, .25, .5, 1, 2, 5, 10, 25, 50, 100, 250, 500, 1e3, 2500, 5e3, 1e4, 3e4]
   }
  }),
  eJ = {
   SPEAKER: "speaker",
   CHANNEL: "channel",
   FOLDER: "folder",
   IN: "in",
   START: "start",
   END: "end"
  },
  eX = {
   SPEAKER: `(${eJ.SPEAKER}\\s*:)`,
   CHANNEL: `(${eJ.CHANNEL}\\s*:)`,
   FOLDER: `(${eJ.FOLDER}\\s*:)`,
   IN: `(${eJ.IN}\\s*:)`,
   START: `(${eJ.START}\\s*:)`,
   END: `(${eJ.END}\\s*:)`
  };

 function eG() {
  return {
   SPEAKER: RegExp(eX.SPEAKER, "gi"),
   CHANNEL: RegExp(eX.CHANNEL, "gi"),
   FOLDER: RegExp(eX.FOLDER, "gi"),
   IN: RegExp(eX.IN, "gi"),
   START: RegExp(eX.START, "gi"),
   END: RegExp(eX.END, "gi")
  }
 }
 eG();
 let eZ = ["M-d-yyyy", "M/d/yyyy"],
  e0 = {
   MY_CONVERSATIONS: "my-conversations",
   ALL_CONVERSATIONS: "all-conversations",
   SHARED_WITH_ME: "shared-with-me",
   THIS_CONVERSATION: "this-conversation"
  },
  e1 = [eJ.IN, eJ.SPEAKER, eJ.CHANNEL, eJ.FOLDER, eJ.START, eJ.END];

 function e2(e) {
  let t = e.toLowerCase();
  return e1.some(e => t.includes(`${e}:`))
 }

 function e4(e, t, r, n) {
  return (0, d.useMemo)(() => {
   let s = e.conversations.map(e => ({
     id: `conversation-${e.id}`,
     type: eE.f.CONVERSATIONS,
     model: e
    })),
    a = e.channels.map(e => ({
     id: `channel-${e.id}`,
     type: eE.f.CHANNELS,
     model: e
    })),
    i = e.folders.map(e => ({
     id: `folder-${e.id}`,
     type: eE.f.FOLDERS,
     model: e
    })),
    l = (n.trim().length > 0 && !e2(n) ? e.calendar_meeting_participant_organizations ?? [] : []).map(e => ({
     id: `company-${e.latest_ts}-${e.name}`,
     type: eE.f.COMPANIES,
     model: e
    })),
    o = (n.trim().length > 0 && !e2(n) ? e.calendar_meeting_participant_emails ?? [] : []).map(e => ({
     id: `person-${e.latest_ts}-${e.name}`,
     type: eE.f.PEOPLE,
     model: e
    })),
    c = r.map(e => ({
     id: `narrowSearch-${e.rawText}`,
     type: eE.f.NARROW_SEARCH,
     model: e
    })),
    d = t.map(e => ({
     id: `history-${e.rawText}`,
     type: eE.f.HISTORY,
     model: e
    })),
    u = [];
   return n.trim().length > 0 && !e2(n) && u.push({
    id: "action-ask-ai",
    type: eE.f.ACTIONS,
    model: {
     type: "ask-ai",
     text: n
    }
   }), {
    conversations: s,
    channels: a,
    folders: i,
    companies: l,
    people: o,
    history: d,
    narrowSearch: c,
    actions: u
   }
  }, [e, r, t, n])
 }
 e.s(["b", 0, eZ, "H", 0, eJ, "C", 0, e0, "z", 0, eG, "X", 0, e2], 931033), e.s(["f", 0, e4], 682709);
 var e5 = e.i(909305),
  e3 = e.i(610659),
  e8 = e.i(730266),
  e6 = e.i(288047);

 function e9() {
  let e = (0, e3.f)(),
   t = (0, e6.f)(),
   r = (0, e8.f)(),
   n = (0, e5.f)({
    queries: [{
     queryKey: t.queryKey,
     queryFn: t.queryFn
    }, {
     queryKey: r.queryKey,
     queryFn: r.queryFn
    }, {
     queryKey: e.queryKey,
     queryFn: e.queryFn
    }]
   }),
   [s, a, i] = n,
   l = n.some(e => e.isLoading),
   o = n.find(e => e.error)?.error;
  return {
   dataSources: (0, d.useMemo)(() => ({
    speakers: s.data?.speakers || [],
    groups: a.data?.groups || [],
    folders: i.data?.folders || []
   }), [s.data?.speakers, a.data?.groups, i.data?.folders]),
   isLoading: l,
   error: o
  }
 }

 function e7(e, t, r, n = !1) {
  let [s, a] = (0, d.useState)(e);
  (0, d.useEffect)(() => {
   let t = setTimeout(() => {
    a(e)
   }, 250);
   return () => clearTimeout(t)
  }, [e]);
  let i = (0, d.useMemo)(() => t[t.length - 1], [t]),
   l = (0, d.useMemo)(() => (function(e, t) {
    let r = e.trim(),
     n = r.toLowerCase();
    for (let [e, s] of Object.entries(eJ)) {
     let a = s.toLowerCase(),
      i = `${a}:`,
      l = n.lastIndexOf(i);
     if (-1 === l) continue;
     let o = r.slice(l + i.length).trim();
     if (!o.includes(" ") && (!t || "term" === t.type || t.type === e.toLowerCase() && ("speaker" === t.type ? null === t.speaker : "channel" === t.type ? null === t.channel : "folder" === t.type && null === t.folder))) return {
      type: e.toLowerCase(),
      term: o
     }
    }
    return null
   })(s, i), [s, i]);
  return (0, d.useMemo)(() => {
   var a, o, c, d, u, f, p, m;
   let h, x;
   if (n && s !== e) return [];
   if (!s.trim()) {
    let e;
    return a = r, o = t, (e = []).push(...te("channel", "", `${eJ.CHANNEL}:`, o, a, 1)), e.push(...te("speaker", "", `${eJ.SPEAKER}:`, o, a, 1)), e.push(...te("folder", "", `${eJ.FOLDER}:`, o, a, 1)), e
   }
   if (l) {
    let e = l.type.toUpperCase();
    if (!(e in eJ)) return [];
    let n = eJ[e],
     a = s.toLowerCase().lastIndexOf(`${n}:`),
     i = a > 0 ? s.slice(0, a).trim() : "";
    return function(e, t, r, n, s) {
     let a = e.toUpperCase();
     if (!(a in eJ)) return [];
     let i = eJ[a];
     return te(e, t, r ? `${r} ${i}:` : `${i}:`, n, s, 4)
    }(l.type, l.term, i, t, r)
   }
   if (t.length >= 2) {
    let e = t[t.length - 2];
    if (i?.type === "term" && (c = e) && ("speaker" === c.type || "channel" === c.type || "folder" === c.type)) {
     let n = "speaker" === (d = e).type || "channel" === d.type || "folder" === d.type ? d.type : null;
     if (n) {
      return te(n, (e.value || "") + (i.value || ""), (u = t).length <= 1 ? "" : u.slice(0, -1).map(e => e.rawText).join(" ").trim(), t, r, 4)
     }
    }
   }
   return f = s, p = t, m = r, (h = []).push(...te("channel", x = f.trim(), `${eJ.CHANNEL}:`, p, m, 1)), h.push(...te("speaker", x, `${eJ.SPEAKER}:`, p, m, 1)), h.push(...te("folder", x, `${eJ.FOLDER}:`, p, m, 1)), h
  }, [n, e, s, t, r, l, i])
 }

 function te(e, t, r, n, s, a) {
  var i, l, o, c, d, u, f, p, m, h, x, g, y, N, v;
  switch (e) {
   case "speaker":
    return i = t, l = r, o = n, c = s.speakers, d = a, tt(c, i, e => e.speaker_name, new Set(o.filter(e => "speaker" === e.type && null !== e.speaker).map(e => e.speaker).filter(e => null !== e).map(e => e.id)), d).map(e => ({
     type: "speaker",
     value: e.speaker_name || "",
     rawText: `${l}${e.speaker_name||""}`,
     speaker: e
    }));
   case "channel":
    return u = t, f = r, p = n, m = s.groups, h = a, tt(m, u, e => e.name ?? void 0, new Set(p.filter(e => "channel" === e.type && null !== e.channel).map(e => e.channel).filter(e => null !== e).map(e => e.id)), h).map(e => ({
     type: "channel",
     value: e.name || "",
     rawText: `${f}${e.name||""}`,
     channel: e
    }));
   case "folder":
    return x = t, g = r, y = n, N = s.folders, v = a, tt(N, x, e => e.folder_name, new Set(y.filter(e => "folder" === e.type && null !== e.folder).map(e => e.folder).filter(e => null !== e).map(e => e.id)), v).map(e => ({
     type: "folder",
     value: e.folder_name || "",
     rawText: `${g}${e.folder_name||""}`,
     folder: e
    }));
   default:
    return []
  }
 }

 function tt(e, t, r, n, s) {
  if (!t) return e.filter(e => !n.has(e.id)).slice(0, s);
  let a = new Set,
   i = e.filter(e => {
    if (n.has(e.id) || a.has(e.id)) return !1;
    let s = r(e);
    return !!s && s === t && (a.add(e.id), !0)
   }),
   l = e.filter(e => {
    if (n.has(e.id) || a.has(e.id)) return !1;
    let s = r(e);
    return !!s && !!s.startsWith(t) && (a.add(e.id), !0)
   }),
   o = e.filter(e => {
    if (n.has(e.id) || a.has(e.id)) return !1;
    let s = r(e);
    return !!s && -1 !== s.indexOf(t) && (a.add(e.id), !0)
   }),
   c = t.toLowerCase();
  return [...i, ...l, ...o, ...e.filter(e => {
   if (n.has(e.id) || a.has(e.id)) return !1;
   let t = r(e);
   if (!t) return !1;
   let s = t.toLowerCase();
   return (!!(s === c || s.startsWith(c)) || -1 !== s.indexOf(c)) && (a.add(e.id), !0)
  })].slice(0, s)
 }
 e.s(["f", 0, e9], 364269), e.s(["f", 0, e7], 254593);
 var tr = e.i(778733);
 let tn = "ADVANCED_SEARCH_HISTORY";

 function ts() {
  let [e, t] = (0, d.useState)(() => {
   let e = (0, tr.k)(tn, !0, !0);
   return e && Array.isArray(e) ? e.map(e => String(e).trim()).filter(Boolean) : []
  });
  (0, d.useEffect)(() => {
   (0, tr.O)(tn, e, !0, !0)
  }, [e]);
  let r = (0, d.useCallback)(e => {
    let r = e.trim();
    r && t(e => {
     let t = [],
      n = e.indexOf(r),
      s = 0,
      a = e.length;
     for (; - 1 !== n && s < a;) t.push(n), n = e.indexOf(r, n + 1), s++;
     let i = [...e];
     for (let e = t.length - 1; e >= 0; e--) i.splice(t[e], 1);
     return i.unshift(r), i.slice(0, 20)
    })
   }, []),
   n = (0, d.useCallback)(e => {
    t(t => t.filter(t => t !== e))
   }, []),
   s = (0, d.useCallback)(t => {
    let r;
    if (t.trim()) {
     let n = t.toLowerCase();
     r = e.filter(e => e.toLowerCase().includes(n)).slice(0, 3)
    } else r = e.slice(0, 7);
    return r.map(e => ({
     type: "term",
     value: e,
     rawText: e
    }))
   }, [e]);
  return {
   historyStrings: e,
   addToHistory: r,
   deleteFromHistory: n,
   getFilteredHistory: s
  }
 }
 e.s(["f", 0, ts], 214839);
 var ta = e.i(965296),
  ti = e.i(472293);

 function tl(e, t, r = {}) {
  return {
   ...r,
   queryKey: ["getBestMatches", e, t],
   queryFn: async () => (await ti.Pu({
    query: {
     search_string: e,
     ...t ? {
      categories: t
     } : {}
    },
    throwOnError: !0
   })).data
  }
 }
 let to = {
   calendar_meeting_participant_organizations: [],
   calendar_meeting_participant_emails: []
  },
  tc = {
   calendar_meeting_participant_emails: []
  },
  td = {
   conversations: [],
   channels: [],
   folders: []
  };

 function tu() {
  let [e, t] = (0, d.useState)(""), r = (0, u.t)(t, ta.d / 5), n = (0, p.g)("people_tags_rollout", "enabled"), s = e.trim().length > 0, a = s && n, i = 5 * ta.I, l = 10 * ta.I, o = tl(e, "companies"), c = tl(e, "people"), f = tl(e, "conversations,channels,folders"), [m, h, x] = (0, e5.f)({
   queries: [{
    queryKey: o.queryKey,
    queryFn: o.queryFn,
    enabled: s,
    staleTime: i,
    gcTime: l
   }, {
    queryKey: c.queryKey,
    queryFn: c.queryFn,
    enabled: a,
    staleTime: i,
    gcTime: l
   }, {
    queryKey: f.queryKey,
    queryFn: f.queryFn,
    enabled: s,
    staleTime: i,
    gcTime: l
   }]
  });
  return {
   data: (0, d.useMemo)(() => {
    let e = m.data ?? to,
     t = h.data ?? tc,
     r = x.data ?? td;
    return {
     conversations: r.conversations ?? [],
     channels: r.channels ?? [],
     folders: r.folders ?? [],
     calendar_meeting_participant_organizations: e.calendar_meeting_participant_organizations ?? [],
     calendar_meeting_participant_emails: t.calendar_meeting_participant_emails ?? []
    }
   }, [m.data, h.data, x.data]),
   error: m.error ?? h.error ?? x.error,
   isLoading: m.isLoading || h.isLoading || x.isLoading,
   isCompaniesLoading: m.isLoading,
   isPeopleLoading: h.isLoading,
   isOthersLoading: x.isLoading,
   getSuggestions: r
  }
 }

 function tf(e, t) {
  if (e.startsWith("/u/") && t.otid) return {
   otid: t.otid
  };
  if ("/my-notes" === e) return {
   scope: "my-conversations"
  };
  if ("/all-notes" === e) return {
   scope: "all-conversations"
  };
  if ("/shared-notes" === e) return {
   scope: "shared-with-me"
  };
  let r = t.groupId ?? t["group-id"] ?? e.match(/^\/group\/([^/]+)/)?.[1],
   n = Array.isArray(r) ? r[0] : r;
  if (e.startsWith("/group/") && n) {
   let e = Number(n);
   if (!Number.isNaN(e)) return {
    groupId: e
   }
  }
  let s = t.id ?? t.folderId ?? e.match(/^\/folder\/([^/]+)/)?.[1],
   a = Array.isArray(s) ? s[0] : s;
  if (e.startsWith("/folder/") && a) {
   let e = Number(a);
   if (!Number.isNaN(e)) return {
    folderId: e
   }
  }
  return null
 }

 function tp(e, t, r) {
  if (e?.otid) return "in:This Conversation ";
  if (e?.groupId) {
   let r = t.find(t => t.id === e.groupId);
   return r?.name ? `channel:${r.name} ` : ""
  }
  if (e?.folderId) {
   let t = r.find(t => t.id === e.folderId);
   return t?.folder_name ? `folder:${t.folder_name} ` : ""
  }
  return e?.scope === "my-conversations" ? "in:My Conversations " : e?.scope === "all-conversations" ? "in:All Conversations " : e?.scope === "shared-with-me" ? "in:Shared With Me " : ""
 }
 e.s(["f", 0, tu], 718980), e.s(["T", 0, tf, "h", 0, tp], 967792);
 var tm = e.i(116576),
  th = e.i(839504);

 function tx(e, t, r) {
  let n = function(e) {
    let t = [],
     r = eG(),
     n = {
      SPEAKER: "speaker",
      CHANNEL: "channel",
      FOLDER: "folder",
      IN: "in",
      START: "start",
      END: "end"
     };
    for (let s of Object.keys(r)) {
     let a = r[s],
      i = n[s],
      l = a.exec(e);
     for (; null !== l;)(0 === l.index || " " === e[l.index - 1]) && t.push({
      type: i,
      text: l[0],
      start: l.index,
      end: l.index + l[0].length
     }), l = a.exec(e)
    }
    return t.sort((e, t) => e.start - t.start), t
   }(e),
   {
    terms: s,
    filteredKeys: a
   } = function(e, t) {
    let r = [],
     n = 0;
    for (let s of t) r.push(e.slice(n, s.start)), n = s.end;
    r.push(e.slice(n));
    let s = [],
     a = [];
    s.push(r[0]);
    for (let e = 1; e < r.length; e++) {
     let n = r[e],
      i = t[e - 1];
     0 === n.trim().length ? t[e] ? r[e + 1] = i.text + r[e + 1] : s[s.length - 1] += i.text + n : (a.push(i), s.push(n))
    }
    return {
     terms: s,
     filteredKeys: a
    }
   }(e, n),
   {
    terms: i,
    keys: l,
    values: o
   } = function(e, t, r, n) {
    let s = [e[0]],
     a = [],
     i = [];
    for (let l = 1; l < e.length; l++) {
     let o = t[l - 1],
      c = e[l],
      d = function(e) {
       let t = e.trim().split(" ").filter(e => e.length > 0),
        r = [];
       for (let e = 0; e < t.length; e++) {
        let n = t.slice(0, e + 1).join(" ");
        r.push(n)
       }
       return r
      }(c),
      u = null;
     switch (o.type) {
      case "speaker":
       u = tg(r.speakers, e => e.speaker_name.trim(), d, !1);
       break;
      case "channel":
       u = tg(r.groups, e => e.name?.trim() ?? "", d, !1);
       break;
      case "folder":
       u = tg(r.folders, e => e.folder_name.trim(), d, !1, e => e.id === n?.preferredFolderId);
       break;
      case "in":
       u = tg([{
        scope: e0.MY_CONVERSATIONS,
        text: "My Conversations"
       }, {
        scope: e0.ALL_CONVERSATIONS,
        text: "All Conversations"
       }, {
        scope: e0.SHARED_WITH_ME,
        text: "Shared with Me"
       }, {
        scope: e0.THIS_CONVERSATION,
        text: "This Conversation"
       }], e => e.text.toLowerCase(), d, !1);
       break;
      case "start":
      case "end":
       u = function(e) {
        if (!e) return null;
        for (let t of eZ) {
         let r = (0, th.f)(e.trim(), t, new Date);
         if ((0, tm.f)(r)) return {
          model: r,
          text: e,
          startOffset: e.match(/\S/)?.index ?? 0,
          endOffset: e.length
         }
        }
        return null
       }(d[0])
     }
     if (u?.model) {
      a.push(o);
      let e = c.trimStart(),
       t = c.substring(0, c.length - e.length),
       r = {
        ...u,
        text: t + u.text
       };
      i.push(r);
      let n = u.text,
       l = "in" === o.type ? e.toLowerCase() : e,
       d = "in" === o.type ? n.toLowerCase() : n,
       f = l.indexOf(d);
      if (-1 !== f) {
       let t = e.slice(f + n.length).trimStart();
       s.push(t)
      } else s.push("")
     } else s[s.length - 1] += o.text + c
    }
    return {
     terms: s,
     keys: a,
     values: i
    }
   }(s, a, t, r);
  return function(e, t, r) {
   let n = [],
    s = e[0]?.trim();
   s && n.push({
    type: "term",
    value: s,
    rawText: e[0]
   });
   for (let s = 0; s < t.length; s++) {
    let a = t[s],
     i = r[s],
     l = e[s + 1];
    if (!a || !i || void 0 === l) continue;
    switch (a.type) {
     case "speaker":
      n.push({
       type: "speaker",
       value: i.text.trim(),
       rawText: a.text + i.text,
       speaker: i.model
      });
      break;
     case "channel":
      n.push({
       type: "channel",
       value: i.text.trim(),
       rawText: a.text + i.text,
       channel: i.model
      });
      break;
     case "folder":
      n.push({
       type: "folder",
       value: i.text.trim(),
       rawText: a.text + i.text,
       folder: i.model
      });
      break;
     case "in": {
      let e = i.model;
      n.push({
       type: "in",
       value: i.text.trim(),
       rawText: a.text + i.text,
       scope: e?.scope || "all-conversations"
      });
      break
     }
     case "start":
      n.push({
       type: "start",
       value: i.text.trim(),
       rawText: a.text + i.text,
       date: i.model
      });
      break;
     case "end":
      n.push({
       type: "end",
       value: i.text.trim(),
       rawText: a.text + i.text,
       date: i.model
      })
    }
    let o = l.trim();
    o && n.push({
     type: "term",
     value: o,
     rawText: l
    })
   }
   return n
  }(i, l, o)
 }

 function tg(e, t, r, n, s) {
  let a = null,
   i = "",
   l = 0,
   o = 0;
  for (let c = 0; c < r.length; c++) {
   let d = !0,
    u = null,
    f = r[c],
    p = n ? f.trim() : f.trim().toLowerCase();
   for (let r of e) {
    let e = t(r).replace(/\s/g, " "),
     a = n ? e : e.toLowerCase();
    a === p ? ((!u || !s?.(u) || s(r)) && (u = r), d = !1) : a.startsWith(p) && (d = !1)
   }
   if (u && (a = u, i = f, o = (l = f.match(/\S/)?.index ?? 0) + p.length), d) break
  }
  return a ? {
   model: a,
   text: i,
   startOffset: l,
   endOffset: o
  } : null
 }

 function ty({
  context: e
 }) {
  let {
   data: n,
   getSuggestions: s,
   isCompaniesLoading: l,
   isPeopleLoading: f,
   isOthersLoading: m
  } = tu(), {
   dataSources: x
  } = e9(), [y, C] = (0, d.useState)(""), [w, S] = (0, d.useState)(null), [E, _] = (0, d.useState)(!1), O = (0, d.useRef)(!1), T = (0, d.useRef)(!1), {
   width: A
  } = (0, u.x)(), {
   isDesktop: I
  } = (0, a.z)(), M = (0, i.I)(I) ? "desktop-tabs" : "classic", F = (0, d.useMemo)(() => tp(e, x.groups, x.folders), [e, x.groups, x.folders]), P = !!((e?.groupId || e?.folderId) && !F);
  (0, d.useEffect)(() => {
   !P && (C(F), F && (T.current = !0))
  }, [F, P]);
  let $ = "desktop-tabs" === M ? 600 : Math.min((A || 800) - 40, 800),
   {
    addToHistory: H,
    getFilteredHistory: z,
    deleteFromHistory: D
   } = ts(),
   q = (0, d.useMemo)(() => L(tx(y, x, {
    preferredFolderId: e?.folderId
   })), [y, x, e?.folderId]),
   {
    results: K,
    reset: V,
    fetchResults: B,
    isLoading: W
   } = function(e, t) {
    let r = (0, eB.d)(),
     {
      group: n
     } = (0, p.d)(h.g, {
      enabled: !!t?.otid
     }),
     s = eW.j.includes(n ?? "") ? "treatment" : "control" === n ? "control" : void 0,
     {
      mutateAsync: a,
      data: i,
      isPending: l,
      error: o,
      reset: c
     } = (0, eV.f)({
      retry: !1,
      mutationFn: async ({
       params: e,
       measurement: t
      }) => {
       let n = "error";
       try {
        let s = await r.fetchQuery((0, h.n)(e, {}, {
         localSearchEnabled: t?.cohort === "treatment"
        }));
        return (void 0 === s.status || "OK" === s.status) && Array.isArray(s.hits) && (n = s.hits.length > 0 ? "hit" : "zero_hit"), s
       } finally {
        var s, a, i;
        t && (s = t.startedAt, a = t.cohort, i = n, eQ.record(performance.now() - s, {
         cohort: a,
         outcome: i
        }))
       }
      }
     });
    return {
     results: i ?? null,
     fetchResults: (0, d.useCallback)(async () => {
      let r = (0, k.r)(e, t);
      try {
       await a({
        params: r,
        measurement: r.otid && s ? {
         cohort: s,
         startedAt: performance.now()
        } : void 0
       })
      } catch {}
     }, [s, a, t, e]),
     isLoading: l,
     error: o,
     reset: c
    }
   }(q, (0, d.useMemo)(() => e?.otid ? {
    otid: e.otid
   } : void 0, [e?.otid]));
  (0, N.f)({
   onTrack: () => (0, b.o)({
    IsNavigateBack: !1,
    ListItemCount: 0,
    SearchCount: 0
   })
  });
  let U = (0, d.useRef)(q),
   Y = (0, o.F)(v.f);
  (0, d.useEffect)(() => {
   K && Y(K)
  }, [K, Y]), (0, d.useEffect)(() => {
   K && (0, b.p)({
    CriteriaCount: (0, j.k)(U.current),
    FilterTypeList: (0, j.F)(U.current),
    ListItemCount: K.hits?.length || 0
   })
  }, [K]);
  let Q = e7(y, q, x, null != e),
   J = e4(n, z(y), Q, y),
   X = (0, d.useMemo)(() => "desktop-tabs" === M ? Object.fromEntries(Object.keys(J).map(e => [e, J[e].slice(0, 3)])) : J, [J, M]),
   G = (0, d.useCallback)(() => {
    let e = q.some(e => "term" === e.type),
     t = q.some(e => "speaker" === e.type);
    return e || t
   }, [q]);
  (0, d.useEffect)(() => {
   O.current ? (O.current = !1, G() && (U.current = q, B())) : (V(), S(null))
  }, [y, V, B, G]);
  let Z = e => {
    O.current = !0, C(e)
   },
   ee = () => {
    T.current = !0
   },
   et = () => {
    (0, b.D)({
     CriteriaCount: (0, j.k)(q),
     FilterTypeList: (0, j.F)(q)
    }), G() && (U.current = q, B(), y.trim() && H(y))
   },
   er = (0, d.useCallback)(e => {
    let t = L(tx(e, x));
    (0, b.h)({
     CriteriaCount: (0, j.k)(t)
    })
   }, [x]);
  return ! function(e, t, r, n = !0, s = "", a, i, l, o) {
   let u = (0, c.useRouter)(),
    f = e_(),
    {
     hideModal: p
    } = (0, g.i)(tS),
    m = (0, d.useMemo)(() => [...e.actions, ...e.companies, ...e.people, ...e.conversations, ...e.channels, ...e.folders, ...e.narrowSearch, ...e.history], [e]),
    h = (0, d.useMemo)(() => t ? m.findIndex(e => e.id === t) : -1, [t, m]);
   (0, d.useEffect)(() => {
    let c = c => {
     if (!c.isComposing && n) {
      if ("ArrowUp" === c.key || "ArrowDown" === c.key) {
       let e;
       if (0 === m.length) return;
       if (c.preventDefault(), "ArrowDown" === c.key)
        if (-1 === h) e = 0;
        else {
         if (h >= m.length - 1) return;
         e = h + 1
        }
       else {
        if (-1 === h) return;
        if (0 === h) return void r(null);
        e = h - 1
       }
       r(m[e].id);
       return
      }
      "Enter" === c.key && (c.preventDefault(), function({
       allSuggestions: e,
       currentId: t,
       searchQuery: r,
       setSearchQueryAndFetch: n,
       fetchResults: s,
       onMoveCursorToEnd: a,
       onRecentQueryExecute: i,
       navigateToOtterChat: l,
       hideModal: o,
       router: c
      }) {
       let d = function(e, t) {
        if (!e) return null;
        let r = t.actions.find(t => t.id === e);
        if (r) return {
         item: r,
         type: eE.f.ACTIONS
        };
        let n = t.companies.find(t => t.id === e);
        if (n) return {
         item: n,
         type: eE.f.COMPANIES
        };
        let s = t.people.find(t => t.id === e);
        if (s) return {
         item: s,
         type: eE.f.PEOPLE
        };
        let a = t.conversations.find(t => t.id === e);
        if (a) return {
         item: a,
         type: eE.f.CONVERSATIONS
        };
        let i = t.channels.find(t => t.id === e);
        if (i) return {
         item: i,
         type: eE.f.CHANNELS
        };
        let l = t.folders.find(t => t.id === e);
        if (l) return {
         item: l,
         type: eE.f.FOLDERS
        };
        let o = t.narrowSearch.find(t => t.id === e);
        if (o) return {
         item: o,
         type: eE.f.NARROW_SEARCH
        };
        let c = t.history.find(t => t.id === e);
        return c ? {
         item: c,
         type: eE.f.HISTORY
        } : null
       }(t, e);
       if (d) {
        let {
         item: e,
         type: t
        } = d;
        if (t === eE.f.ACTIONS) {
         let t = e.model;
         "ask-ai" === t.type && (l(t.text), o());
         return
        }
        if (t === eE.f.HISTORY) {
         let t = e.model;
         i?.(t.rawText), n?.(t.rawText), a?.();
         return
        }
        if (t === eE.f.NARROW_SEARCH) {
         let t = e.model;
         n?.(t.rawText), a?.();
         return
        }
        if (t === eE.f.COMPANIES || t === eE.f.PEOPLE) {
         let {
          name: r
         } = e.model, n = t === eE.f.PEOPLE;
         (0, b.F)({
          BestMatchesSection: n ? "person" : "company"
         });
         let s = n ? ei.H.VIEW_PERSON : ei.H.VIEW_COMPANY;
         c.push(`${s}/${encodeURIComponent(r)}`), o();
         return
        }
        if (t === eE.f.CONVERSATIONS || t === eE.f.CHANNELS || t === eE.f.FOLDERS) {
         let r = e.model.id;
         c.push(e$(t, r)), o()
        }
        return
       }
       "" !== r.trim() && s && s()
      }({
       allSuggestions: e,
       currentId: t,
       searchQuery: s,
       setSearchQueryAndFetch: a,
       fetchResults: i,
       onMoveCursorToEnd: l,
       onRecentQueryExecute: o,
       navigateToOtterChat: f,
       hideModal: p,
       router: u
      }))
     }
    };
    return window.addEventListener("keydown", c), () => {
     window.removeEventListener("keydown", c)
    }
   }, [h, m, r, t, n, e, s, a, i, u, p, l, f, o])
  }(X, w, S, E, y, Z, et, ee, er), (0, t.jsxs)("div", {
   className: (0, r.P)("flex flex-col min-h-[100px] bg-default border-subtle border-[1px] shadow-lg [-webkit-app-region:no-drag]", eN[M], "classic" === M && (I ? "-ml-3.5" : "-ml-[11px]")),
   style: {
    width: `${$}px`,
    maxHeight: "calc(100dvh - var(--relative-portal-top, 0px) - 8px)"
   },
   children: [(0, t.jsx)("div", {
    className: (0, r.P)("desktop-tabs" === M ? void 0 : I ? "px-3.5 py-2.5" : "px-2.5 py-3"),
    children: (0, t.jsx)(R, {
     getSuggestions: s,
     searchQuery: y,
     setSearchQuery: C,
     setSearchQueryAndFetch: Z,
     parsedSearchParams: q,
     fetchResults: et,
     currentItemId: w,
     allSuggestions: X,
     onFocusChange: _,
     totalResults: K?.hits?.length || 0,
     moveCursorToEndRef: T,
     variant: M
    })
   }), K || W ? (0, t.jsx)(ex, {
    results: K,
    groups: x.groups,
    dataSources: x,
    parsedSearchParams: q,
    setSearchQueryAndFetch: Z,
    onMoveCursorToEnd: ee,
    isLoading: W,
    searchQuery: y,
    context: e
   }) : (0, t.jsx)(eK, {
    allSuggestions: X,
    currentItemId: w,
    setCurrentItemId: S,
    setSearchQueryAndFetch: Z,
    deleteFromHistory: D,
    onMoveCursorToEnd: ee,
    onRecentQueryExecute: er,
    isCompaniesLoading: l,
    isPeopleLoading: f,
    isOthersLoading: m,
    variant: M
   })]
  })
 }
 e.s(["f", 0, tx], 188787);
 var tN = e.i(354736);
 let tv = (0, e.i(606214).g)(null);

 function tC({
  onOpen: e
 }) {
  let n = (0, d.useRef)(null),
   l = (0, o.F)(tv),
   [c, p] = (0, d.useState)("⌘"),
   {
    isDesktop: m
   } = (0, a.z)(),
   h = (0, i.I)(m),
   {
    buttonSurfaceClass: x,
    chipSizeClass: g
   } = (0, tN.f)(),
   {
    width: y
   } = (0, u.x)(),
   N = y && y < f.S && m;
  (0, d.useEffect)(() => {
   p((0, s.F)() ? "⌘" : "Ctrl")
  }, []);
  let v = (0, d.useCallback)(() => {
   ! function() {
    if (!n.current) return;
    let e = n.current.getBoundingClientRect(),
     t = e.left,
     r = e.top;
    l({
     top: r,
     left: t,
     width: e.width,
     height: e.height
    })
   }(), e()
  }, [e]);
  return ((0, d.useEffect)(() => {
   let e = e => {
    ((0, s.F)() ? e.metaKey : e.ctrlKey) && "k" === e.key && (e.preventDefault(), e.stopPropagation(), v())
   };
   return document.addEventListener("keydown", e), () => {
    document.removeEventListener("keydown", e)
   }
  }, [v]), N) ? (0, t.jsx)("button", {
   ref: n,
   onClick: v,
   "data-testid": "advanced-search-bar",
   className: (0, r.P)("flex shrink-0 items-center justify-center rounded-md [-webkit-app-region:no-drag]", h && "!rounded-lg", g ?? "w-8 h-8", x),
   children: (0, t.jsx)(E.f, {
    size: 20,
    className: "shrink-0"
   })
  }) : (0, t.jsx)("div", {
   className: "flex h-full items-center flex-grow pr-1 [-webkit-app-region:no-drag]",
   children: (0, t.jsx)(C.f, {
    ref: n,
    onClick: v,
    variant: "ghost",
    className: (0, r.P)("flex rounded-lg w-full min-w-0 px-2 justify-between items-center gap-2 hover:bg-default-hover transition-colors duration-100 border border-subtle bg-transparent max-w-[340px] [&>[data-label]]:flex-1 [&>[data-label]]:text-left [-webkit-app-region:no-drag]", m && (0, r.P)("flex-grow max-w-96", x), h && "h-10 !font-normal !rounded-lg"),
    "data-testid": "advanced-search-bar",
    iconStart: (0, t.jsx)(E.f, {
     size: 20,
     className: "shrink-0"
    }),
    iconEnd: (0, t.jsxs)("span", {
     className: (0, r.P)("text-sm text-muted hidden sm:block", h && "!font-normal"),
     children: [c, "K"]
    }),
    children: (0, t.jsx)("span", {
     className: (0, r.P)("text-sm text-muted truncate", h ? "!font-normal" : "font-light"),
     children: "Ask or search"
    })
   })
  })
 }

 function tw(e) {
  let t = (0, c.useSearchParams)(),
   r = (0, c.useParams)(),
   n = (0, eB.d)(),
   [s, a] = (0, o.q)(v.f),
   {
    dataSources: i,
    isLoading: l
   } = e9(),
   u = r.otid,
   f = t.get("q"),
   p = (0, d.useMemo)(() => f ? tx(f, i) : [], [f, i]),
   m = e ? u : void 0,
   x = (0, d.useMemo)(() => (0, k.r)(p, {
    otid: m
   }), [p, m]),
   g = !!(x.otid && e?.experimentsLoading),
   y = !!(x.otid && e?.localSearchEnabled);
  (0, d.useEffect)(() => {
   if (!f) return void a(null);
   if (l || g || !u || null !== s) return;
   let e = !0;
   return (async () => {
    try {
     let t = await n.fetchQuery((0, h.n)(x, {}, {
      localSearchEnabled: y
     }));
     e && a(e => e ?? t)
    } catch (e) {}
   })(), () => {
    e = !1
   }
  }, [f, u, s, n, a, l, g, x, y])
 }
 e.s(["f", 0, tw], 765703);
 let tS = "advanced-search-modal";

 function tE({
  context: e
 }) {
  let {
   hideModal: r
  } = (0, g.C)(), s = (0, o.y)(tv), a = (0, d.useRef)(null);
  (0, d.useEffect)(() => {
   let e = a.current;
   if (!e || !s?.width || !s?.height) return;
   let t = s.left,
    r = s.top,
    n = s.width,
    i = s.height,
    l = e.getBoundingClientRect(),
    o = n / Math.max(l.width, 1),
    c = i / Math.max(l.height, 1),
    d = t - l.left,
    u = r - l.top;
   e.style.willChange = "transform, opacity", e.style.transformOrigin = "top left", e.style.transform = `translate(${d}px, ${u}px) scale(${o}, ${c})`, e.style.opacity = "0.001", requestAnimationFrame(() => {
    e.style.transition = "transform 100ms cubic-bezier(0.2, 0, 0, 1), opacity 100ms ease-out", e.style.transform = "translate(0px, 0px) scale(1, 1)", e.style.opacity = "1";
    let t = () => {
     e.style.transition = "", e.style.willChange = "", e.removeEventListener("transitionend", t)
    };
    e.addEventListener("transitionend", t)
   })
  }, [s]);
  let i = (0, d.useCallback)(() => {
   r()
  }, [r]);
  return (0, x.f)(i), (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(n.f, {
    dimNativeTabs: !0,
    onClick: i,
    className: "z-[-1] [-webkit-app-region:no-drag]"
   }), (0, t.jsx)("div", {
    ref: a,
    children: (0, t.jsx)(ty, {
     context: e
    })
   })]
  })
 }

 function tb() {
  let e, n = (e = (0, c.usePathname)(), (0, p.g)("advanced_search_nextjs", "treatment") || (0, y.y)(e)),
   o = (0, c.usePathname)(),
   x = (0, c.useParams)(),
   {
    isActive: N,
    showModal: v,
    toggle: C
   } = (0, g.i)(tS),
   {
    width: w
   } = (0, u.x)(),
   S = w && w < f.S,
   {
    isDesktop: E
   } = (0, a.z)(),
   b = (0, i.I)(E),
   k = S && E,
   [j, _] = (0, d.useState)(null);
  return (0, d.useEffect)(() => {
   N ? _(tf(o, x)) : _(null)
  }, [N, o, x]), (tw({
   localSearchEnabled: (0, p.f)(h.g, {
    enabled: !!x.otid
   }),
   experimentsLoading: (0, p.J)({
    enabled: !!x.otid
   })
  }), (0, d.useEffect)(() => {
   let e = (0, s.F)() ? "cmd+k" : "ctrl+k";
   return (0, l.f)(e, {
    keyup: !1,
    keydown: !0
   }, e => {
    e.preventDefault(), C()
   }), () => {
    l.f.unbind(e)
   }
  }, [C]), n) ? (0, t.jsx)("div", {
   className: (0, r.P)("flex-grow max-w-[340px] min-w-0", k && "flex-grow-0 shrink-0"),
   children: (0, t.jsx)(m.f, {
    content: N && (0, t.jsx)(tE, {
     context: j
    }),
    placement: b ? "top-left" : "bottom",
    offset: E ? 0 : -45,
    align: E && !b ? "center" : "start",
    centerInViewport: !!(b && k),
    children: (0, t.jsx)(g.M, {
     modalKey: tS,
     children: (0, t.jsx)(tC, {
      onOpen: v
     })
    })
   })
  }) : null
 }
}, 179596, e => {
 "use strict";
 var t = e.i(215435),
  r = e.i(899824);
 e.s(["X", 0, function() {
  (0, r.z)((0, t.P0)({
   UIElementID: t.vw.searchChatPrompt
  }))
 }, "F", 0, function(e) {
  (0, r.z)((0, t.RO)({
   BestMatchesSection: e.BestMatchesSection
  }))
 }, "I", 0, function(e) {
  (0, r.z)((0, t.Ro)({
   ListItemImpressionsCount: e.ListItemImpressionsCount,
   ListItemViewsCount: e.ListItemViewsCount,
   SearchCount: e.SearchCount
  }))
 }, "o", 0, function(e) {
  (0, r.z)((0, t.ko)({
   IsNavigateBack: e.IsNavigateBack,
   ListItemCount: e.ListItemCount,
   SearchCount: e.SearchCount
  }))
 }, "J", 0, function() {
  (0, r.z)((0, t.Ls)(), {})
 }, "H", 0, function(e) {
  (0, r.z)((0, t.a2)({
   CriteriaCount: e.CriteriaCount
  }))
 }, "D", 0, function(e) {
  (0, r.z)((0, t.JL)({
   CriteriaCount: e.CriteriaCount,
   FilterTypeList: e.FilterTypeList
  }))
 }, "h", 0, function(e) {
  (0, r.z)((0, t.nV)({
   CriteriaCount: e.CriteriaCount
  }))
 }, "$", 0, function(e) {
  (0, r.z)((0, t.kU)({
   FilterType: e.FilterType,
   EditOperation: e.EditOperation,
   CriteriaCount: e.CriteriaCount
  }))
 }, "O", 0, function(e) {
  (0, r.z)((0, t.Wq)({
   ConversationID: e.ConversationID,
   ListItemImpressionsCount: e.ListItemImpressionsCount,
   ListItemOrdinal: e.ListItemOrdinal,
   ListItemViewsCount: e.ListItemViewsCount,
   SearchCount: e.SearchCount
  }))
 }, "N", 0, function(e) {
  (0, r.z)((0, t.a7)({
   SortByField: e.SortByField,
   SortOrder: e.SortOrder
  }))
 }, "p", 0, function(e) {
  (0, r.z)((0, t.uS)({
   CriteriaCount: e.CriteriaCount,
   FilterTypeList: e.FilterTypeList,
   ListItemCount: e.ListItemCount
  }))
 }])
}, 891497, e => {
 "use strict";
 e.s(["r", 0, function(e, t) {
  let r = {
    size: 500,
    session_id: crypto.randomUUID()
   },
   n = [],
   s = [],
   a = [],
   i = [];
  for (let t of e) switch (t.type) {
   case "term":
    t.value.trim() && n.push(t.value.trim());
    break;
   case "speaker":
    if (t.speaker) {
     let e = t.speaker.speaker_name.toString().replace(/,/g, ",,");
     s.push(e)
    }
    break;
   case "channel":
    t.channel?.id && i.push(t.channel.id.toString());
    break;
   case "folder":
    t.folder?.id && a.push(t.folder.id.toString());
    break;
   case "in":
    "this-conversation" !== t.scope && (r.in = t.scope);
    break;
   case "start":
    t.date && (r.begin_date = Math.floor(t.date.getTime() / 1e3));
    break;
   case "end":
    t.date && (r.end_date = Math.floor(t.date.getTime() / 1e3))
  }
  let l = n.join(" ").trim();
  l && (r.query = l), s.length > 0 && (r.speakers = s.join(",")), a.length > 0 && (r.folder_ids = a.join(",")), i.length > 0 && (r.group_ids = i.join(",")), r.relevance = !0;
  let o = e.some(e => "in" === e.type && "this-conversation" === e.scope);
  return o && t?.otid && (r.otid = t.otid, t?.sharingId && (r.sharing_id = t.sharingId)), t?.speechId !== void 0 && (r.speech_id = t.speechId), t?.sharingId === void 0 || o || (r.sharing_id = t.sharingId), r
 }, "M", 0, function(e) {
  return e.some(e => "term" !== e.type) ? "" : e.map(e => e.value.trim()).filter(Boolean).join(" ")
 }])
}, 58505, 191039, 584448, 832553, e => {
 "use strict";
 var t = e.i(215435);
 let r = {
  TERM: "term",
  SPEAKER: "speaker",
  CHANNEL: "channel",
  FOLDER: "folder",
  IN: "in",
  START: "start",
  END: "end"
 };

 function n(e) {
  switch (e) {
   case r.SPEAKER:
    return t.rv.speaker;
   case r.CHANNEL:
    return t.rv.group;
   case r.FOLDER:
    return t.rv.folder;
   case r.START:
    return t.rv.timeframeStart;
   case r.END:
    return t.rv.timeframeEnd;
   case r.IN:
    return t.rv.authorizationType;
   default:
    return
  }
 }
 e.s(["f", 0, r], 191039), e.s(["k", 0, function(e, t = !0) {
  return t ? e.length : e.filter(e => e.type !== r.TERM).length
 }, "s", 0, function(e) {
  return e ? t.zT.add : t.zT.delete
 }, "M", 0, n, "F", 0, function(e) {
  return [...new Set(e.filter(e => e.type !== r.TERM).map(e => e.type))].map(e => n(e)).filter(e => void 0 !== e)
 }, "N", 0, function(e) {
  switch (e) {
   case "relevant":
   default:
    return t.zh.relevance;
   case "recent":
    return t.zh.createdDate
  }
 }, "J", 0, function() {
  return t.Dc.descending
 }], 58505);
 let s = {
  CONVERSATIONS: "conversations",
  CHANNELS: "channels",
  FOLDERS: "folders",
  COMPANIES: "companies",
  PEOPLE: "people",
  HISTORY: "history",
  NARROW_SEARCH: "narrowSearch",
  ACTIONS: "actions"
 };
 e.s(["f", 0, s], 584448), e.s(["f", 0, function(e, t, n) {
  let a;
  if (1 !== t.length || t[0].type !== r.TERM || !n || n.type !== s.CONVERSATIONS && n.type !== s.FOLDERS && n.type !== s.CHANNELS) return null;
  if (n.type === s.CONVERSATIONS) a = n.model.name || "";
  else if (n.type === s.CHANNELS) a = n.model.name || "";
  else {
   if (n.type !== s.FOLDERS) return null;
   a = n.model.name || ""
  }
  let i = e.trim().toLowerCase(),
   l = a.toLowerCase();
  return l.startsWith(i) && i !== l ? a.slice(i.length) : null
 }], 832553)
}, 944844, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(484315);
 e.s(["f", 0, function(e, n = !0) {
  let s = (0, t.useRef)(null);
  (0, t.useEffect)(() => {
   if (!n) return;
   let e = e => {
    s.current = e
   };
   return document.addEventListener("keydown", e, !0), () => {
    document.removeEventListener("keydown", e, !0), s.current = null
   }
  }, [n]), (0, r.f)(() => !s.current?.defaultPrevented && e(), n)
 }])
}, 501055, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(962482),
  n = e.i(146524),
  s = e.i(812632),
  a = e.i(358361);
 e.s(["f", 0, function(e) {
  let {
   children: i,
   content: l,
   placement: o = "right",
   offset: c = 0,
   offsetX: d = 0,
   align: u = "center",
   clampToViewport: f = !1,
   viewportPadding: p = 8,
   centerInViewport: m = !1
  } = e, h = !0 === f || "x" === f || "xy" === f, x = !0 === f || "y" === f || "xy" === f, [g, y] = (0, n.useState)({
   top: 0,
   left: 0
  }), N = (0, n.useRef)(null), v = (0, n.useRef)(null);
  return (0, n.useLayoutEffect)(() => {
   if (!N.current || !l || !v.current || !(0, a.I)()) return;
   let e = N.current.getBoundingClientRect(),
    t = v.current.getBoundingClientRect(),
    r = (0, a.h)(e => e.scrollX, 0),
    n = (0, a.h)(e => e.scrollY, 0),
    s = e => {
     if (!x) return e;
     let r = (0, a.h)(e => e.innerHeight, 0),
      n = Math.max(0, Math.min(p, (r - t.height) / 2)),
      s = Math.max(n, r - t.height - n);
     return Math.max(n, Math.min(e, s))
    },
    i = e => {
     if (!h) return e;
     let r = (0, a.h)(e => e.innerWidth, 0),
      n = Math.max(0, Math.min(p, (r - t.width) / 2)),
      s = Math.max(n, r - t.width - n);
     return Math.max(n, Math.min(e, s))
    };
   switch (o) {
    case "right":
     y({
      top: s(e.top + n),
      left: i(e.right + r + c)
     });
     break;
    case "left":
     y({
      top: s(e.top + n - c),
      left: i(e.left + r - t.width - d)
     });
     break;
    case "top":
     y({
      top: s(e.top + n - t.height - c),
      left: i(e.left + r)
     });
     break;
    case "bottom": {
     let t = 0,
      r = v.current.getBoundingClientRect();
     if ("center" === u) {
      let n = e.width;
      t = e.left + n / 2 - r.width / 2
     }
     "start" === u && (t = e.left), h ? t = i(t) : t < 0 ? t = 0 : t + r.width > (0, a.h)(e => e.innerWidth, 0) && (t = (0, a.h)(e => e.innerWidth, 0) - r.width), y({
      top: s(e.bottom + n + c),
      left: t
     });
     break
    }
    case "top-left":
     if (m) {
      let s = (0, a.h)(e => e.innerWidth, 0),
       i = r + (s - t.width) / 2,
       l = i - r;
      l < 0 ? i = r : l + t.width > s && (i = r + Math.max(0, s - t.width)), y({
       top: e.top + n - c,
       left: i
      });
      break
     }
     y({
      top: e.top + n - c,
      left: e.left + r - d
     })
   }
  }, [o, c, l, u, d, f, p, m]), (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)("span", {
    ref: N,
    children: i
   }), !(0, s.Y)(l) && (0, t.jsx)(r.z, {
    ...e.portalProps,
    children: (0, t.jsx)("span", {
     ref: v,
     className: "z-[1000] fixed",
     style: {
      top: `${g.top}px`,
      left: `${g.left}px`,
      "--relative-portal-top": `${g.top}px`
     },
     children: l
    })
   })]
  })
 }])
}, 995739, e => {
 "use strict";
 var t = e.i(472293),
  r = e.i(536142);
 e.s(["g", 0, "web_local_conversation_search", "n", 0, function(n, s = {}, {
  localSearchEnabled: a = !1
 } = {}) {
  let i = ["advancedSearch", n, a];
  return {
   ...s,
   queryKey: i,
   queryFn: async ({
    client: s
   }) => {
    if (a && n.otid && n.query && n.query.length <= 255 && /^[a-z0-9]+(?: +[a-z0-9]+)*$/i.test(n.query) && Object.keys(n).every(e => ["otid", "query", "relevance", "session_id", "size"].includes(e)) && 0 !== n.size) try {
     let {
      searchCachedConversation: t
     } = await e.A(27631), r = t(s, n.otid, n.query);
     if (r) return r
    } catch {}
    let {
     data: i
    } = await t.Os({
     query: {
      ...n,
      appid: r.Y
     },
     throwOnError: !0
    });
    return i
   }
  }
 }])
}]);

//# sourceMappingURL=09ckbv08x5lx8.js.map