import streamlit as st

st.title("Table of 9")

if st.button("Show Table"):
    for i in range(1, 11):
        st.write(f"9 × {i} = {9*i}")