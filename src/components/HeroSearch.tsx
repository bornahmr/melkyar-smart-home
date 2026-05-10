import { useState } from "react";
import { Search, MapPin, Wallet, Home, BedDouble } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function HeroSearch() {
  const [location, setLocation] = useState("");

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="bg-card/95 backdrop-blur-md rounded-2xl p-4 lg:p-6 shadow-xl border border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Location */}
          <div className="lg:col-span-1">
            <label className="text-xs font-medium text-muted-foreground mb-2 block">
              موقعیت
            </label>
            <div className="relative">
              <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="شهر یا محله..."
                className="pr-10"
              />
            </div>
          </div>

          {/* Budget */}
          <div className="lg:col-span-1">
            <label className="text-xs font-medium text-muted-foreground mb-2 block">
              بودجه
            </label>
            <Select>
              <SelectTrigger className="w-full">
                <div className="flex items-center gap-2">
                  <Wallet className="w-4 h-4 text-muted-foreground" />
                  <SelectValue placeholder="انتخاب کنید" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0-500">تا ۵۰۰ میلیون</SelectItem>
                <SelectItem value="500-1000">۵۰۰ تا ۱ میلیارد</SelectItem>
                <SelectItem value="1000-2000">۱ تا ۲ میلیارد</SelectItem>
                <SelectItem value="2000-5000">۲ تا ۵ میلیارد</SelectItem>
                <SelectItem value="5000+">بیش از ۵ میلیارد</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Property Type */}
          <div className="lg:col-span-1">
            <label className="text-xs font-medium text-muted-foreground mb-2 block">
              نوع ملک
            </label>
            <Select>
              <SelectTrigger className="w-full">
                <div className="flex items-center gap-2">
                  <Home className="w-4 h-4 text-muted-foreground" />
                  <SelectValue placeholder="انتخاب کنید" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="apartment">آپارتمان</SelectItem>
                <SelectItem value="villa">ویلا</SelectItem>
                <SelectItem value="penthouse">پنت‌هاوس</SelectItem>
                <SelectItem value="commercial">تجاری</SelectItem>
                <SelectItem value="land">زمین</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Bedrooms */}
          <div className="lg:col-span-1">
            <label className="text-xs font-medium text-muted-foreground mb-2 block">
              تعداد خواب
            </label>
            <Select>
              <SelectTrigger className="w-full">
                <div className="flex items-center gap-2">
                  <BedDouble className="w-4 h-4 text-muted-foreground" />
                  <SelectValue placeholder="انتخاب کنید" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">۱ خواب</SelectItem>
                <SelectItem value="2">۲ خواب</SelectItem>
                <SelectItem value="3">۳ خواب</SelectItem>
                <SelectItem value="4">۴ خواب</SelectItem>
                <SelectItem value="5+">۵+ خواب</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Search Button */}
          <div className="lg:col-span-1 flex items-end">
            <Button variant="gold" size="lg" className="w-full gap-2">
              <Search className="w-5 h-5" />
              جستجو
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
