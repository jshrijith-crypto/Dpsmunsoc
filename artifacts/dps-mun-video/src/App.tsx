import VideoWithControls from './components/video/VideoWithControls';

function App() {
  return (
    <main className="w-full min-h-screen bg-black overflow-hidden flex items-center justify-center">
      <div className="w-full h-screen max-h-[56.25vw] max-w-[177.78vh] relative bg-black shadow-2xl">
        <VideoWithControls />
      </div>
    </main>
  );
}

export default App;
