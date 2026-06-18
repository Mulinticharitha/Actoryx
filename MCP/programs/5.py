def arithmetic_operations(num1, num2):
    result = {
        "Addition": num1 + num2,
        "Subtraction": num1 - num2,
        "Multiplication": num1 * num2
    }

    if num2 != 0:
        result["Division"] = num1 / num2
    else:
        result["Division"] = "Division by zero is not possible"

    return result