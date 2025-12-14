package api

import (
	"encoding/json"
	"net/http"

	"backend/game"
	"backend/transport"
)

var state = game.State{
	Players: []game.Player{},
	Status:  game.Lobby,
}

func AddPlayer(w http.ResponseWriter, r *http.Request) {
	var req transport.AddPlayerRequest
	err := json.NewDecoder(r.Body).Decode(&req)
	if err != nil {
		http.Error(w, "Невалидный JSON", http.StatusBadRequest)
		return
	}

	player := game.Player{
		ID:       len(state.Players),
		Name:     req.Name,
		Money:    1500,
		Position: 0,
	}

	state.Players = append(state.Players, player)

	json.NewEncoder(w).Encode(state)
}

func RollDice(w http.ResponseWriter, r *http.Request) {
	if len(state.Players) == 0 {
		http.Error(w, "Нет игроков", http.StatusBadRequest)
		return
	}

	game.RollDice(&state)
	json.NewEncoder(w).Encode(state)
}
