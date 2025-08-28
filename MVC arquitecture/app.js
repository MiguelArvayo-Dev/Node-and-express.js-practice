/* eslint-disable indent */
/* eslint-disable quotes */

import express from "express"
import { corsMiddleware } from "./middleware/cors.js"
import { moviesRouter } from "./routes/movies.js"

const app = express()
app.disable("x-powered-by")
app.use(express.json()) // middleware to read POST and parse json
app.use(corsMiddleware())
app.use("/movies", moviesRouter)

const PORT = process.env.port ?? 1234

app.listen(PORT, () => {
  console.log(`server listenting on http://localhost:${PORT}`)
})
