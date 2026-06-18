import streamlit as st

st.title("Greatest of Two Numbers")

a = st.number_input("First Number")
b = st.number_input("Second Number")

if st.button("Find Greatest"):
    st.success(f"Greatest Number: {max(a, b)}")
