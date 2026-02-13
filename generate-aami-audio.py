import requests
import os
import subprocess
import json

API_KEY = "4dbecfc2db1a0bd0d40e388b0b3ea107247c73d04ac0d8e85e8e29aed2fb4e46"
VOICE_ID = "4lxiwACZjh4nni3fNTjx"  # Aami - Clear, Engaging and Vibrant
MODEL_ID = "eleven_v2_5_flash"
AUDIO_DIR = "public/audio-aami"

# Same script as Gaurav (the perfect reference)
# "Bharat" is Hindi for India - Aami is an Indian voice so should pronounce naturally
SCENES = [
    {
        "id": "scene1",
        "text": "Welcome to India's biggest AI summit, live from Bharat Mandapam, New Delhi.",
    },
    {
        "id": "scene2",
        "text": "Tired of Docker configs, CLI commands, and endless server maintenance? Enough.",
    },
    {
        "id": "scene3",
        "text": "Introducing Dinobot dot AI. Your OpenClaw, ready for you. Fully managed AI hosting.",
    },
    {
        "id": "scene4a",
        "text": "Just create your Telegram bot.",
    },
    {
        "id": "scene4b",
        "text": "Watch it deploy automatically.",
    },
    {
        "id": "scene4c",
        "text": "Connect with a simple pairing code.",
    },
    {
        "id": "scene4d",
        "text": "And you're all set. Thirty seconds. Zero Docker. Zero CLI.",
    },
    {
        "id": "scene5",
        "text": "From workflow automation to browser control, smart home to API integrations. Your OpenClaw can do it all.",
    },
    {
        "id": "scene6",
        "text": "Over twenty one hundred people on the waitlist. Starting at just nine dollars a month.",
    },
    {
        "id": "scene7",
        "text": "Dinobot dot AI. Visit our booth.",
    },
]


def generate_clip(scene):
    """Generate a single audio clip using ElevenLabs API."""
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}"
    headers = {
        "xi-api-key": API_KEY,
        "Content-Type": "application/json",
        "Accept": "audio/mpeg",
    }
    payload = {
        "text": scene["text"],
        "model_id": MODEL_ID,
        "voice_settings": {
            "stability": 0.6,
            "similarity_boost": 0.85,
            "style": 0.4,
            "use_speaker_boost": True,
        },
    }

    response = requests.post(url, json=payload, headers=headers)

    if response.status_code == 200:
        output_path = os.path.join(AUDIO_DIR, f"{scene['id']}.mp3")
        with open(output_path, "wb") as f:
            f.write(response.content)
        print(f"Generated: {output_path} ({len(response.content)} bytes)")
        return output_path
    else:
        print(f"Error for {scene['id']}: {response.status_code} - {response.text}")
        return None


def get_duration(filepath):
    """Get audio duration using ffprobe."""
    result = subprocess.run(
        ["ffprobe", "-v", "quiet", "-show_entries", "format=duration",
         "-of", "json", filepath],
        capture_output=True, text=True
    )
    data = json.loads(result.stdout)
    return float(data["format"]["duration"])


if __name__ == "__main__":
    os.makedirs(AUDIO_DIR, exist_ok=True)

    print("Generating clips with ElevenLabs (Aami voice)...\n")
    all_ok = True
    for scene in SCENES:
        path = generate_clip(scene)
        if not path:
            all_ok = False

    if all_ok:
        print("\n--- Audio Clip Durations ---")
        for scene in SCENES:
            filepath = os.path.join(AUDIO_DIR, f"{scene['id']}.mp3")
            dur = get_duration(filepath)
            print(f"{scene['id']}: {dur:.2f}s")
    else:
        print("\nSome clips failed. Fix errors above and retry.")
