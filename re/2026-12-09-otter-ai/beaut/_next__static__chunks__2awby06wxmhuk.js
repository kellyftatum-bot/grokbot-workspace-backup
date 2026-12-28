(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 612818, 14378, e => {
  "use strict";

  function u(e) {
   return "[object Object]" === Object.prototype.toString.call(e)
  }

  function t(e) {
   var t, r;
   return !1 !== u(e) && (void 0 === (t = e.constructor) || !1 !== u(r = t.prototype) && !1 !== r.hasOwnProperty("isPrototypeOf"))
  }
  e.s(["f", 0, t], 14378);
  var r, n, i = e.i(569597),
   o = {
    transform(e, u) {
     var {
      current: t,
      affinity: r
     } = e;
     if (null != t) {
      var n = p.transform(t, u, {
       affinity: r
      });
      e.current = n, null == n && e.unref()
     }
    }
   },
   a = {
    transform(e, u) {
     var {
      current: t,
      affinity: r
     } = e;
     if (null != t) {
      var n = I.transform(t, u, {
       affinity: r
      });
      e.current = n, null == n && e.unref()
     }
    }
   },
   s = {
    transform(e, u) {
     var {
      current: t,
      affinity: r
     } = e;
     if (null != t) {
      var n = b.transform(t, u, {
       affinity: r
      });
      e.current = n, null == n && e.unref()
     }
    }
   },
   l = new WeakMap,
   c = new WeakMap,
   D = new WeakMap,
   f = new WeakMap,
   C = new WeakMap,
   h = new WeakMap,
   d = new WeakMap,
   p = {
    ancestors(e) {
     var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
      {
       reverse: t = !1
      } = u,
      r = p.levels(e, u);
     return t ? r.slice(1) : r.slice(0, -1)
    },
    common(e, u) {
     for (var t = [], r = 0; r < e.length && r < u.length; r++) {
      var n = e[r];
      if (n !== u[r]) break;
      t.push(n)
     }
     return t
    },
    compare(e, u) {
     for (var t = Math.min(e.length, u.length), r = 0; r < t; r++) {
      if (e[r] < u[r]) return -1;
      if (e[r] > u[r]) return 1
     }
     return 0
    },
    endsAfter(e, u) {
     var t = e.length - 1,
      r = e.slice(0, t),
      n = u.slice(0, t),
      i = e[t],
      o = u[t];
     return p.equals(r, n) && i > o
    },
    endsAt(e, u) {
     var t = e.length,
      r = e.slice(0, t),
      n = u.slice(0, t);
     return p.equals(r, n)
    },
    endsBefore(e, u) {
     var t = e.length - 1,
      r = e.slice(0, t),
      n = u.slice(0, t),
      i = e[t],
      o = u[t];
     return p.equals(r, n) && i < o
    },
    equals: (e, u) => e.length === u.length && e.every((e, t) => e === u[t]),
    hasPrevious: e => e[e.length - 1] > 0,
    isAfter: (e, u) => 1 === p.compare(e, u),
    isAncestor: (e, u) => e.length < u.length && 0 === p.compare(e, u),
    isBefore: (e, u) => -1 === p.compare(e, u),
    isChild: (e, u) => e.length === u.length + 1 && 0 === p.compare(e, u),
    isCommon: (e, u) => e.length <= u.length && 0 === p.compare(e, u),
    isDescendant: (e, u) => e.length > u.length && 0 === p.compare(e, u),
    isParent: (e, u) => e.length + 1 === u.length && 0 === p.compare(e, u),
    isPath: e => Array.isArray(e) && (0 === e.length || "number" == typeof e[0]),
    isSibling(e, u) {
     if (e.length !== u.length) return !1;
     var t = e.slice(0, -1),
      r = u.slice(0, -1);
     return e[e.length - 1] !== u[u.length - 1] && p.equals(t, r)
    },
    levels(e) {
     for (var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, {
       reverse: t = !1
      } = u, r = [], n = 0; n <= e.length; n++) r.push(e.slice(0, n));
     return t && r.reverse(), r
    },
    next(e) {
     if (0 === e.length) throw Error("Cannot get the next path of a root path [".concat(e, "], because it has no next index."));
     var u = e[e.length - 1];
     return e.slice(0, -1).concat(u + 1)
    },
    operationCanTransformPath(e) {
     switch (e.type) {
      case "insert_node":
      case "remove_node":
      case "merge_node":
      case "split_node":
      case "move_node":
       return !0;
      default:
       return !1
     }
    },
    parent(e) {
     if (0 === e.length) throw Error("Cannot get the parent path of the root path [".concat(e, "]."));
     return e.slice(0, -1)
    },
    previous(e) {
     if (0 === e.length) throw Error("Cannot get the previous path of a root path [".concat(e, "], because it has no previous index."));
     var u = e[e.length - 1];
     if (u <= 0) throw Error("Cannot get the previous path of a first child path [".concat(e, "] because it would result in a negative index."));
     return e.slice(0, -1).concat(u - 1)
    },
    relative(e, u) {
     if (!p.isAncestor(u, e) && !p.equals(e, u)) throw Error("Cannot get the relative path of [".concat(e, "] inside ancestor [").concat(u, "], because it is not above or equal to the path."));
     return e.slice(u.length)
    },
    transform(e, u) {
     var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
     if (!e) return null;
     var r = [...e],
      {
       affinity: n = "forward"
      } = t;
     if (0 === e.length) return r;
     switch (u.type) {
      case "insert_node":
       var {
        path: i
       } = u;
       (p.equals(i, r) || p.endsBefore(i, r) || p.isAncestor(i, r)) && (r[i.length - 1] += 1);
       break;
      case "remove_node":
       var {
        path: o
       } = u;
       if (p.equals(o, r) || p.isAncestor(o, r)) return null;
       p.endsBefore(o, r) && (r[o.length - 1] -= 1);
       break;
      case "merge_node":
       var {
        path: a, position: s
       } = u;
       p.equals(a, r) || p.endsBefore(a, r) ? r[a.length - 1] -= 1 : p.isAncestor(a, r) && (r[a.length - 1] -= 1, r[a.length] += s);
       break;
      case "split_node":
       var {
        path: l, position: c
       } = u;
       if (p.equals(l, r)) {
        if ("forward" === n) r[r.length - 1] += 1;
        else if ("backward" !== n) return null
       } else p.endsBefore(l, r) ? r[l.length - 1] += 1 : p.isAncestor(l, r) && e[l.length] >= c && (r[l.length - 1] += 1, r[l.length] -= c);
       break;
      case "move_node":
       var {
        path: D, newPath: f
       } = u;
       if (p.equals(D, f)) break;
       if (p.isAncestor(D, r) || p.equals(D, r)) {
        var C = f.slice();
        return p.endsBefore(D, f) && D.length < f.length && (C[D.length - 1] -= 1), C.concat(r.slice(D.length))
       }
       p.isSibling(D, f) && (p.isAncestor(f, r) || p.equals(f, r)) ? p.endsBefore(D, r) ? r[D.length - 1] -= 1 : r[D.length - 1] += 1 : p.endsBefore(f, r) || p.equals(f, r) || p.isAncestor(f, r) ? (p.endsBefore(D, r) && (r[D.length - 1] -= 1), r[f.length - 1] += 1) : p.endsBefore(D, r) && (p.equals(f, r) && (r[f.length - 1] += 1), r[D.length - 1] -= 1)
     }
     return r
    }
   };

  function B(e) {
   return (B = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
    return typeof e
   } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
   })(e)
  }

  function g(e, u, t) {
   var r;
   return r = function(e, u) {
    if ("object" !== B(e) || null === e) return e;
    var t = e[Symbol.toPrimitive];
    if (void 0 !== t) {
     var r = t.call(e, u || "default");
     if ("object" !== B(r)) return r;
     throw TypeError("@@toPrimitive must return a primitive value.")
    }
    return ("string" === u ? String : Number)(e)
   }(u, "string"), (u = "symbol" === B(r) ? r : String(r)) in e ? Object.defineProperty(e, u, {
    value: t,
    enumerable: !0,
    configurable: !0,
    writable: !0
   }) : e[u] = t, e
  }

  function A(e, u) {
   var t = Object.keys(e);
   if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    u && (r = r.filter(function(u) {
     return Object.getOwnPropertyDescriptor(e, u).enumerable
    })), t.push.apply(t, r)
   }
   return t
  }

  function v(e) {
   for (var u = 1; u < arguments.length; u++) {
    var t = null != arguments[u] ? arguments[u] : {};
    u % 2 ? A(Object(t), !0).forEach(function(u) {
     g(e, u, t[u])
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : A(Object(t)).forEach(function(u) {
     Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(t, u))
    })
   }
   return e
  }
  var F = (e, u) => {
   for (var r in e) {
    var n = e[r],
     i = u[r];
    if (t(n) && t(i)) {
     if (!F(n, i)) return !1
    } else if (Array.isArray(n) && Array.isArray(i)) {
     if (n.length !== i.length) return !1;
     for (var o = 0; o < n.length; o++)
      if (n[o] !== i[o]) return !1
    } else if (n !== i) return !1
   }
   for (var a in u)
    if (void 0 === e[a] && void 0 !== u[a]) return !1;
   return !0
  };

  function E(e, u) {
   if (null == e) return {};
   var t, r, n = function(e, u) {
    if (null == e) return {};
    var t, r, n = {},
     i = Object.keys(e);
    for (r = 0; r < i.length; r++) t = i[r], u.indexOf(t) >= 0 || (n[t] = e[t]);
    return n
   }(e, u);
   if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (r = 0; r < i.length; r++) t = i[r], !(u.indexOf(t) >= 0) && Object.prototype.propertyIsEnumerable.call(e, t) && (n[t] = e[t])
   }
   return n
  }
  var m = ["anchor", "focus"];

  function y(e, u) {
   var t = Object.keys(e);
   if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    u && (r = r.filter(function(u) {
     return Object.getOwnPropertyDescriptor(e, u).enumerable
    })), t.push.apply(t, r)
   }
   return t
  }
  var b = {
    edges(e) {
     var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
      {
       reverse: t = !1
      } = u,
      {
       anchor: r,
       focus: n
      } = e;
     return b.isBackward(e) === t ? [r, n] : [n, r]
    },
    end(e) {
     var [, u] = b.edges(e);
     return u
    },
    equals: (e, u) => I.equals(e.anchor, u.anchor) && I.equals(e.focus, u.focus),
    includes(e, u) {
     if (b.isRange(u)) {
      if (b.includes(e, u.anchor) || b.includes(e, u.focus)) return !0;
      var [t, r] = b.edges(e), [n, i] = b.edges(u);
      return I.isBefore(t, n) && I.isAfter(r, i)
     }
     var [o, a] = b.edges(e), s = !1, l = !1;
     return I.isPoint(u) ? (s = I.compare(u, o) >= 0, l = 0 >= I.compare(u, a)) : (s = p.compare(u, o.path) >= 0, l = 0 >= p.compare(u, a.path)), s && l
    },
    intersection(e, u) {
     var t = E(e, m),
      [r, n] = b.edges(e),
      [i, o] = b.edges(u),
      a = I.isBefore(r, i) ? i : r,
      s = I.isBefore(n, o) ? n : o;
     return I.isBefore(s, a) ? null : function(e) {
      for (var u = 1; u < arguments.length; u++) {
       var t = null != arguments[u] ? arguments[u] : {};
       u % 2 ? y(Object(t), !0).forEach(function(u) {
        g(e, u, t[u])
       }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : y(Object(t)).forEach(function(u) {
        Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(t, u))
       })
      }
      return e
     }({
      anchor: a,
      focus: s
     }, t)
    },
    isBackward(e) {
     var {
      anchor: u,
      focus: t
     } = e;
     return I.isAfter(u, t)
    },
    isCollapsed(e) {
     var {
      anchor: u,
      focus: t
     } = e;
     return I.equals(u, t)
    },
    isExpanded: e => !b.isCollapsed(e),
    isForward: e => !b.isBackward(e),
    isRange: e => t(e) && I.isPoint(e.anchor) && I.isPoint(e.focus),
    * points(e) {
     yield [e.anchor, "anchor"], yield [e.focus, "focus"]
    },
    start(e) {
     var [u] = b.edges(e);
     return u
    },
    transform(e, u) {
     var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
     return (0, i.o)(e, e => {
      if (null === e) return null;
      var r, n, {
       affinity: i = "inward"
      } = t;
      if ("inward" === i) {
       var o = b.isCollapsed(e);
       b.isForward(e) ? (r = "forward", n = o ? r : "backward") : (r = "backward", n = o ? r : "forward")
      } else "outward" === i ? b.isForward(e) ? (r = "backward", n = "forward") : (r = "forward", n = "backward") : (r = i, n = i);
      var a = I.transform(e.anchor, u, {
        affinity: r
       }),
       s = I.transform(e.focus, u, {
        affinity: n
       });
      if (!a || !s) return null;
      e.anchor = a, e.focus = s
     })
    }
   },
   w = e => t(e) && P.isNodeList(e.children) && !z.isEditor(e),
   O = {
    isAncestor: e => t(e) && P.isNodeList(e.children),
    isElement: w,
    isElementList: e => Array.isArray(e) && e.every(e => O.isElement(e)),
    isElementProps: e => void 0 !== e.children,
    isElementType: function(e, u) {
     var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "type";
     return w(e) && e[t] === u
    },
    matches(e, u) {
     for (var t in u)
      if ("children" !== t && e[t] !== u[t]) return !1;
     return !0
    }
   },
   x = ["children"],
   k = ["text"],
   j = new WeakMap,
   P = {
    ancestor(e, u) {
     var t = P.get(e, u);
     if (J.isText(t)) throw Error("Cannot get the ancestor node at path [".concat(u, "] because it refers to a text node instead: ").concat(L.stringify(t)));
     return t
    },
    ancestors(e, u) {
     var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
     return function*() {
      for (var r of p.ancestors(u, t)) {
       var n = [P.ancestor(e, r), r];
       yield n
      }
     }()
    },
    child(e, u) {
     if (J.isText(e)) throw Error("Cannot get the child of a text node: ".concat(L.stringify(e)));
     var t = e.children[u];
     if (null == t) throw Error("Cannot get child at index `".concat(u, "` in node: ").concat(L.stringify(e)));
     return t
    },
    children(e, u) {
     var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
     return function*() {
      for (var {
        reverse: r = !1
       } = t, n = P.ancestor(e, u), {
        children: i
       } = n, o = r ? i.length - 1 : 0; r ? o >= 0 : o < i.length;) {
       var a = P.child(n, o),
        s = u.concat(o);
       yield [a, s], o = r ? o - 1 : o + 1
      }
     }()
    },
    common(e, u, t) {
     var r = p.common(u, t);
     return [P.get(e, r), r]
    },
    descendant(e, u) {
     var t = P.get(e, u);
     if (z.isEditor(t)) throw Error("Cannot get the descendant node at path [".concat(u, "] because it refers to the root editor node instead: ").concat(L.stringify(t)));
     return t
    },
    descendants(e) {
     var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
     return function*() {
      for (var [t, r] of P.nodes(e, u)) 0 !== r.length && (yield [t, r])
     }()
    },
    elements(e) {
     var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
     return function*() {
      for (var [t, r] of P.nodes(e, u)) O.isElement(t) && (yield [t, r])
     }()
    },
    extractProps(e) {
     if (O.isAncestor(e)) {
      var u = E(e, x);
      return u
     }
     var u = E(e, k);
     return u
    },
    first(e, u) {
     for (var t = u.slice(), r = P.get(e, t); r;)
      if (J.isText(r) || 0 === r.children.length) break;
      else r = r.children[0], t.push(0);
     return [r, t]
    },
    fragment(e, u) {
     if (J.isText(e)) throw Error("Cannot get a fragment starting from a root text node: ".concat(L.stringify(e)));
     return (0, i.o)({
      children: e.children
     }, e => {
      var [t, r] = b.edges(u);
      for (var [, n] of P.nodes(e, {
        reverse: !0,
        pass: e => {
         var [, t] = e;
         return !b.includes(u, t)
        }
       })) {
       if (!b.includes(u, n)) {
        var i = P.parent(e, n),
         o = n[n.length - 1];
        i.children.splice(o, 1)
       }
       if (p.equals(n, r.path)) {
        var a = P.leaf(e, n);
        a.text = a.text.slice(0, r.offset)
       }
       if (p.equals(n, t.path)) {
        var s = P.leaf(e, n);
        s.text = s.text.slice(t.offset)
       }
      }
      z.isEditor(e) && (e.selection = null)
     }).children
    },
    get(e, u) {
     for (var t = e, r = 0; r < u.length; r++) {
      var n = u[r];
      if (J.isText(t) || !t.children[n]) throw Error("Cannot find a descendant at path [".concat(u, "] in node: ").concat(L.stringify(e)));
      t = t.children[n]
     }
     return t
    },
    has(e, u) {
     for (var t = e, r = 0; r < u.length; r++) {
      var n = u[r];
      if (J.isText(t) || !t.children[n]) return !1;
      t = t.children[n]
     }
     return !0
    },
    isNode: e => J.isText(e) || O.isElement(e) || z.isEditor(e),
    isNodeList(e) {
     if (!Array.isArray(e)) return !1;
     var u = j.get(e);
     if (void 0 !== u) return u;
     var t = e.every(e => P.isNode(e));
     return j.set(e, t), t
    },
    last(e, u) {
     for (var t = u.slice(), r = P.get(e, t); r;)
      if (J.isText(r) || 0 === r.children.length) break;
      else {
       var n = r.children.length - 1;
       r = r.children[n], t.push(n)
      } return [r, t]
    },
    leaf(e, u) {
     var t = P.get(e, u);
     if (!J.isText(t)) throw Error("Cannot get the leaf node at path [".concat(u, "] because it refers to a non-leaf node: ").concat(L.stringify(t)));
     return t
    },
    levels(e, u) {
     var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
     return function*() {
      for (var r of p.levels(u, t)) {
       var n = P.get(e, r);
       yield [n, r]
      }
     }()
    },
    matches: (e, u) => O.isElement(e) && O.isElementProps(u) && O.matches(e, u) || J.isText(e) && J.isTextProps(u) && J.matches(e, u),
    nodes(e) {
     var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
     return function*() {
      for (var {
        pass: t,
        reverse: r = !1
       } = u, {
        from: n = [],
        to: i
       } = u, o = new Set, a = [], s = e; !(i && (r ? p.isBefore(a, i) : p.isAfter(a, i)));) {
       if (o.has(s) || (yield [s, a]), !o.has(s) && !J.isText(s) && 0 !== s.children.length && (null == t || !1 === t([s, a]))) {
        o.add(s);
        var l = r ? s.children.length - 1 : 0;
        p.isAncestor(a, n) && (l = n[a.length]), a = a.concat(l), s = P.get(e, a);
        continue
       }
       if (0 === a.length) break;
       if (!r) {
        var c = p.next(a);
        if (P.has(e, c)) {
         a = c, s = P.get(e, a);
         continue
        }
       }
       if (r && 0 !== a[a.length - 1]) {
        a = p.previous(a), s = P.get(e, a);
        continue
       }
       a = p.parent(a), s = P.get(e, a), o.add(s)
      }
     }()
    },
    parent(e, u) {
     var t = p.parent(u),
      r = P.get(e, t);
     if (J.isText(r)) throw Error("Cannot get the parent of path [".concat(u, "] because it does not exist in the root."));
     return r
    },
    string: e => J.isText(e) ? e.text : e.children.map(P.string).join(""),
    texts(e) {
     var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
     return function*() {
      for (var [t, r] of P.nodes(e, u)) J.isText(t) && (yield [t, r])
     }()
    }
   };

  function _(e, u) {
   var t = Object.keys(e);
   if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    u && (r = r.filter(function(u) {
     return Object.getOwnPropertyDescriptor(e, u).enumerable
    })), t.push.apply(t, r)
   }
   return t
  }

  function N(e) {
   for (var u = 1; u < arguments.length; u++) {
    var t = null != arguments[u] ? arguments[u] : {};
    u % 2 ? _(Object(t), !0).forEach(function(u) {
     g(e, u, t[u])
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : _(Object(t)).forEach(function(u) {
     Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(t, u))
    })
   }
   return e
  }
  var S = {
    isNodeOperation: e => S.isOperation(e) && e.type.endsWith("_node"),
    isOperation(e) {
     if (!t(e)) return !1;
     switch (e.type) {
      case "insert_node":
      case "remove_node":
       return p.isPath(e.path) && P.isNode(e.node);
      case "insert_text":
      case "remove_text":
       return "number" == typeof e.offset && "string" == typeof e.text && p.isPath(e.path);
      case "merge_node":
       return "number" == typeof e.position && p.isPath(e.path) && t(e.properties);
      case "move_node":
       return p.isPath(e.path) && p.isPath(e.newPath);
      case "set_node":
       return p.isPath(e.path) && t(e.properties) && t(e.newProperties);
      case "set_selection":
       return null === e.properties && b.isRange(e.newProperties) || null === e.newProperties && b.isRange(e.properties) || t(e.properties) && t(e.newProperties);
      case "split_node":
       return p.isPath(e.path) && "number" == typeof e.position && t(e.properties);
      default:
       return !1
     }
    },
    isOperationList: e => Array.isArray(e) && e.every(e => S.isOperation(e)),
    isSelectionOperation: e => S.isOperation(e) && e.type.endsWith("_selection"),
    isTextOperation: e => S.isOperation(e) && e.type.endsWith("_text"),
    inverse(e) {
     switch (e.type) {
      case "insert_node":
       return N(N({}, e), {}, {
        type: "remove_node"
       });
      case "insert_text":
       return N(N({}, e), {}, {
        type: "remove_text"
       });
      case "merge_node":
       return N(N({}, e), {}, {
        type: "split_node",
        path: p.previous(e.path)
       });
      case "move_node":
       var {
        newPath: u, path: t
       } = e;
       if (p.equals(u, t)) return e;
       if (p.isSibling(t, u)) return N(N({}, e), {}, {
        path: u,
        newPath: t
       });
       var r = p.transform(t, e),
        n = p.transform(p.next(t), e);
       return N(N({}, e), {}, {
        path: r,
        newPath: n
       });
      case "remove_node":
       return N(N({}, e), {}, {
        type: "insert_node"
       });
      case "remove_text":
       return N(N({}, e), {}, {
        type: "insert_text"
       });
      case "set_node":
       var {
        properties: i, newProperties: o
       } = e;
       return N(N({}, e), {}, {
        properties: o,
        newProperties: i
       });
      case "set_selection":
       var {
        properties: a, newProperties: s
       } = e;
       if (null == a) return N(N({}, e), {}, {
        properties: s,
        newProperties: null
       });
       if (null == s) return N(N({}, e), {}, {
        properties: null,
        newProperties: a
       });
       return N(N({}, e), {}, {
        properties: s,
        newProperties: a
       });
      case "split_node":
       return N(N({}, e), {}, {
        type: "merge_node",
        path: p.next(e.path)
       })
     }
    }
   },
   R = new WeakMap,
   z = {
    above: (e, u) => e.above(u),
    addMark(e, u, t) {
     e.addMark(u, t)
    },
    after: (e, u, t) => e.after(u, t),
    before: (e, u, t) => e.before(u, t),
    deleteBackward(e) {
     var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
      {
       unit: t = "character"
      } = u;
     e.deleteBackward(t)
    },
    deleteForward(e) {
     var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
      {
       unit: t = "character"
      } = u;
     e.deleteForward(t)
    },
    deleteFragment(e, u) {
     e.deleteFragment(u)
    },
    edges: (e, u) => e.edges(u),
    elementReadOnly(e) {
     var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
     return e.elementReadOnly(u)
    },
    end: (e, u) => e.end(u),
    first: (e, u) => e.first(u),
    fragment: (e, u) => e.fragment(u),
    hasBlocks: (e, u) => e.hasBlocks(u),
    hasInlines: (e, u) => e.hasInlines(u),
    hasPath: (e, u) => e.hasPath(u),
    hasTexts: (e, u) => e.hasTexts(u),
    insertBreak(e) {
     e.insertBreak()
    },
    insertFragment(e, u, t) {
     e.insertFragment(u, t)
    },
    insertNode(e, u) {
     e.insertNode(u)
    },
    insertSoftBreak(e) {
     e.insertSoftBreak()
    },
    insertText(e, u) {
     e.insertText(u)
    },
    isBlock: (e, u) => e.isBlock(u),
    isEdge: (e, u, t) => e.isEdge(u, t),
    isEditor: e => (e => {
     var u = R.get(e);
     if (void 0 !== u) return u;
     if (!t(e)) return !1;
     var r = "function" == typeof e.addMark && "function" == typeof e.apply && "function" == typeof e.deleteFragment && "function" == typeof e.insertBreak && "function" == typeof e.insertSoftBreak && "function" == typeof e.insertFragment && "function" == typeof e.insertNode && "function" == typeof e.insertText && "function" == typeof e.isElementReadOnly && "function" == typeof e.isInline && "function" == typeof e.isSelectable && "function" == typeof e.isVoid && "function" == typeof e.normalizeNode && "function" == typeof e.onChange && "function" == typeof e.removeMark && "function" == typeof e.getDirtyPaths && (null === e.marks || t(e.marks)) && (null === e.selection || b.isRange(e.selection)) && P.isNodeList(e.children) && S.isOperationList(e.operations);
     return R.set(e, r), r
    })(e),
    isElementReadOnly: (e, u) => e.isElementReadOnly(u),
    isEmpty: (e, u) => e.isEmpty(u),
    isEnd: (e, u, t) => e.isEnd(u, t),
    isInline: (e, u) => e.isInline(u),
    isNormalizing: e => e.isNormalizing(),
    isSelectable: (e, u) => e.isSelectable(u),
    isStart: (e, u, t) => e.isStart(u, t),
    isVoid: (e, u) => e.isVoid(u),
    last: (e, u) => e.last(u),
    leaf: (e, u, t) => e.leaf(u, t),
    levels: (e, u) => e.levels(u),
    marks: e => e.getMarks(),
    next: (e, u) => e.next(u),
    node: (e, u, t) => e.node(u, t),
    nodes: (e, u) => e.nodes(u),
    normalize(e, u) {
     e.normalize(u)
    },
    parent: (e, u, t) => e.parent(u, t),
    path: (e, u, t) => e.path(u, t),
    pathRef: (e, u, t) => e.pathRef(u, t),
    pathRefs: e => e.pathRefs(),
    point: (e, u, t) => e.point(u, t),
    pointRef: (e, u, t) => e.pointRef(u, t),
    pointRefs: e => e.pointRefs(),
    positions: (e, u) => e.positions(u),
    previous: (e, u) => e.previous(u),
    range: (e, u, t) => e.range(u, t),
    rangeRef: (e, u, t) => e.rangeRef(u, t),
    rangeRefs: e => e.rangeRefs(),
    removeMark(e, u) {
     e.removeMark(u)
    },
    setNormalizing(e, u) {
     e.setNormalizing(u)
    },
    start: (e, u) => e.start(u),
    string: (e, u, t) => e.string(u, t),
    unhangRange: (e, u, t) => e.unhangRange(u, t),
    void: (e, u) => e.void(u),
    withoutNormalizing(e, u) {
     e.withoutNormalizing(u)
    }
   };

  function T(e, u) {
   var t = Object.keys(e);
   if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    u && (r = r.filter(function(u) {
     return Object.getOwnPropertyDescriptor(e, u).enumerable
    })), t.push.apply(t, r)
   }
   return t
  }

  function q(e) {
   for (var u = 1; u < arguments.length; u++) {
    var t = null != arguments[u] ? arguments[u] : {};
    u % 2 ? T(Object(t), !0).forEach(function(u) {
     g(e, u, t[u])
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : T(Object(t)).forEach(function(u) {
     Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(t, u))
    })
   }
   return e
  }
  var I = {
    compare(e, u) {
     var t = p.compare(e.path, u.path);
     return 0 === t ? e.offset < u.offset ? -1 : +(e.offset > u.offset) : t
    },
    isAfter: (e, u) => 1 === I.compare(e, u),
    isBefore: (e, u) => -1 === I.compare(e, u),
    equals: (e, u) => e.offset === u.offset && p.equals(e.path, u.path),
    isPoint: e => t(e) && "number" == typeof e.offset && p.isPath(e.path),
    transform(e, u) {
     var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
     return (0, i.o)(e, e => {
      if (null === e) return null;
      var {
       affinity: r = "forward"
      } = t, {
       path: n,
       offset: i
      } = e;
      switch (u.type) {
       case "insert_node":
       case "move_node":
        e.path = p.transform(n, u, t);
        break;
       case "insert_text":
        p.equals(u.path, n) && (u.offset < i || u.offset === i && "forward" === r) && (e.offset += u.text.length);
        break;
       case "merge_node":
        p.equals(u.path, n) && (e.offset += u.position), e.path = p.transform(n, u, t);
        break;
       case "remove_text":
        p.equals(u.path, n) && u.offset <= i && (e.offset -= Math.min(i - u.offset, u.text.length));
        break;
       case "remove_node":
        if (p.equals(u.path, n) || p.isAncestor(u.path, n)) return null;
        e.path = p.transform(n, u, t);
        break;
       case "split_node":
        if (p.equals(u.path, n))
         if (u.position === i && null == r) return null;
         else(u.position < i || u.position === i && "forward" === r) && (e.offset -= u.position, e.path = p.transform(n, u, q(q({}, t), {}, {
          affinity: "forward"
         })));
        else e.path = p.transform(n, u, t)
      }
     })
    }
   },
   $ = void 0,
   L = {
    setScrubber(e) {
     $ = e
    },
    stringify: e => JSON.stringify(e, $)
   },
   M = ["text"],
   V = ["anchor", "focus"];

  function W(e, u) {
   var t = Object.keys(e);
   if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    u && (r = r.filter(function(u) {
     return Object.getOwnPropertyDescriptor(e, u).enumerable
    })), t.push.apply(t, r)
   }
   return t
  }

  function U(e) {
   for (var u = 1; u < arguments.length; u++) {
    var t = null != arguments[u] ? arguments[u] : {};
    u % 2 ? W(Object(t), !0).forEach(function(u) {
     g(e, u, t[u])
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : W(Object(t)).forEach(function(u) {
     Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(t, u))
    })
   }
   return e
  }
  var J = {
    equals(e, u) {
     var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
      {
       loose: r = !1
      } = t;
     return F(r ? E(e, M) : e, r ? E(u, M) : u)
    },
    isText: e => t(e) && "string" == typeof e.text,
    isTextList: e => Array.isArray(e) && e.every(e => J.isText(e)),
    isTextProps: e => void 0 !== e.text,
    matches(e, u) {
     for (var t in u)
      if ("text" !== t && (!e.hasOwnProperty(t) || e[t] !== u[t])) return !1;
     return !0
    },
    decorations(e, u) {
     var t = [U({}, e)];
     for (var r of u) {
      var n = E(r, V),
       [i, o] = b.edges(r),
       a = [],
       s = 0,
       l = i.offset,
       c = o.offset;
      for (var D of t) {
       var {
        length: f
       } = D.text, C = s;
       if (s += f, l <= C && s <= c) {
        Object.assign(D, n), a.push(D);
        continue
       }
       if (l !== c && (l === s || c === C) || l > s || c < C || c === C && 0 !== C) {
        a.push(D);
        continue
       }
       var h = D,
        d = void 0,
        p = void 0;
       if (c < s) {
        var B = c - C;
        p = U(U({}, h), {}, {
         text: h.text.slice(B)
        }), h = U(U({}, h), {}, {
         text: h.text.slice(0, B)
        })
       }
       if (l > C) {
        var g = l - C;
        d = U(U({}, h), {}, {
         text: h.text.slice(0, g)
        }), h = U(U({}, h), {}, {
         text: h.text.slice(g)
        })
       }
       Object.assign(h, n), d && a.push(d), a.push(h), p && a.push(p)
      }
      t = a
     }
     return t
    }
   },
   G = e => e.selection ? e.selection : e.children.length > 0 ? z.end(e, []) : [0],
   Z = (e, u) => {
    var [t] = z.node(e, u);
    return e => e === t
   },
   Q = function(e) {
    var u = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
     t = !u,
     r = u ? et(e) : e,
     i = n.None,
     o = n.None,
     a = 0,
     s = null;
    for (var l of r) {
     var c = l.codePointAt(0);
     if (!c) break;
     var D = eh(l, c);
     if ([i, o] = t ? [o, D] : [D, i], (i & n.ZWJ) != 0 && (o & n.ExtPict) != 0 && !(t ? eB(e.substring(0, a)) : eB(e.substring(0, e.length - a)))) break;
     if ((i & n.RI) != 0 && (o & n.RI) != 0 && !(s = null !== s ? !s : !!t || eA(e.substring(0, e.length - a))) || i !== n.None && o !== n.None && function(e, u) {
       return -1 === ed.findIndex(t => (e & t[0]) != 0 && (u & t[1]) != 0)
      }(i, o)) break;
     a += l.length
    }
    return a || 1
   },
   K = /\s/,
   H = /[\u002B\u0021-\u0023\u0025-\u002A\u002C-\u002F\u003A\u003B\u003F\u0040\u005B-\u005D\u005F\u007B\u007D\u00A1\u00A7\u00AB\u00B6\u00B7\u00BB\u00BF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061E\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u0AF0\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166D\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E3B\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]/,
   X = /['\u2018\u2019]/,
   Y = function(e) {
    for (var u = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], t = 0, r = !1; e.length > 0;) {
     var n = Q(e, u),
      [i, o] = ee(e, n, u);
     if (eu(i, o, u)) r = !0, t += n;
     else if (r) break;
     else t += n;
     e = o
    }
    return t
   },
   ee = (e, u, t) => {
    if (t) {
     var r = e.length - u;
     return [e.slice(r, e.length), e.slice(0, r)]
    }
    return [e.slice(0, u), e.slice(u)]
   },
   eu = function e(u, t) {
    var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    if (K.test(u)) return !1;
    if (X.test(u)) {
     var n = Q(t, r),
      [i, o] = ee(t, n, r);
     if (e(i, o, r)) return !0
    }
    return !H.test(u)
   },
   et = function*(e) {
    for (var u = e.length - 1, t = 0; t < e.length; t++) {
     var r = e.charAt(u - t);
     if (en(r.charCodeAt(0))) {
      var n = e.charAt(u - t - 1);
      if (er(n.charCodeAt(0))) {
       yield n + r, t++;
       continue
      }
     }
     yield r
    }
   },
   er = e => e >= 55296 && e <= 56319,
   en = e => e >= 56320 && e <= 57343;
  (r = n || (n = {}))[r.None = 0] = "None", r[r.Extend = 1] = "Extend", r[r.ZWJ = 2] = "ZWJ", r[r.RI = 4] = "RI", r[r.Prepend = 8] = "Prepend", r[r.SpacingMark = 16] = "SpacingMark", r[r.L = 32] = "L", r[r.V = 64] = "V", r[r.T = 128] = "T", r[r.LV = 256] = "LV", r[r.LVT = 512] = "LVT", r[r.ExtPict = 1024] = "ExtPict", r[r.Any = 2048] = "Any";
  var ei = /^(?:[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0898-\u089F\u08CA-\u08E1\u08E3-\u0902\u093A\u093C\u0941-\u0948\u094D\u0951-\u0957\u0962\u0963\u0981\u09BC\u09BE\u09C1-\u09C4\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01\u0A02\u0A3C\u0A41\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81\u0A82\u0ABC\u0AC1-\u0AC5\u0AC7\u0AC8\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01\u0B3C\u0B3E\u0B3F\u0B41-\u0B44\u0B4D\u0B55-\u0B57\u0B62\u0B63\u0B82\u0BBE\u0BC0\u0BCD\u0BD7\u0C00\u0C04\u0C3C\u0C3E-\u0C40\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81\u0CBC\u0CBF\u0CC2\u0CC6\u0CCC\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D00\u0D01\u0D3B\u0D3C\u0D3E\u0D41-\u0D44\u0D4D\u0D57\u0D62\u0D63\u0D81\u0DCA\u0DCF\u0DD2-\u0DD4\u0DD6\u0DDF\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F71-\u0F7E\u0F80-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102D-\u1030\u1032-\u1037\u1039\u103A\u103D\u103E\u1058\u1059\u105E-\u1060\u1071-\u1074\u1082\u1085\u1086\u108D\u109D\u135D-\u135F\u1712-\u1714\u1732\u1733\u1752\u1753\u1772\u1773\u17B4\u17B5\u17B7-\u17BD\u17C6\u17C9-\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u1922\u1927\u1928\u1932\u1939-\u193B\u1A17\u1A18\u1A1B\u1A56\u1A58-\u1A5E\u1A60\u1A62\u1A65-\u1A6C\u1A73-\u1A7C\u1A7F\u1AB0-\u1ACE\u1B00-\u1B03\u1B34-\u1B3A\u1B3C\u1B42\u1B6B-\u1B73\u1B80\u1B81\u1BA2-\u1BA5\u1BA8\u1BA9\u1BAB-\u1BAD\u1BE6\u1BE8\u1BE9\u1BED\u1BEF-\u1BF1\u1C2C-\u1C33\u1C36\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE0\u1CE2-\u1CE8\u1CED\u1CF4\u1CF8\u1CF9\u1DC0-\u1DFF\u200C\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA825\uA826\uA82C\uA8C4\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA951\uA980-\uA982\uA9B3\uA9B6-\uA9B9\uA9BC\uA9BD\uA9E5\uAA29-\uAA2E\uAA31\uAA32\uAA35\uAA36\uAA43\uAA4C\uAA7C\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEC\uAAED\uAAF6\uABE5\uABE8\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\uFF9E\uFF9F]|\uD800[\uDDFD\uDEE0\uDF76-\uDF7A]|\uD802[\uDE01-\uDE03\uDE05\uDE06\uDE0C-\uDE0F\uDE38-\uDE3A\uDE3F\uDEE5\uDEE6]|\uD803[\uDD24-\uDD27\uDEAB\uDEAC\uDEFD-\uDEFF\uDF46-\uDF50\uDF82-\uDF85]|\uD804[\uDC01\uDC38-\uDC46\uDC70\uDC73\uDC74\uDC7F-\uDC81\uDCB3-\uDCB6\uDCB9\uDCBA\uDCC2\uDD00-\uDD02\uDD27-\uDD2B\uDD2D-\uDD34\uDD73\uDD80\uDD81\uDDB6-\uDDBE\uDDC9-\uDDCC\uDDCF\uDE2F-\uDE31\uDE34\uDE36\uDE37\uDE3E\uDE41\uDEDF\uDEE3-\uDEEA\uDF00\uDF01\uDF3B\uDF3C\uDF3E\uDF40\uDF57\uDF66-\uDF6C\uDF70-\uDF74]|\uD805[\uDC38-\uDC3F\uDC42-\uDC44\uDC46\uDC5E\uDCB0\uDCB3-\uDCB8\uDCBA\uDCBD\uDCBF\uDCC0\uDCC2\uDCC3\uDDAF\uDDB2-\uDDB5\uDDBC\uDDBD\uDDBF\uDDC0\uDDDC\uDDDD\uDE33-\uDE3A\uDE3D\uDE3F\uDE40\uDEAB\uDEAD\uDEB0-\uDEB5\uDEB7\uDF1D-\uDF1F\uDF22-\uDF25\uDF27-\uDF2B]|\uD806[\uDC2F-\uDC37\uDC39\uDC3A\uDD30\uDD3B\uDD3C\uDD3E\uDD43\uDDD4-\uDDD7\uDDDA\uDDDB\uDDE0\uDE01-\uDE0A\uDE33-\uDE38\uDE3B-\uDE3E\uDE47\uDE51-\uDE56\uDE59-\uDE5B\uDE8A-\uDE96\uDE98\uDE99]|\uD807[\uDC30-\uDC36\uDC38-\uDC3D\uDC3F\uDC92-\uDCA7\uDCAA-\uDCB0\uDCB2\uDCB3\uDCB5\uDCB6\uDD31-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD45\uDD47\uDD90\uDD91\uDD95\uDD97\uDEF3\uDEF4\uDF00\uDF01\uDF36-\uDF3A\uDF40\uDF42]|\uD80D[\uDC40\uDC47-\uDC55]|\uD81A[\uDEF0-\uDEF4\uDF30-\uDF36]|\uD81B[\uDF4F\uDF8F-\uDF92\uDFE4]|\uD82F[\uDC9D\uDC9E]|\uD833[\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD65\uDD67-\uDD69\uDD6E-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC8F\uDD30-\uDD36\uDEAE\uDEEC-\uDEEF]|\uD839[\uDCEC-\uDCEF]|\uD83A[\uDCD0-\uDCD6\uDD44-\uDD4A]|\uD83C[\uDFFB-\uDFFF]|\uDB40[\uDC20-\uDC7F\uDD00-\uDDEF])$/,
   eo = /^(?:[\u0600-\u0605\u06DD\u070F\u0890\u0891\u08E2\u0D4E]|\uD804[\uDCBD\uDCCD\uDDC2\uDDC3]|\uD806[\uDD3F\uDD41\uDE3A\uDE84-\uDE89]|\uD807\uDD46)$/,
   ea = /^(?:[\u0903\u093B\u093E-\u0940\u0949-\u094C\u094E\u094F\u0982\u0983\u09BF\u09C0\u09C7\u09C8\u09CB\u09CC\u0A03\u0A3E-\u0A40\u0A83\u0ABE-\u0AC0\u0AC9\u0ACB\u0ACC\u0B02\u0B03\u0B40\u0B47\u0B48\u0B4B\u0B4C\u0BBF\u0BC1\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCC\u0C01-\u0C03\u0C41-\u0C44\u0C82\u0C83\u0CBE\u0CC0\u0CC1\u0CC3\u0CC4\u0CC7\u0CC8\u0CCA\u0CCB\u0D02\u0D03\u0D3F\u0D40\u0D46-\u0D48\u0D4A-\u0D4C\u0D82\u0D83\u0DD0\u0DD1\u0DD8-\u0DDE\u0DF2\u0DF3\u0E33\u0EB3\u0F3E\u0F3F\u0F7F\u1031\u103B\u103C\u1056\u1057\u1084\u1715\u1734\u17B6\u17BE-\u17C5\u17C7\u17C8\u1923-\u1926\u1929-\u192B\u1930\u1931\u1933-\u1938\u1A19\u1A1A\u1A55\u1A57\u1A6D-\u1A72\u1B04\u1B3B\u1B3D-\u1B41\u1B43\u1B44\u1B82\u1BA1\u1BA6\u1BA7\u1BAA\u1BE7\u1BEA-\u1BEC\u1BEE\u1BF2\u1BF3\u1C24-\u1C2B\u1C34\u1C35\u1CE1\u1CF7\uA823\uA824\uA827\uA880\uA881\uA8B4-\uA8C3\uA952\uA953\uA983\uA9B4\uA9B5\uA9BA\uA9BB\uA9BE-\uA9C0\uAA2F\uAA30\uAA33\uAA34\uAA4D\uAAEB\uAAEE\uAAEF\uAAF5\uABE3\uABE4\uABE6\uABE7\uABE9\uABEA\uABEC]|\uD804[\uDC00\uDC02\uDC82\uDCB0-\uDCB2\uDCB7\uDCB8\uDD2C\uDD45\uDD46\uDD82\uDDB3-\uDDB5\uDDBF\uDDC0\uDDCE\uDE2C-\uDE2E\uDE32\uDE33\uDE35\uDEE0-\uDEE2\uDF02\uDF03\uDF3F\uDF41-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF62\uDF63]|\uD805[\uDC35-\uDC37\uDC40\uDC41\uDC45\uDCB1\uDCB2\uDCB9\uDCBB\uDCBC\uDCBE\uDCC1\uDDB0\uDDB1\uDDB8-\uDDBB\uDDBE\uDE30-\uDE32\uDE3B\uDE3C\uDE3E\uDEAC\uDEAE\uDEAF\uDEB6\uDF26]|\uD806[\uDC2C-\uDC2E\uDC38\uDD31-\uDD35\uDD37\uDD38\uDD3D\uDD40\uDD42\uDDD1-\uDDD3\uDDDC-\uDDDF\uDDE4\uDE39\uDE57\uDE58\uDE97]|\uD807[\uDC2F\uDC3E\uDCA9\uDCB1\uDCB4\uDD8A-\uDD8E\uDD93\uDD94\uDD96\uDEF5\uDEF6]|\uD81B[\uDF51-\uDF87\uDFF0\uDFF1]|\uD834[\uDD66\uDD6D])$/,
   es = /^[\u1100-\u115F\uA960-\uA97C]$/,
   el = /^[\u1160-\u11A7\uD7B0-\uD7C6]$/,
   ec = /^[\u11A8-\u11FF\uD7CB-\uD7FB]$/,
   eD = /^[\uAC00\uAC1C\uAC38\uAC54\uAC70\uAC8C\uACA8\uACC4\uACE0\uACFC\uAD18\uAD34\uAD50\uAD6C\uAD88\uADA4\uADC0\uADDC\uADF8\uAE14\uAE30\uAE4C\uAE68\uAE84\uAEA0\uAEBC\uAED8\uAEF4\uAF10\uAF2C\uAF48\uAF64\uAF80\uAF9C\uAFB8\uAFD4\uAFF0\uB00C\uB028\uB044\uB060\uB07C\uB098\uB0B4\uB0D0\uB0EC\uB108\uB124\uB140\uB15C\uB178\uB194\uB1B0\uB1CC\uB1E8\uB204\uB220\uB23C\uB258\uB274\uB290\uB2AC\uB2C8\uB2E4\uB300\uB31C\uB338\uB354\uB370\uB38C\uB3A8\uB3C4\uB3E0\uB3FC\uB418\uB434\uB450\uB46C\uB488\uB4A4\uB4C0\uB4DC\uB4F8\uB514\uB530\uB54C\uB568\uB584\uB5A0\uB5BC\uB5D8\uB5F4\uB610\uB62C\uB648\uB664\uB680\uB69C\uB6B8\uB6D4\uB6F0\uB70C\uB728\uB744\uB760\uB77C\uB798\uB7B4\uB7D0\uB7EC\uB808\uB824\uB840\uB85C\uB878\uB894\uB8B0\uB8CC\uB8E8\uB904\uB920\uB93C\uB958\uB974\uB990\uB9AC\uB9C8\uB9E4\uBA00\uBA1C\uBA38\uBA54\uBA70\uBA8C\uBAA8\uBAC4\uBAE0\uBAFC\uBB18\uBB34\uBB50\uBB6C\uBB88\uBBA4\uBBC0\uBBDC\uBBF8\uBC14\uBC30\uBC4C\uBC68\uBC84\uBCA0\uBCBC\uBCD8\uBCF4\uBD10\uBD2C\uBD48\uBD64\uBD80\uBD9C\uBDB8\uBDD4\uBDF0\uBE0C\uBE28\uBE44\uBE60\uBE7C\uBE98\uBEB4\uBED0\uBEEC\uBF08\uBF24\uBF40\uBF5C\uBF78\uBF94\uBFB0\uBFCC\uBFE8\uC004\uC020\uC03C\uC058\uC074\uC090\uC0AC\uC0C8\uC0E4\uC100\uC11C\uC138\uC154\uC170\uC18C\uC1A8\uC1C4\uC1E0\uC1FC\uC218\uC234\uC250\uC26C\uC288\uC2A4\uC2C0\uC2DC\uC2F8\uC314\uC330\uC34C\uC368\uC384\uC3A0\uC3BC\uC3D8\uC3F4\uC410\uC42C\uC448\uC464\uC480\uC49C\uC4B8\uC4D4\uC4F0\uC50C\uC528\uC544\uC560\uC57C\uC598\uC5B4\uC5D0\uC5EC\uC608\uC624\uC640\uC65C\uC678\uC694\uC6B0\uC6CC\uC6E8\uC704\uC720\uC73C\uC758\uC774\uC790\uC7AC\uC7C8\uC7E4\uC800\uC81C\uC838\uC854\uC870\uC88C\uC8A8\uC8C4\uC8E0\uC8FC\uC918\uC934\uC950\uC96C\uC988\uC9A4\uC9C0\uC9DC\uC9F8\uCA14\uCA30\uCA4C\uCA68\uCA84\uCAA0\uCABC\uCAD8\uCAF4\uCB10\uCB2C\uCB48\uCB64\uCB80\uCB9C\uCBB8\uCBD4\uCBF0\uCC0C\uCC28\uCC44\uCC60\uCC7C\uCC98\uCCB4\uCCD0\uCCEC\uCD08\uCD24\uCD40\uCD5C\uCD78\uCD94\uCDB0\uCDCC\uCDE8\uCE04\uCE20\uCE3C\uCE58\uCE74\uCE90\uCEAC\uCEC8\uCEE4\uCF00\uCF1C\uCF38\uCF54\uCF70\uCF8C\uCFA8\uCFC4\uCFE0\uCFFC\uD018\uD034\uD050\uD06C\uD088\uD0A4\uD0C0\uD0DC\uD0F8\uD114\uD130\uD14C\uD168\uD184\uD1A0\uD1BC\uD1D8\uD1F4\uD210\uD22C\uD248\uD264\uD280\uD29C\uD2B8\uD2D4\uD2F0\uD30C\uD328\uD344\uD360\uD37C\uD398\uD3B4\uD3D0\uD3EC\uD408\uD424\uD440\uD45C\uD478\uD494\uD4B0\uD4CC\uD4E8\uD504\uD520\uD53C\uD558\uD574\uD590\uD5AC\uD5C8\uD5E4\uD600\uD61C\uD638\uD654\uD670\uD68C\uD6A8\uD6C4\uD6E0\uD6FC\uD718\uD734\uD750\uD76C\uD788]$/,
   ef = /^[\uAC01-\uAC1B\uAC1D-\uAC37\uAC39-\uAC53\uAC55-\uAC6F\uAC71-\uAC8B\uAC8D-\uACA7\uACA9-\uACC3\uACC5-\uACDF\uACE1-\uACFB\uACFD-\uAD17\uAD19-\uAD33\uAD35-\uAD4F\uAD51-\uAD6B\uAD6D-\uAD87\uAD89-\uADA3\uADA5-\uADBF\uADC1-\uADDB\uADDD-\uADF7\uADF9-\uAE13\uAE15-\uAE2F\uAE31-\uAE4B\uAE4D-\uAE67\uAE69-\uAE83\uAE85-\uAE9F\uAEA1-\uAEBB\uAEBD-\uAED7\uAED9-\uAEF3\uAEF5-\uAF0F\uAF11-\uAF2B\uAF2D-\uAF47\uAF49-\uAF63\uAF65-\uAF7F\uAF81-\uAF9B\uAF9D-\uAFB7\uAFB9-\uAFD3\uAFD5-\uAFEF\uAFF1-\uB00B\uB00D-\uB027\uB029-\uB043\uB045-\uB05F\uB061-\uB07B\uB07D-\uB097\uB099-\uB0B3\uB0B5-\uB0CF\uB0D1-\uB0EB\uB0ED-\uB107\uB109-\uB123\uB125-\uB13F\uB141-\uB15B\uB15D-\uB177\uB179-\uB193\uB195-\uB1AF\uB1B1-\uB1CB\uB1CD-\uB1E7\uB1E9-\uB203\uB205-\uB21F\uB221-\uB23B\uB23D-\uB257\uB259-\uB273\uB275-\uB28F\uB291-\uB2AB\uB2AD-\uB2C7\uB2C9-\uB2E3\uB2E5-\uB2FF\uB301-\uB31B\uB31D-\uB337\uB339-\uB353\uB355-\uB36F\uB371-\uB38B\uB38D-\uB3A7\uB3A9-\uB3C3\uB3C5-\uB3DF\uB3E1-\uB3FB\uB3FD-\uB417\uB419-\uB433\uB435-\uB44F\uB451-\uB46B\uB46D-\uB487\uB489-\uB4A3\uB4A5-\uB4BF\uB4C1-\uB4DB\uB4DD-\uB4F7\uB4F9-\uB513\uB515-\uB52F\uB531-\uB54B\uB54D-\uB567\uB569-\uB583\uB585-\uB59F\uB5A1-\uB5BB\uB5BD-\uB5D7\uB5D9-\uB5F3\uB5F5-\uB60F\uB611-\uB62B\uB62D-\uB647\uB649-\uB663\uB665-\uB67F\uB681-\uB69B\uB69D-\uB6B7\uB6B9-\uB6D3\uB6D5-\uB6EF\uB6F1-\uB70B\uB70D-\uB727\uB729-\uB743\uB745-\uB75F\uB761-\uB77B\uB77D-\uB797\uB799-\uB7B3\uB7B5-\uB7CF\uB7D1-\uB7EB\uB7ED-\uB807\uB809-\uB823\uB825-\uB83F\uB841-\uB85B\uB85D-\uB877\uB879-\uB893\uB895-\uB8AF\uB8B1-\uB8CB\uB8CD-\uB8E7\uB8E9-\uB903\uB905-\uB91F\uB921-\uB93B\uB93D-\uB957\uB959-\uB973\uB975-\uB98F\uB991-\uB9AB\uB9AD-\uB9C7\uB9C9-\uB9E3\uB9E5-\uB9FF\uBA01-\uBA1B\uBA1D-\uBA37\uBA39-\uBA53\uBA55-\uBA6F\uBA71-\uBA8B\uBA8D-\uBAA7\uBAA9-\uBAC3\uBAC5-\uBADF\uBAE1-\uBAFB\uBAFD-\uBB17\uBB19-\uBB33\uBB35-\uBB4F\uBB51-\uBB6B\uBB6D-\uBB87\uBB89-\uBBA3\uBBA5-\uBBBF\uBBC1-\uBBDB\uBBDD-\uBBF7\uBBF9-\uBC13\uBC15-\uBC2F\uBC31-\uBC4B\uBC4D-\uBC67\uBC69-\uBC83\uBC85-\uBC9F\uBCA1-\uBCBB\uBCBD-\uBCD7\uBCD9-\uBCF3\uBCF5-\uBD0F\uBD11-\uBD2B\uBD2D-\uBD47\uBD49-\uBD63\uBD65-\uBD7F\uBD81-\uBD9B\uBD9D-\uBDB7\uBDB9-\uBDD3\uBDD5-\uBDEF\uBDF1-\uBE0B\uBE0D-\uBE27\uBE29-\uBE43\uBE45-\uBE5F\uBE61-\uBE7B\uBE7D-\uBE97\uBE99-\uBEB3\uBEB5-\uBECF\uBED1-\uBEEB\uBEED-\uBF07\uBF09-\uBF23\uBF25-\uBF3F\uBF41-\uBF5B\uBF5D-\uBF77\uBF79-\uBF93\uBF95-\uBFAF\uBFB1-\uBFCB\uBFCD-\uBFE7\uBFE9-\uC003\uC005-\uC01F\uC021-\uC03B\uC03D-\uC057\uC059-\uC073\uC075-\uC08F\uC091-\uC0AB\uC0AD-\uC0C7\uC0C9-\uC0E3\uC0E5-\uC0FF\uC101-\uC11B\uC11D-\uC137\uC139-\uC153\uC155-\uC16F\uC171-\uC18B\uC18D-\uC1A7\uC1A9-\uC1C3\uC1C5-\uC1DF\uC1E1-\uC1FB\uC1FD-\uC217\uC219-\uC233\uC235-\uC24F\uC251-\uC26B\uC26D-\uC287\uC289-\uC2A3\uC2A5-\uC2BF\uC2C1-\uC2DB\uC2DD-\uC2F7\uC2F9-\uC313\uC315-\uC32F\uC331-\uC34B\uC34D-\uC367\uC369-\uC383\uC385-\uC39F\uC3A1-\uC3BB\uC3BD-\uC3D7\uC3D9-\uC3F3\uC3F5-\uC40F\uC411-\uC42B\uC42D-\uC447\uC449-\uC463\uC465-\uC47F\uC481-\uC49B\uC49D-\uC4B7\uC4B9-\uC4D3\uC4D5-\uC4EF\uC4F1-\uC50B\uC50D-\uC527\uC529-\uC543\uC545-\uC55F\uC561-\uC57B\uC57D-\uC597\uC599-\uC5B3\uC5B5-\uC5CF\uC5D1-\uC5EB\uC5ED-\uC607\uC609-\uC623\uC625-\uC63F\uC641-\uC65B\uC65D-\uC677\uC679-\uC693\uC695-\uC6AF\uC6B1-\uC6CB\uC6CD-\uC6E7\uC6E9-\uC703\uC705-\uC71F\uC721-\uC73B\uC73D-\uC757\uC759-\uC773\uC775-\uC78F\uC791-\uC7AB\uC7AD-\uC7C7\uC7C9-\uC7E3\uC7E5-\uC7FF\uC801-\uC81B\uC81D-\uC837\uC839-\uC853\uC855-\uC86F\uC871-\uC88B\uC88D-\uC8A7\uC8A9-\uC8C3\uC8C5-\uC8DF\uC8E1-\uC8FB\uC8FD-\uC917\uC919-\uC933\uC935-\uC94F\uC951-\uC96B\uC96D-\uC987\uC989-\uC9A3\uC9A5-\uC9BF\uC9C1-\uC9DB\uC9DD-\uC9F7\uC9F9-\uCA13\uCA15-\uCA2F\uCA31-\uCA4B\uCA4D-\uCA67\uCA69-\uCA83\uCA85-\uCA9F\uCAA1-\uCABB\uCABD-\uCAD7\uCAD9-\uCAF3\uCAF5-\uCB0F\uCB11-\uCB2B\uCB2D-\uCB47\uCB49-\uCB63\uCB65-\uCB7F\uCB81-\uCB9B\uCB9D-\uCBB7\uCBB9-\uCBD3\uCBD5-\uCBEF\uCBF1-\uCC0B\uCC0D-\uCC27\uCC29-\uCC43\uCC45-\uCC5F\uCC61-\uCC7B\uCC7D-\uCC97\uCC99-\uCCB3\uCCB5-\uCCCF\uCCD1-\uCCEB\uCCED-\uCD07\uCD09-\uCD23\uCD25-\uCD3F\uCD41-\uCD5B\uCD5D-\uCD77\uCD79-\uCD93\uCD95-\uCDAF\uCDB1-\uCDCB\uCDCD-\uCDE7\uCDE9-\uCE03\uCE05-\uCE1F\uCE21-\uCE3B\uCE3D-\uCE57\uCE59-\uCE73\uCE75-\uCE8F\uCE91-\uCEAB\uCEAD-\uCEC7\uCEC9-\uCEE3\uCEE5-\uCEFF\uCF01-\uCF1B\uCF1D-\uCF37\uCF39-\uCF53\uCF55-\uCF6F\uCF71-\uCF8B\uCF8D-\uCFA7\uCFA9-\uCFC3\uCFC5-\uCFDF\uCFE1-\uCFFB\uCFFD-\uD017\uD019-\uD033\uD035-\uD04F\uD051-\uD06B\uD06D-\uD087\uD089-\uD0A3\uD0A5-\uD0BF\uD0C1-\uD0DB\uD0DD-\uD0F7\uD0F9-\uD113\uD115-\uD12F\uD131-\uD14B\uD14D-\uD167\uD169-\uD183\uD185-\uD19F\uD1A1-\uD1BB\uD1BD-\uD1D7\uD1D9-\uD1F3\uD1F5-\uD20F\uD211-\uD22B\uD22D-\uD247\uD249-\uD263\uD265-\uD27F\uD281-\uD29B\uD29D-\uD2B7\uD2B9-\uD2D3\uD2D5-\uD2EF\uD2F1-\uD30B\uD30D-\uD327\uD329-\uD343\uD345-\uD35F\uD361-\uD37B\uD37D-\uD397\uD399-\uD3B3\uD3B5-\uD3CF\uD3D1-\uD3EB\uD3ED-\uD407\uD409-\uD423\uD425-\uD43F\uD441-\uD45B\uD45D-\uD477\uD479-\uD493\uD495-\uD4AF\uD4B1-\uD4CB\uD4CD-\uD4E7\uD4E9-\uD503\uD505-\uD51F\uD521-\uD53B\uD53D-\uD557\uD559-\uD573\uD575-\uD58F\uD591-\uD5AB\uD5AD-\uD5C7\uD5C9-\uD5E3\uD5E5-\uD5FF\uD601-\uD61B\uD61D-\uD637\uD639-\uD653\uD655-\uD66F\uD671-\uD68B\uD68D-\uD6A7\uD6A9-\uD6C3\uD6C5-\uD6DF\uD6E1-\uD6FB\uD6FD-\uD717\uD719-\uD733\uD735-\uD74F\uD751-\uD76B\uD76D-\uD787\uD789-\uD7A3]$/,
   eC = /^(?:[\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u2388\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2605\u2607-\u2612\u2614-\u2685\u2690-\u2705\u2708-\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763-\u2767\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDD0F\uDD2F\uDD6C-\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDAD-\uDDE5\uDE01-\uDE0F\uDE1A\uDE2F\uDE32-\uDE3A\uDE3C-\uDE3F\uDE49-\uDFFA]|\uD83D[\uDC00-\uDD3D\uDD46-\uDE4F\uDE80-\uDEFF\uDF74-\uDF7F\uDFD5-\uDFFF]|\uD83E[\uDC0C-\uDC0F\uDC48-\uDC4F\uDC5A-\uDC5F\uDC88-\uDC8F\uDCAE-\uDCFF\uDD0C-\uDD3A\uDD3C-\uDD45\uDD47-\uDEFF]|\uD83F[\uDC00-\uDFFD])$/,
   eh = (e, u) => {
    var t = n.Any;
    return -1 !== e.search(ei) && (t |= n.Extend), 8205 === u && (t |= n.ZWJ), u >= 127462 && u <= 127487 && (t |= n.RI), -1 !== e.search(eo) && (t |= n.Prepend), -1 !== e.search(ea) && (t |= n.SpacingMark), -1 !== e.search(es) && (t |= n.L), -1 !== e.search(el) && (t |= n.V), -1 !== e.search(ec) && (t |= n.T), -1 !== e.search(eD) && (t |= n.LV), -1 !== e.search(ef) && (t |= n.LVT), -1 !== e.search(eC) && (t |= n.ExtPict), t
   },
   ed = [
    [n.L, n.L | n.V | n.LV | n.LVT],
    [n.LV | n.V, n.V | n.T],
    [n.LVT | n.T, n.T],
    [n.Any, n.Extend | n.ZWJ],
    [n.Any, n.SpacingMark],
    [n.Prepend, n.Any],
    [n.ZWJ, n.ExtPict],
    [n.RI, n.RI]
   ],
   ep = /(?:[\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u2388\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2605\u2607-\u2612\u2614-\u2685\u2690-\u2705\u2708-\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763-\u2767\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDD0F\uDD2F\uDD6C-\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDAD-\uDDE5\uDE01-\uDE0F\uDE1A\uDE2F\uDE32-\uDE3A\uDE3C-\uDE3F\uDE49-\uDFFA]|\uD83D[\uDC00-\uDD3D\uDD46-\uDE4F\uDE80-\uDEFF\uDF74-\uDF7F\uDFD5-\uDFFF]|\uD83E[\uDC0C-\uDC0F\uDC48-\uDC4F\uDC5A-\uDC5F\uDC88-\uDC8F\uDCAE-\uDCFF\uDD0C-\uDD3A\uDD3C-\uDD45\uDD47-\uDEFF]|\uD83F[\uDC00-\uDFFD])(?:[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0898-\u089F\u08CA-\u08E1\u08E3-\u0902\u093A\u093C\u0941-\u0948\u094D\u0951-\u0957\u0962\u0963\u0981\u09BC\u09BE\u09C1-\u09C4\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01\u0A02\u0A3C\u0A41\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81\u0A82\u0ABC\u0AC1-\u0AC5\u0AC7\u0AC8\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01\u0B3C\u0B3E\u0B3F\u0B41-\u0B44\u0B4D\u0B55-\u0B57\u0B62\u0B63\u0B82\u0BBE\u0BC0\u0BCD\u0BD7\u0C00\u0C04\u0C3C\u0C3E-\u0C40\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81\u0CBC\u0CBF\u0CC2\u0CC6\u0CCC\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D00\u0D01\u0D3B\u0D3C\u0D3E\u0D41-\u0D44\u0D4D\u0D57\u0D62\u0D63\u0D81\u0DCA\u0DCF\u0DD2-\u0DD4\u0DD6\u0DDF\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F71-\u0F7E\u0F80-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102D-\u1030\u1032-\u1037\u1039\u103A\u103D\u103E\u1058\u1059\u105E-\u1060\u1071-\u1074\u1082\u1085\u1086\u108D\u109D\u135D-\u135F\u1712-\u1714\u1732\u1733\u1752\u1753\u1772\u1773\u17B4\u17B5\u17B7-\u17BD\u17C6\u17C9-\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u1922\u1927\u1928\u1932\u1939-\u193B\u1A17\u1A18\u1A1B\u1A56\u1A58-\u1A5E\u1A60\u1A62\u1A65-\u1A6C\u1A73-\u1A7C\u1A7F\u1AB0-\u1ACE\u1B00-\u1B03\u1B34-\u1B3A\u1B3C\u1B42\u1B6B-\u1B73\u1B80\u1B81\u1BA2-\u1BA5\u1BA8\u1BA9\u1BAB-\u1BAD\u1BE6\u1BE8\u1BE9\u1BED\u1BEF-\u1BF1\u1C2C-\u1C33\u1C36\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE0\u1CE2-\u1CE8\u1CED\u1CF4\u1CF8\u1CF9\u1DC0-\u1DFF\u200C\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA825\uA826\uA82C\uA8C4\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA951\uA980-\uA982\uA9B3\uA9B6-\uA9B9\uA9BC\uA9BD\uA9E5\uAA29-\uAA2E\uAA31\uAA32\uAA35\uAA36\uAA43\uAA4C\uAA7C\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEC\uAAED\uAAF6\uABE5\uABE8\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\uFF9E\uFF9F]|\uD800[\uDDFD\uDEE0\uDF76-\uDF7A]|\uD802[\uDE01-\uDE03\uDE05\uDE06\uDE0C-\uDE0F\uDE38-\uDE3A\uDE3F\uDEE5\uDEE6]|\uD803[\uDD24-\uDD27\uDEAB\uDEAC\uDEFD-\uDEFF\uDF46-\uDF50\uDF82-\uDF85]|\uD804[\uDC01\uDC38-\uDC46\uDC70\uDC73\uDC74\uDC7F-\uDC81\uDCB3-\uDCB6\uDCB9\uDCBA\uDCC2\uDD00-\uDD02\uDD27-\uDD2B\uDD2D-\uDD34\uDD73\uDD80\uDD81\uDDB6-\uDDBE\uDDC9-\uDDCC\uDDCF\uDE2F-\uDE31\uDE34\uDE36\uDE37\uDE3E\uDE41\uDEDF\uDEE3-\uDEEA\uDF00\uDF01\uDF3B\uDF3C\uDF3E\uDF40\uDF57\uDF66-\uDF6C\uDF70-\uDF74]|\uD805[\uDC38-\uDC3F\uDC42-\uDC44\uDC46\uDC5E\uDCB0\uDCB3-\uDCB8\uDCBA\uDCBD\uDCBF\uDCC0\uDCC2\uDCC3\uDDAF\uDDB2-\uDDB5\uDDBC\uDDBD\uDDBF\uDDC0\uDDDC\uDDDD\uDE33-\uDE3A\uDE3D\uDE3F\uDE40\uDEAB\uDEAD\uDEB0-\uDEB5\uDEB7\uDF1D-\uDF1F\uDF22-\uDF25\uDF27-\uDF2B]|\uD806[\uDC2F-\uDC37\uDC39\uDC3A\uDD30\uDD3B\uDD3C\uDD3E\uDD43\uDDD4-\uDDD7\uDDDA\uDDDB\uDDE0\uDE01-\uDE0A\uDE33-\uDE38\uDE3B-\uDE3E\uDE47\uDE51-\uDE56\uDE59-\uDE5B\uDE8A-\uDE96\uDE98\uDE99]|\uD807[\uDC30-\uDC36\uDC38-\uDC3D\uDC3F\uDC92-\uDCA7\uDCAA-\uDCB0\uDCB2\uDCB3\uDCB5\uDCB6\uDD31-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD45\uDD47\uDD90\uDD91\uDD95\uDD97\uDEF3\uDEF4\uDF00\uDF01\uDF36-\uDF3A\uDF40\uDF42]|\uD80D[\uDC40\uDC47-\uDC55]|\uD81A[\uDEF0-\uDEF4\uDF30-\uDF36]|\uD81B[\uDF4F\uDF8F-\uDF92\uDFE4]|\uD82F[\uDC9D\uDC9E]|\uD833[\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD65\uDD67-\uDD69\uDD6E-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC8F\uDD30-\uDD36\uDEAE\uDEEC-\uDEEF]|\uD839[\uDCEC-\uDCEF]|\uD83A[\uDCD0-\uDCD6\uDD44-\uDD4A]|\uD83C[\uDFFB-\uDFFF]|\uDB40[\uDC20-\uDC7F\uDD00-\uDDEF])*\u200D$/,
   eB = e => -1 !== e.search(ep),
   eg = /(?:\uD83C[\uDDE6-\uDDFF])+$/g,
   eA = e => {
    var u = e.match(eg);
    return null !== u && u[0].length / 2 % 2 == 1
   };

  function ev(e, u) {
   var t = Object.keys(e);
   if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    u && (r = r.filter(function(u) {
     return Object.getOwnPropertyDescriptor(e, u).enumerable
    })), t.push.apply(t, r)
   }
   return t
  }

  function eF(e) {
   for (var u = 1; u < arguments.length; u++) {
    var t = null != arguments[u] ? arguments[u] : {};
    u % 2 ? ev(Object(t), !0).forEach(function(u) {
     g(e, u, t[u])
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ev(Object(t)).forEach(function(u) {
     Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(t, u))
    })
   }
   return e
  }
  var eE = eF(eF(eF(eF({}, {
    transform(e, u) {
     e.children = (0, i.T)(e.children);
     var t = e.selection && (0, i.T)(e.selection);
     try {
      t = ((e, u, t) => {
       switch (t.type) {
        case "insert_node":
         var {
          path: r, node: n
         } = t, i = P.parent(e, r), o = r[r.length - 1];
         if (o > i.children.length) throw Error('Cannot apply an "insert_node" operation at path ['.concat(r, "] because the destination is past the end of the node."));
         if (i.children.splice(o, 0, n), u)
          for (var [a, s] of b.points(u)) u[s] = I.transform(a, t);
         break;
        case "insert_text":
         var {
          path: l, offset: c, text: D
         } = t;
         if (0 === D.length) break;
         var f = P.leaf(e, l),
          C = f.text.slice(0, c),
          h = f.text.slice(c);
         if (f.text = C + D + h, u)
          for (var [d, B] of b.points(u)) u[B] = I.transform(d, t);
         break;
        case "merge_node":
         var {
          path: g
         } = t, A = P.get(e, g), F = p.previous(g), E = P.get(e, F), m = P.parent(e, g), y = g[g.length - 1];
         if (J.isText(A) && J.isText(E)) E.text += A.text;
         else if (J.isText(A) || J.isText(E)) throw Error('Cannot apply a "merge_node" operation at path ['.concat(g, "] to nodes of different interfaces: ").concat(L.stringify(A), " ").concat(L.stringify(E)));
         else E.children.push(...A.children);
         if (m.children.splice(y, 1), u)
          for (var [w, O] of b.points(u)) u[O] = I.transform(w, t);
         break;
        case "move_node":
         var {
          path: x, newPath: k
         } = t;
         if (p.isAncestor(x, k)) throw Error("Cannot move a path [".concat(x, "] to new path [").concat(k, "] because the destination is inside itself."));
         var j = P.get(e, x),
          _ = P.parent(e, x),
          N = x[x.length - 1];
         _.children.splice(N, 1);
         var S = p.transform(x, t),
          R = P.get(e, p.parent(S)),
          z = S[S.length - 1];
         if (R.children.splice(z, 0, j), u)
          for (var [T, q] of b.points(u)) u[q] = I.transform(T, t);
         break;
        case "remove_node":
         var {
          path: $
         } = t, M = $[$.length - 1];
         if (P.parent(e, $).children.splice(M, 1), u)
          for (var [V, W] of b.points(u)) {
           var U = I.transform(V, t);
           if (null != u && null != U) u[W] = U;
           else {
            var G = void 0,
             Z = void 0;
            for (var [Q, K] of P.texts(e))
             if (-1 === p.compare(K, $)) G = [Q, K];
             else {
              Z = [Q, K];
              break
             } var H = !1;
            G && Z && (H = p.equals(Z[1], $) ? !p.hasPrevious(Z[1]) : p.common(G[1], $).length < p.common(Z[1], $).length), G && !H ? (V.path = G[1], V.offset = G[0].text.length) : Z ? (V.path = Z[1], V.offset = 0) : u = null
           }
          }
         break;
        case "remove_text":
         var {
          path: X, offset: Y, text: ee
         } = t;
         if (0 === ee.length) break;
         var eu = P.leaf(e, X),
          et = eu.text.slice(0, Y),
          er = eu.text.slice(Y + ee.length);
         if (eu.text = et + er, u)
          for (var [en, ei] of b.points(u)) u[ei] = I.transform(en, t);
         break;
        case "set_node":
         var {
          path: eo, properties: ea, newProperties: es
         } = t;
         if (0 === eo.length) throw Error("Cannot set properties on the root node!");
         var el = P.get(e, eo);
         for (var ec in es) {
          if ("children" === ec || "text" === ec) throw Error('Cannot set the "'.concat(ec, '" property of nodes!'));
          var eD = es[ec];
          null == eD ? delete el[ec] : el[ec] = eD
         }
         for (var ef in ea) es.hasOwnProperty(ef) || delete el[ef];
         break;
        case "set_selection":
         var {
          newProperties: eC
         } = t;
         if (null == eC) u = eC;
         else {
          if (null == u) {
           if (!b.isRange(eC)) throw Error('Cannot apply an incomplete "set_selection" operation properties '.concat(L.stringify(eC), " when there is no current selection."));
           u = v({}, eC)
          }
          for (var eh in eC) {
           var ed = eC[eh];
           if (null == ed) {
            if ("anchor" === eh || "focus" === eh) throw Error('Cannot remove the "'.concat(eh, '" selection property'));
            delete u[eh]
           } else u[eh] = ed
          }
         }
         break;
        case "split_node":
         var ep, {
          path: eB,
          position: eg,
          properties: eA
         } = t;
         if (0 === eB.length) throw Error('Cannot apply a "split_node" operation at path ['.concat(eB, "] because the root node cannot be split."));
         var ev = P.get(e, eB),
          eF = P.parent(e, eB),
          eE = eB[eB.length - 1];
         if (J.isText(ev)) {
          var em = ev.text.slice(0, eg),
           ey = ev.text.slice(eg);
          ev.text = em, ep = v(v({}, eA), {}, {
           text: ey
          })
         } else {
          var eb = ev.children.slice(0, eg),
           ew = ev.children.slice(eg);
          ev.children = eb, ep = v(v({}, eA), {}, {
           children: ew
          })
         }
         if (eF.children.splice(eE + 1, 0, ep), u)
          for (var [eO, ex] of b.points(u)) u[ex] = I.transform(eO, t)
       }
       return u
      })(e, t, u)
     } finally {
      e.children = (0, i.w)(e.children), t ? e.selection = (0, i.p)(t) ? (0, i.w)(t) : t : e.selection = null
     }
    }
   }), {
    insertNodes(e, u, t) {
     e.insertNodes(u, t)
    },
    liftNodes(e, u) {
     e.liftNodes(u)
    },
    mergeNodes(e, u) {
     e.mergeNodes(u)
    },
    moveNodes(e, u) {
     e.moveNodes(u)
    },
    removeNodes(e, u) {
     e.removeNodes(u)
    },
    setNodes(e, u, t) {
     e.setNodes(u, t)
    },
    splitNodes(e, u) {
     e.splitNodes(u)
    },
    unsetNodes(e, u, t) {
     e.unsetNodes(u, t)
    },
    unwrapNodes(e, u) {
     e.unwrapNodes(u)
    },
    wrapNodes(e, u, t) {
     e.wrapNodes(u, t)
    }
   }), {
    collapse(e, u) {
     e.collapse(u)
    },
    deselect(e) {
     e.deselect()
    },
    move(e, u) {
     e.move(u)
    },
    select(e, u) {
     e.select(u)
    },
    setPoint(e, u, t) {
     e.setPoint(u, t)
    },
    setSelection(e, u) {
     e.setSelection(u)
    }
   }), {
    delete(e, u) {
     e.delete(u)
    },
    insertFragment(e, u, t) {
     e.insertFragment(u, t)
    },
    insertText(e, u) {
     var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
     z.withoutNormalizing(e, () => {
      var {
       voids: r = !1
      } = t, {
       at: n = G(e)
      } = t;
      if (p.isPath(n) && (n = z.range(e, n)), b.isRange(n))
       if (b.isCollapsed(n)) n = n.anchor;
       else {
        var i = b.end(n);
        if (!r && z.void(e, {
          at: i
         })) return;
        var o = b.start(n),
         a = z.pointRef(e, o),
         s = z.pointRef(e, i);
        eE.delete(e, {
         at: n,
         voids: r
        });
        var l = a.unref(),
         c = s.unref();
        n = l || c, eE.setSelection(e, {
         anchor: n,
         focus: n
        })
       } if (!(!r && z.void(e, {
        at: n
       }) || z.elementReadOnly(e, {
        at: n
       }))) {
       var {
        path: D,
        offset: f
       } = n;
       u.length > 0 && e.apply({
        type: "insert_text",
        path: D,
        offset: f,
        text: u
       })
      }
     })
    }
   }),
   em = function(e) {
    var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
     {
      voids: t = !1,
      mode: r = "lowest",
      at: n = e.selection,
      match: i
     } = u;
    if (n) {
     var o = z.path(e, n);
     for (var [a, s] of z.levels(e, {
       at: o,
       voids: t,
       match: i,
       reverse: "lowest" === r
      }))
      if (!J.isText(a)) {
       if (b.isRange(n)) {
        if (p.isAncestor(s, n.anchor.path) && p.isAncestor(s, n.focus.path)) return [a, s]
       } else if (!p.equals(o, s)) return [a, s]
      }
    }
   };

  function ey(e, u) {
   var t = Object.keys(e);
   if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    u && (r = r.filter(function(u) {
     return Object.getOwnPropertyDescriptor(e, u).enumerable
    })), t.push.apply(t, r)
   }
   return t
  }

  function eb(e) {
   for (var u = 1; u < arguments.length; u++) {
    var t = null != arguments[u] ? arguments[u] : {};
    u % 2 ? ey(Object(t), !0).forEach(function(u) {
     g(e, u, t[u])
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ey(Object(t)).forEach(function(u) {
     Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(t, u))
    })
   }
   return e
  }

  function ew(e, u) {
   var t = Object.keys(e);
   if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    u && (r = r.filter(function(u) {
     return Object.getOwnPropertyDescriptor(e, u).enumerable
    })), t.push.apply(t, r)
   }
   return t
  }

  function eO(e) {
   for (var u = 1; u < arguments.length; u++) {
    var t = null != arguments[u] ? arguments[u] : {};
    u % 2 ? ew(Object(t), !0).forEach(function(u) {
     g(e, u, t[u])
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ew(Object(t)).forEach(function(u) {
     Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(t, u))
    })
   }
   return e
  }
  var ex = function(e, u) {
   var t, r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    n = z.point(e, u, {
     edge: "end"
    }),
    i = z.end(e, []),
    {
     distance: o = 1
    } = r,
    a = 0;
   for (var s of z.positions(e, eO(eO({}, r), {}, {
     at: {
      anchor: n,
      focus: i
     }
    }))) {
    if (a > o) break;
    0 !== a && (t = s), a++
   }
   return t
  };

  function ek(e, u) {
   var t = Object.keys(e);
   if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    u && (r = r.filter(function(u) {
     return Object.getOwnPropertyDescriptor(e, u).enumerable
    })), t.push.apply(t, r)
   }
   return t
  }

  function ej(e) {
   for (var u = 1; u < arguments.length; u++) {
    var t = null != arguments[u] ? arguments[u] : {};
    u % 2 ? ek(Object(t), !0).forEach(function(u) {
     g(e, u, t[u])
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ek(Object(t)).forEach(function(u) {
     Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(t, u))
    })
   }
   return e
  }
  var eP = function(e, u) {
    var t, r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
     n = z.start(e, []),
     i = z.point(e, u, {
      edge: "start"
     }),
     {
      distance: o = 1
     } = r,
     a = 0;
    for (var s of z.positions(e, ej(ej({}, r), {}, {
      at: {
       anchor: n,
       focus: i
      },
      reverse: !0
     }))) {
     if (a > o) break;
     0 !== a && (t = s), a++
    }
    return t
   },
   e_ = function(e) {
    var {
     direction: u = "forward"
    } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, {
     selection: t
    } = e;
    t && b.isExpanded(t) && eE.delete(e, {
     reverse: "backward" === u
    })
   };

  function eN(e, u) {
   var t = Object.keys(e);
   if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    u && (r = r.filter(function(u) {
     return Object.getOwnPropertyDescriptor(e, u).enumerable
    })), t.push.apply(t, r)
   }
   return t
  }

  function eS(e) {
   for (var u = 1; u < arguments.length; u++) {
    var t = null != arguments[u] ? arguments[u] : {};
    u % 2 ? eN(Object(t), !0).forEach(function(u) {
     g(e, u, t[u])
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : eN(Object(t)).forEach(function(u) {
     Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(t, u))
    })
   }
   return e
  }
  var eR = function(e) {
   var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
   return z.above(e, eS(eS({}, u), {}, {
    match: u => O.isElement(u) && z.isElementReadOnly(e, u)
   }))
  };

  function ez(e, u) {
   var t = Object.keys(e);
   if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    u && (r = r.filter(function(u) {
     return Object.getOwnPropertyDescriptor(e, u).enumerable
    })), t.push.apply(t, r)
   }
   return t
  }

  function eT(e) {
   for (var u = 1; u < arguments.length; u++) {
    var t = null != arguments[u] ? arguments[u] : {};
    u % 2 ? ez(Object(t), !0).forEach(function(u) {
     g(e, u, t[u])
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ez(Object(t)).forEach(function(u) {
     Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(t, u))
    })
   }
   return e
  }
  var eq = function(e) {
   var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
   return z.above(e, eT(eT({}, u), {}, {
    match: u => O.isElement(u) && z.isVoid(e, u)
   }))
  };

  function eI(e, u) {
   var t = Object.keys(e);
   if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    u && (r = r.filter(function(u) {
     return Object.getOwnPropertyDescriptor(e, u).enumerable
    })), t.push.apply(t, r)
   }
   return t
  }
  var e$ = function(e, u) {
    var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
     {
      selection: r,
      marks: n
     } = e;
    if (r) {
     if (n) {
      var i = function(e) {
       for (var u = 1; u < arguments.length; u++) {
        var t = null != arguments[u] ? arguments[u] : {};
        u % 2 ? eI(Object(t), !0).forEach(function(u) {
         g(e, u, t[u])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : eI(Object(t)).forEach(function(u) {
         Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(t, u))
        })
       }
       return e
      }({
       text: u
      }, n);
      eE.insertNodes(e, i, {
       at: t.at,
       voids: t.voids
      })
     } else eE.insertText(e, u, t);
     e.marks = null
    }
   },
   eL = function(e, u) {
    var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
     r = z.path(e, u, t);
    return [P.leaf(e, r), r]
   },
   eM = ["text"],
   eV = ["text"],
   eW = function(e) {
    var {
     marks: u,
     selection: t
    } = e;
    if (!t) return null;
    var {
     anchor: r,
     focus: n
    } = t;
    if (u) return u;
    if (b.isExpanded(t)) {
     if (z.isEnd(e, r, r.path)) {
      var i = z.after(e, r);
      i && (r = i)
     }
     var [o] = z.nodes(e, {
      match: J.isText,
      at: {
       anchor: r,
       focus: n
      }
     });
     if (!o) return {};
     var [a] = o;
     return E(a, eM)
    }
    var {
     path: s
    } = r, [l] = z.leaf(e, s);
    if (0 === r.offset) {
     var c = z.previous(e, {
      at: s,
      match: J.isText
     });
     if (!z.above(e, {
       match: u => O.isElement(u) && z.isVoid(e, u) && e.markableVoid(u)
      })) {
      var D = z.above(e, {
       match: u => O.isElement(u) && z.isBlock(e, u)
      });
      if (c && D) {
       var [f, C] = c, [, h] = D;
       p.isAncestor(h, C) && (l = f)
      }
     }
    }
    return E(l, eV)
   },
   eU = function(e) {
    var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
     {
      mode: t = "lowest",
      voids: r = !1
     } = u,
     {
      match: n,
      at: i = e.selection
     } = u;
    if (i) {
     var o = z.after(e, i, {
      voids: r
     });
     if (o) {
      var [, a] = z.last(e, []), s = [o.path, a];
      if (p.isPath(i) && 0 === i.length) throw Error("Cannot get the next node from the root node!");
      if (null == n)
       if (p.isPath(i)) {
        var [l] = z.parent(e, i);
        n = e => l.children.includes(e)
       } else n = () => !0;
      var [c] = z.nodes(e, {
       at: s,
       match: n,
       mode: t,
       voids: r
      });
      return c
     }
    }
   },
   eJ = function(e, u) {
    var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
     r = z.path(e, u, t);
    return [P.get(e, r), r]
   },
   eG = function(e) {
    var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
     {
      force: t = !1,
      operation: r
     } = u,
     n = e => l.get(e) || [],
     i = e => {
      var u = n(e).pop(),
       t = u.join(",");
      return (c.get(e) || new Set).delete(t), u
     };
    if (z.isNormalizing(e)) {
     if (t) {
      var o = Array.from(P.nodes(e), e => {
        var [, u] = e;
        return u
       }),
       a = new Set(o.map(e => e.join(",")));
      l.set(e, o), c.set(e, a)
     }
     0 !== n(e).length && z.withoutNormalizing(e, () => {
      for (var u of n(e))
       if (P.has(e, u)) {
        var t = z.node(e, u),
         [o, a] = t;
        O.isElement(o) && 0 === o.children.length && e.normalizeNode(t, {
         operation: r
        })
       } for (var s = n(e), l = s.length, c = 0; 0 !== s.length;) {
       if (!e.shouldNormalize({
         dirtyPaths: s,
         iteration: c,
         initialDirtyPathsLength: l,
         operation: r
        })) return;
       var D = i(e);
       if (P.has(e, D)) {
        var f = z.node(e, D);
        e.normalizeNode(f, {
         operation: r
        })
       }
       c++, s = n(e)
      }
     })
    }
   },
   eZ = function(e, u) {
    var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
     r = z.path(e, u, t),
     n = p.parent(r);
    return z.node(e, n)
   },
   eQ = function(e, u) {
    var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
     {
      affinity: r = "forward"
     } = t,
     n = {
      current: u,
      affinity: r,
      unref() {
       var {
        current: u
       } = n;
       return z.pathRefs(e).delete(n), n.current = null, u
      }
     };
    return z.pathRefs(e).add(n), n
   },
   eK = function(e, u) {
    var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
     {
      depth: r,
      edge: n
     } = t;
    if (p.isPath(u)) {
     if ("start" === n) {
      var [, i] = P.first(e, u);
      u = i
     } else if ("end" === n) {
      var [, o] = P.last(e, u);
      u = o
     }
    }
    return b.isRange(u) && (u = "start" === n ? b.start(u) : "end" === n ? b.end(u) : p.common(u.anchor.path, u.focus.path)), I.isPoint(u) && (u = u.path), null != r && (u = u.slice(0, r)), u
   },
   eH = function(e, u) {
    var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
     {
      affinity: r = "forward"
     } = t,
     n = {
      current: u,
      affinity: r,
      unref() {
       var {
        current: u
       } = n;
       return z.pointRefs(e).delete(n), n.current = null, u
      }
     };
    return z.pointRefs(e).add(n), n
   },
   eX = function(e, u) {
    var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
     {
      edge: r = "start"
     } = t;
    if (p.isPath(u)) {
     if ("end" === r) {
      var n, [, i] = P.last(e, u);
      n = i
     } else {
      var [, o] = P.first(e, u);
      n = o
     }
     var a = P.get(e, n);
     if (!J.isText(a)) throw Error("Cannot get the ".concat(r, " point in the node at path [").concat(u, "] because it has no ").concat(r, " text node."));
     return {
      path: n,
      offset: "end" === r ? a.text.length : 0
     }
    }
    if (b.isRange(u)) {
     var [s, l] = b.edges(u);
     return "start" === r ? s : l
    }
    return u
   },
   eY = function(e) {
    var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
     {
      mode: t = "lowest",
      voids: r = !1
     } = u,
     {
      match: n,
      at: i = e.selection
     } = u;
    if (i) {
     var o = z.before(e, i, {
      voids: r
     });
     if (o) {
      var [, a] = z.first(e, []), s = [o.path, a];
      if (p.isPath(i) && 0 === i.length) throw Error("Cannot get the previous node from the root node!");
      if (null == n)
       if (p.isPath(i)) {
        var [l] = z.parent(e, i);
        n = e => l.children.includes(e)
       } else n = () => !0;
      var [c] = z.nodes(e, {
       reverse: !0,
       at: s,
       match: n,
       mode: t,
       voids: r
      });
      return c
     }
    }
   },
   e0 = function(e, u) {
    var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
     {
      affinity: r = "forward"
     } = t,
     n = {
      current: u,
      affinity: r,
      unref() {
       var {
        current: u
       } = n;
       return z.rangeRefs(e).delete(n), n.current = null, u
      }
     };
    return z.rangeRefs(e).add(n), n
   };

  function e1(e, u) {
   var t = Object.keys(e);
   if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    u && (r = r.filter(function(u) {
     return Object.getOwnPropertyDescriptor(e, u).enumerable
    })), t.push.apply(t, r)
   }
   return t
  }
  var e3 = function(e, u) {
    var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
     {
      voids: r = !1
     } = t,
     n = z.range(e, u),
     [i, o] = b.edges(n),
     a = "";
    for (var [s, l] of z.nodes(e, {
      at: n,
      match: J.isText,
      voids: r
     })) {
     var c = s.text;
     p.equals(l, o.path) && (c = c.slice(0, o.offset)), p.equals(l, i.path) && (c = c.slice(i.offset)), a += c
    }
    return a
   },
   e2 = function(e, u) {
    var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
     {
      voids: r = !1
     } = t,
     [n, i] = b.edges(u);
    if (0 !== n.offset || 0 !== i.offset || b.isCollapsed(u) || p.hasPrevious(i.path)) return u;
    var o = z.above(e, {
      at: i,
      match: u => O.isElement(u) && z.isBlock(e, u),
      voids: r
     }),
     a = o ? o[1] : [],
     s = {
      anchor: z.start(e, n),
      focus: i
     },
     l = !0;
    for (var [c, D] of z.nodes(e, {
      at: s,
      match: J.isText,
      reverse: !0,
      voids: r
     })) {
     if (l) {
      l = !1;
      continue
     }
     if ("" !== c.text || p.isBefore(D, a)) {
      i = {
       path: D,
       offset: c.text.length
      };
      break
     }
    }
    return {
     anchor: n,
     focus: i
    }
   },
   e8 = function(e) {
    var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    z.withoutNormalizing(e, () => {
     var t, r, n, {
       reverse: i = !1,
       unit: o = "character",
       distance: a = 1,
       voids: s = !1
      } = u,
      {
       at: l = e.selection,
       hanging: c = !1
      } = u;
     if (l) {
      var D = !1;
      if (b.isRange(l) && b.isCollapsed(l) && (D = !0, l = l.anchor), I.isPoint(l)) {
       var f = z.void(e, {
        at: l,
        mode: "highest"
       });
       if (!s && f) {
        var [, C] = f;
        l = C
       } else {
        var h = {
          unit: o,
          distance: a
         },
         d = i ? z.before(e, l, h) || z.start(e, []) : z.after(e, l, h) || z.end(e, []);
        l = {
         anchor: l,
         focus: d
        }, c = !0
       }
      }
      if (p.isPath(l)) return void eE.removeNodes(e, {
       at: l,
       voids: s
      });
      if (!b.isCollapsed(l)) {
       if (!c) {
        var [, B] = b.edges(l), g = z.end(e, []);
        I.equals(B, g) || (l = z.unhangRange(e, l, {
         voids: s
        }))
       }
       var [A, v] = b.edges(l), F = z.above(e, {
        match: u => O.isElement(u) && z.isBlock(e, u),
        at: A,
        voids: s
       }), E = z.above(e, {
        match: u => O.isElement(u) && z.isBlock(e, u),
        at: v,
        voids: s
       }), m = F && E && !p.equals(F[1], E[1]), y = p.equals(A.path, v.path), w = s ? null : null != (t = z.void(e, {
        at: A,
        mode: "highest"
       })) ? t : z.elementReadOnly(e, {
        at: A,
        mode: "highest"
       }), x = s ? null : null != (r = z.void(e, {
        at: v,
        mode: "highest"
       })) ? r : z.elementReadOnly(e, {
        at: v,
        mode: "highest"
       });
       if (w) {
        var k = z.before(e, A);
        k && F && p.isAncestor(F[1], k.path) && (A = k)
       }
       if (x) {
        var j = z.after(e, v);
        j && E && p.isAncestor(E[1], j.path) && (v = j)
       }
       var P = [];
       for (var _ of z.nodes(e, {
         at: l,
         voids: s
        })) {
        var [N, S] = _;
        (!n || 0 !== p.compare(S, n)) && (!s && O.isElement(N) && (z.isVoid(e, N) || z.isElementReadOnly(e, N)) || !p.isCommon(S, A.path) && !p.isCommon(S, v.path)) && (P.push(_), n = S)
       }
       var R = Array.from(P, u => {
         var [, t] = u;
         return z.pathRef(e, t)
        }),
        T = z.pointRef(e, A),
        q = z.pointRef(e, v),
        $ = "";
       if (!y && !w) {
        var L = T.current,
         [M] = z.leaf(e, L),
         {
          path: V
         } = L,
         {
          offset: W
         } = A,
         U = M.text.slice(W);
        U.length > 0 && (e.apply({
         type: "remove_text",
         path: V,
         offset: W,
         text: U
        }), $ = U)
       }
       if (R.reverse().map(e => e.unref()).filter(e => null !== e).forEach(u => eE.removeNodes(e, {
         at: u,
         voids: s
        })), !x) {
        var J = q.current,
         [G] = z.leaf(e, J),
         {
          path: Z
         } = J,
         Q = y ? A.offset : 0,
         K = G.text.slice(Q, v.offset);
        K.length > 0 && (e.apply({
         type: "remove_text",
         path: Z,
         offset: Q,
         text: K
        }), $ = K)
       }!y && m && q.current && T.current && eE.mergeNodes(e, {
        at: q.current,
        hanging: !0,
        voids: s
       }), D && i && "character" === o && $.length > 1 && $.match(/[\u0E00-\u0E7F]+/) && eE.insertText(e, $.slice(0, $.length - a));
       var H = T.unref(),
        X = q.unref(),
        Y = i ? H || X : X || H;
       null == u.at && Y && eE.select(e, Y)
      }
     }
    })
   },
   e7 = function(e, u) {
    var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    z.withoutNormalizing(e, () => {
     var r, {
       hanging: n = !1,
       voids: i = !1
      } = t,
      {
       at: o = G(e)
      } = t;
     if (u.length) {
      if (b.isRange(o))
       if (n || (o = z.unhangRange(e, o, {
         voids: i
        })), b.isCollapsed(o)) o = o.anchor;
       else {
        var [, a] = b.edges(o);
        if (!i && z.void(e, {
          at: a
         })) return;
        var s = z.pointRef(e, a);
        eE.delete(e, {
         at: o
        }), o = s.unref()
       }
      else p.isPath(o) && (o = z.start(e, o));
      if (!(!i && z.void(e, {
        at: o
       }))) {
       var l = z.above(e, {
        at: o,
        match: u => O.isElement(u) && z.isInline(e, u),
        mode: "highest",
        voids: i
       });
       if (l) {
        var [, c] = l;
        z.isEnd(e, o, c) ? o = z.after(e, c) : z.isStart(e, o, c) && (o = z.before(e, c))
       }
       var [, D] = z.above(e, {
        match: u => O.isElement(u) && z.isBlock(e, u),
        at: o,
        voids: i
       }), f = z.isStart(e, o, D), C = z.isEnd(e, o, D), h = f && C, d = !f || f && C, B = !C, [, g] = P.first({
        children: u
       }, []), [, A] = P.last({
        children: u
       }, []), v = [], F = u => {
        var [t, r] = u;
        return 0 !== r.length && (!!h || !(d && p.isAncestor(r, g) && O.isElement(t) && !e.isVoid(t) && !e.isInline(t) || B && p.isAncestor(r, A) && O.isElement(t) && !e.isVoid(t) && !e.isInline(t)))
       };
       for (var E of P.nodes({
         children: u
        }, {
         pass: F
        })) F(E) && v.push(E);
       var m = [],
        y = [],
        w = [],
        x = !0,
        k = !1;
       for (var [j] of v) O.isElement(j) && !e.isInline(j) ? (x = !1, k = !0, y.push(j)) : x ? m.push(j) : w.push(j);
       var [_] = z.nodes(e, {
        at: o,
        match: u => J.isText(u) || z.isInline(e, u),
        mode: "highest",
        voids: i
       }), [, N] = _, S = z.isStart(e, o, N), R = z.isEnd(e, o, N), T = z.pathRef(e, C && !w.length ? p.next(D) : D), q = z.pathRef(e, R ? p.next(N) : N);
       eE.splitNodes(e, {
        at: o,
        match: u => k ? O.isElement(u) && z.isBlock(e, u) : J.isText(u) || z.isInline(e, u),
        mode: k ? "lowest" : "highest",
        always: k && (!f || m.length > 0) && (!C || w.length > 0),
        voids: i
       });
       var I = z.pathRef(e, !S || S && R ? p.next(N) : N);
       if (eE.insertNodes(e, m, {
         at: I.current,
         match: u => J.isText(u) || z.isInline(e, u),
         mode: "highest",
         voids: i
        }), h && !m.length && y.length && !w.length && eE.delete(e, {
         at: D,
         voids: i
        }), eE.insertNodes(e, y, {
         at: T.current,
         match: u => O.isElement(u) && z.isBlock(e, u),
         mode: "lowest",
         voids: i
        }), eE.insertNodes(e, w, {
         at: q.current,
         match: u => J.isText(u) || z.isInline(e, u),
         mode: "highest",
         voids: i
        }), !t.at && (w.length > 0 && q.current ? r = p.previous(q.current) : y.length > 0 && T.current ? r = p.previous(T.current) : I.current && (r = p.previous(I.current)), r)) {
        var $ = z.end(e, r);
        eE.select(e, $)
       }
       I.unref(), T.unref(), q.unref()
      }
     }
    })
   },
   e4 = function(e) {
    var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
     {
      edge: t = "anchor"
     } = u,
     {
      selection: r
     } = e;
    if (r) {
     if ("anchor" === t) eE.select(e, r.anchor);
     else if ("focus" === t) eE.select(e, r.focus);
     else if ("start" === t) {
      var [n] = b.edges(r);
      eE.select(e, n)
     } else if ("end" === t) {
      var [, i] = b.edges(r);
      eE.select(e, i)
     }
    }
   },
   e5 = function(e) {
    var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
     {
      selection: t
     } = e,
     {
      distance: r = 1,
      unit: n = "character",
      reverse: i = !1
     } = u,
     {
      edge: o = null
     } = u;
    if (t) {
     "start" === o && (o = b.isBackward(t) ? "focus" : "anchor"), "end" === o && (o = b.isBackward(t) ? "anchor" : "focus");
     var {
      anchor: a,
      focus: s
     } = t, l = {
      distance: r,
      unit: n,
      ignoreNonSelectable: !0
     }, c = {};
     if (null == o || "anchor" === o) {
      var D = i ? z.before(e, a, l) : z.after(e, a, l);
      D && (c.anchor = D)
     }
     if (null == o || "focus" === o) {
      var f = i ? z.before(e, s, l) : z.after(e, s, l);
      f && (c.focus = f)
     }
     eE.setSelection(e, c)
    }
   };

  function e9(e, u) {
   var t = Object.keys(e);
   if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    u && (r = r.filter(function(u) {
     return Object.getOwnPropertyDescriptor(e, u).enumerable
    })), t.push.apply(t, r)
   }
   return t
  }

  function e6(e) {
   for (var u = 1; u < arguments.length; u++) {
    var t = null != arguments[u] ? arguments[u] : {};
    u % 2 ? e9(Object(t), !0).forEach(function(u) {
     g(e, u, t[u])
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : e9(Object(t)).forEach(function(u) {
     Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(t, u))
    })
   }
   return e
  }
  var ue = function(e, u) {
    var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
     {
      selection: r
     } = e,
     {
      edge: n = "both"
     } = t;
    if (r) {
     "start" === n && (n = b.isBackward(r) ? "focus" : "anchor"), "end" === n && (n = b.isBackward(r) ? "anchor" : "focus");
     var {
      anchor: i,
      focus: o
     } = r, a = "anchor" === n ? i : o;
     eE.setSelection(e, {
      ["anchor" === n ? "anchor" : "focus"]: e6(e6({}, a), u)
     })
    }
   },
   uu = function(e, u) {
    var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    z.withoutNormalizing(e, () => {
     var {
      hanging: r = !1,
      voids: n = !1,
      mode: i = "lowest"
     } = t, {
      at: o,
      match: a,
      select: s
     } = t;
     if (P.isNode(u) && (u = [u]), 0 !== u.length) {
      var [l] = u;
      if (o || (o = G(e), !1 !== s && (s = !0)), null == s && (s = !1), b.isRange(o))
       if (r || (o = z.unhangRange(e, o, {
         voids: n
        })), b.isCollapsed(o)) o = o.anchor;
       else {
        var [, c] = b.edges(o), D = z.pointRef(e, c);
        eE.delete(e, {
         at: o
        }), o = D.unref()
       } if (I.isPoint(o)) {
       null == a && (a = J.isText(l) ? e => J.isText(e) : e.isInline(l) ? u => J.isText(u) || z.isInline(e, u) : u => O.isElement(u) && z.isBlock(e, u));
       var [f] = z.nodes(e, {
        at: o.path,
        match: a,
        mode: i,
        voids: n
       });
       if (!f) return;
       var [, C] = f, h = z.pathRef(e, C), d = z.isEnd(e, o, C);
       eE.splitNodes(e, {
        at: o,
        match: a,
        mode: i,
        voids: n
       });
       var B = h.unref();
       o = d ? p.next(B) : B
      }
      var g = p.parent(o),
       A = o[o.length - 1];
      if (!(!n && z.void(e, {
        at: g
       }))) {
       for (var v of u) {
        var F = g.concat(A);
        A++, e.apply({
         type: "insert_node",
         path: F,
         node: v
        }), o = p.next(o)
       }
       if (o = p.previous(o), s) {
        var E = z.end(e, o);
        E && eE.select(e, E)
       }
      }
     }
    })
   },
   ut = function(e) {
    var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    z.withoutNormalizing(e, () => {
     var {
      at: t = e.selection,
      mode: r = "lowest",
      voids: n = !1
     } = u, {
      match: i
     } = u;
     if (null == i && (i = p.isPath(t) ? Z(e, t) : u => O.isElement(u) && z.isBlock(e, u)), t)
      for (var o of Array.from(z.nodes(e, {
        at: t,
        match: i,
        mode: r,
        voids: n
       }), u => {
        var [, t] = u;
        return z.pathRef(e, t)
       })) {
       var a = o.unref();
       if (a.length < 2) throw Error("Cannot lift node at a path [".concat(a, "] because it has a depth of less than `2`."));
       var [s, l] = z.node(e, p.parent(a)), c = a[a.length - 1], {
        length: D
       } = s.children;
       if (1 === D) {
        var f = p.next(l);
        eE.moveNodes(e, {
         at: a,
         to: f,
         voids: n
        }), eE.removeNodes(e, {
         at: l,
         voids: n
        })
       } else if (0 === c) eE.moveNodes(e, {
        at: a,
        to: l,
        voids: n
       });
       else if (c === D - 1) {
        var C = p.next(l);
        eE.moveNodes(e, {
         at: a,
         to: C,
         voids: n
        })
       } else {
        var h = p.next(a),
         d = p.next(l);
        eE.splitNodes(e, {
         at: h,
         voids: n
        }), eE.moveNodes(e, {
         at: a,
         to: d,
         voids: n
        })
       }
      }
    })
   },
   ur = ["text"],
   un = ["children"],
   ui = (e, u) => O.isElement(u) ? !!z.isVoid(e, u) || 1 === u.children.length && ui(e, u.children[0]) : !z.isEditor(u) && !0,
   uo = function(e) {
    var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    z.withoutNormalizing(e, () => {
     var t, r, {
       match: n,
       at: i = e.selection
      } = u,
      {
       hanging: o = !1,
       voids: a = !1,
       mode: s = "lowest"
      } = u;
     if (i) {
      if (null == n)
       if (p.isPath(i)) {
        var [l] = z.parent(e, i);
        n = e => l.children.includes(e)
       } else n = u => O.isElement(u) && z.isBlock(e, u);
      if (!o && b.isRange(i) && (i = z.unhangRange(e, i, {
        voids: a
       })), b.isRange(i))
       if (b.isCollapsed(i)) i = i.anchor;
       else {
        var [, c] = b.edges(i), D = z.pointRef(e, c);
        eE.delete(e, {
         at: i
        }), i = D.unref(), null == u.at && eE.select(e, i)
       } var [f] = z.nodes(e, {
       at: i,
       match: n,
       voids: a,
       mode: s
      }), C = z.previous(e, {
       at: i,
       match: n,
       voids: a,
       mode: s
      });
      if (f && C) {
       var [h, d] = f, [B, g] = C;
       if (0 !== d.length && 0 !== g.length) {
        var A = p.next(g),
         v = p.common(d, g),
         F = p.isSibling(d, g),
         m = Array.from(z.levels(e, {
          at: d
         }), e => {
          var [u] = e;
          return u
         }).slice(v.length).slice(0, -1),
         y = z.above(e, {
          at: d,
          mode: "highest",
          match: u => m.includes(u) && ui(e, u)
         }),
         w = y && z.pathRef(e, y[1]);
        if (J.isText(h) && J.isText(B)) {
         var x = E(h, ur);
         r = B.text.length, t = x
        } else if (O.isElement(h) && O.isElement(B)) {
         var x = E(h, un);
         r = B.children.length, t = x
        } else throw Error("Cannot merge the node at path [".concat(d, "] with the previous sibling because it is not the same kind: ").concat(L.stringify(h), " ").concat(L.stringify(B)));
        F || eE.moveNodes(e, {
         at: d,
         to: A,
         voids: a
        }), w && eE.removeNodes(e, {
         at: w.current,
         voids: a
        }), O.isElement(B) && z.isEmpty(e, B) || J.isText(B) && "" === B.text && 0 !== g[g.length - 1] ? eE.removeNodes(e, {
         at: g,
         voids: a
        }) : e.apply({
         type: "merge_node",
         path: A,
         position: r,
         properties: t
        }), w && w.unref()
       }
      }
     }
    })
   },
   ua = function(e) {
    var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    z.withoutNormalizing(e, () => {
     var {
      hanging: t = !1,
      voids: r = !1,
      mode: n = "lowest"
     } = u, {
      at: i = e.selection,
      match: o
     } = u;
     if (i)
      for (var a of (null == o && (o = p.isPath(i) ? Z(e, i) : u => O.isElement(u) && z.isBlock(e, u)), !t && b.isRange(i) && (i = z.unhangRange(e, i, {
        voids: r
       })), Array.from(z.nodes(e, {
        at: i,
        match: o,
        mode: n,
        voids: r
       }), u => {
        var [, t] = u;
        return z.pathRef(e, t)
       }))) {
       var s = a.unref();
       if (s) {
        var [l] = z.node(e, s);
        e.apply({
         type: "remove_node",
         path: s,
         node: l
        })
       }
      }
    })
   },
   us = function(e, u) {
    var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    z.withoutNormalizing(e, () => {
     var {
      match: r,
      at: n = e.selection,
      compare: i,
      merge: o
     } = t, {
      hanging: a = !1,
      mode: s = "lowest",
      split: l = !1,
      voids: c = !1
     } = t;
     if (n) {
      if (null == r && (r = p.isPath(n) ? Z(e, n) : u => O.isElement(u) && z.isBlock(e, u)), !a && b.isRange(n) && (n = z.unhangRange(e, n, {
        voids: c
       })), l && b.isRange(n)) {
       if (b.isCollapsed(n) && z.leaf(e, n.anchor)[0].text.length > 0) return;
       var D = z.rangeRef(e, n, {
         affinity: "inward"
        }),
        [f, C] = b.edges(n),
        h = "lowest" === s ? "lowest" : "highest",
        d = z.isEnd(e, C, C.path);
       eE.splitNodes(e, {
        at: C,
        match: r,
        mode: h,
        voids: c,
        always: !d
       });
       var B = z.isStart(e, f, f.path);
       eE.splitNodes(e, {
        at: f,
        match: r,
        mode: h,
        voids: c,
        always: !B
       }), n = D.unref(), null == t.at && eE.select(e, n)
      }
      for (var [g, A] of(i || (i = (e, u) => e !== u), z.nodes(e, {
        at: n,
        match: r,
        mode: s,
        voids: c
       }))) {
       var v = {},
        F = {};
       if (0 !== A.length) {
        var E = !1;
        for (var m in u) "children" !== m && "text" !== m && i(u[m], g[m]) && (E = !0, g.hasOwnProperty(m) && (v[m] = g[m]), o ? null != u[m] && (F[m] = o(g[m], u[m])) : null != u[m] && (F[m] = u[m]));
        E && e.apply({
         type: "set_node",
         path: A,
         properties: v,
         newProperties: F
        })
       }
      }
     }
    })
   },
   ul = function(e) {
    var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    z.withoutNormalizing(e, () => {
     var t, r, {
       mode: n = "lowest",
       voids: i = !1
      } = u,
      {
       match: o,
       at: a = e.selection,
       height: s = 0,
       always: l = !1
      } = u;
     if (null == o && (o = u => O.isElement(u) && z.isBlock(e, u)), b.isRange(a) && (a = ((e, u) => {
       if (b.isCollapsed(u)) return u.anchor;
       var [, t] = b.edges(u), r = z.pointRef(e, t);
       return eE.delete(e, {
        at: u
       }), r.unref()
      })(e, a)), p.isPath(a)) {
      var c = a,
       D = z.point(e, c),
       [f] = z.parent(e, c);
      o = e => e === f, s = D.path.length - c.length + 1, a = D, l = !0
     }
     if (a) {
      var C = z.pointRef(e, a, {
       affinity: "backward"
      });
      try {
       var [h] = z.nodes(e, {
        at: a,
        match: o,
        mode: n,
        voids: i
       });
       if (!h) return;
       var d = z.void(e, {
        at: a,
        mode: "highest"
       });
       if (!i && d) {
        var [B, g] = d;
        if (O.isElement(B) && e.isInline(B)) {
         var A = z.after(e, g);
         if (!A) {
          var v = p.next(g);
          eE.insertNodes(e, {
           text: ""
          }, {
           at: v,
           voids: i
          }), A = z.point(e, v)
         }
         a = A, l = !0
        }
        s = a.path.length - g.length + 1, l = !0
       }
       t = z.pointRef(e, a);
       var F = a.path.length - s,
        [, E] = h,
        m = a.path.slice(0, F),
        y = 0 === s ? a.offset : a.path[F] + 0;
       for (var [w, x] of z.levels(e, {
         at: m,
         reverse: !0,
         voids: i
        })) {
        var k = !1;
        if (x.length < E.length || 0 === x.length || !i && O.isElement(w) && z.isVoid(e, w)) break;
        var j = C.current,
         _ = z.isEnd(e, j, x);
        if (l || !C || !z.isEdge(e, j, x)) {
         k = !0;
         var N = P.extractProps(w);
         e.apply({
          type: "split_node",
          path: x,
          position: y,
          properties: N
         })
        }
        y = x[x.length - 1] + (k || _ ? 1 : 0)
       }
       if (null == u.at) {
        var S = t.current || z.end(e, []);
        eE.select(e, S)
       }
      } finally {
       C.unref(), null == (r = t) || r.unref()
      }
     }
    })
   },
   uc = function(e, u) {
    var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    Array.isArray(u) || (u = [u]);
    var r = {};
    for (var n of u) r[n] = null;
    eE.setNodes(e, r, t)
   },
   uD = function(e) {
    var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    z.withoutNormalizing(e, () => {
     var {
      mode: t = "lowest",
      split: r = !1,
      voids: n = !1
     } = u, {
      at: i = e.selection,
      match: o
     } = u;
     if (i) {
      null == o && (o = p.isPath(i) ? Z(e, i) : u => O.isElement(u) && z.isBlock(e, u)), p.isPath(i) && (i = z.range(e, i));
      var a = b.isRange(i) ? z.rangeRef(e, i) : null;
      for (var s of Array.from(z.nodes(e, {
        at: i,
        match: o,
        mode: t,
        voids: n
       }), u => {
        var [, t] = u;
        return z.pathRef(e, t)
       }).reverse()) ! function() {
       var u = s.unref(),
        [t] = z.node(e, u),
        i = z.range(e, u);
       r && a && (i = b.intersection(a.current, i)), eE.liftNodes(e, {
        at: i,
        match: e => O.isAncestor(t) && t.children.includes(e),
        voids: n
       })
      }();
      a && a.unref()
     }
    })
   };

  function uf(e, u) {
   var t = Object.keys(e);
   if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    u && (r = r.filter(function(u) {
     return Object.getOwnPropertyDescriptor(e, u).enumerable
    })), t.push.apply(t, r)
   }
   return t
  }

  function uC(e) {
   for (var u = 1; u < arguments.length; u++) {
    var t = null != arguments[u] ? arguments[u] : {};
    u % 2 ? uf(Object(t), !0).forEach(function(u) {
     g(e, u, t[u])
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : uf(Object(t)).forEach(function(u) {
     Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(t, u))
    })
   }
   return e
  }
  var uh = function(e, u) {
   var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
   z.withoutNormalizing(e, () => {
    var {
     mode: r = "lowest",
     split: n = !1,
     voids: i = !1
    } = t, {
     match: o,
     at: a = e.selection
    } = t;
    if (a) {
     if (null == o && (o = p.isPath(a) ? Z(e, a) : e.isInline(u) ? u => O.isElement(u) && z.isInline(e, u) || J.isText(u) : u => O.isElement(u) && z.isBlock(e, u)), n && b.isRange(a)) {
      var [s, l] = b.edges(a), c = z.rangeRef(e, a, {
       affinity: "inward"
      });
      eE.splitNodes(e, {
       at: l,
       match: o,
       voids: i
      }), eE.splitNodes(e, {
       at: s,
       match: o,
       voids: i
      }), a = c.unref(), null == t.at && eE.select(e, a)
     }
     for (var [, D] of Array.from(z.nodes(e, {
       at: a,
       match: e.isInline(u) ? u => O.isElement(u) && z.isBlock(e, u) : e => z.isEditor(e),
       mode: "lowest",
       voids: i
      })))
      if (0 === function() {
        var t = b.isRange(a) ? b.intersection(a, z.range(e, D)) : a;
        if (!t) return 0;
        var n = Array.from(z.nodes(e, {
         at: t,
         match: o,
         mode: r,
         voids: i
        }));
        if (n.length > 0) {
         var [s] = n, l = n[n.length - 1], [, c] = s, [, f] = l;
         if (0 === c.length && 0 === f.length) return 0;
         var C = p.equals(c, f) ? p.parent(c) : p.common(c, f),
          h = z.range(e, c, f),
          [d] = z.node(e, C),
          B = C.length + 1,
          g = p.next(f.slice(0, B)),
          A = uC(uC({}, u), {}, {
           children: []
          });
         eE.insertNodes(e, A, {
          at: g,
          voids: i
         }), eE.moveNodes(e, {
          at: h,
          match: e => O.isAncestor(d) && d.children.includes(e),
          to: g.concat(0),
          voids: i
         })
        }
       }()) continue
    }
   })
  };
  e.s(["N", 0, z, "b", 0, O, "$", 0, P, "h", 0, S, "I", 0, p, "P", 0, I, "i", 0, b, "y", 0, L, "p", 0, J, "Q", 0, eE, "C", 0, () => {
   var e = {
    children: [],
    operations: [],
    selection: null,
    marks: null,
    isElementReadOnly: () => !1,
    isInline: () => !1,
    isSelectable: () => !0,
    isVoid: () => !1,
    markableVoid: () => !1,
    onChange: () => {},
    apply: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => {
      for (var t of z.pathRefs(e)) o.transform(t, u);
      for (var r of z.pointRefs(e)) a.transform(r, u);
      for (var n of z.rangeRefs(e)) s.transform(n, u);
      var i, f, C = l.get(e) || [],
       h = c.get(e) || new Set,
       d = e => {
        if (e) {
         var u = e.join(",");
         f.has(u) || (f.add(u), i.push(e))
        }
       };
      if (p.operationCanTransformPath(u))
       for (var B of (i = [], f = new Set, C)) d(p.transform(B, u));
      else i = C, f = h;
      for (var g of e.getDirtyPaths(u)) d(g);
      l.set(e, i), c.set(e, f), eE.transform(e, u), e.operations.push(u), z.normalize(e, {
       operation: u
      }), "set_selection" === u.type && (e.marks = null), D.get(e) || (D.set(e, !0), Promise.resolve().then(() => {
       D.set(e, !1), e.onChange({
        operation: u
       }), e.operations = []
      }))
     })(e, ...t)
    },
    addMark: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u, t) => {
      var {
       selection: r
      } = e;
      if (r) {
       var n = (u, t) => {
         if (!J.isText(u)) return !1;
         var [r, n] = z.parent(e, t);
         return !e.isVoid(r) || e.markableVoid(r)
        },
        i = b.isExpanded(r),
        o = !1;
       if (!i) {
        var [a, s] = z.node(e, r);
        if (a && n(a, s)) {
         var [l] = z.parent(e, s);
         o = l && e.markableVoid(l)
        }
       }
       if (i || o) eE.setNodes(e, {
        [u]: t
       }, {
        match: n,
        split: !0,
        voids: !0
       });
       else {
        var c = eb(eb({}, z.marks(e) || {}), {}, {
         [u]: t
        });
        e.marks = c, D.get(e) || e.onChange()
       }
      }
     })(e, ...t)
    },
    deleteBackward: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => {
      var {
       selection: t
      } = e;
      t && b.isCollapsed(t) && eE.delete(e, {
       unit: u,
       reverse: !0
      })
     })(e, ...t)
    },
    deleteForward: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => {
      var {
       selection: t
      } = e;
      t && b.isCollapsed(t) && eE.delete(e, {
       unit: u
      })
     })(e, ...t)
    },
    deleteFragment: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return e_(e, ...t)
    },
    getFragment: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return (e => {
      var {
       selection: u
      } = e;
      return u ? P.fragment(e, u) : []
     })(e, ...t)
    },
    insertBreak: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return (e => {
      eE.splitNodes(e, {
       always: !0
      })
     })(e, ...t)
    },
    insertSoftBreak: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return (e => {
      eE.splitNodes(e, {
       always: !0
      })
     })(e, ...t)
    },
    insertFragment: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return e7(e, ...t)
    },
    insertNode: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u, t) => {
      eE.insertNodes(e, u, t)
     })(e, ...t)
    },
    insertText: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return e$(e, ...t)
    },
    normalizeNode: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => {
      var [t, r] = u;
      if (!J.isText(t)) {
       if (O.isElement(t) && 0 === t.children.length) return void eE.insertNodes(e, {
        text: ""
       }, {
        at: r.concat(0),
        voids: !0
       });
       for (var n = !z.isEditor(t) && O.isElement(t) && (e.isInline(t) || 0 === t.children.length || J.isText(t.children[0]) || e.isInline(t.children[0])), i = 0, o = 0; o < t.children.length; o++, i++) {
        var a = P.get(e, r);
        if (!J.isText(a)) {
         var s = a.children[i],
          l = a.children[i - 1],
          c = o === t.children.length - 1;
         if ((J.isText(s) || O.isElement(s) && e.isInline(s)) !== n) eE.removeNodes(e, {
          at: r.concat(i),
          voids: !0
         }), i--;
         else if (O.isElement(s)) {
          if (e.isInline(s))
           if (null != l && J.isText(l)) {
            if (c) {
             var D = {
              text: ""
             };
             eE.insertNodes(e, D, {
              at: r.concat(i + 1),
              voids: !0
             }), i++
            }
           } else {
            var f = {
             text: ""
            };
            eE.insertNodes(e, f, {
             at: r.concat(i),
             voids: !0
            }), i++
           }
         } else null != l && J.isText(l) && (J.equals(s, l, {
          loose: !0
         }) ? (eE.mergeNodes(e, {
          at: r.concat(i),
          voids: !0
         }), i--) : "" === l.text ? (eE.removeNodes(e, {
          at: r.concat(i - 1),
          voids: !0
         }), i--) : "" === s.text && (eE.removeNodes(e, {
          at: r.concat(i),
          voids: !0
         }), i--))
        }
       }
      }
     })(e, ...t)
    },
    removeMark: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => {
      var {
       selection: t
      } = e;
      if (t) {
       var r = (u, t) => {
         if (!J.isText(u)) return !1;
         var [r, n] = z.parent(e, t);
         return !e.isVoid(r) || e.markableVoid(r)
        },
        n = b.isExpanded(t),
        i = !1;
       if (!n) {
        var [o, a] = z.node(e, t);
        if (o && r(o, a)) {
         var [s] = z.parent(e, a);
         i = s && e.markableVoid(s)
        }
       }
       if (n || i) eE.unsetNodes(e, u, {
        match: r,
        split: !0,
        voids: !0
       });
       else {
        var l = function(e) {
         for (var u = 1; u < arguments.length; u++) {
          var t = null != arguments[u] ? arguments[u] : {};
          u % 2 ? e1(Object(t), !0).forEach(function(u) {
           g(e, u, t[u])
          }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : e1(Object(t)).forEach(function(u) {
           Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(t, u))
          })
         }
         return e
        }({}, z.marks(e) || {});
        delete l[u], e.marks = l, D.get(e) || e.onChange()
       }
      }
     })(e, ...t)
    },
    getDirtyPaths: function() {
     for (var e = arguments.length, u = Array(e), t = 0; t < e; t++) u[t] = arguments[t];
     return ((e, u) => {
      switch (u.type) {
       case "insert_text":
       case "remove_text":
       case "set_node":
        var {
         path: t
        } = u;
        return p.levels(t);
       case "insert_node":
        var {
         node: r, path: n
        } = u;
        return [...p.levels(n), ...J.isText(r) ? [] : Array.from(P.nodes(r), e => {
         var [, u] = e;
         return n.concat(u)
        })];
       case "merge_node":
        var {
         path: i
        } = u;
        return [...p.ancestors(i), p.previous(i)];
       case "move_node":
        var {
         path: o, newPath: a
        } = u;
        if (p.equals(o, a)) return [];
        var s = [],
         l = [];
        for (var c of p.ancestors(o)) {
         var D = p.transform(c, u);
         s.push(D)
        }
        for (var f of p.ancestors(a)) {
         var C = p.transform(f, u);
         l.push(C)
        }
        var h = l[l.length - 1],
         d = a[a.length - 1];
        return [...s, ...l, h.concat(d)];
       case "remove_node":
        var {
         path: B
        } = u;
        return [...p.ancestors(B)];
       case "split_node":
        var {
         path: g
        } = u;
        return [...p.levels(g), p.next(g)];
       default:
        return []
      }
     })(0, ...u)
    },
    shouldNormalize: function() {
     for (var e = arguments.length, u = Array(e), t = 0; t < e; t++) u[t] = arguments[t];
     return ((e, u) => {
      var {
       iteration: t,
       initialDirtyPathsLength: r
      } = u, n = 42 * r;
      if (t > n) throw Error("Could not completely normalize the editor after ".concat(n, " iterations! This is usually due to incorrect normalization logic that leaves a node in an invalid state."));
      return !0
     })(0, ...u)
    },
    above: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return em(e, ...t)
    },
    after: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ex(e, ...t)
    },
    before: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return eP(e, ...t)
    },
    collapse: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return e4(e, ...t)
    },
    delete: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return e8(e, ...t)
    },
    deselect: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return (e => {
      var {
       selection: u
      } = e;
      u && e.apply({
       type: "set_selection",
       properties: u,
       newProperties: null
      })
     })(e, ...t)
    },
    edges: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => [z.start(e, u), z.end(e, u)])(e, ...t)
    },
    elementReadOnly: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return eR(e, ...t)
    },
    end: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => z.point(e, u, {
      edge: "end"
     }))(e, ...t)
    },
    first: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => {
      var t = z.path(e, u, {
       edge: "start"
      });
      return z.node(e, t)
     })(e, ...t)
    },
    fragment: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => {
      var t = z.range(e, u);
      return P.fragment(e, t)
     })(e, ...t)
    },
    getMarks: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return eW(e, ...t)
    },
    hasBlocks: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => u.children.some(u => O.isElement(u) && z.isBlock(e, u)))(e, ...t)
    },
    hasInlines: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => u.children.some(u => J.isText(u) || z.isInline(e, u)))(e, ...t)
    },
    hasPath: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => P.has(e, u))(e, ...t)
    },
    hasTexts: function() {
     for (var e = arguments.length, u = Array(e), t = 0; t < e; t++) u[t] = arguments[t];
     return ((e, u) => u.children.every(e => J.isText(e)))(0, ...u)
    },
    insertNodes: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return uu(e, ...t)
    },
    isBlock: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => !e.isInline(u))(e, ...t)
    },
    isEdge: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u, t) => z.isStart(e, u, t) || z.isEnd(e, u, t))(e, ...t)
    },
    isEmpty: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => {
      var {
       children: t
      } = u, [r] = t;
      return 0 === t.length || 1 === t.length && J.isText(r) && "" === r.text && !e.isVoid(u)
     })(e, ...t)
    },
    isEnd: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u, t) => {
      var r = z.end(e, t);
      return I.equals(u, r)
     })(e, ...t)
    },
    isNormalizing: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return (e => {
      var u = f.get(e);
      return void 0 === u || u
     })(e, ...t)
    },
    isStart: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u, t) => {
      if (0 !== u.offset) return !1;
      var r = z.start(e, t);
      return I.equals(u, r)
     })(e, ...t)
    },
    last: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => {
      var t = z.path(e, u, {
       edge: "end"
      });
      return z.node(e, t)
     })(e, ...t)
    },
    leaf: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return eL(e, ...t)
    },
    levels: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return function(e) {
      var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return function*() {
       var {
        at: t = e.selection,
        reverse: r = !1,
        voids: n = !1
       } = u, {
        match: i
       } = u;
       if (null == i && (i = () => !0), t) {
        var o = [],
         a = z.path(e, t);
        for (var [s, l] of P.levels(e, a))
         if (i(s, l) && (o.push([s, l]), !n && O.isElement(s) && z.isVoid(e, s))) break;
        r && o.reverse(), yield* o
       }
      }()
     }(e, ...t)
    },
    liftNodes: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ut(e, ...t)
    },
    mergeNodes: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return uo(e, ...t)
    },
    move: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return e5(e, ...t)
    },
    moveNodes: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => {
      z.withoutNormalizing(e, () => {
       var {
        to: t,
        at: r = e.selection,
        mode: n = "lowest",
        voids: i = !1
       } = u, {
        match: o
       } = u;
       if (r) {
        null == o && (o = p.isPath(r) ? Z(e, r) : u => O.isElement(u) && z.isBlock(e, u));
        var a = z.pathRef(e, t);
        for (var s of Array.from(z.nodes(e, {
          at: r,
          match: o,
          mode: n,
          voids: i
         }), u => {
          var [, t] = u;
          return z.pathRef(e, t)
         })) {
         var l = s.unref(),
          c = a.current;
         0 !== l.length && e.apply({
          type: "move_node",
          path: l,
          newPath: c
         }), a.current && p.isSibling(c, l) && p.isAfter(c, l) && (a.current = p.next(a.current))
        }
        a.unref()
       }
      })
     })(e, ...t)
    },
    next: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return eU(e, ...t)
    },
    node: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return eJ(e, ...t)
    },
    nodes: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return function(e) {
      var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return function*() {
       var t, r, n, {
         at: i = e.selection,
         mode: o = "all",
         universal: a = !1,
         reverse: s = !1,
         voids: l = !1,
         ignoreNonSelectable: c = !1
        } = u,
        {
         match: D
        } = u;
       if (D || (D = () => !0), i) {
        let u;
        if (Array.isArray(u = i) && 2 === u.length && u.every(p.isPath)) t = i[0], r = i[1];
        else {
         var f = z.path(e, i, {
           edge: "start"
          }),
          C = z.path(e, i, {
           edge: "end"
          });
         t = s ? C : f, r = s ? f : C
        }
        var h = P.nodes(e, {
          reverse: s,
          from: t,
          to: r,
          pass: u => {
           var [t] = u;
           return !!O.isElement(t) && !(!(!l && (z.isVoid(e, t) || z.isElementReadOnly(e, t))) && (!c || z.isSelectable(e, t)))
          }
         }),
         d = [];
        for (var [B, g] of h)
         if (!(c && O.isElement(B)) || z.isSelectable(e, B)) {
          var A = n && 0 === p.compare(g, n[1]);
          if ("highest" !== o || !A) {
           if (!D(B, g))
            if (a && !A && J.isText(B)) return;
            else continue;
           if ("lowest" === o && A) {
            n = [B, g];
            continue
           }
           var v = "lowest" === o ? n : [B, g];
           v && (a ? d.push(v) : yield v), n = [B, g]
          }
         }
        "lowest" === o && n && (a ? d.push(n) : yield n), a && (yield* d)
       }
      }()
     }(e, ...t)
    },
    normalize: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return eG(e, ...t)
    },
    parent: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return eZ(e, ...t)
    },
    path: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return eK(e, ...t)
    },
    pathRef: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return eQ(e, ...t)
    },
    pathRefs: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return (e => {
      var u = C.get(e);
      return u || (u = new Set, C.set(e, u)), u
     })(e, ...t)
    },
    point: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return eX(e, ...t)
    },
    pointRef: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return eH(e, ...t)
    },
    pointRefs: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return (e => {
      var u = h.get(e);
      return u || (u = new Set, h.set(e, u)), u
     })(e, ...t)
    },
    positions: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return function(e) {
      var u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return function*() {
       var {
        at: t = e.selection,
        unit: r = "offset",
        reverse: n = !1,
        voids: i = !1,
        ignoreNonSelectable: o = !1
       } = u;
       if (t) {
        var a = z.range(e, t),
         [s, l] = b.edges(a),
         c = n ? l : s,
         D = !1,
         f = "",
         C = 0,
         h = 0,
         d = 0;
        for (var [B, g] of z.nodes(e, {
          at: t,
          reverse: n,
          voids: i,
          ignoreNonSelectable: o
         })) {
         if (O.isElement(B)) {
          if (!i && (e.isVoid(B) || e.isElementReadOnly(B))) {
           yield z.start(e, g);
           continue
          }
          if (e.isInline(B)) continue;
          if (z.hasInlines(e, B)) {
           var A = p.isAncestor(g, l.path) ? l : z.end(e, g),
            v = p.isAncestor(g, s.path) ? s : z.start(e, g);
           f = z.string(e, {
            anchor: v,
            focus: A
           }, {
            voids: i
           }), D = !0
          }
         }
         if (J.isText(B)) {
          var F, E, m, y = p.equals(g, c.path);
          for (y ? (h = n ? c.offset : B.text.length - c.offset, d = c.offset) : (h = B.text.length, d = n ? h : 0), (y || D || "offset" === r) && (yield {
            path: g,
            offset: d
           }, D = !1);;) {
           if (0 === C) {
            if ("" === f) break;
            F = f, E = r, m = n, f = ee(f, C = "character" === E ? Q(F, m) : "word" === E ? Y(F, m) : "line" === E || "block" === E ? F.length : 1, n)[1]
           }
           if (d = n ? d - C : d + C, (h -= C) < 0) {
            C = -h;
            break
           }
           C = 0, yield {
            path: g,
            offset: d
           }
          }
         }
        }
       }
      }()
     }(e, ...t)
    },
    previous: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return eY(e, ...t)
    },
    range: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u, t) => b.isRange(u) && !t ? u : {
      anchor: z.start(e, u),
      focus: z.end(e, t || u)
     })(e, ...t)
    },
    rangeRef: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return e0(e, ...t)
    },
    rangeRefs: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return (e => {
      var u = d.get(e);
      return u || (u = new Set, d.set(e, u)), u
     })(e, ...t)
    },
    removeNodes: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ua(e, ...t)
    },
    select: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => {
      var {
       selection: t
      } = e;
      if (u = z.range(e, u), t) return void eE.setSelection(e, u);
      if (!b.isRange(u)) throw Error("When setting the selection and the current selection is `null` you must provide at least an `anchor` and `focus`, but you passed: ".concat(L.stringify(u)));
      e.apply({
       type: "set_selection",
       properties: t,
       newProperties: u
      })
     })(e, ...t)
    },
    setNodes: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return us(e, ...t)
    },
    setNormalizing: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => {
      f.set(e, u)
     })(e, ...t)
    },
    setPoint: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ue(e, ...t)
    },
    setSelection: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => {
      var {
       selection: t
      } = e, r = {}, n = {};
      if (t) {
       for (var i in u)("anchor" !== i || null == u.anchor || I.equals(u.anchor, t.anchor)) && ("focus" !== i || null == u.focus || I.equals(u.focus, t.focus)) && ("anchor" === i || "focus" === i || u[i] === t[i]) || (r[i] = t[i], n[i] = u[i]);
       Object.keys(r).length > 0 && e.apply({
        type: "set_selection",
        properties: r,
        newProperties: n
       })
      }
     })(e, ...t)
    },
    splitNodes: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ul(e, ...t)
    },
    start: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => z.point(e, u, {
      edge: "start"
     }))(e, ...t)
    },
    string: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return e3(e, ...t)
    },
    unhangRange: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return e2(e, ...t)
    },
    unsetNodes: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return uc(e, ...t)
    },
    unwrapNodes: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return uD(e, ...t)
    },
    void: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return eq(e, ...t)
    },
    withoutNormalizing: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return ((e, u) => {
      var t = z.isNormalizing(e);
      z.setNormalizing(e, !1);
      try {
       u()
      } finally {
       z.setNormalizing(e, t)
      }
      z.normalize(e)
     })(e, ...t)
    },
    wrapNodes: function() {
     for (var u = arguments.length, t = Array(u), r = 0; r < u; r++) t[r] = arguments[r];
     return uh(e, ...t)
    }
   };
   return e
  }], 612818)
 }, 199315, 716935, e => {
  "use strict";
  var u = e.i(645929);
  e.s(["z", 0, u], 199315), e.s(["z", 0, u], 716935)
 }, 847735, 677087, 665126, 226401, 450642, e => {
  "use strict";
  var u = e.i(612818);
  let t = new Set(["http:", "https:", "mailto:"]),
   r = /^[a-z][a-z0-9+.-]*:/i;

  function n(e) {
   let u = e.trim();
   if (!u || function(e) {
     if (/\s/.test(e)) return !0;
     for (let u of e) {
      let e = u.charCodeAt(0);
      if (e <= 31 || 127 === e) return !0
     }
     return !1
    }(u) || u.startsWith("//") || u.startsWith("\\\\")) return null;
   let n = u.match(r)?.[0].toLowerCase();
   return n ? t.has(n) ? u : null : u.startsWith("/") || u.startsWith("./") || u.startsWith("../") || u.startsWith("#") || u.startsWith("?") ? u : null
  }
  let i = /^(localhost|[a-z0-9-]+(\.[a-z0-9-]+)+)(:\d+)?([/?#]\S*)?$/i;
  e.s(["b", 0, function(e, t, r) {
   u.Q.insertNodes(e, {
    text: t,
    link: {
     url: r
    }
   }), u.N.removeMark(e, "link")
  }, "G", 0, n, "k", 0, function(e) {
   let u = e.trim();
   return u ? n(i.test(u) ? `https://${u}` : u) : ""
  }], 677087);
  var o = e.i(255678),
   a = e.i(101408),
   s = e.i(892542);
  let l = {}.hasOwnProperty;
  var c = e.i(195630),
   D = e.i(816955),
   f = e.i(905028);
  let C = [function(e, u, t, r) {
    if ("code" === u.type && (0, D.f)(u, r) && ("list" === e.type || e.type === u.type && (0, D.f)(e, r))) return !1;
    if ("spread" in t && "boolean" == typeof t.spread) {
     if ("paragraph" === e.type && (e.type === u.type || "definition" === u.type || "heading" === u.type && (0, f.f)(u, r))) return;
     return +!!t.spread
    }
   }],
   h = ["autolink", "destinationLiteral", "destinationRaw", "reference", "titleQuote", "titleApostrophe"],
   d = [{
    character: "	",
    after: "[\\r\\n]",
    inConstruct: "phrasing"
   }, {
    character: "	",
    before: "[\\r\\n]",
    inConstruct: "phrasing"
   }, {
    character: "	",
    inConstruct: ["codeFencedLangGraveAccent", "codeFencedLangTilde"]
   }, {
    character: "\r",
    inConstruct: ["codeFencedLangGraveAccent", "codeFencedLangTilde", "codeFencedMetaGraveAccent", "codeFencedMetaTilde", "destinationLiteral", "headingAtx"]
   }, {
    character: "\n",
    inConstruct: ["codeFencedLangGraveAccent", "codeFencedLangTilde", "codeFencedMetaGraveAccent", "codeFencedMetaTilde", "destinationLiteral", "headingAtx"]
   }, {
    character: " ",
    after: "[\\r\\n]",
    inConstruct: "phrasing"
   }, {
    character: " ",
    before: "[\\r\\n]",
    inConstruct: "phrasing"
   }, {
    character: " ",
    inConstruct: ["codeFencedLangGraveAccent", "codeFencedLangTilde"]
   }, {
    character: "!",
    after: "\\[",
    inConstruct: "phrasing",
    notInConstruct: h
   }, {
    character: '"',
    inConstruct: "titleQuote"
   }, {
    atBreak: !0,
    character: "#"
   }, {
    character: "#",
    inConstruct: "headingAtx",
    after: "(?:[\r\n]|$)"
   }, {
    character: "&",
    after: "[#A-Za-z]",
    inConstruct: "phrasing"
   }, {
    character: "'",
    inConstruct: "titleApostrophe"
   }, {
    character: "(",
    inConstruct: "destinationRaw"
   }, {
    before: "\\]",
    character: "(",
    inConstruct: "phrasing",
    notInConstruct: h
   }, {
    atBreak: !0,
    before: "\\d+",
    character: ")"
   }, {
    character: ")",
    inConstruct: "destinationRaw"
   }, {
    atBreak: !0,
    character: "*",
    after: "(?:[ 	\r\n*])"
   }, {
    character: "*",
    inConstruct: "phrasing",
    notInConstruct: h
   }, {
    atBreak: !0,
    character: "+",
    after: "(?:[ 	\r\n])"
   }, {
    atBreak: !0,
    character: "-",
    after: "(?:[ 	\r\n-])"
   }, {
    atBreak: !0,
    before: "\\d+",
    character: ".",
    after: "(?:[ 	\r\n]|$)"
   }, {
    atBreak: !0,
    character: "<",
    after: "[!/?A-Za-z]"
   }, {
    character: "<",
    after: "[!/?A-Za-z]",
    inConstruct: "phrasing",
    notInConstruct: h
   }, {
    character: "<",
    inConstruct: "destinationLiteral"
   }, {
    atBreak: !0,
    character: "="
   }, {
    atBreak: !0,
    character: ">"
   }, {
    character: ">",
    inConstruct: "destinationLiteral"
   }, {
    atBreak: !0,
    character: "["
   }, {
    character: "[",
    inConstruct: "phrasing",
    notInConstruct: h
   }, {
    character: "[",
    inConstruct: ["label", "reference"]
   }, {
    character: "\\",
    after: "[\\r\\n]",
    inConstruct: "phrasing"
   }, {
    character: "]",
    inConstruct: ["label", "reference"]
   }, {
    atBreak: !0,
    character: "_"
   }, {
    character: "_",
    inConstruct: "phrasing",
    notInConstruct: h
   }, {
    atBreak: !0,
    character: "`"
   }, {
    character: "`",
    inConstruct: ["codeFencedLangGraveAccent", "codeFencedMetaGraveAccent"]
   }, {
    character: "`",
    inConstruct: "phrasing",
    notInConstruct: h
   }, {
    atBreak: !0,
    character: "~"
   }];
  var p = e.i(137867);

  function B(e) {
   return e.label || !e.identifier ? e.label || "" : (0, p.f)(e.identifier)
  }

  function g(e) {
   if (!e._compiled) {
    let u = (e.atBreak ? "[\\r\\n][\\t ]*" : "") + (e.before ? "(?:" + e.before + ")" : "");
    e._compiled = RegExp((u ? "(" + u + ")" : "") + (/[|\\{}()[\]^$+*?.-]/.test(e.character) ? "\\" : "") + e.character + (e.after ? "(?:" + e.after + ")" : ""), "g")
   }
   return e._compiled
  }
  var A = e.i(949855);
  let v = /\r?\n|\r/g;

  function F(e, u) {
   let t, r = [],
    n = 0,
    i = 0;
   for (; t = v.exec(e);) o(e.slice(n, t.index)), r.push(t[0]), n = t.index + t[0].length, i++;
   return o(e.slice(n)), r.join("");

   function o(e) {
    r.push(u(e, i, !e))
   }
  }
  var E = e.i(35880);

  function m(e, u) {
   return e - u
  }

  function y(e, u) {
   let t, r = /\\(?=[!-/:-@[-`{-~])/g,
    n = [],
    i = [],
    o = e + u,
    a = -1,
    s = 0;
   for (; t = r.exec(o);) n.push(t.index);
   for (; ++a < n.length;) s !== n[a] && i.push(e.slice(s, n[a])), i.push("\\"), s = n[a];
   return i.push(e.slice(s)), i.join("")
  }

  function b(e) {
   let u = e || {},
    t = u.now || {},
    r = u.lineShift || 0,
    n = t.line || 1,
    i = t.column || 1;
   return {
    move: function(e) {
     let u = e || "",
      t = u.split(/\r?\n|\r/g),
      o = t[t.length - 1];
     return n += t.length - 1, i = 1 === t.length ? i + o.length : 1 + o.length + r, u
    },
    current: function() {
     return {
      now: {
       line: n,
       column: i
      },
      lineShift: r
     }
    },
    shift: function(e) {
     r += e
    }
   }
  }

  function w(e) {
   throw Error("Cannot handle value `" + e + "`, expected node")
  }

  function O(e) {
   throw Error("Cannot handle unknown node `" + e.type + "`")
  }

  function x(e, u) {
   if ("definition" === e.type && e.type === u.type) return 0
  }

  function k(e, u) {
   return function(e, u, t) {
    let r, n = u.indexStack,
     i = e.children || [],
     o = [],
     a = -1,
     s = t.before;
    n.push(-1);
    let l = u.createTracker(t);
    for (; ++a < i.length;) {
     let c, D = i[a];
     if (n[n.length - 1] = a, a + 1 < i.length) {
      let t = u.handle.handlers[i[a + 1].type];
      t && t.peek && (t = t.peek), c = t ? t(i[a + 1], e, u, {
       before: "",
       after: "",
       ...l.current()
      }).charAt(0) : ""
     } else c = t.after;
     o.length > 0 && ("\r" === s || "\n" === s) && "html" === D.type && (o[o.length - 1] = o[o.length - 1].replace(/(\r?\n|\r)$/, " "), s = " ", (l = u.createTracker(t)).move(o.join("")));
     let f = u.handle(D, e, u, {
      ...l.current(),
      after: c,
      before: s
     });
     r && r === f.slice(0, 1) && (f = (0, A.f)(r.charCodeAt(0)) + f.slice(1));
     let C = u.attentionEncodeSurroundingInfo;
     u.attentionEncodeSurroundingInfo = void 0, r = void 0, C && (o.length > 0 && C.before && s === o[o.length - 1].slice(-1) && (o[o.length - 1] = o[o.length - 1].slice(0, -1) + (0, A.f)(s.charCodeAt(0))), C.after && (r = c)), l.move(f), o.push(f), s = f.slice(-1)
    }
    return n.pop(), o.join("")
   }(e, this, u)
  }

  function j(e, u) {
   return function(e, u, t) {
    let r = u.indexStack,
     n = e.children || [],
     i = u.createTracker(t),
     o = [],
     a = -1;
    for (r.push(-1); ++a < n.length;) {
     let t = n[a];
     r[r.length - 1] = a, o.push(i.move(u.handle(t, e, u, {
      before: "\n",
      after: "\n",
      ...i.current()
     }))), "list" !== t.type && (u.bulletLastUsed = void 0), a < n.length - 1 && o.push(i.move(function(e, u, t, r) {
      let n = r.join.length;
      for (; n--;) {
       let i = r.join[n](e, u, t, r);
       if (!0 === i || 1 === i) break;
       if ("number" == typeof i) return "\n".repeat(1 + i);
       if (!1 === i) return "\n\n<!---->\n\n"
      }
      return "\n\n"
     }(t, n[a + 1], e, u)))
    }
    return r.pop(), o.join("")
   }(e, this, u)
  }

  function P(e, u) {
   return function(e, u, t) {
    let r = (t.before || "") + (u || "") + (t.after || ""),
     n = [],
     i = [],
     o = {},
     a = -1;
    for (; ++a < e.unsafe.length;) {
     let u, t = e.unsafe[a];
     if (!(0, E.f)(e.stack, t)) continue;
     let i = e.compilePattern(t);
     for (; u = i.exec(r);) {
      let e = "before" in t || !!t.atBreak,
       r = "after" in t,
       i = u.index + (e ? u[1].length : 0);
      n.includes(i) ? (o[i].before && !e && (o[i].before = !1), o[i].after && !r && (o[i].after = !1)) : (n.push(i), o[i] = {
       before: e,
       after: r
      })
     }
    }
    n.sort(m);
    let s = t.before ? t.before.length : 0,
     l = r.length - (t.after ? t.after.length : 0);
    for (a = -1; ++a < n.length;) {
     let e = n[a];
     !(e < s) && !(e >= l) && (!(e + 1 < l) || n[a + 1] !== e + 1 || !o[e].after || o[e + 1].before || o[e + 1].after) && (n[a - 1] !== e - 1 || !o[e].before || o[e - 1].before || o[e - 1].after) && (s !== e && i.push(y(r.slice(s, e), "\\")), s = e, !/[!-/:-@[-`{-~]/.test(r.charAt(e)) || t.encode && t.encode.includes(r.charAt(e)) ? (i.push((0, A.f)(r.charCodeAt(e))), s++) : i.push("\\"))
    }
    return i.push(y(r.slice(s, l), t.after)), i.join("")
   }(this, e, u)
  }
  var _ = e.i(363912);
  let N = (0, _.f)().use(a.f).use(o.f),
   S = (0, _.f)().use(function(e) {
    let u = this;
    u.compiler = function(t) {
     var r;
     let n, i;
     return r = {
      ...u.data("settings"),
      ...e,
      extensions: u.data("toMarkdownExtensions") || []
     }, ! function e(u, t) {
      var r, n, i, o;
      let a, s = -1;
      if (t.extensions)
       for (; ++s < t.extensions.length;) e(u, t.extensions[s]);
      for (a in t)
       if (l.call(t, a)) switch (a) {
        case "extensions":
         break;
        case "unsafe":
        case "join":
         r = u[a], (n = t[a]) && r.push(...n);
         break;
        case "handlers":
         i = u[a], (o = t[a]) && Object.assign(i, o);
         break;
        default:
         u.options[a] = t[a]
       }
      return u
     }(n = {
      associationId: B,
      containerPhrasing: k,
      containerFlow: j,
      createTracker: b,
      compilePattern: g,
      enter: function(e) {
       return n.stack.push(e),
        function() {
         n.stack.pop()
        }
      },
      handlers: {
       ...c.f
      },
      handle: void 0,
      indentLines: F,
      indexStack: [],
      join: [...C],
      options: {},
      safe: P,
      stack: [],
      unsafe: [...d]
     }, r || {}), n.options.tightDefinitions && n.join.push(x), n.handle = (0, s.f)("type", {
      invalid: w,
      unknown: O,
      handlers: n.handlers
     }), (i = n.handle(t, void 0, n, {
      before: "\n",
      after: "\n",
      now: {
       line: 1,
       column: 1
      },
      lineShift: 0
     })) && 10 !== i.charCodeAt(i.length - 1) && 13 !== i.charCodeAt(i.length - 1) && (i += "\n"), i
    }
   }).use(o.f);

  function R(e) {
   return S.stringify({
    type: "root",
    children: e
   })
  }
  e.s(["g", 0, function(e) {
   return N.parse(e).children
  }, "C", 0, R], 665126);
  let z = /@\[user\|(\d+)\|([^|\]]*)(?:\|([^\]]*))?\]/g,
   T = /<mention user_id="(\d+)"(?: email="([^"]*)")?(?: avatar="([^"]*)")?>([^<]*)<\/mention>/g;

  function q(e) {
   return e.replace(/\[/g, "［").replace(/\]/g, "］").replace(/\|/g, "❘")
  }

  function I(e) {
   let u = q(e.name ?? ""),
    t = q(e.email ?? "");
   return `@[user|${e.user_id}|${u}|${t}]`
  }
  e.s(["U", 0, z, "F", 0, function(e) {
   let u = [];
   for (let t of e.matchAll(z)) {
    let e = t.index ?? 0;
    u.push({
     index: e,
     length: t[0].length,
     user_id: Number(t[1]),
     name: t[2] ?? "",
     email: t[3] || void 0
    })
   }
   for (let t of e.matchAll(T)) {
    let e = t.index ?? 0;
    u.push({
     index: e,
     length: t[0].length,
     user_id: Number(t[1]),
     email: t[2] || void 0,
     avatar_url: t[3] || void 0,
     name: t[4] ?? ""
    })
   }
   return u.sort((e, u) => e.index - u.index)
  }, "O", 0, I], 226401);
  var $ = e.i(991563),
   L = e.i(446336),
   M = e.i(287601);

  function V(e) {
   var u, t;
   if ((0, M.y)(e)) return e.span;
   let r = e.span_id ?? (0, L.d)(),
    n = 1 === (u = e.indent_level) ? 1 : 2 * (2 === u);
   if ((0, M.b)(e, "heading")) return {
    span_id: r,
    kind: "heading",
    indent_level: n,
    level: e.level,
    body: W(e.children)
   };
   if ((0, M.b)(e, "paragraph")) return {
    span_id: r,
    kind: "paragraph",
    indent_level: n,
    body: W(e.children)
   };
   if ((0, M.c)(e)) return {
    span_id: r,
    kind: "paragraph",
    indent_level: n,
    body: R([{
     type: "blockquote",
     children: [{
      type: "paragraph",
      children: U(e.children)
     }]
    }]).replace(/\n+$/, "")
   };
   if ((0, M.k)(e)) return {
    span_id: r,
    kind: "paragraph",
    indent_level: n,
    body: R([{
     type: "code",
     value: e.children.map(e => "text" in e ? e.text : "").join("")
    }]).replace(/\n+$/, "")
   };
   if ((0, M.T)(e)) return {
    span_id: r,
    kind: "paragraph",
    indent_level: n,
    body: R([{
     type: "thematicBreak"
    }]).replace(/\n+$/, "")
   };
   if ((0, M.p)(e)) {
    let u;
    return "todo" === e.list_type ? {
     span_id: r,
     kind: "paragraph",
     indent_level: n,
     body: (u = U((t = e).children), R([{
      type: "list",
      ordered: !1,
      children: [{
       type: "listItem",
       checked: t.checked ?? !1,
       children: [{
        type: "paragraph",
        children: u
       }]
      }]
     }]).replace(/\n+$/, ""))
    } : {
     span_id: r,
     kind: "list_item",
     indent_level: n,
     list_type: "ordered" === e.list_type ? "ordered" : "unordered",
     body: W(e.children)
    }
   }
   return (0, M.j)(e) ? {
    span_id: r,
    kind: "action_item",
    indent_level: n,
    item: {
     action_item_id: e.action_item_id ?? "",
     title: e.title,
     assignee: e.assignee,
     completed: e.completed,
     start_msec: e.start_msec ?? void 0,
     end_msec: e.end_msec ?? void 0,
     evidence: e.evidence
    }
   } : (0, M.B)(e) ? {
    span_id: r,
    kind: "button",
    indent_level: n,
    buttons: e.buttons
   } : (0, M.R)(e) ? {
    span_id: r,
    kind: "paragraph",
    indent_level: n,
    body: e.body
   } : (0, M.l)(e) ? {
    span_id: r,
    kind: "html",
    indent_level: n,
    body: e.body
   } : (0, M.D)(e) ? {
    span_id: r,
    kind: "mermaid",
    indent_level: n,
    body: e.body
   } : "database" === e.type ? {
    span_id: r,
    kind: "database",
    indent_level: n,
    database: e.database
   } : (0, M.i)(e) ? {
    span_id: r,
    kind: "chart",
    indent_level: n,
    chart: e.chart
   } : (0, M.$)(e) ? {
    span_id: r,
    kind: "image",
    indent_level: n,
    key: e.key,
    ...void 0 === e.alt ? {} : {
     alt: e.alt
    },
    ...void 0 === e.width ? {} : {
     width: e.width
    },
    ...void 0 === e.height ? {} : {
     height: e.height
    }
   } : (0, M.E)(e) ? {
    span_id: r,
    kind: "suggestion",
    indent_level: n,
    suggestion: e.suggestion
   } : (0, M.S)(e) ? {
    span_id: r,
    kind: "instruction",
    indent_level: n,
    body: e.body,
    ...void 0 === e.orphaned_from ? {} : {
     orphaned_from: e.orphaned_from
    }
   } : null
  }

  function W(e) {
   return R([{
    type: "paragraph",
    children: U(e)
   }]).replace(/\n+$/, "")
  }

  function U(e) {
   let u = [];
   for (let t of e)
    if ("text" in t && !("type" in t)) u.push(function(e) {
     let u = {
      type: "text",
      value: e.text
     };
     if ("" === e.text) return u;
     if (!e.bold && !e.italic && !e.code && !e.strikethrough && !e.link) return [...e.text.matchAll($.K)].length > 0 || [...e.text.matchAll(z)].length > 0 ? {
      type: "html",
      value: e.text
     } : u;
     if (e.code) return {
      type: "inlineCode",
      value: e.text
     };
     let t = u;
     if (e.link) {
      let u = n(e.link.url);
      u && (t = {
       type: "link",
       url: u,
       children: [t]
      })
     }
     return e.strikethrough && (t = {
      type: "delete",
      children: [t]
     }), e.italic && (t = {
      type: "emphasis",
      children: [t]
     }), e.bold && (t = {
      type: "strong",
      children: [t]
     }), t
    }(t));
    else if ((0, M.F)(t)) {
    let e = t.children.filter(e => "text" in e).map(e => e.text).join(""),
     r = t.color ?? $.b,
     n = r === $.b ? "" : ` color="${r}"`;
    u.push({
     type: "html",
     value: `<tag${n}>${(0,$.P)(e)}</tag>`
    })
   } else(0, M.m)(t) && u.push({
    type: "html",
    value: I(t)
   });
   return 0 === u.length && u.push({
    type: "text",
    value: ""
   }), u
  }

  function J(e) {
   return e ? e.children.map(G).join("") : ""
  }

  function G(e) {
   return (0, M.F)(e) ? e.children[0]?.text ?? "" : (0, M.m)(e) ? e.name ?? "" : e.text ?? ""
  }

  function Z(e = "") {
   return {
    children: [{
     text: e
    }]
   }
  }
  e.s(["l", 0, function(e) {
   let u = V(e);
   if (!u) {
    let {
     node_id: u,
     span_id: t,
     ...r
    } = e;
    return JSON.stringify(r)
   }
   return JSON.stringify(u, (e, u) => "span_id" === e ? void 0 : u)
  }, "r", 0, function(e) {
   let u = [];
   for (let t of e) {
    if (!("type" in t)) continue;
    let e = V(t);
    e && u.push(e)
   }
   return u
  }, "j", 0, W], 450642);
  let Q = "<!-- otter-table:",
   K = " -->";

  function H(e) {
   let u = e.width,
    t = e.columnWidths,
    r = e.rowHeights;
   return {
    ...u && Number.isFinite(u) && u > 0 ? {
     width: u
    } : {},
    ...t?.length && t.every(e => Number.isFinite(e) && e > 0) ? {
     columnWidths: t
    } : {},
    ...r?.length && r.every(e => Number.isFinite(e) && e > 0) ? {
     rowHeights: r
    } : {}
   }
  }

  function X(e, u, t = {}) {
   let r = H(t),
    n = function(e, u) {
     if (0 === e.length) return "";
     let t = e.reduce((e, u) => Math.max(e, u.length), 1),
      r = e => `| ${Array.from({length:t},(u,t)=>{var r;let n,i;return n=(r=e[t])?function(e){if(!e.children.some(e=>!!((0,M.F)(e)||(0,M.m)(e))||!!(e.bold||e.italic||e.strikethrough||e.code||e.link))){var u;return 0===(u=J(e)).trim().length?" ":u.replace(/([\\` * _[\] < > ~ | ]) / g, "\\$1").replace(/\r?\n/g, "<br>")
}
let t = W(function(e) {
 let u = [];
 for (let t of e) {
  if (!(0, M.z)(t) || !t.code || !t.text.includes("\n")) {
   u.push(t);
   continue
  }
  let e = t.text.split(/\r?\n/);
  for (let r = 0; r < e.length; r++) r > 0 && u.push({
   text: "\n"
  }), e[r].length > 0 && u.push({
   ...t,
   text: e[r]
  })
 }
 return u
}(e.children)).replace(/\|/g, "\\|").replace(/\r?\n/g, "<br>");
return 0 === t.trim().length ? " " : t
}(r): " ", i = [], (r?.textColor && i.push(`color:${r.textColor}`), r?.bgColor && i.push(`background-color:${r.bgColor}`), 0 === i.length) ? n : `<span style="${i.join(";")}">${n}</span>`
}).join(" | ")
} | `;return[r(e[0]),` | $ {
 Array.from({
  length: t
 }, (e, t) => {
  var r;
  return "center" === (r = u[t] ?? null) ? ":---:" : "left" === r ? ":---" : "right" === r ? "---:" : "---"
 }).join(" | ")
} | `,...e.slice(1).map(r)].join("\n")}(e,u);return 0===Object.keys(r).length?n:`
$ {
 Q
}
$ {
 JSON.stringify(r)
}
$ {
 K
}
$ {
 n
}
`}function Y(e){return(0,M.F)(e)?{...e,children:[{...e.children[0]}]}:{...e}}function ee(e){return{...e,children:e.children.map(Y)}}function eu(e,u){let t={...e};return"textColor"in u&&(null==u.textColor?delete t.textColor:t.textColor=u.textColor),"bgColor"in u&&(null==u.bgColor?delete t.bgColor:t.bgColor=u.bgColor),t}function et(e){return{rMin:Math.min(e.r0,e.r1),rMax:Math.max(e.r0,e.r1),cMin:Math.min(e.c0,e.c1),cMax:Math.max(e.c0,e.c1)}}function er(e,u,t){let{rMin:r,rMax:n,cMin:i,cMax:o}=et(t);return e>=r&&e<=n&&u>=i&&u<=o}function en(e,u,t){let{rMin:r,rMax:n,cMin:i,cMax:o}=et(u),a=!1;for(let u=r;u<=n;u++)for(let r=i;r<=o;r++){let n=e[u]?.[r];if(n){for(let e of n.children.length>0?n.children:[{text:""}])if((0,M.z)(e)&&e.text&&(a=!0,!e[t]))return!1}}return a}e.s(["H",0,er,"s",0,J,"I",0,function(e,t){var r;let n,i=t;null==i&&(i=e.selection?e.selection.anchor.path[0]:e.children.length-1);let o=i>=0?e.children[i]:null,a=(r=o?.indent_level??0)<=0?0:r>=2?2:r,s=[(n=()=>Array.from({length:3},()=>Z("")))(),...Array.from({length:2},n)],l=Array.from({length:3},()=>null),c=i+1;u.N.withoutNormalizing(e,()=>{u.Q.insertNodes(e,{type:"table",indent_level:a,body:X(s,l),align:l,rows:s,children:[{text:""}]},{at:[c],select:!1}),u.Q.insertNodes(e,{type:"paragraph",indent_level:a,children:[{text:""}]},{at:[c+1],select:!0})})},"F",0,en,"Q",0,et,"S",0,function(e,u){let{rMin:t,rMax:r,cMin:n,cMax:i}=et(u),o=[];for(let u=t;u<=r;u++){let t=e[u];if(!t)continue;let r=[];for(let e=n;e<=i;e++)r.push(J(t[e]??Z("")));o.push(r.join("	"))}return o.join("\n")},"$",0,X,"G",0,function(e){if(!e.startsWith(Q))return{body:e,dimensions:{}};let u=e.indexOf(K);if(u<0)return{body:e,dimensions:{}};try{let t=H(JSON.parse(e.slice(Q.length,u)));return{body:e.slice(u+K.length).replace(/^\n/,""),dimensions:t}}catch{return{body:e,dimensions:{}}}},"e",0,function(e,t,r,n,i={}){u.Q.setNodes(e,{rows:r,align:n,...H(i),body:X(r,n,i)},{at:t})},"l",0,function(e,u,t,r){let n=r.length>0?r.map(Y):[{text:""}];return e.map((e,r)=>r===u?e.map((e,u)=>u===t?{...e,children:n}:e):e)},"C",0,function(e,u,t,r){return e.map((e,n)=>n===u?e.map((e,u)=>u===t?eu(e,r):e):e)},"T",0,function(e,u,t,r){return e.map((e,n)=>n===u?e.map((e,u)=>u===t?{...e,children:[{text:r}]}:e):e)},"m",0,function(e,u){return e.map(e=>e.map((e,t)=>t===u?Z(""):e))},"n",0,function(e,u,t){return e.map(e=>e.map((e,r)=>r===u?eu(e,t):e))},"J",0,function(e,u,t){let r=u.slice();return r.splice(t+1,0,u[t]??null),{rows:e.map(e=>{let u=e.slice();return u.splice(t+1,0,ee(e[t])),u}),align:r}},"t",0,function(e,u,t){let r=u.slice();return r.splice(t,0,null),{rows:e.map(e=>{let u=e.slice();return u.splice(t,0,Z("")),u}),align:r}},"_",0,function(e,u,t){return(e[0]?.length??0)<=1?{rows:e,align:u}:{rows:e.map(e=>e.filter((e,u)=>u!==t)),align:u.filter((e,u)=>u!==t)}},"K",0,function(e,u){return e.map((e,t)=>e.map((e,r)=>er(t,r,u)?{...e,children:[{text:""}]}:e))},"o",0,function(e,u,t){return e.map((e,r)=>e.map((e,n)=>er(r,n,u)?eu(e,t):e))},"p",0,function(e,u,t){let r=!en(e,u,t);return e.map((e,n)=>e.map((e,i)=>{if(!er(n,i,u))return e;let o=e.children.length>0?e.children:[{text:""}];return{...e,children:o.map(e=>{if(!(0,M.z)(e))return e;let u={...e};return r?u[t]=!0:delete u[t],u})}}))},"q",0,function(e,u){return e.map((e,t)=>t===u?e.map(()=>Z("")):e)},"L",0,function(e,u,t){return e.map((e,r)=>r===u?e.map(e=>eu(e,t)):e)},"g",0,function(e,u){let t=e[u];if(!t)return e;let r=e.slice();return r.splice(u+1,0,t.map(ee)),r},"y",0,function(e,u){let t=e[0]?.length??1,r=e.slice();return r.splice(u,0,Array.from({length:t},()=>Z(""))),r},"r",0,function(e,u){return e.length<=1?e:e.filter((e,t)=>t!==u)}],847735)},678300,e=>{"use strict";var u=e.i(363863),t=e.i(90661),r=e.i(199315),n=e.i(588407),i=e.i(410421),o=e.i(615034),a=e.i(612564),s=e.i(716935),l=e.i(964636),c=e.i(117970),D=e.i(991563),f=e.i(446336);let C=["text","number","status","select","date","checkbox","url","person"],h="SELECT * FROM records",d=u.z.string().min(1).max(200).refine(e=>!["__proto__","constructor","prototype"].includes(e)),p=t.z.object({id:d,label:u.z.string().min(1).max(100).refine(e=>e.trim()===e),color:r.z.enum(D.W),group:r.z.enum(["todo","doing","done"]).optional()}).passthrough(),B=t.z.object({id:d,name:u.z.string().min(1).max(100).refine(e=>e.trim()===e),type:r.z.enum(C),optionDefinitions:n.z.array(p).min(1).max(100).optional(),options:n.z.array(u.z.string().min(1).max(100).refine(e=>e.trim().length>0)).max(100).optional()}).passthrough(),g=i.z.union([u.z.string().max(1e4),o.z.number().finite(),a.z.boolean(),s.z.null()]),A=t.z.object({id:d,cells:l.z.record(g),page:d.optional()}).passthrough(),v=t.z.object({id:d,name:u.z.string().min(1).max(100).refine(e=>e.trim()===e),query:u.z.string().max(1e4),layout:r.z.enum(["table","board","calendar"]).optional(),groupBy:d.optional(),dateBy:d.optional()}).passthrough(),F=t.z.object({version:i.z.union([c.z.literal(1),c.z.literal(2)]),title:u.z.string().max(200),columns:n.z.array(B).min(1).max(50),rows:n.z.array(A).max(5e3),views:n.z.array(v).min(1).max(20)}).passthrough();function E(e,u){if(null===u)return!0;if("number"===e.type)return"number"==typeof u&&Number.isFinite(u);if("checkbox"===e.type)return"boolean"==typeof u;if("string"!=typeof u||u.length>1e4)return!1;if(""===u)return!0;if("status"===e.type||"select"===e.type)return!!e.options?.includes(u);if("date"===e.type){if(!/^\d{4}-\d{2}-\d{2}$/.test(u))return!1;let e=new Date(`
$ {
 u
}
T00: 00: 00 Z`);return Number.isFinite(e.getTime())&&e.toISOString().slice(0,10)===u}if("url"===e.type)try{return/^https?:\/\//i.test(u)&&["https:","http:"].includes(new URL(u).protocol)}catch{return!1}return!0}function m(){return{version:2,title:"Untitled database",columns:[{id:(0,f.l)(),name:"Name",type:"text"},{id:(0,f.l)(),name:"Status",type:"status",options:["not-started","in-progress","done"],optionDefinitions:[{id:"not-started",label:"Not started",color:"gray",group:"todo"},{id:"in-progress",label:"In progress",color:"blue",group:"doing"},{id:"done",label:"Done",color:"green",group:"done"}]}],rows:[],views:[{id:(0,f.l)(),name:"All records",query:h}]}}function y(e){let u=e.trim().toLowerCase();return["done","complete","completed","shipped"].includes(u)?"done":["not started","to do","todo","backlog","new"].includes(u)?"todo":"doing"}function b(e){return({"not started":"gray","in progress":"blue","in review":"yellow",blocked:"red",done:"green",high:"orange",medium:"yellow",low:"gray"})[e.toLowerCase()]??"gray"}function w(e,u){return e.optionDefinitions?.find(e=>e.id===u)?.label??u}e.s(["d",0,C,"g",0,h,"X",0,function(e){return e.optionDefinitions??(e.options??[]).map(u=>({id:u,label:u,color:b(u),..."status"===e.type?{group:y(u)}:{}}))},"p",0,function(){let e=m(),u=e.columns.find(e=>"status"===e.type);return{...e,title:"Untitled board",columns:[...e.columns,{id:(0,f.l)(),name:"Assignee",type:"person"}],views:[{id:(0,f.l)(),name:"Board",query:h,layout:"board",...u?{groupBy:u.id}:{}},...e.views]}},"F",0,function(){let e=m(),u={id:(0,f.l)(),name:"Date",type:"date"};return{...e,title:"Untitled calendar",columns:[...e.columns,u],views:[{id:(0,f.l)(),name:"Calendar",query:h,layout:"calendar",dateBy:u.id},...e.views]}},"e",0,m,"Y",0,function(e){function u(e){return String(e??"").replace(/([\\` * _[\] < > ~ | ]) / g, "\\$1").replace(/\r?\n/g, "<br>")
}
let t = [e.columns.map(e => u(e.name)), e.columns.map(() => "---"), ...e.rows.map(t => e.columns.map(e => u(w(e, t.cells[e.id] ?? null))))];
return `**${u(e.title)}**

${t.map(e=>`| ${e.join(" | ")} |`).join("\n")}`
}, "A", 0, w, "M", 0,
function(e, u, t) {
 return {
  ...e,
  rows: e.rows.map(e => {
   if (e.id !== u) return e;
   let {
    page: r,
    ...n
   } = e;
   return t ? {
    ...n,
    page: t
   } : n
  })
 }
}, "K", 0, b, "N", 0, y, "z", 0,
function(e) {
 let u = F.safeParse(e);
 if (!u.success) return null;
 let t = u.data;
 for (let e of [t.columns, t.rows, t.views])
  if (new Set(e.map(e => e.id)).size !== e.length) return null;
 if (new Set(t.columns.map(e => e.name.toLowerCase())).size !== t.columns.length) return null;
 let r = new Map(t.columns.map(e => [e.id, e]));
 for (let e of t.columns)
  if (e.options && new Set(e.options).size !== e.options.length || ["select", "status"].includes(e.type) && !e.options?.length) return null;
 for (let e of t.columns) {
  let u = e.optionDefinitions;
  if (u && (2 !== t.version || !["select", "status"].includes(e.type) || new Set(u.map(e => e.id)).size !== u.length || new Set(u.map(e => e.label.toLowerCase())).size !== u.length || u.length !== e.options?.length || u.some((u, t) => u.id !== e.options?.[t])) || "person" === e.type && 2 !== t.version) return null
 }
 for (let e of t.views)
  if (e.groupBy && !["status", "select"].includes(r.get(e.groupBy)?.type ?? "") || e.dateBy && r.get(e.dateBy)?.type !== "date") return null;
 for (let e of t.rows)
  for (let [u, t] of Object.entries(e.cells)) {
   let e = r.get(u);
   if (!e || !E(e, t)) return null
  }
 return t
}, "R", 0,
function(e, u, t, r) {
 let n = e.columns.find(e => e.id === t);
 return n && E(n, r) ? {
  ...e,
  rows: e.rows.map(e => e.id === u ? {
   ...e,
   cells: {
    ...e.cells,
    [t]: r
   }
  } : e)
 } : e
}, "_", 0, E])
}, 991563, e => {
"use strict";
e.s(["b", 0, "blue", "W", 0, ["gray", "blue", "yellow", "orange", "green", "purple", "pink", "red"], "K", 0, /<tag(?: color="(gray|blue|yellow|orange|green|purple|pink|red)")?>([^<]*)<\/tag>/g, "P", 0, function(e) {
return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
}, "e", 0, function(e) {
return e.replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&")
}])
}, 446336, e => {
"use strict";

function u() {
if (void 0 !== globalThis.crypto && "function" == typeof globalThis.crypto.randomUUID) return globalThis.crypto.randomUUID().replace(/-/g, "");
let e = "";
for (let u = 0; u < 32; u++) e += Math.floor(16 * Math.random()).toString(16);
return e
}
e.s(["l", 0, function() {
return u()
}, "d", 0, function() {
return u()
}])
}, 854456, 603874, 489510, e => {
"use strict";
let u = ["bar", "line", "pie", "doughnut"];

function t(e) {
if ("object" != typeof e || null === e) return null;
let {
 chart_type: t,
 labels: r,
 datasets: n,
 title: i,
 stacked: o
} = e;
if (!u.includes(t) || !Array.isArray(r) || !Array.isArray(n)) return null;
let a = r.slice(0, 50);
if (0 === a.length || !a.every(e => "string" == typeof e)) return null;
let s = [];
for (let e of n.slice(0, 8)) {
 let u = function(e, u) {
  if ("object" != typeof e || null === e) return null;
  let {
   label: t,
   data: r
  } = e;
  if ("string" != typeof t || !Array.isArray(r)) return null;
  let n = r.slice(0, u),
   i = n.filter(e => "number" == typeof e && Number.isFinite(e));
  return i.length !== n.length ? null : {
   label: t,
   data: i
  }
 }(e, a.length);
 if (!u) return null;
 s.push(u)
}
return 0 === s.length ? null : {
 chart_type: t,
 labels: a,
 datasets: s,
 ..."string" == typeof i ? {
  title: i
 } : {},
 ..."boolean" == typeof o ? {
  stacked: o
 } : {}
}
}
e.s(["f", 0, t], 603874);
var r = e.i(90661),
n = e.i(615034),
i = e.i(363863),
o = e.i(117970),
a = e.i(588407),
s = e.i(678300);
let l = r.z.object({
 id: n.z.number(),
 name: i.z.string(),
 email: i.z.string().optional(),
 avatar_url: i.z.string().optional()
}).passthrough(),
c = r.z.object({
 version: o.z.literal(1),
 title: i.z.string(),
 columns: a.z.array(r.z.object({
  id: i.z.string().min(1),
  title: i.z.string()
 }).passthrough()).min(1),
 cards: a.z.array(r.z.object({
  id: i.z.string().min(1),
  column_id: i.z.string().min(1),
  title: i.z.string(),
  description: i.z.string(),
  assignees: a.z.array(l).optional()
 }).passthrough())
}).passthrough(),
D = ["__proto__", "constructor", "prototype"];

function f(e, u) {
let t = new Map(e.filter(e => e.length <= u && !D.includes(e)).map(e => [e, e])),
 r = new Set(t.values()),
 n = 1;
for (let u of [...e].sort()) {
 if (t.has(u)) continue;
 let e = `legacy-${n++}`;
 for (; r.has(e);) e = `legacy-${n++}`;
 r.add(e), t.set(u, e)
}
return t
}

function C(e) {
let u = c.safeParse(e);
if (!u.success) return null;
let t = u.data,
 r = new Set(t.columns.map(e => e.id));
if (r.size !== t.columns.length || new Set(t.cards.map(e => e.id)).size !== t.cards.length || t.cards.some(e => !r.has(e.column_id))) return null;
let n = f(t.columns.map(e => e.id), 100),
 i = new Set,
 o = new Map;
for (let e of t.columns) {
 let u = function(e, u) {
  let t = e.trim().slice(0, 100).trim() || "Untitled",
   r = t;
  for (let e = 2; u.has(r.toLowerCase()); e++) r = `${t.slice(0,94).trim()} ${e}`;
  return u.add(r.toLowerCase()), r
 }(e.title, i);
 o.set(e.id, {
  id: n.get(e.id) ?? e.id,
  label: u,
  color: (0, s.K)(u),
  group: (0, s.N)(u)
 })
}
let a = t.columns.flatMap(e => o.get(e.id) ?? []),
 l = {
  id: "name",
  name: "Name",
  type: "text"
 },
 D = {
  id: "status",
  name: "Status",
  type: "status",
  options: a.map(e => e.id),
  optionDefinitions: a
 },
 C = t.cards.some(e => e.description.trim()) ? {
  id: "notes",
  name: "Notes",
  type: "text"
 } : null,
 h = t.cards.some(e => e.assignees?.length) ? {
  id: "assignees",
  name: "Assignees",
  type: "person"
 } : null,
 d = f(t.cards.map(e => e.id), 200),
 p = t.cards.map(e => ({
  id: d.get(e.id) ?? e.id,
  cells: {
   [l.id]: e.title,
   [D.id]: o.get(e.column_id)?.id ?? null,
   ...C ? {
    [C.id]: e.description
   } : {},
   ...h ? {
    [h.id]: (e.assignees ?? []).map(e => e.name).join(", ")
   } : {}
  }
 }));
return (0, s.z)({
 version: 2,
 title: t.title.trim() || "Untitled board",
 columns: [l, D, ...C ? [C] : [], ...h ? [h] : []],
 rows: p,
 views: [{
  id: "board",
  name: "Board",
  query: s.g,
  layout: "board",
  groupBy: D.id
 }, {
  id: "all-records",
  name: "All records",
  query: s.g
 }]
})
}
e.s(["f", 0, C], 489510);
let h = ["replace", "insert_after", "insert_before"];

function d(e) {
return "object" != typeof e || null === e || Array.isArray(e) ? null : e
}

function p(e) {
return "string" == typeof e ? e : void 0
}

function B(e) {
return "number" == typeof e && Number.isFinite(e) ? e : void 0
}
let g = {
bulleted_list_item: "unordered",
numbered_list_item: "ordered"
};
e.s(["R", 0, function(e) {
return p(d(e)?.kind) ?? "missing"
}, "O", 0, function(e) {
let u = d(e),
 t = p(u?.body);
return t || (p(d(u?.item)?.title) ?? "")
}, "X", 0, function(e, {
agentSpans: u = !1
} = {}) {
var r, n;
let i = d(e);
if (!i) return null;
let o = u ? function(e) {
  let u = g[p(e.kind) ?? ""];
  if (u) return {
   ...e,
   kind: "list_item",
   list_type: u
  };
  if ("action_item" === e.kind && !d(e.item)) {
   let u = function(e) {
    let u = (p(e.title) ?? p(e.body))?.trim();
    if (!u) return null;
    let t = p(e.assignee)?.trim();
    return t ? {
     title: u,
     assignee: {
      display_name: t
     }
    } : {
     title: u
    }
   }(e);
   if (u) return {
    ...e,
    item: u
   }
  }
  return e
 }(i) : i,
 a = {
  span_id: p(o.span_id),
  indent_level: 1 === (r = o.indent_level) ? 1 : 2 * (2 === r)
 },
 l = p(o.body);
switch (o.kind) {
 case "heading":
  return {
   ...a, kind: "heading", level: 1 === (n = o.level) ? 1 : 3 === n ? 3 : 4 === n ? 4 : 5 === n ? 5 : 6 === n ? 6 : 2, body: l ?? ""
  };
 case "paragraph":
  return {
   ...a, kind: "paragraph", body: l ?? ""
  };
 case "list_item":
  return {
   ...a, kind: "list_item", list_type: "ordered" === o.list_type ? "ordered" : "unordered", body: l ?? ""
  };
 case "action_item": {
  let e, u = (e = d(o.item)) ? {
   action_item_id: p(e.action_item_id) ?? "",
   title: p(e.title) ?? "",
   assignee: function(e) {
    let u = d(e),
     t = p(u?.display_name)?.trim() || p(u?.name)?.trim();
    if (!t) return;
    let r = p(u?.user_id) ?? B(u?.user_id);
    return {
     display_name: t,
     user_id: r?.toString()
    }
   }(e.assignee),
   completed: "boolean" == typeof e.completed ? e.completed : void 0,
   start_msec: B(e.start_msec),
   end_msec: B(e.end_msec),
   evidence: Array.isArray(e.evidence) ? e.evidence : void 0
  } : null;
  return u ? {
   ...a,
   kind: "action_item",
   item: u
  } : null
 }
 case "button": {
  let e = function(e) {
   if (!Array.isArray(e) || 0 === e.length) return null;
   let u = [];
   for (let t of e) {
    let e = d(t),
     r = p(e?.button_id),
     n = p(e?.label);
    if (!e || void 0 === r || void 0 === n) return null;
    u.push({
     ...e,
     button_id: r,
     label: n
    })
   }
   return u
  }(o.buttons);
  return e ? {
   ...a,
   kind: "button",
   buttons: e
  } : null
 }
 case "html":
  return void 0 === l ? null : {
   ...a,
   kind: "html",
   body: l
  };
 case "mermaid":
  return {
   ...a, kind: "mermaid", body: l ?? ""
  };
 case "chart": {
  let e = t(o.chart);
  return e ? {
   ...a,
   kind: "chart",
   chart: e
  } : null
 }
 case "database": {
  let e = (0, s.z)(o.database);
  return e ? {
   ...a,
   kind: "database",
   database: e
  } : null
 }
 case "kanban": {
  let e = C(o.board);
  return e ? {
   ...a,
   kind: "database",
   database: e
  } : null
 }
 case "image": {
  let e = p(o.key)?.trim();
  if (!e) return null;
  let u = p(o.alt),
   t = B(o.width),
   r = B(o.height);
  return {
   ...a,
   kind: "image",
   key: e,
   ...u ? {
    alt: u
   } : {},
   ...t && t > 0 ? {
    width: t
   } : {},
   ...r && r > 0 ? {
    height: r
   } : {}
  }
 }
 case "suggestion": {
  let e = function(e) {
   let u = d(e);
   if (!u) return null;
   let t = u.op;
   return void 0 !== p(u.edit_id) && h.includes(t) && d(u.span) ? u : null
  }(o.suggestion);
  return e ? {
   ...a,
   kind: "suggestion",
   suggestion: e
  } : null
 }
 case "instruction": {
  let e = p(o.orphaned_from);
  return {
   ...a,
   kind: "instruction",
   body: l ?? "",
   ...void 0 === e ? {} : {
    orphaned_from: e
   }
  }
 }
 default:
  return null
}
}], 854456)
}, 287601, e => {
"use strict";

function u(e, u) {
return "object" == typeof e && null !== e && "type" in e && e.type === u
}
e.s(["j", 0, function(e) {
return u(e, "action_item")
}, "c", 0, function(e) {
return u(e, "blockquote")
}, "B", 0, function(e) {
return u(e, "button")
}, "b", 0, u, "z", 0, function(e) {
return "object" == typeof e && null !== e && "text" in e && !("type" in e)
}, "i", 0, function(e) {
return u(e, "chart")
}, "k", 0, function(e) {
return u(e, "code")
}, "T", 0, function(e) {
return u(e, "divider")
}, "l", 0, function(e) {
return u(e, "html")
}, "$", 0, function(e) {
return u(e, "image")
}, "S", 0, function(e) {
return u(e, "instruction")
}, "p", 0, function(e) {
return u(e, "list-item")
}, "m", 0, function(e) {
return "object" == typeof e && null !== e && "type" in e && "mention" === e.type
}, "D", 0, function(e) {
return u(e, "mermaid")
}, "E", 0, function(e) {
return u(e, "suggestion")
}, "R", 0, function(e) {
return u(e, "table")
}, "F", 0, function(e) {
return u(e, "tag")
}, "y", 0, function(e) {
return u(e, "unsupported")
}])
}]);

//# sourceMappingURL=3dk0t8ir7tqcf.js.map