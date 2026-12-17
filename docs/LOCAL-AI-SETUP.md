# Local AI Setup

## Expected environment

The development workspace uses:

- llama.cpp
- Qwen 0.5B Q4 GGUF
- Port `8080`

Example model path:

```text
~/AgentForge/models/qwen-0.5b-q4.gguf
```

## Server requirements

The server must expose:

```text
GET /health
POST /v1/chat/completions
```

The frontend sends:

```json
{
  "model": "qwen",
  "messages": [],
  "temperature": 0.7,
  "max_tokens": 180
}
```

## Start the server

Build or install llama.cpp for your device first.

Locate the executable:

```bash
find ~/AgentForge/llama.cpp -type f -name llama-server
```

Check supported options:

```bash
llama-server --help
```

Start the server with the model path and port 8080 using the
options supported by your installed version. Configure its model
alias to `qwen` if required by that version.

## Check health

```bash
curl http://127.0.0.1:8080/health
```

## Troubleshooting

- Confirm the server process is running.
- Confirm the model file exists.
- Confirm port 8080 is available.
- Check the server logs.
- Confirm the model alias is `qwen`.
- Check CORS and browser network restrictions.

Do not expose an unauthenticated inference server to an untrusted
network.
