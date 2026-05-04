import java.util.InputMismatchException;
import java.util.Scanner;

/**
 * Main.java
 *
 * Entry point for the console-based Java Calculator application.
 * Presents a simple menu-driven UI that lets the user perform
 * addition, subtraction, multiplication, and division until they
 * choose to exit.
 */
public class Main {

    // ANSI colour helpers for a friendlier console experience
    private static final String RESET  = "\u001B[0m";
    private static final String BOLD   = "\u001B[1m";
    private static final String CYAN   = "\u001B[36m";
    private static final String GREEN  = "\u001B[32m";
    private static final String RED    = "\u001B[31m";
    private static final String YELLOW = "\u001B[33m";

    public static void main(String[] args) {
        Calculator calculator = new Calculator();
        Scanner scanner       = new Scanner(System.in);

        printBanner();

        boolean running = true;
        while (running) {
            printMenu();

            int choice = readMenuChoice(scanner);

            switch (choice) {
                case 1 -> performOperation(scanner, calculator, "add");
                case 2 -> performOperation(scanner, calculator, "subtract");
                case 3 -> performOperation(scanner, calculator, "multiply");
                case 4 -> performOperation(scanner, calculator, "divide");
                case 5 -> {
                    System.out.println(CYAN + "\nThank you for using Java Calculator. Goodbye!" + RESET);
                    running = false;
                }
                default -> System.out.println(RED + "Invalid choice. Please enter a number between 1 and 5." + RESET);
            }
        }

        scanner.close();
    }

    // -------------------------------------------------------------------------
    // UI helpers
    // -------------------------------------------------------------------------

    /** Prints a welcome banner. */
    private static void printBanner() {
        System.out.println(CYAN + BOLD);
        System.out.println("╔══════════════════════════════════╗");
        System.out.println("║       Java Console Calculator    ║");
        System.out.println("╚══════════════════════════════════╝");
        System.out.println(RESET);
    }

    /** Prints the operation menu. */
    private static void printMenu() {
        System.out.println(YELLOW + "\n─── Select an Operation ───" + RESET);
        System.out.println("  1. Addition       (+)");
        System.out.println("  2. Subtraction    (-)");
        System.out.println("  3. Multiplication (×)");
        System.out.println("  4. Division       (÷)");
        System.out.println("  5. Exit");
        System.out.print(BOLD + "Your choice: " + RESET);
    }

    /**
     * Reads the user's menu selection safely, returning -1 on bad input
     * so the switch falls through to the default error message.
     */
    private static int readMenuChoice(Scanner scanner) {
        try {
            int choice = scanner.nextInt();
            scanner.nextLine(); // consume leftover newline
            return choice;
        } catch (InputMismatchException e) {
            scanner.nextLine(); // discard invalid token
            return -1;
        }
    }

    /**
     * Prompts for two operands, delegates to the appropriate
     * {@link Calculator} method, then prints the result.
     *
     * @param scanner    the shared Scanner instance
     * @param calculator the Calculator instance
     * @param operation  one of "add", "subtract", "multiply", "divide"
     */
    private static void performOperation(Scanner scanner, Calculator calculator, String operation) {
        double a = readDouble(scanner, "Enter first number : ");
        double b = readDouble(scanner, "Enter second number: ");

        try {
            double result = switch (operation) {
                case "add"      -> calculator.add(a, b);
                case "subtract" -> calculator.subtract(a, b);
                case "multiply" -> calculator.multiply(a, b);
                case "divide"   -> calculator.divide(a, b);
                default         -> throw new IllegalArgumentException("Unknown operation: " + operation);
            };

            String symbol = switch (operation) {
                case "add"      -> "+";
                case "subtract" -> "-";
                case "multiply" -> "×";
                case "divide"   -> "÷";
                default         -> "?";
            };

            // Format result: drop the trailing ".0" for whole numbers
            String resultStr = (result == Math.floor(result) && !Double.isInfinite(result))
                    ? String.valueOf((long) result)
                    : String.valueOf(result);

            System.out.println(GREEN + BOLD
                    + String.format("%n  %.6g %s %.6g = %s%n", a, symbol, b, resultStr)
                    + RESET);

        } catch (ArithmeticException e) {
            System.out.println(RED + "\n  " + e.getMessage() + RESET);
        }
    }

    /**
     * Reads a valid {@code double} from the user, re-prompting on invalid input.
     *
     * @param scanner the shared Scanner instance
     * @param prompt  the message displayed to the user
     * @return the parsed double value
     */
    private static double readDouble(Scanner scanner, String prompt) {
        while (true) {
            System.out.print(prompt);
            try {
                double value = Double.parseDouble(scanner.nextLine().trim());
                return value;
            } catch (NumberFormatException e) {
                System.out.println(RED + "  Invalid number. Please try again." + RESET);
            }
        }
    }
}
