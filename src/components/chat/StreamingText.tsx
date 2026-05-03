"use client";

export function StreamingText({
  text,
  isLive,
}: {
  text: string;
  isLive: boolean;
}) {
  const tokens = (text.match(/\S+|\s+/g) ?? []).map((p, i) => ({
    text: p,
    key: `${i}`,
  }));

  return (
    <p className="whitespace-pre-wrap text-base leading-relaxed">
      {tokens.map((t) => {
        const isWhitespace = /^\s+$/.test(t.text);
        const animate = isLive && !isWhitespace;
        return (
          <span
            key={t.key}
            className={animate ? "word-stream inline-block" : undefined}
          >
            {t.text}
          </span>
        );
      })}
    </p>
  );
}
