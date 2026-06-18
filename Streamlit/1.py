import streamlit as st

st.title("Check Even or Odd")

num = st.number_input("Enter a number", step=1)

if st.button("Check"):
    if num % 2 == 0:
        st.success("Even Number")
    else:
        st.error("Odd Number")