from mcp.server.fastmcp import FastMCP
import programs

mcp = FastMCP("Python Programs")


@mcp.tool()
def check_even_odd(number: int):
    return programs.even_odd(number)


@mcp.tool()
def check_voting(age: int):
    return programs.voting(age)


@mcp.tool()
def compare_numbers(num1: float, num2: float):
    return programs.compare_numbers(num1, num2)


@mcp.tool()
def check_sign(number: float):
    return programs.check_sign(number)


@mcp.tool()
def arithmetic_operations(num1: float, num2: float):
    return programs.arithmetic_operations(num1, num2)


@mcp.tool()
def first_10_natural():
    return programs.first_10_natural()


@mcp.tool()
def first_n_natural(n: int):
    return programs.first_n_natural(n)


@mcp.tool()
def multiplication_table(number: int):
    return programs.multiplication_table(number)


@mcp.tool()
def multiplication_table_9():
    return programs.multiplication_table_9()


@mcp.tool()
def sum_of_digits(number: int):
    return programs.sum_of_digits(number)


@mcp.tool()
def factorial(number: int):
    return programs.factorial(number)


@mcp.tool()
def factors(number: int):
    return programs.factors(number)


@mcp.tool()
def prime_check(number: int):
    return programs.prime_check(number)


@mcp.tool()
def list_sum(numbers: list[int]):
    return programs.list_sum(numbers)


@mcp.tool()
def student_grade(name: str, maths: int, physics: int, chemistry: int):
    return programs.student_grade(name, maths, physics, chemistry)


@mcp.tool()
def read_csv_first_10(file_name: str):
    return programs.read_csv_first_10(file_name)


if __name__ == "__main__":
    mcp.run()