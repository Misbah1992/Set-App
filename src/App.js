import './App.css';
import About from './pages/About';
import Detail from './pages/Detail';
import Footer from './pages/Footer';
import HeroSection from './pages/HeroSection';
import Navbar from './pages/Navbar';
import Review from "./pages/Review"

function App() {
  return (
    <>
      <Navbar/>
      <HeroSection/>
      <About/>
      <Detail/>
      <Review/>
      <Footer/>
    </>
  );
}

export default App;

