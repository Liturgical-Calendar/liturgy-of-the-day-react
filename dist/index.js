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
}, s = "dev", c = `https://litcal.johnromanodorazio.com/api/${s}/calendars`, l = `https://litcal.johnromanodorazio.com/api/${s}/calendar`, u = [
	"green",
	"red",
	"purple"
], d = (e, t) => [e, ...t.split(" ")].join(" ").trim(), f = () => {
	let e = n.createInstance();
	return e.init({
		lng: "en",
		fallbackLng: "en",
		resources: o,
		initAsync: !1,
		react: { useSuspense: !1 }
	}), e;
}, p = ({ locale: n = "", nationalCalendar: o = "", diocesanCalendar: s = "", year: p = (/* @__PURE__ */ new Date()).getUTCFullYear(), LiturgyOfTheDayOuterClassnames: m = "", allowPrevNext: h = !1, LiturgyOfTheDayPrevBtnClassnames: g = "", LiturgyOfTheDayNextBtnClassnames: _ = "", ...v }) => {
	let [y, b] = t(null), [x, S] = t(!1), [C, w] = t(!1), [T, E] = t(null), [D, O] = t(new Intl.DateTimeFormat("en", { dateStyle: "full" })), [k, A] = t(0), [j] = t(f), { t: M } = r("translation", { i18n: j }), N = ({ colors: e, colorsLcl: t }) => /* @__PURE__ */ a("div", { children: [/* @__PURE__ */ a("i", { children: [M("liturgical-color"), ": "] }), e.map((e, n) => n === 0 ? /* @__PURE__ */ a("span", { children: [/* @__PURE__ */ i("i", { style: {
		display: "inline-block",
		height: "1em",
		width: "1em",
		backgroundColor: e,
		border: "1px solid gray",
		margin: "0 6px",
		verticalAlign: "bottom"
	} }), t[n]] }, n) : /* @__PURE__ */ a("span", { children: [
		" ",
		/* @__PURE__ */ i("i", { children: M("or") }),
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
	] }, n))] }), P = ({ wrapper: e, children: t }) => e(t), F = [
		/OrdSunday[0-9]{1,2}(_vigil){0,1}/,
		/Advent[1-4](_vigil){0,1}/,
		/Lent[1-5](_vigil){0,1}/,
		/Easter[1-7](_vigil){0,1}/
	], I = (e) => {
		switch (e.target.id) {
			case "LitCalPrevBtn":
				A((e) => e - 1);
				break;
			case "LitCalNextBtn": A((e) => e + 1);
		}
	};
	return e(() => {
		S(!0), n && (j.changeLanguage(Intl.getCanonicalLocales(n)), O(new Intl.DateTimeFormat(Intl.getCanonicalLocales(n), { dateStyle: "full" })));
		let e = l, t = {};
		o === "" ? s === "" ? t["Accept-Language"] = n : e = `${l}/diocese/${s}/${p}` : e = `${l}/nation/${o}/${p}`, Promise.all([fetch(c, {
			method: "GET",
			headers: { Accept: "application/json" }
		}), fetch(e, {
			method: "GET",
			headers: {
				Accept: "application/json",
				...t
			}
		})]).then((e) => Promise.all(e.map((e) => {
			if (e.ok) return e.json();
			throw Error();
		}))).then((e) => {
			S(!1), e.forEach((e) => {
				if (e.hasOwnProperty("litcal_metadata")) {
					let { litcal_metadata: t } = e, { national_calendars_keys: n, diocesan_calendars_keys: r } = t;
					if (o && !n.includes(o)) {
						let e = M("propError", { prop: "nationalCalendar" });
						E({ message: e + " " + n.join(" | ") }), w(!0);
					}
					if (s && !r.includes(s)) {
						let e = M("propError", { prop: "diocesanCalendar" });
						E({ message: e + " " + r.join(" | ") }), w(!0);
					}
				} else e.hasOwnProperty("litcal") && b(e.litcal);
			}, (e) => {
				E(e), w(!0);
			});
		}).catch((e) => {
			e.message === "Failed to fetch" ? E({ message: "You must first register the domain on which you are using the Liturgy of the Day component. Please contact the owner of the Liturgy of the Day API (priest[at]johnromanodorazio.com)." }) : E(e), w(!0);
		});
	}, [
		n,
		o,
		s,
		p
	]), C ? /* @__PURE__ */ a("span", { children: ["Error: ", T.message] }) : x || y === null ? /* @__PURE__ */ i("span", { children: "Loading..." }) : /* @__PURE__ */ a("div", {
		className: d("LiturgyOfTheDayOuter", m),
		children: [/* @__PURE__ */ a("div", {
			style: {
				display: "flex",
				justifyContent: "space-between"
			},
			children: [
				h && /* @__PURE__ */ i("button", {
					id: "LitCalPrevBtn",
					className: d("LitCalPrevBtn", g),
					onClick: I,
					children: "<<"
				}),
				/* @__PURE__ */ i("h1", { children: M("Liturgy-of-the-Day") }),
				h && /* @__PURE__ */ i("button", {
					id: "LitCalNextBtn",
					className: d("LitCalNextBtn", _),
					onClick: I,
					children: ">>"
				})
			]
		}), /* @__PURE__ */ i(({ litCalData: e, dateDiff: t, liturgyOfTheDayProps: n }) => {
			let { LiturgyOfTheDayTitleClassnames: r = "", LiturgyOfTheDayInnerClassnames: o = "", LiturgyOfTheDayFestivityNameClassnames: s = "", LiturgyOfTheDayGradeClassnames: c = "", LiturgyOfTheDayCommonClassnames: l = "", LiturgyOfTheDayLiturgicalYearClassnames: f = "", LiturgicalColorAsBG: p = !0 } = n, m = /* @__PURE__ */ new Date();
			m.setDate(m.getDate() + t), m.setUTCHours(0, 0, 0, 0);
			let h = m.getTime() / 1e3, g = Object.entries(e).filter(([e, t]) => parseInt(t.date) === h && e === e);
			return /* @__PURE__ */ a("div", {
				className: "LiturgyOfTheDayFestivitiesCollection",
				children: [/* @__PURE__ */ a("h2", {
					className: d("LiturgyOfTheDayTitle", r),
					children: [
						M("liturgy-of"),
						" ",
						D.format(m)
					]
				}), g.map(([e, t], n) => {
					let r = t.grade < 7 ? t.grade_lcl : "", m = F.some((t) => t.test(e)), h = t.display_grade === "" ? m ? "" : /* @__PURE__ */ i(P, {
						wrapper: (e) => {
							switch (t.grade) {
								case 0:
								case 1: return /* @__PURE__ */ i("i", { children: e });
								case 5:
								case 6: return /* @__PURE__ */ i("b", { children: e });
								default: return e;
							}
						},
						children: r
					}) : t.display_grade;
					return /* @__PURE__ */ a("div", {
						className: d("LiturgyOfTheDayInner", o),
						style: p ? {
							backgroundColor: t.color[0],
							color: u.includes(t.color[0]) ? "white" : "black"
						} : {},
						children: [
							/* @__PURE__ */ i("div", {
								className: d("LiturgyOfTheDayFestivityName", s),
								children: t.name
							}),
							/* @__PURE__ */ a("div", {
								className: d("LiturgyOfTheDayGrade", c),
								children: [h, !p && /* @__PURE__ */ i(N, {
									colors: t.color,
									colorsLcl: t.color_lcl
								})]
							}),
							/* @__PURE__ */ i("div", {
								className: d("LiturgyOfTheDayCommon", l),
								children: t.common_lcl
							}),
							t.hasOwnProperty("liturgical_year") && /* @__PURE__ */ i("div", {
								className: d("LiturgyOfTheDayLiturgicalYear", f),
								children: t.liturgical_year
							})
						]
					}, n);
				})]
			});
		}, {
			litCalData: y,
			dateDiff: k,
			liturgyOfTheDayProps: v
		})]
	});
};
export { p as LiturgyOfTheDay };
