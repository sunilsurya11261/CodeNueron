import { BookOpen, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">Code Nueron</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Your trusted companion for finding the perfect college, course, and career path.
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Popular Courses</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Engineering</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Medical</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Management</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Law</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Design</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Top Exams</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">JEE Main</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">NEET UG</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">CAT</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">CLAT</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">GATE</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Careers</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 text-center text-sm text-muted-foreground">
          <p>© 2024 EduPortal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
