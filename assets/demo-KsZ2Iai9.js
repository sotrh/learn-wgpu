import { _ as __ } from "./vite-plugin-wasm-helper-D7K_KhUE.js";
let wg;
let __tla = (async () => {
  const e_ = "/learn-wgpu/assets/demo_bg-C1Mt--ND.wasm";
  wg = function() {
    f.run_web();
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
    return s(t) ? 16777215 : t ? 1 : 0;
  }
  function c_(_, e) {
    const t = J(e), n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
    g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
  }
  function a_(_) {
    return typeof _ == "function";
  }
  function f_(_) {
    return _ === null;
  }
  function o_(_) {
    const e = _;
    return typeof e == "object" && e !== null;
  }
  function u_(_) {
    return typeof _ == "string";
  }
  function d_(_) {
    return _ === void 0;
  }
  function i_(_, e) {
    const t = e, n = typeof t == "number" ? t : void 0;
    g().setFloat64((_ >>> 0) + 8, s(n) ? 0 : n, true), g().setInt32((_ >>> 0) + 0, !s(n), true);
  }
  function g_(_, e) {
    const t = e, n = typeof t == "string" ? t : void 0;
    var r = s(n) ? 0 : y(n, f.__wbindgen_export, f.__wbindgen_export2), b = p;
    g().setInt32((_ >>> 0) + 4, b, true), g().setInt32((_ >>> 0) + 0, r, true);
  }
  function s_(_, e) {
    throw new Error(i(_, e));
  }
  function w_(_) {
    _._wbg_cb_unref();
  }
  function l_(_) {
    _.abort();
  }
  function m_(_) {
    const e = _.activeElement;
    return s(e) ? 0 : w(e);
  }
  function p_(_, e) {
    _.activeTexture(e >>> 0);
  }
  function x_(_, e) {
    _.activeTexture(e >>> 0);
  }
  function y_() {
    return a(function(_, e, t, n) {
      _.addEventListener(i(e, t), n);
    }, arguments);
  }
  function h_() {
    return a(function(_, e) {
      _.addListener(e);
    }, arguments);
  }
  function v_(_) {
    return _.altKey;
  }
  function S_(_) {
    return _.altKey;
  }
  function I_(_, e, t) {
    return _.animate(e, t);
  }
  function D_() {
    return a(function(_, e) {
      return _.appendChild(e);
    }, arguments);
  }
  function A_() {
    return a(function(_, e, t, n, r) {
      _.append(i(e, t), i(n, r));
    }, arguments);
  }
  function P_() {
    return a(function(_) {
      return _.arrayBuffer();
    }, arguments);
  }
  function M_(_, e, t) {
    _.attachShader(e, t);
  }
  function F_(_, e, t) {
    _.attachShader(e, t);
  }
  function T_(_, e, t) {
    _.beginQuery(e >>> 0, t);
  }
  function k_() {
    return a(function(_, e) {
      return _.beginRenderPass(e);
    }, arguments);
  }
  function B_(_, e, t, n, r) {
    _.bindAttribLocation(e, t >>> 0, i(n, r));
  }
  function L_(_, e, t, n, r) {
    _.bindAttribLocation(e, t >>> 0, i(n, r));
  }
  function E_(_, e, t, n, r, b) {
    _.bindBufferRange(e >>> 0, t >>> 0, n, r, b);
  }
  function C_(_, e, t) {
    _.bindBuffer(e >>> 0, t);
  }
  function R_(_, e, t) {
    _.bindBuffer(e >>> 0, t);
  }
  function O_(_, e, t) {
    _.bindFramebuffer(e >>> 0, t);
  }
  function q_(_, e, t) {
    _.bindFramebuffer(e >>> 0, t);
  }
  function G_(_, e, t) {
    _.bindRenderbuffer(e >>> 0, t);
  }
  function V_(_, e, t) {
    _.bindRenderbuffer(e >>> 0, t);
  }
  function W_(_, e, t) {
    _.bindSampler(e >>> 0, t);
  }
  function U_(_, e, t) {
    _.bindTexture(e >>> 0, t);
  }
  function z_(_, e, t) {
    _.bindTexture(e >>> 0, t);
  }
  function j_(_, e) {
    _.bindVertexArrayOES(e);
  }
  function K_(_, e) {
    _.bindVertexArray(e);
  }
  function $_(_, e, t, n, r) {
    _.blendColor(e, t, n, r);
  }
  function N_(_, e, t, n, r) {
    _.blendColor(e, t, n, r);
  }
  function Q_(_, e, t) {
    _.blendEquationSeparate(e >>> 0, t >>> 0);
  }
  function X_(_, e, t) {
    _.blendEquationSeparate(e >>> 0, t >>> 0);
  }
  function Y_(_, e) {
    _.blendEquation(e >>> 0);
  }
  function H_(_, e) {
    _.blendEquation(e >>> 0);
  }
  function J_(_, e, t, n, r) {
    _.blendFuncSeparate(e >>> 0, t >>> 0, n >>> 0, r >>> 0);
  }
  function Z_(_, e, t, n, r) {
    _.blendFuncSeparate(e >>> 0, t >>> 0, n >>> 0, r >>> 0);
  }
  function _e(_, e, t) {
    _.blendFunc(e >>> 0, t >>> 0);
  }
  function ee(_, e, t) {
    _.blendFunc(e >>> 0, t >>> 0);
  }
  function te(_, e, t, n, r, b, c, o, u, d, m) {
    _.blitFramebuffer(e, t, n, r, b, c, o, u, d >>> 0, m >>> 0);
  }
  function ne(_) {
    return _.blockSize;
  }
  function re(_) {
    const e = _.body;
    return s(e) ? 0 : w(e);
  }
  function be(_, e) {
    const t = e.brand, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
    g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
  }
  function ce(_) {
    return _.brands;
  }
  function ae(_, e, t, n) {
    _.bufferData(e >>> 0, t, n >>> 0);
  }
  function fe(_, e, t, n) {
    _.bufferData(e >>> 0, t, n >>> 0);
  }
  function oe(_, e, t, n) {
    _.bufferData(e >>> 0, t, n >>> 0);
  }
  function ue(_, e, t, n) {
    _.bufferData(e >>> 0, t, n >>> 0);
  }
  function de(_, e, t, n) {
    _.bufferSubData(e >>> 0, t, n);
  }
  function ie(_, e, t, n) {
    _.bufferSubData(e >>> 0, t, n);
  }
  function ge(_) {
    return _.button;
  }
  function se(_) {
    return _.buttons;
  }
  function we() {
    return a(function(_, e) {
      return _.call(e);
    }, arguments);
  }
  function le() {
    return a(function(_, e) {
      _.cancelAnimationFrame(e);
    }, arguments);
  }
  function me(_, e) {
    _.cancelIdleCallback(e >>> 0);
  }
  function pe(_) {
    _.cancel();
  }
  function xe(_, e) {
    return _.catch(e);
  }
  function ye(_, e, t, n, r) {
    _.clearBufferfv(e >>> 0, t, x(n, r));
  }
  function he(_, e, t, n, r) {
    _.clearBufferiv(e >>> 0, t, I(n, r));
  }
  function ve(_, e, t, n, r) {
    _.clearBufferuiv(e >>> 0, t, P(n, r));
  }
  function Se(_, e) {
    _.clearDepth(e);
  }
  function Ie(_, e) {
    _.clearDepth(e);
  }
  function De(_, e) {
    _.clearStencil(e);
  }
  function Ae(_, e) {
    _.clearStencil(e);
  }
  function Pe(_, e) {
    _.clearTimeout(e);
  }
  function Me(_, e) {
    _.clear(e >>> 0);
  }
  function Fe(_, e) {
    _.clear(e >>> 0);
  }
  function Te(_, e, t, n) {
    return _.clientWaitSync(e, t >>> 0, n >>> 0);
  }
  function ke(_) {
    _.close();
  }
  function Be(_, e) {
    const t = e.code, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
    g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
  }
  function Le(_, e, t, n, r) {
    _.colorMask(e !== 0, t !== 0, n !== 0, r !== 0);
  }
  function Ee(_, e, t, n, r) {
    _.colorMask(e !== 0, t !== 0, n !== 0, r !== 0);
  }
  function Ce(_, e) {
    _.compileShader(e);
  }
  function Re(_, e) {
    _.compileShader(e);
  }
  function Oe(_, e, t, n, r, b, c, o, u) {
    _.compressedTexSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u);
  }
  function qe(_, e, t, n, r, b, c, o, u, d) {
    _.compressedTexSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u, d);
  }
  function Ge(_, e, t, n, r, b, c, o, u) {
    _.compressedTexSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u);
  }
  function Ve(_, e, t, n, r, b, c, o, u, d, m, h) {
    _.compressedTexSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m, h);
  }
  function We(_, e, t, n, r, b, c, o, u, d, m) {
    _.compressedTexSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m);
  }
  function Ue() {
    return a(function(_, e) {
      _.configure(e);
    }, arguments);
  }
  function ze(_, e) {
    return _.contains(e);
  }
  function je(_) {
    return _.contentRect;
  }
  function Ke(_, e, t, n, r, b) {
    _.copyBufferSubData(e >>> 0, t >>> 0, n, r, b);
  }
  function $e(_, e, t, n, r, b, c, o, u) {
    _.copyTexSubImage2D(e >>> 0, t, n, r, b, c, o, u);
  }
  function Ne(_, e, t, n, r, b, c, o, u) {
    _.copyTexSubImage2D(e >>> 0, t, n, r, b, c, o, u);
  }
  function Qe(_, e, t, n, r, b, c, o, u, d) {
    _.copyTexSubImage3D(e >>> 0, t, n, r, b, c, o, u, d);
  }
  function Xe() {
    return a(function(_, e) {
      return _.createBindGroupLayout(e);
    }, arguments);
  }
  function Ye(_, e) {
    return _.createBindGroup(e);
  }
  function He(_) {
    const e = _.createBuffer();
    return s(e) ? 0 : w(e);
  }
  function Je() {
    return a(function(_, e) {
      return _.createBuffer(e);
    }, arguments);
  }
  function Ze(_) {
    const e = _.createBuffer();
    return s(e) ? 0 : w(e);
  }
  function _t(_, e) {
    return _.createCommandEncoder(e);
  }
  function et() {
    return a(function(_, e, t) {
      return _.createElement(i(e, t));
    }, arguments);
  }
  function tt(_) {
    const e = _.createFramebuffer();
    return s(e) ? 0 : w(e);
  }
  function nt(_) {
    const e = _.createFramebuffer();
    return s(e) ? 0 : w(e);
  }
  function rt() {
    return a(function(_, e) {
      const t = URL.createObjectURL(e), n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
      g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
    }, arguments);
  }
  function bt(_, e) {
    return _.createPipelineLayout(e);
  }
  function ct(_) {
    const e = _.createProgram();
    return s(e) ? 0 : w(e);
  }
  function at(_) {
    const e = _.createProgram();
    return s(e) ? 0 : w(e);
  }
  function ft(_) {
    const e = _.createQuery();
    return s(e) ? 0 : w(e);
  }
  function ot() {
    return a(function(_, e) {
      return _.createRenderPipeline(e);
    }, arguments);
  }
  function ut(_) {
    const e = _.createRenderbuffer();
    return s(e) ? 0 : w(e);
  }
  function dt(_) {
    const e = _.createRenderbuffer();
    return s(e) ? 0 : w(e);
  }
  function it(_) {
    const e = _.createSampler();
    return s(e) ? 0 : w(e);
  }
  function gt(_, e) {
    return _.createSampler(e);
  }
  function st(_, e) {
    return _.createShaderModule(e);
  }
  function wt(_, e) {
    const t = _.createShader(e >>> 0);
    return s(t) ? 0 : w(t);
  }
  function lt(_, e) {
    const t = _.createShader(e >>> 0);
    return s(t) ? 0 : w(t);
  }
  function mt(_) {
    const e = _.createTexture();
    return s(e) ? 0 : w(e);
  }
  function pt() {
    return a(function(_, e) {
      return _.createTexture(e);
    }, arguments);
  }
  function xt(_) {
    const e = _.createTexture();
    return s(e) ? 0 : w(e);
  }
  function yt(_) {
    const e = _.createVertexArrayOES();
    return s(e) ? 0 : w(e);
  }
  function ht(_) {
    const e = _.createVertexArray();
    return s(e) ? 0 : w(e);
  }
  function vt() {
    return a(function(_, e) {
      return _.createView(e);
    }, arguments);
  }
  function St(_) {
    return _.ctrlKey;
  }
  function It(_) {
    return _.ctrlKey;
  }
  function Dt(_, e) {
    _.cullFace(e >>> 0);
  }
  function At(_, e) {
    _.cullFace(e >>> 0);
  }
  function Pt(_) {
    console.debug(_);
  }
  function Mt(_, e) {
    _.deleteBuffer(e);
  }
  function Ft(_, e) {
    _.deleteBuffer(e);
  }
  function Tt(_, e) {
    _.deleteFramebuffer(e);
  }
  function kt(_, e) {
    _.deleteFramebuffer(e);
  }
  function Bt(_, e) {
    _.deleteProgram(e);
  }
  function Lt(_, e) {
    _.deleteProgram(e);
  }
  function Et(_, e) {
    _.deleteQuery(e);
  }
  function Ct(_, e) {
    _.deleteRenderbuffer(e);
  }
  function Rt(_, e) {
    _.deleteRenderbuffer(e);
  }
  function Ot(_, e) {
    _.deleteSampler(e);
  }
  function qt(_, e) {
    _.deleteShader(e);
  }
  function Gt(_, e) {
    _.deleteShader(e);
  }
  function Vt(_, e) {
    _.deleteSync(e);
  }
  function Wt(_, e) {
    _.deleteTexture(e);
  }
  function Ut(_, e) {
    _.deleteTexture(e);
  }
  function zt(_, e) {
    _.deleteVertexArrayOES(e);
  }
  function jt(_, e) {
    _.deleteVertexArray(e);
  }
  function Kt(_) {
    return _.deltaMode;
  }
  function $t(_) {
    return _.deltaX;
  }
  function Nt(_) {
    return _.deltaY;
  }
  function Qt(_, e) {
    _.depthFunc(e >>> 0);
  }
  function Xt(_, e) {
    _.depthFunc(e >>> 0);
  }
  function Yt(_, e) {
    _.depthMask(e !== 0);
  }
  function Ht(_, e) {
    _.depthMask(e !== 0);
  }
  function Jt(_, e, t) {
    _.depthRange(e, t);
  }
  function Zt(_, e, t) {
    _.depthRange(e, t);
  }
  function _n(_) {
    return _.devicePixelContentBoxSize;
  }
  function en(_) {
    return _.devicePixelRatio;
  }
  function tn(_, e) {
    _.disableVertexAttribArray(e >>> 0);
  }
  function nn(_, e) {
    _.disableVertexAttribArray(e >>> 0);
  }
  function rn(_, e) {
    _.disable(e >>> 0);
  }
  function bn(_, e) {
    _.disable(e >>> 0);
  }
  function cn(_) {
    _.disconnect();
  }
  function an(_) {
    _.disconnect();
  }
  function fn(_) {
    const e = _.document;
    return s(e) ? 0 : w(e);
  }
  function on(_) {
    return _.done;
  }
  function un(_, e, t, n, r) {
    _.drawArraysInstancedANGLE(e >>> 0, t, n, r);
  }
  function dn(_, e, t, n, r) {
    _.drawArraysInstanced(e >>> 0, t, n, r);
  }
  function gn(_, e, t, n) {
    _.drawArrays(e >>> 0, t, n);
  }
  function sn(_, e, t, n) {
    _.drawArrays(e >>> 0, t, n);
  }
  function wn(_, e) {
    _.drawBuffersWEBGL(e);
  }
  function ln(_, e) {
    _.drawBuffers(e);
  }
  function mn(_, e, t, n, r, b) {
    _.drawElementsInstancedANGLE(e >>> 0, t, n >>> 0, r, b);
  }
  function pn(_, e, t, n, r, b) {
    _.drawElementsInstanced(e >>> 0, t, n >>> 0, r, b);
  }
  function xn(_, e, t, n, r, b) {
    _.drawIndexed(e >>> 0, t >>> 0, n >>> 0, r, b >>> 0);
  }
  function yn(_, e) {
    _.enableVertexAttribArray(e >>> 0);
  }
  function hn(_, e) {
    _.enableVertexAttribArray(e >>> 0);
  }
  function vn(_, e) {
    _.enable(e >>> 0);
  }
  function Sn(_, e) {
    _.enable(e >>> 0);
  }
  function In(_, e) {
    _.endQuery(e >>> 0);
  }
  function Dn(_) {
    _.end();
  }
  function An(_, e) {
    let t, n;
    try {
      t = _, n = e, console.error(i(_, e));
    } finally {
      f.__wbindgen_export3(t, n, 1);
    }
  }
  function Pn(_, e) {
    console.error(_, e);
  }
  function Mn(_) {
    console.error(_);
  }
  function Fn(_, e, t) {
    const n = _.fenceSync(e >>> 0, t >>> 0);
    return s(n) ? 0 : w(n);
  }
  function Tn(_, e) {
    return _.fetch(e);
  }
  function kn(_) {
    return fetch(_);
  }
  function Bn(_, e) {
    return _.finish(e);
  }
  function Ln(_) {
    _.finish();
  }
  function En(_) {
    return _.finish();
  }
  function Cn(_) {
    _.finish();
  }
  function Rn(_) {
    _.flush();
  }
  function On(_) {
    _.flush();
  }
  function qn() {
    return a(function(_) {
      _.focus();
    }, arguments);
  }
  function Gn(_, e, t, n, r) {
    _.framebufferRenderbuffer(e >>> 0, t >>> 0, n >>> 0, r);
  }
  function Vn(_, e, t, n, r) {
    _.framebufferRenderbuffer(e >>> 0, t >>> 0, n >>> 0, r);
  }
  function Wn(_, e, t, n, r, b) {
    _.framebufferTexture2D(e >>> 0, t >>> 0, n >>> 0, r, b);
  }
  function Un(_, e, t, n, r, b) {
    _.framebufferTexture2D(e >>> 0, t >>> 0, n >>> 0, r, b);
  }
  function zn(_, e, t, n, r, b) {
    _.framebufferTextureLayer(e >>> 0, t >>> 0, n, r, b);
  }
  function jn(_, e, t, n, r, b, c) {
    _.framebufferTextureMultiviewOVR(e >>> 0, t >>> 0, n, r, b, c);
  }
  function Kn(_, e) {
    _.frontFace(e >>> 0);
  }
  function $n(_, e) {
    _.frontFace(e >>> 0);
  }
  function Nn(_) {
    const e = _.fullscreenElement;
    return s(e) ? 0 : w(e);
  }
  function Qn(_, e, t, n) {
    _.getBufferSubData(e >>> 0, t, n);
  }
  function Xn(_) {
    return _.getCoalescedEvents();
  }
  function Yn(_) {
    return _.getCoalescedEvents;
  }
  function Hn() {
    return a(function(_, e) {
      const t = _.getComputedStyle(e);
      return s(t) ? 0 : w(t);
    }, arguments);
  }
  function Jn() {
    return a(function(_, e, t) {
      const n = _.getContext(i(e, t));
      return s(n) ? 0 : w(n);
    }, arguments);
  }
  function Zn() {
    return a(function(_, e, t, n) {
      const r = _.getContext(i(e, t), n);
      return s(r) ? 0 : w(r);
    }, arguments);
  }
  function _r() {
    return a(function(_, e, t) {
      const n = _.getContext(i(e, t));
      return s(n) ? 0 : w(n);
    }, arguments);
  }
  function er() {
    return a(function(_, e, t, n) {
      const r = _.getContext(i(e, t), n);
      return s(r) ? 0 : w(r);
    }, arguments);
  }
  function tr() {
    return a(function(_) {
      return _.getCurrentTexture();
    }, arguments);
  }
  function nr(_, e, t) {
    const n = _.getElementById(i(e, t));
    return s(n) ? 0 : w(n);
  }
  function rr() {
    return a(function(_, e, t) {
      const n = _.getExtension(i(e, t));
      return s(n) ? 0 : w(n);
    }, arguments);
  }
  function br() {
    return a(function(_, e, t) {
      return _.getIndexedParameter(e >>> 0, t >>> 0);
    }, arguments);
  }
  function cr() {
    return a(function(_, e, t) {
      return _.getMappedRange(e, t);
    }, arguments);
  }
  function ar(_, e) {
    return Object.getOwnPropertyDescriptor(_, e);
  }
  function fr() {
    return a(function(_, e) {
      return _.getParameter(e >>> 0);
    }, arguments);
  }
  function or() {
    return a(function(_, e) {
      return _.getParameter(e >>> 0);
    }, arguments);
  }
  function ur(_) {
    const e = _.getPreferredCanvasFormat();
    return (D.indexOf(e) + 1 || 102) - 1;
  }
  function dr(_, e, t) {
    const n = e.getProgramInfoLog(t);
    var r = s(n) ? 0 : y(n, f.__wbindgen_export, f.__wbindgen_export2), b = p;
    g().setInt32((_ >>> 0) + 4, b, true), g().setInt32((_ >>> 0) + 0, r, true);
  }
  function ir(_, e, t) {
    const n = e.getProgramInfoLog(t);
    var r = s(n) ? 0 : y(n, f.__wbindgen_export, f.__wbindgen_export2), b = p;
    g().setInt32((_ >>> 0) + 4, b, true), g().setInt32((_ >>> 0) + 0, r, true);
  }
  function gr(_, e, t) {
    return _.getProgramParameter(e, t >>> 0);
  }
  function sr(_, e, t) {
    return _.getProgramParameter(e, t >>> 0);
  }
  function wr() {
    return a(function(_, e, t, n) {
      const r = e.getPropertyValue(i(t, n)), b = y(r, f.__wbindgen_export, f.__wbindgen_export2), c = p;
      g().setInt32((_ >>> 0) + 4, c, true), g().setInt32((_ >>> 0) + 0, b, true);
    }, arguments);
  }
  function lr(_, e, t) {
    return _.getQueryParameter(e, t >>> 0);
  }
  function mr(_, e, t) {
    const n = e.getShaderInfoLog(t);
    var r = s(n) ? 0 : y(n, f.__wbindgen_export, f.__wbindgen_export2), b = p;
    g().setInt32((_ >>> 0) + 4, b, true), g().setInt32((_ >>> 0) + 0, r, true);
  }
  function pr(_, e, t) {
    const n = e.getShaderInfoLog(t);
    var r = s(n) ? 0 : y(n, f.__wbindgen_export, f.__wbindgen_export2), b = p;
    g().setInt32((_ >>> 0) + 4, b, true), g().setInt32((_ >>> 0) + 0, r, true);
  }
  function xr(_, e, t) {
    return _.getShaderParameter(e, t >>> 0);
  }
  function yr(_, e, t) {
    return _.getShaderParameter(e, t >>> 0);
  }
  function hr(_) {
    const e = _.getSupportedExtensions();
    return s(e) ? 0 : w(e);
  }
  function vr(_) {
    const e = _.getSupportedProfiles();
    return s(e) ? 0 : w(e);
  }
  function Sr(_, e, t) {
    return _.getSyncParameter(e, t >>> 0);
  }
  function Ir(_, e, t, n) {
    return _.getUniformBlockIndex(e, i(t, n));
  }
  function Dr(_, e, t, n) {
    const r = _.getUniformLocation(e, i(t, n));
    return s(r) ? 0 : w(r);
  }
  function Ar(_, e, t, n) {
    const r = _.getUniformLocation(e, i(t, n));
    return s(r) ? 0 : w(r);
  }
  function Pr(_, e) {
    const t = _[e >>> 0];
    return s(t) ? 0 : w(t);
  }
  function Mr() {
    return a(function(_, e) {
      return Reflect.get(_, e);
    }, arguments);
  }
  function Fr(_, e) {
    return _[e >>> 0];
  }
  function Tr(_, e) {
    return _[e >>> 0];
  }
  function kr(_) {
    return _.gpu;
  }
  function Br() {
    return a(function(_, e) {
      return Reflect.has(_, e);
    }, arguments);
  }
  function Lr(_) {
    return _.headers;
  }
  function Er(_) {
    return _.height;
  }
  function Cr(_, e, t) {
    return _.includes(e, t);
  }
  function Rr(_) {
    console.info(_);
  }
  function Or(_) {
    return _.inlineSize;
  }
  function qr(_) {
    let e;
    try {
      e = _ instanceof HTMLCanvasElement;
    } catch {
      e = false;
    }
    return e;
  }
  function Gr(_) {
    let e;
    try {
      e = _ instanceof Response;
    } catch {
      e = false;
    }
    return e;
  }
  function Vr(_) {
    let e;
    try {
      e = _ instanceof WebGL2RenderingContext;
    } catch {
      e = false;
    }
    return e;
  }
  function Wr(_) {
    let e;
    try {
      e = _ instanceof Window;
    } catch {
      e = false;
    }
    return e;
  }
  function Ur() {
    return a(function(_, e, t) {
      _.invalidateFramebuffer(e >>> 0, t);
    }, arguments);
  }
  function zr(_) {
    return _.isIntersecting;
  }
  function jr(_, e) {
    return Object.is(_, e);
  }
  function Kr() {
    return Symbol.iterator;
  }
  function $r(_, e) {
    const t = e.key, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
    g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
  }
  function Nr(_, e) {
    const t = e.label, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
    g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
  }
  function Qr(_) {
    return _.length;
  }
  function Xr(_) {
    return _.length;
  }
  function Yr(_, e) {
    _.linkProgram(e);
  }
  function Hr(_, e) {
    _.linkProgram(e);
  }
  function Jr(_) {
    return _.location;
  }
  function Zr(_) {
    return _.location;
  }
  function _b(_) {
    console.log(_);
  }
  function eb(_, e, t, n) {
    return _.mapAsync(e >>> 0, t, n);
  }
  function tb() {
    return a(function(_, e, t) {
      const n = _.matchMedia(i(e, t));
      return s(n) ? 0 : w(n);
    }, arguments);
  }
  function nb(_) {
    return _.matches;
  }
  function rb(_, e) {
    const t = e.media, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
    g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
  }
  function bb(_) {
    return _.metaKey;
  }
  function cb(_) {
    return _.metaKey;
  }
  function ab(_) {
    return _.movementX;
  }
  function fb(_) {
    return _.movementY;
  }
  function ob(_) {
    return _.navigator;
  }
  function ub(_) {
    return _.navigator;
  }
  function db(_) {
    return new Uint8Array(_);
  }
  function ib() {
    return a(function() {
      return new Headers();
    }, arguments);
  }
  function gb() {
    return a(function(_, e) {
      return new OffscreenCanvas(_ >>> 0, e >>> 0);
    }, arguments);
  }
  function sb() {
    return new Array();
  }
  function wb() {
    return a(function() {
      return new MessageChannel();
    }, arguments);
  }
  function lb() {
    return a(function() {
      return new AbortController();
    }, arguments);
  }
  function mb() {
    return a(function(_) {
      return new IntersectionObserver(_);
    }, arguments);
  }
  function pb() {
    return new Error();
  }
  function xb() {
    return a(function(_) {
      return new ResizeObserver(_);
    }, arguments);
  }
  function yb() {
    return new Object();
  }
  function hb() {
    return a(function(_, e) {
      return new Worker(i(_, e));
    }, arguments);
  }
  function vb(_, e) {
    return new Uint8Array(T(_, e));
  }
  function Sb() {
    return new Object();
  }
  function Ib(_, e, t) {
    return new Uint8Array(_, e >>> 0, t >>> 0);
  }
  function Db() {
    return a(function(_, e, t) {
      return new Request(i(_, e), t);
    }, arguments);
  }
  function Ab() {
    return a(function(_, e) {
      return new Blob(_, e);
    }, arguments);
  }
  function Pb(_) {
    return _.next;
  }
  function Mb() {
    return a(function(_) {
      return _.next();
    }, arguments);
  }
  function Fb(_) {
    return _.now();
  }
  function Tb(_, e) {
    _.observe(e);
  }
  function kb(_, e) {
    _.observe(e);
  }
  function Bb(_, e, t) {
    _.observe(e, t);
  }
  function Lb(_) {
    return Array.of(_);
  }
  function Eb(_, e) {
    return Array.of(_, e);
  }
  function Cb(_) {
    return _.offsetX;
  }
  function Rb(_) {
    return _.offsetY;
  }
  function Ob(_) {
    return _.onSubmittedWorkDone();
  }
  function qb() {
    return a(function(_, e) {
      const t = e.origin, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
      g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
    }, arguments);
  }
  function Gb(_) {
    return _.performance;
  }
  function Vb(_) {
    return _.persisted;
  }
  function Wb(_, e, t) {
    _.pixelStorei(e >>> 0, t);
  }
  function Ub(_, e, t) {
    _.pixelStorei(e >>> 0, t);
  }
  function zb(_) {
    _.play();
  }
  function jb(_) {
    return _.pointerId;
  }
  function Kb(_, e) {
    const t = e.pointerType, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
    g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
  }
  function $b(_, e, t) {
    _.polygonOffset(e, t);
  }
  function Nb(_, e, t) {
    _.polygonOffset(e, t);
  }
  function Qb(_) {
    return _.port1;
  }
  function Xb(_) {
    return _.port2;
  }
  function Yb() {
    return a(function(_, e) {
      _.postMessage(e);
    }, arguments);
  }
  function Hb() {
    return a(function(_, e, t) {
      _.postMessage(e, t);
    }, arguments);
  }
  function Jb(_, e, t) {
    return _.postTask(e, t);
  }
  function Zb(_) {
    return _.pressure;
  }
  function _c(_) {
    _.preventDefault();
  }
  function ec() {
    return ResizeObserverEntry.prototype;
  }
  function tc(_, e, t) {
    Uint8Array.prototype.set.call(T(_, e), t);
  }
  function nc(_, e) {
    return _.push(e);
  }
  function rc(_, e, t) {
    _.queryCounterEXT(e, t >>> 0);
  }
  function bc() {
    return a(function(_, e, t) {
      return _.querySelectorAll(i(e, t));
    }, arguments);
  }
  function cc() {
    return a(function(_, e, t) {
      const n = _.querySelector(i(e, t));
      return s(n) ? 0 : w(n);
    }, arguments);
  }
  function ac(_) {
    return _.queueMicrotask;
  }
  function fc(_) {
    queueMicrotask(_);
  }
  function oc(_, e) {
    _.queueMicrotask(e);
  }
  function uc(_) {
    return _.queue;
  }
  function dc(_, e) {
    _.readBuffer(e >>> 0);
  }
  function ic() {
    return a(function(_, e, t, n, r, b, c, o) {
      _.readPixels(e, t, n, r, b >>> 0, c >>> 0, o);
    }, arguments);
  }
  function gc() {
    return a(function(_, e, t, n, r, b, c, o) {
      _.readPixels(e, t, n, r, b >>> 0, c >>> 0, o);
    }, arguments);
  }
  function sc() {
    return a(function(_, e, t, n, r, b, c, o) {
      _.readPixels(e, t, n, r, b >>> 0, c >>> 0, o);
    }, arguments);
  }
  function wc() {
    return a(function(_, e, t, n) {
      _.removeEventListener(i(e, t), n);
    }, arguments);
  }
  function lc() {
    return a(function(_, e) {
      _.removeListener(e);
    }, arguments);
  }
  function mc() {
    return a(function(_, e, t, n) {
      const r = e.removeProperty(i(t, n)), b = y(r, f.__wbindgen_export, f.__wbindgen_export2), c = p;
      g().setInt32((_ >>> 0) + 4, c, true), g().setInt32((_ >>> 0) + 0, b, true);
    }, arguments);
  }
  function pc(_, e, t, n, r, b) {
    _.renderbufferStorageMultisample(e >>> 0, t, n >>> 0, r, b);
  }
  function xc(_, e, t, n, r) {
    _.renderbufferStorage(e >>> 0, t >>> 0, n, r);
  }
  function yc(_, e, t, n, r) {
    _.renderbufferStorage(e >>> 0, t >>> 0, n, r);
  }
  function hc(_) {
    return _.repeat;
  }
  function vc(_, e) {
    return _.requestAdapter(e);
  }
  function Sc() {
    return a(function(_, e) {
      return _.requestAnimationFrame(e);
    }, arguments);
  }
  function Ic(_, e) {
    return _.requestDevice(e);
  }
  function Dc(_) {
    return _.requestFullscreen();
  }
  function Ac(_) {
    return _.requestFullscreen;
  }
  function Pc(_) {
    return _.requestIdleCallback;
  }
  function Mc() {
    return a(function(_, e) {
      return _.requestIdleCallback(e);
    }, arguments);
  }
  function Fc(_) {
    return Promise.resolve(_);
  }
  function Tc() {
    return a(function(_, e) {
      URL.revokeObjectURL(i(_, e));
    }, arguments);
  }
  function kc(_, e, t, n) {
    _.samplerParameterf(e, t >>> 0, n);
  }
  function Bc(_, e, t, n) {
    _.samplerParameteri(e, t >>> 0, n);
  }
  function Lc(_) {
    return _.scheduler;
  }
  function Ec(_) {
    return _.scheduler;
  }
  function Cc(_, e, t, n, r) {
    _.scissor(e, t, n, r);
  }
  function Rc(_, e, t, n, r) {
    _.scissor(e, t, n, r);
  }
  function Oc() {
    return a(function(_, e, t, n, r) {
      _.setAttribute(i(e, t), i(n, r));
    }, arguments);
  }
  function qc(_, e, t) {
    _.setBindGroup(e >>> 0, t);
  }
  function Gc() {
    return a(function(_, e, t, n, r, b, c) {
      _.setBindGroup(e >>> 0, t, P(n, r), b, c >>> 0);
    }, arguments);
  }
  function Vc(_, e, t, n) {
    _.setIndexBuffer(e, z[t], n);
  }
  function Wc(_, e, t, n, r) {
    _.setIndexBuffer(e, z[t], n, r);
  }
  function Uc(_, e) {
    _.setPipeline(e);
  }
  function zc() {
    return a(function(_, e) {
      _.setPointerCapture(e);
    }, arguments);
  }
  function jc() {
    return a(function(_, e, t, n, r) {
      _.setProperty(i(e, t), i(n, r));
    }, arguments);
  }
  function Kc() {
    return a(function(_, e) {
      return _.setTimeout(e);
    }, arguments);
  }
  function $c() {
    return a(function(_, e, t) {
      return _.setTimeout(e, t);
    }, arguments);
  }
  function Nc(_, e, t, n, r) {
    _.setVertexBuffer(e >>> 0, t, n, r);
  }
  function Qc(_, e, t, n) {
    _.setVertexBuffer(e >>> 0, t, n);
  }
  function Xc(_, e, t) {
    _.set(e, t >>> 0);
  }
  function Yc() {
    return a(function(_, e, t) {
      return Reflect.set(_, e, t);
    }, arguments);
  }
  function Hc(_, e) {
    _.a = e;
  }
  function Jc(_, e) {
    _.access = p0[e];
  }
  function Zc(_, e) {
    _.addressModeU = W[e];
  }
  function _a(_, e) {
    _.addressModeV = W[e];
  }
  function ea(_, e) {
    _.addressModeW = W[e];
  }
  function ta(_, e) {
    _.alpha = e;
  }
  function na(_, e) {
    _.alphaMode = u0[e];
  }
  function ra(_, e) {
    _.alphaToCoverageEnabled = e !== 0;
  }
  function ba(_, e) {
    _.arrayLayerCount = e >>> 0;
  }
  function ca(_, e) {
    _.arrayStride = e;
  }
  function aa(_, e) {
    _.aspect = H[e];
  }
  function fa(_, e) {
    _.aspect = H[e];
  }
  function oa(_, e, t) {
    _.attributes = S(e, t);
  }
  function ua(_, e) {
    _.b = e;
  }
  function da(_, e) {
    _.baseArrayLayer = e >>> 0;
  }
  function ia(_, e) {
    _.baseMipLevel = e >>> 0;
  }
  function ga(_, e) {
    _.beginningOfPassWriteIndex = e >>> 0;
  }
  function sa(_, e, t) {
    _.bindGroupLayouts = S(e, t);
  }
  function wa(_, e) {
    _.binding = e >>> 0;
  }
  function la(_, e) {
    _.binding = e >>> 0;
  }
  function ma(_, e) {
    _.blend = e;
  }
  function pa(_, e) {
    _.body = e;
  }
  function xa(_, e) {
    _.box = D0[e];
  }
  function ya(_, e) {
    _.buffer = e;
  }
  function ha(_, e) {
    _.buffer = e;
  }
  function va(_, e, t) {
    _.buffers = S(e, t);
  }
  function Sa(_, e) {
    _.bytesPerRow = e >>> 0;
  }
  function Ia(_, e) {
    _.clearValue = e;
  }
  function Da(_, e, t) {
    _.code = i(e, t);
  }
  function Aa(_, e) {
    _.color = e;
  }
  function Pa(_, e, t) {
    _.colorAttachments = S(e, t);
  }
  function Ma(_, e) {
    _.compare = U[e];
  }
  function Fa(_, e) {
    _.compare = U[e];
  }
  function Ta(_, e) {
    _.count = e >>> 0;
  }
  function ka(_, e) {
    _.credentials = S0[e];
  }
  function Ba(_, e) {
    _.cullMode = i0[e];
  }
  function La(_, e) {
    _.defaultQueue = e;
  }
  function Ea(_, e) {
    _.depthBias = e;
  }
  function Ca(_, e) {
    _.depthBiasClamp = e;
  }
  function Ra(_, e) {
    _.depthBiasSlopeScale = e;
  }
  function Oa(_, e) {
    _.depthClearValue = e;
  }
  function qa(_, e) {
    _.depthCompare = U[e];
  }
  function Ga(_, e) {
    _.depthFailOp = K[e];
  }
  function Va(_, e) {
    _.depthLoadOp = j[e];
  }
  function Wa(_, e) {
    _.depthOrArrayLayers = e >>> 0;
  }
  function Ua(_, e) {
    _.depthReadOnly = e !== 0;
  }
  function za(_, e) {
    _.depthSlice = e >>> 0;
  }
  function ja(_, e) {
    _.depthStencil = e;
  }
  function Ka(_, e) {
    _.depthStencilAttachment = e;
  }
  function $a(_, e) {
    _.depthStoreOp = $[e];
  }
  function Na(_, e) {
    _.depthWriteEnabled = e !== 0;
  }
  function Qa(_, e) {
    _.device = e;
  }
  function Xa(_, e) {
    _.dimension = N[e];
  }
  function Ya(_, e) {
    _.dimension = x0[e];
  }
  function Ha(_, e) {
    _.dstFactor = X[e];
  }
  function Ja(_, e) {
    _.endOfPassWriteIndex = e >>> 0;
  }
  function Za(_, e, t) {
    _.entries = S(e, t);
  }
  function _f(_, e, t) {
    _.entries = S(e, t);
  }
  function ef(_, e, t) {
    _.entryPoint = i(e, t);
  }
  function tf(_, e, t) {
    _.entryPoint = i(e, t);
  }
  function nf(_, e) {
    _.externalTexture = e;
  }
  function rf(_, e) {
    _.failOp = K[e];
  }
  function bf(_, e) {
    _.format = D[e];
  }
  function cf(_, e) {
    _.format = D[e];
  }
  function af(_, e) {
    _.format = D[e];
  }
  function ff(_, e) {
    _.format = D[e];
  }
  function of(_, e) {
    _.format = D[e];
  }
  function uf(_, e) {
    _.format = D[e];
  }
  function df(_, e) {
    _.format = h0[e];
  }
  function gf(_, e) {
    _.fragment = e;
  }
  function sf(_, e) {
    _.frontFace = g0[e];
  }
  function wf(_, e) {
    _.g = e;
  }
  function lf(_, e) {
    _.hasDynamicOffset = e !== 0;
  }
  function mf(_, e) {
    _.headers = e;
  }
  function pf(_, e) {
    _.height = e >>> 0;
  }
  function xf(_, e) {
    _.height = e >>> 0;
  }
  function yf(_, e) {
    _.height = e >>> 0;
  }
  function hf(_, e, t) {
    _.label = i(e, t);
  }
  function vf(_, e, t) {
    _.label = i(e, t);
  }
  function Sf(_, e, t) {
    _.label = i(e, t);
  }
  function If(_, e, t) {
    _.label = i(e, t);
  }
  function Df(_, e, t) {
    _.label = i(e, t);
  }
  function Af(_, e, t) {
    _.label = i(e, t);
  }
  function Pf(_, e, t) {
    _.label = i(e, t);
  }
  function Mf(_, e, t) {
    _.label = i(e, t);
  }
  function Ff(_, e, t) {
    _.label = i(e, t);
  }
  function Tf(_, e, t) {
    _.label = i(e, t);
  }
  function kf(_, e, t) {
    _.label = i(e, t);
  }
  function Bf(_, e, t) {
    _.label = i(e, t);
  }
  function Lf(_, e, t) {
    _.label = i(e, t);
  }
  function Ef(_, e, t) {
    _.label = i(e, t);
  }
  function Cf(_, e) {
    _.layout = e;
  }
  function Rf(_, e) {
    _.layout = e;
  }
  function Of(_, e) {
    _.layout = a0[e];
  }
  function qf(_, e) {
    _.loadOp = j[e];
  }
  function Gf(_, e) {
    _.lodMaxClamp = e;
  }
  function Vf(_, e) {
    _.lodMinClamp = e;
  }
  function Wf(_, e) {
    _.magFilter = Y[e];
  }
  function Uf(_, e) {
    _.mappedAtCreation = e !== 0;
  }
  function zf(_, e) {
    _.mask = e >>> 0;
  }
  function jf(_, e) {
    _.maxAnisotropy = e;
  }
  function Kf(_, e, t) {
    _.method = i(e, t);
  }
  function $f(_, e) {
    _.minBindingSize = e;
  }
  function Nf(_, e) {
    _.minFilter = Y[e];
  }
  function Qf(_, e) {
    _.mipLevelCount = e >>> 0;
  }
  function Xf(_, e) {
    _.mipLevelCount = e >>> 0;
  }
  function Yf(_, e) {
    _.mipLevel = e >>> 0;
  }
  function Hf(_, e) {
    _.mipmapFilter = s0[e];
  }
  function Jf(_, e) {
    _.mode = I0[e];
  }
  function Zf(_, e) {
    _.mode = d0[e];
  }
  function _o(_, e) {
    _.module = e;
  }
  function eo(_, e) {
    _.module = e;
  }
  function to(_, e) {
    _.multisample = e;
  }
  function no(_, e) {
    _.multisampled = e !== 0;
  }
  function ro(_, e) {
    _.offset = e;
  }
  function bo(_, e) {
    _.offset = e;
  }
  function co(_, e) {
    _.offset = e;
  }
  function ao(_, e) {
    _.onmessage = e;
  }
  function fo(_, e) {
    _.operation = f0[e];
  }
  function oo(_, e) {
    _.origin = e;
  }
  function uo(_, e) {
    _.passOp = K[e];
  }
  function io(_, e) {
    _.powerPreference = w0[e];
  }
  function go(_, e) {
    _.primitive = e;
  }
  function so(_, e) {
    _.querySet = e;
  }
  function wo(_, e) {
    _.r = e;
  }
  function lo(_, e, t) {
    _.requiredFeatures = S(e, t);
  }
  function mo(_, e) {
    _.requiredLimits = e;
  }
  function po(_, e) {
    _.resolveTarget = e;
  }
  function xo(_, e) {
    _.resource = e;
  }
  function yo(_, e) {
    _.resource = e;
  }
  function ho(_, e) {
    _.resource = e;
  }
  function vo(_, e) {
    _.resource = e;
  }
  function So(_, e) {
    _.rowsPerImage = e >>> 0;
  }
  function Io(_, e) {
    _.sampleCount = e >>> 0;
  }
  function Do(_, e) {
    _.sampleType = y0[e];
  }
  function Ao(_, e) {
    _.sampler = e;
  }
  function Po(_, e) {
    _.shaderLocation = e >>> 0;
  }
  function Mo(_, e) {
    _.signal = e;
  }
  function Fo(_, e) {
    _.size = e;
  }
  function To(_, e) {
    _.size = e;
  }
  function ko(_, e) {
    _.size = e;
  }
  function Bo(_, e) {
    _.srcFactor = X[e];
  }
  function Lo(_, e) {
    _.stencilBack = e;
  }
  function Eo(_, e) {
    _.stencilClearValue = e >>> 0;
  }
  function Co(_, e) {
    _.stencilFront = e;
  }
  function Ro(_, e) {
    _.stencilLoadOp = j[e];
  }
  function Oo(_, e) {
    _.stencilReadMask = e >>> 0;
  }
  function qo(_, e) {
    _.stencilReadOnly = e !== 0;
  }
  function Go(_, e) {
    _.stencilStoreOp = $[e];
  }
  function Vo(_, e) {
    _.stencilWriteMask = e >>> 0;
  }
  function Wo(_, e) {
    _.stepMode = v0[e];
  }
  function Uo(_, e) {
    _.storageTexture = e;
  }
  function zo(_, e) {
    _.storeOp = $[e];
  }
  function jo(_, e) {
    _.stripIndexFormat = z[e];
  }
  function Ko(_, e, t) {
    _.swizzle = i(e, t);
  }
  function $o(_, e, t) {
    _.targets = S(e, t);
  }
  function No(_, e) {
    _.texture = e;
  }
  function Qo(_, e) {
    _.texture = e;
  }
  function Xo(_, e) {
    _.timestampWrites = e;
  }
  function Yo(_, e) {
    _.toneMapping = e;
  }
  function Ho(_, e) {
    _.topology = l0[e];
  }
  function Jo(_, e) {
    _.type = m0[e];
  }
  function Zo(_, e, t) {
    _.type = i(e, t);
  }
  function _u(_, e) {
    _.type = o0[e];
  }
  function eu(_, e) {
    _.unclippedDepth = e !== 0;
  }
  function tu(_, e) {
    _.usage = e >>> 0;
  }
  function nu(_, e) {
    _.usage = e >>> 0;
  }
  function ru(_, e) {
    _.usage = e >>> 0;
  }
  function bu(_, e) {
    _.usage = e >>> 0;
  }
  function cu(_, e) {
    _.vertex = e;
  }
  function au(_, e) {
    _.viewDimension = N[e];
  }
  function fu(_, e) {
    _.viewDimension = N[e];
  }
  function ou(_, e, t) {
    _.viewFormats = S(e, t);
  }
  function uu(_, e, t) {
    _.viewFormats = S(e, t);
  }
  function du(_, e) {
    _.view = e;
  }
  function iu(_, e) {
    _.view = e;
  }
  function gu(_, e) {
    _.visibility = e >>> 0;
  }
  function su(_, e) {
    _.width = e >>> 0;
  }
  function wu(_, e) {
    _.width = e >>> 0;
  }
  function lu(_, e) {
    _.width = e >>> 0;
  }
  function mu(_, e) {
    _.writeMask = e >>> 0;
  }
  function pu(_, e) {
    _.x = e >>> 0;
  }
  function xu(_, e) {
    _.y = e >>> 0;
  }
  function yu(_, e) {
    _.z = e >>> 0;
  }
  function hu(_, e, t, n) {
    _.shaderSource(e, i(t, n));
  }
  function vu(_, e, t, n) {
    _.shaderSource(e, i(t, n));
  }
  function Su(_) {
    return _.shiftKey;
  }
  function Iu(_) {
    return _.shiftKey;
  }
  function Du(_) {
    return _.signal;
  }
  function Au(_, e) {
    const t = e.stack, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
    g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
  }
  function Pu(_) {
    _.start();
  }
  function Mu() {
    const _ = typeof globalThis > "u" ? void 0 : globalThis;
    return s(_) ? 0 : w(_);
  }
  function Fu() {
    const _ = typeof global > "u" ? void 0 : global;
    return s(_) ? 0 : w(_);
  }
  function Tu() {
    const _ = typeof self > "u" ? void 0 : self;
    return s(_) ? 0 : w(_);
  }
  function ku() {
    const _ = typeof window > "u" ? void 0 : window;
    return s(_) ? 0 : w(_);
  }
  function Bu(_) {
    return _.status;
  }
  function Lu(_, e, t, n, r) {
    _.stencilFuncSeparate(e >>> 0, t >>> 0, n, r >>> 0);
  }
  function Eu(_, e, t, n, r) {
    _.stencilFuncSeparate(e >>> 0, t >>> 0, n, r >>> 0);
  }
  function Cu(_, e, t) {
    _.stencilMaskSeparate(e >>> 0, t >>> 0);
  }
  function Ru(_, e, t) {
    _.stencilMaskSeparate(e >>> 0, t >>> 0);
  }
  function Ou(_, e) {
    _.stencilMask(e >>> 0);
  }
  function qu(_, e) {
    _.stencilMask(e >>> 0);
  }
  function Gu(_, e, t, n, r) {
    _.stencilOpSeparate(e >>> 0, t >>> 0, n >>> 0, r >>> 0);
  }
  function Vu(_, e, t, n, r) {
    _.stencilOpSeparate(e >>> 0, t >>> 0, n >>> 0, r >>> 0);
  }
  function Wu() {
    return a(function(_) {
      return JSON.stringify(_);
    }, arguments);
  }
  function Uu(_) {
    return _.style;
  }
  function zu(_, e, t) {
    _.submit(S(e, t));
  }
  function ju() {
    return a(function(_, e, t, n, r, b, c, o, u, d) {
      _.texImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
    }, arguments);
  }
  function Ku() {
    return a(function(_, e, t, n, r, b, c, o, u, d) {
      _.texImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
    }, arguments);
  }
  function $u() {
    return a(function(_, e, t, n, r, b, c, o, u, d) {
      _.texImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
    }, arguments);
  }
  function Nu() {
    return a(function(_, e, t, n, r, b, c, o, u, d, m) {
      _.texImage3D(e >>> 0, t, n, r, b, c, o, u >>> 0, d >>> 0, m);
    }, arguments);
  }
  function Qu() {
    return a(function(_, e, t, n, r, b, c, o, u, d, m) {
      _.texImage3D(e >>> 0, t, n, r, b, c, o, u >>> 0, d >>> 0, m);
    }, arguments);
  }
  function Xu(_, e, t, n) {
    _.texParameteri(e >>> 0, t >>> 0, n);
  }
  function Yu(_, e, t, n) {
    _.texParameteri(e >>> 0, t >>> 0, n);
  }
  function Hu(_, e, t, n, r, b) {
    _.texStorage2D(e >>> 0, t, n >>> 0, r, b);
  }
  function Ju(_, e, t, n, r, b, c) {
    _.texStorage3D(e >>> 0, t, n >>> 0, r, b, c);
  }
  function Zu() {
    return a(function(_, e, t, n, r, b, c, o, u, d) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
    }, arguments);
  }
  function _d() {
    return a(function(_, e, t, n, r, b, c, o, u, d) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
    }, arguments);
  }
  function ed() {
    return a(function(_, e, t, n, r, b, c, o, u, d) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
    }, arguments);
  }
  function td() {
    return a(function(_, e, t, n, r, b, c, o, u, d) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
    }, arguments);
  }
  function nd() {
    return a(function(_, e, t, n, r, b, c, o, u, d) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
    }, arguments);
  }
  function rd() {
    return a(function(_, e, t, n, r, b, c, o, u, d) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
    }, arguments);
  }
  function bd() {
    return a(function(_, e, t, n, r, b, c, o, u, d) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
    }, arguments);
  }
  function cd() {
    return a(function(_, e, t, n, r, b, c, o, u, d) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
    }, arguments);
  }
  function ad() {
    return a(function(_, e, t, n, r, b, c, o, u, d) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
    }, arguments);
  }
  function fd() {
    return a(function(_, e, t, n, r, b, c, o, u, d, m, h) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m >>> 0, h);
    }, arguments);
  }
  function od() {
    return a(function(_, e, t, n, r, b, c, o, u, d, m, h) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m >>> 0, h);
    }, arguments);
  }
  function ud() {
    return a(function(_, e, t, n, r, b, c, o, u, d, m, h) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m >>> 0, h);
    }, arguments);
  }
  function dd() {
    return a(function(_, e, t, n, r, b, c, o, u, d, m, h) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m >>> 0, h);
    }, arguments);
  }
  function id() {
    return a(function(_, e, t, n, r, b, c, o, u, d, m, h) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m >>> 0, h);
    }, arguments);
  }
  function gd() {
    return a(function(_, e, t, n, r, b, c, o, u, d, m, h) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m >>> 0, h);
    }, arguments);
  }
  function sd() {
    return a(function(_, e, t, n, r, b, c, o, u, d, m, h) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m >>> 0, h);
    }, arguments);
  }
  function wd() {
    return a(function(_, e, t, n, r, b, c, o, u, d, m, h) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m >>> 0, h);
    }, arguments);
  }
  function ld() {
    return a(function(_) {
      return _.text();
    }, arguments);
  }
  function md(_, e, t) {
    return _.then(e, t);
  }
  function pd(_, e) {
    return _.then(e);
  }
  function xd(_) {
    _.unconfigure();
  }
  function yd(_, e, t) {
    _.uniform1f(e, t);
  }
  function hd(_, e, t) {
    _.uniform1f(e, t);
  }
  function vd(_, e, t) {
    _.uniform1i(e, t);
  }
  function Sd(_, e, t) {
    _.uniform1i(e, t);
  }
  function Id(_, e, t) {
    _.uniform1ui(e, t >>> 0);
  }
  function Dd(_, e, t, n) {
    _.uniform2fv(e, x(t, n));
  }
  function Ad(_, e, t, n) {
    _.uniform2fv(e, x(t, n));
  }
  function Pd(_, e, t, n) {
    _.uniform2iv(e, I(t, n));
  }
  function Md(_, e, t, n) {
    _.uniform2iv(e, I(t, n));
  }
  function Fd(_, e, t, n) {
    _.uniform2uiv(e, P(t, n));
  }
  function Td(_, e, t, n) {
    _.uniform3fv(e, x(t, n));
  }
  function kd(_, e, t, n) {
    _.uniform3fv(e, x(t, n));
  }
  function Bd(_, e, t, n) {
    _.uniform3iv(e, I(t, n));
  }
  function Ld(_, e, t, n) {
    _.uniform3iv(e, I(t, n));
  }
  function Ed(_, e, t, n) {
    _.uniform3uiv(e, P(t, n));
  }
  function Cd(_, e, t, n, r, b) {
    _.uniform4f(e, t, n, r, b);
  }
  function Rd(_, e, t, n, r, b) {
    _.uniform4f(e, t, n, r, b);
  }
  function Od(_, e, t, n) {
    _.uniform4fv(e, x(t, n));
  }
  function qd(_, e, t, n) {
    _.uniform4fv(e, x(t, n));
  }
  function Gd(_, e, t, n) {
    _.uniform4iv(e, I(t, n));
  }
  function Vd(_, e, t, n) {
    _.uniform4iv(e, I(t, n));
  }
  function Wd(_, e, t, n) {
    _.uniform4uiv(e, P(t, n));
  }
  function Ud(_, e, t, n) {
    _.uniformBlockBinding(e, t >>> 0, n >>> 0);
  }
  function zd(_, e, t, n, r) {
    _.uniformMatrix2fv(e, t !== 0, x(n, r));
  }
  function jd(_, e, t, n, r) {
    _.uniformMatrix2fv(e, t !== 0, x(n, r));
  }
  function Kd(_, e, t, n, r) {
    _.uniformMatrix2x3fv(e, t !== 0, x(n, r));
  }
  function $d(_, e, t, n, r) {
    _.uniformMatrix2x4fv(e, t !== 0, x(n, r));
  }
  function Nd(_, e, t, n, r) {
    _.uniformMatrix3fv(e, t !== 0, x(n, r));
  }
  function Qd(_, e, t, n, r) {
    _.uniformMatrix3fv(e, t !== 0, x(n, r));
  }
  function Xd(_, e, t, n, r) {
    _.uniformMatrix3x2fv(e, t !== 0, x(n, r));
  }
  function Yd(_, e, t, n, r) {
    _.uniformMatrix3x4fv(e, t !== 0, x(n, r));
  }
  function Hd(_, e, t, n, r) {
    _.uniformMatrix4fv(e, t !== 0, x(n, r));
  }
  function Jd(_, e, t, n, r) {
    _.uniformMatrix4fv(e, t !== 0, x(n, r));
  }
  function Zd(_, e, t, n, r) {
    _.uniformMatrix4x2fv(e, t !== 0, x(n, r));
  }
  function _i(_, e, t, n, r) {
    _.uniformMatrix4x3fv(e, t !== 0, x(n, r));
  }
  function ei(_) {
    _.unmap();
  }
  function ti(_, e) {
    _.unobserve(e);
  }
  function ni(_, e) {
    const t = e.url, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
    g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
  }
  function ri(_, e) {
    _.useProgram(e);
  }
  function bi(_, e) {
    _.useProgram(e);
  }
  function ci(_) {
    const e = _.userAgentData;
    return s(e) ? 0 : w(e);
  }
  function ai() {
    return a(function(_, e) {
      const t = e.userAgent, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
      g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
    }, arguments);
  }
  function fi(_) {
    return _.value;
  }
  function oi(_, e, t) {
    _.vertexAttribDivisorANGLE(e >>> 0, t >>> 0);
  }
  function ui(_, e, t) {
    _.vertexAttribDivisor(e >>> 0, t >>> 0);
  }
  function di(_, e, t, n, r, b) {
    _.vertexAttribIPointer(e >>> 0, t, n >>> 0, r, b);
  }
  function ii(_, e, t, n, r, b, c) {
    _.vertexAttribPointer(e >>> 0, t, n >>> 0, r !== 0, b, c);
  }
  function gi(_, e, t, n, r, b, c) {
    _.vertexAttribPointer(e >>> 0, t, n >>> 0, r !== 0, b, c);
  }
  function si(_, e, t, n, r) {
    _.viewport(e, t, n, r);
  }
  function wi(_, e, t, n, r) {
    _.viewport(e, t, n, r);
  }
  function li(_) {
    const e = _.visibilityState;
    return (A0.indexOf(e) + 1 || 3) - 1;
  }
  function mi(_) {
    console.warn(_);
  }
  function pi(_) {
    const e = _.webkitFullscreenElement;
    return s(e) ? 0 : w(e);
  }
  function xi(_) {
    _.webkitRequestFullscreen();
  }
  function yi(_) {
    return _.width;
  }
  function hi() {
    return a(function(_, e, t, n, r, b, c) {
      _.writeBuffer(e, t, T(n, r), b, c);
    }, arguments);
  }
  function vi() {
    return a(function(_, e, t, n, r, b) {
      _.writeTexture(e, T(t, n), r, b);
    }, arguments);
  }
  function Si(_, e) {
    return v(_, e, Qi);
  }
  function Ii(_, e) {
    return v(_, e, n0);
  }
  function Di(_, e) {
    return v(_, e, t0);
  }
  function Ai(_, e) {
    return v(_, e, Xi);
  }
  function Pi(_, e) {
    return v(_, e, Yi);
  }
  function Mi(_, e) {
    return v(_, e, Hi);
  }
  function Fi(_, e) {
    return v(_, e, r0);
  }
  function Ti(_, e) {
    return v(_, e, Ji);
  }
  function ki(_, e) {
    return v(_, e, Zi);
  }
  function Bi(_, e) {
    return v(_, e, _0);
  }
  function Li(_, e) {
    return v(_, e, e0);
  }
  function Ei(_, e) {
    return v(_, e, b0);
  }
  function Ci(_, e) {
    return v(_, e, c0);
  }
  function Ri(_, e) {
    return v(_, e, Ni);
  }
  function Oi(_) {
    return _;
  }
  function qi(_, e) {
    return x(_, e);
  }
  function Gi(_, e) {
    return P0(_, e);
  }
  function Vi(_, e) {
    return I(_, e);
  }
  function Wi(_, e) {
    return M0(_, e);
  }
  function Ui(_, e) {
    return F0(_, e);
  }
  function zi(_, e) {
    return P(_, e);
  }
  function ji(_, e) {
    return T(_, e);
  }
  function Ki(_, e) {
    return i(_, e);
  }
  function $i() {
    const _ = f.__wbindgen_externrefs;
    _.set(0, void 0), _.set(1024, void 0), _.set(1025, null), _.set(1026, true), _.set(1027, false);
  }
  function Ni(_, e) {
    f.__wasm_bindgen_func_elem_3495(_, e);
  }
  function Qi(_, e, t) {
    f.__wasm_bindgen_func_elem_3496(_, e, t);
  }
  function Xi(_, e, t) {
    f.__wasm_bindgen_func_elem_3496_4(_, e, t);
  }
  function Yi(_, e, t) {
    f.__wasm_bindgen_func_elem_3496_5(_, e, t);
  }
  function Hi(_, e, t) {
    f.__wasm_bindgen_func_elem_3496_6(_, e, t);
  }
  function Ji(_, e, t) {
    f.__wasm_bindgen_func_elem_3496_8(_, e, t);
  }
  function Zi(_, e, t) {
    f.__wasm_bindgen_func_elem_3496_9(_, e, t);
  }
  function _0(_, e, t) {
    f.__wasm_bindgen_func_elem_3496_10(_, e, t);
  }
  function e0(_, e, t) {
    f.__wasm_bindgen_func_elem_3496_11(_, e, t);
  }
  function t0(_, e, t, n) {
    f.__wasm_bindgen_func_elem_3497(_, e, t, n);
  }
  function n0(_, e, t) {
    try {
      const b = f.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      f.__wasm_bindgen_func_elem_11582(b, _, e, t);
      var n = g().getInt32(b + 0, true), r = g().getInt32(b + 4, true);
      if (r) throw G(n);
    } finally {
      f.__wbindgen_add_to_stack_pointer(16);
    }
  }
  function r0(_, e, t) {
    try {
      const b = f.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      f.__wasm_bindgen_func_elem_3738(b, _, e, t);
      var n = g().getInt32(b + 0, true), r = g().getInt32(b + 4, true);
      if (r) throw G(n);
    } finally {
      f.__wbindgen_add_to_stack_pointer(16);
    }
  }
  function b0(_, e, t) {
    try {
      const b = f.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      f.__wasm_bindgen_func_elem_3738_12(b, _, e, t);
      var n = g().getInt32(b + 0, true), r = g().getInt32(b + 4, true);
      if (r) throw G(n);
    } finally {
      f.__wbindgen_add_to_stack_pointer(16);
    }
  }
  function c0(_, e, t) {
    try {
      const b = f.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      f.__wasm_bindgen_func_elem_3738_13(b, _, e, t);
      var n = g().getInt32(b + 0, true), r = g().getInt32(b + 4, true);
      if (r) throw G(n);
    } finally {
      f.__wbindgen_add_to_stack_pointer(16);
    }
  }
  const W = [
    "clamp-to-edge",
    "repeat",
    "mirror-repeat"
  ], a0 = [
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
  ], f0 = [
    "add",
    "subtract",
    "reverse-subtract",
    "min",
    "max"
  ], o0 = [
    "uniform",
    "storage",
    "read-only-storage"
  ], u0 = [
    "opaque",
    "premultiplied"
  ], d0 = [
    "standard",
    "extended"
  ], U = [
    "never",
    "less",
    "equal",
    "less-equal",
    "greater",
    "not-equal",
    "greater-equal",
    "always"
  ], i0 = [
    "none",
    "front",
    "back"
  ], Y = [
    "nearest",
    "linear"
  ], g0 = [
    "ccw",
    "cw"
  ], z = [
    "uint16",
    "uint32"
  ], j = [
    "load",
    "clear"
  ], s0 = [
    "nearest",
    "linear"
  ], w0 = [
    "low-power",
    "high-performance"
  ], l0 = [
    "point-list",
    "line-list",
    "line-strip",
    "triangle-list",
    "triangle-strip"
  ], m0 = [
    "filtering",
    "non-filtering",
    "comparison"
  ], K = [
    "keep",
    "zero",
    "replace",
    "invert",
    "increment-clamp",
    "decrement-clamp",
    "increment-wrap",
    "decrement-wrap"
  ], p0 = [
    "write-only",
    "read-only",
    "read-write"
  ], $ = [
    "store",
    "discard"
  ], H = [
    "all",
    "stencil-only",
    "depth-only"
  ], x0 = [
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
  ], y0 = [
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
  ], h0 = [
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
  ], v0 = [
    "vertex",
    "instance"
  ], S0 = [
    "omit",
    "same-origin",
    "include"
  ], I0 = [
    "same-origin",
    "no-cors",
    "cors",
    "navigate"
  ], D0 = [
    "border-box",
    "content-box",
    "device-pixel-content-box"
  ], A0 = [
    "hidden",
    "visible"
  ];
  function w(_) {
    const e = f.__wbindgen_export4();
    return f.__wbindgen_externrefs.set(e, _), e;
  }
  const Q = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((_) => f.__wbindgen_export6(_.a, _.b));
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
  function x(_, e) {
    return _ = _ >>> 0, T0().subarray(_ / 4, _ / 4 + e);
  }
  function P0(_, e) {
    return _ = _ >>> 0, k0().subarray(_ / 2, _ / 2 + e);
  }
  function I(_, e) {
    return _ = _ >>> 0, B0().subarray(_ / 4, _ / 4 + e);
  }
  function M0(_, e) {
    return _ = _ >>> 0, L0().subarray(_ / 1, _ / 1 + e);
  }
  function S(_, e) {
    _ = _ >>> 0;
    const t = g(), n = [];
    for (let r = _; r < _ + 4 * e; r += 4) n.push(f.__wbindgen_externrefs.get(t.getUint32(r, true)));
    return n;
  }
  function F0(_, e) {
    return _ = _ >>> 0, E0().subarray(_ / 2, _ / 2 + e);
  }
  function P(_, e) {
    return _ = _ >>> 0, C0().subarray(_ / 4, _ / 4 + e);
  }
  function T(_, e) {
    return _ = _ >>> 0, M().subarray(_ / 1, _ / 1 + e);
  }
  let A = null;
  function g() {
    return (A === null || A.buffer.detached === true || A.buffer.detached === void 0 && A.buffer !== f.memory.buffer) && (A = new DataView(f.memory.buffer)), A;
  }
  let k = null;
  function T0() {
    return (k === null || k.byteLength === 0) && (k = new Float32Array(f.memory.buffer)), k;
  }
  let B = null;
  function k0() {
    return (B === null || B.byteLength === 0) && (B = new Int16Array(f.memory.buffer)), B;
  }
  let L = null;
  function B0() {
    return (L === null || L.byteLength === 0) && (L = new Int32Array(f.memory.buffer)), L;
  }
  let E = null;
  function L0() {
    return (E === null || E.byteLength === 0) && (E = new Int8Array(f.memory.buffer)), E;
  }
  function i(_, e) {
    return _ = _ >>> 0, O0(M().subarray(_, _ + e));
  }
  let C = null;
  function E0() {
    return (C === null || C.byteLength === 0) && (C = new Uint16Array(f.memory.buffer)), C;
  }
  let R = null;
  function C0() {
    return (R === null || R.byteLength === 0) && (R = new Uint32Array(f.memory.buffer)), R;
  }
  let O = null;
  function M() {
    return (O === null || O.byteLength === 0) && (O = new Uint8Array(f.memory.buffer)), O;
  }
  function a(_, e) {
    try {
      return _.apply(this, e);
    } catch (t) {
      const n = w(t);
      f.__wbindgen_export5(n);
    }
  }
  function s(_) {
    return _ == null;
  }
  function v(_, e, t) {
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
      --n.cnt === 0 && (f.__wbindgen_export6(n.a, n.b), n.a = 0, Q.unregister(n));
    }, Q.register(r, n, n), r;
  }
  function y(_, e, t) {
    if (t === void 0) {
      const o = F.encode(_), u = e(o.length, 1) >>> 0;
      return M().subarray(u, u + o.length).set(o), p = o.length, u;
    }
    let n = _.length, r = e(n, 1) >>> 0;
    const b = M();
    let c = 0;
    for (; c < n; c++) {
      const o = _.charCodeAt(c);
      if (o > 127) break;
      b[r + c] = o;
    }
    if (c !== n) {
      c !== 0 && (_ = _.slice(c)), r = t(r, n, n = c + _.length * 3, 1) >>> 0;
      const o = M().subarray(r + c, r + n), u = F.encodeInto(_, o);
      c += u.written, r = t(r, n, c, 1) >>> 0;
    }
    return p = c, r;
  }
  function G(_) {
    const e = f.__wbindgen_externrefs.get(_);
    return f.__wbindgen_export7(_), e;
  }
  let q = new TextDecoder("utf-8", {
    ignoreBOM: true
  });
  q.decode();
  const R0 = 2146435072;
  let V = 0;
  function O0(_) {
    return V += _.length, V >= R0 && (q = new TextDecoder("utf-8", {
      ignoreBOM: true
    }), q.decode(), V = _.length), q.decode(_);
  }
  const F = new TextEncoder();
  "encodeInto" in F || (F.encodeInto = function(_, e) {
    const t = F.encode(_);
    return e.set(t), {
      read: _.length,
      written: t.length
    };
  });
  let p = 0, f;
  function q0(_) {
    f = _;
  }
  URL = globalThis.URL;
  const l = await __({
    "./demo_bg.js": {
      __wbg_then_656f253a5dd7d8ea: md,
      __wbg_next_af5ac6a08bb0a717: Mb,
      __wbg_done_57e08d0be6e30c02: on,
      __wbg_value_e0f328965e184931: fi,
      __wbg_new_bb74001155cb8ca8: pb,
      __wbg_stack_575c4e0918581b9c: Au,
      __wbg_error_757e9472f8410341: An,
      __wbg_fetch_fda7bc27c982b1f3: kn,
      __wbg_userAgentData_0148e444c4b01dac: ci,
      __wbg_brands_2780bfb7d7c2c92d: ce,
      __wbg_length_b03a0fabb109b1e9: Xr,
      __wbg_get_unchecked_e6325ad374eff861: Tr,
      __wbg_brand_f6daadda82638256: be,
      __wbg_get_d7176cfb76d71114: Fr,
      __wbg_cancel_65f38182e2eeac5c: pe,
      __wbg_requestFullscreen_93781fd09368f2da: Ac,
      __wbg_requestFullscreen_3f16e43f398ce624: Dc,
      __wbg_webkitFullscreenElement_764e8753a8a542d7: pi,
      __wbg_webkitRequestFullscreen_c4ec4df7be373ffd: xi,
      __wbg_getCoalescedEvents_3744f7436b47befb: Yn,
      __wbg_scheduler_dfe8fec13ee211e7: Lc,
      __wbg_requestIdleCallback_9a533647a3cd774f: Pc,
      __wbg_offsetX_33cc94e6aa2a69cf: Cb,
      __wbg_offsetY_0d764c86f554a605: Rb,
      __wbg_prototype_8e722a92fa7fa7ae: ec,
      __wbg_push_c9f4893fc209f768: nc,
      __wbg_catch_fd4c7ea14fde9d83: xe,
      __wbg_scheduler_ff2cc7a0c49a1152: Ec,
      __wbg_animate_8f41e2f47c7d04ab: I_,
      __wbg_play_3997a1be51d27925: zb,
      __wbg_Window_0a3317a0ead8de46: t_,
      __wbg_postTask_e2439afddcdfbb55: Jb,
      __wbg_getOwnPropertyDescriptor_91249f9236d5b666: ar,
      __wbg_performance_7e4e4494fdc9d07a: Gb,
      __wbg_now_e7c6795a7f81e10f: Fb,
      __wbg_set_dst_factor_342de52a23947801: Ha,
      __wbg_set_operation_db4a536bc52f6dae: fo,
      __wbg_set_src_factor_8d9aaf6b8f9272ee: Bo,
      __wbg_set_texture_cb63e74fbc1881b2: Qo,
      __wbg_set_mip_level_db088ef5b22ed2c3: Yf,
      __wbg_set_x_e1dd17c522389a59: pu,
      __wbg_set_y_3d6c599a88a9d48b: xu,
      __wbg_set_z_44dae2609d70b666: yu,
      __wbg_set_origin_gpu_origin_3d_dict_097019584e936064: oo,
      __wbg_set_aspect_537204792f1b8363: aa,
      __wbg_Window_2eea0e8c11667edf: n_,
      __wbg_gpu_d3192d6ec3a8dfb0: kr,
      __wbg_WorkerGlobalScope_3c7dac1200510f9e: r_,
      __wbg_set_a_c10584fce6626ad0: Hc,
      __wbg_set_b_a82811c292445be8: ua,
      __wbg_set_g_3cd552413d0102bd: wf,
      __wbg_set_r_60e468c45c11fe98: wo,
      __wbg_queue_2fe18f51dae24ad8: uc,
      __wbg_set_power_preference_5c924792c0b7d1a5: io,
      __wbg_requestAdapter_585159593620fb46: vc,
      __wbg_new_typed_6b60b99917da27d6: Sb,
      __wbg_set_required_limits_e2c075dba989e66d: mo,
      __wbg_set_required_features_c44faf98b88d8c08: lo,
      __wbg_set_label_57f38231237c863c: Pf,
      __wbg_set_label_496e885ab069e462: If,
      __wbg_set_default_queue_36841423ab02cc9c: La,
      __wbg_requestDevice_e45d8656c8ce010d: Ic,
      __wbg_set_color_attachments_04ae6872abb7067a: Pa,
      __wbg_set_label_31c19a3edc4c1ffc: Sf,
      __wbg_set_view_gpu_texture_view_2d1c9764e64335da: du,
      __wbg_set_depth_clear_value_5ddc7445f95b1e8c: Oa,
      __wbg_set_depth_load_op_cd9399b2a1aeb27f: Va,
      __wbg_set_depth_store_op_4b18cf06aca55f0d: $a,
      __wbg_set_depth_read_only_8e101643b4dc6800: Ua,
      __wbg_set_stencil_clear_value_46dba0a9445d0b04: Eo,
      __wbg_set_stencil_load_op_79497f0241045cfd: Ro,
      __wbg_set_stencil_store_op_6c546a97e2c32943: Go,
      __wbg_set_stencil_read_only_fa00b471cdfbdf2c: qo,
      __wbg_set_depth_stencil_attachment_b5435d602eae5c49: Ka,
      __wbg_set_query_set_492cb67282ac7efd: so,
      __wbg_set_beginning_of_pass_write_index_5760dd556c807a29: ga,
      __wbg_set_end_of_pass_write_index_38547bb3bf00561d: Ja,
      __wbg_set_timestamp_writes_8e405402c9aa6a30: Xo,
      __wbg_beginRenderPass_42a259ff4e5eca67: k_,
      __wbg_set_width_dd4c83e1ef206e79: wu,
      __wbg_set_height_3ca3c1399affb821: pf,
      __wbg_set_depth_or_array_layers_11191d450172560c: Wa,
      __wbg_label_41404e58f675de82: Nr,
      __wbg_set_label_7f5e4047ed2f8586: kf,
      __wbg_finish_19a97d34cce03dd8: Bn,
      __wbg_finish_8642c0ffd4348612: En,
      __wbg_drawIndexed_98ceae7826d3cf38: xn,
      __wbg_setPipeline_6d973f4b18cd7b1d: Uc,
      __wbg_setBindGroup_a49c15c4441b469a: Gc,
      __wbg_setBindGroup_1c631d224e86f4ff: qc,
      __wbg_setIndexBuffer_ca6593b4735d4af1: Wc,
      __wbg_setIndexBuffer_c1fc7334b72a9a91: Vc,
      __wbg_setVertexBuffer_cde9ec4cabcf11bd: Qc,
      __wbg_setVertexBuffer_6986cd9a499052ce: Nc,
      __wbg_end_c253c98163862dc7: Dn,
      __wbg_getPreferredCanvasFormat_1de1aae5b9a5e3df: ur,
      __wbg_getCurrentTexture_9f208d94dd233dd0: tr,
      __wbg_set_device_e1989a9753656b32: Qa,
      __wbg_set_format_866d67f28c039002: of,
      __wbg_set_usage_b2285d12a5563fad: nu,
      __wbg_set_alpha_mode_4646987756aa5ff8: na,
      __wbg_set_mode_425a90c9485509d3: Zf,
      __wbg_set_tone_mapping_49e57d30c4e2b9d8: Yo,
      __wbg_set_view_formats_77b2cc2d6f82e949: uu,
      __wbg_configure_508f3035b606bb74: Ue,
      __wbg_set_size_f64_022e714b45b83beb: Fo,
      __wbg_set_usage_c8b7e3dd0386c7f2: ru,
      __wbg_set_mapped_at_creation_0616361b10981ac1: Uf,
      __wbg_set_label_bf51a1d84477ec41: Ef,
      __wbg_createBuffer_abdff9466d60b4ee: Je,
      __wbg_set_address_mode_u_9d4a6b7fb12d52c7: Zc,
      __wbg_set_address_mode_v_c4df7f3bcc066f7e: _a,
      __wbg_set_address_mode_w_99ce5a7913ce52d9: ea,
      __wbg_set_compare_b3ab6e1379b9c302: Fa,
      __wbg_set_lod_max_clamp_a9fc529c572a529b: Gf,
      __wbg_set_lod_min_clamp_73afd2563305d99e: Vf,
      __wbg_set_mag_filter_6ff069574e3892b0: Wf,
      __wbg_set_min_filter_d96dbb8a914e7388: Nf,
      __wbg_set_mipmap_filter_f96145b9e64d5e29: Hf,
      __wbg_set_max_anisotropy_6a86b14f3eb2a719: jf,
      __wbg_set_label_aa73a21a4115eae3: Lf,
      __wbg_createSampler_c47d9e091432ab0a: gt,
      __wbg_set_format_1bcb69a0005dc591: cf,
      __wbg_set_size_gpu_extent_3d_dict_d5012481f53e341b: ko,
      __wbg_set_usage_7b0866ec354636cd: tu,
      __wbg_set_label_8b7500efde338eae: Bf,
      __wbg_set_dimension_b2b546bc12deb9d8: Ya,
      __wbg_set_mip_level_count_fe07e6f279d6da19: Qf,
      __wbg_set_sample_count_f7cddcd3728eda9d: Io,
      __wbg_set_view_formats_55eb8a43bfe505a8: ou,
      __wbg_createTexture_5f030a0cccdc8591: pt,
      __wbg_set_entries_83553e0d824e7225: Za,
      __wbg_set_layout_d8388bf40a3a730e: Rf,
      __wbg_set_label_510a72e0966ccd97: Df,
      __wbg_createBindGroup_e6598a031aa86476: Ye,
      __wbg_set_code_b90c14daa54c8978: Da,
      __wbg_set_label_62dea017efeb3cd5: Tf,
      __wbg_createShaderModule_e97d2748d02dfa91: st,
      __wbg_set_label_3128cf7873e92d5b: vf,
      __wbg_createCommandEncoder_2bf53c21b5947b1d: _t,
      __wbg_set_bind_group_layouts_5329f6a47819b2e9: sa,
      __wbg_set_label_1e222b35c5da959d: hf,
      __wbg_createPipelineLayout_cfa06d2b432b7035: bt,
      __wbg_set_module_8f8c2144065dccb9: eo,
      __wbg_set_entry_point_5ae0e66efbe4160a: tf,
      __wbg_set_buffers_c84a904e0bd1b2cd: va,
      __wbg_set_layout_a74188e1dbdc0fe9: Cf,
      __wbg_set_layout_gpu_auto_layout_mode_7875511e8e2273e6: Of,
      __wbg_set_vertex_a6a70b2046ef0ae3: cu,
      __wbg_set_label_5ccf8db37baa30a5: Ff,
      __wbg_set_format_0e9595f136034b67: bf,
      __wbg_set_depth_compare_7e3a3aeacdfc7d7a: qa,
      __wbg_set_depth_write_enabled_7f0e4a32c951cb7c: Na,
      __wbg_set_depth_bias_8cc1a4153fa45e08: Ea,
      __wbg_set_depth_bias_clamp_adff2fd4226c3fb0: Ca,
      __wbg_set_depth_bias_slope_scale_eb5780a9cdfa55c3: Ra,
      __wbg_set_compare_0212c3277af6a7ce: Ma,
      __wbg_set_depth_fail_op_0f75cea1fbd4de95: Ga,
      __wbg_set_fail_op_6c342d0f685f7b1e: rf,
      __wbg_set_pass_op_b17feb07de60d284: uo,
      __wbg_set_stencil_back_8326bd82f1da7921: Lo,
      __wbg_set_stencil_front_575bafa45e8771d7: Co,
      __wbg_set_stencil_read_mask_87d971c444123137: Oo,
      __wbg_set_stencil_write_mask_47e59137a091b37c: Vo,
      __wbg_set_depth_stencil_729bfbca84f81e1d: ja,
      __wbg_set_module_8941a7db834daaf3: _o,
      __wbg_set_targets_cf244a380cf7fdbb: $o,
      __wbg_set_entry_point_2b818b2b46a795a3: ef,
      __wbg_set_fragment_fd5c7bab9a6111cf: gf,
      __wbg_set_count_99df4fb7fab8a7e1: Ta,
      __wbg_set_mask_d62af41b26ab9327: zf,
      __wbg_set_alpha_to_coverage_enabled_4bcb9e56effd3121: ra,
      __wbg_set_multisample_139ca36fe0605f42: to,
      __wbg_set_cull_mode_e5c61bf18a070412: Ba,
      __wbg_set_front_face_138688a8c1b3cfde: sf,
      __wbg_set_strip_index_format_50f7945f2327bb2d: jo,
      __wbg_set_topology_d0d6b2cf48db34a3: Ho,
      __wbg_set_unclipped_depth_6767e627784c6031: eu,
      __wbg_set_primitive_a63d47cd359ade98: go,
      __wbg_createRenderPipeline_578e922ae509d0c4: ot,
      __wbg_set_entries_a81c802d23f96bf0: _f,
      __wbg_set_label_5b17d3ac9a5e25bc: Mf,
      __wbg_createBindGroupLayout_db62c0c8d59c1362: Xe,
      __wbg_writeBuffer_9e17fa50d69736ec: hi,
      __wbg_set_bytes_per_row_c107816902d500cd: Sa,
      __wbg_set_rows_per_image_b6217b6cb2ec075d: So,
      __wbg_set_offset_f64_d8651db8fd8ed00b: co,
      __wbg_writeTexture_79caa0350c508976: vi,
      __wbg_onSubmittedWorkDone_c3071df8f9e882bb: Ob,
      __wbg_submit_8d87f9cb410e6352: zu,
      __wbg_getMappedRange_7793601815075041: cr,
      __wbg_unmap_48f231ef442cb798: ei,
      __wbg_mapAsync_ce2b6eca2cec92cb: eb,
      __wbg_set_dimension_315cda9b2b3e0cb5: Xa,
      __wbg_set_format_595df81b8b690c02: ff,
      __wbg_set_aspect_cc2c0aaff9e71e54: fa,
      __wbg_set_base_array_layer_e4ff992dae3d0af4: da,
      __wbg_set_array_layer_count_d5f69c3e84dbebab: ba,
      __wbg_set_base_mip_level_38d21b3f72b1110b: ia,
      __wbg_set_mip_level_count_fef47599c44e4c82: Xf,
      __wbg_set_label_526028252d40d174: Af,
      __wbg_set_usage_ca7d785db4180589: bu,
      __wbg_set_swizzle_8e43a403799f06f9: Ko,
      __wbg_createView_09e0e676463cecea: vt,
      __wbg_set_format_ebf9d567b8d4afc2: df,
      __wbg_set_offset_f64_bc71ee6fddd1fb17: bo,
      __wbg_set_shader_location_4fa3247172ad948b: Po,
      __wbg_set_alpha_9c6632a72ce86d83: ta,
      __wbg_set_color_6a9a7410beffe72a: Aa,
      __wbg_set_type_31e20f0b61e50f2e: Jo,
      __wbg_set_visibility_d8ea3574e0e137eb: gu,
      __wbg_set_storage_texture_9c4a1180856c82b6: Uo,
      __wbg_set_external_texture_13401fa1bd40c47a: nf,
      __wbg_set_binding_3d9d4b7a26fe2e2e: la,
      __wbg_set_buffer_f3cfae17d1ada91e: ha,
      __wbg_set_sampler_23763dc73f0bab3d: Ao,
      __wbg_set_texture_996d791f1f9a8b68: No,
      __wbg_set_sample_type_211f00b57d41bf06: Do,
      __wbg_set_multisampled_d6ed016fc0043a05: no,
      __wbg_set_view_dimension_5ea01bec4c723843: au,
      __wbg_set_view_dimension_9f23d7f33f12b18f: fu,
      __wbg_set_format_529223e60c23e379: af,
      __wbg_set_access_765ccaa76b436f54: Jc,
      __wbg_set_format_a5701fc343b21d86: uf,
      __wbg_set_blend_c5091558527de73c: ma,
      __wbg_set_write_mask_9b151e942e8fef96: mu,
      __wbg_set_load_op_1ecb0b9b70a47c27: qf,
      __wbg_set_store_op_1fe727a8c941ca31: zo,
      __wbg_set_view_gpu_texture_view_5b749199acf98274: iu,
      __wbg_set_clear_value_gpu_color_dict_6d8d4f520f17daaf: Ia,
      __wbg_set_depth_slice_2b16593e80eed989: za,
      __wbg_set_resolve_target_gpu_texture_view_8a94cc2f0fa03806: po,
      __wbg_set_array_stride_f64_8d8f69d2fab3e457: ca,
      __wbg_set_attributes_2a97cc1ef0b33ffc: oa,
      __wbg_set_step_mode_4282ed7515adb6ee: Wo,
      __wbg_set_has_dynamic_offset_164fb4a2b4721362: lf,
      __wbg_set_min_binding_size_f64_d8b4e8185b1ce74d: $f,
      __wbg_set_type_8dbdcbfa0280e69f: _u,
      __wbg_set_buffer_49291c4c965118d4: ya,
      __wbg_set_offset_f64_0a6e44a63de4bac0: ro,
      __wbg_set_size_f64_9f13972c2ee3222a: To,
      __wbg_set_binding_2a0bed71de1fe704: wa,
      __wbg_set_resource_gpu_buffer_binding_f2479c87d3e760af: yo,
      __wbg_set_resource_e4f3d29c3864a285: xo,
      __wbg_set_resource_gpu_texture_view_8bb84664b75cd0f5: vo,
      __wbg_set_resource_gpu_external_texture_e8df66e0fcb42bd6: ho,
      __wbg_unconfigure_9b44be57c8467275: xd,
      __wbg_includes_40dae55ee37516e5: Cr,
      __wbg_clearBufferfv_474b28c18db287a8: ye,
      __wbg_clearBufferiv_a89cfdf7da6f2819: he,
      __wbg_compressedTexSubImage2D_b6a8807f715c2782: qe,
      __wbg_compressedTexSubImage2D_8706ea3fb9e0180c: Oe,
      __wbg_compressedTexSubImage3D_74b7bfbc9a7fc90f: Ve,
      __wbg_compressedTexSubImage3D_e1d361485803b713: We,
      __wbg_clearBufferuiv_e723936f302725de: ve,
      __wbg_clientWaitSync_fee803cb72073198: Te,
      __wbg_copyBufferSubData_b10635982222cbc4: Ke,
      __wbg_getIndexedParameter_5d1c39ef8e171053: br,
      __wbg_getQueryParameter_0beb5dc153d8ca4f: lr,
      __wbg_getSyncParameter_8b7b36e9efd95806: Sr,
      __wbg_getUniformBlockIndex_0742ae35f926850a: Ir,
      __wbg_copyTexSubImage3D_e35f615c7c8244ba: Qe,
      __wbg_createQuery_8f0481bdf42276b8: ft,
      __wbg_createSampler_5bc030b64ed02c52: it,
      __wbg_createVertexArray_1293d2ffa8346be2: ht,
      __wbg_deleteQuery_dfd665f6d8652e22: Et,
      __wbg_deleteSampler_2b73428131e403e1: Ot,
      __wbg_deleteSync_eede535e5826f144: Vt,
      __wbg_deleteVertexArray_2589b74b67ba20c8: jt,
      __wbg_drawArraysInstanced_762b36f2147c7a85: dn,
      __wbg_drawBuffers_e296659ce384e721: ln,
      __wbg_drawElementsInstanced_3240c0c168d6af87: pn,
      __wbg_endQuery_f052a8f0f3589d3b: In,
      __wbg_fenceSync_53f6f24f4bb43d24: Fn,
      __wbg_framebufferTextureLayer_2f6e24e2dbf9b214: zn,
      __wbg_getBufferSubData_4a9f8244f0e59e63: Qn,
      __wbg_invalidateFramebuffer_33206c632642a1bd: Ur,
      __wbg_readBuffer_49d4b278b9838d40: dc,
      __wbg_readPixels_22316d250d820aff: ic,
      __wbg_texImage3D_5b7fe3781e1db22a: Nu,
      __wbg_texImage3D_abf2fdb0f8c4c1b6: Qu,
      __wbg_texStorage2D_e0ebb5940fa1fc5e: Hu,
      __wbg_texStorage3D_a82e5be79cb278dc: Ju,
      __wbg_texSubImage2D_4343af4633b8b8f8: ed,
      __wbg_readPixels_7c7b54a733248182: sc,
      __wbg_renderbufferStorageMultisample_d5b01825cc08514b: pc,
      __wbg_samplerParameterf_1fb6c6796e22f10f: kc,
      __wbg_samplerParameteri_defcb3b230e696e7: Bc,
      __wbg_texImage2D_5048d2cd8540da16: Ku,
      __wbg_texImage2D_84bdef619a1ea935: $u,
      __wbg_texSubImage2D_4aef07460a86c81e: td,
      __wbg_uniform1ui_79071fccd0396b88: Id,
      __wbg_texSubImage2D_9c7e2d1250b1f95f: rd,
      __wbg_texSubImage2D_1434c994889108aa: _d,
      __wbg_texSubImage2D_baff05c8a8de2e17: ad,
      __wbg_texSubImage2D_9905d49064d2610f: nd,
      __wbg_texSubImage2D_a271f112c3b60b18: cd,
      __wbg_texSubImage2D_0fed1a7412bc7a63: Zu,
      __wbg_texSubImage3D_32223c3dd7dcdd78: ud,
      __wbg_texSubImage3D_00e908f23d33228d: fd,
      __wbg_texSubImage3D_e8f20815b70bc7cb: sd,
      __wbg_texSubImage3D_b1b631c3011a209e: id,
      __wbg_texSubImage3D_d31d1af485dd1a9f: gd,
      __wbg_texSubImage3D_ed8982daddcccd1e: wd,
      __wbg_texSubImage3D_286489de7bf7239a: od,
      __wbg_texSubImage3D_5e8b27dc040faf8d: dd,
      __wbg_uniform2fv_486658e6bcddfbaf: Dd,
      __wbg_uniform3iv_e9d02a45a4149457: Ld,
      __wbg_uniform3uiv_b71a1165273e4af4: Ed,
      __wbg_uniform4fv_d3afea28181f5342: qd,
      __wbg_uniform2iv_80c1acefe7258756: Pd,
      __wbg_uniform2uiv_f9619772d6706c37: Fd,
      __wbg_uniform3fv_58fa948c65cb5f6c: kd,
      __wbg_uniform4iv_fa18eabf499f4df7: Vd,
      __wbg_uniformMatrix2x4fv_080d208b4f9c72be: $d,
      __wbg_uniformMatrix3fv_15b2b1f5505b8506: Nd,
      __wbg_uniformMatrix3x2fv_6730abc8ef13d7d3: Xd,
      __wbg_uniform4uiv_7a5b848aa1084b38: Wd,
      __wbg_uniformBlockBinding_61c5a97721e0f36b: Ud,
      __wbg_uniformMatrix2fv_8b3774cc1f2dd2af: jd,
      __wbg_uniformMatrix2x3fv_f9e50997fac55ae7: Kd,
      __wbg_uniformMatrix3x4fv_3eb72e0d85856655: Yd,
      __wbg_vertexAttribDivisor_5b64fc697c0496e1: ui,
      __wbg_vertexAttribIPointer_a6240b64263fb63b: di,
      __wbg_activeTexture_89cef8c297ad0698: x_,
      __wbg_attachShader_3ed301cc92db59f6: M_,
      __wbg_bindAttribLocation_40c41e6185822b52: B_,
      __wbg_bindBuffer_cbc9075f76fffa51: R_,
      __wbg_bindFramebuffer_79534f24b57b7b95: O_,
      __wbg_uniformMatrix4fv_edd2b51dbb1caffd: Jd,
      __wbg_uniformMatrix4x2fv_b0c23910facd8e86: Zd,
      __wbg_uniformMatrix4x3fv_b6f9b241f392f245: _i,
      __wbg_bindRenderbuffer_612f27d9b3b97b9f: V_,
      __wbg_bindTexture_a23350e1b573ddfd: z_,
      __wbg_blendColor_8631cab46394c93b: $_,
      __wbg_blendEquation_847eb360af3b2786: Y_,
      __wbg_blendEquationSeparate_0dceb23863585a87: Q_,
      __wbg_blendFunc_378a3be8ab6cb7d0: _e,
      __wbg_blendFuncSeparate_6db2212299fd7f1e: J_,
      __wbg_clear_ccb3d618da90fea3: Fe,
      __wbg_enable_e955d456ef6b93f7: Sn,
      __wbg_enableVertexAttribArray_eeecc6185af24227: hn,
      __wbg_finish_783de9bff3b56540: Ln,
      __wbg_flush_a9981e0bd1a44897: On,
      __wbg_framebufferRenderbuffer_ffaba93222aea77c: Vn,
      __wbg_framebufferTexture2D_b6250a0c37eb48c2: Un,
      __wbg_frontFace_8bbd77ca3b8f90a6: $n,
      __wbg_getExtension_30c10f49f67eb05d: rr,
      __wbg_getParameter_4c67158a3cef7a34: fr,
      __wbg_getProgramInfoLog_01799fd7b07b7f3c: dr,
      __wbg_getProgramParameter_1e7562e7d66170c3: gr,
      __wbg_getShaderInfoLog_3cfe5b3e097d0f2d: mr,
      __wbg_getShaderParameter_fc64069fbc010d19: yr,
      __wbg_clearDepth_3dc1f52f96f29526: Ie,
      __wbg_clearStencil_29f687031586f5e6: De,
      __wbg_colorMask_24c1b6c3ec53f8c8: Le,
      __wbg_compileShader_11eb6754e9b15970: Ce,
      __wbg_copyTexSubImage2D_0cc80bc35bca1d8e: $e,
      __wbg_createBuffer_2c27ad5f899d418d: He,
      __wbg_createFramebuffer_cdf686778c61014d: tt,
      __wbg_createProgram_ea784724f6f0074f: at,
      __wbg_createRenderbuffer_e45c14c918a72668: dt,
      __wbg_createShader_9754a1e4ef374e84: wt,
      __wbg_createTexture_3287f26407473071: mt,
      __wbg_cullFace_9eaca57652d7ed37: At,
      __wbg_deleteBuffer_673584ba5a55669d: Mt,
      __wbg_deleteFramebuffer_ffdb1bee4c92ae4c: kt,
      __wbg_deleteProgram_c07d952a1b0c1cb6: Lt,
      __wbg_deleteRenderbuffer_3a6e1676ab926e0f: Ct,
      __wbg_deleteShader_ac74568b64a1c3c7: Gt,
      __wbg_deleteTexture_1653a9994a44215e: Wt,
      __wbg_depthFunc_04abd9f6ff980ba9: Qt,
      __wbg_depthMask_2ba7e83178c3cec3: Ht,
      __wbg_depthRange_8b4b69a7c91ff92b: Jt,
      __wbg_disable_8a9e81e6d64d046b: bn,
      __wbg_disableVertexAttribArray_011898581287ef1e: tn,
      __wbg_drawArrays_a9c18db2e94f4a82: gn,
      __wbg_getSupportedExtensions_f48b337512e8f8ce: hr,
      __wbg_getUniformLocation_6352e0669c8f5393: Dr,
      __wbg_uniform4f_5c31fb6dab645ad8: Rd,
      __wbg_useProgram_d9c24a7d8632c4c1: ri,
      __wbg_vertexAttribPointer_39b706eb26c50057: ii,
      __wbg_viewport_cdae9e8b2f33343d: wi,
      __wbg_linkProgram_99848b73f1ebab5f: Yr,
      __wbg_pixelStorei_6dd56b4da047c480: Ub,
      __wbg_polygonOffset_acf166e60739dbfa: Nb,
      __wbg_renderbufferStorage_ebe429f577dae949: yc,
      __wbg_scissor_17956d9d23dfe025: Cc,
      __wbg_shaderSource_519d0f56b613b2f9: hu,
      __wbg_stencilFuncSeparate_c4e19ab2f6a233b9: Eu,
      __wbg_stencilMask_6d5dbf91337de94e: qu,
      __wbg_stencilMaskSeparate_b009d9ab29dc5926: Ru,
      __wbg_stencilOpSeparate_f4319497016868f8: Vu,
      __wbg_texParameteri_e24e4fdc17153838: Yu,
      __wbg_uniform1f_fe417acc7c7a1dc5: hd,
      __wbg_uniform1i_778a02a48ecdceed: Sd,
      __wbg_bufferSubData_8acfdcd4b9f7edeb: de,
      __wbg_beginQuery_f800947e639433e8: T_,
      __wbg_bindBufferRange_da5accbcd5d223ad: E_,
      __wbg_bindSampler_0fb033a6ffd5d7b3: W_,
      __wbg_bindVertexArray_cc64c48bf67ab8d4: K_,
      __wbg_blitFramebuffer_d17b7bddf5e86dbc: te,
      __wbg_bufferData_41b591a9f2d502ad: fe,
      __wbg_bufferData_9eb9c4c5053ac480: ue,
      __wbg_instanceof_WebGl2RenderingContext_de6feb460369d6c6: Vr,
      __wbg_cancelIdleCallback_ed6031e1cbe9b149: me,
      __wbg_getComputedStyle_3be93eadae0000a9: Hn,
      __wbg_matchMedia_b53687d22ec43649: tb,
      __wbg_requestIdleCallback_accca4fa3cbdc651: Mc,
      __wbg_cancelAnimationFrame_c0d19c5f7cfd7aae: le,
      __wbg_requestAnimationFrame_9ba49d36a19ca83c: Sc,
      __wbg_queueMicrotask_dafde2da3ffcbaa1: oc,
      __wbg_clearTimeout_fd2c5dfcf4c67f84: Pe,
      __wbg_setTimeout_01207b745d9585ca: Kc,
      __wbg_setTimeout_9ef22b48643bd7de: $c,
      __wbg_navigator_c17f443a6fe5d38d: ub,
      __wbg_devicePixelRatio_90ee4024cee5d5f4: en,
      __wbg_document_3b5c3071b43e97ee: fn,
      __wbg_location_7320782274fc691b: Zr,
      __wbg_instanceof_Window_5cf453f5639aa1a2: Wr,
      __wbg_visibilityState_b1951b0d978d7cf3: li,
      __wbg_activeElement_6c30fe7fda33ef51: m_,
      __wbg_fullscreenElement_ecd845ac09ed38dc: Nn,
      __wbg_createElement_de4a31ed2fb252be: et,
      __wbg_getElementById_7ee213db584f37b0: nr,
      __wbg_querySelector_72201b7c62dc196b: cc,
      __wbg_querySelectorAll_6c1bd81d448fb480: bc,
      __wbg_body_5f971cbc6950ca4f: re,
      __wbg_setAttribute_f75317b2b5cabfb4: Oc,
      __wbg_setPointerCapture_49f83ce093912db8: zc,
      __wbg_style_f499e599ac70277f: Uu,
      __wbg_focus_d5e2fdbdb56416f0: qn,
      __wbg_fetch_41d29a2b2428e0c7: Tn,
      __wbg_navigator_9641ab32fa612dd1: ob,
      __wbg_uniform2fv_71fe605c72879b61: Ad,
      __wbg_bindAttribLocation_b51bf2d65ded8f70: L_,
      __wbg_bindBuffer_b3bb001fdbee089a: C_,
      __wbg_bindFramebuffer_b245cd93a150dd96: q_,
      __wbg_bindRenderbuffer_3458a69a6dc55057: G_,
      __wbg_bindTexture_6f822943b2790466: U_,
      __wbg_blendColor_957c8ddad53063a2: N_,
      __wbg_blendEquation_cd72c0ac181cd88d: H_,
      __wbg_blendEquationSeparate_156fe040a9aebfd6: X_,
      __wbg_blendFunc_68b4cfb9bd98a13f: ee,
      __wbg_blendFuncSeparate_eb9098d760f4a25c: Z_,
      __wbg_clear_3ffa1ed794f92a04: Me,
      __wbg_clearDepth_3417be30229e823a: Se,
      __wbg_clearStencil_59a8a925116b24ec: Ae,
      __wbg_colorMask_cfc2d619716d01ed: Ee,
      __wbg_compileShader_54c3771819e6caba: Re,
      __wbg_copyTexSubImage2D_be50078e0f0575f1: Ne,
      __wbg_createBuffer_ca6ca40e9fb13678: Ze,
      __wbg_createFramebuffer_f52399034cb1a200: nt,
      __wbg_createProgram_de0881c688a8e43b: ct,
      __wbg_createRenderbuffer_19c2eec619a37a15: ut,
      __wbg_createShader_d2d90020273cef2b: lt,
      __wbg_createTexture_eec9a1994aabeca7: xt,
      __wbg_cullFace_208151a46885a1fa: Dt,
      __wbg_uniform2iv_d6efe574c69f5aed: Md,
      __wbg_uniform3fv_431207a9407b7d29: Td,
      __wbg_uniform3iv_11889262cf74698c: Bd,
      __wbg_uniform4fv_a1415c11925ac651: Od,
      __wbg_uniform4iv_c9e8520342091b0a: Gd,
      __wbg_uniformMatrix2fv_0a42d3c91d7cb169: zd,
      __wbg_uniformMatrix3fv_df1958f8b617c8d6: Qd,
      __wbg_uniformMatrix4fv_cd0ba72d1d780759: Hd,
      __wbg_activeTexture_45b425a49df733ce: p_,
      __wbg_attachShader_817dcec9e79fd18f: F_,
      __wbg_deleteBuffer_ffa760fd3b0b5ef1: Ft,
      __wbg_deleteFramebuffer_0ec884f89db72a3e: Tt,
      __wbg_deleteProgram_8c38fff0f4a88dea: Bt,
      __wbg_deleteRenderbuffer_895ff607251243a9: Rt,
      __wbg_deleteShader_320530dd636bc187: qt,
      __wbg_deleteTexture_89bd1d49ae4fb309: Ut,
      __wbg_depthFunc_584bfa0174e7628a: Xt,
      __wbg_depthMask_276856a569045897: Yt,
      __wbg_depthRange_942825e3232596de: Zt,
      __wbg_getShaderParameter_a346f74d5ba41c4b: xr,
      __wbg_getUniformLocation_e0d11c86376cdd26: Ar,
      __wbg_linkProgram_dee7cda98bacb12f: Hr,
      __wbg_pixelStorei_43dc7945a0d4d49c: Wb,
      __wbg_polygonOffset_41bc1f487e5f53fe: $b,
      __wbg_renderbufferStorage_0d080ee86520d3bd: xc,
      __wbg_scissor_bb7201f050f220ac: Rc,
      __wbg_shaderSource_c4c06a3cbc2e7bf3: vu,
      __wbg_disable_2ead6c11cefd0322: rn,
      __wbg_disableVertexAttribArray_5c66375eba552ee7: nn,
      __wbg_drawArrays_fe5a51410bfabb5b: sn,
      __wbg_enable_c3c00565c89d3175: vn,
      __wbg_enableVertexAttribArray_d485706ade6bebf8: yn,
      __wbg_finish_abf9726b03095270: Cn,
      __wbg_flush_4911c503a18d091d: Rn,
      __wbg_framebufferRenderbuffer_1c89563506a7d0ac: Gn,
      __wbg_framebufferTexture2D_2c69ac0ce67faf7d: Wn,
      __wbg_frontFace_124bb11a73cc0dd1: Kn,
      __wbg_getParameter_7fbe79a0114e119f: or,
      __wbg_getProgramInfoLog_92d61551e1ab39ea: ir,
      __wbg_getProgramParameter_3edd526f9e5f6c10: sr,
      __wbg_getShaderInfoLog_8758e8aea7960121: pr,
      __wbg_stencilFuncSeparate_bd578fbb298ad0e6: Lu,
      __wbg_stencilMask_1fe24adb96500c11: Ou,
      __wbg_stencilMaskSeparate_41c3f5591b508051: Cu,
      __wbg_stencilOpSeparate_9a2068a0767d6507: Gu,
      __wbg_texParameteri_0afc5d515132fed2: Xu,
      __wbg_uniform1f_0b36dc15cb2b4991: yd,
      __wbg_uniform1i_385ebc488d4d763f: vd,
      __wbg_viewport_aaac6dd8cff1831a: si,
      __wbg_uniform4f_14a3638afe93aa8f: Cd,
      __wbg_useProgram_f6341ea2eeea1e5a: bi,
      __wbg_vertexAttribPointer_9e0e4517b8d274bd: gi,
      __wbg_compressedTexSubImage2D_d66b16b23793038b: Ge,
      __wbg_readPixels_56a96c4d106afcbc: gc,
      __wbg_texImage2D_20b5002326193fe6: ju,
      __wbg_texSubImage2D_a26a8700e734449a: bd,
      __wbg_bufferData_9305dba3ba9cba4e: oe,
      __wbg_bufferData_2fb8740d60478bf0: ae,
      __wbg_bufferSubData_9bec93d67e98757e: ie,
      __wbg_persisted_2a67f0a292f7f102: Vb,
      __wbg_userAgent_a20b4771d027eeaa: ai,
      __wbg_new_df63236ec481fcd7: hb,
      __wbg_postMessage_bd2251942b5b5242: Hb,
      __wbg_deltaX_6ad2483f3f4c0349: $t,
      __wbg_deltaY_37dc0a54748a91f4: Nt,
      __wbg_deltaMode_d2ba7673c0228446: Kt,
      __wbg_shiftKey_6a84be2563ae8a55: Su,
      __wbg_altKey_f158b37d4bccf5ff: S_,
      __wbg_metaKey_34b378e7ba352fd6: cb,
      __wbg_button_653210370515dd71: ge,
      __wbg_buttons_6c3569a451cd3176: se,
      __wbg_movementX_afc28e8e2f7045f9: ab,
      __wbg_movementY_1edbf6740a40c7d6: fb,
      __wbg_drawArraysInstancedANGLE_635e10224985b842: un,
      __wbg_drawElementsInstancedANGLE_470ce8b489eeafa5: mn,
      __wbg_get_0c55869fe53c7d14: Pr,
      __wbg_vertexAttribDivisorANGLE_5bec9a774ccd1cf8: oi,
      __wbg_set_width_eb3001e1dcabb909: lu,
      __wbg_set_height_ae24c2f7d580ae0a: yf,
      __wbg_new_2bfd0f45e60518b1: gb,
      __wbg_getContext_1938edb9a972f63d: Jn,
      __wbg_getContext_f2ea37484e3f8ff4: er,
      __wbg_preventDefault_cfb06b02e7406899: _c,
      __wbg_ctrlKey_97b77227d0599549: St,
      __wbg_pointerType_c9fa8bdb617406a5: Kb,
      __wbg_getCoalescedEvents_1a5b79e404343ee4: Xn,
      __wbg_new_277c27c26f94cbc2: ib,
      __wbg_drawBuffersWEBGL_49c672d0ddcdfe71: wn,
      __wbg_contentRect_efd2ab04babd2afb: je,
      __wbg_getSupportedProfiles_b5cc35261935c0c9: vr,
      __wbg_append_ba9a4dc30a0323fd: A_,
      __wbg_devicePixelContentBoxSize_762c920a20c8b97f: _n,
      __wbg_new_with_str_sequence_and_options_ea4ce88081790553: Ab,
      __wbg_pointerId_79742963a7afa662: jb,
      __wbg_pressure_7f8a77640ff8cf66: Zb,
      __wbg_set_width_5f89a551b5472887: su,
      __wbg_appendChild_dbf7ad2f48413560: D_,
      __wbg_set_height_ae0610d318c3428c: xf,
      __wbg_getContext_d93f904b714852ae: _r,
      __wbg_getContext_9d32151c28a36ed6: Zn,
      __wbg_contains_743aa7c94499c269: ze,
      __wbg_width_b81b030bc60498d5: yi,
      __wbg_height_4e985809fcad22ec: Er,
      __wbg_instanceof_HtmlCanvasElement_89f280683e987b9e: qr,
      __wbg_set_type_609b0cea6429d7bb: Zo,
      __wbg_bindVertexArrayOES_5161c1f5b1fea3f9: j_,
      __wbg_createVertexArrayOES_3eaf087ef22da1cb: yt,
      __wbg_deleteVertexArrayOES_2214ecdf65be031d: zt,
      __wbg_log_ff86bbb34c295e21: _b,
      __wbg_info_ef9e889444913d2f: Rr,
      __wbg_warn_228ff2257384d295: mi,
      __wbg_debug_29e5044b8c3730bb: Pt,
      __wbg_error_d1fc0193610e0e39: Mn,
      __wbg_error_9b95f63d905893d2: Pn,
      __wbg_code_f0359f3273037430: Be,
      __wbg_createObjectURL_45693a1454d24dac: rt,
      __wbg_revokeObjectURL_52940372bc4245cf: Tc,
      __wbg_new_bdf613c6b0b3d702: xb,
      __wbg_inlineSize_0be24bd91656e021: Or,
      __wbg_addEventListener_847fd86b8c33ec43: y_,
      __wbg_disconnect_cfb0d06aca1c1b50: an,
      __wbg_blockSize_4a396ef99671a8a3: ne,
      __wbg_observe_0bd2cd721b4e32da: Tb,
      __wbg_observe_2ffc8a70dc1147d1: Bb,
      __wbg_unobserve_fff2444f7a490382: ti,
      __wbg_removeEventListener_4e20bd5fac3de092: wc,
      __wbg_altKey_423da1d67b588078: v_,
      __wbg_ctrlKey_b7978e4cf78dc62b: It,
      __wbg_shiftKey_a6ce93ef743d5834: Iu,
      __wbg_metaKey_33c588e07fd74724: bb,
      __wbg_location_1c5fe5c54f34cfc2: Jr,
      __wbg_repeat_f86675ce521ba584: hc,
      __wbg_key_76125a528069feff: $r,
      __wbg_set_credentials_bb5277b4006149d4: ka,
      __wbg_set_body_877d5251e78ca815: pa,
      __wbg_set_mode_07e051ad8b4e2126: Jf,
      __wbg_set_method_639e69af35614d36: Kf,
      __wbg_set_signal_0b2eee78907e5ba7: Mo,
      __wbg_set_headers_6d75a7df4eb22716: mf,
      __wbg_new_b9daede95aa58c54: mb,
      __wbg_disconnect_098ee921e4c012a2: cn,
      __wbg_observe_1c390aab39e98a11: kb,
      __wbg_set_onmessage_5e09c5c5df17fb8b: ao,
      __wbg_close_ba88eb9a9b3180c7: ke,
      __wbg_postMessage_56704f0f0cc1999c: Yb,
      __wbg_start_519d7e0585a678a1: Pu,
      __wbg_signal_fac908876f45725d: Du,
      __wbg_new_5f28518387ad0e34: lb,
      __wbg_origin_dafa41a3ee9236b1: qb,
      __wbg_abort_f8d1589eb0c65ee2: l_,
      __wbg_media_a175d27456ed4b5f: rb,
      __wbg_matches_a47c420646498c64: nb,
      __wbg_addListener_2b9e33a7d961fe62: h_,
      __wbg_removeListener_5bad3b754268452a: lc,
      __wbg_set_box_fc386a28d2eedbf8: xa,
      __wbg_text_5240eb2c41de8292: ld,
      __wbg_url_9fadea28ec624f1d: ni,
      __wbg_port1_3496d05bb44c8f4e: Qb,
      __wbg_framebufferTextureMultiviewOVR_63308e847d8b8f6c: jn,
      __wbg_port2_7bdd24b86c6fc95d: Xb,
      __wbg_status_cb85b6c8d1769fa1: Bu,
      __wbg_new_4f75c2b453083268: wb,
      __wbg_getPropertyValue_c0aae8b8341401f1: wr,
      __wbg_isIntersecting_ec9e594039aba037: zr,
      __wbg_headers_5fc0106c076eb731: Lr,
      __wbg_removeProperty_24e2a492b137f2d7: mc,
      __wbg_setProperty_3fe74e09d53acb0b: jc,
      __wbg_queryCounterEXT_d43bae4582de7efd: rc,
      __wbg_new_with_str_and_init_d9f6b5611184e16b: Db,
      __wbg_arrayBuffer_2c99a9ba14ba536c: P_,
      __wbg_instanceof_Response_5b0b4f7f1daeae51: Gr,
      __wbg_then_e3f7f2d365708be8: pd,
      __wbg_resolve_dbf78ab4942478b0: Fc,
      __wbg_iterator_e4c5e8f68ada7b58: Kr,
      __wbg_get_635eea311fa1a291: Mr,
      __wbg_call_40b008ba32f73991: we,
      __wbg_next_178c1651c11432b3: Pb,
      __wbg_new_cd4348290afae586: yb,
      __wbg_new_37eb45aaf5eeb820: sb,
      __wbg_of_027eb15371aac932: Lb,
      __wbg_of_e7ea0fcd535c1444: Eb,
      __wbg_new_13de428334042d26: db,
      __wbg_new_from_slice_b8daf545a41c6aa0: vb,
      __wbg_new_with_byte_offset_and_length_3cd32055a417f095: Ib,
      __wbg_length_186163212ffe79c3: Qr,
      __wbg_set_118fefd528ab0a79: Xc,
      __wbg_is_2248ff2b575d60c7: jr,
      __wbg_prototypesetcall_13162965d1fe7aa3: tc,
      __wbg_static_accessor_GLOBAL_THIS_003ee833af9699fc: Mu,
      __wbg_static_accessor_SELF_53bb20457401453d: Tu,
      __wbg_static_accessor_GLOBAL_e4293fb22cbe77da: Fu,
      __wbg_static_accessor_WINDOW_b5e0810bfecb7feb: ku,
      __wbg_has_2c4d5cf25ec8c1cf: Br,
      __wbg_set_2793479888329cb6: Yc,
      __wbg_stringify_0a0fbf2ef722380a: Wu,
      __wbg_queueMicrotask_1e8503a8a690f0a3: ac,
      __wbg_queueMicrotask_4a1a4d8dd332373b: fc,
      __wbg___wbindgen_string_get_7ce8eee7fd327545: g_,
      __wbg___wbindgen_number_get_934b640d0889af78: i_,
      __wbg___wbindgen_throw_4c88d8bf264fd984: s_,
      __wbg___wbindgen_is_null_c22311b1cc228e3a: f_,
      __wbg___wbindgen_is_object_8b968c3ab8e96595: o_,
      __wbg___wbindgen_is_string_fc456fee5d3317de: u_,
      __wbg___wbindgen_boolean_get_4f1baf9a00be3c74: b_,
      __wbg___wbindgen_is_function_741ff2bb612836f5: a_,
      __wbg___wbindgen_is_undefined_be5b34249ff1fc15: d_,
      __wbg__wbg_cb_unref_09736879a3f67559: w_,
      __wbg___wbindgen_debug_string_f249a2a76caa9a55: c_,
      __wbindgen_init_externref_table: $i,
      __wbindgen_generic_0000000000000001: Si,
      __wbindgen_generic_0000000000000002: Ii,
      __wbindgen_generic_0000000000000003: Di,
      __wbindgen_generic_0000000000000004: Ai,
      __wbindgen_generic_0000000000000005: Pi,
      __wbindgen_generic_0000000000000006: Mi,
      __wbindgen_generic_0000000000000007: Fi,
      __wbindgen_generic_0000000000000008: Ti,
      __wbindgen_generic_0000000000000009: ki,
      __wbindgen_generic_000000000000000a: Bi,
      __wbindgen_generic_000000000000000b: Li,
      __wbindgen_generic_000000000000000c: Ei,
      __wbindgen_generic_000000000000000d: Ci,
      __wbindgen_generic_000000000000000e: Ri,
      __wbindgen_generic_000000000000000f: Oi,
      __wbindgen_generic_0000000000000010: qi,
      __wbindgen_generic_0000000000000011: Gi,
      __wbindgen_generic_0000000000000012: Vi,
      __wbindgen_generic_0000000000000013: Wi,
      __wbindgen_generic_0000000000000014: Ui,
      __wbindgen_generic_0000000000000015: zi,
      __wbindgen_generic_0000000000000016: ji,
      __wbindgen_generic_0000000000000017: Ki
    }
  }, e_), G0 = l.memory, V0 = l.main, W0 = l.run_web, U0 = l.__abort_handler, z0 = l.__instance_terminated, j0 = l.__wasm_bindgen_func_elem_11582, K0 = l.__wasm_bindgen_func_elem_3497, $0 = l.__wasm_bindgen_func_elem_3738, N0 = l.__wasm_bindgen_func_elem_3738_12, Q0 = l.__wasm_bindgen_func_elem_3738_13, X0 = l.__wasm_bindgen_func_elem_3496, Y0 = l.__wasm_bindgen_func_elem_3496_10, H0 = l.__wasm_bindgen_func_elem_3496_11, J0 = l.__wasm_bindgen_func_elem_3496_4, Z0 = l.__wasm_bindgen_func_elem_3496_5, _g = l.__wasm_bindgen_func_elem_3496_6, eg = l.__wasm_bindgen_func_elem_3496_8, tg = l.__wasm_bindgen_func_elem_3496_9, ng = l.__wasm_bindgen_func_elem_3495, rg = l.__wbindgen_export, bg = l.__wbindgen_export2, cg = l.__wbindgen_export3, ag = l.__wbindgen_export4, fg = l.__wbindgen_externrefs, og = l.__wbindgen_export5, ug = l.__wbindgen_export6, dg = l.__wbindgen_add_to_stack_pointer, ig = l.__wbindgen_export7, Z = l.__wbindgen_start, gg = Object.freeze(Object.defineProperty({
    __proto__: null,
    __abort_handler: U0,
    __instance_terminated: z0,
    __wasm_bindgen_func_elem_11582: j0,
    __wasm_bindgen_func_elem_3495: ng,
    __wasm_bindgen_func_elem_3496: X0,
    __wasm_bindgen_func_elem_3496_10: Y0,
    __wasm_bindgen_func_elem_3496_11: H0,
    __wasm_bindgen_func_elem_3496_4: J0,
    __wasm_bindgen_func_elem_3496_5: Z0,
    __wasm_bindgen_func_elem_3496_6: _g,
    __wasm_bindgen_func_elem_3496_8: eg,
    __wasm_bindgen_func_elem_3496_9: tg,
    __wasm_bindgen_func_elem_3497: K0,
    __wasm_bindgen_func_elem_3738: $0,
    __wasm_bindgen_func_elem_3738_12: N0,
    __wasm_bindgen_func_elem_3738_13: Q0,
    __wbindgen_add_to_stack_pointer: dg,
    __wbindgen_export: rg,
    __wbindgen_export2: bg,
    __wbindgen_export3: cg,
    __wbindgen_export4: ag,
    __wbindgen_export5: og,
    __wbindgen_export6: ug,
    __wbindgen_export7: ig,
    __wbindgen_externrefs: fg,
    __wbindgen_start: Z,
    main: V0,
    memory: G0,
    run_web: W0
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  q0(gg);
  Z();
})();
export {
  __tla,
  wg as run_web
};
