export type ComposerStatus = "idle" | "sending" | "failed";

export function CommentComposer({ value, status, onChange, onSubmit }: {
  value: string; status: ComposerStatus; onChange: (v: string) => void; onSubmit: () => void;
}) {
  return (
    <form className={`composer composer--${status}`} onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder="Add a comment" />
      {status === "failed" && <p className="composer__error">Couldn't post. Try again.</p>}
      <button type="submit" disabled={status === "sending" || value.trim() === ""}>
        {status === "sending" ? "Posting…" : "Comment"}
      </button>
    </form>
  );
}
