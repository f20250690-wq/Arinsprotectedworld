# 🔥 Firebase Setup Guide — Our Little World 💕

Complete this once (takes ~5 minutes) and your website will have real authentication,
real-time sync across both your devices, and cloud photo storage — all for FREE.

---

## STEP 1 — Create a Firebase Project

1. Go to **https://console.firebase.google.com**
2. Click **"Add project"**
3. Name it: `our-little-world` (or anything you like)
4. Disable Google Analytics (not needed) → click **"Create project"**
5. Wait ~30 seconds, then click **"Continue"**

---

## STEP 2 — Enable Authentication

1. In the left sidebar, click **"Build" → "Authentication"**
2. Click **"Get started"**
3. Under **"Sign-in method"**, click **"Email/Password"**
4. Toggle **"Email/Password"** to **Enabled**
5. Click **"Save"**

---

## STEP 3 — Create Firestore Database

1. In the left sidebar, click **"Build" → "Firestore Database"**
2. Click **"Create database"**
3. Choose **"Start in test mode"** (you'll secure it in Step 6)
4. Select a location close to you (e.g. `asia-south1` for India)
5. Click **"Enable"**

---

## STEP 4 — Enable Firebase Storage (for photos)

1. In the left sidebar, click **"Build" → "Storage"**
2. Click **"Get started"**
3. Choose **"Start in test mode"**
4. Click **"Next"** → **"Done"**

---

## STEP 5 — Get Your Config Keys

1. In the left sidebar, click the **gear icon ⚙️** → **"Project settings"**
2. Scroll down to **"Your apps"**
3. Click **"</>"** (Web app icon)
4. Register app name: `our-little-world-web` → click **"Register app"**
5. You'll see a `firebaseConfig` object like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

6. **Copy this entire object**

---

## STEP 6 — Paste Config into BOTH HTML Files

Open **`index.html`** and find this section (around line 120):

```javascript
const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_PROJECT_ID.firebaseapp.com",
  ...
};
```

Replace it with your real config values. Then do the **same** in **`app.html`**.

> ⚠️  You must paste it in BOTH files. They each have one `firebaseConfig` block.

---

## STEP 7 — Set Firestore Security Rules

Go to **Firestore → Rules** tab and replace the rules with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Users can only read/write their own profile
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // Only authenticated users can access couple data
    match /couple/{coupleId}/{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

Click **"Publish"**.

---

## STEP 8 — Set Storage Security Rules

Go to **Storage → Rules** tab and replace with:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /couple/{coupleId}/{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

Click **"Publish"**.

---

## STEP 9 — Deploy & Use

### Option A — Local testing (simplest)
Run a local server in the project folder:
```bash
# If you have Python:
python -m http.server 8080

# Or install: npm install -g live-server
live-server
```
Open `http://localhost:8080` in your browser.

### Option B — Host online FREE with Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting     # choose your project, set public dir to "."
firebase deploy
```
You'll get a URL like `https://your-project.web.app` — share it with your partner!

### Option C — Host on Netlify (easiest)
1. Go to https://netlify.com → Sign up free
2. Drag your project folder onto the Netlify dashboard
3. Done! You get a live URL instantly.

---

## HOW TO USE 💕

1. **Him** opens the website → clicks "Create Account" → selects "Him 💙" → signs up
2. **Her** opens the website on her device → clicks "Create Account" → selects "Her 💗" → signs up
3. Both sign in → all tasks, notes, and photos sync **in real-time** between both devices!

### Features:
- ✅ **Tasks** — Add plans for tomorrow with time + LOW/MED/HIGH priority
- 💌 **Love Notes** — Post messages to each other, they appear instantly
- 📸 **Photo Wall** — Upload photos, stored in the cloud, visible to both
- 📹 **Video Date** — Save a Google Meet link, join together with one click
- 💞 **Anniversary counter** — Set your date, see days together
- 🔐 **Auth** — Email + password login, password reset by email

---

## TROUBLESHOOTING

| Problem | Fix |
|---------|-----|
| "Firebase not configured" message | You haven't pasted the config yet (Step 6) |
| Login fails immediately | Check apiKey is correct, no extra spaces |
| Photos don't upload | Make sure Storage is enabled (Step 4) |
| Changes don't sync | Check Firestore rules are published (Step 7) |
| Auth error on sign up | Make sure Email/Password is enabled (Step 2) |

---

## FREE TIER LIMITS (more than enough for 2 people)

| Feature | Free Limit |
|---------|------------|
| Authentication | 10,000 sign-ins/month |
| Firestore reads | 50,000/day |
| Firestore writes | 20,000/day |
| Storage | 5 GB |
| Hosting bandwidth | 10 GB/month |

---

Made with 💕 — just for the two of you.
