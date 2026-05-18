"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import styles from "../auth.module.css";
import digitalIndia from "../../assets/images/digital.png";
import g20Logo from "../../assets/images/g20.png";
import logo from "../../assets/images/lgog.png";
import nicLogo from "../../assets/images/nic.png";
import pmImage from "../../assets/images/pm.png";
import dustbin from "../../assets/images/dustbin.png";
import modi1 from "../../assets/modi/modi1.jpg";
import modi2 from "../../assets/modi/modi2.jpeg";
import modi3 from "../../assets/modi/modi3.jpg";
import modi4 from "../../assets/modi/modi4.jpeg";
import modi5 from "../../assets/modi/modi5.jpeg";
import modi6 from "../../assets/modi/modi6.jpeg";
import modi7 from "../../assets/modi/modi7.jpeg";
import modi8 from "../../assets/modi/modi8.jpeg";

const captchaCode = "P1NK25";
const requiredYear = "2026";
const popupCaptchaCode = "B4DD1E";
const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
const modiCaptchaImages = [modi1, modi2, modi3, modi4, modi5, modi6, modi7, modi8];
const usernameLimit = 14;
const birthdayMinimum = new Date(1944, 0, 1);
const birthdayMaximum = new Date(2010, 11, 31);
const birthdayStart = new Date(1977, 6, 1);
const signupPopups = [
  "Registration form ne aapko overqualified single mark kiya.",
  "Photo upload baad me hoga. Pehle patience upload karo.",
  "Vibe verification officer abhi suspicious hai.",
  "Khata opening queue me aapka number 404 hai.",
];
const signupNotifications = [
  "1 नया registration objection",
  "Age proof committee confused hai",
  "Vibe certificate pending",
  "Profile approval stuck in pink file",
];
const memeTaunts = [
  "kyu dikh gyi asliyat",
  "hogya tay tay fush",
  "sach bol rhe h chhod dee larki ka chakkar",
  "arre ruk ja, sach abhi pura baaki hai",
  "system ne bola: nahi beta",
  "close button bhi tumse disappointed hai",
];

const signupCopy = {
  hi: {
    langButton: "भाषा बदलें",
    topTitle: "Baddie Samaj - नया खाता पंजीकरण - baddie.gov.in/signup (Beta) - v1.0.0",
    ministry: "इलेक्ट्रॉनिकी एवं सूचना प्रौद्योगिकी मंत्रालय",
    ministrySub: "MINISTRY OF ELECTRONICS & INFORMATION TECHNOLOGY",
    govt: "भारत सरकार (GOVT. OF INDIA)",
    beta: "(v1.0.0 Beta)",
    tagline: "< रिश्ते वही, सोच नई >",
    secure: "भारत का आधिकारिक एवं सुरक्षित डेटिंग प्लेटफॉर्म",
    title: "नया खाता बनाएं",
    welcome: "स्वागत है!",
    welcomeBody: "कृपया अपना पंजीकरण विवरण भरें",
    name: "पूरा नाम",
    namePlaceholder: "अपना नाम दर्ज करें",
    password: "पासवर्ड",
    passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
    age: "आयु",
    city: "शहर",
    cityPlaceholder: "अपना शहर दर्ज करें",
    lookingFor: "मैं खोज रहा/रही हूं",
    vibe: "अपनी वाइब आधिकारिक भाषा में लिखें",
    captchaLabel: "कैप्चा कोड दर्ज करें",
    captchaPlaceholder: "कैप्चा कोड दर्ज करें",
    consent: "मैं सहमत हूं कि मुझे और पॉपअप मिल सकते हैं",
    submit: "▣ पंजीकरण करें",
    preview: "प्रोफाइल प्रीव्यू",
    divider: "या",
    login: "पहले से खाता है? लॉगिन करें",
    home: "होम",
    incomplete: "कृपया सभी आवश्यक जानकारी सही भरें।",
    captchaWrong: "कैप्चा कोड गलत है।",
    consentMissing: "कृपया सहमति बॉक्स टिक करें।",
    faceScanRequired: "चेहरा स्कैन अनिवार्य है। कैमरा अनुमति दें।",
    faceScanTitle: "Mandatory face scan",
    faceScanBody: "खाता खोलने से पहले कैमरा से चेहरा स्कैन करना जरूरी है।",
    faceScanStarting: "कैमरा खोला जा रहा है...",
    faceScanScanning: "चेहरा स्कैन हो रहा है...",
    faceScanComplete: "Face scan approved.",
    faceScanRetry: "कैमरा नहीं चुना गया। कृपया फिर से अनुमति दें।",
    faceScanButton: "Camera allow karke scan karo",
    faceScanAgain: "Dobara camera kholo",
    memeTitle: "Face scan result",
    memeBody: "स्कैन approved. अब अनिवार्य सरकारी meme चलेगा।",
    memeContinue: "Meme ke baad khata kholo",
    memeClose: "baand kro yeee",
    refreshDenied: "कैप्चा रीफ्रेश बजट समाप्त।",
    previewMessage: "प्रोफाइल प्रीव्यू: आप आधिकारिक रूप से सिंगल दिख रहे हैं।",
    success: "पंजीकरण सफल। लॉगिन पेज खोला जा रहा है...",
    passwordRejected: "पासवर्ड में everything नहीं है। समिति ने अस्वीकार कर दिया।",
    passwordPopup: "पासवर्ड में everything होना चाहिए। सच में everything।",
    rules: ["नाम 3 अक्षर से बड़ा", "यूज़रनेम में 3 सेव अक्षर", "पासवर्ड approved", "आयु 18 या उससे अधिक", "शहर कम से कम 2 अक्षर", "वाइब खाली नहीं"],
    options: ["दीर्घकालिक रिश्ता", "अल्पकालिक कन्फ्यूजन", "परिवार-स्वीकृत chaos"],
    updated: "अंतिम अपडेट: 25/05/2024 11:45 AM",
    copyright: "© 2024 Baddie Samaj. सर्वाधिकार सुरक्षित.",
    contact: "संपर्क करें: support@baddiesamaj.gov.in",
    toll: "टोल फ्री: 1800-11-BADDIE (223343)",
  },
  hinglish: {
    langButton: "wapis hindi krdo",
    topTitle: "Baddie Samaj - Naya account registration - baddie.gov.in/signup (Beta) - v1.0.0",
    ministry: "Electronics aur Information Technology Mantralay",
    ministrySub: "Official digital rishta department",
    govt: "Bharat Sarkar (GOVT. OF INDIA)",
    beta: "(v1.0.0 Beta)",
    tagline: "< Rishta same, soch thodi modern >",
    secure: "India ka official aur secure dating platform",
    title: "Naya khata kholo",
    welcome: "Swagat hai!",
    welcomeBody: "Registration details bharo, committee judge karegi",
    name: "Full Name",
    namePlaceholder: "Naam daalo",
    password: "Password",
    passwordPlaceholder: "Password daalo",
    age: "Age",
    city: "City",
    cityPlaceholder: "Shehar daalo",
    lookingFor: "Looking For",
    vibe: "Apni vibe official language me likho",
    captchaLabel: "Captcha code daalo",
    captchaPlaceholder: "Captcha yaha type karo",
    consent: "I agree ki mujhe aur popups mil sakte hain",
    submit: "▣ Khata kholo",
    preview: "Profile preview",
    divider: "ya",
    login: "Already account hai? Login karo",
    home: "Home",
    incomplete: "Profile adhuri hai. Committee ko gossip complete chahiye.",
    captchaWrong: "Captcha galat. PINK bhi nahi likha jaa raha?",
    consentMissing: "Terms tick karo. Bina tick ke pyaar pending hai.",
    faceScanRequired: "Face scan mandatory hai. Camera allow karo.",
    faceScanTitle: "Mandatory face scan",
    faceScanBody: "Khata kholne se pehle camera se face scan karna compulsory hai.",
    faceScanStarting: "Camera khol rahe hain...",
    faceScanScanning: "Face scan chal raha hai...",
    faceScanComplete: "Face scan approved.",
    faceScanRetry: "Camera select nahi hua. Permission do, phir try karo.",
    faceScanButton: "Camera allow karke scan karo",
    faceScanAgain: "Dobara camera kholo",
    memeTitle: "Face scan result",
    memeBody: "Scan approved. Ab mandatory sarkari meme chalega.",
    memeContinue: "Meme ke baad khata kholo",
    memeClose: "baand kro yeee",
    refreshDenied: "Captcha refresh denied. Budget khatam.",
    previewMessage: "Preview: aap certified single lag rahe ho.",
    success: "Khata khul gaya. Login page khul raha hai...",
    passwordRejected: "Password me everything nahi hai. Committee ne reject kar diya.",
    passwordPopup: "Password must contain everything. Literally everything.",
    rules: ["Name 3 letters se bada", "Username me 3 saved letters", "Password approved", "Age 18 ya upar", "City real-ish honi chahiye", "Vibe blank nahi chalegi"],
    options: ["Long term rishta", "Short term confusion", "Family-approved chaos"],
    updated: "Last updated: 25/05/2024 11:45 AM",
    copyright: "© 2024 Baddie Samaj. Sab rights reserved.",
    contact: "Contact: support@baddiesamaj.gov.in",
    toll: "Toll Free: 1800-11-BADDIE (223343)",
  },
};

export default function SignupPage() {
  const router = useRouter();
  const fallIdRef = useRef(0);
  const cameraVideoRef = useRef(null);
  const cameraStreamRef = useRef(null);
  const scanTimerRef = useRef(undefined);
  const pendingSignupRef = useRef(false);
  const [captcha, setCaptcha] = useState("");
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [minuteCode, setMinuteCode] = useState("00");
  const [secondsLeft, setSecondsLeft] = useState(86);
  const [fallingUsernameLetters, setFallingUsernameLetters] = useState([]);
  const [birthday, setBirthday] = useState(birthdayStart);
  const [birthdayMin, setBirthdayMin] = useState(birthdayMinimum);
  const [birthdayMax, setBirthdayMax] = useState(birthdayMaximum);
  const [birthdayGuesses, setBirthdayGuesses] = useState(0);
  const [birthdayWindowStarted, setBirthdayWindowStarted] = useState(false);
  const [birthdaySaved, setBirthdaySaved] = useState(false);
  const [birthdayStamp, setBirthdayStamp] = useState("");
  const [resetDramaStep, setResetDramaStep] = useState(0);
  const [city, setCity] = useState("");
  const [vibe, setVibe] = useState("sanskaari baddie");
  const [lookingFor, setLookingFor] = useState("");
  const [agree, setAgree] = useState(false);
  const [message, setMessage] = useState("");
  const [loadingMessage, setLoadingMessage] = useState("");
  const [popup, setPopup] = useState("");
  const [popupCaptcha, setPopupCaptcha] = useState("");
  const [faceScanOpen, setFaceScanOpen] = useState(false);
  const [faceScanned, setFaceScanned] = useState(false);
  const [faceScanLoading, setFaceScanLoading] = useState(false);
  const [faceScanMessage, setFaceScanMessage] = useState("");
  const [faceScanAttempts, setFaceScanAttempts] = useState(0);
  const [memeOpen, setMemeOpen] = useState(false);
  const [memeDismissAttempts, setMemeDismissAttempts] = useState(0);
  const [memeTaunt, setMemeTaunt] = useState("");
  const [notifications, setNotifications] = useState(["Khata opening system ready. Form doubtful."]);
  const [virusVisible, setVirusVisible] = useState(false);
  const [language, setLanguage] = useState("hi");
  const [captchaModiIndex, setCaptchaModiIndex] = useState(0);
  const t = signupCopy[language];
  const selectedLookingFor = t.options.includes(lookingFor) ? lookingFor : t.options[0];
  const captchaModiImage = modiCaptchaImages[captchaModiIndex];
  const age = getAge(birthday);
  const keptUsername = username.slice(0, usernameLimit);
  const passwordRules = useMemo(() => {
    const qCount = (password.match(/q/gi) || []).length;
    const hasEmoji = /\p{Extended_Pictographic}/u.test(password);

    return [
      { ok: /\d/.test(password), text: language === "hinglish" ? "Must include a number" : "एक नंबर होना चाहिए" },
      { ok: /[a-z]/.test(password), text: language === "hinglish" ? "Must include a lowercase letter" : "एक lowercase letter होना चाहिए" },
      { ok: qCount >= 2, text: language === "hinglish" ? "Must include the letter q at least twice" : "q अक्षर कम से कम दो बार होना चाहिए" },
      { ok: /(\d)\1/.test(password), text: language === "hinglish" ? "Must use the same number twice in a row" : "एक ही नंबर दो बार लगातार होना चाहिए" },
      { ok: password.includes("F"), text: language === "hinglish" ? "Press F to pay respects" : "F दबाकर सम्मान देना अनिवार्य है" },
      { ok: hasEmoji, text: language === "hinglish" ? "Must include emoji" : "एक emoji होना चाहिए" },
      { ok: password.includes(requiredYear), text: language === "hinglish" ? `Must include the current year ${requiredYear}` : `वर्तमान वर्ष ${requiredYear} होना चाहिए` },
      { ok: password.includes(minuteCode), text: language === "hinglish" ? `Must include how many minutes past the hour: ${minuteCode}` : `घंटे के बाद मिनट ${minuteCode} होना चाहिए` },
      { ok: password.length > 0 && password.length < 18, text: language === "hinglish" ? "Must be less than 18 characters long" : "18 अक्षरों से छोटा होना चाहिए" },
      { ok: password.includes("👉"), text: language === "hinglish" ? "Must point right" : "दाईं तरफ इशारा होना चाहिए" },
      { ok: password.includes("β"), text: language === "hinglish" ? "Must contain an ancient Greek numeral: β" : "प्राचीन Greek numeral β होना चाहिए" },
    ];
  }, [language, minuteCode, password]);
  const passwordApproved = passwordRules.every((rule) => rule.ok);

  const rules = useMemo(() => [
    name.trim().length >= 3,
    keptUsername.length >= 3,
    passwordApproved,
    age >= 18,
    city.trim().length >= 2,
    vibe.trim().length > 4,
  ], [age, city, keptUsername, name, passwordApproved, vibe]);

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
    const syncClockRule = () => {
      const now = new Date();
      setMinuteCode(String(now.getMinutes()).padStart(2, "0"));
      setSecondsLeft(59 - now.getSeconds());
    };
    const starter = window.setTimeout(syncClockRule, 0);
    const interval = window.setInterval(syncClockRule, 1000);
    return () => {
      window.clearTimeout(starter);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const popupTimer = window.setInterval(() => {
      setPopupCaptcha("");
      setPopup(signupPopups[Math.floor(Math.random() * signupPopups.length)]);
    }, 18000);

    const notificationTimer = window.setInterval(() => {
      setNotifications((items) => [
        signupNotifications[Math.floor(Math.random() * signupNotifications.length)],
        ...items,
      ].slice(0, 5));
    }, 6500);

    return () => {
      window.clearInterval(popupTimer);
      window.clearInterval(notificationTimer);
    };
  }, []);

  useEffect(() => {
    if (cameraVideoRef.current && cameraStreamRef.current) {
      cameraVideoRef.current.srcObject = cameraStreamRef.current;
    }
  }, [faceScanOpen]);

  useEffect(() => () => {
    stopCamera();
    if (scanTimerRef.current) window.clearTimeout(scanTimerRef.current);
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

  function moveBirthday(direction) {
    if (birthdaySaved) {
      setPopupCaptcha("");
      setPopup(language === "hinglish" ? "Date lock ho chuki hai. Reset ritual complete karo pehle." : "तारीख लॉक हो चुकी है। पहले रीसेट रिचुअल पूरा करें।");
      return;
    }

    setBirthdaySaved(false);
    setBirthdayStamp("");
    setResetDramaStep(0);
    setBirthdayWindowStarted(true);
    const currentTime = birthday.getTime();
    const nextMin = direction > 0 ? addDays(birthday, 1) : birthdayMin;
    const nextMax = direction < 0 ? addDays(birthday, -1) : birthdayMax;

    if (nextMin.getTime() > nextMax.getTime()) {
      setPopupCaptcha("");
      setPopup("Gadheeee sahi se date select kr n");
      setBirthdayGuesses((count) => count + 1);
      return;
    }

    setBirthdayMin(nextMin);
    setBirthdayMax(nextMax);
    setBirthday(randomDateBetween(nextMin, nextMax, currentTime));
    setBirthdayGuesses((count) => count + 1);
  }

  function saveBirthday() {
    setBirthdaySaved(true);
    setBirthdayStamp(`APPROVED-${Math.floor(Math.random() * 9000) + 1000}`);
    setResetDramaStep(0);
    setMessage(language === "hinglish" ? `Birthday saved: ${formatBirthday(birthday)}` : `जन्मदिन सेव हुआ: ${formatBirthday(birthday)}`);
  }

  function resetBirthdayWindow() {
    if (resetDramaStep < 2) {
      const nextStep = resetDramaStep + 1;
      setResetDramaStep(nextStep);
      setMessage(language === "hinglish" ? `Reset needs ${3 - nextStep} more unnecessary approvals.` : `रीसेट के लिए ${3 - nextStep} और अनावश्यक अनुमोदन चाहिए।`);
      return;
    }

    setBirthday(birthdayStart);
    setBirthdayMin(birthdayMinimum);
    setBirthdayMax(birthdayMaximum);
    setBirthdayGuesses(0);
    setBirthdayWindowStarted(false);
    setBirthdaySaved(false);
    setBirthdayStamp("");
    setResetDramaStep(0);
    setMessage(language === "hinglish" ? "Birthday window reset. Guessing drama restarted." : "जन्मदिन सीमा रीसेट। अनुमान ड्रामा फिर शुरू।");
  }

  function handleUsernameChange(nextUsername) {
    if (nextUsername.length > usernameLimit) {
      const newOverflow = nextUsername.slice(usernameLimit);
      const events = newOverflow.split("").map((letter) => {
        fallIdRef.current += 1;
        return {
          id: fallIdRef.current,
          letter,
          drift: (fallIdRef.current % 3 - 1) * 9,
          rotate: fallIdRef.current % 2 === 0 ? -18 : 16,
        };
      });

      setFallingUsernameLetters((letters) => [...letters, ...events].slice(-16));
      window.setTimeout(() => {
        setFallingUsernameLetters((letters) => letters.filter((item) => !events.some((event) => event.id === item.id)));
      }, 1250);
    }

    setUsername(nextUsername.slice(0, usernameLimit));
  }

  function stopCamera() {
    cameraStreamRef.current?.getTracks().forEach((track) => track.stop());
    cameraStreamRef.current = null;
    if (cameraVideoRef.current) {
      cameraVideoRef.current.srcObject = null;
    }
  }

  async function requestFaceScan() {
    setFaceScanOpen(true);
    setFaceScanLoading(true);
    setFaceScanMessage(t.faceScanStarting);
    setFaceScanAttempts((count) => count + 1);

    if (!navigator.mediaDevices?.getUserMedia) {
      setFaceScanLoading(false);
      setFaceScanMessage(language === "hinglish" ? "Browser camera support nahi de raha. Signup ruk gaya." : "ब्राउज़र कैमरा सपोर्ट नहीं दे रहा। पंजीकरण रुका।");
      return;
    }

    try {
      stopCamera();
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      cameraStreamRef.current = stream;
      if (cameraVideoRef.current) {
        cameraVideoRef.current.srcObject = stream;
        await cameraVideoRef.current.play().catch(() => undefined);
      }
      setFaceScanLoading(false);
      setFaceScanMessage(t.faceScanScanning);
      if (scanTimerRef.current) window.clearTimeout(scanTimerRef.current);
      scanTimerRef.current = window.setTimeout(() => {
        setFaceScanned(true);
        setFaceScanMessage(t.faceScanComplete);
        setFaceScanOpen(false);
        stopCamera();
        if (pendingSignupRef.current) {
          setMemeDismissAttempts(0);
          setMemeTaunt("");
          setMemeOpen(true);
        }
      }, 1800);
    } catch {
      stopCamera();
      setFaceScanned(false);
      setFaceScanLoading(false);
      setFaceScanMessage(t.faceScanRetry);
      setMessage(t.faceScanRequired);
    }
  }

  async function submit(event) {
    event.preventDefault();

    if (!rules.every(Boolean)) {
      setMessage(passwordApproved ? t.incomplete : t.passwordRejected);
      setPopupCaptcha("");
      setPopup(passwordApproved ? t.incomplete : t.passwordPopup);
      return;
    }

    if (captcha.toUpperCase() !== captchaCode) {
      setMessage(t.captchaWrong);
      setPopupCaptcha("");
      setPopup(t.captchaWrong);
      return;
    }

    if (!agree) {
      setMessage(t.consentMissing);
      return;
    }

    if (!faceScanned) {
      pendingSignupRef.current = true;
      setMessage(t.faceScanRequired);
      setPopupCaptcha("");
      setFaceScanOpen(true);
      requestFaceScan();
      return;
    }

    await saveSignup();
  }

  async function saveSignup() {
    setMessage(language === "hinglish" ? "MongoDB wali pink file me daal rahe hain..." : "MongoDB वाली गुलाबी फाइल में दर्ज किया जा रहा है...");

    try {
      const response = await fetch(`${apiBaseUrl}/api/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          username: keptUsername,
          password,
          birthday: birthday.toISOString(),
          city,
          vibe,
          lookingFor: selectedLookingFor,
          consentToPopups: agree,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const errorMessage = data.message || (language === "hinglish" ? "Khata opening backend ne nakhre kiye." : "Signup backend ने नखरे किए।");
        setMessage(errorMessage);
        setPopupCaptcha("");
        setPopup(errorMessage);
        return;
      }

      window.localStorage.setItem("baddie-samaj-signup", JSON.stringify(data.user));
      setMessage(data.message || t.success);
      fakeLoad(language === "hinglish" ? "Registration file pink folder me ja rahi hai..." : "पंजीकरण फाइल गुलाबी फोल्डर में जा रही है...", () => router.push("/login"));
    } catch {
      const errorMessage = language === "hinglish"
        ? "Backend nahi chal raha. Pehle backend start karo warna Mongo babu absent hai."
        : "Backend नहीं चल रहा। पहले backend start करें वरना Mongo बाबू absent हैं।";
      setMessage(errorMessage);
      setPopupCaptcha("");
      setPopup(errorMessage);
    }
  }

  function finishMemeAndSignup() {
    setMemeOpen(false);
    setMemeTaunt("");

    if (!pendingSignupRef.current) return;

    pendingSignupRef.current = false;
    saveSignup();
  }

  function tryCloseMeme() {
    const nextAttempts = memeDismissAttempts + 1;
    setMemeDismissAttempts(nextAttempts);

    if (nextAttempts <= 5) {
      setMemeTaunt(memeTaunts[Math.floor(Math.random() * memeTaunts.length)]);
      return;
    }

    finishMemeAndSignup();
  }

  const popupCaptchaPassed = popupCaptcha.toUpperCase() === popupCaptchaCode;

  return (
    <main className={styles.loginPortalPage}>
      {loadingMessage ? (
        <div className={styles.authLoading}>
          <div>
            <b>{loadingMessage}</b>
            <span>99%</span>
            <small>{language === "hinglish" ? "Almost done. Committee not ready." : "लगभग पूरा। समिति तैयार नहीं।"}</small>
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
          <h2>KHATA WARNING</h2>
          <p>{language === "hinglish" ? "Profile data too charming. System unstable." : "प्रोफाइल डेटा बहुत आकर्षक। सिस्टम अस्थिर।"}</p>
          <button onClick={() => fakeLoad("Warning dismiss ho rahi hai...", () => setVirusVisible(false))}>fix now</button>
        </div>
      ) : null}

      {faceScanOpen ? (
        <div className={styles.authPopupModal} role="dialog" aria-modal="true" aria-label={t.faceScanTitle}>
          <div className={styles.faceScanPopup} role="status">
            <b>{t.faceScanTitle}</b>
            <p>{t.faceScanBody}</p>
            <div className={styles.faceScanFrame}>
              <video ref={cameraVideoRef} autoPlay muted playsInline />
              <span>{faceScanLoading ? "99%" : faceScanned ? "OK" : "SCAN"}</span>
            </div>
            <strong>{faceScanMessage || t.faceScanRequired}</strong>
            {faceScanAttempts > 1 && !faceScanned ? (
              <small>{language === "hinglish" ? `Attempts: ${faceScanAttempts}. Committee fir bhi camera maang rahi hai.` : `प्रयास: ${faceScanAttempts}. समिति फिर भी कैमरा मांग रही है।`}</small>
            ) : null}
            <button type="button" disabled={faceScanLoading} onClick={requestFaceScan}>
              {faceScanAttempts > 0 ? t.faceScanAgain : t.faceScanButton}
            </button>
          </div>
        </div>
      ) : null}

      {memeOpen ? (
        <div className={styles.authPopupModal} role="dialog" aria-modal="true" aria-label={t.memeTitle}>
          <div className={styles.memePopup} role="status">
            {memeTaunt ? <strong className={styles.memeTaunt}>{memeTaunt}</strong> : null}
            <b>{t.memeTitle}</b>
            <p>{t.memeBody}</p>
            <video
              src="/videos/meme1.mp4"
              autoPlay
              controls
              loop
              playsInline
            />
            <button type="button" onClick={tryCloseMeme}>
              {t.memeClose}
            </button>
            <button type="button" onClick={finishMemeAndSignup}>
              {t.memeContinue}
            </button>
          </div>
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
          <h2>{t.title}</h2>

          <form className={styles.officialLoginForm} onSubmit={submit}>
            <div className={styles.welcomeRow}>
              <span>▢</span>
              <div>
                <h3>{t.welcome}</h3>
                <p>{t.welcomeBody}</p>
              </div>
            </div>

            <div className={styles.officialDouble}>
              <label>
                {t.name}
                <div className={styles.inputWithIcon}>
                  <span>♡</span>
                  <input value={name} onChange={(event) => setName(event.target.value)} placeholder={t.namePlaceholder} />
                </div>
              </label>

              <label>
                {language === "hinglish" ? "Username" : "यूज़रनेम"}
                <div className={styles.usernameTrashLimiter}>
                  <h3>{language === "hinglish" ? "The best way to limit username size" : "यूज़रनेम साइज सीमित करने का श्रेष्ठ तरीका"}</h3>
                  <div className={styles.usernameDropScene}>
                    <div className={styles.usernameInputStack}>
                      <input
                        value={username}
                        onChange={(event) => handleUsernameChange(event.target.value)}
                        placeholder={language === "hinglish" ? "my new username is" : "मेरा नया यूज़रनेम है"}
                      />
                      <small>{language === "hinglish" ? "Saved part:" : "सेव हिस्सा:"} {keptUsername || "--"}</small>
                    </div>
                    <div className={styles.fallingLetters} aria-hidden="true">
                      {fallingUsernameLetters.map((item, index) => (
                        <span
                          key={item.id}
                          style={{
                            "--fall-delay": `${index * 0.07}s`,
                            "--fall-rotate": `${item.rotate}deg`,
                            "--fall-drift": `${item.drift}px`,
                          }}
                        >
                          {item.letter}
                        </span>
                      ))}
                    </div>
                    <div className={styles.trashCan} aria-hidden="true">
                      <Image src={dustbin} alt="" className={styles.dustbinImage} />
                    </div>
                  </div>
                </div>
              </label>
            </div>

            <section className={styles.passwordEverything}>
              <h3>{language === "hinglish" ? "Your password must contain everything." : "आपके पासवर्ड में सब कुछ होना चाहिए।"}</h3>
              <div className={styles.passwordChallengeBox}>
                <div className={styles.passwordChallengeTop}>
                  <b>newkhata</b>
                  <span>{String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:{String(secondsLeft % 60).padStart(2, "0")}</span>
                </div>
                <ul>
                  {passwordRules.map((rule) => (
                    <li className={rule.ok ? styles.passwordRuleOk : styles.passwordRuleBad} key={rule.text}>
                      <span>{rule.ok ? "✓" : "×"}</span>
                      {rule.text}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <label>
              {t.password}
              <div className={styles.inputWithIcon}>
                <span>●</span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={t.passwordPlaceholder}
                  autoComplete="new-password"
                />
                <button type="button" onClick={() => setShowPassword((value) => !value)}>
                  ◉
                </button>
              </div>
            </label>

            <div className={styles.officialDouble}>

              <label>
                {language === "hinglish" ? "Birthday" : "जन्मदिन"}
                <div className={styles.birthdayGuessBox}>
                  <h3>{language === "hinglish" ? "Is this your birthday?" : "क्या यह आपका जन्मदिन है?"}</h3>
                  <div className={styles.birthdayControls}>
                    <button type="button" disabled={birthdaySaved} onClick={() => moveBirthday(-1)}>
                      {language === "hinglish" ? "Earlier" : "पहले"}
                    </button>
                    <b>{formatBirthday(birthday)}</b>
                    <button type="button" disabled={birthdaySaved} onClick={() => moveBirthday(1)}>
                      {language === "hinglish" ? "Later" : "बाद में"}
                    </button>
                  </div>
                  <p>
                    {birthdayGuesses} {language === "hinglish" ? "Guesses" : "अनुमान"} · {language === "hinglish" ? "Age" : "आयु"} {age}
                  </p>
                  <div className={`${styles.birthdayActionRow} ${birthdaySaved ? styles.birthdaySavedAction : ""}`}>
                    <button type="button" onClick={saveBirthday}>
                      {birthdaySaved ? (language === "hinglish" ? "Stamped!" : "मुहर लगी!") : (language === "hinglish" ? "Save date" : "तारीख सेव करें")}
                    </button>
                    <button type="button" onClick={resetBirthdayWindow}>
                      {resetDramaStep ? `${language === "hinglish" ? "Confirm reset" : "रीसेट पुष्टि"} ${resetDramaStep}/3` : (language === "hinglish" ? "Reset window" : "सीमा रीसेट करें")}
                    </button>
                  </div>
                  {birthdaySaved ? (
                    <em className={styles.birthdayStamp}>
                      {language === "hinglish" ? "Saved, allegedly." : "सेव हुआ, कथित तौर पर।"} {birthdayStamp}
                    </em>
                  ) : null}
                  {birthdayWindowStarted ? (
                    <small>
                      {language === "hinglish" ? "Window" : "सीमा"}: {formatBirthday(birthdayMin)} - {formatBirthday(birthdayMax)}
                    </small>
                  ) : (
                    <small>{language === "hinglish" ? "Click Earlier/Later to set the window." : "सीमा सेट करने के लिए पहले/बाद में क्लिक करें।"}</small>
                  )}
                </div>
              </label>
            </div>

            <div className={styles.officialDouble}>
              <label>
                {t.city}
                <div className={styles.inputWithIcon}>
                  <span>⌂</span>
                  <input value={city} onChange={(event) => setCity(event.target.value)} placeholder={t.cityPlaceholder} />
                </div>
              </label>

              <label>
                {t.lookingFor}
                <div className={styles.inputWithIcon}>
                  <span>♥</span>
                  <select value={selectedLookingFor} onChange={(event) => setLookingFor(event.target.value)}>
                    {t.options.map((option) => <option key={option}>{option}</option>)}
                  </select>
                </div>
              </label>
            </div>

            <label>
              {t.vibe}
              <div className={styles.inputWithIcon}>
                <span>✎</span>
                <input value={vibe} onChange={(event) => setVibe(event.target.value)} />
              </div>
            </label>

            <ul className={styles.officialRuleList}>
              {t.rules.map((rule, index) => (
                <li className={rules[index] ? styles.ruleOk : ""} key={rule}>{rule}</li>
              ))}
            </ul>

            <label>
              {t.captchaLabel}
              <div className={styles.officialCaptchaRow}>
                <input
                  value={captcha}
                  onChange={(event) => setCaptcha(event.target.value)}
                  placeholder={t.captchaPlaceholder}
                />
                <b>{captchaCode}</b>
                <button type="button" onClick={() => setMessage(t.refreshDenied)}>↻</button>
              </div>
            </label>

            <label className={styles.officialConsent}>
              <input type="checkbox" checked={agree} onChange={(event) => setAgree(event.target.checked)} />
              {t.consent}
            </label>

            {message ? <p className={styles.loginMessage}>{message}</p> : null}

            <button className={styles.officialLoginButton} type="submit">
              {t.submit}
            </button>

            <div className={styles.loginDivider}>
              <span />
              <b>{t.divider}</b>
              <span />
            </div>

            <button className={styles.createAccountButton} type="button" onClick={() => setMessage(t.previewMessage)}>
              {t.preview}
            </button>

            <div className={styles.loginDivider}>
              <span />
              <b>{t.divider}</b>
              <span />
            </div>

            <Link href="/login" className={styles.createAccountButton}>{t.login}</Link>
          </form>
        </section>
      </section>

      <footer className={styles.loginFooter}>
        <div>
          <b>भारत सरकार v1.0.0 (Beta)</b>
          <span>🇮🇳</span>
          <Link href="/">{t.home}</Link>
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

function formatBirthday(date) {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(date.getDate() + days);
  return next;
}

function randomDateBetween(minDate, maxDate, avoidTime) {
  const min = minDate.getTime();
  const max = maxDate.getTime();
  if (min >= max) return new Date(min);

  let next = min + Math.floor(Math.random() * (max - min + 1));
  if (next === avoidTime && max - min > 0) {
    next = next + 86400000 <= max ? next + 86400000 : next - 86400000;
  }
  return new Date(next);
}

function getAge(date) {
  const today = new Date(2026, 4, 18);
  let age = today.getFullYear() - date.getFullYear();
  const monthDifference = today.getMonth() - date.getMonth();
  if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < date.getDate())) {
    age -= 1;
  }
  return age;
}
