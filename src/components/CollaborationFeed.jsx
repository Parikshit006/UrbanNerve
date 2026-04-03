import { useState, useEffect, useRef } from 'react';
import { collaborationMessages, monsoonModeMessage } from '../data/collaborationFeed';
import { useMonsoon } from '../App';

export default function CollaborationFeed() {
  const { monsoonMode } = useMonsoon();
  const [messages, setMessages] = useState(collaborationMessages);
  const [monsoonAdded, setMonsoonAdded] = useState(false);
  const feedRef = useRef(null);

  useEffect(() => {
    if (monsoonMode && !monsoonAdded) {
      setMessages((prev) => [monsoonModeMessage, ...prev]);
      setMonsoonAdded(true);
    }
    if (!monsoonMode && monsoonAdded) {
      setMessages(collaborationMessages);
      setMonsoonAdded(false);
    }
  }, [monsoonMode, monsoonAdded]);

  return (
    <div className="section" id="collaboration-feed">
      <h2 className="section-header">
        <span>🔗</span> Cross-Agent Intelligence — Agents sharing signals in real time
      </h2>
      <div className="collab-feed" ref={feedRef}>
        {messages.map((msg, i) => (
          <div className="collab-message" key={`${msg.time}-${i}`}>
            <span className="collab-time">[{msg.time}]</span>
            <span className="collab-agents">
              <span style={{ color: msg.fromColor }}>{msg.fromIcon} {msg.from}</span>
              <span className="collab-arrow"> → </span>
              <span style={{ color: '#94a3b8' }}>{msg.toIcon} {msg.to}</span>
            </span>
            <span className="collab-text">{msg.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
