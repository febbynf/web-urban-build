import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Testimonial from "@/components/Testimonial";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Stats from "@/components/Stats";


const Home = () => {
    return (
        <div>
           <Topbar />
            <Header />
            <Hero />
            <About />
            <Stats />
            <Services />
            <Work />
            <Testimonial />
            <Faq />
            <Contact />
            <Footer />
        </div>
    );
}

export default Home;