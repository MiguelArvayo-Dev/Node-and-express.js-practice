/* eslint-disable indent */
/* eslint-disable quotes */

import express from "express"
import { validateMovies, validatePartialMovie } from "./schemes/movieScheme.js"
import { createRequire } from "node:module"
const require = createRequire(import.meta.url)
const movies = require("./movies.json")

const ACCEPTED_ORIGINS = [
  "http://localhost:8080",
  "http://localhost:1234",
  "https://movies.com",
  "https://midu.dev",
]

const app = express()
app.disable("x-powered-by")
app.use(express.json()) // middleware to read POST and parse json

app.get("/", (req, res) => {
  res.json({ message: "Hola mundo" })
})

app.get("/movies", (req, res) => {
  const origin = req.header("origin")
  if (ACCEPTED_ORIGINS.includes(origin) || !origin) {
    res.header("Access-Control-Allow-Origin", origin)
  }

  const { genre } = req.query
  if (genre) {
    const filteredMovies = movies.filter((movie) =>
      movie.genre.some((g) => g.toLowerCase() === genre.toLocaleLowerCase())
    )

    return res.json(filteredMovies)
  }
  res.json(movies)
})

app.options("/movies/:id", (req, res) => {
  const origin = req.header("origin")
  if (ACCEPTED_ORIGINS.includes(origin) || !origin) {
    res.header("Access-Control-Allow-Origin", origin)
    res.header("Access-Control-Allow-Methods", "DELETE, PATCH, GET, POST")
  }

  res.send(200)
})

app.get("/movies/:id", (req, res) => {
  const { id } = req.params
  const movieID = movies.find((movie) => movie.id === id)
  if (movieID) return res.json(movieID)

  res.status(404).json({ message: "movie not found" })
})

app.get("/movies/genre=", (req, res) => {
  const { id } = req.params
  const movieID = movies.find((movie) => movie.id === id)
  if (movieID) return res.json(movieID)

  res.status(404).json({ message: "movie not found" })
})

app.post("/movies", (req, res) => {
  const result = validateMovies(req.body)

  if (result.error) {
    return res.status(404).json({ error: JSON.parse(result.error.message) })
  }

  const newMovie = {
    id: crypto.randomUUID(),
    ...result.data,
  }

  movies.push(newMovie)
  res.status(201).json(newMovie)
})

app.patch("/movies/:id", (req, res) => {
  const result = validatePartialMovie(req.body)

  if (!result.success) {
    return res.status(400).json({ error: JSON.parse(result.error.message) })
  }

  const { id } = req.params
  const movieIndex = movies.findIndex((movie) => movie.id === id)

  if (movieIndex === -1) {
    return res.status(404).json({ message: "Movie not found" })
  }

  const updateMovie = {
    ...movies[movieIndex],
    ...result.data,
  }

  movies[movieIndex] = updateMovie

  return res.json(updateMovie)
})

app.delete("/movies/:id", (req, res) => {
  const origin = req.header("origin")
  if (ACCEPTED_ORIGINS.includes(origin) || !origin) {
    res.header("Access-Control-Allow-Origin", origin)
  }
  const { id } = req.params
  const movieIndex = movies.findIndex((movie) => movie.id === id)

  if (movieIndex === -1) {
    return res.status(404).json({ message: "Movie not found" })
  }

  movies.splice(movieIndex, 1)

  return res.json({ message: "Movie deleted" })
})

const PORT = process.env.port ?? 1234

app.listen(PORT, () => {
  console.log(`server listenting on http://localhost:${PORT}`)
})
