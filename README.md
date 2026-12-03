# 🌟 Alor Disha Social Welfare Foundation (আলোর দিশা সমাজ কল্যাণ ফাউন্ডেশন)

A modern, professional, responsive, and bilingual (English + Bangla) web application designed for social work foundations, NGOs, and voluntary organizations.

---

## 📋 Features Overview

- **🌐 100% Bilingual Support (English & বাংলা):** Instant language switching in the navbar with typography powered by *Hind Siliguri* & *Inter*.
- **🎨 Brand Identity:** Deep Emerald Green (`#087F5B`), Soft Green (`#D8F3DC`), Warm Orange (`#F4A261`), and clean card designs with soft shadows.
- **🩸 Emergency Blood Donor Network:**
  - Fast search by Blood Group (A+, A-, B+, B-, AB+, AB-, O+, O-), District, and Upazila.
  - **Privacy First:** Donor contact numbers are protected against spam with verification dialogs.
  - Interactive Donor Registration with eligibility and consent checks.
- **📁 Projects & Transparent Donation System:**
  - Ongoing, Upcoming, and Completed social welfare project showcases with live progress bars.
  - Manual mobile financial services (bKash Merchant, Nagad, DBBL Rocket) and Bank Account details with 1-click number copying.
  - Donor contribution reporting form (TrxID slip submission) with admin review.
- **👥 Foundation Members & Leadership:**
  - Executive committee, advisors, coordinators, and volunteer cards with bios.
  - Interactive "Join as a Volunteer" application modal.
- **🔒 Private Admin Portal:**
  - Protected admin login (`admin@alordisha.org` / `admin123`).
  - Full CRUD control over Projects, Blood Donors, Foundation Members, and Donation Slips.
  - Live Website Settings manager for Foundation name, hotline, emergency numbers, and bKash/Nagad accounts.
- **💾 Dual Storage Architecture:**
  - Runs out of the box with persistent local storage.
  - Ready for cloud Supabase database with provided SQL schema and RLS policies.

---

## 🚀 Quick Setup & Installation

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/your-username/social-welfare-foundation.git
cd social-welfare-foundation
npm install
```

### 2. Run Locally in Development Mode

```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

---

## 🗄️ Supabase Database & Authentication Setup

A complete SQL migration script with Row Level Security (RLS) is located at:
`supabase/migrations/001_initial_schema.sql`

### How to Apply to your Supabase Project:
1. Create a free project at [supabase.com](https://supabase.com).
2. Go to **SQL Editor** in your Supabase Dashboard.
3. Copy the contents of `supabase/migrations/001_initial_schema.sql` and run the script.
4. Copy your **Project URL** and **anon public key** from `Settings -> API`.
5. Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL="https://your-project-id.supabase.co"
   VITE_SUPABASE_ANON_KEY="your-anon-public-key"
   ```

---

## ☁️ Deploying to Vercel via GitHub

1. Push this project to your GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Social Welfare Foundation website"
   git remote add origin https://github.com/your-username/social-welfare-foundation.git
   git push -u origin main
   ```
2. Open [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Select your GitHub repository.
4. Framework Preset: **Vite** (Build command: `npm run build`, Output directory: `dist`).
5. (Optional) In **Environment Variables**, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Click **Deploy**! Your website will be live worldwide with SSL.

---

## 🔧 Easy Customization (Vibe Coding Guide)

- **Change Foundation Name, Hotline or Contacts:**
  Edit `/src/config/site.ts` or change them live via the **Admin Portal -> Settings tab**.
- **Change bKash / Nagad / Bank Numbers:**
  Edit `/src/config/donation.ts` or change them live via the Admin Portal.
- **Change Navigation Items:**
  Edit `/src/config/navigation.ts`.
- **Add / Edit Translations:**
  Edit `/src/lib/translations.ts`.

---

## 🔐 Admin Authentication Configuration

Admin login credentials are verified strictly on the server via `/api/admin/login` using hashed credential verification (no separate `.env` file is required). You can optionally override credentials with `ADMIN_EMAIL` and `ADMIN_PASSWORD` environment variables if desired.

