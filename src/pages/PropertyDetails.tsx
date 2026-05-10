import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ChevronRight,
  ChevronLeft,
  MapPin,
  Maximize,
  BedDouble,
  Bath,
  Calendar,
  Car,
  Building,
  Wifi,
  Heart,
  Share2,
  Send,
  Bot,
  Sparkles,
  Paintbrush,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { properties } from "@/data/properties";

const galleryImages = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=800&fit=crop",
];

const amenitiesList = [
  { icon: Car, label: "پارکینگ ۲ خودرو" },
  { icon: Building, label: "آسانسور" },
  { icon: Wifi, label: "اینترنت پرسرعت" },
  { icon: Bath, label: "جکوزی" },
];

export default function PropertyDetails() {
  const { id } = useParams();
  const [currentImage, setCurrentImage] = useState(0);
  const [chatMessage, setChatMessage] = useState("");
  const [showDecor, setShowDecor] = useState(false);

  const property = properties.find((p) => p.id === Number(id)) || properties[0];

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  return (
    <main className="pt-20 lg:pt-24 pb-12">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-gold transition-colors">
            صفحه اصلی
          </Link>
          <ChevronLeft className="w-4 h-4" />
          <Link to="/listings" className="hover:text-gold transition-colors">
            جستجوی املاک
          </Link>
          <ChevronLeft className="w-4 h-4" />
          <span className="text-foreground">{property.title}</span>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Gallery */}
            <div className="relative rounded-2xl overflow-hidden mb-8 group">
              <div className="aspect-[16/10] relative">
                <img
                  src={galleryImages[currentImage]}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />

                {/* Navigation */}
                <button
                  onClick={prevImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gold hover:text-navy"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gold hover:text-navy"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Dots */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {galleryImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImage(idx)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        idx === currentImage
                          ? "bg-gold w-8"
                          : "bg-primary-foreground/50"
                      }`}
                    />
                  ))}
                </div>

                {/* Actions */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <button className="w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center hover:bg-gold hover:text-navy transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center hover:bg-gold hover:text-navy transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-2 mt-4">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImage(idx)}
                    className={`flex-1 aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                      idx === currentImage
                        ? "border-gold"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* AI Decoration Feature */}
            <div className="bg-card rounded-2xl border border-border p-6 mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
                  <Paintbrush className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground">
                    تصویرسازی هوشمند
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    ببینید این اتاق با سلیقه شما چگونه می‌شود
                  </p>
                </div>
              </div>

              <Tabs defaultValue="original" className="w-full">
                <TabsList className="w-full grid grid-cols-3 mb-4">
                  <TabsTrigger value="original">تصویر اصلی</TabsTrigger>
                  <TabsTrigger value="modern">سبک مدرن</TabsTrigger>
                  <TabsTrigger value="classic">سبک کلاسیک</TabsTrigger>
                </TabsList>
                <TabsContent value="original" className="mt-0">
                  <div className="aspect-video rounded-xl overflow-hidden">
                    <img
                      src={galleryImages[0]}
                      alt="Original"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </TabsContent>
                <TabsContent value="modern" className="mt-0">
                  <div className="aspect-video rounded-xl overflow-hidden relative">
                    <img
                      src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=800&fit=crop"
                      alt="Modern Style"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-gold text-navy text-sm font-medium flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      طراحی شده با AI
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="classic" className="mt-0">
                  <div className="aspect-video rounded-xl overflow-hidden relative">
                    <img
                      src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&h=800&fit=crop"
                      alt="Classic Style"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-gold text-navy text-sm font-medium flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      طراحی شده با AI
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Details */}
            <div className="bg-card rounded-2xl border border-border p-6 mb-8">
              <div className="flex flex-col lg:flex-row justify-between items-start gap-4 mb-6">
                <div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
                    {property.title}
                  </h1>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-5 h-5 text-gold" />
                    <span>{property.address}</span>
                  </div>
                </div>
                <div className="text-left">
                  <span className="text-3xl font-bold text-gold">
                    {property.price}
                  </span>
                  <span className="text-muted-foreground mr-1">تومان</span>
                </div>
              </div>

              {/* Key Features */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-xl bg-secondary/50 mb-6">
                <div className="text-center">
                  <Maximize className="w-6 h-6 text-gold mx-auto mb-2" />
                  <span className="block text-lg font-bold text-foreground">
                    {property.size}
                  </span>
                  <span className="text-sm text-muted-foreground">متراژ</span>
                </div>
                <div className="text-center">
                  <BedDouble className="w-6 h-6 text-gold mx-auto mb-2" />
                  <span className="block text-lg font-bold text-foreground">
                    {property.beds}
                  </span>
                  <span className="text-sm text-muted-foreground">خواب</span>
                </div>
                <div className="text-center">
                  <Bath className="w-6 h-6 text-gold mx-auto mb-2" />
                  <span className="block text-lg font-bold text-foreground">
                    {property.baths}
                  </span>
                  <span className="text-sm text-muted-foreground">حمام</span>
                </div>
                <div className="text-center">
                  <Calendar className="w-6 h-6 text-gold mx-auto mb-2" />
                  <span className="block text-lg font-bold text-foreground">
                    ۱۴۰۲
                  </span>
                  <span className="text-sm text-muted-foreground">سال ساخت</span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="font-bold text-lg text-foreground mb-3">
                  توضیحات
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  این ملک لوکس در یکی از بهترین نقاط شهر واقع شده است. با طراحی
                  مدرن و امکانات کامل، این آپارتمان گزینه‌ای ایده‌آل برای
                  خانواده‌های ایرانی است. نورگیری عالی، چشم‌انداز بی‌نظیر و
                  دسترسی آسان به مراکز خرید و تفریحی از ویژگی‌های برجسته این ملک
                  است.
                </p>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="font-bold text-lg text-foreground mb-3">
                  امکانات
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {amenitiesList.map((amenity) => (
                    <div
                      key={amenity.label}
                      className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50"
                    >
                      <amenity.icon className="w-5 h-5 text-gold" />
                      <span className="text-sm text-foreground">
                        {amenity.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Location Map */}
            <div className="bg-card rounded-2xl border border-border p-6">
              <h3 className="font-bold text-lg text-foreground mb-4">
                موقعیت روی نقشه
              </h3>
              <div className="aspect-video rounded-xl bg-secondary/50 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-gold mx-auto mb-2" />
                  <p className="text-muted-foreground">
                    نقشه موقعیت ملک
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="w-full lg:w-96 flex-shrink-0">
            <div className="sticky top-28 space-y-6">
              {/* Smart Consultant */}
              <div className="bg-card rounded-2xl border border-border overflow-hidden">
                <div className="bg-gradient-hero p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                      <Bot className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary-foreground">
                        مشاور هوشمند
                      </h4>
                      <p className="text-sm text-primary-foreground/70">
                        سوالات خود را بپرسید
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 space-y-4">
                  <div className="bg-secondary/50 rounded-xl p-3 text-sm text-foreground">
                    سلام! من مشاور هوشمند شما هستم. هر سوالی درباره این ملک
                    دارید، بپرسید.
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground">
                      سوالات پیشنهادی:
                    </p>
                    <button className="w-full text-right px-3 py-2 text-sm rounded-lg border border-border hover:border-gold hover:text-gold transition-colors">
                      آیا امکان معامله هسته‌ای وجود دارد؟
                    </button>
                    <button className="w-full text-right px-3 py-2 text-sm rounded-lg border border-border hover:border-gold hover:text-gold transition-colors">
                      هزینه شارژ ماهانه چقدر است؟
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <Input
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      placeholder="سوال خود را بنویسید..."
                      className="flex-1"
                    />
                    <Button variant="gold" size="icon">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-card rounded-2xl border border-border p-6">
                <h4 className="font-bold text-lg text-foreground mb-4">
                  درخواست بازدید
                </h4>
                <div className="space-y-4">
                  <Input placeholder="نام و نام خانوادگی" />
                  <Input placeholder="شماره تماس" type="tel" />
                  <Textarea placeholder="پیام شما..." rows={3} />
                  <Button variant="gold" className="w-full">
                    ارسال درخواست
                  </Button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
