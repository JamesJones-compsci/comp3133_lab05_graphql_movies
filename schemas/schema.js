import { gql } from 'graphql-tag';

const movieSchema = gql`

  type Movie {
    id: ID!
    name: String!
    director_name: String!
    production_house: String!
    release_date: String!
    rating: Float!
    movie_age: Int
  }

  type Query {
    # Get all movies
    movies: [Movie]

    # Get movie by ID
    movie(id: ID!): Movie

    # Get movies by director name
    moviesByDirector(director_name: String!): [Movie]
  }

  type Mutation {
    # Insert new movie
    addMovie(
      name: String!
      director_name: String!
      production_house: String!
      release_date: String!
      rating: Float!
    ): Movie

    # Update movie
    updateMovie(
      id: ID!
      name: String
      director_name: String
      production_house: String
      release_date: String
      rating: Float
    ): Movie

    # Delete movie by ID
    deleteMovie(id: ID!): Movie
  }
`;

export default movieSchema;