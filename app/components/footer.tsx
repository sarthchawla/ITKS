import Link from "next/link";

const linkClass =
  "flex min-h-[44px] items-center hover:text-gray-900 dark:hover:text-white transition-colors";

export function Footer() {
  return (
    <footer className="py-12 px-6 bg-white dark:bg-black border-t border-gray-200 dark:border-zinc-800">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-gray-900 dark:text-white font-bold text-xl mb-4">ITKS</h3>
            <p className="text-gray-600 dark:text-zinc-400 text-sm">
              Infinity Turnkey Solutions - Your partner in creating exceptional spaces
            </p>
          </div>
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold mb-4">Services</h4>
            <ul className="text-gray-600 dark:text-zinc-400 text-sm">
              <li><Link href="/services" className={linkClass}>Interior Design</Link></li>
              <li><Link href="/services" className={linkClass}>Architecture</Link></li>
              <li><Link href="/services" className={linkClass}>Project Management</Link></li>
              <li><Link href="/services" className={linkClass}>Contracting</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold mb-4">Company</h4>
            <ul className="text-gray-600 dark:text-zinc-400 text-sm">
              <li><Link href="/about" className={linkClass}>About Us</Link></li>
              <li><Link href="/projects" className={linkClass}>Projects</Link></li>
              <li><Link href="/contact" className={linkClass}>Contact</Link></li>
              <li><Link href="/privacy" className={linkClass}>Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold mb-4">Contact</h4>
            <ul className="text-gray-600 dark:text-zinc-400 text-sm">
              <li><a href="tel:+919999207909" className={linkClass}>+91-9999-207-909</a></li>
              <li><a href="mailto:info@itks.in" className={linkClass}>info@itks.in</a></li>
              <li><a href="https://www.itks.in" className={linkClass}>www.itks.in</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-gray-200 dark:border-zinc-800 text-center text-gray-500 dark:text-zinc-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Infinity Turnkey Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
