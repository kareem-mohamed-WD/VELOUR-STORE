// =============================================
// VELOUR STORE - PRODUCTS DATABASE
// Multi-image gallery + color-specific demo galleries
// =============================================

const clothingSizes = ["S", "M", "L", "XL", "XXL"];
const kidsClothingSizes = ["4Y", "6Y", "8Y", "10Y", "12Y"];
const shoeSizes = ["39", "40", "41", "42", "43", "44"];
const kidsShoeSizes = ["28", "29", "30", "31", "32", "33", "34"];

// Demo image galleries. These are real Unsplash photo URLs, but alternate
// photos are illustrative catalog photos and are NOT guaranteed to show
// the exact same item/color. Replace them with each merchant's actual photos
// before using this catalog for real customer orders.
const galleryByType = {
  clothing: [
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1200",
    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200",
  ],
  hoodie: [
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1200",
    "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=1200",
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1200&fit=crop&crop=top",
  ],
  jeans: [
    "https://images.unsplash.com/photo-1542272604-787c3835535d?w=1200",
    "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1200",
    "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=1200",
  ],
  shoes: [
    "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1200",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200",
    "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=1200",
    "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=1200",
  ],
  dress: [
    "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1200",
    "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=1200",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200",
  ],
  shirt: [
    "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=1200",
    "https://images.unsplash.com/photo-1564859228273-274232fdb516?w=1200",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200",
  ],
  jacket: [
    "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=1200",
    "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1200",
    "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=1200",
  ],
};

function getGalleryType(category, name) {
  const value = `${category} ${name}`.toLowerCase();

  if (value.includes("shoe") || value.includes("sneaker")) return "shoes";
  if (value.includes("jean") || value.includes("denim")) return "jeans";
  if (value.includes("hoodie")) return "hoodie";
  if (value.includes("dress")) return "dress";
  if (value.includes("jacket")) return "jacket";
  if (value.includes("shirt") || value.includes("t-shirt")) return "shirt";

  return "clothing";
}

function createProduct({
  id,
  name,
  price,
  category,
  badge,
  rating,
  description,
  image,
  images = [],
  colors = [],
  sizes = [],
  material,
  fit,
  stock,
  features = [],
}) {
  const gallery = [
    ...new Set([
      image,
      ...images,
      ...galleryByType[getGalleryType(category, name)],
    ]),
  ];

  // Every color gets its own gallery array.
  const productColors = colors.map((color, index) => ({
    ...color,
    images: color.images?.length
      ? color.images
      : gallery
          .map((url, imageIndex) => {
            return imageIndex === 0
              ? url
              : gallery[(imageIndex + index) % gallery.length];
          })
          .slice(0, 4),
  }));

  return {
    id,
    name,
    price,
    category,
    badge: badge || null,
    rating,
    description,
    image,
    images: gallery.slice(0, 4),
    colors: productColors,
    sizes,
    stock,
    sku: `VLR-${String(id).padStart(5, "0")}`,
    material,
    fit,
    features,

    care: [
      "Follow the care instructions on the product label.",
      "Keep away from excessive heat.",
      "Store in a clean and dry place.",
    ],

    reviews: [
      {
        id: 1,
        name: "Ahmed",
        rating: 5,
        comment: "Excellent quality and very comfortable.",
        date: "2026-11-12",
      },
      {
        id: 2,
        name: "Mohamed",
        rating: 4,
        comment: "Great design and good value for money.",
        date: "2026-11-20",
      },
    ],
  };
}

const products = [
  // MEN CLOTHING

  createProduct({
    id: 1,
    name: "Essential Black T-Shirt",
    price: 450,
    category: "Men Clothing",
    badge: "BEST SELLER",
    rating: 4.7,
    description:
      "A premium black everyday t-shirt designed with a clean silhouette and comfortable fit. An essential piece for a modern wardrobe.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900",
    colors: [
      { name: "Black", hex: "#171717" },
      { name: "White", hex: "#f5f5f5" },
      { name: "Beige", hex: "#c8b69b" },
    ],
    sizes: clothingSizes,
    material: "100% Cotton",
    fit: "Regular Fit",
    stock: 24,
    features: [
      "Premium cotton fabric",
      "Soft and breathable material",
      "Everyday essential design",
      "Comfortable regular fit",
    ],
  }),

  createProduct({
    id: 2,
    name: "Premium White Hoodie",
    price: 750,
    category: "Men Clothing",
    badge: "NEW",
    rating: 4.8,
    description:
      "A comfortable premium hoodie featuring a relaxed silhouette and soft fleece interior. Perfect for casual everyday outfits.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900",
    colors: [
      { name: "White", hex: "#f5f5f5" },
      { name: "Black", hex: "#171717" },
      { name: "Gray", hex: "#858585" },
    ],
    sizes: clothingSizes,
    material: "Cotton Fleece",
    fit: "Relaxed Fit",
    stock: 18,
    features: [
      "Soft fleece interior",
      "Comfortable hood design",
      "Premium fabric",
      "Suitable for everyday wear",
    ],
  }),

  createProduct({
    id: 3,
    name: "Classic Blue Jeans",
    price: 900,
    category: "Men Clothing",
    rating: 4.6,
    description:
      "Classic blue denim jeans with a timeless straight-leg silhouette. Designed to pair effortlessly with everyday outfits.",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900",
    colors: [
      { name: "Blue", hex: "#345477" },
      { name: "Black", hex: "#171717" },
      { name: "Light Blue", hex: "#8ba9c5" },
    ],
    sizes: ["28", "30", "32", "34", "36", "38"],
    material: "Premium Denim",
    fit: "Straight Fit",
    stock: 20,
    features: [
      "Classic denim construction",
      "Straight-leg design",
      "Durable material",
      "Everyday styling",
    ],
  }),

  // MEN SHOES

  createProduct({
    id: 4,
    name: "Urban Runner Sneakers",
    price: 1350,
    category: "Men Shoes",
    badge: "BEST SELLER",
    rating: 4.8,
    description:
      "Modern everyday sneakers combining a sporty appearance with comfortable cushioning for daily activities.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
    colors: [
      { name: "Red", hex: "#bd2929" },
      { name: "Black", hex: "#171717" },
      { name: "White", hex: "#f5f5f5" },
    ],
    sizes: shoeSizes,
    material: "Synthetic Upper",
    fit: "Regular Fit",
    stock: 15,
    features: [
      "Sport-inspired design",
      "Comfortable cushioning",
      "Lightweight construction",
      "Flexible outsole",
    ],
  }),

  createProduct({
    id: 5,
    name: "Classic White Sneakers",
    price: 1100,
    category: "Men Shoes",
    rating: 4.6,
    description:
      "Minimal white sneakers with a clean silhouette. A versatile choice for casual and smart-casual outfits.",
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=900",
    colors: [
      { name: "White", hex: "#f5f5f5" },
      { name: "Black", hex: "#171717" },
    ],
    sizes: shoeSizes,
    material: "Synthetic Leather",
    fit: "Regular Fit",
    stock: 22,
    features: [
      "Minimal clean design",
      "Comfortable interior",
      "Versatile everyday style",
      "Durable outsole",
    ],
  }),

  createProduct({
    id: 6,
    name: "Sport Running Shoes",
    price: 1450,
    category: "Men Shoes",
    badge: "NEW",
    rating: 4.9,
    description:
      "Lightweight running shoes with a sporty design and comfortable construction for active everyday movement.",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=900",
    colors: [
      { name: "Black", hex: "#171717" },
      { name: "Gray", hex: "#858585" },
      { name: "Blue", hex: "#345477" },
    ],
    sizes: shoeSizes,
    material: "Mesh and Synthetic",
    fit: "Sport Fit",
    stock: 17,
    features: [
      "Breathable mesh upper",
      "Lightweight construction",
      "Sporty appearance",
      "Flexible sole",
    ],
  }),

  // WOMEN CLOTHING

  createProduct({
    id: 7,
    name: "Elegant Summer Dress",
    price: 850,
    category: "Women Clothing",
    badge: "NEW",
    rating: 4.8,
    description:
      "An elegant lightweight summer dress featuring a feminine silhouette and a comfortable design for everyday occasions.",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=900",
    colors: [
      { name: "Black", hex: "#171717" },
      { name: "Pink", hex: "#e6a1b2" },
      { name: "Beige", hex: "#c8b69b" },
    ],
    sizes: clothingSizes,
    material: "Lightweight Fabric",
    fit: "Regular Fit",
    stock: 16,
    features: [
      "Elegant silhouette",
      "Lightweight fabric",
      "Comfortable everyday design",
      "Versatile styling",
    ],
  }),

  createProduct({
    id: 8,
    name: "Casual Women Shirt",
    price: 550,
    category: "Women Clothing",
    rating: 4.5,
    description:
      "A stylish casual shirt with a relaxed silhouette, designed for comfortable everyday outfits.",
    image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=900",
    colors: [
      { name: "White", hex: "#f5f5f5" },
      { name: "Pink", hex: "#e6a1b2" },
      { name: "Blue", hex: "#345477" },
    ],
    sizes: clothingSizes,
    material: "Cotton Blend",
    fit: "Relaxed Fit",
    stock: 21,
    features: [
      "Soft cotton blend",
      "Relaxed silhouette",
      "Modern casual style",
      "Easy everyday styling",
    ],
  }),

  createProduct({
    id: 9,
    name: "Classic Women Jeans",
    price: 950,
    category: "Women Clothing",
    badge: "TRENDING",
    rating: 4.7,
    description:
      "Modern denim jeans with a flattering silhouette and a versatile design suitable for everyday outfits.",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=900",
    colors: [
      { name: "Blue", hex: "#345477" },
      { name: "Black", hex: "#171717" },
      { name: "Light Blue", hex: "#8ba9c5" },
    ],
    sizes: ["26", "28", "30", "32", "34", "36"],
    material: "Premium Denim",
    fit: "Regular Fit",
    stock: 19,
    features: [
      "Premium denim fabric",
      "Modern silhouette",
      "Comfortable everyday wear",
      "Timeless design",
    ],
  }),

  // WOMEN SHOES

  createProduct({
    id: 10,
    name: "White Fashion Sneakers",
    price: 1200,
    category: "Women Shoes",
    badge: "BEST SELLER",
    rating: 4.8,
    description:
      "Stylish white sneakers designed with a minimal appearance and comfortable construction for everyday outfits.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900",
    colors: [
      { name: "White", hex: "#f5f5f5" },
      { name: "Pink", hex: "#e6a1b2" },
      { name: "Beige", hex: "#c8b69b" },
    ],
    sizes: shoeSizes,
    material: "Synthetic Upper",
    fit: "Regular Fit",
    stock: 23,
    features: [
      "Modern fashion design",
      "Comfortable interior",
      "Lightweight construction",
      "Everyday versatility",
    ],
  }),

  createProduct({
    id: 11,
    name: "Pink Casual Sneakers",
    price: 1150,
    category: "Women Shoes",
    rating: 4.6,
    description:
      "Comfortable casual sneakers featuring a modern sporty look and a soft pink-inspired style.",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=900",
    colors: [
      { name: "Pink", hex: "#e6a1b2" },
      { name: "White", hex: "#f5f5f5" },
    ],
    sizes: shoeSizes,
    material: "Mesh and Synthetic",
    fit: "Regular Fit",
    stock: 14,
    features: [
      "Modern casual appearance",
      "Comfortable construction",
      "Lightweight material",
      "Flexible outsole",
    ],
  }),

  createProduct({
    id: 12,
    name: "Sporty Women Shoes",
    price: 1400,
    category: "Women Shoes",
    badge: "NEW",
    rating: 4.9,
    description:
      "Lightweight sporty shoes designed for active days, combining a modern appearance with everyday comfort.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
    colors: [
      { name: "Red", hex: "#bd2929" },
      { name: "Black", hex: "#171717" },
      { name: "White", hex: "#f5f5f5" },
    ],
    sizes: shoeSizes,
    material: "Synthetic and Mesh",
    fit: "Sport Fit",
    stock: 18,
    features: [
      "Sport-inspired appearance",
      "Lightweight construction",
      "Comfortable cushioning",
      "Flexible sole",
    ],
  }),

  // BOYS CLOTHING

  createProduct({
    id: 13,
    name: "Boys Graphic T-Shirt",
    price: 300,
    category: "Boys Clothing",
    rating: 4.5,
    description:
      "A fun graphic t-shirt designed for everyday comfort with a soft feel and casual style.",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900",
    colors: [
      { name: "Black", hex: "#171717" },
      { name: "White", hex: "#f5f5f5" },
      { name: "Blue", hex: "#345477" },
    ],
    sizes: kidsClothingSizes,
    material: "Cotton",
    fit: "Regular Fit",
    stock: 25,
    features: [
      "Soft cotton material",
      "Comfortable everyday design",
      "Casual graphic style",
      "Easy to wear",
    ],
  }),

  createProduct({
    id: 14,
    name: "Boys Casual Hoodie",
    price: 500,
    category: "Boys Clothing",
    badge: "NEW",
    rating: 4.7,
    description:
      "A warm and comfortable casual hoodie designed for everyday wear with a relaxed feel.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900",
    colors: [
      { name: "Black", hex: "#171717" },
      { name: "Gray", hex: "#858585" },
      { name: "Blue", hex: "#345477" },
    ],
    sizes: kidsClothingSizes,
    material: "Cotton Fleece",
    fit: "Relaxed Fit",
    stock: 16,
    features: [
      "Soft fleece material",
      "Comfortable hood",
      "Casual everyday design",
      "Warm construction",
    ],
  }),

  createProduct({
    id: 15,
    name: "Boys Denim Jeans",
    price: 450,
    category: "Boys Clothing",
    rating: 4.6,
    description:
      "Durable everyday denim jeans designed with a comfortable fit and a classic casual appearance.",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900",
    colors: [
      { name: "Blue", hex: "#345477" },
      { name: "Black", hex: "#171717" },
    ],
    sizes: kidsClothingSizes,
    material: "Denim",
    fit: "Regular Fit",
    stock: 20,
    features: [
      "Durable denim fabric",
      "Comfortable fit",
      "Classic design",
      "Everyday versatility",
    ],
  }),

  // BOYS SHOES

  createProduct({
    id: 16,
    name: "Boys Sport Sneakers",
    price: 650,
    category: "Boys Shoes",
    badge: "BEST SELLER",
    rating: 4.8,
    description:
      "Comfortable sporty sneakers designed for active boys with a lightweight everyday construction.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
    colors: [
      { name: "Red", hex: "#bd2929" },
      { name: "Black", hex: "#171717" },
      { name: "Blue", hex: "#345477" },
    ],
    sizes: kidsShoeSizes,
    material: "Synthetic and Mesh",
    fit: "Regular Fit",
    stock: 18,
    features: [
      "Sporty everyday design",
      "Lightweight construction",
      "Comfortable interior",
      "Flexible outsole",
    ],
  }),

  createProduct({
    id: 17,
    name: "Boys Casual Shoes",
    price: 600,
    category: "Boys Shoes",
    rating: 4.5,
    description:
      "Everyday casual shoes featuring a comfortable fit and a versatile design for different outfits.",
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=900",
    colors: [
      { name: "White", hex: "#f5f5f5" },
      { name: "Black", hex: "#171717" },
    ],
    sizes: kidsShoeSizes,
    material: "Synthetic Leather",
    fit: "Regular Fit",
    stock: 22,
    features: [
      "Casual everyday design",
      "Comfortable interior",
      "Durable construction",
      "Easy styling",
    ],
  }),

  createProduct({
    id: 18,
    name: "Boys Running Sneakers",
    price: 750,
    category: "Boys Shoes",
    badge: "NEW",
    rating: 4.7,
    description:
      "Lightweight running sneakers designed for active kids with a sporty and comfortable appearance.",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=900",
    colors: [
      { name: "Blue", hex: "#345477" },
      { name: "Black", hex: "#171717" },
      { name: "Gray", hex: "#858585" },
    ],
    sizes: kidsShoeSizes,
    material: "Mesh and Synthetic",
    fit: "Sport Fit",
    stock: 15,
    features: [
      "Lightweight construction",
      "Breathable upper",
      "Sporty design",
      "Flexible sole",
    ],
  }),

  // GIRLS CLOTHING

  createProduct({
    id: 19,
    name: "Girls Pink Summer Dress",
    price: 450,
    category: "Girls Clothing",
    badge: "NEW",
    rating: 4.8,
    description:
      "A beautiful summer dress with a comfortable lightweight design, suitable for everyday occasions.",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900",
    colors: [
      { name: "Pink", hex: "#e6a1b2" },
      { name: "White", hex: "#f5f5f5" },
      { name: "Beige", hex: "#c8b69b" },
    ],
    sizes: kidsClothingSizes,
    material: "Lightweight Fabric",
    fit: "Regular Fit",
    stock: 17,
    features: [
      "Lightweight material",
      "Comfortable design",
      "Elegant appearance",
      "Everyday styling",
    ],
  }),

  createProduct({
    id: 20,
    name: "Girls Casual T-Shirt",
    price: 280,
    category: "Girls Clothing",
    rating: 4.5,
    description:
      "A soft everyday t-shirt featuring a lovely casual design and a comfortable fit.",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900",
    colors: [
      { name: "Pink", hex: "#e6a1b2" },
      { name: "White", hex: "#f5f5f5" },
      { name: "Purple", hex: "#8d75ad" },
    ],
    sizes: kidsClothingSizes,
    material: "Cotton",
    fit: "Regular Fit",
    stock: 27,
    features: [
      "Soft cotton material",
      "Comfortable everyday wear",
      "Casual design",
      "Easy to style",
    ],
  }),

  createProduct({
    id: 21,
    name: "Girls Denim Jacket",
    price: 600,
    category: "Girls Clothing",
    badge: "TRENDING",
    rating: 4.7,
    description:
      "A stylish denim jacket designed to add a classic casual touch to everyday outfits.",
    image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=900",
    colors: [
      { name: "Blue", hex: "#345477" },
      { name: "Light Blue", hex: "#8ba9c5" },
    ],
    sizes: kidsClothingSizes,
    material: "Denim",
    fit: "Regular Fit",
    stock: 13,
    features: [
      "Classic denim style",
      "Durable construction",
      "Casual everyday design",
      "Versatile styling",
    ],
  }),

  // GIRLS SHOES

  createProduct({
    id: 22,
    name: "Girls Pink Sneakers",
    price: 650,
    category: "Girls Shoes",
    badge: "BEST SELLER",
    rating: 4.8,
    description:
      "Cute pink sneakers designed with a comfortable fit and a playful everyday appearance.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900",
    colors: [
      { name: "Pink", hex: "#e6a1b2" },
      { name: "White", hex: "#f5f5f5" },
    ],
    sizes: kidsShoeSizes,
    material: "Synthetic Upper",
    fit: "Regular Fit",
    stock: 19,
    features: [
      "Cute casual design",
      "Comfortable interior",
      "Lightweight construction",
      "Flexible outsole",
    ],
  }),

  createProduct({
    id: 23,
    name: "Girls White Sneakers",
    price: 700,
    category: "Girls Shoes",
    rating: 4.6,
    description:
      "Classic white sneakers with a clean appearance and a comfortable design for everyday wear.",
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=900",
    colors: [
      { name: "White", hex: "#f5f5f5" },
      { name: "Pink", hex: "#e6a1b2" },
    ],
    sizes: kidsShoeSizes,
    material: "Synthetic Leather",
    fit: "Regular Fit",
    stock: 21,
    features: [
      "Classic white design",
      "Comfortable construction",
      "Everyday versatility",
      "Durable outsole",
    ],
  }),

  createProduct({
    id: 24,
    name: "Girls Sport Shoes",
    price: 750,
    category: "Girls Shoes",
    badge: "NEW",
    rating: 4.7,
    description:
      "Lightweight sporty shoes designed for active girls with a comfortable everyday construction.",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=900",
    colors: [
      { name: "Pink", hex: "#e6a1b2" },
      { name: "Purple", hex: "#8d75ad" },
      { name: "White", hex: "#f5f5f5" },
    ],
    sizes: kidsShoeSizes,
    material: "Mesh and Synthetic",
    fit: "Sport Fit",
    stock: 16,
    features: [
      "Sporty everyday appearance",
      "Lightweight construction",
      "Comfortable interior",
      "Flexible outsole",
    ],
  }),
];

export default products;
