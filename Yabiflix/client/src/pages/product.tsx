import { useParams } from "wouter";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Star, Truck, RefreshCcw, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const { toast } = useToast();

  if (!product) {
    return <div className="py-20 text-center">Product not found</div>;
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast({
        title: "Please select a size",
        description: "You must choose a size before adding to cart.",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "Added to cart",
      description: `${product.name} (${selectedSize}) has been added to your bag.`,
    });
  };

  return (
    <div className="pt-24 pb-16 container mx-auto px-4 md:px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-[3/4] w-full bg-muted rounded-xl overflow-hidden shadow-sm">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-muted rounded-lg overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
                <img 
                  src={product.image} 
                  alt={`${product.name} view ${i}`} 
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="flex flex-col">
          <div className="mb-2">
            <span className="text-sm text-primary font-medium tracking-wide uppercase">{product.category}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-6">
            <p className="text-2xl font-semibold">${product.price.toFixed(2)}</p>
            <div className="flex items-center gap-1 text-accent-foreground">
              <Star className="h-4 w-4 fill-current" />
              <Star className="h-4 w-4 fill-current" />
              <Star className="h-4 w-4 fill-current" />
              <Star className="h-4 w-4 fill-current" />
              <Star className="h-4 w-4 fill-current" />
              <span className="text-xs text-muted-foreground ml-2">(24 reviews)</span>
            </div>
          </div>

          <p className="text-muted-foreground leading-relaxed mb-8">
            {product.description} Crafted with premium materials to ensure both comfort and durability. This piece is designed to drape beautifully, offering a modest yet flattering silhouette.
          </p>

          <div className="mb-8">
            <div className="flex justify-between items-center mb-3">
              <span className="font-medium">Select Size</span>
              <button className="text-sm text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">Size Guide</button>
            </div>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`h-10 w-14 rounded-md border flex items-center justify-center transition-all ${
                    selectedSize === size
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-input hover:border-primary/50 hover:bg-muted"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4 mb-10">
            <Button size="lg" className="flex-1 h-12 text-base rounded-full" onClick={handleAddToCart}>
              Add to Cart
            </Button>
            <Button size="lg" variant="outline" className="h-12 w-12 rounded-full p-0">
              <Heart className="h-5 w-5" />
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-4 pt-8 border-t border-border">
             <div className="flex items-start gap-3">
               <Truck className="h-5 w-5 text-primary mt-0.5" />
               <div>
                 <h4 className="font-medium text-sm">Free Shipping</h4>
                 <p className="text-xs text-muted-foreground">On all orders over $100</p>
               </div>
             </div>
             <div className="flex items-start gap-3">
               <RefreshCcw className="h-5 w-5 text-primary mt-0.5" />
               <div>
                 <h4 className="font-medium text-sm">Easy Returns</h4>
                 <p className="text-xs text-muted-foreground">30-day return policy</p>
               </div>
             </div>
             <div className="flex items-start gap-3">
               <ShieldCheck className="h-5 w-5 text-primary mt-0.5" />
               <div>
                 <h4 className="font-medium text-sm">Secure Payment</h4>
                 <p className="text-xs text-muted-foreground">100% secure checkout</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Heart(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}
