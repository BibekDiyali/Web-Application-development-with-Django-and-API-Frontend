import React, { useEffect, useState } from 'react';
import axios from 'axios';

function HomePage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    description: ''
  });

  // Fetch all products
  const fetchProducts = () => {
    axios.get('http://127.0.0.1:8000/')
      .then(res => setProducts(res.data.products))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle form input change
  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = e => {
    e.preventDefault();
    axios.post('http://127.0.0.1:8000/add/', form)
      .then(res => {
        alert(res.data.message);
        setForm({ name: '', category: '', price: '', stock: '', description: '' });
        fetchProducts(); // Refresh list
      })
      .catch(err => console.error(err));
  };

  return (
    <div style={{ width: '70%', margin: 'auto', padding: '20px', fontFamily: 'Arial' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Store Home Page</h1>

      {/* Add Product Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '40px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h3>Add New Product</h3>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
        <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} />
        <input name="stock" type="number" placeholder="Stock" value={form.stock} onChange={handleChange} />
        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
        <button type="submit" style={{ padding: '10px', backgroundColor: '#4CAF50', color: '#fff', border: 'none', borderRadius: '5px' }}>Add Product</button>
      </form>

      {/* Products List */}
      <h2>Products</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {products.length > 0 ? products.map(prod => (
          <div key={prod.id} style={{
            border: '1px solid #ccc',
            borderRadius: '10px',
            padding: '15px',
            width: '220px',
            boxShadow: '2px 2px 12px rgba(0,0,0,0.1)'
          }}>
            <h3>{prod.name}</h3>
            <p><strong>Category:</strong> {prod.category}</p>
            <p><strong>Price:</strong> ${prod.price}</p>
            <p>
              <strong>Stock:</strong> 
              <span style={{ color: prod.stock > 0 ? 'green' : 'red' }}>
                {prod.stock > 0 ? prod.stock : 'Out of stock'}
              </span>
            </p>
            <p>{prod.description}</p>
          </div>
        )) : <p>No products found.</p>}
      </div>
    </div>
  );
}

export default HomePage;
