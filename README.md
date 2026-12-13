<div align="center">

# Recipe App

### A Node.js & Express web application for booking cooking classes

<p align="center">
  Built with a classic Model-View-Controller (MVC) architecture, featuring user authentication, real-time community chat, server-rendered EJS views, and seamless class booking.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js Badge" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js Badge" />
  <img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB Badge" />
  <img src="https://img.shields.io/badge/Passport.js-00D26A?style=for-the-badge&logo=passport&logoColor=black" alt="Passport.js Badge" />
  <img src="https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socket.io&logoColor=white" alt="Socket.io Badge" />
  <img src="https://img.shields.io/badge/EJS-B4CA65?style=for-the-badge&logo=ejs&logoColor=black" alt="EJS Badge" />
  <img src="https://img.shields.io/badge/jQuery-0769AD?style=for-the-badge&logo=jquery&logoColor=white" alt="jQuery Badge" />
</p>

</div>

---

<div align="center">

# Tech Stack

</div>

| Category | Technologies |
| :--- | :--- |
| **Runtime & Framework** | <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" width="18" height="18" valign="middle" /> [Node.js](https://nodejs.org/) &nbsp;•&nbsp; <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" width="18" height="18" valign="middle" /> [Express.js](https://expressjs.com/) |
| **Database & ORM** | <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" width="18" height="18" valign="middle" /> [MongoDB](https://www.mongodb.com/) &nbsp;•&nbsp; <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongoose/mongoose-original.svg" width="18" height="18" valign="middle" /> [Mongoose](https://mongoosejs.com/) |
| **Auth & Security** | 🔐 [Passport.js](https://www.passportjs.org/) (`passport-local-mongoose`) |
| **Templating & UI** | 📄 [EJS](https://ejs.co/) (`express-ejs-layouts`) &nbsp;•&nbsp; <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg" width="18" height="18" valign="middle" /> [jQuery](https://jquery.com/) |
| **Real-Time** | <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/socketio/socketio-original.svg" width="18" height="18" valign="middle" /> [Socket.io](https://socket.io/) |
| **Tooling** | `express-validator` • `morgan` • `connect-flash` |

---
## Background

I built this app while working through the book *Get Programming with Node.js* (Jonathan Wexler), which uses it as its running example ("Confetti Cuisine"). After finishing the book I upgraded all dependencies to their current major versions and fixed what broke or was unsafe:

- **express-validator 7** — rewrote validation with `body()` chains and `validationResult()` (the old `req.check()` API was removed).
- **Passport 0.7 / passport-local-mongoose 9** — `register()`, `setPassword()` and `logout()` are asynchronous now; sign-up, the seed script and logout were updated.
- **Mongoose 9** — replaced the removed `findByIdAndRemove()` with `findByIdAndDelete()`.
- **Chat security** — the socket now reuses the Express session, so the author of a message comes from the logged-in user instead of data sent by the browser; anonymous users can't post; messages are rendered with `.text()` instead of `.html()` (no XSS); message length is limited.
- **Session secret** comes from `SESSION_SECRET` instead of being hard-coded; session cookie is `httpOnly` and `sameSite=lax`.

---
## Features

- **User Authentication:** Secure user registration, login, and session management powered by **Passport.js**.
- **Book Cooking Classes:** Users can browse available cooking classes and manage their bookings.
- **Live Community Chat:** Real-time communication powered by **Socket.io**. Chat history is persistently saved to MongoDB, and users automatically see the last 10 messages upon joining. Only logged-in users can post; the author is taken from the server-side session.
- **Dynamic Server-Rendered UI:** Fast rendering and reusable layouts via **EJS**, enhanced with **jQuery** for smooth client-side DOM manipulation and interactions.
- **Interactive UI:** Real-time form validation (`express-validator`) and notification popups (`connect-flash`).
- **Data Seeding:** Built-in seed scripts for rapid local database setup.

---

## Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) (v14+ recommended) and npm
* A running **MongoDB** instance (local or cloud-hosted via [MongoDB Atlas](https://www.mongodb.com/atlas/database)). 

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/purpledocx/recipe-app.git
   cd recipe-app

2. **Install dependencies**
```bash
npm install

```


3. **Configure environment variables**
Create a `.env` file (or set variables in your shell) for any required config, such as:
* `MONGODB_URI` (Your MongoDB connection string, default `mongodb://127.0.0.1:27017/confetti_cuisine`)
* `PORT` (e.g., 3000)
* `SESSION_SECRET` (For express-session/Passport; required when `NODE_ENV=production`)


4. **(Optional) Seed the database**
Populate your MongoDB database with sample class data:
```bash
node seed.js

```


5. **Start the application**
```bash
node main.js

```


Open your browser at the port logged in the console (commonly `http://localhost:3000`).

---

## Deployment

This repository includes a `Procfile` ready for **Heroku** deployment:

```bash
heroku create
git push heroku master

```

> **Important:** Remember to set required environment variables (like your MongoDB Atlas connection string and Session Secret) on your Heroku app via `heroku config:set KEY=VALUE`.

---

## Project Structure

```text
recipe-app/
├── controllers/       # Request-handling logic
├── models/            # Mongoose schemas (Users, Classes, Chat Messages)
├── public/            # Static assets (CSS, images, client-side JS with jQuery & Socket.io)
├── routes/            # Express route definitions
├── views/             # Server-rendered EJS templates & layouts
├── main.js            # Express & Socket.io server entry point
├── seed.js            # Script to seed MongoDB with sample data
├── Procfile           # Heroku process definition
├── package.json
└── package-lock.json

```
