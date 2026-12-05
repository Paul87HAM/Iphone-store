# Apex Mobile

A front-end website for Apex Mobile, "Cape Town's iPhone specialists", at 42 Long Street, Cape Town (021 555 0190). Built with React 18, Vite 5, GSAP + ScrollTrigger and Three.js, adapted from the Hartley Coffee House site and sharing its architecture.

All data is mock data. Prices are in South African rand and include VAT. Ordering, trade-ins, model requests and payment are simulated; nothing is sent anywhere.

## Run

Double-click `start.cmd` (uses the bundled Node in `.node\` if Node isn't installed, serves on http://localhost:5178), or:

```
npm install
npm run dev -- --port 5178
npm run build
```

`vite.config.js` uses `base: './'`, so the built `dist/` folder works from any sub-path.

## What's in it

- **Hero**: "The iPhone you want. Priced right." with a procedural 3D iPhone (`src/three/PhoneScene.js`): an extruded, bevelled titanium body, a glass front with a lit wallpaper and the Dynamic Island, side buttons and Camera Control, and a raised camera plateau with three lenses, flash and LiDAR. It tilts toward the cursor, the lamp light follows the pointer across the titanium, you can drag to turn it and click (or tap) to flip it over. Touch screens get a slow automatic sway; the turn buttons under the hero work by keyboard. Without WebGL an SVG drawing (`PhoneArt`) follows the same poses.
- **Scroll story**: the phone moves between sections: *Why Apex* (12-month warranty, battery health of 85% or more, 7-day returns, nationwide delivery), *Camera* (the phone turns to show its lenses), *Certified pre-owned* (the 52-point check and the two grades) and *Visit / delivery*.
- **Shop**: 10 iPhone models and 5 accessories with filters (All, iPhone 16 series, iPhone 15 series, iPhone 14 & older, Pre-owned, Accessories), plus a "Can't find your model?" card that opens a request form (model, storage, colour, condition, contact; simulated submit with a reference number).
- **Configure** modal: storage with price differences, colour swatches, condition (New / Pre-owned Grade A / Grade B) for models sold pre-owned, accessory options, the Apex Care+ extended warranty, an **Other** option for a typed request ("a colour not listed", "need it by Friday", "eSIM only"), quantity and a live price. The request is required once Other is selected and is kept with the cart line, in the checkout summary and on the confirmation.
- **Trade-in estimator**: model (with an **Other** option and text field), storage and a condition slider give an estimated credit in rand, which can be added to the cart as a credit line.
- **Cart and checkout**: courier delivery (R 99, free over R 10 000, with address fields) or free collection in store; card, EFT, Instant EFT or Pay in 4 (all simulated); validation, an order summary with trade-in credit and delivery, and a confirmation with an order number. The cart is kept in `localStorage` and cleared after the order.
- The 3D phone is hidden completely over the shop and the trade-in estimator so it never covers a button. `prefers-reduced-motion` is respected, dialogs return focus, and Escape closes them.

## Structure

```
src/
  components/   Nav, Footer, Drawer, Modal, QuantitySelector, Stage3D, Loader, Curtain, SplitText, Bits, Art (PhoneArt + icons)
  context/      OrderContext (cart)
  hooks/        useScrollStory (scroll engine), useMagnetic, useMedia
  three/        BaseScene (renderer, lights, cursor lamp, pointer tilt, drag, tap) + PhoneScene, environment
  pages/store/  Store, Hero, Story (Why, Camera, Pre-owned, Visit), Shop, Configure, RequestModel, TradeIn, OrderDrawer
  data/         store.js (catalogue, prices, trade-in values), credits.js
  lib/          navigation, stage (shared 3D pose), format
  styles/       base, layout, sections, commerce, apex
```

## Photo credits

All photographs are from Wikimedia Commons under free licences, resized for the web. Credits are also listed in the site footer. If a product photo fails to load, the card shows a drawn phone instead.

| File | Title | Author | Licence |
| ---- | ----- | ------ | ------- |
| iphone-16-pro-max.jpg | [Back of iPhone 16 Pro Max Gold model](https://commons.wikimedia.org/wiki/File:Back_of_iPhone_16_Pro_Max_Gold_model.jpg) | Kyu3a | CC BY-SA 4.0 |
| iphone-16-pro.jpg | [Back of iPhone 16 Pro - 1](https://commons.wikimedia.org/wiki/File:Back_of_iPhone_16_Pro_-_1.jpg) | Kyu3a | CC BY-SA 4.0 |
| iphone-16-plus.jpg | [Back view of iPhone 16 Plus Teal](https://commons.wikimedia.org/wiki/File:Back_view_of_iPhone_16_Plus_Teal.jpg) | メイド理世 | CC BY-SA 4.0 |
| iphone-16.jpg | [Back view of iPhone 16 Ultramarine](https://commons.wikimedia.org/wiki/File:Back_view_of_iPhone_16_Ultramarine.jpg) | メイド理世 | CC BY-SA 4.0 |
| iphone-15-pro-max.jpg | [Back view of iPhone 15 Pro Max Natural Titanium](https://commons.wikimedia.org/wiki/File:Back_view_of_iPhone_15_Pro_Max_Natural_Titanium.jpg) | メイド理世 | CC BY-SA 4.0 |
| iphone-15-pro.jpg | [Back view of iPhone 15 Pro Natural titanium](https://commons.wikimedia.org/wiki/File:Back_view_of_iPhone_15_Pro_Natural_titanium.jpg) | メイド理世 | CC BY-SA 4.0 |
| iphone-15.jpg | [Back view of iPhone 15 Blue](https://commons.wikimedia.org/wiki/File:Back_view_of_iPhone_15_Blue.jpg) | メイド理世 | CC BY-SA 4.0 |
| iphone-14.jpg | [Back view of iPhone 14 Blue](https://commons.wikimedia.org/wiki/File:Back_view_of_iPhone_14_Blue.jpg) | メイド理世 | CC BY-SA 4.0 |
| iphone-13.jpg | [iPhone 13 camera lens group](https://commons.wikimedia.org/wiki/File:IPhone_13_camera_lens_group.jpg) | 人工知能 | CC BY-SA 4.0 |
| iphone-se.jpg | [iPhone SE 3 Starlight back, 27 May 2024](https://commons.wikimedia.org/wiki/File:IPhone_SE_3_Starlight_back,_27_May_2024.jpg) | メイド理世 | CC BY-SA 4.0 |
| acc-magsafe.jpg | [MagSafe and USB-C Cable Charger for iPhone](https://commons.wikimedia.org/wiki/File:MagSafe_and_USB-C_Cable_Charger_for_iPhone.jpg) | James Tamim | CC BY-SA 4.0 |
| acc-adapter.jpg | [Apple 5W USB Power Adapter](https://commons.wikimedia.org/wiki/File:Apple_5W_USB_Power_Adapter_(4937).jpg) (similar product) | Gregory Varnum | CC BY-SA 4.0 |
| acc-cable.jpg | [Black charging cable type USB-C plugs 05](https://commons.wikimedia.org/wiki/File:Black_charging_cable_type_USB-C_plugs_05.jpg) | Chenspec | CC BY-SA 4.0 |
| acc-case.jpg | [iPhone 16 Pro Max in a Glossy Clear Case](https://commons.wikimedia.org/wiki/File:IPhone_16_Pro_Max_in_a_Glossy_Clear_Case.jpg) | Woofstarcat | CC BY-SA 4.0 |
| acc-glass.jpg | [iPhone with Matte Screen Protector vs. Plain iPod](https://commons.wikimedia.org/wiki/File:IPhone_with_Matte_Screen_Protector_vs._Plain_iPod.jpg) | Lucas Mathis | CC BY-SA 2.0 |
| store-street.jpg | [Long Street, Cape Town](https://commons.wikimedia.org/wiki/File:Long_Street,_Cape_Town_(32685923425).jpg) | yeowatzup | CC BY 2.0 |
| store-display.jpg | [iPhone 15 Pro and Pro Max in Apple Store - 1](https://commons.wikimedia.org/wiki/File:IPhone_15_Pro_and_Pro_Max_in_Apple_Store_-_1.jpg) | Kyu3 | CC BY-SA 4.0 |
| story-cameras.jpg | [iPhone 14 Pro cameras](https://commons.wikimedia.org/wiki/File:IPhone_14_Pro_cameras.jpg) | DavidMCEddy | CC BY-SA 4.0 |
| story-inside.jpg | [iPhone disassembled](https://commons.wikimedia.org/wiki/File:IPhone_disassembled.jpg) | Yutaka Tsutano | CC BY 2.0 |
| story-box.jpg | [iPhone 16 packaging (2025-12-01)](https://commons.wikimedia.org/wiki/File:IPhone_16_packaging_(2025-12-01).jpg) | Olgierd Rudak | CC0 |

The 3D phone is modelled in code; no 3D assets are downloaded. iPhone is a trademark of Apple Inc.; Apex Mobile is fictional.
