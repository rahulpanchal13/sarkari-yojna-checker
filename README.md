# Sarkari Yojna, Documents & Eligibility Checker

A fast, mobile-first, multilingual (**ગુજરાતી • हिन्दी • English**) web application that helps Indian citizens discover which Central & State Government schemes they are eligible for, what documents are needed, upcoming deadlines, and where to apply.

## Key Features
- **Regional Language Support**: Instant switching between **Gujarati (ગુજરાતી)**, **Hindi (हिन्दी)**, and **English**.
- **Smart Eligibility Calculator**: Filter schemes by Age, Annual Family Income, Social Category (General / OBC-SEBC / SC / ST / EWS), Gender, State, Occupation (Student, Farmer/Khedut, Business/MSME, Senior Citizen, Worker, Homemaker), and BPL/Divyang status.
- **Interactive Document Checklist**: Per-scheme and Master Document Readiness checklists saved in `localStorage`, including guidance on where to obtain each document.
- **Last Date Alerts**: Highlights urgent & closing-soon application windows.
- **Where & How to Apply**: Direct official portal links (`pmkisan.gov.in`, `ikhedut.gujarat.gov.in`, `digitalgujarat.gov.in`, `mysy.guj.nic.in`, `scholarships.gov.in`, `jansamarth.in`, `pmaymis.gov.in`, etc.), offline help centers, and step-by-step instructions.

## Tech Stack
- **Next.js 16** (App Router, Static Export `output: 'export'`)
- **TypeScript** & **Tailwind CSS**
- **Lucide React** icons & `next/font/google` (`Plus Jakarta Sans`, `Noto Sans Gujarati`, `Noto Sans Devanagari`)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
