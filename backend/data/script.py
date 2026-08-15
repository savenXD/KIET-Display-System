import os
import json
import logging
from google.oauth2 import service_account
from googleapiclient.discovery import build

logger = logging.getLogger("uvicorn.error")
SCOPES = ['https://www.googleapis.com/auth/spreadsheets.readonly']

def sheetsservice():
    creds_raw = os.getenv("GOOGLE_CREDS_JSON")
    if not creds_raw:
        logger.error("GOOGLE_CREDS_JSON environment variable is missing or empty.")
        return None
    try:
        info = json.loads(creds_raw)
        creds = service_account.Credentials.from_service_account_info(
            info,
            scopes=SCOPES
        )
        return build("sheets", "v4", credentials=creds)
    except Exception as e:
        logger.error(f"Failed to initialize Google Sheets service: {e}")
        return None

def fetchdata():
    try:
        service = sheetsservice()
        if not service:
            return []
        sheet_ids = [
            "1FZfEKQdT77R_fVPvYL-OQ9hhORCxgnnwsX1FQ3l04Fg",
            "1Um4yUXDZeLsgiDrbbBsXQr13N1LWBTBn_5_v9jpjPjE",
            "1Na-2uu16ULmKzJh6iuX0bPonuByK9EF093N5YrOxc74",
            "1PH59p-G_Hn2x3gxo0vwjNYWSmlWWEXiV62Luizyp8WE"
        ]
        data = []
        for sid in sheet_ids:
            try:
                meta = service.spreadsheets().get(spreadsheetId=sid).execute()
                for sheet in meta.get("sheets", []):
                    tab_name = sheet["properties"]["title"]
                    result = service.spreadsheets().values().get(
                        spreadsheetId=sid,
                        range=tab_name
                    ).execute()
                    values = result.get("values", [])
                    if values:
                        data.extend(values)
            except Exception as err:
                logger.error(f"Error fetching spreadsheet {sid}: {err}")
        return data
    except Exception as e:
        logger.error(f"Critical error in fetchdata: {e}")
        return []

def fetchledcontent():
    try:
        service = sheetsservice()
        if not service:
            return []
        sid = "1OG7Q0gVIjua8LXH5xB7ySO9NIxpFjpwsFRTb2sdqBDs"
        data = []
        meta = service.spreadsheets().get(spreadsheetId=sid).execute()
        for sheet in meta.get("sheets", []):
            tab_name = sheet["properties"]["title"]
            result = service.spreadsheets().values().get(spreadsheetId=sid, range=tab_name).execute()
            values = result.get("values", [])
            if values:
                data.extend(values)
        return data
    except Exception as e:
        logger.error(f"Error in fetchledcontent: {e}")
        return []

def fetchnews():
    try:
        service = sheetsservice()
        if not service:
            return []
        sid = "1ZPch3RDwqI4W2RyMecvUWRzjNxWy9bOeJ6vWTWLMRV4"
        data = []
        meta = service.spreadsheets().get(spreadsheetId=sid).execute()
        for sheet in meta.get("sheets", []):
            tab_name = sheet["properties"]["title"]
            result = service.spreadsheets().values().get(spreadsheetId=sid, range=tab_name).execute()
            values = result.get("values", [])
            if values:
                data.extend(values)
        return data
    except Exception as e:
        logger.error(f"Error in fetchnews: {e}")
        return []