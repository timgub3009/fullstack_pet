package game

// struct - структура данных, аналог interface + class
// теги сериализации говорят как записывать struct в json: Player{ID:1} => {"id": 1}

/** Тип игрока */
type Player struct {
	ID int `json:"id"`
	Name string `json:"name"`
	Money int `json:"money"`
	Position int `json:"position"`
	Properties []int `json:"properties"`
	InJail bool `json:"inJail"`
	JailTurns int `json:"jailTurns"`
}

