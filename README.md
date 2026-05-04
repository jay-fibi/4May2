# Java Console Calculator

A clean, well-structured Java console application that performs the four basic arithmetic operations: **addition**, **subtraction**, **multiplication**, and **division**.

---

## Project Structure

```
.
├── README.md
└── src/
    ├── Calculator.java   # Core arithmetic logic
    └── Main.java         # Console UI & entry point
```

---

## Features

| Feature | Detail |
|---|---|
| Addition | `a + b` |
| Subtraction | `a - b` |
| Multiplication | `a × b` |
| Division | `a ÷ b` with division-by-zero guard |
| Input validation | Re-prompts on non-numeric input |
| Coloured output | ANSI colours for a friendlier terminal experience |

---

## Requirements

- **Java 14+** (uses switch expressions)
- No external dependencies

---

## Compile & Run

```bash
# 1. Compile both source files
javac src/Calculator.java src/Main.java -d out

# 2. Run the application
java -cp out Main
```

---

## Example Session

```
╔══════════════════════════════════╗
║       Java Console Calculator    ║
╚══════════════════════════════════╝

─── Select an Operation ───
  1. Addition       (+)
  2. Subtraction    (-)
  3. Multiplication (×)
  4. Division       (÷)
  5. Exit
Your choice: 1
Enter first number : 12
Enter second number: 7.5

  12.0000 + 7.50000 = 19

─── Select an Operation ───
Your choice: 4
Enter first number : 10
Enter second number: 0

  Error: Division by zero is not allowed.
```

---

## Error Handling

| Scenario | Behaviour |
|---|---|
| Division by zero | Throws `ArithmeticException`; caught and displayed as a friendly message |
| Non-numeric input | `NumberFormatException` caught; user is re-prompted |
| Invalid menu choice | Displays an error and re-shows the menu |

---

## License

MIT
