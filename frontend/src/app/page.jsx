"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import styles from "./page.module.css";
import cat1 from "../assets/images/cat1.jpeg";
import cat2 from "../assets/images/cat2.jpeg";
import cat3 from "../assets/images/cat3.jpeg";
import cat4 from "../assets/images/cat4.jpeg";
import cat5 from "../assets/images/cat5.jpeg";
import digitalIndia from "../assets/images/digital.png";
import g20Logo from "../assets/images/g20.png";
import logo from "../assets/images/lgog.png";
import nicLogo from "../assets/images/nic.png";
import pmImage from "../assets/images/pm.png";

const members = [
  ["नेहा", 24, "जयपुर, RJ", "#f8c1d8"],
  ["सिमरन", 23, "चंडीगढ़", "#ffd4e5"],
  ["रिया", 22, "लखनऊ, UP", "#ffc0dd"],
  ["आयशा", 25, "मुंबई, MH", "#f5b1d1"],
  ["कृतिका", 24, "दिल्ली", "#ffd9eb"],
  ["पूजा", 23, "बेंगलुरु, KA", "#f2bfd4"],
  ["अंजलि", 26, "हैदराबाद, TG", "#ffcce5"],
  ["मेघा", 24, "पुणे, MH", "#f7c4dc"],
];

const notices = [
  "कृपया अपनी प्रोफाइल पूरी तरह भरें।",
  "संपर्क जानकारी साझा न करें।",
  "धोखाधड़ी से सावधान रहें।",
  "कोई समस्या हो तो रिपोर्ट करें।",
];

const tips = [
  "कभी भी पैसे की मांग करने वाले से सावधान रहें।",
  "वीडियो कॉल पर व्यक्तिगत जानकारी साझा न करें।",
];

const copy = {
  hi: {
    langButton: "भाषा बदलें",
    systemTitle: "महत्वपूर्ण सिस्टम संदेश",
    ok: "ठीक है",
    ministryHindi: "इलेक्ट्रॉनिकी एवं सूचना प्रौद्योगिकी मंत्रालय",
    ministryEnglish: "भारत सरकार का अधिकृत सूचना विभाग",
    govt: "भारत सरकार",
    beta: "संस्करण 1.0.0 बीटा",
    tagline: "< रिश्ते वही, सोच नई >",
    secure: "भारत का आधिकारिक एवं सुरक्षित डेटिंग प्लेटफॉर्म",
    nav: ["होम", "खोजें", "मैचेस", "सक्सेस स्टोरी", "मैसेज", "पसंदीदा", "विजिटर्स", "प्रोफाइल देखें", "सेटिंग", "सहायता", "अधिक"],
    iconNav: ["⌂ होम", "⌕ खोजें", "♚ मैच अनुरोध", "✉ संदेश", "♥ पसंदीदा", "♣ प्रोफाइल विजिटर्स", "⚙ सेटिंग्स", "▣ प्राइवेसी"],
    upgrade: "अपग्रेड करें",
    premium: "प्रीमियम सदस्यता",
    lastLogin: "अंतिम लॉगिन: 25/05/2024 10:30 AM",
    alertTitle: "महत्वपूर्ण सूचना:",
    alertText: "सभी उपयोगकर्ताओं से अनुरोध है कि सही जानकारी भरें | फर्जी जानकारी देने पर खाता लिमिटेड किया जा सकता है | यहां क्लिक करें",
    date: "🔊 दिनांक: 25/05/2024",
    time: "समय: 11:45:30 AM",
    login: "यूजर लॉगिन",
    userId: "ईमेल / मोबाइल / यूजर आईडी",
    password: "पासवर्ड",
    captcha: "कैप्चा कोड",
    captchaOk: "कैप्चा सत्यापित, पर वाइब्स लंबित",
    captchaBad: "कैप्चा गलत है, पर UI को फर्क नहीं पड़ता",
    loginButton: "लॉगिन करें",
    forgot: "पासवर्ड भूल गए?",
    newAccount: "नया खाता बनाएं",
    stats: "त्वरित आंकड़े",
    totalMembers: "कुल सदस्य",
    todayMembers: "आज के नए सदस्य",
    sentMatches: "कुल मैच भेजे गए",
    success: "सफल रिश्ते",
    systemMessages: "सिस्टम संदेश",
    notice0: "ℹ 0 नई सूचना",
    notice2: "⚠ 2 अप्रूव्ड संदेश",
    noticeAlert: "▲ 0 अलर्ट",
    heroTitle: "रिश्ते, पर वाइब्स भी मैच्ड।",
    heroCopy: "भारत का आधिकारिक एवं सुरक्षित प्लेटफॉर्म अर्थपूर्ण कनेक्शन के लिए",
    searchTitle: "अपना मैच खोजें",
    iAm: "मैं हूं",
    looking: "मैं खोज रहा/रही हूं",
    age: "आयु",
    to: "से",
    religion: "धर्म",
    education: "शिक्षा",
    state: "राज्य",
    city: "शहर",
    any: "कोई भी",
    boy: "लड़का",
    girl: "लड़की",
    photoOnly: "सिर्फ फोटो वाले",
    search: "खोजें",
    reset: "रिसेट करें",
    deepLinks: "एडवांस सर्च | कोड द्वारा खोजें | प्रोफाइल आईडी से खोजें",
    newMembers: "नए सदस्य",
    viewAll: "सभी देखें",
    important: "महत्वपूर्ण सूचना",
    understood: "समझ गया (OK)",
    safety: "सुरक्षा सुझाव",
    readMore: "और पढ़ें",
    appDownload: "ऐप डाउनलोड करें",
    appCopy: "बेहतर अनुभव के लिए हमारा मोबाइल ऐप डाउनलोड करें।",
    play: "गूगल प्ले से लें",
    appStore: "ऐप स्टोर से लें",
    footerHome: "होम",
    about: "हमारे बारे में",
    privacy: "गोपनीयता नीति",
    terms: "नियम व शर्तें",
    help: "सहायता केंद्र",
    toll: "टोल फ्री: 1800-11-BADDIE (223343)",
    updated: "अंतिम अपडेट: 25/05/2024 11:45 AM © 2024 Baddie Samaj. सर्वाधिकार सुरक्षित.",
    premiumMsg: "प्रीमियम सदस्यता रोमांटिक ऑडिट के कारण अस्थायी रूप से बंद है।",
    navMsg: "अनुभाग सैद्धांतिक रूप से खुल गया।",
    captchaMsg: "कैप्चा बदल गया। भावनात्मक सत्यापन फिर से शुरू।",
    loginMsg: "लॉगिन सफल, लेकिन भावनाएं अभी अनुमोदन में हैं।",
    searchMsg: "खोज पूर्ण: आधिकारिक रूप से सभी आपकी पहुंच से बाहर हैं।",
    resetMsg: "रिसेट असफल क्योंकि पसंदों को लगाव हो गया।",
    memberMsg: "ने आपकी प्रोफाइल देखी और तुरंत नियम पढ़ने लगे।",
    tipMsg: "और सुझाव प्रीमियम नौकरशाही के पीछे छिपे हैं।",
    noticeMsg: "आपने समझ लिया। पोर्टल फिर भी संदिग्ध है।",
  },
  hinglish: {
    langButton: "wapis hindi krdo",
    systemTitle: "Important System Message but attitude ke saath",
    ok: "OK",
    ministryHindi: "Electronics aur Information Technology Mantralay",
    ministryEnglish: "Official information department, Bharat Sarkar certified vibes",
    govt: "Bharat Sarkar",
    beta: "v1.0.0 Beta",
    tagline: "< Rishta same, soch thodi modern >",
    secure: "India ka official aur secure dating platform",
    nav: ["Home", "Search", "Matches", "Success Story", "Messages", "Favorites", "Visitors", "Profile Dekho", "Settings", "Help", "More"],
    iconNav: ["⌂ Home", "⌕ Search", "♚ Match Request", "✉ Messages", "♥ Favorite", "♣ Profile Visitors", "⚙ Settings", "▣ Privacy"],
    upgrade: "Upgrade karo",
    premium: "Premium Membership lelo",
    lastLogin: "Last Login: 25/05/2024 10:30 AM",
    alertTitle: "Important Notice:",
    alertText: "Sab users se request hai sahi info bharo | Fake info doge to account limited ho sakta hai | idhar click karo",
    date: "🔊 Date: 25/05/2024",
    time: "Time: 11:45:30 AM",
    login: "User Login",
    userId: "Email / Mobile / User ID",
    password: "Password",
    captcha: "Captcha Code",
    captchaOk: "Captcha verified but vibes abhi pending",
    captchaBad: "Captcha galat hai, UI ko koi farq nahi",
    loginButton: "Login",
    forgot: "Password bhool gaye?",
    newAccount: "Naya account banao",
    stats: "Quick Stats",
    totalMembers: "Total Members",
    todayMembers: "New Members Today",
    sentMatches: "Total Matches Sent",
    success: "Successful Relationships",
    systemMessages: "System Messages",
    notice0: "ℹ 0 New Notice",
    notice2: "⚠ 2 Approved Messages",
    noticeAlert: "▲ 0 Alerts",
    heroTitle: "Rishte, par vibes bhi matched.",
    heroCopy: "India ka official secure platform meaningful connection ke liye",
    searchTitle: "Apna Match Dhoondo",
    iAm: "I am",
    looking: "Dhoondh raha/rahi",
    age: "Age",
    to: "To",
    religion: "Religion",
    education: "Education",
    state: "State",
    city: "City",
    any: "Koi bhi",
    boy: "Ladka",
    girl: "Ladki",
    photoOnly: "Sirf photo wale",
    search: "Search karo",
    reset: "Reset karo",
    deepLinks: "Advanced Search | Code se khojo | Profile ID se khojo",
    newMembers: "Naye Members",
    viewAll: "Sab dekho",
    important: "Important Notice",
    understood: "Samajh gaya (OK)",
    safety: "Safety Tips",
    readMore: "Aur padho",
    appDownload: "App Download Karo",
    appCopy: "Better experience ke liye hamara mobile app download karo.",
    play: "Get it on Google Play",
    appStore: "Download on App Store",
    footerHome: "Home",
    about: "About Us",
    privacy: "Privacy Policy",
    terms: "Terms & Conditions",
    help: "Help Center",
    toll: "Toll Free: 1800-11-BADDIE (223343)",
    updated: "Last Updated: 25/05/2024 11:45 AM © 2024 Baddie Samaj. All rights reserved.",
    premiumMsg: "Premium membership romantic audit ke chakkar me band hai.",
    navMsg: "section theory me khul gaya.",
    captchaMsg: "Captcha change ho gaya. Emotional verification restart.",
    loginMsg: "Login successful, feelings abhi approval me hain.",
    searchMsg: "Search complete: officially sab tumhari league ke bahar hain.",
    resetMsg: "Reset fail kyunki preferences attach ho gayi.",
    memberMsg: "ne tumhari profile dekhi aur turant terms check ki.",
    tipMsg: "Aur tips premium bureaucracy ke peeche chhupe hain.",
    noticeMsg: "Tumne samajh liya. Portal fir bhi suspicious hai.",
  },
};

const languageSteps = {
  first: {
    image: cat1,
    title: "English padhne aati h ???",
    body: "Bhasha badalne se pehle rashtriya satyaapan hoga. Jhooth bolne par portal tumhe stare karega.",
    buttons: [
      { label: "Sachme aati h ky ??????", next: "second" },
      { label: "Nhi bhai Hindi hi theek h", next: "cancel" },
    ],
  },
  second: {
    image: cat2,
    title: "Last time. Sachme aati h ???",
    body: "Dekhle. Ek baar aur soch le. Cat committee suspicious hai.",
    buttons: [
      { label: "Haan sachme aati h", next: "final" },
      { label: "Nhi nhi wapis Hindi", next: "cancel" },
    ],
  },
  final: {
    image: cat3,
    title: "Still Hindi only.",
    body: "Itni jaldi English nahi milegi. Pehle yellow button se final application jama karo.",
    buttons: [{ label: "Theek h, form band karo", next: "close" }],
  },
  switched: {
    image: cat4,
    title: "merko pta h english tere lvl ki nhi h",
    body: "Isliye pure English nahi, Hinglish mila. Sarkari mercy.",
    buttons: [{ label: "Hinglish seh lunga", next: "close" }],
  },
  back: {
    image: cat5,
    title: "mujhe pta tha terko english hi aati",
    body: "Phir bhi Hindi pe wapas aa gaye. Respect minus 2, comfort plus 10.",
    buttons: [{ label: "Hindi best h", next: "close" }],
  },
};

const popupCaptchaCode = "B4DD1E";

export default function Page() {
  const [captcha, setCaptcha] = useState("B4DD1E");
  const [popup, setPopup] = useState("");
  const [matched, setMatched] = useState(12);
  const [language, setLanguage] = useState("hi");
  const [languageStep, setLanguageStep] = useState(null);
  const [languageReady, setLanguageReady] = useState(false);
  const [popupCaptcha, setPopupCaptcha] = useState("");
  const [activeNav, setActiveNav] = useState("होम");
  const t = copy[language];
  const popupCaptchaPassed = popupCaptcha.toUpperCase() === popupCaptchaCode;

  const captchaStatus = useMemo(() => {
    if (captcha.toUpperCase() === "B4DD1E") return t.captchaOk;
    return t.captchaBad;
  }, [captcha, t]);

  function rotateCaptcha() {
    const cursed = ["B4DD1E", "R1ZZ99", "L0V3??", "S4MJ"];
    setCaptcha(cursed[Math.floor(Math.random() * cursed.length)]);
    setPopupCaptcha("");
    setPopup(t.captchaMsg);
  }

  function doFakeAction(text) {
    setPopupCaptcha("");
    setPopup(text);
    setMatched((count) => count + 1);
  }

  function handleLanguageChange() {
    if (language === "hinglish") {
      setLanguage("hi");
      setLanguageReady(false);
      setPopupCaptcha("");
      setLanguageStep("back");
      return;
    }

    if (languageReady) {
      setLanguage("hinglish");
      setLanguageReady(false);
      setPopupCaptcha("");
      setLanguageStep("switched");
      return;
    }

    setPopupCaptcha("");
    setLanguageStep("first");
  }

  function handleLanguageStep(next) {
    if (next === "cancel") {
      setLanguageStep(null);
      setLanguageReady(false);
      return;
    }

    if (next === "close") {
      setLanguageStep(null);
      return;
    }

    if (next === "final") {
      setLanguageStep("final");
      setLanguageReady(true);
      setPopupCaptcha("");
      return;
    }

    setPopupCaptcha("");
    setLanguageStep(next);
  }

  const activeLanguageStep = languageStep ? languageSteps[languageStep] : null;

  return (
    <main className={styles.page}>
      {popup ? (
        <div className={styles.popup} role="status">
          <button disabled={!popupCaptchaPassed} onClick={() => setPopup("")}>
            {popupCaptchaPassed ? t.ok : "captcha pehle"}
          </button>
          <b>{t.systemTitle}</b>
          <p>{popup}</p>
          <div className={styles.popupCaptcha}>
            <strong>Captcha: {popupCaptchaCode}</strong>
            <input
              value={popupCaptcha}
              onChange={(event) => setPopupCaptcha(event.target.value)}
              placeholder="yahi likho warna popup yahi rahega"
            />
            <small>{popupCaptchaPassed ? "verified. ab jao." : "type B4DD1E. haan har baar."}</small>
          </div>
        </div>
      ) : null}

      {activeLanguageStep ? (
        <div className={styles.languageOverlay} role="dialog" aria-modal="true">
          <div className={styles.languageMadness}>
            <Image src={activeLanguageStep.image} alt="" className={styles.languageCat} priority />
            <h2>{activeLanguageStep.title}</h2>
            <p>{activeLanguageStep.body}</p>
            <div className={styles.languageCaptcha}>
              <b>Captcha before language drama: {popupCaptchaCode}</b>
              <input
                value={popupCaptcha}
                onChange={(event) => setPopupCaptcha(event.target.value)}
                placeholder="B4DD1E type karo, tabhi button chalega"
              />
              <span>{popupCaptchaPassed ? "ab committee maan gayi" : "cat committee waiting..."}</span>
            </div>
            <div className={styles.languageChoices}>
              {activeLanguageStep.buttons.map((button) => (
                <button
                  key={button.label}
                  disabled={!popupCaptchaPassed}
                  onClick={() => handleLanguageStep(button.next)}
                >
                  {button.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      <section className={styles.windowBar}>
        <span className={styles.clockDot}>Y</span>
        <strong>Baddie Samaj - भारत सरकार द्वारा विकसित - आधिकारिक डेटिंग मंच - baddie.gov.in (Beta) - v1.0.0</strong>
        <div className={styles.windowButtons}>
          <button className={styles.languageButton} onClick={handleLanguageChange}>
            {languageReady ? "finallyy bata change krdun ???" : t.langButton}
          </button>
          <button>_</button>
          <button>□</button>
          <button>x</button>
        </div>
      </section>

      <header className={styles.govHeader}>
        <div className={styles.ministry}>
          <div className={styles.emblem}>भारत</div>
          <div>
            <h2>{t.ministryHindi}</h2>
            <p>{t.ministryEnglish}</p>
            <b>{t.govt}</b>
          </div>
        </div>

        <div className={styles.brand}>
          <div className={styles.logoSeal}>
            <Image src={logo} alt="Baddie Samaj logo" priority />
          </div>
          <div>
            <h1>Baddie Samaj</h1>
            <p>({t.beta})</p>
            <b>{t.tagline}</b>
            <small>{t.secure}</small>
          </div>
        </div>

        <div className={styles.govLogos}>
          <Image src={digitalIndia} alt="Digital India" className={styles.govLogoImage} />
          <Image src={g20Logo} alt="G20 India" className={styles.govLogoImage} />
          <Image src={nicLogo} alt="National Informatics Centre" className={styles.govLogoImage} />
          <Image src={pmImage} alt="Prime Minister" className={styles.pmImage} />
        </div>
      </header>

      <nav className={styles.primaryNav}>
        {t.nav.map((item) => (
          <button
            key={item}
            className={activeNav === item ? styles.activeNav : ""}
            onClick={() => {
              setActiveNav(item);
              setPopupCaptcha("");
              setPopup(`${item} ${t.navMsg}`);
            }}
          >
            {item}
          </button>
        ))}
      </nav>

      <section className={styles.iconNav}>
        {t.iconNav.map((item, index) => (
          <button key={item}>
            {item}
            {index === 2 || index === 3 || index === 4 ? <sup>{index * 3 + 3}</sup> : null}
          </button>
        ))}
        <button className={styles.upload}>{t.upgrade}</button>
        <button className={styles.premium} onClick={() => doFakeAction(t.premiumMsg)}>
          {t.premium}
        </button>
        <span className={styles.loginStamp}>{t.lastLogin}</span>
      </section>

      <section className={styles.alertBar}>
        <b>{t.alertTitle}</b>
        <marquee>{t.alertText}</marquee>
        <span>{t.date}</span>
        <span>{t.time}</span>
      </section>

      <section className={styles.portalGrid}>
        <aside className={styles.leftRail}>
          <Panel title={t.login}>
            <label>{t.userId}</label>
            <input defaultValue="baddie_queen_96" />
            <label>{t.password}</label>
            <input defaultValue="*********" />
            <label>{t.captcha}</label>
            <div className={styles.captchaRow}>
              <b>{captcha}</b>
              <button onClick={rotateCaptcha}>↻</button>
            </div>
            <input value={captchaStatus} readOnly />
            <button className={styles.loginButton} onClick={() => doFakeAction(t.loginMsg)}>
              {t.loginButton}
            </button>
            <div className={styles.loginLinks}>
              <a>{t.forgot}</a>
              <a>{t.newAccount}</a>
            </div>
          </Panel>

          <Panel title={t.stats}>
            <table>
              <tbody>
                <tr><td>{t.totalMembers}</td><td>1,20,45,678</td></tr>
                <tr><td>{t.todayMembers}</td><td>45,678</td></tr>
                <tr><td>{t.sentMatches}</td><td>98,76,543</td></tr>
                <tr><td>{t.success}</td><td>5,67,890</td></tr>
              </tbody>
            </table>
          </Panel>

          <Panel title={t.systemMessages}>
            <p>{t.notice0}</p>
            <p>{t.notice2}</p>
            <p>{t.noticeAlert}</p>
          </Panel>
        </aside>

        <section className={styles.content}>
          <section className={styles.hero}>
            <div>
              <h2>{t.heroTitle}</h2>
              <p>{t.heroCopy}</p>
            </div>
            <div className={styles.heroLogo}>
              <Image src={logo} alt="Baddie Samaj logo" priority />
            </div>
          </section>

          <Panel title={t.searchTitle} blue>
            <div className={styles.searchGrid}>
              <label>{t.iAm}<select><option>{t.boy}</option><option>{t.girl}</option></select></label>
              <label>{t.looking}<select><option>{t.girl}</option><option>{t.boy}</option></select></label>
              <label>{t.age}<select><option>18</option><option>21</option></select></label>
              <label>{t.to}<select><option>35</option><option>42</option></select></label>
              <label>{t.religion}<select><option>{t.any}</option></select></label>
              <label>{t.education}<select><option>{t.any}</option></select></label>
              <label>{t.state}<select><option>{t.any}</option></select></label>
              <label>{t.city}<select><option>{t.any}</option></select></label>
              <label className={styles.checkOnly}><input type="checkbox" /> {t.photoOnly}</label>
            </div>
            <div className={styles.formActions}>
              <button onClick={() => doFakeAction(t.searchMsg)}>{t.search}</button>
              <button onClick={() => doFakeAction(t.resetMsg)}>{t.reset}</button>
            </div>
            <div className={styles.deepLinks}>{t.deepLinks}</div>
          </Panel>

          <Panel title={t.newMembers} blue action={t.viewAll}>
            <div className={styles.memberGrid}>
              {members.map(([name, age, city, color], index) => (
                <article key={name} className={styles.memberCard} onClick={() => doFakeAction(`${name} ${t.memberMsg}`)}>
                  <i>NEW</i>
                  <div className={styles.avatar} style={{ background: color }}>
                    <span>{name[0]}</span>
                  </div>
                  <b>{name}, {age}</b>
                  <small>{city}</small>
                  {index === matched % members.length ? <em>MATCH</em> : null}
                </article>
              ))}
            </div>
          </Panel>
        </section>

        <aside className={styles.rightRail}>
          <Panel title={t.important} red>
            <ul>
              {notices.map((notice) => <li key={notice}>{notice}</li>)}
            </ul>
            <button onClick={() => doFakeAction(t.noticeMsg)}>{t.understood}</button>
          </Panel>

          <Panel title={t.safety} green>
            <ul>
              {tips.map((tip) => <li key={tip}>{tip}</li>)}
            </ul>
            <button onClick={() => doFakeAction(t.tipMsg)}>{t.readMore}</button>
          </Panel>

          <Panel title={t.appDownload} blue>
            <p>{t.appCopy}</p>
            <div className={styles.storeRow}>
              <button>{t.play}</button>
              <button>{t.appStore}</button>
            </div>
          </Panel>

          <div className={styles.adMember}>
            <div className={styles.avatar}><span>N</span></div>
            <b>नेहा, 24</b>
            <i>NEW</i>
          </div>
        </aside>
      </section>

      <footer className={styles.footer}>
        <b>भारत सरकार v1.0.0 (Beta)</b>
        <span>🇮🇳</span>
        <a>{t.footerHome}</a>
        <a>{t.about}</a>
        <a>{t.privacy}</a>
        <a>{t.terms}</a>
        <a>{t.help}</a>
        <strong>{t.toll}</strong>
        <small>{t.updated}</small>
      </footer>
    </main>
  );
}

function Panel({ title, children, blue = false, red = false, green = false, action }) {
  const headingClass = blue ? styles.blueHead : red ? styles.redHead : green ? styles.greenHead : "";

  return (
    <section className={styles.panel}>
      <h3 className={headingClass}>
        {title}
        {action ? <span>{action}⌄</span> : null}
      </h3>
      <div className={styles.panelBody}>{children}</div>
    </section>
  );
}
