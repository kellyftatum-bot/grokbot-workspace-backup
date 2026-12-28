(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 786182, (e, t, n) => {
 "use strict";
 var r = Object.prototype.hasOwnProperty,
  i = Object.prototype.toString,
  o = Object.defineProperty,
  l = Object.getOwnPropertyDescriptor,
  s = function(e) {
   return "function" == typeof Array.isArray ? Array.isArray(e) : "[object Array]" === i.call(e)
  },
  u = function(e) {
   if (!e || "[object Object]" !== i.call(e)) return !1;
   var t, n = r.call(e, "constructor"),
    o = e.constructor && e.constructor.prototype && r.call(e.constructor.prototype, "isPrototypeOf");
   if (e.constructor && !n && !o) return !1;
   for (t in e);
   return void 0 === t || r.call(e, t)
  },
  c = function(e, t) {
   o && "__proto__" === t.name ? o(e, t.name, {
    enumerable: !0,
    configurable: !0,
    value: t.newValue,
    writable: !0
   }) : e[t.name] = t.newValue
  },
  a = function(e, t) {
   if ("__proto__" === t) {
    if (!r.call(e, t)) return;
    else if (l) return l(e, t).value
   }
   return e[t]
  };
 t.exports = function e() {
  var t, n, r, i, o, l, f = arguments[0],
   h = 1,
   d = arguments.length,
   p = !1;
  for ("boolean" == typeof f && (p = f, f = arguments[1] || {}, h = 2), (null == f || "object" != typeof f && "function" != typeof f) && (f = {}); h < d; ++h)
   if (t = arguments[h], null != t)
    for (n in t) r = a(f, n), f !== (i = a(t, n)) && (p && i && (u(i) || (o = s(i))) ? (o ? (o = !1, l = r && s(r) ? r : []) : l = r && u(r) ? r : {}, c(f, {
     name: n,
     newValue: e(p, l, i)
    })) : void 0 !== i && c(f, {
     name: n,
     newValue: i
    }));
  return f
 }
}, 613495, e => {
 "use strict";

 function t(e, t) {
  let n = String(e);
  if ("string" != typeof t) throw TypeError("Expected character");
  let r = 0,
   i = n.indexOf(t);
  for (; - 1 !== i;) r++, i = n.indexOf(t, i + t.length);
  return r
 }
 var n = e.i(495338),
  r = e.i(111897),
  i = e.i(841218),
  o = e.i(352814);
 let l = "phrasing",
  s = ["autolink", "link", "image", "label"];

 function u(e) {
  this.enter({
   type: "link",
   title: null,
   url: "",
   children: []
  }, e)
 }

 function c(e) {
  this.config.enter.autolinkProtocol.call(this, e)
 }

 function a(e) {
  this.config.exit.autolinkProtocol.call(this, e)
 }

 function f(e) {
  this.config.exit.data.call(this, e);
  let t = this.stack[this.stack.length - 1];
  (0, n.N)("link" === t.type), t.url = "http://" + this.sliceSerialize(e)
 }

 function h(e) {
  this.config.exit.autolinkEmail.call(this, e)
 }

 function d(e) {
  this.exit(e)
 }

 function p(e) {
  ! function(e, t, n) {
   let r = (0, o.f)((n || {}).ignore || []),
    l = function(e) {
     let t = [];
     if (!Array.isArray(e)) throw TypeError("Expected find and replace tuple or list of tuples");
     let n = !e[0] || Array.isArray(e[0]) ? e : [e],
      r = -1;
     for (; ++r < n.length;) {
      var i;
      let e = n[r];
      t.push(["string" == typeof(i = e[0]) ? RegExp(function(e) {
       if ("string" != typeof e) throw TypeError("Expected a string");
       return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d")
      }(i), "g") : i, function(e) {
       return "function" == typeof e ? e : function() {
        return e
       }
      }(e[1])])
     }
     return t
    }(t),
    s = -1;
   for (; ++s < l.length;)(0, i.j)(e, "text", u);

   function u(e, t) {
    let n, i = -1;
    for (; ++i < t.length;) {
     let e = t[i],
      o = n ? n.children : void 0;
     if (r(e, o ? o.indexOf(e) : void 0, n)) return;
     n = e
    }
    if (n) return function(e, t) {
     let n = t[t.length - 1],
      r = l[s][0],
      i = l[s][1],
      o = 0,
      u = n.children.indexOf(e),
      c = !1,
      a = [];
     r.lastIndex = 0;
     let f = r.exec(e.value);
     for (; f;) {
      let n = f.index,
       l = {
        index: f.index,
        input: f.input,
        stack: [...t, e]
       },
       s = i(...f, l);
      if ("string" == typeof s && (s = s.length > 0 ? {
        type: "text",
        value: s
       } : void 0), !1 === s ? r.lastIndex = n + 1 : (o !== n && a.push({
        type: "text",
        value: e.value.slice(o, n)
       }), Array.isArray(s) ? a.push(...s) : s && a.push(s), o = n + f[0].length, c = !0), !r.global) break;
      f = r.exec(e.value)
     }
     return c ? (o < e.value.length && a.push({
      type: "text",
      value: e.value.slice(o)
     }), n.children.splice(u, 1, ...a)) : a = [e], u + a.length
    }(e, t)
   }
  }(e, [
   [/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, m],
   [/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu, g]
  ], {
   ignore: ["link", "linkReference"]
  })
 }

 function m(e, n, r, i, o) {
  let l, s = "";
  if (!k(o)) return !1;
  if (/^w/i.test(n) && (r = n + r, n = "", s = "http://"), (l = r.split(".")).length < 2 || l[l.length - 1] && (/_/.test(l[l.length - 1]) || !/[a-zA-Z\d]/.test(l[l.length - 1])) || l[l.length - 2] && (/_/.test(l[l.length - 2]) || !/[a-zA-Z\d]/.test(l[l.length - 2]))) return !1;
  let u = function(e) {
   let n = /[!"&'),.:;<>?\]}]+$/.exec(e);
   if (!n) return [e, void 0];
   e = e.slice(0, n.index);
   let r = n[0],
    i = r.indexOf(")"),
    o = t(e, "("),
    l = t(e, ")");
   for (; - 1 !== i && o > l;) e += r.slice(0, i + 1), i = (r = r.slice(i + 1)).indexOf(")"), l++;
   return [e, r]
  }(r + i);
  if (!u[0]) return !1;
  let c = {
   type: "link",
   title: null,
   url: s + n + u[0],
   children: [{
    type: "text",
    value: n + u[0]
   }]
  };
  return u[1] ? [c, {
   type: "text",
   value: u[1]
  }] : c
 }

 function g(e, t, n, r) {
  return !(!k(r, !0) || /[-\d_]$/.test(n)) && {
   type: "link",
   title: null,
   url: "mailto:" + t + "@" + n,
   children: [{
    type: "text",
    value: t + "@" + n
   }]
  }
 }

 function k(e, t) {
  let n = e.input.charCodeAt(e.index - 1);
  return (0 === e.index || (0, r.m)(n) || (0, r.L)(n)) && (!t || 47 !== n)
 }
 e.s(["G", 0, function() {
  return {
   transforms: [p],
   enter: {
    literalAutolink: u,
    literalAutolinkEmail: c,
    literalAutolinkHttp: c,
    literalAutolinkWww: c
   },
   exit: {
    literalAutolink: d,
    literalAutolinkEmail: h,
    literalAutolinkHttp: a,
    literalAutolinkWww: f
   }
  }
 }, "O", 0, function() {
  return {
   unsafe: [{
    character: "@",
    before: "[+\\-.\\w]",
    after: "[\\-.\\w]",
    inConstruct: l,
    notInConstruct: s
   }, {
    character: ".",
    before: "[Ww]",
    after: "[\\-.\\w]",
    inConstruct: l,
    notInConstruct: s
   }, {
    character: ":",
    before: "[ps]",
    after: "\\/",
    inConstruct: l,
    notInConstruct: s
   }]
  }
 }], 613495)
}, 819931, 613345, 418943, 55610, 35880, 976545, 816955, 442398, 825571, 469758, 135233, 949855, e => {
 "use strict";
 var t = e.i(495338),
  n = e.i(387404);

 function r() {
  this.buffer()
 }

 function i(e) {
  this.enter({
   type: "footnoteReference",
   identifier: "",
   label: ""
  }, e)
 }

 function o() {
  this.buffer()
 }

 function l(e) {
  this.enter({
   type: "footnoteDefinition",
   identifier: "",
   label: "",
   children: []
  }, e)
 }

 function s(e) {
  let r = this.resume(),
   i = this.stack[this.stack.length - 1];
  (0, t.N)("footnoteReference" === i.type), i.identifier = (0, n.f)(this.sliceSerialize(e)).toLowerCase(), i.label = r
 }

 function u(e) {
  this.exit(e)
 }

 function c(e) {
  let r = this.resume(),
   i = this.stack[this.stack.length - 1];
  (0, t.N)("footnoteDefinition" === i.type), i.identifier = (0, n.f)(this.sliceSerialize(e)).toLowerCase(), i.label = r
 }

 function a(e) {
  this.exit(e)
 }

 function f(e, t, n, r) {
  let i = n.createTracker(r),
   o = i.move("[^"),
   l = n.enter("footnoteReference"),
   s = n.enter("reference");
  return o += i.move(n.safe(n.associationId(e), {
   after: "]",
   before: o
  })), s(), l(), o += i.move("]")
 }

 function h(e, t, n) {
  return 0 === t ? e : d(e, t, n)
 }

 function d(e, t, n) {
  return (n ? "" : "    ") + e
 }
 f.peek = function() {
  return "["
 }, e.s(["c", 0, function() {
  return {
   enter: {
    gfmFootnoteCallString: r,
    gfmFootnoteCall: i,
    gfmFootnoteDefinitionLabelString: o,
    gfmFootnoteDefinition: l
   },
   exit: {
    gfmFootnoteCallString: s,
    gfmFootnoteCall: u,
    gfmFootnoteDefinitionLabelString: c,
    gfmFootnoteDefinition: a
   }
  }
 }, "v", 0, function(e) {
  let t = !1;
  return e && e.firstLineBlank && (t = !0), {
   handlers: {
    footnoteDefinition: function(e, n, r, i) {
     let o = r.createTracker(i),
      l = o.move("[^"),
      s = r.enter("footnoteDefinition"),
      u = r.enter("label");
     return l += o.move(r.safe(r.associationId(e), {
      before: l,
      after: "]"
     })), u(), l += o.move("]:"), e.children && e.children.length > 0 && (o.shift(4), l += o.move((t ? "\n" : " ") + r.indentLines(r.containerFlow(e, o.current()), t ? d : h))), s(), l
    },
    footnoteReference: f
   },
   unsafe: [{
    character: "[",
    inConstruct: ["label", "phrasing", "reference"]
   }]
  }
 }], 819931);
 let p = ["autolink", "destinationLiteral", "destinationRaw", "reference", "titleQuote", "titleApostrophe"];

 function m(e) {
  this.enter({
   type: "delete",
   children: []
  }, e)
 }

 function g(e) {
  this.exit(e)
 }

 function k(e, t, n, r) {
  let i = n.createTracker(r),
   o = n.enter("strikethrough"),
   l = i.move("~~");
  return l += n.containerPhrasing(e, {
   ...i.current(),
   before: l,
   after: "~"
  }), l += i.move("~~"), o(), l
 }

 function x(e) {
  return e.length
 }

 function v(e) {
  let t = "string" == typeof e ? e.codePointAt(0) : 0;
  return 67 === t || 99 === t ? 99 : 76 === t || 108 === t ? 108 : 114 * (82 === t || 114 === t)
 }

 function y(e, t, n) {
  return ">" + (n ? "" : " ") + e
 }

 function b(e, t) {
  return w(e, t.inConstruct, !0) && !w(e, t.notInConstruct, !1)
 }

 function w(e, t, n) {
  if ("string" == typeof t && (t = [t]), !t || 0 === t.length) return n;
  let r = -1;
  for (; ++r < t.length;)
   if (e.includes(t[r])) return !0;
  return !1
 }
 k.peek = function() {
  return "~"
 }, e.s(["Q", 0, function() {
  return {
   canContainEols: ["delete"],
   enter: {
    strikethrough: m
   },
   exit: {
    strikethrough: g
   }
  }
 }, "C", 0, function() {
  return {
   unsafe: [{
    character: "~",
    inConstruct: "phrasing",
    notInConstruct: p
   }],
   handlers: {
    delete: k
   }
  }
 }], 613345), e.s(["f", 0, function(e, t) {
  let n = t || {},
   r = (n.align || []).concat(),
   i = n.stringLength || x,
   o = [],
   l = [],
   s = [],
   u = [],
   c = 0,
   a = -1;
  for (; ++a < e.length;) {
   let t = [],
    r = [],
    o = -1;
   for (e[a].length > c && (c = e[a].length); ++o < e[a].length;) {
    var f;
    let l = null == (f = e[a][o]) ? "" : String(f);
    if (!1 !== n.alignDelimiters) {
     let e = i(l);
     r[o] = e, (void 0 === u[o] || e > u[o]) && (u[o] = e)
    }
    t.push(l)
   }
   l[a] = t, s[a] = r
  }
  let h = -1;
  if ("object" == typeof r && "length" in r)
   for (; ++h < c;) o[h] = v(r[h]);
  else {
   let e = v(r);
   for (; ++h < c;) o[h] = e
  }
  h = -1;
  let d = [],
   p = [];
  for (; ++h < c;) {
   let e = o[h],
    t = "",
    r = "";
   99 === e ? (t = ":", r = ":") : 108 === e ? t = ":" : 114 === e && (r = ":");
   let i = !1 === n.alignDelimiters ? 1 : Math.max(1, u[h] - t.length - r.length),
    l = t + "-".repeat(i) + r;
   !1 !== n.alignDelimiters && ((i = t.length + i + r.length) > u[h] && (u[h] = i), p[h] = i), d[h] = l
  }
  l.splice(1, 0, d), s.splice(1, 0, p), a = -1;
  let m = [];
  for (; ++a < l.length;) {
   let e = l[a],
    t = s[a];
   h = -1;
   let r = [];
   for (; ++h < c;) {
    let i = e[h] || "",
     l = "",
     s = "";
    if (!1 !== n.alignDelimiters) {
     let e = u[h] - (t[h] || 0),
      n = o[h];
     114 === n ? l = " ".repeat(e) : 99 === n ? e % 2 ? (l = " ".repeat(e / 2 + .5), s = " ".repeat(e / 2 - .5)) : s = l = " ".repeat(e / 2) : s = " ".repeat(e)
    }!1 === n.delimiterStart || h || r.push("|"), !1 !== n.padding && (!1 !== n.alignDelimiters || "" !== i) && (!1 !== n.delimiterStart || h) && r.push(" "), !1 !== n.alignDelimiters && r.push(l), r.push(i), !1 !== n.alignDelimiters && r.push(s), !1 !== n.padding && r.push(" "), (!1 !== n.delimiterEnd || h !== c - 1) && r.push("|")
   }
   m.push(!1 === n.delimiterEnd ? r.join("").replace(/ +$/, "") : r.join(""))
  }
  return m.join("\n")
 }], 418943), e.s(["f", 0, function(e, t, n, r) {
  let i = n.enter("blockquote"),
   o = n.createTracker(r);
  o.move("> "), o.shift(2);
  let l = n.indentLines(n.containerFlow(e, o.current()), y);
  return i(), l
 }], 55610), e.s(["f", 0, b], 35880), e.s(["f", 0, function(e, t, n, r) {
  let i = -1;
  for (; ++i < n.unsafe.length;)
   if ("\n" === n.unsafe[i].character && b(n.stack, n.unsafe[i])) return /[ \t]/.test(r.before) ? "" : " ";
  return "\\\n"
 }], 976545);
 var S = e.i(639697);

 function C(e, t) {
  return !!(!1 === t.options.fences && e.value && !e.lang && /[^ \r\n]/.test(e.value) && !/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(e.value))
 }

 function E(e, t, n) {
  return (n ? "" : "    ") + e
 }

 function T(e) {
  let t = e.options.quote || '"';
  if ('"' !== t && "'" !== t) throw Error("Cannot serialize title with `" + t + "` for `options.quote`, expected `\"`, or `'`");
  return t
 }
 e.s(["f", 0, C], 816955), e.s(["f", 0, function(e, t, n, r) {
  let i = function(e) {
    let t = e.options.fence || "`";
    if ("`" !== t && "~" !== t) throw Error("Cannot serialize code with `" + t + "` for `options.fence`, expected `` ` `` or `~`");
    return t
   }(n),
   o = e.value || "",
   l = "`" === i ? "GraveAccent" : "Tilde";
  if (C(e, n)) {
   let e = n.enter("codeIndented"),
    t = n.indentLines(o, E);
   return e(), t
  }
  let s = n.createTracker(r),
   u = i.repeat(Math.max((0, S.f)(o, i) + 1, 3)),
   c = n.enter("codeFenced"),
   a = s.move(u);
  if (e.lang) {
   let t = n.enter(`codeFencedLang${l}`);
   a += s.move(n.safe(e.lang, {
    before: a,
    after: " ",
    encode: ["`"],
    ...s.current()
   })), t()
  }
  if (e.lang && e.meta) {
   let t = n.enter(`codeFencedMeta${l}`);
   a += s.move(" "), a += s.move(n.safe(e.meta, {
    before: a,
    after: "\n",
    encode: ["`"],
    ...s.current()
   })), t()
  }
  return a += s.move("\n"), o && (a += s.move(o + "\n")), a += s.move(u), c(), a
 }], 442398), e.s(["f", 0, T], 825571), e.s(["f", 0, function(e, t, n, r) {
  let i = T(n),
   o = '"' === i ? "Quote" : "Apostrophe",
   l = n.enter("definition"),
   s = n.enter("label"),
   u = n.createTracker(r),
   c = u.move("[");
  return c += u.move(n.safe(n.associationId(e), {
   before: c,
   after: "]",
   ...u.current()
  })), c += u.move("]: "), s(), !e.url || /[\0- \u007F]/.test(e.url) ? (s = n.enter("destinationLiteral"), c += u.move("<"), c += u.move(n.safe(e.url, {
   before: c,
   after: ">",
   ...u.current()
  })), c += u.move(">")) : (s = n.enter("destinationRaw"), c += u.move(n.safe(e.url, {
   before: c,
   after: e.title ? " " : "\n",
   ...u.current()
  }))), s(), e.title && (s = n.enter(`title${o}`), c += u.move(" " + i), c += u.move(n.safe(e.title, {
   before: c,
   after: i,
   ...u.current()
  })), c += u.move(i), s()), l(), c
 }], 469758), e.s(["f", 0, function(e) {
  let t = e.options.emphasis || "*";
  if ("*" !== t && "_" !== t) throw Error("Cannot serialize emphasis with `" + t + "` for `options.emphasis`, expected `*`, or `_`");
  return t
 }], 135233), e.s(["f", 0, function(e) {
  return "&#x" + e.toString(16).toUpperCase() + ";"
 }], 949855)
}, 970194, 905028, 195630, e => {
 "use strict";
 var t = e.i(613495),
  n = e.i(819931),
  r = e.i(613345),
  i = e.i(495338),
  o = e.i(418943),
  l = e.i(55610),
  s = e.i(976545),
  u = e.i(442398),
  c = e.i(469758),
  a = e.i(736683),
  f = e.i(949855),
  h = e.i(841218),
  d = e.i(481062),
  p = e.i(142263);

 function m(e, t) {
  let n = !1;
  return (0, d.f)(e, function(e) {
   if ("value" in e && /\r?\n|\r/.test(e.value) || "break" === e.type) return n = !0, h.L
  }), !!((!e.depth || e.depth < 3) && (0, p.f)(e) && (t.options.setext || n))
 }

 function g(e) {
  return e.value || ""
 }
 e.s(["f", 0, m], 905028), g.peek = function() {
  return "<"
 };
 var k = e.i(825571);

 function x(e, t, n, r) {
  let i = (0, k.f)(n),
   o = '"' === i ? "Quote" : "Apostrophe",
   l = n.enter("image"),
   s = n.enter("label"),
   u = n.createTracker(r),
   c = u.move("![");
  return c += u.move(n.safe(e.alt, {
   before: c,
   after: "]",
   ...u.current()
  })), c += u.move("]("), s(), !e.url && e.title || /[\0- \u007F]/.test(e.url) ? (s = n.enter("destinationLiteral"), c += u.move("<"), c += u.move(n.safe(e.url, {
   before: c,
   after: ">",
   ...u.current()
  })), c += u.move(">")) : (s = n.enter("destinationRaw"), c += u.move(n.safe(e.url, {
   before: c,
   after: e.title ? " " : ")",
   ...u.current()
  }))), s(), e.title && (s = n.enter(`title${o}`), c += u.move(" " + i), c += u.move(n.safe(e.title, {
   before: c,
   after: i,
   ...u.current()
  })), c += u.move(i), s()), c += u.move(")"), l(), c
 }

 function v(e, t, n, r) {
  let i = e.referenceType,
   o = n.enter("imageReference"),
   l = n.enter("label"),
   s = n.createTracker(r),
   u = s.move("!["),
   c = n.safe(e.alt, {
    before: u,
    after: "]",
    ...s.current()
   });
  u += s.move(c + "]["), l();
  let a = n.stack;
  n.stack = [], l = n.enter("reference");
  let f = n.safe(n.associationId(e), {
   before: u,
   after: "]",
   ...s.current()
  });
  return l(), n.stack = a, o(), "full" !== i && c && c === f ? "shortcut" === i ? u = u.slice(0, -1) : u += s.move("]") : u += s.move(f + "]"), u
 }

 function y(e, t, n) {
  let r = e.value || "",
   i = "`",
   o = -1;
  for (; RegExp("(^|[^`])" + i + "([^`]|$)").test(r);) i += "`";
  for (/[^ \r\n]/.test(r) && (/^[ \r\n]/.test(r) && /[ \r\n]$/.test(r) || /^`|`$/.test(r)) && (r = " " + r + " "); ++o < n.unsafe.length;) {
   let e, t = n.unsafe[o],
    i = n.compilePattern(t);
   if (t.atBreak)
    for (; e = i.exec(r);) {
     let t = e.index;
     10 === r.charCodeAt(t) && 13 === r.charCodeAt(t - 1) && t--, r = r.slice(0, t) + " " + r.slice(e.index + 1)
    }
  }
  return i + r + i
 }

 function b(e, t) {
  let n = (0, p.f)(e);
  return !!(!t.options.resourceLink && e.url && !e.title && e.children && 1 === e.children.length && "text" === e.children[0].type && (n === e.url || "mailto:" + n === e.url) && /^[a-z][a-z+.-]+:/i.test(e.url) && !/[\0- <>\u007F]/.test(e.url))
 }

 function w(e, t, n, r) {
  let i, o, l = (0, k.f)(n),
   s = '"' === l ? "Quote" : "Apostrophe",
   u = n.createTracker(r);
  if (b(e, n)) {
   let t = n.stack;
   n.stack = [], i = n.enter("autolink");
   let r = u.move("<");
   return r += u.move(n.containerPhrasing(e, {
    before: r,
    after: ">",
    ...u.current()
   })), r += u.move(">"), i(), n.stack = t, r
  }
  i = n.enter("link"), o = n.enter("label");
  let c = u.move("[");
  return c += u.move(n.containerPhrasing(e, {
   before: c,
   after: "](",
   ...u.current()
  })), c += u.move("]("), o(), !e.url && e.title || /[\0- \u007F]/.test(e.url) ? (o = n.enter("destinationLiteral"), c += u.move("<"), c += u.move(n.safe(e.url, {
   before: c,
   after: ">",
   ...u.current()
  })), c += u.move(">")) : (o = n.enter("destinationRaw"), c += u.move(n.safe(e.url, {
   before: c,
   after: e.title ? " " : ")",
   ...u.current()
  }))), o(), e.title && (o = n.enter(`title${s}`), c += u.move(" " + l), c += u.move(n.safe(e.title, {
   before: c,
   after: l,
   ...u.current()
  })), c += u.move(l), o()), c += u.move(")"), i(), c
 }

 function S(e, t, n, r) {
  let i = e.referenceType,
   o = n.enter("linkReference"),
   l = n.enter("label"),
   s = n.createTracker(r),
   u = s.move("["),
   c = n.containerPhrasing(e, {
    before: u,
    after: "]",
    ...s.current()
   });
  u += s.move(c + "]["), l();
  let a = n.stack;
  n.stack = [], l = n.enter("reference");
  let f = n.safe(n.associationId(e), {
   before: u,
   after: "]",
   ...s.current()
  });
  return l(), n.stack = a, o(), "full" !== i && c && c === f ? "shortcut" === i ? u = u.slice(0, -1) : u += s.move("]") : u += s.move(f + "]"), u
 }

 function C(e) {
  let t = e.options.bullet || "*";
  if ("*" !== t && "+" !== t && "-" !== t) throw Error("Cannot serialize items with `" + t + "` for `options.bullet`, expected `*`, `+`, or `-`");
  return t
 }

 function E(e) {
  let t = e.options.rule || "*";
  if ("*" !== t && "-" !== t && "_" !== t) throw Error("Cannot serialize rules with `" + t + "` for `options.rule`, expected `*`, `-`, or `_`");
  return t
 }
 x.peek = function() {
  return "!"
 }, v.peek = function() {
  return "!"
 }, y.peek = function() {
  return "`"
 }, w.peek = function(e, t, n) {
  return b(e, n) ? "<" : "["
 }, S.peek = function() {
  return "["
 };
 let T = (0, e.i(352814).f)(["break", "delete", "emphasis", "footnote", "footnoteReference", "image", "imageReference", "inlineCode", "inlineMath", "link", "linkReference", "mdxJsxTextElement", "mdxTextExpression", "strong", "text", "textDirective"]);
 var I = e.i(13940);

 function F(e, t, n, r) {
  let i = function(e) {
    let t = e.options.strong || "*";
    if ("*" !== t && "_" !== t) throw Error("Cannot serialize strong with `" + t + "` for `options.strong`, expected `*`, or `_`");
    return t
   }(n),
   o = n.enter("strong"),
   l = n.createTracker(r),
   s = l.move(i + i),
   u = l.move(n.containerPhrasing(e, {
    after: i,
    before: s,
    ...l.current()
   })),
   c = u.charCodeAt(0),
   a = (0, I.f)(r.before.charCodeAt(r.before.length - 1), c, i);
  a.inside && (u = (0, f.f)(c) + u.slice(1));
  let h = u.charCodeAt(u.length - 1),
   d = (0, I.f)(r.after.charCodeAt(0), h, i);
  d.inside && (u = u.slice(0, -1) + (0, f.f)(h));
  let p = l.move(i + i);
  return o(), n.attentionEncodeSurroundingInfo = {
   after: d.outside,
   before: a.outside
  }, s + u + p
 }
 F.peek = function(e, t, n) {
  return n.options.strong || "*"
 };
 let z = {
  blockquote: l.f,
  break: s.f,
  code: u.f,
  definition: c.f,
  emphasis: a.f,
  hardBreak: s.f,
  heading: function(e, t, n, r) {
   let i = Math.max(Math.min(6, e.depth || 1), 1),
    o = n.createTracker(r);
   if (m(e, n)) {
    let t = n.enter("headingSetext"),
     r = n.enter("phrasing"),
     l = n.containerPhrasing(e, {
      ...o.current(),
      before: "\n",
      after: "\n"
     });
    return r(), t(), l + "\n" + (1 === i ? "=" : "-").repeat(l.length - (Math.max(l.lastIndexOf("\r"), l.lastIndexOf("\n")) + 1))
   }
   let l = "#".repeat(i),
    s = n.enter("headingAtx"),
    u = n.enter("phrasing");
   o.move(l + " ");
   let c = n.containerPhrasing(e, {
    before: "# ",
    after: "\n",
    ...o.current()
   });
   return /^[\t ]/.test(c) && (c = (0, f.f)(c.charCodeAt(0)) + c.slice(1)), c = c ? l + " " + c : l, n.options.closeAtx && (c += " " + l), u(), s(), c
  },
  html: g,
  image: x,
  imageReference: v,
  inlineCode: y,
  link: w,
  linkReference: S,
  list: function(e, t, n, r) {
   let i = n.enter("list"),
    o = n.bulletCurrent,
    l = e.ordered ? function(e) {
     let t = e.options.bulletOrdered || ".";
     if ("." !== t && ")" !== t) throw Error("Cannot serialize items with `" + t + "` for `options.bulletOrdered`, expected `.` or `)`");
     return t
    }(n) : C(n),
    s = e.ordered ? "." === l ? ")" : "." : function(e) {
     let t = C(e),
      n = e.options.bulletOther;
     if (!n) return "*" === t ? "-" : "*";
     if ("*" !== n && "+" !== n && "-" !== n) throw Error("Cannot serialize items with `" + n + "` for `options.bulletOther`, expected `*`, `+`, or `-`");
     if (n === t) throw Error("Expected `bullet` (`" + t + "`) and `bulletOther` (`" + n + "`) to be different");
     return n
    }(n),
    u = !!t && !!n.bulletLastUsed && l === n.bulletLastUsed;
   if (!e.ordered) {
    let t = e.children ? e.children[0] : void 0;
    if ("*" !== l && "-" !== l || !t || t.children && t.children[0] || "list" !== n.stack[n.stack.length - 1] || "listItem" !== n.stack[n.stack.length - 2] || "list" !== n.stack[n.stack.length - 3] || "listItem" !== n.stack[n.stack.length - 4] || 0 !== n.indexStack[n.indexStack.length - 1] || 0 !== n.indexStack[n.indexStack.length - 2] || 0 !== n.indexStack[n.indexStack.length - 3] || (u = !0), E(n) === l && t) {
     let t = -1;
     for (; ++t < e.children.length;) {
      let n = e.children[t];
      if (n && "listItem" === n.type && n.children && n.children[0] && "thematicBreak" === n.children[0].type) {
       u = !0;
       break
      }
     }
    }
   }
   u && (l = s), n.bulletCurrent = l;
   let c = n.containerFlow(e, r);
   return n.bulletLastUsed = l, n.bulletCurrent = o, i(), c
  },
  listItem: function(e, t, n, r) {
   let i = function(e) {
     let t = e.options.listItemIndent || "one";
     if ("tab" !== t && "one" !== t && "mixed" !== t) throw Error("Cannot serialize items with `" + t + "` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");
     return t
    }(n),
    o = n.bulletCurrent || C(n);
   t && "list" === t.type && t.ordered && (o = ("number" == typeof t.start && t.start > -1 ? t.start : 1) + (!1 === n.options.incrementListMarker ? 0 : t.children.indexOf(e)) + o);
   let l = o.length + 1;
   ("tab" === i || "mixed" === i && (t && "list" === t.type && t.spread || e.spread)) && (l = 4 * Math.ceil(l / 4));
   let s = n.createTracker(r);
   s.move(o + " ".repeat(l - o.length)), s.shift(l);
   let u = n.enter("listItem"),
    c = n.indentLines(n.containerFlow(e, s.current()), function(e, t, n) {
     return t ? (n ? "" : " ".repeat(l)) + e : (n ? o : o + " ".repeat(l - o.length)) + e
    });
   return u(), c
  },
  paragraph: function(e, t, n, r) {
   let i = n.enter("paragraph"),
    o = n.enter("phrasing"),
    l = n.containerPhrasing(e, r);
   return o(), i(), l
  },
  root: function(e, t, n, r) {
   return (e.children.some(function(e) {
    return T(e)
   }) ? n.containerPhrasing : n.containerFlow).call(n, e, r)
  },
  strong: F,
  text: function(e, t, n, r) {
   return n.safe(e.value, r)
  },
  thematicBreak: function(e, t, n) {
   let r = (E(n) + (n.options.ruleSpaces ? " " : "")).repeat(function(e) {
    let t = e.options.ruleRepetition || 3;
    if (t < 3) throw Error("Cannot serialize rules with repetition `" + t + "` for `options.ruleRepetition`, expected `3` or more");
    return t
   }(n));
   return n.options.ruleSpaces ? r.slice(0, -1) : r
  }
 };

 function A(e) {
  let t = e._align;
  (0, i.N)(t, "expected `_align` on table"), this.enter({
   type: "table",
   align: t.map(function(e) {
    return "none" === e ? null : e
   }),
   children: []
  }, e), this.data.inTable = !0
 }

 function L(e) {
  this.exit(e), this.data.inTable = void 0
 }

 function R(e) {
  this.enter({
   type: "tableRow",
   children: []
  }, e)
 }

 function P(e) {
  this.exit(e)
 }

 function _(e) {
  this.enter({
   type: "tableCell",
   children: []
  }, e)
 }

 function D(e) {
  let t = this.resume();
  this.data.inTable && (t = t.replace(/\\([\\|])/g, M));
  let n = this.stack[this.stack.length - 1];
  (0, i.N)("inlineCode" === n.type), n.value = t, this.exit(e)
 }

 function M(e, t) {
  return "|" === t ? t : e
 }

 function O(e) {
  let t = this.stack[this.stack.length - 2];
  (0, i.N)("listItem" === t.type), t.checked = "taskListCheckValueChecked" === e.type
 }

 function j(e) {
  let t = this.stack[this.stack.length - 2];
  if (t && "listItem" === t.type && "boolean" == typeof t.checked) {
   let e = this.stack[this.stack.length - 1];
   (0, i.N)("paragraph" === e.type);
   let n = e.children[0];
   if (n && "text" === n.type) {
    let r, i = t.children,
     o = -1;
    for (; ++o < i.length;) {
     let e = i[o];
     if ("paragraph" === e.type) {
      r = e;
      break
     }
    }
    r === e && (n.value = n.value.slice(1), 0 === n.value.length ? e.children.shift() : e.position && n.position && "number" == typeof n.position.start.offset && (n.position.start.column++, n.position.start.offset++, e.position.start = Object.assign({}, n.position.start)))
   }
  }
  this.exit(e)
 }

 function B(e, t, n, r) {
  let i = e.children[0],
   o = "boolean" == typeof e.checked && i && "paragraph" === i.type,
   l = "[" + (e.checked ? "x" : " ") + "] ",
   s = n.createTracker(r);
  o && s.move(l);
  let u = z.listItem(e, t, n, {
   ...r,
   ...s.current()
  });
  return o && (u = u.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/, function(e) {
   return e + l
  })), u
 }
 e.s(["f", 0, z], 195630), e.s(["Q", 0, function() {
  return [(0, t.G)(), (0, n.c)(), (0, r.Q)(), {
   enter: {
    table: A,
    tableData: _,
    tableHeader: _,
    tableRow: R
   },
   exit: {
    codeText: D,
    table: L,
    tableData: P,
    tableHeader: P,
    tableRow: P
   }
  }, {
   exit: {
    taskListCheckValueChecked: O,
    taskListCheckValueUnchecked: O,
    paragraph: j
   }
  }]
 }, "K", 0, function(e) {
  return {
   extensions: [(0, t.O)(), (0, n.v)(e), (0, r.C)(), function(e) {
    let t = e || {},
     n = t.tableCellPadding,
     r = t.tablePipeAlign,
     i = t.stringLength,
     l = n ? " " : "|";
    return {
     unsafe: [{
      character: "\r",
      inConstruct: "tableCell"
     }, {
      character: "\n",
      inConstruct: "tableCell"
     }, {
      atBreak: !0,
      character: "|",
      after: "[	 :-]"
     }, {
      character: "|",
      inConstruct: "tableCell"
     }, {
      atBreak: !0,
      character: ":",
      after: "-"
     }, {
      atBreak: !0,
      character: "-",
      after: "[:|-]"
     }],
     handlers: {
      inlineCode: function(e, t, n) {
       let r = z.inlineCode(e, t, n);
       return n.stack.includes("tableCell") && (r = r.replace(/\|/g, "\\$&")), r
      },
      table: function(e, t, n, r) {
       return u(function(e, t, n) {
        let r = e.children,
         i = -1,
         o = [],
         l = t.enter("table");
        for (; ++i < r.length;) o[i] = c(r[i], t, n);
        return l(), o
       }(e, n, r), e.align)
      },
      tableCell: s,
      tableRow: function(e, t, n, r) {
       let i = u([c(e, n, r)]);
       return i.slice(0, i.indexOf("\n"))
      }
     }
    };

    function s(e, t, n, r) {
     let i = n.enter("tableCell"),
      o = n.enter("phrasing"),
      s = n.containerPhrasing(e, {
       ...r,
       before: l,
       after: l
      });
     return o(), i(), s
    }

    function u(e, t) {
     return (0, o.f)(e, {
      align: t,
      alignDelimiters: r,
      padding: n,
      stringLength: i
     })
    }

    function c(e, t, n) {
     let r = e.children,
      i = -1,
      o = [],
      l = t.enter("tableRow");
     for (; ++i < r.length;) o[i] = s(r[i], e, t, n);
     return l(), o
    }
   }(e), {
    unsafe: [{
     atBreak: !0,
     character: "-",
     after: "[:|-]"
    }],
    handlers: {
     listItem: B
    }
   }]
  }
 }], 970194)
}, 736683, 13940, e => {
 "use strict";
 var t = e.i(135233),
  n = e.i(949855),
  r = e.i(309473);

 function i(e, t, n) {
  let i = (0, r.f)(e),
   o = (0, r.f)(t);
  return void 0 === i ? void 0 === o ? "_" === n ? {
   inside: !0,
   outside: !0
  } : {
   inside: !1,
   outside: !1
  } : 1 === o ? {
   inside: !0,
   outside: !0
  } : {
   inside: !1,
   outside: !0
  } : 1 === i ? void 0 === o ? {
   inside: !1,
   outside: !1
  } : 1 === o ? {
   inside: !0,
   outside: !0
  } : {
   inside: !1,
   outside: !1
  } : void 0 === o ? {
   inside: !1,
   outside: !1
  } : 1 === o ? {
   inside: !0,
   outside: !1
  } : {
   inside: !1,
   outside: !1
  }
 }

 function o(e, r, o, l) {
  let s = (0, t.f)(o),
   u = o.enter("emphasis"),
   c = o.createTracker(l),
   a = c.move(s),
   f = c.move(o.containerPhrasing(e, {
    after: s,
    before: a,
    ...c.current()
   })),
   h = f.charCodeAt(0),
   d = i(l.before.charCodeAt(l.before.length - 1), h, s);
  d.inside && (f = (0, n.f)(h) + f.slice(1));
  let p = f.charCodeAt(f.length - 1),
   m = i(l.after.charCodeAt(0), p, s);
  m.inside && (f = f.slice(0, -1) + (0, n.f)(p));
  let g = c.move(s);
  return u(), o.attentionEncodeSurroundingInfo = {
   after: m.outside,
   before: d.outside
  }, a + f + g
 }
 e.s(["f", 0, i], 13940), o.peek = function(e, t, n) {
  return n.options.emphasis || "*"
 }, e.s(["f", 0, o], 736683)
}, 142263, e => {
 "use strict";
 let t = {};

 function n(e, t, n) {
  var i;
  if ((i = e) && "object" == typeof i) {
   if ("value" in e) return "html" !== e.type || n ? e.value : "";
   if (t && "alt" in e && e.alt) return e.alt;
   if ("children" in e) return r(e.children, t, n)
  }
  return Array.isArray(e) ? r(e, t, n) : ""
 }

 function r(e, t, r) {
  let i = [],
   o = -1;
  for (; ++o < e.length;) i[o] = n(e[o], t, r);
  return i.join("")
 }
 e.s(["f", 0, function(e, r) {
  let i = r || t;
  return n(e, "boolean" != typeof i.includeImageAlt || i.includeImageAlt, "boolean" != typeof i.includeHtml || i.includeHtml)
 }])
}, 630171, 765497, 577347, 856624, 175774, 987829, 809868, 615193, 696649, 830863, 533231, 210593, 110644, e => {
 "use strict";
 var t = e.i(632128),
  n = e.i(309473),
  r = e.i(313543);

 function i(e, t) {
  e.column += t, e.offset += t, e._bufferIndex += t
 }
 e.s(["f", 0, {
  name: "attention",
  resolveAll: function(e, n) {
   let o, l, s, u, c, a, f, h, d = -1;
   for (; ++d < e.length;)
    if ("enter" === e[d][0] && "attentionSequence" === e[d][1].type && e[d][1]._close) {
     for (o = d; o--;)
      if ("exit" === e[o][0] && "attentionSequence" === e[o][1].type && e[o][1]._open && n.sliceSerialize(e[o][1]).charCodeAt(0) === n.sliceSerialize(e[d][1]).charCodeAt(0)) {
       if ((e[o][1]._close || e[d][1]._open) && (e[d][1].end.offset - e[d][1].start.offset) % 3 && !((e[o][1].end.offset - e[o][1].start.offset + e[d][1].end.offset - e[d][1].start.offset) % 3)) continue;
       a = e[o][1].end.offset - e[o][1].start.offset > 1 && e[d][1].end.offset - e[d][1].start.offset > 1 ? 2 : 1;
       let p = {
         ...e[o][1].end
        },
        m = {
         ...e[d][1].start
        };
       i(p, -a), i(m, a), u = {
        type: a > 1 ? "strongSequence" : "emphasisSequence",
        start: p,
        end: {
         ...e[o][1].end
        }
       }, c = {
        type: a > 1 ? "strongSequence" : "emphasisSequence",
        start: {
         ...e[d][1].start
        },
        end: m
       }, s = {
        type: a > 1 ? "strongText" : "emphasisText",
        start: {
         ...e[o][1].end
        },
        end: {
         ...e[d][1].start
        }
       }, l = {
        type: a > 1 ? "strong" : "emphasis",
        start: {
         ...u.start
        },
        end: {
         ...c.end
        }
       }, e[o][1].end = {
        ...u.start
       }, e[d][1].start = {
        ...c.end
       }, f = [], e[o][1].end.offset - e[o][1].start.offset && (f = (0, t.E)(f, [
        ["enter", e[o][1], n],
        ["exit", e[o][1], n]
       ])), f = (0, t.E)(f, [
        ["enter", l, n],
        ["enter", u, n],
        ["exit", u, n],
        ["enter", s, n]
       ]), f = (0, t.E)(f, (0, r.f)(n.parser.constructs.insideSpan.null, e.slice(o + 1, d), n)), f = (0, t.E)(f, [
        ["exit", s, n],
        ["enter", c, n],
        ["exit", c, n],
        ["exit", l, n]
       ]), e[d][1].end.offset - e[d][1].start.offset ? (h = 2, f = (0, t.E)(f, [
        ["enter", e[d][1], n],
        ["exit", e[d][1], n]
       ])) : h = 0, (0, t.m)(e, o - 1, d - o + 3, f), d = o + f.length - h - 2;
       break
      }
    } for (d = -1; ++d < e.length;) "attentionSequence" === e[d][1].type && (e[d][1].type = "data");
   return e
  },
  tokenize: function(e, t) {
   let r, i = this.parser.constructs.attentionMarkers.null,
    o = this.previous,
    l = (0, n.f)(o);
   return function(s) {
    return r = s, e.enter("attentionSequence"),
     function s(u) {
      if (u === r) return e.consume(u), s;
      let c = e.exit("attentionSequence"),
       a = (0, n.f)(u),
       f = !a || 2 === a && l || i.includes(u),
       h = !l || 2 === l && a || i.includes(o);
      return c._open = !!(42 === r ? f : f && (l || !h)), c._close = !!(42 === r ? h : h && (a || !f)), t(u)
     }(s)
   }
  }
 }], 630171);
 var o = e.i(111897);
 e.s(["f", 0, {
  name: "autolink",
  tokenize: function(e, t, n) {
   let r = 0;
   return function(t) {
    return e.enter("autolink"), e.enter("autolinkMarker"), e.consume(t), e.exit("autolinkMarker"), e.enter("autolinkProtocol"), i
   };

   function i(t) {
    return (0, o.B)(t) ? (e.consume(t), l) : 64 === t ? n(t) : u(t)
   }

   function l(t) {
    return 43 === t || 45 === t || 46 === t || (0, o.O)(t) ? (r = 1, function t(n) {
     return 58 === n ? (e.consume(n), r = 0, s) : (43 === n || 45 === n || 46 === n || (0, o.O)(n)) && r++ < 32 ? (e.consume(n), t) : (r = 0, u(n))
    }(t)) : u(t)
   }

   function s(r) {
    return 62 === r ? (e.exit("autolinkProtocol"), e.enter("autolinkMarker"), e.consume(r), e.exit("autolinkMarker"), e.exit("autolink"), t) : null === r || 32 === r || 60 === r || (0, o.Q)(r) ? n(r) : (e.consume(r), s)
   }

   function u(t) {
    return 64 === t ? (e.consume(t), c) : (0, o.u)(t) ? (e.consume(t), u) : n(t)
   }

   function c(i) {
    return (0, o.O)(i) ? function i(l) {
     return 46 === l ? (e.consume(l), r = 0, c) : 62 === l ? (e.exit("autolinkProtocol").type = "autolinkEmail", e.enter("autolinkMarker"), e.consume(l), e.exit("autolinkMarker"), e.exit("autolink"), t) : function t(l) {
      if ((45 === l || (0, o.O)(l)) && r++ < 63) {
       let n = 45 === l ? t : i;
       return e.consume(l), n
      }
      return n(l)
     }(l)
    }(i) : n(i)
   }
  }
 }], 765497);
 var l = e.i(801903);
 let s = {
  continuation: {
   tokenize: function(e, t, n) {
    let r = this;
    return function(t) {
     return (0, o.R)(t) ? (0, l.f)(e, i, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : i(t)
    };

    function i(r) {
     return e.attempt(s, t, n)(r)
    }
   }
  },
  exit: function(e) {
   e.exit("blockQuote")
  },
  name: "blockQuote",
  tokenize: function(e, t, n) {
   let r = this;
   return function(t) {
    if (62 === t) {
     let n = r.containerState;
     return n.open || (e.enter("blockQuote", {
      _container: !0
     }), n.open = !0), e.enter("blockQuotePrefix"), e.enter("blockQuoteMarker"), e.consume(t), e.exit("blockQuoteMarker"), i
    }
    return n(t)
   };

   function i(n) {
    return (0, o.R)(n) ? (e.enter("blockQuotePrefixWhitespace"), e.consume(n), e.exit("blockQuotePrefixWhitespace"), e.exit("blockQuotePrefix"), t) : (e.exit("blockQuotePrefix"), t(n))
   }
  }
 };
 e.s(["f", 0, s], 577347), e.s(["f", 0, {
  name: "characterEscape",
  tokenize: function(e, t, n) {
   return function(t) {
    return e.enter("characterEscape"), e.enter("escapeMarker"), e.consume(t), e.exit("escapeMarker"), r
   };

   function r(r) {
    return (0, o.c)(r) ? (e.enter("characterEscapeValue"), e.consume(r), e.exit("characterEscapeValue"), e.exit("characterEscape"), t) : n(r)
   }
  }
 }], 856624);
 let u = document.createElement("i");

 function c(e) {
  let t = "&" + e + ";";
  u.innerHTML = t;
  let n = u.textContent;
  return (59 !== n.charCodeAt(n.length - 1) || "semi" === e) && n !== t && n
 }
 e.s(["f", 0, c], 175774), e.s(["f", 0, {
  name: "characterReference",
  tokenize: function(e, t, n) {
   let r, i, l = this,
    s = 0;
   return function(t) {
    return e.enter("characterReference"), e.enter("characterReferenceMarker"), e.consume(t), e.exit("characterReferenceMarker"), u
   };

   function u(t) {
    return 35 === t ? (e.enter("characterReferenceMarkerNumeric"), e.consume(t), e.exit("characterReferenceMarkerNumeric"), a) : (e.enter("characterReferenceValue"), r = 31, i = o.O, f(t))
   }

   function a(t) {
    return 88 === t || 120 === t ? (e.enter("characterReferenceMarkerHexadecimal"), e.consume(t), e.exit("characterReferenceMarkerHexadecimal"), e.enter("characterReferenceValue"), r = 6, i = o.t, f) : (e.enter("characterReferenceValue"), r = 7, i = o.U, f(t))
   }

   function f(u) {
    if (59 === u && s) {
     let r = e.exit("characterReferenceValue");
     return i !== o.O || c(l.sliceSerialize(r)) ? (e.enter("characterReferenceMarker"), e.consume(u), e.exit("characterReferenceMarker"), e.exit("characterReference"), t) : n(u)
    }
    return i(u) && s++ < r ? (e.consume(u), f) : n(u)
   }
  }
 }], 987829);
 let a = {
  partial: !0,
  tokenize: function(e, t, n) {
   let r = this;
   return function(t) {
    return null === t ? n(t) : (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i)
   };

   function i(e) {
    return r.parser.lazy[r.now().line] ? n(e) : t(e)
   }
  }
 };
 e.s(["f", 0, {
  concrete: !0,
  name: "codeFenced",
  tokenize: function(e, t, n) {
   let r, i = this,
    s = {
     partial: !0,
     tokenize: function(e, t, n) {
      let s = 0;
      return function(t) {
       return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), u
      };

      function u(t) {
       return e.enter("codeFencedFence"), (0, o.R)(t) ? (0, l.f)(e, a, "linePrefix", i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : a(t)
      }

      function a(t) {
       return t === r ? (e.enter("codeFencedFenceSequence"), function t(i) {
        return i === r ? (s++, e.consume(i), t) : s >= c ? (e.exit("codeFencedFenceSequence"), (0, o.R)(i) ? (0, l.f)(e, f, "whitespace")(i) : f(i)) : n(i)
       }(t)) : n(t)
      }

      function f(r) {
       return null === r || (0, o.d)(r) ? (e.exit("codeFencedFence"), t(r)) : n(r)
      }
     }
    },
    u = 0,
    c = 0;
   return function(t) {
    var s;
    let a;
    return s = t, u = (a = i.events[i.events.length - 1]) && "linePrefix" === a[1].type ? a[2].sliceSerialize(a[1], !0).length : 0, r = s, e.enter("codeFenced"), e.enter("codeFencedFence"), e.enter("codeFencedFenceSequence"),
     function t(i) {
      return i === r ? (c++, e.consume(i), t) : c < 3 ? n(i) : (e.exit("codeFencedFenceSequence"), (0, o.R)(i) ? (0, l.f)(e, f, "whitespace")(i) : f(i))
     }(s)
   };

   function f(s) {
    return null === s || (0, o.d)(s) ? (e.exit("codeFencedFence"), i.interrupt ? t(s) : e.check(a, d, k)(s)) : (e.enter("codeFencedFenceInfo"), e.enter("chunkString", {
     contentType: "string"
    }), function t(i) {
     return null === i || (0, o.d)(i) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), f(i)) : (0, o.R)(i) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), (0, l.f)(e, h, "whitespace")(i)) : 96 === i && i === r ? n(i) : (e.consume(i), t)
    }(s))
   }

   function h(t) {
    return null === t || (0, o.d)(t) ? f(t) : (e.enter("codeFencedFenceMeta"), e.enter("chunkString", {
     contentType: "string"
    }), function t(i) {
     return null === i || (0, o.d)(i) ? (e.exit("chunkString"), e.exit("codeFencedFenceMeta"), f(i)) : 96 === i && i === r ? n(i) : (e.consume(i), t)
    }(t))
   }

   function d(t) {
    return e.attempt(s, k, p)(t)
   }

   function p(t) {
    return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), m
   }

   function m(t) {
    return u > 0 && (0, o.R)(t) ? (0, l.f)(e, g, "linePrefix", u + 1)(t) : g(t)
   }

   function g(t) {
    return null === t || (0, o.d)(t) ? e.check(a, d, k)(t) : (e.enter("codeFlowValue"), function t(n) {
     return null === n || (0, o.d)(n) ? (e.exit("codeFlowValue"), g(n)) : (e.consume(n), t)
    }(t))
   }

   function k(n) {
    return e.exit("codeFenced"), t(n)
   }
  }
 }], 809868);
 let f = {
  partial: !0,
  tokenize: function(e, t, n) {
   let r = this;
   return i;

   function i(t) {
    return r.parser.lazy[r.now().line] ? n(t) : (0, o.d)(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i) : (0, l.f)(e, s, "linePrefix", 5)(t)
   }

   function s(e) {
    let l = r.events[r.events.length - 1];
    return l && "linePrefix" === l[1].type && l[2].sliceSerialize(l[1], !0).length >= 4 ? t(e) : (0, o.d)(e) ? i(e) : n(e)
   }
  }
 };
 e.s(["f", 0, {
  name: "codeIndented",
  tokenize: function(e, t, n) {
   let r = this;
   return function(t) {
    return e.enter("codeIndented"), (0, l.f)(e, i, "linePrefix", 5)(t)
   };

   function i(t) {
    let i = r.events[r.events.length - 1];
    return i && "linePrefix" === i[1].type && i[2].sliceSerialize(i[1], !0).length >= 4 ? function t(n) {
     return null === n ? s(n) : (0, o.d)(n) ? e.attempt(f, t, s)(n) : (e.enter("codeFlowValue"), function n(r) {
      return null === r || (0, o.d)(r) ? (e.exit("codeFlowValue"), t(r)) : (e.consume(r), n)
     }(n))
    }(t) : n(t)
   }

   function s(n) {
    return e.exit("codeIndented"), t(n)
   }
  }
 }], 615193), e.s(["f", 0, {
  name: "codeText",
  previous: function(e) {
   return 96 !== e || "characterEscape" === this.events[this.events.length - 1][1].type
  },
  resolve: function(e) {
   let t, n, r = e.length - 4,
    i = 3;
   if (("lineEnding" === e[3][1].type || "space" === e[i][1].type) && ("lineEnding" === e[r][1].type || "space" === e[r][1].type)) {
    for (t = i; ++t < r;)
     if ("codeTextData" === e[t][1].type) {
      e[i][1].type = "codeTextPadding", e[r][1].type = "codeTextPadding", i += 2, r -= 2;
      break
     }
   }
   for (t = i - 1, r++; ++t <= r;) void 0 === n ? t !== r && "lineEnding" !== e[t][1].type && (n = t) : (t === r || "lineEnding" === e[t][1].type) && (e[n][1].type = "codeTextData", t !== n + 2 && (e[n][1].end = e[t - 1][1].end, e.splice(n + 2, t - n - 2), r -= t - n - 2, t = n + 2), n = void 0);
   return e
  },
  tokenize: function(e, t, n) {
   let r, i, l = 0;
   return function(t) {
    return e.enter("codeText"), e.enter("codeTextSequence"),
     function t(n) {
      return 96 === n ? (e.consume(n), l++, t) : (e.exit("codeTextSequence"), s(n))
     }(t)
   };

   function s(c) {
    return null === c ? n(c) : 32 === c ? (e.enter("space"), e.consume(c), e.exit("space"), s) : 96 === c ? (i = e.enter("codeTextSequence"), r = 0, function n(o) {
     return 96 === o ? (e.consume(o), r++, n) : r === l ? (e.exit("codeTextSequence"), e.exit("codeText"), t(o)) : (i.type = "codeTextData", u(o))
    }(c)) : (0, o.d)(c) ? (e.enter("lineEnding"), e.consume(c), e.exit("lineEnding"), s) : (e.enter("codeTextData"), u(c))
   }

   function u(t) {
    return null === t || 32 === t || 96 === t || (0, o.d)(t) ? (e.exit("codeTextData"), s(t)) : (e.consume(t), u)
   }
  }
 }], 696649), e.s(["f", 0, function(e, t, n, r, i, l, s, u, c) {
  let a = c || 1 / 0,
   f = 0;
  return function(t) {
   return 60 === t ? (e.enter(r), e.enter(i), e.enter(l), e.consume(t), e.exit(l), h) : null === t || 32 === t || 41 === t || (0, o.Q)(t) ? n(t) : (e.enter(r), e.enter(s), e.enter(u), e.enter("chunkString", {
    contentType: "string"
   }), m(t))
  };

  function h(n) {
   return 62 === n ? (e.enter(l), e.consume(n), e.exit(l), e.exit(i), e.exit(r), t) : (e.enter(u), e.enter("chunkString", {
    contentType: "string"
   }), d(n))
  }

  function d(t) {
   return 62 === t ? (e.exit("chunkString"), e.exit(u), h(t)) : null === t || 60 === t || (0, o.d)(t) ? n(t) : (e.consume(t), 92 === t ? p : d)
  }

  function p(t) {
   return 60 === t || 62 === t || 92 === t ? (e.consume(t), d) : d(t)
  }

  function m(i) {
   return !f && (null === i || 41 === i || (0, o.V)(i)) ? (e.exit("chunkString"), e.exit(u), e.exit(s), e.exit(r), t(i)) : f < a && 40 === i ? (e.consume(i), f++, m) : 41 === i ? (e.consume(i), f--, m) : null === i || 32 === i || 40 === i || (0, o.Q)(i) ? n(i) : (e.consume(i), 92 === i ? g : m)
  }

  function g(t) {
   return 40 === t || 41 === t || 92 === t ? (e.consume(t), m) : m(t)
  }
 }], 830863), e.s(["f", 0, function(e, t, n, r, i, l) {
  let s, u = this,
   c = 0;
  return function(t) {
   return e.enter(r), e.enter(i), e.consume(t), e.exit(i), e.enter(l), a
  };

  function a(h) {
   return c > 999 || null === h || 91 === h || 93 === h && !s || 94 === h && !c && "_hiddenFootnoteSupport" in u.parser.constructs ? n(h) : 93 === h ? (e.exit(l), e.enter(i), e.consume(h), e.exit(i), e.exit(r), t) : (0, o.d)(h) ? (e.enter("lineEnding"), e.consume(h), e.exit("lineEnding"), a) : (e.enter("chunkString", {
    contentType: "string"
   }), f(h))
  }

  function f(t) {
   return null === t || 91 === t || 93 === t || (0, o.d)(t) || c++ > 999 ? (e.exit("chunkString"), a(t)) : (e.consume(t), s || (s = !(0, o.R)(t)), 92 === t ? h : f)
  }

  function h(t) {
   return 91 === t || 92 === t || 93 === t ? (e.consume(t), c++, f) : f(t)
  }
 }], 533231), e.s(["f", 0, function(e, t, n, r, i, s) {
  let u;
  return function(t) {
   return 34 === t || 39 === t || 40 === t ? (e.enter(r), e.enter(i), e.consume(t), e.exit(i), u = 40 === t ? 41 : t, c) : n(t)
  };

  function c(n) {
   return n === u ? (e.enter(i), e.consume(n), e.exit(i), e.exit(r), t) : (e.enter(s), a(n))
  }

  function a(t) {
   return t === u ? (e.exit(s), c(u)) : null === t ? n(t) : (0, o.d)(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), (0, l.f)(e, a, "linePrefix")) : (e.enter("chunkString", {
    contentType: "string"
   }), f(t))
  }

  function f(t) {
   return t === u || null === t || (0, o.d)(t) ? (e.exit("chunkString"), a(t)) : (e.consume(t), 92 === t ? h : f)
  }

  function h(t) {
   return t === u || 92 === t ? (e.consume(t), f) : f(t)
  }
 }], 210593), e.s(["f", 0, function(e, t) {
  let n;
  return function r(i) {
   return (0, o.d)(i) ? (e.enter("lineEnding"), e.consume(i), e.exit("lineEnding"), n = !0, r) : (0, o.R)(i) ? (0, l.f)(e, r, n ? "linePrefix" : "lineSuffix")(i) : t(i)
  }
 }], 110644)
}, 349287, e => {
 "use strict";
 var t = e.i(801903),
  n = e.i(111897);
 e.s(["f", 0, {
  partial: !0,
  tokenize: function(e, r, i) {
   return function(r) {
    return (0, n.R)(r) ? (0, t.f)(e, o, "linePrefix")(r) : o(r)
   };

   function o(e) {
    return null === e || (0, n.d)(e) ? r(e) : i(e)
   }
  }
 }])
}, 750344, e => {
 "use strict";
 var t = e.i(111897);
 let n = {
   tokenize: function(e, t, n) {
    let r = 0;
    return function t(o) {
     return (87 === o || 119 === o) && r < 3 ? (r++, e.consume(o), t) : 46 === o && 3 === r ? (e.consume(o), i) : n(o)
    };

    function i(e) {
     return null === e ? n(e) : t(e)
    }
   },
   partial: !0
  },
  r = {
   tokenize: function(e, n, r) {
    let i, l, s;
    return u;

    function u(n) {
     return 46 === n || 95 === n ? e.check(o, a, c)(n) : null === n || (0, t.V)(n) || (0, t.m)(n) || 45 !== n && (0, t.L)(n) ? a(n) : (s = !0, e.consume(n), u)
    }

    function c(t) {
     return 95 === t ? i = !0 : (l = i, i = void 0), e.consume(t), u
    }

    function a(e) {
     return l || i || !s ? r(e) : n(e)
    }
   },
   partial: !0
  },
  i = {
   tokenize: function(e, n) {
    let r = 0,
     i = 0;
    return l;

    function l(u) {
     return 40 === u ? (r++, e.consume(u), l) : 41 === u && i < r ? s(u) : 33 === u || 34 === u || 38 === u || 39 === u || 41 === u || 42 === u || 44 === u || 46 === u || 58 === u || 59 === u || 60 === u || 63 === u || 93 === u || 95 === u || 126 === u ? e.check(o, n, s)(u) : null === u || (0, t.V)(u) || (0, t.m)(u) ? n(u) : (e.consume(u), l)
    }

    function s(t) {
     return 41 === t && i++, e.consume(t), l
    }
   },
   partial: !0
  },
  o = {
   tokenize: function(e, n, r) {
    return i;

    function i(s) {
     return 33 === s || 34 === s || 39 === s || 41 === s || 42 === s || 44 === s || 46 === s || 58 === s || 59 === s || 63 === s || 95 === s || 126 === s ? (e.consume(s), i) : 38 === s ? (e.consume(s), l) : 93 === s ? (e.consume(s), o) : 60 === s || null === s || (0, t.V)(s) || (0, t.m)(s) ? n(s) : r(s)
    }

    function o(e) {
     return null === e || 40 === e || 91 === e || (0, t.V)(e) || (0, t.m)(e) ? n(e) : i(e)
    }

    function l(n) {
     return (0, t.B)(n) ? function n(o) {
      return 59 === o ? (e.consume(o), i) : (0, t.B)(o) ? (e.consume(o), n) : r(o)
     }(n) : r(n)
    }
   },
   partial: !0
  },
  l = {
   tokenize: function(e, n, r) {
    return function(t) {
     return e.consume(t), i
    };

    function i(e) {
     return (0, t.O)(e) ? r(e) : n(e)
    }
   },
   partial: !0
  },
  s = {
   name: "wwwAutolink",
   tokenize: function(e, t, o) {
    let l = this;
    return function(t) {
     return 87 !== t && 119 !== t || !h.call(l, l.previous) || g(l.events) ? o(t) : (e.enter("literalAutolink"), e.enter("literalAutolinkWww"), e.check(n, e.attempt(r, e.attempt(i, s), o), o)(t))
    };

    function s(n) {
     return e.exit("literalAutolinkWww"), e.exit("literalAutolink"), t(n)
    }
   },
   previous: h
  },
  u = {
   name: "protocolAutolink",
   tokenize: function(e, n, o) {
    let l = this,
     s = "",
     u = !1;
    return function(t) {
     return (72 === t || 104 === t) && d.call(l, l.previous) && !g(l.events) ? (e.enter("literalAutolink"), e.enter("literalAutolinkHttp"), s += String.fromCodePoint(t), e.consume(t), c) : o(t)
    };

    function c(n) {
     if ((0, t.B)(n) && s.length < 5) return s += String.fromCodePoint(n), e.consume(n), c;
     if (58 === n) {
      let t = s.toLowerCase();
      if ("http" === t || "https" === t) return e.consume(n), a
     }
     return o(n)
    }

    function a(t) {
     return 47 === t ? (e.consume(t), u) ? f : (u = !0, a) : o(t)
    }

    function f(n) {
     return null === n || (0, t.Q)(n) || (0, t.V)(n) || (0, t.m)(n) || (0, t.L)(n) ? o(n) : e.attempt(r, e.attempt(i, h), o)(n)
    }

    function h(t) {
     return e.exit("literalAutolinkHttp"), e.exit("literalAutolink"), n(t)
    }
   },
   previous: d
  },
  c = {
   name: "emailAutolink",
   tokenize: function(e, n, r) {
    let i, o, s = this;
    return function(t) {
     return !m(t) || !p.call(s, s.previous) || g(s.events) ? r(t) : (e.enter("literalAutolink"), e.enter("literalAutolinkEmail"), function t(n) {
      return m(n) ? (e.consume(n), t) : 64 === n ? (e.consume(n), u) : r(n)
     }(t))
    };

    function u(n) {
     return 46 === n ? e.check(l, a, c)(n) : 45 === n || 95 === n || (0, t.O)(n) ? (o = !0, e.consume(n), u) : a(n)
    }

    function c(t) {
     return e.consume(t), i = !0, u
    }

    function a(l) {
     return o && i && (0, t.B)(s.previous) ? (e.exit("literalAutolinkEmail"), e.exit("literalAutolink"), n(l)) : r(l)
    }
   },
   previous: p
  },
  a = {},
  f = 48;
 for (; f < 123;) a[f] = c, 58 == ++f ? f = 65 : 91 === f && (f = 97);

 function h(e) {
  return null === e || 40 === e || 42 === e || 95 === e || 91 === e || 93 === e || 126 === e || (0, t.V)(e)
 }

 function d(e) {
  return !(0, t.B)(e)
 }

 function p(e) {
  return !(47 === e || m(e))
 }

 function m(e) {
  return 43 === e || 45 === e || 46 === e || 95 === e || (0, t.O)(e)
 }

 function g(e) {
  let t = e.length,
   n = !1;
  for (; t--;) {
   let r = e[t][1];
   if (("labelLink" === r.type || "labelImage" === r.type) && !r._balanced) {
    n = !0;
    break
   }
   if (r._gfmAutolinkLiteralWalkedInto) {
    n = !1;
    break
   }
  }
  return e.length > 0 && !n && (e[e.length - 1][1]._gfmAutolinkLiteralWalkedInto = !0), n
 }
 a[43] = c, a[45] = c, a[46] = c, a[95] = c, a[72] = [c, u], a[104] = [c, u], a[87] = [c, s], a[119] = [c, s], e.s(["f", 0, function() {
  return {
   text: a
  }
 }])
}, 275776, e => {
 "use strict";
 var t = e.i(349287),
  n = e.i(801903),
  r = e.i(111897),
  i = e.i(387404);
 let o = {
  tokenize: function(e, t, r) {
   let i = this;
   return (0, n.f)(e, function(e) {
    let n = i.events[i.events.length - 1];
    return n && "gfmFootnoteDefinitionIndent" === n[1].type && 4 === n[2].sliceSerialize(n[1], !0).length ? t(e) : r(e)
   }, "gfmFootnoteDefinitionIndent", 5)
  },
  partial: !0
 };

 function l(e, t, n) {
  let r, o = this,
   l = o.events.length,
   s = o.parser.gfmFootnotes || (o.parser.gfmFootnotes = []);
  for (; l--;) {
   let e = o.events[l][1];
   if ("labelImage" === e.type) {
    r = e;
    break
   }
   if ("gfmFootnoteCall" === e.type || "labelLink" === e.type || "label" === e.type || "image" === e.type || "link" === e.type) break
  }
  return function(l) {
   if (!r || !r._balanced) return n(l);
   let u = (0, i.f)(o.sliceSerialize({
    start: r.end,
    end: o.now()
   }));
   return 94 === u.codePointAt(0) && s.includes(u.slice(1)) ? (e.enter("gfmFootnoteCallLabelMarker"), e.consume(l), e.exit("gfmFootnoteCallLabelMarker"), t(l)) : n(l)
  }
 }

 function s(e, t) {
  let n = e.length;
  for (; n--;)
   if ("labelImage" === e[n][1].type && "enter" === e[n][0]) {
    e[n][1];
    break
   } e[n + 1][1].type = "data", e[n + 3][1].type = "gfmFootnoteCallLabelMarker";
  let r = {
    type: "gfmFootnoteCall",
    start: Object.assign({}, e[n + 3][1].start),
    end: Object.assign({}, e[e.length - 1][1].end)
   },
   i = {
    type: "gfmFootnoteCallMarker",
    start: Object.assign({}, e[n + 3][1].end),
    end: Object.assign({}, e[n + 3][1].end)
   };
  i.end.column++, i.end.offset++, i.end._bufferIndex++;
  let o = {
    type: "gfmFootnoteCallString",
    start: Object.assign({}, i.end),
    end: Object.assign({}, e[e.length - 1][1].start)
   },
   l = {
    type: "chunkString",
    contentType: "string",
    start: Object.assign({}, o.start),
    end: Object.assign({}, o.end)
   },
   s = [e[n + 1], e[n + 2],
    ["enter", r, t], e[n + 3], e[n + 4],
    ["enter", i, t],
    ["exit", i, t],
    ["enter", o, t],
    ["enter", l, t],
    ["exit", l, t],
    ["exit", o, t], e[e.length - 2], e[e.length - 1],
    ["exit", r, t]
   ];
  return e.splice(n, e.length - n + 1, ...s), e
 }

 function u(e, t, n) {
  let o, l = this,
   s = l.parser.gfmFootnotes || (l.parser.gfmFootnotes = []),
   u = 0;
  return function(t) {
   return e.enter("gfmFootnoteCall"), e.enter("gfmFootnoteCallLabelMarker"), e.consume(t), e.exit("gfmFootnoteCallLabelMarker"), c
  };

  function c(t) {
   return 94 !== t ? n(t) : (e.enter("gfmFootnoteCallMarker"), e.consume(t), e.exit("gfmFootnoteCallMarker"), e.enter("gfmFootnoteCallString"), e.enter("chunkString").contentType = "string", a)
  }

  function a(c) {
   if (u > 999 || 93 === c && !o || null === c || 91 === c || (0, r.V)(c)) return n(c);
   if (93 === c) {
    e.exit("chunkString");
    let r = e.exit("gfmFootnoteCallString");
    return s.includes((0, i.f)(l.sliceSerialize(r))) ? (e.enter("gfmFootnoteCallLabelMarker"), e.consume(c), e.exit("gfmFootnoteCallLabelMarker"), e.exit("gfmFootnoteCall"), t) : n(c)
   }
   return (0, r.V)(c) || (o = !0), u++, e.consume(c), 92 === c ? f : a
  }

  function f(t) {
   return 91 === t || 92 === t || 93 === t ? (e.consume(t), u++, a) : a(t)
  }
 }

 function c(e, t, o) {
  let l, s, u = this,
   c = u.parser.gfmFootnotes || (u.parser.gfmFootnotes = []),
   a = 0;
  return function(t) {
   return e.enter("gfmFootnoteDefinition")._container = !0, e.enter("gfmFootnoteDefinitionLabel"), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionLabelMarker"), f
  };

  function f(t) {
   return 94 === t ? (e.enter("gfmFootnoteDefinitionMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionMarker"), e.enter("gfmFootnoteDefinitionLabelString"), e.enter("chunkString").contentType = "string", h) : o(t)
  }

  function h(t) {
   if (a > 999 || 93 === t && !s || null === t || 91 === t || (0, r.V)(t)) return o(t);
   if (93 === t) {
    e.exit("chunkString");
    let n = e.exit("gfmFootnoteDefinitionLabelString");
    return l = (0, i.f)(u.sliceSerialize(n)), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionLabelMarker"), e.exit("gfmFootnoteDefinitionLabel"), p
   }
   return (0, r.V)(t) || (s = !0), a++, e.consume(t), 92 === t ? d : h
  }

  function d(t) {
   return 91 === t || 92 === t || 93 === t ? (e.consume(t), a++, h) : h(t)
  }

  function p(t) {
   return 58 === t ? (e.enter("definitionMarker"), e.consume(t), e.exit("definitionMarker"), c.includes(l) || c.push(l), (0, n.f)(e, m, "gfmFootnoteDefinitionWhitespace")) : o(t)
  }

  function m(e) {
   return t(e)
  }
 }

 function a(e, n, r) {
  return e.check(t.f, n, e.attempt(o, n, r))
 }

 function f(e) {
  e.exit("gfmFootnoteDefinition")
 }
 e.s(["f", 0, function() {
  return {
   document: {
    91: {
     name: "gfmFootnoteDefinition",
     tokenize: c,
     continuation: {
      tokenize: a
     },
     exit: f
    }
   },
   text: {
    91: {
     name: "gfmFootnoteCall",
     tokenize: u
    },
    93: {
     name: "gfmPotentialFootnoteCall",
     add: "after",
     tokenize: l,
     resolveTo: s
    }
   }
  }
 }])
}, 309473, e => {
 "use strict";
 var t = e.i(111897);
 e.s(["f", 0, function(e) {
  return null === e || (0, t.V)(e) || (0, t.m)(e) ? 1 : (0, t.L)(e) ? 2 : void 0
 }])
}, 704575, 632128, e => {
 "use strict";

 function t(e, t, n, r) {
  let i, o = e.length,
   l = 0;
  if (t = t < 0 ? -t > o ? 0 : o + t : t > o ? o : t, n = n > 0 ? n : 0, r.length < 1e4)(i = Array.from(r)).unshift(t, n), e.splice(...i);
  else
   for (n && e.splice(t, n); l < r.length;)(i = r.slice(l, l + 1e4)).unshift(t, 0), e.splice(...i), l += 1e4, t += 1e4
 }
 e.s(["E", 0, function(e, n) {
  return e.length > 0 ? (t(e, e.length, 0, n), e) : n
 }, "m", 0, t], 632128);
 let n = {}.hasOwnProperty;
 e.s(["f", 0, function(e) {
  let r = {},
   i = -1;
  for (; ++i < e.length;) ! function(e, r) {
   let i;
   for (i in r) {
    let o, l = (n.call(e, i) ? e[i] : void 0) || (e[i] = {}),
     s = r[i];
    if (s)
     for (o in s) {
      n.call(l, o) || (l[o] = []);
      let e = s[o];
      ! function(e, n) {
       let r = -1,
        i = [];
       for (; ++r < n.length;)("after" === n[r].add ? e : i).push(n[r]);
       t(e, 0, 0, i)
      }(l[o], Array.isArray(e) ? e : e ? [e] : [])
     }
   }
  }(r, e[i]);
  return r
 }], 704575)
}, 387404, e => {
 "use strict";
 e.s(["f", 0, function(e) {
  return e.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase()
 }])
}, 313543, e => {
 "use strict";
 e.s(["f", 0, function(e, t, n) {
  let r = [],
   i = -1;
  for (; ++i < e.length;) {
   let o = e[i].resolveAll;
   o && !r.includes(o) && (t = o(t, n), r.push(o))
  }
  return t
 }])
}, 206832, 971906, e => {
 "use strict";
 var t = e.i(801903),
  n = e.i(111897);
 e.s(["f", 0, {
  tokenize: function(e) {
   let r, i = e.attempt(this.parser.constructs.contentInitial, function(n) {
    return null === n ? void e.consume(n) : (e.enter("lineEnding"), e.consume(n), e.exit("lineEnding"), (0, t.f)(e, i, "linePrefix"))
   }, function(t) {
    return e.enter("paragraph"),
     function t(i) {
      let o = e.enter("chunkText", {
       contentType: "text",
       previous: r
      });
      return r && (r.next = o), r = o,
       function r(i) {
        if (null === i) {
         e.exit("chunkText"), e.exit("paragraph"), e.consume(i);
         return
        }
        return (0, n.d)(i) ? (e.consume(i), e.exit("chunkText"), t) : (e.consume(i), r)
       }(i)
     }(t)
   });
   return i
  }
 }], 206832);
 var r = e.i(632128);
 let i = {
  tokenize: function(e, n, r) {
   return (0, t.f)(e, e.attempt(this.parser.constructs.document, n, r), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)
  }
 };
 e.s(["f", 0, {
  tokenize: function(e) {
   let t, o, l, s = this,
    u = [],
    c = 0;
   return a;

   function a(t) {
    if (c < u.length) {
     let n = u[c];
     return s.containerState = n[1], e.attempt(n[0].continuation, f, h)(t)
    }
    return h(t)
   }

   function f(e) {
    if (c++, s.containerState._closeFlow) {
     let n;
     s.containerState._closeFlow = void 0, t && y();
     let i = s.events.length,
      o = i;
     for (; o--;)
      if ("exit" === s.events[o][0] && "chunkFlow" === s.events[o][1].type) {
       n = s.events[o][1].end;
       break
      } v(c);
     let l = i;
     for (; l < s.events.length;) s.events[l][1].end = {
      ...n
     }, l++;
     return (0, r.m)(s.events, o + 1, 0, s.events.slice(i)), s.events.length = l, h(e)
    }
    return a(e)
   }

   function h(n) {
    if (c === u.length) {
     if (!t) return m(n);
     if (t.currentConstruct && t.currentConstruct.concrete) return k(n);
     s.interrupt = !!(t.currentConstruct && !t._gfmTableDynamicInterruptHack)
    }
    return s.containerState = {}, e.check(i, d, p)(n)
   }

   function d(e) {
    return t && y(), v(c), m(e)
   }

   function p(e) {
    return s.parser.lazy[s.now().line] = c !== u.length, l = s.now().offset, k(e)
   }

   function m(t) {
    return s.containerState = {}, e.attempt(i, g, k)(t)
   }

   function g(e) {
    return c++, u.push([s.currentConstruct, s.containerState]), m(e)
   }

   function k(r) {
    if (null === r) {
     t && y(), v(0), e.consume(r);
     return
    }
    return t = t || s.parser.flow(s.now()), e.enter("chunkFlow", {
      _tokenizer: t,
      contentType: "flow",
      previous: o
     }),
     function t(r) {
      if (null === r) {
       x(e.exit("chunkFlow"), !0), v(0), e.consume(r);
       return
      }
      return (0, n.d)(r) ? (e.consume(r), x(e.exit("chunkFlow")), c = 0, s.interrupt = void 0, a) : (e.consume(r), t)
     }(r)
   }

   function x(e, n) {
    let i = s.sliceStream(e);
    if (n && i.push(null), e.previous = o, o && (o.next = e), o = e, t.defineSkip(e.start), t.write(i), s.parser.lazy[e.start.line]) {
     let e, n, i = t.events.length;
     for (; i--;)
      if (t.events[i][1].start.offset < l && (!t.events[i][1].end || t.events[i][1].end.offset > l)) return;
     let o = s.events.length,
      u = o;
     for (; u--;)
      if ("exit" === s.events[u][0] && "chunkFlow" === s.events[u][1].type) {
       if (e) {
        n = s.events[u][1].end;
        break
       }
       e = !0
      } for (v(c), i = o; i < s.events.length;) s.events[i][1].end = {
      ...n
     }, i++;
     (0, r.m)(s.events, u + 1, 0, s.events.slice(o)), s.events.length = i
    }
   }

   function v(t) {
    let n = u.length;
    for (; n-- > t;) {
     let t = u[n];
     s.containerState = t[1], t[0].exit.call(s, e)
    }
    u.length = t
   }

   function y() {
    t.write([null]), o = void 0, t = void 0, s.containerState._closeFlow = void 0
   }
  }
 }], 971906)
}, 485864, 314148, 474244, e => {
 "use strict";
 var t = e.i(349287),
  n = e.i(801903),
  r = e.i(111897),
  i = e.i(632128);
 class o {
  constructor(e) {
   this.left = e ? [...e] : [], this.right = []
  }
  get(e) {
   if (e < 0 || e >= this.left.length + this.right.length) throw RangeError("Cannot access index `" + e + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
   return e < this.left.length ? this.left[e] : this.right[this.right.length - e + this.left.length - 1]
  }
  get length() {
   return this.left.length + this.right.length
  }
  shift() {
   return this.setCursor(0), this.right.pop()
  }
  slice(e, t) {
   let n = null == t ? 1 / 0 : t;
   return n < this.left.length ? this.left.slice(e, n) : e > this.left.length ? this.right.slice(this.right.length - n + this.left.length, this.right.length - e + this.left.length).reverse() : this.left.slice(e).concat(this.right.slice(this.right.length - n + this.left.length).reverse())
  }
  splice(e, t, n) {
   this.setCursor(Math.trunc(e));
   let r = this.right.splice(this.right.length - (t || 0), 1 / 0);
   return n && l(this.left, n), r.reverse()
  }
  pop() {
   return this.setCursor(1 / 0), this.left.pop()
  }
  push(e) {
   this.setCursor(1 / 0), this.left.push(e)
  }
  pushMany(e) {
   this.setCursor(1 / 0), l(this.left, e)
  }
  unshift(e) {
   this.setCursor(0), this.right.push(e)
  }
  unshiftMany(e) {
   this.setCursor(0), l(this.right, e.reverse())
  }
  setCursor(e) {
   if (e !== this.left.length && (!(e > this.left.length) || 0 !== this.right.length) && (!(e < 0) || 0 !== this.left.length))
    if (e < this.left.length) {
     let t = this.left.splice(e, 1 / 0);
     l(this.right, t.reverse())
    } else {
     let t = this.right.splice(this.left.length + this.right.length - e, 1 / 0);
     l(this.left, t.reverse())
    }
  }
 }

 function l(e, t) {
  let n = 0;
  if (t.length < 1e4) e.push(...t);
  else
   for (; n < t.length;) e.push(...t.slice(n, n + 1e4)), n += 1e4
 }

 function s(e) {
  let t, n, r, l, s, u, c, a = {},
   f = -1,
   h = new o(e);
  for (; ++f < h.length;) {
   for (; f in a;) f = a[f];
   if (t = h.get(f), f && "chunkFlow" === t[1].type && "listItemPrefix" === h.get(f - 1)[1].type && ((r = 0) < (u = t[1]._tokenizer.events).length && "lineEndingBlank" === u[r][1].type && (r += 2), r < u.length && "content" === u[r][1].type))
    for (; ++r < u.length && "content" !== u[r][1].type;) "chunkText" === u[r][1].type && (u[r][1]._isInFirstContentOfListItem = !0, r++);
   if ("enter" === t[0]) t[1].contentType && (Object.assign(a, function(e, t) {
    let n, r, i = e.get(t)[1],
     o = e.get(t)[2],
     l = t - 1,
     s = [],
     u = i._tokenizer;
    !u && (u = o.parser[i.contentType](i.start), i._contentTypeTextTrailing && (u._contentTypeTextTrailing = !0));
    let c = u.events,
     a = [],
     f = {},
     h = -1,
     d = i,
     p = 0,
     m = 0,
     g = [0];
    for (; d;) {
     for (; e.get(++l)[1] !== d;);
     s.push(l), !d._tokenizer && (n = o.sliceStream(d), d.next || n.push(null), r && u.defineSkip(d.start), d._isInFirstContentOfListItem && (u._gfmTasklistFirstContentOfListItem = !0), u.write(n), d._isInFirstContentOfListItem && (u._gfmTasklistFirstContentOfListItem = void 0)), r = d, d = d.next
    }
    for (d = i; ++h < c.length;) "exit" === c[h][0] && "enter" === c[h - 1][0] && c[h][1].type === c[h - 1][1].type && c[h][1].start.line !== c[h][1].end.line && (m = h + 1, g.push(m), d._tokenizer = void 0, d.previous = void 0, d = d.next);
    for (u.events = [], d ? (d._tokenizer = void 0, d.previous = void 0) : g.pop(), h = g.length; h--;) {
     let t = c.slice(g[h], g[h + 1]),
      n = s.pop();
     a.push([n, n + t.length - 1]), e.splice(n, 2, t)
    }
    for (a.reverse(), h = -1; ++h < a.length;) f[p + a[h][0]] = p + a[h][1], p += a[h][1] - a[h][0] - 1;
    return f
   }(h, f)), f = a[f], c = !0);
   else if (t[1]._container) {
    for (r = f, n = void 0; r--;)
     if ("lineEnding" === (l = h.get(r))[1].type || "lineEndingBlank" === l[1].type) "enter" === l[0] && (n && (h.get(n)[1].type = "lineEndingBlank"), l[1].type = "lineEnding", n = r);
     else if ("linePrefix" === l[1].type || "listItemIndent" === l[1].type);
    else break;
    n && (t[1].end = {
     ...h.get(n)[1].start
    }, (s = h.slice(n, f)).unshift(t), h.splice(n, f - n + 1, s))
   }
  }
  return (0, i.m)(e, 0, 1 / 0, h.slice(0)), !c
 }
 e.s(["f", 0, s], 314148);
 let u = {
   resolve: function(e) {
    return s(e), e
   },
   tokenize: function(e, t) {
    let n;
    return function(t) {
     return e.enter("content"), n = e.enter("chunkContent", {
      contentType: "content"
     }), i(t)
    };

    function i(t) {
     return null === t ? o(t) : (0, r.d)(t) ? e.check(c, l, o)(t) : (e.consume(t), i)
    }

    function o(n) {
     return e.exit("chunkContent"), e.exit("content"), t(n)
    }

    function l(t) {
     return e.consume(t), e.exit("chunkContent"), n.next = e.enter("chunkContent", {
      contentType: "content",
      previous: n
     }), n = n.next, i
    }
   }
  },
  c = {
   partial: !0,
   tokenize: function(e, t, i) {
    let o = this;
    return function(t) {
     return e.exit("chunkContent"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), (0, n.f)(e, l, "linePrefix")
    };

    function l(n) {
     if (null === n || (0, r.d)(n)) return i(n);
     let l = o.events[o.events.length - 1];
     return !o.parser.constructs.disable.null.includes("codeIndented") && l && "linePrefix" === l[1].type && l[2].sliceSerialize(l[1], !0).length >= 4 ? t(n) : e.interrupt(o.parser.constructs.flow, i, t)(n)
    }
   }
  };
 e.s(["f", 0, {
  tokenize: function(e) {
   let r = this,
    i = e.attempt(t.f, function(t) {
     return null === t ? void e.consume(t) : (e.enter("lineEndingBlank"), e.consume(t), e.exit("lineEndingBlank"), r.currentConstruct = void 0, i)
    }, e.attempt(this.parser.constructs.flowInitial, o, (0, n.f)(e, e.attempt(this.parser.constructs.flow, o, e.attempt(u, o)), "linePrefix")));
   return i;

   function o(t) {
    return null === t ? void e.consume(t) : (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), r.currentConstruct = void 0, i)
   }
  }
 }], 485864);
 let a = {
   resolveAll: p()
  },
  f = d("string"),
  h = d("text");

 function d(e) {
  return {
   resolveAll: p("text" === e ? m : void 0),
   tokenize: function(t) {
    let n = this,
     r = this.parser.constructs[e],
     i = t.attempt(r, o, l);
    return o;

    function o(e) {
     return u(e) ? i(e) : l(e)
    }

    function l(e) {
     return null === e ? void t.consume(e) : (t.enter("data"), t.consume(e), s)
    }

    function s(e) {
     return u(e) ? (t.exit("data"), i(e)) : (t.consume(e), s)
    }

    function u(e) {
     if (null === e) return !0;
     let t = r[e],
      i = -1;
     if (t)
      for (; ++i < t.length;) {
       let e = t[i];
       if (!e.previous || e.previous.call(n, n.previous)) return !0
      }
     return !1
    }
   }
  }
 }

 function p(e) {
  return function(t, n) {
   let r, i = -1;
   for (; ++i <= t.length;) void 0 === r ? t[i] && "data" === t[i][1].type && (r = i, i++) : t[i] && "data" === t[i][1].type || (i !== r + 2 && (t[r][1].end = t[i - 1][1].end, t.splice(r + 2, i - r - 2), i = r + 2), r = void 0);
   return e ? e(t, n) : t
  }
 }

 function m(e, t) {
  let n = 0;
  for (; ++n <= e.length;)
   if ((n === e.length || "lineEnding" === e[n][1].type) && "data" === e[n - 1][1].type) {
    let r, i = e[n - 1][1],
     o = t.sliceStream(i),
     l = o.length,
     s = -1,
     u = 0;
    for (; l--;) {
     let e = o[l];
     if ("string" == typeof e) {
      for (s = e.length; 32 === e.charCodeAt(s - 1);) u++, s--;
      if (s) break;
      s = -1
     } else if (-2 === e) r = !0, u++;
     else if (-1 === e);
     else {
      l++;
      break
     }
    }
    if (t._contentTypeTextTrailing && n === e.length && (u = 0), u) {
     let o = {
      type: n === e.length || r || u < 2 ? "lineSuffix" : "hardBreakTrailing",
      start: {
       _bufferIndex: l ? s : i.start._bufferIndex + s,
       _index: i.start._index + l,
       line: i.end.line,
       column: i.end.column - u,
       offset: i.end.offset - u
      },
      end: {
       ...i.end
      }
     };
     i.end = {
      ...o.start
     }, i.start.offset === i.end.offset ? Object.assign(i, o) : (e.splice(n, 0, ["enter", o, t], ["exit", o, t]), n += 2)
    }
    n++
   } return e
 }
 e.s(["k", 0, a, "x", 0, f, "n", 0, h], 474244)
}, 181050, 546337, 302304, 182262, 137867, e => {
 "use strict";
 var t = e.i(704575),
  n = e.i(206832),
  r = e.i(971906),
  i = e.i(485864),
  o = e.i(474244),
  l = e.i(630171),
  s = e.i(765497),
  u = e.i(577347),
  c = e.i(856624),
  a = e.i(987829),
  f = e.i(809868),
  h = e.i(615193),
  d = e.i(696649),
  p = e.i(830863),
  m = e.i(533231),
  g = e.i(801903),
  k = e.i(210593),
  x = e.i(110644),
  v = e.i(111897),
  y = e.i(387404);
 let b = {
  partial: !0,
  tokenize: function(e, t, n) {
   return function(t) {
    return (0, v.V)(t) ? (0, x.f)(e, r)(t) : n(t)
   };

   function r(t) {
    return (0, k.f)(e, i, n, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(t)
   }

   function i(t) {
    return (0, v.R)(t) ? (0, g.f)(e, o, "whitespace")(t) : o(t)
   }

   function o(e) {
    return null === e || (0, v.d)(e) ? t(e) : n(e)
   }
  }
 };
 var w = e.i(632128);
 let S = ["address", "article", "aside", "base", "basefont", "blockquote", "body", "caption", "center", "col", "colgroup", "dd", "details", "dialog", "dir", "div", "dl", "dt", "fieldset", "figcaption", "figure", "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hr", "html", "iframe", "legend", "li", "link", "main", "menu", "menuitem", "nav", "noframes", "ol", "optgroup", "option", "p", "param", "search", "section", "summary", "table", "tbody", "td", "tfoot", "th", "thead", "title", "tr", "track", "ul"],
  C = ["pre", "script", "style", "textarea"];
 var E = e.i(349287);
 let T = {
   partial: !0,
   tokenize: function(e, t, n) {
    return function(r) {
     return e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), e.attempt(E.f, t, n)
    }
   }
  },
  I = {
   partial: !0,
   tokenize: function(e, t, n) {
    let r = this;
    return function(t) {
     return (0, v.d)(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i) : n(t)
    };

    function i(e) {
     return r.parser.lazy[r.now().line] ? n(e) : t(e)
    }
   }
  };
 var F = e.i(313543);
 let z = {
   name: "labelEnd",
   resolveAll: function(e) {
    let t = -1,
     n = [];
    for (; ++t < e.length;) {
     let r = e[t][1];
     if (n.push(e[t]), "labelImage" === r.type || "labelLink" === r.type || "labelEnd" === r.type) {
      let e = "labelImage" === r.type ? 4 : 2;
      r.type = "data", t += e
     }
    }
    return e.length !== n.length && (0, w.m)(e, 0, e.length, n), e
   },
   resolveTo: function(e, t) {
    let n, r, i, o, l = e.length,
     s = 0;
    for (; l--;)
     if (n = e[l][1], r) {
      if ("link" === n.type || "labelLink" === n.type && n._inactive) break;
      "enter" === e[l][0] && "labelLink" === n.type && (n._inactive = !0)
     } else if (i) {
     if ("enter" === e[l][0] && ("labelImage" === n.type || "labelLink" === n.type) && !n._balanced && (r = l, "labelLink" !== n.type)) {
      s = 2;
      break
     }
    } else "labelEnd" === n.type && (i = l);
    let u = {
      type: "labelLink" === e[r][1].type ? "link" : "image",
      start: {
       ...e[r][1].start
      },
      end: {
       ...e[e.length - 1][1].end
      }
     },
     c = {
      type: "label",
      start: {
       ...e[r][1].start
      },
      end: {
       ...e[i][1].end
      }
     },
     a = {
      type: "labelText",
      start: {
       ...e[r + s + 2][1].end
      },
      end: {
       ...e[i - 2][1].start
      }
     };
    return o = [
     ["enter", u, t],
     ["enter", c, t]
    ], o = (0, w.E)(o, e.slice(r + 1, r + s + 3)), o = (0, w.E)(o, [
     ["enter", a, t]
    ]), o = (0, w.E)(o, (0, F.f)(t.parser.constructs.insideSpan.null, e.slice(r + s + 4, i - 3), t)), o = (0, w.E)(o, [
     ["exit", a, t], e[i - 2], e[i - 1],
     ["exit", c, t]
    ]), o = (0, w.E)(o, e.slice(i + 1)), o = (0, w.E)(o, [
     ["exit", u, t]
    ]), (0, w.m)(e, r, e.length, o), e
   },
   tokenize: function(e, t, n) {
    let r, i, o = this,
     l = o.events.length;
    for (; l--;)
     if (("labelImage" === o.events[l][1].type || "labelLink" === o.events[l][1].type) && !o.events[l][1]._balanced) {
      r = o.events[l][1];
      break
     } return function(t) {
     return r ? r._inactive ? a(t) : (i = o.parser.defined.includes((0, y.f)(o.sliceSerialize({
      start: r.end,
      end: o.now()
     }))), e.enter("labelEnd"), e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), e.exit("labelEnd"), s) : n(t)
    };

    function s(t) {
     return 40 === t ? e.attempt(A, c, i ? c : a)(t) : 91 === t ? e.attempt(L, c, i ? u : a)(t) : i ? c(t) : a(t)
    }

    function u(t) {
     return e.attempt(R, c, a)(t)
    }

    function c(e) {
     return t(e)
    }

    function a(e) {
     return r._balanced = !0, n(e)
    }
   }
  },
  A = {
   tokenize: function(e, t, n) {
    return function(t) {
     return e.enter("resource"), e.enter("resourceMarker"), e.consume(t), e.exit("resourceMarker"), r
    };

    function r(t) {
     return (0, v.V)(t) ? (0, x.f)(e, i)(t) : i(t)
    }

    function i(t) {
     return 41 === t ? c(t) : (0, p.f)(e, o, l, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(t)
    }

    function o(t) {
     return (0, v.V)(t) ? (0, x.f)(e, s)(t) : c(t)
    }

    function l(e) {
     return n(e)
    }

    function s(t) {
     return 34 === t || 39 === t || 40 === t ? (0, k.f)(e, u, n, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(t) : c(t)
    }

    function u(t) {
     return (0, v.V)(t) ? (0, x.f)(e, c)(t) : c(t)
    }

    function c(r) {
     return 41 === r ? (e.enter("resourceMarker"), e.consume(r), e.exit("resourceMarker"), e.exit("resource"), t) : n(r)
    }
   }
  },
  L = {
   tokenize: function(e, t, n) {
    let r = this;
    return function(t) {
     return m.f.call(r, e, i, o, "reference", "referenceMarker", "referenceString")(t)
    };

    function i(e) {
     return r.parser.defined.includes((0, y.f)(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1))) ? t(e) : n(e)
    }

    function o(e) {
     return n(e)
    }
   }
  },
  R = {
   tokenize: function(e, t, n) {
    return function(t) {
     return e.enter("reference"), e.enter("referenceMarker"), e.consume(t), e.exit("referenceMarker"), r
    };

    function r(r) {
     return 93 === r ? (e.enter("referenceMarker"), e.consume(r), e.exit("referenceMarker"), e.exit("reference"), t) : n(r)
    }
   }
  },
  P = {
   name: "labelStartImage",
   resolveAll: z.resolveAll,
   tokenize: function(e, t, n) {
    let r = this;
    return function(t) {
     return e.enter("labelImage"), e.enter("labelImageMarker"), e.consume(t), e.exit("labelImageMarker"), i
    };

    function i(t) {
     return 91 === t ? (e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), e.exit("labelImage"), o) : n(t)
    }

    function o(e) {
     return 94 === e && "_hiddenFootnoteSupport" in r.parser.constructs ? n(e) : t(e)
    }
   }
  },
  _ = {
   name: "labelStartLink",
   resolveAll: z.resolveAll,
   tokenize: function(e, t, n) {
    let r = this;
    return function(t) {
     return e.enter("labelLink"), e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), e.exit("labelLink"), i
    };

    function i(e) {
     return 94 === e && "_hiddenFootnoteSupport" in r.parser.constructs ? n(e) : t(e)
    }
   }
  },
  D = {
   name: "lineEnding",
   tokenize: function(e, t) {
    return function(n) {
     return e.enter("lineEnding"), e.consume(n), e.exit("lineEnding"), (0, g.f)(e, t, "linePrefix")
    }
   }
  },
  M = {
   name: "thematicBreak",
   tokenize: function(e, t, n) {
    let r, i = 0;
    return function(o) {
     var l;
     return e.enter("thematicBreak"), r = l = o,
      function o(l) {
       return l === r ? (e.enter("thematicBreakSequence"), function t(n) {
        return n === r ? (e.consume(n), i++, t) : (e.exit("thematicBreakSequence"), (0, v.R)(n) ? (0, g.f)(e, o, "whitespace")(n) : o(n))
       }(l)) : i >= 3 && (null === l || (0, v.d)(l)) ? (e.exit("thematicBreak"), t(l)) : n(l)
      }(l)
    }
   }
  },
  O = {
   continuation: {
    tokenize: function(e, t, n) {
     let r = this;
     return r.containerState._closeFlow = void 0, e.check(E.f, function(n) {
      return r.containerState.furtherBlankLines = r.containerState.furtherBlankLines || r.containerState.initialBlankLine, (0, g.f)(e, t, "listItemIndent", r.containerState.size + 1)(n)
     }, function(n) {
      return r.containerState.furtherBlankLines || !(0, v.R)(n) ? (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, i(n)) : (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, e.attempt(B, t, i)(n))
     });

     function i(i) {
      return r.containerState._closeFlow = !0, r.interrupt = void 0, (0, g.f)(e, e.attempt(O, t, n), "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(i)
     }
    }
   },
   exit: function(e) {
    e.exit(this.containerState.type)
   },
   name: "list",
   tokenize: function(e, t, n) {
    let r = this,
     i = r.events[r.events.length - 1],
     o = i && "linePrefix" === i[1].type ? i[2].sliceSerialize(i[1], !0).length : 0,
     l = 0;
    return function(t) {
     let i = r.containerState.type || (42 === t || 43 === t || 45 === t ? "listUnordered" : "listOrdered");
     if ("listUnordered" === i ? !r.containerState.marker || t === r.containerState.marker : (0, v.U)(t)) {
      if (r.containerState.type || (r.containerState.type = i, e.enter(i, {
        _container: !0
       })), "listUnordered" === i) return e.enter("listItemPrefix"), 42 === t || 45 === t ? e.check(M, n, s)(t) : s(t);
      if (!r.interrupt || 49 === t) return e.enter("listItemPrefix"), e.enter("listItemValue"),
       function t(i) {
        return (0, v.U)(i) && ++l < 10 ? (e.consume(i), t) : (!r.interrupt || l < 2) && (r.containerState.marker ? i === r.containerState.marker : 41 === i || 46 === i) ? (e.exit("listItemValue"), s(i)) : n(i)
       }(t)
     }
     return n(t)
    };

    function s(t) {
     return e.enter("listItemMarker"), e.consume(t), e.exit("listItemMarker"), r.containerState.marker = r.containerState.marker || t, e.check(E.f, r.interrupt ? n : u, e.attempt(j, a, c))
    }

    function u(e) {
     return r.containerState.initialBlankLine = !0, o++, a(e)
    }

    function c(t) {
     return (0, v.R)(t) ? (e.enter("listItemPrefixWhitespace"), e.consume(t), e.exit("listItemPrefixWhitespace"), a) : n(t)
    }

    function a(n) {
     return r.containerState.size = o + r.sliceSerialize(e.exit("listItemPrefix"), !0).length, t(n)
    }
   }
  },
  j = {
   partial: !0,
   tokenize: function(e, t, n) {
    let r = this;
    return (0, g.f)(e, function(e) {
     let i = r.events[r.events.length - 1];
     return !(0, v.R)(e) && i && "listItemPrefixWhitespace" === i[1].type ? t(e) : n(e)
    }, "listItemPrefixWhitespace", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5)
   }
  },
  B = {
   partial: !0,
   tokenize: function(e, t, n) {
    let r = this;
    return (0, g.f)(e, function(e) {
     let i = r.events[r.events.length - 1];
     return i && "listItemIndent" === i[1].type && i[2].sliceSerialize(i[1], !0).length === r.containerState.size ? t(e) : n(e)
    }, "listItemIndent", r.containerState.size + 1)
   }
  },
  V = {
   name: "setextUnderline",
   resolveTo: function(e, t) {
    let n, r, i, o = e.length;
    for (; o--;)
     if ("enter" === e[o][0]) {
      if ("content" === e[o][1].type) {
       n = o;
       break
      }
      "paragraph" === e[o][1].type && (r = o)
     } else "content" === e[o][1].type && e.splice(o, 1), i || "definition" !== e[o][1].type || (i = o);
    let l = {
     type: "setextHeading",
     start: {
      ...e[n][1].start
     },
     end: {
      ...e[e.length - 1][1].end
     }
    };
    return e[r][1].type = "setextHeadingText", i ? (e.splice(r, 0, ["enter", l, t]), e.splice(i + 1, 0, ["exit", e[n][1], t]), e[n][1].end = {
     ...e[i][1].end
    }) : e[n][1] = l, e.push(["exit", l, t]), e
   },
   tokenize: function(e, t, n) {
    let r, i = this;
    return function(t) {
     var l;
     let s, u = i.events.length;
     for (; u--;)
      if ("lineEnding" !== i.events[u][1].type && "linePrefix" !== i.events[u][1].type && "content" !== i.events[u][1].type) {
       s = "paragraph" === i.events[u][1].type;
       break
      } return !i.parser.lazy[i.now().line] && (i.interrupt || s) ? (e.enter("setextHeadingLine"), r = t, l = t, e.enter("setextHeadingLineSequence"), function t(n) {
      return n === r ? (e.consume(n), t) : (e.exit("setextHeadingLineSequence"), (0, v.R)(n) ? (0, g.f)(e, o, "lineSuffix")(n) : o(n))
     }(l)) : n(t)
    };

    function o(r) {
     return null === r || (0, v.d)(r) ? (e.exit("setextHeadingLine"), t(r)) : n(r)
    }
   }
  },
  H = {
   42: O,
   43: O,
   45: O,
   48: O,
   49: O,
   50: O,
   51: O,
   52: O,
   53: O,
   54: O,
   55: O,
   56: O,
   57: O,
   62: u.f
  },
  q = {
   [-2]: h.f,
   [-1]: h.f,
   32: h.f
  },
  U = {
   35: {
    name: "headingAtx",
    resolve: function(e, t) {
     let n, r, i = e.length - 2,
      o = 3;
     return "whitespace" === e[3][1].type && (o += 2), i - 2 > o && "whitespace" === e[i][1].type && (i -= 2), "atxHeadingSequence" === e[i][1].type && (o === i - 1 || i - 4 > o && "whitespace" === e[i - 2][1].type) && (i -= o + 1 === i ? 2 : 4), i > o && (n = {
      type: "atxHeadingText",
      start: e[o][1].start,
      end: e[i][1].end
     }, r = {
      type: "chunkText",
      start: e[o][1].start,
      end: e[i][1].end,
      contentType: "text"
     }, (0, w.m)(e, o, i - o + 1, [
      ["enter", n, t],
      ["enter", r, t],
      ["exit", r, t],
      ["exit", n, t]
     ])), e
    },
    tokenize: function(e, t, n) {
     let r = 0;
     return function(i) {
      var o;
      return e.enter("atxHeading"), o = i, e.enter("atxHeadingSequence"),
       function i(o) {
        return 35 === o && r++ < 6 ? (e.consume(o), i) : null === o || (0, v.V)(o) ? (e.exit("atxHeadingSequence"), function n(r) {
         return 35 === r ? (e.enter("atxHeadingSequence"), function t(r) {
          return 35 === r ? (e.consume(r), t) : (e.exit("atxHeadingSequence"), n(r))
         }(r)) : null === r || (0, v.d)(r) ? (e.exit("atxHeading"), t(r)) : (0, v.R)(r) ? (0, g.f)(e, n, "whitespace")(r) : (e.enter("atxHeadingText"), function t(r) {
          return null === r || 35 === r || (0, v.V)(r) ? (e.exit("atxHeadingText"), n(r)) : (e.consume(r), t)
         }(r))
        }(o)) : n(o)
       }(o)
     }
    }
   },
   42: M,
   45: [V, M],
   60: {
    concrete: !0,
    name: "htmlFlow",
    resolveTo: function(e) {
     let t = e.length;
     for (; t-- && ("enter" !== e[t][0] || "htmlFlow" !== e[t][1].type););
     return t > 1 && "linePrefix" === e[t - 2][1].type && (e[t][1].start = e[t - 2][1].start, e[t + 1][1].start = e[t - 2][1].start, e.splice(t - 2, 2)), e
    },
    tokenize: function(e, t, n) {
     let r, i, o, l, s, u = this;
     return function(t) {
      var n;
      return n = t, e.enter("htmlFlow"), e.enter("htmlFlowData"), e.consume(n), c
     };

     function c(l) {
      return 33 === l ? (e.consume(l), a) : 47 === l ? (e.consume(l), i = !0, d) : 63 === l ? (e.consume(l), r = 3, u.interrupt ? t : O) : (0, v.B)(l) ? (e.consume(l), o = String.fromCharCode(l), p) : n(l)
     }

     function a(i) {
      return 45 === i ? (e.consume(i), r = 2, f) : 91 === i ? (e.consume(i), r = 5, l = 0, h) : (0, v.B)(i) ? (e.consume(i), r = 4, u.interrupt ? t : O) : n(i)
     }

     function f(r) {
      return 45 === r ? (e.consume(r), u.interrupt ? t : O) : n(r)
     }

     function h(r) {
      let i = "CDATA[";
      return r === i.charCodeAt(l++) ? (e.consume(r), l === i.length) ? u.interrupt ? t : z : h : n(r)
     }

     function d(t) {
      return (0, v.B)(t) ? (e.consume(t), o = String.fromCharCode(t), p) : n(t)
     }

     function p(l) {
      if (null === l || 47 === l || 62 === l || (0, v.V)(l)) {
       let s = 47 === l,
        c = o.toLowerCase();
       return !s && !i && C.includes(c) ? (r = 1, u.interrupt ? t(l) : z(l)) : S.includes(o.toLowerCase()) ? (r = 6, s) ? (e.consume(l), m) : u.interrupt ? t(l) : z(l) : (r = 7, u.interrupt && !u.parser.lazy[u.now().line] ? n(l) : i ? function t(n) {
        return (0, v.R)(n) ? (e.consume(n), t) : E(n)
       }(l) : g(l))
      }
      return 45 === l || (0, v.O)(l) ? (e.consume(l), o += String.fromCharCode(l), p) : n(l)
     }

     function m(r) {
      return 62 === r ? (e.consume(r), u.interrupt ? t : z) : n(r)
     }

     function g(t) {
      return 47 === t ? (e.consume(t), E) : 58 === t || 95 === t || (0, v.B)(t) ? (e.consume(t), k) : (0, v.R)(t) ? (e.consume(t), g) : E(t)
     }

     function k(t) {
      return 45 === t || 46 === t || 58 === t || 95 === t || (0, v.O)(t) ? (e.consume(t), k) : x(t)
     }

     function x(t) {
      return 61 === t ? (e.consume(t), y) : (0, v.R)(t) ? (e.consume(t), x) : g(t)
     }

     function y(t) {
      return null === t || 60 === t || 61 === t || 62 === t || 96 === t ? n(t) : 34 === t || 39 === t ? (e.consume(t), s = t, b) : (0, v.R)(t) ? (e.consume(t), y) : function t(n) {
       return null === n || 34 === n || 39 === n || 47 === n || 60 === n || 61 === n || 62 === n || 96 === n || (0, v.V)(n) ? x(n) : (e.consume(n), t)
      }(t)
     }

     function b(t) {
      return t === s ? (e.consume(t), s = null, w) : null === t || (0, v.d)(t) ? n(t) : (e.consume(t), b)
     }

     function w(e) {
      return 47 === e || 62 === e || (0, v.R)(e) ? g(e) : n(e)
     }

     function E(t) {
      return 62 === t ? (e.consume(t), F) : n(t)
     }

     function F(t) {
      return null === t || (0, v.d)(t) ? z(t) : (0, v.R)(t) ? (e.consume(t), F) : n(t)
     }

     function z(t) {
      return 45 === t && 2 === r ? (e.consume(t), P) : 60 === t && 1 === r ? (e.consume(t), _) : 62 === t && 4 === r ? (e.consume(t), j) : 63 === t && 3 === r ? (e.consume(t), O) : 93 === t && 5 === r ? (e.consume(t), M) : (0, v.d)(t) && (6 === r || 7 === r) ? (e.exit("htmlFlowData"), e.check(T, B, A)(t)) : null === t || (0, v.d)(t) ? (e.exit("htmlFlowData"), A(t)) : (e.consume(t), z)
     }

     function A(t) {
      return e.check(I, L, B)(t)
     }

     function L(t) {
      return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), R
     }

     function R(t) {
      return null === t || (0, v.d)(t) ? A(t) : (e.enter("htmlFlowData"), z(t))
     }

     function P(t) {
      return 45 === t ? (e.consume(t), O) : z(t)
     }

     function _(t) {
      return 47 === t ? (e.consume(t), o = "", D) : z(t)
     }

     function D(t) {
      if (62 === t) {
       let n = o.toLowerCase();
       return C.includes(n) ? (e.consume(t), j) : z(t)
      }
      return (0, v.B)(t) && o.length < 8 ? (e.consume(t), o += String.fromCharCode(t), D) : z(t)
     }

     function M(t) {
      return 93 === t ? (e.consume(t), O) : z(t)
     }

     function O(t) {
      return 62 === t ? (e.consume(t), j) : 45 === t && 2 === r ? (e.consume(t), O) : z(t)
     }

     function j(t) {
      return null === t || (0, v.d)(t) ? (e.exit("htmlFlowData"), B(t)) : (e.consume(t), j)
     }

     function B(n) {
      return e.exit("htmlFlow"), t(n)
     }
    }
   },
   61: V,
   95: M,
   96: f.f,
   126: f.f
  },
  Q = {
   38: a.f,
   92: c.f
  },
  N = {
   [-5]: D,
   [-4]: D,
   [-3]: D,
   33: P,
   38: a.f,
   42: l.f,
   60: [s.f, {
    name: "htmlText",
    tokenize: function(e, t, n) {
     let r, i, o, l = this;
     return function(t) {
      return e.enter("htmlText"), e.enter("htmlTextData"), e.consume(t), s
     };

     function s(t) {
      return 33 === t ? (e.consume(t), u) : 47 === t ? (e.consume(t), w) : 63 === t ? (e.consume(t), y) : (0, v.B)(t) ? (e.consume(t), C) : n(t)
     }

     function u(t) {
      return 45 === t ? (e.consume(t), c) : 91 === t ? (e.consume(t), i = 0, d) : (0, v.B)(t) ? (e.consume(t), x) : n(t)
     }

     function c(t) {
      return 45 === t ? (e.consume(t), h) : n(t)
     }

     function a(t) {
      return null === t ? n(t) : 45 === t ? (e.consume(t), f) : (0, v.d)(t) ? (o = a, R(t)) : (e.consume(t), a)
     }

     function f(t) {
      return 45 === t ? (e.consume(t), h) : a(t)
     }

     function h(e) {
      return 62 === e ? L(e) : 45 === e ? f(e) : a(e)
     }

     function d(t) {
      let r = "CDATA[";
      return t === r.charCodeAt(i++) ? (e.consume(t), i === r.length ? p : d) : n(t)
     }

     function p(t) {
      return null === t ? n(t) : 93 === t ? (e.consume(t), m) : (0, v.d)(t) ? (o = p, R(t)) : (e.consume(t), p)
     }

     function m(t) {
      return 93 === t ? (e.consume(t), k) : p(t)
     }

     function k(t) {
      return 62 === t ? L(t) : 93 === t ? (e.consume(t), k) : p(t)
     }

     function x(t) {
      return null === t || 62 === t ? L(t) : (0, v.d)(t) ? (o = x, R(t)) : (e.consume(t), x)
     }

     function y(t) {
      return null === t ? n(t) : 63 === t ? (e.consume(t), b) : (0, v.d)(t) ? (o = y, R(t)) : (e.consume(t), y)
     }

     function b(e) {
      return 62 === e ? L(e) : y(e)
     }

     function w(t) {
      return (0, v.B)(t) ? (e.consume(t), S) : n(t)
     }

     function S(t) {
      return 45 === t || (0, v.O)(t) ? (e.consume(t), S) : function t(n) {
       return (0, v.d)(n) ? (o = t, R(n)) : (0, v.R)(n) ? (e.consume(n), t) : L(n)
      }(t)
     }

     function C(t) {
      return 45 === t || (0, v.O)(t) ? (e.consume(t), C) : 47 === t || 62 === t || (0, v.V)(t) ? E(t) : n(t)
     }

     function E(t) {
      return 47 === t ? (e.consume(t), L) : 58 === t || 95 === t || (0, v.B)(t) ? (e.consume(t), T) : (0, v.d)(t) ? (o = E, R(t)) : (0, v.R)(t) ? (e.consume(t), E) : L(t)
     }

     function T(t) {
      return 45 === t || 46 === t || 58 === t || 95 === t || (0, v.O)(t) ? (e.consume(t), T) : function t(n) {
       return 61 === n ? (e.consume(n), I) : (0, v.d)(n) ? (o = t, R(n)) : (0, v.R)(n) ? (e.consume(n), t) : E(n)
      }(t)
     }

     function I(t) {
      return null === t || 60 === t || 61 === t || 62 === t || 96 === t ? n(t) : 34 === t || 39 === t ? (e.consume(t), r = t, F) : (0, v.d)(t) ? (o = I, R(t)) : (0, v.R)(t) ? (e.consume(t), I) : (e.consume(t), z)
     }

     function F(t) {
      return t === r ? (e.consume(t), r = void 0, A) : null === t ? n(t) : (0, v.d)(t) ? (o = F, R(t)) : (e.consume(t), F)
     }

     function z(t) {
      return null === t || 34 === t || 39 === t || 60 === t || 61 === t || 96 === t ? n(t) : 47 === t || 62 === t || (0, v.V)(t) ? E(t) : (e.consume(t), z)
     }

     function A(e) {
      return 47 === e || 62 === e || (0, v.V)(e) ? E(e) : n(e)
     }

     function L(r) {
      return 62 === r ? (e.consume(r), e.exit("htmlTextData"), e.exit("htmlText"), t) : n(r)
     }

     function R(t) {
      return e.exit("htmlTextData"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), P
     }

     function P(t) {
      return (0, v.R)(t) ? (0, g.f)(e, _, "linePrefix", l.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : _(t)
     }

     function _(t) {
      return e.enter("htmlTextData"), o(t)
     }
    }
   }],
   91: _,
   92: [{
    name: "hardBreakEscape",
    tokenize: function(e, t, n) {
     return function(t) {
      return e.enter("hardBreakEscape"), e.consume(t), r
     };

     function r(r) {
      return (0, v.d)(r) ? (e.exit("hardBreakEscape"), t(r)) : n(r)
     }
    }
   }, c.f],
   93: z,
   95: l.f,
   96: d.f
  },
  $ = {
   null: [l.f, o.k]
  };
 e.s(["attentionMarkers", 0, {
  null: [42, 95]
 }, "contentInitial", 0, {
  91: {
   name: "definition",
   tokenize: function(e, t, n) {
    let r, i = this;
    return function(t) {
     var r;
     return e.enter("definition"), r = t, m.f.call(i, e, o, n, "definitionLabel", "definitionLabelMarker", "definitionLabelString")(r)
    };

    function o(t) {
     return (r = (0, y.f)(i.sliceSerialize(i.events[i.events.length - 1][1]).slice(1, -1)), 58 === t) ? (e.enter("definitionMarker"), e.consume(t), e.exit("definitionMarker"), l) : n(t)
    }

    function l(t) {
     return (0, v.V)(t) ? (0, x.f)(e, s)(t) : s(t)
    }

    function s(t) {
     return (0, p.f)(e, u, n, "definitionDestination", "definitionDestinationLiteral", "definitionDestinationLiteralMarker", "definitionDestinationRaw", "definitionDestinationString")(t)
    }

    function u(t) {
     return e.attempt(b, c, c)(t)
    }

    function c(t) {
     return (0, v.R)(t) ? (0, g.f)(e, a, "whitespace")(t) : a(t)
    }

    function a(o) {
     return null === o || (0, v.d)(o) ? (e.exit("definition"), i.parser.defined.push(r), t(o)) : n(o)
    }
   }
  }
 }, "disable", 0, {
  null: []
 }, "document", 0, H, "flow", 0, U, "flowInitial", 0, q, "insideSpan", 0, $, "string", 0, Q, "text", 0, N], 829397);
 var W = e.i(829397);
 e.s(["f", 0, function(e) {
  let l = {
   constructs: (0, t.f)([W, ...(e || {}).extensions || []]),
   content: s(n.f),
   defined: [],
   document: s(r.f),
   flow: s(i.f),
   lazy: {},
   string: s(o.x),
   text: s(o.n)
  };
  return l;

  function s(e) {
   return function(t) {
    return function(e, t, n) {
     let r = {
       _bufferIndex: -1,
       _index: 0,
       line: n && n.line || 1,
       column: n && n.column || 1,
       offset: n && n.offset || 0
      },
      i = {},
      o = [],
      l = [],
      s = [],
      u = {
       attempt: p(function(e, t) {
        m(e, t.from)
       }),
       check: p(d),
       consume: function(e) {
        (0, v.d)(e) ? (r.line++, r.column = 1, r.offset += -3 === e ? 2 : 1, g()) : -1 !== e && (r.column++, r.offset++), r._bufferIndex < 0 ? r._index++ : (r._bufferIndex++, r._bufferIndex === l[r._index].length && (r._bufferIndex = -1, r._index++)), c.previous = e
       },
       enter: function(e, t) {
        let n = t || {};
        return n.type = e, n.start = h(), c.events.push(["enter", n, c]), s.push(n), n
       },
       exit: function(e) {
        let t = s.pop();
        return t.end = h(), c.events.push(["exit", t, c]), t
       },
       interrupt: p(d, {
        interrupt: !0
       })
      },
      c = {
       code: null,
       containerState: {},
       defineSkip: function(e) {
        i[e.line] = e.column, g()
       },
       events: [],
       now: h,
       parser: e,
       previous: null,
       sliceSerialize: function(e, t) {
        return function(e, t) {
         let n, r = -1,
          i = [];
         for (; ++r < e.length;) {
          let o, l = e[r];
          if ("string" == typeof l) o = l;
          else switch (l) {
           case -5:
            o = "\r";
            break;
           case -4:
            o = "\n";
            break;
           case -3:
            o = "\r\n";
            break;
           case -2:
            o = t ? " " : "	";
            break;
           case -1:
            if (!t && n) continue;
            o = " ";
            break;
           default:
            o = String.fromCharCode(l)
          }
          n = -2 === l, i.push(o)
         }
         return i.join("")
        }(f(e), t)
       },
       sliceStream: f,
       write: function(e) {
        return (l = (0, w.E)(l, e), function() {
         let e;
         for (; r._index < l.length;) {
          let n = l[r._index];
          if ("string" == typeof n)
           for (e = r._index, r._bufferIndex < 0 && (r._bufferIndex = 0); r._index === e && r._bufferIndex < n.length;) {
            var t;
            t = n.charCodeAt(r._bufferIndex), a = a(t)
           } else a = a(n)
         }
        }(), null !== l[l.length - 1]) ? [] : (m(t, 0), c.events = (0, F.f)(o, c.events, c), c.events)
       }
      },
      a = t.tokenize.call(c, u);
     return t.resolveAll && o.push(t), c;

     function f(e) {
      return function(e, t) {
       let n, r = t.start._index,
        i = t.start._bufferIndex,
        o = t.end._index,
        l = t.end._bufferIndex;
       if (r === o) n = [e[r].slice(i, l)];
       else {
        if (n = e.slice(r, o), i > -1) {
         let e = n[0];
         "string" == typeof e ? n[0] = e.slice(i) : n.shift()
        }
        l > 0 && n.push(e[o].slice(0, l))
       }
       return n
      }(l, e)
     }

     function h() {
      let {
       _bufferIndex: e,
       _index: t,
       line: n,
       column: i,
       offset: o
      } = r;
      return {
       _bufferIndex: e,
       _index: t,
       line: n,
       column: i,
       offset: o
      }
     }

     function d(e, t) {
      t.restore()
     }

     function p(e, t) {
      return function(n, i, o) {
       var l;
       let a, f, d, p;
       return Array.isArray(n) ? m(n) : "tokenize" in n ? m([n]) : (l = n, function(e) {
        let t = null !== e && l[e],
         n = null !== e && l.null;
        return m([...Array.isArray(t) ? t : t ? [t] : [], ...Array.isArray(n) ? n : n ? [n] : []])(e)
       });

       function m(e) {
        return (a = e, f = 0, 0 === e.length) ? o : k(e[f])
       }

       function k(e) {
        return function(n) {
         let i, o, l, a, f;
         return (i = h(), o = c.previous, l = c.currentConstruct, a = c.events.length, f = Array.from(s), p = {
          from: a,
          restore: function() {
           r = i, c.previous = o, c.currentConstruct = l, c.events.length = a, s = f, g()
          }
         }, d = e, e.partial || (c.currentConstruct = e), e.name && c.parser.constructs.disable.null.includes(e.name)) ? v(n) : e.tokenize.call(t ? Object.assign(Object.create(c), t) : c, u, x, v)(n)
        }
       }

       function x(t) {
        return e(d, p), i
       }

       function v(e) {
        return (p.restore(), ++f < a.length) ? k(a[f]) : o
       }
      }
     }

     function m(e, t) {
      e.resolveAll && !o.includes(e) && o.push(e), e.resolve && (0, w.m)(c.events, t, c.events.length - t, e.resolve(c.events.slice(t), c)), e.resolveTo && (c.events = e.resolveTo(c.events, c))
     }

     function g() {
      r.line in i && r.column < 2 && (r.column = i[r.line], r.offset += i[r.line] - 1)
     }
    }(l, e, t)
   }
  }
 }], 181050);
 var G = e.i(314148);
 e.s(["f", 0, function(e) {
  for (; !(0, G.f)(e););
  return e
 }], 546337);
 let K = /[\0\t\n\r]/g;

 function J(e, t) {
  let n = Number.parseInt(e, t);
  return n < 9 || 11 === n || n > 13 && n < 32 || n > 126 && n < 160 || n > 55295 && n < 57344 || n > 64975 && n < 65008 || (65535 & n) == 65535 || (65535 & n) == 65534 || n > 1114111 ? "�" : String.fromCodePoint(n)
 }
 e.s(["f", 0, function() {
  let e, t = 1,
   n = "",
   r = !0;
  return function(i, o, l) {
   let s, u, c, a, f, h = [];
   for (i = n + ("string" == typeof i ? i.toString() : new TextDecoder(o || void 0).decode(i)), c = 0, n = "", r && (65279 === i.charCodeAt(0) && c++, r = void 0); c < i.length;) {
    if (K.lastIndex = c, a = (s = K.exec(i)) && void 0 !== s.index ? s.index : i.length, f = i.charCodeAt(a), !s) {
     n = i.slice(c);
     break
    }
    if (10 === f && c === a && e) h.push(-3), e = void 0;
    else switch (e && (h.push(-5), e = void 0), c < a && (h.push(i.slice(c, a)), t += a - c), f) {
     case 0:
      h.push(65533), t++;
      break;
     case 9:
      for (u = 4 * Math.ceil(t / 4), h.push(-2); t++ < u;) h.push(-1);
      break;
     case 10:
      h.push(-4), t = 1;
      break;
     default:
      e = !0, t = 1
    }
    c = a + 1
   }
   return l && (e && h.push(-5), n && h.push(n), h.push(null)), h
  }
 }], 302304), e.s(["f", 0, J], 182262);
 var Z = e.i(175774);
 let Y = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;

 function X(e, t, n) {
  if (t) return t;
  if (35 === n.charCodeAt(0)) {
   let e = n.charCodeAt(1),
    t = 120 === e || 88 === e;
   return J(n.slice(t ? 2 : 1), t ? 16 : 10)
  }
  return (0, Z.f)(n) || e
 }
 e.s(["f", 0, function(e) {
  return e.replace(Y, X)
 }], 137867)
}, 255678, e => {
 "use strict";
 var t = e.i(970194),
  n = e.i(704575),
  r = e.i(750344),
  i = e.i(275776),
  o = e.i(632128),
  l = e.i(309473),
  s = e.i(313543),
  u = e.i(801903),
  c = e.i(111897);
 class a {
  constructor() {
   this.map = []
  }
  add(e, t, n) {
   ! function(e, t, n, r) {
    let i = 0;
    if (0 !== n || 0 !== r.length) {
     for (; i < e.map.length;) {
      if (e.map[i][0] === t) {
       e.map[i][1] += n, e.map[i][2].push(...r);
       return
      }
      i += 1
     }
     e.map.push([t, n, r])
    }
   }(this, e, t, n)
  }
  consume(e) {
   if (this.map.sort(function(e, t) {
     return e[0] - t[0]
    }), 0 === this.map.length) return;
   let t = this.map.length,
    n = [];
   for (; t > 0;) t -= 1, n.push(e.slice(this.map[t][0] + this.map[t][1]), this.map[t][2]), e.length = this.map[t][0];
   n.push(e.slice()), e.length = 0;
   let r = n.pop();
   for (; r;) {
    for (let t of r) e.push(t);
    r = n.pop()
   }
   this.map.length = 0
  }
 }

 function f(e, t, n) {
  let r, i = this,
   o = 0,
   l = 0;
  return function(e) {
   let t = i.events.length - 1;
   for (; t > -1;) {
    let e = i.events[t][1].type;
    if ("lineEnding" === e || "linePrefix" === e) t--;
    else break
   }
   let r = t > -1 ? i.events[t][1].type : null,
    o = "tableHead" === r || "tableRow" === r ? y : s;
   return o === y && i.parser.lazy[i.now().line] ? n(e) : o(e)
  };

  function s(t) {
   var n;
   return e.enter("tableHead"), e.enter("tableRow"), 124 === (n = t) || (r = !0, l += 1), a(n)
  }

  function a(t) {
   return null === t ? n(t) : (0, c.d)(t) ? l > 1 ? (l = 0, i.interrupt = !0, e.exit("tableRow"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), d) : n(t) : (0, c.R)(t) ? (0, u.f)(e, a, "whitespace")(t) : (l += 1, r && (r = !1, o += 1), 124 === t) ? (e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), r = !0, a) : (e.enter("data"), f(t))
  }

  function f(t) {
   return null === t || 124 === t || (0, c.V)(t) ? (e.exit("data"), a(t)) : (e.consume(t), 92 === t ? h : f)
  }

  function h(t) {
   return 92 === t || 124 === t ? (e.consume(t), f) : f(t)
  }

  function d(t) {
   return (i.interrupt = !1, i.parser.lazy[i.now().line]) ? n(t) : (e.enter("tableDelimiterRow"), r = !1, (0, c.R)(t)) ? (0, u.f)(e, p, "linePrefix", i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : p(t)
  }

  function p(t) {
   return 45 === t || 58 === t ? g(t) : 124 === t ? (r = !0, e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), m) : n(t)
  }

  function m(t) {
   return (0, c.R)(t) ? (0, u.f)(e, g, "whitespace")(t) : g(t)
  }

  function g(t) {
   return 58 === t ? (l += 1, r = !0, e.enter("tableDelimiterMarker"), e.consume(t), e.exit("tableDelimiterMarker"), k) : 45 === t ? (l += 1, k(t)) : null === t || (0, c.d)(t) ? v(t) : n(t)
  }

  function k(t) {
   return 45 === t ? (e.enter("tableDelimiterFiller"), function t(n) {
    return 45 === n ? (e.consume(n), t) : 58 === n ? (r = !0, e.exit("tableDelimiterFiller"), e.enter("tableDelimiterMarker"), e.consume(n), e.exit("tableDelimiterMarker"), x) : (e.exit("tableDelimiterFiller"), x(n))
   }(t)) : n(t)
  }

  function x(t) {
   return (0, c.R)(t) ? (0, u.f)(e, v, "whitespace")(t) : v(t)
  }

  function v(i) {
   if (124 === i) return p(i);
   if (null === i || (0, c.d)(i)) return r && o === l ? (e.exit("tableDelimiterRow"), e.exit("tableHead"), t(i)) : n(i);
   return n(i)
  }

  function y(t) {
   return e.enter("tableRow"), b(t)
  }

  function b(n) {
   return 124 === n ? (e.enter("tableCellDivider"), e.consume(n), e.exit("tableCellDivider"), b) : null === n || (0, c.d)(n) ? (e.exit("tableRow"), t(n)) : (0, c.R)(n) ? (0, u.f)(e, b, "whitespace")(n) : (e.enter("data"), w(n))
  }

  function w(t) {
   return null === t || 124 === t || (0, c.V)(t) ? (e.exit("data"), b(t)) : (e.consume(t), 92 === t ? S : w)
  }

  function S(t) {
   return 92 === t || 124 === t ? (e.consume(t), w) : w(t)
  }
 }

 function h(e, t) {
  let n, r, i, o = -1,
   l = !0,
   s = 0,
   u = [0, 0, 0, 0],
   c = [0, 0, 0, 0],
   f = !1,
   h = 0,
   m = new a;
  for (; ++o < e.length;) {
   let a = e[o],
    g = a[1];
   "enter" === a[0] ? "tableHead" === g.type ? (f = !1, 0 !== h && (p(m, t, h, n, r), r = void 0, h = 0), n = {
    type: "table",
    start: Object.assign({}, g.start),
    end: Object.assign({}, g.end)
   }, m.add(o, 0, [
    ["enter", n, t]
   ])) : "tableRow" === g.type || "tableDelimiterRow" === g.type ? (l = !0, i = void 0, u = [0, 0, 0, 0], c = [0, o + 1, 0, 0], f && (f = !1, r = {
    type: "tableBody",
    start: Object.assign({}, g.start),
    end: Object.assign({}, g.end)
   }, m.add(o, 0, [
    ["enter", r, t]
   ])), s = "tableDelimiterRow" === g.type ? 2 : r ? 3 : 1) : s && ("data" === g.type || "tableDelimiterMarker" === g.type || "tableDelimiterFiller" === g.type) ? (l = !1, 0 === c[2] && (0 !== u[1] && (c[0] = c[1], i = d(m, t, u, s, void 0, i), u = [0, 0, 0, 0]), c[2] = o)) : "tableCellDivider" === g.type && (l ? l = !1 : (0 !== u[1] && (c[0] = c[1], i = d(m, t, u, s, void 0, i)), c = [(u = c)[1], o, 0, 0])) : "tableHead" === g.type ? (f = !0, h = o) : "tableRow" === g.type || "tableDelimiterRow" === g.type ? (h = o, 0 !== u[1] ? (c[0] = c[1], i = d(m, t, u, s, o, i)) : 0 !== c[1] && (i = d(m, t, c, s, o, i)), s = 0) : s && ("data" === g.type || "tableDelimiterMarker" === g.type || "tableDelimiterFiller" === g.type) && (c[3] = o)
  }
  for (0 !== h && p(m, t, h, n, r), m.consume(t.events), o = -1; ++o < t.events.length;) {
   let e = t.events[o];
   "enter" === e[0] && "table" === e[1].type && (e[1]._align = function(e, t) {
    let n = !1,
     r = [];
    for (; t < e.length;) {
     let i = e[t];
     if (n) {
      if ("enter" === i[0]) "tableContent" === i[1].type && r.push("tableDelimiterMarker" === e[t + 1][1].type ? "left" : "none");
      else if ("tableContent" === i[1].type) {
       if ("tableDelimiterMarker" === e[t - 1][1].type) {
        let e = r.length - 1;
        r[e] = "left" === r[e] ? "center" : "right"
       }
      } else if ("tableDelimiterRow" === i[1].type) break
     } else "enter" === i[0] && "tableDelimiterRow" === i[1].type && (n = !0);
     t += 1
    }
    return r
   }(t.events, o))
  }
  return e
 }

 function d(e, t, n, r, i, o) {
  0 !== n[0] && (o.end = Object.assign({}, m(t.events, n[0])), e.add(n[0], 0, [
   ["exit", o, t]
  ]));
  let l = m(t.events, n[1]);
  if (o = {
    type: 1 === r ? "tableHeader" : 2 === r ? "tableDelimiter" : "tableData",
    start: Object.assign({}, l),
    end: Object.assign({}, l)
   }, e.add(n[1], 0, [
    ["enter", o, t]
   ]), 0 !== n[2]) {
   let i = m(t.events, n[2]),
    o = m(t.events, n[3]),
    l = {
     type: "tableContent",
     start: Object.assign({}, i),
     end: Object.assign({}, o)
    };
   if (e.add(n[2], 0, [
     ["enter", l, t]
    ]), 2 !== r) {
    let r = t.events[n[2]],
     i = t.events[n[3]];
    if (r[1].end = Object.assign({}, i[1].end), r[1].type = "chunkText", r[1].contentType = "text", n[3] > n[2] + 1) {
     let t = n[2] + 1,
      r = n[3] - n[2] - 1;
     e.add(t, r, [])
    }
   }
   e.add(n[3] + 1, 0, [
    ["exit", l, t]
   ])
  }
  return void 0 !== i && (o.end = Object.assign({}, m(t.events, i)), e.add(i, 0, [
   ["exit", o, t]
  ]), o = void 0), o
 }

 function p(e, t, n, r, i) {
  let o = [],
   l = m(t.events, n);
  i && (i.end = Object.assign({}, l), o.push(["exit", i, t])), r.end = Object.assign({}, l), o.push(["exit", r, t]), e.add(n + 1, 0, o)
 }

 function m(e, t) {
  let n = e[t],
   r = "enter" === n[0] ? "start" : "end";
  return n[1][r]
 }
 let g = {
  name: "tasklistCheck",
  tokenize: function(e, t, n) {
   let r = this;
   return function(t) {
    return null === r.previous && r._gfmTasklistFirstContentOfListItem ? (e.enter("taskListCheck"), e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), i) : n(t)
   };

   function i(t) {
    return (0, c.V)(t) ? (e.enter("taskListCheckValueUnchecked"), e.consume(t), e.exit("taskListCheckValueUnchecked"), o) : 88 === t || 120 === t ? (e.enter("taskListCheckValueChecked"), e.consume(t), e.exit("taskListCheckValueChecked"), o) : n(t)
   }

   function o(t) {
    return 93 === t ? (e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), e.exit("taskListCheck"), l) : n(t)
   }

   function l(r) {
    return (0, c.d)(r) ? t(r) : (0, c.R)(r) ? e.check({
     tokenize: k
    }, t, n)(r) : n(r)
   }
  }
 };

 function k(e, t, n) {
  return (0, u.f)(e, function(e) {
   return null === e ? n(e) : t(e)
  }, "whitespace")
 }
 let x = {};
 e.s(["f", 0, function(e) {
  var u;
  let c, a, d = e || x,
   p = this.data(),
   m = p.micromarkExtensions || (p.micromarkExtensions = []),
   k = p.fromMarkdownExtensions || (p.fromMarkdownExtensions = []),
   v = p.toMarkdownExtensions || (p.toMarkdownExtensions = []);
  m.push((u = d, (0, n.f)([(0, r.f)(), (0, i.f)(), (c = (u || {}).singleTilde, a = {
   name: "strikethrough",
   tokenize: function(e, t, n) {
    let r = this.previous,
     i = this.events,
     o = 0;
    return function(s) {
     return 126 === r && "characterEscape" !== i[i.length - 1][1].type ? n(s) : (e.enter("strikethroughSequenceTemporary"), function i(s) {
      let u = (0, l.f)(r);
      if (126 === s) return o > 1 ? n(s) : (e.consume(s), o++, i);
      if (o < 2 && !c) return n(s);
      let a = e.exit("strikethroughSequenceTemporary"),
       f = (0, l.f)(s);
      return a._open = !f || 2 === f && !!u, a._close = !u || 2 === u && !!f, t(s)
     }(s))
    }
   },
   resolveAll: function(e, t) {
    let n = -1;
    for (; ++n < e.length;)
     if ("enter" === e[n][0] && "strikethroughSequenceTemporary" === e[n][1].type && e[n][1]._close) {
      let r = n;
      for (; r--;)
       if ("exit" === e[r][0] && "strikethroughSequenceTemporary" === e[r][1].type && e[r][1]._open && e[n][1].end.offset - e[n][1].start.offset == e[r][1].end.offset - e[r][1].start.offset) {
        e[n][1].type = "strikethroughSequence", e[r][1].type = "strikethroughSequence";
        let i = {
          type: "strikethrough",
          start: Object.assign({}, e[r][1].start),
          end: Object.assign({}, e[n][1].end)
         },
         l = {
          type: "strikethroughText",
          start: Object.assign({}, e[r][1].end),
          end: Object.assign({}, e[n][1].start)
         },
         u = [
          ["enter", i, t],
          ["enter", e[r][1], t],
          ["exit", e[r][1], t],
          ["enter", l, t]
         ],
         c = t.parser.constructs.insideSpan.null;
        c && (0, o.m)(u, u.length, 0, (0, s.f)(c, e.slice(r + 1, n), t)), (0, o.m)(u, u.length, 0, [
         ["exit", l, t],
         ["enter", e[n][1], t],
         ["exit", e[n][1], t],
         ["exit", i, t]
        ]), (0, o.m)(e, r - 1, n - r + 3, u), n = r + u.length - 2;
        break
       }
     } for (n = -1; ++n < e.length;) "strikethroughSequenceTemporary" === e[n][1].type && (e[n][1].type = "data");
    return e
   }
  }, null == c && (c = !0), {
   text: {
    126: a
   },
   insideSpan: {
    null: [a]
   },
   attentionMarkers: {
    null: [126]
   }
  }), {
   flow: {
    null: {
     name: "table",
     tokenize: f,
     resolveAll: h
    }
   }
  }, {
   text: {
    91: g
   }
  }]))), k.push((0, t.Q)()), v.push((0, t.K)(d))
 }], 255678)
}, 101408, 988972, 328957, 501542, e => {
 "use strict";
 var t = e.i(142263),
  n = e.i(181050),
  r = e.i(546337),
  i = e.i(302304),
  o = e.i(182262),
  l = e.i(137867),
  s = e.i(387404),
  u = e.i(175774),
  c = e.i(746659);
 let a = {}.hasOwnProperty;

 function f(e) {
  return {
   line: e.line,
   column: e.column,
   offset: e.offset
  }
 }

 function h(e, t) {
  if (e) throw Error("Cannot close `" + e.type + "` (" + (0, c.f)({
   start: e.start,
   end: e.end
  }) + "): a different token (`" + t.type + "`, " + (0, c.f)({
   start: t.start,
   end: t.end
  }) + ") is open");
  throw Error("Cannot close document, a token (`" + t.type + "`, " + (0, c.f)({
   start: t.start,
   end: t.end
  }) + ") is still open")
 }
 e.s(["f", 0, function(e) {
  let d = this;
  d.parser = function(p) {
   var m, g;
   return "object" == typeof(m = {
    ...d.data("settings"),
    ...e,
    extensions: d.data("micromarkExtensions") || [],
    mdastExtensions: d.data("fromMarkdownExtensions") || []
   }) && (g = m, m = void 0), (function(e) {
    let n = {
     transforms: [],
     canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"],
     enter: {
      autolink: i(T),
      autolinkProtocol: x,
      autolinkEmail: x,
      atxHeading: i(S),
      blockQuote: i(function() {
       return {
        type: "blockquote",
        children: []
       }
      }),
      characterEscape: x,
      characterReference: x,
      codeFenced: i(w),
      codeFencedFenceInfo: d,
      codeFencedFenceMeta: d,
      codeIndented: i(w, d),
      codeText: i(function() {
       return {
        type: "inlineCode",
        value: ""
       }
      }, d),
      codeTextData: x,
      data: x,
      codeFlowValue: x,
      definition: i(function() {
       return {
        type: "definition",
        identifier: "",
        label: null,
        title: null,
        url: ""
       }
      }),
      definitionDestinationString: d,
      definitionLabelString: d,
      definitionTitleString: d,
      emphasis: i(function() {
       return {
        type: "emphasis",
        children: []
       }
      }),
      hardBreakEscape: i(C),
      hardBreakTrailing: i(C),
      htmlFlow: i(E, d),
      htmlFlowData: x,
      htmlText: i(E, d),
      htmlTextData: x,
      image: i(function() {
       return {
        type: "image",
        title: null,
        url: "",
        alt: null
       }
      }),
      label: d,
      link: i(T),
      listItem: i(function(e) {
       return {
        type: "listItem",
        spread: e._spread,
        checked: null,
        children: []
       }
      }),
      listItemValue: function(e) {
       this.data.expectingFirstListItemValue && (this.stack[this.stack.length - 2].start = Number.parseInt(this.sliceSerialize(e), 10), this.data.expectingFirstListItemValue = void 0)
      },
      listOrdered: i(I, function() {
       this.data.expectingFirstListItemValue = !0
      }),
      listUnordered: i(I),
      paragraph: i(function() {
       return {
        type: "paragraph",
        children: []
       }
      }),
      reference: function() {
       this.data.referenceType = "collapsed"
      },
      referenceString: d,
      resourceDestinationString: d,
      resourceTitleString: d,
      setextHeading: i(S),
      strong: i(function() {
       return {
        type: "strong",
        children: []
       }
      }),
      thematicBreak: i(function() {
       return {
        type: "thematicBreak"
       }
      })
     },
     exit: {
      atxHeading: m(),
      atxHeadingSequence: function(e) {
       let t = this.stack[this.stack.length - 1];
       t.depth || (t.depth = this.sliceSerialize(e).length)
      },
      autolink: m(),
      autolinkEmail: function(e) {
       v.call(this, e), this.stack[this.stack.length - 1].url = "mailto:" + this.sliceSerialize(e)
      },
      autolinkProtocol: function(e) {
       v.call(this, e), this.stack[this.stack.length - 1].url = this.sliceSerialize(e)
      },
      blockQuote: m(),
      characterEscapeValue: v,
      characterReferenceMarkerHexadecimal: b,
      characterReferenceMarkerNumeric: b,
      characterReferenceValue: function(e) {
       let t, n = this.sliceSerialize(e),
        r = this.data.characterReferenceType;
       r ? (t = (0, o.f)(n, "characterReferenceMarkerNumeric" === r ? 10 : 16), this.data.characterReferenceType = void 0) : t = (0, u.f)(n);
       let i = this.stack[this.stack.length - 1];
       i.value += t
      },
      characterReference: function(e) {
       this.stack.pop().position.end = f(e.end)
      },
      codeFenced: m(function() {
       let e = this.resume();
       this.stack[this.stack.length - 1].value = e.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""), this.data.flowCodeInside = void 0
      }),
      codeFencedFence: function() {
       this.data.flowCodeInside || (this.buffer(), this.data.flowCodeInside = !0)
      },
      codeFencedFenceInfo: function() {
       let e = this.resume();
       this.stack[this.stack.length - 1].lang = e
      },
      codeFencedFenceMeta: function() {
       let e = this.resume();
       this.stack[this.stack.length - 1].meta = e
      },
      codeFlowValue: v,
      codeIndented: m(function() {
       let e = this.resume();
       this.stack[this.stack.length - 1].value = e.replace(/(\r?\n|\r)$/g, "")
      }),
      codeText: m(function() {
       let e = this.resume();
       this.stack[this.stack.length - 1].value = e
      }),
      codeTextData: v,
      data: v,
      definition: m(),
      definitionDestinationString: function() {
       let e = this.resume();
       this.stack[this.stack.length - 1].url = e
      },
      definitionLabelString: function(e) {
       let t = this.resume(),
        n = this.stack[this.stack.length - 1];
       n.label = t, n.identifier = (0, s.f)(this.sliceSerialize(e)).toLowerCase()
      },
      definitionTitleString: function() {
       let e = this.resume();
       this.stack[this.stack.length - 1].title = e
      },
      emphasis: m(),
      hardBreakEscape: m(y),
      hardBreakTrailing: m(y),
      htmlFlow: m(function() {
       let e = this.resume();
       this.stack[this.stack.length - 1].value = e
      }),
      htmlFlowData: v,
      htmlText: m(function() {
       let e = this.resume();
       this.stack[this.stack.length - 1].value = e
      }),
      htmlTextData: v,
      image: m(function() {
       let e = this.stack[this.stack.length - 1];
       if (this.data.inReference) {
        let t = this.data.referenceType || "shortcut";
        e.type += "Reference", e.referenceType = t, delete e.url, delete e.title
       } else delete e.identifier, delete e.label;
       this.data.referenceType = void 0
      }),
      label: function() {
       let e = this.stack[this.stack.length - 1],
        t = this.resume(),
        n = this.stack[this.stack.length - 1];
       this.data.inReference = !0, "link" === n.type ? n.children = e.children : n.alt = t
      },
      labelText: function(e) {
       let t = this.sliceSerialize(e),
        n = this.stack[this.stack.length - 2];
       n.label = (0, l.f)(t), n.identifier = (0, s.f)(t).toLowerCase()
      },
      lineEnding: function(e) {
       let t = this.stack[this.stack.length - 1];
       if (this.data.atHardBreak) {
        t.children[t.children.length - 1].position.end = f(e.end), this.data.atHardBreak = void 0;
        return
       }!this.data.setextHeadingSlurpLineEnding && n.canContainEols.includes(t.type) && (x.call(this, e), v.call(this, e))
      },
      link: m(function() {
       let e = this.stack[this.stack.length - 1];
       if (this.data.inReference) {
        let t = this.data.referenceType || "shortcut";
        e.type += "Reference", e.referenceType = t, delete e.url, delete e.title
       } else delete e.identifier, delete e.label;
       this.data.referenceType = void 0
      }),
      listItem: m(),
      listOrdered: m(),
      listUnordered: m(),
      paragraph: m(),
      referenceString: function(e) {
       let t = this.resume(),
        n = this.stack[this.stack.length - 1];
       n.label = t, n.identifier = (0, s.f)(this.sliceSerialize(e)).toLowerCase(), this.data.referenceType = "full"
      },
      resourceDestinationString: function() {
       let e = this.resume();
       this.stack[this.stack.length - 1].url = e
      },
      resourceTitleString: function() {
       let e = this.resume();
       this.stack[this.stack.length - 1].title = e
      },
      resource: function() {
       this.data.inReference = void 0
      },
      setextHeading: m(function() {
       this.data.setextHeadingSlurpLineEnding = void 0
      }),
      setextHeadingLineSequence: function(e) {
       this.stack[this.stack.length - 1].depth = 61 === this.sliceSerialize(e).codePointAt(0) ? 1 : 2
      },
      setextHeadingText: function() {
       this.data.setextHeadingSlurpLineEnding = !0
      },
      strong: m(),
      thematicBreak: m()
     }
    };
    ! function e(t, n) {
     let r = -1;
     for (; ++r < n.length;) {
      let i = n[r];
      Array.isArray(i) ? e(t, i) : function(e, t) {
       let n;
       for (n in t)
        if (a.call(t, n)) switch (n) {
         case "canContainEols": {
          let r = t[n];
          r && e[n].push(...r);
          break
         }
         case "transforms": {
          let r = t[n];
          r && e[n].push(...r);
          break
         }
         case "enter":
         case "exit": {
          let r = t[n];
          r && Object.assign(e[n], r)
         }
        }
      }(t, i)
     }
    }(n, (e || {}).mdastExtensions || []);
    let r = {};
    return function(e) {
     let t = {
       type: "root",
       children: []
      },
      i = {
       stack: [t],
       tokenStack: [],
       config: n,
       enter: p,
       exit: g,
       buffer: d,
       resume: k,
       data: r
      },
      o = [],
      l = -1;
     for (; ++l < e.length;)("listOrdered" === e[l][1].type || "listUnordered" === e[l][1].type) && ("enter" === e[l][0] ? o.push(l) : l = function(e, t, n) {
      let r, i, o, l, s = t - 1,
       u = -1,
       c = !1;
      for (; ++s <= n;) {
       let t = e[s];
       switch (t[1].type) {
        case "listUnordered":
        case "listOrdered":
        case "blockQuote":
         "enter" === t[0] ? u++ : u--, l = void 0;
         break;
        case "lineEndingBlank":
         "enter" === t[0] && (!r || l || u || o || (o = s), l = void 0);
         break;
        case "linePrefix":
        case "listItemValue":
        case "listItemMarker":
        case "listItemPrefix":
        case "listItemPrefixWhitespace":
         break;
        default:
         l = void 0
       }
       if (!u && "enter" === t[0] && "listItemPrefix" === t[1].type || -1 === u && "exit" === t[0] && ("listUnordered" === t[1].type || "listOrdered" === t[1].type)) {
        if (r) {
         let l = s;
         for (i = void 0; l--;) {
          let t = e[l];
          if ("lineEnding" === t[1].type || "lineEndingBlank" === t[1].type) {
           if ("exit" === t[0]) continue;
           i && (e[i][1].type = "lineEndingBlank", c = !0), t[1].type = "lineEnding", i = l
          } else if ("linePrefix" === t[1].type || "blockQuotePrefix" === t[1].type || "blockQuotePrefixWhitespace" === t[1].type || "blockQuoteMarker" === t[1].type || "listItemIndent" === t[1].type);
          else break
         }
         o && (!i || o < i) && (r._spread = !0), r.end = Object.assign({}, i ? e[i][1].start : t[1].end), e.splice(i || s, 0, ["exit", r, t[2]]), s++, n++
        }
        if ("listItemPrefix" === t[1].type) {
         let i = {
          type: "listItem",
          _spread: !1,
          start: Object.assign({}, t[1].start),
          end: void 0
         };
         r = i, e.splice(s, 0, ["enter", i, t[2]]), s++, n++, o = void 0, l = !0
        }
       }
      }
      return e[t][1]._spread = c, n
     }(e, o.pop(), l));
     for (l = -1; ++l < e.length;) {
      let t = n[e[l][0]];
      a.call(t, e[l][1].type) && t[e[l][1].type].call(Object.assign({
       sliceSerialize: e[l][2].sliceSerialize
      }, i), e[l][1])
     }
     if (i.tokenStack.length > 0) {
      let e = i.tokenStack[i.tokenStack.length - 1];
      (e[1] || h).call(i, void 0, e[0])
     }
     for (t.position = {
       start: f(e.length > 0 ? e[0][1].start : {
        line: 1,
        column: 1,
        offset: 0
       }),
       end: f(e.length > 0 ? e[e.length - 2][1].end : {
        line: 1,
        column: 1,
        offset: 0
       })
      }, l = -1; ++l < n.transforms.length;) t = n.transforms[l](t) || t;
     return t
    };

    function i(e, t) {
     return function(n) {
      p.call(this, e(n), n), t && t.call(this, n)
     }
    }

    function d() {
     this.stack.push({
      type: "fragment",
      children: []
     })
    }

    function p(e, t, n) {
     this.stack[this.stack.length - 1].children.push(e), this.stack.push(e), this.tokenStack.push([t, n || void 0]), e.position = {
      start: f(t.start),
      end: void 0
     }
    }

    function m(e) {
     return function(t) {
      e && e.call(this, t), g.call(this, t)
     }
    }

    function g(e, t) {
     let n = this.stack.pop(),
      r = this.tokenStack.pop();
     if (r) r[0].type !== e.type && (t ? t.call(this, e, r[0]) : (r[1] || h).call(this, e, r[0]));
     else throw Error("Cannot close `" + e.type + "` (" + (0, c.f)({
      start: e.start,
      end: e.end
     }) + "): it’s not open");
     n.position.end = f(e.end)
    }

    function k() {
     return (0, t.f)(this.stack.pop())
    }

    function x(e) {
     let t = this.stack[this.stack.length - 1].children,
      n = t[t.length - 1];
     n && "text" === n.type || ((n = {
      type: "text",
      value: ""
     }).position = {
      start: f(e.start),
      end: void 0
     }, t.push(n)), this.stack.push(n)
    }

    function v(e) {
     let t = this.stack.pop();
     t.value += this.sliceSerialize(e), t.position.end = f(e.end)
    }

    function y() {
     this.data.atHardBreak = !0
    }

    function b(e) {
     this.data.characterReferenceType = e.type
    }

    function w() {
     return {
      type: "code",
      lang: null,
      meta: null,
      value: ""
     }
    }

    function S() {
     return {
      type: "heading",
      depth: 0,
      children: []
     }
    }

    function C() {
     return {
      type: "break"
     }
    }

    function E() {
     return {
      type: "html",
      value: ""
     }
    }

    function T() {
     return {
      type: "link",
      title: null,
      url: "",
      children: []
     }
    }

    function I(e) {
     return {
      type: "list",
      ordered: "listOrdered" === e.type,
      start: null,
      spread: e._spread,
      children: []
     }
    }
   })(g)((0, r.f)((0, n.f)(g).document().write((0, i.f)()(p, m, !0))))
  }
 }], 101408), e.s(["f", 0, function(e) {
  if (e) throw e
 }], 988972), e.s(["f", 0, function(e) {
  if ("object" != typeof e || null === e) return !1;
  let t = Object.getPrototypeOf(e);
  return (null === t || t === Object.prototype || null === Object.getPrototypeOf(t)) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e)
 }], 328957), e.s(["f", 0, function() {
  let e = [],
   t = {
    run: function(...t) {
     let n = -1,
      r = t.pop();
     if ("function" != typeof r) throw TypeError("Expected function as last argument, not " + r);
     ! function i(o, ...l) {
      let s = e[++n],
       u = -1;
      if (o) return void r(o);
      for (; ++u < t.length;)(null === l[u] || void 0 === l[u]) && (l[u] = t[u]);
      t = l, s ? (function(e, t) {
       let n;
       return function(...t) {
        let o, l = e.length > t.length;
        l && t.push(r);
        try {
         o = e.apply(this, t)
        } catch (e) {
         if (l && n) throw e;
         return r(e)
        }
        l || (o && o.then && "function" == typeof o.then ? o.then(i, r) : o instanceof Error ? r(o) : i(o))
       };

       function r(e, ...i) {
        n || (n = !0, t(e, ...i))
       }

       function i(e) {
        r(null, e)
       }
      })(s, i)(...l) : r(null, ...l)
     }(null, ...t)
    },
    use: function(n) {
     if ("function" != typeof n) throw TypeError("Expected `middelware` to be a function, not " + n);
     return e.push(n), t
    }
   };
  return t
 }], 501542)
}, 363912, 119453, e => {
 "use strict";
 var t = e.i(988972),
  n = e.i(786182),
  r = e.i(495338),
  i = e.i(328957),
  o = e.i(501542),
  l = e.i(200598);
 let s = function(e, t) {
   let n;
   if (void 0 !== t && "string" != typeof t) throw TypeError('"ext" argument must be a string');
   f(e);
   let r = 0,
    i = -1,
    o = e.length;
   if (void 0 === t || 0 === t.length || t.length > e.length) {
    for (; o--;)
     if (47 === e.codePointAt(o)) {
      if (n) {
       r = o + 1;
       break
      }
     } else i < 0 && (n = !0, i = o + 1);
    return i < 0 ? "" : e.slice(r, i)
   }
   if (t === e) return "";
   let l = -1,
    s = t.length - 1;
   for (; o--;)
    if (47 === e.codePointAt(o)) {
     if (n) {
      r = o + 1;
      break
     }
    } else l < 0 && (n = !0, l = o + 1), s > -1 && (e.codePointAt(o) === t.codePointAt(s--) ? s < 0 && (i = o) : (s = -1, i = l));
   return r === i ? i = l : i < 0 && (i = e.length), e.slice(r, i)
  },
  u = function(e) {
   let t;
   if (f(e), 0 === e.length) return ".";
   let n = -1,
    r = e.length;
   for (; --r;)
    if (47 === e.codePointAt(r)) {
     if (t) {
      n = r;
      break
     }
    } else t || (t = !0);
   return n < 0 ? 47 === e.codePointAt(0) ? "/" : "." : 1 === n && 47 === e.codePointAt(0) ? "//" : e.slice(0, n)
  },
  c = function(e) {
   let t;
   f(e);
   let n = e.length,
    r = -1,
    i = 0,
    o = -1,
    l = 0;
   for (; n--;) {
    let s = e.codePointAt(n);
    if (47 === s) {
     if (t) {
      i = n + 1;
      break
     }
     continue
    }
    r < 0 && (t = !0, r = n + 1), 46 === s ? o < 0 ? o = n : 1 !== l && (l = 1) : o > -1 && (l = -1)
   }
   return o < 0 || r < 0 || 0 === l || 1 === l && o === r - 1 && o === i + 1 ? "" : e.slice(o, r)
  },
  a = function(...e) {
   var t;
   let n, r, i, o = -1;
   for (; ++o < e.length;) f(e[o]), e[o] && (i = void 0 === i ? e[o] : i + "/" + e[o]);
   return void 0 === i ? "." : (f(t = i), n = 47 === t.codePointAt(0), 0 !== (r = function(e, t) {
    let n, r, i = "",
     o = 0,
     l = -1,
     s = 0,
     u = -1;
    for (; ++u <= e.length;) {
     if (u < e.length) n = e.codePointAt(u);
     else if (47 === n) break;
     else n = 47;
     if (47 === n) {
      if (l === u - 1 || 1 === s);
      else if (l !== u - 1 && 2 === s) {
       if (i.length < 2 || 2 !== o || 46 !== i.codePointAt(i.length - 1) || 46 !== i.codePointAt(i.length - 2)) {
        if (i.length > 2) {
         if ((r = i.lastIndexOf("/")) !== i.length - 1) {
          r < 0 ? (i = "", o = 0) : o = (i = i.slice(0, r)).length - 1 - i.lastIndexOf("/"), l = u, s = 0;
          continue
         }
        } else if (i.length > 0) {
         i = "", o = 0, l = u, s = 0;
         continue
        }
       }
       t && (i = i.length > 0 ? i + "/.." : "..", o = 2)
      } else i.length > 0 ? i += "/" + e.slice(l + 1, u) : i = e.slice(l + 1, u), o = u - l - 1;
      l = u, s = 0
     } else 46 === n && s > -1 ? s++ : s = -1
    }
    return i
   }(t, !n)).length || n || (r = "."), r.length > 0 && 47 === t.codePointAt(t.length - 1) && (r += "/"), n ? "/" + r : r)
  };

 function f(e) {
  if ("string" != typeof e) throw TypeError("Path must be a string. Received " + JSON.stringify(e))
 }

 function h(e) {
  return !!(null !== e && "object" == typeof e && "href" in e && e.href && "protocol" in e && e.protocol && void 0 === e.auth)
 }
 let d = ["history", "path", "basename", "stem", "extname", "dirname"];
 class p {
  constructor(e) {
   var t;
   let n, r;
   n = e ? h(e) ? {
    path: e
   } : "string" == typeof e || (t = e) && "object" == typeof t && "byteLength" in t && "byteOffset" in t ? {
    value: e
   } : e : {}, this.cwd = "cwd" in n ? "" : "/", this.data = {}, this.history = [], this.messages = [], this.value, this.map, this.result, this.stored;
   let i = -1;
   for (; ++i < d.length;) {
    let e = d[i];
    e in n && void 0 !== n[e] && null !== n[e] && (this[e] = "history" === e ? [...n[e]] : n[e])
   }
   for (r in n) d.includes(r) || (this[r] = n[r])
  }
  get basename() {
   return "string" == typeof this.path ? s(this.path) : void 0
  }
  set basename(e) {
   g(e, "basename"), m(e, "basename"), this.path = a(this.dirname || "", e)
  }
  get dirname() {
   return "string" == typeof this.path ? u(this.path) : void 0
  }
  set dirname(e) {
   k(this.basename, "dirname"), this.path = a(e || "", this.basename)
  }
  get extname() {
   return "string" == typeof this.path ? c(this.path) : void 0
  }
  set extname(e) {
   if (m(e, "extname"), k(this.dirname, "extname"), e) {
    if (46 !== e.codePointAt(0)) throw Error("`extname` must start with `.`");
    if (e.includes(".", 1)) throw Error("`extname` cannot contain multiple dots")
   }
   this.path = a(this.dirname, this.stem + (e || ""))
  }
  get path() {
   return this.history[this.history.length - 1]
  }
  set path(e) {
   h(e) && (e = function(e) {
    if ("string" == typeof e) e = new URL(e);
    else if (!h(e)) {
     let t = TypeError('The "path" argument must be of type string or an instance of URL. Received `' + e + "`");
     throw t.code = "ERR_INVALID_ARG_TYPE", t
    }
    if ("file:" !== e.protocol) {
     let e = TypeError("The URL must be of scheme file");
     throw e.code = "ERR_INVALID_URL_SCHEME", e
    }
    return function(e) {
     if ("" !== e.hostname) {
      let e = TypeError('File URL host must be "localhost" or empty on darwin');
      throw e.code = "ERR_INVALID_FILE_URL_HOST", e
     }
     let t = e.pathname,
      n = -1;
     for (; ++n < t.length;)
      if (37 === t.codePointAt(n) && 50 === t.codePointAt(n + 1)) {
       let e = t.codePointAt(n + 2);
       if (70 === e || 102 === e) {
        let e = TypeError("File URL path must not include encoded / characters");
        throw e.code = "ERR_INVALID_FILE_URL_PATH", e
       }
      } return decodeURIComponent(t)
    }(e)
   }(e)), g(e, "path"), this.path !== e && this.history.push(e)
  }
  get stem() {
   return "string" == typeof this.path ? s(this.path, this.extname) : void 0
  }
  set stem(e) {
   g(e, "stem"), m(e, "stem"), this.path = a(this.dirname || "", e + (this.extname || ""))
  }
  fail(e, t, n) {
   let r = this.message(e, t, n);
   throw r.fatal = !0, r
  }
  info(e, t, n) {
   let r = this.message(e, t, n);
   return r.fatal = void 0, r
  }
  message(e, t, n) {
   let r = new l.f(e, t, n);
   return this.path && (r.name = this.path + ":" + r.name, r.file = this.path), r.fatal = !1, this.messages.push(r), r
  }
  toString(e) {
   return void 0 === this.value ? "" : "string" == typeof this.value ? this.value : new TextDecoder(e || void 0).decode(this.value)
  }
 }

 function m(e, t) {
  if (e && e.includes("/")) throw Error("`" + t + "` cannot be a path: did not expect `/`")
 }

 function g(e, t) {
  if (!e) throw Error("`" + t + "` cannot be empty")
 }

 function k(e, t) {
  if (!e) throw Error("Setting `" + t + "` requires `path` to be set too")
 }
 e.s(["f", 0, p], 119453);
 let x = function(e) {
   let t = this.constructor.prototype,
    n = t[e],
    r = function() {
     return n.apply(r, arguments)
    };
   return Object.setPrototypeOf(r, t), r
  },
  v = {}.hasOwnProperty,
  y = new class e extends x {
   constructor() {
    super("copy"), this.Compiler = void 0, this.Parser = void 0, this.attachers = [], this.compiler = void 0, this.freezeIndex = -1, this.frozen = void 0, this.namespace = {}, this.parser = void 0, this.transformers = (0, o.f)()
   }
   copy() {
    let t = new e,
     r = -1;
    for (; ++r < this.attachers.length;) {
     let e = this.attachers[r];
     t.use(...e)
    }
    return t.data((0, n.default)(!0, {}, this.namespace)), t
   }
   data(e, t) {
    return "string" == typeof e ? 2 == arguments.length ? (S("data", this.frozen), this.namespace[e] = t, this) : v.call(this.namespace, e) && this.namespace[e] || void 0 : e ? (S("data", this.frozen), this.namespace = e, this) : this.namespace
   }
   freeze() {
    if (this.frozen) return this;
    for (; ++this.freezeIndex < this.attachers.length;) {
     let [e, ...t] = this.attachers[this.freezeIndex];
     if (!1 === t[0]) continue;
     !0 === t[0] && (t[0] = void 0);
     let n = e.call(this, ...t);
     "function" == typeof n && this.transformers.use(n)
    }
    return this.frozen = !0, this.freezeIndex = 1 / 0, this
   }
   parse(e) {
    this.freeze();
    let t = T(e),
     n = this.parser || this.Parser;
    return b("parse", n), n(String(t), t)
   }
   process(e, t) {
    let n = this;
    return this.freeze(), b("process", this.parser || this.Parser), w("process", this.compiler || this.Compiler), t ? i(void 0, t) : new Promise(i);

    function i(i, o) {
     let l = T(e),
      s = n.parse(l);

     function u(e, n) {
      e || !n ? o(e) : i ? i(n) : ((0, r.N)(t, "`done` is defined if `resolve` is not"), t(void 0, n))
     }
     n.run(s, l, function(e, t, r) {
      var i, o;
      if (e || !t || !r) return u(e);
      let l = n.stringify(t, r);
      "string" == typeof(i = l) || (o = i) && "object" == typeof o && "byteLength" in o && "byteOffset" in o ? r.value = l : r.result = l, u(e, r)
     })
    }
   }
   processSync(e) {
    let n, i = !1;
    return this.freeze(), b("processSync", this.parser || this.Parser), w("processSync", this.compiler || this.Compiler), this.process(e, function(e, r) {
     i = !0, (0, t.f)(e), n = r
    }), E("processSync", "process", i), (0, r.N)(n, "we either bailed on an error or have a tree"), n
   }
   run(e, t, n) {
    C(e), this.freeze();
    let i = this.transformers;
    return n || "function" != typeof t || (n = t, t = void 0), n ? o(void 0, n) : new Promise(o);

    function o(o, l) {
     (0, r.N)("function" != typeof t, "`file` can’t be a `done` anymore, we checked");
     let s = T(t);
     i.run(e, s, function(t, i, s) {
      let u = i || e;
      t ? l(t) : o ? o(u) : ((0, r.N)(n, "`done` is defined if `resolve` is not"), n(void 0, u, s))
     })
    }
   }
   runSync(e, n) {
    let i, o = !1;
    return this.run(e, n, function(e, n) {
     (0, t.f)(e), i = n, o = !0
    }), E("runSync", "run", o), (0, r.N)(i, "we either bailed on an error or have a tree"), i
   }
   stringify(e, t) {
    this.freeze();
    let n = T(t),
     r = this.compiler || this.Compiler;
    return w("stringify", r), C(e), r(e, n)
   }
   use(e, ...t) {
    let r = this.attachers,
     o = this.namespace;
    if (S("use", this.frozen), null == e);
    else if ("function" == typeof e) u(e, t);
    else if ("object" == typeof e) Array.isArray(e) ? s(e) : l(e);
    else throw TypeError("Expected usable value, not `" + e + "`");
    return this;

    function l(e) {
     if (!("plugins" in e) && !("settings" in e)) throw Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");
     s(e.plugins), e.settings && (o.settings = (0, n.default)(!0, o.settings, e.settings))
    }

    function s(e) {
     let t = -1;
     if (null == e);
     else if (Array.isArray(e))
      for (; ++t < e.length;) ! function(e) {
       if ("function" == typeof e) u(e, []);
       else if ("object" == typeof e)
        if (Array.isArray(e)) {
         let [t, ...n] = e;
         u(t, n)
        } else l(e);
       else throw TypeError("Expected usable value, not `" + e + "`")
      }(e[t]);
     else throw TypeError("Expected a list of plugins, not `" + e + "`")
    }

    function u(e, t) {
     let o = -1,
      l = -1;
     for (; ++o < r.length;)
      if (r[o][0] === e) {
       l = o;
       break
      } if (-1 === l) r.push([e, ...t]);
     else if (t.length > 0) {
      let [o, ...s] = t, u = r[l][1];
      (0, i.f)(u) && (0, i.f)(o) && (o = (0, n.default)(!0, u, o)), r[l] = [e, o, ...s]
     }
    }
   }
  }().freeze();

 function b(e, t) {
  if ("function" != typeof t) throw TypeError("Cannot `" + e + "` without `parser`")
 }

 function w(e, t) {
  if ("function" != typeof t) throw TypeError("Cannot `" + e + "` without `compiler`")
 }

 function S(e, t) {
  if (t) throw Error("Cannot call `" + e + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")
 }

 function C(e) {
  if (!(0, i.f)(e) || "string" != typeof e.type) throw TypeError("Expected node, got `" + e + "`")
 }

 function E(e, t, n) {
  if (!n) throw Error("`" + e + "` finished async. Use `" + t + "` instead")
 }

 function T(e) {
  var t;
  return (t = e) && "object" == typeof t && "message" in t && "messages" in t ? e : new p(e)
 }
 e.s(["f", 0, y], 363912)
}, 746659, e => {
 "use strict";

 function t(e) {
  return r(e && e.line) + ":" + r(e && e.column)
 }

 function n(e) {
  return t(e && e.start) + "-" + t(e && e.end)
 }

 function r(e) {
  return e && "number" == typeof e ? e : 1
 }
 e.s(["f", 0, function(e) {
  return e && "object" == typeof e ? "position" in e || "type" in e ? n(e.position) : "start" in e || "end" in e ? n(e) : "line" in e || "column" in e ? t(e) : "" : ""
 }])
}, 200598, e => {
 "use strict";
 var t = e.i(746659);
 class n extends Error {
  constructor(e, n, r) {
   super(), "string" == typeof n && (r = n, n = void 0);
   let i = "",
    o = {},
    l = !1;
   if (n && (o = "line" in n && "column" in n || "start" in n && "end" in n ? {
     place: n
    } : "type" in n ? {
     ancestors: [n],
     place: n.position
    } : {
     ...n
    }), "string" == typeof e ? i = e : !o.cause && e && (l = !0, i = e.message, o.cause = e), !o.ruleId && !o.source && "string" == typeof r) {
    let e = r.indexOf(":"); - 1 === e ? o.ruleId = r : (o.source = r.slice(0, e), o.ruleId = r.slice(e + 1))
   }
   if (!o.place && o.ancestors && o.ancestors) {
    let e = o.ancestors[o.ancestors.length - 1];
    e && (o.place = e.position)
   }
   let s = o.place && "start" in o.place ? o.place.start : o.place;
   this.ancestors = o.ancestors || void 0, this.cause = o.cause || void 0, this.column = s ? s.column : void 0, this.fatal = void 0, this.file = "", this.message = i, this.line = s ? s.line : void 0, this.name = (0, t.f)(o.place) || "1:1", this.place = o.place || void 0, this.reason = this.message, this.ruleId = o.ruleId || void 0, this.source = o.source || void 0, this.stack = l && o.cause && "string" == typeof o.cause.stack ? o.cause.stack : "", this.actual = void 0, this.expected = void 0, this.note = void 0, this.url = void 0
  }
 }
 n.prototype.file = "", n.prototype.name = "", n.prototype.reason = "", n.prototype.message = "", n.prototype.stack = "", n.prototype.column = void 0, n.prototype.line = void 0, n.prototype.ancestors = void 0, n.prototype.cause = void 0, n.prototype.fatal = void 0, n.prototype.place = void 0, n.prototype.ruleId = void 0, n.prototype.source = void 0, e.s(["f", 0, n])
}]);

//# sourceMappingURL=0hhf-ze8l-m1s.js.map