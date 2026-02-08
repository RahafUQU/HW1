package JavaHw1;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {

        List<Card> cards = new ArrayList<>();
        cards.add(new Card("Card A", false));
        cards.add(new Card("Card B", true));
        cards.add(new Card("Card C", true));
        cards.add(new Card("Card D", false));

        System.out.println("Before:");
        System.out.println(cards);

        CardOrganizer organizer = new RecentMistakesFirstSorter();
        List<Card> organized = organizer.organize(cards);

        System.out.println("After:");
        System.out.println(organized);
    }
}