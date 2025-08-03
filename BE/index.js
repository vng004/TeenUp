import express from 'express'
import bodyParser from 'body-parser'
import 'dotenv/config'
import "./config/db.js"
import { router } from './routes/index.js'
const { PORT, VITE_URL } = process.env
import cors from 'cors'
const app = express()

app.use(cors({
    origin:VITE_URL,
    credentials:true 
}))
app.use(bodyParser.json());

router(app)

app.listen(PORT, () => {
    console.log(`Server is running ${PORT}`)
})