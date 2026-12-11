import { BrowserRouter, MemoryRouter, Route, Routes } from "react-router-dom"

// The artifact preview runs in a sandboxed frame, so it keeps navigation in memory.
const Router = import.meta.env.VITE_ARTIFACT ? MemoryRouter : BrowserRouter
import { Layout } from "@/components/site/parts"
import Home from "@/pages/home"
import Services from "@/pages/services"
import Work from "@/pages/work"
import Pricing from "@/pages/pricing"
import About from "@/pages/about"
import Contact from "@/pages/contact"
import NotFound from "@/pages/not-found"
import { Privacy, Terms } from "@/pages/legal"

export default function App() {
  return (
    <Router basename={import.meta.env.VITE_ARTIFACT ? undefined : import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="work" element={<Work />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  )
}
