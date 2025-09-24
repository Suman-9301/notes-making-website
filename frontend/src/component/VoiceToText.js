// import React, { useContext, useState } from "react";
// import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
// import { NotesContext } from "./NotesProvider";
// import useClipboard from "react-use-clipboard";


// function VoiceToText() {
//     // const { quillRef } = useContext(NotesContext);
//     // const [isCopied, setIsCopied] = useState(false);

//     // const startListening = () => SpeechRecognition.startListening({ continuous: true, language: 'en-IN' });
//     // const { transcript, browserSupportsSpeechRecognition } = useSpeechRecognition();

//     // const copyToClipboard = () => {
//     //     if (transcript) {
//     //         navigator.clipboard.writeText(transcript)
//     //             .then(() => {
//     //                 setIsCopied(true);
//     //                 setTimeout(() => setIsCopied(false), 1000);
//     //             })
//     //             .catch(err => {
//     //                 console.error('Failed to copy: ', err);
//     //             });
//     //     }
//     // };

//     // const insertTranscript = () => {
//     //     if (quillRef.current && transcript) {
//     //         const quill = quillRef.current.getEditor();
//     //         const range = quill.getSelection();
//     //         const position = range ? range.index : quill.getLength();
//     //         quill.insertText(position, transcript, "user");
//     //     }
//     // };

//     // if (!browserSupportsSpeechRecognition) {
//     //     return (
//     //         <div style={{ padding: "20px" }}>
//     //             <h2>🎤 Voice to Text</h2>
//     //             <p style={{ color: "#d32f2f" }}>
//     //                 Speech recognition is not supported in your browser.
//     //             </p>
//     //         </div>
//     //     );
//     // }

//     // return (
//     //     <div style={{ padding: "20px" }}>
//     //         <h2>🎤 Voice to Text</h2>
            
//     //         <div 
//     //             style={{ 
//     //                 border: "1px solid #ccc", 
//     //                 padding: "10px", 
//     //                 minHeight: "50px", 
//     //                 marginBottom: "10px",
//     //                 borderRadius: "4px"
//     //             }}
//     //         >
//     //             {transcript || "Speech will appear here..."}
//     //         </div>

//     //         <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
//     //             <button 
//     //                 onClick={copyToClipboard}
//     //                 disabled={!transcript}
//     //                 style={{
//     //                     padding: "8px 16px",
//     //                     backgroundColor: transcript ? "#4CAF50" : "#ccc",
//     //                     color: "white",
//     //                     border: "none",
//     //                     borderRadius: "4px",
//     //                     cursor: transcript ? "pointer" : "not-allowed"
//     //                 }}
//     //             >
//     //                 {isCopied ? 'Copied!' : 'Copy to clipboard'}
//     //             </button>
//     //             <button 
//     //                 onClick={startListening}
//     //                 style={{
//     //                     padding: "8px 16px",
//     //                     backgroundColor: "#2196F3",
//     //                     color: "white",
//     //                     border: "none",
//     //                     borderRadius: "4px",
//     //                     cursor: "pointer"
//     //                 }}
//     //             >
//     //                 Start Listening
//     //             </button>
//     //             <button 
//     //                 onClick={SpeechRecognition.stopListening}
//     //                 style={{
//     //                     padding: "8px 16px",
//     //                     backgroundColor: "#ff4444",
//     //                     color: "white",
//     //                     border: "none",
//     //                     borderRadius: "4px",
//     //                     cursor: "pointer"
//     //                 }}
//     //             >
//     //                 Stop Listening
//     //             </button>
//     //             <button 
//     //                 onClick={insertTranscript}
//     //                 disabled={!transcript}
//     //                 style={{
//     //                     padding: "8px 16px",
//     //                     backgroundColor: transcript ? "#9C27B0" : "#ccc",
//     //                     color: "white",
//     //                     border: "none",
//     //                     borderRadius: "4px",
//     //                     cursor: transcript ? "pointer" : "not-allowed"
//     //                 }}
//     //             >
//     //                 Insert to Editor
//     //             </button>
//     //         </div>

//     //         <p style={{ marginTop: "10px", color: "#666" }}>
//     //             Click "Start Listening" and speak to convert your voice to text
//     //         </p>
//     //     </div>
//     // );

//     const [textToCopy, setTextToCopy] = useState();
//     const [isCopied, setCopied] = useClipboard(textToCopy, {
//         successDuration:1000
//     });

//     const startListening = () => SpeechRecognition.startListening({ continuous: true, language: 'en-IN' });
//     const { transcript, browserSupportsSpeechRecognition } = useSpeechRecognition();

//     if (!browserSupportsSpeechRecognition) {
//         return null
//     }

//     return (
//         <>
//             <div className="container">
//                 <h2>Speech to Text Converter</h2>
//                 <br/>
//                 <p>A React hook that converts speech from the microphone to text and makes it available to your React
//                     components.</p>

//                 <div className="main-content" onClick={() =>  setTextToCopy(transcript)}>
//                     {transcript}
//                 </div>

//                 <div className="btn-style">

//                     <button onClick={setCopied}>
//                         {isCopied ? 'Copied!' : 'Copy to clipboard'}
//                     </button>
//                     <button onClick={startListening}>Start Listening</button>
//                     <button onClick={SpeechRecognition.stopListening}>Stop Listening</button>

//                 </div>

//             </div>

//         </>
//     );
// }

// export default VoiceToText;

import React, { useContext, useState, useEffect } from "react";
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { NotesContext } from "./NotesProvider";

function VoiceToText() {
    

    const{
        transscript,
        listening,
        resetTranscript,
        browserSupportsSpeechRecognition
    } = useSpeechRecognition()

    if(!browserSupportsSpeechRecognition){
        return <span>Your Browser doesn't support speech to text</span>
    }
    return(
        <>
        <div>
            <p>Microphone: {listening ? 'on' : 'off' }</p>
            <button onClick={SpeechRecognition.startListening}>Start</button>
            <button onClick={SpeechRecognition.stopListening}>Stop</button>
            <button onClick={resetTranscript}>Reset</button>
            <p>{transscript}</p>
        </div>
        </>
    )

}

export default VoiceToText;