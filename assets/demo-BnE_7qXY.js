import { _ as __ } from "./vite-plugin-wasm-helper-D7K_KhUE.js";
let O0;
let __tla = (async () => {
  const e_ = "/learn-wgpu/assets/demo_bg-BjG41YPe.wasm";
  O0 = function() {
    o.run_web();
  };
  function t_(_) {
    return _.Window;
  }
  function n_(_) {
    return _.Window;
  }
  function r_(_) {
    return _.WorkerGlobalScope;
  }
  function b_(_) {
    const e = _, t = typeof e == "boolean" ? e : void 0;
    return g(t) ? 16777215 : t ? 1 : 0;
  }
  function c_(_, e) {
    const t = J(e), n = h(t, o.__wbindgen_export, o.__wbindgen_export2), r = x;
    s().setInt32((_ >>> 0) + 4, r, true), s().setInt32((_ >>> 0) + 0, n, true);
  }
  function a_(_) {
    return typeof _ == "function";
  }
  function f_(_) {
    return _ === null;
  }
  function o_(_) {
    return typeof _ == "string";
  }
  function d_(_) {
    return _ === void 0;
  }
  function u_(_, e) {
    const t = e, n = typeof t == "number" ? t : void 0;
    s().setFloat64((_ >>> 0) + 8, g(n) ? 0 : n, true), s().setInt32((_ >>> 0) + 0, !g(n), true);
  }
  function i_(_, e) {
    const t = e, n = typeof t == "string" ? t : void 0;
    var r = g(n) ? 0 : h(n, o.__wbindgen_export, o.__wbindgen_export2), b = x;
    s().setInt32((_ >>> 0) + 4, b, true), s().setInt32((_ >>> 0) + 0, r, true);
  }
  function g_(_, e) {
    throw new Error(i(_, e));
  }
  function s_(_) {
    _._wbg_cb_unref();
  }
  function w_(_) {
    _.abort();
  }
  function l_(_) {
    const e = _.activeElement;
    return g(e) ? 0 : w(e);
  }
  function m_(_, e) {
    _.activeTexture(e >>> 0);
  }
  function p_(_, e) {
    _.activeTexture(e >>> 0);
  }
  function x_() {
    return a(function(_, e, t, n) {
      _.addEventListener(i(e, t), n);
    }, arguments);
  }
  function y_() {
    return a(function(_, e) {
      _.addListener(e);
    }, arguments);
  }
  function h_(_) {
    return _.altKey;
  }
  function S_(_) {
    return _.altKey;
  }
  function v_(_, e, t) {
    return _.animate(e, t);
  }
  function I_() {
    return a(function(_, e) {
      return _.appendChild(e);
    }, arguments);
  }
  function D_(_, e, t) {
    _.attachShader(e, t);
  }
  function A_(_, e, t) {
    _.attachShader(e, t);
  }
  function P_(_, e, t) {
    _.beginQuery(e >>> 0, t);
  }
  function M_() {
    return a(function(_, e) {
      return _.beginRenderPass(e);
    }, arguments);
  }
  function F_(_, e, t, n, r) {
    _.bindAttribLocation(e, t >>> 0, i(n, r));
  }
  function T_(_, e, t, n, r) {
    _.bindAttribLocation(e, t >>> 0, i(n, r));
  }
  function k_(_, e, t, n, r, b) {
    _.bindBufferRange(e >>> 0, t >>> 0, n, r, b);
  }
  function B_(_, e, t) {
    _.bindBuffer(e >>> 0, t);
  }
  function L_(_, e, t) {
    _.bindBuffer(e >>> 0, t);
  }
  function E_(_, e, t) {
    _.bindFramebuffer(e >>> 0, t);
  }
  function C_(_, e, t) {
    _.bindFramebuffer(e >>> 0, t);
  }
  function O_(_, e, t) {
    _.bindRenderbuffer(e >>> 0, t);
  }
  function R_(_, e, t) {
    _.bindRenderbuffer(e >>> 0, t);
  }
  function q_(_, e, t) {
    _.bindSampler(e >>> 0, t);
  }
  function G_(_, e, t) {
    _.bindTexture(e >>> 0, t);
  }
  function V_(_, e, t) {
    _.bindTexture(e >>> 0, t);
  }
  function W_(_, e) {
    _.bindVertexArrayOES(e);
  }
  function z_(_, e) {
    _.bindVertexArray(e);
  }
  function U_(_, e, t, n, r) {
    _.blendColor(e, t, n, r);
  }
  function K_(_, e, t, n, r) {
    _.blendColor(e, t, n, r);
  }
  function $_(_, e, t) {
    _.blendEquationSeparate(e >>> 0, t >>> 0);
  }
  function j_(_, e, t) {
    _.blendEquationSeparate(e >>> 0, t >>> 0);
  }
  function N_(_, e) {
    _.blendEquation(e >>> 0);
  }
  function Q_(_, e) {
    _.blendEquation(e >>> 0);
  }
  function X_(_, e, t, n, r) {
    _.blendFuncSeparate(e >>> 0, t >>> 0, n >>> 0, r >>> 0);
  }
  function Y_(_, e, t, n, r) {
    _.blendFuncSeparate(e >>> 0, t >>> 0, n >>> 0, r >>> 0);
  }
  function H_(_, e, t) {
    _.blendFunc(e >>> 0, t >>> 0);
  }
  function J_(_, e, t) {
    _.blendFunc(e >>> 0, t >>> 0);
  }
  function Z_(_, e, t, n, r, b, c, f, d, u, m) {
    _.blitFramebuffer(e, t, n, r, b, c, f, d, u >>> 0, m >>> 0);
  }
  function _e(_) {
    return _.blockSize;
  }
  function ee(_) {
    const e = _.body;
    return g(e) ? 0 : w(e);
  }
  function te(_, e) {
    const t = e.brand, n = h(t, o.__wbindgen_export, o.__wbindgen_export2), r = x;
    s().setInt32((_ >>> 0) + 4, r, true), s().setInt32((_ >>> 0) + 0, n, true);
  }
  function ne(_) {
    return _.brands;
  }
  function re(_, e, t, n) {
    _.bufferData(e >>> 0, t, n >>> 0);
  }
  function be(_, e, t, n) {
    _.bufferData(e >>> 0, t, n >>> 0);
  }
  function ce(_, e, t, n) {
    _.bufferData(e >>> 0, t, n >>> 0);
  }
  function ae(_, e, t, n) {
    _.bufferData(e >>> 0, t, n >>> 0);
  }
  function fe(_, e, t, n) {
    _.bufferSubData(e >>> 0, t, n);
  }
  function oe(_, e, t, n) {
    _.bufferSubData(e >>> 0, t, n);
  }
  function de(_) {
    return _.button;
  }
  function ue(_) {
    return _.buttons;
  }
  function ie() {
    return a(function(_, e) {
      _.cancelAnimationFrame(e);
    }, arguments);
  }
  function ge(_, e) {
    _.cancelIdleCallback(e >>> 0);
  }
  function se(_) {
    _.cancel();
  }
  function we(_, e) {
    return _.catch(e);
  }
  function le(_, e, t, n, r) {
    _.clearBufferfv(e >>> 0, t, p(n, r));
  }
  function me(_, e, t, n, r) {
    _.clearBufferiv(e >>> 0, t, I(n, r));
  }
  function pe(_, e, t, n, r) {
    _.clearBufferuiv(e >>> 0, t, P(n, r));
  }
  function xe(_, e) {
    _.clearDepth(e);
  }
  function ye(_, e) {
    _.clearDepth(e);
  }
  function he(_, e) {
    _.clearStencil(e);
  }
  function Se(_, e) {
    _.clearStencil(e);
  }
  function ve(_, e) {
    _.clearTimeout(e);
  }
  function Ie(_, e) {
    _.clear(e >>> 0);
  }
  function De(_, e) {
    _.clear(e >>> 0);
  }
  function Ae(_, e, t, n) {
    return _.clientWaitSync(e, t >>> 0, n >>> 0);
  }
  function Pe(_) {
    _.close();
  }
  function Me(_, e) {
    const t = e.code, n = h(t, o.__wbindgen_export, o.__wbindgen_export2), r = x;
    s().setInt32((_ >>> 0) + 4, r, true), s().setInt32((_ >>> 0) + 0, n, true);
  }
  function Fe(_, e, t, n, r) {
    _.colorMask(e !== 0, t !== 0, n !== 0, r !== 0);
  }
  function Te(_, e, t, n, r) {
    _.colorMask(e !== 0, t !== 0, n !== 0, r !== 0);
  }
  function ke(_, e) {
    _.compileShader(e);
  }
  function Be(_, e) {
    _.compileShader(e);
  }
  function Le(_, e, t, n, r, b, c, f, d) {
    _.compressedTexSubImage2D(e >>> 0, t, n, r, b, c, f >>> 0, d);
  }
  function Ee(_, e, t, n, r, b, c, f, d, u) {
    _.compressedTexSubImage2D(e >>> 0, t, n, r, b, c, f >>> 0, d, u);
  }
  function Ce(_, e, t, n, r, b, c, f, d) {
    _.compressedTexSubImage2D(e >>> 0, t, n, r, b, c, f >>> 0, d);
  }
  function Oe(_, e, t, n, r, b, c, f, d, u, m, y) {
    _.compressedTexSubImage3D(e >>> 0, t, n, r, b, c, f, d, u >>> 0, m, y);
  }
  function Re(_, e, t, n, r, b, c, f, d, u, m) {
    _.compressedTexSubImage3D(e >>> 0, t, n, r, b, c, f, d, u >>> 0, m);
  }
  function qe() {
    return a(function(_, e) {
      _.configure(e);
    }, arguments);
  }
  function Ge(_, e) {
    return _.contains(e);
  }
  function Ve(_) {
    return _.contentRect;
  }
  function We(_, e, t, n, r, b) {
    _.copyBufferSubData(e >>> 0, t >>> 0, n, r, b);
  }
  function ze(_, e, t, n, r, b, c, f, d) {
    _.copyTexSubImage2D(e >>> 0, t, n, r, b, c, f, d);
  }
  function Ue(_, e, t, n, r, b, c, f, d) {
    _.copyTexSubImage2D(e >>> 0, t, n, r, b, c, f, d);
  }
  function Ke(_, e, t, n, r, b, c, f, d, u) {
    _.copyTexSubImage3D(e >>> 0, t, n, r, b, c, f, d, u);
  }
  function $e() {
    return a(function(_, e) {
      return _.createBindGroupLayout(e);
    }, arguments);
  }
  function je(_, e) {
    return _.createBindGroup(e);
  }
  function Ne(_) {
    const e = _.createBuffer();
    return g(e) ? 0 : w(e);
  }
  function Qe() {
    return a(function(_, e) {
      return _.createBuffer(e);
    }, arguments);
  }
  function Xe(_) {
    const e = _.createBuffer();
    return g(e) ? 0 : w(e);
  }
  function Ye(_, e) {
    return _.createCommandEncoder(e);
  }
  function He() {
    return a(function(_, e, t) {
      return _.createElement(i(e, t));
    }, arguments);
  }
  function Je(_) {
    const e = _.createFramebuffer();
    return g(e) ? 0 : w(e);
  }
  function Ze(_) {
    const e = _.createFramebuffer();
    return g(e) ? 0 : w(e);
  }
  function _t() {
    return a(function(_, e) {
      const t = URL.createObjectURL(e), n = h(t, o.__wbindgen_export, o.__wbindgen_export2), r = x;
      s().setInt32((_ >>> 0) + 4, r, true), s().setInt32((_ >>> 0) + 0, n, true);
    }, arguments);
  }
  function et(_, e) {
    return _.createPipelineLayout(e);
  }
  function tt(_) {
    const e = _.createProgram();
    return g(e) ? 0 : w(e);
  }
  function nt(_) {
    const e = _.createProgram();
    return g(e) ? 0 : w(e);
  }
  function rt(_) {
    const e = _.createQuery();
    return g(e) ? 0 : w(e);
  }
  function bt() {
    return a(function(_, e) {
      return _.createRenderPipeline(e);
    }, arguments);
  }
  function ct(_) {
    const e = _.createRenderbuffer();
    return g(e) ? 0 : w(e);
  }
  function at(_) {
    const e = _.createRenderbuffer();
    return g(e) ? 0 : w(e);
  }
  function ft(_) {
    const e = _.createSampler();
    return g(e) ? 0 : w(e);
  }
  function ot(_, e) {
    return _.createSampler(e);
  }
  function dt(_, e) {
    return _.createShaderModule(e);
  }
  function ut(_, e) {
    const t = _.createShader(e >>> 0);
    return g(t) ? 0 : w(t);
  }
  function it(_, e) {
    const t = _.createShader(e >>> 0);
    return g(t) ? 0 : w(t);
  }
  function gt(_) {
    const e = _.createTexture();
    return g(e) ? 0 : w(e);
  }
  function st() {
    return a(function(_, e) {
      return _.createTexture(e);
    }, arguments);
  }
  function wt(_) {
    const e = _.createTexture();
    return g(e) ? 0 : w(e);
  }
  function lt(_) {
    const e = _.createVertexArrayOES();
    return g(e) ? 0 : w(e);
  }
  function mt(_) {
    const e = _.createVertexArray();
    return g(e) ? 0 : w(e);
  }
  function pt() {
    return a(function(_, e) {
      return _.createView(e);
    }, arguments);
  }
  function xt(_) {
    return _.ctrlKey;
  }
  function yt(_) {
    return _.ctrlKey;
  }
  function ht(_, e) {
    _.cullFace(e >>> 0);
  }
  function St(_, e) {
    _.cullFace(e >>> 0);
  }
  function vt(_) {
    console.debug(_);
  }
  function It(_, e) {
    _.deleteBuffer(e);
  }
  function Dt(_, e) {
    _.deleteBuffer(e);
  }
  function At(_, e) {
    _.deleteFramebuffer(e);
  }
  function Pt(_, e) {
    _.deleteFramebuffer(e);
  }
  function Mt(_, e) {
    _.deleteProgram(e);
  }
  function Ft(_, e) {
    _.deleteProgram(e);
  }
  function Tt(_, e) {
    _.deleteQuery(e);
  }
  function kt(_, e) {
    _.deleteRenderbuffer(e);
  }
  function Bt(_, e) {
    _.deleteRenderbuffer(e);
  }
  function Lt(_, e) {
    _.deleteSampler(e);
  }
  function Et(_, e) {
    _.deleteShader(e);
  }
  function Ct(_, e) {
    _.deleteShader(e);
  }
  function Ot(_, e) {
    _.deleteSync(e);
  }
  function Rt(_, e) {
    _.deleteTexture(e);
  }
  function qt(_, e) {
    _.deleteTexture(e);
  }
  function Gt(_, e) {
    _.deleteVertexArrayOES(e);
  }
  function Vt(_, e) {
    _.deleteVertexArray(e);
  }
  function Wt(_) {
    return _.deltaMode;
  }
  function zt(_) {
    return _.deltaX;
  }
  function Ut(_) {
    return _.deltaY;
  }
  function Kt(_, e) {
    _.depthFunc(e >>> 0);
  }
  function $t(_, e) {
    _.depthFunc(e >>> 0);
  }
  function jt(_, e) {
    _.depthMask(e !== 0);
  }
  function Nt(_, e) {
    _.depthMask(e !== 0);
  }
  function Qt(_, e, t) {
    _.depthRange(e, t);
  }
  function Xt(_, e, t) {
    _.depthRange(e, t);
  }
  function Yt(_) {
    return _.devicePixelContentBoxSize;
  }
  function Ht(_) {
    return _.devicePixelRatio;
  }
  function Jt(_, e) {
    _.disableVertexAttribArray(e >>> 0);
  }
  function Zt(_, e) {
    _.disableVertexAttribArray(e >>> 0);
  }
  function _n(_, e) {
    _.disable(e >>> 0);
  }
  function en(_, e) {
    _.disable(e >>> 0);
  }
  function tn(_) {
    _.disconnect();
  }
  function nn(_) {
    _.disconnect();
  }
  function rn(_) {
    const e = _.document;
    return g(e) ? 0 : w(e);
  }
  function bn(_, e, t, n, r) {
    _.drawArraysInstancedANGLE(e >>> 0, t, n, r);
  }
  function cn(_, e, t, n, r) {
    _.drawArraysInstanced(e >>> 0, t, n, r);
  }
  function an(_, e, t, n) {
    _.drawArrays(e >>> 0, t, n);
  }
  function fn(_, e, t, n) {
    _.drawArrays(e >>> 0, t, n);
  }
  function on(_, e) {
    _.drawBuffersWEBGL(e);
  }
  function dn(_, e) {
    _.drawBuffers(e);
  }
  function un(_, e, t, n, r, b) {
    _.drawElementsInstancedANGLE(e >>> 0, t, n >>> 0, r, b);
  }
  function gn(_, e, t, n, r, b) {
    _.drawElementsInstanced(e >>> 0, t, n >>> 0, r, b);
  }
  function sn(_, e, t, n, r, b) {
    _.drawIndexed(e >>> 0, t >>> 0, n >>> 0, r, b >>> 0);
  }
  function wn(_, e) {
    _.enableVertexAttribArray(e >>> 0);
  }
  function ln(_, e) {
    _.enableVertexAttribArray(e >>> 0);
  }
  function mn(_, e) {
    _.enable(e >>> 0);
  }
  function pn(_, e) {
    _.enable(e >>> 0);
  }
  function xn(_, e) {
    _.endQuery(e >>> 0);
  }
  function yn(_) {
    _.end();
  }
  function hn(_, e) {
    let t, n;
    try {
      t = _, n = e, console.error(i(_, e));
    } finally {
      o.__wbindgen_export3(t, n, 1);
    }
  }
  function Sn(_, e) {
    console.error(_, e);
  }
  function vn(_) {
    console.error(_);
  }
  function In(_, e, t) {
    const n = _.fenceSync(e >>> 0, t >>> 0);
    return g(n) ? 0 : w(n);
  }
  function Dn(_, e) {
    return _.finish(e);
  }
  function An(_) {
    _.finish();
  }
  function Pn(_) {
    return _.finish();
  }
  function Mn(_) {
    _.finish();
  }
  function Fn(_) {
    _.flush();
  }
  function Tn(_) {
    _.flush();
  }
  function kn() {
    return a(function(_) {
      _.focus();
    }, arguments);
  }
  function Bn(_, e, t, n, r) {
    _.framebufferRenderbuffer(e >>> 0, t >>> 0, n >>> 0, r);
  }
  function Ln(_, e, t, n, r) {
    _.framebufferRenderbuffer(e >>> 0, t >>> 0, n >>> 0, r);
  }
  function En(_, e, t, n, r, b) {
    _.framebufferTexture2D(e >>> 0, t >>> 0, n >>> 0, r, b);
  }
  function Cn(_, e, t, n, r, b) {
    _.framebufferTexture2D(e >>> 0, t >>> 0, n >>> 0, r, b);
  }
  function On(_, e, t, n, r, b) {
    _.framebufferTextureLayer(e >>> 0, t >>> 0, n, r, b);
  }
  function Rn(_, e, t, n, r, b, c) {
    _.framebufferTextureMultiviewOVR(e >>> 0, t >>> 0, n, r, b, c);
  }
  function qn(_, e) {
    _.frontFace(e >>> 0);
  }
  function Gn(_, e) {
    _.frontFace(e >>> 0);
  }
  function Vn(_) {
    const e = _.fullscreenElement;
    return g(e) ? 0 : w(e);
  }
  function Wn(_, e, t, n) {
    _.getBufferSubData(e >>> 0, t, n);
  }
  function zn(_) {
    return _.getCoalescedEvents();
  }
  function Un(_) {
    return _.getCoalescedEvents;
  }
  function Kn() {
    return a(function(_, e) {
      const t = _.getComputedStyle(e);
      return g(t) ? 0 : w(t);
    }, arguments);
  }
  function $n() {
    return a(function(_, e, t) {
      const n = _.getContext(i(e, t));
      return g(n) ? 0 : w(n);
    }, arguments);
  }
  function jn() {
    return a(function(_, e, t, n) {
      const r = _.getContext(i(e, t), n);
      return g(r) ? 0 : w(r);
    }, arguments);
  }
  function Nn() {
    return a(function(_, e, t) {
      const n = _.getContext(i(e, t));
      return g(n) ? 0 : w(n);
    }, arguments);
  }
  function Qn() {
    return a(function(_, e, t, n) {
      const r = _.getContext(i(e, t), n);
      return g(r) ? 0 : w(r);
    }, arguments);
  }
  function Xn() {
    return a(function(_) {
      return _.getCurrentTexture();
    }, arguments);
  }
  function Yn(_, e, t) {
    const n = _.getElementById(i(e, t));
    return g(n) ? 0 : w(n);
  }
  function Hn() {
    return a(function(_, e, t) {
      const n = _.getExtension(i(e, t));
      return g(n) ? 0 : w(n);
    }, arguments);
  }
  function Jn() {
    return a(function(_, e, t) {
      return _.getIndexedParameter(e >>> 0, t >>> 0);
    }, arguments);
  }
  function Zn() {
    return a(function(_, e, t) {
      return _.getMappedRange(e, t);
    }, arguments);
  }
  function _r(_, e) {
    return Object.getOwnPropertyDescriptor(_, e);
  }
  function er() {
    return a(function(_, e) {
      return _.getParameter(e >>> 0);
    }, arguments);
  }
  function tr() {
    return a(function(_, e) {
      return _.getParameter(e >>> 0);
    }, arguments);
  }
  function nr(_) {
    const e = _.getPreferredCanvasFormat();
    return (D.indexOf(e) + 1 || 102) - 1;
  }
  function rr(_, e, t) {
    const n = e.getProgramInfoLog(t);
    var r = g(n) ? 0 : h(n, o.__wbindgen_export, o.__wbindgen_export2), b = x;
    s().setInt32((_ >>> 0) + 4, b, true), s().setInt32((_ >>> 0) + 0, r, true);
  }
  function br(_, e, t) {
    const n = e.getProgramInfoLog(t);
    var r = g(n) ? 0 : h(n, o.__wbindgen_export, o.__wbindgen_export2), b = x;
    s().setInt32((_ >>> 0) + 4, b, true), s().setInt32((_ >>> 0) + 0, r, true);
  }
  function cr(_, e, t) {
    return _.getProgramParameter(e, t >>> 0);
  }
  function ar(_, e, t) {
    return _.getProgramParameter(e, t >>> 0);
  }
  function fr() {
    return a(function(_, e, t, n) {
      const r = e.getPropertyValue(i(t, n)), b = h(r, o.__wbindgen_export, o.__wbindgen_export2), c = x;
      s().setInt32((_ >>> 0) + 4, c, true), s().setInt32((_ >>> 0) + 0, b, true);
    }, arguments);
  }
  function or(_, e, t) {
    return _.getQueryParameter(e, t >>> 0);
  }
  function dr(_, e, t) {
    const n = e.getShaderInfoLog(t);
    var r = g(n) ? 0 : h(n, o.__wbindgen_export, o.__wbindgen_export2), b = x;
    s().setInt32((_ >>> 0) + 4, b, true), s().setInt32((_ >>> 0) + 0, r, true);
  }
  function ur(_, e, t) {
    const n = e.getShaderInfoLog(t);
    var r = g(n) ? 0 : h(n, o.__wbindgen_export, o.__wbindgen_export2), b = x;
    s().setInt32((_ >>> 0) + 4, b, true), s().setInt32((_ >>> 0) + 0, r, true);
  }
  function ir(_, e, t) {
    return _.getShaderParameter(e, t >>> 0);
  }
  function gr(_, e, t) {
    return _.getShaderParameter(e, t >>> 0);
  }
  function sr(_) {
    const e = _.getSupportedExtensions();
    return g(e) ? 0 : w(e);
  }
  function wr(_) {
    const e = _.getSupportedProfiles();
    return g(e) ? 0 : w(e);
  }
  function lr(_, e, t) {
    return _.getSyncParameter(e, t >>> 0);
  }
  function mr(_, e, t, n) {
    return _.getUniformBlockIndex(e, i(t, n));
  }
  function pr(_, e, t, n) {
    const r = _.getUniformLocation(e, i(t, n));
    return g(r) ? 0 : w(r);
  }
  function xr(_, e, t, n) {
    const r = _.getUniformLocation(e, i(t, n));
    return g(r) ? 0 : w(r);
  }
  function yr(_, e) {
    const t = _[e >>> 0];
    return g(t) ? 0 : w(t);
  }
  function hr(_, e) {
    return _[e >>> 0];
  }
  function Sr(_, e) {
    return _[e >>> 0];
  }
  function vr(_) {
    return _.gpu;
  }
  function Ir(_) {
    return _.height;
  }
  function Dr(_, e, t) {
    return _.includes(e, t);
  }
  function Ar(_) {
    console.info(_);
  }
  function Pr(_) {
    return _.inlineSize;
  }
  function Mr(_) {
    let e;
    try {
      e = _ instanceof HTMLCanvasElement;
    } catch {
      e = false;
    }
    return e;
  }
  function Fr(_) {
    let e;
    try {
      e = _ instanceof WebGL2RenderingContext;
    } catch {
      e = false;
    }
    return e;
  }
  function Tr(_) {
    let e;
    try {
      e = _ instanceof Window;
    } catch {
      e = false;
    }
    return e;
  }
  function kr() {
    return a(function(_, e, t) {
      _.invalidateFramebuffer(e >>> 0, t);
    }, arguments);
  }
  function Br(_) {
    return _.isIntersecting;
  }
  function Lr(_, e) {
    return Object.is(_, e);
  }
  function Er(_, e) {
    const t = e.key, n = h(t, o.__wbindgen_export, o.__wbindgen_export2), r = x;
    s().setInt32((_ >>> 0) + 4, r, true), s().setInt32((_ >>> 0) + 0, n, true);
  }
  function Cr(_, e) {
    const t = e.label, n = h(t, o.__wbindgen_export, o.__wbindgen_export2), r = x;
    s().setInt32((_ >>> 0) + 4, r, true), s().setInt32((_ >>> 0) + 0, n, true);
  }
  function Or(_) {
    return _.length;
  }
  function Rr(_) {
    return _.length;
  }
  function qr(_, e) {
    _.linkProgram(e);
  }
  function Gr(_, e) {
    _.linkProgram(e);
  }
  function Vr(_) {
    return _.location;
  }
  function Wr(_) {
    console.log(_);
  }
  function zr(_, e, t, n) {
    return _.mapAsync(e >>> 0, t, n);
  }
  function Ur() {
    return a(function(_, e, t) {
      const n = _.matchMedia(i(e, t));
      return g(n) ? 0 : w(n);
    }, arguments);
  }
  function Kr(_) {
    return _.matches;
  }
  function $r(_, e) {
    const t = e.media, n = h(t, o.__wbindgen_export, o.__wbindgen_export2), r = x;
    s().setInt32((_ >>> 0) + 4, r, true), s().setInt32((_ >>> 0) + 0, n, true);
  }
  function jr(_) {
    return _.metaKey;
  }
  function Nr(_) {
    return _.metaKey;
  }
  function Qr(_) {
    return _.movementX;
  }
  function Xr(_) {
    return _.movementY;
  }
  function Yr(_) {
    return _.navigator;
  }
  function Hr(_) {
    return _.navigator;
  }
  function Jr() {
    return a(function(_, e) {
      return new OffscreenCanvas(_ >>> 0, e >>> 0);
    }, arguments);
  }
  function Zr() {
    return new Array();
  }
  function _b() {
    return a(function() {
      return new MessageChannel();
    }, arguments);
  }
  function eb() {
    return a(function() {
      return new AbortController();
    }, arguments);
  }
  function tb() {
    return a(function(_) {
      return new IntersectionObserver(_);
    }, arguments);
  }
  function nb() {
    return new Error();
  }
  function rb() {
    return a(function(_) {
      return new ResizeObserver(_);
    }, arguments);
  }
  function bb() {
    return new Object();
  }
  function cb() {
    return a(function(_, e) {
      return new Worker(i(_, e));
    }, arguments);
  }
  function ab() {
    return new Object();
  }
  function fb(_, e, t) {
    return new Uint8Array(_, e >>> 0, t >>> 0);
  }
  function ob() {
    return a(function(_, e) {
      return new Blob(_, e);
    }, arguments);
  }
  function db(_) {
    return _.now();
  }
  function ub(_, e) {
    _.observe(e);
  }
  function ib(_, e) {
    _.observe(e);
  }
  function gb(_, e, t) {
    _.observe(e, t);
  }
  function sb(_) {
    return Array.of(_);
  }
  function wb(_, e) {
    return Array.of(_, e);
  }
  function lb(_) {
    return _.offsetX;
  }
  function mb(_) {
    return _.offsetY;
  }
  function pb(_) {
    return _.onSubmittedWorkDone();
  }
  function xb(_) {
    return _.performance;
  }
  function yb(_) {
    return _.persisted;
  }
  function hb(_, e, t) {
    _.pixelStorei(e >>> 0, t);
  }
  function Sb(_, e, t) {
    _.pixelStorei(e >>> 0, t);
  }
  function vb(_) {
    _.play();
  }
  function Ib(_) {
    return _.pointerId;
  }
  function Db(_, e) {
    const t = e.pointerType, n = h(t, o.__wbindgen_export, o.__wbindgen_export2), r = x;
    s().setInt32((_ >>> 0) + 4, r, true), s().setInt32((_ >>> 0) + 0, n, true);
  }
  function Ab(_, e, t) {
    _.polygonOffset(e, t);
  }
  function Pb(_, e, t) {
    _.polygonOffset(e, t);
  }
  function Mb(_) {
    return _.port1;
  }
  function Fb(_) {
    return _.port2;
  }
  function Tb() {
    return a(function(_, e) {
      _.postMessage(e);
    }, arguments);
  }
  function kb() {
    return a(function(_, e, t) {
      _.postMessage(e, t);
    }, arguments);
  }
  function Bb(_, e, t) {
    return _.postTask(e, t);
  }
  function Lb(_) {
    return _.pressure;
  }
  function Eb(_) {
    _.preventDefault();
  }
  function Cb() {
    return ResizeObserverEntry.prototype;
  }
  function Ob(_, e, t) {
    Uint8Array.prototype.set.call(q(_, e), t);
  }
  function Rb(_, e) {
    return _.push(e);
  }
  function qb(_, e, t) {
    _.queryCounterEXT(e, t >>> 0);
  }
  function Gb() {
    return a(function(_, e, t) {
      return _.querySelectorAll(i(e, t));
    }, arguments);
  }
  function Vb() {
    return a(function(_, e, t) {
      const n = _.querySelector(i(e, t));
      return g(n) ? 0 : w(n);
    }, arguments);
  }
  function Wb(_) {
    return _.queueMicrotask;
  }
  function zb(_) {
    queueMicrotask(_);
  }
  function Ub(_, e) {
    _.queueMicrotask(e);
  }
  function Kb(_) {
    return _.queue;
  }
  function $b(_, e) {
    _.readBuffer(e >>> 0);
  }
  function jb() {
    return a(function(_, e, t, n, r, b, c, f) {
      _.readPixels(e, t, n, r, b >>> 0, c >>> 0, f);
    }, arguments);
  }
  function Nb() {
    return a(function(_, e, t, n, r, b, c, f) {
      _.readPixels(e, t, n, r, b >>> 0, c >>> 0, f);
    }, arguments);
  }
  function Qb() {
    return a(function(_, e, t, n, r, b, c, f) {
      _.readPixels(e, t, n, r, b >>> 0, c >>> 0, f);
    }, arguments);
  }
  function Xb() {
    return a(function(_, e, t, n) {
      _.removeEventListener(i(e, t), n);
    }, arguments);
  }
  function Yb() {
    return a(function(_, e) {
      _.removeListener(e);
    }, arguments);
  }
  function Hb() {
    return a(function(_, e, t, n) {
      const r = e.removeProperty(i(t, n)), b = h(r, o.__wbindgen_export, o.__wbindgen_export2), c = x;
      s().setInt32((_ >>> 0) + 4, c, true), s().setInt32((_ >>> 0) + 0, b, true);
    }, arguments);
  }
  function Jb(_, e, t, n, r, b) {
    _.renderbufferStorageMultisample(e >>> 0, t, n >>> 0, r, b);
  }
  function Zb(_, e, t, n, r) {
    _.renderbufferStorage(e >>> 0, t >>> 0, n, r);
  }
  function _c(_, e, t, n, r) {
    _.renderbufferStorage(e >>> 0, t >>> 0, n, r);
  }
  function ec(_) {
    return _.repeat;
  }
  function tc(_, e) {
    return _.requestAdapter(e);
  }
  function nc() {
    return a(function(_, e) {
      return _.requestAnimationFrame(e);
    }, arguments);
  }
  function rc(_, e) {
    return _.requestDevice(e);
  }
  function bc(_) {
    return _.requestFullscreen();
  }
  function cc(_) {
    return _.requestFullscreen;
  }
  function ac(_) {
    return _.requestIdleCallback;
  }
  function fc() {
    return a(function(_, e) {
      return _.requestIdleCallback(e);
    }, arguments);
  }
  function oc(_) {
    return Promise.resolve(_);
  }
  function dc() {
    return a(function(_, e) {
      URL.revokeObjectURL(i(_, e));
    }, arguments);
  }
  function uc(_, e, t, n) {
    _.samplerParameterf(e, t >>> 0, n);
  }
  function ic(_, e, t, n) {
    _.samplerParameteri(e, t >>> 0, n);
  }
  function gc(_) {
    return _.scheduler;
  }
  function sc(_) {
    return _.scheduler;
  }
  function wc(_, e, t, n, r) {
    _.scissor(e, t, n, r);
  }
  function lc(_, e, t, n, r) {
    _.scissor(e, t, n, r);
  }
  function mc() {
    return a(function(_, e, t, n, r) {
      _.setAttribute(i(e, t), i(n, r));
    }, arguments);
  }
  function pc(_, e, t) {
    _.setBindGroup(e >>> 0, t);
  }
  function xc() {
    return a(function(_, e, t, n, r, b, c) {
      _.setBindGroup(e >>> 0, t, P(n, r), b, c >>> 0);
    }, arguments);
  }
  function yc(_, e, t, n) {
    _.setIndexBuffer(e, U[t], n);
  }
  function hc(_, e, t, n, r) {
    _.setIndexBuffer(e, U[t], n, r);
  }
  function Sc(_, e) {
    _.setPipeline(e);
  }
  function vc() {
    return a(function(_, e) {
      _.setPointerCapture(e);
    }, arguments);
  }
  function Ic() {
    return a(function(_, e, t, n, r) {
      _.setProperty(i(e, t), i(n, r));
    }, arguments);
  }
  function Dc() {
    return a(function(_, e) {
      return _.setTimeout(e);
    }, arguments);
  }
  function Ac() {
    return a(function(_, e, t) {
      return _.setTimeout(e, t);
    }, arguments);
  }
  function Pc(_, e, t, n, r) {
    _.setVertexBuffer(e >>> 0, t, n, r);
  }
  function Mc(_, e, t, n) {
    _.setVertexBuffer(e >>> 0, t, n);
  }
  function Fc(_, e, t) {
    _.set(e, t >>> 0);
  }
  function Tc() {
    return a(function(_, e, t) {
      return Reflect.set(_, e, t);
    }, arguments);
  }
  function kc(_, e) {
    _.a = e;
  }
  function Bc(_, e) {
    _.access = Wi[e];
  }
  function Lc(_, e) {
    _.addressModeU = W[e];
  }
  function Ec(_, e) {
    _.addressModeV = W[e];
  }
  function Cc(_, e) {
    _.addressModeW = W[e];
  }
  function Oc(_, e) {
    _.alpha = e;
  }
  function Rc(_, e) {
    _.alphaMode = Li[e];
  }
  function qc(_, e) {
    _.alphaToCoverageEnabled = e !== 0;
  }
  function Gc(_, e) {
    _.arrayLayerCount = e >>> 0;
  }
  function Vc(_, e) {
    _.arrayStride = e;
  }
  function Wc(_, e) {
    _.aspect = H[e];
  }
  function zc(_, e) {
    _.aspect = H[e];
  }
  function Uc(_, e, t) {
    _.attributes = v(e, t);
  }
  function Kc(_, e) {
    _.b = e;
  }
  function $c(_, e) {
    _.baseArrayLayer = e >>> 0;
  }
  function jc(_, e) {
    _.baseMipLevel = e >>> 0;
  }
  function Nc(_, e) {
    _.beginningOfPassWriteIndex = e >>> 0;
  }
  function Qc(_, e, t) {
    _.bindGroupLayouts = v(e, t);
  }
  function Xc(_, e) {
    _.binding = e >>> 0;
  }
  function Yc(_, e) {
    _.binding = e >>> 0;
  }
  function Hc(_, e) {
    _.blend = e;
  }
  function Jc(_, e) {
    _.box = ji[e];
  }
  function Zc(_, e) {
    _.buffer = e;
  }
  function _a(_, e) {
    _.buffer = e;
  }
  function ea(_, e, t) {
    _.buffers = v(e, t);
  }
  function ta(_, e) {
    _.bytesPerRow = e >>> 0;
  }
  function na(_, e) {
    _.clearValue = e;
  }
  function ra(_, e, t) {
    _.code = i(e, t);
  }
  function ba(_, e) {
    _.color = e;
  }
  function ca(_, e, t) {
    _.colorAttachments = v(e, t);
  }
  function aa(_, e) {
    _.compare = z[e];
  }
  function fa(_, e) {
    _.compare = z[e];
  }
  function oa(_, e) {
    _.count = e >>> 0;
  }
  function da(_, e) {
    _.cullMode = Ci[e];
  }
  function ua(_, e) {
    _.defaultQueue = e;
  }
  function ia(_, e) {
    _.depthBias = e;
  }
  function ga(_, e) {
    _.depthBiasClamp = e;
  }
  function sa(_, e) {
    _.depthBiasSlopeScale = e;
  }
  function wa(_, e) {
    _.depthClearValue = e;
  }
  function la(_, e) {
    _.depthCompare = z[e];
  }
  function ma(_, e) {
    _.depthFailOp = $[e];
  }
  function pa(_, e) {
    _.depthLoadOp = K[e];
  }
  function xa(_, e) {
    _.depthOrArrayLayers = e >>> 0;
  }
  function ya(_, e) {
    _.depthReadOnly = e !== 0;
  }
  function ha(_, e) {
    _.depthSlice = e >>> 0;
  }
  function Sa(_, e) {
    _.depthStencil = e;
  }
  function va(_, e) {
    _.depthStencilAttachment = e;
  }
  function Ia(_, e) {
    _.depthStoreOp = j[e];
  }
  function Da(_, e) {
    _.depthWriteEnabled = e !== 0;
  }
  function Aa(_, e) {
    _.device = e;
  }
  function Pa(_, e) {
    _.dimension = N[e];
  }
  function Ma(_, e) {
    _.dimension = zi[e];
  }
  function Fa(_, e) {
    _.dstFactor = X[e];
  }
  function Ta(_, e) {
    _.endOfPassWriteIndex = e >>> 0;
  }
  function ka(_, e, t) {
    _.entries = v(e, t);
  }
  function Ba(_, e, t) {
    _.entries = v(e, t);
  }
  function La(_, e, t) {
    _.entryPoint = i(e, t);
  }
  function Ea(_, e, t) {
    _.entryPoint = i(e, t);
  }
  function Ca(_, e) {
    _.externalTexture = e;
  }
  function Oa(_, e) {
    _.failOp = $[e];
  }
  function Ra(_, e) {
    _.format = D[e];
  }
  function qa(_, e) {
    _.format = D[e];
  }
  function Ga(_, e) {
    _.format = D[e];
  }
  function Va(_, e) {
    _.format = D[e];
  }
  function Wa(_, e) {
    _.format = D[e];
  }
  function za(_, e) {
    _.format = D[e];
  }
  function Ua(_, e) {
    _.format = Ki[e];
  }
  function Ka(_, e) {
    _.fragment = e;
  }
  function $a(_, e) {
    _.frontFace = Oi[e];
  }
  function ja(_, e) {
    _.g = e;
  }
  function Na(_, e) {
    _.hasDynamicOffset = e !== 0;
  }
  function Qa(_, e) {
    _.height = e >>> 0;
  }
  function Xa(_, e) {
    _.height = e >>> 0;
  }
  function Ya(_, e) {
    _.height = e >>> 0;
  }
  function Ha(_, e, t) {
    _.label = i(e, t);
  }
  function Ja(_, e, t) {
    _.label = i(e, t);
  }
  function Za(_, e, t) {
    _.label = i(e, t);
  }
  function _f(_, e, t) {
    _.label = i(e, t);
  }
  function ef(_, e, t) {
    _.label = i(e, t);
  }
  function tf(_, e, t) {
    _.label = i(e, t);
  }
  function nf(_, e, t) {
    _.label = i(e, t);
  }
  function rf(_, e, t) {
    _.label = i(e, t);
  }
  function bf(_, e, t) {
    _.label = i(e, t);
  }
  function cf(_, e, t) {
    _.label = i(e, t);
  }
  function af(_, e, t) {
    _.label = i(e, t);
  }
  function ff(_, e, t) {
    _.label = i(e, t);
  }
  function of(_, e, t) {
    _.label = i(e, t);
  }
  function df(_, e, t) {
    _.label = i(e, t);
  }
  function uf(_, e) {
    _.layout = e;
  }
  function gf(_, e) {
    _.layout = e;
  }
  function sf(_, e) {
    _.layout = Ti[e];
  }
  function wf(_, e) {
    _.loadOp = K[e];
  }
  function lf(_, e) {
    _.lodMaxClamp = e;
  }
  function mf(_, e) {
    _.lodMinClamp = e;
  }
  function pf(_, e) {
    _.magFilter = Y[e];
  }
  function xf(_, e) {
    _.mappedAtCreation = e !== 0;
  }
  function yf(_, e) {
    _.mask = e >>> 0;
  }
  function hf(_, e) {
    _.maxAnisotropy = e;
  }
  function Sf(_, e) {
    _.minBindingSize = e;
  }
  function vf(_, e) {
    _.minFilter = Y[e];
  }
  function If(_, e) {
    _.mipLevelCount = e >>> 0;
  }
  function Df(_, e) {
    _.mipLevelCount = e >>> 0;
  }
  function Af(_, e) {
    _.mipLevel = e >>> 0;
  }
  function Pf(_, e) {
    _.mipmapFilter = Ri[e];
  }
  function Mf(_, e) {
    _.mode = Ei[e];
  }
  function Ff(_, e) {
    _.module = e;
  }
  function Tf(_, e) {
    _.module = e;
  }
  function kf(_, e) {
    _.multisample = e;
  }
  function Bf(_, e) {
    _.multisampled = e !== 0;
  }
  function Lf(_, e) {
    _.offset = e;
  }
  function Ef(_, e) {
    _.offset = e;
  }
  function Cf(_, e) {
    _.offset = e;
  }
  function Of(_, e) {
    _.onmessage = e;
  }
  function Rf(_, e) {
    _.operation = ki[e];
  }
  function qf(_, e) {
    _.origin = e;
  }
  function Gf(_, e) {
    _.passOp = $[e];
  }
  function Vf(_, e) {
    _.powerPreference = qi[e];
  }
  function Wf(_, e) {
    _.primitive = e;
  }
  function zf(_, e) {
    _.querySet = e;
  }
  function Uf(_, e) {
    _.r = e;
  }
  function Kf(_, e, t) {
    _.requiredFeatures = v(e, t);
  }
  function $f(_, e) {
    _.requiredLimits = e;
  }
  function jf(_, e) {
    _.resolveTarget = e;
  }
  function Nf(_, e) {
    _.resource = e;
  }
  function Qf(_, e) {
    _.resource = e;
  }
  function Xf(_, e) {
    _.resource = e;
  }
  function Yf(_, e) {
    _.resource = e;
  }
  function Hf(_, e) {
    _.rowsPerImage = e >>> 0;
  }
  function Jf(_, e) {
    _.sampleCount = e >>> 0;
  }
  function Zf(_, e) {
    _.sampleType = Ui[e];
  }
  function _o(_, e) {
    _.sampler = e;
  }
  function eo(_, e) {
    _.shaderLocation = e >>> 0;
  }
  function to(_, e) {
    _.size = e;
  }
  function no(_, e) {
    _.size = e;
  }
  function ro(_, e) {
    _.size = e;
  }
  function bo(_, e) {
    _.srcFactor = X[e];
  }
  function co(_, e) {
    _.stencilBack = e;
  }
  function ao(_, e) {
    _.stencilClearValue = e >>> 0;
  }
  function fo(_, e) {
    _.stencilFront = e;
  }
  function oo(_, e) {
    _.stencilLoadOp = K[e];
  }
  function uo(_, e) {
    _.stencilReadMask = e >>> 0;
  }
  function io(_, e) {
    _.stencilReadOnly = e !== 0;
  }
  function go(_, e) {
    _.stencilStoreOp = j[e];
  }
  function so(_, e) {
    _.stencilWriteMask = e >>> 0;
  }
  function wo(_, e) {
    _.stepMode = $i[e];
  }
  function lo(_, e) {
    _.storageTexture = e;
  }
  function mo(_, e) {
    _.storeOp = j[e];
  }
  function po(_, e) {
    _.stripIndexFormat = U[e];
  }
  function xo(_, e, t) {
    _.swizzle = i(e, t);
  }
  function yo(_, e, t) {
    _.targets = v(e, t);
  }
  function ho(_, e) {
    _.texture = e;
  }
  function So(_, e) {
    _.texture = e;
  }
  function vo(_, e) {
    _.timestampWrites = e;
  }
  function Io(_, e) {
    _.toneMapping = e;
  }
  function Do(_, e) {
    _.topology = Gi[e];
  }
  function Ao(_, e) {
    _.type = Vi[e];
  }
  function Po(_, e, t) {
    _.type = i(e, t);
  }
  function Mo(_, e) {
    _.type = Bi[e];
  }
  function Fo(_, e) {
    _.unclippedDepth = e !== 0;
  }
  function To(_, e) {
    _.usage = e >>> 0;
  }
  function ko(_, e) {
    _.usage = e >>> 0;
  }
  function Bo(_, e) {
    _.usage = e >>> 0;
  }
  function Lo(_, e) {
    _.usage = e >>> 0;
  }
  function Eo(_, e) {
    _.vertex = e;
  }
  function Co(_, e) {
    _.viewDimension = N[e];
  }
  function Oo(_, e) {
    _.viewDimension = N[e];
  }
  function Ro(_, e, t) {
    _.viewFormats = v(e, t);
  }
  function qo(_, e, t) {
    _.viewFormats = v(e, t);
  }
  function Go(_, e) {
    _.view = e;
  }
  function Vo(_, e) {
    _.view = e;
  }
  function Wo(_, e) {
    _.visibility = e >>> 0;
  }
  function zo(_, e) {
    _.width = e >>> 0;
  }
  function Uo(_, e) {
    _.width = e >>> 0;
  }
  function Ko(_, e) {
    _.width = e >>> 0;
  }
  function $o(_, e) {
    _.writeMask = e >>> 0;
  }
  function jo(_, e) {
    _.x = e >>> 0;
  }
  function No(_, e) {
    _.y = e >>> 0;
  }
  function Qo(_, e) {
    _.z = e >>> 0;
  }
  function Xo(_, e, t, n) {
    _.shaderSource(e, i(t, n));
  }
  function Yo(_, e, t, n) {
    _.shaderSource(e, i(t, n));
  }
  function Ho(_) {
    return _.shiftKey;
  }
  function Jo(_) {
    return _.shiftKey;
  }
  function Zo(_) {
    return _.signal;
  }
  function _d(_, e) {
    const t = e.stack, n = h(t, o.__wbindgen_export, o.__wbindgen_export2), r = x;
    s().setInt32((_ >>> 0) + 4, r, true), s().setInt32((_ >>> 0) + 0, n, true);
  }
  function ed(_) {
    _.start();
  }
  function td() {
    const _ = typeof globalThis > "u" ? void 0 : globalThis;
    return g(_) ? 0 : w(_);
  }
  function nd() {
    const _ = typeof global > "u" ? void 0 : global;
    return g(_) ? 0 : w(_);
  }
  function rd() {
    const _ = typeof self > "u" ? void 0 : self;
    return g(_) ? 0 : w(_);
  }
  function bd() {
    const _ = typeof window > "u" ? void 0 : window;
    return g(_) ? 0 : w(_);
  }
  function cd(_, e, t, n, r) {
    _.stencilFuncSeparate(e >>> 0, t >>> 0, n, r >>> 0);
  }
  function ad(_, e, t, n, r) {
    _.stencilFuncSeparate(e >>> 0, t >>> 0, n, r >>> 0);
  }
  function fd(_, e, t) {
    _.stencilMaskSeparate(e >>> 0, t >>> 0);
  }
  function od(_, e, t) {
    _.stencilMaskSeparate(e >>> 0, t >>> 0);
  }
  function dd(_, e) {
    _.stencilMask(e >>> 0);
  }
  function ud(_, e) {
    _.stencilMask(e >>> 0);
  }
  function id(_, e, t, n, r) {
    _.stencilOpSeparate(e >>> 0, t >>> 0, n >>> 0, r >>> 0);
  }
  function gd(_, e, t, n, r) {
    _.stencilOpSeparate(e >>> 0, t >>> 0, n >>> 0, r >>> 0);
  }
  function sd(_) {
    return _.style;
  }
  function wd(_, e, t) {
    _.submit(v(e, t));
  }
  function ld() {
    return a(function(_, e, t, n, r, b, c, f, d, u) {
      _.texImage2D(e >>> 0, t, n, r, b, c, f >>> 0, d >>> 0, u);
    }, arguments);
  }
  function md() {
    return a(function(_, e, t, n, r, b, c, f, d, u) {
      _.texImage2D(e >>> 0, t, n, r, b, c, f >>> 0, d >>> 0, u);
    }, arguments);
  }
  function pd() {
    return a(function(_, e, t, n, r, b, c, f, d, u) {
      _.texImage2D(e >>> 0, t, n, r, b, c, f >>> 0, d >>> 0, u);
    }, arguments);
  }
  function xd() {
    return a(function(_, e, t, n, r, b, c, f, d, u, m) {
      _.texImage3D(e >>> 0, t, n, r, b, c, f, d >>> 0, u >>> 0, m);
    }, arguments);
  }
  function yd() {
    return a(function(_, e, t, n, r, b, c, f, d, u, m) {
      _.texImage3D(e >>> 0, t, n, r, b, c, f, d >>> 0, u >>> 0, m);
    }, arguments);
  }
  function hd(_, e, t, n) {
    _.texParameteri(e >>> 0, t >>> 0, n);
  }
  function Sd(_, e, t, n) {
    _.texParameteri(e >>> 0, t >>> 0, n);
  }
  function vd(_, e, t, n, r, b) {
    _.texStorage2D(e >>> 0, t, n >>> 0, r, b);
  }
  function Id(_, e, t, n, r, b, c) {
    _.texStorage3D(e >>> 0, t, n >>> 0, r, b, c);
  }
  function Dd() {
    return a(function(_, e, t, n, r, b, c, f, d, u) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, f >>> 0, d >>> 0, u);
    }, arguments);
  }
  function Ad() {
    return a(function(_, e, t, n, r, b, c, f, d, u) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, f >>> 0, d >>> 0, u);
    }, arguments);
  }
  function Pd() {
    return a(function(_, e, t, n, r, b, c, f, d, u) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, f >>> 0, d >>> 0, u);
    }, arguments);
  }
  function Md() {
    return a(function(_, e, t, n, r, b, c, f, d, u) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, f >>> 0, d >>> 0, u);
    }, arguments);
  }
  function Fd() {
    return a(function(_, e, t, n, r, b, c, f, d, u) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, f >>> 0, d >>> 0, u);
    }, arguments);
  }
  function Td() {
    return a(function(_, e, t, n, r, b, c, f, d, u) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, f >>> 0, d >>> 0, u);
    }, arguments);
  }
  function kd() {
    return a(function(_, e, t, n, r, b, c, f, d, u) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, f >>> 0, d >>> 0, u);
    }, arguments);
  }
  function Bd() {
    return a(function(_, e, t, n, r, b, c, f, d, u) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, f >>> 0, d >>> 0, u);
    }, arguments);
  }
  function Ld() {
    return a(function(_, e, t, n, r, b, c, f, d, u) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, f >>> 0, d >>> 0, u);
    }, arguments);
  }
  function Ed() {
    return a(function(_, e, t, n, r, b, c, f, d, u, m, y) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, f, d, u >>> 0, m >>> 0, y);
    }, arguments);
  }
  function Cd() {
    return a(function(_, e, t, n, r, b, c, f, d, u, m, y) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, f, d, u >>> 0, m >>> 0, y);
    }, arguments);
  }
  function Od() {
    return a(function(_, e, t, n, r, b, c, f, d, u, m, y) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, f, d, u >>> 0, m >>> 0, y);
    }, arguments);
  }
  function Rd() {
    return a(function(_, e, t, n, r, b, c, f, d, u, m, y) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, f, d, u >>> 0, m >>> 0, y);
    }, arguments);
  }
  function qd() {
    return a(function(_, e, t, n, r, b, c, f, d, u, m, y) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, f, d, u >>> 0, m >>> 0, y);
    }, arguments);
  }
  function Gd() {
    return a(function(_, e, t, n, r, b, c, f, d, u, m, y) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, f, d, u >>> 0, m >>> 0, y);
    }, arguments);
  }
  function Vd() {
    return a(function(_, e, t, n, r, b, c, f, d, u, m, y) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, f, d, u >>> 0, m >>> 0, y);
    }, arguments);
  }
  function Wd() {
    return a(function(_, e, t, n, r, b, c, f, d, u, m, y) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, f, d, u >>> 0, m >>> 0, y);
    }, arguments);
  }
  function zd(_, e, t) {
    return _.then(e, t);
  }
  function Ud(_, e) {
    return _.then(e);
  }
  function Kd(_) {
    _.unconfigure();
  }
  function $d(_, e, t) {
    _.uniform1f(e, t);
  }
  function jd(_, e, t) {
    _.uniform1f(e, t);
  }
  function Nd(_, e, t) {
    _.uniform1i(e, t);
  }
  function Qd(_, e, t) {
    _.uniform1i(e, t);
  }
  function Xd(_, e, t) {
    _.uniform1ui(e, t >>> 0);
  }
  function Yd(_, e, t, n) {
    _.uniform2fv(e, p(t, n));
  }
  function Hd(_, e, t, n) {
    _.uniform2fv(e, p(t, n));
  }
  function Jd(_, e, t, n) {
    _.uniform2iv(e, I(t, n));
  }
  function Zd(_, e, t, n) {
    _.uniform2iv(e, I(t, n));
  }
  function _u(_, e, t, n) {
    _.uniform2uiv(e, P(t, n));
  }
  function eu(_, e, t, n) {
    _.uniform3fv(e, p(t, n));
  }
  function tu(_, e, t, n) {
    _.uniform3fv(e, p(t, n));
  }
  function nu(_, e, t, n) {
    _.uniform3iv(e, I(t, n));
  }
  function ru(_, e, t, n) {
    _.uniform3iv(e, I(t, n));
  }
  function bu(_, e, t, n) {
    _.uniform3uiv(e, P(t, n));
  }
  function cu(_, e, t, n, r, b) {
    _.uniform4f(e, t, n, r, b);
  }
  function au(_, e, t, n, r, b) {
    _.uniform4f(e, t, n, r, b);
  }
  function fu(_, e, t, n) {
    _.uniform4fv(e, p(t, n));
  }
  function ou(_, e, t, n) {
    _.uniform4fv(e, p(t, n));
  }
  function du(_, e, t, n) {
    _.uniform4iv(e, I(t, n));
  }
  function uu(_, e, t, n) {
    _.uniform4iv(e, I(t, n));
  }
  function iu(_, e, t, n) {
    _.uniform4uiv(e, P(t, n));
  }
  function gu(_, e, t, n) {
    _.uniformBlockBinding(e, t >>> 0, n >>> 0);
  }
  function su(_, e, t, n, r) {
    _.uniformMatrix2fv(e, t !== 0, p(n, r));
  }
  function wu(_, e, t, n, r) {
    _.uniformMatrix2fv(e, t !== 0, p(n, r));
  }
  function lu(_, e, t, n, r) {
    _.uniformMatrix2x3fv(e, t !== 0, p(n, r));
  }
  function mu(_, e, t, n, r) {
    _.uniformMatrix2x4fv(e, t !== 0, p(n, r));
  }
  function pu(_, e, t, n, r) {
    _.uniformMatrix3fv(e, t !== 0, p(n, r));
  }
  function xu(_, e, t, n, r) {
    _.uniformMatrix3fv(e, t !== 0, p(n, r));
  }
  function yu(_, e, t, n, r) {
    _.uniformMatrix3x2fv(e, t !== 0, p(n, r));
  }
  function hu(_, e, t, n, r) {
    _.uniformMatrix3x4fv(e, t !== 0, p(n, r));
  }
  function Su(_, e, t, n, r) {
    _.uniformMatrix4fv(e, t !== 0, p(n, r));
  }
  function vu(_, e, t, n, r) {
    _.uniformMatrix4fv(e, t !== 0, p(n, r));
  }
  function Iu(_, e, t, n, r) {
    _.uniformMatrix4x2fv(e, t !== 0, p(n, r));
  }
  function Du(_, e, t, n, r) {
    _.uniformMatrix4x3fv(e, t !== 0, p(n, r));
  }
  function Au(_) {
    _.unmap();
  }
  function Pu(_, e) {
    _.unobserve(e);
  }
  function Mu(_, e) {
    _.useProgram(e);
  }
  function Fu(_, e) {
    _.useProgram(e);
  }
  function Tu(_) {
    const e = _.userAgentData;
    return g(e) ? 0 : w(e);
  }
  function ku() {
    return a(function(_, e) {
      const t = e.userAgent, n = h(t, o.__wbindgen_export, o.__wbindgen_export2), r = x;
      s().setInt32((_ >>> 0) + 4, r, true), s().setInt32((_ >>> 0) + 0, n, true);
    }, arguments);
  }
  function Bu(_, e, t) {
    _.vertexAttribDivisorANGLE(e >>> 0, t >>> 0);
  }
  function Lu(_, e, t) {
    _.vertexAttribDivisor(e >>> 0, t >>> 0);
  }
  function Eu(_, e, t, n, r, b) {
    _.vertexAttribIPointer(e >>> 0, t, n >>> 0, r, b);
  }
  function Cu(_, e, t, n, r, b, c) {
    _.vertexAttribPointer(e >>> 0, t, n >>> 0, r !== 0, b, c);
  }
  function Ou(_, e, t, n, r, b, c) {
    _.vertexAttribPointer(e >>> 0, t, n >>> 0, r !== 0, b, c);
  }
  function Ru(_, e, t, n, r) {
    _.viewport(e, t, n, r);
  }
  function qu(_, e, t, n, r) {
    _.viewport(e, t, n, r);
  }
  function Gu(_) {
    const e = _.visibilityState;
    return (Ni.indexOf(e) + 1 || 3) - 1;
  }
  function Vu(_) {
    console.warn(_);
  }
  function Wu(_) {
    const e = _.webkitFullscreenElement;
    return g(e) ? 0 : w(e);
  }
  function zu(_) {
    _.webkitRequestFullscreen();
  }
  function Uu(_) {
    return _.width;
  }
  function Ku() {
    return a(function(_, e, t, n, r, b, c) {
      _.writeBuffer(e, t, q(n, r), b, c);
    }, arguments);
  }
  function $u() {
    return a(function(_, e, t, n, r, b) {
      _.writeTexture(e, q(t, n), r, b);
    }, arguments);
  }
  function ju(_, e) {
    return S(_, e, mi);
  }
  function Nu(_, e) {
    return S(_, e, Ai);
  }
  function Qu(_, e) {
    return S(_, e, Di);
  }
  function Xu(_, e) {
    return S(_, e, pi);
  }
  function Yu(_, e) {
    return S(_, e, xi);
  }
  function Hu(_, e) {
    return S(_, e, yi);
  }
  function Ju(_, e) {
    return S(_, e, Pi);
  }
  function Zu(_, e) {
    return S(_, e, hi);
  }
  function _i(_, e) {
    return S(_, e, Si);
  }
  function ei(_, e) {
    return S(_, e, vi);
  }
  function ti(_, e) {
    return S(_, e, Ii);
  }
  function ni(_, e) {
    return S(_, e, Mi);
  }
  function ri(_, e) {
    return S(_, e, Fi);
  }
  function bi(_, e) {
    return S(_, e, li);
  }
  function ci(_) {
    return _;
  }
  function ai(_, e) {
    return p(_, e);
  }
  function fi(_, e) {
    return Qi(_, e);
  }
  function oi(_, e) {
    return I(_, e);
  }
  function di(_, e) {
    return Xi(_, e);
  }
  function ui(_, e) {
    return Yi(_, e);
  }
  function ii(_, e) {
    return P(_, e);
  }
  function gi(_, e) {
    return q(_, e);
  }
  function si(_, e) {
    return i(_, e);
  }
  function wi() {
    const _ = o.__wbindgen_externrefs;
    _.set(0, void 0), _.set(1024, void 0), _.set(1025, null), _.set(1026, true), _.set(1027, false);
  }
  function li(_, e) {
    o.__wasm_bindgen_func_elem_2981(_, e);
  }
  function mi(_, e, t) {
    o.__wasm_bindgen_func_elem_2982(_, e, t);
  }
  function pi(_, e, t) {
    o.__wasm_bindgen_func_elem_2982_4(_, e, t);
  }
  function xi(_, e, t) {
    o.__wasm_bindgen_func_elem_2982_5(_, e, t);
  }
  function yi(_, e, t) {
    o.__wasm_bindgen_func_elem_2982_6(_, e, t);
  }
  function hi(_, e, t) {
    o.__wasm_bindgen_func_elem_2982_8(_, e, t);
  }
  function Si(_, e, t) {
    o.__wasm_bindgen_func_elem_2982_9(_, e, t);
  }
  function vi(_, e, t) {
    o.__wasm_bindgen_func_elem_2982_10(_, e, t);
  }
  function Ii(_, e, t) {
    o.__wasm_bindgen_func_elem_2982_11(_, e, t);
  }
  function Di(_, e, t, n) {
    o.__wasm_bindgen_func_elem_2983(_, e, t, n);
  }
  function Ai(_, e, t) {
    try {
      const b = o.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      o.__wasm_bindgen_func_elem_11043(b, _, e, t);
      var n = s().getInt32(b + 0, true), r = s().getInt32(b + 4, true);
      if (r) throw G(n);
    } finally {
      o.__wbindgen_add_to_stack_pointer(16);
    }
  }
  function Pi(_, e, t) {
    try {
      const b = o.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      o.__wasm_bindgen_func_elem_3224(b, _, e, t);
      var n = s().getInt32(b + 0, true), r = s().getInt32(b + 4, true);
      if (r) throw G(n);
    } finally {
      o.__wbindgen_add_to_stack_pointer(16);
    }
  }
  function Mi(_, e, t) {
    try {
      const b = o.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      o.__wasm_bindgen_func_elem_3224_12(b, _, e, t);
      var n = s().getInt32(b + 0, true), r = s().getInt32(b + 4, true);
      if (r) throw G(n);
    } finally {
      o.__wbindgen_add_to_stack_pointer(16);
    }
  }
  function Fi(_, e, t) {
    try {
      const b = o.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      o.__wasm_bindgen_func_elem_3224_13(b, _, e, t);
      var n = s().getInt32(b + 0, true), r = s().getInt32(b + 4, true);
      if (r) throw G(n);
    } finally {
      o.__wbindgen_add_to_stack_pointer(16);
    }
  }
  const W = [
    "clamp-to-edge",
    "repeat",
    "mirror-repeat"
  ], Ti = [
    "auto"
  ], X = [
    "zero",
    "one",
    "src",
    "one-minus-src",
    "src-alpha",
    "one-minus-src-alpha",
    "dst",
    "one-minus-dst",
    "dst-alpha",
    "one-minus-dst-alpha",
    "src-alpha-saturated",
    "constant",
    "one-minus-constant",
    "src1",
    "one-minus-src1",
    "src1-alpha",
    "one-minus-src1-alpha"
  ], ki = [
    "add",
    "subtract",
    "reverse-subtract",
    "min",
    "max"
  ], Bi = [
    "uniform",
    "storage",
    "read-only-storage"
  ], Li = [
    "opaque",
    "premultiplied"
  ], Ei = [
    "standard",
    "extended"
  ], z = [
    "never",
    "less",
    "equal",
    "less-equal",
    "greater",
    "not-equal",
    "greater-equal",
    "always"
  ], Ci = [
    "none",
    "front",
    "back"
  ], Y = [
    "nearest",
    "linear"
  ], Oi = [
    "ccw",
    "cw"
  ], U = [
    "uint16",
    "uint32"
  ], K = [
    "load",
    "clear"
  ], Ri = [
    "nearest",
    "linear"
  ], qi = [
    "low-power",
    "high-performance"
  ], Gi = [
    "point-list",
    "line-list",
    "line-strip",
    "triangle-list",
    "triangle-strip"
  ], Vi = [
    "filtering",
    "non-filtering",
    "comparison"
  ], $ = [
    "keep",
    "zero",
    "replace",
    "invert",
    "increment-clamp",
    "decrement-clamp",
    "increment-wrap",
    "decrement-wrap"
  ], Wi = [
    "write-only",
    "read-only",
    "read-write"
  ], j = [
    "store",
    "discard"
  ], H = [
    "all",
    "stencil-only",
    "depth-only"
  ], zi = [
    "1d",
    "2d",
    "3d"
  ], D = [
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
  ], Ui = [
    "float",
    "unfilterable-float",
    "depth",
    "sint",
    "uint"
  ], N = [
    "1d",
    "2d",
    "2d-array",
    "cube",
    "cube-array",
    "3d"
  ], Ki = [
    "uint8",
    "uint8x2",
    "uint8x4",
    "sint8",
    "sint8x2",
    "sint8x4",
    "unorm8",
    "unorm8x2",
    "unorm8x4",
    "snorm8",
    "snorm8x2",
    "snorm8x4",
    "uint16",
    "uint16x2",
    "uint16x4",
    "sint16",
    "sint16x2",
    "sint16x4",
    "unorm16",
    "unorm16x2",
    "unorm16x4",
    "snorm16",
    "snorm16x2",
    "snorm16x4",
    "float16",
    "float16x2",
    "float16x4",
    "float32",
    "float32x2",
    "float32x3",
    "float32x4",
    "uint32",
    "uint32x2",
    "uint32x3",
    "uint32x4",
    "sint32",
    "sint32x2",
    "sint32x3",
    "sint32x4",
    "unorm10-10-10-2",
    "unorm8x4-bgra"
  ], $i = [
    "vertex",
    "instance"
  ], ji = [
    "border-box",
    "content-box",
    "device-pixel-content-box"
  ], Ni = [
    "hidden",
    "visible"
  ];
  function w(_) {
    const e = o.__wbindgen_export4();
    return o.__wbindgen_externrefs.set(e, _), e;
  }
  const Q = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((_) => o.__wbindgen_export6(_.a, _.b));
  function J(_) {
    var _a2;
    switch (typeof _) {
      case "number":
      case "boolean":
      case "undefined":
        return `${_}`;
      case "string":
        return JSON.stringify(_);
      case "bigint":
        return `${_}n`;
      case "symbol":
        return _.description !== void 0 ? `Symbol(${_.description})` : "Symbol";
      case "function":
        return typeof _.name == "string" && _.name !== "" ? `Function(${_.name})` : "Function";
      case "object": {
        if (_ === null) return "null";
        if (Array.isArray(_)) return "[" + Array.from(_, J).join(", ") + "]";
        if (_ instanceof Error) return `${_.name}: ${_.message}
${_.stack}`;
        const e = toString.call(_), t = (_a2 = /\[object ([^\]]+)\]/.exec(e)) == null ? void 0 : _a2[1];
        if (t === void 0) return e;
        if (t === "Object") try {
          return "Object(" + JSON.stringify(_) + ")";
        } catch {
          return "Object";
        }
        return t;
      }
    }
  }
  function p(_, e) {
    return _ = _ >>> 0, Hi().subarray(_ / 4, _ / 4 + e);
  }
  function Qi(_, e) {
    return _ = _ >>> 0, Ji().subarray(_ / 2, _ / 2 + e);
  }
  function I(_, e) {
    return _ = _ >>> 0, Zi().subarray(_ / 4, _ / 4 + e);
  }
  function Xi(_, e) {
    return _ = _ >>> 0, _0().subarray(_ / 1, _ / 1 + e);
  }
  function v(_, e) {
    _ = _ >>> 0;
    const t = s(), n = [];
    for (let r = _; r < _ + 4 * e; r += 4) n.push(o.__wbindgen_externrefs.get(t.getUint32(r, true)));
    return n;
  }
  function Yi(_, e) {
    return _ = _ >>> 0, e0().subarray(_ / 2, _ / 2 + e);
  }
  function P(_, e) {
    return _ = _ >>> 0, t0().subarray(_ / 4, _ / 4 + e);
  }
  function q(_, e) {
    return _ = _ >>> 0, M().subarray(_ / 1, _ / 1 + e);
  }
  let A = null;
  function s() {
    return (A === null || A.buffer.detached === true || A.buffer.detached === void 0 && A.buffer !== o.memory.buffer) && (A = new DataView(o.memory.buffer)), A;
  }
  let T = null;
  function Hi() {
    return (T === null || T.byteLength === 0) && (T = new Float32Array(o.memory.buffer)), T;
  }
  let k = null;
  function Ji() {
    return (k === null || k.byteLength === 0) && (k = new Int16Array(o.memory.buffer)), k;
  }
  let B = null;
  function Zi() {
    return (B === null || B.byteLength === 0) && (B = new Int32Array(o.memory.buffer)), B;
  }
  let L = null;
  function _0() {
    return (L === null || L.byteLength === 0) && (L = new Int8Array(o.memory.buffer)), L;
  }
  function i(_, e) {
    return _ = _ >>> 0, r0(M().subarray(_, _ + e));
  }
  let E = null;
  function e0() {
    return (E === null || E.byteLength === 0) && (E = new Uint16Array(o.memory.buffer)), E;
  }
  let C = null;
  function t0() {
    return (C === null || C.byteLength === 0) && (C = new Uint32Array(o.memory.buffer)), C;
  }
  let O = null;
  function M() {
    return (O === null || O.byteLength === 0) && (O = new Uint8Array(o.memory.buffer)), O;
  }
  function a(_, e) {
    try {
      return _.apply(this, e);
    } catch (t) {
      const n = w(t);
      o.__wbindgen_export5(n);
    }
  }
  function g(_) {
    return _ == null;
  }
  function S(_, e, t) {
    const n = {
      a: _,
      b: e,
      cnt: 1
    }, r = (...b) => {
      n.cnt++;
      const c = n.a;
      n.a = 0;
      try {
        return t(c, n.b, ...b);
      } finally {
        n.a = c, r._wbg_cb_unref();
      }
    };
    return r._wbg_cb_unref = () => {
      --n.cnt === 0 && (o.__wbindgen_export6(n.a, n.b), n.a = 0, Q.unregister(n));
    }, Q.register(r, n, n), r;
  }
  function h(_, e, t) {
    if (t === void 0) {
      const f = F.encode(_), d = e(f.length, 1) >>> 0;
      return M().subarray(d, d + f.length).set(f), x = f.length, d;
    }
    let n = _.length, r = e(n, 1) >>> 0;
    const b = M();
    let c = 0;
    for (; c < n; c++) {
      const f = _.charCodeAt(c);
      if (f > 127) break;
      b[r + c] = f;
    }
    if (c !== n) {
      c !== 0 && (_ = _.slice(c)), r = t(r, n, n = c + _.length * 3, 1) >>> 0;
      const f = M().subarray(r + c, r + n), d = F.encodeInto(_, f);
      c += d.written, r = t(r, n, c, 1) >>> 0;
    }
    return x = c, r;
  }
  function G(_) {
    const e = o.__wbindgen_externrefs.get(_);
    return o.__wbindgen_export7(_), e;
  }
  let R = new TextDecoder("utf-8", {
    ignoreBOM: true
  });
  R.decode();
  const n0 = 2146435072;
  let V = 0;
  function r0(_) {
    return V += _.length, V >= n0 && (R = new TextDecoder("utf-8", {
      ignoreBOM: true
    }), R.decode(), V = _.length), R.decode(_);
  }
  const F = new TextEncoder();
  "encodeInto" in F || (F.encodeInto = function(_, e) {
    const t = F.encode(_);
    return e.set(t), {
      read: _.length,
      written: t.length
    };
  });
  let x = 0, o;
  function b0(_) {
    o = _;
  }
  URL = globalThis.URL;
  const l = await __({
    "./demo_bg.js": {
      __wbg_new_bb74001155cb8ca8: nb,
      __wbg_stack_575c4e0918581b9c: _d,
      __wbg_error_757e9472f8410341: hn,
      __wbg_userAgentData_0148e444c4b01dac: Tu,
      __wbg_brands_2780bfb7d7c2c92d: ne,
      __wbg_length_b03a0fabb109b1e9: Rr,
      __wbg_get_unchecked_e6325ad374eff861: Sr,
      __wbg_brand_f6daadda82638256: te,
      __wbg_get_d7176cfb76d71114: hr,
      __wbg_cancel_65f38182e2eeac5c: se,
      __wbg_requestFullscreen_93781fd09368f2da: cc,
      __wbg_requestFullscreen_3f16e43f398ce624: bc,
      __wbg_webkitFullscreenElement_764e8753a8a542d7: Wu,
      __wbg_webkitRequestFullscreen_c4ec4df7be373ffd: zu,
      __wbg_getCoalescedEvents_3744f7436b47befb: Un,
      __wbg_scheduler_dfe8fec13ee211e7: gc,
      __wbg_requestIdleCallback_9a533647a3cd774f: ac,
      __wbg_offsetX_33cc94e6aa2a69cf: lb,
      __wbg_offsetY_0d764c86f554a605: mb,
      __wbg_prototype_8e722a92fa7fa7ae: Cb,
      __wbg_push_c9f4893fc209f768: Rb,
      __wbg_then_656f253a5dd7d8ea: zd,
      __wbg_catch_fd4c7ea14fde9d83: we,
      __wbg_scheduler_ff2cc7a0c49a1152: sc,
      __wbg_animate_8f41e2f47c7d04ab: v_,
      __wbg_play_3997a1be51d27925: vb,
      __wbg_Window_0a3317a0ead8de46: t_,
      __wbg_postTask_e2439afddcdfbb55: Bb,
      __wbg_getOwnPropertyDescriptor_91249f9236d5b666: _r,
      __wbg_performance_7e4e4494fdc9d07a: xb,
      __wbg_now_e7c6795a7f81e10f: db,
      __wbg_set_dst_factor_342de52a23947801: Fa,
      __wbg_set_operation_db4a536bc52f6dae: Rf,
      __wbg_set_src_factor_8d9aaf6b8f9272ee: bo,
      __wbg_set_texture_cb63e74fbc1881b2: So,
      __wbg_set_mip_level_db088ef5b22ed2c3: Af,
      __wbg_set_x_e1dd17c522389a59: jo,
      __wbg_set_y_3d6c599a88a9d48b: No,
      __wbg_set_z_44dae2609d70b666: Qo,
      __wbg_set_origin_gpu_origin_3d_dict_097019584e936064: qf,
      __wbg_set_aspect_537204792f1b8363: Wc,
      __wbg_Window_2eea0e8c11667edf: n_,
      __wbg_gpu_d3192d6ec3a8dfb0: vr,
      __wbg_WorkerGlobalScope_3c7dac1200510f9e: r_,
      __wbg_set_a_c10584fce6626ad0: kc,
      __wbg_set_b_a82811c292445be8: Kc,
      __wbg_set_g_3cd552413d0102bd: ja,
      __wbg_set_r_60e468c45c11fe98: Uf,
      __wbg_queue_2fe18f51dae24ad8: Kb,
      __wbg_set_power_preference_5c924792c0b7d1a5: Vf,
      __wbg_requestAdapter_585159593620fb46: tc,
      __wbg_new_typed_6b60b99917da27d6: ab,
      __wbg_set_required_limits_e2c075dba989e66d: $f,
      __wbg_set_required_features_c44faf98b88d8c08: Kf,
      __wbg_set_label_57f38231237c863c: nf,
      __wbg_set_label_496e885ab069e462: _f,
      __wbg_set_default_queue_36841423ab02cc9c: ua,
      __wbg_requestDevice_e45d8656c8ce010d: rc,
      __wbg_set_color_attachments_04ae6872abb7067a: ca,
      __wbg_set_label_31c19a3edc4c1ffc: Za,
      __wbg_set_view_gpu_texture_view_2d1c9764e64335da: Go,
      __wbg_set_depth_clear_value_5ddc7445f95b1e8c: wa,
      __wbg_set_depth_load_op_cd9399b2a1aeb27f: pa,
      __wbg_set_depth_store_op_4b18cf06aca55f0d: Ia,
      __wbg_set_depth_read_only_8e101643b4dc6800: ya,
      __wbg_set_stencil_clear_value_46dba0a9445d0b04: ao,
      __wbg_set_stencil_load_op_79497f0241045cfd: oo,
      __wbg_set_stencil_store_op_6c546a97e2c32943: go,
      __wbg_set_stencil_read_only_fa00b471cdfbdf2c: io,
      __wbg_set_depth_stencil_attachment_b5435d602eae5c49: va,
      __wbg_set_query_set_492cb67282ac7efd: zf,
      __wbg_set_beginning_of_pass_write_index_5760dd556c807a29: Nc,
      __wbg_set_end_of_pass_write_index_38547bb3bf00561d: Ta,
      __wbg_set_timestamp_writes_8e405402c9aa6a30: vo,
      __wbg_beginRenderPass_42a259ff4e5eca67: M_,
      __wbg_set_width_dd4c83e1ef206e79: Uo,
      __wbg_set_height_3ca3c1399affb821: Qa,
      __wbg_set_depth_or_array_layers_11191d450172560c: xa,
      __wbg_label_41404e58f675de82: Cr,
      __wbg_set_label_7f5e4047ed2f8586: af,
      __wbg_finish_19a97d34cce03dd8: Dn,
      __wbg_finish_8642c0ffd4348612: Pn,
      __wbg_drawIndexed_98ceae7826d3cf38: sn,
      __wbg_setPipeline_6d973f4b18cd7b1d: Sc,
      __wbg_setBindGroup_a49c15c4441b469a: xc,
      __wbg_setBindGroup_1c631d224e86f4ff: pc,
      __wbg_setIndexBuffer_ca6593b4735d4af1: hc,
      __wbg_setIndexBuffer_c1fc7334b72a9a91: yc,
      __wbg_setVertexBuffer_cde9ec4cabcf11bd: Mc,
      __wbg_setVertexBuffer_6986cd9a499052ce: Pc,
      __wbg_end_c253c98163862dc7: yn,
      __wbg_getPreferredCanvasFormat_1de1aae5b9a5e3df: nr,
      __wbg_getCurrentTexture_9f208d94dd233dd0: Xn,
      __wbg_set_device_e1989a9753656b32: Aa,
      __wbg_set_format_866d67f28c039002: Wa,
      __wbg_set_usage_b2285d12a5563fad: ko,
      __wbg_set_alpha_mode_4646987756aa5ff8: Rc,
      __wbg_set_mode_425a90c9485509d3: Mf,
      __wbg_set_tone_mapping_49e57d30c4e2b9d8: Io,
      __wbg_set_view_formats_77b2cc2d6f82e949: qo,
      __wbg_configure_508f3035b606bb74: qe,
      __wbg_set_size_f64_022e714b45b83beb: to,
      __wbg_set_usage_c8b7e3dd0386c7f2: Bo,
      __wbg_set_mapped_at_creation_0616361b10981ac1: xf,
      __wbg_set_label_bf51a1d84477ec41: df,
      __wbg_createBuffer_abdff9466d60b4ee: Qe,
      __wbg_set_address_mode_u_9d4a6b7fb12d52c7: Lc,
      __wbg_set_address_mode_v_c4df7f3bcc066f7e: Ec,
      __wbg_set_address_mode_w_99ce5a7913ce52d9: Cc,
      __wbg_set_compare_b3ab6e1379b9c302: fa,
      __wbg_set_lod_max_clamp_a9fc529c572a529b: lf,
      __wbg_set_lod_min_clamp_73afd2563305d99e: mf,
      __wbg_set_mag_filter_6ff069574e3892b0: pf,
      __wbg_set_min_filter_d96dbb8a914e7388: vf,
      __wbg_set_mipmap_filter_f96145b9e64d5e29: Pf,
      __wbg_set_max_anisotropy_6a86b14f3eb2a719: hf,
      __wbg_set_label_aa73a21a4115eae3: of,
      __wbg_createSampler_c47d9e091432ab0a: ot,
      __wbg_set_format_1bcb69a0005dc591: qa,
      __wbg_set_size_gpu_extent_3d_dict_d5012481f53e341b: ro,
      __wbg_set_usage_7b0866ec354636cd: To,
      __wbg_set_label_8b7500efde338eae: ff,
      __wbg_set_dimension_b2b546bc12deb9d8: Ma,
      __wbg_set_mip_level_count_fe07e6f279d6da19: If,
      __wbg_set_sample_count_f7cddcd3728eda9d: Jf,
      __wbg_set_view_formats_55eb8a43bfe505a8: Ro,
      __wbg_createTexture_5f030a0cccdc8591: st,
      __wbg_set_entries_83553e0d824e7225: ka,
      __wbg_set_layout_d8388bf40a3a730e: gf,
      __wbg_set_label_510a72e0966ccd97: ef,
      __wbg_createBindGroup_e6598a031aa86476: je,
      __wbg_set_code_b90c14daa54c8978: ra,
      __wbg_set_label_62dea017efeb3cd5: cf,
      __wbg_createShaderModule_e97d2748d02dfa91: dt,
      __wbg_set_label_3128cf7873e92d5b: Ja,
      __wbg_createCommandEncoder_2bf53c21b5947b1d: Ye,
      __wbg_set_bind_group_layouts_5329f6a47819b2e9: Qc,
      __wbg_set_label_1e222b35c5da959d: Ha,
      __wbg_createPipelineLayout_cfa06d2b432b7035: et,
      __wbg_set_module_8f8c2144065dccb9: Tf,
      __wbg_set_entry_point_5ae0e66efbe4160a: Ea,
      __wbg_set_buffers_c84a904e0bd1b2cd: ea,
      __wbg_set_layout_a74188e1dbdc0fe9: uf,
      __wbg_set_layout_gpu_auto_layout_mode_7875511e8e2273e6: sf,
      __wbg_set_vertex_a6a70b2046ef0ae3: Eo,
      __wbg_set_label_5ccf8db37baa30a5: bf,
      __wbg_set_format_0e9595f136034b67: Ra,
      __wbg_set_depth_compare_7e3a3aeacdfc7d7a: la,
      __wbg_set_depth_write_enabled_7f0e4a32c951cb7c: Da,
      __wbg_set_depth_bias_8cc1a4153fa45e08: ia,
      __wbg_set_depth_bias_clamp_adff2fd4226c3fb0: ga,
      __wbg_set_depth_bias_slope_scale_eb5780a9cdfa55c3: sa,
      __wbg_set_compare_0212c3277af6a7ce: aa,
      __wbg_set_depth_fail_op_0f75cea1fbd4de95: ma,
      __wbg_set_fail_op_6c342d0f685f7b1e: Oa,
      __wbg_set_pass_op_b17feb07de60d284: Gf,
      __wbg_set_stencil_back_8326bd82f1da7921: co,
      __wbg_set_stencil_front_575bafa45e8771d7: fo,
      __wbg_set_stencil_read_mask_87d971c444123137: uo,
      __wbg_set_stencil_write_mask_47e59137a091b37c: so,
      __wbg_set_depth_stencil_729bfbca84f81e1d: Sa,
      __wbg_set_module_8941a7db834daaf3: Ff,
      __wbg_set_targets_cf244a380cf7fdbb: yo,
      __wbg_set_entry_point_2b818b2b46a795a3: La,
      __wbg_set_fragment_fd5c7bab9a6111cf: Ka,
      __wbg_set_count_99df4fb7fab8a7e1: oa,
      __wbg_set_mask_d62af41b26ab9327: yf,
      __wbg_set_alpha_to_coverage_enabled_4bcb9e56effd3121: qc,
      __wbg_set_multisample_139ca36fe0605f42: kf,
      __wbg_set_cull_mode_e5c61bf18a070412: da,
      __wbg_set_front_face_138688a8c1b3cfde: $a,
      __wbg_set_strip_index_format_50f7945f2327bb2d: po,
      __wbg_set_topology_d0d6b2cf48db34a3: Do,
      __wbg_set_unclipped_depth_6767e627784c6031: Fo,
      __wbg_set_primitive_a63d47cd359ade98: Wf,
      __wbg_createRenderPipeline_578e922ae509d0c4: bt,
      __wbg_set_entries_a81c802d23f96bf0: Ba,
      __wbg_set_label_5b17d3ac9a5e25bc: rf,
      __wbg_createBindGroupLayout_db62c0c8d59c1362: $e,
      __wbg_writeBuffer_9e17fa50d69736ec: Ku,
      __wbg_set_bytes_per_row_c107816902d500cd: ta,
      __wbg_set_rows_per_image_b6217b6cb2ec075d: Hf,
      __wbg_set_offset_f64_d8651db8fd8ed00b: Cf,
      __wbg_writeTexture_79caa0350c508976: $u,
      __wbg_onSubmittedWorkDone_c3071df8f9e882bb: pb,
      __wbg_submit_8d87f9cb410e6352: wd,
      __wbg_getMappedRange_7793601815075041: Zn,
      __wbg_unmap_48f231ef442cb798: Au,
      __wbg_mapAsync_ce2b6eca2cec92cb: zr,
      __wbg_set_dimension_315cda9b2b3e0cb5: Pa,
      __wbg_set_format_595df81b8b690c02: Va,
      __wbg_set_aspect_cc2c0aaff9e71e54: zc,
      __wbg_set_base_array_layer_e4ff992dae3d0af4: $c,
      __wbg_set_array_layer_count_d5f69c3e84dbebab: Gc,
      __wbg_set_base_mip_level_38d21b3f72b1110b: jc,
      __wbg_set_mip_level_count_fef47599c44e4c82: Df,
      __wbg_set_label_526028252d40d174: tf,
      __wbg_set_usage_ca7d785db4180589: Lo,
      __wbg_set_swizzle_8e43a403799f06f9: xo,
      __wbg_createView_09e0e676463cecea: pt,
      __wbg_set_format_ebf9d567b8d4afc2: Ua,
      __wbg_set_offset_f64_bc71ee6fddd1fb17: Ef,
      __wbg_set_shader_location_4fa3247172ad948b: eo,
      __wbg_set_alpha_9c6632a72ce86d83: Oc,
      __wbg_set_color_6a9a7410beffe72a: ba,
      __wbg_set_type_31e20f0b61e50f2e: Ao,
      __wbg_set_visibility_d8ea3574e0e137eb: Wo,
      __wbg_set_storage_texture_9c4a1180856c82b6: lo,
      __wbg_set_external_texture_13401fa1bd40c47a: Ca,
      __wbg_set_binding_3d9d4b7a26fe2e2e: Yc,
      __wbg_set_buffer_f3cfae17d1ada91e: _a,
      __wbg_set_sampler_23763dc73f0bab3d: _o,
      __wbg_set_texture_996d791f1f9a8b68: ho,
      __wbg_set_sample_type_211f00b57d41bf06: Zf,
      __wbg_set_multisampled_d6ed016fc0043a05: Bf,
      __wbg_set_view_dimension_5ea01bec4c723843: Co,
      __wbg_set_view_dimension_9f23d7f33f12b18f: Oo,
      __wbg_set_format_529223e60c23e379: Ga,
      __wbg_set_access_765ccaa76b436f54: Bc,
      __wbg_set_format_a5701fc343b21d86: za,
      __wbg_set_blend_c5091558527de73c: Hc,
      __wbg_set_write_mask_9b151e942e8fef96: $o,
      __wbg_set_load_op_1ecb0b9b70a47c27: wf,
      __wbg_set_store_op_1fe727a8c941ca31: mo,
      __wbg_set_view_gpu_texture_view_5b749199acf98274: Vo,
      __wbg_set_clear_value_gpu_color_dict_6d8d4f520f17daaf: na,
      __wbg_set_depth_slice_2b16593e80eed989: ha,
      __wbg_set_resolve_target_gpu_texture_view_8a94cc2f0fa03806: jf,
      __wbg_set_array_stride_f64_8d8f69d2fab3e457: Vc,
      __wbg_set_attributes_2a97cc1ef0b33ffc: Uc,
      __wbg_set_step_mode_4282ed7515adb6ee: wo,
      __wbg_set_has_dynamic_offset_164fb4a2b4721362: Na,
      __wbg_set_min_binding_size_f64_d8b4e8185b1ce74d: Sf,
      __wbg_set_type_8dbdcbfa0280e69f: Mo,
      __wbg_set_buffer_49291c4c965118d4: Zc,
      __wbg_set_offset_f64_0a6e44a63de4bac0: Lf,
      __wbg_set_size_f64_9f13972c2ee3222a: no,
      __wbg_set_binding_2a0bed71de1fe704: Xc,
      __wbg_set_resource_gpu_buffer_binding_f2479c87d3e760af: Qf,
      __wbg_set_resource_e4f3d29c3864a285: Nf,
      __wbg_set_resource_gpu_texture_view_8bb84664b75cd0f5: Yf,
      __wbg_set_resource_gpu_external_texture_e8df66e0fcb42bd6: Xf,
      __wbg_unconfigure_9b44be57c8467275: Kd,
      __wbg_includes_40dae55ee37516e5: Dr,
      __wbg_clearBufferfv_474b28c18db287a8: le,
      __wbg_clearBufferiv_a89cfdf7da6f2819: me,
      __wbg_compressedTexSubImage2D_b6a8807f715c2782: Ee,
      __wbg_compressedTexSubImage2D_8706ea3fb9e0180c: Le,
      __wbg_compressedTexSubImage3D_74b7bfbc9a7fc90f: Oe,
      __wbg_compressedTexSubImage3D_e1d361485803b713: Re,
      __wbg_clearBufferuiv_e723936f302725de: pe,
      __wbg_clientWaitSync_fee803cb72073198: Ae,
      __wbg_copyBufferSubData_b10635982222cbc4: We,
      __wbg_getIndexedParameter_5d1c39ef8e171053: Jn,
      __wbg_getQueryParameter_0beb5dc153d8ca4f: or,
      __wbg_getSyncParameter_8b7b36e9efd95806: lr,
      __wbg_getUniformBlockIndex_0742ae35f926850a: mr,
      __wbg_copyTexSubImage3D_e35f615c7c8244ba: Ke,
      __wbg_createQuery_8f0481bdf42276b8: rt,
      __wbg_createSampler_5bc030b64ed02c52: ft,
      __wbg_createVertexArray_1293d2ffa8346be2: mt,
      __wbg_deleteQuery_dfd665f6d8652e22: Tt,
      __wbg_deleteSampler_2b73428131e403e1: Lt,
      __wbg_deleteSync_eede535e5826f144: Ot,
      __wbg_deleteVertexArray_2589b74b67ba20c8: Vt,
      __wbg_drawArraysInstanced_762b36f2147c7a85: cn,
      __wbg_drawBuffers_e296659ce384e721: dn,
      __wbg_drawElementsInstanced_3240c0c168d6af87: gn,
      __wbg_endQuery_f052a8f0f3589d3b: xn,
      __wbg_fenceSync_53f6f24f4bb43d24: In,
      __wbg_framebufferTextureLayer_2f6e24e2dbf9b214: On,
      __wbg_getBufferSubData_4a9f8244f0e59e63: Wn,
      __wbg_invalidateFramebuffer_33206c632642a1bd: kr,
      __wbg_readBuffer_49d4b278b9838d40: $b,
      __wbg_readPixels_22316d250d820aff: jb,
      __wbg_texImage3D_5b7fe3781e1db22a: xd,
      __wbg_texImage3D_abf2fdb0f8c4c1b6: yd,
      __wbg_texStorage2D_e0ebb5940fa1fc5e: vd,
      __wbg_texStorage3D_a82e5be79cb278dc: Id,
      __wbg_texSubImage2D_4343af4633b8b8f8: Pd,
      __wbg_readPixels_7c7b54a733248182: Qb,
      __wbg_renderbufferStorageMultisample_d5b01825cc08514b: Jb,
      __wbg_samplerParameterf_1fb6c6796e22f10f: uc,
      __wbg_samplerParameteri_defcb3b230e696e7: ic,
      __wbg_texImage2D_5048d2cd8540da16: md,
      __wbg_texImage2D_84bdef619a1ea935: pd,
      __wbg_texSubImage2D_4aef07460a86c81e: Md,
      __wbg_uniform1ui_79071fccd0396b88: Xd,
      __wbg_texSubImage2D_9c7e2d1250b1f95f: Td,
      __wbg_texSubImage2D_1434c994889108aa: Ad,
      __wbg_texSubImage2D_baff05c8a8de2e17: Ld,
      __wbg_texSubImage2D_9905d49064d2610f: Fd,
      __wbg_texSubImage2D_a271f112c3b60b18: Bd,
      __wbg_texSubImage2D_0fed1a7412bc7a63: Dd,
      __wbg_texSubImage3D_32223c3dd7dcdd78: Od,
      __wbg_texSubImage3D_00e908f23d33228d: Ed,
      __wbg_texSubImage3D_e8f20815b70bc7cb: Vd,
      __wbg_texSubImage3D_b1b631c3011a209e: qd,
      __wbg_texSubImage3D_d31d1af485dd1a9f: Gd,
      __wbg_texSubImage3D_ed8982daddcccd1e: Wd,
      __wbg_texSubImage3D_286489de7bf7239a: Cd,
      __wbg_texSubImage3D_5e8b27dc040faf8d: Rd,
      __wbg_uniform2fv_486658e6bcddfbaf: Yd,
      __wbg_uniform3iv_e9d02a45a4149457: ru,
      __wbg_uniform3uiv_b71a1165273e4af4: bu,
      __wbg_uniform4fv_d3afea28181f5342: ou,
      __wbg_uniform2iv_80c1acefe7258756: Jd,
      __wbg_uniform2uiv_f9619772d6706c37: _u,
      __wbg_uniform3fv_58fa948c65cb5f6c: tu,
      __wbg_uniform4iv_fa18eabf499f4df7: uu,
      __wbg_uniformMatrix2x4fv_080d208b4f9c72be: mu,
      __wbg_uniformMatrix3fv_15b2b1f5505b8506: pu,
      __wbg_uniformMatrix3x2fv_6730abc8ef13d7d3: yu,
      __wbg_uniform4uiv_7a5b848aa1084b38: iu,
      __wbg_uniformBlockBinding_61c5a97721e0f36b: gu,
      __wbg_uniformMatrix2fv_8b3774cc1f2dd2af: wu,
      __wbg_uniformMatrix2x3fv_f9e50997fac55ae7: lu,
      __wbg_uniformMatrix3x4fv_3eb72e0d85856655: hu,
      __wbg_vertexAttribDivisor_5b64fc697c0496e1: Lu,
      __wbg_vertexAttribIPointer_a6240b64263fb63b: Eu,
      __wbg_activeTexture_89cef8c297ad0698: p_,
      __wbg_attachShader_3ed301cc92db59f6: D_,
      __wbg_bindAttribLocation_40c41e6185822b52: F_,
      __wbg_bindBuffer_cbc9075f76fffa51: L_,
      __wbg_bindFramebuffer_79534f24b57b7b95: E_,
      __wbg_uniformMatrix4fv_edd2b51dbb1caffd: vu,
      __wbg_uniformMatrix4x2fv_b0c23910facd8e86: Iu,
      __wbg_uniformMatrix4x3fv_b6f9b241f392f245: Du,
      __wbg_bindRenderbuffer_612f27d9b3b97b9f: R_,
      __wbg_bindTexture_a23350e1b573ddfd: V_,
      __wbg_blendColor_8631cab46394c93b: U_,
      __wbg_blendEquation_847eb360af3b2786: N_,
      __wbg_blendEquationSeparate_0dceb23863585a87: $_,
      __wbg_blendFunc_378a3be8ab6cb7d0: H_,
      __wbg_blendFuncSeparate_6db2212299fd7f1e: X_,
      __wbg_clear_ccb3d618da90fea3: De,
      __wbg_enable_e955d456ef6b93f7: pn,
      __wbg_enableVertexAttribArray_eeecc6185af24227: ln,
      __wbg_finish_783de9bff3b56540: An,
      __wbg_flush_a9981e0bd1a44897: Tn,
      __wbg_framebufferRenderbuffer_ffaba93222aea77c: Ln,
      __wbg_framebufferTexture2D_b6250a0c37eb48c2: Cn,
      __wbg_frontFace_8bbd77ca3b8f90a6: Gn,
      __wbg_getExtension_30c10f49f67eb05d: Hn,
      __wbg_getParameter_4c67158a3cef7a34: er,
      __wbg_getProgramInfoLog_01799fd7b07b7f3c: rr,
      __wbg_getProgramParameter_1e7562e7d66170c3: cr,
      __wbg_getShaderInfoLog_3cfe5b3e097d0f2d: dr,
      __wbg_getShaderParameter_fc64069fbc010d19: gr,
      __wbg_clearDepth_3dc1f52f96f29526: ye,
      __wbg_clearStencil_29f687031586f5e6: he,
      __wbg_colorMask_24c1b6c3ec53f8c8: Fe,
      __wbg_compileShader_11eb6754e9b15970: ke,
      __wbg_copyTexSubImage2D_0cc80bc35bca1d8e: ze,
      __wbg_createBuffer_2c27ad5f899d418d: Ne,
      __wbg_createFramebuffer_cdf686778c61014d: Je,
      __wbg_createProgram_ea784724f6f0074f: nt,
      __wbg_createRenderbuffer_e45c14c918a72668: at,
      __wbg_createShader_9754a1e4ef374e84: ut,
      __wbg_createTexture_3287f26407473071: gt,
      __wbg_cullFace_9eaca57652d7ed37: St,
      __wbg_deleteBuffer_673584ba5a55669d: It,
      __wbg_deleteFramebuffer_ffdb1bee4c92ae4c: Pt,
      __wbg_deleteProgram_c07d952a1b0c1cb6: Ft,
      __wbg_deleteRenderbuffer_3a6e1676ab926e0f: kt,
      __wbg_deleteShader_ac74568b64a1c3c7: Ct,
      __wbg_deleteTexture_1653a9994a44215e: Rt,
      __wbg_depthFunc_04abd9f6ff980ba9: Kt,
      __wbg_depthMask_2ba7e83178c3cec3: Nt,
      __wbg_depthRange_8b4b69a7c91ff92b: Qt,
      __wbg_disable_8a9e81e6d64d046b: en,
      __wbg_disableVertexAttribArray_011898581287ef1e: Jt,
      __wbg_drawArrays_a9c18db2e94f4a82: an,
      __wbg_getSupportedExtensions_f48b337512e8f8ce: sr,
      __wbg_getUniformLocation_6352e0669c8f5393: pr,
      __wbg_uniform4f_5c31fb6dab645ad8: au,
      __wbg_useProgram_d9c24a7d8632c4c1: Mu,
      __wbg_vertexAttribPointer_39b706eb26c50057: Cu,
      __wbg_viewport_cdae9e8b2f33343d: qu,
      __wbg_linkProgram_99848b73f1ebab5f: qr,
      __wbg_pixelStorei_6dd56b4da047c480: Sb,
      __wbg_polygonOffset_acf166e60739dbfa: Pb,
      __wbg_renderbufferStorage_ebe429f577dae949: _c,
      __wbg_scissor_17956d9d23dfe025: wc,
      __wbg_shaderSource_519d0f56b613b2f9: Xo,
      __wbg_stencilFuncSeparate_c4e19ab2f6a233b9: ad,
      __wbg_stencilMask_6d5dbf91337de94e: ud,
      __wbg_stencilMaskSeparate_b009d9ab29dc5926: od,
      __wbg_stencilOpSeparate_f4319497016868f8: gd,
      __wbg_texParameteri_e24e4fdc17153838: Sd,
      __wbg_uniform1f_fe417acc7c7a1dc5: jd,
      __wbg_uniform1i_778a02a48ecdceed: Qd,
      __wbg_bufferSubData_8acfdcd4b9f7edeb: fe,
      __wbg_beginQuery_f800947e639433e8: P_,
      __wbg_bindBufferRange_da5accbcd5d223ad: k_,
      __wbg_bindSampler_0fb033a6ffd5d7b3: q_,
      __wbg_bindVertexArray_cc64c48bf67ab8d4: z_,
      __wbg_blitFramebuffer_d17b7bddf5e86dbc: Z_,
      __wbg_bufferData_41b591a9f2d502ad: be,
      __wbg_bufferData_9eb9c4c5053ac480: ae,
      __wbg_instanceof_WebGl2RenderingContext_de6feb460369d6c6: Fr,
      __wbg_cancelIdleCallback_ed6031e1cbe9b149: ge,
      __wbg_getComputedStyle_3be93eadae0000a9: Kn,
      __wbg_matchMedia_b53687d22ec43649: Ur,
      __wbg_requestIdleCallback_accca4fa3cbdc651: fc,
      __wbg_cancelAnimationFrame_c0d19c5f7cfd7aae: ie,
      __wbg_requestAnimationFrame_9ba49d36a19ca83c: nc,
      __wbg_queueMicrotask_dafde2da3ffcbaa1: Ub,
      __wbg_clearTimeout_fd2c5dfcf4c67f84: ve,
      __wbg_setTimeout_01207b745d9585ca: Dc,
      __wbg_setTimeout_9ef22b48643bd7de: Ac,
      __wbg_navigator_c17f443a6fe5d38d: Hr,
      __wbg_devicePixelRatio_90ee4024cee5d5f4: Ht,
      __wbg_document_3b5c3071b43e97ee: rn,
      __wbg_instanceof_Window_5cf453f5639aa1a2: Tr,
      __wbg_visibilityState_b1951b0d978d7cf3: Gu,
      __wbg_activeElement_6c30fe7fda33ef51: l_,
      __wbg_fullscreenElement_ecd845ac09ed38dc: Vn,
      __wbg_createElement_de4a31ed2fb252be: He,
      __wbg_getElementById_7ee213db584f37b0: Yn,
      __wbg_querySelector_72201b7c62dc196b: Vb,
      __wbg_querySelectorAll_6c1bd81d448fb480: Gb,
      __wbg_body_5f971cbc6950ca4f: ee,
      __wbg_setAttribute_f75317b2b5cabfb4: mc,
      __wbg_setPointerCapture_49f83ce093912db8: vc,
      __wbg_style_f499e599ac70277f: sd,
      __wbg_focus_d5e2fdbdb56416f0: kn,
      __wbg_navigator_9641ab32fa612dd1: Yr,
      __wbg_uniform2fv_71fe605c72879b61: Hd,
      __wbg_bindAttribLocation_b51bf2d65ded8f70: T_,
      __wbg_bindBuffer_b3bb001fdbee089a: B_,
      __wbg_bindFramebuffer_b245cd93a150dd96: C_,
      __wbg_bindRenderbuffer_3458a69a6dc55057: O_,
      __wbg_bindTexture_6f822943b2790466: G_,
      __wbg_blendColor_957c8ddad53063a2: K_,
      __wbg_blendEquation_cd72c0ac181cd88d: Q_,
      __wbg_blendEquationSeparate_156fe040a9aebfd6: j_,
      __wbg_blendFunc_68b4cfb9bd98a13f: J_,
      __wbg_blendFuncSeparate_eb9098d760f4a25c: Y_,
      __wbg_clear_3ffa1ed794f92a04: Ie,
      __wbg_clearDepth_3417be30229e823a: xe,
      __wbg_clearStencil_59a8a925116b24ec: Se,
      __wbg_colorMask_cfc2d619716d01ed: Te,
      __wbg_compileShader_54c3771819e6caba: Be,
      __wbg_copyTexSubImage2D_be50078e0f0575f1: Ue,
      __wbg_createBuffer_ca6ca40e9fb13678: Xe,
      __wbg_createFramebuffer_f52399034cb1a200: Ze,
      __wbg_createProgram_de0881c688a8e43b: tt,
      __wbg_createRenderbuffer_19c2eec619a37a15: ct,
      __wbg_createShader_d2d90020273cef2b: it,
      __wbg_createTexture_eec9a1994aabeca7: wt,
      __wbg_cullFace_208151a46885a1fa: ht,
      __wbg_uniform2iv_d6efe574c69f5aed: Zd,
      __wbg_uniform3fv_431207a9407b7d29: eu,
      __wbg_uniform3iv_11889262cf74698c: nu,
      __wbg_uniform4fv_a1415c11925ac651: fu,
      __wbg_uniform4iv_c9e8520342091b0a: du,
      __wbg_uniformMatrix2fv_0a42d3c91d7cb169: su,
      __wbg_uniformMatrix3fv_df1958f8b617c8d6: xu,
      __wbg_uniformMatrix4fv_cd0ba72d1d780759: Su,
      __wbg_activeTexture_45b425a49df733ce: m_,
      __wbg_attachShader_817dcec9e79fd18f: A_,
      __wbg_deleteBuffer_ffa760fd3b0b5ef1: Dt,
      __wbg_deleteFramebuffer_0ec884f89db72a3e: At,
      __wbg_deleteProgram_8c38fff0f4a88dea: Mt,
      __wbg_deleteRenderbuffer_895ff607251243a9: Bt,
      __wbg_deleteShader_320530dd636bc187: Et,
      __wbg_deleteTexture_89bd1d49ae4fb309: qt,
      __wbg_depthFunc_584bfa0174e7628a: $t,
      __wbg_depthMask_276856a569045897: jt,
      __wbg_depthRange_942825e3232596de: Xt,
      __wbg_getShaderParameter_a346f74d5ba41c4b: ir,
      __wbg_getUniformLocation_e0d11c86376cdd26: xr,
      __wbg_linkProgram_dee7cda98bacb12f: Gr,
      __wbg_pixelStorei_43dc7945a0d4d49c: hb,
      __wbg_polygonOffset_41bc1f487e5f53fe: Ab,
      __wbg_renderbufferStorage_0d080ee86520d3bd: Zb,
      __wbg_scissor_bb7201f050f220ac: lc,
      __wbg_shaderSource_c4c06a3cbc2e7bf3: Yo,
      __wbg_disable_2ead6c11cefd0322: _n,
      __wbg_disableVertexAttribArray_5c66375eba552ee7: Zt,
      __wbg_drawArrays_fe5a51410bfabb5b: fn,
      __wbg_enable_c3c00565c89d3175: mn,
      __wbg_enableVertexAttribArray_d485706ade6bebf8: wn,
      __wbg_finish_abf9726b03095270: Mn,
      __wbg_flush_4911c503a18d091d: Fn,
      __wbg_framebufferRenderbuffer_1c89563506a7d0ac: Bn,
      __wbg_framebufferTexture2D_2c69ac0ce67faf7d: En,
      __wbg_frontFace_124bb11a73cc0dd1: qn,
      __wbg_getParameter_7fbe79a0114e119f: tr,
      __wbg_getProgramInfoLog_92d61551e1ab39ea: br,
      __wbg_getProgramParameter_3edd526f9e5f6c10: ar,
      __wbg_getShaderInfoLog_8758e8aea7960121: ur,
      __wbg_stencilFuncSeparate_bd578fbb298ad0e6: cd,
      __wbg_stencilMask_1fe24adb96500c11: dd,
      __wbg_stencilMaskSeparate_41c3f5591b508051: fd,
      __wbg_stencilOpSeparate_9a2068a0767d6507: id,
      __wbg_texParameteri_0afc5d515132fed2: hd,
      __wbg_uniform1f_0b36dc15cb2b4991: $d,
      __wbg_uniform1i_385ebc488d4d763f: Nd,
      __wbg_viewport_aaac6dd8cff1831a: Ru,
      __wbg_uniform4f_14a3638afe93aa8f: cu,
      __wbg_useProgram_f6341ea2eeea1e5a: Fu,
      __wbg_vertexAttribPointer_9e0e4517b8d274bd: Ou,
      __wbg_compressedTexSubImage2D_d66b16b23793038b: Ce,
      __wbg_readPixels_56a96c4d106afcbc: Nb,
      __wbg_texImage2D_20b5002326193fe6: ld,
      __wbg_texSubImage2D_a26a8700e734449a: kd,
      __wbg_bufferData_9305dba3ba9cba4e: ce,
      __wbg_bufferData_2fb8740d60478bf0: re,
      __wbg_bufferSubData_9bec93d67e98757e: oe,
      __wbg_persisted_2a67f0a292f7f102: yb,
      __wbg_userAgent_a20b4771d027eeaa: ku,
      __wbg_new_df63236ec481fcd7: cb,
      __wbg_postMessage_bd2251942b5b5242: kb,
      __wbg_deltaX_6ad2483f3f4c0349: zt,
      __wbg_deltaY_37dc0a54748a91f4: Ut,
      __wbg_deltaMode_d2ba7673c0228446: Wt,
      __wbg_shiftKey_6a84be2563ae8a55: Ho,
      __wbg_altKey_f158b37d4bccf5ff: S_,
      __wbg_metaKey_34b378e7ba352fd6: Nr,
      __wbg_button_653210370515dd71: de,
      __wbg_buttons_6c3569a451cd3176: ue,
      __wbg_movementX_afc28e8e2f7045f9: Qr,
      __wbg_movementY_1edbf6740a40c7d6: Xr,
      __wbg_drawArraysInstancedANGLE_635e10224985b842: bn,
      __wbg_drawElementsInstancedANGLE_470ce8b489eeafa5: un,
      __wbg_get_0c55869fe53c7d14: yr,
      __wbg_vertexAttribDivisorANGLE_5bec9a774ccd1cf8: Bu,
      __wbg_set_width_eb3001e1dcabb909: Ko,
      __wbg_set_height_ae24c2f7d580ae0a: Ya,
      __wbg_new_2bfd0f45e60518b1: Jr,
      __wbg_getContext_1938edb9a972f63d: $n,
      __wbg_getContext_f2ea37484e3f8ff4: Qn,
      __wbg_preventDefault_cfb06b02e7406899: Eb,
      __wbg_ctrlKey_97b77227d0599549: xt,
      __wbg_pointerType_c9fa8bdb617406a5: Db,
      __wbg_getCoalescedEvents_1a5b79e404343ee4: zn,
      __wbg_drawBuffersWEBGL_49c672d0ddcdfe71: on,
      __wbg_contentRect_efd2ab04babd2afb: Ve,
      __wbg_getSupportedProfiles_b5cc35261935c0c9: wr,
      __wbg_devicePixelContentBoxSize_762c920a20c8b97f: Yt,
      __wbg_new_with_str_sequence_and_options_ea4ce88081790553: ob,
      __wbg_pointerId_79742963a7afa662: Ib,
      __wbg_pressure_7f8a77640ff8cf66: Lb,
      __wbg_set_width_5f89a551b5472887: zo,
      __wbg_appendChild_dbf7ad2f48413560: I_,
      __wbg_set_height_ae0610d318c3428c: Xa,
      __wbg_getContext_d93f904b714852ae: Nn,
      __wbg_getContext_9d32151c28a36ed6: jn,
      __wbg_contains_743aa7c94499c269: Ge,
      __wbg_width_b81b030bc60498d5: Uu,
      __wbg_height_4e985809fcad22ec: Ir,
      __wbg_instanceof_HtmlCanvasElement_89f280683e987b9e: Mr,
      __wbg_set_type_609b0cea6429d7bb: Po,
      __wbg_bindVertexArrayOES_5161c1f5b1fea3f9: W_,
      __wbg_createVertexArrayOES_3eaf087ef22da1cb: lt,
      __wbg_deleteVertexArrayOES_2214ecdf65be031d: Gt,
      __wbg_log_ff86bbb34c295e21: Wr,
      __wbg_info_ef9e889444913d2f: Ar,
      __wbg_warn_228ff2257384d295: Vu,
      __wbg_debug_29e5044b8c3730bb: vt,
      __wbg_error_d1fc0193610e0e39: vn,
      __wbg_error_9b95f63d905893d2: Sn,
      __wbg_code_f0359f3273037430: Me,
      __wbg_createObjectURL_45693a1454d24dac: _t,
      __wbg_revokeObjectURL_52940372bc4245cf: dc,
      __wbg_new_bdf613c6b0b3d702: rb,
      __wbg_inlineSize_0be24bd91656e021: Pr,
      __wbg_addEventListener_847fd86b8c33ec43: x_,
      __wbg_disconnect_cfb0d06aca1c1b50: nn,
      __wbg_blockSize_4a396ef99671a8a3: _e,
      __wbg_observe_0bd2cd721b4e32da: ub,
      __wbg_observe_2ffc8a70dc1147d1: gb,
      __wbg_unobserve_fff2444f7a490382: Pu,
      __wbg_removeEventListener_4e20bd5fac3de092: Xb,
      __wbg_altKey_423da1d67b588078: h_,
      __wbg_ctrlKey_b7978e4cf78dc62b: yt,
      __wbg_shiftKey_a6ce93ef743d5834: Jo,
      __wbg_metaKey_33c588e07fd74724: jr,
      __wbg_location_1c5fe5c54f34cfc2: Vr,
      __wbg_repeat_f86675ce521ba584: ec,
      __wbg_key_76125a528069feff: Er,
      __wbg_new_b9daede95aa58c54: tb,
      __wbg_disconnect_098ee921e4c012a2: tn,
      __wbg_observe_1c390aab39e98a11: ib,
      __wbg_set_onmessage_5e09c5c5df17fb8b: Of,
      __wbg_close_ba88eb9a9b3180c7: Pe,
      __wbg_postMessage_56704f0f0cc1999c: Tb,
      __wbg_start_519d7e0585a678a1: ed,
      __wbg_signal_fac908876f45725d: Zo,
      __wbg_new_5f28518387ad0e34: eb,
      __wbg_abort_f8d1589eb0c65ee2: w_,
      __wbg_media_a175d27456ed4b5f: $r,
      __wbg_matches_a47c420646498c64: Kr,
      __wbg_addListener_2b9e33a7d961fe62: y_,
      __wbg_removeListener_5bad3b754268452a: Yb,
      __wbg_set_box_fc386a28d2eedbf8: Jc,
      __wbg_port1_3496d05bb44c8f4e: Mb,
      __wbg_framebufferTextureMultiviewOVR_63308e847d8b8f6c: Rn,
      __wbg_port2_7bdd24b86c6fc95d: Fb,
      __wbg_new_4f75c2b453083268: _b,
      __wbg_getPropertyValue_c0aae8b8341401f1: fr,
      __wbg_isIntersecting_ec9e594039aba037: Br,
      __wbg_removeProperty_24e2a492b137f2d7: Hb,
      __wbg_setProperty_3fe74e09d53acb0b: Ic,
      __wbg_queryCounterEXT_d43bae4582de7efd: qb,
      __wbg_then_e3f7f2d365708be8: Ud,
      __wbg_resolve_dbf78ab4942478b0: oc,
      __wbg_new_cd4348290afae586: bb,
      __wbg_new_37eb45aaf5eeb820: Zr,
      __wbg_of_027eb15371aac932: sb,
      __wbg_of_e7ea0fcd535c1444: wb,
      __wbg_new_with_byte_offset_and_length_3cd32055a417f095: fb,
      __wbg_length_186163212ffe79c3: Or,
      __wbg_set_118fefd528ab0a79: Fc,
      __wbg_is_2248ff2b575d60c7: Lr,
      __wbg_prototypesetcall_13162965d1fe7aa3: Ob,
      __wbg_static_accessor_GLOBAL_THIS_003ee833af9699fc: td,
      __wbg_static_accessor_SELF_53bb20457401453d: rd,
      __wbg_static_accessor_GLOBAL_e4293fb22cbe77da: nd,
      __wbg_static_accessor_WINDOW_b5e0810bfecb7feb: bd,
      __wbg_set_2793479888329cb6: Tc,
      __wbg_queueMicrotask_1e8503a8a690f0a3: Wb,
      __wbg_queueMicrotask_4a1a4d8dd332373b: zb,
      __wbg___wbindgen_string_get_7ce8eee7fd327545: i_,
      __wbg___wbindgen_number_get_934b640d0889af78: u_,
      __wbg___wbindgen_throw_4c88d8bf264fd984: g_,
      __wbg___wbindgen_is_null_c22311b1cc228e3a: f_,
      __wbg___wbindgen_is_string_fc456fee5d3317de: o_,
      __wbg___wbindgen_boolean_get_4f1baf9a00be3c74: b_,
      __wbg___wbindgen_is_function_741ff2bb612836f5: a_,
      __wbg___wbindgen_is_undefined_be5b34249ff1fc15: d_,
      __wbg__wbg_cb_unref_09736879a3f67559: s_,
      __wbg___wbindgen_debug_string_f249a2a76caa9a55: c_,
      __wbindgen_init_externref_table: wi,
      __wbindgen_generic_0000000000000001: ju,
      __wbindgen_generic_0000000000000002: Nu,
      __wbindgen_generic_0000000000000003: Qu,
      __wbindgen_generic_0000000000000004: Xu,
      __wbindgen_generic_0000000000000005: Yu,
      __wbindgen_generic_0000000000000006: Hu,
      __wbindgen_generic_0000000000000007: Ju,
      __wbindgen_generic_0000000000000008: Zu,
      __wbindgen_generic_0000000000000009: _i,
      __wbindgen_generic_000000000000000a: ei,
      __wbindgen_generic_000000000000000b: ti,
      __wbindgen_generic_000000000000000c: ni,
      __wbindgen_generic_000000000000000d: ri,
      __wbindgen_generic_000000000000000e: bi,
      __wbindgen_generic_000000000000000f: ci,
      __wbindgen_generic_0000000000000010: ai,
      __wbindgen_generic_0000000000000011: fi,
      __wbindgen_generic_0000000000000012: oi,
      __wbindgen_generic_0000000000000013: di,
      __wbindgen_generic_0000000000000014: ui,
      __wbindgen_generic_0000000000000015: ii,
      __wbindgen_generic_0000000000000016: gi,
      __wbindgen_generic_0000000000000017: si
    }
  }, e_), c0 = l.memory, a0 = l.main, f0 = l.run_web, o0 = l.__abort_handler, d0 = l.__instance_terminated, u0 = l.__wasm_bindgen_func_elem_11043, i0 = l.__wasm_bindgen_func_elem_2983, g0 = l.__wasm_bindgen_func_elem_3224, s0 = l.__wasm_bindgen_func_elem_3224_12, w0 = l.__wasm_bindgen_func_elem_3224_13, l0 = l.__wasm_bindgen_func_elem_2982, m0 = l.__wasm_bindgen_func_elem_2982_10, p0 = l.__wasm_bindgen_func_elem_2982_11, x0 = l.__wasm_bindgen_func_elem_2982_4, y0 = l.__wasm_bindgen_func_elem_2982_5, h0 = l.__wasm_bindgen_func_elem_2982_6, S0 = l.__wasm_bindgen_func_elem_2982_8, v0 = l.__wasm_bindgen_func_elem_2982_9, I0 = l.__wasm_bindgen_func_elem_2981, D0 = l.__wbindgen_export, A0 = l.__wbindgen_export2, P0 = l.__wbindgen_export3, M0 = l.__wbindgen_export4, F0 = l.__wbindgen_externrefs, T0 = l.__wbindgen_export5, k0 = l.__wbindgen_export6, B0 = l.__wbindgen_add_to_stack_pointer, L0 = l.__wbindgen_export7, Z = l.__wbindgen_start, E0 = Object.freeze(Object.defineProperty({
    __proto__: null,
    __abort_handler: o0,
    __instance_terminated: d0,
    __wasm_bindgen_func_elem_11043: u0,
    __wasm_bindgen_func_elem_2981: I0,
    __wasm_bindgen_func_elem_2982: l0,
    __wasm_bindgen_func_elem_2982_10: m0,
    __wasm_bindgen_func_elem_2982_11: p0,
    __wasm_bindgen_func_elem_2982_4: x0,
    __wasm_bindgen_func_elem_2982_5: y0,
    __wasm_bindgen_func_elem_2982_6: h0,
    __wasm_bindgen_func_elem_2982_8: S0,
    __wasm_bindgen_func_elem_2982_9: v0,
    __wasm_bindgen_func_elem_2983: i0,
    __wasm_bindgen_func_elem_3224: g0,
    __wasm_bindgen_func_elem_3224_12: s0,
    __wasm_bindgen_func_elem_3224_13: w0,
    __wbindgen_add_to_stack_pointer: B0,
    __wbindgen_export: D0,
    __wbindgen_export2: A0,
    __wbindgen_export3: P0,
    __wbindgen_export4: M0,
    __wbindgen_export5: T0,
    __wbindgen_export6: k0,
    __wbindgen_export7: L0,
    __wbindgen_externrefs: F0,
    __wbindgen_start: Z,
    main: a0,
    memory: c0,
    run_web: f0
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  b0(E0);
  Z();
})();
export {
  __tla,
  O0 as run_web
};
