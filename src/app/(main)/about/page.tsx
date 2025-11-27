import { TicketPercent, Zap, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <div className="text-center mb-12 animate-fade-in-up">
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4 font-headline">
          About Coupify
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground">
          Revolutionizing the way you save money online.
        </p>
      </div>

      <div className="space-y-16">
        <div className="flex flex-col md:flex-row items-center gap-8 animate-fade-in-up animation-delay-200">
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-3 font-headline">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              At Coupify, our mission is simple: to make saving money effortless. We believe that everyone deserves to get the best deal possible, without the hassle of hunting for promo codes. Our intelligent platform works silently in the background to ensure you're always getting the maximum discount on your online purchases.
            </p>
          </div>
          <div className="p-8 bg-card rounded-xl shadow-lg">
            <TicketPercent size={64} className="text-primary" />
          </div>
        </div>

        <div className="flex flex-col md:flex-row-reverse items-center gap-8 animate-fade-in-up animation-delay-300">
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-3 font-headline">How It Works</h2>
            <p className="text-muted-foreground leading-relaxed">
              Coupify uses advanced AI to scan the web for the latest promo codes and discounts for millions of products across thousands of stores. Our powerful search engine lets you find deals for any category, and our real-time validation system checks each code for validity, so you never have to deal with an expired code again.
            </p>
          </div>
          <div className="p-8 bg-card rounded-xl shadow-lg">
            <Zap size={64} className="text-accent" />
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-8 animate-fade-in-up animation-delay-500">
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-3 font-headline">Your Savings, Secured</h2>
            <p className="text-muted-foreground leading-relaxed">
              We are committed to providing a seamless and secure experience. Coupify automatically finds the best codes for you, applying them to give you instant savings. Future updates will include a browser extension for an even more integrated shopping experience.
            </p>extra
          </div>
          <div className="p-8 bg-card rounded-xl shadow-lg">
            <ShieldCheck size={64} className="text-primary" />
          </div>
        </div>
      </div>
    </div>
  );
}
