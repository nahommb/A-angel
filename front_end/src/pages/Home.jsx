import HowItWorks from '@/components/HowItWorks';
import Aboutus from '../components/Aboutus';
import Features from '../components/Features';
// import Services from '../components/Services';
// import SparklesPreview from '../components/SparklesPreview';
import Footer from '../components/Footer';
import Testimonial from '@/components/Testimonial';
import Hero from '@/components/Hero';

function Home() {
  return (
    <>
      {/* <SparklesPreview /> */}

      <Hero/>

      <Features />
      <HowItWorks/>
      <Testimonial/>
      <Aboutus />

      <Footer />
    </>
  );
}

export default Home;
