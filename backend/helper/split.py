def split(row):
    val = str(row.get("Year and Section","")).strip()
    if val:
        row["year"] = val[0]
        row["section"] = val[1:]
    return row
