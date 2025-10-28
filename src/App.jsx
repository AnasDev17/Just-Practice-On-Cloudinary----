import React, { useState } from 'react';
import './App.css';

function App() {
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setLoading(true);

      const data = new FormData();
      data.append("file", file);
      data.append("upload_preset", "First_Try");
      data.append("cloud_name", "djsz4wyji");

      const res = await fetch("https://api.cloudinary.com/v1_1/djsz4wyji/image/upload", {
        method: "POST",
        body: data,
      });

      const uploadImageURL = await res.json();
      console.log(uploadImageURL);

      if (uploadImageURL.secure_url) {
        setImageUrl(uploadImageURL.secure_url);
        alert("✅ Image uploaded successfully!");
      } else {
        alert("❌ Upload failed: " + (uploadImageURL.error?.message || "Unknown error"));
      }
    } catch (error) {
      console.error(error);
      alert("⚠️ Something went wrong: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          textAlign: 'center',
          flexDirection: 'column',
          gap: '20px',
        }}
      >
        <div>
          <h1>Image Upload to Cloudinary</h1>
          <p>Select an image file to upload it to Cloudinary.</p>
        </div>

        <div className="container">
          <label className="custom-file-upload">
            <input type="file" onChange={handleFile} />
            {loading ? "Uploading..." : "Choose a file"}
          </label>
        </div>

        {imageUrl && (
          <div>
            <img
              src={imageUrl}
              alt="Uploaded"
              width="250"
              style={{ borderRadius: '10px', marginTop: '10px' }}
            />
          </div>
        )}
      </div>
    </>
  );
}

export default App;
