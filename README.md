# Java Calculator

A simple console-based Java Calculator application that supports basic arithmetic operations.

## Features

- ➕ Addition
- ➖ Subtraction
- ✖️ Multiplication
- ➗ Division (with division-by-zero error handling)

## Files

| File | Description |
|------|-------------|
| `Calculator.java` | Core calculator class with arithmetic methods |
| `Main.java` | Console UI for user interaction |

## How to Run

### Compile
```bash
javac Calculator.java Main.java
```

### Run
```bash
java Main
```

## Example Usage

```
==========================================
       Welcome to Java Calculator         
==========================================

Select an operation:
  1. Addition       (+)
  2. Subtraction    (-)
  3. Multiplication (*)
  4. Division       (/)
  5. Exit

Enter your choice (1-5): 1
Enter first number: 10
Enter second number: 5

Result: 10.00 + 5.00 = 15.00
```

## Error Handling

- Division by zero is caught and a friendly error message is displayed.
- Invalid input (non-numeric) is handled gracefully without crashing.
