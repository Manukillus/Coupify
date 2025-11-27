
// src/ai/flows/universal-search.ts
'use server';
/**
 * @fileOverview A flow that uses AI to search for relevant promo codes for a given product category.
 *
 * - universalSearch - A function that handles the promo code search process.
 * - UniversalSearchInput - The input type for the universalSearch function.
 * - UniversalSearchOutput - The return type for the universalSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const UniversalSearchInputSchema = z.object({
  query: z.string().describe('The search query for a product or category.'),
});
export type UniversalSearchInput = z.infer<typeof UniversalSearchInputSchema>;

const PromoCodeSchema = z.object({
  code: z.string().describe('The promo code.'),
  description: z.string().describe('A description of the promo code and its benefits.'),
  discount: z.string().describe('The discount offered by the promo code (e.g., 10% off, $20 off).'),
  store: z.string().describe('The name of the store or website where the promo code can be used.'),
  category: z.string().describe('The product category to which the promo code applies.'),
  validUntil: z.string().describe('The date until which the promo code is valid, in YYYY-MM-DD format.'),
});

const UniversalSearchOutputSchema = z.object({
  results: z.array(PromoCodeSchema).describe('An array of relevant promo codes.'),
});
export type UniversalSearchOutput = z.infer<typeof UniversalSearchOutputSchema>;


export async function universalSearch(input: UniversalSearchInput): Promise<UniversalSearchOutput> {
  return universalSearchFlow(input);
}

const searchPromoCodes = ai.defineTool(
    {
        name: 'searchPromoCodes',
        description: 'Searches for promo codes based on a product or category.',
        inputSchema: z.object({
            query: z.string().describe('The product or category to search for promo codes.'),
        }),
        outputSchema: z.array(PromoCodeSchema),
    },
    async (input) => {
        // Dummy data for promo codes - expanded list
        const promoCodes = [
            // Electronics
            {
                code: 'LAPTOP15',
                description: '15% off on all laptops',
                discount: '15% off',
                store: 'TechStore',
                category: 'Electronics',
                validUntil: '2024-12-31',
            },
            {
                code: 'GADGETS10',
                description: '10% off on all electronic gadgets',
                discount: '10% off',
                store: 'GadgetGalaxy',
                category: 'Electronics',
                validUntil: '2024-12-31',
            },
            {
                code: 'TECHDEAL20',
                description: '20% off on select tech items',
                discount: '20% off',
                store: 'TechStore',
                category: 'Electronics',
                validUntil: '2024-11-30',
            },
            {
                code: 'AUDIO5',
                description: '5% off on headphones and speakers',
                discount: '5% off',
                store: 'SoundWave',
                category: 'Electronics',
                validUntil: '2024-12-15',
            },
            {
                code: 'SMART10',
                description: '10% off on smart home devices',
                discount: '10% off',
                store: 'HomeSmart',
                category: 'Electronics',
                validUntil: '2025-01-10',
            },
            {
                code: 'GAMER2024',
                description: 'Special discount on gaming accessories',
                discount: '$25 off',
                store: 'GameOn',
                category: 'Electronics',
                validUntil: '2024-12-25',
            },
            {
                code: 'PHONE25',
                description: '$25 off new smartphones',
                discount: '$25 off',
                store: 'GadgetGalaxy',
                category: 'Electronics',
                validUntil: '2024-12-31',
            },
            // Fashion
            {
                code: 'FASHION20',
                description: '20% off on fashion items',
                discount: '20% off',
                store: 'FashionHub',
                category: 'Fashion',
                validUntil: '2024-11-30',
            },
            {
                code: 'STYLE25',
                description: '25% off on designer clothing',
                discount: '25% off',
                store: 'StyleSavvy',
                category: 'Fashion',
                validUntil: '2024-11-15',
            },
            {
                code: 'WINTERWEAR',
                description: '30% off on winter collection',
                discount: '30% off',
                store: 'CozyThreads',
                category: 'Fashion',
                validUntil: '2025-02-01',
            },
            {
                code: 'SHOES15',
                description: '15% off on all footwear',
                discount: '15% off',
                store: 'StepUp',
                category: 'Shoes',
                validUntil: '2024-12-01',
            },
            {
                code: 'ACCESSORIZE',
                description: 'Buy 2 get 1 free on accessories',
                discount: 'B2G1',
                store: 'GlamUp',
                category: 'Fashion',
                validUntil: '2024-11-20',
            },
            {
                code: 'NEWLOOK10',
                description: '10% off for new customers',
                discount: '10% off',
                store: 'FashionHub',
                category: 'Fashion',
                validUntil: '2024-12-31',
            },
            {
                code: 'KIDS20',
                description: '20% off on kids apparel',
                discount: '20% off',
                store: 'LittleSprouts',
                category: 'Fashion',
                validUntil: '2024-11-30',
            },
            // Food
            {
                code: 'FOOD10',
                description: '10% off on food orders',
                discount: '10% off',
                store: 'FoodieDelight',
                category: 'Food',
                validUntil: '2024-12-15',
            },
            {
                code: 'PIZZA50',
                description: '50% off on your second pizza',
                discount: '50% off',
                store: 'PizzaPlanet',
                category: 'Food',
                validUntil: '2024-12-01',
            },
            {
                code: 'TASTYBITES',
                description: '$5 off on orders over $25',
                discount: '$5 off',
                store: 'YumYum',
                category: 'Food',
                validUntil: '2024-11-22',
            },
            {
                code: 'FREEDELIVERY',
                description: 'Free delivery on all orders',
                discount: 'Free Delivery',
                store: 'QuickEats',
                category: 'Food',
                validUntil: '2024-12-31',
            },
            {
                code: 'LUNCHDEAL',
                description: '20% off on lunch menu',
                discount: '20% off',
                store: 'FoodieDelight',
                category: 'Food',
                validUntil: '2024-12-10',
            },
            {
                code: 'SWEETREAT',
                description: 'Free dessert with any main course',
                discount: 'Free Dessert',
                store: 'SweetTooth',
                category: 'Food',
                validUntil: '2024-11-25',
            },
            {
                code: 'GROCERY15',
                description: '15% off on grocery orders over $50',
                discount: '15% off',
                store: 'FreshMart',
                category: 'Food',
                validUntil: '2024-12-31',
            },
            // Home & Garden
            {
                code: 'HOME15',
                description: '15% off on home decor',
                discount: '15% off',
                store: 'HomeGoods',
                category: 'Home & Garden',
                validUntil: '2024-12-31',
            },
            {
                code: 'GARDEN10',
                description: '10% off on garden supplies',
                discount: '10% off',
                store: 'GreenThumb',
                category: 'Home & Garden',
                validUntil: '2025-03-31',
            },
            {
                code: 'FURNITURE20',
                description: '20% off on selected furniture',
                discount: '20% off',
                store: 'ComfyHome',
                category: 'Home & Garden',
                validUntil: '2024-11-30',
            },
            {
                code: 'DIY10',
                description: '10% off on all DIY tools',
                discount: '10% off',
                store: 'BuildIt',
                category: 'Home & Garden',
                validUntil: '2024-12-20',
            },
            {
                code: 'CLEAN5',
                description: '5% off on cleaning supplies',
                discount: '5% off',
                store: 'SparkleClean',
                category: 'Home & Garden',
                validUntil: '2024-12-31',
            },
             // Travel
            {
                code: 'TRAVEL50',
                description: '$50 off on flight bookings over $500',
                discount: '$50 off',
                store: 'FlyAway',
                category: 'Travel',
                validUntil: '2024-11-30',
            },
            {
                code: 'HOTEL20',
                description: '20% off on hotel stays',
                discount: '20% off',
                store: 'StayEasy',
                category: 'Travel',
                validUntil: '2024-12-20',
            },
            {
                code: 'GETAWAY10',
                description: '10% off on vacation packages',
                discount: '10% off',
                store: 'DreamVacations',
                category: 'Travel',
                validUntil: '2025-01-15',
            },
            {
                code: 'ROADTRIP',
                description: '15% off on car rentals',
                discount: '15% off',
                store: 'DriveNow',
                category: 'Travel',
                validUntil: '2024-12-25',
            },
            // Health & Beauty
            {
                code: 'BEAUTY10',
                description: '10% off on cosmetics',
                discount: '10% off',
                store: 'BeautyBox',
                category: 'Health & Beauty',
                validUntil: '2024-12-20',
            },
            {
                code: 'SKINCARE15',
                description: '15% off on skincare products',
                discount: '15% off',
                store: 'GlowUp',
                category: 'Health & Beauty',
                validUntil: '2024-11-30',
            },
            {
                code: 'HEALTHY5',
                description: '5% off on vitamins and supplements',
                discount: '5% off',
                store: 'Vitality',
                category: 'Health & Beauty',
                validUntil: '2025-01-31',
            },
            {
                code: 'FRAGRANCE20',
                description: '20% off on select perfumes',
                discount: '20% off',
                store: 'ScentSational',
                category: 'Health & Beauty',
                validUntil: '2024-12-10',
            },
             // Sports & Outdoors
            {
                code: 'SPORTY5',
                description: '5% off on sports equipment',
                discount: '5% off',
                store: 'SportsDirect',
                category: 'Sports & Outdoors',
                validUntil: '2024-12-10',
            },
            {
                code: 'OUTDOOR10',
                description: '10% off on camping gear',
                discount: '10% off',
                store: 'AdventurePro',
                category: 'Sports & Outdoors',
                validUntil: '2025-04-30',
            },
            {
                code: 'FITNESS20',
                description: '20% off on gym memberships',
                discount: '20% off',
                store: 'FitLife',
                category: 'Sports & Outdoors',
                validUntil: '2025-01-01',
            },
            {
                code: 'BIKE15',
                description: '15% off on all bicycles',
                discount: '15% off',
                store: 'CycleWorld',
                category: 'Sports & Outdoors',
                validUntil: '2024-12-15',
            },
            // Books & Media
            {
                code: 'BOOKWORM',
                description: 'Buy one get one free on selected books',
                discount: 'BOGO',
                store: 'ReadersDen',
                category: 'Books & Media',
                validUntil: '2024-11-25',
            },
            {
                code: 'EBOOK10',
                description: '10% off on all ebooks',
                discount: '10% off',
                store: 'DigitalReads',
                category: 'Books & Media',
                validUntil: '2024-12-31',
            },
            {
                code: 'MOVIE25',
                description: '25% off on movie tickets',
                discount: '25% off',
                store: 'Cineplex',
                category: 'Books & Media',
                validUntil: '2024-12-20',
            },
             // Automotive
            {
                code: 'AUTO10',
                description: '10% off on car parts',
                discount: '10% off',
                store: 'AutoZone',
                category: 'Automotive',
                validUntil: '2024-12-31',
            },
            {
                code: 'TIRES20',
                description: '20% off on a set of 4 tires',
                discount: '20% off',
                store: 'TireEmporium',
                category: 'Automotive',
                validUntil: '2024-11-30',
            },
            // Pets
            {
                code: 'PETS15',
                description: '15% off on pet food',
                discount: '15% off',
                store: 'PetParadise',
                category: 'Pets',
                validUntil: '2024-12-31',
            },
            {
                code: 'TOYS10',
                description: '10% off on pet toys',
                discount: '10% off',
                store: 'PawsNPlay',
                category: 'Pets',
                validUntil: '2024-12-15',
            },
            // General
            {
                code: 'FREESHIP',
                description: 'Free shipping on all orders',
                discount: 'Free Shipping',
                store: 'EveryStore',
                category: 'General',
                validUntil: '2024-12-31',
            },
            {
                code: 'WELCOME10',
                description: '10% off your first order',
                discount: '10% off',
                store: 'ManyStores',
                category: 'General',
                validUntil: '2024-12-31',
            },
        ];

        // Filter promo codes based on the query.
        const searchTerm = input.query.toLowerCase();
        if (!searchTerm) {
            return promoCodes;
        }

        const filteredCodes = promoCodes.filter(code => {
            return (
                code.description.toLowerCase().includes(searchTerm) ||
                code.category.toLowerCase().includes(searchTerm) ||
                code.store.toLowerCase().includes(searchTerm)
            );
        });

        return filteredCodes;
    }
);


const prompt = ai.definePrompt({
  name: 'universalSearchPrompt',
  tools: [searchPromoCodes],
  input: {schema: UniversalSearchInputSchema},
  output: {schema: UniversalSearchOutputSchema},
  prompt: `You are an AI assistant designed to find relevant promo codes for users.

  The user is searching for promo codes for: {{{query}}}
  
  Use the searchPromoCodes tool to find relevant promo codes for the user's search query. Then, return the results.
  `, 
});

const universalSearchFlow = ai.defineFlow(
  {
    name: 'universalSearchFlow',
    inputSchema: UniversalSearchInputSchema,
    outputSchema: UniversalSearchOutputSchema,
  },
  async input => {
    // If the query is empty, we don't need to call the AI.
    // We can just return all the promo codes.
    if (!input?.query) {
        const results = await searchPromoCodes({ query: '' });
        return { results: results || [] };
    }
    
    const llmResponse = await prompt(input);
    const toolResponse = llmResponse.toolRequest?.tool.output;

    if (toolResponse) {
      return { results: toolResponse };
    }
    
    // Handle cases where the tool might not be called, though the prompt encourages it.
    // We can call it manually as a fallback.
    const results = await searchPromoCodes({ query: input?.query || '' });
    return { results: results || [] };
  }
);

    