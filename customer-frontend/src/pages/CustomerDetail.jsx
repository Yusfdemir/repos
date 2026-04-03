import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getCustomer } from '../api/customerApi';

const CustomerDetail = () => {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    // fetchCustomer fonksiyonunu effect içinde tanımlıyoruz
    const fetchCustomer = async () => {
      try {
        const res = await getCustomer(id);
        setCustomer(res);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCustomer();
  }, [id]); // id değişirse tekrar çalışır

  if (!customer) return <p>Yükleniyor...</p>;

  return (
    <div className="container mt-4">
      <h2>Müşteri Detayı</h2>

      <p><strong>İsim:</strong> {customer.firstName}</p>
      <p><strong>Soyisim:</strong> {customer.lastName}</p>
      <p><strong>Email:</strong> {customer.email}</p>
      <p><strong>Telefon:</strong> {customer.phone}</p>
      <p><strong>Adres:</strong> {customer.address}</p>
    </div>
  );
};

export default CustomerDetail;