import React, { useMemo } from 'react';
import katex from 'katex';

interface MathBlockProps {
  math: string;
  display?: boolean;
  className?: string;
}

export const MathBlock: React.FC<MathBlockProps> = ({
  math,
  display = true,
  className = '',
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return math;
    }
  }, [math, display]);

  if (display) {
    return (
      <div
        className={`my-2 overflow-x-auto ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
  return (
    <span
      className={`inline-math ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

/**
 * Finds the closing `$` for an inline math span starting at `startIdx`,
 * skipping escaped `\$` (an odd number of preceding backslashes).
 */
function findClosingDollar(input: string, startIdx: number): number {
  let i = startIdx;
  while (i < input.length) {
    if (input[i] === '$') {
      let backslashes = 0;
      let j = i - 1;
      while (j >= startIdx && input[j] === '\\') {
        backslashes++;
        j--;
      }
      if (backslashes % 2 === 0) {
        return i;
      }
    }
    i++;
  }
  return -1;
}

/**
 * Finds a closing markdown delimiter (`**` or `*`) outside any inline `$...$` math span.
 */
function findClosingDelimiter(input: string, startIdx: number, delim: '**' | '*'): number {
  let i = startIdx;
  while (i < input.length) {
    if (input[i] === '$' && input[i + 1] !== '$') {
      const endMath = findClosingDollar(input, i + 1);
      if (endMath !== -1) {
        i = endMath + 1;
        continue;
      }
    }
    if (delim === '**') {
      if (input[i] === '*' && input[i + 1] === '*') {
        return i;
      }
    } else {
      if (input[i] === '*' && input[i + 1] !== '*' && input[i - 1] !== '*') {
        return i;
      }
    }
    i++;
  }
  return -1;
}

/**
 * Recursively parses inline prose containing `**bold**`, `*italic*`, and `$...$` math,
 * cleanly supporting math nested inside bold/italic spans and `\$` inside math.
 */
function parseInline(input: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let textBuf = '';
  let tokenIdx = 0;

  const flushText = () => {
    if (textBuf) {
      nodes.push(<React.Fragment key={`${keyPrefix}-t-${tokenIdx++}`}>{textBuf}</React.Fragment>);
      textBuf = '';
    }
  };

  while (i < input.length) {
    // Inline math: $...$
    if (input[i] === '$' && input[i + 1] !== '$') {
      const endMath = findClosingDollar(input, i + 1);
      if (endMath !== -1) {
        flushText();
        const expr = input.slice(i + 1, endMath);
        nodes.push(<MathBlock key={`${keyPrefix}-m-${tokenIdx++}`} math={expr} display={false} />);
        i = endMath + 1;
        continue;
      }
    }

    // Bold: **...**
    if (input[i] === '*' && input[i + 1] === '*') {
      const endBold = findClosingDelimiter(input, i + 2, '**');
      if (endBold !== -1 && endBold > i + 2) {
        flushText();
        const inner = input.slice(i + 2, endBold);
        nodes.push(
          <strong
            key={`${keyPrefix}-b-${tokenIdx++}`}
            className="font-semibold text-slate-900 dark:text-slate-100"
          >
            {parseInline(inner, `${keyPrefix}-bi-${tokenIdx}`)}
          </strong>,
        );
        i = endBold + 2;
        continue;
      }
    }

    // Italic: *...* (must not be followed by space, and closing must not be preceded by space)
    if (input[i] === '*' && input[i + 1] !== '*' && input[i + 1] !== ' ') {
      const endItal = findClosingDelimiter(input, i + 1, '*');
      if (endItal !== -1 && endItal > i + 1 && input[endItal - 1] !== ' ') {
        flushText();
        const inner = input.slice(i + 1, endItal);
        nodes.push(
          <em key={`${keyPrefix}-i-${tokenIdx++}`} className="italic">
            {parseInline(inner, `${keyPrefix}-ii-${tokenIdx}`)}
          </em>,
        );
        i = endItal + 1;
        continue;
      }
    }

    // Newline inside inline block
    if (input[i] === '\n') {
      flushText();
      nodes.push(<br key={`${keyPrefix}-br-${tokenIdx++}`} />);
      i++;
      continue;
    }

    textBuf += input[i];
    i++;
  }

  flushText();
  return nodes;
}

interface TopSegment {
  type: 'inline' | 'display-math';
  value: string;
}

function splitDisplayMath(input: string): TopSegment[] {
  const segments: TopSegment[] = [];
  let i = 0;
  let buf = '';

  const flush = () => {
    if (buf) {
      segments.push({ type: 'inline', value: buf });
      buf = '';
    }
  };

  while (i < input.length) {
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        flush();
        segments.push({ type: 'display-math', value: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }
    buf += input[i];
    i++;
  }
  flush();
  return segments;
}

interface MathTextProps {
  text: string;
  className?: string;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const segments = useMemo(() => splitDisplayMath(text), [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) =>
        seg.type === 'display-math' ? (
          <MathBlock key={idx} math={seg.value} display />
        ) : (
          <React.Fragment key={idx}>{parseInline(seg.value, `s-${idx}`)}</React.Fragment>
        ),
      )}
    </span>
  );
};
