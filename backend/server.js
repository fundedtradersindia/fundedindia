const express= require('express')
const cors= require('cors')

const app= express();

const PORT=3000;

app.listen(PORT,()=>{
    console.log("App is listening to the port:",PORT)
}) 