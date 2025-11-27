'use server';
/**
 * @fileOverview Real-time promo code validation flow using AI to determine code effectiveness.
 *
 * - validatePromoCode - Validates a given promo code and determines its effectiveness.
 * - ValidatePromoCodeInput - The input type for the validatePromoCode function.
 * - ValidatePromoCodeOutput - The return type for the validatePromoCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ValidatePromoCodeInputSchema = z.object({
  promoCode: z.string().describe('The promo code to validate.'),
  productCategory: z.string().describe('The category of the product being purchased.'),
  productDescription: z.string().describe('A description of the product being purchased.'),
  merchant: z.string().describe('The merchant or website where the purchase is being made.'),
});
export type ValidatePromoCodeInput = z.infer<typeof ValidatePromoCodeInputSchema>;

const ValidatePromoCodeOutputSchema = z.object({
  isValid: z.boolean().describe('Whether the promo code is valid for the given product and merchant.'),
  discountPercentage: z.number().describe('The percentage discount offered by the promo code, if valid.'),
  savingsEstimate: z.number().describe('Estimated savings from using the promo code.'),
  reason: z.string().describe('Reasoning for the validation result (e.g., why it is or is not valid).'),
});
export type ValidatePromoCodeOutput = z.infer<typeof ValidatePromoCodeOutputSchema>;

export async function validatePromoCode(input: ValidatePromoCodeInput): Promise<ValidatePromoCodeOutput> {
  return validatePromoCodeFlow(input);
}

const validatePromoCodePrompt = ai.definePrompt({
  name: 'validatePromoCodePrompt',
  input: {schema: ValidatePromoCodeInputSchema},
  output: {schema: ValidatePromoCodeOutputSchema},
  prompt: `You are an expert in validating promo codes for online purchases. Given the following information, determine if the provided promo code is valid and estimate its effectiveness.

Promo Code: {{{promoCode}}}
Product Category: {{{productCategory}}}
Product Description: {{{productDescription}}}
Merchant: {{{merchant}}}

Consider factors such as the product category, product description, and merchant when validating the code.  Provide reasoning for your decision.

Output a JSON object conforming to the following schema:
\"isValid\": true/false based on validity
\"discountPercentage\": the discount percentage, if valid, as a number (e.g., 0.20 for 20%)
\"savingsEstimate\": Estimated savings from using the promo code.  Estimate based on an assumed \"typical\" purchase of $100 if you do not have enough information to go on.
\"reason\": Reasoning for the validation result (e.g., why it is or is not valid).`,
});

const validatePromoCodeFlow = ai.defineFlow(
  {
    name: 'validatePromoCodeFlow',
    inputSchema: ValidatePromoCodeInputSchema,
    outputSchema: ValidatePromoCodeOutputSchema,
  },
  async input => {
    const {output} = await validatePromoCodePrompt(input);
    return output!;
  }
);
