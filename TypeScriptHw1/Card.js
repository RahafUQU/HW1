export class Card {
    question;
    incorrectLastRound;
    constructor(question, incorrectLastRound) {
        this.question = question;
        this.incorrectLastRound = incorrectLastRound;
    }
    wasIncorrectLastRound() {
        return this.incorrectLastRound;
    }
    toString() {
        return this.question + (this.incorrectLastRound ? ":false" : ":true");
    }
}
//# sourceMappingURL=Card.js.map