import React, { useEffect, useState } from "react";
import { getDeletedCustomers } from "../api/customerApi";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import CustomerTable from "../components/CustomerTable";

const DeletedCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDeleted = async () => {
      try {
        const res = await getDeletedCustomers();
        setCustomers(res); 
      } catch (err) {
        console.error(err);
      }
    };

    fetchDeleted();
  }, []); 

  return (
    <div className="container mt-4">
      <h2>Silinen Müşteriler</h2>
      <div className="d-flex justify-content-end"> 
        <Button
          variant="secondary"
          className="mb-3"
          onClick={() => navigate("/")}
        >
          ← Geri
        </Button>
      </div>

      <CustomerTable
        customers={customers}
        showActions={false} // silinenlerde müşterilerde düzenleme/silme butonu yok
      />
    </div>
  );
};

export default DeletedCustomers;
