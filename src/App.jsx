import Hero from "./components/Hero";
import Projects from "./components/Projects";
import AboutMe from "./components/AboutMe";
import AISection from "./components/AISection";
import ThinkingSection from "./components/ThinkingSection";

function App() {
  return (
    <div className="bg-bg text-white min-h-screen">
      <Hero />
      <AboutMe />
      <Projects />
      <AISection />
      <ThinkingSection/>
      
    </div>
  );
}

export default App;
