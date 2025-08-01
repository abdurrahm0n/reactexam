import { useNavigate } from "react-router"
import { useGet } from "../../hooks/useGet"
import './home.css'

export const Home = () => {
    const navigate = useNavigate()
    const [data, loading, error] = useGet("https://api.escuelajs.co/api/v1/products")

    if (loading) return <h1>Loading...</h1>
    if (error) return <h1>Error: {error.massage}</h1>

    return (
        <div className="cards">
            {
                data?.map((prod) => (
                    <div key={prod.id} className="product-card" onClick={() => navigate(`/product/${prod.id}`)}>
                        <img src={prod.images} alt={prod.title} />
                        <p>{prod.title}</p>
                        <p>{prod.category.name}</p>
                        <p>Price: <span>${prod.price}</span></p>
                    </div>
                ))
            }
        </div>
    )
}
