import { useEffect as e, useState as t } from "react";
import n from "i18next";
import { useTranslation as r } from "react-i18next";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/lib/components/LiturgyOfTheDay.jsx
var o = {
	en: { translation: {
		Proper: "Proper",
		"Blessed-Virgin-Mary": "Blessed Virgin Mary",
		of: "of",
		Virgins: "Virgins",
		"of_(PLUR_FEMM)": "of",
		Martyrs: "Martyrs",
		Pastors: "Pastors",
		Doctors: "Doctors",
		"Holy-Men-and-Women": "Holy Men and Women",
		"of_(PLUR_MASC)": "of",
		"of_(SING_MASC)": "of",
		"From-the-Common": "From the Common",
		or: "or",
		propError: "The property {{prop}} has an invalid value, valid values are:",
		"liturgy-of": "Liturgy of",
		"For-One-Martyr": "For One Martyr",
		"For-Several-Martyrs": "For Several Martyrs",
		"For-Missionary-Martyrs": "For Missionary Martyrs",
		"For-One-Missionary-Martyr": "For One Missionary Martyr",
		"For-Several-Missionary-Martyrs": "For Several Missionary Martyrs",
		"For-a-Virgin-Martyr": "For a Virgin Martyr",
		"For-a-Holy-Woman-Martyr": "For a Holy Woman Martyr",
		"For-a-Pope": "For a Pope",
		"For-a-Bishop": "For a Bishop",
		"For-One-Pastor": "For One Pastor",
		"For-Several-Pastors": "For Several Pastors",
		"For-Founders-of-a-Church": "For Founders of a Church",
		"For-One-Founder": "For One Founder",
		"For-Several-Founders": "For Several Founders",
		"For-Missionaries": "For Missionaries",
		"For-One-Virgin": "For One Virgin",
		"For-Several-Virgins": "For Several Virgins",
		"For-Several-Saints": "For Several Saints",
		"For-One-Saint": "For One Saint",
		"For-an-Abbot": "For an Abbot",
		"For-a-Monk": "For a Monk",
		"For-a-Nun": "For a Nun",
		"For-Religious": "For Religious",
		"For-Those-Who-Practiced-Works-of-Mercy": "For Those Who Practiced Works of Mercy",
		"For-Educators": "For Educators",
		"For-Holy-Women": "For Holy Women",
		"of-the": "of the",
		"of-the_(SING_FEMM)": "of the",
		"Dedication-of-a-Church": "Dedication of a Church",
		weekday: "weekday",
		Memorial: "Memorial",
		FEAST: "FEAST",
		SOLEMNITY: "SOLEMNITY",
		"Optional-memorial": "Optional memorial",
		"FEAST-OF-THE-LORD": "FEAST OF THE LORD",
		"Liturgy-of-the-Day": "Liturgy of the Day",
		Commemoration: "Commemoration",
		"liturgical-color": "liturgical color",
		white: "white",
		red: "red",
		green: "green",
		purple: "purple",
		pink: "pink"
	} },
	it: { translation: {
		Proper: "Proprio",
		"Blessed-Virgin-Mary": "Beata Vergine Maria",
		of: "di",
		Virgins: "Vergini",
		"of_(PLUR_FEMM)": "delle",
		Martyrs: "Martiri",
		Pastors: "Pastori",
		Doctors: "Dottori",
		"Holy-Men-and-Women": "Santi",
		"of_(PLUR_MASC)": "dei",
		"of_(SING_MASC)": "del",
		"From-the-Common": "Dal Comune",
		or: "oppure",
		propError: "La proprietà {{prop}} ha un valore non valido, valori validi sono:",
		"liturgy-of": "Liturgia di",
		"For-One-Martyr": "Per un martire",
		"For-Several-Martyrs": "Per più martiri",
		"For-Missionary-Martyrs": "Per i martiri missionari",
		"For-One-Missionary-Martyr": "Per un martire missionario",
		"For-Several-Missionary-Martyrs": "Per più martiri missionari",
		"For-a-Virgin-Martyr": "Per una vergine martire",
		"For-a-Holy-Woman-Martyr": "Per una santa martire",
		"For-a-Pope": "Per un papa",
		"For-a-Bishop": "Per un vescovo",
		"For-One-Pastor": "Per un pastore",
		"For-Several-Pastors": "Per più pastori",
		"For-Founders-of-a-Church": "Per i fondatori delle chiese",
		"For-One-Founder": "Per un fondatore",
		"For-Several-Founders": "Per più fondatori",
		"For-Missionaries": "Per i missionari",
		"For-One-Virgin": "Per una vergine",
		"For-Several-Virgins": "Per più vergini",
		"For-Several-Saints": "Per più santi",
		"For-One-Saint": "Per un santo",
		"For-an-Abbot": "Per un abate",
		"For-a-Monk": "Per un monaco",
		"For-a-Nun": "Per una monaca",
		"For-Religious": "Per i religiosi",
		"For-Those-Who-Practiced-Works-of-Mercy": "Per gli operatori di misericordia",
		"For-Educators": "Per gli educatori",
		"For-Holy-Women": "Per le sante",
		"Dedication-of-a-Church": "Dedicazione di una chiesa",
		"of-the": "della",
		"of-the_(SING_FEMM)": "della",
		weekday: "feria",
		Memorial: "Memoria",
		FEAST: "FESTA",
		SOLEMNITY: "SOLENNITÀ",
		"Optional-memorial": "Memoria facoltativa",
		"FEAST-OF-THE-LORD": "FESTA DEL SIGNORE",
		"Liturgy-of-the-Day": "Liturgia del giorno",
		Commemoration: "Commemorazione",
		"liturgical-color": "colore liturgico",
		white: "bianco",
		red: "rosso",
		green: "verde",
		purple: "viola",
		pink: "rosa"
	} },
	es: { translation: {
		Proper: "",
		"Blessed-Virgin-Mary": "",
		of: "",
		Virgins: "",
		"of_(PLUR_FEMM)": "",
		Martyrs: "",
		Pastors: "",
		Doctors: "",
		"Holy-Men-and-Women": "",
		"of_(PLUR_MASC)": "",
		"of_(SING_MASC)": "",
		"From-the-Common": "",
		or: "",
		propError: "",
		"liturgy-of": "",
		"For-One-Martyr": "",
		"For-Several-Martyrs": "",
		"For-Missionary-Martyrs": "",
		"For-One-Missionary-Martyr": "",
		"For-Several-Missionary-Martyrs": "",
		"For-a-Virgin-Martyr": "",
		"For-a-Holy-Woman-Martyr": "",
		"For-a-Pope": "",
		"For-a-Bishop": "",
		"For-One-Pastor": "",
		"For-Several-Pastors": "",
		"For-Founders-of-a-Church": "",
		"For-One-Founder": "",
		"For-Several-Founders": "",
		"For-Missionaries": "",
		"For-One-Virgin": "",
		"For-Several-Virgins": "",
		"For-Several-Saints": "",
		"For-One-Saint": "",
		"For-an-Abbot": "",
		"For-a-Monk": "",
		"For-a-Nun": "",
		"For-Religious": "",
		"For-Those-Who-Practiced-Works-of-Mercy": "",
		"For-Educators": "",
		"For-Holy-Women": "",
		"Dedication-of-a-Church": "",
		"of-the": "",
		"of-the_(SING_FEMM)": "",
		weekday: "",
		Memorial: "",
		FEAST: "",
		SOLEMNITY: "",
		"Optional-memorial": "",
		"FEAST-OF-THE-LORD": "",
		"Liturgy-of-the-Day": "",
		Commemoration: "",
		"liturgical-color": "",
		white: "",
		red: "",
		green: "",
		purple: "",
		pink: ""
	} },
	de: { translation: {
		Proper: "",
		"Blessed-Virgin-Mary": "",
		of: "",
		Virgins: "",
		"of_(PLUR_FEMM)": "",
		Martyrs: "",
		Pastors: "",
		Doctors: "",
		"Holy-Men-and-Women": "",
		"of_(PLUR_MASC)": "",
		"of_(SING_MASC)": "",
		"From-the-Common": "",
		or: "",
		propError: "",
		"liturgy-of": "",
		"For-One-Martyr": "",
		"For-Several-Martyrs": "",
		"For-Missionary-Martyrs": "",
		"For-One-Missionary-Martyr": "",
		"For-Several-Missionary-Martyrs": "",
		"For-a-Virgin-Martyr": "",
		"For-a-Holy-Woman-Martyr": "",
		"For-a-Pope": "",
		"For-a-Bishop": "",
		"For-One-Pastor": "",
		"For-Several-Pastors": "",
		"For-Founders-of-a-Church": "",
		"For-One-Founder": "",
		"For-Several-Founders": "",
		"For-Missionaries": "",
		"For-One-Virgin": "",
		"For-Several-Virgins": "",
		"For-Several-Saints": "",
		"For-One-Saint": "",
		"For-an-Abbot": "",
		"For-a-Monk": "",
		"For-a-Nun": "",
		"For-Religious": "",
		"For-Those-Who-Practiced-Works-of-Mercy": "",
		"For-Educators": "",
		"For-Holy-Women": "",
		"Dedication-of-a-Church": "",
		"of-the": "",
		"of-the_(SING_FEMM)": "",
		weekday: "",
		Memorial: "",
		FEAST: "",
		SOLEMNITY: "",
		"Optional-memorial": "",
		"FEAST-OF-THE-LORD": "",
		"Liturgy-of-the-Day": "",
		Commemoration: "",
		"liturgical-color": "",
		white: "",
		red: "",
		green: "",
		purple: "",
		pink: ""
	} },
	fr: { translation: {
		Proper: "",
		"Blessed-Virgin-Mary": "",
		of: "",
		Virgins: "",
		"of_(PLUR_FEMM)": "",
		Martyrs: "",
		Pastors: "",
		Doctors: "",
		"Holy-Men-and-Women": "",
		"of_(PLUR_MASC)": "",
		"of_(SING_MASC)": "",
		"From-the-Common": "",
		or: "",
		propError: "",
		"liturgy-of": "",
		"For-One-Martyr": "",
		"For-Several-Martyrs": "",
		"For-Missionary-Martyrs": "",
		"For-One-Missionary-Martyr": "",
		"For-Several-Missionary-Martyrs": "",
		"For-a-Virgin-Martyr": "",
		"For-a-Holy-Woman-Martyr": "",
		"For-a-Pope": "",
		"For-a-Bishop": "",
		"For-One-Pastor": "",
		"For-Several-Pastors": "",
		"For-Founders-of-a-Church": "",
		"For-One-Founder": "",
		"For-Several-Founders": "",
		"For-Missionaries": "",
		"For-One-Virgin": "",
		"For-Several-Virgins": "",
		"For-Several-Saints": "",
		"For-One-Saint": "",
		"For-an-Abbot": "",
		"For-a-Monk": "",
		"For-a-Nun": "",
		"For-Religious": "",
		"For-Those-Who-Practiced-Works-of-Mercy": "",
		"For-Educators": "",
		"For-Holy-Women": "",
		"Dedication-of-a-Church": "",
		"of-the": "",
		"of-the_(SING_FEMM)": "",
		weekday: "",
		Memorial: "",
		FEAST: "",
		SOLEMNITY: "",
		"Optional-memorial": "",
		"FEAST-OF-THE-LORD": "",
		"Liturgy-of-the-Day": "",
		Commemoration: "",
		"liturgical-color": "",
		white: "",
		red: "",
		green: "",
		purple: "",
		pink: ""
	} },
	pt: { translation: {
		Proper: "",
		"Blessed-Virgin-Mary": "",
		of: "",
		Virgins: "",
		"of_(PLUR_FEMM)": "",
		Martyrs: "",
		Pastors: "",
		Doctors: "",
		"Holy-Men-and-Women": "",
		"of_(PLUR_MASC)": "",
		"of_(SING_MASC)": "",
		"From-the-Common": "",
		or: "",
		propError: "",
		"liturgy-of": "",
		"For-One-Martyr": "",
		"For-Several-Martyrs": "",
		"For-Missionary-Martyrs": "",
		"For-One-Missionary-Martyr": "",
		"For-Several-Missionary-Martyrs": "",
		"For-a-Virgin-Martyr": "",
		"For-a-Holy-Woman-Martyr": "",
		"For-a-Pope": "",
		"For-a-Bishop": "",
		"For-One-Pastor": "",
		"For-Several-Pastors": "",
		"For-Founders-of-a-Church": "",
		"For-One-Founder": "",
		"For-Several-Founders": "",
		"For-Missionaries": "",
		"For-One-Virgin": "",
		"For-Several-Virgins": "",
		"For-Several-Saints": "",
		"For-One-Saint": "",
		"For-an-Abbot": "",
		"For-a-Monk": "",
		"For-a-Nun": "",
		"For-Religious": "",
		"For-Those-Who-Practiced-Works-of-Mercy": "",
		"For-Educators": "",
		"For-Holy-Women": "",
		"Dedication-of-a-Church": "",
		"of-the": "",
		"of-the_(SING_FEMM)": "",
		weekday: "",
		Memorial: "",
		FEAST: "",
		SOLEMNITY: "",
		"Optional-memorial": "",
		"FEAST-OF-THE-LORD": "",
		"Liturgy-of-the-Day": "",
		Commemoration: "",
		"liturgical-color": "",
		white: "",
		red: "",
		green: "",
		purple: "",
		pink: ""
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
