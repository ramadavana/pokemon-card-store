## 1. Needed Endpoints

### **Types (Found in Pokémon Detail)**
You don't need a new endpoint for this if you are already fetching a Pokémon's details.
* **Endpoint:** `https://pokeapi.co/api/v2/pokemon/{id or name}/`
* **Path:** `types[].type.name`
* **Usage:** This gives you the basic elemental types (e.g., "fire", "water").

### **Natures (Global List)**
Natures affect stats (like +10% Attack, -10% Defense). In an e-commerce context, you could treat these as "Item Quality" or "Card Editions."
* **Endpoint:** `https://pokeapi.co/api/v2/nature/{id or name}/`
* **Key Data:** `increased_stat` and `decreased_stat`.
* **Speed Tip:** Since there are only **25 natures**, do not fetch these one-by-one. Fetch the whole list once at app startup and store it in a constant.

### **Characteristics (Flavor Text)**
These are the fun "personality" traits (e.g., "Loves to eat", "Strong willed").
* **Endpoint:** `https://pokeapi.co/api/v2/characteristic/{id}/`
* **Key Data:** `descriptions` (filter for language "en").
* **Implementation Warning:** Characteristics are tied to **stat values**, not specific Pokémon species. For a 2-hour test, it is often better to **randomly assign** a characteristic from a local list to a "card" to save on API overhead.

---

## 2. Fast Implementation: Data Mapping
To show these details on a single "Product Page" without making 50 API calls, use this pattern:

| Feature | Source | Implementation Strategy |
| :--- | :--- | :--- |
| **Type** | `/pokemon/{id}` | Standard fetch; include icons for "Fire", "Water" etc. |
| **Nature** | **Hardcoded Array** | Save the 25 names in a local `const NATURES` to avoid API calls. |
| **Char.** | **Random Mock** | Pick a random string from a list of 5–10 characteristics. |

### Example Mock Data for Speed:
```javascript
const CHARACTERISTICS = ["Loves to eat", "Proud of its power", "Sturdy body", "Highly curious"];
const getRandomChar = () => CHARACTERISTICS[Math.floor(Math.random() * CHARACTERISTICS.length)];
```

---

## 3. Recommended "Product Detail" UI Flow
If you have 30 minutes left, build your `ProductPage.jsx` like this:

1.  **Main Image:** Use the `official-artwork` mentioned earlier.
2.  **Badge Row:** Map through the `types` array to show colorful badges.
3.  **Specs Grid:**
    * **Nature:** Randomly assigned (e.g., "Adamant").
    * **Characteristic:** Randomly assigned (e.g., "Strong willed").
    * **Base XP:** Use as the "Weight" or "Power Level" of the card.

> **Interviewer Tip:** If they ask why you didn't fetch every single Characteristic from the API, tell them: *"I optimized for performance by reducing network requests. Since characteristics are flavor text, I used a local mapping to ensure the UI remains snappy."*

