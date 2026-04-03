import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CustomerList from './pages/CustomerList';
import CustomerDetail from './pages/CustomerDetail';
import DeletedCustomers from './pages/DeletedCustomers';

const App = () => {
  return (
    <Router>
      <div>
        <h1>Müşteri Yönetimi</h1>

        <Routes>
          <Route path="/" element={<CustomerList />} />
          <Route path="/customers/:id" element={<CustomerDetail />} />
          <Route path="/deleted" element={<DeletedCustomers />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;