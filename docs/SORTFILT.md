## 1. Search Logic
Because the API doesn't have a `?search=` parameter for lists, you should filter your local state.

* **Endpoint:** `https://pokeapi.co/api/v2/pokemon?limit=151`
* **Implementation:** Use a standard `.filter()` method on your data array.
* **Best Practice:** Convert both the search query and the Pokémon name to `.toLowerCase()` to avoid case-sensitivity issues.

---

## 2. Filter by Type
The PokéAPI provides a specific endpoint for types. If you want to filter "Fire" Pokémon, it is faster to hit the type endpoint directly than to filter a general list.

* **Endpoint:** `https://pokeapi.co/api/v2/type/{id or name}/`
* **Flow:**
    1.  Call the [Type endpoint](https://pokeapi.co/api/v2/type/).
    2.  When a user selects a type, fetch that specific type's URL.
    3.  The response contains a `pokemon` array. Map through this to display the results.

---

## 3. Sorting Logic
Since you'll have the data locally, use the `.sort()` method. For an e-commerce store, users expect these three common sorts:

| Sort Type | Logic |
| :--- | :--- |
| **Lowest ID (Default)** | `a.id - b.id` (Shows Pokémon in Pokedex order) |
| **Name (A-Z)** | `a.name.localeCompare(b.name)` |
| **Price (Low to High)** | `a.price - b.price` (Using your custom price logic) |

---

## 4. The "Quick-Win" Implementation Code
Here is a concise way to handle all three in one helper function:

```javascript
const processedPokemon = allPokemon
  .filter(p => p.name.includes(searchQuery.toLowerCase())) // Search
  .filter(p => (selectedType ? p.types.includes(selectedType) : true)) // Filter
  .sort((a, b) => { // Sort
    if (sortOrder === 'price-asc') return a.price - b.price;
    if (sortOrder === 'name-asc') return a.name.localeCompare(b.name);
    return a.id - b.id;
  });
```

### Speed Tips for your Interview:
* **Debounce Search:** If you have time, debounce the search input so it doesn't re-render on every single keystroke.
* **Memoization:** Wrap your filtering logic in `useMemo` so it only re-calculates when the `searchQuery` or `sortOrder` actually changes.
* **Derived State:** Don't create three different pieces of state for filtered data. Keep one "source of truth" (the API results) and calculate the filtered list on the fly during render.