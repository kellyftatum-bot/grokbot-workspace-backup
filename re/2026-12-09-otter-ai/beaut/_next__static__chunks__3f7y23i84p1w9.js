(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 683060, (e, t, n) => {
 e.e,
  function(e, t) {
   "use strict";

   function n(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
     var r = Object.getOwnPropertySymbols(e);
     t && (r = r.filter(function(t) {
      return Object.getOwnPropertyDescriptor(e, t).enumerable
     })), n.push.apply(n, r)
    }
    return n
   }

   function r(e) {
    for (var t = 1; t < arguments.length; t++) {
     var r = null != arguments[t] ? arguments[t] : {};
     t % 2 ? n(Object(r), !0).forEach(function(t) {
      o(e, t, r[t])
     }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : n(Object(r)).forEach(function(t) {
      Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
     })
    }
    return e
   }

   function a(e) {
    return (a = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
     return typeof e
    } : function(e) {
     return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
    })(e)
   }

   function o(e, t, n) {
    return t in e ? Object.defineProperty(e, t, {
     value: n,
     enumerable: !0,
     configurable: !0,
     writable: !0
    }) : e[t] = n, e
   }

   function s(e, t) {
    if (null == e) return {};
    var n, r, a = function(e, t) {
     if (null == e) return {};
     var n, r, a = {},
      o = Object.keys(e);
     for (r = 0; r < o.length; r++) n = o[r], t.indexOf(n) >= 0 || (a[n] = e[n]);
     return a
    }(e, t);
    if (Object.getOwnPropertySymbols) {
     var o = Object.getOwnPropertySymbols(e);
     for (r = 0; r < o.length; r++) n = o[r], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (a[n] = e[n])
    }
    return a
   }

   function i(e, t) {
    return function(e) {
     if (Array.isArray(e)) return e
    }(e) || function(e, t) {
     var n, r, a = e && ("u" > typeof Symbol && e[Symbol.iterator] || e["@@iterator"]);
     if (null != a) {
      var o = [],
       s = !0,
       i = !1;
      try {
       for (a = a.call(e); !(s = (n = a.next()).done) && (o.push(n.value), !t || o.length !== t); s = !0);
      } catch (e) {
       i = !0, r = e
      } finally {
       try {
        s || null == a.return || a.return()
       } finally {
        if (i) throw r
       }
      }
      return o
     }
    }(e, t) || function(e, t) {
     if (e) {
      if ("string" == typeof e) return c(e, t);
      var n = Object.prototype.toString.call(e).slice(8, -1);
      if ("Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n) return Array.from(e);
      if ("Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return c(e, t)
     }
    }(e, t) || function() {
     throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }()
   }

   function c(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
    return r
   }
   var u, d, S, l, I, p = {
    exports: {}
   };
   p.exports = (function() {
    if (I) return l;
    I = 1;
    var e = S ? d : (S = 1, d = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");

    function t() {}

    function n() {}
    return n.resetWarningCache = t, l = function() {
     function r(t, n, r, a, o, s) {
      if (s !== e) {
       var i = Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
       throw i.name = "Invariant Violation", i
      }
     }

     function a() {
      return r
     }
     r.isRequired = r;
     var o = {
      array: r,
      bool: r,
      func: r,
      number: r,
      object: r,
      string: r,
      symbol: r,
      any: r,
      arrayOf: a,
      element: r,
      elementType: r,
      instanceOf: a,
      node: r,
      objectOf: a,
      oneOf: a,
      oneOfType: a,
      shape: a,
      exact: a,
      checkPropTypes: n,
      resetWarningCache: t
     };
     return o.PropTypes = o, o
    }
   })()();
   var h = (u = p.exports) && u.__esModule && Object.prototype.hasOwnProperty.call(u, "default") ? u.default : u,
    f = function(e, n, r) {
     var a = !!r,
      o = t.useRef(r);
     t.useEffect(function() {
      o.current = r
     }, [r]), t.useEffect(function() {
      if (!a || !e) return function() {};
      var t = function() {
       o.current && o.current.apply(o, arguments)
      };
      return e.on(n, t),
       function() {
        e.off(n, t)
       }
     }, [a, n, e, o])
    },
    O = function(e) {
     var n = t.useRef(e);
     return t.useEffect(function() {
      n.current = e
     }, [e]), n.current
    },
    C = function(e) {
     return null !== e && "object" === a(e)
    },
    A = "[object Object]",
    M = function e(t, n) {
     if (!C(t) || !C(n)) return t === n;
     var r = Array.isArray(t);
     if (r !== Array.isArray(n)) return !1;
     var a = Object.prototype.toString.call(t) === A;
     if (a !== (Object.prototype.toString.call(n) === A)) return !1;
     if (!a && !r) return t === n;
     var o = Object.keys(t),
      s = Object.keys(n);
     if (o.length !== s.length) return !1;
     for (var i = {}, c = 0; c < o.length; c += 1) i[o[c]] = !0;
     for (var u = 0; u < s.length; u += 1) i[s[u]] = !0;
     var d = Object.keys(i);
     return d.length === o.length && d.every(function(r) {
      return e(t[r], n[r])
     })
    },
    m = function(e, t, n) {
     return C(e) ? Object.keys(e).reduce(function(a, s) {
      var i = !C(t) || !M(e[s], t[s]);
      return n.includes(s) ? (i && console.warn("Unsupported prop change: options.".concat(s, " is not a mutable property.")), a) : i ? r(r({}, a || {}), {}, o({}, s, e[s])) : a
     }, null) : null
    },
    E = "Invalid prop `stripe` supplied to `Elements`. We recommend using the `loadStripe` utility from `@stripe/stripe-js`. See https://stripe.com/docs/stripe-js/react#elements-props-stripe for details.",
    b = function(e) {
     var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E;
     if (null === e || C(e) && "function" == typeof e.elements && "function" == typeof e.createToken && "function" == typeof e.createPaymentMethod && "function" == typeof e.confirmCardPayment) return e;
     throw Error(t)
    },
    T = function(e) {
     var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E;
     if (C(e) && "function" == typeof e.then) return {
      tag: "async",
      stripePromise: Promise.resolve(e).then(function(e) {
       return b(e, t)
      })
     };
     var n = b(e, t);
     return null === n ? {
      tag: "empty"
     } : {
      tag: "sync",
      stripe: n
     }
    },
    N = function(e) {
     e && e._registerWrapper && e.registerAppInfo && (e._registerWrapper({
      name: "react-stripe-js",
      version: "3.10.0"
     }), e.registerAppInfo({
      name: "react-stripe-js",
      version: "3.10.0",
      url: "https://stripe.com/docs/stripe-js/react"
     }))
    },
    G = t.createContext(null);
   G.displayName = "ElementsContext";
   var P = function(e, t) {
     if (!e) throw Error("Could not find Elements context; You need to wrap the part of your app that ".concat(t, " in an <Elements> provider."));
     return e
    },
    y = function(e) {
     var n = e.stripe,
      r = e.options,
      a = e.children,
      o = t.useMemo(function() {
       return T(n)
      }, [n]),
      s = i(t.useState(function() {
       return {
        stripe: "sync" === o.tag ? o.stripe : null,
        elements: "sync" === o.tag ? o.stripe.elements(r) : null
       }
      }), 2),
      c = s[0],
      u = s[1];
     t.useEffect(function() {
      var e = !0,
       t = function(e) {
        u(function(t) {
         return t.stripe ? t : {
          stripe: e,
          elements: e.elements(r)
         }
        })
       };
      return "async" !== o.tag || c.stripe ? "sync" !== o.tag || c.stripe || t(o.stripe) : o.stripePromise.then(function(n) {
        n && e && t(n)
       }),
       function() {
        e = !1
       }
     }, [o, c, r]);
     var d = O(n);
     t.useEffect(function() {
      null !== d && d !== n && console.warn("Unsupported prop change on Elements: You cannot change the `stripe` prop after setting it.")
     }, [d, n]);
     var S = O(r);
     return t.useEffect(function() {
      if (c.elements) {
       var e = m(r, S, ["clientSecret", "fonts"]);
       e && c.elements.update(e)
      }
     }, [r, S, c.elements]), t.useEffect(function() {
      N(c.stripe)
     }, [c.stripe]), t.createElement(G.Provider, {
      value: c
     }, a)
    };
   y.propTypes = {
    stripe: h.any,
    options: h.object
   };
   var g = function(e) {
     return P(t.useContext(G), e)
    },
    R = function(e) {
     return (0, e.children)(g("mounts <ElementsConsumer>"))
    };
   R.propTypes = {
    children: h.func.isRequired
   };
   var B = ["on", "session"],
    L = t.createContext(null);
   L.displayName = "CheckoutSdkContext";
   var v = function(e, t) {
     if (!e) throw Error("Could not find CheckoutProvider context; You need to wrap the part of your app that ".concat(t, " in an <CheckoutProvider> provider."));
     return e
    },
    $ = t.createContext(null);
   $.displayName = "CheckoutContext";
   var U = function(e, t) {
     if (!e) return null;
     e.on, e.session;
     var n = s(e, B);
     return t ? Object.assign(t, n) : Object.assign(e.session(), n)
    },
    K = function(e) {
     var n = e.stripe,
      r = e.options,
      a = e.children,
      o = t.useMemo(function() {
       return T(n, "Invalid prop `stripe` supplied to `CheckoutProvider`. We recommend using the `loadStripe` utility from `@stripe/stripe-js`. See https://stripe.com/docs/stripe-js/react#elements-props-stripe for details.")
      }, [n]),
      s = i(t.useState(null), 2),
      c = s[0],
      u = s[1],
      d = i(t.useState(function() {
       return {
        stripe: "sync" === o.tag ? o.stripe : null,
        checkoutSdk: null
       }
      }), 2),
      S = d[0],
      l = d[1],
      I = function(e, t) {
       l(function(n) {
        return n.stripe && n.checkoutSdk ? n : {
         stripe: e,
         checkoutSdk: t
        }
       })
      },
      p = t.useRef(!1);
     t.useEffect(function() {
      var e = !0;
      return "async" !== o.tag || S.stripe ? "sync" === o.tag && o.stripe && !p.current && (p.current = !0, o.stripe.initCheckout(r).then(function(e) {
        e && (I(o.stripe, e), e.on("change", u))
       })) : o.stripePromise.then(function(t) {
        t && e && !p.current && (p.current = !0, t.initCheckout(r).then(function(e) {
         e && (I(t, e), e.on("change", u))
        }))
       }),
       function() {
        e = !1
       }
     }, [o, S, r, u]);
     var h = O(n);
     t.useEffect(function() {
      null !== h && h !== n && console.warn("Unsupported prop change on CheckoutProvider: You cannot change the `stripe` prop after setting it.")
     }, [h, n]);
     var f = O(r),
      C = O(S.checkoutSdk);
     t.useEffect(function() {
      if (S.checkoutSdk) {
       var e, t, n, a, o = !!(!C && S.checkoutSdk),
        s = null == f || null == (e = f.elementsOptions) ? void 0 : e.appearance,
        i = null == r || null == (t = r.elementsOptions) ? void 0 : t.appearance,
        c = !M(i, s);
       i && (c || o) && S.checkoutSdk.changeAppearance(i);
       var u = null == f || null == (n = f.elementsOptions) ? void 0 : n.fonts,
        d = null == r || null == (a = r.elementsOptions) ? void 0 : a.fonts,
        l = !M(u, d);
       d && (l || o) && S.checkoutSdk.loadFonts(d)
      }
     }, [r, f, S.checkoutSdk, C]), t.useEffect(function() {
      N(S.stripe)
     }, [S.stripe]);
     var A = t.useMemo(function() {
      return U(S.checkoutSdk, c)
     }, [S.checkoutSdk, c]);
     return S.checkoutSdk ? t.createElement(L.Provider, {
      value: S
     }, t.createElement($.Provider, {
      value: A
     }, a)) : null
    };
   K.propTypes = {
    stripe: h.any,
    options: h.shape({
     fetchClientSecret: h.func.isRequired,
     elementsOptions: h.object
    }).isRequired
   };
   var Z = function(e) {
     var n = t.useContext(L),
      r = t.useContext(G);
     if (n && r) throw Error("You cannot wrap the part of your app that ".concat(e, " in both <CheckoutProvider> and <Elements> providers."));
     return n ? v(n, e) : P(r, e)
    },
    k = ["mode"],
    H = function(e, n) {
     var r = "".concat(e.charAt(0).toUpperCase() + e.slice(1), "Element"),
      a = n ? function(e) {
       Z("mounts <".concat(r, ">"));
       var n = e.id,
        a = e.className;
       return t.createElement("div", {
        id: n,
        className: a
       })
      } : function(n) {
       var a, o = n.id,
        c = n.className,
        u = n.options,
        d = void 0 === u ? {} : u,
        S = n.onBlur,
        l = n.onFocus,
        I = n.onReady,
        p = n.onChange,
        h = n.onEscape,
        C = n.onClick,
        A = n.onLoadError,
        M = n.onLoaderStart,
        E = n.onNetworksChange,
        b = n.onConfirm,
        T = n.onCancel,
        N = n.onShippingAddressChange,
        G = n.onShippingRateChange,
        P = n.onSavedPaymentMethodRemove,
        y = n.onSavedPaymentMethodUpdate,
        g = Z("mounts <".concat(r, ">")),
        R = "elements" in g ? g.elements : null,
        B = "checkoutSdk" in g ? g.checkoutSdk : null,
        L = i(t.useState(null), 2),
        v = L[0],
        $ = L[1],
        U = t.useRef(null),
        K = t.useRef(null);
       f(v, "blur", S), f(v, "focus", l), f(v, "escape", h), f(v, "click", C), f(v, "loaderror", A), f(v, "loaderstart", M), f(v, "networkschange", E), f(v, "confirm", b), f(v, "cancel", T), f(v, "shippingaddresschange", N), f(v, "shippingratechange", G), f(v, "savedpaymentmethodremove", P), f(v, "savedpaymentmethodupdate", y), f(v, "change", p), I && (a = "expressCheckout" === e ? I : function() {
        I(v)
       }), f(v, "ready", a), t.useLayoutEffect(function() {
        if (null === U.current && null !== K.current && (R || B)) {
         var t = null;
         if (B) switch (e) {
          case "payment":
           t = B.createPaymentElement(d);
           break;
          case "address":
           if ("mode" in d) {
            var n = d.mode,
             a = s(d, k);
            if ("shipping" === n) t = B.createShippingAddressElement(a);
            else if ("billing" === n) t = B.createBillingAddressElement(a);
            else throw Error("Invalid options.mode. mode must be 'billing' or 'shipping'.")
           } else throw Error("You must supply options.mode. mode must be 'billing' or 'shipping'.");
           break;
          case "expressCheckout":
           t = B.createExpressCheckoutElement(d);
           break;
          case "currencySelector":
           t = B.createCurrencySelectorElement();
           break;
          case "taxId":
           t = B.createTaxIdElement(d);
           break;
          default:
           throw Error("Invalid Element type ".concat(r, ". You must use either the <PaymentElement />, <AddressElement options={{mode: 'shipping'}} />, <AddressElement options={{mode: 'billing'}} />, or <ExpressCheckoutElement />."))
         } else R && (t = R.create(e, d));
         U.current = t, $(t), t && t.mount(K.current)
        }
       }, [R, B, d]);
       var H = O(d);
       return t.useEffect(function() {
        if (U.current) {
         var e = m(d, H, ["paymentRequest"]);
         e && "update" in U.current && U.current.update(e)
        }
       }, [d, H]), t.useLayoutEffect(function() {
        return function() {
         if (U.current && "function" == typeof U.current.destroy) try {
          U.current.destroy(), U.current = null
         } catch (e) {}
        }
       }, []), t.createElement("div", {
        id: o,
        className: c,
        ref: K
       })
      };
     return a.propTypes = {
      id: h.string,
      className: h.string,
      onChange: h.func,
      onBlur: h.func,
      onFocus: h.func,
      onReady: h.func,
      onEscape: h.func,
      onClick: h.func,
      onLoadError: h.func,
      onLoaderStart: h.func,
      onNetworksChange: h.func,
      onConfirm: h.func,
      onCancel: h.func,
      onShippingAddressChange: h.func,
      onShippingRateChange: h.func,
      onSavedPaymentMethodRemove: h.func,
      onSavedPaymentMethodUpdate: h.func,
      options: h.object
     }, a.displayName = r, a.__elementType = e, a
    },
    D = "u" < typeof window,
    F = t.createContext(null);
   F.displayName = "EmbeddedCheckoutProviderContext";
   var V = function() {
     var e = t.useContext(F);
     if (!e) throw Error("<EmbeddedCheckout> must be used within <EmbeddedCheckoutProvider>");
     return e
    },
    Y = D ? function(e) {
     var n = e.id,
      r = e.className;
     return V(), t.createElement("div", {
      id: n,
      className: r
     })
    } : function(e) {
     var n = e.id,
      r = e.className,
      a = V().embeddedCheckout,
      o = t.useRef(!1),
      s = t.useRef(null);
     return t.useLayoutEffect(function() {
      return !o.current && a && null !== s.current && (a.mount(s.current), o.current = !0),
       function() {
        if (o.current && a) try {
         a.unmount(), o.current = !1
        } catch (e) {}
       }
     }, [a]), t.createElement("div", {
      ref: s,
      id: n,
      className: r
     })
    },
    W = H("auBankAccount", D),
    w = H("card", D),
    J = H("cardNumber", D),
    j = H("cardExpiry", D),
    x = H("cardCvc", D),
    X = H("fpxBank", D),
    Q = H("iban", D),
    z = H("idealBank", D),
    _ = H("p24Bank", D),
    q = H("epsBank", D),
    ee = H("payment", D),
    et = H("expressCheckout", D),
    en = H("currencySelector", D),
    er = H("paymentRequestButton", D),
    ea = H("linkAuthentication", D),
    eo = H("address", D),
    es = H("shippingAddress", D),
    ei = H("paymentMethodMessaging", D),
    ec = H("affirmMessage", D),
    eu = H("afterpayClearpayMessage", D),
    ed = H("taxId", D);
   e.AddressElement = eo, e.AffirmMessageElement = ec, e.AfterpayClearpayMessageElement = eu, e.AuBankAccountElement = W, e.CardCvcElement = x, e.CardElement = w, e.CardExpiryElement = j, e.CardNumberElement = J, e.CheckoutProvider = K, e.CurrencySelectorElement = en, e.Elements = y, e.ElementsConsumer = R, e.EmbeddedCheckout = Y, e.EmbeddedCheckoutProvider = function(e) {
    var n = e.stripe,
     r = e.options,
     a = e.children,
     o = t.useMemo(function() {
      return T(n, "Invalid prop `stripe` supplied to `EmbeddedCheckoutProvider`. We recommend using the `loadStripe` utility from `@stripe/stripe-js`. See https://stripe.com/docs/stripe-js/react#elements-props-stripe for details.")
     }, [n]),
     s = t.useRef(null),
     c = t.useRef(null),
     u = i(t.useState({
      embeddedCheckout: null
     }), 2),
     d = u[0],
     S = u[1];
    t.useEffect(function() {
     if (!c.current && !s.current) {
      var e = function(e) {
       c.current || s.current || (c.current = e, s.current = c.current.initEmbeddedCheckout(r).then(function(e) {
        S({
         embeddedCheckout: e
        })
       }))
      };
      "async" === o.tag && !c.current && (r.clientSecret || r.fetchClientSecret) ? o.stripePromise.then(function(t) {
       t && e(t)
      }) : "sync" === o.tag && !c.current && (r.clientSecret || r.fetchClientSecret) && e(o.stripe)
     }
    }, [o, r, d, c]), t.useEffect(function() {
     return function() {
      d.embeddedCheckout ? (s.current = null, d.embeddedCheckout.destroy()) : s.current && s.current.then(function() {
       s.current = null, d.embeddedCheckout && d.embeddedCheckout.destroy()
      })
     }
    }, [d.embeddedCheckout]), t.useEffect(function() {
     N(c)
    }, [c]);
    var l = O(n);
    t.useEffect(function() {
     null !== l && l !== n && console.warn("Unsupported prop change on EmbeddedCheckoutProvider: You cannot change the `stripe` prop after setting it.")
    }, [l, n]);
    var I = O(r);
    return t.useEffect(function() {
     if (null != I) {
      if (null == r) return void console.warn("Unsupported prop change on EmbeddedCheckoutProvider: You cannot unset options after setting them.");
      void 0 === r.clientSecret && void 0 === r.fetchClientSecret && console.warn("Invalid props passed to EmbeddedCheckoutProvider: You must provide one of either `options.fetchClientSecret` or `options.clientSecret`."), null != I.clientSecret && r.clientSecret !== I.clientSecret && console.warn("Unsupported prop change on EmbeddedCheckoutProvider: You cannot change the client secret after setting it. Unmount and create a new instance of EmbeddedCheckoutProvider instead."), null != I.fetchClientSecret && r.fetchClientSecret !== I.fetchClientSecret && console.warn("Unsupported prop change on EmbeddedCheckoutProvider: You cannot change fetchClientSecret after setting it. Unmount and create a new instance of EmbeddedCheckoutProvider instead."), null != I.onComplete && r.onComplete !== I.onComplete && console.warn("Unsupported prop change on EmbeddedCheckoutProvider: You cannot change the onComplete option after setting it."), null != I.onShippingDetailsChange && r.onShippingDetailsChange !== I.onShippingDetailsChange && console.warn("Unsupported prop change on EmbeddedCheckoutProvider: You cannot change the onShippingDetailsChange option after setting it."), null != I.onLineItemsChange && r.onLineItemsChange !== I.onLineItemsChange && console.warn("Unsupported prop change on EmbeddedCheckoutProvider: You cannot change the onLineItemsChange option after setting it.")
     }
    }, [I, r]), t.createElement(F.Provider, {
     value: d
    }, a)
   }, e.EpsBankElement = q, e.ExpressCheckoutElement = et, e.FpxBankElement = X, e.IbanElement = Q, e.IdealBankElement = z, e.LinkAuthenticationElement = ea, e.P24BankElement = _, e.PaymentElement = ee, e.PaymentMethodMessagingElement = ei, e.PaymentRequestButtonElement = er, e.ShippingAddressElement = es, e.TaxIdElement = ed, e.useCheckout = function() {
    v(t.useContext(L), "calls useCheckout()");
    var e = t.useContext($);
    if (!e) throw Error("Could not find Checkout Context; You need to wrap the part of your app that calls useCheckout() in an <CheckoutProvider> provider.");
    return e
   }, e.useElements = function() {
    return g("calls useElements()").elements
   }, e.useStripe = function() {
    return Z("calls useStripe()").stripe
   }
  }(n, e.r(146524))
}, 461453, (e, t, n) => {
 n.remove = function(e) {
  return e.replace(/[^\u0000-\u007e]/g, function(e) {
   return a[e] || e
  })
 };
 for (var r = [{
   base: " ",
   chars: " "
  }, {
   base: "0",
   chars: "߀"
  }, {
   base: "A",
   chars: "ⒶＡÀÁÂẦẤẪẨÃĀĂẰẮẴẲȦǠÄǞẢÅǺǍȀȂẠẬẶḀĄȺⱯ"
  }, {
   base: "AA",
   chars: "Ꜳ"
  }, {
   base: "AE",
   chars: "ÆǼǢ"
  }, {
   base: "AO",
   chars: "Ꜵ"
  }, {
   base: "AU",
   chars: "Ꜷ"
  }, {
   base: "AV",
   chars: "ꜸꜺ"
  }, {
   base: "AY",
   chars: "Ꜽ"
  }, {
   base: "B",
   chars: "ⒷＢḂḄḆɃƁ"
  }, {
   base: "C",
   chars: "ⒸＣꜾḈĆCĈĊČÇƇȻ"
  }, {
   base: "D",
   chars: "ⒹＤḊĎḌḐḒḎĐƊƉᴅꝹ"
  }, {
   base: "Dh",
   chars: "Ð"
  }, {
   base: "DZ",
   chars: "ǱǄ"
  }, {
   base: "Dz",
   chars: "ǲǅ"
  }, {
   base: "E",
   chars: "ɛⒺＥÈÉÊỀẾỄỂẼĒḔḖĔĖËẺĚȄȆẸỆȨḜĘḘḚƐƎᴇ"
  }, {
   base: "F",
   chars: "ꝼⒻＦḞƑꝻ"
  }, {
   base: "G",
   chars: "ⒼＧǴĜḠĞĠǦĢǤƓꞠꝽꝾɢ"
  }, {
   base: "H",
   chars: "ⒽＨĤḢḦȞḤḨḪĦⱧⱵꞍ"
  }, {
   base: "I",
   chars: "ⒾＩÌÍÎĨĪĬİÏḮỈǏȈȊỊĮḬƗ"
  }, {
   base: "J",
   chars: "ⒿＪĴɈȷ"
  }, {
   base: "K",
   chars: "ⓀＫḰǨḲĶḴƘⱩꝀꝂꝄꞢ"
  }, {
   base: "L",
   chars: "ⓁＬĿĹĽḶḸĻḼḺŁȽⱢⱠꝈꝆꞀ"
  }, {
   base: "LJ",
   chars: "Ǉ"
  }, {
   base: "Lj",
   chars: "ǈ"
  }, {
   base: "M",
   chars: "ⓂＭḾṀṂⱮƜϻ"
  }, {
   base: "N",
   chars: "ꞤȠⓃＮǸŃÑṄŇṆŅṊṈƝꞐᴎ"
  }, {
   base: "NJ",
   chars: "Ǌ"
  }, {
   base: "Nj",
   chars: "ǋ"
  }, {
   base: "O",
   chars: "ⓄＯÒÓÔỒỐỖỔÕṌȬṎŌṐṒŎȮȰÖȪỎŐǑȌȎƠỜỚỠỞỢỌỘǪǬØǾƆƟꝊꝌ"
  }, {
   base: "OE",
   chars: "Œ"
  }, {
   base: "OI",
   chars: "Ƣ"
  }, {
   base: "OO",
   chars: "Ꝏ"
  }, {
   base: "OU",
   chars: "Ȣ"
  }, {
   base: "P",
   chars: "ⓅＰṔṖƤⱣꝐꝒꝔ"
  }, {
   base: "Q",
   chars: "ⓆＱꝖꝘɊ"
  }, {
   base: "R",
   chars: "ⓇＲŔṘŘȐȒṚṜŖṞɌⱤꝚꞦꞂ"
  }, {
   base: "S",
   chars: "ⓈＳẞŚṤŜṠŠṦṢṨȘŞⱾꞨꞄ"
  }, {
   base: "T",
   chars: "ⓉＴṪŤṬȚŢṰṮŦƬƮȾꞆ"
  }, {
   base: "Th",
   chars: "Þ"
  }, {
   base: "TZ",
   chars: "Ꜩ"
  }, {
   base: "U",
   chars: "ⓊＵÙÚÛŨṸŪṺŬÜǛǗǕǙỦŮŰǓȔȖƯỪỨỮỬỰỤṲŲṶṴɄ"
  }, {
   base: "V",
   chars: "ⓋＶṼṾƲꝞɅ"
  }, {
   base: "VY",
   chars: "Ꝡ"
  }, {
   base: "W",
   chars: "ⓌＷẀẂŴẆẄẈⱲ"
  }, {
   base: "X",
   chars: "ⓍＸẊẌ"
  }, {
   base: "Y",
   chars: "ⓎＹỲÝŶỸȲẎŸỶỴƳɎỾ"
  }, {
   base: "Z",
   chars: "ⓏＺŹẐŻŽẒẔƵȤⱿⱫꝢ"
  }, {
   base: "a",
   chars: "ⓐａẚàáâầấẫẩãāăằắẵẳȧǡäǟảåǻǎȁȃạậặḁąⱥɐɑ"
  }, {
   base: "aa",
   chars: "ꜳ"
  }, {
   base: "ae",
   chars: "æǽǣ"
  }, {
   base: "ao",
   chars: "ꜵ"
  }, {
   base: "au",
   chars: "ꜷ"
  }, {
   base: "av",
   chars: "ꜹꜻ"
  }, {
   base: "ay",
   chars: "ꜽ"
  }, {
   base: "b",
   chars: "ⓑｂḃḅḇƀƃɓƂ"
  }, {
   base: "c",
   chars: "ｃⓒćĉċčçḉƈȼꜿↄ"
  }, {
   base: "d",
   chars: "ⓓｄḋďḍḑḓḏđƌɖɗƋᏧԁꞪ"
  }, {
   base: "dh",
   chars: "ð"
  }, {
   base: "dz",
   chars: "ǳǆ"
  }, {
   base: "e",
   chars: "ⓔｅèéêềếễểẽēḕḗĕėëẻěȅȇẹệȩḝęḙḛɇǝ"
  }, {
   base: "f",
   chars: "ⓕｆḟƒ"
  }, {
   base: "ff",
   chars: "ﬀ"
  }, {
   base: "fi",
   chars: "ﬁ"
  }, {
   base: "fl",
   chars: "ﬂ"
  }, {
   base: "ffi",
   chars: "ﬃ"
  }, {
   base: "ffl",
   chars: "ﬄ"
  }, {
   base: "g",
   chars: "ⓖｇǵĝḡğġǧģǥɠꞡꝿᵹ"
  }, {
   base: "h",
   chars: "ⓗｈĥḣḧȟḥḩḫẖħⱨⱶɥ"
  }, {
   base: "hv",
   chars: "ƕ"
  }, {
   base: "i",
   chars: "ⓘｉìíîĩīĭïḯỉǐȉȋịįḭɨı"
  }, {
   base: "j",
   chars: "ⓙｊĵǰɉ"
  }, {
   base: "k",
   chars: "ⓚｋḱǩḳķḵƙⱪꝁꝃꝅꞣ"
  }, {
   base: "l",
   chars: "ⓛｌŀĺľḷḹļḽḻſłƚɫⱡꝉꞁꝇɭ"
  }, {
   base: "lj",
   chars: "ǉ"
  }, {
   base: "m",
   chars: "ⓜｍḿṁṃɱɯ"
  }, {
   base: "n",
   chars: "ⓝｎǹńñṅňṇņṋṉƞɲŉꞑꞥлԉ"
  }, {
   base: "nj",
   chars: "ǌ"
  }, {
   base: "o",
   chars: "ⓞｏòóôồốỗổõṍȭṏōṑṓŏȯȱöȫỏőǒȍȏơờớỡởợọộǫǭøǿꝋꝍɵɔᴑ"
  }, {
   base: "oe",
   chars: "œ"
  }, {
   base: "oi",
   chars: "ƣ"
  }, {
   base: "oo",
   chars: "ꝏ"
  }, {
   base: "ou",
   chars: "ȣ"
  }, {
   base: "p",
   chars: "ⓟｐṕṗƥᵽꝑꝓꝕρ"
  }, {
   base: "q",
   chars: "ⓠｑɋꝗꝙ"
  }, {
   base: "r",
   chars: "ⓡｒŕṙřȑȓṛṝŗṟɍɽꝛꞧꞃ"
  }, {
   base: "s",
   chars: "ⓢｓśṥŝṡšṧṣṩșşȿꞩꞅẛʂ"
  }, {
   base: "ss",
   chars: "ß"
  }, {
   base: "t",
   chars: "ⓣｔṫẗťṭțţṱṯŧƭʈⱦꞇ"
  }, {
   base: "th",
   chars: "þ"
  }, {
   base: "tz",
   chars: "ꜩ"
  }, {
   base: "u",
   chars: "ⓤｕùúûũṹūṻŭüǜǘǖǚủůűǔȕȗưừứữửựụṳųṷṵʉ"
  }, {
   base: "v",
   chars: "ⓥｖṽṿʋꝟʌ"
  }, {
   base: "vy",
   chars: "ꝡ"
  }, {
   base: "w",
   chars: "ⓦｗẁẃŵẇẅẘẉⱳ"
  }, {
   base: "x",
   chars: "ⓧｘẋẍ"
  }, {
   base: "y",
   chars: "ⓨｙỳýŷỹȳẏÿỷẙỵƴɏỿ"
  }, {
   base: "z",
   chars: "ⓩｚźẑżžẓẕƶȥɀⱬꝣ"
  }], a = {}, o = 0; o < r.length; o += 1)
  for (var s = r[o].chars, i = 0; i < s.length; i += 1) a[s[i]] = r[o].base;
 n.replacementList = r, n.diacriticsMap = a
}, 683433, (e, t, n) => {
 t.exports = [
  ["AF", "AFG", "004", "ISO 3166-2:AF"],
  ["AL", "ALB", "008", "ISO 3166-2:AL"],
  ["DZ", "DZA", "012", "ISO 3166-2:DZ"],
  ["AS", "ASM", "016", "ISO 3166-2:AS"],
  ["AD", "AND", "020", "ISO 3166-2:AD"],
  ["AO", "AGO", "024", "ISO 3166-2:AO"],
  ["AI", "AIA", "660", "ISO 3166-2:AI"],
  ["AQ", "ATA", "010", "ISO 3166-2:AQ"],
  ["AG", "ATG", "028", "ISO 3166-2:AG"],
  ["AR", "ARG", "032", "ISO 3166-2:AR"],
  ["AM", "ARM", "051", "ISO 3166-2:AM"],
  ["AW", "ABW", "533", "ISO 3166-2:AW"],
  ["AU", "AUS", "036", "ISO 3166-2:AU"],
  ["AT", "AUT", "040", "ISO 3166-2:AT"],
  ["AZ", "AZE", "031", "ISO 3166-2:AZ"],
  ["BS", "BHS", "044", "ISO 3166-2:BS"],
  ["BH", "BHR", "048", "ISO 3166-2:BH"],
  ["BD", "BGD", "050", "ISO 3166-2:BD"],
  ["BB", "BRB", "052", "ISO 3166-2:BB"],
  ["BY", "BLR", "112", "ISO 3166-2:BY"],
  ["BE", "BEL", "056", "ISO 3166-2:BE"],
  ["BZ", "BLZ", "084", "ISO 3166-2:BZ"],
  ["BJ", "BEN", "204", "ISO 3166-2:BJ"],
  ["BM", "BMU", "060", "ISO 3166-2:BM"],
  ["BT", "BTN", "064", "ISO 3166-2:BT"],
  ["BO", "BOL", "068", "ISO 3166-2:BO"],
  ["BA", "BIH", "070", "ISO 3166-2:BA"],
  ["BW", "BWA", "072", "ISO 3166-2:BW"],
  ["BV", "BVT", "074", "ISO 3166-2:BV"],
  ["BR", "BRA", "076", "ISO 3166-2:BR"],
  ["IO", "IOT", "086", "ISO 3166-2:IO"],
  ["BN", "BRN", "096", "ISO 3166-2:BN"],
  ["BG", "BGR", "100", "ISO 3166-2:BG"],
  ["BF", "BFA", "854", "ISO 3166-2:BF"],
  ["BI", "BDI", "108", "ISO 3166-2:BI"],
  ["KH", "KHM", "116", "ISO 3166-2:KH"],
  ["CM", "CMR", "120", "ISO 3166-2:CM"],
  ["CA", "CAN", "124", "ISO 3166-2:CA"],
  ["CV", "CPV", "132", "ISO 3166-2:CV"],
  ["KY", "CYM", "136", "ISO 3166-2:KY"],
  ["CF", "CAF", "140", "ISO 3166-2:CF"],
  ["TD", "TCD", "148", "ISO 3166-2:TD"],
  ["CL", "CHL", "152", "ISO 3166-2:CL"],
  ["CN", "CHN", "156", "ISO 3166-2:CN"],
  ["CX", "CXR", "162", "ISO 3166-2:CX"],
  ["CC", "CCK", "166", "ISO 3166-2:CC"],
  ["CO", "COL", "170", "ISO 3166-2:CO"],
  ["KM", "COM", "174", "ISO 3166-2:KM"],
  ["CG", "COG", "178", "ISO 3166-2:CG"],
  ["CD", "COD", "180", "ISO 3166-2:CD"],
  ["CK", "COK", "184", "ISO 3166-2:CK"],
  ["CR", "CRI", "188", "ISO 3166-2:CR"],
  ["CI", "CIV", "384", "ISO 3166-2:CI"],
  ["HR", "HRV", "191", "ISO 3166-2:HR"],
  ["CU", "CUB", "192", "ISO 3166-2:CU"],
  ["CY", "CYP", "196", "ISO 3166-2:CY"],
  ["CZ", "CZE", "203", "ISO 3166-2:CZ"],
  ["DK", "DNK", "208", "ISO 3166-2:DK"],
  ["DJ", "DJI", "262", "ISO 3166-2:DJ"],
  ["DM", "DMA", "212", "ISO 3166-2:DM"],
  ["DO", "DOM", "214", "ISO 3166-2:DO"],
  ["EC", "ECU", "218", "ISO 3166-2:EC"],
  ["EG", "EGY", "818", "ISO 3166-2:EG"],
  ["SV", "SLV", "222", "ISO 3166-2:SV"],
  ["GQ", "GNQ", "226", "ISO 3166-2:GQ"],
  ["ER", "ERI", "232", "ISO 3166-2:ER"],
  ["EE", "EST", "233", "ISO 3166-2:EE"],
  ["ET", "ETH", "231", "ISO 3166-2:ET"],
  ["FK", "FLK", "238", "ISO 3166-2:FK"],
  ["FO", "FRO", "234", "ISO 3166-2:FO"],
  ["FJ", "FJI", "242", "ISO 3166-2:FJ"],
  ["FI", "FIN", "246", "ISO 3166-2:FI"],
  ["FR", "FRA", "250", "ISO 3166-2:FR"],
  ["GF", "GUF", "254", "ISO 3166-2:GF"],
  ["PF", "PYF", "258", "ISO 3166-2:PF"],
  ["TF", "ATF", "260", "ISO 3166-2:TF"],
  ["GA", "GAB", "266", "ISO 3166-2:GA"],
  ["GM", "GMB", "270", "ISO 3166-2:GM"],
  ["GE", "GEO", "268", "ISO 3166-2:GE"],
  ["DE", "DEU", "276", "ISO 3166-2:DE"],
  ["GH", "GHA", "288", "ISO 3166-2:GH"],
  ["GI", "GIB", "292", "ISO 3166-2:GI"],
  ["GR", "GRC", "300", "ISO 3166-2:GR"],
  ["GL", "GRL", "304", "ISO 3166-2:GL"],
  ["GD", "GRD", "308", "ISO 3166-2:GD"],
  ["GP", "GLP", "312", "ISO 3166-2:GP"],
  ["GU", "GUM", "316", "ISO 3166-2:GU"],
  ["GT", "GTM", "320", "ISO 3166-2:GT"],
  ["GN", "GIN", "324", "ISO 3166-2:GN"],
  ["GW", "GNB", "624", "ISO 3166-2:GW"],
  ["GY", "GUY", "328", "ISO 3166-2:GY"],
  ["HT", "HTI", "332", "ISO 3166-2:HT"],
  ["HM", "HMD", "334", "ISO 3166-2:HM"],
  ["VA", "VAT", "336", "ISO 3166-2:VA"],
  ["HN", "HND", "340", "ISO 3166-2:HN"],
  ["HK", "HKG", "344", "ISO 3166-2:HK"],
  ["HU", "HUN", "348", "ISO 3166-2:HU"],
  ["IS", "ISL", "352", "ISO 3166-2:IS"],
  ["IN", "IND", "356", "ISO 3166-2:IN"],
  ["ID", "IDN", "360", "ISO 3166-2:ID"],
  ["IR", "IRN", "364", "ISO 3166-2:IR"],
  ["IQ", "IRQ", "368", "ISO 3166-2:IQ"],
  ["IE", "IRL", "372", "ISO 3166-2:IE"],
  ["IL", "ISR", "376", "ISO 3166-2:IL"],
  ["IT", "ITA", "380", "ISO 3166-2:IT"],
  ["JM", "JAM", "388", "ISO 3166-2:JM"],
  ["JP", "JPN", "392", "ISO 3166-2:JP"],
  ["JO", "JOR", "400", "ISO 3166-2:JO"],
  ["KZ", "KAZ", "398", "ISO 3166-2:KZ"],
  ["KE", "KEN", "404", "ISO 3166-2:KE"],
  ["KI", "KIR", "296", "ISO 3166-2:KI"],
  ["KP", "PRK", "408", "ISO 3166-2:KP"],
  ["KR", "KOR", "410", "ISO 3166-2:KR"],
  ["KW", "KWT", "414", "ISO 3166-2:KW"],
  ["KG", "KGZ", "417", "ISO 3166-2:KG"],
  ["LA", "LAO", "418", "ISO 3166-2:LA"],
  ["LV", "LVA", "428", "ISO 3166-2:LV"],
  ["LB", "LBN", "422", "ISO 3166-2:LB"],
  ["LS", "LSO", "426", "ISO 3166-2:LS"],
  ["LR", "LBR", "430", "ISO 3166-2:LR"],
  ["LY", "LBY", "434", "ISO 3166-2:LY"],
  ["LI", "LIE", "438", "ISO 3166-2:LI"],
  ["LT", "LTU", "440", "ISO 3166-2:LT"],
  ["LU", "LUX", "442", "ISO 3166-2:LU"],
  ["MO", "MAC", "446", "ISO 3166-2:MO"],
  ["MG", "MDG", "450", "ISO 3166-2:MG"],
  ["MW", "MWI", "454", "ISO 3166-2:MW"],
  ["MY", "MYS", "458", "ISO 3166-2:MY"],
  ["MV", "MDV", "462", "ISO 3166-2:MV"],
  ["ML", "MLI", "466", "ISO 3166-2:ML"],
  ["MT", "MLT", "470", "ISO 3166-2:MT"],
  ["MH", "MHL", "584", "ISO 3166-2:MH"],
  ["MQ", "MTQ", "474", "ISO 3166-2:MQ"],
  ["MR", "MRT", "478", "ISO 3166-2:MR"],
  ["MU", "MUS", "480", "ISO 3166-2:MU"],
  ["YT", "MYT", "175", "ISO 3166-2:YT"],
  ["MX", "MEX", "484", "ISO 3166-2:MX"],
  ["FM", "FSM", "583", "ISO 3166-2:FM"],
  ["MD", "MDA", "498", "ISO 3166-2:MD"],
  ["MC", "MCO", "492", "ISO 3166-2:MC"],
  ["MN", "MNG", "496", "ISO 3166-2:MN"],
  ["MS", "MSR", "500", "ISO 3166-2:MS"],
  ["MA", "MAR", "504", "ISO 3166-2:MA"],
  ["MZ", "MOZ", "508", "ISO 3166-2:MZ"],
  ["MM", "MMR", "104", "ISO 3166-2:MM"],
  ["NA", "NAM", "516", "ISO 3166-2:NA"],
  ["NR", "NRU", "520", "ISO 3166-2:NR"],
  ["NP", "NPL", "524", "ISO 3166-2:NP"],
  ["NL", "NLD", "528", "ISO 3166-2:NL"],
  ["NC", "NCL", "540", "ISO 3166-2:NC"],
  ["NZ", "NZL", "554", "ISO 3166-2:NZ"],
  ["NI", "NIC", "558", "ISO 3166-2:NI"],
  ["NE", "NER", "562", "ISO 3166-2:NE"],
  ["NG", "NGA", "566", "ISO 3166-2:NG"],
  ["NU", "NIU", "570", "ISO 3166-2:NU"],
  ["NF", "NFK", "574", "ISO 3166-2:NF"],
  ["MP", "MNP", "580", "ISO 3166-2:MP"],
  ["MK", "MKD", "807", "ISO 3166-2:MK"],
  ["NO", "NOR", "578", "ISO 3166-2:NO"],
  ["OM", "OMN", "512", "ISO 3166-2:OM"],
  ["PK", "PAK", "586", "ISO 3166-2:PK"],
  ["PW", "PLW", "585", "ISO 3166-2:PW"],
  ["PS", "PSE", "275", "ISO 3166-2:PS"],
  ["PA", "PAN", "591", "ISO 3166-2:PA"],
  ["PG", "PNG", "598", "ISO 3166-2:PG"],
  ["PY", "PRY", "600", "ISO 3166-2:PY"],
  ["PE", "PER", "604", "ISO 3166-2:PE"],
  ["PH", "PHL", "608", "ISO 3166-2:PH"],
  ["PN", "PCN", "612", "ISO 3166-2:PN"],
  ["PL", "POL", "616", "ISO 3166-2:PL"],
  ["PT", "PRT", "620", "ISO 3166-2:PT"],
  ["PR", "PRI", "630", "ISO 3166-2:PR"],
  ["QA", "QAT", "634", "ISO 3166-2:QA"],
  ["RE", "REU", "638", "ISO 3166-2:RE"],
  ["RO", "ROU", "642", "ISO 3166-2:RO"],
  ["RU", "RUS", "643", "ISO 3166-2:RU"],
  ["RW", "RWA", "646", "ISO 3166-2:RW"],
  ["SH", "SHN", "654", "ISO 3166-2:SH"],
  ["KN", "KNA", "659", "ISO 3166-2:KN"],
  ["LC", "LCA", "662", "ISO 3166-2:LC"],
  ["PM", "SPM", "666", "ISO 3166-2:PM"],
  ["VC", "VCT", "670", "ISO 3166-2:VC"],
  ["WS", "WSM", "882", "ISO 3166-2:WS"],
  ["SM", "SMR", "674", "ISO 3166-2:SM"],
  ["ST", "STP", "678", "ISO 3166-2:ST"],
  ["SA", "SAU", "682", "ISO 3166-2:SA"],
  ["SN", "SEN", "686", "ISO 3166-2:SN"],
  ["SC", "SYC", "690", "ISO 3166-2:SC"],
  ["SL", "SLE", "694", "ISO 3166-2:SL"],
  ["SG", "SGP", "702", "ISO 3166-2:SG"],
  ["SK", "SVK", "703", "ISO 3166-2:SK"],
  ["SI", "SVN", "705", "ISO 3166-2:SI"],
  ["SB", "SLB", "090", "ISO 3166-2:SB"],
  ["SO", "SOM", "706", "ISO 3166-2:SO"],
  ["ZA", "ZAF", "710", "ISO 3166-2:ZA"],
  ["GS", "SGS", "239", "ISO 3166-2:GS"],
  ["ES", "ESP", "724", "ISO 3166-2:ES"],
  ["LK", "LKA", "144", "ISO 3166-2:LK"],
  ["SD", "SDN", "729", "ISO 3166-2:SD"],
  ["SR", "SUR", "740", "ISO 3166-2:SR"],
  ["SJ", "SJM", "744", "ISO 3166-2:SJ"],
  ["SZ", "SWZ", "748", "ISO 3166-2:SZ"],
  ["SE", "SWE", "752", "ISO 3166-2:SE"],
  ["CH", "CHE", "756", "ISO 3166-2:CH"],
  ["SY", "SYR", "760", "ISO 3166-2:SY"],
  ["TW", "TWN", "158", "ISO 3166-2:TW"],
  ["TJ", "TJK", "762", "ISO 3166-2:TJ"],
  ["TZ", "TZA", "834", "ISO 3166-2:TZ"],
  ["TH", "THA", "764", "ISO 3166-2:TH"],
  ["TL", "TLS", "626", "ISO 3166-2:TL"],
  ["TG", "TGO", "768", "ISO 3166-2:TG"],
  ["TK", "TKL", "772", "ISO 3166-2:TK"],
  ["TO", "TON", "776", "ISO 3166-2:TO"],
  ["TT", "TTO", "780", "ISO 3166-2:TT"],
  ["TN", "TUN", "788", "ISO 3166-2:TN"],
  ["TR", "TUR", "792", "ISO 3166-2:TR"],
  ["TM", "TKM", "795", "ISO 3166-2:TM"],
  ["TC", "TCA", "796", "ISO 3166-2:TC"],
  ["TV", "TUV", "798", "ISO 3166-2:TV"],
  ["UG", "UGA", "800", "ISO 3166-2:UG"],
  ["UA", "UKR", "804", "ISO 3166-2:UA"],
  ["AE", "ARE", "784", "ISO 3166-2:AE"],
  ["GB", "GBR", "826", "ISO 3166-2:GB"],
  ["US", "USA", "840", "ISO 3166-2:US"],
  ["UM", "UMI", "581", "ISO 3166-2:UM"],
  ["UY", "URY", "858", "ISO 3166-2:UY"],
  ["UZ", "UZB", "860", "ISO 3166-2:UZ"],
  ["VU", "VUT", "548", "ISO 3166-2:VU"],
  ["VE", "VEN", "862", "ISO 3166-2:VE"],
  ["VN", "VNM", "704", "ISO 3166-2:VN"],
  ["VG", "VGB", "092", "ISO 3166-2:VG"],
  ["VI", "VIR", "850", "ISO 3166-2:VI"],
  ["WF", "WLF", "876", "ISO 3166-2:WF"],
  ["EH", "ESH", "732", "ISO 3166-2:EH"],
  ["YE", "YEM", "887", "ISO 3166-2:YE"],
  ["ZM", "ZMB", "894", "ISO 3166-2:ZM"],
  ["ZW", "ZWE", "716", "ISO 3166-2:ZW"],
  ["AX", "ALA", "248", "ISO 3166-2:AX"],
  ["BQ", "BES", "535", "ISO 3166-2:BQ"],
  ["CW", "CUW", "531", "ISO 3166-2:CW"],
  ["GG", "GGY", "831", "ISO 3166-2:GG"],
  ["IM", "IMN", "833", "ISO 3166-2:IM"],
  ["JE", "JEY", "832", "ISO 3166-2:JE"],
  ["ME", "MNE", "499", "ISO 3166-2:ME"],
  ["BL", "BLM", "652", "ISO 3166-2:BL"],
  ["MF", "MAF", "663", "ISO 3166-2:MF"],
  ["RS", "SRB", "688", "ISO 3166-2:RS"],
  ["SX", "SXM", "534", "ISO 3166-2:SX"],
  ["SS", "SSD", "728", "ISO 3166-2:SS"],
  ["XK", "XKK", "983", "ISO 3166-2:XK"]
 ]
}, 852495, (e, t, n) => {
 "use strict";
 let r = e.r(683433),
  a = e.r(621394),
  o = e.r(461453).remove,
  s = {},
  i = {},
  c = {},
  u = {},
  d = {};

 function S(e) {
  return String("000" + (e || "")).slice(-3)
 }

 function l(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t)
 }

 function I(e, t) {
  switch (e) {
   case "official":
    return Array.isArray(t) ? t[0] : t;
   case "all":
    return "string" == typeof t ? [t] : t;
   case "alias":
    return Array.isArray(t) ? t[1] || t[0] : t;
   default:
    throw TypeError("LocaleNameType must be one of these: all, official, alias!")
  }
 }
 r.forEach(function(e) {
  i[e[0]] = e[1], c[e[1]] = e[0], u[e[2]] = e[0], d[e[0]] = e[2]
 });

 function p(e) {
  return i[u[S(e)]]
 }

 function h(e) {
  return u[S(e)]
 }

 function f(e) {
  if ("string" == typeof e) {
   if (/^[0-9]*$/.test(e)) return h(e);
   if (2 === e.length) return e.toUpperCase();
   if (3 === e.length) return c[e.toUpperCase()]
  }
  if ("number" == typeof e) return h(e)
 }
 n.registerLocale = function(e) {
  if (!e.locale) throw TypeError("Missing localeData.locale");
  if (!e.countries) throw TypeError("Missing localeData.countries");
  s[e.locale] = e.countries
 }, n.alpha3ToAlpha2 = function(e) {
  return c[e]
 }, n.alpha2ToAlpha3 = function(e) {
  return i[e]
 }, n.alpha3ToNumeric = function(e) {
  return d[c[e]]
 }, n.alpha2ToNumeric = function(e) {
  return d[e]
 }, n.numericToAlpha3 = p, n.numericToAlpha2 = h, n.toAlpha3 = function(e) {
  if ("string" == typeof e) {
   if (/^[0-9]*$/.test(e)) return p(e);
   if (2 === e.length) return i[e.toUpperCase()];
   if (3 === e.length) return e.toUpperCase()
  }
  if ("number" == typeof e) return p(e)
 }, n.toAlpha2 = f, n.getName = function(e, t, n = {}) {
  "select" in n || (n.select = "official");
  try {
   let r = s[t.toLowerCase()][f(e)];
   return I(n.select, r)
  } catch (e) {
   return
  }
 }, n.getNames = function(e, t = {}) {
  var n;
  "select" in t || (t.select = "official");
  let r = s[e.toLowerCase()];
  return void 0 === r ? {} : (n = function(e) {
   return I(t.select, e)
  }, Object.keys(r).reduce(function(e, t) {
   let a = r[t];
   return e[t] = n(a), e
  }, {}))
 }, n.getAlpha2Code = function(e, t) {
  let n = (e, t) => e.toLowerCase() === t.toLowerCase();
  try {
   let r = s[t.toLowerCase()];
   for (let t in r)
    if (l(r, t)) {
     if ("string" == typeof r[t] && n(r[t], e)) return t;
     if (Array.isArray(r[t])) {
      for (let a of r[t])
       if (n(a, e)) return t
     }
    } return
  } catch (e) {
   return
  }
 }, n.getSimpleAlpha2Code = function(e, t) {
  let n = (e, t) => o(e.toLowerCase()) === o(t.toLowerCase());
  try {
   let r = s[t.toLowerCase()];
   for (let t in r)
    if (l(r, t)) {
     if ("string" == typeof r[t] && n(r[t], e)) return t;
     if (Array.isArray(r[t])) {
      for (let a of r[t])
       if (n(a, e)) return t
     }
    } return
  } catch (e) {
   return
  }
 }, n.getAlpha2Codes = function() {
  return i
 }, n.getAlpha3Code = function(e, t) {
  let r = n.getAlpha2Code(e, t);
  return r ? n.toAlpha3(r) : void 0
 }, n.getSimpleAlpha3Code = function(e, t) {
  let r = n.getSimpleAlpha2Code(e, t);
  return r ? n.toAlpha3(r) : void 0
 }, n.getAlpha3Codes = function() {
  return c
 }, n.getNumericCodes = function() {
  return u
 }, n.langs = function() {
  return Object.keys(s)
 }, n.getSupportedLanguages = function() {
  return a
 }, n.isValid = function(e) {
  if (!e) return !1;
  let t = e.toString().toUpperCase();
  return l(c, t) || l(i, t) || l(u, t)
 }
}, 266446, (e, t, n) => {
 t.exports = {
  locale: "en",
  countries: {
   AF: "Afghanistan",
   AL: "Albania",
   DZ: "Algeria",
   AS: "American Samoa",
   AD: "Andorra",
   AO: "Angola",
   AI: "Anguilla",
   AQ: "Antarctica",
   AG: "Antigua and Barbuda",
   AR: "Argentina",
   AM: "Armenia",
   AW: "Aruba",
   AU: "Australia",
   AT: "Austria",
   AZ: "Azerbaijan",
   BS: "Bahamas",
   BH: "Bahrain",
   BD: "Bangladesh",
   BB: "Barbados",
   BY: "Belarus",
   BE: "Belgium",
   BZ: "Belize",
   BJ: "Benin",
   BM: "Bermuda",
   BT: "Bhutan",
   BO: "Bolivia",
   BA: "Bosnia and Herzegovina",
   BW: "Botswana",
   BV: "Bouvet Island",
   BR: "Brazil",
   IO: "British Indian Ocean Territory",
   BN: "Brunei Darussalam",
   BG: "Bulgaria",
   BF: "Burkina Faso",
   BI: "Burundi",
   KH: "Cambodia",
   CM: "Cameroon",
   CA: "Canada",
   CV: "Cape Verde",
   KY: "Cayman Islands",
   CF: "Central African Republic",
   TD: "Chad",
   CL: "Chile",
   CN: ["People's Republic of China", "China"],
   CX: "Christmas Island",
   CC: "Cocos (Keeling) Islands",
   CO: "Colombia",
   KM: "Comoros",
   CG: ["Republic of the Congo", "Congo"],
   CD: ["Democratic Republic of the Congo", "Congo"],
   CK: "Cook Islands",
   CR: "Costa Rica",
   CI: ["Cote d'Ivoire", "Côte d'Ivoire", "Ivory Coast"],
   HR: "Croatia",
   CU: "Cuba",
   CY: "Cyprus",
   CZ: ["Czech Republic", "Czechia"],
   DK: "Denmark",
   DJ: "Djibouti",
   DM: "Dominica",
   DO: "Dominican Republic",
   EC: "Ecuador",
   EG: "Egypt",
   SV: "El Salvador",
   GQ: "Equatorial Guinea",
   ER: "Eritrea",
   EE: "Estonia",
   ET: "Ethiopia",
   FK: "Falkland Islands (Malvinas)",
   FO: "Faroe Islands",
   FJ: "Fiji",
   FI: "Finland",
   FR: "France",
   GF: "French Guiana",
   PF: "French Polynesia",
   TF: "French Southern Territories",
   GA: "Gabon",
   GM: ["Republic of The Gambia", "The Gambia", "Gambia"],
   GE: "Georgia",
   DE: "Germany",
   GH: "Ghana",
   GI: "Gibraltar",
   GR: "Greece",
   GL: "Greenland",
   GD: "Grenada",
   GP: "Guadeloupe",
   GU: "Guam",
   GT: "Guatemala",
   GN: "Guinea",
   GW: "Guinea-Bissau",
   GY: "Guyana",
   HT: "Haiti",
   HM: "Heard Island and McDonald Islands",
   VA: "Holy See (Vatican City State)",
   HN: "Honduras",
   HK: "Hong Kong",
   HU: "Hungary",
   IS: "Iceland",
   IN: "India",
   ID: "Indonesia",
   IR: ["Islamic Republic of Iran", "Iran"],
   IQ: "Iraq",
   IE: "Ireland",
   IL: "Israel",
   IT: "Italy",
   JM: "Jamaica",
   JP: "Japan",
   JO: "Jordan",
   KZ: "Kazakhstan",
   KE: "Kenya",
   KI: "Kiribati",
   KP: "North Korea",
   KR: ["South Korea", "Korea, Republic of", "Republic of Korea"],
   KW: "Kuwait",
   KG: "Kyrgyzstan",
   LA: "Lao People's Democratic Republic",
   LV: "Latvia",
   LB: "Lebanon",
   LS: "Lesotho",
   LR: "Liberia",
   LY: "Libya",
   LI: "Liechtenstein",
   LT: "Lithuania",
   LU: "Luxembourg",
   MO: "Macao",
   MG: "Madagascar",
   MW: "Malawi",
   MY: "Malaysia",
   MV: "Maldives",
   ML: "Mali",
   MT: "Malta",
   MH: "Marshall Islands",
   MQ: "Martinique",
   MR: "Mauritania",
   MU: "Mauritius",
   YT: "Mayotte",
   MX: "Mexico",
   FM: "Micronesia, Federated States of",
   MD: "Moldova, Republic of",
   MC: "Monaco",
   MN: "Mongolia",
   MS: "Montserrat",
   MA: "Morocco",
   MZ: "Mozambique",
   MM: "Myanmar",
   NA: "Namibia",
   NR: "Nauru",
   NP: "Nepal",
   NL: ["Netherlands", "The Netherlands", "Netherlands (Kingdom of the)"],
   NC: "New Caledonia",
   NZ: "New Zealand",
   NI: "Nicaragua",
   NE: "Niger",
   NG: "Nigeria",
   NU: "Niue",
   NF: "Norfolk Island",
   MK: ["The Republic of North Macedonia", "North Macedonia"],
   MP: "Northern Mariana Islands",
   NO: "Norway",
   OM: "Oman",
   PK: "Pakistan",
   PW: "Palau",
   PS: ["State of Palestine", "Palestine"],
   PA: "Panama",
   PG: "Papua New Guinea",
   PY: "Paraguay",
   PE: "Peru",
   PH: "Philippines",
   PN: ["Pitcairn", "Pitcairn Islands"],
   PL: "Poland",
   PT: "Portugal",
   PR: "Puerto Rico",
   QA: "Qatar",
   RE: "Reunion",
   RO: "Romania",
   RU: ["Russian Federation", "Russia"],
   RW: "Rwanda",
   SH: "Saint Helena",
   KN: "Saint Kitts and Nevis",
   LC: "Saint Lucia",
   PM: "Saint Pierre and Miquelon",
   VC: "Saint Vincent and the Grenadines",
   WS: "Samoa",
   SM: "San Marino",
   ST: "Sao Tome and Principe",
   SA: "Saudi Arabia",
   SN: "Senegal",
   SC: "Seychelles",
   SL: "Sierra Leone",
   SG: "Singapore",
   SK: "Slovakia",
   SI: "Slovenia",
   SB: "Solomon Islands",
   SO: "Somalia",
   ZA: "South Africa",
   GS: "South Georgia and the South Sandwich Islands",
   ES: "Spain",
   LK: "Sri Lanka",
   SD: "Sudan",
   SR: "Suriname",
   SJ: "Svalbard and Jan Mayen",
   SZ: "Eswatini",
   SE: "Sweden",
   CH: "Switzerland",
   SY: "Syrian Arab Republic",
   TW: ["Taiwan, Province of China", "Taiwan"],
   TJ: "Tajikistan",
   TZ: ["United Republic of Tanzania", "Tanzania"],
   TH: "Thailand",
   TL: "Timor-Leste",
   TG: "Togo",
   TK: "Tokelau",
   TO: "Tonga",
   TT: "Trinidad and Tobago",
   TN: "Tunisia",
   TR: ["Türkiye", "Turkey"],
   TM: "Turkmenistan",
   TC: "Turks and Caicos Islands",
   TV: "Tuvalu",
   UG: "Uganda",
   UA: "Ukraine",
   AE: ["United Arab Emirates", "UAE"],
   GB: ["United Kingdom", "UK", "Great Britain"],
   US: ["United States of America", "United States", "USA", "U.S.A.", "US", "U.S."],
   UM: "United States Minor Outlying Islands",
   UY: "Uruguay",
   UZ: "Uzbekistan",
   VU: "Vanuatu",
   VE: "Venezuela",
   VN: "Vietnam",
   VG: "Virgin Islands, British",
   VI: "Virgin Islands, U.S.",
   WF: "Wallis and Futuna",
   EH: "Western Sahara",
   YE: "Yemen",
   ZM: "Zambia",
   ZW: "Zimbabwe",
   AX: ["Åland Islands", "Aland Islands"],
   BQ: "Bonaire, Sint Eustatius and Saba",
   CW: "Curaçao",
   GG: "Guernsey",
   IM: "Isle of Man",
   JE: "Jersey",
   ME: "Montenegro",
   BL: "Saint Barthélemy",
   MF: "Saint Martin (French part)",
   RS: "Serbia",
   SX: "Sint Maarten (Dutch part)",
   SS: "South Sudan",
   XK: "Kosovo"
  }
 }
}, 621394, (e, t, n) => {
 t.exports = ["br", "cy", "dv", "sw", "eu", "af", "am", "ha", "ku", "ml", "mt", "no", "ps", "sd", "so", "sq", "ta", "tg", "tt", "ug", "ur", "vi", "ar", "az", "be", "bg", "bn", "bs", "ca", "cs", "da", "de", "el", "en", "es", "et", "fa", "fi", "fr", "ga", "gl", "he", "hi", "hr", "hu", "hy", "id", "is", "it", "ja", "ka", "kk", "km", "ko", "ky", "lt", "lv", "mk", "mn", "mr", "ms", "nb", "nl", "nn", "pl", "pt", "ro", "ru", "sk", "sl", "sr", "sv", "th", "tk", "tr", "uk", "uz", "zh"]
}, 491359, e => {
 "use strict";
 var t, n;
 (n = t || (t = {})).UK = "UK", n.GB = "GB", n.JE = "JE", n.GG = "GG", n.IM = "IM", n.US = "US", n.CA = "CA", n.IE = "IE", n.DE = "DE", n.JP = "JP", n.FR = "FR", n.AU = "AU", n.IT = "IT", n.CH = "CH", n.AT = "AT", n.ES = "ES", n.NL = "NL", n.BE = "BE", n.DK = "DK", n.SE = "SE", n.NO = "NO", n.BR = "BR", n.PT = "PT", n.FI = "FI", n.AX = "AX", n.KR = "KR", n.CN = "CN", n.TW = "TW", n.SG = "SG", n.DZ = "DZ", n.AD = "AD", n.AR = "AR", n.AM = "AM", n.AZ = "AZ", n.BH = "BH", n.BD = "BD", n.BB = "BB", n.BY = "BY", n.BM = "BM", n.BA = "BA", n.IO = "IO", n.BN = "BN", n.BG = "BG", n.KH = "KH", n.CV = "CV", n.CL = "CL", n.CR = "CR", n.HR = "HR", n.CY = "CY", n.CZ = "CZ", n.DO = "DO", n.EC = "EC", n.EG = "EG", n.EE = "EE", n.FO = "FO", n.GE = "GE", n.GR = "GR", n.GL = "GL", n.GT = "GT", n.HT = "HT", n.HN = "HN", n.HU = "HU", n.IS = "IS", n.IN = "IN", n.ID = "ID", n.IL = "IL", n.JO = "JO", n.KZ = "KZ", n.KE = "KE", n.KW = "KW", n.KY = "KY", n.LA = "LA", n.LV = "LV", n.LB = "LB", n.LI = "LI", n.LT = "LT", n.LU = "LU", n.MK = "MK", n.MY = "MY", n.MV = "MV", n.MT = "MT", n.MU = "MU", n.MX = "MX", n.MD = "MD", n.MC = "MC", n.MA = "MA", n.NP = "NP", n.NZ = "NZ", n.NI = "NI", n.NG = "NG", n.OM = "OM", n.PA = "PA", n.PK = "PK", n.PY = "PY", n.PH = "PH", n.PL = "PL", n.PR = "PR", n.RO = "RO", n.RU = "RU", n.SM = "SM", n.SA = "SA", n.SN = "SN", n.SK = "SK", n.SI = "SI", n.ZA = "ZA", n.LK = "LK", n.TJ = "TJ", n.TH = "TH", n.TN = "TN", n.TR = "TR", n.TM = "TM", n.UA = "UA", n.UY = "UY", n.UZ = "UZ", n.VA = "VA", n.VE = "VE", n.ZM = "ZM", n.AS = "AS", n.CC = "CC", n.CK = "CK", n.RS = "RS", n.ME = "ME", n.CS = "CS", n.YU = "YU", n.CX = "CX", n.ET = "ET", n.FK = "FK", n.NF = "NF", n.FM = "FM", n.GF = "GF", n.GN = "GN", n.GP = "GP", n.GS = "GS", n.GU = "GU", n.GW = "GW", n.HM = "HM", n.IQ = "IQ", n.KG = "KG", n.LR = "LR", n.LS = "LS", n.MG = "MG", n.MH = "MH", n.MN = "MN", n.MP = "MP", n.MQ = "MQ", n.NC = "NC", n.NE = "NE", n.VI = "VI", n.VN = "VN", n.PF = "PF", n.PG = "PG", n.PM = "PM", n.PN = "PN", n.PW = "PW", n.RE = "RE", n.SH = "SH", n.SJ = "SJ", n.SO = "SO", n.SZ = "SZ", n.TC = "TC", n.WF = "WF", n.XK = "XK", n.YT = "YT", n.PE = "PE", n.GI = "GI", n.BT = "BT", n.AL = "AL", n.CU = "CU", n.UM = "UM", n.AI = "AI", n.AF = "AF", n.SD = "SD", n.VC = "VC", n.TA = "TA", n.NA = "NA", n.EH = "EH", n.BL = "BL", n.TZ = "TZ", n.AC = "AC", n.VG = "VG", n.MZ = "MZ", n.MF = "MF", n.MM = "MM", n.SV = "SV", n.IR = "IR", n.INTL = "INTL", n.CO = "CO";
 let r = new Map([
  [t.UK, /^([A-Z]){1}([0-9][0-9]|[0-9]|[A-Z][0-9][A-Z]|[A-Z][0-9][0-9]|[A-Z][0-9]|[0-9][A-Z]){1}([ ])?([0-9][A-z][A-z]){1}$/i],
  [t.GB, /^([A-Z]){1}([0-9][0-9]|[0-9]|[A-Z][0-9][A-Z]|[A-Z][0-9][0-9]|[A-Z][0-9]|[0-9][A-Z]){1}([ ])?([0-9][A-z][A-z]){1}$/i],
  [t.JE, /^JE\d[\dA-Z]?[ ]?\d[ABD-HJLN-UW-Z]{2}$/],
  [t.GG, /^GY\d[\dA-Z]?[ ]?\d[ABD-HJLN-UW-Z]{2}$/],
  [t.IM, /^IM\d[\dA-Z]?[ ]?\d[ABD-HJLN-UW-Z]{2}$/],
  [t.US, /^([0-9]{5})(?:-([0-9]{4}))?$/],
  [t.CA, /^([ABCEGHJKLMNPRSTVXY][0-9][ABCEGHJKLMNPRSTVWXYZ])\s*([0-9][ABCEGHJKLMNPRSTVWXYZ][0-9])$/i],
  [t.IE, /^([AC-FHKNPRTV-Y][0-9]{2}|D6W)[ -]?[0-9AC-FHKNPRTV-Y]{4}$/],
  [t.DE, /^\d{5}$/],
  [t.JP, /^\d{3}-\d{4}$/],
  [t.FR, /^\d{2}[ ]?\d{3}$/],
  [t.AU, /^\d{4}$/],
  [t.IT, /^\d{5}$/],
  [t.CH, /^\d{4}$/],
  [t.AT, /^(?!0)\d{4}$/],
  [t.ES, /^(?:0[1-9]|[1-4]\d|5[0-2])\d{3}$/],
  [t.NL, /^\d{4}[ ]?[A-Z]{2}$/],
  [t.BE, /^\d{4}$/],
  [t.DK, /^\d{4}$/],
  [t.SE, /^(SE-)?\d{3}[ ]?\d{2}$/],
  [t.NO, /^\d{4}$/],
  [t.BR, /^\d{5}[\-]?\d{3}$/],
  [t.PT, /^\d{4}([\-]\d{3})?$/],
  [t.FI, /^(FI-|AX-)?\d{5}$/],
  [t.AX, /^22\d{3}$/],
  [t.KR, /^\d{5}$/],
  [t.CN, /^\d{6}$/],
  [t.TW, /^\d{3}(\d{2,3})?$/],
  [t.SG, /^\d{6}$/],
  [t.DZ, /^\d{5}$/],
  [t.AD, /^AD\d{3}$/],
  [t.AR, /^[A-HJ-NP-Z]\d{4}([A-Z]{3})?$/],
  [t.AM, /^(37)?\d{4}$/],
  [t.AZ, /^\d{4}$/],
  [t.BH, /^((1[0-2]|[2-9])\d{2})?$/],
  [t.BD, /^\d{4}$/],
  [t.BB, /^(BB\d{5})?$/],
  [t.BY, /^\d{6}$/],
  [t.BM, /^[A-Z]{2}[ ]?[A-Z0-9]{2}$/],
  [t.BA, /^\d{5}$/],
  [t.IO, /^BBND 1ZZ$/],
  [t.BN, /^[A-Z]{2}[ ]?\d{4}$/],
  [t.BG, /^\d{4}$/],
  [t.KH, /^\d{5}$/],
  [t.CV, /^\d{4}$/],
  [t.CL, /^\d{7}$/],
  [t.CR, /^(\d{4,5}|\d{3}-\d{4})$/],
  [t.HR, /^(HR-)?\d{5}$/],
  [t.CY, /^\d{4}$/],
  [t.CZ, /^\d{3}[ ]?\d{2}$/],
  [t.DO, /^\d{5}$/],
  [t.EC, /^([A-Z]\d{4}[A-Z]|(?:[A-Z]{2})?\d{6})?$/],
  [t.EG, /^\d{5}$/],
  [t.EE, /^\d{5}$/],
  [t.FO, /^\d{3}$/],
  [t.GE, /^\d{4}$/],
  [t.GR, /^\d{3}[ ]?\d{2}$/],
  [t.GL, /^39\d{2}$/],
  [t.GT, /^\d{5}$/],
  [t.HT, /^\d{4}$/],
  [t.HN, /^(?:\d{5})?$/],
  [t.HU, /^\d{4}$/],
  [t.IS, /^\d{3}$/],
  [t.IN, /^\d{6}$/],
  [t.ID, /^\d{5}$/],
  [t.IL, /^\d{5,7}$/],
  [t.JO, /^\d{5}$/],
  [t.KZ, /^\d{6}$/],
  [t.KE, /^\d{5}$/],
  [t.KW, /^\d{5}$/],
  [t.KY, /^KY[123]-\d{4}$/],
  [t.LA, /^\d{5}$/],
  [t.LV, /^(LV-)?\d{4}$/],
  [t.LB, /^(\d{4}([ ]?\d{4})?)?$/],
  [t.LI, /^(948[5-9]|949[0-7])$/],
  [t.LT, /^(LT-)?\d{5}$/],
  [t.LU, /^(L-)?\d{4}$/],
  [t.MK, /^\d{4}$/],
  [t.MY, /^\d{5}$/],
  [t.MV, /^\d{5}$/],
  [t.MT, /^[A-Z]{3}[ ]?\d{2,4}$/],
  [t.MU, /^((\d|[A-Z])\d{4})?$/],
  [t.MX, /^\d{5}$/],
  [t.MD, /^\d{4}$/],
  [t.MC, /^980\d{2}$/],
  [t.MA, /^\d{5}$/],
  [t.NP, /^\d{5}$/],
  [t.NZ, /^\d{4}$/],
  [t.NI, /^((\d{4}-)?\d{3}-\d{3}(-\d{1})?)?$/],
  [t.NG, /^(\d{6})?$/],
  [t.OM, /^(PC )?\d{3}$/],
  [t.PA, /^\d{4}$/],
  [t.PK, /^\d{5}$/],
  [t.PY, /^\d{4}$/],
  [t.PH, /^\d{4}$/],
  [t.PL, /^\d{2}-\d{3}$/],
  [t.PR, /^00[679]\d{2}([ \-]\d{4})?$/],
  [t.RO, /^\d{6}$/],
  [t.RU, /^\d{6}$/],
  [t.SM, /^4789\d$/],
  [t.SA, /^\d{5}$/],
  [t.SN, /^\d{5}$/],
  [t.SK, /^\d{3}[ ]?\d{2}$/],
  [t.SI, /^(SI-)?\d{4}$/],
  [t.ZA, /^\d{4}$/],
  [t.LK, /^\d{5}$/],
  [t.TJ, /^\d{6}$/],
  [t.TH, /^\d{5}$/],
  [t.TN, /^\d{4}$/],
  [t.TR, /^\d{5}$/],
  [t.TM, /^\d{6}$/],
  [t.UA, /^\d{5}$/],
  [t.UY, /^\d{5}$/],
  [t.UZ, /^\d{6}$/],
  [t.VA, /^00120$/],
  [t.VE, /^\d{4}$/],
  [t.ZM, /^\d{5}$/],
  [t.AS, /^96799$/],
  [t.CC, /^6799$/],
  [t.CK, /^\d{4}$/],
  [t.RS, /^\d{5,6}$/],
  [t.ME, /^8\d{4}$/],
  [t.CS, /^\d{5}$/],
  [t.YU, /^\d{5}$/],
  [t.CX, /^6798$/],
  [t.ET, /^\d{4}$/],
  [t.FK, /^FIQQ 1ZZ$/],
  [t.NF, /^2899$/],
  [t.FM, /^(9694[1-4])([ \-]\d{4})?$/],
  [t.GF, /^9[78]3\d{2}$/],
  [t.GN, /^\d{3}$/],
  [t.GP, /^9[78][01]\d{2}$/],
  [t.GS, /^SIQQ 1ZZ$/],
  [t.GU, /^969[123]\d([ \-]\d{4})?$/],
  [t.GW, /^\d{4}$/],
  [t.HM, /^\d{4}$/],
  [t.IQ, /^\d{5}$/],
  [t.KG, /^\d{6}$/],
  [t.LR, /^\d{4}$/],
  [t.LS, /^\d{3}$/],
  [t.MG, /^\d{3}$/],
  [t.MH, /^969[67]\d([ \-]\d{4})?$/],
  [t.MN, /^\d{5}$/],
  [t.MP, /^9695[012]([ \-]\d{4})?$/],
  [t.MQ, /^9[78]2\d{2}$/],
  [t.NC, /^988\d{2}$/],
  [t.NE, /^\d{4}$/],
  [t.VI, /^008(([0-4]\d)|(5[01]))([ \-]\d{4})?$/],
  [t.VN, /^\d{5,6}$/],
  [t.PF, /^987\d{2}$/],
  [t.PG, /^\d{3}$/],
  [t.PM, /^9[78]5\d{2}$/],
  [t.PN, /^PCRN 1ZZ$/],
  [t.PW, /^96940$/],
  [t.RE, /^9[78]4\d{2}$/],
  [t.SH, /^(ASCN|STHL) 1ZZ$/],
  [t.SJ, /^\d{4}$/],
  [t.SO, /^\d{5}$/],
  [t.SZ, /^[HLMS]\d{3}$/],
  [t.TC, /^TKCA 1ZZ$/],
  [t.WF, /^986\d{2}$/],
  [t.XK, /^\d{5}$/],
  [t.YT, /^976\d{2}$/],
  [t.GI, /^GX11 1AA/],
  [t.BT, /^\d{5}/],
  [t.AL, /^\d{4}/],
  [t.CU, /^\d{5}/],
  [t.UM, /^96898/],
  [t.AI, /^(?:AI-)?2640/],
  [t.AF, /^\d{4}/],
  [t.SD, /^\d{5}/],
  [t.VC, /^VC\d{4}/],
  [t.TA, /^TDCU 1ZZ/],
  [t.NA, /^\d{5}/],
  [t.EH, /^\d{5}/],
  [t.BL, /^9[78][01]\d{2}/],
  [t.TZ, /^\d{4,5}/],
  [t.AC, /^ASCN 1ZZ/],
  [t.VG, /^VG\d{4}/],
  [t.MZ, /^\d{4}/],
  [t.MF, /^9[78][01]\d{2}/],
  [t.MM, /^\d{5}/],
  [t.SV, /^CP [1-3][1-7][0-2]\d/],
  [t.IR, /^\d{5}-?\d{5}/],
  [t.PE, /^[0-2]\d{4}$/],
  [t.INTL, /^(?:[A-Z0-9]+([- ]?[A-Z0-9]+)*)?$/i],
  [t.CO, /^(0[58]|1[135789]|2[0357]|4[147]|5[024]|6[368]|7[036]|8[1568]|9[4579])\d{4}$/]
 ]);
 e.s(["d", 0, (e, t) => {
  if (!r.has(t)) throw Error(`Invalid country code: ${t}`);
  return r.get(t).test(e)
 }, "$", 0, e => r.has(e)], 491359)
}]);

//# sourceMappingURL=1b2w6-68b5nqm.js.map