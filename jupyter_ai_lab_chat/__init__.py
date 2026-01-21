# Copyright (c) Jupyter Development Team.
# Distributed under the terms of the Modified BSD License.

from __future__ import annotations

import asyncio
import json
import time
import uuid
import warnings
from dataclasses import dataclass, field
from typing import Any, Dict, List, Set

from jupyter_server.base.handlers import APIHandler
from jupyter_server.extension.application import ExtensionApp
from jupyter_server.utils import url_path_join
from tornado import iostream

try:
    from ._version import __version__
except ImportError:
    warnings.warn("Importing 'jupyter_ai_lab_chat' outside a proper installation.")
    __version__ = "dev"


@dataclass
class _RoomState:
    """In-memory chat room state for the simplified chat API."""

    messages: List[Dict[str, Any]] = field(default_factory=list)
    subscribers: Set["ChatStreamHandler"] = field(default_factory=set)


_ROOMS: Dict[str, _RoomState] = {}


def _get_room(room_id: str) -> _RoomState:
    """Get or create an in-memory room state."""

    room = _ROOMS.get(room_id)
    if room is None:
        room = _RoomState()
        _ROOMS[room_id] = room
    return room


async def _generate_ai_reply(prompt: str) -> str:
    """Generate an AI reply text using the project AI backend when available."""

    try:
        from aiserver.core.providers import ProviderManager  # type: ignore
        from langchain_core.messages import HumanMessage, SystemMessage  # type: ignore

        provider_manager = ProviderManager()
        model = provider_manager.get_provider()
        result = await model.ainvoke(
            [
                SystemMessage(
                    content="You are a helpful assistant integrated into JupyterLab."
                ),
                HumanMessage(content=prompt),
            ]
        )
        content = getattr(result, "content", None)
        return content if isinstance(content, str) and content.strip() else str(result)
    except Exception:
        return "AI 后端暂不可用或未配置。"


class ChatMessagesHandler(APIHandler):
    """REST handler for message history and sending messages."""

    async def get(self, room_id: str):
        """Return the message history for a room."""

        room = _get_room(room_id)
        self.set_header("Content-Type", "application/json")
        self.finish(json.dumps(room.messages, ensure_ascii=False))

    async def post(self, room_id: str):
        """Accept a user message, then asynchronously generate an AI reply."""

        room = _get_room(room_id)
        payload = self.get_json_body() or {}
        body = payload.get("body", "")
        sender = payload.get("sender", "user")
        ts = payload.get("time", int(time.time() * 1000))

        user_message: Dict[str, Any] = {
            "id": str(uuid.uuid4()),
            "body": body,
            "sender": sender,
            "time": ts,
        }
        room.messages.append(user_message)
        await _broadcast(room_id, {"type": "message", **user_message})

        async def _reply_task() -> None:
            """Generate and broadcast an AI reply message for a user prompt."""

            reply_text = await _generate_ai_reply(body)
            reply_message: Dict[str, Any] = {
                "id": str(uuid.uuid4()),
                "body": reply_text,
                "sender": "assistant",
                "time": int(time.time() * 1000),
            }
            room.messages.append(reply_message)
            await _broadcast(room_id, {"type": "message", **reply_message})

        asyncio.create_task(_reply_task())

        self.set_status(204)
        self.finish()


class ChatStreamHandler(APIHandler):
    """SSE handler for streaming new messages to clients."""

    async def get(self, room_id: str):
        """Open a Server-Sent Events stream for a room."""

        room = _get_room(room_id)
        self._room_id = room_id
        room.subscribers.add(self)

        self.set_header("Content-Type", "text/event-stream")
        self.set_header("Cache-Control", "no-cache")
        self.set_header("Connection", "keep-alive")
        self.set_header("X-Accel-Buffering", "no")
        await self.flush()

        try:
            while True:
                await asyncio.sleep(3600)
        finally:
            room.subscribers.discard(self)

    async def send_event(self, data: Dict[str, Any]) -> None:
        """Send one SSE event to the client."""

        payload = json.dumps(data, ensure_ascii=False)
        try:
            self.write(f"data: {payload}\n\n")
            await self.flush()
        except iostream.StreamClosedError:
            room = _get_room(self._room_id)
            room.subscribers.discard(self)


async def _broadcast(room_id: str, data: Dict[str, Any]) -> None:
    """Broadcast an event to all subscribers of a room."""

    room = _get_room(room_id)
    subscribers = list(room.subscribers)
    for subscriber in subscribers:
        await subscriber.send_event(data)


def _jupyter_labextension_paths():
    return [{
        "src": "labextension",
        "dest": "@jupyter-ai-lab/chat"
    }]


def _jupyter_server_extension_points():
    """
    Jupyter server extension points for the simplified chat backend.
    Note: The actual chat functionality is handled by jupyter-ai-lab-agent.
    This extension provides basic server integration.
    """
    return [{
        "module": "jupyter_ai_lab_chat",
        "app": ChatExtensionApp
    }]


class ChatExtensionApp(ExtensionApp):
    """
    Minimal Jupyter Server ExtensionApp for the chat frontend package.

    This keeps the server extension system happy without registering any routes,
    because the real chat backend lives in jupyter_ai_lab_agent.
    """

    name = "jupyter_ai_lab_chat"

    def initialize_handlers(self):
        """Return an empty handler list."""

        return []


def _load_jupyter_server_extension(server_app):
    """
    Load the Jupyter server extension.
    In the simplified architecture, the actual chat logic is in jupyter-ai-lab-agent.
    This module no longer registers handlers to avoid conflicts.
    """
    server_app.log.info("Jupyter AI Lab Chat extension loaded (frontend only)")
