# MediCare — Patient & Admin Portal (Next.js + TypeScript)

A full appointment-booking frontend wired to your existing backend
(`http://localhost:4000`). Built with Next.js App Router, TypeScript,
Redux Toolkit, Axios, and React-Toastify.

## 1. Install

```bash
cd frontend
npm install
```

## 2. Configure the API base URL

```bash
cp .env.local.example .env.local
```

`.env.local` already points at `http://localhost:4000`. Change
`NEXT_PUBLIC_API_BASE_URL` if your backend runs elsewhere.

## 3. Run

```bash
npm run dev
```

Open http://localhost:3000 — it will redirect to `/login` automatically.

## What's wired up

- **Auth flow**: Register → OTP verification → Login → Dashboard,
  all calling your real endpoints (`auth/register`, `auth/verify_otp`,
  `auth/login`), with `react-toastify` on every step.
- **Password reset**: `auth/resetlink` → email link → `reset-password/:id/:token`.
- **User dashboard**: overview, doctor search & booking (`user/doctor/list`,
  `user/slot/list`, `doctor/appointment`), appointment history
  (`user/history`), and a nearby diagnostics map (`diagnostic/nearby`).
- **Admin panel** (`/admin/dashboard`): departments CRUD, doctor
  management, and appointment accept/cancel
  (`admin/doctor/appointment/:id`, `.../cancelld/:id`).
- **Axios instance** (`src/global/api/axiosInstance.ts`) auto-attaches the
  bearer token and silently retries once via `refresh-token` on a 401.
- **Redux slices**: `auth`, `doctor`, `appointment`, `department`, `admin` —
  all typed, all under `src/redux/slices`.
- **5px border radius** is set globally through the Tailwind config
  (`tailwind.config.ts` → `borderRadius`).

## Map note

The brief asked for Google Maps centered on Kolkata. Since no Google Maps
API key was provided, the nearby-diagnostics screen uses **Leaflet +
OpenStreetMap** instead — it needs no API key and defaults to Kolkata
(22.5726° N, 88.3639° E) whenever the browser's geolocation is unavailable
or denied. If you'd rather use Google Maps, swap
`src/components/dashboard/NearbyMap.tsx` for `@react-google-maps/api` and
add `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` to `.env.local`.

## Folder map

```
src/
  app/                 routes (login, register, verify-otp, dashboard, admin/dashboard...)
  components/
    ui/                Button, Input, Card, Modal, Loader, Badge
    layout/             Sidebar, Topbar, ToastProvider
    auth/               AuthShell (split-screen auth layout)
    dashboard/          DoctorCard, BookingModal, NearbyMap, AppointmentRow
    admin/              AdminSidebar, DepartmentFormModal, DoctorEditModal
  redux/                store, typed hooks, slices/
  global/api/           axiosInstance.ts, endpoints.ts
  hooks/                useAuth, useGeolocation, useDebounce, useClickOutside
  types/                shared TypeScript interfaces
  utils/                tokenStorage.ts
```

## Backend response shape

Every thunk reads `response.data.data` first and falls back to
`response.data` directly, so it works whether your controllers wrap
payloads in `{ data: ... }` or return them at the top level. If a field
name differs (e.g. your login endpoint returns `token` instead of
`accessToken`), update the corresponding thunk in
`src/redux/slices/authSlice.ts`.
