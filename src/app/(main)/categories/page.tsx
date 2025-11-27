import { Card, CardContent } from '@/components/ui/card';
import { Tag } from 'lucide-react';
import Link from 'next/link';

export default function CategoriesPage() {
  const categories = [
    'Electronics',
    'Fashion',
    'Food',
    'Home & Garden',
    'Travel',
    'Health & Beauty',
    'Sports & Outdoors',
    'Books & Media',
    'Shoes',
  ];

  return (
    <div className="container max-w-4xl py-12">
      <div className="mb-8 text-center animate-fade-in-up">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Browse by Category</h1>
        <p className="text-muted-foreground">Find coupons for your favorite categories.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 animate-fade-in-up animation-delay-200">
        {categories.map((category, index) => (
          <Link key={category} href={`/home?q=${encodeURIComponent(category)}`} passHref>
            <Card style={{ animationDelay: `${index * 100}ms` }} className="h-full hover:bg-accent/50 hover:border-accent transition-all cursor-pointer hover:-translate-y-1 animate-fade-in-up">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-3">
                <div className="p-3 bg-primary/10 rounded-full">
                    <Tag className="h-6 w-6 text-primary" />
                </div>
                <p className="font-semibold">{category}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
