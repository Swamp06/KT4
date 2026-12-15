import Pet from "../models/Pet.js";
import fileService from "../services/fileService.js";

export default new class petController{
    async getPets(req , res){
        try {
            const pets = await Pet.find()
            res.status(200).json(pets)
        } catch (error) {
            console.log("Ошибка при получениие питомцев: " + error)
        }
        
    }
    async getPet(req , res){
        try {
            const {id} = req.params

            const pet = await Pet.findById(id)
            res.status(200).json(pet)
        } catch (error) {
            console.log("Ошибка при получениие питомца: " + error)
        }
        
    }
    async addPet(req,res){
        try {
            

             let imagesPath = [];
            if (req.files && req.files.images) {
                const files = Array.isArray(req.files.images)
                ? req.files.images
                : [req.files.images];

                for (const file of files) {
                let checkFile = await fileService.saveFile(file);
                imagesPath.push(checkFile);
                }
            }

            const {name , species , breed , age , images , status , userId } = req.body
            const pet = await Pet.create({name , species , breed , age , images:imagesPath , status , userId})
            res.status(200).json(pet)
        } catch (error) {
            console.log("Ошибка при добавлении питомца: " + error);
            
        }
    }
    async deletePet(req,res){
        try {
            const {id} = req.params
            const pet = await Pet.findByIdAndDelete(id)
            if (!pet) {
                res.send("Такой питомец не найден")
            }
            res.status(200).send(`Питомец ${id} успешо удален`)
        } catch (error) {
            console.log("Ошибка при удалении питомца: " + error);
            
        }
    }
    async updatepet(req,res){
        try {
            const {id} = req.params
            const {name , species , breed , age , images , status , userId} = req.body
            const pet = await Pet.findByIdAndUpdate(id , {name , species , breed , age , images , status , userId})
            if (!pet) {
                res.send("Такой питомец не найден")
            }
            res.status(200).json(pet)
        } catch (error) {
            console.log("Ошибка при обновлении питомца: " + error);
        }
    }
}