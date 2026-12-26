# Fuel Cost Calculator (`Calculator_Gastos_Combustible`)

A lightweight, mobile-friendly web app built with **Google Apps Script** (`HtmlService`) to calculate trip fuel costs, tolls, and per-person splits. Designed around E95 petrol pricing in Portugal and Europe, with manual price entry and a placeholder hook for future public API integration.

> **Note:** The current user interface inside `Index.html` is written in Spanish.

---

## Features

- **Flexible input handling:** Accepts both comma (`,`) and dot (`.`) decimal separators via `inputmode="decimal"`, optimised for mobile keyboards.
- **Complete trip breakdown:** Estimates total litres consumed, fuel cost, optional tolls, total trip cost, number of people splitting, and cost per person.
- **Solo mode by default:** The *"Voy solo"* checkbox starts ticked (`checked`) with the passengers field locked (`disabled`) at `0`, avoiding accidental miscalculations.
- **Localised currency formatting:** Displays all monetary results in euros (`EUR`) using `Intl.NumberFormat('pt-PT')`.
- **Client-side validation:** Rejects empty, non-numeric, zero, or negative inputs where invalid and shows clear inline error messages.
- **Future API hook:** Includes an `obtenerPrecioE95()` stub in `code.gs` ready to connect to a verified Portugal E95 petrol price API without rewriting the interface.

---

## Calculation Formula

$$\text{Cost per person} = \frac{\left(\frac{\text{distance} \times \text{consumption}}{100} \times \text{price per litre}\right) + \text{tolls}}{1 + \text{passengers}}$$

### Quick Verification Example

| Input / Output | Value |
| :--- | :--- |
| Petrol price (E95) | `1.70 €/L` |
| Fuel consumption | `6.5 L/100 km` |
| Distance | `200 km` |
| Tolls | `12.50 €` |
| Additional passengers | `2` (3 people total) |
| **Estimated litres** | **13.00 L** |
| **Fuel cost** | **22.10 €** |
| **Total trip cost** | **34.60 €** |
| **Cost per person** | **11.53 €** |

---

## Tech Stack

- **Backend / Hosting:** Google Apps Script (`HtmlService` via `doGet()`)
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Formatting:** Browser `Intl.NumberFormat` API (`pt-PT`, `EUR`)

---

## Project Structure

```text
Calculator_Gastos_Combustible/
├── code.gs       # Apps Script entry point (doGet) and future API stub (obtenerPrecioE95)
├── Index.html    # UI layout, styling, input validation, and calculation logic
└── README.md     # Project documentation
```

---

## Setup & Deployment (Google Apps Script)

1. Open [Google Apps Script](https://script.google.com/) and create a new project.
2. Replace the default server script with the contents of `code.gs` and save.
3. Click **`+`** next to **Files** → **HTML**, name it exactly **`Index`** (case-sensitive, without `.html`), paste the contents of `Index.html`, and save.
4. Click **Deploy** → **New deployment** → select **Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Only myself` (personal use) or `Anyone` (to share the link with passengers)
5. Authorise the script when prompted and open the generated `/exec` URL.

> **Updating an existing deployment:** Saving edits in the Apps Script editor does not update the live `/exec` link automatically. Go to **Deploy** → **Manage deployments**, edit the active deployment, choose **New version**, and save.

---

## Customising Default Values

All initial values live inside the `<input>` tags in `Index.html`:

- Use `value="..."` to pre-fill numbers (unlike `placeholder`, which is visual only).
- Keep `checked` on `#voySolo` and `disabled` on `#acompanantes` so the solo-mode state starts synchronised before any `onchange` event fires.

```html
<input id="precio" type="text" inputmode="decimal" value="1,72" placeholder="Ej: 1,72">
<input id="voySolo" type="checkbox" checked onchange="alternarSolo()">
<input id="acompanantes" type="number" min="0" step="1" value="0" disabled>
```

---

## Roadmap

- [ ] Integrate a verified public API endpoint for Portugal E95 simple petrol prices inside `obtenerPrecioE95()`.
- [ ] Persist the latest price and consumption values in the browser using `localStorage`.
- [ ] Optional Google Sheets integration to log trip history.
- [ ] Add an optional round-trip (*ida y vuelta*) distance toggle.

---

## Live Demo

- **Web App URL:** `<YOUR_WEB_APP_EXEC_URL>` *(replace after deploying, or remove if kept private)*

---

## Licence

No licence has been selected yet. Add a `LICENSE` file (for example, MIT) if you plan to allow others to reuse or modify this code.