const API_BASE = import.meta.env.VITE_API_BASE;

export const getCustomers = async () => {
  const res = await fetch(API_BASE);
  return res.json();
};

export const getCustomer = async (id) => {
  const res = await fetch(`${API_BASE}/${id}`);
  return res.json();
};

export const createCustomer = async (data) => {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateCustomer = async (id, data) => {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteCustomer = async (id) => {
  await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
};

export const getDeletedCustomers = async () => {
  const res = await fetch(`${API_BASE}/deleted`);
  return res.json();
};
