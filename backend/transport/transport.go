package transport

type AddPlayerRequest struct {
	Name string `json:"name"`
}

type GameStateResponse struct {
	Players            any    `json:"players"`
	CurrentPlayerIndex int    `json:"currentPlayerIndex"`
	Dice               [2]int `json:"dice"`
	Status             string `json:"status"`
}
