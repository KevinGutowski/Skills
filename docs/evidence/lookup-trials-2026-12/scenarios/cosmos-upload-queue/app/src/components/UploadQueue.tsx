type Upload = { id: string; name: string; progress: number; status: "queued" | "uploading" | "done" | "failed" };

export function UploadQueue({ uploads, onRetry, onCancel }: {
  uploads: Upload[]; onRetry: (id: string) => void; onCancel: (id: string) => void;
}) {
  return (
    <ul className="upload-queue">
      {uploads.map((u) => (
        <li key={u.id} className={`upload upload--${u.status}`}>
          <span className="upload__name">{u.name}</span>
          <progress value={u.progress} max={100} />
          {u.status === "failed" && <button onClick={() => onRetry(u.id)}>Retry</button>}
          {u.status === "uploading" && <button onClick={() => onCancel(u.id)}>Cancel</button>}
        </li>
      ))}
    </ul>
  );
}
