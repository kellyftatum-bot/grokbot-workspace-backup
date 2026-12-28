(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 37087, e => {
 "use strict";
 var i = e.i(240863),
  r = e.i(739818),
  t = e.i(453484);
 let a = (0, t.F)({
   base: ["bg-cover", "bg-center", "bg-no-repeat", "bg-[image:var(--blue-gradient-image)]"],
   variants: {
    size: {
     fit: [],
     fullScreen: ["min-h-screen", "w-full"]
    }
   },
   defaultVariants: {
    size: "fullScreen"
   }
  }),
  l = `data:image/svg+xml,${encodeURIComponent('<svg width="1440" height="900" viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg"><g filter="url(#filter0_f_385_4626)"><circle cx="1287" cy="1206.5" r="551" fill="#A3BAFF"/></g><g filter="url(#filter1_f_385_4626)"><circle cx="69.5" cy="84" r="317.5" fill="#A3BAFF"/></g><defs><filter id="filter0_f_385_4626" x="136" y="55.5" width="2302" height="2302" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="300" result="effect1_foregroundBlur_385_4626"/></filter><filter id="filter1_f_385_4626" x="-848" y="-833.5" width="1835" height="1835" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="300" result="effect1_foregroundBlur_385_4626"/></filter></defs></svg>')}`,
  n = (0, r.forwardRef)((e, r) => {
   let {
    className: t,
    size: n,
    children: s,
    style: o,
    darkColor: d,
    "data-testid": c = "blue-gradient-background",
    ...f
   } = e;
   return (0, i.jsx)("div", {
    ref: r,
    "data-testid": c,
    className: a({
     size: n,
     className: [d && "dark:bg-[image:var(--blue-gradient-dark-image)]", t]
    }),
    style: {
     "--blue-gradient-image": `url("${l}")`,
     "--blue-gradient-dark-image": d ? `url("${l.replaceAll(encodeURIComponent("#A3BAFF"),encodeURIComponent(d))}")` : void 0,
     ...o
    },
    ...f,
    children: s
   })
  });
 var s = e.i(654728),
  o = e.i(600161),
  d = e.i(706816),
  c = e.i(824504),
  f = e.i(148221),
  g = e.i(897426);
 e.i(884924);
 var u = e.i(12263),
  m = e.i(323642);
 e.i(819408);
 var h = e.i(144897),
  _ = e.i(386040),
  p = e.i(807395);
 e.i(121313);
 var S = e.i(531213),
  b = e.i(435037),
  v = e.i(77479),
  x = e.i(243538),
  A = e.i(711896),
  I = e.i(420804),
  F = e.i(349226);
 e.s(["default", 0, function({
  children: e
 }) {
  let r = (0, f.usePathname)(),
   a = (0, f.useSearchParams)(),
   {
    isDesktop: l
   } = (0, d.z)(),
   O = e => r === `/${e}` || r.startsWith(`/${e}/`),
   P = O(_.H.SIGNUP) || O(_.H.SIGNIN),
   R = [_.H.PASSWORD, _.H.SETUP_PROFILE, _.H.FORGOT_PASSWORD].some(O),
   B = P || R,
   k = O(_.H.TWO_FACTOR),
   y = O(_.H.SSO_LOGIN),
   H = (0, c.y)(m.x),
   w = H === F.b.CLICK_TO_SIGNUP,
   C = H === F.b.OPTIMIZED_SHARE_EMAIL_SIGNUP,
   G = !!a.get("slack_token") && "slack_app" === a.get("utm_source"),
   T = !!a.get("st") || G,
   {
    isAuthRedesignEnabled: U
   } = (0, b.f)({
    enabled: B && !T
   }),
   {
    isAuthRedesign2faEnabled: N
   } = (0, S.f)({
    enabled: k
   }),
   {
    isAuthRedesignSsoEnabled: j
   } = (0, A.f)({
    enabled: y
   }),
   {
    isAuthRedesignShareEmailSigninEnabled: E
   } = (0, v.f)({
    enabled: C && P
   }),
   {
    isAuthRedesignSlackSignupEnabled: D
   } = (0, x.f)({
    enabled: G && P
   }),
   {
    isAuthRedesignViralSignupEnabled: L
   } = (0, I.f)({
    enabled: w
   }),
   $ = (0, c.y)(u.f),
   W = U && B || N && k || j && y,
   K = C && E && P,
   z = G && D && P,
   V = P || O(_.H.PASSWORD) || O(_.H.SETUP_PROFILE) || k || O(_.H.SIGNIN_DESKTOP) || j && y,
   M = (w || K || z) && P || $ && r.startsWith(`/${_.H.REFERRALS}`) || W,
   Y = (0, i.jsxs)(i.Fragment, {
    children: [(0, i.jsx)(h.LoginHeader, {
     showShadow: !w && !K && !z && !$ && !W,
     logoCenterOnMobile: $ || W || w || K || z
    }), (0, i.jsx)("div", {
     className: (0, t.P)("flex items-start justify-center", K || z || w && L && P ? "p-0" : W && B ? "p-2 md:p-0" : "p-5 md:p-0", V && "md:items-center"),
     style: {
      minHeight: `calc(100vh - ${p.j}px)`
     },
     children: e
    })]
   }),
   q = (0, i.jsx)(s.ClientOnly, {
    children: (0, i.jsx)(n, {
     darkColor: o.j.get(700).toPropertyValue({
      mode: "dark"
     }),
     size: "fit",
     className: (0, t.P)("h-screen w-screen overflow-auto pt-[env(safe-area-inset-top)]", !M && l && "bg-default", w && L && P && "max-sm:![background-image:none]"),
     style: M ? void 0 : {
      backgroundImage: "none"
     },
     children: Y
    })
   });
  return (0, i.jsx)(g.n, {
   reCaptchaKey: "6LdVV8AqAAAAAAk2HY5vpSQTT_rYCfGPDahCJDFx",
   children: q
  })
 }], 37087)
}]);