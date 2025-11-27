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
            {
                code: 'LAPTOP15',
                description: '15% off on all laptops',
                discount: '15% off',
                store: 'TechStore',
                category: 'Electronics',
                validUntil: '2024-12-31',
            },
            {
                code: 'FASHION20',
                description: '20% off on fashion items',
                discount: '20% off',
                store: 'FashionHub',
                category: 'Fashion',
                validUntil: '2024-11-30',
            },
            {
                code: 'FOOD10',
                description: '10% off on food orders',
                discount: '10% off',
                store: 'FoodieDelight',
                category: 'Food',
                validUntil: '2024-12-15',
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
                code: 'STYLE25',
                description: '25% off on designer clothing',
                discount: '25% off',
                store: 'StyleSavvy',
                category: 'Fashion',
                validUntil: '2024-11-15',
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
                code: 'HOME15',
                description: '15% off on home decor',
                discount: '15% off',
                store: 'HomeGoods',
                category: 'Home & Garden',
                validUntil: '2024-12-31',
            },
            {
                code: 'TRAVEL50',
                description: '$50 off on flight bookings over $500',
                discount: '$50 off',
                store: 'FlyAway',
                category: 'Travel',
                validUntil: '2024-11-30',
            },
            {
                code: 'BEAUTY10',
                description: '10% off on cosmetics',
                discount: '10% off',
                store: 'BeautyBox',
                category: 'Health & Beauty',
                validUntil: '2024-12-20',
            },
            {
                code: 'SPORTY5',
                description: '5% off on sports equipment',
                discount: '5% off',
                store: 'SportsDirect',
                category: 'Sports & Outdoors',
                validUntil: '2024-12-10',
            },
            {
                code: 'BOOKWORM',
                description: 'Buy one get one free on selected books',
                discount: 'BOGO',
                store: 'ReadersDen',
                category: 'Books & Media',
                validUntil: '2024-11-25',
            },
            {
                code: 'FREESHIP',
                description: 'Free shipping on all orders',
                discount: 'Free Shipping',
                store: 'EveryStore',
                category: 'General',
                validUntil: '2024-12-31',
            },
        ];

        // Filter promo codes based on the query.
        const filteredCodes = promoCodes.filter(code => {
            const searchTerm = input.query.toLowerCase();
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
  
  Use the searchPromoCodes tool to find relevant promo codes for the user's search query.  Return the results of the tool to the user.
  `, 
});

const universalSearchFlow = ai.defineFlow(
  {
    name: 'universalSearchFlow',
    inputSchema: UniversalSearchInputSchema,
    outputSchema: UniversalSearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
