"use strict";

const express = require("express");
const layouts = require("express-ejs-layouts");
const app = express();
const router = require("./routes/index");
const morgan = require("morgan");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const passport = require("passport");
const cookieParser = require("cookie-parser");
const expressSession = require("express-session");
const connectFlash = require("connect-flash");
const { Server } = require("socket.io");
const User = require("./models/user");

mongoose.connect(
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/confetti_cuisine"
);

app.set("port", process.env.PORT || 3000);
app.set("view engine", "ejs");

app.use(
  methodOverride("_method", {
    methods: ["POST", "GET"]
  })
);

app.use(morgan("combined"));
app.use(layouts);
app.use(express.static("public"));


app.use(
  express.urlencoded({
    extended: false
  })
);
app.use(express.json());

const sessionSecret = process.env.SESSION_SECRET || "dev-only-secret";
if (!process.env.SESSION_SECRET && process.env.NODE_ENV === "production") {
  throw new Error("SESSION_SECRET must be set in production");
}

const sessionMiddleware = expressSession({
  secret: sessionSecret,
  cookie: {
    maxAge: 4000000,
    httpOnly: true,
    sameSite: "lax"
  },
  resave: false,
  saveUninitialized: false
});

app.use(cookieParser(sessionSecret));
app.use(sessionMiddleware);
app.use(connectFlash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
  res.locals.loggedIn = req.isAuthenticated();
  res.locals.currentUser = req.user;
  res.locals.flashMessages = req.flash();
  next();
});

app.use("/", router);

const server = app.listen(app.get("port"), () => {
  console.log(`Server running at http://localhost:${app.get("port")}`);
});

const io = new Server(server);

// Reuse the Express session + Passport on the socket handshake, so the chat
// knows who is logged in instead of trusting a user id sent by the browser.
const onlyForHandshake = middleware => (req, res, next) => {
  if (req._query.sid === undefined) middleware(req, res, next);
  else next();
};
io.engine.use(onlyForHandshake(sessionMiddleware));
io.engine.use(onlyForHandshake(passport.session()));

require("./controllers/chatController")(io);