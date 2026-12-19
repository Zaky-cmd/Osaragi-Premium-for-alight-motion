
# OSARAGI PREM

**Premium Made Simple.**

OSARAGI PREM is a premium, mobile-first web app for activating Alight Motion Premium through a simple and secure two-step verification flow.  
It uses the public Satria Developer API for the activation process.

> This project is an independent interface. "Satria Developer" is the API provider only — not the website brand.

---

## Features

- **Premium dark UI** — modern glassmorphism SaaS-style design
- **Two-step activation flow**
  1. Send a magic link to the user's email
  2. Verify the magic link and confirm premium status
- **Real API integration** (no dummy activation data)
- **Clear status handling** — success is shown only when the API confirms `success === true` and `premium === true`
- **Responsive & mobile-first** — works on Android, iOS, tablet, and desktop
- **Smooth animations** with Framer Motion (respects `prefers-reduced-motion`)
- **Security-conscious UI** — magic links/tokens are not stored in localStorage and sensitive tokens are never displayed

---

## Tech Stack

- [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/)
- [React Router](https://reactrouter.com/)
- Fetch API (native)

---

## API (Satria Developer)

Base URL:
```txt
https://satriam.satriadeveloperz.workers.dev
```

Documentation:
```txt
https://satriam.satriadeveloperz.workers.dev/docs
```

### Endpoints used

#### 1) Send Magic Link (Stage 1)
- **POST** `/api/satriam/send-link`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "email": "target_email@gmail.com"
}
```
- **Success response (example):**
```json
{
  "success": true,
  "email": "target_email@gmail.com",
  "message": "Magic link autentikasi Alight Motion berhasil dikirim ke target_email@gmail.com. Periksa kotak masuk / spam."
}
```

#### 2) Verify Magic Link & Activate Premium (Stage 2)
- **POST** `/api/satriam/verify-link`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "email": "target_email@gmail.com",
  "magicLink": "https://alight-creative.firebaseapp.com/__/auth/action?mode=signIn&oobCode=..."
}
```
- **Success response (example):**
```json
{
  "success": true,
  "message": "Verifikasi berhasil! Akun Alight Motion telah aktif menjadi Premium.",
  "email": "target_email@gmail.com",
  "uid": "...",
  "membershipStatus": "PREMIUM_ACTIVE",
  "planName": "Alight Motion Pro / Member",
  "orderId": "satriam-c635099382bb",
  "validUntil": "2027-03-30T...",
  "features": [],
  "idToken": "eyJhbG...",
  "premium": true
}
```

### Integration notes
- The app checks **both** `success === true` and `premium === true` before showing the premium success screen.
- The `idToken` returned by the API is **never displayed** in the UI.
- Magic links are **not stored** in `localStorage`.

---

## Project Structure

```txt
osaragi-prem/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── Footer.jsx
│   │   ├── GlassCard.jsx
│   │   ├── Input.jsx
│   │   ├── Loading.jsx
│   │   ├── Navbar.jsx
│   │   ├── StepIndicator.jsx
│   │   └── Toast.jsx
│   ├── hooks/
│   │   └── useReducedMotionPref.js
│   ├── pages/
│   │   ├── Activation.jsx
│   │   ├── Home.jsx
│   │   └── Success.jsx
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   │   └── format.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

---

## Getting Started

### 1) Install dependencies
```bash
npm install
```

### 2) Configure environment (optional)
Copy the example env file:
```bash
cp .env.example .env
```

`.env`:
```env
VITE_API_BASE_URL=https://satriam.satriadeveloperz.workers.dev
```

### 3) Run the development server
```bash
npm run dev
```

The app will be available at the local Vite URL (usually `http://localhost:5173`).

### 4) Build for production
```bash
npm run build
```

### 5) Preview the production build
```bash
npm run preview
```

---

## Deployment (Vercel)

This project is ready to deploy on Vercel.

1. Push the repository to GitHub
2. Import the project in Vercel
3. Set the environment variable (optional, defaults are already set in code):
   - `VITE_API_BASE_URL=https://satriam.satriadeveloperz.workers.dev`
4. Deploy

A `vercel.json` rewrite is included so React Router routes work on refresh/direct access.

---

## Security & Privacy Notes

- Magic links are **not** saved to `localStorage`.
- Sensitive tokens (like `idToken`) are **not** displayed to the user.
- The app does not log magic links or tokens to the console.
- Activation success is based on the actual API response (`success` + `premium`), not just HTTP 200.
- Use only accounts you own or have permission to activate.

---

## Manual Test Checklist

- [ ] Invalid email shows validation error
- [ ] Empty fields show validation errors
- [ ] Send Magic Link calls the real API and shows success/error feedback
- [ ] Verify with invalid/expired link shows a clear error
- [ ] Successful verification with `premium === true` shows the Success page
- [ ] Verification response with `premium !== true` does **not** claim premium is active
- [ ] Mobile layout has no horizontal overflow
- [ ] Buttons and forms are usable on small screens

---

## License

This project is provided as-is for the OSARAGI PREM activation interface.
=======
# Osaragi-Premium-for-alight-motion
>>>>>>> 5f3596642aa5cd2f6115e3f37ec5aa67d33bc7fd
