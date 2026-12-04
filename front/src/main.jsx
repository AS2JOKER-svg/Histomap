import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import App from './App'
import './store/preferences' // applique le thème au démarrage
// Polices hébergées dans l'app (Fontsource, licence OFL 1.1) : seulement les graisses utilisées
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/600.css'
import '@fontsource/cormorant-garamond/700.css'
import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/500.css'
import '@fontsource/dm-sans/600.css'
import '@fontsource/dm-sans/700.css'
import './index.css'
import { initPWA } from './lib/pwa'
import { initNotifications } from './lib/notifications'

initPWA() // application installable + hors ligne (en production)
initNotifications() // rappels : état pour le service worker, synchronisation périodique (en production)

// HashRouter : les URLs (#/frise/antiquite/egypte) fonctionnent sur GitHub Pages
// sans configuration serveur, et le bouton « retour » du téléphone marche.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </HashRouter>
  </StrictMode>
)
