import argparse
import json
from pathlib import Path
import subprocess
import wave

import numpy as np
import onnxruntime as ort
from kokoro_onnx import Kokoro


def trim_turn(samples, rate):
    frame = rate // 100
    padded = np.pad(samples, (0, -len(samples) % frame))
    energy = np.max(np.abs(padded.reshape(-1, frame)), axis=1)
    voiced = np.flatnonzero(energy > 0.009)
    if not voiced.size:
        raise ValueError("Empty speech")
    start = max(0, (voiced[0] - 5) * frame)
    end = min(len(samples), (voiced[-1] + 7) * frame)
    speech = samples[start:end].copy()
    fade = np.linspace(0, 1, rate // 200, dtype=np.float32)
    speech[:len(fade)] *= fade
    speech[-len(fade):] *= fade[::-1]
    return speech


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("model", type=Path)
    parser.add_argument("voices", type=Path)
    args = parser.parse_args()
    site = Path(__file__).resolve().parents[1] / "english"
    read_tracks = (
        "const fs=require('node:fs'), vm=require('node:vm');"
        "const source=fs.readFileSync(process.argv[1], 'utf8');"
        "process.stdout.write(JSON.stringify(vm.runInNewContext(source+';englishListening')));"
    )
    tracks = json.loads(subprocess.check_output(["node", "-e", read_tracks, str(site / "listening.js")]))
    settings = ort.SessionOptions()
    settings.intra_op_num_threads = 4
    session = ort.InferenceSession(str(args.model), sess_options=settings, providers=["CPUExecutionProvider"])
    engine = Kokoro.from_session(session, str(args.voices))
    for name, turns in tracks.items():
        audio = []
        for turn in turns:
            samples, rate = engine.create(turn["text"], voice=turn["voice"], speed=0.96, lang="en-us")
            speech = trim_turn(samples, rate)
            rms = np.sqrt(np.mean(speech ** 2))
            speech *= min(0.115 / rms, 0.92 / np.max(np.abs(speech)))
            if audio:
                audio.append(np.zeros(round(rate * 0.25), dtype=np.float32))
            audio.append(speech)
        clip = np.pad(np.concatenate(audio), (rate // 10, rate // 6))
        target = site / "audio" / (name + ".wav")
        temporary = target.with_suffix(".part")
        with wave.open(str(temporary), "wb") as output:
            output.setparams((1, 2, rate, 0, "NONE", "not compressed"))
            output.writeframes((clip * 32767).round().astype("<i2").tobytes())
        temporary.replace(target)
        print(f"{name}: {len(clip) / rate:.1f}s", flush=True)


if __name__ == "__main__":
    main()
