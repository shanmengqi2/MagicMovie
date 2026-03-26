package main

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/shanmengqi2/MagicStreamMovies/Server/MagicStreamMoviesServer/routes"
)

func main() {

	router := gin.Default()
	router.GET("/hello", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"message": "Hello, MagicStreamMovies!",
		})
	})

	routes.SetupUnprotectedRoutes(router)
	routes.SetupProtectedRoutes(router)

	if err := router.Run(":8080"); err != nil {
		panic(err)
	}
}
