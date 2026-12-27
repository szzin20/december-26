import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Memories from './components/Memories.jsx'
import WaveDivider from './components/WaveDivider.jsx'
import Wishes from './components/Wishes.jsx'

export default function App() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="A day for Alex home">
          <span className="wordmark__icon">✳</span> a day for Queen
        </a>
        <nav aria-label="Main navigation">
          <a href="#wishes">Wishes</a>
          <a href="#memories">Memories</a>
        </nav>
      </header>
      <main>
        <Hero />
        <WaveDivider />
        <Wishes />
        <WaveDivider />
        <Memories />
      </main>
      <Footer />
    </>
  )
}
