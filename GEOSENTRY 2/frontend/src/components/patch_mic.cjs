const fs = require('fs');
let code = fs.readFileSync('AIAssistant.jsx', 'utf8');

// Add states for mic
if (!code.includes('isListening')) {
    code = code.replace(
        /const \[loading, setLoading\] = useState\(false\);/,
        `const [loading, setLoading] = useState(false);\n  const [isListening, setIsListening] = useState(false);`
    );
}

// Add Mic handler
const micHandler = `
  const toggleMic = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition.");
      return;
    }
    
    if (isListening) {
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = lang === "English" ? "en-IN" : "hi-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(prev => prev + (prev ? " " : "") + transcript);
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };
    
    recognition.onend = () => setIsListening(false);

    recognition.start();
  };
`;

if (!code.includes('toggleMic')) {
    code = code.replace(
        /const speakText = \(text\) => {/,
        micHandler + '\n  const speakText = (text) => {'
    );
}

// Import Mic icon
if (!code.includes('Mic')) {
    code = code.replace(
        /import { Send, Bot, User } from "lucide-react";/,
        'import { Send, Bot, User, Mic } from "lucide-react";'
    );
}

// Add Mic button to JSX
if (!code.includes('toggleMic')) {
    // just in case it didn't inject properly
}

code = code.replace(
    /<button onClick={sendMessage} disabled={loading}>/,
    `<button onClick={toggleMic} disabled={loading} style={{ background: isListening ? '#ef4444' : 'transparent', color: isListening ? 'white' : 'var(--text-color)' }}>
            <Mic size={18} className={isListening ? 'animate-pulse' : ''} />
          </button>
          <button onClick={sendMessage} disabled={loading}>`
);

fs.writeFileSync('AIAssistant.jsx', code);
