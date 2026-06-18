import streamlit as st

st.title("Multiplication Table")

num = st.number_input("Enter Number", step=1)

if st.button("Generate Table"):
    for i in range(1, 11):
        st.write(f"{int(num)} × {i} = {int(num)*i}")