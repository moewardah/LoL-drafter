import { useState } from 'react';
import './Chat.css';
import { marked } from 'marked';
import { messages, getResponse } from '../lib/openai';

const Chat = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleMsgSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const userMsg = { role: 'user', content: input };
      messages.push(userMsg);
      const responseMsg = await getResponse();
      messages.push(responseMsg);
      const markedOutput = marked.parse(responseMsg.content);
      setOutput(markedOutput);
      setInput('');
    } catch (error) {
      messages.pop();
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleMsgSubmit(e);
    }
  };

  return (
    <div className="chat-wrapper">
      <div className="chat-panel">
        <div className="chat-panel-inner">
          <form onSubmit={handleMsgSubmit}>
            <fieldset className="chat-fieldset">
              <legend className="chat-legend">
                <span className="chat-legend-text">lol Draft master</span>
              </legend>
              <label className="input-label" htmlFor="userInput">
                Enemy champion &amp; lane
              </label>
              <textarea
                className="chat-textarea"
                name="userInput"
                id="userInput"
                placeholder="Sion toplane"
                value={input}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
              />
              <div className="chat-divider" aria-hidden="true" />
              <span className="ai-response-label">Advisor Response</span>
              <div
                className="ai-response"
                aria-live="polite"
                aria-label="AI response"
              >
                {loading ? (
                  <div className="ai-loading" aria-label="Loading">
                    <span />
                    <span />
                    <span />
                  </div>
                ) : (
                  <div dangerouslySetInnerHTML={{ __html: output }} />
                )}
              </div>
            </fieldset>
            <div className="chat-footer">
              {error && (
                <span className="chat-error">Error: {error.message}</span>
              )}
              <button type="submit" className="send-button">
                Send
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Chat;
