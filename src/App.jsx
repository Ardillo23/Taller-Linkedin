import Navbar from "./components/Navbar/Navbar";
import Hero from "./sections/Hero/Hero";
import Learning from "./sections/Learning/Learning";
import EventInfo from "./sections/EventInfo/EventInfo";
import Instructor from "./sections/Instructor/Instructor";
import Interpreter from "./sections/Interpreter/Interpreter";
import Accessibility from "./sections/Accessibility/Accessibility";
import FAQ from "./sections/FAQ/FAQ";
import Footer from "./components/Footer/Footer";
import FloatingSocials from "./components/FloatingButton/FloatingButton";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Learning />
      <EventInfo />
      <Instructor/>
      <Interpreter />
      <Accessibility />
      <FAQ />
      <Footer  />

      <FloatingSocials />

    </>
  );
}

export default App;