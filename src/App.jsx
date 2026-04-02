import { useState, useEffect } from 'react';
import { supabase } from './supabase';
import Register from './register';
import Login from './Login';
import Transaksi from './transaksi'; 
import History from './history'; 
import './App.css';    

export default function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [categoryId, setCategoryId] = useState('');

  const [page, setPage] = useState('login'); 
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState(null);
  
  
  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        setUser(data.user);
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', data.user.id)
          .single();
        
        setRole(profile?.role);
        setPage('produk');
      }
      setLoading(false);
    };
    checkUser();
  }, []);

  const fetchProducts = async () => {
    const { data, error } = await supabase.from('products').select('*');
    if (error) console.log(error);
    else setProducts(data);
  };

  useEffect(() => {
    if (user) fetchProducts();
  }, [user]);

  const addProduct = async () => {
    if (!name || !price) return alert("Nama dan Harga harus diisi!");
    const { error } = await supabase.from('products').insert([
      { name, price, stock, category_id: categoryId }
    ]);
    if (error) alert("Gagal tambah: " + error.message);
    else fetchProducts();
  };

  const deleteProduct = async (id) => {
    if (window.confirm("Yakin ingin menghapus?")) {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) alert("Gagal hapus: " + error.message);
      else fetchProducts();
    }
  };

  const updateProduct = async (item) => {
    const newName = prompt("Nama baru:", item.name) || item.name;
    const newPrice = prompt("Harga baru:", item.price) || item.price;
    const newStock = prompt("Stock baru:", item.stock) || item.stock;
    
    const { error } = await supabase
      .from('products')
      .update({ name: newName, price: newPrice, stock: newStock })
      .eq('id', item.id);

    if (error) alert("Update gagal: " + error.message);
    else fetchProducts();
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      alert('Logout gagal');
    } else {
      setUser(null);
      setRole(null);
      setPage('login');
      alert('Logout berhasil');
    }
  };

  if (loading) return <p>Loading...</p>;

 return (
  <div>
    {page === 'login' && <Login setPage={setPage} setUser={setUser} setRole={setRole} />}
    {page === 'register' && <Register setPage={setPage} />}

    {user && page !== 'login' && page !== 'register' && (
      <div style={{ padding: '20px' }}>
        
        
        <nav style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
          <button onClick={() => setPage('produk')}>📦 Produk</button>
          
          
          {role === 'kasir' && (
            <button 
              onClick={() => setPage('transaksi')} 
              style={{ backgroundColor: '#28a745', color: 'white' }}
            >
              🛒 Kasir (Jual)
            </button>
          )}

          
          {role === 'admin' && (
            <button 
              onClick={() => setPage('history')} 
              style={{ backgroundColor: '#007bff', color: 'white' }}
            >
              📜 Riwayat (Admin)
            </button>
          )}

          <button onClick={handleLogout} style={{ marginLeft: 'auto', backgroundColor: '#ff4d4d', color: 'white' }}>Logout</button>
        </nav>
        
        <p>User: <b>{user?.email}</b> | Role: <b>{role || 'Kasir'}</b></p>
        <hr />

        
        {page === 'produk' && (
          <div>
            <h1>Produk Gerabah</h1>
            {role === 'admin' && (
              <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px' }}>
                <h3>Tambah Produk</h3>
                <input placeholder="Nama" onChange={e => setName(e.target.value)} />
                <input placeholder="Harga" onChange={e => setPrice(e.target.value)} />
                <input placeholder="Stock" onChange={e => setStock(e.target.value)} />
                <button onClick={addProduct}>Tambah</button>
              </div>
            )}
            <div style={{ display: 'grid', gap: '10px' }}>
              {products.map(item => (
                <div key={item.id} style={{ border: '1px solid #eee', padding: '10px' }}>
                  <h3>{item.name}</h3>
                  <p>Harga: Rp {item.price} | Stok: {item.stock}</p>
                  {role === 'admin' && (
                    <div style={{ display: 'flex', gap: '5px' }}>
                      <button onClick={() => updateProduct(item)}>Update</button>
                      <button onClick={() => deleteProduct(item.id)} style={{ color: 'red' }}>Delete</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        
        {page === 'transaksi' && (
          role === 'kasir' 
            ? <Transaksi /> 
            : <p style={{ color: 'red' }}>Akses Ditolak: Halaman ini khusus Kasir.</p>
        )}

        
        {page === 'history' && (
          role === 'admin' 
            ? <History /> 
            : <p style={{ color: 'red' }}>Akses Ditolak: Halaman ini khusus Admin.</p>
        )}

      </div>
    )}
  </div>
);
}