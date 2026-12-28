(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 820064, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  DynamicServerError: function() {
   return a
  },
  isDynamicServerError: function() {
   return s
  }
 };
 for (var i in n) Object.defineProperty(r, i, {
  enumerable: !0,
  get: n[i]
 });
 let o = "DYNAMIC_SERVER_USAGE";
 class a extends Error {
  constructor(e) {
   super(`Dynamic server usage: ${e}`), this.description = e, this.digest = o
  }
 }

 function s(e) {
  return "object" == typeof e && null !== e && "digest" in e && "string" == typeof e.digest && e.digest === o
 }("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
  value: !0
 }), Object.assign(r.default, r), t.exports = r.default)
}, 381813, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  StaticGenBailoutError: function() {
   return a
  },
  isStaticGenBailoutError: function() {
   return s
  }
 };
 for (var i in n) Object.defineProperty(r, i, {
  enumerable: !0,
  get: n[i]
 });
 let o = "NEXT_STATIC_GEN_BAILOUT";
 class a extends Error {
  constructor(...e) {
   super(...e), this.code = o
  }
 }

 function s(e) {
  return "object" == typeof e && null !== e && "code" in e && e.code === o
 }("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
  value: !0
 }), Object.assign(r.default, r), t.exports = r.default)
}, 905350, (e, t, r) => {
 "use strict";
 var n = Object.defineProperty,
  i = Object.getOwnPropertyDescriptor,
  o = Object.getOwnPropertyNames,
  a = Object.prototype.hasOwnProperty,
  s = {},
  c = {
   RequestCookies: () => g,
   ResponseCookies: () => m,
   parseCookie: () => d,
   parseSetCookie: () => f,
   stringifyCookie: () => l
  };
 for (var u in c) n(s, u, {
  get: c[u],
  enumerable: !0
 });

 function l(e) {
  var t;
  let r = ["path" in e && e.path && `Path=${e.path}`, "expires" in e && (e.expires || 0 === e.expires) && `Expires=${("number"==typeof e.expires?new Date(e.expires):e.expires).toUTCString()}`, "maxAge" in e && "number" == typeof e.maxAge && `Max-Age=${e.maxAge}`, "domain" in e && e.domain && `Domain=${e.domain}`, "secure" in e && e.secure && "Secure", "httpOnly" in e && e.httpOnly && "HttpOnly", "sameSite" in e && e.sameSite && `SameSite=${e.sameSite}`, "partitioned" in e && e.partitioned && "Partitioned", "priority" in e && e.priority && `Priority=${e.priority}`].filter(Boolean),
   n = `${e.name}=${encodeURIComponent(null!=(t=e.value)?t:"")}`;
  return 0 === r.length ? n : `${n}; ${r.join("; ")}`
 }

 function d(e) {
  let t = new Map;
  for (let r of e.split(/; */)) {
   if (!r) continue;
   let e = r.indexOf("=");
   if (-1 === e) {
    t.set(r, "true");
    continue
   }
   let [n, i] = [r.slice(0, e), r.slice(e + 1)];
   try {
    t.set(n, decodeURIComponent(null != i ? i : "true"))
   } catch {}
  }
  return t
 }

 function f(e) {
  if (!e) return;
  let [
   [t, r], ...n
  ] = d(e), {
   domain: i,
   expires: o,
   httponly: a,
   maxage: s,
   path: c,
   samesite: u,
   secure: l,
   partitioned: f,
   priority: g
  } = Object.fromEntries(n.map(([e, t]) => [e.toLowerCase().replace(/-/g, ""), t]));
  {
   var m, b, w = {
    name: t,
    value: decodeURIComponent(r),
    domain: i,
    ...o && {
     expires: new Date(o)
    },
    ...a && {
     httpOnly: !0
    },
    ..."string" == typeof s && {
     maxAge: Number(s)
    },
    path: c,
    ...u && {
     sameSite: h.includes(m = (m = u).toLowerCase()) ? m : void 0
    },
    ...l && {
     secure: !0
    },
    ...g && {
     priority: p.includes(b = (b = g).toLowerCase()) ? b : void 0
    },
    ...f && {
     partitioned: !0
    }
   };
   let e = {};
   for (let t in w) w[t] && (e[t] = w[t]);
   return e
  }
 }
 t.exports = ((e, t, r) => {
  if (t && "object" == typeof t || "function" == typeof t)
   for (let s of o(t)) a.call(e, s) || void 0 === s || n(e, s, {
    get: () => t[s],
    enumerable: !(r = i(t, s)) || r.enumerable
   });
  return e
 })(n({}, "__esModule", {
  value: !0
 }), s);
 var h = ["strict", "lax", "none"],
  p = ["low", "medium", "high"],
  g = class {
   constructor(e) {
    this._parsed = new Map, this._headers = e;
    let t = e.get("cookie");
    if (t)
     for (let [e, r] of d(t)) this._parsed.set(e, {
      name: e,
      value: r
     })
   } [Symbol.iterator]() {
    return this._parsed[Symbol.iterator]()
   }
   get size() {
    return this._parsed.size
   }
   get(...e) {
    let t = "string" == typeof e[0] ? e[0] : e[0].name;
    return this._parsed.get(t)
   }
   getAll(...e) {
    var t;
    let r = Array.from(this._parsed);
    if (!e.length) return r.map(([e, t]) => t);
    let n = "string" == typeof e[0] ? e[0] : null == (t = e[0]) ? void 0 : t.name;
    return r.filter(([e]) => e === n).map(([e, t]) => t)
   }
   has(e) {
    return this._parsed.has(e)
   }
   set(...e) {
    let [t, r] = 1 === e.length ? [e[0].name, e[0].value] : e, n = this._parsed;
    return n.set(t, {
     name: t,
     value: r
    }), this._headers.set("cookie", Array.from(n).map(([e, t]) => l(t)).join("; ")), this
   }
   delete(e) {
    let t = this._parsed,
     r = Array.isArray(e) ? e.map(e => t.delete(e)) : t.delete(e);
    return this._headers.set("cookie", Array.from(t).map(([e, t]) => l(t)).join("; ")), r
   }
   clear() {
    return this.delete(Array.from(this._parsed.keys())), this
   } [Symbol.for("edge-runtime.inspect.custom")]() {
    return `RequestCookies ${JSON.stringify(Object.fromEntries(this._parsed))}`
   }
   toString() {
    return [...this._parsed.values()].map(e => `${e.name}=${encodeURIComponent(e.value)}`).join("; ")
   }
  },
  m = class {
   constructor(e) {
    var t, r, n;
    this._parsed = new Map, this._headers = e;
    let i = null != (n = null != (r = null == (t = e.getSetCookie) ? void 0 : t.call(e)) ? r : e.get("set-cookie")) ? n : [];
    for (let e of Array.isArray(i) ? i : function(e) {
      if (!e) return [];
      var t, r, n, i, o, a = [],
       s = 0;

      function c() {
       for (; s < e.length && /\s/.test(e.charAt(s));) s += 1;
       return s < e.length
      }
      for (; s < e.length;) {
       for (t = s, o = !1; c();)
        if ("," === (r = e.charAt(s))) {
         for (n = s, s += 1, c(), i = s; s < e.length && "=" !== (r = e.charAt(s)) && ";" !== r && "," !== r;) s += 1;
         s < e.length && "=" === e.charAt(s) ? (o = !0, s = i, a.push(e.substring(t, n)), t = s) : s = n + 1
        } else s += 1;
       (!o || s >= e.length) && a.push(e.substring(t, e.length))
      }
      return a
     }(i)) {
     let t = f(e);
     t && this._parsed.set(t.name, t)
    }
   }
   get(...e) {
    let t = "string" == typeof e[0] ? e[0] : e[0].name;
    return this._parsed.get(t)
   }
   getAll(...e) {
    var t;
    let r = Array.from(this._parsed.values());
    if (!e.length) return r;
    let n = "string" == typeof e[0] ? e[0] : null == (t = e[0]) ? void 0 : t.name;
    return r.filter(e => e.name === n)
   }
   has(e) {
    return this._parsed.has(e)
   }
   set(...e) {
    let [t, r, n] = 1 === e.length ? [e[0].name, e[0].value, e[0]] : e, i = this._parsed;
    return i.set(t, function(e = {
      name: "",
      value: ""
     }) {
      return "number" == typeof e.expires && (e.expires = new Date(e.expires)), e.maxAge && (e.expires = new Date(Date.now() + 1e3 * e.maxAge)), (null === e.path || void 0 === e.path) && (e.path = "/"), e
     }({
      name: t,
      value: r,
      ...n
     })),
     function(e, t) {
      for (let [, r] of(t.delete("set-cookie"), e)) {
       let e = l(r);
       t.append("set-cookie", e)
      }
     }(i, this._headers), this
   }
   delete(...e) {
    let [t, r] = "string" == typeof e[0] ? [e[0]] : [e[0].name, e[0]];
    return this.set({
     ...r,
     name: t,
     value: "",
     expires: new Date(0)
    })
   } [Symbol.for("edge-runtime.inspect.custom")]() {
    return `ResponseCookies ${JSON.stringify(Object.fromEntries(this._parsed))}`
   }
   toString() {
    return [...this._parsed.values()].map(l).join("; ")
   }
  }
}, 796754, (e, t, r) => {
 var n = {
   943: function(t, r) {
    ! function(n) {
     "use strict";
     var i = "function",
      o = "undefined",
      a = "object",
      s = "string",
      c = "major",
      u = "model",
      l = "name",
      d = "type",
      f = "vendor",
      h = "version",
      p = "architecture",
      g = "console",
      m = "mobile",
      b = "tablet",
      w = "smarttv",
      v = "wearable",
      S = "embedded",
      y = "Amazon",
      P = "Apple",
      O = "ASUS",
      x = "BlackBerry",
      E = "Browser",
      k = "Chrome",
      R = "Firefox",
      _ = "Google",
      A = "Huawei",
      C = "Microsoft",
      D = "Motorola",
      I = "Opera",
      L = "Samsung",
      j = "Sharp",
      U = "Sony",
      N = "Xiaomi",
      T = "Zebra",
      $ = "Facebook",
      M = "Chromium OS",
      q = "Mac OS",
      H = function(e, t) {
       var r = {};
       for (var n in e) t[n] && t[n].length % 2 == 0 ? r[n] = t[n].concat(e[n]) : r[n] = e[n];
       return r
      },
      z = function(e) {
       for (var t = {}, r = 0; r < e.length; r++) t[e[r].toUpperCase()] = e[r];
       return t
      },
      B = function(e, t) {
       return typeof e === s && -1 !== G(t).indexOf(G(e))
      },
      G = function(e) {
       return e.toLowerCase()
      },
      F = function(e, t) {
       if (typeof e === s) return e = e.replace(/^\s\s*/, ""), typeof t === o ? e : e.substring(0, 350)
      },
      W = function(e, t) {
       for (var r, n, o, s, c, u, l = 0; l < t.length && !c;) {
        var d = t[l],
         f = t[l + 1];
        for (r = n = 0; r < d.length && !c && d[r];)
         if (c = d[r++].exec(e))
          for (o = 0; o < f.length; o++) u = c[++n], typeof(s = f[o]) === a && s.length > 0 ? 2 === s.length ? typeof s[1] == i ? this[s[0]] = s[1].call(this, u) : this[s[0]] = s[1] : 3 === s.length ? typeof s[1] !== i || s[1].exec && s[1].test ? this[s[0]] = u ? u.replace(s[1], s[2]) : void 0 : this[s[0]] = u ? s[1].call(this, u, s[2]) : void 0 : 4 === s.length && (this[s[0]] = u ? s[3].call(this, u.replace(s[1], s[2])) : void 0) : this[s] = u || void 0;
        l += 2
       }
      },
      V = function(e, t) {
       for (var r in t)
        if (typeof t[r] === a && t[r].length > 0) {
         for (var n = 0; n < t[r].length; n++)
          if (B(t[r][n], e)) return "?" === r ? void 0 : r
        } else if (B(t[r], e)) return "?" === r ? void 0 : r;
       return e
      },
      X = {
       ME: "4.90",
       "NT 3.11": "NT3.51",
       "NT 4.0": "NT4.0",
       2e3: "NT 5.0",
       XP: ["NT 5.1", "NT 5.2"],
       Vista: "NT 6.0",
       7: "NT 6.1",
       8: "NT 6.2",
       8.1: "NT 6.3",
       10: ["NT 6.4", "NT 10.0"],
       RT: "ARM"
      },
      K = {
       browser: [
        [/\b(?:crmo|crios)\/([\w\.]+)/i],
        [h, [l, "Chrome"]],
        [/edg(?:e|ios|a)?\/([\w\.]+)/i],
        [h, [l, "Edge"]],
        [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
        [l, h],
        [/opios[\/ ]+([\w\.]+)/i],
        [h, [l, I + " Mini"]],
        [/\bopr\/([\w\.]+)/i],
        [h, [l, I]],
        [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer)[\/ ]?([\w\.]*)/i, /(avant |iemobile|slim)(?:browser)?[\/ ]?([\w\.]*)/i, /(ba?idubrowser)[\/ ]?([\w\.]+)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|bolt|iron|vivaldi|iridium|phantomjs|bowser|quark|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|qq|duckduckgo)\/([-\w\.]+)/i, /(heytap|ovi)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
        [l, h],
        [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
        [h, [l, "UC" + E]],
        [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i],
        [h, [l, "WeChat(Win) Desktop"]],
        [/micromessenger\/([\w\.]+)/i],
        [h, [l, "WeChat"]],
        [/konqueror\/([\w\.]+)/i],
        [h, [l, "Konqueror"]],
        [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
        [h, [l, "IE"]],
        [/ya(?:search)?browser\/([\w\.]+)/i],
        [h, [l, "Yandex"]],
        [/(avast|avg)\/([\w\.]+)/i],
        [
         [l, /(.+)/, "$1 Secure " + E], h
        ],
        [/\bfocus\/([\w\.]+)/i],
        [h, [l, R + " Focus"]],
        [/\bopt\/([\w\.]+)/i],
        [h, [l, I + " Touch"]],
        [/coc_coc\w+\/([\w\.]+)/i],
        [h, [l, "Coc Coc"]],
        [/dolfin\/([\w\.]+)/i],
        [h, [l, "Dolphin"]],
        [/coast\/([\w\.]+)/i],
        [h, [l, I + " Coast"]],
        [/miuibrowser\/([\w\.]+)/i],
        [h, [l, "MIUI " + E]],
        [/fxios\/([-\w\.]+)/i],
        [h, [l, R]],
        [/\bqihu|(qi?ho?o?|360)browser/i],
        [
         [l, "360 " + E]
        ],
        [/(oculus|samsung|sailfish|huawei)browser\/([\w\.]+)/i],
        [
         [l, /(.+)/, "$1 " + E], h
        ],
        [/(comodo_dragon)\/([\w\.]+)/i],
        [
         [l, /_/g, " "], h
        ],
        [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|baiduboxapp|2345Explorer)[\/ ]?([\w\.]+)/i],
        [l, h],
        [/(metasr)[\/ ]?([\w\.]+)/i, /(lbbrowser)/i, /\[(linkedin)app\]/i],
        [l],
        [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
        [
         [l, $], h
        ],
        [/(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(chromium|instagram)[\/ ]([-\w\.]+)/i],
        [l, h],
        [/\bgsa\/([\w\.]+) .*safari\//i],
        [h, [l, "GSA"]],
        [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
        [h, [l, "TikTok"]],
        [/headlesschrome(?:\/([\w\.]+)| )/i],
        [h, [l, k + " Headless"]],
        [/ wv\).+(chrome)\/([\w\.]+)/i],
        [
         [l, k + " WebView"], h
        ],
        [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
        [h, [l, "Android " + E]],
        [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
        [l, h],
        [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
        [h, [l, "Mobile Safari"]],
        [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
        [h, l],
        [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
        [l, [h, V, {
         "1.0": "/8",
         1.2: "/1",
         1.3: "/3",
         "2.0": "/412",
         "2.0.2": "/416",
         "2.0.3": "/417",
         "2.0.4": "/419",
         "?": "/"
        }]],
        [/(webkit|khtml)\/([\w\.]+)/i],
        [l, h],
        [/(navigator|netscape\d?)\/([-\w\.]+)/i],
        [
         [l, "Netscape"], h
        ],
        [/mobile vr; rv:([\w\.]+)\).+firefox/i],
        [h, [l, R + " Reality"]],
        [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror|klar)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(polaris|lynx|dillo|icab|doris|amaya|w3m|netsurf|sleipnir|obigo|mosaic|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /(links) \(([\w\.]+)/i, /panasonic;(viera)/i],
        [l, h],
        [/(cobalt)\/([\w\.]+)/i],
        [l, [h, /master.|lts./, ""]]
       ],
       cpu: [
        [/(?:(amd|x(?:(?:86|64)[-_])?|wow|win)64)[;\)]/i],
        [
         [p, "amd64"]
        ],
        [/(ia32(?=;))/i],
        [
         [p, G]
        ],
        [/((?:i[346]|x)86)[;\)]/i],
        [
         [p, "ia32"]
        ],
        [/\b(aarch64|arm(v?8e?l?|_?64))\b/i],
        [
         [p, "arm64"]
        ],
        [/\b(arm(?:v[67])?ht?n?[fl]p?)\b/i],
        [
         [p, "armhf"]
        ],
        [/windows (ce|mobile); ppc;/i],
        [
         [p, "arm"]
        ],
        [/((?:ppc|powerpc)(?:64)?)(?: mac|;|\))/i],
        [
         [p, /ower/, "", G]
        ],
        [/(sun4\w)[;\)]/i],
        [
         [p, "sparc"]
        ],
        [/((?:avr32|ia64(?=;))|68k(?=\))|\barm(?=v(?:[1-7]|[5-7]1)l?|;|eabi)|(?=atmel )avr|(?:irix|mips|sparc)(?:64)?\b|pa-risc)/i],
        [
         [p, G]
        ]
       ],
       device: [
        [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
        [u, [f, L],
         [d, b]
        ],
        [/\b((?:s[cgp]h|gt|sm)-\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]([-\w]+)/i, /sec-(sgh\w+)/i],
        [u, [f, L],
         [d, m]
        ],
        [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
        [u, [f, P],
         [d, m]
        ],
        [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
        [u, [f, P],
         [d, b]
        ],
        [/(macintosh);/i],
        [u, [f, P]],
        [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
        [u, [f, j],
         [d, m]
        ],
        [/\b((?:ag[rs][23]?|bah2?|sht?|btv)-a?[lw]\d{2})\b(?!.+d\/s)/i],
        [u, [f, A],
         [d, b]
        ],
        [/(?:huawei|honor)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
        [u, [f, A],
         [d, m]
        ],
        [/\b(poco[\w ]+)(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite)?)(?: bui|\))/i],
        [
         [u, /_/g, " "],
         [f, N],
         [d, m]
        ],
        [/\b(mi[-_ ]?(?:pad)(?:[\w_ ]+))(?: bui|\))/i],
        [
         [u, /_/g, " "],
         [f, N],
         [d, b]
        ],
        [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
        [u, [f, "OPPO"],
         [d, m]
        ],
        [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
        [u, [f, "Vivo"],
         [d, m]
        ],
        [/\b(rmx[12]\d{3})(?: bui|;|\))/i],
        [u, [f, "Realme"],
         [d, m]
        ],
        [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
        [u, [f, D],
         [d, m]
        ],
        [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
        [u, [f, D],
         [d, b]
        ],
        [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
        [u, [f, "LG"],
         [d, b]
        ],
        [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv)\w+)/i, /\blg-?([\d\w]+) bui/i],
        [u, [f, "LG"],
         [d, m]
        ],
        [/(ideatab[-\w ]+)/i, /lenovo ?(s[56]000[-\w]+|tab(?:[\w ]+)|yt[-\d\w]{6}|tb[-\d\w]{6})/i],
        [u, [f, "Lenovo"],
         [d, b]
        ],
        [/(?:maemo|nokia).*(n900|lumia \d+)/i, /nokia[-_ ]?([-\w\.]*)/i],
        [
         [u, /_/g, " "],
         [f, "Nokia"],
         [d, m]
        ],
        [/(pixel c)\b/i],
        [u, [f, _],
         [d, b]
        ],
        [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
        [u, [f, _],
         [d, m]
        ],
        [/droid.+ (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
        [u, [f, U],
         [d, m]
        ],
        [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
        [
         [u, "Xperia Tablet"],
         [f, U],
         [d, b]
        ],
        [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
        [u, [f, "OnePlus"],
         [d, m]
        ],
        [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
        [u, [f, y],
         [d, b]
        ],
        [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
        [
         [u, /(.+)/g, "Fire Phone $1"],
         [f, y],
         [d, m]
        ],
        [/(playbook);[-\w\),; ]+(rim)/i],
        [u, f, [d, b]],
        [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
        [u, [f, x],
         [d, m]
        ],
        [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
        [u, [f, O],
         [d, b]
        ],
        [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
        [u, [f, O],
         [d, m]
        ],
        [/(nexus 9)/i],
        [u, [f, "HTC"],
         [d, b]
        ],
        [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
        [f, [u, /_/g, " "],
         [d, m]
        ],
        [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
        [u, [f, "Acer"],
         [d, b]
        ],
        [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
        [u, [f, "Meizu"],
         [d, m]
        ],
        [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus|dell|meizu|motorola|polytron)[-_ ]?([-\w]*)/i, /(hp) ([\w ]+\w)/i, /(asus)-?(\w+)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w]+)/i, /(jolla)/i, /(oppo) ?([\w ]+) bui/i],
        [f, u, [d, m]],
        [/(kobo)\s(ereader|touch)/i, /(archos) (gamepad2?)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
        [f, u, [d, b]],
        [/(surface duo)/i],
        [u, [f, C],
         [d, b]
        ],
        [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
        [u, [f, "Fairphone"],
         [d, m]
        ],
        [/(u304aa)/i],
        [u, [f, "AT&T"],
         [d, m]
        ],
        [/\bsie-(\w*)/i],
        [u, [f, "Siemens"],
         [d, m]
        ],
        [/\b(rct\w+) b/i],
        [u, [f, "RCA"],
         [d, b]
        ],
        [/\b(venue[\d ]{2,7}) b/i],
        [u, [f, "Dell"],
         [d, b]
        ],
        [/\b(q(?:mv|ta)\w+) b/i],
        [u, [f, "Verizon"],
         [d, b]
        ],
        [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
        [u, [f, "Barnes & Noble"],
         [d, b]
        ],
        [/\b(tm\d{3}\w+) b/i],
        [u, [f, "NuVision"],
         [d, b]
        ],
        [/\b(k88) b/i],
        [u, [f, "ZTE"],
         [d, b]
        ],
        [/\b(nx\d{3}j) b/i],
        [u, [f, "ZTE"],
         [d, m]
        ],
        [/\b(gen\d{3}) b.+49h/i],
        [u, [f, "Swiss"],
         [d, m]
        ],
        [/\b(zur\d{3}) b/i],
        [u, [f, "Swiss"],
         [d, b]
        ],
        [/\b((zeki)?tb.*\b) b/i],
        [u, [f, "Zeki"],
         [d, b]
        ],
        [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
        [
         [f, "Dragon Touch"], u, [d, b]
        ],
        [/\b(ns-?\w{0,9}) b/i],
        [u, [f, "Insignia"],
         [d, b]
        ],
        [/\b((nxa|next)-?\w{0,9}) b/i],
        [u, [f, "NextBook"],
         [d, b]
        ],
        [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
        [
         [f, "Voice"], u, [d, m]
        ],
        [/\b(lvtel\-)?(v1[12]) b/i],
        [
         [f, "LvTel"], u, [d, m]
        ],
        [/\b(ph-1) /i],
        [u, [f, "Essential"],
         [d, m]
        ],
        [/\b(v(100md|700na|7011|917g).*\b) b/i],
        [u, [f, "Envizen"],
         [d, b]
        ],
        [/\b(trio[-\w\. ]+) b/i],
        [u, [f, "MachSpeed"],
         [d, b]
        ],
        [/\btu_(1491) b/i],
        [u, [f, "Rotor"],
         [d, b]
        ],
        [/(shield[\w ]+) b/i],
        [u, [f, "Nvidia"],
         [d, b]
        ],
        [/(sprint) (\w+)/i],
        [f, u, [d, m]],
        [/(kin\.[onetw]{3})/i],
        [
         [u, /\./g, " "],
         [f, C],
         [d, m]
        ],
        [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
        [u, [f, T],
         [d, b]
        ],
        [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
        [u, [f, T],
         [d, m]
        ],
        [/smart-tv.+(samsung)/i],
        [f, [d, w]],
        [/hbbtv.+maple;(\d+)/i],
        [
         [u, /^/, "SmartTV"],
         [f, L],
         [d, w]
        ],
        [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
        [
         [f, "LG"],
         [d, w]
        ],
        [/(apple) ?tv/i],
        [f, [u, P + " TV"],
         [d, w]
        ],
        [/crkey/i],
        [
         [u, k + "cast"],
         [f, _],
         [d, w]
        ],
        [/droid.+aft(\w)( bui|\))/i],
        [u, [f, y],
         [d, w]
        ],
        [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
        [u, [f, j],
         [d, w]
        ],
        [/(bravia[\w ]+)( bui|\))/i],
        [u, [f, U],
         [d, w]
        ],
        [/(mitv-\w{5}) bui/i],
        [u, [f, N],
         [d, w]
        ],
        [/Hbbtv.*(technisat) (.*);/i],
        [f, u, [d, w]],
        [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
        [
         [f, F],
         [u, F],
         [d, w]
        ],
        [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
        [
         [d, w]
        ],
        [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
        [f, u, [d, g]],
        [/droid.+; (shield) bui/i],
        [u, [f, "Nvidia"],
         [d, g]
        ],
        [/(playstation [345portablevi]+)/i],
        [u, [f, U],
         [d, g]
        ],
        [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
        [u, [f, C],
         [d, g]
        ],
        [/((pebble))app/i],
        [f, u, [d, v]],
        [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
        [u, [f, P],
         [d, v]
        ],
        [/droid.+; (glass) \d/i],
        [u, [f, _],
         [d, v]
        ],
        [/droid.+; (wt63?0{2,3})\)/i],
        [u, [f, T],
         [d, v]
        ],
        [/(quest( 2| pro)?)/i],
        [u, [f, $],
         [d, v]
        ],
        [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
        [f, [d, S]],
        [/(aeobc)\b/i],
        [u, [f, y],
         [d, S]
        ],
        [/droid .+?; ([^;]+?)(?: bui|\) applew).+? mobile safari/i],
        [u, [d, m]],
        [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
        [u, [d, b]],
        [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
        [
         [d, b]
        ],
        [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
        [
         [d, m]
        ],
        [/(android[-\w\. ]{0,9});.+buil/i],
        [u, [f, "Generic"]]
       ],
       engine: [
        [/windows.+ edge\/([\w\.]+)/i],
        [h, [l, "EdgeHTML"]],
        [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
        [h, [l, "Blink"]],
        [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
        [l, h],
        [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
        [h, l]
       ],
       os: [
        [/microsoft (windows) (vista|xp)/i],
        [l, h],
        [/(windows) nt 6\.2; (arm)/i, /(windows (?:phone(?: os)?|mobile))[\/ ]?([\d\.\w ]*)/i, /(windows)[\/ ]?([ntce\d\. ]+\w)(?!.+xbox)/i],
        [l, [h, V, X]],
        [/(win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
        [
         [l, "Windows"],
         [h, V, X]
        ],
        [/ip[honead]{2,4}\b(?:.*os ([\w]+) like mac|; opera)/i, /ios;fbsv\/([\d\.]+)/i, /cfnetwork\/.+darwin/i],
        [
         [h, /_/g, "."],
         [l, "iOS"]
        ],
        [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
        [
         [l, q],
         [h, /_/g, "."]
        ],
        [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
        [h, l],
        [/(android|webos|qnx|bada|rim tablet os|maemo|meego|sailfish)[-\/ ]?([\w\.]*)/i, /(blackberry)\w*\/([\w\.]*)/i, /(tizen|kaios)[\/ ]([\w\.]+)/i, /\((series40);/i],
        [l, h],
        [/\(bb(10);/i],
        [h, [l, x]],
        [/(?:symbian ?os|symbos|s60(?=;)|series60)[-\/ ]?([\w\.]*)/i],
        [h, [l, "Symbian"]],
        [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
        [h, [l, R + " OS"]],
        [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
        [h, [l, "webOS"]],
        [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
        [h, [l, "watchOS"]],
        [/crkey\/([\d\.]+)/i],
        [h, [l, k + "cast"]],
        [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
        [
         [l, M], h
        ],
        [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux) ?([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
        [l, h],
        [/(sunos) ?([\w\.\d]*)/i],
        [
         [l, "Solaris"], h
        ],
        [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
        [l, h]
       ]
      },
      Z = function(e, t) {
       if (typeof e === a && (t = e, e = void 0), !(this instanceof Z)) return new Z(e, t).getResult();
       var r = typeof n !== o && n.navigator ? n.navigator : void 0,
        g = e || (r && r.userAgent ? r.userAgent : ""),
        w = r && r.userAgentData ? r.userAgentData : void 0,
        v = t ? H(K, t) : K,
        S = r && r.userAgent == g;
       return this.getBrowser = function() {
        var e, t = {};
        return t[l] = void 0, t[h] = void 0, W.call(t, g, v.browser), t[c] = typeof(e = t[h]) === s ? e.replace(/[^\d\.]/g, "").split(".")[0] : void 0, S && r && r.brave && typeof r.brave.isBrave == i && (t[l] = "Brave"), t
       }, this.getCPU = function() {
        var e = {};
        return e[p] = void 0, W.call(e, g, v.cpu), e
       }, this.getDevice = function() {
        var e = {};
        return e[f] = void 0, e[u] = void 0, e[d] = void 0, W.call(e, g, v.device), S && !e[d] && w && w.mobile && (e[d] = m), S && "Macintosh" == e[u] && r && typeof r.standalone !== o && r.maxTouchPoints && r.maxTouchPoints > 2 && (e[u] = "iPad", e[d] = b), e
       }, this.getEngine = function() {
        var e = {};
        return e[l] = void 0, e[h] = void 0, W.call(e, g, v.engine), e
       }, this.getOS = function() {
        var e = {};
        return e[l] = void 0, e[h] = void 0, W.call(e, g, v.os), S && !e[l] && w && "Unknown" != w.platform && (e[l] = w.platform.replace(/chrome os/i, M).replace(/macos/i, q)), e
       }, this.getResult = function() {
        return {
         ua: this.getUA(),
         browser: this.getBrowser(),
         engine: this.getEngine(),
         os: this.getOS(),
         device: this.getDevice(),
         cpu: this.getCPU()
        }
       }, this.getUA = function() {
        return g
       }, this.setUA = function(e) {
        return g = typeof e === s && e.length > 350 ? F(e, 350) : e, this
       }, this.setUA(g), this
      };
     if (Z.VERSION = "1.0.35", Z.BROWSER = z([l, h, c]), Z.CPU = z([p]), Z.DEVICE = z([u, f, d, g, m, w, b, v, S]), Z.ENGINE = Z.OS = z([l, h]), typeof r !== o) t.exports && (r = t.exports = Z), r.UAParser = Z;
     else if (typeof define === i && define.amd) e.r, void 0 !== Z && e.v(Z);
     else typeof n !== o && (n.UAParser = Z);
     var Y = typeof n !== o && (n.jQuery || n.Zepto);
     if (Y && !Y.ua) {
      var Q = new Z;
      Y.ua = Q.getResult(), Y.ua.get = function() {
       return Q.getUA()
      }, Y.ua.set = function(e) {
       Q.setUA(e);
       var t = Q.getResult();
       for (var r in t) Y.ua[r] = t[r]
      }
     }
    }("object" == typeof window ? window : this)
   }
  },
  i = {};

 function o(e) {
  var t = i[e];
  if (void 0 !== t) return t.exports;
  var r = i[e] = {
    exports: {}
   },
   a = !0;
  try {
   n[e].call(r.exports, r, r.exports, o), a = !1
  } finally {
   a && delete i[e]
  }
  return r.exports
 }
 o.ab = "/ROOT/node_modules/.bun/next@16.4.6+4cfa5cc688f45f4b/node_modules/next/dist/compiled/ua-parser-js/", t.exports = o(943)
}, 759652, (e, t, r) => {
 "use strict";
 var n = e.i(244284);
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var i = {
  atLeastOneTask: function() {
   return c
  },
  scheduleImmediate: function() {
   return s
  },
  scheduleOnNextTick: function() {
   return a
  },
  waitAtLeastOneReactRenderTask: function() {
   return u
  }
 };
 for (var o in i) Object.defineProperty(r, o, {
  enumerable: !0,
  get: i[o]
 });
 let a = e => {
   Promise.resolve().then(() => {
    n.default.nextTick(e)
   })
  },
  s = e => {
   setImmediate(e)
  };

 function c() {
  return new Promise(e => s(e))
 }

 function u() {
  return new Promise(e => setImmediate(e))
 }
}, 493840, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "after", {
  enumerable: !0,
  get: function() {
   return o
  }
 });
 let n = e.r(932830),
  i = e.r(886642);

 function o(e) {
  let t = n.workAsyncStorage.getStore(),
   r = i.workUnitAsyncStorage.getStore();
  if (!t || !r) throw Error("`after` was called outside a request scope. Read more: https://nextjs.org/docs/messages/next-dynamic-api-wrong-context");
  let {
   afterContext: o
  } = t;
  return o.after(e, r)
 }
}, 308849, (e, t, r) => {
 "use strict";
 var n, i;
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), n = e.r(493840), i = r, Object.keys(n).forEach(function(e) {
  "default" === e || Object.prototype.hasOwnProperty.call(i, e) || Object.defineProperty(i, e, {
   enumerable: !0,
   get: function() {
    return n[e]
   }
  })
 })
}, 944378, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "actionAsyncStorageInstance", {
  enumerable: !0,
  get: function() {
   return n
  }
 });
 let n = (0, e.r(393696).getOrCreateGlobalAsyncLocalStorage)("action-async-storage")
}, 869803, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "actionAsyncStorage", {
  enumerable: !0,
  get: function() {
   return n.actionAsyncStorageInstance
  }
 });
 let n = e.r(944378)
}, 15313, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "afterTaskAsyncStorageInstance", {
  enumerable: !0,
  get: function() {
   return n
  }
 });
 let n = (0, e.r(393696).getOrCreateGlobalAsyncLocalStorage)("after-task-async-storage")
}, 844891, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "afterTaskAsyncStorage", {
  enumerable: !0,
  get: function() {
   return n.afterTaskAsyncStorageInstance
  }
 });
 let n = e.r(15313)
}, 906384, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  abortAndThrowOnSynchronousRequestDataAccess: function() {
   return b
  },
  abortOnSynchronousPlatformIOAccess: function() {
   return m
  },
  accessedDynamicData: function() {
   return y
  },
  annotateDynamicAccess: function() {
   return k
  },
  consumeDynamicAccess: function() {
   return P
  },
  createDynamicTrackingState: function() {
   return u
  },
  createHangingInputAbortSignal: function() {
   return x
  },
  formatDynamicAPIAccesses: function() {
   return O
  },
  getFirstDynamicReason: function() {
   return l
  },
  isPrerenderInterruptedError: function() {
   return S
  },
  markCurrentScopeAsDynamic: function() {
   return d
  },
  throwToInterruptStaticGeneration: function() {
   return f
  },
  trackDynamicDataInDynamicRender: function() {
   return h
  }
 };
 for (var i in n) Object.defineProperty(r, i, {
  enumerable: !0,
  get: n[i]
 });
 let o = e.r(820064),
  a = e.r(381813),
  s = e.r(886642),
  c = e.r(759652);

 function u(e) {
  return {
   isDebugDynamicAccesses: e,
   dynamicAccesses: [],
   syncDynamicErrorWithStack: null,
   syncDynamicErrorWithStackPostMicrotask: !1
  }
 }

 function l(e) {
  var t;
  return null == (t = e.dynamicAccesses[0]) ? void 0 : t.expression
 }

 function d(e, t, r) {
  if (t) switch (t.type) {
   case "cache":
   case "unstable-cache":
   case "private-cache":
    return
  }
  if (!e.forceDynamic && !e.forceStatic) {
   if (e.dynamicShouldError) throw new a.StaticGenBailoutError(`Route ${e.route} with \`dynamic = "error"\` couldn't be rendered statically because it used \`${r}\`. See more info here: https://nextjs.org/docs/app/building-your-application/rendering/static-and-dynamic#dynamic-rendering`);
   if (t) switch (t.type) {
    case "prerender-legacy":
     t.revalidate = 0;
     let n = new o.DynamicServerError(`Route ${e.route} couldn't be rendered statically because it used ${r}. See more info here: https://nextjs.org/docs/messages/dynamic-server-error`);
     throw e.dynamicUsageDescription = r, e.dynamicUsageStack = n.stack, n;
    case "request":
     p(t)
   }
  }
 }

 function f(e, t, r) {
  let n = new o.DynamicServerError(`Route ${t.route} couldn't be rendered statically because it used \`${e}\`. See more info here: https://nextjs.org/docs/messages/dynamic-server-error`);
  throw r.revalidate = 0, t.dynamicUsageDescription = e, t.dynamicUsageStack = n.stack, n
 }

 function h(e) {
  switch (e.type) {
   case "cache":
   case "unstable-cache":
   case "private-cache":
    return;
   case "prerender":
   case "prerender-runtime":
   case "prerender-legacy":
   case "prerender-client":
   case "validation-client":
   case "build-time-generator":
    break;
   case "request":
    p(e)
  }
 }

 function p(e) {}

 function g(e, t, r) {
  let n = v(`Route ${e} needs to bail out of prerendering at this point because it used ${t}.`);
  r.controller.abort(n);
  let i = r.dynamicTracking;
  i && i.dynamicAccesses.push({
   stack: i.isDebugDynamicAccesses ? Error().stack : void 0,
   expression: t
  })
 }

 function m(e, t, r, n) {
  let i = n.dynamicTracking;
  i && null === i.syncDynamicErrorWithStack && (i.syncDynamicErrorWithStack = r, queueMicrotask(() => {
   i.syncDynamicErrorWithStackPostMicrotask = !0
  })), g(e, t, n)
 }

 function b(e, t, r, n) {
  if (!1 === n.controller.signal.aborted) {
   g(e, t, n);
   let i = n.dynamicTracking;
   i && null === i.syncDynamicErrorWithStack && (i.syncDynamicErrorWithStack = r)
  }
  throw v(`Route ${e} needs to bail out of prerendering at this point because it used ${t}.`)
 }
 let w = "NEXT_PRERENDER_INTERRUPTED";

 function v(e) {
  let t = Error(e);
  return t.digest = w, t
 }

 function S(e) {
  return "object" == typeof e && null !== e && e.digest === w && "name" in e && "message" in e && e instanceof Error
 }

 function y(e) {
  return e.length > 0
 }

 function P(e, t) {
  return e.dynamicAccesses.push(...t.dynamicAccesses), e.dynamicAccesses
 }

 function O(e) {
  return e.filter(e => "string" == typeof e.stack && e.stack.length > 0).map(({
   expression: e,
   stack: t
  }) => (t = t.split("\n").slice(4).filter(e => !(e.includes("node_modules/next/") || e.includes(" (<anonymous>)") || e.includes(" (node:"))).join("\n"), `Dynamic API Usage Debug - ${e}:
${t}`))
 }

 function x(e) {
  switch (e.type) {
   case "prerender":
   case "prerender-runtime":
    let t = new AbortController;
    if (e.cacheSignal) e.cacheSignal.inputReady().then(() => {
     t.abort()
    });
    else {
     let r = (0, s.getStagedRenderingController)(e);
     r && null !== r.finalStage ? r.waitForStage(r.finalStage).then(() => (0, c.scheduleOnNextTick)(() => t.abort()), E) : (0, c.scheduleOnNextTick)(() => t.abort())
    }
    return t.signal;
   case "prerender-client":
   case "validation-client":
   case "prerender-legacy":
   case "request":
   case "cache":
   case "private-cache":
   case "unstable-cache":
   case "build-time-generator":
    return
  }
 }

 function E() {}

 function k(e, t) {
  let r = t.dynamicTracking;
  r && r.dynamicAccesses.push({
   stack: r.isDebugDynamicAccesses ? Error().stack : void 0,
   expression: e
  })
 }
}, 414721, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n, i, o = {
  EnsureStaticLevel: function() {
   return u
  },
  resolveEnsureStaticConfig: function() {
   return d
  },
  resolveEnsureStaticLevel: function() {
   return l
  }
 };
 for (var a in o) Object.defineProperty(r, a, {
  enumerable: !0,
  get: o[a]
 });
 let s = e.r(168828),
  c = e.r(566421);
 var u = ((n = {})[n.None = 0] = "None", n[n.Shell = 1] = "Shell", n[n.Prefetch = 2] = "Prefetch", n[n.Navigation = 3] = "Navigation", n);
 async function l(e, t) {
  switch (await d(e, t)) {
   case "auto":
   case !1:
    return 0;
   case "shell":
    return 1;
   case "prefetch":
    return 2;
   case "navigation":
    return 3
  }
 }
 async function d(e, t) {
  let {
   config: r,
   filePath: n
  } = await f(e);
  if (!t) switch (r) {
   case "auto":
    r = "prefetch";
    break;
   case !1:
   case "shell": {
    let e = r;
    r = "prefetch", console.warn(`${p(e)} has no effect unless the route is using Partial Prefetching.
  (from: ${n})`)
   }
  }
  return !1 === r ? "auto" : r
 }
 async function f(e) {
  var t;
  let {
   mod: r,
   filePath: n
  } = await (0, c.getLayoutOrPageModule)(e), i = {
   config: ((t = r) ? t.ensureStatic : void 0) ?? "auto",
   filePath: n ?? null
  }, o = null, a = null, {
   parallelRoutes: u
  } = (0, s.parseLoaderTree)(e);
  for (let e in u) {
   let t = u[e],
    r = await f(t);
   if (o) switch (b(r.config, o.config)) {
    case 2:
     "auto" === o.config && "auto" !== r.config && (o = r, a = e);
     break;
    case 4:
    case 1:
    case 3:
     throw Error(`Parallel slots cannot have incompatible \`ensureStatic\`.
  ${h(a)}: 
    ${p(o.config)}
    (from: ${o.filePath})

  ${h(e)}: 
    ${p(r.config)}
    (from: ${r.filePath})

 Possible fixes:
 - Remove one of the \`ensureStatic\` exports
 - Change one of the  \`ensureStatic\` exports to match the other`)
   } else o = r, a = e
  }
  if (!o) return i;
  {
   let e = b(o.config, i.config);
   switch (e) {
    case 2:
     if ("auto" === i.config && "auto" !== o.config) return o;
     return i;
    case 3:
     return o;
    case 1:
    case 4:
     throw Error((1 === e ? "A child segment cannot override a parent segment with a less-constrained `ensureStatic`." : "A child segment cannot override a parent segment with an incompatible `ensureStatic`.") + `
  Parent has: ` + `
    ${p(i.config)}` + `
    (from: ${i.filePath})` + `
  Child has: ` + `
    ${p(o.config)}` + `
    (from: ${o.filePath})` + `
` + `
 Possible fixes:` + "\n - Remove one of the `ensureStatic` exports\n - Change one of the  `ensureStatic` exports to match the other")
   }
  }
 }

 function h(e) {
  return "children" === e ? e : `@${e}`
 }

 function p(e) {
  return `export const ensureStatic = ${JSON.stringify(e)}`
 }
 var g = ((i = g || {})[i.LessConstrained = 1] = "LessConstrained", i[i.Compatible = 2] = "Compatible", i[i.MoreConstrained = 3] = "MoreConstrained", i[i.Incompatible = 4] = "Incompatible", i);
 let m = ["shell", "prefetch", "navigation"];

 function b(e, t) {
  if ("auto" === e || "auto" === t || !1 === e && !1 === t) return 2;
  if (!1 === e || !1 === t) return 4;
  let r = m.indexOf(e),
   n = m.indexOf(t);
  return r < n ? 1 : r === n ? 2 : 3
 }
}, 959738, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n, i, o = {
  RENDER_STAGE_ADVANCE_ORDER: function() {
   return l
  },
  RenderStage: function() {
   return u
  },
  StagedRenderingController: function() {
   return p
  },
  SyncIOMode: function() {
   return h
  },
  getNextStage: function() {
   return d
  },
  isAdvanceableRenderStage: function() {
   return f
  }
 };
 for (var a in o) Object.defineProperty(r, a, {
  enumerable: !0,
  get: o[a]
 });
 let s = e.r(301752),
  c = e.r(445910);
 var u = ((n = {})[n.Before = 1] = "Before", n[n.ShellStatic = 10] = "ShellStatic", n[n.PrefetchStatic_prefetchApi = 11] = "PrefetchStatic_prefetchApi", n[n.PrefetchStatic = 12] = "PrefetchStatic", n[n.NavigationStatic = 13] = "NavigationStatic", n[n.Static = 14] = "Static", n[n.ShellRuntime = 20] = "ShellRuntime", n[n.PrefetchRuntime_prefetchApi = 21] = "PrefetchRuntime_prefetchApi", n[n.PrefetchRuntime = 22] = "PrefetchRuntime", n[n.NavigationRuntime = 23] = "NavigationRuntime", n[n.Dynamic = 30] = "Dynamic", n[n.Abandoned = 40] = "Abandoned", n);
 let l = [10, 11, 12, 13, 14, 20, 21, 22, 23, 30];

 function d(e) {
  return l[l.indexOf(e) + 1]
 }

 function f(e) {
  return 1 < e && e <= 30
 }
 var h = ((i = {})[i.Untracked = 1] = "Untracked", i[i.AllowedInRuntimeOrDynamic = 2] = "AllowedInRuntimeOrDynamic", i[i.AllowedInDynamic = 3] = "AllowedInDynamic", i);
 class p {
  constructor({
   abortSignal: e,
   abandonController: t,
   syncIO: r,
   finalStage: n
  }) {
   this.currentStage = 1, this.syncInterruptReason = null, this.triggers = function() {
    let e = {};
    for (let t of l) e[t] = function() {
     let {
      promise: e,
      resolve: t,
      reject: r
     } = (0, c.createPromiseWithResolvers)();
     return {
      state: "pending",
      triggeredAt: null,
      promise: e,
      _listeners: [],
      _resolvePromise: t,
      _rejectPromise: r
     }
    }();
    return e
   }(), this.abortSignal = e, this.abandonController = t, this.syncIOMode = r, this.finalStage = n, e && e.addEventListener("abort", () => {
    let {
     reason: t
    } = e;
    for (let e of Object.values(this.triggers)) {
     var r, n;
     r = e, n = t, "pending" === r.state && (r.state = "cancelled", r._listeners.length = 0, r.promise.catch(g), r._rejectPromise(n))
    }
   }, {
    once: !0
   }), t && t.signal.addEventListener("abort", () => {
    this.abandonRender()
   }, {
    once: !0
   })
  }
  onStage(e, t) {
   var r, n;
   r = this.triggers[e], n = t, "pending" === r.state ? r._listeners.push(n) : n()
  }
  shouldTrackSyncInterrupt() {
   let {
    syncIOMode: e,
    currentStage: t
   } = this;
   switch (e) {
    case 1:
     return !1;
    case 2:
     return t > 1 && t <= 14;
    case 3:
     return t > 1 && t < 30
   }
  }
  syncInterruptCurrentStageWithReason(e) {
   let {
    currentStage: t
   } = this;
   if (1 !== t && 30 !== t && 40 !== t) {
    if (this.abandonController) return void this.abandonController.abort();
    if (this.abortSignal) {
     this.syncInterruptReason = e, this.currentStage = 40;
     return
    }
    this.syncInterruptReason = e, this.advanceStage(30)
   }
  }
  getSyncInterruptReason() {
   return this.syncInterruptReason
  }
  getStageEndTime(e) {
   return this.triggers[d(e)].triggeredAt ?? 1 / 0
  }
  abandonRender() {
   let {
    currentStage: e
   } = this;
   if (1 === e) throw new s.InvariantError("A render that hasn't started yet cannot be abandoned");
   if (30 === e || 40 === e) return;
   let t = l.indexOf(e) + 1,
    r = l.indexOf(30);
   for (let e = t; e < r; e++) this.resolveStage(l[e]);
   this.currentStage = 40
  }
  advanceStage(e) {
   if (null !== this.finalStage && e > this.finalStage) throw new s.InvariantError(`Attempted to advance to stage ${u[e]} but the render is limited to ${u[this.finalStage]}`);
   let {
    currentStage: t
   } = this;
   if (30 === t || 40 === t || e <= t) return;
   this.currentStage = e;
   let r = 1 === t ? 0 : l.indexOf(t) + 1,
    n = l.indexOf(e);
   for (let e = r; e <= n; e++) this.resolveStage(l[e])
  }
  resolveStage(e) {
   var t = this.triggers[e];
   if ("pending" === t.state) {
    t.state = "triggered", t.triggeredAt = performance.now() + performance.timeOrigin;
    try {
     let {
      _listeners: e
     } = t;
     for (let t = 0; t < e.length; t++) e[t]();
     e.length = 0
    } finally {
     t._resolvePromise()
    }
   }
  }
  getStagePromise(e) {
   return this.triggers[e].promise
  }
  waitForStage(e) {
   return this.getStagePromise(e)
  }
  delayUntilStage(e, t, r) {
   let n = this.getStagePromise(e).then(() => r);
   return this.abortSignal && n.catch(g), n
  }
 }

 function g() {}
}, 807266, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "workUnitAsyncStorageInstance", {
  enumerable: !0,
  get: function() {
   return n
  }
 });
 let n = (0, e.r(393696).getOrCreateGlobalAsyncLocalStorage)("work-unit-async-storage")
}, 886642, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  getCacheSignal: function() {
   return m
  },
  getDraftModeProviderForCacheScope: function() {
   return p
  },
  getHmrRefreshHash: function() {
   return d
  },
  getResumeDataCache: function() {
   return l
  },
  getServerComponentsHmrCache: function() {
   return h
  },
  getStagedRenderingController: function() {
   return g
  },
  getVaryParamsAccumulator: function() {
   return b
  },
  isHmrRefresh: function() {
   return f
  },
  throwForMissingRequestStore: function() {
   return c
  },
  throwInvariantForMissingStore: function() {
   return u
  },
  willConsumerServerCache: function() {
   return s
  },
  workUnitAsyncStorage: function() {
   return o.workUnitAsyncStorageInstance
  }
 };
 for (var i in n) Object.defineProperty(r, i, {
  enumerable: !0,
  get: n[i]
 });
 let o = e.r(807266),
  a = e.r(301752);

 function s(e) {
  if (!e) return !1;
  switch (e.type) {
   case "cache":
   case "private-cache":
   case "unstable-cache":
    return e.consumerWillServerCache;
   case "prerender":
   case "prerender-client":
   case "prerender-legacy":
    return !0;
   case "request":
   case "prerender-runtime":
   case "validation-client":
   case "build-time-generator":
    return !1;
   default:
    return e
  }
 }

 function c(e) {
  throw Error(`\`${e}\` was called outside a request scope. Read more: https://nextjs.org/docs/messages/next-dynamic-api-wrong-context`)
 }

 function u() {
  throw new a.InvariantError("Expected workUnitAsyncStorage to have a store.")
 }

 function l(e) {
  switch (e.type) {
   case "request":
   case "prerender":
   case "prerender-runtime":
   case "prerender-client":
   case "validation-client":
    return e.resumeDataCache;
   case "cache":
   case "private-cache":
   case "unstable-cache":
   case "prerender-legacy":
   case "build-time-generator":
    return null;
   default:
    return e
  }
 }

 function d(e) {}

 function f(e) {
  return !1
 }

 function h(e) {}

 function p(e, t) {
  if (e.isDraftMode) switch (t.type) {
   case "cache":
   case "private-cache":
   case "unstable-cache":
   case "prerender-runtime":
   case "request":
    return t.draftMode
  }
 }

 function g(e) {
  switch (e.type) {
   case "request":
   case "prerender-runtime":
   case "prerender":
    return e.stagedRendering ?? null;
   case "prerender-client":
   case "validation-client":
   case "prerender-legacy":
   case "cache":
   case "private-cache":
   case "unstable-cache":
   case "build-time-generator":
    return null;
   default:
    return e
  }
 }

 function m(e) {
  switch (e.type) {
   case "prerender":
   case "prerender-client":
   case "validation-client":
   case "prerender-runtime":
    return e.cacheSignal;
   case "request":
    if (e.cacheSignal) return e.cacheSignal;
   case "prerender-legacy":
   case "cache":
   case "private-cache":
   case "unstable-cache":
   case "build-time-generator":
    return null;
   default:
    return e
  }
 }

 function b(e) {
  switch (e.type) {
   case "prerender":
   case "prerender-runtime":
   case "request":
    return e.varyParamsAccumulator ?? null;
   default:
    return null
  }
 }
}, 109682, (e, t, r) => {
 "use strict";
 var n = e.i(244284);
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var i = {
  ClientHookDynamicError: function() {
   return g
  },
  RENDER_STAGES_BY_DATA_KIND: function() {
   return z
  },
  applyOwnerStack: function() {
   return B
  },
  createPrerenderDataTracking: function() {
   return E
  },
  finishPrerenderDataTracking: function() {
   return k
  },
  isClientHookDynamicError: function() {
   return m
  },
  isHangingPromiseRejectionError: function() {
   return d
  },
  makeClientHookHangingPromise: function() {
   return U
  },
  makeDevtoolsIOAwarePromise: function() {
   return M
  },
  makeDynamicHangingPromise: function() {
   return w
  },
  makeFallbackParamsHangingPromise: function() {
   return x
  },
  makePrefetchHangingPromise: function() {
   return O
  },
  makePromiseFromTrigger: function() {
   return $
  },
  makeSessionDataHangingPromise: function() {
   return S
  },
  makeURLDataHangingPromise: function() {
   return y
  },
  makeUnknownRuntimeDataHangingPromise: function() {
   return P
  },
  makeUntrackedHangingPromise: function() {
   return v
  },
  trackFallbackParamsAccessed: function() {
   return A
  },
  trackIncompatibleShellContent: function() {
   return j
  },
  trackPromiseUsed: function() {
   return q
  },
  trackURLDataAccessed: function() {
   return _
  }
 };
 for (var o in i) Object.defineProperty(r, o, {
  enumerable: !0,
  get: i[o]
 });
 let a = e.r(301752),
  s = e.r(445910),
  c = e.r(414721),
  u = e.r(959738),
  l = e.r(932830);

 function d(e) {
  return "object" == typeof e && null !== e && "digest" in e && e.digest === f
 }
 e.r(886642), e.r(88863);
 let f = "HANGING_PROMISE_REJECTION";
 class h extends Error {
  constructor(e, t) {
   super(`During prerendering, ${t} rejects when the prerender is complete. Typically these errors are handled by React but if you move ${t} to a different context by using \`setTimeout\`, \`after\`, or similar functions you may observe this error and you should handle it in that context. This occurred at route "${e}".`), this.route = e, this.expression = t, this.digest = f
  }
 }
 let p = "CLIENT_HOOK_DYNAMIC";
 class g extends Error {
  constructor(e, t) {
   super(`Route "${e}": Next.js encountered URL data \`${t}\` in a Client Component outside of \`<Suspense>\`.

This blocks prerendering because the value is only available at runtime.

Ways to fix this:
  - [stream] Wrap the component in \`<Suspense fallback={...}>\` so the hook value streams in after prerendering
  - [block] Set \`export const instant = false\` to allow a blocking route

Learn more: https://nextjs.org/docs/messages/blocking-prerender-client-hook`), this.digest = p
  }
 }

 function m(e) {
  return "object" == typeof e && null !== e && "digest" in e && e.digest === p
 }
 let b = new WeakMap;

 function w(e, t, r) {
  return N(e, new h(t, r))
 }

 function v(e, t, r) {
  return N(e, new h(t, r))
 }

 function S(e, t, r, n) {
  return q(N(e, new h(t, r)), R.bind(null, n, r))
 }

 function y(e, t, r, n) {
  let i = N(e, new h(t, r));
  return null === n ? i : q(i, _.bind(null, n, r))
 }

 function P(e, t, r, n) {
  return S(e, t, r, n)
 }

 function O(e, t, r) {
  return v(e, t, r)
 }

 function x(e, t, r, n) {
  let i = N(e, new h(t, r));
  return null === n ? i : q(i, A.bind(null, n, r))
 }

 function E() {
  return {
   runtimeDataAccessed: (0, s.createPromiseWithResolvers)(),
   shouldAttemptStaticShell: !0,
   shouldAttemptStaticPrefetch: !0
  }
 }

 function k(e) {
  e.runtimeDataAccessed.resolve(!1)
 }

 function R(e, t) {
  C(e, 1, t)
 }

 function _(e, t) {
  C(e, 2, t)
 }

 function A(e, t) {
  C(e, 3, t)
 }

 function C(e, t, r) {
  if ("prerender" === e.type) {
   let {
    prerenderDataTracking: n,
    stagedRendering: i
   } = e;
   if (!n || !i) return;
   let {
    currentStage: o
   } = i;
   if (o === u.RenderStage.Before) return void console.error(new a.InvariantError("Unexpected trackRuntimeDataAccessed in the Before stage."));
   if (o >= u.RenderStage.NavigationStatic) return;
   let s = e.ensureStaticLevel ?? c.EnsureStaticLevel.None;
   switch (t) {
    case 1: {
     let e = null;
     o <= u.RenderStage.ShellStatic && s < c.EnsureStaticLevel.Shell && (n.shouldAttemptStaticShell = !1, e ??= u.RenderStage.ShellStatic, null == I || I(r, "shell")), o <= u.RenderStage.PrefetchStatic && s < c.EnsureStaticLevel.Prefetch && (n.shouldAttemptStaticPrefetch = !1, e ??= u.RenderStage.PrefetchStatic, null == I || I(r, "prefetch")), null !== e && D(n, i, e);
     break
    }
    case 3:
     if (e.isFallbackUpgradeable) {
      s < c.EnsureStaticLevel.Prefetch && (D(n, i, u.RenderStage.PrefetchStatic), null == L || L());
      break
     }
    case 2:
     o <= u.RenderStage.PrefetchStatic && s < c.EnsureStaticLevel.Prefetch && (n.shouldAttemptStaticPrefetch = !1, null == I || I(r, "prefetch"), D(n, i, u.RenderStage.PrefetchStatic))
   }
  }
 }

 function D(e, t, r) {
  let {
   runtimeDataAccessed: n
  } = e;
  t.currentStage >= r ? n.resolve(!0) : t.onStage(r, n.resolve.bind(null, !0))
 }
 let I = n.default.env.NEXT_PRIVATE_DEBUG_RUNTIME_DATA ? (e, t) => {
   let {
    route: r
   } = l.workAsyncStorage.getStore();
   console.log(`Route '${r}': deopting to a runtime ${t} because it used ${e}`)
  } : void 0,
  L = n.default.env.NEXT_PRIVATE_DEBUG_RUNTIME_DATA ? () => {
   let {
    route: e
   } = l.workAsyncStorage.getStore();
   console.log(`Route '${e}': marking upgradeable fallback as runtime prefetchable`)
  } : void 0;

 function j(e, t) {
  let {
   stagedRendering: r
  } = e;
  if (!r) return;
  let {
   currentStage: i
  } = r;
  if (i !== u.RenderStage.Dynamic && i !== u.RenderStage.Abandoned) {
   if (n.default.env.NEXT_PRIVATE_DEBUG_VALIDATION) {
    let e = l.workAsyncStorage.getStore();
    console.log(`Route ${e.route}: Incompatible shell content: ${t}`)
   }
   e.hasIncompatibleShellContent = !0
  }
 }

 function U(e, t) {
  return N(e, t)
 }

 function N(e, t) {
  if (e.aborted) return Promise.reject(t);
  {
   let r = new Promise((r, n) => {
    let i = n.bind(null, t),
     o = b.get(e);
    if (o) o.push(i);
    else {
     let t = [i];
     b.set(e, t), e.addEventListener("abort", () => {
      for (let e = 0; e < t.length; e++) t[e]()
     }, {
      once: !0
     })
    }
   });
   return r.catch(T), r
  }
 }

 function T() {}

 function $(e, t) {
  let r = e.then(() => t);
  return r.catch(T), r
 }

 function M(e, t, r) {
  return t.stagedRendering ? t.stagedRendering.delayUntilStage(r, void 0, e) : new Promise(t => {
   setTimeout(() => {
    t(e)
   }, 0)
  })
 }

 function q(e, t) {
  return H.from(e, t)
 }
 class H extends Promise {
  #e;
  static get[Symbol.species]() {
   return Promise
  }
  static from(e, t) {
   let r = new H(e.then.bind(e));
   return r.#e = t, Promise.prototype.then.call(r, void 0, T), r
  }
  then(e, t) {
   let r = this.#e;
   if (r) try {
    r()
   } catch (e) {
    console.error(e)
   }
   return Promise.prototype.then.call(this, e, t)
  }
  constructor(...e) {
   super(...e), this.#e = null
  }
 }
 let z = {
  sessionData: u.RenderStage.ShellRuntime,
  staticUrlData: {
   prefetchApi: {
    static: u.RenderStage.PrefetchStatic_prefetchApi,
    runtime: u.RenderStage.PrefetchRuntime_prefetchApi
   },
   static: u.RenderStage.PrefetchStatic,
   runtime: u.RenderStage.PrefetchRuntime
  },
  runtimeUrlData: u.RenderStage.PrefetchRuntime
 };

 function B(e) {
  return e
 }
}, 566421, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  getComponentTypeModule: function() {
   return s
  },
  getLayoutOrPageModule: function() {
   return a
  }
 };
 for (var i in n) Object.defineProperty(r, i, {
  enumerable: !0,
  get: n[i]
 });
 let o = e.r(280788);
 async function a(e) {
  let t, r, n, {
    layout: i,
    page: a,
    defaultPage: s
   } = e[2],
   c = void 0 !== i,
   u = void 0 !== a,
   l = void 0 !== s && e[0] === o.DEFAULT_SEGMENT_KEY;
  return c ? (t = await i[0](), r = "layout", n = i[1]) : u ? (t = await a[0](), r = "page", n = a[1]) : l && (t = await s[0](), r = "page", n = s[1]), {
   mod: t,
   modType: r,
   filePath: n
  }
 }
 async function s(e, t) {
  let {
   [t]: r
  } = e[2];
  if (void 0 !== r) return await r[0]()
 }
}, 42741, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "connection", {
  enumerable: !0,
  get: function() {
   return d
  }
 });
 let n = e.r(932830),
  i = e.r(886642),
  o = e.r(906384),
  a = e.r(381813),
  s = e.r(109682),
  c = e.r(768381);
 e.r(959738);
 let u = e.r(301752),
  l = e.r(826709);

 function d() {
  let e = n.workAsyncStorage.getStore(),
   t = i.workUnitAsyncStorage.getStore();
  if (e) {
   if (t && !(0, c.isRequestApiAllowedInCurrentPhase)(t)) throw Error(`Route ${e.route} used \`connection()\` inside \`after()\` while rendering. The \`connection()\` function is used to indicate the subsequent code must only run when there is an actual Request, but \`after()\` executes after the request, so this function is not allowed in this scope. See more info here: https://nextjs.org/docs/app/api-reference/functions/after`);
   if (e.forceStatic) return Promise.resolve(void 0);
   if (e.dynamicShouldError) throw new a.StaticGenBailoutError(`Route ${e.route} with \`dynamic = "error"\` couldn't be rendered statically because it used \`connection()\`. See more info here: https://nextjs.org/docs/app/building-your-application/rendering/static-and-dynamic#dynamic-rendering`);
   if (t) switch (t.type) {
    case "cache": {
     let t = (0, l.createConnectionInPublicUseCacheError)(e.route);
     throw Error.captureStackTrace(t, d), (0, s.applyOwnerStack)(t), e.invalidDynamicUsageError ??= t, t
    }
    case "private-cache": {
     let t = (0, l.createConnectionInPrivateUseCacheError)(e.route);
     throw Error.captureStackTrace(t, d), (0, s.applyOwnerStack)(t), e.invalidDynamicUsageError ??= t, t
    }
    case "unstable-cache":
     throw (0, l.createConnectionInUnstableCacheError)(e.route);
    case "build-time-generator":
     throw Error(`Route ${e.route} used \`connection()\` inside \`${t.functionName}\`. This is not supported because \`${t.functionName}\` runs at build time without an HTTP request. Read more: https://nextjs.org/docs/messages/next-dynamic-api-wrong-context`);
    case "prerender":
    case "prerender-client":
    case "prerender-runtime":
     return (0, s.makeDynamicHangingPromise)(t.renderSignal, e.route, "`connection()`");
    case "validation-client": {
     let e = "`connection`";
     throw new u.InvariantError(`${e} must not be used within a Client Component. Next.js should be preventing ${e} from being included in Client Components statically, but did not in this case.`)
    }
    case "prerender-legacy":
     return (0, o.throwToInterruptStaticGeneration)("connection", e, t);
    case "request":
     if ((0, o.trackDynamicDataInDynamicRender)(t), t.asyncApiPromises) return t.asyncApiPromises.connection;
     return Promise.resolve(void 0)
   }
  }(0, i.throwForMissingRequestStore)("connection")
 }
}, 768381, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  isRequestApiAllowedInCurrentPhase: function() {
   return d
  },
  throwForSearchParamsAccessInUseCache: function() {
   return l
  },
  throwWithStaticGenerationBailoutErrorWithDynamicError: function() {
   return u
  }
 };
 for (var i in n) Object.defineProperty(r, i, {
  enumerable: !0,
  get: n[i]
 });
 let o = e.r(381813),
  a = e.r(869803),
  s = e.r(844891),
  c = e.r(826709);

 function u(e, t) {
  throw new o.StaticGenBailoutError(`Route ${e} with \`dynamic = "error"\` couldn't be rendered statically because it used ${t}. See more info here: https://nextjs.org/docs/app/building-your-application/rendering/static-and-dynamic#dynamic-rendering`)
 }

 function l(e, t) {
  let r = (0, c.createSearchParamsInUseCacheError)(e.route);
  throw Error.captureStackTrace(r, t), e.invalidDynamicUsageError ??= r, r
 }

 function d(e) {
  switch (e.phase) {
   case "action":
   case "render":
    return !0;
   case "after": {
    let e = a.actionAsyncStorage.getStore();
    if (e && (e.isAppRoute || e.isAction)) return !0;
    let t = s.afterTaskAsyncStorage.getStore();
    if (t) return "action" === t.rootTaskSpawnPhase;
    return !1
   }
  }
 }
}, 88863, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  getClientReact: function() {
   return s
  },
  getServerReact: function() {
   return l
  },
  registerClientReact: function() {
   return a
  },
  registerServerReact: function() {
   return u
  }
 };
 for (var i in n) Object.defineProperty(r, i, {
  enumerable: !0,
  get: n[i]
 });
 let o = null;

 function a(e) {
  o = e
 }

 function s() {
  return o
 }
 let c = null;

 function u(e) {
  c = e
 }

 function l() {
  return c
 }
}, 826709, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  createCacheLifeOutsideUseCacheError: function() {
   return R
  },
  createCacheTagOutsideUseCacheError: function() {
   return k
  },
  createConnectionInPrivateUseCacheError: function() {
   return m
  },
  createConnectionInPublicUseCacheError: function() {
   return g
  },
  createConnectionInUnstableCacheError: function() {
   return b
  },
  createCookiesInUnstableCacheError: function() {
   return d
  },
  createCookiesInUseCacheError: function() {
   return l
  },
  createDraftModeMutationInUnstableCacheError: function() {
   return y
  },
  createDraftModeMutationInUseCacheError: function() {
   return S
  },
  createHeadersInUnstableCacheError: function() {
   return h
  },
  createHeadersInUseCacheError: function() {
   return f
  },
  createNestedCacheShortExpireError: function() {
   return A
  },
  createNestedCacheZeroRevalidateError: function() {
   return _
  },
  createRevalidateDuringRenderError: function() {
   return P
  },
  createRevalidateInBuildTimeGeneratorError: function() {
   return x
  },
  createRevalidateInCachedFunctionError: function() {
   return O
  },
  createRouteHandlerRequestInUnstableCacheError: function() {
   return v
  },
  createRouteHandlerRequestInUseCacheError: function() {
   return w
  },
  createSearchParamsInUseCacheError: function() {
   return p
  },
  createUseCachePrivateInsidePublicUseCacheError: function() {
   return C
  },
  createUseCachePrivateInsideUnstableCacheError: function() {
   return D
  },
  createUseCachePrivateOutsideRequestContextError: function() {
   return I
  }
 };
 for (var i in n) Object.defineProperty(r, i, {
  enumerable: !0,
  get: n[i]
 });
 let o = "https://nextjs.org/docs/messages/next-request-in-use-cache",
  a = "https://nextjs.org/docs/app/api-reference/functions/unstable_cache",
  s = "https://nextjs.org/docs/messages/use-cache-private-composition",
  c = "https://nextjs.org/docs/messages/revalidate-in-use-cache",
  u = "https://nextjs.org/docs/messages/nested-use-cache-no-explicit-cachelife";

 function l(e) {
  return Error(`Route "${e}": \`cookies()\` can't be read inside \`"use cache"\`. Read it outside the cached function and pass what you need as an argument.
Learn more: ${o}`)
 }

 function d(e) {
  return Error(`Route "${e}": \`cookies()\` can't be read inside \`unstable_cache()\`. Read it outside the cached function and pass what you need as an argument.
Learn more: ${a}`)
 }

 function f(e) {
  return Error(`Route "${e}": \`headers()\` can't be read inside \`"use cache"\`. Read it outside the cached function and pass what you need as an argument.
Learn more: ${o}`)
 }

 function h(e) {
  return Error(`Route "${e}": \`headers()\` can't be read inside \`unstable_cache()\`. Read it outside the cached function and pass what you need as an argument.
Learn more: ${a}`)
 }

 function p(e) {
  return Error(`Route "${e}": \`searchParams\` can't be read inside \`"use cache"\`. Await it outside the cached function and pass what you need as an argument.
Learn more: ${o}`)
 }

 function g(e) {
  return Error(`Route "${e}": \`connection()\` can't be called inside \`"use cache"\` because cached functions may run during prerendering, without an incoming request. Call it outside the cached function.
Learn more: ${o}`)
 }

 function m(e) {
  return Error(`Route "${e}": \`connection()\` can't be called inside \`"use cache: private"\` because private cached functions may run during prefetching, without a navigation request. Call it outside the cached function.
Learn more: https://nextjs.org/docs/app/api-reference/directives/use-cache-private`)
 }

 function b(e) {
  return Error(`Route "${e}": \`connection()\` can't be called inside \`unstable_cache()\` because cached functions may run during prerendering, without an incoming request. Call it outside the cached function.
Learn more: ${a}`)
 }

 function w(e, t) {
  return Error(`Route "${e}": \`${t}\` can't be read inside \`"use cache"\`. Read it outside the cached function and pass what you need as an argument.
Learn more: ${o}`)
 }

 function v(e, t) {
  return Error(`Route "${e}": \`${t}\` can't be read inside \`unstable_cache()\`. Read it outside the cached function and pass what you need as an argument.
Learn more: ${a}`)
 }

 function S(e, t) {
  return Error(`Route "${e}": \`${t}\` can't be called inside \`"use cache"\`. Draft mode can be read inside a cached function, but enabling or disabling it must happen outside.
Learn more: ${o}`)
 }

 function y(e, t) {
  return Error(`Route "${e}": \`${t}\` can't be called inside \`unstable_cache()\`. Draft mode can be read inside a cached function, but enabling or disabling it must happen outside.
Learn more: ${a}`)
 }

 function P(e, t) {
  return Error(`Route "${e}": \`${t}\` can't be called during render. Call it from a Server Action or Route Handler instead.
Learn more: ${c}`)
 }

 function O(e, t) {
  return Error(`Route "${e}": \`${t}\` can't be called inside a cached function. Call it from a Server Action or Route Handler instead.
Learn more: ${c}`)
 }

 function x(e, t, r) {
  return Error(`Route "${e}": \`${t}\` can't be called inside \`${r}\`. Call it from a Server Action or Route Handler instead.
Learn more: ${c}`)
 }

 function E(e) {
  return void 0 === e ? "" : `Route "${e}": `
 }

 function k(e) {
  return Error(`${E(e)}\`cacheTag()\` can only be called inside a \`"use cache"\` or \`"use cache: private"\` function.
Learn more: https://nextjs.org/docs/messages/cache-tag-outside-use-cache`)
 }

 function R(e) {
  return Error(`${E(e)}\`cacheLife()\` can only be called inside a \`"use cache"\` or \`"use cache: private"\` function.
Learn more: https://nextjs.org/docs/messages/cache-life-outside-use-cache`)
 }

 function _(e, t) {
  return Error(`Route "${e}": A nested \`"use cache"\` with \`revalidate: 0\` is inside an outer \`"use cache"\` that has no \`cacheLife()\`. Add \`cacheLife()\` to the outer one to choose whether to prerender it with a non-zero \`revalidate\` or keep it dynamic with \`revalidate: 0\`.
Learn more: ${u}`, {
   cause: t
  })
 }

 function A(e, t) {
  return Error(`Route "${e}": A nested \`"use cache"\` with a short \`expire\` (under 5 minutes) is inside an outer \`"use cache"\` that has no \`cacheLife()\`. Add \`cacheLife()\` to the outer one to choose whether to prerender it with a longer \`expire\` or keep it dynamic with a short \`expire\`.
Learn more: ${u}`, {
   cause: t
  })
 }

 function C(e) {
  return Error(`Route "${e}": \`"use cache: private"\` can't be nested inside \`"use cache"\` because a shared cached function can't depend on private request data. Nest it only inside another \`"use cache: private"\`.
Learn more: ${s}`)
 }

 function D(e) {
  return Error(`Route "${e}": \`"use cache: private"\` can't be used inside \`unstable_cache()\` because \`unstable_cache()\` uses a shared cache that can't contain private request data. Call the private cached function outside \`unstable_cache()\`.
Learn more: ${s}`)
 }

 function I(e, t) {
  return Error(`Route "${e}": \`"use cache: private"\` needs an active request, so it can't be used during \`${t}\` or other build-time contexts. Move it to a request-time component or function.
Learn more: ${s}`)
 }
}, 449932, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  PageSignatureError: function() {
   return o
  },
  RemovedPageError: function() {
   return a
  },
  RemovedUAError: function() {
   return s
  }
 };
 for (var i in n) Object.defineProperty(r, i, {
  enumerable: !0,
  get: n[i]
 });
 class o extends Error {
  constructor({
   page: e
  }) {
   super(`The middleware "${e}" accepts an async API directly with the form:
  
  export function middleware(request, event) {
    return NextResponse.redirect('/new-location')
  }
  
  Read more: https://nextjs.org/docs/messages/middleware-new-signature
  `)
  }
 }
 class a extends Error {
  constructor() {
   super("The request.page has been deprecated in favour of `URLPattern`.\n  Read more: https://nextjs.org/docs/messages/middleware-request-page\n  ")
  }
 }
 class s extends Error {
  constructor() {
   super("The request.ua has been removed in favour of `userAgent` function.\n  Read more: https://nextjs.org/docs/messages/middleware-parse-user-agent\n  ")
  }
 }
}, 967867, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "NextURL", {
  enumerable: !0,
  get: function() {
   return l
  }
 });
 let n = e.r(849486),
  i = e.r(628371),
  o = e.r(289571),
  a = e.r(761758),
  s = /^(?:127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}|\[::1\]|localhost)$/;

 function c(e, t) {
  let r = new URL(String(e), t && String(t));
  return s.test(r.hostname) && (r.hostname = "localhost"), r
 }
 let u = Symbol("NextURLInternal");
 class l {
  constructor(e, t, r) {
   let n, i;
   "object" == typeof t && "pathname" in t || "string" == typeof t ? (n = t, i = r || {}) : i = r || t || {}, this[u] = {
    url: c(e, n ?? i.base),
    options: i,
    basePath: ""
   }, this.analyze()
  }
  analyze() {
   var e, t, r, i, s;
   let c = (0, a.getNextPathnameInfo)(this[u].url.pathname, {
     nextConfig: this[u].options.nextConfig,
     parseData: !0,
     i18nProvider: this[u].options.i18nProvider
    }),
    l = (0, o.getHostname)(this[u].url, this[u].options.headers);
   this[u].domainLocale = this[u].options.i18nProvider ? this[u].options.i18nProvider.detectDomainLocale(l) : (0, n.detectDomainLocale)(null == (t = this[u].options.nextConfig) || null == (e = t.i18n) ? void 0 : e.domains, l);
   let d = (null == (r = this[u].domainLocale) ? void 0 : r.defaultLocale) || (null == (s = this[u].options.nextConfig) || null == (i = s.i18n) ? void 0 : i.defaultLocale);
   this[u].url.pathname = c.pathname, this[u].defaultLocale = d, this[u].basePath = c.basePath ?? "", this[u].buildId = c.buildId, this[u].locale = c.locale ?? d, this[u].trailingSlash = c.trailingSlash
  }
  formatPathname() {
   return (0, i.formatNextPathnameInfo)({
    basePath: this[u].basePath,
    buildId: this[u].buildId,
    defaultLocale: this[u].options.forceLocale ? void 0 : this[u].defaultLocale,
    locale: this[u].locale,
    pathname: this[u].url.pathname,
    trailingSlash: this[u].trailingSlash
   })
  }
  formatSearch() {
   return this[u].url.search
  }
  get buildId() {
   return this[u].buildId
  }
  set buildId(e) {
   this[u].buildId = e
  }
  get locale() {
   return this[u].locale ?? ""
  }
  set locale(e) {
   var t, r;
   if (!this[u].locale || !(null == (r = this[u].options.nextConfig) || null == (t = r.i18n) ? void 0 : t.locales.includes(e))) throw TypeError(`The NextURL configuration includes no locale "${e}"`);
   this[u].locale = e
  }
  get defaultLocale() {
   return this[u].defaultLocale
  }
  get domainLocale() {
   return this[u].domainLocale
  }
  get searchParams() {
   return this[u].url.searchParams
  }
  get host() {
   return this[u].url.host
  }
  set host(e) {
   this[u].url.host = e
  }
  get hostname() {
   return this[u].url.hostname
  }
  set hostname(e) {
   this[u].url.hostname = e
  }
  get port() {
   return this[u].url.port
  }
  set port(e) {
   this[u].url.port = e
  }
  get protocol() {
   return this[u].url.protocol
  }
  set protocol(e) {
   this[u].url.protocol = e
  }
  get href() {
   let e = this.formatPathname(),
    t = this.formatSearch();
   return `${this.protocol}//${this.host}${e}${t}${this.hash}`
  }
  set href(e) {
   this[u].url = c(e), this.analyze()
  }
  get origin() {
   return this[u].url.origin
  }
  get pathname() {
   return this[u].url.pathname
  }
  set pathname(e) {
   this[u].url.pathname = e
  }
  get hash() {
   return this[u].url.hash
  }
  set hash(e) {
   this[u].url.hash = e
  }
  get search() {
   return this[u].url.search
  }
  set search(e) {
   this[u].url.search = e
  }
  get password() {
   return this[u].url.password
  }
  set password(e) {
   this[u].url.password = e
  }
  get username() {
   return this[u].url.username
  }
  set username(e) {
   this[u].url.username = e
  }
  get basePath() {
   return this[u].basePath
  }
  set basePath(e) {
   this[u].basePath = e.startsWith("/") ? e : `/${e}`
  }
  toString() {
   return this.href
  }
  toJSON() {
   return this.href
  } [Symbol.for("edge-runtime.inspect.custom")]() {
   return {
    href: this.href,
    origin: this.origin,
    protocol: this.protocol,
    username: this.username,
    password: this.password,
    host: this.host,
    hostname: this.hostname,
    port: this.port,
    pathname: this.pathname,
    search: this.search,
    searchParams: this.searchParams,
    hash: this.hash
   }
  }
  clone() {
   return new l(String(this), this[u].options)
  }
 }
}, 198635, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "ReflectAdapter", {
  enumerable: !0,
  get: function() {
   return n
  }
 });
 class n {
  static get(e, t, r) {
   let n = Reflect.get(e, t, r);
   return "function" == typeof n ? n.bind(e) : n
  }
  static set(e, t, r, n) {
   return Reflect.set(e, t, r, n)
  }
  static has(e, t) {
   return Reflect.has(e, t)
  }
  static deleteProperty(e, t) {
   return Reflect.deleteProperty(e, t)
  }
 }
}, 453723, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  RequestCookies: function() {
   return o.RequestCookies
  },
  ResponseCookies: function() {
   return o.ResponseCookies
  },
  stringifyCookie: function() {
   return o.stringifyCookie
  }
 };
 for (var i in n) Object.defineProperty(r, i, {
  enumerable: !0,
  get: n[i]
 });
 let o = e.r(905350)
}, 71808, (e, t, r) => {
 "use strict";

 function n() {
  throw Error('ImageResponse moved from "next/server" to "next/og" since Next.js 14, please import from "next/og" instead')
 }
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "ImageResponse", {
  enumerable: !0,
  get: function() {
   return n
  }
 })
}, 179711, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  INTERNALS: function() {
   return u
  },
  NextRequest: function() {
   return l
  }
 };
 for (var i in n) Object.defineProperty(r, i, {
  enumerable: !0,
  get: n[i]
 });
 let o = e.r(967867),
  a = e.r(59182),
  s = e.r(449932),
  c = e.r(453723),
  u = Symbol("internal request");
 class l extends Request {
  constructor(e, t = {}) {
   let r = "string" != typeof e && "url" in e ? e.url : String(e);
   (0, a.validateURL)(r), t.body && "half" !== t.duplex && (t.duplex = "half"), e instanceof Request ? super(e, t) : super(r, t);
   let n = new o.NextURL(r, {
    headers: (0, a.toNodeOutgoingHttpHeaders)(this.headers),
    nextConfig: t.nextConfig
   });
   this[u] = {
    cookies: new c.RequestCookies(this.headers),
    nextUrl: n,
    url: n.toString()
   }
  } [Symbol.for("edge-runtime.inspect.custom")]() {
   return {
    cookies: this.cookies,
    nextUrl: this.nextUrl,
    url: this.url,
    bodyUsed: this.bodyUsed,
    cache: this.cache,
    credentials: this.credentials,
    destination: this.destination,
    headers: Object.fromEntries(this.headers),
    integrity: this.integrity,
    keepalive: this.keepalive,
    method: this.method,
    mode: this.mode,
    redirect: this.redirect,
    referrer: this.referrer,
    referrerPolicy: this.referrerPolicy,
    signal: this.signal
   }
  }
  get cookies() {
   return this[u].cookies
  }
  get nextUrl() {
   return this[u].nextUrl
  }
  get page() {
   throw new s.RemovedPageError
  }
  get ua() {
   throw new s.RemovedUAError
  }
  get url() {
   return this[u].url
  }
 }
}, 895899, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "NextResponse", {
  enumerable: !0,
  get: function() {
   return d
  }
 });
 let n = e.r(453723),
  i = e.r(967867),
  o = e.r(59182),
  a = e.r(198635),
  s = e.r(453723),
  c = Symbol("internal response"),
  u = new Set([301, 302, 303, 307, 308]);

 function l(e, t) {
  var r;
  if (null == e || null == (r = e.request) ? void 0 : r.headers) {
   if (!(e.request.headers instanceof Headers)) throw Error("request.headers must be an instance of Headers");
   let r = [];
   for (let [n, i] of e.request.headers) t.set("x-middleware-request-" + n, i), r.push(n);
   t.set("x-middleware-override-headers", r.join(","))
  }
 }
 class d extends Response {
  constructor(e, t = {}) {
   super(e, t);
   let r = this.headers,
    u = new Proxy(new s.ResponseCookies(r), {
     get(e, i, o) {
      switch (i) {
       case "delete":
       case "set":
        return (...o) => {
         let a = Reflect.apply(e[i], e, o),
          c = new Headers(r);
         return a instanceof s.ResponseCookies && r.set("x-middleware-set-cookie", a.getAll().map(e => (0, n.stringifyCookie)(e)).join(",")), l(t, c), a
        };
       default:
        return a.ReflectAdapter.get(e, i, o)
      }
     }
    });
   this[c] = {
    cookies: u,
    url: t.url ? new i.NextURL(t.url, {
     headers: (0, o.toNodeOutgoingHttpHeaders)(r),
     nextConfig: t.nextConfig
    }) : void 0
   }
  } [Symbol.for("edge-runtime.inspect.custom")]() {
   return {
    cookies: this.cookies,
    url: this.url,
    body: this.body,
    bodyUsed: this.bodyUsed,
    headers: Object.fromEntries(this.headers),
    ok: this.ok,
    redirected: this.redirected,
    status: this.status,
    statusText: this.statusText,
    type: this.type
   }
  }
  get cookies() {
   return this[c].cookies
  }
  static json(e, t) {
   let r = Response.json(e, t);
   return new d(r.body, r)
  }
  static redirect(e, t) {
   let r = "number" == typeof t ? t : (null == t ? void 0 : t.status) ?? 307;
   if (!u.has(r)) throw RangeError('Failed to execute "redirect" on "response": Invalid status code');
   let n = "object" == typeof t ? t : {},
    i = new Headers(null == n ? void 0 : n.headers);
   return i.set("Location", (0, o.validateURL)(e)), new d(null, {
    ...n,
    headers: i,
    status: r
   })
  }
  static rewrite(e, t) {
   let r = new Headers(null == t ? void 0 : t.headers);
   return r.set("x-middleware-rewrite", (0, o.validateURL)(e)), l(t, r), new d(null, {
    ...t,
    headers: r
   })
  }
  static next(e) {
   let t = new Headers(null == e ? void 0 : e.headers);
   return t.set("x-middleware-next", "1"), l(e, t), new d(null, {
    ...e,
    headers: t
   })
  }
 }
}, 26392, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "URLPattern", {
  enumerable: !0,
  get: function() {
   return n
  }
 });
 let n = "u" < typeof URLPattern ? void 0 : URLPattern
}, 402186, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n, i = {
  isBot: function() {
   return s
  },
  userAgent: function() {
   return u
  },
  userAgentFromString: function() {
   return c
  }
 };
 for (var o in i) Object.defineProperty(r, o, {
  enumerable: !0,
  get: i[o]
 });
 let a = (n = e.r(796754)) && n.__esModule ? n : {
  default: n
 };

 function s(e) {
  return /Googlebot|Mediapartners-Google|AdsBot-Google|googleweblight|Storebot-Google|Google-PageRenderer|Google-InspectionTool|Bingbot|BingPreview|Slurp|DuckDuckBot|baiduspider|yandex|sogou|LinkedInBot|bitlybot|tumblr|vkShare|quora link preview|facebookexternalhit|facebookcatalog|Twitterbot|applebot|redditbot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|ia_archiver|GPTBot/i.test(e)
 }

 function c(e) {
  return {
   ...(0, a.default)(e),
   isBot: void 0 !== e && s(e)
  }
 }

 function u({
  headers: e
 }) {
  return c(e.get("user-agent") || void 0)
 }
}, 59182, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 });
 var n = {
  fromNodeOutgoingHttpHeaders: function() {
   return a
  },
  normalizeNextQueryParam: function() {
   return l
  },
  splitCookiesString: function() {
   return s
  },
  toNodeOutgoingHttpHeaders: function() {
   return c
  },
  validateURL: function() {
   return u
  }
 };
 for (var i in n) Object.defineProperty(r, i, {
  enumerable: !0,
  get: n[i]
 });
 let o = e.r(212253);

 function a(e) {
  let t = new Headers;
  for (let [r, n] of Object.entries(e))
   for (let e of Array.isArray(n) ? n : [n]) void 0 !== e && ("number" == typeof e && (e = e.toString()), t.append(r, e));
  return t
 }

 function s(e) {
  var t, r, n, i, o, a = [],
   s = 0;

  function c() {
   for (; s < e.length && /\s/.test(e.charAt(s));) s += 1;
   return s < e.length
  }
  for (; s < e.length;) {
   for (t = s, o = !1; c();)
    if ("," === (r = e.charAt(s))) {
     for (n = s, s += 1, c(), i = s; s < e.length && "=" !== (r = e.charAt(s)) && ";" !== r && "," !== r;) s += 1;
     s < e.length && "=" === e.charAt(s) ? (o = !0, s = i, a.push(e.substring(t, n)), t = s) : s = n + 1
    } else s += 1;
   (!o || s >= e.length) && a.push(e.substring(t, e.length))
  }
  return a
 }

 function c(e) {
  let t = {},
   r = [];
  if (e)
   for (let [n, i] of e.entries()) "set-cookie" === n.toLowerCase() ? (r.push(...s(i)), t[n] = 1 === r.length ? r[0] : r) : t[n] = i;
  return t
 }

 function u(e) {
  try {
   return String(new URL(String(e)))
  } catch (t) {
   throw Error(`URL is malformed "${String(e)}". Please use only absolute URLs - https://nextjs.org/docs/messages/middleware-relative-urls`, {
    cause: t
   })
  }
 }

 function l(e) {
  for (let t of [o.NEXT_QUERY_PARAM_PREFIX, o.NEXT_INTERCEPTION_MARKER_PREFIX])
   if (e !== t && e.startsWith(t)) return e.substring(t.length);
  return null
 }
}, 289571, (e, t, r) => {
 "use strict";

 function n(e, t) {
  let r;
  if (t?.host && !Array.isArray(t.host)) r = t.host.toString().split(":", 1)[0];
  else {
   if (!e.hostname) return;
   r = e.hostname
  }
  return r.toLowerCase()
 }
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "getHostname", {
  enumerable: !0,
  get: function() {
   return n
  }
 })
}, 849486, (e, t, r) => {
 "use strict";

 function n(e, t, r) {
  if (e) {
   for (let n of (r && (r = r.toLowerCase()), e))
    if (t === n.domain?.split(":", 1)[0].toLowerCase() || r === n.defaultLocale.toLowerCase() || n.locales?.some(e => e.toLowerCase() === r)) return n
  }
 }
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "detectDomainLocale", {
  enumerable: !0,
  get: function() {
   return n
  }
 })
}, 851884, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "normalizeLocalePath", {
  enumerable: !0,
  get: function() {
   return i
  }
 });
 let n = new WeakMap;

 function i(e, t) {
  let r;
  if (!t) return {
   pathname: e
  };
  let i = n.get(t);
  i || (i = t.map(e => e.toLowerCase()), n.set(t, i));
  let o = e.split("/", 2);
  if (!o[1]) return {
   pathname: e
  };
  let a = o[1].toLowerCase(),
   s = i.indexOf(a);
  return s < 0 ? {
   pathname: e
  } : (r = t[s], {
   pathname: e = e.slice(r.length + 1) || "/",
   detectedLocale: r
  })
 }
}, 598842, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "addLocale", {
  enumerable: !0,
  get: function() {
   return o
  }
 });
 let n = e.r(546020),
  i = e.r(950843);

 function o(e, t, r, o) {
  if (!t || t === r) return e;
  let a = e.toLowerCase();
  return !o && ((0, i.pathHasPrefix)(a, "/api") || (0, i.pathHasPrefix)(a, `/${t.toLowerCase()}`)) ? e : (0, n.addPathPrefix)(e, `/${t}`)
 }
}, 380705, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "addPathSuffix", {
  enumerable: !0,
  get: function() {
   return i
  }
 });
 let n = e.r(85474);

 function i(e, t) {
  if (!e.startsWith("/") || !t) return e;
  let {
   pathname: r,
   query: i,
   hash: o
  } = (0, n.parsePath)(e);
  return `${r}${t}${i}${o}`
 }
}, 628371, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "formatNextPathnameInfo", {
  enumerable: !0,
  get: function() {
   return s
  }
 });
 let n = e.r(678715),
  i = e.r(546020),
  o = e.r(380705),
  a = e.r(598842);

 function s(e) {
  let t = (0, a.addLocale)(e.pathname, e.locale, e.buildId ? void 0 : e.defaultLocale, e.ignorePrefix);
  return (e.buildId || !e.trailingSlash) && (t = (0, n.removeTrailingSlash)(t)), e.buildId && (t = (0, o.addPathSuffix)((0, i.addPathPrefix)(t, `/_next/data/${e.buildId}`), "/" === e.pathname ? "index.json" : ".json")), t = (0, i.addPathPrefix)(t, e.basePath), !e.buildId && e.trailingSlash ? t.endsWith("/") ? t : (0, o.addPathSuffix)(t, "/") : (0, n.removeTrailingSlash)(t)
 }
}, 761758, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "getNextPathnameInfo", {
  enumerable: !0,
  get: function() {
   return a
  }
 });
 let n = e.r(851884),
  i = e.r(314579),
  o = e.r(950843);

 function a(e, t) {
  let {
   basePath: r,
   i18n: a,
   trailingSlash: s
  } = t.nextConfig ?? {}, c = {
   pathname: e,
   trailingSlash: "/" !== e ? e.endsWith("/") : s
  };
  r && (0, o.pathHasPrefix)(c.pathname, r) && (c.pathname = (0, i.removePathPrefix)(c.pathname, r), c.basePath = r);
  let u = c.pathname;
  if (c.pathname.startsWith("/_next/data/") && c.pathname.endsWith(".json")) {
   let e = c.pathname.replace(/^\/_next\/data\//, "").replace(/\.json$/, "").split("/");
   c.buildId = e[0], u = "index" !== e[1] ? `/${e.slice(1).join("/")}` : "/", !0 === t.parseData && (c.pathname = u)
  }
  if (a) {
   let e = t.i18nProvider ? t.i18nProvider.analyze(c.pathname) : (0, n.normalizeLocalePath)(c.pathname, a.locales);
   c.locale = e.detectedLocale, c.pathname = e.pathname ?? c.pathname, !e.detectedLocale && c.buildId && (e = t.i18nProvider ? t.i18nProvider.analyze(u) : (0, n.normalizeLocalePath)(u, a.locales)).detectedLocale && (c.locale = e.detectedLocale)
  }
  return c
 }
}, 168828, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "parseLoaderTree", {
  enumerable: !0,
  get: function() {
   return i
  }
 });
 let n = e.r(280788);

 function i(e) {
  let [t, r, i, o] = e, {
   layout: a,
   template: s
  } = i, {
   page: c
  } = i;
  c = t === n.DEFAULT_SEGMENT_KEY ? i.defaultPage : c;
  let u = a?.[1] || s?.[1] || c?.[1];
  return {
   page: c,
   segment: t,
   modules: i,
   conventionPath: u,
   parallelRoutes: r,
   staticSiblings: o
  }
 }
}, 314579, (e, t, r) => {
 "use strict";
 Object.defineProperty(r, "__esModule", {
  value: !0
 }), Object.defineProperty(r, "removePathPrefix", {
  enumerable: !0,
  get: function() {
   return i
  }
 });
 let n = e.r(950843);

 function i(e, t) {
  if (!(0, n.pathHasPrefix)(e, t)) return e;
  let r = e.slice(t.length);
  return r.startsWith("/") ? r : `/${r}`
 }
}, 409053, (e, t, r) => {
 let n = {
  NextRequest: e.r(179711).NextRequest,
  NextResponse: e.r(895899).NextResponse,
  ImageResponse: e.r(71808).ImageResponse,
  userAgentFromString: e.r(402186).userAgentFromString,
  userAgent: e.r(402186).userAgent,
  URLPattern: e.r(26392).URLPattern,
  after: e.r(308849).after,
  connection: e.r(42741).connection
 };
 t.exports = n, r.NextRequest = n.NextRequest, r.NextResponse = n.NextResponse, r.ImageResponse = n.ImageResponse, r.userAgentFromString = n.userAgentFromString, r.userAgent = n.userAgent, r.URLPattern = n.URLPattern, r.after = n.after, r.connection = n.connection
}, 442914, 626038, e => {
 "use strict";
 var t = e.i(244284);

 function r(e) {
  return e ? e.enabled : "true" === t.default.env.NEXT_PUBLIC_ONESIGNAL_ENABLED
 }
 e.s(["Z", 0, function(e) {
  return e ? e.appId : t.default.env.NEXT_PUBLIC_ONESIGNAL_APP_ID
 }, "g", 0, r, "G", 0, function() {
  return t.default.env.NEXT_PUBLIC_PUSH_NOTIFICATION_OS_NAME ?? "web"
 }, "q", 0, function(e) {
  return e ? e.safariWebId : t.default.env.NEXT_PUBLIC_ONESIGNAL_SAFARI_WEB_ID || void 0
 }, "Q", 0, function() {
  return "true" === t.default.env.NEXT_PUBLIC_PUSH_NOTIFICATIONS_TROUBLESHOOTING_ENABLED
 }], 442914), e.s(["isOneSignalEnabled", 0, function(e) {
  return r(e)
 }], 626038)
}, 829458, e => {
 "use strict";
 var t = e.i(146524),
  r = e.i(727868);
 e.i(713098);
 var n = e.i(336320),
  i = e.i(35021);
 async function o(e, t, o, a) {
  e && r.f.Debug.setLogLevel(e), n.f.send("call initializeOneSignal()");
  let {
   error: s
  } = await (0, i.initializeOneSignal)(a);
  if (s) {
   n.f.error("Failed to initialize OneSignal", s), t(s, r.f);
   return
  }
  n.f.send("run the onInitialized prop"), o?.(r.f)
 }
 e.s(["OneSignalPushNotifications", 0, function(e) {
  let r = (0, t.useRef)(!1);
  return (0, t.useEffect)(() => {
   r.current || (r.current = !0, o(e.logLevel, e.onError, e.onInitialized, e.oneSignalConfig))
  }, []), null
 }])
}, 395378, 727868, e => {
 "use strict";
 let t = "onesignal-sdk",
  r = !1,
  n = !1;
 async function i() {
  let e;
  return await window.OneSignalDeferred?.push(t => {
   e = t.User.getTags()
  }), e
 }
 async function o() {
  let e;
  return await window.OneSignalDeferred?.push(t => {
   e = t.User.getLanguage()
  }), e
 }
 "u" > typeof window && (window.OneSignalDeferred = window.OneSignalDeferred || []);
 let a = {
  login: function(e, t) {
   return new Promise((r, i) => {
    n ? i(Error("OneSignal script failed to load.")) : window.OneSignalDeferred?.push(n => {
     n.login(e, t).then(() => r()).catch(e => i(e))
    })
   })
  },
  logout: function() {
   return new Promise((e, t) => {
    n ? t(Error("OneSignal script failed to load.")) : window.OneSignalDeferred?.push(r => {
     r.logout().then(() => e()).catch(e => t(e))
    })
   })
  },
  init: e => r ? Promise.reject("OneSignal is already initialized.") : e && e.appId ? document ? (e.welcomeNotification?.disabled !== void 0 && (e.welcomeNotification.disable = e.welcomeNotification.disabled), ! function(e) {
   if (document.getElementById(t)) return;
   let r = document.createElement("script");
   r.id = t, r.defer = !0, r.src = e || "https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js", r.onerror = () => {
    n = !0
   }, document.head.appendChild(r)
  }(e.scriptSrc), new Promise((t, n) => {
   window.OneSignalDeferred?.push(i => {
    i.init(e).then(() => {
     r = !0, t()
    }).catch(n)
   })
  })) : Promise.reject("Document is not defined.") : Promise.reject("You need to provide your OneSignal appId."),
  setConsentGiven: function(e) {
   return new Promise((t, r) => {
    n ? r(Error("OneSignal script failed to load.")) : window.OneSignalDeferred?.push(n => {
     n.setConsentGiven(e).then(() => t()).catch(e => r(e))
    })
   })
  },
  setConsentRequired: function(e) {
   return new Promise((t, r) => {
    n ? r(Error("OneSignal script failed to load.")) : window.OneSignalDeferred?.push(n => {
     n.setConsentRequired(e).then(() => t()).catch(e => r(e))
    })
   })
  },
  Slidedown: {
   promptPush: function(e) {
    return new Promise((t, r) => {
     n ? r(Error("OneSignal script failed to load.")) : window.OneSignalDeferred?.push(n => {
      n.Slidedown.promptPush(e).then(() => t()).catch(e => r(e))
     })
    })
   },
   promptPushCategories: function(e) {
    return new Promise((t, r) => {
     n ? r(Error("OneSignal script failed to load.")) : window.OneSignalDeferred?.push(n => {
      n.Slidedown.promptPushCategories(e).then(() => t()).catch(e => r(e))
     })
    })
   },
   promptSms: function(e) {
    return new Promise((t, r) => {
     n ? r(Error("OneSignal script failed to load.")) : window.OneSignalDeferred?.push(n => {
      n.Slidedown.promptSms(e).then(() => t()).catch(e => r(e))
     })
    })
   },
   promptEmail: function(e) {
    return new Promise((t, r) => {
     n ? r(Error("OneSignal script failed to load.")) : window.OneSignalDeferred?.push(n => {
      n.Slidedown.promptEmail(e).then(() => t()).catch(e => r(e))
     })
    })
   },
   promptSmsAndEmail: function(e) {
    return new Promise((t, r) => {
     n ? r(Error("OneSignal script failed to load.")) : window.OneSignalDeferred?.push(n => {
      n.Slidedown.promptSmsAndEmail(e).then(() => t()).catch(e => r(e))
     })
    })
   },
   addEventListener: function(e, t) {
    window.OneSignalDeferred?.push(r => {
     r.Slidedown.addEventListener(e, t)
    })
   },
   removeEventListener: function(e, t) {
    window.OneSignalDeferred?.push(r => {
     r.Slidedown.removeEventListener(e, t)
    })
   }
  },
  Notifications: {
   get permissionNative() {
    return window.OneSignal?.Notifications?.permissionNative ?? "default"
   },
   get permission() {
    return window.OneSignal?.Notifications?.permission ?? !1
   },
   setDefaultUrl: function(e) {
    return new Promise((t, r) => {
     n ? r(Error("OneSignal script failed to load.")) : window.OneSignalDeferred?.push(n => {
      n.Notifications.setDefaultUrl(e).then(() => t()).catch(e => r(e))
     })
    })
   },
   setDefaultTitle: function(e) {
    return new Promise((t, r) => {
     n ? r(Error("OneSignal script failed to load.")) : window.OneSignalDeferred?.push(n => {
      n.Notifications.setDefaultTitle(e).then(() => t()).catch(e => r(e))
     })
    })
   },
   isPushSupported: () => "u" > typeof PushSubscriptionOptions && PushSubscriptionOptions.prototype.hasOwnProperty("applicationServerKey") || window.safari && void 0 !== window.safari.pushNotification || window.top !== window && "Apple Computer, Inc." === navigator.vendor && "MacIntel" === navigator.platform,
   requestPermission: function() {
    return new Promise((e, t) => {
     n ? t(Error("OneSignal script failed to load.")) : window.OneSignalDeferred?.push(r => {
      r.Notifications.requestPermission().then(t => e(t)).catch(e => t(e))
     })
    })
   },
   addEventListener: function(e, t) {
    window.OneSignalDeferred?.push(r => {
     r.Notifications.addEventListener(e, t)
    })
   },
   removeEventListener: function(e, t) {
    window.OneSignalDeferred?.push(r => {
     r.Notifications.removeEventListener(e, t)
    })
   }
  },
  Session: {
   sendOutcome: function(e, t) {
    return new Promise((r, i) => {
     n ? i(Error("OneSignal script failed to load.")) : window.OneSignalDeferred?.push(n => {
      n.Session.sendOutcome(e, t).then(() => r()).catch(e => i(e))
     })
    })
   },
   sendUniqueOutcome: function(e) {
    return new Promise((t, r) => {
     n ? r(Error("OneSignal script failed to load.")) : window.OneSignalDeferred?.push(n => {
      n.Session.sendUniqueOutcome(e).then(() => t()).catch(e => r(e))
     })
    })
   }
  },
  User: {
   get onesignalId() {
    return window.OneSignal?.User?.onesignalId
   },
   get externalId() {
    return window.OneSignal?.User?.externalId
   },
   addAlias: function(e, t) {
    window.OneSignalDeferred?.push(r => {
     r.User.addAlias(e, t)
    })
   },
   addAliases: function(e) {
    window.OneSignalDeferred?.push(t => {
     t.User.addAliases(e)
    })
   },
   removeAlias: function(e) {
    window.OneSignalDeferred?.push(t => {
     t.User.removeAlias(e)
    })
   },
   removeAliases: function(e) {
    window.OneSignalDeferred?.push(t => {
     t.User.removeAliases(e)
    })
   },
   addEmail: function(e) {
    window.OneSignalDeferred?.push(t => {
     t.User.addEmail(e)
    })
   },
   removeEmail: function(e) {
    window.OneSignalDeferred?.push(t => {
     t.User.removeEmail(e)
    })
   },
   addSms: function(e) {
    window.OneSignalDeferred?.push(t => {
     t.User.addSms(e)
    })
   },
   removeSms: function(e) {
    window.OneSignalDeferred?.push(t => {
     t.User.removeSms(e)
    })
   },
   addTag: function(e, t) {
    window.OneSignalDeferred?.push(r => {
     r.User.addTag(e, t)
    })
   },
   addTags: function(e) {
    window.OneSignalDeferred?.push(t => {
     t.User.addTags(e)
    })
   },
   removeTag: function(e) {
    window.OneSignalDeferred?.push(t => {
     t.User.removeTag(e)
    })
   },
   removeTags: function(e) {
    window.OneSignalDeferred?.push(t => {
     t.User.removeTags(e)
    })
   },
   getTags: i,
   addEventListener: function(e, t) {
    window.OneSignalDeferred?.push(r => {
     r.User.addEventListener(e, t)
    })
   },
   removeEventListener: function(e, t) {
    window.OneSignalDeferred?.push(r => {
     r.User.removeEventListener(e, t)
    })
   },
   setLanguage: function(e) {
    window.OneSignalDeferred?.push(t => {
     t.User.setLanguage(e)
    })
   },
   getLanguage: o,
   trackEvent: function(e, t) {
    window.OneSignalDeferred?.push(r => {
     r.User.trackEvent(e, t)
    })
   },
   PushSubscription: {
    get id() {
     return window.OneSignal?.User?.PushSubscription?.id
    },
    get token() {
     return window.OneSignal?.User?.PushSubscription?.token
    },
    get optedIn() {
     return window.OneSignal?.User?.PushSubscription?.optedIn
    },
    optIn: function() {
     return new Promise((e, t) => {
      n ? t(Error("OneSignal script failed to load.")) : window.OneSignalDeferred?.push(r => {
       r.User.PushSubscription.optIn().then(() => e()).catch(e => t(e))
      })
     })
    },
    optOut: function() {
     return new Promise((e, t) => {
      n ? t(Error("OneSignal script failed to load.")) : window.OneSignalDeferred?.push(r => {
       r.User.PushSubscription.optOut().then(() => e()).catch(e => t(e))
      })
     })
    },
    addEventListener: function(e, t) {
     window.OneSignalDeferred?.push(r => {
      r.User.PushSubscription.addEventListener(e, t)
     })
    },
    removeEventListener: function(e, t) {
     window.OneSignalDeferred?.push(r => {
      r.User.PushSubscription.removeEventListener(e, t)
     })
    }
   }
  },
  Debug: {
   setLogLevel: function(e) {
    window.OneSignalDeferred?.push(t => {
     t.Debug.setLogLevel(e)
    })
   }
  }
 };
 e.s(["f", 0, a], 727868), e.s(["getOneSignalSingleton", 0, function() {
  return a
 }], 395378)
}, 35021, 710963, e => {
 "use strict";
 var t = e.i(442914);
 e.i(713098);
 var r = e.i(336320),
  n = e.i(377610),
  i = e.i(395378),
  o = e.i(626038);
 let a = "/_push-notifications/";
 e.i(409053), e.s([], 710963);
 let s = "not-init";
 async function c(e) {
  if (!(0, o.isOneSignalEnabled)(e)) return r.f.error("OneSignal is disabled for this environment"), {
   isInitialized: !1,
   error: new u
  };
  let c = (0, t.Z)(e);
  if (!c) return r.f.error("The OneSignal app ID is not set for this environment"), {
   isInitialized: !1,
   error: new l
  };
  let p = (0, t.q)(e);
  if ("not-init" !== s) return {
   isInitialized: "init" === s,
   error: new f(s)
  };
  try {
   return s = "initing", await
   function({
    appId: e,
    safariWebId: t,
    config: n
   }) {
    if (!(0, o.isOneSignalEnabled)(n)) return Promise.resolve();
    let s = async n => {
     if (!n) return Promise.reject(Error("OneSignal Singleton is not available"));
     let i = {
      appId: e,
      allowLocalhostAsSecureOrigin: !0,
      serviceWorkerParam: {
       scope: a
      },
      path: a,
      serviceWorkerPath: "OneSignalSDKUpdaterServiceWorker-v16.js",
      autoResubscribe: !0,
      ...void 0 !== t ? {
       safari_web_id: t
      } : {}
     };
     return r.f.send("OneSignal.init", i), n.init(i)
    }, c = (0, i.getOneSignalSingleton)();
    return c ? s(c) : new Promise((e, t) => {
     let r, n = (r = new AbortController, {
      abort: () => r.abort(),
      timeoutErrorPromise: new Promise((e, t) => {
       let n = setTimeout(() => {
        t(new h)
       }, 18e4);
       r.signal.addEventListener("abort", () => {
        clearTimeout(n), e()
       })
      })
     });
     window.OneSignalDeferred = window.OneSignalDeferred || [], window.OneSignalDeferred.push(r => {
      Promise.race([s(r), n.timeoutErrorPromise]).then(e).catch(t).finally(() => n.abort())
     })
    })
   }({
    appId: c,
    safariWebId: p,
    config: e
   }), s = "init",
    function(e) {
     if (!(0, t.Q)()) return;
     let o = (0, i.getOneSignalSingleton)();
     r.f.state("OneSignal App ID", (0, t.Z)(e)), r.f.state("OneSignal Notification Permission", (0, n.f)(e)), r.f.state("OneSignal's user ID", o?.User.onesignalId ?? "not set")
    }(e), {
     isInitialized: !0,
     error: void 0
    }
  } catch (e) {
   return s = "not-init", r.f.error("Failed to initialize OneSignal", e), {
    isInitialized: !1,
    error: new d(e instanceof Error ? e : Error(String(e)))
   }
  }
 }
 class u extends Error {
  name = "OneSignalIsDisabledError";
  message = "OneSignal is disabled for this environment"
 }
 class l extends Error {
  name = "MissingAppIdForOneSignalError";
  message = "The OneSignal app ID is not set for this environment"
 }
 class d extends Error {
  name = "OneSignalInitializationError";
  constructor(e) {
   super(`Failed to initialize OneSignal because of an error: ${e.message}`, {
    cause: e
   }), e.stack && (this.stack = e.stack)
  }
 }
 class f extends Error {
  name = "OneSignalAlreadyInitializedError";
  constructor(e) {
   super(`OneSignal is ${"init"===e?"already initialized":"currently initializing"}. It should be initialized only once.`)
  }
 }
 class h extends Error {
  name = "OneSignalInitTimeoutError";
  message = "The OneSignal SDK did not initialize within 180000ms"
 }
 e.s(["OneSignalIsDisabledError", 0, u, "initializeOneSignal", 0, c], 35021)
}, 53731, e => {
 "use strict";
 var t = e.i(146524);
 e.i(713098);
 var r = e.i(336320),
  n = e.i(377610),
  i = e.i(395378),
  o = e.i(626038);
 async function a() {
  let e = await Notification.requestPermission();
  r.f.receive("Request native permission", e);
  let t = (0, i.getOneSignalSingleton)(),
   n = await t.Notifications.requestPermission();
  return r.f.receive("Request OneSignal permission", n), n
 }
 e.s(["useManagePushNotificationsPermission", 0, function(e) {
  var s, c;
  let u, l, d = (0, o.isOneSignalEnabled)(e),
   [f, h] = (0, t.useState)(() => (0, n.f)(e));
  return (s = d, c = h, u = (0, i.getOneSignalSingleton)(), (l = (0, t.useRef)(c)).current = c, (0, t.useEffect)(() => {
   if (!s) return;
   let e = e => {
    l.current(e ? "granted" : "denied")
   };
   return r.f.send("oneSignal.Notifications.addEventListener('permissionChange')"), u.Notifications.addEventListener("permissionChange", e), () => {
    r.f.send("oneSignal.Notifications.removeEventListener('permissionChange')"), u.Notifications.removeEventListener("permissionChange", e)
   }
  }, [u, s]), d && "denied" !== f) ? "granted" === f ? {
   canPushNotifications: !0,
   canAskUserForPermission: !1,
   requestPermission: () => Promise.resolve(!0)
  } : {
   canPushNotifications: !1,
   canAskUserForPermission: !0,
   requestPermission: a
  } : {
   canPushNotifications: !1,
   canAskUserForPermission: !1,
   requestPermission: () => Promise.resolve(!1)
  }
 }])
}, 713098, 336320, 377610, e => {
 "use strict";
 var t = e.i(442914);
 let r = function() {
   if (!(0, t.Q)()) {
    let e = () => {};
    return {
     state: e,
     error: e,
     send: e,
     receive: e
    }
   }
   return {
    state: a,
    error: s,
    send: c,
    receive: u
   }
  }(),
  n = "%cpush-notifications:",
  i = "color: white; background-color: magenta; padding: 2px 4px;",
  o = "text-decoration: underline; padding: 2px 4px;";

 function a(e, t) {
  console.log(`${n} %cstate %c${e}`, i, "color: white; background-color: green; font-weight: bold; padding: 2px 4px;", o, t)
 }

 function s(e, t) {
  console.error(`${n} %cerror %c${e}`, i, "color: white; background-color: red; font-weight: bold; padding: 2px 4px;", o, t)
 }

 function c(e, ...t) {
  console.log(`${n} %csend %c${e}`, i, "color: white; background-color: blue; font-weight: bold; padding: 2px 4px;", o, ...t)
 }

 function u(e, ...t) {
  console.log(`${n} %creceive %c${e}`, i, "color: white; background-color: cyan; font-weight: bold; padding: 2px 4px;", o, ...t)
 }
 r.state("OneSignal App ID", (0, t.Z)()), r.state("OneSignal Enabled", (0, t.g)()), r.state("Push Notification OS Name", (0, t.G)()), e.s(["f", 0, r], 336320), e.s([], 713098);
 var l = e.i(395378),
  d = e.i(626038);
 e.s(["f", 0, function(e) {
  let t = (0, l.getOneSignalSingleton)();
  return (0, d.isOneSignalEnabled)(e) ? (r.state("Browser push notifications permission", t.Notifications.permissionNative), r.state("OneSignal push notifications permission", t.Notifications.permission), "granted" !== t.Notifications.permissionNative || t.Notifications.permission) ? t.Notifications.permissionNative : "default" : "denied"
 }], 377610)
}]);

//# sourceMappingURL=1p9_we5c8mebd.js.map