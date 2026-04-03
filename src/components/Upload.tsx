import { useState } from "react";
import { uploadPdf } from "../api/api";

type Props = {
  onUploadSuccess: () => void;
};

export default function Upload({ onUploadSuccess }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<string>("");

  const handleUpload = async () => {
    if (!file) {
      setStatus("Please select a file first");
      return;
    }

    setStatus("Uploading...");

    try {
      const res = await uploadPdf(file);
      setStatus("✅ " + res);

      // 🔥 Trigger insights load
      onUploadSuccess();

    } catch (error: any) {
      console.error(error);
      setStatus("❌ Upload failed. Check backend or CORS.");
    }
  };

  return (
    <div className="card">
      <h2>Upload Bank Statement</h2>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />

      <button onClick={handleUpload}>Upload</button>

      <p>{status}</p>
    </div>
  );
}