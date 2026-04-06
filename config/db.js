const mongoose = require('mongoose');
const dotenv = require("dotenv");
dotenv.config();

const url = process.env.MONGO_URL || process.env.MONGO_URI || "";

mongoose.connect(url , (err)=>{
if (err)
{
    console.log(err)
}
else
{
    console.log("connected Success")
}

} )
