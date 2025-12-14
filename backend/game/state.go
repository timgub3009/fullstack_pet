package game

type GameStatus string

const (
	Lobby GameStatus = "lobby"
	Playing GameStatus = "playing"
	Finished GameStatus = "finished"
)

type State struct {
	Players []Player `json:"players"`
	CurrentPlayerIndex int `json:"currentPlayerIndex"`
	Dice [2]int `json:"dice"`
	Status GameStatus `json:"status"`
	WinnerID *int `json:"winnerId"`
}