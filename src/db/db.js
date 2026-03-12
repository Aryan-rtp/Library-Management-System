const mongoose = require("mongoose")

async function connectTODB(){
    try{
        await mongoose.connect(process.env.MONGOO_DB)
        console.log("DATABASE Connected")
    }
    catch(err){
        console.log(`THERE ARE SOME THING WRONG : ${err}`)
    }
}

module.exports = connectTODB