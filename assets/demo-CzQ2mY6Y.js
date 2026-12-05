var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
import { _ as __ } from "./vite-plugin-wasm-helper-D7K_KhUE.js";
var require_stdin = __commonJS({
  "<stdin>"(exports, module) {
    (async () => {
      const e_ = "/learn-wgpu/assets/demo_bg-C7eb1Emj.wasm";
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
      function l_(_, e) {
        _.abort(e);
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
          _.addEventListener(i(e, t), n);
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
      function A_(_, e, t) {
        return _.animate(e, t);
      }
      function D_() {
        return a(function(_, e) {
          return _.appendChild(e);
        }, arguments);
      }
      function P_() {
        return a(function(_, e, t, n, r) {
          _.append(i(e, t), i(n, r));
        }, arguments);
      }
      function M_() {
        return a(function(_) {
          return _.arrayBuffer();
        }, arguments);
      }
      function T_(_, e, t) {
        _.attachShader(e, t);
      }
      function F_(_, e, t) {
        _.attachShader(e, t);
      }
      function B_(_, e, t) {
        _.beginQuery(e >>> 0, t);
      }
      function k_() {
        return a(function(_, e) {
          return _.beginRenderPass(e);
        }, arguments);
      }
      function L_(_, e, t, n, r) {
        _.bindAttribLocation(e, t >>> 0, i(n, r));
      }
      function E_(_, e, t, n, r) {
        _.bindAttribLocation(e, t >>> 0, i(n, r));
      }
      function R_(_, e, t, n, r, b) {
        _.bindBufferRange(e >>> 0, t >>> 0, n, r, b);
      }
      function C_(_, e, t) {
        _.bindBuffer(e >>> 0, t);
      }
      function O_(_, e, t) {
        _.bindBuffer(e >>> 0, t);
      }
      function q_(_, e, t) {
        _.bindFramebuffer(e >>> 0, t);
      }
      function G_(_, e, t) {
        _.bindFramebuffer(e >>> 0, t);
      }
      function V_(_, e, t) {
        _.bindRenderbuffer(e >>> 0, t);
      }
      function W_(_, e, t) {
        _.bindRenderbuffer(e >>> 0, t);
      }
      function U_(_, e, t) {
        _.bindSampler(e >>> 0, t);
      }
      function z_(_, e, t) {
        _.bindTexture(e >>> 0, t);
      }
      function j_(_, e, t) {
        _.bindTexture(e >>> 0, t);
      }
      function K_(_, e) {
        _.bindVertexArrayOES(e);
      }
      function $_(_, e) {
        _.bindVertexArray(e);
      }
      function N_(_, e, t, n, r) {
        _.blendColor(e, t, n, r);
      }
      function Q_(_, e, t, n, r) {
        _.blendColor(e, t, n, r);
      }
      function X_(_, e, t) {
        _.blendEquationSeparate(e >>> 0, t >>> 0);
      }
      function Y_(_, e, t) {
        _.blendEquationSeparate(e >>> 0, t >>> 0);
      }
      function H_(_, e) {
        _.blendEquation(e >>> 0);
      }
      function J_(_, e) {
        _.blendEquation(e >>> 0);
      }
      function Z_(_, e, t, n, r) {
        _.blendFuncSeparate(e >>> 0, t >>> 0, n >>> 0, r >>> 0);
      }
      function _e(_, e, t, n, r) {
        _.blendFuncSeparate(e >>> 0, t >>> 0, n >>> 0, r >>> 0);
      }
      function ee(_, e, t) {
        _.blendFunc(e >>> 0, t >>> 0);
      }
      function te(_, e, t) {
        _.blendFunc(e >>> 0, t >>> 0);
      }
      function ne(_, e, t, n, r, b, c, o, u, d, m) {
        _.blitFramebuffer(e, t, n, r, b, c, o, u, d >>> 0, m >>> 0);
      }
      function re(_) {
        return _.blockSize;
      }
      function be(_) {
        const e = _.body;
        return s(e) ? 0 : w(e);
      }
      function ce(_, e) {
        const t = e.brand, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
        g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
      }
      function ae(_) {
        return _.brands;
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
        _.bufferData(e >>> 0, t, n >>> 0);
      }
      function ie(_, e, t, n) {
        _.bufferSubData(e >>> 0, t, n);
      }
      function ge(_, e, t, n) {
        _.bufferSubData(e >>> 0, t, n);
      }
      function se(_) {
        return _.button;
      }
      function we(_) {
        return _.buttons;
      }
      function le() {
        return a(function(_, e, t) {
          return _.call(e, t);
        }, arguments);
      }
      function me() {
        return a(function(_, e) {
          _.cancelAnimationFrame(e);
        }, arguments);
      }
      function pe(_, e) {
        _.cancelIdleCallback(e >>> 0);
      }
      function xe(_) {
        _.cancel();
      }
      function ye(_, e) {
        return _.catch(e);
      }
      function he(_, e, t, n, r) {
        _.clearBufferfv(e >>> 0, t, x(n, r));
      }
      function ve(_, e, t, n, r) {
        _.clearBufferiv(e >>> 0, t, I(n, r));
      }
      function Se(_, e, t, n, r) {
        _.clearBufferuiv(e >>> 0, t, P(n, r));
      }
      function Ie(_, e) {
        _.clearDepth(e);
      }
      function Ae(_, e) {
        _.clearDepth(e);
      }
      function De(_, e) {
        _.clearStencil(e);
      }
      function Pe(_, e) {
        _.clearStencil(e);
      }
      function Me(_) {
        return clearTimeout(_);
      }
      function Te(_, e) {
        _.clearTimeout(e);
      }
      function Fe(_, e) {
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
      function Re(_, e, t, n, r) {
        _.colorMask(e !== 0, t !== 0, n !== 0, r !== 0);
      }
      function Ce(_, e, t, n, r) {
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
      function Ve(_, e, t, n, r, b, c, o, u, d) {
        _.compressedTexSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u, d);
      }
      function We(_, e, t, n, r, b, c, o, u) {
        _.compressedTexSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u);
      }
      function Ue(_, e, t, n, r, b, c, o, u, d, m, h) {
        _.compressedTexSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m, h);
      }
      function ze(_, e, t, n, r, b, c, o, u, d, m) {
        _.compressedTexSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m);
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
      function Qe() {
        return a(function(_, e, t, n, r) {
          _.copyBufferToBuffer(e, t, n, r);
        }, arguments);
      }
      function Xe() {
        return a(function(_, e, t, n, r, b) {
          _.copyBufferToBuffer(e, t, n, r, b);
        }, arguments);
      }
      function Ye(_, e, t, n, r, b, c, o, u) {
        _.copyTexSubImage2D(e >>> 0, t, n, r, b, c, o, u);
      }
      function He(_, e, t, n, r, b, c, o, u) {
        _.copyTexSubImage2D(e >>> 0, t, n, r, b, c, o, u);
      }
      function Je(_, e, t, n, r, b, c, o, u, d) {
        _.copyTexSubImage3D(e >>> 0, t, n, r, b, c, o, u, d);
      }
      function Ze() {
        return a(function(_, e) {
          return _.createBindGroupLayout(e);
        }, arguments);
      }
      function _t(_, e) {
        return _.createBindGroup(e);
      }
      function et(_) {
        const e = _.createBuffer();
        return s(e) ? 0 : w(e);
      }
      function tt() {
        return a(function(_, e) {
          return _.createBuffer(e);
        }, arguments);
      }
      function nt(_) {
        const e = _.createBuffer();
        return s(e) ? 0 : w(e);
      }
      function rt(_, e) {
        return _.createCommandEncoder(e);
      }
      function bt() {
        return a(function(_, e, t) {
          return _.createElement(i(e, t));
        }, arguments);
      }
      function ct(_) {
        const e = _.createFramebuffer();
        return s(e) ? 0 : w(e);
      }
      function at(_) {
        const e = _.createFramebuffer();
        return s(e) ? 0 : w(e);
      }
      function ft() {
        return a(function(_, e) {
          const t = URL.createObjectURL(e), n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
          g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
        }, arguments);
      }
      function ot(_, e) {
        return _.createPipelineLayout(e);
      }
      function ut(_) {
        const e = _.createProgram();
        return s(e) ? 0 : w(e);
      }
      function dt(_) {
        const e = _.createProgram();
        return s(e) ? 0 : w(e);
      }
      function it(_) {
        const e = _.createQuery();
        return s(e) ? 0 : w(e);
      }
      function gt() {
        return a(function(_, e) {
          return _.createRenderPipeline(e);
        }, arguments);
      }
      function st(_) {
        const e = _.createRenderbuffer();
        return s(e) ? 0 : w(e);
      }
      function wt(_) {
        const e = _.createRenderbuffer();
        return s(e) ? 0 : w(e);
      }
      function lt(_) {
        const e = _.createSampler();
        return s(e) ? 0 : w(e);
      }
      function mt(_, e) {
        return _.createSampler(e);
      }
      function pt(_, e) {
        return _.createShaderModule(e);
      }
      function xt(_, e) {
        const t = _.createShader(e >>> 0);
        return s(t) ? 0 : w(t);
      }
      function yt(_, e) {
        const t = _.createShader(e >>> 0);
        return s(t) ? 0 : w(t);
      }
      function ht(_) {
        const e = _.createTexture();
        return s(e) ? 0 : w(e);
      }
      function vt() {
        return a(function(_, e) {
          return _.createTexture(e);
        }, arguments);
      }
      function St(_) {
        const e = _.createTexture();
        return s(e) ? 0 : w(e);
      }
      function It(_) {
        const e = _.createVertexArrayOES();
        return s(e) ? 0 : w(e);
      }
      function At(_) {
        const e = _.createVertexArray();
        return s(e) ? 0 : w(e);
      }
      function Dt() {
        return a(function(_, e) {
          return _.createView(e);
        }, arguments);
      }
      function Pt(_) {
        return _.crypto;
      }
      function Mt(_) {
        return _.ctrlKey;
      }
      function Tt(_) {
        return _.ctrlKey;
      }
      function Ft(_, e) {
        _.cullFace(e >>> 0);
      }
      function Bt(_, e) {
        _.cullFace(e >>> 0);
      }
      function kt(_) {
        console.debug(_);
      }
      function Lt(_, e) {
        _.deleteBuffer(e);
      }
      function Et(_, e) {
        _.deleteBuffer(e);
      }
      function Rt(_, e) {
        _.deleteFramebuffer(e);
      }
      function Ct(_, e) {
        _.deleteFramebuffer(e);
      }
      function Ot(_, e) {
        _.deleteProgram(e);
      }
      function qt(_, e) {
        _.deleteProgram(e);
      }
      function Gt(_, e) {
        _.deleteQuery(e);
      }
      function Vt(_, e) {
        _.deleteRenderbuffer(e);
      }
      function Wt(_, e) {
        _.deleteRenderbuffer(e);
      }
      function Ut(_, e) {
        _.deleteSampler(e);
      }
      function zt(_, e) {
        _.deleteShader(e);
      }
      function jt(_, e) {
        _.deleteShader(e);
      }
      function Kt(_, e) {
        _.deleteSync(e);
      }
      function $t(_, e) {
        _.deleteTexture(e);
      }
      function Nt(_, e) {
        _.deleteTexture(e);
      }
      function Qt(_, e) {
        _.deleteVertexArrayOES(e);
      }
      function Xt(_, e) {
        _.deleteVertexArray(e);
      }
      function Yt(_) {
        return _.deltaMode;
      }
      function Ht(_) {
        return _.deltaX;
      }
      function Jt(_) {
        return _.deltaY;
      }
      function Zt(_, e) {
        _.depthFunc(e >>> 0);
      }
      function _n(_, e) {
        _.depthFunc(e >>> 0);
      }
      function en(_, e) {
        _.depthMask(e !== 0);
      }
      function tn(_, e) {
        _.depthMask(e !== 0);
      }
      function nn(_, e, t) {
        _.depthRange(e, t);
      }
      function rn(_, e, t) {
        _.depthRange(e, t);
      }
      function bn(_) {
        return _.devicePixelContentBoxSize;
      }
      function cn(_) {
        return _.devicePixelRatio;
      }
      function an(_, e) {
        _.disableVertexAttribArray(e >>> 0);
      }
      function fn(_, e) {
        _.disableVertexAttribArray(e >>> 0);
      }
      function on(_, e) {
        _.disable(e >>> 0);
      }
      function un(_, e) {
        _.disable(e >>> 0);
      }
      function dn(_) {
        _.disconnect();
      }
      function gn(_) {
        _.disconnect();
      }
      function sn(_) {
        const e = _.document;
        return s(e) ? 0 : w(e);
      }
      function wn(_) {
        return _.done;
      }
      function ln(_, e, t, n, r) {
        _.drawArraysInstancedANGLE(e >>> 0, t, n, r);
      }
      function mn(_, e, t, n, r) {
        _.drawArraysInstanced(e >>> 0, t, n, r);
      }
      function pn(_, e, t, n) {
        _.drawArrays(e >>> 0, t, n);
      }
      function xn(_, e, t, n) {
        _.drawArrays(e >>> 0, t, n);
      }
      function yn(_, e) {
        _.drawBuffersWEBGL(e);
      }
      function hn(_, e) {
        _.drawBuffers(e);
      }
      function vn(_, e, t, n, r, b) {
        _.drawElementsInstancedANGLE(e >>> 0, t, n >>> 0, r, b);
      }
      function Sn(_, e, t, n, r, b) {
        _.drawElementsInstanced(e >>> 0, t, n >>> 0, r, b);
      }
      function In(_, e, t, n, r, b) {
        _.drawIndexed(e >>> 0, t >>> 0, n >>> 0, r, b >>> 0);
      }
      function An(_, e, t, n, r) {
        _.draw(e >>> 0, t >>> 0, n >>> 0, r >>> 0);
      }
      function Dn(_, e) {
        _.enableVertexAttribArray(e >>> 0);
      }
      function Pn(_, e) {
        _.enableVertexAttribArray(e >>> 0);
      }
      function Mn(_, e) {
        _.enable(e >>> 0);
      }
      function Tn(_, e) {
        _.enable(e >>> 0);
      }
      function Fn(_, e) {
        _.endQuery(e >>> 0);
      }
      function Bn(_) {
        _.end();
      }
      function kn(_) {
        return _.entries();
      }
      function Ln(_, e) {
        let t, n;
        try {
          t = _, n = e, console.error(i(_, e));
        } finally {
          f.__wbindgen_export3(t, n, 1);
        }
      }
      function En(_, e) {
        console.error(_, e);
      }
      function Rn(_) {
        console.error(_);
      }
      function Cn(_, e, t) {
        const n = _.fenceSync(e >>> 0, t >>> 0);
        return s(n) ? 0 : w(n);
      }
      function On(_) {
        return fetch(_);
      }
      function qn(_, e) {
        return _.fetch(e);
      }
      function Gn(_, e) {
        return _.finish(e);
      }
      function Vn(_) {
        _.finish();
      }
      function Wn(_) {
        return _.finish();
      }
      function Un(_) {
        _.finish();
      }
      function zn(_) {
        _.flush();
      }
      function jn(_) {
        _.flush();
      }
      function Kn() {
        return a(function(_) {
          _.focus();
        }, arguments);
      }
      function $n(_, e, t, n, r) {
        _.framebufferRenderbuffer(e >>> 0, t >>> 0, n >>> 0, r);
      }
      function Nn(_, e, t, n, r) {
        _.framebufferRenderbuffer(e >>> 0, t >>> 0, n >>> 0, r);
      }
      function Qn(_, e, t, n, r, b) {
        _.framebufferTexture2D(e >>> 0, t >>> 0, n >>> 0, r, b);
      }
      function Xn(_, e, t, n, r, b) {
        _.framebufferTexture2D(e >>> 0, t >>> 0, n >>> 0, r, b);
      }
      function Yn(_, e, t, n, r, b) {
        _.framebufferTextureLayer(e >>> 0, t >>> 0, n, r, b);
      }
      function Hn(_, e, t, n, r, b, c) {
        _.framebufferTextureMultiviewOVR(e >>> 0, t >>> 0, n, r, b, c);
      }
      function Jn(_, e) {
        _.frontFace(e >>> 0);
      }
      function Zn(_, e) {
        _.frontFace(e >>> 0);
      }
      function _r(_) {
        const e = _.fullscreenElement;
        return s(e) ? 0 : w(e);
      }
      function er(_, e, t, n) {
        _.getBufferSubData(e >>> 0, t, n);
      }
      function tr(_) {
        return _.getCoalescedEvents();
      }
      function nr(_) {
        return _.getCoalescedEvents;
      }
      function rr() {
        return a(function(_, e) {
          const t = _.getComputedStyle(e);
          return s(t) ? 0 : w(t);
        }, arguments);
      }
      function br() {
        return a(function(_, e, t) {
          const n = _.getContext(i(e, t));
          return s(n) ? 0 : w(n);
        }, arguments);
      }
      function cr() {
        return a(function(_, e, t, n) {
          const r = _.getContext(i(e, t), n);
          return s(r) ? 0 : w(r);
        }, arguments);
      }
      function ar() {
        return a(function(_, e, t) {
          const n = _.getContext(i(e, t));
          return s(n) ? 0 : w(n);
        }, arguments);
      }
      function fr() {
        return a(function(_, e, t, n) {
          const r = _.getContext(i(e, t), n);
          return s(r) ? 0 : w(r);
        }, arguments);
      }
      function or() {
        return a(function(_) {
          return _.getCurrentTexture();
        }, arguments);
      }
      function ur(_, e, t) {
        const n = _.getElementById(i(e, t));
        return s(n) ? 0 : w(n);
      }
      function dr() {
        return a(function(_, e, t) {
          const n = _.getExtension(i(e, t));
          return s(n) ? 0 : w(n);
        }, arguments);
      }
      function ir() {
        return a(function(_, e, t) {
          return _.getIndexedParameter(e >>> 0, t >>> 0);
        }, arguments);
      }
      function gr() {
        return a(function(_, e, t) {
          return _.getMappedRange(e, t);
        }, arguments);
      }
      function sr(_, e) {
        return Object.getOwnPropertyDescriptor(_, e);
      }
      function wr() {
        return a(function(_, e) {
          return _.getParameter(e >>> 0);
        }, arguments);
      }
      function lr() {
        return a(function(_, e) {
          return _.getParameter(e >>> 0);
        }, arguments);
      }
      function mr(_) {
        const e = _.getPreferredCanvasFormat();
        return (A.indexOf(e) + 1 || 102) - 1;
      }
      function pr(_, e, t) {
        const n = e.getProgramInfoLog(t);
        var r = s(n) ? 0 : y(n, f.__wbindgen_export, f.__wbindgen_export2), b = p;
        g().setInt32((_ >>> 0) + 4, b, true), g().setInt32((_ >>> 0) + 0, r, true);
      }
      function xr(_, e, t) {
        const n = e.getProgramInfoLog(t);
        var r = s(n) ? 0 : y(n, f.__wbindgen_export, f.__wbindgen_export2), b = p;
        g().setInt32((_ >>> 0) + 4, b, true), g().setInt32((_ >>> 0) + 0, r, true);
      }
      function yr(_, e, t) {
        return _.getProgramParameter(e, t >>> 0);
      }
      function hr(_, e, t) {
        return _.getProgramParameter(e, t >>> 0);
      }
      function vr() {
        return a(function(_, e, t, n) {
          const r = e.getPropertyValue(i(t, n)), b = y(r, f.__wbindgen_export, f.__wbindgen_export2), c = p;
          g().setInt32((_ >>> 0) + 4, c, true), g().setInt32((_ >>> 0) + 0, b, true);
        }, arguments);
      }
      function Sr(_, e, t) {
        return _.getQueryParameter(e, t >>> 0);
      }
      function Ir() {
        return a(function(_, e) {
          _.getRandomValues(e);
        }, arguments);
      }
      function Ar(_, e, t) {
        const n = e.getShaderInfoLog(t);
        var r = s(n) ? 0 : y(n, f.__wbindgen_export, f.__wbindgen_export2), b = p;
        g().setInt32((_ >>> 0) + 4, b, true), g().setInt32((_ >>> 0) + 0, r, true);
      }
      function Dr(_, e, t) {
        const n = e.getShaderInfoLog(t);
        var r = s(n) ? 0 : y(n, f.__wbindgen_export, f.__wbindgen_export2), b = p;
        g().setInt32((_ >>> 0) + 4, b, true), g().setInt32((_ >>> 0) + 0, r, true);
      }
      function Pr(_, e, t) {
        return _.getShaderParameter(e, t >>> 0);
      }
      function Mr(_, e, t) {
        return _.getShaderParameter(e, t >>> 0);
      }
      function Tr(_) {
        const e = _.getSupportedExtensions();
        return s(e) ? 0 : w(e);
      }
      function Fr(_) {
        const e = _.getSupportedProfiles();
        return s(e) ? 0 : w(e);
      }
      function Br(_, e, t) {
        return _.getSyncParameter(e, t >>> 0);
      }
      function kr(_, e, t, n) {
        return _.getUniformBlockIndex(e, i(t, n));
      }
      function Lr(_, e, t, n) {
        const r = _.getUniformLocation(e, i(t, n));
        return s(r) ? 0 : w(r);
      }
      function Er(_, e, t, n) {
        const r = _.getUniformLocation(e, i(t, n));
        return s(r) ? 0 : w(r);
      }
      function Rr(_, e) {
        const t = _[e >>> 0];
        return s(t) ? 0 : w(t);
      }
      function Cr() {
        return a(function(_, e) {
          return Reflect.get(_, e);
        }, arguments);
      }
      function Or(_, e) {
        return _[e >>> 0];
      }
      function qr(_, e) {
        return _[e >>> 0];
      }
      function Gr(_) {
        return _.gpu;
      }
      function Vr() {
        return a(function(_, e) {
          return Reflect.has(_, e);
        }, arguments);
      }
      function Wr(_) {
        return _.headers;
      }
      function Ur(_) {
        return _.height;
      }
      function zr(_, e, t) {
        return _.includes(e, t);
      }
      function jr(_) {
        console.info(_);
      }
      function Kr(_) {
        return _.inlineSize;
      }
      function $r(_) {
        let e;
        try {
          e = _ instanceof HTMLCanvasElement;
        } catch {
          e = false;
        }
        return e;
      }
      function Nr(_) {
        let e;
        try {
          e = _ instanceof Response;
        } catch {
          e = false;
        }
        return e;
      }
      function Qr(_) {
        let e;
        try {
          e = _ instanceof WebGL2RenderingContext;
        } catch {
          e = false;
        }
        return e;
      }
      function Xr(_) {
        let e;
        try {
          e = _ instanceof Window;
        } catch {
          e = false;
        }
        return e;
      }
      function Yr() {
        return a(function(_, e, t) {
          _.invalidateFramebuffer(e >>> 0, t);
        }, arguments);
      }
      function Hr(_) {
        return Array.isArray(_);
      }
      function Jr(_) {
        return _.isIntersecting;
      }
      function Zr(_, e) {
        return Object.is(_, e);
      }
      function _b(_, e) {
        const t = e.key, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
        g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
      }
      function eb(_, e) {
        const t = e.label, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
        g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
      }
      function tb(_) {
        return _.length;
      }
      function nb(_) {
        return _.length;
      }
      function rb(_, e) {
        _.linkProgram(e);
      }
      function bb(_, e) {
        _.linkProgram(e);
      }
      function cb(_) {
        return _.location;
      }
      function ab(_) {
        return _.location;
      }
      function fb(_) {
        console.log(_);
      }
      function ob(_, e, t, n) {
        return _.mapAsync(e >>> 0, t, n);
      }
      function ub() {
        return a(function(_, e, t) {
          const n = _.matchMedia(i(e, t));
          return s(n) ? 0 : w(n);
        }, arguments);
      }
      function db(_) {
        return _.matches;
      }
      function ib(_, e) {
        const t = e.media, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
        g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
      }
      function gb(_) {
        return _.metaKey;
      }
      function sb(_) {
        return _.metaKey;
      }
      function wb(_) {
        return _.movementX;
      }
      function lb(_) {
        return _.movementY;
      }
      function mb(_) {
        return _.msCrypto;
      }
      function pb(_) {
        return _.navigator;
      }
      function xb(_) {
        return _.navigator;
      }
      function yb(_) {
        return new Uint8Array(_);
      }
      function hb() {
        return a(function() {
          return new Headers();
        }, arguments);
      }
      function vb() {
        return a(function(_, e) {
          return new OffscreenCanvas(_ >>> 0, e >>> 0);
        }, arguments);
      }
      function Sb() {
        return new Array();
      }
      function Ib() {
        return a(function() {
          return new MessageChannel();
        }, arguments);
      }
      function Ab() {
        return a(function() {
          return new AbortController();
        }, arguments);
      }
      function Db() {
        return a(function(_) {
          return new IntersectionObserver(_);
        }, arguments);
      }
      function Pb() {
        return new Error();
      }
      function Mb() {
        return a(function(_) {
          return new ResizeObserver(_);
        }, arguments);
      }
      function Tb() {
        return new Object();
      }
      function Fb() {
        return a(function(_, e) {
          return new Worker(i(_, e));
        }, arguments);
      }
      function Bb(_, e) {
        return new Uint8Array(q(_, e));
      }
      function kb() {
        return new Object();
      }
      function Lb(_, e, t) {
        return new Uint8Array(_, e >>> 0, t >>> 0);
      }
      function Eb(_) {
        return new Uint8Array(_ >>> 0);
      }
      function Rb() {
        return a(function(_, e, t) {
          return new Request(i(_, e), t);
        }, arguments);
      }
      function Cb() {
        return a(function(_, e) {
          return new Blob(_, e);
        }, arguments);
      }
      function Ob() {
        return a(function(_) {
          return _.next();
        }, arguments);
      }
      function qb(_) {
        return _.node;
      }
      function Gb(_) {
        return _.now();
      }
      function Vb(_) {
        return _.now();
      }
      function Wb(_, e) {
        _.observe(e);
      }
      function Ub(_, e) {
        _.observe(e);
      }
      function zb(_, e, t) {
        _.observe(e, t);
      }
      function jb(_) {
        return Array.of(_);
      }
      function Kb(_, e) {
        return Array.of(_, e);
      }
      function $b(_) {
        return _.offsetX;
      }
      function Nb(_) {
        return _.offsetY;
      }
      function Qb(_) {
        return _.onSubmittedWorkDone();
      }
      function Xb() {
        return a(function(_, e) {
          const t = e.origin, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
          g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
        }, arguments);
      }
      function Yb(_) {
        return _.performance;
      }
      function Hb(_) {
        return _.persisted;
      }
      function Jb(_, e, t) {
        _.pixelStorei(e >>> 0, t);
      }
      function Zb(_, e, t) {
        _.pixelStorei(e >>> 0, t);
      }
      function _c(_) {
        _.play();
      }
      function ec(_) {
        return _.pointerId;
      }
      function tc(_, e) {
        const t = e.pointerType, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
        g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
      }
      function nc(_, e, t) {
        _.polygonOffset(e, t);
      }
      function rc(_, e, t) {
        _.polygonOffset(e, t);
      }
      function bc(_) {
        return _.port1;
      }
      function cc(_) {
        return _.port2;
      }
      function ac() {
        return a(function(_, e) {
          _.postMessage(e);
        }, arguments);
      }
      function fc() {
        return a(function(_, e, t) {
          _.postMessage(e, t);
        }, arguments);
      }
      function oc(_, e, t) {
        return _.postTask(e, t);
      }
      function uc(_) {
        return _.pressure;
      }
      function dc(_) {
        _.preventDefault();
      }
      function ic(_) {
        return _.process;
      }
      function gc() {
        return ResizeObserverEntry.prototype;
      }
      function sc(_, e, t) {
        Uint8Array.prototype.set.call(q(_, e), t);
      }
      function wc(_, e) {
        return _.push(e);
      }
      function lc(_, e, t) {
        _.queryCounterEXT(e, t >>> 0);
      }
      function mc() {
        return a(function(_, e, t) {
          return _.querySelectorAll(i(e, t));
        }, arguments);
      }
      function pc() {
        return a(function(_, e, t) {
          const n = _.querySelector(i(e, t));
          return s(n) ? 0 : w(n);
        }, arguments);
      }
      function xc(_) {
        return _.queueMicrotask;
      }
      function yc(_) {
        queueMicrotask(_);
      }
      function hc(_, e) {
        _.queueMicrotask(e);
      }
      function vc(_) {
        return _.queue;
      }
      function Sc() {
        return a(function(_, e) {
          _.randomFillSync(e);
        }, arguments);
      }
      function Ic(_, e) {
        _.readBuffer(e >>> 0);
      }
      function Ac() {
        return a(function(_, e, t, n, r, b, c, o) {
          _.readPixels(e, t, n, r, b >>> 0, c >>> 0, o);
        }, arguments);
      }
      function Dc() {
        return a(function(_, e, t, n, r, b, c, o) {
          _.readPixels(e, t, n, r, b >>> 0, c >>> 0, o);
        }, arguments);
      }
      function Pc() {
        return a(function(_, e, t, n, r, b, c, o) {
          _.readPixels(e, t, n, r, b >>> 0, c >>> 0, o);
        }, arguments);
      }
      function Mc() {
        return a(function(_, e, t, n) {
          _.removeEventListener(i(e, t), n);
        }, arguments);
      }
      function Tc() {
        return a(function(_, e) {
          _.removeListener(e);
        }, arguments);
      }
      function Fc() {
        return a(function(_, e, t, n) {
          const r = e.removeProperty(i(t, n)), b = y(r, f.__wbindgen_export, f.__wbindgen_export2), c = p;
          g().setInt32((_ >>> 0) + 4, c, true), g().setInt32((_ >>> 0) + 0, b, true);
        }, arguments);
      }
      function Bc(_, e, t, n, r, b) {
        _.renderbufferStorageMultisample(e >>> 0, t, n >>> 0, r, b);
      }
      function kc(_, e, t, n, r) {
        _.renderbufferStorage(e >>> 0, t >>> 0, n, r);
      }
      function Lc(_, e, t, n, r) {
        _.renderbufferStorage(e >>> 0, t >>> 0, n, r);
      }
      function Ec(_) {
        return _.repeat;
      }
      function Rc(_, e) {
        return _.requestAdapter(e);
      }
      function Cc() {
        return a(function(_, e) {
          return _.requestAnimationFrame(e);
        }, arguments);
      }
      function Oc(_, e) {
        return _.requestDevice(e);
      }
      function qc(_) {
        return _.requestFullscreen();
      }
      function Gc(_) {
        return _.requestFullscreen;
      }
      function Vc(_) {
        return _.requestIdleCallback;
      }
      function Wc() {
        return a(function(_, e) {
          return _.requestIdleCallback(e);
        }, arguments);
      }
      function Uc() {
        return a(function() {
          return module.require;
        }, arguments);
      }
      function zc(_) {
        return Promise.resolve(_);
      }
      function jc() {
        return a(function(_, e) {
          URL.revokeObjectURL(i(_, e));
        }, arguments);
      }
      function Kc(_, e, t, n) {
        _.samplerParameterf(e, t >>> 0, n);
      }
      function $c(_, e, t, n) {
        _.samplerParameteri(e, t >>> 0, n);
      }
      function Nc(_) {
        return _.scheduler;
      }
      function Qc(_) {
        return _.scheduler;
      }
      function Xc(_, e, t, n, r) {
        _.scissor(e, t, n, r);
      }
      function Yc(_, e, t, n, r) {
        _.scissor(e, t, n, r);
      }
      function Hc() {
        return a(function(_, e, t, n, r) {
          _.setAttribute(i(e, t), i(n, r));
        }, arguments);
      }
      function Jc(_, e, t) {
        _.setBindGroup(e >>> 0, t);
      }
      function Zc() {
        return a(function(_, e, t, n, r, b, c) {
          _.setBindGroup(e >>> 0, t, P(n, r), b, c >>> 0);
        }, arguments);
      }
      function _a(_, e, t, n) {
        _.setIndexBuffer(e, z[t], n);
      }
      function ea(_, e, t, n, r) {
        _.setIndexBuffer(e, z[t], n, r);
      }
      function ta(_, e) {
        _.setPipeline(e);
      }
      function na() {
        return a(function(_, e) {
          _.setPointerCapture(e);
        }, arguments);
      }
      function ra() {
        return a(function(_, e, t, n, r) {
          _.setProperty(i(e, t), i(n, r));
        }, arguments);
      }
      function ba(_, e) {
        _.setStencilReference(e >>> 0);
      }
      function ca() {
        return a(function(_, e) {
          return _.setTimeout(e);
        }, arguments);
      }
      function aa(_, e) {
        return setTimeout(_, e);
      }
      function fa() {
        return a(function(_, e, t) {
          return _.setTimeout(e, t);
        }, arguments);
      }
      function oa(_, e, t, n, r) {
        _.setVertexBuffer(e >>> 0, t, n, r);
      }
      function ua(_, e, t, n) {
        _.setVertexBuffer(e >>> 0, t, n);
      }
      function da(_, e, t) {
        _.set(e, t >>> 0);
      }
      function ia() {
        return a(function(_, e, t) {
          return Reflect.set(_, e, t);
        }, arguments);
      }
      function ga(_, e) {
        _.a = e;
      }
      function sa(_, e) {
        _.access = Oi[e];
      }
      function wa(_, e) {
        _.addressModeU = W[e];
      }
      function la(_, e) {
        _.addressModeV = W[e];
      }
      function ma(_, e) {
        _.addressModeW = W[e];
      }
      function pa(_, e) {
        _.alpha = e;
      }
      function xa(_, e) {
        _.alphaMode = Ti[e];
      }
      function ya(_, e) {
        _.alphaToCoverageEnabled = e !== 0;
      }
      function ha(_, e) {
        _.arrayLayerCount = e >>> 0;
      }
      function va(_, e) {
        _.arrayStride = e;
      }
      function Sa(_, e) {
        _.aspect = H[e];
      }
      function Ia(_, e) {
        _.aspect = H[e];
      }
      function Aa(_, e, t) {
        _.attributes = S(e, t);
      }
      function Da(_, e) {
        _.b = e;
      }
      function Pa(_, e) {
        _.baseArrayLayer = e >>> 0;
      }
      function Ma(_, e) {
        _.baseMipLevel = e >>> 0;
      }
      function Ta(_, e) {
        _.beginningOfPassWriteIndex = e >>> 0;
      }
      function Fa(_, e, t) {
        _.bindGroupLayouts = S(e, t);
      }
      function Ba(_, e) {
        _.binding = e >>> 0;
      }
      function ka(_, e) {
        _.binding = e >>> 0;
      }
      function La(_, e) {
        _.blend = e;
      }
      function Ea(_, e) {
        _.body = e;
      }
      function Ra(_, e) {
        _.box = Ki[e];
      }
      function Ca(_, e) {
        _.buffer = e;
      }
      function Oa(_, e) {
        _.buffer = e;
      }
      function qa(_, e, t) {
        _.buffers = S(e, t);
      }
      function Ga(_, e) {
        _.bytesPerRow = e >>> 0;
      }
      function Va(_, e) {
        _.cache = Ui[e];
      }
      function Wa(_, e) {
        _.clearValue = e;
      }
      function Ua(_, e, t) {
        _.code = i(e, t);
      }
      function za(_, e) {
        _.color = e;
      }
      function ja(_, e, t) {
        _.colorAttachments = S(e, t);
      }
      function Ka(_, e) {
        _.compare = U[e];
      }
      function $a(_, e) {
        _.compare = U[e];
      }
      function Na(_, e) {
        _.count = e >>> 0;
      }
      function Qa(_, e) {
        _.credentials = zi[e];
      }
      function Xa(_, e) {
        _.cullMode = Bi[e];
      }
      function Ya(_, e) {
        _.defaultQueue = e;
      }
      function Ha(_, e) {
        _.depthBias = e;
      }
      function Ja(_, e) {
        _.depthBiasClamp = e;
      }
      function Za(_, e) {
        _.depthBiasSlopeScale = e;
      }
      function _f(_, e) {
        _.depthClearValue = e;
      }
      function ef(_, e) {
        _.depthCompare = U[e];
      }
      function tf(_, e) {
        _.depthFailOp = K[e];
      }
      function nf(_, e) {
        _.depthLoadOp = j[e];
      }
      function rf(_, e) {
        _.depthOrArrayLayers = e >>> 0;
      }
      function bf(_, e) {
        _.depthReadOnly = e !== 0;
      }
      function cf(_, e) {
        _.depthSlice = e >>> 0;
      }
      function af(_, e) {
        _.depthStencil = e;
      }
      function ff(_, e) {
        _.depthStencilAttachment = e;
      }
      function of(_, e) {
        _.depthStoreOp = $[e];
      }
      function uf(_, e) {
        _.depthWriteEnabled = e !== 0;
      }
      function df(_, e) {
        _.device = e;
      }
      function gf(_, e) {
        _.dimension = N[e];
      }
      function sf(_, e) {
        _.dimension = qi[e];
      }
      function wf(_, e) {
        _.dstFactor = X[e];
      }
      function lf(_, e) {
        _.endOfPassWriteIndex = e >>> 0;
      }
      function mf(_, e, t) {
        _.entries = S(e, t);
      }
      function pf(_, e, t) {
        _.entries = S(e, t);
      }
      function xf(_, e, t) {
        _.entryPoint = i(e, t);
      }
      function yf(_, e, t) {
        _.entryPoint = i(e, t);
      }
      function hf(_, e) {
        _.externalTexture = e;
      }
      function vf(_, e) {
        _.failOp = K[e];
      }
      function Sf(_, e) {
        _.format = A[e];
      }
      function If(_, e) {
        _.format = A[e];
      }
      function Af(_, e) {
        _.format = A[e];
      }
      function Df(_, e) {
        _.format = A[e];
      }
      function Pf(_, e) {
        _.format = A[e];
      }
      function Mf(_, e) {
        _.format = A[e];
      }
      function Tf(_, e) {
        _.format = Vi[e];
      }
      function Ff(_, e) {
        _.fragment = e;
      }
      function Bf(_, e) {
        _.frontFace = ki[e];
      }
      function kf(_, e) {
        _.g = e;
      }
      function Lf(_, e) {
        _.hasDynamicOffset = e !== 0;
      }
      function Ef(_, e) {
        _.headers = e;
      }
      function Rf(_, e) {
        _.height = e >>> 0;
      }
      function Cf(_, e) {
        _.height = e >>> 0;
      }
      function Of(_, e) {
        _.height = e >>> 0;
      }
      function qf(_, e, t) {
        _.label = i(e, t);
      }
      function Gf(_, e, t) {
        _.label = i(e, t);
      }
      function Vf(_, e, t) {
        _.label = i(e, t);
      }
      function Wf(_, e, t) {
        _.label = i(e, t);
      }
      function Uf(_, e, t) {
        _.label = i(e, t);
      }
      function zf(_, e, t) {
        _.label = i(e, t);
      }
      function jf(_, e, t) {
        _.label = i(e, t);
      }
      function Kf(_, e, t) {
        _.label = i(e, t);
      }
      function $f(_, e, t) {
        _.label = i(e, t);
      }
      function Nf(_, e, t) {
        _.label = i(e, t);
      }
      function Qf(_, e, t) {
        _.label = i(e, t);
      }
      function Xf(_, e, t) {
        _.label = i(e, t);
      }
      function Yf(_, e, t) {
        _.label = i(e, t);
      }
      function Hf(_, e, t) {
        _.label = i(e, t);
      }
      function Jf(_, e) {
        _.layout = e;
      }
      function Zf(_, e) {
        _.layout = e;
      }
      function _o(_, e) {
        _.layout = Di[e];
      }
      function eo(_, e) {
        _.loadOp = j[e];
      }
      function to(_, e) {
        _.lodMaxClamp = e;
      }
      function no(_, e) {
        _.lodMinClamp = e;
      }
      function ro(_, e) {
        _.magFilter = Y[e];
      }
      function bo(_, e) {
        _.mappedAtCreation = e !== 0;
      }
      function co(_, e) {
        _.mask = e >>> 0;
      }
      function ao(_, e) {
        _.maxAnisotropy = e;
      }
      function fo(_, e, t) {
        _.method = i(e, t);
      }
      function oo(_, e) {
        _.minBindingSize = e;
      }
      function uo(_, e) {
        _.minFilter = Y[e];
      }
      function io(_, e) {
        _.mipLevelCount = e >>> 0;
      }
      function go(_, e) {
        _.mipLevelCount = e >>> 0;
      }
      function so(_, e) {
        _.mipLevel = e >>> 0;
      }
      function wo(_, e) {
        _.mipmapFilter = Li[e];
      }
      function lo(_, e) {
        _.mode = ji[e];
      }
      function mo(_, e) {
        _.mode = Fi[e];
      }
      function po(_, e) {
        _.module = e;
      }
      function xo(_, e) {
        _.module = e;
      }
      function yo(_, e) {
        _.multisample = e;
      }
      function ho(_, e) {
        _.multisampled = e !== 0;
      }
      function vo(_, e) {
        _.offset = e;
      }
      function So(_, e) {
        _.offset = e;
      }
      function Io(_, e) {
        _.offset = e;
      }
      function Ao(_, e) {
        _.onmessage = e;
      }
      function Do(_, e) {
        _.operation = Pi[e];
      }
      function Po(_, e) {
        _.origin = e;
      }
      function Mo(_, e) {
        _.passOp = K[e];
      }
      function To(_, e) {
        _.powerPreference = Ei[e];
      }
      function Fo(_, e) {
        _.primitive = e;
      }
      function Bo(_, e) {
        _.querySet = e;
      }
      function ko(_, e) {
        _.r = e;
      }
      function Lo(_, e, t) {
        _.requiredFeatures = S(e, t);
      }
      function Eo(_, e) {
        _.requiredLimits = e;
      }
      function Ro(_, e) {
        _.resolveTarget = e;
      }
      function Co(_, e) {
        _.resource = e;
      }
      function Oo(_, e) {
        _.resource = e;
      }
      function qo(_, e) {
        _.resource = e;
      }
      function Go(_, e) {
        _.resource = e;
      }
      function Vo(_, e) {
        _.rowsPerImage = e >>> 0;
      }
      function Wo(_, e) {
        _.sampleCount = e >>> 0;
      }
      function Uo(_, e) {
        _.sampleType = Gi[e];
      }
      function zo(_, e) {
        _.sampler = e;
      }
      function jo(_, e) {
        _.shaderLocation = e >>> 0;
      }
      function Ko(_, e) {
        _.signal = e;
      }
      function $o(_, e) {
        _.size = e;
      }
      function No(_, e) {
        _.size = e;
      }
      function Qo(_, e) {
        _.size = e;
      }
      function Xo(_, e) {
        _.srcFactor = X[e];
      }
      function Yo(_, e) {
        _.stencilBack = e;
      }
      function Ho(_, e) {
        _.stencilClearValue = e >>> 0;
      }
      function Jo(_, e) {
        _.stencilFront = e;
      }
      function Zo(_, e) {
        _.stencilLoadOp = j[e];
      }
      function _u(_, e) {
        _.stencilReadMask = e >>> 0;
      }
      function eu(_, e) {
        _.stencilReadOnly = e !== 0;
      }
      function tu(_, e) {
        _.stencilStoreOp = $[e];
      }
      function nu(_, e) {
        _.stencilWriteMask = e >>> 0;
      }
      function ru(_, e) {
        _.stepMode = Wi[e];
      }
      function bu(_, e) {
        _.storageTexture = e;
      }
      function cu(_, e) {
        _.storeOp = $[e];
      }
      function au(_, e) {
        _.stripIndexFormat = z[e];
      }
      function fu(_, e, t) {
        _.swizzle = i(e, t);
      }
      function ou(_, e, t) {
        _.targets = S(e, t);
      }
      function uu(_, e) {
        _.texture = e;
      }
      function du(_, e) {
        _.texture = e;
      }
      function iu(_, e) {
        _.timestampWrites = e;
      }
      function gu(_, e) {
        _.toneMapping = e;
      }
      function su(_, e) {
        _.topology = Ri[e];
      }
      function wu(_, e) {
        _.type = Ci[e];
      }
      function lu(_, e, t) {
        _.type = i(e, t);
      }
      function mu(_, e) {
        _.type = Mi[e];
      }
      function pu(_, e) {
        _.unclippedDepth = e !== 0;
      }
      function xu(_, e) {
        _.usage = e >>> 0;
      }
      function yu(_, e) {
        _.usage = e >>> 0;
      }
      function hu(_, e) {
        _.usage = e >>> 0;
      }
      function vu(_, e) {
        _.usage = e >>> 0;
      }
      function Su(_, e) {
        _.vertex = e;
      }
      function Iu(_, e) {
        _.viewDimension = N[e];
      }
      function Au(_, e) {
        _.viewDimension = N[e];
      }
      function Du(_, e, t) {
        _.viewFormats = S(e, t);
      }
      function Pu(_, e, t) {
        _.viewFormats = S(e, t);
      }
      function Mu(_, e) {
        _.view = e;
      }
      function Tu(_, e) {
        _.view = e;
      }
      function Fu(_, e) {
        _.visibility = e >>> 0;
      }
      function Bu(_, e) {
        _.width = e >>> 0;
      }
      function ku(_, e) {
        _.width = e >>> 0;
      }
      function Lu(_, e) {
        _.width = e >>> 0;
      }
      function Eu(_, e) {
        _.writeMask = e >>> 0;
      }
      function Ru(_, e) {
        _.x = e >>> 0;
      }
      function Cu(_, e) {
        _.y = e >>> 0;
      }
      function Ou(_, e) {
        _.z = e >>> 0;
      }
      function qu(_, e, t, n) {
        _.shaderSource(e, i(t, n));
      }
      function Gu(_, e, t, n) {
        _.shaderSource(e, i(t, n));
      }
      function Vu(_) {
        return _.shiftKey;
      }
      function Wu(_) {
        return _.shiftKey;
      }
      function Uu(_) {
        return _.signal;
      }
      function zu(_, e) {
        const t = e.stack, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
        g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
      }
      function ju(_) {
        _.start();
      }
      function Ku() {
        const _ = typeof globalThis > "u" ? void 0 : globalThis;
        return s(_) ? 0 : w(_);
      }
      function $u() {
        const _ = typeof global > "u" ? void 0 : global;
        return s(_) ? 0 : w(_);
      }
      function Nu() {
        const _ = typeof self > "u" ? void 0 : self;
        return s(_) ? 0 : w(_);
      }
      function Qu() {
        const _ = typeof window > "u" ? void 0 : window;
        return s(_) ? 0 : w(_);
      }
      function Xu(_) {
        return _.status;
      }
      function Yu(_, e, t, n, r) {
        _.stencilFuncSeparate(e >>> 0, t >>> 0, n, r >>> 0);
      }
      function Hu(_, e, t, n, r) {
        _.stencilFuncSeparate(e >>> 0, t >>> 0, n, r >>> 0);
      }
      function Ju(_, e, t) {
        _.stencilMaskSeparate(e >>> 0, t >>> 0);
      }
      function Zu(_, e, t) {
        _.stencilMaskSeparate(e >>> 0, t >>> 0);
      }
      function _d(_, e) {
        _.stencilMask(e >>> 0);
      }
      function ed(_, e) {
        _.stencilMask(e >>> 0);
      }
      function td(_, e, t, n, r) {
        _.stencilOpSeparate(e >>> 0, t >>> 0, n >>> 0, r >>> 0);
      }
      function nd(_, e, t, n, r) {
        _.stencilOpSeparate(e >>> 0, t >>> 0, n >>> 0, r >>> 0);
      }
      function rd(_) {
        return _.style;
      }
      function bd(_, e, t) {
        return _.subarray(e >>> 0, t >>> 0);
      }
      function cd(_, e, t) {
        _.submit(S(e, t));
      }
      function ad() {
        return a(function(_, e, t, n, r, b, c, o, u, d) {
          _.texImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
        }, arguments);
      }
      function fd() {
        return a(function(_, e, t, n, r, b, c, o, u, d) {
          _.texImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
        }, arguments);
      }
      function od() {
        return a(function(_, e, t, n, r, b, c, o, u, d) {
          _.texImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
        }, arguments);
      }
      function ud() {
        return a(function(_, e, t, n, r, b, c, o, u, d, m) {
          _.texImage3D(e >>> 0, t, n, r, b, c, o, u >>> 0, d >>> 0, m);
        }, arguments);
      }
      function dd() {
        return a(function(_, e, t, n, r, b, c, o, u, d, m) {
          _.texImage3D(e >>> 0, t, n, r, b, c, o, u >>> 0, d >>> 0, m);
        }, arguments);
      }
      function id(_, e, t, n) {
        _.texParameteri(e >>> 0, t >>> 0, n);
      }
      function gd(_, e, t, n) {
        _.texParameteri(e >>> 0, t >>> 0, n);
      }
      function sd(_, e, t, n, r, b) {
        _.texStorage2D(e >>> 0, t, n >>> 0, r, b);
      }
      function wd(_, e, t, n, r, b, c) {
        _.texStorage3D(e >>> 0, t, n >>> 0, r, b, c);
      }
      function ld() {
        return a(function(_, e, t, n, r, b, c, o, u, d) {
          _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
        }, arguments);
      }
      function md() {
        return a(function(_, e, t, n, r, b, c, o, u, d) {
          _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
        }, arguments);
      }
      function pd() {
        return a(function(_, e, t, n, r, b, c, o, u, d) {
          _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
        }, arguments);
      }
      function xd() {
        return a(function(_, e, t, n, r, b, c, o, u, d) {
          _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
        }, arguments);
      }
      function yd() {
        return a(function(_, e, t, n, r, b, c, o, u, d) {
          _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
        }, arguments);
      }
      function hd() {
        return a(function(_, e, t, n, r, b, c, o, u, d) {
          _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
        }, arguments);
      }
      function vd() {
        return a(function(_, e, t, n, r, b, c, o, u, d) {
          _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
        }, arguments);
      }
      function Sd() {
        return a(function(_, e, t, n, r, b, c, o, u, d) {
          _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
        }, arguments);
      }
      function Id() {
        return a(function(_, e, t, n, r, b, c, o, u, d) {
          _.texSubImage2D(e >>> 0, t, n, r, b, c, o >>> 0, u >>> 0, d);
        }, arguments);
      }
      function Ad() {
        return a(function(_, e, t, n, r, b, c, o, u, d, m, h) {
          _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m >>> 0, h);
        }, arguments);
      }
      function Dd() {
        return a(function(_, e, t, n, r, b, c, o, u, d, m, h) {
          _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m >>> 0, h);
        }, arguments);
      }
      function Pd() {
        return a(function(_, e, t, n, r, b, c, o, u, d, m, h) {
          _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m >>> 0, h);
        }, arguments);
      }
      function Md() {
        return a(function(_, e, t, n, r, b, c, o, u, d, m, h) {
          _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m >>> 0, h);
        }, arguments);
      }
      function Td() {
        return a(function(_, e, t, n, r, b, c, o, u, d, m, h) {
          _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m >>> 0, h);
        }, arguments);
      }
      function Fd() {
        return a(function(_, e, t, n, r, b, c, o, u, d, m, h) {
          _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m >>> 0, h);
        }, arguments);
      }
      function Bd() {
        return a(function(_, e, t, n, r, b, c, o, u, d, m, h) {
          _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m >>> 0, h);
        }, arguments);
      }
      function kd() {
        return a(function(_, e, t, n, r, b, c, o, u, d, m, h) {
          _.texSubImage3D(e >>> 0, t, n, r, b, c, o, u, d >>> 0, m >>> 0, h);
        }, arguments);
      }
      function Ld() {
        return a(function(_) {
          return _.text();
        }, arguments);
      }
      function Ed(_, e, t) {
        return _.then(e, t);
      }
      function Rd(_, e) {
        return _.then(e);
      }
      function Cd(_) {
        _.unconfigure();
      }
      function Od(_, e, t) {
        _.uniform1f(e, t);
      }
      function qd(_, e, t) {
        _.uniform1f(e, t);
      }
      function Gd(_, e, t) {
        _.uniform1i(e, t);
      }
      function Vd(_, e, t) {
        _.uniform1i(e, t);
      }
      function Wd(_, e, t) {
        _.uniform1ui(e, t >>> 0);
      }
      function Ud(_, e, t, n) {
        _.uniform2fv(e, x(t, n));
      }
      function zd(_, e, t, n) {
        _.uniform2fv(e, x(t, n));
      }
      function jd(_, e, t, n) {
        _.uniform2iv(e, I(t, n));
      }
      function Kd(_, e, t, n) {
        _.uniform2iv(e, I(t, n));
      }
      function $d(_, e, t, n) {
        _.uniform2uiv(e, P(t, n));
      }
      function Nd(_, e, t, n) {
        _.uniform3fv(e, x(t, n));
      }
      function Qd(_, e, t, n) {
        _.uniform3fv(e, x(t, n));
      }
      function Xd(_, e, t, n) {
        _.uniform3iv(e, I(t, n));
      }
      function Yd(_, e, t, n) {
        _.uniform3iv(e, I(t, n));
      }
      function Hd(_, e, t, n) {
        _.uniform3uiv(e, P(t, n));
      }
      function Jd(_, e, t, n, r, b) {
        _.uniform4f(e, t, n, r, b);
      }
      function Zd(_, e, t, n, r, b) {
        _.uniform4f(e, t, n, r, b);
      }
      function _0(_, e, t, n) {
        _.uniform4fv(e, x(t, n));
      }
      function e0(_, e, t, n) {
        _.uniform4fv(e, x(t, n));
      }
      function t0(_, e, t, n) {
        _.uniform4iv(e, I(t, n));
      }
      function n0(_, e, t, n) {
        _.uniform4iv(e, I(t, n));
      }
      function r0(_, e, t, n) {
        _.uniform4uiv(e, P(t, n));
      }
      function b0(_, e, t, n) {
        _.uniformBlockBinding(e, t >>> 0, n >>> 0);
      }
      function c0(_, e, t, n, r) {
        _.uniformMatrix2fv(e, t !== 0, x(n, r));
      }
      function a0(_, e, t, n, r) {
        _.uniformMatrix2fv(e, t !== 0, x(n, r));
      }
      function f0(_, e, t, n, r) {
        _.uniformMatrix2x3fv(e, t !== 0, x(n, r));
      }
      function o0(_, e, t, n, r) {
        _.uniformMatrix2x4fv(e, t !== 0, x(n, r));
      }
      function u0(_, e, t, n, r) {
        _.uniformMatrix3fv(e, t !== 0, x(n, r));
      }
      function d0(_, e, t, n, r) {
        _.uniformMatrix3fv(e, t !== 0, x(n, r));
      }
      function i0(_, e, t, n, r) {
        _.uniformMatrix3x2fv(e, t !== 0, x(n, r));
      }
      function g0(_, e, t, n, r) {
        _.uniformMatrix3x4fv(e, t !== 0, x(n, r));
      }
      function s0(_, e, t, n, r) {
        _.uniformMatrix4fv(e, t !== 0, x(n, r));
      }
      function w0(_, e, t, n, r) {
        _.uniformMatrix4fv(e, t !== 0, x(n, r));
      }
      function l0(_, e, t, n, r) {
        _.uniformMatrix4x2fv(e, t !== 0, x(n, r));
      }
      function m0(_, e, t, n, r) {
        _.uniformMatrix4x3fv(e, t !== 0, x(n, r));
      }
      function p0(_) {
        _.unmap();
      }
      function x0(_, e) {
        _.unobserve(e);
      }
      function y0(_, e) {
        const t = e.url, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
        g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
      }
      function h0(_, e) {
        _.useProgram(e);
      }
      function v0(_, e) {
        _.useProgram(e);
      }
      function S0(_) {
        const e = _.userAgentData;
        return s(e) ? 0 : w(e);
      }
      function I0() {
        return a(function(_, e) {
          const t = e.userAgent, n = y(t, f.__wbindgen_export, f.__wbindgen_export2), r = p;
          g().setInt32((_ >>> 0) + 4, r, true), g().setInt32((_ >>> 0) + 0, n, true);
        }, arguments);
      }
      function A0(_) {
        return _.value;
      }
      function D0(_) {
        return _.versions;
      }
      function P0(_, e, t) {
        _.vertexAttribDivisorANGLE(e >>> 0, t >>> 0);
      }
      function M0(_, e, t) {
        _.vertexAttribDivisor(e >>> 0, t >>> 0);
      }
      function T0(_, e, t, n, r, b) {
        _.vertexAttribIPointer(e >>> 0, t, n >>> 0, r, b);
      }
      function F0(_, e, t, n, r, b, c) {
        _.vertexAttribPointer(e >>> 0, t, n >>> 0, r !== 0, b, c);
      }
      function B0(_, e, t, n, r, b, c) {
        _.vertexAttribPointer(e >>> 0, t, n >>> 0, r !== 0, b, c);
      }
      function k0(_, e, t, n, r) {
        _.viewport(e, t, n, r);
      }
      function L0(_, e, t, n, r) {
        _.viewport(e, t, n, r);
      }
      function E0(_) {
        const e = _.visibilityState;
        return ($i.indexOf(e) + 1 || 3) - 1;
      }
      function R0(_) {
        console.warn(_);
      }
      function C0(_) {
        const e = _.webkitFullscreenElement;
        return s(e) ? 0 : w(e);
      }
      function O0(_) {
        _.webkitRequestFullscreen();
      }
      function q0(_) {
        return _.width;
      }
      function G0() {
        return a(function(_, e, t, n, r, b) {
          _.writeTexture(e, q(t, n), r, b);
        }, arguments);
      }
      function V0(_, e) {
        return v(_, e, gi);
      }
      function W0(_, e) {
        return v(_, e, vi);
      }
      function U0(_, e) {
        return v(_, e, hi);
      }
      function z0(_, e) {
        return v(_, e, si);
      }
      function j0(_, e) {
        return v(_, e, wi);
      }
      function K0(_, e) {
        return v(_, e, li);
      }
      function $0(_, e) {
        return v(_, e, Si);
      }
      function N0(_, e) {
        return v(_, e, mi);
      }
      function Q0(_, e) {
        return v(_, e, pi);
      }
      function X0(_, e) {
        return v(_, e, xi);
      }
      function Y0(_, e) {
        return v(_, e, yi);
      }
      function H0(_, e) {
        return v(_, e, Ii);
      }
      function J0(_, e) {
        return v(_, e, Ai);
      }
      function Z0(_, e) {
        return v(_, e, di);
      }
      function _i(_, e) {
        return v(_, e, ii);
      }
      function ei(_) {
        return _;
      }
      function ti(_, e) {
        return x(_, e);
      }
      function ni(_, e) {
        return Ni(_, e);
      }
      function ri(_, e) {
        return I(_, e);
      }
      function bi(_, e) {
        return Qi(_, e);
      }
      function ci(_, e) {
        return Xi(_, e);
      }
      function ai(_, e) {
        return P(_, e);
      }
      function fi(_, e) {
        return q(_, e);
      }
      function oi(_, e) {
        return i(_, e);
      }
      function ui() {
        const _ = f.__wbindgen_externrefs;
        _.set(0, void 0), _.set(1024, void 0), _.set(1025, null), _.set(1026, true), _.set(1027, false);
      }
      function di(_, e) {
        f.__wasm_bindgen_func_elem_3718(_, e);
      }
      function ii(_, e) {
        f.__wasm_bindgen_func_elem_1702(_, e);
      }
      function gi(_, e, t) {
        f.__wasm_bindgen_func_elem_3719(_, e, t);
      }
      function si(_, e, t) {
        f.__wasm_bindgen_func_elem_3719_3(_, e, t);
      }
      function wi(_, e, t) {
        f.__wasm_bindgen_func_elem_3719_4(_, e, t);
      }
      function li(_, e, t) {
        f.__wasm_bindgen_func_elem_3719_5(_, e, t);
      }
      function mi(_, e, t) {
        f.__wasm_bindgen_func_elem_3719_7(_, e, t);
      }
      function pi(_, e, t) {
        f.__wasm_bindgen_func_elem_3719_8(_, e, t);
      }
      function xi(_, e, t) {
        f.__wasm_bindgen_func_elem_3719_9(_, e, t);
      }
      function yi(_, e, t) {
        f.__wasm_bindgen_func_elem_3719_10(_, e, t);
      }
      function hi(_, e, t, n) {
        f.__wasm_bindgen_func_elem_3720(_, e, t, n);
      }
      function vi(_, e, t) {
        try {
          const b = f.__wbindgen_add_to_stack_pointer(-16) >>> 0;
          f.__wasm_bindgen_func_elem_11921(b, _, e, t);
          var n = g().getInt32(b + 0, true), r = g().getInt32(b + 4, true);
          if (r) throw G(n);
        } finally {
          f.__wbindgen_add_to_stack_pointer(16);
        }
      }
      function Si(_, e, t) {
        try {
          const b = f.__wbindgen_add_to_stack_pointer(-16) >>> 0;
          f.__wasm_bindgen_func_elem_3975(b, _, e, t);
          var n = g().getInt32(b + 0, true), r = g().getInt32(b + 4, true);
          if (r) throw G(n);
        } finally {
          f.__wbindgen_add_to_stack_pointer(16);
        }
      }
      function Ii(_, e, t) {
        try {
          const b = f.__wbindgen_add_to_stack_pointer(-16) >>> 0;
          f.__wasm_bindgen_func_elem_3975_11(b, _, e, t);
          var n = g().getInt32(b + 0, true), r = g().getInt32(b + 4, true);
          if (r) throw G(n);
        } finally {
          f.__wbindgen_add_to_stack_pointer(16);
        }
      }
      function Ai(_, e, t) {
        try {
          const b = f.__wbindgen_add_to_stack_pointer(-16) >>> 0;
          f.__wasm_bindgen_func_elem_3975_12(b, _, e, t);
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
      ], Di = [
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
      ], Pi = [
        "add",
        "subtract",
        "reverse-subtract",
        "min",
        "max"
      ], Mi = [
        "uniform",
        "storage",
        "read-only-storage"
      ], Ti = [
        "opaque",
        "premultiplied"
      ], Fi = [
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
      ], Bi = [
        "none",
        "front",
        "back"
      ], Y = [
        "nearest",
        "linear"
      ], ki = [
        "ccw",
        "cw"
      ], z = [
        "uint16",
        "uint32"
      ], j = [
        "load",
        "clear"
      ], Li = [
        "nearest",
        "linear"
      ], Ei = [
        "low-power",
        "high-performance"
      ], Ri = [
        "point-list",
        "line-list",
        "line-strip",
        "triangle-list",
        "triangle-strip"
      ], Ci = [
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
      ], Oi = [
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
      ], qi = [
        "1d",
        "2d",
        "3d"
      ], A = [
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
      ], Gi = [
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
      ], Vi = [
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
      ], Wi = [
        "vertex",
        "instance"
      ], Ui = [
        "default",
        "no-store",
        "reload",
        "no-cache",
        "force-cache",
        "only-if-cached"
      ], zi = [
        "omit",
        "same-origin",
        "include"
      ], ji = [
        "same-origin",
        "no-cors",
        "cors",
        "navigate"
      ], Ki = [
        "border-box",
        "content-box",
        "device-pixel-content-box"
      ], $i = [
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
        return _ = _ >>> 0, Yi().subarray(_ / 4, _ / 4 + e);
      }
      function Ni(_, e) {
        return _ = _ >>> 0, Hi().subarray(_ / 2, _ / 2 + e);
      }
      function I(_, e) {
        return _ = _ >>> 0, Ji().subarray(_ / 4, _ / 4 + e);
      }
      function Qi(_, e) {
        return _ = _ >>> 0, Zi().subarray(_ / 1, _ / 1 + e);
      }
      function S(_, e) {
        _ = _ >>> 0;
        const t = g(), n = [];
        for (let r = _; r < _ + 4 * e; r += 4) n.push(f.__wbindgen_externrefs.get(t.getUint32(r, true)));
        return n;
      }
      function Xi(_, e) {
        return _ = _ >>> 0, _g().subarray(_ / 2, _ / 2 + e);
      }
      function P(_, e) {
        return _ = _ >>> 0, eg().subarray(_ / 4, _ / 4 + e);
      }
      function q(_, e) {
        return _ = _ >>> 0, M().subarray(_ / 1, _ / 1 + e);
      }
      let D = null;
      function g() {
        return (D === null || D.buffer.detached === true || D.buffer.detached === void 0 && D.buffer !== f.memory.buffer) && (D = new DataView(f.memory.buffer)), D;
      }
      let F = null;
      function Yi() {
        return (F === null || F.byteLength === 0) && (F = new Float32Array(f.memory.buffer)), F;
      }
      let B = null;
      function Hi() {
        return (B === null || B.byteLength === 0) && (B = new Int16Array(f.memory.buffer)), B;
      }
      let k = null;
      function Ji() {
        return (k === null || k.byteLength === 0) && (k = new Int32Array(f.memory.buffer)), k;
      }
      let L = null;
      function Zi() {
        return (L === null || L.byteLength === 0) && (L = new Int8Array(f.memory.buffer)), L;
      }
      function i(_, e) {
        return _ = _ >>> 0, ng(M().subarray(_, _ + e));
      }
      let E = null;
      function _g() {
        return (E === null || E.byteLength === 0) && (E = new Uint16Array(f.memory.buffer)), E;
      }
      let R = null;
      function eg() {
        return (R === null || R.byteLength === 0) && (R = new Uint32Array(f.memory.buffer)), R;
      }
      let C = null;
      function M() {
        return (C === null || C.byteLength === 0) && (C = new Uint8Array(f.memory.buffer)), C;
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
          const o = T.encode(_), u = e(o.length, 1) >>> 0;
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
          const o = M().subarray(r + c, r + n), u = T.encodeInto(_, o);
          c += u.written, r = t(r, n, c, 1) >>> 0;
        }
        return p = c, r;
      }
      function G(_) {
        const e = f.__wbindgen_externrefs.get(_);
        return f.__wbindgen_export7(_), e;
      }
      let O = new TextDecoder("utf-8", {
        ignoreBOM: true
      });
      O.decode();
      const tg = 2146435072;
      let V = 0;
      function ng(_) {
        return V += _.length, V >= tg && (O = new TextDecoder("utf-8", {
          ignoreBOM: true
        }), O.decode(), V = _.length), O.decode(_);
      }
      const T = new TextEncoder();
      "encodeInto" in T || (T.encodeInto = function(_, e) {
        const t = T.encode(_);
        return e.set(t), {
          read: _.length,
          written: t.length
        };
      });
      let p = 0, f;
      function rg(_) {
        f = _;
      }
      URL = globalThis.URL;
      const l = await __({
        "./demo_bg.js": {
          __wbg_next_af5ac6a08bb0a717: Ob,
          __wbg_done_57e08d0be6e30c02: wn,
          __wbg_value_e0f328965e184931: A0,
          __wbg_get_d7176cfb76d71114: Or,
          __wbg_then_656f253a5dd7d8ea: Ed,
          __wbg_new_bb74001155cb8ca8: Pb,
          __wbg_stack_575c4e0918581b9c: zu,
          __wbg_error_757e9472f8410341: Ln,
          __wbg_fetch_074561c3e313c86f: On,
          __wbg_setTimeout_3a808dd861dd3c12: aa,
          __wbg_clearTimeout_333bba87532ab9d3: Me,
          __wbg_crypto_23f565a907d30078: Pt,
          __wbg_process_91f425a63f58e399: ic,
          __wbg_versions_6e128a981b0df859: D0,
          __wbg_node_86166ff8ce1f2002: qb,
          __wbg_msCrypto_d5f06fad6bf1409b: mb,
          __wbg_require_9a7d8cc2e1d275c0: Uc,
          __wbg_call_a410eb4b59ed5965: le,
          __wbg_randomFillSync_34b023059e3363de: Sc,
          __wbg_getRandomValues_d2908e0b99612b91: Ir,
          __wbg_userAgentData_0148e444c4b01dac: S0,
          __wbg_brands_2780bfb7d7c2c92d: ae,
          __wbg_length_b03a0fabb109b1e9: nb,
          __wbg_get_unchecked_e6325ad374eff861: qr,
          __wbg_brand_f6daadda82638256: ce,
          __wbg_cancel_65f38182e2eeac5c: xe,
          __wbg_requestFullscreen_93781fd09368f2da: Gc,
          __wbg_requestFullscreen_3f16e43f398ce624: qc,
          __wbg_webkitFullscreenElement_764e8753a8a542d7: C0,
          __wbg_webkitRequestFullscreen_c4ec4df7be373ffd: O0,
          __wbg_getCoalescedEvents_3744f7436b47befb: nr,
          __wbg_scheduler_dfe8fec13ee211e7: Nc,
          __wbg_requestIdleCallback_9a533647a3cd774f: Vc,
          __wbg_offsetX_33cc94e6aa2a69cf: $b,
          __wbg_offsetY_0d764c86f554a605: Nb,
          __wbg_prototype_8e722a92fa7fa7ae: gc,
          __wbg_push_c9f4893fc209f768: wc,
          __wbg_catch_fd4c7ea14fde9d83: ye,
          __wbg_scheduler_ff2cc7a0c49a1152: Qc,
          __wbg_animate_8f41e2f47c7d04ab: A_,
          __wbg_play_3997a1be51d27925: _c,
          __wbg_Window_0a3317a0ead8de46: t_,
          __wbg_postTask_e2439afddcdfbb55: oc,
          __wbg_getOwnPropertyDescriptor_91249f9236d5b666: sr,
          __wbg_performance_7e4e4494fdc9d07a: Yb,
          __wbg_now_e7c6795a7f81e10f: Vb,
          __wbg_set_dst_factor_342de52a23947801: wf,
          __wbg_set_operation_db4a536bc52f6dae: Do,
          __wbg_set_src_factor_8d9aaf6b8f9272ee: Xo,
          __wbg_set_texture_cb63e74fbc1881b2: du,
          __wbg_set_mip_level_db088ef5b22ed2c3: so,
          __wbg_set_x_e1dd17c522389a59: Ru,
          __wbg_set_y_3d6c599a88a9d48b: Cu,
          __wbg_set_z_44dae2609d70b666: Ou,
          __wbg_set_origin_gpu_origin_3d_dict_097019584e936064: Po,
          __wbg_set_aspect_537204792f1b8363: Sa,
          __wbg_Window_2eea0e8c11667edf: n_,
          __wbg_gpu_d3192d6ec3a8dfb0: Gr,
          __wbg_WorkerGlobalScope_3c7dac1200510f9e: r_,
          __wbg_set_a_c10584fce6626ad0: ga,
          __wbg_set_b_a82811c292445be8: Da,
          __wbg_set_g_3cd552413d0102bd: kf,
          __wbg_set_r_60e468c45c11fe98: ko,
          __wbg_queue_2fe18f51dae24ad8: vc,
          __wbg_set_power_preference_5c924792c0b7d1a5: To,
          __wbg_requestAdapter_585159593620fb46: Rc,
          __wbg_new_typed_6b60b99917da27d6: kb,
          __wbg_set_required_limits_e2c075dba989e66d: Eo,
          __wbg_set_required_features_c44faf98b88d8c08: Lo,
          __wbg_set_label_57f38231237c863c: jf,
          __wbg_set_label_496e885ab069e462: Wf,
          __wbg_set_default_queue_36841423ab02cc9c: Ya,
          __wbg_requestDevice_e45d8656c8ce010d: Oc,
          __wbg_set_color_attachments_04ae6872abb7067a: ja,
          __wbg_set_label_31c19a3edc4c1ffc: Vf,
          __wbg_set_view_gpu_texture_view_2d1c9764e64335da: Mu,
          __wbg_set_depth_clear_value_5ddc7445f95b1e8c: _f,
          __wbg_set_depth_load_op_cd9399b2a1aeb27f: nf,
          __wbg_set_depth_store_op_4b18cf06aca55f0d: of,
          __wbg_set_depth_read_only_8e101643b4dc6800: bf,
          __wbg_set_stencil_clear_value_46dba0a9445d0b04: Ho,
          __wbg_set_stencil_load_op_79497f0241045cfd: Zo,
          __wbg_set_stencil_store_op_6c546a97e2c32943: tu,
          __wbg_set_stencil_read_only_fa00b471cdfbdf2c: eu,
          __wbg_set_depth_stencil_attachment_b5435d602eae5c49: ff,
          __wbg_set_query_set_492cb67282ac7efd: Bo,
          __wbg_set_beginning_of_pass_write_index_5760dd556c807a29: Ta,
          __wbg_set_end_of_pass_write_index_38547bb3bf00561d: lf,
          __wbg_set_timestamp_writes_8e405402c9aa6a30: iu,
          __wbg_beginRenderPass_42a259ff4e5eca67: k_,
          __wbg_copyBufferToBuffer_ab515d9e18aba1b2: Xe,
          __wbg_copyBufferToBuffer_058fe5a11db95e39: Qe,
          __wbg_set_width_dd4c83e1ef206e79: ku,
          __wbg_set_height_3ca3c1399affb821: Rf,
          __wbg_set_depth_or_array_layers_11191d450172560c: rf,
          __wbg_label_41404e58f675de82: eb,
          __wbg_set_label_7f5e4047ed2f8586: Qf,
          __wbg_finish_19a97d34cce03dd8: Gn,
          __wbg_finish_8642c0ffd4348612: Wn,
          __wbg_drawIndexed_98ceae7826d3cf38: In,
          __wbg_setPipeline_6d973f4b18cd7b1d: ta,
          __wbg_setBindGroup_a49c15c4441b469a: Zc,
          __wbg_setBindGroup_1c631d224e86f4ff: Jc,
          __wbg_setIndexBuffer_ca6593b4735d4af1: ea,
          __wbg_setIndexBuffer_c1fc7334b72a9a91: _a,
          __wbg_setVertexBuffer_cde9ec4cabcf11bd: ua,
          __wbg_setVertexBuffer_6986cd9a499052ce: oa,
          __wbg_setStencilReference_4d2b26565eb04a90: ba,
          __wbg_draw_1fec30819b27edeb: An,
          __wbg_end_c253c98163862dc7: Bn,
          __wbg_getPreferredCanvasFormat_1de1aae5b9a5e3df: mr,
          __wbg_getCurrentTexture_9f208d94dd233dd0: or,
          __wbg_set_device_e1989a9753656b32: df,
          __wbg_set_format_866d67f28c039002: Pf,
          __wbg_set_usage_b2285d12a5563fad: yu,
          __wbg_set_alpha_mode_4646987756aa5ff8: xa,
          __wbg_set_mode_425a90c9485509d3: mo,
          __wbg_set_tone_mapping_49e57d30c4e2b9d8: gu,
          __wbg_set_view_formats_77b2cc2d6f82e949: Pu,
          __wbg_configure_508f3035b606bb74: je,
          __wbg_set_size_f64_022e714b45b83beb: $o,
          __wbg_set_usage_c8b7e3dd0386c7f2: hu,
          __wbg_set_mapped_at_creation_0616361b10981ac1: bo,
          __wbg_set_label_bf51a1d84477ec41: Hf,
          __wbg_createBuffer_abdff9466d60b4ee: tt,
          __wbg_set_address_mode_u_9d4a6b7fb12d52c7: wa,
          __wbg_set_address_mode_v_c4df7f3bcc066f7e: la,
          __wbg_set_address_mode_w_99ce5a7913ce52d9: ma,
          __wbg_set_compare_b3ab6e1379b9c302: $a,
          __wbg_set_lod_max_clamp_a9fc529c572a529b: to,
          __wbg_set_lod_min_clamp_73afd2563305d99e: no,
          __wbg_set_mag_filter_6ff069574e3892b0: ro,
          __wbg_set_min_filter_d96dbb8a914e7388: uo,
          __wbg_set_mipmap_filter_f96145b9e64d5e29: wo,
          __wbg_set_max_anisotropy_6a86b14f3eb2a719: ao,
          __wbg_set_label_aa73a21a4115eae3: Yf,
          __wbg_createSampler_c47d9e091432ab0a: mt,
          __wbg_set_format_1bcb69a0005dc591: If,
          __wbg_set_size_gpu_extent_3d_dict_d5012481f53e341b: Qo,
          __wbg_set_usage_7b0866ec354636cd: xu,
          __wbg_set_label_8b7500efde338eae: Xf,
          __wbg_set_dimension_b2b546bc12deb9d8: sf,
          __wbg_set_mip_level_count_fe07e6f279d6da19: io,
          __wbg_set_sample_count_f7cddcd3728eda9d: Wo,
          __wbg_set_view_formats_55eb8a43bfe505a8: Du,
          __wbg_createTexture_5f030a0cccdc8591: vt,
          __wbg_set_entries_83553e0d824e7225: mf,
          __wbg_set_layout_d8388bf40a3a730e: Zf,
          __wbg_set_label_510a72e0966ccd97: Uf,
          __wbg_createBindGroup_e6598a031aa86476: _t,
          __wbg_set_code_b90c14daa54c8978: Ua,
          __wbg_set_label_62dea017efeb3cd5: Nf,
          __wbg_createShaderModule_e97d2748d02dfa91: pt,
          __wbg_set_label_3128cf7873e92d5b: Gf,
          __wbg_createCommandEncoder_2bf53c21b5947b1d: rt,
          __wbg_set_bind_group_layouts_5329f6a47819b2e9: Fa,
          __wbg_set_label_1e222b35c5da959d: qf,
          __wbg_createPipelineLayout_cfa06d2b432b7035: ot,
          __wbg_set_module_8f8c2144065dccb9: xo,
          __wbg_set_entry_point_5ae0e66efbe4160a: yf,
          __wbg_set_buffers_c84a904e0bd1b2cd: qa,
          __wbg_set_layout_a74188e1dbdc0fe9: Jf,
          __wbg_set_layout_gpu_auto_layout_mode_7875511e8e2273e6: _o,
          __wbg_set_vertex_a6a70b2046ef0ae3: Su,
          __wbg_set_label_5ccf8db37baa30a5: $f,
          __wbg_set_format_0e9595f136034b67: Sf,
          __wbg_set_depth_compare_7e3a3aeacdfc7d7a: ef,
          __wbg_set_depth_write_enabled_7f0e4a32c951cb7c: uf,
          __wbg_set_depth_bias_8cc1a4153fa45e08: Ha,
          __wbg_set_depth_bias_clamp_adff2fd4226c3fb0: Ja,
          __wbg_set_depth_bias_slope_scale_eb5780a9cdfa55c3: Za,
          __wbg_set_compare_0212c3277af6a7ce: Ka,
          __wbg_set_depth_fail_op_0f75cea1fbd4de95: tf,
          __wbg_set_fail_op_6c342d0f685f7b1e: vf,
          __wbg_set_pass_op_b17feb07de60d284: Mo,
          __wbg_set_stencil_back_8326bd82f1da7921: Yo,
          __wbg_set_stencil_front_575bafa45e8771d7: Jo,
          __wbg_set_stencil_read_mask_87d971c444123137: _u,
          __wbg_set_stencil_write_mask_47e59137a091b37c: nu,
          __wbg_set_depth_stencil_729bfbca84f81e1d: af,
          __wbg_set_module_8941a7db834daaf3: po,
          __wbg_set_targets_cf244a380cf7fdbb: ou,
          __wbg_set_entry_point_2b818b2b46a795a3: xf,
          __wbg_set_fragment_fd5c7bab9a6111cf: Ff,
          __wbg_set_count_99df4fb7fab8a7e1: Na,
          __wbg_set_mask_d62af41b26ab9327: co,
          __wbg_set_alpha_to_coverage_enabled_4bcb9e56effd3121: ya,
          __wbg_set_multisample_139ca36fe0605f42: yo,
          __wbg_set_cull_mode_e5c61bf18a070412: Xa,
          __wbg_set_front_face_138688a8c1b3cfde: Bf,
          __wbg_set_strip_index_format_50f7945f2327bb2d: au,
          __wbg_set_topology_d0d6b2cf48db34a3: su,
          __wbg_set_unclipped_depth_6767e627784c6031: pu,
          __wbg_set_primitive_a63d47cd359ade98: Fo,
          __wbg_createRenderPipeline_578e922ae509d0c4: gt,
          __wbg_set_entries_a81c802d23f96bf0: pf,
          __wbg_set_label_5b17d3ac9a5e25bc: Kf,
          __wbg_createBindGroupLayout_db62c0c8d59c1362: Ze,
          __wbg_set_bytes_per_row_c107816902d500cd: Ga,
          __wbg_set_rows_per_image_b6217b6cb2ec075d: Vo,
          __wbg_set_offset_f64_d8651db8fd8ed00b: Io,
          __wbg_writeTexture_79caa0350c508976: G0,
          __wbg_onSubmittedWorkDone_c3071df8f9e882bb: Qb,
          __wbg_submit_8d87f9cb410e6352: cd,
          __wbg_getMappedRange_7793601815075041: gr,
          __wbg_unmap_48f231ef442cb798: p0,
          __wbg_mapAsync_ce2b6eca2cec92cb: ob,
          __wbg_set_dimension_315cda9b2b3e0cb5: gf,
          __wbg_set_format_595df81b8b690c02: Df,
          __wbg_set_aspect_cc2c0aaff9e71e54: Ia,
          __wbg_set_base_array_layer_e4ff992dae3d0af4: Pa,
          __wbg_set_array_layer_count_d5f69c3e84dbebab: ha,
          __wbg_set_base_mip_level_38d21b3f72b1110b: Ma,
          __wbg_set_mip_level_count_fef47599c44e4c82: go,
          __wbg_set_label_526028252d40d174: zf,
          __wbg_set_usage_ca7d785db4180589: vu,
          __wbg_set_swizzle_8e43a403799f06f9: fu,
          __wbg_createView_09e0e676463cecea: Dt,
          __wbg_set_format_ebf9d567b8d4afc2: Tf,
          __wbg_set_offset_f64_bc71ee6fddd1fb17: So,
          __wbg_set_shader_location_4fa3247172ad948b: jo,
          __wbg_set_alpha_9c6632a72ce86d83: pa,
          __wbg_set_color_6a9a7410beffe72a: za,
          __wbg_set_type_31e20f0b61e50f2e: wu,
          __wbg_set_visibility_d8ea3574e0e137eb: Fu,
          __wbg_set_storage_texture_9c4a1180856c82b6: bu,
          __wbg_set_external_texture_13401fa1bd40c47a: hf,
          __wbg_set_binding_3d9d4b7a26fe2e2e: ka,
          __wbg_set_buffer_f3cfae17d1ada91e: Oa,
          __wbg_set_sampler_23763dc73f0bab3d: zo,
          __wbg_set_texture_996d791f1f9a8b68: uu,
          __wbg_set_sample_type_211f00b57d41bf06: Uo,
          __wbg_set_multisampled_d6ed016fc0043a05: ho,
          __wbg_set_view_dimension_5ea01bec4c723843: Iu,
          __wbg_set_view_dimension_9f23d7f33f12b18f: Au,
          __wbg_set_format_529223e60c23e379: Af,
          __wbg_set_access_765ccaa76b436f54: sa,
          __wbg_set_format_a5701fc343b21d86: Mf,
          __wbg_set_blend_c5091558527de73c: La,
          __wbg_set_write_mask_9b151e942e8fef96: Eu,
          __wbg_set_load_op_1ecb0b9b70a47c27: eo,
          __wbg_set_store_op_1fe727a8c941ca31: cu,
          __wbg_set_view_gpu_texture_view_5b749199acf98274: Tu,
          __wbg_set_clear_value_gpu_color_dict_6d8d4f520f17daaf: Wa,
          __wbg_set_depth_slice_2b16593e80eed989: cf,
          __wbg_set_resolve_target_gpu_texture_view_8a94cc2f0fa03806: Ro,
          __wbg_set_array_stride_f64_8d8f69d2fab3e457: va,
          __wbg_set_attributes_2a97cc1ef0b33ffc: Aa,
          __wbg_set_step_mode_4282ed7515adb6ee: ru,
          __wbg_set_has_dynamic_offset_164fb4a2b4721362: Lf,
          __wbg_set_min_binding_size_f64_d8b4e8185b1ce74d: oo,
          __wbg_set_type_8dbdcbfa0280e69f: mu,
          __wbg_set_buffer_49291c4c965118d4: Ca,
          __wbg_set_offset_f64_0a6e44a63de4bac0: vo,
          __wbg_set_size_f64_9f13972c2ee3222a: No,
          __wbg_set_binding_2a0bed71de1fe704: Ba,
          __wbg_set_resource_gpu_buffer_binding_f2479c87d3e760af: Oo,
          __wbg_set_resource_e4f3d29c3864a285: Co,
          __wbg_set_resource_gpu_texture_view_8bb84664b75cd0f5: Go,
          __wbg_set_resource_gpu_external_texture_e8df66e0fcb42bd6: qo,
          __wbg_unconfigure_9b44be57c8467275: Cd,
          __wbg_includes_40dae55ee37516e5: zr,
          __wbg_clearBufferfv_474b28c18db287a8: he,
          __wbg_clearBufferiv_a89cfdf7da6f2819: ve,
          __wbg_compressedTexSubImage2D_b6a8807f715c2782: Ve,
          __wbg_compressedTexSubImage2D_8706ea3fb9e0180c: Ge,
          __wbg_compressedTexSubImage3D_74b7bfbc9a7fc90f: Ue,
          __wbg_compressedTexSubImage3D_e1d361485803b713: ze,
          __wbg_clearBufferuiv_e723936f302725de: Se,
          __wbg_clientWaitSync_fee803cb72073198: ke,
          __wbg_copyBufferSubData_b10635982222cbc4: Ne,
          __wbg_getIndexedParameter_5d1c39ef8e171053: ir,
          __wbg_getQueryParameter_0beb5dc153d8ca4f: Sr,
          __wbg_getSyncParameter_8b7b36e9efd95806: Br,
          __wbg_getUniformBlockIndex_0742ae35f926850a: kr,
          __wbg_copyTexSubImage3D_e35f615c7c8244ba: Je,
          __wbg_createQuery_8f0481bdf42276b8: it,
          __wbg_createSampler_5bc030b64ed02c52: lt,
          __wbg_createVertexArray_1293d2ffa8346be2: At,
          __wbg_deleteQuery_dfd665f6d8652e22: Gt,
          __wbg_deleteSampler_2b73428131e403e1: Ut,
          __wbg_deleteSync_eede535e5826f144: Kt,
          __wbg_deleteVertexArray_2589b74b67ba20c8: Xt,
          __wbg_drawArraysInstanced_762b36f2147c7a85: mn,
          __wbg_drawBuffers_e296659ce384e721: hn,
          __wbg_drawElementsInstanced_3240c0c168d6af87: Sn,
          __wbg_endQuery_f052a8f0f3589d3b: Fn,
          __wbg_fenceSync_53f6f24f4bb43d24: Cn,
          __wbg_framebufferTextureLayer_2f6e24e2dbf9b214: Yn,
          __wbg_getBufferSubData_4a9f8244f0e59e63: er,
          __wbg_invalidateFramebuffer_33206c632642a1bd: Yr,
          __wbg_readBuffer_49d4b278b9838d40: Ic,
          __wbg_readPixels_22316d250d820aff: Ac,
          __wbg_texImage3D_5b7fe3781e1db22a: ud,
          __wbg_texImage3D_abf2fdb0f8c4c1b6: dd,
          __wbg_texStorage2D_e0ebb5940fa1fc5e: sd,
          __wbg_texStorage3D_a82e5be79cb278dc: wd,
          __wbg_texSubImage2D_4343af4633b8b8f8: pd,
          __wbg_readPixels_7c7b54a733248182: Pc,
          __wbg_renderbufferStorageMultisample_d5b01825cc08514b: Bc,
          __wbg_samplerParameterf_1fb6c6796e22f10f: Kc,
          __wbg_samplerParameteri_defcb3b230e696e7: $c,
          __wbg_texImage2D_5048d2cd8540da16: fd,
          __wbg_texImage2D_84bdef619a1ea935: od,
          __wbg_texSubImage2D_4aef07460a86c81e: xd,
          __wbg_uniform1ui_79071fccd0396b88: Wd,
          __wbg_texSubImage2D_9c7e2d1250b1f95f: hd,
          __wbg_texSubImage2D_1434c994889108aa: md,
          __wbg_texSubImage2D_baff05c8a8de2e17: Id,
          __wbg_texSubImage2D_9905d49064d2610f: yd,
          __wbg_texSubImage2D_a271f112c3b60b18: Sd,
          __wbg_texSubImage2D_0fed1a7412bc7a63: ld,
          __wbg_texSubImage3D_32223c3dd7dcdd78: Pd,
          __wbg_texSubImage3D_00e908f23d33228d: Ad,
          __wbg_texSubImage3D_e8f20815b70bc7cb: Bd,
          __wbg_texSubImage3D_b1b631c3011a209e: Td,
          __wbg_texSubImage3D_d31d1af485dd1a9f: Fd,
          __wbg_texSubImage3D_ed8982daddcccd1e: kd,
          __wbg_texSubImage3D_286489de7bf7239a: Dd,
          __wbg_texSubImage3D_5e8b27dc040faf8d: Md,
          __wbg_uniform2fv_486658e6bcddfbaf: Ud,
          __wbg_uniform3iv_e9d02a45a4149457: Yd,
          __wbg_uniform3uiv_b71a1165273e4af4: Hd,
          __wbg_uniform4fv_d3afea28181f5342: e0,
          __wbg_uniform2iv_80c1acefe7258756: jd,
          __wbg_uniform2uiv_f9619772d6706c37: $d,
          __wbg_uniform3fv_58fa948c65cb5f6c: Qd,
          __wbg_uniform4iv_fa18eabf499f4df7: n0,
          __wbg_uniformMatrix2x4fv_080d208b4f9c72be: o0,
          __wbg_uniformMatrix3fv_15b2b1f5505b8506: u0,
          __wbg_uniformMatrix3x2fv_6730abc8ef13d7d3: i0,
          __wbg_uniform4uiv_7a5b848aa1084b38: r0,
          __wbg_uniformBlockBinding_61c5a97721e0f36b: b0,
          __wbg_uniformMatrix2fv_8b3774cc1f2dd2af: a0,
          __wbg_uniformMatrix2x3fv_f9e50997fac55ae7: f0,
          __wbg_uniformMatrix3x4fv_3eb72e0d85856655: g0,
          __wbg_vertexAttribDivisor_5b64fc697c0496e1: M0,
          __wbg_vertexAttribIPointer_a6240b64263fb63b: T0,
          __wbg_activeTexture_89cef8c297ad0698: y_,
          __wbg_attachShader_3ed301cc92db59f6: T_,
          __wbg_bindAttribLocation_40c41e6185822b52: L_,
          __wbg_bindBuffer_cbc9075f76fffa51: O_,
          __wbg_bindFramebuffer_79534f24b57b7b95: q_,
          __wbg_uniformMatrix4fv_edd2b51dbb1caffd: w0,
          __wbg_uniformMatrix4x2fv_b0c23910facd8e86: l0,
          __wbg_uniformMatrix4x3fv_b6f9b241f392f245: m0,
          __wbg_bindRenderbuffer_612f27d9b3b97b9f: W_,
          __wbg_bindTexture_a23350e1b573ddfd: j_,
          __wbg_blendColor_8631cab46394c93b: N_,
          __wbg_blendEquation_847eb360af3b2786: H_,
          __wbg_blendEquationSeparate_0dceb23863585a87: X_,
          __wbg_blendFunc_378a3be8ab6cb7d0: ee,
          __wbg_blendFuncSeparate_6db2212299fd7f1e: Z_,
          __wbg_clear_ccb3d618da90fea3: Be,
          __wbg_enable_e955d456ef6b93f7: Tn,
          __wbg_enableVertexAttribArray_eeecc6185af24227: Pn,
          __wbg_finish_783de9bff3b56540: Vn,
          __wbg_flush_a9981e0bd1a44897: jn,
          __wbg_framebufferRenderbuffer_ffaba93222aea77c: Nn,
          __wbg_framebufferTexture2D_b6250a0c37eb48c2: Xn,
          __wbg_frontFace_8bbd77ca3b8f90a6: Zn,
          __wbg_getExtension_30c10f49f67eb05d: dr,
          __wbg_getParameter_4c67158a3cef7a34: wr,
          __wbg_getProgramInfoLog_01799fd7b07b7f3c: pr,
          __wbg_getProgramParameter_1e7562e7d66170c3: yr,
          __wbg_getShaderInfoLog_3cfe5b3e097d0f2d: Ar,
          __wbg_getShaderParameter_fc64069fbc010d19: Mr,
          __wbg_clearDepth_3dc1f52f96f29526: Ae,
          __wbg_clearStencil_29f687031586f5e6: De,
          __wbg_colorMask_24c1b6c3ec53f8c8: Re,
          __wbg_compileShader_11eb6754e9b15970: Oe,
          __wbg_copyTexSubImage2D_0cc80bc35bca1d8e: Ye,
          __wbg_createBuffer_2c27ad5f899d418d: et,
          __wbg_createFramebuffer_cdf686778c61014d: ct,
          __wbg_createProgram_ea784724f6f0074f: dt,
          __wbg_createRenderbuffer_e45c14c918a72668: wt,
          __wbg_createShader_9754a1e4ef374e84: xt,
          __wbg_createTexture_3287f26407473071: ht,
          __wbg_cullFace_9eaca57652d7ed37: Bt,
          __wbg_deleteBuffer_673584ba5a55669d: Lt,
          __wbg_deleteFramebuffer_ffdb1bee4c92ae4c: Ct,
          __wbg_deleteProgram_c07d952a1b0c1cb6: qt,
          __wbg_deleteRenderbuffer_3a6e1676ab926e0f: Vt,
          __wbg_deleteShader_ac74568b64a1c3c7: jt,
          __wbg_deleteTexture_1653a9994a44215e: $t,
          __wbg_depthFunc_04abd9f6ff980ba9: Zt,
          __wbg_depthMask_2ba7e83178c3cec3: tn,
          __wbg_depthRange_8b4b69a7c91ff92b: nn,
          __wbg_disable_8a9e81e6d64d046b: un,
          __wbg_disableVertexAttribArray_011898581287ef1e: an,
          __wbg_drawArrays_a9c18db2e94f4a82: pn,
          __wbg_getSupportedExtensions_f48b337512e8f8ce: Tr,
          __wbg_getUniformLocation_6352e0669c8f5393: Lr,
          __wbg_uniform4f_5c31fb6dab645ad8: Zd,
          __wbg_useProgram_d9c24a7d8632c4c1: h0,
          __wbg_vertexAttribPointer_39b706eb26c50057: F0,
          __wbg_viewport_cdae9e8b2f33343d: L0,
          __wbg_linkProgram_99848b73f1ebab5f: rb,
          __wbg_pixelStorei_6dd56b4da047c480: Zb,
          __wbg_polygonOffset_acf166e60739dbfa: rc,
          __wbg_renderbufferStorage_ebe429f577dae949: Lc,
          __wbg_scissor_17956d9d23dfe025: Xc,
          __wbg_shaderSource_519d0f56b613b2f9: qu,
          __wbg_stencilFuncSeparate_c4e19ab2f6a233b9: Hu,
          __wbg_stencilMask_6d5dbf91337de94e: ed,
          __wbg_stencilMaskSeparate_b009d9ab29dc5926: Zu,
          __wbg_stencilOpSeparate_f4319497016868f8: nd,
          __wbg_texParameteri_e24e4fdc17153838: gd,
          __wbg_uniform1f_fe417acc7c7a1dc5: qd,
          __wbg_uniform1i_778a02a48ecdceed: Vd,
          __wbg_bufferSubData_8acfdcd4b9f7edeb: ie,
          __wbg_beginQuery_f800947e639433e8: B_,
          __wbg_bindBufferRange_da5accbcd5d223ad: R_,
          __wbg_bindSampler_0fb033a6ffd5d7b3: U_,
          __wbg_bindVertexArray_cc64c48bf67ab8d4: $_,
          __wbg_blitFramebuffer_d17b7bddf5e86dbc: ne,
          __wbg_bufferData_41b591a9f2d502ad: oe,
          __wbg_bufferData_9eb9c4c5053ac480: de,
          __wbg_instanceof_WebGl2RenderingContext_de6feb460369d6c6: Qr,
          __wbg_cancelIdleCallback_ed6031e1cbe9b149: pe,
          __wbg_getComputedStyle_3be93eadae0000a9: rr,
          __wbg_matchMedia_b53687d22ec43649: ub,
          __wbg_requestIdleCallback_accca4fa3cbdc651: Wc,
          __wbg_cancelAnimationFrame_c0d19c5f7cfd7aae: me,
          __wbg_requestAnimationFrame_9ba49d36a19ca83c: Cc,
          __wbg_queueMicrotask_dafde2da3ffcbaa1: hc,
          __wbg_clearTimeout_fd2c5dfcf4c67f84: Te,
          __wbg_setTimeout_01207b745d9585ca: ca,
          __wbg_setTimeout_9ef22b48643bd7de: fa,
          __wbg_navigator_c17f443a6fe5d38d: xb,
          __wbg_devicePixelRatio_90ee4024cee5d5f4: cn,
          __wbg_document_3b5c3071b43e97ee: sn,
          __wbg_location_7320782274fc691b: ab,
          __wbg_instanceof_Window_5cf453f5639aa1a2: Xr,
          __wbg_visibilityState_b1951b0d978d7cf3: E0,
          __wbg_activeElement_6c30fe7fda33ef51: p_,
          __wbg_fullscreenElement_ecd845ac09ed38dc: _r,
          __wbg_createElement_de4a31ed2fb252be: bt,
          __wbg_getElementById_7ee213db584f37b0: ur,
          __wbg_querySelector_72201b7c62dc196b: pc,
          __wbg_querySelectorAll_6c1bd81d448fb480: mc,
          __wbg_body_5f971cbc6950ca4f: be,
          __wbg_setAttribute_f75317b2b5cabfb4: Hc,
          __wbg_setPointerCapture_49f83ce093912db8: na,
          __wbg_style_f499e599ac70277f: rd,
          __wbg_focus_d5e2fdbdb56416f0: Kn,
          __wbg_fetch_41d29a2b2428e0c7: qn,
          __wbg_navigator_9641ab32fa612dd1: pb,
          __wbg_uniform2fv_71fe605c72879b61: zd,
          __wbg_bindAttribLocation_b51bf2d65ded8f70: E_,
          __wbg_bindBuffer_b3bb001fdbee089a: C_,
          __wbg_bindFramebuffer_b245cd93a150dd96: G_,
          __wbg_bindRenderbuffer_3458a69a6dc55057: V_,
          __wbg_bindTexture_6f822943b2790466: z_,
          __wbg_blendColor_957c8ddad53063a2: Q_,
          __wbg_blendEquation_cd72c0ac181cd88d: J_,
          __wbg_blendEquationSeparate_156fe040a9aebfd6: Y_,
          __wbg_blendFunc_68b4cfb9bd98a13f: te,
          __wbg_blendFuncSeparate_eb9098d760f4a25c: _e,
          __wbg_clear_3ffa1ed794f92a04: Fe,
          __wbg_clearDepth_3417be30229e823a: Ie,
          __wbg_clearStencil_59a8a925116b24ec: Pe,
          __wbg_colorMask_cfc2d619716d01ed: Ce,
          __wbg_compileShader_54c3771819e6caba: qe,
          __wbg_copyTexSubImage2D_be50078e0f0575f1: He,
          __wbg_createBuffer_ca6ca40e9fb13678: nt,
          __wbg_createFramebuffer_f52399034cb1a200: at,
          __wbg_createProgram_de0881c688a8e43b: ut,
          __wbg_createRenderbuffer_19c2eec619a37a15: st,
          __wbg_createShader_d2d90020273cef2b: yt,
          __wbg_createTexture_eec9a1994aabeca7: St,
          __wbg_cullFace_208151a46885a1fa: Ft,
          __wbg_uniform2iv_d6efe574c69f5aed: Kd,
          __wbg_uniform3fv_431207a9407b7d29: Nd,
          __wbg_uniform3iv_11889262cf74698c: Xd,
          __wbg_uniform4fv_a1415c11925ac651: _0,
          __wbg_uniform4iv_c9e8520342091b0a: t0,
          __wbg_uniformMatrix2fv_0a42d3c91d7cb169: c0,
          __wbg_uniformMatrix3fv_df1958f8b617c8d6: d0,
          __wbg_uniformMatrix4fv_cd0ba72d1d780759: s0,
          __wbg_activeTexture_45b425a49df733ce: x_,
          __wbg_attachShader_817dcec9e79fd18f: F_,
          __wbg_deleteBuffer_ffa760fd3b0b5ef1: Et,
          __wbg_deleteFramebuffer_0ec884f89db72a3e: Rt,
          __wbg_deleteProgram_8c38fff0f4a88dea: Ot,
          __wbg_deleteRenderbuffer_895ff607251243a9: Wt,
          __wbg_deleteShader_320530dd636bc187: zt,
          __wbg_deleteTexture_89bd1d49ae4fb309: Nt,
          __wbg_depthFunc_584bfa0174e7628a: _n,
          __wbg_depthMask_276856a569045897: en,
          __wbg_depthRange_942825e3232596de: rn,
          __wbg_getShaderParameter_a346f74d5ba41c4b: Pr,
          __wbg_getUniformLocation_e0d11c86376cdd26: Er,
          __wbg_linkProgram_dee7cda98bacb12f: bb,
          __wbg_pixelStorei_43dc7945a0d4d49c: Jb,
          __wbg_polygonOffset_41bc1f487e5f53fe: nc,
          __wbg_renderbufferStorage_0d080ee86520d3bd: kc,
          __wbg_scissor_bb7201f050f220ac: Yc,
          __wbg_shaderSource_c4c06a3cbc2e7bf3: Gu,
          __wbg_disable_2ead6c11cefd0322: on,
          __wbg_disableVertexAttribArray_5c66375eba552ee7: fn,
          __wbg_drawArrays_fe5a51410bfabb5b: xn,
          __wbg_enable_c3c00565c89d3175: Mn,
          __wbg_enableVertexAttribArray_d485706ade6bebf8: Dn,
          __wbg_finish_abf9726b03095270: Un,
          __wbg_flush_4911c503a18d091d: zn,
          __wbg_framebufferRenderbuffer_1c89563506a7d0ac: $n,
          __wbg_framebufferTexture2D_2c69ac0ce67faf7d: Qn,
          __wbg_frontFace_124bb11a73cc0dd1: Jn,
          __wbg_getParameter_7fbe79a0114e119f: lr,
          __wbg_getProgramInfoLog_92d61551e1ab39ea: xr,
          __wbg_getProgramParameter_3edd526f9e5f6c10: hr,
          __wbg_getShaderInfoLog_8758e8aea7960121: Dr,
          __wbg_stencilFuncSeparate_bd578fbb298ad0e6: Yu,
          __wbg_stencilMask_1fe24adb96500c11: _d,
          __wbg_stencilMaskSeparate_41c3f5591b508051: Ju,
          __wbg_stencilOpSeparate_9a2068a0767d6507: td,
          __wbg_texParameteri_0afc5d515132fed2: id,
          __wbg_uniform1f_0b36dc15cb2b4991: Od,
          __wbg_uniform1i_385ebc488d4d763f: Gd,
          __wbg_viewport_aaac6dd8cff1831a: k0,
          __wbg_uniform4f_14a3638afe93aa8f: Jd,
          __wbg_useProgram_f6341ea2eeea1e5a: v0,
          __wbg_vertexAttribPointer_9e0e4517b8d274bd: B0,
          __wbg_compressedTexSubImage2D_d66b16b23793038b: We,
          __wbg_readPixels_56a96c4d106afcbc: Dc,
          __wbg_texImage2D_20b5002326193fe6: ad,
          __wbg_texSubImage2D_a26a8700e734449a: vd,
          __wbg_bufferData_9305dba3ba9cba4e: ue,
          __wbg_bufferData_2fb8740d60478bf0: fe,
          __wbg_bufferSubData_9bec93d67e98757e: ge,
          __wbg_now_043d245551b22f9c: Gb,
          __wbg_persisted_2a67f0a292f7f102: Hb,
          __wbg_userAgent_a20b4771d027eeaa: I0,
          __wbg_new_df63236ec481fcd7: Fb,
          __wbg_postMessage_bd2251942b5b5242: fc,
          __wbg_deltaX_6ad2483f3f4c0349: Ht,
          __wbg_deltaY_37dc0a54748a91f4: Jt,
          __wbg_deltaMode_d2ba7673c0228446: Yt,
          __wbg_shiftKey_6a84be2563ae8a55: Vu,
          __wbg_altKey_f158b37d4bccf5ff: I_,
          __wbg_metaKey_34b378e7ba352fd6: sb,
          __wbg_button_653210370515dd71: se,
          __wbg_buttons_6c3569a451cd3176: we,
          __wbg_movementX_afc28e8e2f7045f9: wb,
          __wbg_movementY_1edbf6740a40c7d6: lb,
          __wbg_drawArraysInstancedANGLE_635e10224985b842: ln,
          __wbg_drawElementsInstancedANGLE_470ce8b489eeafa5: vn,
          __wbg_get_0c55869fe53c7d14: Rr,
          __wbg_vertexAttribDivisorANGLE_5bec9a774ccd1cf8: P0,
          __wbg_set_width_eb3001e1dcabb909: Lu,
          __wbg_set_height_ae24c2f7d580ae0a: Of,
          __wbg_new_2bfd0f45e60518b1: vb,
          __wbg_getContext_1938edb9a972f63d: br,
          __wbg_getContext_f2ea37484e3f8ff4: fr,
          __wbg_preventDefault_cfb06b02e7406899: dc,
          __wbg_ctrlKey_97b77227d0599549: Mt,
          __wbg_pointerType_c9fa8bdb617406a5: tc,
          __wbg_getCoalescedEvents_1a5b79e404343ee4: tr,
          __wbg_new_277c27c26f94cbc2: hb,
          __wbg_drawBuffersWEBGL_49c672d0ddcdfe71: yn,
          __wbg_contentRect_efd2ab04babd2afb: $e,
          __wbg_getSupportedProfiles_b5cc35261935c0c9: Fr,
          __wbg_append_ba9a4dc30a0323fd: P_,
          __wbg_devicePixelContentBoxSize_762c920a20c8b97f: bn,
          __wbg_entries_fb0b3ba27a6e0bf7: kn,
          __wbg_new_with_str_sequence_and_options_ea4ce88081790553: Cb,
          __wbg_pointerId_79742963a7afa662: ec,
          __wbg_pressure_7f8a77640ff8cf66: uc,
          __wbg_set_width_5f89a551b5472887: Bu,
          __wbg_appendChild_dbf7ad2f48413560: D_,
          __wbg_set_height_ae0610d318c3428c: Cf,
          __wbg_getContext_d93f904b714852ae: ar,
          __wbg_getContext_9d32151c28a36ed6: cr,
          __wbg_contains_743aa7c94499c269: Ke,
          __wbg_width_b81b030bc60498d5: q0,
          __wbg_height_4e985809fcad22ec: Ur,
          __wbg_instanceof_HtmlCanvasElement_89f280683e987b9e: $r,
          __wbg_set_type_609b0cea6429d7bb: lu,
          __wbg_bindVertexArrayOES_5161c1f5b1fea3f9: K_,
          __wbg_createVertexArrayOES_3eaf087ef22da1cb: It,
          __wbg_deleteVertexArrayOES_2214ecdf65be031d: Qt,
          __wbg_log_ff86bbb34c295e21: fb,
          __wbg_info_ef9e889444913d2f: jr,
          __wbg_warn_228ff2257384d295: R0,
          __wbg_debug_29e5044b8c3730bb: kt,
          __wbg_error_d1fc0193610e0e39: Rn,
          __wbg_error_9b95f63d905893d2: En,
          __wbg_code_f0359f3273037430: Ee,
          __wbg_createObjectURL_45693a1454d24dac: ft,
          __wbg_revokeObjectURL_52940372bc4245cf: jc,
          __wbg_new_bdf613c6b0b3d702: Mb,
          __wbg_inlineSize_0be24bd91656e021: Kr,
          __wbg_addEventListener_847fd86b8c33ec43: h_,
          __wbg_disconnect_cfb0d06aca1c1b50: gn,
          __wbg_blockSize_4a396ef99671a8a3: re,
          __wbg_observe_0bd2cd721b4e32da: Wb,
          __wbg_observe_2ffc8a70dc1147d1: zb,
          __wbg_unobserve_fff2444f7a490382: x0,
          __wbg_removeEventListener_4e20bd5fac3de092: Mc,
          __wbg_altKey_423da1d67b588078: S_,
          __wbg_ctrlKey_b7978e4cf78dc62b: Tt,
          __wbg_shiftKey_a6ce93ef743d5834: Wu,
          __wbg_metaKey_33c588e07fd74724: gb,
          __wbg_location_1c5fe5c54f34cfc2: cb,
          __wbg_repeat_f86675ce521ba584: Ec,
          __wbg_key_76125a528069feff: _b,
          __wbg_set_credentials_bb5277b4006149d4: Qa,
          __wbg_set_body_877d5251e78ca815: Ea,
          __wbg_set_mode_07e051ad8b4e2126: lo,
          __wbg_set_cache_7a23201e29cbd632: Va,
          __wbg_set_method_639e69af35614d36: fo,
          __wbg_set_signal_0b2eee78907e5ba7: Ko,
          __wbg_set_headers_6d75a7df4eb22716: Ef,
          __wbg_new_b9daede95aa58c54: Db,
          __wbg_disconnect_098ee921e4c012a2: dn,
          __wbg_observe_1c390aab39e98a11: Ub,
          __wbg_set_onmessage_5e09c5c5df17fb8b: Ao,
          __wbg_close_ba88eb9a9b3180c7: Le,
          __wbg_postMessage_56704f0f0cc1999c: ac,
          __wbg_start_519d7e0585a678a1: ju,
          __wbg_signal_fac908876f45725d: Uu,
          __wbg_new_5f28518387ad0e34: Ab,
          __wbg_origin_dafa41a3ee9236b1: Xb,
          __wbg_abort_f8d1589eb0c65ee2: m_,
          __wbg_abort_d3b62653236ec492: l_,
          __wbg_media_a175d27456ed4b5f: ib,
          __wbg_matches_a47c420646498c64: db,
          __wbg_addListener_2b9e33a7d961fe62: v_,
          __wbg_removeListener_5bad3b754268452a: Tc,
          __wbg_set_box_fc386a28d2eedbf8: Ra,
          __wbg_text_5240eb2c41de8292: Ld,
          __wbg_url_9fadea28ec624f1d: y0,
          __wbg_port1_3496d05bb44c8f4e: bc,
          __wbg_framebufferTextureMultiviewOVR_63308e847d8b8f6c: Hn,
          __wbg_port2_7bdd24b86c6fc95d: cc,
          __wbg_status_cb85b6c8d1769fa1: Xu,
          __wbg_new_4f75c2b453083268: Ib,
          __wbg_getPropertyValue_c0aae8b8341401f1: vr,
          __wbg_isIntersecting_ec9e594039aba037: Jr,
          __wbg_headers_5fc0106c076eb731: Wr,
          __wbg_removeProperty_24e2a492b137f2d7: Fc,
          __wbg_setProperty_3fe74e09d53acb0b: ra,
          __wbg_queryCounterEXT_d43bae4582de7efd: lc,
          __wbg_new_with_str_and_init_d9f6b5611184e16b: Rb,
          __wbg_arrayBuffer_2c99a9ba14ba536c: M_,
          __wbg_instanceof_Response_5b0b4f7f1daeae51: Nr,
          __wbg_then_e3f7f2d365708be8: Rd,
          __wbg_resolve_dbf78ab4942478b0: zc,
          __wbg_new_cd4348290afae586: Tb,
          __wbg_new_37eb45aaf5eeb820: Sb,
          __wbg_isArray_bcf1376d0d732d08: Hr,
          __wbg_of_027eb15371aac932: jb,
          __wbg_of_e7ea0fcd535c1444: Kb,
          __wbg_new_13de428334042d26: yb,
          __wbg_new_with_length_01b143a7e5dd5a3e: Eb,
          __wbg_new_from_slice_b8daf545a41c6aa0: Bb,
          __wbg_new_with_byte_offset_and_length_3cd32055a417f095: Lb,
          __wbg_subarray_58f388a9247ac0bb: bd,
          __wbg_length_186163212ffe79c3: tb,
          __wbg_set_118fefd528ab0a79: da,
          __wbg_is_2248ff2b575d60c7: Zr,
          __wbg_prototypesetcall_13162965d1fe7aa3: sc,
          __wbg_static_accessor_GLOBAL_THIS_003ee833af9699fc: Ku,
          __wbg_static_accessor_SELF_53bb20457401453d: Nu,
          __wbg_static_accessor_GLOBAL_e4293fb22cbe77da: $u,
          __wbg_static_accessor_WINDOW_b5e0810bfecb7feb: Qu,
          __wbg_get_2080c49015e35254: Cr,
          __wbg_has_2c4d5cf25ec8c1cf: Vr,
          __wbg_set_2793479888329cb6: ia,
          __wbg_queueMicrotask_1e8503a8a690f0a3: xc,
          __wbg_queueMicrotask_4a1a4d8dd332373b: yc,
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
          __wbindgen_init_externref_table: ui,
          __wbindgen_generic_0000000000000001: V0,
          __wbindgen_generic_0000000000000002: W0,
          __wbindgen_generic_0000000000000003: U0,
          __wbindgen_generic_0000000000000004: z0,
          __wbindgen_generic_0000000000000005: j0,
          __wbindgen_generic_0000000000000006: K0,
          __wbindgen_generic_0000000000000007: $0,
          __wbindgen_generic_0000000000000008: N0,
          __wbindgen_generic_0000000000000009: Q0,
          __wbindgen_generic_000000000000000a: X0,
          __wbindgen_generic_000000000000000b: Y0,
          __wbindgen_generic_000000000000000c: H0,
          __wbindgen_generic_000000000000000d: J0,
          __wbindgen_generic_000000000000000e: Z0,
          __wbindgen_generic_000000000000000f: _i,
          __wbindgen_generic_0000000000000010: ei,
          __wbindgen_generic_0000000000000011: ti,
          __wbindgen_generic_0000000000000012: ni,
          __wbindgen_generic_0000000000000013: ri,
          __wbindgen_generic_0000000000000014: bi,
          __wbindgen_generic_0000000000000015: ci,
          __wbindgen_generic_0000000000000016: ai,
          __wbindgen_generic_0000000000000017: fi,
          __wbindgen_generic_0000000000000018: oi
        }
      }, e_), bg = l.memory, cg = l.main, ag = l.__abort_handler, fg = l.__instance_terminated, og = l.__wasm_bindgen_func_elem_11921, ug = l.__wasm_bindgen_func_elem_3720, dg = l.__wasm_bindgen_func_elem_3975, ig = l.__wasm_bindgen_func_elem_3975_11, gg = l.__wasm_bindgen_func_elem_3975_12, sg = l.__wasm_bindgen_func_elem_3719, wg = l.__wasm_bindgen_func_elem_3719_10, lg = l.__wasm_bindgen_func_elem_3719_3, mg = l.__wasm_bindgen_func_elem_3719_4, pg = l.__wasm_bindgen_func_elem_3719_5, xg = l.__wasm_bindgen_func_elem_3719_7, yg = l.__wasm_bindgen_func_elem_3719_8, hg = l.__wasm_bindgen_func_elem_3719_9, vg = l.__wasm_bindgen_func_elem_1702, Sg = l.__wasm_bindgen_func_elem_3718, Ig = l.__wbindgen_export, Ag = l.__wbindgen_export2, Dg = l.__wbindgen_export3, Pg = l.__wbindgen_export4, Mg = l.__wbindgen_externrefs, Tg = l.__wbindgen_export5, Fg = l.__wbindgen_export6, Bg = l.__wbindgen_add_to_stack_pointer, kg = l.__wbindgen_export7, Z = l.__wbindgen_start, Lg = Object.freeze(Object.defineProperty({
        __proto__: null,
        __abort_handler: ag,
        __instance_terminated: fg,
        __wasm_bindgen_func_elem_11921: og,
        __wasm_bindgen_func_elem_1702: vg,
        __wasm_bindgen_func_elem_3718: Sg,
        __wasm_bindgen_func_elem_3719: sg,
        __wasm_bindgen_func_elem_3719_10: wg,
        __wasm_bindgen_func_elem_3719_3: lg,
        __wasm_bindgen_func_elem_3719_4: mg,
        __wasm_bindgen_func_elem_3719_5: pg,
        __wasm_bindgen_func_elem_3719_7: xg,
        __wasm_bindgen_func_elem_3719_8: yg,
        __wasm_bindgen_func_elem_3719_9: hg,
        __wasm_bindgen_func_elem_3720: ug,
        __wasm_bindgen_func_elem_3975: dg,
        __wasm_bindgen_func_elem_3975_11: ig,
        __wasm_bindgen_func_elem_3975_12: gg,
        __wbindgen_add_to_stack_pointer: Bg,
        __wbindgen_export: Ig,
        __wbindgen_export2: Ag,
        __wbindgen_export3: Dg,
        __wbindgen_export4: Pg,
        __wbindgen_export5: Tg,
        __wbindgen_export6: Fg,
        __wbindgen_export7: kg,
        __wbindgen_externrefs: Mg,
        __wbindgen_start: Z,
        main: cg,
        memory: bg
      }, Symbol.toStringTag, {
        value: "Module"
      }));
      rg(Lg);
      Z();
    })();
  }
});
export default require_stdin();
