# copilot-quick-link

# Adaptive Link Card ACE (SPFx)

A responsive **Adaptive Card Extension (ACE)** that displays an **icon and title on the top left**, with **Primary Text below**. Fully configurable via the Property Pane with **title**, **description**, **icon URL**, and **card size**. Supports **dynamic link behavior** based on device type (desktop vs. mobile).

![Card View](src/adaptiveCardExtensions/copilotpoc/assets/Card.png)

---

## ✨ Features

- **Responsive ACE design** — Works seamlessly across desktop and mobile.
- **Header layout** — Icon and title on the top-left.
- **Primary Text** — Displayed below the header.
- **Dynamic link behavior** — Adjusts navigation based on device type.
- **Fully configurable** — Title, description, icon URL, and card size.
- **Theme-aware** — Adapts to SharePoint light/dark themes.

---

## 🧰 Tech Stack

- **SharePoint Framework (SPFx):** `1.21.x`
- **Adaptive Card Extensions Base**: `@microsoft/sp-adaptive-card-extension-base`
- **TypeScript:** `~5.3`
- **Fluent UI** for styling

Example dependencies:
```json
{
  "dependencies": {
    "@microsoft/sp-core-library": "1.21.1",
    "@microsoft/sp-property-pane": "1.21.1",
    "@microsoft/sp-adaptive-card-extension-base": "1.21.1",
    "tslib": "2.3.1"
  },
  "devDependencies": {
    "@microsoft/sp-build-web": "1.21.1",
    "@microsoft/eslint-config-spfx": "1.21.1",
    "@microsoft/eslint-plugin-spfx": "1.21.1",
    "@rushstack/eslint-config": "4.0.1",
    "@types/webpack-env": "~1.15.2",
    "ajv": "^6.12.5",
    "eslint": "8.57.1",
    "gulp": "4.0.2",
    "typescript": "~5.3.3"
  }
}
```

---

## ✅ Prerequisites

- Node.js **18.x LTS** recommended for SPFx `1.21.x`
- Gulp CLI installed globally
- Office 365 tenant with App Catalog

---

## ⚙️ Property Pane Configuration

- `title` — Card title
- `description` — Primary text below the header
- `iconUrl` — URL for the top-left icon
- `cardSize` — `Medium` or `Large`
- `dynamicLinkBehavior` — Adjusts navigation based on device type

**Example (properties JSON)**
```json
{
  "title": "Adaptive Link",
  "description": "Quick access to resources",
  "iconUrl": "https://contoso.com/icon.png",
  "cardSize": "Large",
  "dynamicLinkBehavior": true
}
```

---

## 🖼️ Screenshots

### Card View
![Card View](src/adaptiveCardExtensions/copilotpoc/assets/Card.png)

### Properties Panel
![Properties Panel](src/adaptiveCardExtensions/copilotpoc/assets/Properties_panel.png)

---

## 🚀 Getting Started

```bash
npm install
gulp trust-dev-cert
gulp serve
```

Open local or SharePoint workbench to test.

---

## 🏗️ Build & Deploy

```bash
gulp bundle --ship
gulp package-solution --ship
```

Upload `.sppkg` to App Catalog and deploy.

---

## 🧪 Troubleshooting

- **Dynamic link not working** — Verify device detection logic and ensure correct URLs for mobile/desktop.
- **Icons not rendering** — Check `iconUrl` and ensure HTTPS.
- **Theme issues** — Validate CSS variables and semantic slots.
- **Node version errors** — Use Node 18 LTS for SPFx 1.21.x.

---

## 📄 License

MIT License
-marketplace-overview)
- [Microsoft 365 Patterns and Practices](https://aka.ms/m365pnp) - Guidance, tooling, samples and open-source controls for your Microsoft 365 development
