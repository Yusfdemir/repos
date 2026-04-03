import { useEffect, useState } from "react";
import { getCustomers, deleteCustomer } from "../api/customerApi";
import CustomerForm from "./CustomerForm";
import { Button, Modal } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import CustomerTable from "../components/CustomerTable";

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [deleteCustomerId, setDeleteCustomerId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getCustomers();
        setCustomers(res);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const handleDeleteClick = (id) => {
    setDeleteCustomerId(id);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteCustomerId) return;
    try {
      await deleteCustomer(deleteCustomerId);
      const res = await getCustomers();
      setCustomers(res);
    } catch (err) {
      console.error(err);
    } finally {
      setShowDeleteModal(false);
      setDeleteCustomerId(null);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setDeleteCustomerId(null);
  };

  const handleEdit = (customer) => {
    setEditingCustomer(customer);
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setEditingCustomer(null);
  };

  const handleSave = async () => {
    try {
      const res = await getCustomers();
      setCustomers(res);
    } catch (err) {
      console.error(err);
    }
    handleModalClose();
  };

  return (
    <div className="container mt-4">
      <h2>Müşteri Listesi</h2>
      <div className="d-flex justify-content-end mt-4">
        <Button
          variant="primary"
          onClick={() => setEditingCustomer(null) || setShowModal(true)}
          className="mb-3"
        >
          Yeni Kişi Ekle
        </Button>
        <Button
          variant="warning"
          onClick={() => navigate("/deleted")}
          className="mb-3 ms-2"
        >
          Silinen Müşteriler
        </Button>
      </div>

      <CustomerTable
        customers={customers}
        showActions={true}
        onEdit={handleEdit}
        onDelete={handleDeleteClick} // artık modal tetikleniyor
      />

      {/* Müşteri Ekle / Düzenle Modal */}
      <Modal show={showModal} onHide={handleModalClose}>
        <Modal.Header closeButton>
          <Modal.Title>
            {editingCustomer ? "Müşteri Düzenle" : "Yeni Müşteri"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <CustomerForm
            customer={editingCustomer}
            onSave={handleSave}
            onCancel={handleModalClose}
          />
        </Modal.Body>
      </Modal>

      {/* Silme Onay Modalı */}
      <Modal show={showDeleteModal} onHide={handleCancelDelete} centered>
        <Modal.Header closeButton>
          <Modal.Title>Silme Onayı</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Bu müşteriyi silmek istediğinize emin misiniz?</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCancelDelete}>
            İptal
          </Button>
          <Button variant="danger" onClick={handleConfirmDelete}>
            Sil
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default CustomerList;
