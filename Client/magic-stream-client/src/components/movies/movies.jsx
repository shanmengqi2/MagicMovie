import Movie from "../movie/Movie";

import React from 'react'

export const Movies = ({ movies, updateMovieReview, message }) => {
  return (
    <div className="container mt-4">
      <div className="row">
        {movies && movies.length > 0
          ? movies.map((movie) => (
            <Movie key={movie._id} movie={movie} updateMovieReview={updateMovieReview} />
          ))
          : <h2>{message}</h2>
        }
      </div>
    </div>
  )
}
