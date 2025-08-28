/* eslint-disable quotes */
import { Router } from "express"
import { READJSON } from "../utils.js"
import { validateMovies, validatePartialMovie } from "../schemes/movieScheme.js"
const movies = READJSON("./movies.json")

export const moviesRouter = Router()

moviesRouter.get("/", (req, res) => {
  const { genre } = req.query
  if (genre) {
    const filteredMovies = movies.filter((movie) =>
      movie.genre.some((g) => g.toLowerCase() === genre.toLocaleLowerCase())
    )

    return res.json(filteredMovies)
  }
  res.json(movies)
})

moviesRouter.get("/:id", (req, res) => {
  const { id } = req.params
  const movieID = movies.find((movie) => movie.id === id)
  if (movieID) return res.json(movieID)

  res.status(404).json({ message: "movie not found" })
})

moviesRouter.post("/", (req, res) => {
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

moviesRouter.patch("/:id", (req, res) => {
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

moviesRouter.delete("/:id", (req, res) => {
  const { id } = req.params
  const movieIndex = movies.findIndex((movie) => movie.id === id)

  if (movieIndex === -1) {
    return res.status(404).json({ message: "Movie not found" })
  }

  movies.splice(movieIndex, 1)

  return res.json({ message: "Movie deleted" })
})
