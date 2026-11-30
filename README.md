# VOYCE — Voice-first travel companion

A lightweight prototype for Indian travellers navigating language barriers abroad.

## Features
- Browser speech recognition (where supported) for voice input
- Sample phrasebook translations for French, Spanish, German and Japanese
- Spoken translation playback using browser speech synthesis
- Quick-help phrases for common travel situations
- No API keys or backend secrets required

## Run with Docker (one command)
```bash
docker compose up --build
```
Open http://localhost:8080

## Run without Docker
Open `index.html` in a browser, or serve this folder with any static web server. Microphone access generally requires HTTPS or localhost. Chrome/Edge have the broadest support for the Web Speech API.

## Prototype limitations
This is a demo, not a production live-translation service. Speech recognition depends on browser support and may use the browser vendor's speech service. The built-in phrasebook translates only the listed sample phrases. Live announcement understanding, robust multilingual translation and real-time conversation require a trusted speech/translation API and appropriate privacy disclosures.

## Publish to GitHub
1. Create a **public** repository named `voyce-travel-companion` at https://github.com/new
2. Upload all files and folders from this project (keep the `src` folder).
3. Commit the files.
4. Copy the public repository URL into the submission form.

Do not upload API keys, passwords or private personal information.
