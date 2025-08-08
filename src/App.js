import { BrowserRouter, Routes, Route,Navigate} from 'react-router-dom';
import Dashboard from './layouts/Dashboard';
import ProductDetail from './layouts/Products/ProductDetail'
import ProductForm from './layouts/Products/ProductForm'
import ProductList from './layouts/Products/ProductList'
import ShipmentList from './layouts/Shipments/ShipmentList'
import ShipmentForm from './layouts/Shipments/ShipmentForm'
import ShipmentDetail from './layouts/Shipments/ShipmentDetail'
import SupplierDetail from './layouts/Suppliers/SupplierDetail'
import SupplierForm from './layouts/Suppliers/SupplierForm'
import SupplierList from './layouts/Suppliers/SupplierList'
import SalesList from './layouts/Sales/SalesList'
import SalesDetail from './layouts/Sales/SalesDetail'
import SalesForm from './layouts/Sales/SalesForm'
import Inventory from './components/Inventory/Inventory';
import LowStockInventoryList from './components/Inventory/LowStockInventoryList';
import LoginPage from './layouts/auth/LoginPage';
import SignupPage from './layouts/auth/SignupPage';





export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<SignupPage />} />

        <Route path="/dashboard" element={<Dashboard />} />
        
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/new" element={<ProductForm />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/products/:id/edit" element={<ProductForm editMode />} />

        {/* Inventory routes */}
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/inventory/low-stock" element={<LowStockInventoryList />} />
        
        <Route path="/suppliers" element={<SupplierList />} />
        <Route path="/suppliers/new" element={<SupplierForm />} />
        <Route path="/suppliers/:id" element={<SupplierDetail />} />
        <Route path="/suppliers/:id/edit" element={<SupplierForm editMode />} />

        <Route path="/shipments" element={<ShipmentList />} />
        <Route path="/shipments/new" element={<ShipmentForm />} />
        <Route path="/shipments/:id" element={<ShipmentDetail />} />

        <Route path="/sales" element={<SalesList />} />
        <Route path="/sales/new" element={<SalesForm />} />
        <Route path="/sales/:id" element={<SalesDetail />} />

      </Routes>
    </BrowserRouter>
  );
}
