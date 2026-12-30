import express from 'express';
import dotenv from 'dotenv'; dotenv.config()//dontenv configuration 
import databaseConnection from './src/configurations/dbConnection.js';
// express app
const app = express();
app.use(express.json({}));
// importing port
const port = process.env.PORT || 9000

console.log(port)
//routes
//testRoute
app.get("/", (req, res) => {
  res.send({
    message: "This is the test route ",
  });
});

//database fucntion calling 
databaseConnection().then(()=>{
    app.listen(port , ()=>{
        console.log(`Express app running successfully on http://localhost/${port}`);
    })
})

.catch((error)=>{
    console.error(`error with the app`.error);
})
