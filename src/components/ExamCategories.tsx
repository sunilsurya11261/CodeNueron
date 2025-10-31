import { FileText, ClipboardList, BookCheck, Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const exams = [
  {
    icon: FileText,
    title: "Engineering Exams",
    description: "JEE Main, JEE Advanced, EAMCET, VITEEE",
    upcomingCount: 8,
    color: "text-blue-600"
  },
  {
    icon: ClipboardList,
    title: "Medical Exams",
    description: "NEET UG, NEET PG, AIIMS, JIPMER",
    upcomingCount: 6,
    color: "text-red-600"
  },
  {
    icon: BookCheck,
    title: "Management Exams",
    description: "CAT, XAT, SNAP, MAT, CMAT",
    upcomingCount: 12,
    color: "text-purple-600"
  },
  {
    icon: Calendar,
    title: "Law Exams",
    description: "CLAT, AILET, LSAT India, MH CET Law",
    upcomingCount: 5,
    color: "text-orange-600"
  }
];

const ExamCategories = () => {
  const navigate = useNavigate();
  return (
    <section id="exams" className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Prepare for Exams</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Get exam schedules, syllabus, and preparation resources
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up">
          {exams.map((exam, index) => {
            const Icon = exam.icon;
            return (
              <Card 
                key={index} 
                className="shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <CardHeader>
                  <div className={`${exam.color} mb-3`}>
                    <Icon className="h-10 w-10" />
                  </div>
                  <CardTitle className="text-xl">{exam.title}</CardTitle>
                  <CardDescription className="text-sm min-h-[40px]">
                    {exam.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    {exam.upcomingCount} upcoming exams
                  </p>
                  <Button variant="outline" size="sm" className="w-full" onClick={() => navigate("/examNotes")}>
                    View Details
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExamCategories;
