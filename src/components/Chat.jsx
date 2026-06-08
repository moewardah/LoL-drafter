import './Chat.css';
import { useState } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import { aiClient, requestBody, messages } from '../lib/openai';

const Chat = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getResponse = async () => {
    setResponse(''); // clear previous answer
    const stream = await aiClient.chat.completions.create(requestBody);
    let fullText = ''; // accumulate raw markdown here
    for await (const chunk of stream) {
      const delta = chunk.choices[0].delta.content;
      if (delta) {
        fullText += delta; // raw text grows chunk by chunk
        const cleanHTML = DOMPurify.sanitize(marked.parse(fullText)); // parse the whole thing each time
        setResponse(cleanHTML); // replace, not append
      }
    }
    return fullText; // raw markdown for the messages array as assistant
  };

  const handleMsgSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const userMsg = { role: 'user', content: input };
      messages.push(userMsg);
      const assistantText = await getResponse();
      messages.push({ role: 'assistant', content: assistantText });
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
                {loading && !response ? (
                  <div className="ai-loading" aria-label="Loading">
                    <span />
                    <span />
                    <span />
                  </div>
                ) : (
                  <div dangerouslySetInnerHTML={{ __html: response }} />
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
