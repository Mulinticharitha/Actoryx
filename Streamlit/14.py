import streamlit as st

st.title("Sum of List Elements")

numbers = st.text_input(
    "Enter numbers separated by commas",
    "10,20,30,40,50"
)

if st.button("Calculate Sum"):
    num_list = [int(x) for x in numbers.split(",")]
    st.write("List:", num_list)
    st.success(f"Sum = {sum(num_list)}")