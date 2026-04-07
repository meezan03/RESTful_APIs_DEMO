const express = require("express");
const app = express();
const port = 8080;
const path = require("path");

const { v4 : uuidv4} = require("uuid");
// uuidv4();    // => '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed'
//--->OR Use::
// import { v4 as uuidv4 } from 'uuid';

// uuidv4(); // ⇨ '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d'

const methodOverride = require("method-override");

app.use(express.urlencoded({extended : true}));
app.use(express.json());
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.use(express.static(path.join(__dirname, "public")));

let posts = [
  {
    id : uuidv4(),
    username : "apnacollege",
    content : "I love coding!"
  },
  {
    id : uuidv4(),
    username : "meezanfaisal",
    content : "Hard work is important to achieve success"
  },
  {
    id : uuidv4(),
    username : "rahulkumar",
    content : "I got selected for my 1st internship!"
  },
];

app.get("/posts", (req, res) => {
  res.render("index.ejs", {posts});
});

app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});

app.post("/posts", (req, res) => {
  let {username, content} = req.body;
  let id = uuidv4();
  posts.push({id, username, content});
  res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
  let {id} = req.params;
  console.log(id);
  let post = posts.find((p) => id === p.id);
  res.render("show.ejs", {post}); 
});

app.patch("/posts/:id", (req, res) => {
  let {id} = req.params;
  let newContent = req.body.content;
  let post = posts.find((p) => id === p.id);
  post.content = newContent;
  console.log(post);
  // res.send("patch request is working");
  res.redirect("/posts");
});

app.get("/posts/:id/edit", (req, res) => {
  let {id} = req.params;
  let post = posts.find((p) => id === p.id);
  res.render("edit.ejs", {post});
});

app.delete("/posts/:id", (req, res) => {
  let {id} = req.params;
  posts = posts.filter((p) => id !== p.id);
  res.redirect("/posts");
});

app.listen(port, () => {
  console.log("app listening on port : 8080");
});