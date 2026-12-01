import { useCallback, useEffect, useRef, useState } from 'react';
import { askLily, CHAT_ERRORS } from '../utils/aiClient';
import { useUi } from '../context/UiContext';
import { LogoMark } from './Logo';
import './ChatWidget.css';

const SUGGESTIONS = [
  'What services do you offer?',
  'Packages and pricing',
  'How does the free audit work?',
  'Which package is right for me?',
];
const GREETING = 'Hi, I’m Lily, the Bhramastra assistant. Ask me about our services, packages or the free audit.';
const THINKING = 'Thinking…';

// "Lily" — floating AI assistant (see utils/aiClient.js for how it connects).
export default function ChatWidget() {
  const { menuOpen } = useUi();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]); // { from: 'bot' | 'user', text }
  const [showChips, setShowChips] = useState(false);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);

  const turns = useRef([]);
  const controller = useRef(null);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  const greeted = useRef(false);
  const toggle = useCallback((next) => {
    setOpen(next);
    if (next && !greeted.current) {
      greeted.current = true;
      setMessages([{ from: 'bot', text: GREETING }]);
      setShowChips(true);
    }
  }, []);

  // Focus the input when the panel opens; Escape closes it.
  useEffect(() => {
    if (!open) return undefined;
    inputRef.current && inputRef.current.focus();
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Keep the newest message in view.
  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages]);

  // Abort any request in flight on unmount.
  useEffect(() => () => controller.current && controller.current.abort(), []);

  const setLastBotText = (text) =>
    setMessages((m) => {
      const copy = m.slice();
      copy[copy.length - 1] = { from: 'bot', text };
      return copy;
    });

  const send = async (raw) => {
    const q = (raw || '').trim();
    if (!q || busy) return;
    setShowChips(false);
    setInput('');
    setMessages((m) => [...m, { from: 'user', text: q }, { from: 'bot', text: THINKING }]);
    setBusy(true);

    turns.current.push({ role: 'user', content: q });
    turns.current = turns.current.slice(-10);
    while (turns.current.length && turns.current[0].role !== 'user') turns.current.shift();

    controller.current = new AbortController();
    let streamed = '';
    try {
      const text = await askLily(turns.current, {
        signal: controller.current.signal,
        onText: (t) => {
          streamed = t;
          setLastBotText(t);
        },
      });
      setLastBotText(text);
      turns.current.push({ role: 'assistant', content: text });
    } catch (err) {
      const code = err && err.code;
      if (code === 'cancelled') setLastBotText(streamed || 'Stopped.');
      else if (err && err.text) setLastBotText(err.text);
      else setLastBotText(CHAT_ERRORS[code] || CHAT_ERRORS.default);
      const last = turns.current[turns.current.length - 1];
      if (last && last.role === 'user') turns.current.pop();
    } finally {
      setBusy(false);
      controller.current = null;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (busy) {
      controller.current && controller.current.abort();
      return;
    }
    send(input);
  };

  return (
    <div className={`chat ${open ? 'is-open' : ''} ${menuOpen ? 'is-hidden' : ''}`}>
      {open && (
        <div className="chat__panel" role="dialog" aria-label="Chat with Lily">
          <div className="chat__header">
            <LogoMark size={34} />
            <div>
              <b>LILY</b>
              <small>Bhramastra’s AI assistant</small>
            </div>
            <button type="button" className="chat__close" aria-label="Close chat" onClick={() => toggle(false)}>
              &times;
            </button>
          </div>

          <div className="chat__messages" ref={listRef} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`chat__msg chat__msg--${m.from}`}>
                {m.text}
              </div>
            ))}
          </div>

          {showChips && (
            <div className="chat__chips">
              {SUGGESTIONS.map((q) => (
                <button key={q} type="button" onClick={() => send(q)}>
                  {q}
                </button>
              ))}
            </div>
          )}

          <form className="chat__form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question"
              aria-label="Your question"
              autoComplete="off"
            />
            <button type="submit">{busy ? 'Stop' : 'Send'}</button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="chat__launcher"
        aria-label={open ? 'Close chat with Lily' : 'Chat with Lily'}
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12a8 8 0 0 1-11.6 7.1L3 20l1-4.6A8 8 0 1 1 21 12z" />
        </svg>
      </button>
    </div>
  );
}
