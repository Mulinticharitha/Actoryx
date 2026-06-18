import streamlit as st

st.title("First 10 Natural Numbers")

if st.button("Show"):
    st.write(list(range(1, 11)))