import './App.css';
import Login from './component/Login';  
import ImageUpload from './component/ImageUpload';
import FileUpload from './component/FileUpload';
import TextEditor from './component/TextEditor';
import {NotesProvider}  from './component/NotesProvider';
import VoiceToText from './component/VoiceToText';

function App() {
  return (
    <>
      <div className="App">
        <h1>Implementing Google OAuth in MERN</h1>
        <div className="center">
          <Login />

          <NotesProvider>
            <ImageUpload />
            <FileUpload />
            <TextEditor />
            {/* <VoiceToText/> */}
          </NotesProvider>
        </div>
      </div>
    </>
  );
}

export default App;
