import React, { useContext,useState } from "react";
import Tesseract from "tesseract.js";
import { NotesContext } from "./NotesProvider";

function ImageUpload() {
  const { appendNotes } = useContext(NotesContext);
  const [image, setImage] = useState(null);
  const [text, setText] = useState("");
  const [progress, setProgress] = useState(0);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
      setText("");
      setProgress(0);
    }
  };

  const handleExtract = async () => {
    if (!image) return;

    setProgress(0);
    setText("Extracting...");

    try {
      const { data } = await Tesseract.recognize(image, "eng", {
        logger: (m) => {
          if (m.status === "recognizing text") {
            setProgress(Math.floor(m.progress * 100));
          }
        },
      });
      appendNotes(data.text);
      setText(data.text);
    } catch (err) {
      console.error("OCR Error:", err);
      setText("Error extracting text.");
    }
  };
  
  return (
    <div style={{ padding: "20px" }}>
      <h1>📄 OCR with Tesseract.js</h1>

      <input type="file" accept="image/*" onChange={handleChange} />

      {image && (
        <div>
          <img
            src={image}
            alt="preview"
            style={{ maxWidth: "300px", marginTop: "10px" }}
          />
          <div style={{ margin: "10px 0" }}>
            <button onClick={handleExtract}>Extract Text</button>
          </div>
        </div>
      )}

      {/* {progress > 0 && progress < 100 && (
        <p>⏳ Processing: {progress}%</p>
      )}

      {text && (
        <div style={{ marginTop: "20px" }}>
          <h3>Extracted Text:</h3>
          <textarea
            value={text}
            readOnly
            rows="10"
            cols="50"
            style={{ width: "100%" }}
          />
        </div>
      )} */}
    </div>
  );
}

export default ImageUpload;




