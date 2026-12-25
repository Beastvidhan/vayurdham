
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Clock3,
  ArrowRight,
  Search,
  X,
  ChefHat,
  CookingPot,
  CheckCircle2,
} from "lucide-react";

const recipes = [
  {
    title: "Ragi Dosa",
    category: "Breakfast",
    time: "25 mins",
    prepTime: "10 mins",
    cookTime: "15 mins",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=900&q=85",
    description: "A delicious traditional dosa prepared using nutritious ragi flour.",
    ingredients: [
      "1 cup ragi flour",
      "1/2 cup rice flour",
      "1/4 cup curd",
      "1 small onion, finely chopped",
      "Green chillies",
      "Cumin seeds",
      "Salt to taste",
      "Water as required",
      "Oil for cooking",
    ],
    steps: [
      "Mix ragi flour, rice flour, curd and salt in a bowl.",
      "Add water gradually and prepare a smooth, pourable batter.",
      "Add chopped onion, green chillies and cumin seeds.",
      "Heat a dosa pan and lightly grease it with oil.",
      "Pour the batter onto the pan and spread gently.",
      "Cook until the edges become crisp, then turn and cook the other side.",
      "Serve hot with coconut chutney or sambar.",
    ],
  },
  {
    title: "Millet Vegetable Khichdi",
    category: "Lunch",
    time: "30 mins",
    prepTime: "10 mins",
    cookTime: "20 mins",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=85",
    description: "A comforting millet-based meal with vegetables and aromatic spices.",
    ingredients: [
      "1/2 cup foxtail millet",
      "1/4 cup moong dal",
      "1/2 cup mixed vegetables",
      "1 onion",
      "1 tomato",
      "1/2 tsp turmeric",
      "1 tsp cumin seeds",
      "Salt to taste",
      "1 tbsp cooking oil or ghee",
      "Water",
    ],
    steps: [
      "Wash the millet and moong dal thoroughly.",
      "Heat oil or ghee in a pressure cooker.",
      "Add cumin seeds and chopped onion. Saute until soft.",
      "Add tomato, turmeric and mixed vegetables.",
      "Add the millet, dal, salt and required water.",
      "Pressure cook until the millet and dal become soft.",
      "Allow the pressure to release naturally and serve warm.",
    ],
  },
  {
    title: "Healthy Millet Upma",
    category: "Breakfast",
    time: "20 mins",
    prepTime: "5 mins",
    cookTime: "15 mins",
    image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=900&q=85",
    description: "A simple and flavourful breakfast made with wholesome millet.",
    ingredients: [
      "1 cup little millet",
      "1 onion, chopped",
      "1/2 cup mixed vegetables",
      "1 tsp mustard seeds",
      "1 tsp urad dal",
      "Green chillies",
      "Curry leaves",
      "2 cups water",
      "Salt to taste",
      "1 tbsp oil",
    ],
    steps: [
      "Wash and drain the little millet.",
      "Heat oil in a pan and add mustard seeds and urad dal.",
      "Add curry leaves, green chillies and chopped onion.",
      "Add the vegetables and saute for a few minutes.",
      "Pour in water and add salt.",
      "When the water starts boiling, add the millet.",
      "Cover and cook on low heat until the millet is tender.",
      "Fluff gently and serve hot.",
    ],
  },
  {
    title: "Traditional Indian Thali",
    category: "Lunch",
    time: "40 mins",
    prepTime: "15 mins",
    cookTime: "25 mins",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900&q=85",
    description: "A colourful combination of traditional Indian dishes and flavours.",
    ingredients: [
      "2 cups cooked rice",
      "1 cup prepared dal",
      "1 cup seasonal vegetable curry",
      "2 chapatis",
      "1/2 cup curd",
      "Pickle",
      "Fresh coriander",
      "Spices and salt",
    ],
    steps: [
      "Prepare steamed rice and keep it warm.",
      "Cook dal with turmeric, salt and your preferred spices.",
      "Prepare a seasonal vegetable curry with onions and tomatoes.",
      "Make fresh chapatis using wheat flour.",
      "Prepare a small serving of curd and arrange the pickle.",
      "Serve rice, dal, curry and chapatis together on a thali.",
      "Garnish with fresh coriander.",
    ],
  },
  {
    title: "Spiced Herbal Tea",
    category: "Drinks",
    time: "10 mins",
    prepTime: "2 mins",
    cookTime: "8 mins",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=900&q=85",
    description: "A refreshing cup of tea with aromatic herbs and spices.",
    ingredients: [
      "2 cups water",
      "1 tsp tea leaves",
      "2 cardamom pods",
      "Small piece of ginger",
      "2 tulsi leaves",
      "Milk as desired",
      "Sweetener as desired",
    ],
    steps: [
      "Bring water to a boil in a saucepan.",
      "Add crushed cardamom, ginger and tulsi leaves.",
      "Allow the spices to simmer for a few minutes.",
      "Add tea leaves and simmer briefly.",
      "Add milk and sweetener if desired.",
      "Strain into cups and serve warm.",
    ],
  },
  {
    title: "Healthy Millet Bowl",
    category: "Healthy Meals",
    time: "25 mins",
    prepTime: "10 mins",
    cookTime: "15 mins",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=85",
    description: "A wholesome bowl combining grains, vegetables and fresh ingredients.",
    ingredients: [
      "1 cup cooked millet",
      "1/2 avocado",
      "1/2 cup cucumber",
      "1/2 cup cherry tomatoes",
      "1/2 cup boiled chickpeas",
      "Fresh lettuce",
      "Lemon juice",
      "Olive oil",
      "Salt and pepper",
    ],
    steps: [
      "Cook the millet according to the package instructions.",
      "Allow the cooked millet to cool slightly.",
      "Wash and chop the vegetables.",
      "Arrange lettuce, cucumber, tomatoes and chickpeas in a bowl.",
      "Add the cooked millet and sliced avocado.",
      "Drizzle lemon juice and olive oil over the bowl.",
      "Season and serve fresh.",
    ],
  },
  {
    title: "Millet Vegetable Pulao",
    category: "Lunch",
    time: "35 mins",
    prepTime: "10 mins",
    cookTime: "25 mins",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900&q=85",
    description: "Aromatic millet cooked with fresh vegetables and Indian spices.",
    ingredients: [
      "1 cup foxtail millet",
      "1 cup mixed vegetables",
      "1 onion",
      "1 tomato",
      "1 tsp ginger-garlic paste",
      "1/2 tsp garam masala",
      "Whole spices",
      "Salt to taste",
      "2 cups water",
      "1 tbsp oil",
    ],
    steps: [
      "Wash and soak the millet for around 15 minutes.",
      "Heat oil and add whole spices.",
      "Add onion and ginger-garlic paste. Saute well.",
      "Add tomato, vegetables and garam masala.",
      "Add drained millet and mix gently.",
      "Pour in water and add salt.",
      "Cover and cook until the millet is tender and water is absorbed.",
      "Garnish with coriander and serve.",
    ],
  },
  {
    title: "Ragi Idli",
    category: "Breakfast",
    time: "30 mins",
    prepTime: "10 mins",
    cookTime: "20 mins",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=900&q=85",
    description: "Soft and wholesome idlis made with nutritious finger millet flour.",
    ingredients: [
      "1 cup ragi flour",
      "1/2 cup semolina",
      "1/2 cup curd",
      "1/2 tsp fruit salt or eno",
      "Salt to taste",
      "Water as required",
      "Oil for greasing",
    ],
    steps: [
      "Mix ragi flour, semolina, curd and salt.",
      "Add water to make a thick idli batter.",
      "Rest the batter for approximately 10 minutes.",
      "Add fruit salt just before steaming and mix gently.",
      "Grease the idli moulds and pour in the batter.",
      "Steam until the idlis are cooked through.",
      "Allow them to cool slightly and serve with chutney.",
    ],
  },
  {
    title: "Bajra Roti",
    category: "Lunch",
    time: "30 mins",
    prepTime: "10 mins",
    cookTime: "20 mins",
    image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=900&q=85",
    description: "Traditional pearl millet flatbread served with your favourite curry.",
    ingredients: [
      "2 cups bajra flour",
      "Warm water as required",
      "Salt to taste",
      "Ghee for serving (optional)",
    ],
    steps: [
      "Place bajra flour and salt in a mixing bowl.",
      "Add warm water gradually and knead into a soft dough.",
      "Divide the dough into equal portions.",
      "Pat each portion into a round roti using your hands.",
      "Carefully transfer to a hot tawa.",
      "Cook both sides until brown spots appear.",
      "Serve warm with dal, vegetables or ghee.",
    ],
  },
  {
    title: "Millet Vegetable Upma",
    category: "Breakfast",
    time: "25 mins",
    prepTime: "10 mins",
    cookTime: "15 mins",
    image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=900&q=85",
    description: "A delicious vegetable-rich upma prepared with traditional millets.",
    ingredients: [
      "1 cup foxtail millet",
      "1 onion",
      "1/2 cup carrots and peas",
      "Mustard seeds",
      "Curry leaves",
      "Green chilli",
      "2 cups water",
      "Salt",
      "Cooking oil",
    ],
    steps: [
      "Wash the millet and drain excess water.",
      "Heat oil in a pan and add mustard seeds.",
      "Add curry leaves, chilli and chopped onion.",
      "Add carrots and peas and saute briefly.",
      "Add water and salt and bring to a boil.",
      "Stir in the millet.",
      "Cover and cook until soft, then serve.",
    ],
  },
  {
    title: "Masala Chaas",
    category: "Drinks",
    time: "10 mins",
    prepTime: "10 mins",
    cookTime: "0 mins",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=900&q=85",
    description: "A refreshing Indian buttermilk drink flavoured with roasted spices.",
    ingredients: [
      "1 cup plain curd",
      "2 cups chilled water",
      "1/2 tsp roasted cumin powder",
      "A pinch of black salt",
      "Fresh coriander",
      "Mint leaves",
      "A small piece of ginger",
    ],
    steps: [
      "Add curd and chilled water to a blender.",
      "Add roasted cumin powder and black salt.",
      "Add ginger and a few mint leaves.",
      "Blend until smooth and slightly frothy.",
      "Pour into glasses.",
      "Garnish with coriander and serve chilled.",
    ],
  },
  {
    title: "Bajra Moong Dal Khichdi",
    category: "Healthy Meals",
    time: "35 mins",
    prepTime: "10 mins",
    cookTime: "25 mins",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=85",
    description: "A comforting combination of pearl millet, moong dal and spices.",
    ingredients: [
      "1/2 cup bajra",
      "1/4 cup moong dal",
      "1/2 tsp turmeric",
      "1 tsp cumin seeds",
      "1 tomato",
      "1 small onion",
      "Salt to taste",
      "Ghee or oil",
      "Water",
    ],
    steps: [
      "Wash the bajra and moong dal thoroughly.",
      "Soak the bajra beforehand to help it cook evenly.",
      "Heat ghee in a pressure cooker and add cumin seeds.",
      "Add onion and tomato and saute.",
      "Add turmeric, salt, bajra and moong dal.",
      "Add water and pressure cook until tender.",
      "Allow pressure to release and serve warm.",
    ],
  },
  {
    title: "Jowar Vegetable Cheela",
    category: "Breakfast",
    time: "20 mins",
    prepTime: "8 mins",
    cookTime: "12 mins",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=900&q=85",
    description: "Savoury millet pancakes prepared with jowar flour and vegetables.",
    ingredients: [
      "1 cup jowar flour",
      "1 small onion",
      "1/2 cup grated carrot",
      "Green chilli",
      "Coriander leaves",
      "Cumin seeds",
      "Salt",
      "Water",
      "Oil for cooking",
    ],
    steps: [
      "Combine jowar flour, vegetables and spices in a bowl.",
      "Add water gradually to make a smooth batter.",
      "Heat a non-stick tawa and lightly grease it.",
      "Pour the batter and spread into a thin pancake.",
      "Cook until the bottom becomes golden.",
      "Flip and cook the other side.",
      "Serve hot with chutney.",
    ],
  },
  {
    title: "Lemon Millet Rice",
    category: "Lunch",
    time: "25 mins",
    prepTime: "10 mins",
    cookTime: "15 mins",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900&q=85",
    description: "A tangy and aromatic millet preparation with lemon and spices.",
    ingredients: [
      "1 cup cooked millet",
      "2 tbsp lemon juice",
      "1 tsp mustard seeds",
      "1 tbsp peanuts",
      "Curry leaves",
      "Green chillies",
      "1/4 tsp turmeric",
      "Salt",
      "1 tbsp oil",
    ],
    steps: [
      "Cook the millet and allow it to cool.",
      "Heat oil in a pan.",
      "Add mustard seeds and let them splutter.",
      "Add peanuts, curry leaves and green chillies.",
      "Add turmeric and salt.",
      "Add cooked millet and mix gently.",
      "Turn off the heat and add lemon juice.",
      "Mix and serve warm.",
    ],
  },
];

const filters = ["All", "Breakfast", "Lunch", "Drinks", "Healthy Meals"];

function Recipes() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesCategory =
      activeFilter === "All" || recipe.category === activeFilter;

    const matchesSearch =
      recipe.title.toLowerCase().includes(search.toLowerCase()) ||
      recipe.description.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[#fffaf3] text-[#422a1c]">
      {/* Hero */}
      <section className="relative flex min-h-[390px] items-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1800&q=85"
          alt="Fresh ingredients and healthy food"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#28180e]/65" />

        <div className="relative mx-auto w-full max-w-[1250px] px-6 py-20 text-center text-white">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#e9c69f]">
            Cook Naturally, Live Better
          </p>

          <h1 className="font-serif text-5xl font-semibold md:text-7xl">
            Recipes
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/85 md:text-base">
            Discover delicious ways to bring traditional grains, wholesome
            ingredients and authentic flavours into your everyday meals.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-[1250px] px-6 py-16 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a16b43]">
          From Our Kitchen
        </p>

        <h2 className="mt-4 font-serif text-3xl md:text-4xl">
          Good Food Begins With Good Ingredients
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#806b5b]">
          Explore recipes inspired by traditional Indian kitchens. From
          everyday meals to refreshing drinks, find ideas to make cooking
          enjoyable with Vayurdham ingredients.
        </p>
      </section>

      {/* Search and Filters */}
      <section className="mx-auto max-w-[1250px] px-6 pb-20">
        <div className="mb-10 flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex flex-wrap justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-3 text-xs font-semibold uppercase tracking-wider transition ${
                  activeFilter === filter
                    ? "bg-[#60341f] text-white"
                    : "border border-[#d8c6b4] text-[#60341f] hover:bg-[#60341f] hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="flex w-full items-center border-b border-[#bca38e] px-2 py-3 md:w-64">
            <Search size={18} className="text-[#8d725d]" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search recipes..."
              className="ml-3 w-full bg-transparent text-sm outline-none placeholder:text-[#9b8878]"
            />
          </div>
        </div>

        {/* Recipe Cards */}
        {filteredRecipes.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRecipes.map((recipe) => (
              <article
                key={recipe.title}
                className="group overflow-hidden bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 bg-[#fffaf3] px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[#60341f]">
                    {recipe.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="mb-4 flex items-center gap-2 text-xs text-[#947a65]">
                    <Clock3 size={15} />
                    {recipe.time}
                  </div>

                  <h3 className="font-serif text-2xl">
                    {recipe.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#806b5b]">
                    {recipe.description}
                  </p>

                  <button
                    onClick={() => setSelectedRecipe(recipe)}
                    className="mt-6 inline-flex items-center gap-3 border-b border-[#8b5736] pb-2 text-xs font-bold uppercase tracking-widest text-[#60341f] transition hover:gap-5"
                  >
                    View Recipe
                    <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-[#806b5b]">
            No recipes found. Try another search.
          </p>
        )}
      </section>

      {/* Recipe Details Modal */}
      {selectedRecipe && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => setSelectedRecipe(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-[#fffaf3] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Image */}
            <div className="relative h-56 sm:h-72">
              <img
                src={selectedRecipe.image}
                alt={selectedRecipe.title}
                className="h-full w-full object-cover"
              />

              <button
                onClick={() => setSelectedRecipe(null)}
                aria-label="Close recipe"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#60341f] shadow-lg transition hover:bg-[#f0e4d5]"
              >
                <X size={20} />
              </button>

              <span className="absolute bottom-4 left-4 bg-[#fffaf3] px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[#60341f]">
                {selectedRecipe.category}
              </span>
            </div>

            <div className="p-6 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a16b43]">
                Vayurdham Kitchen
              </p>

              <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
                {selectedRecipe.title}
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#806b5b]">
                {selectedRecipe.description}
              </p>

              {/* Cooking Time */}
              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-[#e6d9ca] py-5">
                <div className="flex items-center gap-3">
                  <Clock3 className="text-[#9a704b]" size={21} />

                  <div>
                    <p className="text-xs text-[#806b5b]">
                      Preparation Time
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {selectedRecipe.prepTime}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <CookingPot className="text-[#9a704b]" size={21} />

                  <div>
                    <p className="text-xs text-[#806b5b]">
                      Cooking Time
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {selectedRecipe.cookTime}
                    </p>
                  </div>
                </div>
              </div>

              {/* Ingredients */}
              <section className="mt-8">
                <div className="flex items-center gap-3">
                  <ChefHat size={22} className="text-[#9a704b]" />

                  <h3 className="font-serif text-2xl">
                    Ingredients
                  </h3>
                </div>

                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {selectedRecipe.ingredients.map((ingredient, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm text-[#655648]"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-[#9a704b]"
                      />
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Preparation Steps */}
              <section className="mt-10">
                <div className="flex items-center gap-3">
                  <CookingPot size={22} className="text-[#9a704b]" />

                  <h3 className="font-serif text-2xl">
                    How to Prepare
                  </h3>
                </div>

                <div className="mt-6 space-y-5">
                  {selectedRecipe.steps.map((step, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#60341f] text-xs font-semibold text-white">
                        {index + 1}
                      </div>

                      <p className="pt-1 text-sm leading-7 text-[#655648]">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <button
                onClick={() => setSelectedRecipe(null)}
                className="mt-10 w-full bg-[#60341f] px-6 py-4 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#8b5a39]"
              >
                Back to Recipes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Banner */}
      <section className="bg-[#60341f] px-6 py-16 text-center text-white">
        <h2 className="font-serif text-3xl md:text-4xl">
          Bring Nature to Your Kitchen
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/75">
          Explore the Vayurdham collection and discover ingredients for your
          everyday cooking.
        </p>

        <Link
          to="/shop"
          className="mt-8 inline-flex items-center gap-3 bg-[#f5e5d1] px-8 py-4 text-xs font-bold uppercase tracking-widest text-[#51301c] transition hover:bg-white"
        >
          Explore Products
          <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  );
}

export default Recipes;
