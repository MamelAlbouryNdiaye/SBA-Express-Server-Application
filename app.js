const express = require("express");
const path = require("path")
const app = express();
const port = process.env.PORT || 3002;

// --- Data in memory ---
let users = [
    { id: 1, 
      name: "Seraj Wahaj"
     },
    { id: 2, 
      name: "Bod Dylan"
     },
     { id: 3, 
      name: "Jeje"
     },
     { id: 4, 
      name: "Aly"
     },
     { id: 5, 
      name: "Prevech"
     },
];
let posts = [
    { id: 1, title: "Singer",
     content: "Vivo per ley", userId: 1
    
    }];
let comments = [
    { id: 1, 
     text: "Good vibes", 
     postId: 1 
    }];


/////////////////// Middleware /////////////////////////
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));


/////////////// 1st Custom middleware, simple logger ///////
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

///////////// 2nd Custom middleware : attach request time ///////
app.use((req, res, next) => {
  req.requestTime = new Date().toLocaleString();
  next();
});


///////////////////   View engine /////////////////////

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


///////////// Routes ////////////////////////////////////
/////////// Home view with form to add post /////////////
app.get("/", (req, res) => {
  res.render("index", { posts, users, comments, requestTime: req.requestTime });
});

            ////// USERS  //////
app.get("/api/users", (req, res) => res.json(users));
app.post("/api/users", (req, res) => {
  const user = { 
    id: users.length + 1, 
    name: req.body.name
   };
  users.push(user);
  res.status(201).json(user);
});

            ////// POSTS /////////
app.get("/api/posts", (req, res) => {
  let result = posts;
  if (req.query.title) {
    result = result.filter(p => p.title.toLowerCase().includes(req.query.title.toLowerCase()));
  }
  res.json(result);
});

app.get("/api/posts/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  if (!post) return res.status(404).json({ error: "Not found" });
  res.json(post);
});

app.post("/api/posts", (req, res) => {
  const post = {
     id: posts.length + 1,
     title: req.body.title, 
     content: req.body.content, 
     userId: 1 
    };
  posts.push(post);
  res.status(201).json(post);
});

app.patch("/api/posts/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  if (!post) return res.status(404).json({ error: "Not found" });
  Object.assign(post, req.body);
  res.json(post);
});


app.delete("/api/posts/:id", (req, res) => {
  posts = posts.filter(p => p.id != req.params.id);
  res.status(204).send();
});

// //////////////////  COMMENTS  ///////////////////// 
app.get("/api/comments", (req, res) => res.json(comments));
app.post("/api/comments", (req, res) => {
  const comment = { id: comments.length + 1, text: req.body.text, postId: Number(req.body.postId) };
  comments.push(comment);
  res.status(201).json(comment);
});

//////////////// Error handling middleware //////////////
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({ error: "Internal Server Error" });
});



app.listen(port, () => console.log(`http://localhost:${port}`));
