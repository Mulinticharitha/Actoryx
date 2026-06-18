import streamlit as st
import math

st.title("Factorial")

num = st.number_input("Enter Number", min_value=0, step=1)

if st.button("Find Factorial"):
    st.success(f"Factorial = {math.factorial(int(num))}")