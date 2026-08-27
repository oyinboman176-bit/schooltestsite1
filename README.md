# Campusly Prototype

Campusly is a polished browser prototype for a private college student community.

## Run locally

From this folder, run:

```sh
npm start
```

Then open `http://127.0.0.1:5173`.

The app has no package dependencies and can also be opened directly from `index.html`.

## Included flows

- Student sign in, account creation, sign out, and profile editing
- Feed posts, optional image links, likes, comments, reports, and deletion of your own posts
- Student discovery with department, level, and community filters
- Community browsing, joining, and leaving
- Notifications with read states and campus announcements
- Moderator demo for reports, post removal, and student suspension controls
- Browser-local persistence through `localStorage`

## Demo accounts

Use the buttons in the sign-in dialog, or enter either email with any password of six or more characters:

- `maya@northbridge.demo` for the student experience
- `rina@northbridge.demo` for the moderator workspace

## Prototype boundary

All data, login, roles, and moderation actions are simulated in the browser. A production implementation should move identity checks, institutional access controls, content reporting, image handling, auditing, and role authorization to server-side services with secure sessions and persistent storage.
