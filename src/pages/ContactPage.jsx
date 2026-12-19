import React, { useState } from 'react';
import { Mail, RotateCcw } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { CopyButton } from '../components/CopyButton';
import { Alert } from '../components/Alert';

export function ContactPage() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Bug report');
  const [message, setMessage] = useState('');
  const [prepared, setPrepared] = useState(false);

  useSEO({
    title: 'Contact Us',
    description: 'Reach out with tool suggestions, bug reports or feedback for KaamKit.',
  });

  const formattedMessage = `Topic: ${topic}\nFrom: ${name.trim() || 'KaamKit user'}\n\n${message.trim()}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setPrepared(true);
  };

  const handleReset = () => {
    setName('');
    setTopic('Bug report');
    setMessage('');
    setPrepared(false);
  };

  return (
    <div className="container-page py-12 sm:py-16">
      <div className="mx-auto max-w-2xl space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-ink">Contact Us</h1>
          <p className="mt-2 text-sm leading-relaxed text-body sm:text-base">
            Found a bug, spotted a calculation edge case, or want to suggest a new tool? Prepare your feedback below.
          </p>
        </div>

        <Alert variant="info" title="No server-side form tracking">
          Because KaamKit runs purely in your browser without a backend server, submitting this form formats your note so you can copy and send it via your preferred support channel.
        </Alert>

        <form onSubmit={handleSubmit} className="panel space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="field-label">
                Your name (optional)
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setPrepared(false);
                }}
                placeholder="Jane Doe"
                className="field-input"
              />
            </div>

            <div>
              <label htmlFor="contact-topic" className="field-label">
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => {
                  setTopic(e.target.value);
                  setPrepared(false);
                }}
                className="field-select"
              >
                <option>Bug report</option>
                <option>Tool suggestion</option>
                <option>General feedback</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="field-label">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setPrepared(false);
              }}
              placeholder="Describe the issue or tool idea..."
              className="field-textarea"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button type="submit" className="btn-primary">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Prepare Message
            </button>
            <button type="button" onClick={handleReset} className="btn-secondary">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset
            </button>
          </div>
        </form>

        {prepared && message.trim() && (
          <div className="panel-muted space-y-3">
            <p className="text-sm font-medium text-ink">Formatted message ready to copy:</p>
            <pre className="whitespace-pre-wrap rounded-lg border border-line bg-white p-3.5 font-mono text-xs text-ink">
              {formattedMessage}
            </pre>
            <div className="flex flex-wrap items-center gap-2">
              <CopyButton text={formattedMessage} label="Copy message" variant="primary" />
              <a
                href={`mailto:support@kaamkit.example?subject=${encodeURIComponent(`[KaamKit] ${topic}`)}&body=${encodeURIComponent(formattedMessage)}`}
                className="btn-secondary"
              >
                Open in email app
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
