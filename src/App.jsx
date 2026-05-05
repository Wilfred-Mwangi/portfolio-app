import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import ProjectList from './components/ProjectList'
import SearchBar from './components/SearchBar'
import AddProjectForm from './components/AddProjectForm'
import './App.css'

const initialProjects = [
  { id: 1, title: 'Brand Identity for Luxe Hotel', description: 'Logo, stationery, and brand guidelines.', image: 'https://via.placeholder.com/300x200?text=Project+1' },
  { id: 2, title: 'E-commerce Web App', description: 'React frontend + Node backend.', image: 'https://via.placeholder.com/300x200?text=Project+2' },
  { id: 3, title: 'Mobile App for Fitness Coach', description: 'UI/UX design and React Native prototype.', image: 'https://via.placeholder.com/300x200?text=Project+3' },
]

function App() {
  const [projects, setProjects] = useState(initialProjects)
  const [searchTerm, setSearchTerm] = useState('')

  const addProject = (newProject) => {
    const projectWithId = { ...newProject, id: Date.now() }
    setProjects([...projects, projectWithId])
  }

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Creative Portfolio</h1>
          <p>Showcasing our best work – add, search, and explore projects.</p>
        </div>
      </section>

      <div className="portfolio-section">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <AddProjectForm onAddProject={addProject} />
        <ProjectList projects={filteredProjects} />
      </div>

      <div className="ticks"></div>
      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li><a href="https://vite.dev/" target="_blank"><img className="logo" src={viteLogo} alt="" />Explore Vite</a></li>
            <li><a href="https://react.dev/" target="_blank"><img className="button-icon" src={reactLogo} alt="" />Learn more</a></li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li><a href="https://github.com/vitejs/vite" target="_blank"><svg className="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#github-icon"></use></svg>GitHub</a></li>
            <li><a href="https://chat.vite.dev/" target="_blank"><svg className="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#discord-icon"></use></svg>Discord</a></li>
            <li><a href="https://x.com/vite_js" target="_blank"><svg className="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#x-icon"></use></svg>X.com</a></li>
            <li><a href="https://bsky.app/profile/vite.dev" target="_blank"><svg className="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#bluesky-icon"></use></svg>Bluesky</a></li>
          </ul>
        </div>
      </section>
      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App