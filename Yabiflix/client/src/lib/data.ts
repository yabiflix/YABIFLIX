import heroImage from '@assets/generated_images/elegant_modest_fashion_hero_banner.png';
import collection1 from '@assets/generated_images/modest_elegance_collection_fashion.png';
import collection2 from '@assets/generated_images/al-haya_fashion_collection_abaya.png';
import collection3 from '@assets/generated_images/modesty_couture_collection_luxury.png';
import collection4 from '@assets/generated_images/arabian_threads_collection_traditional.png';
import collection5 from '@assets/generated_images/islamic_attire_hub_casual.png';

export const collections = [
  {
    id: 'modest-elegance',
    name: 'Modest Elegance',
    image: collection1,
    description: 'Timeless pieces for the modern woman.'
  },
  {
    id: 'al-haya',
    name: 'Al-Haya Fashion',
    image: collection2,
    description: 'Contemporary abayas with a touch of luxury.'
  },
  {
    id: 'modesty-couture',
    name: 'Modesty Couture',
    image: collection3,
    description: 'Exquisite designs for special occasions.'
  },
  {
    id: 'arabian-threads',
    name: 'Arabian Threads',
    image: collection4,
    description: 'Fusion of tradition and modern aesthetics.'
  },
  {
    id: 'islamic-attire',
    name: 'Islamic Attire Hub',
    image: collection5,
    description: 'Everyday comfort meets spiritual values.'
  }
];

export const products = [
  {
    id: 1,
    name: 'Rose Silk Abaya',
    price: 129.99,
    category: 'Abayas',
    image: collection2,
    description: 'A luxurious silk abaya in a soft rose hue, featuring delicate embroidery and a flowing silhouette perfect for any formal occasion.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 2,
    name: 'Emerald Pleated Dress',
    price: 89.99,
    category: 'Dresses',
    image: collection1,
    description: 'Elegant pleated dress in deep emerald green. Fully lined with a modest cut that does not compromise on style.',
    sizes: ['XS', 'S', 'M', 'L']
  },
  {
    id: 3,
    name: 'Golden Hour Tunic',
    price: 65.00,
    category: 'Tops',
    image: collection5,
    description: 'Comfortable and chic tunic top suitable for daily wear. Made from breathable cotton blend fabric.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 4,
    name: 'Royal Blue Hijab Set',
    price: 45.00,
    category: 'Hijabs',
    image: collection3,
    description: 'Premium chiffon hijab set including an undercap. Soft, non-slip texture ensures all-day comfort.',
    sizes: ['One Size']
  },
  {
    id: 5,
    name: 'Desert Sand Kaftan',
    price: 150.00,
    category: 'Dresses',
    image: collection4,
    description: 'Inspired by desert landscapes, this kaftan features intricate beadwork and a relaxed fit.',
    sizes: ['One Size']
  },
  {
    id: 6,
    name: 'Midnight Velvet Gown',
    price: 220.00,
    category: 'Evening Wear',
    image: collection3,
    description: 'Stunning velvet gown for evening events. Modest high neck and long sleeves with a dramatic drape.',
    sizes: ['S', 'M', 'L']
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Ahmed",
    text: "Finally a brand that understands modern modesty! The quality of the fabrics is outstanding.",
    role: "Verified Buyer"
  },
  {
    id: 2,
    name: "Fatima Al-Sayed",
    text: "I wore the Rose Silk Abaya to my sister's wedding and received so many compliments. Highly recommend!",
    role: "Fashion Blogger"
  },
  {
    id: 3,
    name: "Aisha Khan",
    text: "Fast shipping and beautiful packaging. Yabiflix is now my go-to for all my hijabs.",
    role: "Verified Buyer"
  }
];
