"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { PokemonCard } from "@/components/PokemonCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ShoppingCart, Download } from "lucide-react";
import { toast } from "sonner";
import { downloadCsv, downloadExcel, formatDescription, formatPrice } from "@/lib/export";

interface Pokemon {
  id: number;
  name: string;
  sprites: {
    other: {
      "official-artwork": {
        front_default: string;
      };
    };
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
  base_experience: number;
}

interface PokemonListItem {
  name: string;
  url: string;
}

interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

interface PokemonType {
  name: string;
  url: string;
}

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

// Hardcoded natures (25 total)
const NATURES = [
  "Hardy",
  "Lonely",
  "Brave",
  "Adamant",
  "Naughty",
  "Bold",
  "Docile",
  "Relaxed",
  "Impish",
  "Lax",
  "Timid",
  "Hasty",
  "Serious",
  "Jolly",
  "Naive",
  "Modest",
  "Mild",
  "Quiet",
  "Bashful",
  "Rash",
  "Calm",
  "Gentle",
  "Sassy",
  "Careful",
  "Quirky",
];

// Mock characteristics
const CHARACTERISTICS = [
  "Loves to eat",
  "Proud of its power",
  "Sturdy body",
  "Highly curious",
  "Strong willed",
  "Likes to run",
  "Takes plenty of siestas",
  "Nods off a lot",
  "A little quick tempered",
  "Likes to fight",
];

export default function Home() {
  const [allPokemons, setAllPokemons] = useState<Pokemon[]>([]);
  const [types, setTypes] = useState<PokemonType[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("id-asc");
  const [selectedType, setSelectedType] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        // Fetch the first 500 Pokemon for performance and reliability
        const listResponse = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=500"
        );
        const listData: PokemonListResponse = await listResponse.json();

        // Fetch details in parallel, but tolerate individual failures
        const detailPromises = listData.results.map(
          async (item: PokemonListItem) => {
            try {
              const response = await fetch(item.url);
              if (!response.ok) {
                throw new Error(`Failed to load ${item.name}`);
              }
              return await response.json();
            } catch (detailError) {
              console.warn(
                "Pokemon detail fetch failed:",
                item.url,
                detailError
              );
              return null;
            }
          }
        );

        const settled = await Promise.all(detailPromises);
        const pokemonDetails = settled.filter(
          (result): result is Pokemon => result !== null
        );

        if (pokemonDetails.length === 0) {
          throw new Error("No Pokemon details could be loaded.");
        }

        setAllPokemons(pokemonDetails);

        // Fetch Pokemon types
        const typesResponse = await fetch(
          "https://pokeapi.co/api/v2/type?limit=18"
        );
        const typesData = await typesResponse.json();
        setTypes(typesData.results);
      } catch (error) {
        console.error("Failed to fetch Pokemon data:", error);
        setError(
          "Unable to load Pokemon data right now. Please refresh the page."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem("pokemon-cart");
      if (savedCart) {
        setCartItems(JSON.parse(savedCart) as CartItem[]);
      }
    } catch (error) {
      console.error("Failed to restore cart:", error);
    }
  }, []);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const addToCart = (pokemon: Omit<CartItem, "quantity">) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === pokemon.id);
      const updatedCart = existing
        ? prev.map((item) =>
            item.id === pokemon.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...prev, { ...pokemon, quantity: 1 }];

      window.localStorage.setItem("pokemon-cart", JSON.stringify(updatedCart));
      toast.success(`${pokemon.name} added to cart`);
      return updatedCart;
    });
  };

  // Process Pokemon with search, filter, and sort
  const processedPokemons = useMemo(() => {
    const filtered = allPokemons.filter((pokemon) => {
      const matchesSearch = pokemon.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesType =
        selectedType === "" ||
        pokemon.types.some((type) => type.type.name === selectedType);
      return matchesSearch && matchesType;
    });

    // Sort the filtered results
    filtered.sort((a, b) => {
      switch (sortOrder) {
        case "name-asc":
          return a.name.localeCompare(b.name);
        case "price-asc":
          return (
            (a.base_experience || 50) +
            a.id -
            ((b.base_experience || 50) + b.id)
          );
        case "price-desc":
          return (
            (b.base_experience || 50) +
            b.id -
            ((a.base_experience || 50) + a.id)
          );
        case "id-asc":
        default:
          return a.id - b.id;
      }
    });

    return filtered;
  }, [allPokemons, searchQuery, sortOrder, selectedType]);

  // Pagination logic
  const totalPages = Math.ceil(processedPokemons.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPokemons = processedPokemons.slice(startIndex, endIndex);

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const delta = 2;

    if (1 < currentPage - delta) {
      pages.push(1);
      if (2 < currentPage - delta) {
        pages.push("...");
      }
    }

    for (
      let i = Math.max(1, currentPage - delta);
      i <= Math.min(totalPages, currentPage + delta);
      i++
    ) {
      pages.push(i);
    }

    if (totalPages > currentPage + delta) {
      if (totalPages - 1 > currentPage + delta) {
        pages.push("...");
      }
      pages.push(totalPages);
    }

    return pages;
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
  };

  // Export handlers
  const handleExportCurrentPageCsv = () => {
    const exportData = currentPokemons.map((pokemon) => ({
      name: pokemon.name,
      price: formatPrice(pokemon.base_experience, pokemon.id),
      description: formatDescription(pokemon.types),
    }));
    downloadCsv(exportData, `pokemon-export-page-${currentPage}.csv`);
    toast.success(`Exported ${exportData.length} Pokemon to CSV`);
  };

  const handleExportCurrentPageExcel = () => {
    const exportData = currentPokemons.map((pokemon) => ({
      name: pokemon.name,
      price: formatPrice(pokemon.base_experience, pokemon.id),
      description: formatDescription(pokemon.types),
    }));
    downloadExcel(exportData, `pokemon-export-page-${currentPage}.xlsx`);
    toast.success(`Exported ${exportData.length} Pokemon to Excel`);
  };

  const handleExportAllFilteredCsv = () => {
    const exportData = processedPokemons.map((pokemon) => ({
      name: pokemon.name,
      price: formatPrice(pokemon.base_experience, pokemon.id),
      description: formatDescription(pokemon.types),
    }));
    downloadCsv(exportData, "pokemon-export-all-filtered.csv");
    toast.success(`Exported ${exportData.length} Pokemon to CSV`);
  };

  const handleExportAllFilteredExcel = () => {
    const exportData = processedPokemons.map((pokemon) => ({
      name: pokemon.name,
      price: formatPrice(pokemon.base_experience, pokemon.id),
      description: formatDescription(pokemon.types),
    }));
    downloadExcel(exportData, "pokemon-export-all-filtered.xlsx");
    toast.success(`Exported ${exportData.length} Pokemon to Excel`);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg">Loading Pokemon cards...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 text-center">
        <div className="border-border bg-background max-w-lg rounded-3xl border p-8 shadow-lg">
          <h1 className="text-2xl font-semibold">Oops!</h1>
          <p className="text-muted-foreground mt-4">{error}</p>
          <Button className="mt-6" onClick={() => window.location.reload()}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      <header className="border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col items-center gap-4">
            <div className="flex-1 text-center">
              <h1 className="text-4xl font-bold">Pokemon Card Store</h1>
              <p className="text-muted-foreground mt-2">
                Collect your favorite Pokemon cards
              </p>
              <p className="text-muted-foreground mt-1 text-sm">
                Showing {currentPokemons.length} of {processedPokemons.length}{" "}
                Pokemon
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/cart"
                className="border-border bg-background text-muted-foreground hover:text-foreground relative inline-flex h-11 w-11 items-center justify-center rounded-full border transition"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="bg-destructive absolute -top-1 -right-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full px-1 text-[0.65rem] font-semibold text-white">
                    {cartCount}
                  </span>
                )}
              </Link>
              <Button
                className="hover:bg-primary/50 transition-colors hover:cursor-pointer"
                onClick={() => (window.location.href = "/admin")}
                variant="outline"
              >
                Admin Panel
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Search, Sort, and Filter Controls */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
            {/* Search */}
            <div className="w-full md:w-80">
              <Input
                type="text"
                placeholder="Search Pokemon..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>

            {/* Sort */}
            <Select value={sortOrder} onValueChange={setSortOrder}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Sort by..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="id-asc">ID (Low to High)</SelectItem>
                <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                <SelectItem value="price-asc">Price (Low to High)</SelectItem>
                <SelectItem value="price-desc">Price (High to Low)</SelectItem>
              </SelectContent>
            </Select>

            {/* Filter by Type */}
            <Select
              value={selectedType || "all"}
              onValueChange={(value) =>
                setSelectedType(value === "all" ? "" : value)
              }
            >
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by type..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {types.map((type) => (
                  <SelectItem key={type.name} value={type.name}>
                    {type.name.charAt(0).toUpperCase() + type.name.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Active Filters Display */}
          {(searchQuery || selectedType || sortOrder !== "id-asc") && (
            <div className="flex flex-wrap justify-center gap-2">
              {searchQuery && (
                <span className="bg-primary/10 text-primary inline-flex items-center rounded-full px-3 py-1 text-sm">
                  Search: &quot;{searchQuery}&quot;
                  <button
                    onClick={() => setSearchQuery("")}
                    className="text-primary hover:text-primary/80 ml-2"
                  >
                    ×
                  </button>
                </span>
              )}
              {selectedType && (
                <span className="bg-secondary text-secondary-foreground inline-flex items-center rounded-full px-3 py-1 text-sm">
                  Type:{" "}
                  {selectedType.charAt(0).toUpperCase() + selectedType.slice(1)}
                  <button
                    onClick={() => setSelectedType("")}
                    className="hover:text-secondary-foreground/80 ml-2"
                  >
                    ×
                  </button>
                </span>
              )}
              {sortOrder !== "id-asc" && (
                <span className="bg-muted text-muted-foreground inline-flex items-center rounded-full px-3 py-1 text-sm">
                  Sort:{" "}
                  {sortOrder === "name-asc"
                    ? "Name A-Z"
                    : sortOrder === "price-asc"
                      ? "Price Low-High"
                      : sortOrder === "price-desc"
                        ? "Price High-Low"
                        : "ID Low-High"}
                  <button
                    onClick={() => setSortOrder("id-asc")}
                    className="hover:text-muted-foreground/80 ml-2"
                  >
                    ×
                  </button>
                </span>
              )}
            </div>
          )}
        </div>

        {/* Export Controls */}
        <div className="mb-8 rounded-lg border border-dashed border-blue-300 bg-blue-50 p-4 dark:border-blue-700 dark:bg-blue-950">
          <div className="mb-3 flex items-center gap-2">
            <Download className="text-blue-600 dark:text-blue-400" size={18} />
            <h3 className="font-semibold text-blue-900 dark:text-blue-100">
              Export Pokemon Data
            </h3>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                Current Page ({currentPokemons.length} Pokemon)
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Button
                  onClick={handleExportCurrentPageCsv}
                  variant="outline"
                  size="sm"
                  className="border-blue-300 text-blue-700 hover:bg-blue-100 dark:border-blue-600 dark:text-blue-300 dark:hover:bg-blue-900"
                >
                  <Download className="mr-2" size={16} />
                  Export as CSV
                </Button>
                <Button
                  onClick={handleExportCurrentPageExcel}
                  variant="outline"
                  size="sm"
                  className="border-blue-300 text-blue-700 hover:bg-blue-100 dark:border-blue-600 dark:text-blue-300 dark:hover:bg-blue-900"
                >
                  <Download className="mr-2" size={16} />
                  Export as Excel
                </Button>
              </div>
            </div>
            {processedPokemons.length > currentPokemons.length && (
              <div>
                <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                  All Filtered Results ({processedPokemons.length} Pokemon)
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Button
                    onClick={handleExportAllFilteredCsv}
                    variant="outline"
                    size="sm"
                    className="border-blue-300 text-blue-700 hover:bg-blue-100 dark:border-blue-600 dark:text-blue-300 dark:hover:bg-blue-900"
                  >
                    <Download className="mr-2" size={16} />
                    Export All as CSV
                  </Button>
                  <Button
                    onClick={handleExportAllFilteredExcel}
                    variant="outline"
                    size="sm"
                    className="border-blue-300 text-blue-700 hover:bg-blue-100 dark:border-blue-600 dark:text-blue-300 dark:hover:bg-blue-900"
                  >
                    <Download className="mr-2" size={16} />
                    Export All as Excel
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Pokemon Grid */}
        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {currentPokemons.map((pokemon) => {
            const types = pokemon.types.map((t) => t.type.name);
            const nature = NATURES[pokemon.id % NATURES.length]; // Deterministic but varied
            const characteristic =
              CHARACTERISTICS[pokemon.id % CHARACTERISTICS.length]; // Deterministic but varied
            const price = (pokemon.base_experience || 50) + pokemon.id;

            return (
              <PokemonCard
                key={pokemon.id}
                id={pokemon.id}
                name={pokemon.name}
                image={pokemon.sprites.other["official-artwork"].front_default}
                price={price}
                types={types}
                nature={nature}
                characteristic={characteristic}
                baseExperience={pokemon.base_experience}
                onAddToCart={() =>
                  addToCart({
                    id: pokemon.id,
                    name: pokemon.name,
                    image:
                      pokemon.sprites.other["official-artwork"].front_default,
                    price,
                    types,
                    nature,
                    characteristic,
                    baseExperience: pokemon.base_experience,
                  })
                }
              />
            );
          })}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2">
            <Button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              variant="outline"
              size="sm"
            >
              Previous
            </Button>

            <div className="flex items-center gap-1">
              {getPageNumbers().map((page, index) =>
                typeof page === "number" ? (
                  <Button
                    key={index}
                    onClick={() => goToPage(page)}
                    variant={page === currentPage ? "default" : "outline"}
                    size="sm"
                    className="min-w-[40px]"
                  >
                    {page}
                  </Button>
                ) : (
                  <span key={index} className="text-muted-foreground px-2">
                    {page}
                  </span>
                )
              )}
            </div>

            <Button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              variant="outline"
              size="sm"
            >
              Next
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
