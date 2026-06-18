def student_grade(name, maths, physics, chemistry):
    total = maths + physics + chemistry

    if total >= 270:
        grade = "A"
    elif total >= 240:
        grade = "B"
    elif total >= 180:
        grade = "C"
    else:
        grade = "D"

    return {
        "Student Name": name,
        "Total Marks": total,
        "Grade": grade
    }