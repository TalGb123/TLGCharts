package database

import (
	"github.com/glebarez/sqlite"
	"gorm.io/gorm"
	"gorm.io/gorm/clause"
)

var DB *gorm.DB

func InitDB() error {
	dsn := "tlgcharts.db?_pragma=journal_mode(WAL)&_pragma=busy_timeout(5000)"
	db, err := gorm.Open(sqlite.Open(dsn), &gorm.Config{})
	if err != nil {
		return err
	}

	if err := db.AutoMigrate(&Candle{}); err != nil {
		return err
	}

	DB = db
	return nil
}

func GetCandles(symbol, interval string, candles *[]Candle) error {
	return DB.Where("symbol = ? AND interval = ?", symbol, interval).
		Order("timestamp asc").
		Find(candles).Error
}

func SaveCandles(candles []Candle) error {
	return DB.Clauses(clause.OnConflict{DoNothing: true}).
		CreateInBatches(candles, 500).Error
}