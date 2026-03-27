package routes

import (
	"github.com/gin-gonic/gin"
	controller "github.com/shanmengqi2/MagicStreamMovies/Server/MagicStreamMoviesServer/controllers"
	"github.com/shanmengqi2/MagicStreamMovies/Server/MagicStreamMoviesServer/middleware"
)

func SetupProtectedRoutes(router *gin.Engine) {
	router.Use(middleware.AuthMiddleware())
	router.GET("/movie/:imdb_id", controller.GetMovie())
	router.POST("/addmovie", controller.AddMovie())

	router.GET("/recommendedmovies", controller.GetRecommendedMovies())

}
