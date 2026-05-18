"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "../auth.module.css";
import { useAuth } from "../../context/AuthContext";
import digitalIndia from "../../assets/images/digital.png";
import g20Logo from "../../assets/images/g20.png";
import logo from "../../assets/images/lgog.png";
import nicLogo from "../../assets/images/nic.png";
import pmImage from "../../assets/images/pm.png";
import modi1 from "../../assets/modi/modi1.jpg";
import modi2 from "../../assets/modi/modi2.jpeg";
import modi3 from "../../assets/modi/modi3.jpg";
import modi4 from "../../assets/modi/modi4.jpeg";
import modi5 from "../../assets/modi/modi5.jpeg";
import modi6 from "../../assets/modi/modi6.jpeg";
import modi7 from "../../assets/modi/modi7.jpeg";
import modi8 from "../../assets/modi/modi8.jpeg";

const captchas = ["B4DD1E", "R1ZZ99", "P1NK25", "NOEX7"];
const popupCaptchaCode = "B4DD1E";
const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
const modiCaptchaImages = [modi1, modi2, modi3, modi4, modi5, modi6, modi7, modi8];
const loginPopups = [
  "System ne login form ko suspiciously official mark kiya.",
  "Password department ne chai break announce kiya.",
  "Captcha committee bol rahi hai: ek aur baar type karo.",
  "Login seva currently emotionally load le rahi hai.",
];
const loginNotifications = [
  "1 pending login approval",
  "Security audit ne eyebrow raise kiya",
  "Captcha refresh successfully wasted",
  "Profile access queue me atka hua hai",
];

const loginCopy = {
  hi: {
    langButton: "भाषा बदलें",
    topTitle: "Baddie Samaj - भारत सरकार द्वारा विकसित - baddie.gov.in (Beta) - v1.0.0",
    ministry: "इलेक्ट्रॉनिकी एवं सूचना प्रौद्योगिकी मंत्रालय",
    ministrySub: "MINISTRY OF ELECTRONICS & INFORMATION TECHNOLOGY",
    govt: "भारत सरकार (GOVT. OF INDIA)",
    beta: "(v1.0.0 Beta)",
    tagline: "< रिश्ते वही, सोच नई >",
    secure: "भारत का आधिकारिक एवं सुरक्षित डेटिंग प्लेटफॉर्म",
    loginTitle: "लॉगिन करें",
    welcome: "स्वागत है!",
    welcomeBody: "कृपया अपने खाते में लॉगिन करें",
    username: "यूज़रनेम",
    userPlaceholder: "अपना यूज़रनेम दर्ज करें",
    password: "पासवर्ड",
    passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
    forgot: "पासवर्ड भूल गए?",
    captchaLabel: "कैप्चा कोड दर्ज करें",
    captchaPlaceholder: "कैप्चा कोड दर्ज करें",
    loginButton: "▣ लॉगिन करें",
    divider: "या",
    signup: "नया खाता बनाएं",
    userRequired: "कृपया यूज़रनेम दर्ज करें।",
    passwordRequired: "कृपया पासवर्ड दर्ज करें।",
    captchaWrong: "कैप्चा कोड गलत है। कृपया दोबारा प्रयास करें।",
    captchaChanged: "नया कैप्चा जारी किया गया है।",
    success: "लॉगिन सफल। पोर्टल खोला जा रहा है...",
    footerHome: "होम",
    updated: "अंतिम अपडेट: 25/05/2024 11:45 AM",
    copyright: "© 2024 Baddie Samaj. सर्वाधिकार सुरक्षित.",
    contact: "संपर्क करें: support@baddiesamaj.gov.in",
    toll: "टोल फ्री: 1800-11-BADDIE (223343)",
  },
  hinglish: {
    langButton: "wapis hindi krdo",
    topTitle: "Baddie Samaj - Bharat Sarkar approved dating portal - baddie.gov.in (Beta) - v1.0.0",
    ministry: "Electronics aur Information Technology Mantralay",
    ministrySub: "Official digital rishta department",
    govt: "Bharat Sarkar (GOVT. OF INDIA)",
    beta: "(v1.0.0 Beta)",
    tagline: "< Rishta same, soch thodi modern >",
    secure: "India ka official aur secure dating platform",
    loginTitle: "Login karo",
    welcome: "Swagat hai!",
    welcomeBody: "Apne account me login karo",
    username: "Username",
    userPlaceholder: "Username daalo",
    password: "Password",
    passwordPlaceholder: "Password daalo",
    forgot: "Password bhool gaye?",
    captchaLabel: "Captcha code daalo",
    captchaPlaceholder: "Captcha yaha type karo",
    loginButton: "▣ Login karo",
    divider: "ya",
    signup: "Naya account banao",
    userRequired: "Username daalo pehle.",
    passwordRequired: "Password daalo pehle.",
    captchaWrong: "Captcha galat hai. Confidence kam karo, dobara try karo.",
    captchaChanged: "Naya captcha issue ho gaya.",
    success: "Login successful. Portal khul raha hai...",
    footerHome: "Home",
    updated: "Last updated: 25/05/2024 11:45 AM",
    copyright: "© 2024 Baddie Samaj. Sab rights reserved.",
    contact: "Contact: support@baddiesamaj.gov.in",
    toll: "Toll Free: 1800-11-BADDIE (223343)",
  },
};

export default function LoginPage() {
  const router = useRouter();
  const { setUser } = useAuth();
  const [captcha, setCaptcha] = useState(captchas[0]);
  const [typedCaptcha, setTypedCaptcha] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loadingMessage, setLoadingMessage] = useState("");
  const [popup, setPopup] = useState("");
  const [popupCaptcha, setPopupCaptcha] = useState("");
  const [notifications, setNotifications] = useState(["Login system ready. User doubtful."]);
  const [virusVisible, setVirusVisible] = useState(false);
  const [language, setLanguage] = useState("hi");
  const [captchaModiIndex, setCaptchaModiIndex] = useState(0);
  const t = loginCopy[language];
  const captchaModiImage = modiCaptchaImages[captchaModiIndex];

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("baddie-samaj-language");
    if (savedLanguage !== "hinglish") return undefined;
    const timer = window.setTimeout(() => setLanguage("hinglish"), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!popup) return undefined;
    const timer = window.setTimeout(() => {
      setCaptchaModiIndex(Math.floor(Math.random() * modiCaptchaImages.length));
    }, 0);
    return () => window.clearTimeout(timer);
  }, [popup]);

  useEffect(() => {
    const popupTimer = window.setInterval(() => {
      setPopupCaptcha("");
      setPopup(loginPopups[Math.floor(Math.random() * loginPopups.length)]);
    }, 18000);

    const notificationTimer = window.setInterval(() => {
      setNotifications((items) => [
        loginNotifications[Math.floor(Math.random() * loginNotifications.length)],
        ...items,
      ].slice(0, 5));
    }, 6500);

    return () => {
      window.clearInterval(popupTimer);
      window.clearInterval(notificationTimer);
    };
  }, []);

  function fakeLoad(text, after) {
    setLoadingMessage(text);
    window.setTimeout(() => {
      setLoadingMessage("");
      after?.();
    }, 900);
  }

  function toggleLanguage() {
    setLanguage((current) => {
      const next = current === "hinglish" ? "hi" : "hinglish";
      window.localStorage.setItem("baddie-samaj-language", next);
      return next;
    });
  }

  function rotateCaptcha() {
    const next = captchas[(captchas.indexOf(captcha) + 1) % captchas.length];
    setCaptcha(next);
    setTypedCaptcha("");
    setMessage(t.captchaChanged);
  }

  async function submit(event) {
    event.preventDefault();

    if (!username.trim()) {
      setMessage(t.userRequired);
      return;
    }

    if (!password.trim()) {
      setMessage(t.passwordRequired);
      return;
    }

    if (typedCaptcha.toUpperCase() !== captcha) {
      setMessage(t.captchaWrong);
      setPopupCaptcha("");
      setPopup(language === "hinglish" ? "Captcha galat. Login babu disappointed hai." : "कैप्चा गलत है। लॉगिन बाबू निराश हैं।");
      return;
    }

    setMessage(language === "hinglish" ? "Backend se login approval mang rahe hain..." : "Backend से लॉगिन अनुमोदन मांगा जा रहा है...");

    try {
      const response = await fetch(`${apiBaseUrl}/api/login`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const errorMessage = data.message || (language === "hinglish" ? "Login backend ne reject kar diya." : "Login backend ने अस्वीकार कर दिया।");
        setMessage(errorMessage);
        setPopupCaptcha("");
        setPopup(errorMessage);
        return;
      }

      setUser(data.user);
      setMessage(data.message || t.success);
      fakeLoad(language === "hinglish" ? "Login approval stamp lag rahi hai..." : "लॉगिन अनुमोदन मुहर लग रही है...", () => router.push("/"));
    } catch {
      const errorMessage = language === "hinglish"
        ? "Backend nahi chal raha. Login babu absent hai."
        : "Backend नहीं चल रहा। लॉगिन बाबू absent हैं।";
      setMessage(errorMessage);
      setPopupCaptcha("");
      setPopup(errorMessage);
    }
  }

  const popupCaptchaPassed = popupCaptcha.toUpperCase() === popupCaptchaCode;

  return (
    <main className={styles.loginPortalPage}>
      {loadingMessage ? (
        <div className={styles.authLoading}>
          <div>
            <b>{loadingMessage}</b>
            <span>99%</span>
            <small>{language === "hinglish" ? "Almost done. Emotionally not." : "लगभग पूरा। भावनात्मक रूप से नहीं।"}</small>
          </div>
        </div>
      ) : null}

      {popup ? (
        <div className={styles.authPopupModal} role="dialog" aria-modal="true" aria-label={language === "hinglish" ? "System Message" : "सिस्टम संदेश"}>
          <div className={styles.authPopup} role="status">
            <button className={styles.authPopupClose} disabled={!popupCaptchaPassed} onClick={() => setPopup("")}>x</button>
            <b>{language === "hinglish" ? "System Message" : "सिस्टम संदेश"}</b>
            <p>{popup}</p>
            <div className={styles.authPopupCaptcha}>
              <Image className={styles.authCaptchaModiImage} src={captchaModiImage} alt="Captcha verification officer" />
              <strong>Captcha: {popupCaptchaCode}</strong>
              <input
                autoFocus
                value={popupCaptcha}
                onChange={(event) => setPopupCaptcha(event.target.value)}
                placeholder={language === "hinglish" ? "B4DD1E type karo" : "B4DD1E दर्ज करें"}
              />
              <button disabled={!popupCaptchaPassed} onClick={() => setPopup("")}>
                {popupCaptchaPassed ? "OK" : "captcha pehle"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {virusVisible ? (
        <div className={styles.authWarning}>
          <button onClick={() => setVirusVisible(false)}>x</button>
          <h2>LOGIN WARNING</h2>
          <p>{language === "hinglish" ? "3 fake login risks found. Mostly vibes." : "3 नकली लॉगिन जोखिम मिले। अधिकतर वाइब्स।"}</p>
          <button onClick={() => fakeLoad("Warning dismiss ho rahi hai...", () => setVirusVisible(false))}>fix now</button>
        </div>
      ) : null}

      <div className={styles.authNotifications}>
        {notifications.map((item, index) => (
          <div className={styles.authNotificationItem} key={`${item}-${index}`}>
            <button onClick={() => setPopup(item)}>{item}</button>
            <button
              aria-label="Close notification"
              onClick={() => setNotifications((items) => items.filter((_, itemIndex) => itemIndex !== index))}
            >
              x
            </button>
          </div>
        ))}
      </div>

      <section className={styles.windowBar}>
        <span className={styles.chromeDot}>Y</span>
        <strong>{t.topTitle}</strong>
        <div className={styles.windowButtons}>
          <button className={styles.authLanguageButton} onClick={toggleLanguage}>{t.langButton}</button>
          <span>_</span>
          <button className={styles.authChromeButton} onClick={() => setVirusVisible(true)}>□</button>
          <span>x</span>
        </div>
      </section>

      <header className={styles.loginGovHeader}>
        <div className={styles.loginMinistry}>
          <div className={styles.loginEmblem}>भारत</div>
          <div>
            <h2>{t.ministry}</h2>
            <p>{t.ministrySub}</p>
            <b>{t.govt}</b>
          </div>
        </div>

        <div className={styles.loginBrand}>
          <div className={styles.loginLogoSeal}>
            <Image src={logo} alt="Baddie Samaj logo" priority />
          </div>
          <div>
            <h1>Baddie Samaj</h1>
            <p>{t.beta}</p>
            <b>{t.tagline}</b>
            <small>{t.secure}</small>
          </div>
        </div>

        <div className={styles.loginGovLogos}>
          <Image src={digitalIndia} alt="Digital India" />
          <Image src={g20Logo} alt="G20 India" />
          <Image src={nicLogo} alt="National Informatics Centre" />
          <Image src={pmImage} alt="Prime Minister" className={styles.loginPm} />
        </div>
      </header>

      <section className={styles.loginCardWrap}>
        <section className={styles.officialLoginCard}>
          <h2>{t.loginTitle}</h2>

          <form className={styles.officialLoginForm} onSubmit={submit}>
            <div className={styles.welcomeRow}>
              <span>▢</span>
              <div>
                <h3>{t.welcome}</h3>
                <p>{t.welcomeBody}</p>
              </div>
            </div>

            <label>
              {t.username}
              <div className={styles.inputWithIcon}>
                <span>♡</span>
                <input
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder={t.userPlaceholder}
                  autoComplete="username"
                />
              </div>
            </label>

            <label>
              {t.password}
              <div className={styles.inputWithIcon}>
                <span>▣</span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={t.passwordPlaceholder}
                  autoComplete="current-password"
                />
                <button type="button" onClick={() => setShowPassword((value) => !value)}>
                  ◉
                </button>
              </div>
            </label>

            <Link href="/signup" className={styles.forgotLink}>{t.forgot}</Link>

            <label>
              {t.captchaLabel}
              <div className={styles.officialCaptchaRow}>
                <input
                  value={typedCaptcha}
                  onChange={(event) => setTypedCaptcha(event.target.value)}
                  placeholder={t.captchaPlaceholder}
                />
                <b>{captcha}</b>
                <button type="button" onClick={rotateCaptcha}>↻</button>
              </div>
            </label>

            {message ? <p className={styles.loginMessage}>{message}</p> : null}

            <button className={styles.officialLoginButton} type="submit">
              {t.loginButton}
            </button>

            <div className={styles.loginDivider}>
              <span />
              <b>{t.divider}</b>
              <span />
            </div>

            <Link href="/signup" className={styles.createAccountButton}>{t.signup}</Link>
          </form>
        </section>
      </section>

      <footer className={styles.loginFooter}>
        <div>
          <b>भारत सरकार v1.0.0 (Beta)</b>
          <span>🇮🇳</span>
          <Link href="/">{t.footerHome}</Link>
          <Link href="/">Privacy Policy</Link>
          <Link href="/">Terms & Conditions</Link>
          <Link href="/">Help Center</Link>
          <strong>{t.toll}</strong>
        </div>
        <p>
          <span>{t.updated}</span>
          <span>{t.copyright}</span>
          <span>{t.contact}</span>
        </p>
      </footer>
    </main>
  );
}
