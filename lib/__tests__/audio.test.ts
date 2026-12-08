import { describe, expect, it, vi } from "vitest";
import { AudioEngine } from "@/lib/audio";
import { PIANO_CHORDS } from "@/data/projects";

describe("AudioEngine", () => {
  it("starts muted by default and safely handles SSR calls without throwing", () => {
    const engine = new AudioEngine();
    expect(engine.isEnabled()).toBe(false);

    // Should remain disabled when window/AudioContext is absent in Node
    expect(engine.setEnabled(true)).toBe(false);
    expect(engine.isEnabled()).toBe(false);

    // Micro-sound methods must be no-op safe when muted or outside browser
    expect(() => engine.playHoverTick()).not.toThrow();
    expect(() => engine.playClickConfirm()).not.toThrow();
    expect(() => engine.playTransitionSweep(1)).not.toThrow();
    expect(() => engine.playPianoOvertone(440)).not.toThrow();
  });

  it("invokes chord arpeggio visual callbacks even when audio is muted", () => {
    const engine = new AudioEngine();
    const received: number[] = [];
    const chord = PIANO_CHORDS[0];

    engine.playChordArpeggio(chord.frequencies, (freq) => {
      received.push(freq);
    });

    expect(received).toEqual([...chord.frequencies]);
  });

  it("supports subscriber registration and clean unsubscribe", () => {
    const engine = new AudioEngine();
    const listener = vi.fn();
    const unsubscribe = engine.subscribe(listener);

    engine.dispose();
    expect(listener).toHaveBeenCalledWith(false);

    listener.mockClear();
    unsubscribe();
    engine.dispose();
    expect(listener).not.toHaveBeenCalled();
  });
});
