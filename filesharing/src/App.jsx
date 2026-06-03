import { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [downloadUrl, setDownloadUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const res = await fetch("http://localhost:8080/api/files/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Upload failed");
      }

      const data = await res.json();

      // Create full download URL
      const fullUrl = "http://localhost:8080" + data.url;

      setDownloadUrl(fullUrl);
      setLoading(false);
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Upload error!");
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>🚀 File Sharing App</h1>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        style={{ margin: "20px" }}
      />

      <br />

      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Uploading..." : "Upload File"}
      </button>

      {downloadUrl && (
        <div style={{ marginTop: "20px" }}>
          <p>Share this link:</p>
          <a href={downloadUrl} target="_blank" rel="noopener noreferrer">
            {downloadUrl}
          </a>
        </div>
      )}
    </div>
  );
}

export default App;
