# Studeo — Student Task & Study Companion

[![Live Demo](https://img.shields.io/badge/Live%20Demo-studeo--study.vercel.app-6366f1?style=flat-square&logo=vercel&logoColor=white)](https://studeo-study.vercel.app)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](#tech-stack)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](#tech-stack)
[![JavaScript](https://img.shields.io/badge/Vanilla%20JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](#tech-stack)

**A clean, modern student task manager for organizing assignments, deadlines, and study routines by subject.**

**[Open Live App →](https://studeo-study.vercel.app)**

---

## Features

- **Subject-Based Organization**: Group tasks under color-coded subjects (pre-seeded with *Mathematics*, *Science*, and *History*, plus custom subject creation with a 6-color palette).
- **Smart Views & Deadline Sorting**: Switch between **All Tasks**, **Upcoming** (incomplete tasks due today or later), or individual subjects—automatically sorted by completion status and earliest deadline.
- **Live Search & Progress Stats**: Instant filtering across task titles and descriptions alongside real-time **Total Tasks**, **Completed**, and **Subjects** counters.
- **Light & Dark Mode**: Smooth theme toggle persisted across sessions.
- **Custom Wallpapers**: Choose from 3 built-in wallpapers (`wallpaper.png`, `wallpaper-minimal.png`, `wallpaper-night.png`) or upload your own custom background image.
- **Zero-Backend Local Persistence**: Tasks, subjects, theme, and wallpaper preferences are saved automatically in `localStorage`.

---

## Project Structure

```text
studeo-study/
├── index.html             # Application layout, task & subject modals
├── style.css              # Light/dark themes, glassmorphism cards & responsive layout
├── script.js              # Task/subject state, filtering, search & localStorage persistence
├── server.ps1             # Optional Windows PowerShell local static server (port 8000)
├── wallpaper.png          # Default workspace wallpaper
├── wallpaper-minimal.png  # Minimal workspace wallpaper
└── wallpaper-night.png    # Night workspace wallpaper
```

---

## Tech Stack

- **Frontend**: Semantic HTML5, CSS3 (Outfit font, Font Awesome 6 icons), Vanilla JavaScript (ES6+)
- **Storage**: Browser `localStorage`
- **Hosting**: Static deployment on [Vercel](https://studeo-study.vercel.app)

---

## Run Locally

### Option 1: Any Static Server (Cross-Platform)

```bash
git clone https://github.com/raxcodder07/studeo-study.git
cd studeo-study
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

### Option 2: PowerShell Server (Windows)

Update `$localPath` in `server.ps1` if needed, then run:

```powershell
powershell -ExecutionPolicy Bypass -File .\server.ps1
```
