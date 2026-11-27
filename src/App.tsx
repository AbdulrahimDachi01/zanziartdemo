import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Departments } from './components/Departments';
import { Welcome } from './components/Welcome';
import { Collection } from './components/Collection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Departments />
        <Welcome />
        <Collection />
      </main>
      <Footer />
    </>
  );
}
