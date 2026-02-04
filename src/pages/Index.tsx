import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Statistics from "@/components/Statistics";
import CountryExperiences from "@/components/CountryExperiences";
import KeyLessons from "@/components/KeyLessons";
import Partners from "@/components/Partners";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Statistics />
        <CountryExperiences />
        <KeyLessons />
        <Partners />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
