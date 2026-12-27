import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import '@fontsource-variable/schibsted-grotesk'
import '@fontsource-variable/newsreader/opsz.css'
import '@fontsource-variable/newsreader/opsz-italic.css'
import './styles.css'
import { openPreloader } from './lib/preloader.js'
import Layout from './components/Layout.jsx'
import AboutAuthor from './pages/AboutAuthor.jsx'
import AboutResearch from './pages/AboutResearch.jsx'
import Article from './pages/Article.jsx'
import Articles from './pages/Articles.jsx'
import Findings from './pages/Findings.jsx'
import Home from './pages/Home.jsx'
import Methodology from './pages/Methodology.jsx'
import NotFound from './pages/NotFound.jsx'
import References from './pages/References.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about-the-research" element={<AboutResearch />} />
          <Route path="articles" element={<Articles />} />
          <Route path="articles/:slug" element={<Article />} />
          <Route path="research-methodology" element={<Methodology />} />
          <Route path="findings" element={<Findings />} />
          <Route path="references" element={<References />} />
          <Route path="about-the-author" element={<AboutAuthor />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)

openPreloader()
