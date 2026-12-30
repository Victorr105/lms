import mongoose from 'mongoose';
import dotenv from 'dotenv'; dotenv.config();//dotenv configuration

async function databaseConnection () {
    try{

        const mongo_uri = process.env.MONGO_URI
        const connect = await mongoose.connect(mongo_uri)
        console.log("database connection was a success")

    }catch(error){
        console.error (error);
        process.exit(1);
    }
}

export default (databaseConnection);