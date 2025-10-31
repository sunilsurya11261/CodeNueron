import { useTheme } from "@/contexts/ThemeContext";
import { Button } from "@/components/ui/button";
import { Award } from "lucide-react";

const GenerateCertificate = () => {
  const { theme } = useTheme();

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center ${
        theme === "dark" ? "bg-[#0f172a] text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      <div
        className={`border-4 p-10 rounded-xl w-[700px] text-center ${
          theme === "dark" ? "border-blue-400" : "border-blue-600"
        }`}
      >
        <Award className="mx-auto w-16 h-16 text-blue-500 mb-4" />
        <h1 className="text-3xl font-bold mb-4">Certificate of Completion</h1>
        <p className="mb-2 text-lg">This is to certify that</p>
        <h2 className="text-2xl font-semibold mb-2">Sunil Surya</h2>
        <p>has successfully completed the course</p>
        <h3 className="text-xl font-semibold mt-2 mb-6">React Mastery Course</h3>
        <p className="text-gray-400 mb-6">Issued on {new Date().toLocaleDateString()}</p>
        <Button>Download Certificate</Button>
      </div>
    </div>
  );
};

export default GenerateCertificate;
