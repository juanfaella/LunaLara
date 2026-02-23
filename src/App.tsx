import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Books from './sections/Books';
import Contact from './sections/Contact/index';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Books />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
