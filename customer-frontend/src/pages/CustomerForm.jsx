import React, { useState } from 'react';
import { createCustomer, updateCustomer } from '../api/customerApi';
import { Button, Form } from 'react-bootstrap';

const CustomerForm = ({ customer, onSave, onCancel }) => {
  // customer değişirse initial state otomatik güncellenecek
  const [formValues, setFormValues] = useState({
    firstName: customer?.firstName || '',
    lastName: customer?.lastName || '',
    email: customer?.email || '',
    phone: customer?.phone || '',
    address: customer?.address || '',
  });

  // customer değişirse formValues güncellemesi için derived state
  React.useEffect(() => {
    setFormValues({
      firstName: customer?.firstName || '',
      lastName: customer?.lastName || '',
      email: customer?.email || '',
      phone: customer?.phone || '',
      address: customer?.address || '',
    });
  }, [customer]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { firstName, lastName, email, phone, address } = formValues;

    if (customer?.id) {
      await updateCustomer(customer.id, { firstName, lastName, email, phone, address });
    } else {
      await createCustomer({ firstName, lastName, email, phone, address });
    }

    onSave();
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-2">
        <Form.Label>İsim</Form.Label>
        <Form.Control
          type="text"
          name="firstName"
          value={formValues.firstName}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Soyisim</Form.Label>
        <Form.Control
          type="text"
          name="lastName"
          value={formValues.lastName}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Email</Form.Label>
        <Form.Control
          type="email"
          name="email"
          value={formValues.email}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Telefon</Form.Label>
        <Form.Control
          type="text"
          name="phone"
          value={formValues.phone}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Adres</Form.Label>
        <Form.Control
          type="text"
          name="address"
          value={formValues.address}
          onChange={handleChange}
        />
      </Form.Group>

      <div className="d-flex justify-content-end">
        <Button variant="secondary" className="me-2" onClick={onCancel}>
          Vazgeç
        </Button>
        <Button variant="primary" type="submit">
          {customer ? 'Güncelle' : 'Ekle'}
        </Button>
      </div>
    </Form>
  );
};

export default CustomerForm;