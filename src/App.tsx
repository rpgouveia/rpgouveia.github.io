import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Experience from './components/Experience'
import Publications from './components/Publications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useI18n } from './i18n'
import { ui } from './content/site'

export default function App() {
  const { t } = useI18n()
  return (
    <>
      <a className="skip-link" href="#conteudo">
        {t(ui.skipToContent)}
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Publications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
