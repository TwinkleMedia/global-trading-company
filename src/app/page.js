import About from "@/components/About";
import ContactAndFAQ from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Mission from "@/components/Mission";
import Nav from "@/components/Nav";
import Product from "@/components/Product";
import Why from "@/components/Why";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <About />
      <Mission />
      <Product />
      <Why />
      <ContactAndFAQ/>
      <Footer/>
    </main>
  );
}
