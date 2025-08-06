import dotenv from "dotenv";
import connectDB from "./db/index.js";
import { app } from "./app.js";

dotenv.config({path: './.env'})

connectDB()
.then( (response) => {
    app.listen( process.env.PORT || 8000 , () => {
        console.log(`server is running at port ${process.env.PORT}`)
    })
} )
.catch( (error) => {
    console.log("mongoDB Connection failed: ", error);
} )














// import express from "express"
// const app = express();
// ( async () => {
//     try {
//         const DB = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
//         app.on("error", (error) => {
//             console.log("ERROR: ", error);
//             throw error;
//         })

//         app.listen(process.env.PORT, (req, res) => {
//             console.log(`app is listening on port ${process.env.PORT}`);
//         })
//     } catch (error) {
//         console.log("ERROR: " ,error);
//         throw error;
//     }
// } )()