import "dotenv/config";
import bcrypt from "bcryptjs";
import express from "express";
import mongoose from "mongoose";

const app = express();
const port = process.env.PORT || 4000;
const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/baddieSamaj";
const requiredPasswordYear = "2026";
let mongoRetryTimer;

app.use(express.json());

app.use((request, response, next) => {
  const requestOrigin = request.headers.origin || "*";

  response.setHeader("Access-Control-Allow-Origin", requestOrigin);
  response.setHeader("Access-Control-Allow-Credentials", "true");
  response.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (request.method === "OPTIONS") {
    response.sendStatus(204);
    return;
  }

  next();
});

const signupSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 80,
    },
    username: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      minlength: 3,
      maxlength: 14,
      unique: true,
      match: /^[a-z0-9_.-]+$/i,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    rndid: {
      type: String,
      required: true,
      select: false,
    },
    randid: {
      type: String,
      required: true,
      unique: true,
      default: () => `BS-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`.toUpperCase(),
    },
    birthday: {
      type: Date,
      required: true,
    },
    age: {
      type: Number,
      required: true,
      min: 18,
      max: 82,
    },
    city: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    vibe: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
      maxlength: 240,
    },
    lookingFor: {
      type: String,
      trim: true,
      maxlength: 80,
      default: "official chaos",
    },
    consentToPopups: {
      type: Boolean,
      required: true,
      validate: {
        validator: Boolean,
        message: "Consent is required because this portal runs on drama.",
      },
    },
  },
  { timestamps: true }
);

const Signup = mongoose.models.Signup || mongoose.model("Signup", signupSchema);

function getDatabaseStatus() {
  const states = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };

  return states[mongoose.connection.readyState] || "unknown";
}

async function connectMongo() {
  if (mongoose.connection.readyState === 1 || mongoose.connection.readyState === 2) return;

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 3500,
    });
    console.log("MongoDB connected. Pink files are ready.");
  } catch (error) {
    console.error(`MongoDB unavailable at ${mongoUri}. Start MongoDB or set MONGO_URI. Retrying in 5s.`);
    console.error(error.message);
    windowlessRetryMongo();
  }
}

function windowlessRetryMongo() {
  if (mongoRetryTimer) return;

  mongoRetryTimer = setTimeout(() => {
    mongoRetryTimer = undefined;
    connectMongo();
  }, 5000);
}

mongoose.connection.on("disconnected", () => {
  windowlessRetryMongo();
});

function calculateAge(birthday) {
  const today = new Date(2026, 4, 18);
  let age = today.getFullYear() - birthday.getFullYear();
  const monthDifference = today.getMonth() - birthday.getMonth();
  if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthday.getDate())) {
    age -= 1;
  }
  return age;
}

function getPasswordProblems(password) {
  const now = new Date();
  const minuteCode = String(now.getMinutes()).padStart(2, "0");
  const previousMinuteCode = String((now.getMinutes() + 59) % 60).padStart(2, "0");
  const qCount = (password.match(/q/gi) || []).length;
  const hasEmoji = /\p{Extended_Pictographic}/u.test(password);

  return [
    [/\d/.test(password), "Must include a number"],
    [/[a-z]/.test(password), "Must include a lowercase letter"],
    [qCount >= 2, "Must include the letter q at least twice"],
    [/(\d)\1/.test(password), "Must use the same number twice in a row"],
    [password.includes("F"), "Press F to pay respects"],
    [hasEmoji, "Must include emoji"],
    [password.includes(requiredPasswordYear), `Must include the current year ${requiredPasswordYear}`],
    [password.includes(minuteCode) || password.includes(previousMinuteCode), `Must include how many minutes past the hour: ${minuteCode}`],
    [password.length > 0 && password.length < 18, "Must be less than 18 characters long"],
    [password.includes("👉"), "Must point right"],
    [password.includes("β"), "Must contain an ancient Greek numeral: β"],
  ]
    .filter(([ok]) => !ok)
    .map(([, text]) => text);
}

app.get("/api/health", (_request, response) => {
  response.json({
    ok: true,
    database: getDatabaseStatus(),
    service: "baddie-samaj-backend",
  });
});

app.post("/api/signup", async (request, response) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      response.status(503).json({
        message: "MongoDB nahi chal raha. Pehle database start karo, phir khata khulega.",
        database: getDatabaseStatus(),
      });
      return;
    }

    const { name, username, password, birthday, city, vibe, lookingFor, consentToPopups } = request.body;
    const parsedBirthday = new Date(birthday);

    if (typeof password !== "string") {
      response.status(400).json({ message: "Password required hai." });
      return;
    }

    const passwordProblems = getPasswordProblems(password);
    if (passwordProblems.length > 0) {
      response.status(400).json({ message: `Password me everything nahi hai: ${passwordProblems.join(". ")}` });
      return;
    }

    if (Number.isNaN(parsedBirthday.getTime())) {
      response.status(400).json({ message: "Birthday invalid hai. Committee ne calendar phaad diya." });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const signup = await Signup.create({
      name,
      username,
      passwordHash,
      rndid: password,
      birthday: parsedBirthday,
      age: calculateAge(parsedBirthday),
      city,
      vibe,
      lookingFor,
      consentToPopups,
    });

    response.status(201).json({
      message: "Signup saved in MongoDB. Pink file officially registered.",
      user: {
        id: signup._id,
        randid: signup.randid,
        name: signup.name,
        username: signup.username,
        age: signup.age,
        city: signup.city,
        vibe: signup.vibe,
        lookingFor: signup.lookingFor,
      },
    });
  } catch (error) {
    if (error?.code === 11000) {
      response.status(409).json({ message: "Username already taken. Dustbin bhi reject kar raha hai." });
      return;
    }

    if (error?.name === "ValidationError") {
      response.status(400).json({
        message: Object.values(error.errors).map((item) => item.message).join(" "),
      });
      return;
    }

    console.error(error);
    response.status(500).json({ message: "Signup failed. Mongo babu ne file gira di." });
  }
});

app.post("/api/login", async (request, response) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      response.status(503).json({
        message: "MongoDB nahi chal raha. Login file abhi locked hai.",
        database: getDatabaseStatus(),
      });
      return;
    }

    const { username, userId, password } = request.body;
    const normalizedUsername = typeof username === "string"
      ? username.trim().toLowerCase()
      : typeof userId === "string"
        ? userId.trim().toLowerCase()
        : "";

    if (!normalizedUsername || typeof password !== "string" || !password.trim()) {
      response.status(400).json({ message: "Username aur password dono daalo." });
      return;
    }

    const signup = await Signup.findOne({ username: normalizedUsername }).select("+passwordHash");

    if (!signup) {
      response.status(401).json({ message: "User nahi mila. Pehle khata kholo." });
      return;
    }

    const passwordMatches = await bcrypt.compare(password, signup.passwordHash);

    if (!passwordMatches) {
      response.status(401).json({ message: "Password galat hai. Committee ne entry reject kar di." });
      return;
    }

    response.cookie("baddie_session", signup.randid, {
      httpOnly: true,
      sameSite: "none",
      secure: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    response.json({
      message: "Login successful. Portal khul raha hai...",
      user: {
        id: signup._id,
        randid: signup.randid,
        name: signup.name,
        username: signup.username,
        age: signup.age,
        city: signup.city,
        vibe: signup.vibe,
        lookingFor: signup.lookingFor,
      },
    });
  } catch (error) {
    console.error(error);
    response.status(500).json({ message: "Login failed. File clerk gir gaya." });
  }
});

app.listen(port, () => {
  console.log(`Baddie Samaj backend running on http://localhost:${port}`);
  connectMongo();
});
