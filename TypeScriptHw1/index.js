import { Card } from "./Card.js";
import { newRecentMistakesFirstSorter } from "./newRecentMistakesFirstSorte.js";
const cards = [
    new Card("Card A", false),
    new Card("Card B", true),
    new Card("Card C", true),
    new Card("Card D", false),
];
console.log("Before:");
console.log(cards.map(c => c.toString()));
const organizer = new newRecentMistakesFirstSorter();
const organized = organizer.organize(cards);
console.log("After:");
console.log(organized.map(c => c.toString()));
//# sourceMappingURL=index.js.map