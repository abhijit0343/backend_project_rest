const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");




app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.send("server working well!");
});

app.get("/posts", (req, res) => {
    res.render("index", { posts });
});

app.get("/posts/form", (req, res) => {
    res.render("form.ejs");
});

app.post("/posts", (req, res) => {
    let { username, content } = req.body;
    let id = uuidv4();
    posts.push({ id, username, content });
    res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
    const { id } = req.params;

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    res.render("show.ejs", { post });
});

app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newcontent = req.body.content;

    const post = posts.find(p => p.id === id);
    post.content = newcontent;
    console.log(post);

    console.log(newcontent);
    res.redirect("/posts");
});


let posts = [
    {
        id: uuidv4(),
        username: "abhijit",
        content: "This is my first post!"
    },
    {
        id: uuidv4(),
        username: "john_doe",
        content: "This is my second post!"
    },
    {
        id: uuidv4(),
        username: "shane_doe",
        content: "This is my third post!"
    }
];

app.get("/posts/:id/edit", (req, res) => {
    const { id } = req.params;
    const post = posts.find(p => p.id === id);
    res.render("edit.ejs", { post });
});

app.delete("/posts/:id", (req, res) => {
    const { id } = req.params;
    posts = posts.filter(p => p.id !== id);
    res.redirect("/posts");
});

app.listen(port, () => {
    console.log("Listening to port : 8080");
});
