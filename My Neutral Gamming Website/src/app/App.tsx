import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Tournaments } from "./components/Tournaments";
import { Players } from "./components/Players";
import { Stats } from "./components/Stats";
import { News } from "./components/News";
import { Events } from "./components/Events";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <Header />
      <Hero />
      <Tournaments />
      <Players />
      <Stats />
      <News />
      <Events />
      <Footer />
    </div>
  );
}
