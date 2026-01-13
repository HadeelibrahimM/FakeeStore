import { Routes, Route } from 'react-router-dom'
import { Online, Offline } from 'react-detect-offline'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProductList from './components/ProductList'
import ProductDetails from './components/ProductDetails'
import About from './components/About'
import Contact from './components/Contact'
import NotFound from './components/NotFound'

export default function App() {
    return (
        <>
            <Navbar />
            <Online>
                <div className="container mt-4">
                    <Routes>
                        <Route path="/" element={<ProductList />} />
                        <Route path="/products" element={<ProductList />} />
                        <Route path="/product/:id" element={<ProductDetails />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </div>
            </Online>
            <Offline>
                <div className="vh-100 d-flex justify-content-center align-items-center">
                    <div className="alert alert-danger p-4">You are offline</div>
                </div>
            </Offline>
            <Footer />
        </>
    )
}