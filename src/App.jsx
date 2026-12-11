import SmoothScrollProvider from './components/motion/SmoothScrollProvider';
import ScrollProgressRail from './components/motion/ScrollProgressRail';
import ClickSpark from './components/reactbits/ClickSpark';
import Navbar from './components/sections/Navbar';
import HeroParallaxStage from './components/sections/HeroParallaxStage';
import StickyManifesto from './components/sections/StickyManifesto';
import ProjectScrollDeck from './components/sections/ProjectScrollDeck';
import SkillsArchitecture from './components/sections/SkillsArchitecture';
import EducationTimeline from './components/sections/EducationTimeline';
import ContactFooter from './components/sections/ContactFooter';

export default function App() {
  return (
    <SmoothScrollProvider>
      <ClickSpark sparkColor="#ef4444" sparkSize={11} sparkRadius={22} sparkCount={9} duration={420}>
        <div className="relative min-h-[100svh] overflow-x-clip bg-[#09090b] text-[#f4f1ea]">
          <ScrollProgressRail />
          <Navbar />
          <main>
            <HeroParallaxStage />
            <StickyManifesto />
            <ProjectScrollDeck />
            <SkillsArchitecture />
            <EducationTimeline />
          </main>
          <ContactFooter />
        </div>
      </ClickSpark>
    </SmoothScrollProvider>
  );
}
