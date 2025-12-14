package game

import "math/rand"

// Указатель *State тк я меняю оригинальный объект, а не копию
// Если не представить это как указатель, то изменения пропадут. Хочешь менять объект -> меняй указатель.

func RollDice(state *State) {
	// от 0 до 5, поэтому прибавляем единицу, чтобы получить 1 или 6.
	die1 := rand.Intn(6) + 1
	die2 := rand.Intn(6) + 1

	state.Dice = [2]int{die1, die2}

	//&, тк меняю состояние игрока, изменения не сохранятся без указателя

	player := &state.Players[state.CurrentPlayerIndex]

	if player.InJail {
		return
	}

	steps := die1 + die2
	oldPos := player.Position
	newPos := (oldPos + steps) % 40 // тк полей 40

	player.Position = newPos

	if oldPos+steps >= 40 {
		player.Money += 200
	}

	state.CurrentPlayerIndex = (state.CurrentPlayerIndex + 1) % len(state.Players)
}
