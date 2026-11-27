# 🌹 Birthday Surprise Website for Jayesh

A luxury cinematic romantic birthday website built with React + Vite + Tailwind CSS v4 + Framer Motion.

---

## 🚀 Live Server

Local URL: **http://localhost:5174/**

---

## 🎵 5 Songs & 5 Pages Mapping

Aapke 5 songs `src/assets/` aur `public/music/` dono folders mein set kar diye gaye hain. Har page ke liye ek 30-sec song assigned hai jo continuously loop hokar pura page cover karta hai:

| # | Page | Route | Song Name | File |
|---|------|-------|-----------|------|
| 1 | **Opening** | `/` | **Mann Jogiya** | `song1_mann_jogiya.mp3` |
| 2 | **Memories** | `/memories` | **Phir Kabhi** | `song2_phir_kabhi.mp3` |
| 3 | **Why I Love You** | `/reasons` | **Unki Tareef Mein Kahein Kya** | `song5_unki_tareef.mp3` |
| 4 | **Love Letter** | `/letter` | **Preet Re** | `song3_preet_re.mp3` |
| 5 | **Birthday Finale** | `/birthday` | **Tum Ho Toh Saiyaara** | `song4_tum_ho_toh_saiyaara.mp3` |

Song change karne ya rename karne ke liye: [`src/data/songs.js`](src/data/songs.js) edit karein.

---

## 📸 Photos

- Dummy images `public/images/photo1.jpg` se `photo9.jpg` tak save hain.
- Apni photos add karne ke liye:
  1. `public/images/` mein apni photos daal dein.
  2. [`src/data/memories.js`](src/data/memories.js) mein paths aur captions update karein.

---

## 💌 Content Customization

- **Love Letter:** [`src/pages/LoveLetter.jsx`](src/pages/LoveLetter.jsx) (`LETTER_CONTENT`)
- **Birthday Message:** [`src/pages/Birthday.jsx`](src/pages/Birthday.jsx) (`BIRTHDAY_MESSAGE`)
- **Reasons List:** [`src/pages/Reasons.jsx`](src/pages/Reasons.jsx) (`REASONS`)

---

## 📁 5-Page Project Structure

```
src/
  assets/              <- Aapke 5 audio files yahan bhi hain
  components/
    Navbar.jsx         <- 5 Pages ke liye compact & responsive navbar
    MusicPlayer.jsx    <- Persistent music player (bottom-right)
    PageTransition.jsx <- Cinematic page transitions
    RosePetals.jsx     <- Floating rose petals aur golden dust
    PhotoCard.jsx      <- Polaroid cards + Fullscreen Lightbox
    Envelope.jsx       <- Animated envelope with wax seal
  pages/
    Opening.jsx        <- Page 1: Grand Opening
    Memories.jsx       <- Page 2: Photo Gallery (Directly links to Reasons)
    Reasons.jsx        <- Page 3: Why I Love You
    LoveLetter.jsx     <- Page 4: Handwritten Typewriter Letter
    Birthday.jsx       <- Page 5: Birthday Cake & Celebration Finale
  data/
    memories.js        <- Photos config
    songs.js           <- 5 songs config
  hooks/
    useMusic.js        <- Centralized music manager

public/
  music/               <- 5 audio files served to browser
  images/              <- Photo gallery images
```
