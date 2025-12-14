package main

import (
	"log"
	"net/http"

	"backend/api"
)

func main() {
	http.HandleFunc("/add-player", api.AddPlayer)
	http.HandleFunc("/roll-dice", api.RollDice)

	log.Println("Сервер запущен на :8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}
