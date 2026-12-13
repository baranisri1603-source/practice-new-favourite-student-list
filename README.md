# Campusbook — Student Directory

A React app for browsing a student directory and keeping a personal list of favourite classmates. It demonstrates client-side routing with React Router and shared state with React Context.

## Features

- Browse student names, roll numbers, and courses.
- Add students to favourites without creating duplicates.
- Remove saved students from the favourites page.
- Navigate between the directory and favourites without a page reload.
- See an empty-state prompt when no favourites have been saved.

## Run locally

```sh
npm install
npm run dev
```

## Build and lint

```sh
npm run build
npm run lint
```

## Deploy to GitHub Pages

Pushing to `main` builds the app and deploys it to GitHub Pages:

```text
https://baranisri1603-source.github.io/practice-new-favourite-student-list/
```

The GitHub Actions workflow publishes the `dist` directory and includes a
not-found fallback so client-side routes continue to work when opened directly.
