import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border text-muted-foreground">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Logo & description */}
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-primary">MyBlog</h2>
          <p className="text-sm text-muted-foreground">
            Sharing knowledge, tutorials, and insights about web development.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-1">
            <li>
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-primary transition-colors">About</Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-primary transition-colors">Blog</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Socials / Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Contact</h3>
          <ul className="space-y-1 text-sm">
            <li>Email: <a href="mailto:info@myblog.com" className="hover:text-primary">info@myblog.com</a></li>
            <li>Phone: <a href="tel:+1234567890" className="hover:text-primary">+1 234 567 890</a></li>
            <li>
              Follow us: 
              <div className="flex items-center gap-2 mt-1">
                <a href="#" className="hover:text-primary">Twitter</a>
                <a href="#" className="hover:text-primary">LinkedIn</a>
                <a href="#" className="hover:text-primary">GitHub</a>
              </div>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom copyright */}
      <div className="border-t border-border mt-8 py-4 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} MyBlog. All rights reserved.
      </div>
    </footer>
  );
}
