"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";

interface ShoppingCartProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ShoppingCart({ open, onOpenChange }: ShoppingCartProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="bg-background text-foreground flex flex-col w-full sm:max-w-md p-0 font-body">
        <SheetHeader className="p-6 border-b border-border flex flex-row justify-between items-center">
          <SheetTitle className="font-heading text-2xl font-semibold text-foreground">
            Shopping Cart
          </SheetTitle>
          <SheetClose className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary">
            <X className="h-6 w-6" />
            <span className="sr-only">Close</span>
          </SheetClose>
        </SheetHeader>

        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 gap-6">
          <p className="text-base text-foreground">
            Your cart is currently empty.
          </p>
          <div className="flex items-center gap-3 bg-card p-3 rounded-lg shadow-sm">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/svgs/cart-shipping-23.svg"
              alt="Delivery Icon"
              width={24}
              height={24}
            />
            <p className="text-sm text-foreground">
              Delivered fresh in 2-5 days
            </p>
          </div>
        </div>

        <div className="border-t border-border p-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-base font-semibold">Subtotal</span>
            <span className="text-price text-foreground">₹ 0</span>
          </div>
          <div className="flex flex-col gap-3">
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-button h-12 rounded-sm">
              Check out
            </Button>
            <Button asChild variant="outline" className="w-full border-primary text-primary hover:bg-primary/10 text-button h-12 rounded-sm">
              <Link href="/cart">View Cart</Link>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}