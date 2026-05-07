import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface PokemonCardProps {
  id: number;
  name: string;
  image: string;
  price: number;
  types: string[];
  nature: string;
  characteristic: string;
  baseExperience: number;
  onAddToCart?: () => void;
}

// Type color mapping for official Pokemon colors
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

export function PokemonCard({
  id,
  name,
  image,
  price,
  types,
  nature,
  characteristic,
  baseExperience,
  onAddToCart,
}: PokemonCardProps) {
  const isLimitedEdition = id < 10;

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <div className="relative aspect-square overflow-hidden rounded-lg">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {isLimitedEdition && (
            <div className="absolute top-2 right-2">
              <Badge className="border-0 bg-yellow-500 text-xs text-black">
                Limited Edition
              </Badge>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <CardTitle className="text-lg capitalize">{name}</CardTitle>
          <p className="text-primary text-2xl font-bold">${price}</p>
        </div>

        {/* Types */}
        <div className="flex flex-wrap gap-1">
          {types.map((type) => (
            <Badge
              key={type}
              className="border-0 text-white capitalize"
              style={{ backgroundColor: TYPE_COLORS[type] || "#777" }}
            >
              {type}
            </Badge>
          ))}
        </div>

        {/* Pokemon Details */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Nature:</span>
            <span className="font-medium">{nature}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Characteristic:</span>
            <span className="font-medium italic">"{characteristic}"</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Power Level:</span>
            <span className="font-medium">{baseExperience}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full transition-colors hover:cursor-pointer hover:bg-primary/90"
          onClick={onAddToCart}
        >
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
