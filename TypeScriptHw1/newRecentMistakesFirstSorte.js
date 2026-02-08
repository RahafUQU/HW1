import { Card } from "./Card.js";
export class newRecentMistakesFirstSorter {
    organize(cards) {
        const incorrectCards = [];
        const correctCards = [];
        for (const card of cards) {
            if (card.wasIncorrectLastRound()) {
                incorrectCards.push(card);
            }
            else {
                correctCards.push(card);
            }
        }
        return [...incorrectCards, ...correctCards];
    }
}
//# sourceMappingURL=newRecentMistakesFirstSorte.js.map