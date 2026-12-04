export function MarkdownRenderer({ content }: { content: string }) {
  const blocks = (content || "").split(/\n\n+/);

  return (
    <div className="space-y-6 text-[#111111]/85 leading-relaxed font-medium">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={idx}
              className="font-display text-xl sm:text-2xl font-bold text-[#111111] pt-5 border-t-2 border-[#111111] first:border-t-0 first:pt-0 flex items-center gap-2.5"
            >
              <span className="inline-block w-3 h-3 bg-[#FACC15] border-2 border-[#111111] shrink-0" />
              {trimmed.replace(/^##\s+/, "")}
            </h2>
          );
        }

        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={idx}
              className="font-display text-lg font-bold text-[#111111] bg-[#FEF9C3] inline-block px-2.5 py-0.5 border-2 border-[#111111]"
            >
              {trimmed.replace(/^###\s+/, "")}
            </h3>
          );
        }

        const lines = trimmed.split("\n");
        const isList = lines.every((l) => l.trim().startsWith("- "));
        if (isList) {
          return (
            <ul key={idx} className="space-y-2.5 text-sm sm:text-base pl-1">
              {lines.map((l, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-2 w-2 h-2 bg-[#2563EB] border border-[#111111] shrink-0" />
                  <span>{l.trim().replace(/^-\s+/, "")}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="text-sm sm:text-base whitespace-pre-line">
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}
