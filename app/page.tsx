import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Rooms from "@/components/rooms";
import Amenities from "@/components/amenities";
import Reviews from "@/components/reviews";
import Gallery from "@/components/gallery";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import FloatingButtons from "@/components/floating-buttons";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Rooms />
      <Amenities />
      <Gallery />
      <Reviews />
      <Contact />
      <Footer />
      <FloatingButtons />
    </main>
  );
}
