// Mock data for Ahmed Sales website

export const wholesaleProducts = [
  {
    id: 'salai-001',
    name: 'Salai (Indian Frankincense)',
    category: 'Resin',
    description: 'Premium quality Salai Guggul, also known as Indian Frankincense or Boswellia Serrata. Sourced from pristine forests, ideal for wholesale and export.',
    displayImage: 'https://images.unsplash.com/photo-1759065157550-fb1ea752584b',
    realImages: [
      'https://images.unsplash.com/photo-1759065157550-fb1ea752584b',
      'https://images.unsplash.com/photo-1697684682406-7b91f30d62e8'
    ],
    minOrder: '50 kg',
    packaging: 'Bulk packaging available',
    uses: 'Ayurvedic medicine, incense, aromatherapy'
  },
  {
    id: 'gond-002',
    name: 'Gond (Edible Gum)',
    category: 'Gum',
    description: 'Pure natural Gond (Gum Arabic) extracted from Acacia trees. High-quality edible gum suitable for food industry and traditional medicine.',
    displayImage: 'https://images.unsplash.com/photo-1751956542262-6b65367cca39',
    realImages: [
      'https://images.unsplash.com/photo-1751956542262-6b65367cca39',
      'https://images.pexels.com/photos/28193191/pexels-photo-28193191.jpeg'
    ],
    minOrder: '25 kg',
    packaging: 'Available in 25kg, 50kg bags',
    uses: 'Traditional sweets, ladoos, health supplements'
  },
  {
    id: 'gugle-003',
    name: 'Guggul (Commiphora Mukul)',
    category: 'Resin',
    description: 'Authentic Guggul resin from certified sources. Known for its medicinal properties and used extensively in Ayurvedic formulations.',
    displayImage: 'https://images.unsplash.com/photo-1667904498869-933d459ddb1f',
    realImages: [
      'https://images.unsplash.com/photo-1667904498869-933d459ddb1f',
      'https://images.unsplash.com/photo-1730977806307-3351cb73a9b9'
    ],
    minOrder: '10 kg',
    packaging: 'Sealed bags, custom packaging available',
    uses: 'Ayurvedic medicine, cholesterol management, weight loss formulations'
  },
  {
    id: 'honey-004',
    name: 'Pure Forest Honey',
    category: 'Honey',
    description: 'Raw, unprocessed forest honey collected from deep forest areas. 100% natural with no additives, rich in nutrients and minerals.',
    displayImage: 'https://images.unsplash.com/photo-1587049352851-8d4e89133924',
    realImages: [
      'https://images.unsplash.com/photo-1587049352851-8d4e89133924',
      'https://images.unsplash.com/photo-1471943311424-646960669fbc'
    ],
    minOrder: '20 kg',
    packaging: 'Bulk drums, bottles available',
    uses: 'Direct consumption, health supplements, natural sweetener'
  },
  {
    id: 'musli-005',
    name: 'Safed Musli',
    category: 'Herbs',
    description: 'Premium grade Safed Musli (Chlorophytum Borivilianum) roots. Highly valued in Ayurveda for its rejuvenating properties.',
    displayImage: 'https://images.unsplash.com/photo-1545840716-c82e9eec6930',
    realImages: [
      'https://images.unsplash.com/photo-1545840716-c82e9eec6930',
      'https://images.unsplash.com/photo-1581600140682-d4e68c8cde32'
    ],
    minOrder: '5 kg',
    packaging: 'Vacuum sealed bags',
    uses: 'Ayurvedic formulations, health supplements, vitality enhancement'
  }
];

export const retailProducts = [
  {
    id: 'retail-honey-001',
    name: 'Pure Forest Honey (500g)',
    category: 'Retail Honey',
    image: 'https://images.unsplash.com/photo-1605880980331-20a711b27338',
    price: 450,
    description: 'Premium packaged forest honey in convenient 500g bottle',
    available: true
  },
  {
    id: 'retail-gond-002',
    name: 'Gond Ladoo Mix (250g)',
    category: 'Retail Gum',
    image: 'https://images.pexels.com/photos/28193191/pexels-photo-28193191.jpeg',
    price: 320,
    description: 'Ready-to-use Gond mix for making traditional ladoos',
    available: true
  },
  {
    id: 'retail-honey-002',
    name: 'Organic Honey Gift Pack (1kg)',
    category: 'Retail Honey',
    image: 'https://images.unsplash.com/photo-1629240830845-e4a550a6bbde',
    price: 850,
    description: 'Premium gift packaging - perfect for special occasions',
    available: true
  }
];

export const companyInfo = {
  name: 'Ahmed Sales',
  tagline: 'Quality and Trust',
  logo: 'https://customer-assets.emergentagent.com/job_wild-treasures/artifacts/ffr48dn4_Ahmed%20Sales.png',
  phone: '+91 7470337992',
  email: 'ahmedsalestms@gmail.com',
  whatsapp: '917470337992',
  gst: 'GST Number: 23CQTPK9039E1ZI',
  address: {
    line1: 'Ahmed Sales Trading Company',
    line2: 'Main Market Area',
    city: 'City Name',
    state: 'State',
    pincode: '000000',
    country: 'India'
  },
  about: `Ahmed Sales is a trusted name in wholesale distribution of premium forest products across India. 
  With years of experience in sourcing and supplying authentic forest products, we have built strong relationships 
  with dealers and distributors nationwide. Our commitment to quality, authenticity, and timely delivery has made 
  us a preferred partner for businesses dealing in natural and Ayurvedic products.
  
  We specialize in bulk supply of Salai, Gond, Guggul, Pure Forest Honey, Safed Musli, and other forest-based products. 
  All our products are sourced directly from certified forest areas and undergo strict quality checks before dispatch.`,
  
  certifications: [
    'Quality Assured Products',
    'Direct Forest Sourcing',
    'GST Registered',
    'Pan India Delivery'
  ]
};
