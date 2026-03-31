const mongoose = require("mongoose");
const Product = require("./models/Product");

const seedProducts = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/ecommerce");
    console.log("MongoDB Connected");

    await Product.deleteMany({});
    console.log("Cleared existing products");

    const categories = [
      {
        name: "Electronics",
        tags: ["electronics", "technology", "gadget", "device", "digital"],
        items: [
          { name: "Laptop", tags: ["laptop", "computer", "notebook", "screen"] },
          { name: "Smartphone", tags: ["phone", "mobile", "smartphone", "cellular"] },
          { name: "Tablet", tags: ["tablet", "ipad", "touchscreen", "portable"] },
          { name: "Headphones", tags: ["headphones", "audio", "earphones", "music", "sound"] },
          { name: "Camera", tags: ["camera", "photography", "lens", "dslr"] },
          { name: "Smart Watch", tags: ["watch", "smartwatch", "wearable", "fitness"] },
          { name: "Gaming Console", tags: ["gaming", "console", "playstation", "xbox", "games"] },
          { name: "Keyboard", tags: ["keyboard", "typing", "mechanical", "computer"] },
          { name: "Mouse", tags: ["mouse", "cursor", "computer", "peripheral"] },
          { name: "Monitor", tags: ["monitor", "display", "screen", "desktop"] },
        ],
      },
      {
        name: "Fashion",
        tags: ["fashion", "clothing", "apparel", "wear", "style"],
        items: [
          { name: "T-Shirt", tags: ["shirt", "tshirt", "top", "casual", "clothing"] },
          { name: "Jeans", tags: ["jeans", "denim", "pants", "trousers", "casual"] },
          { name: "Jacket", tags: ["jacket", "coat", "outerwear", "winter"] },
          { name: "Shoes", tags: ["shoes", "footwear", "sneakers", "kicks"] },
          { name: "Dress", tags: ["dress", "gown", "outfit", "women"] },
          { name: "Sweater", tags: ["sweater", "pullover", "knitwear", "warm"] },
          { name: "Shorts", tags: ["shorts", "pants", "casual", "summer"] },
          { name: "Hat", tags: ["hat", "cap", "headwear", "accessories"] },
          { name: "Scarf", tags: ["scarf", "neckwear", "warm", "accessories"] },
          { name: "Socks", tags: ["socks", "hosiery", "footwear", "clothing"] },
        ],
      },
      {
        name: "Books",
        tags: ["book", "reading", "literature", "novel", "text"],
        items: [
          { name: "Fiction Novel", tags: ["fiction", "novel", "story", "literature"] },
          { name: "Self-Help", tags: ["self-help", "motivation", "personal", "growth"] },
          { name: "Biography", tags: ["biography", "memoir", "life", "story"] },
          { name: "Mystery", tags: ["mystery", "thriller", "suspense", "detective"] },
          { name: "Science Fiction", tags: ["scifi", "science", "future", "space"] },
          { name: "History", tags: ["history", "historical", "past", "facts"] },
          { name: "Poetry", tags: ["poetry", "poems", "verse", "literature"] },
          { name: "Childs Book", tags: ["children", "kids", "picture", "story"] },
          { name: "Comic", tags: ["comic", "graphic", "manga", "illustration"] },
          { name: "Cookbook", tags: ["cooking", "recipe", "food", "cuisine"] },
        ],
      },
      {
        name: "Home",
        tags: ["home", "decor", "furniture", "household", "interior"],
        items: [
          { name: "Pillow", tags: ["pillow", "cushion", "sleep", "bedding"] },
          { name: "Bedsheet", tags: ["bedsheet", "linen", "bedding", "sleep"] },
          { name: "Blanket", tags: ["blanket", "warm", "cozy", "bedding"] },
          { name: "Lamp", tags: ["lamp", "light", "lighting", "decor"] },
          { name: "Curtains", tags: ["curtains", "drapes", "window", "decor"] },
          { name: "Mirror", tags: ["mirror", "reflection", "decor", "glass"] },
          { name: "Picture Frame", tags: ["frame", "photo", "wall", "decor"] },
          { name: "Rug", tags: ["rug", "carpet", "mat", "floor"] },
          { name: "Cushion", tags: ["cushion", "pillow", "comfort", "sofa"] },
          { name: "Wall Art", tags: ["art", "painting", "wall", "decor"] },
        ],
      },
      {
        name: "Sports",
        tags: ["sports", "fitness", "exercise", "athletic", "outdoor"],
        items: [
          { name: "Running Shoes", tags: ["running", "shoes", "sneakers", "athletic", "footwear"] },
          { name: "Yoga Mat", tags: ["yoga", "mat", "exercise", "fitness", "meditation"] },
          { name: "Dumbbell", tags: ["dumbbell", "weights", "gym", "fitness", "strength"] },
          { name: "Tennis Racket", tags: ["tennis", "racket", "sport", "badminton"] },
          { name: "Basketball", tags: ["basketball", "ball", "sport", "court"] },
          { name: "Cricket Bat", tags: ["cricket", "bat", "sport", "wood"] },
          { name: "Bicycle", tags: ["bicycle", "bike", "cycling", "outdoor", "ride"] },
          { name: "Jump Rope", tags: ["rope", "jumping", "fitness", "cardio"] },
          { name: "Sports Bag", tags: ["bag", "sports", "gym", "backpack"] },
          { name: "Water Bottle", tags: ["bottle", "water", "hydration", "drink"] },
        ],
      },
      {
        name: "Beauty",
        tags: ["beauty", "cosmetics", "skincare", "makeup", "personal care"],
        items: [
          { name: "Face Cream", tags: ["cream", "moisturizer", "face", "skincare"] },
          { name: "Shampoo", tags: ["shampoo", "hair", "wash", "care"] },
          { name: "Lipstick", tags: ["lipstick", "lip", "makeup", "cosmetics"] },
          { name: "Foundation", tags: ["foundation", "makeup", "face", "cosmetics"] },
          { name: "Eye Shadow", tags: ["eyeshadow", "eye", "makeup", "color"] },
          { name: "Face Wash", tags: ["face wash", "cleanser", "skin", "hygiene"] },
          { name: "Perfume", tags: ["perfume", "fragrance", "scent", "cologne"] },
          { name: "Moisturizer", tags: ["moisturizer", "lotion", "skin", "hydration"] },
          { name: "Sunscreen", tags: ["sunscreen", "spf", "sun", "protection"] },
          { name: "Nail Polish", tags: ["nail polish", "nail", "color", "cosmetics"] },
        ],
      },
      {
        name: "Toys",
        tags: ["toy", "kids", "play", "children", "fun"],
        items: [
          { name: "Action Figure", tags: ["action figure", "superhero", "toy", "collectible"] },
          { name: "Board Game", tags: ["board game", "family", "strategy", "fun"] },
          { name: "Puzzle", tags: ["puzzle", "jigsaw", "brain", "kids"] },
          { name: "Building Blocks", tags: ["blocks", "lego", "building", "creative"] },
          { name: "Doll", tags: ["doll", "barbie", "toy", "play"] },
          { name: "Remote Car", tags: ["remote car", "rc", "toy", "vehicle"] },
          { name: "Video Game", tags: ["video game", "gaming", "console", "play"] },
          { name: "Teddy Bear", tags: ["teddy", "bear", "plush", "soft toy"] },
          { name: "Ball", tags: ["ball", "play", "outdoor", "sport"] },
          { name: "Kite", tags: ["kite", "outdoor", "flying", "wind"] },
        ],
      },
      {
        name: "Food",
        tags: ["food", "snack", "grocery", "edible", "drink"],
        items: [
          { name: "Chocolate", tags: ["chocolate", "sweet", "candy", "dessert"] },
          { name: "Coffee", tags: ["coffee", "caffeine", "beverage", "drink"] },
          { name: "Tea", tags: ["tea", "herbal", "beverage", "drink"] },
          { name: "Cookies", tags: ["cookies", "biscuit", "snack", "sweet"] },
          { name: "Nuts", tags: ["nuts", "dry fruit", "healthy", "snack"] },
          { name: "Honey", tags: ["honey", "sweet", "natural", "organic"] },
          { name: "Spices", tags: ["spices", "seasoning", "herbs", "flavoring"] },
          { name: "Pasta", tags: ["pasta", "noodles", "Italian", "food"] },
          { name: "Rice", tags: ["rice", "grain", "staple", "food"] },
          { name: "Snacks", tags: ["snacks", "chips", "crisps", "munch"] },
        ],
      },
    ];

    const products = [];
    categories.forEach((category) => {
      category.items.forEach((item, index) => {
        for (let i = 1; i <= 10; i++) {
          products.push({
            name: `${category.name} - ${item.name} #${i}`,
            price: Math.floor(Math.random() * 9900) + 100,
            description: `Premium quality ${item.name.toLowerCase()} from our ${category.name} collection. High durability, excellent design, and best value for money.`,
            image: `https://via.placeholder.com/300x300?text=${encodeURIComponent(item.name)}+${i}`,
            category: category.name,
            tags: [...item.tags, ...category.tags],
          });
        }
      });
    });

    const result = await Product.insertMany(products);
    console.log(`✅ Successfully seeded ${result.length} products!`);

    await mongoose.connection.close();
    console.log("Database connection closed");
    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

seedProducts();
