
import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";

const CartContext = createContext();

const products = [
  {
    id: 1,
    name: "Elegant Ceramic Vase",
    category: "Home Decor",
    price: 499,
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=700",
    description: "A timeless accent for your living space.",
  },
  {
    id: 2,
    name: "Modern Table Lamp",
    category: "Lighting",
    price: 799,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700",
    description: "Soft lighting with a contemporary finish.",
  },
  {
    id: 3,
    name: "Minimal Lounge Chair",
    category: "Furniture",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700",
    description: "Comfort and simplicity for your home.",
  },
  {
    id: 4,
    name: "Kitchen Essentials",
    category: "Kitchen",
    price: 599,
    image:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=700",
    description: "Useful essentials for everyday cooking.",
  },
  {
    id: 5,
    name: "Decorative Storage",
    category: "Storage",
    price: 349,
    image:
      "https://images.unsplash.com/photo-1593085260707-5377ba37f868?w=700",
    description: "Keep your everyday spaces organised.",
  },
  {
    id: 6,
    name: "Home Accessories",
    category: "Home Decor",
    price: 999,
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700",
    description: "Thoughtful details for a beautiful home.",
  },
  {
    id: 7,
    name: "Premium Headphones",
    category: "Lifestyle",
    price: 1299,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
    description: "Everyday sound with a clean design.",
  },
  {
    id: 8,
    name: "Essential Tool Set",
    category: "Tools",
    price: 899,
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=700",
    description: "Practical tools for everyday projects.",
  },
];

const categories = [
  "All Products",
  "Home Decor",
  "Lighting",
  "Furniture",
  "Kitchen",
  "Storage",
  "Lifestyle",
  "Tools",
];

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.find(
        (item) => item.id === action.product.id
      );

      if (existing) {
        return state.map((item) =>
          item.id === action.product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...state, { ...action.product, quantity: 1 }];
    }

    case "INCREASE":
      return state.map((item) =>
        item.id === action.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

    case "DECREASE":
      return state
        .map((item) =>
          item.id === action.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);

    case "REMOVE":
      return state.filter((item) => item.id !== action.id);

    case "CLEAR":
      return [];

    default:
      return state;
  }
}

function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(
    cartReducer,
    [],
    () => {
      try {
        return JSON.parse(localStorage.getItem("mr-diy-cart")) || [];
      } catch {
        return [];
      }
    }
  );

  useEffect(() => {
    localStorage.setItem("mr-diy-cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

function useCart() {
  return useContext(CartContext);
}

function Storefront() {
  const { cart, dispatch } = useCart();
  const [selectedCategory, setSelectedCategory] =
    useState("All Products");
  const [search, setSearch] = useState("");
  const [showCart, setShowCart] = useState(false);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All Products" ||
      product.category === selectedCategory;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.18;
  const grandTotal = subtotal + tax;

  const money = (amount) =>
    `₹${amount.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#302B25]">

      {/* Announcement bar */}
      <div className="bg-[#302B25] py-2 text-center text-xs tracking-[2px] text-[#F5EBDD]">
        THOUGHTFUL FINDS FOR EVERYDAY LIVING
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#E9E0D3] bg-[#F8F6F1]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5">

          <a href="#" className="shrink-0">
            <h1 className="text-2xl font-semibold tracking-[3px]">
              MR <span className="text-[#A8895D]">DIY.</span>
            </h1>
            <p className="mt-1 text-[9px] tracking-[3px] text-[#82776A]">
              MAKE YOUR SPACE YOURS
            </p>
          </a>

          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a href="#home" className="transition hover:text-[#A8895D]">
              Home
            </a>
            <a href="#categories" className="transition hover:text-[#A8895D]">
              Categories
            </a>
            <a href="#products" className="transition hover:text-[#A8895D]">
              Shop
            </a>
            <a href="#footer" className="transition hover:text-[#A8895D]">
              About
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowCart(!showCart)}
              className="relative border border-[#D8C7AC] px-4 py-2 text-sm transition hover:bg-[#EAE1D3]"
            >
              My Cart
              <span className="ml-2 font-semibold text-[#A8895D]">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero section */}
      <section
        id="home"
        className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:py-20"
      >
        <div className="max-w-xl">
          <p className="mb-5 text-xs font-semibold tracking-[4px] text-[#A8895D]">
            SIMPLE LIVING, BEAUTIFULLY DONE
          </p>

          <h2 className="text-4xl font-light leading-tight tracking-tight md:text-6xl">
            Little details.
            <br />
            <span className="font-semibold">
              Beautiful spaces.
            </span>
          </h2>

          <p className="mt-6 max-w-md text-base leading-8 text-[#786F64]">
            Discover thoughtfully selected essentials for your
            home, lifestyle and everyday needs.
          </p>

          <a
            href="#products"
            className="mt-8 inline-block bg-[#A8895D] px-8 py-4 text-xs font-semibold tracking-[2px] text-white transition hover:bg-[#8E714A]"
          >
            EXPLORE COLLECTION
          </a>

          <div className="mt-12 flex gap-10 border-t border-[#E2D8CA] pt-6">
            <div>
              <p className="text-xl font-semibold">Quality</p>
              <p className="mt-1 text-xs text-[#82776A]">
                Everyday essentials
              </p>
            </div>
            <div>
              <p className="text-xl font-semibold">Style</p>
              <p className="mt-1 text-xs text-[#82776A]">
                Thoughtful design
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200"
            alt="Elegant modern home interior"
            className="h-[350px] w-full object-cover md:h-[500px]"
          />
          <div className="absolute bottom-5 left-5 bg-[#F8F6F1] px-6 py-4">
            <p className="text-xs tracking-[2px] text-[#A8895D]">
              THE EVERYDAY EDIT
            </p>
            <p className="mt-1 text-lg font-medium">
              Designed for living
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="bg-[#EEE8DE] px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 text-center">
            <p className="text-xs tracking-[3px] text-[#A8895D]">
              EXPLORE OUR COLLECTION
            </p>
            <h2 className="mt-3 text-3xl font-medium">
              Shop by category
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {[
              {
                name: "Home Decor",
                image: "photo-1616486338812-3dadae4b4ace",
              },
              {
                name: "Lighting",
                image: "photo-1507473885765-e6ed057f782c",
              },
              {
                name: "Furniture",
                image: "photo-1505693416388-ac5ce068fe85",
              },
              {
                name: "Kitchen",
                image: "photo-1556911220-e15b29be8c8f",
              },
              {
                name: "Storage",
                image: "photo-1593085260707-5377ba37f868",
              },
            ].map((category) => (
              <button
                key={category.name}
                onClick={() => {
                  setSelectedCategory(category.name);
                  document
                    .getElementById("products")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group text-left"
              >
                <div className="overflow-hidden bg-white">
                  <img
                    src={`https://images.unsplash.com/${category.image}?w=500`}
                    alt={category.name}
                    className="h-36 w-full object-cover transition duration-500 group-hover:scale-105 md:h-44"
                  />
                </div>
                <p className="mt-3 text-center text-sm font-medium">
                  {category.name}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs tracking-[3px] text-[#A8895D]">
              MADE FOR EVERYDAY
            </p>
            <h2 className="mt-3 text-3xl font-medium">
              Discover our products
            </h2>
            <p className="mt-2 text-sm text-[#82776A]">
              Practical finds, beautiful details.
            </p>
          </div>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full border border-[#D9CEBE] bg-transparent px-4 py-3 text-sm outline-none focus:border-[#A8895D] md:w-64"
          />
        </div>

        {/* Category filters */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`shrink-0 px-4 py-2 text-xs transition ${
                selectedCategory === category
                  ? "bg-[#A8895D] text-white"
                  : "border border-[#D9CEBE] text-[#62584D] hover:bg-[#EEE8DE]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group border border-[#E9E0D3] bg-white p-3 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative overflow-hidden bg-[#F1EDE6]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 bg-[#F8F6F1] px-3 py-1 text-[10px] tracking-wider text-[#8E714A]">
                  FEATURED
                </span>
              </div>

              <div className="px-2 pb-2 pt-4">
                <p className="text-[10px] uppercase tracking-[2px] text-[#A8895D]">
                  {product.category}
                </p>

                <h3 className="mt-2 text-base font-medium">
                  {product.name}
                </h3>

                <p className="mt-2 min-h-10 text-xs leading-5 text-[#82776A]">
                  {product.description}
                </p>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <p className="text-lg font-semibold">
                    {money(product.price)}
                  </p>

                  <button
                    onClick={() =>
                      dispatch({
                        type: "ADD_ITEM",
                        product,
                      })
                    }
                    className="bg-[#302B25] px-4 py-3 text-xs tracking-wide text-white transition hover:bg-[#A8895D]"
                  >
                    ADD TO CART
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="py-16 text-center text-[#82776A]">
            No products found. Try another search.
          </p>
        )}
      </section>

      {/* Cart */}
      <section
        id="cart"
        className="scroll-mt-24 bg-[#EEE8DE] px-5 py-16"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs tracking-[3px] text-[#A8895D]">
                YOUR SELECTION
              </p>
              <h2 className="mt-2 text-3xl font-medium">
                Shopping cart
              </h2>
            </div>

            <span className="text-sm text-[#82776A]">
              {cartCount} items
            </span>
          </div>

          {cart.length === 0 ? (
            <div className="bg-[#F8F6F1] px-5 py-16 text-center">
              <h3 className="text-xl font-medium">
                Your cart is currently empty
              </h3>
              <p className="mt-3 text-sm text-[#82776A]">
                Explore our collection and find something you love.
              </p>
              <a
                href="#products"
                className="mt-6 inline-block bg-[#A8895D] px-7 py-3 text-xs tracking-wider text-white hover:bg-[#8E714A]"
              >
                START SHOPPING
              </a>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center gap-4 bg-[#F8F6F1] p-4 sm:flex-nowrap"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-24 w-24 object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="mt-1 text-sm text-[#A8895D]">
                        {money(item.price)}
                      </p>

                      <div className="mt-3 flex items-center gap-3">
                        <button
                          onClick={() =>
                            dispatch({
                              type: "DECREASE",
                              id: item.id,
                            })
                          }
                          className="h-7 w-7 border border-[#D9CEBE]"
                        >
                          -
                        </button>

                        <span className="text-sm">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            dispatch({
                              type: "INCREASE",
                              id: item.id,
                            })
                          }
                          className="h-7 w-7 border border-[#D9CEBE]"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-semibold">
                        {money(item.price * item.quantity)}
                      </p>
                      <button
                        onClick={() =>
                          dispatch({
                            type: "REMOVE",
                            id: item.id,
                          })
                        }
                        className="mt-3 text-xs text-[#A15C4C] underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order summary */}
              <div className="h-fit bg-[#F8F6F1] p-6">
                <h3 className="border-b border-[#E9E0D3] pb-4 text-xl font-medium">
                  Order summary
                </h3>

                <div className="mt-5 space-y-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#82776A]">Subtotal</span>
                    <span>{money(subtotal)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-[#82776A]">Tax (18%)</span>
                    <span>{money(tax)}</span>
                  </div>

                  <div className="flex justify-between border-t border-[#E9E0D3] pt-5 text-base font-semibold">
                    <span>Grand Total</span>
                    <span className="text-[#A8895D]">
                      {money(grandTotal)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => alert("Thank you! This is a demo checkout.")}
                  className="mt-7 w-full bg-[#A8895D] py-4 text-xs font-semibold tracking-[2px] text-white transition hover:bg-[#8E714A]"
                >
                  PROCEED TO CHECKOUT
                </button>

                <button
                  onClick={() => dispatch({ type: "CLEAR" })}
                  className="mt-4 w-full py-2 text-xs text-[#A15C4C] underline"
                >
                  Clear cart
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="bg-[#302B25] px-5 py-14 text-[#F8F6F1]">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <h2 className="text-2xl font-semibold tracking-[3px]">
              MR <span className="text-[#C6A879]">DIY.</span>
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-7 text-[#C7BEB1]">
              Bringing together practical essentials and
              thoughtful designs for everyday living.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-[#C6A879]">
              QUICK LINKS
            </h3>
            <div className="space-y-3 text-sm text-[#C7BEB1]">
              <p><a href="#home" className="hover:text-white">Home</a></p>
              <p><a href="#categories" className="hover:text-white">Categories</a></p>
              <p><a href="#products" className="hover:text-white">Shop Products</a></p>
              <p><a href="#cart" className="hover:text-white">Shopping Cart</a></p>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-[#C6A879]">
              CUSTOMER CARE
            </h3>
            <div className="space-y-3 text-sm text-[#C7BEB1]">
              <p>Help & Support</p>
              <p>Shipping Information</p>
              <p>Returns & Exchanges</p>
              <p>Privacy Policy</p>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-[#C6A879]">
              STAY CONNECTED
            </h3>
            <p className="text-sm leading-7 text-[#C7BEB1]">
              Discover new collections and everyday inspiration.
            </p>
            <p className="mt-4 text-sm text-[#C7BEB1]">
              MR DIY — Online Store Project
            </p>
          </div>

        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-[#51483E] pt-6 text-center text-xs tracking-wider text-[#C7BEB1]">
          © 2026 MR DIY. All rights reserved. College Project Demo.
        </div>
      </footer>

      {/* Cart quick panel */}
      {showCart && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
          <div className="h-full w-full max-w-sm overflow-y-auto bg-[#F8F6F1] p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E9E0D3] pb-5">
              <h2 className="text-xl font-semibold">Your Cart ({cartCount})</h2>
              <button
                onClick={() => setShowCart(false)}
                className="text-2xl text-[#82776A]"
                aria-label="Close cart"
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="py-12 text-center text-sm text-[#82776A]">
                Your cart is empty.
              </p>
            ) : (
              <div className="mt-5 space-y-5">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 object-cover"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="mt-1 text-sm text-[#A8895D]">
                        {money(item.price)} × {item.quantity}
                      </p>
                    </div>
                  </div>
                ))}

                <div className="border-t border-[#E9E0D3] pt-5">
                  <p className="flex justify-between font-semibold">
                    <span>Total</span>
                    <span>{money(grandTotal)}</span>
                  </p>
                  <a
                    href="#cart"
                    onClick={() => setShowCart(false)}
                    className="mt-5 block bg-[#A8895D] py-3 text-center text-xs tracking-wider text-white"
                  >
                    VIEW FULL CART
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Storefront />
    </CartProvider>
  );
}



