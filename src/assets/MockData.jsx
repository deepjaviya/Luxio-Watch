import React from 'react'

// ------------------Product Image----------------------

import men_watch_1 from "./images/mens-watches/Men-Watch-1.png";
import men_watch_2 from "./images/mens-watches/Men-Watch-2.png";
import men_watch_3 from "./images/mens-watches/Men-Watch-3.png";
import men_watch_4 from "./images/mens-watches/Men-Watch-4.png";
import men_watch_5 from "./images/mens-watches/Men-Watch-5.png";
import men_watch_6 from "./images/mens-watches/Men-Watch-6.png";
import men_watch_7 from "./images/mens-watches/Men-Watch-7.png";
import men_watch_8 from "./images/mens-watches/Men-Watch-8.png";
import men_watch_9 from "./images/mens-watches/Men-Watch-9.png";
import men_watch_10 from "./images/mens-watches/Men-Watch-10.png";
import men_watch_11 from "./images/mens-watches/Men-Watch-11.png";
import men_watch_12 from "./images/mens-watches/Men-Watch-12.png";
import men_watch_13 from "./images/mens-watches/Men-Watch-13.png";
import men_watch_14 from "./images/mens-watches/Men-Watch-14.png";
import men_watch_15 from "./images/mens-watches/Men-Watch-15.png";
import men_watch_16 from "./images/mens-watches/Men-Watch-16.png";
import men_watch_17 from "./images/mens-watches/Men-Watch-17.png";
import men_watch_18 from "./images/mens-watches/Men-Watch-18.png";
import men_watch_19 from "./images/mens-watches/Men-Watch-19.png";
import men_watch_20 from "./images/mens-watches/Men-Watch-20.png";
import men_watch_21 from "./images/mens-watches/Men-Watch-21.png";
import men_watch_22 from "./images/mens-watches/Men-Watch-22.png";
import men_watch_23 from "./images/mens-watches/Men-Watch-23.png";
import men_watch_24 from "./images/mens-watches/Men-Watch-24.png";
import men_watch_25 from "./images/mens-watches/Men-Watch-25.png";



import women_watch_1 from "./images/womens-watches/Women-Watch-1.png";
import women_watch_2 from "./images/womens-watches/Women-Watch-2.png";
import women_watch_3 from "./images/womens-watches/Women-Watch-3.png";
import women_watch_4 from "./images/womens-watches/Women-Watch-4.png";
import women_watch_5 from "./images/womens-watches/Women-Watch-5.png";
import women_watch_6 from "./images/womens-watches/Women-Watch-6.png";
import women_watch_7 from "./images/womens-watches/Women-Watch-7.png";
import women_watch_8 from "./images/womens-watches/Women-Watch-8.png";
import women_watch_9 from "./images/womens-watches/Women-Watch-9.png";
import women_watch_10 from "./images/womens-watches/Women-Watch-10.png";
import women_watch_11 from "./images/womens-watches/Women-Watch-11.png";
import women_watch_12 from "./images/womens-watches/Women-Watch-12.png";
import women_watch_13 from "./images/womens-watches/Women-Watch-13.png";
import women_watch_14 from "./images/womens-watches/Women-Watch-14.png";
import women_watch_15 from "./images/womens-watches/Women-Watch-15.png";
import women_watch_16 from "./images/womens-watches/Women-Watch-16.png";
import women_watch_17 from "./images/womens-watches/Women-Watch-17.png";
import women_watch_18 from "./images/womens-watches/Women-Watch-18.png";
import women_watch_19 from "./images/womens-watches/Women-Watch-19.png";
import women_watch_20 from "./images/womens-watches/Women-Watch-20.png";
import women_watch_21 from "./images/womens-watches/Women-Watch-21.png";
import women_watch_22 from "./images/womens-watches/Women-Watch-22.png";
import women_watch_23 from "./images/womens-watches/Women-Watch-23.png";
import women_watch_24 from "./images/womens-watches/Women-Watch-24.png";
import women_watch_25 from "./images/womens-watches/Women-Watch-25.png";







// ------------------Blog Image----------------------

import image_8 from "../assets/images/blog-image/blog-image-1.jpg";
import image_9 from "../assets/images/blog-image/blog-image-2.jpg";
import image_10 from "../assets/images/blog-image/blog-image-3.jpg";



export const mockData = {

  menWatches: [

    {
      id: 1,
      image: men_watch_1,
      name: "Titan Wearables",
      brand: "Titan Wearables",
      description: "The Crest 90197AP03 is a stylish men's silicone watch featuring a bold multicolour dial, a durable silicone strap, and a precision-crafted case measuring 47.2 x 47.2 x 10.6 mm, designed for both comfort and a modern sporty look.",
      price: 5995,
      category: "men",
      specs: [
        { label: "Case Size", value: "47mm" },
        { label: "Dial", value: "Multicolour" },
        { label: "Strap", value: "Silicone" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 2,
      image: men_watch_2,
      name: "Tommy Hilfiger",
      brand: "Tommy Hilfiger",
      description:
        "The Clark TH1792083 by Tommy Hilfiger is a contemporary men’s watch with a 46 mm vibrant blue dial, a comfortable silicone strap, and precision timekeeping, making it the perfect blend of style and performance.",
      price: 11475,
      category: "men",
      specs: [
        { label: "Case Size", value: "46 mm" },
        { label: "Dial", value: "Blue" },
        { label: "Strap", value: "Silicone" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 3,
      image: men_watch_3,
      name: "Emporio Armani",
      brand: "Emporio Armani",
      description:
        "43 mm case and black leather strap, the AR60008 analog watch blends classic style with modern elegance. Its minimal design makes it perfect for both formal and casual looks. Built with precision, it offers lasting quality and sophistication.",
      price: 33495,
      category: "men",
      specs: [
        { label: "Case Size", value: "43 mm" },
        { label: "Dial", value: "Black" },
        { label: "Strap", value: "Leather" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 4,
      image: men_watch_4,
      name: "Fossil Fenmore",
      brand: "Fossil Fenmore",
      description:
        "44 mm case and striking blue dial, the BQ2401N stainless steel analog watch combines bold design with refined elegance. Its durable build and polished finish make it suitable for any occasion. Designed for precision, it offers a perfect balance of style and performance.",
      price: 10146,
      category: "men",
      specs: [
        { label: "Case Size", value: "44 mm" },
        { label: "Dial", value: "Blue" },
        { label: "Strap", value: "Stainless Steel" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 5,
      image: men_watch_5,
      name: "Titan",
      brand: "Titan",
      description:
        "Blue dial and stainless steel body, this Regalia Opulent III watch blends premium design with modern style. Its bold and elegant finish makes it perfect for formal and casual occasions. Built for precision, it reflects Titan’s craftsmanship.",
      price: 7708,
      category: "men",
      specs: [
        { label: "Case Size", value: "42 mm" },
        { label: "Dial", value: "Blue" },
        { label: "Strap", value: "Stainless Steel" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 6,
      image: men_watch_6,
      name: "Citizen",
      brand: "Citizen",
      description:
        "Featuring a 44 mm case and a striking blue dial, the CA4505-80L stainless steel watch combines durability with sophistication. Its bold design and precision movement make it a reliable choice. Perfect for men who value both style and performance.",
      price: 31900,
      category: "men",
      specs: [
        { label: "Case Size", value: "44 mm" },
        { label: "Dial", value: "Blue" },
        { label: "Strap", value: "Stainless Steel" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 7,
      image: men_watch_7,
      name: "Armani Exchange",
      brand: "Armani Exchange",
      description:
        "44 mm case and black dial, the AX2533I quartz watch with silicone strap delivers a modern sporty look. Its durable build ensures comfort and long-lasting wear. A great pick for men who prefer bold yet stylish designs.",
      price: 7995,
      category: "men",
      specs: [
        { label: "Case Size", value: "44 mm" },
        { label: "Dial", value: "Black" },
        { label: "Strap", value: "Silicone" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 8,
      image: men_watch_8,
      name: "Seiko",
      brand: "Seiko",
      description:
        "Seiko watch SSC788P9, a premium timepiece from the Seiko watches for Men & from collection COUTURA. This brand hailing from Japan, this time piece exemplifies the quality found across Seiko watches, featuring Automatic movement and a durable Sapphire Crystal.",
      price: 52000,
      category: "men",
      specs: [
        { label: "Case Size", value: "44 mm" },
        { label: "Dial", value: "Grey" },
        { label: "Strap", value: "Bracelet" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 9,
      image: men_watch_9,
      name: "Titan",
      brand: "Titan",
      description:
        "The Titan Karishma Quartz Analog Watch, Model No. 1805SM02, is a refined and sophisticated timepiece thoughtfully designed for the modern man who values elegance, precision, and versatility in his everyday style.",
      price: 4596,
      category: "men",
      specs: [
        { label: "Case Size", value: "42 mm" },
        { label: "Dial", value: "Black" },
        { label: "Strap", value: "Metal" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 10,
      image: men_watch_10,
      name: "Citizen",
      brand: "Citizen",
      description:
        "Citizen watch NJ0151-88M, a premium timepiece from the Citizen watches for Men & from collection AUTOMATIC TSUYOSA. This brand hailing from Japan, this time piece exemplifies the quality found across Citizen watches, featuring Automatic movement and a durable Sapphire Crystal.",
      price: 38900,
      category: "men",
      specs: [
        { label: "Case Size", value: "42 mm" },
        { label: "Dial", value: "Black" },
        { label: "Strap", value: "Metal" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 11,
      image: men_watch_11,
      name: "Tommy Hilfiger",
      brand: "Tommy Hilfiger",
      description:
        "Tommy Hilfiger watch TH1792056, a premium timepiece from the Tommy Hilfiger watches for Men & from collection JUSTIN. This brand hailing from USA, this time piece exemplifies the quality found across Tommy Hilfiger watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 15999,
      category: "men",
      specs: [
        { label: "Case Size", value: "44 mm" },
        { label: "Dial", value: "Black" },
        { label: "Strap", value: "Silicon" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 12,
      image: men_watch_12,
      name: "Emporio Armani",
      brand: "Emporio Armani",
      description:
        "Emporio Armani watch AR2434, a premium timepiece from the Emporio Armani watches for Men & from collection RENATO. This brand hailing from Italy, this time piece exemplifies the quality found across Emporio Armani watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 26995,
      category: "men",
      specs: [
        { label: "Case Size", value: "43 mm" },
        { label: "Dial", value: "Black" },
        { label: "Strap", value: "Bracelet" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 13,
      image: men_watch_13,
      name: "Fossil",
      brand: "Fossil",
      description:
        "Fossil watch FS4487, a premium timepiece from the Fossil watches for Men & from collection MACHINE. This brand hailing from USA, this time piece exemplifies the quality found across Fossil watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 13495,
      category: "men",
      specs: [
        { label: "Case Size", value: "45 mm" },
        { label: "Dial", value: "Black" },
        { label: "Strap", value: "Silicon" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 14,
      image: men_watch_14,
      name: "Armani Exchange",
      brand: "Armani Exchange",
      description:
        "Armani Exchange watch AX1955, a premium timepiece from the Armani Exchange watches for Men & from collection SPENCER. This brand hailing from Italy, this time piece exemplifies the quality found across Armani Exchange watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 10495,
      category: "men",
      specs: [
        { label: "Case Size", value: "44 mm" },
        { label: "Dial", value: "Black" },
        { label: "Strap", value: " Bracelet" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 15,
      image: men_watch_15,
      name: "Seiko",
      brand: "Seiko",
      description:
        "Seiko watch SSA407J1, a premium timepiece from the Seiko watches for Men & from collection PRESAGE COCKTAIL TIME. This brand hailing from Japan, this time piece exemplifies the quality found across Seiko watches, featuring Automatic movement and a durable Hardlex.",
      price: 39000,
      category: "men",
      specs: [
        { label: "Case Size", value: "40 mm" },
        { label: "Dial", value: "Brown" },
        { label: "Strap", value: "Strap" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 16,
      image: men_watch_16,
      name: "Tommy Hilfiger",
      brand: "Tommy Hilfiger",
      description:
        "Tommy Hilfiger watch TH1792193, a premium timepiece from the Tommy Hilfiger watches for Men & from collection BRUCE. This brand hailing from USA, this time piece exemplifies the quality found across Tommy Hilfiger watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 39000,
      category: "men",
      specs: [
        { label: "Case Size", value: "40 mm" },
        { label: "Dial", value: "Navy" },
        { label: "Strap", value: "Bracelet" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 17,
      image: men_watch_17,
      name: "Citizen",
      brand: "Citizen",
      description:
        "Citizen watch BI5096-53L, a premium timepiece from the Citizen watches for Men & from collection CITIZEN X. This brand hailing from Japan, this time piece exemplifies the quality found across Citizen watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 11900,
      category: "men",
      specs: [
        { label: "Case Size", value: "42 mm" },
        { label: "Dial", value: "Blue" },
        { label: "Strap", value: "Bracelet" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 18,
      image: men_watch_18,
      name: "Titan",
      brand: "Titan",
      description:
        "Titan watch 90148KD01, a premium timepiece from the Titan watches for Men & from collection CERAMIC FUSION. This brand hailing from India, this time piece exemplifies the quality found across Titan watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 19895,
      category: "men",
      specs: [
        { label: "Case Size", value: "42 mm" },
        { label: "Dial", value: "Black" },
        { label: "Strap", value: "Bracelet" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 19,
      image: men_watch_19,
      name: "Fossil",
      brand: "Fossil",
      description:
        "Fossil watch FS4795, a premium timepiece from the Fossil watches for Men & from collection Dean. This brand hailing from USA, this time piece exemplifies the quality found across Fossil watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 11595,
      category: "men",
      specs: [
        { label: "Case Size", value: "45 mm" },
        { label: "Dial", value: "Sliver" },
        { label: "Strap", value: "Bracelet" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 20,
      image: men_watch_20,
      name: "Seiko",
      brand: "Seiko",
      description:
        "Seiko watch SRK048P1, a premium timepiece from the Seiko watches for Men & from collection OTHER. This brand hailing from Japan, this time piece exemplifies the quality found across Seiko watches, featuring Quartz movement and a durable Sapphire Crystal.",
      price: 11595,
      category: "men",
      specs: [
        { label: "Case Size", value: "40 mm" },
        { label: "Dial", value: "White" },
        { label: "Strap", value: "Strap" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 21,
      image: men_watch_21,
      name: "Armani Exchange",
      brand: "Armani Exchange",
      description:
        "Armani Exchange watch AX2444, a premium timepiece from the Armani Exchange watches for Men & from collection HAMPTON. This brand hailing from Italy, this time piece exemplifies the quality found across Armani Exchange watches, featuring Automatic movement and a durable Mineral Glass.",
      price: 15045,
      category: "men",
      specs: [
        { label: "Case Size", value: "46 mm" },
        { label: "Dial", value: "Two tone" },
        { label: "Strap", value: "Bracelet" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 22,
      image: men_watch_22,
      name: "Emporio Armani",
      brand: "Emporio Armani",
      description:
        "Emporio Armani watch AR60053, a premium timepiece from the Emporio Armani watches for Men & from collection Mario. This brand hailing from Italy, this time piece exemplifies the quality found across Emporio Armani watches, featuring Automatic movement and a durable Mineral Glass.",
      price: 15045,
      category: "men",
      specs: [
        { label: "Case Size", value: "43 mm" },
        { label: "Dial", value: "Green" },
        { label: "Strap", value: "Bracelet" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 23,
      image: men_watch_23,
      name: "Tommy Hilfiger",
      brand: "Tommy Hilfiger",
      description:
        "Tommy Hilfiger watch TH1791778, a premium timepiece from the Tommy Hilfiger watches for Men & from collection . This brand hailing from USA, this time piece exemplifies the quality found across Tommy Hilfiger watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 16500,
      category: "men",
      specs: [
        { label: "Case Size", value: "46 mm" },
        { label: "Dial", value: "Blue" },
        { label: "Strap", value: "Buckle" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 24,
      image: men_watch_24,
      name: "Citizen",
      brand: "Citizen",
      description:
        "Citizen watch AN8220-52X, a premium timepiece from the Citizen watches for Men & from collection QUARTZ CHRONOGRAPH. This brand hailing from Japan, this time piece exemplifies the quality found across Citizen watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 16500,
      category: "men",
      specs: [
        { label: "Case Size", value: "42 mm" },
        { label: "Dial", value: "Green" },
        { label: "Strap", value: "Bracelet" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 25,
      image: men_watch_25,
      name: "Seiko",
      brand: "Seiko",
      description:
        "Seiko watch SRPK33K1, a premium timepiece from the Seiko watches for Men & from collection NEW 5 SPORTS. This brand hailing from Japan, this time piece exemplifies the quality found across Seiko watches, featuring Automatic movement and a durable Hardlex.",
      price: 16500,
      category: "men",
      specs: [
        { label: "Case Size", value: "42 mm" },
        { label: "Dial", value: "Blue" },
        { label: "Strap", value: "Strap" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },
  ],



  womenWatches: [

    {
      id: 1,
      image: women_watch_1,
      name: "Titan",
      brand: "Titan",
      description:
        "39mm case, the 95184QM01 women’s watch combines a sleek black dial with a stainless steel strap. Its elegant and lightweight design makes it perfect for any outfit. A refined accessory for modern women.",
      price: 8625,
      category: "women",
      specs: [
        { label: "Case Size", value: "39mm" },
        { label: "Dial", value: "Black" },
        { label: "Strap", value: "Stainless Steel" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },
    {
      id: 2,
      image: women_watch_2,
      name: "Tommy Hilfiger",
      brand: "Tommy Hilfiger",
      description:
        "Featuring a 36 mm case and grey stainless steel body, the TH1782587 watch blends minimalism with luxury. Its chic design is perfect for formal and casual looks. Built with precision, it’s a premium accessory for women.",
      price: 14500,
      category: "women",
      specs: [
        { label: "Case Size", value: "36 mm" },
        { label: "Dial", value: "Grey" },
        { label: "Strap", value: "Stainless Steel" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 3,
      image: women_watch_3,
      name: "Fossil",
      brand: "Fossil",
      description:
        "The ES5097 Jacqueline watch features a 38 mm case with a grey dial and leather strap, exuding elegance. Its refined analog design complements both modern and classic styles. Perfect for women who value sophistication.",
      price: 9996,
      category: "women",
      specs: [
        { label: "Case Size", value: "38 mm" },
        { label: "Dial", value: "Grey" },
        { label: "Strap", value: "Leather" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 4,
      image: women_watch_4,
      name: "Emporio Armani",
      brand: "Emporio Armani",
      description:
        "Emporio Armani watch AR11484, a premium timepiece from the Emporio Armani watches for Women & from collection Cleo. This brand hailing from Italy, this time piece exemplifies the quality found across Emporio Armani watches, featuring Automatic movement and a durable Mineral Glass.",
      price: 19995,
      category: "women",
      specs: [
        { label: "Case Size", value: "32 mm" },
        { label: "Dial", value: "Sliver" },
        { label: "Strap", value: "Bracelet" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 5,
      image: women_watch_5,
      name: "Titan",
      brand: "Titan",
      description:
        "The Titan 2648WL01 from the Ladies NEO V Phase I collection showcases a refined grey dial with a smooth leather strap for everyday elegance. Its minimalist design blends modern charm with lasting comfort, ideal for both work and casual wear.",
      price: 3195,
      category: "women",
      specs: [
        { label: "Case Size", value: "34 mm" },
        { label: "Dial", value: "Grey" },
        { label: "Strap", value: "Leather" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },
    {
      id: 6,
      image: women_watch_6,
      name: "Citizen",
      brand: "Citizen",
      description:
        "Featuring a 33 mm case and white dial, the ED8184-51A stainless steel watch blends subtle elegance with precision. Its slim and polished finish adds a luxurious touch. Perfect for women seeking a classy timepiece.",
      price: 13900,
      category: "women",
      specs: [
        { label: "Case Size", value: "33 mm" },
        { label: "Dial", value: "White" },
        { label: "Strap", value: "Stainless Steel" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 7,
      image: women_watch_7,
      name: "Armani Exchange",
      brand: "Armani Exchange",
      description:
        "The AX5589I quartz watch features a 36 mm case with a white dial and stainless steel strap, reflecting modern elegance. Its durable design offers lasting style. Perfect for formal occasions and everyday sophistication.",
      price: 8397,
      category: "women",
      specs: [
        { label: "Case Size", value: "36 mm" },
        { label: "Dial", value: "White" },
        { label: "Strap", value: "Stainless Steel" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 8,
      image: women_watch_8,
      name: "Seiko",
      brand: "Seiko",
      description:
        "Presage Cocktail Time  Clover Club  Diamond TwistIntroducing new petite and compact designs from the Presage Cocktail Time collection watches inspired by the Japanese cocktail culture in Tokyos sophisticated Ginza area.",
      price: 50000,
      category: "women",
      specs: [
        { label: "Case Size", value: "30 mm" },
        { label: "Dial", value: "White" },
        { label: "Strap", value: "Stainless Steel" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 9,
      image: women_watch_9,
      name: "Fossil",
      brand: "Fossil",
      description:
        "35 mm case and white dial, the ES5269 Carlie watch combines minimal style with Fossil’s premium craftsmanship. Its leather strap ensures comfort and durability. A timeless accessory for everyday elegance.",
      price: 4997,
      category: "women",
      specs: [
        { label: "Case Size", value: "35 mm" },
        { label: "Dial", value: "White" },
        { label: "Strap", value: "Leather" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 10,
      image: women_watch_10,
      name: "Tommy Hilfiger",
      brand: "Tommy Hilfiger",
      description:
        "Tommy Hilfiger watch TH1782215, a premium timepiece from the Tommy Hilfiger watches for Women & from collection RETRO. This brand hailing from USA, this time piece exemplifies the quality found across Tommy Hilfiger watches, featuring Quartz movement and a durable Sapphire Crystal.",
      price: 12000,
      category: "women",
      specs: [
        { label: "Case Size", value: "42 mm" },
        { label: "Dial", value: "White" },
        { label: "Strap", value: "Bracelet" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 11,
      image: women_watch_11,
      name: "Titan",
      brand: "Titan",
      description:
        "Titan watch 2673SM02, a premium timepiece from the Titan watches for Women & from collection WORKWEAR. This brand hailing from India, this time piece exemplifies the quality found across Titan watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 3670,
      category: "women",
      specs: [
        { label: "Case Size", value: "35 mm" },
        { label: "Dial", value: "Silver" },
        { label: "Strap", value: "Foldable" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 12,
      image: women_watch_12,
      name: "Emporio Armani",
      brand: "Emporio Armani",
      description:
        "Emporio Armani watch AR11577, a premium timepiece from the Emporio Armani watches for Women & from collection CLEO. This brand hailing from Italy, this time piece exemplifies the quality found across Emporio Armani watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 12245,
      category: "women",
      specs: [
        { label: "Case Size", value: "32 mm" },
        { label: "Dial", value: "Green" },
        { label: "Strap", value: "Strap" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 13,
      image: women_watch_13,
      name: "Citizen",
      brand: "Citizen",
      description:
        "Axiom's refined yet sleek design offers a day-to-night fashion options for the avid trendsetter. Available in men's and ladies', featuring a gold-tone stainless steel case and bracelet with a black dial and the intriguing feature of edge-to-edge glass and date.Featuring our Eco-Drive technology – powered by light, any light. Never needs a battery. Caliber number J015.",
      price: 23900,
      category: "women",
      specs: [
        { label: "Case Size", value: "29 mm" },
        { label: "Dial", value: "Black" },
        { label: "Strap", value: "Stainless Steel" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 14,
      image: women_watch_14,
      name: "Armani Exchange",
      brand: "Armani Exchange",
      description:
        "Armani Exchange watch AX5275, a premium timepiece from the Armani Exchange watches for Women & from collection LADY HAMPT. This brand hailing from Italy, this time piece exemplifies the quality found across Armani Exchange watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 11195,
      category: "women",
      specs: [
        { label: "Case Size", value: "36 mm" },
        { label: "Dial", value: "Blue" },
        { label: "Strap", value: "Bracelet" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 15,
      image: women_watch_15,
      name: "Seiko",
      brand: "Seiko",
      description:
        "A breathtaking combination of white and blue complemented by a dial with delicately crafted indices. These are some of the key features of this beautiful Seiko dress watch for ladies that epitomises elegance and charm. Powered by Caliber 7N01, this quartz timepiece is complete with a case made of stainless steel.",
      price: 11195,
      category: "women",
      specs: [
        { label: "Case Size", value: "30 mm" },
        { label: "Dial", value: "White" },
        { label: "Strap", value: "Leather" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 16,
      image: women_watch_16,
      name: "Fossil",
      brand: "Fossil",
      description:
        "Fossil watch ES3843, a premium timepiece from the Fossil watches for Women & from collection JACQUELINE. This brand hailing from USA, this time piece exemplifies the quality found across Fossil watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 9995,
      category: "women",
      specs: [
        { label: "Case Size", value: "36 mm" },
        { label: "Dial", value: "Sliver" },
        { label: "Strap", value: "Strap" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 17,
      image: women_watch_17,
      name: "Tommy Hilfiger",
      brand: "Tommy Hilfiger",
      description:
        "Tommy Hilfiger watch TH1782604, a premium timepiece from the Tommy Hilfiger watches for Women & from collection TYSON. This brand hailing from USA, this time piece exemplifies the quality found across Tommy Hilfiger watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 13200,
      category: "women",
      specs: [
        { label: "Case Size", value: "34 mm" },
        { label: "Dial", value: "Sliver" },
        { label: "Strap", value: "Strap" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 18,
      image: women_watch_18,
      name: "Titan",
      brand: "Titan",
      description:
        "Titan watch 95143SL01, a premium timepiece from the Titan watches for Women & from collection WORKWEAR. This brand hailing from India, this time piece exemplifies the quality found across Titan watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 4045,
      category: "women",
      specs: [
        { label: "Case Size", value: "34 mm" },
        { label: "Dial", value: "Blue" },
        { label: "Strap", value: "Buckle" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 19,
      image: women_watch_19,
      name: "Armani Exchange",
      brand: "Armani Exchange",
      description:
        " Armani Exchange watch AX5537, a premium timepiece from the Armani Exchange watches for Women & from collection LOLA. This brand hailing from Italy, this time piece exemplifies the quality found across Armani Exchange watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 8395,
      category: "women",
      specs: [
        { label: "Case Size", value: "36 mm" },
        { label: "Dial", value: "Silver" },
        { label: "Strap", value: "Bracelet" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 20,
      image: women_watch_20,
      name: "Citizen",
      brand: "Citizen",
      description:
        "Classic lines and hints of romance make this newest piece to our ladies' collection; the CITIZEN L Arcly is a glamorous addition. Inspired by the sunrise, this watch features a sleek design that combines the gentle, curving lines of the stainless-steel case with lustrous mother-of-pearl dial to showcase the delicate beauty of the sunrise itself.",
      price: 59900,
      category: "women",
      specs: [
        { label: "Case Size", value: "36 mm" },
        { label: "Dial", value: "Maroon" },
        { label: "Strap", value: "Leather" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },


    {
      id: 21,
      image: women_watch_21,
      name: "Seiko",
      brand: "Seiko",
      description:
        "Smaller designs and genderless fashion with the same classic style in the Seiko 5 Sports collection. Seikos Seiko 5 Sports watches are known for over fifty years of reliability, durability, performance and value.",
      price: 30000,
      category: "women",
      specs: [
        { label: "Case Size", value: "28 mm" },
        { label: "Dial", value: "White" },
        { label: "Strap", value: "Stainless steel" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },


    {
      id: 22,
      image: women_watch_22,
      name: "Emporio Armani",
      brand: "Emporio Armani",
      description:
        "Emporio Armani watch AR1840, a premium timepiece from the Emporio Armani watches for Women & from collection GIANNI T-B. This brand hailing from Italy, this time piece exemplifies the quality found across Emporio Armani watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 26995,
      category: "women",
      specs: [
        { label: "Case Size", value: "31 mm" },
        { label: "Dial", value: "Grey" },
        { label: "Strap", value: "Bracelet" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 23,
      image: women_watch_23,
      name: "Fossil",
      brand: "Fossil",
      description:
        "Fossil watch ES5164, a premium timepiece from the Fossil watches for Women & from collection Jacqueline. This brand hailing from USA, this time piece exemplifies the quality found across Fossil watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 10795,
      category: "women",
      specs: [
        { label: "Case Size", value: "36 mm" },
        { label: "Dial", value: "White" },
        { label: "Strap", value: "Bracelet" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 24,
      image: women_watch_24,
      name: "Tommy Hilfiger",
      brand: "Tommy Hilfiger",
      description:
        "Tommy Hilfiger watch TH1782605, a premium timepiece from the Tommy Hilfiger watches for Women & from collection T-CLASSIC. This brand hailing from USA, this time piece exemplifies the quality found across Tommy Hilfiger watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 11495,
      category: "women",
      specs: [
        { label: "Case Size", value: "34 mm" },
        { label: "Dial", value: "Sliver" },
        { label: "Strap", value: "Leather" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

    {
      id: 25,
      image: women_watch_25,
      name: "Titan",
      brand: "Titan",
      description:
        "Titan watch 2673SM04F, a premium timepiece from the Titan watches for Women & from collection PURPLE STACKABLES. This brand hailing from India, this time piece exemplifies the quality found across Titan watches, featuring Quartz movement and a durable Mineral Glass.",
      price: 6445,
      category: "women",
      specs: [
        { label: "Case Size", value: "35 mm" },
        { label: "Dial", value: "Sliver" },
        { label: "Strap", value: "Stainless steel" },
        { label: "Water Resistant", value: "Yes" },
      ],
    },

  ]

}



// ------------------Blog Data----------------------

export const data = [

  {
    id: 1,
    image: image_8,
    date: "February 2, 2025",
    title: "The Finest Selection In Luxury Timepieces",
    description: 'The finest luxury timepieces, crafted with elegance, precision, and timeless sophistication — made to elevate every moment.',
    content: [
      "In a world where style speaks louder than words, a luxury timepiece stands as a symbol of elegance and personal taste. Every detail — from the polished bezel to the intricate dial — reflects a legacy of craftsmanship passed down through generations. These watches are not just accessories but refined statements of identity and prestige. Designed for those who appreciate precision, each tick marks a moment of dedication and mastery. The selection process involves the finest materials: sapphire crystals, hand-stitched leather, and high-grade stainless steel. It’s not merely about telling time, but honoring it.",

      "Behind every luxury watch lies a story — one of innovation, legacy, and artistry. Expert horologists spend countless hours perfecting each movement, ensuring accuracy and endurance in every condition. Whether automatic or manual, the mechanism within is a marvel of engineering. Paired with timeless aesthetics, these watches become heirlooms that bridge generations. Collectors and connoisseurs alike value the heritage each brand represents. From the dial layout to the crown engraving, each element serves a functional and visual purpose.",

      "Wearing a luxury timepiece isn’t just about fashion — it’s about feeling. The weight on your wrist reminds you of achievements earned and milestones reached. It exudes quiet confidence and reserved power, suited for boardrooms, celebrations, and everyday moments alike. These watches transition seamlessly from formal events to casual gatherings, always complementing your attire. Each design, whether minimalist or bold, tells a different story. Yet they all share one common thread: excellence in form and function.",

      "Our collection features some of the world’s most respected and admired watchmakers, offering models that blend history with modern innovation. Whether you're drawn to the tradition of Swiss horology or the contemporary spirit of Japanese precision, there’s a timepiece for every refined taste. We invite you to explore designs that honor both tradition and tomorrow. When you invest in one of these timepieces, you’re not just purchasing a product — you’re entering a timeless legacy. One that continues with every glance at your wrist."
    ]
  },

  {
    id: 2,
    image: image_9,
    date: "February 2, 2025",
    title: "Exceptional Value, Uncompromised Luxury",
    description: 'Discover timeless craftsmanship and refined elegance in every piece — where exceptional value meets uncompromised luxury.',
    content: [
      "Luxury isn’t defined solely by price — it's measured by the experience, the craftsmanship, and the lasting value a product offers. At the heart of exceptional timepieces lies a rare combination of timeless design and accessible sophistication. Our collection is curated to offer watches that reflect elite craftsmanship without compromising on affordability. This is luxury redefined for the modern connoisseur — one that values detail, heritage, and enduring style without the inflated cost.",

      "Every watch in this range undergoes rigorous quality checks to ensure durability, precision, and aesthetic perfection. Using premium materials like surgical-grade stainless steel, sapphire-coated crystals, and finely stitched leather, these watches are built to last — both mechanically and stylistically. The result is a refined accessory that feels premium on your wrist and aligns with your personal journey toward excellence.",

      "In today’s fast-paced world, the value of time has never been greater. Owning a watch from this collection is more than a style statement — it’s a commitment to living intentionally and dressing with purpose. The designs transition seamlessly from business meetings to evening events, offering flexibility without sacrificing sophistication. Each tick of the second hand is a reminder that you chose both quality and conscience.",

      "Our philosophy is simple: everyone deserves access to luxury that doesn’t cut corners. With an unwavering focus on design integrity and customer satisfaction, we’ve created pieces that rival high-end brands in feel and functionality. Discover watches that marry innovation with tradition — because true luxury isn’t about excess, it’s about excellence, authenticity, and value that lasts."
    ]

  },

  {
    id: 3,
    image: image_10,
    date: "February 2, 2025",
    title: "Elegantly Wrapped, Timelessly Gifted",
    description: 'Celebrate life’s finest moments with a gift that transcends time — exquisitely wrapped and crafted to leave a lasting impression.',
    content: [
      "A truly meaningful gift transcends trends — it becomes a memory, a keepsake, and a symbol of connection. Gifting a luxury timepiece is more than offering a stylish accessory; it's the art of presenting time itself, wrapped in elegance and intention. Whether it's to celebrate a milestone, honor an achievement, or simply show appreciation, these watches are expressions of enduring affection and timeless sophistication.",

      "Every timepiece in our gift collection is chosen for its refined craftsmanship, universal appeal, and emotional resonance. From the glint of polished steel to the soft touch of genuine leather, every detail speaks of care and consideration. The packaging itself is designed to elevate the unboxing experience — sleek, minimal, and unforgettable — making every watch feel like a moment frozen in time.",

      "Giving a watch is a gesture filled with thought: it says 'I value your time', 'You deserve something lasting', and 'This is just the beginning'. It’s a perfect union of function and feeling. Our versatile range ensures that whether you're buying for a parent, partner, friend, or colleague, you'll find a design that resonates with their personality and lifestyle — bold, classic, modern, or minimalist.",

      "We believe a luxury gift should leave a lasting impression — not just in its physical form, but in the feeling it evokes. That’s why our curated pieces are more than products; they’re part of stories waiting to unfold. With every tick, they become reminders of love, respect, and thoughtfulness. Elegantly wrapped and timelessly gifted — this is how memories are made eternal."
    ]

  }
];






// export const allProducts = [...men_mockData, ...women_mockData];