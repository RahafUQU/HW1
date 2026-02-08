import { Card } from "./Card.js";
import type{ CardOrganizer } from "./CardOrganizer.js";

export class newRecentMistakesFirstSorter implements CardOrganizer {

  organize(cards: Card[]): Card[] {

    const incorrectCards: Card[] = [];
    const correctCards: Card[] = [];

    for (const card of cards) {
      if (card.wasIncorrectLastRound()) {
        incorrectCards.push(card);
      } else {
        correctCards.push(card);
      }
    }

    return [...incorrectCards, ...correctCards];
  }
}