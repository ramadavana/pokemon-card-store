"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";

interface CartItem {
  id: number;
  name: string;
  image: string;
  price: number;
  types: string[];
  nature: string;
  characteristic: string;
  baseExperience: number;
  quantity: number;
}

const TYPE_COLORS: Record<string, string> = {
  normal: "#A8A878",
  fire: "#F08030",
  water: "#6890F0",
  electric: "#F8D030",
  grass: "#78C850",
  ice: "#98D8D8",
  fighting: "#C03028",
  poison: "#A040A0",
  ground: "#E0C068",
  flying: "#A890F0",
  psychic: "#F85888",
  bug: "#A8B820",
  rock: "#B8A038",
  ghost: "#705898",
  dragon: "#7038F8",
  steel: "#B8B8D0",
  dark: "#705848",
  fairy: "#EE99AC",
};

export default function CartPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      const storedCart = window.localStorage.getItem("pokemon-cart");
      if (storedCart) {
        setCartItems(JSON.parse(storedCart) as CartItem[]);
      }
    } catch (error) {
      console.error("Failed to load cart:", error);
    }
  }, []);

  const saveCart = (updatedCart: CartItem[]) => {
    setCartItems(updatedCart);
    window.localStorage.setItem("pokemon-cart", JSON.stringify(updatedCart));
  };

  const updateQuantity = (id: number, delta: number) => {
    saveCart(
      cartItems
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: number) => {
    saveCart(cartItems.filter((item) => item.id !== id));
  };

  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const totalPrice = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  return (
    <div className="bg-background min-h-screen">
      <header className="border-b">
        <div className="container mx-auto flex flex-col gap-4 px-4 py-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold">Shopping Cart</h1>
            <p className="text-muted-foreground mt-2">
              Review your selected Pokemon and update quantities before
              checkout.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="border-border hover:bg-muted inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Store
            </Link>
            <Button
              variant="outline"
              onClick={() => (window.location.href = "/admin")}
            >
              Admin
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {cartItems.length === 0 ? (
          <div className="border-border bg-muted rounded-xl border p-10 text-center">
            <p className="text-lg font-semibold">Your cart is empty.</p>
            <p className="text-muted-foreground mt-2">
              Add Pokemon to your cart from the store page to see them here.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1.5fr_0.9fr]">
            <div className="space-y-4">
              {cartItems.map((item) => (
                <Card key={item.id} className="overflow-hidden">
                  <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                      <CardTitle className="capitalize">{item.name}</CardTitle>
                      <p className="text-muted-foreground text-sm">
                        {item.types.join(", ")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="min-w-[2rem] text-center">
                        {item.quantity}
                      </span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="grid items-center gap-4 md:grid-cols-[1fr_2fr]">
                    <div className="aspect-square overflow-hidden rounded-lg bg-slate-100">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {item.types.map((type) => (
                          <Badge
                            key={type}
                            className="border-0 text-xs text-white capitalize"
                            style={{
                              backgroundColor: TYPE_COLORS[type] || "#777",
                            }}
                          >
                            {type}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-muted-foreground text-sm">
                        Nature: {item.nature}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        Characteristic: {item.characteristic}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        Power: {item.baseExperience}
                      </p>
                      <p className="font-semibold">
                        ${item.price.toFixed(2)} each
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="border-border bg-background shadow-card rounded-3xl border p-6">
              <div className="space-y-4">
                <div>
                  <p className="text-muted-foreground text-sm">Items</p>
                  <p className="text-3xl font-bold">{totalItems}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Subtotal</p>
                  <p className="text-3xl font-bold">${totalPrice.toFixed(2)}</p>
                </div>
                <div className="border-border bg-muted space-y-2 rounded-2xl border p-4">
                  <p className="text-sm font-semibold">Cart summary</p>
                  <p className="text-muted-foreground text-sm">
                    Review your selection and go to checkout when you&apos;re ready.
                  </p>
                </div>
                <Button
                  className="hover:bg-primary/90 w-full transition-colors hover:cursor-pointer"
                  onClick={() => router.push("/checkout")}
                >
                  Proceed to Checkout
                </Button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
