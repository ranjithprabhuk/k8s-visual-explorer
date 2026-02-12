import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  showLineNumbers?: boolean;
  className?: string;
}

export function CodeBlock({
  code,
  language = 'yaml',
  title,
  showLineNumbers = true,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={clsx(
        'rounded-xl overflow-hidden border border-harbor-border',
        className
      )}
    >
      {title && (
        <div className="flex items-center justify-between px-4 py-2 bg-harbor-border/50 border-b border-harbor-border">
          <span className="text-xs font-medium text-harbor-muted">
            {title}
          </span>
          <button
            onClick={handleCopy}
            className="p-1 hover:bg-harbor-border rounded text-harbor-muted hover:text-harbor-text transition-colors"
            aria-label="Copy code"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
          </button>
        </div>
      )}
      <SyntaxHighlighter
        language={language}
        style={vscDarkPlus}
        showLineNumbers={showLineNumbers}
        customStyle={{
          margin: 0,
          padding: '1rem',
          background: '#1E293B',
          fontSize: '0.8125rem',
        }}
      >
        {code.trim()}
      </SyntaxHighlighter>
    </div>
  );
}
