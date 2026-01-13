import { useParams, Link } from 'react-router-dom'
import { useEffect, useState, useContext } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'
import { Helmet } from 'react-helmet'
import { CartContext } from '../context/CartContext'

export default function ProductDetails() {
    const { id } = useParams()
    const [product, setProduct] = useState(null)
    const { addToCart, removeFromCart, getItemQuantity } = useContext(CartContext)

    useEffect(() => {
        axios.get(`https://fakestoreapi.com/products/${id}`).then(res => setProduct(res.data))
    }, [id])

    if (!product)
        return <div className="vh-100 d-flex justify-content-center align-items-center">Loading...</div>

    const quantity = getItemQuantity(product.id)

    const handleAddToCart = () => {
        addToCart(product)
        Swal.fire({
            icon: 'success',
            title: 'Added!',
            text: product.title,
            timer: 1500,
            showConfirmButton: false
        })
    }

    return (
        <div className="container my-5">
            <Helmet><title>{product.title}</title></Helmet>
            <Link to="/" className="btn btn-outline-secondary mb-4">← Back</Link>
          <div className="row product-details-card g-5">
                <div className="col-md-5 text-center">
                    <img src={product.image} className="img-fluid product-image" />
                </div>
                <div className="col-md-7">
                    <h2 className="product-title">{product.title}</h2>
                    <p className="text-muted">{product.category}</p>
                    <h4 className="text-success">${product.price}</h4>
                    <p className="product-description">{product.description}</p>

                    <div className="d-flex align-items-center gap-3 mt-4">
                        {quantity > 0 ? (
                            <>
                                <button className="btn btn-danger btn-lg" onClick={() => removeFromCart(product.id)}>
                                    <i className="bi bi-dash"></i>
                                </button>
                                <span className="badge bg-secondary fs-4 px-4 py-2">{quantity}</span>
                                <button className="btn btn-success btn-lg" onClick={handleAddToCart}>
                                    <i className="bi bi-plus"></i>
                                </button>
                            </>
                        ) : (
                            <button className="btn btn-primary btn-lg" onClick={handleAddToCart}>
                                <i className="bi bi-cart-plus me-2"></i> Add to Cart
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}