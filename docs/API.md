# API Documentation

## Base URL

```text
http://127.0.0.1:8080
```

## Health

```http
GET /health
```

The frontend treats an HTTP success response as AI Online.

## Chat completions

```http
POST /v1/chat/completions
Content-Type: application/json
```

Example:

```json
{
  "model": "qwen",
  "messages": [
    {
      "role": "system",
      "content": "You are a helpful assistant."
    },
    {
      "role": "user",
      "content": "Hello."
    }
  ],
  "temperature": 0.7,
  "max_tokens": 180
}
```

## Expected response structure

```json
{
  "choices": [
    {
      "message": {
        "content": "Hello! How can I help?"
      }
    }
  ]
}
```

## Frontend behavior

- Sends JSON using HTTP POST.
- Sends the selected agent's system prompt.
- May include user memory and uploaded document context.
- Sends up to 12 recent conversation messages.
- Reads `choices[0].message.content`.
- Displays a connection error if the request fails.

## Notes

This document describes the frontend's expected API contract.
It does not guarantee compatibility with every llama.cpp build.
