const Pokemon = require("../models/Pokemon")
const cloudinary = require("cloudinary").v2

cloudinary.config({
    cloud_name:"dfbpbtdko",
    api_key:"184999322646382",
    api_secret:"Gm1zD0aB16ida3mphjv21N0ILcs"
})



exports.addpokemon = async (req,res)=>{
try{

  const result = await cloudinary.uploader.upload(req.file.path, {folder: "store"})
 const pokemon = await Pokemon.create({
    name:req.body.name,
    experience:req.body.experience,
    description:req.body.description,
    image:result.secure_url
 });

 res.status(201).json({
    message: "pokemon added",
    pokemon
 })

}catch(err){
res.status(500).json({
    message: err,
    
 })
}
}

exports.getall = async (req,res)=>{
    
    try{

        const pokemons = await Pokemon.find()
        res.status(201).json({
    message: "details of pokemons ",
    pokemons
 })

    }catch(err){
res.status(500).json({
    message: err,
    
 })
}
}

exports.getbyid = async (req,res)=>{
    
    try{

        const pokemon = await Pokemon.findById(req.params.id)

        res.status(201).json({
    message: "details of pokemon ",
    pokemon
 })

    }catch(err){
res.status(500).json({
    message: err,
    
 })
}
}


exports.updatePokemon = async (req, res) =>{
    try{
        const pokemon = await Pokemon.findByIdAndUpdate(req.params.id, req.body, {new: true, runValidators: true,})
        res.status(201).json({message: "pokemon is updated", pokemon})
    }
    catch(err){
        res.status(500).json({message: err, })
    }
}


exports.deletePokemon = async(req, res) => {
    try{
        const pokemon = await Pokemon.findByIdAndDelete(req.params.id)
        res.status(204).json({message: "deleted", })
    }catch(err){
        res.status(500).json({message: err, })
    }
}