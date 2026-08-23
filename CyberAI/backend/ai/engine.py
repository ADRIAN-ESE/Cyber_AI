import os

from google import genai
from google.genai import types

from .prompts import SYSTEM_PROMPT


class CyberAIEngine:

    def __init__(self):

        api_key = os.getenv("GEMINI_API_KEY")

        if not api_key:
            raise ValueError(
                "GEMINI_API_KEY was not found."
            )

        self.client = genai.Client(api_key=api_key)

        self.models = [
            "gemini-3.7-flash",
            "gemini-3.6-flash",
            "gemini-3.5-flash-lite"
        ]

    def ask(self, user_message: str, history=None) -> str:

        if history is None:
            history = []

        conversation = []

        for message in history:
            conversation.append({
                "role": message["role"],
                "parts": [
                    {
                        "text": message["content"]
                    }
                ]
            })

        conversation.append({
            "role": "user",
            "parts": [
                {
                    "text": user_message
                }
            ]
        })

        last_error = None

        for model in self.models:

            try:

                print(f"Trying model: {model}")

                response = self.client.models.generate_content(

                    model=model,

                    contents=conversation,

                    config=types.GenerateContentConfig(
                        system_instruction=SYSTEM_PROMPT
                    )
                )

                print(f"Successful model: {model}")

                return response.text

            except Exception as error:

                print(f"{model} failed: {error}")

                last_error = error

                continue

        raise RuntimeError(
            f"All Gemini models failed. Last error: {last_error}"
        )