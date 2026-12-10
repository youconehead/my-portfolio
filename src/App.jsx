import './App.css';
import Food from "./components/Food";
import Footer from "./components/Footer";
import Header from "./components/Header";
import InterestCard from "./components/InterestCard";
import AboutMeCard from "./components/AboutMeCard";
import About from "./pages/About";
function App() {
  return(
    <div>
      <Header />
      <main>
        <h2>Welcome to my website!</h2>
        <Food />
      </main>
      <Footer />
      <InterestCard />
      <AboutMeCard />
      <About />
    </div>
  );
}
export default App;