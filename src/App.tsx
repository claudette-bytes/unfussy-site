import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Preview from './pages/Preview'
import SitePage from './pages/SitePage'
import Courses from './pages/Courses'
import NotFound from './pages/NotFound'
import Privacy from './pages/Privacy'
import BookingTerms from './pages/BookingTerms'
import { BlogList, BlogPost } from './pages/Blog'

// The routes, shared by the browser app and the prerender step (scripts/prerender.mjs).
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="preview" element={<Preview />} />
        <Route path="about" element={<SitePage path="about" />} />
        <Route path="builds" element={<SitePage path="builds" />} />
        <Route path="corporate" element={<SitePage path="corporate" />} />
        <Route path="membership" element={<SitePage path="membership" />} />
        <Route path="cairns" element={<SitePage path="cairns" />} />
        <Route path="northern-beaches" element={<SitePage path="northern-beaches" />} />
        <Route path="courses/your-first-ai" element={<SitePage path="courses/your-first-ai" />} />
        <Route path="courses/agents-and-automations" element={<SitePage path="courses/agents-and-automations" />} />
        <Route path="courses/put-ai-to-work" element={<SitePage path="courses/put-ai-to-work" />} />
        <Route path="courses/diy-pa" element={<SitePage path="courses/diy-pa" />} />
        <Route path="courses" element={<Courses />} />
        <Route path="blog" element={<BlogList />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="courses/:slug" element={<NotFound />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="booking-terms" element={<BookingTerms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
