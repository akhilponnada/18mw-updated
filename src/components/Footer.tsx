import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';
import logo from '@/assets/logo2.svg';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary/30 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <img
              src={logo}
              alt="Unite Solar"
              className="h-16 mb-6"
            />
            <p className="text-muted-foreground text-sm mb-6">
              A global renewable energy developer delivering premium solar infrastructure
              investments with assured returns and complete project delivery.
            </p>
            <div className="flex gap-3">
              {[Linkedin, Twitter, Facebook].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/50 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-foreground font-display font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                'Project Overview',
                'Financial Model',
                'Investment Calculator',
                'Risk Framework',
                'Exit Strategy',
                'Contact Us',
              ].map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-muted-foreground hover:text-accent text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-foreground font-display font-semibold mb-6">Resources</h4>
            <ul className="space-y-3">
              {[
                'Download DPR',
                'PPA Draft Template',
                'Land Documentation',
                'Investor Onboarding',
                'Bank Finance Guide',
                'Tax Benefits Guide',
              ].map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-muted-foreground hover:text-accent text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-foreground font-display font-semibold mb-6">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-foreground font-medium">Dr. Ravi Varma</p>
                  <a href="tel:+919667660773" className="text-accent hover:underline text-sm">
                    +91 96676 60773
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <a href="mailto:invest@unitesolar.com" className="text-accent hover:underline text-sm">
                    invest@unitesolar.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">
                    Unite Group Inc. USA<br />
                    Unite Developers Global Inc
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} Unite Solar. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
