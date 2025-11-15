import React from "react";

function FooterLink({ href = "#", children }) {
  return (
    <li>
      <a href={href} className="text-sm text-white/80 hover:text-white transition">
        {children}
      </a>
    </li>
  );
}

export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-[#07343b] to-[#0f5160] text-white pt-12 pb-8 mt-12">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Logo + description */}
          <div className="space-y-4 text-right">
            <img src="/assets/logo-footer.png" alt="Gato" className="w-36" />
            <p className="text-sm text-white/80">
              آژانس گاتو — ارائه‌دهندهٔ خدمات سفر، تور و ویزا با تجربهٔ حرفه‌ای در برنامه‌ریزی و پشتیبانی سفر.
            </p>

            {/* trust badges (optional) */}
            <div className="flex items-center gap-2 mt-2">
              <img src="/assets/badge1.png" alt="badge" className="h-8" />
              <img src="/assets/badge2.png" alt="badge" className="h-8" />
              <img src="/assets/badge3.png" alt="badge" className="h-8" />
            </div>
          </div>

          {/* Column 2: Useful links */}
          <div className="text-right">
            <h6 className="font-semibold mb-3">لینک‌های مفید</h6>
            <ul className="space-y-2">
              <FooterLink href="#">خدمات</FooterLink>
              <FooterLink href="#">راهنما</FooterLink>
              <FooterLink href="#">شرایط و قوانین</FooterLink>
              <FooterLink href="#">سؤالات متداول</FooterLink>
            </ul>
          </div>

          {/* Column 3: Contact & services */}
          <div className="text-right">
            <h6 className="font-semibold mb-3">تماس با ما</h6>
            <div className="text-sm text-white/80 space-y-3">
              <div>اصفهان، خیابان مثال، جنب ساختمان نمونه</div>
              <div>تلفن: <span className="font-medium">031-36166</span></div>
              <div>ایمیل: <span className="font-medium">info@gato.ir</span></div>
            </div>

            <div className="mt-4 flex gap-3">
              <a href="#" aria-label="instagram" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">ig</a>
              <a href="#" aria-label="whatsapp" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">wa</a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-8 pt-6 text-center text-sm text-white/70">
          © {new Date().getFullYear()} Gato — کلیه حقوق برای گاتو محفوظ است
        </div>
      </div>
    </footer>
  );
}
