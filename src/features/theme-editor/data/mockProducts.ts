import type { Product } from "@/features/theme-editor/types/theme";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "প্রিমিয়াম ঝোলা গুড় (১ কেজি)",
    category: "খেজুরের গুড়",
    price: 400,
    originalPrice: 460,
    rating: 4.9,
    reviewCount: 248,
    badge: "বেস্টসেলার",
    description:
      "রুটি, মুড়ি আর পায়েসে এক চামচ — শীতের ভোরের খাঁটি খেজুরের রস থেকে মাটির চুলায় জ্বাল দেওয়া।",
    imageUrl: "/assets/products/jhola-gur.png",
  },
  {
    id: "prod-2",
    name: "প্রিমিয়াম বীজ গুড় (১ কেজি)",
    category: "খেজুরের গুড়",
    price: 450,
    rating: 4.9,
    reviewCount: 164,
    badge: "জনপ্রিয়",
    description:
      "প্রাকৃতিক দানাদার ও ঘন খেজুরের বীজ গুড়, কোনো রকম চিনি বা কেমিক্যাল ছাড়া সম্পূর্ণ খাঁটি।",
    imageUrl: "/assets/products/bij-gur.png",
  },
  {
    id: "prod-3",
    name: "খাঁটি গোল পাটালি গুড় (১ কেজি)",
    category: "পাটালি গুড়",
    price: 480,
    originalPrice: 540,
    rating: 4.8,
    reviewCount: 192,
    badge: "নতুন",
    description:
      "যশোর ও রাজশাহীর ঐতিহ্যবাহী গাছিদের হাতে তৈরি খাঁটি গোল পাটালি, পিঠা ও পায়েসের সেরা স্বাদ।",
    imageUrl: "/assets/products/patali-gur.png",
  },
  {
    id: "prod-4",
    name: "প্রিমিয়াম দানাদার গুড় (১ কেজি)",
    category: "খেজুরের গুড়",
    price: 460,
    rating: 4.9,
    reviewCount: 131,
    badge: "খাঁটি",
    description:
      "মাটির চুলায় ধীর আঁচে তৈরি গাঢ় লালচে দানাদার গুড় — মুখে দিলেই গলে যায়।",
    imageUrl: "/assets/products/danadar-gur.png",
  },
  {
    id: "prod-5",
    name: "ফয়েল বক্স পাটালি কম্বো (৬ পিস)",
    category: "হোমমেড",
    price: 650,
    originalPrice: 720,
    rating: 4.8,
    reviewCount: 87,
    badge: "কম্বো অফার",
    description:
      "হাইজিনিক ফয়েল বক্সে সংরক্ষিত ৬ পিস খাঁটি নলেন পাটালি — উপহার বা পরিবারের সবার জন্য।",
    imageUrl: "/assets/products/box-patali.png",
  },
];
