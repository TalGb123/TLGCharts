package main

import (
	"backend/internal/database"
	"backend/internal/server/routes"
	"log"
	"os"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found; using environment variables")
	}

	port := os.Getenv("SERVER_PORT")
	if port == "" {
		log.Fatal("PORT is not set")
	}

	if err := database.InitDB(); err != nil {
		log.Fatal("Failed to connect to database:", err)
	}

	r := gin.Default()
	r.Use(cors.New(cors.Config{
		AllowOrigins: []string{"http://localhost:" + os.Getenv("FRONT_PORT")},
		AllowMethods: []string{"GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"},
		AllowHeaders: []string{"Origin", "Content-Type", "Authorization"},
		AllowCredentials: true,
	}))

	routes.CandleRoutes(r)

	if err := r.Run(":" + port); err != nil {
		log.Fatal(err)
	}
}