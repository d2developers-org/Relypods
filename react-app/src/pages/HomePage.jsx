import usePageMeta from '../hooks/usePageMeta';
import HeroSection from '../components/home/HeroSection';
import HomeIntroSection from '../components/home/HomeIntroSection';
import CraneSection from '../components/home/CraneSection';
import ServicesSwitcher from '../components/home/ServicesSwitcher';
import ContactBand from '../components/home/ContactBand';

export default function HomePage() {
  usePageMeta(
    'RelyPods — Practical Modular Spaces & Custom Industrial Fabrication',
    'RelyPods is a dedicated expansion brand under RelyPearl, building on the container sales and branding roots of RelyStudio.'
  );

  return (
    <>
      <HeroSection />
      <HomeIntroSection />
      <CraneSection />
      <ServicesSwitcher />
      <ContactBand />
    </>
  );
}
