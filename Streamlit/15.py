import streamlit as st

st.title("Student Grade Calculator")

marks = st.number_input(
    "Enter Marks",
    min_value=0.0,
    max_value=100.0
)

if st.button("Calculate Grade"):
    if marks >= 90:
        grade = "A"
    elif marks >= 75:
        grade = "B"
    elif marks >= 60:
        grade = "C"
    elif marks >= 40:
        grade = "D"
    else:
        grade = "F"

    st.success(f"Grade = {grade}")