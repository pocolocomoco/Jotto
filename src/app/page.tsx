"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import {
  getRandomWord,
  isValidWord,
  hasDuplicateLetters,
  countJots,
} from "@/lib/words";

type GameState = "start" | "playing" | "won";

interface Guess {
  word: string;
  jots: number;
}

const ROWS = 8;
const KEYS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["DEL", "Z", "X", "C", "V", "B", "N", "M", "ENT"],
];

export default function Home() {
  const [gameState, setGameState] = useState<GameState>("start");
  const [secret, setSecret] = useState("");
  const [guesses, setGuesses] = useState<Guess[]>([]);
  const [current, setCurrent] = useState("");
  const [shake, setShake] = useState(false);
  const [message, setMessage] = useState("");
  const isTouchDevice = typeof window !== "undefined" && ("ontouchstart" in window || navigator.maxTouchPoints > 0);
  const inputRef = useRef<HTMLInputElement>(null);

  const startGame = useCallback(() => {
    setSecret(getRandomWord());
    setGuesses([]);
    setCurrent("");
    setGameState("playing");
    setMessage("");
  }, []);

  const submitGuess = useCallback(() => {
    const word = current.toUpperCase();
    if (word.length !== 5) return;
    if (hasDuplicateLetters(word)) {
      setShake(true);
      setMessage("No duplicate letters!");
      setTimeout(() => setShake(false), 600);
      return;
    }
    if (!isValidWord(word)) {
      setShake(true);
      setMessage("Not in word list");
      setTimeout(() => setShake(false), 600);
      return;
    }

    const jots = countJots(word, secret);
    const newGuesses = [...guesses, { word, jots }];
    setGuesses(newGuesses);
    setCurrent("");
    setMessage("");

    if (jots === 5) {
      setGameState("won");
    }
  }, [current, secret, guesses]);

  const handleKey = useCallback(
    (key: string) => {
      if (gameState !== "playing") return;
      if (key === "DEL" || key === "BACKSPACE") {
        setCurrent((c) => c.slice(0, -1));
        setMessage("");
      } else if (key === "ENT" || key === "ENTER") {
        submitGuess();
      } else if (/^[A-Z]$/.test(key) && current.length < 5) {
        setCurrent((c) => c + key);
        setMessage("");
      }
    },
    [gameState, current, submitGuess]
  );

  // Physical keyboard (desktop)
  useEffect(() => {
    if (isTouchDevice) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      const k = e.key.toUpperCase();
      if (k === "BACKSPACE") handleKey("BACKSPACE");
      else if (k === "ENTER") handleKey("ENTER");
      else if (/^[A-Z]$/.test(k)) handleKey(k);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleKey, isTouchDevice]);

  // Auto-submit on 5th letter (on-screen keyboard only)
  useEffect(() => {
    if (!isTouchDevice && current.length === 5 && gameState === "playing") {
      const t = setTimeout(() => submitGuess(), 300);
      return () => clearTimeout(t);
    }
  }, [current, gameState, submitGuess, isTouchDevice]);

  // Native input for mobile
  const handleNativeInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 5);
      setCurrent(val);
      setMessage("");
    },
    []
  );

  const handleNativeSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      submitGuess();
      // Reset the native input after submit
      if (inputRef.current) inputRef.current.value = "";
    },
    [submitGuess]
  );

  // Keep native input in sync
  useEffect(() => {
    if (isTouchDevice && inputRef.current) {
      inputRef.current.value = current;
    }
  }, [current, isTouchDevice]);

  // Start screen
  if (gameState === "start") {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-6">
        <h1 className="text-7xl font-black tracking-widest mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
          JOTTO
        </h1>
        <div className="max-w-sm text-center text-gray-400 mb-8 space-y-2 text-sm leading-relaxed">
          <p>I pick a secret 5-letter word.</p>
          <p>You guess words — I tell you how many letters match, regardless of position.</p>
          <p>That count is called a <span className="text-yellow-400 font-bold">Jot</span>.</p>
          <p>5 Jots = you found the word. No duplicate letters allowed.</p>
        </div>
        <button
          onClick={startGame}
          className="bg-gradient-to-r from-yellow-500 to-orange-500 text-gray-950 font-bold text-lg px-10 py-4 rounded-2xl active:scale-95 transition-transform"
        >
          New Game
        </button>
      </div>
    );
  }

  // Win screen
  if (gameState === "won") {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-6">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-4xl font-black mb-2 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
          You got it!
        </h2>
        <p className="text-2xl font-mono tracking-widest mb-2 text-yellow-400">
          {secret}
        </p>
        <p className="text-gray-400 mb-8">
          Found in {guesses.length} guess{guesses.length !== 1 ? "es" : ""}
        </p>
        <button
          onClick={startGame}
          className="bg-gradient-to-r from-yellow-500 to-orange-500 text-gray-950 font-bold text-lg px-10 py-4 rounded-2xl active:scale-95 transition-transform"
        >
          Play Again
        </button>
      </div>
    );
  }

  // Game screen
  const emptyRows = Math.max(0, ROWS - guesses.length - 1);

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center max-w-lg mx-auto select-none">
      {/* Header */}
      <div className="w-full flex items-center justify-center py-3 border-b border-gray-800">
        <h1 className="text-2xl font-black tracking-widest bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
          JOTTO
        </h1>
      </div>

      {/* Guess history */}
      <div className="flex-1 w-full px-4 py-3 space-y-2 overflow-auto">
        {guesses.map((g, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="flex gap-1.5">
              {g.word.split("").map((l, j) => (
                <div
                  key={j}
                  className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center bg-gray-800 rounded-lg text-xl font-bold uppercase"
                >
                  {l}
                </div>
              ))}
            </div>
            <div className="flex flex-col items-center min-w-[3rem]">
              <span className="text-2xl font-black text-yellow-400">{g.jots}</span>
              <span className="text-[10px] text-gray-500 uppercase">jots</span>
            </div>
          </div>
        ))}

        {/* Current guess row */}
        <div className={`flex items-center gap-3 ${shake ? "animate-shake" : ""}`}>
          <div className="flex gap-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={`w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-lg text-xl font-bold uppercase border-2 transition-colors ${
                  i < current.length
                    ? "border-yellow-500 text-yellow-400 bg-gray-800/50"
                    : "border-gray-700 text-gray-600"
                }`}
              >
                {current[i] || ""}
              </div>
            ))}
          </div>
          <span className="text-sm text-gray-500">#{guesses.length + 1}</span>
        </div>

        {/* Message */}
        {message && (
          <p className="text-center text-red-400 text-sm font-medium">{message}</p>
        )}

        {/* Empty rows */}
        {Array.from({ length: emptyRows }).map((_, i) => (
          <div key={`e${i}`} className="flex gap-1.5 opacity-20">
            {Array.from({ length: 5 }).map((_, j) => (
              <div
                key={j}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg border border-gray-800"
              />
            ))}
          </div>
        ))}
      </div>

      {/* Mobile: native input */}
      {isTouchDevice ? (
        <form onSubmit={handleNativeSubmit} className="w-full px-4 pb-6 pt-2 bg-gray-900/80 backdrop-blur">
          <div className="flex gap-3 items-center">
            <input
              ref={inputRef}
              type="text"
              inputMode="text"
              autoCapitalize="characters"
              autoCorrect="off"
              autoComplete="off"
              spellCheck={false}
              placeholder="Type your guess..."
              value={current}
              onChange={handleNativeInput}
              className="flex-1 h-14 px-4 rounded-xl bg-gray-800 border border-gray-700 text-white text-lg font-mono uppercase tracking-widest placeholder:text-gray-600 focus:outline-none focus:border-yellow-500"
            />
            <button
              type="submit"
              disabled={current.length !== 5}
              className="h-14 px-6 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 text-gray-950 font-bold text-base disabled:opacity-30 disabled:cursor-not-allowed active:scale-95 transition-transform"
            >
              Go
            </button>
          </div>
        </form>
      ) : (
        /* Desktop: on-screen keyboard */
        <div className="w-full px-1.5 pb-4 pt-2 bg-gray-900/80 backdrop-blur">
          {KEYS.map((row, ri) => (
            <div key={ri} className="flex justify-center gap-1 my-1">
              {row.map((key) => {
                const isSpecial = key === "DEL" || key === "ENT";
                return (
                  <button
                    key={key}
                    onClick={() => handleKey(key)}
                    className={`flex items-center justify-center rounded-lg font-bold transition-colors active:bg-gray-600 ${
                      isSpecial
                        ? "px-3 h-14 text-xs bg-gray-700"
                        : "w-[9vw] max-w-[40px] h-14 text-base bg-gray-700"
                    }`}
                  >
                    {key}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
