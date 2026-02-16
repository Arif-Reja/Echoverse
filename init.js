const mongoose = require("mongoose");
const Chat=require("./models/chat.js");
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/Whatsapp");
  console.log("DB connected");
let ChatAll=[
  {
    from:"Yadav ji",
    to:"Yadav ji ke Papa",
    msg:"Papa mai iss semister firse back lag gaya",
    created_at:new Date()
},
   {
  from: "Rohan Mutthibazz",
  to: "Rohan ke Papa hai Arif",
  msg: "Papa stamina expectations high, reality buffering.",
  created_at: new Date()
},
{
  from: "Joydip Laude",
  to: "Joydip ke Papa",
  msg: "Papa kya apko bawaseer hai..toh istemal kre chawanprash ",
  created_at: new Date()
},
{
  from: "Tonmay Muthmare",
  to: "Tonmay ke Papa",
  msg: "Papa college ki mam apki aur uski beti meri.",
  created_at: new Date()
},
{
  from: "Ebuhathela",
  to: "Ebuhathela ke Papa",
  msg: "Papa sab kuch ready tha, mood logout ho gaya.",
  created_at: new Date()
},
{
  from: "Aman TopperTha",
  to: "Aman ke Papa",
  msg: "Papa expectations climax pe, main offline.",
  created_at: new Date()
},
{
  from: "Rahul Overconfident",
  to: "Rahul ke Papa",
  msg: "Papa overconfidence ne sab kuch jaldi khatam kiya.",
  created_at: new Date()
},
{
  from: "Sourav LastBencher",
  to: "Sourav ke Papa",
  msg: "Papa slow hoon, par intentions solid hain.",
  created_at: new Date()
}
];
  const res = await Chat.insertMany(ChatAll);
  console.log("Inserted documents:", res.length);

  mongoose.connection.close();
}

main().catch(console.log);