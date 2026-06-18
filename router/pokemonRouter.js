const {addpokemon,getall,getbyid, updatePokemon, deletePokemon} = require("../controller/pokemonController")
const express = require("express")
const router = express.Router()
const multer = require("multer")
const auth = require('../middleware/authMiddleware')

const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
       cb(null,"uploads/");
    },
    filename:(req,file,cb)=>{
        cb(null, Date.now() + "-"+ file.originalname)
    }
})

const upload = multer({
    storage
})

router.post("/add",auth, upload.single("image"),addpokemon)
router.get("/get",getall)
router.get("/get/:id",getbyid)
router.put("/update/:id", auth, updatePokemon)
router.delete("/delete/:id", auth, deletePokemon)


module.exports = router