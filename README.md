## Live Demo
- 🌐 https://theislam.us


# Islamic Knowledge Platform — Client

Frontend application for a multilingual Islamic knowledge platform featuring Qur’an browsing, prayer tools, semantic search interfaces, and AI-assisted Islamic question answering.

---

# Features

- Multilingual support (35+ languages)
- Responsive modern UI
- Qur’an browsing and Surah navigation
- Ayah translations
- Prayer times and next prayer countdown
- Qibla direction support
- Islamic mentions/categories system
- Hadith exploration interface
- AI Assistant interface
- Semantic search experience
- Admin dashboard UI
- YouTube-based learning section
- Search filters and interactive navigation

---

# Tech Stack

- React.js
- Tailwind CSS
- React Router
- JavaScript (ES6+)
- REST API Integration

---

# Project Structure

```bash
src/
 ├── components/
 ├── pages/
 ├── hooks/
 ├── services/
 ├── context/
 ├── utils/
 └── assets/
```

---

# Main Sections

## Overview

Displays:
- News headlines
- Qibla direction
- Animated next prayer countdown
- Common Islamic mentions

---

## Explore

Semantic search interface for Islamic content.

Includes:
- Search filters
- Search bar
- Dynamic result viewer
- Hadith exploration experience

Powered by backend RAG APIs.

---

## Prayers

Displays:
- Daily prayer schedule
- Current and next prayer
- Live countdown timer
- Qibla direction

---

## Mentions

Category-based Islamic mentions system.

Features:
- Category navigation
- Dynamic content rendering
- Translation support

---

## Quran

Features:
- Surah index
- Search functionality
- Verse display
- Original Arabic text
- Translated text
- Verse explaination

---

## Dashboard

Admin dashboard displaying:
- Traffic sources
- Most visited sections
- Top visited section
- Last day,week visits

---

## Learn

Educational section containing:
- Quran learning resources
- Arabic learning resources
- Styled YouTube previews

---

## Articles

Static Islamic articles section.

---

## AI Assistant

Frontend interface for AI-powered Islamic question answering.

Connected to backend RAG pipeline.

---

# Installation

```bash
git clone <repository_url>
npm install
```

---

# Run Development Server

```bash
npm run dev
```

---

# Build Production Version

```bash
npm run build
```

---

# API Communication

The frontend communicates with backend services using REST APIs.

Main responsibilities:
- Fetch prayer times
- Retrieve semantic search results
- Send AI assistant requests
- Load Quran explaination/Hadith
  content
- Handle analytics requests

---

# Responsive Design

The application is optimized for:
- Mobile devices
- Tablets
- Desktop screens

---

# Future Improvements

- User authentication system
- Bookmarking system
- Offline support
- Audio Quran playback
- AI conversation history
- Performance optimization
