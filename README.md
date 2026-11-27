# La Cucina 🍝

![Expo](https://img.shields.io/badge/Expo-SDK_58-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.88-20232A?logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![React Navigation](https://img.shields.io/badge/React_Navigation-7-6B52AE?logo=react&logoColor=white)
![AsyncStorage](https://img.shields.io/badge/Storage-AsyncStorage-4B5563)
![Android](https://img.shields.io/badge/Platform-Android-3DDC84?logo=android&logoColor=white)
![TheMealDB](https://img.shields.io/badge/API-TheMealDB-E4572E)
![Course](https://img.shields.io/badge/Course-BSM447-1E40AF)

La Cucina is a React Native + Expo app that lists, searches and sorts (A→Z / Z→A) Italian recipes from TheMealDB, with persistent favorites. It was built as the term project for **BSM447 Mobile Application Development**.

## Assignment

| | |
|---|---|
| **Student No** | B231210051 |
| **Topic** | K01 · World Cuisines (TheMealDB) |
| **Variant** | c · Italian cuisine |
| **Extra rule** | 2 · A→Z / Z→A sorting (the button toggles the order and its label shows the current order) |
| **Persistence** | AsyncStorage (`@react-native-async-storage/async-storage`) |

## Screens

| Screen | What it does |
|---|---|
| **List** | Fetches Italian meals from the API, filters them with a case-insensitive search box and sorts them A→Z / Z→A. |
| **Detail** | Fetches the full recipe by id (`route.params`), shows category, area, instructions and an ingredient list, opens the YouTube video and saves / unsaves the meal. |
| **Saved** | Lists saved meals; they survive an app restart. |

Navigation: **List** and **Saved** live in a **Bottom Tab Navigator**; **Detail** is pushed by a **Native Stack Navigator** above the tabs.

## API

- List: `https://www.themealdb.com/api/json/v1/1/filter.php?a=Italian`
- Detail: `https://www.themealdb.com/api/json/v1/1/lookup.php?i={idMeal}`

## Getting Started

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go** on an Android phone (same Wi-Fi network, or use `npx expo start --tunnel`).

## Screenshots

_Coming soon._

## Downloads

- APK: _coming soon_
- Demo video (≤ 1 min): _coming soon_
