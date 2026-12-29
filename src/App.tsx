import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Thanks from './pages/Thanks'
import Layout from './components/Layout'
import Home from './pages/Home'
import Options from './pages/Options'
import Preview from './pages/Preview'
import OddPage from './pages/OddPage'
import CalculatorPage from './pages/CalculatorPage'
import Landing from './pages/Landing'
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
        <Route path="options" element={<Options />} />
        <Route path="about" element={<OddPage path="about" />} />
        <Route path="builds" element={<OddPage path="builds" />} />
        <Route path="corporate" element={<OddPage path="corporate" />} />
        <Route path="membership" element={<OddPage path="membership" />} />
        <Route path="courses/your-first-ai" element={<OddPage path="courses/your-first-ai" />} />
        <Route path="courses/agents-and-automations" element={<OddPage path="courses/agents-and-automations" />} />
        <Route path="courses/put-ai-to-work" element={<OddPage path="courses/put-ai-to-work" />} />
        <Route path="courses/diy-pa" element={<OddPage path="courses/diy-pa" />} />
        <Route path="courses" element={<Courses />} />
        <Route path="calculator" element={<CalculatorPage />} />
        <Route path="go/:slug" element={<Landing />} />
        <Route path="thanks" element={<Thanks />} />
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
