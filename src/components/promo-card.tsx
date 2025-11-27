"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, Tag, Store, Calendar, CheckCircle, ShieldCheck, Loader2, Info, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "./ui/toast";
import { validatePromoCode, ValidatePromoCodeOutput } from "@/ai/flows/real-time-code-validation";
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";

interface PromoCode {
  code: string;
  description: string;
  discount: string;
  store: string;
  category: string;
  validUntil: string;
}

export function PromoCard(promo: PromoCode) {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidatePromoCodeOutput | null>(null);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(promo.code);
    toast({
      title: "Copied to clipboard!",
      description: `Promo code ${promo.code} has been copied.`,
    });
  };

  const handleValidation = async () => {
    setIsDialogOpen(true);
    if (validationResult) return; 

    setIsValidating(true);
    try {
        const result = await validatePromoCode({
            promoCode: promo.code,
            productCategory: promo.category,
            merchant: promo.store,
            productDescription: promo.description,
        });
        setValidationResult(result);
    } catch (e) {
        console.error(e);
        setValidationResult({
            isValid: false,
            reason: 'Could not connect to validation service. Please try again later.',
            discountPercentage: 0,
            savingsEstimate: 0
        });
    } finally {
        setIsValidating(false);
    }
  };

  return (
    <>
      <Card className="flex flex-col h-full hover:shadow-primary/20 hover:shadow-lg transition-shadow duration-300">
        <CardHeader>
          <div className="flex justify-between items-start">
              <CardTitle className="text-2xl font-bold text-primary">{promo.discount}</CardTitle>
              <Badge variant="secondary">{promo.category}</Badge>
          </div>
          <CardDescription>{promo.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow space-y-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Store className="h-4 w-4" />
              <span>{promo.store}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Valid until {new Date(promo.validUntil).toLocaleDateString()}</span>
          </div>
        </CardContent>
        <CardFooter className="flex-col items-stretch space-y-2 pt-4">
            <div className="flex-grow flex items-center justify-center p-2 border-2 border-dashed rounded-md bg-muted/50">
                <Tag className="h-4 w-4 mr-2 text-muted-foreground" />
                <span className="font-mono text-lg font-semibold tracking-wider">{promo.code}</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
                <Button onClick={copyToClipboard} variant="outline" className="flex-1">
                    <Copy className="mr-2 h-4 w-4" />
                    Copy
                </Button>
                <Button onClick={handleValidation} className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground">
                    <ShieldCheck className="mr-2 h-4 w-4" />
                    Validate
                </Button>
            </div>
        </CardFooter>
      </Card>
      <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Code Validation</AlertDialogTitle>
            <AlertDialogDescription>
              AI-powered validation for code "{promo.code}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4">
            {isValidating && (
              <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin" />
                <p>Validating code...</p>
              </div>
            )}
            {validationResult && (
              <div className="space-y-4">
                <div className={cn("flex items-center gap-3 p-4 rounded-lg", validationResult.isValid ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400")}>
                    {validationResult.isValid ? <CheckCircle className="h-6 w-6" /> : <XCircle className="h-6 w-6" />}
                    <span className="font-bold text-lg">{validationResult.isValid ? "Valid Code" : "Likely Invalid"}</span>
                </div>
                <div className="space-y-2">
                    <p className="flex items-start gap-2"><Info className="h-4 w-4 mt-1 shrink-0 text-muted-foreground" /> <span>{validationResult.reason}</span></p>
                    {validationResult.isValid && (
                        <>
                            <p>Discount: <span className="font-bold">{(validationResult.discountPercentage * 100).toFixed(0)}%</span></p>
                            <p>Estimated Savings: <span className="font-bold">${validationResult.savingsEstimate.toFixed(2)}</span></p>
                        </>
                    )}
                </div>
              </div>
            )}
          </div>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setIsDialogOpen(false)}>Close</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
