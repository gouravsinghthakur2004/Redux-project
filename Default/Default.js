const products=require("../Model/Add")
const Data=require("../Menuapi")

const data =async()=>{
    await products.deleteMany({})
    await products.insertMany(Data)
}
module.exports=data