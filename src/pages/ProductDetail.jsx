import { useParams, Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import { useCart } from '../context/CartContext.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

export default function ProductDetail() {
  const { id } = useParams() // dynamic route: /product/:id
  const { data, loading, error } = useFetch('/watches.json')
  const { addToCart } = useCart()

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} />

  // id URL se string milti hai, isliye Number() se compare karte hain
  const product = data.products.find((p) => p.id === Number(id))
  if (!product) return <ErrorMessage message="Watch not found" />

  return (
    <>
      <Link to="/" className="btn btn-link mb-3 px-0">&larr; Back to watches</Link>
      <div className="row g-4">
        <div className="col-md-5 text-center">
          <img src={product.thumbnail} alt={product.title} className="img-fluid border rounded p-3" />
        </div>
        <div className="col-md-7">
          <span className="badge bg-secondary mb-2">{product.category}</span>
          <h2>{product.title}</h2>
          <p className="text-muted">Brand: {product.brand ?? 'N/A'} &middot; Rating: {product.rating} / 5</p>
          <p>{product.description}</p>
          <h3 className="mb-3">${product.price}</h3>
          <button className="btn btn-primary" onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </>
  )
}
