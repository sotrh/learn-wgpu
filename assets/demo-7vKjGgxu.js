import { _ as e_ } from "./vite-plugin-wasm-helper-D7K_KhUE.js";
let Rg;
let __tla = (async () => {
  const t_ = "/learn-wgpu/assets/demo_bg-CVOo4QJ1.wasm";
  Rg = function() {
    f.run_web();
  };
  function n_(_) {
    return _.Window;
  }
  function r_(_) {
    return _.Window;
  }
  function b_(_) {
    return _.WorkerGlobalScope;
  }
  function c_(_) {
    const e = _, t = typeof e == "boolean" ? e : void 0;
    return s(t) ? 16777215 : t ? 1 : 0;
  }
  function a_(_, e) {
    const t = Z(e), n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
    g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
  }
  function f_(_) {
    return typeof _ == "function";
  }
  function o_(_) {
    return _ === null;
  }
  function u_(_) {
    const e = _;
    return typeof e == "object" && e !== null;
  }
  function d_(_) {
    return typeof _ == "string";
  }
  function i_(_) {
    return _ === void 0;
  }
  function g_(_, e) {
    const t = e, n = typeof t == "number" ? t : void 0;
    g().setFloat64((_ >>> 0) + 8, s(n) ? 0 : n, true), g().setInt32((_ >>> 0) + 0, !s(n), true);
  }
  function s_(_, e) {
    const t = e, n = typeof t == "string" ? t : void 0;
    var r = s(n) ? 0 : y(n, f.__wbindgen_export, f.__wbindgen_export2), b = p;
    g().setInt32((_ >>> 0) + 4, b, true), g().setInt32((_ >>> 0) + 0, r, true);
  }
  function w_(_, e) {
    throw new Error(d(_, e));
  }
  function l_(_) {
    _._wbg_cb_unref();
  }
  function m_(_) {
    _.abort();
  }
  function p_(_) {
    const e = _.activeElement;
    return s(e) ? 0 : w(e);
  }
  function x_(_, e) {
    _.activeTexture(e >>> 0);
  }
  function y_(_, e) {
    _.activeTexture(e >>> 0);
  }
  function h_() {
    return a(function(_, e, t, n) {
      _.addEventListener(d(e, t), n);
    }, arguments);
  }
  function v_() {
    return a(function(_, e) {
      _.addListener(e);
    }, arguments);
  }
  function S_(_) {
    return _.altKey;
  }
  function I_(_) {
    return _.altKey;
  }
  function D_(_, e, t) {
    return _.animate(e, t);
  }
  function A_() {
    return a(function(_, e) {
      return _.appendChild(e);
    }, arguments);
  }
  function P_() {
    return a(function(_, e, t, n, r) {
      _.append(d(e, t), d(n, r));
    }, arguments);
  }
  function M_() {
    return a(function(_) {
      return _.arrayBuffer();
    }, arguments);
  }
  function F_(_, e, t) {
    _.attachShader(e, t);
  }
  function T_(_, e, t) {
    _.attachShader(e, t);
  }
  function B_(_, e) {
    return _.beginComputePass(e);
  }
  function k_(_, e, t) {
    _.beginQuery(e >>> 0, t);
  }
  function L_() {
    return a(function(_, e) {
      return _.beginRenderPass(e);
    }, arguments);
  }
  function E_(_, e, t, n, r) {
    _.bindAttribLocation(e, t >>> 0, d(n, r));
  }
  function C_(_, e, t, n, r) {
    _.bindAttribLocation(e, t >>> 0, d(n, r));
  }
  function R_(_, e, t, n, r, b) {
    _.bindBufferRange(e >>> 0, t >>> 0, n, r, b);
  }
  function O_(_, e, t) {
    _.bindBuffer(e >>> 0, t);
  }
  function q_(_, e, t) {
    _.bindBuffer(e >>> 0, t);
  }
  function G_(_, e, t) {
    _.bindFramebuffer(e >>> 0, t);
  }
  function V_(_, e, t) {
    _.bindFramebuffer(e >>> 0, t);
  }
  function W_(_, e, t) {
    _.bindRenderbuffer(e >>> 0, t);
  }
  function U_(_, e, t) {
    _.bindRenderbuffer(e >>> 0, t);
  }
  function z_(_, e, t) {
    _.bindSampler(e >>> 0, t);
  }
  function j_(_, e, t) {
    _.bindTexture(e >>> 0, t);
  }
  function K_(_, e, t) {
    _.bindTexture(e >>> 0, t);
  }
  function $_(_, e) {
    _.bindVertexArrayOES(e);
  }
  function N_(_, e) {
    _.bindVertexArray(e);
  }
  function Q_(_, e, t, n, r) {
    _.blendColor(e, t, n, r);
  }
  function X_(_, e, t, n, r) {
    _.blendColor(e, t, n, r);
  }
  function Y_(_, e, t) {
    _.blendEquationSeparate(e >>> 0, t >>> 0);
  }
  function H_(_, e, t) {
    _.blendEquationSeparate(e >>> 0, t >>> 0);
  }
  function J_(_, e) {
    _.blendEquation(e >>> 0);
  }
  function Z_(_, e) {
    _.blendEquation(e >>> 0);
  }
  function _e(_, e, t, n, r) {
    _.blendFuncSeparate(e >>> 0, t >>> 0, n >>> 0, r >>> 0);
  }
  function ee(_, e, t, n, r) {
    _.blendFuncSeparate(e >>> 0, t >>> 0, n >>> 0, r >>> 0);
  }
  function te(_, e, t) {
    _.blendFunc(e >>> 0, t >>> 0);
  }
  function ne(_, e, t) {
    _.blendFunc(e >>> 0, t >>> 0);
  }
  function re(_, e, t, n, r, b, c, o, u, i, m) {
    _.blitFramebuffer(e, t, n, r, b, c, o, u, i >>> 0, m >>> 0);
  }
  function be(_) {
    return _.blockSize;
  }
  function ce(_) {
    const e = _.body;
    return s(e) ? 0 : w(e);
  }
  function ae(_, e) {
    const t = e.brand, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
    g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
  }
  function fe(_) {
    return _.brands;
  }
  function oe(_, e, t, n) {
    _.bufferData(e >>> 0, t, n >>> 0);
  }
  function ue(_, e, t, n) {
    _.bufferData(e >>> 0, t, n >>> 0);
  }
  function de(_, e, t, n) {
    _.bufferData(e >>> 0, t, n >>> 0);
  }
  function ie(_, e, t, n) {
    _.bufferData(e >>> 0, t, n >>> 0);
  }
  function ge(_, e, t, n) {
    _.bufferSubData(e >>> 0, t, n);
  }
  function se(_, e, t, n) {
    _.bufferSubData(e >>> 0, t, n);
  }
  function we(_) {
    return _.button;
  }
  function le(_) {
    return _.buttons;
  }
  function me() {
    return a(function(_, e) {
      return _.call(e);
    }, arguments);
  }
  function pe() {
    return a(function(_, e) {
      _.cancelAnimationFrame(e);
    }, arguments);
  }
  function xe(_, e) {
    _.cancelIdleCallback(e >>> 0);
  }
  function ye(_) {
    _.cancel();
  }
  function he(_, e) {
    return _.catch(e);
  }
  function ve(_, e, t, n, r) {
    _.clearBufferfv(e >>> 0, t, x(n, r));
  }
  function Se(_, e, t, n, r) {
    _.clearBufferiv(e >>> 0, t, I(n, r));
  }
  function Ie(_, e, t, n, r) {
    _.clearBufferuiv(e >>> 0, t, A(n, r));
  }
  function De(_, e) {
    _.clearDepth(e);
  }
  function Ae(_, e) {
    _.clearDepth(e);
  }
  function Pe(_, e) {
    _.clearStencil(e);
  }
  function Me(_, e) {
    _.clearStencil(e);
  }
  function Fe(_, e) {
    _.clearTimeout(e);
  }
  function Te(_, e) {
    _.clear(e >>> 0);
  }
  function Be(_, e) {
    _.clear(e >>> 0);
  }
  function ke(_, e, t, n) {
    return _.clientWaitSync(e, t >>> 0, n >>> 0);
  }
  function Le(_) {
    _.close();
  }
  function Ee(_, e) {
    const t = e.code, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
    g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
  }
  function Ce(_, e, t, n, r) {
    _.colorMask(e !== 0, t !== 0, n !== 0, r !== 0);
  }
  function Re(_, e, t, n, r) {
    _.colorMask(e !== 0, t !== 0, n !== 0, r !== 0);
  }
  function Oe(_, e) {
    _.compileShader(e);
  }
  function qe(_, e) {
    _.compileShader(e);
  }
  function Ge(_, e, t, n, r, b, c, o, u) {
    _.compressedTexSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u);
  }
  function Ve(_, e, t, n, r, b, c, o, u, i) {
    _.compressedTexSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u, i);
  }
  function We(_, e, t, n, r, b, c, o, u) {
    _.compressedTexSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u);
  }
  function Ue(_, e, t, n, r, b, c, o, u, i, m, h) {
    _.compressedTexSubImage3D(e >>> 0, t, n, r, b, c, o, u, i >>> 0, m, h);
  }
  function ze(_, e, t, n, r, b, c, o, u, i, m) {
    _.compressedTexSubImage3D(e >>> 0, t, n, r, b, c, o, u, i >>> 0, m);
  }
  function je() {
    return a(function(_, e) {
      _.configure(e);
    }, arguments);
  }
  function Ke(_, e) {
    return _.contains(e);
  }
  function $e(_) {
    return _.contentRect;
  }
  function Ne(_, e, t, n, r, b) {
    _.copyBufferSubData(e >>> 0, t >>> 0, n, r, b);
  }
  function Qe(_, e, t, n, r, b, c, o, u) {
    _.copyTexSubImage2D(e >>> 0, t, n, r, b, c, o, u);
  }
  function Xe(_, e, t, n, r, b, c, o, u) {
    _.copyTexSubImage2D(e >>> 0, t, n, r, b, c, o, u);
  }
  function Ye(_, e, t, n, r, b, c, o, u, i) {
    _.copyTexSubImage3D(e >>> 0, t, n, r, b, c, o, u, i);
  }
  function He() {
    return a(function(_, e) {
      return _.createBindGroupLayout(e);
    }, arguments);
  }
  function Je(_, e) {
    return _.createBindGroup(e);
  }
  function Ze(_) {
    const e = _.createBuffer();
    return s(e) ? 0 : w(e);
  }
  function _t() {
    return a(function(_, e) {
      return _.createBuffer(e);
    }, arguments);
  }
  function et(_) {
    const e = _.createBuffer();
    return s(e) ? 0 : w(e);
  }
  function tt(_, e) {
    return _.createCommandEncoder(e);
  }
  function nt(_, e) {
    return _.createComputePipeline(e);
  }
  function rt() {
    return a(function(_, e, t) {
      return _.createElement(d(e, t));
    }, arguments);
  }
  function bt(_) {
    const e = _.createFramebuffer();
    return s(e) ? 0 : w(e);
  }
  function ct(_) {
    const e = _.createFramebuffer();
    return s(e) ? 0 : w(e);
  }
  function at() {
    return a(function(_, e) {
      const t = URL.createObjectURL(e), n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
      g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
    }, arguments);
  }
  function ft(_, e) {
    return _.createPipelineLayout(e);
  }
  function ot(_) {
    const e = _.createProgram();
    return s(e) ? 0 : w(e);
  }
  function ut(_) {
    const e = _.createProgram();
    return s(e) ? 0 : w(e);
  }
  function dt(_) {
    const e = _.createQuery();
    return s(e) ? 0 : w(e);
  }
  function it() {
    return a(function(_, e) {
      return _.createRenderPipeline(e);
    }, arguments);
  }
  function gt(_) {
    const e = _.createRenderbuffer();
    return s(e) ? 0 : w(e);
  }
  function st(_) {
    const e = _.createRenderbuffer();
    return s(e) ? 0 : w(e);
  }
  function wt(_) {
    const e = _.createSampler();
    return s(e) ? 0 : w(e);
  }
  function lt(_, e) {
    return _.createSampler(e);
  }
  function mt(_, e) {
    return _.createShaderModule(e);
  }
  function pt(_, e) {
    const t = _.createShader(e >>> 0);
    return s(t) ? 0 : w(t);
  }
  function xt(_, e) {
    const t = _.createShader(e >>> 0);
    return s(t) ? 0 : w(t);
  }
  function yt(_) {
    const e = _.createTexture();
    return s(e) ? 0 : w(e);
  }
  function ht() {
    return a(function(_, e) {
      return _.createTexture(e);
    }, arguments);
  }
  function vt(_) {
    const e = _.createTexture();
    return s(e) ? 0 : w(e);
  }
  function St(_) {
    const e = _.createVertexArrayOES();
    return s(e) ? 0 : w(e);
  }
  function It(_) {
    const e = _.createVertexArray();
    return s(e) ? 0 : w(e);
  }
  function Dt() {
    return a(function(_, e) {
      return _.createView(e);
    }, arguments);
  }
  function At(_) {
    return _.ctrlKey;
  }
  function Pt(_) {
    return _.ctrlKey;
  }
  function Mt(_, e) {
    _.cullFace(e >>> 0);
  }
  function Ft(_, e) {
    _.cullFace(e >>> 0);
  }
  function Tt(_) {
    console.debug(_);
  }
  function Bt(_, e) {
    _.deleteBuffer(e);
  }
  function kt(_, e) {
    _.deleteBuffer(e);
  }
  function Lt(_, e) {
    _.deleteFramebuffer(e);
  }
  function Et(_, e) {
    _.deleteFramebuffer(e);
  }
  function Ct(_, e) {
    _.deleteProgram(e);
  }
  function Rt(_, e) {
    _.deleteProgram(e);
  }
  function Ot(_, e) {
    _.deleteQuery(e);
  }
  function qt(_, e) {
    _.deleteRenderbuffer(e);
  }
  function Gt(_, e) {
    _.deleteRenderbuffer(e);
  }
  function Vt(_, e) {
    _.deleteSampler(e);
  }
  function Wt(_, e) {
    _.deleteShader(e);
  }
  function Ut(_, e) {
    _.deleteShader(e);
  }
  function zt(_, e) {
    _.deleteSync(e);
  }
  function jt(_, e) {
    _.deleteTexture(e);
  }
  function Kt(_, e) {
    _.deleteTexture(e);
  }
  function $t(_, e) {
    _.deleteVertexArrayOES(e);
  }
  function Nt(_, e) {
    _.deleteVertexArray(e);
  }
  function Qt(_) {
    return _.deltaMode;
  }
  function Xt(_) {
    return _.deltaX;
  }
  function Yt(_) {
    return _.deltaY;
  }
  function Ht(_, e) {
    _.depthFunc(e >>> 0);
  }
  function Jt(_, e) {
    _.depthFunc(e >>> 0);
  }
  function Zt(_, e) {
    _.depthMask(e !== 0);
  }
  function _n(_, e) {
    _.depthMask(e !== 0);
  }
  function en(_, e, t) {
    _.depthRange(e, t);
  }
  function tn(_, e, t) {
    _.depthRange(e, t);
  }
  function nn(_) {
    return _.devicePixelContentBoxSize;
  }
  function rn(_) {
    return _.devicePixelRatio;
  }
  function bn(_, e) {
    _.disableVertexAttribArray(e >>> 0);
  }
  function cn(_, e) {
    _.disableVertexAttribArray(e >>> 0);
  }
  function an(_, e) {
    _.disable(e >>> 0);
  }
  function fn(_, e) {
    _.disable(e >>> 0);
  }
  function on(_) {
    _.disconnect();
  }
  function un(_) {
    _.disconnect();
  }
  function dn(_, e, t, n) {
    _.dispatchWorkgroups(e >>> 0, t >>> 0, n >>> 0);
  }
  function gn(_) {
    const e = _.document;
    return s(e) ? 0 : w(e);
  }
  function sn(_) {
    return _.done;
  }
  function wn(_, e, t, n, r) {
    _.drawArraysInstancedANGLE(e >>> 0, t, n, r);
  }
  function ln(_, e, t, n, r) {
    _.drawArraysInstanced(e >>> 0, t, n, r);
  }
  function mn(_, e, t, n) {
    _.drawArrays(e >>> 0, t, n);
  }
  function pn(_, e, t, n) {
    _.drawArrays(e >>> 0, t, n);
  }
  function xn(_, e) {
    _.drawBuffersWEBGL(e);
  }
  function yn(_, e) {
    _.drawBuffers(e);
  }
  function hn(_, e, t, n, r, b) {
    _.drawElementsInstancedANGLE(e >>> 0, t, n >>> 0, r, b);
  }
  function vn(_, e, t, n, r, b) {
    _.drawElementsInstanced(e >>> 0, t, n >>> 0, r, b);
  }
  function Sn(_, e, t, n, r, b) {
    _.drawIndexed(e >>> 0, t >>> 0, n >>> 0, r, b >>> 0);
  }
  function In(_, e, t, n, r) {
    _.draw(e >>> 0, t >>> 0, n >>> 0, r >>> 0);
  }
  function Dn(_, e) {
    _.enableVertexAttribArray(e >>> 0);
  }
  function An(_, e) {
    _.enableVertexAttribArray(e >>> 0);
  }
  function Pn(_, e) {
    _.enable(e >>> 0);
  }
  function Mn(_, e) {
    _.enable(e >>> 0);
  }
  function Fn(_, e) {
    _.endQuery(e >>> 0);
  }
  function Tn(_) {
    _.end();
  }
  function Bn(_) {
    _.end();
  }
  function kn(_, e) {
    let t, n;
    try {
      t = _, n = e, console.error(d(_, e));
    } finally {
      f.__wbindgen_export3(t, n, 1);
    }
  }
  function Ln(_, e) {
    console.error(_, e);
  }
  function En(_) {
    console.error(_);
  }
  function Cn(_, e, t) {
    const n = _.fenceSync(e >>> 0, t >>> 0);
    return s(n) ? 0 : w(n);
  }
  function Rn(_, e) {
    return _.fetch(e);
  }
  function On(_) {
    return fetch(_);
  }
  function qn(_, e) {
    return _.finish(e);
  }
  function Gn(_) {
    _.finish();
  }
  function Vn(_) {
    return _.finish();
  }
  function Wn(_) {
    _.finish();
  }
  function Un(_) {
    _.flush();
  }
  function zn(_) {
    _.flush();
  }
  function jn() {
    return a(function(_) {
      _.focus();
    }, arguments);
  }
  function Kn(_, e, t, n, r) {
    _.framebufferRenderbuffer(e >>> 0, t >>> 0, n >>> 0, r);
  }
  function $n(_, e, t, n, r) {
    _.framebufferRenderbuffer(e >>> 0, t >>> 0, n >>> 0, r);
  }
  function Nn(_, e, t, n, r, b) {
    _.framebufferTexture2D(e >>> 0, t >>> 0, n >>> 0, r, b);
  }
  function Qn(_, e, t, n, r, b) {
    _.framebufferTexture2D(e >>> 0, t >>> 0, n >>> 0, r, b);
  }
  function Xn(_, e, t, n, r, b) {
    _.framebufferTextureLayer(e >>> 0, t >>> 0, n, r, b);
  }
  function Yn(_, e, t, n, r, b, c) {
    _.framebufferTextureMultiviewOVR(e >>> 0, t >>> 0, n, r, b, c);
  }
  function Hn(_, e) {
    _.frontFace(e >>> 0);
  }
  function Jn(_, e) {
    _.frontFace(e >>> 0);
  }
  function Zn(_) {
    const e = _.fullscreenElement;
    return s(e) ? 0 : w(e);
  }
  function _r(_, e, t, n) {
    _.getBufferSubData(e >>> 0, t, n);
  }
  function er(_) {
    return _.getCoalescedEvents();
  }
  function tr(_) {
    return _.getCoalescedEvents;
  }
  function nr() {
    return a(function(_, e) {
      const t = _.getComputedStyle(e);
      return s(t) ? 0 : w(t);
    }, arguments);
  }
  function rr() {
    return a(function(_, e, t) {
      const n = _.getContext(d(e, t));
      return s(n) ? 0 : w(n);
    }, arguments);
  }
  function br() {
    return a(function(_, e, t, n) {
      const r = _.getContext(d(e, t), n);
      return s(r) ? 0 : w(r);
    }, arguments);
  }
  function cr() {
    return a(function(_, e, t) {
      const n = _.getContext(d(e, t));
      return s(n) ? 0 : w(n);
    }, arguments);
  }
  function ar() {
    return a(function(_, e, t, n) {
      const r = _.getContext(d(e, t), n);
      return s(r) ? 0 : w(r);
    }, arguments);
  }
  function fr() {
    return a(function(_) {
      return _.getCurrentTexture();
    }, arguments);
  }
  function or(_, e, t) {
    const n = _.getElementById(d(e, t));
    return s(n) ? 0 : w(n);
  }
  function ur() {
    return a(function(_, e, t) {
      const n = _.getExtension(d(e, t));
      return s(n) ? 0 : w(n);
    }, arguments);
  }
  function dr() {
    return a(function(_, e, t) {
      return _.getIndexedParameter(e >>> 0, t >>> 0);
    }, arguments);
  }
  function ir() {
    return a(function(_, e, t) {
      return _.getMappedRange(e, t);
    }, arguments);
  }
  function gr(_, e) {
    return Object.getOwnPropertyDescriptor(_, e);
  }
  function sr() {
    return a(function(_, e) {
      return _.getParameter(e >>> 0);
    }, arguments);
  }
  function wr() {
    return a(function(_, e) {
      return _.getParameter(e >>> 0);
    }, arguments);
  }
  function lr(_) {
    const e = _.getPreferredCanvasFormat();
    return (D.indexOf(e) + 1 || 102) - 1;
  }
  function mr(_, e, t) {
    const n = e.getProgramInfoLog(t);
    var r = s(n) ? 0 : y(n, f.__wbindgen_export, f.__wbindgen_export2), b = p;
    g().setInt32((_ >>> 0) + 4, b, true), g().setInt32((_ >>> 0) + 0, r, true);
  }
  function pr(_, e, t) {
    const n = e.getProgramInfoLog(t);
    var r = s(n) ? 0 : y(n, f.__wbindgen_export, f.__wbindgen_export2), b = p;
    g().setInt32((_ >>> 0) + 4, b, true), g().setInt32((_ >>> 0) + 0, r, true);
  }
  function xr(_, e, t) {
    return _.getProgramParameter(e, t >>> 0);
  }
  function yr(_, e, t) {
    return _.getProgramParameter(e, t >>> 0);
  }
  function hr() {
    return a(function(_, e, t, n) {
      const r = e.getPropertyValue(d(t, n)), b = y(r, f.__wbindgen_export, f.__wbindgen_export2), c = p;
      g().setInt32((_ >>> 0) + 4, c, true), g().setInt32((_ >>> 0) + 0, b, true);
    }, arguments);
  }
  function vr(_, e, t) {
    return _.getQueryParameter(e, t >>> 0);
  }
  function Sr(_, e, t) {
    const n = e.getShaderInfoLog(t);
    var r = s(n) ? 0 : y(n, f.__wbindgen_export, f.__wbindgen_export2), b = p;
    g().setInt32((_ >>> 0) + 4, b, true), g().setInt32((_ >>> 0) + 0, r, true);
  }
  function Ir(_, e, t) {
    const n = e.getShaderInfoLog(t);
    var r = s(n) ? 0 : y(n, f.__wbindgen_export, f.__wbindgen_export2), b = p;
    g().setInt32((_ >>> 0) + 4, b, true), g().setInt32((_ >>> 0) + 0, r, true);
  }
  function Dr(_, e, t) {
    return _.getShaderParameter(e, t >>> 0);
  }
  function Ar(_, e, t) {
    return _.getShaderParameter(e, t >>> 0);
  }
  function Pr(_) {
    const e = _.getSupportedExtensions();
    return s(e) ? 0 : w(e);
  }
  function Mr(_) {
    const e = _.getSupportedProfiles();
    return s(e) ? 0 : w(e);
  }
  function Fr(_, e, t) {
    return _.getSyncParameter(e, t >>> 0);
  }
  function Tr(_, e, t, n) {
    return _.getUniformBlockIndex(e, d(t, n));
  }
  function Br(_, e, t, n) {
    const r = _.getUniformLocation(e, d(t, n));
    return s(r) ? 0 : w(r);
  }
  function kr(_, e, t, n) {
    const r = _.getUniformLocation(e, d(t, n));
    return s(r) ? 0 : w(r);
  }
  function Lr(_, e) {
    const t = _[e >>> 0];
    return s(t) ? 0 : w(t);
  }
  function Er() {
    return a(function(_, e) {
      return Reflect.get(_, e);
    }, arguments);
  }
  function Cr() {
    return a(function(_, e) {
      return Reflect.get(_, e);
    }, arguments);
  }
  function Rr(_, e) {
    return _[e >>> 0];
  }
  function Or(_, e) {
    return _[e >>> 0];
  }
  function qr(_) {
    return _.gpu;
  }
  function Gr() {
    return a(function(_, e) {
      return Reflect.has(_, e);
    }, arguments);
  }
  function Vr(_) {
    return _.headers;
  }
  function Wr(_) {
    return _.height;
  }
  function Ur(_, e, t) {
    return _.includes(e, t);
  }
  function zr(_) {
    console.info(_);
  }
  function jr(_) {
    return _.inlineSize;
  }
  function Kr(_) {
    let e;
    try {
      e = _ instanceof HTMLCanvasElement;
    } catch {
      e = false;
    }
    return e;
  }
  function $r(_) {
    let e;
    try {
      e = _ instanceof Response;
    } catch {
      e = false;
    }
    return e;
  }
  function Nr(_) {
    let e;
    try {
      e = _ instanceof WebGL2RenderingContext;
    } catch {
      e = false;
    }
    return e;
  }
  function Qr(_) {
    let e;
    try {
      e = _ instanceof Window;
    } catch {
      e = false;
    }
    return e;
  }
  function Xr() {
    return a(function(_, e, t) {
      _.invalidateFramebuffer(e >>> 0, t);
    }, arguments);
  }
  function Yr(_) {
    return _.isIntersecting;
  }
  function Hr(_, e) {
    return Object.is(_, e);
  }
  function Jr() {
    return Symbol.iterator;
  }
  function Zr(_, e) {
    const t = e.key, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
    g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
  }
  function _b(_, e) {
    const t = e.label, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
    g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
  }
  function eb(_) {
    return _.length;
  }
  function tb(_) {
    return _.length;
  }
  function nb(_, e) {
    _.linkProgram(e);
  }
  function rb(_, e) {
    _.linkProgram(e);
  }
  function bb(_) {
    return _.location;
  }
  function cb(_) {
    return _.location;
  }
  function ab(_) {
    console.log(_);
  }
  function fb(_, e, t, n) {
    return _.mapAsync(e >>> 0, t, n);
  }
  function ob() {
    return a(function(_, e, t) {
      const n = _.matchMedia(d(e, t));
      return s(n) ? 0 : w(n);
    }, arguments);
  }
  function ub(_) {
    return _.matches;
  }
  function db(_, e) {
    const t = e.media, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
    g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
  }
  function ib(_) {
    return _.metaKey;
  }
  function gb(_) {
    return _.metaKey;
  }
  function sb(_) {
    return _.movementX;
  }
  function wb(_) {
    return _.movementY;
  }
  function lb(_) {
    return _.navigator;
  }
  function mb(_) {
    return _.navigator;
  }
  function pb(_) {
    return new Uint8Array(_);
  }
  function xb() {
    return a(function() {
      return new Headers();
    }, arguments);
  }
  function yb() {
    return a(function(_, e) {
      return new OffscreenCanvas(_ >>> 0, e >>> 0);
    }, arguments);
  }
  function hb() {
    return new Array();
  }
  function vb() {
    return a(function() {
      return new MessageChannel();
    }, arguments);
  }
  function Sb() {
    return a(function() {
      return new AbortController();
    }, arguments);
  }
  function Ib() {
    return a(function(_) {
      return new IntersectionObserver(_);
    }, arguments);
  }
  function Db() {
    return new Error();
  }
  function Ab() {
    return a(function(_) {
      return new ResizeObserver(_);
    }, arguments);
  }
  function Pb() {
    return new Object();
  }
  function Mb() {
    return a(function(_, e) {
      return new Worker(d(_, e));
    }, arguments);
  }
  function Fb(_, e) {
    return new Uint8Array(T(_, e));
  }
  function Tb() {
    return new Object();
  }
  function Bb(_, e, t) {
    return new Uint8Array(_, e >>> 0, t >>> 0);
  }
  function kb() {
    return a(function(_, e, t) {
      return new Request(d(_, e), t);
    }, arguments);
  }
  function Lb() {
    return a(function(_, e) {
      return new Blob(_, e);
    }, arguments);
  }
  function Eb(_) {
    return _.next;
  }
  function Cb() {
    return a(function(_) {
      return _.next();
    }, arguments);
  }
  function Rb(_) {
    return _.now();
  }
  function Ob(_) {
    return _.now();
  }
  function qb(_, e) {
    _.observe(e);
  }
  function Gb(_, e) {
    _.observe(e);
  }
  function Vb(_, e, t) {
    _.observe(e, t);
  }
  function Wb(_) {
    return Array.of(_);
  }
  function Ub(_, e) {
    return Array.of(_, e);
  }
  function zb(_) {
    return _.offsetX;
  }
  function jb(_) {
    return _.offsetY;
  }
  function Kb(_) {
    return _.onSubmittedWorkDone();
  }
  function $b() {
    return a(function(_, e) {
      const t = e.origin, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
      g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
    }, arguments);
  }
  function Nb(_) {
    return _.performance;
  }
  function Qb(_) {
    return _.persisted;
  }
  function Xb(_, e, t) {
    _.pixelStorei(e >>> 0, t);
  }
  function Yb(_, e, t) {
    _.pixelStorei(e >>> 0, t);
  }
  function Hb(_) {
    _.play();
  }
  function Jb(_) {
    return _.pointerId;
  }
  function Zb(_, e) {
    const t = e.pointerType, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
    g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
  }
  function _c(_, e, t) {
    _.polygonOffset(e, t);
  }
  function ec(_, e, t) {
    _.polygonOffset(e, t);
  }
  function tc(_) {
    return _.port1;
  }
  function nc(_) {
    return _.port2;
  }
  function rc() {
    return a(function(_, e) {
      _.postMessage(e);
    }, arguments);
  }
  function bc() {
    return a(function(_, e, t) {
      _.postMessage(e, t);
    }, arguments);
  }
  function cc(_, e, t) {
    return _.postTask(e, t);
  }
  function ac(_) {
    return _.pressure;
  }
  function fc(_) {
    _.preventDefault();
  }
  function oc() {
    return ResizeObserverEntry.prototype;
  }
  function uc(_, e, t) {
    Uint8Array.prototype.set.call(T(_, e), t);
  }
  function dc(_, e) {
    return _.push(e);
  }
  function ic(_, e, t) {
    _.queryCounterEXT(e, t >>> 0);
  }
  function gc() {
    return a(function(_, e, t) {
      return _.querySelectorAll(d(e, t));
    }, arguments);
  }
  function sc() {
    return a(function(_, e, t) {
      const n = _.querySelector(d(e, t));
      return s(n) ? 0 : w(n);
    }, arguments);
  }
  function wc(_) {
    return _.queueMicrotask;
  }
  function lc(_) {
    queueMicrotask(_);
  }
  function mc(_, e) {
    _.queueMicrotask(e);
  }
  function pc(_) {
    return _.queue;
  }
  function xc(_, e) {
    _.readBuffer(e >>> 0);
  }
  function yc() {
    return a(function(_, e, t, n, r, b, c, o) {
      _.readPixels(e, t, n, r, b >>> 0, c >>> 0, o);
    }, arguments);
  }
  function hc() {
    return a(function(_, e, t, n, r, b, c, o) {
      _.readPixels(e, t, n, r, b >>> 0, c >>> 0, o);
    }, arguments);
  }
  function vc() {
    return a(function(_, e, t, n, r, b, c, o) {
      _.readPixels(e, t, n, r, b >>> 0, c >>> 0, o);
    }, arguments);
  }
  function Sc() {
    return a(function(_, e, t, n) {
      _.removeEventListener(d(e, t), n);
    }, arguments);
  }
  function Ic() {
    return a(function(_, e) {
      _.removeListener(e);
    }, arguments);
  }
  function Dc() {
    return a(function(_, e, t, n) {
      const r = e.removeProperty(d(t, n)), b = y(r, f.__wbindgen_export, f.__wbindgen_export2), c = p;
      g().setInt32((_ >>> 0) + 4, c, true), g().setInt32((_ >>> 0) + 0, b, true);
    }, arguments);
  }
  function Ac(_, e, t, n, r, b) {
    _.renderbufferStorageMultisample(e >>> 0, t, n >>> 0, r, b);
  }
  function Pc(_, e, t, n, r) {
    _.renderbufferStorage(e >>> 0, t >>> 0, n, r);
  }
  function Mc(_, e, t, n, r) {
    _.renderbufferStorage(e >>> 0, t >>> 0, n, r);
  }
  function Fc(_) {
    return _.repeat;
  }
  function Tc(_, e) {
    return _.requestAdapter(e);
  }
  function Bc() {
    return a(function(_, e) {
      return _.requestAnimationFrame(e);
    }, arguments);
  }
  function kc(_, e) {
    return _.requestDevice(e);
  }
  function Lc(_) {
    return _.requestFullscreen();
  }
  function Ec(_) {
    return _.requestFullscreen;
  }
  function Cc(_) {
    return _.requestIdleCallback;
  }
  function Rc() {
    return a(function(_, e) {
      return _.requestIdleCallback(e);
    }, arguments);
  }
  function Oc(_) {
    return Promise.resolve(_);
  }
  function qc() {
    return a(function(_, e) {
      URL.revokeObjectURL(d(_, e));
    }, arguments);
  }
  function Gc(_, e, t, n) {
    _.samplerParameterf(e, t >>> 0, n);
  }
  function Vc(_, e, t, n) {
    _.samplerParameteri(e, t >>> 0, n);
  }
  function Wc(_) {
    return _.scheduler;
  }
  function Uc(_) {
    return _.scheduler;
  }
  function zc(_, e, t, n, r) {
    _.scissor(e, t, n, r);
  }
  function jc(_, e, t, n, r) {
    _.scissor(e, t, n, r);
  }
  function Kc() {
    return a(function(_, e, t, n, r) {
      _.setAttribute(d(e, t), d(n, r));
    }, arguments);
  }
  function $c(_, e, t) {
    _.setBindGroup(e >>> 0, t);
  }
  function Nc(_, e, t) {
    _.setBindGroup(e >>> 0, t);
  }
  function Qc() {
    return a(function(_, e, t, n, r, b, c) {
      _.setBindGroup(e >>> 0, t, A(n, r), b, c >>> 0);
    }, arguments);
  }
  function Xc() {
    return a(function(_, e, t, n, r, b, c) {
      _.setBindGroup(e >>> 0, t, A(n, r), b, c >>> 0);
    }, arguments);
  }
  function Yc(_, e, t, n) {
    _.setIndexBuffer(e, z[t], n);
  }
  function Hc(_, e, t, n, r) {
    _.setIndexBuffer(e, z[t], n, r);
  }
  function Jc(_, e) {
    _.setPipeline(e);
  }
  function Zc(_, e) {
    _.setPipeline(e);
  }
  function _a() {
    return a(function(_, e) {
      _.setPointerCapture(e);
    }, arguments);
  }
  function ea() {
    return a(function(_, e, t, n, r) {
      _.setProperty(d(e, t), d(n, r));
    }, arguments);
  }
  function ta() {
    return a(function(_, e) {
      return _.setTimeout(e);
    }, arguments);
  }
  function na() {
    return a(function(_, e, t) {
      return _.setTimeout(e, t);
    }, arguments);
  }
  function ra(_, e, t, n, r) {
    _.setVertexBuffer(e >>> 0, t, n, r);
  }
  function ba(_, e, t, n) {
    _.setVertexBuffer(e >>> 0, t, n);
  }
  function ca(_, e, t) {
    _.set(e, t >>> 0);
  }
  function aa() {
    return a(function(_, e, t) {
      return Reflect.set(_, e, t);
    }, arguments);
  }
  function fa(_, e) {
    _.a = e;
  }
  function oa(_, e) {
    _.access = G0[e];
  }
  function ua(_, e) {
    _.addressModeU = W[e];
  }
  function da(_, e) {
    _.addressModeV = W[e];
  }
  function ia(_, e) {
    _.addressModeW = W[e];
  }
  function ga(_, e) {
    _.alpha = e;
  }
  function sa(_, e) {
    _.alphaMode = B0[e];
  }
  function wa(_, e) {
    _.alphaToCoverageEnabled = e !== 0;
  }
  function la(_, e) {
    _.arrayLayerCount = e >>> 0;
  }
  function ma(_, e) {
    _.arrayStride = e;
  }
  function pa(_, e) {
    _.aspect = J[e];
  }
  function xa(_, e) {
    _.aspect = J[e];
  }
  function ya(_, e, t) {
    _.attributes = S(e, t);
  }
  function ha(_, e) {
    _.b = e;
  }
  function va(_, e) {
    _.baseArrayLayer = e >>> 0;
  }
  function Sa(_, e) {
    _.baseMipLevel = e >>> 0;
  }
  function Ia(_, e) {
    _.beginningOfPassWriteIndex = e >>> 0;
  }
  function Da(_, e) {
    _.beginningOfPassWriteIndex = e >>> 0;
  }
  function Aa(_, e, t) {
    _.bindGroupLayouts = S(e, t);
  }
  function Pa(_, e) {
    _.binding = e >>> 0;
  }
  function Ma(_, e) {
    _.binding = e >>> 0;
  }
  function Fa(_, e) {
    _.blend = e;
  }
  function Ta(_, e) {
    _.body = e;
  }
  function Ba(_, e) {
    _.box = $0[e];
  }
  function ka(_, e) {
    _.buffer = e;
  }
  function La(_, e) {
    _.buffer = e;
  }
  function Ea(_, e, t) {
    _.buffers = S(e, t);
  }
  function Ca(_, e) {
    _.bytesPerRow = e >>> 0;
  }
  function Ra(_, e) {
    _.clearValue = e;
  }
  function Oa(_, e, t) {
    _.code = d(e, t);
  }
  function qa(_, e) {
    _.color = e;
  }
  function Ga(_, e, t) {
    _.colorAttachments = S(e, t);
  }
  function Va(_, e) {
    _.compare = U[e];
  }
  function Wa(_, e) {
    _.compare = U[e];
  }
  function Ua(_, e) {
    _.compute = e;
  }
  function za(_, e) {
    _.count = e >>> 0;
  }
  function ja(_, e) {
    _.credentials = j0[e];
  }
  function Ka(_, e) {
    _.cullMode = L0[e];
  }
  function $a(_, e) {
    _.defaultQueue = e;
  }
  function Na(_, e) {
    _.depthBias = e;
  }
  function Qa(_, e) {
    _.depthBiasClamp = e;
  }
  function Xa(_, e) {
    _.depthBiasSlopeScale = e;
  }
  function Ya(_, e) {
    _.depthClearValue = e;
  }
  function Ha(_, e) {
    _.depthCompare = U[e];
  }
  function Ja(_, e) {
    _.depthFailOp = K[e];
  }
  function Za(_, e) {
    _.depthLoadOp = j[e];
  }
  function _f(_, e) {
    _.depthOrArrayLayers = e >>> 0;
  }
  function ef(_, e) {
    _.depthReadOnly = e !== 0;
  }
  function tf(_, e) {
    _.depthSlice = e >>> 0;
  }
  function nf(_, e) {
    _.depthStencil = e;
  }
  function rf(_, e) {
    _.depthStencilAttachment = e;
  }
  function bf(_, e) {
    _.depthStoreOp = $[e];
  }
  function cf(_, e) {
    _.depthWriteEnabled = e !== 0;
  }
  function af(_, e) {
    _.device = e;
  }
  function ff(_, e) {
    _.dimension = N[e];
  }
  function of(_, e) {
    _.dimension = V0[e];
  }
  function uf(_, e) {
    _.dstFactor = Y[e];
  }
  function df(_, e) {
    _.endOfPassWriteIndex = e >>> 0;
  }
  function gf(_, e) {
    _.endOfPassWriteIndex = e >>> 0;
  }
  function sf(_, e, t) {
    _.entries = S(e, t);
  }
  function wf(_, e, t) {
    _.entries = S(e, t);
  }
  function lf(_, e, t) {
    _.entryPoint = d(e, t);
  }
  function mf(_, e, t) {
    _.entryPoint = d(e, t);
  }
  function pf(_, e, t) {
    _.entryPoint = d(e, t);
  }
  function xf(_, e) {
    _.externalTexture = e;
  }
  function yf(_, e) {
    _.failOp = K[e];
  }
  function hf(_, e) {
    _.format = D[e];
  }
  function vf(_, e) {
    _.format = D[e];
  }
  function Sf(_, e) {
    _.format = D[e];
  }
  function If(_, e) {
    _.format = D[e];
  }
  function Df(_, e) {
    _.format = D[e];
  }
  function Af(_, e) {
    _.format = D[e];
  }
  function Pf(_, e) {
    _.format = U0[e];
  }
  function Mf(_, e) {
    _.fragment = e;
  }
  function Ff(_, e) {
    _.frontFace = E0[e];
  }
  function Tf(_, e) {
    _.g = e;
  }
  function Bf(_, e) {
    _.hasDynamicOffset = e !== 0;
  }
  function kf(_, e) {
    _.headers = e;
  }
  function Lf(_, e) {
    _.height = e >>> 0;
  }
  function Ef(_, e) {
    _.height = e >>> 0;
  }
  function Cf(_, e) {
    _.height = e >>> 0;
  }
  function Rf(_, e, t) {
    _.label = d(e, t);
  }
  function Of(_, e, t) {
    _.label = d(e, t);
  }
  function qf(_, e, t) {
    _.label = d(e, t);
  }
  function Gf(_, e, t) {
    _.label = d(e, t);
  }
  function Vf(_, e, t) {
    _.label = d(e, t);
  }
  function Wf(_, e, t) {
    _.label = d(e, t);
  }
  function Uf(_, e, t) {
    _.label = d(e, t);
  }
  function zf(_, e, t) {
    _.label = d(e, t);
  }
  function jf(_, e, t) {
    _.label = d(e, t);
  }
  function Kf(_, e, t) {
    _.label = d(e, t);
  }
  function $f(_, e, t) {
    _.label = d(e, t);
  }
  function Nf(_, e, t) {
    _.label = d(e, t);
  }
  function Qf(_, e, t) {
    _.label = d(e, t);
  }
  function Xf(_, e, t) {
    _.label = d(e, t);
  }
  function Yf(_, e, t) {
    _.label = d(e, t);
  }
  function Hf(_, e, t) {
    _.label = d(e, t);
  }
  function Jf(_, e) {
    _.layout = e;
  }
  function Zf(_, e) {
    _.layout = e;
  }
  function _o(_, e) {
    _.layout = e;
  }
  function eo(_, e) {
    _.layout = X[e];
  }
  function to(_, e) {
    _.layout = X[e];
  }
  function no(_, e) {
    _.loadOp = j[e];
  }
  function ro(_, e) {
    _.lodMaxClamp = e;
  }
  function bo(_, e) {
    _.lodMinClamp = e;
  }
  function co(_, e) {
    _.magFilter = H[e];
  }
  function ao(_, e) {
    _.mappedAtCreation = e !== 0;
  }
  function fo(_, e) {
    _.mask = e >>> 0;
  }
  function oo(_, e) {
    _.maxAnisotropy = e;
  }
  function uo(_, e, t) {
    _.method = d(e, t);
  }
  function io(_, e) {
    _.minBindingSize = e;
  }
  function go(_, e) {
    _.minFilter = H[e];
  }
  function so(_, e) {
    _.mipLevelCount = e >>> 0;
  }
  function wo(_, e) {
    _.mipLevelCount = e >>> 0;
  }
  function lo(_, e) {
    _.mipLevel = e >>> 0;
  }
  function mo(_, e) {
    _.mipmapFilter = C0[e];
  }
  function po(_, e) {
    _.mode = K0[e];
  }
  function xo(_, e) {
    _.mode = k0[e];
  }
  function yo(_, e) {
    _.module = e;
  }
  function ho(_, e) {
    _.module = e;
  }
  function vo(_, e) {
    _.module = e;
  }
  function So(_, e) {
    _.multisample = e;
  }
  function Io(_, e) {
    _.multisampled = e !== 0;
  }
  function Do(_, e) {
    _.offset = e;
  }
  function Ao(_, e) {
    _.offset = e;
  }
  function Po(_, e) {
    _.offset = e;
  }
  function Mo(_, e) {
    _.onmessage = e;
  }
  function Fo(_, e) {
    _.operation = F0[e];
  }
  function To(_, e) {
    _.origin = e;
  }
  function Bo(_, e) {
    _.passOp = K[e];
  }
  function ko(_, e) {
    _.powerPreference = R0[e];
  }
  function Lo(_, e) {
    _.primitive = e;
  }
  function Eo(_, e) {
    _.querySet = e;
  }
  function Co(_, e) {
    _.querySet = e;
  }
  function Ro(_, e) {
    _.r = e;
  }
  function Oo(_, e, t) {
    _.requiredFeatures = S(e, t);
  }
  function qo(_, e) {
    _.requiredLimits = e;
  }
  function Go(_, e) {
    _.resolveTarget = e;
  }
  function Vo(_, e) {
    _.resource = e;
  }
  function Wo(_, e) {
    _.resource = e;
  }
  function Uo(_, e) {
    _.resource = e;
  }
  function zo(_, e) {
    _.resource = e;
  }
  function jo(_, e) {
    _.rowsPerImage = e >>> 0;
  }
  function Ko(_, e) {
    _.sampleCount = e >>> 0;
  }
  function $o(_, e) {
    _.sampleType = W0[e];
  }
  function No(_, e) {
    _.sampler = e;
  }
  function Qo(_, e) {
    _.shaderLocation = e >>> 0;
  }
  function Xo(_, e) {
    _.signal = e;
  }
  function Yo(_, e) {
    _.size = e;
  }
  function Ho(_, e) {
    _.size = e;
  }
  function Jo(_, e) {
    _.size = e;
  }
  function Zo(_, e) {
    _.srcFactor = Y[e];
  }
  function _u(_, e) {
    _.stencilBack = e;
  }
  function eu(_, e) {
    _.stencilClearValue = e >>> 0;
  }
  function tu(_, e) {
    _.stencilFront = e;
  }
  function nu(_, e) {
    _.stencilLoadOp = j[e];
  }
  function ru(_, e) {
    _.stencilReadMask = e >>> 0;
  }
  function bu(_, e) {
    _.stencilReadOnly = e !== 0;
  }
  function cu(_, e) {
    _.stencilStoreOp = $[e];
  }
  function au(_, e) {
    _.stencilWriteMask = e >>> 0;
  }
  function fu(_, e) {
    _.stepMode = z0[e];
  }
  function ou(_, e) {
    _.storageTexture = e;
  }
  function uu(_, e) {
    _.storeOp = $[e];
  }
  function du(_, e) {
    _.stripIndexFormat = z[e];
  }
  function iu(_, e, t) {
    _.swizzle = d(e, t);
  }
  function gu(_, e, t) {
    _.targets = S(e, t);
  }
  function su(_, e) {
    _.texture = e;
  }
  function wu(_, e) {
    _.texture = e;
  }
  function lu(_, e) {
    _.timestampWrites = e;
  }
  function mu(_, e) {
    _.timestampWrites = e;
  }
  function pu(_, e) {
    _.toneMapping = e;
  }
  function xu(_, e) {
    _.topology = O0[e];
  }
  function yu(_, e) {
    _.type = q0[e];
  }
  function hu(_, e, t) {
    _.type = d(e, t);
  }
  function vu(_, e) {
    _.type = T0[e];
  }
  function Su(_, e) {
    _.unclippedDepth = e !== 0;
  }
  function Iu(_, e) {
    _.usage = e >>> 0;
  }
  function Du(_, e) {
    _.usage = e >>> 0;
  }
  function Au(_, e) {
    _.usage = e >>> 0;
  }
  function Pu(_, e) {
    _.usage = e >>> 0;
  }
  function Mu(_, e) {
    _.vertex = e;
  }
  function Fu(_, e) {
    _.viewDimension = N[e];
  }
  function Tu(_, e) {
    _.viewDimension = N[e];
  }
  function Bu(_, e, t) {
    _.viewFormats = S(e, t);
  }
  function ku(_, e, t) {
    _.viewFormats = S(e, t);
  }
  function Lu(_, e) {
    _.view = e;
  }
  function Eu(_, e) {
    _.view = e;
  }
  function Cu(_, e) {
    _.visibility = e >>> 0;
  }
  function Ru(_, e) {
    _.width = e >>> 0;
  }
  function Ou(_, e) {
    _.width = e >>> 0;
  }
  function qu(_, e) {
    _.width = e >>> 0;
  }
  function Gu(_, e) {
    _.writeMask = e >>> 0;
  }
  function Vu(_, e) {
    _.x = e >>> 0;
  }
  function Wu(_, e) {
    _.y = e >>> 0;
  }
  function Uu(_, e) {
    _.z = e >>> 0;
  }
  function zu(_, e, t, n) {
    _.shaderSource(e, d(t, n));
  }
  function ju(_, e, t, n) {
    _.shaderSource(e, d(t, n));
  }
  function Ku(_) {
    return _.shiftKey;
  }
  function $u(_) {
    return _.shiftKey;
  }
  function Nu(_) {
    return _.signal;
  }
  function Qu(_, e) {
    const t = e.stack, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
    g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
  }
  function Xu(_) {
    _.start();
  }
  function Yu() {
    const _ = typeof globalThis > "u" ? void 0 : globalThis;
    return s(_) ? 0 : w(_);
  }
  function Hu() {
    const _ = typeof global > "u" ? void 0 : global;
    return s(_) ? 0 : w(_);
  }
  function Ju() {
    const _ = typeof self > "u" ? void 0 : self;
    return s(_) ? 0 : w(_);
  }
  function Zu() {
    const _ = typeof window > "u" ? void 0 : window;
    return s(_) ? 0 : w(_);
  }
  function _d(_) {
    return _.status;
  }
  function ed(_, e, t, n, r) {
    _.stencilFuncSeparate(e >>> 0, t >>> 0, n, r >>> 0);
  }
  function td(_, e, t, n, r) {
    _.stencilFuncSeparate(e >>> 0, t >>> 0, n, r >>> 0);
  }
  function nd(_, e, t) {
    _.stencilMaskSeparate(e >>> 0, t >>> 0);
  }
  function rd(_, e, t) {
    _.stencilMaskSeparate(e >>> 0, t >>> 0);
  }
  function bd(_, e) {
    _.stencilMask(e >>> 0);
  }
  function cd(_, e) {
    _.stencilMask(e >>> 0);
  }
  function ad(_, e, t, n, r) {
    _.stencilOpSeparate(e >>> 0, t >>> 0, n >>> 0, r >>> 0);
  }
  function fd(_, e, t, n, r) {
    _.stencilOpSeparate(e >>> 0, t >>> 0, n >>> 0, r >>> 0);
  }
  function od() {
    return a(function(_) {
      return JSON.stringify(_);
    }, arguments);
  }
  function ud(_) {
    return _.style;
  }
  function dd(_, e, t) {
    _.submit(S(e, t));
  }
  function id() {
    return a(function(_, e, t, n, r, b, c, o, u, i) {
      _.texImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, i);
    }, arguments);
  }
  function gd() {
    return a(function(_, e, t, n, r, b, c, o, u, i) {
      _.texImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, i);
    }, arguments);
  }
  function sd() {
    return a(function(_, e, t, n, r, b, c, o, u, i) {
      _.texImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, i);
    }, arguments);
  }
  function wd() {
    return a(function(_, e, t, n, r, b, c, o, u, i, m) {
      _.texImage3D(e >>> 0, t, n, r, b, c, o, u >>> 0, i >>> 0, m);
    }, arguments);
  }
  function ld() {
    return a(function(_, e, t, n, r, b, c, o, u, i, m) {
      _.texImage3D(e >>> 0, t, n, r, b, c, o, u >>> 0, i >>> 0, m);
    }, arguments);
  }
  function md(_, e, t, n) {
    _.texParameteri(e >>> 0, t >>> 0, n);
  }
  function pd(_, e, t, n) {
    _.texParameteri(e >>> 0, t >>> 0, n);
  }
  function xd(_, e, t, n, r, b) {
    _.texStorage2D(e >>> 0, t, n >>> 0, r, b);
  }
  function yd(_, e, t, n, r, b, c) {
    _.texStorage3D(e >>> 0, t, n >>> 0, r, b, c);
  }
  function hd() {
    return a(function(_, e, t, n, r, b, c, o, u, i) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, i);
    }, arguments);
  }
  function vd() {
    return a(function(_, e, t, n, r, b, c, o, u, i) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, i);
    }, arguments);
  }
  function Sd() {
    return a(function(_, e, t, n, r, b, c, o, u, i) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, i);
    }, arguments);
  }
  function Id() {
    return a(function(_, e, t, n, r, b, c, o, u, i) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, i);
    }, arguments);
  }
  function Dd() {
    return a(function(_, e, t, n, r, b, c, o, u, i) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, i);
    }, arguments);
  }
  function Ad() {
    return a(function(_, e, t, n, r, b, c, o, u, i) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, i);
    }, arguments);
  }
  function Pd() {
    return a(function(_, e, t, n, r, b, c, o, u, i) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, i);
    }, arguments);
  }
  function Md() {
    return a(function(_, e, t, n, r, b, c, o, u, i) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, i);
    }, arguments);
  }
  function Fd() {
    return a(function(_, e, t, n, r, b, c, o, u, i) {
      _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, i);
    }, arguments);
  }
  function Td() {
    return a(function(_, e, t, n, r, b, c, o, u, i, m, h) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, i >>> 0, m >>> 0, h);
    }, arguments);
  }
  function Bd() {
    return a(function(_, e, t, n, r, b, c, o, u, i, m, h) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, i >>> 0, m >>> 0, h);
    }, arguments);
  }
  function kd() {
    return a(function(_, e, t, n, r, b, c, o, u, i, m, h) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, i >>> 0, m >>> 0, h);
    }, arguments);
  }
  function Ld() {
    return a(function(_, e, t, n, r, b, c, o, u, i, m, h) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, i >>> 0, m >>> 0, h);
    }, arguments);
  }
  function Ed() {
    return a(function(_, e, t, n, r, b, c, o, u, i, m, h) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, i >>> 0, m >>> 0, h);
    }, arguments);
  }
  function Cd() {
    return a(function(_, e, t, n, r, b, c, o, u, i, m, h) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, i >>> 0, m >>> 0, h);
    }, arguments);
  }
  function Rd() {
    return a(function(_, e, t, n, r, b, c, o, u, i, m, h) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, i >>> 0, m >>> 0, h);
    }, arguments);
  }
  function Od() {
    return a(function(_, e, t, n, r, b, c, o, u, i, m, h) {
      _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, i >>> 0, m >>> 0, h);
    }, arguments);
  }
  function qd() {
    return a(function(_) {
      return _.text();
    }, arguments);
  }
  function Gd(_, e, t) {
    return _.then(e, t);
  }
  function Vd(_, e) {
    return _.then(e);
  }
  function Wd(_) {
    _.unconfigure();
  }
  function Ud(_, e, t) {
    _.uniform1f(e, t);
  }
  function zd(_, e, t) {
    _.uniform1f(e, t);
  }
  function jd(_, e, t) {
    _.uniform1i(e, t);
  }
  function Kd(_, e, t) {
    _.uniform1i(e, t);
  }
  function $d(_, e, t) {
    _.uniform1ui(e, t >>> 0);
  }
  function Nd(_, e, t, n) {
    _.uniform2fv(e, x(t, n));
  }
  function Qd(_, e, t, n) {
    _.uniform2fv(e, x(t, n));
  }
  function Xd(_, e, t, n) {
    _.uniform2iv(e, I(t, n));
  }
  function Yd(_, e, t, n) {
    _.uniform2iv(e, I(t, n));
  }
  function Hd(_, e, t, n) {
    _.uniform2uiv(e, A(t, n));
  }
  function Jd(_, e, t, n) {
    _.uniform3fv(e, x(t, n));
  }
  function Zd(_, e, t, n) {
    _.uniform3fv(e, x(t, n));
  }
  function _i(_, e, t, n) {
    _.uniform3iv(e, I(t, n));
  }
  function ei(_, e, t, n) {
    _.uniform3iv(e, I(t, n));
  }
  function ti(_, e, t, n) {
    _.uniform3uiv(e, A(t, n));
  }
  function ni(_, e, t, n, r, b) {
    _.uniform4f(e, t, n, r, b);
  }
  function ri(_, e, t, n, r, b) {
    _.uniform4f(e, t, n, r, b);
  }
  function bi(_, e, t, n) {
    _.uniform4fv(e, x(t, n));
  }
  function ci(_, e, t, n) {
    _.uniform4fv(e, x(t, n));
  }
  function ai(_, e, t, n) {
    _.uniform4iv(e, I(t, n));
  }
  function fi(_, e, t, n) {
    _.uniform4iv(e, I(t, n));
  }
  function oi(_, e, t, n) {
    _.uniform4uiv(e, A(t, n));
  }
  function ui(_, e, t, n) {
    _.uniformBlockBinding(e, t >>> 0, n >>> 0);
  }
  function di(_, e, t, n, r) {
    _.uniformMatrix2fv(e, t !== 0, x(n, r));
  }
  function ii(_, e, t, n, r) {
    _.uniformMatrix2fv(e, t !== 0, x(n, r));
  }
  function gi(_, e, t, n, r) {
    _.uniformMatrix2x3fv(e, t !== 0, x(n, r));
  }
  function si(_, e, t, n, r) {
    _.uniformMatrix2x4fv(e, t !== 0, x(n, r));
  }
  function wi(_, e, t, n, r) {
    _.uniformMatrix3fv(e, t !== 0, x(n, r));
  }
  function li(_, e, t, n, r) {
    _.uniformMatrix3fv(e, t !== 0, x(n, r));
  }
  function mi(_, e, t, n, r) {
    _.uniformMatrix3x2fv(e, t !== 0, x(n, r));
  }
  function pi(_, e, t, n, r) {
    _.uniformMatrix3x4fv(e, t !== 0, x(n, r));
  }
  function xi(_, e, t, n, r) {
    _.uniformMatrix4fv(e, t !== 0, x(n, r));
  }
  function yi(_, e, t, n, r) {
    _.uniformMatrix4fv(e, t !== 0, x(n, r));
  }
  function hi(_, e, t, n, r) {
    _.uniformMatrix4x2fv(e, t !== 0, x(n, r));
  }
  function vi(_, e, t, n, r) {
    _.uniformMatrix4x3fv(e, t !== 0, x(n, r));
  }
  function Si(_) {
    _.unmap();
  }
  function Ii(_, e) {
    _.unobserve(e);
  }
  function Di(_, e) {
    const t = e.url, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
    g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
  }
  function Ai(_, e) {
    _.useProgram(e);
  }
  function Pi(_, e) {
    _.useProgram(e);
  }
  function Mi(_) {
    const e = _.userAgentData;
    return s(e) ? 0 : w(e);
  }
  function Fi() {
    return a(function(_, e) {
      const t = e.userAgent, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
      g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
    }, arguments);
  }
  function Ti(_) {
    return _.value;
  }
  function Bi(_, e, t) {
    _.vertexAttribDivisorANGLE(e >>> 0, t >>> 0);
  }
  function ki(_, e, t) {
    _.vertexAttribDivisor(e >>> 0, t >>> 0);
  }
  function Li(_, e, t, n, r, b) {
    _.vertexAttribIPointer(e >>> 0, t, n >>> 0, r, b);
  }
  function Ei(_, e, t, n, r, b, c) {
    _.vertexAttribPointer(e >>> 0, t, n >>> 0, r !== 0, b, c);
  }
  function Ci(_, e, t, n, r, b, c) {
    _.vertexAttribPointer(e >>> 0, t, n >>> 0, r !== 0, b, c);
  }
  function Ri(_, e, t, n, r) {
    _.viewport(e, t, n, r);
  }
  function Oi(_, e, t, n, r) {
    _.viewport(e, t, n, r);
  }
  function qi(_) {
    const e = _.visibilityState;
    return (N0.indexOf(e) + 1 || 3) - 1;
  }
  function Gi(_) {
    console.warn(_);
  }
  function Vi(_) {
    const e = _.webkitFullscreenElement;
    return s(e) ? 0 : w(e);
  }
  function Wi(_) {
    _.webkitRequestFullscreen();
  }
  function Ui(_) {
    return _.width;
  }
  function zi() {
    return a(function(_, e, t, n, r, b, c) {
      _.writeBuffer(e, t, T(n, r), b, c);
    }, arguments);
  }
  function ji() {
    return a(function(_, e, t, n, r, b) {
      _.writeTexture(e, T(t, n), r, b);
    }, arguments);
  }
  function Ki(_, e) {
    return v(_, e, l0);
  }
  function $i(_, e) {
    return v(_, e, D0);
  }
  function Ni(_, e) {
    return v(_, e, I0);
  }
  function Qi(_, e) {
    return v(_, e, m0);
  }
  function Xi(_, e) {
    return v(_, e, p0);
  }
  function Yi(_, e) {
    return v(_, e, x0);
  }
  function Hi(_, e) {
    return v(_, e, A0);
  }
  function Ji(_, e) {
    return v(_, e, y0);
  }
  function Zi(_, e) {
    return v(_, e, h0);
  }
  function _0(_, e) {
    return v(_, e, v0);
  }
  function e0(_, e) {
    return v(_, e, S0);
  }
  function t0(_, e) {
    return v(_, e, P0);
  }
  function n0(_, e) {
    return v(_, e, M0);
  }
  function r0(_, e) {
    return v(_, e, w0);
  }
  function b0(_) {
    return _;
  }
  function c0(_, e) {
    return x(_, e);
  }
  function a0(_, e) {
    return Q0(_, e);
  }
  function f0(_, e) {
    return I(_, e);
  }
  function o0(_, e) {
    return X0(_, e);
  }
  function u0(_, e) {
    return Y0(_, e);
  }
  function d0(_, e) {
    return A(_, e);
  }
  function i0(_, e) {
    return T(_, e);
  }
  function g0(_, e) {
    return d(_, e);
  }
  function s0() {
    const _ = f.__wbindgen_externrefs;
    _.set(0, void 0), _.set(1024, void 0), _.set(1025, null), _.set(1026, true), _.set(1027, false);
  }
  function w0(_, e) {
    f.__wasm_bindgen_func_elem_3635(_, e);
  }
  function l0(_, e, t) {
    f.__wasm_bindgen_func_elem_3636(_, e, t);
  }
  function m0(_, e, t) {
    f.__wasm_bindgen_func_elem_3636_4(_, e, t);
  }
  function p0(_, e, t) {
    f.__wasm_bindgen_func_elem_3636_5(_, e, t);
  }
  function x0(_, e, t) {
    f.__wasm_bindgen_func_elem_3636_6(_, e, t);
  }
  function y0(_, e, t) {
    f.__wasm_bindgen_func_elem_3636_8(_, e, t);
  }
  function h0(_, e, t) {
    f.__wasm_bindgen_func_elem_3636_9(_, e, t);
  }
  function v0(_, e, t) {
    f.__wasm_bindgen_func_elem_3636_10(_, e, t);
  }
  function S0(_, e, t) {
    f.__wasm_bindgen_func_elem_3636_11(_, e, t);
  }
  function I0(_, e, t, n) {
    f.__wasm_bindgen_func_elem_3637(_, e, t, n);
  }
  function D0(_, e, t) {
    try {
      const b = f.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      f.__wasm_bindgen_func_elem_11775(b, _, e, t);
      var n = g().getInt32(b + 0, true), r = g().getInt32(b + 4, true);
      if (r) throw G(n);
    } finally {
      f.__wbindgen_add_to_stack_pointer(16);
    }
  }
  function A0(_, e, t) {
    try {
      const b = f.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      f.__wasm_bindgen_func_elem_3892(b, _, e, t);
      var n = g().getInt32(b + 0, true), r = g().getInt32(b + 4, true);
      if (r) throw G(n);
    } finally {
      f.__wbindgen_add_to_stack_pointer(16);
    }
  }
  function P0(_, e, t) {
    try {
      const b = f.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      f.__wasm_bindgen_func_elem_3892_12(b, _, e, t);
      var n = g().getInt32(b + 0, true), r = g().getInt32(b + 4, true);
      if (r) throw G(n);
    } finally {
      f.__wbindgen_add_to_stack_pointer(16);
    }
  }
  function M0(_, e, t) {
    try {
      const b = f.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      f.__wasm_bindgen_func_elem_3892_13(b, _, e, t);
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
  ], X = [
    "auto"
  ], Y = [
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
  ], F0 = [
    "add",
    "subtract",
    "reverse-subtract",
    "min",
    "max"
  ], T0 = [
    "uniform",
    "storage",
    "read-only-storage"
  ], B0 = [
    "opaque",
    "premultiplied"
  ], k0 = [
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
  ], L0 = [
    "none",
    "front",
    "back"
  ], H = [
    "nearest",
    "linear"
  ], E0 = [
    "ccw",
    "cw"
  ], z = [
    "uint16",
    "uint32"
  ], j = [
    "load",
    "clear"
  ], C0 = [
    "nearest",
    "linear"
  ], R0 = [
    "low-power",
    "high-performance"
  ], O0 = [
    "point-list",
    "line-list",
    "line-strip",
    "triangle-list",
    "triangle-strip"
  ], q0 = [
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
  ], G0 = [
    "write-only",
    "read-only",
    "read-write"
  ], $ = [
    "store",
    "discard"
  ], J = [
    "all",
    "stencil-only",
    "depth-only"
  ], V0 = [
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
  ], W0 = [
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
  ], U0 = [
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
  ], z0 = [
    "vertex",
    "instance"
  ], j0 = [
    "omit",
    "same-origin",
    "include"
  ], K0 = [
    "same-origin",
    "no-cors",
    "cors",
    "navigate"
  ], $0 = [
    "border-box",
    "content-box",
    "device-pixel-content-box"
  ], N0 = [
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
  function Z(_) {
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
        if (Array.isArray(_)) return "[" + Array.from(_, Z).join(", ") + "]";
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
    return _ = _ >>> 0, H0().subarray(_ / 4, _ / 4 + e);
  }
  function Q0(_, e) {
    return _ = _ >>> 0, J0().subarray(_ / 2, _ / 2 + e);
  }
  function I(_, e) {
    return _ = _ >>> 0, Z0().subarray(_ / 4, _ / 4 + e);
  }
  function X0(_, e) {
    return _ = _ >>> 0, _g().subarray(_ / 1, _ / 1 + e);
  }
  function S(_, e) {
    _ = _ >>> 0;
    const t = g(), n = [];
    for (let r = _; r < _ + 4 * e; r += 4) n.push(f.__wbindgen_externrefs.get(t.getUint32(r, true)));
    return n;
  }
  function Y0(_, e) {
    return _ = _ >>> 0, eg().subarray(_ / 2, _ / 2 + e);
  }
  function A(_, e) {
    return _ = _ >>> 0, tg().subarray(_ / 4, _ / 4 + e);
  }
  function T(_, e) {
    return _ = _ >>> 0, M().subarray(_ / 1, _ / 1 + e);
  }
  let P = null;
  function g() {
    return (P === null || P.buffer.detached === true || P.buffer.detached === void 0 && P.buffer !== f.memory.buffer) && (P = new DataView(f.memory.buffer)), P;
  }
  let B = null;
  function H0() {
    return (B === null || B.byteLength === 0) && (B = new Float32Array(f.memory.buffer)), B;
  }
  let k = null;
  function J0() {
    return (k === null || k.byteLength === 0) && (k = new Int16Array(f.memory.buffer)), k;
  }
  let L = null;
  function Z0() {
    return (L === null || L.byteLength === 0) && (L = new Int32Array(f.memory.buffer)), L;
  }
  let E = null;
  function _g() {
    return (E === null || E.byteLength === 0) && (E = new Int8Array(f.memory.buffer)), E;
  }
  function d(_, e) {
    return _ = _ >>> 0, rg(M().subarray(_, _ + e));
  }
  let C = null;
  function eg() {
    return (C === null || C.byteLength === 0) && (C = new Uint16Array(f.memory.buffer)), C;
  }
  let R = null;
  function tg() {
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
  const ng = 2146435072;
  let V = 0;
  function rg(_) {
    return V += _.length, V >= ng && (q = new TextDecoder("utf-8", {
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
  function bg(_) {
    f = _;
  }
  URL = globalThis.URL;
  const l = await e_({
    "./demo_bg.js": {
      __wbg_next_af5ac6a08bb0a717: Cb,
      __wbg_done_57e08d0be6e30c02: sn,
      __wbg_value_e0f328965e184931: Ti,
      __wbg_then_656f253a5dd7d8ea: Gd,
      __wbg_new_bb74001155cb8ca8: Db,
      __wbg_stack_575c4e0918581b9c: Qu,
      __wbg_error_757e9472f8410341: kn,
      __wbg_fetch_fda7bc27c982b1f3: On,
      __wbg_userAgentData_0148e444c4b01dac: Mi,
      __wbg_brands_2780bfb7d7c2c92d: fe,
      __wbg_length_b03a0fabb109b1e9: tb,
      __wbg_get_unchecked_e6325ad374eff861: Or,
      __wbg_brand_f6daadda82638256: ae,
      __wbg_get_d7176cfb76d71114: Rr,
      __wbg_cancel_65f38182e2eeac5c: ye,
      __wbg_requestFullscreen_93781fd09368f2da: Ec,
      __wbg_requestFullscreen_3f16e43f398ce624: Lc,
      __wbg_webkitFullscreenElement_764e8753a8a542d7: Vi,
      __wbg_webkitRequestFullscreen_c4ec4df7be373ffd: Wi,
      __wbg_getCoalescedEvents_3744f7436b47befb: tr,
      __wbg_scheduler_dfe8fec13ee211e7: Wc,
      __wbg_requestIdleCallback_9a533647a3cd774f: Cc,
      __wbg_offsetX_33cc94e6aa2a69cf: zb,
      __wbg_offsetY_0d764c86f554a605: jb,
      __wbg_prototype_8e722a92fa7fa7ae: oc,
      __wbg_push_c9f4893fc209f768: dc,
      __wbg_catch_fd4c7ea14fde9d83: he,
      __wbg_scheduler_ff2cc7a0c49a1152: Uc,
      __wbg_animate_8f41e2f47c7d04ab: D_,
      __wbg_play_3997a1be51d27925: Hb,
      __wbg_Window_0a3317a0ead8de46: n_,
      __wbg_postTask_e2439afddcdfbb55: cc,
      __wbg_getOwnPropertyDescriptor_91249f9236d5b666: gr,
      __wbg_performance_7e4e4494fdc9d07a: Nb,
      __wbg_now_e7c6795a7f81e10f: Ob,
      __wbg_set_dst_factor_342de52a23947801: uf,
      __wbg_set_operation_db4a536bc52f6dae: Fo,
      __wbg_set_src_factor_8d9aaf6b8f9272ee: Zo,
      __wbg_set_texture_cb63e74fbc1881b2: wu,
      __wbg_set_mip_level_db088ef5b22ed2c3: lo,
      __wbg_set_x_e1dd17c522389a59: Vu,
      __wbg_set_y_3d6c599a88a9d48b: Wu,
      __wbg_set_z_44dae2609d70b666: Uu,
      __wbg_set_origin_gpu_origin_3d_dict_097019584e936064: To,
      __wbg_set_aspect_537204792f1b8363: pa,
      __wbg_Window_2eea0e8c11667edf: r_,
      __wbg_gpu_d3192d6ec3a8dfb0: qr,
      __wbg_WorkerGlobalScope_3c7dac1200510f9e: b_,
      __wbg_set_a_c10584fce6626ad0: fa,
      __wbg_set_b_a82811c292445be8: ha,
      __wbg_set_g_3cd552413d0102bd: Tf,
      __wbg_set_r_60e468c45c11fe98: Ro,
      __wbg_queue_2fe18f51dae24ad8: pc,
      __wbg_set_power_preference_5c924792c0b7d1a5: ko,
      __wbg_requestAdapter_585159593620fb46: Tc,
      __wbg_new_typed_6b60b99917da27d6: Tb,
      __wbg_set_required_limits_e2c075dba989e66d: qo,
      __wbg_set_required_features_c44faf98b88d8c08: Oo,
      __wbg_set_label_57f38231237c863c: zf,
      __wbg_set_label_496e885ab069e462: Vf,
      __wbg_set_default_queue_36841423ab02cc9c: $a,
      __wbg_requestDevice_e45d8656c8ce010d: kc,
      __wbg_set_color_attachments_04ae6872abb7067a: Ga,
      __wbg_set_label_31c19a3edc4c1ffc: Gf,
      __wbg_set_view_gpu_texture_view_2d1c9764e64335da: Lu,
      __wbg_set_depth_clear_value_5ddc7445f95b1e8c: Ya,
      __wbg_set_depth_load_op_cd9399b2a1aeb27f: Za,
      __wbg_set_depth_store_op_4b18cf06aca55f0d: bf,
      __wbg_set_depth_read_only_8e101643b4dc6800: ef,
      __wbg_set_stencil_clear_value_46dba0a9445d0b04: eu,
      __wbg_set_stencil_load_op_79497f0241045cfd: nu,
      __wbg_set_stencil_store_op_6c546a97e2c32943: cu,
      __wbg_set_stencil_read_only_fa00b471cdfbdf2c: bu,
      __wbg_set_depth_stencil_attachment_b5435d602eae5c49: rf,
      __wbg_set_query_set_492cb67282ac7efd: Eo,
      __wbg_set_beginning_of_pass_write_index_5760dd556c807a29: Ia,
      __wbg_set_end_of_pass_write_index_38547bb3bf00561d: gf,
      __wbg_set_timestamp_writes_8e405402c9aa6a30: mu,
      __wbg_beginRenderPass_42a259ff4e5eca67: L_,
      __wbg_set_label_28b02734f1f03ead: Of,
      __wbg_set_query_set_ecc6d618eba8d470: Co,
      __wbg_set_beginning_of_pass_write_index_edbd356340a505b2: Da,
      __wbg_set_end_of_pass_write_index_0dd598186753cc51: df,
      __wbg_set_timestamp_writes_0e7636ef4635ad55: lu,
      __wbg_beginComputePass_217b869c92423fd3: B_,
      __wbg_set_width_dd4c83e1ef206e79: Ou,
      __wbg_set_height_3ca3c1399affb821: Lf,
      __wbg_set_depth_or_array_layers_11191d450172560c: _f,
      __wbg_label_41404e58f675de82: _b,
      __wbg_set_label_7f5e4047ed2f8586: Nf,
      __wbg_finish_19a97d34cce03dd8: qn,
      __wbg_finish_8642c0ffd4348612: Vn,
      __wbg_setPipeline_03892baf5dd74a5d: Jc,
      __wbg_setBindGroup_cf21e26b898ea560: Xc,
      __wbg_setBindGroup_88b7fb085437fb4e: Nc,
      __wbg_dispatchWorkgroups_cc6e45e0753d875d: dn,
      __wbg_end_aca75d4ac2b04bad: Tn,
      __wbg_drawIndexed_98ceae7826d3cf38: Sn,
      __wbg_setPipeline_6d973f4b18cd7b1d: Zc,
      __wbg_setBindGroup_a49c15c4441b469a: Qc,
      __wbg_setBindGroup_1c631d224e86f4ff: $c,
      __wbg_setIndexBuffer_ca6593b4735d4af1: Hc,
      __wbg_setIndexBuffer_c1fc7334b72a9a91: Yc,
      __wbg_setVertexBuffer_cde9ec4cabcf11bd: ba,
      __wbg_setVertexBuffer_6986cd9a499052ce: ra,
      __wbg_draw_1fec30819b27edeb: In,
      __wbg_end_c253c98163862dc7: Bn,
      __wbg_getPreferredCanvasFormat_1de1aae5b9a5e3df: lr,
      __wbg_getCurrentTexture_9f208d94dd233dd0: fr,
      __wbg_set_device_e1989a9753656b32: af,
      __wbg_set_format_866d67f28c039002: Df,
      __wbg_set_usage_b2285d12a5563fad: Du,
      __wbg_set_alpha_mode_4646987756aa5ff8: sa,
      __wbg_set_mode_425a90c9485509d3: xo,
      __wbg_set_tone_mapping_49e57d30c4e2b9d8: pu,
      __wbg_set_view_formats_77b2cc2d6f82e949: ku,
      __wbg_configure_508f3035b606bb74: je,
      __wbg_set_size_f64_022e714b45b83beb: Yo,
      __wbg_set_usage_c8b7e3dd0386c7f2: Au,
      __wbg_set_mapped_at_creation_0616361b10981ac1: ao,
      __wbg_set_label_bf51a1d84477ec41: Hf,
      __wbg_createBuffer_abdff9466d60b4ee: _t,
      __wbg_set_address_mode_u_9d4a6b7fb12d52c7: ua,
      __wbg_set_address_mode_v_c4df7f3bcc066f7e: da,
      __wbg_set_address_mode_w_99ce5a7913ce52d9: ia,
      __wbg_set_compare_b3ab6e1379b9c302: Wa,
      __wbg_set_lod_max_clamp_a9fc529c572a529b: ro,
      __wbg_set_lod_min_clamp_73afd2563305d99e: bo,
      __wbg_set_mag_filter_6ff069574e3892b0: co,
      __wbg_set_min_filter_d96dbb8a914e7388: go,
      __wbg_set_mipmap_filter_f96145b9e64d5e29: mo,
      __wbg_set_max_anisotropy_6a86b14f3eb2a719: oo,
      __wbg_set_label_aa73a21a4115eae3: Xf,
      __wbg_createSampler_c47d9e091432ab0a: lt,
      __wbg_set_format_1bcb69a0005dc591: vf,
      __wbg_set_size_gpu_extent_3d_dict_d5012481f53e341b: Jo,
      __wbg_set_usage_7b0866ec354636cd: Iu,
      __wbg_set_label_8b7500efde338eae: Qf,
      __wbg_set_dimension_b2b546bc12deb9d8: of,
      __wbg_set_mip_level_count_fe07e6f279d6da19: so,
      __wbg_set_sample_count_f7cddcd3728eda9d: Ko,
      __wbg_set_view_formats_55eb8a43bfe505a8: Bu,
      __wbg_createTexture_5f030a0cccdc8591: ht,
      __wbg_set_entries_83553e0d824e7225: sf,
      __wbg_set_layout_d8388bf40a3a730e: _o,
      __wbg_set_label_510a72e0966ccd97: Wf,
      __wbg_createBindGroup_e6598a031aa86476: Je,
      __wbg_set_code_b90c14daa54c8978: Oa,
      __wbg_set_label_62dea017efeb3cd5: $f,
      __wbg_createShaderModule_e97d2748d02dfa91: mt,
      __wbg_set_label_3128cf7873e92d5b: qf,
      __wbg_createCommandEncoder_2bf53c21b5947b1d: tt,
      __wbg_set_bind_group_layouts_5329f6a47819b2e9: Aa,
      __wbg_set_label_1e222b35c5da959d: Rf,
      __wbg_createPipelineLayout_cfa06d2b432b7035: ft,
      __wbg_set_module_8f8c2144065dccb9: ho,
      __wbg_set_entry_point_5ae0e66efbe4160a: mf,
      __wbg_set_buffers_c84a904e0bd1b2cd: Ea,
      __wbg_set_layout_a74188e1dbdc0fe9: Jf,
      __wbg_set_layout_gpu_auto_layout_mode_7875511e8e2273e6: eo,
      __wbg_set_vertex_a6a70b2046ef0ae3: Mu,
      __wbg_set_label_5ccf8db37baa30a5: Kf,
      __wbg_set_format_0e9595f136034b67: hf,
      __wbg_set_depth_compare_7e3a3aeacdfc7d7a: Ha,
      __wbg_set_depth_write_enabled_7f0e4a32c951cb7c: cf,
      __wbg_set_depth_bias_8cc1a4153fa45e08: Na,
      __wbg_set_depth_bias_clamp_adff2fd4226c3fb0: Qa,
      __wbg_set_depth_bias_slope_scale_eb5780a9cdfa55c3: Xa,
      __wbg_set_compare_0212c3277af6a7ce: Va,
      __wbg_set_depth_fail_op_0f75cea1fbd4de95: Ja,
      __wbg_set_fail_op_6c342d0f685f7b1e: yf,
      __wbg_set_pass_op_b17feb07de60d284: Bo,
      __wbg_set_stencil_back_8326bd82f1da7921: _u,
      __wbg_set_stencil_front_575bafa45e8771d7: tu,
      __wbg_set_stencil_read_mask_87d971c444123137: ru,
      __wbg_set_stencil_write_mask_47e59137a091b37c: au,
      __wbg_set_depth_stencil_729bfbca84f81e1d: nf,
      __wbg_set_module_8941a7db834daaf3: yo,
      __wbg_set_targets_cf244a380cf7fdbb: gu,
      __wbg_set_entry_point_2b818b2b46a795a3: lf,
      __wbg_set_fragment_fd5c7bab9a6111cf: Mf,
      __wbg_set_count_99df4fb7fab8a7e1: za,
      __wbg_set_mask_d62af41b26ab9327: fo,
      __wbg_set_alpha_to_coverage_enabled_4bcb9e56effd3121: wa,
      __wbg_set_multisample_139ca36fe0605f42: So,
      __wbg_set_cull_mode_e5c61bf18a070412: Ka,
      __wbg_set_front_face_138688a8c1b3cfde: Ff,
      __wbg_set_strip_index_format_50f7945f2327bb2d: du,
      __wbg_set_topology_d0d6b2cf48db34a3: xu,
      __wbg_set_unclipped_depth_6767e627784c6031: Su,
      __wbg_set_primitive_a63d47cd359ade98: Lo,
      __wbg_createRenderPipeline_578e922ae509d0c4: it,
      __wbg_set_module_f147ed4a69e3be88: vo,
      __wbg_set_entry_point_f6c84d10001d439f: pf,
      __wbg_set_layout_b6354d9656935a96: Zf,
      __wbg_set_layout_gpu_auto_layout_mode_e47bd2855a716f51: to,
      __wbg_set_compute_5aafda558b85703e: Ua,
      __wbg_set_label_bf0ea6dd771be417: Yf,
      __wbg_createComputePipeline_52bc43fee5ce6adb: nt,
      __wbg_set_entries_a81c802d23f96bf0: wf,
      __wbg_set_label_5b17d3ac9a5e25bc: jf,
      __wbg_createBindGroupLayout_db62c0c8d59c1362: He,
      __wbg_writeBuffer_9e17fa50d69736ec: zi,
      __wbg_set_bytes_per_row_c107816902d500cd: Ca,
      __wbg_set_rows_per_image_b6217b6cb2ec075d: jo,
      __wbg_set_offset_f64_d8651db8fd8ed00b: Po,
      __wbg_writeTexture_79caa0350c508976: ji,
      __wbg_onSubmittedWorkDone_c3071df8f9e882bb: Kb,
      __wbg_submit_8d87f9cb410e6352: dd,
      __wbg_getMappedRange_7793601815075041: ir,
      __wbg_unmap_48f231ef442cb798: Si,
      __wbg_mapAsync_ce2b6eca2cec92cb: fb,
      __wbg_set_dimension_315cda9b2b3e0cb5: ff,
      __wbg_set_format_595df81b8b690c02: If,
      __wbg_set_aspect_cc2c0aaff9e71e54: xa,
      __wbg_set_base_array_layer_e4ff992dae3d0af4: va,
      __wbg_set_array_layer_count_d5f69c3e84dbebab: la,
      __wbg_set_base_mip_level_38d21b3f72b1110b: Sa,
      __wbg_set_mip_level_count_fef47599c44e4c82: wo,
      __wbg_set_label_526028252d40d174: Uf,
      __wbg_set_usage_ca7d785db4180589: Pu,
      __wbg_set_swizzle_8e43a403799f06f9: iu,
      __wbg_createView_09e0e676463cecea: Dt,
      __wbg_set_format_ebf9d567b8d4afc2: Pf,
      __wbg_set_offset_f64_bc71ee6fddd1fb17: Ao,
      __wbg_set_shader_location_4fa3247172ad948b: Qo,
      __wbg_set_alpha_9c6632a72ce86d83: ga,
      __wbg_set_color_6a9a7410beffe72a: qa,
      __wbg_set_type_31e20f0b61e50f2e: yu,
      __wbg_set_visibility_d8ea3574e0e137eb: Cu,
      __wbg_set_storage_texture_9c4a1180856c82b6: ou,
      __wbg_set_external_texture_13401fa1bd40c47a: xf,
      __wbg_set_binding_3d9d4b7a26fe2e2e: Ma,
      __wbg_set_buffer_f3cfae17d1ada91e: La,
      __wbg_set_sampler_23763dc73f0bab3d: No,
      __wbg_set_texture_996d791f1f9a8b68: su,
      __wbg_set_sample_type_211f00b57d41bf06: $o,
      __wbg_set_multisampled_d6ed016fc0043a05: Io,
      __wbg_set_view_dimension_5ea01bec4c723843: Fu,
      __wbg_set_view_dimension_9f23d7f33f12b18f: Tu,
      __wbg_set_format_529223e60c23e379: Sf,
      __wbg_set_access_765ccaa76b436f54: oa,
      __wbg_set_format_a5701fc343b21d86: Af,
      __wbg_set_blend_c5091558527de73c: Fa,
      __wbg_set_write_mask_9b151e942e8fef96: Gu,
      __wbg_set_load_op_1ecb0b9b70a47c27: no,
      __wbg_set_store_op_1fe727a8c941ca31: uu,
      __wbg_set_view_gpu_texture_view_5b749199acf98274: Eu,
      __wbg_set_clear_value_gpu_color_dict_6d8d4f520f17daaf: Ra,
      __wbg_set_depth_slice_2b16593e80eed989: tf,
      __wbg_set_resolve_target_gpu_texture_view_8a94cc2f0fa03806: Go,
      __wbg_set_array_stride_f64_8d8f69d2fab3e457: ma,
      __wbg_set_attributes_2a97cc1ef0b33ffc: ya,
      __wbg_set_step_mode_4282ed7515adb6ee: fu,
      __wbg_set_has_dynamic_offset_164fb4a2b4721362: Bf,
      __wbg_set_min_binding_size_f64_d8b4e8185b1ce74d: io,
      __wbg_set_type_8dbdcbfa0280e69f: vu,
      __wbg_set_buffer_49291c4c965118d4: ka,
      __wbg_set_offset_f64_0a6e44a63de4bac0: Do,
      __wbg_set_size_f64_9f13972c2ee3222a: Ho,
      __wbg_set_binding_2a0bed71de1fe704: Pa,
      __wbg_set_resource_gpu_buffer_binding_f2479c87d3e760af: Wo,
      __wbg_set_resource_e4f3d29c3864a285: Vo,
      __wbg_set_resource_gpu_texture_view_8bb84664b75cd0f5: zo,
      __wbg_set_resource_gpu_external_texture_e8df66e0fcb42bd6: Uo,
      __wbg_unconfigure_9b44be57c8467275: Wd,
      __wbg_includes_40dae55ee37516e5: Ur,
      __wbg_clearBufferfv_474b28c18db287a8: ve,
      __wbg_clearBufferiv_a89cfdf7da6f2819: Se,
      __wbg_compressedTexSubImage2D_b6a8807f715c2782: Ve,
      __wbg_compressedTexSubImage2D_8706ea3fb9e0180c: Ge,
      __wbg_compressedTexSubImage3D_74b7bfbc9a7fc90f: Ue,
      __wbg_compressedTexSubImage3D_e1d361485803b713: ze,
      __wbg_clearBufferuiv_e723936f302725de: Ie,
      __wbg_clientWaitSync_fee803cb72073198: ke,
      __wbg_copyBufferSubData_b10635982222cbc4: Ne,
      __wbg_getIndexedParameter_5d1c39ef8e171053: dr,
      __wbg_getQueryParameter_0beb5dc153d8ca4f: vr,
      __wbg_getSyncParameter_8b7b36e9efd95806: Fr,
      __wbg_getUniformBlockIndex_0742ae35f926850a: Tr,
      __wbg_copyTexSubImage3D_e35f615c7c8244ba: Ye,
      __wbg_createQuery_8f0481bdf42276b8: dt,
      __wbg_createSampler_5bc030b64ed02c52: wt,
      __wbg_createVertexArray_1293d2ffa8346be2: It,
      __wbg_deleteQuery_dfd665f6d8652e22: Ot,
      __wbg_deleteSampler_2b73428131e403e1: Vt,
      __wbg_deleteSync_eede535e5826f144: zt,
      __wbg_deleteVertexArray_2589b74b67ba20c8: Nt,
      __wbg_drawArraysInstanced_762b36f2147c7a85: ln,
      __wbg_drawBuffers_e296659ce384e721: yn,
      __wbg_drawElementsInstanced_3240c0c168d6af87: vn,
      __wbg_endQuery_f052a8f0f3589d3b: Fn,
      __wbg_fenceSync_53f6f24f4bb43d24: Cn,
      __wbg_framebufferTextureLayer_2f6e24e2dbf9b214: Xn,
      __wbg_getBufferSubData_4a9f8244f0e59e63: _r,
      __wbg_invalidateFramebuffer_33206c632642a1bd: Xr,
      __wbg_readBuffer_49d4b278b9838d40: xc,
      __wbg_readPixels_22316d250d820aff: yc,
      __wbg_texImage3D_5b7fe3781e1db22a: wd,
      __wbg_texImage3D_abf2fdb0f8c4c1b6: ld,
      __wbg_texStorage2D_e0ebb5940fa1fc5e: xd,
      __wbg_texStorage3D_a82e5be79cb278dc: yd,
      __wbg_texSubImage2D_4343af4633b8b8f8: Sd,
      __wbg_readPixels_7c7b54a733248182: vc,
      __wbg_renderbufferStorageMultisample_d5b01825cc08514b: Ac,
      __wbg_samplerParameterf_1fb6c6796e22f10f: Gc,
      __wbg_samplerParameteri_defcb3b230e696e7: Vc,
      __wbg_texImage2D_5048d2cd8540da16: gd,
      __wbg_texImage2D_84bdef619a1ea935: sd,
      __wbg_texSubImage2D_4aef07460a86c81e: Id,
      __wbg_uniform1ui_79071fccd0396b88: $d,
      __wbg_texSubImage2D_9c7e2d1250b1f95f: Ad,
      __wbg_texSubImage2D_1434c994889108aa: vd,
      __wbg_texSubImage2D_baff05c8a8de2e17: Fd,
      __wbg_texSubImage2D_9905d49064d2610f: Dd,
      __wbg_texSubImage2D_a271f112c3b60b18: Md,
      __wbg_texSubImage2D_0fed1a7412bc7a63: hd,
      __wbg_texSubImage3D_32223c3dd7dcdd78: kd,
      __wbg_texSubImage3D_00e908f23d33228d: Td,
      __wbg_texSubImage3D_e8f20815b70bc7cb: Rd,
      __wbg_texSubImage3D_b1b631c3011a209e: Ed,
      __wbg_texSubImage3D_d31d1af485dd1a9f: Cd,
      __wbg_texSubImage3D_ed8982daddcccd1e: Od,
      __wbg_texSubImage3D_286489de7bf7239a: Bd,
      __wbg_texSubImage3D_5e8b27dc040faf8d: Ld,
      __wbg_uniform2fv_486658e6bcddfbaf: Nd,
      __wbg_uniform3iv_e9d02a45a4149457: ei,
      __wbg_uniform3uiv_b71a1165273e4af4: ti,
      __wbg_uniform4fv_d3afea28181f5342: ci,
      __wbg_uniform2iv_80c1acefe7258756: Xd,
      __wbg_uniform2uiv_f9619772d6706c37: Hd,
      __wbg_uniform3fv_58fa948c65cb5f6c: Zd,
      __wbg_uniform4iv_fa18eabf499f4df7: fi,
      __wbg_uniformMatrix2x4fv_080d208b4f9c72be: si,
      __wbg_uniformMatrix3fv_15b2b1f5505b8506: wi,
      __wbg_uniformMatrix3x2fv_6730abc8ef13d7d3: mi,
      __wbg_uniform4uiv_7a5b848aa1084b38: oi,
      __wbg_uniformBlockBinding_61c5a97721e0f36b: ui,
      __wbg_uniformMatrix2fv_8b3774cc1f2dd2af: ii,
      __wbg_uniformMatrix2x3fv_f9e50997fac55ae7: gi,
      __wbg_uniformMatrix3x4fv_3eb72e0d85856655: pi,
      __wbg_vertexAttribDivisor_5b64fc697c0496e1: ki,
      __wbg_vertexAttribIPointer_a6240b64263fb63b: Li,
      __wbg_activeTexture_89cef8c297ad0698: y_,
      __wbg_attachShader_3ed301cc92db59f6: F_,
      __wbg_bindAttribLocation_40c41e6185822b52: E_,
      __wbg_bindBuffer_cbc9075f76fffa51: q_,
      __wbg_bindFramebuffer_79534f24b57b7b95: G_,
      __wbg_uniformMatrix4fv_edd2b51dbb1caffd: yi,
      __wbg_uniformMatrix4x2fv_b0c23910facd8e86: hi,
      __wbg_uniformMatrix4x3fv_b6f9b241f392f245: vi,
      __wbg_bindRenderbuffer_612f27d9b3b97b9f: U_,
      __wbg_bindTexture_a23350e1b573ddfd: K_,
      __wbg_blendColor_8631cab46394c93b: Q_,
      __wbg_blendEquation_847eb360af3b2786: J_,
      __wbg_blendEquationSeparate_0dceb23863585a87: Y_,
      __wbg_blendFunc_378a3be8ab6cb7d0: te,
      __wbg_blendFuncSeparate_6db2212299fd7f1e: _e,
      __wbg_clear_ccb3d618da90fea3: Be,
      __wbg_enable_e955d456ef6b93f7: Mn,
      __wbg_enableVertexAttribArray_eeecc6185af24227: An,
      __wbg_finish_783de9bff3b56540: Gn,
      __wbg_flush_a9981e0bd1a44897: zn,
      __wbg_framebufferRenderbuffer_ffaba93222aea77c: $n,
      __wbg_framebufferTexture2D_b6250a0c37eb48c2: Qn,
      __wbg_frontFace_8bbd77ca3b8f90a6: Jn,
      __wbg_getExtension_30c10f49f67eb05d: ur,
      __wbg_getParameter_4c67158a3cef7a34: sr,
      __wbg_getProgramInfoLog_01799fd7b07b7f3c: mr,
      __wbg_getProgramParameter_1e7562e7d66170c3: xr,
      __wbg_getShaderInfoLog_3cfe5b3e097d0f2d: Sr,
      __wbg_getShaderParameter_fc64069fbc010d19: Ar,
      __wbg_clearDepth_3dc1f52f96f29526: Ae,
      __wbg_clearStencil_29f687031586f5e6: Pe,
      __wbg_colorMask_24c1b6c3ec53f8c8: Ce,
      __wbg_compileShader_11eb6754e9b15970: Oe,
      __wbg_copyTexSubImage2D_0cc80bc35bca1d8e: Qe,
      __wbg_createBuffer_2c27ad5f899d418d: Ze,
      __wbg_createFramebuffer_cdf686778c61014d: bt,
      __wbg_createProgram_ea784724f6f0074f: ut,
      __wbg_createRenderbuffer_e45c14c918a72668: st,
      __wbg_createShader_9754a1e4ef374e84: pt,
      __wbg_createTexture_3287f26407473071: yt,
      __wbg_cullFace_9eaca57652d7ed37: Ft,
      __wbg_deleteBuffer_673584ba5a55669d: Bt,
      __wbg_deleteFramebuffer_ffdb1bee4c92ae4c: Et,
      __wbg_deleteProgram_c07d952a1b0c1cb6: Rt,
      __wbg_deleteRenderbuffer_3a6e1676ab926e0f: qt,
      __wbg_deleteShader_ac74568b64a1c3c7: Ut,
      __wbg_deleteTexture_1653a9994a44215e: jt,
      __wbg_depthFunc_04abd9f6ff980ba9: Ht,
      __wbg_depthMask_2ba7e83178c3cec3: _n,
      __wbg_depthRange_8b4b69a7c91ff92b: en,
      __wbg_disable_8a9e81e6d64d046b: fn,
      __wbg_disableVertexAttribArray_011898581287ef1e: bn,
      __wbg_drawArrays_a9c18db2e94f4a82: mn,
      __wbg_getSupportedExtensions_f48b337512e8f8ce: Pr,
      __wbg_getUniformLocation_6352e0669c8f5393: Br,
      __wbg_uniform4f_5c31fb6dab645ad8: ri,
      __wbg_useProgram_d9c24a7d8632c4c1: Ai,
      __wbg_vertexAttribPointer_39b706eb26c50057: Ei,
      __wbg_viewport_cdae9e8b2f33343d: Oi,
      __wbg_linkProgram_99848b73f1ebab5f: nb,
      __wbg_pixelStorei_6dd56b4da047c480: Yb,
      __wbg_polygonOffset_acf166e60739dbfa: ec,
      __wbg_renderbufferStorage_ebe429f577dae949: Mc,
      __wbg_scissor_17956d9d23dfe025: zc,
      __wbg_shaderSource_519d0f56b613b2f9: zu,
      __wbg_stencilFuncSeparate_c4e19ab2f6a233b9: td,
      __wbg_stencilMask_6d5dbf91337de94e: cd,
      __wbg_stencilMaskSeparate_b009d9ab29dc5926: rd,
      __wbg_stencilOpSeparate_f4319497016868f8: fd,
      __wbg_texParameteri_e24e4fdc17153838: pd,
      __wbg_uniform1f_fe417acc7c7a1dc5: zd,
      __wbg_uniform1i_778a02a48ecdceed: Kd,
      __wbg_bufferSubData_8acfdcd4b9f7edeb: ge,
      __wbg_beginQuery_f800947e639433e8: k_,
      __wbg_bindBufferRange_da5accbcd5d223ad: R_,
      __wbg_bindSampler_0fb033a6ffd5d7b3: z_,
      __wbg_bindVertexArray_cc64c48bf67ab8d4: N_,
      __wbg_blitFramebuffer_d17b7bddf5e86dbc: re,
      __wbg_bufferData_41b591a9f2d502ad: ue,
      __wbg_bufferData_9eb9c4c5053ac480: ie,
      __wbg_instanceof_WebGl2RenderingContext_de6feb460369d6c6: Nr,
      __wbg_cancelIdleCallback_ed6031e1cbe9b149: xe,
      __wbg_getComputedStyle_3be93eadae0000a9: nr,
      __wbg_matchMedia_b53687d22ec43649: ob,
      __wbg_requestIdleCallback_accca4fa3cbdc651: Rc,
      __wbg_cancelAnimationFrame_c0d19c5f7cfd7aae: pe,
      __wbg_requestAnimationFrame_9ba49d36a19ca83c: Bc,
      __wbg_queueMicrotask_dafde2da3ffcbaa1: mc,
      __wbg_clearTimeout_fd2c5dfcf4c67f84: Fe,
      __wbg_setTimeout_01207b745d9585ca: ta,
      __wbg_setTimeout_9ef22b48643bd7de: na,
      __wbg_navigator_c17f443a6fe5d38d: mb,
      __wbg_devicePixelRatio_90ee4024cee5d5f4: rn,
      __wbg_document_3b5c3071b43e97ee: gn,
      __wbg_location_7320782274fc691b: cb,
      __wbg_instanceof_Window_5cf453f5639aa1a2: Qr,
      __wbg_visibilityState_b1951b0d978d7cf3: qi,
      __wbg_activeElement_6c30fe7fda33ef51: p_,
      __wbg_fullscreenElement_ecd845ac09ed38dc: Zn,
      __wbg_createElement_de4a31ed2fb252be: rt,
      __wbg_getElementById_7ee213db584f37b0: or,
      __wbg_querySelector_72201b7c62dc196b: sc,
      __wbg_querySelectorAll_6c1bd81d448fb480: gc,
      __wbg_body_5f971cbc6950ca4f: ce,
      __wbg_setAttribute_f75317b2b5cabfb4: Kc,
      __wbg_setPointerCapture_49f83ce093912db8: _a,
      __wbg_style_f499e599ac70277f: ud,
      __wbg_focus_d5e2fdbdb56416f0: jn,
      __wbg_fetch_41d29a2b2428e0c7: Rn,
      __wbg_navigator_9641ab32fa612dd1: lb,
      __wbg_uniform2fv_71fe605c72879b61: Qd,
      __wbg_bindAttribLocation_b51bf2d65ded8f70: C_,
      __wbg_bindBuffer_b3bb001fdbee089a: O_,
      __wbg_bindFramebuffer_b245cd93a150dd96: V_,
      __wbg_bindRenderbuffer_3458a69a6dc55057: W_,
      __wbg_bindTexture_6f822943b2790466: j_,
      __wbg_blendColor_957c8ddad53063a2: X_,
      __wbg_blendEquation_cd72c0ac181cd88d: Z_,
      __wbg_blendEquationSeparate_156fe040a9aebfd6: H_,
      __wbg_blendFunc_68b4cfb9bd98a13f: ne,
      __wbg_blendFuncSeparate_eb9098d760f4a25c: ee,
      __wbg_clear_3ffa1ed794f92a04: Te,
      __wbg_clearDepth_3417be30229e823a: De,
      __wbg_clearStencil_59a8a925116b24ec: Me,
      __wbg_colorMask_cfc2d619716d01ed: Re,
      __wbg_compileShader_54c3771819e6caba: qe,
      __wbg_copyTexSubImage2D_be50078e0f0575f1: Xe,
      __wbg_createBuffer_ca6ca40e9fb13678: et,
      __wbg_createFramebuffer_f52399034cb1a200: ct,
      __wbg_createProgram_de0881c688a8e43b: ot,
      __wbg_createRenderbuffer_19c2eec619a37a15: gt,
      __wbg_createShader_d2d90020273cef2b: xt,
      __wbg_createTexture_eec9a1994aabeca7: vt,
      __wbg_cullFace_208151a46885a1fa: Mt,
      __wbg_uniform2iv_d6efe574c69f5aed: Yd,
      __wbg_uniform3fv_431207a9407b7d29: Jd,
      __wbg_uniform3iv_11889262cf74698c: _i,
      __wbg_uniform4fv_a1415c11925ac651: bi,
      __wbg_uniform4iv_c9e8520342091b0a: ai,
      __wbg_uniformMatrix2fv_0a42d3c91d7cb169: di,
      __wbg_uniformMatrix3fv_df1958f8b617c8d6: li,
      __wbg_uniformMatrix4fv_cd0ba72d1d780759: xi,
      __wbg_activeTexture_45b425a49df733ce: x_,
      __wbg_attachShader_817dcec9e79fd18f: T_,
      __wbg_deleteBuffer_ffa760fd3b0b5ef1: kt,
      __wbg_deleteFramebuffer_0ec884f89db72a3e: Lt,
      __wbg_deleteProgram_8c38fff0f4a88dea: Ct,
      __wbg_deleteRenderbuffer_895ff607251243a9: Gt,
      __wbg_deleteShader_320530dd636bc187: Wt,
      __wbg_deleteTexture_89bd1d49ae4fb309: Kt,
      __wbg_depthFunc_584bfa0174e7628a: Jt,
      __wbg_depthMask_276856a569045897: Zt,
      __wbg_depthRange_942825e3232596de: tn,
      __wbg_getShaderParameter_a346f74d5ba41c4b: Dr,
      __wbg_getUniformLocation_e0d11c86376cdd26: kr,
      __wbg_linkProgram_dee7cda98bacb12f: rb,
      __wbg_pixelStorei_43dc7945a0d4d49c: Xb,
      __wbg_polygonOffset_41bc1f487e5f53fe: _c,
      __wbg_renderbufferStorage_0d080ee86520d3bd: Pc,
      __wbg_scissor_bb7201f050f220ac: jc,
      __wbg_shaderSource_c4c06a3cbc2e7bf3: ju,
      __wbg_disable_2ead6c11cefd0322: an,
      __wbg_disableVertexAttribArray_5c66375eba552ee7: cn,
      __wbg_drawArrays_fe5a51410bfabb5b: pn,
      __wbg_enable_c3c00565c89d3175: Pn,
      __wbg_enableVertexAttribArray_d485706ade6bebf8: Dn,
      __wbg_finish_abf9726b03095270: Wn,
      __wbg_flush_4911c503a18d091d: Un,
      __wbg_framebufferRenderbuffer_1c89563506a7d0ac: Kn,
      __wbg_framebufferTexture2D_2c69ac0ce67faf7d: Nn,
      __wbg_frontFace_124bb11a73cc0dd1: Hn,
      __wbg_getParameter_7fbe79a0114e119f: wr,
      __wbg_getProgramInfoLog_92d61551e1ab39ea: pr,
      __wbg_getProgramParameter_3edd526f9e5f6c10: yr,
      __wbg_getShaderInfoLog_8758e8aea7960121: Ir,
      __wbg_stencilFuncSeparate_bd578fbb298ad0e6: ed,
      __wbg_stencilMask_1fe24adb96500c11: bd,
      __wbg_stencilMaskSeparate_41c3f5591b508051: nd,
      __wbg_stencilOpSeparate_9a2068a0767d6507: ad,
      __wbg_texParameteri_0afc5d515132fed2: md,
      __wbg_uniform1f_0b36dc15cb2b4991: Ud,
      __wbg_uniform1i_385ebc488d4d763f: jd,
      __wbg_viewport_aaac6dd8cff1831a: Ri,
      __wbg_uniform4f_14a3638afe93aa8f: ni,
      __wbg_useProgram_f6341ea2eeea1e5a: Pi,
      __wbg_vertexAttribPointer_9e0e4517b8d274bd: Ci,
      __wbg_compressedTexSubImage2D_d66b16b23793038b: We,
      __wbg_readPixels_56a96c4d106afcbc: hc,
      __wbg_texImage2D_20b5002326193fe6: id,
      __wbg_texSubImage2D_a26a8700e734449a: Pd,
      __wbg_bufferData_9305dba3ba9cba4e: de,
      __wbg_bufferData_2fb8740d60478bf0: oe,
      __wbg_bufferSubData_9bec93d67e98757e: se,
      __wbg_now_043d245551b22f9c: Rb,
      __wbg_persisted_2a67f0a292f7f102: Qb,
      __wbg_userAgent_a20b4771d027eeaa: Fi,
      __wbg_new_df63236ec481fcd7: Mb,
      __wbg_postMessage_bd2251942b5b5242: bc,
      __wbg_deltaX_6ad2483f3f4c0349: Xt,
      __wbg_deltaY_37dc0a54748a91f4: Yt,
      __wbg_deltaMode_d2ba7673c0228446: Qt,
      __wbg_shiftKey_6a84be2563ae8a55: Ku,
      __wbg_altKey_f158b37d4bccf5ff: I_,
      __wbg_metaKey_34b378e7ba352fd6: gb,
      __wbg_button_653210370515dd71: we,
      __wbg_buttons_6c3569a451cd3176: le,
      __wbg_movementX_afc28e8e2f7045f9: sb,
      __wbg_movementY_1edbf6740a40c7d6: wb,
      __wbg_drawArraysInstancedANGLE_635e10224985b842: wn,
      __wbg_drawElementsInstancedANGLE_470ce8b489eeafa5: hn,
      __wbg_get_0c55869fe53c7d14: Lr,
      __wbg_vertexAttribDivisorANGLE_5bec9a774ccd1cf8: Bi,
      __wbg_set_width_eb3001e1dcabb909: qu,
      __wbg_set_height_ae24c2f7d580ae0a: Cf,
      __wbg_new_2bfd0f45e60518b1: yb,
      __wbg_getContext_1938edb9a972f63d: rr,
      __wbg_getContext_f2ea37484e3f8ff4: ar,
      __wbg_preventDefault_cfb06b02e7406899: fc,
      __wbg_ctrlKey_97b77227d0599549: At,
      __wbg_pointerType_c9fa8bdb617406a5: Zb,
      __wbg_getCoalescedEvents_1a5b79e404343ee4: er,
      __wbg_new_277c27c26f94cbc2: xb,
      __wbg_drawBuffersWEBGL_49c672d0ddcdfe71: xn,
      __wbg_contentRect_efd2ab04babd2afb: $e,
      __wbg_getSupportedProfiles_b5cc35261935c0c9: Mr,
      __wbg_append_ba9a4dc30a0323fd: P_,
      __wbg_devicePixelContentBoxSize_762c920a20c8b97f: nn,
      __wbg_new_with_str_sequence_and_options_ea4ce88081790553: Lb,
      __wbg_pointerId_79742963a7afa662: Jb,
      __wbg_pressure_7f8a77640ff8cf66: ac,
      __wbg_set_width_5f89a551b5472887: Ru,
      __wbg_appendChild_dbf7ad2f48413560: A_,
      __wbg_set_height_ae0610d318c3428c: Ef,
      __wbg_getContext_d93f904b714852ae: cr,
      __wbg_getContext_9d32151c28a36ed6: br,
      __wbg_contains_743aa7c94499c269: Ke,
      __wbg_width_b81b030bc60498d5: Ui,
      __wbg_height_4e985809fcad22ec: Wr,
      __wbg_instanceof_HtmlCanvasElement_89f280683e987b9e: Kr,
      __wbg_set_type_609b0cea6429d7bb: hu,
      __wbg_bindVertexArrayOES_5161c1f5b1fea3f9: $_,
      __wbg_createVertexArrayOES_3eaf087ef22da1cb: St,
      __wbg_deleteVertexArrayOES_2214ecdf65be031d: $t,
      __wbg_log_ff86bbb34c295e21: ab,
      __wbg_info_ef9e889444913d2f: zr,
      __wbg_warn_228ff2257384d295: Gi,
      __wbg_debug_29e5044b8c3730bb: Tt,
      __wbg_error_d1fc0193610e0e39: En,
      __wbg_error_9b95f63d905893d2: Ln,
      __wbg_code_f0359f3273037430: Ee,
      __wbg_createObjectURL_45693a1454d24dac: at,
      __wbg_revokeObjectURL_52940372bc4245cf: qc,
      __wbg_new_bdf613c6b0b3d702: Ab,
      __wbg_inlineSize_0be24bd91656e021: jr,
      __wbg_addEventListener_847fd86b8c33ec43: h_,
      __wbg_disconnect_cfb0d06aca1c1b50: un,
      __wbg_blockSize_4a396ef99671a8a3: be,
      __wbg_observe_0bd2cd721b4e32da: qb,
      __wbg_observe_2ffc8a70dc1147d1: Vb,
      __wbg_unobserve_fff2444f7a490382: Ii,
      __wbg_removeEventListener_4e20bd5fac3de092: Sc,
      __wbg_altKey_423da1d67b588078: S_,
      __wbg_ctrlKey_b7978e4cf78dc62b: Pt,
      __wbg_shiftKey_a6ce93ef743d5834: $u,
      __wbg_metaKey_33c588e07fd74724: ib,
      __wbg_location_1c5fe5c54f34cfc2: bb,
      __wbg_repeat_f86675ce521ba584: Fc,
      __wbg_key_76125a528069feff: Zr,
      __wbg_set_credentials_bb5277b4006149d4: ja,
      __wbg_set_body_877d5251e78ca815: Ta,
      __wbg_set_mode_07e051ad8b4e2126: po,
      __wbg_set_method_639e69af35614d36: uo,
      __wbg_set_signal_0b2eee78907e5ba7: Xo,
      __wbg_set_headers_6d75a7df4eb22716: kf,
      __wbg_new_b9daede95aa58c54: Ib,
      __wbg_disconnect_098ee921e4c012a2: on,
      __wbg_observe_1c390aab39e98a11: Gb,
      __wbg_set_onmessage_5e09c5c5df17fb8b: Mo,
      __wbg_close_ba88eb9a9b3180c7: Le,
      __wbg_postMessage_56704f0f0cc1999c: rc,
      __wbg_start_519d7e0585a678a1: Xu,
      __wbg_signal_fac908876f45725d: Nu,
      __wbg_new_5f28518387ad0e34: Sb,
      __wbg_origin_dafa41a3ee9236b1: $b,
      __wbg_abort_f8d1589eb0c65ee2: m_,
      __wbg_media_a175d27456ed4b5f: db,
      __wbg_matches_a47c420646498c64: ub,
      __wbg_addListener_2b9e33a7d961fe62: v_,
      __wbg_removeListener_5bad3b754268452a: Ic,
      __wbg_set_box_fc386a28d2eedbf8: Ba,
      __wbg_text_5240eb2c41de8292: qd,
      __wbg_url_9fadea28ec624f1d: Di,
      __wbg_port1_3496d05bb44c8f4e: tc,
      __wbg_framebufferTextureMultiviewOVR_63308e847d8b8f6c: Yn,
      __wbg_port2_7bdd24b86c6fc95d: nc,
      __wbg_status_cb85b6c8d1769fa1: _d,
      __wbg_new_4f75c2b453083268: vb,
      __wbg_getPropertyValue_c0aae8b8341401f1: hr,
      __wbg_isIntersecting_ec9e594039aba037: Yr,
      __wbg_headers_5fc0106c076eb731: Vr,
      __wbg_removeProperty_24e2a492b137f2d7: Dc,
      __wbg_setProperty_3fe74e09d53acb0b: ea,
      __wbg_queryCounterEXT_d43bae4582de7efd: ic,
      __wbg_new_with_str_and_init_d9f6b5611184e16b: kb,
      __wbg_arrayBuffer_2c99a9ba14ba536c: M_,
      __wbg_instanceof_Response_5b0b4f7f1daeae51: $r,
      __wbg_then_e3f7f2d365708be8: Vd,
      __wbg_resolve_dbf78ab4942478b0: Oc,
      __wbg_iterator_e4c5e8f68ada7b58: Jr,
      __wbg_get_635eea311fa1a291: Cr,
      __wbg_call_40b008ba32f73991: me,
      __wbg_next_178c1651c11432b3: Eb,
      __wbg_new_cd4348290afae586: Pb,
      __wbg_new_37eb45aaf5eeb820: hb,
      __wbg_of_027eb15371aac932: Wb,
      __wbg_of_e7ea0fcd535c1444: Ub,
      __wbg_new_13de428334042d26: pb,
      __wbg_new_from_slice_b8daf545a41c6aa0: Fb,
      __wbg_new_with_byte_offset_and_length_3cd32055a417f095: Bb,
      __wbg_length_186163212ffe79c3: eb,
      __wbg_set_118fefd528ab0a79: ca,
      __wbg_is_2248ff2b575d60c7: Hr,
      __wbg_prototypesetcall_13162965d1fe7aa3: uc,
      __wbg_static_accessor_GLOBAL_THIS_003ee833af9699fc: Yu,
      __wbg_static_accessor_SELF_53bb20457401453d: Ju,
      __wbg_static_accessor_GLOBAL_e4293fb22cbe77da: Hu,
      __wbg_static_accessor_WINDOW_b5e0810bfecb7feb: Zu,
      __wbg_get_2080c49015e35254: Er,
      __wbg_has_2c4d5cf25ec8c1cf: Gr,
      __wbg_set_2793479888329cb6: aa,
      __wbg_stringify_0a0fbf2ef722380a: od,
      __wbg_queueMicrotask_1e8503a8a690f0a3: wc,
      __wbg_queueMicrotask_4a1a4d8dd332373b: lc,
      __wbg___wbindgen_string_get_7ce8eee7fd327545: s_,
      __wbg___wbindgen_number_get_934b640d0889af78: g_,
      __wbg___wbindgen_throw_4c88d8bf264fd984: w_,
      __wbg___wbindgen_is_null_c22311b1cc228e3a: o_,
      __wbg___wbindgen_is_object_8b968c3ab8e96595: u_,
      __wbg___wbindgen_is_string_fc456fee5d3317de: d_,
      __wbg___wbindgen_boolean_get_4f1baf9a00be3c74: c_,
      __wbg___wbindgen_is_function_741ff2bb612836f5: f_,
      __wbg___wbindgen_is_undefined_be5b34249ff1fc15: i_,
      __wbg__wbg_cb_unref_09736879a3f67559: l_,
      __wbg___wbindgen_debug_string_f249a2a76caa9a55: a_,
      __wbindgen_init_externref_table: s0,
      __wbindgen_generic_0000000000000001: Ki,
      __wbindgen_generic_0000000000000002: $i,
      __wbindgen_generic_0000000000000003: Ni,
      __wbindgen_generic_0000000000000004: Qi,
      __wbindgen_generic_0000000000000005: Xi,
      __wbindgen_generic_0000000000000006: Yi,
      __wbindgen_generic_0000000000000007: Hi,
      __wbindgen_generic_0000000000000008: Ji,
      __wbindgen_generic_0000000000000009: Zi,
      __wbindgen_generic_000000000000000a: _0,
      __wbindgen_generic_000000000000000b: e0,
      __wbindgen_generic_000000000000000c: t0,
      __wbindgen_generic_000000000000000d: n0,
      __wbindgen_generic_000000000000000e: r0,
      __wbindgen_generic_000000000000000f: b0,
      __wbindgen_generic_0000000000000010: c0,
      __wbindgen_generic_0000000000000011: a0,
      __wbindgen_generic_0000000000000012: f0,
      __wbindgen_generic_0000000000000013: o0,
      __wbindgen_generic_0000000000000014: u0,
      __wbindgen_generic_0000000000000015: d0,
      __wbindgen_generic_0000000000000016: i0,
      __wbindgen_generic_0000000000000017: g0
    }
  }, t_), cg = l.memory, ag = l.main, fg = l.run_web, og = l.__abort_handler, ug = l.__instance_terminated, dg = l.__wasm_bindgen_func_elem_11775, ig = l.__wasm_bindgen_func_elem_3637, gg = l.__wasm_bindgen_func_elem_3892, sg = l.__wasm_bindgen_func_elem_3892_12, wg = l.__wasm_bindgen_func_elem_3892_13, lg = l.__wasm_bindgen_func_elem_3636, mg = l.__wasm_bindgen_func_elem_3636_10, pg = l.__wasm_bindgen_func_elem_3636_11, xg = l.__wasm_bindgen_func_elem_3636_4, yg = l.__wasm_bindgen_func_elem_3636_5, hg = l.__wasm_bindgen_func_elem_3636_6, vg = l.__wasm_bindgen_func_elem_3636_8, Sg = l.__wasm_bindgen_func_elem_3636_9, Ig = l.__wasm_bindgen_func_elem_3635, Dg = l.__wbindgen_export, Ag = l.__wbindgen_export2, Pg = l.__wbindgen_export3, Mg = l.__wbindgen_export4, Fg = l.__wbindgen_externrefs, Tg = l.__wbindgen_export5, Bg = l.__wbindgen_export6, kg = l.__wbindgen_add_to_stack_pointer, Lg = l.__wbindgen_export7, __ = l.__wbindgen_start, Eg = Object.freeze(Object.defineProperty({
    __proto__: null,
    __abort_handler: og,
    __instance_terminated: ug,
    __wasm_bindgen_func_elem_11775: dg,
    __wasm_bindgen_func_elem_3635: Ig,
    __wasm_bindgen_func_elem_3636: lg,
    __wasm_bindgen_func_elem_3636_10: mg,
    __wasm_bindgen_func_elem_3636_11: pg,
    __wasm_bindgen_func_elem_3636_4: xg,
    __wasm_bindgen_func_elem_3636_5: yg,
    __wasm_bindgen_func_elem_3636_6: hg,
    __wasm_bindgen_func_elem_3636_8: vg,
    __wasm_bindgen_func_elem_3636_9: Sg,
    __wasm_bindgen_func_elem_3637: ig,
    __wasm_bindgen_func_elem_3892: gg,
    __wasm_bindgen_func_elem_3892_12: sg,
    __wasm_bindgen_func_elem_3892_13: wg,
    __wbindgen_add_to_stack_pointer: kg,
    __wbindgen_export: Dg,
    __wbindgen_export2: Ag,
    __wbindgen_export3: Pg,
    __wbindgen_export4: Mg,
    __wbindgen_export5: Tg,
    __wbindgen_export6: Bg,
    __wbindgen_export7: Lg,
    __wbindgen_externrefs: Fg,
    __wbindgen_start: __,
    main: ag,
    memory: cg,
    run_web: fg
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  bg(Eg);
  __();
})();
export {
  __tla,
  Rg as run_web
};
