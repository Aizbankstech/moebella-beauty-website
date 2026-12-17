# Moebella Beauty Inc Website - How it was done
Files: index.html (page), style.css (look), script.js (services list, menu, open-now), images/

## Booking - Square Appointments (connected)
Online booking uses Square Appointments.
- Live booking link: https://book.squareup.com/appointments/2qtjmnaln2a15u/location/L6SREJ3596XD3
- All Book buttons (menu, hero, services section, every service card, booking section, Visit Us) open that Square link in a new tab.
- Square account is currently under Aizbankstech@gmail.com in Moebella Beauty Inc name, to change/transfer to client later. Identity/bank/tax verification is for the Moebella owner, not Aizbankstech.
- Customers can also call (778) 929-0202 to book.

## Payment - Stripe (LIVE)
The Payment section button is plugged into a live Stripe Payment Link.
- Live link: https://buy.stripe.com/5kQbJ21b805d8Wgb866J200
- Button label on site: "Pay with Stripe". All test-mode labels removed 16 Dec 2026.
- Opens Stripe's secure hosted checkout in a new tab. No card details are collected on this website.
- This is Aizbankstech's Stripe for now, to change to the client's own Stripe later.
- Customers can also call (778) 929-0202 for payment options.

## JavaScript line by line
- const squareBookingUrl = "https://book.squareup.com/appointments/2qtjmnaln2a15u/location/L6SREJ3596XD3" : live Square booking link, used by every service card
- const services = [...] : list of 16 services
- const grid = document.getElementById("serviceGrid") : find services box
- services.forEach(...) : repeat for each service
- createElement article, class card, innerHTML name + Book Now Square button, appendChild adds card
- menuButton click toggles open class on mainMenu
- hour check 9-20 sets open/closed text

No prices invented. Social links now point to the public accounts from Moebella's Google listing (Linktree, Instagram, Facebook, TikTok, YouTube) — client to confirm they are the right accounts.
Square booking page currently lists only Square's example "Haircut" service until real services, prices and durations are supplied — do not share the booking link widely before then.
Next: client supplies service prices/durations and product prices/photos; Shopify shop after website approval.

## Rebuild 16 Dec 2026 - actual sections
- Hair sections added: Straight / Wavy / Curly / Braids-Cornrows / Wigs-Extensions, each card links to products, services or Square booking.
- Products with actual prices: Straight Premium Natural $100; Human Hair Like NAN PLUS 27" $130; Wavy Deep Wave Remy $100; Wavy 26" HD Lace $300. Product cards: picture + name + description + price, Call to Buy + See on Facebook (stable page link, no expiring CDN image links; pictures are local files in images/).
- Services rebuilt in script.js as 6 groups, 31 services, names only NO prices: Braids/Cornrows/Twists; Wigs; Extensions (I-tip, Nano-tip, K-tip, tape-in, clip-in, flat-tip, wefts); Colour & Styling (colour, balayage, precision/women's/children's cuts, blow-dry, curly); Treatments (relaxer, keratin, deep conditioning, permanent straightening, perms); Training & Consultation (classes, consultations, WhatsApp chat). Sources: Google listing description, Linktree booking categories, Fresha list. Every service card: Book Now (Square) + See Styles (Facebook page).
- Videos section: 4 cards linking Facebook page, Instagram reels, TikTok, YouTube channel (stable profile links).
- Note: product pictures are the existing local placeholder images, not client's actual product photos yet - swap in client-supplied photos when she sends them. Do not hotlink expiring social CDN images.
- Preview.jpg regenerated 1200x800. Zip rebuilt.

## YouTube added 16 Dec 2026
- Prominent featured YouTube section (#youtube) right after hero, plus YouTube in menu, red Watch on YouTube hero button, updated Videos card, Visit Us and footer links.
- Channel: https://www.youtube.com/@MoebellaBeautySalon (@MoebellaBeautySalon)
- Welcome video embedded (privacy-enhanced): https://www.youtube-nocookie.com/embed/lD5bE5QpZtI ; watch link https://www.youtube.com/watch?v=lD5bE5QpZtI
- Shorts: https://www.youtube.com/@MoebellaBeautySalon/shorts
- Embed is responsive 16:9 in style.css (.youtube-embed), lazy-loaded, allowfullscreen. Preview.jpg regenerated showing YouTube section. Zip rebuilt.

## Actual pictures, Styles section, dark gold theme (16 Dec 2026)
- Replaced placeholder pictures with Moebella's actual downloaded pictures: gold cover logo on black in header, gold Hair profile logo in About, Anabella portrait hero.
- Added **Styles** section (menu + gallery): 9 edited 4:5 crops — Bone Straight, Blonde Straight, Braids, Silver Braids, Colour Braids, Kids Cornrows, Men's Styles, Wigs & Lace, Nano-Tip Extensions — each with Book This Style (Square) and picture linking to Facebook.
- Products/hair/videos now use actual straight, wig, deep-wave/braid and nano-tip pictures.
- Theme changed to dark gold (#B8860B / #D4AF37) on black.
