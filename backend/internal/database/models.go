package database

type Candle struct {
	Symbol string `gorm:"primaryKey;index" json:"symbol"`
	Interval string `gorm:"primaryKey;index" json:"interval"`
	Timestamp int64 `gorm:"primaryKey;autoIncrement:false" json:"time"`
	Open float64 `json:"open"`
	High float64 `json:"high"`
	Low float64 `json:"low"`
	Close float64 `json:"close"`
	Volume int64 `json:"volume"`
}