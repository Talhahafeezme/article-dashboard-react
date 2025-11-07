import React, { useState } from "react";
import { uploadThumbnail } from "../services/upload";

export default function UploadThumbnail({ articles = [], showTitle = true }) {
  const [selectedArticle, setSelectedArticle] = useState("");
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    if (!selectedArticle) return setError("Please select an article.");
    if (!file) return setError("Please choose an image file.");

    const sizeMB = file.size / 1024 / 1024;
    if (sizeMB > 2) return setError("File must be under 2 MB.");
    if (!["image/jpeg", "image/png"].includes(file.type))
      return setError("Only JPG or PNG files are allowed.");

    setUploading(true);
    try {
      const response = await uploadThumbnail(selectedArticle, file);
      setResult(response);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ marginTop: showTitle ? 40 : 0 }}>
      {showTitle && <h2>Upload Thumbnail</h2>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="article" style={{ marginRight: 8 }}>Select article:</label>
          <select
            id="article"
            value={selectedArticle}
            onChange={(e) => setSelectedArticle(e.target.value)}
            style={{ padding: 6 }}
          >
            <option value="">-- Choose an article --</option>
            {articles.map((a) => (
              <option key={a.id} value={a.id}>
                {a.title}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: 12 }}>
          <input
            type="file"
            accept="image/jpeg, image/png"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </div>

        <button type="submit" disabled={uploading}>
          {uploading ? "Uploading..." : "Upload"}
        </button>
      </form>

      {error && <p style={{ color: "crimson" }}>❌ {error}</p>}
      {result?.success && (
        <div style={{ marginTop: 16 }}>
          <p>✅ {result.message}</p>
          <img
            src={result.image_url}
            alt="Uploaded thumbnail"
            style={{ maxWidth: 200, borderRadius: 8, marginTop: 8 }}
          />
        </div>
      )}
    </div>
  );
}
