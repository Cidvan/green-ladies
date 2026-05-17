import { SiFacebook, SiInstagram, SiX } from "react-icons/si";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4 text-accent">Green Ladies Organization</h3>
          <p className="text-primary-foreground/80 max-w-sm">
            Lakas, Kaliwanagan, at Pagkakaisa ng mga Kababaihan. Empowering Filipina women in the community through advocacy, livelihood, and health initiatives.
          </p>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-4 text-accent">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
            <li><Link href="/programs" className="hover:text-accent transition-colors">Programs</Link></li>
            <li><Link href="/membership" className="hover:text-accent transition-colors">Membership</Link></li>
            <li><Link href="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-4 text-accent">Connect With Us</h4>
          <div className="flex items-center gap-4">
            <a href="#" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors" data-testid="link-facebook">
              <SiFacebook size={20} />
            </a>
            <a href="#" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors" data-testid="link-instagram">
              <SiInstagram size={20} />
            </a>
            <a href="#" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors" data-testid="link-twitter">
              <SiX size={20} />
            </a>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 mt-8 pt-8 border-t border-primary-foreground/20 text-center text-primary-foreground/60 text-sm">
        &copy; {new Date().getFullYear()} Green Ladies Organization. All rights reserved.
      </div>
    </footer>
  );
}
