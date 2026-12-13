$(document).ready(() => {
  const socket = io();

  $("#chatForm").submit(() => {
    let text = $("#chat-input").val();

    // The server knows who is logged in (session), so only the text is sent
    socket.emit("message", {
      content: text
    });
    
    $("#chat-input").val("");
    return false;
  });

  socket.on("message", message => {
    displayMessage(message);
    
    for (let i = 0; i < 2; i++) {
      $(".chat-icon")
        .fadeOut(200)
        .fadeIn(200);
    }
  });

  socket.on("load all messages", data => {
    $("#chat").html(""); 
    data.forEach(message => {
      displayMessage(message);
    });
  });

  // .text() instead of .html(): message text is shown as text, never run as HTML (no XSS)
  let displayMessage = message => {
    let $message = $("<div>")
      .addClass("message")
      .addClass(getCurrentUserClass(message.user))
      .append($("<strong>").addClass("user-name").text(`${message.userName}: `))
      .append($("<span>").text(message.content));
    $("#chat").prepend($("<li>").append($message));
  };

  let getCurrentUserClass = id => {
    let userId = $("#chat-user-id").val();
    if (String(userId) === String(id)) return "current-user";
    else return "";
  };

  $("#modal-button").click(() => {
    $(".modal-body").html("");
    $.get(`/api/courses`, (results = {}) => {
      let data = results.data;
      if (!data || !data.courses) return;
      data.courses.forEach(course => {
        // Built with .text() so course titles/descriptions can't inject HTML
        $(".modal-body").append(
          $("<div>").append(
            $("<span>").addClass("course-title").text(course.title),
            $("<span>").addClass("course-cost").text(` $${course.cost} `),
            $("<button>")
              .addClass(`${course.joined ? "joined-button" : "join-button"} btn btn-info btn-sm`)
              .attr("data-id", course._id)
              .text(course.joined ? "Joined" : "Join"),
            $("<div>").addClass("course-description").text(course.description)
          )
        );
      });
    }).then(() => {
      addJoinButtonListener();
    });
  });
});

let addJoinButtonListener = () => {
  $(".join-button").off("click").click(event => {
    let $button = $(event.target),
      courseId = $button.data("id");
    console.log(`/api/courses/${courseId}/join`);
    $.get(`/api/courses/${courseId}/join`, (results = {}) => {
      let data = results.data;
      if (data && data.success) {
        $button
          .text("Joined")
          .addClass("joined-button")
          .removeClass("join-button");
      } else {
        $button.text("Try again");
      }
    });
  });
};
