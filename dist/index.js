import "./index.css";
import ie from "react";
var te = { exports: {} }, F = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ne;
function _e() {
  if (ne) return F;
  ne = 1;
  var t = Symbol.for("react.transitional.element"), u = Symbol.for("react.fragment");
  function l(c, o, i) {
    var _ = null;
    if (i !== void 0 && (_ = "" + i), o.key !== void 0 && (_ = "" + o.key), "key" in o) {
      i = {};
      for (var b in o)
        b !== "key" && (i[b] = o[b]);
    } else i = o;
    return o = i.ref, {
      $$typeof: t,
      type: c,
      key: _,
      ref: o !== void 0 ? o : null,
      props: i
    };
  }
  return F.Fragment = u, F.jsx = l, F.jsxs = l, F;
}
var W = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var oe;
function pe() {
  return oe || (oe = 1, process.env.NODE_ENV !== "production" && function() {
    function t(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === K ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case R:
          return "Fragment";
        case U:
          return "Profiler";
        case M:
          return "StrictMode";
        case G:
          return "Suspense";
        case q:
          return "SuspenseList";
        case Z:
          return "Activity";
      }
      if (typeof e == "object")
        switch (typeof e.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), e.$$typeof) {
          case L:
            return "Portal";
          case J:
            return (e.displayName || "Context") + ".Provider";
          case H:
            return (e._context.displayName || "Context") + ".Consumer";
          case X:
            var r = e.render;
            return e = e.displayName, e || (e = r.displayName || r.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case B:
            return r = e.displayName || null, r !== null ? r : t(e.type) || "Memo";
          case N:
            r = e._payload, e = e._init;
            try {
              return t(e(r));
            } catch {
            }
        }
      return null;
    }
    function u(e) {
      return "" + e;
    }
    function l(e) {
      try {
        u(e);
        var r = !1;
      } catch {
        r = !0;
      }
      if (r) {
        r = console;
        var n = r.error, a = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return n.call(
          r,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          a
        ), u(e);
      }
    }
    function c(e) {
      if (e === R) return "<>";
      if (typeof e == "object" && e !== null && e.$$typeof === N)
        return "<...>";
      try {
        var r = t(e);
        return r ? "<" + r + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function o() {
      var e = j.A;
      return e === null ? null : e.getOwner();
    }
    function i() {
      return Error("react-stack-top-frame");
    }
    function _(e) {
      if (A.call(e, "key")) {
        var r = Object.getOwnPropertyDescriptor(e, "key").get;
        if (r && r.isReactWarning) return !1;
      }
      return e.key !== void 0;
    }
    function b(e, r) {
      function n() {
        P || (P = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          r
        ));
      }
      n.isReactWarning = !0, Object.defineProperty(e, "key", {
        get: n,
        configurable: !0
      });
    }
    function v() {
      var e = t(this.type);
      return C[e] || (C[e] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), e = this.props.ref, e !== void 0 ? e : null;
    }
    function w(e, r, n, a, p, f, S, T) {
      return n = f.ref, e = {
        $$typeof: E,
        type: e,
        key: r,
        props: f,
        _owner: p
      }, (n !== void 0 ? n : null) !== null ? Object.defineProperty(e, "ref", {
        enumerable: !1,
        get: v
      }) : Object.defineProperty(e, "ref", { enumerable: !1, value: null }), e._store = {}, Object.defineProperty(e._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(e, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(e, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: S
      }), Object.defineProperty(e, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: T
      }), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
    }
    function g(e, r, n, a, p, f, S, T) {
      var s = r.children;
      if (s !== void 0)
        if (a)
          if (Q(s)) {
            for (a = 0; a < s.length; a++)
              k(s[a]);
            Object.freeze && Object.freeze(s);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else k(s);
      if (A.call(r, "key")) {
        s = t(e);
        var m = Object.keys(r).filter(function(ee) {
          return ee !== "key";
        });
        a = 0 < m.length ? "{key: someKey, " + m.join(": ..., ") + ": ...}" : "{key: someKey}", Y[s + a] || (m = 0 < m.length ? "{" + m.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          a,
          s,
          m,
          s
        ), Y[s + a] = !0);
      }
      if (s = null, n !== void 0 && (l(n), s = "" + n), _(r) && (l(r.key), s = "" + r.key), "key" in r) {
        n = {};
        for (var O in r)
          O !== "key" && (n[O] = r[O]);
      } else n = r;
      return s && b(
        n,
        typeof e == "function" ? e.displayName || e.name || "Unknown" : e
      ), w(
        e,
        s,
        f,
        p,
        o(),
        n,
        S,
        T
      );
    }
    function k(e) {
      typeof e == "object" && e !== null && e.$$typeof === E && e._store && (e._store.validated = 1);
    }
    var y = ie, E = Symbol.for("react.transitional.element"), L = Symbol.for("react.portal"), R = Symbol.for("react.fragment"), M = Symbol.for("react.strict_mode"), U = Symbol.for("react.profiler"), H = Symbol.for("react.consumer"), J = Symbol.for("react.context"), X = Symbol.for("react.forward_ref"), G = Symbol.for("react.suspense"), q = Symbol.for("react.suspense_list"), B = Symbol.for("react.memo"), N = Symbol.for("react.lazy"), Z = Symbol.for("react.activity"), K = Symbol.for("react.client.reference"), j = y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, A = Object.prototype.hasOwnProperty, Q = Array.isArray, x = console.createTask ? console.createTask : function() {
      return null;
    };
    y = {
      react_stack_bottom_frame: function(e) {
        return e();
      }
    };
    var P, C = {}, z = y.react_stack_bottom_frame.bind(
      y,
      i
    )(), $ = x(c(i)), Y = {};
    W.Fragment = R, W.jsx = function(e, r, n, a, p) {
      var f = 1e4 > j.recentlyCreatedOwnerStacks++;
      return g(
        e,
        r,
        n,
        !1,
        a,
        p,
        f ? Error("react-stack-top-frame") : z,
        f ? x(c(e)) : $
      );
    }, W.jsxs = function(e, r, n, a, p) {
      var f = 1e4 > j.recentlyCreatedOwnerStacks++;
      return g(
        e,
        r,
        n,
        !0,
        a,
        p,
        f ? Error("react-stack-top-frame") : z,
        f ? x(c(e)) : $
      );
    };
  }()), W;
}
process.env.NODE_ENV === "production" ? te.exports = _e() : te.exports = pe();
var h = te.exports;
function ue(t) {
  var u, l, c = "";
  if (typeof t == "string" || typeof t == "number") c += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var o = t.length;
    for (u = 0; u < o; u++) t[u] && (l = ue(t[u])) && (c && (c += " "), c += l);
  } else for (l in t) t[l] && (c && (c += " "), c += l);
  return c;
}
function fe() {
  for (var t, u, l = 0, c = "", o = arguments.length; l < o; l++) (t = arguments[l]) && (u = ue(t)) && (c && (c += " "), c += u);
  return c;
}
const be = "_typography_zie2t_3", me = "_h1_zie2t_9", ye = "_h2_zie2t_16", de = "_h3_zie2t_23", ve = "_h4_zie2t_30", he = "_h5_zie2t_37", ge = "_h6_zie2t_44", ke = "_h7_zie2t_51", Ee = "_h8_zie2t_58", Re = "_h9_zie2t_65", je = "_h10_zie2t_72", xe = "_subtitle1_zie2t_80", Se = "_subtitle2_zie2t_87", Te = "_body1_zie2t_95", Oe = "_body2_zie2t_102", we = "_caption_zie2t_110", Ne = "_overline_zie2t_117", Ae = "_navLabel_zie2t_125", ae = {
  typography: be,
  h1: me,
  h2: ye,
  h3: de,
  h4: ve,
  h5: he,
  h6: ge,
  h7: ke,
  h8: Ee,
  h9: Re,
  h10: je,
  subtitle1: xe,
  subtitle2: Se,
  body1: Te,
  body2: Oe,
  caption: we,
  overline: Ne,
  navLabel: Ae
}, Ze = ({
  variant: t = "body1",
  as: u,
  className: l,
  children: c,
  onClick: o,
  ...i
}) => {
  const _ = t.startsWith("h") ? t : t.startsWith("subtitle") ? "h6" : t === "caption" || t === "overline" || t === "navLabel" ? "span" : "p", b = u || _;
  return /* @__PURE__ */ h.jsx(
    b,
    {
      className: fe(
        "stingray-component",
        ae.typography,
        ae[t],
        l
      ),
      onClick: o,
      ...i,
      children: c
    }
  );
};
var re = { exports: {} }, D = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var se;
function Pe() {
  if (se) return D;
  se = 1;
  var t = Symbol.for("react.transitional.element"), u = Symbol.for("react.fragment");
  function l(c, o, i) {
    var _ = null;
    if (i !== void 0 && (_ = "" + i), o.key !== void 0 && (_ = "" + o.key), "key" in o) {
      i = {};
      for (var b in o)
        b !== "key" && (i[b] = o[b]);
    } else i = o;
    return o = i.ref, {
      $$typeof: t,
      type: c,
      key: _,
      ref: o !== void 0 ? o : null,
      props: i
    };
  }
  return D.Fragment = u, D.jsx = l, D.jsxs = l, D;
}
var V = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var le;
function Ce() {
  return le || (le = 1, process.env.NODE_ENV !== "production" && function() {
    function t(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === K ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case R:
          return "Fragment";
        case U:
          return "Profiler";
        case M:
          return "StrictMode";
        case G:
          return "Suspense";
        case q:
          return "SuspenseList";
        case Z:
          return "Activity";
      }
      if (typeof e == "object")
        switch (typeof e.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), e.$$typeof) {
          case L:
            return "Portal";
          case J:
            return (e.displayName || "Context") + ".Provider";
          case H:
            return (e._context.displayName || "Context") + ".Consumer";
          case X:
            var r = e.render;
            return e = e.displayName, e || (e = r.displayName || r.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case B:
            return r = e.displayName || null, r !== null ? r : t(e.type) || "Memo";
          case N:
            r = e._payload, e = e._init;
            try {
              return t(e(r));
            } catch {
            }
        }
      return null;
    }
    function u(e) {
      return "" + e;
    }
    function l(e) {
      try {
        u(e);
        var r = !1;
      } catch {
        r = !0;
      }
      if (r) {
        r = console;
        var n = r.error, a = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return n.call(
          r,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          a
        ), u(e);
      }
    }
    function c(e) {
      if (e === R) return "<>";
      if (typeof e == "object" && e !== null && e.$$typeof === N)
        return "<...>";
      try {
        var r = t(e);
        return r ? "<" + r + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function o() {
      var e = j.A;
      return e === null ? null : e.getOwner();
    }
    function i() {
      return Error("react-stack-top-frame");
    }
    function _(e) {
      if (A.call(e, "key")) {
        var r = Object.getOwnPropertyDescriptor(e, "key").get;
        if (r && r.isReactWarning) return !1;
      }
      return e.key !== void 0;
    }
    function b(e, r) {
      function n() {
        P || (P = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          r
        ));
      }
      n.isReactWarning = !0, Object.defineProperty(e, "key", {
        get: n,
        configurable: !0
      });
    }
    function v() {
      var e = t(this.type);
      return C[e] || (C[e] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), e = this.props.ref, e !== void 0 ? e : null;
    }
    function w(e, r, n, a, p, f, S, T) {
      return n = f.ref, e = {
        $$typeof: E,
        type: e,
        key: r,
        props: f,
        _owner: p
      }, (n !== void 0 ? n : null) !== null ? Object.defineProperty(e, "ref", {
        enumerable: !1,
        get: v
      }) : Object.defineProperty(e, "ref", { enumerable: !1, value: null }), e._store = {}, Object.defineProperty(e._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(e, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(e, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: S
      }), Object.defineProperty(e, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: T
      }), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
    }
    function g(e, r, n, a, p, f, S, T) {
      var s = r.children;
      if (s !== void 0)
        if (a)
          if (Q(s)) {
            for (a = 0; a < s.length; a++)
              k(s[a]);
            Object.freeze && Object.freeze(s);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else k(s);
      if (A.call(r, "key")) {
        s = t(e);
        var m = Object.keys(r).filter(function(ee) {
          return ee !== "key";
        });
        a = 0 < m.length ? "{key: someKey, " + m.join(": ..., ") + ": ...}" : "{key: someKey}", Y[s + a] || (m = 0 < m.length ? "{" + m.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          a,
          s,
          m,
          s
        ), Y[s + a] = !0);
      }
      if (s = null, n !== void 0 && (l(n), s = "" + n), _(r) && (l(r.key), s = "" + r.key), "key" in r) {
        n = {};
        for (var O in r)
          O !== "key" && (n[O] = r[O]);
      } else n = r;
      return s && b(
        n,
        typeof e == "function" ? e.displayName || e.name || "Unknown" : e
      ), w(
        e,
        s,
        f,
        p,
        o(),
        n,
        S,
        T
      );
    }
    function k(e) {
      typeof e == "object" && e !== null && e.$$typeof === E && e._store && (e._store.validated = 1);
    }
    var y = ie, E = Symbol.for("react.transitional.element"), L = Symbol.for("react.portal"), R = Symbol.for("react.fragment"), M = Symbol.for("react.strict_mode"), U = Symbol.for("react.profiler"), H = Symbol.for("react.consumer"), J = Symbol.for("react.context"), X = Symbol.for("react.forward_ref"), G = Symbol.for("react.suspense"), q = Symbol.for("react.suspense_list"), B = Symbol.for("react.memo"), N = Symbol.for("react.lazy"), Z = Symbol.for("react.activity"), K = Symbol.for("react.client.reference"), j = y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, A = Object.prototype.hasOwnProperty, Q = Array.isArray, x = console.createTask ? console.createTask : function() {
      return null;
    };
    y = {
      "react-stack-bottom-frame": function(e) {
        return e();
      }
    };
    var P, C = {}, z = y["react-stack-bottom-frame"].bind(
      y,
      i
    )(), $ = x(c(i)), Y = {};
    V.Fragment = R, V.jsx = function(e, r, n, a, p) {
      var f = 1e4 > j.recentlyCreatedOwnerStacks++;
      return g(
        e,
        r,
        n,
        !1,
        a,
        p,
        f ? Error("react-stack-top-frame") : z,
        f ? x(c(e)) : $
      );
    }, V.jsxs = function(e, r, n, a, p) {
      var f = 1e4 > j.recentlyCreatedOwnerStacks++;
      return g(
        e,
        r,
        n,
        !0,
        a,
        p,
        f ? Error("react-stack-top-frame") : z,
        f ? x(c(e)) : $
      );
    };
  }()), V;
}
var ce;
function ze() {
  return ce || (ce = 1, process.env.NODE_ENV === "production" ? re.exports = Pe() : re.exports = Ce()), re.exports;
}
var I = ze();
const $e = ({ size: t, color: u = "currentColor", children: l, ...c }) => /* @__PURE__ */ I.jsx(
  "div",
  {
    style: {
      ...t ? { width: t, height: t } : {},
      color: u,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center"
    },
    ...c,
    children: l
  }
), Ye = ({ size: t, color: u = "currentColor", ...l }) => /* @__PURE__ */ I.jsx($e, { size: t, color: u, ...l, children: /* @__PURE__ */ I.jsx("svg", { viewBox: "0 0 31 32", fill: "none", xmlns: "http://www.w3.org/2000/svg", width: t || "1em", height: t || "1em", ...l, children: /* @__PURE__ */ I.jsx("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M13.0223 1.02798C14.3898 -0.342661 16.6102 -0.342656 17.9777 1.02798L29.9777 13.0556C30.6324 13.7118 31 14.6008 31 15.5276V27.6683C31 29.6013 29.433 31.1683 27.5 31.1683H17.8V22.2167H13.2V31.1683H3.5C1.567 31.1683 0 29.6013 0 27.6683V15.5276C0 14.6008 0.367644 13.7118 1.02228 13.0556L13.0223 1.02798ZM15.854 3.14685C15.6586 2.95105 15.3414 2.95105 15.146 3.14685L3.14604 15.1745C3.05252 15.2682 3 15.3952 3 15.5276V27.6683C3 27.9445 3.22386 28.1683 3.5 28.1683H10.2V19.2167H20.8V28.1683H27.5C27.7761 28.1683 28 27.9445 28 27.6683V15.5276C28 15.3952 27.9475 15.2682 27.854 15.1745L15.854 3.14685Z", fill: "currentColor" }) }) }), Fe = "_button_1ekxb_3", We = "_sm_1ekxb_26", De = "_md_1ekxb_36", Ve = "_lg_1ekxb_46", Ie = "_primary_1ekxb_57", Le = "_disabled_1ekxb_62", Me = "_secondary_1ekxb_76", Ue = "_ghost_1ekxb_97", He = "_icon_1ekxb_114", Je = "_label_1ekxb_121", Xe = "_iconOnly_1ekxb_127", Ge = "_fullWidth_1ekxb_166", d = {
  button: Fe,
  sm: We,
  md: De,
  lg: Ve,
  primary: Ie,
  disabled: Le,
  secondary: Me,
  ghost: Ue,
  icon: He,
  label: Je,
  iconOnly: Xe,
  fullWidth: Ge
}, Ke = ({
  variant: t = "primary",
  size: u = "md",
  disabled: l = !1,
  fullWidth: c = !1,
  startIcon: o,
  endIcon: i,
  iconOnly: _ = !1,
  className: b,
  children: v,
  onClick: w,
  type: g = "button",
  ...k
}) => {
  const y = _ ? o || v || /* @__PURE__ */ h.jsx(Ye, {}) : null, E = _ || !v && (o || i);
  return /* @__PURE__ */ h.jsx(
    "button",
    {
      type: g,
      disabled: l,
      onClick: w,
      className: fe(
        "stingray-component",
        d.button,
        d[t],
        d[u],
        {
          [d.fullWidth]: c,
          [d.disabled]: l,
          [d.iconOnly]: E
        },
        b
      ),
      ...k,
      children: _ ? y : /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
        o && /* @__PURE__ */ h.jsx("span", { className: d.icon, children: o }),
        v && /* @__PURE__ */ h.jsx("span", { className: d.label, children: v }),
        i && /* @__PURE__ */ h.jsx("span", { className: d.icon, children: i })
      ] })
    }
  );
};
export {
  Ke as Button,
  Ze as Typography
};
//# sourceMappingURL=index.js.map
