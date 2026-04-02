import React, { useEffect, useState } from 'react';
import { supabase } from './supabase';

const History = () => {
  const [dataRiwayat, setDataRiwayat] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      const { data } = await supabase
        .from('transactions')
        .select('*')
        .order('created_at', { ascending: false });
      setDataRiwayat(data || []);
    };
    fetchHistory();
  }, []);

  return (
    <div>
      <h2>Riwayat Penjualan (Admin)</h2>
      {dataRiwayat.map((h) => (
        <div key={h.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
          <p>Pelanggan: {h.nama_pelanggan}</p>
          <p>Total: Rp {h.total_harga.toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
};

export default History;