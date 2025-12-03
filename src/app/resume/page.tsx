import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download } from "lucide-react";

export default function ResumePage() {
  const resumeUrl = "/path/to/your/resume.pdf"; // IMPORTANT: Replace with the actual path to your PDF file in the /public folder

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-pink-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <Card className="bg-white/60 backdrop-blur-xl shadow-strong-outset border-none rounded-2xl overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between p-6 border-b border-black/10">
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-950 to-pink-500 text-transparent bg-clip-text">
              My Resume
            </CardTitle>
            <Button asChild className="bg-blue-950 text-white shadow-strong-outset hover:shadow-glow-primary active:shadow-strong-inset transition-all duration-300">
              <a href={resumeUrl} download="Ifeanyi-Joseph-Resume.pdf">
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </a>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="aspect-[1/1.414] w-full"> {/* A4 paper aspect ratio */}
              <iframe
                src={`${resumeUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                className="w-full h-full border-none"
                title="Resume Preview"
              ></iframe>
            </div>
          </CardContent>
        </Card>
        <p className="text-center text-sm text-blue-950/70 mt-4">
          Note: This is a preview. For the best experience, please download the PDF.
        </p>
      </div>
    </div>
  );
}
