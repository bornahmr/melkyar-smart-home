import { Link } from "react-router-dom";
import { MapPin, Maximize, BedDouble, Bath, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  id: number;
  title: string;
  address: string;
  price: string;
  image: string;
  size: string;
  beds: number;
  baths: number;
  type: string;
  isNew?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export default function PropertyCard({
  id,
  title,
  address,
  price,
  image,
  size,
  beds,
  baths,
  type,
  isNew,
  className,
  style,
}: PropertyCardProps) {
  return (
    <div
      style={style}
      className={cn(
        "group bg-card rounded-2xl overflow-hidden border border-border shadow-card hover:shadow-xl transition-all duration-500 hover:-translate-y-1",
        className
      )}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
        
        {/* Badges */}
        <div className="absolute top-4 right-4 flex gap-2">
          {isNew && (
            <span className="px-3 py-1 rounded-full bg-gold text-navy text-xs font-bold">
              جدید
            </span>
          )}
          <span className="px-3 py-1 rounded-full bg-card/90 backdrop-blur-sm text-foreground text-xs font-medium">
            {type}
          </span>
        </div>

        {/* Favorite Button */}
        <button className="absolute top-4 left-4 w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300">
          <Heart className="w-5 h-5" />
        </button>

        {/* Price */}
        <div className="absolute bottom-4 right-4">
          <span className="text-2xl font-bold text-primary-foreground">{price}</span>
          <span className="text-sm text-primary-foreground/80 mr-1">تومان</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-bold text-lg text-foreground mb-2 line-clamp-1 group-hover:text-gold transition-colors">
          {title}
        </h3>
        <div className="flex items-center gap-1 text-muted-foreground mb-4">
          <MapPin className="w-4 h-4 text-gold" />
          <span className="text-sm line-clamp-1">{address}</span>
        </div>

        {/* Features */}
        <div className="flex items-center justify-between py-4 border-t border-border">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Maximize className="w-4 h-4" />
            <span className="text-sm">{size}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <BedDouble className="w-4 h-4" />
            <span className="text-sm">{beds} خواب</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Bath className="w-4 h-4" />
            <span className="text-sm">{baths} حمام</span>
          </div>
        </div>

        <Link to={`/property/${id}`}>
          <Button variant="outline-gold" className="w-full mt-2">
            مشاهده جزئیات
          </Button>
        </Link>
      </div>
    </div>
  );
}
