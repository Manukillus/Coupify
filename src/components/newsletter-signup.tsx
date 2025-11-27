"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Mail } from 'lucide-react';

export function NewsletterSignUp() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const nameInput = form.elements.namedItem('name') as HTMLInputElement;
    const emailInput = form.elements.namedItem('email') as HTMLInputElement;

    if (nameInput.value && emailInput.value) {
      toast({
        title: 'Subscription Successful!',
        description: `Thanks, ${nameInput.value}! You're now on our list for daily deals.`,
      });
      form.reset();
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit mb-2">
            <Mail className="h-8 w-8 text-primary" />
        </div>
        <CardTitle>Subscribe for Daily Deals</CardTitle>
        <CardDescription>Get the best coupons delivered straight to your inbox every morning.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-end gap-4">
          <div className="w-full space-y-2">
            <Label htmlFor="name" className="sr-only">Name</Label>
            <Input id="name" name="name" placeholder="Your Name" required />
          </div>
          <div className="w-full space-y-2">
            <Label htmlFor="email" className="sr-only">Email</Label>
            <Input id="email" name="email" type="email" placeholder="Your Email" required />
          </div>
          <Button type="submit" className="w-full sm:w-auto">Subscribe</Button>
        </form>
      </CardContent>
    </Card>
  );
}
