# Lover App - Anniversary Website

A romantic anniversary landing page built with React and Vite, focused on a soft pink aesthetic, gentle motion, and intimate storytelling.

## Project Overview

This project is a personal celebration page designed for a birthday and love story. It uses a warm palette of soft pink backgrounds, white cards, and maroon accent tones, with animated hearts, a relationship timer, a letter popup, and a photo gallery.

### Design Philosophy
- **Romantic**: Soft pastel backgrounds and delicate heart details
- **Warm**: Pink-maroon accents with white, luminous cards
- **Intimate**: Personal photo gallery and love letter section
- **Responsive**: Mobile-first layout optimized for phone screens

### Current Sections
1. **Header** - Sticky top bar with a birthday greeting message
2. **Hero** - Main banner with a large photo and animated falling hearts
3. **Letter** - Clickable envelope section that opens a love letter modal
4. **Statistics** - Live duration counter starting from 30/03/2024 00:00
5. **Gallery** - Carousel of memorable photos with a modal popup and descriptions
6. **Footer** - Simple thank-you note for the visitor

## What Has Been Implemented
- Animated falling heart visuals across the app using CSS keyframes
- A hero image banner pulled from `/images`
- A love letter modal triggered by clicking the envelope section
- A live relationship timer with days, hours, minutes, and seconds since `2024-03-30T00:00:00`
- A photo gallery carousel with previous/next buttons, navigation dots, and clickable slides
- Click-to-open photo modal with title and description for each gallery image
- Mobile-friendly gallery styling and small-screen optimizations
- Soft Vietnamese-friendly typography with `Poppins` body text and `Playfair Display` headings

## Tech Stack
- React (functional components with hooks)
- Vite for development and build
- CSS modules / component-level CSS files
- Image imports from the local `/images` folder

## Current File Structure
```
src/
├── components/
│   ├── Gallery.jsx
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── Letter.jsx
│   ├── Statistics.jsx
│   ├── Charts.jsx
│   ├── Gallery.css
│   ├── Header.css
│   ├── Hero.css
│   ├── Letter.css
│   └── Statistics.css
├── styles/
│   ├── global.css
│   └── variables.css
├── App.jsx
└── index.jsx
```

## Styling and Theme
- Background: `#fde9ef` with soft radial glow accents
- Accent primary: `#c41e3a`
- Accent secondary: `#f3c6d4`
- Card background: `#ffffff`
- Text: dark maroon and warm gray tones
- Rounded corners, soft shadows, and subtle hover transitions

## Responsive Notes
- Gallery modal and carousel adapt for tablet and mobile
- Header and section spacing adjust below `768px`
- Minimum mobile breakpoint support down to `390px`

## Notes
- Keep the heart animation delicate and non-intrusive
- Maintain consistent use of the romantic pink/maroon palette
- Keep layouts clean and focused on imagery and storytelling
- Continue testing on phone screen sizes for readability and tap targets
