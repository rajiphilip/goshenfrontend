import { Route, Routes } from 'react-router-dom'
import { SiteProvider } from '@/context/SiteContext'
import { Layout } from '@/components/Layout'
import { HomePage } from '@/pages/HomePage'
import { AboutPage } from '@/pages/AboutPage'
import { DivisionsPage } from '@/pages/DivisionsPage'
import { DivisionPage } from '@/pages/DivisionPage'
import { ProjectsPage } from '@/pages/ProjectsPage'
import { ProjectPage } from '@/pages/ProjectPage'
import { GalleryPage } from '@/pages/GalleryPage'
import { InvestmentPage } from '@/pages/InvestmentPage'
import { NewsPage } from '@/pages/NewsPage'
import { PostPage } from '@/pages/PostPage'
import { ContactPage } from '@/pages/ContactPage'
import { LegalPage } from '@/pages/LegalPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

function App() {
  return (
    <SiteProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="divisions" element={<DivisionsPage />} />
          <Route path="divisions/:slug" element={<DivisionPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:slug" element={<ProjectPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="investment" element={<InvestmentPage />} />
          <Route path="news" element={<NewsPage />} />
          <Route path="news/:slug" element={<PostPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="privacy" element={<LegalPage policy="privacy" />} />
          <Route path="terms" element={<LegalPage policy="terms" />} />
          <Route path="cookies" element={<LegalPage policy="cookies" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </SiteProvider>
  )
}

export default App
