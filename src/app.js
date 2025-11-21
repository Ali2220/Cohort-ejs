const express = require("express");
const morgan = require("morgan");

const app = express();

app.use(morgan("dev"));

app.set("view engine", "ejs");

app.post("/api/auth/register", (req, res) => {
  res.send({
    message: "Register",
  });
});

// app.get("/", (req, res) => {
//   res.render("index", {
//     messages: ["Hello", "World", "!", "This", "is", "EJS"],
//   });
// });

app.get("/unscaped", (req, res) => {
  res.render("index", {
    htmls: [
      "<h1>hello</h1>",
      "<h2>world</h2>",
      "<h3>!</h3>",
      "<h4>this</h4>",
      "<h5>is</h5>",
      "<h6>EJS</h6>",
    ],
  });
});

module.exports = app;
