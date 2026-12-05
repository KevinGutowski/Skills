import { UploadQueue } from "../components/UploadQueue";

export default (
  <UploadQueue
    uploads={[
      { id: "1", name: "brief.pdf", progress: 100, status: "done" },
      { id: "2", name: "hero.png", progress: 40, status: "uploading" },
    ]}
    onRetry={() => {}}
    onCancel={() => {}}
  />
);
