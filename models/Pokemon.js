const mongoose = require("mongoose")

const Pokemonschema = new mongoose.Schema({

    name:{
        type:String,
    },
    experience:{
        type:Number
    },
    description:{
        type:String,
    },
    image:{
        type:String
    }

    
})

module.exports = mongoose.model("Pokemon",Pokemonschema)