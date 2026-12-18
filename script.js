// Square Appointments live booking link for Moebella Beauty Inc
const squareBookingUrl = "https://book.squareup.com/appointments/2qtjmnaln2a15u/location/L6SREJ3596XD3";
// Facebook page - service cards link here to see real styles
const facebookUrl = "https://www.facebook.com/Moebella1";

// All Moebella services, grouped. Names only, no prices - call for price.
// From her Google listing, Linktree booking categories, Fresha page and Instagram.
const serviceGroups = [
  { title: "Braids, Cornrows & Twists", services: [
    "Braiding (all styles)", "Knotless Braids", "Cornrows", "Twists"
  ]},
  { title: "Wigs", services: [
    "Lace Wig Sales", "Lace Wig Installation", "Wig Fitting", "Shop Wigs"
  ]},
  { title: "Hair Extensions", services: [
    "I-tip Extensions", "Nano-tip Extensions", "K-tip Extensions",
    "Tape-in Extensions", "Clip-in Extensions", "Flat-tip Extensions",
    "Weft Extensions", "Shop Extensions"
  ]},
  { title: "Colour & Styling", services: [
    "Hair Colour", "Balayage", "Precision Cuts", "Women's Cuts",
    "Children's Cuts", "Blow-Dry", "Curly Hair Services"
  ]},
  { title: "Treatments & Care", services: [
    "Relaxer (textured / curly / afro hair)", "Keratin Treatment",
    "Deep Conditioning", "Permanent Straightening", "Perms"
  ]},
  { title: "Training & Consultation", services: [
    "Beauty Training Classes", "Consultations",
    "WhatsApp Chat - styles, prices & availability"
  ]}
];

// Build one group heading and one card for each service
const grid = document.getElementById("serviceGrid");
serviceGroups.forEach(function(group){
  const heading = document.createElement("h3");
  heading.className = "group-title";
  heading.textContent = group.title;
  grid.appendChild(heading);

  const row = document.createElement("div");
  row.className = "grid";
  group.services.forEach(function(name){
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = "<h3>" + name + "</h3>" +
      "<p>Call (778) 929-0202 for price, or book online with Square.</p>" +
      "<p><a class=\"button\" href=\"" + squareBookingUrl + "\" target=\"_blank\" rel=\"noopener\">Book Now</a> " +
      "<a class=\"button outline\" href=\"" + facebookUrl + "\" target=\"_blank\" rel=\"noopener\">See Styles</a></p>";
    row.appendChild(card);
  });
  grid.appendChild(row);
});

/* Professional menu side panel */ const menuButton = document.getElementById("menuButton"); const mainMenu = document.getElementById("mainMenu"); const menuClose = document.getElementById("menuClose"); const menuBackdrop = document.getElementById("menuBackdrop"); function setMenu(open) {   mainMenu.classList.toggle("open", open);   menuButton.setAttribute("aria-expanded", open ? "true" : "false");   menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");   if (menuBackdrop) menuBackdrop.hidden = !open;   document.body.classList.toggle("menu-open", open); } if (menuClose) menuClose.addEventListener("click", function () { setMenu(false); menuButton.focus(); }); if (menuBackdrop) menuBackdrop.addEventListener("click", function () { setMenu(false); }); mainMenu.querySelectorAll("a").forEach(function (link) { link.addEventListener("click", function () { setMenu(false); }); }); document.addEventListener("keydown", function (event) { if (event.key === "Escape") setMenu(false); }); window.addEventListener("resize", function () { if (window.innerWidth > 980) setMenu(false); });
document.getElementById("menuButton").addEventListener("click", function(){
  setMenu(!mainMenu.classList.contains("open"));
});

// Open now check, 9am to 8pm every day
const hour = new Date().getHours();
document.getElementById("openStatus").textContent = (hour >= 9 && hour < 20) ? "We are open now." : "We are closed now. We open at 9:00 AM.";
