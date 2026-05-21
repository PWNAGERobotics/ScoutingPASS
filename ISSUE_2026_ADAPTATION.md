# [Feature] 2026 Game Adaptation & Modernization

## Description
This issue tracks the comprehensive modernization of the ScoutingPASS application for the 2026 FRC game season. The goal is to improve usability in loud, offline environments, modernize the UI/UX, and introduce "smart scouting" capabilities to reduce cognitive load on scouts.

## Proposed Features & Implementation Plan

### 1. Progressive Web App (PWA) & Offline Reliability
- **Problem**: Current setup requires manual QR screenshots; data is lost if the scanner fails or the form is accidentally cleared.
- **Solution**: Implement full PWA capabilities (`manifest.json`, `sw.js`) to allow standalone installation and 100% offline caching.

### 2. Modern UI/UX Overhaul
- **Problem**: Rigid sequential swiping slows down navigation. Hardcoded inline styles limit visual flexibility.
- **Solution**: 
  - Introduce a sticky, responsive bottom Navigation Bar to jump between phases instantly.
  - Refactor all inline styles to CSS variables (`scoutingPASS.css`).
  - Implement a sleek built-in Dark Mode.

### 3. Smart Scouting & Match History
- **Problem**: Accidental data loss and lack of tactile feedback during fast-paced games.
- **Solution**:
  - **Match Queue**: Automatically save completed match data to `localStorage` when "Clear Form" is clicked.
  - **History Panel**: Add a new UI tab to view and re-generate past QR codes.
  - **Haptic Feedback**: Integrate `navigator.vibrate` to provide physical feedback when incrementing counters or tapping the field map.
  - **Validation Gates**: Ensure critical fields (Match #, Team #) are present before allowing QR generation.

### 4. Multi-Language (i18n) Support
- **Problem**: UI and config strings are hardcoded in English, limiting accessibility for international teams.
- **Solution**: 
  - Build a dynamic `translations.js` engine that translates static UI elements and dynamically generated configuration fields on the fly.
  - Provide full English and Turkish support out-of-the-box (including specific 2026 game terms like "Fuel Scored" -> "Kazanılan Yakıt").
  - Add a persistent Language Selector to the Navigation Bar.

## Status
- [x] PWA Service Worker & Manifest
- [x] UI/UX Overhaul (Nav Bar, CSS Variables, Dark Mode)
- [x] Smart Scouting (Match History, Haptics, Validation)
- [x] Multi-Language (i18n) Engine with English & Turkish

---
*Note: All changes have been developed and committed locally using Conventional Commits.*
