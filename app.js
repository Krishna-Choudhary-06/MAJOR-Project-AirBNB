const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const path = require("path");



main()
.then(()=>{
    console.log("Connected to DB");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

app.set("view engine","ejs")
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended:true}));

app.get("/", (req,res) =>{
    res.send("hi, I am root");
});

// app.get("/testListing", async(req,res)=>{
//     let sample = new Listing({
//         title:"My new Villa",
//         description: "My Dream House",
//         price:100000,
//         location:"j&k",
//         country:"India",
//     });
//     await sample.save();
//     console.log("Sample was saves!!");
//     res.send("Testing Successful!!");
// })

// index route
app.get("/listings", async (req, res) => {
    const allList = await Listing.find({});
    res.render("listings/index.ejs", { allList });
});

// new ROUTE
app.get("/listings/new", (req, res) => {
    res.render("listings/new.ejs");
});

//show route
app.get("/listings/:id", async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs", { listing });
});


app.post("/listings", async (req, res) => {
    const newListing = new Listing(req.body);
    await newListing.save();
    res.redirect("/listings");
});


app.listen(8080, ()=>{
    console.log("Server is working at port 8080");
});