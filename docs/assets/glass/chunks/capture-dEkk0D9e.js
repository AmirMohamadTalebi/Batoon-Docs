import { F as e, I as t, P as n, x as r } from "./scene-0oCX2wJL.js";
// src/capture/snapshot.ts
var i = /* @__PURE__ */ new WeakSet();
function a(e) {
	let t = e.transferToImageBitmap();
	return i.add(t), t;
}
function o(e) {
	return i.has(e);
}
// src/capture/bitmaps.ts
var s = 8388608, c = 512, l = class {
	onReady;
	byKey = /* @__PURE__ */ new Map();
	idle = /* @__PURE__ */ new Set();
	idleDrawn = /* @__PURE__ */ new Set();
	drawn = /* @__PURE__ */ new WeakSet();
	idlePixels = 0;
	nextId = 1;
	uploads = /* @__PURE__ */ new Map();
	releases = [];
	sent = /* @__PURE__ */ new Set();
	disposed = !1;
	producing = 0;
	constructor(e) {
		this.onReady = e;
	}
	get(e) {
		let t = this.byKey.get(e);
		return t && this.wake(t), t;
	}
	wake(e) {
		(this.idle.delete(e) || this.idleDrawn.delete(e)) && (this.idlePixels -= e.width * e.height);
	}
	create(e, t, n) {
		let r = {
			key: e,
			keep: n,
			bitmap: this.nextId++,
			state: "pending",
			width: 0,
			height: 0,
			refs: 0,
			waiting: /* @__PURE__ */ new Set(),
			owned: t,
			meta: null,
			generation: 0
		};
		return t || this.byKey.set(e, r), r;
	}
	putSync(e, t) {
		let n = this.create(e, !1, !0);
		return this.drawn.add(n), this.ready(n, t), n;
	}
	putAsync(e, t) {
		let n = this.create(e, !1, !0);
		return this.producing += 1, t().then((t) => {
			if (--this.producing, !t) return this.fail(n);
			this.disposed || this.byKey.get(e) !== n ? t.close() : (this.ready(n, t), this.onReady(n));
		}, () => {
			--this.producing, this.fail(n);
		}), n;
	}
	get busy() {
		return this.producing > 0;
	}
	owned(e) {
		return this.create(e, !0, !1);
	}
	replace(e, t) {
		if (this.disposed) {
			t.close();
			return;
		}
		let n = e.state === "ready", r = e.width !== t.width || e.height !== t.height;
		this.ready(e, t), r && n && (e.generation += 1), (!n || r) && this.onReady(e);
	}
	ready(e, t) {
		e.state = "ready", e.width = t.width, e.height = t.height;
		let n = this.uploads.get(e.bitmap);
		n && n !== t && n.close(), this.uploads.set(e.bitmap, t);
	}
	fail(e) {
		e.state = "failed", e.waiting.clear();
	}
	acquire(e) {
		e.refs += 1, e.refs === 1 && this.wake(e);
	}
	release(e) {
		--e.refs, e.refs > 0 || e.owned || (e.refs = 0, e.state === "failed" ? this.byKey.delete(e.key) : e.keep ? ((this.drawn.has(e) ? this.idleDrawn : this.idle).add(e), this.idlePixels += e.width * e.height, this.trim(s, c)) : this.free(e));
	}
	trim(e, t) {
		for (let n of [this.idleDrawn, this.idle]) for (let r of n) {
			if (this.idlePixels <= e && this.idle.size + this.idleDrawn.size <= t) return;
			n.delete(r), this.idlePixels -= r.width * r.height, this.free(r);
		}
	}
	drop(e) {
		this.free(e);
	}
	free(e) {
		this.byKey.get(e.key) === e && this.byKey.delete(e.key), e.waiting.clear();
		let t = this.uploads.get(e.bitmap);
		t && (t.close(), this.uploads.delete(e.bitmap)), this.sent.delete(e.bitmap) && this.releases.push(e.bitmap), e.state = "failed";
	}
	hasPending() {
		return this.uploads.size > 0 || this.releases.length > 0;
	}
	take() {
		let e = [], t = [];
		for (let [n, r] of this.uploads) e.push({
			id: n,
			image: r,
			snapshot: o(r)
		}), t.push(r), this.sent.add(n);
		this.uploads = /* @__PURE__ */ new Map();
		let n = this.releases;
		return this.releases = [], {
			bitmaps: e,
			transfer: t,
			releases: n
		};
	}
	dispose() {
		this.disposed = !0;
		for (let e of this.uploads.values()) e.close();
		this.uploads.clear(), this.byKey.clear(), this.idle.clear(), this.idleDrawn.clear();
	}
}, u = [
	0,
	0,
	0,
	0
], d = (e) => {
	let t = Number.parseFloat(e);
	return Number.isFinite(t) ? t : 0;
};
function f(e, t) {
	let n = [], r = 0, i = "", a = 0;
	for (let o = 0; o < e.length; o += 1) {
		let s = e[o];
		if (i) s === i && (i = "");
		else if (s === "\"" || s === "'") i = s;
		else if (s === "(") r += 1;
		else if (s === ")") --r;
		else if (r === 0 && (t === " " ? s === " " || s === "\n" || s === "	" : s === t)) {
			let t = e.slice(a, o).trim();
			t && n.push(t), a = o + 1;
		}
	}
	let o = e.slice(a).trim();
	return o && n.push(o), n;
}
function p(e, t) {
	let n = /^(-?[\d.]+(?:e-?\d+)?)(px|%)?$/i.exec(e);
	if (!n) return null;
	let r = Number.parseFloat(n[1] ?? "");
	return Number.isFinite(r) ? n[2] === "%" ? r / 100 * t : r : null;
}
function m(e, t, n) {
	if (e === "0px" || e === "") return [0, 0];
	let [r = "0", i = r] = e.split(" ");
	return [Math.max(0, p(r, t) ?? d(r)), Math.max(0, p(i, n) ?? d(i))];
}
function h(e, t, n, r) {
	let i = e.borderTopLeftRadius, a = e.borderTopRightRadius, o = e.borderBottomRightRadius, s = e.borderBottomLeftRadius;
	if (i === "0px" && a === "0px" && o === "0px" && s === "0px") return u;
	let c = m(i, t, n), l = m(a, t, n), d = m(o, t, n), f = m(s, t, n), p = 1, h = (e, t) => {
		e > t && e > 0 && (p = Math.min(p, t / e));
	};
	h(c[0] + l[0], t), h(f[0] + d[0], t), h(c[1] + f[1], n), h(l[1] + d[1], n);
	let g = (e) => Math.min(e[0], e[1]) * p * r;
	return [
		g(c),
		g(l),
		g(d),
		g(f)
	];
}
function g(e, t, n, r, i) {
	return [
		Math.max(0, e[0] - Math.max(t, i)),
		Math.max(0, e[1] - Math.max(t, n)),
		Math.max(0, e[2] - Math.max(r, n)),
		Math.max(0, e[3] - Math.max(r, i))
	];
}
function _(e, t, n, r, i) {
	return {
		x: e.x + i,
		y: e.y + t,
		width: Math.max(0, e.width - i - n),
		height: Math.max(0, e.height - t - r)
	};
}
var v = (e) => /^-?[\d.]+(?:e-?\d+)?(px)?$/i.test(e);
function y(e, n) {
	if (e === "none" || e === "") return [];
	let r = [];
	for (let i of f(e, ",")) {
		let e = f(i, " ");
		if (e.includes("inset")) continue;
		let a = [], o = "";
		for (let t of e) v(t) ? a.push(d(t) * n) : o = o ? `${o} ${t}` : t;
		let s = t(o || "currentcolor");
		!s || s[3] <= 0 || a.length < 2 || r.push({
			x: a[0] ?? 0,
			y: a[1] ?? 0,
			blur: Math.max(0, a[2] ?? 0),
			spread: a[3] ?? 0,
			color: s
		});
	}
	return r;
}
function b(e) {
	if (e === "none" || e === "") return [];
	let n = [];
	for (let r of f(e, ",")) {
		let e = [], i = "";
		for (let t of f(r, " ")) v(t) ? e.push(d(t)) : i = i ? `${i} ${t}` : t;
		let a = t(i || "currentcolor");
		!a || a[3] <= 0 || n.push([
			e[0] ?? 0,
			e[1] ?? 0,
			Math.max(0, e[2] ?? 0),
			i
		]);
	}
	return n.slice(0, 4);
}
var x = /^matrix\(([^,]+),\s*([^,]+),\s*([^,]+),\s*([^,]+),/, S = /^matrix3d\(([^,]+),\s*([^,]+),\s*([^,]+),\s*[^,]+,\s*([^,]+),\s*([^,]+),/;
function C(e, t, n) {
	let r = 1;
	if (e !== "none") {
		let t = x.exec(e);
		if (t) r = Math.hypot(Number(t[1]), Number(t[2])) || 1;
		else {
			let t = S.exec(e);
			t && (r = Math.hypot(Number(t[1]), Number(t[2])) || 1);
		}
	}
	if (t !== "none" && t !== "") {
		let e = Number.parseFloat(t);
		Number.isFinite(e) && e > 0 && (r *= t.trim().split(/\s+/)[0]?.endsWith("%") ? e / 100 : e);
	}
	if (n && n !== "1" && n !== "normal") {
		let e = Number.parseFloat(n);
		Number.isFinite(e) && e > 0 && (r *= n.endsWith("%") ? e / 100 : e);
	}
	return r;
}
var w = (e, t, n = .01) => Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n && Math.abs(e.width - t.width) < n && Math.abs(e.height - t.height) < n, T = (e, t) => e.x < t.x + t.width && t.x < e.x + e.width && e.y < t.y + t.height && t.y < e.y + e.height, E = (e, t) => t.x >= e.x && t.y >= e.y && t.x + t.width <= e.x + e.width && t.y + t.height <= e.y + e.height, D = (e, t, n) => ({
	x: e.x - t,
	y: e.y - n,
	width: e.width + t * 2,
	height: e.height + n * 2
}), O = (e, t, n) => ({
	x: e.x + t,
	y: e.y + n,
	width: e.width,
	height: e.height
}), k = /* @__PURE__ */ new Float32Array(24), A = (e, t) => e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3], ee = class {
	scrollers = /* @__PURE__ */ new Map();
	scrollerOf = /* @__PURE__ */ new WeakMap();
	clips = /* @__PURE__ */ new Map();
	clipOf = /* @__PURE__ */ new WeakMap();
	nextScroller = 2;
	nextClip = 1;
	changedScrollers = /* @__PURE__ */ new Set();
	changedClips = /* @__PURE__ */ new Set();
	chains = /* @__PURE__ */ new Map();
	constructor() {
		this.scrollers.set(0, this.state(0, null, -1, 1)), this.scrollers.set(1, this.state(1, null, 0, 1)), this.changedScrollers.add(1);
	}
	state(e, t, n, r) {
		let i = t ? {
			x: t.scrollLeft,
			y: t.scrollTop
		} : e === 0 ? {
			x: scrollX,
			y: scrollY
		} : {
			x: 0,
			y: 0
		};
		return {
			id: e,
			el: t,
			parent: n,
			baseX: i.x,
			baseY: i.y,
			zoom: r,
			cull: null,
			clip: 0,
			sticky: /* @__PURE__ */ new Set(),
			moved: !1
		};
	}
	begin() {
		this.chains.clear();
	}
	own(e) {
		let t = this.scrollers.get(e);
		if (!t) return {
			x: 0,
			y: 0
		};
		if (e === 0) return {
			x: scrollX - t.baseX,
			y: scrollY - t.baseY
		};
		if (e === 1) {
			let e = this.own(0);
			return {
				x: -e.x,
				y: -e.y
			};
		}
		let n = t.el;
		return n ? {
			x: (n.scrollLeft - t.baseX) * t.zoom,
			y: (n.scrollTop - t.baseY) * t.zoom
		} : {
			x: 0,
			y: 0
		};
	}
	chain(e) {
		let t = this.chains.get(e);
		if (t) return t;
		let n = 0, r = 0, i = 0;
		for (let t = e; t >= 0 && i < 64; i += 1) {
			let e = this.own(t);
			n += e.x, r += e.y, t = this.scrollers.get(t)?.parent ?? -1;
		}
		let a = {
			x: n,
			y: r
		};
		return this.chains.set(e, a), a;
	}
	normalise(e, t) {
		let n = this.chain(t);
		return {
			x: e.left + n.x,
			y: e.top + n.y,
			width: e.width,
			height: e.height
		};
	}
	scrollerFor(e) {
		let t = this.scrollerOf.get(e);
		return t === void 0 ? void 0 : this.scrollers.get(t);
	}
	ensureScroller(e, t, n, r) {
		let i = this.scrollerOf.get(e), a = i === void 0 ? void 0 : this.scrollers.get(i);
		return a ? a.parent !== t && (a.parent = t, this.changedScrollers.add(a.id), this.chains.clear()) : (a = this.state(this.nextScroller++, e, t, n), this.scrollers.set(a.id, a), this.scrollerOf.set(e, a.id), this.changedScrollers.add(a.id)), a.zoom = n, a.clip = r, a;
	}
	ensureClip(e, t, n, r, i) {
		let a = this.clipOf.get(e), o = a === void 0 ? void 0 : this.clips.get(a);
		if (o) return o.parent === t && o.scroller === n && w(o.rect, r) && A(o.radii, i) || (o.parent = t, o.scroller = n, o.rect = r, o.radii = i, this.changedClips.add(o.id)), o.id;
		let s = this.nextClip++;
		return this.clips.set(s, {
			id: s,
			el: e,
			parent: t,
			scroller: n,
			rect: r,
			radii: i
		}), this.clipOf.set(e, s), this.changedClips.add(s), s;
	}
	clipRect(e) {
		return this.clips.get(e)?.rect ?? null;
	}
	clipScroller(e) {
		return this.clips.get(e)?.scroller ?? 0;
	}
	shiftClip(e, t, n) {
		let r = this.clips.get(e);
		r && (r.rect = {
			x: r.rect.x + t,
			y: r.rect.y + n,
			width: r.rect.width,
			height: r.rect.height
		}, this.changedClips.add(e));
	}
	deltas() {
		let e = new Float32Array(this.scrollers.size * 3);
		return this.fillDeltas(e), e;
	}
	movedFrom(e) {
		if (e.length !== this.scrollers.size * 3) return !0;
		k.length < e.length && (k = new Float32Array(e.length)), this.fillDeltas(k);
		for (let t = 0; t < e.length; t += 1) if (k[t] !== e[t]) return !0;
		return !1;
	}
	fillDeltas(e) {
		let t = scrollX, n = scrollY, r = this.scrollers.get(0), i = 0;
		for (let a of this.scrollers.values()) {
			let o, s;
			a.id === 0 ? (o = t - a.baseX, s = n - a.baseY) : a.id === 1 ? (o = r ? r.baseX - t : 0, s = r ? r.baseY - n : 0) : a.el ? (o = (a.el.scrollLeft - a.baseX) * a.zoom, s = (a.el.scrollTop - a.baseY) * a.zoom) : (o = 0, s = 0), e[i] = a.id, e[i + 1] = o, e[i + 2] = s, i += 3;
		}
	}
	prune() {
		for (let [e, t] of this.scrollers) t.el && !t.el.isConnected && (this.scrollers.delete(e), this.scrollerOf.delete(t.el));
		for (let [e, t] of this.clips) t.el.isConnected || (this.clips.delete(e), this.clipOf.delete(t.el), this.changedClips.delete(e));
	}
	hasChanges() {
		return this.changedScrollers.size > 0 || this.changedClips.size > 0;
	}
	take(e) {
		let t = [], n = [], r = e ? this.scrollers.keys() : this.changedScrollers.values();
		for (let e of r) {
			let n = this.scrollers.get(e);
			n && e !== 0 && t.push({
				id: e,
				parent: n.parent
			});
		}
		let i = e ? this.clips.keys() : this.changedClips.values();
		for (let e of i) {
			let t = this.clips.get(e);
			t && n.push({
				id: e,
				parent: t.parent,
				scroller: t.scroller,
				rect: t.rect,
				radii: t.radii
			});
		}
		return this.changedScrollers.clear(), this.changedClips.clear(), {
			scrollers: t,
			clips: n
		};
	}
};
// src/capture/order.ts
function j(e) {
	let t = [], n = [];
	M(e, t, n);
	for (let e = 0; e < n.length; e += 1) {
		let r = n[e];
		r && M(r, t, n);
	}
	return t;
}
function M(e, t, n) {
	for (let n of e.drafts) t.push(n);
	let r = [], i = [];
	N(e, i, r, n), r.length > 1 && r.sort((e, t) => e.z - t.z);
	let a = 0;
	for (; a < r.length && (r[a]?.z ?? 0) < 0; a += 1) te(r[a], t, n);
	for (let e of i) t.push(e);
	for (; a < r.length; a += 1) te(r[a], t, n);
}
function te(e, t, n) {
	if (e.context) M(e, t, n);
	else {
		for (let n of e.drafts) t.push(n);
		N(e, t, null, n);
	}
}
function N(e, t, n, r) {
	for (let i of e.children) if (i.kind === "text") for (let e of i.drafts) t.push(e);
	else if (i.state === "drawn") {
		if (i.top) r.push(i);
		else if (i.layered) n && (n.push(i), i.context || P(i, n));
		else {
			for (let e of i.drafts) t.push(e);
			N(i, t, n, r);
		}
	}
}
function P(e, t) {
	for (let n of e.children) n.kind === "text" || n.state !== "drawn" || n.top || (n.layered ? (t.push(n), n.context || P(n, t)) : P(n, t));
}
var F = 1024, I = 1e-4, L = 0xe8d4a51000;
function ne(e, t) {
	let n = e.length, r = [], i = new Int32Array(n).fill(-1);
	for (let t = 0; t < n; t += 1) {
		let n = e[t]?.order ?? NaN;
		if (!Number.isFinite(n) || Math.abs(n) > L) continue;
		let a = 0, o = r.length;
		for (; a < o;) {
			let t = a + o >> 1;
			(e[r[t] ?? 0]?.order ?? 0) < n ? a = t + 1 : o = t;
		}
		a > 0 && (i[t] = r[a - 1] ?? -1), r[a] = t;
	}
	let a = new Uint8Array(n);
	for (let e = r.length ? r[r.length - 1] ?? -1 : -1; e >= 0; e = i[e] ?? -1) a[e] = 1;
	let o = (e, n) => {
		e.order !== n && (e.order = n, t(e));
	}, s = (t, n, r, i) => {
		let a = n - t;
		if (a <= 0) return !0;
		let s, c;
		if (!Number.isFinite(r) && !Number.isFinite(i)) s = 0, c = F;
		else if (!Number.isFinite(r)) s = i - F * (a + 1), c = F;
		else if (!Number.isFinite(i)) s = r, c = F;
		else if (c = (i - r) / (a + 1), s = r, c < I) return !1;
		for (let n = 0; n < a; n += 1) {
			let r = e[t + n];
			r && o(r, s + c * (n + 1));
		}
		return !0;
	}, c = !0, l = -1, u = -Infinity;
	for (let t = 0; t < n && c; t += 1) {
		if (!a[t]) continue;
		let n = e[t]?.order ?? 0;
		c = s(l + 1, t, u, n), l = t, u = n;
	}
	if (c &&= s(l + 1, n, u, Infinity), !c) for (let t = 0; t < n; t += 1) {
		let n = e[t];
		n && o(n, (t + 1) * F);
	}
}
// src/capture/ledger.ts
var R = class {
	store;
	live = /* @__PURE__ */ new Map();
	sent = /* @__PURE__ */ new Map();
	touched = /* @__PURE__ */ new Map();
	retired = /* @__PURE__ */ new Set();
	released = [];
	structural = !1;
	upserts = /* @__PURE__ */ new Map();
	removes = /* @__PURE__ */ new Set();
	constructor(e) {
		this.store = e;
	}
	adopt(e) {
		let t = this.touched.get(e.key) ?? this.live.get(e.key);
		t && !Number.isFinite(e.order) && (e.order = t.order), this.touched.set(e.key, e), e.kind === "bitmap" && this.store.acquire(e.res), this.structural = !0;
	}
	retire(e) {
		this.touched.get(e.key) === e && this.touched.delete(e.key), this.retired.add(e.key), e.kind === "bitmap" && this.released.push(e.res), this.structural = !0;
	}
	touch(e) {
		this.touched.set(e.key, e);
	}
	get pending() {
		return this.touched.size > 0 || this.retired.size > 0 || this.upserts.size > 0 || this.removes.size > 0;
	}
	commit(e) {
		this.structural && e && ne(j(e), (e) => this.touched.set(e.key, e));
		for (let e of this.retired) !this.touched.has(e) && this.live.has(e) && (this.live.delete(e), this.upserts.delete(e), this.sent.delete(e) && this.removes.add(e));
		for (let e of this.touched.values()) this.live.set(e.key, e), this.emit(e);
		for (let e of this.released) this.store.release(e);
		this.touched.clear(), this.retired.clear(), this.released.length = 0, this.structural = !1;
	}
	ready(e) {
		let t = [...e.waiting];
		e.waiting.clear();
		for (let n of t) {
			let t = this.live.get(n);
			t && t.kind === "bitmap" && t.res === e && this.emit(t);
		}
	}
	emit(e) {
		if (!Number.isFinite(e.order)) return;
		if (e.kind === "bitmap" && e.res.state !== "ready") {
			e.res.state === "pending" && e.res.waiting.add(e.key);
			return;
		}
		let t = z(e), n = this.sent.get(e.key);
		n && re(n, t) || (this.sent.set(e.key, t), this.upserts.set(e.key, t), this.removes.delete(e.key));
	}
	take() {
		let e = [...this.upserts.values()], t = [...this.removes];
		return this.upserts.clear(), this.removes.clear(), {
			upsert: e,
			remove: t
		};
	}
	clearSent() {
		this.sent.clear(), this.upserts.clear(), this.removes.clear();
	}
};
function z(e) {
	let t = {
		key: e.key,
		owner: e.owner,
		order: e.order,
		scroller: e.scroller,
		clip: e.clip,
		opacity: e.opacity,
		rect: e.rect,
		radii: e.radii
	};
	return e.kind === "box" ? {
		kind: "box",
		...t,
		fill: e.fill,
		border: e.border,
		borderColor: e.borderColor,
		shadows: e.shadows
	} : {
		kind: "bitmap",
		...t,
		bitmap: e.res.bitmap,
		source: e.source
	};
}
var B = (e, t) => Math.abs(e - t) < .001;
function re(e, t) {
	return e.kind !== t.kind || e.owner !== t.owner || e.order !== t.order || e.scroller !== t.scroller || e.clip !== t.clip || !B(e.opacity, t.opacity) || !B(e.rect.x, t.rect.x) || !B(e.rect.y, t.rect.y) || !B(e.rect.width, t.rect.width) || !B(e.rect.height, t.rect.height) || e.radii.some((e, n) => !B(e, t.radii[n] ?? 0)) ? !1 : e.kind === "bitmap" && t.kind === "bitmap" ? e.bitmap === t.bitmap && B(e.source.x, t.source.x) && B(e.source.y, t.source.y) && B(e.source.width, t.source.width) && B(e.source.height, t.source.height) : e.kind === "box" && t.kind === "box" && e.fill.every((e, n) => e === t.fill[n]) && e.borderColor.every((e, n) => e === t.borderColor[n]) && e.border.every((e, n) => B(e, t.border[n] ?? 0)) && e.shadows.length === t.shadows.length && e.shadows.every((e, n) => {
		let r = t.shadows[n];
		return !!r && e.x === r.x && e.y === r.y && e.blur === r.blur && e.spread === r.spread && e.color.every((e, t) => e === r.color[t]);
	});
}
// src/capture/media.ts
var V = /* @__PURE__ */ new Map(), H;
function U(e) {
	if (H ??= new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: !0 }), !H) return !1;
	try {
		return H.clearRect(0, 0, 1, 1), H.drawImage(e, 0, 0, 1, 1, 0, 0, 1, 1), H.getImageData(0, 0, 1, 1), !0;
	} catch {
		return H = void 0, !1;
	}
}
var ie = (e) => {
	if (e.startsWith("data:") || e.startsWith("blob:")) return !0;
	try {
		return new URL(e, location.href).origin === location.origin;
	} catch {
		return !1;
	}
}, W = (e) => /^data:image\/svg\+xml[;,]/i.test(e);
function G(e, t) {
	if (ie(t) && !W(t)) return !0;
	let n = `${e.crossOrigin ?? ""}|${t}`, r = V.get(n);
	if (r !== void 0) return r;
	let i = U(e);
	return V.size > 2048 && V.clear(), V.set(n, i), i;
}
function K(e) {
	if (e.srcObject) return !0;
	let t = e.currentSrc || e.src;
	return t ? ie(t) || e.crossOrigin !== null : !1;
}
var ae = /* @__PURE__ */ new WeakSet();
function oe(e) {
	return !ae.has(e);
}
function se(e, t, n) {
	if (!e) return t / 2;
	switch (e) {
		case "left":
		case "top": return 0;
		case "right":
		case "bottom": return t;
		case "center": return t / 2;
	}
	let r = /^calc\(\s*(-?[\d.]+)%\s*([+-])\s*(-?[\d.]+)px\s*\)$/.exec(e);
	if (r) {
		let e = Number(r[3]) * n;
		return Number(r[1]) / 100 * t + (r[2] === "-" ? -e : e);
	}
	return e.endsWith("%") ? Number.parseFloat(e) / 100 * t : (p(e, t) ?? t / 2) * (e.endsWith("px") ? n : 1);
}
function ce(e, t, n, r, i) {
	let a = r.width, o = r.height;
	if (!(a > 0 && o > 0 && n.width > 0 && n.height > 0)) return null;
	let s = n.width, c = n.height, l = Math.min(n.width / a, n.height / o), u = Math.max(n.width / a, n.height / o);
	switch (e) {
		case "contain":
			s = a * l, c = o * l;
			break;
		case "cover":
			s = a * u, c = o * u;
			break;
		case "none":
			s = a * i, c = o * i;
			break;
		case "scale-down": {
			let e = Math.min(l, i);
			s = a * e, c = o * e;
			break;
		}
	}
	let [d = "50%", p = "50%"] = f(t, " "), m = n.x + se(d, n.width - s, i), h = n.y + se(p, n.height - c, i), g = Math.max(n.x, m), _ = Math.max(n.y, h), v = Math.min(n.x + n.width, m + s), y = Math.min(n.y + n.height, h + c);
	if (v <= g || y <= _) return null;
	let b = a / s, x = o / c;
	return {
		dest: {
			x: g,
			y: _,
			width: v - g,
			height: y - _
		},
		source: {
			x: (g - m) * b,
			y: (_ - h) * x,
			width: (v - g) * b,
			height: (y - _) * x
		},
		object: {
			width: s,
			height: c
		}
	};
}
var le = 4096;
function ue(e, t, n, r) {
	let i = Math.max(1, t.width * n), a = r ? i / e.width : Math.min(1, i / e.width);
	return a = Math.min(a, le / e.width, le / e.height), {
		width: Math.max(1, Math.round(e.width * a)),
		height: Math.max(1, Math.round(e.height * a))
	};
}
var de = (e) => /\.svgz?(\?|#|$)/i.test(e) || e.startsWith("data:image/svg");
function fe(e, t) {
	let n = de(e.currentSrc || e.src);
	return e.naturalWidth > 0 && e.naturalHeight > 0 ? {
		width: e.naturalWidth,
		height: e.naturalHeight,
		vector: n
	} : {
		width: Math.max(1, t.width),
		height: Math.max(1, t.height),
		vector: !0
	};
}
async function q(e, t, n) {
	try {
		let r = await createImageBitmap(e, {
			resizeWidth: t,
			resizeHeight: n,
			resizeQuality: "high",
			premultiplyAlpha: "premultiply"
		});
		return e instanceof HTMLImageElement || U(r) ? r : (r.close(), e instanceof HTMLCanvasElement && ae.add(e), null);
	} catch {
		try {
			let r = new OffscreenCanvas(t, n), i = r.getContext("2d");
			if (!i) return null;
			i.drawImage(e, 0, 0, t, n);
			let o = a(r);
			return U(o) ? o : (o.close(), null);
		} catch {
			return null;
		}
	}
}
var J = 512, Y = /* @__PURE__ */ new Map();
function X(e, t, n) {
	let r = Y.get(e);
	if (!r) {
		if (Y.size >= J) {
			for (let [e, t] of Y) if (t.state !== "loading" && (Y.delete(e), Y.size < J)) break;
		}
		let t = new Image();
		ie(e) || (t.crossOrigin = "anonymous"), t.decoding = "async";
		let n = {
			image: t,
			state: "loading",
			waiting: /* @__PURE__ */ new Map()
		};
		r = n, Y.set(e, n), t.src = e, t.decode().then(() => {
			n.state = G(t, e) ? "ready" : "failed";
			for (let [e, t] of n.waiting) t(e);
			n.waiting.clear();
		}, () => {
			n.state = "failed", n.waiting.clear();
		});
	}
	return r.state === "ready" ? r.image : (r.state === "loading" && r.waiting.set(t, n), null);
}
// src/capture/sources.ts
var pe = class {
	store;
	onFrame;
	invalidate;
	bindings = /* @__PURE__ */ new Map();
	next = 1;
	constructor(e, t, n) {
		this.store = e, this.onFrame = t, this.invalidate = n;
	}
	resourceOf(e, t) {
		let n = this.bindings.get(e);
		return n ? (t && (n.size = t), n.resource) : null;
	}
	add(e) {
		let t = this.bindings.get(e);
		if (t) return () => this.remove(e, t);
		let n = this.store.owned(`source|${this.next++}`), r = !1, i = [], a = {
			element: e,
			resource: n,
			size: null,
			busy: !1,
			stop: () => {
				r = !0;
				for (let e of i) e();
			}
		};
		this.bindings.set(e, a);
		let o = () => {
			if (r || a.busy || n.state === "ready" && n.refs === 0) return;
			let t = e instanceof HTMLVideoElement ? e : null, i = t ? {
				width: t.videoWidth,
				height: t.videoHeight
			} : {
				width: e.width,
				height: e.height
			};
			if (!(i.width > 0 && i.height > 0) || (t ? !K(t) || t.readyState < 2 : !oe(e))) return;
			let o = a.size ?? i;
			a.busy = !0, q(e, o.width, o.height).then((t) => {
				if (a.busy = !1, !t) return;
				if (r) {
					t.close();
					return;
				}
				let i = n.state === "ready" && (n.width !== t.width || n.height !== t.height), o = n.state !== "ready";
				this.store.replace(n, t), (i || o) && this.invalidate(e), this.onFrame();
			}, () => {
				a.busy = !1;
			});
		};
		if (e instanceof HTMLVideoElement) {
			if (typeof e.requestVideoFrameCallback == "function") {
				let t = 0, n = () => {
					r || (t = e.requestVideoFrameCallback(n), o());
				};
				t = e.requestVideoFrameCallback(n), i.push(() => e.cancelVideoFrameCallback(t));
			} else {
				let t = 0, n = () => {
					t = 0, r || e.paused || e.ended || (o(), t = requestAnimationFrame(n));
				}, a = () => {
					t ||= requestAnimationFrame(n);
				};
				e.addEventListener("play", a), i.push(() => {
					e.removeEventListener("play", a), cancelAnimationFrame(t);
				}), a();
			}
			let t = () => o();
			e.addEventListener("seeked", t), e.addEventListener("loadeddata", t), i.push(() => {
				e.removeEventListener("seeked", t), e.removeEventListener("loadeddata", t);
			});
		} else {
			let t = 0, n = !0, a = () => {
				t = 0, !r && n && (o(), t = requestAnimationFrame(a));
			}, s = typeof IntersectionObserver < "u" ? new IntersectionObserver((e) => {
				n = e.some((e) => e.isIntersecting), n && !t && (t = requestAnimationFrame(a));
			}) : null;
			s?.observe(e), i.push(() => {
				s?.disconnect(), cancelAnimationFrame(t);
			}), t = requestAnimationFrame(a);
		}
		return o(), this.invalidate(e), () => this.remove(e, a);
	}
	remove(e, t) {
		this.bindings.get(e) === t && (t.stop(), this.bindings.delete(e), this.store.drop(t.resource), this.invalidate(e));
	}
	dispose() {
		for (let e of this.bindings.values()) e.stop();
		this.bindings.clear();
	}
}, me = /* @__PURE__ */ "fill.fill-opacity.fill-rule.stroke.stroke-width.stroke-opacity.stroke-linecap.stroke-linejoin.stroke-dasharray.stroke-dashoffset.stroke-miterlimit.opacity.color.stop-color.stop-opacity.flood-color.flood-opacity.clip-rule.paint-order.vector-effect.visibility.font-family.font-size.font-weight.font-style.text-anchor.dominant-baseline.letter-spacing".split("."), he = /* @__PURE__ */ new WeakMap(), ge = /* @__PURE__ */ new WeakMap(), _e = null;
function ve(e) {
	he.set(e, (he.get(e) ?? 0) + 1);
}
var ye = /url\(\s*["']?#([^"')\s]+)["']?\s*\)/g;
function be(e, t, n, r) {
	let i = [
		he.get(e) ?? 0,
		t.color,
		t.fill,
		t.stroke,
		t.strokeWidth,
		t.opacity,
		Math.round(n * 100),
		Math.round(r * 100)
	].join("|"), a = ge.get(e);
	if (a && a.signature === i) return a.markup;
	let o = e.cloneNode(!0), s = [e, ...e.querySelectorAll("*")], c = [o, ...o.querySelectorAll("*")];
	for (let e = 0; e < s.length; e += 1) {
		let n = s[e], r = c[e];
		if (!n || !r || !(r instanceof SVGElement)) continue;
		let i = e === 0 ? t : getComputedStyle(n);
		if (i.display === "none") {
			r.setAttribute("display", "none");
			continue;
		}
		let a = e === 0 ? "" : n.getAttribute("style") ?? "";
		a && !a.trimEnd().endsWith(";") && (a += ";");
		for (let e of me) {
			let t = i.getPropertyValue(e);
			t && (a += `${e}:${t};`);
		}
		e > 0 && !n.hasAttribute("transform") && i.transform !== "none" && (a += `transform:${i.transform};transform-origin:${i.transformOrigin};transform-box:${i.transformBox};`), r.setAttribute("style", a);
	}
	o.setAttribute("xmlns", "http://www.w3.org/2000/svg"), o.setAttribute("width", `${n}`), o.setAttribute("height", `${r}`), o.removeAttribute("class");
	let l = /* @__PURE__ */ new Set();
	for (let e of o.querySelectorAll("use")) {
		let t = e.getAttribute("href") ?? e.getAttribute("xlink:href") ?? "";
		t.startsWith("#") && l.add(t.slice(1));
	}
	let u = o.outerHTML;
	for (let e of u.matchAll(ye)) e[1] && l.add(e[1]);
	let d = [];
	for (let t of l) {
		if (o.querySelector(`#${CSS.escape(t)}`)) continue;
		let n = e.ownerDocument.getElementById(t);
		n && n !== e && !n.contains(e) && d.push(n.cloneNode(!0));
	}
	if (d.length) {
		let t = e.ownerDocument.createElementNS("http://www.w3.org/2000/svg", "defs");
		for (let e of d) t.appendChild(e);
		o.insertBefore(t, o.firstChild);
	}
	_e ??= new XMLSerializer();
	let f = _e.serializeToString(o);
	return ge.set(e, {
		signature: i,
		markup: f
	}), f;
}
async function xe(e, t, n) {
	let r = new Image();
	r.decoding = "async", r.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`;
	try {
		await r.decode();
	} catch {
		return null;
	}
	let i = new OffscreenCanvas(t, n), o = i.getContext("2d");
	return o ? (o.drawImage(r, 0, 0, t, n), a(i)) : null;
}
// src/capture/text.ts
var Se = {
	"50%": "ultra-condensed",
	"62.5%": "extra-condensed",
	"75%": "condensed",
	"87.5%": "semi-condensed",
	"100%": "normal",
	"112.5%": "semi-expanded",
	"125%": "expanded",
	"150%": "extra-expanded",
	"200%": "ultra-expanded"
};
function Ce(e, n) {
	let r = e.webkitTextFillColor || e.color, i = t(r);
	if (!i || i[3] <= 0) return null;
	let a = d(e.fontSize);
	if (!(a > 0)) return null;
	let o = e.fontStyle.startsWith("oblique") ? "oblique" : e.fontStyle, s = e.fontVariantCaps || "normal", c = Se[e.fontStretch] ?? (e.fontStretch.endsWith("%") ? "normal" : e.fontStretch || "normal"), l = e.fontWeight, u = `${o} ${s === "small-caps" ? "small-caps " : ""}${l} ${a}px ${e.fontFamily}`, f = e.letterSpacing === "normal" ? 0 : d(e.letterSpacing), p = e.wordSpacing === "normal" ? 0 : d(e.wordSpacing), m = e.textAlign, h = m === "justify", g = e.whiteSpace, _ = e.textTransform, v = e.direction === "rtl" ? "rtl" : "ltr", y = e.fontKerning || "auto", x = b(e.textShadow), S = Number.parseFloat(e.tabSize) || 8, C = n.map((e) => `${e.underline ? "u" : ""}${e.overline ? "o" : ""}${e.lineThrough ? "s" : ""}${e.color}/${e.thickness}/${e.offset}`).join(";");
	return {
		font: u,
		size: a,
		color: r,
		direction: v,
		letterSpacing: f,
		wordSpacing: p,
		justify: h,
		align: m,
		whiteSpace: g,
		transform: _,
		stretch: c,
		caps: s,
		kerning: y,
		shadows: x,
		decorations: n,
		tabSize: S,
		key: [
			u,
			r,
			v,
			f,
			p,
			c,
			s,
			y,
			x.map((e) => e.join(" ")).join(","),
			C
		].join("|")
	};
}
var we = null, Te = "";
function Ee() {
	return we ||= new OffscreenCanvas(1, 1).getContext("2d"), we;
}
function De(e, t) {
	e.font = t.font, e.fontKerning = t.kerning === "none" ? "none" : t.kerning === "normal" ? "normal" : "auto", t.stretch !== "normal" && (e.fontStretch = t.stretch), t.caps !== "normal" && t.caps !== "small-caps" && (e.fontVariantCaps = t.caps), e.letterSpacing = `${t.letterSpacing}px`, e.wordSpacing = `${t.wordSpacing}px`;
}
var Oe = () => {
	let e = Ee();
	return !!e && "letterSpacing" in e && "wordSpacing" in e;
}, ke = null, Ae = () => ke ??= Oe(), je = /* @__PURE__ */ new Map();
function Me(e) {
	let t = je.get(e.font);
	if (t) return t;
	let n = Ee(), r = {
		ascent: e.size * .8,
		descent: e.size * .2,
		xHeight: e.size * .5
	};
	if (n) {
		n.font = e.font, Te = "";
		let t = n.measureText("Hxg"), i = n.measureText("x"), a = t.fontBoundingBoxAscent, o = t.fontBoundingBoxDescent;
		r = {
			ascent: Number.isFinite(a) && a > 0 ? a : t.actualBoundingBoxAscent || e.size * .8,
			descent: Number.isFinite(o) && o >= 0 ? o : t.actualBoundingBoxDescent || e.size * .2,
			xHeight: i.actualBoundingBoxAscent || e.size * .5
		};
	}
	return je.size > 512 && je.clear(), je.set(e.font, r), r;
}
function Z(e, t) {
	let n = Ee();
	if (!n) return e.length * t.size * .5;
	Te !== t.key && (De(n, t), Te = t.key);
	let r = n.measureText(e).width;
	return Ae() ? r : r + t.letterSpacing * [...e].length;
}
function Ne() {
	je.clear(), Te = "";
}
function Pe(e) {
	let t = [], n = null;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r];
		!i || i.width <= 0 || i.height <= 0 || (n && Math.min(n.bottom, i.bottom) - Math.max(n.top, i.top) > Math.min(n.bottom - n.top, i.height) * .5 ? (n.left = Math.min(n.left, i.left), n.right = Math.max(n.right, i.right), n.top = Math.min(n.top, i.top), n.bottom = Math.max(n.bottom, i.bottom)) : (n = {
			left: i.left,
			right: i.right,
			top: i.top,
			bottom: i.bottom
		}, t.push(n)));
	}
	return t;
}
var Fe = /\s/;
function Ie(e) {
	return e <= 32 ? e === 32 || e >= 9 && e <= 13 : e === 160 || e === 5760 || e >= 8192 && e <= 8202 || e === 8232 || e === 8233 || e === 8239 || e === 8287 || e === 12288 || e === 65279;
}
function Le(e) {
	let t = [];
	for (let n = 0; n < e.length; n += 1) {
		let r = e.charCodeAt(n);
		if (!Ie(r) && (t.push(n), r >= 55296 && r <= 56319)) {
			let t = e.charCodeAt(n + 1);
			t >= 56320 && t <= 57343 && (n += 1);
		}
	}
	return t;
}
function Re(e, t, n, r, i) {
	let a = t.data, o = n.length, s = Array(o + 1).fill(-1);
	if (s[0] = 0, s[o] = a.length, o <= 1) return s;
	let c = i === "pre" ? ze(a, n.length) : null;
	if (c) return c;
	let l = Le(a), u = l.length, d = /* @__PURE__ */ new Map(), f = (e) => {
		let t = 0, r = o - 1;
		for (; t < r;) {
			let i = t + r + 1 >> 1;
			(n[i]?.top ?? 0) <= e ? t = i : r = i - 1;
		}
		return t;
	}, p = (n) => {
		let r = d.get(n);
		if (r !== void 0) return r;
		let i = l[n] ?? a.length, o = a.codePointAt(i) ?? 0;
		e.setStart(t, i), e.setEnd(t, Math.min(a.length, i + (o > 65535 ? 2 : 1)));
		let s = e.getClientRects(), c = -1;
		for (let e = 0; e < s.length; e += 1) {
			let t = s[e];
			if (t && t.height > 0) {
				c = f((t.top + t.bottom) / 2);
				break;
			}
		}
		return d.set(n, c), c;
	}, m = (e, t, n) => {
		let r = t, i = u;
		if (r >= u) return u;
		let a = Math.min(u - 1, Math.max(r, n));
		if (p(a) >= e) {
			i = a;
			for (let t = 1;; t *= 2) {
				let n = a - t;
				if (n < r) break;
				if (p(n) < e) {
					r = n + 1;
					break;
				}
				i = n, a = n;
			}
		} else {
			r = a + 1;
			for (let t = 1;; t *= 2) {
				let n = a + t;
				if (n >= u) break;
				if (p(n) >= e) {
					i = n;
					break;
				}
				r = n + 1, a = n;
			}
		}
		for (; r < i;) {
			let t = r + i >> 1;
			p(t) >= e ? i = t : r = t + 1;
		}
		return r;
	}, h = u / o, g = /* @__PURE__ */ new Set();
	for (let e of r) e > 0 && g.add(e), e + 1 < o && g.add(e + 1);
	let _ = [...g].sort((e, t) => e - t), v = 0, y = 0;
	for (let e of _) {
		let t = v + Math.round(h * (e - y)), n = m(e, v, t);
		s[e] = n < u ? l[n] ?? a.length : a.length, v = n, y = e;
	}
	return s;
}
function ze(e, t) {
	if (!e.includes("\n")) return null;
	let n = [], r = 0;
	for (let t of e.split("\n")) t.length > 0 && n.push(r), r += t.length + 1;
	return n.length === t ? (n.push(e.length), n) : null;
}
function Be(e, t, n) {
	e.setStart(t, n), e.setEnd(t, n + 1);
	let r = e.getClientRects();
	for (let e = 0; e < r.length; e += 1) if ((r[e]?.width ?? 0) > .5) return !0;
	return !1;
}
var Ve = /[\t\n\r\f ]+/g;
function He(e, t, n, r) {
	let i = e, a = t.whiteSpace;
	if (a === "pre" || a === "pre-wrap" || a === "break-spaces" ? (i = i.replace(/\r?\n/g, ""), i.includes("	") && (i = Ue(i, t.tabSize))) : (i = i.replace(Ve, " "), !n && i.startsWith(" ") && (i = i.slice(1))), i = i.replace(/\s+$/u, ""), i.includes("­")) {
		let e = !r && i.endsWith("­");
		i = i.replaceAll("­", "") + (e ? "-" : "");
	}
	return at(i, t.transform);
}
function Ue(e, t) {
	let n = "", r = 0;
	for (let i of e) if (i === "	") {
		let e = t - r % t;
		n += " ".repeat(e), r += e;
	} else n += i, r += 1;
	return n;
}
function We(e, t, n) {
	if (Z(e, t) <= n + .5) return e;
	let r = [...e], i = 0, a = r.length;
	for (; i < a;) {
		let e = i + a + 1 >> 1;
		Z(`${r.slice(0, e).join("")}…`, t) <= n + .5 ? i = e : a = e - 1;
	}
	return `${r.slice(0, i).join("")}…`;
}
var Ge = (e) => {
	for (let t = 0; t < e.length; t += 1) if (!Fe.test(e[t] ?? "")) return !0;
	return !1;
};
function Ke(e, t) {
	return t * (Math.abs(e - 1) < .01 ? 1 : Math.min(4, Math.max(.125, Math.round(e * 8) / 8)));
}
var qe = (e, t) => {
	let n = e * t;
	return Math.round((n - Math.floor(n)) * 4) / 4;
}, Je = (e) => e.subpixel !== !1 && Math.abs(e.zoom - 1) < .01 ? qe(e.box.x, e.dpr) : 0;
function Ye(e) {
	let t = Ke(e.zoom, e.dpr), n = Math.round(e.box.width / e.zoom * 4), r = Math.round(e.box.height / e.zoom * 4), i = Je(e);
	return `t|${e.text}|${e.style.key}|${t}|${n}x${r}|${i}|${+!!e.fill}`;
}
var Q = null, Xe = null, Ze = 8192;
function Qe(e) {
	let { style: t, zoom: n } = e, r = Ke(n, e.dpr), i = e.box.width / n, o = e.box.height / n, s = Me(t), c = o * (s.ascent / (s.ascent + s.descent || 1)), l = 0, u = 0, d = 0, f = 0;
	for (let [e, n, r] of t.shadows) l = Math.max(l, r - e), u = Math.max(u, r + e), d = Math.max(d, r - n), f = Math.max(f, r + n);
	let p = t.size * .35, m = t.size * .3 + d, h = t.size * .4 + f;
	(i + p * 2 + l + u) * r > Ze && (r = Ze / (i + p * 2 + l + u));
	let g = Math.ceil((p + l) * r), _ = Math.ceil(m * r), v = Je(e), y = Math.max(1, g + Math.ceil(i * r + v) + Math.ceil((p + u) * r)), b = _ + Math.round(c * r), x = Math.max(1, b + Math.ceil((o - c + h) * r));
	if (x > Ze) return null;
	Q ? (Q.width = y, Q.height = x) : (Q = new OffscreenCanvas(y, x), Xe = Q.getContext("2d"));
	let S = Xe;
	if (!Q || !S) return null;
	S.setTransform(r, 0, 0, r, 0, 0), De(S, t), S.textBaseline = "alphabetic", S.direction = t.direction, S.textAlign = "start", S.fillStyle = t.color;
	let C = (g + v) / r, w = b / r, T = t.direction === "rtl", E = T ? C + i : C, D = e.text, O = 0;
	if (e.fill && D.includes(" ")) {
		let e = Z(D, t), n = D.split(" ").length - 1;
		i - e > .5 && n > 0 && (O = (i - e) / n);
	}
	let k = (e) => {
		O > 0 && !Ae() ? tt(S, D, t, E + e, w, O, T) : (O > 0 && (S.wordSpacing = `${t.wordSpacing + O}px`), t.letterSpacing !== 0 && !Ae() && !T ? rt(S, D, t, E + e, w) : S.fillText(D, E + e, w));
	};
	if (t.shadows.length) {
		for (let e = t.shadows.length - 1; e >= 0; --e) {
			let n = t.shadows[e];
			n && (S.shadowColor = n[3], S.shadowBlur = n[2] * r, S.shadowOffsetX = (n[0] + 4096) * r, S.shadowOffsetY = n[1] * r, k(-4096));
		}
		S.shadowColor = "transparent", S.shadowBlur = 0, S.shadowOffsetX = 0, S.shadowOffsetY = 0;
	}
	k(0), D = "";
	for (let e of t.decorations) {
		S.fillStyle = e.color;
		let n = e.thickness > 0 ? e.thickness : Math.max(1 / r, t.size / 14), a = C;
		if (e.underline) {
			let o = w + Math.max(1 / r, t.size * .09) + e.offset;
			S.fillRect(a, $e(o, r), i, et(n, r));
		}
		e.overline && S.fillRect(a, $e(w - s.ascent, r), i, et(n, r)), e.lineThrough && S.fillRect(a, $e(w - s.xHeight / 2 - n / 2, r), i, et(n, r));
	}
	return {
		image: a(Q),
		meta: {
			left: C,
			baseline: b,
			ascent: c,
			scale: r
		}
	};
}
var $e = (e, t) => Math.round(e * t) / t, et = (e, t) => Math.max(1, Math.round(e * t)) / t;
function tt(e, t, n, r, i, a, o) {
	let s = t.split(" "), c = Z(" ", n) + a, l = r;
	for (let t of s) {
		t && e.fillText(t, l, i);
		let r = Z(t, n) + c;
		l += o ? -r : r;
	}
}
var nt = typeof Intl < "u" && "Segmenter" in Intl ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
function rt(e, t, n, r, i) {
	let a = nt ? Array.from(nt.segment(t), (e) => e.segment) : [...t], o = r;
	for (let t of a) e.fillText(t, o, i), o += Z(t, n);
}
function it(e, t, n, r, i) {
	let a = t / r.scale, o = e.x - r.left * t, s = e.y + r.ascent * t - r.baseline * a;
	return Math.abs(t - 1) < .01 && (o = Math.round(o * n) / n, s = Math.round((e.y + r.ascent) * n) / n - r.baseline / r.scale), {
		x: o,
		y: s,
		width: i.width * a,
		height: i.height * a
	};
}
function at(e, t) {
	switch (t) {
		case "uppercase": return e.toUpperCase();
		case "lowercase": return e.toLowerCase();
		case "capitalize": return e.replace(/(^|[\s\p{P}])(\p{Ll})/gu, (e, t, n) => t + n.toUpperCase());
		default: return e;
	}
}
// src/capture/paint.ts
var ot = /^url\(\s*(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|([^)]*))\s*\)$/, st = /^(repeating-)?(linear|radial|conic)-gradient\(/, ct = 4194304, lt = 384, ut = (e, t) => e[t] ?? e[t % Math.max(1, e.length)] ?? "", dt = null, ft = null;
function pt(e, t, n, r, i, o, s, c, l) {
	let u = f(n, ",");
	if (!u.length || !(r > 0 && i > 0)) return null;
	let p = f(t.backgroundSize, ","), m = f(t.backgroundPositionX, ","), h = f(t.backgroundPositionY, ","), g = f(t.backgroundRepeat, ","), _ = f(t.backgroundOrigin, ","), v = f(t.backgroundClip, ","), y = [], b = "";
	for (let t = 0; t < u.length; t += 1) {
		let n = u[t] ?? "none", r = ut(v, t) || "border-box";
		if (n === "none" || r === "text") continue;
		let i = null, a = null, o = ot.exec(n);
		if (o) {
			if (i = (o[1] ?? o[2] ?? o[3] ?? "").replace(/\\(.)/g, "$1").trim(), !i || (a = X(i, e, l), !a)) continue;
			b += `${a.naturalWidth}x${a.naturalHeight};`;
		} else if (!st.test(n)) continue;
		y.push({
			text: n,
			url: i,
			image: a,
			size: ut(p, t) || "auto",
			x: ut(m, t) || "0%",
			y: ut(h, t) || "0%",
			repeat: ut(g, t) || "repeat",
			origin: ut(_, t) || "padding-box",
			clip: r
		});
	}
	if (!y.length) return null;
	let x = r / s, S = i / s, C = o.map((e) => e / s), w = [
		d(t.paddingTop),
		d(t.paddingRight),
		d(t.paddingBottom),
		d(t.paddingLeft)
	], T = c * s;
	if (y.every((e) => !e.url && !e.text.startsWith("repeating-"))) {
		let e = Math.max(x, S);
		e * T > lt && (T = lt / e);
	}
	x * S * T * T > ct && (T = Math.sqrt(ct / (x * S))), T = Math.min(T, 4096 / x, 4096 / S);
	let E = [
		"bg",
		n,
		b,
		t.backgroundSize,
		t.backgroundPositionX,
		t.backgroundPositionY,
		t.backgroundRepeat,
		t.backgroundOrigin,
		t.backgroundClip,
		Math.round(x * 4),
		Math.round(S * 4),
		C.join(","),
		w.join(","),
		T.toFixed(3)
	].join("|"), D = (e) => {
		if (e === "border-box") return {
			x: 0,
			y: 0,
			width: x,
			height: S
		};
		let t = e === "content-box" ? [
			C[0] + w[0],
			C[1] + w[1],
			C[2] + w[2],
			C[3] + w[3]
		] : C;
		return {
			x: t[3] ?? 0,
			y: t[0] ?? 0,
			width: Math.max(0, x - (t[1] ?? 0) - (t[3] ?? 0)),
			height: Math.max(0, S - (t[0] ?? 0) - (t[2] ?? 0))
		};
	};
	return {
		key: E,
		draw: () => {
			let e = Math.max(1, Math.ceil(x * T)), t = Math.max(1, Math.ceil(S * T));
			dt ? (dt.width = e, dt.height = t) : (dt = new OffscreenCanvas(e, t), ft = dt.getContext("2d"));
			let n = dt, r = ft;
			if (!r) return null;
			r.scale(T, T);
			for (let e = y.length - 1; e >= 0; --e) {
				let t = y[e];
				t && gt(r, t, D(t.origin), D(t.clip), T);
			}
			return a(n);
		}
	};
}
function mt(e, t) {
	let n = e.split(" ");
	if (n.length === 2) {
		let e = p(n[1] ?? "", t) ?? 0;
		return n[0] === "right" || n[0] === "bottom" ? t - e : e;
	}
	switch (e) {
		case "left":
		case "top": return 0;
		case "right":
		case "bottom": return t;
		case "center": return t / 2;
	}
	let r = /^calc\(\s*(-?[\d.]+)%\s*([+-])\s*(-?[\d.]+)px\s*\)$/.exec(e);
	return r ? Number(r[1]) / 100 * t + (r[2] === "-" ? -1 : 1) * Number(r[3]) : p(e, t) ?? 0;
}
function ht(e, t, n) {
	if (e === "cover" || e === "contain") {
		if (!n) return {
			width: t.width,
			height: t.height
		};
		let r = e === "cover" ? Math.max(t.width / n.width, t.height / n.height) : Math.min(t.width / n.width, t.height / n.height);
		return {
			width: n.width * r,
			height: n.height * r
		};
	}
	let [r = "auto", i = "auto"] = e.split(" "), a = r === "auto" ? null : p(r, t.width), o = i === "auto" ? null : p(i, t.height);
	return n ? a === null && o === null ? {
		width: n.width,
		height: n.height
	} : (a === null && (a = (o ?? 0) * n.width / n.height), o === null && (o = a * n.height / n.width), {
		width: a,
		height: o
	}) : {
		width: a ?? t.width,
		height: o ?? t.height
	};
}
function gt(e, t, n, r, i) {
	if (r.width <= 0 || r.height <= 0) return;
	let a = t.image ? {
		width: t.image.naturalWidth || 1,
		height: t.image.naturalHeight || 1
	} : null, o = ht(t.size, n, a);
	if (!(o.width > 0 && o.height > 0)) return;
	let s = n.x + mt(t.x, n.width - o.width), c = n.y + mt(t.y, n.height - o.height), [l, u] = _t(t.repeat);
	if (e.save(), e.beginPath(), e.rect(r.x, r.y, r.width, r.height), e.clip(), !l && !u) {
		t.image ? e.drawImage(t.image, s, c, o.width, o.height) : (e.translate(s, c), Pt(e, t.text, o.width, o.height)), e.restore();
		return;
	}
	let d = t.image, f = a?.width ?? 1, p = a?.height ?? 1;
	if (!d) {
		f = Math.max(1, Math.round(o.width * i)), p = Math.max(1, Math.round(o.height * i));
		let n = new OffscreenCanvas(f, p), r = n.getContext("2d");
		if (!r) {
			e.restore();
			return;
		}
		r.scale(f / o.width, p / o.height), Pt(r, t.text, o.width, o.height), d = n;
	}
	let m = e.createPattern(d, l && u ? "repeat" : l ? "repeat-x" : "repeat-y");
	m && (m.setTransform(new DOMMatrix().translateSelf(s, c).scaleSelf(o.width / f, o.height / p)), e.fillStyle = m, e.fillRect(r.x, r.y, r.width, r.height)), e.restore();
}
function _t(e) {
	switch (e) {
		case "no-repeat": return [!1, !1];
		case "repeat-x": return [!0, !1];
		case "repeat-y": return [!1, !0];
	}
	let [t = "repeat", n = t] = e.split(" ");
	return [t !== "no-repeat", n !== "no-repeat"];
}
var vt = /* @__PURE__ */ new Set([
	"to",
	"at",
	"from",
	"in",
	"circle",
	"ellipse",
	"closest-side",
	"closest-corner",
	"farthest-side",
	"farthest-corner"
]), yt = /^-?[\d.]+(?:e-?\d+)?(deg|rad|grad|turn|px|%)?$/i;
function bt(e) {
	let t = /^(-?[\d.]+(?:e-?\d+)?)(deg|rad|grad|turn)?$/i.exec(e);
	if (!t) return null;
	let n = Number(t[1]);
	switch ((t[2] ?? "deg").toLowerCase()) {
		case "rad": return n;
		case "grad": return n * Math.PI / 200;
		case "turn": return n * Math.PI * 2;
		default: return n * Math.PI / 180;
	}
}
function xt(e, t) {
	if (e.endsWith("%")) return Number.parseFloat(e) / 100;
	if (e.endsWith("px")) return t > 0 ? Number.parseFloat(e) / t : 0;
	let n = bt(e);
	if (n !== null && /[a-z]$/i.test(e)) return n / (Math.PI * 2);
	let r = Number.parseFloat(e);
	return Number.isFinite(r) && r === 0 ? 0 : null;
}
function St(e, n) {
	let r = [];
	for (let i of e) {
		let e = f(i, " "), a = [];
		for (; e.length > 1 && yt.test(e[e.length - 1] ?? "");) a.unshift(e.pop() ?? "");
		if (e.length === 1 && yt.test(e[0] ?? "")) continue;
		let o = t(e.join(" "));
		if (o) {
			a.length || r.push({
				color: o,
				pos: null
			});
			for (let e of a) r.push({
				color: o,
				pos: xt(e, n)
			});
		}
	}
	return r;
}
function Ct(e) {
	if (!e.length) return [];
	let t = e[0], n = e[e.length - 1];
	t && t.pos === null && (t.pos = 0), n && n.pos === null && (n.pos = 1);
	let r = -Infinity;
	for (let t of e) t.pos !== null && (t.pos = Math.max(t.pos, r), r = t.pos);
	let i = 0;
	for (let t = 1; t < e.length; t += 1) if (e[t]?.pos !== null) {
		let n = e[i]?.pos ?? 0, r = e[t]?.pos ?? n;
		for (let a = i + 1; a < t; a += 1) {
			let o = e[a];
			o && (o.pos = n + (r - n) * (a - i) / (t - i));
		}
		i = t;
	}
	return e.map((e) => ({
		color: e.color,
		pos: e.pos ?? 0
	}));
}
function wt(e, t, n) {
	let r = e[0]?.pos ?? 0, i = (e[e.length - 1]?.pos ?? 0) - r;
	if (!(i > 1e-6)) return e;
	let a = Math.floor((t - r) / i), o = Math.ceil((n - r) / i), s = [];
	for (let t = a; t <= o && s.length < 2048; t += 1) for (let n of e) s.push({
		color: n.color,
		pos: n.pos + t * i
	});
	return s;
}
var Tt = (e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4, Et = (e) => e <= .0031308 ? e * 12.92 : 1.055 * Math.max(0, e) ** (1 / 2.4) - .055;
function Dt([e, t, n]) {
	let r = Tt(e), i = Tt(t), a = Tt(n), o = Math.cbrt(.4122214708 * r + .5363325363 * i + .0514459929 * a), s = Math.cbrt(.2119034982 * r + .6806995451 * i + .1073969566 * a), c = Math.cbrt(.0883024619 * r + .2817188376 * i + .6299787005 * a);
	return [
		.2104542553 * o + .793617785 * s - .0040720468 * c,
		1.9779984951 * o - 2.428592205 * s + .4505937099 * c,
		.0259040371 * o + .7827717662 * s - .808675766 * c
	];
}
function Ot([e, t, n]) {
	let r = (e + .3963377774 * t + .2158037573 * n) ** 3, i = (e - .1055613458 * t - .0638541728 * n) ** 3, a = (e - .0894841775 * t - 1.291485548 * n) ** 3;
	return [
		Et(4.0767416621 * r - 3.3077115913 * i + .2309699292 * a),
		Et(-1.2684380046 * r + 2.6097574011 * i - .3413193965 * a),
		Et(-.0041960863 * r - .7034186147 * i + 1.707614701 * a)
	];
}
function kt(e, t, n, r) {
	let i = e[3] + (t[3] - e[3]) * n;
	if (i <= 0) return [
		0,
		0,
		0,
		0
	];
	if (r) {
		let r = Dt(e), a = Dt(t), [o, s, c] = Ot([
			0,
			1,
			2
		].map((o) => ((r[o] ?? 0) * e[3] + ((a[o] ?? 0) * t[3] - (r[o] ?? 0) * e[3]) * n) / i));
		return [
			o,
			s,
			c,
			i
		];
	}
	let a = (r) => (e[r] * e[3] + (t[r] * t[3] - e[r] * e[3]) * n) / i;
	return [
		a(0),
		a(1),
		a(2),
		i
	];
}
var At = 8, jt = (e, t) => e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3];
function Mt(t, n, r, i, a) {
	let o = i - r || 1, s = (e) => Math.min(1, Math.max(0, (e - r) / o));
	for (let o = 0; o < n.length; o += 1) {
		let c = n[o];
		if (!c) continue;
		t.addColorStop(s(c.pos), e(c.color));
		let l = n[o + 1];
		if (!(!l || l.pos <= c.pos || jt(c.color, l.color)) && !(c.pos < r && l.pos < r || c.pos > i && l.pos > i)) for (let n = 1; n < At; n += 1) {
			let r = n / At;
			t.addColorStop(s(c.pos + (l.pos - c.pos) * r), e(kt(c.color, l.color, r, a)));
		}
	}
}
function Nt(e) {
	let t = e.indexOf("in");
	if (t < 0) return !1;
	let n = e[t + 1] ?? "", r = t + 2;
	return e[r + 1] === "hue" && (r += 2), e.splice(t, r - t), n === "oklab" || n === "oklch";
}
function Pt(e, t, n, r) {
	let i = st.exec(t);
	if (!i) return;
	let a = !!i[1], o = i[2], s = f(t.slice(i[0].length, t.lastIndexOf(")")), ","), c = f(s[0] ?? "", " "), l = vt.has(c[0] ?? "") || yt.test(c[0] ?? ""), u = l ? c : [], d = l ? s.slice(1) : s, m = Nt(u);
	if (o === "linear") {
		let t = Math.PI;
		if (u[0] === "to") {
			let e = new Set(u.slice(1)), i = e.has("right") ? 1 : e.has("left") ? -1 : 0, a = e.has("bottom") ? 1 : e.has("top") ? -1 : 0;
			t = i && a ? Math.atan2(i * r, -(a * n)) : i > 0 ? Math.PI / 2 : i < 0 ? -Math.PI / 2 : a < 0 ? 0 : Math.PI;
		} else u[0] && (t = bt(u[0]) ?? Math.PI);
		let i = Math.sin(t), o = Math.cos(t), s = Math.abs(n * i) + Math.abs(r * o), c = Ct(St(d, s));
		if (!c.length) return;
		a && (c = wt(c, 0, 1));
		let l = c[0]?.pos ?? 0, f = c[c.length - 1]?.pos ?? 1;
		f - l < 1e-6 && (f = l + 1e-6);
		let p = n / 2, h = r / 2, g = (e) => [p + i * s * (e - .5), h - o * s * (e - .5)], [_, v] = g(l), [y, b] = g(f), x = e.createLinearGradient(_, v, y, b);
		Mt(x, c, l, f, m), e.fillStyle = x, e.fillRect(0, 0, n, r);
		return;
	}
	let h = u.indexOf("at"), g = n / 2, _ = r / 2;
	if (h >= 0) {
		let [e = "center", t = "center"] = u.slice(h + 1);
		(e === "top" || e === "bottom" || t === "left" || t === "right") && ([e, t] = [t, e]), g = mt(e, n), _ = mt(t, r);
	}
	let v = h >= 0 ? u.slice(0, h) : u;
	if (o === "conic") {
		let t = v.indexOf("from"), i = t >= 0 ? bt(v[t + 1] ?? "0") ?? 0 : 0, o = Ct(St(d, 1));
		if (!o.length) return;
		a && (o = wt(o, 0, 1));
		let s = e.createConicGradient(i - Math.PI / 2, g, _);
		Mt(s, o, 0, 1, m), e.fillStyle = s, e.fillRect(0, 0, n, r);
		return;
	}
	let y = v.includes("circle") || !v.includes("ellipse") && v.filter((e) => yt.test(e)).length === 1, b = v.filter((e) => yt.test(e)), x = v.find((e) => e.startsWith("closest-") || e.startsWith("farthest-")) ?? "farthest-corner", S = [g, n - g].map(Math.abs), C = [_, r - _].map(Math.abs), w = {
		x: Math.min(...S),
		y: Math.min(...C)
	}, T = {
		x: Math.max(...S),
		y: Math.max(...C)
	}, E, D;
	if (b.length) E = p(b[0] ?? "0", n) ?? 0, D = y ? E : p(b[1] ?? b[0] ?? "0", r) ?? E;
	else {
		let e = x.endsWith("side"), t = x.startsWith("closest") ? w : T;
		y ? (E = D = e ? Math.min(t.x, t.y) : Math.hypot(t.x, t.y), e && x.startsWith("farthest") && (E = D = Math.max(t.x, t.y))) : e ? (E = t.x, D = t.y) : (E = t.x * Math.SQRT2, D = t.y * Math.SQRT2);
	}
	E = Math.max(E, .001), D = Math.max(D, .001);
	let O = Ct(St(d, E));
	if (!O.length) return;
	for (let e of O) e.pos = Math.max(0, e.pos);
	if (a) {
		let e = Math.max(...[0, n].flatMap((e) => [0, r].map((t) => Math.hypot((e - g) / E, (t - _) / D))));
		O = wt(O, 0, e);
	}
	let k = O[0]?.pos ?? 0, A = O[O.length - 1]?.pos ?? 1;
	A - k < 1e-6 && (A = k + 1e-6);
	let ee = e.createRadialGradient(g, _, k * E, g, _, A * E);
	Mt(ee, O, k, A, m);
	let j = D / E;
	e.save(), e.translate(0, _), e.scale(1, j), e.translate(0, -_), e.fillStyle = ee, e.fillRect(0, _ - _ / j, n, r / j), e.restore();
}
// src/capture/walk.ts
var Ft = /* @__PURE__ */ new Set([
	"SCRIPT",
	"STYLE",
	"LINK",
	"META",
	"TITLE",
	"HEAD",
	"BASE",
	"NOSCRIPT",
	"TEMPLATE",
	"SOURCE",
	"TRACK",
	"PARAM",
	"AREA",
	"MAP",
	"DATALIST",
	"BR",
	"WBR",
	"AUDIO",
	"OPTION",
	"OPTGROUP"
]), It = /* @__PURE__ */ new Set([
	"checkbox",
	"radio",
	"range",
	"color",
	"file",
	"hidden",
	"image"
]), Lt = /* @__PURE__ */ new Set([
	"button",
	"submit",
	"reset"
]), Rt = [
	.5,
	.5,
	.5,
	.18
], zt = 1e7, Bt = "data-lg-labels", Vt = 0, Ht = 1, Ut = 2, Wt = (e) => e === 0 ? Vt : 4 + e * 2, Gt = (e) => 3 + e * 2, Kt = (e) => e.nodeType === 1, qt = (e) => e.nodeType === 3;
function Jt(e, t) {
	try {
		return e.matches(t);
	} catch {
		return !1;
	}
}
function Yt(e, t) {
	return e.owner === t.owner && e.flow.scroller === t.flow.scroller && e.flow.clip === t.flow.clip && e.abs.scroller === t.abs.scroller && e.abs.clip === t.abs.clip && e.fixed.scroller === t.fixed.scroller && e.fixed.clip === t.fixed.clip && Math.abs(e.opacity - t.opacity) < 1e-4 && Math.abs(e.zoom - t.zoom) < 1e-4 && e.flexItem === t.flexItem && e.decorations.length === t.decorations.length && e.decorations.every((e, n) => {
		let r = t.decorations[n];
		return !!r && e.underline === r.underline && e.overline === r.overline && e.lineThrough === r.lineThrough && e.color === r.color && e.thickness === r.thickness && e.offset === r.offset;
	}) && (e.ellipsis === t.ellipsis || !!e.ellipsis && !!t.ellipsis && e.ellipsis.left === t.ellipsis.left && e.ellipsis.right === t.ellipsis.right);
}
function Xt() {
	let e = {
		scroller: 0,
		clip: 0
	};
	return {
		owner: 0,
		flow: e,
		abs: e,
		fixed: {
			scroller: 1,
			clip: 0
		},
		opacity: 1,
		zoom: 1,
		decorations: [],
		ellipsis: null,
		flexItem: !1
	};
}
function Zt(e) {
	if (e.shadowRoot) return e.shadowRoot.childNodes;
	if (e instanceof HTMLSlotElement) {
		let t = e.assignedNodes({ flatten: !0 });
		return t.length ? t : e.childNodes;
	}
	return e.childNodes;
}
var Qt = class {
	root;
	frames;
	store;
	ledger;
	host;
	records = /* @__PURE__ */ new Map();
	labelHosts = /* @__PURE__ */ new Set();
	forms = /* @__PURE__ */ new Set();
	keys = /* @__PURE__ */ new WeakMap();
	nextKey = 1;
	range = document.createRange();
	lifted = [];
	snapshots = /* @__PURE__ */ new WeakMap();
	dpr = 1;
	epoch = 0;
	constructor(e, t, n, r, i) {
		this.root = e, this.frames = t, this.store = n, this.ledger = r, this.host = i;
	}
	begin(e, t) {
		this.dpr = devicePixelRatio || 1, this.frames.begin();
		let n = this.frames.scrollers.get(0), r = this.frames.scrollers.get(1);
		if (n && (t || !n.cull)) {
			let e = this.frames.chain(0), t = innerWidth, r = innerHeight;
			n.cull = D({
				x: e.x,
				y: e.y,
				width: t,
				height: r
			}, t, r);
		}
		r && (t || !r.cull) && (r.cull = D({
			x: 0,
			y: 0,
			width: innerWidth,
			height: innerHeight
		}, innerWidth / 4, innerHeight / 4));
		for (let t of this.labelHosts) t.isConnected ? e.some((e) => t.contains(e) || e.contains(t)) && this.lift(t) : this.labelHosts.delete(t);
	}
	end() {
		for (let e of this.lifted) e.setAttribute(Bt, "");
		this.lifted = [];
	}
	lift(e) {
		e.hasAttribute(Bt) && (e.removeAttribute(Bt), this.lifted.push(e));
	}
	key(e, t) {
		let n = this.keys.get(e);
		n || this.keys.set(e, n = []);
		let r = n[t];
		return r === void 0 && (r = this.nextKey++, n[t] = r), r;
	}
	cullOf(e) {
		return this.frames.scrollers.get(e)?.cull ?? null;
	}
	visible(e, t) {
		let n = this.cullOf(t.scroller);
		if (n && !T(e, n)) return !1;
		if (t.clip && this.frames.clipScroller(t.clip) === t.scroller) {
			let n = this.frames.clipRect(t.clip);
			if (n && !T(e, n)) return !1;
		}
		return !0;
	}
	walk(e, t, n, r) {
		let i = this.records.get(e), a = i ? i.children : [];
		if (i ? (this.retireOwn(i), i.parent = n, i.input = t) : (i = {
			kind: "element",
			el: e,
			parent: n,
			input: t,
			state: "hidden",
			rect: {
				x: 0,
				y: 0,
				width: 0,
				height: 0
			},
			boxScroller: 0,
			drafts: [],
			children: [],
			layered: !1,
			context: !1,
			z: 0,
			top: !1,
			fixed: !1,
			scroller: 0,
			clip: 0,
			value: null
		}, this.records.set(e, i)), i.drafts = [], i.children = [], i.layered = !1, i.context = !1, i.z = 0, i.top = !1, i.fixed = !1, i.scroller = 0, i.clip = 0, i.value = null, this.fill(i, r), a.length) {
			let e = new Set(i.children);
			for (let t of a) e.has(t) || (t.kind !== "element" || t.parent === i) && this.drop(t);
		}
		return i;
	}
	reconcile(e) {
		if (e.state === "hidden") return;
		let t = e.el.getBoundingClientRect(), n = this.frames.normalise(t, e.boxScroller);
		if (e.state === "culled") {
			let t = this.cullOf(e.boxScroller);
			!t || T(n, t) ? this.walk(e.el, e.input, e.parent, !0) : e.rect = n;
		} else w(n, e.rect) || (Math.abs(n.width - e.rect.width) < .01 && Math.abs(n.height - e.rect.height) < .01 ? this.translate(e, n.x - e.rect.x, n.y - e.rect.y) : this.walk(e.el, e.input, e.parent, !1));
	}
	translate(e, t, n) {
		e.rect = O(e.rect, t, n);
		for (let r of e.drafts) this.move(r, t, n);
		if (e.clip && this.frames.shiftClip(e.clip, t, n), e.scroller) {
			let r = this.frames.scrollers.get(e.scroller);
			r?.cull && (r.cull = O(r.cull, t, n));
		}
		for (let r of e.children) if (r.kind === "text") {
			for (let e of r.drafts) this.move(e, t, n);
			r.covered &&= {
				top: r.covered.top + n,
				bottom: r.covered.bottom + n
			};
		} else !r.fixed && !r.top && this.translate(r, t, n);
	}
	move(e, t, n) {
		e.rect = O(e.rect, t, n), this.ledger.touch(e);
	}
	retireOwn(e) {
		for (let t of e.drafts) this.ledger.retire(t);
		e.drafts = [], this.frames.scrollers.get(e.boxScroller)?.sticky.delete(e), this.forms.delete(e);
	}
	drop(e) {
		if (e.kind === "text") {
			for (let t of e.drafts) this.ledger.retire(t);
			e.drafts = [];
		} else {
			this.records.get(e.el) === e && this.records.delete(e.el), this.retireOwn(e);
			for (let t of e.children) (t.kind !== "element" || t.parent === e) && this.drop(t);
			e.children = [];
		}
	}
	adopt(e, t) {
		t.drafts.push(e), this.ledger.adopt(e);
	}
	fill(e, t) {
		let n = e.el, r = e.input, i = this.host.surfaceOf(n);
		i?.labelsInGlass && (this.labelHosts.add(n), this.lift(n));
		let a = getComputedStyle(n), o = a.position, s = n.tagName;
		e.top = s === "DIALOG" && Jt(n, ":modal") || n.hasAttribute("popover") && Jt(n, ":popover-open");
		let c = e.top ? {
			scroller: 1,
			clip: 0
		} : o === "absolute" ? r.abs : o === "fixed" ? r.fixed : r.flow;
		e.boxScroller = c.scroller, e.fixed = o === "fixed" || e.top;
		let l = n.getBoundingClientRect(), u = this.frames.normalise(l, c.scroller);
		e.rect = u;
		let f = a.display;
		if (f === "none") {
			e.state = "hidden";
			return;
		}
		if (l.width > 0 && l.height > 0 && !this.visible(u, c)) {
			e.state = "culled";
			return;
		}
		let p = a.visibility, m = Number.parseFloat(a.opacity);
		if (p !== "visible" || a.contentVisibility === "hidden" || !(m > 0)) {
			e.state = "hidden";
			return;
		}
		e.state = "drawn";
		let v = a.transform, y = a.scale, b = a.rotate, x = a.translate, S = r.zoom * C(v, y, a.zoom), w = o !== "static", T = a.zIndex, E = (w || r.flexItem) && T !== "auto" ? Number.parseInt(T, 10) || 0 : null, k = (e) => !!e && e !== "none", A = v !== "none" || k(y) || k(b) || k(x), ee = a.filter, j = a.contain, M = j !== "none" && /paint|strict|content|layout/.test(j);
		e.context = n === this.root || E !== null || o === "fixed" || o === "sticky" || m < 1 || A || ee !== "none" || a.isolation === "isolate" || a.mixBlendMode !== "normal" || M, e.layered = n !== this.root && (w || e.context), e.z = E ?? 0, o === "sticky" && this.frames.scrollers.get(c.scroller)?.sticky.add(e);
		let te = r.opacity * m, N = {
			owner: r.owner,
			scroller: c.scroller,
			clip: c.clip,
			opacity: te
		}, P = [
			d(a.borderTopWidth) * S,
			d(a.borderRightWidth) * S,
			d(a.borderBottomWidth) * S,
			d(a.borderLeftWidth) * S
		], F = null, I = () => F ??= h(a, u.width / S, u.height / S, S), L = n === document.documentElement || n === document.body;
		if (!i?.body) {
			this.box(e, a, u, P, N, f, S, I, L);
			let t = a.backgroundImage;
			t !== "none" && !L && this.background(e, a, t, u, P, N, S, I);
		}
		let ne = i ? i.id : r.owner;
		if (f === "list-item" && this.marker(e, a, u, P, {
			...N,
			owner: ne
		}, S), this.content(e, a, s, u, P, N, S, I)) return;
		let R = c, z = a.overflowX, B = a.overflowY, re = f === "inline" ? r.ellipsis : null;
		if ((z !== "visible" || B !== "visible") && !L) {
			let t = _(u, P[0], P[1], P[2], P[3]), r = {
				x: z === "visible" ? t.x - zt : t.x,
				y: B === "visible" ? t.y - zt : t.y,
				width: z === "visible" ? t.width + zt * 2 : t.width,
				height: B === "visible" ? t.height + zt * 2 : t.height
			}, i = this.frames.ensureClip(n, c.clip, c.scroller, r, g(I(), P[0], P[1], P[2], P[3]));
			e.clip = i;
			let o = /^(auto|scroll)$/.test(z) || /^(auto|scroll)$/.test(B), s = (z === "hidden" || B === "hidden") && (n.scrollTop !== 0 || n.scrollLeft !== 0 || !!this.frames.scrollerFor(n));
			if (o || s) {
				let r = this.frames.ensureScroller(n, c.scroller, S, i);
				e.scroller = r.id;
				let a = this.frames.chain(c.scroller), o = this.frames.chain(r.id), s = O(t, o.x - a.x, o.y - a.y);
				r.cull = D(s, Math.max(s.width, 256), Math.max(s.height, 256)), R = {
					scroller: r.id,
					clip: i
				}, this.host.watch(n);
			} else if (R = {
				scroller: c.scroller,
				clip: i
			}, a.textOverflow === "ellipsis" && z !== "visible") {
				let e = _(t, d(a.paddingTop) * S, d(a.paddingRight) * S, d(a.paddingBottom) * S, d(a.paddingLeft) * S);
				re = {
					scroller: c.scroller,
					left: e.x,
					right: e.x + e.width
				};
			}
		}
		let V = a.textDecorationLine, H = f.startsWith("inline-") || o === "absolute" || o === "fixed" ? [] : r.decorations;
		if (V && V !== "none") {
			let e = {
				underline: V.includes("underline"),
				overline: V.includes("overline"),
				lineThrough: V.includes("line-through"),
				color: a.textDecorationColor,
				thickness: a.textDecorationThickness.endsWith("px") ? d(a.textDecorationThickness) : 0,
				offset: a.textUnderlineOffset.endsWith("px") ? d(a.textUnderlineOffset) : 0
			};
			H = [...H, e];
		}
		let U = {
			owner: ne,
			flow: R,
			abs: w || e.top ? R : r.abs,
			fixed: A || ee !== "none" || M || e.top ? R : r.fixed,
			opacity: te,
			zoom: S,
			decorations: H,
			ellipsis: re,
			flexItem: /flex|grid/.test(f)
		};
		n.shadowRoot && this.host.shadow(n.shadowRoot), this.children(e, a, U, t);
	}
	children(e, t, n, r) {
		let i = Zt(e.el), a;
		for (let o = 0; o < i.length; o += 1) {
			let s = i[o];
			if (!s) continue;
			if (qt(s)) {
				if (!Ge(s.data) || (a === void 0 && (a = Ce(t, n.decorations)), !a)) continue;
				e.children.push(this.text(s, a, n));
				continue;
			}
			if (!Kt(s) || Ft.has(s.tagName) || s.hasAttribute("data-lg-ignore") || s.hasAttribute("data-lg-canvas")) continue;
			let c = this.records.get(s);
			!r && c && c.parent === e && Yt(c.input, n) ? (this.reconcile(c), e.children.push(c)) : e.children.push(this.walk(s, n, e, !0));
		}
	}
	box(e, r, i, a, o, s, c, l, d) {
		let f = t(r.backgroundColor) ?? n, p = n, m = [
			"Top",
			"Right",
			"Bottom",
			"Left"
		];
		for (let e = 0; e < 4; e += 1) {
			if ((a[e] ?? 0) <= 0) continue;
			let i = m[e] ?? "Top";
			p = t(r.getPropertyValue(`border-${i.toLowerCase()}-color`)) ?? n;
			break;
		}
		let g = p[3] > 0, _ = d ? [] : y(r.boxShadow, c);
		if (f[3] <= 0 && !g && !_.length) return;
		let v = (e, t, n) => ({
			kind: "box",
			key: e,
			...o,
			order: NaN,
			rect: t,
			radii: n,
			fill: f,
			border: g ? a : [
				0,
				0,
				0,
				0
			],
			borderColor: p,
			shadows: _
		});
		if (d) {
			if (f[3] <= 0) return;
			let t = v(this.key(e.el, Vt), {
				x: 0,
				y: 0,
				width: innerWidth,
				height: innerHeight
			}, u);
			t.scroller = 1, t.clip = 0, t.kind === "box" && (t.border = [
				0,
				0,
				0,
				0
			]), this.adopt(t, e);
		} else {
			if (s === "inline") {
				let t = e.el.getClientRects();
				if (t.length > 1) {
					for (let n = 0; n < t.length; n += 1) {
						let i = t[n];
						if (!i || i.width <= 0 || i.height <= 0) continue;
						let a = this.frames.normalise(i, o.scroller);
						this.adopt(v(this.key(e.el, Wt(n)), a, h(r, a.width / c, a.height / c, c)), e);
					}
					return;
				}
			}
			i.width <= 0 || i.height <= 0 || this.adopt(v(this.key(e.el, Vt), i, l()), e);
		}
	}
	background(e, t, n, r, i, a, o, s) {
		if (r.width <= 0 || r.height <= 0) return;
		let c = pt(e.el, t, n, r.width, r.height, i, o, this.dpr, (e) => this.host.loaded(e));
		if (!c) return;
		let l = this.store.get(c.key);
		if (!l) {
			let e = c.draw();
			if (!e) return;
			l = this.store.putSync(c.key, e);
		}
		this.adopt(this.bitmap(this.key(e.el, Ht), a, r, s(), l), e);
	}
	bitmap(e, t, n, r, i, a) {
		return {
			kind: "bitmap",
			key: e,
			...t,
			order: NaN,
			rect: n,
			radii: r,
			res: i,
			source: a ?? {
				x: 0,
				y: 0,
				width: i.width,
				height: i.height
			}
		};
	}
	text(e, t, n) {
		let r = n.flow, i = {
			kind: "text",
			node: e,
			drafts: [],
			covered: null,
			scroller: r.scroller
		}, a = this.range;
		a.selectNodeContents(e);
		let o = Pe(a.getClientRects());
		if (!o.length) return i;
		let s = this.frames.chain(r.scroller), c = this.cullOf(r.scroller), l = r.clip && this.frames.clipScroller(r.clip) === r.scroller ? this.frames.clipRect(r.clip) : null, u = [], d = [];
		for (let e = 0; e < o.length; e += 1) {
			let t = o[e];
			if (!t) continue;
			let n = {
				x: t.left + s.x,
				y: t.top + s.y,
				width: t.right - t.left,
				height: t.bottom - t.top
			};
			u.push(n), c && !T(n, c) || l && !T(n, l) || d.push(e);
		}
		if (d.length < o.length && c && (i.covered = {
			top: c.y,
			bottom: c.y + c.height
		}), !d.length) return i;
		let f = e.data, p = o.length === 1 ? [0, f.length] : Re(a, e, o, d, t.whiteSpace), m = !/^(pre|pre-wrap|break-spaces)$/.test(t.whiteSpace), h = {
			owner: n.owner,
			scroller: r.scroller,
			clip: r.clip,
			opacity: n.opacity
		};
		for (let s of d) {
			let c = p[s] ?? -1, l = p[s + 1] ?? -1, d = u[s];
			if (c < 0 || l <= c || !d) continue;
			let g = f.slice(c, l), _ = He(g, t, m && /^\s/.test(g) && Be(a, e, c), s === o.length - 1);
			if (!_) continue;
			let v = n.ellipsis;
			if (v && v.scroller === r.scroller) {
				if (t.direction === "ltr" && d.x + d.width > v.right + .5) {
					let e = Math.max(0, v.right - d.x);
					_ = We(_, t, e / n.zoom), d = {
						...d,
						width: e
					};
				} else if (t.direction === "rtl" && d.x < v.left - .5) {
					let e = Math.max(0, d.x + d.width - v.left);
					_ = We(_, t, e / n.zoom), d = {
						...d,
						x: v.left,
						width: e
					};
				}
			}
			let y = t.justify && s < o.length - 1, b = this.run(this.key(e, s), _, t, d, n.zoom, h, y, this.labelDpr(e.parentElement, h.owner));
			b && this.adopt(b, i);
		}
		return i;
	}
	labelDpr(e, t) {
		return t && this.dpr < 2 && e?.closest("[data-lg-segmented]:not([data-lg-native-labels])") ? this.dpr * 2 : this.dpr;
	}
	run(e, t, n, r, i, a, o, s = this.dpr) {
		if (r.width <= 0 || r.height <= 0) return null;
		let c = {
			text: t,
			style: n,
			box: r,
			zoom: i,
			dpr: s,
			fill: o,
			subpixel: a.owner !== 0
		}, l = `${this.epoch}${Ye(c)}`, d = this.store.get(l);
		if (!d) {
			let e = Qe(c);
			if (!e) return null;
			d = this.store.putSync(l, e.image), d.meta = e.meta;
		}
		let f = d.meta;
		return f ? this.bitmap(e, a, it(r, i, s, f, d), u, d) : null;
	}
	marker(e, r, i, a, o, s) {
		let c = r.listStyleType;
		if (c === "none") return;
		let l = Ce(getComputedStyle(e.el, "::marker"), []) ?? Ce(r, []);
		if (!l) return;
		let f = Me(l), p = i.y + a[0] + d(r.paddingTop) * s, m = (f.ascent + f.descent) * s, h = $t(e.el);
		if (h) {
			this.range.selectNodeContents(h);
			let e = Pe(this.range.getClientRects())[0];
			e && (p = e.top + this.frames.chain(o.scroller).y, m = e.bottom - e.top);
		}
		let g = r.listStylePosition === "inside", _ = r.direction === "rtl", v = i.x + a[3] + d(r.paddingLeft) * s, y = i.x + i.width - a[1] - d(r.paddingRight) * s, b = this.key(e.el, Ut);
		if (c === "disc" || c === "circle" || c === "square") {
			let r = f.ascent, i = (r * 2 / 3 + 1) / 2, a = p + m * (r / (r + f.descent || 1)), d = l.size * .78, h = i * s, x = _ ? g ? y - h : y + d * s : g ? v : v - (i + d) * s, S = a - r / 2 * s, C = t(l.color) ?? n, w = c === "circle", T = Math.max(1, i / 5) * s;
			this.adopt({
				kind: "box",
				key: b,
				...o,
				order: NaN,
				rect: {
					x,
					y: S,
					width: h,
					height: h
				},
				radii: c === "square" ? u : [
					h / 2,
					h / 2,
					h / 2,
					h / 2
				],
				fill: w ? n : C,
				border: w ? [
					T,
					T,
					T,
					T
				] : [
					0,
					0,
					0,
					0
				],
				borderColor: w ? C : n,
				shadows: []
			}, e);
			return;
		}
		let x = rn(e.el, c);
		if (!x) return;
		let S = Z(x, l) * s, C = Z(" ", l) * s, w = _ ? g ? y - S : y + C : g ? v : v - C - S, T = this.run(b, x, l, {
			x: w,
			y: p,
			width: S,
			height: m
		}, s, o, !1);
		T && this.adopt(T, e);
	}
	content(e, t, n, r, i, a, o, s) {
		let c = e.el, l = () => _(r, i[0] + d(t.paddingTop) * o, i[1] + d(t.paddingRight) * o, i[2] + d(t.paddingBottom) * o, i[3] + d(t.paddingLeft) * o), u = (e) => g(s(), e.y - r.y, r.x + r.width - e.x - e.width, r.y + r.height - e.y - e.height, e.x - r.x);
		return c instanceof HTMLImageElement ? (this.image(e, c, t, l(), a, o, u), !0) : c instanceof SVGSVGElement ? (this.svg(e, c, t, r, a, o), !0) : c instanceof HTMLVideoElement || c instanceof HTMLCanvasElement ? (this.media(e, c, t, l(), a, o, u), !0) : c instanceof HTMLInputElement || c instanceof HTMLTextAreaElement || c instanceof HTMLSelectElement ? (this.form(e, c, t, r, i, l(), a, o, s), !0) : n === "IFRAME" || n === "OBJECT" || n === "EMBED" || c instanceof SVGElement;
	}
	placeholder(e, t, r, i) {
		this.host.tainted(), this.adopt({
			kind: "box",
			key: this.key(e.el, Gt(0)),
			...i,
			order: NaN,
			rect: t,
			radii: r,
			fill: Rt,
			border: [
				0,
				0,
				0,
				0
			],
			borderColor: n,
			shadows: []
		}, e);
	}
	image(e, t, n, r, i, a, o) {
		let s = t.currentSrc || t.src;
		if (!s || !t.complete) return;
		let c = fe(t, r);
		if (t.naturalWidth === 0 && !c.vector) return;
		let l = ce(n.objectFit, n.objectPosition, r, c, a);
		if (!l) return;
		let d = w(l.dest, r) ? o(r) : u, f = G(t, s) ? t : X(s, t, (e) => this.host.loaded(e));
		if (!f) {
			this.placeholder(e, l.dest, d, i);
			return;
		}
		let p = ue(c, l.object, this.dpr, c.vector), m = `img|${p.width}x${p.height}|${s}`, h = this.store.get(m) ?? this.store.putAsync(m, () => q(f, p.width, p.height)), g = p.width / c.width, _ = {
			x: l.source.x * g,
			y: l.source.y * g,
			width: l.source.width * g,
			height: l.source.height * g
		};
		this.adopt(this.bitmap(this.key(t, Gt(0)), i, l.dest, d, h, _), e);
	}
	svg(e, t, n, r, i, a) {
		let o = r.width / a, s = r.height / a;
		if (!(o > 0 && s > 0)) return;
		let c = Math.min(Ke(a, this.labelDpr(t, i.owner)), 4096 / o, 4096 / s), l = Math.max(1, Math.round(o * c)), d = Math.max(1, Math.round(s * c)), f = be(t, n, o, s), p = `svg|${l}x${d}|${f}`, m = this.store.get(p) ?? this.store.putAsync(p, () => xe(f, l, d)), h = {
			x: 0,
			y: 0,
			width: l,
			height: d
		};
		this.adopt(this.bitmap(this.key(t, Gt(0)), i, r, u, m, h), e);
	}
	media(e, t, n, r, i, a, o) {
		let s = t instanceof HTMLVideoElement ? t : null, c = s ? {
			width: s.videoWidth,
			height: s.videoHeight
		} : {
			width: t.width,
			height: t.height
		};
		if (!(c.width > 0 && c.height > 0)) {
			s?.poster && this.poster(e, s, n, r, i, a, o);
			return;
		}
		let l = ce(n.objectFit, n.objectPosition, r, c, a);
		if (!l) return;
		let d = w(l.dest, r) ? o(r) : u, f = this.key(t, Gt(0)), p = ue(c, l.object, this.dpr, !1), m = this.host.sourceOf(t, p);
		if (m) {
			let t = m.state === "ready" ? m.width / c.width : 0, n = {
				x: l.source.x * t,
				y: l.source.y * t,
				width: l.source.width * t,
				height: l.source.height * t
			};
			this.adopt(this.bitmap(f, i, l.dest, d, m, n), e);
			return;
		}
		if (!(s ? K(s) && s.readyState >= 2 : oe(t))) {
			s?.poster ? this.poster(e, s, n, r, i, a, o) : s && this.placeholder(e, l.dest, d, i);
			return;
		}
		let h = (this.snapshots.get(t) ?? 0) + 1;
		this.snapshots.set(t, h);
		let g = this.store.putAsync(`still|${f}|${h}`, () => q(t, p.width, p.height)), _ = p.width / c.width, v = {
			x: l.source.x * _,
			y: l.source.y * _,
			width: l.source.width * _,
			height: l.source.height * _
		};
		this.adopt(this.bitmap(f, i, l.dest, d, g, v), e);
	}
	poster(e, t, n, r, i, a, o) {
		let s = X(t.poster, t, (e) => this.host.loaded(e));
		if (!s) return;
		let c = {
			width: s.naturalWidth,
			height: s.naturalHeight
		}, l = ce(n.objectFit, n.objectPosition, r, c, a);
		if (!l) return;
		let d = ue(c, l.object, this.dpr, !1), f = `img|${d.width}x${d.height}|${t.poster}`, p = this.store.get(f) ?? this.store.putAsync(f, () => q(s, d.width, d.height)), m = d.width / c.width, h = {
			x: l.source.x * m,
			y: l.source.y * m,
			width: l.source.width * m,
			height: l.source.height * m
		}, g = w(l.dest, r) ? o(r) : u;
		this.adopt(this.bitmap(this.key(t, Gt(0)), i, l.dest, g, p, h), e);
	}
	form(e, t, n, r, i, a, o, s, c) {
		let l;
		if (t instanceof HTMLSelectElement) l = t.selectedOptions[0]?.text ?? "";
		else if (t instanceof HTMLInputElement) {
			if (It.has(t.type)) return;
			l = t.value, Lt.has(t.type) && !l ? l = t.type === "reset" ? "Reset" : t.type === "submit" ? "Submit" : "" : t.type === "password" && (l = "•".repeat([...l].length));
		} else l = t.value;
		e.value = t instanceof HTMLSelectElement ? `${t.selectedIndex}` : t.value, this.forms.add(e);
		let u = !l && !(t instanceof HTMLSelectElement) ? t.placeholder : "", f = l || u;
		if (!f) return;
		let p = Ce(u ? getComputedStyle(t, "::placeholder") : n, []);
		if (!p) return;
		let m = _(r, i[0], i[1], i[2], i[3]), h = this.frames.ensureClip(t, o.clip, o.scroller, m, g(c(), i[0], i[1], i[2], i[3]));
		e.clip = h;
		let v = {
			...o,
			clip: h
		}, y = Me(p), b = (y.ascent + y.descent) * s, x = p.direction === "rtl", S = p.align, C = (n, r, i) => {
			let o = Z(n, p) * s, c = S === "center" ? a.x + (a.width - o) / 2 : S === "right" || S === "end" && !x || S === "start" && x ? a.x + a.width - o : a.x;
			c -= t.scrollLeft * s;
			let l = this.run(this.key(t, Gt(i)), n, p, {
				x: c,
				y: r,
				width: o,
				height: b
			}, s, v, !1);
			l && this.adopt(l, e);
		}, w = at(f, p.transform);
		if (!(t instanceof HTMLTextAreaElement)) {
			C(w.replace(/[\r\n]+/g, " "), a.y + (a.height - b) / 2, 0);
			return;
		}
		let T = (n.lineHeight === "normal" ? p.size * 1.2 : d(n.lineHeight)) * s, E = an(w, p, a.width / s), D = a.y - t.scrollTop * s + (T - b) / 2;
		for (let e = 0; e < E.length; e += 1) {
			let t = D + e * T;
			if (t > a.y + a.height) break;
			t + b < a.y || C(E[e] ?? "", t, e);
		}
	}
	recull(e, t) {
		let n = this.cullOf(t);
		if (!n) return;
		let r = D(n, n.width / 3, n.height / 3), i = (e) => {
			for (let a of e.children) if (a.kind !== "text") {
				if (a.boxScroller === t) {
					if (a.state === "culled" && T(a.rect, n)) {
						this.walk(a.el, a.input, a.parent, !0);
						continue;
					}
					if (a.state === "drawn" && a.rect.width > 0 && a.rect.height > 0 && !T(a.rect, r)) {
						this.release(a);
						continue;
					}
					if (a.state === "drawn" && this.partial(a, n)) {
						this.walk(a.el, a.input, a.parent, !1);
						continue;
					}
				}
				a.state === "drawn" && i(a);
			}
		};
		this.partial(e, n) && this.walk(e.el, e.input, e.parent, !1), i(e);
	}
	partial(e, t) {
		for (let n of e.children) if (n.kind === "text" && n.covered && (n.covered.top > t.y || n.covered.bottom < t.y + t.height)) return !0;
		return !1;
	}
	release(e) {
		for (let t of e.children) (t.kind !== "element" || t.parent === e) && this.drop(t);
		this.retireOwn(e), e.children = [], e.state = "culled";
	}
};
function $t(e) {
	let t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT, { acceptNode: (e) => Ge(e.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP }).nextNode();
	return t instanceof Text ? t : null;
}
function en(e, t) {
	let n = "", r = e;
	for (; r > 0;) --r, n = String.fromCharCode(97 + r % 26) + n, r = Math.floor(r / 26);
	return t ? n.toUpperCase() : n;
}
function tn(e, t) {
	if (e <= 0 || e >= 4e3) return `${e}`;
	let n = [
		[1e3, "m"],
		[900, "cm"],
		[500, "d"],
		[400, "cd"],
		[100, "c"],
		[90, "xc"],
		[50, "l"],
		[40, "xl"],
		[10, "x"],
		[9, "ix"],
		[5, "v"],
		[4, "iv"],
		[1, "i"]
	], r = "", i = e;
	for (let [e, t] of n) for (; i >= e;) r += t, i -= e;
	return t ? r.toUpperCase() : r;
}
function nn(e) {
	let t = e.parentElement;
	if (e instanceof HTMLLIElement && e.hasAttribute("value")) return e.value;
	if (!t) return 1;
	let n = [...t.children].filter((e) => e.tagName === "LI"), r = t instanceof HTMLOListElement && t.reversed, i = t instanceof HTMLOListElement && t.hasAttribute("start") ? t.start : r ? n.length : 1;
	for (let t of n) {
		if (t instanceof HTMLLIElement && t.hasAttribute("value") && (i = t.value), t === e) return i;
		i += r ? -1 : 1;
	}
	return i;
}
function rn(e, t) {
	switch (t) {
		case "disc": return "•";
		case "circle": return "◦";
		case "square": return "▪";
		case "disclosure-closed": return "▸";
		case "disclosure-open": return "▾";
	}
	if (t.startsWith("\"") || t.startsWith("'")) return t.slice(1, -1);
	let n = nn(e);
	switch (t) {
		case "decimal-leading-zero": return `${n < 10 && n >= 0 ? "0" : ""}${n}.`;
		case "lower-alpha":
		case "lower-latin": return `${en(n, !1)}.`;
		case "upper-alpha":
		case "upper-latin": return `${en(n, !0)}.`;
		case "lower-roman": return `${tn(n, !1)}.`;
		case "upper-roman": return `${tn(n, !0)}.`;
		default: return `${n}.`;
	}
}
function an(e, t, n) {
	let r = [];
	for (let i of e.split(/\r?\n/)) {
		if (!i) {
			r.push("");
			continue;
		}
		let e = "";
		for (let a of i.split(/(?<=\s)/)) {
			let i = e + a;
			e && Z(i.trimEnd(), t) > n ? (r.push(e.trimEnd()), e = a) : e = i;
		}
		if (r.push(e.trimEnd()), r.length > 500) break;
	}
	return r;
}
// src/capture/index.ts
var on = 32, sn = 3, cn = [
	"class",
	"style",
	"dir",
	"lang",
	"data-theme",
	"data-mode",
	"data-color-scheme"
];
function ln(e) {
	if (!(e instanceof SVGElement)) return null;
	let t = e instanceof SVGSVGElement ? e : e.ownerSVGElement;
	for (; t?.ownerSVGElement;) t = t.ownerSVGElement;
	return t;
}
var $ = (e) => {
	if (e.assignedSlot) return e.assignedSlot;
	if (e.parentElement) return e.parentElement;
	let t = e.parentNode;
	return t instanceof ShadowRoot ? t.host : null;
};
function un(e, t, n) {
	let i = t.telemetry, a = n.backdrop, o = !1, s = !0, c = new ee(), u = new l((e) => {
		d.ready(e), t.requestFrame();
	}), d = new R(u), f = new pe(u, () => t.requestFrame(), (e) => Ce(e)), p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new WeakSet(), y = /* @__PURE__ */ new WeakSet(), b = /* @__PURE__ */ new WeakSet(), x = new AbortController(), S = x.signal, C = new Qt(e, c, u, d, {
		surfaceOf: (e) => t.surfaceOf(e),
		sourceOf: (e, t) => f.resourceOf(e, t),
		loaded: (e) => {
			k(e, "deep"), M();
		},
		shadow: (e) => {
			b.has(e) || (b.add(e), H.observe(e, N), W(e, "scroll", fe));
		},
		watch: (e) => {
			v.has(e) || (v.add(e), ie?.observe(e));
		},
		tainted: () => i.tick("page.capture.tainted")
	});
	function k(t, n) {
		if (o || !t) return null;
		let r = t.nodeType === 1 ? t : t instanceof ShadowRoot ? t.host : t.parentElement, i = n;
		for (; r && !C.records.has(r);) r = $(r), i = "shallow";
		return r ? (p.get(r) !== "deep" && p.set(r, i), r) : C.records.has(e) ? null : (p.set(e, "deep"), e);
	}
	let A = null, j = typeof requestIdleCallback == "function";
	function M() {
		o || A !== null || (A = j ? requestIdleCallback(xe, { timeout: 250 }) : window.setTimeout(xe, 50));
	}
	function te() {
		A !== null && (j ? cancelIdleCallback(A) : clearTimeout(A), A = null);
	}
	let N = {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeOldValue: !0,
		characterData: !0
	}, P = (e) => e.nodeType === 1 ? e.hasAttribute("data-lg-canvas") || e.hasAttribute("data-lg-ignore") : e.nodeType === 8, F = (e) => !!(e.nodeType === 1 ? e : e.parentElement)?.closest("[data-lg-ignore],[data-lg-canvas]"), I = /* @__PURE__ */ new WeakMap(), L = 0, ne = /* @__PURE__ */ new WeakMap();
	function z(e) {
		let n = ne.get(e);
		if (n?.generation === L) return n.value;
		let r = e.drafts.length === 0;
		for (let n of e.children) {
			if (!r) break;
			r = n.kind === "element" ? t.surfaceOf(n.el) ? n.drafts.length === 0 : z(n) : !1;
		}
		return n ? (n.generation = L, n.value = r) : ne.set(e, {
			generation: L,
			value: r
		}), r;
	}
	let B = /* @__PURE__ */ new Set();
	function re() {
		for (let e of B) {
			let t = e.el;
			if (C.records.get(t) === e && e.state === "culled") {
				let n = c.scrollers.get(e.boxScroller)?.cull, r = t.getBoundingClientRect();
				if (n && r.width > 0 && r.height > 0) {
					let t = c.normalise(r, e.boxScroller);
					if (!T(t, n)) {
						e.rect = t;
						continue;
					}
				}
			}
			k(t, "deep") && M();
		}
		B.clear();
	}
	function V(e, t, n) {
		if (!(e instanceof HTMLElement)) return !1;
		let i = C.records.get(e);
		if (!i) return !1;
		if (n === "style" && i.state !== "hidden" && z(i) && r(t, e.getAttribute("style"))) {
			if (i.state === "culled") return B.add(i), !0;
			if (I.has(e)) return !0;
		}
		if (i.state !== "drawn" || !z(i)) return !1;
		let a = getComputedStyle(e), o = [
			a.display,
			a.visibility,
			a.opacity,
			a.backgroundColor,
			a.backgroundImage,
			a.borderTopWidth,
			a.borderRightWidth,
			a.borderBottomWidth,
			a.borderLeftWidth,
			a.borderTopColor,
			a.boxShadow,
			a.outlineStyle,
			a.filter,
			a.clipPath,
			a.overflow,
			a.zIndex,
			a.position,
			e.offsetWidth,
			e.offsetHeight
		].join("|"), s = I.get(e);
		return I.set(e, o), s === o;
	}
	let H = new MutationObserver((e) => {
		let t = !1;
		for (let n of e) {
			let e = n.target;
			if (!F(e)) {
				if (n.type === "attributes") {
					let r = n.attributeName ?? "";
					if (r.startsWith("data-lg-") || (r === "style" || r === "class") && V(e, n.oldValue, r)) continue;
					let i = ln(e);
					i && ve(i), t = k(i ?? e, "deep") !== null || t;
				} else if (n.type === "characterData") {
					let n = ln(e.parentElement);
					n && ve(n), t = k(n ?? e.parentElement, n ? "deep" : "shallow") !== null || t;
				} else {
					let r = [...n.addedNodes, ...n.removedNodes];
					if (r.length && r.every(P)) continue;
					let i = ln(e);
					i && ve(i), t = k(i ?? e, i ? "deep" : "shallow") !== null || t;
				}
			}
		}
		t && M();
	});
	H.observe(e, N);
	let U = new MutationObserver(() => {
		k(e, "deep"), M();
	});
	for (let t of [document.documentElement, document.body]) t && !e.contains(t) && t !== e && U.observe(t, {
		attributes: !0,
		attributeFilter: cn
	});
	let ie = typeof ResizeObserver < "u" ? new ResizeObserver((t) => {
		let n = !1;
		for (let r of t) y.has(r.target) ? n = k(r.target, r.target === e ? "deep" : "shallow") !== null || n : y.add(r.target);
		n && M();
	}) : null;
	v.add(e), ie?.observe(e);
	let W = (e, t, n) => e.addEventListener(t, n, {
		capture: !0,
		passive: !0,
		signal: S
	}), G = (e) => {
		let t = e.composedPath()[0] ?? e.target;
		return t instanceof Element ? t : null;
	}, K = (e) => !!e.closest("[data-lg-ignore]"), ae = (e) => {
		let t = G(e);
		t && !K(t) && k(t, "deep") && M();
	};
	for (let t of [
		"load",
		"error",
		"input",
		"change",
		"toggle",
		"focusin",
		"focusout"
	]) W(e, t, ae);
	let oe = (e) => {
		e && !K(e) && (g.add(e), t.requestFrame());
	}, se = (e) => {
		if (!e || !g.delete(e)) return;
		let n = k(e, "deep");
		n && (h.add(n), M(), t.requestFrame());
	};
	W(e, "transitionrun", (e) => oe(G(e))), W(e, "animationstart", (e) => oe(G(e)));
	for (let t of [
		"transitionend",
		"transitioncancel",
		"animationend",
		"animationcancel"
	]) W(e, t, (e) => se(G(e)));
	let ce = /* @__PURE__ */ new WeakSet();
	function le() {
		let n = t.scriptedAnimations ? t.scriptedAnimations() : null;
		if (n === null && typeof e.getAnimations != "function") return;
		let r = n ?? e.getAnimations({ subtree: !0 });
		for (let t of r) {
			if ("animationName" in t || "transitionProperty" in t || ce.has(t) || t.playState !== "running") continue;
			let r = t.effect instanceof KeyframeEffect ? t.effect.target : null;
			if (n !== null && r && e !== document.body && !e.contains(r) || (ce.add(t), !r || K(r))) continue;
			oe(r);
			let i = () => se(r);
			t.addEventListener("finish", i, {
				once: !0,
				signal: S
			}), t.addEventListener("cancel", i, {
				once: !0,
				signal: S
			}), t.addEventListener("remove", i, {
				once: !0,
				signal: S
			});
		}
	}
	let ue = (t) => {
		let n = G(t);
		if (!n || K(n)) return;
		let r = t.relatedTarget, i = n;
		if (r instanceof Node) {
			let t = 0;
			for (let a = $(n); a && a !== e && !a.contains(r) && t < sn; a = $(a)) i = a, t += 1;
		}
		k(i, "deep") && M();
	};
	W(e, "pointerover", ue), W(e, "pointerout", ue);
	let de = (e) => {
		e.moved = !0;
		for (let t of e.sticky) _.add(t);
		t.onScrolled ? t.onScrolled() : t.requestFrame();
	}, fe = (e) => {
		let n = e.target;
		if (n === document || n === document.documentElement || n === document.body || !(n instanceof Element) || K(n)) return;
		let r = c.scrollerFor(n);
		r ? de(r) : C.records.has(n) && k(n, "deep") && (m.add(n), t.onScrolled ? t.onScrolled() : t.requestFrame());
	};
	W(e, "scroll", fe), window.addEventListener("scroll", () => {
		let e = c.scrollers.get(0);
		e && de(e);
	}, {
		passive: !0,
		signal: S
	}), window.visualViewport?.addEventListener("scroll", () => t.requestFrame(), {
		passive: !0,
		signal: S
	}), window.visualViewport?.addEventListener("resize", () => t.requestFrame(), {
		passive: !0,
		signal: S
	}), window.addEventListener("resize", () => {
		k(e, "deep"), M();
	}, {
		passive: !0,
		signal: S
	});
	let q = () => {
		typeof matchMedia == "function" && matchMedia(`(resolution: ${devicePixelRatio}dppx)`)?.addEventListener?.("change", () => {
			C.epoch += 1, k(e, "deep"), m.add(e), t.requestFrame(), q();
		}, {
			once: !0,
			signal: S
		});
	};
	q(), document.fonts?.addEventListener("loadingdone", () => {
		C.epoch += 1, Ne(), k(e, "deep"), M();
	}, { signal: S });
	let J = null;
	function Y() {
		if (J) return J;
		J = [];
		let e = {
			x: 0,
			y: 0,
			width: innerWidth,
			height: innerHeight
		};
		for (let n of t.surfaces()) {
			if (!n.isConnected) continue;
			let r = t.surfaceOf(n);
			if (!r) continue;
			let i = t.surfaceRect?.(n), a;
			if (i) {
				if (i.width <= 0 || i.height <= 0) continue;
				a = D(i, on, on);
			} else {
				let e = n.getBoundingClientRect();
				if (e.width <= 0 || e.height <= 0) continue;
				a = D({
					x: e.left,
					y: e.top,
					width: e.width,
					height: e.height
				}, on, on);
			}
			J.push({
				id: r.id,
				labelsInGlass: r.labelsInGlass,
				rect: a,
				onScreen: T(a, e)
			});
		}
		return J;
	}
	function X(e) {
		let n = C.records.get(e);
		for (let t = e; !n && t; t = $(t)) n = C.records.get(t);
		if (!n) return !1;
		let r = t.surfaceOf(n.el), i = r ? r.id : n.input.owner, a = Y();
		if (i !== 0 && (r?.labelsInGlass || a.some((e) => e.id === i && e.labelsInGlass))) return !0;
		let o = n.rect, s = n.boxScroller;
		for (let e = n.parent; (o.width <= 0 || o.height <= 0) && e; e = e.parent) o = e.rect, s = e.boxScroller;
		let l = c.chain(s), u = O(o, -l.x, -l.y);
		return i === 0 ? a.some((e) => e.onScreen && T(e.rect, u)) : a.some((e) => e.onScreen && e.id !== i && T(e.rect, u));
	}
	let me = (e) => {
		let t = 0;
		for (let n = $(e); n; n = $(n)) t += 1;
		return t;
	};
	function he(e) {
		let t = c.chain(e.id);
		if (e.id === 0) return {
			x: t.x,
			y: t.y,
			width: innerWidth,
			height: innerHeight
		};
		let n = c.clipRect(e.clip);
		if (!n) return null;
		let r = c.chain(e.parent);
		return O(n, t.x - r.x, t.y - r.y);
	}
	function ge(e) {
		let t = he(e);
		if (!t || !e.cull) return 0;
		let n = Math.max(t.width, 256), r = Math.max(t.height, 256);
		return E(D(e.cull, -n * .85, -r * .85), t) ? +!E(D(e.cull, -n * .5, -r * .5), t) : 2;
	}
	function _e(t) {
		let n = he(t), r = t.id === 0 ? C.records.get(e) : t.el ? C.records.get(t.el) : void 0;
		n && r && (t.cull = D(n, Math.max(n.width, 256), Math.max(n.height, 256)), C.recull(r, t.id));
	}
	function ye(t, n, r) {
		i.time("page.capture", () => {
			let i = !C.records.has(e), a = i || t.some(([t, n]) => t === e && n === "deep"), o = t.map(([e]) => e);
			for (let t of n) o.push(t.el ?? e);
			for (let e of r) o.push(e.el);
			C.begin(o, a);
			try {
				if (i) C.walk(e, Xt(), null, !0);
				else {
					let e = t.map(([e, t]) => ({
						element: e,
						mode: t,
						depth: me(e)
					}));
					e.sort((e, t) => e.depth - t.depth);
					let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
					for (let { element: t, mode: i } of e) {
						let e = !1;
						for (let r = $(t); r && !e; r = $(r)) e = n.has(r);
						if (e) continue;
						let a = C.records.get(t);
						if (!a) continue;
						let o = a.rect;
						C.walk(t, a.input, a.parent, i === "deep"), i === "deep" && n.add(t), a.parent && !w(o, a.rect) && r.add(a.parent);
					}
					let i = [...r].sort((e, t) => me(t.el) - me(e.el)), a = /* @__PURE__ */ new Set();
					for (let e of i) for (let t = e; t && !a.has(t) && (a.add(t), C.records.get(t.el) === t); t = t.parent) {
						let e = t.rect;
						if (C.walk(t.el, t.input, t.parent, !1), w(e, t.rect)) break;
					}
				}
				for (let e of r) C.records.get(e.el) === e && e.state !== "hidden" && C.reconcile(e);
				for (let e of n) _e(e);
				d.commit(C.records.get(e) ?? null);
			} finally {
				C.end(), L += 1;
			}
		});
	}
	function be() {
		if (!C.records.has(e) || !s && !d.pending && !u.hasPending() && !c.hasChanges()) return !1;
		let { upsert: n, remove: r } = d.take(), { bitmaps: o, transfer: l, releases: f } = u.take(), { scrollers: p, clips: m } = c.take(s);
		if (!s && !n.length && !r.length && !o.length && !f.length && !p.length && !m.length) return !1;
		let h = {
			reset: s,
			scrollers: p,
			clips: m,
			upsert: n,
			remove: r,
			bitmaps: o,
			releaseBitmaps: f,
			backdrop: a
		};
		return s = !1, i.tick("page.capture.items", n.length), t.send(h, l), !0;
	}
	function xe() {
		if (A = null, o) return;
		J = null, c.begin(), re();
		let e = [...p];
		p.clear(), m.clear(), h.clear();
		let n = [];
		for (let e of c.scrollers.values()) e.moved && (e.moved = !1, ge(e) > 0 && n.push(e));
		let r = [..._];
		_.clear(), (e.length || n.length || r.length) && ye(e, n, r), c.prune(), be() && t.requestFrame();
	}
	function Se() {
		if (o) return;
		J = null, c.begin(), re();
		for (let e of C.forms) {
			let t = e.el;
			!t.isConnected || C.records.get(t) !== e ? C.forms.delete(e) : (t instanceof HTMLSelectElement ? `${t.selectedIndex}` : t.value) !== e.value && k(t, "deep") && (X(t) && m.add(t), M());
		}
		le();
		let n = !1;
		for (let e of g) {
			if (!e.isConnected) {
				g.delete(e);
				continue;
			}
			if (!X(e)) continue;
			let t = k(e, "deep");
			t && (m.add(t), n = !0);
		}
		let r = [];
		for (let [t, n] of p) (t === e && !C.records.has(e) || m.has(t) || X(t)) && r.push([t, n]);
		for (let [e] of r) p.delete(e), m.delete(e);
		h.clear();
		let i = [], a = !1;
		for (let e of c.scrollers.values()) {
			if (!e.moved) continue;
			let t = ge(e);
			t === 2 ? (e.moved = !1, i.push(e)) : t === 1 ? a = !0 : e.moved = !1;
		}
		let s = [..._];
		_.clear(), (r.length || i.length || s.length) && ye(r, i, s), (a || p.size) && M(), be(), n && t.requestFrame();
	}
	function Ce(n) {
		if (o) return;
		L += 1;
		let r = k(n ?? e, "deep");
		r && m.add(r), M(), t.requestFrame();
	}
	return p.set(e, "deep"), m.add(e), M(), {
		scrollDeltas: () => c.deltas(),
		scrolledFrom: (e) => c.movedFrom(e),
		invalidate: Ce,
		flush: Se,
		addSource: (e) => f.add(e),
		scrollerOf: (e) => c.scrollerFor(e)?.id ?? null,
		settled: () => C.records.has(e) && m.size === 0 && h.size === 0 && !u.busy,
		destroy() {
			o || (o = !0, te(), x.abort(), H.disconnect(), U.disconnect(), ie?.disconnect(), f.dispose(), u.dispose(), p.clear(), m.clear(), h.clear(), g.clear(), _.clear(), B.clear());
		}
	};
}
export { un as createCapture };
