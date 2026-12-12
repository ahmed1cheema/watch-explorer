import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="card h-100 shadow-sm">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="card-img-top p-3"
        style={{ height: 200, objectFit: 'contain' }}
      />
      <div className="card-body d-flex flex-column">
        <span className="badge bg-secondary align-self-start mb-2">{product.category}</span>
        <h6 className="card-title">{product.title}</h6>
        <p className="fw-bold mb-3">${product.price}</p>
        <div className="mt-auto d-flex gap-2">
          <Link to={`/product/${product.id}`} className="btn btn-outline-primary btn-sm flex-fill">
            Details
          </Link>
          <button className="btn btn-primary btn-sm flex-fill" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}
