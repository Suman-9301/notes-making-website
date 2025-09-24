// import React, { useState, useContext } from "react";
// import { GlobalWorkerOptions, getDocument } from "pdfjs-dist";
// import { createWorker } from "tesseract.js";
// import { NotesContext } from "./NotesProvider";

// // Attach worker (works in CRA/Webpack 5)
// GlobalWorkerOptions.workerSrc = new URL(
//   "pdfjs-dist/build/pdf.worker.min.mjs",
//   import.meta.url
// ).toString();

// function PDFUpload() {
//   const { appendNotes } = useContext(NotesContext);
//   const [file, setFile] = useState(null);
//   const [text, setText] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleChange = (event) => {
//     const selectedFile = event.target.files[0];
//     if (selectedFile) {
//       setFile(selectedFile);
//       setText("");
//     }
//   };

//   const handleExtract = async () => {
//     if (!file) return;
//     setLoading(true);

//     try {
//       const arrayBuffer = await file.arrayBuffer(); // ✅ simpler than FileReader
//       const typedarray = new Uint8Array(arrayBuffer);

//       // Load PDF
//       const pdf = await getDocument(typedarray).promise;

//       let extractedText = "";

//       for (let i = 1; i <= pdf.numPages; i++) {
//         const page = await pdf.getPage(i);

//         // Try extracting text first
//         const textContent = await page.getTextContent();
//         const pageText = textContent.items.map((s) => s.str).join(" ");
//         extractedText += pageText + "\n";

//         // If no text found → OCR
//         if (!pageText.trim()) {
//           const canvas = document.createElement("canvas");
//           const viewport = page.getViewport({ scale: 1.5 });
//           const context = canvas.getContext("2d");
//           canvas.height = viewport.height;
//           canvas.width = viewport.width;

//           await page.render({ canvasContext: context, viewport }).promise;

//           // OCR with Tesseract.js
//           const worker = await createWorker("eng");
//           const {
//             data: { text: ocrText },
//           } = await worker.recognize(canvas);
//           await worker.terminate();
//           extractedText += ocrText + "\n";
//         }
//       }

//       appendNotes(extractedText);
//       setText(extractedText);
//     } catch (err) {
//       console.error("Error reading PDF:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>📑 Upload PDF (Text or Scanned Image)</h2>
//       <input type="file" accept="application/pdf" onChange={handleChange} />

//       {file && (
//         <div style={{ marginTop: "10px" }}>
//           <button onClick={handleExtract} disabled={loading}>
//             {loading ? "Processing..." : "Extract Text"}
//           </button>
//         </div>
//       )}

//       {/* {text && (
//         <div style={{ marginTop: "20px" }}>
//           <h3>Extracted Text:</h3>
//           <textarea
//             rows="20"
//             cols="80"
//             value={text}
//             readOnly
//             style={{ width: "100%" }}
//           />
//         </div>
//       )} */}
//     </div>
//   );
// }

// export default PDFUpload;

import React, { useState, useContext } from "react";
import { GlobalWorkerOptions, getDocument } from "pdfjs-dist";
import { createWorker } from "tesseract.js";
import { NotesContext } from "./NotesProvider";
import mammoth from "mammoth";

// Attach PDF worker
GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

function FileUpload() {
  const { appendNotes } = useContext(NotesContext);
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setText("");
    }
  };

  const handleExtract = async () => {
    if (!file) return;
    setLoading(true);

    try {
      let extractedText = "";

      if (file.type === "application/pdf") {
        // ---- Handle PDF ----
        const arrayBuffer = await file.arrayBuffer();
        const typedarray = new Uint8Array(arrayBuffer);
        const pdf = await getDocument(typedarray).promise;

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const pageText = textContent.items.map((s) => s.str).join(" ");
          extractedText += pageText + "\n";

          // OCR fallback
          if (!pageText.trim()) {
            const canvas = document.createElement("canvas");
            const viewport = page.getViewport({ scale: 1.5 });
            const context = canvas.getContext("2d");
            canvas.height = viewport.height;
            canvas.width = viewport.width;
            await page.render({ canvasContext: context, viewport }).promise;

            const worker = await createWorker("eng");
            const {
              data: { text: ocrText },
            } = await worker.recognize(canvas);
            await worker.terminate();
            extractedText += ocrText + "\n";
          }
        }
      } else if (
        file.type ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ) {
        // ---- Handle Word (DOCX) ----
        const arrayBuffer = await file.arrayBuffer();
        const { value } = await mammoth.extractRawText({ arrayBuffer });
        extractedText = value;
      } else {
        extractedText = "❌ Unsupported file type.";
      }

      appendNotes(extractedText);
      setText(extractedText);
    } catch (err) {
      console.error("Error extracting text:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📑 Upload PDF or Word (DOCX)</h2>
      <input
        type="file"
        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onChange={handleChange}
      />

      {file && (
        <div style={{ marginTop: "10px" }}>
          <p>
            <strong>File type:</strong> {file.type}
          </p>
          <button onClick={handleExtract} disabled={loading}>
            {loading ? "Processing..." : "Extract Text"}
          </button>
        </div>
      )}

      {/* {text && (
        <div style={{ marginTop: "20px" }}>
          <h3>Extracted Text:</h3>
          <textarea
            rows="20"
            cols="80"
            value={text}
            readOnly
            style={{ width: "100%" }}
          />
        </div>
      )} */}
    </div>
  );
}

export default FileUpload;
