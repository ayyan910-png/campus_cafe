# Campus Corner Cafe — CSI-513 Assignment 1

Expo Router / React Native assignment project.

## Features

- Five menu items rendered with `FlatList`.
- Reusable `components/MenuCard.js` component.
- Missing details fallback: `No details yet`.
- Tap a card to add it to the order.
- Live item count and total price.
- `handleClear` resets the order.
- Empty-list fallback: `No items found`.
- All component styles use `StyleSheet.create`.

## Run the app

1. Install Node.js (LTS) and Expo Go on your phone, or use an Android emulator.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npx expo start`.
5. Scan the QR code with Expo Go, or press `a` for Android emulator.

## Empty-list screenshot

Temporarily replace the `menuItems` array in `app/index.js` with `[]`. Run the app and capture the screen showing **No items found**. Restore the original five items afterwards.

## Required screenshots for hard copy

Capture these from the running app and place them in a `screenshots/` folder:

1. Q1 — Menu showing cafe name, five items and item count.
2. Q1 — Empty menu showing **No items found**.
3. Q2 — Menu cards showing prices, provided details and **No details yet**.
4. Q3 — Order after tapping multiple cards, showing updated count and total.
5. Q3 — Screen after pressing **Clear Order**, showing zero items and Rs. 0.
6. GitHub repository page showing files and commit history.

Screenshots are not fabricated or pre-generated; capture them on your own Expo run and add them to the hard-copy submission.

## Assignment answers

See [`docs/ASSIGNMENT-ANSWERS.md`](docs/ASSIGNMENT-ANSWERS.md) for Q1–Q5 explanations, database comparison, outage analysis and official documentation links.

## GitHub submission

This ZIP contains a local Git repository with separate commits for Q1, Q2, Q3, Q4 and Q5. To publish it:

1. Create an empty repository on your GitHub account.
2. Open a terminal in this folder.
3. Run `git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git`.
4. Run `git push -u origin main`.

Replace the URL with your own repository URL. The local commit author is a generic placeholder; if your instructor requires your name in the commit history, configure `git config user.name` and `git config user.email`, then recreate/amend the commits before pushing.

## Q3 order behavior

The order summary updates on every card tap. The **Clear Order** control resets the item count and amount to zero.
