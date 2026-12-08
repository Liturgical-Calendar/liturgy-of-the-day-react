import { useEffect as e, useState as t } from "react";
import n from "i18next";
import { useTranslation as r } from "react-i18next";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/lib/components/LiturgyOfTheDay.jsx
var o = {
	en: { translation: {
		or: "or",
		propError: "The property {{prop}} has an invalid value, valid values are:",
		"liturgy-of": "Liturgy of",
		"Liturgy-of-the-Day": "Liturgy of the Day",
		"liturgical-color": "liturgical color"
	} },
	it: { translation: {
		or: "oppure",
		propError: "La proprietà {{prop}} ha un valore non valido, valori validi sono:",
		"liturgy-of": "Liturgia di",
		"Liturgy-of-the-Day": "Liturgia del giorno",
		"liturgical-color": "colore liturgico"
	} },
	es: { translation: {
		or: "o",
		propError: "La propiedad {{prop}} tiene un valor no válido, los valores válidos son:",
		"liturgy-of": "Liturgia del",
		"Liturgy-of-the-Day": "Liturgia del día",
		"liturgical-color": "color litúrgico"
	} },
	de: { translation: {
		or: "oder",
		propError: "Die Eigenschaft {{prop}} hat einen ungültigen Wert, gültige Werte sind:",
		"liturgy-of": "Liturgie vom",
		"Liturgy-of-the-Day": "Liturgie des Tages",
		"liturgical-color": "liturgische Farbe"
	} },
	fr: { translation: {
		or: "ou",
		propError: "La propriété {{prop}} a une valeur non valide, les valeurs valides sont\xA0:",
		"liturgy-of": "Liturgie du",
		"Liturgy-of-the-Day": "Liturgie du jour",
		"liturgical-color": "couleur liturgique"
	} },
	pt: { translation: {
		or: "ou",
		propError: "A propriedade {{prop}} tem um valor inválido, os valores válidos são:",
		"liturgy-of": "Liturgia de",
		"Liturgy-of-the-Day": "Liturgia do dia",
		"liturgical-color": "cor litúrgica"
	} }
}, s = "https://litcal.johnromanodorazio.com/api/v5", c = [
	"green",
	"red",
	"purple"
], l = [
	/^OrdSunday[0-9]{1,2}(_vigil)?$/,
	/^Advent[1-4](_vigil)?$/,
	/^Lent[1-5](_vigil)?$/,
	/^Easter[1-7](_vigil)?$/
], u = (e) => String(e).padStart(2, "0"), d = (e) => {
	let t = /* @__PURE__ */ new Date();
	t.setDate(t.getDate() + e);
	let n = t.getFullYear(), r = t.getMonth() + 1, i = t.getDate();
	return {
		year: n,
		key: `${n}-${u(r)}-${u(i)}`,
		utcDate: new Date(Date.UTC(n, r - 1, i))
	};
}, f = (e, t, n) => {
	let r = new URL(e.replace(/\/+$/, "") + t);
	return Object.entries(n).forEach(([e, t]) => {
		t && r.searchParams.set(e, t);
	}), r.toString();
}, p = async (e) => {
	if (e.ok) return e.json();
	let t = `The Liturgical Calendar API answered with status ${e.status}.`;
	try {
		let n = await e.json();
		t = n.detail || n.title || t;
	} catch {}
	throw Error(t);
}, m = (e, t) => [e, ...t.split(" ")].join(" ").trim(), h = () => {
	let e = n.createInstance();
	return e.init({
		lng: "en",
		fallbackLng: "en",
		returnEmptyString: !1,
		resources: o,
		initAsync: !1,
		react: { useSuspense: !1 }
	}), e;
}, g = ({ locale: n = "", nationalCalendar: o = "", diocesanCalendar: u = "", year: g = void 0, apiBaseUrl: _ = s, clientKey: v = "", LiturgyOfTheDayOuterClassnames: y = "", allowPrevNext: b = !1, LiturgyOfTheDayPrevBtnClassnames: x = "", LiturgyOfTheDayNextBtnClassnames: S = "", ...C }) => {
	let [w, T] = t(null), [E, D] = t(!1), [O, k] = t(!1), [A, j] = t(null), [M, N] = t(new Intl.DateTimeFormat("en", {
		dateStyle: "full",
		timeZone: "UTC"
	})), [P, F] = t(0), I = d(P), L = g === void 0 && I.key.endsWith("-12-31"), R = g ?? (L ? I.year + 1 : I.year), z = L ? "LITURGICAL" : "CIVIL", [B] = t(h), { t: V } = r("translation", { i18n: B }), H = ({ colors: e, colorsLcl: t }) => /* @__PURE__ */ a("div", { children: [/* @__PURE__ */ a("i", { children: [V("liturgical-color"), ": "] }), e.map((e, n) => n === 0 ? /* @__PURE__ */ a("span", { children: [/* @__PURE__ */ i("i", { style: {
		display: "inline-block",
		height: "1em",
		width: "1em",
		backgroundColor: e,
		border: "1px solid gray",
		margin: "0 6px",
		verticalAlign: "bottom"
	} }), t[n]] }, n) : /* @__PURE__ */ a("span", { children: [
		" ",
		/* @__PURE__ */ i("i", { children: V("or") }),
		" ",
		/* @__PURE__ */ i("i", { style: {
			display: "inline-block",
			height: "1em",
			width: "1em",
			backgroundColor: e,
			border: "1px solid gray",
			margin: "0 6px",
			verticalAlign: "bottom"
		} }),
		t[n]
	] }, n))] }), U = ({ wrapper: e, children: t }) => e(t), W = (e) => {
		switch (e.target.id) {
			case "LitCalPrevBtn":
				F((e) => e - 1);
				break;
			case "LitCalNextBtn": F((e) => e + 1);
		}
	};
	return e(() => {
		D(!0), k(!1), j(null), n && (B.changeLanguage(Intl.getCanonicalLocales(n)), N(new Intl.DateTimeFormat(Intl.getCanonicalLocales(n), {
			dateStyle: "full",
			timeZone: "UTC"
		})));
		let e = "/calendar", t = {};
		o === "" ? u === "" ? (e = `/calendar/${R}`, n && (t["Accept-Language"] = n)) : e = `/calendar/diocese/${encodeURIComponent(u)}/${R}` : e = `/calendar/nation/${encodeURIComponent(o)}/${R}`;
		let r = f(_, "/calendars", { client_key: v }), i = f(_, e, {
			year_type: z,
			client_key: v
		}), a = !1;
		return Promise.all([fetch(r, {
			method: "GET",
			headers: { Accept: "application/json" }
		}), fetch(i, {
			method: "GET",
			headers: {
				Accept: "application/json",
				...t
			}
		})]).then((e) => Promise.all(e.map(p))).then((e) => {
			a || (D(!1), e.forEach((e) => {
				if (e.hasOwnProperty("litcal_metadata")) {
					let { litcal_metadata: t } = e, { national_calendars_keys: n, diocesan_calendars_keys: r } = t;
					if (o && !n.includes(o)) {
						let e = V("propError", { prop: "nationalCalendar" });
						j({ message: e + " " + n.join(" | ") }), k(!0);
					}
					if (u && !r.includes(u)) {
						let e = V("propError", { prop: "diocesanCalendar" });
						j({ message: e + " " + r.join(" | ") }), k(!0);
					}
				} else Array.isArray(e.litcal) && T(e.litcal);
			}));
		}).catch((e) => {
			a || (j(e instanceof TypeError ? { message: "The Liturgical Calendar API could not be reached." } : e), k(!0));
		}), () => {
			a = !0;
		};
	}, [
		n,
		o,
		u,
		R,
		z,
		_,
		v
	]), O ? /* @__PURE__ */ a("span", { children: ["Error: ", A.message] }) : E || w === null ? /* @__PURE__ */ i("span", { children: "Loading..." }) : /* @__PURE__ */ a("div", {
		className: m("LiturgyOfTheDayOuter", y),
		children: [/* @__PURE__ */ a("div", {
			style: {
				display: "flex",
				justifyContent: "space-between"
			},
			children: [
				b && /* @__PURE__ */ i("button", {
					id: "LitCalPrevBtn",
					className: m("LitCalPrevBtn", x),
					onClick: W,
					children: "<<"
				}),
				/* @__PURE__ */ i("h1", { children: V("Liturgy-of-the-Day") }),
				b && /* @__PURE__ */ i("button", {
					id: "LitCalNextBtn",
					className: m("LitCalNextBtn", S),
					onClick: W,
					children: ">>"
				})
			]
		}), /* @__PURE__ */ i(({ litCalData: e, dateDiff: t, liturgyOfTheDayProps: n }) => {
			let { LiturgyOfTheDayTitleClassnames: r = "", LiturgyOfTheDayInnerClassnames: o = "", LiturgyOfTheDayFestivityNameClassnames: s = "", LiturgyOfTheDayGradeClassnames: u = "", LiturgyOfTheDayCommonClassnames: f = "", LiturgyOfTheDayLiturgicalYearClassnames: p = "", LiturgicalColorAsBG: h = !0 } = n, g = d(t), _ = e.filter((e) => typeof e.date == "string" && e.date.slice(0, 10) === g.key);
			return /* @__PURE__ */ a("div", {
				className: "LiturgyOfTheDayFestivitiesCollection",
				children: [/* @__PURE__ */ a("h2", {
					className: m("LiturgyOfTheDayTitle", r),
					children: [
						V("liturgy-of"),
						" ",
						M.format(g.utcDate)
					]
				}), _.map((e, t) => {
					let n = e.grade < 7 ? e.grade_lcl : "", r = l.some((t) => t.test(e.event_key ?? "")), d = r ? "" : typeof e.grade_display == "string" ? e.grade_display : r ? "" : /* @__PURE__ */ i(U, {
						wrapper: (t) => {
							switch (e.grade) {
								case 0:
								case 1: return /* @__PURE__ */ i("i", { children: t });
								case 5:
								case 6: return /* @__PURE__ */ i("b", { children: t });
								default: return t;
							}
						},
						children: n
					});
					return /* @__PURE__ */ a("div", {
						className: m("LiturgyOfTheDayInner", o),
						style: h ? {
							backgroundColor: e.color[0],
							color: c.includes(e.color[0]) ? "white" : "black"
						} : {},
						children: [
							/* @__PURE__ */ i("div", {
								className: m("LiturgyOfTheDayFestivityName", s),
								children: e.name
							}),
							/* @__PURE__ */ a("div", {
								className: m("LiturgyOfTheDayGrade", u),
								children: [d, !h && /* @__PURE__ */ i(H, {
									colors: e.color,
									colorsLcl: e.color_lcl
								})]
							}),
							/* @__PURE__ */ i("div", {
								className: m("LiturgyOfTheDayCommon", f),
								children: e.common_lcl
							}),
							e.hasOwnProperty("liturgical_year") && /* @__PURE__ */ i("div", {
								className: m("LiturgyOfTheDayLiturgicalYear", p),
								children: e.liturgical_year
							})
						]
					}, t);
				})]
			});
		}, {
			litCalData: w,
			dateDiff: P,
			liturgyOfTheDayProps: C
		})]
	});
};
export { g as LiturgyOfTheDay };
