# Assignment 1 — Campus Cafe Menu and Data

**Course:** CSI-513 Mobile Application Development  
**Program:** BS 5th Bridging  
**Cafe name:** Campus Corner Cafe

## Part A — Menu App with FlatList

### Q1. Menu List

The home screen displays the cafe name and five menu items using React Native's `FlatList`. Each item contains an `id`, `name`, and `price`. The number of menu items is displayed using `menuItems.length`. `ListEmptyComponent` displays **No items found** when the data array is empty.

To test the empty state, temporarily change `const menuItems = [...]` to `const menuItems = []` in `app/index.js`, run the app, and capture a screenshot. Restore the five items afterwards.

### Q2. Menu Card

The reusable component is in `components/MenuCard.js`. It receives `name`, `price`, `details`, and `onPress` as props. It displays the price as `Rs. 120` and uses `details || 'No details yet'` when details are missing. Every FlatList row uses this component. Styles are created with `StyleSheet.create`.

### Q3. Order Total

The screen stores the order item count and total amount in the `items` and `total` state variables. Tapping a card calls the screen's `handleAddToOrder` function through the `onPress` prop. The `handleClear` function resets both values to zero. Each tap adds one item and its price to the total.

## Part B — Where Should the Cafe Keep Its Data?

### Q4. Know Your Databases

| Comparison | AsyncStorage | SQLite (Expo SQLite) | Supabase | Firebase Cloud Firestore |
|---|---|---|---|---|
| Documentation | [Official docs](https://react-native-async-storage.github.io/async-storage/) | [Official docs](https://docs.expo.dev/versions/latest/sdk/sqlite/) | [Official docs](https://supabase.com/docs) | [Official docs](https://firebase.google.com/docs/firestore) |
| Storage structure | Key-value pairs | Tabular relational SQL | PostgreSQL relational SQL | NoSQL document collections |
| Best data type | Small flexible preferences | Structured related records | Structured relational records | Flexible nested documents |
| Offline support | Local device storage | Local device database | Requires app-side local cache | Cached reads and queued writes |
| Ideal use case | Settings and favourites | Local cart and records | Shared business records | Realtime shared app data |
| Scalability | Single-device focused | Device storage limits | Managed cloud scaling | Automatic cloud scaling |

**Note:** AsyncStorage is persistent key-value storage, not a full relational database. SQLite is a local SQL database. Supabase provides a hosted PostgreSQL database. Cloud Firestore stores NoSQL documents in collections. Firestore offline persistence is supported on Android, Apple platforms, and web clients; it should be configured and tested for the chosen client SDK.

### Q5. Decide for the Cafe

1. **Menu and prices — Supabase:** The cafe owner updates the menu every day. Supabase uses PostgreSQL relational SQL, which is suitable for structured menu records and central updates shared with students.
2. **Student favourite items — AsyncStorage:** Favourites stay on the student's phone. AsyncStorage provides persistent local key-value storage and works without an internet connection.
3. **Cart before order placement — SQLite:** A cart contains structured item and quantity records. SQLite provides local tabular SQL storage, so the cart can be read and updated offline.
4. **Confirmed orders — Supabase:** Staff need to see confirmed orders from a shared system. Supabase provides a managed cloud PostgreSQL database for shared structured records.
5. **Student login session — AsyncStorage:** It can persist a session value locally. In a production app, use the authentication provider's recommended secure session storage rather than storing sensitive tokens as plain text in AsyncStorage.

**One-hour internet outage:** Favourites and the local SQLite cart continue to work. The cached menu can still be displayed if it was saved locally before the outage. The student cannot submit a confirmed order to the cloud or fetch new server-side menu changes while offline. A login session already saved on the phone can remain available, but fresh sign-in and server verification may not work.

**Improvement to the design:** Add a local SQLite cache of the menu and refresh it whenever internet is available. The app can show the most recently downloaded menu during an outage, while Supabase remains the authoritative source for the cafe's latest prices. Confirmed orders should be stored in a local pending-outbox table and sent to Supabase when connectivity returns; the UI must clearly label them as pending until the server confirms receipt. This reduces interruption without pretending that staff have received an order while the device is offline.

## Official documentation references

- AsyncStorage: https://react-native-async-storage.github.io/async-storage/
- Expo SQLite: https://docs.expo.dev/versions/latest/sdk/sqlite/
- Supabase: https://supabase.com/docs
- Cloud Firestore: https://firebase.google.com/docs/firestore
- Firestore offline persistence: https://firebase.google.com/docs/firestore/manage-data/enable-offline

### Q5 implementation decision summary

The selected storage plan combines local AsyncStorage and SQLite with cloud Supabase. A local menu cache and pending-order outbox improve offline behavior; cloud confirmation remains authoritative.
