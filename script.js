// EDIT HERE. Use 24-hour times and international phone numbers.
// A closing time earlier than the opening time means the next morning.
const restaurant = {
  name: "Ember & Saffron",
  description: "A modern Indian kitchen built around charcoal, fragrant spices, and food for sharing.",
  address: "", phone: "", whatsapp: "", directionsUrl: "", mapEmbedUrl: "",
  bookingNote: "", enquiry: "Hello! Could I ask about a table at Ember & Saffron?",
  social: { Instagram: "", Swiggy: "", Zomato: "" },
  hours: {
    Monday: [],
    Tuesday: [["12:00", "15:30"], ["18:00", "22:30"]],
    Wednesday: [["12:00", "15:30"], ["18:00", "22:30"]],
    Thursday: [["12:00", "15:30"], ["18:00", "22:30"]],
    Friday: [["12:00", "15:30"], ["18:00", "00:30"]],
    Saturday: [["12:00", "15:30"], ["18:00", "00:30"]],
    Sunday: [["12:00", "16:00"], ["18:00", "22:00"]]
  },
  categories: ["Starters", "Mains", "Breads", "Desserts", "Drinks"],
  menu: [
    {name: "Ember Butter Chicken", category: "Mains", price: 420, description: "Tandoor-roasted chicken in a slow-cooked tomato and fenugreek gravy.", signature: true, image: "assets/curry.jpg", alt: "Butter chicken with cream and fresh coriander in a dark pan"},
    {name: "Charcoal Chicken Tikka", category: "Starters", price: 340, description: "Flame-charred chicken with Kashmiri chilli, lime, and mint chutney.", spicy: true, signature: true, image: "assets/tikka.jpg", alt: "Charred chicken tikka on metal skewers above coals"},
    {name: "Saffron Paneer Masala", category: "Mains", price: 360, description: "Soft paneer in a saffron-scented cashew and tomato sauce.", veg: true, signature: true, image: "assets/paneer.jpg", alt: "Golden paneer masala in a brass serving bowl"},
    {name: "Crispy Palak Chaat", category: "Starters", price: 240, description: "Crisp spinach leaves layered with yoghurt, tamarind, and fine sev.", veg: true},
    {name: "Black Pepper Mushrooms", category: "Starters", price: 280, description: "Roasted mushrooms tossed with crushed pepper and curry leaves.", veg: true, spicy: true},
    {name: "Slow Ember Dal", category: "Mains", price: 310, description: "Black lentils simmered overnight with butter and toasted cumin.", veg: true},
    {name: "Lamb Pepper Fry", category: "Mains", price: 490, description: "Tender lamb with roasted coconut, black pepper, and shallots.", spicy: true},
    {name: "Garlic Naan", category: "Breads", price: 85, description: "Blistered tandoori flatbread brushed with garlic butter.", veg: true},
    {name: "Lachha Paratha", category: "Breads", price: 75, description: "Flaky whole-wheat layers finished with ghee.", veg: true},
    {name: "Saffron Phirni", category: "Desserts", price: 180, description: "Chilled rice pudding with saffron, pistachio, and rose.", veg: true},
    {name: "Warm Gulab Jamun", category: "Desserts", price: 160, description: "Milk dumplings steeped in cardamom syrup.", veg: true},
    {name: "Kokum Fizz", category: "Drinks", price: 140, description: "Tart kokum, soda, and a pinch of roasted cumin.", veg: true},
    {name: "Mango Lassi", category: "Drinks", price: 150, description: "Sweet mango blended with thick yoghurt and cardamom.", veg: true}
  ]
};

const $ = id => document.getElementById(id);
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function addLink(parent, label, url, className) {
  if (!url) return;
  const link = element("a", label, className);
  link.href = url;
  parent.append(link);
}
let category = "All";
function dishCard(dish, showPhoto) {
  const card = element("article", "", "card");
  if (showPhoto) {
    const image = element("img");
    image.src = dish.image;
    image.alt = dish.alt;
    image.loading = "lazy";
    card.append(image);
  }
  const body = element("div", "", "dish-body");
  const title = element("div", "", "dish-title");
  title.append(element("h4", dish.name), element("strong", "₹" + dish.price));
  body.append(title, element("p", dish.description));
  const tags = element("div", "", "tags");
  if (dish.signature) tags.append(element("span", "✷ Signature"));
  if (dish.veg) tags.append(element("span", "⊙ Vegetarian"));
  if (dish.spicy) tags.append(element("span", "♨ Spicy"));
  body.append(tags);
  card.append(body);
  return card;
}
function renderMenu() {
  const query = $("search").value.trim().toLowerCase();
  const matches = restaurant.menu.filter(d => (category === "All" || category === d.category) &&
    (d.name + " " + d.description).toLowerCase().includes(query));
  const featured = category === "All" && !query;
  const groups = featured ? ["House signatures", ...restaurant.categories] : restaurant.categories;
  $("dishes").replaceChildren();
  for (const group of groups) {
    const signatures = group === "House signatures";
    const items = matches.filter(d => signatures ? d.signature : d.category === group && !(featured && d.signature));
    if (!items.length) continue;
    const title = element("h3", group, "group-heading");
    const grid = element("div", "", signatures ? "signature-grid" : "dish-grid");
    items.forEach(d => grid.append(dishCard(d, signatures)));
    $("dishes").append(title, grid);
  }
  $("results").textContent = matches.length + " dishes found.";
  if (!matches.length) {
    const reset = element("button", "Show all dishes", "btn");
    reset.onclick = () => { $("search").value = ""; $("filters").firstChild.click(); $("search").focus(); };
    $("dishes").append(element("h3", "No dishes found"), element("p", "Try another ingredient or choose a different category."), reset);
  }
}
for (const name of ["All", ...restaurant.categories]) {
  const button = element("button", name === "All" ? "All dishes" : name);
  button.setAttribute("aria-pressed", name === category);
  button.onclick = () => {
    category = name;
    for (const item of $("filters").children) item.setAttribute("aria-pressed", item === button);
    renderMenu();
  };
  $("filters").append(button);
}
$("search").oninput = renderMenu;
renderMenu();

const signatures = restaurant.menu.filter(d => d.signature);
let featuredIndex = 0;
function showSignature(step) {
  featuredIndex = (featuredIndex + step + signatures.length) % signatures.length;
  const dish = signatures[featuredIndex];
  $("feature-img").src = dish.image;
  $("feature-img").alt = dish.alt;
  $("feature-name").textContent = dish.name;
  $("feature-count").textContent = String(featuredIndex + 1).padStart(2,"0") + " / " + String(signatures.length).padStart(2,"0");
}
if (signatures.length) showSignature(0);
else document.querySelector(".feature").hidden = true;
$("prev").onclick = () => showSignature(-1);
$("next").onclick = () => showSignature(1);

// Compare shifts on a timeline measured in minutes from today's midnight in Kolkata.
const week = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const localClock = new Intl.DateTimeFormat("en-US", {timeZone:"Asia/Kolkata", weekday:"long", hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
function minutes(time) {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}
function clock(time) {
  const [hour, minute] = time.split(":");
  return (Number(hour) % 12 || 12) + ":" + minute + (Number(hour) < 12 ? " am" : " pm");
}
function openingStatus(date, hours) {
  const parts = Object.fromEntries(localClock.formatToParts(date).map(p => [p.type,p.value]));
  const now = Number(parts.hour) * 60 + Number(parts.minute);
  const today = parts.weekday;
  // Include yesterday's overnight service and the next occurrence of today.
  for (let offset = -1; offset <= 7; offset++) {
    const day = week[(week.indexOf(today) + offset + 7) % 7];
    for (const [start, end] of hours[day] || []) {
      const from = offset * 1440 + minutes(start);
      const until = offset * 1440 + minutes(end) + (minutes(end) <= minutes(start) ? 1440 : 0);
      if (now >= from && now < until) return {today, text:"Open now · Closes at " + clock(end)};
      if (now < from) return {today, text:"Closed · Opens at " + clock(start) + (offset ? " on " + day : "")};
    }
  }
  return {today, text:"Closed · No upcoming hours"};
}
function refreshHours() {
  const {today, text} = openingStatus(new Date(), restaurant.hours);
  $("live-status").textContent = text;
  $("hours").replaceChildren();
  for (const day of [...week.slice(1), week[0]]) {
    const row = element("div", "", day === today ? "today" : "");
    const shifts = restaurant.hours[day] || [];
    const ranges = shifts.map(([a,b]) => clock(a) + " – " + clock(b) + (minutes(b) <= minutes(a) ? " (+1 day)" : ""));
    row.append(element("dt", day + (day === today ? " · Today" : "")), element("dd", ranges.join("\n") || "Closed"));
    $("hours").append(row);
  }
}
refreshHours();
setInterval(refreshHours, 15000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) refreshHours(); });

const r = restaurant;
document.querySelectorAll(".brand").forEach(brand => {brand.lastChild.textContent = r.name;});
document.title = r.name + " · Modern Indian Kitchen";
$("about").textContent = r.description;
$("address").textContent = r.address;
$("booking").textContent = r.bookingNote;
if (r.mapEmbedUrl) {
  const frame = element("iframe");
  frame.title = "Map showing " + r.name;
  frame.loading = "lazy";
  frame.src = r.mapEmbedUrl;
  frame.referrerPolicy = "no-referrer-when-downgrade";
  $("map").replaceChildren(frame);
}
const chat = r.whatsapp && "https://wa.me/" + r.whatsapp.replace(/\D/g,"") + "?text=" + encodeURIComponent(r.enquiry);
const phone = r.phone && "tel:" + r.phone.replace(/[^+\d]/g,"");
addLink($("hero-directions"), "Get Directions ↗", r.directionsUrl, "btn");
for (const [label, short, url] of [["Ask About a Table","WhatsApp",chat],["Call us","Call",phone],["Get Directions","Directions",r.directionsUrl]]) {
  addLink($("contacts"),label,url,"btn");
  addLink($("bottom"),short,url);
}
for (const [label,url] of Object.entries(r.social)) addLink($("social"),label,url);
