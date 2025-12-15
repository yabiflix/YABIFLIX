import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, User } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "The Art of Modern Modesty: Trends to Watch in 2025",
    excerpt: "Explore how contemporary designers are redefining modest fashion with innovative silhouettes and sustainable fabrics.",
    date: "Dec 10, 2024",
    author: "Fatima Al-Sayed",
    image: "https://images.unsplash.com/photo-1574291814206-363acdf2aa79?q=80&w=2000&auto=format&fit=crop",
    category: "Trends"
  },
  {
    id: 2,
    title: "Styling Your Hijab for Formal Occasions",
    excerpt: "A comprehensive guide to matching your hijab with evening gowns, including fabric choices and color coordination.",
    date: "Dec 05, 2024",
    author: "Sarah Ahmed",
    image: "https://images.unsplash.com/photo-1585672288190-2c70da0e381f?q=80&w=2000&auto=format&fit=crop",
    category: "Styling"
  },
  {
    id: 3,
    title: "Sustainable Fashion: Why Quality Matters Over Quantity",
    excerpt: "Why investing in high-quality, timeless pieces is better for the planet and your wardrobe.",
    date: "Nov 28, 2024",
    author: "Aisha Khan",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2000&auto=format&fit=crop",
    category: "Sustainability"
  }
];

export default function Blog() {
  return (
    <div className="pt-24 pb-16 container mx-auto px-4 md:px-6">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl font-serif font-bold text-primary mb-4">The Yabiflix Journal</h1>
        <p className="text-muted-foreground text-lg">
          Inspiration, style tips, and stories from the world of modest fashion.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <div key={post.id} className="group cursor-pointer flex flex-col h-full bg-card rounded-xl overflow-hidden border border-border/50 hover:shadow-md transition-all">
            <div className="aspect-video overflow-hidden">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</span>
                <span className="flex items-center gap-1"><User className="h-3 w-3" /> {post.author}</span>
              </div>
              <div className="mb-2">
                 <span className="text-xs font-semibold text-primary uppercase tracking-wider">{post.category}</span>
              </div>
              <h3 className="text-xl font-serif font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                {post.title}
              </h3>
              <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1">
                {post.excerpt}
              </p>
              <Button variant="link" className="p-0 h-auto justify-start text-primary gap-1">
                Read Article <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
