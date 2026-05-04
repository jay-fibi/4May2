/**
 * Calculator.java
 *
 * A utility class that encapsulates the four basic arithmetic operations.
 * Each method performs input validation and throws appropriate exceptions
 * so that the caller (Main) can handle them gracefully.
 */
public class Calculator {

    /**
     * Adds two numbers.
     *
     * @param a the first operand
     * @param b the second operand
     * @return the sum of a and b
     */
    public double add(double a, double b) {
        return a + b;
    }

    /**
     * Subtracts the second number from the first.
     *
     * @param a the minuend
     * @param b the subtrahend
     * @return the difference (a - b)
     */
    public double subtract(double a, double b) {
        return a - b;
    }

    /**
     * Multiplies two numbers.
     *
     * @param a the first factor
     * @param b the second factor
     * @return the product of a and b
     */
    public double multiply(double a, double b) {
        return a * b;
    }

    /**
     * Divides the first number by the second.
     *
     * @param a the dividend
     * @param b the divisor (must not be zero)
     * @return the quotient (a / b)
     * @throws ArithmeticException if b is zero
     */
    public double divide(double a, double b) {
        if (b == 0) {
            throw new ArithmeticException("Error: Division by zero is not allowed.");
        }
        return a / b;
    }
}
