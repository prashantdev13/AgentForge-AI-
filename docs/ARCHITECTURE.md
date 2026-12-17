# AgentForge Architecture

## Components

1. React frontend
2. Browser localStorage
3. Local HTTP inference endpoint
4. llama.cpp server
5. Qwen GGUF model

## Request lifecycle

1. The user selects an agent.
2. The user submits a message.
3. The frontend creates a system prompt from the selected persona.
4. Optional local memory and document text are appended.
5. The frontend sends a chat completion request.
6. The response is read from `choices[0].message.content`.
7. The assistant response is saved in frontend state and localStorage.

## Local persistence

| Key | Purpose |
|---|---|
| `af_messages` | Conversation history |
| `af_memory` | User context memory |

Both values are stored using browser localStorage.

## Conversation context

The frontend sends the most recent 12 messages in a request.
The document context is limited to 10,000 characters.

## Inference endpoints

- `GET /health`
- `POST /v1/chat/completions`

## Important limitations

- API URL is currently hardcoded to `127.0.0.1:8080`.
- The frontend does not include a model download manager.
- Agent personas are prompt-based.
- LocalStorage is not encrypted.
- Android loopback connectivity requires device-level validation.
