import Header from './components/Header';
import Hero from './components/Hero';
import Models from './components/Models';
import FinalCTA from './components/FinalCTA';

export default function App() {
  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <Models />
        <FinalCTA />
      </main>
    </>
  );
}
