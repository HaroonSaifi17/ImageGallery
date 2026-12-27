# Image Gallery

![Angular](https://img.shields.io/badge/Angular-16324f?style=flat) ![Express](https://img.shields.io/badge/Express-126e65?style=flat) ![Multer](https://img.shields.io/badge/Multer-455a79?style=flat)

Search a gallery by caption, browse full images in a lightbox and upload photos to a local library.

![Image Gallery homepage](screenshots/homepage.jpeg)

## Getting started

Run each package in a separate terminal from the repository root.

```sh
cd server && bun install --frozen-lockfile && bun run start
```

```sh
cd client && bun install --frozen-lockfile && bun run start
```

Open [localhost:4200](http://localhost:4200). The API on port 4040 stores captions in `server/data.json` and files in `server/images`. Use a single local server. Uploads are unauthenticated. Use JPEG, PNG or WebP files up to 5 MB.
