import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowLeft, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/data/properties";

export default function Blog() {
  return (
    <main className="pt-20 lg:pt-24">
      {/* Page Header */}
      <section className="bg-gradient-hero py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-2">
            بلاگ <span className="text-gold">ملک‌یار</span>
          </h1>
          <p className="text-primary-foreground/70">
            آخرین مقالات و اخبار بازار املاک و فناوری
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Featured Post */}
        <div className="mb-12">
          <div className="relative rounded-3xl overflow-hidden group">
            <div className="aspect-[21/9]">
              <img
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1400&h=600&fit=crop"
                alt="Featured Post"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
            <div className="absolute bottom-0 right-0 left-0 p-8 lg:p-12">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold text-navy text-sm font-medium mb-4">
                <Tag className="w-4 h-4" />
                مقاله ویژه
              </span>
              <h2 className="text-2xl lg:text-4xl font-bold text-primary-foreground mb-4 max-w-2xl">
                آینده بازار املاک با هوش مصنوعی: انقلابی در راه است
              </h2>
              <p className="text-primary-foreground/80 mb-6 max-w-2xl">
                چگونه فناوری‌های نوین در حال تغییر صنعت مشاوره املاک هستند و چه
                تحولاتی در راه است؟ در این مقاله به بررسی آینده این صنعت می‌پردازیم.
              </p>
              <div className="flex items-center gap-6 text-primary-foreground/70 text-sm mb-6">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  ۲۰ آبان ۱۴۰۳
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  ۱۰ دقیقه مطالعه
                </span>
              </div>
              <Button variant="hero" className="gap-2">
                مطالعه مقاله
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={post.id}
              className="group bg-card rounded-2xl overflow-hidden border border-border shadow-card hover:shadow-xl transition-all duration-500 hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-card/90 backdrop-blur-sm text-foreground text-xs font-medium">
                  {post.category}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="font-bold text-xl text-foreground mb-3 line-clamp-2 group-hover:text-gold transition-colors">
                  {post.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <Button variant="outline-gold" className="w-full gap-2">
                  ادامه مطلب
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </div>
            </article>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            مشاهده مقالات بیشتر
          </Button>
        </div>
      </div>
    </main>
  );
}
