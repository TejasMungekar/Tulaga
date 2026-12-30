export type ProductCatalogCategory = {
  slug: string
  name: string
  description: string
  image: string
  products: string[]
}

export const productCatalog: ProductCatalogCategory[] = [
  {
    slug: 'spices',
    name: 'Spices & Seasonings',
    description: 'Whole and ground spices sourced for reliable aroma, colour and flavour across retail and foodservice programmes.',
    image: '/tulaga-assets/TULAGA/PRODUCTS/SPICES.jpg',
    products: [
      'Annatto seeds', 'Ajwain seeds (bishop’s weed)', 'Amchur, whole dry', 'Bay leaves', 'Caraway seeds', 'Green cardamom, whole', 'Green cardamom seeds', 'Black cardamom', 'Celery', 'Whole chilli', 'Cinnamon quills', 'Flat cinnamon', 'Clove', 'Coriander', 'Cumin seeds', 'Curry leaves', 'Dagad phool (black stone flower)', 'Dill seeds', 'Fennel seeds', 'Lakhnavi fennel seeds', 'Fenugreek seeds', 'Kasuri methi (dry fenugreek leaves)', 'Garlic', 'Ginger', 'Kokum, fresh or dry', 'Kabab chini (pinhead pepper)', 'Black/brown mustard', 'Yellow mustard', 'Mace, whole', 'Dried mango (amchur)', 'Nutmeg, with or without shell', 'Dried lemon, whole', 'Black pepper', 'White pepper', 'Long pepper', 'Pomegranate seeds', 'Poppy seeds', 'Star anise', 'Tamarind', 'Turmeric fingers or bulbs',
      'Annatto seed powder', 'Ground green cardamom', 'Ground caraway seeds', 'Ground celery', 'Kashmiri chilli powder', 'Regular hot chilli powder', 'Extra hot chilli powder', 'Coriander powder', 'Cumin powder', 'Coriander-cumin powder', 'Cinnamon powder', 'Clove powder', 'Curry leaf powder', 'Fennel powder', 'Fenugreek powder', 'Garlic powder', 'Ginger powder', 'Mustard powder', 'Nutmeg powder', 'Black pepper powder', 'White pepper powder', 'Star anise powder', 'Pomegranate (anardana) powder', 'Tamarind seed powder', 'Turmeric powder',
    ],
  },
  {
    slug: 'dry-fruits-nuts',
    name: 'Dry Fruits & Nuts',
    description: 'Selected nuts, dried fruits and edible seeds supplied for wholesale, retail and private-label packing.',
    image: '/tulaga-assets/TULAGA/PRODUCTS/Dry fruits & nuts.jpg',
    products: ['Almonds (badam)', 'Cashew nuts', 'Char magaz (melon seeds)', 'Charoli seeds', 'Brown dry dates (kharek)', 'Yellow dry dates (kharek)', 'Dried figs (anjeer)', 'Plain pistachios', 'Salted pistachios', 'Green raisins (kishmish)', 'Black raisins (kishmish)', 'Walnut kernels (akhrot magaj)', 'Walnuts in shell'],
  },
  {
    slug: 'herbs',
    name: 'Herbs & Botanicals',
    description: 'Culinary herbs and traditional botanicals for ingredient, wellness and specialty food applications.',
    image: '/tulaga-assets/TULAGA/PRODUCTS/herbs.jpg',
    products: ['Arrowroot', 'Aloe', 'Rosemary', 'Thyme', 'Marjoram', 'Licorice', 'Hirda', 'Behda', 'Awala', 'Asparagus', 'Basil', 'Nagkeshar', 'Celery', 'Cassia', 'Dill', 'Cilantro', 'Oregano', 'Parsley', 'Sage', 'Mint', 'Turmeric rhizome', 'Aamgiri (mango seed kernel)', 'Adulasa', 'Akkalkara', 'Ashwagandha', 'Anar chilka', 'Arjun', 'Maka', 'Banyan aerial leaves', 'Bharangi leaves', 'Gum arabic', 'Bhrungaraj', 'Brahmi', 'Chitrak', 'Dashmul', 'Bel patra', 'Sagargota', 'Gokhru', 'Grape seed', 'Haliv', 'Henna leaves', 'Soapnut', 'Chestnut', 'Indigo leaves', 'Shikekai', 'Jamun powder', 'Musli', 'Lemongrass', 'Mahua', 'Murud sheng', 'Rose petals', 'Moringa', 'Nagarmotha', 'Nirgudi', 'Neem', 'Shankhpushpi', 'Stevia', 'Vavding', 'Garcinia', 'Hibiscus', 'Ambadi', 'Anantmul'],
  },
  {
    slug: 'flours',
    name: 'Flours & Milling',
    description: 'Traditional grain and pulse flours in coarse and fine grades for food manufacturing and retail supply.',
    image: '/tulaga-assets/TULAGA/PRODUCTS/flours.jpg',
    products: ['Bajra flour (millet flour, vacuum packed)', 'Barley flour', 'Buckwheat flour (kuttu atta)', 'Yellow corn flour', 'White corn starch', 'Dhokla flour', 'Coarse gram flour (addu besan)', 'Fine gram flour (besan)', 'Handva flour', 'Maida (refined wheat flour)', 'Ragi flour (finger millet flour)', 'Sorghum flour (jowar flour)', 'Coarse wheat flour', 'Fine wheat flour', 'Coarse white urad flour', 'Fine white urad flour', 'Horse gram (kulathi) flour', 'Puffed jowar flour', 'Cracked jowar'],
  },
  {
    slug: 'oil-seeds-oils',
    name: 'Oil Seeds & Edible Oils',
    description: 'Oilseeds, culinary oils and ghee options for bulk commodity, retail and foodservice requirements.',
    image: '/tulaga-assets/TULAGA/PRODUCTS/seed oils.jpg',
    products: ['Asario (halim/aliv/garden cress) seeds', 'Natural sesame seeds', 'Hulled sesame seeds', 'Black sesame seeds', 'Groundnut kernels', 'Safflower seeds', 'Flax seeds', 'Watermelon seeds', 'Muskmelon seeds', 'Cucumber seeds', 'Pumpkin seeds', 'Niger seeds', 'Kalonji (nigella seeds)', 'Castor oil', 'Gingelly oil', 'Mustard oil', 'Neem oil', 'Sesame oil', 'Ghee', 'Sunflower oil', 'Vanaspati ghee', 'Groundnut oil', 'Til oil'],
  },
  {
    slug: 'grains-pulses',
    name: 'Grains, Pulses & Beans',
    description: 'Everyday grains, lentils and beans prepared for dependable consolidated export supply.',
    image: '/tulaga-assets/TULAGA/PRODUCTS/GRAINS.jpg',
    products: ['Basmati rice', 'Non-basmati rice', 'Ragi', 'Barley', 'Sorghum', 'Foxtail millet', 'Proso millet', 'Kodo millet', 'Barnyard millet', 'Amaranth', 'Whole black urad', 'Split whole urad', 'Urad dal', 'Whole skinned urad (urad gota)', 'Whole moong', 'Split moong with skin', 'Moong dal', 'Whole toor (pigeon peas)', 'Toor dal (split pigeon peas)', 'Whole masoor', 'Masoor dal', 'Dark red kidney beans', 'Light red kidney beans', 'Chitra beans (rajma)', 'Kashmiri beans (rajma)', 'Butter beans', 'Black-eyed beans', 'Black beans', 'Horse gram (kulathi)', 'Green gram', 'Kaala chana', 'Soya bean', 'Moth bean', 'Moth dal', 'Brown chori beans'],
  },
  {
    slug: 'assorted-products',
    name: 'Assorted Products',
    description: 'A curated mixed-product basket can combine items across Tulaga’s export categories to match your order plan.',
    image: '/tulaga-assets/TULAGA/PRODUCTS/daily essentials.jpg',
    products: ['Mixed spice selection', 'Retail grocery assortments', 'Foodservice ingredient assortment', 'Private-label product assortment', 'Buyer-specified mixed commodity orders'],
  },
]
