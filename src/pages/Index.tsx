import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PopularCourses from "@/components/PopularCourses";
import ExamCategories from "@/components/ExamCategories";
import LatestArticles from "@/components/LatestArticles";
import Footer from "@/components/Footer";
import AIChatbot from "@/components/AIChatbot";
import OurServices from "@/components/OurServices"; // ✅ single import now
import ExploreEcosystem from "@/components/ExploreEcosystem";
const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <PopularCourses />
        <OurServices /> {/* ✅ one clean usage */}
        <ExamCategories />
        {/* <LatestArticles /> */}
         <ExploreEcosystem />
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
};

export default Index;
