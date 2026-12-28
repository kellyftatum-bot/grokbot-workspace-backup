(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 838727, 874563, 918500, 508987, 612439, e => {
 "use strict";
 var t = e.i(222496);
 e.s(["f", 0, function(e, r) {
  let a = (0, t.f)(e.start),
   n = (0, t.f)(e.end),
   i = +a > +n,
   s = i ? +a : +n,
   o = i ? n : a;
  o.setHours(0, 0, 0, 0);
  let l = r?.step ?? 1;
  if (!l) return [];
  l < 0 && (l = -l, i = !i);
  let d = [];
  for (; + o <= s;) d.push((0, t.f)(o)), o.setDate(o.getDate() + l), o.setHours(0, 0, 0, 0);
  return i ? d.reverse() : d
 }], 838727), e.s(["f", 0, function(e) {
  return (0, t.f)(e).getDate()
 }], 874563), e.s(["f", 0, function(e, r) {
  let a = (0, t.f)(e),
   n = (0, t.f)(r);
  return a.getFullYear() === n.getFullYear() && a.getMonth() === n.getMonth()
 }], 918500), e.s(["f", 0, function(e) {
  let r = (0, t.f)(e);
  return r.setDate(1), r.setHours(0, 0, 0, 0), r
 }], 508987);
 var r = e.i(271958);
 e.s(["f", 0, function(e, t) {
  return (0, r.f)(e, -t)
 }], 612439)
}, 839504, e => {
 "use strict";
 var t = e.i(612855),
  r = e.i(131756),
  a = e.i(468019),
  n = e.i(222496),
  i = e.i(863860),
  s = e.i(236001);
 class o {
  subPriority = 0;
  validate(e, t) {
   return !0
  }
 }
 class l extends o {
  constructor(e, t, r, a, n) {
   super(), this.value = e, this.validateValue = t, this.setValue = r, this.priority = a, n && (this.subPriority = n)
  }
  validate(e, t) {
   return this.validateValue(e, this.value, t)
  }
  set(e, t, r) {
   return this.setValue(e, t, this.value, r)
  }
 }
 class d extends o {
  priority = 10;
  subPriority = -1;
  set(e, r) {
   var a;
   let n;
   return r.timestampIsSet ? e : (0, t.f)(e, ((n = (a = Date) instanceof Date ? (0, t.f)(a, 0) : new a(0)).setFullYear(e.getFullYear(), e.getMonth(), e.getDate()), n.setHours(e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()), n))
  }
 }
 class u {
  run(e, t, r, a) {
   let n = this.parse(e, t, r, a);
   return n ? {
    setter: new l(n.value, this.validate, this.set, this.priority, this.subPriority),
    rest: n.rest
   } : null
  }
  validate(e, t, r) {
   return !0
  }
 }
 var c = e.i(731145);
 let f = /^(1[0-2]|0?\d)/,
  h = /^(3[0-1]|[0-2]?\d)/,
  m = /^(36[0-6]|3[0-5]\d|[0-2]?\d?\d)/,
  w = /^(5[0-3]|[0-4]?\d)/,
  x = /^(2[0-3]|[0-1]?\d)/,
  p = /^(2[0-4]|[0-1]?\d)/,
  y = /^(1[0-1]|0?\d)/,
  g = /^(1[0-2]|0?\d)/,
  b = /^[0-5]?\d/,
  v = /^[0-5]?\d/,
  k = /^\d/,
  T = /^\d{1,2}/,
  j = /^\d{1,3}/,
  M = /^\d{1,4}/,
  E = /^-?\d+/,
  N = /^-?\d/,
  D = /^-?\d{1,2}/,
  P = /^-?\d{1,3}/,
  R = /^-?\d{1,4}/,
  C = /^([+-])(\d{2})(\d{2})?|Z/,
  H = /^([+-])(\d{2})(\d{2})|Z/,
  q = /^([+-])(\d{2})(\d{2})((\d{2}))?|Z/,
  L = /^([+-])(\d{2}):(\d{2})|Z/,
  S = /^([+-])(\d{2}):(\d{2})(:(\d{2}))?|Z/;

 function Y(e, t) {
  return e ? {
   value: t(e.value),
   rest: e.rest
  } : e
 }

 function O(e, t) {
  let r = t.match(e);
  return r ? {
   value: parseInt(r[0], 10),
   rest: t.slice(r[0].length)
  } : null
 }

 function Q(e, t) {
  let r = t.match(e);
  if (!r) return null;
  if ("Z" === r[0]) return {
   value: 0,
   rest: t.slice(1)
  };
  let a = "+" === r[1] ? 1 : -1,
   n = r[2] ? parseInt(r[2], 10) : 0,
   i = r[3] ? parseInt(r[3], 10) : 0,
   s = r[5] ? parseInt(r[5], 10) : 0;
  return {
   value: a * (n * c.r + i * c.z + s * c.T),
   rest: t.slice(r[0].length)
  }
 }

 function I(e, t) {
  switch (e) {
   case 1:
    return O(k, t);
   case 2:
    return O(T, t);
   case 3:
    return O(j, t);
   case 4:
    return O(M, t);
   default:
    return O(RegExp("^\\d{1," + e + "}"), t)
  }
 }

 function F(e, t) {
  switch (e) {
   case 1:
    return O(N, t);
   case 2:
    return O(D, t);
   case 3:
    return O(P, t);
   case 4:
    return O(R, t);
   default:
    return O(RegExp("^-?\\d{1," + e + "}"), t)
  }
 }

 function B(e) {
  switch (e) {
   case "morning":
    return 4;
   case "evening":
    return 17;
   case "pm":
   case "noon":
   case "afternoon":
    return 12;
   default:
    return 0
  }
 }

 function X(e, t) {
  let r, a = t > 0,
   n = a ? t : 1 - t;
  if (n <= 50) r = e || 100;
  else {
   let t = n + 50;
   r = e + 100 * Math.trunc(t / 100) - 100 * (e >= t % 100)
  }
  return a ? r : 1 - r
 }

 function $(e) {
  return e % 400 == 0 || e % 4 == 0 && e % 100 != 0
 }
 var K = e.i(231983),
  G = e.i(476364),
  A = e.i(864628),
  W = e.i(226020),
  V = e.i(719235);
 let z = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
  Z = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
 var U = e.i(520291),
  _ = e.i(15272);

 function J(e, t, r) {
  let a = (0, _.f)(),
   i = r?.weekStartsOn ?? r?.locale?.options?.weekStartsOn ?? a.weekStartsOn ?? a.locale?.options?.weekStartsOn ?? 0,
   s = (0, n.f)(e),
   o = s.getDay(),
   l = 7 - i,
   d = t < 0 || t > 6 ? t - (o + l) % 7 : ((t % 7 + 7) % 7 + l) % 7 - (o + l) % 7;
  return (0, U.f)(s, d)
 }
 var ee = e.i(89957);
 let et = {
   G: new class extends u {
    priority = 140;
    parse(e, t, r) {
     switch (t) {
      case "G":
      case "GG":
      case "GGG":
       return r.era(e, {
        width: "abbreviated"
       }) || r.era(e, {
        width: "narrow"
       });
      case "GGGGG":
       return r.era(e, {
        width: "narrow"
       });
      default:
       return r.era(e, {
        width: "wide"
       }) || r.era(e, {
        width: "abbreviated"
       }) || r.era(e, {
        width: "narrow"
       })
     }
    }
    set(e, t, r) {
     return t.era = r, e.setFullYear(r, 0, 1), e.setHours(0, 0, 0, 0), e
    }
    incompatibleTokens = ["R", "u", "t", "T"]
   },
   y: new class extends u {
    priority = 130;
    incompatibleTokens = ["Y", "R", "u", "w", "I", "i", "e", "c", "t", "T"];
    parse(e, t, r) {
     let a = e => ({
      year: e,
      isTwoDigitYear: "yy" === t
     });
     switch (t) {
      case "y":
       return Y(I(4, e), a);
      case "yo":
       return Y(r.ordinalNumber(e, {
        unit: "year"
       }), a);
      default:
       return Y(I(t.length, e), a)
     }
    }
    validate(e, t) {
     return t.isTwoDigitYear || t.year > 0
    }
    set(e, t, r) {
     let a = e.getFullYear();
     if (r.isTwoDigitYear) {
      let t = X(r.year, a);
      return e.setFullYear(t, 0, 1), e.setHours(0, 0, 0, 0), e
     }
     let n = "era" in t && 1 !== t.era ? 1 - r.year : r.year;
     return e.setFullYear(n, 0, 1), e.setHours(0, 0, 0, 0), e
    }
   },
   Y: new class extends u {
    priority = 130;
    parse(e, t, r) {
     let a = e => ({
      year: e,
      isTwoDigitYear: "YY" === t
     });
     switch (t) {
      case "Y":
       return Y(I(4, e), a);
      case "Yo":
       return Y(r.ordinalNumber(e, {
        unit: "year"
       }), a);
      default:
       return Y(I(t.length, e), a)
     }
    }
    validate(e, t) {
     return t.isTwoDigitYear || t.year > 0
    }
    set(e, t, r, a) {
     let n = (0, K.f)(e, a);
     if (r.isTwoDigitYear) {
      let t = X(r.year, n);
      return e.setFullYear(t, 0, a.firstWeekContainsDate), e.setHours(0, 0, 0, 0), (0, G.f)(e, a)
     }
     let i = "era" in t && 1 !== t.era ? 1 - r.year : r.year;
     return e.setFullYear(i, 0, a.firstWeekContainsDate), e.setHours(0, 0, 0, 0), (0, G.f)(e, a)
    }
    incompatibleTokens = ["y", "R", "u", "Q", "q", "M", "L", "I", "d", "D", "i", "t", "T"]
   },
   R: new class extends u {
    priority = 130;
    parse(e, t) {
     return "R" === t ? F(4, e) : F(t.length, e)
    }
    set(e, r, a) {
     let n = (0, t.f)(e, 0);
     return n.setFullYear(a, 0, 4), n.setHours(0, 0, 0, 0), (0, A.f)(n)
    }
    incompatibleTokens = ["G", "y", "Y", "u", "Q", "q", "M", "L", "w", "d", "D", "e", "c", "t", "T"]
   },
   u: new class extends u {
    priority = 130;
    parse(e, t) {
     return "u" === t ? F(4, e) : F(t.length, e)
    }
    set(e, t, r) {
     return e.setFullYear(r, 0, 1), e.setHours(0, 0, 0, 0), e
    }
    incompatibleTokens = ["G", "y", "Y", "R", "w", "I", "i", "e", "c", "t", "T"]
   },
   Q: new class extends u {
    priority = 120;
    parse(e, t, r) {
     switch (t) {
      case "Q":
      case "QQ":
       return I(t.length, e);
      case "Qo":
       return r.ordinalNumber(e, {
        unit: "quarter"
       });
      case "QQQ":
       return r.quarter(e, {
        width: "abbreviated",
        context: "formatting"
       }) || r.quarter(e, {
        width: "narrow",
        context: "formatting"
       });
      case "QQQQQ":
       return r.quarter(e, {
        width: "narrow",
        context: "formatting"
       });
      default:
       return r.quarter(e, {
        width: "wide",
        context: "formatting"
       }) || r.quarter(e, {
        width: "abbreviated",
        context: "formatting"
       }) || r.quarter(e, {
        width: "narrow",
        context: "formatting"
       })
     }
    }
    validate(e, t) {
     return t >= 1 && t <= 4
    }
    set(e, t, r) {
     return e.setMonth((r - 1) * 3, 1), e.setHours(0, 0, 0, 0), e
    }
    incompatibleTokens = ["Y", "R", "q", "M", "L", "w", "I", "d", "D", "i", "e", "c", "t", "T"]
   },
   q: new class extends u {
    priority = 120;
    parse(e, t, r) {
     switch (t) {
      case "q":
      case "qq":
       return I(t.length, e);
      case "qo":
       return r.ordinalNumber(e, {
        unit: "quarter"
       });
      case "qqq":
       return r.quarter(e, {
        width: "abbreviated",
        context: "standalone"
       }) || r.quarter(e, {
        width: "narrow",
        context: "standalone"
       });
      case "qqqqq":
       return r.quarter(e, {
        width: "narrow",
        context: "standalone"
       });
      default:
       return r.quarter(e, {
        width: "wide",
        context: "standalone"
       }) || r.quarter(e, {
        width: "abbreviated",
        context: "standalone"
       }) || r.quarter(e, {
        width: "narrow",
        context: "standalone"
       })
     }
    }
    validate(e, t) {
     return t >= 1 && t <= 4
    }
    set(e, t, r) {
     return e.setMonth((r - 1) * 3, 1), e.setHours(0, 0, 0, 0), e
    }
    incompatibleTokens = ["Y", "R", "Q", "M", "L", "w", "I", "d", "D", "i", "e", "c", "t", "T"]
   },
   M: new class extends u {
    incompatibleTokens = ["Y", "R", "q", "Q", "L", "w", "I", "D", "i", "e", "c", "t", "T"];
    priority = 110;
    parse(e, t, r) {
     let a = e => e - 1;
     switch (t) {
      case "M":
       return Y(O(f, e), a);
      case "MM":
       return Y(I(2, e), a);
      case "Mo":
       return Y(r.ordinalNumber(e, {
        unit: "month"
       }), a);
      case "MMM":
       return r.month(e, {
        width: "abbreviated",
        context: "formatting"
       }) || r.month(e, {
        width: "narrow",
        context: "formatting"
       });
      case "MMMMM":
       return r.month(e, {
        width: "narrow",
        context: "formatting"
       });
      default:
       return r.month(e, {
        width: "wide",
        context: "formatting"
       }) || r.month(e, {
        width: "abbreviated",
        context: "formatting"
       }) || r.month(e, {
        width: "narrow",
        context: "formatting"
       })
     }
    }
    validate(e, t) {
     return t >= 0 && t <= 11
    }
    set(e, t, r) {
     return e.setMonth(r, 1), e.setHours(0, 0, 0, 0), e
    }
   },
   L: new class extends u {
    priority = 110;
    parse(e, t, r) {
     let a = e => e - 1;
     switch (t) {
      case "L":
       return Y(O(f, e), a);
      case "LL":
       return Y(I(2, e), a);
      case "Lo":
       return Y(r.ordinalNumber(e, {
        unit: "month"
       }), a);
      case "LLL":
       return r.month(e, {
        width: "abbreviated",
        context: "standalone"
       }) || r.month(e, {
        width: "narrow",
        context: "standalone"
       });
      case "LLLLL":
       return r.month(e, {
        width: "narrow",
        context: "standalone"
       });
      default:
       return r.month(e, {
        width: "wide",
        context: "standalone"
       }) || r.month(e, {
        width: "abbreviated",
        context: "standalone"
       }) || r.month(e, {
        width: "narrow",
        context: "standalone"
       })
     }
    }
    validate(e, t) {
     return t >= 0 && t <= 11
    }
    set(e, t, r) {
     return e.setMonth(r, 1), e.setHours(0, 0, 0, 0), e
    }
    incompatibleTokens = ["Y", "R", "q", "Q", "M", "w", "I", "D", "i", "e", "c", "t", "T"]
   },
   w: new class extends u {
    priority = 100;
    parse(e, t, r) {
     switch (t) {
      case "w":
       return O(w, e);
      case "wo":
       return r.ordinalNumber(e, {
        unit: "week"
       });
      default:
       return I(t.length, e)
     }
    }
    validate(e, t) {
     return t >= 1 && t <= 53
    }
    set(e, t, r, a) {
     let i, s;
     return (0, G.f)((i = (0, n.f)(e), s = (0, W.f)(i, a) - r, i.setDate(i.getDate() - 7 * s), i), a)
    }
    incompatibleTokens = ["y", "R", "u", "q", "Q", "M", "L", "I", "d", "D", "i", "t", "T"]
   },
   I: new class extends u {
    priority = 100;
    parse(e, t, r) {
     switch (t) {
      case "I":
       return O(w, e);
      case "Io":
       return r.ordinalNumber(e, {
        unit: "week"
       });
      default:
       return I(t.length, e)
     }
    }
    validate(e, t) {
     return t >= 1 && t <= 53
    }
    set(e, t, r) {
     let a, i;
     return (0, A.f)((a = (0, n.f)(e), i = (0, V.f)(a) - r, a.setDate(a.getDate() - 7 * i), a))
    }
    incompatibleTokens = ["y", "Y", "u", "q", "Q", "M", "L", "w", "d", "D", "e", "c", "t", "T"]
   },
   d: new class extends u {
    priority = 90;
    subPriority = 1;
    parse(e, t, r) {
     switch (t) {
      case "d":
       return O(h, e);
      case "do":
       return r.ordinalNumber(e, {
        unit: "date"
       });
      default:
       return I(t.length, e)
     }
    }
    validate(e, t) {
     let r = $(e.getFullYear()),
      a = e.getMonth();
     return r ? t >= 1 && t <= Z[a] : t >= 1 && t <= z[a]
    }
    set(e, t, r) {
     return e.setDate(r), e.setHours(0, 0, 0, 0), e
    }
    incompatibleTokens = ["Y", "R", "q", "Q", "w", "I", "D", "i", "e", "c", "t", "T"]
   },
   D: new class extends u {
    priority = 90;
    subpriority = 1;
    parse(e, t, r) {
     switch (t) {
      case "D":
      case "DD":
       return O(m, e);
      case "Do":
       return r.ordinalNumber(e, {
        unit: "date"
       });
      default:
       return I(t.length, e)
     }
    }
    validate(e, t) {
     return $(e.getFullYear()) ? t >= 1 && t <= 366 : t >= 1 && t <= 365
    }
    set(e, t, r) {
     return e.setMonth(0, r), e.setHours(0, 0, 0, 0), e
    }
    incompatibleTokens = ["Y", "R", "q", "Q", "M", "L", "w", "I", "d", "E", "i", "e", "c", "t", "T"]
   },
   E: new class extends u {
    priority = 90;
    parse(e, t, r) {
     switch (t) {
      case "E":
      case "EE":
      case "EEE":
       return r.day(e, {
        width: "abbreviated",
        context: "formatting"
       }) || r.day(e, {
        width: "short",
        context: "formatting"
       }) || r.day(e, {
        width: "narrow",
        context: "formatting"
       });
      case "EEEEE":
       return r.day(e, {
        width: "narrow",
        context: "formatting"
       });
      case "EEEEEE":
       return r.day(e, {
        width: "short",
        context: "formatting"
       }) || r.day(e, {
        width: "narrow",
        context: "formatting"
       });
      default:
       return r.day(e, {
        width: "wide",
        context: "formatting"
       }) || r.day(e, {
        width: "abbreviated",
        context: "formatting"
       }) || r.day(e, {
        width: "short",
        context: "formatting"
       }) || r.day(e, {
        width: "narrow",
        context: "formatting"
       })
     }
    }
    validate(e, t) {
     return t >= 0 && t <= 6
    }
    set(e, t, r, a) {
     return (e = J(e, r, a)).setHours(0, 0, 0, 0), e
    }
    incompatibleTokens = ["D", "i", "e", "c", "t", "T"]
   },
   e: new class extends u {
    priority = 90;
    parse(e, t, r, a) {
     let n = e => {
      let t = 7 * Math.floor((e - 1) / 7);
      return (e + a.weekStartsOn + 6) % 7 + t
     };
     switch (t) {
      case "e":
      case "ee":
       return Y(I(t.length, e), n);
      case "eo":
       return Y(r.ordinalNumber(e, {
        unit: "day"
       }), n);
      case "eee":
       return r.day(e, {
        width: "abbreviated",
        context: "formatting"
       }) || r.day(e, {
        width: "short",
        context: "formatting"
       }) || r.day(e, {
        width: "narrow",
        context: "formatting"
       });
      case "eeeee":
       return r.day(e, {
        width: "narrow",
        context: "formatting"
       });
      case "eeeeee":
       return r.day(e, {
        width: "short",
        context: "formatting"
       }) || r.day(e, {
        width: "narrow",
        context: "formatting"
       });
      default:
       return r.day(e, {
        width: "wide",
        context: "formatting"
       }) || r.day(e, {
        width: "abbreviated",
        context: "formatting"
       }) || r.day(e, {
        width: "short",
        context: "formatting"
       }) || r.day(e, {
        width: "narrow",
        context: "formatting"
       })
     }
    }
    validate(e, t) {
     return t >= 0 && t <= 6
    }
    set(e, t, r, a) {
     return (e = J(e, r, a)).setHours(0, 0, 0, 0), e
    }
    incompatibleTokens = ["y", "R", "u", "q", "Q", "M", "L", "I", "d", "D", "E", "i", "c", "t", "T"]
   },
   c: new class extends u {
    priority = 90;
    parse(e, t, r, a) {
     let n = e => {
      let t = 7 * Math.floor((e - 1) / 7);
      return (e + a.weekStartsOn + 6) % 7 + t
     };
     switch (t) {
      case "c":
      case "cc":
       return Y(I(t.length, e), n);
      case "co":
       return Y(r.ordinalNumber(e, {
        unit: "day"
       }), n);
      case "ccc":
       return r.day(e, {
        width: "abbreviated",
        context: "standalone"
       }) || r.day(e, {
        width: "short",
        context: "standalone"
       }) || r.day(e, {
        width: "narrow",
        context: "standalone"
       });
      case "ccccc":
       return r.day(e, {
        width: "narrow",
        context: "standalone"
       });
      case "cccccc":
       return r.day(e, {
        width: "short",
        context: "standalone"
       }) || r.day(e, {
        width: "narrow",
        context: "standalone"
       });
      default:
       return r.day(e, {
        width: "wide",
        context: "standalone"
       }) || r.day(e, {
        width: "abbreviated",
        context: "standalone"
       }) || r.day(e, {
        width: "short",
        context: "standalone"
       }) || r.day(e, {
        width: "narrow",
        context: "standalone"
       })
     }
    }
    validate(e, t) {
     return t >= 0 && t <= 6
    }
    set(e, t, r, a) {
     return (e = J(e, r, a)).setHours(0, 0, 0, 0), e
    }
    incompatibleTokens = ["y", "R", "u", "q", "Q", "M", "L", "I", "d", "D", "E", "i", "e", "t", "T"]
   },
   i: new class extends u {
    priority = 90;
    parse(e, t, r) {
     let a = e => 0 === e ? 7 : e;
     switch (t) {
      case "i":
      case "ii":
       return I(t.length, e);
      case "io":
       return r.ordinalNumber(e, {
        unit: "day"
       });
      case "iii":
       return Y(r.day(e, {
        width: "abbreviated",
        context: "formatting"
       }) || r.day(e, {
        width: "short",
        context: "formatting"
       }) || r.day(e, {
        width: "narrow",
        context: "formatting"
       }), a);
      case "iiiii":
       return Y(r.day(e, {
        width: "narrow",
        context: "formatting"
       }), a);
      case "iiiiii":
       return Y(r.day(e, {
        width: "short",
        context: "formatting"
       }) || r.day(e, {
        width: "narrow",
        context: "formatting"
       }), a);
      default:
       return Y(r.day(e, {
        width: "wide",
        context: "formatting"
       }) || r.day(e, {
        width: "abbreviated",
        context: "formatting"
       }) || r.day(e, {
        width: "short",
        context: "formatting"
       }) || r.day(e, {
        width: "narrow",
        context: "formatting"
       }), a)
     }
    }
    validate(e, t) {
     return t >= 1 && t <= 7
    }
    set(e, t, r) {
     var a;
     let i, s, o;
     return a = e, i = (0, n.f)(a), 0 === (s = (0, n.f)(i).getDay()) && (s = 7), o = s, (e = (0, U.f)(i, r - o)).setHours(0, 0, 0, 0), e
    }
    incompatibleTokens = ["y", "Y", "u", "q", "Q", "M", "L", "w", "d", "D", "E", "e", "c", "t", "T"]
   },
   a: new class extends u {
    priority = 80;
    parse(e, t, r) {
     switch (t) {
      case "a":
      case "aa":
      case "aaa":
       return r.dayPeriod(e, {
        width: "abbreviated",
        context: "formatting"
       }) || r.dayPeriod(e, {
        width: "narrow",
        context: "formatting"
       });
      case "aaaaa":
       return r.dayPeriod(e, {
        width: "narrow",
        context: "formatting"
       });
      default:
       return r.dayPeriod(e, {
        width: "wide",
        context: "formatting"
       }) || r.dayPeriod(e, {
        width: "abbreviated",
        context: "formatting"
       }) || r.dayPeriod(e, {
        width: "narrow",
        context: "formatting"
       })
     }
    }
    set(e, t, r) {
     return e.setHours(B(r), 0, 0, 0), e
    }
    incompatibleTokens = ["b", "B", "H", "k", "t", "T"]
   },
   b: new class extends u {
    priority = 80;
    parse(e, t, r) {
     switch (t) {
      case "b":
      case "bb":
      case "bbb":
       return r.dayPeriod(e, {
        width: "abbreviated",
        context: "formatting"
       }) || r.dayPeriod(e, {
        width: "narrow",
        context: "formatting"
       });
      case "bbbbb":
       return r.dayPeriod(e, {
        width: "narrow",
        context: "formatting"
       });
      default:
       return r.dayPeriod(e, {
        width: "wide",
        context: "formatting"
       }) || r.dayPeriod(e, {
        width: "abbreviated",
        context: "formatting"
       }) || r.dayPeriod(e, {
        width: "narrow",
        context: "formatting"
       })
     }
    }
    set(e, t, r) {
     return e.setHours(B(r), 0, 0, 0), e
    }
    incompatibleTokens = ["a", "B", "H", "k", "t", "T"]
   },
   B: new class extends u {
    priority = 80;
    parse(e, t, r) {
     switch (t) {
      case "B":
      case "BB":
      case "BBB":
       return r.dayPeriod(e, {
        width: "abbreviated",
        context: "formatting"
       }) || r.dayPeriod(e, {
        width: "narrow",
        context: "formatting"
       });
      case "BBBBB":
       return r.dayPeriod(e, {
        width: "narrow",
        context: "formatting"
       });
      default:
       return r.dayPeriod(e, {
        width: "wide",
        context: "formatting"
       }) || r.dayPeriod(e, {
        width: "abbreviated",
        context: "formatting"
       }) || r.dayPeriod(e, {
        width: "narrow",
        context: "formatting"
       })
     }
    }
    set(e, t, r) {
     return e.setHours(B(r), 0, 0, 0), e
    }
    incompatibleTokens = ["a", "b", "t", "T"]
   },
   h: new class extends u {
    priority = 70;
    parse(e, t, r) {
     switch (t) {
      case "h":
       return O(g, e);
      case "ho":
       return r.ordinalNumber(e, {
        unit: "hour"
       });
      default:
       return I(t.length, e)
     }
    }
    validate(e, t) {
     return t >= 1 && t <= 12
    }
    set(e, t, r) {
     let a = e.getHours() >= 12;
     return a && r < 12 ? e.setHours(r + 12, 0, 0, 0) : a || 12 !== r ? e.setHours(r, 0, 0, 0) : e.setHours(0, 0, 0, 0), e
    }
    incompatibleTokens = ["H", "K", "k", "t", "T"]
   },
   H: new class extends u {
    priority = 70;
    parse(e, t, r) {
     switch (t) {
      case "H":
       return O(x, e);
      case "Ho":
       return r.ordinalNumber(e, {
        unit: "hour"
       });
      default:
       return I(t.length, e)
     }
    }
    validate(e, t) {
     return t >= 0 && t <= 23
    }
    set(e, t, r) {
     return e.setHours(r, 0, 0, 0), e
    }
    incompatibleTokens = ["a", "b", "h", "K", "k", "t", "T"]
   },
   K: new class extends u {
    priority = 70;
    parse(e, t, r) {
     switch (t) {
      case "K":
       return O(y, e);
      case "Ko":
       return r.ordinalNumber(e, {
        unit: "hour"
       });
      default:
       return I(t.length, e)
     }
    }
    validate(e, t) {
     return t >= 0 && t <= 11
    }
    set(e, t, r) {
     return e.getHours() >= 12 && r < 12 ? e.setHours(r + 12, 0, 0, 0) : e.setHours(r, 0, 0, 0), e
    }
    incompatibleTokens = ["h", "H", "k", "t", "T"]
   },
   k: new class extends u {
    priority = 70;
    parse(e, t, r) {
     switch (t) {
      case "k":
       return O(p, e);
      case "ko":
       return r.ordinalNumber(e, {
        unit: "hour"
       });
      default:
       return I(t.length, e)
     }
    }
    validate(e, t) {
     return t >= 1 && t <= 24
    }
    set(e, t, r) {
     return e.setHours(r <= 24 ? r % 24 : r, 0, 0, 0), e
    }
    incompatibleTokens = ["a", "b", "h", "H", "K", "t", "T"]
   },
   m: new class extends u {
    priority = 60;
    parse(e, t, r) {
     switch (t) {
      case "m":
       return O(b, e);
      case "mo":
       return r.ordinalNumber(e, {
        unit: "minute"
       });
      default:
       return I(t.length, e)
     }
    }
    validate(e, t) {
     return t >= 0 && t <= 59
    }
    set(e, t, r) {
     return e.setMinutes(r, 0, 0), e
    }
    incompatibleTokens = ["t", "T"]
   },
   s: new class extends u {
    priority = 50;
    parse(e, t, r) {
     switch (t) {
      case "s":
       return O(v, e);
      case "so":
       return r.ordinalNumber(e, {
        unit: "second"
       });
      default:
       return I(t.length, e)
     }
    }
    validate(e, t) {
     return t >= 0 && t <= 59
    }
    set(e, t, r) {
     return e.setSeconds(r, 0), e
    }
    incompatibleTokens = ["t", "T"]
   },
   S: new class extends u {
    priority = 30;
    parse(e, t) {
     return Y(I(t.length, e), e => Math.trunc(e * Math.pow(10, -t.length + 3)))
    }
    set(e, t, r) {
     return e.setMilliseconds(r), e
    }
    incompatibleTokens = ["t", "T"]
   },
   X: new class extends u {
    priority = 10;
    parse(e, t) {
     switch (t) {
      case "X":
       return Q(C, e);
      case "XX":
       return Q(H, e);
      case "XXXX":
       return Q(q, e);
      case "XXXXX":
       return Q(S, e);
      default:
       return Q(L, e)
     }
    }
    set(e, r, a) {
     return r.timestampIsSet ? e : (0, t.f)(e, e.getTime() - (0, ee.f)(e) - a)
    }
    incompatibleTokens = ["t", "T", "x"]
   },
   x: new class extends u {
    priority = 10;
    parse(e, t) {
     switch (t) {
      case "x":
       return Q(C, e);
      case "xx":
       return Q(H, e);
      case "xxxx":
       return Q(q, e);
      case "xxxxx":
       return Q(S, e);
      default:
       return Q(L, e)
     }
    }
    set(e, r, a) {
     return r.timestampIsSet ? e : (0, t.f)(e, e.getTime() - (0, ee.f)(e) - a)
    }
    incompatibleTokens = ["t", "T", "X"]
   },
   t: new class extends u {
    priority = 40;
    parse(e) {
     return O(E, e)
    }
    set(e, r, a) {
     return [(0, t.f)(e, 1e3 * a), {
      timestampIsSet: !0
     }]
    }
    incompatibleTokens = "*"
   },
   T: new class extends u {
    priority = 20;
    parse(e) {
     return O(E, e)
    }
    set(e, r, a) {
     return [(0, t.f)(e, a), {
      timestampIsSet: !0
     }]
    }
    incompatibleTokens = "*"
   }
  },
  er = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,
  ea = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,
  en = /^'([^]*?)'?$/,
  ei = /''/g,
  es = /\S/,
  eo = /[a-zA-Z]/;
 e.s(["f", 0, function(e, o, l, u) {
  let c = (0, r.f)(),
   f = u?.locale ?? c.locale ?? a.f,
   h = u?.firstWeekContainsDate ?? u?.locale?.options?.firstWeekContainsDate ?? c.firstWeekContainsDate ?? c.locale?.options?.firstWeekContainsDate ?? 1,
   m = u?.weekStartsOn ?? u?.locale?.options?.weekStartsOn ?? c.weekStartsOn ?? c.locale?.options?.weekStartsOn ?? 0;
  if ("" === o)
   if ("" === e) return (0, n.f)(l);
   else return (0, t.f)(l, 0 / 0);
  let w = {
    firstWeekContainsDate: h,
    weekStartsOn: m,
    locale: f
   },
   x = [new d],
   p = o.match(ea).map(e => {
    let t = e[0];
    return t in i.f ? (0, i.f[t])(e, f.formatLong) : e
   }).join("").match(er),
   y = [];
  for (let r of p) {
   !u?.useAdditionalWeekYearTokens && (0, s.W)(r) && (0, s.l)(r, o, e), !u?.useAdditionalDayOfYearTokens && (0, s.u)(r) && (0, s.l)(r, o, e);
   let a = r[0],
    n = et[a];
   if (n) {
    let {
     incompatibleTokens: i
    } = n;
    if (Array.isArray(i)) {
     let e = y.find(e => i.includes(e.token) || e.token === a);
     if (e) throw RangeError(`The format string mustn't contain \`${e.fullToken}\` and \`${r}\` at the same time`)
    } else if ("*" === n.incompatibleTokens && y.length > 0) throw RangeError(`The format string mustn't contain \`${r}\` and any other token at the same time`);
    y.push({
     token: a,
     fullToken: r
    });
    let s = n.run(e, r, f.match, w);
    if (!s) return (0, t.f)(l, 0 / 0);
    x.push(s.setter), e = s.rest
   } else {
    if (a.match(eo)) throw RangeError("Format string contains an unescaped latin alphabet character `" + a + "`");
    if ("''" === r ? r = "'" : "'" === a && (r = r.match(en)[1].replace(ei, "'")), 0 !== e.indexOf(r)) return (0, t.f)(l, 0 / 0);
    e = e.slice(r.length)
   }
  }
  if (e.length > 0 && es.test(e)) return (0, t.f)(l, 0 / 0);
  let g = x.map(e => e.priority).sort((e, t) => t - e).filter((e, t, r) => r.indexOf(e) === t).map(e => x.filter(t => t.priority === e).sort((e, t) => t.subPriority - e.subPriority)).map(e => e[0]),
   b = (0, n.f)(l);
  if (isNaN(b.getTime())) return (0, t.f)(l, 0 / 0);
  let v = {};
  for (let e of g) {
   if (!e.validate(b, w)) return (0, t.f)(l, 0 / 0);
   let r = e.set(b, v, w);
   Array.isArray(r) ? (b = r[0], Object.assign(v, r[1])) : b = r
  }
  return (0, t.f)(l, b)
 }], 839504)
}, 869932, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(762062),
  a = e.i(101983),
  n = e.i(520291),
  i = e.i(271958),
  s = e.i(838727),
  o = e.i(454865),
  l = e.i(874563),
  d = e.i(974809),
  u = e.i(918500),
  c = e.i(616179),
  f = e.i(81561),
  h = e.i(508987),
  m = e.i(476364),
  w = e.i(612439),
  x = e.i(855185),
  p = e.i(146524),
  y = e.i(453484),
  g = e.i(45994);
 let b = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

 function v({
  value: e,
  onChange: k,
  defaultMonth: T = new Date,
  allowMonthNavigation: j = !0,
  className: M,
  minDate: E,
  maxDate: N,
  disabledDates: D = [],
  isDateDisabled: P,
  daysWithActivity: R = [],
  showQuickSelect: C = !0,
  onMonthChange: H,
  "data-testid": q,
  ...L
 }, S) {
  let [Y, O] = (0, p.useState)(T), [Q, I] = (0, p.useState)(!1), [F, B] = (0, p.useState)("next"), [X, $] = (0, p.useState)(null), [K, G] = (0, p.useState)(0), [A, W] = (0, p.useState)(0), V = (0, p.useRef)(null), [z, Z] = (0, p.useState)(null), [U, _] = (0, p.useState)(null), J = new Date, ee = (0, p.useCallback)(e => {
   let t = (0, h.f)(e),
    r = (0, m.f)(t, {
     weekStartsOn: 0
    }),
    a = (0, n.f)(r, 41);
   return (0, s.f)({
    start: r,
    end: a
   })
  }, []), et = (0, p.useCallback)(e => {
   if (Q || (0, u.f)(e, Y)) return;
   if (V.current) {
    let e = V.current,
     t = e.getBoundingClientRect(),
     r = window.getComputedStyle(e),
     a = Number.parseFloat(r.paddingLeft) || 0,
     n = Number.parseFloat(r.paddingRight) || 0,
     i = t.width - a - n;
    Z(e.offsetHeight), _(i)
   }
   $(e);
   let t = e.getTime() > Y.getTime() ? "next" : "prev";
   B(t), "next" === t ? (G(0), W(100)) : (G(0), W(-100)), I(!0)
  }, [Y, Q]);
  (0, p.useLayoutEffect)(() => {
   if (!Q) return;
   let e = requestAnimationFrame(() => {
    requestAnimationFrame(() => {
     "next" === F ? G(-100) : G(100), W(0)
    })
   });
   return () => cancelAnimationFrame(e)
  }, [Q, F]), (0, p.useEffect)(() => {
   !Q && V.current && Z(V.current.offsetHeight)
  }, [Q, Y]);
  let er = (0, p.useCallback)(() => {
    et((0, w.f)(Y, 1))
   }, [Y, et]),
   ea = (0, p.useCallback)(() => {
    et((0, i.f)(Y, 1))
   }, [Y, et]);
  (0, p.useEffect)(() => {
   H?.(Y)
  }, [Y, H]);
  let en = (0, p.useCallback)(e => {
    let t = (0, f.f)(e);
    P?.(t) || E && t < E || N && t > N || !D.some(e => (0, d.f)(e, t)) && (k?.(t), (0, u.f)(t, Y) || et(t))
   }, [Y, D, P, N, E, k, et]),
   ei = (0, p.useCallback)(e => P?.(e) || E && e < E || N && e > N || D.some(t => (0, d.f)(t, e)), [P, E, N, D]),
   es = (0, p.useCallback)(() => {
    X && (O(X), I(!1), $(null), G(0), W(0))
   }, [X]);

  function eo(r) {
   let a = ee(r);
   return (0, t.jsx)("div", {
    className: "grid grid-cols-7 gap-0",
    children: a.map((a, n) => {
     let i = (0, u.f)(a, r),
      s = e && (0, d.f)(a, e),
      f = (0, c.f)(a),
      h = R.some(e => (0, d.f)(e, a)),
      m = ei(a);
     return (0, t.jsxs)("button", {
      type: "button",
      onClick: () => en(a),
      disabled: m,
      className: (0, y.P)("relative h-8 w-8 rounded-full text-sm transition-colors hover:ring-1 hover:ring-palette-blue-700 focus-visible:ring-primary focus-visible:ring-offset-1", {
       "text-palette-gray-300 dark:text-palette-gray-600": !i && !m,
       "text-palette-gray-900 dark:text-content-default": i && !m,
       "bg-primary text-[#fff] hover:bg-primary-dark hover:ring-0 rounded-full": s && !m && i,
       "bg-primary-light": f && !s,
       "cursor-not-allowed opacity-50": m,
       "hover:bg-transparent hover:ring-palette-gray-500": m
      }),
      "aria-label": (0, o.R)(a, "EEEE, MMMM d, yyyy"),
      "data-selected": s,
      "aria-disabled": m,
      "data-testid": `${q}-day-${(0,l.f)(a)}`,
      children: [(0, l.f)(a), h && (0, t.jsx)("span", {
       className: (0, y.P)("absolute bottom-1 left-1/2 h-0.5 w-0.5 -translate-x-1/2 rounded-full", s ? "bg-[#fff]" : "bg-primary")
      })]
     }, n)
    })
   })
  }
  return (0, t.jsxs)("div", {
   ref: S,
   className: (0, y.P)("w-full max-w-xs rounded-lg border border-palette-gray-200 bg-default shadow-sm", M),
   "data-testid": q,
   ...L,
   children: [(0, t.jsxs)("div", {
    "data-part": "header",
    className: "mb-2 flex items-center justify-between gap-1 px-5 pt-5",
    children: [(0, t.jsx)("h2", {
     className: "flex-1 text-base font-semibold text-palette-gray-900",
     children: (0, o.R)(Y, "MMMM yyyy")
    }), j && (0, t.jsxs)("div", {
     className: "flex items-center gap-0",
     children: [(0, t.jsx)(g.f, {
      variant: "ghost",
      size: "sm",
      onClick: er,
      "aria-label": "Previous month",
      "data-testid": `${q}-previous-month`,
      className: "rounded-full p-1",
      children: (0, t.jsx)(r.f, {
       className: "rotate-90 h-4 w-4 shrink-0"
      })
     }), (0, t.jsx)(g.f, {
      variant: "ghost",
      size: "sm",
      onClick: ea,
      "aria-label": "Next month",
      "data-testid": `${q}-next-month`,
      className: "rounded-full p-1",
      children: (0, t.jsx)(a.f, {
       className: "rotate-90 h-4 w-4 shrink-0"
      })
     })]
    })]
   }), (0, t.jsx)("div", {
    "data-part": "weekdays",
    className: "mb-1 grid grid-cols-7 gap-0 px-5",
    children: b.map(e => (0, t.jsx)("div", {
     className: "py-1 text-center text-xs text-palette-gray-500 dark:text-content-muted",
     children: e
    }, e))
   }), (0, t.jsx)("div", {
    ref: V,
    "data-part": "grid",
    className: "w-full px-5 pb-1",
    children: Q && X ? (0, t.jsxs)("div", {
     className: "relative w-full overflow-hidden",
     style: {
      height: z ?? void 0,
      width: U ?? void 0,
      contain: "layout paint",
      isolation: "isolate"
     },
     children: [(0, t.jsx)("div", {
      className: "absolute inset-0 w-full transition-transform duration-300 ease-out",
      style: {
       transform: `translateY(${K}%)`,
       willChange: "transform"
      },
      children: eo(Y)
     }), (0, t.jsx)("div", {
      className: "absolute inset-0 w-full transition-transform duration-300 ease-out",
      style: {
       transform: `translateY(${A}%)`,
       willChange: "transform"
      },
      onTransitionEnd: es,
      children: eo(X)
     })]
    }) : eo(Y)
   }), C && (0, t.jsxs)("div", {
    "data-part": "quick-select",
    className: "flex flex-col gap-1 mt-3 border-t border-palette-gray-200 py-3",
    children: [(0, t.jsxs)("button", {
     className: "flex items-center justify-between hover:bg-default-hover rounded-lg px-3 py-1.5 mx-2 text-sm",
     onClick: () => {
      en(J)
     },
     children: [(0, t.jsx)("p", {
      children: "Today"
     }), (0, t.jsx)("p", {
      className: "text-palette-gray-500 dark:text-content-muted",
      children: (0, o.R)(J, "EEE, MMM d")
     })]
    }), (0, t.jsxs)("button", {
     className: "flex items-center justify-between hover:bg-default-hover rounded-lg px-3 py-1.5 mx-2 text-sm",
     onClick: () => {
      en((0, x.f)(J, 1))
     },
     children: [(0, t.jsx)("p", {
      children: "Last week"
     }), (0, t.jsx)("p", {
      className: "text-palette-gray-500 dark:text-content-muted",
      children: (0, o.R)((0, x.f)(J, 1), "EEE, MMM d")
     })]
    }), (0, t.jsxs)("button", {
     className: "flex items-center justify-between hover:bg-default-hover rounded-lg px-3 py-1.5 mx-2 text-sm",
     onClick: () => {
      en((0, w.f)(J, 1))
     },
     children: [(0, t.jsx)("p", {
      children: "Last month"
     }), (0, t.jsx)("p", {
      className: "text-palette-gray-500 dark:text-content-muted",
      children: (0, o.R)((0, w.f)(J, 1), "EEE, MMM d")
     })]
    })]
   })]
  })
 }
 v.displayName = "Calendar";
 let k = (0, p.forwardRef)(v);
 e.s(["f", 0, k])
}, 589100, 912678, e => {
 "use strict";
 var t = e.i(888009),
  r = e.i(51524),
  a = e.i(762062),
  n = e.i(101983),
  i = e.i(353589),
  s = e.i(506899),
  o = e.i(146524),
  l = e.i(453484),
  d = e.i(353660),
  u = e.i(206141),
  c = e.i(516012),
  f = e.i(962482),
  h = e.i(105346);

 function m({
  open: e,
  onOpenChange: t
 }) {
  let r = (0, o.useRef)(null),
   a = (0, o.useRef)(null),
   n = (0, o.useRef)({
    open: e,
    onOpenChange: t
   });
  n.current = {
   open: e,
   onOpenChange: t
  };
  let i = (0, o.useRef)(!1),
   s = (0, o.useRef)(void 0),
   l = (0, o.useCallback)(() => {
    s.current?.(), s.current = void 0
   }, []);
  (0, o.useEffect)(() => l, [l]), (0, o.useEffect)(() => {
   e || (l(), i.current = !1)
  }, [e, l]);
  let d = e => {
    "mouse" === e.pointerType && (l(), n.current.open || (i.current = !0, n.current.onOpenChange(!0)))
   },
   u = (e, t) => {
    if ("mouse" !== e.pointerType || !n.current.open) return;
    l();
    let r = () => {
     l(), n.current.onOpenChange(!1)
    };
    if (!t) return r();
    let a = e.currentTarget,
     i = {
      x: e.clientX,
      y: e.clientY
     },
     o = a.ownerDocument,
     d = e => {
      "mouse" !== e.pointerType || ! function(e, t, r) {
       let a;
       if (e.x >= r.left && e.x <= r.right && e.y >= r.top && e.y <= r.bottom) return !0;
       if (t.x < r.left || t.x > r.right) {
        let e = t.x < r.left ? r.left : r.right;
        a = [{
         x: t.x,
         y: t.y - 4
        }, {
         x: e,
         y: r.top - 4
        }, {
         x: e,
         y: r.bottom + 4
        }, {
         x: t.x,
         y: t.y + 4
        }]
       } else {
        let e = t.y < r.top ? r.top : r.bottom;
        a = [{
         x: t.x - 4,
         y: t.y
        }, {
         x: r.left - 4,
         y: e
        }, {
         x: r.right + 4,
         y: e
        }, {
         x: t.x + 4,
         y: t.y
        }]
       }
       let n = !1;
       for (let t = 0, r = a.length - 1; t < a.length; r = t++) {
        let i = a[t],
         s = a[r];
        if (i && s) {
         if ((e.x - i.x) * (s.y - i.y) == (e.y - i.y) * (s.x - i.x) && e.x >= Math.min(i.x, s.x) && e.x <= Math.max(i.x, s.x) && e.y >= Math.min(i.y, s.y) && e.y <= Math.max(i.y, s.y)) return !0;
         i.y > e.y != s.y > e.y && e.x < (s.x - i.x) * (e.y - i.y) / (s.y - i.y) + i.x && (n = !n)
        }
       }
       return n
      }({
       x: e.clientX,
       y: e.clientY
      }, i, t.getBoundingClientRect()) && r()
     },
     u = e => {
      e.relatedTarget || r()
     };
    o.addEventListener("pointermove", d), o.addEventListener("pointerdown", r), o.addEventListener("pointerout", u), o.addEventListener("scroll", r, !0), o.addEventListener("keydown", c, !0), o.defaultView?.addEventListener("blur", r), s.current = () => {
     o.removeEventListener("pointermove", d), o.removeEventListener("pointerdown", r), o.removeEventListener("pointerout", u), o.removeEventListener("scroll", r, !0), o.removeEventListener("keydown", c, !0), o.defaultView?.removeEventListener("blur", r)
    }
   },
   c = () => {
    i.current = !1, l()
   };
  return {
   trigger: {
    ref: r,
    onPointerEnter: d,
    onPointerLeave: e => u(e, a.current),
    onPointerDown: e => {
     "mouse" === e.pointerType && n.current.open && i.current && e.preventDefault()
    },
    onKeyDown: c
   },
   content: {
    ref: a,
    onPointerDownOutside: e => {
     let t = e.detail.originalEvent;
     i.current && "mouse" === t.pointerType && t.target instanceof Node && r.current?.contains(t.target) && e.preventDefault()
    },
    onPointerEnter: d,
    onPointerLeave: e => u(e, r.current),
    onKeyDown: c
   }
  }
 }

 function w({
  tooltip: e,
  disabledReason: r,
  disabled: a,
  tooltipOptions: n,
  children: i
 }) {
  let s = (0, o.useId)(),
   [d, u] = (0, o.useState)(!1),
   c = a && r ? r : e,
   {
    delayDuration: f = 300,
    ...m
   } = n ?? {};
  return (0, t.jsx)(h.g, {
   children: (0, t.jsxs)(h.D, {
    open: !!c && d,
    onOpenChange: u,
    delayDuration: f,
    children: [(0, t.jsx)(h.y, {
     asChild: !0,
     children: (0, t.jsxs)("div", {
      className: "w-full [&+&]:mt-0.5",
      children: [(0, o.cloneElement)(i, {
       "aria-describedby": (0, l.P)(i.props["aria-describedby"], c && s) || void 0
      }), (0, t.jsx)("span", {
       id: s,
       hidden: !0,
       children: c
      })]
     })
    }), (0, t.jsx)(h.n, {
     children: (0, t.jsx)(h.Y, {
      side: a && r ? "left" : "right",
      sideOffset: 8,
      collisionPadding: 8,
      ...m,
      children: c
     })
    })]
   })
  })
 }
 e.s(["f", 0, m], 912678);
 let x = (0, o.createContext)(null),
  p = ({
   open: e,
   defaultOpen: r,
   onOpenChange: a,
   children: n,
   ...i
  }) => {
   let l = void 0 !== e,
    [d, u] = (0, o.useState)(r ?? !1),
    c = l ? e : d,
    f = (0, o.useRef)(a);
   f.current = a;
   let h = (0, o.useCallback)(e => {
     l || u(e), f.current?.(e)
    }, [l]),
    m = (0, o.useCallback)(() => h(!1), [h]);
   return (0, t.jsx)(x.Provider, {
    value: m,
    children: (0, t.jsx)(s.F, {
     open: c,
     onOpenChange: h,
     ...i,
     children: n
    })
   })
  },
  y = s.d,
  g = e => {
   let {
    "data-testid": r = "clean-dropdown-menu-portal",
    ...a
   } = e, n = (0, c.o)(r);
   return (0, t.jsx)(s.z, {
    "data-testid": n,
    ...(0, f.M)(),
    ...a
   })
  },
  b = (0, o.forwardRef)((e, r) => {
   let {
    className: a,
    style: n,
    onClick: d,
    onCloseAutoFocus: f,
    children: h,
    "data-testid": m = "clean-dropdown-menu-content",
    ...w
   } = e, x = (0, c.o)(m), p = (0, u.f)(), y = (0, o.useRef)(null), g = (0, i.j)(y, r);
   return (0, t.jsxs)(s.c, {
    ref: g,
    className: (0, l.P)(c.f, a),
    style: n,
    "data-testid": x,
    ...w,
    onCloseAutoFocus: e => {
     f?.(e), p.current || e.preventDefault()
    },
    onClick: e => {
     d?.(e), e.stopPropagation()
    },
    children: [h, (0, t.jsx)(v, {
     panelRef: y
    })]
   })
  }),
  v = ({
   panelRef: e
  }) => ((0, o.useEffect)(() => {
   e.current?.querySelector("[role^=menuitem][data-state=checked], [role^=menuitem][data-selected=true]")?.focus({
    preventScroll: !0
   })
  }, []), null),
  k = (0, o.createContext)({
   side: "right",
   setSide: () => {}
  }),
  T = (0, o.forwardRef)(({
   className: e,
   icon: r,
   children: i,
   onFocus: u,
   onBlur: f,
   ...h
  }, m) => {
   let {
    side: w
   } = (0, o.useContext)(k), x = "left" === w ? a.f : n.f;
   return (0, t.jsx)(s.i, {
    ref: m,
    className: (0, c.e)({
     className: (0, l.P)("data-[state=open]:bg-clean-interaction-hover", e)
    }),
    ...(0, d.f)({
     onFocus: u,
     onBlur: f
    }),
    ...h,
    children: (0, c.y)({
     icon: r,
     label: i,
     trailing: (0, t.jsx)(x, {
      size: 16
     })
    })
   })
  }),
  j = (0, o.forwardRef)(({
   className: e,
   ...r
  }, a) => {
   let {
    setSide: n
   } = (0, o.useContext)(k), d = (0, o.useCallback)(e => {
    if (!e) return;
    let t = () => n(e.dataset.side ?? "right");
    t();
    let r = new MutationObserver(t);
    return r.observe(e, {
     attributeFilter: ["data-side"]
    }), () => r.disconnect()
   }, [n]);
   return (0, t.jsx)(s._, {
    ref: (0, i.j)(a, d),
    className: (0, l.P)(c.f, e),
    sideOffset: 4 - c.C,
    ...r
   })
  }),
  M = (0, o.forwardRef)((e, a) => {
   let {
    className: n,
    destructive: i,
    icon: u,
    hint: f,
    trailing: h,
    tooltip: m,
    tooltipOptions: p,
    disabledReason: y,
    selected: g,
    href: b,
    children: v,
    onSelect: k,
    onFocus: T,
    onBlur: j,
    "data-testid": M = "clean-dropdown-menu-item",
    ...E
   } = e, N = (0, c.o)(M), D = (0, d.f)({
    onFocus: T,
    onBlur: j
   }), P = void 0 === g ? void 0 : (0, t.jsx)("span", {
    className: (0, l.P)(c.S, g && "visible"),
    children: (0, t.jsx)(r.f, {})
   }), R = (0, c.y)({
    icon: u,
    label: v,
    hint: f,
    trailing: h,
    indicator: P
   }), C = (0, c.e)({
    destructive: i,
    className: n
   }), H = (0, o.useContext)(x);
   return b ? (0, t.jsx)(w, {
    tooltip: m,
    tooltipOptions: p,
    disabledReason: y,
    disabled: E.disabled,
    children: (0, t.jsx)(s.M, {
     asChild: !0,
     ref: a,
     ...D,
     ...E,
     children: (0, t.jsx)("a", {
      href: b,
      className: C,
      "data-selected": g || void 0,
      "data-testid": N,
      onClick: e => {
       e.defaultPrevented || 0 !== e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || k && (e.preventDefault(), k(e.nativeEvent), H?.())
      },
      children: R
     })
    })
   }) : (0, t.jsx)(w, {
    tooltip: m,
    tooltipOptions: p,
    disabledReason: y,
    disabled: E.disabled,
    children: (0, t.jsx)(s.M, {
     ref: a,
     className: C,
     "data-selected": g || void 0,
     "data-testid": N,
     onSelect: k,
     ...D,
     ...E,
     children: R
    })
   })
  }),
  E = (0, t.jsx)(s.j, {
   forceMount: !0,
   className: c.S,
   children: (0, t.jsx)(r.f, {})
  }),
  N = s.y,
  D = (0, o.forwardRef)((e, r) => {
   let {
    className: a,
    destructive: n,
    icon: i,
    hint: o,
    trailing: l,
    tooltip: u,
    tooltipOptions: f,
    disabledReason: h,
    children: m,
    onFocus: x,
    onBlur: p,
    "data-testid": y = "clean-dropdown-menu-radio-item",
    ...g
   } = e, b = (0, c.o)(y), v = (0, d.f)({
    onFocus: x,
    onBlur: p
   });
   return (0, t.jsx)(w, {
    tooltip: u,
    tooltipOptions: f,
    disabledReason: h,
    disabled: g.disabled,
    children: (0, t.jsx)(s.X, {
     ref: r,
     className: (0, c.e)({
      destructive: n,
      className: a
     }),
     "data-testid": b,
     ...v,
     ...g,
     children: (0, c.y)({
      icon: i,
      label: m,
      hint: o,
      trailing: l,
      indicator: E
     })
    })
   })
  }),
  P = (0, o.forwardRef)((e, r) => {
   let {
    className: a,
    "data-testid": n = "clean-dropdown-menu-label",
    ...i
   } = e, o = (0, c.o)(n);
   return (0, t.jsx)(s.Q, {
    ref: r,
    className: (0, l.P)(c._, a),
    "data-testid": o,
    ...i
   })
  }),
  R = (0, o.forwardRef)((e, r) => {
   let {
    className: a,
    "data-testid": n = "clean-dropdown-menu-separator",
    ...i
   } = e, o = (0, c.o)(n);
   return (0, t.jsx)(s.g, {
    ref: r,
    className: (0, l.P)(c.X, a),
    "data-testid": o,
    ...i
   })
  });
 e.s(["f", 0, e => {
  let {
   trigger: r,
   align: a = "start",
   alignOffset: n,
   side: i = "bottom",
   sideOffset: s = 6,
   openOn: l = "click",
   open: d,
   onOpenChange: u,
   modal: c,
   onEscapeKeyDown: f,
   className: h,
   "data-testid": w = "clean-dropdown-menu"
  } = e, x = "hover" === l, [v, k] = (0, o.useState)(!1), T = d ?? (x ? v : void 0), j = e => {
   void 0 === d && k(e), u?.(e)
  }, E = m({
   open: T ?? !1,
   onOpenChange: j
  }), C = "single" === e.selectionMode ? (0, t.jsx)(N, {
   value: e.value,
   onValueChange: t => {
    let r = e.items.find(e => "separator" !== e.kind && "label" !== e.kind && e.value === t);
    void 0 !== r && "value" in r && e.onValueChange?.(r.value)
   },
   children: e.items.map((e, r) => {
    if ("separator" === e.kind) return (0, t.jsx)(R, {}, `separator-${r}`);
    if ("label" === e.kind) return (0, t.jsx)(P, {
     children: e.label
    }, `label-${r}`);
    let {
     label: a,
     icon: n,
     hint: i,
     trailing: s,
     value: o,
     disabled: l,
     disabledReason: d,
     tooltip: u,
     tooltipOptions: c,
     destructive: f,
     "aria-current": h,
     "data-testid": m,
     "data-tutorial-action": w
    } = e;
    return (0, t.jsx)(D, {
     value: o,
     icon: n,
     hint: i,
     trailing: s,
     disabled: l,
     disabledReason: d,
     tooltip: u,
     tooltipOptions: c,
     destructive: f,
     "aria-current": h,
     "data-testid": m,
     "data-tutorial-action": w,
     children: a
    }, o)
   })
  }) : e.items.map((e, r) => {
   if ("separator" === e.kind) return (0, t.jsx)(R, {}, `separator-${r}`);
   if ("label" === e.kind) return (0, t.jsx)(P, {
    children: e.label
   }, `label-${r}`);
   let {
    label: a,
    onSelect: n,
    icon: i,
    hint: s,
    trailing: o,
    value: l,
    selected: d,
    disabled: u,
    disabledReason: c,
    tooltip: f,
    tooltipOptions: h,
    destructive: m,
    href: w,
    "aria-current": x,
    "data-testid": p,
    "data-tutorial-action": y
   } = e;
   return (0, t.jsx)(M, {
    onSelect: n,
    href: w,
    icon: i,
    hint: s,
    trailing: o,
    selected: d,
    disabled: u,
    disabledReason: c,
    tooltip: f,
    tooltipOptions: h,
    destructive: m,
    "aria-current": x,
    "data-testid": p,
    "data-tutorial-action": y,
    children: a
   }, l ?? `item-${r}`)
  });
  return (0, t.jsxs)(p, {
   open: T,
   onOpenChange: x ? j : u,
   modal: !x && c,
   children: [(0, t.jsx)(y, {
    asChild: !0,
    ...x ? E.trigger : {},
    children: r
   }), (0, t.jsx)(g, {
    children: (0, t.jsx)(b, {
     align: a,
     alignOffset: n,
     side: i,
     sideOffset: s,
     onEscapeKeyDown: f,
     className: h,
     "data-testid": w,
     ...x ? E.content : {},
     children: C
    })
   })]
  })
 }, "b", 0, b, "h", 0, M, "N", 0, P, "c", 0, g, "S", 0, p, "g", 0, R, "H", 0, e => {
  let [r, a] = (0, o.useState)("right");
  return (0, t.jsx)(k.Provider, {
   value: {
    side: r,
    setSide: a
   },
   children: (0, t.jsx)(s.q, {
    ...e
   })
  })
 }, "U", 0, j, "z", 0, T, "P", 0, y], 589100)
}]);

//# sourceMappingURL=308r4y9pgjq52.js.map