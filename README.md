# HHY Group Website — Full Setup Guide

## Step 1 — Install dependencies

```bash
npm install react-router-dom
```

## Step 2 — Copy all files into your project

```
my-website/
├── tailwind.config.js
└── src/
    ├── main.jsx
    ├── App.jsx                        ← Updated
    ├── index.css
    ├── context/
    │   └── NewsletterContext.jsx      ← NEW
    ├── pages/
    │   ├── HomePage.jsx               ← NEW
    │   ├── ContactPage.jsx            ← NEW
    │   └── admin/
    │       ├── AdminLogin.jsx         ← NEW
    │       └── AdminDashboard.jsx     ← NEW
    └── components/
        ├── Navbar.jsx                 ← Updated
        ├── Hero.jsx
        ├── PartnersBar.jsx
        ├── Stats.jsx
        ├── VisionMission.jsx
        ├── Team.jsx
        ├── Brands.jsx
        ├── NewsletterSection.jsx      ← NEW
        ├── Footer.jsx
        └── admin/
            ├── Sidebar.jsx            ← NEW
            ├── DashboardOverview.jsx  ← NEW
            ├── PostEditor.jsx         ← NEW
            └── PostList.jsx           ← NEW
```

## Routes

| URL            | Page            |
|----------------|-----------------|
| /              | Homepage        |
| /contact       | Contact Page    |
| /admin/login   | Admin Login     |
| /admin         | Admin Dashboard |

## Admin credentials (mock — change when ready for production)

Username: admin
Password: hhy2025

Posts are saved to localStorage — they persist between page refreshes.

## Step 3 — Run

```bash
npm run dev
```

Open: http://localhost:5173
