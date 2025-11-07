interface ProductCardProps {
  image: string;
  title: string;
}

export const ProductCard = ({ image, title }: ProductCardProps) => {
  return (
    <div className="space-y-4">
      <div className="aspect-video bg-muted rounded-sm overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <h3 className="text-sm text-foreground">{title}</h3>
    </div>
  );
};
