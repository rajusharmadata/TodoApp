# Todo App

Cross-platform todo app built with Expo / React Native and Convex for
real-time sync. A learning project by Raju Sharma.

<img src="assets/images/fiirstpage.jpg" alt="App preview" width="200" />
<img src="assets/images/secondpage.jpg" alt="App preview" width="200" />

## Features

- Create, edit, complete and delete todos (`convex/todos.ts`)
- Clear all todos, progress state, light/dark theme (`hooks/useTheme.tsx`)
- Real-time updates through Convex queries/mutations

## Tech Stack

- Expo Router, React Native, TypeScript
- Convex (database + server functions in `convex/`)

## Getting Started

```bash
npm install
npx convex dev        # creates/links a Convex deployment, writes .env.local
cp .env.example .env  # set EXPO_PUBLIC_CONVEX_URL to the deployment URL
npx expo start
```

Without `EXPO_PUBLIC_CONVEX_URL` the app shows a setup screen instead of
crashing. Checks: `npm run typecheck`, `npm run lint`.
Web build: `npx expo export --platform web` (needs the Convex URL set at
build time, since `EXPO_PUBLIC_*` values are inlined).

## Author

**Raju Sharma** — B.Tech CSE '27, Delhi, India

- LinkedIn: [linkedin.com/in/rajukumarlinkd](https://www.linkedin.com/in/rajukumarlinkd)
- Portfolio: [devraju.netlify.app](https://devraju.netlify.app)
- GitHub: [@rajusharmadata](https://github.com/rajusharmadata)
