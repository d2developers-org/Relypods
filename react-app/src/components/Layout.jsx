import LineageBar from './LineageBar';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <LineageBar />
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
