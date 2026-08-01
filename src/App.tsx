import { BrowserRouter, Routes, Route } from 'react-router'
import { Analytics } from '@vercel/analytics/react'
import Home from './pages/Home'
import ProductsPage from './pages/ProductsPage'
import CategoryPage from './pages/CategoryPage'
import ProductDetailPage from './pages/ProductDetailPage'
//Todo: test

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:category" element={<CategoryPage />} />
          <Route path="/products/:category/:productName" element={<ProductDetailPage />} />
        </Routes>
      </BrowserRouter>
      <Analytics />
    </>
  )
}

export default App
