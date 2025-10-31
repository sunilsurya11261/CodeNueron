import { BookOpen, CodeXml ,Bot , Code, Database, Infinity } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const courses = [
  {
    icon: Code,
    title: "Web Development",
    description: "Mern Stack, Angular, JavaScript, HTML CSS ...",
    colleges: "8+ Courses on Web Development",
    color: "text-blue-600"
  },
  {
    icon: Database,
    title: "Data Analytics",
    description: "Advance Excel, Power BI ....",
    colleges: "Data Analytics BootCamp",
    color: "text-purple-600"
  },
  {
    icon: CodeXml,
    title: "Programming",
    description: "C, C++, Java BootCamp, JavaScript Fundamentals...",
    colleges: "5+ Courses on Programming",
    color: "text-red-600"
  },
  {
    icon: BookOpen,
    title: "Live Courses",
    description: "Full Stack Java Developer, MERN Stack Developer, AI Development...",
    colleges: "3+ Live Class Courses",
    color: "text-orange-600"
    
  },
  {
    icon: Bot,
    title: "Artificial Integellence",
    description: "AIOPS, ParlAI Chatbot, Mastering AI Project Development...",
    colleges: "5+ Courses on Artificial Intellegence",
    color: "text-green-600"
  },
  {
    icon: Infinity ,
    title: "DevOps",
    description: "Linux, Docker, Kubernetes, Jenkins, Git & GitHub, Terraform...",
    colleges: "7+ Courses on DevOps",
    color: "text-pink-600"
  }
];

const PopularCourses = () => {
  return (
    <section id="courses" className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Popular Courses</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore a wide range of courses across various disciplines
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
          {courses.map((course, index) => {
            const Icon = course.icon;
            return (
              <Card 
                key={index} 
                className="shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 cursor-pointer border-border/50"
              >
                <CardHeader>
                  <div className={`${course.color} mb-3`}>
                    <Icon className="h-10 w-10" />
                  </div>
                  <CardTitle className="text-xl">{course.title}</CardTitle>
                  <CardDescription className="text-base">
                    {course.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-medium text-primary">{course.colleges}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PopularCourses;
