import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

export default function ProductCard({ product }) {
    const { addToCart, removeFromCart, getItemQuantity } = useContext(CartContext)
    const quantity = getItemQuantity(product.id)

    return (
        <div className="col-md-3 mb-4">
            <div className="card h-100 shadow-sm product-card" style={{ cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s' }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = ''; }}>
                <Link to={`/product/${product.id}`} className="text-decoration-none text-dark">
                    <img src={product.image} className="card-img-top p-3" style={{ height: 200, objectFit: 'contain' }} />
                    <div className="card-body text-center pb-0">
                        <h6 className="card-title text-truncate">{product.title}</h6>
                        <p className="fw-bold text-primary mb-2">${product.price}</p>
                    </div>
                </Link>
                <div className="card-body pt-0">
                    <div className="d-flex justify-content-center align-items-center gap-2">
                        {quantity > 0 ? (
                            <>
                                <button className="btn btn-danger btn" onClick={(e) => { e.stopPropagation(); removeFromCart(product.id); }}>
                                    <i className="bi bi-dash"></i>
                                </button>
                                <span className="badge bg-secondary fs-5">{quantity}</span>
                                <button className="btn btn-success btn" onClick={(e) => { e.stopPropagation(); addToCart(product); }}>
                                    <i className="bi bi-plus"></i>
                                </button>
                            </>
                        ) : (
                            <button className="btn btn-primary btn" onClick={(e) => { e.stopPropagation(); addToCart(product); }}>
                                <i className="bi bi-cart-plus me-1"></i> Add to Cart
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}