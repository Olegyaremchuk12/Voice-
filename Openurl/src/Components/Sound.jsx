import { useState , useEffect , useRef } from "react";

function Sound () {



  const recognitionRef = useRef(null);
  const openedRef = useRef(false);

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
      const text =
        event.results[event.results.length - 1][0].transcript
          .toLowerCase()
          .trim();

      console.log("Услышал:", text);

      if (text.includes("начинаем") && !openedRef.current) {
        openedRef.current = true;
        window.open(
          "https://www.youtube.com/watch?v=xeuHGquLh4w",
          "_blank"
        );
        recognition.stop();
      }
    };

    recognitionRef.current = recognition;
  }, []);

  const start = () => {
    openedRef.current = false;
    recognitionRef.current.start();
  };

  return (
    <div style={{ padding: 40 }}>
      <button onClick={start}>
        Начать слушать
      </button>
    </div>
  );
} 


export default Sound