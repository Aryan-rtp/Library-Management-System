require("dotenv").config()
const app = require("./src/app")
const connectTODB = require("./src/db/db")
connectTODB()
app.listen(3000,()=>{
    console.log("Server Start At 3000")
})