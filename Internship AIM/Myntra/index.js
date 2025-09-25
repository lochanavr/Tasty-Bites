const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = process.env.PORT || 3000;
const bodyparser = require('body-parser');
app.use(bodyparser.json())
app.use(bodyparser.urlencoded({ extended: true }));
//const cookieparser = require("cookie- parser")
//app.use(cookieparser());
const dotenv = require("dotenv");
dotenv.config();

DB_URL = "mongodb + srv://anp:2DZTC4uBO1kAWhVR@anptravels.dqpic5q.mongodb.net/lochana";

mongoose.connect(process.env.DB_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => {
    console.log("connected to db", DB_URL)
}).catch((error) => {
    console.log("error...")
})


const authenticationRoutes = require("./routes/authentication");
app.use("/api", authenticationRoutes)

app.listen(port, () => {
    console.log(`Server is running successfully on port ${port}`);
});