"use strict";

const Message = require("../models/message");

const MAX_MESSAGE_LENGTH = 500;

module.exports = io => {
  io.on("connection", client => {
    // Set by express-session + passport.session() on the handshake (see main.js)
    const user = client.request.user;

    Message.find({})
      .sort({
        createdAt: -1
      })
      .limit(10)
      .then(messages => {
        client.emit("load all messages", messages.reverse());
      })
      .catch(error => console.log(`error: ${error.message}`));

    client.on("message", data => {
      // Only logged-in users may post, and the author comes from the session,
      // never from data sent by the browser.
      if (!user) return;
      const content = typeof data?.content === "string" ? data.content.trim() : "";
      if (!content || content.length > MAX_MESSAGE_LENGTH) return;

      const messageAttributes = {
          content,
          userName: user.fullName,
          user: user._id
        },
        m = new Message(messageAttributes);
      m.save()
        .then(() => {
          io.emit("message", messageAttributes);
        })
        .catch(error => console.log(`error: ${error.message}`));
    });
  });
};
