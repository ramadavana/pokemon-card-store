To use pagination for the Pokémon list, you need to use the `limit` and `offset` query parameters on the base [Pokémon endpoint](https://pokeapi.co/api/v2/pokemon/).

### 1. The Query Parameters
* **`limit`**: Defines how many Pokémon to return in a single request (default is **20**).
* **`offset`**: Defines how many Pokémon to skip from the beginning of the list (default is **0**).

### 2. Example URLs
If you want to fetch **10 items per page**, your requests would look like this:

* **Page 1**: `https://pokeapi.co/api/v2/pokemon?limit=10&offset=0`
* **Page 2**: `https://pokeapi.co/api/v2/pokemon?limit=10&offset=10`
* **Page 3**: `https://pokeapi.co/api/v2/pokemon?limit=10&offset=20`

---

### 3. Handling the API Response
The API returns an object that makes navigating pages very easy. When you call the endpoint, look for these three fields:

| Field | Description |
| :--- | :--- |
| **`count`** | The total number of Pokémon available (useful for calculating total pages). |
| **`next`** | The full URL for the next page of results (null if you're on the last page). |
| **`previous`** | The full URL for the previous page of results (null if you're on page 1). |

### 4. Fast Implementation Logic (Pseudo-code)
Since you are on a tight 2-hour deadline, use the `next` and `previous` links directly to save time on math:

```javascript
// 1. Initial State
const [url, setUrl] = useState("https://pokeapi.co/api/v2/pokemon?limit=20");
const [data, setData] = useState(null);

// 2. Fetch whenever URL changes
useEffect(() => {
  fetch(url).then(res => res.json()).then(setData);
}, [url]);

// 3. Render Buttons
<button onClick={() => setUrl(data.previous)} disabled={!data.previous}>
  Prev
</button>
<button onClick={() => setUrl(data.next)} disabled={!data.next}>
  Next
</button>
```

> **Pro Tip for the Test:** If you want to impress the interviewer, mention that you chose a `limit` of 20 to balance loading speed with user experience, as fetching too many Pokémon details at once can slow down the initial render.