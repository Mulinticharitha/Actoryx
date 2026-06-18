import pandas as pd

def read_csv_first_10(file_name):
    data = pd.read_csv(file_name)
    return data.head(10).to_dict(orient="records")