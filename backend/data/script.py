import os
import json
from google.oauth2 import service_account
from googleapiclient.discovery import build
SCOPES = ['https://www.googleapis.com/auth/spreadsheets.readonly']
def sheetsservice():
    info = json.loads(os.getenv("GOOGLE_CREDS_JSON"))
    creds = service_account.Credentials.from_service_account_info(
        info,
        scopes=SCOPES
    )
    return build("sheets", "v4", credentials=creds)
def fetchdata():
    service = sheetsservice()
    sheet_ids = [
        "1FZfEKQdT77R_fVPvYL-OQ9hhORCxgnnwsX1FQ3l04Fg",
        "1Um4yUXDZeLsgiDrbbBsXQr13N1LWBTBn_5_v9jpjPjE",
        "1Na-2uu16ULmKzJh6iuX0bPonuByK9EF093N5YrOxc74",
        "1PH59p-G_Hn2x3gxo0vwjNYWSmlWWEXiV62Luizyp8WE"
    ]
    data = []
    for sid in sheet_ids:
        meta = service.spreadsheets().get(
            spreadsheetId=sid
        ).execute()
        for sheet in meta["sheets"]:
            tab_name = sheet["properties"]["title"]
            result = service.spreadsheets().values().get(
                spreadsheetId=sid,
                range=tab_name
            ).execute()
            values = result.get("values", [])
            if values:
                data.extend(values)
    return data

def fetchledcontent():
    service = sheetsservice()
    sid = "1OG7Q0gVIjua8LXH5xB7ySO9NIxpFjpwsFRTb2sdqBDs"
    data = []
    meta = service.spreadsheets().get(spreadsheetId=sid).execute()
    for sheet in meta["sheets"]:
        tab_name = sheet["properties"]["title"]
        result = service.spreadsheets().values().get(spreadsheetId=sid, range=tab_name).execute()
        values = result.get("values", [])
        if values:
            data.extend(values)
    return data

def fetchnews():
    service = sheetsservice()
    sid = "1ZPch3RDwqI4W2RyMecvUWRzjNxWy9bOeJ6vWTWLMRV4"
    data = []
    meta = service.spreadsheets().get(spreadsheetId=sid).execute()
    for sheet in meta["sheets"]:
        tab_name = sheet["properties"]["title"]
        result = service.spreadsheets().values().get(spreadsheetId=sid, range=tab_name).execute()
        values = result.get("values", [])
        if values:
            data.extend(values)
    return data