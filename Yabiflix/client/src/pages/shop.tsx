import { products, collections } from "@/lib/data";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Star, Filter, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Shop() {
  return (
    <div className="pt-24 pb-16 container mx-auto px-4 md:px-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-border pb-6">
        <div>
          <h1 className="text-4xl font-serif font-bold text-primary mb-2">Shop All</h1>
          <p className="text-muted-foreground">Discover our complete range of modest fashion essentials.</p>
        </div>
        
        <div className="flex gap-3 mt-4 md:mt-0">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" /> Filter
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuCheckboxItem checked>All Categories</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Dresses</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Abayas</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Hijabs</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                Sort By <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuCheckboxItem checked>Newest</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Price: Low to High</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Price: High to Low</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Best Sellers</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
        {products.map((product) => (
          <div key={product.id} className="group">
            <Link href={`/product/${product.id}`}>
              <div className="relative aspect-[3/4] bg-muted overflow-hidden rounded-lg mb-4 shadow-sm">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="icon" variant="secondary" className="rounded-full shadow-md h-8 w-8 hover:text-red-500">
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{product.category}</p>
                <h3 className="font-serif text-lg font-medium mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
                <div className="flex justify-between items-center">
                  <p className="font-semibold text-primary">${product.price.toFixed(2)}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Star className="h-3 w-3 fill-accent text-accent" />
                    4.8
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
        {/* Duplicate products to fill the grid for demo */}
        {products.map((product) => (
          <div key={`${product.id}-dup`} className="group">
            <Link href={`/product/${product.id}`}>
              <div className="relative aspect-[3/4] bg-muted overflow-hidden rounded-lg mb-4 shadow-sm">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                   <Button size="icon" variant="secondary" className="rounded-full shadow-md h-8 w-8 hover:text-red-500">
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{product.category}</p>
                <h3 className="font-serif text-lg font-medium mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
                 <div className="flex justify-between items-center">
                  <p className="font-semibold text-primary">${product.price.toFixed(2)}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Star className="h-3 w-3 fill-accent text-accent" />
                    4.5
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
      
      <div className="mt-16 text-center">
        <Button variant="outline" size="lg" className="min-w-[200px]">Load More</Button>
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
