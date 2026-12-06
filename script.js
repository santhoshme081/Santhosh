const photos = {
  dosa: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
  idli: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
  rice: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
  bowl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
  biryani: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80",
  coffee: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",
  burger: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
  fries: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
  cake: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
};

function dish(id, name, description, category, price, photo, alt) {
  return { id, name, description, category, price, photo, alt };
}

const restaurants = [
  {
    id: "mtr",
    name: "MTR",
    location: "South Indian · Lalbagh Road",
    menu: [
      dish("mtr-masala-dosa", "Masala dosa", "Crisp rice crepe with spiced potato and coconut chutney.", "Breakfast", 120, photos.dosa, "Golden dosa served with chutney"),
      dish("mtr-rava-idli", "Rava idli", "Steamed semolina idli with cashews and a little ghee.", "Breakfast", 90, photos.idli, "A traditional South Indian meal with idli"),
      dish("mtr-bisi-bele-bath", "Bisi bele bath", "A comforting rice and lentil dish with vegetables.", "Meals", 150, photos.bowl, "A warm bowl of rice and vegetables"),
      dish("mtr-filter-coffee", "Filter coffee", "South Indian filter coffee, served hot.", "Drinks", 45, photos.coffee, "A cup of freshly brewed coffee"),
    ],
  },
  {
    id: "vidyarthi-bhavan",
    name: "Vidyarthi Bhavan",
    location: "Dosa · Basavanagudi",
    menu: [
      dish("vb-masala-dosa", "Masala dosa", "A crisp, buttery dosa with a savory potato filling.", "Breakfast", 110, photos.dosa, "Golden dosa served with chutney"),
      dish("vb-khara-bath", "Khara bath", "Soft, savory semolina cooked with vegetables and spices.", "Breakfast", 85, photos.bowl, "A savory breakfast bowl"),
      dish("vb-idli-vada", "Idli vada", "Steamed idli and a crisp lentil vada with chutney.", "Breakfast", 95, photos.idli, "A South Indian plate with idli and sides"),
      dish("vb-filter-coffee", "Filter coffee", "A classic South Indian coffee to round things off.", "Drinks", 45, photos.coffee, "A cup of freshly brewed coffee"),
    ],
  },
  {
    id: "ctr",
    name: "CTR — Shri Sagar",
    location: "South Indian · Malleshwaram",
    menu: [
      dish("ctr-benne-masala-dosa", "Benne masala dosa", "Golden, buttery dosa with a spiced potato center.", "Breakfast", 130, photos.dosa, "Golden dosa served with chutney"),
      dish("ctr-benne-dosa", "Benne dosa", "A crisp-edged dosa finished with cultured butter.", "Breakfast", 110, photos.idli, "South Indian breakfast served on a plate"),
      dish("ctr-idli-vada", "Idli vada", "Soft idli and savory vada with coconut chutney.", "Breakfast", 95, photos.idli, "A South Indian plate with idli and sides"),
      dish("ctr-coffee", "South Indian coffee", "Freshly brewed filter coffee, served hot.", "Drinks", 45, photos.coffee, "A cup of freshly brewed coffee"),
    ],
  },
  {
    id: "nagarjuna",
    name: "Nagarjuna",
    location: "Andhra cuisine · Residency Road",
    menu: [
      dish("nagarjuna-andhra-meals", "Andhra meals", "A generous thali with rice, curries, and traditional sides.", "Meals", 360, photos.bowl, "A generous Indian meal with rice and sides"),
      dish("nagarjuna-chicken-biryani", "Chicken biryani", "Fragrant rice layered with spiced chicken.", "Biryani", 340, photos.biryani, "A bowl of aromatic biryani"),
      dish("nagarjuna-chilli-chicken", "Chilli chicken", "A spicy, savory Andhra-style chicken starter.", "Starters", 310, photos.rice, "A spicy chicken dish served with rice"),
      dish("nagarjuna-veg-meals", "Vegetarian meals", "Rice, seasonal vegetable curries, and homestyle sides.", "Meals", 280, photos.bowl, "A vegetarian meal with rice and vegetables"),
    ],
  },
  {
    id: "meghana",
    name: "Meghana Foods",
    location: "Biryani · Indiranagar",
    menu: [
      dish("meghana-chicken-biryani", "Boneless chicken biryani", "Aromatic rice with tender, spice-marinated chicken.", "Biryani", 350, photos.biryani, "A bowl of aromatic biryani"),
      dish("meghana-special-biryani", "Special chicken biryani", "A generous serving of flavorful chicken and rice.", "Biryani", 390, photos.rice, "A spiced chicken and rice dish"),
      dish("meghana-paneer-biryani", "Paneer biryani", "Fragrant biryani rice with paneer and warming spices.", "Biryani", 290, photos.bowl, "A vegetarian bowl with rice and vegetables"),
      dish("meghana-chicken-65", "Chicken 65", "Crisp, spice-coated chicken bites with curry leaves.", "Starters", 300, photos.rice, "A spicy chicken starter"),
    ],
  },
  {
    id: "truffles",
    name: "Truffles",
    location: "Burgers · St. Marks Road",
    menu: [
      dish("truffles-cheeseburger", "All American cheeseburger", "A juicy burger with cheddar, lettuce, and house sauce.", "Burgers", 380, photos.burger, "A cheeseburger with lettuce and tomato"),
      dish("truffles-chicken-burger", "Classic chicken burger", "Crisp chicken, fresh lettuce, and a toasted bun.", "Burgers", 340, photos.burger, "A chicken burger served in a toasted bun"),
      dish("truffles-loaded-fries", "Loaded fries", "Golden fries with a generous savory topping.", "Sides", 190, photos.fries, "Golden, crispy french fries"),
      dish("truffles-brownie", "Chocolate brownie", "A rich chocolate treat, served warm.", "Desserts", 180, photos.cake, "A rich chocolate dessert"),
    ],
  },
];

const storageKey = "bengaluru-table-orders-v1";
const deliveryFee = 39;
const freeDeliveryThreshold = 499;
const menuGrid = document.querySelector("#menu-grid");
const cartItems = document.querySelector("#cart-items");
const emptyCart = document.querySelector("#empty-cart");
const cartSummary = document.querySelector("#cart-summary");
const searchInput = document.querySelector("#menu-search");
const categoryFilters = document.querySelector("#category-filters");
const restaurantsList = document.querySelector(".favorites-list");
const headerCartCount = document.querySelector("#header-cart-count");
const orderItemCount = document.querySelector("#order-item-count");
const deliveryHint = document.querySelector("#delivery-hint");
const checkoutButton = document.querySelector("#checkout-button");
const toast = document.querySelector("#order-toast");
const menuSection = document.querySelector("#menu");
const chatPanel = document.querySelector("#chat-panel");
const chatLauncher = document.querySelector("#chat-launcher");
const chatClose = document.querySelector("#chat-close");
const chatMessages = document.querySelector("#chat-messages");
const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
let selectedRestaurantId = "mtr";
let activeCategory = "All";
let toastTimeout;

function getRestaurant(id = selectedRestaurantId) {
  return restaurants.find((restaurant) => restaurant.id === id);
}

function formatPrice(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function loadCarts() {
  const carts = Object.fromEntries(restaurants.map((restaurant) => [restaurant.id, {}]));

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return carts;

    restaurants.forEach((restaurant) => {
      const savedCart = saved[restaurant.id];
      if (!savedCart || typeof savedCart !== "object" || Array.isArray(savedCart)) return;
      const dishIds = new Set(restaurant.menu.map((item) => item.id));
      carts[restaurant.id] = Object.fromEntries(
        Object.entries(savedCart).filter(([id, quantity]) =>
          dishIds.has(id) && Number.isSafeInteger(quantity) && quantity > 0
        )
      );
    });
  } catch (error) {
    console.warn("Could not load saved orders.", error);
  }

  return carts;
}

let carts = loadCarts();

function getCurrentCart() {
  return carts[selectedRestaurantId];
}

function saveCarts() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(carts));
  } catch (error) {
    console.warn("Could not save the order.", error);
  }
}

function createDishCard(item) {
  const card = document.createElement("article");
  card.className = "dish-card";

  const imageWrap = document.createElement("div");
  imageWrap.className = "dish-image-wrap";

  const image = document.createElement("img");
  image.className = "dish-image";
  image.src = item.photo;
  image.alt = item.alt;
  image.loading = "lazy";
  image.addEventListener("error", () => {
    image.hidden = true;
    imageWrap.classList.add("image-missing");
  }, { once: true });

  const tag = document.createElement("span");
  tag.className = "dish-tag";
  tag.textContent = "Sample menu";
  imageWrap.append(image, tag);

  const body = document.createElement("div");
  body.className = "dish-card-body";

  const meta = document.createElement("div");
  meta.className = "dish-meta";
  const category = document.createElement("span");
  category.textContent = item.category;
  meta.append(category);

  const title = document.createElement("h3");
  title.textContent = item.name;
  const description = document.createElement("p");
  description.className = "dish-description";
  description.textContent = item.description;

  const footer = document.createElement("div");
  footer.className = "dish-card-footer";
  const price = document.createElement("span");
  price.className = "dish-price";
  price.textContent = formatPrice(item.price);
  const addButton = document.createElement("button");
  addButton.className = "add-to-order";
  addButton.type = "button";
  addButton.textContent = "Add to order";
  addButton.setAttribute("aria-label", `Add ${item.name} from ${getRestaurant().name} to your order`);
  addButton.addEventListener("click", () => addToCart(item.id));
  footer.append(price, addButton);

  body.append(meta, title, description, footer);
  card.append(imageWrap, body);
  return card;
}

function renderCategories() {
  const restaurant = getRestaurant();
  const categories = ["All", ...new Set(restaurant.menu.map((item) => item.category))];
  categoryFilters.replaceChildren();
  categoryFilters.setAttribute("aria-label", `Filter ${restaurant.name} menu by category`);

  categories.forEach((category) => {
    const button = document.createElement("button");
    const isSelected = category === activeCategory;
    button.className = `category-chip${isSelected ? " is-selected" : ""}`;
    button.type = "button";
    button.dataset.category = category;
    button.textContent = category === "All" ? "All dishes" : category;
    button.setAttribute("aria-pressed", String(isSelected));
    categoryFilters.append(button);
  });
}

function renderMenu() {
  const restaurant = getRestaurant();
  const query = searchInput.value.trim().toLocaleLowerCase();
  const filteredMenu = restaurant.menu.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = `${item.name} ${item.description} ${item.category}`
      .toLocaleLowerCase()
      .includes(query);
    return matchesCategory && matchesSearch;
  });

  menuGrid.replaceChildren();
  if (filteredMenu.length === 0) {
    const message = document.createElement("p");
    message.className = "no-results";
    message.textContent = "No dishes match that search. Try another name or category.";
    menuGrid.append(message);
    return;
  }

  filteredMenu.forEach((item) => menuGrid.append(createDishCard(item)));
}

function getCartTotals() {
  const cart = getCurrentCart();
  const restaurant = getRestaurant();
  const itemCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  const subtotal = restaurant.menu.reduce((total, item) => total + item.price * (cart[item.id] || 0), 0);
  const delivery = subtotal === 0 || subtotal >= freeDeliveryThreshold ? 0 : deliveryFee;
  return { itemCount, subtotal, delivery, total: subtotal + delivery };
}

function createQuantityButton(label, action, id, symbol) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = symbol;
  button.dataset.cartAction = action;
  button.dataset.id = id;
  button.setAttribute("aria-label", label);
  return button;
}

function renderCart() {
  const restaurant = getRestaurant();
  const cart = getCurrentCart();
  const { itemCount, subtotal, delivery, total } = getCartTotals();
  cartItems.replaceChildren();
  headerCartCount.textContent = String(itemCount);
  orderItemCount.textContent = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;
  document.querySelector("#order-restaurant-name").textContent = restaurant.name;
  emptyCart.hidden = itemCount > 0;
  cartItems.hidden = itemCount === 0;
  cartSummary.hidden = itemCount === 0;
  checkoutButton.disabled = itemCount === 0;

  if (itemCount === 0) return;

  restaurant.menu.filter((item) => cart[item.id]).forEach((item) => {
    const quantity = cart[item.id];
    const row = document.createElement("li");
    row.className = "cart-item";

    const image = document.createElement("img");
    image.className = "cart-item-image";
    image.src = item.photo;
    image.alt = "";

    const details = document.createElement("div");
    const name = document.createElement("span");
    name.className = "cart-item-name";
    name.textContent = item.name;
    const price = document.createElement("span");
    price.className = "cart-item-price";
    price.textContent = `${formatPrice(item.price)} each · ${formatPrice(item.price * quantity)}`;
    details.append(name, price);

    const controls = document.createElement("div");
    controls.className = "quantity-controls";
    controls.append(createQuantityButton(`Remove one ${item.name}`, "decrease", item.id, "−"));
    const quantityLabel = document.createElement("span");
    quantityLabel.textContent = String(quantity);
    quantityLabel.setAttribute("aria-label", `Quantity ${quantity}`);
    controls.append(quantityLabel, createQuantityButton(`Add one ${item.name}`, "increase", item.id, "+"));

    row.append(image, details, controls);
    cartItems.append(row);
  });

  deliveryHint.textContent = delivery === 0
    ? "Complimentary delivery on this sample order."
    : `Add ${formatPrice(freeDeliveryThreshold - subtotal)} more for complimentary delivery.`;
  document.querySelector("#cart-subtotal").textContent = formatPrice(subtotal);
  document.querySelector("#cart-delivery").textContent = delivery === 0 ? "On us" : formatPrice(delivery);
  document.querySelector("#cart-total").textContent = formatPrice(total);
  document.querySelector("#checkout-total").textContent = formatPrice(total);
}

function renderRestaurantSelection() {
  const restaurant = getRestaurant();
  restaurantsList.querySelectorAll("[data-restaurant]").forEach((button) => {
    const isSelected = button.dataset.restaurant === selectedRestaurantId;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });

  document.querySelector("#selected-restaurant-name").textContent = restaurant.name;
  document.querySelector("#menu-eyebrow").textContent = `${restaurant.name.toUpperCase()} · SAMPLE MENU`;
  document.querySelector("#menu-subtitle").textContent = restaurant.location;
}

function selectRestaurant(id) {
  if (!getRestaurant(id)) return;

  selectedRestaurantId = id;
  activeCategory = "All";
  searchInput.value = "";
  renderRestaurantSelection();
  renderCategories();
  renderMenu();
  renderCart();
  menuSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function addToCart(id) {
  const item = getRestaurant().menu.find((entry) => entry.id === id);
  if (!item) return;

  const cart = getCurrentCart();
  cart[id] = (cart[id] || 0) + 1;
  saveCarts();
  renderCart();
  showToast(`${item.name} added to your ${getRestaurant().name} order.`);
}

function showToast(message) {
  window.clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimeout = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2800);
}

function addChatMessage(message, sender) {
  const bubble = document.createElement("div");
  bubble.className = `chat-message ${sender}-message`;
  bubble.textContent = message;
  chatMessages.append(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function findMentionedDish(query, preferredRestaurantId) {
  const ignoredWords = new Set([
    "what", "when", "where", "which", "how", "much", "price", "cost", "have",
    "does", "there", "menu", "show", "recommend", "order", "from", "about",
    "can", "tell", "me", "get", "for", "the", "is", "are", "item", "dish",
  ]);
  const words = query.split(/[^a-z0-9]+/).filter((word) => word.length > 2 && !ignoredWords.has(word));
  const orderedRestaurants = [
    getRestaurant(preferredRestaurantId),
    ...restaurants.filter((place) => place.id !== preferredRestaurantId),
  ];

  for (const place of orderedRestaurants) {
    const exactItem = place.menu.find((item) => query.includes(item.name.toLocaleLowerCase()));
    if (exactItem) return { restaurant: place, item: exactItem };
  }

  for (const place of orderedRestaurants) {
    const matchingItem = place.menu.find((item) =>
      item.name.toLocaleLowerCase().split(/\s+/).some((word) => word.length > 3 && words.includes(word))
    );
    if (matchingItem) return { restaurant: place, item: matchingItem };
  }

  return null;
}

function getAssistantAnswer(question) {
  const query = question.toLocaleLowerCase().replace(/[’']/g, "").trim();
  const restaurant = getRestaurant();
  const restaurantMentioned = restaurants.find((place) => {
    const aliases = [place.name.toLocaleLowerCase(), place.id.replace(/-/g, " ")];
    if (place.id === "mtr") aliases.push("mavalli tiffin rooms");
    if (place.id === "ctr") aliases.push("ctr", "shri sagar");
    if (place.id === "meghana") aliases.push("meghana foods");
    return aliases.some((alias) => query.includes(alias));
  });

  if (/^(hi|hello|hey|good morning|good evening)\b/.test(query)) {
    return "Hello! I can help with restaurant menus, sample dish prices, and your current cart. What would you like to know?";
  }

  if (/(which|what|list|show).*(restaurant|places)|restaurants|nearby places/.test(query)) {
    return `Try ${restaurants.map((place) => `${place.name} (${place.location.split(" · ")[1]})`).join(", ")}. Choose a restaurant above to see its sample menu.`;
  }

  if (restaurantMentioned) {
    if (restaurantMentioned.id !== selectedRestaurantId) {
      selectRestaurant(restaurantMentioned.id);
    }

    if (/where|location|address|located/.test(query)) {
      return `${restaurantMentioned.name} is listed here as ${restaurantMentioned.location}. Please check the restaurant directly for a verified address.`;
    }
    if (/open|hours|timing|closing/.test(query)) {
      return `I don’t have verified opening hours for ${restaurantMentioned.name}. Please check with the restaurant directly.`;
    }
    if (/cart|my order|checkout|total|subtotal/.test(query)) {
      const { itemCount, subtotal, delivery, total } = getCartTotals();
      if (itemCount === 0) {
        return `Your ${restaurantMentioned.name} cart is empty. Add a dish from the selected sample menu to get started.`;
      }
      return `Your ${restaurantMentioned.name} cart has ${itemCount} ${itemCount === 1 ? "item" : "items"}: subtotal ${formatPrice(subtotal)}, sample delivery ${formatPrice(delivery)}, total ${formatPrice(total)}. Checkout is only a demo and won’t send the order.`;
    }

    const mentionedDish = findMentionedDish(query, restaurantMentioned.id);
    if (mentionedDish) {
      return `${mentionedDish.item.name}: ${mentionedDish.item.description} Sample price: ${formatPrice(mentionedDish.item.price)}.`;
    }

    return `${restaurantMentioned.name}'s sample menu is selected. It includes ${restaurantMentioned.menu.map((item) => `${item.name} (${formatPrice(item.price)})`).join(", ")}. Menu items and prices are illustrative.`;
  }

  if (/opening hours|open now|timing|hours|closing/.test(query)) {
    return "I don’t have verified opening hours. Please check the restaurant directly before visiting.";
  }

  if (/delivery|deliver|shipping/.test(query)) {
    return `This is a demo, so orders aren’t delivered. The sample cart shows ${formatPrice(deliveryFee)} delivery below ${formatPrice(freeDeliveryThreshold)}, waived at or above that amount.`;
  }

  if (/cart|my order|checkout|total|subtotal/.test(query)) {
    const { itemCount, subtotal, delivery, total } = getCartTotals();
    if (itemCount === 0) {
      return `Your ${restaurant.name} cart is empty. Add a dish from the selected sample menu to get started.`;
    }

    return `Your ${restaurant.name} cart has ${itemCount} ${itemCount === 1 ? "item" : "items"}: subtotal ${formatPrice(subtotal)}, sample delivery ${formatPrice(delivery)}, total ${formatPrice(total)}. Checkout is only a demo and won’t send the order.`;
  }

  if (/official|real menu|actual menu|accurate price|real price/.test(query)) {
    return "These are illustrative sample menus and prices, not verified or affiliated with the restaurants. Please contact a restaurant for its current menu.";
  }

  const mentionedDish = findMentionedDish(query, restaurant.id);
  if (mentionedDish) {
    if (mentionedDish.restaurant.id !== selectedRestaurantId) {
      selectRestaurant(mentionedDish.restaurant.id);
    }
    return `${mentionedDish.item.name} at ${mentionedDish.restaurant.name}: ${mentionedDish.item.description} Sample price: ${formatPrice(mentionedDish.item.price)}.`;
  }

  if (/menu|dishes|items|order|recommend|suggest/.test(query)) {
    return `${restaurant.name}'s sample menu has ${restaurant.menu.map((item) => `${item.name} (${formatPrice(item.price)})`).join(", ")}. Select another restaurant above to browse its menu.`;
  }

  return "I can answer questions about restaurant names, sample menus and prices, your cart, and the demo delivery rules. Try asking “What’s on the MTR menu?” or “What’s in my cart?”";
}

function submitChatQuestion(question) {
  const trimmedQuestion = question.trim();
  if (!trimmedQuestion) return;

  addChatMessage(trimmedQuestion, "user");
  chatInput.value = "";
  addChatMessage(getAssistantAnswer(trimmedQuestion), "assistant");
}

function setChatOpen(isOpen) {
  chatPanel.hidden = !isOpen;
  chatLauncher.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) chatInput.focus();
  else chatLauncher.focus();
}

restaurantsList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-restaurant]");
  if (button) selectRestaurant(button.dataset.restaurant);
});

categoryFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;
  categoryFilters.querySelectorAll("[data-category]").forEach((filter) => {
    const isSelected = filter === button;
    filter.classList.toggle("is-selected", isSelected);
    filter.setAttribute("aria-pressed", String(isSelected));
  });
  renderMenu();
});

searchInput.addEventListener("input", renderMenu);

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-cart-action]");
  if (!button) return;

  const cart = getCurrentCart();
  const { cartAction, id } = button.dataset;
  if (cartAction === "increase") {
    cart[id] = (cart[id] || 0) + 1;
  } else if (cartAction === "decrease") {
    cart[id] -= 1;
    if (cart[id] <= 0) delete cart[id];
  }

  saveCarts();
  renderCart();
});

checkoutButton.addEventListener("click", () => {
  const { itemCount } = getCartTotals();
  if (itemCount === 0) return;

  carts[selectedRestaurantId] = {};
  saveCarts();
  renderCart();
  showToast(`Sample order for ${getRestaurant().name} confirmed. It was not sent to the restaurant.`);
});

chatLauncher.addEventListener("click", () => {
  setChatOpen(chatPanel.hidden);
});

chatClose.addEventListener("click", () => {
  setChatOpen(false);
});

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  submitChatQuestion(chatInput.value);
});

document.querySelector(".chat-suggestions").addEventListener("click", (event) => {
  const button = event.target.closest("[data-chat-prompt]");
  if (button) submitChatQuestion(button.dataset.chatPrompt);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !chatPanel.hidden) setChatOpen(false);
});

renderRestaurantSelection();
renderCategories();
renderMenu();
renderCart();
