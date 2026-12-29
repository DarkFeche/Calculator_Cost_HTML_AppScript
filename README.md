# Expenses Calculators (`Calculator_Gastos_Combustible`)

A lightweight, responsive **Single-Page Application (SPA)** built with **Google Apps Script** (`HtmlService` templates) to estimate **fuel trip costs** and **electricity consumption costs**. Designed for quick mobile use with automatic light/dark mode, `pt-PT` euro formatting, and a modular five-file architecture.

> **Note:** The current user interface inside `Index.html` and `Electricidad.html` is written in Spanish.

---

## Features

### Shared UI & Architecture
- **Instant SPA navigation:** Segmented pill-style tabs switch between the Fuel and Electricity calculators without reloading the page.
- **Modular Apps Script setup:** Uses `HtmlService.createTemplateFromFile()` and a server-side `include()` helper to separate layout, styling, views, and logic.
- **Modern responsive design:** CSS custom properties, automatic light/dark theme (`prefers-color-scheme`), tabular numerals for clean column alignment, and mobile-friendly input spacing.
- **Flexible decimal input:** Accepts both comma (`,`) and dot (`.`) decimal separators via `type="text"` and `inputmode="decimal"`.
- **Localised currency formatting:** Displays all monetary values in euros (`EUR`, 2 decimal places) using `Intl.NumberFormat('pt-PT')`.
- **Client-side validation:** Rejects empty, non-numeric, zero, negative, or out-of-range inputs with inline error messages.

### Fuel Cost Calculator
- **Default E95 petrol price:** Pre-filled at `1,90 €/L` (manual entry, with an `obtenerPrecioE95()` stub in `Code.gs` reserved for future Portugal API integration).
- **Complete trip breakdown:** Estimates litres consumed, fuel cost, optional tolls, total trip cost, number of people splitting, and cost per person.
- **Solo mode by default:** The *"Voy solo"* checkbox starts ticked (`checked`) with the passengers field disabled at `0`.

### Electricity Cost Calculator
- **Default tariff and usage:** Pre-filled at `0,1599 €/kWh` and `6 h/day` over a fixed `30-day` month.
- **Dual power unit toggle (`W` / `kW`):** Switches calculation mode seamlessly without altering the entered number.
- **Live hourly energy readout:** Automatically computes and displays `kWh/h` as you type.
- **Precision without rounding drift:** Keeps the exact hourly cost in memory before multiplying by `12`, `24`, and `hours/day × 30`, then rounds displayed values to 2 decimal places.
- **Cost & energy breakdown:** Outputs hourly cost, 12-hour cost, 24-hour cost, monthly energy (`kWh`), and monthly cost.

---

## Calculation Formulas

### Fuel Cost
$$\text{Cost per person} = \frac{\left(\frac{\text{distance} \times \text{consumption}}{100} \times \text{price per litre}\right) + \text{tolls}}{1 + \text{passengers}}$$

### Electricity Cost
$$\text{kWh/h} = \begin{cases} \frac{\text{nominal power (W)}}{1000} & \text{if unit is W} \\ \text{nominal power (kW)} & \text{if unit is kW} \end{cases}$$

$$\text{Monthly cost} = \left(\text{kWh/h} \times \text{price per kWh}\right) \times \text{hours per day} \times 30$$

### Quick Verification Examples

**Fuel**

| Input / Output | Value |
| :--- | :--- |
| Petrol price (E95) | `1.90 €/L` |
| Fuel consumption | `6.5 L/100 km` |
| Distance | `200 km` |
| Tolls | `12.50 €` |
| Additional passengers | `2` (3 people total) |
| **Estimated litres** | **13.00 L** |
| **Fuel cost** | **24.70 €** |
| **Total trip cost** | **37.20 €** |
| **Cost per person** | **12.40 €** |

**Electricity**

| Input / Output | Value |
| :--- | :--- |
| Electricity price | `0.1599 €/kWh` |
| Nominal power | `1500 W` (or `1.5 kW`) |
| Daily usage | `6 h/day` (30-day month) |
| **Automatic consumption** | **1.50 kWh/h** |
| **Cost per hour** | **0.24 €** *(exact: `0.23985 €`)* |
| **Cost for 12 hours** | **2.88 €** |
| **Cost for 24 hours** | **5.76 €** |
| **Monthly energy** | **270.00 kWh** |
| **Monthly cost** | **43.17 €** |

---

## Tech Stack

- **Backend / Hosting:** Google Apps Script (`HtmlService` templated HTML via `doGet()` and `include()`)
- **Frontend:** HTML5, CSS3 (Custom Properties, Grid, Flexbox, `prefers-color-scheme`), Vanilla JavaScript
- **Formatting:** Browser `Intl.NumberFormat` API (`pt-PT`, `EUR`)

---

## Project Structure

```text
Calculator_Gastos_Combustible/
├── Code.gs            # Apps Script entry point (doGet), include() helper, and E95 API stub
├── Stylesheet.html    # Global styles, light/dark theme variables, tabs, and metric cards
├── Index.html         # SPA shell, tab bar, and Fuel Cost Calculator view
├── Electricidad.html  # Electricity Cost Calculator view fragment
├── JavaScript.html    # Tab switching, validation, live kWh/h calculation, and formulas
└── README.md          # Project documentation
```

---

## Setup & Deployment (Google Apps Script)

1. Open [Google Apps Script](https://script.google.com/) and create or open your project.
2. Replace the server script with `Code.gs` and save.
3. Add four HTML files inside the editor (**`+`** next to **Files** → **HTML**, case-sensitive, without `.html`):
   - `Index` (paste `Index.html`)
   - `Stylesheet` (paste `Stylesheet.html`)
   - `Electricidad` (paste `Electricidad.html`)
   - `JavaScript` (paste `JavaScript.html`)
4. Save all files (`Ctrl + S`).
5. Click **Deploy** → **New deployment** → **Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Only myself` (personal use) or `Anyone` (to share the link)
6. Authorise the script if prompted and open the generated `/exec` URL.

> **Updating an existing deployment:** Go to **Deploy** → **Manage deployments**, click the pencil icon on the active deployment, select **New version**, and deploy. This keeps your existing `/exec` URL (and any shortened link pointing to it) intact.

---

## Customising Default Values

Initial values are controlled via `value="..."` attributes inside `Index.html` and `Electricidad.html` (unlike `placeholder`, which is visual only):

```html
<!-- Index.html -->
<input id="precio" class="has-suffix" type="text" value="1,90" inputmode="decimal" placeholder="Ej: 1,72">
<input id="voySolo" type="checkbox" checked onchange="alternarSolo()">
<input id="acompanantes" type="number" min="0" step="1" value="0" disabled>

<!-- Electricidad.html -->
<input id="precioKwh" class="has-suffix" type="text" inputmode="decimal" value="0,1599" placeholder="Ej: 0,1599">
<input id="horasDia" class="has-suffix" type="text" inputmode="decimal" value="6" placeholder="Ej: 6">
```

---

## Roadmap

- [ ] Integrate a verified public API endpoint for Portugal E95 simple petrol prices inside `obtenerPrecioE95()`.
- [ ] Persist the latest prices and consumption values in the browser using `localStorage`.
- [ ] Optional Google Sheets integration to log trip and appliance calculations.
- [ ] Add an optional round-trip (*ida y vuelta*) distance toggle for fuel estimates.
- [ ] Add a manual Light/Dark theme toggle overriding the system preference.

---

## Live Demo

- **Web App URL:** `<YOUR_EXEC_OR_SHORT_URL>` *(replace with your `/exec` or shortened link, or remove if private)*

---

## Licence

No licence has been selected yet. Add a `LICENSE` file (for example, MIT) if you plan to allow others to reuse or modify this code.