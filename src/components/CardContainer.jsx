import { useEffect, useState } from "react";
import Stats from "./Stats";
import TypingArea from "./TypingArea";
import Btns from "./Btns";

const CardContainer = () => {
  const [typedText, setTypedText] = useState("");
  const [timeLeft, setTimeLeft] = useState(60);
  const [started, setStarted] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const handleTextChange = (text) => {
    const hasNonSpaceText = text.trim().length > 0;

    if (!started && hasNonSpaceText) {
      // console.log("Starting timer...");
      setStarted(true);
    }

    setTypedText(text);
    setIsTyping(hasNonSpaceText && timeLeft > 0);
  };

  useEffect(() => {
    // console.log("useEffect running - started:", started, "timeLeft:", timeLeft);
    if (!started || timeLeft === 0) return;

    // console.log("Setting up interval...");
    const intervalId = setInterval(() => {
      // console.log("Interval tick");
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // console.log("Timer reached 0, clearing interval");
          clearInterval(intervalId);
          return 0;
        }
        // console.log("Timer:", prev - 1);
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [started]);

  useEffect(() => {
    if (timeLeft === 0) {
      setIsTyping(false);
      try {
        const active = document.activeElement;
        if (active && (active.tagName === "TEXTAREA" || active.tagName === "INPUT")) {
          active.blur();
        }
      } catch (e) {
        // ignore
      }
    }
  }, [timeLeft]);

  const handleReset = () => {
    console.log("Resetting all states...");
    setTypedText("");
    setTimeLeft(60);
    setStarted(false);
    setIsTyping(false);
  };

  const trimmedText = typedText.trim();
  const wordCount = trimmedText ? trimmedText.split(/\s+/).length : 0;
  const elapsedSeconds = started ? 60 - timeLeft : 0;
  const wpm = elapsedSeconds > 0 ? Math.round((wordCount / elapsedSeconds) * 60) : 0;

  console.log("WPM Calculation - Words:", wordCount, "Seconds elapsed:", elapsedSeconds, "WPM:", wpm);

  return (
    <div className="card-body p-4 p-md-5">
      <Stats timeLeft={timeLeft} wpm={wpm} isTyping={isTyping} wordCount={wordCount} />
      <TypingArea
        typedText={typedText}
        onTextChange={handleTextChange}
        onBlur={() => setIsTyping(false)}
        timeLeft={timeLeft}
      />
      <Btns onReset={handleReset} />
    </div>
  );
};

export default CardContainer;