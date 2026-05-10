import { Link } from "react-router-dom";
import { Sparkles, Instagram, Twitter, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  return (
    <footer className="bg-gradient-hero text-primary-foreground">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-gold" />
              </div>
              <span className="text-xl font-bold">
                ملک‌یار <span className="text-gold">هوشمند</span>
              </span>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              پلتفرم هوشمند مشاوره املاک با استفاده از فناوری‌های نوین هوش مصنوعی
              برای تجربه‌ای منحصر به فرد در خرید، فروش و اجاره ملک.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">دسترسی سریع</h4>
            <ul className="space-y-3">
              {[
                { name: "صفحه اصلی", href: "/" },
                { name: "جستجوی املاک", href: "/listings" },
                { name: "بلاگ", href: "/blog" },
                { name: "درباره ما", href: "/about" },
                { name: "تماس با ما", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-gold transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">خدمات</h4>
            <ul className="space-y-3">
              {[
                "جستجوی هوشمند ملک",
                "مشاور هوش مصنوعی",
                "تصویرسازی دکوراسیون",
                "تحلیل قیمت بازار",
                "مشاوره تخصصی",
              ].map((service) => (
                <li key={service}>
                  <span className="text-primary-foreground/70 text-sm">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-lg mb-4">خبرنامه</h4>
            <p className="text-primary-foreground/70 text-sm mb-4">
              برای دریافت آخرین اخبار و پیشنهادات ویژه عضو شوید.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="ایمیل شما..."
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
              />
              <Button variant="gold" size="icon">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/60 text-sm">
              © ۱۴۰۳ ملک‌یار هوشمند. تمامی حقوق محفوظ است.
            </p>
            <div className="flex gap-6 text-sm text-primary-foreground/60">
              <a href="#" className="hover:text-gold transition-colors">
                قوانین و مقررات
              </a>
              <a href="#" className="hover:text-gold transition-colors">
                حریم خصوصی
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
