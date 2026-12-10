import { Navigate, useLocation } from 'react-router-dom';

const HTML_ROUTE_MAP = {
  '/index.html': '/',
  '/about.html': '/about',
  '/services.html': '/services',
  '/shipping-containers.html': '/shipping-containers',
  '/reefer-containers.html': '/reefer-containers',
  '/specialized-containers.html': '/specialized-containers',
  '/capsule-houses.html': '/capsule-houses',
  '/steel-fabrication.html': '/steel-fabrication',
  '/contact.html': '/contact',
};

export default function LegacyHtmlRedirect() {
  const { pathname, search, hash } = useLocation();
  const target = HTML_ROUTE_MAP[pathname.toLowerCase()] || '/';
  return <Navigate to={`${target}${search}${hash}`} replace />;
}
