import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';

function App() {

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <About />

      {/* Contact Form Section */}
      <ContactForm />

      {/* CTA Section */}
      <section style={{ textAlign: "center", padding: "60px 20px" }}>
        <h2>Ready to start your project?</h2>
        <p>Contact us today for a free consultation.</p>
        <button className="btn btn-primary" onClick={scrollToContact}>
          Contact Now
        </button>
      </section>

      <Footer />
    </>
  );
}

export default App;