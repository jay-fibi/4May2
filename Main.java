import java.util.Scanner;

/**
 * Main.java
 * Console-based UI for the Java Calculator.
 */
public class Main {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Calculator calculator = new Calculator();

        System.out.println("==========================================");
        System.out.println("       Welcome to Java Calculator         ");
        System.out.println("==========================================");

        boolean running = true;

        while (running) {
            System.out.println("\nSelect an operation:");
            System.out.println("  1. Addition       (+)");
            System.out.println("  2. Subtraction    (-)");
            System.out.println("  3. Multiplication (*)");
            System.out.println("  4. Division       (/)");
            System.out.println("  5. Exit");
            System.out.print("\nEnter your choice (1-5): ");

            int choice;
            try {
                choice = Integer.parseInt(scanner.nextLine().trim());
            } catch (NumberFormatException e) {
                System.out.println("Invalid input. Please enter a number between 1 and 5.");
                continue;
            }

            if (choice == 5) {
                System.out.println("\nThank you for using Java Calculator. Goodbye!");
                running = false;
                break;
            }

            if (choice < 1 || choice > 5) {
                System.out.println("Invalid choice. Please select between 1 and 5.");
                continue;
            }

            double num1, num2;
            try {
                System.out.print("Enter first number: ");
                num1 = Double.parseDouble(scanner.nextLine().trim());

                System.out.print("Enter second number: ");
                num2 = Double.parseDouble(scanner.nextLine().trim());
            } catch (NumberFormatException e) {
                System.out.println("Invalid number entered. Please try again.");
                continue;
            }

            double result;
            String operation;

            try {
                switch (choice) {
                    case 1:
                        result = calculator.add(num1, num2);
                        operation = "+";
                        break;
                    case 2:
                        result = calculator.subtract(num1, num2);
                        operation = "-";
                        break;
                    case 3:
                        result = calculator.multiply(num1, num2);
                        operation = "*";
                        break;
                    case 4:
                        result = calculator.divide(num1, num2);
                        operation = "/";
                        break;
                    default:
                        System.out.println("Unexpected error. Please try again.");
                        continue;
                }
                System.out.printf("%nResult: %.2f %s %.2f = %.2f%n", num1, operation, num2, result);
            } catch (ArithmeticException e) {
                System.out.println(e.getMessage());
            }
        }

        scanner.close();
    }
}
