import requests
import subprocess
import os

API_KEY = "4dbecfc2db1a0bd0d40e388b0b3ea107247c73d04ac0d8e85e8e29aed2fb4e46"
VOICE_ID = "SXuKWBhKoIoAHKlf6Gt3"  # Gaurav - Professional and Calm Indian English
MODEL_ID = "eleven_v2_5_flash"
AUDIO_DIR = "public/audio"

## Timing based on TransitionSeries with 15-frame (0.5s) overlaps at 30fps:
# Scene durations: 150+150+210+370+265+168+90 = 1403, minus 6*15=90 = 1313 frames (43.8s)
# Scene 1: frames 0-150       → 0.0s - 5.0s
# Scene 2: frames 135-285     → 4.5s - 9.5s
# Scene 3: frames 270-480     → 9.0s - 16.0s
# Scene 4: frames 465-835     → 15.5s - 27.8s
#   Step 1: frame 465 (15.5s), Step 2: frame 540 (18.0s)
#   Step 3: frame 615 (20.5s), Step 4: frame 690 (23.0s)
# Scene 5: frames 820-1085    → 27.3s - 36.2s
# Scene 6: frames 1070-1238   → 35.7s - 41.3s
# Scene 7: frames 1223-1313   → 40.8s - 43.8s
#
# NOTE: Audio sync is now handled by individual <Sequence> + <Audio> components
# in Video.tsx at exact frame positions. The combined voiceover.mp3 is no longer used.
# The start_sec values below are kept for reference only.

SCENES = [
    {
        "id": "scene1",
        "text": "Welcome to India's biggest AI summit, live from Bharat Mandapam, New Delhi.",
        "start_sec": 0.3,     # frame 9
    },
    {
        "id": "scene2",
        "text": "Tired of Docker configs, CLI commands, and endless server maintenance? Enough.",
        "start_sec": 4.77,    # frame 143
    },
    {
        "id": "scene3",
        "text": "Introducing Dinobot dot AI. Your OpenClaw, ready for you. Fully managed AI hosting.",
        "start_sec": 9.27,    # frame 278
    },
    {
        "id": "scene4a",
        "text": "Just create your Telegram bot.",
        "start_sec": 15.77,   # frame 473
    },
    {
        "id": "scene4b",
        "text": "Watch it deploy automatically.",
        "start_sec": 18.27,   # frame 548
    },
    {
        "id": "scene4c",
        "text": "Connect with a simple pairing code.",
        "start_sec": 20.77,   # frame 623
    },
    {
        "id": "scene4d",
        "text": "And you're all set. Thirty seconds. Zero Docker. Zero CLI.",
        "start_sec": 23.27,   # frame 698
    },
    {
        "id": "scene5",
        "text": "From workflow automation to browser control, smart home to API integrations. Your OpenClaw can do it all.",
        "start_sec": 27.6,    # frame 828
    },
    {
        "id": "scene6",
        "text": "Over twenty one hundred people on the waitlist. Starting at just nine dollars a month.",
        "start_sec": 35.93,   # frame 1078
    },
    {
        "id": "scene7",
        "text": "Dinobot dot AI. Visit our booth.",
        "start_sec": 40.93,   # frame 1228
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


def combine_clips():
    """Combine all clips with proper timing using ffmpeg."""
    total_duration = 44.0

    cmd = ["ffmpeg", "-y"]
    # Silent base track
    cmd += ["-f", "lavfi", "-i", f"anullsrc=r=44100:cl=stereo:d={total_duration}"]

    # Add each audio clip
    for scene in SCENES:
        clip_path = os.path.join(AUDIO_DIR, f"{scene['id']}.mp3")
        cmd += ["-i", clip_path]

    # Build filter complex
    n = len(SCENES)
    filter_parts = []

    for i, scene in enumerate(SCENES):
        delay_ms = int(scene["start_sec"] * 1000)
        filter_parts.append(f"[{i+1}]adelay={delay_ms}|{delay_ms}[d{i}]")

    mix_inputs = "[0]" + "".join(f"[d{i}]" for i in range(n))
    filter_parts.append(
        f"{mix_inputs}amix=inputs={n+1}:duration=first:dropout_transition=0[out]"
    )

    filter_complex = ";".join(filter_parts)
    cmd += ["-filter_complex", filter_complex, "-map", "[out]", "-ac", "2", "-ar", "44100"]
    cmd += [os.path.join(AUDIO_DIR, "voiceover.mp3")]

    print("\nCombining clips with ffmpeg...")
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        print(f"Error: {result.stderr}")
    else:
        print(f"Done! Output: {AUDIO_DIR}/voiceover.mp3")


if __name__ == "__main__":
    os.makedirs(AUDIO_DIR, exist_ok=True)

    print("Generating clips with ElevenLabs (Gaurav voice)...\n")
    all_ok = True
    for scene in SCENES:
        path = generate_clip(scene)
        if not path:
            all_ok = False

    if all_ok:
        combine_clips()
    else:
        print("\nSome clips failed. Fix errors above and retry.")
