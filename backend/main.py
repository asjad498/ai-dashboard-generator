from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import requests

from fastapi.responses import StreamingResponse
import json

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PromptRequest(BaseModel):
    prompt: str
    model: str


@app.get("/")
def home():
    return {
        "message": "AI Backend Running"
    }


@app.post("/generate")
def generate_response(data: PromptRequest):

    def stream_generator():

        response = requests.post(
            "http://localhost:11434/api/generate",
            json={
                "model": data.model,
                "prompt": data.prompt,
                "stream": True
            },
            stream=True
        )

        for line in response.iter_lines():

            if line:

                decoded_line = line.decode("utf-8")

                try:

                    json_data = json.loads(decoded_line)

                    chunk = json_data.get("response", "")

                    yield chunk

                except:
                    pass

    return StreamingResponse(
        stream_generator(),
        media_type="text/plain"
    )