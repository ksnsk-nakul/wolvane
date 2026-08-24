import './App.css'
import SEO  from './components/SEO.tsx'

function App() {

  return (
    <>
      <SEO title="KSNSK" description="Laravel Developer with 2+ years of production experience building and maintaining live, revenue-critical systems" image="/favicon.svg" />
      <section id="center">
        <div>
          <h1>K S Nakul Sri Kuber</h1>
          <p>
            A <strong>Laravel Developer</strong> with 2+ years of production experience building and maintaining live, revenue-critical systems.
          </p>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
