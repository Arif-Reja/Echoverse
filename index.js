const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const Chat=require("./models/chat.js");
const methodOverride = require("method-override");

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));

main()
  .then(() => {
    console.log("connection successful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/Whatsapp");
}
app.get("/", (req, res) => {
    res.render("home.ejs");
});
app.get("/chats", async (req, res) => {
  const chats = await Chat.find();
  console.log("TOTAL CHATS:", chats.length);
  
  res.render("index", { chats });
});
app.get("/chats/new",(req,res)=>{
  res.render("new.ejs");
})
app.post("/chats", (req, res) => {
  let { from, to, msg } = req.body;
  let newChat = new Chat({
    from: from,
    to: to,
    msg: msg,
    created_at: new Date()
  });
  newChat
    .save()
    .then((savedChat) => {
      console.log("Chat is Saved");
      res.redirect("/chats");
    })
    .catch((err) => {
      console.log(err);
    });
});

app.get("/chat/:id/edit",async(req,res)=>{
  let {id}=req.params;
  let chat=await Chat.findById(id);
res.render("edit.ejs",{chat});
});
app.put("/chat/:id",async(req,res)=>{
  let {id}=req.params;
  let {msg}=req.body;
  let updateChats= await Chat.findByIdAndUpdate(
    id,
    {msg},
    {runValidators:true,new:true}
  );
  console.log("UpdateChats");
  res.redirect("/chats");
})
app.delete("/chats/:id", async (req, res) => {
  await Chat.findByIdAndDelete(req.params.id);
  res.redirect("/chats");
});

app.get("/", (req, res) => {
    res.render("home.ejs");
});
 app.listen(8000,()=>{
    console.log("server is running ");
 });