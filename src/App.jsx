import { useState } from 'react';
import './App.css';
import Header from './components/Header/Header';
import Stack from './components/Stack/Stack';
import Informations from './components/Informations/Informations';
import Projects from './components/Projects/Projects';
import BackToTop from './components/BackToTop/BackToTop';

function App() {

  const [lang, setLang] = useState('en');

  return (
    <main className="mainSection">
      <Header lang={lang} setLang={setLang} id="home"/>
      <Stack lang={lang} id="stack"/>
      <Informations lang={lang} id="about"/>
      <Projects lang={lang} id="projects"/>
      <BackToTop lang={lang}/>
    </main>
  );
}

export default App;