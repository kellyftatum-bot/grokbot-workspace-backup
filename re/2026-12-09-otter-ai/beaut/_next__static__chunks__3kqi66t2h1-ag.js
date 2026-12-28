(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 961645, e => {
 "use strict";
 var t, s, r, a, i, n, o, c, E, l, T, h, _, d, m, A, p, u, N, I, C, S, f, D, O, R, g, L, k, P, M, b = e.i(272898),
  B = e.i(495338),
  U = e.i(694913),
  F = e.i(939444),
  H = e.i(635044);

 function y(e, t) {
  let s = e.indexOf("\r", t),
   r = e.indexOf("\n", t);
  return -1 === r ? s : -1 === s || s + 1 === r ? r : s < r ? s : r
 }
 var x = e.i(864226);
 let G = {}.hasOwnProperty,
  w = Object.prototype;

 function v(e, t) {
  let s;
  switch (t.nodeName) {
   case "#comment":
    return s = {
     type: "comment",
     value: t.data
    }, Q(e, t, s), s;
   case "#document":
   case "#document-fragment": {
    let r = "mode" in t && ("quirks" === t.mode || "limited-quirks" === t.mode);
    if (s = {
      type: "root",
      children: Y(e, t.childNodes),
      data: {
       quirksMode: r
      }
     }, e.file && e.location) {
     let t, r, a = String(e.file),
      i = (t = String(a), r = [], {
       toOffset: function(e) {
        if (e && "number" == typeof e.line && "number" == typeof e.column && !Number.isNaN(e.line) && !Number.isNaN(e.column)) {
         for (; r.length < e.line;) {
          let e = r[r.length - 1],
           s = y(t, e),
           a = -1 === s ? t.length + 1 : s + 1;
          if (e === a) break;
          r.push(a)
         }
         let s = (e.line > 1 ? r[e.line - 2] : 0) + e.column - 1;
         if (s < r[e.line - 1]) return s
        }
       },
       toPoint: function(e) {
        if ("number" == typeof e && e > -1 && e <= t.length) {
         let s = 0;
         for (;;) {
          let a = r[s];
          if (void 0 === a) {
           let e = y(t, r[s - 1]);
           a = -1 === e ? t.length + 1 : e + 1, r[s] = a
          }
          if (a > e) return {
           line: s + 1,
           column: e - (s > 0 ? r[s - 1] : 0) + 1,
           offset: e
          };
          s++
         }
        }
       }
      }),
      n = i.toPoint(0),
      o = i.toPoint(a.length);
     (0, B.N)(n, "expected `start`"), (0, B.N)(o, "expected `end`"), s.position = {
      start: n,
      end: o
     }
    }
    return s
   }
   case "#documentType":
    return Q(e, t, s = {
     type: "doctype"
    }), s;
   case "#text":
    return s = {
     type: "text",
     value: t.value
    }, Q(e, t, s), s;
   default:
    return function(e, t) {
     let s = e.schema;
     e.schema = t.namespaceURI === x.f.svg ? H.V : H.c;
     let r = -1,
      a = {};
     for (; ++r < t.attrs.length;) {
      let e = t.attrs[r],
       s = (e.prefix ? e.prefix + ":" : "") + e.name;
      G.call(w, s) || (a[s] = e.value)
     }
     let i = ("svg" === e.schema.space ? U.s : U.h)(t.tagName, a, Y(e, t.childNodes));
     if (Q(e, t, i), "template" === i.tagName) {
      let s = t.sourceCodeLocation,
       r = s && s.startTag && W(s.startTag),
       a = s && s.endTag && W(s.endTag),
       n = v(e, t.content);
      r && a && e.file && (n.position = {
       start: r.end,
       end: a.start
      }), i.content = n
     }
     return e.schema = s, i
    }(e, t)
  }
 }

 function Y(e, t) {
  let s = -1,
   r = [];
  for (; ++s < t.length;) {
   let a = v(e, t[s]);
   r.push(a)
  }
  return r
 }

 function Q(e, t, s) {
  if ("sourceCodeLocation" in t && t.sourceCodeLocation && e.file) {
   let r = function(e, t, s) {
    let r = W(s);
    if ("element" === t.type) {
     let a = t.children[t.children.length - 1];
     if (r && !s.endTag && a && a.position && a.position.end && (r.end = Object.assign({}, a.position.end)), e.verbose) {
      let r, a = {};
      if (s.attrs)
       for (r in s.attrs) G.call(s.attrs, r) && (a[(0, F.f)(e.schema, r).property] = W(s.attrs[r]));
      (0, B.N)(s.startTag, "a start tag should exist");
      let i = W(s.startTag),
       n = s.endTag ? W(s.endTag) : void 0,
       o = {
        opening: i
       };
      n && (o.closing = n), o.properties = a, t.data = {
       position: o
      }
     }
    }
    return r
   }(e, s, t.sourceCodeLocation);
   r && (e.location = !0, s.position = r)
  }
 }

 function W(e) {
  let t = q({
    line: e.startLine,
    column: e.startCol,
    offset: e.startOffset
   }),
   s = q({
    line: e.endLine,
    column: e.endCol,
    offset: e.endOffset
   });
  return t || s ? {
   start: t,
   end: s
  } : void 0
 }

 function q(e) {
  return e.line && e.column ? e : void 0
 }
 var j = e.i(403908),
  K = e.i(237925),
  X = e.i(892542);
 let V = {}.hasOwnProperty,
  z = (0, X.f)("type", {
   handlers: {
    root: function(e, t) {
     let s = {
      nodeName: "#document",
      mode: (e.data || {}).quirksMode ? "quirks" : "no-quirks",
      childNodes: []
     };
     return s.childNodes = $(e.children, s, t), J(e, s), s
    },
    element: function(e, t) {
     var s, r;
     let a, i, n = t;
     "element" === e.type && "svg" === e.tagName.toLowerCase() && "html" === t.space && (n = H.V);
     let o = [];
     if (e.properties) {
      for (a in e.properties)
       if ("children" !== a && V.call(e.properties, a)) {
        let t = function(e, t, s) {
         let r = (0, F.f)(e, t);
         if (!1 === s || null == s || "number" == typeof s && Number.isNaN(s) || !s && r.boolean) return;
         Array.isArray(s) && (s = r.commaSeparated ? (0, j.b)(s) : (0, K.b)(s));
         let a = {
          name: r.attribute,
          value: !0 === s ? "" : String(s)
         };
         if (r.space && "html" !== r.space && "svg" !== r.space) {
          let e = a.name.indexOf(":");
          e < 0 ? a.prefix = "" : (a.name = a.name.slice(e + 1), a.prefix = r.attribute.slice(0, e)), a.namespace = x.f[r.space]
         }
         return a
        }(n, a, e.properties[a]);
        t && o.push(t)
       }
     }
     let c = n.space;
     (0, B.N)(c);
     let E = {
      nodeName: e.tagName,
      tagName: e.tagName,
      attrs: o,
      namespaceURI: x.f[c],
      childNodes: [],
      parentNode: null
     };
     return E.childNodes = $(e.children, E, n), J(e, E), "template" === e.tagName && e.content && (s = e.content, r = n, (i = {
      nodeName: "#document-fragment",
      childNodes: []
     }).childNodes = $(s.children, i, r), J(s, i), E.content = i), E
    },
    text: function(e) {
     let t = {
      nodeName: "#text",
      value: e.value,
      parentNode: null
     };
     return J(e, t), t
    },
    comment: function(e) {
     let t = {
      nodeName: "#comment",
      data: e.value,
      parentNode: null
     };
     return J(e, t), t
    },
    doctype: function(e) {
     let t = {
      nodeName: "#documentType",
      name: "html",
      publicId: "",
      systemId: "",
      parentNode: null
     };
     return J(e, t), t
    }
   }
  });

 function $(e, t, s) {
  let r = -1,
   a = [];
  if (e)
   for (; ++r < e.length;) {
    let i = z(e[r], s);
    i.parentNode = t, a.push(i)
   }
  return a
 }

 function J(e, t) {
  let s = e.position;
  s && s.start && s.end && ((0, B.N)("number" == typeof s.start.offset), (0, B.N)("number" == typeof s.end.offset), t.sourceCodeLocation = {
   startLine: s.start.line,
   startCol: s.start.column,
   startOffset: s.start.offset,
   endLine: s.end.line,
   endCol: s.end.column,
   endOffset: s.end.offset
  })
 }
 let Z = ["area", "base", "basefont", "bgsound", "br", "col", "command", "embed", "frame", "hr", "image", "img", "input", "keygen", "link", "meta", "param", "source", "track", "wbr"],
  ee = new Set([65534, 65535, 131070, 131071, 196606, 196607, 262142, 262143, 327678, 327679, 393214, 393215, 458750, 458751, 524286, 524287, 589822, 589823, 655358, 655359, 720894, 720895, 786430, 786431, 851966, 851967, 917502, 917503, 983038, 983039, 1048574, 1048575, 1114110, 1114111]);
 (t = A || (A = {}))[t.EOF = -1] = "EOF", t[t.NULL = 0] = "NULL", t[t.TABULATION = 9] = "TABULATION", t[t.CARRIAGE_RETURN = 13] = "CARRIAGE_RETURN", t[t.LINE_FEED = 10] = "LINE_FEED", t[t.FORM_FEED = 12] = "FORM_FEED", t[t.SPACE = 32] = "SPACE", t[t.EXCLAMATION_MARK = 33] = "EXCLAMATION_MARK", t[t.QUOTATION_MARK = 34] = "QUOTATION_MARK", t[t.AMPERSAND = 38] = "AMPERSAND", t[t.APOSTROPHE = 39] = "APOSTROPHE", t[t.HYPHEN_MINUS = 45] = "HYPHEN_MINUS", t[t.SOLIDUS = 47] = "SOLIDUS", t[t.DIGIT_0 = 48] = "DIGIT_0", t[t.DIGIT_9 = 57] = "DIGIT_9", t[t.SEMICOLON = 59] = "SEMICOLON", t[t.LESS_THAN_SIGN = 60] = "LESS_THAN_SIGN", t[t.EQUALS_SIGN = 61] = "EQUALS_SIGN", t[t.GREATER_THAN_SIGN = 62] = "GREATER_THAN_SIGN", t[t.QUESTION_MARK = 63] = "QUESTION_MARK", t[t.LATIN_CAPITAL_A = 65] = "LATIN_CAPITAL_A", t[t.LATIN_CAPITAL_Z = 90] = "LATIN_CAPITAL_Z", t[t.RIGHT_SQUARE_BRACKET = 93] = "RIGHT_SQUARE_BRACKET", t[t.GRAVE_ACCENT = 96] = "GRAVE_ACCENT", t[t.LATIN_SMALL_A = 97] = "LATIN_SMALL_A", t[t.LATIN_SMALL_Z = 122] = "LATIN_SMALL_Z";
 let et = "[CDATA[",
  es = "doctype",
  er = "script";

 function ea(e) {
  return e >= 55296 && e <= 57343
 }

 function ei(e) {
  return 32 !== e && 10 !== e && 13 !== e && 9 !== e && 12 !== e && e >= 1 && e <= 31 || e >= 127 && e <= 159
 }

 function en(e) {
  return e >= 64976 && e <= 65007 || ee.has(e)
 }(s = p || (p = {})).controlCharacterInInputStream = "control-character-in-input-stream", s.noncharacterInInputStream = "noncharacter-in-input-stream", s.surrogateInInputStream = "surrogate-in-input-stream", s.nonVoidHtmlElementStartTagWithTrailingSolidus = "non-void-html-element-start-tag-with-trailing-solidus", s.endTagWithAttributes = "end-tag-with-attributes", s.endTagWithTrailingSolidus = "end-tag-with-trailing-solidus", s.unexpectedSolidusInTag = "unexpected-solidus-in-tag", s.unexpectedNullCharacter = "unexpected-null-character", s.unexpectedQuestionMarkInsteadOfTagName = "unexpected-question-mark-instead-of-tag-name", s.invalidFirstCharacterOfTagName = "invalid-first-character-of-tag-name", s.unexpectedEqualsSignBeforeAttributeName = "unexpected-equals-sign-before-attribute-name", s.missingEndTagName = "missing-end-tag-name", s.unexpectedCharacterInAttributeName = "unexpected-character-in-attribute-name", s.unknownNamedCharacterReference = "unknown-named-character-reference", s.missingSemicolonAfterCharacterReference = "missing-semicolon-after-character-reference", s.unexpectedCharacterAfterDoctypeSystemIdentifier = "unexpected-character-after-doctype-system-identifier", s.unexpectedCharacterInUnquotedAttributeValue = "unexpected-character-in-unquoted-attribute-value", s.eofBeforeTagName = "eof-before-tag-name", s.eofInTag = "eof-in-tag", s.missingAttributeValue = "missing-attribute-value", s.missingWhitespaceBetweenAttributes = "missing-whitespace-between-attributes", s.missingWhitespaceAfterDoctypePublicKeyword = "missing-whitespace-after-doctype-public-keyword", s.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers = "missing-whitespace-between-doctype-public-and-system-identifiers", s.missingWhitespaceAfterDoctypeSystemKeyword = "missing-whitespace-after-doctype-system-keyword", s.missingQuoteBeforeDoctypePublicIdentifier = "missing-quote-before-doctype-public-identifier", s.missingQuoteBeforeDoctypeSystemIdentifier = "missing-quote-before-doctype-system-identifier", s.missingDoctypePublicIdentifier = "missing-doctype-public-identifier", s.missingDoctypeSystemIdentifier = "missing-doctype-system-identifier", s.abruptDoctypePublicIdentifier = "abrupt-doctype-public-identifier", s.abruptDoctypeSystemIdentifier = "abrupt-doctype-system-identifier", s.cdataInHtmlContent = "cdata-in-html-content", s.incorrectlyOpenedComment = "incorrectly-opened-comment", s.eofInScriptHtmlCommentLikeText = "eof-in-script-html-comment-like-text", s.eofInDoctype = "eof-in-doctype", s.nestedComment = "nested-comment", s.abruptClosingOfEmptyComment = "abrupt-closing-of-empty-comment", s.eofInComment = "eof-in-comment", s.incorrectlyClosedComment = "incorrectly-closed-comment", s.eofInCdata = "eof-in-cdata", s.absenceOfDigitsInNumericCharacterReference = "absence-of-digits-in-numeric-character-reference", s.nullCharacterReference = "null-character-reference", s.surrogateCharacterReference = "surrogate-character-reference", s.characterReferenceOutsideUnicodeRange = "character-reference-outside-unicode-range", s.controlCharacterReference = "control-character-reference", s.noncharacterCharacterReference = "noncharacter-character-reference", s.missingWhitespaceBeforeDoctypeName = "missing-whitespace-before-doctype-name", s.missingDoctypeName = "missing-doctype-name", s.invalidCharacterSequenceAfterDoctypeName = "invalid-character-sequence-after-doctype-name", s.duplicateAttribute = "duplicate-attribute", s.nonConformingDoctype = "non-conforming-doctype", s.missingDoctype = "missing-doctype", s.misplacedDoctype = "misplaced-doctype", s.endTagWithoutMatchingOpenElement = "end-tag-without-matching-open-element", s.closingOfElementWithOpenChildElements = "closing-of-element-with-open-child-elements", s.disallowedContentInNoscriptInHead = "disallowed-content-in-noscript-in-head", s.openElementsLeftAfterEof = "open-elements-left-after-eof", s.abandonedHeadElementChild = "abandoned-head-element-child", s.misplacedStartTagForHeadElement = "misplaced-start-tag-for-head-element", s.nestedNoscriptInHead = "nested-noscript-in-head", s.eofInElementThatCanContainOnlyText = "eof-in-element-that-can-contain-only-text";
 class eo {
  constructor(e) {
   this.handler = e, this.html = "", this.pos = -1, this.lastGapPos = -2, this.gapStack = [], this.skipNextNewLine = !1, this.lastChunkWritten = !1, this.endOfChunkHit = !1, this.bufferWaterline = 65536, this.isEol = !1, this.lineStartPos = 0, this.droppedBufferSize = 0, this.line = 1, this.lastErrOffset = -1
  }
  get col() {
   return this.pos - this.lineStartPos + Number(this.lastGapPos !== this.pos)
  }
  get offset() {
   return this.droppedBufferSize + this.pos
  }
  getError(e, t) {
   let {
    line: s,
    col: r,
    offset: a
   } = this, i = r + t, n = a + t;
   return {
    code: e,
    startLine: s,
    endLine: s,
    startCol: i,
    endCol: i,
    startOffset: n,
    endOffset: n
   }
  }
  _err(e) {
   this.handler.onParseError && this.lastErrOffset !== this.offset && (this.lastErrOffset = this.offset, this.handler.onParseError(this.getError(e, 0)))
  }
  _addGap() {
   this.gapStack.push(this.lastGapPos), this.lastGapPos = this.pos
  }
  _processSurrogate(e) {
   if (this.pos !== this.html.length - 1) {
    let t = this.html.charCodeAt(this.pos + 1);
    if (t >= 56320 && t <= 57343) return this.pos++, this._addGap(), (e - 55296) * 1024 + 9216 + t
   } else if (!this.lastChunkWritten) return this.endOfChunkHit = !0, A.EOF;
   return this._err(p.surrogateInInputStream), e
  }
  willDropParsedChunk() {
   return this.pos > this.bufferWaterline
  }
  dropParsedChunk() {
   this.willDropParsedChunk() && (this.html = this.html.substring(this.pos), this.lineStartPos -= this.pos, this.droppedBufferSize += this.pos, this.pos = 0, this.lastGapPos = -2, this.gapStack.length = 0)
  }
  write(e, t) {
   this.html.length > 0 ? this.html += e : this.html = e, this.endOfChunkHit = !1, this.lastChunkWritten = t
  }
  insertHtmlAtCurrentPos(e) {
   this.html = this.html.substring(0, this.pos + 1) + e + this.html.substring(this.pos + 1), this.endOfChunkHit = !1
  }
  startsWith(e, t) {
   if (this.pos + e.length > this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, !1;
   if (t) return this.html.startsWith(e, this.pos);
   for (let t = 0; t < e.length; t++)
    if ((32 | this.html.charCodeAt(this.pos + t)) !== e.charCodeAt(t)) return !1;
   return !0
  }
  peek(e) {
   let t = this.pos + e;
   if (t >= this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, A.EOF;
   let s = this.html.charCodeAt(t);
   return s === A.CARRIAGE_RETURN ? A.LINE_FEED : s
  }
  advance() {
   if (this.pos++, this.isEol && (this.isEol = !1, this.line++, this.lineStartPos = this.pos), this.pos >= this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, A.EOF;
   let e = this.html.charCodeAt(this.pos);
   return e === A.CARRIAGE_RETURN ? (this.isEol = !0, this.skipNextNewLine = !0, A.LINE_FEED) : e === A.LINE_FEED && (this.isEol = !0, this.skipNextNewLine) ? (this.line--, this.skipNextNewLine = !1, this._addGap(), this.advance()) : (this.skipNextNewLine = !1, ea(e) && (e = this._processSurrogate(e)), null === this.handler.onParseError || e > 31 && e < 127 || e === A.LINE_FEED || e === A.CARRIAGE_RETURN || e > 159 && e < 64976 || this._checkForProblematicCharacters(e), e)
  }
  _checkForProblematicCharacters(e) {
   ei(e) ? this._err(p.controlCharacterInInputStream) : en(e) && this._err(p.noncharacterInInputStream)
  }
  retreat(e) {
   for (this.pos -= e; this.pos < this.lastGapPos;) this.lastGapPos = this.gapStack.pop(), this.pos--;
   this.isEol = !1
  }
 }

 function ec(e, t) {
  for (let s = e.attrs.length - 1; s >= 0; s--)
   if (e.attrs[s].name === t) return e.attrs[s].value;
  return null
 }(r = u || (u = {}))[r.CHARACTER = 0] = "CHARACTER", r[r.NULL_CHARACTER = 1] = "NULL_CHARACTER", r[r.WHITESPACE_CHARACTER = 2] = "WHITESPACE_CHARACTER", r[r.START_TAG = 3] = "START_TAG", r[r.END_TAG = 4] = "END_TAG", r[r.COMMENT = 5] = "COMMENT", r[r.DOCTYPE = 6] = "DOCTYPE", r[r.EOF = 7] = "EOF", r[r.HIBERNATION = 8] = "HIBERNATION", e.s(["TokenType", 0, u, "getTokenAttr", 0, ec], 826551);
 let eE = new Uint16Array(('ᵁ<Õıʊҝջאٵ۞ޢߖࠏ੊ઑඡ๭༉༦჊ረዡᐕᒝᓃᓟᔥ\0\0\0\0\0\0ᕫᛍᦍᰒᷝ὾⁠↰⊍⏀⏻⑂⠤⤒ⴈ⹈⿎〖㊺㘹㞬㣾㨨㩱㫠㬮ࠀEMabcfglmnoprstu\\bfms¦³¹ÈÏlig耻Æ䃆P耻&䀦cute耻Á䃁reve;䄂Āiyx}rc耻Â䃂;䐐r;쀀𝔄rave耻À䃀pha;䎑acr;䄀d;橓Āgp¡on;䄄f;쀀𝔸plyFunction;恡ing耻Å䃅Ācs¾Ãr;쀀𝒜ign;扔ilde耻Ã䃃ml耻Ä䃄ЀaceforsuåûþėĜĢħĪĀcrêòkslash;或Ŷöø;櫧ed;挆y;䐑ƀcrtąċĔause;戵noullis;愬a;䎒r;쀀𝔅pf;쀀𝔹eve;䋘còēmpeq;扎܀HOacdefhilorsuōőŖƀƞƢƵƷƺǜȕɳɸɾcy;䐧PY耻©䂩ƀcpyŝŢźute;䄆Ā;iŧŨ拒talDifferentialD;慅leys;愭ȀaeioƉƎƔƘron;䄌dil耻Ç䃇rc;䄈nint;戰ot;䄊ĀdnƧƭilla;䂸terDot;䂷òſi;䎧rcleȀDMPTǇǋǑǖot;抙inus;抖lus;投imes;抗oĀcsǢǸkwiseContourIntegral;戲eCurlyĀDQȃȏoubleQuote;思uote;怙ȀlnpuȞȨɇɕonĀ;eȥȦ户;橴ƀgitȯȶȺruent;扡nt;戯ourIntegral;戮ĀfrɌɎ;愂oduct;成nterClockwiseContourIntegral;戳oss;樯cr;쀀𝒞pĀ;Cʄʅ拓ap;才րDJSZacefiosʠʬʰʴʸˋ˗ˡ˦̳ҍĀ;oŹʥtrahd;椑cy;䐂cy;䐅cy;䐏ƀgrsʿ˄ˇger;怡r;憡hv;櫤Āayː˕ron;䄎;䐔lĀ;t˝˞戇a;䎔r;쀀𝔇Āaf˫̧Ācm˰̢riticalȀADGT̖̜̀̆cute;䂴oŴ̋̍;䋙bleAcute;䋝rave;䁠ilde;䋜ond;拄ferentialD;慆Ѱ̽\0\0\0͔͂\0Ѕf;쀀𝔻ƀ;DE͈͉͍䂨ot;惜qual;扐blèCDLRUVͣͲ΂ϏϢϸontourIntegraìȹoɴ͹\0\0ͻ»͉nArrow;懓Āeo·ΤftƀARTΐΖΡrrow;懐ightArrow;懔eåˊngĀLRΫτeftĀARγιrrow;柸ightArrow;柺ightArrow;柹ightĀATϘϞrrow;懒ee;抨pɁϩ\0\0ϯrrow;懑ownArrow;懕erticalBar;戥ǹABLRTaВЪаўѿͼrrowƀ;BUНОТ憓ar;椓pArrow;懵reve;䌑eft˒к\0ц\0ѐightVector;楐eeVector;楞ectorĀ;Bљњ憽ar;楖ightǔѧ\0ѱeeVector;楟ectorĀ;BѺѻ懁ar;楗eeĀ;A҆҇护rrow;憧ĀctҒҗr;쀀𝒟rok;䄐ࠀNTacdfglmopqstuxҽӀӄӋӞӢӧӮӵԡԯԶՒ՝ՠեG;䅊H耻Ð䃐cute耻É䃉ƀaiyӒӗӜron;䄚rc耻Ê䃊;䐭ot;䄖r;쀀𝔈rave耻È䃈ement;戈ĀapӺӾcr;䄒tyɓԆ\0\0ԒmallSquare;旻erySmallSquare;斫ĀgpԦԪon;䄘f;쀀𝔼silon;䎕uĀaiԼՉlĀ;TՂՃ橵ilde;扂librium;懌Āci՗՚r;愰m;橳a;䎗ml耻Ë䃋Āipժկsts;戃onentialE;慇ʀcfiosօֈ֍ֲ׌y;䐤r;쀀𝔉lledɓ֗\0\0֣mallSquare;旼erySmallSquare;斪Ͱֺ\0ֿ\0\0ׄf;쀀𝔽All;戀riertrf;愱cò׋؀JTabcdfgorstר׬ׯ׺؀ؒؖ؛؝أ٬ٲcy;䐃耻>䀾mmaĀ;d׷׸䎓;䏜reve;䄞ƀeiy؇،ؐdil;䄢rc;䄜;䐓ot;䄠r;쀀𝔊;拙pf;쀀𝔾eater̀EFGLSTصلَٖٛ٦qualĀ;Lؾؿ扥ess;招ullEqual;执reater;檢ess;扷lantEqual;橾ilde;扳cr;쀀𝒢;扫ЀAacfiosuڅڋږڛڞڪھۊRDcy;䐪Āctڐڔek;䋇;䁞irc;䄤r;愌lbertSpace;愋ǰگ\0ڲf;愍izontalLine;攀Āctۃۅòکrok;䄦mpńېۘownHumðįqual;扏܀EJOacdfgmnostuۺ۾܃܇܎ܚܞܡܨ݄ݸދޏޕcy;䐕lig;䄲cy;䐁cute耻Í䃍Āiyܓܘrc耻Î䃎;䐘ot;䄰r;愑rave耻Ì䃌ƀ;apܠܯܿĀcgܴܷr;䄪inaryI;慈lieóϝǴ݉\0ݢĀ;eݍݎ戬Āgrݓݘral;戫section;拂isibleĀCTݬݲomma;恣imes;恢ƀgptݿރވon;䄮f;쀀𝕀a;䎙cr;愐ilde;䄨ǫޚ\0ޞcy;䐆l耻Ï䃏ʀcfosuެ޷޼߂ߐĀiyޱ޵rc;䄴;䐙r;쀀𝔍pf;쀀𝕁ǣ߇\0ߌr;쀀𝒥rcy;䐈kcy;䐄΀HJacfosߤߨ߽߬߱ࠂࠈcy;䐥cy;䐌ppa;䎚Āey߶߻dil;䄶;䐚r;쀀𝔎pf;쀀𝕂cr;쀀𝒦րJTaceflmostࠥࠩࠬࡐࡣ঳সে্਷ੇcy;䐉耻<䀼ʀcmnpr࠷࠼ࡁࡄࡍute;䄹bda;䎛g;柪lacetrf;愒r;憞ƀaeyࡗ࡜ࡡron;䄽dil;䄻;䐛Āfsࡨ॰tԀACDFRTUVarࡾࢩࢱࣦ࣠ࣼयज़ΐ४Ānrࢃ࢏gleBracket;柨rowƀ;BR࢙࢚࢞憐ar;懤ightArrow;懆eiling;挈oǵࢷ\0ࣃbleBracket;柦nǔࣈ\0࣒eeVector;楡ectorĀ;Bࣛࣜ懃ar;楙loor;挊ightĀAV࣯ࣵrrow;憔ector;楎Āerँगeƀ;AVउऊऐ抣rrow;憤ector;楚iangleƀ;BEतथऩ抲ar;槏qual;抴pƀDTVषूौownVector;楑eeVector;楠ectorĀ;Bॖॗ憿ar;楘ectorĀ;B॥०憼ar;楒ightáΜs̀EFGLSTॾঋকঝঢভqualGreater;拚ullEqual;扦reater;扶ess;檡lantEqual;橽ilde;扲r;쀀𝔏Ā;eঽা拘ftarrow;懚idot;䄿ƀnpw৔ਖਛgȀLRlr৞৷ਂਐeftĀAR০৬rrow;柵ightArrow;柷ightArrow;柶eftĀarγਊightáοightáϊf;쀀𝕃erĀLRਢਬeftArrow;憙ightArrow;憘ƀchtਾੀੂòࡌ;憰rok;䅁;扪Ѐacefiosuਗ਼੝੠੷੼અઋ઎p;椅y;䐜Ādl੥੯iumSpace;恟lintrf;愳r;쀀𝔐nusPlus;戓pf;쀀𝕄cò੶;䎜ҀJacefostuણધભીଔଙඑ඗ඞcy;䐊cute;䅃ƀaey઴હાron;䅇dil;䅅;䐝ƀgswે૰଎ativeƀMTV૓૟૨ediumSpace;怋hiĀcn૦૘ë૙eryThiî૙tedĀGL૸ଆreaterGreateòٳessLesóੈLine;䀊r;쀀𝔑ȀBnptଢନଷ଺reak;恠BreakingSpace;䂠f;愕ڀ;CDEGHLNPRSTV୕ୖ୪୼஡௫ఄ౞಄ದ೘ൡඅ櫬Āou୛୤ngruent;扢pCap;扭oubleVerticalBar;戦ƀlqxஃஊ஛ement;戉ualĀ;Tஒஓ扠ilde;쀀≂̸ists;戄reater΀;EFGLSTஶஷ஽௉௓௘௥扯qual;扱ullEqual;쀀≧̸reater;쀀≫̸ess;批lantEqual;쀀⩾̸ilde;扵umpń௲௽ownHump;쀀≎̸qual;쀀≏̸eĀfsఊధtTriangleƀ;BEచఛడ拪ar;쀀⧏̸qual;括s̀;EGLSTవశ఼ౄోౘ扮qual;扰reater;扸ess;쀀≪̸lantEqual;쀀⩽̸ilde;扴estedĀGL౨౹reaterGreater;쀀⪢̸essLess;쀀⪡̸recedesƀ;ESಒಓಛ技qual;쀀⪯̸lantEqual;拠ĀeiಫಹverseElement;戌ghtTriangleƀ;BEೋೌ೒拫ar;쀀⧐̸qual;拭ĀquೝഌuareSuĀbp೨೹setĀ;E೰ೳ쀀⊏̸qual;拢ersetĀ;Eഃആ쀀⊐̸qual;拣ƀbcpഓതൎsetĀ;Eഛഞ쀀⊂⃒qual;抈ceedsȀ;ESTലള഻െ抁qual;쀀⪰̸lantEqual;拡ilde;쀀≿̸ersetĀ;E൘൛쀀⊃⃒qual;抉ildeȀ;EFT൮൯൵ൿ扁qual;扄ullEqual;扇ilde;扉erticalBar;戤cr;쀀𝒩ilde耻Ñ䃑;䎝܀Eacdfgmoprstuvලෂ෉෕ෛ෠෧෼ขภยา฿ไlig;䅒cute耻Ó䃓Āiy෎ීrc耻Ô䃔;䐞blac;䅐r;쀀𝔒rave耻Ò䃒ƀaei෮ෲ෶cr;䅌ga;䎩cron;䎟pf;쀀𝕆enCurlyĀDQฎบoubleQuote;怜uote;怘;橔Āclวฬr;쀀𝒪ash耻Ø䃘iŬื฼de耻Õ䃕es;樷ml耻Ö䃖erĀBP๋๠Āar๐๓r;怾acĀek๚๜;揞et;掴arenthesis;揜Ҁacfhilors๿ງຊຏຒດຝະ໼rtialD;戂y;䐟r;쀀𝔓i;䎦;䎠usMinus;䂱Āipຢອncareplanåڝf;愙Ȁ;eio຺ູ໠໤檻cedesȀ;EST່້໏໚扺qual;檯lantEqual;扼ilde;找me;怳Ādp໩໮uct;戏ortionĀ;aȥ໹l;戝Āci༁༆r;쀀𝒫;䎨ȀUfos༑༖༛༟OT耻"䀢r;쀀𝔔pf;愚cr;쀀𝒬؀BEacefhiorsu༾གྷཇའཱིྦྷྪྭ႖ႩႴႾarr;椐G耻®䂮ƀcnrཎནབute;䅔g;柫rĀ;tཛྷཝ憠l;椖ƀaeyཧཬཱron;䅘dil;䅖;䐠Ā;vླྀཹ愜erseĀEUྂྙĀlq྇ྎement;戋uilibrium;懋pEquilibrium;楯r»ཹo;䎡ghtЀACDFTUVa࿁࿫࿳ဢဨၛႇϘĀnr࿆࿒gleBracket;柩rowƀ;BL࿜࿝࿡憒ar;懥eftArrow;懄eiling;按oǵ࿹\0စbleBracket;柧nǔည\0နeeVector;楝ectorĀ;Bဝသ懂ar;楕loor;挋Āerိ၃eƀ;AVဵံြ抢rrow;憦ector;楛iangleƀ;BEၐၑၕ抳ar;槐qual;抵pƀDTVၣၮၸownVector;楏eeVector;楜ectorĀ;Bႂႃ憾ar;楔ectorĀ;B႑႒懀ar;楓Āpuႛ႞f;愝ndImplies;楰ightarrow;懛ĀchႹႼr;愛;憱leDelayed;槴ڀHOacfhimoqstuფჱჷჽᄙᄞᅑᅖᅡᅧᆵᆻᆿĀCcჩხHcy;䐩y;䐨FTcy;䐬cute;䅚ʀ;aeiyᄈᄉᄎᄓᄗ檼ron;䅠dil;䅞rc;䅜;䐡r;쀀𝔖ortȀDLRUᄪᄴᄾᅉownArrow»ОeftArrow»࢚ightArrow»࿝pArrow;憑gma;䎣allCircle;战pf;쀀𝕊ɲᅭ\0\0ᅰt;戚areȀ;ISUᅻᅼᆉᆯ斡ntersection;抓uĀbpᆏᆞsetĀ;Eᆗᆘ抏qual;抑ersetĀ;Eᆨᆩ抐qual;抒nion;抔cr;쀀𝒮ar;拆ȀbcmpᇈᇛሉላĀ;sᇍᇎ拐etĀ;Eᇍᇕqual;抆ĀchᇠህeedsȀ;ESTᇭᇮᇴᇿ扻qual;檰lantEqual;扽ilde;承Tháྌ;我ƀ;esሒሓሣ拑rsetĀ;Eሜም抃qual;抇et»ሓրHRSacfhiorsሾቄ቉ቕ቞ቱቶኟዂወዑORN耻Þ䃞ADE;愢ĀHc቎ቒcy;䐋y;䐦Ābuቚቜ;䀉;䎤ƀaeyብቪቯron;䅤dil;䅢;䐢r;쀀𝔗Āeiቻ኉ǲኀ\0ኇefore;戴a;䎘Ācn኎ኘkSpace;쀀  Space;怉ldeȀ;EFTካኬኲኼ戼qual;扃ullEqual;扅ilde;扈pf;쀀𝕋ipleDot;惛Āctዖዛr;쀀𝒯rok;䅦ૡዷጎጚጦ\0ጬጱ\0\0\0\0\0ጸጽ፷ᎅ\0᏿ᐄᐊᐐĀcrዻጁute耻Ú䃚rĀ;oጇገ憟cir;楉rǣጓ\0጖y;䐎ve;䅬Āiyጞጣrc耻Û䃛;䐣blac;䅰r;쀀𝔘rave耻Ù䃙acr;䅪Ādiፁ፩erĀBPፈ፝Āarፍፐr;䁟acĀekፗፙ;揟et;掵arenthesis;揝onĀ;P፰፱拃lus;抎Āgp፻፿on;䅲f;쀀𝕌ЀADETadps᎕ᎮᎸᏄϨᏒᏗᏳrrowƀ;BDᅐᎠᎤar;椒ownArrow;懅ownArrow;憕quilibrium;楮eeĀ;AᏋᏌ报rrow;憥ownáϳerĀLRᏞᏨeftArrow;憖ightArrow;憗iĀ;lᏹᏺ䏒on;䎥ing;䅮cr;쀀𝒰ilde;䅨ml耻Ü䃜ҀDbcdefosvᐧᐬᐰᐳᐾᒅᒊᒐᒖash;披ar;櫫y;䐒ashĀ;lᐻᐼ抩;櫦Āerᑃᑅ;拁ƀbtyᑌᑐᑺar;怖Ā;iᑏᑕcalȀBLSTᑡᑥᑪᑴar;戣ine;䁼eparator;杘ilde;所ThinSpace;怊r;쀀𝔙pf;쀀𝕍cr;쀀𝒱dash;抪ʀcefosᒧᒬᒱᒶᒼirc;䅴dge;拀r;쀀𝔚pf;쀀𝕎cr;쀀𝒲Ȁfiosᓋᓐᓒᓘr;쀀𝔛;䎞pf;쀀𝕏cr;쀀𝒳ҀAIUacfosuᓱᓵᓹᓽᔄᔏᔔᔚᔠcy;䐯cy;䐇cy;䐮cute耻Ý䃝Āiyᔉᔍrc;䅶;䐫r;쀀𝔜pf;쀀𝕐cr;쀀𝒴ml;䅸ЀHacdefosᔵᔹᔿᕋᕏᕝᕠᕤcy;䐖cute;䅹Āayᕄᕉron;䅽;䐗ot;䅻ǲᕔ\0ᕛoWidtè૙a;䎖r;愨pf;愤cr;쀀𝒵௡ᖃᖊᖐ\0ᖰᖶᖿ\0\0\0\0ᗆᗛᗫᙟ᙭\0ᚕ᚛ᚲᚹ\0ᚾcute耻á䃡reve;䄃̀;Ediuyᖜᖝᖡᖣᖨᖭ戾;쀀∾̳;房rc耻â䃢te肻´̆;䐰lig耻æ䃦Ā;r²ᖺ;쀀𝔞rave耻à䃠ĀepᗊᗖĀfpᗏᗔsym;愵èᗓha;䎱ĀapᗟcĀclᗤᗧr;䄁g;樿ɤᗰ\0\0ᘊʀ;adsvᗺᗻᗿᘁᘇ戧nd;橕;橜lope;橘;橚΀;elmrszᘘᘙᘛᘞᘿᙏᙙ戠;榤e»ᘙsdĀ;aᘥᘦ戡ѡᘰᘲᘴᘶᘸᘺᘼᘾ;榨;榩;榪;榫;榬;榭;榮;榯tĀ;vᙅᙆ戟bĀ;dᙌᙍ抾;榝Āptᙔᙗh;戢»¹arr;捼Āgpᙣᙧon;䄅f;쀀𝕒΀;Eaeiop዁ᙻᙽᚂᚄᚇᚊ;橰cir;橯;扊d;手s;䀧roxĀ;e዁ᚒñᚃing耻å䃥ƀctyᚡᚦᚨr;쀀𝒶;䀪mpĀ;e዁ᚯñʈilde耻ã䃣ml耻ä䃤Āciᛂᛈoninôɲnt;樑ࠀNabcdefiklnoprsu᛭ᛱᜰ᜼ᝃᝈ᝸᝽០៦ᠹᡐᜍ᤽᥈ᥰot;櫭Ācrᛶ᜞kȀcepsᜀᜅᜍᜓong;扌psilon;䏶rime;怵imĀ;e᜚᜛戽q;拍Ŷᜢᜦee;抽edĀ;gᜬᜭ挅e»ᜭrkĀ;t፜᜷brk;掶Āoyᜁᝁ;䐱quo;怞ʀcmprtᝓ᝛ᝡᝤᝨausĀ;eĊĉptyv;榰séᜌnoõēƀahwᝯ᝱ᝳ;䎲;愶een;扬r;쀀𝔟g΀costuvwឍឝឳេ៕៛៞ƀaiuបពរðݠrc;旯p»፱ƀdptឤឨឭot;樀lus;樁imes;樂ɱឹ\0\0ើcup;樆ar;昅riangleĀdu៍្own;施p;斳plus;樄eåᑄåᒭarow;植ƀako៭ᠦᠵĀcn៲ᠣkƀlst៺֫᠂ozenge;槫riangleȀ;dlr᠒᠓᠘᠝斴own;斾eft;旂ight;斸k;搣Ʊᠫ\0ᠳƲᠯ\0ᠱ;斒;斑4;斓ck;斈ĀeoᠾᡍĀ;qᡃᡆ쀀=⃥uiv;쀀≡⃥t;挐Ȁptwxᡙᡞᡧᡬf;쀀𝕓Ā;tᏋᡣom»Ꮜtie;拈؀DHUVbdhmptuvᢅᢖᢪᢻᣗᣛᣬ᣿ᤅᤊᤐᤡȀLRlrᢎᢐᢒᢔ;敗;敔;敖;敓ʀ;DUduᢡᢢᢤᢦᢨ敐;敦;敩;敤;敧ȀLRlrᢳᢵᢷᢹ;敝;敚;敜;教΀;HLRhlrᣊᣋᣍᣏᣑᣓᣕ救;敬;散;敠;敫;敢;敟ox;槉ȀLRlrᣤᣦᣨᣪ;敕;敒;攐;攌ʀ;DUduڽ᣷᣹᣻᣽;敥;敨;攬;攴inus;抟lus;択imes;抠ȀLRlrᤙᤛᤝ᤟;敛;敘;攘;攔΀;HLRhlrᤰᤱᤳᤵᤷ᤻᤹攂;敪;敡;敞;攼;攤;攜Āevģ᥂bar耻¦䂦Ȁceioᥑᥖᥚᥠr;쀀𝒷mi;恏mĀ;e᜚᜜lƀ;bhᥨᥩᥫ䁜;槅sub;柈Ŭᥴ᥾lĀ;e᥹᥺怢t»᥺pƀ;Eeįᦅᦇ;檮Ā;qۜۛೡᦧ\0᧨ᨑᨕᨲ\0ᨷᩐ\0\0᪴\0\0᫁\0\0ᬡᬮ᭍᭒\0᯽\0ᰌƀcpr᦭ᦲ᧝ute;䄇̀;abcdsᦿᧀᧄ᧊᧕᧙戩nd;橄rcup;橉Āau᧏᧒p;橋p;橇ot;橀;쀀∩︀Āeo᧢᧥t;恁îړȀaeiu᧰᧻ᨁᨅǰ᧵\0᧸s;橍on;䄍dil耻ç䃧rc;䄉psĀ;sᨌᨍ橌m;橐ot;䄋ƀdmnᨛᨠᨦil肻¸ƭptyv;榲t脀¢;eᨭᨮ䂢räƲr;쀀𝔠ƀceiᨽᩀᩍy;䑇ckĀ;mᩇᩈ朓ark»ᩈ;䏇r΀;Ecefms᩟᩠ᩢᩫ᪤᪪᪮旋;槃ƀ;elᩩᩪᩭ䋆q;扗eɡᩴ\0\0᪈rrowĀlr᩼᪁eft;憺ight;憻ʀRSacd᪒᪔᪖᪚᪟»ཇ;擈st;抛irc;抚ash;抝nint;樐id;櫯cir;槂ubsĀ;u᪻᪼晣it»᪼ˬ᫇᫔᫺\0ᬊonĀ;eᫍᫎ䀺Ā;qÇÆɭ᫙\0\0᫢aĀ;t᫞᫟䀬;䁀ƀ;fl᫨᫩᫫戁îᅠeĀmx᫱᫶ent»᫩eóɍǧ᫾\0ᬇĀ;dኻᬂot;橭nôɆƀfryᬐᬔᬗ;쀀𝕔oäɔ脀©;sŕᬝr;愗Āaoᬥᬩrr;憵ss;朗Ācuᬲᬷr;쀀𝒸Ābpᬼ᭄Ā;eᭁᭂ櫏;櫑Ā;eᭉᭊ櫐;櫒dot;拯΀delprvw᭠᭬᭷ᮂᮬᯔ᯹arrĀlr᭨᭪;椸;椵ɰ᭲\0\0᭵r;拞c;拟arrĀ;p᭿ᮀ憶;椽̀;bcdosᮏᮐᮖᮡᮥᮨ截rcap;橈Āauᮛᮞp;橆p;橊ot;抍r;橅;쀀∪︀Ȁalrv᮵ᮿᯞᯣrrĀ;mᮼᮽ憷;椼yƀevwᯇᯔᯘqɰᯎ\0\0ᯒreã᭳uã᭵ee;拎edge;拏en耻¤䂤earrowĀlrᯮ᯳eft»ᮀight»ᮽeäᯝĀciᰁᰇoninôǷnt;戱lcty;挭ঀAHabcdefhijlorstuwz᰸᰻᰿ᱝᱩᱵᲊᲞᲬᲷ᳻᳿ᴍᵻᶑᶫᶻ᷆᷍rò΁ar;楥Ȁglrs᱈ᱍ᱒᱔ger;怠eth;愸òᄳhĀ;vᱚᱛ怐»ऊūᱡᱧarow;椏aã̕Āayᱮᱳron;䄏;䐴ƀ;ao̲ᱼᲄĀgrʿᲁr;懊tseq;橷ƀglmᲑᲔᲘ耻°䂰ta;䎴ptyv;榱ĀirᲣᲨsht;楿;쀀𝔡arĀlrᲳᲵ»ࣜ»သʀaegsv᳂͸᳖᳜᳠mƀ;oș᳊᳔ndĀ;ș᳑uit;晦amma;䏝in;拲ƀ;io᳧᳨᳸䃷de脀÷;o᳧ᳰntimes;拇nø᳷cy;䑒cɯᴆ\0\0ᴊrn;挞op;挍ʀlptuwᴘᴝᴢᵉᵕlar;䀤f;쀀𝕕ʀ;emps̋ᴭᴷᴽᵂqĀ;d͒ᴳot;扑inus;戸lus;戔quare;抡blebarwedgåúnƀadhᄮᵝᵧownarrowóᲃarpoonĀlrᵲᵶefôᲴighôᲶŢᵿᶅkaro÷གɯᶊ\0\0ᶎrn;挟op;挌ƀcotᶘᶣᶦĀryᶝᶡ;쀀𝒹;䑕l;槶rok;䄑Ādrᶰᶴot;拱iĀ;fᶺ᠖斿Āah᷀᷃ròЩaòྦangle;榦Āci᷒ᷕy;䑟grarr;柿ऀDacdefglmnopqrstuxḁḉḙḸոḼṉṡṾấắẽỡἪἷὄ὎὚ĀDoḆᴴoôᲉĀcsḎḔute耻é䃩ter;橮ȀaioyḢḧḱḶron;䄛rĀ;cḭḮ扖耻ê䃪lon;払;䑍ot;䄗ĀDrṁṅot;扒;쀀𝔢ƀ;rsṐṑṗ檚ave耻è䃨Ā;dṜṝ檖ot;檘Ȁ;ilsṪṫṲṴ檙nters;揧;愓Ā;dṹṺ檕ot;檗ƀapsẅẉẗcr;䄓tyƀ;svẒẓẕ戅et»ẓpĀ1;ẝẤĳạả;怄;怅怃ĀgsẪẬ;䅋p;怂ĀgpẴẸon;䄙f;쀀𝕖ƀalsỄỎỒrĀ;sỊị拕l;槣us;橱iƀ;lvỚớở䎵on»ớ;䏵ȀcsuvỪỳἋἣĀioữḱrc»Ḯɩỹ\0\0ỻíՈantĀglἂἆtr»ṝess»Ṻƀaeiἒ἖Ἒls;䀽st;扟vĀ;DȵἠD;橸parsl;槥ĀDaἯἳot;打rr;楱ƀcdiἾὁỸr;愯oô͒ĀahὉὋ;䎷耻ð䃰Āmrὓὗl耻ë䃫o;悬ƀcipὡὤὧl;䀡sôծĀeoὬὴctatioîՙnentialåչৡᾒ\0ᾞ\0ᾡᾧ\0\0ῆῌ\0ΐ\0ῦῪ \0 ⁚llingdotseñṄy;䑄male;晀ƀilrᾭᾳ῁lig;耀ﬃɩᾹ\0\0᾽g;耀ﬀig;耀ﬄ;쀀𝔣lig;耀ﬁlig;쀀fjƀaltῙ῜ῡt;晭ig;耀ﬂns;斱of;䆒ǰ΅\0ῳf;쀀𝕗ĀakֿῷĀ;vῼ´拔;櫙artint;樍Āao‌⁕Ācs‑⁒α‚‰‸⁅⁈\0⁐β•‥‧‪‬\0‮耻½䂽;慓耻¼䂼;慕;慙;慛Ƴ‴\0‶;慔;慖ʴ‾⁁\0\0⁃耻¾䂾;慗;慜5;慘ƶ⁌\0⁎;慚;慝8;慞l;恄wn;挢cr;쀀𝒻ࢀEabcdefgijlnorstv₂₉₟₥₰₴⃰⃵⃺⃿℃ℒℸ̗ℾ⅒↞Ā;lٍ₇;檌ƀcmpₐₕ₝ute;䇵maĀ;dₜ᳚䎳;檆reve;䄟Āiy₪₮rc;䄝;䐳ot;䄡Ȁ;lqsؾق₽⃉ƀ;qsؾٌ⃄lanô٥Ȁ;cdl٥⃒⃥⃕c;檩otĀ;o⃜⃝檀Ā;l⃢⃣檂;檄Ā;e⃪⃭쀀⋛︀s;檔r;쀀𝔤Ā;gٳ؛mel;愷cy;䑓Ȁ;Eajٚℌℎℐ;檒;檥;檤ȀEaesℛℝ℩ℴ;扩pĀ;p℣ℤ檊rox»ℤĀ;q℮ℯ檈Ā;q℮ℛim;拧pf;쀀𝕘Āci⅃ⅆr;愊mƀ;el٫ⅎ⅐;檎;檐茀>;cdlqr׮ⅠⅪⅮⅳⅹĀciⅥⅧ;檧r;橺ot;拗Par;榕uest;橼ʀadelsↄⅪ←ٖ↛ǰ↉\0↎proø₞r;楸qĀlqؿ↖lesó₈ií٫Āen↣↭rtneqq;쀀≩︀Å↪ԀAabcefkosy⇄⇇⇱⇵⇺∘∝∯≨≽ròΠȀilmr⇐⇔⇗⇛rsðᒄf»․ilôکĀdr⇠⇤cy;䑊ƀ;cwࣴ⇫⇯ir;楈;憭ar;意irc;䄥ƀalr∁∎∓rtsĀ;u∉∊晥it»∊lip;怦con;抹r;쀀𝔥sĀew∣∩arow;椥arow;椦ʀamopr∺∾≃≞≣rr;懿tht;戻kĀlr≉≓eftarrow;憩ightarrow;憪f;쀀𝕙bar;怕ƀclt≯≴≸r;쀀𝒽asè⇴rok;䄧Ābp⊂⊇ull;恃hen»ᱛૡ⊣\0⊪\0⊸⋅⋎\0⋕⋳\0\0⋸⌢⍧⍢⍿\0⎆⎪⎴cute耻í䃭ƀ;iyݱ⊰⊵rc耻î䃮;䐸Ācx⊼⊿y;䐵cl耻¡䂡ĀfrΟ⋉;쀀𝔦rave耻ì䃬Ȁ;inoܾ⋝⋩⋮Āin⋢⋦nt;樌t;戭fin;槜ta;愩lig;䄳ƀaop⋾⌚⌝ƀcgt⌅⌈⌗r;䄫ƀelpܟ⌏⌓inåގarôܠh;䄱f;抷ed;䆵ʀ;cfotӴ⌬⌱⌽⍁are;愅inĀ;t⌸⌹戞ie;槝doô⌙ʀ;celpݗ⍌⍐⍛⍡al;抺Āgr⍕⍙eróᕣã⍍arhk;樗rod;樼Ȁcgpt⍯⍲⍶⍻y;䑑on;䄯f;쀀𝕚a;䎹uest耻¿䂿Āci⎊⎏r;쀀𝒾nʀ;EdsvӴ⎛⎝⎡ӳ;拹ot;拵Ā;v⎦⎧拴;拳Ā;iݷ⎮lde;䄩ǫ⎸\0⎼cy;䑖l耻ï䃯̀cfmosu⏌⏗⏜⏡⏧⏵Āiy⏑⏕rc;䄵;䐹r;쀀𝔧ath;䈷pf;쀀𝕛ǣ⏬\0⏱r;쀀𝒿rcy;䑘kcy;䑔Ѐacfghjos␋␖␢␧␭␱␵␻ppaĀ;v␓␔䎺;䏰Āey␛␠dil;䄷;䐺r;쀀𝔨reen;䄸cy;䑅cy;䑜pf;쀀𝕜cr;쀀𝓀஀ABEHabcdefghjlmnoprstuv⑰⒁⒆⒍⒑┎┽╚▀♎♞♥♹♽⚚⚲⛘❝❨➋⟀⠁⠒ƀart⑷⑺⑼rò৆òΕail;椛arr;椎Ā;gঔ⒋;檋ar;楢ॣ⒥\0⒪\0⒱\0\0\0\0\0⒵Ⓔ\0ⓆⓈⓍ\0⓹ute;䄺mptyv;榴raîࡌbda;䎻gƀ;dlࢎⓁⓃ;榑åࢎ;檅uo耻«䂫rЀ;bfhlpst࢙ⓞⓦⓩ⓫⓮⓱⓵Ā;f࢝ⓣs;椟s;椝ë≒p;憫l;椹im;楳l;憢ƀ;ae⓿─┄檫il;椙Ā;s┉┊檭;쀀⪭︀ƀabr┕┙┝rr;椌rk;杲Āak┢┬cĀek┨┪;䁻;䁛Āes┱┳;榋lĀdu┹┻;榏;榍Ȁaeuy╆╋╖╘ron;䄾Ādi═╔il;䄼ìࢰâ┩;䐻Ȁcqrs╣╦╭╽a;椶uoĀ;rนᝆĀdu╲╷har;楧shar;楋h;憲ʀ;fgqs▋▌উ◳◿扤tʀahlrt▘▤▷◂◨rrowĀ;t࢙□aé⓶arpoonĀdu▯▴own»њp»०eftarrows;懇ightƀahs◍◖◞rrowĀ;sࣴࢧarpoonó྘quigarro÷⇰hreetimes;拋ƀ;qs▋ও◺lanôবʀ;cdgsব☊☍☝☨c;檨otĀ;o☔☕橿Ā;r☚☛檁;檃Ā;e☢☥쀀⋚︀s;檓ʀadegs☳☹☽♉♋pproøⓆot;拖qĀgq♃♅ôউgtò⒌ôছiíলƀilr♕࣡♚sht;楼;쀀𝔩Ā;Eজ♣;檑š♩♶rĀdu▲♮Ā;l॥♳;楪lk;斄cy;䑙ʀ;achtੈ⚈⚋⚑⚖rò◁orneòᴈard;楫ri;旺Āio⚟⚤dot;䅀ustĀ;a⚬⚭掰che»⚭ȀEaes⚻⚽⛉⛔;扨pĀ;p⛃⛄檉rox»⛄Ā;q⛎⛏檇Ā;q⛎⚻im;拦Ѐabnoptwz⛩⛴⛷✚✯❁❇❐Ānr⛮⛱g;柬r;懽rëࣁgƀlmr⛿✍✔eftĀar০✇ightá৲apsto;柼ightá৽parrowĀlr✥✩efô⓭ight;憬ƀafl✶✹✽r;榅;쀀𝕝us;樭imes;樴š❋❏st;戗áፎƀ;ef❗❘᠀旊nge»❘arĀ;l❤❥䀨t;榓ʀachmt❳❶❼➅➇ròࢨorneòᶌarĀ;d྘➃;業;怎ri;抿̀achiqt➘➝ੀ➢➮➻quo;怹r;쀀𝓁mƀ;egল➪➬;檍;檏Ābu┪➳oĀ;rฟ➹;怚rok;䅂萀<;cdhilqrࠫ⟒☹⟜⟠⟥⟪⟰Āci⟗⟙;檦r;橹reå◲mes;拉arr;楶uest;橻ĀPi⟵⟹ar;榖ƀ;ef⠀भ᠛旃rĀdu⠇⠍shar;楊har;楦Āen⠗⠡rtneqq;쀀≨︀Å⠞܀Dacdefhilnopsu⡀⡅⢂⢎⢓⢠⢥⢨⣚⣢⣤ઃ⣳⤂Dot;戺Ȁclpr⡎⡒⡣⡽r耻¯䂯Āet⡗⡙;時Ā;e⡞⡟朠se»⡟Ā;sျ⡨toȀ;dluျ⡳⡷⡻owîҌefôएðᏑker;斮Āoy⢇⢌mma;権;䐼ash;怔asuredangle»ᘦr;쀀𝔪o;愧ƀcdn⢯⢴⣉ro耻µ䂵Ȁ;acdᑤ⢽⣀⣄sôᚧir;櫰ot肻·Ƶusƀ;bd⣒ᤃ⣓戒Ā;uᴼ⣘;横ţ⣞⣡p;櫛ò−ðઁĀdp⣩⣮els;抧f;쀀𝕞Āct⣸⣽r;쀀𝓂pos»ᖝƀ;lm⤉⤊⤍䎼timap;抸ఀGLRVabcdefghijlmoprstuvw⥂⥓⥾⦉⦘⧚⧩⨕⨚⩘⩝⪃⪕⪤⪨⬄⬇⭄⭿⮮ⰴⱧⱼ⳩Āgt⥇⥋;쀀⋙̸Ā;v⥐௏쀀≫⃒ƀelt⥚⥲⥶ftĀar⥡⥧rrow;懍ightarrow;懎;쀀⋘̸Ā;v⥻ే쀀≪⃒ightarrow;懏ĀDd⦎⦓ash;抯ash;抮ʀbcnpt⦣⦧⦬⦱⧌la»˞ute;䅄g;쀀∠⃒ʀ;Eiop඄⦼⧀⧅⧈;쀀⩰̸d;쀀≋̸s;䅉roø඄urĀ;a⧓⧔普lĀ;s⧓ସǳ⧟\0⧣p肻 ଷmpĀ;e௹ఀʀaeouy⧴⧾⨃⨐⨓ǰ⧹\0⧻;橃on;䅈dil;䅆ngĀ;dൾ⨊ot;쀀⩭̸p;橂;䐽ash;怓΀;Aadqsxஒ⨩⨭⨻⩁⩅⩐rr;懗rĀhr⨳⨶k;椤Ā;oᏲᏰot;쀀≐̸uiöୣĀei⩊⩎ar;椨í஘istĀ;s஠டr;쀀𝔫ȀEest௅⩦⩹⩼ƀ;qs஼⩭௡ƀ;qs஼௅⩴lanô௢ií௪Ā;rஶ⪁»ஷƀAap⪊⪍⪑rò⥱rr;憮ar;櫲ƀ;svྍ⪜ྌĀ;d⪡⪢拼;拺cy;䑚΀AEadest⪷⪺⪾⫂⫅⫶⫹rò⥦;쀀≦̸rr;憚r;急Ȁ;fqs఻⫎⫣⫯tĀar⫔⫙rro÷⫁ightarro÷⪐ƀ;qs఻⪺⫪lanôౕĀ;sౕ⫴»శiíౝĀ;rవ⫾iĀ;eచథiäඐĀpt⬌⬑f;쀀𝕟膀¬;in⬙⬚⬶䂬nȀ;Edvஉ⬤⬨⬮;쀀⋹̸ot;쀀⋵̸ǡஉ⬳⬵;拷;拶iĀ;vಸ⬼ǡಸ⭁⭃;拾;拽ƀaor⭋⭣⭩rȀ;ast୻⭕⭚⭟lleì୻l;쀀⫽⃥;쀀∂̸lint;樔ƀ;ceಒ⭰⭳uåಥĀ;cಘ⭸Ā;eಒ⭽ñಘȀAait⮈⮋⮝⮧rò⦈rrƀ;cw⮔⮕⮙憛;쀀⤳̸;쀀↝̸ghtarrow»⮕riĀ;eೋೖ΀chimpqu⮽⯍⯙⬄୸⯤⯯Ȁ;cerല⯆ഷ⯉uå൅;쀀𝓃ortɭ⬅\0\0⯖ará⭖mĀ;e൮⯟Ā;q൴൳suĀbp⯫⯭å೸åഋƀbcp⯶ⰑⰙȀ;Ees⯿ⰀഢⰄ抄;쀀⫅̸etĀ;eഛⰋqĀ;qണⰀcĀ;eലⰗñസȀ;EesⰢⰣൟⰧ抅;쀀⫆̸etĀ;e൘ⰮqĀ;qൠⰣȀgilrⰽⰿⱅⱇìௗlde耻ñ䃱çృiangleĀlrⱒⱜeftĀ;eచⱚñదightĀ;eೋⱥñ೗Ā;mⱬⱭ䎽ƀ;esⱴⱵⱹ䀣ro;愖p;怇ҀDHadgilrsⲏⲔⲙⲞⲣⲰⲶⳓⳣash;抭arr;椄p;쀀≍⃒ash;抬ĀetⲨⲬ;쀀≥⃒;쀀>⃒nfin;槞ƀAetⲽⳁⳅrr;椂;쀀≤⃒Ā;rⳊⳍ쀀<⃒ie;쀀⊴⃒ĀAtⳘⳜrr;椃rie;쀀⊵⃒im;쀀∼⃒ƀAan⳰⳴ⴂrr;懖rĀhr⳺⳽k;椣Ā;oᏧᏥear;椧ቓ᪕\0\0\0\0\0\0\0\0\0\0\0\0\0ⴭ\0ⴸⵈⵠⵥ⵲ⶄᬇ\0\0ⶍⶫ\0ⷈⷎ\0ⷜ⸙⸫⸾⹃Ācsⴱ᪗ute耻ó䃳ĀiyⴼⵅrĀ;c᪞ⵂ耻ô䃴;䐾ʀabios᪠ⵒⵗǈⵚlac;䅑v;樸old;榼lig;䅓Ācr⵩⵭ir;榿;쀀𝔬ͯ⵹\0\0⵼\0ⶂn;䋛ave耻ò䃲;槁Ābmⶈ෴ar;榵Ȁacitⶕ⶘ⶥⶨrò᪀Āir⶝ⶠr;榾oss;榻nå๒;槀ƀaeiⶱⶵⶹcr;䅍ga;䏉ƀcdnⷀⷅǍron;䎿;榶pf;쀀𝕠ƀaelⷔ⷗ǒr;榷rp;榹΀;adiosvⷪⷫⷮ⸈⸍⸐⸖戨rò᪆Ȁ;efmⷷⷸ⸂⸅橝rĀ;oⷾⷿ愴f»ⷿ耻ª䂪耻º䂺gof;抶r;橖lope;橗;橛ƀclo⸟⸡⸧ò⸁ash耻ø䃸l;折iŬⸯ⸴de耻õ䃵esĀ;aǛ⸺s;樶ml耻ö䃶bar;挽ૡ⹞\0⹽\0⺀⺝\0⺢⺹\0\0⻋ຜ\0⼓\0\0⼫⾼\0⿈rȀ;astЃ⹧⹲຅脀¶;l⹭⹮䂶leìЃɩ⹸\0\0⹻m;櫳;櫽y;䐿rʀcimpt⺋⺏⺓ᡥ⺗nt;䀥od;䀮il;怰enk;怱r;쀀𝔭ƀimo⺨⺰⺴Ā;v⺭⺮䏆;䏕maô੶ne;明ƀ;tv⺿⻀⻈䏀chfork»´;䏖Āau⻏⻟nĀck⻕⻝kĀ;h⇴⻛;愎ö⇴sҀ;abcdemst⻳⻴ᤈ⻹⻽⼄⼆⼊⼎䀫cir;樣ir;樢Āouᵀ⼂;樥;橲n肻±ຝim;樦wo;樧ƀipu⼙⼠⼥ntint;樕f;쀀𝕡nd耻£䂣Ԁ;Eaceinosu່⼿⽁⽄⽇⾁⾉⾒⽾⾶;檳p;檷uå໙Ā;c໎⽌̀;acens່⽙⽟⽦⽨⽾pproø⽃urlyeñ໙ñ໎ƀaes⽯⽶⽺pprox;檹qq;檵im;拨iíໟmeĀ;s⾈ຮ怲ƀEas⽸⾐⽺ð⽵ƀdfp໬⾙⾯ƀals⾠⾥⾪lar;挮ine;挒urf;挓Ā;t໻⾴ï໻rel;抰Āci⿀⿅r;쀀𝓅;䏈ncsp;怈̀fiopsu⿚⋢⿟⿥⿫⿱r;쀀𝔮pf;쀀𝕢rime;恗cr;쀀𝓆ƀaeo⿸〉〓tĀei⿾々rnionóڰnt;樖stĀ;e【】䀿ñἙô༔઀ABHabcdefhilmnoprstux぀けさすムㄎㄫㅇㅢㅲㆎ㈆㈕㈤㈩㉘㉮㉲㊐㊰㊷ƀartぇおがròႳòϝail;検aròᱥar;楤΀cdenqrtとふへみわゔヌĀeuねぱ;쀀∽̱te;䅕iãᅮmptyv;榳gȀ;del࿑らるろ;榒;榥å࿑uo耻»䂻rր;abcfhlpstw࿜ガクシスゼゾダッデナp;極Ā;f࿠ゴs;椠;椳s;椞ë≝ð✮l;楅im;楴l;憣;憝Āaiパフil;椚oĀ;nホボ戶aló༞ƀabrョリヮrò៥rk;杳ĀakンヽcĀekヹ・;䁽;䁝Āes㄂㄄;榌lĀduㄊㄌ;榎;榐Ȁaeuyㄗㄜㄧㄩron;䅙Ādiㄡㄥil;䅗ì࿲âヺ;䑀Ȁclqsㄴㄷㄽㅄa;椷dhar;楩uoĀ;rȎȍh;憳ƀacgㅎㅟངlȀ;ipsླྀㅘㅛႜnåႻarôྩt;断ƀilrㅩဣㅮsht;楽;쀀𝔯ĀaoㅷㆆrĀduㅽㅿ»ѻĀ;l႑ㆄ;楬Ā;vㆋㆌ䏁;䏱ƀgns㆕ㇹㇼht̀ahlrstㆤㆰ㇂㇘㇤㇮rrowĀ;t࿜ㆭaéトarpoonĀduㆻㆿowîㅾp»႒eftĀah㇊㇐rrowó࿪arpoonóՑightarrows;應quigarro÷ニhreetimes;拌g;䋚ingdotseñἲƀahm㈍㈐㈓rò࿪aòՑ;怏oustĀ;a㈞㈟掱che»㈟mid;櫮Ȁabpt㈲㈽㉀㉒Ānr㈷㈺g;柭r;懾rëဃƀafl㉇㉊㉎r;榆;쀀𝕣us;樮imes;樵Āap㉝㉧rĀ;g㉣㉤䀩t;榔olint;樒arò㇣Ȁachq㉻㊀Ⴜ㊅quo;怺r;쀀𝓇Ābu・㊊oĀ;rȔȓƀhir㊗㊛㊠reåㇸmes;拊iȀ;efl㊪ၙᠡ㊫方tri;槎luhar;楨;愞ൡ㋕㋛㋟㌬㌸㍱\0㍺㎤\0\0㏬㏰\0㐨㑈㑚㒭㒱㓊㓱\0㘖\0\0㘳cute;䅛quï➺Ԁ;Eaceinpsyᇭ㋳㋵㋿㌂㌋㌏㌟㌦㌩;檴ǰ㋺\0㋼;檸on;䅡uåᇾĀ;dᇳ㌇il;䅟rc;䅝ƀEas㌖㌘㌛;檶p;檺im;择olint;樓iíሄ;䑁otƀ;be㌴ᵇ㌵担;橦΀Aacmstx㍆㍊㍗㍛㍞㍣㍭rr;懘rĀhr㍐㍒ë∨Ā;oਸ਼਴t耻§䂧i;䀻war;椩mĀin㍩ðnuóñt;朶rĀ;o㍶⁕쀀𝔰Ȁacoy㎂㎆㎑㎠rp;景Āhy㎋㎏cy;䑉;䑈rtɭ㎙\0\0㎜iäᑤaraì⹯耻­䂭Āgm㎨㎴maƀ;fv㎱㎲㎲䏃;䏂Ѐ;deglnprካ㏅㏉㏎㏖㏞㏡㏦ot;橪Ā;q኱ኰĀ;E㏓㏔檞;檠Ā;E㏛㏜檝;檟e;扆lus;樤arr;楲aròᄽȀaeit㏸㐈㐏㐗Āls㏽㐄lsetmé㍪hp;樳parsl;槤Ādlᑣ㐔e;挣Ā;e㐜㐝檪Ā;s㐢㐣檬;쀀⪬︀ƀflp㐮㐳㑂tcy;䑌Ā;b㐸㐹䀯Ā;a㐾㐿槄r;挿f;쀀𝕤aĀdr㑍ЂesĀ;u㑔㑕晠it»㑕ƀcsu㑠㑹㒟Āau㑥㑯pĀ;sᆈ㑫;쀀⊓︀pĀ;sᆴ㑵;쀀⊔︀uĀbp㑿㒏ƀ;esᆗᆜ㒆etĀ;eᆗ㒍ñᆝƀ;esᆨᆭ㒖etĀ;eᆨ㒝ñᆮƀ;afᅻ㒦ְrť㒫ֱ»ᅼaròᅈȀcemt㒹㒾㓂㓅r;쀀𝓈tmîñiì㐕aræᆾĀar㓎㓕rĀ;f㓔ឿ昆Āan㓚㓭ightĀep㓣㓪psiloîỠhé⺯s»⡒ʀbcmnp㓻㕞ሉ㖋㖎Ҁ;Edemnprs㔎㔏㔑㔕㔞㔣㔬㔱㔶抂;櫅ot;檽Ā;dᇚ㔚ot;櫃ult;櫁ĀEe㔨㔪;櫋;把lus;檿arr;楹ƀeiu㔽㕒㕕tƀ;en㔎㕅㕋qĀ;qᇚ㔏eqĀ;q㔫㔨m;櫇Ābp㕚㕜;櫕;櫓c̀;acensᇭ㕬㕲㕹㕻㌦pproø㋺urlyeñᇾñᇳƀaes㖂㖈㌛pproø㌚qñ㌗g;晪ڀ123;Edehlmnps㖩㖬㖯ሜ㖲㖴㗀㗉㗕㗚㗟㗨㗭耻¹䂹耻²䂲耻³䂳;櫆Āos㖹㖼t;檾ub;櫘Ā;dሢ㗅ot;櫄sĀou㗏㗒l;柉b;櫗arr;楻ult;櫂ĀEe㗤㗦;櫌;抋lus;櫀ƀeiu㗴㘉㘌tƀ;enሜ㗼㘂qĀ;qሢ㖲eqĀ;q㗧㗤m;櫈Ābp㘑㘓;櫔;櫖ƀAan㘜㘠㘭rr;懙rĀhr㘦㘨ë∮Ā;oਫ਩war;椪lig耻ß䃟௡㙑㙝㙠ዎ㙳㙹\0㙾㛂\0\0\0\0\0㛛㜃\0㜉㝬\0\0\0㞇ɲ㙖\0\0㙛get;挖;䏄rë๟ƀaey㙦㙫㙰ron;䅥dil;䅣;䑂lrec;挕r;쀀𝔱Ȁeiko㚆㚝㚵㚼ǲ㚋\0㚑eĀ4fኄኁaƀ;sv㚘㚙㚛䎸ym;䏑Ācn㚢㚲kĀas㚨㚮pproø዁im»ኬsðኞĀas㚺㚮ð዁rn耻þ䃾Ǭ̟㛆⋧es膀×;bd㛏㛐㛘䃗Ā;aᤏ㛕r;樱;樰ƀeps㛡㛣㜀á⩍Ȁ;bcf҆㛬㛰㛴ot;挶ir;櫱Ā;o㛹㛼쀀𝕥rk;櫚á㍢rime;怴ƀaip㜏㜒㝤dåቈ΀adempst㜡㝍㝀㝑㝗㝜㝟ngleʀ;dlqr㜰㜱㜶㝀㝂斵own»ᶻeftĀ;e⠀㜾ñम;扜ightĀ;e㊪㝋ñၚot;旬inus;樺lus;樹b;槍ime;樻ezium;揢ƀcht㝲㝽㞁Āry㝷㝻;쀀𝓉;䑆cy;䑛rok;䅧Āio㞋㞎xô᝷headĀlr㞗㞠eftarro÷ࡏightarrow»ཝऀAHabcdfghlmoprstuw㟐㟓㟗㟤㟰㟼㠎㠜㠣㠴㡑㡝㡫㢩㣌㣒㣪㣶ròϭar;楣Ācr㟜㟢ute耻ú䃺òᅐrǣ㟪\0㟭y;䑞ve;䅭Āiy㟵㟺rc耻û䃻;䑃ƀabh㠃㠆㠋ròᎭlac;䅱aòᏃĀir㠓㠘sht;楾;쀀𝔲rave耻ù䃹š㠧㠱rĀlr㠬㠮»ॗ»ႃlk;斀Āct㠹㡍ɯ㠿\0\0㡊rnĀ;e㡅㡆挜r»㡆op;挏ri;旸Āal㡖㡚cr;䅫肻¨͉Āgp㡢㡦on;䅳f;쀀𝕦̀adhlsuᅋ㡸㡽፲㢑㢠ownáᎳarpoonĀlr㢈㢌efô㠭ighô㠯iƀ;hl㢙㢚㢜䏅»ᏺon»㢚parrows;懈ƀcit㢰㣄㣈ɯ㢶\0\0㣁rnĀ;e㢼㢽挝r»㢽op;挎ng;䅯ri;旹cr;쀀𝓊ƀdir㣙㣝㣢ot;拰lde;䅩iĀ;f㜰㣨»᠓Āam㣯㣲rò㢨l耻ü䃼angle;榧ހABDacdeflnoprsz㤜㤟㤩㤭㦵㦸㦽㧟㧤㧨㧳㧹㧽㨁㨠ròϷarĀ;v㤦㤧櫨;櫩asèϡĀnr㤲㤷grt;榜΀eknprst㓣㥆㥋㥒㥝㥤㦖appá␕othinçẖƀhir㓫⻈㥙opô⾵Ā;hᎷ㥢ïㆍĀiu㥩㥭gmá㎳Ābp㥲㦄setneqĀ;q㥽㦀쀀⊊︀;쀀⫋︀setneqĀ;q㦏㦒쀀⊋︀;쀀⫌︀Āhr㦛㦟etá㚜iangleĀlr㦪㦯eft»थight»ၑy;䐲ash»ံƀelr㧄㧒㧗ƀ;beⷪ㧋㧏ar;抻q;扚lip;拮Ābt㧜ᑨaòᑩr;쀀𝔳tré㦮suĀbp㧯㧱»ജ»൙pf;쀀𝕧roð໻tré㦴Ācu㨆㨋r;쀀𝓋Ābp㨐㨘nĀEe㦀㨖»㥾nĀEe㦒㨞»㦐igzag;榚΀cefoprs㨶㨻㩖㩛㩔㩡㩪irc;䅵Ādi㩀㩑Ābg㩅㩉ar;機eĀ;qᗺ㩏;扙erp;愘r;쀀𝔴pf;쀀𝕨Ā;eᑹ㩦atèᑹcr;쀀𝓌ૣណ㪇\0㪋\0㪐㪛\0\0㪝㪨㪫㪯\0\0㫃㫎\0㫘ៜ៟tré៑r;쀀𝔵ĀAa㪔㪗ròσrò৶;䎾ĀAa㪡㪤ròθrò৫að✓is;拻ƀdptឤ㪵㪾Āfl㪺ឩ;쀀𝕩imåឲĀAa㫇㫊ròώròਁĀcq㫒ីr;쀀𝓍Āpt៖㫜ré។Ѐacefiosu㫰㫽㬈㬌㬑㬕㬛㬡cĀuy㫶㫻te耻ý䃽;䑏Āiy㬂㬆rc;䅷;䑋n耻¥䂥r;쀀𝔶cy;䑗pf;쀀𝕪cr;쀀𝓎Ācm㬦㬩y;䑎l耻ÿ䃿Ԁacdefhiosw㭂㭈㭔㭘㭤㭩㭭㭴㭺㮀cute;䅺Āay㭍㭒ron;䅾;䐷ot;䅼Āet㭝㭡træᕟa;䎶r;쀀𝔷cy;䐶grarr;懝pf;쀀𝕫cr;쀀𝓏Ājn㮅㮇;怍j;怌'.split("")).map(e => e.charCodeAt(0))),
  el = new Map([
   [0, 65533],
   [128, 8364],
   [130, 8218],
   [131, 402],
   [132, 8222],
   [133, 8230],
   [134, 8224],
   [135, 8225],
   [136, 710],
   [137, 8240],
   [138, 352],
   [139, 8249],
   [140, 338],
   [142, 381],
   [145, 8216],
   [146, 8217],
   [147, 8220],
   [148, 8221],
   [149, 8226],
   [150, 8211],
   [151, 8212],
   [152, 732],
   [153, 8482],
   [154, 353],
   [155, 8250],
   [156, 339],
   [158, 382],
   [159, 376]
  ]);

 function eT(e) {
  return e >= I.ZERO && e <= I.NINE
 }
 N = String.fromCodePoint, (a = I || (I = {}))[a.NUM = 35] = "NUM", a[a.SEMI = 59] = "SEMI", a[a.EQUALS = 61] = "EQUALS", a[a.ZERO = 48] = "ZERO", a[a.NINE = 57] = "NINE", a[a.LOWER_A = 97] = "LOWER_A", a[a.LOWER_F = 102] = "LOWER_F", a[a.LOWER_X = 120] = "LOWER_X", a[a.LOWER_Z = 122] = "LOWER_Z", a[a.UPPER_A = 65] = "UPPER_A", a[a.UPPER_F = 70] = "UPPER_F", a[a.UPPER_Z = 90] = "UPPER_Z", (i = C || (C = {}))[i.VALUE_LENGTH = 49152] = "VALUE_LENGTH", i[i.BRANCH_LENGTH = 16256] = "BRANCH_LENGTH", i[i.JUMP_TABLE = 127] = "JUMP_TABLE", (n = S || (S = {}))[n.EntityStart = 0] = "EntityStart", n[n.NumericStart = 1] = "NumericStart", n[n.NumericDecimal = 2] = "NumericDecimal", n[n.NumericHex = 3] = "NumericHex", n[n.NamedEntity = 4] = "NamedEntity", (o = f || (f = {}))[o.Legacy = 0] = "Legacy", o[o.Strict = 1] = "Strict", o[o.Attribute = 2] = "Attribute";
 class eh {
  constructor(e, t, s) {
   this.decodeTree = e, this.emitCodePoint = t, this.errors = s, this.state = S.EntityStart, this.consumed = 1, this.result = 0, this.treeIndex = 0, this.excess = 1, this.decodeMode = f.Strict
  }
  startEntity(e) {
   this.decodeMode = e, this.state = S.EntityStart, this.result = 0, this.treeIndex = 0, this.excess = 1, this.consumed = 1
  }
  write(e, t) {
   switch (this.state) {
    case S.EntityStart:
     if (e.charCodeAt(t) === I.NUM) return this.state = S.NumericStart, this.consumed += 1, this.stateNumericStart(e, t + 1);
     return this.state = S.NamedEntity, this.stateNamedEntity(e, t);
    case S.NumericStart:
     return this.stateNumericStart(e, t);
    case S.NumericDecimal:
     return this.stateNumericDecimal(e, t);
    case S.NumericHex:
     return this.stateNumericHex(e, t);
    case S.NamedEntity:
     return this.stateNamedEntity(e, t)
   }
  }
  stateNumericStart(e, t) {
   return t >= e.length ? -1 : (32 | e.charCodeAt(t)) === I.LOWER_X ? (this.state = S.NumericHex, this.consumed += 1, this.stateNumericHex(e, t + 1)) : (this.state = S.NumericDecimal, this.stateNumericDecimal(e, t))
  }
  addToNumericResult(e, t, s, r) {
   if (t !== s) {
    let a = s - t;
    this.result = this.result * Math.pow(r, a) + Number.parseInt(e.substr(t, a), r), this.consumed += a
   }
  }
  stateNumericHex(e, t) {
   let s = t;
   for (; t < e.length;) {
    var r;
    let a = e.charCodeAt(t);
    if (!eT(a) && (!((r = a) >= I.UPPER_A) || !(r <= I.UPPER_F)) && (!(r >= I.LOWER_A) || !(r <= I.LOWER_F))) return this.addToNumericResult(e, s, t, 16), this.emitNumericEntity(a, 3);
    t += 1
   }
   return this.addToNumericResult(e, s, t, 16), -1
  }
  stateNumericDecimal(e, t) {
   let s = t;
   for (; t < e.length;) {
    let r = e.charCodeAt(t);
    if (!eT(r)) return this.addToNumericResult(e, s, t, 10), this.emitNumericEntity(r, 2);
    t += 1
   }
   return this.addToNumericResult(e, s, t, 10), -1
  }
  emitNumericEntity(e, t) {
   var s, r, a;
   if (this.consumed <= t) return null == (s = this.errors) || s.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
   if (e === I.SEMI) this.consumed += 1;
   else if (this.decodeMode === f.Strict) return 0;
   return this.emitCodePoint((r = this.result) >= 55296 && r <= 57343 || r > 1114111 ? 65533 : null != (a = el.get(r)) ? a : r, this.consumed), this.errors && (e !== I.SEMI && this.errors.missingSemicolonAfterCharacterReference(), this.errors.validateNumericCharacterReference(this.result)), this.consumed
  }
  stateNamedEntity(e, t) {
   let {
    decodeTree: s
   } = this, r = s[this.treeIndex], a = (r & C.VALUE_LENGTH) >> 14;
   for (; t < e.length; t++, this.excess++) {
    let i = e.charCodeAt(t);
    if (this.treeIndex = function(e, t, s, r) {
      let a = (t & C.BRANCH_LENGTH) >> 7,
       i = t & C.JUMP_TABLE;
      if (0 === a) return 0 !== i && r === i ? s : -1;
      if (i) {
       let t = r - i;
       return t < 0 || t >= a ? -1 : e[s + t] - 1
      }
      let n = s,
       o = n + a - 1;
      for (; n <= o;) {
       let t = n + o >>> 1,
        s = e[t];
       if (s < r) n = t + 1;
       else {
        if (!(s > r)) return e[t + a];
        o = t - 1
       }
      }
      return -1
     }(s, r, this.treeIndex + Math.max(1, a), i), this.treeIndex < 0) return 0 === this.result || this.decodeMode === f.Attribute && (0 === a || function(e) {
     var t;
     return e === I.EQUALS || (t = e) >= I.UPPER_A && t <= I.UPPER_Z || t >= I.LOWER_A && t <= I.LOWER_Z || eT(t)
    }(i)) ? 0 : this.emitNotTerminatedNamedEntity();
    if (0 != (a = ((r = s[this.treeIndex]) & C.VALUE_LENGTH) >> 14)) {
     if (i === I.SEMI) return this.emitNamedEntityData(this.treeIndex, a, this.consumed + this.excess);
     this.decodeMode !== f.Strict && (this.result = this.treeIndex, this.consumed += this.excess, this.excess = 0)
    }
   }
   return -1
  }
  emitNotTerminatedNamedEntity() {
   var e;
   let {
    result: t,
    decodeTree: s
   } = this, r = (s[t] & C.VALUE_LENGTH) >> 14;
   return this.emitNamedEntityData(t, r, this.consumed), null == (e = this.errors) || e.missingSemicolonAfterCharacterReference(), this.consumed
  }
  emitNamedEntityData(e, t, s) {
   let {
    decodeTree: r
   } = this;
   return this.emitCodePoint(1 === t ? r[e] & ~C.VALUE_LENGTH : r[e + 1], s), 3 === t && this.emitCodePoint(r[e + 2], s), s
  }
  end() {
   var e;
   switch (this.state) {
    case S.NamedEntity:
     return 0 !== this.result && (this.decodeMode !== f.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
    case S.NumericDecimal:
     return this.emitNumericEntity(0, 2);
    case S.NumericHex:
     return this.emitNumericEntity(0, 3);
    case S.NumericStart:
     return null == (e = this.errors) || e.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
    case S.EntityStart:
     return 0
   }
  }
 }(c = D || (D = {})).HTML = "http://www.w3.org/1999/xhtml", c.MATHML = "http://www.w3.org/1998/Math/MathML", c.SVG = "http://www.w3.org/2000/svg", c.XLINK = "http://www.w3.org/1999/xlink", c.XML = "http://www.w3.org/XML/1998/namespace", c.XMLNS = "http://www.w3.org/2000/xmlns/", (E = O || (O = {})).TYPE = "type", E.ACTION = "action", E.ENCODING = "encoding", E.PROMPT = "prompt", E.NAME = "name", E.COLOR = "color", E.FACE = "face", E.SIZE = "size", (l = R || (R = {})).NO_QUIRKS = "no-quirks", l.QUIRKS = "quirks", l.LIMITED_QUIRKS = "limited-quirks", (T = g || (g = {})).A = "a", T.ADDRESS = "address", T.ANNOTATION_XML = "annotation-xml", T.APPLET = "applet", T.AREA = "area", T.ARTICLE = "article", T.ASIDE = "aside", T.B = "b", T.BASE = "base", T.BASEFONT = "basefont", T.BGSOUND = "bgsound", T.BIG = "big", T.BLOCKQUOTE = "blockquote", T.BODY = "body", T.BR = "br", T.BUTTON = "button", T.CAPTION = "caption", T.CENTER = "center", T.CODE = "code", T.COL = "col", T.COLGROUP = "colgroup", T.DD = "dd", T.DESC = "desc", T.DETAILS = "details", T.DIALOG = "dialog", T.DIR = "dir", T.DIV = "div", T.DL = "dl", T.DT = "dt", T.EM = "em", T.EMBED = "embed", T.FIELDSET = "fieldset", T.FIGCAPTION = "figcaption", T.FIGURE = "figure", T.FONT = "font", T.FOOTER = "footer", T.FOREIGN_OBJECT = "foreignObject", T.FORM = "form", T.FRAME = "frame", T.FRAMESET = "frameset", T.H1 = "h1", T.H2 = "h2", T.H3 = "h3", T.H4 = "h4", T.H5 = "h5", T.H6 = "h6", T.HEAD = "head", T.HEADER = "header", T.HGROUP = "hgroup", T.HR = "hr", T.HTML = "html", T.I = "i", T.IMG = "img", T.IMAGE = "image", T.INPUT = "input", T.IFRAME = "iframe", T.KEYGEN = "keygen", T.LABEL = "label", T.LI = "li", T.LINK = "link", T.LISTING = "listing", T.MAIN = "main", T.MALIGNMARK = "malignmark", T.MARQUEE = "marquee", T.MATH = "math", T.MENU = "menu", T.META = "meta", T.MGLYPH = "mglyph", T.MI = "mi", T.MO = "mo", T.MN = "mn", T.MS = "ms", T.MTEXT = "mtext", T.NAV = "nav", T.NOBR = "nobr", T.NOFRAMES = "noframes", T.NOEMBED = "noembed", T.NOSCRIPT = "noscript", T.OBJECT = "object", T.OL = "ol", T.OPTGROUP = "optgroup", T.OPTION = "option", T.P = "p", T.PARAM = "param", T.PLAINTEXT = "plaintext", T.PRE = "pre", T.RB = "rb", T.RP = "rp", T.RT = "rt", T.RTC = "rtc", T.RUBY = "ruby", T.S = "s", T.SCRIPT = "script", T.SEARCH = "search", T.SECTION = "section", T.SELECT = "select", T.SOURCE = "source", T.SMALL = "small", T.SPAN = "span", T.STRIKE = "strike", T.STRONG = "strong", T.STYLE = "style", T.SUB = "sub", T.SUMMARY = "summary", T.SUP = "sup", T.TABLE = "table", T.TBODY = "tbody", T.TEMPLATE = "template", T.TEXTAREA = "textarea", T.TFOOT = "tfoot", T.TD = "td", T.TH = "th", T.THEAD = "thead", T.TITLE = "title", T.TR = "tr", T.TRACK = "track", T.TT = "tt", T.U = "u", T.UL = "ul", T.SVG = "svg", T.VAR = "var", T.WBR = "wbr", T.XMP = "xmp", (h = L || (L = {}))[h.UNKNOWN = 0] = "UNKNOWN", h[h.A = 1] = "A", h[h.ADDRESS = 2] = "ADDRESS", h[h.ANNOTATION_XML = 3] = "ANNOTATION_XML", h[h.APPLET = 4] = "APPLET", h[h.AREA = 5] = "AREA", h[h.ARTICLE = 6] = "ARTICLE", h[h.ASIDE = 7] = "ASIDE", h[h.B = 8] = "B", h[h.BASE = 9] = "BASE", h[h.BASEFONT = 10] = "BASEFONT", h[h.BGSOUND = 11] = "BGSOUND", h[h.BIG = 12] = "BIG", h[h.BLOCKQUOTE = 13] = "BLOCKQUOTE", h[h.BODY = 14] = "BODY", h[h.BR = 15] = "BR", h[h.BUTTON = 16] = "BUTTON", h[h.CAPTION = 17] = "CAPTION", h[h.CENTER = 18] = "CENTER", h[h.CODE = 19] = "CODE", h[h.COL = 20] = "COL", h[h.COLGROUP = 21] = "COLGROUP", h[h.DD = 22] = "DD", h[h.DESC = 23] = "DESC", h[h.DETAILS = 24] = "DETAILS", h[h.DIALOG = 25] = "DIALOG", h[h.DIR = 26] = "DIR", h[h.DIV = 27] = "DIV", h[h.DL = 28] = "DL", h[h.DT = 29] = "DT", h[h.EM = 30] = "EM", h[h.EMBED = 31] = "EMBED", h[h.FIELDSET = 32] = "FIELDSET", h[h.FIGCAPTION = 33] = "FIGCAPTION", h[h.FIGURE = 34] = "FIGURE", h[h.FONT = 35] = "FONT", h[h.FOOTER = 36] = "FOOTER", h[h.FOREIGN_OBJECT = 37] = "FOREIGN_OBJECT", h[h.FORM = 38] = "FORM", h[h.FRAME = 39] = "FRAME", h[h.FRAMESET = 40] = "FRAMESET", h[h.H1 = 41] = "H1", h[h.H2 = 42] = "H2", h[h.H3 = 43] = "H3", h[h.H4 = 44] = "H4", h[h.H5 = 45] = "H5", h[h.H6 = 46] = "H6", h[h.HEAD = 47] = "HEAD", h[h.HEADER = 48] = "HEADER", h[h.HGROUP = 49] = "HGROUP", h[h.HR = 50] = "HR", h[h.HTML = 51] = "HTML", h[h.I = 52] = "I", h[h.IMG = 53] = "IMG", h[h.IMAGE = 54] = "IMAGE", h[h.INPUT = 55] = "INPUT", h[h.IFRAME = 56] = "IFRAME", h[h.KEYGEN = 57] = "KEYGEN", h[h.LABEL = 58] = "LABEL", h[h.LI = 59] = "LI", h[h.LINK = 60] = "LINK", h[h.LISTING = 61] = "LISTING", h[h.MAIN = 62] = "MAIN", h[h.MALIGNMARK = 63] = "MALIGNMARK", h[h.MARQUEE = 64] = "MARQUEE", h[h.MATH = 65] = "MATH", h[h.MENU = 66] = "MENU", h[h.META = 67] = "META", h[h.MGLYPH = 68] = "MGLYPH", h[h.MI = 69] = "MI", h[h.MO = 70] = "MO", h[h.MN = 71] = "MN", h[h.MS = 72] = "MS", h[h.MTEXT = 73] = "MTEXT", h[h.NAV = 74] = "NAV", h[h.NOBR = 75] = "NOBR", h[h.NOFRAMES = 76] = "NOFRAMES", h[h.NOEMBED = 77] = "NOEMBED", h[h.NOSCRIPT = 78] = "NOSCRIPT", h[h.OBJECT = 79] = "OBJECT", h[h.OL = 80] = "OL", h[h.OPTGROUP = 81] = "OPTGROUP", h[h.OPTION = 82] = "OPTION", h[h.P = 83] = "P", h[h.PARAM = 84] = "PARAM", h[h.PLAINTEXT = 85] = "PLAINTEXT", h[h.PRE = 86] = "PRE", h[h.RB = 87] = "RB", h[h.RP = 88] = "RP", h[h.RT = 89] = "RT", h[h.RTC = 90] = "RTC", h[h.RUBY = 91] = "RUBY", h[h.S = 92] = "S", h[h.SCRIPT = 93] = "SCRIPT", h[h.SEARCH = 94] = "SEARCH", h[h.SECTION = 95] = "SECTION", h[h.SELECT = 96] = "SELECT", h[h.SOURCE = 97] = "SOURCE", h[h.SMALL = 98] = "SMALL", h[h.SPAN = 99] = "SPAN", h[h.STRIKE = 100] = "STRIKE", h[h.STRONG = 101] = "STRONG", h[h.STYLE = 102] = "STYLE", h[h.SUB = 103] = "SUB", h[h.SUMMARY = 104] = "SUMMARY", h[h.SUP = 105] = "SUP", h[h.TABLE = 106] = "TABLE", h[h.TBODY = 107] = "TBODY", h[h.TEMPLATE = 108] = "TEMPLATE", h[h.TEXTAREA = 109] = "TEXTAREA", h[h.TFOOT = 110] = "TFOOT", h[h.TD = 111] = "TD", h[h.TH = 112] = "TH", h[h.THEAD = 113] = "THEAD", h[h.TITLE = 114] = "TITLE", h[h.TR = 115] = "TR", h[h.TRACK = 116] = "TRACK", h[h.TT = 117] = "TT", h[h.U = 118] = "U", h[h.UL = 119] = "UL", h[h.SVG = 120] = "SVG", h[h.VAR = 121] = "VAR", h[h.WBR = 122] = "WBR", h[h.XMP = 123] = "XMP";
 let e_ = new Map([
  [g.A, L.A],
  [g.ADDRESS, L.ADDRESS],
  [g.ANNOTATION_XML, L.ANNOTATION_XML],
  [g.APPLET, L.APPLET],
  [g.AREA, L.AREA],
  [g.ARTICLE, L.ARTICLE],
  [g.ASIDE, L.ASIDE],
  [g.B, L.B],
  [g.BASE, L.BASE],
  [g.BASEFONT, L.BASEFONT],
  [g.BGSOUND, L.BGSOUND],
  [g.BIG, L.BIG],
  [g.BLOCKQUOTE, L.BLOCKQUOTE],
  [g.BODY, L.BODY],
  [g.BR, L.BR],
  [g.BUTTON, L.BUTTON],
  [g.CAPTION, L.CAPTION],
  [g.CENTER, L.CENTER],
  [g.CODE, L.CODE],
  [g.COL, L.COL],
  [g.COLGROUP, L.COLGROUP],
  [g.DD, L.DD],
  [g.DESC, L.DESC],
  [g.DETAILS, L.DETAILS],
  [g.DIALOG, L.DIALOG],
  [g.DIR, L.DIR],
  [g.DIV, L.DIV],
  [g.DL, L.DL],
  [g.DT, L.DT],
  [g.EM, L.EM],
  [g.EMBED, L.EMBED],
  [g.FIELDSET, L.FIELDSET],
  [g.FIGCAPTION, L.FIGCAPTION],
  [g.FIGURE, L.FIGURE],
  [g.FONT, L.FONT],
  [g.FOOTER, L.FOOTER],
  [g.FOREIGN_OBJECT, L.FOREIGN_OBJECT],
  [g.FORM, L.FORM],
  [g.FRAME, L.FRAME],
  [g.FRAMESET, L.FRAMESET],
  [g.H1, L.H1],
  [g.H2, L.H2],
  [g.H3, L.H3],
  [g.H4, L.H4],
  [g.H5, L.H5],
  [g.H6, L.H6],
  [g.HEAD, L.HEAD],
  [g.HEADER, L.HEADER],
  [g.HGROUP, L.HGROUP],
  [g.HR, L.HR],
  [g.HTML, L.HTML],
  [g.I, L.I],
  [g.IMG, L.IMG],
  [g.IMAGE, L.IMAGE],
  [g.INPUT, L.INPUT],
  [g.IFRAME, L.IFRAME],
  [g.KEYGEN, L.KEYGEN],
  [g.LABEL, L.LABEL],
  [g.LI, L.LI],
  [g.LINK, L.LINK],
  [g.LISTING, L.LISTING],
  [g.MAIN, L.MAIN],
  [g.MALIGNMARK, L.MALIGNMARK],
  [g.MARQUEE, L.MARQUEE],
  [g.MATH, L.MATH],
  [g.MENU, L.MENU],
  [g.META, L.META],
  [g.MGLYPH, L.MGLYPH],
  [g.MI, L.MI],
  [g.MO, L.MO],
  [g.MN, L.MN],
  [g.MS, L.MS],
  [g.MTEXT, L.MTEXT],
  [g.NAV, L.NAV],
  [g.NOBR, L.NOBR],
  [g.NOFRAMES, L.NOFRAMES],
  [g.NOEMBED, L.NOEMBED],
  [g.NOSCRIPT, L.NOSCRIPT],
  [g.OBJECT, L.OBJECT],
  [g.OL, L.OL],
  [g.OPTGROUP, L.OPTGROUP],
  [g.OPTION, L.OPTION],
  [g.P, L.P],
  [g.PARAM, L.PARAM],
  [g.PLAINTEXT, L.PLAINTEXT],
  [g.PRE, L.PRE],
  [g.RB, L.RB],
  [g.RP, L.RP],
  [g.RT, L.RT],
  [g.RTC, L.RTC],
  [g.RUBY, L.RUBY],
  [g.S, L.S],
  [g.SCRIPT, L.SCRIPT],
  [g.SEARCH, L.SEARCH],
  [g.SECTION, L.SECTION],
  [g.SELECT, L.SELECT],
  [g.SOURCE, L.SOURCE],
  [g.SMALL, L.SMALL],
  [g.SPAN, L.SPAN],
  [g.STRIKE, L.STRIKE],
  [g.STRONG, L.STRONG],
  [g.STYLE, L.STYLE],
  [g.SUB, L.SUB],
  [g.SUMMARY, L.SUMMARY],
  [g.SUP, L.SUP],
  [g.TABLE, L.TABLE],
  [g.TBODY, L.TBODY],
  [g.TEMPLATE, L.TEMPLATE],
  [g.TEXTAREA, L.TEXTAREA],
  [g.TFOOT, L.TFOOT],
  [g.TD, L.TD],
  [g.TH, L.TH],
  [g.THEAD, L.THEAD],
  [g.TITLE, L.TITLE],
  [g.TR, L.TR],
  [g.TRACK, L.TRACK],
  [g.TT, L.TT],
  [g.U, L.U],
  [g.UL, L.UL],
  [g.SVG, L.SVG],
  [g.VAR, L.VAR],
  [g.WBR, L.WBR],
  [g.XMP, L.XMP]
 ]);

 function ed(e) {
  var t;
  return null != (t = e_.get(e)) ? t : L.UNKNOWN
 }
 let em = L,
  eA = {
   [D.HTML]: new Set([em.ADDRESS, em.APPLET, em.AREA, em.ARTICLE, em.ASIDE, em.BASE, em.BASEFONT, em.BGSOUND, em.BLOCKQUOTE, em.BODY, em.BR, em.BUTTON, em.CAPTION, em.CENTER, em.COL, em.COLGROUP, em.DD, em.DETAILS, em.DIR, em.DIV, em.DL, em.DT, em.EMBED, em.FIELDSET, em.FIGCAPTION, em.FIGURE, em.FOOTER, em.FORM, em.FRAME, em.FRAMESET, em.H1, em.H2, em.H3, em.H4, em.H5, em.H6, em.HEAD, em.HEADER, em.HGROUP, em.HR, em.HTML, em.IFRAME, em.IMG, em.INPUT, em.LI, em.LINK, em.LISTING, em.MAIN, em.MARQUEE, em.MENU, em.META, em.NAV, em.NOEMBED, em.NOFRAMES, em.NOSCRIPT, em.OBJECT, em.OL, em.P, em.PARAM, em.PLAINTEXT, em.PRE, em.SCRIPT, em.SECTION, em.SELECT, em.SOURCE, em.STYLE, em.SUMMARY, em.TABLE, em.TBODY, em.TD, em.TEMPLATE, em.TEXTAREA, em.TFOOT, em.TH, em.THEAD, em.TITLE, em.TR, em.TRACK, em.UL, em.WBR, em.XMP]),
   [D.MATHML]: new Set([em.MI, em.MO, em.MN, em.MS, em.MTEXT, em.ANNOTATION_XML]),
   [D.SVG]: new Set([em.TITLE, em.FOREIGN_OBJECT, em.DESC]),
   [D.XLINK]: new Set,
   [D.XML]: new Set,
   [D.XMLNS]: new Set
  },
  ep = new Set([em.H1, em.H2, em.H3, em.H4, em.H5, em.H6]);
 g.STYLE, g.SCRIPT, g.XMP, g.IFRAME, g.NOEMBED, g.NOFRAMES, g.PLAINTEXT, e.s(["ATTRS", 0, O, "DOCUMENT_MODE", 0, R, "NS", 0, D, "NUMBERED_HEADERS", 0, ep, "SPECIAL_ELEMENTS", 0, eA, "TAG_ID", 0, L, "TAG_NAMES", 0, g, "getTagID", 0, ed], 310591), (_ = k || (k = {}))[_.DATA = 0] = "DATA", _[_.RCDATA = 1] = "RCDATA", _[_.RAWTEXT = 2] = "RAWTEXT", _[_.SCRIPT_DATA = 3] = "SCRIPT_DATA", _[_.PLAINTEXT = 4] = "PLAINTEXT", _[_.TAG_OPEN = 5] = "TAG_OPEN", _[_.END_TAG_OPEN = 6] = "END_TAG_OPEN", _[_.TAG_NAME = 7] = "TAG_NAME", _[_.RCDATA_LESS_THAN_SIGN = 8] = "RCDATA_LESS_THAN_SIGN", _[_.RCDATA_END_TAG_OPEN = 9] = "RCDATA_END_TAG_OPEN", _[_.RCDATA_END_TAG_NAME = 10] = "RCDATA_END_TAG_NAME", _[_.RAWTEXT_LESS_THAN_SIGN = 11] = "RAWTEXT_LESS_THAN_SIGN", _[_.RAWTEXT_END_TAG_OPEN = 12] = "RAWTEXT_END_TAG_OPEN", _[_.RAWTEXT_END_TAG_NAME = 13] = "RAWTEXT_END_TAG_NAME", _[_.SCRIPT_DATA_LESS_THAN_SIGN = 14] = "SCRIPT_DATA_LESS_THAN_SIGN", _[_.SCRIPT_DATA_END_TAG_OPEN = 15] = "SCRIPT_DATA_END_TAG_OPEN", _[_.SCRIPT_DATA_END_TAG_NAME = 16] = "SCRIPT_DATA_END_TAG_NAME", _[_.SCRIPT_DATA_ESCAPE_START = 17] = "SCRIPT_DATA_ESCAPE_START", _[_.SCRIPT_DATA_ESCAPE_START_DASH = 18] = "SCRIPT_DATA_ESCAPE_START_DASH", _[_.SCRIPT_DATA_ESCAPED = 19] = "SCRIPT_DATA_ESCAPED", _[_.SCRIPT_DATA_ESCAPED_DASH = 20] = "SCRIPT_DATA_ESCAPED_DASH", _[_.SCRIPT_DATA_ESCAPED_DASH_DASH = 21] = "SCRIPT_DATA_ESCAPED_DASH_DASH", _[_.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN = 22] = "SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN", _[_.SCRIPT_DATA_ESCAPED_END_TAG_OPEN = 23] = "SCRIPT_DATA_ESCAPED_END_TAG_OPEN", _[_.SCRIPT_DATA_ESCAPED_END_TAG_NAME = 24] = "SCRIPT_DATA_ESCAPED_END_TAG_NAME", _[_.SCRIPT_DATA_DOUBLE_ESCAPE_START = 25] = "SCRIPT_DATA_DOUBLE_ESCAPE_START", _[_.SCRIPT_DATA_DOUBLE_ESCAPED = 26] = "SCRIPT_DATA_DOUBLE_ESCAPED", _[_.SCRIPT_DATA_DOUBLE_ESCAPED_DASH = 27] = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH", _[_.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH = 28] = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH", _[_.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN = 29] = "SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN", _[_.SCRIPT_DATA_DOUBLE_ESCAPE_END = 30] = "SCRIPT_DATA_DOUBLE_ESCAPE_END", _[_.BEFORE_ATTRIBUTE_NAME = 31] = "BEFORE_ATTRIBUTE_NAME", _[_.ATTRIBUTE_NAME = 32] = "ATTRIBUTE_NAME", _[_.AFTER_ATTRIBUTE_NAME = 33] = "AFTER_ATTRIBUTE_NAME", _[_.BEFORE_ATTRIBUTE_VALUE = 34] = "BEFORE_ATTRIBUTE_VALUE", _[_.ATTRIBUTE_VALUE_DOUBLE_QUOTED = 35] = "ATTRIBUTE_VALUE_DOUBLE_QUOTED", _[_.ATTRIBUTE_VALUE_SINGLE_QUOTED = 36] = "ATTRIBUTE_VALUE_SINGLE_QUOTED", _[_.ATTRIBUTE_VALUE_UNQUOTED = 37] = "ATTRIBUTE_VALUE_UNQUOTED", _[_.AFTER_ATTRIBUTE_VALUE_QUOTED = 38] = "AFTER_ATTRIBUTE_VALUE_QUOTED", _[_.SELF_CLOSING_START_TAG = 39] = "SELF_CLOSING_START_TAG", _[_.BOGUS_COMMENT = 40] = "BOGUS_COMMENT", _[_.MARKUP_DECLARATION_OPEN = 41] = "MARKUP_DECLARATION_OPEN", _[_.COMMENT_START = 42] = "COMMENT_START", _[_.COMMENT_START_DASH = 43] = "COMMENT_START_DASH", _[_.COMMENT = 44] = "COMMENT", _[_.COMMENT_LESS_THAN_SIGN = 45] = "COMMENT_LESS_THAN_SIGN", _[_.COMMENT_LESS_THAN_SIGN_BANG = 46] = "COMMENT_LESS_THAN_SIGN_BANG", _[_.COMMENT_LESS_THAN_SIGN_BANG_DASH = 47] = "COMMENT_LESS_THAN_SIGN_BANG_DASH", _[_.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH = 48] = "COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH", _[_.COMMENT_END_DASH = 49] = "COMMENT_END_DASH", _[_.COMMENT_END = 50] = "COMMENT_END", _[_.COMMENT_END_BANG = 51] = "COMMENT_END_BANG", _[_.DOCTYPE = 52] = "DOCTYPE", _[_.BEFORE_DOCTYPE_NAME = 53] = "BEFORE_DOCTYPE_NAME", _[_.DOCTYPE_NAME = 54] = "DOCTYPE_NAME", _[_.AFTER_DOCTYPE_NAME = 55] = "AFTER_DOCTYPE_NAME", _[_.AFTER_DOCTYPE_PUBLIC_KEYWORD = 56] = "AFTER_DOCTYPE_PUBLIC_KEYWORD", _[_.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER = 57] = "BEFORE_DOCTYPE_PUBLIC_IDENTIFIER", _[_.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED = 58] = "DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED", _[_.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED = 59] = "DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED", _[_.AFTER_DOCTYPE_PUBLIC_IDENTIFIER = 60] = "AFTER_DOCTYPE_PUBLIC_IDENTIFIER", _[_.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS = 61] = "BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS", _[_.AFTER_DOCTYPE_SYSTEM_KEYWORD = 62] = "AFTER_DOCTYPE_SYSTEM_KEYWORD", _[_.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER = 63] = "BEFORE_DOCTYPE_SYSTEM_IDENTIFIER", _[_.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED = 64] = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED", _[_.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED = 65] = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED", _[_.AFTER_DOCTYPE_SYSTEM_IDENTIFIER = 66] = "AFTER_DOCTYPE_SYSTEM_IDENTIFIER", _[_.BOGUS_DOCTYPE = 67] = "BOGUS_DOCTYPE", _[_.CDATA_SECTION = 68] = "CDATA_SECTION", _[_.CDATA_SECTION_BRACKET = 69] = "CDATA_SECTION_BRACKET", _[_.CDATA_SECTION_END = 70] = "CDATA_SECTION_END", _[_.CHARACTER_REFERENCE = 71] = "CHARACTER_REFERENCE", _[_.AMBIGUOUS_AMPERSAND = 72] = "AMBIGUOUS_AMPERSAND";
 let eu = {
  DATA: k.DATA,
  RCDATA: k.RCDATA,
  RAWTEXT: k.RAWTEXT,
  SCRIPT_DATA: k.SCRIPT_DATA,
  PLAINTEXT: k.PLAINTEXT,
  CDATA_SECTION: k.CDATA_SECTION
 };

 function eN(e) {
  return e >= A.LATIN_CAPITAL_A && e <= A.LATIN_CAPITAL_Z
 }

 function eI(e) {
  return e >= A.LATIN_SMALL_A && e <= A.LATIN_SMALL_Z || eN(e)
 }

 function eC(e) {
  return eI(e) || e >= A.DIGIT_0 && e <= A.DIGIT_9
 }

 function eS(e) {
  return e === A.SPACE || e === A.LINE_FEED || e === A.TABULATION || e === A.FORM_FEED
 }

 function ef(e) {
  return eS(e) || e === A.SOLIDUS || e === A.GREATER_THAN_SIGN
 }
 class eD {
  constructor(e, t) {
   this.options = e, this.handler = t, this.paused = !1, this.inLoop = !1, this.inForeignNode = !1, this.lastStartTagName = "", this.active = !1, this.state = k.DATA, this.returnState = k.DATA, this.entityStartPos = 0, this.consumedAfterSnapshot = -1, this.currentCharacterToken = null, this.currentToken = null, this.currentAttr = {
    name: "",
    value: ""
   }, this.preprocessor = new eo(t), this.currentLocation = this.getCurrentLocation(-1), this.entityDecoder = new eh(eE, (e, t) => {
    this.preprocessor.pos = this.entityStartPos + t - 1, this._flushCodePointConsumedAsCharacterReference(e)
   }, t.onParseError ? {
    missingSemicolonAfterCharacterReference: () => {
     this._err(p.missingSemicolonAfterCharacterReference, 1)
    },
    absenceOfDigitsInNumericCharacterReference: e => {
     this._err(p.absenceOfDigitsInNumericCharacterReference, this.entityStartPos - this.preprocessor.pos + e)
    },
    validateNumericCharacterReference: e => {
     let t = function(e) {
      if (e === A.NULL) return p.nullCharacterReference;
      if (e > 1114111) return p.characterReferenceOutsideUnicodeRange;
      if (ea(e)) return p.surrogateCharacterReference;
      if (en(e)) return p.noncharacterCharacterReference;
      if (ei(e) || e === A.CARRIAGE_RETURN) return p.controlCharacterReference;
      return null
     }(e);
     t && this._err(t, 1)
    }
   } : void 0)
  }
  _err(e, t = 0) {
   var s, r;
   null == (r = (s = this.handler).onParseError) || r.call(s, this.preprocessor.getError(e, t))
  }
  getCurrentLocation(e) {
   return this.options.sourceCodeLocationInfo ? {
    startLine: this.preprocessor.line,
    startCol: this.preprocessor.col - e,
    startOffset: this.preprocessor.offset - e,
    endLine: -1,
    endCol: -1,
    endOffset: -1
   } : null
  }
  _runParsingLoop() {
   if (!this.inLoop) {
    for (this.inLoop = !0; this.active && !this.paused;) {
     this.consumedAfterSnapshot = 0;
     let e = this._consume();
     this._ensureHibernation() || this._callState(e)
    }
    this.inLoop = !1
   }
  }
  pause() {
   this.paused = !0
  }
  resume(e) {
   if (!this.paused) throw Error("Parser was already resumed");
   this.paused = !1, !this.inLoop && (this._runParsingLoop(), this.paused || null == e || e())
  }
  write(e, t, s) {
   this.active = !0, this.preprocessor.write(e, t), this._runParsingLoop(), this.paused || null == s || s()
  }
  insertHtmlAtCurrentPos(e) {
   this.active = !0, this.preprocessor.insertHtmlAtCurrentPos(e), this._runParsingLoop()
  }
  _ensureHibernation() {
   return !!this.preprocessor.endOfChunkHit && (this.preprocessor.retreat(this.consumedAfterSnapshot), this.consumedAfterSnapshot = 0, this.active = !1, !0)
  }
  _consume() {
   return this.consumedAfterSnapshot++, this.preprocessor.advance()
  }
  _advanceBy(e) {
   this.consumedAfterSnapshot += e;
   for (let t = 0; t < e; t++) this.preprocessor.advance()
  }
  _consumeSequenceIfMatch(e, t) {
   return !!this.preprocessor.startsWith(e, t) && (this._advanceBy(e.length - 1), !0)
  }
  _createStartTagToken() {
   this.currentToken = {
    type: u.START_TAG,
    tagName: "",
    tagID: L.UNKNOWN,
    selfClosing: !1,
    ackSelfClosing: !1,
    attrs: [],
    location: this.getCurrentLocation(1)
   }
  }
  _createEndTagToken() {
   this.currentToken = {
    type: u.END_TAG,
    tagName: "",
    tagID: L.UNKNOWN,
    selfClosing: !1,
    ackSelfClosing: !1,
    attrs: [],
    location: this.getCurrentLocation(2)
   }
  }
  _createCommentToken(e) {
   this.currentToken = {
    type: u.COMMENT,
    data: "",
    location: this.getCurrentLocation(e)
   }
  }
  _createDoctypeToken(e) {
   this.currentToken = {
    type: u.DOCTYPE,
    name: e,
    forceQuirks: !1,
    publicId: null,
    systemId: null,
    location: this.currentLocation
   }
  }
  _createCharacterToken(e, t) {
   this.currentCharacterToken = {
    type: e,
    chars: t,
    location: this.currentLocation
   }
  }
  _createAttr(e) {
   this.currentAttr = {
    name: e,
    value: ""
   }, this.currentLocation = this.getCurrentLocation(0)
  }
  _leaveAttrName() {
   var e, t;
   let s = this.currentToken;
   null === ec(s, this.currentAttr.name) ? (s.attrs.push(this.currentAttr), s.location && this.currentLocation && ((null != (e = (t = s.location).attrs) ? e : t.attrs = Object.create(null))[this.currentAttr.name] = this.currentLocation, this._leaveAttrValue())) : this._err(p.duplicateAttribute)
  }
  _leaveAttrValue() {
   this.currentLocation && (this.currentLocation.endLine = this.preprocessor.line, this.currentLocation.endCol = this.preprocessor.col, this.currentLocation.endOffset = this.preprocessor.offset)
  }
  prepareToken(e) {
   this._emitCurrentCharacterToken(e.location), this.currentToken = null, e.location && (e.location.endLine = this.preprocessor.line, e.location.endCol = this.preprocessor.col + 1, e.location.endOffset = this.preprocessor.offset + 1), this.currentLocation = this.getCurrentLocation(-1)
  }
  emitCurrentTagToken() {
   let e = this.currentToken;
   this.prepareToken(e), e.tagID = ed(e.tagName), e.type === u.START_TAG ? (this.lastStartTagName = e.tagName, this.handler.onStartTag(e)) : (e.attrs.length > 0 && this._err(p.endTagWithAttributes), e.selfClosing && this._err(p.endTagWithTrailingSolidus), this.handler.onEndTag(e)), this.preprocessor.dropParsedChunk()
  }
  emitCurrentComment(e) {
   this.prepareToken(e), this.handler.onComment(e), this.preprocessor.dropParsedChunk()
  }
  emitCurrentDoctype(e) {
   this.prepareToken(e), this.handler.onDoctype(e), this.preprocessor.dropParsedChunk()
  }
  _emitCurrentCharacterToken(e) {
   if (this.currentCharacterToken) {
    switch (e && this.currentCharacterToken.location && (this.currentCharacterToken.location.endLine = e.startLine, this.currentCharacterToken.location.endCol = e.startCol, this.currentCharacterToken.location.endOffset = e.startOffset), this.currentCharacterToken.type) {
     case u.CHARACTER:
      this.handler.onCharacter(this.currentCharacterToken);
      break;
     case u.NULL_CHARACTER:
      this.handler.onNullCharacter(this.currentCharacterToken);
      break;
     case u.WHITESPACE_CHARACTER:
      this.handler.onWhitespaceCharacter(this.currentCharacterToken)
    }
    this.currentCharacterToken = null
   }
  }
  _emitEOFToken() {
   let e = this.getCurrentLocation(0);
   e && (e.endLine = e.startLine, e.endCol = e.startCol, e.endOffset = e.startOffset), this._emitCurrentCharacterToken(e), this.handler.onEof({
    type: u.EOF,
    location: e
   }), this.active = !1
  }
  _appendCharToCurrentCharacterToken(e, t) {
   if (this.currentCharacterToken)
    if (this.currentCharacterToken.type === e) {
     this.currentCharacterToken.chars += t;
     return
    } else this.currentLocation = this.getCurrentLocation(0), this._emitCurrentCharacterToken(this.currentLocation), this.preprocessor.dropParsedChunk();
   this._createCharacterToken(e, t)
  }
  _emitCodePoint(e) {
   let t = eS(e) ? u.WHITESPACE_CHARACTER : e === A.NULL ? u.NULL_CHARACTER : u.CHARACTER;
   this._appendCharToCurrentCharacterToken(t, String.fromCodePoint(e))
  }
  _emitChars(e) {
   this._appendCharToCurrentCharacterToken(u.CHARACTER, e)
  }
  _startCharacterReference() {
   this.returnState = this.state, this.state = k.CHARACTER_REFERENCE, this.entityStartPos = this.preprocessor.pos, this.entityDecoder.startEntity(this._isCharacterReferenceInAttribute() ? f.Attribute : f.Legacy)
  }
  _isCharacterReferenceInAttribute() {
   return this.returnState === k.ATTRIBUTE_VALUE_DOUBLE_QUOTED || this.returnState === k.ATTRIBUTE_VALUE_SINGLE_QUOTED || this.returnState === k.ATTRIBUTE_VALUE_UNQUOTED
  }
  _flushCodePointConsumedAsCharacterReference(e) {
   this._isCharacterReferenceInAttribute() ? this.currentAttr.value += String.fromCodePoint(e) : this._emitCodePoint(e)
  }
  _callState(e) {
   switch (this.state) {
    case k.DATA:
     this._stateData(e);
     break;
    case k.RCDATA:
     this._stateRcdata(e);
     break;
    case k.RAWTEXT:
     this._stateRawtext(e);
     break;
    case k.SCRIPT_DATA:
     this._stateScriptData(e);
     break;
    case k.PLAINTEXT:
     this._statePlaintext(e);
     break;
    case k.TAG_OPEN:
     this._stateTagOpen(e);
     break;
    case k.END_TAG_OPEN:
     this._stateEndTagOpen(e);
     break;
    case k.TAG_NAME:
     this._stateTagName(e);
     break;
    case k.RCDATA_LESS_THAN_SIGN:
     this._stateRcdataLessThanSign(e);
     break;
    case k.RCDATA_END_TAG_OPEN:
     this._stateRcdataEndTagOpen(e);
     break;
    case k.RCDATA_END_TAG_NAME:
     this._stateRcdataEndTagName(e);
     break;
    case k.RAWTEXT_LESS_THAN_SIGN:
     this._stateRawtextLessThanSign(e);
     break;
    case k.RAWTEXT_END_TAG_OPEN:
     this._stateRawtextEndTagOpen(e);
     break;
    case k.RAWTEXT_END_TAG_NAME:
     this._stateRawtextEndTagName(e);
     break;
    case k.SCRIPT_DATA_LESS_THAN_SIGN:
     this._stateScriptDataLessThanSign(e);
     break;
    case k.SCRIPT_DATA_END_TAG_OPEN:
     this._stateScriptDataEndTagOpen(e);
     break;
    case k.SCRIPT_DATA_END_TAG_NAME:
     this._stateScriptDataEndTagName(e);
     break;
    case k.SCRIPT_DATA_ESCAPE_START:
     this._stateScriptDataEscapeStart(e);
     break;
    case k.SCRIPT_DATA_ESCAPE_START_DASH:
     this._stateScriptDataEscapeStartDash(e);
     break;
    case k.SCRIPT_DATA_ESCAPED:
     this._stateScriptDataEscaped(e);
     break;
    case k.SCRIPT_DATA_ESCAPED_DASH:
     this._stateScriptDataEscapedDash(e);
     break;
    case k.SCRIPT_DATA_ESCAPED_DASH_DASH:
     this._stateScriptDataEscapedDashDash(e);
     break;
    case k.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN:
     this._stateScriptDataEscapedLessThanSign(e);
     break;
    case k.SCRIPT_DATA_ESCAPED_END_TAG_OPEN:
     this._stateScriptDataEscapedEndTagOpen(e);
     break;
    case k.SCRIPT_DATA_ESCAPED_END_TAG_NAME:
     this._stateScriptDataEscapedEndTagName(e);
     break;
    case k.SCRIPT_DATA_DOUBLE_ESCAPE_START:
     this._stateScriptDataDoubleEscapeStart(e);
     break;
    case k.SCRIPT_DATA_DOUBLE_ESCAPED:
     this._stateScriptDataDoubleEscaped(e);
     break;
    case k.SCRIPT_DATA_DOUBLE_ESCAPED_DASH:
     this._stateScriptDataDoubleEscapedDash(e);
     break;
    case k.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH:
     this._stateScriptDataDoubleEscapedDashDash(e);
     break;
    case k.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN:
     this._stateScriptDataDoubleEscapedLessThanSign(e);
     break;
    case k.SCRIPT_DATA_DOUBLE_ESCAPE_END:
     this._stateScriptDataDoubleEscapeEnd(e);
     break;
    case k.BEFORE_ATTRIBUTE_NAME:
     this._stateBeforeAttributeName(e);
     break;
    case k.ATTRIBUTE_NAME:
     this._stateAttributeName(e);
     break;
    case k.AFTER_ATTRIBUTE_NAME:
     this._stateAfterAttributeName(e);
     break;
    case k.BEFORE_ATTRIBUTE_VALUE:
     this._stateBeforeAttributeValue(e);
     break;
    case k.ATTRIBUTE_VALUE_DOUBLE_QUOTED:
     this._stateAttributeValueDoubleQuoted(e);
     break;
    case k.ATTRIBUTE_VALUE_SINGLE_QUOTED:
     this._stateAttributeValueSingleQuoted(e);
     break;
    case k.ATTRIBUTE_VALUE_UNQUOTED:
     this._stateAttributeValueUnquoted(e);
     break;
    case k.AFTER_ATTRIBUTE_VALUE_QUOTED:
     this._stateAfterAttributeValueQuoted(e);
     break;
    case k.SELF_CLOSING_START_TAG:
     this._stateSelfClosingStartTag(e);
     break;
    case k.BOGUS_COMMENT:
     this._stateBogusComment(e);
     break;
    case k.MARKUP_DECLARATION_OPEN:
     this._stateMarkupDeclarationOpen(e);
     break;
    case k.COMMENT_START:
     this._stateCommentStart(e);
     break;
    case k.COMMENT_START_DASH:
     this._stateCommentStartDash(e);
     break;
    case k.COMMENT:
     this._stateComment(e);
     break;
    case k.COMMENT_LESS_THAN_SIGN:
     this._stateCommentLessThanSign(e);
     break;
    case k.COMMENT_LESS_THAN_SIGN_BANG:
     this._stateCommentLessThanSignBang(e);
     break;
    case k.COMMENT_LESS_THAN_SIGN_BANG_DASH:
     this._stateCommentLessThanSignBangDash(e);
     break;
    case k.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH:
     this._stateCommentLessThanSignBangDashDash(e);
     break;
    case k.COMMENT_END_DASH:
     this._stateCommentEndDash(e);
     break;
    case k.COMMENT_END:
     this._stateCommentEnd(e);
     break;
    case k.COMMENT_END_BANG:
     this._stateCommentEndBang(e);
     break;
    case k.DOCTYPE:
     this._stateDoctype(e);
     break;
    case k.BEFORE_DOCTYPE_NAME:
     this._stateBeforeDoctypeName(e);
     break;
    case k.DOCTYPE_NAME:
     this._stateDoctypeName(e);
     break;
    case k.AFTER_DOCTYPE_NAME:
     this._stateAfterDoctypeName(e);
     break;
    case k.AFTER_DOCTYPE_PUBLIC_KEYWORD:
     this._stateAfterDoctypePublicKeyword(e);
     break;
    case k.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER:
     this._stateBeforeDoctypePublicIdentifier(e);
     break;
    case k.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED:
     this._stateDoctypePublicIdentifierDoubleQuoted(e);
     break;
    case k.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED:
     this._stateDoctypePublicIdentifierSingleQuoted(e);
     break;
    case k.AFTER_DOCTYPE_PUBLIC_IDENTIFIER:
     this._stateAfterDoctypePublicIdentifier(e);
     break;
    case k.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS:
     this._stateBetweenDoctypePublicAndSystemIdentifiers(e);
     break;
    case k.AFTER_DOCTYPE_SYSTEM_KEYWORD:
     this._stateAfterDoctypeSystemKeyword(e);
     break;
    case k.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER:
     this._stateBeforeDoctypeSystemIdentifier(e);
     break;
    case k.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED:
     this._stateDoctypeSystemIdentifierDoubleQuoted(e);
     break;
    case k.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED:
     this._stateDoctypeSystemIdentifierSingleQuoted(e);
     break;
    case k.AFTER_DOCTYPE_SYSTEM_IDENTIFIER:
     this._stateAfterDoctypeSystemIdentifier(e);
     break;
    case k.BOGUS_DOCTYPE:
     this._stateBogusDoctype(e);
     break;
    case k.CDATA_SECTION:
     this._stateCdataSection(e);
     break;
    case k.CDATA_SECTION_BRACKET:
     this._stateCdataSectionBracket(e);
     break;
    case k.CDATA_SECTION_END:
     this._stateCdataSectionEnd(e);
     break;
    case k.CHARACTER_REFERENCE:
     this._stateCharacterReference();
     break;
    case k.AMBIGUOUS_AMPERSAND:
     this._stateAmbiguousAmpersand(e);
     break;
    default:
     throw Error("Unknown state")
   }
  }
  _stateData(e) {
   switch (e) {
    case A.LESS_THAN_SIGN:
     this.state = k.TAG_OPEN;
     break;
    case A.AMPERSAND:
     this._startCharacterReference();
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), this._emitCodePoint(e);
     break;
    case A.EOF:
     this._emitEOFToken();
     break;
    default:
     this._emitCodePoint(e)
   }
  }
  _stateRcdata(e) {
   switch (e) {
    case A.AMPERSAND:
     this._startCharacterReference();
     break;
    case A.LESS_THAN_SIGN:
     this.state = k.RCDATA_LESS_THAN_SIGN;
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), this._emitChars("�");
     break;
    case A.EOF:
     this._emitEOFToken();
     break;
    default:
     this._emitCodePoint(e)
   }
  }
  _stateRawtext(e) {
   switch (e) {
    case A.LESS_THAN_SIGN:
     this.state = k.RAWTEXT_LESS_THAN_SIGN;
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), this._emitChars("�");
     break;
    case A.EOF:
     this._emitEOFToken();
     break;
    default:
     this._emitCodePoint(e)
   }
  }
  _stateScriptData(e) {
   switch (e) {
    case A.LESS_THAN_SIGN:
     this.state = k.SCRIPT_DATA_LESS_THAN_SIGN;
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), this._emitChars("�");
     break;
    case A.EOF:
     this._emitEOFToken();
     break;
    default:
     this._emitCodePoint(e)
   }
  }
  _statePlaintext(e) {
   switch (e) {
    case A.NULL:
     this._err(p.unexpectedNullCharacter), this._emitChars("�");
     break;
    case A.EOF:
     this._emitEOFToken();
     break;
    default:
     this._emitCodePoint(e)
   }
  }
  _stateTagOpen(e) {
   if (eI(e)) this._createStartTagToken(), this.state = k.TAG_NAME, this._stateTagName(e);
   else switch (e) {
    case A.EXCLAMATION_MARK:
     this.state = k.MARKUP_DECLARATION_OPEN;
     break;
    case A.SOLIDUS:
     this.state = k.END_TAG_OPEN;
     break;
    case A.QUESTION_MARK:
     this._err(p.unexpectedQuestionMarkInsteadOfTagName), this._createCommentToken(1), this.state = k.BOGUS_COMMENT, this._stateBogusComment(e);
     break;
    case A.EOF:
     this._err(p.eofBeforeTagName), this._emitChars("<"), this._emitEOFToken();
     break;
    default:
     this._err(p.invalidFirstCharacterOfTagName), this._emitChars("<"), this.state = k.DATA, this._stateData(e)
   }
  }
  _stateEndTagOpen(e) {
   if (eI(e)) this._createEndTagToken(), this.state = k.TAG_NAME, this._stateTagName(e);
   else switch (e) {
    case A.GREATER_THAN_SIGN:
     this._err(p.missingEndTagName), this.state = k.DATA;
     break;
    case A.EOF:
     this._err(p.eofBeforeTagName), this._emitChars("</"), this._emitEOFToken();
     break;
    default:
     this._err(p.invalidFirstCharacterOfTagName), this._createCommentToken(2), this.state = k.BOGUS_COMMENT, this._stateBogusComment(e)
   }
  }
  _stateTagName(e) {
   let t = this.currentToken;
   switch (e) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
     this.state = k.BEFORE_ATTRIBUTE_NAME;
     break;
    case A.SOLIDUS:
     this.state = k.SELF_CLOSING_START_TAG;
     break;
    case A.GREATER_THAN_SIGN:
     this.state = k.DATA, this.emitCurrentTagToken();
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), t.tagName += "�";
     break;
    case A.EOF:
     this._err(p.eofInTag), this._emitEOFToken();
     break;
    default:
     t.tagName += String.fromCodePoint(eN(e) ? e + 32 : e)
   }
  }
  _stateRcdataLessThanSign(e) {
   e === A.SOLIDUS ? this.state = k.RCDATA_END_TAG_OPEN : (this._emitChars("<"), this.state = k.RCDATA, this._stateRcdata(e))
  }
  _stateRcdataEndTagOpen(e) {
   eI(e) ? (this.state = k.RCDATA_END_TAG_NAME, this._stateRcdataEndTagName(e)) : (this._emitChars("</"), this.state = k.RCDATA, this._stateRcdata(e))
  }
  handleSpecialEndTag(e) {
   if (!this.preprocessor.startsWith(this.lastStartTagName, !1)) return !this._ensureHibernation();
   switch (this._createEndTagToken(), this.currentToken.tagName = this.lastStartTagName, this.preprocessor.peek(this.lastStartTagName.length)) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
     return this._advanceBy(this.lastStartTagName.length), this.state = k.BEFORE_ATTRIBUTE_NAME, !1;
    case A.SOLIDUS:
     return this._advanceBy(this.lastStartTagName.length), this.state = k.SELF_CLOSING_START_TAG, !1;
    case A.GREATER_THAN_SIGN:
     return this._advanceBy(this.lastStartTagName.length), this.emitCurrentTagToken(), this.state = k.DATA, !1;
    default:
     return !this._ensureHibernation()
   }
  }
  _stateRcdataEndTagName(e) {
   this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = k.RCDATA, this._stateRcdata(e))
  }
  _stateRawtextLessThanSign(e) {
   e === A.SOLIDUS ? this.state = k.RAWTEXT_END_TAG_OPEN : (this._emitChars("<"), this.state = k.RAWTEXT, this._stateRawtext(e))
  }
  _stateRawtextEndTagOpen(e) {
   eI(e) ? (this.state = k.RAWTEXT_END_TAG_NAME, this._stateRawtextEndTagName(e)) : (this._emitChars("</"), this.state = k.RAWTEXT, this._stateRawtext(e))
  }
  _stateRawtextEndTagName(e) {
   this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = k.RAWTEXT, this._stateRawtext(e))
  }
  _stateScriptDataLessThanSign(e) {
   switch (e) {
    case A.SOLIDUS:
     this.state = k.SCRIPT_DATA_END_TAG_OPEN;
     break;
    case A.EXCLAMATION_MARK:
     this.state = k.SCRIPT_DATA_ESCAPE_START, this._emitChars("<!");
     break;
    default:
     this._emitChars("<"), this.state = k.SCRIPT_DATA, this._stateScriptData(e)
   }
  }
  _stateScriptDataEndTagOpen(e) {
   eI(e) ? (this.state = k.SCRIPT_DATA_END_TAG_NAME, this._stateScriptDataEndTagName(e)) : (this._emitChars("</"), this.state = k.SCRIPT_DATA, this._stateScriptData(e))
  }
  _stateScriptDataEndTagName(e) {
   this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = k.SCRIPT_DATA, this._stateScriptData(e))
  }
  _stateScriptDataEscapeStart(e) {
   e === A.HYPHEN_MINUS ? (this.state = k.SCRIPT_DATA_ESCAPE_START_DASH, this._emitChars("-")) : (this.state = k.SCRIPT_DATA, this._stateScriptData(e))
  }
  _stateScriptDataEscapeStartDash(e) {
   e === A.HYPHEN_MINUS ? (this.state = k.SCRIPT_DATA_ESCAPED_DASH_DASH, this._emitChars("-")) : (this.state = k.SCRIPT_DATA, this._stateScriptData(e))
  }
  _stateScriptDataEscaped(e) {
   switch (e) {
    case A.HYPHEN_MINUS:
     this.state = k.SCRIPT_DATA_ESCAPED_DASH, this._emitChars("-");
     break;
    case A.LESS_THAN_SIGN:
     this.state = k.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), this._emitChars("�");
     break;
    case A.EOF:
     this._err(p.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
     break;
    default:
     this._emitCodePoint(e)
   }
  }
  _stateScriptDataEscapedDash(e) {
   switch (e) {
    case A.HYPHEN_MINUS:
     this.state = k.SCRIPT_DATA_ESCAPED_DASH_DASH, this._emitChars("-");
     break;
    case A.LESS_THAN_SIGN:
     this.state = k.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), this.state = k.SCRIPT_DATA_ESCAPED, this._emitChars("�");
     break;
    case A.EOF:
     this._err(p.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
     break;
    default:
     this.state = k.SCRIPT_DATA_ESCAPED, this._emitCodePoint(e)
   }
  }
  _stateScriptDataEscapedDashDash(e) {
   switch (e) {
    case A.HYPHEN_MINUS:
     this._emitChars("-");
     break;
    case A.LESS_THAN_SIGN:
     this.state = k.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
     break;
    case A.GREATER_THAN_SIGN:
     this.state = k.SCRIPT_DATA, this._emitChars(">");
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), this.state = k.SCRIPT_DATA_ESCAPED, this._emitChars("�");
     break;
    case A.EOF:
     this._err(p.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
     break;
    default:
     this.state = k.SCRIPT_DATA_ESCAPED, this._emitCodePoint(e)
   }
  }
  _stateScriptDataEscapedLessThanSign(e) {
   e === A.SOLIDUS ? this.state = k.SCRIPT_DATA_ESCAPED_END_TAG_OPEN : eI(e) ? (this._emitChars("<"), this.state = k.SCRIPT_DATA_DOUBLE_ESCAPE_START, this._stateScriptDataDoubleEscapeStart(e)) : (this._emitChars("<"), this.state = k.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e))
  }
  _stateScriptDataEscapedEndTagOpen(e) {
   eI(e) ? (this.state = k.SCRIPT_DATA_ESCAPED_END_TAG_NAME, this._stateScriptDataEscapedEndTagName(e)) : (this._emitChars("</"), this.state = k.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e))
  }
  _stateScriptDataEscapedEndTagName(e) {
   this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = k.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e))
  }
  _stateScriptDataDoubleEscapeStart(e) {
   if (this.preprocessor.startsWith(er, !1) && ef(this.preprocessor.peek(er.length))) {
    this._emitCodePoint(e);
    for (let e = 0; e < er.length; e++) this._emitCodePoint(this._consume());
    this.state = k.SCRIPT_DATA_DOUBLE_ESCAPED
   } else this._ensureHibernation() || (this.state = k.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e))
  }
  _stateScriptDataDoubleEscaped(e) {
   switch (e) {
    case A.HYPHEN_MINUS:
     this.state = k.SCRIPT_DATA_DOUBLE_ESCAPED_DASH, this._emitChars("-");
     break;
    case A.LESS_THAN_SIGN:
     this.state = k.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), this._emitChars("�");
     break;
    case A.EOF:
     this._err(p.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
     break;
    default:
     this._emitCodePoint(e)
   }
  }
  _stateScriptDataDoubleEscapedDash(e) {
   switch (e) {
    case A.HYPHEN_MINUS:
     this.state = k.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH, this._emitChars("-");
     break;
    case A.LESS_THAN_SIGN:
     this.state = k.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), this.state = k.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitChars("�");
     break;
    case A.EOF:
     this._err(p.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
     break;
    default:
     this.state = k.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitCodePoint(e)
   }
  }
  _stateScriptDataDoubleEscapedDashDash(e) {
   switch (e) {
    case A.HYPHEN_MINUS:
     this._emitChars("-");
     break;
    case A.LESS_THAN_SIGN:
     this.state = k.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
     break;
    case A.GREATER_THAN_SIGN:
     this.state = k.SCRIPT_DATA, this._emitChars(">");
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), this.state = k.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitChars("�");
     break;
    case A.EOF:
     this._err(p.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
     break;
    default:
     this.state = k.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitCodePoint(e)
   }
  }
  _stateScriptDataDoubleEscapedLessThanSign(e) {
   e === A.SOLIDUS ? (this.state = k.SCRIPT_DATA_DOUBLE_ESCAPE_END, this._emitChars("/")) : (this.state = k.SCRIPT_DATA_DOUBLE_ESCAPED, this._stateScriptDataDoubleEscaped(e))
  }
  _stateScriptDataDoubleEscapeEnd(e) {
   if (this.preprocessor.startsWith(er, !1) && ef(this.preprocessor.peek(er.length))) {
    this._emitCodePoint(e);
    for (let e = 0; e < er.length; e++) this._emitCodePoint(this._consume());
    this.state = k.SCRIPT_DATA_ESCAPED
   } else this._ensureHibernation() || (this.state = k.SCRIPT_DATA_DOUBLE_ESCAPED, this._stateScriptDataDoubleEscaped(e))
  }
  _stateBeforeAttributeName(e) {
   switch (e) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
     break;
    case A.SOLIDUS:
    case A.GREATER_THAN_SIGN:
    case A.EOF:
     this.state = k.AFTER_ATTRIBUTE_NAME, this._stateAfterAttributeName(e);
     break;
    case A.EQUALS_SIGN:
     this._err(p.unexpectedEqualsSignBeforeAttributeName), this._createAttr("="), this.state = k.ATTRIBUTE_NAME;
     break;
    default:
     this._createAttr(""), this.state = k.ATTRIBUTE_NAME, this._stateAttributeName(e)
   }
  }
  _stateAttributeName(e) {
   switch (e) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
    case A.SOLIDUS:
    case A.GREATER_THAN_SIGN:
    case A.EOF:
     this._leaveAttrName(), this.state = k.AFTER_ATTRIBUTE_NAME, this._stateAfterAttributeName(e);
     break;
    case A.EQUALS_SIGN:
     this._leaveAttrName(), this.state = k.BEFORE_ATTRIBUTE_VALUE;
     break;
    case A.QUOTATION_MARK:
    case A.APOSTROPHE:
    case A.LESS_THAN_SIGN:
     this._err(p.unexpectedCharacterInAttributeName), this.currentAttr.name += String.fromCodePoint(e);
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), this.currentAttr.name += "�";
     break;
    default:
     this.currentAttr.name += String.fromCodePoint(eN(e) ? e + 32 : e)
   }
  }
  _stateAfterAttributeName(e) {
   switch (e) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
     break;
    case A.SOLIDUS:
     this.state = k.SELF_CLOSING_START_TAG;
     break;
    case A.EQUALS_SIGN:
     this.state = k.BEFORE_ATTRIBUTE_VALUE;
     break;
    case A.GREATER_THAN_SIGN:
     this.state = k.DATA, this.emitCurrentTagToken();
     break;
    case A.EOF:
     this._err(p.eofInTag), this._emitEOFToken();
     break;
    default:
     this._createAttr(""), this.state = k.ATTRIBUTE_NAME, this._stateAttributeName(e)
   }
  }
  _stateBeforeAttributeValue(e) {
   switch (e) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
     break;
    case A.QUOTATION_MARK:
     this.state = k.ATTRIBUTE_VALUE_DOUBLE_QUOTED;
     break;
    case A.APOSTROPHE:
     this.state = k.ATTRIBUTE_VALUE_SINGLE_QUOTED;
     break;
    case A.GREATER_THAN_SIGN:
     this._err(p.missingAttributeValue), this.state = k.DATA, this.emitCurrentTagToken();
     break;
    default:
     this.state = k.ATTRIBUTE_VALUE_UNQUOTED, this._stateAttributeValueUnquoted(e)
   }
  }
  _stateAttributeValueDoubleQuoted(e) {
   switch (e) {
    case A.QUOTATION_MARK:
     this.state = k.AFTER_ATTRIBUTE_VALUE_QUOTED;
     break;
    case A.AMPERSAND:
     this._startCharacterReference();
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), this.currentAttr.value += "�";
     break;
    case A.EOF:
     this._err(p.eofInTag), this._emitEOFToken();
     break;
    default:
     this.currentAttr.value += String.fromCodePoint(e)
   }
  }
  _stateAttributeValueSingleQuoted(e) {
   switch (e) {
    case A.APOSTROPHE:
     this.state = k.AFTER_ATTRIBUTE_VALUE_QUOTED;
     break;
    case A.AMPERSAND:
     this._startCharacterReference();
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), this.currentAttr.value += "�";
     break;
    case A.EOF:
     this._err(p.eofInTag), this._emitEOFToken();
     break;
    default:
     this.currentAttr.value += String.fromCodePoint(e)
   }
  }
  _stateAttributeValueUnquoted(e) {
   switch (e) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
     this._leaveAttrValue(), this.state = k.BEFORE_ATTRIBUTE_NAME;
     break;
    case A.AMPERSAND:
     this._startCharacterReference();
     break;
    case A.GREATER_THAN_SIGN:
     this._leaveAttrValue(), this.state = k.DATA, this.emitCurrentTagToken();
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), this.currentAttr.value += "�";
     break;
    case A.QUOTATION_MARK:
    case A.APOSTROPHE:
    case A.LESS_THAN_SIGN:
    case A.EQUALS_SIGN:
    case A.GRAVE_ACCENT:
     this._err(p.unexpectedCharacterInUnquotedAttributeValue), this.currentAttr.value += String.fromCodePoint(e);
     break;
    case A.EOF:
     this._err(p.eofInTag), this._emitEOFToken();
     break;
    default:
     this.currentAttr.value += String.fromCodePoint(e)
   }
  }
  _stateAfterAttributeValueQuoted(e) {
   switch (e) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
     this._leaveAttrValue(), this.state = k.BEFORE_ATTRIBUTE_NAME;
     break;
    case A.SOLIDUS:
     this._leaveAttrValue(), this.state = k.SELF_CLOSING_START_TAG;
     break;
    case A.GREATER_THAN_SIGN:
     this._leaveAttrValue(), this.state = k.DATA, this.emitCurrentTagToken();
     break;
    case A.EOF:
     this._err(p.eofInTag), this._emitEOFToken();
     break;
    default:
     this._err(p.missingWhitespaceBetweenAttributes), this.state = k.BEFORE_ATTRIBUTE_NAME, this._stateBeforeAttributeName(e)
   }
  }
  _stateSelfClosingStartTag(e) {
   switch (e) {
    case A.GREATER_THAN_SIGN:
     this.currentToken.selfClosing = !0, this.state = k.DATA, this.emitCurrentTagToken();
     break;
    case A.EOF:
     this._err(p.eofInTag), this._emitEOFToken();
     break;
    default:
     this._err(p.unexpectedSolidusInTag), this.state = k.BEFORE_ATTRIBUTE_NAME, this._stateBeforeAttributeName(e)
   }
  }
  _stateBogusComment(e) {
   let t = this.currentToken;
   switch (e) {
    case A.GREATER_THAN_SIGN:
     this.state = k.DATA, this.emitCurrentComment(t);
     break;
    case A.EOF:
     this.emitCurrentComment(t), this._emitEOFToken();
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), t.data += "�";
     break;
    default:
     t.data += String.fromCodePoint(e)
   }
  }
  _stateMarkupDeclarationOpen(e) {
   this._consumeSequenceIfMatch("--", !0) ? (this._createCommentToken(3), this.state = k.COMMENT_START) : this._consumeSequenceIfMatch(es, !1) ? (this.currentLocation = this.getCurrentLocation(es.length + 1), this.state = k.DOCTYPE) : this._consumeSequenceIfMatch(et, !0) ? this.inForeignNode ? this.state = k.CDATA_SECTION : (this._err(p.cdataInHtmlContent), this._createCommentToken(et.length + 1), this.currentToken.data = "[CDATA[", this.state = k.BOGUS_COMMENT) : this._ensureHibernation() || (this._err(p.incorrectlyOpenedComment), this._createCommentToken(2), this.state = k.BOGUS_COMMENT, this._stateBogusComment(e))
  }
  _stateCommentStart(e) {
   switch (e) {
    case A.HYPHEN_MINUS:
     this.state = k.COMMENT_START_DASH;
     break;
    case A.GREATER_THAN_SIGN: {
     this._err(p.abruptClosingOfEmptyComment), this.state = k.DATA;
     let e = this.currentToken;
     this.emitCurrentComment(e);
     break
    }
    default:
     this.state = k.COMMENT, this._stateComment(e)
   }
  }
  _stateCommentStartDash(e) {
   let t = this.currentToken;
   switch (e) {
    case A.HYPHEN_MINUS:
     this.state = k.COMMENT_END;
     break;
    case A.GREATER_THAN_SIGN:
     this._err(p.abruptClosingOfEmptyComment), this.state = k.DATA, this.emitCurrentComment(t);
     break;
    case A.EOF:
     this._err(p.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
     break;
    default:
     t.data += "-", this.state = k.COMMENT, this._stateComment(e)
   }
  }
  _stateComment(e) {
   let t = this.currentToken;
   switch (e) {
    case A.HYPHEN_MINUS:
     this.state = k.COMMENT_END_DASH;
     break;
    case A.LESS_THAN_SIGN:
     t.data += "<", this.state = k.COMMENT_LESS_THAN_SIGN;
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), t.data += "�";
     break;
    case A.EOF:
     this._err(p.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
     break;
    default:
     t.data += String.fromCodePoint(e)
   }
  }
  _stateCommentLessThanSign(e) {
   let t = this.currentToken;
   switch (e) {
    case A.EXCLAMATION_MARK:
     t.data += "!", this.state = k.COMMENT_LESS_THAN_SIGN_BANG;
     break;
    case A.LESS_THAN_SIGN:
     t.data += "<";
     break;
    default:
     this.state = k.COMMENT, this._stateComment(e)
   }
  }
  _stateCommentLessThanSignBang(e) {
   e === A.HYPHEN_MINUS ? this.state = k.COMMENT_LESS_THAN_SIGN_BANG_DASH : (this.state = k.COMMENT, this._stateComment(e))
  }
  _stateCommentLessThanSignBangDash(e) {
   e === A.HYPHEN_MINUS ? this.state = k.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH : (this.state = k.COMMENT_END_DASH, this._stateCommentEndDash(e))
  }
  _stateCommentLessThanSignBangDashDash(e) {
   e !== A.GREATER_THAN_SIGN && e !== A.EOF && this._err(p.nestedComment), this.state = k.COMMENT_END, this._stateCommentEnd(e)
  }
  _stateCommentEndDash(e) {
   let t = this.currentToken;
   switch (e) {
    case A.HYPHEN_MINUS:
     this.state = k.COMMENT_END;
     break;
    case A.EOF:
     this._err(p.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
     break;
    default:
     t.data += "-", this.state = k.COMMENT, this._stateComment(e)
   }
  }
  _stateCommentEnd(e) {
   let t = this.currentToken;
   switch (e) {
    case A.GREATER_THAN_SIGN:
     this.state = k.DATA, this.emitCurrentComment(t);
     break;
    case A.EXCLAMATION_MARK:
     this.state = k.COMMENT_END_BANG;
     break;
    case A.HYPHEN_MINUS:
     t.data += "-";
     break;
    case A.EOF:
     this._err(p.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
     break;
    default:
     t.data += "--", this.state = k.COMMENT, this._stateComment(e)
   }
  }
  _stateCommentEndBang(e) {
   let t = this.currentToken;
   switch (e) {
    case A.HYPHEN_MINUS:
     t.data += "--!", this.state = k.COMMENT_END_DASH;
     break;
    case A.GREATER_THAN_SIGN:
     this._err(p.incorrectlyClosedComment), this.state = k.DATA, this.emitCurrentComment(t);
     break;
    case A.EOF:
     this._err(p.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
     break;
    default:
     t.data += "--!", this.state = k.COMMENT, this._stateComment(e)
   }
  }
  _stateDoctype(e) {
   switch (e) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
     this.state = k.BEFORE_DOCTYPE_NAME;
     break;
    case A.GREATER_THAN_SIGN:
     this.state = k.BEFORE_DOCTYPE_NAME, this._stateBeforeDoctypeName(e);
     break;
    case A.EOF: {
     this._err(p.eofInDoctype), this._createDoctypeToken(null);
     let e = this.currentToken;
     e.forceQuirks = !0, this.emitCurrentDoctype(e), this._emitEOFToken();
     break
    }
    default:
     this._err(p.missingWhitespaceBeforeDoctypeName), this.state = k.BEFORE_DOCTYPE_NAME, this._stateBeforeDoctypeName(e)
   }
  }
  _stateBeforeDoctypeName(e) {
   if (eN(e)) this._createDoctypeToken(String.fromCharCode(e + 32)), this.state = k.DOCTYPE_NAME;
   else switch (e) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), this._createDoctypeToken("�"), this.state = k.DOCTYPE_NAME;
     break;
    case A.GREATER_THAN_SIGN: {
     this._err(p.missingDoctypeName), this._createDoctypeToken(null);
     let e = this.currentToken;
     e.forceQuirks = !0, this.emitCurrentDoctype(e), this.state = k.DATA;
     break
    }
    case A.EOF: {
     this._err(p.eofInDoctype), this._createDoctypeToken(null);
     let e = this.currentToken;
     e.forceQuirks = !0, this.emitCurrentDoctype(e), this._emitEOFToken();
     break
    }
    default:
     this._createDoctypeToken(String.fromCodePoint(e)), this.state = k.DOCTYPE_NAME
   }
  }
  _stateDoctypeName(e) {
   let t = this.currentToken;
   switch (e) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
     this.state = k.AFTER_DOCTYPE_NAME;
     break;
    case A.GREATER_THAN_SIGN:
     this.state = k.DATA, this.emitCurrentDoctype(t);
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), t.name += "�";
     break;
    case A.EOF:
     this._err(p.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
     break;
    default:
     t.name += String.fromCodePoint(eN(e) ? e + 32 : e)
   }
  }
  _stateAfterDoctypeName(e) {
   let t = this.currentToken;
   switch (e) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
     break;
    case A.GREATER_THAN_SIGN:
     this.state = k.DATA, this.emitCurrentDoctype(t);
     break;
    case A.EOF:
     this._err(p.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
     break;
    default:
     this._consumeSequenceIfMatch("public", !1) ? this.state = k.AFTER_DOCTYPE_PUBLIC_KEYWORD : this._consumeSequenceIfMatch("system", !1) ? this.state = k.AFTER_DOCTYPE_SYSTEM_KEYWORD : this._ensureHibernation() || (this._err(p.invalidCharacterSequenceAfterDoctypeName), t.forceQuirks = !0, this.state = k.BOGUS_DOCTYPE, this._stateBogusDoctype(e))
   }
  }
  _stateAfterDoctypePublicKeyword(e) {
   let t = this.currentToken;
   switch (e) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
     this.state = k.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER;
     break;
    case A.QUOTATION_MARK:
     this._err(p.missingWhitespaceAfterDoctypePublicKeyword), t.publicId = "", this.state = k.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;
     break;
    case A.APOSTROPHE:
     this._err(p.missingWhitespaceAfterDoctypePublicKeyword), t.publicId = "", this.state = k.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;
     break;
    case A.GREATER_THAN_SIGN:
     this._err(p.missingDoctypePublicIdentifier), t.forceQuirks = !0, this.state = k.DATA, this.emitCurrentDoctype(t);
     break;
    case A.EOF:
     this._err(p.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
     break;
    default:
     this._err(p.missingQuoteBeforeDoctypePublicIdentifier), t.forceQuirks = !0, this.state = k.BOGUS_DOCTYPE, this._stateBogusDoctype(e)
   }
  }
  _stateBeforeDoctypePublicIdentifier(e) {
   let t = this.currentToken;
   switch (e) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
     break;
    case A.QUOTATION_MARK:
     t.publicId = "", this.state = k.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;
     break;
    case A.APOSTROPHE:
     t.publicId = "", this.state = k.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;
     break;
    case A.GREATER_THAN_SIGN:
     this._err(p.missingDoctypePublicIdentifier), t.forceQuirks = !0, this.state = k.DATA, this.emitCurrentDoctype(t);
     break;
    case A.EOF:
     this._err(p.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
     break;
    default:
     this._err(p.missingQuoteBeforeDoctypePublicIdentifier), t.forceQuirks = !0, this.state = k.BOGUS_DOCTYPE, this._stateBogusDoctype(e)
   }
  }
  _stateDoctypePublicIdentifierDoubleQuoted(e) {
   let t = this.currentToken;
   switch (e) {
    case A.QUOTATION_MARK:
     this.state = k.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), t.publicId += "�";
     break;
    case A.GREATER_THAN_SIGN:
     this._err(p.abruptDoctypePublicIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = k.DATA;
     break;
    case A.EOF:
     this._err(p.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
     break;
    default:
     t.publicId += String.fromCodePoint(e)
   }
  }
  _stateDoctypePublicIdentifierSingleQuoted(e) {
   let t = this.currentToken;
   switch (e) {
    case A.APOSTROPHE:
     this.state = k.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), t.publicId += "�";
     break;
    case A.GREATER_THAN_SIGN:
     this._err(p.abruptDoctypePublicIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = k.DATA;
     break;
    case A.EOF:
     this._err(p.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
     break;
    default:
     t.publicId += String.fromCodePoint(e)
   }
  }
  _stateAfterDoctypePublicIdentifier(e) {
   let t = this.currentToken;
   switch (e) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
     this.state = k.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS;
     break;
    case A.GREATER_THAN_SIGN:
     this.state = k.DATA, this.emitCurrentDoctype(t);
     break;
    case A.QUOTATION_MARK:
     this._err(p.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), t.systemId = "", this.state = k.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
     break;
    case A.APOSTROPHE:
     this._err(p.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), t.systemId = "", this.state = k.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
     break;
    case A.EOF:
     this._err(p.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
     break;
    default:
     this._err(p.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = k.BOGUS_DOCTYPE, this._stateBogusDoctype(e)
   }
  }
  _stateBetweenDoctypePublicAndSystemIdentifiers(e) {
   let t = this.currentToken;
   switch (e) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
     break;
    case A.GREATER_THAN_SIGN:
     this.emitCurrentDoctype(t), this.state = k.DATA;
     break;
    case A.QUOTATION_MARK:
     t.systemId = "", this.state = k.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
     break;
    case A.APOSTROPHE:
     t.systemId = "", this.state = k.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
     break;
    case A.EOF:
     this._err(p.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
     break;
    default:
     this._err(p.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = k.BOGUS_DOCTYPE, this._stateBogusDoctype(e)
   }
  }
  _stateAfterDoctypeSystemKeyword(e) {
   let t = this.currentToken;
   switch (e) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
     this.state = k.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER;
     break;
    case A.QUOTATION_MARK:
     this._err(p.missingWhitespaceAfterDoctypeSystemKeyword), t.systemId = "", this.state = k.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
     break;
    case A.APOSTROPHE:
     this._err(p.missingWhitespaceAfterDoctypeSystemKeyword), t.systemId = "", this.state = k.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
     break;
    case A.GREATER_THAN_SIGN:
     this._err(p.missingDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = k.DATA, this.emitCurrentDoctype(t);
     break;
    case A.EOF:
     this._err(p.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
     break;
    default:
     this._err(p.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = k.BOGUS_DOCTYPE, this._stateBogusDoctype(e)
   }
  }
  _stateBeforeDoctypeSystemIdentifier(e) {
   let t = this.currentToken;
   switch (e) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
     break;
    case A.QUOTATION_MARK:
     t.systemId = "", this.state = k.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
     break;
    case A.APOSTROPHE:
     t.systemId = "", this.state = k.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
     break;
    case A.GREATER_THAN_SIGN:
     this._err(p.missingDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = k.DATA, this.emitCurrentDoctype(t);
     break;
    case A.EOF:
     this._err(p.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
     break;
    default:
     this._err(p.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = k.BOGUS_DOCTYPE, this._stateBogusDoctype(e)
   }
  }
  _stateDoctypeSystemIdentifierDoubleQuoted(e) {
   let t = this.currentToken;
   switch (e) {
    case A.QUOTATION_MARK:
     this.state = k.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), t.systemId += "�";
     break;
    case A.GREATER_THAN_SIGN:
     this._err(p.abruptDoctypeSystemIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = k.DATA;
     break;
    case A.EOF:
     this._err(p.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
     break;
    default:
     t.systemId += String.fromCodePoint(e)
   }
  }
  _stateDoctypeSystemIdentifierSingleQuoted(e) {
   let t = this.currentToken;
   switch (e) {
    case A.APOSTROPHE:
     this.state = k.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter), t.systemId += "�";
     break;
    case A.GREATER_THAN_SIGN:
     this._err(p.abruptDoctypeSystemIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = k.DATA;
     break;
    case A.EOF:
     this._err(p.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
     break;
    default:
     t.systemId += String.fromCodePoint(e)
   }
  }
  _stateAfterDoctypeSystemIdentifier(e) {
   let t = this.currentToken;
   switch (e) {
    case A.SPACE:
    case A.LINE_FEED:
    case A.TABULATION:
    case A.FORM_FEED:
     break;
    case A.GREATER_THAN_SIGN:
     this.emitCurrentDoctype(t), this.state = k.DATA;
     break;
    case A.EOF:
     this._err(p.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
     break;
    default:
     this._err(p.unexpectedCharacterAfterDoctypeSystemIdentifier), this.state = k.BOGUS_DOCTYPE, this._stateBogusDoctype(e)
   }
  }
  _stateBogusDoctype(e) {
   let t = this.currentToken;
   switch (e) {
    case A.GREATER_THAN_SIGN:
     this.emitCurrentDoctype(t), this.state = k.DATA;
     break;
    case A.NULL:
     this._err(p.unexpectedNullCharacter);
     break;
    case A.EOF:
     this.emitCurrentDoctype(t), this._emitEOFToken()
   }
  }
  _stateCdataSection(e) {
   switch (e) {
    case A.RIGHT_SQUARE_BRACKET:
     this.state = k.CDATA_SECTION_BRACKET;
     break;
    case A.EOF:
     this._err(p.eofInCdata), this._emitEOFToken();
     break;
    default:
     this._emitCodePoint(e)
   }
  }
  _stateCdataSectionBracket(e) {
   e === A.RIGHT_SQUARE_BRACKET ? this.state = k.CDATA_SECTION_END : (this._emitChars("]"), this.state = k.CDATA_SECTION, this._stateCdataSection(e))
  }
  _stateCdataSectionEnd(e) {
   switch (e) {
    case A.GREATER_THAN_SIGN:
     this.state = k.DATA;
     break;
    case A.RIGHT_SQUARE_BRACKET:
     this._emitChars("]");
     break;
    default:
     this._emitChars("]]"), this.state = k.CDATA_SECTION, this._stateCdataSection(e)
   }
  }
  _stateCharacterReference() {
   let e = this.entityDecoder.write(this.preprocessor.html, this.preprocessor.pos);
   if (e < 0)
    if (this.preprocessor.lastChunkWritten) e = this.entityDecoder.end();
    else {
     this.active = !1, this.preprocessor.pos = this.preprocessor.html.length - 1, this.consumedAfterSnapshot = 0, this.preprocessor.endOfChunkHit = !0;
     return
    } 0 === e ? (this.preprocessor.pos = this.entityStartPos, this._flushCodePointConsumedAsCharacterReference(A.AMPERSAND), this.state = !this._isCharacterReferenceInAttribute() && eC(this.preprocessor.peek(1)) ? k.AMBIGUOUS_AMPERSAND : this.returnState) : this.state = this.returnState
  }
  _stateAmbiguousAmpersand(e) {
   eC(e) ? this._flushCodePointConsumedAsCharacterReference(e) : (e === A.SEMICOLON && this._err(p.unknownNamedCharacterReference), this.state = this.returnState, this._callState(e))
  }
 }
 let eO = new Set([L.DD, L.DT, L.LI, L.OPTGROUP, L.OPTION, L.P, L.RB, L.RP, L.RT, L.RTC]),
  eR = new Set([...eO, L.CAPTION, L.COLGROUP, L.TBODY, L.TD, L.TFOOT, L.TH, L.THEAD, L.TR]),
  eg = new Set([L.APPLET, L.CAPTION, L.HTML, L.MARQUEE, L.OBJECT, L.TABLE, L.TD, L.TEMPLATE, L.TH]),
  eL = new Set([...eg, L.OL, L.UL]),
  ek = new Set([...eg, L.BUTTON]),
  eP = new Set([L.ANNOTATION_XML, L.MI, L.MN, L.MO, L.MS, L.MTEXT]),
  eM = new Set([L.DESC, L.FOREIGN_OBJECT, L.TITLE]),
  eb = new Set([L.TR, L.TEMPLATE, L.HTML]),
  eB = new Set([L.TBODY, L.TFOOT, L.THEAD, L.TEMPLATE, L.HTML]),
  eU = new Set([L.TABLE, L.TEMPLATE, L.HTML]),
  eF = new Set([L.TD, L.TH]);
 class eH {
  get currentTmplContentOrNode() {
   return this._isInTemplate() ? this.treeAdapter.getTemplateContent(this.current) : this.current
  }
  constructor(e, t, s) {
   this.treeAdapter = t, this.handler = s, this.items = [], this.tagIDs = [], this.stackTop = -1, this.tmplCount = 0, this.currentTagId = L.UNKNOWN, this.current = e
  }
  _indexOf(e) {
   return this.items.lastIndexOf(e, this.stackTop)
  }
  _isInTemplate() {
   return this.currentTagId === L.TEMPLATE && this.treeAdapter.getNamespaceURI(this.current) === D.HTML
  }
  _updateCurrentElement() {
   this.current = this.items[this.stackTop], this.currentTagId = this.tagIDs[this.stackTop]
  }
  push(e, t) {
   this.stackTop++, this.items[this.stackTop] = e, this.current = e, this.tagIDs[this.stackTop] = t, this.currentTagId = t, this._isInTemplate() && this.tmplCount++, this.handler.onItemPush(e, t, !0)
  }
  pop() {
   let e = this.current;
   this.tmplCount > 0 && this._isInTemplate() && this.tmplCount--, this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(e, !0)
  }
  replace(e, t) {
   let s = this._indexOf(e);
   this.items[s] = t, s === this.stackTop && (this.current = t)
  }
  insertAfter(e, t, s) {
   let r = this._indexOf(e) + 1;
   this.items.splice(r, 0, t), this.tagIDs.splice(r, 0, s), this.stackTop++, r === this.stackTop && this._updateCurrentElement(), this.current && void 0 !== this.currentTagId && this.handler.onItemPush(this.current, this.currentTagId, r === this.stackTop)
  }
  popUntilTagNamePopped(e) {
   let t = this.stackTop + 1;
   do t = this.tagIDs.lastIndexOf(e, t - 1); while (t > 0 && this.treeAdapter.getNamespaceURI(this.items[t]) !== D.HTML) this.shortenToLength(Math.max(t, 0))
  }
  shortenToLength(e) {
   for (; this.stackTop >= e;) {
    let t = this.current;
    this.tmplCount > 0 && this._isInTemplate() && (this.tmplCount -= 1), this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(t, this.stackTop < e)
   }
  }
  popUntilElementPopped(e) {
   let t = this._indexOf(e);
   this.shortenToLength(Math.max(t, 0))
  }
  popUntilPopped(e, t) {
   let s = this._indexOfTagNames(e, t);
   this.shortenToLength(Math.max(s, 0))
  }
  popUntilNumberedHeaderPopped() {
   this.popUntilPopped(ep, D.HTML)
  }
  popUntilTableCellPopped() {
   this.popUntilPopped(eF, D.HTML)
  }
  popAllUpToHtmlElement() {
   this.tmplCount = 0, this.shortenToLength(1)
  }
  _indexOfTagNames(e, t) {
   for (let s = this.stackTop; s >= 0; s--)
    if (e.has(this.tagIDs[s]) && this.treeAdapter.getNamespaceURI(this.items[s]) === t) return s;
   return -1
  }
  clearBackTo(e, t) {
   let s = this._indexOfTagNames(e, t);
   this.shortenToLength(s + 1)
  }
  clearBackToTableContext() {
   this.clearBackTo(eU, D.HTML)
  }
  clearBackToTableBodyContext() {
   this.clearBackTo(eB, D.HTML)
  }
  clearBackToTableRowContext() {
   this.clearBackTo(eb, D.HTML)
  }
  remove(e) {
   let t = this._indexOf(e);
   t >= 0 && (t === this.stackTop ? this.pop() : (this.items.splice(t, 1), this.tagIDs.splice(t, 1), this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(e, !1)))
  }
  tryPeekProperlyNestedBodyElement() {
   return this.stackTop >= 1 && this.tagIDs[1] === L.BODY ? this.items[1] : null
  }
  contains(e) {
   return this._indexOf(e) > -1
  }
  getCommonAncestor(e) {
   let t = this._indexOf(e) - 1;
   return t >= 0 ? this.items[t] : null
  }
  isRootHtmlElementCurrent() {
   return 0 === this.stackTop && this.tagIDs[0] === L.HTML
  }
  hasInDynamicScope(e, t) {
   for (let s = this.stackTop; s >= 0; s--) {
    let r = this.tagIDs[s];
    switch (this.treeAdapter.getNamespaceURI(this.items[s])) {
     case D.HTML:
      if (r === e) return !0;
      if (t.has(r)) return !1;
      break;
     case D.SVG:
      if (eM.has(r)) return !1;
      break;
     case D.MATHML:
      if (eP.has(r)) return !1
    }
   }
   return !0
  }
  hasInScope(e) {
   return this.hasInDynamicScope(e, eg)
  }
  hasInListItemScope(e) {
   return this.hasInDynamicScope(e, eL)
  }
  hasInButtonScope(e) {
   return this.hasInDynamicScope(e, ek)
  }
  hasNumberedHeaderInScope() {
   for (let e = this.stackTop; e >= 0; e--) {
    let t = this.tagIDs[e];
    switch (this.treeAdapter.getNamespaceURI(this.items[e])) {
     case D.HTML:
      if (ep.has(t)) return !0;
      if (eg.has(t)) return !1;
      break;
     case D.SVG:
      if (eM.has(t)) return !1;
      break;
     case D.MATHML:
      if (eP.has(t)) return !1
    }
   }
   return !0
  }
  hasInTableScope(e) {
   for (let t = this.stackTop; t >= 0; t--)
    if (this.treeAdapter.getNamespaceURI(this.items[t]) === D.HTML) switch (this.tagIDs[t]) {
     case e:
      return !0;
     case L.TABLE:
     case L.HTML:
      return !1
    }
   return !0
  }
  hasTableBodyContextInTableScope() {
   for (let e = this.stackTop; e >= 0; e--)
    if (this.treeAdapter.getNamespaceURI(this.items[e]) === D.HTML) switch (this.tagIDs[e]) {
     case L.TBODY:
     case L.THEAD:
     case L.TFOOT:
      return !0;
     case L.TABLE:
     case L.HTML:
      return !1
    }
   return !0
  }
  hasInSelectScope(e) {
   for (let t = this.stackTop; t >= 0; t--)
    if (this.treeAdapter.getNamespaceURI(this.items[t]) === D.HTML) switch (this.tagIDs[t]) {
     case e:
      return !0;
     case L.OPTION:
     case L.OPTGROUP:
      break;
     default:
      return !1
    }
   return !0
  }
  generateImpliedEndTags() {
   for (; void 0 !== this.currentTagId && eO.has(this.currentTagId);) this.pop()
  }
  generateImpliedEndTagsThoroughly() {
   for (; void 0 !== this.currentTagId && eR.has(this.currentTagId);) this.pop()
  }
  generateImpliedEndTagsWithExclusion(e) {
   for (; void 0 !== this.currentTagId && this.currentTagId !== e && eR.has(this.currentTagId);) this.pop()
  }
 }(d = P || (P = {}))[d.Marker = 0] = "Marker", d[d.Element = 1] = "Element";
 let ey = {
  type: P.Marker
 };
 class ex {
  constructor(e) {
   this.treeAdapter = e, this.entries = [], this.bookmark = null
  }
  _getNoahArkConditionCandidates(e, t) {
   let s = [],
    r = t.length,
    a = this.treeAdapter.getTagName(e),
    i = this.treeAdapter.getNamespaceURI(e);
   for (let e = 0; e < this.entries.length; e++) {
    let t = this.entries[e];
    if (t.type === P.Marker) break;
    let {
     element: n
    } = t;
    if (this.treeAdapter.getTagName(n) === a && this.treeAdapter.getNamespaceURI(n) === i) {
     let t = this.treeAdapter.getAttrList(n);
     t.length === r && s.push({
      idx: e,
      attrs: t
     })
    }
   }
   return s
  }
  _ensureNoahArkCondition(e) {
   if (this.entries.length < 3) return;
   let t = this.treeAdapter.getAttrList(e),
    s = this._getNoahArkConditionCandidates(e, t);
   if (s.length < 3) return;
   let r = new Map(t.map(e => [e.name, e.value])),
    a = 0;
   for (let e = 0; e < s.length; e++) {
    let t = s[e];
    t.attrs.every(e => r.get(e.name) === e.value) && (a += 1) >= 3 && this.entries.splice(t.idx, 1)
   }
  }
  insertMarker() {
   this.entries.unshift(ey)
  }
  pushElement(e, t) {
   this._ensureNoahArkCondition(e), this.entries.unshift({
    type: P.Element,
    element: e,
    token: t
   })
  }
  insertElementAfterBookmark(e, t) {
   let s = this.entries.indexOf(this.bookmark);
   this.entries.splice(s, 0, {
    type: P.Element,
    element: e,
    token: t
   })
  }
  removeEntry(e) {
   let t = this.entries.indexOf(e); - 1 !== t && this.entries.splice(t, 1)
  }
  clearToLastMarker() {
   let e = this.entries.indexOf(ey); - 1 === e ? this.entries.length = 0 : this.entries.splice(0, e + 1)
  }
  getElementEntryInScopeWithTagName(e) {
   let t = this.entries.find(t => t.type === P.Marker || this.treeAdapter.getTagName(t.element) === e);
   return t && t.type === P.Element ? t : null
  }
  getElementEntry(e) {
   return this.entries.find(t => t.type === P.Element && t.element === e)
  }
 }
 let eG = {
   createDocument: () => ({
    nodeName: "#document",
    mode: R.NO_QUIRKS,
    childNodes: []
   }),
   createDocumentFragment: () => ({
    nodeName: "#document-fragment",
    childNodes: []
   }),
   createElement: (e, t, s) => ({
    nodeName: e,
    tagName: e,
    attrs: s,
    namespaceURI: t,
    childNodes: [],
    parentNode: null
   }),
   createCommentNode: e => ({
    nodeName: "#comment",
    data: e,
    parentNode: null
   }),
   createTextNode: e => ({
    nodeName: "#text",
    value: e,
    parentNode: null
   }),
   appendChild(e, t) {
    e.childNodes.push(t), t.parentNode = e
   },
   insertBefore(e, t, s) {
    let r = e.childNodes.indexOf(s);
    e.childNodes.splice(r, 0, t), t.parentNode = e
   },
   setTemplateContent(e, t) {
    e.content = t
   },
   getTemplateContent: e => e.content,
   setDocumentType(e, t, s, r) {
    let a = e.childNodes.find(e => "#documentType" === e.nodeName);
    a ? (a.name = t, a.publicId = s, a.systemId = r) : eG.appendChild(e, {
     nodeName: "#documentType",
     name: t,
     publicId: s,
     systemId: r,
     parentNode: null
    })
   },
   setDocumentMode(e, t) {
    e.mode = t
   },
   getDocumentMode: e => e.mode,
   detachNode(e) {
    if (e.parentNode) {
     let t = e.parentNode.childNodes.indexOf(e);
     e.parentNode.childNodes.splice(t, 1), e.parentNode = null
    }
   },
   insertText(e, t) {
    if (e.childNodes.length > 0) {
     let s = e.childNodes[e.childNodes.length - 1];
     if (eG.isTextNode(s)) {
      s.value += t;
      return
     }
    }
    eG.appendChild(e, eG.createTextNode(t))
   },
   insertTextBefore(e, t, s) {
    let r = e.childNodes[e.childNodes.indexOf(s) - 1];
    r && eG.isTextNode(r) ? r.value += t : eG.insertBefore(e, eG.createTextNode(t), s)
   },
   adoptAttributes(e, t) {
    let s = new Set(e.attrs.map(e => e.name));
    for (let r = 0; r < t.length; r++) s.has(t[r].name) || e.attrs.push(t[r])
   },
   getFirstChild: e => e.childNodes[0],
   getChildNodes: e => e.childNodes,
   getParentNode: e => e.parentNode,
   getAttrList: e => e.attrs,
   getTagName: e => e.tagName,
   getNamespaceURI: e => e.namespaceURI,
   getTextNodeContent: e => e.value,
   getCommentNodeContent: e => e.data,
   getDocumentTypeNodeName: e => e.name,
   getDocumentTypeNodePublicId: e => e.publicId,
   getDocumentTypeNodeSystemId: e => e.systemId,
   isTextNode: e => "#text" === e.nodeName,
   isCommentNode: e => "#comment" === e.nodeName,
   isDocumentTypeNode: e => "#documentType" === e.nodeName,
   isElementNode: e => Object.prototype.hasOwnProperty.call(e, "tagName"),
   setNodeSourceCodeLocation(e, t) {
    e.sourceCodeLocation = t
   },
   getNodeSourceCodeLocation: e => e.sourceCodeLocation,
   updateNodeSourceCodeLocation(e, t) {
    e.sourceCodeLocation = {
     ...e.sourceCodeLocation,
     ...t
    }
   }
  },
  ew = "html",
  ev = ["+//silmaril//dtd html pro v0r11 19970101//", "-//as//dtd html 3.0 aswedit + extensions//", "-//advasoft ltd//dtd html 3.0 aswedit + extensions//", "-//ietf//dtd html 2.0 level 1//", "-//ietf//dtd html 2.0 level 2//", "-//ietf//dtd html 2.0 strict level 1//", "-//ietf//dtd html 2.0 strict level 2//", "-//ietf//dtd html 2.0 strict//", "-//ietf//dtd html 2.0//", "-//ietf//dtd html 2.1e//", "-//ietf//dtd html 3.0//", "-//ietf//dtd html 3.2 final//", "-//ietf//dtd html 3.2//", "-//ietf//dtd html 3//", "-//ietf//dtd html level 0//", "-//ietf//dtd html level 1//", "-//ietf//dtd html level 2//", "-//ietf//dtd html level 3//", "-//ietf//dtd html strict level 0//", "-//ietf//dtd html strict level 1//", "-//ietf//dtd html strict level 2//", "-//ietf//dtd html strict level 3//", "-//ietf//dtd html strict//", "-//ietf//dtd html//", "-//metrius//dtd metrius presentational//", "-//microsoft//dtd internet explorer 2.0 html strict//", "-//microsoft//dtd internet explorer 2.0 html//", "-//microsoft//dtd internet explorer 2.0 tables//", "-//microsoft//dtd internet explorer 3.0 html strict//", "-//microsoft//dtd internet explorer 3.0 html//", "-//microsoft//dtd internet explorer 3.0 tables//", "-//netscape comm. corp.//dtd html//", "-//netscape comm. corp.//dtd strict html//", "-//o'reilly and associates//dtd html 2.0//", "-//o'reilly and associates//dtd html extended 1.0//", "-//o'reilly and associates//dtd html extended relaxed 1.0//", "-//sq//dtd html 2.0 hotmetal + extensions//", "-//softquad software//dtd hotmetal pro 6.0::19990601::extensions to html 4.0//", "-//softquad//dtd hotmetal pro 4.0::19971010::extensions to html 4.0//", "-//spyglass//dtd html 2.0 extended//", "-//sun microsystems corp.//dtd hotjava html//", "-//sun microsystems corp.//dtd hotjava strict html//", "-//w3c//dtd html 3 1995-03-24//", "-//w3c//dtd html 3.2 draft//", "-//w3c//dtd html 3.2 final//", "-//w3c//dtd html 3.2//", "-//w3c//dtd html 3.2s draft//", "-//w3c//dtd html 4.0 frameset//", "-//w3c//dtd html 4.0 transitional//", "-//w3c//dtd html experimental 19960712//", "-//w3c//dtd html experimental 970421//", "-//w3c//dtd w3 html//", "-//w3o//dtd w3 html 3.0//", "-//webtechs//dtd mozilla html 2.0//", "-//webtechs//dtd mozilla html//"],
  eY = [...ev, "-//w3c//dtd html 4.01 frameset//", "-//w3c//dtd html 4.01 transitional//"],
  eQ = new Set(["-//w3o//dtd w3 html strict 3.0//en//", "-/w3c/dtd html 4.0 transitional/en", "html"]),
  eW = ["-//w3c//dtd xhtml 1.0 frameset//", "-//w3c//dtd xhtml 1.0 transitional//"],
  eq = [...eW, "-//w3c//dtd html 4.01 frameset//", "-//w3c//dtd html 4.01 transitional//"];

 function ej(e, t) {
  return t.some(t => e.startsWith(t))
 }
 let eK = new Map(["attributeName", "attributeType", "baseFrequency", "baseProfile", "calcMode", "clipPathUnits", "diffuseConstant", "edgeMode", "filterUnits", "glyphRef", "gradientTransform", "gradientUnits", "kernelMatrix", "kernelUnitLength", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "limitingConeAngle", "markerHeight", "markerUnits", "markerWidth", "maskContentUnits", "maskUnits", "numOctaves", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "refX", "refY", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "specularConstant", "specularExponent", "spreadMethod", "startOffset", "stdDeviation", "stitchTiles", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textLength", "viewBox", "viewTarget", "xChannelSelector", "yChannelSelector", "zoomAndPan"].map(e => [e.toLowerCase(), e])),
  eX = new Map([
   ["xlink:actuate", {
    prefix: "xlink",
    name: "actuate",
    namespace: D.XLINK
   }],
   ["xlink:arcrole", {
    prefix: "xlink",
    name: "arcrole",
    namespace: D.XLINK
   }],
   ["xlink:href", {
    prefix: "xlink",
    name: "href",
    namespace: D.XLINK
   }],
   ["xlink:role", {
    prefix: "xlink",
    name: "role",
    namespace: D.XLINK
   }],
   ["xlink:show", {
    prefix: "xlink",
    name: "show",
    namespace: D.XLINK
   }],
   ["xlink:title", {
    prefix: "xlink",
    name: "title",
    namespace: D.XLINK
   }],
   ["xlink:type", {
    prefix: "xlink",
    name: "type",
    namespace: D.XLINK
   }],
   ["xml:lang", {
    prefix: "xml",
    name: "lang",
    namespace: D.XML
   }],
   ["xml:space", {
    prefix: "xml",
    name: "space",
    namespace: D.XML
   }],
   ["xmlns", {
    prefix: "",
    name: "xmlns",
    namespace: D.XMLNS
   }],
   ["xmlns:xlink", {
    prefix: "xmlns",
    name: "xlink",
    namespace: D.XMLNS
   }]
  ]),
  eV = new Map(["altGlyph", "altGlyphDef", "altGlyphItem", "animateColor", "animateMotion", "animateTransform", "clipPath", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "foreignObject", "glyphRef", "linearGradient", "radialGradient", "textPath"].map(e => [e.toLowerCase(), e])),
  ez = new Set([L.B, L.BIG, L.BLOCKQUOTE, L.BODY, L.BR, L.CENTER, L.CODE, L.DD, L.DIV, L.DL, L.DT, L.EM, L.EMBED, L.H1, L.H2, L.H3, L.H4, L.H5, L.H6, L.HEAD, L.HR, L.I, L.IMG, L.LI, L.LISTING, L.MENU, L.META, L.NOBR, L.OL, L.P, L.PRE, L.RUBY, L.S, L.SMALL, L.SPAN, L.STRONG, L.STRIKE, L.SUB, L.SUP, L.TABLE, L.TT, L.U, L.UL, L.VAR]);

 function e$(e) {
  for (let t = 0; t < e.attrs.length; t++)
   if ("definitionurl" === e.attrs[t].name) {
    e.attrs[t].name = "definitionURL";
    break
   }
 }

 function eJ(e) {
  for (let t = 0; t < e.attrs.length; t++) {
   let s = eK.get(e.attrs[t].name);
   null != s && (e.attrs[t].name = s)
  }
 }

 function eZ(e) {
  for (let t = 0; t < e.attrs.length; t++) {
   let s = eX.get(e.attrs[t].name);
   s && (e.attrs[t].prefix = s.prefix, e.attrs[t].name = s.name, e.attrs[t].namespace = s.namespace)
  }
 }(m = M || (M = {}))[m.INITIAL = 0] = "INITIAL", m[m.BEFORE_HTML = 1] = "BEFORE_HTML", m[m.BEFORE_HEAD = 2] = "BEFORE_HEAD", m[m.IN_HEAD = 3] = "IN_HEAD", m[m.IN_HEAD_NO_SCRIPT = 4] = "IN_HEAD_NO_SCRIPT", m[m.AFTER_HEAD = 5] = "AFTER_HEAD", m[m.IN_BODY = 6] = "IN_BODY", m[m.TEXT = 7] = "TEXT", m[m.IN_TABLE = 8] = "IN_TABLE", m[m.IN_TABLE_TEXT = 9] = "IN_TABLE_TEXT", m[m.IN_CAPTION = 10] = "IN_CAPTION", m[m.IN_COLUMN_GROUP = 11] = "IN_COLUMN_GROUP", m[m.IN_TABLE_BODY = 12] = "IN_TABLE_BODY", m[m.IN_ROW = 13] = "IN_ROW", m[m.IN_CELL = 14] = "IN_CELL", m[m.IN_SELECT = 15] = "IN_SELECT", m[m.IN_SELECT_IN_TABLE = 16] = "IN_SELECT_IN_TABLE", m[m.IN_TEMPLATE = 17] = "IN_TEMPLATE", m[m.AFTER_BODY = 18] = "AFTER_BODY", m[m.IN_FRAMESET = 19] = "IN_FRAMESET", m[m.AFTER_FRAMESET = 20] = "AFTER_FRAMESET", m[m.AFTER_AFTER_BODY = 21] = "AFTER_AFTER_BODY", m[m.AFTER_AFTER_FRAMESET = 22] = "AFTER_AFTER_FRAMESET";
 let e0 = {
   startLine: -1,
   startCol: -1,
   startOffset: -1,
   endLine: -1,
   endCol: -1,
   endOffset: -1
  },
  e1 = new Set([L.TABLE, L.TBODY, L.TFOOT, L.THEAD, L.TR]),
  e3 = {
   scriptingEnabled: !0,
   sourceCodeLocationInfo: !1,
   treeAdapter: eG,
   onParseError: null
  };
 class e2 {
  constructor(e, t, s = null, r = null) {
   this.fragmentContext = s, this.scriptHandler = r, this.currentToken = null, this.stopped = !1, this.insertionMode = M.INITIAL, this.originalInsertionMode = M.INITIAL, this.headElement = null, this.formElement = null, this.currentNotInHTML = !1, this.tmplInsertionModeStack = [], this.pendingCharacterTokens = [], this.hasNonWhitespacePendingCharacterToken = !1, this.framesetOk = !0, this.skipNextNewLine = !1, this.fosterParentingEnabled = !1, this.options = {
    ...e3,
    ...e
   }, this.treeAdapter = this.options.treeAdapter, this.onParseError = this.options.onParseError, this.onParseError && (this.options.sourceCodeLocationInfo = !0), this.document = null != t ? t : this.treeAdapter.createDocument(), this.tokenizer = new eD(this.options, this), this.activeFormattingElements = new ex(this.treeAdapter), this.fragmentContextID = s ? ed(this.treeAdapter.getTagName(s)) : L.UNKNOWN, this._setContextModes(null != s ? s : this.document, this.fragmentContextID), this.openElements = new eH(this.document, this.treeAdapter, this)
  }
  static parse(e, t) {
   let s = new this(t);
   return s.tokenizer.write(e, !0), s.document
  }
  static getFragmentParser(e, t) {
   let s = {
    ...e3,
    ...t
   };
   null != e || (e = s.treeAdapter.createElement(g.TEMPLATE, D.HTML, []));
   let r = s.treeAdapter.createElement("documentmock", D.HTML, []),
    a = new this(s, r, e);
   return a.fragmentContextID === L.TEMPLATE && a.tmplInsertionModeStack.unshift(M.IN_TEMPLATE), a._initTokenizerForFragmentParsing(), a._insertFakeRootElement(), a._resetInsertionMode(), a._findFormInFragmentContext(), a
  }
  getFragment() {
   let e = this.treeAdapter.getFirstChild(this.document),
    t = this.treeAdapter.createDocumentFragment();
   return this._adoptNodes(e, t), t
  }
  _err(e, t, s) {
   var r;
   if (!this.onParseError) return;
   let a = null != (r = e.location) ? r : e0,
    i = {
     code: t,
     startLine: a.startLine,
     startCol: a.startCol,
     startOffset: a.startOffset,
     endLine: s ? a.startLine : a.endLine,
     endCol: s ? a.startCol : a.endCol,
     endOffset: s ? a.startOffset : a.endOffset
    };
   this.onParseError(i)
  }
  onItemPush(e, t, s) {
   var r, a;
   null == (a = (r = this.treeAdapter).onItemPush) || a.call(r, e), s && this.openElements.stackTop > 0 && this._setContextModes(e, t)
  }
  onItemPop(e, t) {
   var s, r;
   if (this.options.sourceCodeLocationInfo && this._setEndLocation(e, this.currentToken), null == (r = (s = this.treeAdapter).onItemPop) || r.call(s, e, this.openElements.current), t) {
    let e, t;
    0 === this.openElements.stackTop && this.fragmentContext ? (e = this.fragmentContext, t = this.fragmentContextID) : {
     current: e,
     currentTagId: t
    } = this.openElements, this._setContextModes(e, t)
   }
  }
  _setContextModes(e, t) {
   let s = e === this.document || e && this.treeAdapter.getNamespaceURI(e) === D.HTML;
   this.currentNotInHTML = !s, this.tokenizer.inForeignNode = !s && void 0 !== e && void 0 !== t && !this._isIntegrationPoint(t, e)
  }
  _switchToTextParsing(e, t) {
   this._insertElement(e, D.HTML), this.tokenizer.state = t, this.originalInsertionMode = this.insertionMode, this.insertionMode = M.TEXT
  }
  switchToPlaintextParsing() {
   this.insertionMode = M.TEXT, this.originalInsertionMode = M.IN_BODY, this.tokenizer.state = eu.PLAINTEXT
  }
  _getAdjustedCurrentElement() {
   return 0 === this.openElements.stackTop && this.fragmentContext ? this.fragmentContext : this.openElements.current
  }
  _findFormInFragmentContext() {
   let e = this.fragmentContext;
   for (; e;) {
    if (this.treeAdapter.getTagName(e) === g.FORM) {
     this.formElement = e;
     break
    }
    e = this.treeAdapter.getParentNode(e)
   }
  }
  _initTokenizerForFragmentParsing() {
   if (this.fragmentContext && this.treeAdapter.getNamespaceURI(this.fragmentContext) === D.HTML) switch (this.fragmentContextID) {
    case L.TITLE:
    case L.TEXTAREA:
     this.tokenizer.state = eu.RCDATA;
     break;
    case L.STYLE:
    case L.XMP:
    case L.IFRAME:
    case L.NOEMBED:
    case L.NOFRAMES:
    case L.NOSCRIPT:
     this.tokenizer.state = eu.RAWTEXT;
     break;
    case L.SCRIPT:
     this.tokenizer.state = eu.SCRIPT_DATA;
     break;
    case L.PLAINTEXT:
     this.tokenizer.state = eu.PLAINTEXT
   }
  }
  _setDocumentType(e) {
   let t = e.name || "",
    s = e.publicId || "",
    r = e.systemId || "";
   if (this.treeAdapter.setDocumentType(this.document, t, s, r), e.location) {
    let t = this.treeAdapter.getChildNodes(this.document).find(e => this.treeAdapter.isDocumentTypeNode(e));
    t && this.treeAdapter.setNodeSourceCodeLocation(t, e.location)
   }
  }
  _attachElementToTree(e, t) {
   if (this.options.sourceCodeLocationInfo) {
    let s = t && {
     ...t,
     startTag: t
    };
    this.treeAdapter.setNodeSourceCodeLocation(e, s)
   }
   if (this._shouldFosterParentOnInsertion()) this._fosterParentElement(e);
   else {
    let t = this.openElements.currentTmplContentOrNode;
    this.treeAdapter.appendChild(null != t ? t : this.document, e)
   }
  }
  _appendElement(e, t) {
   let s = this.treeAdapter.createElement(e.tagName, t, e.attrs);
   this._attachElementToTree(s, e.location)
  }
  _insertElement(e, t) {
   let s = this.treeAdapter.createElement(e.tagName, t, e.attrs);
   this._attachElementToTree(s, e.location), this.openElements.push(s, e.tagID)
  }
  _insertFakeElement(e, t) {
   let s = this.treeAdapter.createElement(e, D.HTML, []);
   this._attachElementToTree(s, null), this.openElements.push(s, t)
  }
  _insertTemplate(e) {
   let t = this.treeAdapter.createElement(e.tagName, D.HTML, e.attrs),
    s = this.treeAdapter.createDocumentFragment();
   this.treeAdapter.setTemplateContent(t, s), this._attachElementToTree(t, e.location), this.openElements.push(t, e.tagID), this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(s, null)
  }
  _insertFakeRootElement() {
   let e = this.treeAdapter.createElement(g.HTML, D.HTML, []);
   this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(e, null), this.treeAdapter.appendChild(this.openElements.current, e), this.openElements.push(e, L.HTML)
  }
  _appendCommentNode(e, t) {
   let s = this.treeAdapter.createCommentNode(e.data);
   this.treeAdapter.appendChild(t, s), this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(s, e.location)
  }
  _insertCharacters(e) {
   let t, s;
   if (this._shouldFosterParentOnInsertion() ? ({
     parent: t,
     beforeElement: s
    } = this._findFosterParentingLocation(), s ? this.treeAdapter.insertTextBefore(t, e.chars, s) : this.treeAdapter.insertText(t, e.chars)) : (t = this.openElements.currentTmplContentOrNode, this.treeAdapter.insertText(t, e.chars)), !e.location) return;
   let r = this.treeAdapter.getChildNodes(t),
    a = s ? r.lastIndexOf(s) : r.length,
    i = r[a - 1];
   if (this.treeAdapter.getNodeSourceCodeLocation(i)) {
    let {
     endLine: t,
     endCol: s,
     endOffset: r
    } = e.location;
    this.treeAdapter.updateNodeSourceCodeLocation(i, {
     endLine: t,
     endCol: s,
     endOffset: r
    })
   } else this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(i, e.location)
  }
  _adoptNodes(e, t) {
   for (let s = this.treeAdapter.getFirstChild(e); s; s = this.treeAdapter.getFirstChild(e)) this.treeAdapter.detachNode(s), this.treeAdapter.appendChild(t, s)
  }
  _setEndLocation(e, t) {
   if (this.treeAdapter.getNodeSourceCodeLocation(e) && t.location) {
    let s = t.location,
     r = this.treeAdapter.getTagName(e),
     a = t.type === u.END_TAG && r === t.tagName ? {
      endTag: {
       ...s
      },
      endLine: s.endLine,
      endCol: s.endCol,
      endOffset: s.endOffset
     } : {
      endLine: s.startLine,
      endCol: s.startCol,
      endOffset: s.startOffset
     };
    this.treeAdapter.updateNodeSourceCodeLocation(e, a)
   }
  }
  shouldProcessStartTagTokenInForeignContent(e) {
   let t, s;
   return !!this.currentNotInHTML && (0 === this.openElements.stackTop && this.fragmentContext ? (t = this.fragmentContext, s = this.fragmentContextID) : {
    current: t,
    currentTagId: s
   } = this.openElements, (e.tagID !== L.SVG || this.treeAdapter.getTagName(t) !== g.ANNOTATION_XML || this.treeAdapter.getNamespaceURI(t) !== D.MATHML) && (this.tokenizer.inForeignNode || (e.tagID === L.MGLYPH || e.tagID === L.MALIGNMARK) && void 0 !== s && !this._isIntegrationPoint(s, t, D.HTML)))
  }
  _processToken(e) {
   switch (e.type) {
    case u.CHARACTER:
     this.onCharacter(e);
     break;
    case u.NULL_CHARACTER:
     this.onNullCharacter(e);
     break;
    case u.COMMENT:
     this.onComment(e);
     break;
    case u.DOCTYPE:
     this.onDoctype(e);
     break;
    case u.START_TAG:
     this._processStartTag(e);
     break;
    case u.END_TAG:
     this.onEndTag(e);
     break;
    case u.EOF:
     this.onEof(e);
     break;
    case u.WHITESPACE_CHARACTER:
     this.onWhitespaceCharacter(e)
   }
  }
  _isIntegrationPoint(e, t, s) {
   let r = this.treeAdapter.getNamespaceURI(t),
    a = this.treeAdapter.getAttrList(t);
   return (!s || s === D.HTML) && function(e, t, s) {
    if (t === D.MATHML && e === L.ANNOTATION_XML) {
     for (let e = 0; e < s.length; e++)
      if (s[e].name === O.ENCODING) {
       let t = s[e].value.toLowerCase();
       return "text/html" === t || "application/xhtml+xml" === t
      }
    }
    return t === D.SVG && (e === L.FOREIGN_OBJECT || e === L.DESC || e === L.TITLE)
   }(e, r, a) || (!s || s === D.MATHML) && r === D.MATHML && (e === L.MI || e === L.MO || e === L.MN || e === L.MS || e === L.MTEXT)
  }
  _reconstructActiveFormattingElements() {
   let e = this.activeFormattingElements.entries.length;
   if (e) {
    let t = this.activeFormattingElements.entries.findIndex(e => e.type === P.Marker || this.openElements.contains(e.element)),
     s = -1 === t ? e - 1 : t - 1;
    for (let e = s; e >= 0; e--) {
     let t = this.activeFormattingElements.entries[e];
     this._insertElement(t.token, this.treeAdapter.getNamespaceURI(t.element)), t.element = this.openElements.current
    }
   }
  }
  _closeTableCell() {
   this.openElements.generateImpliedEndTags(), this.openElements.popUntilTableCellPopped(), this.activeFormattingElements.clearToLastMarker(), this.insertionMode = M.IN_ROW
  }
  _closePElement() {
   this.openElements.generateImpliedEndTagsWithExclusion(L.P), this.openElements.popUntilTagNamePopped(L.P)
  }
  _resetInsertionMode() {
   for (let e = this.openElements.stackTop; e >= 0; e--) switch (0 === e && this.fragmentContext ? this.fragmentContextID : this.openElements.tagIDs[e]) {
    case L.TR:
     this.insertionMode = M.IN_ROW;
     return;
    case L.TBODY:
    case L.THEAD:
    case L.TFOOT:
     this.insertionMode = M.IN_TABLE_BODY;
     return;
    case L.CAPTION:
     this.insertionMode = M.IN_CAPTION;
     return;
    case L.COLGROUP:
     this.insertionMode = M.IN_COLUMN_GROUP;
     return;
    case L.TABLE:
     this.insertionMode = M.IN_TABLE;
     return;
    case L.BODY:
     this.insertionMode = M.IN_BODY;
     return;
    case L.FRAMESET:
     this.insertionMode = M.IN_FRAMESET;
     return;
    case L.SELECT:
     return void this._resetInsertionModeForSelect(e);
    case L.TEMPLATE:
     this.insertionMode = this.tmplInsertionModeStack[0];
     return;
    case L.HTML:
     this.insertionMode = this.headElement ? M.AFTER_HEAD : M.BEFORE_HEAD;
     return;
    case L.TD:
    case L.TH:
     if (e > 0) {
      this.insertionMode = M.IN_CELL;
      return
     }
     break;
    case L.HEAD:
     if (e > 0) {
      this.insertionMode = M.IN_HEAD;
      return
     }
   }
   this.insertionMode = M.IN_BODY
  }
  _resetInsertionModeForSelect(e) {
   if (e > 0)
    for (let t = e - 1; t > 0; t--) {
     let e = this.openElements.tagIDs[t];
     if (e === L.TEMPLATE) break;
     if (e === L.TABLE) {
      this.insertionMode = M.IN_SELECT_IN_TABLE;
      return
     }
    }
   this.insertionMode = M.IN_SELECT
  }
  _isElementCausesFosterParenting(e) {
   return e1.has(e)
  }
  _shouldFosterParentOnInsertion() {
   return this.fosterParentingEnabled && void 0 !== this.openElements.currentTagId && this._isElementCausesFosterParenting(this.openElements.currentTagId)
  }
  _findFosterParentingLocation() {
   for (let e = this.openElements.stackTop; e >= 0; e--) {
    let t = this.openElements.items[e];
    switch (this.openElements.tagIDs[e]) {
     case L.TEMPLATE:
      if (this.treeAdapter.getNamespaceURI(t) === D.HTML) return {
       parent: this.treeAdapter.getTemplateContent(t),
       beforeElement: null
      };
      break;
     case L.TABLE: {
      let s = this.treeAdapter.getParentNode(t);
      if (s) return {
       parent: s,
       beforeElement: t
      };
      return {
       parent: this.openElements.items[e - 1],
       beforeElement: null
      }
     }
    }
   }
   return {
    parent: this.openElements.items[0],
    beforeElement: null
   }
  }
  _fosterParentElement(e) {
   let t = this._findFosterParentingLocation();
   t.beforeElement ? this.treeAdapter.insertBefore(t.parent, e, t.beforeElement) : this.treeAdapter.appendChild(t.parent, e)
  }
  _isSpecialElement(e, t) {
   return eA[this.treeAdapter.getNamespaceURI(e)].has(t)
  }
  onCharacter(e) {
   if (this.skipNextNewLine = !1, this.tokenizer.inForeignNode) {
    var t, s;
    return void(t = this, s = e, t._insertCharacters(s), t.framesetOk = !1)
   }
   switch (this.insertionMode) {
    case M.INITIAL:
     e9(this, e);
     break;
    case M.BEFORE_HTML:
     e8(this, e);
     break;
    case M.BEFORE_HEAD:
     e7(this, e);
     break;
    case M.IN_HEAD:
     ts(this, e);
     break;
    case M.IN_HEAD_NO_SCRIPT:
     tr(this, e);
     break;
    case M.AFTER_HEAD:
     ta(this, e);
     break;
    case M.IN_BODY:
    case M.IN_CAPTION:
    case M.IN_CELL:
    case M.IN_TEMPLATE:
     to(this, e);
     break;
    case M.TEXT:
    case M.IN_SELECT:
    case M.IN_SELECT_IN_TABLE:
     this._insertCharacters(e);
     break;
    case M.IN_TABLE:
    case M.IN_TABLE_BODY:
    case M.IN_ROW:
     tA(this, e);
     break;
    case M.IN_TABLE_TEXT:
     tC(this, e);
     break;
    case M.IN_COLUMN_GROUP:
     tO(this, e);
     break;
    case M.AFTER_BODY:
     tU(this, e);
     break;
    case M.AFTER_AFTER_BODY:
     tF(this, e)
   }
  }
  onNullCharacter(e) {
   if (this.skipNextNewLine = !1, this.tokenizer.inForeignNode) {
    var t, s;
    return void(t = this, (s = e).chars = "�", t._insertCharacters(s))
   }
   switch (this.insertionMode) {
    case M.INITIAL:
     e9(this, e);
     break;
    case M.BEFORE_HTML:
     e8(this, e);
     break;
    case M.BEFORE_HEAD:
     e7(this, e);
     break;
    case M.IN_HEAD:
     ts(this, e);
     break;
    case M.IN_HEAD_NO_SCRIPT:
     tr(this, e);
     break;
    case M.AFTER_HEAD:
     ta(this, e);
     break;
    case M.TEXT:
     this._insertCharacters(e);
     break;
    case M.IN_TABLE:
    case M.IN_TABLE_BODY:
    case M.IN_ROW:
     tA(this, e);
     break;
    case M.IN_COLUMN_GROUP:
     tO(this, e);
     break;
    case M.AFTER_BODY:
     tU(this, e);
     break;
    case M.AFTER_AFTER_BODY:
     tF(this, e)
   }
  }
  onComment(e) {
   var t, s, r, a;
   if (this.skipNextNewLine = !1, this.currentNotInHTML) return void e5(this, e);
   switch (this.insertionMode) {
    case M.INITIAL:
    case M.BEFORE_HTML:
    case M.BEFORE_HEAD:
    case M.IN_HEAD:
    case M.IN_HEAD_NO_SCRIPT:
    case M.AFTER_HEAD:
    case M.IN_BODY:
    case M.IN_TABLE:
    case M.IN_CAPTION:
    case M.IN_COLUMN_GROUP:
    case M.IN_TABLE_BODY:
    case M.IN_ROW:
    case M.IN_CELL:
    case M.IN_SELECT:
    case M.IN_SELECT_IN_TABLE:
    case M.IN_TEMPLATE:
    case M.IN_FRAMESET:
    case M.AFTER_FRAMESET:
     e5(this, e);
     break;
    case M.IN_TABLE_TEXT:
     tS(this, e);
     break;
    case M.AFTER_BODY:
     t = this, s = e, t._appendCommentNode(s, t.openElements.items[0]);
     break;
    case M.AFTER_AFTER_BODY:
    case M.AFTER_AFTER_FRAMESET:
     r = this, a = e, r._appendCommentNode(a, r.document)
   }
  }
  onDoctype(e) {
   switch (this.skipNextNewLine = !1, this.insertionMode) {
    case M.INITIAL:
     ! function(e, t) {
      e._setDocumentType(t);
      let s = t.forceQuirks ? R.QUIRKS : function(e) {
       if (e.name !== ew) return R.QUIRKS;
       let {
        systemId: t
       } = e;
       if (t && "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd" === t.toLowerCase()) return R.QUIRKS;
       let {
        publicId: s
       } = e;
       if (null !== s) {
        if (s = s.toLowerCase(), eQ.has(s)) return R.QUIRKS;
        let e = null === t ? eY : ev;
        if (ej(s, e)) return R.QUIRKS;
        if (ej(s, e = null === t ? eW : eq)) return R.LIMITED_QUIRKS
       }
       return R.NO_QUIRKS
      }(t);
      (t.name !== ew || null !== t.publicId || null !== t.systemId && "about:legacy-compat" !== t.systemId) && e._err(t, p.nonConformingDoctype), e.treeAdapter.setDocumentMode(e.document, s), e.insertionMode = M.BEFORE_HTML
     }(this, e);
     break;
    case M.BEFORE_HEAD:
    case M.IN_HEAD:
    case M.IN_HEAD_NO_SCRIPT:
    case M.AFTER_HEAD:
     this._err(e, p.misplacedDoctype);
     break;
    case M.IN_TABLE_TEXT:
     tS(this, e)
   }
  }
  onStartTag(e) {
   this.skipNextNewLine = !1, this.currentToken = e, this._processStartTag(e), e.selfClosing && !e.ackSelfClosing && this._err(e, p.nonVoidHtmlElementStartTagWithTrailingSolidus)
  }
  _processStartTag(e) {
   this.shouldProcessStartTagTokenInForeignContent(e) ? function(e, t) {
    let s;
    if ((s = t.tagID) === L.FONT && t.attrs.some(({
      name: e
     }) => e === O.COLOR || e === O.SIZE || e === O.FACE) || ez.has(s)) tH(e), e._startTagOutsideForeignContent(t);
    else {
     let s = e._getAdjustedCurrentElement(),
      r = e.treeAdapter.getNamespaceURI(s);
     if (r === D.MATHML) e$(t);
     else if (r === D.SVG) {
      let e;
      null != (e = eV.get(t.tagName)) && (t.tagName = e, t.tagID = ed(t.tagName)), eJ(t)
     }
     eZ(t), t.selfClosing ? e._appendElement(t, r) : e._insertElement(t, r), t.ackSelfClosing = !0
    }
   }(this, e) : this._startTagOutsideForeignContent(e)
  }
  _startTagOutsideForeignContent(e) {
   switch (this.insertionMode) {
    case M.INITIAL:
     e9(this, e);
     break;
    case M.BEFORE_HTML:
     t = this, (s = e).tagID === L.HTML ? (t._insertElement(s, D.HTML), t.insertionMode = M.BEFORE_HEAD) : e8(t, s);
     break;
    case M.BEFORE_HEAD:
     var t, s, r, a, i, n, o, c, E, l, T, h, _ = this,
      d = e;
     switch (d.tagID) {
      case L.HTML:
       th(_, d);
       break;
      case L.HEAD:
       _._insertElement(d, D.HTML), _.headElement = _.openElements.current, _.insertionMode = M.IN_HEAD;
       break;
      default:
       e7(_, d)
     }
     break;
    case M.IN_HEAD:
     te(this, e);
     break;
    case M.IN_HEAD_NO_SCRIPT:
     var m = this,
      A = e;
     switch (A.tagID) {
      case L.HTML:
       th(m, A);
       break;
      case L.BASEFONT:
      case L.BGSOUND:
      case L.HEAD:
      case L.LINK:
      case L.META:
      case L.NOFRAMES:
      case L.STYLE:
       te(m, A);
       break;
      case L.NOSCRIPT:
       m._err(A, p.nestedNoscriptInHead);
       break;
      default:
       tr(m, A)
     }
     break;
    case M.AFTER_HEAD:
     var u = this,
      N = e;
     switch (N.tagID) {
      case L.HTML:
       th(u, N);
       break;
      case L.BODY:
       u._insertElement(N, D.HTML), u.framesetOk = !1, u.insertionMode = M.IN_BODY;
       break;
      case L.FRAMESET:
       u._insertElement(N, D.HTML), u.insertionMode = M.IN_FRAMESET;
       break;
      case L.BASE:
      case L.BASEFONT:
      case L.BGSOUND:
      case L.LINK:
      case L.META:
      case L.NOFRAMES:
      case L.SCRIPT:
      case L.STYLE:
      case L.TEMPLATE:
      case L.TITLE:
       u._err(N, p.abandonedHeadElementChild), u.openElements.push(u.headElement, L.HEAD), te(u, N), u.openElements.remove(u.headElement);
       break;
      case L.HEAD:
       u._err(N, p.misplacedStartTagForHeadElement);
       break;
      default:
       ta(u, N)
     }
     break;
    case M.IN_BODY:
     th(this, e);
     break;
    case M.IN_TABLE:
     tp(this, e);
     break;
    case M.IN_TABLE_TEXT:
     tS(this, e);
     break;
    case M.IN_CAPTION:
     let I;
     r = this, I = (a = e).tagID, tf.has(I) ? r.openElements.hasInTableScope(L.CAPTION) && (r.openElements.generateImpliedEndTags(), r.openElements.popUntilTagNamePopped(L.CAPTION), r.activeFormattingElements.clearToLastMarker(), r.insertionMode = M.IN_TABLE, tp(r, a)) : th(r, a);
     break;
    case M.IN_COLUMN_GROUP:
     tD(this, e);
     break;
    case M.IN_TABLE_BODY:
     tR(this, e);
     break;
    case M.IN_ROW:
     tL(this, e);
     break;
    case M.IN_CELL:
     let C;
     i = this, C = (n = e).tagID, tf.has(C) ? (i.openElements.hasInTableScope(L.TD) || i.openElements.hasInTableScope(L.TH)) && (i._closeTableCell(), tL(i, n)) : th(i, n);
     break;
    case M.IN_SELECT:
     tP(this, e);
     break;
    case M.IN_SELECT_IN_TABLE:
     let S;
     o = this, (S = (c = e).tagID) === L.CAPTION || S === L.TABLE || S === L.TBODY || S === L.TFOOT || S === L.THEAD || S === L.TR || S === L.TD || S === L.TH ? (o.openElements.popUntilTagNamePopped(L.SELECT), o._resetInsertionMode(), o._processStartTag(c)) : tP(o, c);
     break;
    case M.IN_TEMPLATE:
     var f = this,
      O = e;
     switch (O.tagID) {
      case L.BASE:
      case L.BASEFONT:
      case L.BGSOUND:
      case L.LINK:
      case L.META:
      case L.NOFRAMES:
      case L.SCRIPT:
      case L.STYLE:
      case L.TEMPLATE:
      case L.TITLE:
       te(f, O);
       break;
      case L.CAPTION:
      case L.COLGROUP:
      case L.TBODY:
      case L.TFOOT:
      case L.THEAD:
       f.tmplInsertionModeStack[0] = M.IN_TABLE, f.insertionMode = M.IN_TABLE, tp(f, O);
       break;
      case L.COL:
       f.tmplInsertionModeStack[0] = M.IN_COLUMN_GROUP, f.insertionMode = M.IN_COLUMN_GROUP, tD(f, O);
       break;
      case L.TR:
       f.tmplInsertionModeStack[0] = M.IN_TABLE_BODY, f.insertionMode = M.IN_TABLE_BODY, tR(f, O);
       break;
      case L.TD:
      case L.TH:
       f.tmplInsertionModeStack[0] = M.IN_ROW, f.insertionMode = M.IN_ROW, tL(f, O);
       break;
      default:
       f.tmplInsertionModeStack[0] = M.IN_BODY, f.insertionMode = M.IN_BODY, th(f, O)
     }
     break;
    case M.AFTER_BODY:
     E = this, (l = e).tagID === L.HTML ? th(E, l) : tU(E, l);
     break;
    case M.IN_FRAMESET:
     var R = this,
      g = e;
     switch (g.tagID) {
      case L.HTML:
       th(R, g);
       break;
      case L.FRAMESET:
       R._insertElement(g, D.HTML);
       break;
      case L.FRAME:
       R._appendElement(g, D.HTML), g.ackSelfClosing = !0;
       break;
      case L.NOFRAMES:
       te(R, g)
     }
     break;
    case M.AFTER_FRAMESET:
     var k = this,
      P = e;
     switch (P.tagID) {
      case L.HTML:
       th(k, P);
       break;
      case L.NOFRAMES:
       te(k, P)
     }
     break;
    case M.AFTER_AFTER_BODY:
     T = this, (h = e).tagID === L.HTML ? th(T, h) : tF(T, h);
     break;
    case M.AFTER_AFTER_FRAMESET:
     var b = this,
      B = e;
     switch (B.tagID) {
      case L.HTML:
       th(b, B);
       break;
      case L.NOFRAMES:
       te(b, B)
     }
   }
  }
  onEndTag(e) {
   this.skipNextNewLine = !1, this.currentToken = e, this.currentNotInHTML ? function(e, t) {
    if (t.tagID === L.P || t.tagID === L.BR) {
     tH(e), e._endTagOutsideForeignContent(t);
     return
    }
    for (let s = e.openElements.stackTop; s > 0; s--) {
     let r = e.openElements.items[s];
     if (e.treeAdapter.getNamespaceURI(r) === D.HTML) {
      e._endTagOutsideForeignContent(t);
      break
     }
     let a = e.treeAdapter.getTagName(r);
     if (a.toLowerCase() === t.tagName) {
      t.tagName = a, e.openElements.shortenToLength(s);
      break
     }
    }
   }(this, e) : this._endTagOutsideForeignContent(e)
  }
  _endTagOutsideForeignContent(e) {
   switch (this.insertionMode) {
    case M.INITIAL:
     e9(this, e);
     break;
    case M.BEFORE_HTML:
     let t;
     r = this, ((t = (a = e).tagID) === L.HTML || t === L.HEAD || t === L.BODY || t === L.BR) && e8(r, a);
     break;
    case M.BEFORE_HEAD:
     let s;
     i = this, (s = (n = e).tagID) === L.HEAD || s === L.BODY || s === L.HTML || s === L.BR ? e7(i, n) : i._err(n, p.endTagWithoutMatchingOpenElement);
     break;
    case M.IN_HEAD:
     var r, a, i, n, o, c, E, l, T, h, _, d, m = this,
      A = e;
     switch (A.tagID) {
      case L.HEAD:
       m.openElements.pop(), m.insertionMode = M.AFTER_HEAD;
       break;
      case L.BODY:
      case L.BR:
      case L.HTML:
       ts(m, A);
       break;
      case L.TEMPLATE:
       tt(m, A);
       break;
      default:
       m._err(A, p.endTagWithoutMatchingOpenElement)
     }
     break;
    case M.IN_HEAD_NO_SCRIPT:
     var u = this,
      N = e;
     switch (N.tagID) {
      case L.NOSCRIPT:
       u.openElements.pop(), u.insertionMode = M.IN_HEAD;
       break;
      case L.BR:
       tr(u, N);
       break;
      default:
       u._err(N, p.endTagWithoutMatchingOpenElement)
     }
     break;
    case M.AFTER_HEAD:
     var I = this,
      C = e;
     switch (C.tagID) {
      case L.BODY:
      case L.HTML:
      case L.BR:
       ta(I, C);
       break;
      case L.TEMPLATE:
       tt(I, C);
       break;
      default:
       I._err(C, p.endTagWithoutMatchingOpenElement)
     }
     break;
    case M.IN_BODY:
     td(this, e);
     break;
    case M.TEXT:
     o = this, e.tagID === L.SCRIPT && (null == (c = o.scriptHandler) || c.call(o, o.openElements.current)), o.openElements.pop(), o.insertionMode = o.originalInsertionMode;
     break;
    case M.IN_TABLE:
     tu(this, e);
     break;
    case M.IN_TABLE_TEXT:
     tS(this, e);
     break;
    case M.IN_CAPTION:
     var S = this,
      f = e;
     let D = f.tagID;
     switch (D) {
      case L.CAPTION:
      case L.TABLE:
       S.openElements.hasInTableScope(L.CAPTION) && (S.openElements.generateImpliedEndTags(), S.openElements.popUntilTagNamePopped(L.CAPTION), S.activeFormattingElements.clearToLastMarker(), S.insertionMode = M.IN_TABLE, D === L.TABLE && tu(S, f));
       break;
      case L.BODY:
      case L.COL:
      case L.COLGROUP:
      case L.HTML:
      case L.TBODY:
      case L.TD:
      case L.TFOOT:
      case L.TH:
      case L.THEAD:
      case L.TR:
       break;
      default:
       td(S, f)
     }
     break;
    case M.IN_COLUMN_GROUP:
     var O = this,
      R = e;
     switch (R.tagID) {
      case L.COLGROUP:
       O.openElements.currentTagId === L.COLGROUP && (O.openElements.pop(), O.insertionMode = M.IN_TABLE);
       break;
      case L.TEMPLATE:
       tt(O, R);
       break;
      case L.COL:
       break;
      default:
       tO(O, R)
     }
     break;
    case M.IN_TABLE_BODY:
     tg(this, e);
     break;
    case M.IN_ROW:
     tk(this, e);
     break;
    case M.IN_CELL:
     var g = this,
      k = e;
     let P = k.tagID;
     switch (P) {
      case L.TD:
      case L.TH:
       g.openElements.hasInTableScope(P) && (g.openElements.generateImpliedEndTags(), g.openElements.popUntilTagNamePopped(P), g.activeFormattingElements.clearToLastMarker(), g.insertionMode = M.IN_ROW);
       break;
      case L.TABLE:
      case L.TBODY:
      case L.TFOOT:
      case L.THEAD:
      case L.TR:
       g.openElements.hasInTableScope(P) && (g._closeTableCell(), tk(g, k));
       break;
      case L.BODY:
      case L.CAPTION:
      case L.COL:
      case L.COLGROUP:
      case L.HTML:
       break;
      default:
       td(g, k)
     }
     break;
    case M.IN_SELECT:
     tM(this, e);
     break;
    case M.IN_SELECT_IN_TABLE:
     let b;
     E = this, (b = (l = e).tagID) === L.CAPTION || b === L.TABLE || b === L.TBODY || b === L.TFOOT || b === L.THEAD || b === L.TR || b === L.TD || b === L.TH ? E.openElements.hasInTableScope(b) && (E.openElements.popUntilTagNamePopped(L.SELECT), E._resetInsertionMode(), E.onEndTag(l)) : tM(E, l);
     break;
    case M.IN_TEMPLATE:
     T = this, (h = e).tagID === L.TEMPLATE && tt(T, h);
     break;
    case M.AFTER_BODY:
     tB(this, e);
     break;
    case M.IN_FRAMESET:
     _ = this, e.tagID === L.FRAMESET && !_.openElements.isRootHtmlElementCurrent() && (_.openElements.pop(), _.fragmentContext || _.openElements.currentTagId === L.FRAMESET || (_.insertionMode = M.AFTER_FRAMESET));
     break;
    case M.AFTER_FRAMESET:
     d = this, e.tagID === L.HTML && (d.insertionMode = M.AFTER_AFTER_FRAMESET);
     break;
    case M.AFTER_AFTER_BODY:
     tF(this, e)
   }
  }
  onEof(e) {
   switch (this.insertionMode) {
    case M.INITIAL:
     e9(this, e);
     break;
    case M.BEFORE_HTML:
     e8(this, e);
     break;
    case M.BEFORE_HEAD:
     e7(this, e);
     break;
    case M.IN_HEAD:
     ts(this, e);
     break;
    case M.IN_HEAD_NO_SCRIPT:
     tr(this, e);
     break;
    case M.AFTER_HEAD:
     ta(this, e);
     break;
    case M.IN_BODY:
    case M.IN_TABLE:
    case M.IN_CAPTION:
    case M.IN_COLUMN_GROUP:
    case M.IN_TABLE_BODY:
    case M.IN_ROW:
    case M.IN_CELL:
    case M.IN_SELECT:
    case M.IN_SELECT_IN_TABLE:
     tm(this, e);
     break;
    case M.TEXT:
     var t, s;
     t = this, s = e, t._err(s, p.eofInElementThatCanContainOnlyText), t.openElements.pop(), t.insertionMode = t.originalInsertionMode, t.onEof(s);
     break;
    case M.IN_TABLE_TEXT:
     tS(this, e);
     break;
    case M.IN_TEMPLATE:
     tb(this, e);
     break;
    case M.AFTER_BODY:
    case M.IN_FRAMESET:
    case M.AFTER_FRAMESET:
    case M.AFTER_AFTER_BODY:
    case M.AFTER_AFTER_FRAMESET:
     e6(this, e)
   }
  }
  onWhitespaceCharacter(e) {
   if (this.skipNextNewLine && (this.skipNextNewLine = !1, e.chars.charCodeAt(0) === A.LINE_FEED)) {
    if (1 === e.chars.length) return;
    e.chars = e.chars.substr(1)
   }
   if (this.tokenizer.inForeignNode) return void this._insertCharacters(e);
   switch (this.insertionMode) {
    case M.IN_HEAD:
    case M.IN_HEAD_NO_SCRIPT:
    case M.AFTER_HEAD:
    case M.TEXT:
    case M.IN_COLUMN_GROUP:
    case M.IN_SELECT:
    case M.IN_SELECT_IN_TABLE:
    case M.IN_FRAMESET:
    case M.AFTER_FRAMESET:
     this._insertCharacters(e);
     break;
    case M.IN_BODY:
    case M.IN_CAPTION:
    case M.IN_CELL:
    case M.IN_TEMPLATE:
    case M.AFTER_BODY:
    case M.AFTER_AFTER_BODY:
    case M.AFTER_AFTER_FRAMESET:
     tn(this, e);
     break;
    case M.IN_TABLE:
    case M.IN_TABLE_BODY:
    case M.IN_ROW:
     tA(this, e);
     break;
    case M.IN_TABLE_TEXT:
     tI(this, e)
   }
  }
 }

 function e4(e, t) {
  for (let s = 0; s < 8; s++) {
   let s = function(e, t) {
    let s = e.activeFormattingElements.getElementEntryInScopeWithTagName(t.tagName);
    return s ? e.openElements.contains(s.element) ? e.openElements.hasInScope(t.tagID) || (s = null) : (e.activeFormattingElements.removeEntry(s), s = null) : t_(e, t), s
   }(e, t);
   if (!s) break;
   let r = function(e, t) {
    let s = null,
     r = e.openElements.stackTop;
    for (; r >= 0; r--) {
     let a = e.openElements.items[r];
     if (a === t.element) break;
     e._isSpecialElement(a, e.openElements.tagIDs[r]) && (s = a)
    }
    return s || (e.openElements.shortenToLength(Math.max(r, 0)), e.activeFormattingElements.removeEntry(t)), s
   }(e, s);
   if (!r) break;
   e.activeFormattingElements.bookmark = s;
   let a = function(e, t, s) {
     let r = t,
      a = e.openElements.getCommonAncestor(t);
     for (let i = 0, n = a; n !== s; i++, n = a) {
      a = e.openElements.getCommonAncestor(n);
      let s = e.activeFormattingElements.getElementEntry(n),
       o = s && i >= 3;
      !s || o ? (o && e.activeFormattingElements.removeEntry(s), e.openElements.remove(n)) : (n = function(e, t) {
       let s = e.treeAdapter.getNamespaceURI(t.element),
        r = e.treeAdapter.createElement(t.token.tagName, s, t.token.attrs);
       return e.openElements.replace(t.element, r), t.element = r, r
      }(e, s), r === t && (e.activeFormattingElements.bookmark = s), e.treeAdapter.detachNode(r), e.treeAdapter.appendChild(n, r), r = n)
     }
     return r
    }(e, r, s.element),
    i = e.openElements.getCommonAncestor(s.element);
   e.treeAdapter.detachNode(a), i && function(e, t, s) {
     let r = ed(e.treeAdapter.getTagName(t));
     if (e._isElementCausesFosterParenting(r)) e._fosterParentElement(s);
     else {
      let a = e.treeAdapter.getNamespaceURI(t);
      r === L.TEMPLATE && a === D.HTML && (t = e.treeAdapter.getTemplateContent(t)), e.treeAdapter.appendChild(t, s)
     }
    }(e, i, a),
    function(e, t, s) {
     let r = e.treeAdapter.getNamespaceURI(s.element),
      {
       token: a
      } = s,
      i = e.treeAdapter.createElement(a.tagName, r, a.attrs);
     e._adoptNodes(t, i), e.treeAdapter.appendChild(t, i), e.activeFormattingElements.insertElementAfterBookmark(i, a), e.activeFormattingElements.removeEntry(s), e.openElements.remove(s.element), e.openElements.insertAfter(t, i, a.tagID)
    }(e, r, s)
  }
 }

 function e5(e, t) {
  e._appendCommentNode(t, e.openElements.currentTmplContentOrNode)
 }

 function e6(e, t) {
  if (e.stopped = !0, t.location) {
   let s = 2 * !e.fragmentContext;
   for (let r = e.openElements.stackTop; r >= s; r--) e._setEndLocation(e.openElements.items[r], t);
   if (!e.fragmentContext && e.openElements.stackTop >= 0) {
    let s = e.openElements.items[0],
     r = e.treeAdapter.getNodeSourceCodeLocation(s);
    if (r && !r.endTag && (e._setEndLocation(s, t), e.openElements.stackTop >= 1)) {
     let s = e.openElements.items[1],
      r = e.treeAdapter.getNodeSourceCodeLocation(s);
     r && !r.endTag && e._setEndLocation(s, t)
    }
   }
  }
 }

 function e9(e, t) {
  e._err(t, p.missingDoctype, !0), e.treeAdapter.setDocumentMode(e.document, R.QUIRKS), e.insertionMode = M.BEFORE_HTML, e._processToken(t)
 }

 function e8(e, t) {
  e._insertFakeRootElement(), e.insertionMode = M.BEFORE_HEAD, e._processToken(t)
 }

 function e7(e, t) {
  e._insertFakeElement(g.HEAD, L.HEAD), e.headElement = e.openElements.current, e.insertionMode = M.IN_HEAD, e._processToken(t)
 }

 function te(e, t) {
  switch (t.tagID) {
   case L.HTML:
    th(e, t);
    break;
   case L.BASE:
   case L.BASEFONT:
   case L.BGSOUND:
   case L.LINK:
   case L.META:
    e._appendElement(t, D.HTML), t.ackSelfClosing = !0;
    break;
   case L.TITLE:
    e._switchToTextParsing(t, eu.RCDATA);
    break;
   case L.NOSCRIPT:
    e.options.scriptingEnabled ? e._switchToTextParsing(t, eu.RAWTEXT) : (e._insertElement(t, D.HTML), e.insertionMode = M.IN_HEAD_NO_SCRIPT);
    break;
   case L.NOFRAMES:
   case L.STYLE:
    e._switchToTextParsing(t, eu.RAWTEXT);
    break;
   case L.SCRIPT:
    e._switchToTextParsing(t, eu.SCRIPT_DATA);
    break;
   case L.TEMPLATE:
    e._insertTemplate(t), e.activeFormattingElements.insertMarker(), e.framesetOk = !1, e.insertionMode = M.IN_TEMPLATE, e.tmplInsertionModeStack.unshift(M.IN_TEMPLATE);
    break;
   case L.HEAD:
    e._err(t, p.misplacedStartTagForHeadElement);
    break;
   default:
    ts(e, t)
  }
 }

 function tt(e, t) {
  e.openElements.tmplCount > 0 ? (e.openElements.generateImpliedEndTagsThoroughly(), e.openElements.currentTagId !== L.TEMPLATE && e._err(t, p.closingOfElementWithOpenChildElements), e.openElements.popUntilTagNamePopped(L.TEMPLATE), e.activeFormattingElements.clearToLastMarker(), e.tmplInsertionModeStack.shift(), e._resetInsertionMode()) : e._err(t, p.endTagWithoutMatchingOpenElement)
 }

 function ts(e, t) {
  e.openElements.pop(), e.insertionMode = M.AFTER_HEAD, e._processToken(t)
 }

 function tr(e, t) {
  let s = t.type === u.EOF ? p.openElementsLeftAfterEof : p.disallowedContentInNoscriptInHead;
  e._err(t, s), e.openElements.pop(), e.insertionMode = M.IN_HEAD, e._processToken(t)
 }

 function ta(e, t) {
  e._insertFakeElement(g.BODY, L.BODY), e.insertionMode = M.IN_BODY, ti(e, t)
 }

 function ti(e, t) {
  switch (t.type) {
   case u.CHARACTER:
    to(e, t);
    break;
   case u.WHITESPACE_CHARACTER:
    tn(e, t);
    break;
   case u.COMMENT:
    e5(e, t);
    break;
   case u.START_TAG:
    th(e, t);
    break;
   case u.END_TAG:
    td(e, t);
    break;
   case u.EOF:
    tm(e, t)
  }
 }

 function tn(e, t) {
  e._reconstructActiveFormattingElements(), e._insertCharacters(t)
 }

 function to(e, t) {
  e._reconstructActiveFormattingElements(), e._insertCharacters(t), e.framesetOk = !1
 }

 function tc(e, t) {
  e._reconstructActiveFormattingElements(), e._appendElement(t, D.HTML), e.framesetOk = !1, t.ackSelfClosing = !0
 }

 function tE(e) {
  let t = ec(e, O.TYPE);
  return null != t && "hidden" === t.toLowerCase()
 }

 function tl(e, t) {
  e._switchToTextParsing(t, eu.RAWTEXT)
 }

 function tT(e, t) {
  e._reconstructActiveFormattingElements(), e._insertElement(t, D.HTML)
 }

 function th(e, t) {
  switch (t.tagID) {
   case L.I:
   case L.S:
   case L.B:
   case L.U:
   case L.EM:
   case L.TT:
   case L.BIG:
   case L.CODE:
   case L.FONT:
   case L.SMALL:
   case L.STRIKE:
   case L.STRONG:
    e._reconstructActiveFormattingElements(), e._insertElement(t, D.HTML), e.activeFormattingElements.pushElement(e.openElements.current, t);
    break;
   case L.A:
    let s;
    (s = e.activeFormattingElements.getElementEntryInScopeWithTagName(g.A)) && (e4(e, t), e.openElements.remove(s.element), e.activeFormattingElements.removeEntry(s)), e._reconstructActiveFormattingElements(), e._insertElement(t, D.HTML), e.activeFormattingElements.pushElement(e.openElements.current, t);
    break;
   case L.H1:
   case L.H2:
   case L.H3:
   case L.H4:
   case L.H5:
   case L.H6:
    e.openElements.hasInButtonScope(L.P) && e._closePElement(), void 0 !== e.openElements.currentTagId && ep.has(e.openElements.currentTagId) && e.openElements.pop(), e._insertElement(t, D.HTML);
    break;
   case L.P:
   case L.DL:
   case L.OL:
   case L.UL:
   case L.DIV:
   case L.DIR:
   case L.NAV:
   case L.MAIN:
   case L.MENU:
   case L.ASIDE:
   case L.CENTER:
   case L.FIGURE:
   case L.FOOTER:
   case L.HEADER:
   case L.HGROUP:
   case L.DIALOG:
   case L.DETAILS:
   case L.ADDRESS:
   case L.ARTICLE:
   case L.SEARCH:
   case L.SECTION:
   case L.SUMMARY:
   case L.FIELDSET:
   case L.BLOCKQUOTE:
   case L.FIGCAPTION:
    e.openElements.hasInButtonScope(L.P) && e._closePElement(), e._insertElement(t, D.HTML);
    break;
   case L.LI:
   case L.DD:
   case L.DT:
    e.framesetOk = !1;
    let r = t.tagID;
    for (let t = e.openElements.stackTop; t >= 0; t--) {
     let s = e.openElements.tagIDs[t];
     if (r === L.LI && s === L.LI || (r === L.DD || r === L.DT) && (s === L.DD || s === L.DT)) {
      e.openElements.generateImpliedEndTagsWithExclusion(s), e.openElements.popUntilTagNamePopped(s);
      break
     }
     if (s !== L.ADDRESS && s !== L.DIV && s !== L.P && e._isSpecialElement(e.openElements.items[t], s)) break
    }
    e.openElements.hasInButtonScope(L.P) && e._closePElement(), e._insertElement(t, D.HTML);
    break;
   case L.BR:
   case L.IMG:
   case L.WBR:
   case L.AREA:
   case L.EMBED:
   case L.KEYGEN:
    tc(e, t);
    break;
   case L.HR:
    e.openElements.hasInButtonScope(L.P) && e._closePElement(), e._appendElement(t, D.HTML), e.framesetOk = !1, t.ackSelfClosing = !0;
    break;
   case L.RB:
   case L.RTC:
    e.openElements.hasInScope(L.RUBY) && e.openElements.generateImpliedEndTags(), e._insertElement(t, D.HTML);
    break;
   case L.RT:
   case L.RP:
    e.openElements.hasInScope(L.RUBY) && e.openElements.generateImpliedEndTagsWithExclusion(L.RTC), e._insertElement(t, D.HTML);
    break;
   case L.PRE:
   case L.LISTING:
    e.openElements.hasInButtonScope(L.P) && e._closePElement(), e._insertElement(t, D.HTML), e.skipNextNewLine = !0, e.framesetOk = !1;
    break;
   case L.XMP:
    e.openElements.hasInButtonScope(L.P) && e._closePElement(), e._reconstructActiveFormattingElements(), e.framesetOk = !1, e._switchToTextParsing(t, eu.RAWTEXT);
    break;
   case L.SVG:
    e._reconstructActiveFormattingElements(), eJ(t), eZ(t), t.selfClosing ? e._appendElement(t, D.SVG) : e._insertElement(t, D.SVG), t.ackSelfClosing = !0;
    break;
   case L.HTML:
    0 === e.openElements.tmplCount && e.treeAdapter.adoptAttributes(e.openElements.items[0], t.attrs);
    break;
   case L.BASE:
   case L.LINK:
   case L.META:
   case L.STYLE:
   case L.TITLE:
   case L.SCRIPT:
   case L.BGSOUND:
   case L.BASEFONT:
   case L.TEMPLATE:
    te(e, t);
    break;
   case L.BODY:
    let a;
    (a = e.openElements.tryPeekProperlyNestedBodyElement()) && 0 === e.openElements.tmplCount && (e.framesetOk = !1, e.treeAdapter.adoptAttributes(a, t.attrs));
    break;
   case L.FORM:
    let i;
    i = e.openElements.tmplCount > 0, (!e.formElement || i) && (e.openElements.hasInButtonScope(L.P) && e._closePElement(), e._insertElement(t, D.HTML), i || (e.formElement = e.openElements.current));
    break;
   case L.NOBR:
    e._reconstructActiveFormattingElements(), e.openElements.hasInScope(L.NOBR) && (e4(e, t), e._reconstructActiveFormattingElements()), e._insertElement(t, D.HTML), e.activeFormattingElements.pushElement(e.openElements.current, t);
    break;
   case L.MATH:
    e._reconstructActiveFormattingElements(), e$(t), eZ(t), t.selfClosing ? e._appendElement(t, D.MATHML) : e._insertElement(t, D.MATHML), t.ackSelfClosing = !0;
    break;
   case L.TABLE:
    e.treeAdapter.getDocumentMode(e.document) !== R.QUIRKS && e.openElements.hasInButtonScope(L.P) && e._closePElement(), e._insertElement(t, D.HTML), e.framesetOk = !1, e.insertionMode = M.IN_TABLE;
    break;
   case L.INPUT:
    e._reconstructActiveFormattingElements(), e._appendElement(t, D.HTML), tE(t) || (e.framesetOk = !1), t.ackSelfClosing = !0;
    break;
   case L.PARAM:
   case L.TRACK:
   case L.SOURCE:
    e._appendElement(t, D.HTML), t.ackSelfClosing = !0;
    break;
   case L.IMAGE:
    t.tagName = g.IMG, t.tagID = L.IMG, tc(e, t);
    break;
   case L.BUTTON:
    e.openElements.hasInScope(L.BUTTON) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(L.BUTTON)), e._reconstructActiveFormattingElements(), e._insertElement(t, D.HTML), e.framesetOk = !1;
    break;
   case L.APPLET:
   case L.OBJECT:
   case L.MARQUEE:
    e._reconstructActiveFormattingElements(), e._insertElement(t, D.HTML), e.activeFormattingElements.insertMarker(), e.framesetOk = !1;
    break;
   case L.IFRAME:
    e.framesetOk = !1, e._switchToTextParsing(t, eu.RAWTEXT);
    break;
   case L.SELECT:
    e._reconstructActiveFormattingElements(), e._insertElement(t, D.HTML), e.framesetOk = !1, e.insertionMode = e.insertionMode === M.IN_TABLE || e.insertionMode === M.IN_CAPTION || e.insertionMode === M.IN_TABLE_BODY || e.insertionMode === M.IN_ROW || e.insertionMode === M.IN_CELL ? M.IN_SELECT_IN_TABLE : M.IN_SELECT;
    break;
   case L.OPTION:
   case L.OPTGROUP:
    e.openElements.currentTagId === L.OPTION && e.openElements.pop(), e._reconstructActiveFormattingElements(), e._insertElement(t, D.HTML);
    break;
   case L.NOEMBED:
   case L.NOFRAMES:
    tl(e, t);
    break;
   case L.FRAMESET:
    let n;
    n = e.openElements.tryPeekProperlyNestedBodyElement(), e.framesetOk && n && (e.treeAdapter.detachNode(n), e.openElements.popAllUpToHtmlElement(), e._insertElement(t, D.HTML), e.insertionMode = M.IN_FRAMESET);
    break;
   case L.TEXTAREA:
    e._insertElement(t, D.HTML), e.skipNextNewLine = !0, e.tokenizer.state = eu.RCDATA, e.originalInsertionMode = e.insertionMode, e.framesetOk = !1, e.insertionMode = M.TEXT;
    break;
   case L.NOSCRIPT:
    e.options.scriptingEnabled ? tl(e, t) : tT(e, t);
    break;
   case L.PLAINTEXT:
    e.openElements.hasInButtonScope(L.P) && e._closePElement(), e._insertElement(t, D.HTML), e.tokenizer.state = eu.PLAINTEXT;
    break;
   case L.COL:
   case L.TH:
   case L.TD:
   case L.TR:
   case L.HEAD:
   case L.FRAME:
   case L.TBODY:
   case L.TFOOT:
   case L.THEAD:
   case L.CAPTION:
   case L.COLGROUP:
    break;
   default:
    tT(e, t)
  }
 }

 function t_(e, t) {
  let s = t.tagName,
   r = t.tagID;
  for (let t = e.openElements.stackTop; t > 0; t--) {
   let a = e.openElements.items[t],
    i = e.openElements.tagIDs[t];
   if (r === i && (r !== L.UNKNOWN || e.treeAdapter.getTagName(a) === s)) {
    e.openElements.generateImpliedEndTagsWithExclusion(r), e.openElements.stackTop >= t && e.openElements.shortenToLength(t);
    break
   }
   if (e._isSpecialElement(a, i)) break
  }
 }

 function td(e, t) {
  switch (t.tagID) {
   case L.A:
   case L.B:
   case L.I:
   case L.S:
   case L.U:
   case L.EM:
   case L.TT:
   case L.BIG:
   case L.CODE:
   case L.FONT:
   case L.NOBR:
   case L.SMALL:
   case L.STRIKE:
   case L.STRONG:
    e4(e, t);
    break;
   case L.P:
    e.openElements.hasInButtonScope(L.P) || e._insertFakeElement(g.P, L.P), e._closePElement();
    break;
   case L.DL:
   case L.UL:
   case L.OL:
   case L.DIR:
   case L.DIV:
   case L.NAV:
   case L.PRE:
   case L.MAIN:
   case L.MENU:
   case L.ASIDE:
   case L.BUTTON:
   case L.CENTER:
   case L.FIGURE:
   case L.FOOTER:
   case L.HEADER:
   case L.HGROUP:
   case L.DIALOG:
   case L.ADDRESS:
   case L.ARTICLE:
   case L.DETAILS:
   case L.SEARCH:
   case L.SECTION:
   case L.SUMMARY:
   case L.LISTING:
   case L.FIELDSET:
   case L.BLOCKQUOTE:
   case L.FIGCAPTION:
    let s;
    s = t.tagID, e.openElements.hasInScope(s) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(s));
    break;
   case L.LI:
    e.openElements.hasInListItemScope(L.LI) && (e.openElements.generateImpliedEndTagsWithExclusion(L.LI), e.openElements.popUntilTagNamePopped(L.LI));
    break;
   case L.DD:
   case L.DT:
    let r;
    r = t.tagID, e.openElements.hasInScope(r) && (e.openElements.generateImpliedEndTagsWithExclusion(r), e.openElements.popUntilTagNamePopped(r));
    break;
   case L.H1:
   case L.H2:
   case L.H3:
   case L.H4:
   case L.H5:
   case L.H6:
    e.openElements.hasNumberedHeaderInScope() && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilNumberedHeaderPopped());
    break;
   case L.BR:
    e._reconstructActiveFormattingElements(), e._insertFakeElement(g.BR, L.BR), e.openElements.pop(), e.framesetOk = !1;
    break;
   case L.BODY:
    if (e.openElements.hasInScope(L.BODY) && (e.insertionMode = M.AFTER_BODY, e.options.sourceCodeLocationInfo)) {
     let s = e.openElements.tryPeekProperlyNestedBodyElement();
     s && e._setEndLocation(s, t)
    }
    break;
   case L.HTML:
    e.openElements.hasInScope(L.BODY) && (e.insertionMode = M.AFTER_BODY, tB(e, t));
    break;
   case L.FORM:
    ! function(e) {
     let t = e.openElements.tmplCount > 0,
      {
       formElement: s
      } = e;
     t || (e.formElement = null), (s || t) && e.openElements.hasInScope(L.FORM) && (e.openElements.generateImpliedEndTags(), t ? e.openElements.popUntilTagNamePopped(L.FORM) : s && e.openElements.remove(s))
    }(e);
    break;
   case L.APPLET:
   case L.OBJECT:
   case L.MARQUEE:
    let a;
    a = t.tagID, e.openElements.hasInScope(a) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(a), e.activeFormattingElements.clearToLastMarker());
    break;
   case L.TEMPLATE:
    tt(e, t);
    break;
   default:
    t_(e, t)
  }
 }

 function tm(e, t) {
  e.tmplInsertionModeStack.length > 0 ? tb(e, t) : e6(e, t)
 }

 function tA(e, t) {
  if (void 0 !== e.openElements.currentTagId && e1.has(e.openElements.currentTagId)) switch (e.pendingCharacterTokens.length = 0, e.hasNonWhitespacePendingCharacterToken = !1, e.originalInsertionMode = e.insertionMode, e.insertionMode = M.IN_TABLE_TEXT, t.type) {
   case u.CHARACTER:
    tC(e, t);
    break;
   case u.WHITESPACE_CHARACTER:
    tI(e, t)
  } else tN(e, t)
 }

 function tp(e, t) {
  switch (t.tagID) {
   case L.TD:
   case L.TH:
   case L.TR:
    e.openElements.clearBackToTableContext(), e._insertFakeElement(g.TBODY, L.TBODY), e.insertionMode = M.IN_TABLE_BODY, tR(e, t);
    break;
   case L.STYLE:
   case L.SCRIPT:
   case L.TEMPLATE:
    te(e, t);
    break;
   case L.COL:
    e.openElements.clearBackToTableContext(), e._insertFakeElement(g.COLGROUP, L.COLGROUP), e.insertionMode = M.IN_COLUMN_GROUP, tD(e, t);
    break;
   case L.FORM:
    e.formElement || 0 !== e.openElements.tmplCount || (e._insertElement(t, D.HTML), e.formElement = e.openElements.current, e.openElements.pop());
    break;
   case L.TABLE:
    e.openElements.hasInTableScope(L.TABLE) && (e.openElements.popUntilTagNamePopped(L.TABLE), e._resetInsertionMode(), e._processStartTag(t));
    break;
   case L.TBODY:
   case L.TFOOT:
   case L.THEAD:
    e.openElements.clearBackToTableContext(), e._insertElement(t, D.HTML), e.insertionMode = M.IN_TABLE_BODY;
    break;
   case L.INPUT:
    tE(t) ? e._appendElement(t, D.HTML) : tN(e, t), t.ackSelfClosing = !0;
    break;
   case L.CAPTION:
    e.openElements.clearBackToTableContext(), e.activeFormattingElements.insertMarker(), e._insertElement(t, D.HTML), e.insertionMode = M.IN_CAPTION;
    break;
   case L.COLGROUP:
    e.openElements.clearBackToTableContext(), e._insertElement(t, D.HTML), e.insertionMode = M.IN_COLUMN_GROUP;
    break;
   default:
    tN(e, t)
  }
 }

 function tu(e, t) {
  switch (t.tagID) {
   case L.TABLE:
    e.openElements.hasInTableScope(L.TABLE) && (e.openElements.popUntilTagNamePopped(L.TABLE), e._resetInsertionMode());
    break;
   case L.TEMPLATE:
    tt(e, t);
    break;
   case L.BODY:
   case L.CAPTION:
   case L.COL:
   case L.COLGROUP:
   case L.HTML:
   case L.TBODY:
   case L.TD:
   case L.TFOOT:
   case L.TH:
   case L.THEAD:
   case L.TR:
    break;
   default:
    tN(e, t)
  }
 }

 function tN(e, t) {
  let s = e.fosterParentingEnabled;
  e.fosterParentingEnabled = !0, ti(e, t), e.fosterParentingEnabled = s
 }

 function tI(e, t) {
  e.pendingCharacterTokens.push(t)
 }

 function tC(e, t) {
  e.pendingCharacterTokens.push(t), e.hasNonWhitespacePendingCharacterToken = !0
 }

 function tS(e, t) {
  let s = 0;
  if (e.hasNonWhitespacePendingCharacterToken)
   for (; s < e.pendingCharacterTokens.length; s++) tN(e, e.pendingCharacterTokens[s]);
  else
   for (; s < e.pendingCharacterTokens.length; s++) e._insertCharacters(e.pendingCharacterTokens[s]);
  e.insertionMode = e.originalInsertionMode, e._processToken(t)
 }
 let tf = new Set([L.CAPTION, L.COL, L.COLGROUP, L.TBODY, L.TD, L.TFOOT, L.TH, L.THEAD, L.TR]);

 function tD(e, t) {
  switch (t.tagID) {
   case L.HTML:
    th(e, t);
    break;
   case L.COL:
    e._appendElement(t, D.HTML), t.ackSelfClosing = !0;
    break;
   case L.TEMPLATE:
    te(e, t);
    break;
   default:
    tO(e, t)
  }
 }

 function tO(e, t) {
  e.openElements.currentTagId === L.COLGROUP && (e.openElements.pop(), e.insertionMode = M.IN_TABLE, e._processToken(t))
 }

 function tR(e, t) {
  switch (t.tagID) {
   case L.TR:
    e.openElements.clearBackToTableBodyContext(), e._insertElement(t, D.HTML), e.insertionMode = M.IN_ROW;
    break;
   case L.TH:
   case L.TD:
    e.openElements.clearBackToTableBodyContext(), e._insertFakeElement(g.TR, L.TR), e.insertionMode = M.IN_ROW, tL(e, t);
    break;
   case L.CAPTION:
   case L.COL:
   case L.COLGROUP:
   case L.TBODY:
   case L.TFOOT:
   case L.THEAD:
    e.openElements.hasTableBodyContextInTableScope() && (e.openElements.clearBackToTableBodyContext(), e.openElements.pop(), e.insertionMode = M.IN_TABLE, tp(e, t));
    break;
   default:
    tp(e, t)
  }
 }

 function tg(e, t) {
  let s = t.tagID;
  switch (t.tagID) {
   case L.TBODY:
   case L.TFOOT:
   case L.THEAD:
    e.openElements.hasInTableScope(s) && (e.openElements.clearBackToTableBodyContext(), e.openElements.pop(), e.insertionMode = M.IN_TABLE);
    break;
   case L.TABLE:
    e.openElements.hasTableBodyContextInTableScope() && (e.openElements.clearBackToTableBodyContext(), e.openElements.pop(), e.insertionMode = M.IN_TABLE, tu(e, t));
    break;
   case L.BODY:
   case L.CAPTION:
   case L.COL:
   case L.COLGROUP:
   case L.HTML:
   case L.TD:
   case L.TH:
   case L.TR:
    break;
   default:
    tu(e, t)
  }
 }

 function tL(e, t) {
  switch (t.tagID) {
   case L.TH:
   case L.TD:
    e.openElements.clearBackToTableRowContext(), e._insertElement(t, D.HTML), e.insertionMode = M.IN_CELL, e.activeFormattingElements.insertMarker();
    break;
   case L.CAPTION:
   case L.COL:
   case L.COLGROUP:
   case L.TBODY:
   case L.TFOOT:
   case L.THEAD:
   case L.TR:
    e.openElements.hasInTableScope(L.TR) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = M.IN_TABLE_BODY, tR(e, t));
    break;
   default:
    tp(e, t)
  }
 }

 function tk(e, t) {
  switch (t.tagID) {
   case L.TR:
    e.openElements.hasInTableScope(L.TR) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = M.IN_TABLE_BODY);
    break;
   case L.TABLE:
    e.openElements.hasInTableScope(L.TR) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = M.IN_TABLE_BODY, tg(e, t));
    break;
   case L.TBODY:
   case L.TFOOT:
   case L.THEAD:
    (e.openElements.hasInTableScope(t.tagID) || e.openElements.hasInTableScope(L.TR)) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = M.IN_TABLE_BODY, tg(e, t));
    break;
   case L.BODY:
   case L.CAPTION:
   case L.COL:
   case L.COLGROUP:
   case L.HTML:
   case L.TD:
   case L.TH:
    break;
   default:
    tu(e, t)
  }
 }

 function tP(e, t) {
  switch (t.tagID) {
   case L.HTML:
    th(e, t);
    break;
   case L.OPTION:
    e.openElements.currentTagId === L.OPTION && e.openElements.pop(), e._insertElement(t, D.HTML);
    break;
   case L.OPTGROUP:
    e.openElements.currentTagId === L.OPTION && e.openElements.pop(), e.openElements.currentTagId === L.OPTGROUP && e.openElements.pop(), e._insertElement(t, D.HTML);
    break;
   case L.HR:
    e.openElements.currentTagId === L.OPTION && e.openElements.pop(), e.openElements.currentTagId === L.OPTGROUP && e.openElements.pop(), e._appendElement(t, D.HTML), t.ackSelfClosing = !0;
    break;
   case L.INPUT:
   case L.KEYGEN:
   case L.TEXTAREA:
   case L.SELECT:
    e.openElements.hasInSelectScope(L.SELECT) && (e.openElements.popUntilTagNamePopped(L.SELECT), e._resetInsertionMode(), t.tagID !== L.SELECT && e._processStartTag(t));
    break;
   case L.SCRIPT:
   case L.TEMPLATE:
    te(e, t)
  }
 }

 function tM(e, t) {
  switch (t.tagID) {
   case L.OPTGROUP:
    e.openElements.stackTop > 0 && e.openElements.currentTagId === L.OPTION && e.openElements.tagIDs[e.openElements.stackTop - 1] === L.OPTGROUP && e.openElements.pop(), e.openElements.currentTagId === L.OPTGROUP && e.openElements.pop();
    break;
   case L.OPTION:
    e.openElements.currentTagId === L.OPTION && e.openElements.pop();
    break;
   case L.SELECT:
    e.openElements.hasInSelectScope(L.SELECT) && (e.openElements.popUntilTagNamePopped(L.SELECT), e._resetInsertionMode());
    break;
   case L.TEMPLATE:
    tt(e, t)
  }
 }

 function tb(e, t) {
  e.openElements.tmplCount > 0 ? (e.openElements.popUntilTagNamePopped(L.TEMPLATE), e.activeFormattingElements.clearToLastMarker(), e.tmplInsertionModeStack.shift(), e._resetInsertionMode(), e.onEof(t)) : e6(e, t)
 }

 function tB(e, t) {
  var s;
  if (t.tagID === L.HTML) {
   if (e.fragmentContext || (e.insertionMode = M.AFTER_AFTER_BODY), e.options.sourceCodeLocationInfo && e.openElements.tagIDs[0] === L.HTML) {
    e._setEndLocation(e.openElements.items[0], t);
    let r = e.openElements.items[1];
    !r || (null == (s = e.treeAdapter.getNodeSourceCodeLocation(r)) ? void 0 : s.endTag) || e._setEndLocation(r, t)
   }
  } else tU(e, t)
 }

 function tU(e, t) {
  e.insertionMode = M.IN_BODY, ti(e, t)
 }

 function tF(e, t) {
  e.insertionMode = M.IN_BODY, ti(e, t)
 }

 function tH(e) {
  for (; e.treeAdapter.getNamespaceURI(e.openElements.current) !== D.HTML && void 0 !== e.openElements.currentTagId && !e._isIntegrationPoint(e.openElements.currentTagId, e.openElements.current);) e.openElements.pop()
 }
 g.AREA, g.BASE, g.BASEFONT, g.BGSOUND, g.BR, g.COL, g.EMBED, g.FRAME, g.HR, g.IMG, g.INPUT, g.KEYGEN, g.LINK, g.META, g.PARAM, g.SOURCE, g.TRACK, g.WBR;
 var ty = e.i(826551),
  ty = ty,
  tx = e.i(310591),
  tx = tx,
  tG = e.i(894168),
  tw = e.i(481062);
 let tv = /<(\/?)(iframe|noembed|noframes|plaintext|script|style|textarea|title|xmp)(?=[\t\n\f\r />])/gi,
  tY = new Set(["mdxFlowExpression", "mdxJsxFlowElement", "mdxJsxTextElement", "mdxTextExpression", "mdxjsEsm"]),
  tQ = {
   sourceCodeLocationInfo: !0,
   scriptingEnabled: !1
  };

 function tW(e, t) {
  var s, r;
  let a, i, n = !!((a = "root" === (r = e).type ? r.children[0] : r) && ("doctype" === a.type || "element" === a.type && "html" === a.tagName.toLowerCase())),
   o = (0, X.f)("type", {
    handlers: {
     root: tj,
     element: tK,
     text: tX,
     comment: tz,
     doctype: tV,
     raw: t$
    },
    unknown: tJ
   }),
   c = {
    parser: n ? new e2(tQ) : e2.getFragmentParser(void 0, tQ),
    handle(e) {
     o(e, c)
    },
    stitches: !1,
    options: t || {}
   };
  o(e, c), tZ(c, (0, tG.G)());
  let E = (s = n ? c.parser.document : c.parser.getFragment(), v({
   file: (i = {
    file: c.options.file
   }).file || void 0,
   location: !1,
   schema: "svg" === i.space ? H.V : H.c,
   verbose: i.verbose || !1
  }, s));
  return (c.stitches && (0, tw.f)(E, "comment", function(e, t, s) {
   if (e.value.stitch && s && void 0 !== t) return s.children[t] = e.value.stitch, t
  }), "root" === E.type && 1 === E.children.length && E.children[0].type === e.type) ? E.children[0] : E
 }

 function tq(e, t) {
  let s = -1;
  if (e)
   for (; ++s < e.length;) t.handle(e[s])
 }

 function tj(e, t) {
  tq(e.children, t)
 }

 function tK(e, t) {
  (function(e, t) {
   let s = e.tagName.toLowerCase();
   if (t.parser.tokenizer.state === eu.PLAINTEXT) return;
   tZ(t, (0, tG.G)(e));
   let r = t.parser.openElements.current,
    a = "namespaceURI" in r ? r.namespaceURI : x.f.html;
   a === x.f.html && "svg" === s && (a = x.f.svg);
   let i = z({
     ...e,
     children: []
    }, "svg" === ({
     space: a === x.f.svg ? "svg" : "html"
    }).space ? H.V : H.c),
    n = {
     type: ty.TokenType.START_TAG,
     tagName: s,
     tagID: tx.getTagID(s),
     selfClosing: !1,
     ackSelfClosing: !1,
     attrs: "attrs" in i ? i.attrs : [],
     location: t1(e)
    };
   t.parser.currentToken = n, t.parser._processToken(t.parser.currentToken), t.parser.tokenizer.lastStartTagName = s
  })(e, t), tq(e.children, t),
   function(e, t) {
    let s = e.tagName.toLowerCase();
    if (!t.parser.tokenizer.inForeignNode && Z.includes(s) || t.parser.tokenizer.state === eu.PLAINTEXT) return;
    tZ(t, (0, tG.s)(e));
    let r = {
     type: ty.TokenType.END_TAG,
     tagName: s,
     tagID: tx.getTagID(s),
     selfClosing: !1,
     ackSelfClosing: !1,
     attrs: [],
     location: t1(e)
    };
    t.parser.currentToken = r, t.parser._processToken(t.parser.currentToken), s === t.parser.tokenizer.lastStartTagName && (t.parser.tokenizer.state === eu.RCDATA || t.parser.tokenizer.state === eu.RAWTEXT || t.parser.tokenizer.state === eu.SCRIPT_DATA) && (t.parser.tokenizer.state = eu.DATA)
   }(e, t)
 }

 function tX(e, t) {
  t.parser.tokenizer.state > 4 && (t.parser.tokenizer.state = 0);
  let s = {
   type: ty.TokenType.CHARACTER,
   chars: e.value,
   location: t1(e)
  };
  tZ(t, (0, tG.G)(e)), t.parser.currentToken = s, t.parser._processToken(t.parser.currentToken)
 }

 function tV(e, t) {
  let s = {
   type: ty.TokenType.DOCTYPE,
   name: "html",
   forceQuirks: !1,
   publicId: "",
   systemId: "",
   location: t1(e)
  };
  tZ(t, (0, tG.G)(e)), t.parser.currentToken = s, t.parser._processToken(t.parser.currentToken)
 }

 function tz(e, t) {
  let s = e.value,
   r = {
    type: ty.TokenType.COMMENT,
    data: s,
    location: t1(e)
   };
  tZ(t, (0, tG.G)(e)), t.parser.currentToken = r, t.parser._processToken(t.parser.currentToken)
 }

 function t$(e, t) {
  if (t.parser.tokenizer.preprocessor.html = "", t.parser.tokenizer.preprocessor.pos = -1, t.parser.tokenizer.preprocessor.lastGapPos = -2, t.parser.tokenizer.preprocessor.gapStack = [], t.parser.tokenizer.preprocessor.skipNextNewLine = !1, t.parser.tokenizer.preprocessor.lastChunkWritten = !1, t.parser.tokenizer.preprocessor.endOfChunkHit = !1, t.parser.tokenizer.preprocessor.isEol = !1, t0(t, (0, tG.G)(e)), t.parser.tokenizer.write(t.options.tagfilter ? e.value.replace(tv, "&lt;$1$2") : e.value, !1), t.parser.tokenizer._runParsingLoop(), 72 === t.parser.tokenizer.state || 78 === t.parser.tokenizer.state) {
   t.parser.tokenizer.preprocessor.lastChunkWritten = !0;
   let e = t.parser.tokenizer._consume();
   t.parser.tokenizer._callState(e)
  }
 }

 function tJ(e, t) {
  if (t.options.passThrough && t.options.passThrough.includes(e.type)) {
   var s;
   let r;
   t.stitches = !0, r = "children" in (s = e) ? (0, b.f)({
    ...s,
    children: []
   }) : (0, b.f)(s), "children" in e && "children" in r && (r.children = tW({
    type: "root",
    children: e.children
   }, t.options).children), tz({
    type: "comment",
    value: {
     stitch: r
    }
   }, t)
  } else {
   let t = "";
   throw tY.has(e.type) && (t = ". It looks like you are using MDX nodes with `hast-util-raw` (or `rehype-raw`). If you use this because you are using remark or rehype plugins that inject `'html'` nodes, then please raise an issue with that plugin, as its a bad and slow idea. If you use this because you are using markdown syntax, then you have to configure this utility (or plugin) to pass through these nodes (see `passThrough` in docs), but you can also migrate to use the MDX syntax"), Error("Cannot compile `" + e.type + "` node" + t)
  }
 }

 function tZ(e, t) {
  t0(e, t);
  let s = e.parser.tokenizer.currentCharacterToken;
  s && s.location && (s.location.endLine = e.parser.tokenizer.preprocessor.line, s.location.endCol = e.parser.tokenizer.preprocessor.col + 1, s.location.endOffset = e.parser.tokenizer.preprocessor.offset + 1, e.parser.currentToken = s, e.parser._processToken(e.parser.currentToken)), e.parser.tokenizer.paused = !1, e.parser.tokenizer.inLoop = !1, e.parser.tokenizer.active = !1, e.parser.tokenizer.returnState = eu.DATA, e.parser.tokenizer.charRefCode = -1, e.parser.tokenizer.consumedAfterSnapshot = -1, e.parser.tokenizer.currentLocation = null, e.parser.tokenizer.currentCharacterToken = null, e.parser.tokenizer.currentToken = null, e.parser.tokenizer.currentAttr = {
   name: "",
   value: ""
  }
 }

 function t0(e, t) {
  if (t && void 0 !== t.offset) {
   let s = {
    startLine: t.line,
    startCol: t.column,
    startOffset: t.offset,
    endLine: -1,
    endCol: -1,
    endOffset: -1
   };
   e.parser.tokenizer.preprocessor.lineStartPos = -t.column + 1, e.parser.tokenizer.preprocessor.droppedBufferSize = t.offset, e.parser.tokenizer.preprocessor.line = t.line, e.parser.tokenizer.currentLocation = s
  }
 }

 function t1(e) {
  let t = (0, tG.G)(e) || {
    line: void 0,
    column: void 0,
    offset: void 0
   },
   s = (0, tG.s)(e) || {
    line: void 0,
    column: void 0,
    offset: void 0
   };
  return {
   startLine: t.line,
   startCol: t.column,
   startOffset: t.offset,
   endLine: s.line,
   endCol: s.column,
   endOffset: s.offset
  }
 }
 e.s(["f", 0, function(e) {
  return function(t, s) {
   return tW(t, {
    ...e,
    file: s
   })
  }
 }], 961645)
}, 860146, e => {
 "use strict";
 var t = e.i(888009),
  s = e.i(146524);

 function r(e, s) {
  if (!s) return e;
  for (let r of s) switch (r) {
   case "bold":
    e = (0, t.jsx)("strong", {
     children: e
    });
    break;
   case "italic":
    e = (0, t.jsx)("em", {
     children: e
    });
    break;
   case "strike":
    e = (0, t.jsx)("del", {
     children: e
    })
  }
  return e
 }
 e.s(["R", 0, {
  document: (e, s) => (0, t.jsx)("div", {
   children: s
  }),
  text: e => r(e.text, e.styles),
  code: e => r((0, t.jsx)("code", {
   children: e.text
  }), e.styles),
  break: e => (0, t.jsx)("br", {}),
  link: (e, s) => (0, t.jsx)("a", {
   href: e.url,
   children: s
  }),
  user: e => (0, t.jsx)("span", {
   "data-user": e.id,
   children: e.text
  }),
  channel: e => e.group_id ? (0, t.jsx)("a", {
   "data-channel": e.group_id,
   href: `/g/${e.group_id}`,
   children: e.text
  }) : e.text,
  speech: e => e.otid ? (0, t.jsx)("a", {
   href: `/u/${e.otid}`,
   children: e.text
  }) : e.text,
  file: e => e.view_link ? (0, t.jsx)("a", {
   href: `${e.view_link}`,
   children: e.text
  }) : e.text,
  folder: e => e.folder_id ? (0, t.jsx)("a", {
   href: `/folder/${e.folder_id}`,
   children: e.text
  }) : e.text,
  timestamp: e => (0, t.jsx)("span", {
   "data-hours": e.hour,
   "data-minutes": e.minute,
   "data-seconds": e.second,
   "data-speech-otid": e.speech_context?.otid ?? void 0,
   "data-speech-title": e.speech_context?.title ?? void 0,
   "data-speech-start-time": e.speech_context?.start_time ?? void 0,
   children: e.text
  }),
  textBlock: (e, s) => (0, t.jsx)("p", {
   children: s
  }),
  heading: (e, s) => {
   let r = `h${e.level}`;
   return (0, t.jsx)(r, {
    children: s
   })
  },
  codeBlock: e => (0, t.jsx)("div", {
   "data-lang": e.language ?? "",
   children: (0, t.jsx)("pre", {
    children: e.text
   })
  }),
  listItem: (e, s) => (0, t.jsx)("li", {
   children: s
  }),
  list: (e, s) => e.ordered ? (0, t.jsx)("ol", {
   start: e.start,
   children: s
  }) : (0, t.jsx)("ul", {
   children: s
  }),
  email: e => (0, t.jsx)(t.Fragment, {
   children: e.email_data
  }),
  suggestedCalendarTimes: e => (0, t.jsx)(t.Fragment, {
   children: e.suggested_times
  }),
  unknown: (e, t) => t ?? e.text ?? null
 }, "j", 0, function e(t, r) {
  if ("children" in t) {
   let a = t.children.map((t, a) => {
    let i = e(t, r);
    return (0, s.isValidElement)(i) && null === i.key ? (0, s.cloneElement)(i, {
     key: a
    }) : i
   });
   switch (t.type) {
    case "document":
     return r.document(t, a);
    case "heading_block":
     return r.heading(t, a);
    case "link":
     return r.link(t, a);
    case "text_block":
     return r.textBlock(t, a);
    case "list_block":
     return r.list(t, a);
    case "list_item":
     return r.listItem(t, a);
    default:
     if (r.unknown) return r.unknown(t, a);
     return null
   }
  }
  switch (t.type) {
   case "text":
    return r.text(t);
   case "code":
    return r.code(t);
   case "break":
    return r.break(t);
   case "user":
    return r.user(t);
   case "channel":
    return r.channel(t);
   case "speech":
    return r.speech(t);
   case "file":
    return r.file(t);
   case "folder":
    return r.folder(t);
   case "timestamp":
    return r.timestamp(t);
   case "code_block":
    return r.codeBlock(t);
   case "suggested_calendar_times_block":
    return r.suggestedCalendarTimes(t);
   case "email_block":
    return r.email(t);
   default:
    if (r.unknown) return r.unknown(t);
    return null
  }
 }])
}, 74766, e => {
 "use strict";
 var t = e.i(888009),
  s = e.i(453484),
  r = e.i(885784),
  a = e.i(215435),
  i = e.i(899824),
  n = e.i(146524),
  o = e.i(124447),
  c = e.i(740964),
  E = e.i(961645),
  l = e.i(781545),
  T = e.i(851026),
  h = e.i(255678),
  _ = e.i(134396),
  d = e.i(663638),
  m = e.i(875314),
  A = e.i(603456),
  p = e.i(197384);
 e.i(457166);
 var u = e.i(571529),
  N = e.i(824504),
  I = e.i(702790),
  C = e.i(437086),
  S = e.i(592116),
  f = e.i(469171),
  D = e.i(933792),
  O = e.i(560937),
  R = e.i(336094),
  g = e.i(670477),
  L = e.i(488991),
  k = e.i(697753);

 function P(e) {
  let t = [];
  for (let s of n.default.Children.toArray(e)) {
   if ("string" == typeof s) {
    t.push(s);
    continue
   }
   if (n.default.isValidElement(s)) {
    let e = P(s.props.children);
    e && t.push(e)
   }
  }
  return t.join("")
 }

 function M(e) {
  let t = e.indexOf("{");
  if (-1 === t) return JSON.parse(e);
  let s = 0,
   r = !1,
   a = !1;
  for (let i = t; i < e.length; i++) {
   let n = e[i];
   if (r) {
    a ? a = !1 : "\\" === n ? a = !0 : '"' === n && (r = !1);
    continue
   }
   if ('"' === n) r = !0;
   else if ("{" === n) s++;
   else if ("}" === n && 0 == --s) return JSON.parse(e.slice(t, i + 1))
  }
  return JSON.parse(e)
 }

 function b(e) {
  let {
   children: s,
   onLinkClick: r
  } = e, a = (0, N.F)(g.k), i = (0, N.F)(g.j), n = () => {
   r?.(), i([]), a(!1)
  }, o = JSON.parse(P(s));
  if (o.otid) {
   let e = `/u/${o.otid}?viaMessage=true`,
    s = (0, t.jsx)(I.default, {
     href: e,
     onClick: n,
     children: o.text
    });
   if (o.start_time) {
    var c;
    let s, r = "",
     a = "",
     i = Number.isNaN(s = Number(c = o.start_time)) ? (0, u.f)(c, "UTC").getTime() : 1e3 * s;
    return [r, a] = (0, d.b)(i), (0, t.jsx)(p.f, {
     "data-testid": "message-timestamp-tooltip",
     side: "top",
     caption: `${r} ${a}`,
     children: (0, t.jsx)(I.default, {
      href: e,
      "aria-label": `${r} ${a}`,
      className: "text-sm text-primary inline-block hover:underline",
      onClick: n,
      children: o.title
     })
    })
   }
   return s
  }
  return o.text
 }

 function B(e) {
  let {
   children: s,
   onLinkClick: r
  } = e, a = P(s);
  try {
   let e = JSON.parse(a),
    i = Number(e.hour),
    n = Number(e.minute),
    o = Number(e.second);
   if (![i, n, o].every(Number.isFinite)) return (0, t.jsx)(t.Fragment, {
    children: s
   });
   let c = `${i}:${n.toLocaleString("en-US",{minimumIntegerDigits:2})}:${o.toLocaleString("en-US",{minimumIntegerDigits:2})}`,
    E = e.context_speech?.otid;
   if (!E) return (0, t.jsx)(t.Fragment, {
    children: c
   });
   let l = o + (n + 60 * i) * 60;
   return (0, t.jsx)(I.default, {
    href: `/u/${E}?tab=chat&view=transcript&t=${l}s`,
    replace: !0,
    "data-testid": "timestamp-tag",
    onClick: r,
    children: c
   })
  } catch {}
  return (0, t.jsx)(t.Fragment, {
   children: s
  })
 }

 function U(e) {
  let {
   children: s
  } = e, r = P(s);
  try {
   let e = JSON.parse(r);
   if ("object" != typeof e || null === e) return (0, t.jsx)(t.Fragment, {
    children: s
   });
   let a = e.title?.trim() || e.view_link || "";
   if (e.view_link) return (0, t.jsx)(I.default, {
    "data-testid": "link",
    href: e.view_link,
    target: "_blank",
    rel: "noreferrer",
    className: "text-sm text-primary inline-block hover:underline",
    children: a
   });
   if (a) return (0, t.jsx)("span", {
    className: "text-sm text-primary inline-block",
    children: a
   })
  } catch {}
  return (0, t.jsx)(t.Fragment, {
   children: s
  })
 }

 function F({
  data: e,
  msgUUID: s
 }) {
  let r = (0, S.r)("otter-chat"),
   a = (0, N.y)(g.W),
   i = (0, N.F)(g.Q),
   o = (0, C.useRouter)(),
   c = (0, C.useSearchParams)(),
   {
    Screen: E,
    SelectedChatMode: l,
    Expanded: T
   } = (0, _.w)(),
   h = (0, R.f)(e.title),
   d = (0, D.m)(e.type),
   m = (0, O.R)(e.url),
   A = {
    Screen: E,
    SelectedChatMode: l,
    Expanded: T,
    ArtifactType: e.type,
    ChatMessageUUID: s
   };
  return n.default.useEffect(() => {
   (0, _.p)({
    Screen: E,
    SelectedChatMode: l,
    Expanded: T,
    ArtifactType: e.type,
    ChatMessageUUID: s,
    artifactId: e.id
   })
  }, [E, l, T, s, e.id, e.type]), (0, t.jsxs)("div", {
   "data-testid": "artifact-tag",
   className: "flex w-full items-center gap-3 rounded-lg border border-subtle bg-default px-4 py-4 mt-3",
   children: [(0, t.jsxs)("button", {
    type: "button",
    className: "flex min-w-0 flex-1 cursor-pointer items-start gap-3 text-left transition-opacity hover:opacity-80",
    onClick: () => {
     let t = a?.thread_uuid;
     i({
      ...e,
      title: h,
      thread_uuid: t,
      session_title: a?.title,
      chat_message_uuid: s
     }), (0, _.A)(A);
     let r = new URLSearchParams(c.toString());
     t && r.set("threadUUID", t), r.set("artifactId", e.id), o.push(`/otter-chat?${r.toString()}`)
    },
    children: [(0, t.jsx)(D.C, {
     type: e.type
    }), (0, t.jsxs)("div", {
     className: "flex min-w-0 flex-col items-start gap-0.5",
     children: [(0, t.jsx)("span", {
      className: "w-full truncate text-left text-sm font-semibold text-palette-gray-950",
      children: h
     }), (0, t.jsx)("span", {
      className: "text-xs text-subtle",
      children: d
     })]
    })]
   }), m && (0, t.jsx)("a", {
    href: m,
    ...(0, O.N)(m),
    className: "inline-flex shrink-0 items-center rounded-md border border-default px-4 py-1.5 text-sm font-semibold !text-default !no-underline transition-colors visited:!text-default hover:bg-hover hover:!text-default hover:!no-underline",
    onClick: () => (0, _.S)(A),
    children: r("artifact.downloadAndOpen")
   })]
  })
 }

 function H({
  children: e,
  msgUUID: s
 }) {
  let r = (0, f.f)("chat_sandbox_agent"),
   a = P(e);
  if (!r) return null;
  try {
   var i;
   let r = (i = JSON.parse(a), "object" != typeof i || null === i || "string" != typeof i.id || "string" != typeof i.type || "string" != typeof i.url ? null : {
    id: i.id,
    type: i.type,
    url: i.url,
    title: "string" == typeof i.title ? i.title : void 0,
    preview_url: "string" == typeof i.preview_url ? i.preview_url : void 0
   });
   if (!r) return (0, t.jsx)(t.Fragment, {
    children: e
   });
   return (0, t.jsx)(F, {
    data: r,
    msgUUID: s
   })
  } catch {}
  return (0, t.jsx)(t.Fragment, {
   children: e
  })
 }
 let y = ({
   children: e
  }) => {
   let s = P(e);
   try {
    let e = M(s);
    if (e?.email_data && e.action_item_uuid) return (0, t.jsx)(L.f, {
     emailData: e.email_data
    })
   } catch {}
   return null
  },
  x = ({
   children: e
  }) => {
   let s = P(e);
   try {
    let e = M(s);
    if (e?.suggested_times && e.action_item_uuid) return (0, t.jsx)(k.f, {
     suggestedTimes: e.suggested_times
    })
   } catch {}
   return null
  },
  G = ({
   node: e,
   children: s
  }) => e?.children?.some(e => "element" === e.type && ("email" === e.tagName || "suggested-calendar-times" === e.tagName)) ? s : (0, t.jsx)("p", {
   children: s
  });

 function w({
  sanitizedText: e,
  msgType: s,
  msgUUID: r
 }) {
  return "bot_response" === s ? (0, t.jsx)(v, {
   sanitizedText: e,
   msgUUID: r
  }) : (0, t.jsx)(Y, {
   sanitizedText: e,
   msgUUID: r
  })
 }

 function v({
  sanitizedText: e,
  msgUUID: s
 }) {
  let {
   Screen: r,
   SelectedChatMode: n,
   Expanded: o
  } = (0, _.w)();
  return (0, t.jsx)(Y, {
   sanitizedText: e,
   msgUUID: s,
   onResponseLinkClick: () => {
    (0, i.z)((0, a.Tv)({
     Screen: r,
     Expanded: o,
     ChatMessageUUID: s,
     SelectedChatMode: n
    }))
   }
  })
 }

 function Y({
  sanitizedText: e,
  msgUUID: a,
  onResponseLinkClick: i
 }) {
  let o = {
   ...T.f,
   tagNames: [...T.f.tagNames || [], "speech", "file", "timestamp", "artifact", "suggested-calendar-times", "email"]
  };
  return (0, t.jsx)("div", {
   "data-testid": "markdown-response",
   dir: "auto",
   children: (0, t.jsx)(c.f, {
    className: (0, s.P)(...r.f),
    rehypePlugins: [E.f, [l.f, o]],
    remarkPlugins: [h.f],
    components: {
     a: ({
      node: e,
      children: s,
      href: r,
      ...a
     }) => r ? (0, t.jsx)(A.f, {
      href: r,
      ...a,
      onClick: i,
      children: s
     }) : (0, t.jsx)(t.Fragment, {
      children: s
     }),
     speech: ({
      children: e
     }) => (0, t.jsx)(b, {
      onLinkClick: i,
      children: e
     }),
     file: ({
      children: e
     }) => (0, t.jsx)(U, {
      children: e
     }),
     timestamp: ({
      children: e
     }) => (0, t.jsx)(B, {
      onLinkClick: i,
      children: e
     }),
     artifact: ({
      children: e
     }) => (0, t.jsx)(H, {
      msgUUID: a,
      children: e
     }),
     "suggested-calendar-times": x,
     email: y,
     p: G,
     ol: ({
      start: e = 1,
      className: r,
      children: a,
      ...i
     }) => {
      let o = String(e + n.default.Children.count(a) - 1).length;
      return (0, t.jsx)("ol", {
       start: e,
       className: (0, s.P)("[&>li::marker]:font-[sans-serif]", r),
       style: {
        paddingLeft: `${o+1}ch`
       },
       ...i,
       children: a
      })
     }
    },
    children: e
   })
  })
 }
 e.s(["U", 0, w, "V", 0, function(e) {
  let {
   msgUUID: s,
   msgText: r,
   msgType: n,
   blocks: c,
   root: E
  } = e, l = (0, d.R)(r);
  return (0, t.jsx)(o.m, {
   fallbackRender: () => c ? (0, t.jsx)(m.f, {
    blocks: c
   }) : E ? (0, t.jsx)(m.f, {
    root: E
   }) : r,
   onError: () => {
    (0, i.z)((0, a.c_)({
     ChatMessageUUID: s
    }))
   },
   children: (0, t.jsx)(w, {
    sanitizedText: l,
    msgType: n,
    msgUUID: s
   })
  })
 }], 74766)
}, 875314, e => {
 "use strict";
 var t = e.i(888009),
  s = e.i(453484),
  r = e.i(231294),
  a = e.i(105346),
  i = e.i(860146);
 e.i(457166);
 var n = e.i(571529),
  o = e.i(702790),
  c = e.i(146524),
  E = e.i(583767),
  l = e.i(663638),
  T = e.i(603456),
  h = e.i(488991),
  _ = e.i(697753);
 e.s(["f", 0, e => {
  let d = e.blocks ?? e.root?.children ?? [];
  return (0, c.useMemo)(() => (0, i.j)({
   type: "document",
   children: d
  }, {
   ...i.R,
   document: (e, a) => (0, t.jsx)(r.f, {
    className: (0, s.P)("whitespace-pre-wrap", "break-words"),
    children: a
   }),
   link: (e, s) => (0, t.jsx)(T.f, {
    href: e.url,
    children: s
   }),
   channel: e => e.group_id ? (0, t.jsx)(o.default, {
    href: `/group/${e.group_id}`,
    "data-channel": e.group_id,
    className: (0, s.P)("bg-primary-light", "hover:bg-primary-light-hover", "rounded-sm", "px-0.5"),
    children: e.text
   }) : e.text,
   speech: e => {
    if (e.otid) {
     let r = (0, t.jsx)(o.default, {
      href: `/u/${e.otid}`,
      children: e.text
     });
     if (e.start_time) {
      let r = "",
       i = "";
      if (Number.isNaN(Number(e.start_time))) {
       let t = (0, n.f)(e.start_time, "UTC").getTime();
       [r, i] = (0, l.b)(t)
      } else [r, i] = (0, l.b)(1e3 * Number.parseInt(e.start_time, 10));
      return (0, t.jsx)(a.g, {
       children: (0, t.jsxs)(a.D, {
        children: [(0, t.jsx)(a.n, {
         children: (0, t.jsx)(a.Y, {
          children: `${r} ${i}`
         })
        }), (0, t.jsx)(a.y, {
         asChild: !0,
         children: (0, t.jsx)(o.default, {
          href: `/u/${e.otid}`,
          "aria-label": `${r} ${i}`,
          className: (0, s.P)("text-sm", "text-muted", "inline-block"),
          children: e.text
         })
        })]
       })
      })
     }
     return r
    }
    return e.text
   },
   folder: e => e.folder_id ? (0, t.jsx)(o.default, {
    href: `/folder/${e.folder_id}`,
    "data-channel": e.folder_id,
    className: (0, s.P)("bg-primary-light", "hover:bg-primary-light-hover", "rounded-sm", "px-0.5"),
    children: e.text
   }) : e.text,
   timestamp: e => {
    let s = (0, E.f)(e);
    return (0, t.jsxs)(o.default, {
     href: s,
     replace: !0,
     children: [e.hour, ":", e.minute.toLocaleString("en-US", {
      minimumIntegerDigits: 2
     }), ":", e.second.toLocaleString("en-US", {
      minimumIntegerDigits: 2
     })]
    })
   },
   suggestedCalendarTimes: e => e.suggested_times && e.action_item_uuid ? (0, t.jsx)(_.f, {
    suggestedTimes: e.suggested_times
   }) : null,
   email: e => e.email_data && e.action_item_uuid ? (0, t.jsx)(h.f, {
    emailData: e.email_data
   }) : null
  }), [d])
 }])
}, 488991, 697753, e => {
 "use strict";
 var t = e.i(888009),
  s = e.i(341331),
  r = e.i(55281),
  a = e.i(96932),
  i = e.i(592116),
  n = e.i(146524),
  o = e.i(495336),
  c = e.i(75190),
  E = e.i(953470);
 let l = () => {
  let [e, t] = (0, n.useState)(!1);
  return {
   isCollapsed: e,
   toggleCollapsedState: (0, n.useCallback)(() => {
    t(e => !e)
   }, []),
   collapse: (0, n.useCallback)(() => {
    t(!0)
   }, [])
  }
 };
 var T = e.i(134396),
  h = e.i(186209),
  _ = e.i(243438);

 function d({
  title: e,
  isCollapsed: s,
  onToggle: r,
  children: a,
  testId: i = "collapsible-agentic-card"
 }) {
  return s ? (0, t.jsxs)("div", {
   "data-testid": `${i}-collapsed`,
   className: "flex items-center justify-between w-full rounded-md border border-subtle bg-default px-4 py-3 cursor-pointer hover:bg-hover",
   onClick: r,
   children: [(0, t.jsx)("span", {
    className: "text-sm font-semibold",
    children: e
   }), (0, t.jsx)(h.f, {
    className: "text-muted"
   })]
  }) : (0, t.jsxs)("div", {
   "data-testid": i,
   className: "flex flex-col gap-2 w-full rounded-md border border-subtle bg-default overflow-hidden",
   children: [(0, t.jsx)("div", {
    className: "bg-[#F5F5F5] dark:bg-secondary",
    children: (0, t.jsxs)("div", {
     className: "flex items-center justify-between px-4 py-3.5",
     children: [(0, t.jsx)("h3", {
      className: "font-semibold",
      children: e
     }), (0, t.jsx)("button", {
      onClick: r,
      className: "p-1 hover:bg-gray-200 rounded",
      "aria-label": "Collapse",
      children: (0, t.jsx)(_.f, {
       className: "text-muted"
      })
     })]
    })
   }), a]
  })
 }
 let m = /^(thanks|thank you|best|best regards|regards|sincerely|cheers),?$/i,
  A = /^(thanks|thank you|best regards|best|regards|sincerely|cheers),?\s+(.+)$/i,
  p = /^\p{Lu}[\p{L}.'’-]*(?:\s+\p{Lu}[\p{L}.'’-]*){0,3}$/u;

 function u(e, t) {
  for (let s = t - 1; s >= 0; s -= 1)
   if (e[s].trim().length > 0) return s;
  return -1
 }
 e.s(["f", 0, function({
  emailData: e
 }) {
  let h = (0, i.r)("otter-chat"),
   {
    subject: _,
    body: N,
    email_url: I
   } = e,
   [C, S] = (0, n.useState)(!1),
   f = (0, n.useRef)(void 0);
  (0, n.useEffect)(() => () => clearTimeout(f.current), []);
  let {
   isCollapsed: D,
   toggleCollapsedState: O,
   collapse: R
  } = l();
  return (0, t.jsx)(d, {
   title: _,
   isCollapsed: D,
   onToggle: O,
   testId: "email-block",
   children: (0, t.jsxs)("div", {
    className: "flex flex-col gap-2 p-4",
    children: [(0, t.jsx)("div", {
     className: "min-w-0 [&>div]:text-sm [&_p]:whitespace-pre-line [&_li]:whitespace-pre-line",
     children: (0, t.jsx)(o.f, {
      allowImages: !1,
      children: N
     })
    }), (0, t.jsxs)("div", {
     className: "flex justify-end gap-2",
     children: [(0, t.jsx)(s.f, {
      variant: "outlineNeutral",
      size: "sm",
      iconStart: (0, t.jsx)(r.f, {
       size: 16
      }),
      onClick: () => {
       (0, T.f)("email"), (0, E.L)(e => {
        e.open(I)
       }), R()
      },
      children: h("emailBlock.openEmailApp")
     }), (0, t.jsx)(s.f, {
      variant: "outlineNeutral",
      size: "sm",
      className: "min-w-20 justify-center",
      iconStart: C ? void 0 : (0, t.jsx)(a.f, {
       size: 16
      }),
      onClick: () => {
       let e, t, s, r;
       (0, T.f)("email"), (0, c.y)((t = u(e = N.replace(/\r\n/g, "\n").trimEnd().split("\n"), e.length), s = u(e, t), (r = e[t]?.match(A)) && p.test(r[2].trim()) ? e.splice(t, 1) : t > s && s >= 0 && m.test(e[s].trim()) && p.test(e[t].trim()) && e.splice(s, t - s + 1), e.join("\n").trimEnd())) && (S(!0), clearTimeout(f.current), f.current = setTimeout(() => S(!1), 3e3))
      },
      children: (0, t.jsx)("span", {
       "aria-live": "polite",
       children: h(C ? "emailBlock.copied" : "emailBlock.copyMessage")
      })
     })]
    })]
   })
  })
 }], 488991);
 var N = e.i(454865),
  I = e.i(911662);
 e.s(["f", 0, function({
  suggestedTimes: e
 }) {
  let s = (0, i.r)("otter-chat"),
   {
    isCollapsed: r,
    toggleCollapsedState: a,
    collapse: n
   } = l();
  return 0 === e.length ? (0, t.jsx)("div", {
   "data-testid": "suggested-calendar-times-no-times",
   children: s("suggestedCalendar.noFreeTimes")
  }) : (0, t.jsxs)(d, {
   title: s("suggestedCalendar.scheduleMeeting"),
   isCollapsed: r,
   onToggle: a,
   testId: "suggested-calendar-times",
   children: [(0, t.jsx)("div", {
    className: "p-4 flex flex-col gap-4",
    children: e.map((e, r) => {
     var a, i, o, c;
     let E, l, h, _, d = (a = e.start_time, E = (0, I.f)(a), (0, N.R)(E, "EEEE, MMM d")),
      m = (i = e.start_time, l = (0, I.f)(i), (0, N.R)(l, "h:mm a")),
      A = (o = e.start_time, c = e.end_time, h = (0, I.f)(o), _ = (0, I.f)(c), (0, N.R)(h, "a") === (0, N.R)(_, "a") ? `${(0,N.R)(h,"h:mm")}-${(0,N.R)(_,"h:mm a")}` : `${(0,N.R)(h,"h:mm a")}-${(0,N.R)(_,"h:mm a")}`);
     return (0, t.jsx)("div", {
      "data-testid": `suggested-time-${m}`,
      className: "p-4 bg-[#F5F5F5] dark:bg-secondary rounded-md",
      children: (0, t.jsxs)("div", {
       className: "flex flex-col gap-1",
       children: [(0, t.jsx)("div", {
        className: "text-sm font-semibold",
        children: d
       }), (0, t.jsxs)("div", {
        className: "text-sm flex justify-between items-center",
        children: [(0, t.jsx)("span", {
         "data-testid": `time-slot-${m}`,
         children: A
        }), (0, t.jsx)("a", {
         href: e.url,
         target: "_blank",
         rel: "noopener noreferrer",
         className: "text-sm text-primary cursor-pointer hover:underline",
         "data-testid": `select-button-${m}`,
         onClick: () => {
          (0, T.f)("calendar"), n()
         },
         children: s("suggestedCalendar.select")
        })]
       }), (0, t.jsx)("div", {
        className: "text-xs text-muted",
        "data-testid": `availability-${m}`,
        children: e.attendee_availability_summary
       })]
      })
     }, `${e.start_time}-${r}`)
    })
   }), (0, t.jsxs)("div", {
    className: "px-4 pt-2 pb-8 text-center text-default",
    children: [(0, t.jsx)("span", {
     className: "text-sm text-muted",
     children: s("suggestedCalendar.noTimeWorks")
    }), (0, t.jsx)("a", {
     className: "text-sm underline text-default cursor-pointer",
     href: "https://calendar.google.com",
     target: "_blank",
     rel: "noopener noreferrer",
     "data-testid": "view-calendar-link",
     children: s("suggestedCalendar.viewCalendar")
    })]
   })]
  })
 }], 697753)
}, 583767, 603456, e => {
 "use strict";
 var t = e.i(953470);
 e.s(["f", 0, e => {
  let s = e.second + (e.minute + 60 * e.hour) * 60;
  try {
   if (e?.speech_context) {
    let r = (0, t.h)(e => e.location.origin, "");
    return new URL(`${r}/u/${e.speech_context?.otid}?tab=chat&view=transcript&t=${s}s`).toString()
   }
   let r = (0, t.h)(e => e.location.href, "").match(/^(.*\/u\/[^/?]+)/);
   if (r) return new URL(`${r[1]}?tab=chat&view=transcript&t=${s}s`).toString();
   let a = (0, t.h)(e => e.location.href, "");
   if (a) return new URL(a).toString();
   return "#"
  } catch (s) {
   console.error("Error creating URL", s);
   let e = (0, t.h)(e => e.location.href, "");
   if (e) return new URL(e).toString();
   return "#"
  }
 }], 583767);
 var s = e.i(888009),
  r = e.i(702790),
  a = e.i(146524);
 let i = /\/forward\/api\/.*\/artifact\/download/;

 function n() {
  return () => {}
 }

 function o() {
  return window.location.origin
 }

 function c() {}
 e.s(["f", 0, function({
  href: e,
  children: t,
  onClick: E,
  ...l
 }) {
  let T = (0, a.useSyncExternalStore)(n, o, c);
  return i.test(e) || function(e, t) {
   if (!e) return !1;
   try {
    let s = t || "https://internal.invalid",
     r = new URL(e, s);
    if ("http:" !== r.protocol && "https:" !== r.protocol) return !1;
    return r.origin !== new URL(s).origin
   } catch {
    return !1
   }
  }(e, T) ? (0, s.jsx)("a", {
   ...l,
   href: e,
   target: "_blank",
   rel: "noopener noreferrer",
   "data-testid": "link",
   onClick: E,
   children: t
  }) : (0, s.jsx)(r.default, {
   href: e,
   ...l,
   onClick: E,
   children: t
  })
 }], 603456)
}]);

//# sourceMappingURL=0hehou0yy5x0t.js.map