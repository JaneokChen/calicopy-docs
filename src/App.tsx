import { BackgroundVideo } from "./components/background-video";
import { Hero } from "./components/hero";
import { Navbar } from "./components/navbar";

export default function App() {
  return (
    <div className="relative min-h-[100svh] overflow-hidden bg-[var(--page-bg)]">
      <BackgroundVideo />
      <Navbar />
      <Hero />
    </div>
  );
}
