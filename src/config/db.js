import mongoose from "mongoose";

export default async function connect() {
    try {
        await mongoose.connect("mongodb://localhost:27017/pet")
        console.log("Успешное подключение к базе данных");
        
    } catch (error) {
        console.log("Не удалось подключиться к базе данных: " + error);
    }
}