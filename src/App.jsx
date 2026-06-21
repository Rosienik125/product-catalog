import { useState } from 'react'

function App() {
  const [products] = useState([
    { id: 1, name: 'Laptop', category: 'Electronics', price: 55000, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=300&fit=crop' },
    { id: 2, name: 'Headphones', category: 'Electronics', price: 1500, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop' },
    { id: 3, name: 'Office Chair', category: 'Furniture', price: 4500, image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=300&h=300&fit=crop' },
    { id: 4, name: 'Desk Lamp', category: 'Furniture', price: 800, image: 'https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?w=300&h=300&fit=crop' },
    { id: 5, name: 'Coffee Mug', category: 'Kitchen', price: 250, image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=300&h=300&fit=crop' },
    { id: 6, name: 'Water Bottle', category: 'Kitchen', price: 350, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=300&fit=crop' },
  ])

  const [searchTerm, setSearchTerm] = useState('')

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Dynamic Product Catalog</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: '8px', width: '250px', marginBottom: '30px' }}
      />

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '20px',
        maxWidth: '700px',
        margin: '0 auto'
      }}>
        {filteredProducts.map(product => (
          <div key={product.id} style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '15px'
          }}>
            <img
              src={product.image}
              alt={product.name}
              style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '6px' }}
            />
            <h3>{product.name}</h3>
            <p>{product.category}</p>
            <p>₹{product.price}</p>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && <p>No products found.</p>}
    </div>
  )
}

export default App