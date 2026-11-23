export default function Footer() {
  return (
    <footer className="bg-white text-black py-8 font-sans w-full border-t border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 flex flex-col md:flex-row md:items-start md:justify-between gap-8 md:gap-12">
        {/* Transparency */}
        <div className="flex flex-col gap-2">
          <p className="font-helvetica font-[800] tracking-tight uppercase text-sm mb-1">
            Transparency
          </p>
          <a
            href="/privacy"
            className="text-sm text-black/60 font-helvetica font-[400] uppercase tracking-tight hover:text-black transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="/terms"
            className="text-sm text-black/60 font-helvetica font-[400] uppercase tracking-tight hover:text-black transition-colors"
          >
            Terms of Use
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex flex-col gap-3">
          <p className="font-helvetica font-[800] tracking-tight uppercase text-sm mb-1">
            Social
          </p>
          <div className="flex items-center gap-4">
            <a
            target="_blank"
              href="https://www.facebook.com/p/Dane-Vaughn-100044512116437/"
              aria-label="Facebook"
              className="text-black hover:text-black/60 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
            target="_blank"
              href="https://www.instagram.com/danevaughn/"
              aria-label="Instagram"
              className="text-black hover:text-black/60 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>

        {/* Email */}
        <div id="contact" className="flex flex-col gap-2">
          <p className="text-sm font-helvetica font-[800] uppercase tracking-tight text-black">
            daneavaughnbounty@gmail.com
          </p>
        </div>
      </div>

      {/* Legal */}
      <div className="flex flex-col gap-1 md:text-right px-4 pt-8 sm:px-28">
        <div className="bg-black/10 w-full h-0.5" />
        <p className="text-black/40 text-xs font-helvetica font-[300] sm:pt-4">© Dane Vaughn</p>
        <p className="text-black/40 text-xs font-helvetica font-[300]">New Orleans, Louisiana</p>
      </div>
    </footer>
  );
}
