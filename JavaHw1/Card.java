package JavaHw1;

public class Card {
    private String question;
    private boolean incorrectLastRound;

    public Card(String question, boolean incorrectLastRound) {
        this.question = question;
        this.incorrectLastRound = incorrectLastRound;
    }

    public boolean wasIncorrectLastRound() {
        return incorrectLastRound;
    }

    public String getQuestion() {
        return question;
    }

    public String toString() {
        return question + (incorrectLastRound ? ":false" : ":true");
    }
    
}
