# FreshCheck

FreshCheck is a React Native app built with Expo that helps users quickly check food health status using Open Food Facts data.

## Features

- Search food products using Open Food Facts API
- India-focused search results (`countries_tags=en:india`)
- Nutri-Score based health badge
- Three health bands:
  - `>= 75` -> Healthy
  - `50-74` -> Moderate
  - `< 50` -> Avoid
- Save favourites with AsyncStorage
- Remove single favourite or clear all favourites
- Pull to refresh search results

## Tech Stack

- React Native
- Expo (SDK 54)
- Expo Router
- TypeScript
- AsyncStorage

## Project Structure

```text
FreshCheck/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   └── favourites.tsx
├── components/
│   ├── FoodCard.tsx
│   └── HealthBadge.tsx
├── utils/
│   └── healthScore.ts
├── assets/
├── package.json
└── README.md
```

## Installation

```bash
npm install
```

## Run Locally

```bash
npx expo start -c --port 8084
```

Then scan the QR in Expo Go.

## Expo Go Compatibility

This project is set to Expo SDK 54 so it works with Expo Go clients that support SDK 54.

## API Used

Open Food Facts search endpoint:

```text
https://world.openfoodfacts.org/cgi/search.pl?search_terms=<query>&json=true&page_size=10&lc=en&countries_tags=en:india
```

## Health Logic

- Nutri grade is read from `nutrition_grades`
- Mapped to score in `utils/healthScore.ts`
- Badge label is decided in `components/HealthBadge.tsx`

## GitHub Push

```bash
git init
git add .
git commit -m "feat: FreshCheck food health scanner"
git branch -M main
git remote add origin https://github.com/<your-username>/FreshCheck.git
git push -u origin main
```

## Interview Pitch

"I built FreshCheck, a React Native app using Expo where users can search food products and instantly see a health status using Nutri-Score data from Open Food Facts. I implemented API search, score mapping, favourites persistence with AsyncStorage, and a clean two-tab user experience with Expo Router."
