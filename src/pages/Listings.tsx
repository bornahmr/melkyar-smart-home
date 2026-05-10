import { useState } from "react";
import { 
  LayoutGrid, 
  List, 
  SlidersHorizontal, 
  MapPin, 
  X,
  ChevronDown 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/data/properties";
import { cn } from "@/lib/utils";

const amenities = [
  { id: "parking", label: "پارکینگ" },
  { id: "elevator", label: "آسانسور" },
  { id: "storage", label: "انباری" },
  { id: "balcony", label: "بالکن" },
  { id: "pool", label: "استخر" },
  { id: "gym", label: "باشگاه" },
];

const neighborhoods = [
  "الهیه",
  "فرشته",
  "جردن",
  "سعادت‌آباد",
  "شهرک غرب",
  "ولنجک",
  "زعفرانیه",
  "نیاوران",
];

export default function Listings() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(true);
  const [priceRange, setPriceRange] = useState([0, 30]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const toggleAmenity = (id: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  return (
    <main className="pt-20 lg:pt-24">
      {/* Page Header */}
      <section className="bg-gradient-hero py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-2">
            جستجوی <span className="text-gold">املاک</span>
          </h1>
          <p className="text-primary-foreground/70">
            بیش از ۱۰۰۰ ملک برای خرید، فروش و اجاره
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        {/* Toolbar */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant={showFilters ? "default" : "outline"}
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" />
              فیلترها
            </Button>
            <span className="text-muted-foreground text-sm">
              {properties.length} ملک یافت شد
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Select defaultValue="newest">
              <SelectTrigger className="w-48">
                <SelectValue placeholder="مرتب‌سازی" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">جدیدترین</SelectItem>
                <SelectItem value="price-asc">قیمت: کم به زیاد</SelectItem>
                <SelectItem value="price-desc">قیمت: زیاد به کم</SelectItem>
                <SelectItem value="size">متراژ</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex items-center rounded-lg border border-border overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "p-2.5 transition-colors",
                  viewMode === "grid"
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-secondary"
                )}
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={cn(
                  "p-2.5 transition-colors",
                  viewMode === "list"
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-secondary"
                )}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          {showFilters && (
            <aside className="w-full lg:w-80 flex-shrink-0 animate-slide-in-right">
              <div className="bg-card rounded-2xl border border-border p-6 space-y-6 sticky top-28">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-lg text-foreground">فیلترها</h3>
                  <button className="text-sm text-gold hover:underline">
                    پاک کردن همه
                  </button>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    موقعیت مکانی
                  </label>
                  <div className="relative">
                    <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="جستجوی محله..." className="pr-10" />
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {neighborhoods.slice(0, 4).map((n) => (
                      <button
                        key={n}
                        className="px-3 py-1.5 text-xs rounded-full border border-border hover:border-gold hover:text-gold transition-colors"
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    محدوده قیمت (میلیارد تومان)
                  </label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={50}
                    step={1}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{priceRange[0]} میلیارد</span>
                    <span>{priceRange[1]} میلیارد</span>
                  </div>
                </div>

                {/* Property Type */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    نوع ملک
                  </label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="همه انواع" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">همه انواع</SelectItem>
                      <SelectItem value="apartment">آپارتمان</SelectItem>
                      <SelectItem value="villa">ویلا</SelectItem>
                      <SelectItem value="penthouse">پنت‌هاوس</SelectItem>
                      <SelectItem value="commercial">تجاری</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Size */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    متراژ (متر مربع)
                  </label>
                  <div className="flex items-center gap-2">
                    <Input placeholder="از" type="number" />
                    <span className="text-muted-foreground">تا</span>
                    <Input placeholder="تا" type="number" />
                  </div>
                </div>

                {/* Bedrooms */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    تعداد اتاق خواب
                  </label>
                  <div className="flex gap-2">
                    {["۱", "۲", "۳", "۴", "۵+"].map((num) => (
                      <button
                        key={num}
                        className="flex-1 py-2 text-sm rounded-lg border border-border hover:border-gold hover:text-gold transition-colors"
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    امکانات
                  </label>
                  <div className="space-y-3">
                    {amenities.map((amenity) => (
                      <div key={amenity.id} className="flex items-center gap-3">
                        <Checkbox
                          id={amenity.id}
                          checked={selectedAmenities.includes(amenity.id)}
                          onCheckedChange={() => toggleAmenity(amenity.id)}
                        />
                        <label
                          htmlFor={amenity.id}
                          className="text-sm text-foreground cursor-pointer"
                        >
                          {amenity.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <Button variant="gold" className="w-full">
                  اعمال فیلترها
                </Button>
              </div>
            </aside>
          )}

          {/* Properties Grid/List */}
          <div className="flex-1">
            <div
              className={cn(
                "grid gap-6",
                viewMode === "grid"
                  ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
                  : "grid-cols-1"
              )}
            >
              {properties.map((property, index) => (
                <PropertyCard
                  key={property.id}
                  {...property}
                  className={cn(
                    "animate-fade-in",
                    viewMode === "list" && "md:flex md:flex-row"
                  )}
                  style={{ animationDelay: `${index * 0.05}s` } as React.CSSProperties}
                />
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <Button variant="outline-gold" size="lg" className="gap-2">
                نمایش بیشتر
                <ChevronDown className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
