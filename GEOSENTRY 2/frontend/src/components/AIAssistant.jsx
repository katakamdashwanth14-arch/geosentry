import { useState } from "react";
import { Send, Bot, User, Mic } from "lucide-react";
import "./AIAssistant.css";

export default function AIAssistant({ role, lang = "English" }) {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: `Hello! I am the GEOSENTRY AI Assistant. I see you are logged in as a **${role}**. How can I help you with disaster risk intelligence today?`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);

  // Map 22 languages to approximate BCP-47 codes for Speech Synthesis
  const voiceMap = {
    Hindi: 'hi-IN', Telugu: 'te-IN', Marathi: 'mr-IN', Tamil: 'ta-IN',
    Urdu: 'ur-IN', Gujarati: 'gu-IN', Kannada: 'kn-IN', Malayalam: 'ml-IN',
    Bengali: 'bn-IN', English: 'en-IN',
  };

  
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

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      // Remove emojis and formatting for cleaner speech
      const cleanText = text.replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g, '').replace(/[*#]/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      
      const voices = window.speechSynthesis.getVoices();
      const targetLang = voiceMap[lang] || 'hi-IN'; // Fallback to Indian English/Hindi if missing
      const preferredVoice = voices.find(v => v.lang === targetLang || v.lang.includes(targetLang)) || voices.find(v => v.lang.includes('en-IN'));
      
      if (preferredVoice) utterance.voice = preferredVoice;
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages((prev) => [...prev, { sender: "user", text: userMsg }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/agent/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg, role: role, language: lang }),
      });
      const data = await res.json();
      
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: data.response },
      ]);
      speakText(data.response); // Auto-speak response
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "Sorry, I am having trouble connecting to the backend right now." },
      ]);
    }
    setLoading(false);
  };

  return (
    <div className="ai-assistant-container">
      <div className="ai-chat-window">
        <div className="ai-chat-header">
          <h3 style={{ margin: 0, display: "flex", alignItems: "center", gap: "8px" }}>
            <span>GEOSENTRY Intelligence</span>
          </h3>
          <button className="icon-btn" onClick={() => window.speechSynthesis.cancel()} title="Stop Speaking">
            🔇
          </button>
        </div>
        <div className="chat-history">
          {messages.map((msg, idx) => (
            <div key={idx} className={`chat-message ${msg.sender}`}>
              <div className="chat-avatar">
                {msg.sender === "ai" ? <Bot size={20} /> : <User size={20} />}
              </div>
              <div className="chat-bubble">
                <p style={{ whiteSpace: "pre-wrap", margin: 0 }}>{msg.text}</p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="chat-message ai">
              <div className="chat-avatar"><Bot size={20} /></div>
              <div className="chat-bubble"><p>Thinking...</p></div>
            </div>
          )}
        </div>
        
        <div className="chat-input-area">
          <input
            type="text"
            placeholder="Ask about risk zones, protocols, or issue alerts..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={toggleMic} disabled={loading} style={{ background: isListening ? '#ef4444' : 'transparent', color: isListening ? 'white' : 'var(--text-color)' }}>
            <Mic size={18} className={isListening ? 'animate-pulse' : ''} />
          </button>
          <button onClick={sendMessage} disabled={loading}>
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

