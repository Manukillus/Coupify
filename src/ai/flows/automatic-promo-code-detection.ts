'use server';
/**
 * @fileOverview This file implements the automatic promo code detection flow.
 *
 * - automaticPromoCodeDetection - A function that automatically finds and applies the best discount codes for users while they shop online.
 * - AutomaticPromoCodeDetectionInput - The input type for the automaticPromoCodeDetection function.
 * - AutomaticPromoCodeDetectionOutput - The return type for the automaticPromoCodeDetection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomaticPromoCodeDetectionInputSchema = z.object({
  productDescription: z
    .string()
    .describe('The description of the product the user is shopping for.'),
  websiteContent: z
    .string()
    .describe('The content of the website the user is currently browsing.'),
});
export type AutomaticPromoCodeDetectionInput = z.infer<
  typeof AutomaticPromoCodeDetectionInputSchema
>;

const AutomaticPromoCodeDetectionOutputSchema = z.object({
  promoCodes: z
    .array(z.string())
    .describe('An array of promo codes that can be applied to the product.'),
  bestCode: z
    .string()
    .optional()
    .describe('The best promo code to apply, if one can be determined.'),
  savingsEstimate: z
    .string()
    .optional()
    .describe('The estimated savings from using the best promo code.'),
});
export type AutomaticPromoCodeDetectionOutput = z.infer<
  typeof AutomaticPromoCodeDetectionOutputSchema
>;

export async function automaticPromoCodeDetection(
  input: AutomaticPromoCodeDetectionInput
): Promise<AutomaticPromoCodeDetectionOutput> {
  return automaticPromoCodeDetectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'automaticPromoCodeDetectionPrompt',
  input: {schema: AutomaticPromoCodeDetectionInputSchema},
  output: {schema: AutomaticPromoCodeDetectionOutputSchema},
  prompt: `You are an expert in finding promo codes for online purchases. A user is shopping for a product with the following description: {{{productDescription}}}. The content of the website they are currently browsing is: {{{websiteContent}}}.\n\nFind any applicable promo codes for this product. Return an array of promo codes that can be applied to the product. If you can determine the best promo code to apply, include it in the bestCode field. Also, estimate the savings from using the best promo code and include it in the savingsEstimate field. If no promo codes can be found, return an empty array for promoCodes.\n\nConsider codes that may not be explicitly mentioned on the retailer's website.`,
});

const automaticPromoCodeDetectionFlow = ai.defineFlow(
  {
    name: 'automaticPromoCodeDetectionFlow',
    inputSchema: AutomaticPromoCodeDetectionInputSchema,
    outputSchema: AutomaticPromoCodeDetectionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
