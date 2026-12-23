import { A as e, B as t, C as n, D as r, E as i, F as a, G as o, H as s, I as c, K as l, L as u, M as d, O as f, R as p, S as m, T as h, U as g, V as _, W as v, _ as y, b, c as x, d as S, f as C, g as w, h as T, k as E, l as D, m as O, p as ee, q as k, u as te, v as ne, w as A, x as j, y as re, z as M } from "./styles-DdRhgMYB.js";
// \0rolldown/runtime.js
var N = Object.defineProperty, P = (e, t) => {
	let n = {};
	for (var r in e) N(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || N(n, Symbol.toStringTag, { value: "Module" }), n;
}, F = [
	0,
	0,
	0,
	0
], I = /* @__PURE__ */ new Map(), L = 4096, R = /^rgba?\(\s*([-+\d.e]+%?)[\s,]+([-+\d.e]+%?)[\s,]+([-+\d.e]+%?)(?:\s*[,/]\s*([-+\d.e]+%?))?\s*\)$/i, z = /^#([\da-f]{3,8})$/i, B = /^color\(srgb\s+([-+\d.e]+%?)\s+([-+\d.e]+%?)\s+([-+\d.e]+%?)(?:\s*\/\s*([-+\d.e]+%?))?\s*\)$/i, V = (e) => e <= 0 ? 0 : e >= 1 ? 1 : e, H = (e) => e.endsWith("%") ? Number.parseFloat(e) / 100 : Number.parseFloat(e) / 255, ie = (e) => e === void 0 ? 1 : e.endsWith("%") ? Number.parseFloat(e) / 100 : Number.parseFloat(e);
function ae(e) {
	if (e.length !== 3 && e.length !== 4 && e.length !== 6 && e.length !== 8) return null;
	let t = e.length <= 4 ? [...e].map((e) => e + e).join("") : e, n = (e) => Number.parseInt(t.slice(e * 2, e * 2 + 2), 16) / 255;
	return [
		n(0),
		n(1),
		n(2),
		t.length === 8 ? n(3) : 1
	];
}
function oe(e) {
	return e.every(Number.isFinite) ? [
		V(e[0]),
		V(e[1]),
		V(e[2]),
		V(e[3])
	] : null;
}
function se(e) {
	if (e === "transparent" || e === "rgba(0, 0, 0, 0)") return F;
	let t = R.exec(e);
	if (t) return oe([
		H(t[1] ?? ""),
		H(t[2] ?? ""),
		H(t[3] ?? ""),
		ie(t[4])
	]);
	let n = z.exec(e);
	if (n) return ae(n[1] ?? "");
	let r = B.exec(e);
	if (r) return oe([
		ie(r[1]),
		ie(r[2]),
		ie(r[3]),
		ie(r[4])
	]);
}
var U;
function ce() {
	if (U !== void 0) return U;
	if (typeof OffscreenCanvas < "u") U = new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: !0 });
	else if (typeof document < "u") {
		let e = document.createElement("canvas");
		e.width = 1, e.height = 1, U = e.getContext("2d", { willReadFrequently: !0 });
	} else U = null;
	return U;
}
function le(e) {
	let t = ce();
	if (!t) return null;
	t.fillStyle = "#000", t.fillStyle = e;
	let n = t.fillStyle;
	if (t.fillStyle = "#fff", t.fillStyle = e, t.fillStyle !== n) return null;
	let r = typeof n == "string" ? se(n) : void 0;
	if (r !== void 0) return r;
	t.clearRect(0, 0, 1, 1), t.fillRect(0, 0, 1, 1);
	let [i = 0, a = 0, o = 0, s = 0] = t.getImageData(0, 0, 1, 1).data;
	return s === 0 ? F : [
		i / 255,
		a / 255,
		o / 255,
		s / 255
	];
}
function ue(e) {
	let t = e.trim(), n = I.get(t);
	if (n !== void 0) return n;
	let r = se(t), i = r === void 0 ? le(t) : r;
	return I.size >= L && I.clear(), I.set(t, i), i;
}
function de(e) {
	let t = (e) => Math.round(V(e) * 255);
	return `rgba(${t(e[0])}, ${t(e[1])}, ${t(e[2])}, ${V(e[3])})`;
}
function fe(e, t, n) {
	if (!e.includes("var(")) return e;
	let r = n ?? getComputedStyle(t), i = "", a = 0;
	for (; a < e.length;) {
		let n = e.indexOf("var(", a);
		if (n < 0) {
			i += e.slice(a);
			break;
		}
		i += e.slice(a, n);
		let o = 0, s = n + 3;
		for (; s < e.length; s += 1) if (e[s] === "(") o += 1;
		else if (e[s] === ")" && --o === 0) break;
		let c = e.slice(n + 4, s), l = c.indexOf(","), u = (l < 0 ? c : c.slice(0, l)).trim(), d = r.getPropertyValue(u).trim();
		i += d || (l < 0 ? "" : fe(c.slice(l + 1).trim(), t, r)), a = s + 1;
	}
	return i;
}
function pe(e, t, n) {
	return ue(fe(e, t, n));
}
// src/core/adapt.ts
var W = [
	"luma",
	"contrast",
	"bright",
	"detail"
];
function me(e) {
	if (!e || e[3] < .45) return null;
	let t = .2126 * e[0] + .7152 * e[1] + .0722 * e[2];
	return t < .52 ? "dark" : t > .78 ? "light" : null;
}
var he = {
	light: [.34, .48],
	dark: [.46, .63]
}, G = .35, K = .25, ge = 1.5, _e = .5, ve = .29, ye = .55, be = .06, xe = 1, Se = 88;
function Ce(e) {
	return {
		target: null,
		heard: null,
		shown: null,
		tone: e,
		mix: +(e === "dark"),
		labels: +(e === "dark"),
		pending: null,
		pendingFor: 0
	};
}
function we(e, t, n) {
	return !n && Math.min(e, t) <= Se;
}
function Te(e) {
	return {
		luma: e.luma,
		contrast: e.contrast,
		bright: e.bright,
		detail: e.detail
	};
}
function Ee(e, t, n) {
	if (e.tintTone) return e.tintTone;
	if (!t) return e.kind === "clear" ? De(e.appearance, null) : e.appearance;
	if (e.kind === "clear") return De(n, t);
	if (!e.flips) return e.appearance;
	let [r, i] = he[e.appearance];
	return t.luma > i ? "light" : t.luma < r ? "dark" : n;
}
function De(e, t) {
	if (!t) return e;
	let n = t.luma > .7 && t.contrast < .22, r = t.luma < .6 || t.contrast > .32;
	return e === "light" ? r ? "dark" : "light" : n ? "light" : "dark";
}
function Oe(e, t, n, r) {
	if (!n || Ee(e, r, t) !== Ee(e, n, t)) return !0;
	if (e.kind === "clear") {
		let e = Ne(n), t = Ne(r);
		return Math.abs(t.dim - e.dim) >= be || Math.abs(t.frost - e.frost) >= xe;
	}
	return W.some((e) => Math.abs(r[e] - n[e]) > ke);
}
var ke = .03, q = .45;
function Ae(e, t, n) {
	let r = t.kind === "clear" ? q : 1;
	if (!e.heard || r >= 1) return {
		...e,
		heard: n
	};
	let i = e.heard, a = { ...i };
	for (let e of W) a[e] = i[e] + (n[e] - i[e]) * r;
	return {
		...e,
		heard: a
	};
}
function je(e, t, n) {
	return Oe(t, e.tone, e.target, n) ? {
		state: {
			...e,
			target: n
		},
		changed: !0
	} : {
		state: e,
		changed: !1
	};
}
function Me(e) {
	let t = 0, n = {
		luma: 0,
		contrast: 0,
		bright: 0,
		detail: 0
	};
	for (let { levels: r, weight: i } of e) if (i > 0) {
		t += i;
		for (let e of W) n[e] += r[e] * i;
	}
	if (t <= 0) return null;
	for (let e of W) n[e] /= t;
	return n;
}
var J = (e) => ze(.1, .4, e.detail);
function Ne(e) {
	let t = J(e);
	return {
		dim: G * ze(.3, .75, Math.max(e.luma, 2 * e.bright)) + K * t * ze(.03, .2, e.bright),
		frost: 3 * t
	};
}
function Pe(e, t, n, r) {
	let i = Math.max(0, Math.min(n, .1)), a = e.target, o = e.shown, s = !1;
	if (a) {
		if (!o || r) o = a;
		else {
			let e = 1 - Math.exp(-i / (t.kind === "clear" ? ye : ve)), n = o, r = { ...n };
			for (let t of W) r[t] = n[t] + (a[t] - n[t]) * e;
			W.some((e) => Math.abs(r[e] - a[e]) > .004) ? (o = r, s = !0) : o = a;
		}
	}
	let c = Ee(t, a ?? o, e.tone), l = e.tone, u = null, d = 0;
	c !== e.tone && (d = (e.pending === c ? e.pendingFor : 0) + i, !e.shown || t.tintTone || d >= .35 ? (l = c, d = 0) : (u = c, s = !0));
	let f = +((t.kind === "clear" || !t.flips ? t.appearance : l) === "dark"), p = i / k, m = (e, t) => t > e ? Math.min(t, e + p) : Math.max(t, e - p), h = e.mix;
	r || !t.flips || !e.shown ? h = f : h !== f && (h = m(h, f), h !== f && (s = !0));
	let g = +(l === "dark"), _ = e.labels;
	return r || !e.shown ? _ = g : _ !== g && (_ = m(_, g), _ !== g && (s = !0)), o === e.shown && l === e.tone && h === e.mix && _ === e.labels && u === e.pending && d === e.pendingFor ? {
		state: e,
		moving: s
	} : {
		state: {
			...e,
			target: a,
			shown: o,
			tone: l,
			mix: h,
			labels: _,
			pending: u,
			pendingFor: d
		},
		moving: s
	};
}
function Fe(e, t, n) {
	if (n <= 0) return e;
	if (n >= 1) return t;
	let r = n * n * (3 - 2 * n), i = (e, t) => e + (t - e) * r, a = e.shadow && t.shadow ? {
		x: i(e.shadow.x, t.shadow.x),
		y: i(e.shadow.y, t.shadow.y),
		blur: i(e.shadow.blur, t.shadow.blur),
		spread: i(e.shadow.spread, t.shadow.spread),
		color: [
			0,
			0,
			0,
			i(e.shadow.color[3], t.shadow.color[3])
		]
	} : r < .5 ? e.shadow : t.shadow;
	return {
		...r < .5 ? e : t,
		frost: i(e.frost, t.frost),
		bezel: i(e.bezel, t.bezel),
		pull: i(e.pull, t.pull),
		falloff: i(e.falloff, t.falloff),
		sharp: i(e.sharp, t.sharp),
		rimSharp: i(e.rimSharp, t.rimSharp),
		lift: i(e.lift, t.lift),
		gain: i(e.gain, t.gain),
		curve: i(e.curve, t.curve),
		saturation: i(e.saturation, t.saturation),
		shine: i(e.shine, t.shine),
		sheen: i(e.sheen, t.sheen),
		hairline: i(e.hairline, t.hairline),
		hairlineCap: i(e.hairlineCap, t.hairlineCap),
		dim: i(e.dim, t.dim),
		shadow: a
	};
}
function Ie(e, t, n, r = +(n === "dark")) {
	if (!t) return e;
	let i = J(t);
	if (e.kind === "clear") {
		let n = Ne(t), i = Math.max(e.frost, Re(n.frost)), a = r * r * (3 - 2 * r);
		return Le({
			...e,
			frost: i,
			dim: n.dim * a
		});
	}
	let a = Math.round(i * 12) / 64, o = a === 0 ? e : {
		...e,
		lift: e.lift * (1 - a) + (1 - r) * a,
		gain: e.gain * (1 - a),
		curve: e.curve * (1 - a),
		saturation: e.saturation * (1 - a)
	}, s = o.shadow;
	if (!s) return Le(o);
	let c = t.luma * (1 - i) * (1 - ze(.1, .4, t.contrast)), l = (1 + ge * i) * (1 - _e * ze(.6, .95, c));
	return Le({
		...o,
		shadow: {
			...s,
			color: [
				0,
				0,
				0,
				Math.min(1, s.color[3] * l)
			]
		}
	});
}
function Le(e) {
	let t = (e, t) => Math.round(e / t) * t, n = e.shadow;
	return {
		...e,
		dim: t(e.dim, 1 / 128),
		shadow: n ? {
			...n,
			color: [
				0,
				0,
				0,
				t(n.color[3], 1 / 128)
			]
		} : null
	};
}
function Re(e) {
	return Math.round(e / 1.5) * 1.5;
}
function ze(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
// src/core/material.ts
var Be = (e) => Math.min(1, Math.max(0, e)), Ve = (e, t, n) => e + (t - e) * n;
function He(e) {
	return e === "clear" ? 0 : e === "tinted" ? 1 : e === void 0 || e === "default" || !Number.isFinite(e) ? .5 : Be(e);
}
function Ue(e) {
	return Be((e - 64) / 96);
}
var We = {
	bezel: 15,
	pull: 1 / 3,
	falloff: 2.5,
	dispersion: .22
}, Ge = {
	light: {
		sharp: 0,
		rimSharp: 0
	},
	dark: {
		sharp: 0,
		rimSharp: 0
	}
}, Ke = {
	light: {
		shine: .125,
		sheen: .075,
		hairline: .34,
		hairlineCap: .3
	},
	dark: {
		shine: .17,
		sheen: .055,
		hairline: .34,
		hairlineCap: 0
	}
}, qe = {
	light: {
		frost: 10,
		lift: 128 / 255,
		gain: .55,
		curve: .06,
		saturation: 1.08
	},
	dark: {
		frost: 10,
		lift: 20 / 255,
		gain: .86,
		curve: .42,
		saturation: 1.28
	}
};
function Je(e) {
	let { kind: t, appearance: n, tint: r } = e, i = n === "dark", a = Math.max(1, Math.min(e.width, e.height)), o = e.floating ? 1 : Ue(a), s = Ke[n], c = Be(e.shadowLift ?? 0), l = e.floating ? Ze(i) : c > 0 ? Xe(Ye(o), Ze(i), c) : Ye(o);
	if (t === "clear") return {
		kind: t,
		appearance: n,
		frost: e.floating ? 3 : 0,
		...We,
		sharp: 0,
		rimSharp: 0,
		lift: 0,
		gain: 1,
		curve: 0,
		saturation: 1,
		...s,
		tint: r,
		dim: 0,
		shadow: l
	};
	let u = He(e.tintAmount), d = qe[n], f = u - .5, p = 1 - (i ? .3 : .5) * f;
	return {
		kind: t,
		appearance: n,
		frost: d.frost * (1 + .8 * f),
		...We,
		dispersion: 0,
		...Ge[n],
		lift: i ? d.lift : Be(d.lift * (1 + .5 * f)),
		gain: d.gain * p,
		curve: d.curve * p,
		saturation: d.saturation * (1 - .4 * f),
		...s,
		shine: i ? .21 : .15,
		hairline: i ? .46 : .38,
		tint: r,
		dim: 0,
		shadow: l
	};
}
function Ye(e) {
	let t = Ve(2.2, 12, e);
	return {
		x: 0,
		y: Ve(7, 8, e),
		blur: t * 2,
		spread: 0,
		color: [
			0,
			0,
			0,
			Ve(.012, .06, e)
		]
	};
}
function Xe(e, t, n) {
	return {
		x: Ve(e.x, t.x, n),
		y: Ve(e.y, t.y, n),
		blur: Ve(e.blur, t.blur, n),
		spread: Ve(e.spread, t.spread, n),
		color: [
			0,
			0,
			0,
			Ve(e.color[3], t.color[3], n)
		]
	};
}
function Ze(e) {
	return {
		x: 0,
		y: 8,
		blur: 48,
		spread: 0,
		color: [
			0,
			0,
			0,
			e ? .18 : .12
		]
	};
}
function Qe(e, t = 0) {
	let n = 2, r = e.shadow;
	if (r && r.color[3] > 0) {
		let e = r.blur / 2;
		n = Math.max(n, 2.5 * e + Math.max(Math.abs(r.x), Math.abs(r.y)) + Math.max(0, r.spread));
	}
	if (t > 0) {
		let e = Math.min(1.5, Math.max(.25, t / 2 / 42));
		n = Math.max(n, 22.5 * e + 6 * e);
	}
	return Math.ceil(n);
}
// src/core/geometry.ts
var Y = (e, t, n) => Math.min(n, Math.max(t, e)), $e = (e, t, n) => e + (t - e) * n, et = (e) => ({
	x: e.x + e.width / 2,
	y: e.y + e.height / 2,
	width: e.width,
	height: e.height
}), X = (e) => ({
	x: e.x - e.width / 2,
	y: e.y - e.height / 2,
	width: e.width,
	height: e.height
}), tt = (e, t, n = t) => ({
	x: e.x - t,
	y: e.y - n,
	width: Math.max(0, e.width + t * 2),
	height: Math.max(0, e.height + n * 2)
});
function nt(e, t, n = t, r = {
	x: e.x + e.width / 2,
	y: e.y + e.height / 2
}) {
	return {
		x: r.x + (e.x - r.x) * t,
		y: r.y + (e.y - r.y) * n,
		width: e.width * t,
		height: e.height * n
	};
}
var rt = (e, t, n) => ({
	x: $e(e.x, t.x, n),
	y: $e(e.y, t.y, n),
	width: $e(e.width, t.width, n),
	height: $e(e.height, t.height, n)
}), it = (e) => ({
	x: e.x,
	y: e.y,
	width: e.width,
	height: e.height
}), at = (e) => [
	e,
	e,
	e,
	e
], ot = (e) => at(Math.max(0, Math.min(e.width, e.height) / 2));
function st(e, t) {
	let n = Math.max(0, e[0]), r = Math.max(0, e[1]), i = Math.max(0, e[2]), a = Math.max(0, e[3]), o = [
		n + r,
		r + i,
		i + a,
		a + n
	], s = [
		t.width,
		t.height,
		t.width,
		t.height
	], c = 1;
	for (let e = 0; e < 4; e += 1) {
		let t = o[e] ?? 0, n = s[e] ?? 0;
		t > n && (c = Math.min(c, t > 0 ? n / t : 0));
	}
	return c < 1 ? [
		n * c,
		r * c,
		i * c,
		a * c
	] : [
		n,
		r,
		i,
		a
	];
}
var ct = (e, t) => [
	e[0] * t,
	e[1] * t,
	e[2] * t,
	e[3] * t
];
function lt(e, t) {
	return e === "capsule" ? ot(t) : st(typeof e == "number" ? at(e) : e, t);
}
function ut(e, t, n, r) {
	let i = e.x, a = e.y, o = t.width - e.x - e.width, s = t.height - e.y - e.height, c = (e, t, n) => Math.max(0, e - Math.max(t, n, 0)), l = [
		c(n[0], a, i),
		c(n[1], a, o),
		c(n[2], s, o),
		c(n[3], s, i)
	], u = l.map((e, t) => Math.max(e, r[t] ?? 0)), d = (e, t, n) => {
		let i = u[e] ?? 0, a = u[t] ?? 0;
		if (i + a <= n) return;
		let o = (l[e] ?? 0) >= i && i > (r[e] ?? 0), s = (l[t] ?? 0) >= a && a > (r[t] ?? 0);
		if (o && !s) u[t] = Math.max(0, n - Math.min(i, n));
		else if (s && !o) u[e] = Math.max(0, n - Math.min(a, n));
		else {
			let r = n / (i + a);
			u[e] = i * r, u[t] = a * r;
		}
		u[e] = Math.min(u[e] ?? 0, n), u[t] = Math.min(u[t] ?? 0, n);
	};
	return d(0, 3, e.height), d(1, 2, e.height), d(0, 1, e.width), d(3, 2, e.width), [
		u[0] ?? 0,
		u[1] ?? 0,
		u[2] ?? 0,
		u[3] ?? 0
	];
}
function dt(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), i = [], a = /* @__PURE__ */ new WeakMap(), o = new AbortController(), s = {
		capture: !0,
		passive: !0,
		signal: o.signal
	}, c = -Infinity, l = -Infinity, u = !1, d = 0, f = (e) => !e.closest("[data-lg-ignore]") && (e.hasAttribute("data-lg-surface") || e.querySelector("[data-lg-surface]") !== null), p = (e, r) => {
		if (!(e instanceof Element) || !f(e)) return;
		let i = n.get(e);
		i || (i = /* @__PURE__ */ new Set(), n.set(e, i)), i.add(r), t();
	}, m = (e, r) => {
		if (!(e instanceof Element)) return;
		let i = n.get(e);
		i && (i.delete(r), i.size === 0 && n.delete(e), t());
	}, h = (e) => {
		r.delete(e) && t();
	}, g = () => {
		if (n.size > 0) for (let e of n.keys()) e.isConnected || n.delete(e);
		if (r.size > 0) for (let e of r) {
			let t = e.effect instanceof KeyframeEffect ? e.effect.target : null;
			e.playState === "running" && t?.isConnected || r.delete(e);
		}
		return n.size > 0 || r.size > 0;
	}, _ = () => {
		if (c = performance.now(), u = !1, i = [], typeof e.getAnimations != "function") return r.clear(), !1;
		let t = !1;
		for (let n of e.getAnimations()) {
			if ("animationName" in n || "transitionProperty" in n || n.playState !== "running" || (i.push(n), r.has(n))) continue;
			let e = a.get(n);
			if (e === void 0) {
				let t = n.effect instanceof KeyframeEffect ? n.effect.target : null;
				if (e = t !== null && f(t), a.set(n, e), e) {
					let e = () => h(n);
					n.addEventListener("finish", e, { signal: o.signal }), n.addEventListener("cancel", e, { signal: o.signal }), n.addEventListener("remove", e, { signal: o.signal });
				}
			}
			e && (r.add(n), t = !0);
		}
		for (let e of r) {
			let t = e.effect instanceof KeyframeEffect ? e.effect.target : null;
			e.playState === "running" && t?.isConnected || r.delete(e);
		}
		return t;
	}, v = (e) => ((u || performance.now() - c >= 16) && _(), g());
	e.addEventListener("transitionrun", (e) => p(e.target, `t:${e.propertyName}`), s), e.addEventListener("transitionend", (e) => m(e.target, `t:${e.propertyName}`), s), e.addEventListener("transitioncancel", (e) => m(e.target, `t:${e.propertyName}`), s), e.addEventListener("animationstart", (e) => p(e.target, `a:${e.animationName}`), s), e.addEventListener("animationend", (e) => m(e.target, `a:${e.animationName}`), s), e.addEventListener("animationcancel", (e) => m(e.target, `a:${e.animationName}`), s);
	let y = () => {
		u = !0, l = performance.now(), d ||= requestAnimationFrame(() => {
			d = 0, (u || c <= l) && _() && t();
		});
	};
	for (let t of [
		"pointerdown",
		"pointerup",
		"click",
		"keydown"
	]) e.addEventListener(t, y, s);
	return {
		get active() {
			return v(!1);
		},
		peek() {
			return g();
		},
		check: v,
		hint() {
			u = !0;
		},
		scriptedAnimations() {
			if (u || performance.now() - c >= 16) _();
			else if (i.length > 0) {
				let e = 0;
				for (let t = 0; t < i.length; t += 1) {
					let n = i[t];
					n.playState === "running" && (e !== t && (i[e] = n), e += 1);
				}
				i.length = e;
			}
			return i;
		},
		destroy() {
			o.abort(), cancelAnimationFrame(d), d = 0, n.clear(), r.clear(), i = [];
		}
	};
}
function ft(e = document.body) {
	let n = document.createElement("div");
	n.className = M, n.setAttribute("aria-hidden", "true"), n.setAttribute("data-lg-ignore", "");
	let r = document.createElement("div");
	r.className = _;
	let i = document.createElement("div");
	i.style.height = "400px", r.append(i), n.append(r), e.append(n);
	let a = document.createElement("span");
	a.className = t;
	let o = !0, s = -Infinity, c = !1;
	return {
		pace(e) {
			e - s < 250 || (s = e, r.scrollTo({
				top: o ? 200 : 0,
				behavior: "smooth"
			}), o = !o);
		},
		start() {
			c || (c = !0, n.append(a));
		},
		rest() {
			c = !1, s = -Infinity, a.remove();
		},
		remove() {
			a.remove(), n.remove();
		}
	};
}
// src/scene/ios/detect.ts
var pt = () => typeof window < "u" && "GestureEvent" in window;
function mt() {
	return typeof navigator > "u" ? !1 : /\b(iPhone|iPad|iPod)\b/.test(navigator.userAgent) ? !0 : navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
// src/scene/telemetry.ts
var ht = {
	frame: "page.frame",
	measure: "page.measure",
	capture: "page.capture",
	captureItems: "page.capture.items",
	gap: "page.gap",
	inFlight: "page.inflight",
	inputSample: "input.sample",
	inputUnique: "input.unique",
	workerPresent: "worker.present",
	workerUnderlay: "worker.underlay",
	workerFrost: "worker.frost",
	workerGlass: "worker.glass",
	workerCopy: "worker.copy"
}, gt = "liquid-glass", _t = "worker.", vt = /* @__PURE__ */ new Set();
function yt(e) {
	let t = e.reportEveryMs ?? 1e3, n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), o = e.enabled, s, c = 0, l = () => o || r.size > 0, u = (e) => {
		let t = l();
		e();
		let n = l();
		if (n !== t) for (let e of i) e(n);
	}, d = (e, t, n) => {
		let r = a.get(e);
		r ? (r.count += t, r.ms += n) : a.set(e, {
			count: t,
			ms: n
		});
	}, f = () => {
		let e = performance.now(), t = {};
		for (let [e, n] of a) t[e] = n;
		a = /* @__PURE__ */ new Map();
		let r = {
			at: e,
			intervalMs: e - c,
			counters: t
		};
		c = e;
		for (let e of n) e(r);
	}, p = () => {
		let e = o && n.size > 0;
		e && s === void 0 ? (a = /* @__PURE__ */ new Map(), c = performance.now(), s = setInterval(f, t)) : !e && s !== void 0 && (clearInterval(s), s = void 0);
	};
	return {
		get enabled() {
			return o;
		},
		tick(e, t = 0) {
			o && d(e, 1, t);
		},
		time(e, t) {
			if (!o) return t();
			let n = performance.now();
			try {
				return t();
			} finally {
				d(e, 1, performance.now() - n);
			}
		},
		mark(e) {
			if (!vt.has(e)) {
				vt.add(e);
				try {
					performance.mark(e, { detail: { source: gt } });
				} catch {
					performance.mark(e);
				}
			}
		},
		merge(e) {
			for (let t of r) t(e);
			if (o) for (let t in e) {
				let n = e[t];
				n && d(t.startsWith(_t) ? t : _t + t, n.count, n.ms);
			}
		},
		subscribeWorker(e) {
			return u(() => r.add(e)), () => u(() => r.delete(e));
		},
		get workerWanted() {
			return l();
		},
		watchWorkerWanted(e) {
			return i.add(e), () => i.delete(e);
		},
		subscribe(e) {
			return n.add(e), p(), () => {
				n.delete(e), p();
			};
		},
		setEnabled(e) {
			e !== o && (u(() => o = e), a = /* @__PURE__ */ new Map(), p());
		}
	};
}
// src/scene/ios/drag-pad.ts
var bt = {
	extent: 4e5,
	period: 120,
	idleMs: 150,
	haltFrames: 1
};
function xt(e, t) {
	let n = e.scrollLeft, r = e.scrollTop;
	e.style.overflow = "hidden", e.scrollLeft = n, e.scrollTop = r;
	let i = (t) => requestAnimationFrame(() => {
		t > 1 ? i(t - 1) : e.style.overflow = "";
	});
	i(t);
}
function St(e, t, n) {
	let r = document.createElement("div");
	r.className = v, r.setAttribute("aria-hidden", "true"), r.setAttribute("data-lg-ignore", "");
	let i = document.createElement("div");
	i.className = o;
	let a = document.createElement("div");
	a.style.width = `${bt.extent}px`, a.style.height = `${bt.extent}px`, i.append(a), r.append(i), e.append(r);
	let s = bt.extent / 2 - bt.extent / 2 % bt.period, c = new AbortController(), l = {
		passive: !0,
		signal: c.signal
	}, u = 1, d = 0, f = 0, p = null, m = !1, h = 0, g = 0, _ = {
		left: 0,
		top: 0
	}, y = null, b = !1, x = () => i.scrollLeft + d, S = () => i.scrollTop + f, C = () => p ? {
		x: p.x - (x() - p.left) / u,
		y: p.y - (S() - p.top) / u
	} : null, w = () => {
		u = Math.max(1, window.devicePixelRatio || 1), i.style.width = `${e.clientWidth * u}px`, i.style.height = `${e.clientHeight * u}px`, i.style.transform = `scale(${1 / u})`;
	}, T = (e = !1) => {
		if (!e && (h > 0 || p || m)) return;
		let t = (e) => {
			let t = e - s;
			return t - t % bt.period;
		}, n = t(i.scrollLeft), r = t(i.scrollTop);
		if (n === 0 && r === 0) return;
		let a = {
			left: i.scrollLeft,
			top: i.scrollTop
		};
		i.scrollLeft = a.left - n, i.scrollTop = a.top - r, d += a.left - i.scrollLeft, f += a.top - i.scrollTop;
	}, E = () => {
		window.clearTimeout(g), g = window.setTimeout(() => {
			m && (m = !1, y?.(), y = null, p = null, t.rest?.()), T();
		}, bt.idleMs);
	}, D = () => {
		let e = C();
		if (n.telemetry.tick(ht.inputSample), !e) return;
		let r = {
			left: x(),
			top: S()
		};
		(r.left !== _.left || r.top !== _.top) && (_ = r, n.telemetry.tick(ht.inputUnique), m ? t.coast?.(e) : t.move(e));
	}, O = (e) => {
		window.clearTimeout(g), m = !1, p || T(!0), p = {
			x: e.x,
			y: e.y,
			left: x(),
			top: S()
		}, _ = {
			left: p.left,
			top: p.top
		}, y ??= n.addSampler(D), n.wake();
	}, ee = (e) => {
		b && (b = !1, t.up(e), e && t.coast ? (m = !0, E()) : (p = null, y?.(), y = null, xt(i, bt.haltFrames), E()));
	}, k = (t) => {
		let n = e.getBoundingClientRect(), r = e.offsetWidth / (n.width || 1), i = e.offsetHeight / (n.height || 1);
		return {
			x: (t.clientX - n.left) * r,
			y: (t.clientY - n.top) * i
		};
	};
	i.addEventListener("pointerdown", (e) => {
		if (e.pointerType !== "touch" || b) return;
		let n = k(e);
		t.down(n) && (b = !0, O(n));
	}, { signal: c.signal });
	let te = (e) => {
		h = e.targetTouches.length, h === 0 && (ee(e.type === "touchend"), E());
	};
	i.addEventListener("touchstart", (e) => {
		h = e.targetTouches.length, n.wake();
	}, l), i.addEventListener("touchend", te, l), i.addEventListener("touchcancel", te, l), i.addEventListener("scroll", () => {
		E(), n.wake();
	}, l), i.addEventListener("contextmenu", (e) => e.preventDefault(), { signal: c.signal });
	let ne = typeof ResizeObserver < "u" ? new ResizeObserver(w) : null;
	ne?.observe(e);
	let A = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, j = () => {
		A?.removeEventListener?.("change", j), A = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, A?.addEventListener?.("change", j), w();
	};
	return A?.addEventListener?.("change", j), w(), T(!0), {
		element: r,
		get active() {
			return b;
		},
		destroy() {
			c.abort(), ne?.disconnect(), A?.removeEventListener?.("change", j), window.clearTimeout(g), y?.(), r.remove();
		}
	};
}
// src/scene/tripwire.ts
var Ct = 4, Z = [.05, .95];
function wt(e) {
	if (typeof IntersectionObserver > "u" || document.scrollingElement !== document.documentElement) return null;
	let t = document.createElement("div");
	t.className = l, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), document.body.append(t);
	let n = !1, r = new IntersectionObserver((t) => {
		n && t.some((e) => e.intersectionRatio <= (Z[0] ?? 0) || e.intersectionRatio >= (Z[1] ?? 1)) && (n = !1, e());
	}, { threshold: Z });
	return r.observe(t), {
		arm() {
			let e = Ct / (window.devicePixelRatio || 1), r = parseFloat(t.style.top) || 0, i = t.getBoundingClientRect().top;
			t.style.top = `${r - i - e}px`, t.style.height = `${e * 2}px`, n = !0;
		},
		destroy() {
			r.disconnect(), t.remove();
		}
	};
}
// src/scene/pacer.ts
var Q = {
	displayHz: 120,
	samplesPerFrame: 2,
	leadMs: 1,
	holdMs: 1e3,
	parkAfterMs: 400,
	framesInFlight: 2,
	stepCapFrames: 12
}, Tt = 1e3 / Q.displayHz - 1e3 / Q.displayHz / Q.samplesPerFrame / 2, Et = 1e3 / Q.displayHz / Q.samplesPerFrame;
function Dt(e) {
	let { gesture: t, boost: n, telemetry: r } = e, i = t ? new MessageChannel() : null, a = !1, o = !1, s = 0, c = 0, l = () => {
		c &&= (window.clearTimeout(c), 0);
	}, u = 0, d = 0, f = -Infinity, p = performance.now(), m = -Infinity, h = !1, g = !1, _ = {
		active: !1,
		pinned: !1,
		frame: 0,
		at: 0,
		hold: 0
	}, v = (e) => {
		_.active && !a && (_.at = e, n?.pace(e), _.frame = requestAnimationFrame(v));
	}, y = () => {
		window.clearTimeout(_.hold), cancelAnimationFrame(_.frame), n?.rest(), _.active = !1;
	}, b = () => {
		t && !a && (window.clearTimeout(_.hold), _.active || (_.active = !0, n?.start(), n?.pace(performance.now()), _.frame = requestAnimationFrame(v)));
	}, x = () => {
		_.active && !_.pinned && (window.clearTimeout(_.hold), _.hold = window.setTimeout(y, Q.holdMs));
	}, S = () => {
		s && cancelAnimationFrame(s), s = 0, l(), o = !1, e.park(), T?.arm(), x();
	}, C = (t, n = !1) => {
		if (s = 0, a || !o) return;
		let i = t ?? performance.now();
		if (e.sample(i), !n) {
			if (h && i - f < Tt && i - p < Tt) {
				w();
				return;
			}
			if (!h && !g && i - m < Tt && i - d <= Q.parkAfterMs) {
				p = i, w();
				return;
			}
		}
		g = !1, m = i;
		let { draw: c, awake: l } = e.wants(i), u = Math.min(Math.max(0, i - p) / 1e3, Q.stepCapFrames / Q.displayHz);
		if (c && (n || i - f >= Tt) && e.inFlight() < Q.framesInFlight) {
			p = i;
			let t = f;
			f = i, e.draw(i, u) && (r.tick(ht.frame), h && i - t >= 20 && Number.isFinite(t) && r.tick(ht.gap, i - t)), d = i;
		} else c && i - p >= Tt ? (p = i, e.step(i, u), d = i) : !c && !l && (p = i);
		h = c, !c && !l && i - d > Q.parkAfterMs ? S() : w();
	}, w = () => {
		a || (i ? i.port2.postMessage(0) : s = requestAnimationFrame(C));
	};
	if (i) {
		let e = (e, t) => e + Math.ceil((t - e + Q.leadMs) / Et) * Et - Q.leadMs;
		i.port1.addEventListener("message", () => {
			if (a || !o) return;
			let t = performance.now();
			u = e(_.at, Math.max(t, u + Et / 2)), l(), c = window.setTimeout(() => {
				c = 0, C();
			}, Math.max(0, u - t));
		}), i.port1.start();
	}
	let T = wt(() => D.wake()), E = () => {
		document.visibilityState === "visible" ? D.wake() : o && (s && cancelAnimationFrame(s), s = 0, l(), o = !1, y());
	};
	document.addEventListener("visibilitychange", E);
	let D = {
		get running() {
			return o;
		},
		drawNow() {
			a || document.visibilityState === "hidden" || (s && cancelAnimationFrame(s), s = 0, l(), d = performance.now(), g = !0, b(), o = !0, C(void 0, !0));
		},
		wake() {
			a || document.visibilityState === "hidden" || (d = performance.now(), g = !0, b(), o || (p = performance.now(), h = !1, o = !0, w()));
		},
		pin(e) {
			_.pinned = e, e ? b() : o || x();
		},
		destroy() {
			a = !0, o = !1, s && cancelAnimationFrame(s), s = 0, l(), y(), i?.port1.close(), i?.port2.close(), T?.destroy(), document.removeEventListener("visibilitychange", E);
		}
	};
	return D;
}
// src/scene/stacking.ts
var Ot = (e, t) => e.position !== "static" || t !== null && /^(inline-)?(flex|grid)$/.test(t.display);
function kt(e, t, n) {
	return !!(e === e.ownerDocument.documentElement || t.position === "fixed" || t.position === "sticky" || t.zIndex !== "auto" && Ot(t, n) || parseFloat(t.opacity) < 1 || t.transform !== "none" || t.translate !== "none" || t.rotate !== "none" || t.scale !== "none" || t.filter !== "none" || (t.backdropFilter ?? "none") !== "none" || t.clipPath !== "none" || (t.maskImage ?? "none") !== "none" || t.mixBlendMode !== "normal" || t.isolation === "isolate" || /\b(transform|opacity|filter|translate|rotate|scale)\b/.test(t.willChange) || /\b(layout|paint|strict|content)\b/.test(t.contain) || t.containerType === "size" || t.containerType === "inline-size");
}
function At(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = (e) => {
		let t = n.get(e);
		return t || (t = getComputedStyle(e), n.set(e, t)), t;
	}, i = (e) => {
		let n = t.get(e);
		if (!n) {
			let i = r(e), a = e.parentElement ? r(e.parentElement) : null, o = i.zIndex !== "auto" && Ot(i, a) && parseInt(i.zIndex, 10) || 0;
			n = {
				context: kt(e, i, a),
				z: o
			}, t.set(e, n);
		}
		return n;
	}, a = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = [t];
		for (let n = t.parentElement; n; n = n.parentElement) i(n).context && e.push(n);
		a.set(t, e);
	}
	let o = (e, t) => {
		if (e === t) return 0;
		if (e.contains(t)) return -1;
		if (t.contains(e)) return 1;
		let n = a.get(e) ?? [e], r = a.get(t) ?? [t], o = n.length - 1, s = r.length - 1;
		for (; o > 0 && s > 0 && n[o] === r[s];) --o, --s;
		let c = n[o] ?? e, l = r[s] ?? t, u = i(c).z, d = i(l).z;
		return u === d ? c.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1 : u - d;
	}, s = [...e].sort(o);
	return new Map(s.map((e, t) => [e, t + 1]));
}
var jt = [
	"transform",
	"translate",
	"rotate",
	"scale"
], Mt = (e) => jt.includes(e);
function Nt(e, t) {
	let n = 0, r = 0;
	for (let i = t; i < e.length; i += 1) {
		let t = e.charCodeAt(i);
		if (t === 92) i += 1;
		else if (r) t === r && (r = 0);
		else if (t === 34 || t === 39) r = t;
		else if (t === 40) n += 1;
		else if (t === 41) n = Math.max(0, n - 1);
		else if (t === 59 && n === 0) return i;
	}
	return e.length;
}
function Pt(e) {
	let t = {
		rest: [],
		transforms: {}
	};
	for (let n = 0;;) {
		let r = Nt(e, n), i = e.slice(n, r), a = i.indexOf(":"), o = (a < 0 ? "" : i.slice(0, a)).trim().toLowerCase();
		if (Mt(o) ? t.transforms[o] = i.slice(a + 1).trim() : i.trim() && t.rest.push(i.trim()), r >= e.length) return t;
		n = r + 1;
	}
}
var $ = (e) => e >= 9 && e <= 13 || e === 32 || e === 160 || e === 5760 || e >= 8192 && e <= 8202 || e === 8232 || e === 8233 || e === 8239 || e === 8287 || e === 12288 || e === 65279;
function Ft(e, t, n, r) {
	if (n - t !== r.length) return !1;
	for (let n = 0; n < r.length; n += 1) {
		let i = e.charCodeAt(t + n);
		if ((i >= 65 && i <= 90 ? i + 32 : i) !== r.charCodeAt(n)) return !1;
	}
	return !0;
}
function It(e, t, n) {
	let r = e.indexOf("/*", t);
	if (r >= 0 && r + 2 <= n) return !0;
	for (let r = e.indexOf("(", t + 3); r >= 0 && r < n;) {
		if (Ft(e, r - 3, r, "var")) return !0;
		r = e.indexOf("(", r + 1);
	}
	return !1;
}
var Lt = [
	"none",
	"initial",
	"inherit",
	"unset",
	"revert",
	"revert-layer"
];
function Rt(e, t, n) {
	for (; t < n && $(e.charCodeAt(t));) t += 1;
	for (; n > t && $(e.charCodeAt(n - 1));) --n;
	if (n - t >= 9 && Ft(e, n - 9, n, "important")) {
		let r = n - 9;
		for (; r > t && $(e.charCodeAt(r - 1));) --r;
		if (r > t && e.charCodeAt(r - 1) === 33) for (n = r - 1; n > t && $(e.charCodeAt(n - 1));) --n;
	}
	if (t === n) return !1;
	for (let r of Lt) if (Ft(e, t, n, r)) return !1;
	return !It(e, t, n);
}
function zt(e, t, n) {
	let r = e.indexOf(":", t);
	if (r < 0 || r >= n) return -1;
	for (; t < r && $(e.charCodeAt(t));) t += 1;
	for (; r > t && $(e.charCodeAt(r - 1));) --r;
	for (let n = 0; n < jt.length; n += 1) if (Ft(e, t, r, jt[n])) return n;
	return -1;
}
function Bt(e, t, n, r, i, a) {
	for (; t < n && $(e.charCodeAt(t));) t += 1;
	for (; n > t && $(e.charCodeAt(n - 1));) --n;
	for (; i < a && $(r.charCodeAt(i));) i += 1;
	for (; a > i && $(r.charCodeAt(a - 1));) --a;
	if (n - t !== a - i) return !1;
	for (let a = 0; t + a < n; a += 1) if (e.charCodeAt(t + a) !== r.charCodeAt(i + a)) return !1;
	return !0;
}
function Vt(e, t) {
	let n = Math.min(e.length, t.length), r = 0;
	for (; r < n && e.charCodeAt(r) === t.charCodeAt(r);) r += 1;
	let i = 0;
	for (; i < n - r && e.charCodeAt(e.length - 1 - i) === t.charCodeAt(t.length - 1 - i);) i += 1;
	let a = -1, o = -1, s = 0, c = 0, l = -1;
	for (let t = 0;;) {
		let n = Nt(e, t), i = zt(e, t, n);
		if (i >= 0 && (s & 1 << i && (c |= 1 << i), s |= 1 << i), a < 0 && n >= r && (a = t, o = n, l = i), n >= e.length) break;
		t = n + 1;
	}
	let u = e.length - i;
	if (o < u) return;
	let d = Nt(t, a);
	if (d - (t.length - i) !== o - u) return;
	let f = zt(t, a, d);
	if (l < 0 && f < 0) return Bt(e, a, o, t, a, d);
	if (l !== f || c & 1 << l) return;
	let p = e.indexOf(":", a) + 1, m = t.indexOf(":", a) + 1;
	return Bt(e, p, o, t, m, d) || Rt(e, p, o) && Rt(t, m, d);
}
function Ht(e, t) {
	if (e === t) return !0;
	if (e !== null && t !== null) {
		let n = Vt(e, t);
		if (n !== void 0) return n;
	}
	let n = Pt(e ?? ""), r = Pt(t ?? "");
	if (n.rest.length !== r.rest.length) return !1;
	for (let e = 0; e < n.rest.length; e += 1) if (n.rest[e] !== r.rest[e]) return !1;
	for (let e of jt) {
		let t = n.transforms[e], i = r.transforms[e];
		if (t !== i && !(t !== void 0 && i !== void 0 && Rt(t, 0, t.length) && Rt(i, 0, i.length))) return !1;
	}
	return !0;
}
// src/scene/surface.ts
function Ut(e, t, n) {
	let r = e.trim().split(/\s+/), i = (e, t) => {
		if (!e) return 0;
		let n = parseFloat(e);
		return Number.isFinite(n) ? e.endsWith("%") ? n / 100 * t : n : 0;
	}, a = i(r[0], t), o = r.length > 1 ? i(r[1], n) : r[0]?.endsWith("%") ? i(r[0], n) : a;
	return Math.min(a, o);
}
function Wt(e, t, n) {
	return st([
		Ut(e.borderTopLeftRadius, t, n),
		Ut(e.borderTopRightRadius, t, n),
		Ut(e.borderBottomRightRadius, t, n),
		Ut(e.borderBottomLeftRadius, t, n)
	], {
		width: t,
		height: n
	});
}
function Gt(e, t) {
	return !(t.visibility !== "visible" || t.contentVisibility === "hidden" || typeof e.checkVisibility == "function" && !e.checkVisibility({
		visibilityProperty: !0,
		contentVisibilityAuto: !0
	}));
}
var Kt = /* @__PURE__ */ new WeakMap();
function qt(e) {
	let t = Kt.get(e);
	return t || (t = getComputedStyle(e), Kt.set(e, t)), t;
}
var Jt = (e) => {
	let t = parseFloat(e.opacity);
	return Number.isFinite(t) ? t : 1;
};
function Yt(e, t, n) {
	let r = t.get(e);
	if (r !== void 0) return r;
	let i = e.parentElement, a = i ? t.get(i) : 1;
	if (a !== void 0) {
		let r = a * Jt(n ?? qt(e));
		return t.set(e, r), r;
	}
	let o = [], s = 1;
	for (let n = e; n; n = n.parentElement) {
		let e = t.get(n);
		if (e !== void 0) {
			s = e;
			break;
		}
		o.push(n);
	}
	for (let e = o.length - 1; e >= 0; --e) {
		let r = o[e];
		s *= Jt(e === 0 && n ? n : qt(r)), t.set(r, s);
	}
	return s;
}
function Xt(e) {
	let t = e.ownerDocument.createElement("canvas");
	return t.setAttribute("data-lg-canvas", ""), t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), t.tabIndex = -1, e.prepend(t), t;
}
function Zt(e, t, n, r, i, a) {
	let o = (t.width > 0 ? e.width / t.width : 1) || 1, s = (t.height > 0 ? e.height / t.height : 1) || 1, [c, l, u, d] = n, f = -d, p = -c, m = t.width + l, h = t.height + u, g = i >= .5 ? i + .5 : 0, _ = g > 0 ? 2.5 * g + Math.max(4, g) + 2 : 0;
	for (let { rect: e, magnify: t } of r) {
		let n = Math.max(t, .05), r = 4 + (n < 1 ? (1 / n - 1) * Math.max(e.width, e.height) * .5 : 0) + _;
		f = Math.min(f, e.x - r), p = Math.min(p, e.y - r), m = Math.max(m, e.x + e.width + r), h = Math.max(h, e.y + e.height + r);
	}
	return e.x + f * o - 1 < a.width && e.x + m * o + 1 > 0 && e.y + p * s - 1 < a.height && e.y + h * s + 1 > 0;
}
function Qt(e) {
	return e.overflowX !== "visible" || e.overflowY !== "visible";
}
function $t(e, t, n) {
	n === "child" ? (e.parentNode !== t || t.firstChild !== e) && t.prepend(e) : e.nextSibling !== t && t.before(e);
}
var en = [
	"position",
	"zIndex",
	"transform",
	"transformOrigin",
	"opacity",
	"visibility"
];
function tn(e) {
	for (let t of en) e.style[t] = "";
}
function nn(e, t, n, r, i) {
	let [a, o, s, c] = n, l = r === "child" ? -t.left : i.left, u = r === "child" ? -t.top : i.top;
	return {
		left: l - c,
		top: u - a,
		width: e.width + c + o,
		height: e.height + a + s
	};
}
function rn(e, t, n) {
	let r = [], i = e.translate;
	if (i && i !== "none") {
		let [e = "0px", n = "0px", a = "0px"] = i.split(/\s+/), o = (e, t) => e.endsWith("%") ? `${parseFloat(e) / 100 * t}px` : e;
		r.push(`translate3d(${o(e, t.width)}, ${o(n, t.height)}, ${a})`);
	}
	let a = e.rotate;
	if (a && a !== "none") {
		let e = a.split(/\s+/), t = {
			x: "1, 0, 0",
			y: "0, 1, 0",
			z: "0, 0, 1"
		}[e[0] ?? ""];
		e.length === 1 ? r.push(`rotate(${e[0]})`) : t ? r.push(`rotate3d(${t}, ${e[1]})`) : r.push(`rotate3d(${e.join(", ")})`);
	}
	let o = e.scale;
	o && o !== "none" && r.push(`scale3d(${[
		...o.split(/\s+/),
		"1",
		"1"
	].slice(0, 3).join(", ")})`), e.transform && e.transform !== "none" && r.push(e.transform);
	let [s = "0px", c = "0px", l = "0px"] = e.transformOrigin.split(/\s+/), [u, , , d] = n;
	return {
		position: e.position === "fixed" ? "fixed" : "absolute",
		zIndex: e.zIndex,
		transform: r.join(" "),
		transformOrigin: `${parseFloat(s) + d}px ${parseFloat(c) + u}px ${l}`,
		opacity: e.opacity,
		visibility: e.visibility
	};
}
// src/scene/light.ts
var an = /* @__PURE__ */ new WeakMap();
function on(e, t) {
	let n = an.get(e);
	if (!n) {
		let t = {}, r = /* @__PURE__ */ new Set(), i = () => r.forEach((e) => e()), a = (e) => {
			(e.pointerType !== "touch" || e.type !== "pointermove" || e.buttons) && (t.pointer = {
				x: e.clientX,
				y: e.clientY
			}, i());
		}, o = () => {
			t.pointer = void 0, i();
		}, s = (e) => {
			e.pointerType === "touch" && o();
		}, c = (e) => {
			e.relatedTarget || o();
		}, l, u = (e) => {
			e.beta !== null && e.gamma !== null && (l ??= {
				beta: e.beta,
				gamma: e.gamma
			}, l.beta += (e.beta - l.beta) * .02, l.gamma += (e.gamma - l.gamma) * .02, t.tilt = {
				x: e.gamma - l.gamma,
				y: e.beta - l.beta
			}, i());
		}, d = {
			capture: !0,
			passive: !0
		};
		e.addEventListener("pointermove", a, d), e.addEventListener("pointerdown", a, d), e.addEventListener("pointerup", s, d), e.addEventListener("pointercancel", s, d), e.document.addEventListener("mouseout", c, d), e.addEventListener("blur", o);
		let f = typeof e.DeviceOrientationEvent?.requestPermission != "function" && "DeviceOrientationEvent" in e;
		f && e.addEventListener("deviceorientation", u, { passive: !0 }), n = {
			light: t,
			wakes: r,
			dispose() {
				e.removeEventListener("pointermove", a, d), e.removeEventListener("pointerdown", a, d), e.removeEventListener("pointerup", s, d), e.removeEventListener("pointercancel", s, d), e.document.removeEventListener("mouseout", c, d), e.removeEventListener("blur", o), f && e.removeEventListener("deviceorientation", u);
			}
		}, an.set(e, n);
	}
	let r = n;
	return r.wakes.add(t), {
		light: r.light,
		release() {
			r.wakes.delete(t), r.wakes.size === 0 && (r.dispose(), an.delete(e));
		}
	};
}
var sn = -3 * Math.PI / 4;
function cn(e, t, n) {
	if (e.pointer) {
		let r = e.pointer.x - t, i = e.pointer.y - n;
		if (Math.hypot(r, i) > 1) return Math.atan2(i, r);
	}
	if (e.tilt) {
		let t = -Math.SQRT1_2 + e.tilt.x / 40, n = -Math.SQRT1_2 + e.tilt.y / 40;
		if (Math.hypot(t, n) > .05) return Math.atan2(n, t);
	}
	return sn;
}
function ln(e, t, n, r = .09) {
	let i = (t - e) % Math.PI;
	return i > Math.PI / 2 && (i -= Math.PI), i < -Math.PI / 2 && (i += Math.PI), Math.abs(i) < .002 ? {
		angle: e + i,
		moving: !1
	} : {
		angle: e + i * (1 - Math.exp(-Math.max(0, n) / r)),
		moving: !0
	};
}
// src/scene/scene.ts
var un = (e) => e === void 0 || !Number.isFinite(e) ? 1 : Math.min(1, Math.max(0, e)), dn = (e, t) => e === t || e !== null && t !== null && e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3], fn = (e, t) => e === t || e !== null && t !== null && e.position === t.position && e.zIndex === t.zIndex && e.transform === t.transform && e.transformOrigin === t.transformOrigin && e.opacity === t.opacity && e.visibility === t.visibility, pn = {
	x: 0,
	y: 0,
	width: 0,
	height: 0
}, mn = {}, hn = 300, gn = 24, _n = 120, vn = (e) => !e || e[3] === 0, yn = /var\(|currentcolor|light-dark\(|color-mix\(/i, bn = { matches: !1 }, xn = (e) => typeof matchMedia == "function" ? matchMedia(e) ?? bn : bn, Sn = (e, t, n) => e ? me(pe(e, t, n ?? void 0)) : null, Cn = null;
function wn(e, t) {
	Cn = {
		createRenderClient: e,
		createCapture: t
	};
}
function Tn(e = {}) {
	let t = e.root ?? document.body, n = t.ownerDocument;
	g(n);
	let r = pt(), i = yt({ enabled: e.telemetry ?? !1 });
	i.mark("liquid-glass:scene");
	let a = xn("(prefers-color-scheme: dark)"), o = xn("(prefers-reduced-motion: reduce)"), c = e.appearance ?? "auto", l = e.material ?? "regular", u = e.tintAmount, d = e.backdrop, f = e.adaptive ?? !0, p = e.specular ?? !1, m = (e) => e.options.specular ?? p, h = () => c === "auto" ? a.matches ? "dark" : "light" : c, _ = (e) => e.options.appearance ?? h(), v = (e) => e.options.adaptive ?? f, y = (e) => (e.options.material ?? l) === "regular" && e.options.appearance === null && e.options.tint === null && e.options.body && we(e.size.width, e.size.height, e.options.floating), b = 0, x = (e) => {
		let t = e.options.tint, n = e.tintCache;
		if (!t) return n.raw !== null && (n.raw = null, n.dynamic = !1, n.rgba = null, n.tone = null), n;
		if (n.raw === t && (!n.dynamic || n.frame === b)) return n;
		let r = yn.test(t), i = pe(t, e.element, e.computedStyle ?? void 0);
		return n.raw = t, n.dynamic = r, n.rgba = i, n.tone = me(i), n.frame = b, n;
	}, S = (e) => ({
		kind: e.options.material ?? l,
		appearance: _(e),
		flips: y(e),
		tintTone: x(e).tone
	}), C = null, w = (e = !1) => {
		if (P || N || !K || !ge) return;
		let n = D();
		C && n.every((e, t) => e === C?.[t]) && !e || (C = n, K.destroy(), K = ge(t, xe, { backdrop: n }));
	}, T = [], E = null, D = () => {
		let e = null;
		if (d && E?.option === d ? e = E.color : d && (e = pe(d, t), yn.test(d) || (E = {
			option: d,
			color: e
		})), e) return e;
		let n = 0;
		for (let e = t; e; e = e.parentElement, n += 1) {
			let t = T[n];
			t?.node !== e && (T.length = n, t = {
				node: e,
				style: getComputedStyle(e),
				text: "",
				color: null
			}, T.push(t));
			let r = t.style.backgroundColor;
			r !== t.text && (t.text = r, t.color = ue(r));
			let i = t.color;
			if (i && !vn(i)) return i;
		}
		return h() === "dark" ? [
			0,
			0,
			0,
			1
		] : [
			1,
			1,
			1,
			1
		];
	}, O = /* @__PURE__ */ new Map(), ee = /* @__PURE__ */ new Map(), k = [], te = [], ne = (e) => {
		let t = k;
		t.length = 0;
		for (let n of O.values()) {
			let { body: r, floating: i } = n.options;
			n.visible && r && !i && v(n) && !e(n) && (n.screen.width <= 0 || n.screen.height <= 0 || t.push(n));
		}
		if (ee.clear(), t.length < 2) {
			t.length = 0;
			return;
		}
		t.sort((e, t) => e.screen.x - t.screen.x);
		let n = ee, r = te, i = (e, t) => Math.max(e.x - (t.x + t.width), t.x - (e.x + e.width)) <= gn && Math.max(e.y - (t.y + t.height), t.y - (e.y + e.height)) <= gn, a = (e, t) => (e.options.material ?? l) === (t.options.material ?? l) && _(e) === _(t);
		for (let e = 0; e < t.length; e += 1) {
			let o = t[e];
			for (let s = e + 1; s < t.length; s += 1) {
				let e = t[s];
				if (e.screen.x - (o.screen.x + o.screen.width) > gn) break;
				if (!a(o, e) || !i(o.screen, e.screen)) continue;
				let c = n.get(o), l = n.get(e);
				if (c && l) {
					if (c === l) continue;
					for (let e of l) c.push(e), n.set(e, c);
					l.length = 0;
				} else if (c) c.push(e), n.set(e, c);
				else if (l) l.push(o), n.set(o, l);
				else {
					let t = [o, e];
					r.push(t), n.set(o, t), n.set(e, t);
				}
			}
		}
		let o = (e) => e.screen.width * e.screen.height;
		for (let e of r) e.sort((e, t) => o(t) - o(e) || e.id - t.id);
		r.length = 0, t.length = 0;
	}, A = /* @__PURE__ */ new Map(), j = /* @__PURE__ */ new Set(), re = 1, M = 0, N = !1, P = null, F = !0, I = !0, L = !0, R = !0, z = !1, B = !1, V = !1, H = 0, ie = window.innerWidth, ae = window.innerHeight, oe = !1, se = -Infinity, U = -Infinity, ce = /* @__PURE__ */ new Float32Array(), le = !1, de = [], fe = 0, W = 0, he = () => {
		fe = 0, !N && !P && i.mark("liquid-glass:drawn");
		let e = de.splice(0);
		e.length && requestAnimationFrame(() => e.forEach((e) => e()));
	}, G = null, K = null, ge = null, _e = /* @__PURE__ */ new Set(), ve = null, ye = null, be = /* @__PURE__ */ new Map(), xe = {
		surfaceOf(e) {
			let t = e instanceof HTMLElement ? O.get(e) : void 0;
			return t ? {
				id: t.id,
				labelsInGlass: t.options.labelsInGlass,
				body: t.options.body
			} : null;
		},
		surfaces: () => O.keys(),
		surfaceRect(e) {
			if (!V) return null;
			let t = e instanceof HTMLElement ? O.get(e) : void 0;
			return t ? t.visible ? t.measured ? t.screen : null : pn : null;
		},
		scriptedAnimations: () => t.getRootNode() === n ? q.scriptedAnimations() : null,
		onScrolled() {
			se = performance.now(), I = !0, Z.requestFrame();
		},
		send(e, t) {
			if (G) G.display(e, t);
			else for (let t of e.bitmaps) t.image.close();
		},
		requestFrame() {
			Z.requestFrame();
		},
		telemetry: i
	}, Se = (e, n) => {
		if (!(N || P)) {
			i.mark("liquid-glass:engine"), ge = n, G = e({
				desynchronized: mt(),
				telemetry: i,
				onError: (e) => queueMicrotask(() => Ct(e)),
				onReady: () => {
					N || P || (F = !0, J.drawNow());
				}
			}), ve = G.onPresented(Be), ye = G.onBackdrop((e) => {
				i.mark("liquid-glass:first-reading"), b += 1;
				let t = !1, n = /* @__PURE__ */ new Set();
				for (let t of e) {
					let e = be.get(t.id);
					e && (e.adapt = Ae(e.adapt, S(e), Te(t)), n.add(e));
				}
				let r = /* @__PURE__ */ new Set();
				for (let e of n) {
					let n = ee.get(e) ?? [e], i = n.length === 1 ? e.adapt.heard : Me(n.flatMap((e) => e.adapt.heard ? [{
						levels: e.adapt.heard,
						weight: e.screen.width * e.screen.height
					}] : []));
					if (i) for (let e of n) {
						if (r.has(e)) continue;
						r.add(e);
						let n = je(e.adapt, S(e), i);
						e.adapt = n.state, n.changed && (t = !0);
					}
				}
				t && Z.requestFrame();
			});
			for (let e of O.values()) G.attach(e.id, e.canvas);
			C = D(), K = ge(t, xe, { backdrop: C });
			for (let e of _e) e.stop = K.addSource(e.element);
			F = !0, I = !0, L = !0, G.inFlight() < 2 && J.drawNow();
		}
	}, Ee = !1, De = () => {
		Ee || N || P || (Ee = !0, queueMicrotask(() => {
			Ee = !1, !N && !P && F && G && K && G.inFlight() < 2 && J.drawNow();
		}));
	}, Oe = r ? ft(n.body) : null, ke = r ? n.createElement("div") : null;
	ke && (ke.className = s, ke.setAttribute("aria-hidden", "true"), ke.setAttribute("data-lg-ignore", ""), n.body.append(ke));
	let q = dt(n, () => {
		I = !0, Z.requestFrame();
	}), J = Dt({
		gesture: r,
		boost: Oe,
		telemetry: i,
		sample() {
			for (let e of j) e();
		},
		wants(e) {
			let t = q.peek();
			(F || z || t) && (I || B || t) ? le = !0 : r || oe || e - U >= 80 ? (U = e, le = !1, K?.scrolledFrom(ce) && (F = !0, I = !0, se = e)) : le = !0;
			let n = F || z || t || q.check(!0);
			return {
				draw: n,
				awake: n || oe || e - se < _n
			};
		},
		inFlight: () => G?.inFlight() ?? 0,
		draw: (e, t) => bt(e, t),
		step(e, t) {
			ut(e, t), F = !0;
		},
		park() {
			z = !1, B = !1;
		}
	}), Ne = 0, Le = () => {
		Ne &&= (cancelAnimationFrame(Ne), 0);
	}, Re = () => {
		if (Ne = 0, N || P) return;
		let e = !1;
		for (let t of O.values()) {
			let n = t.pendingGeometry;
			if (!n) continue;
			n.polls += 1;
			let r = t.canvas, { boxes: i } = n, a = n.polls > 12 ? i.length - 1 : i.findLastIndex((e) => Math.abs(r.width - e.width) <= 1 && Math.abs(r.height - e.height) <= 1);
			a >= 0 && (i[a].write(), i.splice(0, a + 1), n.polls = 0), i.length ? e = !0 : t.pendingGeometry = null;
		}
		e ? Ne = requestAnimationFrame(Re) : fe !== 0 && W >= fe && he();
	}, ze = () => {
		if (!G || !K || z || q.active || !K.settled()) return !1;
		for (let e of O.values()) if (e.pendingGeometry) return !1;
		for (let e of O.values()) if (e.visible && !e.culled && v(e) && e.adapt.shown === null) return !1;
		return !0;
	};
	function Be(e) {
		i.mark("liquid-glass:first-present"), W = e, fe !== 0 && e >= fe && !Ne && he();
		for (let t of O.values()) t.enterFrom > 0 && e >= t.enterFrom && (t.enterFrom = -1, t.element.setAttribute("data-lg-entered", "")), !t.labelsShown && t.options.labelsInGlass && t.labelsFrom !== 0 && e >= t.labelsFrom && (t.labelsShown = !0, t.element.setAttribute("data-lg-labels", ""));
	}
	let Ve = (e) => e instanceof Element && (e.hasAttribute("data-lg-canvas") || e.closest("[data-lg-ignore]") !== null), He = new MutationObserver((e) => {
		let t = !1, n = !1;
		for (let r of e) {
			if (Ve(r.target) || r.type === "attributes" && (r.attributeName?.startsWith("data-lg-") ?? !1)) continue;
			t = !0;
			let e = r.target;
			if (r.type === "childList") H += 1, L = !0, n = !0;
			else if (e instanceof HTMLElement) {
				if (r.attributeName === "style" && Ht(r.oldValue, e.getAttribute("style"))) continue;
				H += 1;
				let t = O.get(e);
				t ? (t.cssRadii = null, t.styleDirty = !0) : !n && e.querySelector("[data-lg-surface]") && (L = !0, n = !0);
			} else H += 1;
		}
		if (t) {
			if (q.hint(), n) for (let e of O.values()) e.styleDirty = !0;
			I = !0, Z.requestFrame();
		}
	});
	He.observe(t, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeOldValue: !0
	});
	let Ue = typeof ResizeObserver < "u" ? new ResizeObserver((e) => {
		H += 1;
		for (let t of e) {
			let e = t.target instanceof HTMLElement ? O.get(t.target) : void 0;
			e && (e.cssRadii = null, e.styleDirty = !0);
		}
		I = !0, Z.requestFrame();
	}) : null, We = new AbortController(), Ge = {
		passive: !0,
		capture: !0,
		signal: We.signal
	}, Ke = () => {
		H += 1, se = performance.now(), I = !0, Z.requestFrame();
	};
	window.addEventListener("scroll", Ke, Ge);
	let qe = () => {
		H += 1;
	};
	for (let e of [
		"contentvisibilityautostatechange",
		"change",
		"focusin",
		"focusout",
		"hashchange",
		"toggle",
		"transitionend",
		"transitioncancel",
		"animationend",
		"animationcancel"
	]) window.addEventListener(e, qe, Ge);
	window.addEventListener("resize", Ke, Ge), window.visualViewport?.addEventListener("resize", Ke, Ge), window.visualViewport?.addEventListener("scroll", Ke, Ge), window.addEventListener("touchstart", () => {
		oe = !0, J.pin(!0), J.wake();
	}, Ge);
	let Ye = (e) => {
		e.touches.length > 0 || (oe = !1, J.pin(!1), J.wake());
	};
	window.addEventListener("touchend", Ye, Ge), window.addEventListener("touchcancel", Ye, Ge);
	let Xe = () => {
		if (c === "auto") {
			for (let e of O.values()) e.element.setAttribute("data-lg-appearance", _(e));
			R = !0, Z.requestFrame();
		}
	};
	a.addEventListener?.("change", Xe);
	let Ze = (e, t) => {
		let { size: n } = e;
		return e.options.radius === null ? (e.cssRadii ??= Wt(t ?? getComputedStyle(e.element), n.width, n.height), e.cssRadii) : lt(e.options.radius, n);
	}, Y = (e, t) => {
		let { element: n } = e, r = n.offsetWidth, i = n.offsetHeight;
		if (!n.isConnected || r <= 0 || i <= 0) {
			n.isConnected || (e.computedStyle = null), e.visible = !1, e.styleDirty = !0;
			return;
		}
		let a = e.computedStyle ??= getComputedStyle(n), o = !e.visible || e.styleDirty || e.visibilityChecked !== H;
		if (o && (e.visibilityChecked = H), !Gt(o ? n : mn, a)) {
			e.visible = !1, e.styleDirty = !0;
			return;
		}
		let s = e.measured;
		e.visible = !0;
		let c = r !== e.size.width || i !== e.size.height;
		c && (e.size = {
			width: r,
			height: i
		}, e.cssRadii = null, e.styleDirty = !0);
		let l = e.border;
		(l.left !== n.clientLeft || l.top !== n.clientTop) && (e.border = {
			left: n.clientLeft,
			top: n.clientTop
		}), e.screen = it(n.getBoundingClientRect()), (e.styleDirty || e.host === "sibling") && (e.styleDirty = !1, e.host = Qt(a) && a.position !== "sticky" ? "sibling" : "child", e.style = e.host === "sibling" ? a : null, e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		});
		let u = e.screen, d = hn + e.reach;
		if (e.opacity = u.x + u.width < -d || u.y + u.height < -d || u.x > ie + d || u.y > ae + d ? NaN : Yt(n, t, a), c || !s || e.options.radius === null) {
			let t = Ze(e, a);
			(c || t.some((t, n) => t !== e.radii[n])) && (e.radii = t, e.shapes = null);
		}
		e.measured = !0;
	}, $e = (e) => {
		let t = e.options.material ?? l, n = _(e), r = Math.round(e.size.width), i = Math.round(e.size.height), a = x(e).rgba, { floating: o, overhang: s, lensHeight: c, shadowLift: d } = e.options, f = v(e), { mix: p, shown: m, tone: h, labels: g } = e.adapt, b = f ? m : null, S = f && y(e.adaptParent ?? e), C = e.materialInputs, w = C.kind === t && C.tintAmount === u && C.look === n && C.width === r && C.height === i && dn(C.tint, a) && C.floating === o && C.flipping === S && C.mix === p && (C.levels === b || C.levels !== null && b !== null && C.levels.luma === b.luma && C.levels.contrast === b.contrast && C.levels.bright === b.bright && C.levels.detail === b.detail) && C.tone === h && C.adapts === f && C.labels === g && C.shadowLift === d;
		if (e.material && w) return e.material;
		C.kind = t, C.tintAmount = u, C.look = n, C.width = r, C.height = i, C.tint = a, C.floating = o, C.flipping = S, C.mix = p, C.levels = b, C.tone = h, C.adapts = f, C.labels = g, C.shadowLift = d;
		let T = b ? `${b.luma.toFixed(3)},${b.contrast.toFixed(3)},${b.bright.toFixed(3)},${b.detail.toFixed(3)}` : "", E = `${t}|${String(u)}|${n}|${r}|${i}|${a?.join(",") ?? ""}|${o}|${S ? p.toFixed(3) : ""}|${T}|${h}|${f ? g.toFixed(3) : ""}|${d.toFixed(3)}`;
		if (!e.material || E !== e.materialKey) {
			let l = (e) => Je({
				kind: t,
				appearance: e,
				width: r,
				height: i,
				tint: a,
				floating: o,
				tintAmount: u,
				shadowLift: d
			}), m = S ? Fe(l("light"), l("dark"), p) : l(n);
			e.material = Ie(m, b, h, f ? g : void 0), e.materialKey = E, e.options.shadowLift > 0 && (e.lifted = !0);
			let _ = e.lifted ? Je({
				kind: t,
				appearance: n,
				width: r,
				height: i,
				tint: a,
				floating: !0,
				tintAmount: u
			}) : m, v = f ? Ie(_, {
				luma: 0,
				contrast: 1,
				bright: 0,
				detail: 1
			}, h) : _;
			e.reach = e.options.bleed ?? Qe(v, c) + Math.ceil(s);
		}
		return e.material;
	}, et = (e) => {
		if (e.shapes) return e.shapes;
		let t = [];
		for (let n of e.layers.values()) t.push(...n);
		let n = t.some((e) => e.role === "body"), r = e.options.smoothing;
		return e.shapes = [...e.options.body && !n ? [{
			role: "body",
			rect: {
				x: 0,
				y: 0,
				width: e.size.width,
				height: e.size.height
			},
			radii: e.radii,
			smoothing: r,
			lift: 0,
			magnify: 1,
			alpha: 1,
			merge: 0,
			tint: null,
			light: 0
		}] : [], ...t.map((e) => e.smoothing === void 0 ? {
			...e,
			smoothing: r
		} : e)], e.shapes;
	}, X = [], tt = 0, nt = 0, rt = null, at = !1, st = 1 / 60, ct = () => {
		let e = !1;
		for (let t of O.values()) if (m(t)) {
			e = !0;
			break;
		}
		e && !rt ? rt = on(window, () => Z.requestFrame()) : !e && rt && (rt.release(), rt = null);
	}, ut = (e, t) => {
		let n = !1, r = !1;
		for (let [i, a] of A) try {
			i(e, t) && (n = !0, a && (r = !0));
		} catch (e) {
			console.error(e);
		}
		return z = n, B = r, {
			moving: n,
			layoutMoving: r
		};
	}, gt = /* @__PURE__ */ new Map(), _t = /* @__PURE__ */ new Set(), vt = [
		0,
		0,
		0,
		0
	], bt = (e, t) => {
		st = t, b += 1, at = !1;
		let r = !1;
		for (let e of O.values()) if (!e.measured) {
			r = !0;
			break;
		}
		if (r) {
			gt.clear();
			for (let e of O.values()) e.measured || Y(e, gt);
			gt.clear();
		}
		let a = B, s = ut(e, t);
		if (F = !1, P || N || !G || !K) return !1;
		if (L) {
			L = !1, R = !0;
			let e = At([...O.keys()].filter((e) => e.isConnected));
			for (let t of O.values()) {
				t.rank = e.get(t.element) ?? 0;
				let n = t.element.parentElement?.closest("[data-lg-surface]");
				t.surfaceParent = (n instanceof HTMLElement ? O.get(n) : void 0) ?? null;
			}
		}
		let c = q.peek() || !(I || a || s.layoutMoving) && q.active;
		c && (H += 1);
		let l = I || a || s.layoutMoving || c;
		I = !1;
		let u = gt;
		u.clear();
		let d = !1;
		i.time(ht.measure, () => {
			for (let e of O.values()) (l || !e.measured) && (Y(e, u), d = !0);
		});
		let f = (e) => {
			let t = e.surfaceParent;
			return t?.visible && v(t) ? t : null;
		};
		(d || R) && (R = !1, ne(f));
		let p = _t;
		p.clear();
		let h = (e) => {
			if (p.has(e)) return;
			p.add(e);
			let n = ee.get(e)?.[0];
			e.adaptParent = f(e) ?? (n && n !== e ? n : null), e.adaptParent && h(e.adaptParent);
			let r = S(e), i = r.tintTone ?? r.appearance;
			if (!v(e)) (e.adapt.tone !== i || e.adapt.shown) && (e.adapt = {
				...Ce(r.appearance),
				tone: i,
				labels: +(i === "dark")
			});
			else {
				let n = Pe(e.adapt, r, t, o.matches), i = e.adaptParent?.adapt, a = n.state;
				e.adapt = i && (a.tone !== i.tone || a.mix !== i.mix || a.labels !== i.labels || a.pending !== i.pending || a.pendingFor !== i.pendingFor) ? {
					...a,
					tone: i.tone,
					mix: i.mix,
					labels: i.labels,
					pending: i.pending,
					pendingFor: i.pendingFor
				} : a, n.moving && (z = !0);
			}
			let a = v(e) ? e.adapt.tone : i, s = v(e) && e.adapt.labels !== +(a === "dark");
			s !== e.fading && (e.fading = s, X.push(() => {
				s ? e.element.setAttribute("data-lg-fading", "") : (e.element.removeAttribute("data-lg-fading"), K?.invalidate(e.element));
			})), a !== e.tone && (e.tone = a, X.push(() => {
				e.element.setAttribute("data-lg-tone", a), K?.invalidate(e.element);
				for (let t of e.toneListeners) t(a);
			}));
		};
		for (let e of O.values()) e.visible && h(e);
		w(), V = !0;
		try {
			K.flush();
		} finally {
			V = !1;
		}
		i.mark("liquid-glass:first-capture");
		let g = K.scrollDeltas();
		U = e, le && !Dn(g, ce) && (se = e, l || (I = !0, Z.requestFrame())), le = !1, ce = g;
		let _ = [], y = [], x = {
			width: window.innerWidth,
			height: window.innerHeight,
			dpr: window.devicePixelRatio || 1
		};
		ie = x.width, ae = x.height;
		let C = n.documentElement, T = C.scrollWidth - C.clientWidth <= tt + 1, E = C.scrollHeight - C.clientHeight <= nt + 1, D = 0, k = 0;
		for (let e of O.values()) {
			let t = e.element.hasAttribute("data-lg-hidden");
			if (!e.visible || t) {
				(t || e.host === "sibling") && e.canvas.style.display !== "none" && (X.push(() => e.canvas.style.display = "none"), e.placed = null);
				continue;
			}
			let n = $e(e);
			if (m(e)) {
				let t = e.screen, r = ln(e.lightAngle, cn(rt?.light ?? {}, t.x + t.width / 2, t.y + t.height / 2), st);
				e.lightAngle = r.angle, r.moving && (at = !0);
				let i = Math.round(r.angle * 1e3) / 1e3, a = e.specular;
				a && a.base === n && a.material.lightAngle === i || (a = e.specular = {
					base: n,
					material: {
						...n,
						lightAngle: i
					}
				}), n = a.material;
			}
			let r = e.reach, i = e.size.width > 0 ? e.screen.width / e.size.width : 1, a = e.size.height > 0 ? e.screen.height / e.size.height : 1, o = r, s = r;
			if (e.style?.position !== "fixed") {
				let t = (C.clientWidth - (e.screen.x + e.screen.width)) / (i || 1);
				T && (o = Math.min(r, Math.max(0, Math.floor(t)))), D = Math.max(D, (r - Math.max(0, t)) * i);
				let n = (C.clientHeight - (e.screen.y + e.screen.height)) / (a || 1);
				E && (s = Math.min(r, Math.max(0, Math.floor(n)))), k = Math.max(k, (r - Math.max(0, n)) * a);
			}
			let c = e.bleed;
			(c[0] !== r || c[1] !== o || c[2] !== s || c[3] !== r) && (e.bleed = [
				r,
				o,
				s,
				r
			]);
			let l = e.placedBleed;
			if (vt[0] = Math.max(e.bleed[0], l[0]), vt[1] = Math.max(e.bleed[1], l[1]), vt[2] = Math.max(e.bleed[2], l[2]), vt[3] = Math.max(e.bleed[3], l[3]), e.culled = e.pendingGeometry === null && !Zt(e.screen, e.size, vt, et(e), n.frost, x), e.culled) {
				e.host === "sibling" && e.canvas.style.display !== "none" && (X.push(() => e.canvas.style.display = "none"), e.placed = null), y.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			e.enterFrom === 0 && (e.enterFrom = M + 1), Number.isNaN(e.opacity) && (e.opacity = Yt(e.element, u)), e.placedBleed = e.bleed;
			let d = {
				id: e.id,
				rank: e.rank,
				screen: e.screen,
				size: e.size,
				opacity: e.opacity,
				bleed: e.bleed,
				labelsInGlass: e.options.labelsInGlass
			}, f = et(e);
			f !== e.sentShapes && (d.shapes = e.sentShapes = f), n !== e.sentMaterial && (d.material = e.sentMaterial = n), _.push(d);
			let { canvas: p, element: h, host: g } = e, v = nn(e.size, e.border, e.bleed, g, e.offset), b = e.style ? rn(e.style, e.size, e.bleed) : null, S = e.placed, w = S === null || S.left !== v.left || S.top !== v.top || S.width !== v.width || S.height !== v.height, O = g === "child" ? p.parentNode !== h || h.firstChild !== p : p.nextSibling !== h;
			if (w || S.host !== g || !fn(S.mirrored, b) || O) {
				let t = S !== null && !O && p.style.display !== "none";
				e.placed = {
					host: g,
					...v,
					mirrored: b
				};
				let n = () => {
					p.style.left = `${v.left}px`, p.style.top = `${v.top}px`, p.style.width = `${v.width}px`, p.style.height = `${v.height}px`;
				};
				X.push(() => {
					if (O && ($t(p, h, g), g === "child" && tn(p)), b && Object.assign(p.style, b), p.style.display = "", t && w) {
						let t = window.devicePixelRatio || 1, r = e.pendingGeometry ??= {
							boxes: [],
							polls: 0
						};
						r.boxes.length >= 12 && r.boxes.shift(), r.boxes.push({
							width: Math.min(8192, Math.max(1, Math.ceil(v.width * t))),
							height: Math.min(8192, Math.max(1, Math.ceil(v.height * t))),
							write: n
						}), Ne ||= requestAnimationFrame(Re);
					} else e.pendingGeometry = null, n();
				});
			}
		}
		tt = D, nt = k, M += 1;
		for (let e of O.values()) e.visible && !e.culled && e.options.labelsInGlass && e.labelsFrom === 0 && (e.labelsFrom = M);
		G.frame({
			sequence: M,
			time: e,
			viewport: x,
			scroll: g,
			surfaces: _,
			offscreen: y
		});
		for (let e of X.splice(0)) e();
		return u.clear(), p.clear(), at && (z = !0), de.length && ze() && (fe = M), !0;
	}, xt = (e) => {
		e.element.removeAttribute("data-lg-labels"), e.options.body && e.element.setAttribute("data-lg-fallback", "");
	};
	function Ct(e) {
		if (!(P || N)) {
			P = e, console.warn(`Liquid Glass is unavailable, surfaces fall back to a translucent background: ${e}`), Le(), J.destroy(), K?.destroy();
			for (let e of O.values()) xt(e);
			he();
		}
	}
	let Z = {
		root: t,
		telemetry: i,
		get material() {
			return l;
		},
		get appearance() {
			return h();
		},
		get reducedMotion() {
			return o.matches;
		},
		controllers: r,
		get error() {
			return P;
		},
		addSurface: (e, t = {}) => {
			let n = O.get(e);
			if (n) return n.handle.update(t), n.handle;
			let r = re++, i = !En.has(e.style.position) && getComputedStyle(e).position === "static", a = e.style.isolation, o = Xt(e);
			i && (e.style.position = "relative"), a || (e.style.isolation = "isolate"), e.setAttribute("data-lg-surface", ""), e.setAttribute("data-lg-appearance", t.appearance ?? h());
			let s = Sn(t.tint ?? null, e) ?? t.appearance ?? h();
			e.setAttribute("data-lg-tone", s);
			let c = {
				id: r,
				element: e,
				get size() {
					return l.size;
				},
				get radii() {
					return l.radii;
				},
				get smoothing() {
					return l.options.smoothing;
				},
				get tone() {
					return l.tone;
				},
				onTone(e) {
					return l.toneListeners.add(e), () => {
						l.toneListeners.delete(e);
					};
				},
				setShapes(e, t = "") {
					e.length === 0 ? l.layers.delete(t) : l.layers.set(t, e), l.shapes = null, Z.requestFrame();
				},
				update(t) {
					let n = l.options;
					"radius" in t && (n.radius = t.radius ?? null, l.cssRadii = null, l.styleDirty = !0, l.measured = !1), "smoothing" in t && (n.smoothing = un(t.smoothing)), "material" in t && (n.material = t.material ?? null), "tint" in t && (n.tint = t.tint ?? null), "bleed" in t && (n.bleed = t.bleed ?? null), "overhang" in t && (n.overhang = t.overhang ?? 0), "lensHeight" in t && (n.lensHeight = t.lensHeight ?? 0), "floating" in t && (n.floating = t.floating ?? !1), "appearance" in t && (n.appearance = t.appearance ?? null, e.setAttribute("data-lg-appearance", _(l))), "body" in t && (t.body ?? !0) !== n.body && (n.body = t.body ?? !0, K?.invalidate(e)), "adaptive" in t && (n.adaptive = t.adaptive ?? null), "shadowLift" in t && (n.shadowLift = t.shadowLift ?? 0), "specular" in t && (n.specular = t.specular ?? null, ct()), "labelsInGlass" in t && (t.labelsInGlass ?? !1) !== n.labelsInGlass && (n.labelsInGlass = t.labelsInGlass ?? !1, l.labelsShown = !1, l.labelsFrom = 0, e.removeAttribute("data-lg-labels"), K?.invalidate(e)), l.material = null, l.shapes = null, R = !0, Z.requestFrame();
				},
				remove() {
					if (O.has(e)) {
						O.delete(e), ct(), be.delete(r), l.toneListeners.clear(), l.computedStyle = null, Ue?.unobserve(e), !P && !N && G?.detach(r), o.remove(), a || (e.style.isolation = ""), i && (e.style.position = "");
						for (let t of [
							"data-lg-surface",
							"data-lg-labels",
							"data-lg-entered",
							"data-lg-fallback",
							"data-lg-appearance",
							"data-lg-tone",
							"data-lg-fading"
						]) e.removeAttribute(t);
						L = !0, N || K?.invalidate(e), Z.requestFrame();
					}
				}
			}, l = {
				id: r,
				element: e,
				canvas: o,
				options: {
					radius: t.radius ?? null,
					smoothing: un(t.smoothing),
					material: t.material ?? null,
					tint: t.tint ?? null,
					labelsInGlass: t.labelsInGlass ?? !1,
					bleed: t.bleed ?? null,
					overhang: t.overhang ?? 0,
					lensHeight: t.lensHeight ?? 0,
					floating: t.floating ?? !1,
					appearance: t.appearance ?? null,
					body: t.body ?? !0,
					adaptive: t.adaptive ?? null,
					shadowLift: t.shadowLift ?? 0,
					specular: t.specular ?? null
				},
				lightAngle: sn,
				specular: null,
				sentMaterial: null,
				sentShapes: null,
				lifted: t.liftable ?? !1,
				adapt: {
					...Ce(t.appearance ?? h()),
					tone: s,
					labels: +(s === "dark")
				},
				tone: s,
				adaptParent: null,
				fading: !1,
				toneListeners: /* @__PURE__ */ new Set(),
				layers: /* @__PURE__ */ new Map(),
				shapes: null,
				cssRadii: null,
				styleDirty: !0,
				surfaceParent: null,
				radii: ot({
					width: 0,
					height: 0
				}),
				size: {
					width: 0,
					height: 0
				},
				border: {
					left: 0,
					top: 0
				},
				screen: {
					x: 0,
					y: 0,
					width: 0,
					height: 0
				},
				opacity: 1,
				visible: !1,
				culled: !1,
				measured: !1,
				material: null,
				materialKey: "",
				materialInputs: {
					kind: null,
					tintAmount: void 0,
					look: null,
					width: NaN,
					height: NaN,
					tint: null,
					floating: !1,
					flipping: !1,
					mix: NaN,
					levels: null,
					tone: null,
					adapts: !1,
					labels: NaN,
					shadowLift: NaN
				},
				tintCache: {
					raw: null,
					dynamic: !1,
					rgba: null,
					tone: null,
					frame: -1
				},
				reach: 0,
				bleed: [
					0,
					0,
					0,
					0
				],
				placedBleed: [
					0,
					0,
					0,
					0
				],
				host: "child",
				offset: {
					left: 0,
					top: 0
				},
				style: null,
				computedStyle: null,
				visibilityChecked: -1,
				placed: null,
				pendingGeometry: null,
				enterFrom: 0,
				labelsShown: !1,
				labelsFrom: 0,
				rank: 0,
				handle: c
			};
			return O.set(e, l), ct(), be.set(r, l), Ue?.observe(e, { box: "border-box" }), L = !0, P ? xt(l) : (G?.attach(r, o), K?.invalidate(e)), Z.requestFrame(), G && K && De(), c;
		},
		surfaceOf(e) {
			return e instanceof HTMLElement ? O.get(e)?.handle ?? null : null;
		},
		animate(e, t) {
			return A.set(e, t?.movesLayout ?? !0), Z.requestFrame(), () => {
				A.delete(e);
			};
		},
		addSource(e) {
			if (K) return K.addSource(e);
			if (N || P) return () => {};
			let t = {
				element: e,
				stop: null
			};
			return _e.add(t), () => {
				_e.delete(t), t.stop?.();
			};
		},
		invalidate(e) {
			K?.invalidate(e), Z.requestFrame();
		},
		requestFrame() {
			N || P || (F = !0, J.wake());
		},
		get layoutChanged() {
			return I || B || q.peek();
		},
		drawn() {
			return N || P ? Promise.resolve() : new Promise((e) => {
				de.push(e), M > 0 && W >= M && ze() ? he() : Z.requestFrame();
			});
		},
		configure(e) {
			e.material !== void 0 && (l = e.material), "tintAmount" in e && (u = e.tintAmount), e.appearance !== void 0 && (c = e.appearance), e.telemetry !== void 0 && i.setEnabled(e.telemetry), e.adaptive !== void 0 && (f = e.adaptive), e.specular !== void 0 && (p = e.specular, ct());
			for (let e of O.values()) e.material = null, e.element.setAttribute("data-lg-appearance", _(e));
			R = !0, e.backdrop !== d && "backdrop" in e && (d = e.backdrop, w(!0)), Z.requestFrame();
		},
		createDragPad(e, t) {
			return r ? St(e, t, {
				addSampler(e) {
					return j.add(e), () => j.delete(e);
				},
				wake: () => J.wake(),
				telemetry: i
			}) : null;
		},
		destroy() {
			if (!N) {
				N = !0, Le(), he();
				for (let e of O.values()) e.handle.remove();
				J.destroy(), P || K?.destroy(), ve?.(), ye?.(), G?.dispose(), He.disconnect(), Ue?.disconnect(), q.destroy(), We.abort(), a.removeEventListener?.("change", Xe), Oe?.remove(), ke?.remove(), A.clear(), j.clear(), _e.clear(), T.length = 0, ee.clear(), X.length = 0, gt.clear(), _t.clear(), be.clear();
			}
		}
	};
	return J.wake(), Cn ? Se(Cn.createRenderClient, Cn.createCapture) : Promise.all([import("./client-B89AOTJQ.js"), import("./capture-dEkk0D9e.js")]).then(([e, t]) => {
		wn(e.createRenderClient, t.createCapture), Se(e.createRenderClient, t.createCapture);
	}, (e) => Ct(`The glass engine failed to load: ${e instanceof Error ? e.message : String(e)}`)), Z;
}
var En = /* @__PURE__ */ new Set([
	"relative",
	"absolute",
	"fixed",
	"sticky"
]);
function Dn(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
	return !0;
}
// src/motion/shape.ts
var On = (e, t, n, r = {}) => ({
	role: e,
	rect: t,
	radii: n,
	lift: r.lift ?? 0,
	magnify: r.magnify ?? 1,
	alpha: r.alpha ?? 1,
	merge: r.merge ?? 0,
	tint: r.tint ?? null,
	light: r.light ?? 0,
	...r.stretchLabels && { stretchLabels: !0 },
	...r.selectionColor && { selectionColor: r.selectionColor },
	...r.smoothing === void 0 ? {} : { smoothing: r.smoothing }
});
function kn(e, t, n = .001) {
	if (e.length !== t.length) return !1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r], a = t[r];
		if (!i || !a || i.role !== a.role || i.tint !== a.tint || i.selectionColor !== a.selectionColor || i.stretchLabels !== a.stretchLabels || i.smoothing !== a.smoothing || Math.abs(i.rect.x - a.rect.x) > n || Math.abs(i.rect.y - a.rect.y) > n || Math.abs(i.rect.width - a.rect.width) > n || Math.abs(i.rect.height - a.rect.height) > n || Math.abs(i.radii[0] - a.radii[0]) > n || Math.abs(i.radii[1] - a.radii[1]) > n || Math.abs(i.radii[2] - a.radii[2]) > n || Math.abs(i.radii[3] - a.radii[3]) > n || Math.abs(i.lift - a.lift) > n || Math.abs(i.magnify - a.magnify) > n || Math.abs(i.alpha - a.alpha) > n || Math.abs(i.merge - a.merge) > n || Math.abs(i.light - a.light) > n) return !1;
	}
	return !0;
}
// src/core/rubber-band.ts
function An(e, t, n = .55) {
	return !(t > 0) || e === 0 ? 0 : Math.sign(e) * (1 - 1 / (Math.abs(e) * n / t + 1)) * t;
}
function jn(e, t, n = .55) {
	if (!(t > 0) || e === 0) return 0;
	let r = Math.abs(e);
	return r >= t ? Math.sign(e) * Infinity : Math.sign(e) * r / (n * (1 - r / t));
}
function Mn(e, t, n, r, i = n) {
	let a = e.x < t.x ? e.x - t.x : e.x > t.x + t.width ? e.x - t.x - t.width : 0, o = e.y < t.y ? e.y - t.y : e.y > t.y + t.height ? e.y - t.y - t.height : 0;
	return {
		x: An(a, n, r),
		y: An(o, i, r)
	};
}
// src/motion/stretch.ts
var Nn = () => ({
	x: d(0),
	y: d(0)
});
function Pn(e, t, n, r, i = f.limit, a = i) {
	let o = Mn(t, n, i, f.resistance, a);
	(o.x !== e.x.target || e.x.active) && c(e.x, o.x, r), (o.y !== e.y.target || e.y.active) && c(e.y, o.y, r);
}
function Fn(e, t) {
	c(e.x, 0, t), c(e.y, 0, t);
}
function In(e, t) {
	p(e, t) && Math.abs(e.value - e.target) < .005 && Math.abs(e.velocity) < .1 && a(e, e.target);
}
function Ln(e, t) {
	In(e.x, t), In(e.y, t);
}
var Rn = (e) => e.x.active || e.y.active;
function zn(e, t, n, r, i = .5, a = .5) {
	let o = t.x.value, s = t.y.value, c = 1 / (1 + Math.abs(s) / Math.max(e.height, 1e-6) * f.squeeze), l = 1 / (1 + Math.abs(o) / Math.max(e.width, 1e-6) * f.squeeze);
	return {
		x: e.x + e.width / 2 + o * i,
		y: e.y + e.height / 2 + s * a,
		width: (e.width * n + Math.abs(o)) * c,
		height: (e.height * r + Math.abs(s)) * l
	};
}
// src/motion/press.ts
function Bn(e) {
	return e > 0 ? 1 + Y(e * (n.scale - 1), n.minimumGrow, n.measuredSize * (n.scale - 1)) / e : 1;
}
function Vn(e = {}) {
	let t = {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	}, r = x(), i = D(), o = Nn(), s = e.pullLimit ?? n.pullLimit, c = () => e.reducedMotion?.() ?? !1;
	return {
		get pressed() {
			return T(i);
		},
		size(e, n) {
			t = {
				x: 0,
				y: 0,
				width: e,
				height: n
			};
		},
		press() {
			O(i), c() || S(r, n.lift);
		},
		move(e) {
			T(i) && !c() && Pn(o, e, t, n.follow, Math.min(s, t.width * .45), Math.min(s, t.height * .45));
		},
		release() {
			T(i) && (C(r, n.lift), Fn(o, n.settle)), w(i);
		},
		advance(s) {
			ne(i, s), c() ? (a(o.x, 0), a(o.y, 0), a(r.value, 0), r.phase = "resting") : (y(r, s, n.lift), Ln(o, s));
			let l = 1 + ((e.scale ?? Bn(t.width)) - 1) * r.value.value;
			return {
				body: X(zn(t, o, l, l, n.drift, n.drift)),
				scale: l,
				light: i.value,
				moving: ee(i) || te(r) || Rn(o)
			};
		}
	};
}
var Hn = (e, t) => [On("body", e.body, st(ct(t, e.scale), e.body), {
	light: e.light,
	stretchLabels: !0
})], Un = () => ({
	stretch: 0,
	rate: 0,
	pace: 0
});
function Wn(e, t, n, r) {
	if (r <= 0) return;
	let i = Math.min(1, Math.abs(t) / n.fastAt), a = n.jolt * Math.min(0, i - e.pace), o = u(e.stretch, e.rate + a, i * n.fastest, n.spring, r);
	e.stretch = Y(o.value, n.narrowest, n.widest), e.rate = o.rate, e.pace = i, i === 0 && !Gn(e) && (e.rate = 0, e.stretch = 0);
}
var Gn = (e) => Math.abs(e.stretch) > 5e-4 || Math.abs(e.rate) > .005;
// src/motion/lens.ts
function Kn(e, t, n = {}) {
	let r = e, o = () => n.reducedMotion?.() ?? !1, s = n.profile === "segmented", l = s ? h : j, { minLiftMs: u, magnify: g, outsetAlong: _, outsetAcross: v } = l, b = (e, t) => {
		o() ? a(I.x, e) : c(I.x, e, t);
	}, T = (e) => {
		let t = r.segments[Y(e, 0, Math.max(0, r.segments.length - 1))];
		return t ? t.x + t.width / 2 : r.bar.x + r.bar.width / 2;
	}, k = () => T(0) > T(r.segments.length - 1), M = () => T(k() ? r.segments.length - 1 : 0), N = () => T(k() ? 0 : r.segments.length - 1), P = (e) => {
		let t = r.segments, n = {
			width: r.bar.height,
			height: r.bar.height,
			y: r.bar.y + r.bar.height / 2
		};
		if (t.length === 0) return n;
		let i = k(), a = (e) => {
			let n = t[i ? t.length - 1 - e : e] ?? t[0];
			return {
				c: n.x + n.width / 2,
				width: n.width,
				height: n.height,
				y: n.y + n.height / 2
			};
		}, o = a(0);
		if (e <= o.c || t.length === 1) return o;
		for (let n = 1; n < t.length; n += 1) {
			let t = a(n);
			if (e <= t.c) {
				let n = t.c > o.c ? (e - o.c) / (t.c - o.c) : 0;
				return {
					width: o.width + (t.width - o.width) * n,
					height: o.height + (t.height - o.height) * n,
					y: o.y + (t.y - o.y) * n
				};
			}
			o = t;
		}
		return o;
	}, F = (e) => {
		let t = I.selected, n = Infinity;
		return r.segments.forEach((i, a) => {
			if (r.disabled?.[a]) return;
			let o = Math.abs(T(a) - e);
			o < n && (n = o, t = a);
		}), t;
	}, I = {
		selected: t,
		touch: { phase: "idle" },
		finger: {
			originX: 0,
			drag: 0,
			pointerY: null
		},
		x: d(T(t)),
		lift: x(),
		bar: {
			grow: d(0),
			pull: Nn(),
			light: D()
		},
		deform: Un(),
		hover: {
			index: null,
			alpha: d(0),
			x: d(T(t))
		},
		pressedAt: 0,
		liftHoldUntil: null
	}, L = () => I.touch.phase === "pressed" || I.touch.phase === "dragging", R = () => {
		I.liftHoldUntil = null, C(I.lift, l.lift);
	}, z = () => {
		if (o()) return;
		let { finger: e } = I, t = {
			x: e.originX + e.drag,
			y: e.pointerY ?? r.bar.y + r.bar.height / 2
		};
		s ? Pn(I.bar.pull, t, r.bar, l.follow, f.segmentLimit, 0) : Pn(I.bar.pull, t, r.bar, l.follow, f.limit, f.crossLimit);
	}, B = (e, t) => {
		I.touch.phase === "idle" && (I.touch = { phase: "settling" }), I.selected = e, b(T(e), t);
	}, V = () => {
		let e = I.hover.index;
		return !s || e === null || L() || I.lift.value.value > .001 || e === I.selected || e < 0 || e >= r.segments.length || r.disabled?.[e] ? null : e;
	}, H = (e) => {
		let { alpha: t, x: n } = I.hover, r = V();
		if (r !== null) {
			let e = T(r);
			o() || t.value <= .001 ? a(n, e) : n.target !== e && c(n, e, m.slide);
		}
		let i = r === null ? 0 : 1;
		o() ? a(t, i) : t.target !== i && c(t, i, m.fade), p(t, e), p(n, e);
	};
	return {
		get selected() {
			return I.selected;
		},
		get touching() {
			return L();
		},
		get dragging() {
			return I.touch.phase === "dragging";
		},
		layout(e) {
			r = e, I.selected = Y(I.selected, 0, Math.max(0, e.segments.length - 1)), !L() && !I.x.active ? a(I.x, T(I.selected)) : L() || c(I.x, T(I.selected), I.x.params ?? l.tap);
		},
		hover(e) {
			I.hover.index = e;
		},
		press(e, t, n = performance.now()) {
			I.touch = {
				phase: "pressed",
				index: e
			}, I.pressedAt = n, I.liftHoldUntil = null, I.finger = {
				originX: t.x,
				drag: 0,
				pointerY: null
			};
			let r = T(e);
			I.x.target !== r && b(r, l.tap), o() || (a(I.hover.alpha, 0), S(I.lift, l.lift), s || (O(I.bar.light), c(I.bar.grow, 1, j.growRise)));
		},
		move(e) {
			let t = I.touch;
			if (t.phase !== "pressed" && t.phase !== "dragging") return;
			I.finger.pointerY = e.y;
			let n = t.index, r = e.x - I.finger.originX, i = l.followSlopPx;
			t.phase === "pressed" && Math.abs(r) < i || (I.touch = {
				phase: "dragging",
				index: n
			}, I.finger.drag = r, b(Y(T(n) + r, M(), N()), l.follow)), z();
		},
		release(e, t = performance.now()) {
			let n = I.touch, i = n.phase === "dragging", a = n.phase === "pressed" || n.phase === "dragging" ? n.index : null, d = I.selected;
			I.touch = { phase: "settling" }, s || (w(I.bar.light), I.bar.grow.target !== 0 && c(I.bar.grow, 0, j.growFall)), o() || Fn(I.bar.pull, j.recoil), e && a !== null && i ? B(F(T(a) + I.finger.drag), l.snap) : e && a !== null && !r.disabled?.[a] ? B(a, l.tap) : b(T(I.selected), l.tap);
			let f = I.selected !== d && !o() ? I.pressedAt + u : 0;
			return t < f ? I.liftHoldUntil = f : I.lift.phase !== "resting" && R(), I.selected;
		},
		select(e, t = !0) {
			L() || (!t || o() ? (I.selected = e, a(I.x, T(e))) : (e !== I.selected || I.x.target !== T(e)) && (B(e, l.tap), R()));
		},
		advance(e, t) {
			o() && (I.liftHoldUntil = null, I.lift.phase = "resting", a(I.lift.value, 0), a(I.x, I.x.target), a(I.bar.grow, 0), a(I.bar.pull.x, 0), a(I.bar.pull.y, 0), I.deform.stretch = I.deform.rate = I.deform.pace = 0), I.liftHoldUntil !== null && t >= I.liftHoldUntil && R(), y(I.lift, e, l.lift);
			let n = Y(I.lift.value.value, 0, 1);
			for (let t = Math.min(e, .1); t > 0; t -= 1 / 120) {
				let e = Math.min(t, 1 / 120);
				p(I.x, e), Wn(I.deform, n > 0 ? I.x.velocity : 0, s ? A : re, e);
			}
			I.touch.phase === "settling" && !I.x.active && (I.touch = { phase: "idle" }), ne(I.bar.light, e), H(e);
			let c = I.deform.stretch * n, u = s ? i : E, d = I.x.value, m = P(d), h = m.width + 2 * _ * m.height * n, b = m.height * (1 + 2 * v * n), x = Y(n / .32, 0, 1), S = Y(1 - n / .55, 0, 1);
			p(I.bar.grow, e);
			let C = 1 + (j.pressWidth - 1) * I.bar.grow.value, w = 1 + (j.pressHeight - 1) * I.bar.grow.value;
			Ln(I.bar.pull, e);
			let T = r.bar, D = s ? {
				x: T.x + T.width / 2,
				y: T.y + T.height / 2,
				width: T.width,
				height: T.height
			} : zn(T, I.bar.pull, C, w, f.drift), O = T.x + T.width / 2, k = T.y + T.height / 2, M = D.width / Math.max(T.width, 1e-6), N = D.height / Math.max(T.height, 1e-6), F = s ? I.bar.pull.x.value : 0, L = X({
				x: D.x + (d - O) * M + F / 2,
				y: D.y + (m.y - k) * N,
				width: h * (1 + c) * (M / C) + Math.abs(F),
				height: b * (1 - u * c) * (N / w)
			}), z = I.hover.x.value, B = P(z), V = Y(I.hover.alpha.value, 0, 1), ie = {
				x: D.x + (z - O) * M,
				y: D.y + (B.y - k) * N,
				width: B.width * M,
				height: B.height * N
			}, ae = Rn(I.bar.pull) || I.bar.grow.active || te(I.lift) || I.x.active || ee(I.bar.light) || Gn(I.deform) || I.liftHoldUntil !== null || I.hover.alpha.active || I.hover.x.active;
			return {
				bar: X(D),
				barLight: I.bar.light.value,
				pill: L,
				pillAlpha: S,
				lens: L,
				lensAlpha: x,
				lift: n,
				magnify: 1 + (g - 1) * n,
				hoverPill: V > .001 ? X(ie) : null,
				hoverAlpha: V,
				selected: I.selected,
				moving: ae
			};
		}
	};
}
function qn(e, t) {
	let n = t.bar === "capsule" ? lt("capsule", e.bar) : ct(lt(t.bar, t.restBar), Math.min(e.bar.width / Math.max(t.restBar.width, 1e-6), e.bar.height / Math.max(t.restBar.height, 1e-6))), r = [On("body", e.bar, n, {
		light: e.barLight,
		selectionColor: t.selectionColor
	})];
	return e.hoverPill && e.hoverAlpha > .001 && r.push(On("pill", e.hoverPill, Jn(e.bar, e.hoverPill, n, t.segment), { alpha: e.hoverAlpha * m.ink })), e.pillAlpha > .001 && r.push(On("pill", e.pill, Jn(e.bar, e.pill, n, t.segment), { alpha: e.pillAlpha })), e.lensAlpha > .001 && r.push(On("lens", e.lens, lt("capsule", e.lens), {
		alpha: e.lensAlpha,
		lift: e.lift,
		magnify: e.magnify
	})), r;
}
function Jn(e, t, n, r) {
	if (r !== null) return lt(r, t);
	let i = Math.max(0, Math.min(t.y - e.y, e.y + e.height - t.y - t.height)), a = Math.min(t.width, t.height) / 2;
	return [
		Math.min(a, Math.max(0, n[0] - i)),
		Math.min(a, Math.max(0, n[1] - i)),
		Math.min(a, Math.max(0, n[2] - i)),
		Math.min(a, Math.max(0, n[3] - i))
	];
}
function Yn(e, t) {
	let n = Math.max(0, ...e.segments.map((e) => e.height)), r = e.bar, a = t === "tabBar", { outsetAcross: o, outsetAlong: s } = a ? j : h, c = a ? re : A, l = a ? E : i, u = n * (1 + 2 * o), d = u * (1 - l * c.narrowest), p = 0;
	for (let t of [e.segments[0], e.segments[e.segments.length - 1]]) {
		if (!t) continue;
		let e = (t.width + 2 * s * t.height) * (1 + c.widest) / 2, n = t.x + t.width / 2;
		p = Math.max(p, e - Math.min(n - r.x, r.x + r.width - n));
	}
	return a ? (p += r.width * (j.pressWidth - 1) / 2 + f.limit * (f.drift + .5), p = Math.max(p, (d - r.height) / 2 + f.crossLimit)) : p += f.segmentLimit, {
		lensHeight: Math.ceil(u),
		overhang: Math.ceil(Math.max(0, (d - r.height) / 2, p) + 3)
	};
}
// src/motion/highlight.ts
function Xn(e = {}) {
	let t = d(), n = d(), r = d(), i = d(), o = d(0), s = [
		t,
		n,
		r,
		i
	], l, u = !1, f = (e, t) => {
		let n = [
			e.x,
			e.y,
			e.width,
			e.height
		];
		s.forEach((e, r) => {
			let i = n[r] ?? 0;
			t ? c(e, i, b.slide) : a(e, i);
		});
	};
	return {
		target(s, d) {
			if (!s) {
				u && c(o, 0, b.fade), u = !1, l = void 0;
				return;
			}
			let p = e.reducedMotion?.() ?? !1;
			if (o.value < .01 && !u) f(s, !1);
			else if (d !== void 0 && d === l) {
				let e = s.x - t.target, o = s.y - n.target;
				(e !== 0 || o !== 0 || s.width !== r.target || s.height !== i.target) && (t.value += e, n.value += o, t.target = s.x, n.target = s.y, t.active || a(t, s.x), n.active || a(n, s.y), c(r, s.width, b.slide), c(i, s.height, b.slide), p && f(s, !1));
			} else f(s, !p);
			l = d, u || c(o, 1, b.fade), u = !0;
		},
		advance(e) {
			let a = !1;
			for (let t of s) a = p(t, e) || a;
			a = p(o, e) || a;
			let c = (e, t) => {
				let n = e.target - e.value;
				return e.velocity * n <= 0 ? 0 : Math.sign(n) * Math.min(Math.abs(n), Math.abs(e.velocity) * b.leadSeconds, t * b.maxLead);
			}, l = c(t, r.value), u = c(n, i.value);
			return {
				rect: {
					x: t.value + Math.min(l, 0),
					y: n.value + Math.min(u, 0),
					width: r.value + Math.abs(l),
					height: i.value + Math.abs(u)
				},
				alpha: Math.max(0, Math.min(1, o.value)),
				moving: a
			};
		}
	};
}
var Zn = (e, t, n = null, r = null) => {
	if (e.alpha <= .001) return [];
	let i = lt(t, e.rect), a = r ? ut(e.rect, r.size, r.radii, i) : i;
	return [On("pill", e.rect, a, {
		alpha: e.alpha,
		tint: n
	})];
};
// src/motion/thumb.ts
function Qn(t = {}) {
	let n = x(), r = d(), i = !1, o = 0, s = null, l = null;
	return {
		get pressed() {
			return i;
		},
		press(t) {
			i || (i = !0, o = t, s = t + e.minLiftMs, S(n, e.lift));
		},
		release(e) {
			i && (i = !1, s = Math.max(e, s ?? e));
		},
		advance(u, d, f) {
			let m = t.reducedMotion?.() ?? !1;
			m ? (a(n.value, +!!i), n.phase = i ? "peaked" : "resting", a(r, 0), s = null) : (!i && s !== null && d >= s && (y(n, Math.max(0, s - o) / 1e3, e.lift), C(n, e.lift), o = s, s = null), y(n, Math.max(0, d - o) / 1e3, e.lift)), o = d;
			let h = Y(n.value.value, 0, 1), g = l !== null && u > 0 ? Math.abs(f - l) / u : 0;
			l = f;
			let _ = Math.min(e.stretchMax, g * e.stretchPerSpeed) * h;
			return !m && h > 0 ? (_ !== r.target && c(r, _, e.stretchSpring), p(r, u)) : (r.active || r.value !== 0) && a(r, 0), {
				progress: h,
				stretch: Y(r.value, -e.stretchMax, e.stretchMax) * h,
				moving: te(n) || !i && s !== null || r.active
			};
		}
	};
}
function $n(t, n, i = !1, a = "switch") {
	let o = i ? t.height : t.width, s = i ? t.width : t.height, c = n.lensOffset ?? 0, l = (a === "slider" ? r.growX * o : e.growX * s) * n.progress, u = (a === "slider" ? r.growY : e.growY) * s * n.progress, d = i ? {
		x: -u,
		y: c - l,
		width: t.width + u * 2,
		height: t.height + l * 2
	} : {
		x: c - l,
		y: -u,
		width: t.width + l * 2,
		height: t.height + u * 2
	}, f = 1 + n.stretch, p = 1 / f;
	return i ? nt(d, p, f) : nt(d, f, p);
}
function er(e, t, n = !1, r = "switch") {
	if (t.progress <= .001) return [];
	let i = $n(e, t, n, r);
	return [On(r === "slider" ? "slider" : "thumb", i, lt("capsule", i), {
		alpha: Math.min(1, t.progress),
		lift: t.progress
	})];
}
// src/motion/switch.ts
function tr(t, n = {}) {
	let r = {
		width: 0,
		travel: 0,
		rtl: !1
	}, i = t, o = d(+!!t), s = Qn(n), l = null, u = () => n.reducedMotion?.() ?? !1, f = (t, n = !1) => {
		u() ? a(o, t) : (o.active || t !== o.value) && c(o, t, n ? e.follow : e.travel);
	}, m = (t) => {
		if (!l) return i;
		if (!l.oppositeHalf) return t >= r.width / 2 !== r.rtl;
		let n = (t - l.x) * (r.rtl ? -1 : 1);
		return l.start ? n >= -r.width * e.dragCommit : n > r.width * e.dragCommit;
	};
	return {
		get pressed() {
			return s.pressed;
		},
		layout(e) {
			r = e;
		},
		setChecked(e, t = !0) {
			i = e, l || (t ? f(Number(e)) : a(o, +!!e));
		},
		press(e, t) {
			if (l) return;
			let n = e >= r.width / 2 !== r.rtl;
			l = {
				x: e,
				origin: o.value,
				start: i,
				oppositeHalf: n !== i,
				moved: !1,
				landing: i
			}, s.press(t);
		},
		drag(t) {
			if (!l || (l.moved ||= Math.abs(t - l.x) > e.dragSlop, !l.moved) || (l.landing = m(t), r.travel <= 0)) return;
			let n = (t - l.x) * (r.rtl ? -1 : 1), i = l.origin + n / r.travel, a = Y(i, 0, 1), o = u() ? 0 : An(i - a, e.pullLimit);
			f(a + o, !0);
		},
		release(e, t) {
			let n = l;
			if (!n) return null;
			if (l = null, s.release(t), !e) return f(Number(i)), null;
			let r = n.moved ? n.landing : !i;
			return f(Number(r)), r;
		},
		advance(t, n) {
			u() && o.active && a(o, o.target);
			let c = r.travel * (r.rtl ? -1 : 1), d = Math.min(t, .1), f;
			do {
				let e = Math.min(d, 1 / 120);
				p(o, e), d -= e, f = s.advance(e, n - d * 1e3, o.value * c);
			} while (d > 0);
			let m = o.value - Y(o.value, 0, 1), h = Math.min(1, Math.abs(m) / e.pullLimit), g = o.value * c;
			return {
				...f,
				stretch: Math.min(e.stretchMax, f.stretch + h * f.progress * e.stretchMax),
				position: o.value,
				offset: g,
				on: l?.moved ? l.landing : i,
				moving: o.active || f.moving
			};
		}
	};
}
// src/motion/slider.ts
function nr(e = {}) {
	let t = x(), n = d(), i = d(), { deform: o } = r, s = {
		value: 0,
		rate: 0
	}, l = s, f = Un(), m = 1, h = !1, g = !1, _ = 0;
	return {
		get pressed() {
			return h;
		},
		press(e, n = !1) {
			h || (h = !0, m = n ? -1 : 1, _ = e, S(t, r.lift));
		},
		release(e) {
			h && (h = !1, y(t, Math.max(0, e - _) / 1e3, r.lift), _ = e, C(t, r.lift));
		},
		advance(d, v, b, x = 0) {
			let S = e.reducedMotion?.() ?? !1;
			if (S) a(t.value, +!!h), t.phase = h ? "peaked" : "resting", a(i, 0);
			else {
				y(t, Math.max(0, v - _) / 1e3, r.lift), _ = Math.max(_, v);
				let e = h ? An(x, r.pullLimit) : 0;
				e !== i.target && c(i, e, r.edge), p(i, d);
			}
			let C = Y(t.value.value, 0, 1);
			if (!g || S || !h && !n.active && !te(t) ? a(n, b) : b !== n.target && c(n, b, r.follow), g = !0, S || C === 0) p(n, d), l = s, f.stretch = f.rate = f.pace = 0;
			else {
				let e = Math.min(d, .1), t = n.velocity;
				p(n, e);
				for (let r = e; r > 0; r -= 1 / 120) {
					let i = Math.min(r, 1 / 120), a = n.velocity + (t - n.velocity) * (r / e);
					l = u(l.value, l.rate, a * m, o.spring, i), Wn(f, a, o, i);
				}
				!n.active && Math.abs(l.value * o.lag) < .01 && Math.abs(l.rate * o.lag) < .1 && (l = s);
			}
			let w = n.velocity * m, T = Y((l.value - w) * o.lag, -o.maxOffset, o.maxOffset), E = Math.abs(i.value) / r.pullLimit, D = Y(f.stretch + E * r.pullStretch, o.narrowest, o.widest);
			return {
				progress: C,
				position: n.value,
				lensOffset: T * C,
				pull: i.value,
				stretch: D * C,
				moving: te(t) || n.active || i.active || Gn(f) || l !== s
			};
		}
	};
}
// src/react/engine.ts
var rr = /* @__PURE__ */ P({
	computedRadii: () => Wt,
	createGlassScene: () => Tn,
	createHighlightMachine: () => Xn,
	createLensMachine: () => Kn,
	createPressMachine: () => Vn,
	createSliderMachine: () => nr,
	createSwitchMachine: () => tr,
	highlightShapes: () => Zn,
	lensRoom: () => Yn,
	lensShapes: () => qn,
	press: () => n,
	pressShapes: () => Hn,
	primeEngineModules: () => wn,
	resolveColor: () => pe,
	resolveRadii: () => lt,
	sameShapes: () => kn,
	slider: () => r,
	thumb: () => e,
	thumbShapes: () => er
});
export { lt as A, mt as C, X as D, st as E, de as F, ue as I, et as M, at as N, rt as O, F as P, ht as S, ut as T, Mn as _, $n as a, Tn as b, Zn as c, qn as d, Vn as f, jn as g, An as h, Qn as i, nt as j, tt as k, Kn as l, Hn as m, nr as n, er as o, Bn as p, tr as r, Xn as s, rr as t, Yn as u, kn as v, ot as w, Ht as x, On as y };
