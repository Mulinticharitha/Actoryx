def multiplication_table(number):
    table = []

    for i in range(1, 11):
        table.append(f"{number} x {i} = {number * i}")

    return table