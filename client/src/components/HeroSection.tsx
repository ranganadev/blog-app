import { ArrowRight, Code2, Github, Twitter, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="bg-background">
      <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col md:flex-row items-center gap-12">

        {/* Social Icons Column */}
        <div className="flex flex-row md:flex-col items-center gap-4 md:gap-6 md:mr-8">
          <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">
            <Github className="h-6 w-6 text-gray-700 dark:text-gray-300 hover:text-primary transition-colors" />
          </a>
          <a href="https://twitter.com/yourusername" target="_blank" rel="noreferrer">
            <Twitter className="h-6 w-6 text-gray-700 dark:text-gray-300 hover:text-primary transition-colors"  />
          </a>
          <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer">
            <Linkedin className="h-6 w-6 text-gray-700 dark:text-gray-300 hover:text-primary transition-colors"  />
          </a>
        </div>

        {/* Text Content */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-foreground dark:text-white">
            Master Web Development <br /> with MyBlog
          </h1>
          <p className="text-lg text-muted-foreground">
            Learn React, TypeScript, Tailwind CSS, and modern web development techniques through practical projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button variant="default" className="flex items-center gap-2">
              Get Started <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              Learn More <Code2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Hero Illustration / Image */}
        <div className="flex-1 flex justify-center md:justify-end">
          <div className="w-80 h-80 bg-gradient-to-tr from-teal-400 to-blue-500 rounded-3xl shadow-xl flex items-center justify-center">
            <Code2 className="text-white h-16 w-16 animate-bounce" />
          </div>
        </div>

      </div>
    </section>
  );
}
