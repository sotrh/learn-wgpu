import { _ as N } from "./vite-plugin-wasm-helper-D7K_KhUE.js";
let ja, za, Ha;
let __tla = (async () => {
  const Q = "/learn-wgpu/assets/demo_bg-CMnDpdB6.wasm";
  ja = function() {
    return o.run_introduction();
  };
  za = function() {
    return o.run_sorting();
  };
  Ha = function() {
    o.setup_web();
  };
  function $(e) {
    return e.Window;
  }
  function j(e) {
    return e.WorkerGlobalScope;
  }
  function z(e) {
    const _ = e, n = typeof _ == "boolean" ? _ : void 0;
    return d(n) ? 16777215 : n ? 1 : 0;
  }
  function H(e, _) {
    const n = V(_), t = h(n, o.__wbindgen_export, o.__wbindgen_export2), r = y;
    w().setInt32((e >>> 0) + 4, r, true), w().setInt32((e >>> 0) + 0, t, true);
  }
  function X(e) {
    return typeof e == "function";
  }
  function J(e) {
    return e === null;
  }
  function Y(e) {
    return e === void 0;
  }
  function K(e, _) {
    const n = _, t = typeof n == "number" ? n : void 0;
    w().setFloat64((e >>> 0) + 8, d(t) ? 0 : t, true), w().setInt32((e >>> 0) + 0, !d(t), true);
  }
  function Z(e, _) {
    const n = _, t = typeof n == "string" ? n : void 0;
    var r = d(t) ? 0 : h(t, o.__wbindgen_export, o.__wbindgen_export2), b = y;
    w().setInt32((e >>> 0) + 4, b, true), w().setInt32((e >>> 0) + 0, r, true);
  }
  function ee(e, _) {
    throw new Error(s(e, _));
  }
  function _e(e) {
    e._wbg_cb_unref();
  }
  function ne(e, _) {
    e.activeTexture(_ >>> 0);
  }
  function te(e, _) {
    e.activeTexture(_ >>> 0);
  }
  function re(e, _, n) {
    e.attachShader(_, n);
  }
  function be(e, _, n) {
    e.attachShader(_, n);
  }
  function fe(e, _) {
    return e.beginComputePass(_);
  }
  function ae(e, _, n) {
    e.beginQuery(_ >>> 0, n);
  }
  function ce(e, _, n, t, r) {
    e.bindAttribLocation(_, n >>> 0, s(t, r));
  }
  function ue(e, _, n, t, r) {
    e.bindAttribLocation(_, n >>> 0, s(t, r));
  }
  function oe(e, _, n, t, r, b) {
    e.bindBufferRange(_ >>> 0, n >>> 0, t, r, b);
  }
  function ie(e, _, n) {
    e.bindBuffer(_ >>> 0, n);
  }
  function de(e, _, n) {
    e.bindBuffer(_ >>> 0, n);
  }
  function ge(e, _, n) {
    e.bindFramebuffer(_ >>> 0, n);
  }
  function we(e, _, n) {
    e.bindFramebuffer(_ >>> 0, n);
  }
  function se(e, _, n) {
    e.bindRenderbuffer(_ >>> 0, n);
  }
  function me(e, _, n) {
    e.bindRenderbuffer(_ >>> 0, n);
  }
  function le(e, _, n) {
    e.bindSampler(_ >>> 0, n);
  }
  function xe(e, _, n) {
    e.bindTexture(_ >>> 0, n);
  }
  function pe(e, _, n) {
    e.bindTexture(_ >>> 0, n);
  }
  function ye(e, _) {
    e.bindVertexArrayOES(_);
  }
  function Se(e, _) {
    e.bindVertexArray(_);
  }
  function he(e, _, n, t, r) {
    e.blendColor(_, n, t, r);
  }
  function Ie(e, _, n, t, r) {
    e.blendColor(_, n, t, r);
  }
  function ve(e, _, n) {
    e.blendEquationSeparate(_ >>> 0, n >>> 0);
  }
  function De(e, _, n) {
    e.blendEquationSeparate(_ >>> 0, n >>> 0);
  }
  function Ae(e, _) {
    e.blendEquation(_ >>> 0);
  }
  function Pe(e, _) {
    e.blendEquation(_ >>> 0);
  }
  function Me(e, _, n, t, r) {
    e.blendFuncSeparate(_ >>> 0, n >>> 0, t >>> 0, r >>> 0);
  }
  function Be(e, _, n, t, r) {
    e.blendFuncSeparate(_ >>> 0, n >>> 0, t >>> 0, r >>> 0);
  }
  function Fe(e, _, n) {
    e.blendFunc(_ >>> 0, n >>> 0);
  }
  function Te(e, _, n) {
    e.blendFunc(_ >>> 0, n >>> 0);
  }
  function ke(e, _, n, t, r, b, f, a, c, u, m) {
    e.blitFramebuffer(_, n, t, r, b, f, a, c, u >>> 0, m >>> 0);
  }
  function Ee(e, _, n, t) {
    e.bufferData(_ >>> 0, n, t >>> 0);
  }
  function Le(e, _, n, t) {
    e.bufferData(_ >>> 0, n, t >>> 0);
  }
  function Re(e, _, n, t) {
    e.bufferData(_ >>> 0, n, t >>> 0);
  }
  function Oe(e, _, n, t) {
    e.bufferData(_ >>> 0, n, t >>> 0);
  }
  function qe(e, _, n, t) {
    e.bufferSubData(_ >>> 0, n, t);
  }
  function We(e, _, n, t) {
    e.bufferSubData(_ >>> 0, n, t);
  }
  function Ce() {
    return i(function(e, _, n) {
      return e.call(_, n);
    }, arguments);
  }
  function Ve(e, _, n, t, r) {
    e.clearBufferfv(_ >>> 0, n, x(t, r));
  }
  function Ge(e, _, n, t, r) {
    e.clearBufferiv(_ >>> 0, n, S(t, r));
  }
  function Ue(e, _, n, t, r) {
    e.clearBufferuiv(_ >>> 0, n, v(t, r));
  }
  function Ne(e, _) {
    e.clearDepth(_);
  }
  function Qe(e, _) {
    e.clearDepth(_);
  }
  function $e(e, _) {
    e.clearStencil(_);
  }
  function je(e, _) {
    e.clearStencil(_);
  }
  function ze(e, _) {
    e.clear(_ >>> 0);
  }
  function He(e, _) {
    e.clear(_ >>> 0);
  }
  function Xe(e, _, n, t) {
    return e.clientWaitSync(_, n >>> 0, t >>> 0);
  }
  function Je(e, _, n, t, r) {
    e.colorMask(_ !== 0, n !== 0, t !== 0, r !== 0);
  }
  function Ye(e, _, n, t, r) {
    e.colorMask(_ !== 0, n !== 0, t !== 0, r !== 0);
  }
  function Ke(e, _) {
    e.compileShader(_);
  }
  function Ze(e, _) {
    e.compileShader(_);
  }
  function e_(e, _, n, t, r, b, f, a, c) {
    e.compressedTexSubImage2D(_ >>> 0, n, t, r, b, f, a >>> 0, c);
  }
  function __(e, _, n, t, r, b, f, a, c, u) {
    e.compressedTexSubImage2D(_ >>> 0, n, t, r, b, f, a >>> 0, c, u);
  }
  function n_(e, _, n, t, r, b, f, a, c) {
    e.compressedTexSubImage2D(_ >>> 0, n, t, r, b, f, a >>> 0, c);
  }
  function t_(e, _, n, t, r, b, f, a, c, u, m, p) {
    e.compressedTexSubImage3D(_ >>> 0, n, t, r, b, f, a, c, u >>> 0, m, p);
  }
  function r_(e, _, n, t, r, b, f, a, c, u, m) {
    e.compressedTexSubImage3D(_ >>> 0, n, t, r, b, f, a, c, u >>> 0, m);
  }
  function b_() {
    return i(function(e, _) {
      e.configure(_);
    }, arguments);
  }
  function f_(e, _, n, t, r, b) {
    e.copyBufferSubData(_ >>> 0, n >>> 0, t, r, b);
  }
  function a_() {
    return i(function(e, _, n, t, r) {
      e.copyBufferToBuffer(_, n, t, r);
    }, arguments);
  }
  function c_() {
    return i(function(e, _, n, t, r, b) {
      e.copyBufferToBuffer(_, n, t, r, b);
    }, arguments);
  }
  function u_(e, _, n, t, r, b, f, a, c) {
    e.copyTexSubImage2D(_ >>> 0, n, t, r, b, f, a, c);
  }
  function o_(e, _, n, t, r, b, f, a, c) {
    e.copyTexSubImage2D(_ >>> 0, n, t, r, b, f, a, c);
  }
  function i_(e, _, n, t, r, b, f, a, c, u) {
    e.copyTexSubImage3D(_ >>> 0, n, t, r, b, f, a, c, u);
  }
  function d_(e, _) {
    return e.createBindGroup(_);
  }
  function g_(e) {
    const _ = e.createBuffer();
    return d(_) ? 0 : g(_);
  }
  function w_() {
    return i(function(e, _) {
      return e.createBuffer(_);
    }, arguments);
  }
  function s_(e) {
    const _ = e.createBuffer();
    return d(_) ? 0 : g(_);
  }
  function m_(e, _) {
    return e.createCommandEncoder(_);
  }
  function l_(e, _) {
    return e.createComputePipeline(_);
  }
  function x_(e) {
    const _ = e.createFramebuffer();
    return d(_) ? 0 : g(_);
  }
  function p_(e) {
    const _ = e.createFramebuffer();
    return d(_) ? 0 : g(_);
  }
  function y_(e) {
    const _ = e.createProgram();
    return d(_) ? 0 : g(_);
  }
  function S_(e) {
    const _ = e.createProgram();
    return d(_) ? 0 : g(_);
  }
  function h_(e) {
    const _ = e.createQuery();
    return d(_) ? 0 : g(_);
  }
  function I_(e) {
    const _ = e.createRenderbuffer();
    return d(_) ? 0 : g(_);
  }
  function v_(e) {
    const _ = e.createRenderbuffer();
    return d(_) ? 0 : g(_);
  }
  function D_(e) {
    const _ = e.createSampler();
    return d(_) ? 0 : g(_);
  }
  function A_(e, _) {
    return e.createShaderModule(_);
  }
  function P_(e, _) {
    const n = e.createShader(_ >>> 0);
    return d(n) ? 0 : g(n);
  }
  function M_(e, _) {
    const n = e.createShader(_ >>> 0);
    return d(n) ? 0 : g(n);
  }
  function B_(e) {
    const _ = e.createTexture();
    return d(_) ? 0 : g(_);
  }
  function F_(e) {
    const _ = e.createTexture();
    return d(_) ? 0 : g(_);
  }
  function T_(e) {
    const _ = e.createVertexArrayOES();
    return d(_) ? 0 : g(_);
  }
  function k_(e) {
    const _ = e.createVertexArray();
    return d(_) ? 0 : g(_);
  }
  function E_(e, _) {
    e.cullFace(_ >>> 0);
  }
  function L_(e, _) {
    e.cullFace(_ >>> 0);
  }
  function R_(e) {
    console.debug(e);
  }
  function O_(e, _) {
    e.deleteBuffer(_);
  }
  function q_(e, _) {
    e.deleteBuffer(_);
  }
  function W_(e, _) {
    e.deleteFramebuffer(_);
  }
  function C_(e, _) {
    e.deleteFramebuffer(_);
  }
  function V_(e, _) {
    e.deleteProgram(_);
  }
  function G_(e, _) {
    e.deleteProgram(_);
  }
  function U_(e, _) {
    e.deleteQuery(_);
  }
  function N_(e, _) {
    e.deleteRenderbuffer(_);
  }
  function Q_(e, _) {
    e.deleteRenderbuffer(_);
  }
  function $_(e, _) {
    e.deleteSampler(_);
  }
  function j_(e, _) {
    e.deleteShader(_);
  }
  function z_(e, _) {
    e.deleteShader(_);
  }
  function H_(e, _) {
    e.deleteSync(_);
  }
  function X_(e, _) {
    e.deleteTexture(_);
  }
  function J_(e, _) {
    e.deleteTexture(_);
  }
  function Y_(e, _) {
    e.deleteVertexArrayOES(_);
  }
  function K_(e, _) {
    e.deleteVertexArray(_);
  }
  function Z_(e, _) {
    e.depthFunc(_ >>> 0);
  }
  function en(e, _) {
    e.depthFunc(_ >>> 0);
  }
  function _n(e, _) {
    e.depthMask(_ !== 0);
  }
  function nn(e, _) {
    e.depthMask(_ !== 0);
  }
  function tn(e, _, n) {
    e.depthRange(_, n);
  }
  function rn(e, _, n) {
    e.depthRange(_, n);
  }
  function bn(e, _) {
    e.disableVertexAttribArray(_ >>> 0);
  }
  function fn(e, _) {
    e.disableVertexAttribArray(_ >>> 0);
  }
  function an(e, _) {
    e.disable(_ >>> 0);
  }
  function cn(e, _) {
    e.disable(_ >>> 0);
  }
  function un(e, _, n, t) {
    e.dispatchWorkgroups(_ >>> 0, n >>> 0, t >>> 0);
  }
  function on(e) {
    const _ = e.document;
    return d(_) ? 0 : g(_);
  }
  function dn(e, _, n, t, r) {
    e.drawArraysInstancedANGLE(_ >>> 0, n, t, r);
  }
  function gn(e, _, n, t, r) {
    e.drawArraysInstanced(_ >>> 0, n, t, r);
  }
  function wn(e, _, n, t) {
    e.drawArrays(_ >>> 0, n, t);
  }
  function sn(e, _, n, t) {
    e.drawArrays(_ >>> 0, n, t);
  }
  function mn(e, _) {
    e.drawBuffersWEBGL(_);
  }
  function ln(e, _) {
    e.drawBuffers(_);
  }
  function xn(e, _, n, t, r, b) {
    e.drawElementsInstancedANGLE(_ >>> 0, n, t >>> 0, r, b);
  }
  function pn(e, _, n, t, r, b) {
    e.drawElementsInstanced(_ >>> 0, n, t >>> 0, r, b);
  }
  function yn(e, _) {
    e.enableVertexAttribArray(_ >>> 0);
  }
  function Sn(e, _) {
    e.enableVertexAttribArray(_ >>> 0);
  }
  function hn(e, _) {
    e.enable(_ >>> 0);
  }
  function In(e, _) {
    e.enable(_ >>> 0);
  }
  function vn(e, _) {
    e.endQuery(_ >>> 0);
  }
  function Dn(e) {
    e.end();
  }
  function An(e, _) {
    let n, t;
    try {
      n = e, t = _, console.error(s(e, _));
    } finally {
      o.__wbindgen_export3(n, t, 1);
    }
  }
  function Pn(e) {
    console.error(e);
  }
  function Mn(e, _, n) {
    const t = e.fenceSync(_ >>> 0, n >>> 0);
    return d(t) ? 0 : g(t);
  }
  function Bn(e, _) {
    return e.finish(_);
  }
  function Fn(e) {
    e.finish();
  }
  function Tn(e) {
    return e.finish();
  }
  function kn(e) {
    e.finish();
  }
  function En(e) {
    e.flush();
  }
  function Ln(e) {
    e.flush();
  }
  function Rn(e, _, n, t, r) {
    e.framebufferRenderbuffer(_ >>> 0, n >>> 0, t >>> 0, r);
  }
  function On(e, _, n, t, r) {
    e.framebufferRenderbuffer(_ >>> 0, n >>> 0, t >>> 0, r);
  }
  function qn(e, _, n, t, r, b) {
    e.framebufferTexture2D(_ >>> 0, n >>> 0, t >>> 0, r, b);
  }
  function Wn(e, _, n, t, r, b) {
    e.framebufferTexture2D(_ >>> 0, n >>> 0, t >>> 0, r, b);
  }
  function Cn(e, _, n, t, r, b) {
    e.framebufferTextureLayer(_ >>> 0, n >>> 0, t, r, b);
  }
  function Vn(e, _, n, t, r, b, f) {
    e.framebufferTextureMultiviewOVR(_ >>> 0, n >>> 0, t, r, b, f);
  }
  function Gn(e, _) {
    e.frontFace(_ >>> 0);
  }
  function Un(e, _) {
    e.frontFace(_ >>> 0);
  }
  function Nn(e, _) {
    return e.getBindGroupLayout(_ >>> 0);
  }
  function Qn(e, _, n, t) {
    e.getBufferSubData(_ >>> 0, n, t);
  }
  function $n() {
    return i(function(e, _, n) {
      const t = e.getContext(s(_, n));
      return d(t) ? 0 : g(t);
    }, arguments);
  }
  function jn() {
    return i(function(e, _, n, t) {
      const r = e.getContext(s(_, n), t);
      return d(r) ? 0 : g(r);
    }, arguments);
  }
  function zn() {
    return i(function(e, _, n, t) {
      const r = e.getContext(s(_, n), t);
      return d(r) ? 0 : g(r);
    }, arguments);
  }
  function Hn() {
    return i(function(e, _, n) {
      const t = e.getExtension(s(_, n));
      return d(t) ? 0 : g(t);
    }, arguments);
  }
  function Xn() {
    return i(function(e, _, n) {
      return e.getIndexedParameter(_ >>> 0, n >>> 0);
    }, arguments);
  }
  function Jn() {
    return i(function(e, _, n) {
      return e.getMappedRange(_, n);
    }, arguments);
  }
  function Yn() {
    return i(function(e, _) {
      return e.getParameter(_ >>> 0);
    }, arguments);
  }
  function Kn() {
    return i(function(e, _) {
      return e.getParameter(_ >>> 0);
    }, arguments);
  }
  function Zn(e, _, n) {
    const t = _.getProgramInfoLog(n);
    var r = d(t) ? 0 : h(t, o.__wbindgen_export, o.__wbindgen_export2), b = y;
    w().setInt32((e >>> 0) + 4, b, true), w().setInt32((e >>> 0) + 0, r, true);
  }
  function et(e, _, n) {
    const t = _.getProgramInfoLog(n);
    var r = d(t) ? 0 : h(t, o.__wbindgen_export, o.__wbindgen_export2), b = y;
    w().setInt32((e >>> 0) + 4, b, true), w().setInt32((e >>> 0) + 0, r, true);
  }
  function _t(e, _, n) {
    return e.getProgramParameter(_, n >>> 0);
  }
  function nt(e, _, n) {
    return e.getProgramParameter(_, n >>> 0);
  }
  function tt(e, _, n) {
    return e.getQueryParameter(_, n >>> 0);
  }
  function rt(e, _, n) {
    const t = _.getShaderInfoLog(n);
    var r = d(t) ? 0 : h(t, o.__wbindgen_export, o.__wbindgen_export2), b = y;
    w().setInt32((e >>> 0) + 4, b, true), w().setInt32((e >>> 0) + 0, r, true);
  }
  function bt(e, _, n) {
    const t = _.getShaderInfoLog(n);
    var r = d(t) ? 0 : h(t, o.__wbindgen_export, o.__wbindgen_export2), b = y;
    w().setInt32((e >>> 0) + 4, b, true), w().setInt32((e >>> 0) + 0, r, true);
  }
  function ft(e, _, n) {
    return e.getShaderParameter(_, n >>> 0);
  }
  function at(e, _, n) {
    return e.getShaderParameter(_, n >>> 0);
  }
  function ct(e) {
    const _ = e.getSupportedExtensions();
    return d(_) ? 0 : g(_);
  }
  function ut(e) {
    const _ = e.getSupportedProfiles();
    return d(_) ? 0 : g(_);
  }
  function ot(e, _, n) {
    return e.getSyncParameter(_, n >>> 0);
  }
  function it(e, _, n, t) {
    return e.getUniformBlockIndex(_, s(n, t));
  }
  function dt(e, _, n, t) {
    const r = e.getUniformLocation(_, s(n, t));
    return d(r) ? 0 : g(r);
  }
  function gt(e, _, n, t) {
    const r = e.getUniformLocation(_, s(n, t));
    return d(r) ? 0 : g(r);
  }
  function wt(e, _) {
    return e[_ >>> 0];
  }
  function st(e) {
    return e.gpu;
  }
  function mt(e, _, n) {
    return e.includes(_, n);
  }
  function lt(e) {
    console.info(e);
  }
  function xt(e) {
    let _;
    try {
      _ = e instanceof HTMLCanvasElement;
    } catch {
      _ = false;
    }
    return _;
  }
  function pt(e) {
    let _;
    try {
      _ = e instanceof WebGL2RenderingContext;
    } catch {
      _ = false;
    }
    return _;
  }
  function yt(e) {
    let _;
    try {
      _ = e instanceof Window;
    } catch {
      _ = false;
    }
    return _;
  }
  function St() {
    return i(function(e, _, n) {
      e.invalidateFramebuffer(_ >>> 0, n);
    }, arguments);
  }
  function ht(e, _) {
    return Object.is(e, _);
  }
  function It(e, _) {
    const n = _.label, t = h(n, o.__wbindgen_export, o.__wbindgen_export2), r = y;
    w().setInt32((e >>> 0) + 4, r, true), w().setInt32((e >>> 0) + 0, t, true);
  }
  function vt(e) {
    return e.length;
  }
  function Dt(e) {
    return e.length;
  }
  function At(e, _) {
    e.linkProgram(_);
  }
  function Pt(e, _) {
    e.linkProgram(_);
  }
  function Mt(e) {
    console.log(e);
  }
  function Bt(e, _, n, t) {
    return e.mapAsync(_ >>> 0, n, t);
  }
  function Ft(e) {
    return e.navigator;
  }
  function Tt(e) {
    return e.navigator;
  }
  function kt() {
    return i(function(e, _) {
      return new OffscreenCanvas(e >>> 0, _ >>> 0);
    }, arguments);
  }
  function Et() {
    return new Array();
  }
  function Lt() {
    return new Error();
  }
  function Rt() {
    return new Object();
  }
  function Ot() {
    return new Object();
  }
  function qt(e, _) {
    try {
      var n = {
        a: e,
        b: _
      }, t = (b, f) => {
        const a = n.a;
        n.a = 0;
        try {
          return ta(a, n.b, b, f);
        } finally {
          n.a = a;
        }
      };
      return new Promise(t);
    } finally {
      n.a = 0;
    }
  }
  function Wt(e, _, n) {
    return new Uint8Array(e, _ >>> 0, n >>> 0);
  }
  function Ct(e) {
    return Array.of(e);
  }
  function Vt(e) {
    return e.onSubmittedWorkDone();
  }
  function Gt(e, _, n) {
    e.pixelStorei(_ >>> 0, n);
  }
  function Ut(e, _, n) {
    e.pixelStorei(_ >>> 0, n);
  }
  function Nt(e, _, n) {
    e.polygonOffset(_, n);
  }
  function Qt(e, _, n) {
    e.polygonOffset(_, n);
  }
  function $t(e, _, n) {
    Uint8Array.prototype.set.call(G(e, _), n);
  }
  function jt(e, _) {
    return e.push(_);
  }
  function zt(e, _, n) {
    e.queryCounterEXT(_, n >>> 0);
  }
  function Ht() {
    return i(function(e, _, n) {
      const t = e.querySelector(s(_, n));
      return d(t) ? 0 : g(t);
    }, arguments);
  }
  function Xt(e) {
    return e.queueMicrotask;
  }
  function Jt(e) {
    queueMicrotask(e);
  }
  function Yt(e) {
    return e.queue;
  }
  function Kt(e, _) {
    e.readBuffer(_ >>> 0);
  }
  function Zt() {
    return i(function(e, _, n, t, r, b, f, a) {
      e.readPixels(_, n, t, r, b >>> 0, f >>> 0, a);
    }, arguments);
  }
  function er() {
    return i(function(e, _, n, t, r, b, f, a) {
      e.readPixels(_, n, t, r, b >>> 0, f >>> 0, a);
    }, arguments);
  }
  function _r() {
    return i(function(e, _, n, t, r, b, f, a) {
      e.readPixels(_, n, t, r, b >>> 0, f >>> 0, a);
    }, arguments);
  }
  function nr(e, _, n, t, r, b) {
    e.renderbufferStorageMultisample(_ >>> 0, n, t >>> 0, r, b);
  }
  function tr(e, _, n, t, r) {
    e.renderbufferStorage(_ >>> 0, n >>> 0, t, r);
  }
  function rr(e, _, n, t, r) {
    e.renderbufferStorage(_ >>> 0, n >>> 0, t, r);
  }
  function br(e, _) {
    return e.requestAdapter(_);
  }
  function fr(e, _) {
    return e.requestDevice(_);
  }
  function ar(e) {
    return Promise.resolve(e);
  }
  function cr(e, _, n, t) {
    e.samplerParameterf(_, n >>> 0, t);
  }
  function ur(e, _, n, t) {
    e.samplerParameteri(_, n >>> 0, t);
  }
  function or(e, _, n, t, r) {
    e.scissor(_, n, t, r);
  }
  function ir(e, _, n, t, r) {
    e.scissor(_, n, t, r);
  }
  function dr(e, _, n) {
    e.setBindGroup(_ >>> 0, n);
  }
  function gr() {
    return i(function(e, _, n, t, r, b, f) {
      e.setBindGroup(_ >>> 0, n, v(t, r), b, f >>> 0);
    }, arguments);
  }
  function wr(e, _) {
    e.setPipeline(_);
  }
  function sr(e, _, n) {
    e.set(_, n >>> 0);
  }
  function mr() {
    return i(function(e, _, n) {
      return Reflect.set(e, _, n);
    }, arguments);
  }
  function lr(e, _) {
    e.beginningOfPassWriteIndex = _ >>> 0;
  }
  function xr(e, _) {
    e.binding = _ >>> 0;
  }
  function pr(e, _) {
    e.buffer = _;
  }
  function yr(e, _, n) {
    e.code = s(_, n);
  }
  function Sr(e, _) {
    e.compute = _;
  }
  function hr(e, _) {
    e.defaultQueue = _;
  }
  function Ir(e, _) {
    e.device = _;
  }
  function vr(e, _) {
    e.endOfPassWriteIndex = _ >>> 0;
  }
  function Dr(e, _, n) {
    e.entries = W(_, n);
  }
  function Ar(e, _, n) {
    e.entryPoint = s(_, n);
  }
  function Pr(e, _) {
    e.format = oa[_];
  }
  function Mr(e, _) {
    e.height = _ >>> 0;
  }
  function Br(e, _) {
    e.height = _ >>> 0;
  }
  function Fr(e, _, n) {
    e.label = s(_, n);
  }
  function Tr(e, _, n) {
    e.label = s(_, n);
  }
  function kr(e, _, n) {
    e.label = s(_, n);
  }
  function Er(e, _, n) {
    e.label = s(_, n);
  }
  function Lr(e, _, n) {
    e.label = s(_, n);
  }
  function Rr(e, _, n) {
    e.label = s(_, n);
  }
  function Or(e, _, n) {
    e.label = s(_, n);
  }
  function qr(e, _, n) {
    e.label = s(_, n);
  }
  function Wr(e, _, n) {
    e.label = s(_, n);
  }
  function Cr(e, _) {
    e.layout = _;
  }
  function Vr(e, _) {
    e.layout = _;
  }
  function Gr(e, _) {
    e.layout = ca[_];
  }
  function Ur(e, _) {
    e.mappedAtCreation = _ !== 0;
  }
  function Nr(e, _) {
    e.module = _;
  }
  function Qr(e, _) {
    e.offset = _;
  }
  function $r(e, _) {
    e.powerPreference = ua[_];
  }
  function jr(e, _) {
    e.querySet = _;
  }
  function zr(e, _, n) {
    e.requiredFeatures = W(_, n);
  }
  function Hr(e, _) {
    e.requiredLimits = _;
  }
  function Xr(e, _) {
    e.resource = _;
  }
  function Jr(e, _) {
    e.resource = _;
  }
  function Yr(e, _) {
    e.resource = _;
  }
  function Kr(e, _) {
    e.resource = _;
  }
  function Zr(e, _) {
    e.size = _;
  }
  function eb(e, _) {
    e.size = _;
  }
  function _b(e, _) {
    e.timestampWrites = _;
  }
  function nb(e, _) {
    e.usage = _ >>> 0;
  }
  function tb(e, _) {
    e.width = _ >>> 0;
  }
  function rb(e, _) {
    e.width = _ >>> 0;
  }
  function bb(e, _, n, t) {
    e.shaderSource(_, s(n, t));
  }
  function fb(e, _, n, t) {
    e.shaderSource(_, s(n, t));
  }
  function ab(e, _) {
    const n = _.stack, t = h(n, o.__wbindgen_export, o.__wbindgen_export2), r = y;
    w().setInt32((e >>> 0) + 4, r, true), w().setInt32((e >>> 0) + 0, t, true);
  }
  function cb() {
    const e = typeof globalThis > "u" ? void 0 : globalThis;
    return d(e) ? 0 : g(e);
  }
  function ub() {
    const e = typeof global > "u" ? void 0 : global;
    return d(e) ? 0 : g(e);
  }
  function ob() {
    const e = typeof self > "u" ? void 0 : self;
    return d(e) ? 0 : g(e);
  }
  function ib() {
    const e = typeof window > "u" ? void 0 : window;
    return d(e) ? 0 : g(e);
  }
  function db(e, _, n, t, r) {
    e.stencilFuncSeparate(_ >>> 0, n >>> 0, t, r >>> 0);
  }
  function gb(e, _, n, t, r) {
    e.stencilFuncSeparate(_ >>> 0, n >>> 0, t, r >>> 0);
  }
  function wb(e, _, n) {
    e.stencilMaskSeparate(_ >>> 0, n >>> 0);
  }
  function sb(e, _, n) {
    e.stencilMaskSeparate(_ >>> 0, n >>> 0);
  }
  function mb(e, _) {
    e.stencilMask(_ >>> 0);
  }
  function lb(e, _) {
    e.stencilMask(_ >>> 0);
  }
  function xb(e, _, n, t, r) {
    e.stencilOpSeparate(_ >>> 0, n >>> 0, t >>> 0, r >>> 0);
  }
  function pb(e, _, n, t, r) {
    e.stencilOpSeparate(_ >>> 0, n >>> 0, t >>> 0, r >>> 0);
  }
  function yb(e, _, n) {
    e.submit(W(_, n));
  }
  function Sb() {
    return i(function(e, _, n, t, r, b, f, a, c, u) {
      e.texImage2D(_ >>> 0, n, t, r, b, f, a >>> 0, c >>> 0, u);
    }, arguments);
  }
  function hb() {
    return i(function(e, _, n, t, r, b, f, a, c, u) {
      e.texImage2D(_ >>> 0, n, t, r, b, f, a >>> 0, c >>> 0, u);
    }, arguments);
  }
  function Ib() {
    return i(function(e, _, n, t, r, b, f, a, c, u) {
      e.texImage2D(_ >>> 0, n, t, r, b, f, a >>> 0, c >>> 0, u);
    }, arguments);
  }
  function vb() {
    return i(function(e, _, n, t, r, b, f, a, c, u, m) {
      e.texImage3D(_ >>> 0, n, t, r, b, f, a, c >>> 0, u >>> 0, m);
    }, arguments);
  }
  function Db() {
    return i(function(e, _, n, t, r, b, f, a, c, u, m) {
      e.texImage3D(_ >>> 0, n, t, r, b, f, a, c >>> 0, u >>> 0, m);
    }, arguments);
  }
  function Ab(e, _, n, t) {
    e.texParameteri(_ >>> 0, n >>> 0, t);
  }
  function Pb(e, _, n, t) {
    e.texParameteri(_ >>> 0, n >>> 0, t);
  }
  function Mb(e, _, n, t, r, b) {
    e.texStorage2D(_ >>> 0, n, t >>> 0, r, b);
  }
  function Bb(e, _, n, t, r, b, f) {
    e.texStorage3D(_ >>> 0, n, t >>> 0, r, b, f);
  }
  function Fb() {
    return i(function(e, _, n, t, r, b, f, a, c, u) {
      e.texSubImage2D(_ >>> 0, n, t, r, b, f, a >>> 0, c >>> 0, u);
    }, arguments);
  }
  function Tb() {
    return i(function(e, _, n, t, r, b, f, a, c, u) {
      e.texSubImage2D(_ >>> 0, n, t, r, b, f, a >>> 0, c >>> 0, u);
    }, arguments);
  }
  function kb() {
    return i(function(e, _, n, t, r, b, f, a, c, u) {
      e.texSubImage2D(_ >>> 0, n, t, r, b, f, a >>> 0, c >>> 0, u);
    }, arguments);
  }
  function Eb() {
    return i(function(e, _, n, t, r, b, f, a, c, u) {
      e.texSubImage2D(_ >>> 0, n, t, r, b, f, a >>> 0, c >>> 0, u);
    }, arguments);
  }
  function Lb() {
    return i(function(e, _, n, t, r, b, f, a, c, u) {
      e.texSubImage2D(_ >>> 0, n, t, r, b, f, a >>> 0, c >>> 0, u);
    }, arguments);
  }
  function Rb() {
    return i(function(e, _, n, t, r, b, f, a, c, u) {
      e.texSubImage2D(_ >>> 0, n, t, r, b, f, a >>> 0, c >>> 0, u);
    }, arguments);
  }
  function Ob() {
    return i(function(e, _, n, t, r, b, f, a, c, u) {
      e.texSubImage2D(_ >>> 0, n, t, r, b, f, a >>> 0, c >>> 0, u);
    }, arguments);
  }
  function qb() {
    return i(function(e, _, n, t, r, b, f, a, c, u) {
      e.texSubImage2D(_ >>> 0, n, t, r, b, f, a >>> 0, c >>> 0, u);
    }, arguments);
  }
  function Wb() {
    return i(function(e, _, n, t, r, b, f, a, c, u) {
      e.texSubImage2D(_ >>> 0, n, t, r, b, f, a >>> 0, c >>> 0, u);
    }, arguments);
  }
  function Cb() {
    return i(function(e, _, n, t, r, b, f, a, c, u, m, p) {
      e.texSubImage3D(_ >>> 0, n, t, r, b, f, a, c, u >>> 0, m >>> 0, p);
    }, arguments);
  }
  function Vb() {
    return i(function(e, _, n, t, r, b, f, a, c, u, m, p) {
      e.texSubImage3D(_ >>> 0, n, t, r, b, f, a, c, u >>> 0, m >>> 0, p);
    }, arguments);
  }
  function Gb() {
    return i(function(e, _, n, t, r, b, f, a, c, u, m, p) {
      e.texSubImage3D(_ >>> 0, n, t, r, b, f, a, c, u >>> 0, m >>> 0, p);
    }, arguments);
  }
  function Ub() {
    return i(function(e, _, n, t, r, b, f, a, c, u, m, p) {
      e.texSubImage3D(_ >>> 0, n, t, r, b, f, a, c, u >>> 0, m >>> 0, p);
    }, arguments);
  }
  function Nb() {
    return i(function(e, _, n, t, r, b, f, a, c, u, m, p) {
      e.texSubImage3D(_ >>> 0, n, t, r, b, f, a, c, u >>> 0, m >>> 0, p);
    }, arguments);
  }
  function Qb() {
    return i(function(e, _, n, t, r, b, f, a, c, u, m, p) {
      e.texSubImage3D(_ >>> 0, n, t, r, b, f, a, c, u >>> 0, m >>> 0, p);
    }, arguments);
  }
  function $b() {
    return i(function(e, _, n, t, r, b, f, a, c, u, m, p) {
      e.texSubImage3D(_ >>> 0, n, t, r, b, f, a, c, u >>> 0, m >>> 0, p);
    }, arguments);
  }
  function jb() {
    return i(function(e, _, n, t, r, b, f, a, c, u, m, p) {
      e.texSubImage3D(_ >>> 0, n, t, r, b, f, a, c, u >>> 0, m >>> 0, p);
    }, arguments);
  }
  function zb(e, _, n) {
    return e.then(_, n);
  }
  function Hb(e, _) {
    return e.then(_);
  }
  function Xb(e) {
    e.unconfigure();
  }
  function Jb(e, _, n) {
    e.uniform1f(_, n);
  }
  function Yb(e, _, n) {
    e.uniform1f(_, n);
  }
  function Kb(e, _, n) {
    e.uniform1i(_, n);
  }
  function Zb(e, _, n) {
    e.uniform1i(_, n);
  }
  function ef(e, _, n) {
    e.uniform1ui(_, n >>> 0);
  }
  function _f(e, _, n, t) {
    e.uniform2fv(_, x(n, t));
  }
  function nf(e, _, n, t) {
    e.uniform2fv(_, x(n, t));
  }
  function tf(e, _, n, t) {
    e.uniform2iv(_, S(n, t));
  }
  function rf(e, _, n, t) {
    e.uniform2iv(_, S(n, t));
  }
  function bf(e, _, n, t) {
    e.uniform2uiv(_, v(n, t));
  }
  function ff(e, _, n, t) {
    e.uniform3fv(_, x(n, t));
  }
  function af(e, _, n, t) {
    e.uniform3fv(_, x(n, t));
  }
  function cf(e, _, n, t) {
    e.uniform3iv(_, S(n, t));
  }
  function uf(e, _, n, t) {
    e.uniform3iv(_, S(n, t));
  }
  function of(e, _, n, t) {
    e.uniform3uiv(_, v(n, t));
  }
  function df(e, _, n, t, r, b) {
    e.uniform4f(_, n, t, r, b);
  }
  function gf(e, _, n, t, r, b) {
    e.uniform4f(_, n, t, r, b);
  }
  function wf(e, _, n, t) {
    e.uniform4fv(_, x(n, t));
  }
  function sf(e, _, n, t) {
    e.uniform4fv(_, x(n, t));
  }
  function mf(e, _, n, t) {
    e.uniform4iv(_, S(n, t));
  }
  function lf(e, _, n, t) {
    e.uniform4iv(_, S(n, t));
  }
  function xf(e, _, n, t) {
    e.uniform4uiv(_, v(n, t));
  }
  function pf(e, _, n, t) {
    e.uniformBlockBinding(_, n >>> 0, t >>> 0);
  }
  function yf(e, _, n, t, r) {
    e.uniformMatrix2fv(_, n !== 0, x(t, r));
  }
  function Sf(e, _, n, t, r) {
    e.uniformMatrix2fv(_, n !== 0, x(t, r));
  }
  function hf(e, _, n, t, r) {
    e.uniformMatrix2x3fv(_, n !== 0, x(t, r));
  }
  function If(e, _, n, t, r) {
    e.uniformMatrix2x4fv(_, n !== 0, x(t, r));
  }
  function vf(e, _, n, t, r) {
    e.uniformMatrix3fv(_, n !== 0, x(t, r));
  }
  function Df(e, _, n, t, r) {
    e.uniformMatrix3fv(_, n !== 0, x(t, r));
  }
  function Af(e, _, n, t, r) {
    e.uniformMatrix3x2fv(_, n !== 0, x(t, r));
  }
  function Pf(e, _, n, t, r) {
    e.uniformMatrix3x4fv(_, n !== 0, x(t, r));
  }
  function Mf(e, _, n, t, r) {
    e.uniformMatrix4fv(_, n !== 0, x(t, r));
  }
  function Bf(e, _, n, t, r) {
    e.uniformMatrix4fv(_, n !== 0, x(t, r));
  }
  function Ff(e, _, n, t, r) {
    e.uniformMatrix4x2fv(_, n !== 0, x(t, r));
  }
  function Tf(e, _, n, t, r) {
    e.uniformMatrix4x3fv(_, n !== 0, x(t, r));
  }
  function kf(e) {
    e.unmap();
  }
  function Ef(e, _) {
    e.useProgram(_);
  }
  function Lf(e, _) {
    e.useProgram(_);
  }
  function Rf(e, _, n) {
    e.vertexAttribDivisorANGLE(_ >>> 0, n >>> 0);
  }
  function Of(e, _, n) {
    e.vertexAttribDivisor(_ >>> 0, n >>> 0);
  }
  function qf(e, _, n, t, r, b) {
    e.vertexAttribIPointer(_ >>> 0, n, t >>> 0, r, b);
  }
  function Wf(e, _, n, t, r, b, f) {
    e.vertexAttribPointer(_ >>> 0, n, t >>> 0, r !== 0, b, f);
  }
  function Cf(e, _, n, t, r, b, f) {
    e.vertexAttribPointer(_ >>> 0, n, t >>> 0, r !== 0, b, f);
  }
  function Vf(e, _, n, t, r) {
    e.viewport(_, n, t, r);
  }
  function Gf(e, _, n, t, r) {
    e.viewport(_, n, t, r);
  }
  function Uf(e) {
    console.warn(e);
  }
  function Nf(e, _) {
    return R(e, _, ra);
  }
  function Qf(e, _) {
    return R(e, _, ba);
  }
  function $f(e, _) {
    return R(e, _, fa);
  }
  function jf(e, _) {
    return R(e, _, aa);
  }
  function zf(e) {
    return e;
  }
  function Hf(e, _) {
    return x(e, _);
  }
  function Xf(e, _) {
    return ia(e, _);
  }
  function Jf(e, _) {
    return S(e, _);
  }
  function Yf(e, _) {
    return da(e, _);
  }
  function Kf(e, _) {
    return ga(e, _);
  }
  function Zf(e, _) {
    return v(e, _);
  }
  function ea(e, _) {
    return G(e, _);
  }
  function _a(e, _) {
    return s(e, _);
  }
  function na() {
    const e = o.__wbindgen_externrefs;
    e.set(0, void 0), e.set(1024, void 0), e.set(1025, null), e.set(1026, true), e.set(1027, false);
  }
  function ta(e, _, n, t) {
    o.__wasm_bindgen_func_elem_8890(e, _, n, t);
  }
  function ra(e, _, n) {
    try {
      const b = o.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      o.__wasm_bindgen_func_elem_8888(b, e, _, n);
      var t = w().getInt32(b + 0, true), r = w().getInt32(b + 4, true);
      if (r) throw O(t);
    } finally {
      o.__wbindgen_add_to_stack_pointer(16);
    }
  }
  function ba(e, _, n) {
    try {
      const b = o.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      o.__wasm_bindgen_func_elem_1431(b, e, _, n);
      var t = w().getInt32(b + 0, true), r = w().getInt32(b + 4, true);
      if (r) throw O(t);
    } finally {
      o.__wbindgen_add_to_stack_pointer(16);
    }
  }
  function fa(e, _, n) {
    try {
      const b = o.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      o.__wasm_bindgen_func_elem_1431_6(b, e, _, n);
      var t = w().getInt32(b + 0, true), r = w().getInt32(b + 4, true);
      if (r) throw O(t);
    } finally {
      o.__wbindgen_add_to_stack_pointer(16);
    }
  }
  function aa(e, _, n) {
    try {
      const b = o.__wbindgen_add_to_stack_pointer(-16) >>> 0;
      o.__wasm_bindgen_func_elem_1431_7(b, e, _, n);
      var t = w().getInt32(b + 0, true), r = w().getInt32(b + 4, true);
      if (r) throw O(t);
    } finally {
      o.__wbindgen_add_to_stack_pointer(16);
    }
  }
  const ca = [
    "auto"
  ], ua = [
    "low-power",
    "high-performance"
  ], oa = [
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
  ];
  function g(e) {
    const _ = o.__wbindgen_export5();
    return o.__wbindgen_externrefs.set(_, e), _;
  }
  const C = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((e) => o.__wbindgen_export6(e.a, e.b));
  function V(e) {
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
        if (Array.isArray(e)) return "[" + Array.from(e, V).join(", ") + "]";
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
  function x(e, _) {
    return e = e >>> 0, wa().subarray(e / 4, e / 4 + _);
  }
  function ia(e, _) {
    return e = e >>> 0, sa().subarray(e / 2, e / 2 + _);
  }
  function S(e, _) {
    return e = e >>> 0, ma().subarray(e / 4, e / 4 + _);
  }
  function da(e, _) {
    return e = e >>> 0, la().subarray(e / 1, e / 1 + _);
  }
  function W(e, _) {
    e = e >>> 0;
    const n = w(), t = [];
    for (let r = e; r < e + 4 * _; r += 4) t.push(o.__wbindgen_externrefs.get(n.getUint32(r, true)));
    return t;
  }
  function ga(e, _) {
    return e = e >>> 0, xa().subarray(e / 2, e / 2 + _);
  }
  function v(e, _) {
    return e = e >>> 0, pa().subarray(e / 4, e / 4 + _);
  }
  function G(e, _) {
    return e = e >>> 0, D().subarray(e / 1, e / 1 + _);
  }
  let I = null;
  function w() {
    return (I === null || I.buffer.detached === true || I.buffer.detached === void 0 && I.buffer !== o.memory.buffer) && (I = new DataView(o.memory.buffer)), I;
  }
  let P = null;
  function wa() {
    return (P === null || P.byteLength === 0) && (P = new Float32Array(o.memory.buffer)), P;
  }
  let M = null;
  function sa() {
    return (M === null || M.byteLength === 0) && (M = new Int16Array(o.memory.buffer)), M;
  }
  let B = null;
  function ma() {
    return (B === null || B.byteLength === 0) && (B = new Int32Array(o.memory.buffer)), B;
  }
  let F = null;
  function la() {
    return (F === null || F.byteLength === 0) && (F = new Int8Array(o.memory.buffer)), F;
  }
  function s(e, _) {
    return e = e >>> 0, Sa(D().subarray(e, e + _));
  }
  let T = null;
  function xa() {
    return (T === null || T.byteLength === 0) && (T = new Uint16Array(o.memory.buffer)), T;
  }
  let k = null;
  function pa() {
    return (k === null || k.byteLength === 0) && (k = new Uint32Array(o.memory.buffer)), k;
  }
  let E = null;
  function D() {
    return (E === null || E.byteLength === 0) && (E = new Uint8Array(o.memory.buffer)), E;
  }
  function i(e, _) {
    try {
      return e.apply(this, _);
    } catch (n) {
      const t = g(n);
      o.__wbindgen_export4(t);
    }
  }
  function d(e) {
    return e == null;
  }
  function R(e, _, n) {
    const t = {
      a: e,
      b: _,
      cnt: 1
    }, r = (...b) => {
      t.cnt++;
      const f = t.a;
      t.a = 0;
      try {
        return n(f, t.b, ...b);
      } finally {
        t.a = f, r._wbg_cb_unref();
      }
    };
    return r._wbg_cb_unref = () => {
      --t.cnt === 0 && (o.__wbindgen_export6(t.a, t.b), t.a = 0, C.unregister(t));
    }, C.register(r, t, t), r;
  }
  function h(e, _, n) {
    if (n === void 0) {
      const a = A.encode(e), c = _(a.length, 1) >>> 0;
      return D().subarray(c, c + a.length).set(a), y = a.length, c;
    }
    let t = e.length, r = _(t, 1) >>> 0;
    const b = D();
    let f = 0;
    for (; f < t; f++) {
      const a = e.charCodeAt(f);
      if (a > 127) break;
      b[r + f] = a;
    }
    if (f !== t) {
      f !== 0 && (e = e.slice(f)), r = n(r, t, t = f + e.length * 3, 1) >>> 0;
      const a = D().subarray(r + f, r + t), c = A.encodeInto(e, a);
      f += c.written, r = n(r, t, f, 1) >>> 0;
    }
    return y = f, r;
  }
  function O(e) {
    const _ = o.__wbindgen_externrefs.get(e);
    return o.__wbindgen_export7(e), _;
  }
  let L = new TextDecoder("utf-8", {
    ignoreBOM: true
  });
  L.decode();
  const ya = 2146435072;
  let q = 0;
  function Sa(e) {
    return q += e.length, q >= ya && (L = new TextDecoder("utf-8", {
      ignoreBOM: true
    }), L.decode(), q = e.length), L.decode(e);
  }
  const A = new TextEncoder();
  "encodeInto" in A || (A.encodeInto = function(e, _) {
    const n = A.encode(e);
    return _.set(n), {
      read: e.length,
      written: n.length
    };
  });
  let y = 0, o;
  function ha(e) {
    o = e;
  }
  URL = globalThis.URL;
  const l = await N({
    "./demo_bg.js": {
      __wbg_new_typed_e09da9dae6ee5935: qt,
      __wbg_call_a410eb4b59ed5965: Ce,
      __wbg_new_bb74001155cb8ca8: Lt,
      __wbg_stack_575c4e0918581b9c: ab,
      __wbg_error_757e9472f8410341: An,
      __wbg_length_b03a0fabb109b1e9: Dt,
      __wbg_Window_2eea0e8c11667edf: $,
      __wbg_gpu_d3192d6ec3a8dfb0: st,
      __wbg_WorkerGlobalScope_3c7dac1200510f9e: j,
      __wbg_queue_2fe18f51dae24ad8: Yt,
      __wbg_set_power_preference_5c924792c0b7d1a5: $r,
      __wbg_requestAdapter_585159593620fb46: br,
      __wbg_new_typed_6b60b99917da27d6: Ot,
      __wbg_set_required_limits_e2c075dba989e66d: Hr,
      __wbg_set_required_features_c44faf98b88d8c08: zr,
      __wbg_set_label_57f38231237c863c: Lr,
      __wbg_set_label_496e885ab069e462: kr,
      __wbg_set_default_queue_36841423ab02cc9c: hr,
      __wbg_requestDevice_e45d8656c8ce010d: fr,
      __wbg_getBindGroupLayout_4b08ca69637ed0b7: Nn,
      __wbg_set_label_28b02734f1f03ead: Fr,
      __wbg_set_query_set_ecc6d618eba8d470: jr,
      __wbg_set_beginning_of_pass_write_index_edbd356340a505b2: lr,
      __wbg_set_end_of_pass_write_index_0dd598186753cc51: vr,
      __wbg_set_timestamp_writes_0e7636ef4635ad55: _b,
      __wbg_beginComputePass_217b869c92423fd3: fe,
      __wbg_copyBufferToBuffer_ab515d9e18aba1b2: c_,
      __wbg_copyBufferToBuffer_058fe5a11db95e39: a_,
      __wbg_label_41404e58f675de82: It,
      __wbg_set_label_7f5e4047ed2f8586: Or,
      __wbg_finish_19a97d34cce03dd8: Bn,
      __wbg_finish_8642c0ffd4348612: Tn,
      __wbg_setPipeline_03892baf5dd74a5d: wr,
      __wbg_setBindGroup_cf21e26b898ea560: gr,
      __wbg_setBindGroup_88b7fb085437fb4e: dr,
      __wbg_dispatchWorkgroups_cc6e45e0753d875d: un,
      __wbg_end_aca75d4ac2b04bad: Dn,
      __wbg_set_device_e1989a9753656b32: Ir,
      __wbg_set_format_866d67f28c039002: Pr,
      __wbg_configure_508f3035b606bb74: b_,
      __wbg_set_size_f64_022e714b45b83beb: Zr,
      __wbg_set_usage_c8b7e3dd0386c7f2: nb,
      __wbg_set_mapped_at_creation_0616361b10981ac1: Ur,
      __wbg_set_label_bf51a1d84477ec41: Wr,
      __wbg_createBuffer_abdff9466d60b4ee: w_,
      __wbg_set_entries_83553e0d824e7225: Dr,
      __wbg_set_layout_d8388bf40a3a730e: Vr,
      __wbg_set_label_510a72e0966ccd97: Er,
      __wbg_createBindGroup_e6598a031aa86476: d_,
      __wbg_set_code_b90c14daa54c8978: yr,
      __wbg_set_label_62dea017efeb3cd5: Rr,
      __wbg_createShaderModule_e97d2748d02dfa91: A_,
      __wbg_set_label_3128cf7873e92d5b: Tr,
      __wbg_createCommandEncoder_2bf53c21b5947b1d: m_,
      __wbg_set_module_f147ed4a69e3be88: Nr,
      __wbg_set_entry_point_f6c84d10001d439f: Ar,
      __wbg_set_layout_b6354d9656935a96: Cr,
      __wbg_set_layout_gpu_auto_layout_mode_e47bd2855a716f51: Gr,
      __wbg_set_compute_5aafda558b85703e: Sr,
      __wbg_set_label_bf0ea6dd771be417: qr,
      __wbg_createComputePipeline_52bc43fee5ce6adb: l_,
      __wbg_onSubmittedWorkDone_c3071df8f9e882bb: Vt,
      __wbg_submit_8d87f9cb410e6352: yb,
      __wbg_getMappedRange_7793601815075041: Jn,
      __wbg_unmap_48f231ef442cb798: kf,
      __wbg_mapAsync_ce2b6eca2cec92cb: Bt,
      __wbg_then_656f253a5dd7d8ea: zb,
      __wbg_set_buffer_49291c4c965118d4: pr,
      __wbg_set_offset_f64_0a6e44a63de4bac0: Qr,
      __wbg_set_size_f64_9f13972c2ee3222a: eb,
      __wbg_set_binding_2a0bed71de1fe704: xr,
      __wbg_set_resource_gpu_buffer_binding_f2479c87d3e760af: Jr,
      __wbg_set_resource_e4f3d29c3864a285: Xr,
      __wbg_set_resource_gpu_texture_view_8bb84664b75cd0f5: Kr,
      __wbg_set_resource_gpu_external_texture_e8df66e0fcb42bd6: Yr,
      __wbg_unconfigure_9b44be57c8467275: Xb,
      __wbg_includes_40dae55ee37516e5: mt,
      __wbg_push_c9f4893fc209f768: jt,
      __wbg_get_unchecked_e6325ad374eff861: wt,
      __wbg_clearBufferfv_474b28c18db287a8: Ve,
      __wbg_clearBufferiv_a89cfdf7da6f2819: Ge,
      __wbg_compressedTexSubImage2D_b6a8807f715c2782: __,
      __wbg_compressedTexSubImage2D_8706ea3fb9e0180c: e_,
      __wbg_compressedTexSubImage3D_74b7bfbc9a7fc90f: t_,
      __wbg_compressedTexSubImage3D_e1d361485803b713: r_,
      __wbg_clearBufferuiv_e723936f302725de: Ue,
      __wbg_clientWaitSync_fee803cb72073198: Xe,
      __wbg_copyBufferSubData_b10635982222cbc4: f_,
      __wbg_getIndexedParameter_5d1c39ef8e171053: Xn,
      __wbg_getQueryParameter_0beb5dc153d8ca4f: tt,
      __wbg_getSyncParameter_8b7b36e9efd95806: ot,
      __wbg_getUniformBlockIndex_0742ae35f926850a: it,
      __wbg_copyTexSubImage3D_e35f615c7c8244ba: i_,
      __wbg_createQuery_8f0481bdf42276b8: h_,
      __wbg_createSampler_5bc030b64ed02c52: D_,
      __wbg_createVertexArray_1293d2ffa8346be2: k_,
      __wbg_deleteQuery_dfd665f6d8652e22: U_,
      __wbg_deleteSampler_2b73428131e403e1: $_,
      __wbg_deleteSync_eede535e5826f144: H_,
      __wbg_deleteVertexArray_2589b74b67ba20c8: K_,
      __wbg_drawArraysInstanced_762b36f2147c7a85: gn,
      __wbg_drawBuffers_e296659ce384e721: ln,
      __wbg_drawElementsInstanced_3240c0c168d6af87: pn,
      __wbg_endQuery_f052a8f0f3589d3b: vn,
      __wbg_fenceSync_53f6f24f4bb43d24: Mn,
      __wbg_framebufferTextureLayer_2f6e24e2dbf9b214: Cn,
      __wbg_getBufferSubData_4a9f8244f0e59e63: Qn,
      __wbg_invalidateFramebuffer_33206c632642a1bd: St,
      __wbg_readBuffer_49d4b278b9838d40: Kt,
      __wbg_readPixels_22316d250d820aff: Zt,
      __wbg_texImage3D_5b7fe3781e1db22a: vb,
      __wbg_texImage3D_abf2fdb0f8c4c1b6: Db,
      __wbg_texStorage2D_e0ebb5940fa1fc5e: Mb,
      __wbg_texStorage3D_a82e5be79cb278dc: Bb,
      __wbg_texSubImage2D_4343af4633b8b8f8: kb,
      __wbg_readPixels_7c7b54a733248182: _r,
      __wbg_renderbufferStorageMultisample_d5b01825cc08514b: nr,
      __wbg_samplerParameterf_1fb6c6796e22f10f: cr,
      __wbg_samplerParameteri_defcb3b230e696e7: ur,
      __wbg_texImage2D_5048d2cd8540da16: hb,
      __wbg_texImage2D_84bdef619a1ea935: Ib,
      __wbg_texSubImage2D_4aef07460a86c81e: Eb,
      __wbg_uniform1ui_79071fccd0396b88: ef,
      __wbg_texSubImage2D_9c7e2d1250b1f95f: Rb,
      __wbg_texSubImage2D_1434c994889108aa: Tb,
      __wbg_texSubImage2D_baff05c8a8de2e17: Wb,
      __wbg_texSubImage2D_9905d49064d2610f: Lb,
      __wbg_texSubImage2D_a271f112c3b60b18: qb,
      __wbg_texSubImage2D_0fed1a7412bc7a63: Fb,
      __wbg_texSubImage3D_32223c3dd7dcdd78: Gb,
      __wbg_texSubImage3D_00e908f23d33228d: Cb,
      __wbg_texSubImage3D_e8f20815b70bc7cb: $b,
      __wbg_texSubImage3D_b1b631c3011a209e: Nb,
      __wbg_texSubImage3D_d31d1af485dd1a9f: Qb,
      __wbg_texSubImage3D_ed8982daddcccd1e: jb,
      __wbg_texSubImage3D_286489de7bf7239a: Vb,
      __wbg_texSubImage3D_5e8b27dc040faf8d: Ub,
      __wbg_uniform2fv_486658e6bcddfbaf: _f,
      __wbg_uniform3iv_e9d02a45a4149457: uf,
      __wbg_uniform3uiv_b71a1165273e4af4: of,
      __wbg_uniform4fv_d3afea28181f5342: sf,
      __wbg_uniform2iv_80c1acefe7258756: tf,
      __wbg_uniform2uiv_f9619772d6706c37: bf,
      __wbg_uniform3fv_58fa948c65cb5f6c: af,
      __wbg_uniform4iv_fa18eabf499f4df7: lf,
      __wbg_uniformMatrix2x4fv_080d208b4f9c72be: If,
      __wbg_uniformMatrix3fv_15b2b1f5505b8506: vf,
      __wbg_uniformMatrix3x2fv_6730abc8ef13d7d3: Af,
      __wbg_uniform4uiv_7a5b848aa1084b38: xf,
      __wbg_uniformBlockBinding_61c5a97721e0f36b: pf,
      __wbg_uniformMatrix2fv_8b3774cc1f2dd2af: Sf,
      __wbg_uniformMatrix2x3fv_f9e50997fac55ae7: hf,
      __wbg_uniformMatrix3x4fv_3eb72e0d85856655: Pf,
      __wbg_vertexAttribDivisor_5b64fc697c0496e1: Of,
      __wbg_vertexAttribIPointer_a6240b64263fb63b: qf,
      __wbg_activeTexture_89cef8c297ad0698: te,
      __wbg_attachShader_3ed301cc92db59f6: re,
      __wbg_bindAttribLocation_40c41e6185822b52: ce,
      __wbg_bindBuffer_cbc9075f76fffa51: de,
      __wbg_bindFramebuffer_79534f24b57b7b95: ge,
      __wbg_uniformMatrix4fv_edd2b51dbb1caffd: Bf,
      __wbg_uniformMatrix4x2fv_b0c23910facd8e86: Ff,
      __wbg_uniformMatrix4x3fv_b6f9b241f392f245: Tf,
      __wbg_bindRenderbuffer_612f27d9b3b97b9f: me,
      __wbg_bindTexture_a23350e1b573ddfd: pe,
      __wbg_blendColor_8631cab46394c93b: he,
      __wbg_blendEquation_847eb360af3b2786: Ae,
      __wbg_blendEquationSeparate_0dceb23863585a87: ve,
      __wbg_blendFunc_378a3be8ab6cb7d0: Fe,
      __wbg_blendFuncSeparate_6db2212299fd7f1e: Me,
      __wbg_clear_ccb3d618da90fea3: He,
      __wbg_enable_e955d456ef6b93f7: In,
      __wbg_enableVertexAttribArray_eeecc6185af24227: Sn,
      __wbg_finish_783de9bff3b56540: Fn,
      __wbg_flush_a9981e0bd1a44897: Ln,
      __wbg_framebufferRenderbuffer_ffaba93222aea77c: On,
      __wbg_framebufferTexture2D_b6250a0c37eb48c2: Wn,
      __wbg_frontFace_8bbd77ca3b8f90a6: Un,
      __wbg_getExtension_30c10f49f67eb05d: Hn,
      __wbg_getParameter_4c67158a3cef7a34: Yn,
      __wbg_getProgramInfoLog_01799fd7b07b7f3c: Zn,
      __wbg_getProgramParameter_1e7562e7d66170c3: _t,
      __wbg_getShaderInfoLog_3cfe5b3e097d0f2d: rt,
      __wbg_getShaderParameter_fc64069fbc010d19: at,
      __wbg_clearDepth_3dc1f52f96f29526: Qe,
      __wbg_clearStencil_29f687031586f5e6: $e,
      __wbg_colorMask_24c1b6c3ec53f8c8: Je,
      __wbg_compileShader_11eb6754e9b15970: Ke,
      __wbg_copyTexSubImage2D_0cc80bc35bca1d8e: u_,
      __wbg_createBuffer_2c27ad5f899d418d: g_,
      __wbg_createFramebuffer_cdf686778c61014d: x_,
      __wbg_createProgram_ea784724f6f0074f: S_,
      __wbg_createRenderbuffer_e45c14c918a72668: v_,
      __wbg_createShader_9754a1e4ef374e84: P_,
      __wbg_createTexture_3287f26407473071: B_,
      __wbg_cullFace_9eaca57652d7ed37: L_,
      __wbg_deleteBuffer_673584ba5a55669d: O_,
      __wbg_deleteFramebuffer_ffdb1bee4c92ae4c: C_,
      __wbg_deleteProgram_c07d952a1b0c1cb6: G_,
      __wbg_deleteRenderbuffer_3a6e1676ab926e0f: N_,
      __wbg_deleteShader_ac74568b64a1c3c7: z_,
      __wbg_deleteTexture_1653a9994a44215e: X_,
      __wbg_depthFunc_04abd9f6ff980ba9: Z_,
      __wbg_depthMask_2ba7e83178c3cec3: nn,
      __wbg_depthRange_8b4b69a7c91ff92b: tn,
      __wbg_disable_8a9e81e6d64d046b: cn,
      __wbg_disableVertexAttribArray_011898581287ef1e: bn,
      __wbg_drawArrays_a9c18db2e94f4a82: wn,
      __wbg_getSupportedExtensions_f48b337512e8f8ce: ct,
      __wbg_getUniformLocation_6352e0669c8f5393: dt,
      __wbg_uniform4f_5c31fb6dab645ad8: gf,
      __wbg_useProgram_d9c24a7d8632c4c1: Ef,
      __wbg_vertexAttribPointer_39b706eb26c50057: Wf,
      __wbg_viewport_cdae9e8b2f33343d: Gf,
      __wbg_linkProgram_99848b73f1ebab5f: At,
      __wbg_pixelStorei_6dd56b4da047c480: Ut,
      __wbg_polygonOffset_acf166e60739dbfa: Qt,
      __wbg_renderbufferStorage_ebe429f577dae949: rr,
      __wbg_scissor_17956d9d23dfe025: or,
      __wbg_shaderSource_519d0f56b613b2f9: bb,
      __wbg_stencilFuncSeparate_c4e19ab2f6a233b9: gb,
      __wbg_stencilMask_6d5dbf91337de94e: lb,
      __wbg_stencilMaskSeparate_b009d9ab29dc5926: sb,
      __wbg_stencilOpSeparate_f4319497016868f8: pb,
      __wbg_texParameteri_e24e4fdc17153838: Pb,
      __wbg_uniform1f_fe417acc7c7a1dc5: Yb,
      __wbg_uniform1i_778a02a48ecdceed: Zb,
      __wbg_bufferSubData_8acfdcd4b9f7edeb: qe,
      __wbg_beginQuery_f800947e639433e8: ae,
      __wbg_bindBufferRange_da5accbcd5d223ad: oe,
      __wbg_bindSampler_0fb033a6ffd5d7b3: le,
      __wbg_bindVertexArray_cc64c48bf67ab8d4: Se,
      __wbg_blitFramebuffer_d17b7bddf5e86dbc: ke,
      __wbg_bufferData_41b591a9f2d502ad: Le,
      __wbg_bufferData_9eb9c4c5053ac480: Oe,
      __wbg_instanceof_WebGl2RenderingContext_de6feb460369d6c6: pt,
      __wbg_navigator_c17f443a6fe5d38d: Tt,
      __wbg_document_3b5c3071b43e97ee: on,
      __wbg_instanceof_Window_5cf453f5639aa1a2: yt,
      __wbg_querySelector_72201b7c62dc196b: Ht,
      __wbg_navigator_9641ab32fa612dd1: Ft,
      __wbg_uniform2fv_71fe605c72879b61: nf,
      __wbg_bindAttribLocation_b51bf2d65ded8f70: ue,
      __wbg_bindBuffer_b3bb001fdbee089a: ie,
      __wbg_bindFramebuffer_b245cd93a150dd96: we,
      __wbg_bindRenderbuffer_3458a69a6dc55057: se,
      __wbg_bindTexture_6f822943b2790466: xe,
      __wbg_blendColor_957c8ddad53063a2: Ie,
      __wbg_blendEquation_cd72c0ac181cd88d: Pe,
      __wbg_blendEquationSeparate_156fe040a9aebfd6: De,
      __wbg_blendFunc_68b4cfb9bd98a13f: Te,
      __wbg_blendFuncSeparate_eb9098d760f4a25c: Be,
      __wbg_clear_3ffa1ed794f92a04: ze,
      __wbg_clearDepth_3417be30229e823a: Ne,
      __wbg_clearStencil_59a8a925116b24ec: je,
      __wbg_colorMask_cfc2d619716d01ed: Ye,
      __wbg_compileShader_54c3771819e6caba: Ze,
      __wbg_copyTexSubImage2D_be50078e0f0575f1: o_,
      __wbg_createBuffer_ca6ca40e9fb13678: s_,
      __wbg_createFramebuffer_f52399034cb1a200: p_,
      __wbg_createProgram_de0881c688a8e43b: y_,
      __wbg_createRenderbuffer_19c2eec619a37a15: I_,
      __wbg_createShader_d2d90020273cef2b: M_,
      __wbg_createTexture_eec9a1994aabeca7: F_,
      __wbg_cullFace_208151a46885a1fa: E_,
      __wbg_uniform2iv_d6efe574c69f5aed: rf,
      __wbg_uniform3fv_431207a9407b7d29: ff,
      __wbg_uniform3iv_11889262cf74698c: cf,
      __wbg_uniform4fv_a1415c11925ac651: wf,
      __wbg_uniform4iv_c9e8520342091b0a: mf,
      __wbg_uniformMatrix2fv_0a42d3c91d7cb169: yf,
      __wbg_uniformMatrix3fv_df1958f8b617c8d6: Df,
      __wbg_uniformMatrix4fv_cd0ba72d1d780759: Mf,
      __wbg_activeTexture_45b425a49df733ce: ne,
      __wbg_attachShader_817dcec9e79fd18f: be,
      __wbg_deleteBuffer_ffa760fd3b0b5ef1: q_,
      __wbg_deleteFramebuffer_0ec884f89db72a3e: W_,
      __wbg_deleteProgram_8c38fff0f4a88dea: V_,
      __wbg_deleteRenderbuffer_895ff607251243a9: Q_,
      __wbg_deleteShader_320530dd636bc187: j_,
      __wbg_deleteTexture_89bd1d49ae4fb309: J_,
      __wbg_depthFunc_584bfa0174e7628a: en,
      __wbg_depthMask_276856a569045897: _n,
      __wbg_depthRange_942825e3232596de: rn,
      __wbg_getShaderParameter_a346f74d5ba41c4b: ft,
      __wbg_getUniformLocation_e0d11c86376cdd26: gt,
      __wbg_linkProgram_dee7cda98bacb12f: Pt,
      __wbg_pixelStorei_43dc7945a0d4d49c: Gt,
      __wbg_polygonOffset_41bc1f487e5f53fe: Nt,
      __wbg_renderbufferStorage_0d080ee86520d3bd: tr,
      __wbg_scissor_bb7201f050f220ac: ir,
      __wbg_shaderSource_c4c06a3cbc2e7bf3: fb,
      __wbg_disable_2ead6c11cefd0322: an,
      __wbg_disableVertexAttribArray_5c66375eba552ee7: fn,
      __wbg_drawArrays_fe5a51410bfabb5b: sn,
      __wbg_enable_c3c00565c89d3175: hn,
      __wbg_enableVertexAttribArray_d485706ade6bebf8: yn,
      __wbg_finish_abf9726b03095270: kn,
      __wbg_flush_4911c503a18d091d: En,
      __wbg_framebufferRenderbuffer_1c89563506a7d0ac: Rn,
      __wbg_framebufferTexture2D_2c69ac0ce67faf7d: qn,
      __wbg_frontFace_124bb11a73cc0dd1: Gn,
      __wbg_getParameter_7fbe79a0114e119f: Kn,
      __wbg_getProgramInfoLog_92d61551e1ab39ea: et,
      __wbg_getProgramParameter_3edd526f9e5f6c10: nt,
      __wbg_getShaderInfoLog_8758e8aea7960121: bt,
      __wbg_stencilFuncSeparate_bd578fbb298ad0e6: db,
      __wbg_stencilMask_1fe24adb96500c11: mb,
      __wbg_stencilMaskSeparate_41c3f5591b508051: wb,
      __wbg_stencilOpSeparate_9a2068a0767d6507: xb,
      __wbg_texParameteri_0afc5d515132fed2: Ab,
      __wbg_uniform1f_0b36dc15cb2b4991: Jb,
      __wbg_uniform1i_385ebc488d4d763f: Kb,
      __wbg_viewport_aaac6dd8cff1831a: Vf,
      __wbg_uniform4f_14a3638afe93aa8f: df,
      __wbg_useProgram_f6341ea2eeea1e5a: Lf,
      __wbg_vertexAttribPointer_9e0e4517b8d274bd: Cf,
      __wbg_compressedTexSubImage2D_d66b16b23793038b: n_,
      __wbg_readPixels_56a96c4d106afcbc: er,
      __wbg_texImage2D_20b5002326193fe6: Sb,
      __wbg_texSubImage2D_a26a8700e734449a: Ob,
      __wbg_bufferData_9305dba3ba9cba4e: Re,
      __wbg_bufferData_2fb8740d60478bf0: Ee,
      __wbg_bufferSubData_9bec93d67e98757e: We,
      __wbg_drawArraysInstancedANGLE_635e10224985b842: dn,
      __wbg_drawElementsInstancedANGLE_470ce8b489eeafa5: xn,
      __wbg_vertexAttribDivisorANGLE_5bec9a774ccd1cf8: Rf,
      __wbg_set_width_eb3001e1dcabb909: rb,
      __wbg_set_height_ae24c2f7d580ae0a: Br,
      __wbg_new_2bfd0f45e60518b1: kt,
      __wbg_getContext_1938edb9a972f63d: $n,
      __wbg_getContext_f2ea37484e3f8ff4: zn,
      __wbg_drawBuffersWEBGL_49c672d0ddcdfe71: mn,
      __wbg_getSupportedProfiles_b5cc35261935c0c9: ut,
      __wbg_set_width_5f89a551b5472887: tb,
      __wbg_set_height_ae0610d318c3428c: Mr,
      __wbg_getContext_9d32151c28a36ed6: jn,
      __wbg_instanceof_HtmlCanvasElement_89f280683e987b9e: xt,
      __wbg_bindVertexArrayOES_5161c1f5b1fea3f9: ye,
      __wbg_createVertexArrayOES_3eaf087ef22da1cb: T_,
      __wbg_deleteVertexArrayOES_2214ecdf65be031d: Y_,
      __wbg_log_ff86bbb34c295e21: Mt,
      __wbg_info_ef9e889444913d2f: lt,
      __wbg_warn_228ff2257384d295: Uf,
      __wbg_debug_29e5044b8c3730bb: R_,
      __wbg_error_d1fc0193610e0e39: Pn,
      __wbg_framebufferTextureMultiviewOVR_63308e847d8b8f6c: Vn,
      __wbg_queryCounterEXT_d43bae4582de7efd: zt,
      __wbg_then_e3f7f2d365708be8: Hb,
      __wbg_resolve_dbf78ab4942478b0: ar,
      __wbg_new_cd4348290afae586: Rt,
      __wbg_new_37eb45aaf5eeb820: Et,
      __wbg_of_027eb15371aac932: Ct,
      __wbg_new_with_byte_offset_and_length_3cd32055a417f095: Wt,
      __wbg_length_186163212ffe79c3: vt,
      __wbg_set_118fefd528ab0a79: sr,
      __wbg_is_2248ff2b575d60c7: ht,
      __wbg_prototypesetcall_13162965d1fe7aa3: $t,
      __wbg_static_accessor_GLOBAL_THIS_003ee833af9699fc: cb,
      __wbg_static_accessor_SELF_53bb20457401453d: ob,
      __wbg_static_accessor_GLOBAL_e4293fb22cbe77da: ub,
      __wbg_static_accessor_WINDOW_b5e0810bfecb7feb: ib,
      __wbg_set_2793479888329cb6: mr,
      __wbg_queueMicrotask_1e8503a8a690f0a3: Xt,
      __wbg_queueMicrotask_4a1a4d8dd332373b: Jt,
      __wbg___wbindgen_string_get_7ce8eee7fd327545: Z,
      __wbg___wbindgen_number_get_934b640d0889af78: K,
      __wbg___wbindgen_throw_4c88d8bf264fd984: ee,
      __wbg___wbindgen_is_null_c22311b1cc228e3a: J,
      __wbg___wbindgen_boolean_get_4f1baf9a00be3c74: z,
      __wbg___wbindgen_is_function_741ff2bb612836f5: X,
      __wbg___wbindgen_is_undefined_be5b34249ff1fc15: Y,
      __wbg__wbg_cb_unref_09736879a3f67559: _e,
      __wbg___wbindgen_debug_string_f249a2a76caa9a55: H,
      __wbindgen_init_externref_table: na,
      __wbindgen_generic_0000000000000001: Nf,
      __wbindgen_generic_0000000000000002: Qf,
      __wbindgen_generic_0000000000000003: $f,
      __wbindgen_generic_0000000000000004: jf,
      __wbindgen_generic_0000000000000005: zf,
      __wbindgen_generic_0000000000000006: Hf,
      __wbindgen_generic_0000000000000007: Xf,
      __wbindgen_generic_0000000000000008: Jf,
      __wbindgen_generic_0000000000000009: Yf,
      __wbindgen_generic_000000000000000a: Kf,
      __wbindgen_generic_000000000000000b: Zf,
      __wbindgen_generic_000000000000000c: ea,
      __wbindgen_generic_000000000000000d: _a
    }
  }, Q), Ia = l.memory, va = l.main, Da = l.run_introduction, Aa = l.run_sorting, Pa = l.setup_web, Ma = l.__abort_handler, Ba = l.__instance_terminated, Fa = l.__wasm_bindgen_func_elem_1431, Ta = l.__wasm_bindgen_func_elem_1431_6, ka = l.__wasm_bindgen_func_elem_1431_7, Ea = l.__wasm_bindgen_func_elem_8888, La = l.__wasm_bindgen_func_elem_8890, Ra = l.__wbindgen_export, Oa = l.__wbindgen_export2, qa = l.__wbindgen_export3, Wa = l.__wbindgen_export4, Ca = l.__wbindgen_export5, Va = l.__wbindgen_externrefs, Ga = l.__wbindgen_export6, Ua = l.__wbindgen_add_to_stack_pointer, Na = l.__wbindgen_export7, U = l.__wbindgen_start, Qa = Object.freeze(Object.defineProperty({
    __proto__: null,
    __abort_handler: Ma,
    __instance_terminated: Ba,
    __wasm_bindgen_func_elem_1431: Fa,
    __wasm_bindgen_func_elem_1431_6: Ta,
    __wasm_bindgen_func_elem_1431_7: ka,
    __wasm_bindgen_func_elem_8888: Ea,
    __wasm_bindgen_func_elem_8890: La,
    __wbindgen_add_to_stack_pointer: Ua,
    __wbindgen_export: Ra,
    __wbindgen_export2: Oa,
    __wbindgen_export3: qa,
    __wbindgen_export4: Wa,
    __wbindgen_export5: Ca,
    __wbindgen_export6: Ga,
    __wbindgen_export7: Na,
    __wbindgen_externrefs: Va,
    __wbindgen_start: U,
    main: va,
    memory: Ia,
    run_introduction: Da,
    run_sorting: Aa,
    setup_web: Pa
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  ha(Qa);
  U();
})();
export {
  __tla,
  ja as run_introduction,
  za as run_sorting,
  Ha as setup_web
};
