import React, { useState, useEffect } from 'react';
import { supabase } from './supabase';

export default function Transaksi() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await supabase.from('products').select('*');
      setProducts(data || []);
    };
    fetchProducts();
  }, []);

 
  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  
  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const totalHarga = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

 
  const handleCheckout = async () => {
    if (!customerName) return alert("Masukkan nama pembeli!");
    if (cart.length === 0) return alert("Keranjang masih kosong!");

    try {
      
      const { data: mainTrans, error: errMain } = await supabase
        .from('transactions')
        .insert([{ 
          nama_pelanggan: customerName, 
          total_harga: totalHarga 
        }])
        .select();

      if (errMain) throw errMain;

   
      const detailData = cart.map(item => ({
        transaksi_id: mainTrans[0].id, 
        nama_produk: item.name,
        jumlah: item.qty,
        harga_satuan: item.price
      }));

      
      const { error: errDetail } = await supabase
        .from('transactions_detail')
        .insert(detailData);

      if (errDetail) throw errDetail;

      alert("Transaksi berhasil disimpan! Admin sekarang bisa mengecek di history.");
      
      // Reset Form
      setCart([]);
      setCustomerName('');
    } catch (error) {
      alert("Gagal simpan: " + error.message);
    }
  };

  return (
    <div style={{ display: 'flex', gap: '20px', padding: '10px' }}>
   
      <div style={{ flex: 2 }}>
        <h3>Pilih Barang</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          {products.map(p => (
            <div key={p.id} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
              <strong>{p.name}</strong>
              <p>Rp {p.price.toLocaleString()}</p>
              <button onClick={() => addToCart(p)}>+ Masukkan Keranjang</button>
            </div>
          ))}
        </div>
      </div>

      
      <div style={{ flex: 1, background: '#f9f9f9', padding: '15px', borderRadius: '8px' }}>
        <h3>🛒 Keranjang Kasir</h3>
        {cart.length === 0 ? <p>Belum ada barang.</p> : (
          <div>
            {cart.map(item => (
              <div key={item.id} style={{ marginBottom: '10px', fontSize: '14px' }}>
                <b>{item.name}</b> x {item.qty} <br/>
                Rp {(item.price * item.qty).toLocaleString()}
                <button onClick={() => removeFromCart(item.id)} style={{ color: 'red', marginLeft: '10px' }}>Hapus</button>
              </div>
            ))}
            <hr/>
            <h4>Total: Rp {totalHarga.toLocaleString()}</h4>
            
            <div style={{ marginTop: '20px' }}>
              <label>Nama Pembeli:</label>
              <input 
                type="text" 
                style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Contoh: Budi"
              />
              <button 
                onClick={handleCheckout}
                style={{ width: '100%', marginTop: '15px', padding: '10px', backgroundColor: '#28a745', color: '#fff', border: 'none', cursor: 'pointer' }}
              >
                Selesaikan Transaksi
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}