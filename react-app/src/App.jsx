import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollManager from './components/ScrollManager';
import LegacyHtmlRedirect from './components/LegacyHtmlRedirect';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ShippingContainersPage from './pages/ShippingContainersPage';
import ReeferContainersPage from './pages/ReeferContainersPage';
import SpecializedContainersPage from './pages/SpecializedContainersPage';
import ContainerFabricationPage from './pages/ContainerFabricationPage';
import CapsuleHousesPage from './pages/CapsuleHousesPage';
import SteelFabricationPage from './pages/SteelFabricationPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/shipping-containers" element={<ShippingContainersPage />} />
          <Route path="/reefer-containers" element={<ReeferContainersPage />} />
          <Route path="/specialized-containers" element={<SpecializedContainersPage />} />
          <Route path="/container-fabrication" element={<ContainerFabricationPage />} />
          <Route path="/capsule-houses" element={<CapsuleHousesPage />} />
          <Route path="/steel-fabrication" element={<SteelFabricationPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/index.html" element={<LegacyHtmlRedirect />} />
          <Route path="/about.html" element={<LegacyHtmlRedirect />} />
          <Route path="/services.html" element={<LegacyHtmlRedirect />} />
          <Route path="/shipping-containers.html" element={<LegacyHtmlRedirect />} />
          <Route path="/reefer-containers.html" element={<LegacyHtmlRedirect />} />
          <Route path="/specialized-containers.html" element={<LegacyHtmlRedirect />} />
          <Route path="/capsule-houses.html" element={<LegacyHtmlRedirect />} />
          <Route path="/steel-fabrication.html" element={<LegacyHtmlRedirect />} />
          <Route path="/contact.html" element={<LegacyHtmlRedirect />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
