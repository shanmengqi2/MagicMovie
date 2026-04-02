import React from 'react'
import { useState, useEffect } from 'react'
import axiosClient from "../../api/axiosConfig"
import { Movies } from '../movies/movies'
import Spinner from '../spinner/Spinner';


export const Home = ({ updateMovieReview }) => {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState()

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true)
      setMessage("")
      try {
        const response = await axiosClient.get('/movies')
        setMovies(response.data)
        if (response.data.length === 0) {
          setMessage("There are currently no movies available")
        }
      } catch (error) {
        console.error("Error fetching movies:", error)
        setMessage("")
      } finally {
        setLoading(false)

      }
    }
    fetchMovies()
  }, [])

  return (
    <>
      {loading ? (
        <Spinner />
      ) : <Movies movies={movies} message={message} updateMovieReview={updateMovieReview} />}
    </>
  )
}
