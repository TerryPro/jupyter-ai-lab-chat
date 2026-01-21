# Jupyter AI Lab Chat

A simplified AI chat extension for JupyterLab that provides conversational AI capabilities within the Jupyter ecosystem.

This extension integrates with the [Jupyter AI Lab Agent](https://github.com/jupyter-ai-contrib/jupyter-ai-lab-agent) to provide streaming AI conversations, tool calling, and interactive chat experiences directly in JupyterLab.

## Features

- 🤖 **AI-Powered Conversations**: Connect with AI assistants through a clean chat interface
- 📡 **Real-time Streaming**: Experience real-time AI responses with streaming text
- 🔧 **Tool Integration**: Support for AI tool calling and function execution
- 🎨 **Modern UI**: Clean, responsive chat interface built with React
- 🔌 **REST + SSE**: Efficient communication using REST API and Server-Sent Events
- 📱 **JupyterLab Integration**: Seamlessly integrated into the JupyterLab environment

## Installation

The extension is available as a Python package that includes both frontend and backend components.

```bash
pip install jupyter_ai_lab_chat
```

To uninstall:

```bash
pip uninstall jupyter_ai_lab_chat
```

## Architecture

This extension is built as a **monolithic JupyterLab extension** with both frontend and backend components:

### Frontend Components (`src/`)

- **React-based UI**: Modern chat interface with message history, input handling, and real-time updates
- **Widget System**: JupyterLab widget integration for seamless IDE experience
- **TypeScript**: Fully typed codebase for better development experience
- **Theming**: Support for JupyterLab's theming system

### Backend Components (`jupyter_ai_lab_chat/`)

- **Server Extension**: Jupyter server extension for API endpoints
- **REST API**: Message sending and history retrieval endpoints
- **SSE (Server-Sent Events)**: Real-time streaming for AI responses
- **Configuration**: Jupyter server configuration integration

### Key Files Structure

```
jupyter-ai-lab-chat/
├── src/                          # Frontend TypeScript/React code
│   ├── components/               # React components
│   ├── widgets/                  # JupyterLab widgets
│   ├── api.ts                    # API client
│   └── index.ts                  # Extension entry point
├── style/                        # CSS styles and themes
├── jupyter_ai_lab_chat/          # Python backend package
│   ├── __init__.py              # Server extension
│   └── _version.py               # Version info
├── schema/                       # Settings schemas
└── jupyter-config/               # Jupyter configuration
```

## Usage

After installation, the AI Chat extension will be available in JupyterLab:

1. **Open JupyterLab** with the extension installed
2. **Find "AI Chat"** in the command palette (Ctrl+Shift+C) or sidebar
3. **Start chatting** with AI assistants

The extension works in conjunction with [jupyter-ai-lab-agent](https://github.com/jupyter-ai-contrib/jupyter-ai-lab-agent) for AI functionality.

## Development

### Prerequisites

- Node.js >= 16
- Python >= 3.9
- JupyterLab >= 4.0

### Setup

1. **Clone and install dependencies:**

   ```bash
   git clone https://github.com/jupyter-ai-contrib/jupyter-ai-lab-chat.git
   cd jupyter-ai-lab-chat
   npm install
   ```

2. **Build the extension:**

   ```bash
   npm run build
   ```

3. **Install in development mode:**

   ```bash
   pip install -e .
   jupyter labextension develop . --overwrite
   ```

4. **Start JupyterLab:**
   ```bash
   jupyter lab
   ```

### Development Scripts

- `npm run build` - Build the extension
- `npm run build:prod` - Production build
- `npm run watch` - Watch mode for development
- `npm test` - Run tests

## Contributing

We welcome contributions! Please:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/my-feature`
3. **Make your changes** and ensure tests pass
4. **Submit a pull request**

### Development Guidelines

- Follow the existing code style (ESLint, Prettier)
- Add tests for new features
- Update documentation as needed
- Ensure compatibility with JupyterLab 4.x

## License

This project is licensed under the BSD-3-Clause License - see the [LICENSE](LICENSE) file for details.
