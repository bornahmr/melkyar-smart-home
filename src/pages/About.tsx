import { 
  Target, 
  Users, 
  Award, 
  Lightbulb, 
  CheckCircle,
  Sparkles,
  Code,
  Building2
} from "lucide-react";

const stats = [
  { value: "۵۰۰۰+", label: "ملک ثبت شده" },
  { value: "۱۰۰۰۰+", label: "کاربر فعال" },
  { value: "۹۸%", label: "رضایت مشتریان" },
  { value: "۲۴/۷", label: "پشتیبانی" },
];

const team = [
  {
    name: "دکتر علی محمدی",
    role: "بنیان‌گذار و مدیرعامل",
    description: "متخصص هوش مصنوعی با ۱۵ سال تجربه",
    icon: Code,
  },
  {
    name: "مهندس سارا احمدی",
    role: "مدیر فناوری",
    description: "معمار نرم‌افزار و متخصص یادگیری ماشین",
    icon: Lightbulb,
  },
  {
    name: "آقای رضا کریمی",
    role: "مدیر عملیات املاک",
    description: "۲۰ سال تجربه در صنعت املاک",
    icon: Building2,
  },
];

const values = [
  {
    icon: Target,
    title: "نوآوری مداوم",
    description: "همیشه به دنبال راه‌حل‌های جدید و بهتر برای مشتریان خود هستیم",
  },
  {
    icon: Users,
    title: "مشتری‌مداری",
    description: "تجربه کاربری و رضایت مشتری در مرکز تمام تصمیمات ماست",
  },
  {
    icon: Award,
    title: "تعهد به کیفیت",
    description: "بالاترین استانداردها را در محصولات و خدمات خود رعایت می‌کنیم",
  },
];

export default function About() {
  return (
    <main className="pt-20 lg:pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-hero py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-gold rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-gold rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 text-gold text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              داستان ما
            </div>
            <h1 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-6">
              ادغام <span className="text-gold">تکنولوژی روز</span>
              <br />
              با بازار املاک
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              ما در ملک‌یار هوشمند با هدف ساده‌سازی فرآیند خرید، فروش و اجاره ملک
              و ارائه تجربه‌ای شخصی‌سازی شده با استفاده از هوش مصنوعی شروع به کار
              کردیم.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <span className="block text-3xl lg:text-4xl font-bold text-gold mb-1">
                  {stat.value}
                </span>
                <span className="text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                مأموریت <span className="text-gold">ما</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                ما معتقدیم که پیدا کردن ملک مناسب نباید فرآیندی پیچیده و
                زمان‌بر باشد. با استفاده از فناوری‌های نوین هوش مصنوعی، ما این
                فرآیند را برای شما ساده، سریع و لذت‌بخش می‌کنیم.
              </p>
              <ul className="space-y-4">
                {[
                  "شخصی‌سازی تجربه جستجو با هوش مصنوعی",
                  "پشتیبانی ۲۴/۷ با چتبات هوشمند",
                  "تصویرسازی دکوراسیون با واقعیت افزوده",
                  "تحلیل دقیق قیمت بازار",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-gold flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 w-full">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-navy/5 to-gold/10 border border-border flex items-center justify-center p-12">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-2xl bg-gold/20 flex items-center justify-center mx-auto mb-6">
                    <Target className="w-12 h-12 text-gold" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    چشم‌انداز ما
                  </h3>
                  <p className="text-muted-foreground">
                    تبدیل شدن به پیشروترین پلتفرم هوشمند مشاوره املاک در خاورمیانه
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              ارزش‌های <span className="text-gold">ما</span>
            </h2>
            <p className="text-muted-foreground">
              اصولی که هر روز ما را در مسیر موفقیت هدایت می‌کنند
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="bg-card p-8 rounded-2xl border border-border text-center hover:border-gold/50 hover:shadow-gold transition-all duration-500 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              تیم <span className="text-gold">ما</span>
            </h2>
            <p className="text-muted-foreground">
              متخصصان فناوری و املاک در کنار هم
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={member.name}
                className="bg-card p-8 rounded-2xl border border-border text-center hover:shadow-xl transition-all duration-500 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-24 h-24 rounded-full bg-gradient-hero flex items-center justify-center mx-auto mb-6">
                  <member.icon className="w-10 h-10 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-gold text-sm mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
