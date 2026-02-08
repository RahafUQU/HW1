export class Card {
  question: string;
  incorrectLastRound: boolean;

  constructor(question: string, incorrectLastRound: boolean) {
    this.question = question;
    this.incorrectLastRound = incorrectLastRound;
  }

  wasIncorrectLastRound(): boolean {
    return this.incorrectLastRound;
  }

  toString(): string {
    return this.question + (this.incorrectLastRound ? ":false" : ":true");
  }
}
