"use client";

import { useEffect, useRef } from "react";

export interface CharacterInputState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  run: boolean;
  jump: boolean;
  receivedAny: boolean;
  activeKey: string;
}

const EMPTY_INPUT: CharacterInputState = {
  forward: false,
  backward: false,
  left: false,
  right: false,
  run: false,
  jump: false,
  receivedAny: false,
  activeKey: "none",
};

function isTextEntryElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
    return true;
  }
  return target.isContentEditable;
}

function isFocusableButtonOrLink(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "BUTTON" || tag === "A";
}

function computeActiveKeyLabel(state: CharacterInputState): string {
  const keys: string[] = [];
  if (state.forward) keys.push("W/Up");
  if (state.backward) keys.push("S/Down");
  if (state.left) keys.push("A/Left");
  if (state.right) keys.push("D/Right");
  if (state.run) keys.push("Shift");
  if (state.jump) keys.push("Space");
  return keys.length > 0 ? keys.join("+") : "none";
}

/**
 * Manages WASD, Arrow, Shift, and Space gameplay inputs in a mutable ref
 * so high-frequency frame loops never trigger React re-renders.
 * Clears all active keys on unmount, window blur, tab hide, or when disabled.
 */
export function useCharacterInput(enabled: boolean) {
  const inputRef = useRef<CharacterInputState>({ ...EMPTY_INPUT });

  useEffect(() => {
    const resetInputs = () => {
      inputRef.current.forward = false;
      inputRef.current.backward = false;
      inputRef.current.left = false;
      inputRef.current.right = false;
      inputRef.current.run = false;
      inputRef.current.jump = false;
      inputRef.current.activeKey = "none";
    };

    if (!enabled) {
      resetInputs();
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (isTextEntryElement(event.target)) return;

      // Preserve native Space activation if user intentionally focused a button/link
      if (event.code === "Space" && isFocusableButtonOrLink(event.target)) {
        return;
      }

      let handled = true;
      switch (event.code) {
        case "KeyW":
        case "ArrowUp":
          inputRef.current.forward = true;
          break;
        case "KeyS":
        case "ArrowDown":
          inputRef.current.backward = true;
          break;
        case "KeyA":
        case "ArrowLeft":
          inputRef.current.left = true;
          break;
        case "KeyD":
        case "ArrowRight":
          inputRef.current.right = true;
          break;
        case "ShiftLeft":
        case "ShiftRight":
          inputRef.current.run = true;
          break;
        case "Space":
          inputRef.current.jump = true;
          break;
        default:
          handled = false;
      }

      if (handled) {
        inputRef.current.receivedAny = true;
        inputRef.current.activeKey = computeActiveKeyLabel(inputRef.current);
        if (
          event.code === "Space" ||
          event.code === "ArrowUp" ||
          event.code === "ArrowDown" ||
          event.code === "ArrowLeft" ||
          event.code === "ArrowRight"
        ) {
          event.preventDefault();
        }
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      switch (event.code) {
        case "KeyW":
        case "ArrowUp":
          inputRef.current.forward = false;
          break;
        case "KeyS":
        case "ArrowDown":
          inputRef.current.backward = false;
          break;
        case "KeyA":
        case "ArrowLeft":
          inputRef.current.left = false;
          break;
        case "KeyD":
        case "ArrowRight":
          inputRef.current.right = false;
          break;
        case "ShiftLeft":
        case "ShiftRight":
          inputRef.current.run = false;
          break;
        case "Space":
          inputRef.current.jump = false;
          break;
      }
      inputRef.current.activeKey = computeActiveKeyLabel(inputRef.current);
    };

    const handleVisibility = () => {
      if (document.visibilityState !== "visible") {
        resetInputs();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", resetInputs);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", resetInputs);
      document.removeEventListener("visibilitychange", handleVisibility);
      resetInputs();
    };
  }, [enabled]);

  return inputRef;
}
