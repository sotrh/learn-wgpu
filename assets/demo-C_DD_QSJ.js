import { _ as j } from "./vite-plugin-wasm-helper-D7K_KhUE.js";
let Oo;
let __tla = (async () => {
  const z = "/learn-wgpu/assets/demo_bg-Dxymn2tI.wasm";
  Oo = function() {
    f.run_web();
  };
  function N(e) {
    return e.Window;
  }
  function Q(e) {
    return e.Window;
  }
  function X(e) {
    return e.WorkerGlobalScope;
  }
  function Y(e) {
    const _ = e, n = typeof _ == "boolean" ? _ : void 0;
    return d(n) ? 16777215 : n ? 1 : 0;
  }
  function H(e, _) {
    const n = K(_), t = S(n, f.__wbindgen_export, f.__wbindgen_export2), r = x;
    g().setInt32((e >>> 0) + 4, r, true), g().setInt32((e >>> 0) + 0, t, true);
  }
  function J(e) {
    return typeof e == "function";
  }
  function Z(e) {
    return e === null;
  }
  function ee(e) {
    return typeof e == "string";
  }
  function _e(e) {
    return e === void 0;
  }
  function ne(e, _) {
    const n = _, t = typeof n == "number" ? n : void 0;
    g().setFloat64((e >>> 0) + 8, d(t) ? 0 : t, true), g().setInt32((e >>> 0) + 0, !d(t), true);
  }
  function te(e, _) {
    const n = _, t = typeof n == "string" ? n : void 0;
    var r = d(t) ? 0 : S(t, f.__wbindgen_export, f.__wbindgen_export2), b = x;
    g().setInt32((e >>> 0) + 4, b, true), g().setInt32((e >>> 0) + 0, r, true);
  }
  function re(e, _) {
    throw new Error(w(e, _));
  }
  function be(e) {
    e._wbg_cb_unref();
  }
  function ce(e) {
    e.abort();
  }
  function ae(e) {
    const _ = e.activeElement;
    return d(_) ? 0 : s(_);
  }
  function fe(e, _) {
    e.activeTexture(_ >>> 0);
  }
  function oe(e, _) {
    e.activeTexture(_ >>> 0);
  }
  function ue() {
    return o(function(e, _, n, t) {
      e.addEventListener(w(_, n), t);
    }, arguments);
  }
  function ie() {
    return o(function(e, _) {
      e.addListener(_);
    }, arguments);
  }
  function de(e) {
    return e.altKey;
  }
  function ge(e) {
    return e.altKey;
  }
  function se(e, _, n) {
    return e.animate(_, n);
  }
  function we() {
    return o(function(e, _) {
      return e.appendChild(_);
    }, arguments);
  }
  function me(e, _, n) {
    e.attachShader(_, n);
  }
  function le(e, _, n) {
    e.attachShader(_, n);
  }
  function pe(e, _, n) {
    e.beginQuery(_ >>> 0, n);
  }
  function xe() {
    return o(function(e, _) {
      return e.beginRenderPass(_);
    }, arguments);
  }
  function ye(e, _, n, t, r) {
    e.bindAttribLocation(_, n >>> 0, w(t, r));
  }
  function Se(e, _, n, t, r) {
    e.bindAttribLocation(_, n >>> 0, w(t, r));
  }
  function ve(e, _, n, t, r, b) {
    e.bindBufferRange(_ >>> 0, n >>> 0, t, r, b);
  }
  function he(e, _, n) {
    e.bindBuffer(_ >>> 0, n);
  }
  function Ie(e, _, n) {
    e.bindBuffer(_ >>> 0, n);
  }
  function De(e, _, n) {
    e.bindFramebuffer(_ >>> 0, n);
  }
  function Ae(e, _, n) {
    e.bindFramebuffer(_ >>> 0, n);
  }
  function Pe(e, _, n) {
    e.bindRenderbuffer(_ >>> 0, n);
  }
  function Me(e, _, n) {
    e.bindRenderbuffer(_ >>> 0, n);
  }
  function Fe(e, _, n) {
    e.bindSampler(_ >>> 0, n);
  }
  function Te(e, _, n) {
    e.bindTexture(_ >>> 0, n);
  }
  function ke(e, _, n) {
    e.bindTexture(_ >>> 0, n);
  }
  function Ee(e, _) {
    e.bindVertexArrayOES(_);
  }
  function Le(e, _) {
    e.bindVertexArray(_);
  }
  function Ce(e, _, n, t, r) {
    e.blendColor(_, n, t, r);
  }
  function Oe(e, _, n, t, r) {
    e.blendColor(_, n, t, r);
  }
  function Be(e, _, n) {
    e.blendEquationSeparate(_ >>> 0, n >>> 0);
  }
  function Re(e, _, n) {
    e.blendEquationSeparate(_ >>> 0, n >>> 0);
  }
  function qe(e, _) {
    e.blendEquation(_ >>> 0);
  }
  function Ve(e, _) {
    e.blendEquation(_ >>> 0);
  }
  function We(e, _, n, t, r) {
    e.blendFuncSeparate(_ >>> 0, n >>> 0, t >>> 0, r >>> 0);
  }
  function Ue(e, _, n, t, r) {
    e.blendFuncSeparate(_ >>> 0, n >>> 0, t >>> 0, r >>> 0);
  }
  function Ge(e, _, n) {
    e.blendFunc(_ >>> 0, n >>> 0);
  }
  function Ke(e, _, n) {
    e.blendFunc(_ >>> 0, n >>> 0);
  }
  function $e(e, _, n, t, r, b, c, a, u, i, l) {
    e.blitFramebuffer(_, n, t, r, b, c, a, u, i >>> 0, l >>> 0);
  }
  function je(e) {
    return e.blockSize;
  }
  function ze(e) {
    const _ = e.body;
    return d(_) ? 0 : s(_);
  }
  function Ne(e, _) {
    const n = _.brand, t = S(n, f.__wbindgen_export, f.__wbindgen_export2), r = x;
    g().setInt32((e >>> 0) + 4, r, true), g().setInt32((e >>> 0) + 0, t, true);
  }
  function Qe(e) {
    return e.brands;
  }
  function Xe(e, _, n, t) {
    e.bufferData(_ >>> 0, n, t >>> 0);
  }
  function Ye(e, _, n, t) {
    e.bufferData(_ >>> 0, n, t >>> 0);
  }
  function He(e, _, n, t) {
    e.bufferData(_ >>> 0, n, t >>> 0);
  }
  function Je(e, _, n, t) {
    e.bufferData(_ >>> 0, n, t >>> 0);
  }
  function Ze(e, _, n, t) {
    e.bufferSubData(_ >>> 0, n, t);
  }
  function e_(e, _, n, t) {
    e.bufferSubData(_ >>> 0, n, t);
  }
  function __(e) {
    return e.button;
  }
  function n_(e) {
    return e.buttons;
  }
  function t_() {
    return o(function(e, _) {
      e.cancelAnimationFrame(_);
    }, arguments);
  }
  function r_(e, _) {
    e.cancelIdleCallback(_ >>> 0);
  }
  function b_(e) {
    e.cancel();
  }
  function c_(e, _) {
    return e.catch(_);
  }
  function a_(e, _, n, t, r) {
    e.clearBufferfv(_ >>> 0, n, p(t, r));
  }
  function f_(e, _, n, t, r) {
    e.clearBufferiv(_ >>> 0, n, h(t, r));
  }
  function o_(e, _, n, t, r) {
    e.clearBufferuiv(_ >>> 0, n, P(t, r));
  }
  function u_(e, _) {
    e.clearDepth(_);
  }
  function i_(e, _) {
    e.clearDepth(_);
  }
  function d_(e, _) {
    e.clearStencil(_);
  }
  function g_(e, _) {
    e.clearStencil(_);
  }
  function s_(e, _) {
    e.clearTimeout(_);
  }
  function w_(e, _) {
    e.clear(_ >>> 0);
  }
  function m_(e, _) {
    e.clear(_ >>> 0);
  }
  function l_(e, _, n, t) {
    return e.clientWaitSync(_, n >>> 0, t >>> 0);
  }
  function p_(e) {
    e.close();
  }
  function x_(e, _) {
    const n = _.code, t = S(n, f.__wbindgen_export, f.__wbindgen_export2), r = x;
    g().setInt32((e >>> 0) + 4, r, true), g().setInt32((e >>> 0) + 0, t, true);
  }
  function y_(e, _, n, t, r) {
    e.colorMask(_ !== 0, n !== 0, t !== 0, r !== 0);
  }
  function S_(e, _, n, t, r) {
    e.colorMask(_ !== 0, n !== 0, t !== 0, r !== 0);
  }
  function v_(e, _) {
    e.compileShader(_);
  }
  function h_(e, _) {
    e.compileShader(_);
  }
  function I_(e, _, n, t, r, b, c, a, u) {
    e.compressedTexSubImage2D(_ >>> 0, n, t, r, b, c, a >>> 0, u);
  }
  function D_(e, _, n, t, r, b, c, a, u, i) {
    e.compressedTexSubImage2D(_ >>> 0, n, t, r, b, c, a >>> 0, u, i);
  }
  function A_(e, _, n, t, r, b, c, a, u) {
    e.compressedTexSubImage2D(_ >>> 0, n, t, r, b, c, a >>> 0, u);
  }
  function P_(e, _, n, t, r, b, c, a, u, i, l, y) {
    e.compressedTexSubImage3D(_ >>> 0, n, t, r, b, c, a, u, i >>> 0, l, y);
  }
  function M_(e, _, n, t, r, b, c, a, u, i, l) {
    e.compressedTexSubImage3D(_ >>> 0, n, t, r, b, c, a, u, i >>> 0, l);
  }
  function F_() {
    return o(function(e, _) {
      e.configure(_);
    }, arguments);
  }
  function T_(e, _) {
    return e.contains(_);
  }
  function k_(e) {
    return e.contentRect;
  }
  function E_(e, _, n, t, r, b) {
    e.copyBufferSubData(_ >>> 0, n >>> 0, t, r, b);
  }
  function L_(e, _, n, t, r, b, c, a, u) {
    e.copyTexSubImage2D(_ >>> 0, n, t, r, b, c, a, u);
  }
  function C_(e, _, n, t, r, b, c, a, u) {
    e.copyTexSubImage2D(_ >>> 0, n, t, r, b, c, a, u);
  }
  function O_(e, _, n, t, r, b, c, a, u, i) {
    e.copyTexSubImage3D(_ >>> 0, n, t, r, b, c, a, u, i);
  }
  function B_(e) {
    const _ = e.createBuffer();
    return d(_) ? 0 : s(_);
  }
  function R_(e) {
    const _ = e.createBuffer();
    return d(_) ? 0 : s(_);
  }
  function q_(e, _) {
    return e.createCommandEncoder(_);
  }
  function V_() {
    return o(function(e, _, n) {
      return e.createElement(w(_, n));
    }, arguments);
  }
  function W_(e) {
    const _ = e.createFramebuffer();
    return d(_) ? 0 : s(_);
  }
  function U_(e) {
    const _ = e.createFramebuffer();
    return d(_) ? 0 : s(_);
  }
  function G_() {
    return o(function(e, _) {
      const n = URL.createObjectURL(_), t = S(n, f.__wbindgen_export, f.__wbindgen_export2), r = x;
      g().setInt32((e >>> 0) + 4, r, true), g().setInt32((e >>> 0) + 0, t, true);
    }, arguments);
  }
  function K_(e) {
    const _ = e.createProgram();
    return d(_) ? 0 : s(_);
  }
  function $_(e) {
    const _ = e.createProgram();
    return d(_) ? 0 : s(_);
  }
  function j_(e) {
    const _ = e.createQuery();
    return d(_) ? 0 : s(_);
  }
  function z_(e) {
    const _ = e.createRenderbuffer();
    return d(_) ? 0 : s(_);
  }
  function N_(e) {
    const _ = e.createRenderbuffer();
    return d(_) ? 0 : s(_);
  }
  function Q_(e) {
    const _ = e.createSampler();
    return d(_) ? 0 : s(_);
  }
  function X_(e, _) {
    const n = e.createShader(_ >>> 0);
    return d(n) ? 0 : s(n);
  }
  function Y_(e, _) {
    const n = e.createShader(_ >>> 0);
    return d(n) ? 0 : s(n);
  }
  function H_(e) {
    const _ = e.createTexture();
    return d(_) ? 0 : s(_);
  }
  function J_(e) {
    const _ = e.createTexture();
    return d(_) ? 0 : s(_);
  }
  function Z_(e) {
    const _ = e.createVertexArrayOES();
    return d(_) ? 0 : s(_);
  }
  function en(e) {
    const _ = e.createVertexArray();
    return d(_) ? 0 : s(_);
  }
  function _n() {
    return o(function(e, _) {
      return e.createView(_);
    }, arguments);
  }
  function nn(e) {
    return e.ctrlKey;
  }
  function tn(e) {
    return e.ctrlKey;
  }
  function rn(e, _) {
    e.cullFace(_ >>> 0);
  }
  function bn(e, _) {
    e.cullFace(_ >>> 0);
  }
  function cn(e) {
    console.debug(e);
  }
  function an(e, _) {
    e.deleteBuffer(_);
  }
  function fn(e, _) {
    e.deleteBuffer(_);
  }
  function on(e, _) {
    e.deleteFramebuffer(_);
  }
  function un(e, _) {
    e.deleteFramebuffer(_);
  }
  function dn(e, _) {
    e.deleteProgram(_);
  }
  function gn(e, _) {
    e.deleteProgram(_);
  }
  function sn(e, _) {
    e.deleteQuery(_);
  }
  function wn(e, _) {
    e.deleteRenderbuffer(_);
  }
  function mn(e, _) {
    e.deleteRenderbuffer(_);
  }
  function ln(e, _) {
    e.deleteSampler(_);
  }
  function pn(e, _) {
    e.deleteShader(_);
  }
  function xn(e, _) {
    e.deleteShader(_);
  }
  function yn(e, _) {
    e.deleteSync(_);
  }
  function Sn(e, _) {
    e.deleteTexture(_);
  }
  function vn(e, _) {
    e.deleteTexture(_);
  }
  function hn(e, _) {
    e.deleteVertexArrayOES(_);
  }
  function In(e, _) {
    e.deleteVertexArray(_);
  }
  function Dn(e) {
    return e.deltaMode;
  }
  function An(e) {
    return e.deltaX;
  }
  function Pn(e) {
    return e.deltaY;
  }
  function Mn(e, _) {
    e.depthFunc(_ >>> 0);
  }
  function Fn(e, _) {
    e.depthFunc(_ >>> 0);
  }
  function Tn(e, _) {
    e.depthMask(_ !== 0);
  }
  function kn(e, _) {
    e.depthMask(_ !== 0);
  }
  function En(e, _, n) {
    e.depthRange(_, n);
  }
  function Ln(e, _, n) {
    e.depthRange(_, n);
  }
  function Cn(e) {
    return e.devicePixelContentBoxSize;
  }
  function On(e) {
    return e.devicePixelRatio;
  }
  function Bn(e, _) {
    e.disableVertexAttribArray(_ >>> 0);
  }
  function Rn(e, _) {
    e.disableVertexAttribArray(_ >>> 0);
  }
  function qn(e, _) {
    e.disable(_ >>> 0);
  }
  function Vn(e, _) {
    e.disable(_ >>> 0);
  }
  function Wn(e) {
    e.disconnect();
  }
  function Un(e) {
    e.disconnect();
  }
  function Gn(e) {
    const _ = e.document;
    return d(_) ? 0 : s(_);
  }
  function Kn(e, _, n, t, r) {
    e.drawArraysInstancedANGLE(_ >>> 0, n, t, r);
  }
  function $n(e, _, n, t, r) {
    e.drawArraysInstanced(_ >>> 0, n, t, r);
  }
  function jn(e, _, n, t) {
    e.drawArrays(_ >>> 0, n, t);
  }
  function zn(e, _, n, t) {
    e.drawArrays(_ >>> 0, n, t);
  }
  function Nn(e, _) {
    e.drawBuffersWEBGL(_);
  }
  function Qn(e, _) {
    e.drawBuffers(_);
  }
  function Xn(e, _, n, t, r, b) {
    e.drawElementsInstancedANGLE(_ >>> 0, n, t >>> 0, r, b);
  }
  function Yn(e, _, n, t, r, b) {
    e.drawElementsInstanced(_ >>> 0, n, t >>> 0, r, b);
  }
  function Hn(e, _) {
    e.enableVertexAttribArray(_ >>> 0);
  }
  function Jn(e, _) {
    e.enableVertexAttribArray(_ >>> 0);
  }
  function Zn(e, _) {
    e.enable(_ >>> 0);
  }
  function et(e, _) {
    e.enable(_ >>> 0);
  }
  function _t(e, _) {
    e.endQuery(_ >>> 0);
  }
  function nt(e) {
    e.end();
  }
  function tt(e, _) {
    let n, t;
    try {
      n = e, t = _, console.error(w(e, _));
    } finally {
      f.__wbindgen_export3(n, t, 1);
    }
  }
  function rt(e, _) {
    console.error(e, _);
  }
  function bt(e) {
    console.error(e);
  }
  function ct(e, _, n) {
    const t = e.fenceSync(_ >>> 0, n >>> 0);
    return d(t) ? 0 : s(t);
  }
  function at(e, _) {
    return e.finish(_);
  }
  function ft(e) {
    e.finish();
  }
  function ot(e) {
    return e.finish();
  }
  function ut(e) {
    e.finish();
  }
  function it(e) {
    e.flush();
  }
  function dt(e) {
    e.flush();
  }
  function gt() {
    return o(function(e) {
      e.focus();
    }, arguments);
  }
  function st(e, _, n, t, r) {
    e.framebufferRenderbuffer(_ >>> 0, n >>> 0, t >>> 0, r);
  }
  function wt(e, _, n, t, r) {
    e.framebufferRenderbuffer(_ >>> 0, n >>> 0, t >>> 0, r);
  }
  function mt(e, _, n, t, r, b) {
    e.framebufferTexture2D(_ >>> 0, n >>> 0, t >>> 0, r, b);
  }
  function lt(e, _, n, t, r, b) {
    e.framebufferTexture2D(_ >>> 0, n >>> 0, t >>> 0, r, b);
  }
  function pt(e, _, n, t, r, b) {
    e.framebufferTextureLayer(_ >>> 0, n >>> 0, t, r, b);
  }
  function xt(e, _, n, t, r, b, c) {
    e.framebufferTextureMultiviewOVR(_ >>> 0, n >>> 0, t, r, b, c);
  }
  function yt(e, _) {
    e.frontFace(_ >>> 0);
  }
  function St(e, _) {
    e.frontFace(_ >>> 0);
  }
  function vt(e) {
    const _ = e.fullscreenElement;
    return d(_) ? 0 : s(_);
  }
  function ht(e, _, n, t) {
    e.getBufferSubData(_ >>> 0, n, t);
  }
  function It(e) {
    return e.getCoalescedEvents();
  }
  function Dt(e) {
    return e.getCoalescedEvents;
  }
  function At() {
    return o(function(e, _) {
      const n = e.getComputedStyle(_);
      return d(n) ? 0 : s(n);
    }, arguments);
  }
  function Pt() {
    return o(function(e, _, n) {
      const t = e.getContext(w(_, n));
      return d(t) ? 0 : s(t);
    }, arguments);
  }
  function Mt() {
    return o(function(e, _, n, t) {
      const r = e.getContext(w(_, n), t);
      return d(r) ? 0 : s(r);
    }, arguments);
  }
  function Ft() {
    return o(function(e, _, n) {
      const t = e.getContext(w(_, n));
      return d(t) ? 0 : s(t);
    }, arguments);
  }
  function Tt() {
    return o(function(e, _, n, t) {
      const r = e.getContext(w(_, n), t);
      return d(r) ? 0 : s(r);
    }, arguments);
  }
  function kt() {
    return o(function(e) {
      return e.getCurrentTexture();
    }, arguments);
  }
  function Et(e, _, n) {
    const t = e.getElementById(w(_, n));
    return d(t) ? 0 : s(t);
  }
  function Lt() {
    return o(function(e, _, n) {
      const t = e.getExtension(w(_, n));
      return d(t) ? 0 : s(t);
    }, arguments);
  }
  function Ct() {
    return o(function(e, _, n) {
      return e.getIndexedParameter(_ >>> 0, n >>> 0);
    }, arguments);
  }
  function Ot(e, _) {
    return Object.getOwnPropertyDescriptor(e, _);
  }
  function Bt() {
    return o(function(e, _) {
      return e.getParameter(_ >>> 0);
    }, arguments);
  }
  function Rt() {
    return o(function(e, _) {
      return e.getParameter(_ >>> 0);
    }, arguments);
  }
  function qt(e) {
    const _ = e.getPreferredCanvasFormat();
    return (U.indexOf(_) + 1 || 102) - 1;
  }
  function Vt(e, _, n) {
    const t = _.getProgramInfoLog(n);
    var r = d(t) ? 0 : S(t, f.__wbindgen_export, f.__wbindgen_export2), b = x;
    g().setInt32((e >>> 0) + 4, b, true), g().setInt32((e >>> 0) + 0, r, true);
  }
  function Wt(e, _, n) {
    const t = _.getProgramInfoLog(n);
    var r = d(t) ? 0 : S(t, f.__wbindgen_export, f.__wbindgen_export2), b = x;
    g().setInt32((e >>> 0) + 4, b, true), g().setInt32((e >>> 0) + 0, r, true);
  }
  function Ut(e, _, n) {
    return e.getProgramParameter(_, n >>> 0);
  }
  function Gt(e, _, n) {
    return e.getProgramParameter(_, n >>> 0);
  }
  function Kt() {
    return o(function(e, _, n, t) {
      const r = _.getPropertyValue(w(n, t)), b = S(r, f.__wbindgen_export, f.__wbindgen_export2), c = x;
      g().setInt32((e >>> 0) + 4, c, true), g().setInt32((e >>> 0) + 0, b, true);
    }, arguments);
  }
  function $t(e, _, n) {
    return e.getQueryParameter(_, n >>> 0);
  }
  function jt(e, _, n) {
    const t = _.getShaderInfoLog(n);
    var r = d(t) ? 0 : S(t, f.__wbindgen_export, f.__wbindgen_export2), b = x;
    g().setInt32((e >>> 0) + 4, b, true), g().setInt32((e >>> 0) + 0, r, true);
  }
  function zt(e, _, n) {
    const t = _.getShaderInfoLog(n);
    var r = d(t) ? 0 : S(t, f.__wbindgen_export, f.__wbindgen_export2), b = x;
    g().setInt32((e >>> 0) + 4, b, true), g().setInt32((e >>> 0) + 0, r, true);
  }
  function Nt(e, _, n) {
    return e.getShaderParameter(_, n >>> 0);
  }
  function Qt(e, _, n) {
    return e.getShaderParameter(_, n >>> 0);
  }
  function Xt(e) {
    const _ = e.getSupportedExtensions();
    return d(_) ? 0 : s(_);
  }
  function Yt(e) {
    const _ = e.getSupportedProfiles();
    return d(_) ? 0 : s(_);
  }
  function Ht(e, _, n) {
    return e.getSyncParameter(_, n >>> 0);
  }
  function Jt(e, _, n, t) {
    return e.getUniformBlockIndex(_, w(n, t));
  }
  function Zt(e, _, n, t) {
    const r = e.getUniformLocation(_, w(n, t));
    return d(r) ? 0 : s(r);
  }
  function er(e, _, n, t) {
    const r = e.getUniformLocation(_, w(n, t));
    return d(r) ? 0 : s(r);
  }
  function _r(e, _) {
    const n = e[_ >>> 0];
    return d(n) ? 0 : s(n);
  }
  function nr(e, _) {
    return e[_ >>> 0];
  }
  function tr(e, _) {
    return e[_ >>> 0];
  }
  function rr(e) {
    return e.gpu;
  }
  function br(e) {
    return e.height;
  }
  function cr(e, _, n) {
    return e.includes(_, n);
  }
  function ar(e) {
    console.info(e);
  }
  function fr(e) {
    return e.inlineSize;
  }
  function or(e) {
    let _;
    try {
      _ = e instanceof HTMLCanvasElement;
    } catch {
      _ = false;
    }
    return _;
  }
  function ur(e) {
    let _;
    try {
      _ = e instanceof WebGL2RenderingContext;
    } catch {
      _ = false;
    }
    return _;
  }
  function ir(e) {
    let _;
    try {
      _ = e instanceof Window;
    } catch {
      _ = false;
    }
    return _;
  }
  function dr() {
    return o(function(e, _, n) {
      e.invalidateFramebuffer(_ >>> 0, n);
    }, arguments);
  }
  function gr(e) {
    return e.isIntersecting;
  }
  function sr(e, _) {
    return Object.is(e, _);
  }
  function wr(e, _) {
    const n = _.key, t = S(n, f.__wbindgen_export, f.__wbindgen_export2), r = x;
    g().setInt32((e >>> 0) + 4, r, true), g().setInt32((e >>> 0) + 0, t, true);
  }
  function mr(e, _) {
    const n = _.label, t = S(n, f.__wbindgen_export, f.__wbindgen_export2), r = x;
    g().setInt32((e >>> 0) + 4, r, true), g().setInt32((e >>> 0) + 0, t, true);
  }
  function lr(e) {
    return e.length;
  }
  function pr(e, _) {
    e.linkProgram(_);
  }
  function xr(e, _) {
    e.linkProgram(_);
  }
  function yr(e) {
    return e.location;
  }
  function Sr(e) {
    console.log(e);
  }
  function vr(e, _, n, t) {
    return e.mapAsync(_ >>> 0, n, t);
  }
  function hr() {
    return o(function(e, _, n) {
      const t = e.matchMedia(w(_, n));
      return d(t) ? 0 : s(t);
    }, arguments);
  }
  function Ir(e) {
    return e.matches;
  }
  function Dr(e, _) {
    const n = _.media, t = S(n, f.__wbindgen_export, f.__wbindgen_export2), r = x;
    g().setInt32((e >>> 0) + 4, r, true), g().setInt32((e >>> 0) + 0, t, true);
  }
  function Ar(e) {
    return e.metaKey;
  }
  function Pr(e) {
    return e.metaKey;
  }
  function Mr(e) {
    return e.movementX;
  }
  function Fr(e) {
    return e.movementY;
  }
  function Tr(e) {
    return e.navigator;
  }
  function kr(e) {
    return e.navigator;
  }
  function Er() {
    return o(function(e, _) {
      return new OffscreenCanvas(e >>> 0, _ >>> 0);
    }, arguments);
  }
  function Lr() {
    return new Array();
  }
  function Cr() {
    return o(function() {
      return new MessageChannel();
    }, arguments);
  }
  function Or() {
    return o(function() {
      return new AbortController();
    }, arguments);
  }
  function Br() {
    return o(function(e) {
      return new IntersectionObserver(e);
    }, arguments);
  }
  function Rr() {
    return new Error();
  }
  function qr() {
    return o(function(e) {
      return new ResizeObserver(e);
    }, arguments);
  }
  function Vr() {
    return new Object();
  }
  function Wr() {
    return o(function(e, _) {
      return new Worker(w(e, _));
    }, arguments);
  }
  function Ur() {
    return new Object();
  }
  function Gr() {
    return o(function(e, _) {
      return new Blob(e, _);
    }, arguments);
  }
  function Kr(e) {
    return e.now();
  }
  function $r(e, _) {
    e.observe(_);
  }
  function jr(e, _) {
    e.observe(_);
  }
  function zr(e, _, n) {
    e.observe(_, n);
  }
  function Nr(e) {
    return Array.of(e);
  }
  function Qr(e, _) {
    return Array.of(e, _);
  }
  function Xr(e) {
    return e.offsetX;
  }
  function Yr(e) {
    return e.offsetY;
  }
  function Hr(e) {
    return e.onSubmittedWorkDone();
  }
  function Jr(e) {
    return e.performance;
  }
  function Zr(e) {
    return e.persisted;
  }
  function eb(e, _, n) {
    e.pixelStorei(_ >>> 0, n);
  }
  function _b(e, _, n) {
    e.pixelStorei(_ >>> 0, n);
  }
  function nb(e) {
    e.play();
  }
  function tb(e) {
    return e.pointerId;
  }
  function rb(e, _) {
    const n = _.pointerType, t = S(n, f.__wbindgen_export, f.__wbindgen_export2), r = x;
    g().setInt32((e >>> 0) + 4, r, true), g().setInt32((e >>> 0) + 0, t, true);
  }
  function bb(e, _, n) {
    e.polygonOffset(_, n);
  }
  function cb(e, _, n) {
    e.polygonOffset(_, n);
  }
  function ab(e) {
    return e.port1;
  }
  function fb(e) {
    return e.port2;
  }
  function ob() {
    return o(function(e, _) {
      e.postMessage(_);
    }, arguments);
  }
  function ub() {
    return o(function(e, _, n) {
      e.postMessage(_, n);
    }, arguments);
  }
  function ib(e, _, n) {
    return e.postTask(_, n);
  }
  function db(e) {
    return e.pressure;
  }
  function gb(e) {
    e.preventDefault();
  }
  function sb() {
    return ResizeObserverEntry.prototype;
  }
  function wb(e, _) {
    return e.push(_);
  }
  function mb(e, _, n) {
    e.queryCounterEXT(_, n >>> 0);
  }
  function lb() {
    return o(function(e, _, n) {
      return e.querySelectorAll(w(_, n));
    }, arguments);
  }
  function pb() {
    return o(function(e, _, n) {
      const t = e.querySelector(w(_, n));
      return d(t) ? 0 : s(t);
    }, arguments);
  }
  function xb(e) {
    return e.queueMicrotask;
  }
  function yb(e) {
    queueMicrotask(e);
  }
  function Sb(e, _) {
    e.queueMicrotask(_);
  }
  function vb(e) {
    return e.queue;
  }
  function hb(e, _) {
    e.readBuffer(_ >>> 0);
  }
  function Ib() {
    return o(function(e, _, n, t, r, b, c, a) {
      e.readPixels(_, n, t, r, b >>> 0, c >>> 0, a);
    }, arguments);
  }
  function Db() {
    return o(function(e, _, n, t, r, b, c, a) {
      e.readPixels(_, n, t, r, b >>> 0, c >>> 0, a);
    }, arguments);
  }
  function Ab() {
    return o(function(e, _, n, t, r, b, c, a) {
      e.readPixels(_, n, t, r, b >>> 0, c >>> 0, a);
    }, arguments);
  }
  function Pb() {
    return o(function(e, _, n, t) {
      e.removeEventListener(w(_, n), t);
    }, arguments);
  }
  function Mb() {
    return o(function(e, _) {
      e.removeListener(_);
    }, arguments);
  }
  function Fb() {
    return o(function(e, _, n, t) {
      const r = _.removeProperty(w(n, t)), b = S(r, f.__wbindgen_export, f.__wbindgen_export2), c = x;
      g().setInt32((e >>> 0) + 4, c, true), g().setInt32((e >>> 0) + 0, b, true);
    }, arguments);
  }
  function Tb(e, _, n, t, r, b) {
    e.renderbufferStorageMultisample(_ >>> 0, n, t >>> 0, r, b);
  }
  function kb(e, _, n, t, r) {
    e.renderbufferStorage(_ >>> 0, n >>> 0, t, r);
  }
  function Eb(e, _, n, t, r) {
    e.renderbufferStorage(_ >>> 0, n >>> 0, t, r);
  }
  function Lb(e) {
    return e.repeat;
  }
  function Cb(e, _) {
    return e.requestAdapter(_);
  }
  function Ob() {
    return o(function(e, _) {
      return e.requestAnimationFrame(_);
    }, arguments);
  }
  function Bb(e, _) {
    return e.requestDevice(_);
  }
  function Rb(e) {
    return e.requestFullscreen();
  }
  function qb(e) {
    return e.requestFullscreen;
  }
  function Vb(e) {
    return e.requestIdleCallback;
  }
  function Wb() {
    return o(function(e, _) {
      return e.requestIdleCallback(_);
    }, arguments);
  }
  function Ub(e) {
    return Promise.resolve(e);
  }
  function Gb() {
    return o(function(e, _) {
      URL.revokeObjectURL(w(e, _));
    }, arguments);
  }
  function Kb(e, _, n, t) {
    e.samplerParameterf(_, n >>> 0, t);
  }
  function $b(e, _, n, t) {
    e.samplerParameteri(_, n >>> 0, t);
  }
  function jb(e) {
    return e.scheduler;
  }
  function zb(e) {
    return e.scheduler;
  }
  function Nb(e, _, n, t, r) {
    e.scissor(_, n, t, r);
  }
  function Qb(e, _, n, t, r) {
    e.scissor(_, n, t, r);
  }
  function Xb() {
    return o(function(e, _, n, t, r) {
      e.setAttribute(w(_, n), w(t, r));
    }, arguments);
  }
  function Yb() {
    return o(function(e, _) {
      e.setPointerCapture(_);
    }, arguments);
  }
  function Hb() {
    return o(function(e, _, n, t, r) {
      e.setProperty(w(_, n), w(t, r));
    }, arguments);
  }
  function Jb() {
    return o(function(e, _) {
      return e.setTimeout(_);
    }, arguments);
  }
  function Zb() {
    return o(function(e, _, n) {
      return e.setTimeout(_, n);
    }, arguments);
  }
  function ec() {
    return o(function(e, _, n) {
      return Reflect.set(e, _, n);
    }, arguments);
  }
  function _c(e, _) {
    e.a = _;
  }
  function nc(e, _) {
    e.alphaMode = q0[_];
  }
  function tc(e, _) {
    e.arrayLayerCount = _ >>> 0;
  }
  function rc(e, _) {
    e.aspect = U0[_];
  }
  function bc(e, _) {
    e.b = _;
  }
  function cc(e, _) {
    e.baseArrayLayer = _ >>> 0;
  }
  function ac(e, _) {
    e.baseMipLevel = _ >>> 0;
  }
  function fc(e, _) {
    e.beginningOfPassWriteIndex = _ >>> 0;
  }
  function oc(e, _) {
    e.box = K0[_];
  }
  function uc(e, _) {
    e.clearValue = _;
  }
  function ic(e, _, n) {
    e.colorAttachments = B(_, n);
  }
  function dc(e, _) {
    e.defaultQueue = _;
  }
  function gc(e, _) {
    e.depthClearValue = _;
  }
  function sc(e, _) {
    e.depthLoadOp = V[_];
  }
  function wc(e, _) {
    e.depthReadOnly = _ !== 0;
  }
  function mc(e, _) {
    e.depthSlice = _ >>> 0;
  }
  function lc(e, _) {
    e.depthStencilAttachment = _;
  }
  function pc(e, _) {
    e.depthStoreOp = W[_];
  }
  function xc(e, _) {
    e.device = _;
  }
  function yc(e, _) {
    e.dimension = G0[_];
  }
  function Sc(e, _) {
    e.endOfPassWriteIndex = _ >>> 0;
  }
  function vc(e, _) {
    e.format = U[_];
  }
  function hc(e, _) {
    e.format = U[_];
  }
  function Ic(e, _) {
    e.g = _;
  }
  function Dc(e, _) {
    e.height = _ >>> 0;
  }
  function Ac(e, _) {
    e.height = _ >>> 0;
  }
  function Pc(e, _, n) {
    e.label = w(_, n);
  }
  function Mc(e, _, n) {
    e.label = w(_, n);
  }
  function Fc(e, _, n) {
    e.label = w(_, n);
  }
  function Tc(e, _, n) {
    e.label = w(_, n);
  }
  function kc(e, _, n) {
    e.label = w(_, n);
  }
  function Ec(e, _, n) {
    e.label = w(_, n);
  }
  function Lc(e, _) {
    e.loadOp = V[_];
  }
  function Cc(e, _) {
    e.mipLevelCount = _ >>> 0;
  }
  function Oc(e, _) {
    e.mode = V0[_];
  }
  function Bc(e, _) {
    e.onmessage = _;
  }
  function Rc(e, _) {
    e.powerPreference = W0[_];
  }
  function qc(e, _) {
    e.querySet = _;
  }
  function Vc(e, _) {
    e.r = _;
  }
  function Wc(e, _, n) {
    e.requiredFeatures = B(_, n);
  }
  function Uc(e, _) {
    e.requiredLimits = _;
  }
  function Gc(e, _) {
    e.resolveTarget = _;
  }
  function Kc(e, _) {
    e.stencilClearValue = _ >>> 0;
  }
  function $c(e, _) {
    e.stencilLoadOp = V[_];
  }
  function jc(e, _) {
    e.stencilReadOnly = _ !== 0;
  }
  function zc(e, _) {
    e.stencilStoreOp = W[_];
  }
  function Nc(e, _) {
    e.storeOp = W[_];
  }
  function Qc(e, _, n) {
    e.swizzle = w(_, n);
  }
  function Xc(e, _) {
    e.timestampWrites = _;
  }
  function Yc(e, _) {
    e.toneMapping = _;
  }
  function Hc(e, _, n) {
    e.type = w(_, n);
  }
  function Jc(e, _) {
    e.usage = _ >>> 0;
  }
  function Zc(e, _) {
    e.usage = _ >>> 0;
  }
  function ea(e, _, n) {
    e.viewFormats = B(_, n);
  }
  function _a(e, _) {
    e.view = _;
  }
  function na(e, _) {
    e.view = _;
  }
  function ta(e, _) {
    e.width = _ >>> 0;
  }
  function ra(e, _) {
    e.width = _ >>> 0;
  }
  function ba(e, _, n, t) {
    e.shaderSource(_, w(n, t));
  }
  function ca(e, _, n, t) {
    e.shaderSource(_, w(n, t));
  }
  function aa(e) {
    return e.shiftKey;
  }
  function fa(e) {
    return e.shiftKey;
  }
  function oa(e) {
    return e.signal;
  }
  function ua(e, _) {
    const n = _.stack, t = S(n, f.__wbindgen_export, f.__wbindgen_export2), r = x;
    g().setInt32((e >>> 0) + 4, r, true), g().setInt32((e >>> 0) + 0, t, true);
  }
  function ia(e) {
    e.start();
  }
  function da() {
    const e = typeof globalThis > "u" ? void 0 : globalThis;
    return d(e) ? 0 : s(e);
  }
  function ga() {
    const e = typeof global > "u" ? void 0 : global;
    return d(e) ? 0 : s(e);
  }
  function sa() {
    const e = typeof self > "u" ? void 0 : self;
    return d(e) ? 0 : s(e);
  }
  function wa() {
    const e = typeof window > "u" ? void 0 : window;
    return d(e) ? 0 : s(e);
  }
  function ma(e, _, n, t, r) {
    e.stencilFuncSeparate(_ >>> 0, n >>> 0, t, r >>> 0);
  }
  function la(e, _, n, t, r) {
    e.stencilFuncSeparate(_ >>> 0, n >>> 0, t, r >>> 0);
  }
  function pa(e, _, n) {
    e.stencilMaskSeparate(_ >>> 0, n >>> 0);
  }
  function xa(e, _, n) {
    e.stencilMaskSeparate(_ >>> 0, n >>> 0);
  }
  function ya(e, _) {
    e.stencilMask(_ >>> 0);
  }
  function Sa(e, _) {
    e.stencilMask(_ >>> 0);
  }
  function va(e, _, n, t, r) {
    e.stencilOpSeparate(_ >>> 0, n >>> 0, t >>> 0, r >>> 0);
  }
  function ha(e, _, n, t, r) {
    e.stencilOpSeparate(_ >>> 0, n >>> 0, t >>> 0, r >>> 0);
  }
  function Ia(e) {
    return e.style;
  }
  function Da(e, _, n) {
    e.submit(B(_, n));
  }
  function Aa() {
    return o(function(e, _, n, t, r, b, c, a, u, i) {
      e.texImage2D(_ >>> 0, n, t, r, b, c, a >>> 0, u >>> 0, i);
    }, arguments);
  }
  function Pa() {
    return o(function(e, _, n, t, r, b, c, a, u, i) {
      e.texImage2D(_ >>> 0, n, t, r, b, c, a >>> 0, u >>> 0, i);
    }, arguments);
  }
  function Ma() {
    return o(function(e, _, n, t, r, b, c, a, u, i) {
      e.texImage2D(_ >>> 0, n, t, r, b, c, a >>> 0, u >>> 0, i);
    }, arguments);
  }
  function Fa() {
    return o(function(e, _, n, t, r, b, c, a, u, i, l) {
      e.texImage3D(_ >>> 0, n, t, r, b, c, a, u >>> 0, i >>> 0, l);
    }, arguments);
  }
  function Ta() {
    return o(function(e, _, n, t, r, b, c, a, u, i, l) {
      e.texImage3D(_ >>> 0, n, t, r, b, c, a, u >>> 0, i >>> 0, l);
    }, arguments);
  }
  function ka(e, _, n, t) {
    e.texParameteri(_ >>> 0, n >>> 0, t);
  }
  function Ea(e, _, n, t) {
    e.texParameteri(_ >>> 0, n >>> 0, t);
  }
  function La(e, _, n, t, r, b) {
    e.texStorage2D(_ >>> 0, n, t >>> 0, r, b);
  }
  function Ca(e, _, n, t, r, b, c) {
    e.texStorage3D(_ >>> 0, n, t >>> 0, r, b, c);
  }
  function Oa() {
    return o(function(e, _, n, t, r, b, c, a, u, i) {
      e.texSubImage2D(_ >>> 0, n, t, r, b, c, a >>> 0, u >>> 0, i);
    }, arguments);
  }
  function Ba() {
    return o(function(e, _, n, t, r, b, c, a, u, i) {
      e.texSubImage2D(_ >>> 0, n, t, r, b, c, a >>> 0, u >>> 0, i);
    }, arguments);
  }
  function Ra() {
    return o(function(e, _, n, t, r, b, c, a, u, i) {
      e.texSubImage2D(_ >>> 0, n, t, r, b, c, a >>> 0, u >>> 0, i);
    }, arguments);
  }
  function qa() {
    return o(function(e, _, n, t, r, b, c, a, u, i) {
      e.texSubImage2D(_ >>> 0, n, t, r, b, c, a >>> 0, u >>> 0, i);
    }, arguments);
  }
  function Va() {
    return o(function(e, _, n, t, r, b, c, a, u, i) {
      e.texSubImage2D(_ >>> 0, n, t, r, b, c, a >>> 0, u >>> 0, i);
    }, arguments);
  }
  function Wa() {
    return o(function(e, _, n, t, r, b, c, a, u, i) {
      e.texSubImage2D(_ >>> 0, n, t, r, b, c, a >>> 0, u >>> 0, i);
    }, arguments);
  }
  function Ua() {
    return o(function(e, _, n, t, r, b, c, a, u, i) {
      e.texSubImage2D(_ >>> 0, n, t, r, b, c, a >>> 0, u >>> 0, i);
    }, arguments);
  }
  function Ga() {
    return o(function(e, _, n, t, r, b, c, a, u, i) {
      e.texSubImage2D(_ >>> 0, n, t, r, b, c, a >>> 0, u >>> 0, i);
    }, arguments);
  }
  function Ka() {
    return o(function(e, _, n, t, r, b, c, a, u, i) {
      e.texSubImage2D(_ >>> 0, n, t, r, b, c, a >>> 0, u >>> 0, i);
    }, arguments);
  }
  function $a() {
    return o(function(e, _, n, t, r, b, c, a, u, i, l, y) {
      e.texSubImage3D(_ >>> 0, n, t, r, b, c, a, u, i >>> 0, l >>> 0, y);
    }, arguments);
  }
  function ja() {
    return o(function(e, _, n, t, r, b, c, a, u, i, l, y) {
      e.texSubImage3D(_ >>> 0, n, t, r, b, c, a, u, i >>> 0, l >>> 0, y);
    }, arguments);
  }
  function za() {
    return o(function(e, _, n, t, r, b, c, a, u, i, l, y) {
      e.texSubImage3D(_ >>> 0, n, t, r, b, c, a, u, i >>> 0, l >>> 0, y);
    }, arguments);
  }
  function Na() {
    return o(function(e, _, n, t, r, b, c, a, u, i, l, y) {
      e.texSubImage3D(_ >>> 0, n, t, r, b, c, a, u, i >>> 0, l >>> 0, y);
    }, arguments);
  }
  function Qa() {
    return o(function(e, _, n, t, r, b, c, a, u, i, l, y) {
      e.texSubImage3D(_ >>> 0, n, t, r, b, c, a, u, i >>> 0, l >>> 0, y);
    }, arguments);
  }
  function Xa() {
    return o(function(e, _, n, t, r, b, c, a, u, i, l, y) {
      e.texSubImage3D(_ >>> 0, n, t, r, b, c, a, u, i >>> 0, l >>> 0, y);
    }, arguments);
  }
  function Ya() {
    return o(function(e, _, n, t, r, b, c, a, u, i, l, y) {
      e.texSubImage3D(_ >>> 0, n, t, r, b, c, a, u, i >>> 0, l >>> 0, y);
    }, arguments);
  }
  function Ha() {
    return o(function(e, _, n, t, r, b, c, a, u, i, l, y) {
      e.texSubImage3D(_ >>> 0, n, t, r, b, c, a, u, i >>> 0, l >>> 0, y);
    }, arguments);
  }
  function Ja(e, _, n) {
    return e.then(_, n);
  }
  function Za(e, _) {
    return e.then(_);
  }
  function ef(e) {
    e.unconfigure();
  }
  function _f(e, _, n) {
    e.uniform1f(_, n);
  }
  function nf(e, _, n) {
    e.uniform1f(_, n);
  }
  function tf(e, _, n) {
    e.uniform1i(_, n);
  }
  function rf(e, _, n) {
    e.uniform1i(_, n);
  }
  function bf(e, _, n) {
    e.uniform1ui(_, n >>> 0);
  }
  function cf(e, _, n, t) {
    e.uniform2fv(_, p(n, t));
  }
  function af(e, _, n, t) {
    e.uniform2fv(_, p(n, t));
  }
  function ff(e, _, n, t) {
    e.uniform2iv(_, h(n, t));
  }
  function of(e, _, n, t) {
    e.uniform2iv(_, h(n, t));
  }
  function uf(e, _, n, t) {
    e.uniform2uiv(_, P(n, t));
  }
  function df(e, _, n, t) {
    e.uniform3fv(_, p(n, t));
  }
  function gf(e, _, n, t) {
    e.uniform3fv(_, p(n, t));
  }
  function sf(e, _, n, t) {
    e.uniform3iv(_, h(n, t));
  }
  function wf(e, _, n, t) {
    e.uniform3iv(_, h(n, t));
  }
  function mf(e, _, n, t) {
    e.uniform3uiv(_, P(n, t));
  }
  function lf(e, _, n, t, r, b) {
    e.uniform4f(_, n, t, r, b);
  }
  function pf(e, _, n, t, r, b) {
    e.uniform4f(_, n, t, r, b);
  }
  function xf(e, _, n, t) {
    e.uniform4fv(_, p(n, t));
  }
  function yf(e, _, n, t) {
    e.uniform4fv(_, p(n, t));
  }
  function Sf(e, _, n, t) {
    e.uniform4iv(_, h(n, t));
  }
  function vf(e, _, n, t) {
    e.uniform4iv(_, h(n, t));
  }
  function hf(e, _, n, t) {
    e.uniform4uiv(_, P(n, t));
  }
  function If(e, _, n, t) {
    e.uniformBlockBinding(_, n >>> 0, t >>> 0);
  }
  function Df(e, _, n, t, r) {
    e.uniformMatrix2fv(_, n !== 0, p(t, r));
  }
  function Af(e, _, n, t, r) {
    e.uniformMatrix2fv(_, n !== 0, p(t, r));
  }
  function Pf(e, _, n, t, r) {
    e.uniformMatrix2x3fv(_, n !== 0, p(t, r));
  }
  function Mf(e, _, n, t, r) {
    e.uniformMatrix2x4fv(_, n !== 0, p(t, r));
  }
  function Ff(e, _, n, t, r) {
    e.uniformMatrix3fv(_, n !== 0, p(t, r));
  }
  function Tf(e, _, n, t, r) {
    e.uniformMatrix3fv(_, n !== 0, p(t, r));
  }
  function kf(e, _, n, t, r) {
    e.uniformMatrix3x2fv(_, n !== 0, p(t, r));
  }
  function Ef(e, _, n, t, r) {
    e.uniformMatrix3x4fv(_, n !== 0, p(t, r));
  }
  function Lf(e, _, n, t, r) {
    e.uniformMatrix4fv(_, n !== 0, p(t, r));
  }
  function Cf(e, _, n, t, r) {
    e.uniformMatrix4fv(_, n !== 0, p(t, r));
  }
  function Of(e, _, n, t, r) {
    e.uniformMatrix4x2fv(_, n !== 0, p(t, r));
  }
  function Bf(e, _, n, t, r) {
    e.uniformMatrix4x3fv(_, n !== 0, p(t, r));
  }
  function Rf(e, _) {
    e.unobserve(_);
  }
  function qf(e, _) {
    e.useProgram(_);
  }
  function Vf(e, _) {
    e.useProgram(_);
  }
  function Wf(e) {
    const _ = e.userAgentData;
    return d(_) ? 0 : s(_);
  }
  function Uf() {
    return o(function(e, _) {
      const n = _.userAgent, t = S(n, f.__wbindgen_export, f.__wbindgen_export2), r = x;
      g().setInt32((e >>> 0) + 4, r, true), g().setInt32((e >>> 0) + 0, t, true);
    }, arguments);
  }
  function Gf(e, _, n) {
    e.vertexAttribDivisorANGLE(_ >>> 0, n >>> 0);
  }
  function Kf(e, _, n) {
    e.vertexAttribDivisor(_ >>> 0, n >>> 0);
  }
  function $f(e, _, n, t, r, b) {
    e.vertexAttribIPointer(_ >>> 0, n, t >>> 0, r, b);
  }
  function jf(e, _, n, t, r, b, c) {
    e.vertexAttribPointer(_ >>> 0, n, t >>> 0, r !== 0, b, c);
  }
  function zf(e, _, n, t, r, b, c) {
    e.vertexAttribPointer(_ >>> 0, n, t >>> 0, r !== 0, b, c);
  }
  function Nf(e, _, n, t, r) {
    e.viewport(_, n, t, r);
  }
  function Qf(e, _, n, t, r) {
    e.viewport(_, n, t, r);
  }
  function Xf(e) {
    const _ = e.visibilityState;
    return ($0.indexOf(_) + 1 || 3) - 1;
  }
  function Yf(e) {
    console.warn(e);
  }
  function Hf(e) {
    const _ = e.webkitFullscreenElement;
    return d(_) ? 0 : s(_);
  }
  function Jf(e) {
    e.webkitRequestFullscreen();
  }
  function Zf(e) {
    return e.width;
  }
  function e0(e, _) {
    return v(e, _, D0);
  }
  function _0(e, _) {
    return v(e, _, C0);
  }
  function n0(e, _) {
    return v(e, _, L0);
  }
  function t0(e, _) {
    return v(e, _, A0);
  }
  function r0(e, _) {
    return v(e, _, P0);
  }
  function b0(e, _) {
    return v(e, _, M0);
  }
  function c0(e, _) {
    return v(e, _, O0);
  }
  function a0(e, _) {
    return v(e, _, F0);
  }
  function f0(e, _) {
    return v(e, _, T0);
  }
  function o0(e, _) {
    return v(e, _, k0);
  }
  function u0(e, _) {
    return v(e, _, E0);
  }
  function i0(e, _) {
    return v(e, _, B0);
  }
  function d0(e, _) {
    return v(e, _, R0);
  }
  function g0(e, _) {
    return v(e, _, I0);
  }
  function s0(e) {
    return e;
  }
  function w0(e, _) {
    return p(e, _);
  }
  function m0(e, _) {
    return j0(e, _);
  }
  function l0(e, _) {
    return h(e, _);
  }
  function p0(e, _) {
    return z0(e, _);
  }
  function x0(e, _) {
    return N0(e, _);
  }
  function y0(e, _) {
    return P(e, _);
  }
  function S0(e, _) {
    return Q0(e, _);
  }
  function v0(e, _) {
    return w(e, _);
  }
  function h0() {
    const e = f.__wbindgen_externrefs;
    e.set(0, void 0), e.set(1024, void 0), e.set(1025, null), e.set(1026, true), e.set(1027, false);
  }
  function I0(e, _) {
    f.__wasm_bindgen_func_elem_6562(e, _);
  }
  function D0(e, _, n) {
    f.__wasm_bindgen_func_elem_6563(e, _, n);
  }
  function A0(e, _, n) {
    f.__wasm_bindgen_func_elem_6563_4(e, _, n);
  }
  function P0(e, _, n) {
    f.__wasm_bindgen_func_elem_6563_5(e, _, n);
  }
  function M0(e, _, n) {
    f.__wasm_bindgen_func_elem_6563_6(e, _, n);
  }
  function F0(e, _, n) {
    f.__wasm_bindgen_func_elem_6563_8(e, _, n);
  }
  function T0(e, _, n) {
    f.__wasm_bindgen_func_elem_6563_9(e, _, n);
  }
  function k0(e, _, n) {
    f.__wasm_bindgen_func_elem_6563_10(e, _, n);
  }
  function E0(e, _, n) {
    f.__wasm_bindgen_func_elem_6563_11(e, _, n);
  }
  function L0(e, _, n, t) {
    f.__wasm_bindgen_func_elem_6564(e, _, n, t);
  }
  function C0(e, _, n) {
    try {
      const b = f.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      f.__wasm_bindgen_func_elem_9083(b, e, _, n);
      var t = g().getInt32(b + 0, true), r = g().getInt32(b + 4, true);
      if (r) throw R(t);
    } finally {
      f.__wbindgen_add_to_stack_pointer(16);
    }
  }
  function O0(e, _, n) {
    try {
      const b = f.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      f.__wasm_bindgen_func_elem_1225(b, e, _, n);
      var t = g().getInt32(b + 0, true), r = g().getInt32(b + 4, true);
      if (r) throw R(t);
    } finally {
      f.__wbindgen_add_to_stack_pointer(16);
    }
  }
  function B0(e, _, n) {
    try {
      const b = f.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      f.__wasm_bindgen_func_elem_1225_12(b, e, _, n);
      var t = g().getInt32(b + 0, true), r = g().getInt32(b + 4, true);
      if (r) throw R(t);
    } finally {
      f.__wbindgen_add_to_stack_pointer(16);
    }
  }
  function R0(e, _, n) {
    try {
      const b = f.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      f.__wasm_bindgen_func_elem_1225_13(b, e, _, n);
      var t = g().getInt32(b + 0, true), r = g().getInt32(b + 4, true);
      if (r) throw R(t);
    } finally {
      f.__wbindgen_add_to_stack_pointer(16);
    }
  }
  const q0 = [
    "opaque",
    "premultiplied"
  ], V0 = [
    "standard",
    "extended"
  ], V = [
    "load",
    "clear"
  ], W0 = [
    "low-power",
    "high-performance"
  ], W = [
    "store",
    "discard"
  ], U0 = [
    "all",
    "stencil-only",
    "depth-only"
  ], U = [
    "r8unorm",
    "r8snorm",
    "r8uint",
    "r8sint",
    "r16unorm",
    "r16snorm",
    "r16uint",
    "r16sint",
    "r16float",
    "rg8unorm",
    "rg8snorm",
    "rg8uint",
    "rg8sint",
    "r32uint",
    "r32sint",
    "r32float",
    "rg16unorm",
    "rg16snorm",
    "rg16uint",
    "rg16sint",
    "rg16float",
    "rgba8unorm",
    "rgba8unorm-srgb",
    "rgba8snorm",
    "rgba8uint",
    "rgba8sint",
    "bgra8unorm",
    "bgra8unorm-srgb",
    "rgb9e5ufloat",
    "rgb10a2uint",
    "rgb10a2unorm",
    "rg11b10ufloat",
    "rg32uint",
    "rg32sint",
    "rg32float",
    "rgba16unorm",
    "rgba16snorm",
    "rgba16uint",
    "rgba16sint",
    "rgba16float",
    "rgba32uint",
    "rgba32sint",
    "rgba32float",
    "stencil8",
    "depth16unorm",
    "depth24plus",
    "depth24plus-stencil8",
    "depth32float",
    "depth32float-stencil8",
    "bc1-rgba-unorm",
    "bc1-rgba-unorm-srgb",
    "bc2-rgba-unorm",
    "bc2-rgba-unorm-srgb",
    "bc3-rgba-unorm",
    "bc3-rgba-unorm-srgb",
    "bc4-r-unorm",
    "bc4-r-snorm",
    "bc5-rg-unorm",
    "bc5-rg-snorm",
    "bc6h-rgb-ufloat",
    "bc6h-rgb-float",
    "bc7-rgba-unorm",
    "bc7-rgba-unorm-srgb",
    "etc2-rgb8unorm",
    "etc2-rgb8unorm-srgb",
    "etc2-rgb8a1unorm",
    "etc2-rgb8a1unorm-srgb",
    "etc2-rgba8unorm",
    "etc2-rgba8unorm-srgb",
    "eac-r11unorm",
    "eac-r11snorm",
    "eac-rg11unorm",
    "eac-rg11snorm",
    "astc-4x4-unorm",
    "astc-4x4-unorm-srgb",
    "astc-5x4-unorm",
    "astc-5x4-unorm-srgb",
    "astc-5x5-unorm",
    "astc-5x5-unorm-srgb",
    "astc-6x5-unorm",
    "astc-6x5-unorm-srgb",
    "astc-6x6-unorm",
    "astc-6x6-unorm-srgb",
    "astc-8x5-unorm",
    "astc-8x5-unorm-srgb",
    "astc-8x6-unorm",
    "astc-8x6-unorm-srgb",
    "astc-8x8-unorm",
    "astc-8x8-unorm-srgb",
    "astc-10x5-unorm",
    "astc-10x5-unorm-srgb",
    "astc-10x6-unorm",
    "astc-10x6-unorm-srgb",
    "astc-10x8-unorm",
    "astc-10x8-unorm-srgb",
    "astc-10x10-unorm",
    "astc-10x10-unorm-srgb",
    "astc-12x10-unorm",
    "astc-12x10-unorm-srgb",
    "astc-12x12-unorm",
    "astc-12x12-unorm-srgb"
  ], G0 = [
    "1d",
    "2d",
    "2d-array",
    "cube",
    "cube-array",
    "3d"
  ], K0 = [
    "border-box",
    "content-box",
    "device-pixel-content-box"
  ], $0 = [
    "hidden",
    "visible"
  ];
  function s(e) {
    const _ = f.__wbindgen_export4();
    return f.__wbindgen_externrefs.set(_, e), _;
  }
  const G = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((e) => f.__wbindgen_export6(e.a, e.b));
  function K(e) {
    var _a2;
    switch (typeof e) {
      case "number":
      case "boolean":
      case "undefined":
        return `${e}`;
      case "string":
        return JSON.stringify(e);
      case "bigint":
        return `${e}n`;
      case "symbol":
        return e.description !== void 0 ? `Symbol(${e.description})` : "Symbol";
      case "function":
        return typeof e.name == "string" && e.name !== "" ? `Function(${e.name})` : "Function";
      case "object": {
        if (e === null) return "null";
        if (Array.isArray(e)) return "[" + Array.from(e, K).join(", ") + "]";
        if (e instanceof Error) return `${e.name}: ${e.message}
${e.stack}`;
        const _ = toString.call(e), n = (_a2 = /\[object ([^\]]+)\]/.exec(_)) == null ? void 0 : _a2[1];
        if (n === void 0) return _;
        if (n === "Object") try {
          return "Object(" + JSON.stringify(e) + ")";
        } catch {
          return "Object";
        }
        return n;
      }
    }
  }
  function p(e, _) {
    return e = e >>> 0, X0().subarray(e / 4, e / 4 + _);
  }
  function j0(e, _) {
    return e = e >>> 0, Y0().subarray(e / 2, e / 2 + _);
  }
  function h(e, _) {
    return e = e >>> 0, H0().subarray(e / 4, e / 4 + _);
  }
  function z0(e, _) {
    return e = e >>> 0, J0().subarray(e / 1, e / 1 + _);
  }
  function B(e, _) {
    e = e >>> 0;
    const n = g(), t = [];
    for (let r = e; r < e + 4 * _; r += 4) t.push(f.__wbindgen_externrefs.get(n.getUint32(r, true)));
    return t;
  }
  function N0(e, _) {
    return e = e >>> 0, Z0().subarray(e / 2, e / 2 + _);
  }
  function P(e, _) {
    return e = e >>> 0, eo().subarray(e / 4, e / 4 + _);
  }
  function Q0(e, _) {
    return e = e >>> 0, D().subarray(e / 1, e / 1 + _);
  }
  let I = null;
  function g() {
    return (I === null || I.buffer.detached === true || I.buffer.detached === void 0 && I.buffer !== f.memory.buffer) && (I = new DataView(f.memory.buffer)), I;
  }
  let M = null;
  function X0() {
    return (M === null || M.byteLength === 0) && (M = new Float32Array(f.memory.buffer)), M;
  }
  let F = null;
  function Y0() {
    return (F === null || F.byteLength === 0) && (F = new Int16Array(f.memory.buffer)), F;
  }
  let T = null;
  function H0() {
    return (T === null || T.byteLength === 0) && (T = new Int32Array(f.memory.buffer)), T;
  }
  let k = null;
  function J0() {
    return (k === null || k.byteLength === 0) && (k = new Int8Array(f.memory.buffer)), k;
  }
  function w(e, _) {
    return e = e >>> 0, no(D().subarray(e, e + _));
  }
  let E = null;
  function Z0() {
    return (E === null || E.byteLength === 0) && (E = new Uint16Array(f.memory.buffer)), E;
  }
  let L = null;
  function eo() {
    return (L === null || L.byteLength === 0) && (L = new Uint32Array(f.memory.buffer)), L;
  }
  let C = null;
  function D() {
    return (C === null || C.byteLength === 0) && (C = new Uint8Array(f.memory.buffer)), C;
  }
  function o(e, _) {
    try {
      return e.apply(this, _);
    } catch (n) {
      const t = s(n);
      f.__wbindgen_export5(t);
    }
  }
  function d(e) {
    return e == null;
  }
  function v(e, _, n) {
    const t = {
      a: e,
      b: _,
      cnt: 1
    }, r = (...b) => {
      t.cnt++;
      const c = t.a;
      t.a = 0;
      try {
        return n(c, t.b, ...b);
      } finally {
        t.a = c, r._wbg_cb_unref();
      }
    };
    return r._wbg_cb_unref = () => {
      --t.cnt === 0 && (f.__wbindgen_export6(t.a, t.b), t.a = 0, G.unregister(t));
    }, G.register(r, t, t), r;
  }
  function S(e, _, n) {
    if (n === void 0) {
      const a = A.encode(e), u = _(a.length, 1) >>> 0;
      return D().subarray(u, u + a.length).set(a), x = a.length, u;
    }
    let t = e.length, r = _(t, 1) >>> 0;
    const b = D();
    let c = 0;
    for (; c < t; c++) {
      const a = e.charCodeAt(c);
      if (a > 127) break;
      b[r + c] = a;
    }
    if (c !== t) {
      c !== 0 && (e = e.slice(c)), r = n(r, t, t = c + e.length * 3, 1) >>> 0;
      const a = D().subarray(r + c, r + t), u = A.encodeInto(e, a);
      c += u.written, r = n(r, t, c, 1) >>> 0;
    }
    return x = c, r;
  }
  function R(e) {
    const _ = f.__wbindgen_externrefs.get(e);
    return f.__wbindgen_export7(e), _;
  }
  let O = new TextDecoder("utf-8", {
    ignoreBOM: true
  });
  O.decode();
  const _o = 2146435072;
  let q = 0;
  function no(e) {
    return q += e.length, q >= _o && (O = new TextDecoder("utf-8", {
      ignoreBOM: true
    }), O.decode(), q = e.length), O.decode(e);
  }
  const A = new TextEncoder();
  "encodeInto" in A || (A.encodeInto = function(e, _) {
    const n = A.encode(e);
    return _.set(n), {
      read: e.length,
      written: n.length
    };
  });
  let x = 0, f;
  function to(e) {
    f = e;
  }
  URL = globalThis.URL;
  const m = await j({
    "./demo_bg.js": {
      __wbg_new_bb74001155cb8ca8: Rr,
      __wbg_stack_575c4e0918581b9c: ua,
      __wbg_error_757e9472f8410341: tt,
      __wbg_length_b03a0fabb109b1e9: lr,
      __wbg_Window_2eea0e8c11667edf: Q,
      __wbg_gpu_d3192d6ec3a8dfb0: rr,
      __wbg_WorkerGlobalScope_3c7dac1200510f9e: X,
      __wbg_set_a_c10584fce6626ad0: _c,
      __wbg_set_b_a82811c292445be8: bc,
      __wbg_set_g_3cd552413d0102bd: Ic,
      __wbg_set_r_60e468c45c11fe98: Vc,
      __wbg_queue_2fe18f51dae24ad8: vb,
      __wbg_set_power_preference_5c924792c0b7d1a5: Rc,
      __wbg_requestAdapter_585159593620fb46: Cb,
      __wbg_new_typed_6b60b99917da27d6: Ur,
      __wbg_set_required_limits_e2c075dba989e66d: Uc,
      __wbg_set_required_features_c44faf98b88d8c08: Wc,
      __wbg_set_label_57f38231237c863c: kc,
      __wbg_set_label_496e885ab069e462: Fc,
      __wbg_set_default_queue_36841423ab02cc9c: dc,
      __wbg_requestDevice_e45d8656c8ce010d: Bb,
      __wbg_set_color_attachments_04ae6872abb7067a: ic,
      __wbg_set_label_31c19a3edc4c1ffc: Mc,
      __wbg_set_view_gpu_texture_view_2d1c9764e64335da: _a,
      __wbg_set_depth_clear_value_5ddc7445f95b1e8c: gc,
      __wbg_set_depth_load_op_cd9399b2a1aeb27f: sc,
      __wbg_set_depth_store_op_4b18cf06aca55f0d: pc,
      __wbg_set_depth_read_only_8e101643b4dc6800: wc,
      __wbg_set_stencil_clear_value_46dba0a9445d0b04: Kc,
      __wbg_set_stencil_load_op_79497f0241045cfd: $c,
      __wbg_set_stencil_store_op_6c546a97e2c32943: zc,
      __wbg_set_stencil_read_only_fa00b471cdfbdf2c: jc,
      __wbg_set_depth_stencil_attachment_b5435d602eae5c49: lc,
      __wbg_set_query_set_492cb67282ac7efd: qc,
      __wbg_set_beginning_of_pass_write_index_5760dd556c807a29: fc,
      __wbg_set_end_of_pass_write_index_38547bb3bf00561d: Sc,
      __wbg_set_timestamp_writes_8e405402c9aa6a30: Xc,
      __wbg_beginRenderPass_42a259ff4e5eca67: xe,
      __wbg_label_41404e58f675de82: mr,
      __wbg_set_label_7f5e4047ed2f8586: Ec,
      __wbg_finish_19a97d34cce03dd8: at,
      __wbg_finish_8642c0ffd4348612: ot,
      __wbg_end_c253c98163862dc7: nt,
      __wbg_getPreferredCanvasFormat_1de1aae5b9a5e3df: qt,
      __wbg_getCurrentTexture_9f208d94dd233dd0: kt,
      __wbg_set_device_e1989a9753656b32: xc,
      __wbg_set_format_866d67f28c039002: hc,
      __wbg_set_usage_b2285d12a5563fad: Jc,
      __wbg_set_alpha_mode_4646987756aa5ff8: nc,
      __wbg_set_mode_425a90c9485509d3: Oc,
      __wbg_set_tone_mapping_49e57d30c4e2b9d8: Yc,
      __wbg_set_view_formats_77b2cc2d6f82e949: ea,
      __wbg_configure_508f3035b606bb74: F_,
      __wbg_set_label_3128cf7873e92d5b: Pc,
      __wbg_createCommandEncoder_2bf53c21b5947b1d: q_,
      __wbg_onSubmittedWorkDone_c3071df8f9e882bb: Hr,
      __wbg_submit_8d87f9cb410e6352: Da,
      __wbg_mapAsync_ce2b6eca2cec92cb: vr,
      __wbg_then_656f253a5dd7d8ea: Ja,
      __wbg_set_dimension_315cda9b2b3e0cb5: yc,
      __wbg_set_format_595df81b8b690c02: vc,
      __wbg_set_aspect_cc2c0aaff9e71e54: rc,
      __wbg_set_base_array_layer_e4ff992dae3d0af4: cc,
      __wbg_set_array_layer_count_d5f69c3e84dbebab: tc,
      __wbg_set_base_mip_level_38d21b3f72b1110b: ac,
      __wbg_set_mip_level_count_fef47599c44e4c82: Cc,
      __wbg_set_label_526028252d40d174: Tc,
      __wbg_set_usage_ca7d785db4180589: Zc,
      __wbg_set_swizzle_8e43a403799f06f9: Qc,
      __wbg_createView_09e0e676463cecea: _n,
      __wbg_get_d7176cfb76d71114: nr,
      __wbg_set_load_op_1ecb0b9b70a47c27: Lc,
      __wbg_set_store_op_1fe727a8c941ca31: Nc,
      __wbg_set_view_gpu_texture_view_5b749199acf98274: na,
      __wbg_set_clear_value_gpu_color_dict_6d8d4f520f17daaf: uc,
      __wbg_set_depth_slice_2b16593e80eed989: mc,
      __wbg_set_resolve_target_gpu_texture_view_8a94cc2f0fa03806: Gc,
      __wbg_unconfigure_9b44be57c8467275: ef,
      __wbg_includes_40dae55ee37516e5: cr,
      __wbg_push_c9f4893fc209f768: wb,
      __wbg_get_unchecked_e6325ad374eff861: tr,
      __wbg_userAgentData_0148e444c4b01dac: Wf,
      __wbg_brands_2780bfb7d7c2c92d: Qe,
      __wbg_brand_f6daadda82638256: Ne,
      __wbg_cancel_65f38182e2eeac5c: b_,
      __wbg_requestFullscreen_93781fd09368f2da: qb,
      __wbg_requestFullscreen_3f16e43f398ce624: Rb,
      __wbg_webkitFullscreenElement_764e8753a8a542d7: Hf,
      __wbg_webkitRequestFullscreen_c4ec4df7be373ffd: Jf,
      __wbg_getCoalescedEvents_3744f7436b47befb: Dt,
      __wbg_scheduler_dfe8fec13ee211e7: jb,
      __wbg_requestIdleCallback_9a533647a3cd774f: Vb,
      __wbg_offsetX_33cc94e6aa2a69cf: Xr,
      __wbg_offsetY_0d764c86f554a605: Yr,
      __wbg_prototype_8e722a92fa7fa7ae: sb,
      __wbg_catch_fd4c7ea14fde9d83: c_,
      __wbg_scheduler_ff2cc7a0c49a1152: zb,
      __wbg_animate_8f41e2f47c7d04ab: se,
      __wbg_play_3997a1be51d27925: nb,
      __wbg_Window_0a3317a0ead8de46: N,
      __wbg_postTask_e2439afddcdfbb55: ib,
      __wbg_getOwnPropertyDescriptor_91249f9236d5b666: Ot,
      __wbg_clearBufferfv_474b28c18db287a8: a_,
      __wbg_clearBufferiv_a89cfdf7da6f2819: f_,
      __wbg_compressedTexSubImage2D_b6a8807f715c2782: D_,
      __wbg_compressedTexSubImage2D_8706ea3fb9e0180c: I_,
      __wbg_compressedTexSubImage3D_74b7bfbc9a7fc90f: P_,
      __wbg_compressedTexSubImage3D_e1d361485803b713: M_,
      __wbg_clearBufferuiv_e723936f302725de: o_,
      __wbg_clientWaitSync_fee803cb72073198: l_,
      __wbg_copyBufferSubData_b10635982222cbc4: E_,
      __wbg_getIndexedParameter_5d1c39ef8e171053: Ct,
      __wbg_getQueryParameter_0beb5dc153d8ca4f: $t,
      __wbg_getSyncParameter_8b7b36e9efd95806: Ht,
      __wbg_getUniformBlockIndex_0742ae35f926850a: Jt,
      __wbg_copyTexSubImage3D_e35f615c7c8244ba: O_,
      __wbg_createQuery_8f0481bdf42276b8: j_,
      __wbg_createSampler_5bc030b64ed02c52: Q_,
      __wbg_createVertexArray_1293d2ffa8346be2: en,
      __wbg_deleteQuery_dfd665f6d8652e22: sn,
      __wbg_deleteSampler_2b73428131e403e1: ln,
      __wbg_deleteSync_eede535e5826f144: yn,
      __wbg_deleteVertexArray_2589b74b67ba20c8: In,
      __wbg_drawArraysInstanced_762b36f2147c7a85: $n,
      __wbg_drawBuffers_e296659ce384e721: Qn,
      __wbg_drawElementsInstanced_3240c0c168d6af87: Yn,
      __wbg_endQuery_f052a8f0f3589d3b: _t,
      __wbg_fenceSync_53f6f24f4bb43d24: ct,
      __wbg_framebufferTextureLayer_2f6e24e2dbf9b214: pt,
      __wbg_getBufferSubData_4a9f8244f0e59e63: ht,
      __wbg_invalidateFramebuffer_33206c632642a1bd: dr,
      __wbg_readBuffer_49d4b278b9838d40: hb,
      __wbg_readPixels_22316d250d820aff: Ib,
      __wbg_texImage3D_5b7fe3781e1db22a: Fa,
      __wbg_texImage3D_abf2fdb0f8c4c1b6: Ta,
      __wbg_texStorage2D_e0ebb5940fa1fc5e: La,
      __wbg_texStorage3D_a82e5be79cb278dc: Ca,
      __wbg_texSubImage2D_4343af4633b8b8f8: Ra,
      __wbg_readPixels_7c7b54a733248182: Ab,
      __wbg_renderbufferStorageMultisample_d5b01825cc08514b: Tb,
      __wbg_samplerParameterf_1fb6c6796e22f10f: Kb,
      __wbg_samplerParameteri_defcb3b230e696e7: $b,
      __wbg_texImage2D_5048d2cd8540da16: Pa,
      __wbg_texImage2D_84bdef619a1ea935: Ma,
      __wbg_texSubImage2D_4aef07460a86c81e: qa,
      __wbg_uniform1ui_79071fccd0396b88: bf,
      __wbg_texSubImage2D_9c7e2d1250b1f95f: Wa,
      __wbg_texSubImage2D_1434c994889108aa: Ba,
      __wbg_texSubImage2D_baff05c8a8de2e17: Ka,
      __wbg_texSubImage2D_9905d49064d2610f: Va,
      __wbg_texSubImage2D_a271f112c3b60b18: Ga,
      __wbg_texSubImage2D_0fed1a7412bc7a63: Oa,
      __wbg_texSubImage3D_32223c3dd7dcdd78: za,
      __wbg_texSubImage3D_00e908f23d33228d: $a,
      __wbg_texSubImage3D_e8f20815b70bc7cb: Ya,
      __wbg_texSubImage3D_b1b631c3011a209e: Qa,
      __wbg_texSubImage3D_d31d1af485dd1a9f: Xa,
      __wbg_texSubImage3D_ed8982daddcccd1e: Ha,
      __wbg_texSubImage3D_286489de7bf7239a: ja,
      __wbg_texSubImage3D_5e8b27dc040faf8d: Na,
      __wbg_uniform2fv_486658e6bcddfbaf: cf,
      __wbg_uniform3iv_e9d02a45a4149457: wf,
      __wbg_uniform3uiv_b71a1165273e4af4: mf,
      __wbg_uniform4fv_d3afea28181f5342: yf,
      __wbg_uniform2iv_80c1acefe7258756: ff,
      __wbg_uniform2uiv_f9619772d6706c37: uf,
      __wbg_uniform3fv_58fa948c65cb5f6c: gf,
      __wbg_uniform4iv_fa18eabf499f4df7: vf,
      __wbg_uniformMatrix2x4fv_080d208b4f9c72be: Mf,
      __wbg_uniformMatrix3fv_15b2b1f5505b8506: Ff,
      __wbg_uniformMatrix3x2fv_6730abc8ef13d7d3: kf,
      __wbg_uniform4uiv_7a5b848aa1084b38: hf,
      __wbg_uniformBlockBinding_61c5a97721e0f36b: If,
      __wbg_uniformMatrix2fv_8b3774cc1f2dd2af: Af,
      __wbg_uniformMatrix2x3fv_f9e50997fac55ae7: Pf,
      __wbg_uniformMatrix3x4fv_3eb72e0d85856655: Ef,
      __wbg_vertexAttribDivisor_5b64fc697c0496e1: Kf,
      __wbg_vertexAttribIPointer_a6240b64263fb63b: $f,
      __wbg_activeTexture_89cef8c297ad0698: oe,
      __wbg_attachShader_3ed301cc92db59f6: me,
      __wbg_bindAttribLocation_40c41e6185822b52: ye,
      __wbg_bindBuffer_cbc9075f76fffa51: Ie,
      __wbg_bindFramebuffer_79534f24b57b7b95: De,
      __wbg_uniformMatrix4fv_edd2b51dbb1caffd: Cf,
      __wbg_uniformMatrix4x2fv_b0c23910facd8e86: Of,
      __wbg_uniformMatrix4x3fv_b6f9b241f392f245: Bf,
      __wbg_bindRenderbuffer_612f27d9b3b97b9f: Me,
      __wbg_bindTexture_a23350e1b573ddfd: ke,
      __wbg_blendColor_8631cab46394c93b: Ce,
      __wbg_blendEquation_847eb360af3b2786: qe,
      __wbg_blendEquationSeparate_0dceb23863585a87: Be,
      __wbg_blendFunc_378a3be8ab6cb7d0: Ge,
      __wbg_blendFuncSeparate_6db2212299fd7f1e: We,
      __wbg_clear_ccb3d618da90fea3: m_,
      __wbg_enable_e955d456ef6b93f7: et,
      __wbg_enableVertexAttribArray_eeecc6185af24227: Jn,
      __wbg_finish_783de9bff3b56540: ft,
      __wbg_flush_a9981e0bd1a44897: dt,
      __wbg_framebufferRenderbuffer_ffaba93222aea77c: wt,
      __wbg_framebufferTexture2D_b6250a0c37eb48c2: lt,
      __wbg_frontFace_8bbd77ca3b8f90a6: St,
      __wbg_getExtension_30c10f49f67eb05d: Lt,
      __wbg_getParameter_4c67158a3cef7a34: Bt,
      __wbg_getProgramInfoLog_01799fd7b07b7f3c: Vt,
      __wbg_getProgramParameter_1e7562e7d66170c3: Ut,
      __wbg_getShaderInfoLog_3cfe5b3e097d0f2d: jt,
      __wbg_getShaderParameter_fc64069fbc010d19: Qt,
      __wbg_clearDepth_3dc1f52f96f29526: i_,
      __wbg_clearStencil_29f687031586f5e6: d_,
      __wbg_colorMask_24c1b6c3ec53f8c8: y_,
      __wbg_compileShader_11eb6754e9b15970: v_,
      __wbg_copyTexSubImage2D_0cc80bc35bca1d8e: L_,
      __wbg_createBuffer_2c27ad5f899d418d: B_,
      __wbg_createFramebuffer_cdf686778c61014d: W_,
      __wbg_createProgram_ea784724f6f0074f: $_,
      __wbg_createRenderbuffer_e45c14c918a72668: N_,
      __wbg_createShader_9754a1e4ef374e84: X_,
      __wbg_createTexture_3287f26407473071: H_,
      __wbg_cullFace_9eaca57652d7ed37: bn,
      __wbg_deleteBuffer_673584ba5a55669d: an,
      __wbg_deleteFramebuffer_ffdb1bee4c92ae4c: un,
      __wbg_deleteProgram_c07d952a1b0c1cb6: gn,
      __wbg_deleteRenderbuffer_3a6e1676ab926e0f: wn,
      __wbg_deleteShader_ac74568b64a1c3c7: xn,
      __wbg_deleteTexture_1653a9994a44215e: Sn,
      __wbg_depthFunc_04abd9f6ff980ba9: Mn,
      __wbg_depthMask_2ba7e83178c3cec3: kn,
      __wbg_depthRange_8b4b69a7c91ff92b: En,
      __wbg_disable_8a9e81e6d64d046b: Vn,
      __wbg_disableVertexAttribArray_011898581287ef1e: Bn,
      __wbg_drawArrays_a9c18db2e94f4a82: jn,
      __wbg_getSupportedExtensions_f48b337512e8f8ce: Xt,
      __wbg_getUniformLocation_6352e0669c8f5393: Zt,
      __wbg_uniform4f_5c31fb6dab645ad8: pf,
      __wbg_useProgram_d9c24a7d8632c4c1: qf,
      __wbg_vertexAttribPointer_39b706eb26c50057: jf,
      __wbg_viewport_cdae9e8b2f33343d: Qf,
      __wbg_linkProgram_99848b73f1ebab5f: pr,
      __wbg_pixelStorei_6dd56b4da047c480: _b,
      __wbg_polygonOffset_acf166e60739dbfa: cb,
      __wbg_renderbufferStorage_ebe429f577dae949: Eb,
      __wbg_scissor_17956d9d23dfe025: Nb,
      __wbg_shaderSource_519d0f56b613b2f9: ba,
      __wbg_stencilFuncSeparate_c4e19ab2f6a233b9: la,
      __wbg_stencilMask_6d5dbf91337de94e: Sa,
      __wbg_stencilMaskSeparate_b009d9ab29dc5926: xa,
      __wbg_stencilOpSeparate_f4319497016868f8: ha,
      __wbg_texParameteri_e24e4fdc17153838: Ea,
      __wbg_uniform1f_fe417acc7c7a1dc5: nf,
      __wbg_uniform1i_778a02a48ecdceed: rf,
      __wbg_bufferSubData_8acfdcd4b9f7edeb: Ze,
      __wbg_beginQuery_f800947e639433e8: pe,
      __wbg_bindBufferRange_da5accbcd5d223ad: ve,
      __wbg_bindSampler_0fb033a6ffd5d7b3: Fe,
      __wbg_bindVertexArray_cc64c48bf67ab8d4: Le,
      __wbg_blitFramebuffer_d17b7bddf5e86dbc: $e,
      __wbg_bufferData_41b591a9f2d502ad: Ye,
      __wbg_bufferData_9eb9c4c5053ac480: Je,
      __wbg_instanceof_WebGl2RenderingContext_de6feb460369d6c6: ur,
      __wbg_cancelIdleCallback_ed6031e1cbe9b149: r_,
      __wbg_getComputedStyle_3be93eadae0000a9: At,
      __wbg_matchMedia_b53687d22ec43649: hr,
      __wbg_requestIdleCallback_accca4fa3cbdc651: Wb,
      __wbg_cancelAnimationFrame_c0d19c5f7cfd7aae: t_,
      __wbg_requestAnimationFrame_9ba49d36a19ca83c: Ob,
      __wbg_queueMicrotask_dafde2da3ffcbaa1: Sb,
      __wbg_clearTimeout_fd2c5dfcf4c67f84: s_,
      __wbg_setTimeout_01207b745d9585ca: Jb,
      __wbg_setTimeout_9ef22b48643bd7de: Zb,
      __wbg_navigator_c17f443a6fe5d38d: kr,
      __wbg_devicePixelRatio_90ee4024cee5d5f4: On,
      __wbg_document_3b5c3071b43e97ee: Gn,
      __wbg_instanceof_Window_5cf453f5639aa1a2: ir,
      __wbg_visibilityState_b1951b0d978d7cf3: Xf,
      __wbg_activeElement_6c30fe7fda33ef51: ae,
      __wbg_fullscreenElement_ecd845ac09ed38dc: vt,
      __wbg_createElement_de4a31ed2fb252be: V_,
      __wbg_getElementById_7ee213db584f37b0: Et,
      __wbg_querySelector_72201b7c62dc196b: pb,
      __wbg_querySelectorAll_6c1bd81d448fb480: lb,
      __wbg_body_5f971cbc6950ca4f: ze,
      __wbg_setAttribute_f75317b2b5cabfb4: Xb,
      __wbg_setPointerCapture_49f83ce093912db8: Yb,
      __wbg_style_f499e599ac70277f: Ia,
      __wbg_focus_d5e2fdbdb56416f0: gt,
      __wbg_navigator_9641ab32fa612dd1: Tr,
      __wbg_uniform2fv_71fe605c72879b61: af,
      __wbg_bindAttribLocation_b51bf2d65ded8f70: Se,
      __wbg_bindBuffer_b3bb001fdbee089a: he,
      __wbg_bindFramebuffer_b245cd93a150dd96: Ae,
      __wbg_bindRenderbuffer_3458a69a6dc55057: Pe,
      __wbg_bindTexture_6f822943b2790466: Te,
      __wbg_blendColor_957c8ddad53063a2: Oe,
      __wbg_blendEquation_cd72c0ac181cd88d: Ve,
      __wbg_blendEquationSeparate_156fe040a9aebfd6: Re,
      __wbg_blendFunc_68b4cfb9bd98a13f: Ke,
      __wbg_blendFuncSeparate_eb9098d760f4a25c: Ue,
      __wbg_clear_3ffa1ed794f92a04: w_,
      __wbg_clearDepth_3417be30229e823a: u_,
      __wbg_clearStencil_59a8a925116b24ec: g_,
      __wbg_colorMask_cfc2d619716d01ed: S_,
      __wbg_compileShader_54c3771819e6caba: h_,
      __wbg_copyTexSubImage2D_be50078e0f0575f1: C_,
      __wbg_createBuffer_ca6ca40e9fb13678: R_,
      __wbg_createFramebuffer_f52399034cb1a200: U_,
      __wbg_createProgram_de0881c688a8e43b: K_,
      __wbg_createRenderbuffer_19c2eec619a37a15: z_,
      __wbg_createShader_d2d90020273cef2b: Y_,
      __wbg_createTexture_eec9a1994aabeca7: J_,
      __wbg_cullFace_208151a46885a1fa: rn,
      __wbg_uniform2iv_d6efe574c69f5aed: of,
      __wbg_uniform3fv_431207a9407b7d29: df,
      __wbg_uniform3iv_11889262cf74698c: sf,
      __wbg_uniform4fv_a1415c11925ac651: xf,
      __wbg_uniform4iv_c9e8520342091b0a: Sf,
      __wbg_uniformMatrix2fv_0a42d3c91d7cb169: Df,
      __wbg_uniformMatrix3fv_df1958f8b617c8d6: Tf,
      __wbg_uniformMatrix4fv_cd0ba72d1d780759: Lf,
      __wbg_activeTexture_45b425a49df733ce: fe,
      __wbg_attachShader_817dcec9e79fd18f: le,
      __wbg_deleteBuffer_ffa760fd3b0b5ef1: fn,
      __wbg_deleteFramebuffer_0ec884f89db72a3e: on,
      __wbg_deleteProgram_8c38fff0f4a88dea: dn,
      __wbg_deleteRenderbuffer_895ff607251243a9: mn,
      __wbg_deleteShader_320530dd636bc187: pn,
      __wbg_deleteTexture_89bd1d49ae4fb309: vn,
      __wbg_depthFunc_584bfa0174e7628a: Fn,
      __wbg_depthMask_276856a569045897: Tn,
      __wbg_depthRange_942825e3232596de: Ln,
      __wbg_getShaderParameter_a346f74d5ba41c4b: Nt,
      __wbg_getUniformLocation_e0d11c86376cdd26: er,
      __wbg_linkProgram_dee7cda98bacb12f: xr,
      __wbg_pixelStorei_43dc7945a0d4d49c: eb,
      __wbg_polygonOffset_41bc1f487e5f53fe: bb,
      __wbg_renderbufferStorage_0d080ee86520d3bd: kb,
      __wbg_scissor_bb7201f050f220ac: Qb,
      __wbg_shaderSource_c4c06a3cbc2e7bf3: ca,
      __wbg_disable_2ead6c11cefd0322: qn,
      __wbg_disableVertexAttribArray_5c66375eba552ee7: Rn,
      __wbg_drawArrays_fe5a51410bfabb5b: zn,
      __wbg_enable_c3c00565c89d3175: Zn,
      __wbg_enableVertexAttribArray_d485706ade6bebf8: Hn,
      __wbg_finish_abf9726b03095270: ut,
      __wbg_flush_4911c503a18d091d: it,
      __wbg_framebufferRenderbuffer_1c89563506a7d0ac: st,
      __wbg_framebufferTexture2D_2c69ac0ce67faf7d: mt,
      __wbg_frontFace_124bb11a73cc0dd1: yt,
      __wbg_getParameter_7fbe79a0114e119f: Rt,
      __wbg_getProgramInfoLog_92d61551e1ab39ea: Wt,
      __wbg_getProgramParameter_3edd526f9e5f6c10: Gt,
      __wbg_getShaderInfoLog_8758e8aea7960121: zt,
      __wbg_stencilFuncSeparate_bd578fbb298ad0e6: ma,
      __wbg_stencilMask_1fe24adb96500c11: ya,
      __wbg_stencilMaskSeparate_41c3f5591b508051: pa,
      __wbg_stencilOpSeparate_9a2068a0767d6507: va,
      __wbg_texParameteri_0afc5d515132fed2: ka,
      __wbg_uniform1f_0b36dc15cb2b4991: _f,
      __wbg_uniform1i_385ebc488d4d763f: tf,
      __wbg_viewport_aaac6dd8cff1831a: Nf,
      __wbg_uniform4f_14a3638afe93aa8f: lf,
      __wbg_useProgram_f6341ea2eeea1e5a: Vf,
      __wbg_vertexAttribPointer_9e0e4517b8d274bd: zf,
      __wbg_compressedTexSubImage2D_d66b16b23793038b: A_,
      __wbg_readPixels_56a96c4d106afcbc: Db,
      __wbg_texImage2D_20b5002326193fe6: Aa,
      __wbg_texSubImage2D_a26a8700e734449a: Ua,
      __wbg_bufferData_9305dba3ba9cba4e: He,
      __wbg_bufferData_2fb8740d60478bf0: Xe,
      __wbg_bufferSubData_9bec93d67e98757e: e_,
      __wbg_persisted_2a67f0a292f7f102: Zr,
      __wbg_userAgent_a20b4771d027eeaa: Uf,
      __wbg_new_df63236ec481fcd7: Wr,
      __wbg_postMessage_bd2251942b5b5242: ub,
      __wbg_deltaX_6ad2483f3f4c0349: An,
      __wbg_deltaY_37dc0a54748a91f4: Pn,
      __wbg_deltaMode_d2ba7673c0228446: Dn,
      __wbg_shiftKey_6a84be2563ae8a55: aa,
      __wbg_altKey_f158b37d4bccf5ff: ge,
      __wbg_metaKey_34b378e7ba352fd6: Pr,
      __wbg_button_653210370515dd71: __,
      __wbg_buttons_6c3569a451cd3176: n_,
      __wbg_movementX_afc28e8e2f7045f9: Mr,
      __wbg_movementY_1edbf6740a40c7d6: Fr,
      __wbg_drawArraysInstancedANGLE_635e10224985b842: Kn,
      __wbg_drawElementsInstancedANGLE_470ce8b489eeafa5: Xn,
      __wbg_get_0c55869fe53c7d14: _r,
      __wbg_vertexAttribDivisorANGLE_5bec9a774ccd1cf8: Gf,
      __wbg_set_width_eb3001e1dcabb909: ra,
      __wbg_set_height_ae24c2f7d580ae0a: Ac,
      __wbg_new_2bfd0f45e60518b1: Er,
      __wbg_getContext_1938edb9a972f63d: Pt,
      __wbg_getContext_f2ea37484e3f8ff4: Tt,
      __wbg_preventDefault_cfb06b02e7406899: gb,
      __wbg_ctrlKey_97b77227d0599549: nn,
      __wbg_pointerType_c9fa8bdb617406a5: rb,
      __wbg_getCoalescedEvents_1a5b79e404343ee4: It,
      __wbg_drawBuffersWEBGL_49c672d0ddcdfe71: Nn,
      __wbg_contentRect_efd2ab04babd2afb: k_,
      __wbg_getSupportedProfiles_b5cc35261935c0c9: Yt,
      __wbg_devicePixelContentBoxSize_762c920a20c8b97f: Cn,
      __wbg_new_with_str_sequence_and_options_ea4ce88081790553: Gr,
      __wbg_pointerId_79742963a7afa662: tb,
      __wbg_pressure_7f8a77640ff8cf66: db,
      __wbg_set_width_5f89a551b5472887: ta,
      __wbg_appendChild_dbf7ad2f48413560: we,
      __wbg_set_height_ae0610d318c3428c: Dc,
      __wbg_getContext_d93f904b714852ae: Ft,
      __wbg_getContext_9d32151c28a36ed6: Mt,
      __wbg_contains_743aa7c94499c269: T_,
      __wbg_width_b81b030bc60498d5: Zf,
      __wbg_height_4e985809fcad22ec: br,
      __wbg_instanceof_HtmlCanvasElement_89f280683e987b9e: or,
      __wbg_set_type_609b0cea6429d7bb: Hc,
      __wbg_bindVertexArrayOES_5161c1f5b1fea3f9: Ee,
      __wbg_createVertexArrayOES_3eaf087ef22da1cb: Z_,
      __wbg_deleteVertexArrayOES_2214ecdf65be031d: hn,
      __wbg_log_ff86bbb34c295e21: Sr,
      __wbg_info_ef9e889444913d2f: ar,
      __wbg_warn_228ff2257384d295: Yf,
      __wbg_debug_29e5044b8c3730bb: cn,
      __wbg_error_d1fc0193610e0e39: bt,
      __wbg_error_9b95f63d905893d2: rt,
      __wbg_code_f0359f3273037430: x_,
      __wbg_createObjectURL_45693a1454d24dac: G_,
      __wbg_revokeObjectURL_52940372bc4245cf: Gb,
      __wbg_new_bdf613c6b0b3d702: qr,
      __wbg_inlineSize_0be24bd91656e021: fr,
      __wbg_addEventListener_847fd86b8c33ec43: ue,
      __wbg_disconnect_cfb0d06aca1c1b50: Un,
      __wbg_blockSize_4a396ef99671a8a3: je,
      __wbg_observe_0bd2cd721b4e32da: $r,
      __wbg_observe_2ffc8a70dc1147d1: zr,
      __wbg_unobserve_fff2444f7a490382: Rf,
      __wbg_removeEventListener_4e20bd5fac3de092: Pb,
      __wbg_altKey_423da1d67b588078: de,
      __wbg_ctrlKey_b7978e4cf78dc62b: tn,
      __wbg_shiftKey_a6ce93ef743d5834: fa,
      __wbg_metaKey_33c588e07fd74724: Ar,
      __wbg_location_1c5fe5c54f34cfc2: yr,
      __wbg_repeat_f86675ce521ba584: Lb,
      __wbg_key_76125a528069feff: wr,
      __wbg_new_b9daede95aa58c54: Br,
      __wbg_disconnect_098ee921e4c012a2: Wn,
      __wbg_observe_1c390aab39e98a11: jr,
      __wbg_set_onmessage_5e09c5c5df17fb8b: Bc,
      __wbg_close_ba88eb9a9b3180c7: p_,
      __wbg_postMessage_56704f0f0cc1999c: ob,
      __wbg_start_519d7e0585a678a1: ia,
      __wbg_signal_fac908876f45725d: oa,
      __wbg_new_5f28518387ad0e34: Or,
      __wbg_abort_f8d1589eb0c65ee2: ce,
      __wbg_media_a175d27456ed4b5f: Dr,
      __wbg_matches_a47c420646498c64: Ir,
      __wbg_addListener_2b9e33a7d961fe62: ie,
      __wbg_removeListener_5bad3b754268452a: Mb,
      __wbg_set_box_fc386a28d2eedbf8: oc,
      __wbg_port1_3496d05bb44c8f4e: ab,
      __wbg_framebufferTextureMultiviewOVR_63308e847d8b8f6c: xt,
      __wbg_port2_7bdd24b86c6fc95d: fb,
      __wbg_new_4f75c2b453083268: Cr,
      __wbg_getPropertyValue_c0aae8b8341401f1: Kt,
      __wbg_isIntersecting_ec9e594039aba037: gr,
      __wbg_removeProperty_24e2a492b137f2d7: Fb,
      __wbg_setProperty_3fe74e09d53acb0b: Hb,
      __wbg_queryCounterEXT_d43bae4582de7efd: mb,
      __wbg_performance_7e4e4494fdc9d07a: Jr,
      __wbg_now_e7c6795a7f81e10f: Kr,
      __wbg_then_e3f7f2d365708be8: Za,
      __wbg_resolve_dbf78ab4942478b0: Ub,
      __wbg_new_cd4348290afae586: Vr,
      __wbg_new_37eb45aaf5eeb820: Lr,
      __wbg_of_027eb15371aac932: Nr,
      __wbg_of_e7ea0fcd535c1444: Qr,
      __wbg_is_2248ff2b575d60c7: sr,
      __wbg_static_accessor_GLOBAL_THIS_003ee833af9699fc: da,
      __wbg_static_accessor_SELF_53bb20457401453d: sa,
      __wbg_static_accessor_GLOBAL_e4293fb22cbe77da: ga,
      __wbg_static_accessor_WINDOW_b5e0810bfecb7feb: wa,
      __wbg_set_2793479888329cb6: ec,
      __wbg_queueMicrotask_1e8503a8a690f0a3: xb,
      __wbg_queueMicrotask_4a1a4d8dd332373b: yb,
      __wbg___wbindgen_string_get_7ce8eee7fd327545: te,
      __wbg___wbindgen_number_get_934b640d0889af78: ne,
      __wbg___wbindgen_throw_4c88d8bf264fd984: re,
      __wbg___wbindgen_is_null_c22311b1cc228e3a: Z,
      __wbg___wbindgen_is_string_fc456fee5d3317de: ee,
      __wbg___wbindgen_boolean_get_4f1baf9a00be3c74: Y,
      __wbg___wbindgen_is_function_741ff2bb612836f5: J,
      __wbg___wbindgen_is_undefined_be5b34249ff1fc15: _e,
      __wbg__wbg_cb_unref_09736879a3f67559: be,
      __wbg___wbindgen_debug_string_f249a2a76caa9a55: H,
      __wbindgen_init_externref_table: h0,
      __wbindgen_generic_0000000000000001: e0,
      __wbindgen_generic_0000000000000002: _0,
      __wbindgen_generic_0000000000000003: n0,
      __wbindgen_generic_0000000000000004: t0,
      __wbindgen_generic_0000000000000005: r0,
      __wbindgen_generic_0000000000000006: b0,
      __wbindgen_generic_0000000000000007: c0,
      __wbindgen_generic_0000000000000008: a0,
      __wbindgen_generic_0000000000000009: f0,
      __wbindgen_generic_000000000000000a: o0,
      __wbindgen_generic_000000000000000b: u0,
      __wbindgen_generic_000000000000000c: i0,
      __wbindgen_generic_000000000000000d: d0,
      __wbindgen_generic_000000000000000e: g0,
      __wbindgen_generic_000000000000000f: s0,
      __wbindgen_generic_0000000000000010: w0,
      __wbindgen_generic_0000000000000011: m0,
      __wbindgen_generic_0000000000000012: l0,
      __wbindgen_generic_0000000000000013: p0,
      __wbindgen_generic_0000000000000014: x0,
      __wbindgen_generic_0000000000000015: y0,
      __wbindgen_generic_0000000000000016: S0,
      __wbindgen_generic_0000000000000017: v0
    }
  }, z), ro = m.memory, bo = m.main, co = m.run_web, ao = m.__abort_handler, fo = m.__instance_terminated, oo = m.__wasm_bindgen_func_elem_1225, uo = m.__wasm_bindgen_func_elem_1225_12, io = m.__wasm_bindgen_func_elem_1225_13, go = m.__wasm_bindgen_func_elem_6564, so = m.__wasm_bindgen_func_elem_9083, wo = m.__wasm_bindgen_func_elem_6563, mo = m.__wasm_bindgen_func_elem_6563_10, lo = m.__wasm_bindgen_func_elem_6563_11, po = m.__wasm_bindgen_func_elem_6563_4, xo = m.__wasm_bindgen_func_elem_6563_5, yo = m.__wasm_bindgen_func_elem_6563_6, So = m.__wasm_bindgen_func_elem_6563_8, vo = m.__wasm_bindgen_func_elem_6563_9, ho = m.__wasm_bindgen_func_elem_6562, Io = m.__wbindgen_export, Do = m.__wbindgen_export2, Ao = m.__wbindgen_export3, Po = m.__wbindgen_export4, Mo = m.__wbindgen_externrefs, Fo = m.__wbindgen_export5, To = m.__wbindgen_export6, ko = m.__wbindgen_add_to_stack_pointer, Eo = m.__wbindgen_export7, $ = m.__wbindgen_start, Lo = Object.freeze(Object.defineProperty({
    __proto__: null,
    __abort_handler: ao,
    __instance_terminated: fo,
    __wasm_bindgen_func_elem_1225: oo,
    __wasm_bindgen_func_elem_1225_12: uo,
    __wasm_bindgen_func_elem_1225_13: io,
    __wasm_bindgen_func_elem_6562: ho,
    __wasm_bindgen_func_elem_6563: wo,
    __wasm_bindgen_func_elem_6563_10: mo,
    __wasm_bindgen_func_elem_6563_11: lo,
    __wasm_bindgen_func_elem_6563_4: po,
    __wasm_bindgen_func_elem_6563_5: xo,
    __wasm_bindgen_func_elem_6563_6: yo,
    __wasm_bindgen_func_elem_6563_8: So,
    __wasm_bindgen_func_elem_6563_9: vo,
    __wasm_bindgen_func_elem_6564: go,
    __wasm_bindgen_func_elem_9083: so,
    __wbindgen_add_to_stack_pointer: ko,
    __wbindgen_export: Io,
    __wbindgen_export2: Do,
    __wbindgen_export3: Ao,
    __wbindgen_export4: Po,
    __wbindgen_export5: Fo,
    __wbindgen_export6: To,
    __wbindgen_export7: Eo,
    __wbindgen_externrefs: Mo,
    __wbindgen_start: $,
    main: bo,
    memory: ro,
    run_web: co
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  to(Lo);
  $();
})();
export {
  __tla,
  Oo as run_web
};
