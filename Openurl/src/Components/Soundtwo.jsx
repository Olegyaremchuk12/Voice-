import { useEffect, useRef } from "react";

function Soundtwo() {
  const recording = useRef(null);
  const openRef = useRef(false);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Браузер не поддерживает распознавание речи");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "ru-RU";
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const text = event.results[event.results.length - 1][0].transcript
        .toLowerCase()
        .trim();

      console.log("Распознанный текст:", text);

      if (text.includes("начинаем") && !openRef.current) {
        openRef.current = true;
        window.open("https://www.youtube.com/watch?v=xeuHGquLh4w", "_blank");
        recognition.stop();
      }
    };

    recording.current = recognition;
  }, []);

  const start = () => {
    openRef.current = false;
    recording.current.start();
  };

  return (
    <>
      <button onClick={start}>Сказать</button>
    </>
  );
}

export default Soundtwo;
