# Expo_App — Expense Tracker

A simple **Expense Tracker** mobile app built with **Expo** and **React Native**. Track expenses by category, filter by today or this week, and see a quick summary.

## What this project does

This app helps you **track your spending** in one place. You can:

- **Add expenses** — Enter a title (e.g. “Groceries”), an amount, and an optional category (e.g. Food, Transport, Subscriptions). Each expense is stored with the current date.
- **View a summary** — At the top you see **Total Spent** (sum of all visible expenses), **how many expenses** you have, and your **biggest single expense**.
- **Filter the list** — Use **All** to see everything, **Today** to see only today’s expenses, or **Last 7 days** to see spending from the past week. The summary updates to match the filtered list.
- **See your list** — Expenses are shown with title, category, date, and amount. New entries appear at the top.

There is no backend or database: data lives in memory for the session, so it resets when you close the app. It’s meant as a simple, local expense tracker you can run on your phone, tablet, or in the browser.

## Features

- Add expenses (title, amount, category)
- Filter by **All**, **Today**, or **This week**
- Summary: total spent, number of expenses, biggest expense
- Runs on iOS, Android, and web

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS)
- [Expo Go](https://expo.dev/go) on your phone (optional, for testing on device)

## Setup

```bash
# Install dependencies
npm install

# Start the app
npm start
```

Then:

- Press **w** for web
- Press **a** for Android emulator
- Press **i** for iOS simulator  
- Or scan the QR code with **Expo Go** on your phone

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm start`    | Start Expo dev server    |
| `npm run web`  | Open in web browser      |
| `npm run android` | Run on Android       |
| `npm run ios`  | Run on iOS simulator     |

## Tech

- **Expo** ~54
- **React** 19
- **React Native** 0.81

---


