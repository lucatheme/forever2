"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkout } from "@/components/checkout";
import { Download, FileText, CreditCard, CheckCircle } from "lucide-react";

interface PaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPaymentSuccess: () => void;
}

export function PaymentModal({ open, onOpenChange, onPaymentSuccess }: PaymentModalProps) {
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);

  const handlePaymentSuccess = () => {
    setPaymentComplete(true);
    setTimeout(() => {
      onPaymentSuccess();
      onOpenChange(false);
      setShowCheckout(false);
      setPaymentComplete(false);
    }, 2000);
  };

  if (paymentComplete) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center justify-center py-8">
            <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
            <h3 className="text-lg font-semibold text-foreground">Payment Successful!</h3>
            <p className="text-sm text-muted-foreground mt-2">
              Your CV download will begin shortly...
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  if (showCheckout) {
    return (
      <Dialog open={open} onOpenChange={(o) => {
        if (!o) setShowCheckout(false);
        onOpenChange(o);
      }}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Complete Payment</DialogTitle>
            <DialogDescription>
              Secure payment powered by Stripe
            </DialogDescription>
          </DialogHeader>
          <Checkout productId="cv-download" onSuccess={handlePaymentSuccess} />
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Download Your CV
          </DialogTitle>
          <DialogDescription>
            Get your professionally designed CV as a high-quality PDF
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
            <div className="p-2 bg-primary/10 rounded-lg">
              <FileText className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-foreground">CV Download</h4>
              <p className="text-sm text-muted-foreground mt-1">
                High-quality PDF ready for printing and sharing
              </p>
              <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                <li>Print-ready PDF format</li>
                <li>Preserves all formatting and fonts</li>
                <li>Professional quality output</li>
              </ul>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-foreground">$5</span>
              <p className="text-xs text-muted-foreground">one-time</p>
            </div>
          </div>

          <Button
            onClick={() => setShowCheckout(true)}
            className="w-full"
            size="lg"
          >
            <CreditCard className="h-4 w-4 mr-2" />
            Proceed to Payment
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            Secure payment processing by Stripe. Your payment information is never stored on our servers.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
