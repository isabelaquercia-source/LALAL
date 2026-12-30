import { useEffect, useState } from 'react'
import Layout from './components/Layout'
import Home from './sections/Home'
import Story from './sections/Story'
import ComponentsSection from './sections/ComponentsSection'
import Setup from './sections/Setup'
import HowToPlay from './sections/HowToPlay'
import Combat from './sections/Combat'
import Classes from './sections/Classes'
import Advanced from './sections/Advanced'
import Missions from './sections/Missions'
import QuizSection from './sections/QuizSection'
import Glossary from './sections/Glossary'
import Guide from './sections/Guide'
import Table from './sections/Table'

const VALID_SECTIONS = [
  'inicio',
  'guia',
  'mesa',
  'historia',
  'componentes',
  'preparacao',
  'turno',
  'combate',
  'classes',
  'avancado',
  'missoes',
  'quiz',
  'glossario',
]

function getInitialSection(): string {
  const hash = window.location.hash.replace('#/', '').replace('#', '')
  return VALID_SECTIONS.includes(hash) ? hash : 'inicio'
}

export default function App() {
  const [section, setSection] = useState(getInitialSection)

  useEffect(() => {
    const onHashChange = () => setSection(getInitialSection())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = (id: string) => {
    setSection(id)
    window.location.hash = `/${id}`
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [section])

  return (
    <Layout active={section} onNavigate={navigate}>
      {section === 'inicio' && <Home onNavigate={navigate} />}
      {section === 'guia' && <Guide onNavigate={navigate} />}
      {section === 'mesa' && <Table />}
      {section === 'historia' && <Story />}
      {section === 'componentes' && <ComponentsSection />}
      {section === 'preparacao' && <Setup />}
      {section === 'turno' && <HowToPlay />}
      {section === 'combate' && <Combat />}
      {section === 'classes' && <Classes />}
      {section === 'avancado' && <Advanced />}
      {section === 'missoes' && <Missions />}
      {section === 'quiz' && <QuizSection />}
      {section === 'glossario' && <Glossary />}
    </Layout>
  )
}
