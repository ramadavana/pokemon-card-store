/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Trash2, Edit, Plus } from "lucide-react";

interface Pokemon {
  id: number;
  name: string;
  image: string;
  price: number;
  types: string[];
  nature: string;
  characteristic: string;
  baseExperience: number;
  isCustom?: boolean;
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

export default function AdminPage() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingPokemon, setEditingPokemon] = useState<Pokemon | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: "",
    types: [] as string[],
    nature: "",
    characteristic: "",
    baseExperience: "",
  });

  useEffect(() => {
    try {
      const savedPokemons = window.localStorage.getItem("admin-pokemons");
      if (savedPokemons) {
        setPokemons(JSON.parse(savedPokemons) as Pokemon[]);
      }
    } catch (error) {
      console.error("Failed to parse saved Pokemons:", error);
    }
  }, []);

  // Save to localStorage whenever pokemons change
  useEffect(() => {
    localStorage.setItem("admin-pokemons", JSON.stringify(pokemons));
  }, [pokemons]);

  const resetForm = () => {
    setFormData({
      name: "",
      image: "",
      price: "",
      types: [],
      nature: "",
      characteristic: "",
      baseExperience: "",
    });
  };

  const handleCreate = () => {
    if (!formData.name || !formData.image || !formData.price) return;

    const newPokemon: Pokemon = {
      id: Date.now(), // Simple ID generation
      name: formData.name,
      image: formData.image,
      price: parseInt(formData.price),
      types: formData.types,
      nature:
        formData.nature || NATURES[Math.floor(Math.random() * NATURES.length)],
      characteristic:
        formData.characteristic ||
        CHARACTERISTICS[Math.floor(Math.random() * CHARACTERISTICS.length)],
      baseExperience: parseInt(formData.baseExperience) || 50,
      isCustom: true,
    };

    setPokemons([...pokemons, newPokemon]);
    setIsCreateDialogOpen(false);
    resetForm();
  };

  const handleEdit = (pokemon: Pokemon) => {
    setEditingPokemon(pokemon);
    setFormData({
      name: pokemon.name,
      image: pokemon.image,
      price: pokemon.price.toString(),
      types: pokemon.types,
      nature: pokemon.nature,
      characteristic: pokemon.characteristic,
      baseExperience: pokemon.baseExperience.toString(),
    });
  };

  const handleUpdate = () => {
    if (!editingPokemon || !formData.name || !formData.image || !formData.price)
      return;

    const updatedPokemon: Pokemon = {
      ...editingPokemon,
      name: formData.name,
      image: formData.image,
      price: parseInt(formData.price),
      types: formData.types,
      nature: formData.nature,
      characteristic: formData.characteristic,
      baseExperience: parseInt(formData.baseExperience) || 50,
    };

    setPokemons(
      pokemons.map((p) => (p.id === editingPokemon.id ? updatedPokemon : p))
    );
    setEditingPokemon(null);
    resetForm();
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this Pokemon?")) {
      setPokemons(pokemons.filter((p) => p.id !== id));
    }
  };

  const toggleType = (type: string) => {
    setFormData((prev) => ({
      ...prev,
      types: prev.types.includes(type)
        ? prev.types.filter((t) => t !== type)
        : [...prev.types, type],
    }));
  };

  return (
    <div className="bg-background min-h-screen">
      <header className="border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold">Pokemon Admin</h1>
              <p className="text-muted-foreground mt-2">
                Manage your Pokemon store inventory
              </p>
            </div>
            <Button onClick={() => (window.location.href = "/")}>
              ← Back to Store
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Pokemon Inventory</h2>
            <p className="text-muted-foreground">
              Total: {pokemons.length} Pokemon
            </p>
          </div>

          <Dialog
            open={isCreateDialogOpen}
            onOpenChange={setIsCreateDialogOpen}
          >
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Pokemon
              </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[80vh] max-w-2xl overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Pokemon</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Pokemon name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="price">Price</Label>
                    <Input
                      id="price"
                      type="number"
                      value={formData.price}
                      onChange={(e) =>
                        setFormData({ ...formData, price: e.target.value })
                      }
                      placeholder="Price"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="image">Image URL</Label>
                  <Input
                    id="image"
                    value={formData.image}
                    onChange={(e) =>
                      setFormData({ ...formData, image: e.target.value })
                    }
                    placeholder="Image URL"
                  />
                </div>

                <div>
                  <Label>Types</Label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {Object.keys(TYPE_COLORS).map((type) => (
                      <button
                        key={type}
                        onClick={() => toggleType(type)}
                        className={`rounded-full px-3 py-1 text-sm text-white capitalize transition-all ${
                          formData.types.includes(type)
                            ? "opacity-100 ring-2 ring-white"
                            : "opacity-50"
                        }`}
                        style={{ backgroundColor: TYPE_COLORS[type] }}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nature">Nature</Label>
                    <Select
                      value={formData.nature}
                      onValueChange={(value) =>
                        setFormData({ ...formData, nature: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select nature" />
                      </SelectTrigger>
                      <SelectContent>
                        {NATURES.map((nature) => (
                          <SelectItem key={nature} value={nature}>
                            {nature}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="characteristic">Characteristic</Label>
                    <Select
                      value={formData.characteristic}
                      onValueChange={(value) =>
                        setFormData({ ...formData, characteristic: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select characteristic" />
                      </SelectTrigger>
                      <SelectContent>
                        {CHARACTERISTICS.map((char) => (
                          <SelectItem key={char} value={char}>
                            {char}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="baseExperience">Base Experience</Label>
                  <Input
                    id="baseExperience"
                    type="number"
                    value={formData.baseExperience}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        baseExperience: e.target.value,
                      })
                    }
                    placeholder="Base experience (optional)"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsCreateDialogOpen(false);
                    resetForm();
                  }}
                >
                  Cancel
                </Button>
                <Button onClick={handleCreate}>Create Pokemon</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {pokemons.map((pokemon) => (
            <Card key={pokemon.id} className="relative">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg capitalize">
                    {pokemon.name}
                  </CardTitle>
                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleEdit(pokemon)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDelete(pokemon.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {pokemon.types.map((type) => (
                    <Badge
                      key={type}
                      className="border-0 text-xs text-white"
                      style={{ backgroundColor: TYPE_COLORS[type] || "#777" }}
                    >
                      {type}
                    </Badge>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <div className="relative mb-4 aspect-square overflow-hidden rounded-lg">
                  <img
                    src={pokemon.image}
                    alt={pokemon.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-1 text-sm">
                  <p className="font-semibold">${pokemon.price}</p>
                  <p>
                    <span className="text-muted-foreground">Nature:</span>{" "}
                    {pokemon.nature}
                  </p>
                  <p>
                    <span className="text-muted-foreground">Power:</span>{" "}
                    {pokemon.baseExperience}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {pokemons.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-muted-foreground text-lg">
              No Pokemon in inventory yet.
            </p>
            <p className="text-muted-foreground">
              Click &quot;Add Pokemon&quot; to get started!
            </p>
          </div>
        )}

        {/* Edit Dialog */}
        <Dialog
          open={!!editingPokemon}
          onOpenChange={(open) => !open && setEditingPokemon(null)}
        >
          <DialogContent className="max-h-[80vh] max-w-2xl overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Pokemon</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-name">Name</Label>
                  <Input
                    id="edit-name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Pokemon name"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-price">Price</Label>
                  <Input
                    id="edit-price"
                    type="number"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                    placeholder="Price"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="edit-image">Image URL</Label>
                <Input
                  id="edit-image"
                  value={formData.image}
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.value })
                  }
                  placeholder="Image URL"
                />
              </div>

              <div>
                <Label>Types</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {Object.keys(TYPE_COLORS).map((type) => (
                    <button
                      key={type}
                      onClick={() => toggleType(type)}
                      className={`rounded-full px-3 py-1 text-sm text-white capitalize transition-all ${
                        formData.types.includes(type)
                          ? "opacity-100 ring-2 ring-white"
                          : "opacity-50"
                      }`}
                      style={{ backgroundColor: TYPE_COLORS[type] }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-nature">Nature</Label>
                  <Select
                    value={formData.nature}
                    onValueChange={(value) =>
                      setFormData({ ...formData, nature: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select nature" />
                    </SelectTrigger>
                    <SelectContent>
                      {NATURES.map((nature) => (
                        <SelectItem key={nature} value={nature}>
                          {nature}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="edit-characteristic">Characteristic</Label>
                  <Select
                    value={formData.characteristic}
                    onValueChange={(value) =>
                      setFormData({ ...formData, characteristic: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select characteristic" />
                    </SelectTrigger>
                    <SelectContent>
                      {CHARACTERISTICS.map((char) => (
                        <SelectItem key={char} value={char}>
                          {char}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="edit-baseExperience">Base Experience</Label>
                <Input
                  id="edit-baseExperience"
                  type="number"
                  value={formData.baseExperience}
                  onChange={(e) =>
                    setFormData({ ...formData, baseExperience: e.target.value })
                  }
                  placeholder="Base experience"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setEditingPokemon(null);
                  resetForm();
                }}
              >
                Cancel
              </Button>
              <Button onClick={handleUpdate}>Update Pokemon</Button>
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
