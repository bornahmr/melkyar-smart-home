import { Link } from "react-router-dom";
import { 
  Sparkles, 
  Bot, 
  MessageCircle, 
  Paintbrush, 
  ArrowLeft, 
  CheckCircle,
  Brain,
  Zap,
  Shield
} from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroSearch from "@/components/HeroSearch";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/data/properties";

export default function Index() {
  const features = [
    {
      icon: Brain,
      title: "توصیه‌گر شخصی هوش مصنوعی",
      description: "با تحلیل سلیقه و نیازهای شما، بهترین ملک‌ها را پیشنهاد می‌دهیم",
    },
    {
      icon: MessageCircle,
      title: "چتبات پاسخگو ۲۴/۷",
      description: "هر سوالی دارید، در هر ساعتی از شبانه‌روز پاسخگوی شما هستیم",
    },
    {
      icon: Paintbrush,
      title: "تصویرسازی دکوراسیون با AI",
      description: "قبل از خرید، دکوراسیون دلخواهتان را روی ملک ببینید",
    },
  ];

  const revolutionaryFeatures = [
    {
      title: "موتور توصیه‌گر هوشمند",
      description: "الگوریتم‌های پیشرفته یادگیری ماشین، رفتار و علایق شما را تحلیل کرده و ملک‌هایی را پیشنهاد می‌دهند که دقیقاً با سلیقه شما هماهنگ است.",
      features: ["تحلیل رفتار کاربر", "یادگیری مداوم", "پیشنهادات شخصی‌سازی شده"],
    },
    {
      title: "چتبات مشاور",
      description: "دستیار هوشمند ما آماده پاسخگویی به تمام سوالات شما درباره ملک، قیمت، محله و شرایط خرید است.",
      features: ["پاسخگویی فوری", "اطلاعات جامع", "تجربه مکالمه طبیعی"],
    },
    {
      title: "تغییر دکوراسیون مجازی",
      description: "با فناوری واقعیت افزوده، می‌توانید ببینید ملک با سلیقه شما چگونه به نظر می‌رسد.",
      features: ["طراحی سه‌بعدی", "سبک‌های متنوع", "تجسم واقع‌گرایانه"],
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] bg-gradient-hero overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-gold rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-gold rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 pt-32 lg:pt-40 pb-20 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 text-gold text-sm font-medium mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              <span>پلتفرم هوشمند مشاوره املاک</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              ملک رویایی تو را
              <br />
              <span className="text-gold">هوش مصنوعی ما</span> پیدا می‌کند
            </h1>
            
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              با استفاده از فناوری‌های نوین هوش مصنوعی، تجربه‌ای منحصر به فرد در
              خرید، فروش و اجاره ملک داشته باشید
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Link to="/listings">
                <Button variant="hero" size="xl" className="gap-2">
                  <Bot className="w-5 h-5" />
                  جستجوی هوشمند شروع کن
                </Button>
              </Link>
              <Button variant="outline-light" size="xl" className="gap-2">
                درخواست دمو
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Search Box */}
          <div className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <HeroSearch />
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              className="fill-background"
            />
          </svg>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              چرا <span className="text-gold">ملک‌یار هوشمند</span>؟
            </h2>
            <p className="text-muted-foreground">
              ما با ترکیب فناوری و تجربه، راه‌حلی نوین برای بازار املاک ارائه می‌دهیم
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-gold/50 hover:shadow-gold transition-all duration-500 text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-gold group-hover:scale-110 transition-all duration-500">
                  <feature.icon className="w-8 h-8 text-gold group-hover:text-navy" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 lg:py-28 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
                املاک <span className="text-gold">منتخب</span>
              </h2>
              <p className="text-muted-foreground">
                بهترین گزینه‌های پیشنهادی هوش مصنوعی
              </p>
            </div>
            <Link to="/listings">
              <Button variant="outline-gold" className="gap-2">
                مشاهده همه
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.slice(0, 3).map((property, index) => (
              <PropertyCard
                key={property.id}
                {...property}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Revolutionary Features */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              ویژگی‌های <span className="text-gold">انقلابی</span>
            </h2>
            <p className="text-muted-foreground">
              فناوری‌های پیشرفته‌ای که تجربه خرید ملک را متحول می‌کنند
            </p>
          </div>

          <div className="space-y-8">
            {revolutionaryFeatures.map((item, index) => (
              <div
                key={item.title}
                className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 lg:gap-16 items-center p-8 rounded-3xl bg-card border border-border`}
              >
                <div className="flex-1">
                  <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center mb-6">
                    {index === 0 && <Brain className="w-7 h-7 text-gold" />}
                    {index === 1 && <Bot className="w-7 h-7 text-gold" />}
                    {index === 2 && <Paintbrush className="w-7 h-7 text-gold" />}
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {item.description}
                  </p>
                  <ul className="space-y-3">
                    {item.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-3 text-foreground">
                        <CheckCircle className="w-5 h-5 text-gold flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex-1 w-full">
                  <div className="aspect-video rounded-2xl bg-gradient-to-br from-navy/5 to-gold/5 border border-border flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-20 h-20 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-4 animate-pulse-slow">
                        {index === 0 && <Zap className="w-10 h-10 text-gold" />}
                        {index === 1 && <MessageCircle className="w-10 h-10 text-gold" />}
                        {index === 2 && <Shield className="w-10 h-10 text-gold" />}
                      </div>
                      <p className="text-muted-foreground">تصویر دموی {item.title}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-64 h-64 bg-gold rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-gold rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-6">
              آماده‌اید تجربه جدیدی از
              <br />
              <span className="text-gold">خرید ملک</span> داشته باشید؟
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8">
              همین حالا با ما شروع کنید و قدرت هوش مصنوعی را در خدمت خود ببینید
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl" className="gap-2">
                درخواست دمو رایگان
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <Link to="/contact">
                <Button variant="outline-light" size="xl">
                  تماس با تیم فروش
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
