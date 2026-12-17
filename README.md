<div align="center">

# ✦ AgentForge AI

### Your Local AI Workspace.

A multi-agent AI assistant powered by local inference with
React, Capacitor, llama.cpp and Qwen.

**Private-by-design local workflow · Multiple AI agents · Android integration**

[Features](#features) · [Installation](#installation) ·
[Architecture](#architecture) · [Documentation](#documentation)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Capacitor](https://img.shields.io/badge/Capacitor-9-119EFF?logo=capacitor&logoColor=white)
![License](https://img.shields.io/badge/License-Not%20specified-lightgrey)
![Platform](https://img.shields.io/badge/Platform-Web%20%7C%20Android-blue)

</div>

---

## Overview

AgentForge AI is a local AI workspace designed to connect a
React-based interface to a locally running llama.cpp inference
server.

The application provides multiple specialized agent personas,
conversation history, editable local memory and text-file context.

The current frontend uses an OpenAI-compatible chat completions
API exposed by the local inference server.

> The frontend repository does not bundle the model weights or
> the llama.cpp source/build. These must be installed separately.

## Features

- **Six agent personas:** General, Coding, Research, Teacher,
  Security and Planner.
- **Local inference integration:** Connects to a llama.cpp server.
- **Conversation persistence:** Chat history saved in browser
  localStorage.
- **Local context memory:** User-provided context saved locally.
- **Text-file context:** Attach TXT, Markdown, CSV and JSON files.
- **Responsive interface:** React application with Capacitor
  Android project integration.
- **Server status:** Checks the local health endpoint periodically.
- **Conversation controls:** Start a new conversation or clear history.

## Technology Stack

| Component | Technology |
|---|---|
| UI | React 19 |
| Build system | Vite 8 |
| Mobile integration | Capacitor 9 |
| AI inference | llama.cpp |
| Model | Qwen 0.5B Q4 GGUF |
| API format | OpenAI-compatible chat completions |
| Linting | Oxlint |
| Android build | Gradle, Java 21 |

## Agent Personas

| Agent | Purpose |
|---|---|
| General | General-purpose assistance |
| Coding | Software development and debugging |
| Research | Research and analysis |
| Teacher | Step-by-step learning |
| Security | Defensive security review |
| Planner | Goal planning and task breakdown |

These personas are system prompts, not independently trained models.

## Architecture

```text
User
 |
 v
AgentForge React Interface
 |
 +-- Agent selection
 +-- Chat history
 +-- Local memory
 +-- Text document context
 |
 v
Local HTTP API
127.0.0.1:8080
 |
 +-- GET  /health
 +-- POST /v1/chat/completions
 |
 v
llama.cpp Server
 |
 v
Qwen 0.5B Q4 GGUF
```

## Installation

### Requirements

- Node.js 22 or compatible current Node release
- npm
- Git
- A running local llama.cpp server
- A compatible GGUF model

### Clone the frontend

```bash
git clone https://github.com/prashantdev13/AgentForge-AI-.git
cd AgentForge-AI-
```

### Install dependencies

```bash
npm ci
```

### Start development server

```bash
npm run dev
```

### Build production frontend

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Local AI Server

AgentForge expects a local inference server at:

```text
http://127.0.0.1:8080
```

Required endpoints:

```text
GET  /health
POST /v1/chat/completions
```

The frontend sends requests using this model identifier:

```text
qwen
```

The local inference server must accept that model identifier and
the OpenAI-compatible request format.

The model file is not included in this repository. Obtain model
weights from a legitimate source and follow the model's license.

Example model location used in the development workspace:

```text
~/AgentForge/models/qwen-0.5b-q4.gguf
```

The exact llama-server command depends on the installed llama.cpp
version and build options. Check `llama-server --help` before
starting the server.

See [Local AI Setup](docs/LOCAL-AI-SETUP.md).

## Android

The project includes a Capacitor Android integration.

Application ID:

```text
com.agentforge.localai
```

Application name:

```text
AgentForge AI
```

Build configuration:

- Node.js 22
- Java 21
- Capacitor Android
- Gradle debug APK

Build steps:

```bash
npm ci
npm run build
npx cap sync android
cd android
chmod +x gradlew
./gradlew assembleDebug --no-daemon
```

Expected debug APK:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

**Important:** Android connectivity to `127.0.0.1:8080` requires
the inference server to be reachable from the Android app's own
network environment. This must be tested on the target device.
A successful web build does not prove Android AI connectivity.

See [Android Build](docs/ANDROID-BUILD.md).

## API Reference

### Health check

```http
GET http://127.0.0.1:8080/health
```

### Chat completion

```http
POST http://127.0.0.1:8080/v1/chat/completions
Content-Type: application/json
```

Example request:

```json
{
  "model": "qwen",
  "messages": [
    {
      "role": "system",
      "content": "You are a helpful AI assistant."
    },
    {
      "role": "user",
      "content": "Explain local AI."
    }
  ],
  "temperature": 0.7,
  "max_tokens": 180
}
```

The frontend reads the response from:

```text
choices[0].message.content
```

See [API Documentation](docs/API.md).

## Privacy Notes

- Chat history is stored in browser localStorage.
- User memory is stored in browser localStorage.
- Uploaded text is included in the AI request context.
- The frontend sends recent conversation messages to the local API.
- Local storage is not encrypted by this application.
- Do not enter passwords, API secrets or sensitive personal data.
- Network exposure and Android WebView security must be configured
  and tested separately.

The local-first design does not automatically guarantee that all
data remains on-device in every deployment configuration.

## GitHub Actions

The repository includes workflows for:

- Android debug APK build and artifact upload.
- Website build and GitHub Pages deployment.

Check the Actions tab for actual run results.

## Project Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Installation](docs/INSTALLATION.md)
- [Local AI Setup](docs/LOCAL-AI-SETUP.md)
- [Android Build](docs/ANDROID-BUILD.md)
- [API Reference](docs/API.md)
- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)

## Roadmap

Potential areas for future development:

- Configurable inference server URL.
- Better Android local-server connectivity.
- Improved error reporting and connection diagnostics.
- Conversation export and import.
- Additional model configuration.
- Automated application tests.
- Production Android release pipeline.

Roadmap items are proposals, not claims of existing functionality.

## Contributing

Contributions, bug reports and suggestions are welcome.

Read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a pull
request.

## License

No license has been declared yet. Until a license is added,
the repository should not be assumed to grant permission for
redistribution or modification.

---

<div align="center">

**AgentForge AI**

Built for local AI experimentation.

</div>
