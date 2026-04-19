import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ToastProvider } from './context/ToastContext'
import { FavouritesProvider } from './context/FavouritesContext'
import { UserSessionProvider } from './context/UserSessionContext'
import { Navbar } from './components/layout/Navbar'
import { LandingPage } from './pages/LandingPage'
import { SearchPage } from './pages/SearchPage'
import { RestaurantPage } from './pages/RestaurantPage'
import { FavouritesPage } from './pages/FavouritesPage'
import { DealsPage } from './pages/DealsPage'
import { ReviewsPage } from './pages/ReviewsPage'
import { AwardsPage } from './pages/AwardsPage'
import { DocsPage } from './pages/DocsPage'
import { KeyboardShortcuts } from './components/ui/KeyboardShortcuts'
import { Chatbot } from './components/ui/Chatbot'

export default function App() {
  return (
    <BrowserRouter>
      <UserSessionProvider>
        <ToastProvider>
          <FavouritesProvider>
            <Navbar />
            <Routes>
              <Route path="/"               element={<LandingPage />} />
              <Route path="/search"         element={<SearchPage />} />
              <Route path="/restaurant/:id" element={<RestaurantPage />} />
              <Route path="/favourites"     element={<FavouritesPage />} />
              <Route path="/deals"          element={<DealsPage />} />
              <Route path="/reviews"        element={<ReviewsPage />} />
              <Route path="/awards"         element={<AwardsPage />} />
              <Route path="/docs"           element={<DocsPage />} />
            </Routes>
            {/* Persistent floating widgets */}
            <KeyboardShortcuts />
            <Chatbot />
          </FavouritesProvider>
        </ToastProvider>
      </UserSessionProvider>
    </BrowserRouter>
  )
}
