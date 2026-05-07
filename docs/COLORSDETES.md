## 1. Pokémon Type Color Palette
Copy-paste this into your CSS or a Tailwind config to make your type badges look official:

| Type | Color Hex | Type | Color Hex |
| :--- | :--- | :--- | :--- |
| **Normal** | `#A8A878` | **Grass** | `#78C850` |
| **Fire** | `#F08030` | **Ice** | `#98D8D8` |
| **Water** | `#6890F0` | **Fighting** | `#C03028` |
| **Electric** | `#F8D030` | **Poison** | `#A040A0` |
| **Ground** | `#E0C068` | **Flying** | `#A890F0` |
| **Psychic** | `#F85888` | **Bug** | `#A8B820` |
| **Rock** | `#B8A038` | **Ghost** | `#705898` |
| **Dragon** | `#7038F8` | **Steel** | `#B8B8D0` |
| **Dark** | `#705848` | **Fairy** | `#EE99AC` |

---

## 2. Hardcoded Data for Speed
Don't fetch these. Loop through these local arrays to populate your "Filter" dropdowns or "Product Detail" labels.

### **Natures (Sample of 5 most popular)**
Instead of hitting the [Natures endpoint](https://pokeapi.co/api/v2/nature/), use these common ones:
* **Adamant:** (+Attack, -Sp. Atk)
* **Modest:** (+Sp. Atk, -Attack)
* **Jolly:** (+Speed, -Sp. Atk)
* **Timid:** (+Speed, -Attack)
* **Bold:** (+Defense, -Attack)

### **Characteristics (Flavor Text)**
Instead of hitting the [Characteristics endpoint](https://pokeapi.co/api/v2/characteristic/), use these strings as "Product Condition" or "Card Traits":
* *"Highly curious"*
* *"Strong willed"*
* *"Thoroughly cunning"*
* *"Strongly defiant"*
* *"Likes to relax"*

---

## 3. Best Way to Implement (Code Strategy)
To keep your app fast, create a simple helper file `pokeHelper.js`:

```javascript
export const getTypeColor = (type) => {
  const colors = {
    fire: '#F08030',
    water: '#6890F0',
    grass: '#78C850',
    // ... add the rest from the table above
  };
  return colors[type] || '#777';
};

// Use this for your Card Pricing
export const getPrice = (pokemon) => {
  return (pokemon.base_experience || 50) + pokemon.id;
};
```

---

## 4. The Final "Mini-Store" Flow
1.  **Catalog:** Show the Pokémon image, name, and **Type Badges** (using the colors above).
2.  **Detail Modal:** When clicked, show a "Card Details" section with a random **Nature** and **Characteristic** from your local lists.
3.  **Cart:** Add the Pokémon to the cart. Display the **Total Price** clearly at the bottom.

**Top Interviewer Tip:** If you have 5 minutes left, add a **"Limited Edition"** tag to any Pokémon with an ID less than 10. It shows you're thinking about "Marketing/E-commerce" logic, not just API data.

Good luck! You've got this. How many minutes do you have left on your timer?