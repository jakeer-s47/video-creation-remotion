import asyncio
import edge_tts
import subprocess
import os

AUDIO_DIR = "public/audio"
VOICE = "en-US-GuyNeural"  # Professional male voice

# Scene scripts with timing info
SCENES = [
    {
        "id": "scene1",
        "text": "Welcome to India's biggest AI summit, live from Bharat Mandapam, New Delhi.",
        "start_sec": 0.3,
        "duration_sec": 5.0,
    },
    {
        "id": "scene2",
        "text": "Tired of Docker configs, CLI commands, and endless server maintenance? Enough.",
        "start_sec": 5.2,
        "duration_sec": 4.0,
    },
    {
        "id": "scene3",
        "text": "Introducing Dinobot dot A.I. Your Open Claw, ready for you. Fully managed AI hosting.",
        "start_sec": 9.5,
        "duration_sec": 5.0,
    },
    {
        "id": "scene4a",
        "text": "Just create your Telegram bot.",
        "start_sec": 14.5,
        "duration_sec": 2.5,
    },
    {
        "id": "scene4b",
        "text": "Watch it deploy automatically.",
        "start_sec": 17.2,
        "duration_sec": 2.3,
    },
    {
        "id": "scene4c",
        "text": "Connect with a simple pairing code.",
        "start_sec": 19.7,
        "duration_sec": 2.5,
    },
    {
        "id": "scene4d",
        "text": "And you're all set. Thirty seconds. Zero Docker. Zero CLI.",
        "start_sec": 22.5,
        "duration_sec": 3.0,
    },
    {
        "id": "scene5",
        "text": "From workflow automation to browser control, smart home to API integrations. Your Open Claw can do it all.",
        "start_sec": 25.5,
        "duration_sec": 4.5,
    },
    {
        "id": "scene6",
        "text": "Over twenty one hundred people on the waitlist. Starting at just nine dollars a month.",
        "start_sec": 29.5,
        "duration_sec": 3.5,
    },
    {
        "id": "scene7",
        "text": "Dinobot dot A.I. Visit our booth.",
        "start_sec": 32.5,
        "duration_sec": 2.0,
    },
]

async def generate_clip(scene):
    """Generate a single audio clip."""
    output_path = os.path.join(AUDIO_DIR, f"{scene['id']}.mp3")
    communicate = edge_tts.Communicate(scene["text"], VOICE, rate="+5%", pitch="+0Hz")
    await communicate.save(output_path)
    print(f"Generated: {output_path}")
    return output_path

async def main():
    # Generate all clips
    for scene in SCENES:
        await generate_clip(scene)

    # Now combine with ffmpeg using silence padding for timing
    # Build ffmpeg filter to place each clip at the right time
    total_duration = 34.5  # seconds

    # Create a silent base track
    inputs = []
    filter_parts = []

    # First input: silence base
    cmd = ["ffmpeg", "-y"]

    # Add silent base
    cmd += ["-f", "lavfi", "-i", f"anullsrc=r=44100:cl=stereo:d={total_duration}"]

    # Add each audio clip as input
    for i, scene in enumerate(SCENES):
        clip_path = os.path.join(AUDIO_DIR, f"{scene['id']}.mp3")
        cmd += ["-i", clip_path]

    # Build filter complex
    n = len(SCENES)
    filter_parts = []

    for i, scene in enumerate(SCENES):
        delay_ms = int(scene["start_sec"] * 1000)
        filter_parts.append(f"[{i+1}]adelay={delay_ms}|{delay_ms}[d{i}]")

    # Mix all delayed clips with the base
    mix_inputs = "[0]" + "".join(f"[d{i}]" for i in range(n))
    filter_parts.append(f"{mix_inputs}amix=inputs={n+1}:duration=first:dropout_transition=0[out]")

    filter_complex = ";".join(filter_parts)
    cmd += ["-filter_complex", filter_complex, "-map", "[out]", "-ac", "2", "-ar", "44100"]
    cmd += [os.path.join(AUDIO_DIR, "voiceover.mp3")]

    print("\nCombining clips...")
    print(" ".join(cmd[:10]) + " ...")
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        print(f"Error: {result.stderr}")
    else:
        print(f"Done! Output: {AUDIO_DIR}/voiceover.mp3")

asyncio.run(main())
