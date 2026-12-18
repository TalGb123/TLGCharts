package routes

import (
	"backend/internal/database"
	"backend/internal/providers"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func CandleRoutes(r *gin.Engine) {
	candles := r.Group("/candles")
	candles.GET("/:symbol", getCandlesHandler)
}

func getCandlesHandler(c *gin.Context) {
	symbol := strings.ToUpper(strings.TrimSpace(c.Param("symbol")))
	if symbol == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Symbol is required"})
		return
	}

	interval := c.DefaultQuery("interval", "1d")
	rangeStr := c.DefaultQuery("range", "1y")
	forceRefresh := c.Query("refresh") == "true"

	var candles []database.Candle

	if !forceRefresh {
		if err := database.GetCandles(symbol, interval, &candles); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Database error"})
			return
		}
	}

	if len(candles) == 0 {
		fetched, err := providers.FetchYahooCandles(symbol, interval, rangeStr)
		if err != nil {
			c.JSON(http.StatusBadGateway, gin.H{"error": err.Error()})
			return
		}
		if len(fetched) > 0 {
			if err := database.SaveCandles(fetched); err != nil {
				c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save candles"})
				return
			}
		}
		candles = fetched
	}

	c.JSON(http.StatusOK, candles)
}