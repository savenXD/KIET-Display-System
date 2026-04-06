def conv(rows):
    if not rows:
        return []
    headers = rows[0]
    data_rows = rows[1:]
    json_data = []

    for row in data_rows:
        item = dict(zip(headers, row))
        json_data.append(item)
    return json_data
