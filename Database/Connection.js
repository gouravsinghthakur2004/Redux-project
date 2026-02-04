const mongoose=require('mongoose')
const db = "mongodb+srv://gourav:1234@cluster0.qumrlbz.mongodb.net/?appName=Cluster0"
mongoose.connect(db,{}).then(()=>console.log("connection start")).catch((error)=>console.log(error.message)) 
                                                                                               