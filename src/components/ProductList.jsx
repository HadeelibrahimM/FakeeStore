import { useContext } from 'react'
import { ProductContext } from '../context/ProductContext'
import ProductCard from './ProductCard'
import ClipLoader from 'react-spinners/ClipLoader'

export default function ProductList() {
    const { products, categories, getAllProducts, getProductsByCategory } = useContext(ProductContext)

    if (products.length === 0)
        return (
            <div className="vh-100 d-flex justify-content-center align-items-center">
                <ClipLoader size={60} color="#0d6efd" />
            </div>
        )

    return (
        <>
            <div className="mb-3">
                <button className="btn btn-outline-primary me-2" onClick={getAllProducts}>All</button>
                {categories.map(cat => (
                    <button key={cat} className="btn btn-outline-secondary me-2" onClick={() => getProductsByCategory(cat)}>
                        {cat}
                    </button>
                ))}
            </div>

            <div className="row">
                {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
        </>
    )
}