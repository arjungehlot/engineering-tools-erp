# Engineering Tools ERP (demo app)

Needs Node.js (LTS version) from nodejs.org.

1. Unzip, then in VS Code: File > Open Folder > `engineering-tools-erp`
2. Terminal > New Terminal, then:

```
npm install
npm run web
```

`npm run web` opens the app in the browser. For a phone, run `npx expo start` and scan the QR code with the Expo Go app.

| File | What it holds |
| --- | --- |
| `App.jsx` | Role login, home icons, open screen |
| `screens/` | One file per screen |
| `components/` | Buttons, tiles, stepper, ringing alert |
| `store.jsx` | Shared data and all stock, job and order actions |
| `data.js` | Roles, menu and demo data |
| `i18n.jsx` | Hindi and English words |
| `theme.js`, `styles.js` | Colours and styles |

Demo only: scans and photos are simulated, and data resets when the app closes.
