# Social Networking (MERN)

A full-stack social app: posts with media, profiles, follow relationships, user search, and real-time chat (Socket.IO). **Stack:** MongoDB, Express, React, Node.js, Passport JWT, Cloudinary (image uploads).

## Features

- Authentication (register / login), JWT sessions, bcrypt passwords  
- Posts: text and images, likes, comments  
- Profiles: bio, avatar, follow / unfollow  
- Real-time messaging with typing indicators  
- User search (autocomplete)

## Prerequisites

- Node.js and npm  
- MongoDB (local or Atlas)  
- Cloudinary account (for image uploads in the web app)

## Configuration

**Backend** — create `.env` in the project root:

| Variable   | Description        |
|-----------|--------------------|
| `MONGO_URL` | MongoDB connection string |
| `PORT`    | Server port (optional; default `4000`) |

**Frontend** — copy `FrontEnd/.env.example` to `FrontEnd/.env.local` and set `REACT_APP_CLOUDINARY_CLOUD_NAME` and `REACT_APP_CLOUDINARY_UPLOAD_PRESET`.

## Run locally

```bash
# API
npm install
npm start

# Client (separate terminal)
cd FrontEnd
npm install
npm start
```

The API defaults to port `4000`; the React dev server typically runs on `3000` and expects the API as configured in your client (proxy or absolute URLs).

## Production build

Set `NODE_ENV=production` and build the client with `npm run build` inside `FrontEnd`. The server can serve the static build from `FrontEnd/build` when configured.

## License

ISC
