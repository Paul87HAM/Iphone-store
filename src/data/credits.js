// Every photograph on the site comes from Wikimedia Commons under a free licence.
// CC BY / CC BY-SA require attribution: these entries are shown in the footer and the README.
const C = (file, title, artist, license, page) => ({ file, title, artist, license, page });
const W = 'https://commons.wikimedia.org/wiki/File:';

export const CREDITS = [
  C('iphone-16-pro-max.jpg', 'Back of iPhone 16 Pro Max Gold model', 'Kyu3a', 'CC BY-SA 4.0', `${W}Back_of_iPhone_16_Pro_Max_Gold_model.jpg`),
  C('iphone-16-pro.jpg', 'Back of iPhone 16 Pro - 1', 'Kyu3a', 'CC BY-SA 4.0', `${W}Back_of_iPhone_16_Pro_-_1.jpg`),
  C('iphone-16-plus.jpg', 'Back view of iPhone 16 Plus Teal', 'メイド理世', 'CC BY-SA 4.0', `${W}Back_view_of_iPhone_16_Plus_Teal.jpg`),
  C('iphone-16.jpg', 'Back view of iPhone 16 Ultramarine', 'メイド理世', 'CC BY-SA 4.0', `${W}Back_view_of_iPhone_16_Ultramarine.jpg`),
  C('iphone-15-pro-max.jpg', 'Back view of iPhone 15 Pro Max Natural Titanium', 'メイド理世', 'CC BY-SA 4.0', `${W}Back_view_of_iPhone_15_Pro_Max_Natural_Titanium.jpg`),
  C('iphone-15-pro.jpg', 'Back view of iPhone 15 Pro Natural titanium', 'メイド理世', 'CC BY-SA 4.0', `${W}Back_view_of_iPhone_15_Pro_Natural_titanium.jpg`),
  C('iphone-15.jpg', 'Back view of iPhone 15 Blue', 'メイド理世', 'CC BY-SA 4.0', `${W}Back_view_of_iPhone_15_Blue.jpg`),
  C('iphone-14.jpg', 'Back view of iPhone 14 Blue', 'メイド理世', 'CC BY-SA 4.0', `${W}Back_view_of_iPhone_14_Blue.jpg`),
  C('iphone-13.jpg', 'iPhone 13 camera lens group', '人工知能', 'CC BY-SA 4.0', `${W}IPhone_13_camera_lens_group.jpg`),
  C('iphone-se.jpg', 'iPhone SE 3 Starlight back, 27 May 2024', 'メイド理世', 'CC BY-SA 4.0', `${W}IPhone_SE_3_Starlight_back,_27_May_2024.jpg`),
  C('acc-magsafe.jpg', 'MagSafe and USB-C Cable Charger for iPhone', 'James Tamim', 'CC BY-SA 4.0', `${W}MagSafe_and_USB-C_Cable_Charger_for_iPhone.jpg`),
  C('acc-adapter.jpg', 'Apple 5W USB Power Adapter (similar product)', 'Gregory Varnum', 'CC BY-SA 4.0', `${W}Apple_5W_USB_Power_Adapter_(4937).jpg`),
  C('acc-cable.jpg', 'Black charging cable type USB-C plugs 05', 'Chenspec', 'CC BY-SA 4.0', `${W}Black_charging_cable_type_USB-C_plugs_05.jpg`),
  C('acc-case.jpg', 'iPhone 16 Pro Max in a Glossy Clear Case', 'Woofstarcat', 'CC BY-SA 4.0', `${W}IPhone_16_Pro_Max_in_a_Glossy_Clear_Case.jpg`),
  C('acc-glass.jpg', 'iPhone with Matte Screen Protector vs. Plain iPod', 'Lucas Mathis', 'CC BY-SA 2.0', `${W}IPhone_with_Matte_Screen_Protector_vs._Plain_iPod.jpg`),
  C('store-street.jpg', 'Long Street, Cape Town', 'yeowatzup', 'CC BY 2.0', `${W}Long_Street,_Cape_Town_(32685923425).jpg`),
  C('store-display.jpg', 'iPhone 15 Pro and Pro Max in Apple Store - 1', 'Kyu3', 'CC BY-SA 4.0', `${W}IPhone_15_Pro_and_Pro_Max_in_Apple_Store_-_1.jpg`),
  C('story-cameras.jpg', 'iPhone 14 Pro cameras', 'DavidMCEddy', 'CC BY-SA 4.0', `${W}IPhone_14_Pro_cameras.jpg`),
  C('story-inside.jpg', 'iPhone disassembled', 'Yutaka Tsutano', 'CC BY 2.0', `${W}IPhone_disassembled.jpg`),
  C('story-box.jpg', 'iPhone 16 packaging (2025-12-01)', 'Olgierd Rudak', 'CC0', `${W}IPhone_16_packaging_(2025-12-01).jpg`),
];
