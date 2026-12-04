/*
Strata Links 4.7.0 — prebuilt bundle (4.3.0 + graph from Strata Graph Test).
Avatars use the built-in Shape-Face-style generator (`npm run build` bundles DiceBear Shape Face — MIT code, CC0 style).
Item graph: D3 3.5.6 — Copyright (c) 2010-2015 Michael Bostock, BSD-3-Clause (see LICENSE).
*/
"use strict";
(function(){
const __defs = {}; const __cache = {};
function __req(name){ const key = name.replace(/^\.\//, "").replace(/\.js$/, ""); if (!(key in __defs)) return require(name); if (__cache[key]) return __cache[key].exports; const module = { exports: {} }; __cache[key] = module; __defs[key](module, module.exports, __req); return module.exports; }
__defs["avatar-dicebear"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
const fb = __req("./avatar-fallback");
exports.AVATAR_ENGINE_NAME = "built-in (Shape Face style)";
exports.avatarEngine = fb.fallbackAvatar;
};
__defs["avatar-fallback"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.fallbackAvatar = fallbackAvatar;
/**
 * Built-in avatar in the spirit of Shape Face: a flat rounded shape with a small face, cut off by the edge.
 * Used if DiceBear is not bundled or fails. Deterministic: same seed, same avatar.
 */
function h32(s) {
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}
function rng(seed) {
    let a = seed | 0;
    return () => {
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
const BG = ["#e8f1ff", "#fdeee6", "#eaf7ef", "#f3ecff", "#fff6dc", "#e6f6f8", "#fde9f0"];
const FG = ["#0d99ff", "#f24822", "#14ae5c", "#9747ff", "#ffa629", "#1bb5b5", "#ff5c8a", "#3d5afe"];
const SHAPES = [
    '<circle r="40"/>',
    '<rect x="-38" y="-38" width="76" height="76" rx="22"/>',
    '<path d="M0-42C24-42 42-22 40 2 38 26 20 42-2 40-26 38-42 20-40-4-38-26-22-42 0-42Z"/>',
    '<path d="M0-44C18-24 38-8 38 12 38 30 22 42 0 42-22 42-38 30-38 12-38-8-18-24 0-44Z"/>',
    '<rect x="-44" y="-30" width="88" height="60" rx="30"/>',
];
const DIR = [[0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1]];
const f1 = (n) => Math.round(n * 10) / 10;
function fallbackAvatar(seed) {
    const r = rng(h32(seed));
    const pick = (a) => a[Math.floor(r() * a.length)];
    const bg = pick(BG);
    const fg = pick(FG);
    const shape = pick(SHAPES);
    const d = pick(DIR);
    const k = 10 + r() * 8;
    const cx = 50 + d[0] * k;
    const cy = 50 + d[1] * k;
    const rot = Math.round(r() * 50 - 25);
    const sc = f1(1.25 + r() * 0.25);
    const fx = f1(cx + (50 - cx) * 0.15);
    const fy = f1(cy + (50 - cy) * 0.15);
    const ev = Math.floor(r() * 4);
    const mv = Math.floor(r() * 4);
    const ink = "#1e1e1e";
    const ex = 8;
    let eyes;
    if (ev === 0)
        eyes = `<circle cx="${fx - ex}" cy="${fy - 3}" r="3.2"/><circle cx="${fx + ex}" cy="${fy - 3}" r="3.2"/>`;
    else if (ev === 1)
        eyes = `<ellipse cx="${fx - ex}" cy="${fy - 3}" rx="2.4" ry="4"/><ellipse cx="${fx + ex}" cy="${fy - 3}" rx="2.4" ry="4"/>`;
    else if (ev === 2)
        eyes = `<path d="M${fx - ex - 3.5} ${fy - 2}q3.5-4 7 0M${fx + ex - 3.5} ${fy - 2}q3.5-4 7 0" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`;
    else
        eyes = `<circle cx="${fx - ex}" cy="${fy - 3}" r="4.2"/><circle cx="${fx + ex}" cy="${fy - 3}" r="4.2"/><circle cx="${f1(fx - ex + 1.3)}" cy="${f1(fy - 4.3)}" r="1.3" fill="#fff"/><circle cx="${f1(fx + ex + 1.3)}" cy="${f1(fy - 4.3)}" r="1.3" fill="#fff"/>`;
    let mouth;
    if (mv === 0)
        mouth = `<path d="M${fx - 5} ${fy + 6}q5 5 10 0" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`;
    else if (mv === 1)
        mouth = `<path d="M${fx - 4} ${fy + 7}h8" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`;
    else if (mv === 2)
        mouth = `<circle cx="${fx}" cy="${f1(fy + 7)}" r="2.6"/>`;
    else
        mouth = `<path d="M${fx - 6} ${f1(fy + 5)}h12q-6 8-12 0Z"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${bg}"/><g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${rot}) scale(${sc})" fill="${fg}">${shape}</g><g fill="${ink}">${eyes}${mouth}</g></svg>`;
}
};
__defs["avatar"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.avatarEngineName = void 0;
exports.setAvatarEngine = setAvatarEngine;
exports.avatarUri = avatarUri;
exports.avatarEl = avatarEl;
const avatar_fallback_1 = require("./avatar-fallback");
let engine = avatar_fallback_1.fallbackAvatar;
let engineName = "built-in";
const cache = new Map();
function setAvatarEngine(e, name) {
    engine = e;
    engineName = name;
    cache.clear();
}
const avatarEngineName = () => engineName;
exports.avatarEngineName = avatarEngineName;
/** Data URI of the avatar for `seed` (cached). Used by chips, tables and the item graph — same badge everywhere. */
function avatarUri(seed) {
    const key = seed || "?";
    let uri = cache.get(key);
    if (!uri) {
        let svg;
        try {
            svg = engine(key);
        }
        catch (e) {
            console.warn("[strata-links] avatar engine failed, using built-in", e);
            svg = (0, avatar_fallback_1.fallbackAvatar)(key);
        }
        uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
        if (cache.size > 2000)
            cache.clear();
        cache.set(key, uri);
    }
    return uri;
}
/** <img> avatar for a badge item. */
function avatarEl(host, seed, size, photo, cls = "sl-av") {
    // A span with a background image, not an <img>: themes and Obsidian's image rules can't resize it.
    const el = host.createSpan({ cls, attr: { role: "img", "aria-hidden": "true" } });
    el.style.setProperty("background-image", `url("${photo || avatarUri(seed)}")`);
    el.style.setProperty("width", `${size}px`, "important");
    el.style.setProperty("height", `${size}px`, "important");
    return el;
}
/** Small avatar for badges and chips; size comes from CSS (em-based). */
function avatarDot(host, seed, cls = "sl-av") {
    const el = host.createSpan({ cls, attr: { "aria-hidden": "true" } });
    el.style.setProperty("background-image", `url("${avatarUri(seed)}")`);
    return el;
}
exports.avatarDot = avatarDot;
};
__defs["d3v3"] = function(module, exports, require){
/* D3 3.5.6 — https://d3js.org — Copyright (c) 2010-2015, Michael Bostock. BSD-3-Clause:
 * Copyright (c) 2010-2015, Michael Bostock
 * All rights reserved.
 * 
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 * 
 * * Redistributions of source code must retain the above copyright notice, this
 *   list of conditions and the following disclaimer.
 * 
 * * Redistributions in binary form must reproduce the above copyright notice,
 *   this list of conditions and the following disclaimer in the documentation
 *   and/or other materials provided with the distribution.
 * 
 * * The name Michael Bostock may not be used to endorse or promote products
 *   derived from this software without specific prior written permission.
 * 
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
 * DISCLAIMED. IN NO EVENT SHALL MICHAEL BOSTOCK BE LIABLE FOR ANY DIRECT,
 * INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING,
 * BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
 * DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF
 * LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
 * NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE,
 * EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 *
 * Loaded in a private scope: no global d3, no AMD, no network. */
/* eslint-disable */
var define = undefined;
var __w = typeof window !== "undefined" ? window : {};
var __holder = { document: __w.document, navigator: __w.navigator, Element: __w.Element, CSSStyleDeclaration: __w.CSSStyleDeclaration, XMLHttpRequest: __w.XMLHttpRequest,
	requestAnimationFrame: typeof __w.requestAnimationFrame === "function" ? __w.requestAnimationFrame.bind(__w) : function (f) { return setTimeout(f, 17); } };
!function(){function n(n){return n&&(n.ownerDocument||n.document||n).documentElement}function t(n){return n&&(n.ownerDocument&&n.ownerDocument.defaultView||n.document&&n||n.defaultView)}function e(n,t){return t>n?-1:n>t?1:n>=t?0:0/0}function r(n){return null===n?0/0:+n}function u(n){return!isNaN(n)}function i(n){return{left:function(t,e,r,u){for(arguments.length<3&&(r=0),arguments.length<4&&(u=t.length);u>r;){var i=r+u>>>1;n(t[i],e)<0?r=i+1:u=i}return r},right:function(t,e,r,u){for(arguments.length<3&&(r=0),arguments.length<4&&(u=t.length);u>r;){var i=r+u>>>1;n(t[i],e)>0?u=i:r=i+1}return r}}}function o(n){return n.length}function a(n){for(var t=1;n*t%1;)t*=10;return t}function c(n,t){for(var e in t)Object.defineProperty(n.prototype,e,{value:t[e],enumerable:!1})}function l(){this._=Object.create(null)}function s(n){return(n+="")===pa||n[0]===va?va+n:n}function f(n){return(n+="")[0]===va?n.slice(1):n}function h(n){return s(n)in this._}function g(n){return(n=s(n))in this._&&delete this._[n]}function p(){var n=[];for(var t in this._)n.push(f(t));return n}function v(){var n=0;for(var t in this._)++n;return n}function d(){for(var n in this._)return!1;return!0}function m(){this._=Object.create(null)}function y(n){return n}function M(n,t,e){return function(){var r=e.apply(t,arguments);return r===t?n:r}}function x(n,t){if(t in n)return t;t=t.charAt(0).toUpperCase()+t.slice(1);for(var e=0,r=da.length;r>e;++e){var u=da[e]+t;if(u in n)return u}}function b(){}function _(){}function w(n){function t(){for(var t,r=e,u=-1,i=r.length;++u<i;)(t=r[u].on)&&t.apply(this,arguments);return n}var e=[],r=new l;return t.on=function(t,u){var i,o=r.get(t);return arguments.length<2?o&&o.on:(o&&(o.on=null,e=e.slice(0,i=e.indexOf(o)).concat(e.slice(i+1)),r.remove(t)),u&&e.push(r.set(t,{on:u})),n)},t}function S(){ta.event.preventDefault()}function k(){for(var n,t=ta.event;n=t.sourceEvent;)t=n;return t}function E(n){for(var t=new _,e=0,r=arguments.length;++e<r;)t[arguments[e]]=w(t);return t.of=function(e,r){return function(u){try{var i=u.sourceEvent=ta.event;u.target=n,ta.event=u,t[u.type].apply(e,r)}finally{ta.event=i}}},t}function A(n){return ya(n,_a),n}function N(n){return"function"==typeof n?n:function(){return Ma(n,this)}}function C(n){return"function"==typeof n?n:function(){return xa(n,this)}}function z(n,t){function e(){this.removeAttribute(n)}function r(){this.removeAttributeNS(n.space,n.local)}function u(){this.setAttribute(n,t)}function i(){this.setAttributeNS(n.space,n.local,t)}function o(){var e=t.apply(this,arguments);null==e?this.removeAttribute(n):this.setAttribute(n,e)}function a(){var e=t.apply(this,arguments);null==e?this.removeAttributeNS(n.space,n.local):this.setAttributeNS(n.space,n.local,e)}return n=ta.ns.qualify(n),null==t?n.local?r:e:"function"==typeof t?n.local?a:o:n.local?i:u}function q(n){return n.trim().replace(/\s+/g," ")}function L(n){return new RegExp("(?:^|\\s+)"+ta.requote(n)+"(?:\\s+|$)","g")}function T(n){return(n+"").trim().split(/^|\s+/)}function R(n,t){function e(){for(var e=-1;++e<u;)n[e](this,t)}function r(){for(var e=-1,r=t.apply(this,arguments);++e<u;)n[e](this,r)}n=T(n).map(D);var u=n.length;return"function"==typeof t?r:e}function D(n){var t=L(n);return function(e,r){if(u=e.classList)return r?u.add(n):u.remove(n);var u=e.getAttribute("class")||"";r?(t.lastIndex=0,t.test(u)||e.setAttribute("class",q(u+" "+n))):e.setAttribute("class",q(u.replace(t," ")))}}function P(n,t,e){function r(){this.style.removeProperty(n)}function u(){this.style.setProperty(n,t,e)}function i(){var r=t.apply(this,arguments);null==r?this.style.removeProperty(n):this.style.setProperty(n,r,e)}return null==t?r:"function"==typeof t?i:u}function U(n,t){function e(){delete this[n]}function r(){this[n]=t}function u(){var e=t.apply(this,arguments);null==e?delete this[n]:this[n]=e}return null==t?e:"function"==typeof t?u:r}function j(n){function t(){var t=this.ownerDocument,e=this.namespaceURI;return e?t.createElementNS(e,n):t.createElement(n)}function e(){return this.ownerDocument.createElementNS(n.space,n.local)}return"function"==typeof n?n:(n=ta.ns.qualify(n)).local?e:t}function F(){var n=this.parentNode;n&&n.removeChild(this)}function H(n){return{__data__:n}}function O(n){return function(){return ba(this,n)}}function I(n){return arguments.length||(n=e),function(t,e){return t&&e?n(t.__data__,e.__data__):!t-!e}}function Y(n,t){for(var e=0,r=n.length;r>e;e++)for(var u,i=n[e],o=0,a=i.length;a>o;o++)(u=i[o])&&t(u,o,e);return n}function Z(n){return ya(n,Sa),n}function V(n){var t,e;return function(r,u,i){var o,a=n[i].update,c=a.length;for(i!=e&&(e=i,t=0),u>=t&&(t=u+1);!(o=a[t])&&++t<c;);return o}}function X(n,t,e){function r(){var t=this[o];t&&(this.removeEventListener(n,t,t.$),delete this[o])}function u(){var u=c(t,ra(arguments));r.call(this),this.addEventListener(n,this[o]=u,u.$=e),u._=t}function i(){var t,e=new RegExp("^__on([^.]+)"+ta.requote(n)+"$");for(var r in this)if(t=r.match(e)){var u=this[r];this.removeEventListener(t[1],u,u.$),delete this[r]}}var o="__on"+n,a=n.indexOf("."),c=$;a>0&&(n=n.slice(0,a));var l=ka.get(n);return l&&(n=l,c=B),a?t?u:r:t?b:i}function $(n,t){return function(e){var r=ta.event;ta.event=e,t[0]=this.__data__;try{n.apply(this,t)}finally{ta.event=r}}}function B(n,t){var e=$(n,t);return function(n){var t=this,r=n.relatedTarget;r&&(r===t||8&r.compareDocumentPosition(t))||e.call(t,n)}}function W(e){var r=".dragsuppress-"+ ++Aa,u="click"+r,i=ta.select(t(e)).on("touchmove"+r,S).on("dragstart"+r,S).on("selectstart"+r,S);if(null==Ea&&(Ea="onselectstart"in e?!1:x(e.style,"userSelect")),Ea){var o=n(e).style,a=o[Ea];o[Ea]="none"}return function(n){if(i.on(r,null),Ea&&(o[Ea]=a),n){var t=function(){i.on(u,null)};i.on(u,function(){S(),t()},!0),setTimeout(t,0)}}}function J(n,e){e.changedTouches&&(e=e.changedTouches[0]);var r=n.ownerSVGElement||n;if(r.createSVGPoint){var u=r.createSVGPoint();if(0>Na){var i=t(n);if(i.scrollX||i.scrollY){r=ta.select("body").append("svg").style({position:"absolute",top:0,left:0,margin:0,padding:0,border:"none"},"important");var o=r[0][0].getScreenCTM();Na=!(o.f||o.e),r.remove()}}return Na?(u.x=e.pageX,u.y=e.pageY):(u.x=e.clientX,u.y=e.clientY),u=u.matrixTransform(n.getScreenCTM().inverse()),[u.x,u.y]}var a=n.getBoundingClientRect();return[e.clientX-a.left-n.clientLeft,e.clientY-a.top-n.clientTop]}function G(){return ta.event.changedTouches[0].identifier}function K(n){return n>0?1:0>n?-1:0}function Q(n,t,e){return(t[0]-n[0])*(e[1]-n[1])-(t[1]-n[1])*(e[0]-n[0])}function nt(n){return n>1?0:-1>n?qa:Math.acos(n)}function tt(n){return n>1?Ra:-1>n?-Ra:Math.asin(n)}function et(n){return((n=Math.exp(n))-1/n)/2}function rt(n){return((n=Math.exp(n))+1/n)/2}function ut(n){return((n=Math.exp(2*n))-1)/(n+1)}function it(n){return(n=Math.sin(n/2))*n}function ot(){}function at(n,t,e){return this instanceof at?(this.h=+n,this.s=+t,void(this.l=+e)):arguments.length<2?n instanceof at?new at(n.h,n.s,n.l):bt(""+n,_t,at):new at(n,t,e)}function ct(n,t,e){function r(n){return n>360?n-=360:0>n&&(n+=360),60>n?i+(o-i)*n/60:180>n?o:240>n?i+(o-i)*(240-n)/60:i}function u(n){return Math.round(255*r(n))}var i,o;return n=isNaN(n)?0:(n%=360)<0?n+360:n,t=isNaN(t)?0:0>t?0:t>1?1:t,e=0>e?0:e>1?1:e,o=.5>=e?e*(1+t):e+t-e*t,i=2*e-o,new mt(u(n+120),u(n),u(n-120))}function lt(n,t,e){return this instanceof lt?(this.h=+n,this.c=+t,void(this.l=+e)):arguments.length<2?n instanceof lt?new lt(n.h,n.c,n.l):n instanceof ft?gt(n.l,n.a,n.b):gt((n=wt((n=ta.rgb(n)).r,n.g,n.b)).l,n.a,n.b):new lt(n,t,e)}function st(n,t,e){return isNaN(n)&&(n=0),isNaN(t)&&(t=0),new ft(e,Math.cos(n*=Da)*t,Math.sin(n)*t)}function ft(n,t,e){return this instanceof ft?(this.l=+n,this.a=+t,void(this.b=+e)):arguments.length<2?n instanceof ft?new ft(n.l,n.a,n.b):n instanceof lt?st(n.h,n.c,n.l):wt((n=mt(n)).r,n.g,n.b):new ft(n,t,e)}function ht(n,t,e){var r=(n+16)/116,u=r+t/500,i=r-e/200;return u=pt(u)*Xa,r=pt(r)*$a,i=pt(i)*Ba,new mt(dt(3.2404542*u-1.5371385*r-.4985314*i),dt(-.969266*u+1.8760108*r+.041556*i),dt(.0556434*u-.2040259*r+1.0572252*i))}function gt(n,t,e){return n>0?new lt(Math.atan2(e,t)*Pa,Math.sqrt(t*t+e*e),n):new lt(0/0,0/0,n)}function pt(n){return n>.206893034?n*n*n:(n-4/29)/7.787037}function vt(n){return n>.008856?Math.pow(n,1/3):7.787037*n+4/29}function dt(n){return Math.round(255*(.00304>=n?12.92*n:1.055*Math.pow(n,1/2.4)-.055))}function mt(n,t,e){return this instanceof mt?(this.r=~~n,this.g=~~t,void(this.b=~~e)):arguments.length<2?n instanceof mt?new mt(n.r,n.g,n.b):bt(""+n,mt,ct):new mt(n,t,e)}function yt(n){return new mt(n>>16,n>>8&255,255&n)}function Mt(n){return yt(n)+""}function xt(n){return 16>n?"0"+Math.max(0,n).toString(16):Math.min(255,n).toString(16)}function bt(n,t,e){var r,u,i,o=0,a=0,c=0;if(r=/([a-z]+)\((.*)\)/.exec(n=n.toLowerCase()))switch(u=r[2].split(","),r[1]){case"hsl":return e(parseFloat(u[0]),parseFloat(u[1])/100,parseFloat(u[2])/100);case"rgb":return t(kt(u[0]),kt(u[1]),kt(u[2]))}return(i=Ga.get(n))?t(i.r,i.g,i.b):(null==n||"#"!==n.charAt(0)||isNaN(i=parseInt(n.slice(1),16))||(4===n.length?(o=(3840&i)>>4,o=o>>4|o,a=240&i,a=a>>4|a,c=15&i,c=c<<4|c):7===n.length&&(o=(16711680&i)>>16,a=(65280&i)>>8,c=255&i)),t(o,a,c))}function _t(n,t,e){var r,u,i=Math.min(n/=255,t/=255,e/=255),o=Math.max(n,t,e),a=o-i,c=(o+i)/2;return a?(u=.5>c?a/(o+i):a/(2-o-i),r=n==o?(t-e)/a+(e>t?6:0):t==o?(e-n)/a+2:(n-t)/a+4,r*=60):(r=0/0,u=c>0&&1>c?0:r),new at(r,u,c)}function wt(n,t,e){n=St(n),t=St(t),e=St(e);var r=vt((.4124564*n+.3575761*t+.1804375*e)/Xa),u=vt((.2126729*n+.7151522*t+.072175*e)/$a),i=vt((.0193339*n+.119192*t+.9503041*e)/Ba);return ft(116*u-16,500*(r-u),200*(u-i))}function St(n){return(n/=255)<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4)}function kt(n){var t=parseFloat(n);return"%"===n.charAt(n.length-1)?Math.round(2.55*t):t}function Et(n){return"function"==typeof n?n:function(){return n}}function At(n){return function(t,e,r){return 2===arguments.length&&"function"==typeof e&&(r=e,e=null),Nt(t,e,n,r)}}function Nt(n,t,e,r){function u(){var n,t=c.status;if(!t&&zt(c)||t>=200&&300>t||304===t){try{n=e.call(i,c)}catch(r){return void o.error.call(i,r)}o.load.call(i,n)}else o.error.call(i,c)}var i={},o=ta.dispatch("beforesend","progress","load","error"),a={},c=new XMLHttpRequest,l=null;return!this.XDomainRequest||"withCredentials"in c||!/^(http(s)?:)?\/\//.test(n)||(c=new XDomainRequest),"onload"in c?c.onload=c.onerror=u:c.onreadystatechange=function(){c.readyState>3&&u()},c.onprogress=function(n){var t=ta.event;ta.event=n;try{o.progress.call(i,c)}finally{ta.event=t}},i.header=function(n,t){return n=(n+"").toLowerCase(),arguments.length<2?a[n]:(null==t?delete a[n]:a[n]=t+"",i)},i.mimeType=function(n){return arguments.length?(t=null==n?null:n+"",i):t},i.responseType=function(n){return arguments.length?(l=n,i):l},i.response=function(n){return e=n,i},["get","post"].forEach(function(n){i[n]=function(){return i.send.apply(i,[n].concat(ra(arguments)))}}),i.send=function(e,r,u){if(2===arguments.length&&"function"==typeof r&&(u=r,r=null),c.open(e,n,!0),null==t||"accept"in a||(a.accept=t+",*/*"),c.setRequestHeader)for(var s in a)c.setRequestHeader(s,a[s]);return null!=t&&c.overrideMimeType&&c.overrideMimeType(t),null!=l&&(c.responseType=l),null!=u&&i.on("error",u).on("load",function(n){u(null,n)}),o.beforesend.call(i,c),c.send(null==r?null:r),i},i.abort=function(){return c.abort(),i},ta.rebind(i,o,"on"),null==r?i:i.get(Ct(r))}function Ct(n){return 1===n.length?function(t,e){n(null==t?e:null)}:n}function zt(n){var t=n.responseType;return t&&"text"!==t?n.response:n.responseText}function qt(){var n=Lt(),t=Tt()-n;t>24?(isFinite(t)&&(clearTimeout(tc),tc=setTimeout(qt,t)),nc=0):(nc=1,rc(qt))}function Lt(){var n=Date.now();for(ec=Ka;ec;)n>=ec.t&&(ec.f=ec.c(n-ec.t)),ec=ec.n;return n}function Tt(){for(var n,t=Ka,e=1/0;t;)t.f?t=n?n.n=t.n:Ka=t.n:(t.t<e&&(e=t.t),t=(n=t).n);return Qa=n,e}function Rt(n,t){return t-(n?Math.ceil(Math.log(n)/Math.LN10):1)}function Dt(n,t){var e=Math.pow(10,3*ga(8-t));return{scale:t>8?function(n){return n/e}:function(n){return n*e},symbol:n}}function Pt(n){var t=n.decimal,e=n.thousands,r=n.grouping,u=n.currency,i=r&&e?function(n,t){for(var u=n.length,i=[],o=0,a=r[0],c=0;u>0&&a>0&&(c+a+1>t&&(a=Math.max(1,t-c)),i.push(n.substring(u-=a,u+a)),!((c+=a+1)>t));)a=r[o=(o+1)%r.length];return i.reverse().join(e)}:y;return function(n){var e=ic.exec(n),r=e[1]||" ",o=e[2]||">",a=e[3]||"-",c=e[4]||"",l=e[5],s=+e[6],f=e[7],h=e[8],g=e[9],p=1,v="",d="",m=!1,y=!0;switch(h&&(h=+h.substring(1)),(l||"0"===r&&"="===o)&&(l=r="0",o="="),g){case"n":f=!0,g="g";break;case"%":p=100,d="%",g="f";break;case"p":p=100,d="%",g="r";break;case"b":case"o":case"x":case"X":"#"===c&&(v="0"+g.toLowerCase());case"c":y=!1;case"d":m=!0,h=0;break;case"s":p=-1,g="r"}"$"===c&&(v=u[0],d=u[1]),"r"!=g||h||(g="g"),null!=h&&("g"==g?h=Math.max(1,Math.min(21,h)):("e"==g||"f"==g)&&(h=Math.max(0,Math.min(20,h)))),g=oc.get(g)||Ut;var M=l&&f;return function(n){var e=d;if(m&&n%1)return"";var u=0>n||0===n&&0>1/n?(n=-n,"-"):"-"===a?"":a;if(0>p){var c=ta.formatPrefix(n,h);n=c.scale(n),e=c.symbol+d}else n*=p;n=g(n,h);var x,b,_=n.lastIndexOf(".");if(0>_){var w=y?n.lastIndexOf("e"):-1;0>w?(x=n,b=""):(x=n.substring(0,w),b=n.substring(w))}else x=n.substring(0,_),b=t+n.substring(_+1);!l&&f&&(x=i(x,1/0));var S=v.length+x.length+b.length+(M?0:u.length),k=s>S?new Array(S=s-S+1).join(r):"";return M&&(x=i(k+x,k.length?s-b.length:1/0)),u+=v,n=x+b,("<"===o?u+n+k:">"===o?k+u+n:"^"===o?k.substring(0,S>>=1)+u+n+k.substring(S):u+(M?n:k+n))+e}}}function Ut(n){return n+""}function jt(){this._=new Date(arguments.length>1?Date.UTC.apply(this,arguments):arguments[0])}function Ft(n,t,e){function r(t){var e=n(t),r=i(e,1);return r-t>t-e?e:r}function u(e){return t(e=n(new cc(e-1)),1),e}function i(n,e){return t(n=new cc(+n),e),n}function o(n,r,i){var o=u(n),a=[];if(i>1)for(;r>o;)e(o)%i||a.push(new Date(+o)),t(o,1);else for(;r>o;)a.push(new Date(+o)),t(o,1);return a}function a(n,t,e){try{cc=jt;var r=new jt;return r._=n,o(r,t,e)}finally{cc=Date}}n.floor=n,n.round=r,n.ceil=u,n.offset=i,n.range=o;var c=n.utc=Ht(n);return c.floor=c,c.round=Ht(r),c.ceil=Ht(u),c.offset=Ht(i),c.range=a,n}function Ht(n){return function(t,e){try{cc=jt;var r=new jt;return r._=t,n(r,e)._}finally{cc=Date}}}function Ot(n){function t(n){function t(t){for(var e,u,i,o=[],a=-1,c=0;++a<r;)37===n.charCodeAt(a)&&(o.push(n.slice(c,a)),null!=(u=sc[e=n.charAt(++a)])&&(e=n.charAt(++a)),(i=N[e])&&(e=i(t,null==u?"e"===e?" ":"0":u)),o.push(e),c=a+1);return o.push(n.slice(c,a)),o.join("")}var r=n.length;return t.parse=function(t){var r={y:1900,m:0,d:1,H:0,M:0,S:0,L:0,Z:null},u=e(r,n,t,0);if(u!=t.length)return null;"p"in r&&(r.H=r.H%12+12*r.p);var i=null!=r.Z&&cc!==jt,o=new(i?jt:cc);return"j"in r?o.setFullYear(r.y,0,r.j):"w"in r&&("W"in r||"U"in r)?(o.setFullYear(r.y,0,1),o.setFullYear(r.y,0,"W"in r?(r.w+6)%7+7*r.W-(o.getDay()+5)%7:r.w+7*r.U-(o.getDay()+6)%7)):o.setFullYear(r.y,r.m,r.d),o.setHours(r.H+(r.Z/100|0),r.M+r.Z%100,r.S,r.L),i?o._:o},t.toString=function(){return n},t}function e(n,t,e,r){for(var u,i,o,a=0,c=t.length,l=e.length;c>a;){if(r>=l)return-1;if(u=t.charCodeAt(a++),37===u){if(o=t.charAt(a++),i=C[o in sc?t.charAt(a++):o],!i||(r=i(n,e,r))<0)return-1}else if(u!=e.charCodeAt(r++))return-1}return r}function r(n,t,e){_.lastIndex=0;var r=_.exec(t.slice(e));return r?(n.w=w.get(r[0].toLowerCase()),e+r[0].length):-1}function u(n,t,e){x.lastIndex=0;var r=x.exec(t.slice(e));return r?(n.w=b.get(r[0].toLowerCase()),e+r[0].length):-1}function i(n,t,e){E.lastIndex=0;var r=E.exec(t.slice(e));return r?(n.m=A.get(r[0].toLowerCase()),e+r[0].length):-1}function o(n,t,e){S.lastIndex=0;var r=S.exec(t.slice(e));return r?(n.m=k.get(r[0].toLowerCase()),e+r[0].length):-1}function a(n,t,r){return e(n,N.c.toString(),t,r)}function c(n,t,r){return e(n,N.x.toString(),t,r)}function l(n,t,r){return e(n,N.X.toString(),t,r)}function s(n,t,e){var r=M.get(t.slice(e,e+=2).toLowerCase());return null==r?-1:(n.p=r,e)}var f=n.dateTime,h=n.date,g=n.time,p=n.periods,v=n.days,d=n.shortDays,m=n.months,y=n.shortMonths;t.utc=function(n){function e(n){try{cc=jt;var t=new cc;return t._=n,r(t)}finally{cc=Date}}var r=t(n);return e.parse=function(n){try{cc=jt;var t=r.parse(n);return t&&t._}finally{cc=Date}},e.toString=r.toString,e},t.multi=t.utc.multi=ae;var M=ta.map(),x=Yt(v),b=Zt(v),_=Yt(d),w=Zt(d),S=Yt(m),k=Zt(m),E=Yt(y),A=Zt(y);p.forEach(function(n,t){M.set(n.toLowerCase(),t)});var N={a:function(n){return d[n.getDay()]},A:function(n){return v[n.getDay()]},b:function(n){return y[n.getMonth()]},B:function(n){return m[n.getMonth()]},c:t(f),d:function(n,t){return It(n.getDate(),t,2)},e:function(n,t){return It(n.getDate(),t,2)},H:function(n,t){return It(n.getHours(),t,2)},I:function(n,t){return It(n.getHours()%12||12,t,2)},j:function(n,t){return It(1+ac.dayOfYear(n),t,3)},L:function(n,t){return It(n.getMilliseconds(),t,3)},m:function(n,t){return It(n.getMonth()+1,t,2)},M:function(n,t){return It(n.getMinutes(),t,2)},p:function(n){return p[+(n.getHours()>=12)]},S:function(n,t){return It(n.getSeconds(),t,2)},U:function(n,t){return It(ac.sundayOfYear(n),t,2)},w:function(n){return n.getDay()},W:function(n,t){return It(ac.mondayOfYear(n),t,2)},x:t(h),X:t(g),y:function(n,t){return It(n.getFullYear()%100,t,2)},Y:function(n,t){return It(n.getFullYear()%1e4,t,4)},Z:ie,"%":function(){return"%"}},C={a:r,A:u,b:i,B:o,c:a,d:Qt,e:Qt,H:te,I:te,j:ne,L:ue,m:Kt,M:ee,p:s,S:re,U:Xt,w:Vt,W:$t,x:c,X:l,y:Wt,Y:Bt,Z:Jt,"%":oe};return t}function It(n,t,e){var r=0>n?"-":"",u=(r?-n:n)+"",i=u.length;return r+(e>i?new Array(e-i+1).join(t)+u:u)}function Yt(n){return new RegExp("^(?:"+n.map(ta.requote).join("|")+")","i")}function Zt(n){for(var t=new l,e=-1,r=n.length;++e<r;)t.set(n[e].toLowerCase(),e);return t}function Vt(n,t,e){fc.lastIndex=0;var r=fc.exec(t.slice(e,e+1));return r?(n.w=+r[0],e+r[0].length):-1}function Xt(n,t,e){fc.lastIndex=0;var r=fc.exec(t.slice(e));return r?(n.U=+r[0],e+r[0].length):-1}function $t(n,t,e){fc.lastIndex=0;var r=fc.exec(t.slice(e));return r?(n.W=+r[0],e+r[0].length):-1}function Bt(n,t,e){fc.lastIndex=0;var r=fc.exec(t.slice(e,e+4));return r?(n.y=+r[0],e+r[0].length):-1}function Wt(n,t,e){fc.lastIndex=0;var r=fc.exec(t.slice(e,e+2));return r?(n.y=Gt(+r[0]),e+r[0].length):-1}function Jt(n,t,e){return/^[+-]\d{4}$/.test(t=t.slice(e,e+5))?(n.Z=-t,e+5):-1}function Gt(n){return n+(n>68?1900:2e3)}function Kt(n,t,e){fc.lastIndex=0;var r=fc.exec(t.slice(e,e+2));return r?(n.m=r[0]-1,e+r[0].length):-1}function Qt(n,t,e){fc.lastIndex=0;var r=fc.exec(t.slice(e,e+2));return r?(n.d=+r[0],e+r[0].length):-1}function ne(n,t,e){fc.lastIndex=0;var r=fc.exec(t.slice(e,e+3));return r?(n.j=+r[0],e+r[0].length):-1}function te(n,t,e){fc.lastIndex=0;var r=fc.exec(t.slice(e,e+2));return r?(n.H=+r[0],e+r[0].length):-1}function ee(n,t,e){fc.lastIndex=0;var r=fc.exec(t.slice(e,e+2));return r?(n.M=+r[0],e+r[0].length):-1}function re(n,t,e){fc.lastIndex=0;var r=fc.exec(t.slice(e,e+2));return r?(n.S=+r[0],e+r[0].length):-1}function ue(n,t,e){fc.lastIndex=0;var r=fc.exec(t.slice(e,e+3));return r?(n.L=+r[0],e+r[0].length):-1}function ie(n){var t=n.getTimezoneOffset(),e=t>0?"-":"+",r=ga(t)/60|0,u=ga(t)%60;return e+It(r,"0",2)+It(u,"0",2)}function oe(n,t,e){hc.lastIndex=0;var r=hc.exec(t.slice(e,e+1));return r?e+r[0].length:-1}function ae(n){for(var t=n.length,e=-1;++e<t;)n[e][0]=this(n[e][0]);return function(t){for(var e=0,r=n[e];!r[1](t);)r=n[++e];return r[0](t)}}function ce(){}function le(n,t,e){var r=e.s=n+t,u=r-n,i=r-u;e.t=n-i+(t-u)}function se(n,t){n&&dc.hasOwnProperty(n.type)&&dc[n.type](n,t)}function fe(n,t,e){var r,u=-1,i=n.length-e;for(t.lineStart();++u<i;)r=n[u],t.point(r[0],r[1],r[2]);t.lineEnd()}function he(n,t){var e=-1,r=n.length;for(t.polygonStart();++e<r;)fe(n[e],t,1);t.polygonEnd()}function ge(){function n(n,t){n*=Da,t=t*Da/2+qa/4;var e=n-r,o=e>=0?1:-1,a=o*e,c=Math.cos(t),l=Math.sin(t),s=i*l,f=u*c+s*Math.cos(a),h=s*o*Math.sin(a);yc.add(Math.atan2(h,f)),r=n,u=c,i=l}var t,e,r,u,i;Mc.point=function(o,a){Mc.point=n,r=(t=o)*Da,u=Math.cos(a=(e=a)*Da/2+qa/4),i=Math.sin(a)},Mc.lineEnd=function(){n(t,e)}}function pe(n){var t=n[0],e=n[1],r=Math.cos(e);return[r*Math.cos(t),r*Math.sin(t),Math.sin(e)]}function ve(n,t){return n[0]*t[0]+n[1]*t[1]+n[2]*t[2]}function de(n,t){return[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]]}function me(n,t){n[0]+=t[0],n[1]+=t[1],n[2]+=t[2]}function ye(n,t){return[n[0]*t,n[1]*t,n[2]*t]}function Me(n){var t=Math.sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);n[0]/=t,n[1]/=t,n[2]/=t}function xe(n){return[Math.atan2(n[1],n[0]),tt(n[2])]}function be(n,t){return ga(n[0]-t[0])<Ca&&ga(n[1]-t[1])<Ca}function _e(n,t){n*=Da;var e=Math.cos(t*=Da);we(e*Math.cos(n),e*Math.sin(n),Math.sin(t))}function we(n,t,e){++xc,_c+=(n-_c)/xc,wc+=(t-wc)/xc,Sc+=(e-Sc)/xc}function Se(){function n(n,u){n*=Da;var i=Math.cos(u*=Da),o=i*Math.cos(n),a=i*Math.sin(n),c=Math.sin(u),l=Math.atan2(Math.sqrt((l=e*c-r*a)*l+(l=r*o-t*c)*l+(l=t*a-e*o)*l),t*o+e*a+r*c);bc+=l,kc+=l*(t+(t=o)),Ec+=l*(e+(e=a)),Ac+=l*(r+(r=c)),we(t,e,r)}var t,e,r;qc.point=function(u,i){u*=Da;var o=Math.cos(i*=Da);t=o*Math.cos(u),e=o*Math.sin(u),r=Math.sin(i),qc.point=n,we(t,e,r)}}function ke(){qc.point=_e}function Ee(){function n(n,t){n*=Da;var e=Math.cos(t*=Da),o=e*Math.cos(n),a=e*Math.sin(n),c=Math.sin(t),l=u*c-i*a,s=i*o-r*c,f=r*a-u*o,h=Math.sqrt(l*l+s*s+f*f),g=r*o+u*a+i*c,p=h&&-nt(g)/h,v=Math.atan2(h,g);Nc+=p*l,Cc+=p*s,zc+=p*f,bc+=v,kc+=v*(r+(r=o)),Ec+=v*(u+(u=a)),Ac+=v*(i+(i=c)),we(r,u,i)}var t,e,r,u,i;qc.point=function(o,a){t=o,e=a,qc.point=n,o*=Da;var c=Math.cos(a*=Da);r=c*Math.cos(o),u=c*Math.sin(o),i=Math.sin(a),we(r,u,i)},qc.lineEnd=function(){n(t,e),qc.lineEnd=ke,qc.point=_e}}function Ae(n,t){function e(e,r){return e=n(e,r),t(e[0],e[1])}return n.invert&&t.invert&&(e.invert=function(e,r){return e=t.invert(e,r),e&&n.invert(e[0],e[1])}),e}function Ne(){return!0}function Ce(n,t,e,r,u){var i=[],o=[];if(n.forEach(function(n){if(!((t=n.length-1)<=0)){var t,e=n[0],r=n[t];if(be(e,r)){u.lineStart();for(var a=0;t>a;++a)u.point((e=n[a])[0],e[1]);return void u.lineEnd()}var c=new qe(e,n,null,!0),l=new qe(e,null,c,!1);c.o=l,i.push(c),o.push(l),c=new qe(r,n,null,!1),l=new qe(r,null,c,!0),c.o=l,i.push(c),o.push(l)}}),o.sort(t),ze(i),ze(o),i.length){for(var a=0,c=e,l=o.length;l>a;++a)o[a].e=c=!c;for(var s,f,h=i[0];;){for(var g=h,p=!0;g.v;)if((g=g.n)===h)return;s=g.z,u.lineStart();do{if(g.v=g.o.v=!0,g.e){if(p)for(var a=0,l=s.length;l>a;++a)u.point((f=s[a])[0],f[1]);else r(g.x,g.n.x,1,u);g=g.n}else{if(p){s=g.p.z;for(var a=s.length-1;a>=0;--a)u.point((f=s[a])[0],f[1])}else r(g.x,g.p.x,-1,u);g=g.p}g=g.o,s=g.z,p=!p}while(!g.v);u.lineEnd()}}}function ze(n){if(t=n.length){for(var t,e,r=0,u=n[0];++r<t;)u.n=e=n[r],e.p=u,u=e;u.n=e=n[0],e.p=u}}function qe(n,t,e,r){this.x=n,this.z=t,this.o=e,this.e=r,this.v=!1,this.n=this.p=null}function Le(n,t,e,r){return function(u,i){function o(t,e){var r=u(t,e);n(t=r[0],e=r[1])&&i.point(t,e)}function a(n,t){var e=u(n,t);d.point(e[0],e[1])}function c(){y.point=a,d.lineStart()}function l(){y.point=o,d.lineEnd()}function s(n,t){v.push([n,t]);var e=u(n,t);x.point(e[0],e[1])}function f(){x.lineStart(),v=[]}function h(){s(v[0][0],v[0][1]),x.lineEnd();var n,t=x.clean(),e=M.buffer(),r=e.length;if(v.pop(),p.push(v),v=null,r)if(1&t){n=e[0];var u,r=n.length-1,o=-1;if(r>0){for(b||(i.polygonStart(),b=!0),i.lineStart();++o<r;)i.point((u=n[o])[0],u[1]);i.lineEnd()}}else r>1&&2&t&&e.push(e.pop().concat(e.shift())),g.push(e.filter(Te))}var g,p,v,d=t(i),m=u.invert(r[0],r[1]),y={point:o,lineStart:c,lineEnd:l,polygonStart:function(){y.point=s,y.lineStart=f,y.lineEnd=h,g=[],p=[]},polygonEnd:function(){y.point=o,y.lineStart=c,y.lineEnd=l,g=ta.merge(g);var n=Fe(m,p);g.length?(b||(i.polygonStart(),b=!0),Ce(g,De,n,e,i)):n&&(b||(i.polygonStart(),b=!0),i.lineStart(),e(null,null,1,i),i.lineEnd()),b&&(i.polygonEnd(),b=!1),g=p=null},sphere:function(){i.polygonStart(),i.lineStart(),e(null,null,1,i),i.lineEnd(),i.polygonEnd()}},M=Re(),x=t(M),b=!1;return y}}function Te(n){return n.length>1}function Re(){var n,t=[];return{lineStart:function(){t.push(n=[])},point:function(t,e){n.push([t,e])},lineEnd:b,buffer:function(){var e=t;return t=[],n=null,e},rejoin:function(){t.length>1&&t.push(t.pop().concat(t.shift()))}}}function De(n,t){return((n=n.x)[0]<0?n[1]-Ra-Ca:Ra-n[1])-((t=t.x)[0]<0?t[1]-Ra-Ca:Ra-t[1])}function Pe(n){var t,e=0/0,r=0/0,u=0/0;return{lineStart:function(){n.lineStart(),t=1},point:function(i,o){var a=i>0?qa:-qa,c=ga(i-e);ga(c-qa)<Ca?(n.point(e,r=(r+o)/2>0?Ra:-Ra),n.point(u,r),n.lineEnd(),n.lineStart(),n.point(a,r),n.point(i,r),t=0):u!==a&&c>=qa&&(ga(e-u)<Ca&&(e-=u*Ca),ga(i-a)<Ca&&(i-=a*Ca),r=Ue(e,r,i,o),n.point(u,r),n.lineEnd(),n.lineStart(),n.point(a,r),t=0),n.point(e=i,r=o),u=a},lineEnd:function(){n.lineEnd(),e=r=0/0},clean:function(){return 2-t}}}function Ue(n,t,e,r){var u,i,o=Math.sin(n-e);return ga(o)>Ca?Math.atan((Math.sin(t)*(i=Math.cos(r))*Math.sin(e)-Math.sin(r)*(u=Math.cos(t))*Math.sin(n))/(u*i*o)):(t+r)/2}function je(n,t,e,r){var u;if(null==n)u=e*Ra,r.point(-qa,u),r.point(0,u),r.point(qa,u),r.point(qa,0),r.point(qa,-u),r.point(0,-u),r.point(-qa,-u),r.point(-qa,0),r.point(-qa,u);else if(ga(n[0]-t[0])>Ca){var i=n[0]<t[0]?qa:-qa;u=e*i/2,r.point(-i,u),r.point(0,u),r.point(i,u)}else r.point(t[0],t[1])}function Fe(n,t){var e=n[0],r=n[1],u=[Math.sin(e),-Math.cos(e),0],i=0,o=0;yc.reset();for(var a=0,c=t.length;c>a;++a){var l=t[a],s=l.length;if(s)for(var f=l[0],h=f[0],g=f[1]/2+qa/4,p=Math.sin(g),v=Math.cos(g),d=1;;){d===s&&(d=0),n=l[d];var m=n[0],y=n[1]/2+qa/4,M=Math.sin(y),x=Math.cos(y),b=m-h,_=b>=0?1:-1,w=_*b,S=w>qa,k=p*M;if(yc.add(Math.atan2(k*_*Math.sin(w),v*x+k*Math.cos(w))),i+=S?b+_*La:b,S^h>=e^m>=e){var E=de(pe(f),pe(n));Me(E);var A=de(u,E);Me(A);var N=(S^b>=0?-1:1)*tt(A[2]);(r>N||r===N&&(E[0]||E[1]))&&(o+=S^b>=0?1:-1)}if(!d++)break;h=m,p=M,v=x,f=n}}return(-Ca>i||Ca>i&&0>yc)^1&o}function He(n){function t(n,t){return Math.cos(n)*Math.cos(t)>i}function e(n){var e,i,c,l,s;return{lineStart:function(){l=c=!1,s=1},point:function(f,h){var g,p=[f,h],v=t(f,h),d=o?v?0:u(f,h):v?u(f+(0>f?qa:-qa),h):0;if(!e&&(l=c=v)&&n.lineStart(),v!==c&&(g=r(e,p),(be(e,g)||be(p,g))&&(p[0]+=Ca,p[1]+=Ca,v=t(p[0],p[1]))),v!==c)s=0,v?(n.lineStart(),g=r(p,e),n.point(g[0],g[1])):(g=r(e,p),n.point(g[0],g[1]),n.lineEnd()),e=g;else if(a&&e&&o^v){var m;d&i||!(m=r(p,e,!0))||(s=0,o?(n.lineStart(),n.point(m[0][0],m[0][1]),n.point(m[1][0],m[1][1]),n.lineEnd()):(n.point(m[1][0],m[1][1]),n.lineEnd(),n.lineStart(),n.point(m[0][0],m[0][1])))}!v||e&&be(e,p)||n.point(p[0],p[1]),e=p,c=v,i=d},lineEnd:function(){c&&n.lineEnd(),e=null},clean:function(){return s|(l&&c)<<1}}}function r(n,t,e){var r=pe(n),u=pe(t),o=[1,0,0],a=de(r,u),c=ve(a,a),l=a[0],s=c-l*l;if(!s)return!e&&n;var f=i*c/s,h=-i*l/s,g=de(o,a),p=ye(o,f),v=ye(a,h);me(p,v);var d=g,m=ve(p,d),y=ve(d,d),M=m*m-y*(ve(p,p)-1);if(!(0>M)){var x=Math.sqrt(M),b=ye(d,(-m-x)/y);if(me(b,p),b=xe(b),!e)return b;var _,w=n[0],S=t[0],k=n[1],E=t[1];w>S&&(_=w,w=S,S=_);var A=S-w,N=ga(A-qa)<Ca,C=N||Ca>A;if(!N&&k>E&&(_=k,k=E,E=_),C?N?k+E>0^b[1]<(ga(b[0]-w)<Ca?k:E):k<=b[1]&&b[1]<=E:A>qa^(w<=b[0]&&b[0]<=S)){var z=ye(d,(-m+x)/y);return me(z,p),[b,xe(z)]}}}function u(t,e){var r=o?n:qa-n,u=0;return-r>t?u|=1:t>r&&(u|=2),-r>e?u|=4:e>r&&(u|=8),u}var i=Math.cos(n),o=i>0,a=ga(i)>Ca,c=gr(n,6*Da);return Le(t,e,c,o?[0,-n]:[-qa,n-qa])}function Oe(n,t,e,r){return function(u){var i,o=u.a,a=u.b,c=o.x,l=o.y,s=a.x,f=a.y,h=0,g=1,p=s-c,v=f-l;if(i=n-c,p||!(i>0)){if(i/=p,0>p){if(h>i)return;g>i&&(g=i)}else if(p>0){if(i>g)return;i>h&&(h=i)}if(i=e-c,p||!(0>i)){if(i/=p,0>p){if(i>g)return;i>h&&(h=i)}else if(p>0){if(h>i)return;g>i&&(g=i)}if(i=t-l,v||!(i>0)){if(i/=v,0>v){if(h>i)return;g>i&&(g=i)}else if(v>0){if(i>g)return;i>h&&(h=i)}if(i=r-l,v||!(0>i)){if(i/=v,0>v){if(i>g)return;i>h&&(h=i)}else if(v>0){if(h>i)return;g>i&&(g=i)}return h>0&&(u.a={x:c+h*p,y:l+h*v}),1>g&&(u.b={x:c+g*p,y:l+g*v}),u}}}}}}function Ie(n,t,e,r){function u(r,u){return ga(r[0]-n)<Ca?u>0?0:3:ga(r[0]-e)<Ca?u>0?2:1:ga(r[1]-t)<Ca?u>0?1:0:u>0?3:2}function i(n,t){return o(n.x,t.x)}function o(n,t){var e=u(n,1),r=u(t,1);return e!==r?e-r:0===e?t[1]-n[1]:1===e?n[0]-t[0]:2===e?n[1]-t[1]:t[0]-n[0]}return function(a){function c(n){for(var t=0,e=d.length,r=n[1],u=0;e>u;++u)for(var i,o=1,a=d[u],c=a.length,l=a[0];c>o;++o)i=a[o],l[1]<=r?i[1]>r&&Q(l,i,n)>0&&++t:i[1]<=r&&Q(l,i,n)<0&&--t,l=i;return 0!==t}function l(i,a,c,l){var s=0,f=0;if(null==i||(s=u(i,c))!==(f=u(a,c))||o(i,a)<0^c>0){do l.point(0===s||3===s?n:e,s>1?r:t);while((s=(s+c+4)%4)!==f)}else l.point(a[0],a[1])}function s(u,i){return u>=n&&e>=u&&i>=t&&r>=i}function f(n,t){s(n,t)&&a.point(n,t)}function h(){C.point=p,d&&d.push(m=[]),S=!0,w=!1,b=_=0/0}function g(){v&&(p(y,M),x&&w&&A.rejoin(),v.push(A.buffer())),C.point=f,w&&a.lineEnd()}function p(n,t){n=Math.max(-Tc,Math.min(Tc,n)),t=Math.max(-Tc,Math.min(Tc,t));var e=s(n,t);if(d&&m.push([n,t]),S)y=n,M=t,x=e,S=!1,e&&(a.lineStart(),a.point(n,t));else if(e&&w)a.point(n,t);else{var r={a:{x:b,y:_},b:{x:n,y:t}};N(r)?(w||(a.lineStart(),a.point(r.a.x,r.a.y)),a.point(r.b.x,r.b.y),e||a.lineEnd(),k=!1):e&&(a.lineStart(),a.point(n,t),k=!1)}b=n,_=t,w=e}var v,d,m,y,M,x,b,_,w,S,k,E=a,A=Re(),N=Oe(n,t,e,r),C={point:f,lineStart:h,lineEnd:g,polygonStart:function(){a=A,v=[],d=[],k=!0},polygonEnd:function(){a=E,v=ta.merge(v);var t=c([n,r]),e=k&&t,u=v.length;(e||u)&&(a.polygonStart(),e&&(a.lineStart(),l(null,null,1,a),a.lineEnd()),u&&Ce(v,i,t,l,a),a.polygonEnd()),v=d=m=null}};return C}}function Ye(n){var t=0,e=qa/3,r=ir(n),u=r(t,e);return u.parallels=function(n){return arguments.length?r(t=n[0]*qa/180,e=n[1]*qa/180):[t/qa*180,e/qa*180]},u}function Ze(n,t){function e(n,t){var e=Math.sqrt(i-2*u*Math.sin(t))/u;return[e*Math.sin(n*=u),o-e*Math.cos(n)]}var r=Math.sin(n),u=(r+Math.sin(t))/2,i=1+r*(2*u-r),o=Math.sqrt(i)/u;return e.invert=function(n,t){var e=o-t;return[Math.atan2(n,e)/u,tt((i-(n*n+e*e)*u*u)/(2*u))]},e}function Ve(){function n(n,t){Dc+=u*n-r*t,r=n,u=t}var t,e,r,u;Hc.point=function(i,o){Hc.point=n,t=r=i,e=u=o},Hc.lineEnd=function(){n(t,e)}}function Xe(n,t){Pc>n&&(Pc=n),n>jc&&(jc=n),Uc>t&&(Uc=t),t>Fc&&(Fc=t)}function $e(){function n(n,t){o.push("M",n,",",t,i)}function t(n,t){o.push("M",n,",",t),a.point=e}function e(n,t){o.push("L",n,",",t)}function r(){a.point=n}function u(){o.push("Z")}var i=Be(4.5),o=[],a={point:n,lineStart:function(){a.point=t},lineEnd:r,polygonStart:function(){a.lineEnd=u},polygonEnd:function(){a.lineEnd=r,a.point=n},pointRadius:function(n){return i=Be(n),a},result:function(){if(o.length){var n=o.join("");return o=[],n}}};return a}function Be(n){return"m0,"+n+"a"+n+","+n+" 0 1,1 0,"+-2*n+"a"+n+","+n+" 0 1,1 0,"+2*n+"z"}function We(n,t){_c+=n,wc+=t,++Sc}function Je(){function n(n,r){var u=n-t,i=r-e,o=Math.sqrt(u*u+i*i);kc+=o*(t+n)/2,Ec+=o*(e+r)/2,Ac+=o,We(t=n,e=r)}var t,e;Ic.point=function(r,u){Ic.point=n,We(t=r,e=u)}}function Ge(){Ic.point=We}function Ke(){function n(n,t){var e=n-r,i=t-u,o=Math.sqrt(e*e+i*i);kc+=o*(r+n)/2,Ec+=o*(u+t)/2,Ac+=o,o=u*n-r*t,Nc+=o*(r+n),Cc+=o*(u+t),zc+=3*o,We(r=n,u=t)}var t,e,r,u;Ic.point=function(i,o){Ic.point=n,We(t=r=i,e=u=o)},Ic.lineEnd=function(){n(t,e)}}function Qe(n){function t(t,e){n.moveTo(t+o,e),n.arc(t,e,o,0,La)}function e(t,e){n.moveTo(t,e),a.point=r}function r(t,e){n.lineTo(t,e)}function u(){a.point=t}function i(){n.closePath()}var o=4.5,a={point:t,lineStart:function(){a.point=e},lineEnd:u,polygonStart:function(){a.lineEnd=i},polygonEnd:function(){a.lineEnd=u,a.point=t},pointRadius:function(n){return o=n,a},result:b};return a}function nr(n){function t(n){return(a?r:e)(n)}function e(t){return rr(t,function(e,r){e=n(e,r),t.point(e[0],e[1])})}function r(t){function e(e,r){e=n(e,r),t.point(e[0],e[1])}function r(){M=0/0,S.point=i,t.lineStart()}function i(e,r){var i=pe([e,r]),o=n(e,r);u(M,x,y,b,_,w,M=o[0],x=o[1],y=e,b=i[0],_=i[1],w=i[2],a,t),t.point(M,x)}function o(){S.point=e,t.lineEnd()}function c(){r(),S.point=l,S.lineEnd=s}function l(n,t){i(f=n,h=t),g=M,p=x,v=b,d=_,m=w,S.point=i}function s(){u(M,x,y,b,_,w,g,p,f,v,d,m,a,t),S.lineEnd=o,o()}var f,h,g,p,v,d,m,y,M,x,b,_,w,S={point:e,lineStart:r,lineEnd:o,polygonStart:function(){t.polygonStart(),S.lineStart=c
},polygonEnd:function(){t.polygonEnd(),S.lineStart=r}};return S}function u(t,e,r,a,c,l,s,f,h,g,p,v,d,m){var y=s-t,M=f-e,x=y*y+M*M;if(x>4*i&&d--){var b=a+g,_=c+p,w=l+v,S=Math.sqrt(b*b+_*_+w*w),k=Math.asin(w/=S),E=ga(ga(w)-1)<Ca||ga(r-h)<Ca?(r+h)/2:Math.atan2(_,b),A=n(E,k),N=A[0],C=A[1],z=N-t,q=C-e,L=M*z-y*q;(L*L/x>i||ga((y*z+M*q)/x-.5)>.3||o>a*g+c*p+l*v)&&(u(t,e,r,a,c,l,N,C,E,b/=S,_/=S,w,d,m),m.point(N,C),u(N,C,E,b,_,w,s,f,h,g,p,v,d,m))}}var i=.5,o=Math.cos(30*Da),a=16;return t.precision=function(n){return arguments.length?(a=(i=n*n)>0&&16,t):Math.sqrt(i)},t}function tr(n){var t=nr(function(t,e){return n([t*Pa,e*Pa])});return function(n){return or(t(n))}}function er(n){this.stream=n}function rr(n,t){return{point:t,sphere:function(){n.sphere()},lineStart:function(){n.lineStart()},lineEnd:function(){n.lineEnd()},polygonStart:function(){n.polygonStart()},polygonEnd:function(){n.polygonEnd()}}}function ur(n){return ir(function(){return n})()}function ir(n){function t(n){return n=a(n[0]*Da,n[1]*Da),[n[0]*h+c,l-n[1]*h]}function e(n){return n=a.invert((n[0]-c)/h,(l-n[1])/h),n&&[n[0]*Pa,n[1]*Pa]}function r(){a=Ae(o=lr(m,M,x),i);var n=i(v,d);return c=g-n[0]*h,l=p+n[1]*h,u()}function u(){return s&&(s.valid=!1,s=null),t}var i,o,a,c,l,s,f=nr(function(n,t){return n=i(n,t),[n[0]*h+c,l-n[1]*h]}),h=150,g=480,p=250,v=0,d=0,m=0,M=0,x=0,b=Lc,_=y,w=null,S=null;return t.stream=function(n){return s&&(s.valid=!1),s=or(b(o,f(_(n)))),s.valid=!0,s},t.clipAngle=function(n){return arguments.length?(b=null==n?(w=n,Lc):He((w=+n)*Da),u()):w},t.clipExtent=function(n){return arguments.length?(S=n,_=n?Ie(n[0][0],n[0][1],n[1][0],n[1][1]):y,u()):S},t.scale=function(n){return arguments.length?(h=+n,r()):h},t.translate=function(n){return arguments.length?(g=+n[0],p=+n[1],r()):[g,p]},t.center=function(n){return arguments.length?(v=n[0]%360*Da,d=n[1]%360*Da,r()):[v*Pa,d*Pa]},t.rotate=function(n){return arguments.length?(m=n[0]%360*Da,M=n[1]%360*Da,x=n.length>2?n[2]%360*Da:0,r()):[m*Pa,M*Pa,x*Pa]},ta.rebind(t,f,"precision"),function(){return i=n.apply(this,arguments),t.invert=i.invert&&e,r()}}function or(n){return rr(n,function(t,e){n.point(t*Da,e*Da)})}function ar(n,t){return[n,t]}function cr(n,t){return[n>qa?n-La:-qa>n?n+La:n,t]}function lr(n,t,e){return n?t||e?Ae(fr(n),hr(t,e)):fr(n):t||e?hr(t,e):cr}function sr(n){return function(t,e){return t+=n,[t>qa?t-La:-qa>t?t+La:t,e]}}function fr(n){var t=sr(n);return t.invert=sr(-n),t}function hr(n,t){function e(n,t){var e=Math.cos(t),a=Math.cos(n)*e,c=Math.sin(n)*e,l=Math.sin(t),s=l*r+a*u;return[Math.atan2(c*i-s*o,a*r-l*u),tt(s*i+c*o)]}var r=Math.cos(n),u=Math.sin(n),i=Math.cos(t),o=Math.sin(t);return e.invert=function(n,t){var e=Math.cos(t),a=Math.cos(n)*e,c=Math.sin(n)*e,l=Math.sin(t),s=l*i-c*o;return[Math.atan2(c*i+l*o,a*r+s*u),tt(s*r-a*u)]},e}function gr(n,t){var e=Math.cos(n),r=Math.sin(n);return function(u,i,o,a){var c=o*t;null!=u?(u=pr(e,u),i=pr(e,i),(o>0?i>u:u>i)&&(u+=o*La)):(u=n+o*La,i=n-.5*c);for(var l,s=u;o>0?s>i:i>s;s-=c)a.point((l=xe([e,-r*Math.cos(s),-r*Math.sin(s)]))[0],l[1])}}function pr(n,t){var e=pe(t);e[0]-=n,Me(e);var r=nt(-e[1]);return((-e[2]<0?-r:r)+2*Math.PI-Ca)%(2*Math.PI)}function vr(n,t,e){var r=ta.range(n,t-Ca,e).concat(t);return function(n){return r.map(function(t){return[n,t]})}}function dr(n,t,e){var r=ta.range(n,t-Ca,e).concat(t);return function(n){return r.map(function(t){return[t,n]})}}function mr(n){return n.source}function yr(n){return n.target}function Mr(n,t,e,r){var u=Math.cos(t),i=Math.sin(t),o=Math.cos(r),a=Math.sin(r),c=u*Math.cos(n),l=u*Math.sin(n),s=o*Math.cos(e),f=o*Math.sin(e),h=2*Math.asin(Math.sqrt(it(r-t)+u*o*it(e-n))),g=1/Math.sin(h),p=h?function(n){var t=Math.sin(n*=h)*g,e=Math.sin(h-n)*g,r=e*c+t*s,u=e*l+t*f,o=e*i+t*a;return[Math.atan2(u,r)*Pa,Math.atan2(o,Math.sqrt(r*r+u*u))*Pa]}:function(){return[n*Pa,t*Pa]};return p.distance=h,p}function xr(){function n(n,u){var i=Math.sin(u*=Da),o=Math.cos(u),a=ga((n*=Da)-t),c=Math.cos(a);Yc+=Math.atan2(Math.sqrt((a=o*Math.sin(a))*a+(a=r*i-e*o*c)*a),e*i+r*o*c),t=n,e=i,r=o}var t,e,r;Zc.point=function(u,i){t=u*Da,e=Math.sin(i*=Da),r=Math.cos(i),Zc.point=n},Zc.lineEnd=function(){Zc.point=Zc.lineEnd=b}}function br(n,t){function e(t,e){var r=Math.cos(t),u=Math.cos(e),i=n(r*u);return[i*u*Math.sin(t),i*Math.sin(e)]}return e.invert=function(n,e){var r=Math.sqrt(n*n+e*e),u=t(r),i=Math.sin(u),o=Math.cos(u);return[Math.atan2(n*i,r*o),Math.asin(r&&e*i/r)]},e}function _r(n,t){function e(n,t){o>0?-Ra+Ca>t&&(t=-Ra+Ca):t>Ra-Ca&&(t=Ra-Ca);var e=o/Math.pow(u(t),i);return[e*Math.sin(i*n),o-e*Math.cos(i*n)]}var r=Math.cos(n),u=function(n){return Math.tan(qa/4+n/2)},i=n===t?Math.sin(n):Math.log(r/Math.cos(t))/Math.log(u(t)/u(n)),o=r*Math.pow(u(n),i)/i;return i?(e.invert=function(n,t){var e=o-t,r=K(i)*Math.sqrt(n*n+e*e);return[Math.atan2(n,e)/i,2*Math.atan(Math.pow(o/r,1/i))-Ra]},e):Sr}function wr(n,t){function e(n,t){var e=i-t;return[e*Math.sin(u*n),i-e*Math.cos(u*n)]}var r=Math.cos(n),u=n===t?Math.sin(n):(r-Math.cos(t))/(t-n),i=r/u+n;return ga(u)<Ca?ar:(e.invert=function(n,t){var e=i-t;return[Math.atan2(n,e)/u,i-K(u)*Math.sqrt(n*n+e*e)]},e)}function Sr(n,t){return[n,Math.log(Math.tan(qa/4+t/2))]}function kr(n){var t,e=ur(n),r=e.scale,u=e.translate,i=e.clipExtent;return e.scale=function(){var n=r.apply(e,arguments);return n===e?t?e.clipExtent(null):e:n},e.translate=function(){var n=u.apply(e,arguments);return n===e?t?e.clipExtent(null):e:n},e.clipExtent=function(n){var o=i.apply(e,arguments);if(o===e){if(t=null==n){var a=qa*r(),c=u();i([[c[0]-a,c[1]-a],[c[0]+a,c[1]+a]])}}else t&&(o=null);return o},e.clipExtent(null)}function Er(n,t){return[Math.log(Math.tan(qa/4+t/2)),-n]}function Ar(n){return n[0]}function Nr(n){return n[1]}function Cr(n){for(var t=n.length,e=[0,1],r=2,u=2;t>u;u++){for(;r>1&&Q(n[e[r-2]],n[e[r-1]],n[u])<=0;)--r;e[r++]=u}return e.slice(0,r)}function zr(n,t){return n[0]-t[0]||n[1]-t[1]}function qr(n,t,e){return(e[0]-t[0])*(n[1]-t[1])<(e[1]-t[1])*(n[0]-t[0])}function Lr(n,t,e,r){var u=n[0],i=e[0],o=t[0]-u,a=r[0]-i,c=n[1],l=e[1],s=t[1]-c,f=r[1]-l,h=(a*(c-l)-f*(u-i))/(f*o-a*s);return[u+h*o,c+h*s]}function Tr(n){var t=n[0],e=n[n.length-1];return!(t[0]-e[0]||t[1]-e[1])}function Rr(){tu(this),this.edge=this.site=this.circle=null}function Dr(n){var t=el.pop()||new Rr;return t.site=n,t}function Pr(n){Xr(n),Qc.remove(n),el.push(n),tu(n)}function Ur(n){var t=n.circle,e=t.x,r=t.cy,u={x:e,y:r},i=n.P,o=n.N,a=[n];Pr(n);for(var c=i;c.circle&&ga(e-c.circle.x)<Ca&&ga(r-c.circle.cy)<Ca;)i=c.P,a.unshift(c),Pr(c),c=i;a.unshift(c),Xr(c);for(var l=o;l.circle&&ga(e-l.circle.x)<Ca&&ga(r-l.circle.cy)<Ca;)o=l.N,a.push(l),Pr(l),l=o;a.push(l),Xr(l);var s,f=a.length;for(s=1;f>s;++s)l=a[s],c=a[s-1],Kr(l.edge,c.site,l.site,u);c=a[0],l=a[f-1],l.edge=Jr(c.site,l.site,null,u),Vr(c),Vr(l)}function jr(n){for(var t,e,r,u,i=n.x,o=n.y,a=Qc._;a;)if(r=Fr(a,o)-i,r>Ca)a=a.L;else{if(u=i-Hr(a,o),!(u>Ca)){r>-Ca?(t=a.P,e=a):u>-Ca?(t=a,e=a.N):t=e=a;break}if(!a.R){t=a;break}a=a.R}var c=Dr(n);if(Qc.insert(t,c),t||e){if(t===e)return Xr(t),e=Dr(t.site),Qc.insert(c,e),c.edge=e.edge=Jr(t.site,c.site),Vr(t),void Vr(e);if(!e)return void(c.edge=Jr(t.site,c.site));Xr(t),Xr(e);var l=t.site,s=l.x,f=l.y,h=n.x-s,g=n.y-f,p=e.site,v=p.x-s,d=p.y-f,m=2*(h*d-g*v),y=h*h+g*g,M=v*v+d*d,x={x:(d*y-g*M)/m+s,y:(h*M-v*y)/m+f};Kr(e.edge,l,p,x),c.edge=Jr(l,n,null,x),e.edge=Jr(n,p,null,x),Vr(t),Vr(e)}}function Fr(n,t){var e=n.site,r=e.x,u=e.y,i=u-t;if(!i)return r;var o=n.P;if(!o)return-1/0;e=o.site;var a=e.x,c=e.y,l=c-t;if(!l)return a;var s=a-r,f=1/i-1/l,h=s/l;return f?(-h+Math.sqrt(h*h-2*f*(s*s/(-2*l)-c+l/2+u-i/2)))/f+r:(r+a)/2}function Hr(n,t){var e=n.N;if(e)return Fr(e,t);var r=n.site;return r.y===t?r.x:1/0}function Or(n){this.site=n,this.edges=[]}function Ir(n){for(var t,e,r,u,i,o,a,c,l,s,f=n[0][0],h=n[1][0],g=n[0][1],p=n[1][1],v=Kc,d=v.length;d--;)if(i=v[d],i&&i.prepare())for(a=i.edges,c=a.length,o=0;c>o;)s=a[o].end(),r=s.x,u=s.y,l=a[++o%c].start(),t=l.x,e=l.y,(ga(r-t)>Ca||ga(u-e)>Ca)&&(a.splice(o,0,new Qr(Gr(i.site,s,ga(r-f)<Ca&&p-u>Ca?{x:f,y:ga(t-f)<Ca?e:p}:ga(u-p)<Ca&&h-r>Ca?{x:ga(e-p)<Ca?t:h,y:p}:ga(r-h)<Ca&&u-g>Ca?{x:h,y:ga(t-h)<Ca?e:g}:ga(u-g)<Ca&&r-f>Ca?{x:ga(e-g)<Ca?t:f,y:g}:null),i.site,null)),++c)}function Yr(n,t){return t.angle-n.angle}function Zr(){tu(this),this.x=this.y=this.arc=this.site=this.cy=null}function Vr(n){var t=n.P,e=n.N;if(t&&e){var r=t.site,u=n.site,i=e.site;if(r!==i){var o=u.x,a=u.y,c=r.x-o,l=r.y-a,s=i.x-o,f=i.y-a,h=2*(c*f-l*s);if(!(h>=-za)){var g=c*c+l*l,p=s*s+f*f,v=(f*g-l*p)/h,d=(c*p-s*g)/h,f=d+a,m=rl.pop()||new Zr;m.arc=n,m.site=u,m.x=v+o,m.y=f+Math.sqrt(v*v+d*d),m.cy=f,n.circle=m;for(var y=null,M=tl._;M;)if(m.y<M.y||m.y===M.y&&m.x<=M.x){if(!M.L){y=M.P;break}M=M.L}else{if(!M.R){y=M;break}M=M.R}tl.insert(y,m),y||(nl=m)}}}}function Xr(n){var t=n.circle;t&&(t.P||(nl=t.N),tl.remove(t),rl.push(t),tu(t),n.circle=null)}function $r(n){for(var t,e=Gc,r=Oe(n[0][0],n[0][1],n[1][0],n[1][1]),u=e.length;u--;)t=e[u],(!Br(t,n)||!r(t)||ga(t.a.x-t.b.x)<Ca&&ga(t.a.y-t.b.y)<Ca)&&(t.a=t.b=null,e.splice(u,1))}function Br(n,t){var e=n.b;if(e)return!0;var r,u,i=n.a,o=t[0][0],a=t[1][0],c=t[0][1],l=t[1][1],s=n.l,f=n.r,h=s.x,g=s.y,p=f.x,v=f.y,d=(h+p)/2,m=(g+v)/2;if(v===g){if(o>d||d>=a)return;if(h>p){if(i){if(i.y>=l)return}else i={x:d,y:c};e={x:d,y:l}}else{if(i){if(i.y<c)return}else i={x:d,y:l};e={x:d,y:c}}}else if(r=(h-p)/(v-g),u=m-r*d,-1>r||r>1)if(h>p){if(i){if(i.y>=l)return}else i={x:(c-u)/r,y:c};e={x:(l-u)/r,y:l}}else{if(i){if(i.y<c)return}else i={x:(l-u)/r,y:l};e={x:(c-u)/r,y:c}}else if(v>g){if(i){if(i.x>=a)return}else i={x:o,y:r*o+u};e={x:a,y:r*a+u}}else{if(i){if(i.x<o)return}else i={x:a,y:r*a+u};e={x:o,y:r*o+u}}return n.a=i,n.b=e,!0}function Wr(n,t){this.l=n,this.r=t,this.a=this.b=null}function Jr(n,t,e,r){var u=new Wr(n,t);return Gc.push(u),e&&Kr(u,n,t,e),r&&Kr(u,t,n,r),Kc[n.i].edges.push(new Qr(u,n,t)),Kc[t.i].edges.push(new Qr(u,t,n)),u}function Gr(n,t,e){var r=new Wr(n,null);return r.a=t,r.b=e,Gc.push(r),r}function Kr(n,t,e,r){n.a||n.b?n.l===e?n.b=r:n.a=r:(n.a=r,n.l=t,n.r=e)}function Qr(n,t,e){var r=n.a,u=n.b;this.edge=n,this.site=t,this.angle=e?Math.atan2(e.y-t.y,e.x-t.x):n.l===t?Math.atan2(u.x-r.x,r.y-u.y):Math.atan2(r.x-u.x,u.y-r.y)}function nu(){this._=null}function tu(n){n.U=n.C=n.L=n.R=n.P=n.N=null}function eu(n,t){var e=t,r=t.R,u=e.U;u?u.L===e?u.L=r:u.R=r:n._=r,r.U=u,e.U=r,e.R=r.L,e.R&&(e.R.U=e),r.L=e}function ru(n,t){var e=t,r=t.L,u=e.U;u?u.L===e?u.L=r:u.R=r:n._=r,r.U=u,e.U=r,e.L=r.R,e.L&&(e.L.U=e),r.R=e}function uu(n){for(;n.L;)n=n.L;return n}function iu(n,t){var e,r,u,i=n.sort(ou).pop();for(Gc=[],Kc=new Array(n.length),Qc=new nu,tl=new nu;;)if(u=nl,i&&(!u||i.y<u.y||i.y===u.y&&i.x<u.x))(i.x!==e||i.y!==r)&&(Kc[i.i]=new Or(i),jr(i),e=i.x,r=i.y),i=n.pop();else{if(!u)break;Ur(u.arc)}t&&($r(t),Ir(t));var o={cells:Kc,edges:Gc};return Qc=tl=Gc=Kc=null,o}function ou(n,t){return t.y-n.y||t.x-n.x}function au(n,t,e){return(n.x-e.x)*(t.y-n.y)-(n.x-t.x)*(e.y-n.y)}function cu(n){return n.x}function lu(n){return n.y}function su(){return{leaf:!0,nodes:[],point:null,x:null,y:null}}function fu(n,t,e,r,u,i){if(!n(t,e,r,u,i)){var o=.5*(e+u),a=.5*(r+i),c=t.nodes;c[0]&&fu(n,c[0],e,r,o,a),c[1]&&fu(n,c[1],o,r,u,a),c[2]&&fu(n,c[2],e,a,o,i),c[3]&&fu(n,c[3],o,a,u,i)}}function hu(n,t,e,r,u,i,o){var a,c=1/0;return function l(n,s,f,h,g){if(!(s>i||f>o||r>h||u>g)){if(p=n.point){var p,v=t-n.x,d=e-n.y,m=v*v+d*d;if(c>m){var y=Math.sqrt(c=m);r=t-y,u=e-y,i=t+y,o=e+y,a=p}}for(var M=n.nodes,x=.5*(s+h),b=.5*(f+g),_=t>=x,w=e>=b,S=w<<1|_,k=S+4;k>S;++S)if(n=M[3&S])switch(3&S){case 0:l(n,s,f,x,b);break;case 1:l(n,x,f,h,b);break;case 2:l(n,s,b,x,g);break;case 3:l(n,x,b,h,g)}}}(n,r,u,i,o),a}function gu(n,t){n=ta.rgb(n),t=ta.rgb(t);var e=n.r,r=n.g,u=n.b,i=t.r-e,o=t.g-r,a=t.b-u;return function(n){return"#"+xt(Math.round(e+i*n))+xt(Math.round(r+o*n))+xt(Math.round(u+a*n))}}function pu(n,t){var e,r={},u={};for(e in n)e in t?r[e]=mu(n[e],t[e]):u[e]=n[e];for(e in t)e in n||(u[e]=t[e]);return function(n){for(e in r)u[e]=r[e](n);return u}}function vu(n,t){return n=+n,t=+t,function(e){return n*(1-e)+t*e}}function du(n,t){var e,r,u,i=il.lastIndex=ol.lastIndex=0,o=-1,a=[],c=[];for(n+="",t+="";(e=il.exec(n))&&(r=ol.exec(t));)(u=r.index)>i&&(u=t.slice(i,u),a[o]?a[o]+=u:a[++o]=u),(e=e[0])===(r=r[0])?a[o]?a[o]+=r:a[++o]=r:(a[++o]=null,c.push({i:o,x:vu(e,r)})),i=ol.lastIndex;return i<t.length&&(u=t.slice(i),a[o]?a[o]+=u:a[++o]=u),a.length<2?c[0]?(t=c[0].x,function(n){return t(n)+""}):function(){return t}:(t=c.length,function(n){for(var e,r=0;t>r;++r)a[(e=c[r]).i]=e.x(n);return a.join("")})}function mu(n,t){for(var e,r=ta.interpolators.length;--r>=0&&!(e=ta.interpolators[r](n,t)););return e}function yu(n,t){var e,r=[],u=[],i=n.length,o=t.length,a=Math.min(n.length,t.length);for(e=0;a>e;++e)r.push(mu(n[e],t[e]));for(;i>e;++e)u[e]=n[e];for(;o>e;++e)u[e]=t[e];return function(n){for(e=0;a>e;++e)u[e]=r[e](n);return u}}function Mu(n){return function(t){return 0>=t?0:t>=1?1:n(t)}}function xu(n){return function(t){return 1-n(1-t)}}function bu(n){return function(t){return.5*(.5>t?n(2*t):2-n(2-2*t))}}function _u(n){return n*n}function wu(n){return n*n*n}function Su(n){if(0>=n)return 0;if(n>=1)return 1;var t=n*n,e=t*n;return 4*(.5>n?e:3*(n-t)+e-.75)}function ku(n){return function(t){return Math.pow(t,n)}}function Eu(n){return 1-Math.cos(n*Ra)}function Au(n){return Math.pow(2,10*(n-1))}function Nu(n){return 1-Math.sqrt(1-n*n)}function Cu(n,t){var e;return arguments.length<2&&(t=.45),arguments.length?e=t/La*Math.asin(1/n):(n=1,e=t/4),function(r){return 1+n*Math.pow(2,-10*r)*Math.sin((r-e)*La/t)}}function zu(n){return n||(n=1.70158),function(t){return t*t*((n+1)*t-n)}}function qu(n){return 1/2.75>n?7.5625*n*n:2/2.75>n?7.5625*(n-=1.5/2.75)*n+.75:2.5/2.75>n?7.5625*(n-=2.25/2.75)*n+.9375:7.5625*(n-=2.625/2.75)*n+.984375}function Lu(n,t){n=ta.hcl(n),t=ta.hcl(t);var e=n.h,r=n.c,u=n.l,i=t.h-e,o=t.c-r,a=t.l-u;return isNaN(o)&&(o=0,r=isNaN(r)?t.c:r),isNaN(i)?(i=0,e=isNaN(e)?t.h:e):i>180?i-=360:-180>i&&(i+=360),function(n){return st(e+i*n,r+o*n,u+a*n)+""}}function Tu(n,t){n=ta.hsl(n),t=ta.hsl(t);var e=n.h,r=n.s,u=n.l,i=t.h-e,o=t.s-r,a=t.l-u;return isNaN(o)&&(o=0,r=isNaN(r)?t.s:r),isNaN(i)?(i=0,e=isNaN(e)?t.h:e):i>180?i-=360:-180>i&&(i+=360),function(n){return ct(e+i*n,r+o*n,u+a*n)+""}}function Ru(n,t){n=ta.lab(n),t=ta.lab(t);var e=n.l,r=n.a,u=n.b,i=t.l-e,o=t.a-r,a=t.b-u;return function(n){return ht(e+i*n,r+o*n,u+a*n)+""}}function Du(n,t){return t-=n,function(e){return Math.round(n+t*e)}}function Pu(n){var t=[n.a,n.b],e=[n.c,n.d],r=ju(t),u=Uu(t,e),i=ju(Fu(e,t,-u))||0;t[0]*e[1]<e[0]*t[1]&&(t[0]*=-1,t[1]*=-1,r*=-1,u*=-1),this.rotate=(r?Math.atan2(t[1],t[0]):Math.atan2(-e[0],e[1]))*Pa,this.translate=[n.e,n.f],this.scale=[r,i],this.skew=i?Math.atan2(u,i)*Pa:0}function Uu(n,t){return n[0]*t[0]+n[1]*t[1]}function ju(n){var t=Math.sqrt(Uu(n,n));return t&&(n[0]/=t,n[1]/=t),t}function Fu(n,t,e){return n[0]+=e*t[0],n[1]+=e*t[1],n}function Hu(n,t){var e,r=[],u=[],i=ta.transform(n),o=ta.transform(t),a=i.translate,c=o.translate,l=i.rotate,s=o.rotate,f=i.skew,h=o.skew,g=i.scale,p=o.scale;return a[0]!=c[0]||a[1]!=c[1]?(r.push("translate(",null,",",null,")"),u.push({i:1,x:vu(a[0],c[0])},{i:3,x:vu(a[1],c[1])})):r.push(c[0]||c[1]?"translate("+c+")":""),l!=s?(l-s>180?s+=360:s-l>180&&(l+=360),u.push({i:r.push(r.pop()+"rotate(",null,")")-2,x:vu(l,s)})):s&&r.push(r.pop()+"rotate("+s+")"),f!=h?u.push({i:r.push(r.pop()+"skewX(",null,")")-2,x:vu(f,h)}):h&&r.push(r.pop()+"skewX("+h+")"),g[0]!=p[0]||g[1]!=p[1]?(e=r.push(r.pop()+"scale(",null,",",null,")"),u.push({i:e-4,x:vu(g[0],p[0])},{i:e-2,x:vu(g[1],p[1])})):(1!=p[0]||1!=p[1])&&r.push(r.pop()+"scale("+p+")"),e=u.length,function(n){for(var t,i=-1;++i<e;)r[(t=u[i]).i]=t.x(n);return r.join("")}}function Ou(n,t){return t=(t-=n=+n)||1/t,function(e){return(e-n)/t}}function Iu(n,t){return t=(t-=n=+n)||1/t,function(e){return Math.max(0,Math.min(1,(e-n)/t))}}function Yu(n){for(var t=n.source,e=n.target,r=Vu(t,e),u=[t];t!==r;)t=t.parent,u.push(t);for(var i=u.length;e!==r;)u.splice(i,0,e),e=e.parent;return u}function Zu(n){for(var t=[],e=n.parent;null!=e;)t.push(n),n=e,e=e.parent;return t.push(n),t}function Vu(n,t){if(n===t)return n;for(var e=Zu(n),r=Zu(t),u=e.pop(),i=r.pop(),o=null;u===i;)o=u,u=e.pop(),i=r.pop();return o}function Xu(n){n.fixed|=2}function $u(n){n.fixed&=-7}function Bu(n){n.fixed|=4,n.px=n.x,n.py=n.y}function Wu(n){n.fixed&=-5}function Ju(n,t,e){var r=0,u=0;if(n.charge=0,!n.leaf)for(var i,o=n.nodes,a=o.length,c=-1;++c<a;)i=o[c],null!=i&&(Ju(i,t,e),n.charge+=i.charge,r+=i.charge*i.cx,u+=i.charge*i.cy);if(n.point){n.leaf||(n.point.x+=Math.random()-.5,n.point.y+=Math.random()-.5);var l=t*e[n.point.index];n.charge+=n.pointCharge=l,r+=l*n.point.x,u+=l*n.point.y}n.cx=r/n.charge,n.cy=u/n.charge}function Gu(n,t){return ta.rebind(n,t,"sort","children","value"),n.nodes=n,n.links=ri,n}function Ku(n,t){for(var e=[n];null!=(n=e.pop());)if(t(n),(u=n.children)&&(r=u.length))for(var r,u;--r>=0;)e.push(u[r])}function Qu(n,t){for(var e=[n],r=[];null!=(n=e.pop());)if(r.push(n),(i=n.children)&&(u=i.length))for(var u,i,o=-1;++o<u;)e.push(i[o]);for(;null!=(n=r.pop());)t(n)}function ni(n){return n.children}function ti(n){return n.value}function ei(n,t){return t.value-n.value}function ri(n){return ta.merge(n.map(function(n){return(n.children||[]).map(function(t){return{source:n,target:t}})}))}function ui(n){return n.x}function ii(n){return n.y}function oi(n,t,e){n.y0=t,n.y=e}function ai(n){return ta.range(n.length)}function ci(n){for(var t=-1,e=n[0].length,r=[];++t<e;)r[t]=0;return r}function li(n){for(var t,e=1,r=0,u=n[0][1],i=n.length;i>e;++e)(t=n[e][1])>u&&(r=e,u=t);return r}function si(n){return n.reduce(fi,0)}function fi(n,t){return n+t[1]}function hi(n,t){return gi(n,Math.ceil(Math.log(t.length)/Math.LN2+1))}function gi(n,t){for(var e=-1,r=+n[0],u=(n[1]-r)/t,i=[];++e<=t;)i[e]=u*e+r;return i}function pi(n){return[ta.min(n),ta.max(n)]}function vi(n,t){return n.value-t.value}function di(n,t){var e=n._pack_next;n._pack_next=t,t._pack_prev=n,t._pack_next=e,e._pack_prev=t}function mi(n,t){n._pack_next=t,t._pack_prev=n}function yi(n,t){var e=t.x-n.x,r=t.y-n.y,u=n.r+t.r;return.999*u*u>e*e+r*r}function Mi(n){function t(n){s=Math.min(n.x-n.r,s),f=Math.max(n.x+n.r,f),h=Math.min(n.y-n.r,h),g=Math.max(n.y+n.r,g)}if((e=n.children)&&(l=e.length)){var e,r,u,i,o,a,c,l,s=1/0,f=-1/0,h=1/0,g=-1/0;if(e.forEach(xi),r=e[0],r.x=-r.r,r.y=0,t(r),l>1&&(u=e[1],u.x=u.r,u.y=0,t(u),l>2))for(i=e[2],wi(r,u,i),t(i),di(r,i),r._pack_prev=i,di(i,u),u=r._pack_next,o=3;l>o;o++){wi(r,u,i=e[o]);var p=0,v=1,d=1;for(a=u._pack_next;a!==u;a=a._pack_next,v++)if(yi(a,i)){p=1;break}if(1==p)for(c=r._pack_prev;c!==a._pack_prev&&!yi(c,i);c=c._pack_prev,d++);p?(d>v||v==d&&u.r<r.r?mi(r,u=a):mi(r=c,u),o--):(di(r,i),u=i,t(i))}var m=(s+f)/2,y=(h+g)/2,M=0;for(o=0;l>o;o++)i=e[o],i.x-=m,i.y-=y,M=Math.max(M,i.r+Math.sqrt(i.x*i.x+i.y*i.y));n.r=M,e.forEach(bi)}}function xi(n){n._pack_next=n._pack_prev=n}function bi(n){delete n._pack_next,delete n._pack_prev}function _i(n,t,e,r){var u=n.children;if(n.x=t+=r*n.x,n.y=e+=r*n.y,n.r*=r,u)for(var i=-1,o=u.length;++i<o;)_i(u[i],t,e,r)}function wi(n,t,e){var r=n.r+e.r,u=t.x-n.x,i=t.y-n.y;if(r&&(u||i)){var o=t.r+e.r,a=u*u+i*i;o*=o,r*=r;var c=.5+(r-o)/(2*a),l=Math.sqrt(Math.max(0,2*o*(r+a)-(r-=a)*r-o*o))/(2*a);e.x=n.x+c*u+l*i,e.y=n.y+c*i-l*u}else e.x=n.x+r,e.y=n.y}function Si(n,t){return n.parent==t.parent?1:2}function ki(n){var t=n.children;return t.length?t[0]:n.t}function Ei(n){var t,e=n.children;return(t=e.length)?e[t-1]:n.t}function Ai(n,t,e){var r=e/(t.i-n.i);t.c-=r,t.s+=e,n.c+=r,t.z+=e,t.m+=e}function Ni(n){for(var t,e=0,r=0,u=n.children,i=u.length;--i>=0;)t=u[i],t.z+=e,t.m+=e,e+=t.s+(r+=t.c)}function Ci(n,t,e){return n.a.parent===t.parent?n.a:e}function zi(n){return 1+ta.max(n,function(n){return n.y})}function qi(n){return n.reduce(function(n,t){return n+t.x},0)/n.length}function Li(n){var t=n.children;return t&&t.length?Li(t[0]):n}function Ti(n){var t,e=n.children;return e&&(t=e.length)?Ti(e[t-1]):n}function Ri(n){return{x:n.x,y:n.y,dx:n.dx,dy:n.dy}}function Di(n,t){var e=n.x+t[3],r=n.y+t[0],u=n.dx-t[1]-t[3],i=n.dy-t[0]-t[2];return 0>u&&(e+=u/2,u=0),0>i&&(r+=i/2,i=0),{x:e,y:r,dx:u,dy:i}}function Pi(n){var t=n[0],e=n[n.length-1];return e>t?[t,e]:[e,t]}function Ui(n){return n.rangeExtent?n.rangeExtent():Pi(n.range())}function ji(n,t,e,r){var u=e(n[0],n[1]),i=r(t[0],t[1]);return function(n){return i(u(n))}}function Fi(n,t){var e,r=0,u=n.length-1,i=n[r],o=n[u];return i>o&&(e=r,r=u,u=e,e=i,i=o,o=e),n[r]=t.floor(i),n[u]=t.ceil(o),n}function Hi(n){return n?{floor:function(t){return Math.floor(t/n)*n},ceil:function(t){return Math.ceil(t/n)*n}}:ml}function Oi(n,t,e,r){var u=[],i=[],o=0,a=Math.min(n.length,t.length)-1;for(n[a]<n[0]&&(n=n.slice().reverse(),t=t.slice().reverse());++o<=a;)u.push(e(n[o-1],n[o])),i.push(r(t[o-1],t[o]));return function(t){var e=ta.bisect(n,t,1,a)-1;return i[e](u[e](t))}}function Ii(n,t,e,r){function u(){var u=Math.min(n.length,t.length)>2?Oi:ji,c=r?Iu:Ou;return o=u(n,t,c,e),a=u(t,n,c,mu),i}function i(n){return o(n)}var o,a;return i.invert=function(n){return a(n)},i.domain=function(t){return arguments.length?(n=t.map(Number),u()):n},i.range=function(n){return arguments.length?(t=n,u()):t},i.rangeRound=function(n){return i.range(n).interpolate(Du)},i.clamp=function(n){return arguments.length?(r=n,u()):r},i.interpolate=function(n){return arguments.length?(e=n,u()):e},i.ticks=function(t){return Xi(n,t)},i.tickFormat=function(t,e){return $i(n,t,e)},i.nice=function(t){return Zi(n,t),u()},i.copy=function(){return Ii(n,t,e,r)},u()}function Yi(n,t){return ta.rebind(n,t,"range","rangeRound","interpolate","clamp")}function Zi(n,t){return Fi(n,Hi(Vi(n,t)[2]))}function Vi(n,t){null==t&&(t=10);var e=Pi(n),r=e[1]-e[0],u=Math.pow(10,Math.floor(Math.log(r/t)/Math.LN10)),i=t/r*u;return.15>=i?u*=10:.35>=i?u*=5:.75>=i&&(u*=2),e[0]=Math.ceil(e[0]/u)*u,e[1]=Math.floor(e[1]/u)*u+.5*u,e[2]=u,e}function Xi(n,t){return ta.range.apply(ta,Vi(n,t))}function $i(n,t,e){var r=Vi(n,t);if(e){var u=ic.exec(e);if(u.shift(),"s"===u[8]){var i=ta.formatPrefix(Math.max(ga(r[0]),ga(r[1])));return u[7]||(u[7]="."+Bi(i.scale(r[2]))),u[8]="f",e=ta.format(u.join("")),function(n){return e(i.scale(n))+i.symbol}}u[7]||(u[7]="."+Wi(u[8],r)),e=u.join("")}else e=",."+Bi(r[2])+"f";return ta.format(e)}function Bi(n){return-Math.floor(Math.log(n)/Math.LN10+.01)}function Wi(n,t){var e=Bi(t[2]);return n in yl?Math.abs(e-Bi(Math.max(ga(t[0]),ga(t[1]))))+ +("e"!==n):e-2*("%"===n)}function Ji(n,t,e,r){function u(n){return(e?Math.log(0>n?0:n):-Math.log(n>0?0:-n))/Math.log(t)}function i(n){return e?Math.pow(t,n):-Math.pow(t,-n)}function o(t){return n(u(t))}return o.invert=function(t){return i(n.invert(t))},o.domain=function(t){return arguments.length?(e=t[0]>=0,n.domain((r=t.map(Number)).map(u)),o):r},o.base=function(e){return arguments.length?(t=+e,n.domain(r.map(u)),o):t},o.nice=function(){var t=Fi(r.map(u),e?Math:xl);return n.domain(t),r=t.map(i),o},o.ticks=function(){var n=Pi(r),o=[],a=n[0],c=n[1],l=Math.floor(u(a)),s=Math.ceil(u(c)),f=t%1?2:t;if(isFinite(s-l)){if(e){for(;s>l;l++)for(var h=1;f>h;h++)o.push(i(l)*h);o.push(i(l))}else for(o.push(i(l));l++<s;)for(var h=f-1;h>0;h--)o.push(i(l)*h);for(l=0;o[l]<a;l++);for(s=o.length;o[s-1]>c;s--);o=o.slice(l,s)}return o},o.tickFormat=function(n,t){if(!arguments.length)return Ml;arguments.length<2?t=Ml:"function"!=typeof t&&(t=ta.format(t));var r,a=Math.max(.1,n/o.ticks().length),c=e?(r=1e-12,Math.ceil):(r=-1e-12,Math.floor);return function(n){return n/i(c(u(n)+r))<=a?t(n):""}},o.copy=function(){return Ji(n.copy(),t,e,r)},Yi(o,n)}function Gi(n,t,e){function r(t){return n(u(t))}var u=Ki(t),i=Ki(1/t);return r.invert=function(t){return i(n.invert(t))},r.domain=function(t){return arguments.length?(n.domain((e=t.map(Number)).map(u)),r):e},r.ticks=function(n){return Xi(e,n)},r.tickFormat=function(n,t){return $i(e,n,t)},r.nice=function(n){return r.domain(Zi(e,n))},r.exponent=function(o){return arguments.length?(u=Ki(t=o),i=Ki(1/t),n.domain(e.map(u)),r):t},r.copy=function(){return Gi(n.copy(),t,e)},Yi(r,n)}function Ki(n){return function(t){return 0>t?-Math.pow(-t,n):Math.pow(t,n)}}function Qi(n,t){function e(e){return i[((u.get(e)||("range"===t.t?u.set(e,n.push(e)):0/0))-1)%i.length]}function r(t,e){return ta.range(n.length).map(function(n){return t+e*n})}var u,i,o;return e.domain=function(r){if(!arguments.length)return n;n=[],u=new l;for(var i,o=-1,a=r.length;++o<a;)u.has(i=r[o])||u.set(i,n.push(i));return e[t.t].apply(e,t.a)},e.range=function(n){return arguments.length?(i=n,o=0,t={t:"range",a:arguments},e):i},e.rangePoints=function(u,a){arguments.length<2&&(a=0);var c=u[0],l=u[1],s=n.length<2?(c=(c+l)/2,0):(l-c)/(n.length-1+a);return i=r(c+s*a/2,s),o=0,t={t:"rangePoints",a:arguments},e},e.rangeRoundPoints=function(u,a){arguments.length<2&&(a=0);var c=u[0],l=u[1],s=n.length<2?(c=l=Math.round((c+l)/2),0):(l-c)/(n.length-1+a)|0;return i=r(c+Math.round(s*a/2+(l-c-(n.length-1+a)*s)/2),s),o=0,t={t:"rangeRoundPoints",a:arguments},e},e.rangeBands=function(u,a,c){arguments.length<2&&(a=0),arguments.length<3&&(c=a);var l=u[1]<u[0],s=u[l-0],f=u[1-l],h=(f-s)/(n.length-a+2*c);return i=r(s+h*c,h),l&&i.reverse(),o=h*(1-a),t={t:"rangeBands",a:arguments},e},e.rangeRoundBands=function(u,a,c){arguments.length<2&&(a=0),arguments.length<3&&(c=a);var l=u[1]<u[0],s=u[l-0],f=u[1-l],h=Math.floor((f-s)/(n.length-a+2*c));return i=r(s+Math.round((f-s-(n.length-a)*h)/2),h),l&&i.reverse(),o=Math.round(h*(1-a)),t={t:"rangeRoundBands",a:arguments},e},e.rangeBand=function(){return o},e.rangeExtent=function(){return Pi(t.a[0])},e.copy=function(){return Qi(n,t)},e.domain(n)}function no(n,t){function i(){var e=0,r=t.length;for(a=[];++e<r;)a[e-1]=ta.quantile(n,e/r);return o}function o(n){return isNaN(n=+n)?void 0:t[ta.bisect(a,n)]}var a;return o.domain=function(t){return arguments.length?(n=t.map(r).filter(u).sort(e),i()):n},o.range=function(n){return arguments.length?(t=n,i()):t},o.quantiles=function(){return a},o.invertExtent=function(e){return e=t.indexOf(e),0>e?[0/0,0/0]:[e>0?a[e-1]:n[0],e<a.length?a[e]:n[n.length-1]]},o.copy=function(){return no(n,t)},i()}function to(n,t,e){function r(t){return e[Math.max(0,Math.min(o,Math.floor(i*(t-n))))]}function u(){return i=e.length/(t-n),o=e.length-1,r}var i,o;return r.domain=function(e){return arguments.length?(n=+e[0],t=+e[e.length-1],u()):[n,t]},r.range=function(n){return arguments.length?(e=n,u()):e},r.invertExtent=function(t){return t=e.indexOf(t),t=0>t?0/0:t/i+n,[t,t+1/i]},r.copy=function(){return to(n,t,e)},u()}function eo(n,t){function e(e){return e>=e?t[ta.bisect(n,e)]:void 0}return e.domain=function(t){return arguments.length?(n=t,e):n},e.range=function(n){return arguments.length?(t=n,e):t},e.invertExtent=function(e){return e=t.indexOf(e),[n[e-1],n[e]]},e.copy=function(){return eo(n,t)},e}function ro(n){function t(n){return+n}return t.invert=t,t.domain=t.range=function(e){return arguments.length?(n=e.map(t),t):n},t.ticks=function(t){return Xi(n,t)},t.tickFormat=function(t,e){return $i(n,t,e)},t.copy=function(){return ro(n)},t}function uo(){return 0}function io(n){return n.innerRadius}function oo(n){return n.outerRadius}function ao(n){return n.startAngle}function co(n){return n.endAngle}function lo(n){return n&&n.padAngle}function so(n,t,e,r){return(n-e)*t-(t-r)*n>0?0:1}function fo(n,t,e,r,u){var i=n[0]-t[0],o=n[1]-t[1],a=(u?r:-r)/Math.sqrt(i*i+o*o),c=a*o,l=-a*i,s=n[0]+c,f=n[1]+l,h=t[0]+c,g=t[1]+l,p=(s+h)/2,v=(f+g)/2,d=h-s,m=g-f,y=d*d+m*m,M=e-r,x=s*g-h*f,b=(0>m?-1:1)*Math.sqrt(M*M*y-x*x),_=(x*m-d*b)/y,w=(-x*d-m*b)/y,S=(x*m+d*b)/y,k=(-x*d+m*b)/y,E=_-p,A=w-v,N=S-p,C=k-v;return E*E+A*A>N*N+C*C&&(_=S,w=k),[[_-c,w-l],[_*e/M,w*e/M]]}function ho(n){function t(t){function o(){l.push("M",i(n(s),a))}for(var c,l=[],s=[],f=-1,h=t.length,g=Et(e),p=Et(r);++f<h;)u.call(this,c=t[f],f)?s.push([+g.call(this,c,f),+p.call(this,c,f)]):s.length&&(o(),s=[]);return s.length&&o(),l.length?l.join(""):null}var e=Ar,r=Nr,u=Ne,i=go,o=i.key,a=.7;return t.x=function(n){return arguments.length?(e=n,t):e},t.y=function(n){return arguments.length?(r=n,t):r},t.defined=function(n){return arguments.length?(u=n,t):u},t.interpolate=function(n){return arguments.length?(o="function"==typeof n?i=n:(i=El.get(n)||go).key,t):o},t.tension=function(n){return arguments.length?(a=n,t):a},t}function go(n){return n.join("L")}function po(n){return go(n)+"Z"}function vo(n){for(var t=0,e=n.length,r=n[0],u=[r[0],",",r[1]];++t<e;)u.push("H",(r[0]+(r=n[t])[0])/2,"V",r[1]);return e>1&&u.push("H",r[0]),u.join("")}function mo(n){for(var t=0,e=n.length,r=n[0],u=[r[0],",",r[1]];++t<e;)u.push("V",(r=n[t])[1],"H",r[0]);return u.join("")}function yo(n){for(var t=0,e=n.length,r=n[0],u=[r[0],",",r[1]];++t<e;)u.push("H",(r=n[t])[0],"V",r[1]);return u.join("")}function Mo(n,t){return n.length<4?go(n):n[1]+_o(n.slice(1,-1),wo(n,t))}function xo(n,t){return n.length<3?go(n):n[0]+_o((n.push(n[0]),n),wo([n[n.length-2]].concat(n,[n[1]]),t))}function bo(n,t){return n.length<3?go(n):n[0]+_o(n,wo(n,t))}function _o(n,t){if(t.length<1||n.length!=t.length&&n.length!=t.length+2)return go(n);var e=n.length!=t.length,r="",u=n[0],i=n[1],o=t[0],a=o,c=1;if(e&&(r+="Q"+(i[0]-2*o[0]/3)+","+(i[1]-2*o[1]/3)+","+i[0]+","+i[1],u=n[1],c=2),t.length>1){a=t[1],i=n[c],c++,r+="C"+(u[0]+o[0])+","+(u[1]+o[1])+","+(i[0]-a[0])+","+(i[1]-a[1])+","+i[0]+","+i[1];for(var l=2;l<t.length;l++,c++)i=n[c],a=t[l],r+="S"+(i[0]-a[0])+","+(i[1]-a[1])+","+i[0]+","+i[1]}if(e){var s=n[c];r+="Q"+(i[0]+2*a[0]/3)+","+(i[1]+2*a[1]/3)+","+s[0]+","+s[1]}return r}function wo(n,t){for(var e,r=[],u=(1-t)/2,i=n[0],o=n[1],a=1,c=n.length;++a<c;)e=i,i=o,o=n[a],r.push([u*(o[0]-e[0]),u*(o[1]-e[1])]);return r}function So(n){if(n.length<3)return go(n);var t=1,e=n.length,r=n[0],u=r[0],i=r[1],o=[u,u,u,(r=n[1])[0]],a=[i,i,i,r[1]],c=[u,",",i,"L",No(Cl,o),",",No(Cl,a)];for(n.push(n[e-1]);++t<=e;)r=n[t],o.shift(),o.push(r[0]),a.shift(),a.push(r[1]),Co(c,o,a);return n.pop(),c.push("L",r),c.join("")}function ko(n){if(n.length<4)return go(n);for(var t,e=[],r=-1,u=n.length,i=[0],o=[0];++r<3;)t=n[r],i.push(t[0]),o.push(t[1]);for(e.push(No(Cl,i)+","+No(Cl,o)),--r;++r<u;)t=n[r],i.shift(),i.push(t[0]),o.shift(),o.push(t[1]),Co(e,i,o);return e.join("")}function Eo(n){for(var t,e,r=-1,u=n.length,i=u+4,o=[],a=[];++r<4;)e=n[r%u],o.push(e[0]),a.push(e[1]);for(t=[No(Cl,o),",",No(Cl,a)],--r;++r<i;)e=n[r%u],o.shift(),o.push(e[0]),a.shift(),a.push(e[1]),Co(t,o,a);return t.join("")}function Ao(n,t){var e=n.length-1;if(e)for(var r,u,i=n[0][0],o=n[0][1],a=n[e][0]-i,c=n[e][1]-o,l=-1;++l<=e;)r=n[l],u=l/e,r[0]=t*r[0]+(1-t)*(i+u*a),r[1]=t*r[1]+(1-t)*(o+u*c);return So(n)}function No(n,t){return n[0]*t[0]+n[1]*t[1]+n[2]*t[2]+n[3]*t[3]}function Co(n,t,e){n.push("C",No(Al,t),",",No(Al,e),",",No(Nl,t),",",No(Nl,e),",",No(Cl,t),",",No(Cl,e))}function zo(n,t){return(t[1]-n[1])/(t[0]-n[0])}function qo(n){for(var t=0,e=n.length-1,r=[],u=n[0],i=n[1],o=r[0]=zo(u,i);++t<e;)r[t]=(o+(o=zo(u=i,i=n[t+1])))/2;return r[t]=o,r}function Lo(n){for(var t,e,r,u,i=[],o=qo(n),a=-1,c=n.length-1;++a<c;)t=zo(n[a],n[a+1]),ga(t)<Ca?o[a]=o[a+1]=0:(e=o[a]/t,r=o[a+1]/t,u=e*e+r*r,u>9&&(u=3*t/Math.sqrt(u),o[a]=u*e,o[a+1]=u*r));for(a=-1;++a<=c;)u=(n[Math.min(c,a+1)][0]-n[Math.max(0,a-1)][0])/(6*(1+o[a]*o[a])),i.push([u||0,o[a]*u||0]);return i}function To(n){return n.length<3?go(n):n[0]+_o(n,Lo(n))}function Ro(n){for(var t,e,r,u=-1,i=n.length;++u<i;)t=n[u],e=t[0],r=t[1]-Ra,t[0]=e*Math.cos(r),t[1]=e*Math.sin(r);return n}function Do(n){function t(t){function c(){v.push("M",a(n(m),f),s,l(n(d.reverse()),f),"Z")}for(var h,g,p,v=[],d=[],m=[],y=-1,M=t.length,x=Et(e),b=Et(u),_=e===r?function(){return g}:Et(r),w=u===i?function(){return p}:Et(i);++y<M;)o.call(this,h=t[y],y)?(d.push([g=+x.call(this,h,y),p=+b.call(this,h,y)]),m.push([+_.call(this,h,y),+w.call(this,h,y)])):d.length&&(c(),d=[],m=[]);return d.length&&c(),v.length?v.join(""):null}var e=Ar,r=Ar,u=0,i=Nr,o=Ne,a=go,c=a.key,l=a,s="L",f=.7;return t.x=function(n){return arguments.length?(e=r=n,t):r},t.x0=function(n){return arguments.length?(e=n,t):e},t.x1=function(n){return arguments.length?(r=n,t):r
},t.y=function(n){return arguments.length?(u=i=n,t):i},t.y0=function(n){return arguments.length?(u=n,t):u},t.y1=function(n){return arguments.length?(i=n,t):i},t.defined=function(n){return arguments.length?(o=n,t):o},t.interpolate=function(n){return arguments.length?(c="function"==typeof n?a=n:(a=El.get(n)||go).key,l=a.reverse||a,s=a.closed?"M":"L",t):c},t.tension=function(n){return arguments.length?(f=n,t):f},t}function Po(n){return n.radius}function Uo(n){return[n.x,n.y]}function jo(n){return function(){var t=n.apply(this,arguments),e=t[0],r=t[1]-Ra;return[e*Math.cos(r),e*Math.sin(r)]}}function Fo(){return 64}function Ho(){return"circle"}function Oo(n){var t=Math.sqrt(n/qa);return"M0,"+t+"A"+t+","+t+" 0 1,1 0,"+-t+"A"+t+","+t+" 0 1,1 0,"+t+"Z"}function Io(n){return function(){var t,e;(t=this[n])&&(e=t[t.active])&&(--t.count?delete t[t.active]:delete this[n],t.active+=.5,e.event&&e.event.interrupt.call(this,this.__data__,e.index))}}function Yo(n,t,e){return ya(n,Pl),n.namespace=t,n.id=e,n}function Zo(n,t,e,r){var u=n.id,i=n.namespace;return Y(n,"function"==typeof e?function(n,o,a){n[i][u].tween.set(t,r(e.call(n,n.__data__,o,a)))}:(e=r(e),function(n){n[i][u].tween.set(t,e)}))}function Vo(n){return null==n&&(n=""),function(){this.textContent=n}}function Xo(n){return null==n?"__transition__":"__transition_"+n+"__"}function $o(n,t,e,r,u){var i=n[e]||(n[e]={active:0,count:0}),o=i[r];if(!o){var a=u.time;o=i[r]={tween:new l,time:a,delay:u.delay,duration:u.duration,ease:u.ease,index:t},u=null,++i.count,ta.timer(function(u){function c(e){if(i.active>r)return s();var u=i[i.active];u&&(--i.count,delete i[i.active],u.event&&u.event.interrupt.call(n,n.__data__,u.index)),i.active=r,o.event&&o.event.start.call(n,n.__data__,t),o.tween.forEach(function(e,r){(r=r.call(n,n.__data__,t))&&v.push(r)}),h=o.ease,f=o.duration,ta.timer(function(){return p.c=l(e||1)?Ne:l,1},0,a)}function l(e){if(i.active!==r)return 1;for(var u=e/f,a=h(u),c=v.length;c>0;)v[--c].call(n,a);return u>=1?(o.event&&o.event.end.call(n,n.__data__,t),s()):void 0}function s(){return--i.count?delete i[r]:delete n[e],1}var f,h,g=o.delay,p=ec,v=[];return p.t=g+a,u>=g?c(u-g):void(p.c=c)},0,a)}}function Bo(n,t,e){n.attr("transform",function(n){var r=t(n);return"translate("+(isFinite(r)?r:e(n))+",0)"})}function Wo(n,t,e){n.attr("transform",function(n){var r=t(n);return"translate(0,"+(isFinite(r)?r:e(n))+")"})}function Jo(n){return n.toISOString()}function Go(n,t,e){function r(t){return n(t)}function u(n,e){var r=n[1]-n[0],u=r/e,i=ta.bisect(Vl,u);return i==Vl.length?[t.year,Vi(n.map(function(n){return n/31536e6}),e)[2]]:i?t[u/Vl[i-1]<Vl[i]/u?i-1:i]:[Bl,Vi(n,e)[2]]}return r.invert=function(t){return Ko(n.invert(t))},r.domain=function(t){return arguments.length?(n.domain(t),r):n.domain().map(Ko)},r.nice=function(n,t){function e(e){return!isNaN(e)&&!n.range(e,Ko(+e+1),t).length}var i=r.domain(),o=Pi(i),a=null==n?u(o,10):"number"==typeof n&&u(o,n);return a&&(n=a[0],t=a[1]),r.domain(Fi(i,t>1?{floor:function(t){for(;e(t=n.floor(t));)t=Ko(t-1);return t},ceil:function(t){for(;e(t=n.ceil(t));)t=Ko(+t+1);return t}}:n))},r.ticks=function(n,t){var e=Pi(r.domain()),i=null==n?u(e,10):"number"==typeof n?u(e,n):!n.range&&[{range:n},t];return i&&(n=i[0],t=i[1]),n.range(e[0],Ko(+e[1]+1),1>t?1:t)},r.tickFormat=function(){return e},r.copy=function(){return Go(n.copy(),t,e)},Yi(r,n)}function Ko(n){return new Date(n)}function Qo(n){return JSON.parse(n.responseText)}function na(n){var t=ua.createRange();return t.selectNode(ua.body),t.createContextualFragment(n.responseText)}var ta={version:"3.5.6"},ea=[].slice,ra=function(n){return ea.call(n)},ua=this.document;if(ua)try{ra(ua.documentElement.childNodes)[0].nodeType}catch(ia){ra=function(n){for(var t=n.length,e=new Array(t);t--;)e[t]=n[t];return e}}if(Date.now||(Date.now=function(){return+new Date}),ua)try{ua.createElement("DIV").style.setProperty("opacity",0,"")}catch(oa){var aa=this.Element.prototype,ca=aa.setAttribute,la=aa.setAttributeNS,sa=this.CSSStyleDeclaration.prototype,fa=sa.setProperty;aa.setAttribute=function(n,t){ca.call(this,n,t+"")},aa.setAttributeNS=function(n,t,e){la.call(this,n,t,e+"")},sa.setProperty=function(n,t,e){fa.call(this,n,t+"",e)}}ta.ascending=e,ta.descending=function(n,t){return n>t?-1:t>n?1:t>=n?0:0/0},ta.min=function(n,t){var e,r,u=-1,i=n.length;if(1===arguments.length){for(;++u<i;)if(null!=(r=n[u])&&r>=r){e=r;break}for(;++u<i;)null!=(r=n[u])&&e>r&&(e=r)}else{for(;++u<i;)if(null!=(r=t.call(n,n[u],u))&&r>=r){e=r;break}for(;++u<i;)null!=(r=t.call(n,n[u],u))&&e>r&&(e=r)}return e},ta.max=function(n,t){var e,r,u=-1,i=n.length;if(1===arguments.length){for(;++u<i;)if(null!=(r=n[u])&&r>=r){e=r;break}for(;++u<i;)null!=(r=n[u])&&r>e&&(e=r)}else{for(;++u<i;)if(null!=(r=t.call(n,n[u],u))&&r>=r){e=r;break}for(;++u<i;)null!=(r=t.call(n,n[u],u))&&r>e&&(e=r)}return e},ta.extent=function(n,t){var e,r,u,i=-1,o=n.length;if(1===arguments.length){for(;++i<o;)if(null!=(r=n[i])&&r>=r){e=u=r;break}for(;++i<o;)null!=(r=n[i])&&(e>r&&(e=r),r>u&&(u=r))}else{for(;++i<o;)if(null!=(r=t.call(n,n[i],i))&&r>=r){e=u=r;break}for(;++i<o;)null!=(r=t.call(n,n[i],i))&&(e>r&&(e=r),r>u&&(u=r))}return[e,u]},ta.sum=function(n,t){var e,r=0,i=n.length,o=-1;if(1===arguments.length)for(;++o<i;)u(e=+n[o])&&(r+=e);else for(;++o<i;)u(e=+t.call(n,n[o],o))&&(r+=e);return r},ta.mean=function(n,t){var e,i=0,o=n.length,a=-1,c=o;if(1===arguments.length)for(;++a<o;)u(e=r(n[a]))?i+=e:--c;else for(;++a<o;)u(e=r(t.call(n,n[a],a)))?i+=e:--c;return c?i/c:void 0},ta.quantile=function(n,t){var e=(n.length-1)*t+1,r=Math.floor(e),u=+n[r-1],i=e-r;return i?u+i*(n[r]-u):u},ta.median=function(n,t){var i,o=[],a=n.length,c=-1;if(1===arguments.length)for(;++c<a;)u(i=r(n[c]))&&o.push(i);else for(;++c<a;)u(i=r(t.call(n,n[c],c)))&&o.push(i);return o.length?ta.quantile(o.sort(e),.5):void 0},ta.variance=function(n,t){var e,i,o=n.length,a=0,c=0,l=-1,s=0;if(1===arguments.length)for(;++l<o;)u(e=r(n[l]))&&(i=e-a,a+=i/++s,c+=i*(e-a));else for(;++l<o;)u(e=r(t.call(n,n[l],l)))&&(i=e-a,a+=i/++s,c+=i*(e-a));return s>1?c/(s-1):void 0},ta.deviation=function(){var n=ta.variance.apply(this,arguments);return n?Math.sqrt(n):n};var ha=i(e);ta.bisectLeft=ha.left,ta.bisect=ta.bisectRight=ha.right,ta.bisector=function(n){return i(1===n.length?function(t,r){return e(n(t),r)}:n)},ta.shuffle=function(n,t,e){(i=arguments.length)<3&&(e=n.length,2>i&&(t=0));for(var r,u,i=e-t;i;)u=Math.random()*i--|0,r=n[i+t],n[i+t]=n[u+t],n[u+t]=r;return n},ta.permute=function(n,t){for(var e=t.length,r=new Array(e);e--;)r[e]=n[t[e]];return r},ta.pairs=function(n){for(var t,e=0,r=n.length-1,u=n[0],i=new Array(0>r?0:r);r>e;)i[e]=[t=u,u=n[++e]];return i},ta.zip=function(){if(!(r=arguments.length))return[];for(var n=-1,t=ta.min(arguments,o),e=new Array(t);++n<t;)for(var r,u=-1,i=e[n]=new Array(r);++u<r;)i[u]=arguments[u][n];return e},ta.transpose=function(n){return ta.zip.apply(ta,n)},ta.keys=function(n){var t=[];for(var e in n)t.push(e);return t},ta.values=function(n){var t=[];for(var e in n)t.push(n[e]);return t},ta.entries=function(n){var t=[];for(var e in n)t.push({key:e,value:n[e]});return t},ta.merge=function(n){for(var t,e,r,u=n.length,i=-1,o=0;++i<u;)o+=n[i].length;for(e=new Array(o);--u>=0;)for(r=n[u],t=r.length;--t>=0;)e[--o]=r[t];return e};var ga=Math.abs;ta.range=function(n,t,e){if(arguments.length<3&&(e=1,arguments.length<2&&(t=n,n=0)),(t-n)/e===1/0)throw new Error("infinite range");var r,u=[],i=a(ga(e)),o=-1;if(n*=i,t*=i,e*=i,0>e)for(;(r=n+e*++o)>t;)u.push(r/i);else for(;(r=n+e*++o)<t;)u.push(r/i);return u},ta.map=function(n,t){var e=new l;if(n instanceof l)n.forEach(function(n,t){e.set(n,t)});else if(Array.isArray(n)){var r,u=-1,i=n.length;if(1===arguments.length)for(;++u<i;)e.set(u,n[u]);else for(;++u<i;)e.set(t.call(n,r=n[u],u),r)}else for(var o in n)e.set(o,n[o]);return e};var pa="__proto__",va="\x00";c(l,{has:h,get:function(n){return this._[s(n)]},set:function(n,t){return this._[s(n)]=t},remove:g,keys:p,values:function(){var n=[];for(var t in this._)n.push(this._[t]);return n},entries:function(){var n=[];for(var t in this._)n.push({key:f(t),value:this._[t]});return n},size:v,empty:d,forEach:function(n){for(var t in this._)n.call(this,f(t),this._[t])}}),ta.nest=function(){function n(t,o,a){if(a>=i.length)return r?r.call(u,o):e?o.sort(e):o;for(var c,s,f,h,g=-1,p=o.length,v=i[a++],d=new l;++g<p;)(h=d.get(c=v(s=o[g])))?h.push(s):d.set(c,[s]);return t?(s=t(),f=function(e,r){s.set(e,n(t,r,a))}):(s={},f=function(e,r){s[e]=n(t,r,a)}),d.forEach(f),s}function t(n,e){if(e>=i.length)return n;var r=[],u=o[e++];return n.forEach(function(n,u){r.push({key:n,values:t(u,e)})}),u?r.sort(function(n,t){return u(n.key,t.key)}):r}var e,r,u={},i=[],o=[];return u.map=function(t,e){return n(e,t,0)},u.entries=function(e){return t(n(ta.map,e,0),0)},u.key=function(n){return i.push(n),u},u.sortKeys=function(n){return o[i.length-1]=n,u},u.sortValues=function(n){return e=n,u},u.rollup=function(n){return r=n,u},u},ta.set=function(n){var t=new m;if(n)for(var e=0,r=n.length;r>e;++e)t.add(n[e]);return t},c(m,{has:h,add:function(n){return this._[s(n+="")]=!0,n},remove:g,values:p,size:v,empty:d,forEach:function(n){for(var t in this._)n.call(this,f(t))}}),ta.behavior={},ta.rebind=function(n,t){for(var e,r=1,u=arguments.length;++r<u;)n[e=arguments[r]]=M(n,t,t[e]);return n};var da=["webkit","ms","moz","Moz","o","O"];ta.dispatch=function(){for(var n=new _,t=-1,e=arguments.length;++t<e;)n[arguments[t]]=w(n);return n},_.prototype.on=function(n,t){var e=n.indexOf("."),r="";if(e>=0&&(r=n.slice(e+1),n=n.slice(0,e)),n)return arguments.length<2?this[n].on(r):this[n].on(r,t);if(2===arguments.length){if(null==t)for(n in this)this.hasOwnProperty(n)&&this[n].on(r,null);return this}},ta.event=null,ta.requote=function(n){return n.replace(ma,"\\$&")};var ma=/[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g,ya={}.__proto__?function(n,t){n.__proto__=t}:function(n,t){for(var e in t)n[e]=t[e]},Ma=function(n,t){return t.querySelector(n)},xa=function(n,t){return t.querySelectorAll(n)},ba=function(n,t){var e=n.matches||n[x(n,"matchesSelector")];return(ba=function(n,t){return e.call(n,t)})(n,t)};"function"==typeof Sizzle&&(Ma=function(n,t){return Sizzle(n,t)[0]||null},xa=Sizzle,ba=Sizzle.matchesSelector),ta.selection=function(){return ta.select(ua.documentElement)};var _a=ta.selection.prototype=[];_a.select=function(n){var t,e,r,u,i=[];n=N(n);for(var o=-1,a=this.length;++o<a;){i.push(t=[]),t.parentNode=(r=this[o]).parentNode;for(var c=-1,l=r.length;++c<l;)(u=r[c])?(t.push(e=n.call(u,u.__data__,c,o)),e&&"__data__"in u&&(e.__data__=u.__data__)):t.push(null)}return A(i)},_a.selectAll=function(n){var t,e,r=[];n=C(n);for(var u=-1,i=this.length;++u<i;)for(var o=this[u],a=-1,c=o.length;++a<c;)(e=o[a])&&(r.push(t=ra(n.call(e,e.__data__,a,u))),t.parentNode=e);return A(r)};var wa={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};ta.ns={prefix:wa,qualify:function(n){var t=n.indexOf(":"),e=n;return t>=0&&(e=n.slice(0,t),n=n.slice(t+1)),wa.hasOwnProperty(e)?{space:wa[e],local:n}:n}},_a.attr=function(n,t){if(arguments.length<2){if("string"==typeof n){var e=this.node();return n=ta.ns.qualify(n),n.local?e.getAttributeNS(n.space,n.local):e.getAttribute(n)}for(t in n)this.each(z(t,n[t]));return this}return this.each(z(n,t))},_a.classed=function(n,t){if(arguments.length<2){if("string"==typeof n){var e=this.node(),r=(n=T(n)).length,u=-1;if(t=e.classList){for(;++u<r;)if(!t.contains(n[u]))return!1}else for(t=e.getAttribute("class");++u<r;)if(!L(n[u]).test(t))return!1;return!0}for(t in n)this.each(R(t,n[t]));return this}return this.each(R(n,t))},_a.style=function(n,e,r){var u=arguments.length;if(3>u){if("string"!=typeof n){2>u&&(e="");for(r in n)this.each(P(r,n[r],e));return this}if(2>u){var i=this.node();return t(i).getComputedStyle(i,null).getPropertyValue(n)}r=""}return this.each(P(n,e,r))},_a.property=function(n,t){if(arguments.length<2){if("string"==typeof n)return this.node()[n];for(t in n)this.each(U(t,n[t]));return this}return this.each(U(n,t))},_a.text=function(n){return arguments.length?this.each("function"==typeof n?function(){var t=n.apply(this,arguments);this.textContent=null==t?"":t}:null==n?function(){this.textContent=""}:function(){this.textContent=n}):this.node().textContent},_a.html=function(n){return arguments.length?this.each("function"==typeof n?function(){var t=n.apply(this,arguments);this.innerHTML=null==t?"":t}:null==n?function(){this.innerHTML=""}:function(){this.innerHTML=n}):this.node().innerHTML},_a.append=function(n){return n=j(n),this.select(function(){return this.appendChild(n.apply(this,arguments))})},_a.insert=function(n,t){return n=j(n),t=N(t),this.select(function(){return this.insertBefore(n.apply(this,arguments),t.apply(this,arguments)||null)})},_a.remove=function(){return this.each(F)},_a.data=function(n,t){function e(n,e){var r,u,i,o=n.length,f=e.length,h=Math.min(o,f),g=new Array(f),p=new Array(f),v=new Array(o);if(t){var d,m=new l,y=new Array(o);for(r=-1;++r<o;)m.has(d=t.call(u=n[r],u.__data__,r))?v[r]=u:m.set(d,u),y[r]=d;for(r=-1;++r<f;)(u=m.get(d=t.call(e,i=e[r],r)))?u!==!0&&(g[r]=u,u.__data__=i):p[r]=H(i),m.set(d,!0);for(r=-1;++r<o;)m.get(y[r])!==!0&&(v[r]=n[r])}else{for(r=-1;++r<h;)u=n[r],i=e[r],u?(u.__data__=i,g[r]=u):p[r]=H(i);for(;f>r;++r)p[r]=H(e[r]);for(;o>r;++r)v[r]=n[r]}p.update=g,p.parentNode=g.parentNode=v.parentNode=n.parentNode,a.push(p),c.push(g),s.push(v)}var r,u,i=-1,o=this.length;if(!arguments.length){for(n=new Array(o=(r=this[0]).length);++i<o;)(u=r[i])&&(n[i]=u.__data__);return n}var a=Z([]),c=A([]),s=A([]);if("function"==typeof n)for(;++i<o;)e(r=this[i],n.call(r,r.parentNode.__data__,i));else for(;++i<o;)e(r=this[i],n);return c.enter=function(){return a},c.exit=function(){return s},c},_a.datum=function(n){return arguments.length?this.property("__data__",n):this.property("__data__")},_a.filter=function(n){var t,e,r,u=[];"function"!=typeof n&&(n=O(n));for(var i=0,o=this.length;o>i;i++){u.push(t=[]),t.parentNode=(e=this[i]).parentNode;for(var a=0,c=e.length;c>a;a++)(r=e[a])&&n.call(r,r.__data__,a,i)&&t.push(r)}return A(u)},_a.order=function(){for(var n=-1,t=this.length;++n<t;)for(var e,r=this[n],u=r.length-1,i=r[u];--u>=0;)(e=r[u])&&(i&&i!==e.nextSibling&&i.parentNode.insertBefore(e,i),i=e);return this},_a.sort=function(n){n=I.apply(this,arguments);for(var t=-1,e=this.length;++t<e;)this[t].sort(n);return this.order()},_a.each=function(n){return Y(this,function(t,e,r){n.call(t,t.__data__,e,r)})},_a.call=function(n){var t=ra(arguments);return n.apply(t[0]=this,t),this},_a.empty=function(){return!this.node()},_a.node=function(){for(var n=0,t=this.length;t>n;n++)for(var e=this[n],r=0,u=e.length;u>r;r++){var i=e[r];if(i)return i}return null},_a.size=function(){var n=0;return Y(this,function(){++n}),n};var Sa=[];ta.selection.enter=Z,ta.selection.enter.prototype=Sa,Sa.append=_a.append,Sa.empty=_a.empty,Sa.node=_a.node,Sa.call=_a.call,Sa.size=_a.size,Sa.select=function(n){for(var t,e,r,u,i,o=[],a=-1,c=this.length;++a<c;){r=(u=this[a]).update,o.push(t=[]),t.parentNode=u.parentNode;for(var l=-1,s=u.length;++l<s;)(i=u[l])?(t.push(r[l]=e=n.call(u.parentNode,i.__data__,l,a)),e.__data__=i.__data__):t.push(null)}return A(o)},Sa.insert=function(n,t){return arguments.length<2&&(t=V(this)),_a.insert.call(this,n,t)},ta.select=function(t){var e;return"string"==typeof t?(e=[Ma(t,ua)],e.parentNode=ua.documentElement):(e=[t],e.parentNode=n(t)),A([e])},ta.selectAll=function(n){var t;return"string"==typeof n?(t=ra(xa(n,ua)),t.parentNode=ua.documentElement):(t=n,t.parentNode=null),A([t])},_a.on=function(n,t,e){var r=arguments.length;if(3>r){if("string"!=typeof n){2>r&&(t=!1);for(e in n)this.each(X(e,n[e],t));return this}if(2>r)return(r=this.node()["__on"+n])&&r._;e=!1}return this.each(X(n,t,e))};var ka=ta.map({mouseenter:"mouseover",mouseleave:"mouseout"});ua&&ka.forEach(function(n){"on"+n in ua&&ka.remove(n)});var Ea,Aa=0;ta.mouse=function(n){return J(n,k())};var Na=this.navigator&&/WebKit/.test(this.navigator.userAgent)?-1:0;ta.touch=function(n,t,e){if(arguments.length<3&&(e=t,t=k().changedTouches),t)for(var r,u=0,i=t.length;i>u;++u)if((r=t[u]).identifier===e)return J(n,r)},ta.behavior.drag=function(){function n(){this.on("mousedown.drag",i).on("touchstart.drag",o)}function e(n,t,e,i,o){return function(){function a(){var n,e,r=t(h,v);r&&(n=r[0]-M[0],e=r[1]-M[1],p|=n|e,M=r,g({type:"drag",x:r[0]+l[0],y:r[1]+l[1],dx:n,dy:e}))}function c(){t(h,v)&&(m.on(i+d,null).on(o+d,null),y(p&&ta.event.target===f),g({type:"dragend"}))}var l,s=this,f=ta.event.target,h=s.parentNode,g=r.of(s,arguments),p=0,v=n(),d=".drag"+(null==v?"":"-"+v),m=ta.select(e(f)).on(i+d,a).on(o+d,c),y=W(f),M=t(h,v);u?(l=u.apply(s,arguments),l=[l.x-M[0],l.y-M[1]]):l=[0,0],g({type:"dragstart"})}}var r=E(n,"drag","dragstart","dragend"),u=null,i=e(b,ta.mouse,t,"mousemove","mouseup"),o=e(G,ta.touch,y,"touchmove","touchend");return n.origin=function(t){return arguments.length?(u=t,n):u},ta.rebind(n,r,"on")},ta.touches=function(n,t){return arguments.length<2&&(t=k().touches),t?ra(t).map(function(t){var e=J(n,t);return e.identifier=t.identifier,e}):[]};var Ca=1e-6,za=Ca*Ca,qa=Math.PI,La=2*qa,Ta=La-Ca,Ra=qa/2,Da=qa/180,Pa=180/qa,Ua=Math.SQRT2,ja=2,Fa=4;ta.interpolateZoom=function(n,t){function e(n){var t=n*y;if(m){var e=rt(v),o=i/(ja*h)*(e*ut(Ua*t+v)-et(v));return[r+o*l,u+o*s,i*e/rt(Ua*t+v)]}return[r+n*l,u+n*s,i*Math.exp(Ua*t)]}var r=n[0],u=n[1],i=n[2],o=t[0],a=t[1],c=t[2],l=o-r,s=a-u,f=l*l+s*s,h=Math.sqrt(f),g=(c*c-i*i+Fa*f)/(2*i*ja*h),p=(c*c-i*i-Fa*f)/(2*c*ja*h),v=Math.log(Math.sqrt(g*g+1)-g),d=Math.log(Math.sqrt(p*p+1)-p),m=d-v,y=(m||Math.log(c/i))/Ua;return e.duration=1e3*y,e},ta.behavior.zoom=function(){function n(n){n.on(q,f).on(Oa+".zoom",g).on("dblclick.zoom",p).on(R,h)}function e(n){return[(n[0]-k.x)/k.k,(n[1]-k.y)/k.k]}function r(n){return[n[0]*k.k+k.x,n[1]*k.k+k.y]}function u(n){k.k=Math.max(N[0],Math.min(N[1],n))}function i(n,t){t=r(t),k.x+=n[0]-t[0],k.y+=n[1]-t[1]}function o(t,e,r,o){t.__chart__={x:k.x,y:k.y,k:k.k},u(Math.pow(2,o)),i(d=e,r),t=ta.select(t),C>0&&(t=t.transition().duration(C)),t.call(n.event)}function a(){b&&b.domain(x.range().map(function(n){return(n-k.x)/k.k}).map(x.invert)),w&&w.domain(_.range().map(function(n){return(n-k.y)/k.k}).map(_.invert))}function c(n){z++||n({type:"zoomstart"})}function l(n){a(),n({type:"zoom",scale:k.k,translate:[k.x,k.y]})}function s(n){--z||(n({type:"zoomend"}),d=null)}function f(){function n(){f=1,i(ta.mouse(u),g),l(a)}function r(){h.on(L,null).on(T,null),p(f&&ta.event.target===o),s(a)}var u=this,o=ta.event.target,a=D.of(u,arguments),f=0,h=ta.select(t(u)).on(L,n).on(T,r),g=e(ta.mouse(u)),p=W(u);Dl.call(u),c(a)}function h(){function n(){var n=ta.touches(p);return g=k.k,n.forEach(function(n){n.identifier in d&&(d[n.identifier]=e(n))}),n}function t(){var t=ta.event.target;ta.select(t).on(x,r).on(b,a),_.push(t);for(var e=ta.event.changedTouches,u=0,i=e.length;i>u;++u)d[e[u].identifier]=null;var c=n(),l=Date.now();if(1===c.length){if(500>l-M){var s=c[0];o(p,s,d[s.identifier],Math.floor(Math.log(k.k)/Math.LN2)+1),S()}M=l}else if(c.length>1){var s=c[0],f=c[1],h=s[0]-f[0],g=s[1]-f[1];m=h*h+g*g}}function r(){var n,t,e,r,o=ta.touches(p);Dl.call(p);for(var a=0,c=o.length;c>a;++a,r=null)if(e=o[a],r=d[e.identifier]){if(t)break;n=e,t=r}if(r){var s=(s=e[0]-n[0])*s+(s=e[1]-n[1])*s,f=m&&Math.sqrt(s/m);n=[(n[0]+e[0])/2,(n[1]+e[1])/2],t=[(t[0]+r[0])/2,(t[1]+r[1])/2],u(f*g)}M=null,i(n,t),l(v)}function a(){if(ta.event.touches.length){for(var t=ta.event.changedTouches,e=0,r=t.length;r>e;++e)delete d[t[e].identifier];for(var u in d)return void n()}ta.selectAll(_).on(y,null),w.on(q,f).on(R,h),E(),s(v)}var g,p=this,v=D.of(p,arguments),d={},m=0,y=".zoom-"+ta.event.changedTouches[0].identifier,x="touchmove"+y,b="touchend"+y,_=[],w=ta.select(p),E=W(p);t(),c(v),w.on(q,null).on(R,t)}function g(){var n=D.of(this,arguments);y?clearTimeout(y):(Dl.call(this),v=e(d=m||ta.mouse(this)),c(n)),y=setTimeout(function(){y=null,s(n)},50),S(),u(Math.pow(2,.002*Ha())*k.k),i(d,v),l(n)}function p(){var n=ta.mouse(this),t=Math.log(k.k)/Math.LN2;o(this,n,e(n),ta.event.shiftKey?Math.ceil(t)-1:Math.floor(t)+1)}var v,d,m,y,M,x,b,_,w,k={x:0,y:0,k:1},A=[960,500],N=Ia,C=250,z=0,q="mousedown.zoom",L="mousemove.zoom",T="mouseup.zoom",R="touchstart.zoom",D=E(n,"zoomstart","zoom","zoomend");return Oa||(Oa="onwheel"in ua?(Ha=function(){return-ta.event.deltaY*(ta.event.deltaMode?120:1)},"wheel"):"onmousewheel"in ua?(Ha=function(){return ta.event.wheelDelta},"mousewheel"):(Ha=function(){return-ta.event.detail},"MozMousePixelScroll")),n.event=function(n){n.each(function(){var n=D.of(this,arguments),t=k;Tl?ta.select(this).transition().each("start.zoom",function(){k=this.__chart__||{x:0,y:0,k:1},c(n)}).tween("zoom:zoom",function(){var e=A[0],r=A[1],u=d?d[0]:e/2,i=d?d[1]:r/2,o=ta.interpolateZoom([(u-k.x)/k.k,(i-k.y)/k.k,e/k.k],[(u-t.x)/t.k,(i-t.y)/t.k,e/t.k]);return function(t){var r=o(t),a=e/r[2];this.__chart__=k={x:u-r[0]*a,y:i-r[1]*a,k:a},l(n)}}).each("interrupt.zoom",function(){s(n)}).each("end.zoom",function(){s(n)}):(this.__chart__=k,c(n),l(n),s(n))})},n.translate=function(t){return arguments.length?(k={x:+t[0],y:+t[1],k:k.k},a(),n):[k.x,k.y]},n.scale=function(t){return arguments.length?(k={x:k.x,y:k.y,k:+t},a(),n):k.k},n.scaleExtent=function(t){return arguments.length?(N=null==t?Ia:[+t[0],+t[1]],n):N},n.center=function(t){return arguments.length?(m=t&&[+t[0],+t[1]],n):m},n.size=function(t){return arguments.length?(A=t&&[+t[0],+t[1]],n):A},n.duration=function(t){return arguments.length?(C=+t,n):C},n.x=function(t){return arguments.length?(b=t,x=t.copy(),k={x:0,y:0,k:1},n):b},n.y=function(t){return arguments.length?(w=t,_=t.copy(),k={x:0,y:0,k:1},n):w},ta.rebind(n,D,"on")};var Ha,Oa,Ia=[0,1/0];ta.color=ot,ot.prototype.toString=function(){return this.rgb()+""},ta.hsl=at;var Ya=at.prototype=new ot;Ya.brighter=function(n){return n=Math.pow(.7,arguments.length?n:1),new at(this.h,this.s,this.l/n)},Ya.darker=function(n){return n=Math.pow(.7,arguments.length?n:1),new at(this.h,this.s,n*this.l)},Ya.rgb=function(){return ct(this.h,this.s,this.l)},ta.hcl=lt;var Za=lt.prototype=new ot;Za.brighter=function(n){return new lt(this.h,this.c,Math.min(100,this.l+Va*(arguments.length?n:1)))},Za.darker=function(n){return new lt(this.h,this.c,Math.max(0,this.l-Va*(arguments.length?n:1)))},Za.rgb=function(){return st(this.h,this.c,this.l).rgb()},ta.lab=ft;var Va=18,Xa=.95047,$a=1,Ba=1.08883,Wa=ft.prototype=new ot;Wa.brighter=function(n){return new ft(Math.min(100,this.l+Va*(arguments.length?n:1)),this.a,this.b)},Wa.darker=function(n){return new ft(Math.max(0,this.l-Va*(arguments.length?n:1)),this.a,this.b)},Wa.rgb=function(){return ht(this.l,this.a,this.b)},ta.rgb=mt;var Ja=mt.prototype=new ot;Ja.brighter=function(n){n=Math.pow(.7,arguments.length?n:1);var t=this.r,e=this.g,r=this.b,u=30;return t||e||r?(t&&u>t&&(t=u),e&&u>e&&(e=u),r&&u>r&&(r=u),new mt(Math.min(255,t/n),Math.min(255,e/n),Math.min(255,r/n))):new mt(u,u,u)},Ja.darker=function(n){return n=Math.pow(.7,arguments.length?n:1),new mt(n*this.r,n*this.g,n*this.b)},Ja.hsl=function(){return _t(this.r,this.g,this.b)},Ja.toString=function(){return"#"+xt(this.r)+xt(this.g)+xt(this.b)};var Ga=ta.map({aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074});Ga.forEach(function(n,t){Ga.set(n,yt(t))}),ta.functor=Et,ta.xhr=At(y),ta.dsv=function(n,t){function e(n,e,i){arguments.length<3&&(i=e,e=null);var o=Nt(n,t,null==e?r:u(e),i);return o.row=function(n){return arguments.length?o.response(null==(e=n)?r:u(n)):e},o}function r(n){return e.parse(n.responseText)}function u(n){return function(t){return e.parse(t.responseText,n)}}function i(t){return t.map(o).join(n)}function o(n){return a.test(n)?'"'+n.replace(/\"/g,'""')+'"':n}var a=new RegExp('["'+n+"\n]"),c=n.charCodeAt(0);return e.parse=function(n,t){var r;return e.parseRows(n,function(n,e){if(r)return r(n,e-1);var u=new Function("d","return {"+n.map(function(n,t){return JSON.stringify(n)+": d["+t+"]"}).join(",")+"}");r=t?function(n,e){return t(u(n),e)}:u})},e.parseRows=function(n,t){function e(){if(s>=l)return o;if(u)return u=!1,i;var t=s;if(34===n.charCodeAt(t)){for(var e=t;e++<l;)if(34===n.charCodeAt(e)){if(34!==n.charCodeAt(e+1))break;++e}s=e+2;var r=n.charCodeAt(e+1);return 13===r?(u=!0,10===n.charCodeAt(e+2)&&++s):10===r&&(u=!0),n.slice(t+1,e).replace(/""/g,'"')}for(;l>s;){var r=n.charCodeAt(s++),a=1;if(10===r)u=!0;else if(13===r)u=!0,10===n.charCodeAt(s)&&(++s,++a);else if(r!==c)continue;return n.slice(t,s-a)}return n.slice(t)}for(var r,u,i={},o={},a=[],l=n.length,s=0,f=0;(r=e())!==o;){for(var h=[];r!==i&&r!==o;)h.push(r),r=e();t&&null==(h=t(h,f++))||a.push(h)}return a},e.format=function(t){if(Array.isArray(t[0]))return e.formatRows(t);var r=new m,u=[];return t.forEach(function(n){for(var t in n)r.has(t)||u.push(r.add(t))}),[u.map(o).join(n)].concat(t.map(function(t){return u.map(function(n){return o(t[n])}).join(n)})).join("\n")},e.formatRows=function(n){return n.map(i).join("\n")},e},ta.csv=ta.dsv(",","text/csv"),ta.tsv=ta.dsv("	","text/tab-separated-values");var Ka,Qa,nc,tc,ec,rc=this[x(this,"requestAnimationFrame")]||function(n){setTimeout(n,17)};ta.timer=function(n,t,e){var r=arguments.length;2>r&&(t=0),3>r&&(e=Date.now());var u=e+t,i={c:n,t:u,f:!1,n:null};Qa?Qa.n=i:Ka=i,Qa=i,nc||(tc=clearTimeout(tc),nc=1,rc(qt))},ta.timer.flush=function(){Lt(),Tt()},ta.round=function(n,t){return t?Math.round(n*(t=Math.pow(10,t)))/t:Math.round(n)};var uc=["y","z","a","f","p","n","\xb5","m","","k","M","G","T","P","E","Z","Y"].map(Dt);ta.formatPrefix=function(n,t){var e=0;return n&&(0>n&&(n*=-1),t&&(n=ta.round(n,Rt(n,t))),e=1+Math.floor(1e-12+Math.log(n)/Math.LN10),e=Math.max(-24,Math.min(24,3*Math.floor((e-1)/3)))),uc[8+e/3]};var ic=/(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i,oc=ta.map({b:function(n){return n.toString(2)},c:function(n){return String.fromCharCode(n)},o:function(n){return n.toString(8)},x:function(n){return n.toString(16)},X:function(n){return n.toString(16).toUpperCase()},g:function(n,t){return n.toPrecision(t)},e:function(n,t){return n.toExponential(t)},f:function(n,t){return n.toFixed(t)},r:function(n,t){return(n=ta.round(n,Rt(n,t))).toFixed(Math.max(0,Math.min(20,Rt(n*(1+1e-15),t))))}}),ac=ta.time={},cc=Date;jt.prototype={getDate:function(){return this._.getUTCDate()},getDay:function(){return this._.getUTCDay()},getFullYear:function(){return this._.getUTCFullYear()},getHours:function(){return this._.getUTCHours()},getMilliseconds:function(){return this._.getUTCMilliseconds()},getMinutes:function(){return this._.getUTCMinutes()},getMonth:function(){return this._.getUTCMonth()},getSeconds:function(){return this._.getUTCSeconds()},getTime:function(){return this._.getTime()},getTimezoneOffset:function(){return 0},valueOf:function(){return this._.valueOf()},setDate:function(){lc.setUTCDate.apply(this._,arguments)},setDay:function(){lc.setUTCDay.apply(this._,arguments)},setFullYear:function(){lc.setUTCFullYear.apply(this._,arguments)},setHours:function(){lc.setUTCHours.apply(this._,arguments)},setMilliseconds:function(){lc.setUTCMilliseconds.apply(this._,arguments)},setMinutes:function(){lc.setUTCMinutes.apply(this._,arguments)},setMonth:function(){lc.setUTCMonth.apply(this._,arguments)},setSeconds:function(){lc.setUTCSeconds.apply(this._,arguments)},setTime:function(){lc.setTime.apply(this._,arguments)}};var lc=Date.prototype;ac.year=Ft(function(n){return n=ac.day(n),n.setMonth(0,1),n},function(n,t){n.setFullYear(n.getFullYear()+t)},function(n){return n.getFullYear()}),ac.years=ac.year.range,ac.years.utc=ac.year.utc.range,ac.day=Ft(function(n){var t=new cc(2e3,0);return t.setFullYear(n.getFullYear(),n.getMonth(),n.getDate()),t},function(n,t){n.setDate(n.getDate()+t)},function(n){return n.getDate()-1}),ac.days=ac.day.range,ac.days.utc=ac.day.utc.range,ac.dayOfYear=function(n){var t=ac.year(n);return Math.floor((n-t-6e4*(n.getTimezoneOffset()-t.getTimezoneOffset()))/864e5)},["sunday","monday","tuesday","wednesday","thursday","friday","saturday"].forEach(function(n,t){t=7-t;var e=ac[n]=Ft(function(n){return(n=ac.day(n)).setDate(n.getDate()-(n.getDay()+t)%7),n},function(n,t){n.setDate(n.getDate()+7*Math.floor(t))},function(n){var e=ac.year(n).getDay();return Math.floor((ac.dayOfYear(n)+(e+t)%7)/7)-(e!==t)});ac[n+"s"]=e.range,ac[n+"s"].utc=e.utc.range,ac[n+"OfYear"]=function(n){var e=ac.year(n).getDay();return Math.floor((ac.dayOfYear(n)+(e+t)%7)/7)}}),ac.week=ac.sunday,ac.weeks=ac.sunday.range,ac.weeks.utc=ac.sunday.utc.range,ac.weekOfYear=ac.sundayOfYear;var sc={"-":"",_:" ",0:"0"},fc=/^\s*\d+/,hc=/^%/;ta.locale=function(n){return{numberFormat:Pt(n),timeFormat:Ot(n)}};var gc=ta.locale({decimal:".",thousands:",",grouping:[3],currency:["$",""],dateTime:"%a %b %e %X %Y",date:"%m/%d/%Y",time:"%H:%M:%S",periods:["AM","PM"],days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],shortDays:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],months:["January","February","March","April","May","June","July","August","September","October","November","December"],shortMonths:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]});ta.format=gc.numberFormat,ta.geo={},ce.prototype={s:0,t:0,add:function(n){le(n,this.t,pc),le(pc.s,this.s,this),this.s?this.t+=pc.t:this.s=pc.t
},reset:function(){this.s=this.t=0},valueOf:function(){return this.s}};var pc=new ce;ta.geo.stream=function(n,t){n&&vc.hasOwnProperty(n.type)?vc[n.type](n,t):se(n,t)};var vc={Feature:function(n,t){se(n.geometry,t)},FeatureCollection:function(n,t){for(var e=n.features,r=-1,u=e.length;++r<u;)se(e[r].geometry,t)}},dc={Sphere:function(n,t){t.sphere()},Point:function(n,t){n=n.coordinates,t.point(n[0],n[1],n[2])},MultiPoint:function(n,t){for(var e=n.coordinates,r=-1,u=e.length;++r<u;)n=e[r],t.point(n[0],n[1],n[2])},LineString:function(n,t){fe(n.coordinates,t,0)},MultiLineString:function(n,t){for(var e=n.coordinates,r=-1,u=e.length;++r<u;)fe(e[r],t,0)},Polygon:function(n,t){he(n.coordinates,t)},MultiPolygon:function(n,t){for(var e=n.coordinates,r=-1,u=e.length;++r<u;)he(e[r],t)},GeometryCollection:function(n,t){for(var e=n.geometries,r=-1,u=e.length;++r<u;)se(e[r],t)}};ta.geo.area=function(n){return mc=0,ta.geo.stream(n,Mc),mc};var mc,yc=new ce,Mc={sphere:function(){mc+=4*qa},point:b,lineStart:b,lineEnd:b,polygonStart:function(){yc.reset(),Mc.lineStart=ge},polygonEnd:function(){var n=2*yc;mc+=0>n?4*qa+n:n,Mc.lineStart=Mc.lineEnd=Mc.point=b}};ta.geo.bounds=function(){function n(n,t){M.push(x=[s=n,h=n]),f>t&&(f=t),t>g&&(g=t)}function t(t,e){var r=pe([t*Da,e*Da]);if(m){var u=de(m,r),i=[u[1],-u[0],0],o=de(i,u);Me(o),o=xe(o);var c=t-p,l=c>0?1:-1,v=o[0]*Pa*l,d=ga(c)>180;if(d^(v>l*p&&l*t>v)){var y=o[1]*Pa;y>g&&(g=y)}else if(v=(v+360)%360-180,d^(v>l*p&&l*t>v)){var y=-o[1]*Pa;f>y&&(f=y)}else f>e&&(f=e),e>g&&(g=e);d?p>t?a(s,t)>a(s,h)&&(h=t):a(t,h)>a(s,h)&&(s=t):h>=s?(s>t&&(s=t),t>h&&(h=t)):t>p?a(s,t)>a(s,h)&&(h=t):a(t,h)>a(s,h)&&(s=t)}else n(t,e);m=r,p=t}function e(){b.point=t}function r(){x[0]=s,x[1]=h,b.point=n,m=null}function u(n,e){if(m){var r=n-p;y+=ga(r)>180?r+(r>0?360:-360):r}else v=n,d=e;Mc.point(n,e),t(n,e)}function i(){Mc.lineStart()}function o(){u(v,d),Mc.lineEnd(),ga(y)>Ca&&(s=-(h=180)),x[0]=s,x[1]=h,m=null}function a(n,t){return(t-=n)<0?t+360:t}function c(n,t){return n[0]-t[0]}function l(n,t){return t[0]<=t[1]?t[0]<=n&&n<=t[1]:n<t[0]||t[1]<n}var s,f,h,g,p,v,d,m,y,M,x,b={point:n,lineStart:e,lineEnd:r,polygonStart:function(){b.point=u,b.lineStart=i,b.lineEnd=o,y=0,Mc.polygonStart()},polygonEnd:function(){Mc.polygonEnd(),b.point=n,b.lineStart=e,b.lineEnd=r,0>yc?(s=-(h=180),f=-(g=90)):y>Ca?g=90:-Ca>y&&(f=-90),x[0]=s,x[1]=h}};return function(n){g=h=-(s=f=1/0),M=[],ta.geo.stream(n,b);var t=M.length;if(t){M.sort(c);for(var e,r=1,u=M[0],i=[u];t>r;++r)e=M[r],l(e[0],u)||l(e[1],u)?(a(u[0],e[1])>a(u[0],u[1])&&(u[1]=e[1]),a(e[0],u[1])>a(u[0],u[1])&&(u[0]=e[0])):i.push(u=e);for(var o,e,p=-1/0,t=i.length-1,r=0,u=i[t];t>=r;u=e,++r)e=i[r],(o=a(u[1],e[0]))>p&&(p=o,s=e[0],h=u[1])}return M=x=null,1/0===s||1/0===f?[[0/0,0/0],[0/0,0/0]]:[[s,f],[h,g]]}}(),ta.geo.centroid=function(n){xc=bc=_c=wc=Sc=kc=Ec=Ac=Nc=Cc=zc=0,ta.geo.stream(n,qc);var t=Nc,e=Cc,r=zc,u=t*t+e*e+r*r;return za>u&&(t=kc,e=Ec,r=Ac,Ca>bc&&(t=_c,e=wc,r=Sc),u=t*t+e*e+r*r,za>u)?[0/0,0/0]:[Math.atan2(e,t)*Pa,tt(r/Math.sqrt(u))*Pa]};var xc,bc,_c,wc,Sc,kc,Ec,Ac,Nc,Cc,zc,qc={sphere:b,point:_e,lineStart:Se,lineEnd:ke,polygonStart:function(){qc.lineStart=Ee},polygonEnd:function(){qc.lineStart=Se}},Lc=Le(Ne,Pe,je,[-qa,-qa/2]),Tc=1e9;ta.geo.clipExtent=function(){var n,t,e,r,u,i,o={stream:function(n){return u&&(u.valid=!1),u=i(n),u.valid=!0,u},extent:function(a){return arguments.length?(i=Ie(n=+a[0][0],t=+a[0][1],e=+a[1][0],r=+a[1][1]),u&&(u.valid=!1,u=null),o):[[n,t],[e,r]]}};return o.extent([[0,0],[960,500]])},(ta.geo.conicEqualArea=function(){return Ye(Ze)}).raw=Ze,ta.geo.albers=function(){return ta.geo.conicEqualArea().rotate([96,0]).center([-.6,38.7]).parallels([29.5,45.5]).scale(1070)},ta.geo.albersUsa=function(){function n(n){var i=n[0],o=n[1];return t=null,e(i,o),t||(r(i,o),t)||u(i,o),t}var t,e,r,u,i=ta.geo.albers(),o=ta.geo.conicEqualArea().rotate([154,0]).center([-2,58.5]).parallels([55,65]),a=ta.geo.conicEqualArea().rotate([157,0]).center([-3,19.9]).parallels([8,18]),c={point:function(n,e){t=[n,e]}};return n.invert=function(n){var t=i.scale(),e=i.translate(),r=(n[0]-e[0])/t,u=(n[1]-e[1])/t;return(u>=.12&&.234>u&&r>=-.425&&-.214>r?o:u>=.166&&.234>u&&r>=-.214&&-.115>r?a:i).invert(n)},n.stream=function(n){var t=i.stream(n),e=o.stream(n),r=a.stream(n);return{point:function(n,u){t.point(n,u),e.point(n,u),r.point(n,u)},sphere:function(){t.sphere(),e.sphere(),r.sphere()},lineStart:function(){t.lineStart(),e.lineStart(),r.lineStart()},lineEnd:function(){t.lineEnd(),e.lineEnd(),r.lineEnd()},polygonStart:function(){t.polygonStart(),e.polygonStart(),r.polygonStart()},polygonEnd:function(){t.polygonEnd(),e.polygonEnd(),r.polygonEnd()}}},n.precision=function(t){return arguments.length?(i.precision(t),o.precision(t),a.precision(t),n):i.precision()},n.scale=function(t){return arguments.length?(i.scale(t),o.scale(.35*t),a.scale(t),n.translate(i.translate())):i.scale()},n.translate=function(t){if(!arguments.length)return i.translate();var l=i.scale(),s=+t[0],f=+t[1];return e=i.translate(t).clipExtent([[s-.455*l,f-.238*l],[s+.455*l,f+.238*l]]).stream(c).point,r=o.translate([s-.307*l,f+.201*l]).clipExtent([[s-.425*l+Ca,f+.12*l+Ca],[s-.214*l-Ca,f+.234*l-Ca]]).stream(c).point,u=a.translate([s-.205*l,f+.212*l]).clipExtent([[s-.214*l+Ca,f+.166*l+Ca],[s-.115*l-Ca,f+.234*l-Ca]]).stream(c).point,n},n.scale(1070)};var Rc,Dc,Pc,Uc,jc,Fc,Hc={point:b,lineStart:b,lineEnd:b,polygonStart:function(){Dc=0,Hc.lineStart=Ve},polygonEnd:function(){Hc.lineStart=Hc.lineEnd=Hc.point=b,Rc+=ga(Dc/2)}},Oc={point:Xe,lineStart:b,lineEnd:b,polygonStart:b,polygonEnd:b},Ic={point:We,lineStart:Je,lineEnd:Ge,polygonStart:function(){Ic.lineStart=Ke},polygonEnd:function(){Ic.point=We,Ic.lineStart=Je,Ic.lineEnd=Ge}};ta.geo.path=function(){function n(n){return n&&("function"==typeof a&&i.pointRadius(+a.apply(this,arguments)),o&&o.valid||(o=u(i)),ta.geo.stream(n,o)),i.result()}function t(){return o=null,n}var e,r,u,i,o,a=4.5;return n.area=function(n){return Rc=0,ta.geo.stream(n,u(Hc)),Rc},n.centroid=function(n){return _c=wc=Sc=kc=Ec=Ac=Nc=Cc=zc=0,ta.geo.stream(n,u(Ic)),zc?[Nc/zc,Cc/zc]:Ac?[kc/Ac,Ec/Ac]:Sc?[_c/Sc,wc/Sc]:[0/0,0/0]},n.bounds=function(n){return jc=Fc=-(Pc=Uc=1/0),ta.geo.stream(n,u(Oc)),[[Pc,Uc],[jc,Fc]]},n.projection=function(n){return arguments.length?(u=(e=n)?n.stream||tr(n):y,t()):e},n.context=function(n){return arguments.length?(i=null==(r=n)?new $e:new Qe(n),"function"!=typeof a&&i.pointRadius(a),t()):r},n.pointRadius=function(t){return arguments.length?(a="function"==typeof t?t:(i.pointRadius(+t),+t),n):a},n.projection(ta.geo.albersUsa()).context(null)},ta.geo.transform=function(n){return{stream:function(t){var e=new er(t);for(var r in n)e[r]=n[r];return e}}},er.prototype={point:function(n,t){this.stream.point(n,t)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}},ta.geo.projection=ur,ta.geo.projectionMutator=ir,(ta.geo.equirectangular=function(){return ur(ar)}).raw=ar.invert=ar,ta.geo.rotation=function(n){function t(t){return t=n(t[0]*Da,t[1]*Da),t[0]*=Pa,t[1]*=Pa,t}return n=lr(n[0]%360*Da,n[1]*Da,n.length>2?n[2]*Da:0),t.invert=function(t){return t=n.invert(t[0]*Da,t[1]*Da),t[0]*=Pa,t[1]*=Pa,t},t},cr.invert=ar,ta.geo.circle=function(){function n(){var n="function"==typeof r?r.apply(this,arguments):r,t=lr(-n[0]*Da,-n[1]*Da,0).invert,u=[];return e(null,null,1,{point:function(n,e){u.push(n=t(n,e)),n[0]*=Pa,n[1]*=Pa}}),{type:"Polygon",coordinates:[u]}}var t,e,r=[0,0],u=6;return n.origin=function(t){return arguments.length?(r=t,n):r},n.angle=function(r){return arguments.length?(e=gr((t=+r)*Da,u*Da),n):t},n.precision=function(r){return arguments.length?(e=gr(t*Da,(u=+r)*Da),n):u},n.angle(90)},ta.geo.distance=function(n,t){var e,r=(t[0]-n[0])*Da,u=n[1]*Da,i=t[1]*Da,o=Math.sin(r),a=Math.cos(r),c=Math.sin(u),l=Math.cos(u),s=Math.sin(i),f=Math.cos(i);return Math.atan2(Math.sqrt((e=f*o)*e+(e=l*s-c*f*a)*e),c*s+l*f*a)},ta.geo.graticule=function(){function n(){return{type:"MultiLineString",coordinates:t()}}function t(){return ta.range(Math.ceil(i/d)*d,u,d).map(h).concat(ta.range(Math.ceil(l/m)*m,c,m).map(g)).concat(ta.range(Math.ceil(r/p)*p,e,p).filter(function(n){return ga(n%d)>Ca}).map(s)).concat(ta.range(Math.ceil(a/v)*v,o,v).filter(function(n){return ga(n%m)>Ca}).map(f))}var e,r,u,i,o,a,c,l,s,f,h,g,p=10,v=p,d=90,m=360,y=2.5;return n.lines=function(){return t().map(function(n){return{type:"LineString",coordinates:n}})},n.outline=function(){return{type:"Polygon",coordinates:[h(i).concat(g(c).slice(1),h(u).reverse().slice(1),g(l).reverse().slice(1))]}},n.extent=function(t){return arguments.length?n.majorExtent(t).minorExtent(t):n.minorExtent()},n.majorExtent=function(t){return arguments.length?(i=+t[0][0],u=+t[1][0],l=+t[0][1],c=+t[1][1],i>u&&(t=i,i=u,u=t),l>c&&(t=l,l=c,c=t),n.precision(y)):[[i,l],[u,c]]},n.minorExtent=function(t){return arguments.length?(r=+t[0][0],e=+t[1][0],a=+t[0][1],o=+t[1][1],r>e&&(t=r,r=e,e=t),a>o&&(t=a,a=o,o=t),n.precision(y)):[[r,a],[e,o]]},n.step=function(t){return arguments.length?n.majorStep(t).minorStep(t):n.minorStep()},n.majorStep=function(t){return arguments.length?(d=+t[0],m=+t[1],n):[d,m]},n.minorStep=function(t){return arguments.length?(p=+t[0],v=+t[1],n):[p,v]},n.precision=function(t){return arguments.length?(y=+t,s=vr(a,o,90),f=dr(r,e,y),h=vr(l,c,90),g=dr(i,u,y),n):y},n.majorExtent([[-180,-90+Ca],[180,90-Ca]]).minorExtent([[-180,-80-Ca],[180,80+Ca]])},ta.geo.greatArc=function(){function n(){return{type:"LineString",coordinates:[t||r.apply(this,arguments),e||u.apply(this,arguments)]}}var t,e,r=mr,u=yr;return n.distance=function(){return ta.geo.distance(t||r.apply(this,arguments),e||u.apply(this,arguments))},n.source=function(e){return arguments.length?(r=e,t="function"==typeof e?null:e,n):r},n.target=function(t){return arguments.length?(u=t,e="function"==typeof t?null:t,n):u},n.precision=function(){return arguments.length?n:0},n},ta.geo.interpolate=function(n,t){return Mr(n[0]*Da,n[1]*Da,t[0]*Da,t[1]*Da)},ta.geo.length=function(n){return Yc=0,ta.geo.stream(n,Zc),Yc};var Yc,Zc={sphere:b,point:b,lineStart:xr,lineEnd:b,polygonStart:b,polygonEnd:b},Vc=br(function(n){return Math.sqrt(2/(1+n))},function(n){return 2*Math.asin(n/2)});(ta.geo.azimuthalEqualArea=function(){return ur(Vc)}).raw=Vc;var Xc=br(function(n){var t=Math.acos(n);return t&&t/Math.sin(t)},y);(ta.geo.azimuthalEquidistant=function(){return ur(Xc)}).raw=Xc,(ta.geo.conicConformal=function(){return Ye(_r)}).raw=_r,(ta.geo.conicEquidistant=function(){return Ye(wr)}).raw=wr;var $c=br(function(n){return 1/n},Math.atan);(ta.geo.gnomonic=function(){return ur($c)}).raw=$c,Sr.invert=function(n,t){return[n,2*Math.atan(Math.exp(t))-Ra]},(ta.geo.mercator=function(){return kr(Sr)}).raw=Sr;var Bc=br(function(){return 1},Math.asin);(ta.geo.orthographic=function(){return ur(Bc)}).raw=Bc;var Wc=br(function(n){return 1/(1+n)},function(n){return 2*Math.atan(n)});(ta.geo.stereographic=function(){return ur(Wc)}).raw=Wc,Er.invert=function(n,t){return[-t,2*Math.atan(Math.exp(n))-Ra]},(ta.geo.transverseMercator=function(){var n=kr(Er),t=n.center,e=n.rotate;return n.center=function(n){return n?t([-n[1],n[0]]):(n=t(),[n[1],-n[0]])},n.rotate=function(n){return n?e([n[0],n[1],n.length>2?n[2]+90:90]):(n=e(),[n[0],n[1],n[2]-90])},e([0,0,90])}).raw=Er,ta.geom={},ta.geom.hull=function(n){function t(n){if(n.length<3)return[];var t,u=Et(e),i=Et(r),o=n.length,a=[],c=[];for(t=0;o>t;t++)a.push([+u.call(this,n[t],t),+i.call(this,n[t],t),t]);for(a.sort(zr),t=0;o>t;t++)c.push([a[t][0],-a[t][1]]);var l=Cr(a),s=Cr(c),f=s[0]===l[0],h=s[s.length-1]===l[l.length-1],g=[];for(t=l.length-1;t>=0;--t)g.push(n[a[l[t]][2]]);for(t=+f;t<s.length-h;++t)g.push(n[a[s[t]][2]]);return g}var e=Ar,r=Nr;return arguments.length?t(n):(t.x=function(n){return arguments.length?(e=n,t):e},t.y=function(n){return arguments.length?(r=n,t):r},t)},ta.geom.polygon=function(n){return ya(n,Jc),n};var Jc=ta.geom.polygon.prototype=[];Jc.area=function(){for(var n,t=-1,e=this.length,r=this[e-1],u=0;++t<e;)n=r,r=this[t],u+=n[1]*r[0]-n[0]*r[1];return.5*u},Jc.centroid=function(n){var t,e,r=-1,u=this.length,i=0,o=0,a=this[u-1];for(arguments.length||(n=-1/(6*this.area()));++r<u;)t=a,a=this[r],e=t[0]*a[1]-a[0]*t[1],i+=(t[0]+a[0])*e,o+=(t[1]+a[1])*e;return[i*n,o*n]},Jc.clip=function(n){for(var t,e,r,u,i,o,a=Tr(n),c=-1,l=this.length-Tr(this),s=this[l-1];++c<l;){for(t=n.slice(),n.length=0,u=this[c],i=t[(r=t.length-a)-1],e=-1;++e<r;)o=t[e],qr(o,s,u)?(qr(i,s,u)||n.push(Lr(i,o,s,u)),n.push(o)):qr(i,s,u)&&n.push(Lr(i,o,s,u)),i=o;a&&n.push(n[0]),s=u}return n};var Gc,Kc,Qc,nl,tl,el=[],rl=[];Or.prototype.prepare=function(){for(var n,t=this.edges,e=t.length;e--;)n=t[e].edge,n.b&&n.a||t.splice(e,1);return t.sort(Yr),t.length},Qr.prototype={start:function(){return this.edge.l===this.site?this.edge.a:this.edge.b},end:function(){return this.edge.l===this.site?this.edge.b:this.edge.a}},nu.prototype={insert:function(n,t){var e,r,u;if(n){if(t.P=n,t.N=n.N,n.N&&(n.N.P=t),n.N=t,n.R){for(n=n.R;n.L;)n=n.L;n.L=t}else n.R=t;e=n}else this._?(n=uu(this._),t.P=null,t.N=n,n.P=n.L=t,e=n):(t.P=t.N=null,this._=t,e=null);for(t.L=t.R=null,t.U=e,t.C=!0,n=t;e&&e.C;)r=e.U,e===r.L?(u=r.R,u&&u.C?(e.C=u.C=!1,r.C=!0,n=r):(n===e.R&&(eu(this,e),n=e,e=n.U),e.C=!1,r.C=!0,ru(this,r))):(u=r.L,u&&u.C?(e.C=u.C=!1,r.C=!0,n=r):(n===e.L&&(ru(this,e),n=e,e=n.U),e.C=!1,r.C=!0,eu(this,r))),e=n.U;this._.C=!1},remove:function(n){n.N&&(n.N.P=n.P),n.P&&(n.P.N=n.N),n.N=n.P=null;var t,e,r,u=n.U,i=n.L,o=n.R;if(e=i?o?uu(o):i:o,u?u.L===n?u.L=e:u.R=e:this._=e,i&&o?(r=e.C,e.C=n.C,e.L=i,i.U=e,e!==o?(u=e.U,e.U=n.U,n=e.R,u.L=n,e.R=o,o.U=e):(e.U=u,u=e,n=e.R)):(r=n.C,n=e),n&&(n.U=u),!r){if(n&&n.C)return void(n.C=!1);do{if(n===this._)break;if(n===u.L){if(t=u.R,t.C&&(t.C=!1,u.C=!0,eu(this,u),t=u.R),t.L&&t.L.C||t.R&&t.R.C){t.R&&t.R.C||(t.L.C=!1,t.C=!0,ru(this,t),t=u.R),t.C=u.C,u.C=t.R.C=!1,eu(this,u),n=this._;break}}else if(t=u.L,t.C&&(t.C=!1,u.C=!0,ru(this,u),t=u.L),t.L&&t.L.C||t.R&&t.R.C){t.L&&t.L.C||(t.R.C=!1,t.C=!0,eu(this,t),t=u.L),t.C=u.C,u.C=t.L.C=!1,ru(this,u),n=this._;break}t.C=!0,n=u,u=u.U}while(!n.C);n&&(n.C=!1)}}},ta.geom.voronoi=function(n){function t(n){var t=new Array(n.length),r=a[0][0],u=a[0][1],i=a[1][0],o=a[1][1];return iu(e(n),a).cells.forEach(function(e,a){var c=e.edges,l=e.site,s=t[a]=c.length?c.map(function(n){var t=n.start();return[t.x,t.y]}):l.x>=r&&l.x<=i&&l.y>=u&&l.y<=o?[[r,o],[i,o],[i,u],[r,u]]:[];s.point=n[a]}),t}function e(n){return n.map(function(n,t){return{x:Math.round(i(n,t)/Ca)*Ca,y:Math.round(o(n,t)/Ca)*Ca,i:t}})}var r=Ar,u=Nr,i=r,o=u,a=ul;return n?t(n):(t.links=function(n){return iu(e(n)).edges.filter(function(n){return n.l&&n.r}).map(function(t){return{source:n[t.l.i],target:n[t.r.i]}})},t.triangles=function(n){var t=[];return iu(e(n)).cells.forEach(function(e,r){for(var u,i,o=e.site,a=e.edges.sort(Yr),c=-1,l=a.length,s=a[l-1].edge,f=s.l===o?s.r:s.l;++c<l;)u=s,i=f,s=a[c].edge,f=s.l===o?s.r:s.l,r<i.i&&r<f.i&&au(o,i,f)<0&&t.push([n[r],n[i.i],n[f.i]])}),t},t.x=function(n){return arguments.length?(i=Et(r=n),t):r},t.y=function(n){return arguments.length?(o=Et(u=n),t):u},t.clipExtent=function(n){return arguments.length?(a=null==n?ul:n,t):a===ul?null:a},t.size=function(n){return arguments.length?t.clipExtent(n&&[[0,0],n]):a===ul?null:a&&a[1]},t)};var ul=[[-1e6,-1e6],[1e6,1e6]];ta.geom.delaunay=function(n){return ta.geom.voronoi().triangles(n)},ta.geom.quadtree=function(n,t,e,r,u){function i(n){function i(n,t,e,r,u,i,o,a){if(!isNaN(e)&&!isNaN(r))if(n.leaf){var c=n.x,s=n.y;if(null!=c)if(ga(c-e)+ga(s-r)<.01)l(n,t,e,r,u,i,o,a);else{var f=n.point;n.x=n.y=n.point=null,l(n,f,c,s,u,i,o,a),l(n,t,e,r,u,i,o,a)}else n.x=e,n.y=r,n.point=t}else l(n,t,e,r,u,i,o,a)}function l(n,t,e,r,u,o,a,c){var l=.5*(u+a),s=.5*(o+c),f=e>=l,h=r>=s,g=h<<1|f;n.leaf=!1,n=n.nodes[g]||(n.nodes[g]=su()),f?u=l:a=l,h?o=s:c=s,i(n,t,e,r,u,o,a,c)}var s,f,h,g,p,v,d,m,y,M=Et(a),x=Et(c);if(null!=t)v=t,d=e,m=r,y=u;else if(m=y=-(v=d=1/0),f=[],h=[],p=n.length,o)for(g=0;p>g;++g)s=n[g],s.x<v&&(v=s.x),s.y<d&&(d=s.y),s.x>m&&(m=s.x),s.y>y&&(y=s.y),f.push(s.x),h.push(s.y);else for(g=0;p>g;++g){var b=+M(s=n[g],g),_=+x(s,g);v>b&&(v=b),d>_&&(d=_),b>m&&(m=b),_>y&&(y=_),f.push(b),h.push(_)}var w=m-v,S=y-d;w>S?y=d+w:m=v+S;var k=su();if(k.add=function(n){i(k,n,+M(n,++g),+x(n,g),v,d,m,y)},k.visit=function(n){fu(n,k,v,d,m,y)},k.find=function(n){return hu(k,n[0],n[1],v,d,m,y)},g=-1,null==t){for(;++g<p;)i(k,n[g],f[g],h[g],v,d,m,y);--g}else n.forEach(k.add);return f=h=n=s=null,k}var o,a=Ar,c=Nr;return(o=arguments.length)?(a=cu,c=lu,3===o&&(u=e,r=t,e=t=0),i(n)):(i.x=function(n){return arguments.length?(a=n,i):a},i.y=function(n){return arguments.length?(c=n,i):c},i.extent=function(n){return arguments.length?(null==n?t=e=r=u=null:(t=+n[0][0],e=+n[0][1],r=+n[1][0],u=+n[1][1]),i):null==t?null:[[t,e],[r,u]]},i.size=function(n){return arguments.length?(null==n?t=e=r=u=null:(t=e=0,r=+n[0],u=+n[1]),i):null==t?null:[r-t,u-e]},i)},ta.interpolateRgb=gu,ta.interpolateObject=pu,ta.interpolateNumber=vu,ta.interpolateString=du;var il=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,ol=new RegExp(il.source,"g");ta.interpolate=mu,ta.interpolators=[function(n,t){var e=typeof t;return("string"===e?Ga.has(t.toLowerCase())||/^(#|rgb\(|hsl\()/i.test(t)?gu:du:t instanceof ot?gu:Array.isArray(t)?yu:"object"===e&&isNaN(t)?pu:vu)(n,t)}],ta.interpolateArray=yu;var al=function(){return y},cl=ta.map({linear:al,poly:ku,quad:function(){return _u},cubic:function(){return wu},sin:function(){return Eu},exp:function(){return Au},circle:function(){return Nu},elastic:Cu,back:zu,bounce:function(){return qu}}),ll=ta.map({"in":y,out:xu,"in-out":bu,"out-in":function(n){return bu(xu(n))}});ta.ease=function(n){var t=n.indexOf("-"),e=t>=0?n.slice(0,t):n,r=t>=0?n.slice(t+1):"in";return e=cl.get(e)||al,r=ll.get(r)||y,Mu(r(e.apply(null,ea.call(arguments,1))))},ta.interpolateHcl=Lu,ta.interpolateHsl=Tu,ta.interpolateLab=Ru,ta.interpolateRound=Du,ta.transform=function(n){var t=ua.createElementNS(ta.ns.prefix.svg,"g");return(ta.transform=function(n){if(null!=n){t.setAttribute("transform",n);var e=t.transform.baseVal.consolidate()}return new Pu(e?e.matrix:sl)})(n)},Pu.prototype.toString=function(){return"translate("+this.translate+")rotate("+this.rotate+")skewX("+this.skew+")scale("+this.scale+")"};var sl={a:1,b:0,c:0,d:1,e:0,f:0};ta.interpolateTransform=Hu,ta.layout={},ta.layout.bundle=function(){return function(n){for(var t=[],e=-1,r=n.length;++e<r;)t.push(Yu(n[e]));return t}},ta.layout.chord=function(){function n(){var n,l,f,h,g,p={},v=[],d=ta.range(i),m=[];for(e=[],r=[],n=0,h=-1;++h<i;){for(l=0,g=-1;++g<i;)l+=u[h][g];v.push(l),m.push(ta.range(i)),n+=l}for(o&&d.sort(function(n,t){return o(v[n],v[t])}),a&&m.forEach(function(n,t){n.sort(function(n,e){return a(u[t][n],u[t][e])})}),n=(La-s*i)/n,l=0,h=-1;++h<i;){for(f=l,g=-1;++g<i;){var y=d[h],M=m[y][g],x=u[y][M],b=l,_=l+=x*n;p[y+"-"+M]={index:y,subindex:M,startAngle:b,endAngle:_,value:x}}r[y]={index:y,startAngle:f,endAngle:l,value:(l-f)/n},l+=s}for(h=-1;++h<i;)for(g=h-1;++g<i;){var w=p[h+"-"+g],S=p[g+"-"+h];(w.value||S.value)&&e.push(w.value<S.value?{source:S,target:w}:{source:w,target:S})}c&&t()}function t(){e.sort(function(n,t){return c((n.source.value+n.target.value)/2,(t.source.value+t.target.value)/2)})}var e,r,u,i,o,a,c,l={},s=0;return l.matrix=function(n){return arguments.length?(i=(u=n)&&u.length,e=r=null,l):u},l.padding=function(n){return arguments.length?(s=n,e=r=null,l):s},l.sortGroups=function(n){return arguments.length?(o=n,e=r=null,l):o},l.sortSubgroups=function(n){return arguments.length?(a=n,e=null,l):a},l.sortChords=function(n){return arguments.length?(c=n,e&&t(),l):c},l.chords=function(){return e||n(),e},l.groups=function(){return r||n(),r},l},ta.layout.force=function(){function n(n){return function(t,e,r,u){if(t.point!==n){var i=t.cx-n.x,o=t.cy-n.y,a=u-e,c=i*i+o*o;if(c>a*a/d){if(p>c){var l=t.charge/c;n.px-=i*l,n.py-=o*l}return!0}if(t.point&&c&&p>c){var l=t.pointCharge/c;n.px-=i*l,n.py-=o*l}}return!t.charge}}function t(n){n.px=ta.event.x,n.py=ta.event.y,a.resume()}var e,r,u,i,o,a={},c=ta.dispatch("start","tick","end"),l=[1,1],s=.9,f=fl,h=hl,g=-30,p=gl,v=.1,d=.64,m=[],M=[];return a.tick=function(){if((r*=.99)<.005)return c.end({type:"end",alpha:r=0}),!0;var t,e,a,f,h,p,d,y,x,b=m.length,_=M.length;for(e=0;_>e;++e)a=M[e],f=a.source,h=a.target,y=h.x-f.x,x=h.y-f.y,(p=y*y+x*x)&&(p=r*i[e]*((p=Math.sqrt(p))-u[e])/p,y*=p,x*=p,h.x-=y*(d=f.weight/(h.weight+f.weight)),h.y-=x*d,f.x+=y*(d=1-d),f.y+=x*d);if((d=r*v)&&(y=l[0]/2,x=l[1]/2,e=-1,d))for(;++e<b;)a=m[e],a.x+=(y-a.x)*d,a.y+=(x-a.y)*d;if(g)for(Ju(t=ta.geom.quadtree(m),r,o),e=-1;++e<b;)(a=m[e]).fixed||t.visit(n(a));for(e=-1;++e<b;)a=m[e],a.fixed?(a.x=a.px,a.y=a.py):(a.x-=(a.px-(a.px=a.x))*s,a.y-=(a.py-(a.py=a.y))*s);c.tick({type:"tick",alpha:r})},a.nodes=function(n){return arguments.length?(m=n,a):m},a.links=function(n){return arguments.length?(M=n,a):M},a.size=function(n){return arguments.length?(l=n,a):l},a.linkDistance=function(n){return arguments.length?(f="function"==typeof n?n:+n,a):f},a.distance=a.linkDistance,a.linkStrength=function(n){return arguments.length?(h="function"==typeof n?n:+n,a):h},a.friction=function(n){return arguments.length?(s=+n,a):s},a.charge=function(n){return arguments.length?(g="function"==typeof n?n:+n,a):g},a.chargeDistance=function(n){return arguments.length?(p=n*n,a):Math.sqrt(p)},a.gravity=function(n){return arguments.length?(v=+n,a):v},a.theta=function(n){return arguments.length?(d=n*n,a):Math.sqrt(d)},a.alpha=function(n){return arguments.length?(n=+n,r?r=n>0?n:0:n>0&&(c.start({type:"start",alpha:r=n}),ta.timer(a.tick)),a):r},a.start=function(){function n(n,r){if(!e){for(e=new Array(c),a=0;c>a;++a)e[a]=[];for(a=0;s>a;++a){var u=M[a];e[u.source.index].push(u.target),e[u.target.index].push(u.source)}}for(var i,o=e[t],a=-1,l=o.length;++a<l;)if(!isNaN(i=o[a][n]))return i;return Math.random()*r}var t,e,r,c=m.length,s=M.length,p=l[0],v=l[1];for(t=0;c>t;++t)(r=m[t]).index=t,r.weight=0;for(t=0;s>t;++t)r=M[t],"number"==typeof r.source&&(r.source=m[r.source]),"number"==typeof r.target&&(r.target=m[r.target]),++r.source.weight,++r.target.weight;for(t=0;c>t;++t)r=m[t],isNaN(r.x)&&(r.x=n("x",p)),isNaN(r.y)&&(r.y=n("y",v)),isNaN(r.px)&&(r.px=r.x),isNaN(r.py)&&(r.py=r.y);if(u=[],"function"==typeof f)for(t=0;s>t;++t)u[t]=+f.call(this,M[t],t);else for(t=0;s>t;++t)u[t]=f;if(i=[],"function"==typeof h)for(t=0;s>t;++t)i[t]=+h.call(this,M[t],t);else for(t=0;s>t;++t)i[t]=h;if(o=[],"function"==typeof g)for(t=0;c>t;++t)o[t]=+g.call(this,m[t],t);else for(t=0;c>t;++t)o[t]=g;return a.resume()},a.resume=function(){return a.alpha(.1)},a.stop=function(){return a.alpha(0)},a.drag=function(){return e||(e=ta.behavior.drag().origin(y).on("dragstart.force",Xu).on("drag.force",t).on("dragend.force",$u)),arguments.length?void this.on("mouseover.force",Bu).on("mouseout.force",Wu).call(e):e},ta.rebind(a,c,"on")};var fl=20,hl=1,gl=1/0;ta.layout.hierarchy=function(){function n(u){var i,o=[u],a=[];for(u.depth=0;null!=(i=o.pop());)if(a.push(i),(l=e.call(n,i,i.depth))&&(c=l.length)){for(var c,l,s;--c>=0;)o.push(s=l[c]),s.parent=i,s.depth=i.depth+1;r&&(i.value=0),i.children=l}else r&&(i.value=+r.call(n,i,i.depth)||0),delete i.children;return Qu(u,function(n){var e,u;t&&(e=n.children)&&e.sort(t),r&&(u=n.parent)&&(u.value+=n.value)}),a}var t=ei,e=ni,r=ti;return n.sort=function(e){return arguments.length?(t=e,n):t},n.children=function(t){return arguments.length?(e=t,n):e},n.value=function(t){return arguments.length?(r=t,n):r},n.revalue=function(t){return r&&(Ku(t,function(n){n.children&&(n.value=0)}),Qu(t,function(t){var e;t.children||(t.value=+r.call(n,t,t.depth)||0),(e=t.parent)&&(e.value+=t.value)})),t},n},ta.layout.partition=function(){function n(t,e,r,u){var i=t.children;if(t.x=e,t.y=t.depth*u,t.dx=r,t.dy=u,i&&(o=i.length)){var o,a,c,l=-1;for(r=t.value?r/t.value:0;++l<o;)n(a=i[l],e,c=a.value*r,u),e+=c}}function t(n){var e=n.children,r=0;if(e&&(u=e.length))for(var u,i=-1;++i<u;)r=Math.max(r,t(e[i]));return 1+r}function e(e,i){var o=r.call(this,e,i);return n(o[0],0,u[0],u[1]/t(o[0])),o}var r=ta.layout.hierarchy(),u=[1,1];return e.size=function(n){return arguments.length?(u=n,e):u},Gu(e,r)},ta.layout.pie=function(){function n(o){var a,c=o.length,l=o.map(function(e,r){return+t.call(n,e,r)}),s=+("function"==typeof r?r.apply(this,arguments):r),f=("function"==typeof u?u.apply(this,arguments):u)-s,h=Math.min(Math.abs(f)/c,+("function"==typeof i?i.apply(this,arguments):i)),g=h*(0>f?-1:1),p=(f-c*g)/ta.sum(l),v=ta.range(c),d=[];return null!=e&&v.sort(e===pl?function(n,t){return l[t]-l[n]}:function(n,t){return e(o[n],o[t])}),v.forEach(function(n){d[n]={data:o[n],value:a=l[n],startAngle:s,endAngle:s+=a*p+g,padAngle:h}}),d}var t=Number,e=pl,r=0,u=La,i=0;return n.value=function(e){return arguments.length?(t=e,n):t},n.sort=function(t){return arguments.length?(e=t,n):e},n.startAngle=function(t){return arguments.length?(r=t,n):r},n.endAngle=function(t){return arguments.length?(u=t,n):u},n.padAngle=function(t){return arguments.length?(i=t,n):i},n};var pl={};ta.layout.stack=function(){function n(a,c){if(!(h=a.length))return a;var l=a.map(function(e,r){return t.call(n,e,r)}),s=l.map(function(t){return t.map(function(t,e){return[i.call(n,t,e),o.call(n,t,e)]})}),f=e.call(n,s,c);l=ta.permute(l,f),s=ta.permute(s,f);var h,g,p,v,d=r.call(n,s,c),m=l[0].length;for(p=0;m>p;++p)for(u.call(n,l[0][p],v=d[p],s[0][p][1]),g=1;h>g;++g)u.call(n,l[g][p],v+=s[g-1][p][1],s[g][p][1]);return a}var t=y,e=ai,r=ci,u=oi,i=ui,o=ii;return n.values=function(e){return arguments.length?(t=e,n):t},n.order=function(t){return arguments.length?(e="function"==typeof t?t:vl.get(t)||ai,n):e},n.offset=function(t){return arguments.length?(r="function"==typeof t?t:dl.get(t)||ci,n):r},n.x=function(t){return arguments.length?(i=t,n):i},n.y=function(t){return arguments.length?(o=t,n):o},n.out=function(t){return arguments.length?(u=t,n):u},n};var vl=ta.map({"inside-out":function(n){var t,e,r=n.length,u=n.map(li),i=n.map(si),o=ta.range(r).sort(function(n,t){return u[n]-u[t]}),a=0,c=0,l=[],s=[];for(t=0;r>t;++t)e=o[t],c>a?(a+=i[e],l.push(e)):(c+=i[e],s.push(e));return s.reverse().concat(l)},reverse:function(n){return ta.range(n.length).reverse()},"default":ai}),dl=ta.map({silhouette:function(n){var t,e,r,u=n.length,i=n[0].length,o=[],a=0,c=[];for(e=0;i>e;++e){for(t=0,r=0;u>t;t++)r+=n[t][e][1];r>a&&(a=r),o.push(r)}for(e=0;i>e;++e)c[e]=(a-o[e])/2;return c},wiggle:function(n){var t,e,r,u,i,o,a,c,l,s=n.length,f=n[0],h=f.length,g=[];for(g[0]=c=l=0,e=1;h>e;++e){for(t=0,u=0;s>t;++t)u+=n[t][e][1];for(t=0,i=0,a=f[e][0]-f[e-1][0];s>t;++t){for(r=0,o=(n[t][e][1]-n[t][e-1][1])/(2*a);t>r;++r)o+=(n[r][e][1]-n[r][e-1][1])/a;i+=o*n[t][e][1]}g[e]=c-=u?i/u*a:0,l>c&&(l=c)}for(e=0;h>e;++e)g[e]-=l;return g},expand:function(n){var t,e,r,u=n.length,i=n[0].length,o=1/u,a=[];for(e=0;i>e;++e){for(t=0,r=0;u>t;t++)r+=n[t][e][1];if(r)for(t=0;u>t;t++)n[t][e][1]/=r;else for(t=0;u>t;t++)n[t][e][1]=o}for(e=0;i>e;++e)a[e]=0;return a},zero:ci});ta.layout.histogram=function(){function n(n,i){for(var o,a,c=[],l=n.map(e,this),s=r.call(this,l,i),f=u.call(this,s,l,i),i=-1,h=l.length,g=f.length-1,p=t?1:1/h;++i<g;)o=c[i]=[],o.dx=f[i+1]-(o.x=f[i]),o.y=0;if(g>0)for(i=-1;++i<h;)a=l[i],a>=s[0]&&a<=s[1]&&(o=c[ta.bisect(f,a,1,g)-1],o.y+=p,o.push(n[i]));return c}var t=!0,e=Number,r=pi,u=hi;return n.value=function(t){return arguments.length?(e=t,n):e},n.range=function(t){return arguments.length?(r=Et(t),n):r},n.bins=function(t){return arguments.length?(u="number"==typeof t?function(n){return gi(n,t)}:Et(t),n):u},n.frequency=function(e){return arguments.length?(t=!!e,n):t},n},ta.layout.pack=function(){function n(n,i){var o=e.call(this,n,i),a=o[0],c=u[0],l=u[1],s=null==t?Math.sqrt:"function"==typeof t?t:function(){return t};if(a.x=a.y=0,Qu(a,function(n){n.r=+s(n.value)}),Qu(a,Mi),r){var f=r*(t?1:Math.max(2*a.r/c,2*a.r/l))/2;Qu(a,function(n){n.r+=f}),Qu(a,Mi),Qu(a,function(n){n.r-=f})}return _i(a,c/2,l/2,t?1:1/Math.max(2*a.r/c,2*a.r/l)),o}var t,e=ta.layout.hierarchy().sort(vi),r=0,u=[1,1];return n.size=function(t){return arguments.length?(u=t,n):u},n.radius=function(e){return arguments.length?(t=null==e||"function"==typeof e?e:+e,n):t},n.padding=function(t){return arguments.length?(r=+t,n):r},Gu(n,e)},ta.layout.tree=function(){function n(n,u){var s=o.call(this,n,u),f=s[0],h=t(f);if(Qu(h,e),h.parent.m=-h.z,Ku(h,r),l)Ku(f,i);else{var g=f,p=f,v=f;Ku(f,function(n){n.x<g.x&&(g=n),n.x>p.x&&(p=n),n.depth>v.depth&&(v=n)});var d=a(g,p)/2-g.x,m=c[0]/(p.x+a(p,g)/2+d),y=c[1]/(v.depth||1);Ku(f,function(n){n.x=(n.x+d)*m,n.y=n.depth*y})}return s}function t(n){for(var t,e={A:null,children:[n]},r=[e];null!=(t=r.pop());)for(var u,i=t.children,o=0,a=i.length;a>o;++o)r.push((i[o]=u={_:i[o],parent:t,children:(u=i[o].children)&&u.slice()||[],A:null,a:null,z:0,m:0,c:0,s:0,t:null,i:o}).a=u);return e.children[0]}function e(n){var t=n.children,e=n.parent.children,r=n.i?e[n.i-1]:null;if(t.length){Ni(n);var i=(t[0].z+t[t.length-1].z)/2;r?(n.z=r.z+a(n._,r._),n.m=n.z-i):n.z=i}else r&&(n.z=r.z+a(n._,r._));n.parent.A=u(n,r,n.parent.A||e[0])}function r(n){n._.x=n.z+n.parent.m,n.m+=n.parent.m}function u(n,t,e){if(t){for(var r,u=n,i=n,o=t,c=u.parent.children[0],l=u.m,s=i.m,f=o.m,h=c.m;o=Ei(o),u=ki(u),o&&u;)c=ki(c),i=Ei(i),i.a=n,r=o.z+f-u.z-l+a(o._,u._),r>0&&(Ai(Ci(o,n,e),n,r),l+=r,s+=r),f+=o.m,l+=u.m,h+=c.m,s+=i.m;o&&!Ei(i)&&(i.t=o,i.m+=f-s),u&&!ki(c)&&(c.t=u,c.m+=l-h,e=n)}return e}function i(n){n.x*=c[0],n.y=n.depth*c[1]}var o=ta.layout.hierarchy().sort(null).value(null),a=Si,c=[1,1],l=null;return n.separation=function(t){return arguments.length?(a=t,n):a},n.size=function(t){return arguments.length?(l=null==(c=t)?i:null,n):l?null:c},n.nodeSize=function(t){return arguments.length?(l=null==(c=t)?null:i,n):l?c:null},Gu(n,o)},ta.layout.cluster=function(){function n(n,i){var o,a=t.call(this,n,i),c=a[0],l=0;Qu(c,function(n){var t=n.children;t&&t.length?(n.x=qi(t),n.y=zi(t)):(n.x=o?l+=e(n,o):0,n.y=0,o=n)});var s=Li(c),f=Ti(c),h=s.x-e(s,f)/2,g=f.x+e(f,s)/2;return Qu(c,u?function(n){n.x=(n.x-c.x)*r[0],n.y=(c.y-n.y)*r[1]}:function(n){n.x=(n.x-h)/(g-h)*r[0],n.y=(1-(c.y?n.y/c.y:1))*r[1]}),a}var t=ta.layout.hierarchy().sort(null).value(null),e=Si,r=[1,1],u=!1;return n.separation=function(t){return arguments.length?(e=t,n):e},n.size=function(t){return arguments.length?(u=null==(r=t),n):u?null:r},n.nodeSize=function(t){return arguments.length?(u=null!=(r=t),n):u?r:null},Gu(n,t)},ta.layout.treemap=function(){function n(n,t){for(var e,r,u=-1,i=n.length;++u<i;)r=(e=n[u]).value*(0>t?0:t),e.area=isNaN(r)||0>=r?0:r}function t(e){var i=e.children;if(i&&i.length){var o,a,c,l=f(e),s=[],h=i.slice(),p=1/0,v="slice"===g?l.dx:"dice"===g?l.dy:"slice-dice"===g?1&e.depth?l.dy:l.dx:Math.min(l.dx,l.dy);for(n(h,l.dx*l.dy/e.value),s.area=0;(c=h.length)>0;)s.push(o=h[c-1]),s.area+=o.area,"squarify"!==g||(a=r(s,v))<=p?(h.pop(),p=a):(s.area-=s.pop().area,u(s,v,l,!1),v=Math.min(l.dx,l.dy),s.length=s.area=0,p=1/0);s.length&&(u(s,v,l,!0),s.length=s.area=0),i.forEach(t)}}function e(t){var r=t.children;if(r&&r.length){var i,o=f(t),a=r.slice(),c=[];for(n(a,o.dx*o.dy/t.value),c.area=0;i=a.pop();)c.push(i),c.area+=i.area,null!=i.z&&(u(c,i.z?o.dx:o.dy,o,!a.length),c.length=c.area=0);r.forEach(e)}}function r(n,t){for(var e,r=n.area,u=0,i=1/0,o=-1,a=n.length;++o<a;)(e=n[o].area)&&(i>e&&(i=e),e>u&&(u=e));return r*=r,t*=t,r?Math.max(t*u*p/r,r/(t*i*p)):1/0}function u(n,t,e,r){var u,i=-1,o=n.length,a=e.x,l=e.y,s=t?c(n.area/t):0;if(t==e.dx){for((r||s>e.dy)&&(s=e.dy);++i<o;)u=n[i],u.x=a,u.y=l,u.dy=s,a+=u.dx=Math.min(e.x+e.dx-a,s?c(u.area/s):0);u.z=!0,u.dx+=e.x+e.dx-a,e.y+=s,e.dy-=s}else{for((r||s>e.dx)&&(s=e.dx);++i<o;)u=n[i],u.x=a,u.y=l,u.dx=s,l+=u.dy=Math.min(e.y+e.dy-l,s?c(u.area/s):0);u.z=!1,u.dy+=e.y+e.dy-l,e.x+=s,e.dx-=s}}function i(r){var u=o||a(r),i=u[0];return i.x=0,i.y=0,i.dx=l[0],i.dy=l[1],o&&a.revalue(i),n([i],i.dx*i.dy/i.value),(o?e:t)(i),h&&(o=u),u}var o,a=ta.layout.hierarchy(),c=Math.round,l=[1,1],s=null,f=Ri,h=!1,g="squarify",p=.5*(1+Math.sqrt(5));
return i.size=function(n){return arguments.length?(l=n,i):l},i.padding=function(n){function t(t){var e=n.call(i,t,t.depth);return null==e?Ri(t):Di(t,"number"==typeof e?[e,e,e,e]:e)}function e(t){return Di(t,n)}if(!arguments.length)return s;var r;return f=null==(s=n)?Ri:"function"==(r=typeof n)?t:"number"===r?(n=[n,n,n,n],e):e,i},i.round=function(n){return arguments.length?(c=n?Math.round:Number,i):c!=Number},i.sticky=function(n){return arguments.length?(h=n,o=null,i):h},i.ratio=function(n){return arguments.length?(p=n,i):p},i.mode=function(n){return arguments.length?(g=n+"",i):g},Gu(i,a)},ta.random={normal:function(n,t){var e=arguments.length;return 2>e&&(t=1),1>e&&(n=0),function(){var e,r,u;do e=2*Math.random()-1,r=2*Math.random()-1,u=e*e+r*r;while(!u||u>1);return n+t*e*Math.sqrt(-2*Math.log(u)/u)}},logNormal:function(){var n=ta.random.normal.apply(ta,arguments);return function(){return Math.exp(n())}},bates:function(n){var t=ta.random.irwinHall(n);return function(){return t()/n}},irwinHall:function(n){return function(){for(var t=0,e=0;n>e;e++)t+=Math.random();return t}}},ta.scale={};var ml={floor:y,ceil:y};ta.scale.linear=function(){return Ii([0,1],[0,1],mu,!1)};var yl={s:1,g:1,p:1,r:1,e:1};ta.scale.log=function(){return Ji(ta.scale.linear().domain([0,1]),10,!0,[1,10])};var Ml=ta.format(".0e"),xl={floor:function(n){return-Math.ceil(-n)},ceil:function(n){return-Math.floor(-n)}};ta.scale.pow=function(){return Gi(ta.scale.linear(),1,[0,1])},ta.scale.sqrt=function(){return ta.scale.pow().exponent(.5)},ta.scale.ordinal=function(){return Qi([],{t:"range",a:[[]]})},ta.scale.category10=function(){return ta.scale.ordinal().range(bl)},ta.scale.category20=function(){return ta.scale.ordinal().range(_l)},ta.scale.category20b=function(){return ta.scale.ordinal().range(wl)},ta.scale.category20c=function(){return ta.scale.ordinal().range(Sl)};var bl=[2062260,16744206,2924588,14034728,9725885,9197131,14907330,8355711,12369186,1556175].map(Mt),_l=[2062260,11454440,16744206,16759672,2924588,10018698,14034728,16750742,9725885,12955861,9197131,12885140,14907330,16234194,8355711,13092807,12369186,14408589,1556175,10410725].map(Mt),wl=[3750777,5395619,7040719,10264286,6519097,9216594,11915115,13556636,9202993,12426809,15186514,15190932,8666169,11356490,14049643,15177372,8077683,10834324,13528509,14589654].map(Mt),Sl=[3244733,7057110,10406625,13032431,15095053,16616764,16625259,16634018,3253076,7652470,10607003,13101504,7695281,10394312,12369372,14342891,6513507,9868950,12434877,14277081].map(Mt);ta.scale.quantile=function(){return no([],[])},ta.scale.quantize=function(){return to(0,1,[0,1])},ta.scale.threshold=function(){return eo([.5],[0,1])},ta.scale.identity=function(){return ro([0,1])},ta.svg={},ta.svg.arc=function(){function n(){var n=Math.max(0,+e.apply(this,arguments)),l=Math.max(0,+r.apply(this,arguments)),s=o.apply(this,arguments)-Ra,f=a.apply(this,arguments)-Ra,h=Math.abs(f-s),g=s>f?0:1;if(n>l&&(p=l,l=n,n=p),h>=Ta)return t(l,g)+(n?t(n,1-g):"")+"Z";var p,v,d,m,y,M,x,b,_,w,S,k,E=0,A=0,N=[];if((m=(+c.apply(this,arguments)||0)/2)&&(d=i===kl?Math.sqrt(n*n+l*l):+i.apply(this,arguments),g||(A*=-1),l&&(A=tt(d/l*Math.sin(m))),n&&(E=tt(d/n*Math.sin(m)))),l){y=l*Math.cos(s+A),M=l*Math.sin(s+A),x=l*Math.cos(f-A),b=l*Math.sin(f-A);var C=Math.abs(f-s-2*A)<=qa?0:1;if(A&&so(y,M,x,b)===g^C){var z=(s+f)/2;y=l*Math.cos(z),M=l*Math.sin(z),x=b=null}}else y=M=0;if(n){_=n*Math.cos(f-E),w=n*Math.sin(f-E),S=n*Math.cos(s+E),k=n*Math.sin(s+E);var q=Math.abs(s-f+2*E)<=qa?0:1;if(E&&so(_,w,S,k)===1-g^q){var L=(s+f)/2;_=n*Math.cos(L),w=n*Math.sin(L),S=k=null}}else _=w=0;if((p=Math.min(Math.abs(l-n)/2,+u.apply(this,arguments)))>.001){v=l>n^g?0:1;var T=null==S?[_,w]:null==x?[y,M]:Lr([y,M],[S,k],[x,b],[_,w]),R=y-T[0],D=M-T[1],P=x-T[0],U=b-T[1],j=1/Math.sin(Math.acos((R*P+D*U)/(Math.sqrt(R*R+D*D)*Math.sqrt(P*P+U*U)))/2),F=Math.sqrt(T[0]*T[0]+T[1]*T[1]);if(null!=x){var H=Math.min(p,(l-F)/(j+1)),O=fo(null==S?[_,w]:[S,k],[y,M],l,H,g),I=fo([x,b],[_,w],l,H,g);p===H?N.push("M",O[0],"A",H,",",H," 0 0,",v," ",O[1],"A",l,",",l," 0 ",1-g^so(O[1][0],O[1][1],I[1][0],I[1][1]),",",g," ",I[1],"A",H,",",H," 0 0,",v," ",I[0]):N.push("M",O[0],"A",H,",",H," 0 1,",v," ",I[0])}else N.push("M",y,",",M);if(null!=S){var Y=Math.min(p,(n-F)/(j-1)),Z=fo([y,M],[S,k],n,-Y,g),V=fo([_,w],null==x?[y,M]:[x,b],n,-Y,g);p===Y?N.push("L",V[0],"A",Y,",",Y," 0 0,",v," ",V[1],"A",n,",",n," 0 ",g^so(V[1][0],V[1][1],Z[1][0],Z[1][1]),",",1-g," ",Z[1],"A",Y,",",Y," 0 0,",v," ",Z[0]):N.push("L",V[0],"A",Y,",",Y," 0 0,",v," ",Z[0])}else N.push("L",_,",",w)}else N.push("M",y,",",M),null!=x&&N.push("A",l,",",l," 0 ",C,",",g," ",x,",",b),N.push("L",_,",",w),null!=S&&N.push("A",n,",",n," 0 ",q,",",1-g," ",S,",",k);return N.push("Z"),N.join("")}function t(n,t){return"M0,"+n+"A"+n+","+n+" 0 1,"+t+" 0,"+-n+"A"+n+","+n+" 0 1,"+t+" 0,"+n}var e=io,r=oo,u=uo,i=kl,o=ao,a=co,c=lo;return n.innerRadius=function(t){return arguments.length?(e=Et(t),n):e},n.outerRadius=function(t){return arguments.length?(r=Et(t),n):r},n.cornerRadius=function(t){return arguments.length?(u=Et(t),n):u},n.padRadius=function(t){return arguments.length?(i=t==kl?kl:Et(t),n):i},n.startAngle=function(t){return arguments.length?(o=Et(t),n):o},n.endAngle=function(t){return arguments.length?(a=Et(t),n):a},n.padAngle=function(t){return arguments.length?(c=Et(t),n):c},n.centroid=function(){var n=(+e.apply(this,arguments)+ +r.apply(this,arguments))/2,t=(+o.apply(this,arguments)+ +a.apply(this,arguments))/2-Ra;return[Math.cos(t)*n,Math.sin(t)*n]},n};var kl="auto";ta.svg.line=function(){return ho(y)};var El=ta.map({linear:go,"linear-closed":po,step:vo,"step-before":mo,"step-after":yo,basis:So,"basis-open":ko,"basis-closed":Eo,bundle:Ao,cardinal:bo,"cardinal-open":Mo,"cardinal-closed":xo,monotone:To});El.forEach(function(n,t){t.key=n,t.closed=/-closed$/.test(n)});var Al=[0,2/3,1/3,0],Nl=[0,1/3,2/3,0],Cl=[0,1/6,2/3,1/6];ta.svg.line.radial=function(){var n=ho(Ro);return n.radius=n.x,delete n.x,n.angle=n.y,delete n.y,n},mo.reverse=yo,yo.reverse=mo,ta.svg.area=function(){return Do(y)},ta.svg.area.radial=function(){var n=Do(Ro);return n.radius=n.x,delete n.x,n.innerRadius=n.x0,delete n.x0,n.outerRadius=n.x1,delete n.x1,n.angle=n.y,delete n.y,n.startAngle=n.y0,delete n.y0,n.endAngle=n.y1,delete n.y1,n},ta.svg.chord=function(){function n(n,a){var c=t(this,i,n,a),l=t(this,o,n,a);return"M"+c.p0+r(c.r,c.p1,c.a1-c.a0)+(e(c,l)?u(c.r,c.p1,c.r,c.p0):u(c.r,c.p1,l.r,l.p0)+r(l.r,l.p1,l.a1-l.a0)+u(l.r,l.p1,c.r,c.p0))+"Z"}function t(n,t,e,r){var u=t.call(n,e,r),i=a.call(n,u,r),o=c.call(n,u,r)-Ra,s=l.call(n,u,r)-Ra;return{r:i,a0:o,a1:s,p0:[i*Math.cos(o),i*Math.sin(o)],p1:[i*Math.cos(s),i*Math.sin(s)]}}function e(n,t){return n.a0==t.a0&&n.a1==t.a1}function r(n,t,e){return"A"+n+","+n+" 0 "+ +(e>qa)+",1 "+t}function u(n,t,e,r){return"Q 0,0 "+r}var i=mr,o=yr,a=Po,c=ao,l=co;return n.radius=function(t){return arguments.length?(a=Et(t),n):a},n.source=function(t){return arguments.length?(i=Et(t),n):i},n.target=function(t){return arguments.length?(o=Et(t),n):o},n.startAngle=function(t){return arguments.length?(c=Et(t),n):c},n.endAngle=function(t){return arguments.length?(l=Et(t),n):l},n},ta.svg.diagonal=function(){function n(n,u){var i=t.call(this,n,u),o=e.call(this,n,u),a=(i.y+o.y)/2,c=[i,{x:i.x,y:a},{x:o.x,y:a},o];return c=c.map(r),"M"+c[0]+"C"+c[1]+" "+c[2]+" "+c[3]}var t=mr,e=yr,r=Uo;return n.source=function(e){return arguments.length?(t=Et(e),n):t},n.target=function(t){return arguments.length?(e=Et(t),n):e},n.projection=function(t){return arguments.length?(r=t,n):r},n},ta.svg.diagonal.radial=function(){var n=ta.svg.diagonal(),t=Uo,e=n.projection;return n.projection=function(n){return arguments.length?e(jo(t=n)):t},n},ta.svg.symbol=function(){function n(n,r){return(zl.get(t.call(this,n,r))||Oo)(e.call(this,n,r))}var t=Ho,e=Fo;return n.type=function(e){return arguments.length?(t=Et(e),n):t},n.size=function(t){return arguments.length?(e=Et(t),n):e},n};var zl=ta.map({circle:Oo,cross:function(n){var t=Math.sqrt(n/5)/2;return"M"+-3*t+","+-t+"H"+-t+"V"+-3*t+"H"+t+"V"+-t+"H"+3*t+"V"+t+"H"+t+"V"+3*t+"H"+-t+"V"+t+"H"+-3*t+"Z"},diamond:function(n){var t=Math.sqrt(n/(2*Ll)),e=t*Ll;return"M0,"+-t+"L"+e+",0 0,"+t+" "+-e+",0Z"},square:function(n){var t=Math.sqrt(n)/2;return"M"+-t+","+-t+"L"+t+","+-t+" "+t+","+t+" "+-t+","+t+"Z"},"triangle-down":function(n){var t=Math.sqrt(n/ql),e=t*ql/2;return"M0,"+e+"L"+t+","+-e+" "+-t+","+-e+"Z"},"triangle-up":function(n){var t=Math.sqrt(n/ql),e=t*ql/2;return"M0,"+-e+"L"+t+","+e+" "+-t+","+e+"Z"}});ta.svg.symbolTypes=zl.keys();var ql=Math.sqrt(3),Ll=Math.tan(30*Da);_a.transition=function(n){for(var t,e,r=Tl||++Ul,u=Xo(n),i=[],o=Rl||{time:Date.now(),ease:Su,delay:0,duration:250},a=-1,c=this.length;++a<c;){i.push(t=[]);for(var l=this[a],s=-1,f=l.length;++s<f;)(e=l[s])&&$o(e,s,u,r,o),t.push(e)}return Yo(i,u,r)},_a.interrupt=function(n){return this.each(null==n?Dl:Io(Xo(n)))};var Tl,Rl,Dl=Io(Xo()),Pl=[],Ul=0;Pl.call=_a.call,Pl.empty=_a.empty,Pl.node=_a.node,Pl.size=_a.size,ta.transition=function(n,t){return n&&n.transition?Tl?n.transition(t):n:ta.selection().transition(n)},ta.transition.prototype=Pl,Pl.select=function(n){var t,e,r,u=this.id,i=this.namespace,o=[];n=N(n);for(var a=-1,c=this.length;++a<c;){o.push(t=[]);for(var l=this[a],s=-1,f=l.length;++s<f;)(r=l[s])&&(e=n.call(r,r.__data__,s,a))?("__data__"in r&&(e.__data__=r.__data__),$o(e,s,i,u,r[i][u]),t.push(e)):t.push(null)}return Yo(o,i,u)},Pl.selectAll=function(n){var t,e,r,u,i,o=this.id,a=this.namespace,c=[];n=C(n);for(var l=-1,s=this.length;++l<s;)for(var f=this[l],h=-1,g=f.length;++h<g;)if(r=f[h]){i=r[a][o],e=n.call(r,r.__data__,h,l),c.push(t=[]);for(var p=-1,v=e.length;++p<v;)(u=e[p])&&$o(u,p,a,o,i),t.push(u)}return Yo(c,a,o)},Pl.filter=function(n){var t,e,r,u=[];"function"!=typeof n&&(n=O(n));for(var i=0,o=this.length;o>i;i++){u.push(t=[]);for(var e=this[i],a=0,c=e.length;c>a;a++)(r=e[a])&&n.call(r,r.__data__,a,i)&&t.push(r)}return Yo(u,this.namespace,this.id)},Pl.tween=function(n,t){var e=this.id,r=this.namespace;return arguments.length<2?this.node()[r][e].tween.get(n):Y(this,null==t?function(t){t[r][e].tween.remove(n)}:function(u){u[r][e].tween.set(n,t)})},Pl.attr=function(n,t){function e(){this.removeAttribute(a)}function r(){this.removeAttributeNS(a.space,a.local)}function u(n){return null==n?e:(n+="",function(){var t,e=this.getAttribute(a);return e!==n&&(t=o(e,n),function(n){this.setAttribute(a,t(n))})})}function i(n){return null==n?r:(n+="",function(){var t,e=this.getAttributeNS(a.space,a.local);return e!==n&&(t=o(e,n),function(n){this.setAttributeNS(a.space,a.local,t(n))})})}if(arguments.length<2){for(t in n)this.attr(t,n[t]);return this}var o="transform"==n?Hu:mu,a=ta.ns.qualify(n);return Zo(this,"attr."+n,t,a.local?i:u)},Pl.attrTween=function(n,t){function e(n,e){var r=t.call(this,n,e,this.getAttribute(u));return r&&function(n){this.setAttribute(u,r(n))}}function r(n,e){var r=t.call(this,n,e,this.getAttributeNS(u.space,u.local));return r&&function(n){this.setAttributeNS(u.space,u.local,r(n))}}var u=ta.ns.qualify(n);return this.tween("attr."+n,u.local?r:e)},Pl.style=function(n,e,r){function u(){this.style.removeProperty(n)}function i(e){return null==e?u:(e+="",function(){var u,i=t(this).getComputedStyle(this,null).getPropertyValue(n);return i!==e&&(u=mu(i,e),function(t){this.style.setProperty(n,u(t),r)})})}var o=arguments.length;if(3>o){if("string"!=typeof n){2>o&&(e="");for(r in n)this.style(r,n[r],e);return this}r=""}return Zo(this,"style."+n,e,i)},Pl.styleTween=function(n,e,r){function u(u,i){var o=e.call(this,u,i,t(this).getComputedStyle(this,null).getPropertyValue(n));return o&&function(t){this.style.setProperty(n,o(t),r)}}return arguments.length<3&&(r=""),this.tween("style."+n,u)},Pl.text=function(n){return Zo(this,"text",n,Vo)},Pl.remove=function(){var n=this.namespace;return this.each("end.transition",function(){var t;this[n].count<2&&(t=this.parentNode)&&t.removeChild(this)})},Pl.ease=function(n){var t=this.id,e=this.namespace;return arguments.length<1?this.node()[e][t].ease:("function"!=typeof n&&(n=ta.ease.apply(ta,arguments)),Y(this,function(r){r[e][t].ease=n}))},Pl.delay=function(n){var t=this.id,e=this.namespace;return arguments.length<1?this.node()[e][t].delay:Y(this,"function"==typeof n?function(r,u,i){r[e][t].delay=+n.call(r,r.__data__,u,i)}:(n=+n,function(r){r[e][t].delay=n}))},Pl.duration=function(n){var t=this.id,e=this.namespace;return arguments.length<1?this.node()[e][t].duration:Y(this,"function"==typeof n?function(r,u,i){r[e][t].duration=Math.max(1,n.call(r,r.__data__,u,i))}:(n=Math.max(1,n),function(r){r[e][t].duration=n}))},Pl.each=function(n,t){var e=this.id,r=this.namespace;if(arguments.length<2){var u=Rl,i=Tl;try{Tl=e,Y(this,function(t,u,i){Rl=t[r][e],n.call(t,t.__data__,u,i)})}finally{Rl=u,Tl=i}}else Y(this,function(u){var i=u[r][e];(i.event||(i.event=ta.dispatch("start","end","interrupt"))).on(n,t)});return this},Pl.transition=function(){for(var n,t,e,r,u=this.id,i=++Ul,o=this.namespace,a=[],c=0,l=this.length;l>c;c++){a.push(n=[]);for(var t=this[c],s=0,f=t.length;f>s;s++)(e=t[s])&&(r=e[o][u],$o(e,s,o,i,{time:r.time,ease:r.ease,delay:r.delay+r.duration,duration:r.duration})),n.push(e)}return Yo(a,o,i)},ta.svg.axis=function(){function n(n){n.each(function(){var n,l=ta.select(this),s=this.__chart__||e,f=this.__chart__=e.copy(),h=null==c?f.ticks?f.ticks.apply(f,a):f.domain():c,g=null==t?f.tickFormat?f.tickFormat.apply(f,a):y:t,p=l.selectAll(".tick").data(h,f),v=p.enter().insert("g",".domain").attr("class","tick").style("opacity",Ca),d=ta.transition(p.exit()).style("opacity",Ca).remove(),m=ta.transition(p.order()).style("opacity",1),M=Math.max(u,0)+o,x=Ui(f),b=l.selectAll(".domain").data([0]),_=(b.enter().append("path").attr("class","domain"),ta.transition(b));v.append("line"),v.append("text");var w,S,k,E,A=v.select("line"),N=m.select("line"),C=p.select("text").text(g),z=v.select("text"),q=m.select("text"),L="top"===r||"left"===r?-1:1;if("bottom"===r||"top"===r?(n=Bo,w="x",k="y",S="x2",E="y2",C.attr("dy",0>L?"0em":".71em").style("text-anchor","middle"),_.attr("d","M"+x[0]+","+L*i+"V0H"+x[1]+"V"+L*i)):(n=Wo,w="y",k="x",S="y2",E="x2",C.attr("dy",".32em").style("text-anchor",0>L?"end":"start"),_.attr("d","M"+L*i+","+x[0]+"H0V"+x[1]+"H"+L*i)),A.attr(E,L*u),z.attr(k,L*M),N.attr(S,0).attr(E,L*u),q.attr(w,0).attr(k,L*M),f.rangeBand){var T=f,R=T.rangeBand()/2;s=f=function(n){return T(n)+R}}else s.rangeBand?s=f:d.call(n,f,s);v.call(n,s,f),m.call(n,f,f)})}var t,e=ta.scale.linear(),r=jl,u=6,i=6,o=3,a=[10],c=null;return n.scale=function(t){return arguments.length?(e=t,n):e},n.orient=function(t){return arguments.length?(r=t in Fl?t+"":jl,n):r},n.ticks=function(){return arguments.length?(a=arguments,n):a},n.tickValues=function(t){return arguments.length?(c=t,n):c},n.tickFormat=function(e){return arguments.length?(t=e,n):t},n.tickSize=function(t){var e=arguments.length;return e?(u=+t,i=+arguments[e-1],n):u},n.innerTickSize=function(t){return arguments.length?(u=+t,n):u},n.outerTickSize=function(t){return arguments.length?(i=+t,n):i},n.tickPadding=function(t){return arguments.length?(o=+t,n):o},n.tickSubdivide=function(){return arguments.length&&n},n};var jl="bottom",Fl={top:1,right:1,bottom:1,left:1};ta.svg.brush=function(){function n(t){t.each(function(){var t=ta.select(this).style("pointer-events","all").style("-webkit-tap-highlight-color","rgba(0,0,0,0)").on("mousedown.brush",i).on("touchstart.brush",i),o=t.selectAll(".background").data([0]);o.enter().append("rect").attr("class","background").style("visibility","hidden").style("cursor","crosshair"),t.selectAll(".extent").data([0]).enter().append("rect").attr("class","extent").style("cursor","move");var a=t.selectAll(".resize").data(v,y);a.exit().remove(),a.enter().append("g").attr("class",function(n){return"resize "+n}).style("cursor",function(n){return Hl[n]}).append("rect").attr("x",function(n){return/[ew]$/.test(n)?-3:null}).attr("y",function(n){return/^[ns]/.test(n)?-3:null}).attr("width",6).attr("height",6).style("visibility","hidden"),a.style("display",n.empty()?"none":null);var c,f=ta.transition(t),h=ta.transition(o);l&&(c=Ui(l),h.attr("x",c[0]).attr("width",c[1]-c[0]),r(f)),s&&(c=Ui(s),h.attr("y",c[0]).attr("height",c[1]-c[0]),u(f)),e(f)})}function e(n){n.selectAll(".resize").attr("transform",function(n){return"translate("+f[+/e$/.test(n)]+","+h[+/^s/.test(n)]+")"})}function r(n){n.select(".extent").attr("x",f[0]),n.selectAll(".extent,.n>rect,.s>rect").attr("width",f[1]-f[0])}function u(n){n.select(".extent").attr("y",h[0]),n.selectAll(".extent,.e>rect,.w>rect").attr("height",h[1]-h[0])}function i(){function i(){32==ta.event.keyCode&&(C||(M=null,q[0]-=f[1],q[1]-=h[1],C=2),S())}function v(){32==ta.event.keyCode&&2==C&&(q[0]+=f[1],q[1]+=h[1],C=0,S())}function d(){var n=ta.mouse(b),t=!1;x&&(n[0]+=x[0],n[1]+=x[1]),C||(ta.event.altKey?(M||(M=[(f[0]+f[1])/2,(h[0]+h[1])/2]),q[0]=f[+(n[0]<M[0])],q[1]=h[+(n[1]<M[1])]):M=null),A&&m(n,l,0)&&(r(k),t=!0),N&&m(n,s,1)&&(u(k),t=!0),t&&(e(k),w({type:"brush",mode:C?"move":"resize"}))}function m(n,t,e){var r,u,i=Ui(t),c=i[0],l=i[1],s=q[e],v=e?h:f,d=v[1]-v[0];return C&&(c-=s,l-=d+s),r=(e?p:g)?Math.max(c,Math.min(l,n[e])):n[e],C?u=(r+=s)+d:(M&&(s=Math.max(c,Math.min(l,2*M[e]-r))),r>s?(u=r,r=s):u=s),v[0]!=r||v[1]!=u?(e?a=null:o=null,v[0]=r,v[1]=u,!0):void 0}function y(){d(),k.style("pointer-events","all").selectAll(".resize").style("display",n.empty()?"none":null),ta.select("body").style("cursor",null),L.on("mousemove.brush",null).on("mouseup.brush",null).on("touchmove.brush",null).on("touchend.brush",null).on("keydown.brush",null).on("keyup.brush",null),z(),w({type:"brushend"})}var M,x,b=this,_=ta.select(ta.event.target),w=c.of(b,arguments),k=ta.select(b),E=_.datum(),A=!/^(n|s)$/.test(E)&&l,N=!/^(e|w)$/.test(E)&&s,C=_.classed("extent"),z=W(b),q=ta.mouse(b),L=ta.select(t(b)).on("keydown.brush",i).on("keyup.brush",v);if(ta.event.changedTouches?L.on("touchmove.brush",d).on("touchend.brush",y):L.on("mousemove.brush",d).on("mouseup.brush",y),k.interrupt().selectAll("*").interrupt(),C)q[0]=f[0]-q[0],q[1]=h[0]-q[1];else if(E){var T=+/w$/.test(E),R=+/^n/.test(E);x=[f[1-T]-q[0],h[1-R]-q[1]],q[0]=f[T],q[1]=h[R]}else ta.event.altKey&&(M=q.slice());k.style("pointer-events","none").selectAll(".resize").style("display",null),ta.select("body").style("cursor",_.style("cursor")),w({type:"brushstart"}),d()}var o,a,c=E(n,"brushstart","brush","brushend"),l=null,s=null,f=[0,0],h=[0,0],g=!0,p=!0,v=Ol[0];return n.event=function(n){n.each(function(){var n=c.of(this,arguments),t={x:f,y:h,i:o,j:a},e=this.__chart__||t;this.__chart__=t,Tl?ta.select(this).transition().each("start.brush",function(){o=e.i,a=e.j,f=e.x,h=e.y,n({type:"brushstart"})}).tween("brush:brush",function(){var e=yu(f,t.x),r=yu(h,t.y);return o=a=null,function(u){f=t.x=e(u),h=t.y=r(u),n({type:"brush",mode:"resize"})}}).each("end.brush",function(){o=t.i,a=t.j,n({type:"brush",mode:"resize"}),n({type:"brushend"})}):(n({type:"brushstart"}),n({type:"brush",mode:"resize"}),n({type:"brushend"}))})},n.x=function(t){return arguments.length?(l=t,v=Ol[!l<<1|!s],n):l},n.y=function(t){return arguments.length?(s=t,v=Ol[!l<<1|!s],n):s},n.clamp=function(t){return arguments.length?(l&&s?(g=!!t[0],p=!!t[1]):l?g=!!t:s&&(p=!!t),n):l&&s?[g,p]:l?g:s?p:null},n.extent=function(t){var e,r,u,i,c;return arguments.length?(l&&(e=t[0],r=t[1],s&&(e=e[0],r=r[0]),o=[e,r],l.invert&&(e=l(e),r=l(r)),e>r&&(c=e,e=r,r=c),(e!=f[0]||r!=f[1])&&(f=[e,r])),s&&(u=t[0],i=t[1],l&&(u=u[1],i=i[1]),a=[u,i],s.invert&&(u=s(u),i=s(i)),u>i&&(c=u,u=i,i=c),(u!=h[0]||i!=h[1])&&(h=[u,i])),n):(l&&(o?(e=o[0],r=o[1]):(e=f[0],r=f[1],l.invert&&(e=l.invert(e),r=l.invert(r)),e>r&&(c=e,e=r,r=c))),s&&(a?(u=a[0],i=a[1]):(u=h[0],i=h[1],s.invert&&(u=s.invert(u),i=s.invert(i)),u>i&&(c=u,u=i,i=c))),l&&s?[[e,u],[r,i]]:l?[e,r]:s&&[u,i])},n.clear=function(){return n.empty()||(f=[0,0],h=[0,0],o=a=null),n},n.empty=function(){return!!l&&f[0]==f[1]||!!s&&h[0]==h[1]},ta.rebind(n,c,"on")};var Hl={n:"ns-resize",e:"ew-resize",s:"ns-resize",w:"ew-resize",nw:"nwse-resize",ne:"nesw-resize",se:"nwse-resize",sw:"nesw-resize"},Ol=[["n","e","s","w","nw","ne","se","sw"],["e","w"],["n","s"],[]],Il=ac.format=gc.timeFormat,Yl=Il.utc,Zl=Yl("%Y-%m-%dT%H:%M:%S.%LZ");Il.iso=Date.prototype.toISOString&&+new Date("2000-01-01T00:00:00.000Z")?Jo:Zl,Jo.parse=function(n){var t=new Date(n);return isNaN(t)?null:t},Jo.toString=Zl.toString,ac.second=Ft(function(n){return new cc(1e3*Math.floor(n/1e3))},function(n,t){n.setTime(n.getTime()+1e3*Math.floor(t))},function(n){return n.getSeconds()}),ac.seconds=ac.second.range,ac.seconds.utc=ac.second.utc.range,ac.minute=Ft(function(n){return new cc(6e4*Math.floor(n/6e4))},function(n,t){n.setTime(n.getTime()+6e4*Math.floor(t))},function(n){return n.getMinutes()}),ac.minutes=ac.minute.range,ac.minutes.utc=ac.minute.utc.range,ac.hour=Ft(function(n){var t=n.getTimezoneOffset()/60;return new cc(36e5*(Math.floor(n/36e5-t)+t))},function(n,t){n.setTime(n.getTime()+36e5*Math.floor(t))},function(n){return n.getHours()}),ac.hours=ac.hour.range,ac.hours.utc=ac.hour.utc.range,ac.month=Ft(function(n){return n=ac.day(n),n.setDate(1),n},function(n,t){n.setMonth(n.getMonth()+t)},function(n){return n.getMonth()}),ac.months=ac.month.range,ac.months.utc=ac.month.utc.range;var Vl=[1e3,5e3,15e3,3e4,6e4,3e5,9e5,18e5,36e5,108e5,216e5,432e5,864e5,1728e5,6048e5,2592e6,7776e6,31536e6],Xl=[[ac.second,1],[ac.second,5],[ac.second,15],[ac.second,30],[ac.minute,1],[ac.minute,5],[ac.minute,15],[ac.minute,30],[ac.hour,1],[ac.hour,3],[ac.hour,6],[ac.hour,12],[ac.day,1],[ac.day,2],[ac.week,1],[ac.month,1],[ac.month,3],[ac.year,1]],$l=Il.multi([[".%L",function(n){return n.getMilliseconds()}],[":%S",function(n){return n.getSeconds()}],["%I:%M",function(n){return n.getMinutes()}],["%I %p",function(n){return n.getHours()}],["%a %d",function(n){return n.getDay()&&1!=n.getDate()}],["%b %d",function(n){return 1!=n.getDate()}],["%B",function(n){return n.getMonth()}],["%Y",Ne]]),Bl={range:function(n,t,e){return ta.range(Math.ceil(n/e)*e,+t,e).map(Ko)},floor:y,ceil:y};Xl.year=ac.year,ac.scale=function(){return Go(ta.scale.linear(),Xl,$l)};var Wl=Xl.map(function(n){return[n[0].utc,n[1]]}),Jl=Yl.multi([[".%L",function(n){return n.getUTCMilliseconds()}],[":%S",function(n){return n.getUTCSeconds()}],["%I:%M",function(n){return n.getUTCMinutes()}],["%I %p",function(n){return n.getUTCHours()}],["%a %d",function(n){return n.getUTCDay()&&1!=n.getUTCDate()}],["%b %d",function(n){return 1!=n.getUTCDate()}],["%B",function(n){return n.getUTCMonth()}],["%Y",Ne]]);Wl.year=ac.year.utc,ac.scale.utc=function(){return Go(ta.scale.linear(),Wl,Jl)},ta.text=At(function(n){return n.responseText}),ta.json=function(n,t){return Nt(n,"application/json",Qo,t)},ta.html=function(n,t){return Nt(n,"text/html",na,t)},ta.xml=At(function(n){return n.responseXML}),"function"==typeof define&&define.amd?define(ta):"object"==typeof module&&module.exports&&(module.exports=ta),this.d3=ta}.call(__holder);
};
__defs["editor"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.fileOf = exports.refreshEffect = void 0;
exports.buildEditorExtension = buildEditorExtension;
exports.pendingIn = pendingIn;
exports.decideNext = decideNext;
exports.openDecision = openDecision;
const state_1 = require("@codemirror/state");
const view_1 = require("@codemirror/view");
const obsidian_1 = require("obsidian");
const text_1 = require("./text");
const ui_1 = require("./ui");
/** Dispatched by the plugin when items, decisions or AI results change. */
exports.refreshEffect = state_1.StateEffect.define();
const fileOf = (state) => {
    try {
        return state.field(obsidian_1.editorInfoField)?.file ?? null;
    }
    catch {
        return null;
    }
};
exports.fileOf = fileOf;
const isLivePreview = (state) => {
    try {
        return state.field(obsidian_1.editorLivePreviewField);
    }
    catch {
        return false;
    }
};
function snap(plugin, state) {
    const file = (0, exports.fileOf)(state);
    if (!file || !plugin.settings.setupDone || !plugin.inScope(file))
        return null;
    const text = state.doc.toString();
    const offset = (0, text_1.splitFrontmatter)(text).frontmatter.length;
    const body = text.slice(offset);
    return { file, offset, body, a: plugin.linker.analyze(file.path, body) };
}
/* ------------------------------------------------------------------ widgets */
class ChipWidget extends view_1.WidgetType {
    constructor(plugin, item, label, m, path, v) {
        super();
        this.plugin = plugin;
        this.item = item;
        this.label = label;
        this.m = m;
        this.path = path;
        this.v = v;
    }
    eq(o) {
        return o.item.id === this.item.id && o.label === this.label && o.v === this.v;
    }
    toDOM(view) {
        const p = this.plugin;
        const el = (0, ui_1.renderChip)(p.store, createSpan(), this.item, this.label);
        el.addClass("sl-chip-live");
        el.addEventListener("mousedown", (e) => e.preventDefault());
        el.addEventListener("mouseenter", () => p.hoverItem(el, this.item));
        el.addEventListener("mouseleave", () => p.popover.scheduleHoverClose());
        el.addEventListener("click", (e) => {
            e.preventDefault();
            p.popover.open(el.getBoundingClientRect(), (pop) => (0, ui_1.buildItemCard)(p, pop, this.item, (foot) => {
                if (this.m.source !== "link") {
                    if (this.m.options && this.m.options.length > 1)
                        (0, ui_1.textButton)(foot, "Someone else…", () => {
                            p.popover.close();
                            openDecision(p, view, { ...this.m, state: "choose" }, el.getBoundingClientRect());
                        }, "is-ghost");
                    (0, ui_1.textButton)(foot, "Not this", () => {
                        p.popover.close();
                        notThis(p, this.path, this.m);
                        view.focus();
                    }, "is-ghost").setAttr("title", "Stop linking this name in this note (you can undo)");
                }
                (0, ui_1.textButton)(foot, "Open", () => {
                    p.popover.close();
                    void p.revealItem(this.item.id);
                }, "mod-cta");
            }), `chip:${this.item.id}`, { label: this.item.name });
        });
        return el;
    }
    ignoreEvent() {
        return true;
    }
}
class LinkedWidget extends view_1.WidgetType {
    constructor(plugin, file, body, v) {
        super();
        this.plugin = plugin;
        this.file = file;
        this.body = body;
        this.v = v;
    }
    eq(o) {
        return o.v === this.v && o.file.path === this.file.path;
    }
    toDOM(view) {
        const el = createDiv();
        this.plugin.renderLinkedBar(el, this.plugin.linker.linked(this.file.path, this.body), () => decideNext(this.plugin, view), this.file.path);
        return el;
    }
    ignoreEvent() {
        return true;
    }
}
/* ------------------------------------------------------------------ extension */
/** Live Preview: linked items become chips, names that need you are underlined, and the Linked items bar sits at the top. */
function buildEditorExtension(plugin) {
    const build = (view) => {
        const state = view.state;
        const s = snap(plugin, state);
        if (!s)
            return view_1.Decoration.none;
        const lp = isLivePreview(state);
        const sel = state.selection.ranges;
        const touches = (a, b) => sel.some((r) => r.from <= b && r.to >= a);
        const v = `${plugin.store.version}:${plugin.linker.decisions}`;
        const ranges = [];
        for (const m of s.a.mentions) {
            if (m.state === "item") {
                const it = plugin.store.get(m.target);
                if (!it)
                    continue;
                for (const o of m.occ) {
                    const from = s.offset + o.start;
                    const to = s.offset + o.end;
                    if (lp && plugin.settings.chips && !touches(from, to))
                        ranges.push({ from, to, deco: view_1.Decoration.replace({ widget: new ChipWidget(plugin, it, o.text, m, s.file.path, v) }) });
                    else
                        ranges.push({ from, to, deco: view_1.Decoration.mark({ class: "sl-m sl-m-item", attributes: { "data-sl-cand": m.id } }) });
                }
            }
            else {
                const cls = m.state === "suggest" ? "sl-m-sug" : "sl-m-ask";
                ranges.push({ from: s.offset + m.start, to: s.offset + m.end, deco: view_1.Decoration.mark({ class: `sl-m ${cls}`, attributes: { "data-sl-cand": m.id, title: m.why } }) });
            }
        }
        ranges.sort((a, b) => a.from - b.from || a.to - b.to);
        const b = new state_1.RangeSetBuilder();
        let last = -1;
        for (const r of ranges) {
            if (r.from < last)
                continue;
            b.add(r.from, r.to, r.deco);
            last = r.to;
        }
        return b.finish();
    };
    const mentions = view_1.ViewPlugin.fromClass(class {
        constructor(view) {
            this.view = view;
            this.timer = null;
            this.decorations = build(view);
            plugin.views.add(view);
        }
        update(u) {
            const refresh = u.transactions.some((t) => t.effects.some((e) => e.is(exports.refreshEffect)));
            if (u.docChanged && !refresh) {
                this.decorations = this.decorations.map(u.changes);
                this.schedule();
            }
            else if (refresh || u.selectionSet || u.viewportChanged)
                this.decorations = build(u.view);
        }
        schedule() {
            if (this.timer !== null)
                window.clearTimeout(this.timer);
            this.timer = window.setTimeout(() => {
                this.timer = null;
                this.view.dispatch({ effects: exports.refreshEffect.of(null) });
            }, 350);
        }
        destroy() {
            if (this.timer !== null)
                window.clearTimeout(this.timer);
            plugin.views.delete(this.view);
        }
    }, {
        decorations: (v) => v.decorations,
        eventHandlers: {
            click(e, view) {
                const t = e.target.closest("[data-sl-cand]");
                if (!t)
                    return false;
                const s = snap(plugin, view.state);
                const m = s?.a.mentions.find((x) => x.id === t.getAttribute("data-sl-cand"));
                if (!m || m.state === "item")
                    return false;
                openDecision(plugin, view, m, t.getBoundingClientRect());
                return false;
            },
        },
    });
    const bar = state_1.StateField.define({
        create: (st) => linkedDeco(plugin, st),
        update: (d, tr) => (tr.effects.some((e) => e.is(exports.refreshEffect)) ? linkedDeco(plugin, tr.state) : tr.docChanged ? d.map(tr.changes) : d),
        provide: (f) => view_1.EditorView.decorations.from(f),
    });
    return [mentions, bar];
}
function linkedDeco(plugin, state) {
    if (!plugin.settings.summary || !isLivePreview(state))
        return view_1.Decoration.none;
    const s = snap(plugin, state);
    if (!s)
        return view_1.Decoration.none;
    const l = plugin.linker.linked(s.file.path, s.body);
    if (!l.total && !l.pending)
        return view_1.Decoration.none;
    const v = `${plugin.store.version}:${plugin.linker.decisions}:${l.groups.map((g) => g.entries.map((e) => e.item.id + (e.via?.id ?? "")).join(",")).join("|")}:${l.pending}`;
    return view_1.Decoration.set([view_1.Decoration.widget({ widget: new LinkedWidget(plugin, s.file, s.body, v), block: true, side: -1 }).range(s.offset)]);
}
/* ------------------------------------------------------------------ decisions */
function notThis(plugin, path, m) {
    const wasResolved = plugin.state.resolved[path]?.[m.key];
    plugin.linker.reject(path, m.key);
    plugin.saveSoon();
    plugin.refreshEditors();
    plugin.toast("eye-off", `“${m.text}” won't be linked in this note.`, [
        {
            label: "Undo",
            cta: true,
            run: () => {
                plugin.linker.unreject(path, m.key);
                if (wasResolved)
                    plugin.linker.resolve(path, m.key, wasResolved);
                plugin.saveSoon();
                plugin.refreshEditors();
            },
        },
        { label: "Dismissed names", run: () => plugin.openDismissed(path) },
    ]);
}
/** Mentions that still need you, with their positions in the editor. */
function pendingIn(plugin, view) {
    const s = snap(plugin, view.state);
    if (!s)
        return [];
    return s.a.mentions.filter((m) => m.state !== "item").map((m) => ({ m, from: s.offset + m.start, to: s.offset + m.end }));
}
/** Keyboard path: jump to the next mention that needs you and open its card. */
function decideNext(plugin, view, chained = false) {
    const list = pendingIn(plugin, view);
    if (!list.length) {
        plugin.popover.close();
        plugin.notify(chained ? "✓ Nothing left to decide in this note." : "Nothing to decide in this note.");
        view.focus();
        return false;
    }
    const head = view.state.selection.main.head;
    const next = list.find((x) => x.from >= head) ?? list[0];
    view.dispatch({ selection: { anchor: next.to }, effects: view_1.EditorView.scrollIntoView(next.from, { y: "center" }) });
    window.requestAnimationFrame(() => {
        const a = view.coordsAtPos(next.from);
        const b = view.coordsAtPos(next.to) ?? a;
        if (!a)
            return;
        openDecision(plugin, view, next.m, { left: a.left, right: b?.right ?? a.right, top: a.top, bottom: a.bottom }, { chain: true, remaining: list.length });
    });
    return true;
}
/** Card on the word: link it to an item, pick which one, or create it. Nothing in the text changes. */
function openDecision(plugin, view, m, rect, opts = {}) {
    const store = plugin.store;
    const file = (0, exports.fileOf)(view.state);
    if (!file)
        return;
    let handled = false;
    const after = () => {
        handled = true;
        plugin.popover.close();
        plugin.saveSoon();
        plugin.refreshEditors();
        if (opts.chain)
            window.setTimeout(() => decideNext(plugin, view, true), 60);
    };
    const pick = (id) => {
        plugin.linker.resolve(file.path, m.key, id);
        after();
    };
    const not = () => {
        handled = true;
        notThis(plugin, file.path, m);
        after();
    };
    const create = (typeId) => {
        try {
            const it = plugin.linker.createFromMention(file.path, typeId, m.text);
            plugin.notify(`Added “${it.name}” to ${store.typeOf(it).name}.`);
            after();
        }
        catch (e) {
            plugin.handleError(e);
        }
    };
    const label = m.state === "choose" ? `Which ${m.text}?` : m.state === "new" ? `${m.text} is not an item yet` : `Link ${m.text}?`;
    plugin.popover.open(rect, (el) => {
        el.addClass("sl-decide");
        const q = el.createDiv({ cls: "sl-pop-q" });
        const foot = () => el.createDiv({ cls: "sl-pop-foot" });
        if (m.state === "suggest" && m.target) {
            const it = store.get(m.target);
            q.createEl("b", { text: m.text });
            q.appendText(" is ");
            if (it)
                (0, ui_1.chip)(store, q, it, it.name);
            q.appendText("?");
            el.createDiv({ cls: "sl-why", text: m.why });
            const f = foot();
            if (m.options && m.options.length > 1)
                (0, ui_1.textButton)(f, "Someone else…", () => {
                    handled = true;
                    openDecision(plugin, view, { ...m, state: "choose" }, rect, opts);
                }, "is-ghost");
            (0, ui_1.textButton)(f, "Not this", not, "is-ghost").setAttr("title", "Never link this name in this note (you can undo)");
            (0, ui_1.textButton)(f, "Link", () => pick(m.target), "mod-cta");
        }
        else if (m.state === "choose" && m.options) {
            q.appendText("Which ");
            q.createEl("b", { text: m.text });
            q.appendText("?");
            el.createDiv({ cls: "sl-why", text: m.why });
            const list = el.createDiv({ cls: "sl-pop-options", attr: { role: "group", "aria-label": `Items called ${m.text}` } });
            m.options.forEach((o, i) => {
                const it = store.get(o);
                if (!it)
                    return;
                const b = list.createEl("button", { cls: `sl-option${i === 0 ? " mod-cta" : ""}`, attr: { type: "button" } });
                (0, ui_1.chip)(store, b, it, it.name);
                const t = store.typeOf(it);
                const meta = t.fields
                    .filter((f) => f.type !== "ref")
                    .map((f) => String(it.values[f.id] ?? ""))
                    .filter(Boolean)
                    .slice(0, 2)
                    .join(" · ");
                b.createSpan({ cls: "sl-muted sl-small", text: meta || t.singular });
                b.setAttr("aria-label", `${it.name}, ${meta || t.singular}`);
                b.addEventListener("click", () => pick(o));
            });
            (0, ui_1.textButton)(foot(), "Neither", not, "is-ghost").setAttr("title", "Never link this name in this note (you can undo)");
        }
        else {
            const typeId = m.newType && store.type(m.newType) ? m.newType : store.typeList()[0]?.id;
            const t = store.type(typeId);
            q.createEl("b", { text: m.text });
            q.appendText(" is not an item yet");
            el.createDiv({ cls: "sl-why", text: m.why });
            const f = foot();
            const more = f.createEl("select", { cls: "dropdown sl-select", attr: { "aria-label": "Add to another table" } });
            more.createEl("option", { text: "Other table…", value: "" });
            store
                .typeList()
                .filter((x) => x.id !== typeId)
                .forEach((x) => more.createEl("option", { text: `Add to ${x.name}`, value: x.id }));
            more.addEventListener("change", () => more.value && create(more.value));
            (0, ui_1.textButton)(f, "Ignore", not, "is-ghost").setAttr("title", "Never suggest this name in this note (you can undo)");
            if (t)
                (0, ui_1.textButton)(f, `Add to ${t.name}`, () => create(t.id), "mod-cta");
        }
        const hint = el.createDiv({ cls: "sl-pop-hint" });
        if (opts.chain && opts.remaining)
            hint.appendText(`${opts.remaining} to decide · `);
        hint.appendText("← → move · Enter choose · Esc close");
        if (opts.chain && (opts.remaining ?? 0) > 1) {
            const skip = hint.createEl("button", { cls: "sl-link-btn", text: "Skip", attr: { type: "button" } });
            skip.addEventListener("click", () => {
                handled = true;
                plugin.popover.close();
                window.setTimeout(() => decideNext(plugin, view, true), 30);
            });
        }
    }, `cand:${m.id}`, { label, onClose: () => !handled && view.focus() });
}
};
__defs["enhance"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnhanceView = exports.ENHANCE_VIEW = void 0;
const obsidian_1 = require("obsidian");
const ollama_1 = require("./ollama");
const text_1 = require("./text");
const ui_1 = require("./ui");
exports.ENHANCE_VIEW = "strata-enhance";
const PAGE = 30;
/** Link past notes — review one note at a time. Opened from Settings → Link past notes → Review. Note text is never changed. */
class EnhanceView extends obsidian_1.ItemView {
    constructor(leaf, plugin) {
        super(leaf);
        this.plugin = plugin;
        this.rows = [];
        this.scanned = 0;
        this.scanning = false;
        this.deep = null;
        this.page = 1;
        this.off = null;
        this.frame = 0;
    }
    getViewType() {
        return exports.ENHANCE_VIEW;
    }
    getDisplayText() {
        return "Link past notes";
    }
    getIcon() {
        return "link-2";
    }
    async onOpen() {
        this.contentEl.addClass("sl-view", "sl-enhance");
        this.off = this.plugin.onChange(() => this.schedule());
        this.render();
        // Never make opening wait for the vault scan (same lesson as the graph's blank tab).
        void this.scan();
    }
    async onClose() {
        this.off?.();
        if (this.deep)
            this.deep.stop = true;
        if (this.frame)
            window.cancelAnimationFrame(this.frame);
    }
    schedule() {
        if (this.frame)
            return;
        this.frame = window.requestAnimationFrame(() => {
            this.frame = 0;
            this.render();
        });
    }
    async scan() {
        if (this.scanning)
            return;
        this.scanning = true;
        this.render();
        const p = this.plugin;
        const prev = new Map(this.rows.map((r) => [r.file.path, r]));
        const rows = [];
        const files = p.pastNoteFiles();
        for (let i = 0; i < files.length; i++) {
            const f = files[i];
            const old = prev.get(f.path);
            if (old?.status) {
                rows.push(old);
                continue;
            }
            const body = (0, text_1.splitFrontmatter)(await p.app.vault.cachedRead(f)).body;
            const a = p.linker.analyze(f.path, body);
            const adds = p.missingLinks(f, body);
            const ask = a.mentions.filter((m) => m.state !== "item");
            if (adds.length || ask.length) {
                const first = a.mentions[0];
                const s = Math.max(0, (first?.start ?? 0) - 50);
                const ids = new Set(ask.map((m) => m.id));
                rows.push({
                    file: f,
                    snippet: `${s ? "…" : ""}${body.slice(s, (first?.end ?? 0) + 90).replace(/\s+/g, " ").trim()}…`,
                    adds,
                    ask,
                    status: "",
                    picks: new Map([...(old?.picks ?? [])].filter(([id]) => ids.has(id))),
                    checked: new Set([...(old?.checked ?? [])].filter((id) => ids.has(id))),
                });
            }
            if (i % 50 === 49)
                await new Promise((r) => window.setTimeout(r, 0));
        }
        this.rows = rows;
        this.scanned = files.length;
        this.plugin.reviewCount = rows.filter((r) => !r.status).length;
        this.plugin.emit();
        this.scanning = false;
        this.render();
    }
    async deepScan() {
        const p = this.plugin;
        if (!p.settings.useAI)
            return void new obsidian_1.Notice("Turn on the local model in settings first.");
        const files = p.pastNoteFiles().filter((f) => !p.state.ai[f.path]);
        this.deep = { done: 0, total: files.length, stop: false };
        this.render();
        for (const f of files) {
            if (!this.deep || this.deep.stop)
                break;
            try {
                await p.linker.runAI(f, (0, text_1.splitFrontmatter)(await p.app.vault.cachedRead(f)).body);
            }
            catch (e) {
                p.handleError(e);
                if (e instanceof ollama_1.OllamaError && (e.kind === "offline" || e.kind === "missing-model"))
                    break;
            }
            this.deep.done++;
            if (this.deep.done % 5 === 0) {
                p.saveSoon();
                this.render();
            }
        }
        this.deep = null;
        await p.saveState();
        await this.scan();
    }
    async apply(r) {
        const p = this.plugin;
        const keys = [];
        for (const m of r.ask) {
            const id = m.state === "choose" ? r.picks.get(m.id) : r.checked.has(m.id) ? m.target : undefined;
            if (!id)
                continue;
            p.linker.resolve(r.file.path, m.key, id);
            keys.push(m.key);
        }
        r.before = await p.app.vault.read(r.file);
        await p.linker.syncProps(r.file);
        r.afterContent = await p.app.vault.read(r.file);
        r.resolvedKeys = keys;
        r.status = r.afterContent !== r.before || keys.length ? "done" : "skip";
        p.saveSoon();
    }
    async undo(r) {
        const p = this.plugin;
        if (r.status === "done" && r.before !== undefined) {
            if ((await p.app.vault.read(r.file)) !== r.afterContent)
                return void new obsidian_1.Notice("This note changed since — remove the values from its properties instead.");
            p.markSelfWrite(r.file.path);
            await p.app.vault.modify(r.file, r.before);
            delete p.state.ledger[r.file.path];
            (r.resolvedKeys ?? []).forEach((k) => p.linker.unresolve(r.file.path, k));
        }
        r.status = "";
        r.before = undefined;
        p.saveSoon();
        this.render();
    }
    render() {
        const p = this.plugin;
        const el = this.contentEl;
        const scroll = el.scrollTop;
        el.empty();
        const wrap = el.createDiv({ cls: "sl-wrap-page" });
        const head = wrap.createDiv({ cls: "sl-page-head" });
        const t = head.createDiv();
        if (!this.embedded)
            t.createDiv({ cls: "sl-kicker", text: "Strata Links" });
        t.createEl("h2", { cls: "sl-page-title", text: "Link past notes" });
        const open = this.rows.filter((r) => !r.status);
        const sureRows = open.filter((r) => r.adds.length);
        t.createDiv({
            cls: "sl-muted",
            text: this.scanning ? "Scanning your notes…" : `${(0, text_1.plural)(this.scanned, "note")} scanned · ${(0, text_1.plural)(this.rows.length, "note")} mention items that aren't linked yet. Only the properties at the top change — never the text.`,
        });
        const tools = head.createDiv({ cls: "sl-tools" });
        (0, ui_1.textButton)(tools, "Rescan", () => void this.scan());
        if (p.settings.useAI) {
            if (this.deep)
                (0, ui_1.textButton)(tools, `Stop (${this.deep.done}/${this.deep.total})`, () => this.deep && (this.deep.stop = true));
            else
                (0, ui_1.textButton)(tools, "Deep scan with AI", () => void this.deepScan());
        }
        if (sureRows.length)
            (0, ui_1.textButton)(tools, `Link ${(0, text_1.plural)(sureRows.length, "note")}`, async (e) => {
                e.currentTarget.disabled = true;
                for (const r of sureRows)
                    await this.apply(r);
                await p.saveState();
                new obsidian_1.Notice(`Strata Links: linked ${(0, text_1.plural)(sureRows.length, "note")} to their items.`);
                this.render();
            }, "mod-cta");
        this.renderNewItems(wrap);
        const list = wrap.createDiv({ cls: "sl-list" });
        if (!this.rows.length && !this.scanning) {
            const e = list.createDiv({ cls: "sl-empty" });
            (0, obsidian_1.setIcon)(e.createDiv({ cls: "sl-empty-icon" }), "check-circle-2");
            e.createDiv({ text: p.store.items.size ? "Every note is linked to the items it mentions." : "Add items to your tables first — then past notes can be linked to them." });
            if (!p.store.items.size)
                (0, ui_1.textButton)(e, "Open Items", () => void p.openItems(), "mod-cta");
        }
        for (const r of this.rows.slice(0, this.page * PAGE))
            this.renderRow(list, r);
        if (this.rows.length > this.page * PAGE)
            (0, ui_1.textButton)(wrap, `Show ${Math.min(PAGE, this.rows.length - this.page * PAGE)} more`, () => {
                this.page++;
                this.render();
            }, "is-ghost sl-more");
        el.scrollTop = scroll;
    }
    renderNewItems(wrap) {
        const p = this.plugin;
        const items = p.linker.newItems();
        if (!items.length)
            return;
        const box = wrap.createDiv({ cls: "sl-group" });
        const ht = box.createDiv({ cls: "sl-group-head" });
        ht.createDiv({ cls: "sl-group-title", text: "Named often, not in your tables" });
        ht.createDiv({ cls: "sl-muted sl-small", text: `Found by your local model ${p.settings.minNewMentions}+ times` });
        for (const u of items.slice(0, 20)) {
            const row = box.createDiv({ cls: "sl-row" });
            const main = row.createDiv({ cls: "sl-row-main" });
            main.createSpan({ cls: "sl-row-title", text: u.name });
            main.createSpan({ cls: "sl-muted sl-small", text: `${(0, text_1.plural)(u.mentions, "mention")} · ${(0, text_1.plural)(u.notes, "note")}` });
            const sel = row.createEl("select", { cls: "dropdown sl-select", attr: { "aria-label": `Table for ${u.name}` } });
            p.store.typeList().forEach((t) => sel.createEl("option", { text: t.name, value: t.id }));
            sel.value = u.type;
            (0, ui_1.textButton)(row, "Ignore", async () => {
                p.state.ignored.push(u.key);
                delete p.state.unknown[u.key];
                await p.saveState();
                this.render();
            }, "is-ghost");
            (0, ui_1.textButton)(row, "Add", async (e) => {
                e.currentTarget.disabled = true;
                try {
                    p.linker.createFromMention(null, sel.value, u.name);
                    await p.saveState();
                    await this.scan();
                }
                catch (err) {
                    p.handleError(err);
                }
            }, "mod-cta");
        }
    }
    renderRow(list, r) {
        const p = this.plugin;
        const store = p.store;
        const row = list.createDiv({ cls: `sl-erow${r.status ? " is-done" : ""}` });
        const top = row.createDiv({ cls: "sl-erow-top" });
        const a = top.createEl("a", { cls: "sl-row-title sl-note-link", text: r.file.basename, href: "#" });
        a.addEventListener("click", (e) => {
            e.preventDefault();
            void p.app.workspace.getLeaf(e.metaKey || e.ctrlKey ? "tab" : false).openFile(r.file);
        });
        top.createSpan({ cls: "sl-muted sl-small", text: (0, obsidian_1.moment)(r.file.stat.mtime).format("ll") });
        row.createDiv({ cls: "sl-snip", text: r.snippet });
        if (r.adds.length) {
            const chips = row.createDiv({ cls: "sl-chips" });
            chips.createSpan({ cls: "sl-muted sl-small", text: "Will link" });
            r.adds.forEach((it) => (0, ui_1.chip)(store, chips, it));
        }
        for (const m of r.ask) {
            const q = row.createDiv({ cls: "sl-ask" });
            if (m.state === "suggest" && m.target) {
                const it = store.get(m.target);
                const id = `sl-${r.file.path}-${m.id}`;
                const cb = q.createEl("input", { attr: { type: "checkbox", id, disabled: r.status ? "true" : null } });
                cb.checked = r.checked.has(m.id);
                const lab = q.createEl("label", { attr: { for: id } });
                lab.appendText(`“${m.text}” is `);
                if (it)
                    (0, ui_1.chip)(store, lab, it, it.name);
                q.createSpan({ cls: "sl-muted sl-small", text: m.why });
                cb.addEventListener("change", () => (cb.checked ? r.checked.add(m.id) : r.checked.delete(m.id)));
            }
            else if (m.state === "choose" && m.options) {
                q.createSpan({ text: `Which “${m.text}”?` });
                const sel = q.createEl("select", { cls: "dropdown sl-select", attr: { "aria-label": `Which ${m.text}`, disabled: r.status ? "true" : null } });
                sel.createEl("option", { text: "Leave out", value: "" });
                m.options.forEach((o) => sel.createEl("option", { text: store.get(o)?.name ?? o, value: o }));
                sel.value = r.picks.get(m.id) ?? "";
                sel.addEventListener("change", () => (sel.value ? r.picks.set(m.id, sel.value) : r.picks.delete(m.id)));
            }
            else if (m.state === "new") {
                const t = store.type(m.newType);
                q.createSpan({ text: `“${m.text}” is not in your tables` });
                q.createSpan({ cls: "sl-muted sl-small", text: m.why });
                if (t)
                    (0, ui_1.textButton)(q, `Add to ${t.name}`, async () => {
                        try {
                            p.linker.createFromMention(r.file.path, t.id, m.text);
                            await this.scan();
                        }
                        catch (e) {
                            p.handleError(e);
                        }
                    }, "is-ghost");
            }
        }
        const foot = row.createDiv({ cls: "sl-erow-foot" });
        if (r.status) {
            foot.createSpan({ cls: "sl-muted sl-small", text: r.status === "done" ? "✓ Linked" : "Skipped" });
            (0, ui_1.textButton)(foot, "Undo", () => void this.undo(r), "is-ghost");
            return;
        }
        (0, ui_1.textButton)(foot, "Skip", () => {
            r.status = "skip";
            this.render();
        }, "is-ghost");
        (0, ui_1.textButton)(foot, "Link", async (e) => {
            e.currentTarget.disabled = true;
            await this.apply(r);
            await p.saveState();
            this.render();
        }, "mod-cta");
    }
}
exports.EnhanceView = EnhanceView;
};
__defs["graph"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.GraphView = exports.GRAPH_VIEW = void 0;
/*
 * Item graph — 4.4.0 (4.3.1 + search, table filters, minimap, grouped inspector). Ported from the Strata Graph Test plugin, which renders correctly in Obsidian:
 *  - D3 force layout + SVG, drawn straight into this view's contentEl;
 *  - onOpen is fast and never waits for the vault: the graph is built from note properties first
 *    (synchronous, like the test), then refined from note text in the background;
 *  - a new view type id ("strata-links-graph"), so tabs saved by older versions are never reused;
 *  - self-healing: if anything detaches the view from its tab, it is put back and redrawn.
 */
const obsidian_1 = require("obsidian");
const d3 = require("./d3v3");
const __d3 = d3 && d3.default ? d3.default : d3;
const avatar_1 = require("./avatar");
const items_1 = require("./items");
const text_1 = require("./text");
const ui_1 = require("./ui");
exports.GRAPH_VIEW = "strata-links-graph";
const LOG = "[strata-links] graph";
const NOTE_CAP = 600;
let clipSeq = 0;

class GraphView extends obsidian_1.ItemView {
    constructor(leaf, plugin) {
        super(leaf);
        this.plugin = plugin;
        this.w = 0;
        this.h = 0;
        this.nodes = [];
        this.byId = new Map();
        this.links = [];
        this.nbr = new Map();
        this.force = null;
        this.selected = null;
        this.fitted = false;
        this.pendingFocus = null;
        this.token = 0;
        this.textLinks = null;
        this.timer = null;
        this.saveTimer = null;
        this.ro = null;
        this.off = null;
        this.clipId = `sl-gclip-${++clipSeq}`;
    }
    getViewType() { return exports.GRAPH_VIEW; }
    getDisplayText() { return "Item graph"; }
    getIcon() { return "waypoints"; }
    get gs() { return this.plugin.state.graph; }

    async onOpen() {
        console.log(LOG, "open");
        this.render();
        this.off = this.plugin.onChange(() => this.schedule(400));
        this.registerEvent(this.app.metadataCache.on("changed", () => this.schedule(1500)));
        this.registerEvent(this.app.workspace.on("layout-change", () => this.heal()));
        this.registerInterval(window.setInterval(() => this.heal(), 1500));
    }

    async onClose() {
        this.force?.stop();
        this.ro?.disconnect();
        this.off?.();
        this.token++;
        if (this.timer) window.clearTimeout(this.timer);
        if (this.saveTimer) { window.clearTimeout(this.saveTimer); this.saveLayout(); }
    }

    onResize() { this.heal(); this.measure(); }

    /** If something removed this view from its tab, put it back; if the graph was wiped, draw it again. */
    heal() {
        if (this.embedded) {
            if (this.containerEl.isConnected && !this.contentEl.querySelector(".sl-g2")) this.render();
            else this.measure();
            return;
        }
        const lc = this.leaf && this.leaf.containerEl;
        if (lc && lc.isConnected && !lc.contains(this.containerEl)) {
            lc.appendChild(this.containerEl);
            console.log(LOG, "re-attached to its tab");
            this.render();
            return;
        }
        if (this.containerEl.isConnected && !this.contentEl.querySelector(".sl-g2")) this.render();
        else this.measure();
    }

    /** Builds the whole view (chrome + graph). Safe to call again at any time. */
    render() {
        try {
            this.force?.stop();
            this.ro?.disconnect();
            const root = this.contentEl;
            root.empty();
            root.addClass("sl-g2-host");
            this.root = root.createDiv({ cls: "sl-g2", attr: { tabindex: "0" } });
            this.stage = this.root.createDiv({ cls: "sl-g2-stage" });
            this.svg = __d3.select(this.stage).append("svg").attr("class", "sl-g2-svg");
            this.svg.append("defs").append("clipPath").attr("id", this.clipId).append("circle").attr({ cx: 0, cy: 0, r: 18 });
            this.layer = this.svg.append("g");
            this.linkLayer = this.layer.append("g");
            this.nodeLayer = this.layer.append("g");
            this.zoom = __d3.behavior.zoom().scaleExtent([0.05, 5]).on("zoom", () => {
                this.layer.attr("transform", `translate(${__d3.event.translate})scale(${__d3.event.scale})`);
                this.zoomLabel && this.zoomLabel.setText(`${Math.round(__d3.event.scale * 100)}%`);
                this.drawMiniSoon();
            });
            this.svg.call(this.zoom).on("dblclick.zoom", null);
            this.svg.on("click", () => {
                if (__d3.event.defaultPrevented) return;
                if (__d3.event.target === this.svg.node()) this.select(null);
            });
            this.chrome();
            this.ro = new ResizeObserver(() => this.measure());
            this.ro.observe(this.stage);
            this.measure();
            this.rebuild(true);
            void this.refineFromText();
        }
        catch (e) {
            this.showError(e);
        }
    }

    chrome() {
        const top = this.root.createDiv({ cls: "sl-g2-panel sl-g2-top" });
        const t = top.createDiv({ cls: "sl-g2-title" });
        (0, obsidian_1.setIcon)(t.createSpan({ cls: "sl-g2-ic" }), "waypoints");
        t.createSpan({ text: "Item graph" });
        const seg = top.createDiv({ cls: "sl-g2-seg" });
        for (const [mode, label] of [["notes", "Notes & items"], ["items", "Items only"]]) {
            const b = seg.createEl("button", { text: label, attr: { type: "button", "aria-pressed": String(this.gs.mode === mode) } });
            b.addEventListener("click", () => {
                this.gs.mode = mode;
                this.plugin.saveSoon();
                seg.querySelectorAll("button").forEach((x) => x.setAttr("aria-pressed", String(x === b)));
                this.drawFilters();
                this.rebuild(true);
            });
        }
        this.filterBox = top.createDiv({ cls: "sl-g2-filters", attr: { role: "group", "aria-label": "Show tables" } });
        this.drawFilters();
        // Search (top right)
        const sr = this.root.createDiv({ cls: "sl-g2-panel sl-g2-search" });
        (0, obsidian_1.setIcon)(sr.createSpan({ cls: "sl-g2-sic" }), "search");
        this.searchIn = sr.createEl("input", { attr: { type: "search", placeholder: "Find an item or note", "aria-label": "Find an item or note", autocomplete: "off" } });
        this.results = this.root.createDiv({ cls: "sl-g2-panel sl-g2-results", attr: { role: "listbox" } });
        this.results.toggle(false);
        this.resultIdx = 0;
        this.searchIn.addEventListener("input", () => { this.resultIdx = 0; this.drawResults(); });
        this.searchIn.addEventListener("keydown", (e) => this.onSearchKey(e));
        // Minimap (bottom right)
        const mm = this.root.createDiv({ cls: "sl-g2-panel sl-g2-mini" });
        this.mini = mm.createEl("canvas", { attr: { width: "336", height: "208", role: "img", "aria-label": "Minimap — click to move there" } });
        this.mini.addEventListener("click", (e) => this.onMiniClick(e));
        const bar = this.root.createDiv({ cls: "sl-g2-zoom" });
        const btn = (icon, label, run) => {
            const b = bar.createEl("button", { attr: { type: "button", "aria-label": label, title: label } });
            (0, obsidian_1.setIcon)(b, icon);
            b.addEventListener("click", run);
        };
        btn("minus", "Zoom out", () => this.zoomBy(1 / 1.25));
        this.zoomLabel = bar.createEl("span", { cls: "sl-g2-pct", text: "100%" });
        btn("plus", "Zoom in", () => this.zoomBy(1.25));
        btn("maximize", "Fit", () => this.fit(true));
        btn("refresh-cw", "Re-layout", () => this.relayout());
        this.info = this.root.createDiv({ cls: "sl-g2-info" });
        this.inspector = this.root.createDiv({ cls: "sl-g2-panel sl-g2-insp" });
        this.inspector.toggle(false);
        this.root.addEventListener("keydown", (e) => {
            if (e.target && e.target.tagName === "INPUT") return;
            if (e.key === "0") this.fit(true);
            else if (e.key === "f") { e.preventDefault(); this.searchIn.focus(); }
            else if (e.key === "Escape") this.select(null);
        });
    }

    schedule(ms) {
        if (this.timer) window.clearTimeout(this.timer);
        this.timer = window.setTimeout(() => {
            this.timer = null;
            this.rebuild(false);
            void this.refineFromText();
        }, ms);
    }

    /* ------------------------------------------------------------------ data */

    /** Notes → items, from note properties (instant) merged with what was found in note text. */
    rebuild(refit) {
        this.build(refit);
    }
    /** Switches mode from outside (e.g. “Local graph” from a note). */
    setMode(mode) {
        if (this.gs.mode === mode) return void this.rebuild(true);
        this.gs.mode = mode;
        this.plugin.saveSoon();
        this.render();
    }
    noteLinks() {
        const store = this.plugin.store;
        const types = store.typeList();
        const out = new Map();
        for (const f of this.app.vault.getMarkdownFiles()) {
            if (!this.plugin.inScope(f)) continue;
            const fm = this.app.metadataCache.getFileCache(f)?.frontmatter;
            const ids = new Set();
            if (fm)
                for (const t of types) {
                    if (!t.property) continue;
                    for (const v of (0, text_1.toList)(fm[t.property])) {
                        const it = store.byName(((0, text_1.linkPath)(v) ?? v).split("/").pop() ?? v);
                        if (it && it.type === t.id) ids.add(it.id);
                    }
                }
            const extra = this.textLinks?.get(f.path);
            if (extra) extra.forEach((id) => ids.add(id));
            if (ids.size) out.set(f.path, { file: f, ids });
        }
        return [...out.values()].sort((a, b) => b.file.stat.mtime - a.file.stat.mtime);
    }

    /** Reads note text in the background (never blocks opening) and redraws when done. */
    async refineFromText() {
        const token = ++this.token;
        const files = this.app.vault.getMarkdownFiles().filter((f) => this.plugin.inScope(f)).sort((a, b) => b.stat.mtime - a.stat.mtime).slice(0, 3000);
        const found = new Map();
        for (let i = 0; i < files.length; i++) {
            if (token !== this.token) return;
            const f = files[i];
            try {
                const body = (0, text_1.splitFrontmatter)(await this.app.vault.cachedRead(f)).body;
                const ids = new Set();
                for (const g of this.plugin.linker.linked(f.path, body).groups) for (const e of g.entries) ids.add(e.item.id);
                if (ids.size) found.set(f.path, ids);
            }
            catch { /* skip unreadable note */ }
            if (i % 80 === 79) await new Promise((r) => window.setTimeout(r, 0));
        }
        if (token !== this.token) return;
        this.textLinks = found;
        this.build(false);
    }

    build(refit) {
        const store = this.plugin.store;
        const gs = this.gs;
        const pinned = new Set(gs.pinned);
        const prev = this.byId;
        const nodes = [];
        const byId = new Map();
        const add = (n) => {
            const old = prev.get(n.id);
            // “This note” uses its own, temporary layout: global positions and pins don't apply.
            const saved = gs.pos[n.id];
            n.x = old ? old.x : saved ? saved[0] : (Math.random() - 0.5) * 400;
            n.y = old ? old.y : saved ? saved[1] : (Math.random() - 0.5) * 400;
            n.fixed = pinned.has(n.id);
            nodes.push(n);
            byId.set(n.id, n);
            return n;
        };
        const hidden = new Set(gs.hidden);
        for (const it of store.list()) if (!hidden.has(it.type)) add({ id: `i:${it.id}`, kind: "item", item: it, display: store.typeOf(it).display, label: store.label(it) });
        const links = [];
        const seen = new Map();
        const link = (a, b, kind) => {
            if (a === b) return;
            const key = a.id < b.id ? `${a.id}|${b.id}|${kind}` : `${b.id}|${a.id}|${kind}`;
            const l = seen.get(key);
            if (l) return void l.w++;
            const nl = { source: a, target: b, kind, w: 1 };
            seen.set(key, nl);
            links.push(nl);
        };
        const notes = this.noteLinks();
        if (gs.mode === "items") {
            for (const nl of notes) {
                const its = [...nl.ids].map((id) => byId.get(`i:${id}`)).filter(Boolean);
                for (let i = 0; i < its.length; i++) for (let j = i + 1; j < its.length; j++) link(its[i], its[j], "co");
            }
        }
        else if (!hidden.has("note")) {
            for (const nl of notes.slice(0, NOTE_CAP)) {
                const its = [...nl.ids].map((id) => byId.get(`i:${id}`)).filter(Boolean);
                if (!its.length) continue;
                const n = add({ id: `n:${nl.file.path}`, kind: "note", file: nl.file, display: "note", label: nl.file.basename });
                its.forEach((it) => link(n, it, "mention"));
            }
        }
        for (const n of nodes) {
            if (!n.item) continue;
            for (const f of store.typeOf(n.item).fields) {
                if (f.type !== "ref") continue;
                for (const v of (0, items_1.values)(n.item, f.id)) {
                    const o = byId.get(`i:${v}`);
                    if (o) link(n, o, "ref");
                }
            }
        }
        this.nodes = nodes;
        this.byId = byId;
        this.links = links;
        this.nbr = new Map(nodes.map((n) => [n, new Set()]));
        for (const l of links) { this.nbr.get(l.source).add(l.target); this.nbr.get(l.target).add(l.source); }
        if (this.selected) this.selected = byId.get(this.selected.id) ?? null;
        this.draw();
        this.layout(refit || !prev.size);
        this.status(notes.length, nodes.length);
        if (this.pendingFocus) this.focusNode(this.pendingFocus);
        console.log(LOG, `drawn: ${nodes.length} nodes, ${links.length} links, view ${this.w}×${this.h}`);
    }

    draw() {
        const store = this.plugin.store;
        this.linkLayer.selectAll("line").remove();
        this.linkSel = this.linkLayer.selectAll("line").data(this.links).enter().append("line")
            .attr("class", (l) => `sl-g2-link is-${l.kind}`)
            .style("stroke-width", (l) => (l.kind === "co" ? `${Math.min(4, 0.8 + l.w * 0.45)}px` : null));
        this.nodeLayer.selectAll("g").remove();
        const g = this.nodeLayer.selectAll("g").data([...this.nodes].sort((a, b) => (a.kind === "item") - (b.kind === "item")), (n) => n.id)
            .enter().append("g")
            .attr("class", (n) => `sl-g2-node is-${n.kind} is-${n.display}${n.center ? " is-center" : n.fixed ? " is-pinned" : ""}`);
        g.append("circle").attr({ class: "sl-g2-hit", r: (n) => (n.kind === "note" ? 16 : 24) });
        // People: the same avatar badge as in notes and tables.
        const badge = g.filter((n) => n.display === "badge");
        badge.append("circle").attr({ class: "sl-g2-ring", r: 20 });
        badge.append("image")
            .attr({ x: -18, y: -18, width: 36, height: 36, "clip-path": `url(#${this.clipId})` })
            .attr("href", (n) => (0, avatar_1.avatarUri)(n.item.seed || n.item.name));
        const tag = g.filter((n) => n.display === "tag");
        // Project: a round badge with the item's Carbon icon, in its color.
        tag.append("circle").attr({ class: "sl-g2-base", r: 20 });
        tag.append("circle").attr({ class: "sl-g2-tint", r: 20 }).style("fill", (n) => store.color(n.item));
        const icons = require("./icons");
        tag.append("g")
            .attr({ class: "sl-g2-pic", transform: "translate(-11,-11) scale(0.6875)" })
            .style("color", (n) => store.color(n.item))
            .each(function (n) { icons.renderInto(this, store.icon(n.item)); });
        const mono = g.filter((n) => n.display === "monogram");
        mono.append("rect").attr({ class: "sl-g2-mono", x: -18, y: -18, width: 36, height: 36, rx: 9 }).style("fill", (n) => store.color(n.item));
        mono.append("text").attr({ class: (n) => `sl-g2-mono-t${store.short(n.item).length >= 3 ? " is-3" : ""}`, dy: "0.35em" }).text((n) => store.short(n.item));
        g.filter((n) => n.kind === "note").append("path").attr({ class: "sl-g2-page", d: "M-7,-9 H3 L7,-5 V9 H-7 Z M3,-9 V-5 H7" });
        g.append("text").attr({ class: "sl-g2-label", dy: (n) => (n.kind === "note" ? 22 : 34) }).text((n) => n.label);
        g.on("click", (n) => {
            if (__d3.event.defaultPrevented) return;
            __d3.event.stopPropagation();
            this.select(this.selected === n ? null : n);
        }).on("dblclick", (n) => {
            __d3.event.stopPropagation();
            if (n.file) void this.app.workspace.getLeaf(false).openFile(n.file);
            else if (n.item) void this.plugin.revealItem(n.item.id);
        });
        this.nodeSel = g;
        this.applyFocus();
    }

    layout(refit) {
        this.force?.stop();
        this.force = __d3.layout.force()
            .nodes(this.nodes).links(this.links)
            .size([0, 0])
            .linkDistance((l) => (l.kind === "mention" ? 100 : l.kind === "ref" ? 160 : 140))
            .linkStrength(0.6)
            .charge((n) => (n.kind === "note" ? -260 : -1000))
            .chargeDistance(1000)
            .gravity(0.05)
            .friction(0.85)
            .on("tick", () => this.paint())
            .on("end", () => this.scheduleSave());
        let dragged = null;
        this.nodeSel.call(this.force.drag()
            .on("dragstart", () => { __d3.event.sourceEvent.stopPropagation(); dragged = null; })
            .on("drag", (n) => {
                if (dragged === n) return;
                dragged = n;
                n.fixed = true;
                this.nodeSel.filter((x) => x === n).classed("is-pinned", true);
            })
            .on("dragend", (n) => {
                if (dragged !== n) return;
                this.gs.pinned = [...new Set([...this.gs.pinned, n.id])];
                this.scheduleSave();
            }));
        this.force.start();
        // Settle before the first frame, then let D3 finish smoothly (same approach as the graph test).
        for (let i = 0, t0 = performance.now(); i < 300 && performance.now() - t0 < 250; i++) this.force.tick();
        this.paint();
        this.force.alpha(0.03);
        if (refit || !this.fitted) this.fit(false);
    }

    paint() {
        this.drawMiniSoon();
        if (!this.linkSel) return;
        this.linkSel.attr({ x1: (l) => l.source.x, y1: (l) => l.source.y, x2: (l) => l.target.x, y2: (l) => l.target.y });
        this.nodeSel.attr("transform", (n) => `translate(${n.x},${n.y})`);
    }

    relayout() {
        for (const n of this.nodes) { n.fixed = false; n.x = (Math.random() - 0.5) * 400; n.y = (Math.random() - 0.5) * 400; }
        this.gs.pinned = [];
        this.gs.pos = {};
        this.draw();
        this.layout(true);
    }

    /* ------------------------------------------------------------------ view */

    measure() {
        if (!this.stage) return;
        const r = this.stage.getBoundingClientRect();
        this.w = Math.round(r.width);
        this.h = Math.round(r.height);
        this.svg.attr("width", this.w).attr("height", this.h);
        if (this.w > 0 && this.h > 0 && !this.fitted && this.nodes.length) this.fit(false);
    }

    fit(animate) {
        if (!this.nodes.length) return;
        if (this.w <= 0 || this.h <= 0) { this.fitted = false; return; }
        const xs = this.nodes.map((n) => n.x), ys = this.nodes.map((n) => n.y);
        const x0 = Math.min(...xs) - 40, x1 = Math.max(...xs) + 40, y0 = Math.min(...ys) - 30, y1 = Math.max(...ys) + 50;
        const top = 64, bottom = 70;
        const k = Math.max(0.05, Math.min(1.3, (this.w - 40) / (x1 - x0), (this.h - top - bottom) / (y1 - y0)));
        this.zoom.translate([this.w / 2 - ((x0 + x1) / 2) * k, top + (this.h - top - bottom) / 2 - ((y0 + y1) / 2) * k]).scale(k);
        (animate ? this.svg.transition().duration(300) : this.svg).call(this.zoom.event);
        this.fitted = true;
    }

    zoomBy(f) {
        const k0 = this.zoom.scale(), k = Math.max(0.05, Math.min(5, k0 * f));
        const [tx, ty] = this.zoom.translate(), cx = this.w / 2, cy = this.h / 2;
        this.zoom.translate([cx - ((cx - tx) / k0) * k, cy - ((cy - ty) / k0) * k]).scale(k);
        this.svg.transition().duration(200).call(this.zoom.event);
    }

    focusNode(id) {
        const n = this.byId.get(id);
        if (!n) { this.pendingFocus = id; return; }
        this.pendingFocus = null;
        this.select(n);
        if (this.w > 0) {
            const k = Math.max(this.zoom.scale(), 1);
            this.zoom.translate([this.w / 2 - n.x * k, this.h / 2 - n.y * k]).scale(k);
            this.svg.transition().duration(300).call(this.zoom.event);
        }
    }

    select(n) {
        this.selected = n;
        this.applyFocus();
        this.renderInspector();
    }

    applyFocus() {
        if (!this.nodeSel) return;
        const n = this.selected, near = n ? this.nbr.get(n) ?? new Set() : null;
        this.svg.classed("has-focus", !!n);
        this.nodeSel.classed("is-lit", (x) => !!n && (x === n || near.has(x))).classed("is-selected", (x) => x === n);
        this.linkSel.classed("is-lit", (l) => !!n && (l.source === n || l.target === n));
    }

    renderInspector() {
        const el = this.inspector, n = this.selected;
        el.empty();
        el.toggle(!!n);
        if (!n) return;
        const store = this.plugin.store;
        const head = el.createDiv({ cls: "sl-g2-ihead" });
        if (!n.item) (0, obsidian_1.setIcon)(head.createDiv({ cls: "sl-g2-inoteic" }), "file-text");
        if (n.item) (0, ui_1.itemVisual)(store, head, n.item, 32);
        const t = head.createDiv({ cls: "sl-g2-ititle" });
        t.createDiv({ cls: "sl-g2-iname", text: n.item ? n.item.name : n.label });
        t.createDiv({ cls: "sl-muted sl-small", text: n.item ? store.typeOf(n.item).singular : "Note" });
        const x = head.createEl("button", { cls: "sl-g2-iclose", attr: { type: "button", "aria-label": "Clear selection" } });
        (0, obsidian_1.setIcon)(x, "x");
        x.addEventListener("click", () => this.select(null));
        const near = [...(this.nbr.get(n) ?? [])];
        el.createDiv({ cls: "sl-muted sl-small", text: (0, text_1.plural)(near.length, "connection") });
        for (const ty of store.typeList()) {
            const list = near.filter((m) => m.item && m.item.type === ty.id);
            if (!list.length) continue;
            const h = el.createDiv({ cls: "sl-g2-ih" });
            h.createSpan({ cls: "sl-g2-dot" }).setCssProps({ background: ty.color });
            h.appendText(`${ty.name} · ${list.length}`);
            const chips = el.createDiv({ cls: "sl-g2-ichips" });
            for (const m of list.slice(0, 40)) {
                const c = (0, ui_1.chip)(store, chips, m.item);
                c.setAttr("role", "button");
                c.setAttr("tabindex", "0");
                c.addEventListener("click", () => this.focusNode(m.id));
                c.addEventListener("keydown", (e) => { if (e.key === "Enter") this.focusNode(m.id); });
            }
        }
        const notes = near.filter((x) => x.file).sort((a, b) => b.file.stat.mtime - a.file.stat.mtime);
        if (notes.length) {
            const h = el.createDiv({ cls: "sl-g2-ih" });
            h.createSpan({ cls: "sl-g2-notedot" });
            h.appendText(`Notes · ${notes.length}`);
            for (const m of notes.slice(0, 30)) {
                const r = el.createEl("button", { cls: "sl-g2-inote", attr: { type: "button", title: "Click to center · double-click to open" } });
                (0, obsidian_1.setIcon)(r.createSpan({ cls: "sl-g2-nic" }), "file-text");
                r.createSpan({ text: m.label });
                r.addEventListener("click", () => this.focusNode(m.id));
                r.addEventListener("dblclick", () => void this.app.workspace.getLeaf(false).openFile(m.file));
            }
            if (notes.length > 30) el.createDiv({ cls: "sl-muted sl-small", text: `+${notes.length - 30} more` });
        }
        if (!near.length) el.createDiv({ cls: "sl-muted sl-small", text: n.item ? `No note mentions ${n.item.name} yet.` : "This note links no items." });
        const foot = el.createDiv({ cls: "sl-g2-ifoot" });
        (0, ui_1.textButton)(foot, n.file ? "Open note" : "Open in Items", () => {
            if (n.file) void this.app.workspace.getLeaf(false).openFile(n.file);
            else void this.plugin.revealItem(n.item.id);
        }, "mod-cta");
    }

    status(noteCount, nodeCount) {
        if (!this.info) return;
        if (!this.plugin.store.items.size) this.info.setText("Your item tables are empty — add items in Items, then the graph shows them.");
        else if (!noteCount) this.info.setText("No note mentions your items yet — write their names in a note, or use Settings → Link past notes.");
        else this.info.setText("Drag to pan · scroll to zoom · drag a node to pin it · double-click to open");
    }

    drawFilters() {
        const box = this.filterBox;
        if (!box) return;
        box.empty();
        const hidden = new Set(this.gs.hidden);
        const add = (id, label, dot) => {
            const on = !hidden.has(id);
            const b = box.createEl("button", { cls: "sl-g2-chip", attr: { type: "button", "aria-pressed": String(on), title: on ? `Hide ${label}` : `Show ${label}` } });
            dot(b);
            b.createSpan({ text: label });
            b.addEventListener("click", () => {
                const h = new Set(this.gs.hidden);
                if (h.has(id)) h.delete(id); else h.add(id);
                this.gs.hidden = [...h];
                this.plugin.saveSoon();
                this.drawFilters();
                this.build(false);
            });
        };
        for (const t of this.plugin.store.typeList()) add(t.id, t.name, (b) => b.createSpan({ cls: "sl-g2-dot" }).setCssProps({ background: t.color }));
        if (this.gs.mode !== "items") add("note", "Notes", (b) => b.createSpan({ cls: "sl-g2-notedot" }));
    }

    matches() {
        const q = this.searchIn.value.trim().toLowerCase();
        if (!q) return [];
        return this.nodes
            .filter((n) => n.label.toLowerCase().includes(q) || (n.item && (n.item.name.toLowerCase().includes(q) || n.item.aliases.some((a) => a.toLowerCase().includes(q)))))
            .sort((a, b) => (b.kind === "item") - (a.kind === "item") || b.label.toLowerCase().startsWith(q) - a.label.toLowerCase().startsWith(q) || a.label.localeCompare(b.label))
            .slice(0, 8);
    }

    drawResults() {
        const list = this.matches();
        const box = this.results;
        box.empty();
        box.toggle(!!this.searchIn.value.trim());
        if (!list.length) { box.createDiv({ cls: "sl-muted sl-small sl-g2-noresult", text: "No match in the graph" }); return; }
        this.resultIdx = Math.min(this.resultIdx, list.length - 1);
        list.forEach((n, i) => {
            const r = box.createEl("button", { cls: `sl-g2-res${i === this.resultIdx ? " is-active" : ""}`, attr: { type: "button", role: "option", "aria-selected": String(i === this.resultIdx) } });
            if (n.item) (0, ui_1.chip)(this.plugin.store, r, n.item, n.item.name);
            else { (0, obsidian_1.setIcon)(r.createSpan({ cls: "sl-g2-nic" }), "file-text"); r.createSpan({ text: n.label }); }
            r.addEventListener("mousedown", (e) => e.preventDefault());
            r.addEventListener("click", () => this.pick(n));
        });
    }

    onSearchKey(e) {
        const list = this.matches();
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            if (!list.length) return;
            this.resultIdx = (this.resultIdx + (e.key === "ArrowDown" ? 1 : -1) + list.length) % list.length;
            this.drawResults();
        }
        else if (e.key === "Enter") {
            e.preventDefault();
            const n = list[this.resultIdx];
            if (n) this.pick(n);
        }
        else if (e.key === "Escape") {
            this.searchIn.value = "";
            this.results.toggle(false);
            this.root.focus();
        }
    }

    pick(n) {
        this.searchIn.value = "";
        this.results.toggle(false);
        this.focusNode(n.id);
    }

    miniT() {
        const W = 168, H = 104, pad = 10;
        let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
        for (const n of this.nodes) { x0 = Math.min(x0, n.x); y0 = Math.min(y0, n.y); x1 = Math.max(x1, n.x); y1 = Math.max(y1, n.y); }
        if (!this.nodes.length) { x0 = y0 = -100; x1 = y1 = 100; }
        x0 -= 30; y0 -= 30; x1 += 30; y1 += 40;
        const s = Math.min((W - pad * 2) / Math.max(1, x1 - x0), (H - pad * 2) / Math.max(1, y1 - y0));
        return { x0, y0, s, ox: (W - (x1 - x0) * s) / 2, oy: (H - (y1 - y0) * s) / 2, W, H };
    }

    drawMiniSoon() {
        if (this.miniFrame) return;
        this.miniFrame = window.requestAnimationFrame(() => { this.miniFrame = 0; this.drawMini(); });
    }

    drawMini() {
        const c = this.mini && this.mini.getContext("2d");
        if (!c) return;
        const { x0, y0, s, ox, oy, W, H } = this.miniT();
        c.setTransform(2, 0, 0, 2, 0, 0);
        c.clearRect(0, 0, W, H);
        const store = this.plugin.store;
        for (const n of this.nodes) {
            c.fillStyle = n.item ? store.color(n.item) : "rgba(127,127,127,0.55)";
            const sz = n.kind === "item" ? 3.4 : 1.8;
            c.fillRect(ox + (n.x - x0) * s - sz / 2, oy + (n.y - y0) * s - sz / 2, sz, sz);
        }
        if (this.w <= 0 || !this.zoom) return;
        const [tx, ty] = this.zoom.translate(), k = this.zoom.scale();
        const vx = ox + (-tx / k - x0) * s, vy = oy + (-ty / k - y0) * s;
        const rx = Math.max(1, vx), ry = Math.max(1, vy), rx1 = Math.min(W - 1, vx + (this.w / k) * s), ry1 = Math.min(H - 1, vy + (this.h / k) * s);
        if (rx1 <= rx || ry1 <= ry || (rx <= 1 && ry <= 1 && rx1 >= W - 1 && ry1 >= H - 1)) return;
        c.fillStyle = "rgba(13,153,255,0.08)";
        c.strokeStyle = "#0d99ff";
        c.lineWidth = 1;
        c.fillRect(rx, ry, rx1 - rx, ry1 - ry);
        c.strokeRect(rx + 0.5, ry + 0.5, rx1 - rx - 1, ry1 - ry - 1);
    }

    onMiniClick(e) {
        const r = this.mini.getBoundingClientRect();
        const { x0, y0, s, ox, oy } = this.miniT();
        const wx = x0 + ((e.clientX - r.left) * (168 / r.width) - ox) / s;
        const wy = y0 + ((e.clientY - r.top) * (104 / r.height) - oy) / s;
        const k = this.zoom.scale();
        this.zoom.translate([this.w / 2 - wx * k, this.h / 2 - wy * k]);
        this.svg.transition().duration(250).call(this.zoom.event);
    }

    showError(e) {
        console.error(LOG, e);
        this.contentEl.empty();
        const box = this.contentEl.createDiv({ cls: "sl-empty" });
        box.createDiv({ cls: "sl-sec-title", text: "The item graph could not be shown" });
        box.createDiv({ cls: "sl-muted sl-small", text: (e && e.message) || String(e) });
        (0, ui_1.textButton)(box, "Try again", () => this.render(), "mod-cta");
    }

    scheduleSave() {
        if (this.saveTimer) window.clearTimeout(this.saveTimer);
        this.saveTimer = window.setTimeout(() => { this.saveTimer = null; this.saveLayout(); }, 700);
    }

    saveLayout() {
        const pos = this.gs.pos;
        for (const n of this.nodes) if (Number.isFinite(n.x) && Number.isFinite(n.y)) pos[n.id] = [Math.round(n.x), Math.round(n.y)];
        this.plugin.saveSoon();
    }
}
exports.GraphView = GraphView;
};
__defs["icons"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.CARBON_LOADED = exports.DEFAULT_PROJECT_ICON = exports.ICONS = void 0;
exports.iconEl = iconEl;
exports.renderInto = renderInto;
exports.iconMarkup = iconMarkup;
/*
 * Project icons — IBM Carbon (@carbon/icons, Apache-2.0), 32 px size.
 *
 * Official artwork is injected below by `node tools/add-carbon-icons.mjs` (after `npm i @carbon/icons`),
 * which imports each icon the Carbon way:
 *     import Rocket32 from '@carbon/icons/es/rocket/32';
 * and stores its descriptor { elem: 'svg', attrs, content: [{ elem: 'path', attrs: { d } }, …] }.
 * Until then, the outline paths below (redrawn on Carbon's 32 px grid) are used as a fallback.
 */
const CARBON = /*@carbon-icons:start*/{"portfolio":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M28,10H22V6a2,2,0,0,0-2-2H12a2,2,0,0,0-2,2v4H4a2,2,0,0,0-2,2V26a2,2,0,0,0,2,2H28a2,2,0,0,0,2-2V12A2,2,0,0,0,28,10ZM12,6h8v4H12ZM4,26V12H28V26Z"},"content":[]}]},"folder":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M11.17,6l3.42,3.41.58.59H28V26H4V6h7.17m0-2H4A2,2,0,0,0,2,6V26a2,2,0,0,0,2,2H28a2,2,0,0,0,2-2V10a2,2,0,0,0-2-2H16L12.59,4.59A2,2,0,0,0,11.17,4Z"},"content":[]}]},"rocket":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M6.34 19H17.65V21H6.34z","transform":"rotate(-45 11.995 20.002)"},"content":[]},{"elem":"path","attrs":{"d":"M17,30a1,1,0,0,1-.37-.07,1,1,0,0,1-.62-.79l-1-7,2-.28.75,5.27L21,24.52V17a1,1,0,0,1,.29-.71l4.07-4.07A8.94,8.94,0,0,0,28,5.86V4H26.14a8.94,8.94,0,0,0-6.36,2.64l-4.07,4.07A1,1,0,0,1,15,11H7.48L4.87,14.26l5.27.75-.28,2-7-1a1,1,0,0,1-.79-.62,1,1,0,0,1,.15-1l4-5A1,1,0,0,1,7,9h7.59l3.77-3.78A10.92,10.92,0,0,1,26.14,2H28a2,2,0,0,1,2,2V5.86a10.92,10.92,0,0,1-3.22,7.78L23,17.41V25a1,1,0,0,1-.38.78l-5,4A1,1,0,0,1,17,30Z"},"content":[]}]},"chart--line":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M4.67,28l6.39-12,7.3,6.49a2,2,0,0,0,1.7.47,2,2,0,0,0,1.42-1.07L27,10.9,25.18,10,19.69,21l-7.3-6.49A2,2,0,0,0,10.71,14a2,2,0,0,0-1.42,1L4,25V2H2V28a2,2,0,0,0,2,2H30V28Z"},"content":[]}]},"data--base":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M24,3H8A2,2,0,0,0,6,5V27a2,2,0,0,0,2,2H24a2,2,0,0,0,2-2V5A2,2,0,0,0,24,3Zm0,2v6H8V5ZM8,19V13H24v6Zm0,8V21H24v6Z"},"content":[]},{"elem":"circle","attrs":{"cx":"11","cy":"8","r":"1"},"content":[]},{"elem":"circle","attrs":{"cx":"11","cy":"16","r":"1"},"content":[]},{"elem":"circle","attrs":{"cx":"11","cy":"24","r":"1"},"content":[]}]},"cloud":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M16,7h0a7.66,7.66,0,0,1,1.51.15,8,8,0,0,1,6.35,6.34l.26,1.35,1.35.24a5.5,5.5,0,0,1-1,10.92H7.5a5.5,5.5,0,0,1-1-10.92l1.34-.24.26-1.35A8,8,0,0,1,16,7m0-2a10,10,0,0,0-9.83,8.12A7.5,7.5,0,0,0,7.49,28h17a7.5,7.5,0,0,0,1.32-14.88,10,10,0,0,0-7.94-7.94A10.27,10.27,0,0,0,16,5Z"},"content":[]}]},"code":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M31 16 24 23 22.59 21.59 28.17 16 22.59 10.41 24 9 31 16z"},"content":[]},{"elem":"path","attrs":{"d":"M1 16 8 9 9.41 10.41 3.83 16 9.41 21.59 8 23 1 16z"},"content":[]},{"elem":"path","attrs":{"d":"M5.91 15H26.080000000000002V17H5.91z","transform":"rotate(-75 15.996 16)"},"content":[]}]},"document":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M25.7,9.3l-7-7C18.5,2.1,18.3,2,18,2H8C6.9,2,6,2.9,6,4v24c0,1.1,0.9,2,2,2h16c1.1,0,2-0.9,2-2V10C26,9.7,25.9,9.5,25.7,9.3\tz M18,4.4l5.6,5.6H18V4.4z M24,28H8V4h8v6c0,1.1,0.9,2,2,2h6V28z"},"content":[]},{"elem":"path","attrs":{"d":"M10 22H22V24H10z"},"content":[]},{"elem":"path","attrs":{"d":"M10 16H22V18H10z"},"content":[]}]},"flag":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M6,30H4V2H28l-5.8,9L28,20H6ZM6,18H24.33L19.8,11l4.53-7H6Z"},"content":[]}]},"idea":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M11 24H21V26H11z"},"content":[]},{"elem":"path","attrs":{"d":"M13 28H19V30H13z"},"content":[]},{"elem":"path","attrs":{"d":"M16,2A10,10,0,0,0,6,12a9.19,9.19,0,0,0,3.46,7.62c1,.93,1.54,1.46,1.54,2.38h2c0-1.84-1.11-2.87-2.19-3.86A7.2,7.2,0,0,1,8,12a8,8,0,0,1,16,0,7.2,7.2,0,0,1-2.82,6.14c-1.07,1-2.18,2-2.18,3.86h2c0-.92.53-1.45,1.54-2.39A9.18,9.18,0,0,0,26,12,10,10,0,0,0,16,2Z"},"content":[]}]},"aim":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M17,30h-2v-2.041c-5.8208-.4824-10.4761-5.1387-10.9585-10.959h-2.0415v-2h2.0415c.4824-5.8208,5.1377-10.4761,10.9585-10.9585v-2.0415h2v2.0415c5.8203.4824,10.4766,5.1377,10.959,10.9585h2.041v2h-2.041c-.4824,5.8203-5.1387,10.4766-10.959,10.959v2.041ZM15,22h2v3.9502c4.7168-.4707,8.4795-4.2334,8.9502-8.9502h-3.9502v-2h3.9502c-.4707-4.7173-4.2334-8.48-8.9502-8.9502v3.9502h-2v-3.9502c-4.7173.4702-8.48,4.2329-8.9502,8.9502h3.9502v2h-3.9502c.4702,4.7168,4.2329,8.4795,8.9502,8.9502v-3.9502ZM18.8281,20.2422l-2.8286-2.8281-2.8281,2.8281-1.4141-1.4141,2.8281-2.8286-2.8281-2.8281,1.4141-1.4141,2.8281,2.8281,2.8286-2.8281,1.4141,1.4141-2.8281,2.8281,2.8281,2.8286-1.4141,1.4141Z"},"content":[]}]},"user--multiple":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M30,30H28V25a5.0057,5.0057,0,0,0-5-5V18a7.0078,7.0078,0,0,1,7,7Z"},"content":[]},{"elem":"path","attrs":{"d":"M22,30H20V25a5.0059,5.0059,0,0,0-5-5H9a5.0059,5.0059,0,0,0-5,5v5H2V25a7.0082,7.0082,0,0,1,7-7h6a7.0082,7.0082,0,0,1,7,7Z"},"content":[]},{"elem":"path","attrs":{"d":"M20,2V4a5,5,0,0,1,0,10v2A7,7,0,0,0,20,2Z"},"content":[]},{"elem":"path","attrs":{"d":"M12,4A5,5,0,1,1,7,9a5,5,0,0,1,5-5m0-2a7,7,0,1,0,7,7A7,7,0,0,0,12,2Z"},"content":[]}]},"earth":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M16,2A14,14,0,1,0,30,16,14.0158,14.0158,0,0,0,16,2Zm5,3.1055a12.0136,12.0136,0,0,1,2.9158,1.8994L23.5034,8H21ZM13.3784,27.7026A11.9761,11.9761,0,0,1,8.1157,6.9761L9.4648,9h3.3423l-1.5,4H7.2793L5.8967,17.1475,8.4648,21h5l1.4319,2.1475ZM16,28c-.2034,0-.4016-.02-.6025-.03l1.3967-4.19a1.9876,1.9876,0,0,0-.2334-1.7412l-1.4319-2.1475A1.9962,1.9962,0,0,0,13.4648,19h-3.93L8.1033,16.8525,8.7207,15H11v2h2V14.1812l2.9363-7.83-1.8726-.7022L13.5571,7H10.5352L9.728,5.7891A11.7941,11.7941,0,0,1,19,4.395V8a2.0025,2.0025,0,0,0,2,2h2.5857A1.9865,1.9865,0,0,0,25,9.4141l.1406-.1407.2818-.68A11.9813,11.9813,0,0,1,27.3,12H22.5986a1.9927,1.9927,0,0,0-1.9719,1.665L20.03,17.1064a1.99,1.99,0,0,0,.991,2.086l2.1647,1.4638,1.4585,3.646A11.9577,11.9577,0,0,1,16,28Zm8.8145-8.6563L22.1,17.5088l-.1-.06L22.5986,14h5.2207a11.743,11.743,0,0,1-1.7441,8.4951Z"},"content":[]}]},"security":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M14 16.59 11.41 14 10 15.41 14 19.41 22 11.41 20.59 10 14 16.59z"},"content":[]},{"elem":"path","attrs":{"d":"M16,30,9.8242,26.7071A10.9818,10.9818,0,0,1,4,17V4A2.0021,2.0021,0,0,1,6,2H26a2.0021,2.0021,0,0,1,2,2V17a10.9818,10.9818,0,0,1-5.8242,9.7071ZM6,4V17a8.9852,8.9852,0,0,0,4.7656,7.9423L16,27.7333l5.2344-2.791A8.9852,8.9852,0,0,0,26,17V4Z"},"content":[]}]},"currency":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M21,12V10H17V7H15v3H13a2.002,2.002,0,0,0-2,2v3a2.002,2.002,0,0,0,2,2h6v3H11v2h4v3h2V22h2a2.0023,2.0023,0,0,0,2-2V17a2.002,2.002,0,0,0-2-2H13V12Z"},"content":[]},{"elem":"path","attrs":{"d":"M16,4A12,12,0,1,1,4,16,12.0353,12.0353,0,0,1,16,4m0-2A14,14,0,1,0,30,16,14.0412,14.0412,0,0,0,16,2Z"},"content":[]}]},"calendar":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M26,4h-4V2h-2v2h-8V2h-2v2H6C4.9,4,4,4.9,4,6v20c0,1.1,0.9,2,2,2h20c1.1,0,2-0.9,2-2V6C28,4.9,27.1,4,26,4z M26,26H6V12h20\tV26z M26,10H6V6h4v2h2V6h8v2h2V6h4V10z"},"content":[]}]},"building":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M28,2H16a2.002,2.002,0,0,0-2,2V14H4a2.002,2.002,0,0,0-2,2V30H30V4A2.0023,2.0023,0,0,0,28,2ZM9,28V21h4v7Zm19,0H15V20a1,1,0,0,0-1-1H8a1,1,0,0,0-1,1v8H4V16H16V4H28Z"},"content":[]},{"elem":"path","attrs":{"d":"M18 8H20V10H18z"},"content":[]},{"elem":"path","attrs":{"d":"M24 8H26V10H24z"},"content":[]},{"elem":"path","attrs":{"d":"M18 14H20V16H18z"},"content":[]},{"elem":"path","attrs":{"d":"M24 14H26V16H24z"},"content":[]},{"elem":"path","attrs":{"d":"M18 20H20V22H18z"},"content":[]},{"elem":"path","attrs":{"d":"M24 20H26V22H24z"},"content":[]}]},"chat":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M17.74,30,16,29l4-7h6a2,2,0,0,0,2-2V8a2,2,0,0,0-2-2H6A2,2,0,0,0,4,8V20a2,2,0,0,0,2,2h9v2H6a4,4,0,0,1-4-4V8A4,4,0,0,1,6,4H26a4,4,0,0,1,4,4V20a4,4,0,0,1-4,4H21.16Z"},"content":[]},{"elem":"path","attrs":{"d":"M8 10H24V12H8z"},"content":[]},{"elem":"path","attrs":{"d":"M8 16H18V18H8z"},"content":[]}]},"education":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M26,30H24V27a5.0059,5.0059,0,0,0-5-5H13a5.0059,5.0059,0,0,0-5,5v3H6V27a7.0082,7.0082,0,0,1,7-7h6a7.0082,7.0082,0,0,1,7,7Z"},"content":[]},{"elem":"path","attrs":{"d":"M5,6A1,1,0,0,0,4,7v9H6V7A1,1,0,0,0,5,6Z"},"content":[]},{"elem":"path","attrs":{"d":"M4,2V4H9v7a7,7,0,0,0,14,0V4h5V2Zm7,2H21V7H11Zm5,12a5,5,0,0,1-5-5V9H21v2A5,5,0,0,1,16,16Z"},"content":[]}]},"shopping--cart":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"circle","attrs":{"cx":"10","cy":"28","r":"2"},"content":[]},{"elem":"circle","attrs":{"cx":"24","cy":"28","r":"2"},"content":[]},{"elem":"path","attrs":{"d":"M28,7H5.82L5,2.8A1,1,0,0,0,4,2H0V4H3.18L7,23.2A1,1,0,0,0,8,24H26V22H8.82L8,18H26a1,1,0,0,0,1-.78l2-9A1,1,0,0,0,28,7Zm-2.8,9H7.62L6.22,9H26.75Z"},"content":[]}]},"tool-box":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M27,9H24V6a2,2,0,0,0-2-2H10A2,2,0,0,0,8,6V9H5a3,3,0,0,0-3,3V26a2,2,0,0,0,2,2H28a2,2,0,0,0,2-2V12A3,3,0,0,0,27,9ZM10,6H22V9H10ZM28,26H4V17h8v5h8V17h8ZM14,17h4v3H14ZM4,15V12a1,1,0,0,1,1-1H27a1,1,0,0,1,1,1v3Z"},"content":[]}]},"flash":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M11.61,29.92a1,1,0,0,1-.6-1.07L12.83,17H8a1,1,0,0,1-1-1.23l3-13A1,1,0,0,1,11,2H21a1,1,0,0,1,.78.37,1,1,0,0,1,.2.85L20.25,11H25a1,1,0,0,1,.9.56,1,1,0,0,1-.11,1l-13,17A1,1,0,0,1,12,30,1.09,1.09,0,0,1,11.61,29.92ZM17.75,13l2-9H11.8L9.26,15h5.91L13.58,25.28,23,13Z"},"content":[]}]},"machine-learning":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M16,25a6.9908,6.9908,0,0,1-5.833-3.1287l1.666-1.1074a5.0007,5.0007,0,0,0,8.334,0l1.666,1.1074A6.9908,6.9908,0,0,1,16,25Z"},"content":[]},{"elem":"path","attrs":{"d":"M20,14a2,2,0,1,0,2,2A1.9806,1.9806,0,0,0,20,14Z"},"content":[]},{"elem":"path","attrs":{"d":"M12,14a2,2,0,1,0,2,2A1.9806,1.9806,0,0,0,12,14Z"},"content":[]},{"elem":"path","attrs":{"d":"M30,16V14H28V10a4.0045,4.0045,0,0,0-4-4H22V2H20V6H12V2H10V6H8a4.0045,4.0045,0,0,0-4,4v4H2v2H4v5H2v2H4v3a4.0045,4.0045,0,0,0,4,4H24a4.0045,4.0045,0,0,0,4-4V23h2V21H28V16ZM26,26a2.0023,2.0023,0,0,1-2,2H8a2.0023,2.0023,0,0,1-2-2V10A2.0023,2.0023,0,0,1,8,8H24a2.0023,2.0023,0,0,1,2,2Z"},"content":[]}]},"favorite":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M22.45,6a5.47,5.47,0,0,1,3.91,1.64,5.7,5.7,0,0,1,0,8L16,26.13,5.64,15.64a5.7,5.7,0,0,1,0-8,5.48,5.48,0,0,1,7.82,0L16,10.24l2.53-2.58A5.44,5.44,0,0,1,22.45,6m0-2a7.47,7.47,0,0,0-5.34,2.24L16,7.36,14.89,6.24a7.49,7.49,0,0,0-10.68,0,7.72,7.72,0,0,0,0,10.82L16,29,27.79,17.06a7.72,7.72,0,0,0,0-10.82A7.49,7.49,0,0,0,22.45,4Z"},"content":[]}]},"link":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M29.25,6.76a6,6,0,0,0-8.5,0l1.42,1.42a4,4,0,1,1,5.67,5.67l-8,8a4,4,0,1,1-5.67-5.66l1.41-1.42-1.41-1.42-1.42,1.42a6,6,0,0,0,0,8.5A6,6,0,0,0,17,25a6,6,0,0,0,4.27-1.76l8-8A6,6,0,0,0,29.25,6.76Z"},"content":[]},{"elem":"path","attrs":{"d":"M4.19,24.82a4,4,0,0,1,0-5.67l8-8a4,4,0,0,1,5.67,0A3.94,3.94,0,0,1,19,14a4,4,0,0,1-1.17,2.85L15.71,19l1.42,1.42,2.12-2.12a6,6,0,0,0-8.51-8.51l-8,8a6,6,0,0,0,0,8.51A6,6,0,0,0,7,28a6.07,6.07,0,0,0,4.28-1.76L9.86,24.82A4,4,0,0,1,4.19,24.82Z"},"content":[]}]},"chip":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M11,11V21H21V11Zm8,8H13V13h6Z"},"content":[]},{"elem":"path","attrs":{"d":"M30,13V11H26V8a2,2,0,0,0-2-2H21V2H19V6H13V2H11V6H8A2,2,0,0,0,6,8v3H2v2H6v6H2v2H6v3a2,2,0,0,0,2,2h3v4h2V26h6v4h2V26h3a2,2,0,0,0,2-2V21h4V19H26V13ZM24,24H8V8H24Z"},"content":[]}]},"checkmark--filled":{"elem":"svg","attrs":{"xmlns":"http://www.w3.org/2000/svg","viewBox":"0 0 32 32","fill":"currentColor","width":32,"height":32},"content":[{"elem":"path","attrs":{"d":"M16,2A14,14,0,1,0,30,16,14,14,0,0,0,16,2ZM14,21.5908l-5-5L10.5906,15,14,18.4092,21.41,11l1.5957,1.5859Z"},"content":[]},{"elem":"path","attrs":{"fill":"none","d":"M14 21.591 9 16.591 10.591 15 14 18.409 21.41 11 23.005 12.585 14 21.591z","data-icon-path":"inner-path"},"content":[]}]}}/*@carbon-icons:end*/;
exports.CARBON_LOADED = !!CARBON;
exports.ICONS = {
    portfolio: { label: "Portfolio", d: "M4 10h24v17H4z M12 10V6h8v4 M4 17h24" },
    folder: { label: "Folder", d: "M4 8h9l3 3h12v16H4z" },
    rocket: { label: "Rocket", d: "M16 3c5 4 7 9 6 16H10c-1-7 1-12 6-16z M10 19l-4 5h5 M22 19l4 5h-5 M14 23v5 M18 23v5 M16 10a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5z" },
    "chart--line": { label: "Analytics", d: "M4 4v24h24 M8 21l6-7l5 4l8-9" },
    "data--base": { label: "Data", d: "M6 8c0-2.2 4.5-4 10-4s10 1.8 10 4s-4.5 4-10 4S6 10.2 6 8z M6 8v16c0 2.2 4.5 4 10 4s10-1.8 10-4V8 M6 16c0 2.2 4.5 4 10 4s10-1.8 10-4" },
    cloud: { label: "Cloud", d: "M9 25h15a6 6 0 0 0 .6-12A8 8 0 0 0 9 13.5A5.8 5.8 0 0 0 9 25z" },
    code: { label: "Code", d: "M11 9l-7 7l7 7 M21 9l7 7l-7 7 M18 6l-4 20" },
    document: { label: "Document", d: "M8 4h11l6 6v18H8z M19 4v6h6 M12 16h9 M12 21h9" },
    flag: { label: "Milestone", d: "M7 29V4 M7 5h18l-4 6l4 6H7" },
    idea: { label: "Idea", d: "M16 4a8 8 0 0 0-5 14.3V22h10v-3.7A8 8 0 0 0 16 4z M12 26h8 M13.5 29h5" },
    aim: { label: "Goal", d: "M16 4a12 12 0 1 1 0 24a12 12 0 1 1 0-24z M16 10a6 6 0 1 1 0 12a6 6 0 1 1 0-12z M16 15a1 1 0 1 1 0 2a1 1 0 1 1 0-2z" },
    "user--multiple": { label: "Team", d: "M12 7a4 4 0 1 1 0 8a4 4 0 1 1 0-8z M4 27v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2 M21 5.5a3.5 3.5 0 1 1 0 7 M24 18.5a6 6 0 0 1 4 5.6V27" },
    earth: { label: "Global", d: "M16 4a12 12 0 1 1 0 24a12 12 0 1 1 0-24z M16 4c-3.5 3.3-5 7.3-5 12s1.5 8.7 5 12 M16 4c3.5 3.3 5 7.3 5 12s-1.5 8.7-5 12 M4 16h24" },
    security: { label: "Security", d: "M16 3L5 8v7c0 7 4.6 11.8 11 14c6.4-2.2 11-7 11-14V8z M11 16l4 4l6-7" },
    currency: { label: "Finance", d: "M16 4a12 12 0 1 1 0 24a12 12 0 1 1 0-24z M20 12h-5.5a2.5 2.5 0 0 0 0 5h3a2.5 2.5 0 0 1 0 5H12 M16 9v3 M16 22v3" },
    calendar: { label: "Event", d: "M4 7h24v21H4z M4 13h24 M10 4v6 M22 4v6" },
    building: { label: "Organization", d: "M6 28V4h14v24 M20 12h6v16 M3 28h26 M10 9h2 M14 9h2 M10 14h2 M14 14h2 M10 19h2 M14 19h2" },
    chat: { label: "Communication", d: "M4 6h24v16H13l-6 5v-5H4z" },
    education: { label: "Training", d: "M2 12l14-7l14 7l-14 7z M8 15v7c0 2 4 4 8 4s8-2 8-4v-7 M29 12v8" },
    "shopping--cart": { label: "Commerce", d: "M3 5h4l3 15h16l2-10H8 M12 23a2 2 0 1 1 0 4a2 2 0 1 1 0-4z M24 23a2 2 0 1 1 0 4a2 2 0 1 1 0-4z" },
    "tool-box": { label: "Tools", d: "M4 11h24v15H4z M11 11V7h10v4 M4 17h24 M14 17v3h4v-3" },
    flash: { label: "Quick win", d: "M18 3L7 18h9l-2 11l11-15h-9z" },
    "machine-learning": { label: "AI", d: "M16 4a3 3 0 1 1 0 6a3 3 0 1 1 0-6z M7 18a3 3 0 1 1 0 6a3 3 0 1 1 0-6z M25 18a3 3 0 1 1 0 6a3 3 0 1 1 0-6z M14.5 9.5L8.5 18.5 M17.5 9.5l6 9 M10 21h12" },
    "favorite": { label: "Key", d: "M16 27S4 19.5 4 11.5A6 6 0 0 1 16 9a6 6 0 0 1 12 2.5C28 19.5 16 27 16 27z" },
};
exports.DEFAULT_PROJECT_ICON = "portfolio";
const SVGNS = "http://www.w3.org/2000/svg";
const SKIP = new Set(["title", "desc"]);

function fallbackDesc(name) {
    const ic = exports.ICONS[name] || exports.ICONS[exports.DEFAULT_PROJECT_ICON];
    return { elem: "svg", attrs: { viewBox: "0 0 32 32" }, content: [{ elem: "path", attrs: { d: ic.d, fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "square", "stroke-linejoin": "miter" } }] };
}
/** Carbon descriptor of an icon (official when injected, else the fallback outline). */
function descriptor(name) {
    const n = exports.ICONS[name] ? name : exports.DEFAULT_PROJECT_ICON;
    return (CARBON && CARBON[n]) || fallbackDesc(n);
}
function build(doc, node) {
    if (!node || !node.elem || SKIP.has(node.elem)) return null;
    const el = doc.createElementNS(SVGNS, node.elem);
    for (const [k, v] of Object.entries(node.attrs || {})) {
        if (node.elem === "svg" && (k === "width" || k === "height")) continue;
        el.setAttribute(k, String(v));
    }
    for (const c of node.content || []) {
        const ch = build(doc, c);
        if (ch) el.appendChild(ch);
    }
    return el;
}
/** Appends the icon's shapes (not the <svg> wrapper) into an SVG parent — used by the graph. */
function renderInto(parent, name) {
    const doc = parent.ownerDocument || activeDocument;
    const d = descriptor(name);
    const g = doc.createElementNS(SVGNS, "g");
    g.setAttribute("fill", (d.attrs && d.attrs.fill) || "currentColor");
    for (const c of d.content || []) {
        const ch = build(doc, c);
        if (ch) g.appendChild(ch);
    }
    parent.appendChild(g);
    return g;
}
/** Appends the icon as an inline <svg> inside a span (no innerHTML). */
function iconEl(host, name, cls = "sl-cic") {
    const doc = host.ownerDocument || activeDocument;
    const span = host.createSpan({ cls, attr: { "aria-hidden": "true" } });
    const d = descriptor(name);
    const svg = build(doc, { ...d, attrs: { fill: "currentColor", ...(d.attrs || {}), viewBox: (d.attrs && d.attrs.viewBox) || "0 0 32 32" } });
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    span.appendChild(svg);
    return span;
}
function iconMarkup(name) {
    const span = iconEl(createSpan(), name);
    return span.innerHTML;
}
};
__defs["inline"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.escapeRe = void 0;
exports.mergeRanges = mergeRanges;
exports.protectedRanges = protectedRanges;
exports.overlaps = overlaps;
exports.findAll = findAll;
exports.linkTargets = linkTargets;
const PROTECTED = [
    /```[\s\S]*?(?:```|$)/g,
    /~~~[\s\S]*?(?:~~~|$)/g,
    /`[^`\n]*`/g,
    /%%[\s\S]*?(?:%%|$)/g,
    /<!--[\s\S]*?-->/g,
    /\$\$[\s\S]*?\$\$/g,
    /\$[^$\n]+\$/g,
    /!?\[\[[^\]\n]*\]\]/g,
    /!?\[[^\]\n]*\]\([^)\n]*\)/g,
    /<[^>\n]+>/g,
    /[a-z][a-z0-9+.-]*:\/\/[^\s)>\]]+/gi,
    /[\w.+-]+@[\w-]+\.[\w.-]+/g,
    /(?:^|(?<=\s))#[\p{L}\p{N}_/-]+/gmu,
    /^#{1,6}[ \t].*$/gm,
    /^[ \t]*\|.*\|[ \t]*$/gm,
];
function mergeRanges(ranges) {
    const sorted = [...ranges].sort((a, b) => a[0] - b[0]);
    const out = [];
    for (const r of sorted) {
        const last = out[out.length - 1];
        if (last && r[0] <= last[1])
            last[1] = Math.max(last[1], r[1]);
        else
            out.push([r[0], r[1]]);
    }
    return out;
}
function protectedRanges(text) {
    const ranges = [];
    for (const re of PROTECTED) {
        re.lastIndex = 0;
        let m;
        while ((m = re.exec(text))) {
            if (!m[0].length) {
                re.lastIndex++;
                continue;
            }
            ranges.push([m.index, m.index + m[0].length]);
        }
    }
    return mergeRanges(ranges);
}
function overlaps(ranges, start, end) {
    let lo = 0;
    let hi = ranges.length - 1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        const [a, b] = ranges[mid];
        if (b <= start)
            lo = mid + 1;
        else if (a >= end)
            hi = mid - 1;
        else
            return true;
    }
    return false;
}
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
exports.escapeRe = escapeRe;
/** Unprotected, whole-word occurrences of `name` (case-insensitive unless `exact`). */
function findAll(text, name, ranges, exact = false) {
    const n = name.trim();
    if (!n)
        return [];
    const re = new RegExp(`(?<![\\p{L}\\p{N}_])${(0, exports.escapeRe)(n)}(?![\\p{L}\\p{N}_])`, exact ? "gu" : "giu");
    const out = [];
    let m;
    while ((m = re.exec(text))) {
        if (!overlaps(ranges, m.index, m.index + m[0].length))
            out.push({ start: m.index, end: m.index + m[0].length, text: m[0] });
    }
    return out;
}
/** Link targets written in a text: "[[Target|label]]" → "Target". Ignores code and embeds. */
function linkTargets(text) {
    const code = [];
    for (const re of [/```[\s\S]*?(?:```|$)/g, /~~~[\s\S]*?(?:~~~|$)/g, /`[^`\n]*`/g, /%%[\s\S]*?(?:%%|$)/g]) {
        let m;
        while ((m = re.exec(text)))
            code.push([m.index, m.index + m[0].length]);
    }
    const ranges = mergeRanges(code);
    const out = [];
    const re = /(?<!!)\[\[([^\]|#\n]+)(#[^\]|\n]*)?(?:\|([^\]\n]+))?\]\]/g;
    let m;
    while ((m = re.exec(text))) {
        if (overlaps(ranges, m.index, m.index + m[0].length))
            continue;
        out.push({ link: m[1].trim(), start: m.index, end: m.index + m[0].length, label: m[3]?.trim() ?? null });
    }
    return out;
}
};
__defs["items"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.Store = exports.Matcher = exports.DEFAULT_TYPES = void 0;
exports.shortName = shortName;
exports.firstName = firstName;
exports.values = values;
const obsidian_1 = require("obsidian");
const inline_1 = require("./inline");
const text_1 = require("./text");
exports.DEFAULT_TYPES = [
    {
        id: "person",
        name: "People",
        singular: "Person",
        display: "badge",
        property: "people",
        color: "#9747ff",
        firstNames: true,
        builtin: true,
        fields: [
            { id: "role", label: "Role", type: "text" },
            { id: "account", label: "Accounts", type: "ref", ref: "account", multi: true },
            { id: "email", label: "Email", type: "text" },
        ],
    },
    {
        id: "project",
        name: "Projects",
        singular: "Project",
        display: "tag",
        property: "projects",
        color: "#0d99ff",
        builtin: true,
        fields: [
            { id: "status", label: "Status", type: "select", options: ["Active", "Proposal", "Paused", "Done"] },
            { id: "account", label: "Account", type: "ref", ref: "account", imply: true },
            { id: "team", label: "Team", type: "ref", ref: "person", multi: true },
        ],
    },
    {
        id: "account",
        name: "Accounts",
        singular: "Account",
        display: "monogram",
        property: "accounts",
        color: "#f24822",
        builtin: true,
        fields: [
            { id: "sector", label: "Sector", type: "text" },
            { id: "website", label: "Website", type: "url" },
        ],
    },
];
/** "NewCare — Parcours client" → "NewCare". */
function shortName(name) {
    const part = name.split(/\s+[—–-]\s+|:\s+|\s+\|\s+/)[0].trim();
    return part && part !== name && part.length >= 3 ? part : null;
}
function firstName(name) {
    const t = name.replace(/\s*\([^)]*\)\s*$/, "").trim().split(/\s+/);
    if (t.length < 2)
        return null;
    return t[0].length >= 3 && /^\p{Lu}/u.test(t[0]) ? t[0] : null;
}
/** Values of a field as a list (ref fields hold item ids). */
function values(item, fieldId) {
    const v = item.values[fieldId];
    return (Array.isArray(v) ? v : v ? [v] : []).filter((x) => typeof x === "string" && x.length > 0);
}
const STRENGTH = { full: 3, alias: 3, short: 2, first: 1 };
/** Every item name, alias, short name and first name, compiled into one regular expression. */
class Matcher {
    constructor(items, types) {
        this.entries = new Map();
        this.re = null;
        const add = (name, kind, id, exact = false) => {
            const n = name.trim();
            if (n.length < 2 || (n.length < 3 && !exact))
                return;
            const k = (0, text_1.nameKey)(n);
            const e = this.entries.get(k);
            if (!e)
                return void this.entries.set(k, { name: n, kind, exact, targets: [id] });
            if (!e.targets.includes(id))
                e.targets.push(id);
            if (STRENGTH[kind] > STRENGTH[e.kind])
                e.kind = kind;
            e.exact = e.exact && exact;
        };
        const shortCount = new Map();
        for (const it of items) {
            const s = types.get(it.type)?.display === "tag" ? shortName(it.name) : null;
            if (s)
                shortCount.set((0, text_1.nameKey)(s), (shortCount.get((0, text_1.nameKey)(s)) ?? 0) + 1);
        }
        for (const it of items) {
            const t = types.get(it.type);
            if (!t)
                continue;
            add(it.name, "full", it.id);
            const clean = it.name.replace(/\s*\([^)]*\)\s*$/, "").trim();
            if (clean !== it.name)
                add(clean, "full", it.id);
            for (const a of it.aliases)
                add(a, "alias", it.id, a.trim().length <= 3);
            if (t.display === "tag") {
                const s = shortName(it.name);
                if (s && shortCount.get((0, text_1.nameKey)(s)) === 1)
                    add(s, "short", it.id);
            }
            if (t.firstNames) {
                const f = firstName(it.name);
                if (f)
                    add(f, "first", it.id, true);
            }
        }
        const names = [...this.entries.values()].map((e) => e.name).sort((a, b) => b.length - a.length);
        if (names.length)
            this.re = new RegExp(`(?<![\\p{L}\\p{N}_])(?:${names.map(inline_1.escapeRe).join("|")})(?![\\p{L}\\p{N}_])`, "giu");
    }
    get size() {
        return this.entries.size;
    }
    isKnownName(name) {
        return this.entries.has((0, text_1.nameKey)(name));
    }
    /** Every unprotected occurrence of a known name, grouped by name. */
    scan(text, exclude = []) {
        if (!this.re)
            return [];
        const ranges = (0, inline_1.mergeRanges)([...(0, inline_1.protectedRanges)(text), ...exclude]);
        const hits = new Map();
        this.re.lastIndex = 0;
        let m;
        while ((m = this.re.exec(text))) {
            const start = m.index;
            const end = start + m[0].length;
            if ((0, inline_1.overlaps)(ranges, start, end))
                continue;
            const key = (0, text_1.nameKey)(m[0]);
            const e = this.entries.get(key);
            if (!e || (e.exact && m[0] !== e.name))
                continue;
            const h = hits.get(key) ?? { key, kind: e.kind, targets: e.targets, occ: [] };
            h.occ.push({ start, end, text: m[0] });
            hits.set(key, h);
        }
        return [...hits.values()];
    }
}
exports.Matcher = Matcher;
/** The item tables: types and items, saved in the plugin's data. */
class Store {
    constructor(plugin) {
        this.plugin = plugin;
        this.items = new Map();
        this.types = new Map();
        this.matcher = new Matcher([], new Map());
        this.version = 0;
    }
    get state() {
        return this.plugin.state;
    }
    rebuild() {
        this.types = new Map(this.state.types.map((t) => [t.id, t]));
        this.items = new Map(this.state.items.filter((i) => this.types.has(i.type)).map((i) => [i.id, i]));
        this.matcher = new Matcher([...this.items.values()], this.types);
        this.version++;
    }
    commit() {
        this.rebuild();
        this.plugin.itemsChanged();
    }
    typeList() {
        return this.state.types;
    }
    type(id) {
        return id ? this.types.get(id) : undefined;
    }
    typeOf(item) {
        return this.types.get(item.type) ?? exports.DEFAULT_TYPES[0];
    }
    get(id) {
        return id ? this.items.get(id) : undefined;
    }
    list(typeId) {
        return [...this.items.values()].filter((i) => !typeId || i.type === typeId).sort((a, b) => a.name.localeCompare(b.name));
    }
    /** Name shown on chips: a project's short name, a person without “(company)”. */
    label(item) {
        if (this.typeOf(item).display === "tag")
            return shortName(item.name) ?? item.name;
        return item.name.replace(/\s*\([^)]*\)\s*$/, "");
    }
    /** Carbon icon of a tag item (projects): the item's own choice, else its table's default. */
    icon(item) {
        const ic = require("./icons");
        const n = item.icon || this.typeOf(item).icon;
        return n && ic.ICONS[n] ? n : ic.DEFAULT_PROJECT_ICON;
    }
    short(item) {
        return (item.short.trim() || (0, text_1.initials)(item.name)).slice(0, 3);
    }
    color(item) {
        return (0, text_1.isColor)(item.color) ? item.color : this.typeOf(item).color || (0, text_1.colorFor)(item.name);
    }
    /** Item by exact name, then by alias. */
    byName(name) {
        const k = (0, text_1.nameKey)(name);
        for (const i of this.items.values())
            if ((0, text_1.nameKey)(i.name) === k)
                return i;
        for (const i of this.items.values())
            if (i.aliases.some((a) => (0, text_1.nameKey)(a) === k))
                return i;
        return undefined;
    }
    validateName(name, exceptId) {
        const n = name.trim().replace(/\s+/g, " ");
        if (n.length < 2)
            return "Use at least 2 characters.";
        if (n.length > 80)
            return "Use 80 characters or fewer.";
        if (/[[\]|#^]/.test(n))
            return "Names can't contain [ ] | # or ^.";
        const dup = [...this.items.values()].find((i) => i.id !== exceptId && (0, text_1.nameKey)(i.name) === (0, text_1.nameKey)(n));
        return dup ? `“${dup.name}” already exists in ${this.typeOf(dup).name}.` : null;
    }
    create(typeId, name, patch = {}) {
        const t = this.types.get(typeId);
        if (!t)
            throw new Error("Unknown item type.");
        const err = this.validateName(name);
        if (err)
            throw new Error(err);
        const n = name.trim().replace(/\s+/g, " ");
        const item = { id: (0, text_1.uid)("i"), type: typeId, name: n, aliases: [], color: "", seed: `${n}#${Math.random().toString(36).slice(2, 8)}`, short: "", values: {}, created: Date.now(), ...patch };
        this.state.items.push(item);
        this.commit();
        return item;
    }
    update(id, patch) {
        const i = this.state.items.find((x) => x.id === id);
        if (!i)
            return;
        if (patch.name !== undefined) {
            const err = this.validateName(patch.name, id);
            if (err)
                throw new Error(err);
            patch.name = patch.name.trim().replace(/\s+/g, " ");
        }
        const old = i.name;
        Object.assign(i, patch);
        this.commit();
        if (patch.name && patch.name !== old)
            void this.plugin.linker.renameInNotes(i, old);
    }
    setValue(id, fieldId, v) {
        const i = this.state.items.find((x) => x.id === id);
        if (!i)
            return;
        // A manual edit wins over auto-filled links: removed ones are never re-added, kept ones become yours.
        const auto = i.auto && i.auto[fieldId];
        if (auto && auto.length) {
            const next = Array.isArray(v) ? v : v ? [v] : [];
            const removed = auto.filter((x) => !next.includes(x));
            if (removed.length) {
                i.autoNo = i.autoNo || {};
                i.autoNo[fieldId] = [...new Set([...(i.autoNo[fieldId] || []), ...removed])];
            }
            delete i.auto[fieldId];
        }
        const empty = Array.isArray(v) ? !v.length : !String(v).trim();
        if (empty)
            delete i.values[fieldId];
        else
            i.values[fieldId] = Array.isArray(v) ? [...new Set(v)] : String(v).trim();
        this.commit();
    }
    remove(id) {
        this.removeMany([id]);
    }
    removeMany(ids) {
        const set = new Set(ids);
        const gone = this.state.items.filter((i) => set.has(i.id));
        this.state.items = this.state.items.filter((i) => !set.has(i.id));
        for (const o of this.state.items)
            for (const [k, v] of Object.entries(o.values)) {
                if (Array.isArray(v))
                    o.values[k] = v.filter((x) => !set.has(x));
                else if (set.has(v))
                    delete o.values[k];
            }
        this.commit();
        gone.forEach((g) => void this.plugin.linker.removeFromNotes(g));
    }
    /**
     * Merges `sourceId` into `targetId` (same table): the source name and aliases become aliases of the target,
     * empty columns are filled from the source, links from other items and your note decisions are moved over,
     * and the linked-item values Strata Links wrote in notes are renamed. Returns the number of notes updated.
     */
    async merge(sourceId, targetId) {
        const src = this.state.items.find((i) => i.id === sourceId);
        const tgt = this.state.items.find((i) => i.id === targetId);
        if (!src || !tgt || src === tgt) throw new Error("Pick two different items.");
        if (src.type !== tgt.type) throw new Error("Only items of the same table can be merged.");
        const key = (x) => (0, text_1.nameKey)(x);
        const names = new Set([key(tgt.name), ...tgt.aliases.map(key)]);
        for (const a of [src.name, ...src.aliases]) {
            if (!a || names.has(key(a))) continue;
            tgt.aliases.push(a);
            names.add(key(a));
        }
        for (const f of this.typeOf(tgt).fields) {
            const sv = src.values[f.id];
            if (sv == null || (Array.isArray(sv) && !sv.length) || sv === "") continue;
            const tv = tgt.values[f.id];
            if (f.multi) tgt.values[f.id] = [...new Set([...(Array.isArray(tv) ? tv : tv ? [tv] : []), ...(Array.isArray(sv) ? sv : [sv])])].filter((x) => x !== tgt.id);
            else if (tv == null || tv === "" || (Array.isArray(tv) && !tv.length)) tgt.values[f.id] = sv;
        }
        if (!tgt.color && src.color) tgt.color = src.color;
        if (!tgt.short && src.short) tgt.short = src.short;
        // Links from other items → target.
        for (const o of this.state.items) {
            if (o === src) continue;
            for (const [k, v] of Object.entries(o.values)) {
                if (Array.isArray(v)) {
                    if (v.includes(sourceId)) o.values[k] = [...new Set(v.map((x) => (x === sourceId ? targetId : x)))].filter((x) => x !== o.id);
                }
                else if (v === sourceId) {
                    if (o.id === targetId) delete o.values[k];
                    else o.values[k] = targetId;
                }
            }
        }
        // Your decisions in notes, AI suggestions, graph layout.
        const st = this.state;
        for (const r of Object.values(st.resolved)) for (const k of Object.keys(r)) if (r[k] === sourceId) r[k] = targetId;
        for (const a of Object.values(st.ai)) for (const m of a.mentions || []) if (m.target === sourceId) m.target = targetId;
        if (st.graph) {
            delete st.graph.pos[`i:${sourceId}`];
            st.graph.pinned = st.graph.pinned.filter((x) => x !== `i:${sourceId}`);
        }
        if (st.lastImport && st.lastImport.ids) st.lastImport.ids = st.lastImport.ids.filter((x) => x !== sourceId);
        const srcName = src.name;
        st.items = st.items.filter((i) => i !== src);
        this.commit();
        // Rename it in every note's properties (values you typed too), without duplicates; keep the ledger in step.
        const prop = this.typeOf(tgt).property.trim();
        const app = this.plugin.app;
        let notes = 0;
        if (prop) {
            const swap = (vals) => {
                const out = [];
                for (const v of vals) {
                    const nv = (0, text_1.sameName)(v, srcName) ? tgt.name : v;
                    if (!out.some((x) => (0, text_1.sameName)(x, nv))) out.push(nv);
                }
                return out;
            };
            for (const f of app.vault.getMarkdownFiles()) {
                const cur = (0, text_1.toList)(app.metadataCache.getFileCache(f)?.frontmatter?.[prop]);
                if (!cur.some((v) => (0, text_1.sameName)(v, srcName))) continue;
                this.plugin.markSelfWrite(f.path);
                await app.fileManager.processFrontMatter(f, (fm) => {
                    const next = swap((0, text_1.toList)(fm[prop]));
                    if (next.length) fm[prop] = next;
                    else delete fm[prop];
                });
                const led = st.ledger[f.path];
                if (led && led[prop]) led[prop] = swap(led[prop]);
                notes++;
            }
            this.plugin.saveSoon();
        }
        return notes;
    }
    /** Likely duplicates inside each table: same name, “Léa M.” vs “Léa Martin”, first name alone, tiny typos. */
    duplicates() {
        const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
        const lev = (a, b) => {
            if (Math.abs(a.length - b.length) > 2) return 3;
            const d = Array.from({ length: b.length + 1 }, (_, i) => i);
            for (let i = 1; i <= a.length; i++) {
                let prev = d[0];
                d[0] = i;
                for (let j = 1; j <= b.length; j++) {
                    const t = d[j];
                    d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
                    prev = t;
                }
            }
            return d[b.length];
        };
        const ignored = new Set(this.plugin.settings.notDuplicates || []);
        const out = [];
        for (const t of this.typeList()) {
            const list = this.list(t.id).map((it) => ({ it, n: norm(it.name), toks: norm(it.name).split(" "), al: new Set(it.aliases.map(norm)) }));
            for (let i = 0; i < list.length; i++)
                for (let j = i + 1; j < list.length; j++) {
                    const a = list[i], b = list[j];
                    if (ignored.has([a.it.id, b.it.id].sort().join("|"))) continue;
                    let why = null;
                    if (a.n === b.n) why = "Same name";
                    else if (a.al.has(b.n) || b.al.has(a.n)) why = "One is an alias of the other";
                    else {
                        const [s, l] = a.toks.length <= b.toks.length ? [a, b] : [b, a];
                        const compat = s.toks.every((tk, k) => tk === l.toks[k] || (k > 0 && tk.length <= 2 && l.toks[k] && l.toks[k].startsWith(tk)));
                        if (compat && s.toks.length >= 2 && s.toks.length <= l.toks.length && s.n !== l.n) why = "Abbreviated name";
                        else if (t.display === "badge" && s.toks.length === 1 && s.toks[0].length >= 3 && l.toks.length >= 2 && l.toks[0] === s.toks[0]) why = "First name only";
                        else if (t.display !== "badge" && s.n.length >= 4 && (l.n.startsWith(s.n + " ") || l.n === s.n)) why = "Short name";
                        else if (a.n.length >= 5 && b.n.length >= 5 && lev(a.n, b.n) <= (Math.min(a.n.length, b.n.length) >= 9 ? 2 : 1)) why = "Almost the same spelling";
                    }
                    if (why) out.push({ a: a.it, b: b.it, why });
                    if (out.length >= 100) return out;
                }
        }
        return out;
    }
    /**
     * Fills empty link columns from your notes (4.6.0): a person or project named in the same notes as an
     * account gets that account; multi-link columns (a person’s accounts, a project’s team) get every item they share ≥2 notes with.
     * Single links (a project’s one account) need ≥2 shared notes and a clear leader.
     * Never overrides a value you set, and never re-adds one you removed. Returns the filled values.
     */
    fillLinksFromNotes() {
        const app = this.plugin.app;
        const types = this.typeList().filter((t) => t.property && t.property.trim());
        const pair = new Map();
        const bump = (a, b) => {
            let m = pair.get(a);
            if (!m) pair.set(a, (m = new Map()));
            m.set(b, (m.get(b) || 0) + 1);
        };
        for (const f of app.vault.getMarkdownFiles()) {
            if (!this.plugin.inScope(f)) continue;
            const fm = app.metadataCache.getFileCache(f)?.frontmatter;
            if (!fm) continue;
            const ids = new Set();
            for (const t of types)
                for (const v of (0, text_1.toList)(fm[t.property])) {
                    const it = this.byName(((0, text_1.linkPath)(v) ?? v).split("/").pop() ?? v);
                    if (it && it.type === t.id) ids.add(it.id);
                }
            const list = [...ids];
            for (const a of list) for (const b of list) if (a !== b) bump(a, b);
        }
        const filled = [];
        for (const it of this.state.items) {
            const t = this.types.get(it.type);
            if (!t) continue;
            const co = pair.get(it.id);
            if (!co) continue;
            for (const f of t.fields) {
                if (f.type !== "ref" || !f.ref) continue;
                const cur = (0, exports.values)(it, f.id);
                const no = (it.autoNo && it.autoNo[f.id]) || [];
                const cands = [...co.entries()]
                    .map(([id, n]) => ({ it: this.items.get(id), n }))
                    .filter((c) => c.it && c.it.type === f.ref && c.it.id !== it.id && !cur.includes(c.it.id) && !no.includes(c.it.id))
                    .sort((a, b) => b.n - a.n || a.it.name.localeCompare(b.it.name));
                let add = [];
                if (!f.multi) {
                    if (cur.length || !cands.length) continue;
                    const [top, second] = cands;
                    if (top.n >= 2 && (!second || top.n > second.n)) add = [top.it.id];
                }
                else add = cands.filter((c) => c.n >= 2).slice(0, 8).map((c) => c.it.id);
                if (!add.length) continue;
                it.values[f.id] = f.multi ? [...cur, ...add] : add[0];
                it.auto = it.auto || {};
                it.auto[f.id] = [...new Set([...(it.auto[f.id] || []), ...add])];
                for (const id of add) filled.push({ item: it, field: f, target: this.items.get(id) });
            }
        }
        if (filled.length) this.commit();
        return filled;
    }
    /* ---------------- types & fields ---------------- */
    addType(def) {
        let id = (0, text_1.slug)(def.singular || def.name) || (0, text_1.uid)("t");
        while (this.types.has(id))
            id = `${id}-${Math.random().toString(36).slice(2, 4)}`;
        const t = { ...def, id, fields: [] };
        this.state.types.push(t);
        this.commit();
        return t;
    }
    updateType(id, patch) {
        const t = this.state.types.find((x) => x.id === id);
        if (!t)
            return;
        Object.assign(t, patch);
        this.commit();
    }
    /** Deletes a type, its items, and fields of other types that point to it. */
    removeType(id) {
        const gone = this.state.items.filter((i) => i.type === id);
        this.state.types = this.state.types.filter((t) => t.id !== id);
        this.state.items = this.state.items.filter((i) => i.type !== id);
        for (const t of this.state.types) {
            const drop = t.fields.filter((f) => f.type === "ref" && f.ref === id).map((f) => f.id);
            t.fields = t.fields.filter((f) => !drop.includes(f.id));
            for (const i of this.state.items)
                if (i.type === t.id)
                    drop.forEach((f) => delete i.values[f]);
        }
        this.commit();
        gone.forEach((g) => void this.plugin.linker.removeFromNotes(g));
    }
    addField(typeId, f) {
        const t = this.state.types.find((x) => x.id === typeId);
        if (!t)
            return;
        let id = (0, text_1.slug)(f.label) || (0, text_1.uid)("f");
        while (t.fields.some((x) => x.id === id) || ["name", "aliases"].includes(id))
            id = `${id}-2`;
        const field = { ...f, id };
        t.fields.push(field);
        this.commit();
        return field;
    }
    updateField(typeId, fieldId, patch) {
        const f = this.state.types.find((x) => x.id === typeId)?.fields.find((x) => x.id === fieldId);
        if (!f)
            return;
        Object.assign(f, patch);
        this.commit();
    }
    removeField(typeId, fieldId) {
        const t = this.state.types.find((x) => x.id === typeId);
        if (!t)
            return;
        t.fields = t.fields.filter((f) => f.id !== fieldId);
        for (const i of this.state.items)
            if (i.type === typeId)
                delete i.values[fieldId];
        this.commit();
    }
    refs(item, f) {
        return values(item, f.id)
            .map((id) => this.get(id))
            .filter((x) => !!x);
    }
    /** Items connected to a set of items: what they point to, and what points to them. */
    contextOf(ids) {
        const out = new Set();
        const set = new Set(ids);
        for (const id of set) {
            const it = this.get(id);
            if (!it)
                continue;
            out.add(id);
            for (const f of this.typeOf(it).fields)
                if (f.type === "ref")
                    values(it, f.id).forEach((v) => out.add(v));
        }
        for (const o of this.items.values()) {
            for (const f of this.typeOf(o).fields)
                if (f.type === "ref" && values(o, f.id).some((v) => set.has(v)))
                    out.add(o.id);
        }
        return out;
    }
    /* ---------------- import from notes (notes are not moved or changed) ---------------- */
    planImport(folderPath) {
        const folder = this.plugin.app.vault.getAbstractFileByPath(folderPath);
        if (!(folder instanceof obsidian_1.TFolder))
            return [];
        const files = [];
        const walk = (f) => f.children.forEach((c) => (c instanceof obsidian_1.TFolder ? walk(c) : c instanceof obsidian_1.TFile && c.extension === "md" && files.push(c)));
        walk(folder);
        const seen = new Set();
        return files
            .sort((a, b) => a.path.localeCompare(b.path))
            .map((f) => {
            const k = (0, text_1.nameKey)(f.basename);
            const clash = !!this.validateName(f.basename) || seen.has(k);
            seen.add(k);
            return { name: f.basename, path: f.path, clash };
        });
    }
    /** Creates one item per note (name = note title, columns from its properties). Returns the new item ids. */
    importFolders(list) {
        const mc = this.plugin.app.metadataCache;
        const pending = [];
        const taken = new Set([...this.items.values()].map((i) => (0, text_1.nameKey)(i.name)));
        for (const { typeId, folder } of list) {
            const t = this.types.get(typeId);
            if (!t)
                continue;
            for (const p of this.planImport(folder)) {
                if (p.clash || taken.has((0, text_1.nameKey)(p.name)))
                    continue;
                const file = this.plugin.app.vault.getFileByPath(p.path);
                if (!file)
                    continue;
                const fm = (mc.getFileCache(file)?.frontmatter ?? {});
                const keyOf = (f) => Object.keys(fm).find((k) => (0, text_1.nameKey)(k) === (0, text_1.nameKey)(f.id) || (0, text_1.nameKey)(k) === (0, text_1.nameKey)(f.label));
                const item = {
                    id: (0, text_1.uid)("i"),
                    type: typeId,
                    name: p.name.trim().replace(/\s+/g, " "),
                    aliases: [...(0, text_1.toList)(fm.aliases), ...(0, text_1.toList)(fm.alias)].map((a) => a.trim()).filter(Boolean),
                    color: (0, text_1.isColor)(String(fm.color ?? "")) ? String(fm.color).trim() : "",
                    seed: String(fm["avatar-seed"] ?? "").trim() || p.name,
                    short: String(fm.short ?? "").trim().slice(0, 3),
                    values: {},
                    created: Date.now(),
                    source: p.path,
                };
                const refs = {};
                for (const f of t.fields) {
                    const k = keyOf(f);
                    if (!k)
                        continue;
                    const raw = (0, text_1.toList)(fm[k]).map((v) => ((0, text_1.linkPath)(v) ?? v).split("/").pop().trim());
                    if (!raw.length)
                        continue;
                    if (f.type === "ref")
                        refs[f.id] = raw;
                    else
                        item.values[f.id] = raw.join(", ");
                }
                taken.add((0, text_1.nameKey)(item.name));
                this.state.items.push(item);
                pending.push({ item, refs });
            }
        }
        this.rebuild();
        for (const { item, refs } of pending) {
            for (const f of this.types.get(item.type)?.fields ?? []) {
                const names = refs[f.id];
                if (!names)
                    continue;
                const ids = names
                    .map((n) => this.byName(n))
                    .filter((x) => !!x && (!f.ref || x.type === f.ref))
                    .map((x) => x.id);
                if (ids.length)
                    item.values[f.id] = f.multi ? ids : ids[0];
            }
        }
        this.commit();
        return pending.map((p) => p.item.id);
    }
}
exports.Store = Store;
};
__defs["itemsview"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemsView = exports.ITEMS_VIEW = void 0;
const obsidian_1 = require("obsidian");
const items_1 = require("./items");
const modals_1 = require("./modals");
const text_1 = require("./text");
const typemodals_1 = require("./typemodals");
const ui_1 = require("./ui");
const merge_1 = require("./merge");
exports.ITEMS_VIEW = "strata-items";
/** The item tables: one tab per type, inline editing, a details panel, new types and columns. */
class ItemsView extends obsidian_1.ItemView {
    constructor(leaf, plugin) {
        super(leaf);
        this.plugin = plugin;
        this.typeId = null;
        this.query = "";
        this.selected = null;
        this.draft = false;
        this.off = null;
        this.frame = 0;
        /** Sort per table: { key: "name" | "aka" | "notes" | <field id>, dir: 1 | -1 }. */
        this.sorts = {};
        /** Rows ticked for bulk actions (current table only). */
        this.picked = new Set();
        this.lastPick = null;
        this.rowOrder = [];
        this.bulkField = "";
        this.dupKey = "";
        this.dupCount = 0;
    }
    getViewType() {
        return exports.ITEMS_VIEW;
    }
    getDisplayText() {
        return "Items";
    }
    getIcon() {
        return "table-2";
    }
    async onOpen() {
        this.contentEl.addClass("sl-view", "sl-items");
        this.off = this.plugin.onChange(() => this.schedule());
        this.render();
    }
    async onClose() {
        this.off?.();
        if (this.frame)
            window.cancelAnimationFrame(this.frame);
    }
    /** Opens the item's table and its details. */
    select(id) {
        const it = this.plugin.store.get(id);
        if (!it)
            return;
        this.typeId = it.type;
        this.selected = id;
        this.query = "";
        this.render();
        this.contentEl.querySelector(`[data-sl-row="${id}"]`)?.scrollIntoView({ block: "nearest" });
    }
    showType(typeId, draft = false) {
        if (typeId !== this.typeId) {
            this.picked.clear();
            this.bulkField = "";
        }
        this.typeId = typeId;
        this.draft = draft;
        this.selected = null;
        this.render();
    }
    schedule() {
        if (this.frame)
            return;
        this.frame = window.requestAnimationFrame(() => {
            this.frame = 0;
            this.render();
        });
    }
    get store() {
        return this.plugin.store;
    }
    /** Never leave the page blank: if drawing fails, say so and offer a way out. */
    render() {
        try {
            this.draw();
        }
        catch (e) {
            console.error("[strata-links] Items view", e);
            const el = this.contentEl;
            el.empty();
            const box = el.createDiv({ cls: "sl-empty" });
            box.createDiv({ cls: "sl-sec-title", text: "The item tables could not be shown" });
            box.createDiv({ cls: "sl-muted sl-small", text: e.message || String(e) });
            (0, ui_1.textButton)(box, "Try again", () => this.render(), "mod-cta");
        }
    }
    draw() {
        const store = this.store;
        const el = this.contentEl;
        const active = activeDocument.activeElement;
        const focusKey = active && el.contains(active) ? active.getAttr("data-sl-focus") : null;
        const scroll = el.querySelector(".sl-table-wrap")?.scrollTop ?? 0;
        const pageScroll = el.scrollTop;
        el.empty();
        const types = store.typeList();
        if (!this.typeId || !store.type(this.typeId))
            this.typeId = types[0]?.id ?? null;
        const type = store.type(this.typeId);
        if (this.selected && store.get(this.selected)?.type !== this.typeId)
            this.selected = null;
        const page = el.createDiv({ cls: "sl-items-page" });
        const head = page.createDiv({ cls: "sl-page-head" });
        const t = head.createDiv();
        if (!this.embedded)
            t.createDiv({ cls: "sl-kicker", text: "Strata Links" });
        t.createEl("h2", { cls: "sl-page-title", text: "Items" });
        t.createDiv({ cls: "sl-muted sl-small", text: "Saved inside the plugin — not as notes. Names from these tables are linked automatically in your notes." });
        const ht = head.createDiv({ cls: "sl-tools" });
        this.plugin.renderChecklistChip(ht);
        const dk = `${store.version}:${(this.plugin.settings.notDuplicates || []).length}`;
        if (dk !== this.dupKey) {
            this.dupKey = dk;
            this.dupCount = store.duplicates().length;
        }
        if (this.dupCount) {
            const db = ht.createEl("button", { cls: "sl-dupe-chip", attr: { type: "button", title: "Review likely duplicates and merge them" } });
            (0, obsidian_1.setIcon)(db.createSpan({ cls: "sl-btn-icon" }), "copy");
            db.createSpan({ text: `${this.dupCount} possible duplicate${this.dupCount === 1 ? "" : "s"}` });
            db.addEventListener("click", () => new merge_1.DuplicatesModal(this.app, this.plugin, () => this.schedule()).open());
        }
        if (!this.embedded) {
            const gb = (0, ui_1.textButton)(ht, "Graph", () => void this.plugin.openGraph());
            gb.setAttr("aria-label", "Open the item graph");
        }
        const tabs = page.createDiv({ cls: "sl-tabs", attr: { role: "tablist", "aria-label": "Item tables" } });
        for (const ty of types) {
            const b = tabs.createEl("button", { cls: "sl-tab", attr: { type: "button", role: "tab", "aria-selected": String(ty.id === this.typeId), "data-sl-focus": `tab-${ty.id}` } });
            b.createSpan({ cls: "sl-tab-dot" }).setCssProps({ background: ty.color });
            b.createSpan({ text: ty.name });
            b.createSpan({ cls: "sl-count", text: String(store.list(ty.id).length) });
            b.addEventListener("click", () => this.showType(ty.id));
        }
        const add = tabs.createEl("button", { cls: "sl-tab sl-tab-add", attr: { type: "button", "aria-label": "New item type" } });
        (0, obsidian_1.setIcon)(add.createSpan({ cls: "sl-btn-icon" }), "plus");
        add.createSpan({ text: "New type" });
        add.addEventListener("click", () => new typemodals_1.TypeModal(this.app, this.plugin, null, (nt) => this.showType(nt.id, true)).open());
        if (!type) {
            const e = page.createDiv({ cls: "sl-empty" });
            e.createDiv({ text: "No item types yet." });
            (0, ui_1.textButton)(e, "Create a table", () => new typemodals_1.TypeModal(this.app, this.plugin, null, (nt) => this.showType(nt.id, true)).open(), "mod-cta");
            return;
        }
        const body = page.createDiv({ cls: `sl-items-body${this.selected ? " has-drawer" : ""}` });
        const main = body.createDiv({ cls: "sl-items-main" });
        const bar = main.createDiv({ cls: "sl-bar" });
        (0, ui_1.textButton)(bar, `New ${type.singular.toLowerCase()}`, () => {
            this.draft = true;
            this.render();
        }, "mod-cta").setAttr("data-sl-focus", "new");
        const search = bar.createEl("input", { cls: "sl-search", attr: { type: "search", placeholder: `Search ${type.name.toLowerCase()}`, "aria-label": `Search ${type.name}`, "data-sl-focus": "search" } });
        search.value = this.query;
        const right = bar.createDiv({ cls: "sl-tools" });
        (0, ui_1.textButton)(right, "Add column", () => new typemodals_1.FieldModal(this.app, this.plugin, type.id, null).open());
        (0, ui_1.iconButton)(right, "settings-2", `${type.name} table settings`, () => new typemodals_1.TypeModal(this.app, this.plugin, type).open(), "is-ghost");
        this.bulkHost = main.createDiv({ cls: "sl-bulk-host" });
        const tableHost = main.createDiv({ cls: "sl-table-wrap" });
        search.addEventListener("input", () => {
            this.query = search.value;
            this.renderTable(tableHost, type);
        });
        this.renderTable(tableHost, type);
        tableHost.scrollTop = scroll;
        const sel = store.get(this.selected);
        if (sel)
            this.renderDrawer(body.createDiv({ cls: "sl-drawer", attr: { role: "region", "aria-label": `${sel.name} details` } }), sel);
        el.scrollTop = pageScroll;
        if (focusKey)
            el.querySelector(`[data-sl-focus="${CSS.escape(focusKey)}"]`)?.focus();
        else if (this.draft)
            el.querySelector('[data-sl-focus="draft"]')?.focus();
    }
    /* ---------------- table ---------------- */
    /** Value used to sort a row by `key`; empty values always sort last. */
    /** Reverse links shown as read-only columns: e.g. People → Projects (from a project's Team), Accounts → People & Projects. */
    backRefs(type) {
        const out = [];
        for (const ot of this.store.typeList()) {
            if (ot.id === type.id) continue;
            const fs = ot.fields.filter((f) => f.type === "ref" && f.ref === type.id);
            if (fs.length) out.push({ key: `back:${ot.id}`, type: ot, fields: fs });
        }
        return out;
    }
    backItems(it, br) {
        return this.store.list(br.type.id).filter((o) => br.fields.some((f) => (0, items_1.values)(o, f.id).includes(it.id)));
    }
    sortValue(it, key, type, counts) {
        const store = this.store;
        if (key.startsWith("back:")) {
            const br = this.backRefs(type).find((b) => b.key === key);
            return br ? this.backItems(it, br).map((o) => o.name).join(", ") : "";
        }
        if (key === "name") return it.name;
        if (key === "aka") return it.aliases.join(", ");
        if (key === "notes") return counts.get(it.id) ?? 0;
        const f = type.fields.find((x) => x.id === key);
        if (!f) return "";
        if (f.type === "ref") return store.refs(it, f).map((r) => r.name).join(", ");
        return (0, items_1.values)(it, f.id).join(", ");
    }
    sortedRows(type, rows) {
        const so = this.sorts[type.id];
        if (!so) return rows;
        const counts = new Map();
        if (so.key === "notes") for (const it of rows) counts.set(it.id, this.plugin.linker.mentionsOf(it).length);
        const v = new Map(rows.map((it) => [it.id, this.sortValue(it, so.key, type, counts)]));
        const empty = (x) => x === "" || x == null;
        return [...rows].sort((a, b) => {
            const x = v.get(a.id), y = v.get(b.id);
            if (empty(x) !== empty(y)) return empty(x) ? 1 : -1;
            const c = typeof x === "number" ? x - y : String(x).localeCompare(String(y), undefined, { numeric: true, sensitivity: "base" });
            return c ? c * so.dir : a.name.localeCompare(b.name);
        });
    }
    /** Header cell that sorts on click: name → A–Z → Z–A → off. */
    sortHeader(th, type, key, label) {
        const so = this.sorts[type.id];
        const on = so && so.key === key;
        th.setAttr("aria-sort", on ? (so.dir === 1 ? "ascending" : "descending") : "none");
        const b = th.createEl("button", { cls: `sl-th-sort${on ? " is-on" : ""}`, attr: { type: "button", title: `Sort by ${label}`, "data-sl-focus": `sort-${key}` } });
        b.createSpan({ text: label });
        const ic = b.createSpan({ cls: "sl-th-arrow", attr: { "aria-hidden": "true" } });
        (0, obsidian_1.setIcon)(ic, on ? (so.dir === 1 ? "arrow-up" : "arrow-down") : "arrow-up-down");
        b.addEventListener("click", () => {
            if (!on) this.sorts[type.id] = { key, dir: 1 };
            else if (so.dir === 1) this.sorts[type.id] = { key, dir: -1 };
            else delete this.sorts[type.id];
            this.render();
        });
        return b;
    }
    renderTable(host, type) {
        const store = this.store;
        host.empty();
        const q = this.query.trim().toLowerCase();
        const filtered = store.list(type.id).filter((i) => !q || [i.name, ...i.aliases, ...Object.values(i.values).flat()].some((s) => String(s).toLowerCase().includes(q)));
        const rows = this.sortedRows(type, filtered);
        for (const id of [...this.picked]) if (!store.get(id) || store.get(id).type !== type.id) this.picked.delete(id);
        this.rowOrder = rows.slice(0, 500).map((r) => r.id);
        const table = host.createEl("table", { cls: "sl-table" });
        const thead = table.createEl("thead").createEl("tr");
        const thc = thead.createEl("th", { cls: "sl-col-check" });
        const all = thc.createEl("input", { attr: { type: "checkbox", "aria-label": `Select all ${type.name.toLowerCase()}`, "data-sl-focus": "pick-all" } });
        this.allBox = all;
        all.addEventListener("change", () => {
            if (all.checked) this.rowOrder.forEach((id) => this.picked.add(id));
            else this.picked.clear();
            this.syncPicks(type);
        });
        thead.createEl("th", { cls: "sl-col-visual", attr: { "aria-label": "Badge or color" } });
        this.sortHeader(thead.createEl("th", { cls: "sl-th-s" }), type, "name", "Name");
        this.sortHeader(thead.createEl("th", { cls: "sl-th-s" }), type, "aka", "Also known as");
        for (const f of type.fields) {
            const th = thead.createEl("th", { cls: "sl-th-s" });
            const wrap = th.createDiv({ cls: "sl-th-wrap" });
            const b = this.sortHeader(wrap, type, f.id, f.label);
            if (f.type === "ref")
                b.insertBefore(createSpan({ cls: "sl-th-hint", text: `→ ${store.type(f.ref)?.name ?? "?"}` }), b.lastChild);
            th.setAttr("aria-sort", wrap.getAttr("aria-sort"));
            const ed = wrap.createEl("button", { cls: "sl-th-edit", attr: { type: "button", "aria-label": `Edit column ${f.label}`, title: `Edit column “${f.label}”` } });
            (0, obsidian_1.setIcon)(ed, "pencil");
            ed.addEventListener("click", () => new typemodals_1.FieldModal(this.app, this.plugin, type.id, f).open());
        }
        for (const br of this.backRefs(type)) {
            const th = thead.createEl("th", { cls: "sl-th-s sl-th-back" });
            this.sortHeader(th, type, br.key, br.type.name).setAttr("title", `${br.type.name} linked to this ${type.singular.toLowerCase()} — edit them in ${br.type.name}`);
        }
        this.sortHeader(thead.createEl("th", { cls: "sl-col-num sl-th-s" }), type, "notes", "Notes");
        thead.createEl("th", { cls: "sl-col-actions", attr: { "aria-label": "Actions" } });
        const tbody = table.createEl("tbody");
        if (this.draft)
            this.renderDraft(tbody, type);
        for (const it of rows.slice(0, 500))
            this.renderRow(tbody, type, it);
        if (!rows.length && !this.draft) {
            const tr = tbody.createEl("tr", { cls: "sl-empty-row" });
            const td = tr.createEl("td", { attr: { colspan: String(type.fields.length + this.backRefs(type).length + 6) } });
            if (q)
                td.setText("No match.");
            else {
                td.createDiv({ text: `No ${type.name.toLowerCase()} yet.` });
                const acts = td.createDiv({ cls: "sl-tools sl-tools-center" });
                (0, ui_1.textButton)(acts, `Add the first ${type.singular.toLowerCase()}`, () => {
                    this.draft = true;
                    this.render();
                }, "mod-cta");
            }
        }
        this.syncPicks(type);
    }
    /** Updates checkboxes, row highlight and the bulk bar without redrawing the table (keeps focus). */
    syncPicks(type) {
        const el = this.contentEl;
        el.querySelectorAll("tr[data-sl-row]").forEach((tr) => {
            const on = this.picked.has(tr.getAttr("data-sl-row"));
            tr.toggleClass("is-picked", on);
            const cb = tr.querySelector(".sl-col-check input");
            if (cb) cb.checked = on;
        });
        if (this.allBox) {
            const n = this.rowOrder.filter((id) => this.picked.has(id)).length;
            this.allBox.checked = n > 0 && n === this.rowOrder.length;
            this.allBox.indeterminate = n > 0 && n < this.rowOrder.length;
        }
        this.renderBulk(type);
    }
    renderBulk(type) {
        const host = this.bulkHost;
        if (!host) return;
        host.empty();
        const n = this.picked.size;
        if (!n) return;
        const store = this.store;
        const ids = [...this.picked];
        const bar = host.createDiv({ cls: "sl-bulk", attr: { role: "toolbar", "aria-label": "Selected items" } });
        bar.createSpan({ cls: "sl-bulk-n", text: `${n} selected` });
        const setBox = bar.createDiv({ cls: "sl-bulk-set" });
        const fsel = setBox.createEl("select", { cls: "dropdown", attr: { "aria-label": "Column to set", "data-sl-focus": "bulk-field" } });
        fsel.createEl("option", { text: "Set a column…", value: "" });
        type.fields.forEach((f) => fsel.createEl("option", { text: f.type === "ref" && f.multi ? `Add to ${f.label}` : `Set ${f.label}`, value: f.id }));
        fsel.value = this.bulkField;
        fsel.addEventListener("change", () => {
            this.bulkField = fsel.value;
            this.renderBulk(type);
            host.querySelector('[data-sl-focus="bulk-value"]')?.focus();
        });
        const f = type.fields.find((x) => x.id === this.bulkField);
        if (f) {
            let ctl;
            if (f.type === "select" || f.type === "ref") {
                ctl = setBox.createEl("select", { cls: "dropdown", attr: { "aria-label": `${f.label} value`, "data-sl-focus": "bulk-value" } });
                if (!(f.type === "ref" && f.multi)) ctl.createEl("option", { text: "— Clear", value: "" });
                const opts = f.type === "select" ? (f.options || []).map((o) => [o, o]) : store.list(f.ref).map((r) => [r.name, r.id]);
                opts.forEach(([t, v]) => ctl.createEl("option", { text: t, value: v }));
            }
            else {
                ctl = setBox.createEl("input", { attr: { type: "text", placeholder: `${f.label} (empty clears)`, "aria-label": `${f.label} value`, "data-sl-focus": "bulk-value" } });
            }
            const apply = setBox.createEl("button", { cls: "mod-cta", text: "Apply", attr: { type: "button" } });
            apply.addEventListener("click", () => {
                const v = ctl.value;
                for (const id of ids) {
                    const it = store.get(id);
                    if (!it) continue;
                    if (f.type === "ref" && f.multi) {
                        if (!v || v === id) continue;
                        store.setValue(id, f.id, [...(0, items_1.values)(it, f.id), v]);
                    }
                    else store.setValue(id, f.id, v === id ? "" : v);
                }
                this.plugin.notify(`Updated ${(0, text_1.plural)(ids.length, type.singular.toLowerCase(), type.name.toLowerCase())}.`);
            });
            if (ctl.tagName === "INPUT") ctl.addEventListener("keydown", (e) => e.key === "Enter" && apply.click());
        }
        const acts = bar.createDiv({ cls: "sl-bulk-acts" });
        if (n === 2) (0, ui_1.textButton)(acts, "Merge…", () => new merge_1.MergeModal(this.app, this.plugin, ids[0], ids[1], (tid) => {
            this.picked.clear();
            this.selected = tid;
            this.render();
        }).open(), "is-ghost");
        (0, ui_1.textButton)(acts, "Delete…", () => {
            new modals_1.ConfirmModal(this.app, `Delete ${(0, text_1.plural)(n, type.singular.toLowerCase(), type.name.toLowerCase())}?`, `They are removed from ${type.name} and unlinked from your notes. The text of your notes is not changed.`, "Delete", () => {
                store.removeMany(ids);
                this.picked.clear();
                if (ids.includes(this.selected)) this.selected = null;
            }, true).open();
        }, "is-danger");
        (0, ui_1.iconButton)(acts, "x", "Clear selection", () => {
            this.picked.clear();
            this.syncPicks(type);
        }, "is-ghost sl-mini");
    }
    renderDraft(tbody, type) {
        const tr = tbody.createEl("tr", { cls: "sl-draft" });
        tr.createEl("td", { cls: "sl-col-check" });
        tr.createEl("td", { cls: "sl-col-visual" });
        const td = tr.createEl("td", { attr: { colspan: String(type.fields.length + this.backRefs(type).length + 4) } });
        const wrap = td.createDiv({ cls: "sl-draft-row" });
        const input = wrap.createEl("input", { cls: "sl-cell-input", attr: { type: "text", placeholder: `${type.singular} name`, "aria-label": `New ${type.singular.toLowerCase()} name`, "data-sl-focus": "draft", maxlength: "80" } });
        const err = wrap.createSpan({ cls: "sl-err-inline", attr: { role: "alert" } });
        const create = () => {
            const name = input.value.trim();
            if (!name)
                return;
            try {
                const it = this.store.create(type.id, name);
                this.plugin.notify(`Added “${it.name}”.`);
                input.value = "";
            }
            catch (e) {
                err.setText(e.message);
            }
        };
        (0, ui_1.textButton)(wrap, "Add", create, "mod-cta");
        (0, ui_1.textButton)(wrap, "Done", () => {
            this.draft = false;
            this.render();
        }, "is-ghost");
        wrap.createSpan({ cls: "sl-muted sl-small", text: "Enter adds · Esc closes" });
        input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                create();
            }
            else if (e.key === "Escape") {
                this.draft = false;
                this.render();
            }
        });
        input.addEventListener("input", () => err.setText(""));
    }
    renderRow(tbody, type, it) {
        const store = this.store;
        const tr = tbody.createEl("tr", { cls: this.selected === it.id ? "is-selected" : "", attr: { "data-sl-row": it.id } });
        const ctd = tr.createEl("td", { cls: "sl-col-check" });
        const cb = ctd.createEl("input", { attr: { type: "checkbox", "aria-label": `Select ${it.name}`, "data-sl-focus": `pick-${it.id}` } });
        cb.checked = this.picked.has(it.id);
        cb.addEventListener("click", (e) => {
            const on = cb.checked;
            if (e.shiftKey && this.lastPick && this.rowOrder.includes(this.lastPick)) {
                const [i, j] = [this.rowOrder.indexOf(this.lastPick), this.rowOrder.indexOf(it.id)].sort((x, y) => x - y);
                this.rowOrder.slice(i, j + 1).forEach((id) => (on ? this.picked.add(id) : this.picked.delete(id)));
            }
            else if (on) this.picked.add(it.id);
            else this.picked.delete(it.id);
            this.lastPick = it.id;
            this.syncPicks(type);
        });
        const vis = tr.createEl("td", { cls: "sl-col-visual" });
        const vwrap = vis.createDiv({ cls: "sl-vis" });
        if (type.display === "badge") {
            (0, ui_1.itemVisual)(store, vwrap, it, 28);
        }
        else {
            const b = vwrap.createEl("button", { cls: "sl-vis-btn", attr: { type: "button", "aria-label": type.display === "tag" ? `Icon and color of ${it.name}` : `Color of ${it.name}`, title: type.display === "tag" ? "Change icon and color" : "Change color", "data-sl-focus": `color-${it.id}` } });
            (0, ui_1.itemVisual)(store, b, it, 28);
            b.addEventListener("click", () => this.openColor(b, it));
        }
        const name = tr.createEl("td", { cls: "sl-col-name" }).createEl("input", { cls: "sl-cell-input sl-name-input", attr: { type: "text", "aria-label": "Name", "data-sl-focus": `name-${it.id}`, maxlength: "80" } });
        name.value = it.name;
        name.addEventListener("change", () => {
            try {
                this.store.update(it.id, { name: name.value });
            }
            catch (e) {
                name.value = it.name;
                name.addClass("is-invalid");
                this.plugin.notify(e.message);
            }
        });
        this.enterBlurs(name);
        const al = tr.createEl("td").createEl("input", { cls: "sl-cell-input", attr: { type: "text", "aria-label": `Other names for ${it.name}`, placeholder: "—", "data-sl-focus": `alias-${it.id}` } });
        al.value = it.aliases.join(", ");
        al.addEventListener("change", () => this.store.update(it.id, { aliases: [...new Set(al.value.split(",").map((x) => x.trim()).filter((x) => x.length >= 2))] }));
        this.enterBlurs(al);
        for (const f of type.fields)
            this.renderCell(tr.createEl("td"), it, f);
        for (const br of this.backRefs(type)) {
            const box = tr.createEl("td", { cls: "sl-col-back" }).createDiv({ cls: "sl-refs sl-refs-ro" });
            const list = this.backItems(it, br);
            if (!list.length) box.createSpan({ cls: "sl-muted", text: "—" });
            for (const o of list.slice(0, 6)) {
                const c = (0, ui_1.chip)(store, box, o);
                c.setAttr("role", "button");
                c.setAttr("tabindex", "0");
                c.addEventListener("click", () => this.select(o.id));
            }
            if (list.length > 6) box.createSpan({ cls: "sl-muted sl-small", text: `+${list.length - 6}` });
        }
        const notes = this.plugin.linker.mentionsOf(it).length;
        const nb = tr.createEl("td", { cls: "sl-col-num" }).createEl("button", { cls: "sl-num-btn", text: String(notes), attr: { type: "button", "aria-label": `Linked in ${(0, text_1.plural)(notes, "note")} — show details`, "data-sl-focus": `notes-${it.id}` } });
        nb.addEventListener("click", () => this.toggle(it.id));
        const act = tr.createEl("td", { cls: "sl-col-actions" });
        (0, ui_1.iconButton)(act, "more-vertical", `Details of ${it.name}`, () => this.toggle(it.id), "is-ghost sl-mini").setAttr("data-sl-focus", `open-${it.id}`);
    }
    toggle(id) {
        this.selected = this.selected === id ? null : id;
        this.render();
    }
    enterBlurs(input) {
        input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                input.blur();
            }
        });
    }
    renderCell(td, it, f) {
        const store = this.store;
        const key = `${f.id}-${it.id}`;
        if (f.type === "select") {
            const s = td.createEl("select", { cls: "dropdown sl-cell-select", attr: { "aria-label": `${f.label} of ${it.name}`, "data-sl-focus": key } });
            s.createEl("option", { text: "—", value: "" });
            const cur = (0, items_1.values)(it, f.id)[0] ?? "";
            const opts = [...(f.options ?? [])];
            if (cur && !opts.includes(cur))
                opts.push(cur);
            opts.forEach((o) => s.createEl("option", { text: o, value: o }));
            s.value = cur;
            s.addEventListener("change", () => store.setValue(it.id, f.id, s.value));
            return;
        }
        if (f.type === "ref") {
            const target = store.type(f.ref);
            const cur = store.refs(it, f);
            const box = td.createDiv({ cls: "sl-refs" });
            if (f.multi) {
                for (const r of cur) {
                    const isAuto = !!(it.auto && it.auto[f.id] && it.auto[f.id].includes(r.id));
                    const c = box.createSpan({ cls: `sl-ref${isAuto ? " is-auto" : ""}` });
                    (0, ui_1.chip)(store, c, r).setAttr("title", isAuto ? "Added from your notes — remove it and it won't come back" : r.name);
                    (0, ui_1.iconButton)(c, "x", `Remove ${r.name}`, () => store.setValue(it.id, f.id, cur.filter((x) => x.id !== r.id).map((x) => x.id)), "is-ghost sl-mini sl-ref-x");
                }
                if (!target)
                    return;
                const add = box.createEl("button", { cls: "sl-ref-add-btn", attr: { type: "button", "aria-label": `${f.label} of ${it.name} — choose`, "aria-haspopup": "listbox", "data-sl-focus": key } });
                (0, obsidian_1.setIcon)(add.createSpan({ cls: "sl-ref-add-ic" }), "plus");
                if (!cur.length)
                    add.createSpan({ text: "Add" });
                add.addEventListener("click", () => this.openRefPicker(add, it, f, key));
                return;
            }
            const s = box.createEl("select", { cls: `dropdown sl-cell-select${f.multi ? " sl-ref-add" : ""}`, attr: { "aria-label": `${f.label} of ${it.name}`, "data-sl-focus": key } });
            s.createEl("option", { text: f.multi ? "+ Add" : "—", value: "" });
            const options = target ? store.list(target.id).filter((x) => x.id !== it.id && (!f.multi || !cur.some((c) => c.id === x.id))) : [];
            options.forEach((o) => s.createEl("option", { text: o.name, value: o.id }));
            if (target)
                s.createEl("option", { text: `New ${target.singular.toLowerCase()}…`, value: "__new" });
            if (!f.multi) {
                s.value = cur[0]?.id ?? "";
                if (cur[0] && it.auto && it.auto[f.id] && it.auto[f.id].includes(cur[0].id)) {
                    box.addClass("is-auto");
                    s.setAttr("title", "Filled from your notes — change it and your choice is kept");
                }
            }
            s.addEventListener("change", () => {
                if (s.value === "__new" && target) {
                    s.value = f.multi ? "" : cur[0]?.id ?? "";
                    this.plugin.openNewItem(target.id, "", (created) => store.setValue(it.id, f.id, f.multi ? [...cur.map((c) => c.id), created.id] : created.id));
                    return;
                }
                store.setValue(it.id, f.id, f.multi ? [...cur.map((c) => c.id), s.value].filter(Boolean) : s.value);
            });
            return;
        }
        const input = td.createEl("input", { cls: "sl-cell-input", attr: { type: f.type === "url" ? "url" : "text", "aria-label": `${f.label} of ${it.name}`, placeholder: "—", "data-sl-focus": key } });
        input.value = (0, items_1.values)(it, f.id).join(", ");
        input.addEventListener("change", () => store.setValue(it.id, f.id, input.value));
        this.enterBlurs(input);
    }
    /** Figma-style multi-select: search, checkmarks, stays open while you pick several. */
    openRefPicker(anchor, it, f, key) {
        const store = this.store;
        const target = store.type(f.ref);
        if (!target)
            return;
        const noun = target.name.toLowerCase();
        this.plugin.popover.open(anchor.getBoundingClientRect(), (el) => {
            el.addClass("sl-ms-pop");
            const search = el.createDiv({ cls: "sl-ms-search" });
            (0, obsidian_1.setIcon)(search.createSpan({ cls: "sl-ms-search-ic" }), "search");
            const input = search.createEl("input", { attr: { type: "text", placeholder: `Search ${noun}`, "aria-label": `Search ${noun}`, autocomplete: "off", spellcheck: "false" } });
            const list = el.createDiv({ cls: "sl-ms-list", attr: { role: "listbox", "aria-multiselectable": "true", "aria-label": f.label } });
            const foot = el.createDiv({ cls: "sl-ms-foot" });
            const add = foot.createEl("button", { cls: "sl-ms-new", attr: { type: "button" } });
            (0, obsidian_1.setIcon)(add.createSpan({ cls: "sl-ms-check" }), "plus");
            add.createSpan({ text: `New ${target.singular.toLowerCase()}…` });
            const count = foot.createSpan({ cls: "sl-ms-count" });
            let active = 0;
            let shown = [];
            let rows = [];
            const chosen = () => {
                const cur = store.get(it.id);
                return cur ? store.refs(cur, f).map((x) => x.id) : [];
            };
            const mark = () => rows.forEach((r, i) => {
                r.toggleClass("is-active", i === active);
                if (i === active)
                    r.scrollIntoView({ block: "nearest" });
            });
            const toggle = (o) => {
                const ids = chosen();
                store.setValue(it.id, f.id, ids.includes(o.id) ? ids.filter((x) => x !== o.id) : [...ids, o.id]);
                draw();
            };
            const draw = () => {
                const top = list.scrollTop;
                list.empty();
                const q = input.value.trim().toLowerCase();
                const sel = new Set(chosen());
                shown = store.list(target.id).filter((x) => x.id !== it.id && (!q || x.name.toLowerCase().includes(q) || x.aliases.some((a) => a.toLowerCase().includes(q))));
                active = Math.min(active, Math.max(0, shown.length - 1));
                if (!shown.length)
                    list.createDiv({ cls: "sl-ms-empty", text: q ? "No match" : `No ${noun} yet` });
                rows = shown.map((o, i) => {
                    const on = sel.has(o.id);
                    const row = list.createDiv({ cls: `sl-ms-row${on ? " is-on" : ""}`, attr: { role: "option", "aria-selected": String(on) } });
                    const ck = row.createSpan({ cls: "sl-ms-check" });
                    if (on)
                        (0, obsidian_1.setIcon)(ck, "check");
                    (0, ui_1.itemVisual)(store, row, o, 18);
                    row.createSpan({ cls: "sl-ms-label", text: o.name });
                    row.addEventListener("mousedown", (e) => e.preventDefault());
                    row.addEventListener("mousemove", () => {
                        if (active !== i) {
                            active = i;
                            mark();
                        }
                    });
                    row.addEventListener("click", () => toggle(o));
                    return row;
                });
                count.setText(sel.size ? `${sel.size} selected` : "");
                list.scrollTop = top;
                mark();
            };
            input.addEventListener("input", () => {
                active = 0;
                draw();
            });
            input.addEventListener("keydown", (e) => {
                if ((e.key === "ArrowDown" || e.key === "ArrowUp") && shown.length) {
                    e.preventDefault();
                    active = (active + (e.key === "ArrowDown" ? 1 : -1) + shown.length) % shown.length;
                    mark();
                }
                else if (e.key === "Enter" && shown[active]) {
                    e.preventDefault();
                    toggle(shown[active]);
                }
            });
            add.addEventListener("click", () => {
                const name = input.value.trim();
                this.plugin.popover.close();
                this.plugin.openNewItem(target.id, name, (created) => store.setValue(it.id, f.id, [...chosen(), created.id]));
            });
            draw();
            input.focus();
        }, `refs:${key}`, {
            label: `${f.label} of ${it.name}`,
            onClose: () => this.contentEl.querySelector(`[data-sl-focus="${CSS.escape(key)}"]`)?.focus(),
        });
    }
    /* ---------------- badge & color ---------------- */
    randomize(it) {
        this.store.update(it.id, { seed: `${it.name}#${Math.random().toString(36).slice(2, 8)}` });
    }
    openBadgeDesign(anchor, it) {
        const store = this.store;
        this.plugin.popover.open(anchor.getBoundingClientRect(), (el) => {
            el.addClass("sl-color-pop");
            el.createDiv({ cls: "sl-pop-q", text: `Pick avatar for ${it.name}` });
            const scroller = el.createDiv({ cls: "sl-badge-design-scroll" });
            const grid = scroller.createDiv({ cls: "sl-badge-design-grid", attr: { role: "radiogroup", "aria-label": "Avatar" } });
            const cur = it.seed || it.name;
            const BATCH = 20;
            const { avatarEl } = require("./avatar");
            const addBatch = (includeCurrent) => {
                const seeds = Array.from({ length: BATCH }, () => `${it.name}#${Math.random().toString(36).slice(2, 8)}`);
                if (includeCurrent) seeds[0] = cur;
                const first = grid.children.length;
                for (const seed of seeds) {
                    const b = grid.createEl("button", { cls: `sl-badge-design-opt${seed === cur ? " is-on" : ""}`, attr: { type: "button", role: "radio", "aria-checked": String(seed === cur), "aria-label": "Avatar option" } });
                    avatarEl(b, seed, 40, undefined, "sl-av");
                    b.addEventListener("click", () => {
                        store.update(it.id, { seed });
                        this.plugin.popover.close();
                    });
                }
                return first;
            };
            addBatch(true);
            const foot = el.createDiv({ cls: "sl-pop-foot" });
            const moreBtn = foot.createEl("button", { cls: "sl-btn is-ghost", text: "Show more", attr: { type: "button" } });
            moreBtn.addEventListener("click", () => {
                const first = addBatch(false);
                const firstNew = grid.children[first];
                if (firstNew) scroller.scrollTo({ top: firstNew.offsetTop, behavior: "smooth" });
            });
        }, `badge-design:${it.id}`, { label: `Pick avatar for ${it.name}` });
    }
    openColor(anchor, it) {
        const store = this.store;
        const type = store.typeOf(it);
        this.plugin.popover.open(anchor.getBoundingClientRect(), (el) => {
            el.addClass("sl-color-pop");
            if (type.display === "tag") {
                // Project icon (IBM Carbon style)
                el.createDiv({ cls: "sl-pop-q", text: `Icon of ${it.name}` });
                const ICONS = require("./icons");
                const grid = el.createDiv({ cls: "sl-icon-grid", attr: { role: "radiogroup", "aria-label": "Icon" } });
                const curIc = store.icon(it);
                for (const [name, ic] of Object.entries(ICONS.ICONS)) {
                    const b = grid.createEl("button", { cls: `sl-icon-opt${curIc === name ? " is-on" : ""}`, attr: { type: "button", role: "radio", "aria-checked": String(curIc === name), "aria-label": ic.label, title: ic.label } });
                    b.setCssProps({ "--sl-c": store.color(it) });
                    ICONS.iconEl(b, name, "sl-icon-opt-ic");
                    b.addEventListener("click", () => {
                        store.update(it.id, { icon: name });
                        this.plugin.popover.close();
                    });
                }
            }
            el.createDiv({ cls: "sl-pop-q", text: `Color of ${it.name}` });
            const sw = el.createDiv({ cls: "sl-swatches", attr: { role: "radiogroup", "aria-label": "Color" } });
            const cur = store.color(it);
            for (const c of text_1.PALETTE) {
                const b = sw.createEl("button", { cls: `sl-swatch${cur === c ? " is-on" : ""}`, attr: { type: "button", role: "radio", "aria-checked": String(cur === c), "aria-label": c } });
                b.setCssProps({ background: c });
                b.addEventListener("click", () => {
                    store.update(it.id, { color: c });
                    this.plugin.popover.close();
                });
            }
            const row = el.createDiv({ cls: "sl-color-row" });
            const lab = row.createEl("label", { cls: "sl-small", text: "Custom" });
            const custom = lab.createEl("input", { attr: { type: "color" } });
            custom.value = cur;
            custom.addEventListener("change", () => store.update(it.id, { color: custom.value }));
            if (type.display === "monogram") {
                const ml = row.createEl("label", { cls: "sl-small", text: "Letters" });
                const mono = ml.createEl("input", { cls: "sl-mono-input", attr: { type: "text", maxlength: "3", placeholder: store.short(it) } });
                mono.value = it.short;
                mono.addEventListener("change", () => store.update(it.id, { short: mono.value.trim().slice(0, 3) }));
            }
            const foot = el.createDiv({ cls: "sl-pop-foot" });
            (0, ui_1.textButton)(foot, "Use table color", () => {
                store.update(it.id, { color: "" });
                this.plugin.popover.close();
            }, "is-ghost");
        }, `color:${it.id}`, { label: `Color of ${it.name}` });
    }
    /* ---------------- details drawer ---------------- */
    renderDrawer(el, it) {
        const store = this.store;
        const p = this.plugin;
        const type = store.typeOf(it);
        const head = el.createDiv({ cls: "sl-drawer-head" });
        const vis = head.createDiv({ cls: "sl-drawer-visual" });
        (0, ui_1.itemVisual)(store, vis, it, 64);
        const tools = vis.createDiv({ cls: "sl-tools" });
        if (type.display === "badge") {
            const b = (0, ui_1.textButton)(tools, "Pick Avatar", () => this.openBadgeDesign(b, it), "is-ghost");
        }
        else {
            const b = (0, ui_1.textButton)(tools, type.display === "tag" ? "Icon & color" : "Color", () => this.openColor(b, it), "is-ghost");
        }
        const ht = head.createDiv({ cls: "sl-tools" });
        (0, ui_1.iconButton)(ht, "waypoints", "Show in graph", () => void p.openGraph(`i:${it.id}`), "is-ghost sl-mini");
        (0, ui_1.iconButton)(ht, "x", "Close details", () => this.toggle(it.id), "is-ghost sl-mini");
        el.createDiv({ cls: "sl-drawer-name", text: it.name });
        el.createDiv({ cls: "sl-muted sl-small", text: [type.singular, it.aliases.length ? `also “${it.aliases.join("”, “")}”` : ""].filter(Boolean).join(" · ") });
        const facts = el.createDiv({ cls: "sl-facts" });
        for (const f of type.fields) {
            const vals = f.type === "ref" ? store.refs(it, f) : (0, items_1.values)(it, f.id);
            if (!vals.length)
                continue;
            const row = facts.createDiv({ cls: "sl-fact" });
            row.createSpan({ cls: "sl-muted sl-small", text: f.label });
            const v = row.createDiv({ cls: "sl-fact-v" });
            if (f.type === "ref")
                vals.forEach((r) => (0, ui_1.attachItemCard)(p, (0, ui_1.chip)(store, v, r), r));
            else if (f.type === "url") {
                const a = v.createEl("a", { text: String(vals[0]), href: String(vals[0]) });
                a.setAttr("target", "_blank");
            }
            else
                v.setText(vals.join(", "));
        }
        for (const ot of store.typeList()) {
            for (const f of ot.fields) {
                if (f.type !== "ref" || f.ref !== type.id)
                    continue;
                const back = store.list(ot.id).filter((o) => (0, items_1.values)(o, f.id).includes(it.id));
                if (!back.length)
                    continue;
                const row = facts.createDiv({ cls: "sl-fact" });
                row.createSpan({ cls: "sl-muted sl-small", text: `${ot.name} (${f.label.toLowerCase()})` });
                const v = row.createDiv({ cls: "sl-fact-v" });
                back.forEach((o) => (0, ui_1.attachItemCard)(p, (0, ui_1.chip)(store, v, o), o));
            }
        }
        for (const f of type.fields) {
            if (f.type !== "ref" || !f.ref)
                continue;
            const have = (0, items_1.values)(it, f.id);
            const sug = p.linker.coMentioned(it, f.ref, 2).filter((x) => !have.includes(x.item.id)).slice(0, 4);
            if (!sug.length || (!f.multi && have.length))
                continue;
            const box = el.createDiv({ cls: "sl-sec" });
            box.createDiv({ cls: "sl-sec-title", text: `Suggested ${f.label.toLowerCase()}` });
            for (const s of sug) {
                const r = box.createDiv({ cls: "sl-sug" });
                (0, ui_1.chip)(store, r, s.item);
                r.createSpan({ cls: "sl-muted sl-small", text: `together in ${(0, text_1.plural)(s.notes, "note")}` });
                (0, ui_1.textButton)(r, f.multi ? "Add" : "Set", () => store.setValue(it.id, f.id, f.multi ? [...have, s.item.id] : s.item.id), "is-ghost");
            }
        }
        const notes = p.linker.mentionsOf(it);
        const sec = el.createDiv({ cls: "sl-sec" });
        sec.createDiv({ cls: "sl-sec-title", text: notes.length ? `Linked in ${(0, text_1.plural)(notes.length, "note")}` : "Linked notes" });
        if (!notes.length)
            sec.createDiv({ cls: "sl-muted sl-small", text: `Write “${store.label(it)}” in a note, or type @ — the note appears here once its linked items are saved.` });
        for (const f of notes.slice(0, 12)) {
            const r = sec.createDiv({ cls: "sl-note-row" });
            const a = r.createEl("a", { cls: "sl-note-link", text: f.basename, href: "#" });
            a.addEventListener("click", (e) => {
                e.preventDefault();
                void this.app.workspace.getLeaf(e.metaKey || e.ctrlKey ? "tab" : false).openFile(f);
            });
            r.createSpan({ cls: "sl-muted sl-small", text: (0, obsidian_1.moment)(f.stat.mtime).fromNow() });
        }
        const foot = el.createDiv({ cls: "sl-drawer-foot" });
        (0, ui_1.textButton)(foot, "Merge into…", () => new merge_1.MergeModal(this.app, this.plugin, it.id, null, (tid) => {
            this.selected = tid;
            this.render();
        }).open(), "is-ghost").setAttr("title", "Merge this item into another one — it becomes an alias");
        (0, ui_1.textButton)(foot, `Delete ${type.singular.toLowerCase()}…`, () => {
            new modals_1.ConfirmModal(this.app, `Delete “${it.name}”?`, `It is removed from ${type.name}${notes.length ? ` and unlinked from ${(0, text_1.plural)(notes.length, "note")}` : ""}. The text of your notes is not changed.`, "Delete", () => {
                this.selected = null;
                store.remove(it.id);
            }, true).open();
        }, "is-danger");
    }
}
exports.ItemsView = ItemsView;
};
__defs["linker"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.Linker = void 0;
const inline_1 = require("./inline");
const items_1 = require("./items");
const ollama_1 = require("./ollama");
const text_1 = require("./text");
const AI_CATALOG = 250;
const AI_TEXT = 6000;
/** Finds the items a note mentions, decides what needs you, and keeps the note's linked items up to date. */
class Linker {
    constructor(plugin) {
        this.plugin = plugin;
        this.memo = new Map();
        this.decisions = 0;
    }
    get store() {
        return this.plugin.store;
    }
    get state() {
        return this.plugin.state;
    }
    bump() {
        this.decisions++;
    }
    analyze(path, body) {
        const v = `${this.store.version}:${this.decisions}:${this.plugin.settings.boldness}`;
        const m = this.memo.get(path);
        if (m && m.body === body && m.v === v)
            return m.a;
        const a = this.compute(path, body);
        if (this.memo.size > 300)
            this.memo.clear();
        this.memo.set(path, { body, v, a });
        return a;
    }
    compute(path, body) {
        const store = this.store;
        const b = this.plugin.settings.boldness;
        const rejected = new Set(this.state.rejected[path] ?? []);
        const resolved = this.state.resolved[path] ?? {};
        const out = [];
        const taken = new Set();
        // 1. [[Wikilinks]] whose target is an item name (notes written before items moved into tables).
        const linkRanges = [];
        const byItem = new Map();
        for (const l of (0, inline_1.linkTargets)(body)) {
            linkRanges.push([l.start, l.end]);
            const it = store.byName(l.link.split("/").pop() ?? l.link);
            if (!it)
                continue;
            const text = l.label ?? store.label(it);
            const m = byItem.get(it.id);
            if (m)
                m.occ.push({ start: l.start, end: l.end, text });
            else
                byItem.set(it.id, { id: `link:${it.id}`, key: `link:${it.id}`, text, start: l.start, end: l.end, occ: [{ start: l.start, end: l.end, text }], state: "item", target: it.id, confidence: 1, why: "Linked in this note", source: "link" });
        }
        out.push(...byItem.values());
        // 2. Names in the text.
        const hits = store.matcher.scan(body, linkRanges);
        const sure = new Set(byItem.keys());
        for (const h of hits) {
            const rid = resolved[h.key];
            if (rid && store.get(rid))
                sure.add(rid);
            else if (h.targets.length === 1 && h.kind !== "first")
                sure.add(h.targets[0]);
        }
        const ctx = store.contextOf(sure);
        for (const h of hits) {
            if (rejected.has(`text:${h.key}`))
                continue;
            taken.add(h.key);
            const autoOff = rejected.has(`auto:${h.key}`);
            const f = h.occ[0];
            const times = h.occ.length > 1 ? ` · named ${h.occ.length}× here` : "";
            const base = { id: `m:${h.key}`, key: h.key, text: f.text, start: f.start, end: f.end, occ: h.occ, source: "name" };
            const rid = resolved[h.key];
            if (rid && store.get(rid)) {
                out.push({ ...base, state: "item", target: rid, options: h.targets.length > 1 ? h.targets : undefined, confidence: 1, why: `Chosen by you${times}`, source: "choice" });
                continue;
            }
            if (h.targets.length === 1) {
                const t = h.targets[0];
                const it = store.get(t);
                const typ = store.typeOf(it);
                if (h.kind === "first") {
                    const inCtx = ctx.has(t);
                    out.push({ ...base, state: b === "bold" && inCtx && !autoOff ? "item" : "suggest", target: t, confidence: inCtx ? 0.88 : 0.78, why: `The only “${f.text}” in ${typ.name}${inCtx ? " · connected to this note" : ""}${times}` });
                }
                else {
                    const why = h.kind === "short" ? `Short name of ${it.name}` : h.kind === "alias" ? `Alias of ${it.name}` : `${typ.singular} name`;
                    out.push({ ...base, state: b !== "careful" && !autoOff ? "item" : "suggest", target: t, confidence: h.kind === "short" ? 0.9 : 0.95, why: why + times });
                }
                continue;
            }
            const inCtx = h.targets.filter((t) => ctx.has(t));
            if (inCtx.length === 1) {
                out.push({ ...base, state: "suggest", target: inCtx[0], options: h.targets, confidence: 0.82, why: `${h.targets.length} items are called “${f.text}” · ${store.get(inCtx[0])?.name} is connected to this note${times}` });
            }
            else {
                out.push({ ...base, state: "choose", options: h.targets, confidence: 0.7, why: `${h.targets.length} items are called “${f.text}”${times}` });
            }
        }
        // 3. Local model: nicknames and names with no item yet.
        const ranges = (0, inline_1.mergeRanges)([...(0, inline_1.protectedRanges)(body), ...linkRanges]);
        const ai = this.state.ai[path];
        if (ai) {
            for (const am of ai.mentions) {
                const key = (0, text_1.nameKey)(am.text);
                if (taken.has(key) || rejected.has(`text:${key}`) || !store.get(am.target))
                    continue;
                const occ = (0, inline_1.findAll)(body, am.text, ranges);
                if (!occ.length)
                    continue;
                taken.add(key);
                const rid = resolved[key];
                const base = { id: `m:${key}`, key, text: occ[0].text, start: occ[0].start, end: occ[0].end, occ };
                if (rid && store.get(rid))
                    out.push({ ...base, state: "item", target: rid, confidence: 1, why: "Chosen by you", source: "choice" });
                else
                    out.push({ ...base, state: b === "bold" && am.confidence >= 0.85 && !rejected.has(`auto:${key}`) ? "item" : "suggest", target: am.target, confidence: am.confidence, why: am.why || "Suggested by your local model", source: "ai" });
            }
            for (const n of ai.newItems) {
                const key = (0, text_1.nameKey)(n.text);
                if (taken.has(key) || rejected.has(`text:${key}`) || this.state.ignored.includes(key) || store.matcher.isKnownName(n.text) || !store.type(n.type))
                    continue;
                const occ = (0, inline_1.findAll)(body, n.text, ranges);
                if (!occ.length)
                    continue;
                taken.add(key);
                const notes = Object.keys(this.state.unknown[key]?.sources ?? {}).length;
                out.push({ id: `new:${key}`, key, text: occ[0].text, start: occ[0].start, end: occ[0].end, occ, state: "new", newType: n.type, confidence: n.confidence, why: `No ${store.type(n.type).singular.toLowerCase()} yet${notes > 1 ? ` · named in ${(0, text_1.plural)(notes, "note")}` : ""}`, source: "ai" });
            }
        }
        // 4. Names you resolved that nothing else found (e.g. found by the model earlier).
        for (const [key, id] of Object.entries(resolved)) {
            if (taken.has(key) || rejected.has(`text:${key}`) || !store.get(id))
                continue;
            const occ = (0, inline_1.findAll)(body, key, ranges);
            if (!occ.length)
                continue;
            taken.add(key);
            out.push({ id: `m:${key}`, key, text: occ[0].text, start: occ[0].start, end: occ[0].end, occ, state: "item", target: id, confidence: 1, why: "Chosen by you", source: "choice" });
        }
        out.sort((a, b2) => a.start - b2.start);
        const items = [...new Set(out.filter((m) => m.state === "item" && m.target).map((m) => m.target))];
        return { mentions: out, items };
    }
    /** Items linked to the note, grouped by table, plus implied items (e.g. the account of a mentioned project). */
    linked(path, body) {
        const a = this.analyze(path, body);
        const store = this.store;
        const entries = new Map();
        for (const id of a.items) {
            const it = store.get(id);
            if (it)
                entries.set(id, { item: it });
        }
        for (const id of a.items) {
            const it = store.get(id);
            if (!it)
                continue;
            for (const f of store.typeOf(it).fields) {
                if (f.type !== "ref" || !f.imply)
                    continue;
                for (const rid of (0, items_1.values)(it, f.id)) {
                    const r = store.get(rid);
                    if (r && !entries.has(rid))
                        entries.set(rid, { item: r, via: it });
                }
            }
        }
        const groups = store
            .typeList()
            .map((type) => ({ type, entries: [...entries.values()].filter((e) => e.item.type === type.id).sort((x, y) => Number(!!x.via) - Number(!!y.via) || x.item.name.localeCompare(y.item.name)) }))
            .filter((g) => g.entries.length);
        return { groups, pending: a.mentions.filter((m) => m.state !== "item").length, total: entries.size };
    }
    /* ------------------------------------------------------------------ decisions */
    resolve(path, key, id) {
        const k = (0, text_1.nameKey)(key);
        (this.state.resolved[path] ??= {})[k] = id;
        this.unreject(path, k, "text");
        this.unreject(path, k, "auto");
        this.bump();
    }
    unresolve(path, key) {
        const r = this.state.resolved[path];
        if (!r)
            return;
        delete r[(0, text_1.nameKey)(key)];
        if (!Object.keys(r).length)
            delete this.state.resolved[path];
        this.bump();
    }
    /** "text": never linked in this note · "auto": still suggested, but never linked on its own. */
    reject(path, key, kind = "text") {
        const k = (0, text_1.nameKey)(key);
        if (kind === "text") {
            const r = this.state.resolved[path];
            if (r)
                delete r[k];
        }
        const list = (this.state.rejected[path] ??= []);
        if (!list.includes(`${kind}:${k}`))
            list.push(`${kind}:${k}`);
        this.bump();
    }
    unreject(path, key, kind = "text") {
        const k = (0, text_1.nameKey)(key);
        const list = this.state.rejected[path];
        if (!list)
            return;
        const next = list.filter((x) => x !== `${kind}:${k}`);
        if (next.length)
            this.state.rejected[path] = next;
        else
            delete this.state.rejected[path];
        this.bump();
    }
    /* ------------------------------------------------------------------ properties */
    plan(fm, wanted, led) {
        const changes = {};
        const nextLed = {};
        const added = [];
        for (const prop of new Set([...wanted.keys(), ...Object.keys(led)])) {
            const current = (0, text_1.toList)(fm[prop]);
            const ours = led[prop] ?? [];
            const user = current.filter((v) => !ours.includes(v));
            const want = [...new Set(wanted.get(prop) ?? [])];
            const mine = want.filter((n) => !user.some((v) => (0, text_1.sameName)(v, n)));
            if (mine.length)
                nextLed[prop] = mine;
            mine.forEach((n) => !ours.some((o) => (0, text_1.sameName)(o, n)) && added.push(n));
            const next = [...user, ...mine];
            if (JSON.stringify(next) !== JSON.stringify(current))
                changes[prop] = next.length ? next : null;
        }
        return { changes, nextLed, added };
    }
    /**
     * Writes the linked items into the note's properties (people / projects / accounts / your types).
     * Values you added yourself are kept; only values Strata Links wrote are ever removed. Returns the names added.
     */
    async syncProps(file) {
        const { app } = this.plugin;
        if (!this.plugin.inScope(file))
            return [];
        const body = (0, text_1.splitFrontmatter)(await app.vault.read(file)).body;
        const linked = this.linked(file.path, body);
        const wanted = new Map();
        for (const g of linked.groups) {
            const prop = g.type.property.trim();
            if (prop)
                wanted.set(prop, [...(wanted.get(prop) ?? []), ...g.entries.map((e) => e.item.name)]);
        }
        const led = this.state.ledger[file.path] ?? {};
        const fmNow = (app.metadataCache.getFileCache(file)?.frontmatter ?? {});
        const p = this.plan(fmNow, wanted, led);
        if (!Object.keys(p.changes).length) {
            this.setLedger(file.path, p.nextLed);
            return [];
        }
        let added = [];
        this.plugin.markSelfWrite(file.path);
        await app.fileManager.processFrontMatter(file, (fm) => {
            const live = this.plan(fm, wanted, led);
            for (const [prop, v] of Object.entries(live.changes)) {
                if (v)
                    fm[prop] = v;
                else
                    delete fm[prop];
            }
            added = live.added;
            this.setLedger(file.path, live.nextLed);
        });
        return added;
    }
    setLedger(path, led) {
        if (Object.keys(led).length)
            this.state.ledger[path] = led;
        else
            delete this.state.ledger[path];
    }
    /** When you leave a note. Returns names newly linked, and the keys that were linked without you deciding. */
    async finalize(file) {
        if (!this.plugin.inScope(file))
            return { added: [], autoKeys: [] };
        const added = await this.syncProps(file);
        if (!added.length)
            return { added, autoKeys: [] };
        const body = (0, text_1.splitFrontmatter)(await this.plugin.app.vault.read(file)).body;
        const names = new Set(added.map(text_1.nameKey));
        const autoKeys = this.analyze(file.path, body)
            .mentions.filter((m) => m.state === "item" && (m.source === "name" || m.source === "ai") && names.has((0, text_1.nameKey)(this.store.get(m.target)?.name ?? "")))
            .map((m) => m.key);
        return { added, autoKeys };
    }
    /** Removes every linked-item value Strata Links wrote into one note's properties. */
    async removeAll(file) {
        const led = this.state.ledger[file.path];
        if (!led)
            return 0;
        let n = 0;
        this.plugin.markSelfWrite(file.path);
        await this.plugin.app.fileManager.processFrontMatter(file, (fm) => {
            for (const [prop, vals] of Object.entries(led)) {
                const cur = (0, text_1.toList)(fm[prop]);
                const kept = cur.filter((v) => !vals.includes(v));
                n += cur.length - kept.length;
                if (kept.length)
                    fm[prop] = kept;
                else
                    delete fm[prop];
            }
        });
        delete this.state.ledger[file.path];
        return n;
    }
    /** An item was renamed: update the values Strata Links wrote. */
    async renameInNotes(item, oldName) {
        await this.editLedgers(oldName, (vals) => vals.map((v) => ((0, text_1.sameName)(v, oldName) ? item.name : v)));
    }
    /** An item was deleted: remove it from the values Strata Links wrote. */
    async removeFromNotes(item) {
        await this.editLedgers(item.name, (vals) => vals.filter((v) => !(0, text_1.sameName)(v, item.name)));
    }
    async editLedgers(name, fn) {
        const { app } = this.plugin;
        for (const [path, led] of Object.entries(this.state.ledger)) {
            const props = Object.entries(led).filter(([, vals]) => vals.some((v) => (0, text_1.sameName)(v, name)));
            if (!props.length)
                continue;
            const file = app.vault.getFileByPath(path);
            if (!file)
                continue;
            this.plugin.markSelfWrite(path);
            await app.fileManager.processFrontMatter(file, (fm) => {
                for (const [prop, vals] of props) {
                    const next = fn(vals);
                    const cur = (0, text_1.toList)(fm[prop]);
                    const updated = [];
                    for (const v of [...cur.filter((v) => !vals.includes(v)), ...next])
                        if (!updated.some((x) => (0, text_1.sameName)(x, v))) updated.push(v);
                    if (updated.length)
                        fm[prop] = updated;
                    else
                        delete fm[prop];
                    if (next.length)
                        led[prop] = next;
                    else
                        delete led[prop];
                }
            });
            if (!Object.keys(led).length)
                delete this.state.ledger[path];
        }
        this.plugin.saveSoon();
    }
    /* ------------------------------------------------------------------ insights */
    /** Notes whose properties list the item, newest first. */
    mentionsOf(item) {
        const { app } = this.plugin;
        const prop = this.store.typeOf(item).property.trim();
        if (!prop)
            return [];
        return app.vault
            .getMarkdownFiles()
            .filter((f) => (0, text_1.toList)(app.metadataCache.getFileCache(f)?.frontmatter?.[prop]).some((v) => (0, text_1.sameName)(v, item.name)))
            .sort((a, b) => b.stat.mtime - a.stat.mtime);
    }
    /** Items of `typeId` linked together with `item` in at least `min` notes. */
    coMentioned(item, typeId, min = 2) {
        const t = this.store.type(typeId);
        if (!t?.property.trim())
            return [];
        const counts = new Map();
        for (const f of this.mentionsOf(item)) {
            for (const v of (0, text_1.toList)(this.plugin.app.metadataCache.getFileCache(f)?.frontmatter?.[t.property])) {
                const o = this.store.byName(v.replace(/^\[\[|\]\]$/g, ""));
                if (o && o.id !== item.id && o.type === typeId)
                    counts.set(o.id, (counts.get(o.id) ?? 0) + 1);
            }
        }
        return [...counts.entries()]
            .filter(([, n]) => n >= min)
            .map(([id, n]) => ({ item: this.store.get(id), notes: n }))
            .sort((a, b) => b.notes - a.notes);
    }
    /* ------------------------------------------------------------------ local model */
    async runAI(file, body, force = false) {
        const s = this.plugin.settings;
        if (!s.useAI || !s.chatModel)
            return null;
        const h = (0, text_1.hash)(`${s.chatModel}\n${this.store.version}\n${body}`);
        const cached = this.state.ai[file.path];
        if (!force && cached?.hash === h)
            return cached;
        const store = this.store;
        const types = store.typeList();
        const linked = this.analyze(file.path, body).items;
        const ctx = store.contextOf(linked);
        const items = store
            .list()
            .sort((a, b) => Number(ctx.has(b.id)) - Number(ctx.has(a.id)))
            .slice(0, AI_CATALOG);
        const catalog = items.map((i) => {
            const t = store.typeOf(i);
            const bits = [i.aliases.length ? `aliases: ${i.aliases.join(", ")}` : "", ...t.fields.filter((f) => f.type === "text" || f.type === "select").map((f) => (0, items_1.values)(i, f.id).join(", ")).filter(Boolean)];
            return `- [${t.id}] ${i.name}${bits.length ? ` (${bits.join("; ")})` : ""}`;
        });
        const typeIds = types.map((t) => t.id);
        const system = `You find mentions of known items in a note from a personal knowledge base. Notes may be written in French or English.
Item types: ${types.map((t) => `${t.id} (${t.name.toLowerCase()})`).join(", ")}.
1. mentions: places where the NOTE refers to a CATALOG item with words that are not exactly its name — a nickname, initials, a misspelling, a short form, a first name. "text" is copied exactly from the NOTE (a few words). "item" is the exact catalog name. Do not list exact names.
2. new_items: real things of these types named in the NOTE that are not in the catalog. "text" is copied exactly from the NOTE. "type" is one of: ${typeIds.join(", ")}. Do not list generic roles ("le client", "the team"), dates or places.
confidence = 0 to 1, strict. why = max 12 words, in the NOTE's language. Return only JSON.`;
        const schema = {
            type: "object",
            properties: {
                mentions: { type: "array", items: { type: "object", properties: { text: { type: "string" }, item: { type: "string" }, confidence: { type: "number" }, why: { type: "string" } }, required: ["text", "item", "confidence", "why"] } },
                new_items: { type: "array", items: { type: "object", properties: { text: { type: "string" }, type: { type: "string", enum: typeIds }, confidence: { type: "number" } }, required: ["text", "type", "confidence"] } },
            },
            required: ["mentions", "new_items"],
        };
        const out = await (0, ollama_1.chatJson)(s.ollamaUrl, s.chatModel, system, `NOTE: "${file.basename}"\n"""\n${body.slice(0, AI_TEXT)}\n"""\n\nCATALOG:\n${catalog.join("\n") || "(empty)"}`, schema);
        const byName = new Map(items.map((i) => [(0, text_1.nameKey)(i.name), i]));
        const ranges = (0, inline_1.protectedRanges)(body);
        const res = { hash: h, mentions: [], newItems: [] };
        for (const raw of Array.isArray(out.mentions) ? out.mentions : []) {
            const r = raw;
            const text = String(r.text ?? "").trim();
            const it = byName.get((0, text_1.nameKey)(String(r.item ?? "")));
            if (!it || text.length < 2 || text.length > 60 || !(0, inline_1.findAll)(body, text, ranges).length)
                continue;
            res.mentions.push({ text, target: it.id, confidence: Math.min(0.9, (0, text_1.clamp01)(r.confidence)), why: String(r.why ?? "").slice(0, 120) });
        }
        const here = new Map();
        for (const raw of Array.isArray(out.new_items) ? out.new_items : []) {
            const r = raw;
            const text = String(r.text ?? "").replace(/\s+/g, " ").trim();
            const type = String(r.type ?? "");
            if (!store.type(type) || text.length < 2 || text.length > 60 || !/^[\p{Lu}\p{N}]/u.test(text) || store.matcher.isKnownName(text))
                continue;
            const n = (0, inline_1.findAll)(body, text, ranges).length;
            if (!n)
                continue;
            res.newItems.push({ text, type, confidence: (0, text_1.clamp01)(r.confidence) });
            here.set((0, text_1.nameKey)(text), { name: text, type, n });
        }
        this.state.ai[file.path] = res;
        this.recordUnknown(file.path, here);
        this.bump();
        return res;
    }
    recordUnknown(source, names) {
        const u = this.state.unknown;
        for (const [k, v] of Object.entries(u)) {
            delete v.sources[source];
            if (!Object.keys(v.sources).length)
                delete u[k];
        }
        for (const [k, v] of names) {
            if (this.state.ignored.includes(k))
                continue;
            const e = (u[k] ??= { name: v.name, type: v.type, sources: {} });
            e.sources[source] = v.n;
        }
    }
    /** Names found by the model in several notes, with no item yet. */
    newItems() {
        return Object.entries(this.state.unknown)
            .filter(([k, u]) => !this.state.ignored.includes(k) && !this.store.matcher.isKnownName(u.name))
            .map(([key, u]) => ({ key, name: u.name, type: this.store.type(u.type) ? u.type : this.store.typeList()[0]?.id ?? "", mentions: Object.values(u.sources).reduce((a, b) => a + b, 0), notes: Object.keys(u.sources).length }))
            .filter((u) => u.mentions >= this.plugin.settings.minNewMentions)
            .sort((a, b) => b.mentions - a.mentions);
    }
    /** Creates an item from a mention and links it in that note. */
    createFromMention(path, typeId, text) {
        const item = this.store.create(typeId, text);
        delete this.state.unknown[(0, text_1.nameKey)(text)];
        if (path)
            this.resolve(path, text, item.id);
        return item;
    }
}
exports.Linker = Linker;
};
__defs["main"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
const obsidian_1 = require("obsidian");
const avatar_1 = require("./avatar");
const avatar_dicebear_1 = require("./avatar-dicebear");
const editor_1 = require("./editor");
const enhance_1 = require("./enhance");
const graph_1 = require("./graph");
const inline_1 = require("./inline");
const items_1 = require("./items");
const itemsview_1 = require("./itemsview");
const linker_1 = require("./linker");
const modals_1 = require("./modals");
const newitem_1 = require("./newitem");
const ollama_1 = require("./ollama");
const settings_1 = require("./settings");
const setup_1 = require("./setup");
const suggest_1 = require("./suggest");
const text_1 = require("./text");
const toast_1 = require("./toast");
const ui_1 = require("./ui");
const home_1 = require("./home");
const decide_1 = require("./decide");
const merge_1 = require("./merge");
const IDLE_SYNC_MS = 120_000;
class StrataLinksPlugin extends obsidian_1.Plugin {
    constructor() {
        super(...arguments);
        this.popover = new ui_1.Popover();
        this.views = new Set();
        this.ollamaOnline = null;
        this.toaster = new toast_1.Toast();
        this.lastSave = null;
        /** Notes changed by the last “Link N notes” from Settings — for Undo. */
        this.lastBulk = [];
        this.listeners = new Set();
        this.lastPath = null;
        this.aiTimer = null;
        this.idleTimer = null;
        this.hoverTimer = null;
        this.saveTimer = null;
        this.selfWrites = new Map();
        this.lastErrorAt = 0;
        this.remountReading = (0, obsidian_1.debounce)(() => this.mountReadingBars(), 150, true);
        this.pastReady = [];
        /** Notes whose Linked bar is expanded to show every item (this session). */
        this.expandedBars = new Set();
        /** Notes with names to decide, from the last Review scan (shown on the Review tab). */
        this.reviewCount = 0;
    }
    get settings() {
        return this.state.settings;
    }
    get lastBulkCount() {
        return this.lastBulk.length;
    }
    /* ------------------------------------------------------------------ lifecycle */
    async onload() {
        await this.loadState();
        (0, avatar_1.setAvatarEngine)(avatar_dicebear_1.avatarEngine, avatar_dicebear_1.AVATAR_ENGINE_NAME);
        this.store = new items_1.Store(this);
        this.linker = new linker_1.Linker(this);
        this.store.rebuild();
        this.registerView(itemsview_1.ITEMS_VIEW, (leaf) => new itemsview_1.ItemsView(leaf, this));
        this.registerView(enhance_1.ENHANCE_VIEW, (leaf) => new enhance_1.EnhanceView(leaf, this));
        this.registerView(graph_1.GRAPH_VIEW, (leaf) => new graph_1.GraphView(leaf, this));
        this.registerView(home_1.HOME_VIEW, (leaf) => new home_1.HomeView(leaf, this));
        this.registerView(decide_1.DECIDE_VIEW, (leaf) => new decide_1.DecideView(leaf, this));
        this.registerEditorExtension((0, editor_1.buildEditorExtension)(this));
        this.registerEditorSuggest(new suggest_1.ItemSuggest(this.app, this));
        this.registerMarkdownPostProcessor((el, ctx) => this.chipsInReading(el, ctx.sourcePath));
        this.addSettingTab(new settings_1.StrataSettingTab(this.app, this));
        // One ribbon icon: the Strata Links home (Items · Graph · Review).
        this.addRibbonIcon("link-2", "Open Strata Links", () => void this.openHome());
        this.statusEl = this.addStatusBarItem();
        this.statusEl.addClass("sl-statusbar");
        this.statusEl.setAttr("role", "button");
        this.statusEl.setAttr("tabindex", "0");
        this.statusEl.setAttr("aria-label", "Show names to decide");
        this.statusEl.addEventListener("click", () => void this.openDecidePanel());
        this.statusEl.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), void this.openDecidePanel()));
        this.registerCommands();
        this.registerEvent(this.app.vault.on("rename", (f, old) => this.onRename(f, old)));
        this.registerEvent(this.app.vault.on("delete", (f) => this.onDelete(f)));
        this.registerEvent(this.app.workspace.on("active-leaf-change", () => this.onActiveChange()));
        this.registerEvent(this.app.workspace.on("layout-change", () => this.remountReading()));
        this.registerEvent(this.app.workspace.on("editor-change", (_ed, info) => info.file && this.onEdit(info.file)));
        this.registerEvent(this.app.metadataCache.on("changed", () => this.remountReading()));
        this.app.workspace.onLayoutReady(() => {
            this.lastPath = this.app.workspace.getActiveFile()?.path ?? null;
            // Items, Graph and Review now live in the Strata Links home: close their old stand-alone tabs.
            for (const t of ["strata-graph", graph_1.GRAPH_VIEW, itemsview_1.ITEMS_VIEW, enhance_1.ENHANCE_VIEW]) this.app.workspace.detachLeavesOfType(t);
            this.refreshEditors();
            if (!this.settings.setupDone)
                this.openSetup();
            // Fill empty link columns (e.g. a person's account) from the notes they share.
            window.setTimeout(() => this.fillLinks(false), 4000);
        });
    }
    onunload() {
        [this.aiTimer, this.idleTimer, this.hoverTimer, this.saveTimer].forEach((t) => t !== null && window.clearTimeout(t));
        this.popover.close();
        this.toaster.hide();
        activeDocument.querySelectorAll(".sl-linked-reading").forEach((e) => e.remove());
    }
    registerCommands() {
        const cmd = (id, name, run) => this.addCommand({ id, name, callback: run });
        cmd("open-items", "Open items", () => void this.openItems());
        cmd("open-home", "Open Strata Links", () => void this.openHome());
        cmd("open-graph", "Open item graph", () => void this.openGraph());
        cmd("decide-panel", "Show names to decide (side panel)", () => void this.openDecidePanel());
        cmd("fill-links", "Fill link columns from my notes", () => this.fillLinks(true));
        cmd("find-duplicates", "Find duplicate items", () => new merge_1.DuplicatesModal(this.app, this, () => this.emit()).open());
        this.addCommand({
            id: "graph-this-note",
            name: "Show this note in the item graph",
            checkCallback: (checking) => {
                const f = this.app.workspace.getActiveFile();
                if (!f || f.extension !== "md")
                    return false;
                if (!checking)
                    void this.openGraph(`n:${f.path}`);
                return true;
            },
        });
        cmd("open-enhance", "Link past notes — review", () => void this.openEnhance());
        cmd("new-item", "New item…", () => this.openNewItem(this.store.typeList()[0]?.id ?? ""));
        this.addCommand({
            id: "decide-next",
            name: "Decide next name",
            checkCallback: (checking) => {
                const view = this.app.workspace.getActiveViewOfType(obsidian_1.MarkdownView);
                if (!view?.file || !this.cmOf(view))
                    return false;
                if (!checking)
                    this.decideNextInActive();
                return true;
            },
        });
        this.addCommand({
            id: "accept-all",
            name: "Link all suggestions in this note",
            checkCallback: (checking) => {
                const view = this.app.workspace.getActiveViewOfType(obsidian_1.MarkdownView);
                if (!view?.file)
                    return false;
                if (!checking) {
                    const a = this.linker.analyze(view.file.path, (0, text_1.splitFrontmatter)(view.editor.getValue()).body);
                    const sug = a.mentions.filter((m) => m.state === "suggest" && m.target);
                    sug.forEach((m) => this.linker.resolve(view.file.path, m.key, m.target));
                    this.saveSoon();
                    this.refreshEditors();
                    this.notify(sug.length ? `Linked ${(0, text_1.plural)(sug.length, "suggestion")}.` : "No suggestions in this note.");
                }
                return true;
            },
        });
        this.addCommand({
            id: "analyze-now",
            name: "Find names with the local model now",
            checkCallback: (checking) => {
                const view = this.app.workspace.getActiveViewOfType(obsidian_1.MarkdownView);
                if (!view?.file || !this.settings.useAI)
                    return false;
                if (!checking)
                    void this.runAIFor(view.file, view.editor.getValue(), true);
                return true;
            },
        });
        this.addCommand({
            id: "dismissed-note",
            name: "Show dismissed names in this note",
            checkCallback: (checking) => {
                const f = this.app.workspace.getActiveFile();
                if (!f)
                    return false;
                if (!checking)
                    this.openDismissed(f.path);
                return true;
            },
        });
        cmd("dismissed-all", "Show all dismissed names", () => this.openDismissed());
        this.addCommand({
            id: "undo-save",
            name: "Undo the last item linking",
            checkCallback: (checking) => {
                if (!this.lastSave)
                    return false;
                if (!checking)
                    void this.undoLastSave();
                return true;
            },
        });
        this.addCommand({
            id: "undo-import",
            name: "Undo the last import from notes",
            checkCallback: (checking) => {
                if (!this.state.lastImport?.ids.length)
                    return false;
                if (!checking)
                    this.confirmUndoImport();
                return true;
            },
        });
        cmd("remove-all", "Remove every linked-item value Strata Links wrote…", () => this.confirmRemoveAll());
        cmd("open-setup", "Welcome & setup", () => this.openSetup());
    }
    /* ------------------------------------------------------------------ state */
    loadGraph(raw) {
        const g = (raw && typeof raw === "object" ? raw : {});
        const pos = {};
        if (g.pos && typeof g.pos === "object")
            for (const [k, v] of Object.entries(g.pos))
                if (Array.isArray(v) && v.length === 2 && v.every((x) => Number.isFinite(x)))
                    pos[k] = [v[0], v[1]];
        return {
            mode: g.mode === "items" ? "items" : "notes", // “This note” (4.5–4.6) was removed
            hidden: Array.isArray(g.hidden) ? g.hidden.map(String) : [],
            pos,
            pinned: Array.isArray(g.pinned) ? g.pinned.map(String) : [],
        };
    }
    async loadState() {
        const raw = ((await this.loadData()) ?? {});
        const ledger = {};
        for (const [path, e] of Object.entries((raw.ledger ?? {}))) {
            // 3.x ledgers were { props, inline }; 4.x keeps only the property values.
            const props = (e && typeof e === "object" && "props" in e ? e.props : e);
            const clean = {};
            if (props && typeof props === "object" && !Array.isArray(props))
                for (const [k, v] of Object.entries(props))
                    if (Array.isArray(v) && v.length)
                        clean[k] = v.map(String);
            if (Object.keys(clean).length)
                ledger[path] = clean;
        }
        const types = Array.isArray(raw.types) && raw.types.length ? raw.types : JSON.parse(JSON.stringify(items_1.DEFAULT_TYPES));
        const unknown = (raw.unknown && typeof raw.unknown === "object" ? raw.unknown : {});
        // 4.7: a person can belong to several accounts — the built-in People “Account” column becomes multi.
        const rawItems = Array.isArray(raw.items) ? raw.items : [];
        for (const t of types) {
            if (t.id !== "person") continue;
            for (const f of t.fields || []) {
                if (f.type !== "ref" || f.ref !== "account" || f.multi) continue;
                f.multi = true;
                if (f.label === "Account") f.label = "Accounts";
                for (const it of rawItems) {
                    if (it.type !== t.id || !it.values) continue;
                    const v = it.values[f.id];
                    if (typeof v === "string" && v) it.values[f.id] = [v];
                }
            }
        }
        for (const u of Object.values(unknown))
            if (!types.some((t) => t.id === u.type))
                u.type = types[0]?.id ?? "person";
        this.state = {
            settings: (0, settings_1.mergeSettings)(raw.settings),
            types,
            items: Array.isArray(raw.items) ? raw.items : [],
            resolved: raw.resolved ?? {},
            rejected: raw.rejected ?? {},
            ledger,
            ai: Array.isArray(raw.items) ? (raw.ai ?? {}) : {},
            unknown,
            ignored: raw.ignored ?? [],
            lastImport: raw.lastImport && Array.isArray(raw.lastImport.ids) ? raw.lastImport : null,
            graph: this.loadGraph(raw.graph),
        };
    }
    async saveState() {
        if (this.saveTimer !== null)
            window.clearTimeout(this.saveTimer);
        this.saveTimer = null;
        await this.saveData(this.state);
    }
    saveSoon() {
        if (this.saveTimer !== null)
            window.clearTimeout(this.saveTimer);
        this.saveTimer = window.setTimeout(() => void this.saveState(), 1200);
    }
    onChange(fn) {
        this.listeners.add(fn);
        return () => this.listeners.delete(fn);
    }
    emit() {
        this.listeners.forEach((f) => f());
        this.renderStatus();
    }
    /** Called by the store after any change to tables or items. */
    itemsChanged() {
        this.saveSoon();
        this.refreshEditors();
        this.emit();
    }
    markSelfWrite(path) {
        this.selfWrites.set(path, Date.now() + 4000);
    }
    refreshEditors() {
        for (const v of this.views) {
            try {
                v.dispatch({ effects: editor_1.refreshEffect.of(null) });
            }
            catch {
                this.views.delete(v);
            }
        }
        this.renderStatus();
        this.remountReading();
    }
    inScope(file) {
        if (file.extension !== "md" || file.path.startsWith(`${this.app.vault.configDir}/`))
            return false;
        if (this.settings.excludeFolders.some((f) => file.path === f || file.path.startsWith(`${f}/`)))
            return false;
        return this.app.metadataCache.getFileCache(file)?.frontmatter?.["strata-links"] !== false;
    }
    /* ------------------------------------------------------------------ link past notes (used by Settings and the review page) */
    pastNoteFiles() {
        return this.app.vault
            .getMarkdownFiles()
            .filter((f) => this.inScope(f))
            .sort((a, b) => b.stat.mtime - a.stat.mtime);
    }
    /** Items a note will be linked to that its properties don't list yet. */
    missingLinks(file, body) {
        const fm = this.app.metadataCache.getFileCache(file)?.frontmatter ?? {};
        const out = [];
        for (const g of this.linker.linked(file.path, body).groups) {
            const cur = (0, text_1.toList)(fm[g.type.property]);
            for (const e of g.entries)
                if (!cur.some((v) => (0, text_1.sameName)(v, e.item.name)))
                    out.push(e.item);
        }
        return out;
    }
    /** Counts notes ready to link (sure names) and notes that need a decision. */
    async scanPastNotes(progress) {
        const files = this.pastNoteFiles();
        const ready = [];
        let review = 0;
        for (let i = 0; i < files.length; i++) {
            const f = files[i];
            const body = (0, text_1.splitFrontmatter)(await this.app.vault.cachedRead(f)).body;
            if (this.missingLinks(f, body).length)
                ready.push(f);
            if (this.linker.analyze(f.path, body).mentions.some((m) => m.state !== "item"))
                review++;
            if (i % 80 === 79) {
                progress?.(i + 1, files.length);
                await new Promise((r) => window.setTimeout(r, 0));
            }
        }
        this.pastReady = ready;
        return { ready: ready.length, review, scanned: files.length };
    }
    /** Saves the linked items of every note found by the last scan. Each note can be restored with undoPastNotes(). */
    async linkPastNotes(progress) {
        const done = [];
        const list = this.pastReady;
        for (let i = 0; i < list.length; i++) {
            const f = list[i];
            if (!this.app.vault.getFileByPath(f.path))
                continue;
            const before = await this.app.vault.read(f);
            const ledger = this.state.ledger[f.path] ? JSON.parse(JSON.stringify(this.state.ledger[f.path])) : undefined;
            await this.linker.syncProps(f);
            const after = await this.app.vault.read(f);
            if (after !== before)
                done.push({ path: f.path, before, after, ledger });
            if (i % 20 === 19)
                progress?.(i + 1, list.length);
        }
        this.pastReady = [];
        this.lastBulk = done;
        await this.saveState();
        this.emit();
        this.fillLinks(false);
        return done.length;
    }
    async undoPastNotes() {
        let restored = 0;
        let skipped = 0;
        for (const s of this.lastBulk) {
            const f = this.app.vault.getFileByPath(s.path);
            if (!f || (await this.app.vault.read(f)) !== s.after) {
                skipped++;
                continue;
            }
            this.markSelfWrite(f.path);
            await this.app.vault.modify(f, s.before);
            if (s.ledger)
                this.state.ledger[f.path] = s.ledger;
            else
                delete this.state.ledger[f.path];
            restored++;
        }
        this.lastBulk = [];
        await this.saveState();
        this.emit();
        return { restored, skipped };
    }
    /* ------------------------------------------------------------------ note lifecycle */
    onActiveChange() {
        this.popover.close();
        const now = this.app.workspace.getActiveFile()?.path ?? null;
        const prev = this.lastPath;
        if (now === prev)
            return;
        this.lastPath = now;
        if (this.idleTimer !== null)
            window.clearTimeout(this.idleTimer);
        this.renderStatus();
        const file = prev ? this.app.vault.getFileByPath(prev) : null;
        if (!file || !this.settings.setupDone)
            return;
        void this.saveOnLeave(file).catch((e) => this.handleError(e));
    }
    /** Leaving a note: save its linked items in its properties, and offer Undo in the note you moved to. */
    async saveOnLeave(file) {
        const before = await this.app.vault.read(file);
        const ledger = this.state.ledger[file.path] ? JSON.parse(JSON.stringify(this.state.ledger[file.path])) : undefined;
        const { added, autoKeys } = await this.linker.finalize(file);
        const after = await this.app.vault.read(file);
        this.saveSoon();
        if (after === before)
            return;
        this.lastSave = { path: file.path, before, after, ledger, keys: autoKeys };
        this.fillLinksSoon();
        if (!added.length)
            return;
        this.toast("link-2", `“${file.basename}” linked to ${added.length > 3 ? (0, text_1.plural)(added.length, "item") : added.join(", ")}`, [
            { label: "Undo", cta: true, run: () => void this.undoLastSave() },
            { label: "Open", run: () => void this.app.workspace.getLeaf(false).openFile(file) },
        ]);
    }
    async undoLastSave() {
        const s = this.lastSave;
        if (!s)
            return;
        const file = this.app.vault.getFileByPath(s.path);
        if (!file)
            return void this.notify("That note no longer exists.");
        if ((await this.app.vault.read(file)) !== s.after)
            return void this.notify(`“${file.basename}” changed since — remove the value from its properties instead.`);
        this.markSelfWrite(file.path);
        await this.app.vault.modify(file, s.before);
        if (s.ledger)
            this.state.ledger[file.path] = s.ledger;
        else
            delete this.state.ledger[file.path];
        s.keys.forEach((k) => this.linker.reject(file.path, k, "auto"));
        this.lastSave = null;
        await this.saveState();
        this.refreshEditors();
        this.toast("undo-2", `Unlinked in “${file.basename}”. Those names stay underlined for you to decide.`, [{ label: "Dismissed names", run: () => this.openDismissed(file.path) }]);
    }
    onEdit(file) {
        if (!this.settings.setupDone || !this.inScope(file))
            return;
        if (this.idleTimer !== null)
            window.clearTimeout(this.idleTimer);
        this.idleTimer = window.setTimeout(() => void this.linker.syncProps(file).then(() => this.saveSoon()).catch((e) => this.handleError(e)), IDLE_SYNC_MS);
        if (!this.settings.useAI)
            return;
        if (this.aiTimer !== null)
            window.clearTimeout(this.aiTimer);
        this.aiTimer = window.setTimeout(() => {
            const view = this.app.workspace.getActiveViewOfType(obsidian_1.MarkdownView);
            if (view?.file?.path === file.path)
                void this.runAIFor(file, view.editor.getValue());
        }, Math.max(3, this.settings.aiDelay) * 1000);
    }
    async runAIFor(file, content, force = false) {
        try {
            const r = await this.linker.runAI(file, (0, text_1.splitFrontmatter)(content).body, force);
            this.ollamaOnline = true;
            if (r) {
                this.refreshEditors();
                this.saveSoon();
                if (force)
                    this.notify(r.mentions.length + r.newItems.length ? `The model found ${(0, text_1.plural)(r.mentions.length + r.newItems.length, "name")} to review.` : "The model found nothing new.");
            }
        }
        catch (e) {
            this.handleError(e);
        }
    }
    onRename(f, old) {
        if (!(f instanceof obsidian_1.TFile))
            return;
        const st = this.state;
        for (const rec of [st.ledger, st.rejected, st.ai, st.resolved]) {
            if (old in rec) {
                rec[f.path] = rec[old];
                delete rec[old];
            }
        }
        for (const u of Object.values(st.unknown))
            if (old in u.sources) {
                u.sources[f.path] = u.sources[old];
                delete u.sources[old];
            }
        for (const i of st.items)
            if (i.source === old)
                i.source = f.path;
        const gp = st.graph.pos[`n:${old}`];
        if (gp) {
            st.graph.pos[`n:${f.path}`] = gp;
            delete st.graph.pos[`n:${old}`];
        }
        st.graph.pinned = st.graph.pinned.map((x) => (x === `n:${old}` ? `n:${f.path}` : x));
        if (Array.isArray(st.settings.collapsedBars)) st.settings.collapsedBars = st.settings.collapsedBars.map((x) => (x === old ? f.path : x));
        if (this.lastPath === old)
            this.lastPath = f.path;
        this.saveSoon();
    }
    onDelete(f) {
        if (!(f instanceof obsidian_1.TFile))
            return;
        const st = this.state;
        for (const rec of [st.ledger, st.rejected, st.ai, st.resolved])
            delete rec[f.path];
        for (const [k, u] of Object.entries(st.unknown)) {
            delete u.sources[f.path];
            if (!Object.keys(u.sources).length)
                delete st.unknown[k];
        }
        delete st.graph.pos[`n:${f.path}`];
        st.graph.pinned = st.graph.pinned.filter((x) => x !== `n:${f.path}`);
        if (this.lastPath === f.path)
            this.lastPath = null;
        this.saveSoon();
    }
    /* ------------------------------------------------------------------ Linked items bar & chips */
    /** The Linked items bar at the top of a note (Live Preview and Reading view). */
    /**
     * The Linked items bar (4.5.0): one compact line — chips that fit, then “+N more”.
     * Collapse it per note with the chevron; the pill opens the side panel of names to decide.
     */
    renderLinkedBar(el, l, onDecide, path) {
        const s = this.settings;
        const collapsed = !!path && (s.collapsedBars || []).includes(path);
        const expanded = !!path && this.expandedBars.has(path);
        el.empty();
        el.addClass("sl-linked", "sl-linked2");
        el.toggleClass("is-collapsed", collapsed);
        el.setAttr("role", "region");
        el.setAttr("aria-label", "Linked items");
        const redraw = () => this.renderLinkedBar(el, l, onDecide, path);
        const entries = l.groups.flatMap((g) => g.entries.map((e) => ({ ...e, type: g.type })));
        const tog = el.createEl("button", { cls: "sl-lb-toggle", attr: { type: "button", "aria-expanded": String(!collapsed), title: collapsed ? "Show linked items" : "Hide linked items in this note" } });
        (0, obsidian_1.setIcon)(tog.createSpan({ cls: "sl-lb-chev" }), "chevron-right");
        tog.createSpan({ cls: "sl-linked-title", text: "Linked" });
        tog.createSpan({ cls: "sl-lb-count", text: String(entries.length) });
        tog.addEventListener("click", (e) => {
            e.preventDefault();
            if (!path) return;
            const set = new Set(s.collapsedBars || []);
            if (set.has(path)) set.delete(path);
            else set.add(path);
            s.collapsedBars = [...set];
            this.saveSoon();
            redraw();
        });
        if (collapsed) {
            const names = entries.slice(0, 3).map((e) => this.store.label(e.item)).join(", ");
            el.createSpan({ cls: "sl-lb-sum", text: entries.length ? names + (entries.length > 3 ? ` +${entries.length - 3}` : "") : "No items yet" });
        }
        else {
            const chips = el.createDiv({ cls: `sl-lb-chips${expanded ? " is-expanded" : ""}` });
            for (const e of entries) {
                const c = (0, ui_1.chip)(this.store, chips, e.item);
                c.setAttr("title", `${e.type.singular}${e.via ? ` · via ${e.via.name}` : ""}`);
                if (e.via) c.addClass("is-via");
                (0, ui_1.attachItemCard)(this, c, e.item);
            }
            if (!entries.length) chips.createSpan({ cls: "sl-muted sl-small", text: "No items yet" });
            const more = chips.createEl("button", { cls: "sl-lb-more", attr: { type: "button" } });
            more.addEventListener("click", (e) => {
                e.preventDefault();
                if (!path) return;
                if (this.expandedBars.has(path)) this.expandedBars.delete(path);
                else this.expandedBars.add(path);
                redraw();
            });
            const fit = () => {
                if (!chips.isConnected) return;
                const list = [...chips.querySelectorAll(":scope > .sl-chip")];
                list.forEach((c) => (c.style.display = ""));
                if (expanded) {
                    more.setText("Show less");
                    more.style.display = "";
                    return;
                }
                more.style.display = "none";
                if (!list.length || chips.scrollWidth <= chips.clientWidth + 1) return;
                more.style.display = "";
                more.setText(`+${list.length} more`);
                const limit = chips.clientWidth - more.offsetWidth - 6;
                let hidden = 0;
                list.forEach((c, i) => {
                    if (i > 0 && (hidden || c.offsetLeft + c.offsetWidth > limit)) {
                        c.style.display = "none";
                        hidden++;
                    }
                });
                more.setText(`+${hidden} more`);
                if (!hidden) more.style.display = "none";
            };
            window.requestAnimationFrame(fit);
            if (typeof ResizeObserver !== "undefined") {
                let w = 0;
                const ro = new ResizeObserver(() => {
                    if (!chips.isConnected) return ro.disconnect();
                    if (chips.clientWidth !== w) {
                        w = chips.clientWidth;
                        fit();
                    }
                });
                ro.observe(chips);
            }
        }
        if (l.pending) {
            const b = el.createEl("button", { cls: "sl-sum-pending", text: `${(0, text_1.plural)(l.pending, "name")} to decide`, attr: { type: "button", title: "Show them in the side panel" } });
            b.addEventListener("click", (e) => {
                e.preventDefault();
                void this.openDecidePanel();
            });
        }
    }
    /** Reading view: put the Linked items bar under the note's properties. */
    mountReadingBars() {
        for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
            const v = leaf.view;
            if (!(v instanceof obsidian_1.MarkdownView) || !v.file)
                continue;
            const host = v.containerEl.querySelector(".markdown-reading-view .mod-header") ?? v.containerEl.querySelector(".markdown-reading-view .markdown-preview-sizer");
            if (!host)
                continue;
            host.querySelectorAll(".sl-linked-reading").forEach((e) => e.remove());
            if (!this.settings.summary || !this.settings.setupDone || v.getMode() !== "preview" || !this.inScope(v.file))
                continue;
            const file = v.file;
            void this.app.vault.cachedRead(file).then((c) => {
                const l = this.linker.linked(file.path, (0, text_1.splitFrontmatter)(c).body);
                if (!l.total && !l.pending)
                    return;
                host.querySelectorAll(".sl-linked-reading").forEach((e) => e.remove());
                const el = createDiv({ cls: "sl-linked-reading" });
                if (host.hasClass("mod-header"))
                    host.appendChild(el);
                else
                    host.prepend(el);
                this.renderLinkedBar(el, l, null, file.path);
            });
        }
    }
    /** Reading view: names of items become chips; old [[links]] to items too. */
    async chipsInReading(el, sourcePath) {
        if (!this.settings.chips || !this.settings.setupDone)
            return;
        const file = this.app.vault.getFileByPath(sourcePath);
        if (!file || !this.inScope(file))
            return;
        const a = this.linker.analyze(file.path, (0, text_1.splitFrontmatter)(await this.app.vault.cachedRead(file)).body);
        const byText = new Map();
        for (const m of a.mentions) {
            const it = this.store.get(m.target);
            if (m.state !== "item" || !it || m.source === "link")
                continue;
            for (const o of m.occ)
                byText.set((0, text_1.nameKey)(o.text), it);
        }
        el.querySelectorAll("a.internal-link").forEach((link) => {
            const it = this.store.byName((link.getAttr("data-href") ?? "").split("/").pop() ?? "");
            if (!it)
                return;
            const span = createSpan();
            (0, ui_1.renderChip)(this.store, span, it, link.textContent?.trim() || undefined);
            (0, ui_1.attachItemCard)(this, span, it);
            link.replaceWith(span);
        });
        if (!byText.size)
            return;
        const re = new RegExp(`(?<![\\p{L}\\p{N}_])(?:${[...byText.keys()].sort((x, y) => y.length - x.length).map(inline_1.escapeRe).join("|")})(?![\\p{L}\\p{N}_])`, "giu");
        const walker = activeDocument.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
            acceptNode: (n) => (n.parentElement?.closest("code, pre, a, .sl-chip, .math, .frontmatter, .metadata-container") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
        });
        const nodes = [];
        while (walker.nextNode())
            nodes.push(walker.currentNode);
        for (const node of nodes) {
            const text = node.data;
            re.lastIndex = 0;
            if (!re.test(text))
                continue;
            re.lastIndex = 0;
            const frag = activeDocument.createDocumentFragment();
            let last = 0;
            let m;
            while ((m = re.exec(text))) {
                const it = byText.get((0, text_1.nameKey)(m[0]));
                if (!it)
                    continue;
                frag.append(text.slice(last, m.index));
                const span = createSpan();
                (0, ui_1.renderChip)(this.store, span, it, m[0]);
                (0, ui_1.attachItemCard)(this, span, it);
                frag.append(span);
                last = m.index + m[0].length;
            }
            frag.append(text.slice(last));
            node.replaceWith(frag);
        }
    }
    hoverItem(el, item) {
        if (this.hoverTimer !== null)
            window.clearTimeout(this.hoverTimer);
        if (this.popover.isOpen && !this.popover.anchorKey?.startsWith("hover:"))
            return;
        this.popover.cancelHoverClose();
        this.hoverTimer = window.setTimeout(() => {
            if (!el.isConnected || !el.matches(":hover"))
                return;
            this.popover.open(el.getBoundingClientRect(), (pop) => (0, ui_1.buildItemCard)(this, pop, item), `hover:${item.id}`, { hover: true, label: item.name });
        }, 450);
    }
    /* ------------------------------------------------------------------ views & actions */
    /** Getting-started steps, derived from your data — closing setup never loses progress. */
    checklist() {
        const s = this.settings;
        return [
            { id: "items", label: "Add your first items", done: this.store.items.size > 0 },
            { id: "past", label: "Link your past notes", done: !!s.pastDone || Object.keys(this.state.ledger).length > 0 },
            { id: "ai", label: "Local AI (optional)", done: !!s.aiDecided },
        ];
    }
    /** “Getting started · 2 of 3” — shown on the Items page until every step is done or it is dismissed. */
    renderChecklistChip(host) {
        const steps = this.checklist();
        const done = steps.filter((x) => x.done).length;
        if (done === steps.length || this.settings.checklistHidden) return;
        const wrap = host.createDiv({ cls: "sl-gs" });
        const b = wrap.createEl("button", { cls: "sl-gs-chip", attr: { type: "button", title: steps.map((x) => `${x.done ? "✓" : "○"} ${x.label}`).join("\n") } });
        const dots = b.createSpan({ cls: "sl-gs-dots", attr: { "aria-hidden": "true" } });
        steps.forEach((x) => dots.createSpan({ cls: `sl-gs-dot${x.done ? " is-done" : ""}` }));
        b.createSpan({ text: `Getting started · ${done} of ${steps.length}` });
        b.setAttr("aria-label", `Getting started, ${done} of ${steps.length} steps done. Open setup.`);
        b.addEventListener("click", () => this.openSetup());
        const x = wrap.createEl("button", { cls: "sl-gs-x", attr: { type: "button", "aria-label": "Hide getting started", title: "Hide" } });
        (0, obsidian_1.setIcon)(x, "x");
        x.addEventListener("click", () => {
            this.settings.checklistHidden = true;
            this.saveSoon();
            this.emit();
        });
    }
    /** End of setup: open your most recent note that already shows linked items. */
    async showFirstLinkedNote() {
        const files = this.pastNoteFiles().slice(0, 600);
        for (const f of files) {
            const body = (0, text_1.splitFrontmatter)(await this.app.vault.cachedRead(f)).body;
            const l = this.linker.linked(f.path, body);
            if (!l.total) continue;
            const leaf = this.app.workspace.getLeaf(false);
            await leaf.openFile(f);
            const names = l.groups.flatMap((g) => g.entries.map((e) => e.item.name)).slice(0, 3);
            this.toast("link", `Here it is: “${f.basename}” shows ${names.join(", ")}${l.total > 3 ? ` +${l.total - 3}` : ""} as badges, listed at the top.`, [
                { label: "Open graph", run: () => void this.openGraph(`n:${f.path}`) },
            ]);
            return;
        }
        await this.openItems();
        const first = this.store.list()[0];
        this.notify(first ? `No note mentions your items yet — write “${first.name}” in any note and it becomes a badge.` : "Add a few items first.");
    }
    openSetup() {
        new setup_1.SetupModal(this.app, this).open();
    }
    openNewItem(typeId, name = "", onCreated) {
        new newitem_1.NewItemModal(this.app, this, typeId, name, onCreated).open();
    }
    /** Settings is a modal: views open behind it, so close it first. */
    closeSettings() {
        this.app.setting?.close?.();
    }
    async openView(type) {
        this.closeSettings();
        this.popover.close();
        const ws = this.app.workspace;
        let leaf = ws.getLeavesOfType(type)[0] ?? null;
        if (!leaf) {
            leaf = ws.getLeaf("tab");
            await leaf.setViewState({ type, active: true });
        }
        await ws.revealLeaf(leaf);
        return leaf;
    }
    /** Fills empty link columns from shared notes. `manual`: run even if the setting is off, and always report. */
    fillLinks(manual) {
        if (!manual && !this.settings.autoLinks) return [];
        let filled = [];
        try {
            filled = this.store.fillLinksFromNotes();
        }
        catch (e) {
            this.handleError(e);
            return [];
        }
        if (filled.length) {
            const ex = filled.slice(0, 2).map((x) => `${x.item.name} → ${x.target.name}`).join(", ");
            this.toast("link", `Filled ${(0, text_1.plural)(filled.length, "link")} from your notes: ${ex}${filled.length > 2 ? "…" : ""}`, [
                { label: "Review in Items", run: () => void this.revealItem(filled[0].item.id) },
            ]);
        }
        else if (manual) this.notify("No new links found in your notes.");
        return filled;
    }
    fillLinksSoon() {
        if (this.fillTimer) window.clearTimeout(this.fillTimer);
        this.fillTimer = window.setTimeout(() => {
            this.fillTimer = null;
            this.fillLinks(false);
        }, 3000);
    }
    /** Opens (or reveals) the Strata Links home on a tab. Returns the home view. */
    async openHome(tab) {
        this.closeSettings();
        this.popover.close();
        const ws = this.app.workspace;
        for (const l of ws.getLeavesOfType(home_1.HOME_VIEW)) if (l.view && !(l.view instanceof home_1.HomeView) && !l.isDeferred) l.detach();
        let leaf = ws.getLeavesOfType(home_1.HOME_VIEW)[0] ?? null;
        if (!leaf) {
            leaf = ws.getLeaf("tab");
            await leaf.setViewState({ type: home_1.HOME_VIEW, active: true });
        }
        if (leaf.loadIfDeferred) await leaf.loadIfDeferred();
        await ws.revealLeaf(leaf);
        const v = leaf.view;
        if (!(v instanceof home_1.HomeView)) return null;
        v.show(tab || v.tab);
        return v;
    }
    openItems() {
        return this.openHome("items");
    }
    openEnhance() {
        return this.openHome("review");
    }
    /** Opens the Item graph tab; `focus` is a node id ("i:<item id>" or "n:<note path>"), `mode` "notes" | "items". */
    async openGraph(focus, mode) {
        if (mode) this.state.graph.mode = mode;
        const h = await this.openHome("graph");
        const g = h && h.children.graph;
        if (!g) return;
        if (mode) g.setMode(mode);
        if (focus) g.focusNode(focus);
    }
    async revealItem(id) {
        const h = await this.openHome("items");
        h?.children.items?.select(id);
    }
    /** Right sidebar: every name to decide in the current note. */
    async openDecidePanel() {
        const ws = this.app.workspace;
        let leaf = ws.getLeavesOfType(decide_1.DECIDE_VIEW)[0] ?? null;
        if (!leaf) {
            leaf = ws.getRightLeaf(false);
            if (!leaf) return;
            await leaf.setViewState({ type: decide_1.DECIDE_VIEW, active: true });
        }
        await ws.revealLeaf(leaf);
    }
    openSettings() {
        const st = this.app.setting;
        if (!st) return;
        st.open();
        st.openTabById?.(this.manifest.id);
    }
    notify(msg) {
        new obsidian_1.Notice(msg, 3500);
    }
    toast(icon, text, actions = []) {
        this.toaster.show(this.app.workspace.getActiveViewOfType(obsidian_1.MarkdownView), icon, text, actions);
    }
    cmOf(view) {
        return view.editor.cm ?? null;
    }
    decideNextInActive() {
        const view = this.app.workspace.getActiveViewOfType(obsidian_1.MarkdownView);
        const cm = view ? this.cmOf(view) : null;
        if (!cm)
            return void this.notify("Open a note in editing view to decide names.");
        (0, editor_1.decideNext)(this, cm);
    }
    /* ------------------------------------------------------------------ dismissed names */
    dismissedEntries(path) {
        const out = [];
        for (const [p, list] of Object.entries(this.state.rejected)) {
            if (path && p !== path)
                continue;
            const note = this.app.vault.getFileByPath(p)?.basename ?? p;
            for (const id of list) {
                const m = /^(text|auto):(.+)$/.exec(id);
                if (m)
                    out.push({ path: p, note, key: m[2], kind: m[1] });
            }
        }
        return out.sort((a, b) => a.note.localeCompare(b.note) || a.key.localeCompare(b.key));
    }
    openDismissed(path) {
        const note = path ? this.app.vault.getFileByPath(path)?.basename : null;
        new modals_1.DismissedModal(this.app, note ? `Dismissed in “${note}”` : "Dismissed names", () => ({ entries: this.dismissedEntries(path), ignored: path ? [] : [...this.state.ignored] }), (e) => {
            this.linker.unreject(e.path, e.key, e.kind);
            this.saveSoon();
            this.refreshEditors();
        }, (k) => {
            this.state.ignored = this.state.ignored.filter((x) => x !== k);
            this.saveSoon();
        }).open();
    }
    /* ------------------------------------------------------------------ import from notes */
    confirmImport(list, done) {
        if (!list.length)
            return;
        new modals_1.ImportModal(this.app, list.map((x) => ({ label: this.store.type(x.typeId)?.name ?? x.typeId, from: x.folder, notes: this.store.planImport(x.folder).map((n) => ({ name: n.name, clash: n.clash })) })), () => {
            const ids = this.store.importFolders(list);
            this.state.lastImport = ids.length ? { at: Date.now(), ids } : this.state.lastImport;
            this.saveSoon();
            this.toast("table-2", `Created ${(0, text_1.plural)(ids.length, "item")} from your notes.`, ids.length ? [{ label: "Open Items", cta: true, run: () => void this.openItems() }, { label: "Undo import", run: () => this.confirmUndoImport() }] : []);
            done?.();
        }).open();
    }
    confirmUndoImport(done) {
        const rec = this.state.lastImport;
        if (!rec?.ids.length)
            return;
        const n = rec.ids.filter((id) => this.store.get(id)).length;
        new modals_1.ConfirmModal(this.app, "Undo the last import?", `${(0, text_1.plural)(n, "item")} created from notes will be deleted, with any edits made to them since. The notes themselves were never changed.`, "Delete items", () => {
            this.store.removeMany(rec.ids);
            this.state.lastImport = null;
            this.saveSoon();
            this.notify(`Deleted ${(0, text_1.plural)(n, "item")}.`);
            done?.();
        }, true).open();
    }
    confirmRemoveAll() {
        const paths = Object.keys(this.state.ledger);
        if (!paths.length)
            return void new obsidian_1.Notice("Strata Links has not written anything yet.");
        new modals_1.ConfirmModal(this.app, "Remove every linked-item value?", `The values Strata Links added to the properties of ${(0, text_1.plural)(paths.length, "note")} are removed. Your own values, the text of your notes and your item tables stay.`, "Remove", async () => {
            let n = 0;
            for (const p of paths) {
                const f = this.app.vault.getFileByPath(p);
                if (f)
                    n += await this.linker.removeAll(f).catch(() => 0);
                else
                    delete this.state.ledger[p];
            }
            await this.saveState();
            new obsidian_1.Notice(`Strata Links: removed ${(0, text_1.plural)(n, "value")}.`);
            this.refreshEditors();
        }, true).open();
    }
    renderStatus() {
        const el = this.statusEl;
        if (!el)
            return;
        const view = this.app.workspace.getActiveViewOfType(obsidian_1.MarkdownView);
        let n = 0;
        if (view?.file && this.settings.setupDone && this.inScope(view.file)) {
            n = this.linker.analyze(view.file.path, (0, text_1.splitFrontmatter)(view.editor.getValue()).body).mentions.filter((m) => m.state !== "item").length;
        }
        el.setText(n ? `${(0, text_1.plural)(n, "name")} to decide` : "");
        el.toggle(!!n);
    }
    handleError(e) {
        console.error("[strata-links]", e);
        const err = e instanceof Error ? e : new Error(String(e));
        if (err instanceof ollama_1.OllamaError && err.kind === "offline")
            this.ollamaOnline = false;
        if (Date.now() - this.lastErrorAt < 60_000)
            return;
        this.lastErrorAt = Date.now();
        new obsidian_1.Notice(`Strata Links: ${err.message}`, 6000);
    }
}
exports.default = StrataLinksPlugin;
};
__defs["modals"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.DismissedModal = exports.ImportModal = exports.ConfirmModal = void 0;
const obsidian_1 = require("obsidian");
class ConfirmModal extends obsidian_1.Modal {
    constructor(app, heading, body, label, onConfirm, danger = false) {
        super(app);
        this.heading = heading;
        this.body = body;
        this.label = label;
        this.onConfirm = onConfirm;
        this.danger = danger;
    }
    onOpen() {
        this.modalEl.addClass("sl-modal", "sl-confirm");
        this.titleEl.setText(this.heading);
        this.contentEl.createEl("p", { cls: "sl-confirm-body", text: this.body });
        const footer = this.contentEl.createDiv({ cls: "sl-modal-footer" });
        footer.createEl("button", { text: "Cancel" }).addEventListener("click", () => this.close());
        const ok = footer.createEl("button", { text: this.label, cls: this.danger ? "mod-warning" : "mod-cta" });
        ok.addEventListener("click", () => {
            this.close();
            this.onConfirm();
        });
        window.setTimeout(() => ok.focus(), 0);
    }
    onClose() {
        this.contentEl.empty();
    }
}
exports.ConfirmModal = ConfirmModal;
/** Lists exactly what an import will create, flags names already taken, and asks for confirmation. */
class ImportModal extends obsidian_1.Modal {
    constructor(app, groups, onConfirm) {
        super(app);
        this.groups = groups;
        this.onConfirm = onConfirm;
    }
    onOpen() {
        this.modalEl.addClass("sl-modal", "sl-import");
        this.titleEl.setText("Create items from notes?");
        const c = this.contentEl;
        const total = this.groups.reduce((a, g) => a + g.notes.filter((n) => !n.clash).length, 0);
        const clashes = this.groups.reduce((a, g) => a + g.notes.filter((n) => n.clash).length, 0);
        c.createEl("p", {
            cls: "sl-confirm-body",
            text: `${total} item${total === 1 ? "" : "s"} will be created from these notes (name = note title, columns from their properties). The notes are not moved or changed. You can undo the import afterwards.`,
        });
        for (const g of this.groups) {
            const box = c.createDiv({ cls: "sl-import-group" });
            const h = box.createDiv({ cls: "sl-import-head" });
            h.createSpan({ cls: "sl-import-label", text: g.label });
            h.createSpan({ cls: "sl-muted sl-small", text: `from ${g.from}/` });
            const list = box.createEl("ul", { cls: "sl-import-list" });
            for (const n of g.notes) {
                const li = list.createEl("li", { cls: n.clash ? "is-clash" : "" });
                li.createSpan({ text: n.name });
                if (n.clash)
                    li.createSpan({ cls: "sl-badge-warn", text: "already an item — skipped" });
            }
        }
        if (clashes)
            c.createDiv({ cls: "sl-import-warn", text: `${clashes} name${clashes === 1 ? " is" : "s are"} already in your tables and will be skipped.` });
        const footer = c.createDiv({ cls: "sl-modal-footer" });
        footer.createEl("button", { text: "Cancel" }).addEventListener("click", () => this.close());
        const ok = footer.createEl("button", { text: total ? `Create ${total} item${total === 1 ? "" : "s"}` : "Nothing to create", cls: "mod-cta" });
        ok.disabled = !total;
        ok.addEventListener("click", () => {
            this.close();
            this.onConfirm();
        });
        window.setTimeout(() => ok.focus(), 0);
    }
    onClose() {
        this.contentEl.empty();
    }
}
exports.ImportModal = ImportModal;
/** Dismissed names are stored lower-case; show them the way names are written. */
const titleCase = (s) => s.replace(/(^|[\s'’-])(\p{L})/gu, (_m, a, b) => a + b.toUpperCase());
/** Lists names you dismissed (per note) and names ignored everywhere, each with Restore. */
class DismissedModal extends obsidian_1.Modal {
    constructor(app, title, load, restore, restoreIgnored) {
        super(app);
        this.title = title;
        this.load = load;
        this.restore = restore;
        this.restoreIgnored = restoreIgnored;
    }
    onOpen() {
        this.modalEl.addClass("sl-modal", "sl-dismissed");
        this.titleEl.setText(this.title);
        this.render();
    }
    render() {
        const c = this.contentEl;
        c.empty();
        const { entries, ignored } = this.load();
        if (!entries.length && !ignored.length) {
            c.createEl("p", { cls: "sl-confirm-body", text: "Nothing dismissed. Names you dismiss appear here, and can be restored." });
            return;
        }
        c.createEl("p", { cls: "sl-confirm-body", text: "Restored names are underlined again so you can decide." });
        const byNote = new Map();
        entries.forEach((e) => byNote.set(e.note, [...(byNote.get(e.note) ?? []), e]));
        for (const [note, list] of byNote) {
            const box = c.createDiv({ cls: "sl-import-group" });
            box.createDiv({ cls: "sl-import-label", text: note });
            for (const e of list) {
                const row = box.createDiv({ cls: "sl-dis-row" });
                row.createSpan({ cls: "sl-dis-name", text: `“${titleCase(e.key)}”` });
                row.createSpan({ cls: "sl-muted sl-small", text: e.kind === "auto" ? "not linked on its own" : "never linked" });
                const b = row.createEl("button", { text: "Restore", attr: { type: "button", "aria-label": `Restore ${e.key} in ${note}` } });
                b.addEventListener("click", () => {
                    this.restore(e);
                    this.render();
                });
            }
        }
        if (ignored.length) {
            const box = c.createDiv({ cls: "sl-import-group" });
            box.createDiv({ cls: "sl-import-label", text: "Ignored everywhere" });
            for (const k of ignored) {
                const row = box.createDiv({ cls: "sl-dis-row" });
                row.createSpan({ cls: "sl-dis-name", text: `“${titleCase(k)}”` });
                row.createSpan({ cls: "sl-muted sl-small", text: "not offered as a new item" });
                const b = row.createEl("button", { text: "Restore", attr: { type: "button", "aria-label": `Restore ${k}` } });
                b.addEventListener("click", () => {
                    this.restoreIgnored(k);
                    this.render();
                });
            }
        }
    }
    onClose() {
        this.contentEl.empty();
    }
}
exports.DismissedModal = DismissedModal;
};
__defs["newitem"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewItemModal = void 0;
const obsidian_1 = require("obsidian");
const avatar_1 = require("./avatar");
const text_1 = require("./text");
/** “New item” dialog with a live badge / tag preview. */
class NewItemModal extends obsidian_1.Modal {
    constructor(app, plugin, typeId, initial = "", onCreated) {
        super(app);
        this.plugin = plugin;
        this.typeId = typeId;
        this.initial = initial;
        this.onCreated = onCreated;
    }
    onOpen() {
        const store = this.plugin.store;
        this.modalEl.addClass("sl-modal", "sl-new-item");
        this.titleEl.setText("New item");
        const c = this.contentEl;
        const row = c.createDiv({ cls: "sl-new-row" });
        const preview = row.createDiv({ cls: "sl-new-preview", attr: { "aria-hidden": "true" } });
        const fields = row.createDiv({ cls: "sl-new-fields" });
        const typeLab = fields.createEl("label", { cls: "sl-field", text: "Table" });
        const sel = typeLab.createEl("select", { cls: "dropdown" });
        store.typeList().forEach((t) => sel.createEl("option", { text: t.name, value: t.id }));
        sel.value = store.type(this.typeId) ? this.typeId : store.typeList()[0]?.id ?? "";
        const nameLab = fields.createEl("label", { cls: "sl-field", text: "Name" });
        const input = nameLab.createEl("input", { attr: { type: "text", maxlength: "80", placeholder: "e.g. Nadia Kaci", autocomplete: "off" } });
        input.value = this.initial;
        let previewSeed = `${(this.initial || "?").trim()}#${Math.random().toString(36).slice(2, 8)}`;
        const err = c.createDiv({ cls: "sl-err", attr: { role: "alert" } });
        const foot = c.createDiv({ cls: "sl-modal-footer" });
        foot.createEl("button", { text: "Cancel" }).addEventListener("click", () => this.close());
        const ok = foot.createEl("button", { text: "Create", cls: "mod-cta" });
        const draw = () => {
            preview.empty();
            const n = input.value.trim() || "?";
            const t = store.type(sel.value);
            if (!t)
                return;
            if (t.display === "badge")
                (0, avatar_1.avatarEl)(preview, previewSeed, 56, undefined, "sl-av sl-av-lg");
            else {
                const tile = preview.createDiv({ cls: `sl-tile sl-tile-${t.display}`, text: t.display === "tag" ? "" : (0, text_1.initials)(n) });
                tile.setCssProps({ "--sl-tile": t.color || (0, text_1.colorFor)(n), width: "56px", height: "56px", "font-size": "16px" });
                if (t.display === "tag") require("./icons").iconEl(tile, t.icon || "portfolio", "sl-tile-ic").setCssProps({ width: "30px", height: "30px" });
            }
            ok.setText(`Add to ${t.name}`);
        };
        const submit = () => {
            err.setText("");
            try {
                const it = store.create(sel.value, input.value, { seed: previewSeed });
                this.close();
                if (this.onCreated)
                    this.onCreated(it);
                else
                    this.plugin.toast("check", `Added “${it.name}” to ${store.typeOf(it).name}.`, [{ label: "Open", run: () => void this.plugin.revealItem(it.id) }]);
            }
            catch (e) {
                err.setText(e.message);
            }
        };
        input.addEventListener("input", () => {
            err.setText("");
            draw();
        });
        sel.addEventListener("change", draw);
        input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                submit();
            }
        });
        ok.addEventListener("click", submit);
        draw();
        window.setTimeout(() => input.focus(), 0);
    }
    onClose() {
        this.contentEl.empty();
    }
}
exports.NewItemModal = NewItemModal;
};
__defs["ollama"] = function(module, exports, require){
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.isChatModel = exports.OllamaError = void 0;
exports.ollamaVersion = ollamaVersion;
exports.listModels = listModels;
exports.matchInstalled = matchInstalled;
exports.modelLabel = modelLabel;
exports.chatJson = chatJson;
exports.pullModel = pullModel;
exports.formatBytes = formatBytes;
const obsidian_1 = require("obsidian");
const http = __importStar(require("http"));
const https = __importStar(require("https"));
class OllamaError extends Error {
    constructor(message, kind = "http") {
        super(message);
        this.kind = kind;
    }
}
exports.OllamaError = OllamaError;
const base = (url) => url.replace(/\/+$/, "");
async function ollamaVersion(url) {
    try {
        const res = await (0, obsidian_1.requestUrl)({ url: `${base(url)}/api/version`, throw: false });
        return res.status === 200 ? String(res.json.version ?? "unknown") : null;
    }
    catch {
        return null;
    }
}
async function listModels(url) {
    try {
        const res = await (0, obsidian_1.requestUrl)({ url: `${base(url)}/api/tags`, throw: false });
        if (res.status !== 200)
            return null;
        const json = res.json;
        return (json.models ?? [])
            .map((m) => {
            const d = (m.details ?? {});
            return {
                name: String(m.name ?? m.model ?? ""),
                size: Number(m.size ?? 0),
                parameterSize: d.parameter_size ? String(d.parameter_size) : undefined,
                family: d.family ? String(d.family) : undefined,
            };
        })
            .filter((m) => !!m.name)
            .sort((a, b) => a.name.localeCompare(b.name));
    }
    catch {
        return null;
    }
}
function matchInstalled(names, wanted) {
    if (!wanted)
        return null;
    if (names.includes(wanted))
        return wanted;
    if (!wanted.includes(":") && names.includes(`${wanted}:latest`))
        return `${wanted}:latest`;
    if (wanted.endsWith(":latest") && names.includes(wanted.slice(0, -7)))
        return wanted.slice(0, -7);
    return null;
}
const EMBED_RE = /embed|bge|e5|minilm|gte|arctic|mxbai|nomic|snowflake|granite-embedding|paraphrase|jina/i;
const isChatModel = (m) => !(EMBED_RE.test(m.name) || /bert/i.test(m.family ?? ""));
exports.isChatModel = isChatModel;
function modelLabel(m) {
    const meta = [m.parameterSize, m.size ? formatBytes(m.size) : ""].filter(Boolean).join(" · ");
    return meta ? `${m.name}  (${meta})` : m.name;
}
const THINKING_RE = /qwen3|deepseek-r1|gpt-oss|magistral|phi4-reasoning|cogito/i;
async function chatJson(url, model, system, user, schema) {
    const body = {
        model,
        messages: [
            { role: "system", content: system },
            { role: "user", content: user },
        ],
        stream: false,
        format: schema,
        options: { temperature: 0.1, num_ctx: 8192 },
    };
    if (THINKING_RE.test(model))
        body.think = false;
    const send = async () => {
        try {
            return await (0, obsidian_1.requestUrl)({ url: `${base(url)}/api/chat`, method: "POST", contentType: "application/json", body: JSON.stringify(body), throw: false });
        }
        catch {
            throw new OllamaError(`Ollama is not reachable at ${url}.`, "offline");
        }
    };
    let res = await send();
    if (res.status === 400 && "think" in body) {
        delete body.think;
        res = await send();
    }
    if (res.status !== 200) {
        const text = String(res.text ?? "").slice(0, 200);
        if (/model.*not found|pull/i.test(text))
            throw new OllamaError(`Model “${model}” is not installed in Ollama.`, "missing-model");
        throw new OllamaError(`Ollama failed (HTTP ${res.status}) ${text}`.trim());
    }
    const raw = String(res.json.message?.content ?? "").replace(/<think>[\s\S]*?<\/think>/g, "");
    const s = raw.indexOf("{");
    const e = raw.lastIndexOf("}");
    if (s < 0 || e <= s)
        throw new OllamaError("The model did not return JSON", "format");
    try {
        const parsed = JSON.parse(raw.slice(s, e + 1));
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
            throw new Error();
        return parsed;
    }
    catch {
        throw new OllamaError("The model returned invalid JSON", "format");
    }
}
/** Downloads a model with streamed progress (Node http — desktop only). */
function pullModel(url, model, onProgress, signal) {
    return new Promise((resolve, reject) => {
        const u = new URL(`${base(url)}/api/pull`);
        const mod = u.protocol === "https:" ? https : http;
        const data = JSON.stringify({ model, stream: true });
        let failed = null;
        const req = mod.request(u, { method: "POST", headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(data) } }, (res) => {
            let buf = "";
            res.on("data", (c) => {
                buf += c.toString();
                let i;
                while ((i = buf.indexOf("\n")) >= 0) {
                    const line = buf.slice(0, i).trim();
                    buf = buf.slice(i + 1);
                    if (!line)
                        continue;
                    try {
                        const o = JSON.parse(line);
                        if (o.error)
                            failed = o.error;
                        onProgress(o.status ?? "", o.total && o.completed ? o.completed / o.total : null);
                    }
                    catch {
                        /* partial line */
                    }
                }
            });
            res.on("end", () => (failed ? reject(new OllamaError(failed)) : res.statusCode && res.statusCode >= 400 ? reject(new OllamaError(`HTTP ${res.statusCode}`)) : resolve()));
            res.on("error", reject);
        });
        req.on("error", () => reject(new OllamaError(`Ollama is not reachable at ${url}.`, "offline")));
        signal?.addEventListener("abort", () => {
            req.destroy();
            reject(new OllamaError("Cancelled"));
        });
        req.write(data);
        req.end();
    });
}
function formatBytes(n) {
    if (n > 1e9)
        return `${(n / 1e9).toFixed(1)} GB`;
    if (n > 1e6)
        return `${(n / 1e6).toFixed(0)} MB`;
    return `${(n / 1e3).toFixed(0)} KB`;
}
};
__defs["settings"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.StrataSettingTab = exports.DEFAULT_SETTINGS = void 0;
exports.mergeSettings = mergeSettings;
const obsidian_1 = require("obsidian");
const ollama_1 = require("./ollama");
const text_1 = require("./text");
exports.DEFAULT_SETTINGS = {
    ollamaUrl: "http://127.0.0.1:11434",
    chatModel: "qwen2.5:7b",
    useAI: true,
    boldness: "balanced",
    chips: true,
    summary: true,
    aiDelay: 8,
    minNewMentions: 3,
    excludeFolders: ["Templates"],
    setupDone: false,
    aiDecided: false,
    pastDone: false,
    checklistHidden: false,
    homeTab: "items",
    autoLinks: true,
    collapsedBars: [],
    notDuplicates: [],
    version: 4,
};
function mergeSettings(raw) {
    const r = raw ?? {};
    const s = Object.assign({}, exports.DEFAULT_SETTINGS, r);
    if (Number(r.version ?? 0) < 4) {
        // 3.x → 4.x: items move from notes into tables — run setup once to create them.
        s.setupDone = false;
        if (r.useReasoning === false)
            s.useAI = false;
    }
    for (const k of Object.keys(s))
        if (!(k in exports.DEFAULT_SETTINGS))
            delete s[k];
    s.version = 4;
    return s;
}
const BOLD_DESC = {
    careful: "Nothing is linked on its own. Every name is underlined for you to confirm.",
    balanced: "Full names, aliases and project short names are linked on their own. First names and AI suggestions ask you.",
    bold: "Also first names connected to the note, and AI suggestions the model is sure about (85%+). Shared names still ask.",
};
class StrataSettingTab extends obsidian_1.PluginSettingTab {
    constructor(app, plugin) {
        super(app, plugin);
        this.plugin = plugin;
        this.modelEl = null;
        this.pastEl = null;
        this.pastScan = null;
        this.pastBusy = "";
    }
    display() {
        const { containerEl: el } = this;
        const s = this.plugin.settings;
        const store = this.plugin.store;
        const save = () => this.plugin.saveState();
        el.empty();
        el.addClass("sl-settings");
        /* ---------- Items ---------- */
        const counts = store.typeList().map((t) => `${store.list(t.id).length} ${t.name.toLowerCase()}`);
        new obsidian_1.Setting(el)
            .setName("Item tables")
            .setDesc(`${counts.join(" · ")}. Add items, columns and new types in the Items page.`)
            .addButton((b) => b.setButtonText("Open Items").setCta().onClick(() => void this.plugin.openItems()));
        new obsidian_1.Setting(el)
            .setName("Item graph")
            .setDesc("An infinite canvas of your items and the notes that link them.")
            .addButton((b) => b.setButtonText("Open graph").onClick(() => void this.plugin.openGraph()));
        new obsidian_1.Setting(el)
            .setName("Welcome & setup")
            .setDesc("How it works, create items from existing notes, local AI.")
            .addButton((b) => b.setButtonText("Open").onClick(() => this.plugin.openSetup()));
        /* ---------- Link past notes (runs right here) ---------- */
        new obsidian_1.Setting(el).setName("Link past notes").setHeading();
        this.pastEl = el.createDiv();
        this.renderPast();
        /* ---------- Linking ---------- */
        new obsidian_1.Setting(el).setName("Item linking").setHeading();
        new obsidian_1.Setting(el)
            .setName("How bold?")
            .setDesc(BOLD_DESC[s.boldness])
            .addDropdown((d) => d
            .addOption("careful", "Careful")
            .addOption("balanced", "Balanced")
            .addOption("bold", "Bold")
            .setValue(s.boldness)
            .onChange(async (v) => {
            s.boldness = v;
            this.pastScan = null;
            await save();
            this.plugin.refreshEditors();
            this.display();
        }));
        new obsidian_1.Setting(el)
            .setName("Show items as badges and tags")
            .setDesc("In Live Preview and Reading view. The text of the note is never changed.")
            .addToggle((t) => t.setValue(s.chips).onChange(async (v) => {
            s.chips = v;
            await save();
            this.plugin.refreshEditors();
        }));
        new obsidian_1.Setting(el)
            .setName("Fill link columns from my notes")
            .setDesc("When a person or project often appears in the same notes as an account (or a teammate), fill that empty column in Items. Values you set or remove are never changed.")
            .addToggle((t) => t.setValue(s.autoLinks !== false).onChange(async (v) => {
            s.autoLinks = v;
            await save();
            if (v) this.plugin.fillLinks(true);
        }));
        new obsidian_1.Setting(el)
            .setName("Linked items bar")
            .setDesc("Shows the items a note is linked to, grouped by table, at the top of the note. They are always saved in the note's properties too.")
            .addToggle((t) => t.setValue(s.summary).onChange(async (v) => {
            s.summary = v;
            await save();
            this.plugin.refreshEditors();
        }));
        /* ---------- Local AI ---------- */
        new obsidian_1.Setting(el).setName("Local AI").setHeading();
        new obsidian_1.Setting(el)
            .setName("Use the local model")
            .setDesc("Finds nicknames, short forms and names not in your tables, a few seconds after you pause.")
            .addToggle((t) => t.setValue(s.useAI).onChange(async (v) => {
            s.useAI = v;
            await save();
        }));
        new obsidian_1.Setting(el).setName("Ollama URL").addText((t) => {
            t.setValue(s.ollamaUrl).onChange(async (v) => {
                s.ollamaUrl = v.trim() || exports.DEFAULT_SETTINGS.ollamaUrl;
                await save();
            });
            t.inputEl.addEventListener("blur", () => void this.renderModel());
        });
        this.modelEl = el.createDiv();
        void this.renderModel();
        new obsidian_1.Setting(el)
            .setName("Suggest a new item after")
            .setDesc("Mentions across the vault before a name not in your tables is listed in Link past notes → Review.")
            .addSlider((sl) => sl
            .setLimits(1, 10, 1)
            .setValue(s.minNewMentions)
            .setDynamicTooltip()
            .onChange(async (v) => {
            s.minNewMentions = v;
            await save();
        }));
        /* ---------- Scope & cleanup ---------- */
        new obsidian_1.Setting(el).setName("Scope").setHeading();
        new obsidian_1.Setting(el)
            .setName("Skip these folders")
            .setDesc("One per line. Notes there are never changed. A note can also opt out with strata-links: false.")
            .addTextArea((t) => {
            t.setValue(s.excludeFolders.join("\n"));
            t.inputEl.rows = 3;
            t.inputEl.addEventListener("blur", async () => {
                s.excludeFolders = t
                    .getValue()
                    .split(/\r?\n|,/)
                    .map((x) => x.trim().replace(/^\/+|\/+$/g, ""))
                    .filter(Boolean);
                this.pastScan = null;
                await save();
            });
        });
        const dismissed = this.plugin.dismissedEntries().length + this.plugin.state.ignored.length;
        new obsidian_1.Setting(el)
            .setName("Dismissed names")
            .setDesc(dismissed ? `${dismissed} name${dismissed === 1 ? "" : "s"} you dismissed. Restore any of them.` : "Names you dismiss appear here.")
            .addButton((b) => b.setButtonText("Review").onClick(() => this.plugin.openDismissed()));
        if (this.plugin.state.lastImport?.ids.length)
            new obsidian_1.Setting(el)
                .setName("Last import from notes")
                .setDesc(`${this.plugin.state.lastImport.ids.length} items were created from notes. Delete them again.`)
                .addButton((b) => b.setButtonText("Undo import").onClick(() => this.plugin.confirmUndoImport(() => this.display())));
        new obsidian_1.Setting(el)
            .setName("Remove every linked-item value")
            .setDesc("Removes the values Strata Links added to your notes' properties. Your own values and your item tables stay.")
            .addButton((b) => b.setButtonText("Remove all").setWarning().onClick(() => this.plugin.confirmRemoveAll()));
    }
    /** Scan → “Link N notes” → Undo, all inside the settings. “Review…” opens the per-note page for decisions. */
    renderPast() {
        const host = this.pastEl;
        if (!host)
            return;
        host.empty();
        const p = this.plugin;
        const sc = this.pastScan;
        let desc;
        if (!p.store.items.size)
            desc = "Add items to your tables first — then the notes that mention them can be linked.";
        else if (this.pastBusy)
            desc = this.pastBusy;
        else if (!sc)
            desc = "Find the items your existing notes mention, and save them in their properties in one go. The text of your notes is never changed.";
        else if (!sc.ready && !sc.review)
            desc = `✓ All ${(0, text_1.plural)(sc.scanned, "note")} are linked to the items they mention.`;
        else
            desc = `${(0, text_1.plural)(sc.scanned, "note")} scanned · ${(0, text_1.plural)(sc.ready, "note")} ready to link${sc.review ? ` · ${(0, text_1.plural)(sc.review, "note")} with names to decide (first names, shared names)` : ""}.`;
        const set = new obsidian_1.Setting(host).setName(sc && sc.ready ? `${(0, text_1.plural)(sc.ready, "note")} can be linked` : "Notes written before your items").setDesc(desc);
        if (!p.store.items.size) {
            set.addButton((b) => b.setButtonText("Open Items").onClick(() => void p.openItems()));
            return;
        }
        set.addButton((b) => b
            .setButtonText(sc ? "Rescan" : "Scan notes")
            .setCta()
            .onClick(async () => {
            if (this.pastBusy)
                return;
            this.pastBusy = "Scanning your notes…";
            this.renderPast();
            try {
                this.pastScan = await p.scanPastNotes((done, total) => {
                    this.pastBusy = `Scanning your notes… ${done} / ${total}`;
                    this.renderPast();
                });
            }
            finally {
                this.pastBusy = "";
                this.renderPast();
            }
        }));
        if (sc?.ready)
            set.addButton((b) => b
                .setButtonText(`Link ${(0, text_1.plural)(sc.ready, "note")}`)
                .setCta()
                .onClick(async () => {
                if (this.pastBusy)
                    return;
                this.pastBusy = "Linking…";
                this.renderPast();
                try {
                    const n = await p.linkPastNotes((done, total) => {
                        this.pastBusy = `Linking… ${done} / ${total}`;
                        this.renderPast();
                    });
                    this.pastScan = { ...sc, ready: 0 };
                    p.notify(`Strata Links: linked ${(0, text_1.plural)(n, "note")} to their items.`);
                }
                finally {
                    this.pastBusy = "";
                    this.renderPast();
                }
            }));
        set.addButton((b) => b.setButtonText(sc?.review ? `Review ${sc.review}…` : "Review…").onClick(() => void p.openEnhance()));
        if (p.lastBulkCount)
            new obsidian_1.Setting(host)
                .setName("Last bulk linking")
                .setDesc(`${(0, text_1.plural)(p.lastBulkCount, "note")} linked from here. Undo restores each note exactly, unless you edited it since.`)
                .addButton((b) => b.setButtonText("Undo").onClick(async () => {
                const r = await p.undoPastNotes();
                p.notify(`Restored ${(0, text_1.plural)(r.restored, "note")}${r.skipped ? ` · ${r.skipped} changed since and kept` : ""}.`);
                this.pastScan = null;
                this.renderPast();
            }));
    }
    async renderModel() {
        const host = this.modelEl;
        if (!host)
            return;
        const s = this.plugin.settings;
        host.empty();
        const models = await (0, ollama_1.listModels)(s.ollamaUrl);
        if (host !== this.modelEl)
            return;
        host.empty();
        const set = new obsidian_1.Setting(host).setName("Model");
        const chats = models?.filter(ollama_1.isChatModel) ?? [];
        if (chats.length) {
            set.setDesc("Installed in Ollama.").addDropdown((d) => {
                const cur = (0, ollama_1.matchInstalled)(chats.map((m) => m.name), s.chatModel);
                if (!cur)
                    d.addOption(s.chatModel, `${s.chatModel} — not installed`);
                chats.forEach((m) => d.addOption(m.name, (0, ollama_1.modelLabel)(m)));
                d.setValue(cur ?? s.chatModel).onChange(async (v) => {
                    s.chatModel = v;
                    await this.plugin.saveState();
                });
            });
        }
        else {
            set.setDesc(models ? "No model installed — use Welcome & setup." : "Ollama is not reachable.").addText((t) => t.setValue(s.chatModel).onChange(async (v) => {
                s.chatModel = v.trim() || exports.DEFAULT_SETTINGS.chatModel;
                await this.plugin.saveState();
            }));
        }
    }
}
exports.StrataSettingTab = StrataSettingTab;
};
__defs["setup"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.SetupModal = void 0;
/*
 * Welcome & setup — 4.4.0.
 *  1. Add your first items — right here (quick add).
 *  2. Link your past notes — scan and link in place, with Undo.
 *  3. Optional · Local AI — collapsed; explains what it adds before asking for anything.
 * Finish opens a real note of yours that already shows badges and the Linked bar.
 * Progress is derived from your data, so closing the window never loses it.
 */
const obsidian_1 = require("obsidian");
const avatar_1 = require("./avatar");
const ollama_1 = require("./ollama");
const text_1 = require("./text");
const ui_1 = require("./ui");
const icons_1 = require("./icons");
const CHAT_SUGGESTED = [
    { name: "qwen2.5:7b", size: "4.7 GB", note: "Best results · needs ~8 GB of RAM" },
    { name: "qwen3:4b", size: "2.5 GB", note: "Lighter · fine on most laptops" },
];

class SetupModal extends obsidian_1.Modal {
    constructor(app, plugin) {
        super(app);
        this.plugin = plugin;
        this.aiOpen = false;
        this.aiChoose = false;
        this.ai = { state: "checking" };
        this.past = { state: "idle" };
        this.added = [];
        this.typeId = null;
        this.abort = new AbortController();
    }

    onOpen() {
        this.modalEl.addClass("sl-modal", "sl-setup", "sl-setup2");
        this.titleEl.setText("Welcome to Strata Links");
        const c = this.contentEl;
        const hero = c.createDiv({ cls: "sl-hero" });
        (0, obsidian_1.setIcon)(hero.createDiv({ cls: "sl-hero-icon" }), "link-2");
        const ht = hero.createDiv();
        ht.createDiv({ cls: "sl-hero-title", text: "Link people, projects and accounts in every note" });
        ht.createDiv({ cls: "sl-muted sl-small", text: "Add the items you work with once. Whenever a note names them, they show as badges and the note lists them at the top. Your text is never changed, and everything stays on this computer." });
        this.howItWorks(c);
        const h = c.createDiv({ cls: "sl-setup-h2" });
        h.createSpan({ text: "Get started" });
        this.progressEl = h.createSpan({ cls: "sl-muted sl-small" });
        this.listEl = c.createDiv({ cls: "sl-steps" });
        const foot = c.createDiv({ cls: "sl-modal-footer" });
        foot.createEl("button", { text: "Close" }).addEventListener("click", () => this.close());
        this.finishBtn = foot.createEl("button", { cls: "mod-cta" });
        this.finishBtn.addEventListener("click", () => this.finish());

        this.draw();
        void this.checkAI();
    }

    onClose() {
        this.abort.abort();
        this.plugin.settings.setupDone = true;
        void this.plugin.saveState();
        this.plugin.itemsChanged();
        this.contentEl.empty();
    }

    /** Close, then show a real note where it already works. */
    finish() {
        const has = this.plugin.store.items.size > 0;
        this.close();
        if (has) void this.plugin.showFirstLinkedNote();
        else void this.plugin.openItems();
    }

    howItWorks(c) {
        const grid = c.createDiv({ cls: "sl-how" });
        const card = (n, title, desc) => {
            const el = grid.createDiv({ cls: "sl-how-card" });
            const demo = el.createDiv({ cls: "sl-how-demo", attr: { "aria-hidden": "true" } });
            el.createDiv({ cls: "sl-how-title", text: `${n}  ${title}` });
            el.createDiv({ cls: "sl-muted sl-small", text: desc });
            return demo;
        };
        const fakeChip = (host, kind, label, color) => {
            const s = host.createSpan({ cls: `sl-chip sl-chip-${kind}` });
            if (kind === "badge") (0, avatar_1.avatarDot)(s, label);
            else if (kind === "tag") (0, icons_1.iconEl)(s, "rocket", "sl-chip-ic").setCssProps({ "--sl-c": color });
            else s.createSpan({ cls: "sl-chip-mono is-3", text: label.slice(0, 3).toUpperCase() }).setCssProps({ background: color });
            s.createSpan({ cls: "sl-chip-label", text: label });
        };
        const d1 = card("1", "Keep items in tables", "People, projects, accounts — or your own types.");
        const tabs = d1.createDiv({ cls: "sl-how-tabs" });
        for (const t of this.plugin.store.typeList().slice(0, 3)) {
            const tb = tabs.createSpan({ cls: "sl-how-tab" });
            tb.createSpan({ cls: "sl-tab-dot" }).setCssProps({ background: t.color });
            tb.appendText(t.name);
        }
        const d2 = card("2", "Write as usual", "Names become badges. Unsure ones are underlined for you.");
        const p = d2.createDiv({ cls: "sl-how-text" });
        p.appendText("Call with ");
        fakeChip(p, "badge", "Léa", "");
        p.appendText(" on ");
        fakeChip(p, "tag", "NewCare", "#0d99ff");
        p.appendText(", ");
        p.createSpan({ cls: "sl-m sl-m-ask", text: "Claire" });
        p.appendText(" joins.");
        const d3 = card("3", "See what's linked", "Each note lists its items; the graph maps them all.");
        const bar = d3.createDiv({ cls: "sl-how-bar" });
        bar.createSpan({ cls: "sl-sum-label", text: "Linked" });
        fakeChip(bar, "badge", "Léa", "");
        fakeChip(bar, "tag", "NewCare", "#0d99ff");
        fakeChip(bar, "monogram", "Northwind", "#f24822");
    }

    draw() {
        const p = this.plugin;
        const steps = p.checklist();
        const done = steps.filter((s) => s.done).length;
        this.progressEl.setText(`${done} of ${steps.length} done`);
        const hasItems = p.store.items.size > 0;
        this.finishBtn.setText(hasItems ? "Finish — see it in a note" : "Open Items");
        const focus = activeDocument.activeElement;
        const keepFocus = focus && this.listEl.contains(focus) ? focus.getAttr("data-sl-focus") : null;
        this.listEl.empty();
        this.stepItems(this.step(1, steps[0], "Add your first items"));
        this.stepPast(this.step(2, steps[1], "Link your past notes"));
        this.stepAI(this.listEl.createDiv({ cls: `sl-step sl-step-ai is-${steps[2].done ? "ok" : "optional"}` }));
        if (keepFocus) this.listEl.querySelector(`[data-sl-focus="${keepFocus}"]`)?.focus();
    }

    step(n, st, title) {
        const el = this.listEl.createDiv({ cls: `sl-step is-${st.done ? "ok" : "todo"}` });
        const icon = el.createDiv({ cls: "sl-step-icon" });
        if (st.done) (0, obsidian_1.setIcon)(icon, "check-circle-2");
        else icon.createSpan({ cls: "sl-step-n", text: String(n) });
        const body = el.createDiv({ cls: "sl-step-body" });
        body.createDiv({ cls: "sl-step-title", text: title });
        return body;
    }

    /* 1 — quick add, right here */
    stepItems(body) {
        const p = this.plugin;
        const store = p.store;
        const types = store.typeList();
        if (!this.typeId || !store.type(this.typeId)) this.typeId = types[0]?.id ?? null;
        const counts = types.map((t) => (0, text_1.plural)(store.list(t.id).length, t.singular.toLowerCase(), t.name.toLowerCase()));
        body.createDiv({ cls: "sl-muted sl-small", text: store.items.size ? `${counts.join(" · ")}. Keep adding, or edit them later in Items.` : "Type a name and press Enter. A name is enough — details can come later." });
        const row = body.createDiv({ cls: "sl-qa" });
        const selWrap = row.createDiv({ cls: "sl-qa-type" });
        const sel = selWrap.createEl("select", { cls: "dropdown", attr: { "aria-label": "Table", "data-sl-focus": "qa-type" } });
        (0, obsidian_1.setIcon)(selWrap.createSpan({ cls: "sl-qa-chev", attr: { "aria-hidden": "true" } }), "chevron-down");
        types.forEach((t) => sel.createEl("option", { text: t.singular, value: t.id }));
        sel.value = this.typeId ?? "";
        sel.addEventListener("change", () => {
            this.typeId = sel.value;
            input.setAttr("placeholder", this.placeholder());
        });
        const input = row.createEl("input", { attr: { type: "text", maxlength: "80", placeholder: this.placeholder(), "aria-label": "Name", autocomplete: "off", "data-sl-focus": "qa-name" } });
        const add = row.createEl("button", { text: "Add", cls: "mod-cta", attr: { type: "button" } });
        const err = body.createDiv({ cls: "sl-err-inline", attr: { role: "alert" } });
        const submit = () => {
            const name = input.value.trim();
            if (!name) return input.focus();
            try {
                const it = store.create(this.typeId, name);
                this.added.unshift(it.id);
                input.value = "";
                this.draw();
                this.listEl.querySelector('[data-sl-focus="qa-name"]')?.focus();
            }
            catch (e) {
                err.setText(e.message);
            }
        };
        input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                submit();
            }
        });
        input.addEventListener("input", () => err.setText(""));
        add.addEventListener("click", submit);
        const recent = this.added.map((id) => store.get(id)).filter(Boolean).slice(0, 8);
        const shown = recent.length ? recent : store.list().slice(0, 8);
        if (shown.length) {
            const chips = body.createDiv({ cls: "sl-qa-chips" });
            shown.forEach((it) => (0, ui_1.chip)(store, chips, it, it.name));
            if (store.items.size > shown.length) chips.createSpan({ cls: "sl-muted sl-small", text: `+${store.items.size - shown.length} more` });
        }
    }

    placeholder() {
        const id = this.typeId;
        return id === "person" ? "e.g. Léa Martin" : id === "project" ? "e.g. NewCare" : id === "account" ? "e.g. Northwind Rail" : "Name";
    }

    stepPast(body) {
        const p = this.plugin;
        const ps = this.past;
        if (!p.store.items.size) {
            body.createDiv({ cls: "sl-muted sl-small", text: "Once you've added a few items, find the notes you've already written that mention them." });
            return;
        }
        const actions = body.createDiv({ cls: "sl-inline-actions" });
        try {
            this.pastBody(body, actions, ps);
        }
        finally {
            body.appendChild(actions);
        }
    }

    pastBody(body, actions, ps) {
        const p = this.plugin;
        if (ps.state === "busy") {
            body.createDiv({ cls: "sl-muted sl-small", text: ps.msg });
            body.createDiv({ cls: "sl-track is-indeterminate" }).createDiv({ cls: "sl-fill" });
            return;
        }
        if (ps.state === "linked") {
            body.createDiv({ cls: "sl-muted sl-small", text: ps.n ? `✓ ${(0, text_1.plural)(ps.n, "note")} linked to their items. Only their properties changed — never the text.` : "✓ Your notes already list their items — nothing to change." });
            if (p.lastBulkCount) (0, ui_1.textButton)(actions, "Undo", async () => {
                const r = await p.undoPastNotes();
                p.settings.pastDone = false;
                this.past = { state: "idle" };
                p.notify(`Restored ${(0, text_1.plural)(r.restored, "note")}.`);
                this.draw();
            }, "is-ghost");
            if (ps.review) (0, ui_1.textButton)(actions, `Review ${ps.review} with names to decide…`, () => (this.close(), void p.openEnhance()), "is-ghost");
            return;
        }
        if (ps.state === "scanned") {
            const sc = ps.sc;
            if (!sc.ready) {
                body.createDiv({ cls: "sl-muted sl-small", text: `${(0, text_1.plural)(sc.scanned, "note")} scanned — nothing new to link.${sc.review ? ` ${(0, text_1.plural)(sc.review, "note")} have names to decide.` : ""}` });
                if (sc.review) (0, ui_1.textButton)(actions, "Review…", () => (this.close(), void p.openEnhance()), "is-ghost");
                return;
            }
            body.createDiv({ cls: "sl-muted sl-small", text: `${(0, text_1.plural)(sc.ready, "note")} mention your items and can be linked now.${sc.review ? ` ${(0, text_1.plural)(sc.review, "note")} have names to decide (first names, shared names).` : ""}` });
            (0, ui_1.textButton)(actions, `Link ${(0, text_1.plural)(sc.ready, "note")}`, () => void this.runLink(sc), "mod-cta");
            if (sc.review) (0, ui_1.textButton)(actions, "Review…", () => (this.close(), void p.openEnhance()), "is-ghost");
            return;
        }
        body.createDiv({ cls: "sl-muted sl-small", text: "Find the notes you've already written that mention your items, and link them in one go. Only their properties change — you can undo." });
        (0, ui_1.textButton)(actions, "Scan my notes", () => void this.runScan(), "mod-cta");
    }

    async runScan() {
        this.past = { state: "busy", msg: "Scanning your notes…" };
        this.draw();
        try {
            const sc = await this.plugin.scanPastNotes((d, t) => {
                this.past = { state: "busy", msg: `Scanning your notes… ${d} / ${t}` };
                this.draw();
            });
            this.past = { state: "scanned", sc };
        }
        catch (e) {
            this.plugin.handleError(e);
            this.past = { state: "idle" };
        }
        this.draw();
    }

    async runLink(sc) {
        this.past = { state: "busy", msg: "Linking…" };
        this.draw();
        try {
            const n = await this.plugin.linkPastNotes();
            this.plugin.settings.pastDone = true;
            await this.plugin.saveState();
            this.past = { state: "linked", n, review: sc.review };
        }
        catch (e) {
            this.plugin.handleError(e);
            this.past = { state: "idle" };
        }
        this.draw();
    }

    /* 3 — optional local AI, collapsed, value first */
    stepAI(el) {
        const p = this.plugin;
        const s = p.settings;
        const icon = el.createDiv({ cls: "sl-step-icon" });
        (0, icons_1.iconEl)(icon, s.aiDecided && s.useAI && this.ai.state === "ready" ? "checkmark--filled" : "chip", "sl-carbon-ic");
        const body = el.createDiv({ cls: "sl-step-body" });
        const det = body.createEl("details", { cls: "sl-ai-box" });
        det.open = this.aiOpen;
        det.addEventListener("toggle", () => (this.aiOpen = det.open));
        const sum = det.createEl("summary");
        sum.createSpan({ cls: "sl-opt-badge", text: "Optional" });
        sum.createSpan({ cls: "sl-step-title", text: "Local AI — catch the names your tables miss" });
        sum.createSpan({ cls: "sl-muted sl-small sl-ai-state", text: this.aiStatusText() });
        const inner = det.createDiv({ cls: "sl-ai-inner" });
        inner.createDiv({ cls: "sl-small", text: "Without AI, Strata Links links the exact names and aliases in your tables. A small model running on your computer also understands how you actually write:" });
        const ex = inner.createDiv({ cls: "sl-ai-examples" });
        const exRow = (written, result) => {
            const r = ex.createDiv({ cls: "sl-ai-ex" });
            r.createSpan({ cls: "sl-ai-written", text: written });
            r.createSpan({ cls: "sl-muted", text: "→" });
            r.createSpan({ cls: "sl-small", text: result });
        };
        exRow("“Lea”, “LM”, “Mme Martin”", "suggested as Léa Martin");
        exRow("“the Northwind deal”", "suggested as Northwind Rail");
        exRow("“Nadia Kaci”, in 3 notes", "offered as a new person");
        const priv = inner.createDiv({ cls: "sl-ai-priv" });
        (0, obsidian_1.setIcon)(priv.createSpan({ cls: "sl-ai-lock" }), "lock");
        priv.createSpan({ cls: "sl-small", text: "Runs locally with Ollama — notes never leave your computer, and it works offline. Suggestions always ask you first; nothing is linked behind your back." });
        this.aiActions(inner);
    }

    aiStatusText() {
        const s = this.plugin.settings;
        if (!s.useAI) return "Skipped — you can turn it on later in Settings";
        if (this.ai.state === "checking") return "Checking…";
        if (this.ai.state === "ready") return `On · ${s.chatModel}`;
        if (this.ai.state === "pulling") return "Downloading…";
        return "Not set up";
    }

    aiActions(inner) {
        const p = this.plugin;
        const s = p.settings;
        const a = this.ai;
        const actions = inner.createDiv({ cls: "sl-inline-actions" });
        try {
            this.aiBody(inner, actions);
        }
        finally {
            inner.appendChild(actions);
        }
    }

    aiBody(inner, actions) {
        const p = this.plugin;
        const s = p.settings;
        const a = this.ai;
        if (!s.useAI) {
            (0, ui_1.textButton)(actions, "Turn local AI on", () => void this.setAI(true), "mod-cta");
            return;
        }
        if (a.state === "checking") {
            inner.createDiv({ cls: "sl-muted sl-small", text: "Looking for Ollama on this computer…" });
            return;
        }
        if (a.state === "pulling") {
            inner.createDiv({ cls: "sl-muted sl-small", text: a.log || `Downloading ${a.name}…` });
            const tr = inner.createDiv({ cls: `sl-track${a.progress == null ? " is-indeterminate" : ""}` });
            const fill = tr.createDiv({ cls: "sl-fill" });
            if (a.progress != null) fill.setCssProps({ width: `${Math.round(a.progress * 100)}%` });
            return;
        }
        if (a.state === "ready") {
            inner.createDiv({ cls: "sl-ok-line sl-small", text: `✓ Ready — using ${s.chatModel}. It reads a note a few seconds after you stop typing.` });
            (0, ui_1.textButton)(actions, "Turn off", () => void this.setAI(false), "is-ghost");
            return;
        }
        if (a.state === "offline") {
            inner.createDiv({ cls: "sl-muted sl-small", text: "Ollama is a free app that runs AI models on your computer. Install it, start it, then come back here." });
            (0, ui_1.textButton)(actions, "Get Ollama", () => window.open("https://ollama.com/download"), "mod-cta");
            (0, ui_1.textButton)(actions, "Check again", () => void this.checkAI(), "is-ghost");
            (0, ui_1.textButton)(actions, "Not now", () => void this.setAI(false), "is-ghost");
            return;
        }
        // Ollama is running, no model yet. Sizes only after the user chooses to set it up.
        if (a.chats && a.chats.length) {
            const row = inner.createDiv({ cls: "sl-picker" });
            row.createEl("label", { text: "Model", attr: { for: "sl-model" } });
            const sel = row.createEl("select", { cls: "dropdown", attr: { id: "sl-model" } });
            sel.createEl("option", { text: "Choose a model you already have…", value: "" });
            a.chats.forEach((m) => sel.createEl("option", { text: (0, ollama_1.modelLabel)(m), value: m.name }));
            sel.addEventListener("change", () => {
                if (!sel.value) return;
                s.chatModel = sel.value;
                void this.plugin.saveState().then(() => this.checkAI());
            });
        }
        if (!this.aiChoose) {
            inner.createDiv({ cls: "sl-muted sl-small", text: "Ollama is running. One download and it's ready." });
            (0, ui_1.textButton)(actions, "Set up local AI…", () => {
                this.aiChoose = true;
                this.draw();
            }, "mod-cta");
            (0, ui_1.textButton)(actions, "Not now", () => void this.setAI(false), "is-ghost");
            return;
        }
        const opts = inner.createDiv({ cls: "sl-ai-models" });
        CHAT_SUGGESTED.filter((m) => !(0, ollama_1.matchInstalled)(a.names || [], m.name)).forEach((m, i) => {
            const b = opts.createEl("button", { cls: `sl-ai-model${i === 0 ? " mod-cta" : ""}`, attr: { type: "button" } });
            b.createSpan({ cls: "sl-ai-model-name", text: m.name });
            b.createSpan({ cls: "sl-ai-model-meta", text: `${m.size} · ${m.note}` });
            b.addEventListener("click", () => void this.pull(m.name));
        });
        (0, ui_1.textButton)(actions, "Not now", () => void this.setAI(false), "is-ghost");
    }

    async setAI(on) {
        const s = this.plugin.settings;
        s.useAI = on;
        s.aiDecided = true;
        await this.plugin.saveState();
        if (on) await this.checkAI();
        else this.draw();
    }

    async checkAI() {
        const s = this.plugin.settings;
        if (!s.useAI) {
            this.ai = { state: "off" };
            return this.draw();
        }
        this.ai = { state: "checking" };
        this.draw();
        const version = await (0, ollama_1.ollamaVersion)(s.ollamaUrl);
        const models = version ? await (0, ollama_1.listModels)(s.ollamaUrl) : null;
        this.plugin.ollamaOnline = !!version;
        if (!version) this.ai = { state: "offline" };
        else {
            const names = (models ?? []).map((m) => m.name);
            const current = (0, ollama_1.matchInstalled)(names, s.chatModel);
            if (current) {
                this.ai = { state: "ready" };
                if (!s.aiDecided) {
                    s.aiDecided = true;
                    await this.plugin.saveState();
                }
            }
            else this.ai = { state: "nomodel", names, chats: (models ?? []).filter(ollama_1.isChatModel) };
        }
        this.draw();
    }

    async pull(name) {
        const s = this.plugin.settings;
        this.ai = { state: "pulling", name, progress: null, log: "" };
        this.draw();
        let last = 0;
        try {
            await (0, ollama_1.pullModel)(s.ollamaUrl, name, (status, ratio) => {
                this.ai.progress = ratio;
                this.ai.log = ratio !== null ? `${status} · ${Math.round(ratio * 100)}%` : status;
                if (Date.now() - last > 150) {
                    last = Date.now();
                    this.draw();
                }
            }, this.abort.signal);
            s.chatModel = name;
            s.aiDecided = true;
            await this.plugin.saveState();
        }
        catch (e) {
            this.plugin.notify(`Download failed: ${e.message}`);
        }
        this.aiChoose = false;
        await this.checkAI();
    }
}
exports.SetupModal = SetupModal;
};
__defs["suggest"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemSuggest = void 0;
const obsidian_1 = require("obsidian");
const text_1 = require("./text");
const ui_1 = require("./ui");
/** Type “@” to insert an item's name. Items connected to the note come first. */
class ItemSuggest extends obsidian_1.EditorSuggest {
    constructor(app, plugin) {
        super(app);
        this.plugin = plugin;
        this.limit = 10;
    }
    onTrigger(cursor, editor, file) {
        if (!file || !this.plugin.settings.setupDone)
            return null;
        const line = editor.getLine(cursor.line).slice(0, cursor.ch);
        const m = /(?:^|[\s([])@([\p{L}\p{N}][\p{L}\p{N} .'’-]{0,30})?$/u.exec(line);
        if (!m)
            return null;
        const query = m[1] ?? "";
        if (/\s{2,}$/.test(query))
            return null;
        return { start: { line: cursor.line, ch: cursor.ch - query.length - 1 }, end: cursor, query };
    }
    getSuggestions(ctx) {
        const p = this.plugin;
        const q = ctx.query.trim().toLowerCase();
        const near = p.store.contextOf(p.linker.analyze(ctx.file.path, (0, text_1.splitFrontmatter)(ctx.editor.getValue()).body).items);
        const score = (it) => {
            const names = [it.name, ...it.aliases].map((s) => s.toLowerCase());
            let s = 0;
            if (!q)
                s = 1;
            else if (names.some((n) => n.startsWith(q)))
                s = 3;
            else if (names.some((n) => n.split(/\s+/).some((w) => w.startsWith(q))))
                s = 2;
            else if (names.some((n) => n.includes(q)))
                s = 1;
            else
                return 0;
            return s + (near.has(it.id) ? 2 : 0);
        };
        const out = p.store
            .list()
            .map((item) => ({ item, s: score(item) }))
            .filter((x) => x.s > 0)
            .sort((a, b) => b.s - a.s || a.item.name.localeCompare(b.item.name))
            .slice(0, 7)
            .map(({ item }) => ({ item }));
        if (q.length >= 2 && !p.store.matcher.isKnownName(ctx.query.trim()))
            for (const type of p.store.typeList())
                out.push({ create: ctx.query.trim(), type });
        return out;
    }
    renderSuggestion(c, el) {
        el.addClass("sl-suggest");
        if ("item" in c) {
            (0, ui_1.chip)(this.plugin.store, el, c.item, c.item.name);
            el.createSpan({ cls: "sl-muted sl-small", text: this.plugin.store.typeOf(c.item).singular });
        }
        else
            el.createSpan({ cls: "sl-suggest-new", text: `Add “${c.create}” to ${c.type.name}` });
    }
    selectSuggestion(c) {
        const ctx = this.context;
        if (!ctx)
            return;
        let item;
        try {
            item = "item" in c ? c.item : this.plugin.store.create(c.type.id, c.create);
        }
        catch (e) {
            return this.plugin.handleError(e);
        }
        ctx.editor.replaceRange(`${item.name} `, ctx.start, ctx.end);
        this.plugin.linker.resolve(ctx.file.path, item.name, item.id);
        this.plugin.saveSoon();
        this.plugin.refreshEditors();
    }
}
exports.ItemSuggest = ItemSuggest;
};
__defs["text"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.sameName = exports.slug = exports.uid = exports.isColor = exports.colorFor = exports.PALETTE = exports.nameKey = exports.plural = exports.clamp01 = void 0;
exports.splitFrontmatter = splitFrontmatter;
exports.hash = hash;
exports.toList = toList;
exports.linkPath = linkPath;
exports.initials = initials;
const FRONTMATTER_RE = /^---\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/;
function splitFrontmatter(md) {
    const m = FRONTMATTER_RE.exec(md);
    if (!m)
        return { frontmatter: "", body: md };
    return { frontmatter: m[0], body: md.slice(m[0].length) };
}
/** FNV-1a 32-bit hash, hex. */
function hash(text) {
    let h = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) {
        h ^= text.charCodeAt(i);
        h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(16).padStart(8, "0");
}
function toList(v) {
    if (v == null || v === "")
        return [];
    if (Array.isArray(v))
        return v.map((x) => String(x)).filter((x) => x.trim().length > 0);
    if (typeof v === "string")
        return v.split(",").map((x) => x.trim()).filter(Boolean);
    return [String(v)];
}
const clamp01 = (n) => {
    const x = typeof n === "number" ? n : parseFloat(String(n));
    if (!Number.isFinite(x))
        return 0;
    return Math.max(0, Math.min(1, x > 1 && x <= 100 && Number.isInteger(x) ? x / 100 : x));
};
exports.clamp01 = clamp01;
const plural = (n, word, many = `${word}s`) => `${n} ${n === 1 ? word : many}`;
exports.plural = plural;
const nameKey = (s) => s.trim().replace(/\s+/g, " ").toLowerCase();
exports.nameKey = nameKey;
/** "[[Léa Martin|Léa]]" → "Léa Martin". */
function linkPath(value) {
    const m = /\[\[([^\]|#\n]+)/.exec(value);
    return m ? m[1].trim() : null;
}
function initials(name, max = 3) {
    const words = name.replace(/[—–-].*$/, "").trim().split(/\s+/).filter(Boolean);
    if (words.length === 1)
        return words[0].slice(0, Math.min(max, 3)).toUpperCase();
    return words.map((w) => w.charAt(0)).join("").slice(0, max).toUpperCase();
}
exports.PALETTE = ["#0d99ff", "#f24822", "#14ae5c", "#9747ff", "#e8900c", "#1bb5b5", "#ff5c8a", "#3d5afe"];
const colorFor = (s) => exports.PALETTE[parseInt(hash(s), 16) % exports.PALETTE.length];
exports.colorFor = colorFor;
const isColor = (s) => /^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(s.trim());
exports.isColor = isColor;
const uid = (prefix = "") => `${prefix}${Date.now().toString(36).slice(-5)}${Math.random().toString(36).slice(2, 7)}`;
exports.uid = uid;
const slug = (s) => s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
exports.slug = slug;
/** "[[Léa Martin|Léa]]" or "Léa Martin" → same name as "léa martin"? */
const sameName = (value, name) => (0, exports.nameKey)(linkPath(value) ?? value) === (0, exports.nameKey)(name);
exports.sameName = sameName;
};
__defs["toast"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.Toast = void 0;
const obsidian_1 = require("obsidian");
/** Dark floating bar at the bottom of the active note (Figma canvas-toolbar style). Falls back to a notice. */
class Toast {
    constructor() {
        this.el = null;
        this.timer = null;
    }
    show(view, icon, text, actions = [], ms = 8000) {
        this.hide();
        if (!view)
            return this.notice(text, actions, ms);
        const host = view.contentEl;
        host.addClass("sl-toast-host");
        const el = host.createDiv({ cls: "sl-toast", attr: { role: "status", "aria-live": "polite" } });
        this.el = el;
        const iconHost = el.createSpan({ cls: "sl-toast-icon" });
        const carbon = require("./icons");
        if (carbon.ICONS[icon]) carbon.iconEl(iconHost, icon, "sl-carbon-ic");
        else (0, obsidian_1.setIcon)(iconHost, icon);
        el.createSpan({ cls: "sl-toast-text", text });
        if (actions.length) {
            const box = el.createDiv({ cls: "sl-toast-actions" });
            for (const a of actions) {
                const b = box.createEl("button", { cls: `sl-toast-btn${a.cta ? " is-cta" : ""}`, text: a.label, attr: { type: "button" } });
                b.addEventListener("click", (e) => {
                    e.preventDefault();
                    this.hide();
                    a.run();
                });
            }
        }
        const close = el.createEl("button", { cls: "sl-toast-close", attr: { type: "button", "aria-label": "Dismiss" } });
        (0, obsidian_1.setIcon)(close, "x");
        close.addEventListener("click", () => this.hide());
        el.addEventListener("mouseenter", () => this.clear());
        el.addEventListener("focusin", () => this.clear());
        el.addEventListener("mouseleave", () => this.arm(3000));
        this.arm(ms);
    }
    notice(text, actions, ms) {
        const frag = activeDocument.createDocumentFragment();
        const wrap = frag.createDiv({ cls: "sl-notice" });
        wrap.createSpan({ text });
        const n = new obsidian_1.Notice(frag, ms);
        for (const a of actions) {
            const b = wrap.createEl("button", { cls: `sl-notice-btn${a.cta ? " mod-cta" : ""}`, text: a.label, attr: { type: "button" } });
            b.addEventListener("click", (e) => {
                e.stopPropagation();
                n.hide();
                a.run();
            });
        }
    }
    arm(ms) {
        this.clear();
        this.timer = window.setTimeout(() => this.hide(), ms);
    }
    clear() {
        if (this.timer !== null)
            window.clearTimeout(this.timer);
        this.timer = null;
    }
    hide() {
        this.clear();
        if (!this.el)
            return;
        const host = this.el.parentElement;
        this.el.remove();
        this.el = null;
        if (host && !host.querySelector(".sl-toast"))
            host.removeClass("sl-toast-host");
    }
}
exports.Toast = Toast;
};
__defs["typemodals"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.FieldModal = exports.TypeModal = void 0;
const obsidian_1 = require("obsidian");
const avatar_1 = require("./avatar");
const modals_1 = require("./modals");
const text_1 = require("./text");
const DISPLAYS = [
    { id: "badge", label: "Badge", desc: "Avatar + name, like people" },
    { id: "tag", label: "Tag", desc: "Colored dot + name, like projects" },
    { id: "monogram", label: "Monogram", desc: "Colored letters + name, like accounts" },
];
/** A labelled form row; returns the control slot. The label points to the first control placed in it. */
function field(host, label, help) {
    const wrap = host.createDiv({ cls: "sl-form-row" });
    const id = `sl-f-${Math.random().toString(36).slice(2, 8)}`;
    wrap.createEl("label", { cls: "sl-form-label", text: label, attr: { for: id } });
    const slot = wrap.createDiv({ cls: "sl-form-control" });
    slot.setAttr("data-for", id);
    if (help)
        wrap.createDiv({ cls: "sl-muted sl-small", text: help });
    return slot;
}
function control(slot, tag, attr = {}, cls) {
    const el = slot.createEl(tag, { cls, attr });
    el.id = slot.getAttr("data-for") ?? "";
    return el;
}
/** Create or edit an item type (a table). */
class TypeModal extends obsidian_1.Modal {
    constructor(app, plugin, existing, onDone) {
        super(app);
        this.plugin = plugin;
        this.existing = existing;
        this.onDone = onDone;
    }
    onOpen() {
        const t = this.existing;
        const store = this.plugin.store;
        this.modalEl.addClass("sl-modal", "sl-type-modal");
        this.titleEl.setText(t ? `${t.name} — table settings` : "New item type");
        const c = this.contentEl;
        const draft = { name: t?.name ?? "", singular: t?.singular ?? "", display: t?.display ?? "tag", color: t?.color ?? text_1.PALETTE[3], firstNames: t?.firstNames ?? false };
        let propTouched = !!t;
        const nameIn = control(field(c, "Name (plural)"), "input", { type: "text", maxlength: "40", placeholder: "e.g. Partners" });
        nameIn.value = draft.name;
        const singIn = control(field(c, "One item is a…"), "input", { type: "text", maxlength: "40", placeholder: "e.g. Partner" });
        singIn.value = draft.singular;
        const disp = field(c, "Shown in notes as").createDiv({ cls: "sl-display-pick", attr: { role: "radiogroup", "aria-label": "Shown in notes as" } });
        const sw = field(c, "Color", "Used for tags and monograms, and as the table accent.").createDiv({ cls: "sl-swatches", attr: { role: "radiogroup", "aria-label": "Color" } });
        const firstRow = c.createDiv({ cls: "sl-form-row sl-form-check" });
        const firstCb = firstRow.createEl("input", { attr: { type: "checkbox", id: "sl-first-names" } });
        firstRow.createEl("label", { text: "Recognize first names on their own (when only one item has that first name)", attr: { for: "sl-first-names" } });
        const propIn = control(field(c, "Property in linked notes", "Notes that mention these items list them under this property."), "input", { type: "text", maxlength: "40" });
        propIn.value = t?.property ?? "";
        const err = c.createDiv({ cls: "sl-err", attr: { role: "alert" } });
        const drawDisplay = () => {
            disp.empty();
            for (const d of DISPLAYS) {
                const b = disp.createEl("button", { cls: `sl-display-opt${draft.display === d.id ? " is-on" : ""}`, attr: { type: "button", role: "radio", "aria-checked": String(draft.display === d.id) } });
                const prev = b.createDiv({ cls: "sl-display-prev" });
                const n = draft.singular || draft.name || "Item";
                if (d.id === "badge")
                    (0, avatar_1.avatarDot)(prev, n);
                else if (d.id === "tag")
                    require("./icons").iconEl(prev, (t && t.icon) || "portfolio", "sl-chip-ic").setCssProps({ "--sl-c": draft.color });
                else
                    prev.createSpan({ cls: "sl-chip-mono is-3", text: n.slice(0, 3).toUpperCase() }).setCssProps({ background: draft.color });
                prev.createSpan({ text: n });
                b.createDiv({ cls: "sl-display-label", text: d.label });
                b.createDiv({ cls: "sl-muted sl-small", text: d.desc });
                b.addEventListener("click", () => {
                    draft.display = d.id;
                    if (d.id === "badge" && !t)
                        draft.firstNames = true;
                    firstCb.checked = draft.firstNames;
                    drawDisplay();
                });
            }
            firstRow.toggle(draft.display === "badge");
        };
        const drawSwatches = () => {
            sw.empty();
            for (const col of text_1.PALETTE) {
                const b = sw.createEl("button", { cls: `sl-swatch${draft.color === col ? " is-on" : ""}`, attr: { type: "button", role: "radio", "aria-checked": String(draft.color === col), "aria-label": col } });
                b.setCssProps({ background: col });
                b.addEventListener("click", () => {
                    draft.color = col;
                    drawSwatches();
                    drawDisplay();
                });
            }
            const custom = sw.createEl("input", { cls: "sl-color-input", attr: { type: "color", "aria-label": "Custom color" } });
            custom.value = draft.color;
            custom.addEventListener("input", () => {
                draft.color = custom.value;
                drawDisplay();
            });
        };
        firstCb.checked = draft.firstNames;
        firstCb.addEventListener("change", () => (draft.firstNames = firstCb.checked));
        nameIn.addEventListener("input", () => {
            draft.name = nameIn.value;
            if (!propTouched)
                propIn.value = (0, text_1.slug)(nameIn.value);
            drawDisplay();
        });
        singIn.addEventListener("input", () => {
            draft.singular = singIn.value;
            drawDisplay();
        });
        propIn.addEventListener("input", () => (propTouched = true));
        drawDisplay();
        drawSwatches();
        const foot = c.createDiv({ cls: "sl-modal-footer" });
        if (t) {
            const del = foot.createEl("button", { text: "Delete table…", cls: "mod-warning sl-left" });
            del.addEventListener("click", () => {
                const n = store.list(t.id).length;
                new modals_1.ConfirmModal(this.app, `Delete “${t.name}”?`, `${(0, text_1.plural)(n, "item")} will be deleted, and columns of other tables that point to ${t.name} are removed. Notes keep their text; the values Strata Links wrote under “${t.property}” are removed.`, "Delete", () => {
                    store.removeType(t.id);
                    this.close();
                }, true).open();
            });
        }
        foot.createEl("button", { text: "Cancel" }).addEventListener("click", () => this.close());
        const ok = foot.createEl("button", { text: t ? "Save" : "Create table", cls: "mod-cta" });
        ok.addEventListener("click", () => {
            const name = nameIn.value.trim();
            const singular = singIn.value.trim() || name.replace(/s$/i, "");
            const property = propIn.value.trim() || (0, text_1.slug)(name);
            err.setText("");
            if (name.length < 2)
                return void err.setText("Give the table a name.");
            if (store.typeList().some((x) => x.id !== t?.id && x.name.toLowerCase() === name.toLowerCase()))
                return void err.setText("A table with this name already exists.");
            if (!/^[\p{L}\p{N}_-]+$/u.test(property))
                return void err.setText("Use letters, numbers, - or _ for the property.");
            if (store.typeList().some((x) => x.id !== t?.id && x.property === property))
                return void err.setText(`“${property}” is already used by another table.`);
            const patch = { name, singular, display: draft.display, color: draft.color, property, firstNames: draft.display === "badge" && draft.firstNames };
            if (t)
                store.updateType(t.id, patch);
            const res = t ? store.type(t.id) : store.addType(patch);
            this.close();
            this.onDone?.(res);
        });
        window.setTimeout(() => nameIn.focus(), 0);
    }
    onClose() {
        this.contentEl.empty();
    }
}
exports.TypeModal = TypeModal;
const FIELD_TYPES = [
    { id: "text", label: "Text" },
    { id: "select", label: "Choice" },
    { id: "ref", label: "Link to another table" },
    { id: "url", label: "Link (URL)" },
];
/** Add or edit a column. */
class FieldModal extends obsidian_1.Modal {
    constructor(app, plugin, typeId, existing) {
        super(app);
        this.plugin = plugin;
        this.typeId = typeId;
        this.existing = existing;
    }
    onOpen() {
        const store = this.plugin.store;
        const t = store.type(this.typeId);
        if (!t)
            return this.close();
        const f = this.existing;
        this.modalEl.addClass("sl-modal", "sl-field-modal");
        this.titleEl.setText(f ? `Column “${f.label}”` : `New column in ${t.name}`);
        const c = this.contentEl;
        const label = control(field(c, "Name"), "input", { type: "text", maxlength: "40", placeholder: "e.g. Phone" });
        label.value = f?.label ?? "";
        const kind = control(field(c, "Type"), "select", {}, "dropdown");
        FIELD_TYPES.forEach((x) => kind.createEl("option", { text: x.label, value: x.id }));
        kind.value = f?.type ?? "text";
        kind.disabled = !!f;
        const optSlot = field(c, "Choices", "One per line.");
        const opts = control(optSlot, "textarea", { rows: "4" });
        opts.value = (f?.options ?? []).join("\n");
        const refSlot = field(c, "Linked table");
        const ref = control(refSlot, "select", {}, "dropdown");
        store.typeList().forEach((x) => ref.createEl("option", { text: x.name, value: x.id }));
        ref.value = f?.ref ?? store.typeList().find((x) => x.id !== this.typeId)?.id ?? this.typeId;
        ref.disabled = !!f;
        const multiRow = c.createDiv({ cls: "sl-form-row sl-form-check" });
        const multi = multiRow.createEl("input", { attr: { type: "checkbox", id: "sl-multi" } });
        multiRow.createEl("label", { text: "Allow several", attr: { for: "sl-multi" } });
        multi.checked = !!f?.multi;
        const implyRow = c.createDiv({ cls: "sl-form-row sl-form-check" });
        const imply = implyRow.createEl("input", { attr: { type: "checkbox", id: "sl-imply" } });
        const implyLab = implyRow.createEl("label", { attr: { for: "sl-imply" } });
        imply.checked = !!f?.imply;
        const err = c.createDiv({ cls: "sl-err", attr: { role: "alert" } });
        const sync = () => {
            optSlot.parentElement.toggle(kind.value === "select");
            refSlot.parentElement.toggle(kind.value === "ref");
            multiRow.toggle(kind.value === "ref");
            implyRow.toggle(kind.value === "ref");
            implyLab.setText(`Notes that mention a ${t.singular.toLowerCase()} are also linked to its ${(label.value || "linked item").toLowerCase()}`);
        };
        kind.addEventListener("change", sync);
        label.addEventListener("input", sync);
        sync();
        const foot = c.createDiv({ cls: "sl-modal-footer" });
        if (f) {
            const del = foot.createEl("button", { text: "Delete column", cls: "mod-warning sl-left" });
            del.addEventListener("click", () => {
                new modals_1.ConfirmModal(this.app, `Delete “${f.label}”?`, `The ${f.label.toLowerCase()} of every ${t.singular.toLowerCase()} is removed.`, "Delete", () => {
                    store.removeField(this.typeId, f.id);
                    this.close();
                }, true).open();
            });
        }
        foot.createEl("button", { text: "Cancel" }).addEventListener("click", () => this.close());
        const ok = foot.createEl("button", { text: f ? "Save" : "Add column", cls: "mod-cta" });
        ok.addEventListener("click", () => {
            const name = label.value.trim();
            err.setText("");
            if (!name)
                return void err.setText("Give the column a name.");
            if (["name", "aliases", "also known as"].includes(name.toLowerCase()) || t.fields.some((x) => x.id !== f?.id && x.label.toLowerCase() === name.toLowerCase()))
                return void err.setText("This table already has a column with that name.");
            const options = opts.value.split(/\r?\n|,/).map((x) => x.trim()).filter(Boolean);
            if (kind.value === "select" && !options.length)
                return void err.setText("Add at least one choice.");
            const patch = { label: name, type: kind.value };
            if (kind.value === "select")
                patch.options = [...new Set(options)];
            if (kind.value === "ref")
                Object.assign(patch, { ref: ref.value, multi: multi.checked, imply: imply.checked });
            if (f)
                store.updateField(this.typeId, f.id, patch);
            else
                store.addField(this.typeId, patch);
            this.close();
        });
        window.setTimeout(() => label.focus(), 0);
    }
    onClose() {
        this.contentEl.empty();
    }
}
exports.FieldModal = FieldModal;
};
__defs["types"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
};
__defs["ui"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.Popover = void 0;
exports.renderChip = renderChip;
exports.chip = chip;
exports.itemVisual = itemVisual;
exports.iconButton = iconButton;
exports.textButton = textButton;
exports.buildItemCard = buildItemCard;
exports.attachItemCard = attachItemCard;
const obsidian_1 = require("obsidian");
const avatar_1 = require("./avatar");
const items_1 = require("./items");
const text_1 = require("./text");
const icons_1 = require("./icons");
/** Inline chip: avatar badge, colored tag, or monogram — depending on the item's type. */
function renderChip(store, host, item, label) {
    const t = store.typeOf(item);
    host.addClass("sl-chip", `sl-chip-${t.display}`);
    host.setAttr("data-sl-item", item.id);
    const color = store.color(item);
    if (t.display === "badge")
        (0, avatar_1.avatarDot)(host, item.seed || item.name);
    else if (t.display === "tag")
        (0, icons_1.iconEl)(host, store.icon(item), "sl-chip-ic").setCssProps({ "--sl-c": color });
    else {
        const s = store.short(item);
        host.createSpan({ cls: `sl-chip-mono is-${s.length}`, text: s }).setCssProps({ background: color });
    }
    host.createSpan({ cls: "sl-chip-label", text: label || store.label(item) });
    return host;
}
function chip(store, parent, item, label) {
    return renderChip(store, parent.createSpan(), item, label);
}
/** Big visual for an item: avatar, tag tile or monogram tile. */
function itemVisual(store, host, item, size) {
    const t = store.typeOf(item);
    if (t.display === "badge")
        return (0, avatar_1.avatarEl)(host, item.seed || item.name, size, undefined, "sl-av sl-av-lg");
    if (t.display === "tag") {
        const tile = host.createDiv({ cls: "sl-tile sl-tile-tag" });
        tile.setCssProps({ "--sl-tile": store.color(item), width: `${size}px`, height: `${size}px` });
        (0, icons_1.iconEl)(tile, store.icon(item), "sl-tile-ic").setCssProps({ width: `${Math.round(size * 0.56)}px`, height: `${Math.round(size * 0.56)}px` });
        return tile;
    }
    const s = store.short(item);
    const tile = host.createDiv({ cls: "sl-tile sl-tile-monogram", text: s });
    tile.setCssProps({ "--sl-tile": store.color(item), width: `${size}px`, height: `${size}px`, "font-size": `${Math.round(size * (s.length >= 3 ? 0.27 : 0.32))}px` });
    return tile;
}
function iconButton(host, icon, label, run, cls = "") {
    const b = host.createEl("button", { cls: `sl-btn sl-icon-btn ${cls}`.trim(), attr: { "aria-label": label, title: label, type: "button" } });
    (0, obsidian_1.setIcon)(b.createSpan({ cls: "sl-btn-icon" }), icon);
    b.addEventListener("click", (e) => {
        e.preventDefault();
        run(e);
    });
    return b;
}
function textButton(host, text, run, cls = "") {
    const b = host.createEl("button", { cls: `sl-btn ${cls}`.trim(), text, attr: { type: "button" } });
    b.addEventListener("click", (e) => {
        e.preventDefault();
        run(e);
    });
    return b;
}
/** Floating card (Figma-style) anchored to a rectangle. One at a time. Keyboard: ← → move, Enter activates, Esc closes. */
class Popover {
    constructor() {
        this.el = null;
        this.cleanup = [];
        this.hoverTimer = null;
        this.onClose = null;
        this.anchorKey = null;
    }
    get isOpen() {
        return !!this.el;
    }
    open(rect, build, key, opts = {}) {
        this.close();
        const doc = activeDocument;
        const el = doc.body.createDiv({ cls: `sl-pop${opts.hover ? " is-hover" : ""}`, attr: { role: opts.hover ? "tooltip" : "dialog", "aria-modal": "false", "aria-label": opts.label ?? "Strata Links" } });
        this.el = el;
        this.anchorKey = key;
        this.onClose = opts.onClose ?? null;
        build(el);
        const why = el.querySelector(".sl-why");
        if (why) {
            why.id = `sl-why-${Date.now()}`;
            el.setAttr("aria-describedby", why.id);
        }
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        const vw = doc.documentElement.clientWidth;
        const vh = doc.documentElement.clientHeight;
        const left = Math.min(Math.max(8, rect.left), Math.max(8, vw - w - 8));
        let top = rect.bottom + 6;
        if (top + h > vh - 8)
            top = Math.max(8, rect.top - h - 6);
        el.setCssStyles({ left: `${left}px`, top: `${top}px` });
        const onKey = (e) => {
            if (e.key === "Escape") {
                e.preventDefault();
                e.stopPropagation();
                this.close();
                return;
            }
            if (["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key) && el.contains(doc.activeElement)) {
                const active = doc.activeElement;
                if (active.tagName === "SELECT" || active.tagName === "INPUT")
                    return;
                const items = Array.from(el.querySelectorAll("button:not([disabled]), select"));
                const i = items.indexOf(active);
                if (i < 0)
                    return;
                e.preventDefault();
                const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
                items[(i + d + items.length) % items.length].focus();
            }
        };
        const onDown = (e) => !el.contains(e.target) && this.close();
        doc.addEventListener("keydown", onKey, true);
        window.setTimeout(() => doc.addEventListener("mousedown", onDown, true), 0);
        this.cleanup.push(() => doc.removeEventListener("keydown", onKey, true), () => doc.removeEventListener("mousedown", onDown, true));
        if (opts.hover) {
            el.addEventListener("mouseenter", () => this.cancelHoverClose());
            el.addEventListener("mouseleave", () => this.scheduleHoverClose());
        }
        else if (opts.focus !== false) {
            const first = el.querySelector("button.mod-cta:not([disabled])") ?? el.querySelector("button:not([disabled]), select, input");
            first?.focus();
        }
    }
    scheduleHoverClose(ms = 250) {
        this.cancelHoverClose();
        if (this.el?.hasClass("is-hover"))
            this.hoverTimer = window.setTimeout(() => this.close(), ms);
    }
    cancelHoverClose() {
        if (this.hoverTimer !== null)
            window.clearTimeout(this.hoverTimer);
        this.hoverTimer = null;
    }
    close() {
        this.cancelHoverClose();
        this.cleanup.forEach((f) => f());
        this.cleanup = [];
        const was = !!this.el;
        this.el?.remove();
        this.el = null;
        this.anchorKey = null;
        const cb = this.onClose;
        this.onClose = null;
        if (was && cb)
            cb();
    }
}
exports.Popover = Popover;
/** Card for an item: visual, type, key fields, the notes it's linked to. */
function buildItemCard(plugin, el, item, actions) {
    const store = plugin.store;
    const t = store.typeOf(item);
    const head = el.createDiv({ cls: "sl-pop-head" });
    itemVisual(store, head, item, 40);
    const title = head.createDiv({ cls: "sl-pop-title" });
    title.createDiv({ cls: "sl-pop-name", text: item.name });
    const firstText = t.fields.find((f) => (f.type === "text" || f.type === "select") && (0, items_1.values)(item, f.id).length);
    title.createDiv({ cls: "sl-muted sl-small", text: [firstText ? (0, items_1.values)(item, firstText.id).join(", ") : "", t.singular].filter(Boolean).join(" · ") });
    const rows = el.createDiv({ cls: "sl-pop-rows" });
    for (const f of t.fields) {
        if (f.type !== "ref")
            continue;
        const refs = store.refs(item, f);
        if (!refs.length)
            continue;
        const r = rows.createDiv({ cls: "sl-pop-row sl-wrap" });
        r.createSpan({ cls: "sl-muted sl-small sl-pop-k", text: f.label });
        refs.slice(0, 6).forEach((x) => chip(store, r, x));
    }
    for (const f of t.fields) {
        if (f.type === "ref" || f === firstText)
            continue;
        const v = (0, items_1.values)(item, f.id).join(", ");
        if (!v)
            continue;
        const r = rows.createDiv({ cls: "sl-pop-row" });
        r.createSpan({ cls: "sl-muted sl-small sl-pop-k", text: f.label });
        r.createSpan({ cls: "sl-small", text: v });
    }
    const notes = plugin.linker.mentionsOf(item);
    el.createDiv({ cls: "sl-muted sl-small sl-pop-meta", text: notes.length ? `Linked in ${(0, text_1.plural)(notes.length, "note")} · last: ${notes[0].basename}` : "Not linked in any note yet" });
    if (actions)
        actions(el.createDiv({ cls: "sl-pop-foot" }));
}
/** Hover shows the item card; click shows it with actions. */
function attachItemCard(plugin, el, item, actions) {
    el.addEventListener("mouseenter", () => plugin.hoverItem(el, item));
    el.addEventListener("mouseleave", () => plugin.popover.scheduleHoverClose());
    el.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        plugin.popover.open(el.getBoundingClientRect(), (pop) => buildItemCard(plugin, pop, item, (foot) => {
            actions?.(foot);
            textButton(foot, "Show in graph", () => {
                plugin.popover.close();
                void plugin.openGraph(`i:${item.id}`);
            }, "is-ghost");
            textButton(foot, `Open in ${plugin.store.typeOf(item).name}`, () => {
                plugin.popover.close();
                void plugin.revealItem(item.id);
            }, "mod-cta");
        }), `card:${item.id}`, { label: item.name });
    });
}
};
__defs["decide"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.DecideView = exports.DECIDE_VIEW = void 0;
/*
 * Names to decide (4.5.0): every underlined name of the current note in one side panel.
 * Follows the note you open; click a name's context to jump to it in the note.
 */
const obsidian_1 = require("obsidian");
const text_1 = require("./text");
const ui_1 = require("./ui");
exports.DECIDE_VIEW = "strata-links-decide";
const KIND = { suggest: "Likely", choose: "Which one?", new: "Not in your tables" };

class DecideView extends obsidian_1.ItemView {
    constructor(leaf, plugin) {
        super(leaf);
        this.plugin = plugin;
        this.md = null;
        this.timer = null;
    }
    getViewType() { return exports.DECIDE_VIEW; }
    getDisplayText() { return "Names to decide"; }
    getIcon() { return "list-checks"; }

    async onOpen() {
        this.contentEl.addClass("sl-view", "sl-decide2");
        this.md = this.findMarkdown();
        this.registerEvent(this.app.workspace.on("active-leaf-change", (leaf) => {
            if (leaf && leaf.view instanceof obsidian_1.MarkdownView && leaf.view !== this.md) {
                this.md = leaf.view;
                this.render();
            }
        }));
        this.registerEvent(this.app.workspace.on("editor-change", (_ed, info) => {
            if (this.md && info && info.file && this.md.file && info.file.path === this.md.file.path) this.soon(500);
        }));
        this.off = this.plugin.onChange(() => this.soon(100));
        this.render();
    }

    async onClose() {
        this.off?.();
        if (this.timer) window.clearTimeout(this.timer);
    }

    findMarkdown() {
        const active = this.app.workspace.getActiveViewOfType(obsidian_1.MarkdownView);
        if (active) return active;
        const recent = this.app.workspace.getMostRecentLeaf?.();
        if (recent && recent.view instanceof obsidian_1.MarkdownView) return recent.view;
        const any = this.app.workspace.getLeavesOfType("markdown")[0];
        return any ? any.view : null;
    }

    soon(ms) {
        if (this.timer) window.clearTimeout(this.timer);
        this.timer = window.setTimeout(() => {
            this.timer = null;
            this.render();
        }, ms);
    }

    /** Text and frontmatter offset of the note, from the editor when open (so it is always current). */
    read() {
        const v = this.md;
        if (!v || !v.file || !v.containerEl.isConnected) return null;
        const full = v.editor ? v.editor.getValue() : "";
        const { frontmatter, body } = (0, text_1.splitFrontmatter)(full);
        return { file: v.file, body, offset: frontmatter.length };
    }

    render() {
        const p = this.plugin;
        const el = this.contentEl;
        const scroll = el.scrollTop;
        el.empty();
        if (!this.md || !this.md.containerEl.isConnected) this.md = this.findMarkdown();
        const n = this.read();
        const head = el.createDiv({ cls: "sl-dp-head" });
        if (!n) {
            head.createDiv({ cls: "sl-dp-title", text: "Names to decide" });
            el.createDiv({ cls: "sl-empty sl-small", text: "Open a note to see the names Strata Links wants you to check." });
            return;
        }
        if (!p.inScope(n.file)) {
            head.createDiv({ cls: "sl-dp-title", text: n.file.basename });
            el.createDiv({ cls: "sl-empty sl-small", text: "This note is excluded from Strata Links (Settings → Skip these folders, or strata-links: false)." });
            return;
        }
        const a = p.linker.analyze(n.file.path, n.body);
        const pending = a.mentions.filter((m) => m.state !== "item").sort((x, y) => x.start - y.start);
        head.createDiv({ cls: "sl-dp-title", text: n.file.basename });
        head.createDiv({ cls: "sl-muted sl-small", text: pending.length ? `${(0, text_1.plural)(pending.length, "name")} to decide · ${(0, text_1.plural)(a.items.length, "item")} linked` : `${(0, text_1.plural)(a.items.length, "item")} linked` });
        const sugg = pending.filter((m) => m.state === "suggest" && m.target);
        if (sugg.length > 1) {
            const all = head.createDiv({ cls: "sl-dp-all" });
            (0, ui_1.textButton)(all, `Link all ${sugg.length} likely`, () => {
                sugg.forEach((m) => p.linker.resolve(n.file.path, m.key, m.target));
                this.done(`Linked ${(0, text_1.plural)(sugg.length, "name")}.`);
            }, "mod-cta");
        }
        if (!pending.length) {
            const ok = el.createDiv({ cls: "sl-dp-ok" });
            (0, obsidian_1.setIcon)(ok.createSpan({ cls: "sl-dp-okic" }), "check-circle-2");
            ok.createSpan({ text: "Nothing to decide in this note." });
            return;
        }
        const list = el.createDiv({ cls: "sl-dp-list", attr: { role: "list" } });
        for (const m of pending) this.card(list, n, m);
        el.scrollTop = scroll;
    }

    card(list, n, m) {
        const p = this.plugin;
        const store = p.store;
        const c = list.createDiv({ cls: `sl-dp-card is-${m.state}`, attr: { role: "listitem" } });
        const top = c.createDiv({ cls: "sl-dp-top" });
        top.createSpan({ cls: "sl-dp-name", text: m.text });
        top.createSpan({ cls: `sl-dp-kind is-${m.state}`, text: KIND[m.state] || "" });
        if (m.occ && m.occ.length > 1) top.createSpan({ cls: "sl-muted sl-small", text: `×${m.occ.length}` });
        // Context: the sentence around the first occurrence, name highlighted. Click to jump there.
        const s = Math.max(0, m.start - 48), e = Math.min(n.body.length, m.end + 48);
        const ctx = c.createEl("button", { cls: "sl-dp-ctx", attr: { type: "button", title: "Show in the note" } });
        ctx.appendText((s > 0 ? "…" : "") + n.body.slice(s, m.start).replace(/\s+/g, " ").replace(/^\S*\s/, s > 0 ? "" : "$&"));
        ctx.createEl("mark", { text: n.body.slice(m.start, m.end) });
        ctx.appendText(n.body.slice(m.end, e).replace(/\s+/g, " ") + (e < n.body.length ? "…" : ""));
        ctx.addEventListener("click", () => this.jump(n, m));
        if (m.why) c.createDiv({ cls: "sl-muted sl-small sl-dp-why", text: m.why });
        const acts = c.createDiv({ cls: "sl-dp-acts" });
        const key = m.key;
        const path = n.file.path;
        const not = (label) => (0, ui_1.textButton)(acts, label, () => {
            const was = p.state.resolved[path]?.[key];
            p.linker.reject(path, key);
            this.done(`“${m.text}” won't be linked in this note.`, () => {
                p.linker.unreject(path, key);
                if (was) p.linker.resolve(path, key, was);
            });
        }, "is-ghost");
        if (m.state === "suggest" && m.target) {
            const it = store.get(m.target);
            if (it) {
                const row = c.insertBefore(createDiv({ cls: "sl-dp-target" }), acts);
                row.createSpan({ cls: "sl-muted sl-small", text: "is" });
                (0, ui_1.chip)(store, row, it, it.name);
                row.createSpan({ cls: "sl-muted sl-small", text: "?" });
            }
            (0, ui_1.textButton)(acts, "Link", () => {
                p.linker.resolve(path, key, m.target);
                this.done();
            }, "mod-cta");
            if (m.options && m.options.length > 1)
                (0, ui_1.textButton)(acts, "Someone else…", () => this.choose(c, n, m), "is-ghost");
            not("Not this");
        }
        else if (m.state === "choose" && m.options) {
            const opts = c.insertBefore(createDiv({ cls: "sl-dp-opts" }), acts);
            for (const o of m.options) {
                const it = store.get(o);
                if (!it) continue;
                const b = opts.createEl("button", { cls: "sl-dp-opt", attr: { type: "button" } });
                (0, ui_1.chip)(store, b, it, it.name);
                const t = store.typeOf(it);
                const meta = t.fields.filter((f) => f.type !== "ref").map((f) => String(it.values[f.id] ?? "")).filter(Boolean)[0];
                if (meta) b.createSpan({ cls: "sl-muted sl-small", text: meta });
                b.addEventListener("click", () => {
                    p.linker.resolve(path, key, o);
                    this.done();
                });
            }
            not("Neither");
        }
        else {
            const types = store.typeList();
            const t = store.type(m.newType) || types[0];
            if (t)
                (0, ui_1.textButton)(acts, `Add to ${t.name}`, () => {
                    try {
                        const it = p.linker.createFromMention(path, t.id, m.text);
                        this.done(`Added “${it.name}” to ${t.name}.`);
                    }
                    catch (err) {
                        p.notify(err.message);
                    }
                }, "mod-cta");
            const other = acts.createEl("select", { cls: "dropdown sl-dp-other", attr: { "aria-label": `Add ${m.text} to another table` } });
            other.createEl("option", { text: "Other table…", value: "" });
            types.filter((x) => x !== t).forEach((x) => other.createEl("option", { text: x.name, value: x.id }));
            other.addEventListener("change", () => {
                if (!other.value) return;
                try {
                    const it = p.linker.createFromMention(path, other.value, m.text);
                    this.done(`Added “${it.name}” to ${store.type(other.value).name}.`);
                }
                catch (err) {
                    p.notify(err.message);
                }
            });
            not("Ignore");
        }
    }

    /** “Someone else…”: turn a suggestion card into a choice between every item with that name. */
    choose(card, n, m) {
        card.empty();
        card.removeClass("is-suggest");
        card.addClass("is-choose");
        const list = card.parentElement;
        const tmp = createDiv();
        this.card(tmp, n, { ...m, state: "choose" });
        list.replaceChild(tmp.firstChild, card);
    }

    jump(n, m) {
        const v = this.md;
        if (!v || !v.editor) return;
        const ed = v.editor;
        const from = ed.offsetToPos(n.offset + m.start);
        const to = ed.offsetToPos(n.offset + m.end);
        this.app.workspace.setActiveLeaf(v.leaf, { focus: true });
        ed.setSelection(from, to);
        ed.scrollIntoView({ from, to }, true);
    }

    done(msg, undo) {
        const p = this.plugin;
        p.saveSoon();
        p.refreshEditors();
        p.emit();
        this.render();
        if (msg) {
            if (undo) p.toast("check", msg, [{ label: "Undo", cta: true, run: () => { undo(); p.saveSoon(); p.refreshEditors(); p.emit(); } }]);
            else p.notify(msg);
        }
    }
}
exports.DecideView = DecideView;
};
__defs["home"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.HomeView = exports.HOME_VIEW = void 0;
/*
 * Strata Links home (4.5.0): one tab, one ribbon icon. Items · Graph · Review live here as tabs.
 * Each tab is the existing view, embedded: created on first use, kept alive while you switch.
 */
const obsidian_1 = require("obsidian");
const itemsview_1 = require("./itemsview");
const graph_1 = require("./graph");
const enhance_1 = require("./enhance");
exports.HOME_VIEW = "strata-links-home";
const TABS = [
    { id: "items", label: "Items", icon: "table-2", make: (leaf, p) => new itemsview_1.ItemsView(leaf, p) },
    { id: "graph", label: "Graph", icon: "waypoints", make: (leaf, p) => new graph_1.GraphView(leaf, p) },
    { id: "review", label: "Review", icon: "list-checks", make: (leaf, p) => new enhance_1.EnhanceView(leaf, p) },
];

class HomeView extends obsidian_1.ItemView {
    constructor(leaf, plugin) {
        super(leaf);
        this.plugin = plugin;
        this.children = {};
        this.panes = {};
        this.strays = [];
        this.tab = TABS.some((t) => t.id === plugin.settings.homeTab) ? plugin.settings.homeTab : "items";
    }
    getViewType() { return exports.HOME_VIEW; }
    getDisplayText() { return "Strata Links"; }
    getIcon() { return "link-2"; }

    async onOpen() {
        this.build();
        window.requestAnimationFrame(() => this.heal());
        // Same self-repair as the graph: if anything detaches this view from its tab, put it back.
        this.registerEvent(this.app.workspace.on("layout-change", () => this.heal()));
        this.registerInterval(window.setInterval(() => this.heal(), 1500));
        this.off = this.plugin.onChange(() => this.drawCounts());
    }

    async onClose() {
        this.off?.();
        for (const v of Object.values(this.children)) {
            try { await v.onClose(); } catch (e) { console.error("[strata-links] home: close", e); }
        }
    }

    onResize() {
        this.children[this.tab]?.onResize?.();
    }

    heal() {
        for (const f of this.strays) if (f && f.isConnected) f.remove();
        const lc = this.leaf && this.leaf.containerEl;
        if (lc && lc.isConnected && !lc.contains(this.containerEl)) {
            lc.appendChild(this.containerEl);
            console.log("[strata-links] home re-attached to its tab");
            this.children[this.tab]?.onResize?.();
        }
        else if (this.containerEl.isConnected && !this.contentEl.querySelector(".sl-home")) this.build();
    }

    build() {
        const el = this.contentEl;
        el.empty();
        el.addClass("sl-home-host");
        this.children = {};
        this.panes = {};
        const root = el.createDiv({ cls: "sl-home" });
        const bar = root.createDiv({ cls: "sl-home-bar" });
        const brand = bar.createDiv({ cls: "sl-home-brand" });
        (0, obsidian_1.setIcon)(brand.createSpan({ cls: "sl-home-logo" }), "link-2");
        brand.createSpan({ text: "Strata Links" });
        const tabs = bar.createDiv({ cls: "sl-home-tabs", attr: { role: "tablist", "aria-label": "Strata Links" } });
        this.tabBtns = {};
        for (const t of TABS) {
            const b = tabs.createEl("button", { cls: "sl-home-tab", attr: { type: "button", role: "tab", id: `sl-home-tab-${t.id}`, "aria-controls": `sl-home-pane-${t.id}` } });
            (0, obsidian_1.setIcon)(b.createSpan({ cls: "sl-home-tic" }), t.icon);
            b.createSpan({ text: t.label });
            b.createSpan({ cls: "sl-home-count" });
            b.addEventListener("click", () => this.show(t.id));
            b.addEventListener("keydown", (e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                e.preventDefault();
                const i = TABS.findIndex((x) => x.id === t.id);
                const next = TABS[(i + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length];
                this.show(next.id);
                this.tabBtns[next.id].focus();
            });
            this.tabBtns[t.id] = b;
        }
        const tools = bar.createDiv({ cls: "sl-home-tools" });
        const tool = (icon, label, run) => {
            const b = tools.createEl("button", { cls: "sl-home-tool", attr: { type: "button", "aria-label": label, title: label } });
            (0, obsidian_1.setIcon)(b, icon);
            b.addEventListener("click", run);
        };
        tool("rocket", "Welcome & setup", () => this.plugin.openSetup());
        tool("settings", "Strata Links settings", () => this.plugin.openSettings());
        this.body = root.createDiv({ cls: "sl-home-body" });
        this.show(this.tab);
        this.drawCounts();
    }

    /** Shows a tab; creates its view the first time. Returns the embedded view. */
    show(id) {
        const t = TABS.find((x) => x.id === id) || TABS[0];
        this.tab = t.id;
        if (this.plugin.settings.homeTab !== t.id) {
            this.plugin.settings.homeTab = t.id;
            this.plugin.saveSoon();
        }
        for (const x of TABS) {
            this.tabBtns[x.id].setAttr("aria-selected", String(x.id === t.id));
            this.tabBtns[x.id].setAttr("tabindex", x.id === t.id ? "0" : "-1");
            this.panes[x.id]?.toggle(x.id === t.id);
        }
        let v = this.children[t.id];
        if (!v) {
            const pane = this.body.createDiv({ cls: `sl-home-pane sl-home-${t.id}`, attr: { role: "tabpanel", id: `sl-home-pane-${t.id}`, "aria-labelledby": `sl-home-tab-${t.id}` } });
            this.panes[t.id] = pane;
            try {
                v = t.make(this.leaf, this.plugin);
                // The view was built with its own tab frame (header + content). Obsidian can attach that frame
                // to this tab — it showed as an empty white block above the page. Drop it: the pane is its frame.
                const frame = v.containerEl;
                if (frame && frame !== pane) frame.remove();
                this.strays.push(frame);
                v.embedded = true;
                v.containerEl = pane;
                v.contentEl = pane;
                this.addChild(v);
                this.children[t.id] = v;
                const r = v.onOpen();
                if (r && r.catch) r.catch((e) => this.fail(pane, t, e));
            }
            catch (e) {
                this.fail(pane, t, e);
            }
        }
        else window.requestAnimationFrame(() => v.onResize?.());
        return this.children[t.id];
    }

    fail(pane, t, e) {
        console.error(`[strata-links] home: ${t.id}`, e);
        pane.empty();
        const box = pane.createDiv({ cls: "sl-empty" });
        box.createDiv({ cls: "sl-sec-title", text: `${t.label} could not be shown` });
        box.createDiv({ cls: "sl-muted sl-small", text: (e && e.message) || String(e) });
    }

    /** Small counts on the tabs: items, and notes with names to decide (from the last review scan). */
    drawCounts() {
        if (!this.tabBtns) return;
        const n = this.plugin.store.items.size;
        this.tabBtns.items.querySelector(".sl-home-count").setText(n ? String(n) : "");
        const r = this.plugin.reviewCount;
        this.tabBtns.review.querySelector(".sl-home-count").setText(r ? String(r) : "");
    }
}
exports.HomeView = HomeView;
};
__defs["merge"] = function(module, exports, require){
Object.defineProperty(exports, "__esModule", { value: true });
exports.DuplicatesModal = exports.MergeModal = void 0;
/* Merge duplicate items (4.5.0): one item survives, the other's name becomes an alias, notes are updated. */
const obsidian_1 = require("obsidian");
const text_1 = require("./text");
const ui_1 = require("./ui");

/** Merge one item into another of the same table, with a clear preview of what happens. */
class MergeModal extends obsidian_1.Modal {
    constructor(app, plugin, sourceId, targetId, onDone) {
        super(app);
        this.plugin = plugin;
        this.sourceId = sourceId;
        this.targetId = targetId || null;
        this.onDone = onDone;
    }
    onOpen() {
        this.modalEl.addClass("sl-modal", "sl-merge");
        this.titleEl.setText("Merge items");
        this.draw();
    }
    draw() {
        const store = this.plugin.store;
        const c = this.contentEl;
        c.empty();
        const src = store.get(this.sourceId);
        if (!src) return this.close();
        const type = store.typeOf(src);
        const dupes = store.duplicates().filter((d) => d.a.id === src.id || d.b.id === src.id).map((d) => (d.a.id === src.id ? d.b : d.a));
        const others = store.list(src.type).filter((x) => x.id !== src.id);
        if (!others.length) {
            c.createEl("p", { cls: "sl-confirm-body", text: `${src.name} is the only item in ${type.name}.` });
            return;
        }
        if (!this.targetId || !store.get(this.targetId)) this.targetId = (dupes[0] || others[0]).id;
        const tgt = store.get(this.targetId);
        const pair = c.createDiv({ cls: "sl-merge-pair" });
        const side = (label, it, role) => {
            const box = pair.createDiv({ cls: `sl-merge-side is-${role}` });
            box.createDiv({ cls: "sl-merge-k", text: label });
            (0, ui_1.chip)(store, box, it, it.name);
            const n = this.plugin.linker.mentionsOf(it).length;
            box.createDiv({ cls: "sl-muted sl-small", text: `Linked in ${(0, text_1.plural)(n, "note")}` });
        };
        side("Merge", src, "src");
        const mid = pair.createDiv({ cls: "sl-merge-arrow" });
        (0, obsidian_1.setIcon)(mid, "arrow-right");
        side("Into (kept)", tgt, "tgt");
        const swap = c.createEl("button", { cls: "sl-link-btn sl-merge-swap", text: "⇄ Keep the other one instead", attr: { type: "button" } });
        swap.addEventListener("click", () => {
            [this.sourceId, this.targetId] = [this.targetId, this.sourceId];
            this.draw();
        });
        const lab = c.createEl("label", { cls: "sl-field", text: "Keep" });
        const sel = lab.createEl("select", { cls: "dropdown" });
        const og1 = dupes.length ? sel.createEl("optgroup", { attr: { label: "Likely duplicates" } }) : sel;
        dupes.forEach((d) => og1.createEl("option", { text: d.name, value: d.id }));
        const rest = others.filter((x) => !dupes.includes(x));
        const og2 = dupes.length && rest.length ? sel.createEl("optgroup", { attr: { label: `All ${type.name.toLowerCase()}` } }) : sel;
        rest.forEach((x) => og2.createEl("option", { text: x.name, value: x.id }));
        sel.value = this.targetId;
        sel.addEventListener("change", () => {
            this.targetId = sel.value;
            this.draw();
        });
        const ul = c.createEl("ul", { cls: "sl-merge-what" });
        ul.createEl("li", { text: `“${src.name}”${src.aliases.length ? ` and its other names` : ""} become${src.aliases.length ? "" : "s"} an alias of ${tgt.name}, so the name still links in your notes.` });
        ul.createEl("li", { text: "Empty columns of the kept item are filled from the merged one; links from other items move over." });
        ul.createEl("li", { text: `Notes that list ${src.name} in their properties now list ${tgt.name}. The text of your notes is not changed.` });
        const err = c.createDiv({ cls: "sl-err", attr: { role: "alert" } });
        const foot = c.createDiv({ cls: "sl-modal-footer" });
        foot.createEl("button", { text: "Cancel" }).addEventListener("click", () => this.close());
        const ok = foot.createEl("button", { text: `Merge into ${tgt.name}`, cls: "mod-cta" });
        ok.addEventListener("click", async () => {
            ok.disabled = true;
            try {
                const n = await this.plugin.store.merge(this.sourceId, this.targetId);
                this.plugin.notify(`Merged “${src.name}” into ${tgt.name}${n ? ` · ${(0, text_1.plural)(n, "note")} updated` : ""}.`);
                this.close();
                this.onDone?.(this.targetId);
            }
            catch (e) {
                err.setText(e.message);
                ok.disabled = false;
            }
        });
    }
    onClose() {
        this.contentEl.empty();
    }
}
exports.MergeModal = MergeModal;

/** Every likely duplicate pair, each with “Keep this one” on both sides and “Not duplicates”. */
class DuplicatesModal extends obsidian_1.Modal {
    constructor(app, plugin, onChange) {
        super(app);
        this.plugin = plugin;
        this.onChange = onChange;
    }
    onOpen() {
        this.modalEl.addClass("sl-modal", "sl-dupes");
        this.titleEl.setText("Possible duplicates");
        this.draw();
    }
    draw() {
        const p = this.plugin;
        const store = p.store;
        const c = this.contentEl;
        c.empty();
        const pairs = store.duplicates();
        if (!pairs.length) {
            c.createEl("p", { cls: "sl-confirm-body", text: "✓ No likely duplicates in your tables." });
            return;
        }
        c.createEl("p", { cls: "sl-confirm-body", text: "Pick the item to keep. The other one is merged into it: its name becomes an alias and your notes are updated." });
        const list = c.createDiv({ cls: "sl-dupe-list" });
        for (const d of pairs.slice(0, 40)) {
            const row = list.createDiv({ cls: "sl-dupe-row" });
            const info = row.createDiv({ cls: "sl-dupe-info" });
            const chips = info.createDiv({ cls: "sl-dupe-chips" });
            (0, ui_1.chip)(store, chips, d.a, d.a.name);
            chips.createSpan({ cls: "sl-muted", text: "·" });
            (0, ui_1.chip)(store, chips, d.b, d.b.name);
            info.createDiv({ cls: "sl-muted sl-small", text: `${d.why} · ${store.typeOf(d.a).name}` });
            const acts = row.createDiv({ cls: "sl-dupe-acts" });
            const keep = (keepIt, dropIt) => {
                const b = acts.createEl("button", { text: `Keep ${keepIt.name}`, attr: { type: "button", title: `Merge ${dropIt.name} into ${keepIt.name}` } });
                b.addEventListener("click", async () => {
                    b.disabled = true;
                    try {
                        const n = await store.merge(dropIt.id, keepIt.id);
                        p.notify(`Merged “${dropIt.name}” into ${keepIt.name}${n ? ` · ${(0, text_1.plural)(n, "note")} updated` : ""}.`);
                    }
                    catch (e) {
                        p.notify(e.message);
                    }
                    this.onChange?.();
                    this.draw();
                });
            };
            keep(d.a, d.b);
            keep(d.b, d.a);
            const no = acts.createEl("button", { cls: "sl-link-btn", text: "Not duplicates", attr: { type: "button" } });
            no.addEventListener("click", () => {
                const s = p.settings;
                s.notDuplicates = [...new Set([...(s.notDuplicates || []), [d.a.id, d.b.id].sort().join("|")])];
                p.saveSoon();
                this.onChange?.();
                this.draw();
            });
        }
        if (pairs.length > 40) c.createDiv({ cls: "sl-muted sl-small", text: `+${pairs.length - 40} more after these.` });
    }
    onClose() {
        this.contentEl.empty();
    }
}
exports.DuplicatesModal = DuplicatesModal;
};
module.exports = __req("./main");
})();
