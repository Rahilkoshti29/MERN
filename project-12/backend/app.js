import express from "express"
import "dotenv/config"
import connectDB from "./config/dbconfig.js"
import indexRoute from "./routes/indexRoute.js"
import cors from "cors" // for api integration 

const PORT = process.env.PORT || 1200

const app = express()
connectDB(process.env.MONGO_URI) // add this line only - calling the connect db function 

app.use(express.json())
app.use(cors()) // for api integration 
app.use("/", indexRoute)

app.listen(PORT, () =>
  console.log(`server started at http://localhost:${PORT}`))
