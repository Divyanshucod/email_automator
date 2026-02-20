-- Description : An intelligent automation system that monitors incoming Gmail messages, understands their intent using a local LLM, and automatically updates a tracking sheet based on detected workflow requests.

This project combines a Chrome Extension + Local AI + Backend API + Google Sheets to create a real-time, privacy-friendly automation assistant.

-- Features

1. Detects new emails instantly (no polling)

2. Uses local LLM (Phi-3 via Ollama) for understanding email intent

3. Confidence-based decision engine

4. Human confirmation for uncertain cases

5. Automatic Google Sheet updates

6. Fully local AI processing (no external AI APIs)

7. Real-time event driven architecture