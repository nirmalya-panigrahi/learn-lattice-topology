import katex from 'katex';
import {memo, useMemo} from 'react';

interface MathTexProps {
  math: string;
  display?: boolean;
  className?: string;
}

export const MathTex = memo(function MathTex({math, display = false, className = ''}: MathTexProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: display,
        throwOnError: false,
        strict: 'ignore',
        trust: false,
      });
    } catch {
      return null;
    }
  }, [math, display]);

  if (html === null) {
    return (
      <code className={`font-mono text-sm text-red-700 ${className}`}>
        {math}
      </code>
    );
  }

  if (display) {
    return (
      <div
        className={`math-display ${className}`}
        dangerouslySetInnerHTML={{__html: html}}
      />
    );
  }

  return (
    <span
      className={`math-inline ${className}`}
      dangerouslySetInnerHTML={{__html: html}}
    />
  );
});

interface MathTextProps {
  text: string;
  className?: string;
}

interface TextSegment {
  type: 'text' | 'inline' | 'display';
  value: string;
}

export function splitMathSegments(input: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let cursor = 0;

  while (cursor < input.length) {
    const nextDisplay = input.indexOf('$$', cursor);
    const nextInline = input.indexOf('$', cursor);

    if (nextDisplay !== -1 && (nextInline === -1 || nextDisplay <= nextInline)) {
      if (nextDisplay > cursor) {
        segments.push({type: 'text', value: input.slice(cursor, nextDisplay)});
      }
      const endDisplay = input.indexOf('$$', nextDisplay + 2);
      if (endDisplay === -1) {
        segments.push({type: 'text', value: input.slice(nextDisplay)});
        break;
      }
      segments.push({type: 'display', value: input.slice(nextDisplay + 2, endDisplay).trim()});
      cursor = endDisplay + 2;
      continue;
    }

    if (nextInline !== -1) {
      if (nextInline > cursor) {
        segments.push({type: 'text', value: input.slice(cursor, nextInline)});
      }
      const endInline = input.indexOf('$', nextInline + 1);
      if (endInline === -1) {
        segments.push({type: 'text', value: input.slice(nextInline)});
        break;
      }
      segments.push({type: 'inline', value: input.slice(nextInline + 1, endInline)});
      cursor = endInline + 1;
      continue;
    }

    segments.push({type: 'text', value: input.slice(cursor)});
    break;
  }

  return segments;
}

export const MathText = memo(function MathText({text, className = ''}: MathTextProps) {
  const segments = useMemo(() => splitMathSegments(text), [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'display') {
          return <MathTex key={idx} math={seg.value} display className="my-2" />;
        }
        if (seg.type === 'inline') {
          return <MathTex key={idx} math={seg.value} />;
        }
        return <span key={idx}>{seg.value}</span>;
      })}
    </span>
  );
});
