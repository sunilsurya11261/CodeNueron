import { Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const articles = [
  {
    title: "Top 10 Engineering Colleges in India 2024",
    excerpt: "Discover the best engineering institutions offering world-class education and placement opportunities.",
    date: "Jan 15, 2024",
    category: "Rankings"
  },
  {
    title: "NEET 2024: Complete Preparation Guide",
    excerpt: "Everything you need to know about NEET exam pattern, syllabus, and effective preparation strategies.",
    date: "Jan 12, 2024",
    category: "Exam Prep"
  },
  {
    title: "Study Abroad: Scholarship Opportunities",
    excerpt: "Explore fully-funded and partially-funded scholarship programs for international students.",
    date: "Jan 10, 2024",
    category: "Study Abroad"
  },
  {
    title: "MBA vs PGDM: Which One to Choose?",
    excerpt: "A comprehensive comparison to help you make an informed decision about your management education.",
    date: "Jan 8, 2024",
    category: "Career Advice"
  },
  {
    title: "Career Options After 12th Commerce",
    excerpt: "Explore diverse career paths and courses available for commerce stream students.",
    date: "Jan 5, 2024",
    category: "Career Guidance"
  },
  {
    title: "How to Choose the Right College",
    excerpt: "Key factors to consider when selecting a college that aligns with your career goals.",
    date: "Jan 3, 2024",
    category: "College Selection"
  }
];

const LatestArticles = () => {
  return (
    <section id="articles" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest Articles & News</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Stay updated with the latest education news, tips, and insights
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
          {articles.map((article, index) => (
            <Card 
              key={index} 
              className="shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-primary px-2 py-1 bg-primary/10 rounded">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {article.date}
                  </div>
                </div>
                <CardTitle className="text-lg leading-tight hover:text-primary transition-colors">
                  {article.title}
                </CardTitle>
                <CardDescription className="text-sm">
                  {article.excerpt}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="ghost" size="sm" className="gap-2 px-0">
                  Read More
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestArticles;
