/* eslint-disable quotes */
const z = require("zod")

const movieScheme = z.object({
  title: z.string({
    invalid_type_error: "title must be a string",
    require_error: "all movies must have a title",
  }),
  year: z.number().int().min(1900).max(2025),
  director: z.string(),
  duration: z.number().positive(),
  poster: z.string().url({ message: "poster must be a valid URL" }),
  genre: z.array(
    z.enum([
      "Action",
      "Adventure",
      "Crime",
      "Comedy",
      "Drama",
      "Fantasy",
      "Horror",
      "Thriller",
      "Sci-Fi",
    ]),
    {
      required_error: "Movie genre is required.",
      invalid_type_error: "Movie genre must be an array of enum Genre",
    }
  ),
  rate: z.number().min(0).max(10).default(5),
})

function validateMovies(object) {
  return movieScheme.safeParse(object)
}

function validatePartialMovie(input) {
  return movieScheme.partial().safeParse(input)
}

module.exports = {
  validateMovies,
  validatePartialMovie,
}
