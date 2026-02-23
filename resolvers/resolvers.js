import Movie from '../models/Movie.js';

const movieResolvers = {
  Query: {

    // Get all movies
    movies: async () => {
      return await Movie.find();
    },

    // Get movie by ID
    movie: async (_, { id }) => {
      return await Movie.findById(id);
    },

    // Get movies by director (using static method)
    moviesByDirector: async (_, { director_name }) => {
      return await Movie.findByDirector(director_name);
    }
  },

  Mutation: {

    // Insert new movie
    addMovie: async (_, args) => {
      const newMovie = new Movie(args);
      return await newMovie.save();
    },

    // Update movie
    updateMovie: async (_, { id, ...updates }) => {
      return await Movie.findByIdAndUpdate(
        id,
        updates,
        { new: true }
      );
    },

    // Delete movie
    deleteMovie: async (_, { id }) => {
      return await Movie.findByIdAndDelete(id);
    }
  }
};

export default movieResolvers;