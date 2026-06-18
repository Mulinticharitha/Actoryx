def factorial(number):
    if number < 0:
        return "Factorial does not exist for negative numbers"

    fact = 1

    for i in range(1, number + 1):
        fact *= i

    return fact