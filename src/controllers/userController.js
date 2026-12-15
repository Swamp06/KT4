import User from "../models/User.js";
import passwordServices from "../services/passwordServices.js";
import tokenService from "../services/tokenService.js";
import fileService from "../services/fileService.js";

export default new class userController{
    async register(req , res){
        try {
            let fileName = null;

            if (req.files && req.files.avatar) {
                fileName = await fileService.saveFile(req.files.avatar);
            }


            const {firstname , lastname , email , password , avatar} = req.body
            
        if (!firstname || !lastname || !email || !password) {
            return res.json({message: "Заполните все поля"})
        }

        const twin = await User.findOne({email})
        
        if (twin) {
            return res.json({message: "email занят"})
        }
        const hash = await passwordServices.hashPassword(password)
        
        const user = await User.create({
            firstname , 
            lastname , 
            email , 
            password:hash,
            avatar:fileName,
        })
        const token = tokenService.generateToken(user._id)
        res.json({
            token,
            user:{
                firstname:user.firstname , 
                lastname:user.lastname , 
                email:user.email , 
                avatar:user.avatar,
            }
        })
        } catch (error) {
            res.send("Ошибка при регистрации" + error)
        }
        
    }

    async login(req , res){
        try {
            const {email , password} = req.body

            if (!email || !password) {
                return res.json({message: "Email и пароль обязательны"})
            }

            const user = await  User.findOne({email}).select("+password")

            if (!user) {
                return res.json({message: "Неверные данные"})
            }

            const compare = await passwordServices.comparePassword(password , user.password)

            if (!compare) {
                return res.json({message: "Неверные данные"})
            }
            const token = tokenService.generateToken(user._id)

            res.json({
                token,
                user:{
                    firstname: user.firstname,
                    lastname: user.lastname,
                    email: user.email,
                    avatar: user.avatar,
                    role: user.role
                }
            })
        } catch (error) {
            res.send("Ошибка при входе" + error)
        }
    }

    async getProfile(req,res){
        
        try {
            const {id} = req.params

            const profile = await User.findById(id)
            res.status(200).json(profile)  
        } catch (error) {
            res.send("Ошибка при получении профиля" + error)
        }
    }
    async patchProfile(req,res){
        
        try {
            const {id} = req.params
            const {firstname , lastname , email , password , avatar} = req.body
            const profile = await User.findByIdAndUpdate(id , {firstname , lastname , email , password , avatar})
            res.status(200).json(profile)  
        } catch (error) {
            res.send("Ошибка при получении профиля" + error)
        }
    }
}