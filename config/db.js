const mongoose = require("mongoose")


const connectDb = async()=>{
    try{
       await mongoose.connect("mongodb+srv://gurajalarajesh10_db_user:123@cluster0.i8penrj.mongodb.net/?appName=Cluster0")
         console.log("db connected")

    }catch(err){
        console.log(err)
    }
}

module.exports = connectDb;
