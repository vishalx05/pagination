const express=require("express")
const paginationRoute=require("./routes/pagination.route")
const app=express()

const cors=require("cors")
app.use(cors())
app.use("/api/v1/pagination",paginationRoute)


app.listen(5500,()=>{
    console.log("server is running ...")
})