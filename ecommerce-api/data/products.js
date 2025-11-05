const products = [
  {
    name: "AirPods Wireless Bluetooth Headphones",
    imageUrl: "https://images.unsplash.com/photo-1606841837230-bf214823158c?w=400&h=300&fit=crop",
    description:
      "Bluetooth technology lets you connect it with compatible devices wirelessly. High-quality AAC audio offers immersive listening experience. Built-in microphone allows you to take calls while working.",
    price: 89.99,
    stock: 10,
  },
  {
    name: "iPhone 15 Pro 256GB Storage",
    imageUrl: "https://images.unsplash.com/photo-1695026042167-339c5b63b28f?w=400&h=300&fit=crop",
    description:
      "Introducing the iPhone 15 Pro. A magical new way to interact with iPhone. Groundbreaking safety features designed to save lives. An innovative 48MP camera for mind-blowing detail.",
    price: 999.99,
    stock: 7,
  },
  {
    name: "Cannon EOS 80D DSLR Camera",
    imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b25453e9?w=400&h=300&fit=crop",
    description:
      "Characterized by versatile imaging specs, the Canon EOS 80D further clarifies itself using a pair of robust focusing systems and an intuitive design.",
    price: 929.99,
    stock: 5,
  },
  {
    name: "Sony Playstation 5",
    imageUrl: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=300&fit=crop",
    description:
      "The PS5 console unleashes new gaming possibilities that you never anticipated. Experience lightning fast loading with an ultra-high speed SSD, deeper immersion with support for haptic feedback.",
    price: 499.99,
    stock: 11,
  },
  {
    name: "Logitech G-Series Gaming Mouse",
    imageUrl: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&h=300&fit=crop",
    description:
      "Get a better handle on your games with this Logitech LIGHTSYNC gaming mouse. The six programmable buttons allow customization for a smooth playing experience.",
    price: 49.99,
    stock: 7,
  },
  {
    name: "Amazon Echo Dot 5th Gen",
    imageUrl: "https://images.unsplash.com/photo-1596009802102-065e9c0f86a9?w=400&h=300&fit=crop",
    description:
      "Meet Echo Dot - Our most popular smart speaker with a fabric design. It is our most compact smart speaker that fits perfectly into small spaces.",
    price: 29.99,
    stock: 0,
  },
  {
    name: "Samsung 4K 65-Inch Smart TV",
    imageUrl: "https://images.unsplash.com/photo-1593784703958-48418080a876?w=400&h=300&fit=crop",
    description:
      "Immerse yourself in 4K clarity with this 65-inch Samsung smart TV. Quantum Dot technology delivers over a billion shades of color.",
    price: 799.99,
    stock: 4,
  },
  {
    name: "Instant Pot 9-in-1 Pressure Cooker",
    imageUrl: "https://images.unsplash.com/photo-1605466304417-217b62e03310?w=400&h=300&fit=crop",
    description:
      "The Instant Pot Duo™ is a 9-in-1 programmable multi-cooker replacing 9 kitchen appliances. It speeds up cooking by 2-6 times.",
    price: 119.99,
    stock: 15,
  },
  {
    name: "Nespresso Vertuo Coffee Machine",
    imageUrl: "https://images.unsplash.com/photo-1512484776495-a09d92e87c3b?w=400&h=300&fit=crop",
    description:
      "Nespresso VertuoPlus offers the latest Nespresso technology with an all-new design for the ultimate brewing experience.",
    price: 149.00,
    stock: 8,
  },
  {
    name: "Bose QuietComfort 45 Headphones",
    imageUrl: "https://images.unsplash.com/photo-1505238680356-667803448bb6?w=400&h=300&fit=crop",
    description:
      "World-class noise cancellation, high-fidelity audio, and lightweight comfort. The Bose QuietComfort 45 headphones are iconic for a reason.",
    price: 329.00,
    stock: 12,
  },
  {
    name: "Kindle Paperwhite (16 GB)",
    imageUrl: "https://images.unsplash.com/photo-1522204544774-6091d603b707?w=400&h=300&fit=crop",
    description:
      "Now with a 6.8” display and thinner borders, adjustable warm light, up to 10 weeks of battery life, and 20% faster page turns.",
    price: 139.99,
    stock: 20,
  },
  {
    name: "GoPro HERO12 Black",
    imageUrl: "https://images.unsplash.com/photo-1519638831568-d9897f54a293?w=400&h=300&fit=crop",
    description:
      "Get incredible 5.3K60 and 4K120 video resolution. Waterproof to 33ft and built tough. (Image of older model).",
    price: 399.99,
    stock: 6,
  },
  {
    name: "Apple Watch Series 9",
    imageUrl: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=300&fit=crop",
    description:
      "The new Apple Watch Series 9 helps you stay connected, active, healthy, and safe. Features temperature sensing, Crash Detection.",
    price: 399.00,
    stock: 10,
  },
  {
    name: "Dell XPS 15 Laptop",
    imageUrl: "https://images.unsplash.com/photo-1593642702821-c8da6752f0c6?w=400&h=300&fit=crop",
    description:
      "15.6-inch 3.5K OLED touch display, 13th Gen Intel Core i9 processor, 32GB RAM, 1TB SSD, NVIDIA GeForce RTX 4070.",
    price: 2499.00,
    stock: 3,
  },
  {
    name: "Nintendo Switch - OLED Model",
    imageUrl: "https://images.unsplash.com/photo-1654922119330-49b8c06035a2?w=400&h=300&fit=crop",
    description:
      "Features a vibrant 7-inch OLED screen, a wide adjustable stand, a dock with a wired LAN port, 64 GB of internal storage.",
    price: 349.99,
    stock: 9,
  },
  {
    name: "Anker Portable Charger, 20,000mAh",
    imageUrl: "https://images.unsplash.com/photo-1588282322673-c31965a75c3e?w=400&h=300&fit=crop",
    description:
      "Ultra-high capacity 20,000mAh portable charger with PowerIQ technology. Provides high-speed charging for a variety of devices.",
    price: 49.99,
    stock: 30,
  },
  {
    name: "Razer BlackWidow V4 Pro Keyboard",
    imageUrl: "https://images.unsplash.com/photo-1603481588273-3f90849a7a1b?w=400&h=300&fit=crop",
    description:
      "Razer Green Mechanical Switches for precise execution with a clicky, tactile feel. Includes dedicated macro keys and a multi-function roller.",
    price: 229.99,
    stock: 7,
  },
  {
    name: "Fitbit Charge 6 Fitness Tracker",
    imageUrl: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&h=300&fit=crop",
    description:
      "Track your workouts, heart rate, and sleep. Built-in GPS and up to 7 days of battery life. Connects with Google apps. (Image shows general fitness).",
    price: 159.95,
    stock: 14,
  },
  {
    name: "Meta Quest 3 VR Headset",
    imageUrl: "https://images.unsplash.com/photo-1700685693060-7a0e8840c8fa?w=400&h=300&fit=crop",
    description:
      "Breakthrough mixed reality, a high-resolution display, and a vast library of games and experiences. 128GB.",
    price: 499.00,
    stock: 5,
  },
  {
    name: "Dyson V15 Detect Absolute Vacuum",
    imageUrl: "https://images.unsplash.com/photo-1629102431228-9d48b7132070?w=400&h=300&fit=crop",
    description:
      "Dyson's most powerful, intelligent cordless vacuum. Laser reveals microscopic dust. Calculates and categorizes picked-up particles.",
    price: 749.99,
    stock: 2,
  },
];

module.exports = products;