(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 160607, 197132, 863382, e => {
 "use strict";

 function t(e, t) {
  return "function" == typeof e ? e(t) : e
 }

 function n(e, n) {
  return l => {
   n.setState(n => ({
    ...n,
    [e]: t(l, n[e])
   }))
  }
 }

 function l(e) {
  return e instanceof Function
 }

 function a(e, t, n) {
  let l, a = [];
  return i => {
   let s, o;
   n.key && n.debug && (s = Date.now());
   let r = e(i);
   if (!(r.length !== a.length || r.some((e, t) => a[t] !== e))) return l;
   if (a = r, n.key && n.debug && (o = Date.now()), l = t(...r), null == n || null == n.onChange || n.onChange(l), n.key && n.debug && null != n && n.debug()) {
    let e = Math.round((Date.now() - s) * 100) / 100,
     t = Math.round((Date.now() - o) * 100) / 100,
     l = t / 16,
     a = (e, t) => {
      for (e = String(e); e.length < t;) e = " " + e;
      return e
     };
    console.info(`%c⏱ ${a(t,5)} /${a(e,5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0,Math.min(120-120*l,120))}deg 100% 31%);`, null == n ? void 0 : n.key)
   }
   return l
  }
 }

 function i(e, t, n, l) {
  return {
   debug: () => {
    var n;
    return null != (n = null == e ? void 0 : e.debugAll) ? n : e[t]
   },
   key: !1,
   onChange: l
  }
 }
 let s = "debugHeaders";

 function o(e, t, n) {
  var l;
  let a = {
   id: null != (l = n.id) ? l : t.id,
   column: t,
   index: n.index,
   isPlaceholder: !!n.isPlaceholder,
   placeholderId: n.placeholderId,
   depth: n.depth,
   subHeaders: [],
   colSpan: 0,
   rowSpan: 0,
   headerGroup: null,
   getLeafHeaders: () => {
    let e = [],
     t = n => {
      n.subHeaders && n.subHeaders.length && n.subHeaders.map(t), e.push(n)
     };
    return t(a), e
   },
   getContext: () => ({
    table: e,
    header: a,
    column: t
   })
  };
  return e._features.forEach(t => {
   null == t.createHeader || t.createHeader(a, e)
  }), a
 }

 function r(e, t, n, l) {
  var a, i;
  let s = 0,
   r = function(e, t) {
    void 0 === t && (t = 1), s = Math.max(s, t), e.filter(e => e.getIsVisible()).forEach(e => {
     var n;
     null != (n = e.columns) && n.length && r(e.columns, t + 1)
    }, 0)
   };
  r(e);
  let u = [],
   d = (e, t) => {
    let a = {
      depth: t,
      id: [l, `${t}`].filter(Boolean).join("_"),
      headers: []
     },
     i = [];
    e.forEach(e => {
     let s, r = [...i].reverse()[0],
      u = e.column.depth === a.depth,
      d = !1;
     if (u && e.column.parent ? s = e.column.parent : (s = e.column, d = !0), r && (null == r ? void 0 : r.column) === s) r.subHeaders.push(e);
     else {
      let a = o(n, s, {
       id: [l, t, s.id, null == e ? void 0 : e.id].filter(Boolean).join("_"),
       isPlaceholder: d,
       placeholderId: d ? `${i.filter(e=>e.column===s).length}` : void 0,
       depth: t,
       index: i.length
      });
      a.subHeaders.push(e), i.push(a)
     }
     a.headers.push(e), e.headerGroup = a
    }), u.push(a), t > 0 && d(i, t - 1)
   };
  d(t.map((e, t) => o(n, e, {
   depth: s,
   index: t
  })), s - 1), u.reverse();
  let c = e => e.filter(e => e.column.getIsVisible()).map(e => {
   let t = 0,
    n = 0,
    l = [0];
   return e.subHeaders && e.subHeaders.length ? (l = [], c(e.subHeaders).forEach(e => {
    let {
     colSpan: n,
     rowSpan: a
    } = e;
    t += n, l.push(a)
   })) : t = 1, n += Math.min(...l), e.colSpan = t, e.rowSpan = n, {
    colSpan: t,
    rowSpan: n
   }
  });
  return c(null != (a = null == (i = u[0]) ? void 0 : i.headers) ? a : []), u
 }
 let u = (e, t, n, l, s, o, r) => {
   let u = {
    id: t,
    index: l,
    original: n,
    depth: s,
    parentId: r,
    _valuesCache: {},
    _uniqueValuesCache: {},
    getValue: t => {
     if (u._valuesCache.hasOwnProperty(t)) return u._valuesCache[t];
     let n = e.getColumn(t);
     if (null != n && n.accessorFn) return u._valuesCache[t] = n.accessorFn(u.original, l), u._valuesCache[t]
    },
    getUniqueValues: t => {
     if (u._uniqueValuesCache.hasOwnProperty(t)) return u._uniqueValuesCache[t];
     let n = e.getColumn(t);
     if (null != n && n.accessorFn) return n.columnDef.getUniqueValues ? u._uniqueValuesCache[t] = n.columnDef.getUniqueValues(u.original, l) : u._uniqueValuesCache[t] = [u.getValue(t)], u._uniqueValuesCache[t]
    },
    renderValue: t => {
     var n;
     return null != (n = u.getValue(t)) ? n : e.options.renderFallbackValue
    },
    subRows: null != o ? o : [],
    getLeafRows: () => {
     var e, t;
     let n, l;
     return e = u.subRows, t = e => e.subRows, n = [], (l = e => {
      e.forEach(e => {
       n.push(e);
       let a = t(e);
       null != a && a.length && l(a)
      })
     })(e), n
    },
    getParentRow: () => u.parentId ? e.getRow(u.parentId, !0) : void 0,
    getParentRows: () => {
     let e = [],
      t = u;
     for (;;) {
      let n = t.getParentRow();
      if (!n) break;
      e.push(n), t = n
     }
     return e.reverse()
    },
    getAllCells: a(() => [e.getAllLeafColumns()], t => t.map(t => {
     var n;
     let l;
     return n = t.id, l = {
      id: `${u.id}_${t.id}`,
      row: u,
      column: t,
      getValue: () => u.getValue(n),
      renderValue: () => {
       var t;
       return null != (t = l.getValue()) ? t : e.options.renderFallbackValue
      },
      getContext: a(() => [e, t, u, l], (e, t, n, l) => ({
       table: e,
       column: t,
       row: n,
       cell: l,
       getValue: l.getValue,
       renderValue: l.renderValue
      }), i(e.options, "debugCells", "cell.getContext"))
     }, e._features.forEach(n => {
      null == n.createCell || n.createCell(l, t, u, e)
     }, {}), l
    }), i(e.options, "debugRows", "getAllCells")),
    _getAllCellsByColumnId: a(() => [u.getAllCells()], e => e.reduce((e, t) => (e[t.column.id] = t, e), {}), i(e.options, "debugRows", "getAllCellsByColumnId"))
   };
   for (let t = 0; t < e._features.length; t++) {
    let n = e._features[t];
    null == n || null == n.createRow || n.createRow(u, e)
   }
   return u
  },
  d = (e, t, n) => {
   var l, a;
   let i = null == n || null == (l = n.toString()) ? void 0 : l.toLowerCase();
   return !!(null == (a = e.getValue(t)) || null == (a = a.toString()) || null == (a = a.toLowerCase()) ? void 0 : a.includes(i))
  };
 d.autoRemove = e => _(e);
 let c = (e, t, n) => {
  var l;
  return !!(null == (l = e.getValue(t)) || null == (l = l.toString()) ? void 0 : l.includes(n))
 };
 c.autoRemove = e => _(e);
 let m = (e, t, n) => {
  var l;
  return (null == (l = e.getValue(t)) || null == (l = l.toString()) ? void 0 : l.toLowerCase()) === (null == n ? void 0 : n.toLowerCase())
 };
 m.autoRemove = e => _(e);
 let g = (e, t, n) => {
  var l;
  return null == (l = e.getValue(t)) ? void 0 : l.includes(n)
 };
 g.autoRemove = e => _(e);
 let p = (e, t, n) => !n.some(n => {
  var l;
  return !(null != (l = e.getValue(t)) && l.includes(n))
 });
 p.autoRemove = e => _(e) || !(null != e && e.length);
 let f = (e, t, n) => n.some(n => {
  var l;
  return null == (l = e.getValue(t)) ? void 0 : l.includes(n)
 });
 f.autoRemove = e => _(e) || !(null != e && e.length);
 let h = (e, t, n) => e.getValue(t) === n;
 h.autoRemove = e => _(e);
 let x = (e, t, n) => e.getValue(t) == n;
 x.autoRemove = e => _(e);
 let b = (e, t, n) => {
  let [l, a] = n, i = e.getValue(t);
  return i >= l && i <= a
 };
 b.resolveFilterValue = e => {
  let [t, n] = e, l = "number" != typeof t ? parseFloat(t) : t, a = "number" != typeof n ? parseFloat(n) : n, i = null === t || Number.isNaN(l) ? -1 / 0 : l, s = null === n || Number.isNaN(a) ? 1 / 0 : a;
  if (i > s) {
   let e = i;
   i = s, s = e
  }
  return [i, s]
 }, b.autoRemove = e => _(e) || _(e[0]) && _(e[1]);
 let v = {
  includesString: d,
  includesStringSensitive: c,
  equalsString: m,
  arrIncludes: g,
  arrIncludesAll: p,
  arrIncludesSome: f,
  equals: h,
  weakEquals: x,
  inNumberRange: b
 };

 function _(e) {
  return null == e || "" === e
 }

 function w(e, t, n) {
  return !!e && !!e.autoRemove && e.autoRemove(t, n) || void 0 === t || "string" == typeof t && !t
 }
 let y = {
   sum: (e, t, n) => n.reduce((t, n) => {
    let l = n.getValue(e);
    return t + ("number" == typeof l ? l : 0)
   }, 0),
   min: (e, t, n) => {
    let l;
    return n.forEach(t => {
     let n = t.getValue(e);
     null != n && (l > n || void 0 === l && n >= n) && (l = n)
    }), l
   },
   max: (e, t, n) => {
    let l;
    return n.forEach(t => {
     let n = t.getValue(e);
     null != n && (l < n || void 0 === l && n >= n) && (l = n)
    }), l
   },
   extent: (e, t, n) => {
    let l, a;
    return n.forEach(t => {
     let n = t.getValue(e);
     null != n && (void 0 === l ? n >= n && (l = a = n) : (l > n && (l = n), a < n && (a = n)))
    }), [l, a]
   },
   mean: (e, t) => {
    let n = 0,
     l = 0;
    if (t.forEach(t => {
      let a = t.getValue(e);
      null != a && (a *= 1) >= a && (++n, l += a)
     }), n) return l / n
   },
   median: (e, t) => {
    if (!t.length) return;
    let n = t.map(t => t.getValue(e));
    if (!(Array.isArray(n) && n.every(e => "number" == typeof e))) return;
    if (1 === n.length) return n[0];
    let l = Math.floor(n.length / 2),
     a = n.sort((e, t) => e - t);
    return n.length % 2 != 0 ? a[l] : (a[l - 1] + a[l]) / 2
   },
   unique: (e, t) => Array.from(new Set(t.map(t => t.getValue(e))).values()),
   uniqueCount: (e, t) => new Set(t.map(t => t.getValue(e))).size,
   count: (e, t) => t.length
  },
  C = () => ({
   left: [],
   right: []
  }),
  S = {
   size: 150,
   minSize: 20,
   maxSize: Number.MAX_SAFE_INTEGER
  },
  j = () => ({
   startOffset: null,
   startSize: null,
   deltaOffset: null,
   deltaPercentage: null,
   isResizingColumn: !1,
   columnSizingStart: []
  }),
  R = null;

 function N(e) {
  return "touchstart" === e.type
 }

 function k(e, t) {
  return t ? "center" === t ? e.getCenterVisibleLeafColumns() : "left" === t ? e.getLeftVisibleLeafColumns() : e.getRightVisibleLeafColumns() : e.getVisibleLeafColumns()
 }
 let I = () => ({
   pageIndex: 0,
   pageSize: 10
  }),
  F = () => ({
   top: [],
   bottom: []
  }),
  T = (e, t, n, l, a) => {
   var i;
   let s = a.getRow(t, !0);
   n ? (s.getCanMultiSelect() || Object.keys(e).forEach(t => delete e[t]), s.getCanSelect() && (e[t] = !0)) : delete e[t], l && null != (i = s.subRows) && i.length && s.getCanSelectSubRows() && s.subRows.forEach(t => T(e, t.id, n, l, a))
  };

 function E(e, t) {
  let n = e.getState().rowSelection,
   l = [],
   a = {},
   i = function(e, t) {
    return e.map(e => {
     var t;
     let s = M(e, n);
     if (s && (l.push(e), a[e.id] = e), null != (t = e.subRows) && t.length && (e = {
       ...e,
       subRows: i(e.subRows)
      }), s) return e
    }).filter(Boolean)
   };
  return {
   rows: i(t.rows),
   flatRows: l,
   rowsById: a
  }
 }

 function M(e, t) {
  var n;
  return null != (n = t[e.id]) && n
 }

 function P(e, t, n) {
  var l;
  if (!(null != (l = e.subRows) && l.length)) return !1;
  let a = !0,
   i = !1;
  return e.subRows.forEach(e => {
   if ((!i || a) && (e.getCanSelect() && (M(e, t) ? i = !0 : a = !1), e.subRows && e.subRows.length)) {
    let n = P(e, t);
    "all" === n ? i = !0 : ("some" === n && (i = !0), a = !1)
   }
  }), a ? "all" : !!i && "some"
 }
 let A = /([0-9]+)/gm;

 function D(e, t) {
  return e === t ? 0 : e > t ? 1 : -1
 }

 function z(e) {
  return "number" == typeof e ? isNaN(e) || 1 / 0 === e || -1 / 0 === e ? "" : String(e) : "string" == typeof e ? e : ""
 }

 function V(e, t) {
  let n = e.split(A).filter(Boolean),
   l = t.split(A).filter(Boolean);
  for (; n.length && l.length;) {
   let e = n.shift(),
    t = l.shift(),
    a = parseInt(e, 10),
    i = parseInt(t, 10),
    s = [a, i].sort();
   if (isNaN(s[0])) {
    if (e > t) return 1;
    if (t > e) return -1;
    continue
   }
   if (isNaN(s[1])) return isNaN(a) ? -1 : 1;
   if (a > i) return 1;
   if (i > a) return -1
  }
  return n.length - l.length
 }
 let L = {
   alphanumeric: (e, t, n) => V(z(e.getValue(n)).toLowerCase(), z(t.getValue(n)).toLowerCase()),
   alphanumericCaseSensitive: (e, t, n) => V(z(e.getValue(n)), z(t.getValue(n))),
   text: (e, t, n) => D(z(e.getValue(n)).toLowerCase(), z(t.getValue(n)).toLowerCase()),
   textCaseSensitive: (e, t, n) => D(z(e.getValue(n)), z(t.getValue(n))),
   datetime: (e, t, n) => {
    let l = e.getValue(n),
     a = t.getValue(n);
    return l > a ? 1 : l < a ? -1 : 0
   },
   basic: (e, t, n) => D(e.getValue(n), t.getValue(n))
  },
  O = [{
   createTable: e => {
    e.getHeaderGroups = a(() => [e.getAllColumns(), e.getVisibleLeafColumns(), e.getState().columnPinning.left, e.getState().columnPinning.right], (t, n, l, a) => {
     var i, s;
     let o = null != (i = null == l ? void 0 : l.map(e => n.find(t => t.id === e)).filter(Boolean)) ? i : [],
      u = null != (s = null == a ? void 0 : a.map(e => n.find(t => t.id === e)).filter(Boolean)) ? s : [];
     return r(t, [...o, ...n.filter(e => !(null != l && l.includes(e.id)) && !(null != a && a.includes(e.id))), ...u], e)
    }, i(e.options, s, "getHeaderGroups")), e.getCenterHeaderGroups = a(() => [e.getAllColumns(), e.getVisibleLeafColumns(), e.getState().columnPinning.left, e.getState().columnPinning.right], (t, n, l, a) => r(t, n = n.filter(e => !(null != l && l.includes(e.id)) && !(null != a && a.includes(e.id))), e, "center"), i(e.options, s, "getCenterHeaderGroups")), e.getLeftHeaderGroups = a(() => [e.getAllColumns(), e.getVisibleLeafColumns(), e.getState().columnPinning.left], (t, n, l) => {
     var a;
     return r(t, null != (a = null == l ? void 0 : l.map(e => n.find(t => t.id === e)).filter(Boolean)) ? a : [], e, "left")
    }, i(e.options, s, "getLeftHeaderGroups")), e.getRightHeaderGroups = a(() => [e.getAllColumns(), e.getVisibleLeafColumns(), e.getState().columnPinning.right], (t, n, l) => {
     var a;
     return r(t, null != (a = null == l ? void 0 : l.map(e => n.find(t => t.id === e)).filter(Boolean)) ? a : [], e, "right")
    }, i(e.options, s, "getRightHeaderGroups")), e.getFooterGroups = a(() => [e.getHeaderGroups()], e => [...e].reverse(), i(e.options, s, "getFooterGroups")), e.getLeftFooterGroups = a(() => [e.getLeftHeaderGroups()], e => [...e].reverse(), i(e.options, s, "getLeftFooterGroups")), e.getCenterFooterGroups = a(() => [e.getCenterHeaderGroups()], e => [...e].reverse(), i(e.options, s, "getCenterFooterGroups")), e.getRightFooterGroups = a(() => [e.getRightHeaderGroups()], e => [...e].reverse(), i(e.options, s, "getRightFooterGroups")), e.getFlatHeaders = a(() => [e.getHeaderGroups()], e => e.map(e => e.headers).flat(), i(e.options, s, "getFlatHeaders")), e.getLeftFlatHeaders = a(() => [e.getLeftHeaderGroups()], e => e.map(e => e.headers).flat(), i(e.options, s, "getLeftFlatHeaders")), e.getCenterFlatHeaders = a(() => [e.getCenterHeaderGroups()], e => e.map(e => e.headers).flat(), i(e.options, s, "getCenterFlatHeaders")), e.getRightFlatHeaders = a(() => [e.getRightHeaderGroups()], e => e.map(e => e.headers).flat(), i(e.options, s, "getRightFlatHeaders")), e.getCenterLeafHeaders = a(() => [e.getCenterFlatHeaders()], e => e.filter(e => {
     var t;
     return !(null != (t = e.subHeaders) && t.length)
    }), i(e.options, s, "getCenterLeafHeaders")), e.getLeftLeafHeaders = a(() => [e.getLeftFlatHeaders()], e => e.filter(e => {
     var t;
     return !(null != (t = e.subHeaders) && t.length)
    }), i(e.options, s, "getLeftLeafHeaders")), e.getRightLeafHeaders = a(() => [e.getRightFlatHeaders()], e => e.filter(e => {
     var t;
     return !(null != (t = e.subHeaders) && t.length)
    }), i(e.options, s, "getRightLeafHeaders")), e.getLeafHeaders = a(() => [e.getLeftHeaderGroups(), e.getCenterHeaderGroups(), e.getRightHeaderGroups()], (e, t, n) => {
     var l, a, i, s, o, r;
     return [...null != (l = null == (a = e[0]) ? void 0 : a.headers) ? l : [], ...null != (i = null == (s = t[0]) ? void 0 : s.headers) ? i : [], ...null != (o = null == (r = n[0]) ? void 0 : r.headers) ? o : []].map(e => e.getLeafHeaders()).flat()
    }, i(e.options, s, "getLeafHeaders"))
   }
  }, {
   getInitialState: e => ({
    columnVisibility: {},
    ...e
   }),
   getDefaultOptions: e => ({
    onColumnVisibilityChange: n("columnVisibility", e)
   }),
   createColumn: (e, t) => {
    e.toggleVisibility = n => {
     e.getCanHide() && t.setColumnVisibility(t => ({
      ...t,
      [e.id]: null != n ? n : !e.getIsVisible()
     }))
    }, e.getIsVisible = () => {
     var n, l;
     let a = e.columns;
     return null == (n = a.length ? a.some(e => e.getIsVisible()) : null == (l = t.getState().columnVisibility) ? void 0 : l[e.id]) || n
    }, e.getCanHide = () => {
     var n, l;
     return (null == (n = e.columnDef.enableHiding) || n) && (null == (l = t.options.enableHiding) || l)
    }, e.getToggleVisibilityHandler = () => t => {
     null == e.toggleVisibility || e.toggleVisibility(t.target.checked)
    }
   },
   createRow: (e, t) => {
    e._getAllVisibleCells = a(() => [e.getAllCells(), t.getState().columnVisibility], e => e.filter(e => e.column.getIsVisible()), i(t.options, "debugRows", "_getAllVisibleCells")), e.getVisibleCells = a(() => [e.getLeftVisibleCells(), e.getCenterVisibleCells(), e.getRightVisibleCells()], (e, t, n) => [...e, ...t, ...n], i(t.options, "debugRows", "getVisibleCells"))
   },
   createTable: e => {
    let t = (t, n) => a(() => [n(), n().filter(e => e.getIsVisible()).map(e => e.id).join("_")], e => e.filter(e => null == e.getIsVisible ? void 0 : e.getIsVisible()), i(e.options, "debugColumns", t));
    e.getVisibleFlatColumns = t("getVisibleFlatColumns", () => e.getAllFlatColumns()), e.getVisibleLeafColumns = t("getVisibleLeafColumns", () => e.getAllLeafColumns()), e.getLeftVisibleLeafColumns = t("getLeftVisibleLeafColumns", () => e.getLeftLeafColumns()), e.getRightVisibleLeafColumns = t("getRightVisibleLeafColumns", () => e.getRightLeafColumns()), e.getCenterVisibleLeafColumns = t("getCenterVisibleLeafColumns", () => e.getCenterLeafColumns()), e.setColumnVisibility = t => null == e.options.onColumnVisibilityChange ? void 0 : e.options.onColumnVisibilityChange(t), e.resetColumnVisibility = t => {
     var n;
     e.setColumnVisibility(t ? {} : null != (n = e.initialState.columnVisibility) ? n : {})
    }, e.toggleAllColumnsVisible = t => {
     var n;
     t = null != (n = t) ? n : !e.getIsAllColumnsVisible(), e.setColumnVisibility(e.getAllLeafColumns().reduce((e, n) => ({
      ...e,
      [n.id]: t || !(null != n.getCanHide && n.getCanHide())
     }), {}))
    }, e.getIsAllColumnsVisible = () => !e.getAllLeafColumns().some(e => !(null != e.getIsVisible && e.getIsVisible())), e.getIsSomeColumnsVisible = () => e.getAllLeafColumns().some(e => null == e.getIsVisible ? void 0 : e.getIsVisible()), e.getToggleAllColumnsVisibilityHandler = () => t => {
     var n;
     e.toggleAllColumnsVisible(null == (n = t.target) ? void 0 : n.checked)
    }
   }
  }, {
   getInitialState: e => ({
    columnOrder: [],
    ...e
   }),
   getDefaultOptions: e => ({
    onColumnOrderChange: n("columnOrder", e)
   }),
   createColumn: (e, t) => {
    e.getIndex = a(e => [k(t, e)], t => t.findIndex(t => t.id === e.id), i(t.options, "debugColumns", "getIndex")), e.getIsFirstColumn = n => {
     var l;
     return (null == (l = k(t, n)[0]) ? void 0 : l.id) === e.id
    }, e.getIsLastColumn = n => {
     var l;
     let a = k(t, n);
     return (null == (l = a[a.length - 1]) ? void 0 : l.id) === e.id
    }
   },
   createTable: e => {
    e.setColumnOrder = t => null == e.options.onColumnOrderChange ? void 0 : e.options.onColumnOrderChange(t), e.resetColumnOrder = t => {
     var n;
     e.setColumnOrder(t ? [] : null != (n = e.initialState.columnOrder) ? n : [])
    }, e._getOrderColumnsFn = a(() => [e.getState().columnOrder, e.getState().grouping, e.options.groupedColumnMode], (e, t, n) => l => {
     let a = [];
     if (null != e && e.length) {
      let t = [...e],
       n = [...l];
      for (; n.length && t.length;) {
       let e = t.shift(),
        l = n.findIndex(t => t.id === e);
       l > -1 && a.push(n.splice(l, 1)[0])
      }
      a = [...a, ...n]
     } else a = l;
     var i = a;
     if (!(null != t && t.length) || !n) return i;
     let s = i.filter(e => !t.includes(e.id));
     return "remove" === n ? s : [...t.map(e => i.find(t => t.id === e)).filter(Boolean), ...s]
    }, i(e.options, "debugTable", "_getOrderColumnsFn"))
   }
  }, {
   getInitialState: e => ({
    columnPinning: C(),
    ...e
   }),
   getDefaultOptions: e => ({
    onColumnPinningChange: n("columnPinning", e)
   }),
   createColumn: (e, t) => {
    e.pin = n => {
     let l = e.getLeafColumns().map(e => e.id).filter(Boolean);
     t.setColumnPinning(e => {
      var t, a, i, s, o, r;
      return "right" === n ? {
       left: (null != (i = null == e ? void 0 : e.left) ? i : []).filter(e => !(null != l && l.includes(e))),
       right: [...(null != (s = null == e ? void 0 : e.right) ? s : []).filter(e => !(null != l && l.includes(e))), ...l]
      } : "left" === n ? {
       left: [...(null != (o = null == e ? void 0 : e.left) ? o : []).filter(e => !(null != l && l.includes(e))), ...l],
       right: (null != (r = null == e ? void 0 : e.right) ? r : []).filter(e => !(null != l && l.includes(e)))
      } : {
       left: (null != (t = null == e ? void 0 : e.left) ? t : []).filter(e => !(null != l && l.includes(e))),
       right: (null != (a = null == e ? void 0 : e.right) ? a : []).filter(e => !(null != l && l.includes(e)))
      }
     })
    }, e.getCanPin = () => e.getLeafColumns().some(e => {
     var n, l, a;
     return (null == (n = e.columnDef.enablePinning) || n) && (null == (l = null != (a = t.options.enableColumnPinning) ? a : t.options.enablePinning) || l)
    }), e.getIsPinned = () => {
     let n = e.getLeafColumns().map(e => e.id),
      {
       left: l,
       right: a
      } = t.getState().columnPinning,
      i = n.some(e => null == l ? void 0 : l.includes(e)),
      s = n.some(e => null == a ? void 0 : a.includes(e));
     return i ? "left" : !!s && "right"
    }, e.getPinnedIndex = () => {
     var n, l;
     let a = e.getIsPinned();
     return a ? null != (n = null == (l = t.getState().columnPinning) || null == (l = l[a]) ? void 0 : l.indexOf(e.id)) ? n : -1 : 0
    }
   },
   createRow: (e, t) => {
    e.getCenterVisibleCells = a(() => [e._getAllVisibleCells(), t.getState().columnPinning.left, t.getState().columnPinning.right], (e, t, n) => {
     let l = [...null != t ? t : [], ...null != n ? n : []];
     return e.filter(e => !l.includes(e.column.id))
    }, i(t.options, "debugRows", "getCenterVisibleCells")), e.getLeftVisibleCells = a(() => [e._getAllVisibleCells(), t.getState().columnPinning.left], (e, t) => (null != t ? t : []).map(t => e.find(e => e.column.id === t)).filter(Boolean).map(e => ({
     ...e,
     position: "left"
    })), i(t.options, "debugRows", "getLeftVisibleCells")), e.getRightVisibleCells = a(() => [e._getAllVisibleCells(), t.getState().columnPinning.right], (e, t) => (null != t ? t : []).map(t => e.find(e => e.column.id === t)).filter(Boolean).map(e => ({
     ...e,
     position: "right"
    })), i(t.options, "debugRows", "getRightVisibleCells"))
   },
   createTable: e => {
    e.setColumnPinning = t => null == e.options.onColumnPinningChange ? void 0 : e.options.onColumnPinningChange(t), e.resetColumnPinning = t => {
     var n, l;
     return e.setColumnPinning(t ? C() : null != (n = null == (l = e.initialState) ? void 0 : l.columnPinning) ? n : C())
    }, e.getIsSomeColumnsPinned = t => {
     var n, l, a;
     let i = e.getState().columnPinning;
     return t ? !!(null == (n = i[t]) ? void 0 : n.length) : !!((null == (l = i.left) ? void 0 : l.length) || (null == (a = i.right) ? void 0 : a.length))
    }, e.getLeftLeafColumns = a(() => [e.getAllLeafColumns(), e.getState().columnPinning.left], (e, t) => (null != t ? t : []).map(t => e.find(e => e.id === t)).filter(Boolean), i(e.options, "debugColumns", "getLeftLeafColumns")), e.getRightLeafColumns = a(() => [e.getAllLeafColumns(), e.getState().columnPinning.right], (e, t) => (null != t ? t : []).map(t => e.find(e => e.id === t)).filter(Boolean), i(e.options, "debugColumns", "getRightLeafColumns")), e.getCenterLeafColumns = a(() => [e.getAllLeafColumns(), e.getState().columnPinning.left, e.getState().columnPinning.right], (e, t, n) => {
     let l = [...null != t ? t : [], ...null != n ? n : []];
     return e.filter(e => !l.includes(e.id))
    }, i(e.options, "debugColumns", "getCenterLeafColumns"))
   }
  }, {
   createColumn: (e, t) => {
    e._getFacetedRowModel = t.options.getFacetedRowModel && t.options.getFacetedRowModel(t, e.id), e.getFacetedRowModel = () => e._getFacetedRowModel ? e._getFacetedRowModel() : t.getPreFilteredRowModel(), e._getFacetedUniqueValues = t.options.getFacetedUniqueValues && t.options.getFacetedUniqueValues(t, e.id), e.getFacetedUniqueValues = () => e._getFacetedUniqueValues ? e._getFacetedUniqueValues() : new Map, e._getFacetedMinMaxValues = t.options.getFacetedMinMaxValues && t.options.getFacetedMinMaxValues(t, e.id), e.getFacetedMinMaxValues = () => {
     if (e._getFacetedMinMaxValues) return e._getFacetedMinMaxValues()
    }
   }
  }, {
   getDefaultColumnDef: () => ({
    filterFn: "auto"
   }),
   getInitialState: e => ({
    columnFilters: [],
    ...e
   }),
   getDefaultOptions: e => ({
    onColumnFiltersChange: n("columnFilters", e),
    filterFromLeafRows: !1,
    maxLeafRowFilterDepth: 100
   }),
   createColumn: (e, n) => {
    e.getAutoFilterFn = () => {
     let t = n.getCoreRowModel().flatRows[0],
      l = null == t ? void 0 : t.getValue(e.id);
     return "string" == typeof l ? v.includesString : "number" == typeof l ? v.inNumberRange : "boolean" == typeof l || null !== l && "object" == typeof l ? v.equals : Array.isArray(l) ? v.arrIncludes : v.weakEquals
    }, e.getFilterFn = () => {
     var t, a;
     return l(e.columnDef.filterFn) ? e.columnDef.filterFn : "auto" === e.columnDef.filterFn ? e.getAutoFilterFn() : null != (t = null == (a = n.options.filterFns) ? void 0 : a[e.columnDef.filterFn]) ? t : v[e.columnDef.filterFn]
    }, e.getCanFilter = () => {
     var t, l, a;
     return (null == (t = e.columnDef.enableColumnFilter) || t) && (null == (l = n.options.enableColumnFilters) || l) && (null == (a = n.options.enableFilters) || a) && !!e.accessorFn
    }, e.getIsFiltered = () => e.getFilterIndex() > -1, e.getFilterValue = () => {
     var t;
     return null == (t = n.getState().columnFilters) || null == (t = t.find(t => t.id === e.id)) ? void 0 : t.value
    }, e.getFilterIndex = () => {
     var t, l;
     return null != (t = null == (l = n.getState().columnFilters) ? void 0 : l.findIndex(t => t.id === e.id)) ? t : -1
    }, e.setFilterValue = l => {
     n.setColumnFilters(n => {
      var a, i;
      let s = e.getFilterFn(),
       o = null == n ? void 0 : n.find(t => t.id === e.id),
       r = t(l, o ? o.value : void 0);
      if (w(s, r, e)) return null != (a = null == n ? void 0 : n.filter(t => t.id !== e.id)) ? a : [];
      let u = {
       id: e.id,
       value: r
      };
      return o ? null != (i = null == n ? void 0 : n.map(t => t.id === e.id ? u : t)) ? i : [] : null != n && n.length ? [...n, u] : [u]
     })
    }
   },
   createRow: (e, t) => {
    e.columnFilters = {}, e.columnFiltersMeta = {}
   },
   createTable: e => {
    e.setColumnFilters = n => {
     let l = e.getAllLeafColumns();
     null == e.options.onColumnFiltersChange || e.options.onColumnFiltersChange(e => {
      var a;
      return null == (a = t(n, e)) ? void 0 : a.filter(e => {
       let t = l.find(t => t.id === e.id);
       return !(t && w(t.getFilterFn(), e.value, t)) && !0
      })
     })
    }, e.resetColumnFilters = t => {
     var n, l;
     e.setColumnFilters(t ? [] : null != (n = null == (l = e.initialState) ? void 0 : l.columnFilters) ? n : [])
    }, e.getPreFilteredRowModel = () => e.getCoreRowModel(), e.getFilteredRowModel = () => (!e._getFilteredRowModel && e.options.getFilteredRowModel && (e._getFilteredRowModel = e.options.getFilteredRowModel(e)), e.options.manualFiltering || !e._getFilteredRowModel) ? e.getPreFilteredRowModel() : e._getFilteredRowModel()
   }
  }, {
   createTable: e => {
    e._getGlobalFacetedRowModel = e.options.getFacetedRowModel && e.options.getFacetedRowModel(e, "__global__"), e.getGlobalFacetedRowModel = () => e.options.manualFiltering || !e._getGlobalFacetedRowModel ? e.getPreFilteredRowModel() : e._getGlobalFacetedRowModel(), e._getGlobalFacetedUniqueValues = e.options.getFacetedUniqueValues && e.options.getFacetedUniqueValues(e, "__global__"), e.getGlobalFacetedUniqueValues = () => e._getGlobalFacetedUniqueValues ? e._getGlobalFacetedUniqueValues() : new Map, e._getGlobalFacetedMinMaxValues = e.options.getFacetedMinMaxValues && e.options.getFacetedMinMaxValues(e, "__global__"), e.getGlobalFacetedMinMaxValues = () => {
     if (e._getGlobalFacetedMinMaxValues) return e._getGlobalFacetedMinMaxValues()
    }
   }
  }, {
   getInitialState: e => ({
    globalFilter: void 0,
    ...e
   }),
   getDefaultOptions: e => ({
    onGlobalFilterChange: n("globalFilter", e),
    globalFilterFn: "auto",
    getColumnCanGlobalFilter: t => {
     var n;
     let l = null == (n = e.getCoreRowModel().flatRows[0]) || null == (n = n._getAllCellsByColumnId()[t.id]) ? void 0 : n.getValue();
     return "string" == typeof l || "number" == typeof l
    }
   }),
   createColumn: (e, t) => {
    e.getCanGlobalFilter = () => {
     var n, l, a, i;
     return (null == (n = e.columnDef.enableGlobalFilter) || n) && (null == (l = t.options.enableGlobalFilter) || l) && (null == (a = t.options.enableFilters) || a) && (null == (i = null == t.options.getColumnCanGlobalFilter ? void 0 : t.options.getColumnCanGlobalFilter(e)) || i) && !!e.accessorFn
    }
   },
   createTable: e => {
    e.getGlobalAutoFilterFn = () => v.includesString, e.getGlobalFilterFn = () => {
     var t, n;
     let {
      globalFilterFn: a
     } = e.options;
     return l(a) ? a : "auto" === a ? e.getGlobalAutoFilterFn() : null != (t = null == (n = e.options.filterFns) ? void 0 : n[a]) ? t : v[a]
    }, e.setGlobalFilter = t => {
     null == e.options.onGlobalFilterChange || e.options.onGlobalFilterChange(t)
    }, e.resetGlobalFilter = t => {
     e.setGlobalFilter(t ? void 0 : e.initialState.globalFilter)
    }
   }
  }, {
   getInitialState: e => ({
    sorting: [],
    ...e
   }),
   getDefaultColumnDef: () => ({
    sortingFn: "auto",
    sortUndefined: 1
   }),
   getDefaultOptions: e => ({
    onSortingChange: n("sorting", e),
    isMultiSortEvent: e => e.shiftKey
   }),
   createColumn: (e, t) => {
    e.getAutoSortingFn = () => {
     let n = t.getFilteredRowModel().flatRows.slice(10),
      l = !1;
     for (let t of n) {
      let n = null == t ? void 0 : t.getValue(e.id);
      if ("[object Date]" === Object.prototype.toString.call(n)) return L.datetime;
      if ("string" == typeof n && (l = !0, n.split(A).length > 1)) return L.alphanumeric
     }
     return l ? L.text : L.basic
    }, e.getAutoSortDir = () => {
     let n = t.getFilteredRowModel().flatRows[0];
     return "string" == typeof(null == n ? void 0 : n.getValue(e.id)) ? "asc" : "desc"
    }, e.getSortingFn = () => {
     var n, a;
     if (!e) throw Error();
     return l(e.columnDef.sortingFn) ? e.columnDef.sortingFn : "auto" === e.columnDef.sortingFn ? e.getAutoSortingFn() : null != (n = null == (a = t.options.sortingFns) ? void 0 : a[e.columnDef.sortingFn]) ? n : L[e.columnDef.sortingFn]
    }, e.toggleSorting = (n, l) => {
     let a = e.getNextSortingOrder(),
      i = null != n;
     t.setSorting(s => {
      let o, r = null == s ? void 0 : s.find(t => t.id === e.id),
       u = null == s ? void 0 : s.findIndex(t => t.id === e.id),
       d = [],
       c = i ? n : "desc" === a;
      if ("toggle" != (o = null != s && s.length && e.getCanMultiSort() && l ? r ? "toggle" : "add" : null != s && s.length && u !== s.length - 1 ? "replace" : r ? "toggle" : "replace") || i || a || (o = "remove"), "add" === o) {
       var m;
       (d = [...s, {
        id: e.id,
        desc: c
       }]).splice(0, d.length - (null != (m = t.options.maxMultiSortColCount) ? m : Number.MAX_SAFE_INTEGER))
      } else d = "toggle" === o ? s.map(t => t.id === e.id ? {
       ...t,
       desc: c
      } : t) : "remove" === o ? s.filter(t => t.id !== e.id) : [{
       id: e.id,
       desc: c
      }];
      return d
     })
    }, e.getFirstSortDir = () => {
     var n, l;
     return (null != (n = null != (l = e.columnDef.sortDescFirst) ? l : t.options.sortDescFirst) ? n : "desc" === e.getAutoSortDir()) ? "desc" : "asc"
    }, e.getNextSortingOrder = n => {
     var l, a;
     let i = e.getFirstSortDir(),
      s = e.getIsSorted();
     return s ? (s === i || null != (l = t.options.enableSortingRemoval) && !l || !!n && null != (a = t.options.enableMultiRemove) && !a) && ("desc" === s ? "asc" : "desc") : i
    }, e.getCanSort = () => {
     var n, l;
     return (null == (n = e.columnDef.enableSorting) || n) && (null == (l = t.options.enableSorting) || l) && !!e.accessorFn
    }, e.getCanMultiSort = () => {
     var n, l;
     return null != (n = null != (l = e.columnDef.enableMultiSort) ? l : t.options.enableMultiSort) ? n : !!e.accessorFn
    }, e.getIsSorted = () => {
     var n;
     let l = null == (n = t.getState().sorting) ? void 0 : n.find(t => t.id === e.id);
     return !!l && (l.desc ? "desc" : "asc")
    }, e.getSortIndex = () => {
     var n, l;
     return null != (n = null == (l = t.getState().sorting) ? void 0 : l.findIndex(t => t.id === e.id)) ? n : -1
    }, e.clearSorting = () => {
     t.setSorting(t => null != t && t.length ? t.filter(t => t.id !== e.id) : [])
    }, e.getToggleSortingHandler = () => {
     let n = e.getCanSort();
     return l => {
      n && (null == l.persist || l.persist(), null == e.toggleSorting || e.toggleSorting(void 0, !!e.getCanMultiSort() && (null == t.options.isMultiSortEvent ? void 0 : t.options.isMultiSortEvent(l))))
     }
    }
   },
   createTable: e => {
    e.setSorting = t => null == e.options.onSortingChange ? void 0 : e.options.onSortingChange(t), e.resetSorting = t => {
     var n, l;
     e.setSorting(t ? [] : null != (n = null == (l = e.initialState) ? void 0 : l.sorting) ? n : [])
    }, e.getPreSortedRowModel = () => e.getGroupedRowModel(), e.getSortedRowModel = () => (!e._getSortedRowModel && e.options.getSortedRowModel && (e._getSortedRowModel = e.options.getSortedRowModel(e)), e.options.manualSorting || !e._getSortedRowModel) ? e.getPreSortedRowModel() : e._getSortedRowModel()
   }
  }, {
   getDefaultColumnDef: () => ({
    aggregatedCell: e => {
     var t, n;
     return null != (t = null == (n = e.getValue()) || null == n.toString ? void 0 : n.toString()) ? t : null
    },
    aggregationFn: "auto"
   }),
   getInitialState: e => ({
    grouping: [],
    ...e
   }),
   getDefaultOptions: e => ({
    onGroupingChange: n("grouping", e),
    groupedColumnMode: "reorder"
   }),
   createColumn: (e, t) => {
    e.toggleGrouping = () => {
     t.setGrouping(t => null != t && t.includes(e.id) ? t.filter(t => t !== e.id) : [...null != t ? t : [], e.id])
    }, e.getCanGroup = () => {
     var n, l;
     return (null == (n = e.columnDef.enableGrouping) || n) && (null == (l = t.options.enableGrouping) || l) && (!!e.accessorFn || !!e.columnDef.getGroupingValue)
    }, e.getIsGrouped = () => {
     var n;
     return null == (n = t.getState().grouping) ? void 0 : n.includes(e.id)
    }, e.getGroupedIndex = () => {
     var n;
     return null == (n = t.getState().grouping) ? void 0 : n.indexOf(e.id)
    }, e.getToggleGroupingHandler = () => {
     let t = e.getCanGroup();
     return () => {
      t && e.toggleGrouping()
     }
    }, e.getAutoAggregationFn = () => {
     let n = t.getCoreRowModel().flatRows[0],
      l = null == n ? void 0 : n.getValue(e.id);
     return "number" == typeof l ? y.sum : "[object Date]" === Object.prototype.toString.call(l) ? y.extent : void 0
    }, e.getAggregationFn = () => {
     var n, a;
     if (!e) throw Error();
     return l(e.columnDef.aggregationFn) ? e.columnDef.aggregationFn : "auto" === e.columnDef.aggregationFn ? e.getAutoAggregationFn() : null != (n = null == (a = t.options.aggregationFns) ? void 0 : a[e.columnDef.aggregationFn]) ? n : y[e.columnDef.aggregationFn]
    }
   },
   createTable: e => {
    e.setGrouping = t => null == e.options.onGroupingChange ? void 0 : e.options.onGroupingChange(t), e.resetGrouping = t => {
     var n, l;
     e.setGrouping(t ? [] : null != (n = null == (l = e.initialState) ? void 0 : l.grouping) ? n : [])
    }, e.getPreGroupedRowModel = () => e.getFilteredRowModel(), e.getGroupedRowModel = () => (!e._getGroupedRowModel && e.options.getGroupedRowModel && (e._getGroupedRowModel = e.options.getGroupedRowModel(e)), e.options.manualGrouping || !e._getGroupedRowModel) ? e.getPreGroupedRowModel() : e._getGroupedRowModel()
   },
   createRow: (e, t) => {
    e.getIsGrouped = () => !!e.groupingColumnId, e.getGroupingValue = n => {
     if (e._groupingValuesCache.hasOwnProperty(n)) return e._groupingValuesCache[n];
     let l = t.getColumn(n);
     return null != l && l.columnDef.getGroupingValue ? (e._groupingValuesCache[n] = l.columnDef.getGroupingValue(e.original), e._groupingValuesCache[n]) : e.getValue(n)
    }, e._groupingValuesCache = {}
   },
   createCell: (e, t, n, l) => {
    e.getIsGrouped = () => t.getIsGrouped() && t.id === n.groupingColumnId, e.getIsPlaceholder = () => !e.getIsGrouped() && t.getIsGrouped(), e.getIsAggregated = () => {
     var t;
     return !e.getIsGrouped() && !e.getIsPlaceholder() && !!(null != (t = n.subRows) && t.length)
    }
   }
  }, {
   getInitialState: e => ({
    expanded: {},
    ...e
   }),
   getDefaultOptions: e => ({
    onExpandedChange: n("expanded", e),
    paginateExpandedRows: !0
   }),
   createTable: e => {
    let t = !1,
     n = !1;
    e._autoResetExpanded = () => {
     var l, a;
     if (!t) return void e._queue(() => {
      t = !0
     });
     if (null != (l = null != (a = e.options.autoResetAll) ? a : e.options.autoResetExpanded) ? l : !e.options.manualExpanding) {
      if (n) return;
      n = !0, e._queue(() => {
       e.resetExpanded(), n = !1
      })
     }
    }, e.setExpanded = t => null == e.options.onExpandedChange ? void 0 : e.options.onExpandedChange(t), e.toggleAllRowsExpanded = t => {
     (null != t ? t : !e.getIsAllRowsExpanded()) ? e.setExpanded(!0): e.setExpanded({})
    }, e.resetExpanded = t => {
     var n, l;
     e.setExpanded(t ? {} : null != (n = null == (l = e.initialState) ? void 0 : l.expanded) ? n : {})
    }, e.getCanSomeRowsExpand = () => e.getPrePaginationRowModel().flatRows.some(e => e.getCanExpand()), e.getToggleAllRowsExpandedHandler = () => t => {
     null == t.persist || t.persist(), e.toggleAllRowsExpanded()
    }, e.getIsSomeRowsExpanded = () => {
     let t = e.getState().expanded;
     return !0 === t || Object.values(t).some(Boolean)
    }, e.getIsAllRowsExpanded = () => {
     let t = e.getState().expanded;
     return "boolean" == typeof t ? !0 === t : !(!Object.keys(t).length || e.getRowModel().flatRows.some(e => !e.getIsExpanded()))
    }, e.getExpandedDepth = () => {
     let t = 0;
     return (!0 === e.getState().expanded ? Object.keys(e.getRowModel().rowsById) : Object.keys(e.getState().expanded)).forEach(e => {
      let n = e.split(".");
      t = Math.max(t, n.length)
     }), t
    }, e.getPreExpandedRowModel = () => e.getSortedRowModel(), e.getExpandedRowModel = () => (!e._getExpandedRowModel && e.options.getExpandedRowModel && (e._getExpandedRowModel = e.options.getExpandedRowModel(e)), e.options.manualExpanding || !e._getExpandedRowModel) ? e.getPreExpandedRowModel() : e._getExpandedRowModel()
   },
   createRow: (e, t) => {
    e.toggleExpanded = n => {
     t.setExpanded(l => {
      var a;
      let i = !0 === l || !!(null != l && l[e.id]),
       s = {};
      if (!0 === l ? Object.keys(t.getRowModel().rowsById).forEach(e => {
        s[e] = !0
       }) : s = l, n = null != (a = n) ? a : !i, !i && n) return {
       ...s,
       [e.id]: !0
      };
      if (i && !n) {
       let {
        [e.id]: t, ...n
       } = s;
       return n
      }
      return l
     })
    }, e.getIsExpanded = () => {
     var n;
     let l = t.getState().expanded;
     return !!(null != (n = null == t.options.getIsRowExpanded ? void 0 : t.options.getIsRowExpanded(e)) ? n : !0 === l || (null == l ? void 0 : l[e.id]))
    }, e.getCanExpand = () => {
     var n, l, a;
     return null != (n = null == t.options.getRowCanExpand ? void 0 : t.options.getRowCanExpand(e)) ? n : (null == (l = t.options.enableExpanding) || l) && !!(null != (a = e.subRows) && a.length)
    }, e.getIsAllParentsExpanded = () => {
     let n = !0,
      l = e;
     for (; n && l.parentId;) n = (l = t.getRow(l.parentId, !0)).getIsExpanded();
     return n
    }, e.getToggleExpandedHandler = () => {
     let t = e.getCanExpand();
     return () => {
      t && e.toggleExpanded()
     }
    }
   }
  }, {
   getInitialState: e => ({
    ...e,
    pagination: {
     ...I(),
     ...null == e ? void 0 : e.pagination
    }
   }),
   getDefaultOptions: e => ({
    onPaginationChange: n("pagination", e)
   }),
   createTable: e => {
    let n = !1,
     l = !1;
    e._autoResetPageIndex = () => {
     var t, a;
     if (!n) return void e._queue(() => {
      n = !0
     });
     if (null != (t = null != (a = e.options.autoResetAll) ? a : e.options.autoResetPageIndex) ? t : !e.options.manualPagination) {
      if (l) return;
      l = !0, e._queue(() => {
       e.resetPageIndex(), l = !1
      })
     }
    }, e.setPagination = n => null == e.options.onPaginationChange ? void 0 : e.options.onPaginationChange(e => t(n, e)), e.resetPagination = t => {
     var n;
     e.setPagination(t ? I() : null != (n = e.initialState.pagination) ? n : I())
    }, e.setPageIndex = n => {
     e.setPagination(l => {
      let a = t(n, l.pageIndex);
      return a = Math.max(0, Math.min(a, void 0 === e.options.pageCount || -1 === e.options.pageCount ? Number.MAX_SAFE_INTEGER : e.options.pageCount - 1)), {
       ...l,
       pageIndex: a
      }
     })
    }, e.resetPageIndex = t => {
     var n, l;
     e.setPageIndex(t ? 0 : null != (n = null == (l = e.initialState) || null == (l = l.pagination) ? void 0 : l.pageIndex) ? n : 0)
    }, e.resetPageSize = t => {
     var n, l;
     e.setPageSize(t ? 10 : null != (n = null == (l = e.initialState) || null == (l = l.pagination) ? void 0 : l.pageSize) ? n : 10)
    }, e.setPageSize = n => {
     e.setPagination(e => {
      let l = Math.max(1, t(n, e.pageSize)),
       a = Math.floor(e.pageSize * e.pageIndex / l);
      return {
       ...e,
       pageIndex: a,
       pageSize: l
      }
     })
    }, e.setPageCount = n => e.setPagination(l => {
     var a;
     let i = t(n, null != (a = e.options.pageCount) ? a : -1);
     return "number" == typeof i && (i = Math.max(-1, i)), {
      ...l,
      pageCount: i
     }
    }), e.getPageOptions = a(() => [e.getPageCount()], e => {
     let t = [];
     return e && e > 0 && (t = [...Array(e)].fill(null).map((e, t) => t)), t
    }, i(e.options, "debugTable", "getPageOptions")), e.getCanPreviousPage = () => e.getState().pagination.pageIndex > 0, e.getCanNextPage = () => {
     let {
      pageIndex: t
     } = e.getState().pagination, n = e.getPageCount();
     return -1 === n || 0 !== n && t < n - 1
    }, e.previousPage = () => e.setPageIndex(e => e - 1), e.nextPage = () => e.setPageIndex(e => e + 1), e.firstPage = () => e.setPageIndex(0), e.lastPage = () => e.setPageIndex(e.getPageCount() - 1), e.getPrePaginationRowModel = () => e.getExpandedRowModel(), e.getPaginationRowModel = () => (!e._getPaginationRowModel && e.options.getPaginationRowModel && (e._getPaginationRowModel = e.options.getPaginationRowModel(e)), e.options.manualPagination || !e._getPaginationRowModel) ? e.getPrePaginationRowModel() : e._getPaginationRowModel(), e.getPageCount = () => {
     var t;
     return null != (t = e.options.pageCount) ? t : Math.ceil(e.getRowCount() / e.getState().pagination.pageSize)
    }, e.getRowCount = () => {
     var t;
     return null != (t = e.options.rowCount) ? t : e.getPrePaginationRowModel().rows.length
    }
   }
  }, {
   getInitialState: e => ({
    rowPinning: F(),
    ...e
   }),
   getDefaultOptions: e => ({
    onRowPinningChange: n("rowPinning", e)
   }),
   createRow: (e, t) => {
    e.pin = (n, l, a) => {
     let i = l ? e.getLeafRows().map(e => {
       let {
        id: t
       } = e;
       return t
      }) : [],
      s = new Set([...a ? e.getParentRows().map(e => {
       let {
        id: t
       } = e;
       return t
      }) : [], e.id, ...i]);
     t.setRowPinning(e => {
      var t, l, a, i, o, r;
      return "bottom" === n ? {
       top: (null != (a = null == e ? void 0 : e.top) ? a : []).filter(e => !(null != s && s.has(e))),
       bottom: [...(null != (i = null == e ? void 0 : e.bottom) ? i : []).filter(e => !(null != s && s.has(e))), ...Array.from(s)]
      } : "top" === n ? {
       top: [...(null != (o = null == e ? void 0 : e.top) ? o : []).filter(e => !(null != s && s.has(e))), ...Array.from(s)],
       bottom: (null != (r = null == e ? void 0 : e.bottom) ? r : []).filter(e => !(null != s && s.has(e)))
      } : {
       top: (null != (t = null == e ? void 0 : e.top) ? t : []).filter(e => !(null != s && s.has(e))),
       bottom: (null != (l = null == e ? void 0 : e.bottom) ? l : []).filter(e => !(null != s && s.has(e)))
      }
     })
    }, e.getCanPin = () => {
     var n;
     let {
      enableRowPinning: l,
      enablePinning: a
     } = t.options;
     return "function" == typeof l ? l(e) : null == (n = null != l ? l : a) || n
    }, e.getIsPinned = () => {
     let n = [e.id],
      {
       top: l,
       bottom: a
      } = t.getState().rowPinning,
      i = n.some(e => null == l ? void 0 : l.includes(e)),
      s = n.some(e => null == a ? void 0 : a.includes(e));
     return i ? "top" : !!s && "bottom"
    }, e.getPinnedIndex = () => {
     var n, l;
     let a = e.getIsPinned();
     if (!a) return -1;
     let i = null == (n = "top" === a ? t.getTopRows() : t.getBottomRows()) ? void 0 : n.map(e => {
      let {
       id: t
      } = e;
      return t
     });
     return null != (l = null == i ? void 0 : i.indexOf(e.id)) ? l : -1
    }
   },
   createTable: e => {
    e.setRowPinning = t => null == e.options.onRowPinningChange ? void 0 : e.options.onRowPinningChange(t), e.resetRowPinning = t => {
     var n, l;
     return e.setRowPinning(t ? F() : null != (n = null == (l = e.initialState) ? void 0 : l.rowPinning) ? n : F())
    }, e.getIsSomeRowsPinned = t => {
     var n, l, a;
     let i = e.getState().rowPinning;
     return t ? !!(null == (n = i[t]) ? void 0 : n.length) : !!((null == (l = i.top) ? void 0 : l.length) || (null == (a = i.bottom) ? void 0 : a.length))
    }, e._getPinnedRows = (t, n, l) => {
     var a;
     return (null == (a = e.options.keepPinnedRows) || a ? (null != n ? n : []).map(t => {
      let n = e.getRow(t, !0);
      return n.getIsAllParentsExpanded() ? n : null
     }) : (null != n ? n : []).map(e => t.find(t => t.id === e))).filter(Boolean).map(e => ({
      ...e,
      position: l
     }))
    }, e.getTopRows = a(() => [e.getRowModel().rows, e.getState().rowPinning.top], (t, n) => e._getPinnedRows(t, n, "top"), i(e.options, "debugRows", "getTopRows")), e.getBottomRows = a(() => [e.getRowModel().rows, e.getState().rowPinning.bottom], (t, n) => e._getPinnedRows(t, n, "bottom"), i(e.options, "debugRows", "getBottomRows")), e.getCenterRows = a(() => [e.getRowModel().rows, e.getState().rowPinning.top, e.getState().rowPinning.bottom], (e, t, n) => {
     let l = new Set([...null != t ? t : [], ...null != n ? n : []]);
     return e.filter(e => !l.has(e.id))
    }, i(e.options, "debugRows", "getCenterRows"))
   }
  }, {
   getInitialState: e => ({
    rowSelection: {},
    ...e
   }),
   getDefaultOptions: e => ({
    onRowSelectionChange: n("rowSelection", e),
    enableRowSelection: !0,
    enableMultiRowSelection: !0,
    enableSubRowSelection: !0
   }),
   createTable: e => {
    e.setRowSelection = t => null == e.options.onRowSelectionChange ? void 0 : e.options.onRowSelectionChange(t), e.resetRowSelection = t => {
     var n;
     return e.setRowSelection(t ? {} : null != (n = e.initialState.rowSelection) ? n : {})
    }, e.toggleAllRowsSelected = t => {
     e.setRowSelection(n => {
      t = void 0 !== t ? t : !e.getIsAllRowsSelected();
      let l = {
        ...n
       },
       a = e.getPreGroupedRowModel().flatRows;
      return t ? a.forEach(e => {
       e.getCanSelect() && (l[e.id] = !0)
      }) : a.forEach(e => {
       delete l[e.id]
      }), l
     })
    }, e.toggleAllPageRowsSelected = t => e.setRowSelection(n => {
     let l = void 0 !== t ? t : !e.getIsAllPageRowsSelected(),
      a = {
       ...n
      };
     return e.getRowModel().rows.forEach(t => {
      T(a, t.id, l, !0, e)
     }), a
    }), e.getPreSelectedRowModel = () => e.getCoreRowModel(), e.getSelectedRowModel = a(() => [e.getState().rowSelection, e.getCoreRowModel()], (t, n) => Object.keys(t).length ? E(e, n) : {
     rows: [],
     flatRows: [],
     rowsById: {}
    }, i(e.options, "debugTable", "getSelectedRowModel")), e.getFilteredSelectedRowModel = a(() => [e.getState().rowSelection, e.getFilteredRowModel()], (t, n) => Object.keys(t).length ? E(e, n) : {
     rows: [],
     flatRows: [],
     rowsById: {}
    }, i(e.options, "debugTable", "getFilteredSelectedRowModel")), e.getGroupedSelectedRowModel = a(() => [e.getState().rowSelection, e.getSortedRowModel()], (t, n) => Object.keys(t).length ? E(e, n) : {
     rows: [],
     flatRows: [],
     rowsById: {}
    }, i(e.options, "debugTable", "getGroupedSelectedRowModel")), e.getIsAllRowsSelected = () => {
     let t = e.getFilteredRowModel().flatRows,
      {
       rowSelection: n
      } = e.getState(),
      l = !!(t.length && Object.keys(n).length);
     return l && t.some(e => e.getCanSelect() && !n[e.id]) && (l = !1), l
    }, e.getIsAllPageRowsSelected = () => {
     let t = e.getPaginationRowModel().flatRows.filter(e => e.getCanSelect()),
      {
       rowSelection: n
      } = e.getState(),
      l = !!t.length;
     return l && t.some(e => !n[e.id]) && (l = !1), l
    }, e.getIsSomeRowsSelected = () => {
     var t;
     let n = Object.keys(null != (t = e.getState().rowSelection) ? t : {}).length;
     return n > 0 && n < e.getFilteredRowModel().flatRows.length
    }, e.getIsSomePageRowsSelected = () => {
     let t = e.getPaginationRowModel().flatRows;
     return !e.getIsAllPageRowsSelected() && t.filter(e => e.getCanSelect()).some(e => e.getIsSelected() || e.getIsSomeSelected())
    }, e.getToggleAllRowsSelectedHandler = () => t => {
     e.toggleAllRowsSelected(t.target.checked)
    }, e.getToggleAllPageRowsSelectedHandler = () => t => {
     e.toggleAllPageRowsSelected(t.target.checked)
    }
   },
   createRow: (e, t) => {
    e.toggleSelected = (n, l) => {
     let a = e.getIsSelected();
     t.setRowSelection(i => {
      var s;
      if (n = void 0 !== n ? n : !a, e.getCanSelect() && a === n) return i;
      let o = {
       ...i
      };
      return T(o, e.id, n, null == (s = null == l ? void 0 : l.selectChildren) || s, t), o
     })
    }, e.getIsSelected = () => {
     let {
      rowSelection: n
     } = t.getState();
     return M(e, n)
    }, e.getIsSomeSelected = () => {
     let {
      rowSelection: n
     } = t.getState();
     return "some" === P(e, n)
    }, e.getIsAllSubRowsSelected = () => {
     let {
      rowSelection: n
     } = t.getState();
     return "all" === P(e, n)
    }, e.getCanSelect = () => {
     var n;
     return "function" == typeof t.options.enableRowSelection ? t.options.enableRowSelection(e) : null == (n = t.options.enableRowSelection) || n
    }, e.getCanSelectSubRows = () => {
     var n;
     return "function" == typeof t.options.enableSubRowSelection ? t.options.enableSubRowSelection(e) : null == (n = t.options.enableSubRowSelection) || n
    }, e.getCanMultiSelect = () => {
     var n;
     return "function" == typeof t.options.enableMultiRowSelection ? t.options.enableMultiRowSelection(e) : null == (n = t.options.enableMultiRowSelection) || n
    }, e.getToggleSelectedHandler = () => {
     let t = e.getCanSelect();
     return n => {
      var l;
      t && e.toggleSelected(null == (l = n.target) ? void 0 : l.checked)
     }
    }
   }
  }, {
   getDefaultColumnDef: () => S,
   getInitialState: e => ({
    columnSizing: {},
    columnSizingInfo: j(),
    ...e
   }),
   getDefaultOptions: e => ({
    columnResizeMode: "onEnd",
    columnResizeDirection: "ltr",
    onColumnSizingChange: n("columnSizing", e),
    onColumnSizingInfoChange: n("columnSizingInfo", e)
   }),
   createColumn: (e, t) => {
    e.getSize = () => {
     var n, l, a;
     let i = t.getState().columnSizing[e.id];
     return Math.min(Math.max(null != (n = e.columnDef.minSize) ? n : S.minSize, null != (l = null != i ? i : e.columnDef.size) ? l : S.size), null != (a = e.columnDef.maxSize) ? a : S.maxSize)
    }, e.getStart = a(e => [e, k(t, e), t.getState().columnSizing], (t, n) => n.slice(0, e.getIndex(t)).reduce((e, t) => e + t.getSize(), 0), i(t.options, "debugColumns", "getStart")), e.getAfter = a(e => [e, k(t, e), t.getState().columnSizing], (t, n) => n.slice(e.getIndex(t) + 1).reduce((e, t) => e + t.getSize(), 0), i(t.options, "debugColumns", "getAfter")), e.resetSize = () => {
     t.setColumnSizing(t => {
      let {
       [e.id]: n, ...l
      } = t;
      return l
     })
    }, e.getCanResize = () => {
     var n, l;
     return (null == (n = e.columnDef.enableResizing) || n) && (null == (l = t.options.enableColumnResizing) || l)
    }, e.getIsResizing = () => t.getState().columnSizingInfo.isResizingColumn === e.id
   },
   createHeader: (e, t) => {
    e.getSize = () => {
     let t = 0,
      n = e => {
       if (e.subHeaders.length) e.subHeaders.forEach(n);
       else {
        var l;
        t += null != (l = e.column.getSize()) ? l : 0
       }
      };
     return n(e), t
    }, e.getStart = () => {
     if (e.index > 0) {
      let t = e.headerGroup.headers[e.index - 1];
      return t.getStart() + t.getSize()
     }
     return 0
    }, e.getResizeHandler = n => {
     let l = t.getColumn(e.column.id),
      a = null == l ? void 0 : l.getCanResize();
     return i => {
      if (!l || !a || (null == i.persist || i.persist(), N(i) && i.touches && i.touches.length > 1)) return;
      let s = e.getSize(),
       o = e ? e.getLeafHeaders().map(e => [e.column.id, e.column.getSize()]) : [
        [l.id, l.getSize()]
       ],
       r = N(i) ? Math.round(i.touches[0].clientX) : i.clientX,
       u = {},
       d = (e, n) => {
        "number" == typeof n && (t.setColumnSizingInfo(e => {
         var l, a;
         let i = "rtl" === t.options.columnResizeDirection ? -1 : 1,
          s = (n - (null != (l = null == e ? void 0 : e.startOffset) ? l : 0)) * i,
          o = Math.max(s / (null != (a = null == e ? void 0 : e.startSize) ? a : 0), -.999999);
         return e.columnSizingStart.forEach(e => {
          let [t, n] = e;
          u[t] = Math.round(100 * Math.max(n + n * o, 0)) / 100
         }), {
          ...e,
          deltaOffset: s,
          deltaPercentage: o
         }
        }), ("onChange" === t.options.columnResizeMode || "end" === e) && t.setColumnSizing(e => ({
         ...e,
         ...u
        })))
       },
       c = e => {
        d("end", e), t.setColumnSizingInfo(e => ({
         ...e,
         isResizingColumn: !1,
         startOffset: null,
         startSize: null,
         deltaOffset: null,
         deltaPercentage: null,
         columnSizingStart: []
        }))
       },
       m = n || ("u" > typeof document ? document : null),
       g = {
        moveHandler: e => d("move", e.clientX),
        upHandler: e => {
         null == m || m.removeEventListener("mousemove", g.moveHandler), null == m || m.removeEventListener("mouseup", g.upHandler), c(e.clientX)
        }
       },
       p = {
        moveHandler: e => (e.cancelable && (e.preventDefault(), e.stopPropagation()), d("move", e.touches[0].clientX), !1),
        upHandler: e => {
         var t;
         null == m || m.removeEventListener("touchmove", p.moveHandler), null == m || m.removeEventListener("touchend", p.upHandler), e.cancelable && (e.preventDefault(), e.stopPropagation()), c(null == (t = e.touches[0]) ? void 0 : t.clientX)
        }
       },
       f = !! function() {
        if ("boolean" == typeof R) return R;
        let e = !1;
        try {
         let t = () => {};
         window.addEventListener("test", t, {
          get passive() {
           return e = !0, !1
          }
         }), window.removeEventListener("test", t)
        } catch (t) {
         e = !1
        }
        return R = e
       }() && {
        passive: !1
       };
      N(i) ? (null == m || m.addEventListener("touchmove", p.moveHandler, f), null == m || m.addEventListener("touchend", p.upHandler, f)) : (null == m || m.addEventListener("mousemove", g.moveHandler, f), null == m || m.addEventListener("mouseup", g.upHandler, f)), t.setColumnSizingInfo(e => ({
       ...e,
       startOffset: r,
       startSize: s,
       deltaOffset: 0,
       deltaPercentage: 0,
       columnSizingStart: o,
       isResizingColumn: l.id
      }))
     }
    }
   },
   createTable: e => {
    e.setColumnSizing = t => null == e.options.onColumnSizingChange ? void 0 : e.options.onColumnSizingChange(t), e.setColumnSizingInfo = t => null == e.options.onColumnSizingInfoChange ? void 0 : e.options.onColumnSizingInfoChange(t), e.resetColumnSizing = t => {
     var n;
     e.setColumnSizing(t ? {} : null != (n = e.initialState.columnSizing) ? n : {})
    }, e.resetHeaderSizeInfo = t => {
     var n;
     e.setColumnSizingInfo(t ? j() : null != (n = e.initialState.columnSizingInfo) ? n : j())
    }, e.getTotalSize = () => {
     var t, n;
     return null != (t = null == (n = e.getHeaderGroups()[0]) ? void 0 : n.headers.reduce((e, t) => e + t.getSize(), 0)) ? t : 0
    }, e.getLeftTotalSize = () => {
     var t, n;
     return null != (t = null == (n = e.getLeftHeaderGroups()[0]) ? void 0 : n.headers.reduce((e, t) => e + t.getSize(), 0)) ? t : 0
    }, e.getCenterTotalSize = () => {
     var t, n;
     return null != (t = null == (n = e.getCenterHeaderGroups()[0]) ? void 0 : n.headers.reduce((e, t) => e + t.getSize(), 0)) ? t : 0
    }, e.getRightTotalSize = () => {
     var t, n;
     return null != (t = null == (n = e.getRightHeaderGroups()[0]) ? void 0 : n.headers.reduce((e, t) => e + t.getSize(), 0)) ? t : 0
    }
   }
  }];

 function G(e) {
  var n, l;
  let s = [...O, ...null != (n = e._features) ? n : []],
   o = {
    _features: s
   },
   r = o._features.reduce((e, t) => Object.assign(e, null == t.getDefaultOptions ? void 0 : t.getDefaultOptions(o)), {}),
   u = {
    ...null != (l = e.initialState) ? l : {}
   };
  o._features.forEach(e => {
   var t;
   u = null != (t = null == e.getInitialState ? void 0 : e.getInitialState(u)) ? t : u
  });
  let d = [],
   c = !1,
   m = {
    _features: s,
    options: {
     ...r,
     ...e
    },
    initialState: u,
    _queue: e => {
     d.push(e), c || (c = !0, Promise.resolve().then(() => {
      for (; d.length;) d.shift()();
      c = !1
     }).catch(e => setTimeout(() => {
      throw e
     })))
    },
    reset: () => {
     o.setState(o.initialState)
    },
    setOptions: e => {
     var n;
     n = t(e, o.options), o.options = o.options.mergeOptions ? o.options.mergeOptions(r, n) : {
      ...r,
      ...n
     }
    },
    getState: () => o.options.state,
    setState: e => {
     null == o.options.onStateChange || o.options.onStateChange(e)
    },
    _getRowId: (e, t, n) => {
     var l;
     return null != (l = null == o.options.getRowId ? void 0 : o.options.getRowId(e, t, n)) ? l : `${n?[n.id,t].join("."):t}`
    },
    getCoreRowModel: () => (o._getCoreRowModel || (o._getCoreRowModel = o.options.getCoreRowModel(o)), o._getCoreRowModel()),
    getRowModel: () => o.getPaginationRowModel(),
    getRow: (e, t) => {
     let n = (t ? o.getPrePaginationRowModel() : o.getRowModel()).rowsById[e];
     if (!n && !(n = o.getCoreRowModel().rowsById[e])) throw Error();
     return n
    },
    _getDefaultColumnDef: a(() => [o.options.defaultColumn], e => {
     var t;
     return e = null != (t = e) ? t : {}, {
      header: e => {
       let t = e.header.column.columnDef;
       return t.accessorKey ? t.accessorKey : t.accessorFn ? t.id : null
      },
      cell: e => {
       var t, n;
       return null != (t = null == (n = e.renderValue()) || null == n.toString ? void 0 : n.toString()) ? t : null
      },
      ...o._features.reduce((e, t) => Object.assign(e, null == t.getDefaultColumnDef ? void 0 : t.getDefaultColumnDef()), {}),
      ...e
     }
    }, i(e, "debugColumns", "_getDefaultColumnDef")),
    _getColumnDefs: () => o.options.columns,
    getAllColumns: a(() => [o._getColumnDefs()], e => {
     let t = function(e, n, l) {
      return void 0 === l && (l = 0), e.map(e => {
       let s = function(e, t, n, l) {
        var s, o;
        let r, u = {
          ...e._getDefaultColumnDef(),
          ...t
         },
         d = u.accessorKey,
         c = null != (s = null != (o = u.id) ? o : d ? "function" == typeof String.prototype.replaceAll ? d.replaceAll(".", "_") : d.replace(/\./g, "_") : void 0) ? s : "string" == typeof u.header ? u.header : void 0;
        if (u.accessorFn ? r = u.accessorFn : d && (r = d.includes(".") ? e => {
          let t = e;
          for (let e of d.split(".")) {
           var n;
           t = null == (n = t) ? void 0 : n[e]
          }
          return t
         } : e => e[u.accessorKey]), !c) throw Error();
        let m = {
         id: `${String(c)}`,
         accessorFn: r,
         parent: l,
         depth: n,
         columnDef: u,
         columns: [],
         getFlatColumns: a(() => [!0], () => {
          var e;
          return [m, ...null == (e = m.columns) ? void 0 : e.flatMap(e => e.getFlatColumns())]
         }, i(e.options, "debugColumns", "column.getFlatColumns")),
         getLeafColumns: a(() => [e._getOrderColumnsFn()], e => {
          var t;
          return null != (t = m.columns) && t.length ? e(m.columns.flatMap(e => e.getLeafColumns())) : [m]
         }, i(e.options, "debugColumns", "column.getLeafColumns"))
        };
        for (let t of e._features) null == t.createColumn || t.createColumn(m, e);
        return m
       }(o, e, l, n);
       return s.columns = e.columns ? t(e.columns, s, l + 1) : [], s
      })
     };
     return t(e)
    }, i(e, "debugColumns", "getAllColumns")),
    getAllFlatColumns: a(() => [o.getAllColumns()], e => e.flatMap(e => e.getFlatColumns()), i(e, "debugColumns", "getAllFlatColumns")),
    _getAllFlatColumnsById: a(() => [o.getAllFlatColumns()], e => e.reduce((e, t) => (e[t.id] = t, e), {}), i(e, "debugColumns", "getAllFlatColumnsById")),
    getAllLeafColumns: a(() => [o.getAllColumns(), o._getOrderColumnsFn()], (e, t) => t(e.flatMap(e => e.getLeafColumns())), i(e, "debugColumns", "getAllLeafColumns")),
    getColumn: e => o._getAllFlatColumnsById()[e]
   };
  Object.assign(o, m);
  for (let e = 0; e < o._features.length; e++) {
   let t = o._features[e];
   null == t || null == t.createTable || t.createTable(o)
  }
  return o
 }

 function U() {
  return e => a(() => [e.options.data], t => {
   let n = {
     rows: [],
     flatRows: [],
     rowsById: {}
    },
    l = function(t, a, i) {
     void 0 === a && (a = 0);
     let s = [];
     for (let r = 0; r < t.length; r++) {
      let d = u(e, e._getRowId(t[r], r, i), t[r], r, a, void 0, null == i ? void 0 : i.id);
      if (n.flatRows.push(d), n.rowsById[d.id] = d, s.push(d), e.options.getSubRows) {
       var o;
       d.originalSubRows = e.options.getSubRows(t[r], r), null != (o = d.originalSubRows) && o.length && (d.subRows = l(d.originalSubRows, a + 1, d))
      }
     }
     return s
    };
   return n.rows = l(t), n
  }, i(e.options, "debugTable", "getRowModel", () => e._autoResetPageIndex()))
 }

 function H() {
  return e => a(() => [e.getPreFilteredRowModel(), e.getState().columnFilters, e.getState().globalFilter], (t, n, l) => {
   var a, i, s, o, r, d, c, m, g, p;
   let f, h, x, b, v, _, w, y, C, S;
   if (!t.rows.length || !(null != n && n.length) && !l) {
    for (let e = 0; e < t.flatRows.length; e++) t.flatRows[e].columnFilters = {}, t.flatRows[e].columnFiltersMeta = {};
    return t
   }
   let j = [],
    R = [];
   (null != n ? n : []).forEach(t => {
    var n;
    let l = e.getColumn(t.id);
    if (!l) return;
    let a = l.getFilterFn();
    a && j.push({
     id: t.id,
     filterFn: a,
     resolvedValue: null != (n = null == a.resolveFilterValue ? void 0 : a.resolveFilterValue(t.value)) ? n : t.value
    })
   });
   let N = (null != n ? n : []).map(e => e.id),
    k = e.getGlobalFilterFn(),
    I = e.getAllLeafColumns().filter(e => e.getCanGlobalFilter());
   l && k && I.length && (N.push("__global__"), I.forEach(e => {
    var t;
    R.push({
     id: e.id,
     filterFn: k,
     resolvedValue: null != (t = null == k.resolveFilterValue ? void 0 : k.resolveFilterValue(l)) ? t : l
    })
   }));
   for (let e = 0; e < t.flatRows.length; e++) {
    let n = t.flatRows[e];
    if (n.columnFilters = {}, j.length)
     for (let e = 0; e < j.length; e++) {
      let t = (f = j[e]).id;
      n.columnFilters[t] = f.filterFn(n, t, f.resolvedValue, e => {
       n.columnFiltersMeta[t] = e
      })
     }
    if (R.length) {
     for (let e = 0; e < R.length; e++) {
      let t = (h = R[e]).id;
      if (h.filterFn(n, t, h.resolvedValue, e => {
        n.columnFiltersMeta[t] = e
       })) {
       n.columnFilters.__global__ = !0;
       break
      }
     }!0 !== n.columnFilters.__global__ && (n.columnFilters.__global__ = !1)
    }
   }
   return a = t.rows, i = e => {
    for (let t = 0; t < N.length; t++)
     if (!1 === e.columnFilters[N[t]]) return !1;
    return !0
   }, e.options.filterFromLeafRows ? (s = a, o = i, x = [], b = {}, v = null != (d = (r = e).options.maxLeafRowFilterDepth) ? d : 100, {
    rows: (_ = function(e, t) {
     void 0 === t && (t = 0);
     let n = [];
     for (let a = 0; a < e.length; a++) {
      var l;
      let i = e[a],
       s = u(r, i.id, i.original, i.index, i.depth, void 0, i.parentId);
      if (s.columnFilters = i.columnFilters, null != (l = i.subRows) && l.length && t < v) {
       if (s.subRows = _(i.subRows, t + 1), o(i = s) && !s.subRows.length || o(i) || s.subRows.length) {
        n.push(i), b[i.id] = i, x.push(i);
        continue
       }
      } else o(i = s) && (n.push(i), b[i.id] = i, x.push(i))
     }
     return n
    })(s),
    flatRows: x,
    rowsById: b
   }) : (c = a, m = i, w = [], y = {}, C = null != (p = (g = e).options.maxLeafRowFilterDepth) ? p : 100, {
    rows: (S = function(e, t) {
     void 0 === t && (t = 0);
     let n = [];
     for (let a = 0; a < e.length; a++) {
      let i = e[a];
      if (m(i)) {
       var l;
       if (null != (l = i.subRows) && l.length && t < C) {
        let e = u(g, i.id, i.original, i.index, i.depth, void 0, i.parentId);
        e.subRows = S(i.subRows, t + 1), i = e
       }
       n.push(i), w.push(i), y[i.id] = i
      }
     }
     return n
    })(c),
    flatRows: w,
    rowsById: y
   })
  }, i(e.options, "debugTable", "getFilteredRowModel", () => e._autoResetPageIndex()))
 }

 function B(e) {
  return e => a(() => [e.getState().pagination, e.getPrePaginationRowModel(), e.options.paginateExpandedRows ? void 0 : e.getState().expanded], (t, n) => {
   let l;
   if (!n.rows.length) return n;
   let {
    pageSize: a,
    pageIndex: i
   } = t, {
    rows: s,
    flatRows: o,
    rowsById: r
   } = n, u = a * i;
   if (s = s.slice(u, u + a), e.options.paginateExpandedRows) l = {
    rows: s,
    flatRows: o,
    rowsById: r
   };
   else {
    var d;
    let e, t;
    d = {
     rows: s,
     flatRows: o,
     rowsById: r
    }, e = [], t = n => {
     var l;
     e.push(n), null != (l = n.subRows) && l.length && n.getIsExpanded() && n.subRows.forEach(t)
    }, d.rows.forEach(t), l = {
     rows: e,
     flatRows: d.flatRows,
     rowsById: d.rowsById
    }
   }
   l.flatRows = [];
   let c = e => {
    l.flatRows.push(e), e.subRows.length && e.subRows.forEach(c)
   };
   return l.rows.forEach(c), l
  }, i(e.options, "debugTable", "getPaginationRowModel"))
 }

 function $() {
  return e => a(() => [e.getState().sorting, e.getPreSortedRowModel()], (t, n) => {
   if (!n.rows.length || !(null != t && t.length)) return n;
   let l = e.getState().sorting,
    a = [],
    i = l.filter(t => {
     var n;
     return null == (n = e.getColumn(t.id)) ? void 0 : n.getCanSort()
    }),
    s = {};
   i.forEach(t => {
    let n = e.getColumn(t.id);
    n && (s[t.id] = {
     sortUndefined: n.columnDef.sortUndefined,
     invertSorting: n.columnDef.invertSorting,
     sortingFn: n.getSortingFn()
    })
   });
   let o = e => {
    let t = e.map(e => ({
     ...e
    }));
    return t.sort((e, t) => {
     for (let l = 0; l < i.length; l += 1) {
      var n;
      let a = i[l],
       o = s[a.id],
       r = o.sortUndefined,
       u = null != (n = null == a ? void 0 : a.desc) && n,
       d = 0;
      if (r) {
       let n = e.getValue(a.id),
        l = t.getValue(a.id),
        i = void 0 === n,
        s = void 0 === l;
       if (i || s) {
        if ("first" === r) return i ? -1 : 1;
        if ("last" === r) return i ? 1 : -1;
        d = i && s ? 0 : i ? r : -r
       }
      }
      if (0 === d && (d = o.sortingFn(e, t, a.id)), 0 !== d) return u && (d *= -1), o.invertSorting && (d *= -1), d
     }
     return e.index - t.index
    }), t.forEach(e => {
     var t;
     a.push(e), null != (t = e.subRows) && t.length && (e.subRows = o(e.subRows))
    }), t
   };
   return {
    rows: o(n.rows),
    flatRows: a,
    rowsById: n.rowsById
   }
  }, i(e.options, "debugTable", "getSortedRowModel", () => e._autoResetPageIndex()))
 }
 e.s(["I", 0, function() {
  return {
   accessor: (e, t) => "function" == typeof e ? {
    ...t,
    accessorFn: e
   } : {
    ...t,
    accessorKey: e
   },
   display: e => e,
   group: e => e
  }
 }, "Q", 0, G, "Z", 0, U, "f", 0, H, "p", 0, B, "a", 0, $], 160607);
 var q = e.i(888009),
  K = e.i(186209),
  W = e.i(243438),
  J = e.i(355620),
  X = e.i(146524);

 function Q(e, t) {
  var n, l, a;
  let i;
  return e ? "function" == typeof(l = n = e) && (i = Object.getPrototypeOf(l)).prototype && i.prototype.isReactComponent || "function" == typeof n || "object" == typeof(a = n) && "symbol" == typeof a.$$typeof && ["react.memo", "react.forward_ref"].includes(a.$$typeof.description) ? X.createElement(e, t) : e : null
 }
 var Y = e.i(341331),
  Z = e.i(131749),
  ee = e.i(453484);
 let et = (0, X.forwardRef)((e, t) => {
  let {
   columns: n,
   data: l,
   onRowClick: a,
   floating: i = !1,
   bordered: s = !1,
   "data-testid": o,
   className: r,
   maxHeight: u,
   enablePagination: d = !1,
   pageSize: c = 10,
   globalFilter: m,
   globalFilterFn: g,
   cellClassName: p,
   rowClassName: f,
   initialSorting: h = [],
   stickyHeader: x = !1,
   tableOptions: b,
   ...v
  } = e, _ = o || "data-table", [w, y] = (0, X.useState)(h), [C, S] = (0, X.useState)({
   pageIndex: 0,
   pageSize: c
  }), j = function(e) {
   let t = {
     state: {},
     onStateChange: () => {},
     renderFallbackValue: null,
     ...e
    },
    [n] = X.useState(() => ({
     current: G(t)
    })),
    [l, a] = X.useState(() => n.current.initialState);
   return n.current.setOptions(t => ({
    ...t,
    ...e,
    state: {
     ...l,
     ...e.state
    },
    onStateChange: t => {
     a(t), null == e.onStateChange || e.onStateChange(t)
    }
   })), n.current
  }({
   data: l,
   columns: n,
   getCoreRowModel: U(),
   getSortedRowModel: $(),
   getFilteredRowModel: H(),
   ...d && {
    getPaginationRowModel: B()
   },
   enableSortingRemoval: !1,
   ...g && {
    globalFilterFn: g
   },
   state: {
    sorting: w,
    ...void 0 !== m && {
     globalFilter: m
    },
    ...d && {
     pagination: C
    }
   },
   onSortingChange: y,
   ...d && {
    onPaginationChange: S
   },
   ...b
  }), R = e => "left" !== e.getIsPinned() ? {} : {
   left: e.getStart("left")
  };
  return (0, q.jsxs)("div", {
   className: "flex flex-col gap-4",
   children: [(0, q.jsxs)(Z.s, {
    ref: t,
    "data-testid": o,
    className: r,
    maxHeight: x ? u ?? "70vh" : void 0,
    variant: i ? "floating" : "default",
    bordered: s,
    ...v,
    children: [(0, q.jsx)(Z.E, {
     children: j.getHeaderGroups().map(e => (0, q.jsx)(Z.N, {
      children: e.headers.map(e => {
       let t = e.column.getCanSort(),
        n = e.column.getIsSorted(),
        l = "left" === e.column.getIsPinned(),
        a = "string" == typeof e.column.columnDef.header,
        i = e.column.columnDef.meta?.twoLineHeader === !0,
        s = t && (a || i),
        o = t && (0, q.jsxs)(q.Fragment, {
         children: [!n && (0, q.jsx)("div", {
          className: "opacity-0 group-hover:opacity-100 transition-opacity",
          children: (0, q.jsx)(J.f, {
           size: 20,
           "aria-label": "Sortable column"
          })
         }), "asc" === n && (0, q.jsx)(W.f, {
          size: 20,
          "aria-label": "Sorted ascending"
         }), "desc" === n && (0, q.jsx)(K.f, {
          size: 20,
          "aria-label": "Sorted descending"
         })]
        });
       return (0, q.jsx)(Z.U, {
        "data-testid": `${_}-header-${e.id}`,
        onClick: t ? e.column.getToggleSortingHandler() : void 0,
        className: (0, ee.P)(x && "sticky top-0 z-20 bg-default", t && "cursor-pointer select-none", l && "sticky z-20 bg-default border-r border-subtle", x && l && "z-30"),
        style: R(e.column),
        children: e.isPlaceholder ? null : s ? i ? (0, q.jsx)(Y.f, {
         variant: "ghost",
         textWrap: !0,
         className: "group px-1 py-2",
         children: (0, q.jsxs)("span", {
          className: "flex items-center gap-1 text-left",
          children: [Q(e.column.columnDef.header, e.getContext()), o]
         })
        }) : (0, q.jsxs)(Y.f, {
         variant: "ghost",
         className: "flex items-center group p-1",
         children: [Q(e.column.columnDef.header, e.getContext()), o]
        }) : (0, q.jsx)("div", {
         className: a ? "pl-2 flex items-center group" : void 0,
         children: Q(e.column.columnDef.header, e.getContext())
        })
       }, e.id)
      })
     }, e.id))
    }), (0, q.jsx)(Z.z, {
     children: j.getRowModel().rows.map(e => (0, q.jsx)(Z.N, {
      interactive: !!a,
      onClick: a ? () => a(e.original) : void 0,
      "data-testid": `${_}-row-${e.index}`,
      className: f?.(e.original),
      children: e.getVisibleCells().map(t => {
       let n = "left" === t.column.getIsPinned();
       return (0, q.jsx)(Z.d, {
        "data-testid": `${_}-cell-${e.index}-${t.column.id}`,
        className: (0, ee.P)("pl-5", p, n && "sticky z-10 bg-default border-r border-subtle"),
        style: R(t.column),
        children: Q(t.column.columnDef.cell, t.getContext())
       }, t.id)
      })
     }, e.id))
    })]
   }), d && (0, q.jsxs)("div", {
    className: "flex items-center justify-between",
    children: [(0, q.jsxs)("div", {
     className: "text-sm text-subtle",
     children: ["Page ", j.getState().pagination.pageIndex + 1, " of", " ", Math.ceil(j.getFilteredRowModel().rows.length / j.getState().pagination.pageSize)]
    }), (0, q.jsxs)("div", {
     className: "flex gap-2",
     children: [(0, q.jsx)(Y.f, {
      size: "md",
      variant: "outlineNeutral",
      onClick: () => j.previousPage(),
      disabled: !j.getCanPreviousPage(),
      children: "Previous"
     }), (0, q.jsx)(Y.f, {
      size: "md",
      variant: "outlineNeutral",
      onClick: () => j.nextPage(),
      disabled: !j.getCanNextPage(),
      children: "Next"
     })]
    })]
   })]
  })
 });
 e.s(["f", 0, et], 197132);
 var en = e.i(454812);
 e.s(["f", () => en.f], 863382)
}, 12727, 790785, 66611, e => {
 "use strict";
 var t = e.i(642112),
  n = e.i(146524);
 let l = (0, e.i(606214).g)(!1);
 e.s(["f", 0, l], 790785), e.s([], 66611), e.i(649479);
 var a = e.i(443279);
 e.i(812853);
 var i = e.i(839613),
  s = e.i(566453),
  o = e.i(764774),
  r = e.i(609955);
 e.s(["CleanUiUxActiveSync", 0, function() {
  let e = (0, r.d)(a.A, {
    logCohort: !1
   }),
   u = (0, r.d)(a.v, {
    logCohort: !1
   }),
   d = (0, t.d)(navigator.userAgent).isDesktop,
   {
    effectiveEnabled: c
   } = (0, o.f)({
    experimentGroup: e.group,
    newUsersGroup: u.group,
    override: (0, i.f)(a.m)
   }),
   m = !d && c;
  return (0, n.useLayoutEffect)(() => {
   let e = (0, s.f)();
   return e.set(l, m), () => {
    e.set(l, !1)
   }
  }, [m]), null
 }], 12727)
}, 950732, 231190, 10859, 735777, e => {
 "use strict";
 var t = e.i(888009),
  n = e.i(453484);
 e.s(["f", 0, function({
  children: e,
  width: l = "md",
  className: a
 }) {
  return (0, t.jsx)("div", {
   className: (0, n.P)("w-full px-2 py-4 sm:px-4 md:px-6 mx-auto", "md" === l ? "max-w-[944px]" : "lg" === l ? "max-w-[1151px]" : "max-w-full", a),
   children: e
  })
 }], 231190), e.i(188865), e.i(12727);
 var l = e.i(341331),
  a = e.i(397942);
 e.i(649479);
 var i = e.i(845510);

 function s({
  isReloading: e,
  error: l,
  reloadContent: a,
  canReloadBoundary: d,
  text: c
 }) {
  return (0, t.jsxs)("div", {
   className: (0, n.P)("flex flex-col gap-1 justify-center items-center bg-palette-gray-50 text-palette-gray-800 p-4 rounded-md m-1 border border-negative-strong", e && "bg-palette-gray-100 text-palette-gray-600"),
   children: [(0, t.jsxs)("div", {
    className: "flex flex-row flex-wrap gap-1",
    children: [(0, t.jsx)(u, {
     errorMessage: c.errorMessage
    }), d && (0, t.jsx)(r, {
     onClick: a,
     isReloading: e,
     buttonText: c.reloadButton
    })]
   }), i.f && l?.message && (0, t.jsx)("div", {
    className: "w-full",
    children: (0, t.jsx)(o, {
     error: l
    })
   })]
  })
 }

 function o({
  error: e
 }) {
  return (0, t.jsxs)("details", {
   children: [(0, t.jsx)("summary", {
    className: "text-muted cursor-pointer",
    children: "Details"
   }), (0, t.jsx)("pre", {
    className: "font-mono p-1 text-xs",
    children: e.message
   })]
  })
 }

 function r({
  onClick: e,
  isReloading: n,
  buttonText: i
 }) {
  return (0, t.jsx)(l.f, {
   size: "sm",
   onClick: e,
   variant: "outlineNeutral",
   version: "legacy",
   disabled: n,
   iconEnd: (0, t.jsx)(a.f, {}),
   children: i
  })
 }

 function u({
  errorMessage: e
 }) {
  return (0, t.jsx)("div", {
   className: "font-semibold text-md",
   children: e
  })
 }
 var d = e.i(408491),
  c = e.i(743449),
  m = e.i(356305),
  g = e.i(146524);
 class p extends g.Component {
  state = {
   error: null,
   hasError: !1,
   errorCount: 0,
   isReloading: !1
  };
  #e = !1;
  #t;
  constructor(e) {
   super(e), this.#t = function({
    loggerName: e
   }) {
    let t = (0, d.$)(e);
    return (e, n) => {
     let l = "function" == typeof g.captureOwnerStack ? (0, g.captureOwnerStack)() : null;
     t.error({
      eventName: "SectionalErrorBoundary",
      error: e,
      attributes: {
       CapturedErrorStack: l,
       ErrorInfoStack: n.componentStack
      }
     })
    }
   }({
    loggerName: e.loggerName
   })
  }
  static getDerivedStateFromError(e) {
   return {
    hasError: !0,
    error: e
   }
  }
  componentDidCatch(e, t) {
   this.#t(e, t), this.setState(e => ({
    errorCount: e.errorCount + 1
   }))
  }
  componentDidMount() {
   this.#e = !0
  }
  componentWillUnmount() {
   this.#e = !1
  }
  reloadSection = async () => {
   this.setState({
    isReloading: !0
   }), await (0, m.s)(500), this.#e && this.setState({
    isReloading: !1,
    hasError: !1
   })
  };
  render() {
   return (0, t.jsx)(t.Fragment, {
    children: this.state.hasError ? (0, t.jsx)(f, {
     isReloading: this.state.isReloading,
     error: this.state.error,
     reloadContent: this.reloadSection,
     canReloadBoundary: this.state.errorCount < 3
    }) : this.props.children
   })
  }
 }

 function f(e) {
  let n = (0, c.r)("errors"),
   l = {
    errorMessage: n("somethingWentWrong"),
    reloadButton: n("reloadSection")
   };
  return (0, t.jsx)(s, {
   ...e,
   text: l
  })
 }
 e.s(["f", 0, p], 10859), e.i(975181), e.i(303006), e.i(66611);
 var h = e.i(790785);
 e.i(812853);
 var x = e.i(566453),
  b = e.i(551862);
 let v = (0, g.lazy)(() => e.A(743891).then(e => ({
   default: e.ConfirmModal
  }))),
  _ = (0, g.lazy)(() => e.A(882258).then(e => ({
   default: e.CleanConfirmModal
  })));
 async function w(e) {
  let n = async ({
   done: n
  }) => {
   let l = (0, x.f)().get(h.f) ? _ : v;
   return (0, t.jsx)(l, {
    ...e,
    done: n
   })
  };
  return (0, b.G)(n)
 }
 e.s(["f", 0, w], 735777), e.i(254970), e.s([], 950732)
}, 105539, 379933, 881868, 340218, 37331, 483209, 429430, 268501, 868217, 713591, 114226, 146197, 290399, e => {
 "use strict";
 e.s(["f", () => eN], 290399), e.i(812853);
 var t = e.i(609955);
 let n = {
  CF_2026_05_22: 3,
  CF_2026_05_29: 4,
  CF_2026_05_29_INTEGRATIONS: 5,
  CF_2026_06_05: 6,
  CF_2026_06_05_INTEGRATIONS: 7,
  CF_2026_06_12: 8
 };

 function l(e) {
  return (0, t.f)(function(e) {
   switch (e) {
    case n.CF_2026_05_22:
     return "legacy_rest_fetch_migrate-2026-05-22";
    case n.CF_2026_05_29:
     return "legacy_rest_fetch_migrate-2026-05-29";
    case n.CF_2026_05_29_INTEGRATIONS:
     return "legacy_rest_fetch_migrate-2026-05-29-integrations";
    case n.CF_2026_06_05:
     return "legacy_rest_fetch_migrate-2026-06-05";
    case n.CF_2026_06_05_INTEGRATIONS:
     return "legacy_rest_fetch_migrate-2026-06-05-integrations";
    case n.CF_2026_06_12:
     return "legacy_rest_fetch_migrate-2026-06-12"
   }
  }(e))
 }
 e.s(["Q", 0, n, "I", 0, l], 105539);
 var a = e.i(832531);
 e.i(567908);
 var i = e.i(821883);

 function s() {
  let {
   isLoading: e,
   data: t
  } = (0, a.f)((0, i.f)());
  return {
   isLoading: e,
   subscription: t
  }
 }
 e.s(["f", 0, s], 379933);
 var o = e.i(472293);
 class r extends Error {
  message;
  responseData;
  name;
  constructor(e, t) {
   super(e), this.message = e, this.responseData = t, this.name = "ApiBadRequestError"
  }
 }
 class u extends Error {
  message;
  responseData;
  name;
  constructor(e, t) {
   super(e), this.message = e, this.responseData = t, this.name = "ApiServerError"
  }
 }
 class d extends Error {
  message;
  responseData;
  name;
  constructor(e, t) {
   super(e), this.message = e, this.responseData = t, this.name = "ApiUnauthorizedError"
  }
 }
 class c extends Error {
  message;
  responseData;
  name;
  constructor(e, t) {
   super(e), this.message = e, this.responseData = t, this.name = "ApiUnexpectedError"
  }
 }
 var m = e.i(105760);
 class g extends Error {
  constructor() {
   super("Failed to fetch language options")
  }
 }
 e.s(["f", 0, function() {
  let e = l(n.CF_2026_05_29),
   i = (0, t.J)(),
   {
    data: s,
    isLoading: p,
    error: f,
    isError: h
   } = (0, a.f)({
    queryKey: ["supported-languages"],
    enabled: !i,
    queryFn: async () => {
     if (e) {
      let e = await (0, o.QM)();
      if (!e.error) return Object.entries(e.data.language_options).map(([e, {
       display_name: t
      }]) => ({
       value: e,
       label: t
      }));
      switch (e.response?.status) {
       case 400:
        throw new r(e.error.message ?? "No supported languages found", e.error);
       case 401:
        throw new d(e.error.message ?? "Must be logged in to fetch supported languages", e.error);
       case 500:
        throw new u(e.error.message ?? "Server failed to send supported languages", e.error);
       default:
        throw new c(e.error.message ?? "Unknown error fetching supported languages", e.error)
      }
     }
     let t = await (0, m.f)("get_language_options", {
      method: "GET"
     });
     if (!t.ok) throw new g;
     return Object.entries((await t.json()).language_options).map(([e, {
      display_name: t
     }]) => ({
      value: e,
      label: t
     }))
    }
   });
  return {
   isLoading: p || i,
   languages: s ?? [],
   error: f,
   isError: h
  }
 }], 881868);
 let p = ["supported-summary-languages"];
 e.s(["f", 0, function({
  enabled: e = !0
 } = {}) {
  let n = (0, t.J)(),
   {
    data: l,
    isLoading: i,
    error: s,
    isError: o
   } = (0, a.f)({
    queryKey: p,
    enabled: e && !n,
    queryFn: async () => {
     let e = await (0, m.f)("get_summary_language_options", {
      method: "GET"
     });
     if (!e.ok) switch (e.status) {
      case 400:
       throw new r("No supported summary languages found");
      case 401:
       throw new d("Must be logged in to fetch supported summary languages");
      case 500:
       throw new u("Server failed to send supported summary languages");
      default:
       throw new c("Unknown error fetching supported summary languages")
     }
     return Object.entries((await e.json()).language_options).map(([e, {
      display_name: t
     }]) => ({
      value: e,
      label: t
     }))
    }
   });
  return {
   isLoading: i || n,
   languages: l ?? [],
   error: s,
   isError: o
  }
 }], 340218);
 var f = e.i(888009),
  h = e.i(341331),
  x = e.i(215435),
  b = e.i(899824),
  v = e.i(437086),
  _ = e.i(146524);
 e.i(649479);
 var w = e.i(624427);
 e.i(852780);
 var y = e.i(316057),
  C = e.i(491969),
  S = e.i(25278),
  j = e.i(491482),
  R = e.i(376217);

 function N(e, t = {}) {
  return {
   queryKey: e ? ["templates", e] : ["templates"],
   queryFn: async () => {
    let t = "personal" === e ? {
      is_personal_template: !0
     } : "workspace" === e ? {
      is_personal_template: !1
     } : void 0,
     n = await o.SN(t ? {
      query: t
     } : void 0);
    if (n.error) throw n.error;
    return n.data
   },
   refetchOnWindowFocus: !1,
   ...t
  }
 }
 e.s(["f", 0, N], 37331);
 let k = (e, t) => {
   let n = (0, R.d)();
   return (0, j.f)({
    mutationFn: async ({
     templateId: e
    }) => {
     let t = await (0, o.Cv)({
      body: {
       template_id: e
      }
     });
     if (t.error) throw t.error;
     return t.data
    },
    onSuccess: (l, a) => {
     n.invalidateQueries({
      queryKey: N().queryKey
     });
     let {
      templateId: i,
      templateName: s
     } = a;
     (0, b.z)((0, x.Pq)({
      TemplateType: e,
      TemplateId: i,
      TemplateName: s
     })), (0, y.w)(), (0, y.a)((0, f.jsx)(C.r, {
      description: "Template cloned.",
      altText: "Template cloned.",
      icon: (0, f.jsx)(S.f, {
       size: 24
      }),
      descriptionContainerClassName: "max-w-[220px] px-4",
      showCloseIcon: !0
     }), {
      duration: 5e3
     }), t?.()
    },
    onError: e => {
     (0, y.w)(), (0, y.a)((0, f.jsx)(C.F, {
      description: `Failed to clone template, ${e.message}`
     }), {
      duration: 5e3
     })
    }
   })
  },
  I = (e, t) => {
   let n = (0, R.d)();
   return (0, j.f)({
    mutationFn: async ({
     templateId: e
    }) => {
     let t = await (0, o.oD)({
      body: {
       template_id: e
      }
     });
     if (t.error) throw t.error;
     return t.data
    },
    onSuccess: (l, a) => {
     n.invalidateQueries({
      queryKey: N().queryKey
     });
     let {
      templateId: i,
      templateName: s
     } = a;
     (0, b.z)((0, x.XI)({
      TemplateType: e,
      TemplateId: i,
      TemplateName: s
     })), (0, y.w)(), (0, y.a)((0, f.jsx)(C.r, {
      description: "Template deleted.",
      altText: "Template deleted.",
      icon: (0, f.jsx)(S.f, {
       size: 24
      }),
      descriptionContainerClassName: "max-w-[220px] px-4",
      showCloseIcon: !0
     }), {
      duration: 5e3
     }), t?.()
    },
    onError: e => {
     (0, y.w)(), (0, y.a)((0, f.jsx)(C.F, {
      description: `Failed to delete template, ${e.message}`
     }), {
      duration: 5e3
     })
    }
   })
  };
 e.s(["H", 0, k, "n", 0, I], 483209);
 var F = e.i(618339),
  T = e.i(560395),
  E = e.i(779202),
  M = e.i(529500),
  P = e.i(378684);
 let A = e => new URL(e, location.href),
  D = e => `${e.pathname}${e.search}${e.hash}`;

 function z(e) {
  return "general" === e.base_template_type && !e.is_customized
 }

 function V(e) {
  return "admin" === e ? w.f.TEAM_TEMPLATE_BUILDER : w.f.SETTINGS_PERSONAL_TEMPLATES_BUILDER
 }
 let L = {
   insights: "Insights",
   outline: "Outline",
   custom_prompt: "Custom Prompt",
   abstract_summary: "Overview",
   action_items: "Action Items"
  },
  O = {
   insights: (0, f.jsx)(M.f, {}),
   outline: (0, f.jsx)(P.f, {}),
   custom_prompt: (0, f.jsx)(T.f, {}),
   abstract_summary: (0, f.jsx)(E.f, {}),
   action_items: (0, f.jsx)(F.f, {})
  },
  G = {
   insights: "A detailed breakdown of key topics and points discussed.",
   outline: "Custom topics or questions to extract precise information from the meeting.",
   custom_prompt: "Full flexibility in defining the content and format you want from the meeting.",
   abstract_summary: "A concise summary of the meeting’s essential details.",
   action_items: "AI-detected tasks and responsibilities assigned to participants."
  },
  U = ["#C4D2FE", "#DBC8FD", "#FBEEBC", "#C2EBAB", "#F5C7E6", "#FDDFAE", "#D0D8E0"],
  H = ["#2B3146", "#382C46", "#38321C", "#25391D", "#3F2B38", "#3C301C", "#323234"],
  B = e => O[e],
  $ = e => L[e],
  q = (e, t = !1) => ({
   backgroundColor: (t ? H : U)[(e ?? 0) % U.length]
  });
 e.s(["O", 0, A, "a", 0, B, "E", 0, q, "u", 0, $, "R", 0, e => G[e], "H", 0, z, "Q", 0, V, "B", 0, D, "s", 0, function(e) {
  return (0, _.useMemo)(() => e ? e?.members?.filter(t => {
   if (e?.settings?.share_to_domain_only) {
    var n;
    return n = t.member_email, (e?.domains?.map(e => e.domain) ?? []).some(e => n.endsWith(e))
   }
   return !0
  }) ?? [] : [], [e])
 }], 429430);
 var K = e.i(475999),
  W = e.i(674609),
  J = e.i(642112),
  X = e.i(312442),
  Q = e.i(973081),
  Y = e.i(668619);

 function Z({
  enabled: e
 } = {}) {
  let {
   data: t,
   isLoading: n,
   isError: l,
   error: i
  } = (0, a.f)((0, Y.h)({
   enabled: e
  })), s = t?.workspace ?? null, o = null == t ? null : t.workspace_role ?? null, r = t ? {
   isSuperuser: t.is_superuser ?? null,
   isAdmin: t.is_admin ?? null,
   isSuperAdmin: !!s?.settings?.enable_super_admin && 2 === o
  } : null, u = n ? null : !!s;
  return {
   workspace: s,
   adminStatus: r,
   isLoading: n,
   isError: l,
   error: i,
   hasWorkspace: u,
   workspaceRole: o
  }
 }
 e.s(["f", 0, Z], 268501);
 let ee = () => {
  let {
   workspace: e,
   adminStatus: t
  } = Z(), n = t?.isAdmin ?? !1, {
   subscription: l
  } = s(), a = e?.workspace_type === "basic" || n, {
   url: i,
   name: o,
   upgradePlan: r
  } = (0, Q.f)(l?.plan_type), u = "";
  if ("location" in globalThis) {
   let e = new URL(i, location.origin);
   e.pathname.includes("/purchase/") && e.searchParams.set("utm_content", (0, J.z)()), u = e.href
  }
  let d = a ? l?.plan_type === X.Y.TEAM ? "Contact sales" : "Upgrade" : "Request to upgrade";
  return {
   subscription: l,
   userCanUpgrade: a,
   upgradeButtonText: d,
   upgradeURL: i,
   upgradeHref: u,
   upgradePlanText: o,
   isWorkspaceAdmin: n,
   upgradePlan: r
  }
 };

 function et(e) {
  let {
   onClose: t,
   screen: n
  } = e, {
   subscription: l,
   upgradeHref: a,
   upgradeButtonText: i,
   upgradePlanText: s,
   userCanUpgrade: o,
   isWorkspaceAdmin: r,
   upgradePlan: u
  } = ee(), {
   workspace: d
  } = Z(), c = ({
   interactionType: e
  }) => {
   (0, b.z)((0, x.Vo)({
    CustomTemplateInteraction: e,
    IsAdmin: r,
    UpgradePlanType: u,
    QuotaDisplayed: l?.meeting_types?.quota,
    Screen: n
   })), t()
  };
  return (0, f.jsx)(W.f, {
   size: "sm",
   "data-testid": "custom-template-paywall",
   Header: (0, f.jsx)(K.s, {
    title: "Custom template usage limit reached"
   }),
   onOpenChange: () => c({
    interactionType: x.IF.Close
   }),
   Footer: o && !d?.settings?.sales_assisted ? (0, f.jsxs)(f.Fragment, {
    children: [(0, f.jsx)(h.f, {
     "data-testid": "custom-template-paywall-maybe-later-button",
     onClick: () => c({
      interactionType: x.IF.Secondary
     }),
     variant: "outlineNeutral",
     version: "legacy",
     children: "Maybe later"
    }), (0, f.jsx)(h.f, {
     asChild: !0,
     children: (0, f.jsx)("a", {
      "data-testid": "custom-template-paywall-upgrade-button",
      href: a,
      target: "_blank",
      rel: "noopener noreferrer",
      onClick: () => c({
       interactionType: x.IF.Primary
      }),
      children: i
     })
    })]
   }) : (0, f.jsx)(h.f, {
    "data-testid": "custom-template-paywall-ok-button",
    onClick: () => c({
     interactionType: x.IF.Primary
    }),
    children: "Okay"
   }),
   children: (0, f.jsx)(K.d, {
    children: (0, f.jsxs)("div", {
     children: ["You've reached your limit of", (0, f.jsxs)("span", {
      className: "font-semibold",
      children: [" ", l?.meeting_types?.quota, " "]
     }), "custom template applications for this workspace. Upgrade to", (0, f.jsxs)("span", {
      className: "font-semibold",
      children: [" ", s, " "]
     }), " to unlock more.", !o && " The Workspace admin has been notified."]
    })
   })
  })
 }
 e.s(["f", 0, ee], 868217);
 var en = e.i(453484),
  el = e.i(51524),
  ea = e.i(824504),
  ei = e.i(839613);

 function es() {
  let [e, t] = (0, _.useState)("light");
  return (0, _.useEffect)(() => {
   t("dark" === (0, ei.f)("nextjs_color_theme") ? "dark" : "light")
  }, []), {
   theme: e
  }
 }
 e.s(["f", 0, es], 713591);
 let eo = (0, e.i(606214).g)(function() {
  if ("u" < typeof sessionStorage) return null;
  let e = sessionStorage.getItem("initialTemplate");
  return e ? JSON.parse(e) : null
 }());
 e.s(["f", 0, eo], 114226);
 var er = e.i(192698),
  eu = e.i(197384),
  ed = e.i(323294);

 function ec(e) {
  let {
   size: t = 20
  } = e, {
   subscription: n
  } = s();
  return (0, f.jsx)(eu.f, {
   caption: `${(0,Q.f)(n?.plan_type).name} feature`,
   children: (0, f.jsx)("div", {
    children: (0, f.jsx)(ed.f, {
     className: "text-primary ml-1",
     size: t
    })
   })
  })
 }
 var em = e.i(372200);

 function eg(e) {
  let {
   icon: t,
   title: n,
   content: l
  } = e;
  return null === l ? (0, f.jsx)("div", {
   className: "border-dotted border-2 border-subtle h-[140px] flex items-center justify-center rounded-md p-1 mt-2",
   children: (0, f.jsx)("span", {
    children: ""
   })
  }) : (0, f.jsxs)("div", {
   className: "mt-4",
   children: [(0, f.jsxs)("div", {
    className: "flex gap-1.5 items-center",
    children: [t, (0, f.jsx)("span", {
     className: "text-md font-semibold",
     children: n
    })]
   }), (0, f.jsx)("div", {
    className: "py-1",
    children: Array.isArray(l) ? "Action Items" === n ? l.map((e, t) => (0, f.jsxs)("div", {
     className: "flex gap-1 text-sm pl-6 w-full",
     children: [(0, f.jsx)(em.f, {
      size: 20,
      className: "shrink-0"
     }), (0, f.jsx)("span", {
      className: "flex-1",
      children: e
     })]
    }, `${e}-${t}`)) : (0, f.jsx)("ul", {
     className: "list-disc list-outside pl-10 text-sm space-y-1",
     children: l.map((e, t) => (0, f.jsx)("li", {
      children: e
     }, `${e}-${t}`))
    }) : (0, f.jsx)("div", {
     className: "text-sm pl-7",
     children: l
    })
   })]
  })
 }

 function ep({
  onClose: e,
  type: t,
  url: n,
  screen: l,
  defaultSelectedType: i
 }) {
  var r;
  let [u, d] = (0, _.useState)(), c = (0, ea.F)(eo), m = (0, v.useRouter)(), {
   upgradeHref: g,
   upgradeButtonText: p,
   userCanUpgrade: w,
   isWorkspaceAdmin: y,
   upgradePlan: C
  } = ee(), {
   subscription: S
  } = s(), {
   data: j,
   isLoading: R
  } = (0, a.f)({
   staleTime: 10 * er.I,
   queryKey: ["gallery-templates"],
   queryFn: async () => {
    let e = await o.ek();
    if (e.error) throw e.error;
    return e.data?.gallery_template_previews
   }
  }), {
   workspace: N
  } = Z(), {
   theme: k
  } = es(), I = j?.filter(e => e.is_locked), F = j?.filter(e => !e.is_locked);
  (0, _.useEffect)(() => {
   j && j.length > 0 && !u && d(i ? j.find(e => e.base_template_type === i) : j[0])
  }, [j, u, i]), (0, _.useEffect)(() => {
   u?.is_locked && (0, b.z)((0, x.eG)({
    IsAdmin: y,
    UpgradePlanType: C,
    Screen: l,
    LockedTemplatesShown: I && I?.length > 0,
    UpgradeText: p
   }))
  }, [u, y, C, l, I, p]);
  let {
   data: T,
   isLoading: E
  } = (0, a.f)({
   queryKey: ["template-details", r = u?.base_template_type],
   queryFn: async () => {
    if (!r) return null;
    let e = await o.X5({
     query: {
      base_template_type: r
     }
    });
    if (e.error) throw e.error;
    return e.data?.gallery_template ?? null
   },
   enabled: !!r,
   staleTime: 10 * er.I
  });
  console.log("url", n);
  let M = n || V(t);
  console.log("templateRedirect", M);
  let P = A(M);
  console.log("newTemplateUrl", P);
  let z = (0, _.useRef)(null);
  return (0, _.useEffect)(() => {
   z.current && z.current.scrollIntoView({
    behavior: "smooth",
    block: "center"
   })
  }, [R]), (0, f.jsxs)(W.f, {
   size: "lg",
   Header: (0, f.jsx)(K.s, {
    title: "Templates",
    className: "border-b border-subtle"
   }),
   "data-testid": "template-gallery",
   onOpenChange: e,
   children: [(0, f.jsx)(K.d, {
    "data-testid": "template-gallery-content",
    className: "border-b border-subtle p-0",
    children: (0, f.jsxs)("div", {
     className: "flex h-[500px]",
     children: [(0, f.jsx)("div", {
      "data-testid": "template-list",
      className: "w-1/3 border-r border-subtle overflow-y-auto p-2",
      children: (0, f.jsxs)("div", {
       className: "px-2 py-1",
       children: [F?.length ? (0, f.jsxs)(f.Fragment, {
        children: [(0, f.jsx)("div", {
         className: "font-semibold text-muted text-xs uppercase px-2 py-1",
         children: "Available Templates"
        }), (0, f.jsx)("ul", {
         className: "mb-2",
         children: F.map(e => (0, f.jsxs)("div", {
          "data-testid": `unlocked-template-item-${e.name}`,
          className: "flex items-center cursor-pointer rounded-md p-3 font-semibold text-sm hover:bg-default-hover justify-between",
          onClick: () => d(e),
          onKeyUp: () => {},
          children: [e.name, u?.id === e.id && (0, f.jsx)(el.f, {
           size: 20
          })]
         }, e.id))
        })]
       }) : null, I?.length ? (0, f.jsxs)(f.Fragment, {
        children: [(0, f.jsx)("div", {
         className: "font-semibold text-muted text-xs uppercase px-2 py-1",
         children: "Upgrade for more"
        }), (0, f.jsx)("ul", {
         children: I.map(e => (0, f.jsxs)("div", {
          "data-testid": `locked-template-item-${e.name}`,
          className: "flex items-center cursor-pointer rounded-md p-3 font-semibold text-sm hover:bg-default-hover justify-between",
          onClick: () => d(e),
          onKeyUp: () => {},
          ref: e.base_template_type === i ? z : null,
          children: [(0, f.jsxs)("span", {
           className: "flex items-center",
           children: [e.name, (0, f.jsx)(ec, {})]
          }), u?.id === e.id && (0, f.jsx)(el.f, {
           size: 20
          })]
         }, e.id))
        })]
       }) : null]
      })
     }), (0, f.jsx)("div", {
      "data-testid": "template-preview",
      className: "flex-1 h-full overflow-y-auto",
      style: q(u?.id, "dark" === k),
      children: (0, f.jsx)("div", {
       className: "h-full p-8",
       children: (0, f.jsxs)("div", {
        className: "rounded-md bg-default shadow-md p-6 flex-col gap-6",
        children: [(0, f.jsx)("span", {
         className: "text-2xl font-semibold",
         children: u?.name
        }), (0, f.jsx)("div", {
         className: "mt-6",
         children: u?.blocks.map(e => (0, f.jsx)(eg, {
          icon: B(e.block_type),
          title: $(e.block_type),
          content: e.block_content ?? null
         }, e.block_type))
        })]
       })
      })
     })]
    })
   }), (0, f.jsx)(K.c, {
    "data-testid": "template-gallery-footer",
    className: (0, en.P)("flex items-center gap-2", u?.is_locked ? "justify-between" : "justify-end"),
    children: u?.is_locked ? (0, f.jsxs)(f.Fragment, {
     children: [(0, f.jsx)("span", {
      className: "text-sm text-subtle",
      children: "This template isn’t included in your plan. Upgrade to unlock access."
     }), w && !N?.settings?.sales_assisted && (0, f.jsx)(h.f, {
      asChild: !0,
      children: (0, f.jsx)("a", {
       href: g,
       target: "_blank",
       rel: "noopener noreferrer",
       "data-testid": "upgrade-template-button",
       onClick: () => {
        (0, b.z)((0, x.VY)({
         TemplateId: u.id,
         TemplateName: u.name,
         IsAdmin: y,
         UpgradePlanType: C,
         Screen: l,
         LockedTemplatesShown: I && I?.length > 0,
         UpgradeText: p
        }))
       },
       children: p
      })
     })]
    }) : (0, f.jsx)(h.f, {
     disabled: E || !T || S?.meeting_types?.at_limit,
     onClick: () => {
      if (!T || !u) return;
      let e = "Blank" === u.name ? "" : u.name;
      c({
       ...T,
       name: e,
       is_personal_template: "personal" === t,
       base_template_type: u.base_template_type,
       is_customized: !1,
       blocks: T.blocks ?? []
      }), (0, b.z)((0, x.zq)({
       TemplateName: e,
       TemplateType: t
      })), m.push(D(P))
     },
     "data-testid": "use-template-button",
     children: "Use Template"
    })
   })]
  })
 }
 var ef = e.i(670351);

 function eh(e) {
  let {
   disabled: t,
   canCreateTemplate: n,
   navigate: l
  } = e;
  return (0, f.jsxs)("div", {
   className: "flex-col flex justify-center items-center py-6 px-12 min-h-[75vh]",
   children: [(0, f.jsx)(ef.f, {
    className: "mb-3"
   }), (0, f.jsx)("span", {
    className: "font-semibold mb-6",
    children: "Create a template to customize meeting summaries."
   }), n && (0, f.jsx)(h.f, {
    variant: "outlinePrimary",
    version: "legacy",
    className: "rounded-md",
    onClick: l,
    disabled: t,
    children: (0, f.jsx)("span", {
     className: (0, en.P)(!t && "text-primary"),
     children: "New Template"
    })
   })]
  })
 }
 var ex = e.i(96932),
  eb = e.i(945632),
  ev = e.i(454865),
  e_ = e.i(952896),
  ew = e.i(557525),
  ey = e.i(45994),
  eC = e.i(555767),
  eS = e.i(156679);

 function ej(e) {
  let {
   items: t,
   iconSize: n = 20
  } = e, l = t.filter(e => null != e), [a, i] = (0, _.useState)(!1);
  return 0 === l.length ? null : (0, f.jsxs)(ew.G, {
   open: a,
   onOpenChange: i,
   children: [(0, f.jsx)(ew.X, {
    asChild: !0,
    children: (0, f.jsx)(ey.f, {
     variant: "ghost",
     size: "sm",
     onMouseDown: e => e.preventDefault(),
     children: (0, f.jsx)(eS.f, {
      size: n
     })
    })
   }), (0, f.jsx)(ew.t, {
    children: (0, f.jsx)(ew.L, {
     align: "end",
     children: l.map(e => e.isDivider ? (0, f.jsx)(e_.f, {
      orientation: "horizontal",
      className: "mt-1 mb-1"
     }) : e.header ? (0, f.jsx)(eC.E, {
      className: "!hover:none !pointer-events-none",
      children: (0, f.jsx)("span", {
       className: "text-muted text-sm font-semibold",
       children: e.header
      })
     }) : (0, f.jsx)(eC.E, {
      className: (0, en.P)("font-semibold text-sm", e.className),
      appendStart: e.icon,
      onClick: t => {
       t.stopPropagation(), e.action?.(), i(!1)
      },
      children: e.label
     }, e.label))
    })
   })]
  })
 }

 function eR({
  templates: e,
  isAdmin: t = !1,
  showActions: n = !1,
  atLimit: l = !1,
  onClick: a,
  onDelete: i,
  onCopy: s
 }) {
  let [o, r] = (0, _.useState)(null), [u, d] = (0, _.useState)(!1);
  return (0, f.jsxs)(f.Fragment, {
   children: [u && o && (0, f.jsx)(W.f, {
    "data-testid": "delete-template-dialog",
    className: "w-[380px]",
    title: "Delete Template?",
    onOpenChange: () => {
     r(null), d(!1)
    },
    Footer: (0, f.jsxs)("div", {
     className: "flex gap-2",
     children: [(0, f.jsx)(h.f, {
      variant: "outlineNeutral",
      version: "legacy",
      onClick: () => {
       r(null), d(!1)
      },
      children: "Cancel"
     }), (0, f.jsx)(h.f, {
      variant: "negative",
      onClick: () => {
       i(o), r(null), d(!1)
      },
      children: "Delete"
     })]
    }),
    children: (0, f.jsx)(K.d, {
     children: (0, f.jsxs)("span", {
      className: "text-sm text-default font-semibold",
      children: ["Are you sure you want to delete the template", " ", o.name, "?"]
     })
    })
   }), (0, f.jsxs)("table", {
    className: "min-w-full table-auto",
    children: [(0, f.jsx)("thead", {
     children: (0, f.jsxs)("tr", {
      className: "border-b border-b-subtle",
      children: [(0, f.jsx)("th", {
       className: "text-left py-3 px-4 text-sm text-subtle",
       children: "Template"
      }), t && (0, f.jsx)("th", {
       className: "text-left py-3 px-4 text-sm text-subtle",
       children: "Created by"
      }), t && (0, f.jsx)("th", {
       className: "text-left py-3 px-4 text-sm text-subtle",
       children: "Last edited by"
      }), n && (0, f.jsx)("th", {
       className: "py-3 px-4"
      })]
     })
    }), (0, f.jsx)("tbody", {
     className: "divide-y-[1px] divide-subtle",
     children: e.map((e, n) => {
      let i = e.permissions?.can_delete && !z(e),
       o = e.permissions?.can_clone && !l,
       u = [i ? {
        label: "Delete",
        icon: (0, f.jsx)(eb.f, {}),
        action: () => {
         r(e), d(!0)
        },
        className: "text-negative"
       } : null, o ? {
        label: "Duplicate",
        icon: (0, f.jsx)(ex.f, {}),
        action: () => s(e)
       } : null].filter(Boolean),
       c = e.last_modified_at && (0, ev.R)(new Date(e.last_modified_at), "MMMM d, yyyy");
      return (0, f.jsxs)("tr", {
       className: (0, en.P)("hover:bg-default-hover py-6 text-default", "cursor-pointer"),
       onClick: () => a(e),
       onKeyDown: () => {},
       children: [(0, f.jsxs)("td", {
        className: "rounded-l-lg py-3 px-4 text-default flex flex-row gap-1",
        ...0 === n && {
         "data-tutorial": "meeting-types-template-item"
        },
        children: [e.name, !e.permissions?.can_apply && (0, f.jsx)(ec, {})]
       }), t && (0, f.jsx)("td", {
        className: "py-3 px-4 text-subtle",
        children: e.created_by?.name ?? "Otter"
       }), t && (0, f.jsxs)("td", {
        className: "py-3 px-4 text-subtle",
        children: [e.last_modified_by?.name ?? "Otter", c && `, ${c}`]
       }), (0, f.jsx)("td", {
        className: "py-3 px-4 rounded-r-lg",
        children: (0, f.jsx)("div", {
         className: "flex justify-end",
         children: (o || i) && (0, f.jsx)(ej, {
          items: u,
          iconSize: 28
         })
        })
       })]
      }, e.id)
     })
    })]
   })]
  })
 }

 function eN(e) {
  let {
   templates: t,
   type: n,
   canCreateTemplate: l
  } = e, {
   subscription: a
  } = s(), [i, o] = (0, _.useState)(!1), [r, u] = (0, _.useState)(!1), [d, c] = (0, _.useState)(), m = (0, v.useRouter)(), g = A(V(n)), p = a?.meeting_types?.at_limit, y = k(n), C = I(n);
  return (0, f.jsxs)("div", {
   className: "py-6 mx-auto",
   children: [i && (0, f.jsx)(ep, {
    type: n,
    onClose: () => o(!1),
    url: "personal" === n ? V(n) : w.f.TEAM_TEMPLATE_BUILDER,
    screen: "personal" === n ? x.Uc.userSettingsMyTemplates : x.Uc.workspaceSettingsWorkspaceTemplates,
    defaultSelectedType: d
   }), r && (0, f.jsx)(et, {
    onClose: () => u(!1),
    screen: "admin" === n ? x.Uc.workspaceSettingsWorkspaceTemplates : x.Uc.userSettingsMyTemplates
   }), t?.length === 0 ? (0, f.jsx)(eh, {
    canCreateTemplate: l,
    navigate: () => o(!0),
    disabled: p
   }) : (0, f.jsxs)(f.Fragment, {
    children: [(0, f.jsxs)("div", {
     className: "flex justify-between items-center",
     children: [(0, f.jsx)("div", {}), l && (0, f.jsx)(h.f, {
      className: "my-6",
      onClick: () => {
       o(!0), (0, b.z)((0, x.VY)({
        Screen: "admin" === n ? "workspaceSettingsWorkspaceTemplates" : "userSettingsMyTemplates",
        UIElementID: "newTemplate"
       }))
      },
      disabled: p,
      "data-tutorial": "meeting-types-new-template-button",
      children: "New Template"
     })]
    }), (0, f.jsx)(eR, {
     templates: t,
     isAdmin: "admin" === n,
     onClick: e => {
      if (e.permissions?.can_apply) {
       c(void 0);
       let t = new URL(g);
       t.searchParams.append("id", e.id.toString()), m.push(D(t))
      } else e.is_customized ? (c(void 0), u(!0)) : (c(e.base_template_type), o(!0));
      (0, b.z)((0, x.tv)({
       TemplateType: n,
       TemplateId: e.id,
       TemplateName: e.name
      }))
     },
     onCopy: e => {
      y.mutate({
       templateId: e.id,
       templateName: e.name
      })
     },
     onDelete: e => {
      C.mutate({
       templateId: e.id,
       templateName: e.name
      })
     },
     atLimit: p
    })]
   })]
  })
 }
 e.s(["f", 0, ej], 146197)
}, 852780, 11099, 610745, 939132, 264548, 54980, 150905, 351726, e => {
 "use strict";
 e.s([], 852780), e.s([], 610745), e.s(["f", () => eY], 11099), e.i(105539), e.i(379933), e.i(881868), e.i(340218);
 var t = e.i(832531),
  n = e.i(146524);
 e.i(290399);
 var l = e.i(888009),
  a = e.i(731214),
  i = e.i(215435),
  s = e.i(899824),
  o = e.i(437086);
 e.i(649479);
 var r = e.i(624427),
  u = e.i(268501),
  d = e.i(37331),
  c = e.i(429430),
  m = e.i(316057),
  g = e.i(491969),
  p = e.i(25278),
  f = e.i(472293),
  h = e.i(491482),
  x = e.i(376217),
  b = e.i(824504);
 e.i(950732);
 var v = e.i(735777),
  _ = e.i(10859),
  w = e.i(192698);
 let y = ["enabled"];
 e.i(812853);
 var C = e.i(609955);

 function S() {
  let e = (0, C.f)("unified_canvas_generation"),
   t = (0, C.f)("unified_canvas_generation_basic"),
   n = (0, C.f)("summary_page_holdout_group");
  return (e || t) && !n
 }
 var j = e.i(932562),
  R = e.i(848514),
  N = e.i(114226);
 let k = [{
  block_type: "abstract_summary",
  is_enabled: !0,
  block_layout_id: 1,
  block_metadata: {}
 }, {
  block_type: "action_items",
  is_enabled: !0,
  block_layout_id: 2,
  block_metadata: {}
 }, {
  block_type: "insights",
  is_enabled: !0,
  block_layout_id: 3,
  block_metadata: {
   speech_tag_name: ""
  }
 }, {
  block_type: "outline",
  is_enabled: !0,
  block_layout_id: 4,
  block_metadata: {}
 }, {
  block_type: "custom_prompt",
  is_enabled: !1,
  block_layout_id: 5,
  block_metadata: {
   speech_tag_name: ""
  }
 }];
 var I = e.i(483209),
  F = e.i(341331),
  T = e.i(952896),
  E = e.i(29246),
  M = e.i(45994),
  P = e.i(157053),
  A = e.i(834315),
  D = e.i(93436),
  z = e.i(945632);

 function V({
  onClick: e,
  disabled: t = !1,
  firstRuleText: n,
  additionalRuleText: a,
  hasRules: i
 }) {
  return (0, l.jsxs)("div", {
   className: "flex items-start flex-col gap-6",
   "data-testid": "add-rule-button-container",
   children: [i && (0, l.jsx)(T.f, {
    orientation: "horizontal",
    className: "bg-border-subtle",
    "data-testid": "add-rule-divider"
   }), (0, l.jsx)(F.f, {
    size: "md",
    className: "text-primary",
    variant: "ghost",
    onClick: e,
    disabled: t,
    "data-testid": "add-rule-button",
    children: i ? a : n
   })]
  })
 }

 function L({
  text: e
 }) {
  return (0, l.jsxs)("div", {
   className: "flex items-center gap-4 w-full pb-6",
   "data-testid": "rule-connector",
   children: [(0, l.jsx)("span", {
    className: "text-subtle my-1 font-semibold text-sm",
    "data-testid": "rule-connector-text",
    children: e
   }), (0, l.jsx)(T.f, {
    orientation: "horizontal",
    className: "bg-border-subtle",
    "data-testid": "rule-connector-divider"
   })]
  })
 }

 function O({
  title: e,
  description: t,
  children: n
 }) {
  return (0, l.jsxs)("div", {
   className: "px-2 flex flex-col gap-6 pt-2",
   "data-testid": "rule-engine-container",
   children: [(0, l.jsxs)("div", {
    className: "flex flex-col gap-2",
    "data-testid": "rule-engine-header",
    children: [(0, l.jsx)("span", {
     className: "text-xl font-semibold",
     "data-testid": "rule-engine-title",
     children: e
    }), (0, l.jsx)("span", {
     className: "text-subtle text-sm",
     "data-testid": "rule-engine-description",
     children: t
    })]
   }), (0, l.jsx)("div", {
    className: "flex flex-col gap-4",
    "data-testid": "rule-engine-content",
    children: n
   })]
  })
 }

 function G({
  children: e
 }) {
  return (0, l.jsx)("div", {
   className: "mb-4",
   "data-testid": "rule-item",
   children: e
  })
 }
 let U = {
   ai_classification: [{
    label: "is",
    value: "is"
   }, {
    label: "is not",
    value: "is_not"
   }],
   meeting_title: [{
    label: "is",
    value: "is"
   }, {
    label: "is not",
    value: "is_not"
   }, {
    label: "contains",
    value: "contains"
   }, {
    label: "does not contain",
    value: "does_not_contain"
   }],
   meeting_host: [{
    label: "is",
    value: "is"
   }, {
    label: "is not",
    value: "is_not"
   }, {
    label: "contains",
    value: "contains"
   }, {
    label: "does not contain",
    value: "does_not_contain"
   }],
   meeting_participants: [{
    label: "is",
    value: "is"
   }, {
    label: "is not",
    value: "is_not"
   }, {
    label: "contains",
    value: "contains"
   }, {
    label: "does not contain",
    value: "does_not_contain"
   }],
   meeting_host_department: [{
    label: "is",
    value: "is"
   }, {
    label: "is not",
    value: "is_not"
   }]
  },
  H = ["Customer Support", "HR/People", "IT", "Marketing", "Product/Engineering", "Operations", "Research", "Sales", "Other"];

 function B(e) {
  let {
   canCreateOrEditTemplate: t,
   rules: a,
   onRulesChange: o,
   workspaceMembers: r = []
  } = e, [u, d] = (0, n.useState)([]), c = (0, C.f)("speech_outline_exp_20250326_finegrained_classes");
  (0, n.useEffect)(() => {
   (async () => {
    try {
     let e = (await (0, f.k4)({
      throwOnError: !0
     })).data.data.departments.filter(e => !H.includes(e));
     d(e)
    } catch (e) {
     console.error("Failed to fetch workspace departments:", e)
    }
   })()
  }, []);
  let m = (e, t, n) => {
   let l = a.map((l, a) => {
    if (a === e) {
     let e = l.conditions.map((e, l) => l === t ? {
      ...e,
      ...n
     } : e);
     return {
      ...l,
      conditions: e
     }
    }
    return l
   });
   (0, s.z)((0, i.NX)({
    ConditionType: n.condition_type,
    Operation: n.operation,
    ConditionValue: Array.isArray(n.condition_value) ? n.condition_value : void 0 !== n.condition_value ? [n.condition_value] : void 0
   })), o(l)
  };
  return (0, l.jsx)("div", {
   "data-testid": "template-input-engine",
   children: (0, l.jsxs)(O, {
    title: "Template selection rules",
    description: "When these conditions are met, the template is applied. Note: matching is case sensitive.",
    children: [0 === a.length && (0, l.jsx)(T.f, {
     orientation: "horizontal",
     className: "bg-border-subtle",
     "data-testid": "empty-state-input-divider"
    }), (0, l.jsx)("div", {
     "data-testid": "input-rules-list",
     children: a.map((e, n) => (0, l.jsxs)("div", {
      "data-testid": `rule-group-${n}`,
      children: [(0, l.jsxs)(G, {
       children: [e.conditions.map((e, d) => {
        let g = 0 === d ? "When" : "and",
         p = e.condition_type && U[e.condition_type] || [];
        return (0, l.jsxs)("div", {
         className: "flex items-center gap-2 mb-2",
         "data-testid": `condition-${n}-${d}`,
         children: [(0, l.jsx)("div", {
          className: "text-sm font-semibold text-default shrink-0 pt-1 w-[50px] mr-6",
          "data-testid": `condition-label-${n}-${d}`,
          children: g
         }), (0, l.jsx)(A.f, {
          disabled: !t,
          variant: "outlineNeutral",
          version: "legacy",
          placeholder: "- Select -",
          className: "font-regular min-w-[232px]",
          value: e.condition_type || "",
          onChange: e => {
           m(n, d, {
            condition_type: e,
            operation: "is",
            condition_value: ""
           }), m(n, d, {
            condition_type: e,
            operation: "is",
            condition_value: "ai_classification" !== e || c ? "" : "sales"
           })
          },
          options: [{
           label: "AI Classification",
           value: "ai_classification"
          }, {
           label: "Meeting Title",
           value: "meeting_title"
          }, {
           label: "Meeting Host Email",
           value: "meeting_host"
          }, {
           label: "Meeting Participant Email",
           value: "meeting_participants"
          }, {
           label: "Meeting Host Department",
           value: "meeting_host_department"
          }],
          "data-testid": `condition-type-select-${n}-${d}`
         }), e.condition_type && (0, l.jsx)(A.f, {
          disabled: !t,
          variant: "outlineNeutral",
          version: "legacy",
          placeholder: "- Select -",
          className: "font-regular min-w-[174px]",
          value: e.operation || "",
          onChange: e => m(n, d, {
           operation: e,
           condition_value: ""
          }),
          options: p,
          "data-testid": `condition-operator-select-${n}-${d}`
         }), (0, l.jsx)("div", {
          "data-testid": `condition-value-input-${n}-${d}`,
          className: "w-full",
          children: e.condition_type && e.operation && function(e, t, n, a, i, s) {
           if (!e.condition_type || !e.operation) return null;
           let o = "meeting_host" === e.condition_type || "meeting_participants" === e.condition_type;
           if ("ai_classification" === e.condition_type) {
            let n = e.condition_value ? String(e.condition_value).replace(/\b\w/g, e => e.toUpperCase()) : "- Select -";
            return (0, l.jsx)(A.f, {
             disabled: !a,
             variant: "outlineNeutral",
             version: "legacy",
             className: "min-w-[174px] flex-1 w-full font-regular",
             placeholder: n,
             value: String(e.condition_value || ""),
             onChange: e => t({
              condition_value: e
             }),
             options: i ? [{
              label: "Sales",
              value: "sales"
             }, {
              label: "1/1",
              value: "1/1"
             }, {
              label: "Team Meeting",
              value: "team meeting"
             }, {
              label: "Candidate Interview",
              value: "candidate interview"
             }, {
              label: "User Research Interview",
              value: "user research interview"
             }, {
              label: "Team Standup",
              value: "team standup"
             }, {
              label: "User Testing",
              value: "user testing"
             }] : [{
              label: "Sales",
              value: "sales"
             }],
             "data-testid": "ai-classification-select"
            })
           }
           if ("meeting_host_department" === e.condition_type) {
            let n = [...H.filter(e => "Other" !== e).map(e => ({
             label: e,
             value: e
            })), ...s.map(e => ({
             label: e,
             value: e
            }))];
            if (e.condition_value) {
             let t = String(e.condition_value);
             n.some(e => e.value === t) || (n = [...n, {
              label: t,
              value: t
             }])
            }
            return (0, l.jsx)(A.f, {
             variant: "outlineNeutral",
             version: "legacy",
             placeholder: "- Select -",
             className: "min-w-[174px] flex-1 w-full font-regular",
             value: String(e.condition_value || ""),
             onChange: e => t({
              condition_value: e
             }),
             options: n,
             "data-testid": "department-select"
            })
           }
           if ("meeting_title" === e.condition_type) return (0, l.jsx)(P.f, {
            disabled: !a,
            value: String(e.condition_value || ""),
            onChange: e => t({
             condition_value: e.target.value
            }),
            placeholder: "e.g. Weekly Sync, Customer Call",
            className: "bg-default flex-1 min-w-[174px]",
            "data-testid": "meeting-title-input"
           });
           if (o) {
            if ("is" === e.operation || "is_not" === e.operation) {
             let i = Array.isArray(e.condition_value) ? e.condition_value.map(e => ({
              email: e,
              name: e,
              avatarUrl: null
             })) : [];
             return (0, l.jsx)(E.f, {
              limit: 1,
              disabled: !a,
              defaultTags: i,
              autocompleteOptions: n,
              selectedEmails: e => t({
               condition_value: e
              }),
              errors: [],
              setErrors: () => {},
              placeholder: "Search workspace members or add email",
              className: "bg-default rounded-md flex-1 min-w-0",
              showFieldMessage: !1,
              "data-testid": "email-tag-input"
             })
            }
            return (0, l.jsx)(D.f, {
             disabled: !a,
             tags: Array.isArray(e.condition_value) ? e.condition_value : [],
             onTagChange: e => t({
              condition_value: e
             }),
             placeholder: "Enter Domain (ie. @gmail.com)",
             className: "bg-default flex-1 min-w-0",
             limit: 1,
             "data-testid": "domain-tag-input"
            })
           }
           return null
          }(e, e => m(n, d, e), r, t, c, u)
         }), (0, l.jsx)(M.f, {
          variant: "ghost",
          className: "rounded-md ml-1",
          size: "lg",
          disabled: !t,
          onClick: () => {
           o(a.reduce((e, t, l) => {
            if (l === n) {
             let n = t.conditions.filter((e, t) => t !== d);
             n.length > 0 ? (e.push({
              ...t,
              conditions: n
             }), (0, s.z)((0, i.sb)({}))) : (0, s.z)((0, i.z)({}))
            } else e.push(t);
            return e
           }, []))
          },
          "data-testid": `condition-remove-${n}-${d}`,
          children: (0, l.jsx)(z.f, {
           size: 24
          })
         })]
        }, e.id)
       }), t && (0, l.jsxs)("div", {
        className: "flex items-center gap-2",
        "data-testid": `add-condition-row-${n}`,
        children: [(0, l.jsx)("div", {
         className: "shrink-0 font-semibold pl-[68px]"
        }), (0, l.jsx)(F.f, {
         className: "text-primary text-sm font-semibold",
         variant: "ghost",
         size: "sm",
         onClick: () => {
          let e, t;
          return e = {
           condition_type: "",
           operation: "",
           condition_value: ""
          }, t = a.map((t, l) => l === n ? {
           ...t,
           conditions: [...t.conditions, e]
          } : t), void((0, s.z)((0, i.JE)({})), o(t))
         },
         disabled: e.conditions.length >= 3,
         "data-testid": `add-condition-button-${n}`,
         children: "+ Add condition"
        })]
       })]
      }), n < a.length - 1 && (0, l.jsx)(L, {
       text: "OR"
      })]
     }, e.id))
    }), t && (0, l.jsx)(V, {
     onClick: () => {
      (0, s.z)((0, i.gX)({})), o([...a, {
       conditions: [{
        condition_type: "",
        operation: "",
        condition_value: ""
       }]
      }])
     },
     disabled: a.length >= 10,
     firstRuleText: "+ Add a rule",
     additionalRuleText: "+ Add another rule",
     hasRules: a.length > 0
    })]
   })
  })
 }
 var $ = e.i(423997);
 e.i(567908);
 var q = e.i(152542);
 let K = (0, e.i(606214).g)(!1);
 var W = e.i(196779),
  J = e.i(186209),
  X = e.i(620368),
  Q = e.i(701746);

 function Y({
  value: e,
  onChange: t,
  disabled: a = !1
 }) {
  let i = (0, b.y)(K),
   s = (0, n.useMemo)(() => {
    let e = [{
     label: "Share to channel",
     value: "share_to_channel"
    }, {
     label: "Share to email",
     value: "share_to_email"
    }];
    return i ? [...e, {
     label: "Add live coach",
     value: "add_live_coach"
    }] : e
   }, [i]);
  return (0, l.jsx)(A.f, {
   disabled: a,
   variant: "outlineNeutral",
   version: "legacy",
   placeholder: "- Select action -",
   className: "font-regular min-w-[174px]",
   value: e,
   onChange: e => t(e),
   options: s,
   "data-testid": "output-type-select"
  })
 }
 let Z = [{
  label: "View",
  value: "view"
 }, {
  label: "Collaborate",
  value: "collaborate"
 }];

 function ee({
  permission: e,
  onPermissionChange: t,
  disabled: n = !1
 }) {
  return (0, l.jsxs)("div", {
   className: "flex items-center gap-2 mt-2",
   "data-testid": "permission-section",
   children: [(0, l.jsx)("span", {
    className: "text-sm font-semibold w-[190px] pr-2",
    "data-testid": "permission-label",
    children: "with permission"
   }), (0, l.jsx)(A.f, {
    variant: "outlineNeutral",
    version: "legacy",
    className: "bg-default font-regular",
    placeholder: "- Select permission -",
    value: e || "",
    onChange: e => t(e),
    options: Z,
    disabled: n,
    "data-testid": "permission-select"
   })]
  })
 }

 function et(e, t) {
  return t ? "globally_public" === e || "workspace" === e ? (0, l.jsx)(X.f, {}) : (0, l.jsx)(Q.f, {}) : null
 }

 function en({
  rule: e,
  idx: t,
  filteredAndSortedChannels: n,
  onOutputTypeChange: a,
  onUpdateRule: i,
  onRemoveRule: s,
  onPermissionChange: o,
  disabled: r = !1
 }) {
  let u = n.find(t => t.id === e.channel_id),
   d = u?.name || e.channel_name,
   c = !!d,
   m = et(u?.discoverability, d);
  return (0, l.jsxs)("div", {
   "data-testid": `channel-output-rule-${t}`,
   children: [(0, l.jsxs)("div", {
    className: "flex items-center gap-2",
    "data-testid": "channel-output-rule-controls",
    children: [(0, l.jsxs)("div", {
     className: "shrink-0 text-sm font-semibold w-[190px] pr-2",
     "data-testid": "channel-output-rule-label",
     children: ["When template is applied:", " "]
    }), (0, l.jsx)(Y, {
     disabled: r,
     value: e.output_type,
     onChange: e => a(t, e)
    }), (0, l.jsxs)(W.w, {
     disabled: r,
     value: e.channel_id?.toString() || "",
     onValueChange: e => i(t, {
      channel_id: Number(e)
     }),
     "data-testid": "channel-select-root",
     children: [(0, l.jsx)(W.P, {
      asChild: !0,
      children: (0, l.jsx)(F.f, {
       variant: "outlineNeutral",
       version: "legacy",
       className: "bg-default flex-1 font-regular min-w-[174px]",
       iconEnd: (0, l.jsx)(J.f, {}),
       "data-testid": "channel-select-trigger",
       children: c ? (0, l.jsx)(W.U, {
        asChild: !0,
        children: (0, l.jsxs)("div", {
         className: "flex gap-2 w-full",
         children: [m, (0, l.jsx)("span", {
          className: "truncate",
          "data-testid": "channel-output-rule-value",
          children: d
         })]
        })
       }) : (0, l.jsx)("span", {
        className: "truncate",
        "data-testid": "channel-output-rule-value",
        children: "Select a channel"
       })
      })
     }), (0, l.jsx)(W.y, {
      children: (0, l.jsxs)(W.r, {
       position: "popper",
       "data-testid": "channel-select-content",
       children: [(0, l.jsx)(W.z, {}), (0, l.jsx)(W.K, {
        "data-testid": "channel-select-viewport",
        children: n.map(e => (0, l.jsx)(W.T, {
         value: e.id.toString(),
         "data-testid": `channel-option-${e.id}`,
         children: (0, l.jsxs)("div", {
          className: "flex items-center gap-2",
          children: [et(e.discoverability, e.name) && (0, l.jsx)("span", {
           className: "flex-shrink-0",
           children: et(e.discoverability, e.name)
          }), e.name || "Unnamed Channel"]
         })
        }, e.id))
       }), (0, l.jsx)(W.A, {})]
      })
     })]
    }), (0, l.jsx)(M.f, {
     variant: "ghost",
     size: "lg",
     onClick: () => s(t),
     disabled: r,
     "data-testid": `channel-output-rule-remove-${t}`,
     children: (0, l.jsx)(z.f, {
      size: 24
     })
    })]
   }), null != e.channel_id && (0, l.jsx)(ee, {
    disabled: r,
    permission: e.permission,
    onPermissionChange: e => o(t, e)
   })]
  })
 }

 function el({
  rule: e,
  idx: t,
  workspaceMembers: n,
  onOutputTypeChange: a,
  onUpdateRule: i,
  onRemoveRule: s,
  onPermissionChange: o,
  disabled: r = !1
 }) {
  return (0, l.jsxs)("div", {
   "data-testid": `email-output-rule-${t}`,
   children: [(0, l.jsxs)("div", {
    className: "flex items-center gap-2",
    "data-testid": "email-output-rule-controls",
    children: [(0, l.jsxs)("div", {
     className: "shrink-0 text-sm font-semibold w-[190px] pr-2",
     "data-testid": "email-output-rule-label",
     children: ["When template is applied:", " "]
    }), (0, l.jsx)(Y, {
     value: e.output_type,
     onChange: e => a(t, e),
     disabled: r
    }), (0, l.jsx)(E.f, {
     disabled: r,
     defaultTags: (e.emails || []).map(e => {
      let t = n.find(t => t.email === e);
      return {
       email: e,
       name: t?.name ?? e,
       avatarUrl: t?.avatarUrl ?? null
      }
     }),
     autocompleteOptions: n,
     selectedEmails: e => i(t, {
      emails: e
     }),
     errors: [],
     setErrors: () => {},
     placeholder: "Search workspace members or add email",
     className: "bg-default rounded-md w-full",
     showFieldMessage: !1,
     "data-testid": "email-output-rule-input"
    }), (0, l.jsx)(M.f, {
     variant: "ghost",
     onClick: () => s(t),
     disabled: r,
     size: "lg",
     "data-testid": `email-output-rule-remove-${t}`,
     children: (0, l.jsx)(z.f, {
      size: 24
     })
    })]
   }), (e.emails?.length ?? 0) > 0 && (0, l.jsx)(ee, {
    permission: e.permission,
    onPermissionChange: e => o(t, e),
    disabled: r
   })]
  })
 }

 function ea({
  rule: e,
  idx: t,
  agents: n,
  onOutputTypeChange: a,
  onUpdateRule: i,
  onRemoveRule: s,
  disabled: o = !1
 }) {
  let r = n.find(t => t.uuid === e.agent_uuid),
   u = r?.name,
   d = !!u;
  return (0, l.jsx)("div", {
   "data-testid": `agent-output-rule-${t}`,
   children: (0, l.jsxs)("div", {
    className: "flex items-center gap-2",
    "data-testid": "agent-output-rule-controls",
    children: [(0, l.jsxs)("div", {
     className: "shrink-0 text-sm font-semibold w-[190px] pr-2",
     "data-testid": "agent-output-rule-label",
     children: ["When template is applied:", " "]
    }), (0, l.jsx)(Y, {
     disabled: o,
     value: e.output_type,
     onChange: e => a(t, e)
    }), (0, l.jsxs)(W.w, {
     disabled: o,
     value: e.agent_uuid?.toString() || "",
     onValueChange: e => i(t, {
      agent_uuid: e
     }),
     "data-testid": "agent-select-root",
     children: [(0, l.jsx)(W.P, {
      asChild: !0,
      children: (0, l.jsx)(F.f, {
       variant: "outlineNeutral",
       version: "legacy",
       className: "bg-default flex-1 font-regular min-w-[174px]",
       iconEnd: (0, l.jsx)(J.f, {}),
       "data-testid": "agent-select-trigger",
       children: d ? (0, l.jsx)(W.U, {
        asChild: !0,
        children: (0, l.jsx)("div", {
         className: "flex gap-2 w-full",
         children: (0, l.jsx)("span", {
          className: "truncate",
          "data-testid": "agent-output-rule-value",
          children: u
         })
        })
       }) : (0, l.jsx)("span", {
        className: "truncate",
        "data-testid": "agent-output-rule-value",
        children: "Select an agent"
       })
      })
     }), (0, l.jsx)(W.y, {
      children: (0, l.jsxs)(W.r, {
       position: "popper",
       "data-testid": "agent-select-content",
       children: [(0, l.jsx)(W.z, {}), (0, l.jsx)(W.K, {
        "data-testid": "agent-select-viewport",
        children: n.map(e => (0, l.jsx)(W.T, {
         value: e.uuid.toString(),
         "data-testid": `agent-option-${e.uuid}`,
         children: (0, l.jsx)("div", {
          className: "flex items-center gap-2",
          children: e.name
         })
        }, e.uuid))
       }), (0, l.jsx)(W.A, {})]
      })
     })]
    }), (0, l.jsx)(M.f, {
     variant: "ghost",
     size: "lg",
     onClick: () => s(t),
     disabled: o,
     "data-testid": `agent-output-rule-remove-${t}`,
     children: (0, l.jsx)(z.f, {
      size: 24
     })
    })]
   })
  })
 }

 function ei({
  canCreateOrEditTemplate: e,
  workspaceMembers: a = [],
  outputRules: o,
  onOutputRulesChange: r
 }) {
  let u = (0, b.F)(K),
   {
    data: d
   } = (0, t.f)((0, q.f)()),
   c = "enabled" === (0, C.d)("sales_coach_experiment").group,
   {
    data: m
   } = (0, $.f)({
    queryKey: ["add_sales_coach"],
    queryFn: async ({
     pageParam: e
    }) => {
     let t = await (0, f.f5)({
      query: {
       agent_type: "sales_coach",
       page_number: e.toString()
      }
     });
     if (t.error) throw Error("Error in fetching sales coach agents");
     return t.data
    },
    enabled: c,
    initialPageParam: 1,
    getNextPageParam: e => e?.pagination.has_next ? e?.pagination.page_number + 1 : null
   });
  (0, n.useEffect)(() => {
   m?.pages && m.pages[0]?.agents.length > 0 && u(!0)
  }, [m]);
  let g = (0, n.useMemo)(() => {
    if (!d?.groups) return [];
    let e = new Map;
    for (let t of d.groups) {
     if ("string" == typeof t.dm_name && t.dm_name || !t.name) continue;
     let n = e.get(t.name);
     (!n || new Date(t.latest_message_time) > new Date(n.latest_message_time)) && e.set(t.name, t)
    }
    return Array.from(e.values()).sort((e, t) => (e.name || "").localeCompare(t.name || ""))
   }, [d?.groups]),
   p = (0, n.useCallback)(() => {
    (0, s.z)((0, i.kF)({})), r([...o, {
     output_type: "share_to_channel",
     permission: "collaborate",
     channel_id: void 0,
     emails: []
    }])
   }, [o, r]),
   h = (0, n.useCallback)(e => {
    (0, s.z)((0, i.k7)({})), r(o.filter((t, n) => n !== e))
   }, [o, r]),
   x = (0, n.useCallback)((e, t) => {
    let n = o.map((n, l) => l === e ? {
     ...n,
     ...t
    } : n);
    (0, s.z)((0, i.Pt)({
     OutputType: t.output_type,
     Permission: t.permission,
     ChannelID: t.channel_id?.toString(),
     Emails: t.emails
    })), r(n)
   }, [o, r]),
   v = (0, n.useCallback)((e, t) => {
    x(e, {
     output_type: t,
     agent_uuid: void 0,
     channel_id: void 0,
     emails: [],
     permission: "collaborate"
    })
   }, [x]),
   _ = (0, n.useCallback)((e, t) => {
    x(e, {
     permission: t
    })
   }, [x]);
  return (0, l.jsx)("div", {
   "data-testid": "template-output-engine",
   children: (0, l.jsxs)(O, {
    title: "Actions",
    description: "Run actions like sharing to a channel or sending an email whenever a meeting is matched to a template.",
    children: [0 === o.length && (0, l.jsx)(T.f, {
     orientation: "horizontal",
     className: "bg-border-subtle",
     "data-testid": "empty-state-output-divider"
    }), (0, l.jsx)("div", {
     "data-testid": "output-rules-list",
     children: o.map((t, n) => (0, l.jsxs)("div", {
      "data-testid": `output-rule-item-${n}`,
      children: [(0, l.jsxs)(G, {
       children: ["share_to_channel" === t.output_type && (0, l.jsx)(en, {
        rule: t,
        idx: n,
        filteredAndSortedChannels: g,
        onOutputTypeChange: v,
        onUpdateRule: x,
        onRemoveRule: h,
        onPermissionChange: _,
        disabled: !e
       }), "share_to_email" === t.output_type && (0, l.jsx)(el, {
        rule: t,
        idx: n,
        workspaceMembers: a,
        onOutputTypeChange: v,
        onUpdateRule: x,
        onRemoveRule: h,
        onPermissionChange: _,
        disabled: !e
       }), "add_live_coach" === t.output_type && (0, l.jsx)(ea, {
        rule: t,
        idx: n,
        agents: m?.pages[0]?.agents ?? [],
        onOutputTypeChange: v,
        onUpdateRule: x,
        onRemoveRule: h,
        disabled: !e
       })]
      }), n < o.length - 1 && (0, l.jsx)(L, {
       text: "AND"
      })]
     }, `output-rule-${n}-${t.output_type}`))
    }), e && (0, l.jsx)(V, {
     onClick: p,
     disabled: o.length >= 10,
     firstRuleText: "+ Add action",
     additionalRuleText: "+ Add action",
     hasRules: o.length > 0
    })]
   })
  })
 }
 let es = {
  abstract_summary: "Summary",
  action_items: "Action Items",
  outline: "Outline"
 };

 function eo(e) {
  let t = {
   block_type: "unified_canvas",
   is_enabled: !0,
   block_layout_id: 1,
   block_metadata: {
    sections: []
   }
  };
  for (let n of e) {
   if (!n.is_enabled) continue;
   if ("custom_prompt" === n.block_type) {
    let e = n.block_metadata?.query?.trim();
    if (!e) continue;
    t.block_metadata?.sections?.push({
     title: n.block_metadata?.name?.trim() || "AI Prompt",
     instructions: e
    });
    continue
   }
   let e = es[n.block_type];
   e && t.block_metadata?.sections?.push({
    title: e,
    instructions: "",
    source_block_type: n.block_type,
    source_block_id: n.id
   })
  }
  return t
 }

 function er(e) {
  let t = e.title.trim(),
   n = !!e.source_block_type;
  return {
   title: t,
   instructions: n ? "" : e.instructions,
   source_block_type: n ? e.source_block_type : ""
  }
 }
 let eu = {
  block_type: "insights",
  is_enabled: !0,
  block_layout_id: 1,
  block_metadata: {
   speech_tag_name: ""
  }
 };

 function ed(e) {
  let t = e.find(e => "unified_canvas" === e.block_type) ?? eo(e),
   n = (t.block_metadata?.sections ?? []).map(er).filter(e => e.title.length > 0);
  return [{
   ...e.find(e => "insights" === e.block_type) ?? eu,
   block_layout_id: 1
  }, {
   ...t,
   is_enabled: !0,
   block_layout_id: 2,
   block_metadata: {
    ...t.block_metadata,
    sections: n
   }
  }]
 }
 var ec = e.i(834873),
  em = e.i(84016),
  eg = e.i(702790),
  ep = e.i(467739);
 let ef = {
   ai_classification: "AI classification",
   meeting_title: "Meeting title",
   meeting_host: "Host email",
   meeting_invite: "Participant email or domain",
   host_department: "Host department",
   template_applied: "Template applied",
   recurring_meeting: "Recurring meeting"
  },
  eh = {
   is: "is any of",
   is_not: "is none of",
   contains: "contains any of",
   not: "contains none of"
  },
  ex = {
   general: "General",
   sales: "Sales",
   sales_bant: "Sales (BANT)",
   sales_discovery: "Sales Discovery",
   "1_1": "1:1",
   team_meeting: "Team Meeting",
   candidate_interview: "Candidate Interview",
   user_research_interview: "User Research Interview",
   team_standup: "Team Standup",
   customer_success: "Customer Success",
   user_testing: "User Testing",
   performance_review: "Performance Review",
   blank: "Blank"
  },
  eb = ["share", "share_to_channel", "share_to_email"],
  ev = {
   apply_template: "Apply a template",
   add_live_coach: "Add live coach"
  },
  e_ = {
   templateNames: null,
   channelNames: null,
   memberNames: {},
   agentNames: {}
  },
  ew = {
   is: "is",
   is_not: "is not",
   contains: "contains",
   not: "does not contain"
  };

 function ey(e) {
  return e.length > 24 ? `${e.slice(0,23).trimEnd()}…` : e
 }

 function eC(e) {
  let t = e.slice(0, 2).map(ey),
   n = e.length - t.length;
  return n > 0 ? `${t.join(", ")}, +${n} more` : t.join(", ")
 }

 function eS({
  template: e
 }) {
  let a = (0, o.useRouter)(),
   {
    data: i
   } = (0, t.f)((0, ep.f)()),
   s = e.source_template_id ?? e.id,
   c = (i ?? []).filter(e => e.ruleConfig.actions?.some(e => "apply_template" === e.action_type && Number(e.action_config.source_template_id) === s)),
   m = function(e) {
    let l = e ? function(e) {
      let t = {
       templates: !1,
       channels: !1,
       agents: !1
      };
      for (let n of e) {
       for (let e of n.filter ?? [])
        for (let n of e) "template_applied" === n.field && (t.templates = !0);
       for (let e of n.actions ?? []) "apply_template" === e.action_type && (t.templates = !0), "add_live_coach" === e.action_type && (t.agents = !0), "number" == typeof e.action_config.channel_id && (t.channels = !0)
      }
      return t
     }(e) : {
      templates: !0,
      channels: !0,
      agents: !0
     },
     {
      workspace: a
     } = (0, u.f)(),
     {
      data: i
     } = (0, t.f)((0, d.f)(void 0, {
      enabled: l.templates
     })),
     {
      data: s
     } = (0, t.f)((0, q.f)({
      enabled: l.channels
     })),
     {
      data: o
     } = (0, t.f)((0, eZ.f)({
      enabled: l.agents,
      retry: !1
     })),
     r = (0, n.useMemo)(() => {
      if (!i) return null;
      let e = {};
      for (let t of i.data.templates) e[String(t.id)] = t.name;
      for (let t of i.data.templates) null != t.source_template_id && (e[String(t.source_template_id)] ??= t.name);
      return e
     }, [i]),
     c = (0, n.useMemo)(() => s ? new Map(s.groups.map(e => [e.id, e.public_name || e.name || `Channel #${e.id}`])) : null, [s]),
     m = (0, n.useMemo)(() => {
      let e = {};
      for (let t of a?.members ?? []) t.member?.name && (e[t.member_email.toLowerCase()] = t.member.name);
      return e
     }, [a]),
     g = (0, n.useMemo)(() => Object.fromEntries((o ?? []).map(e => [e.uuid, e.name])), [o]);
    return (0, n.useMemo)(() => ({
     templateNames: r,
     channelNames: c,
     memberNames: m,
     agentNames: g
    }), [r, c, m, g])
   }(c.map(e => e.ruleConfig));
  if (!i) return null;
  let g = c.length;
  return (0, l.jsxs)("div", {
   className: "flex flex-col gap-6 px-2 pt-2",
   "data-testid": "template-automations-section",
   children: [(0, l.jsx)("span", {
    className: "text-xl font-semibold",
    children: "Templates selection rules"
   }), (0, l.jsxs)("div", {
    className: "flex flex-col rounded-xl border border-subtle",
    children: [(0, l.jsxs)("div", {
     className: "flex items-center gap-3 rounded-xl bg-palette-blue-100 px-4 py-3",
     children: [(0, l.jsxs)("div", {
      className: "flex min-w-0 flex-1 items-start gap-2",
      children: [(0, l.jsx)("span", {
       className: "flex size-8 shrink-0 items-center justify-center",
       children: (0, l.jsx)(em.f, {})
      }), (0, l.jsx)("p", {
       className: "flex-1 py-1.5 text-sm text-default",
       children: g > 0 ? (0, l.jsxs)(l.Fragment, {
        children: ["This template is used in", " ", (0, l.jsxs)("span", {
         className: "font-bold",
         children: [g, " ", 1 === g ? "automation" : "automations"]
        }), ". Manage them in the Automations builder."]
       }) : "Manage how templates are applied in the Automations builder."
      })]
     }), (0, l.jsx)(F.f, {
      className: "rounded-[10px] bg-palette-gray-0",
      "data-testid": "template-automations-manage",
      onClick: () => a.push(`/${r.f.AUTOMATIONS}`),
      size: "md",
      variant: "outlineNeutral",
      children: "Manage"
     })]
    }), (0, l.jsx)("div", {
     className: "flex flex-col gap-2 p-2",
     children: 0 === g ? (0, l.jsx)("p", {
      className: "p-2 text-center text-sm text-subtle",
      "data-testid": "template-automations-empty",
      children: "No template selection rules yet."
     }) : c.map(e => (0, l.jsxs)(eg.default, {
      className: "flex items-center gap-4 rounded-xl p-2 hover:bg-secondary",
      "data-testid": "template-automation-row",
      href: `/${r.f.AUTOMATIONS}/${e.id}?tab=${e.owner}`,
      children: [(0, l.jsx)("span", {
       className: "flex size-7 shrink-0 items-center justify-center rounded-lg bg-secondary",
       children: (0, l.jsx)(ec.f, {
        size: 20
       })
      }), (0, l.jsxs)("div", {
       className: "min-w-0 flex-1",
       children: [(0, l.jsx)("div", {
        className: "truncate text-sm font-semibold text-default",
        children: e.name
       }), (0, l.jsx)("div", {
        className: "truncate text-xs text-muted",
        "data-testid": "template-automation-row-description",
        children: function(e, t = e_) {
         let n = e.filter ?? [],
          l = n.slice(0, 2),
          a = n.length - l.length,
          i = 0 === n.length ? "For all meetings" : `When ${l.map(e=>e.map(e=>{var n;let l,a,i;return l=ef[n=e.field]??n.replace(/_/g," ").replace(/^./,e=>e.toUpperCase()),i=1===(a=(Array.isArray(e.value)?e.value:null==e.value?[]:[e.value]).map(n=>{let l=String(n);return"recurring_meeting"===e.field?!0===n||"true"===n?"Yes":"No":"template_applied"===e.field?t.templateNames?.[l]??l:"meeting_host"===e.field?t.memberNames[l.toLowerCase()]??l:l})).length&&ew[e.op]||eh[e.op]||e.op,a.length>0?`
         $ {
          l
         }
         $ {
          i
         }
         $ {
          eC(a)
         }
         `:`
         $ {
          l
         }
         $ {
          i
         }
         `}).join(" and ")).join(" or ")}${a>0?` or ${a} more`:""}`, s = (function(e) {
          let t = [],
           n = new Map;
          for (let l of e) {
           if (!eb.includes(l.action_type)) {
            t.push({
             kind: "plain",
             action: l
            });
            continue
           }
           let {
            channel_id: e,
            email: a,
            emails: i,
            permission: s
           } = l.action_config, o = "string" == typeof s ? s : "", r = n.get(o);
           r || (r = {
            kind: "share",
            channelIds: [],
            emails: [],
            permission: "string" == typeof s ? s : null
           }, n.set(o, r), t.push(r)), "number" == typeof e && r.channelIds.push(e), "string" == typeof a && r.emails.push(a), Array.isArray(i) && r.emails.push(...i.filter(e => "string" == typeof e))
          }
          return t
         })(e.actions ?? []).map(e => (function(e, t) {
          if ("share" === e.kind) {
           var n;
           let l = [...e.emails.map(e => t.memberNames[e.toLowerCase()] ?? e), ...t.channelNames ? e.channelIds.map(e => `#${t.channelNames?.get(e)??"deleted channel"}`) : e.channelIds.length > 0 ? [(n = e.channelIds.length, `${n} ${1===n?"channel":"channels"}`)] : []];
           return l.length > 0 ? `Share with ${eC(l)}` : "Share"
          }
          if ("add_live_coach" === e.action.action_type) {
           let n = t.agentNames[String(e.action.action_config.agent_uuid)];
           return n ? `Add live coach: ${ey(n)}` : "Add live coach"
          }
          if ("apply_template" === e.action.action_type && null != e.action.action_config.source_template_id && !t.templateNames) return ev.apply_template;
          let {
           label: l,
           detail: a
          } = function(e, t = null) {
           let n = ev[e.action_type] ?? e.action_type,
            l = e.action_config;
           if ("apply_template" === e.action_type) {
            if (null != l.source_template_id) {
             let e = String(l.source_template_id);
             return {
              label: n,
              detail: t ? t[e] ?? "Deleted template" : `#${e}`
             }
            }
            if ("string" == typeof l.base_template_type) return {
             label: n,
             detail: ex[l.base_template_type] ?? l.base_template_type
            }
           }
           return {
            label: n,
            detail: null
           }
          }(e.action, t.templateNames);
          return a ? `${l}: ${ey(a)}` : l
         })(e, t)).join(", ");
         return s ? `${i} → ${s}` : i
        }(e.ruleConfig, m)
       })]
      })]
     }, e.id))
    })]
   })]
  })
 }
 var ej = e.i(205121),
  eR = e.i(391021),
  eN = e.i(453484),
  ek = e.i(838923),
  eI = e.i(335387),
  eF = e.i(800097),
  eT = e.i(656612),
  eE = e.i(146197),
  eM = e.i(475999),
  eP = e.i(674609);

 function eA(e) {
  let {
   isOpen: t,
   onOpenChange: a,
   addOrUpdateInsight: i,
   editingInsight: s
  } = e, [o, r] = (0, n.useState)(""), [u, d] = (0, n.useState)(""), c = (0, n.useRef)(o), f = (0, n.useRef)(u);
  (0, n.useEffect)(() => {
   c.current = o
  }, [o]), (0, n.useEffect)(() => {
   f.current = u
  }, [u]), (0, n.useEffect)(() => {
   let e = e => {
    e.metaKey && "Enter" === e.key && (e.preventDefault(), h())
   };
   return t && document.addEventListener("keydown", e), () => {
    document.removeEventListener("keydown", e)
   }
  }, [t]), (0, n.useEffect)(() => {
   s ? (r(s.topic_name), d(s.topic_query)) : (r(""), d(""))
  }, [s]);
  let h = () => {
   c.current && f.current && (i(c.current, f.current, s?.workspacetopic_id, s?.id), r(""), d(""), a(!1), (0, m.w)(), (0, m.a)((0, l.jsx)(g.r, {
    description: s ? "Insight updated." : "Insight created.",
    altText: s ? "Insight updated." : "Insight created.",
    icon: (0, l.jsx)(p.f, {
     size: 24
    }),
    descriptionContainerClassName: "max-w-[220px] px-4",
    showCloseIcon: !0
   }), {
    duration: 3e3
   }))
  };
  return (0, l.jsx)(eP.f, {
   isOpen: t,
   title: s ? "Update Insight" : "New Insight",
   onOpenChange: a,
   "data-testid": "new-template-insight",
   Footer: (0, l.jsx)(F.f, {
    disabled: !o || !u,
    variant: "primary",
    onClick: h,
    children: "Save"
   }),
   children: (0, l.jsxs)(eM.d, {
    className: "gap-4 flex flex-col",
    children: [(0, l.jsxs)("div", {
     className: "gap-2 flex flex-col",
     children: [(0, l.jsx)("span", {
      className: "text-sm font-semibold",
      children: "Insight name"
     }), (0, l.jsx)(P.f, {
      placeholder: "Budget",
      value: o,
      onChange: e => {
       e.stopPropagation(), r(e.target.value)
      },
      onKeyDown: e => {
       e.stopPropagation()
      },
      maxLength: 64
     })]
    }), (0, l.jsxs)("div", {
     className: "gap-2 flex flex-col",
     children: [(0, l.jsx)("span", {
      className: "text-sm font-semibold",
      children: "Prompt"
     }), (0, l.jsx)(P.f, {
      placeholder: "What were discussed regarding the budget, projected costs, or funding for this project?",
      value: u,
      onChange: e => {
       e.stopPropagation(), d(e.target.value)
      },
      onKeyDown: e => {
       e.stopPropagation()
      },
      inputSize: "md",
      as: "multiline",
      maxLength: 256
     })]
    })]
   })
  })
 }

 function eD(e) {
  let {
   icon: t,
   title: a,
   tooltipCaption: o,
   blockIndex: r,
   block: u,
   updateBlock: d,
   dragHandleProps: c,
   canCreateOrEditTemplate: m,
   isDragging: g,
   hideDragHandle: p
  } = e, [f, h] = (0, n.useState)(!1), [x, b] = (0, n.useState)(null), {
   insights: v,
   activeInsightsCount: _
  } = (0, n.useMemo)(() => {
   let e = u.block_metadata?.topics || [],
    t = e.filter(e => !1 !== e.enabled).length;
   return {
    insights: e,
    activeInsightsCount: t
   }
  }, [u.block_metadata?.topics]), w = (e, t) => {
   d(r, {
    ...u,
    block_metadata: {
     ...u.block_metadata,
     [e]: t
    }
   })
  }, y = e => {
   b(e), h(!0)
  };
  return (0, l.jsxs)("div", {
   className: "rounded-lg border border-subtle p-4",
   children: [(0, l.jsxs)("div", {
    ...c,
    className: (0, eN.P)("flex justify-between items-center", m && !p && "cursor-grab"),
    children: [(0, l.jsxs)("div", {
     className: "flex gap-2",
     children: [m && !p && (0, l.jsx)("div", {
      className: "cursor-grab text-muted",
      children: (0, l.jsx)(eF.f, {
       size: 24
      })
     }), t, (0, l.jsxs)("div", {
      className: "flex flex-col gap-2",
      children: [(0, l.jsx)("span", {
       className: "text-md font-semibold",
       children: a
      }), o]
     })]
    }), (0, l.jsx)("div", {
     className: "flex items-center cursor-pointer",
     children: (0, l.jsx)(eI.f, {
      disabled: !m,
      "data-testid": `template-toggle-${a}`,
      checked: u.is_enabled,
      onCheckedChange: () => {
       d(r, {
        ...u,
        is_enabled: !u.is_enabled
       })
      },
      onPointerDown: e => e.stopPropagation()
     })
    })]
   }), (() => {
    if (!u.is_enabled) return null;
    switch (u.block_type) {
     case "custom_prompt":
      return (0, l.jsxs)("div", {
       className: "flex flex-col p-2 gap-2 ml-[52px]",
       children: [(0, l.jsx)("span", {
        className: "font-semibold text-sm",
        children: "Custom Label"
       }), (0, l.jsx)(P.f, {
        defaultValue: u.block_metadata?.name,
        placeholder: "AI Prompt",
        onChange: e => {
         e.stopPropagation(), w("name", e.target.value.trim())
        },
        onKeyDown: e => {
         e.stopPropagation()
        },
        inputSize: "md",
        className: "max-w-[290px]",
        disabled: !m,
        maxLength: 64
       }), u.block_metadata?.name && u.block_metadata.name.length > 59 && (0, l.jsxs)("span", {
        className: "text-xs text-subtle",
        children: [u.block_metadata.name.length, "/", 64, " ", "characters"]
       }), (0, l.jsx)("span", {
        className: "font-semibold text-sm",
        children: "Prompt"
       }), (0, l.jsx)(P.f, {
        value: u.block_metadata?.query,
        max: 128,
        placeholder: "Add a prompt to customize the content and format you want from the meeting.",
        onKeyDown: e => {
         e.stopPropagation()
        },
        onChange: e => {
         e.stopPropagation(), w("query", e.target.value)
        },
        inputSize: "lg",
        disabled: !m,
        as: "multiline"
       })]
      });
     case "insights":
      return (0, l.jsxs)("div", {
       className: "flex flex-col items-start ml-12 pr-1 gap-2",
       children: [0 !== _ && (0, l.jsxs)("table", {
        className: "min-w-full table-auto mt-2",
        children: [(0, l.jsx)("thead", {
         children: (0, l.jsxs)("tr", {
          children: [(0, l.jsx)("th", {
           className: "text-left py-3 px-4 text-sm font-semibold text-subtle cursor-default",
           children: "Insight"
          }), (0, l.jsx)("th", {
           className: "text-left py-3 px-4 text-sm font-semibold text-subtle cursor-default",
           children: "Definition"
          })]
         })
        }), (0, l.jsx)("tbody", {
         children: v.map(e => {
          if (!1 === e.enabled) return null;
          let t = [{
           label: "Edit",
           icon: (0, l.jsx)(eT.f, {}),
           action: () => y(e)
          }, {
           label: "Delete",
           icon: (0, l.jsx)(z.f, {}),
           action: () => {
            let t, n, l = e.workspacetopic_id ?? e.id;
            void 0 !== l && (t = v.map(e => "number" == typeof l && e.workspacetopic_id === l ? {
             ...e,
             enabled: !1
            } : "string" == typeof l && e.id === l ? null : e).filter(Boolean), n = {
             ...u,
             block_metadata: {
              ...u.block_metadata,
              topics: t
             }
            }, (0, s.z)((0, i.JQ)()), d(r, n))
           },
           className: "!text-negative"
          }];
          return (0, l.jsxs)("tr", {
           className: (0, eN.P)("rounded-md py-5", !g && "hover:bg-default-hover cursor-pointer"),
           onClick: () => {
            m && y(e)
           },
           onKeyDown: () => {
            m && y(e)
           },
           children: [(0, l.jsx)("td", {
            className: "py-3 px-4 text-md rounded-l-lg",
            children: e.topic_name
           }), (0, l.jsx)("td", {
            className: "py-3 px-4 text-subtle",
            children: e.topic_query
           }), (0, l.jsx)("td", {
            className: "py-3 rounded-r-lg",
            children: m && (0, l.jsx)("div", {
             className: "flex justify-end",
             children: (0, l.jsx)(eE.f, {
              items: t,
              iconSize: 36
             })
            })
           })]
          }, e.workspacetopic_id ?? e.id)
         })
        })]
       }), (0, l.jsx)(F.f, {
        variant: "ghost",
        className: "rounded-md",
        onClick: () => {
         b(null), h(!0)
        },
        disabled: !m || _ >= 12,
        children: (0, l.jsx)("span", {
         className: (0, eN.P)(m && _ < 12 && "text-primary"),
         children: "New Insight"
        })
       })]
      });
     default:
      return null
    }
   })(), (0, l.jsx)(eA, {
    isOpen: f,
    onOpenChange: h,
    addOrUpdateInsight: (e, t, n, l) => {
     let a = v.map(a => n && a.workspacetopic_id === n ? ((0, s.z)((0, i.To)()), {
      workspacetopic_id: n,
      topic_name: e,
      topic_query: t
     }) : l && a.id === l ? ((0, s.z)((0, i.To)()), {
      id: l,
      topic_name: e,
      topic_query: t
     }) : a);
     n || l || (a.push({
      id: crypto.randomUUID(),
      topic_name: e,
      topic_query: t
     }), (0, s.z)((0, i.Cg)())), d(r, {
      ...u,
      block_metadata: {
       ...u.block_metadata,
       topics: a
      }
     }), b(null)
    },
    editingInsight: x
   })]
  })
 }

 function ez({
  id: e,
  block: t,
  index: n,
  updateBlock: a,
  icon: i,
  title: s,
  tooltipCaption: o,
  canCreateOrEditTemplate: r
 }) {
  let {
   attributes: u,
   listeners: d,
   setNodeRef: c,
   transition: m,
   transform: g,
   isDragging: p
  } = (0, eR.s)({
   id: e
  }), f = {
   transform: ek.r.Translate.toString(g),
   transition: m
  };
  return (0, l.jsx)("div", {
   ref: c,
   style: f,
   ...u,
   className: (0, eN.P)("flex", "flex-col", "group", p && "bg-default shadow-md z-10 rounded-md"),
   children: (0, l.jsx)(eD, {
    icon: i,
    title: s,
    blockIndex: n,
    block: t,
    updateBlock: a,
    tooltipCaption: o,
    dragHandleProps: d || {},
    canCreateOrEditTemplate: r,
    isDragging: p
   })
  })
 }
 var eV = e.i(743449),
  eL = e.i(676500);
 let eO = Symbol("section-render-key"),
  eG = 0;

 function eU(e) {
  return e[eO] || (e[eO] = `section-${eG++}`), e[eO] ?? ""
 }

 function eH({
  section: e,
  index: t,
  defaultInstructions: n,
  canCreateOrEditTemplate: a,
  updateSection: i,
  deleteSection: s
 }) {
  var o, r;
  let u = (0, eV.r)("settings/template_builder"),
   {
    attributes: d,
    listeners: c,
    setNodeRef: m,
    transition: g,
    transform: p,
    isDragging: f
   } = (0, eR.s)({
    id: eU(e),
    disabled: !a
   });
  return (0, l.jsxs)("div", {
   ref: m,
   style: {
    transform: ek.r.Translate.toString(p),
    transition: g
   },
   className: (0, eN.P)("relative flex flex-col gap-4 rounded-lg border border-subtle p-4", f && "bg-default shadow-md z-10"),
   children: [a && (0, l.jsx)(M.f, {
    variant: "ghost",
    size: "sm",
    className: "absolute -left-8 top-0 cursor-grab text-palette-gray-600",
    "data-testid": "section-drag-handle",
    "aria-label": u("reorderSection"),
    ...d,
    ...c,
    children: (0, l.jsx)(eF.f, {
     size: 20
    })
   }), (0, l.jsxs)("div", {
    className: "flex flex-row gap-2 justify-between items-start",
    children: [(0, l.jsxs)("div", {
     className: "flex flex-col gap-2 flex-1",
     children: [(0, l.jsx)("span", {
      className: "font-semibold text-sm",
      children: u("sectionTitleLabel")
     }), (0, l.jsx)(P.f, {
      value: e.title,
      placeholder: u("sectionTitleLabelPlaceholder"),
      onChange: n => {
       n.stopPropagation(), i(t, {
        ...e,
        title: n.target.value
       })
      },
      onKeyDown: e => {
       e.stopPropagation()
      },
      inputSize: "md",
      className: "max-w-[290px]",
      disabled: !a,
      maxLength: 50
     })]
    }), (0, l.jsx)("div", {
     className: "flex items-center",
     children: (0, l.jsx)(M.f, {
      variant: "softNeutral",
      size: "sm",
      onClick: () => s(t),
      disabled: !a,
      "data-testid": "delete-section-button",
      children: (0, l.jsx)(z.f, {
       size: 20
      })
     })
    })]
   }), (0, l.jsxs)("div", {
    className: "flex flex-col gap-2",
    children: [(0, l.jsx)("span", {
     className: "font-semibold text-sm",
     children: u("instructionsLabel")
    }), (0, l.jsx)(P.f, {
     value: (o = e, r = n, o.instructions ? o.instructions : o.source_block_type ? r[o.source_block_type] ?? "" : ""),
     placeholder: u("instructionsLabelPlaceholder"),
     onKeyDown: e => {
      e.stopPropagation()
     },
     onChange: n => {
      var l, a;
      n.stopPropagation(), i(t, (l = e, a = n.target.value, l.source_block_type ? {
       ...l,
       instructions: a,
       source_block_type: "",
       source_block_id: void 0
      } : {
       ...l,
       instructions: a
      }))
     },
     inputSize: "lg",
     disabled: !a,
     as: "multiline"
    })]
   })]
  })
 }

 function eB({
  blocksState: e,
  canCreateOrEditTemplate: a,
  updateBlock: i
 }) {
  let s = (0, eV.r)("settings/template_builder"),
   o = function() {
    let {
     group: e
    } = (0, C.d)("canvas_template_instructions"), {
     data: n
    } = (0, t.f)((0, eL.f)({
     name: e || "CANVAS_TEMPLATE_SECTION_INSTRUCTIONS",
     type: "json"
    }));
    return n && "object" == typeof n ? n : {}
   }(),
   r = (0, ej.n)((0, ej.J)(ej.k), (0, ej.J)(ej.y, {
    coordinateGetter: eR.j
   })),
   [u, d] = (0, n.useMemo)(() => {
    let t = e.findIndex(e => "unified_canvas" === e.block_type);
    return [e[t] || eo(e), -1 === t ? e.length : t]
   }, [e]),
   c = u.block_metadata?.sections || [],
   m = (0, n.useCallback)((e, t) => {
    let n = eU(c[e]);
    t[eO] = n, i(d, {
     ...u,
     block_metadata: {
      ...u.block_metadata,
      sections: c.map((n, l) => l === e ? t : n)
     }
    })
   }, [d, u, c, i]),
   g = (0, n.useCallback)(() => {
    let e = {
     title: "",
     instructions: ""
    };
    eU(e), i(d, {
     ...u,
     block_metadata: {
      ...u.block_metadata,
      sections: [...c, e]
     }
    })
   }, [d, u, c, i]),
   p = (0, n.useCallback)(e => {
    i(d, {
     ...u,
     block_metadata: {
      ...u.block_metadata,
      sections: c.filter((t, n) => n !== e)
     }
    })
   }, [d, u, c, i]),
   f = (0, n.useCallback)(({
    active: e,
    over: t
   }) => {
    if (!t || e.id === t.id) return;
    let n = c.findIndex(t => eU(t) === e.id),
     l = c.findIndex(e => eU(e) === t.id);
    !(n < 0) && !(l < 0) && i(d, {
     ...u,
     block_metadata: {
      ...u.block_metadata,
      sections: (0, eR.e)(c, n, l)
     }
    })
   }, [d, u, c, i]);
  return (0, l.jsxs)("div", {
   className: "flex flex-col gap-4",
   children: [(0, l.jsxs)("div", {
    className: "flex flex-col gap-2",
    "data-testid": "sections-header",
    children: [(0, l.jsx)("span", {
     className: "text-xl font-semibold",
     children: s("sectionsHeaderTitle")
    }), (0, l.jsx)("span", {
     className: "text-subtle text-sm",
     children: s("sectionsHeaderDescription")
    })]
   }), (0, l.jsx)(ej.H, {
    sensors: r,
    collisionDetection: ej.P,
    onDragEnd: f,
    children: (0, l.jsx)(eR.V, {
     items: c.map(eU),
     strategy: eR.W,
     disabled: !a,
     children: c.map((e, t) => (0, l.jsx)(eH, {
      section: e,
      index: t,
      defaultInstructions: o,
      canCreateOrEditTemplate: a,
      updateSection: m,
      deleteSection: p
     }, eU(e)))
    })
   }), a && (0, l.jsx)(F.f, {
    size: "md",
    className: "text-primary self-start",
    variant: "ghost",
    onClick: g,
    disabled: c.length >= 5,
    "data-testid": "add-section-button",
    children: s("addSectionButton")
   })]
  })
 }

 function e$({
  templateName: e,
  setTemplateName: t,
  blocksState: a,
  updateBlock: i,
  setBlocksState: s,
  canCreateOrEditTemplate: o
 }) {
  let r = (0, ej.n)((0, ej.J)(ej.k)),
   u = (0, n.useRef)(null);
  (0, n.useEffect)(() => {
   0 === e.length && u.current && o && u.current.focus()
  }, [e, o]);
  let d = S(),
   m = a.findIndex(e => "insights" === e.block_type),
   g = a[m];
  return (0, l.jsxs)("div", {
   className: "px-2 flex flex-col gap-4",
   children: [(0, l.jsxs)("div", {
    className: "flex flex-col gap-1",
    children: [(0, l.jsx)("span", {
     className: "font-semibold",
     children: "Name"
    }), (0, l.jsx)("input", {
     ref: u,
     readOnly: !o,
     "aria-label": "Template Title",
     maxLength: 64,
     className: (0, eN.P)("text-3xl rounded-sm w-full truncate", "bg-default border border-transparent text-default", "hover:bg-default-hover hover:rounded-sm", "focus:bg-default focus:border-subtle focus:outline-none", "transition-colors", 0 === e.length && "text-subtle"),
     value: e,
     placeholder: "Title",
     onChange: e => t(e.target.value.replaceAll("*", " "))
    })]
   }), d ? (0, l.jsxs)(l.Fragment, {
    children: [(0, l.jsx)(eB, {
     blocksState: a,
     updateBlock: i,
     canCreateOrEditTemplate: o
    }), g && (0, l.jsx)(eD, {
     icon: (0, c.a)("insights"),
     title: (0, c.u)("insights"),
     tooltipCaption: (0, c.R)("insights"),
     blockIndex: m,
     block: g,
     updateBlock: i,
     dragHandleProps: {},
     canCreateOrEditTemplate: o,
     hideDragHandle: !0
    })]
   }) : (0, l.jsx)(ej.H, {
    sensors: r,
    collisionDetection: ej.P,
    onDragEnd: e => {
     let {
      active: t,
      over: n
     } = e;
     if (!n || t.id === n.id) return;
     let l = a.findIndex(e => e.block_type === t.id),
      i = a.findIndex(e => e.block_type === n.id);
     s((0, eR.e)(a, l, i).map((e, t) => ({
      ...e,
      block_layout_id: t + 1
     })))
    },
    children: (0, l.jsx)(eR.V, {
     items: a.map(e => e.block_type),
     strategy: eR.W,
     disabled: !o,
     children: a.map((e, t) => (0, l.jsx)(ez, {
      id: e.block_type,
      block: e,
      index: t,
      updateBlock: i,
      icon: (0, c.a)(e.block_type),
      title: (0, c.u)(e.block_type),
      tooltipCaption: (0, c.R)(e.block_type),
      canCreateOrEditTemplate: o
     }, e.block_type))
    })
   })]
  })
 }
 var eq = e.i(762062),
  eK = e.i(96932);

 function eW(e) {
  let {
   type: t,
   templateId: a,
   handlePublish: i,
   onCopy: s,
   onDelete: o,
   canDelete: u = !1,
   canCopy: d = !1,
   templateName: c,
   canCreateOrEditTemplate: m = !1
  } = e, [g, p] = (0, n.useState)(!1), f = [u ? {
   label: "Delete",
   icon: (0, l.jsx)(z.f, {}),
   action: () => p(!0),
   className: "text-negative"
  } : null, d ? {
   label: "Duplicate",
   icon: (0, l.jsx)(eK.f, {}),
   action: () => s?.()
  } : null].filter(Boolean);
  return (0, l.jsxs)(l.Fragment, {
   children: [g && (0, l.jsx)(eP.f, {
    "data-testid": "delete-template-confirm-dialog",
    className: "w-[380px]",
    title: "Delete Template?",
    onOpenChange: () => p(!1),
    Footer: (0, l.jsxs)("div", {
     className: "flex gap-2",
     children: [(0, l.jsx)(F.f, {
      variant: "outlineNeutral",
      version: "legacy",
      onClick: () => p(!1),
      children: "Cancel"
     }), (0, l.jsx)(F.f, {
      variant: "negative",
      onClick: () => {
       o?.(), p(!1)
      },
      children: "Delete"
     })]
    }),
    children: (0, l.jsx)(eM.d, {
     children: (0, l.jsxs)("span", {
      className: "text-sm text-default font-semibold",
      children: ["Are you sure you want to delete the template ", c, "?"]
     })
    })
   }), (0, l.jsxs)("div", {
    className: "flex w-full justify-between",
    children: [(0, l.jsx)(F.f, {
     asChild: !0,
     variant: "ghost",
     iconStart: (0, l.jsx)(eq.f, {}),
     children: (0, l.jsx)(eg.default, {
      href: "personal" === t ? r.f.SETTINGS_PERSONAL_TEMPLATES : r.f.TEAM_TEMPLATES,
      children: "personal" === t ? "My Templates" : "Workspace Templates"
     })
    }), (0, l.jsxs)("div", {
     className: "flex items-center gap-2 mr-2",
     children: [null !== a && (u || d) && (0, l.jsx)(eE.f, {
      items: f,
      iconSize: 28
     }), (0, l.jsx)(F.f, {
      disabled: !m,
      onClick: i,
      children: (0, l.jsx)("span", {
       children: a ? "Update" : "Publish"
      })
     })]
    })]
   })]
  })
 }
 var eJ = e.i(743651);

 function eX({
  showOverlay: e
 }) {
  return e ? (0, l.jsx)("div", {
   className: "absolute inset-0 bg-[color-mix(in_srgb,var(--color-surface-default)_66.67%,transparent)]",
   children: (0, l.jsx)("div", {
    className: "flex justify-center items-center h-[75vh] sticky top-0",
    children: (0, l.jsx)(eJ.f, {
     "data-testid": "template-saving-spinner",
     size: "lg"
    })
   })
  }) : null
 }

 function eQ(e) {
  var r;
  let {
   type: u,
   onBack: d,
   canCreateTemplate: F,
   workspaceMembers: T = []
  } = e, [E, M] = (0, b.q)(N.f), P = (0, C.f)("output_rule_rollout"), A = S(), D = (0, C.g)("rules_engine", y), [z, V] = (0, n.useState)(""), [L, O] = (0, n.useState)([]), [G, U] = (0, n.useState)([]), [H, $] = (0, n.useState)([]), [q, K] = (0, n.useState)(null), W = (0, n.useRef)(null), [J, X] = (0, n.useState)(!1), Q = (0, n.useCallback)(e => {
   W.current = e, K(e)
  }, []), [Y, Z] = (0, n.useState)(), ee = (0, o.useSearchParams)().get("id"), {
   data: et,
   isLoading: en
  } = (0, t.f)({
   queryKey: ["template", r = Number(ee) ?? 0],
   queryFn: async () => {
    let e = await f.kr({
     query: {
      template_id: r
     }
    });
    if (e.error) throw e.error;
    return e.data
   },
   enabled: !!r,
   refetchOnWindowFocus: !1
  }), el = (0, x.d)(), ea = (0, h.f)({
   mutationFn: async ({
    templateId: e
   }) => {
    let t = await f.YX({
     body: {
      template_id: e,
      template_name: z,
      blocks: A ? ed(L) : L,
      is_personal_template: "personal" === u,
      rules: G,
      base_template_type: Y,
      outputs: H
     }
    });
    if (!t.error) return t.data;
    throw t.error
   },
   onSuccess: async (e, t) => {
    let {
     templateId: n
    } = t;
    await Promise.all([el.invalidateQueries({
     queryKey: ["templates"]
    }), el.invalidateQueries({
     queryKey: ["templates-with-insights"],
     refetchType: "all"
    })]), (0, m.w)(), (0, m.a)((0, l.jsx)(g.r, {
     description: "Template updated.",
     altText: "Template updated.",
     icon: (0, l.jsx)(p.f, {
      size: 24
     }),
     descriptionContainerClassName: "max-w-[220px] px-4",
     showCloseIcon: !0
    }), {
     duration: 5 * w.d
    }), (0, s.z)((0, i.zs)({
     TemplateType: u,
     TemplateId: n,
     TemplateName: z
    })), Q({
     templateName: z,
     blocksState: L,
     rulesState: G,
     outputState: H
    }), d("updated_template")
   },
   onError: e => {
    (0, m.w)(), (0, m.a)((0, l.jsx)(g.F, {
     description: e.message
    }), {
     duration: 5 * w.d
    })
   }
  }), es = (0, h.f)({
   mutationFn: async () => {
    let e = await f.FX({
     body: {
      template_name: z,
      blocks: A ? ed(L) : L,
      is_personal_template: "personal" === u,
      rules: G,
      base_template_type: Y,
      outputs: H
     }
    });
    if (!e.error) return e.data;
    throw e.error
   },
   onSuccess: async () => {
    await Promise.all([el.invalidateQueries({
     queryKey: ["templates"]
    }), el.invalidateQueries({
     queryKey: ["templates-with-insights"],
     refetchType: "all"
    })]), (0, m.w)(), (0, m.a)((0, l.jsx)(g.r, {
     description: "Template created.",
     altText: "Template created.",
     icon: (0, l.jsx)(p.f, {
      size: 24
     }),
     descriptionContainerClassName: "max-w-[220px] px-4",
     showCloseIcon: !0
    }), {
     duration: 5e3
    }), (0, s.z)((0, i.Dt)({
     TemplateType: u,
     TemplateName: z
    })), Q({
     templateName: z,
     blocksState: L,
     rulesState: G,
     outputState: H
    }), d("publish_template")
   },
   onError: e => {
    (0, m.w)(), (0, m.a)((0, l.jsx)(g.F, {
     description: e.message
    }), {
     duration: 5 * w.d
    })
   }
  }), eo = (0, I.H)(u, () => d("cloned_template")), er = (0, I.n)(u, () => d("deleted_template")), eu = G.every(e => e.conditions.every(({
   condition_type: e,
   operation: t,
   condition_value: n
  }) => {
   if (!e || !t) return !1;
   if (["meeting_host", "meeting_participants"].includes(e)) {
    if (["is", "is_not"].includes(t)) return Array.isArray(n) && n.length > 0 && n.every(R.f);
    if (["contains", "does_not_contain"].includes(t)) return Array.isArray(n) && n.length > 0 && n.every(e => "" !== e.trim())
   }
   return "string" == typeof n && "" !== n.trim()
  })), ec = H.every(e => "share_to_email" === e.output_type ? Array.isArray(e.emails) && e.emails?.length > 0 && e.emails?.every(R.f) && void 0 !== e.permission : "share_to_channel" === e.output_type ? void 0 !== e.channel_id && void 0 !== e.permission : "add_live_coach" === e.output_type && void 0 !== e.agent_uuid);
  (0, n.useEffect)(() => {
   if (ee && !en && et?.data?.template) {
    let {
     name: e,
     blocks: t,
     rules: n,
     outputs: l
    } = et.data.template, a = e || "", i = t || [], s = n || [], o = l || [];
    V(a), O(i), U(s), $(o), Q({
     templateName: a,
     blocksState: i,
     rulesState: s,
     outputState: o
    }), Z(et.data.template.base_template_type)
   }
  }, [ee, en, et, Q]), (0, n.useEffect)(() => {
   !ee && E && (V(E.name), O(E.blocks || []), U(E.rules || []), $(E.outputs || []), Q({
    templateName: E.name,
    blocksState: E.blocks || [],
    rulesState: E.rules || [],
    outputState: E.outputs || []
   }), Z(E.base_template_type), M(null))
  }, [ee, E, M, Q]), (0, n.useEffect)(() => {
   ee || E || q || (V(""), O(k), U([]), $([]), Q({
    templateName: "",
    blocksState: k,
    rulesState: [],
    outputState: []
   }), Z("blank"))
  }, [ee, E, q, Q]), (0, n.useEffect)(() => () => {
   M(null)
  }, [M]), (0, n.useEffect)(() => {
   O(e => {
    let t = e.map(e => "insights" === e.block_type || "custom_prompt" === e.block_type ? e.block_metadata?.speech_tag_id ? e : {
     ...e,
     block_metadata: {
      ...e.block_metadata,
      speech_tag_name: z
     }
    } : e);
    return K(e => {
     if (e) {
      let n = {
       ...e,
       blocksState: t
      };
      return W.current = n, n
     }
     return null
    }), t
   })
  }, [z]);
  let em = (0, n.useCallback)(e => {
    if ("custom_prompt" === e.block_type) {
     let t = {
      ...e,
      block_metadata: {
       ...e.block_metadata
      }
     };
     return (t.block_metadata?.speech_tag_name === "Sales" || t.block_metadata?.speech_tag_name === "General") && (t.block_metadata.speech_tag_name = void 0), t
    }
    return e
   }, []),
   eg = (0, n.useCallback)(() => {
    let e = W.current;
    if (!e || !eu || !ec) return !1;
    let t = e.blocksState.map(em),
     n = L.map(em);
    return JSON.stringify(t) !== JSON.stringify(n) || JSON.stringify(e.rulesState) !== JSON.stringify(G) || JSON.stringify(e.outputState) !== JSON.stringify(H) || e.templateName !== z
   }, [eu, ec, L, G, H, z, em]);
  ! function(e, t) {
   var l, a, i, s;
   let o, r, u, d, c, [m, g] = (0, n.useState)(!0);
   (0, n.useEffect)(() => {
    if ("boolean" == typeof t) return void g(t);
    try {
     g(t())
    } catch {
     g(!0)
    }
   }, [t]), (0, j.p)(m);
   let p = (0, n.useRef)({
    linkAllowedNavigation: !1,
    browserBackAllowedNavigation: !1
   });
   (function(e, t) {
    let l = (0, n.useRef)(e);
    l.current = e;
    let [a] = (0, n.useState)(new WeakSet);
    (0, n.useEffect)(() => {
     let e = !1,
      n = n => {
       if (e || a.has(n)) return;
       let i = n.target;
       if (!i) return;
       let s = i.closest("a");
       if (!s) return;
       let o = s.getAttribute("href");
       if (!o) return;
       let r = new URL(o, window.location.origin),
        u = l.current({
         url: r,
         event: n,
         triggered: "link"
        });
       if ("boolean" == typeof u) return void(u ? t.current.linkAllowedNavigation = !0 : (n.preventDefault(), n.stopPropagation()));
       let d = new MouseEvent(n.type, n);
       n.preventDefault(), n.stopPropagation(), e = !0, u.then(n => {
        n && (t.current.linkAllowedNavigation = !0, a.add(d), i.dispatchEvent(d)), e = !1
       })
      };
     return document.body.addEventListener("click", n, !0), () => {
      document.body.removeEventListener("click", n, !0)
     }
    }, [])
   })(e, p), l = e, a = p, (o = (0, n.useRef)(l)).current = l, r = (0, n.useRef)({
    url: window.location.href,
    state: history.state
   }), u = (0, n.useRef)(!1), d = (0, n.useRef)(!1), (0, n.useEffect)(() => {
    let e = e => {
     if (u.current || d.current) {
      u.current = !1, d.current = !1;
      return
     }
     let t = o.current({
      url: new URL(window.location.href),
      event: e,
      triggered: "popstate"
     });
     if ("boolean" == typeof t) {
      if (t) {
       a.current.browserBackAllowedNavigation = !0, r.current = {
        url: window.location.href,
        state: history.state
       };
       return
      }
      u.current = !0, history.pushState(r.current.state, "", r.current.url);
      return
     }
     u.current = !0, history.pushState(r.current.state, "", r.current.url);
     let n = window.location.href,
      l = history.state;
     t.then(e => {
      e && (a.current.browserBackAllowedNavigation = !0, d.current = !0, history.pushState(l, "", n))
     })
    };
    return window.addEventListener("popstate", e), () => window.removeEventListener("popstate", e)
   }, [l]), i = t, s = p, (c = (0, n.useRef)(i)).current = i, (0, n.useEffect)(() => {
    let e = e => {
     s.current.linkAllowedNavigation || s.current.browserBackAllowedNavigation || ("boolean" == typeof c.current ? c.current : c.current()) && (e.preventDefault(), e.returnValue = "")
    };
    return window.addEventListener("beforeunload", e), () => window.removeEventListener("beforeunload", e)
   }, [])
  }(async () => !(eg() && await (0, v.f)({
   title: "Unsaved changes",
   message: "Would you like to save your changes?",
   confirmText: "Yes, save changes",
   cancelText: "Continue without saving",
   "data-testid": "unsaved-changes-confirmation-modal"
  })) || (X(!0), await ep(), !0), eg), (0, n.useEffect)(() => () => {}, []);
  let ep = async () => {
   let e = Number(ee);
   e ? await ea.mutateAsync({
    templateId: e
   }) : await es.mutateAsync()
  }, ef = Number(ee) ? et?.data?.template?.permissions?.can_edit ?? !1 : F, eh = ef && eu && ec, ex = et?.data?.template, eb = ex ? ex.permissions?.can_delete && !(0, c.H)(ex) : void 0;
  return en ? (0, l.jsx)("div", {
   className: "flex justify-center items-center py-6 px-12 min-h-screen",
   children: (0, l.jsx)(a.f, {})
  }) : (0, l.jsxs)("div", {
   className: "my-6 mx-12 flex flex-col gap-6 w-full relative",
   children: [(0, l.jsx)(eW, {
    type: u,
    canCreateOrEditTemplate: eh,
    handlePublish: () => {
     let e = Number(ee);
     e ? ea.mutate({
      templateId: e
     }) : es.mutate()
    },
    onCopy: () => {
     ee && eo.mutate({
      templateId: Number(ee),
      templateName: z
     })
    },
    onDelete: () => {
     ee && er.mutate({
      templateId: Number(ee),
      templateName: z
     })
    },
    templateId: Number(ee),
    templateName: z,
    canDelete: eb,
    canCopy: et?.data?.template?.permissions?.can_clone
   }), (0, l.jsx)(e$, {
    templateName: z,
    setTemplateName: V,
    blocksState: L,
    updateBlock: (e, t) => {
     O(n => {
      let l = [...n];
      return l[e] = t, l
     })
    },
    setBlocksState: O,
    canCreateOrEditTemplate: ef
   }), !D && (0, l.jsx)(B, {
    rules: G,
    canCreateOrEditTemplate: ef,
    onRulesChange: e => U(e),
    workspaceMembers: T
   }), !D && P && (0, l.jsx)(ei, {
    canCreateOrEditTemplate: ef,
    rules: G,
    blocks: L,
    workspaceMembers: T,
    outputRules: H,
    onOutputRulesChange: e => $(e),
    templateName: z
   }), D && et?.data?.template && (0, l.jsx)(_.f, {
    loggerName: "template-automations",
    children: (0, l.jsx)(eS, {
     template: et.data.template
    })
   }), (0, l.jsx)(eX, {
    showOverlay: J
   })]
  })
 }
 let eY = () => {
  let e = (0, o.useRouter)(),
   n = (0, c.O)(r.f.TEAM_TEMPLATES),
   {
    workspace: m
   } = (0, u.f)(),
   {
    data: g,
    isLoading: p
   } = (0, t.f)((0, d.f)("workspace")),
   f = (0, c.s)(m);
  return p ? (0, l.jsx)("div", {
   className: "flex justify-center items-center py-6 px-12 min-h-screen",
   children: (0, l.jsx)(a.f, {})
  }) : (0, l.jsx)("div", {
   className: "flex justify-center max-w-[1146px] items-center mx-auto",
   children: (0, l.jsx)(eQ, {
    canCreateTemplate: g?.data.permissions.can_create_workspace_templates ?? !1,
    type: "admin",
    workspaceMembers: f.map(e => ({
     email: e.member_email,
     avatarUrl: null
    })),
    onBack: t => {
     e.push((0, c.B)(n)), (0, s.z)((0, i.tp)({
      TemplateType: "admin",
      TemplateAction: t
     }))
    }
   })
  })
 };
 var eZ = e.i(640452),
  e0 = e.i(145664);

 function e1(e) {
  return e ? {
   user: e.user,
   userId: e.userid,
   emailVerificationRequired: e.email_verification_required ?? null,
   twoFactor: {
    type: e.two_factor_type ?? null,
    required: e.two_factor_required ?? null
   },
   zoomAppsSettings: e.zoom_apps_settings ?? null
  } : {
   user: null,
   userId: null,
   emailVerificationRequired: null,
   twoFactor: {
    type: null,
    required: null
   },
   zoomAppsSettings: null
  }
 }
 e.s(["f", 0, function() {
  let e = (0, t.f)((0, e0.f)());
  return (0, n.useMemo)(() => {
   let {
    data: t,
    refetch: n,
    ...l
   } = e;
   return {
    ...e1(t),
    ...l,
    refetch: () => n().then(({
     data: e
    }) => e1(e))
   }
  }, [e])
 }], 939132);
 var e2 = e.i(618367);

 function e4({
  showWeekday: e = !0
 } = {}) {
  let t = (0, eV.B)();
  return n => t.dateTime(n, {
   month: "short",
   day: "numeric",
   year: "numeric",
   weekday: e ? "short" : void 0,
   timeZone: e2.f || void 0
  })
 }
 e.s(["f", 0, e4], 264548), e.s(["f", 0, function() {
  let e = (0, eV.B)(),
   t = (0, eV.r)("common.datetime"),
   n = e4();
  return (l, a) => {
   let i = a ?? new Date,
    s = l.getTime() - i.getTime();
   if (0 <= s && s < w.I) return t("shortly");
   if (-1 * w.I < s && s < 0) return t("justNow");
   if (8 * w.A <= s) return n(l);
   let o = new Date(i);
   return (o.setDate(o.getDate() + 1), l.toDateString() === o.toDateString()) ? t("tomorrow") : e.relativeTime(l, {
    now: i,
    style: "long"
   })
  }
 }], 54980), e.i(713591);
 let e3 = `
  position: absolute;
  visibility: hidden;
  clip: rect(0, 0, 0, 0);
`;

 function e6(e) {
  e.preventDefault(), e.stopPropagation()
 }

 function e5(e, t) {
  let [n, l] = e.split("/");
  return t.some(e => {
   let [t, a] = e.split("/");
   return ("*" === t || n === t) && ("*" === a || l === a)
  })
 }
 e.s(["f", 0, function({
  multiple: e,
  accepts: t,
  onSelect: l,
  openSystemFilePickerOnLoad: a
 }) {
  let i = t => {
    0 !== t.length && (e ? l(t) : l([t[0]]))
   },
   s = function({
    multiple: e,
    accepts: t,
    onChange: l
   }) {
    let [a, i] = (0, n.useState)(null);
    return (0, n.useEffect)(() => {
     let e = document.createElement("input");
     return e.type = "file", e.setAttribute("style", e3), document.body.appendChild(e), i(e), () => {
      e.remove()
     }
    }, []), (0, n.useEffect)(() => {
     if (a) return a.accept = t.join(","), a.multiple = e, a.addEventListener("change", l), () => {
      a.removeEventListener("change", l)
     }
    }, [a, e, t, l]), a
   }({
    multiple: e,
    accepts: t,
    onChange: e => {
     e.target.files && i(Array.from(e.target.files).filter(e => e5(e.type, t)))
    }
   });
  (0, n.useEffect)(() => {
   a && s && s.click()
  }, [s]);
  let [o, r] = (0, n.useState)(!1), u = e => {
   e6(e), r(!0)
  };
  return {
   isFileDragOver: o,
   openSystemFilePicker: () => {
    s && (s.value = "", s.click())
   },
   dropTargetProps: {
    tabIndex: -1,
    onPaste: e => {
     i(Array.from((e.clipboardData || e.clipboardData).items).filter(e => e5(e.type, t)).map(e => e.getAsFile()).filter(e => null !== e))
    },
    onDrop: e => {
     e6(e), r(!1), i(Array.from(e.dataTransfer.files).filter(e => e5(e.type, t)))
    },
    onDragEnter: u,
    onDragOver: u,
    onDragLeave: e => {
     e6(e), r(!1)
    }
   }
  }
 }], 150905), e.i(5261), e.i(868217);
 var e9 = e.i(509131);
 e.s(["f", 0, function(e) {
  let {
   translationKey: t = "shared/workspace.autoshare",
   workspace: l,
   autoshareOptions: a,
   boldDomains: i = !1
  } = e, s = (0, eV.r)(t), o = (0, eV.B)(), r = (0, n.useMemo)(() => (l?.domains ?? []).filter(e => e.is_verified), [l?.domains]), u = (0, n.useMemo)(() => r?.length ? o.list(r.map(e => `@${e.domain}`), {
   type: "disjunction"
  }) : "", [r, o]);
  return {
   formattedAutoshareOptions: (0, n.useMemo)(() => a.map(e => {
    let t = s(`options.${e}.label`, {
     numDomains: r?.length ?? 0,
     domainOrList: u
    });
    return {
     value: e,
     label: i ? (0, e9.f)(t, u) : t,
     description: s.has(`options.${e}.description`) ? s(`options.${e}.description`, {
      numDomains: r?.length ?? 0,
      domainOrList: u
     }) : void 0
    }
   }), [r, a, u, i, s])
  }
 }], 351726)
}, 750268, 413576, e => {
 "use strict";
 var t = e.i(888009),
  n = e.i(273289),
  l = e.i(341331),
  a = e.i(181564),
  i = e.i(160607),
  s = e.i(197132),
  o = e.i(557525),
  r = e.i(45994),
  u = e.i(555767),
  d = e.i(335387),
  c = e.i(197384),
  m = e.i(51524),
  g = e.i(186209),
  p = e.i(156679),
  f = e.i(863382),
  h = e.i(357683),
  x = e.i(84016),
  b = e.i(824504),
  v = e.i(702790),
  _ = e.i(743449),
  w = e.i(146524);
 e.i(649479);
 var y = e.i(192698),
  C = e.i(624427);
 e.i(852780);
 var S = e.i(54980),
  j = e.i(939132),
  R = e.i(803434),
  N = e.i(607144),
  k = e.i(215435),
  I = e.i(408491),
  F = e.i(899824);
 let T = (0, I.K)("manage-team.team-profile"),
  E = T.createCounter("member_added"),
  M = T.createCounter("member_removed"),
  P = T.createCounter("member_deactivated"),
  A = T.createCounter("member_reactivated"),
  D = T.createCounter("member_deleted"),
  z = T.createCounter("invitation_cancelled"),
  V = T.createCounter("trial_cancelled");

 function L(e) {
  (0, F.z)((0, k.VY)({
   Screen: k.Uc.createTeam,
   UIElementID: k.vw.trialUsageLink,
   UIInteractionType: k.iJ.primaryActivate,
   Text: e
  }))
 }

 function O(e, t, n) {
  return n && e.toLowerCase() === n.toLowerCase() ? -2 : t ? -1 : 0
 }

 function G(e) {
  return e.deactivated_at ? 2 : e.is_pending || e.member_status === B.INVITED ? 1 : 0
 }

 function U({
  row: e,
  isCurrentUserAdmin: n,
  isCurrentUserOwner: a,
  memberActions: i,
  t: s
 }) {
  var r, u;
  let d = (r = e.isOwner, u = e.isAdmin, s(r ? "table.roles.owner" : u ? "table.roles.admin" : "table.roles.member"));
  return e.isOwner || e.isPending || e.isDeactivated || !n || null === e.memberId ? (0, t.jsx)("span", {
   className: "font-semibold text-sm ml-2",
   children: d
  }) : (0, t.jsxs)(o.G, {
   children: [(0, t.jsx)(o.X, {
    asChild: !0,
    children: (0, t.jsxs)(l.f, {
     variant: "outlineNeutral",
     version: "legacy",
     size: "md",
     className: "flex items-center gap-1 -ml-2",
     children: [d, (0, t.jsx)(g.f, {
      size: 16
     })]
    })
   }), (0, t.jsx)(o.t, {
    children: (0, t.jsx)(o.L, {
     align: "start",
     children: e.isAdmin ? (0, t.jsxs)(t.Fragment, {
      children: [a && (0, t.jsx)(o.r, {
       onClick: () => {
        null !== e.memberId && i.promoteToOwner(e.memberId)
       },
       children: s("table.roleActions.promoteToOwner")
      }), (0, t.jsx)(o.r, {
       onClick: () => {
        null !== e.memberId && i.demoteToMember(e.memberId)
       },
       children: s("table.roleActions.demoteToMember")
      })]
     }) : (0, t.jsx)(o.r, {
      onClick: () => {
       null !== e.memberId && i.promoteToAdmin(e.memberId)
      },
      children: s("table.roleActions.promoteToAdmin")
     })
    })
   })]
  })
 }
 e.s(["k", 0, function({
  planType: e,
  billingCycle: t,
  isNewUser: n,
  memberId: l
 }) {
  E.add(1), (0, F.z)((0, k.rE)({
   Screen: k.Uc.manageWorkspace,
   PlanType: e,
   BillingCycle: t,
   IsNewUser: n,
   MemberId: l,
   RequestApproved: !0
  }))
 }, "x", 0, function() {}, "d", 0, function(e) {
  A.add(e)
 }, "z", 0, function(e) {}, "e", 0, function() {}, "t", 0, function(e) {
  D.add(e)
 }, "f", 0, function(e) {}, "g", 0, function() {}, "u", 0, function(e) {}, "N", 0, function(e) {}, "$", 0, function() {}, "j", 0, function(e, t) {
  "remove" === t ? M.add(e) : P.add(e)
 }, "q", 0, function(e) {}, "n", 0, function() {}, "v", 0, function(e) {}, "o", 0, function(e) {}, "D", 0, function() {
  (0, F.z)((0, k.pC)({
   Screen: k.Uc.createTeam,
   PromptType: k.hr.cancelInvitationTeamDialog
  }))
 }, "h", 0, function() {
  (0, F.z)((0, k.VY)({
   Screen: k.Uc.createTeam,
   UIElementID: k.vw.cancelInvitationTeam,
   UIInteractionType: k.iJ.primaryActivate
  }))
 }, "P", 0, function() {
  z.add(1), (0, F.z)((0, k.Y3)({
   Screen: k.Uc.createTeam,
   PromptType: k.hr.cancelInvitationTeamDialog
  }))
 }, "J", 0, function() {
  (0, F.z)((0, k.Fz)({
   Screen: k.Uc.createTeam,
   PromptType: k.hr.cancelInvitationTeamDialog
  }))
 }, "y", 0, function() {
  (0, F.z)((0, k.VY)({
   Screen: k.Uc.createTeam,
   UIElementID: k.vw.cancelTrial,
   UIInteractionType: k.iJ.primaryActivate
  }))
 }, "E", 0, function() {
  V.add(1), (0, F.z)((0, k.VY)({
   Screen: k.Uc.createTeam,
   UIElementID: k.vw.cancelTrialConfirmation,
   UIInteractionType: k.iJ.primaryActivate
  }))
 }, "l", 0, function(e) {}, "w", 0, function() {}, "Q", 0, function() {
  D.add(1)
 }, "s", 0, function() {}, "I", 0, function(e) {}, "G", 0, function() {}, "R", 0, function() {}, "i", 0, function() {}, "m", 0, function() {
  (0, F.z)((0, k.pC)({
   PromptType: k.hr.leaveWorkspace,
   Screen: k.Uc.createTeam
  }))
 }, "V", 0, function() {
  (0, F.z)((0, k.Y3)({
   PromptType: k.hr.leaveWorkspace,
   Screen: k.Uc.createTeam
  }))
 }, "p", 0, function() {
  (0, F.z)((0, k.Fz)({
   PromptType: k.hr.leaveWorkspace,
   Screen: k.Uc.createTeam
  }))
 }, "a", 0, function(e, t) {}, "K", 0, function(e) {}, "r", 0, function(e) {}, "L", 0, function() {}, "A", 0, function() {
  A.add(1)
 }, "B", 0, function() {}, "X", 0, function() {
  (0, F.z)((0, k.VY)({
   Screen: k.Uc.createTeam,
   UIElementID: k.vw.resendInvitationTeam,
   UIInteractionType: k.iJ.primaryActivate
  }))
 }, "_", 0, function() {}, "C", 0, function(e) {
  "remove" === e ? M.add(1) : P.add(1)
 }, "S", 0, function() {}, "U", 0, L, "F", 0, function() {}, "H", 0, function() {}, "M", 0, function() {}, "O", 0, function() {
  (0, F.z)((0, k.VY)({
   UIElementID: k.vw.WorkspaceSettingsUpgrade,
   UIInteractionType: k.iJ.primaryActivate
  }))
 }], 413576);
 let H = 180 * y.A,
  B = {
   DEACTIVATED: "deactivated",
   DELETED: "deleted",
   INVITED: "invited pending acceptance",
   JOINED: "joined team",
   REJECTED: "rejected",
   REQUESTED: "requested to join"
  };

 function $({
  memberStatus: e,
  licenseStatus: n,
  isOwner: l,
  isSelfJoin: a,
  creatorEmail: i,
  joinSource: s,
  isDeactivated: o,
  isHidden: r,
  isTrialExtended: u,
  isDirectorySynced: d,
  showInviteBlockers: m,
  inviteBlocker: g,
  t: p
 }) {
  let f, h = (f = p(o || e === B.DEACTIVATED ? "table.statuses.deactivated" : e === B.REQUESTED ? "table.statuses.requested" : e === B.INVITED ? "table.statuses.invited" : "trial" === n ? "table.statuses.trial" : "table.statuses.joined"), r ? p("table.statuses.hidden", {
    status: f
   }) : f),
   b = l ? p("table.statusDetails.createdWorkspace") : "invite_link" === s ? p("table.statusDetails.viaInviteLink") : d && e === B.JOINED || a ? p("table.statusDetails.viaWorkspaceDiscovery") : i ? p("table.statusDetails.invitedBy", {
    email: i
   }) : null,
   v = g ? function({
    role: e,
    owner_email: t
   }, n) {
    switch (e) {
     case "OWNER":
      return n("table.statusDetails.inviteBlocker.owner");
     case "ADMIN":
      return t ? n("table.statusDetails.inviteBlocker.admin", {
       ownerEmail: t
      }) : n("table.statusDetails.inviteBlocker.adminUnknownOwner");
     case "MEMBER":
      return t ? n("table.statusDetails.inviteBlocker.member", {
       ownerEmail: t
      }) : n("table.statusDetails.inviteBlocker.memberUnknownOwner");
     default:
      return null
    }
   }(g, p) : null;
  return (0, t.jsxs)("div", {
   className: "flex items-center gap-1",
   children: [m && b ? (0, t.jsx)(c.f, {
    caption: b,
    delayDuration: 0,
    children: (0, t.jsx)("button", {
     type: "button",
     className: "cursor-default text-left",
     children: h
    })
   }) : (0, t.jsx)("span", {
    children: h
   }), !m && b && (0, t.jsx)(c.f, {
    caption: b,
    delayDuration: 0,
    children: (0, t.jsx)("button", {
     type: "button",
     className: "text-subtle hover:text-default",
     children: (0, t.jsx)(x.f, {
      size: 16
     })
    })
   }), m && v && (0, t.jsx)(c.f, {
    caption: v,
    delayDuration: 0,
    children: (0, t.jsx)("button", {
     type: "button",
     className: "text-subtle hover:text-default",
     "aria-label": v,
     "data-testid": "pending-invite-blocker-info",
     children: (0, t.jsx)(x.f, {
      size: 16
     })
    })
   }), u && (0, t.jsx)("span", {
    className: "rounded bg-surface-tertiary px-1.5 py-0.5 text-xs text-subtle",
    children: p("table.statuses.extended")
   })]
  })
 }

 function q({
  items: e,
  ariaLabel: n
 }) {
  let l = e.filter(e => !1 !== e.show);
  return 0 === l.length ? null : (0, t.jsxs)(o.G, {
   children: [(0, t.jsx)(o.X, {
    asChild: !0,
    children: (0, t.jsx)(r.f, {
     variant: "ghost",
     size: "md",
     "aria-label": n,
     children: (0, t.jsx)(p.f, {
      size: 32
     })
    })
   }), (0, t.jsx)(o.t, {
    children: (0, t.jsx)(o.L, {
     align: "end",
     children: l.map(e => (0, t.jsx)(o.r, {
      onClick: e.onClick,
      className: "negative" === e.variant ? "text-negative" : "",
      children: e.label
     }, e.label))
    })
   })]
  })
 }

 function K({
  row: e,
  memberActions: n,
  canHideMembers: a,
  isCurrentUserAdmin: i,
  isCurrentUserOwner: s,
  currentUserEmail: o,
  isBasicWorkspace: r,
  t: u
 }) {
  let d = e.memberStatus === B.REQUESTED,
   c = e.memberStatus === B.INVITED || e.isPending,
   m = e.isDeactivated || e.memberStatus === B.DEACTIVATED,
   g = "trial" === e.licenseStatus,
   p = a && !e.isHidden && !m,
   f = a && e.isHidden && !m,
   h = null !== o && e.memberEmail.toLowerCase() === o,
   x = !i && !s,
   b = {
    relationshipId: e.relationshipId,
    userId: e.memberId ?? 0,
    name: e.name,
    email: e.email
   };
  if (h && x && r) return (0, t.jsx)("div", {
   className: "pl-[69px]",
   children: (0, t.jsx)(q, {
    ariaLabel: u("table.moreOptions"),
    items: [{
     label: u("actions.leaveWorkspace"),
     onClick: () => n.leaveWorkspace(),
     variant: "negative"
    }]
   })
  });
  if (x) return null;
  if (d) return (0, t.jsxs)("div", {
   className: "flex items-center gap-2",
   children: [(0, t.jsx)(l.f, {
    size: "sm",
    variant: "outlinePrimary",
    version: "legacy",
    onClick: () => n.approveRequest(e.memberId ?? 0),
    children: u("actions.approve")
   }), (0, t.jsx)(l.f, {
    size: "sm",
    variant: "outlineNeutral",
    version: "legacy",
    onClick: () => n.declineRequest(e.memberId ?? 0),
    children: u("actions.decline")
   })]
  });
  let v = u("table.moreOptions");
  return c ? (0, t.jsxs)("div", {
   className: "flex items-center gap-2",
   children: [(0, t.jsx)(l.f, {
    size: "sm",
    variant: "primary",
    onClick: () => n.resendInvitation(e.memberEmail),
    children: u("actions.resend")
   }), (0, t.jsx)(q, {
    ariaLabel: v,
    items: [{
     label: u("actions.cancelInvitation"),
     onClick: () => n.cancelInvitation(b),
     variant: "negative"
    }]
   })]
  }) : m ? (0, t.jsx)("div", {
   className: "pl-[69px]",
   children: (0, t.jsx)(q, {
    ariaLabel: v,
    items: [{
     label: u("actions.reactivateMember"),
     onClick: () => n.reactivate(b)
    }, {
     label: u("actions.deleteMember"),
     onClick: () => n.deleteMember(b),
     variant: "negative"
    }]
   })
  }) : e.isOwner || e.isAdmin ? (0, t.jsx)("div", {
   className: "pl-[69px]",
   children: (0, t.jsx)(q, {
    ariaLabel: v,
    items: [{
     label: u("actions.hideMember"),
     onClick: () => n.hide(b),
     show: p
    }, {
     label: u("actions.unhideMember"),
     onClick: () => n.unhide(b),
     show: f
    }]
   })
  }) : g ? (0, t.jsx)("div", {
   className: "pl-[69px]",
   children: (0, t.jsx)(q, {
    ariaLabel: v,
    items: [{
     label: u("actions.cancelTrial"),
     onClick: () => n.cancelTrial(b),
     variant: "negative"
    }]
   })
  }) : (0, t.jsx)("div", {
   className: "pl-[69px]",
   children: (0, t.jsx)(q, {
    ariaLabel: v,
    items: [{
     label: u("actions.hideMember"),
     onClick: () => n.hide(b),
     show: p
    }, {
     label: u("actions.unhideMember"),
     onClick: () => n.unhide(b),
     show: f
    }, {
     label: u("actions.revokeAccessToWorkspace"),
     onClick: () => n.revokeAccess(b),
     variant: "negative"
    }]
   })
  })
 }
 let W = (0, w.memo)(function({
  name: e,
  email: l,
  avatarUrl: a,
  isCurrentUser: i,
  currentUserSuffix: s,
  isDirectorySynced: o,
  t: r
 }) {
  return (0, t.jsxs)("div", {
   className: "flex items-center gap-3",
   children: [(0, t.jsx)(n.E, {
    name: e,
    imageUrl: a,
    size: "sm",
    hideTooltip: !0
   }), (0, t.jsxs)("div", {
    className: "flex flex-col gap-0.5",
    children: [(0, t.jsxs)("div", {
     className: "flex items-center gap-2",
     children: [(0, t.jsxs)("span", {
      className: "font-semibold text-default",
      children: [e, i && ` ${s}`]
     }), o && (0, t.jsx)(c.f, {
      caption: r("table.nameColumn.syncedWithDirectory"),
      delayDuration: 0,
      children: (0, t.jsx)("button", {
       type: "button",
       className: "text-subtle hover:text-default",
       children: (0, t.jsx)(f.f, {
        size: 20
       })
      })
     })]
    }), (0, t.jsx)("span", {
     className: "text-subtle text-sm",
     children: l
    })]
   })]
  })
 });

 function J({
  enabled: e,
  memberId: n,
  onToggle: l,
  isInvited: a,
  t: i
 }) {
  return a ? null : (0, t.jsxs)("div", {
   className: "flex items-center gap-2",
   children: [(0, t.jsx)(d.f, {
    checked: e,
    onCheckedChange: e => {
     null !== n && l?.(n, e)
    }
   }), (0, t.jsx)("span", {
    className: "text-subtle",
    children: i(e ? "table.notetakerToggle.on" : "table.notetakerToggle.off")
   })]
  })
 }

 function X({
  groupNames: e,
  groupIds: n,
  workspaceMemberId: l,
  memberName: a,
  memberEmail: i,
  onEditGroups: s,
  canEditGroups: o,
  t: r
 }) {
  let u, d = "";
  if (0 === e.length) u = r("table.groupsColumn.defaultGroupName");
  else {
   let [t, ...n] = e;
   u = t, d = r("table.groupsColumn.andMore", {
    count: n.length
   })
  }
  let m = e.length > 0 ? e.join(", ") : u;
  return o ? (0, t.jsx)(c.f, {
   caption: m,
   side: "top",
   children: (0, t.jsxs)("button", {
    type: "button",
    className: "flex max-w-[200px] items-center text-left text-subtle underline hover:text-default",
    onClick: () => {
     s({
      id: l,
      name: a,
      email: i,
      groupIds: n
     })
    },
    "data-testid": `team-members-groups-cell-${l}`,
    children: [(0, t.jsx)("span", {
     className: "min-w-0 truncate",
     children: u
    }), d && (0, t.jsx)("span", {
     className: "flex-none",
     children: d
    })]
   })
  }) : (0, t.jsx)(c.f, {
   caption: m,
   side: "top",
   children: (0, t.jsxs)("span", {
    className: "flex max-w-[200px] items-center text-subtle",
    "data-testid": `team-members-groups-cell-${l}`,
    children: [(0, t.jsx)("span", {
     className: "min-w-0 truncate",
     children: u
    }), d && (0, t.jsx)("span", {
     className: "flex-none",
     children: d
    })]
   })
  })
 }

 function Q({
  title: e,
  filterLabel: n,
  allGroupNames: l,
  selectedGroupNames: a,
  onChange: i
 }) {
  return (0, t.jsxs)("div", {
   className: "flex items-center gap-1 pl-2",
   children: [(0, t.jsx)("span", {
    children: e
   }), (0, t.jsxs)(o.G, {
    children: [(0, t.jsx)(o.X, {
     asChild: !0,
     children: (0, t.jsxs)("button", {
      type: "button",
      className: "text-subtle hover:text-default",
      "data-testid": "team-members-groups-filter-trigger",
      children: [(0, t.jsx)("span", {
       className: "sr-only",
       children: n
      }), (0, t.jsx)(h.f, {
       size: 16
      })]
     })
    }), (0, t.jsx)(o.t, {
     children: (0, t.jsx)(o.L, {
      align: "start",
      children: (0, t.jsxs)(u.D, {
       children: [(0, t.jsx)(o.B, {
        children: n
       }), l.map(e => (0, t.jsx)(o.Q, {
        "data-testid": `team-members-groups-filter-item-${e}`,
        onSelect: Y,
        checked: a.has(e),
        appendStart: (0, t.jsx)(o.Y, {
         children: (0, t.jsx)(m.f, {})
        }),
        onCheckedChange: t => {
         let n;
         return n = new Set(a), void(t ? n.add(e) : n.delete(e), i(n))
        },
        children: e
       }, e))]
      })
     })
    })]
   })]
  })
 }

 function Y(e) {
  e.stopPropagation(), e.preventDefault()
 }
 let Z = (0, i.I)();

 function ee({
  lastActivityTimeTs: e,
  memberEmail: n,
  canAccessAnalytics: l
 }) {
  let a = (0, S.f)();
  if (!e) return (0, t.jsx)("span", {
   className: "text-subtle",
   children: "-"
  });
  let i = new Date(e * y.d);
  if (Number.isNaN(i.getTime()) || new Date().getTime() - i.getTime() >= H) return (0, t.jsx)("span", {
   className: "text-subtle",
   children: "-"
  });
  let s = a(i);
  return l ? (0, t.jsx)(v.default, {
   href: `${C.f.TEAM_USAGE_REPORT}?member_email=${encodeURIComponent(n)}`,
   className: "text-primary hover:underline",
   onClick: () => L(s),
   children: s
  }) : (0, t.jsx)("span", {
   className: "text-subtle",
   children: s
  })
 }

 function et({
  relationshipId: e
 }) {
  let [n, l] = (0, b.q)(N.f);
  return (0, t.jsx)(a.r, {
   checked: n.has(e),
   onCheckedChange: t => l(n => {
    let l = new Set(n);
    return t ? l.add(e) : l.delete(e), l
   })
  })
 }
 e.s(["L", 0, B, "G", 0, function({
  members: e,
  ownerEmail: n,
  isCurrentUserAdmin: l,
  isCurrentUserOwner: a,
  onNotetakerToggleAction: i,
  memberActions: o,
  enableBulkManagement: r = !1,
  selectedIds: u = new Set,
  onSelectionChangeAction: d,
  canHideMembers: m = !1,
  viewMode: g = "members",
  allowAdminVaControl: p = !1,
  isBasicWorkspace: f = !1,
  canAccessAnalytics: h = !1,
  showGroupsColumn: b = !1,
  groups: v = [],
  pendingInviteBlockers: C
 }) {
  let S = (0, _.r)("manage-team/team-profile"),
   {
    user: N
   } = (0, j.f)(),
   k = N?.email?.toLowerCase() ?? null,
   I = "requested" === g,
   F = "trials" === g,
   T = "members" === g,
   [E, M] = (0, w.useState)(new Set),
   [P, A] = (0, w.useState)(null),
   D = (0, w.useMemo)(() => {
    let e = new Map;
    for (let t of v)
     for (let n of t.members ?? []) {
      let l = e.get(n.workspace_member_id) ?? [];
      l.push(t.name), e.set(n.workspace_member_id, l)
     }
    return e
   }, [v]),
   z = (0, w.useMemo)(() => {
    let e = new Map;
    for (let t of v)
     for (let n of t.members ?? []) {
      let l = e.get(n.workspace_member_id) ?? [];
      l.push(t.id), e.set(n.workspace_member_id, l)
     }
    return e
   }, [v]),
   V = S("table.groupsColumn.defaultGroupName"),
   L = (0, w.useMemo)(() => [V, ...v.map(e => e.name)], [v, V]),
   H = (0, w.useMemo)(() => e.sort((e, t) => {
    let l = O(e.member_email, !!e.is_admin, n) - O(t.member_email, !!t.is_admin, n);
    return 0 !== l ? l : G(e) - G(t)
   }).map(e => {
    var t, l;
    let a, i, s, o, r, u, d, c = (t = e, l = n, a = t.last_activity_time_ts, i = !!t.is_trial_extended, s = !!(l && t.member_email.toLowerCase() === l.toLowerCase()), o = t.creator && "object" == typeof t.creator && "id" in t.creator && "email" in t.creator ? t.creator : null, r = !!(t.member_id && o && t.member_id === o.id), u = !!t.is_directory_synced, d = t.join_source ?? null, {
     name: t.member.name || "",
     avatarUrl: t.member.avatar_url ?? null,
     email: t.member.email || t.member_email || "",
     memberEmail: t.member_email,
     memberId: t.member_id,
     relationshipId: t.id,
     workspaceId: t.workspace_id,
     isAdmin: !!t.is_admin,
     isOwner: s,
     isPending: !!t.is_pending,
     isDeactivated: !!t.deactivated_at,
     isHidden: !!t.is_hidden,
     notetaker: t.allow_virtual_assistant ?? !1,
     memberStatus: t.member_status,
     licenseStatus: t.license_status ?? null,
     isSelfJoin: r,
     creatorEmail: o?.email ?? null,
     joinSource: d,
     lastActivityTimeTs: a ?? null,
     isTrialExtended: i,
     trueUpDate: t.true_up_date ?? null,
     isDirectorySynced: u
    });
    return {
     ...c,
     inviteBlocker: C?.get(c.relationshipId) ?? null,
     roleOrderIndex: O(c.memberEmail, c.isAdmin, n)
    }
   }).filter(e => {
    if (0 === E.size) return !0;
    let t = D.get(e.relationshipId) ?? [];
    return 0 === t.length ? E.has(V) : t.some(e => E.has(e))
   }), [e, n, E, D, V, C]),
   q = H.length > 0 && H.every(e => u.has(e.relationshipId)),
   Y = H.some(e => u.has(e.relationshipId)) && !q,
   en = void 0 !== C,
   el = (0, w.useMemo)(() => [...r && T ? [Z.display({
    id: "select",
    cell: e => (0, t.jsx)(et, {
     relationshipId: e.row.original.relationshipId
    }),
    enableSorting: !1
   })] : [], Z.accessor("name", {
    header: S("table.columns.name"),
    cell: e => (0, t.jsx)(W, {
     name: e.getValue() || S("table.unknownName"),
     email: e.row.original.email,
     avatarUrl: e.row.original.avatarUrl,
     isCurrentUser: null !== k && e.row.original.memberEmail.toLowerCase() === k,
     currentUserSuffix: S("table.currentUserSuffix"),
     isDirectorySynced: e.row.original.isDirectorySynced,
     t: S
    })
   }), ...T ? [Z.accessor("roleOrderIndex", {
    id: "role",
    header: S("table.columns.role"),
    cell: e => (0, t.jsx)(U, {
     row: e.row.original,
     isCurrentUserAdmin: l,
     isCurrentUserOwner: a,
     memberActions: o,
     t: S
    }),
    sortingFn: "basic"
   })] : [], ...T && b ? [Z.display({
    id: "groups",
    header: () => (0, t.jsx)(Q, {
     title: S("table.columns.groups"),
     filterLabel: S("table.groupsColumn.filterLabel"),
     allGroupNames: L,
     selectedGroupNames: E,
     onChange: M
    }),
    cell: e => {
     let n = e.row.original,
      i = n.relationshipId,
      s = D.get(i) ?? [],
      o = z.get(i) ?? [];
     return (0, t.jsx)(X, {
      groupNames: s,
      groupIds: o,
      workspaceMemberId: i,
      memberName: n.name,
      memberEmail: n.email,
      onEditGroups: A,
      canEditGroups: l || a,
      t: S
     })
    },
    enableSorting: !1
   })] : [], ...(T || F) && p && (l || a) ? [Z.accessor("notetaker", {
    header: S("table.columns.notetaker"),
    cell: e => {
     let n = e.row.original,
      l = n.memberStatus === B.INVITED || n.isPending;
     return (0, t.jsx)(J, {
      enabled: e.getValue(),
      memberId: n.memberId,
      onToggle: i,
      isInvited: l,
      t: S
     })
    },
    sortingFn: "basic"
   })] : [], ...l || a ? [Z.accessor("memberStatus", {
    id: "status",
    header: S("table.columns.status"),
    cell: e => (0, t.jsx)($, {
     memberStatus: e.getValue(),
     licenseStatus: e.row.original.licenseStatus,
     isOwner: e.row.original.isOwner,
     isSelfJoin: e.row.original.isSelfJoin,
     creatorEmail: e.row.original.creatorEmail,
     joinSource: e.row.original.joinSource,
     isDeactivated: e.row.original.isDeactivated,
     isHidden: e.row.original.isHidden,
     isTrialExtended: e.row.original.isTrialExtended,
     isDirectorySynced: e.row.original.isDirectorySynced,
     showInviteBlockers: en,
     inviteBlocker: e.row.original.inviteBlocker,
     t: S
    }),
    sortingFn: (e, t) => {
     let n = e => e.original.isDeactivated ? 2 : e.original.isPending || e.original.memberStatus === B.INVITED ? 1 : 0;
     return n(e) - n(t)
    }
   })] : [], ...I ? [Z.accessor("creatorEmail", {
    id: "invitedBy",
    header: S("table.columns.invitedBy"),
    cell: e => {
     let n = e.row.original;
     if ("invite_link" === n.joinSource) return (0, t.jsx)("span", {
      className: "text-subtle",
      children: S("table.statusDetails.viaInviteLink")
     });
     if (n.isSelfJoin) return (0, t.jsx)("span", {
      className: "text-subtle",
      children: S("table.statusDetails.viaWorkspaceDiscovery")
     });
     let l = e.getValue();
     return l ? (0, t.jsx)("span", {
      className: "text-subtle",
      children: l
     }) : (0, t.jsx)("span", {
      className: "text-subtle",
      children: "-"
     })
    },
    enableSorting: !1
   })] : [], ...(l || a) && (T || F) ? [Z.accessor("lastActivityTimeTs", {
    header: () => (0, t.jsxs)("div", {
     className: "flex items-center gap-1",
     children: [(0, t.jsx)("span", {
      children: S("table.columns.activeWithin")
     }), (0, t.jsx)(c.f, {
      caption: S("table.activeWithinTooltip"),
      delayDuration: 0,
      children: (0, t.jsx)("button", {
       type: "button",
       className: "text-subtle hover:text-default",
       children: (0, t.jsx)(x.f, {
        size: 16
       })
      })
     })]
    }),
    cell: e => (0, t.jsx)(ee, {
     lastActivityTimeTs: e.getValue(),
     memberEmail: e.row.original.memberEmail,
     canAccessAnalytics: h
    }),
    sortingFn: (e, t) => {
     let n = e.original.lastActivityTimeTs,
      l = t.original.lastActivityTimeTs;
     return n || l ? n ? l ? l - n : -1 : 1 : 0
    }
   })] : [], ...(l || a) && F ? [Z.accessor("trueUpDate", {
    id: "billingStarts",
    header: S("table.columns.billingStarts"),
    cell: e => {
     let n = e.getValue();
     if (!n) return (0, t.jsx)("span", {
      className: "text-subtle",
      children: "-"
     });
     let l = new Date(n);
     if (Number.isNaN(l.getTime())) return (0, t.jsx)("span", {
      className: "text-subtle",
      children: "-"
     });
     let a = Date.now(),
      i = l.getTime() - a,
      s = 10 * y.A;
     return (0, t.jsxs)("div", {
      className: "flex items-center gap-1.5",
      children: [i > 0 && i < s && (0, t.jsx)("span", {
       className: "h-2 w-2 rounded-full bg-negative"
      }), (0, t.jsx)("span", {
       className: "text-subtle",
       children: l.toLocaleDateString("en", {
        year: "numeric",
        month: "short",
        day: "numeric"
       })
      })]
     })
    },
    enableSorting: !1
   })] : [], Z.display({
    id: "actions",
    header: "",
    cell: e => (0, t.jsx)(K, {
     row: e.row.original,
     memberActions: o,
     canHideMembers: m,
     isCurrentUserAdmin: l,
     isCurrentUserOwner: a,
     currentUserEmail: k,
     isBasicWorkspace: f,
     t: S
    }),
    enableSorting: !1
   })], [S, l, a, i, o, r, u, q, Y, e => {
    if (e) {
     let e = new Set(H.map(e => e.relationshipId));
     d?.(e)
    } else d?.(new Set)
   }, (e, t) => {
    let n = new Set(u);
    t ? n.add(e) : n.delete(e), d?.(n)
   }, H, m, k, I, F, T, p, f, b, D, z, L, E, A, en]),
   ea = (0, t.jsx)(R.f, {
    member: P,
    onClose: () => A(null)
   });
  if (0 === H.length) {
   if (I) return (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)("div", {
     className: "flex items-center justify-center py-12 text-subtle",
     children: S("emptyState.noRequests")
    }), ea]
   });
   if (F) return (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)("div", {
     className: "flex items-center justify-center py-12 text-subtle",
     children: S("emptyState.noTrials")
    }), ea]
   })
  }
  return (0, t.jsxs)(t.Fragment, {
   children: [(0, t.jsx)(s.f, {
    columns: el,
    data: H,
    rowClassName: e => e.isDeactivated ? "bg-state-disabled" : "",
    floating: !0,
    "data-testid": "team-members-table"
   }), ea]
  })
 }], 750268)
}, 607144, e => {
 "use strict";
 let t = (0, e.i(606214).g)(new Set);
 e.s(["f", 0, t])
}, 803434, 289593, 783521, e => {
 "use strict";
 var t = e.i(888009),
  n = e.i(316057),
  l = e.i(341331),
  a = e.i(181564),
  i = e.i(453484),
  s = e.i(475999),
  o = e.i(674609),
  r = e.i(491969),
  u = e.i(268056),
  d = e.i(93436),
  c = e.i(472293),
  m = e.i(376217),
  g = e.i(743449),
  p = e.i(146524);
 e.i(852780);
 var f = e.i(268501);

 function h(e, t) {
  if (e instanceof Error && e.message.trim()) return e.message;
  if ("object" == typeof e && null !== e && "message" in e) {
   let {
    message: t
   } = e;
   if ("string" == typeof t && t.trim()) return t
  }
  return t
 }
 e.i(812853), e.s(["f", 0, h], 289593);
 var x = e.i(832531);
 e.i(649479);
 var b = e.i(192698);
 let v = "workspace-user-groups";

 function _(e, t) {
  return [v, e, t]
 }

 function w({
  workspaceId: e,
  isCurrentUserAdmin: t,
  enabled: n
 }) {
  return (0, x.f)({
   queryKey: _(e, t ? "all" : "self"),
   queryFn: async () => (await (0, c.Yy)({
    path: {
     workspace_id: e
    },
    query: {
     include_members: !0,
     ...t ? {} : {
      membership: "self"
     }
    },
    throwOnError: !0
   })).data.groups,
   enabled: n,
   staleTime: b.H
  })
 }

 function y({
  group: e,
  priority: n,
  checked: l,
  sourceLabel: i,
  showSource: s,
  onToggle: o
 }) {
  return (0, t.jsxs)("div", {
   className: "flex cursor-pointer items-center gap-3 border-subtle border-b px-3 py-2 last:border-b-0 hover:bg-default-hover",
   onClick: () => o(e.id),
   onKeyDown: t => {
    ("Enter" === t.key || " " === t.key) && (t.preventDefault(), o(e.id))
   },
   role: "checkbox",
   "aria-checked": l,
   tabIndex: 0,
   "data-testid": `edit-member-groups-add-row-${e.id}`,
   children: [(0, t.jsx)(a.r, {
    checked: l
   }), (0, t.jsx)("span", {
    className: "w-16 flex-none text-subtle text-sm",
    children: n
   }), (0, t.jsx)("span", {
    className: "min-w-0 flex-1 truncate text-default text-sm font-semibold",
    children: e.name
   }), (0, t.jsx)("span", {
    className: "w-28 flex-none text-subtle text-sm",
    children: e.member_count
   }), s && (0, t.jsx)("span", {
    className: "w-24 flex-none text-subtle text-sm",
    children: i
   })]
  })
 }
 e.s(["z", 0, v, "j", 0, _, "R", 0, function({
  workspaceId: e,
  enabled: t
 }) {
  return (0, x.f)({
   queryKey: [v, e, "count"],
   queryFn: async () => (await (0, c.Yy)({
    path: {
     workspace_id: e
    },
    throwOnError: !0
   })).data.groups.length,
   enabled: t,
   staleTime: b.H
  })
 }, "A", 0, w], 783521), e.s(["f", 0, function({
  member: e,
  onClose: x
 }) {
  let b = (0, g.r)("manage-team/user-groups"),
   v = (0, m.d)(),
   {
    workspace: _,
    adminStatus: C
   } = (0, f.f)(),
   S = _?.id ?? 0,
   j = !!C?.isAdmin,
   [R, N] = (0, p.useState)(new Set),
   [k, I] = (0, p.useState)(!1),
   F = null != e,
   {
    data: T = []
   } = w({
    workspaceId: S,
    isCurrentUserAdmin: j,
    enabled: F && S > 0
   });
  if ((0, p.useEffect)(() => {
    e && N(new Set(e.groupIds))
   }, [e]), !e) return null;
  let E = T.filter(e => R.has(e.id)),
   M = T.filter(e => !R.has(e.id)),
   P = T.length > 0 && R.size === T.length,
   A = T.some(e => "directory_sync" === e.source),
   D = e => {
    N(t => {
     let n = new Set(t);
     return n.has(e) ? n.delete(e) : n.add(e), n
    })
   },
   z = async () => {
    if (k) return;
    let l = new Set(e.groupIds),
     a = [...R].filter(e => !l.has(e)),
     i = [...l].filter(e => !R.has(e));
    I(!0);
    try {
     await Promise.all([...a.map(t => (0, c.N5)({
      path: {
       workspace_id: S,
       user_group_id: t
      },
      body: {
       workspace_member_ids: [e.id]
      },
      throwOnError: !0
     })), ...i.map(t => (0, c.Jx)({
      path: {
       workspace_id: S,
       user_group_id: t,
       workspace_member_id: e.id
      },
      throwOnError: !0
     }))]), v.invalidateQueries({
      queryKey: ["workspace-user-groups"]
     }), x()
    } catch (e) {
     (0, n.a)((0, t.jsx)(r.F, {
      description: h(e, b("editMemberGroupsModal.saveError"))
     }))
    } finally {
     I(!1)
    }
   };
  return (0, t.jsx)(o.f, {
   isOpen: F,
   onOpenChange: e => {
    e || x()
   },
   Header: (0, t.jsxs)("div", {
    className: "flex flex-none flex-col gap-2 px-[var(--dialog-padding-x)] pt-[52px] pb-3",
    children: [(0, t.jsx)("span", {
     className: "truncate font-semibold text-default text-xl",
     children: b("editMemberGroupsModal.title", {
      name: e.name
     })
    }), (0, t.jsx)("span", {
     className: "truncate text-sm text-subtle",
     children: e.email
    })]
   }),
   size: "md",
   className: "max-w-[760px]",
   "data-testid": "edit-member-groups-modal",
   Footer: (0, t.jsxs)(t.Fragment, {
    children: [(0, t.jsx)(l.f, {
     variant: "outlineNeutral",
     version: "legacy",
     size: "lg",
     onClick: x,
     "data-testid": "edit-member-groups-cancel-button",
     children: b("createModal.cancelButton")
    }), (0, t.jsx)(l.f, {
     variant: "primary",
     size: "lg",
     onClick: z,
     disabled: k,
     "data-testid": "edit-member-groups-save-button",
     children: b("editMemberGroupsModal.confirmButton")
    })]
   }),
   children: (0, t.jsx)(s.d, {
    className: "flex flex-col gap-6 otter-scrollbar",
    children: 0 === T.length ? (0, t.jsx)("p", {
     className: "text-subtle text-sm",
     children: b("editMemberGroupsModal.emptyState")
    }) : (0, t.jsxs)(t.Fragment, {
     children: [(0, t.jsxs)("div", {
      className: "flex w-full flex-col gap-2",
      children: [(0, t.jsx)("p", {
       className: "text-default text-sm font-semibold",
       children: b("editMemberGroupsModal.currentGroupsLabel")
      }), (0, t.jsx)(d.f, {
       tags: E.map(e => e.name),
       onTagChange: e => {
        let t = new Map(T.map(e => [e.name, e.id])),
         n = new Set;
        for (let l of e) {
         let e = t.get(l);
         null != e && n.add(e)
        }
        N(n)
       },
       options: M.map(e => e.name),
       placeholder: b("editMemberGroupsModal.currentGroupsPlaceholder"),
       inputProps: {
        className: "text-sm"
       },
       renderTag: ({
        label: e,
        onRemove: n
       }) => (0, t.jsx)(u.z, {
        onClose: n,
        "data-testid": "edit-member-groups-tag",
        children: e
       }),
       renderOption: ({
        option: e,
        isSelected: n,
        onClick: l,
        onMouseEnter: a
       }) => (0, t.jsx)("button", {
        type: "button",
        onClick: l,
        onMouseEnter: a,
        className: (0, i.P)("flex w-full items-center gap-2 rounded-md px-2 py-1 text-default text-sm", n ? "bg-default-hover" : "hover:bg-default-hover"),
        children: e
       }),
       "data-testid": "edit-member-groups-tag-input"
      })]
     }), (0, t.jsxs)("div", {
      className: "flex w-full flex-col gap-2",
      children: [(0, t.jsx)("p", {
       className: "text-default text-sm font-semibold",
       children: b("editMemberGroupsModal.addToGroupLabel")
      }), (0, t.jsxs)("div", {
       className: "flex max-h-[240px] flex-col overflow-y-auto rounded-[20px] border border-default px-4 py-2 otter-scrollbar",
       children: [(0, t.jsxs)("div", {
        className: "flex items-center gap-3 border-subtle border-b p-3 text-muted text-sm",
        children: [(0, t.jsx)(a.r, {
         checked: !!P || R.size > 0 && "indeterminate",
         onCheckedChange: e => {
          N(e ? new Set(T.map(e => e.id)) : new Set)
         },
         "data-testid": "edit-member-groups-select-all"
        }), (0, t.jsx)("span", {
         className: "w-16 flex-none",
         children: b("table.columns.rank")
        }), (0, t.jsx)("span", {
         className: "min-w-0 flex-1",
         children: b("table.columns.group")
        }), (0, t.jsx)("span", {
         className: "w-28 flex-none",
         children: b("table.columns.members")
        }), A && (0, t.jsx)("span", {
         className: "w-24 flex-none",
         children: b("table.columns.source")
        })]
       }), T.map((e, n) => (0, t.jsx)(y, {
        group: e,
        priority: n + 1,
        checked: R.has(e.id),
        sourceLabel: b(`table.sources.${"directory_sync"===e.source?"directorySync":"manual"}`),
        showSource: A,
        onToggle: D
       }, e.id))]
      })]
     })]
    })
   })
  })
 }], 803434)
}]);

//# sourceMappingURL=43z4ivcad-5zq.js.map