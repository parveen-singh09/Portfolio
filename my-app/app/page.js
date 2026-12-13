import { FrameBackground } from './components/FrameBackground';
import { Overlay } from './components/Overlay';

export default function Home() {
  return (
    <main className="relative">
      <FrameBackground />
      <Overlay />
    </main>
  );
}
