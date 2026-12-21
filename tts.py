#!/usr/bin/env python3
"""Generate MP3 narration files from nagrania_glosowe/**/lektor.txt."""

import base64
import binascii
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path


API_ENDPOINT = "https://texttospeech.googleapis.com/v1/text:synthesize"
MAX_TEXT_BYTES = 5000
VOICE_NAME = "pl-PL-Standard-A"
LANGUAGE_CODE = "pl-PL"


def load_api_key(env_path):
    if not os.path.isfile(env_path):
        raise RuntimeError(f"Brak pliku {env_path}. Utwórz go i ustaw GCP_TTS_KEY.")

    values = {}
    with open(env_path, encoding="utf-8-sig") as env_file:
        for line in env_file:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            name, value = line.split("=", 1)
            values[name.strip()] = value.strip().strip("\"'")

    api_key = values.get("GCP_TTS_KEY", "")
    if not api_key or api_key == "TUTAJ_WKLEJ_SWOJ_KLUCZ":
        raise RuntimeError(
            f"Uzupełnij GCP_TTS_KEY w pliku {env_path} przed uruchomieniem."
        )
    return api_key


def split_text(text, max_bytes=MAX_TEXT_BYTES):
    """Split text at sentence or word boundaries without exceeding the byte limit."""
    remaining = text.strip()
    chunks = []

    while len(remaining.encode("utf-8")) > max_bytes:
        candidate = remaining.encode("utf-8")[:max_bytes].decode("utf-8", "ignore")
        minimum_boundary = len(candidate) // 2
        split_at = 0

        for pattern in (r"(?<=[.!?])\s+|\n{2,}", r"\s+"):
            boundaries = [
                match.end()
                for match in re.finditer(pattern, candidate)
                if match.end() >= minimum_boundary
            ]
            if boundaries:
                split_at = boundaries[-1]
                break

        if not split_at:
            split_at = len(candidate)

        chunk = remaining[:split_at].strip()
        if not chunk:
            chunk = candidate
            split_at = len(candidate)
        chunks.append(chunk)
        remaining = remaining[split_at:].strip()

    if remaining:
        chunks.append(remaining)

    for chunk in chunks:
        if len(chunk.encode("utf-8")) > max_bytes:
            raise RuntimeError("Podział tekstu przekroczył limit bajtów Google TTS.")
    return chunks


def remove_mp3_tags(audio):
    """Remove ID3 tags so separate MP3 responses can be joined into one stream."""
    if audio.startswith(b"ID3") and len(audio) >= 10:
        size_bytes = audio[6:10]
        tag_size = (
            ((size_bytes[0] & 0x7F) << 21)
            | ((size_bytes[1] & 0x7F) << 14)
            | ((size_bytes[2] & 0x7F) << 7)
            | (size_bytes[3] & 0x7F)
        )
        footer_size = 10 if audio[5] & 0x10 else 0
        audio = audio[10 + tag_size + footer_size :]

    if len(audio) >= 128 and audio[-128:-125] == b"TAG":
        audio = audio[:-128]
    return audio


def synthesize(text, api_key):
    request_body = {
        "input": {"text": text},
        "voice": {"languageCode": LANGUAGE_CODE, "name": VOICE_NAME},
        "audioConfig": {"audioEncoding": "MP3"},
    }
    url = f"{API_ENDPOINT}?{urllib.parse.urlencode({'key': api_key})}"
    request = urllib.request.Request(
        url,
        data=json.dumps(request_body, ensure_ascii=False).encode("utf-8"),
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )

    try:
        with urllib.request.urlopen(request, timeout=60) as response:
            result = json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as error:
        response_body = error.read().decode("utf-8", "replace")
        try:
            details = json.loads(response_body).get("error", {}).get("message", "")
        except json.JSONDecodeError:
            details = ""
        message = f": {details}" if details else ""
        raise RuntimeError(f"Google Cloud TTS zwrócił HTTP {error.code}{message}.") from None
    except urllib.error.URLError as error:
        raise RuntimeError(f"Nie można połączyć się z Google Cloud TTS: {error.reason}") from None

    try:
        audio = base64.b64decode(result["audioContent"], validate=True)
    except (KeyError, TypeError, ValueError, binascii.Error) as error:
        raise RuntimeError("Odpowiedź Google Cloud TTS nie zawiera poprawnego audioContent.") from error

    audio = remove_mp3_tags(audio)
    if not audio:
        raise RuntimeError("Google Cloud TTS zwrócił pusty plik audio.")
    return audio


def write_audio(output_path, audio):
    output_path.parent.mkdir(parents=True, exist_ok=True)
    temporary_path = output_path.with_name(output_path.name + ".tmp")
    try:
        with open(temporary_path, "wb") as output_file:
            output_file.write(audio)
        os.replace(temporary_path, output_path)
    finally:
        if os.path.exists(temporary_path):
            os.remove(temporary_path)


def main():
    project_dir = Path(__file__).resolve().parent
    env_path = os.path.join(project_dir, ".env")
    api_key = load_api_key(env_path)
    sources = sorted((project_dir / "nagrania_glosowe").rglob("lektor.txt"))
    if not sources:
        raise RuntimeError("Nie znaleziono plików nagrania_glosowe/**/lektor.txt.")

    for source_path in sources:
        text = source_path.read_text(encoding="utf-8").strip()
        if not text:
            raise RuntimeError(f"Plik lektora jest pusty: {source_path}")

        chunks = split_text(text)
        audio_parts = [synthesize(chunk, api_key) for chunk in chunks]
        output_path = source_path.parent / "audio" / "lektor.mp3"
        write_audio(output_path, b"".join(audio_parts))
        relative_output = output_path.relative_to(project_dir)
        print(f"Zapisano {relative_output} ({len(chunks)} część/części).")


if __name__ == "__main__":
    try:
        main()
    except (OSError, RuntimeError, UnicodeError) as error:
        print(f"Błąd: {error}", file=sys.stderr)
        sys.exit(1)
