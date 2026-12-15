import express from "express"
import connect from "./src/config/db.js"
import { userRouter } from "./src/routers/userRouter.js"
import fileUpload from "express-fileupload";
import path from "path";
import { fileURLToPath } from "url";
import { petRouter } from "./src/routers/petRouter.js";

const __filename = fileURLToPath(import.meta.url)
const __dirname  = path.dirname(__filename)

const app = express()
app.use(fileUpload({}))
app.use('/uploads' , express.static(path.resolve(__dirname,"uploads")))
app.use(express.json())
app.use("/api/pets" , petRouter)
app.use("/api/user" , userRouter)
connect()

const PORT = 5000

app.listen(PORT , ()=>{
    console.log("Сервер успешно запущен:" , "http://localhost:5000");
    
})