const express=require("express")
const cors = require("cors")
const mongoose=require("mongoose")

const app=express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.post("/create", (request,response)=>{
    const name=request.body.name
    const gender=request.body.gender
    const bloodg=request.body.bloodg
    const mobileno=parseInt(request.body.mobileno)
    const pinno=parseInt(request.body.pinno)
    
    
    response.json({ "Name": name,"gender":gender, "bloodg":bloodg,"mobileno":mobileno,"pinno":pinno })

})

app.listen(4000,()=>{
    console.log("server is running")
})