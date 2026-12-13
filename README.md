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

## Requirements Checklist

- [x] Expo (SDK 58) + JavaScript, works in Expo Go (`npx expo-doctor` passes)
- [x] Data fetched from the API at runtime with `fetch` + `useEffect`
- [x] `FlatList` with `keyExtractor` on every list
- [x] Case-insensitive search with `TextInput`
- [x] React Navigation: Bottom Tabs + Native Stack, detail receives the meal via `route.params` (no global state)
- [x] Topic-specific expectation: ingredient list built from numbered fields, "Videoyu aç" button
- [x] Extra rule 2: A→Z / Z→A sort button
- [x] Persistent favorites with AsyncStorage
- [x] Custom app name and icon (`app.json`)
- [x] APK built with `eas build -p android --profile preview`

## Screens

| Screen | What it does |
|---|---|
| **List** | Fetches Italian meals from the API, filters them with a case-insensitive search box and sorts them A→Z / Z→A. |
| **Detail** | Fetches the full recipe by id (`route.params`), shows category, area, instructions and an ingredient list, opens the YouTube video and saves / unsaves the meal. |
| **Saved** | Lists saved meals; they survive an app restart. |

Navigation: **List** and **Saved** live in a **Bottom Tab Navigator**; **Detail** is pushed by a **Native Stack Navigator** above the tabs.

## Features

- **Search:** case-insensitive filtering by meal name while typing.
- **Sorting (extra rule 2):** a button toggles A→Z / Z→A; its label always shows the current order. A copy of the list is sorted, so the original data is never mutated.
- **Ingredients:** `strIngredient1…20` and `strMeasure1…20` are combined in a loop into lines like `320g – Spaghetti`; empty slots are skipped.
- **Video:** if `strYoutube` is present, a "Videoyu aç" button opens it with `Linking.openURL`.
- **Favorites:** save / remove from the detail screen; the Saved tab reloads on focus and survives app restarts (AsyncStorage key `saved_meals`).
- **Loading & errors:** a spinner while fetching; when offline the app shows a message with a "Tekrar dene" (retry) button instead of crashing.

## Project Structure

```
App.js                       Navigation container entry point
src/navigation.js            Bottom tabs (List, Saved) + stack (Detail)
src/api.js                   TheMealDB requests and ingredient builder
src/storage.js               AsyncStorage helpers for saved meals
src/components/MealRow.js    Shared list row (thumbnail + name)
src/screens/ListScreen.js    Fetch, search, A→Z / Z→A sort
src/screens/DetailScreen.js  Detail request, ingredients, video, save button
src/screens/SavedScreen.js   Saved meals list
```

## API

- List: `https://www.themealdb.com/api/json/v1/1/filter.php?a=Italian`
- Detail: `https://www.themealdb.com/api/json/v1/1/lookup.php?i={idMeal}`

## Getting Started

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go** on an Android phone (same Wi-Fi network, or use `npx expo start --tunnel`).

## Building the APK

The APK is built in the cloud with [EAS Build](https://docs.expo.dev/build/introduction/) using the `preview` profile in `eas.json`, which outputs an installable `.apk`:

```bash
npx eas-cli@latest login
npm run build:apk
```

When the build finishes, EAS prints a download link; open it on the Android phone and install the APK.

## Screenshots

| List (A→Z sorting, search) | Detail | Detail (saved) | Saved tab |
|---|---|---|---|
| <img src="img/01-list.jpeg" width="200"> | <img src="img/02-detail.jpeg" width="200"> | <img src="img/04-detail-saved.jpeg" width="200"> | <img src="img/05-saved.jpeg" width="200"> |

More: [ingredients and instructions](img/03-detail-instructions.jpeg)

## Downloads

- APK (Android, EAS preview build): [build page](https://expo.dev/accounts/ohnando/projects/la-cucina/builds/3a8302d9-8d21-45eb-9a65-cbdb8f31f87b) · [direct download](https://expo.dev/artifacts/eas/D1aMa8fa5vQu294b9giUkatgR_iZTl2M9O7ZvbB-gmA.apk)
- Demo video (≤ 1 min): [Google Drive](https://drive.google.com/file/d/1udO5fGaCZswjzFunr2rFGRMsFNVFGYlc/view?usp=sharing)
