import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  Instagram,
  Twitter,
  Linkedin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: MapPin,
    title: "آدرس دفتر",
    value: "تهران، الهیه، خیابان فرشته، پلاک ۱۲۳",
  },
  {
    icon: Phone,
    title: "شماره تماس",
    value: "۰۲۱-۱۲۳۴۵۶۷۸",
  },
  {
    icon: Mail,
    title: "ایمیل",
    value: "info@melkyar.ai",
  },
  {
    icon: Clock,
    title: "ساعات کاری",
    value: "شنبه تا پنجشنبه، ۹ صبح تا ۶ عصر",
  },
];

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "پیام شما ارسال شد",
      description: "تیم ما در اسرع وقت با شما تماس خواهد گرفت.",
    });
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="pt-20 lg:pt-24">
      {/* Page Header */}
      <section className="bg-gradient-hero py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-2">
            تماس با <span className="text-gold">ما</span>
          </h1>
          <p className="text-primary-foreground/70">
            ما آماده پاسخگویی به سوالات شما هستیم
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info) => (
              <div
                key={info.title}
                className="flex items-start gap-4 p-5 bg-card rounded-xl border border-border"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <info.icon className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {info.title}
                  </h4>
                  <p className="text-muted-foreground text-sm">{info.value}</p>
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="p-5 bg-card rounded-xl border border-border">
              <h4 className="font-semibold text-foreground mb-4">
                ما را دنبال کنید
              </h4>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Chat */}
            <div className="p-5 bg-gradient-hero rounded-xl text-primary-foreground">
              <div className="flex items-center gap-3 mb-4">
                <MessageCircle className="w-8 h-8 text-gold" />
                <div>
                  <h4 className="font-semibold">چت آنلاین</h4>
                  <p className="text-sm text-primary-foreground/70">
                    با آرش صحبت کنید
                  </p>
                </div>
              </div>
              <p className="text-sm text-primary-foreground/80 mb-4">
                سوالی دارید؟ من آرش، دستیار هوشمند شما هستم. همین حالا شروع به
                گفتگو کنید.
              </p>
              <Button variant="hero" className="w-full">
                شروع گفتگو
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-2xl border border-border p-8">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                فرم تماس
              </h3>
              <p className="text-muted-foreground mb-8">
                پیام خود را برای ما ارسال کنید و منتظر پاسخ باشید.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      نام و نام خانوادگی
                    </label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="نام خود را وارد کنید"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      ایمیل
                    </label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="example@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      شماره تماس
                    </label>
                    <Input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      موضوع
                    </label>
                    <Input
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="موضوع پیام شما"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    پیام
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="پیام خود را بنویسید..."
                    rows={6}
                    required
                  />
                </div>

                <Button variant="gold" size="lg" className="w-full gap-2">
                  <Send className="w-5 h-5" />
                  ارسال پیام
                </Button>
              </form>
            </div>

            {/* Map */}
            <div className="mt-8 bg-card rounded-2xl border border-border p-6">
              <h3 className="font-bold text-lg text-foreground mb-4">
                موقعیت دفتر ما
              </h3>
              <div className="aspect-[16/9] rounded-xl bg-secondary/50 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-gold mx-auto mb-2" />
                  <p className="text-muted-foreground">نقشه موقعیت دفتر</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
