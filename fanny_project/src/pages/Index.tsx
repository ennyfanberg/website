import { ProductCard } from "@/components/ProductCard";

const Index = () => {
  const products = [
    { id: 1, title: "Upcycled Shirt with Eyelets", image: "/Upcycling (7).jpg" },
    { id: 2, title: "Upcycled Shirt with Eyelets", image: "/Upcycling (8).jpg" },
    { id: 3, title: "Wide Legged Joggers", image: "/Upcycling (1).jpg" },
    { id: 4, title: "Wide Legged Joggers", image: "/Upcycling (10).jpg" },
    { id: 5, title: "Upcycled joggers With Eyelest", image: "/Upcycling (2).jpg" },
    { id: 6, title: "Upcycled Shirt With Eyelest", image: "/Upcycling (11).jpg" },
    { id: 7, title: "Two-Piece Skrit Set in Linen", image: "/Upcycling (3).jpg" },
    { id: 8, title: "Backless Top in Linen", image: "/Upcycling (18).jpg" },
    { id: 9, title: "Black Maxi Dress", image: "/Upcycling (12).jpg" },
    { id: 10, title: "Black Maxi Dress", image: "/Upcycling (13).jpg" },
    { id: 11, title: "Green satin Dress with Cutout", image: "/Upcycling (16).jpg" },
    { id: 12, title: "Green satin Dress with Cutout", image: "/Upcycling (17).jpg" },
    { id: 13, title: "Leopard Tote Bag", image: "/Upcycling (20).jpg" },
    { id: 14, title: "Sparkle Crochet Hat", image: "/Upcycling (21).jpg" },
    { id: 15, title: "Knitted Balaclava", image: "/Upcycling (22).jpg" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="py-8 px-6 md:px-12 flex justify-between items-center">
        <h1 className="text-2xl md:text-3xl font-light text-foreground">Fanny Engberg</h1>
  
  
      </header>

      {/* Product Grid */}
      <main className="px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 max-w-7xl mx-auto">
          {products.map((product) => (
            <ProductCard 
              key={product.id}
              image={product.image}
              title={product.title}
            />
          ))}
        </div>
      </main>

      {/* Contact Section */}
      <footer className="px-6 md:px-12 py-16 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl md:text-2xl font-light text-foreground mb-6">Contact</h2>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>fanny@engberg.fi</p>
            <p>+358451210442</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
