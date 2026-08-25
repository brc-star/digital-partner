import Link from 'next/link';
import { COMPANY } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Column 1 - Brand */}
          <div className="lg:col-span-1 space-y-6">
            <h2 className="text-xl font-bold text-white tracking-tight">
              {COMPANY.name}
            </h2>
            <p className="text-sm text-brand-200/80 leading-relaxed">
              Building technology, AI and digital solutions for the next generation of businesses.
            </p>
            <div className="text-sm text-brand-200/80 space-y-2">
              <p>
                <a href={`mailto:contact@brcstar.in`} className="hover:text-accent-500 transition-colors">
                  contact@brcstar.in
                </a>
              </p>
              <p>
                <a href={`tel:+919924100759`} className="hover:text-accent-500 transition-colors">
                  +91 99241 00759
                </a>
              </p>
              <p>Surat, Gujarat</p>
            </div>
          </div>

          {/* Column 2 - Ecosystem */}
          <div className="space-y-6">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Ecosystem
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="https://brcstar.in" target="_blank" rel="noopener noreferrer" className="hover:text-accent-500 transition-colors">
                  BRC STAR
                </a>
              </li>
              <li>
                <a href="https://tech.brcstar.in/" target="_blank" rel="noopener noreferrer" className="hover:text-accent-500 transition-colors">
                  BRC STAR Technology
                </a>
              </li>
              <li>
                <a href="https://app.brcstar.in/" target="_blank" rel="noopener noreferrer" className="hover:text-accent-500 transition-colors">
                  BRC STAR Apps
                </a>
              </li>
              <li>
                <a href="https://bizguru.brcstar.in/" target="_blank" rel="noopener noreferrer" className="hover:text-accent-500 transition-colors">
                  BizGuru AI
                </a>
              </li>
              <li>
                <a href="https://kisan.brcstar.in/" target="_blank" rel="noopener noreferrer" className="hover:text-accent-500 transition-colors">
                  Kisaan AI
                </a>
              </li>
              <li>
                <a href="https://fundingai.brcstar.in/" target="_blank" rel="noopener noreferrer" className="hover:text-accent-500 transition-colors">
                  Funding AI
                </a>
              </li>
              <li>
                <span className="text-brand-200/40 cursor-not-allowed">BRC STAR Digital (Coming Soon)</span>
              </li>
              <li>
                <span className="text-brand-200/40 cursor-not-allowed">BRC STAR Partner (Planned)</span>
              </li>
            </ul>
          </div>

          {/* Column 3 - Digital Partner */}
          <div className="space-y-6">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Digital Partner
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/services" className="hover:text-accent-500 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-accent-500 transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-accent-500 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-accent-500 transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent-500 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 - Company */}
          <div className="space-y-6">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Company
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/about" className="hover:text-accent-500 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-accent-500 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/portal" className="hover:text-accent-500 transition-colors">
                  Client Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5 - Legal */}
          <div className="space-y-6">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Legal
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/privacy-policy" className="hover:text-accent-500 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-accent-500 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-accent-500 transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="hover:text-accent-500 transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-brand-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-brand-200/60">
          <p>
            © 2026 BRC STAR OPC Private Limited. All rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            <span className="px-3 py-1 rounded-full bg-brand-800/50 border border-brand-700/50 text-xs text-white">
              Recognized by DPIIT
            </span>
            <span className="px-3 py-1 rounded-full bg-brand-800/50 border border-brand-700/50 text-xs text-white">
              iStart Rajasthan
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
