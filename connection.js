// const mongoose=require("mongoose")
// mongoose.connect("mongodb+srv://rizwan201:rizwan201@cluster0.hqzxdpt.mongodb.net/flipcart?retryWrites=true&w=majority&appName=Cluster0")
const mongoose = require("mongoose");

const MONGO_URI = "mongodb+srv://rizwan183:rizwan183@cluster0.hstpo3j.mongodb.net/ips?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));
