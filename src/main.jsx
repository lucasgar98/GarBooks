import { createRoot } from 'react-dom/client'
import { BrowserRouter} from "react-router-dom"
import './index.css'
import App from './App.jsx'
import { CarritoProvider } from './context/CarritoContext.jsx'

createRoot(document.getElementById('root')).render(
  // El componente BrowserRouter debe envolver al componente App
  <BrowserRouter>
  {/* El componente CartProvider debe envolver al componente App para que todos los componentes
  puedan acceder al contexto asociado al carrito */}
   <CarritoProvider>
    <App />
   </CarritoProvider>
  </BrowserRouter>
)
