// STEP 06 완료본: 컴포넌트 분리, 데이터 연결, 카테고리 필터 완료.
// 모바일 메뉴와 모달은 STEP 07, STEP 08에서 연결합니다.
import { useState } from 'react';
import ArtworkModal from './components/ArtworkModal.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import FeaturedWork from './components/FeaturedWork.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Footer from './components/Footer.jsx';
export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  return (
    <>
      <Header />


      <main>
        <Hero />
        <FeaturedWork onOpen={setSelectedProject} />
        <Skills />
        <Projects onOpen={setSelectedProject} />
      </main>

      <Footer />

      {selectedProject && (
        <ArtworkModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
