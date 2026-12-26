#!/usr/bin/env python3
"""Builds the static site into dist/. Netlify runs this on deploy.

Netlify sets URL to the site's main address, so canonical links and the
sitemap follow the domain automatically. Edit business details below.
"""
import html, json, os, shutil
from pathlib import Path

URL = os.environ.get("URL", "").rstrip("/").replace("http://", "https://")
PHONE, TEL = "(281) 326-6120", "+12813266120"  # Flyra line, same as this area's Google profile
EMAIL = "blitzwcc@gmail.com"
FORM = "https://app.flyra.io/f/8ps6pzok"
GOOGLE = "https://share.google/acWLEOP2lhD14fCjQ"
MAIN = "https://blitzwc.com"
ROOT = Path(__file__).parent
DIST = ROOT / "dist"

# slug, name, one-liner, headline, photo, alt, intro paragraphs, focus heading, focus text, local question, answer
AREAS = [
 dict(slug="river-oaks", name="River Oaks", line="Estate homes with tall windows and older glass",
  h1="River Oaks window cleaning that respects the house", img="balcony-home", alt="Stone and stucco home with iron balconies and lantern lights",
  intro=["River Oaks homes come in every age. Some have original divided windows with dozens of small panes. Others have walls of new glass two stories tall. They should not be cleaned the same way.",
         "So we look first. Then we tell you which windows we will clean from the ground with pure water, and which ones need slow work by hand."],
  fh="Older and divided windows", ft="Small panes, old putty and leaded glass need care. Point them out when you ask for a quote. We check their condition before we give you a price, and we tell you if a window should be left alone.",
  q="Can you clean around formal gardens?", a="Yes. Our poles reach upper windows from the ground, so we do not need to set ladders in your flower beds. Show us anything delicate and we will work around it."),
 dict(slug="west-university-place", name="West University Place", line="Tall homes on snug lots, with tight side yards",
  h1="Window cleaning in West U, even in the tight side yards", img="turret-home", alt="Tall stucco home with a round tower and narrow windows",
  intro=["In West U, homes often go up instead of out. That can leave two or three floors of windows above a narrow side yard, with the neighbor's fence right behind you.",
         "That is a hard place for a ladder. It is a good place for a water-fed pole. We stand on the ground and scrub the high glass from there."],
  fh="Third floors and narrow gaps", ft="Our carbon fiber poles reach third-story windows from the ground. Tell us about locked side gates, air conditioners or tight spots when you book, so we bring the right setup.",
  q="Will you block the street?", a="We bring one work setup and keep hoses out of the way of walkers and cars as best we can. If parking on your block is tight, tell us where you would like us."),
 dict(slug="bellaire", name="Bellaire", line="New builds, classic ranch homes, and lots of sprinklers",
  h1="Bellaire window cleaning, from ranch homes to new builds", img="living-room", alt="Bright living room with tall black-framed windows on both sides of a fireplace",
  intro=["Bellaire has one-story ranch homes next door to brand-new two-story builds. One might need an hour or two. The other might have a stairwell window nobody has touched since move-in.",
         "Our price follows the size of your home, so you can see where you stand before you ever call."],
  fh="Sprinkler spots on lower windows", ft="White, cloudy spots on low windows often come from sprinklers. Houston water leaves minerals behind when it dries. Regular cleaning keeps them from building up. Old, baked-on spots need a separate treatment, and we quote that by the window.",
  q="My house is newly built. Can you clean the windows?", a="Yes, but tell us it is new construction. Paint, stickers and dust take extra steps, so we look at the glass first and price it separately."),
 dict(slug="bunker-hill-village", name="Bunker Hill Village", line="Big lots, big trees, and pollen on everything",
  h1="Bunker Hill Village window cleaning, under all those trees", img="driveway-shade", alt="Freshly washed driveway under a large shade tree",
  intro=["The trees are a big part of why people love Bunker Hill Village. They are also why your windows turn yellow every spring and your gutters fill up every fall.",
         "We can take care of both on the same visit. Clean glass, clear gutters, one crew."],
  fh="Pair your windows with your gutters", ft="Leaves and pine needles clog gutters, and water that spills over can end up on your windows and walls. We clear the gutters, flush the downspouts, then clean the glass.",
  q="When should I book if I have a lot of trees?", a="Late spring, after the heavy pollen, is a smart time for windows. Late fall, after the leaves drop, is a smart time for gutters. A plan covers the months in between."),
 dict(slug="piney-point-village", name="Piney Point Village", line="Large properties with pools, patios and guest houses",
  h1="Piney Point Village window cleaning for the whole property", img="garden-home", alt="Large two-story home with arched windows, a garden bed and a pool",
  intro=["A Piney Point property is often more than one building. There is the main house. Maybe a pool house. Maybe a guest house and a long stretch of patio doors.",
         "We quote it all together, so you deal with one crew and one price."],
  fh="Pool houses, patio doors and stone", ft="Tell us about every building with glass. We can also wash the pool deck, patio and stonework while we are there, so the view through the clean window is worth looking at.",
  q="My home is over 9,000 square feet. What will it cost?", a="Homes that size get a custom price. We count the windows, look at the access, and give you a flat number before any work starts."),
 dict(slug="hunters-creek-village", name="Hunters Creek Village", line="Wooded lots near the bayou, with shade and algae",
  h1="Hunters Creek Village window cleaning for shady, wooded lots", img="pool-deck-after", alt="Freshly washed pool deck surrounded by trees and plants",
  intro=["Shade keeps a Hunters Creek home cool. It also keeps it damp. That is why you see green film on north walls, window frames and stone paths.",
         "We clean the glass and the frames, then we can wash off the green stuff around them too."],
  fh="Green walls, frames and patios", ft="Algae on stucco and siding should be washed gently, with low pressure. High pressure can damage it. We save the stronger wash for driveways and other hard surfaces that can take it.",
  q="How often should windows be cleaned under trees?", a="Many homes do well with a visit every three or four months. If yours sits under heavy tree cover, every three months keeps pollen and film from building up."),
]
# Image pixel sizes, so pages do not jump while loading
SIZES = {'balcony-home': (605, 928), 'driveway-after': (718, 1010), 'driveway-before': (718, 1010), 'driveway-shade': (808, 1070), 'garden-home': (1500, 1125), 'living-room': (1152, 864), 'pool-deck-after': (1200, 899), 'pool-deck-before': (800, 599), 'shield': (200, 221), 'turret-home': (810, 985), 'word-dark': (620, 138), 'word-light': (620, 138)}

TIERS = [("Under 2,500", 275), ("2,500 to 3,499", 295), ("3,500 to 4,999", 395),
         ("5,000 to 6,499", 495), ("6,500 to 7,999", 595), ("8,000 to 8,999", 695)]

FAQS = [
 ("Do I need to be home?", "Not for outside work. Just leave the gates unlocked and keep pets inside. For inside windows, someone needs to be home."),
 ("Do you use ladders on my house?", "For outside windows, we work from the ground with long poles that carry purified water. No ladders leaning on your walls or gutters."),
 ("What if it rains the next day?", "Light rain is fine. We use pure water and no soap, so there is no film for rain to stick to. If a big storm is coming, we move your visit at no charge."),
 ("What does the guarantee cover?", "If you see a spot or streak within 14 days, call us. We come back and clean it again for free."),
 ("Do I have to sign a contract?", "No. Plans have no contract, and you pay after each visit."),
]

def img(name, alt, lazy=True, cls="", p=""):
    w, h = SIZES[name]
    return f'<img src="{p}assets/{name}.webp" width="{w}" height="{h}" alt="{html.escape(alt)}"{" loading=lazy" if lazy else ""}{f" class={cls}" if cls else ""}>'

def faq(items):
    return "".join(f"<details><summary>{q}</summary><p>{a}</p></details>" for q, a in items)

# Plan prices as a share of the first clean, same as the blitzwc.com calculator
PLANS = [("Every 3 months", .7236), ("Every 4 months", .8182), ("Every 6 months", .9055)]

def price_table():
    heads = "".join(f"<th scope=col>{n}</th>" for n, _ in PLANS)
    rows = "".join(f"<tr><th scope=row>{n}</th><td>${a}</td>{''.join(f'<td>${round(a * f)}</td>' for _, f in PLANS)}</tr>" for n, a in TIERS)
    return (f'<table><thead><tr><th scope=col>Home size (sq ft)</th><th scope=col>First clean</th>{heads}</tr></thead>'
            f'<tbody>{rows}<tr><th scope=row>9,000 and up</th><td colspan=4>Custom quote</td></tr></tbody></table>'
            '<p class=note>Starting prices for outside windows. Adding the inside costs about 65% more. We confirm your final price for free before we start.</p><p class=offer><strong>First clean with us?</strong> We clean your screens and tracks for free.</p>')

def page(title, desc, path, p, body, area=None):
    canon = f'<link rel="canonical" href="{URL}/{path}"><meta property="og:url" content="{URL}/{path}"><meta property="og:image" content="{URL}/assets/garden-home.webp">' if URL else ""
    ld = {"@context": "https://schema.org", "@type": "HomeAndConstructionBusiness", "name": "Blitz Exterior Cleaning",
          "telephone": TEL, "email": EMAIL, "url": f"{URL}/{path}" if URL else MAIN, "sameAs": [MAIN], "priceRange": "$$",
          "areaServed": [f'{a["name"]}, TX' for a in ([area] if area else AREAS)],
          "openingHours": "Mo-Sa 09:00-18:00"}
    links = "".join(f'<li><a href="{p}{a["slug"]}/">{a["name"]}</a></li>' for a in AREAS)
    logo = lambda word: f'<a class="brand" href="{p or "./"}" aria-label="Blitz Exterior Cleaning home">{img("shield","",False,"s",p)}{img(word,"Blitz Exterior Cleaning",False,"w",p)}</a>'
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
<meta property="og:title" content="{html.escape(title)}"><meta property="og:description" content="{html.escape(desc)}"><meta property="og:type" content="website">
{canon}
<meta name="theme-color" content="#bcb5a9">
<link rel="icon" href="{p}assets/shield.webp">
<link rel="preload" href="{p}assets/young-serif.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{p}assets/style.css">
<script type="application/ld+json">{json.dumps(ld)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">{logo("word-dark")}
<nav aria-label="Main"><a href="{p}#areas">Areas</a><a href="{p}#services">Services</a><a href="{p}#prices">Prices</a><a href="{p}#reviews">Reviews</a></nav>
<a class="call" href="tel:{TEL}">{PHONE}</a><a class="btn" href="{p}#quote">Get a free quote</a></div></header>
<main id="main">
{body}
</main>
<footer class="foot"><div class="wrap"><div class="cols">
<div>{logo("word-light")}<p>Blitz Exterior Cleaning. Inside and outside window cleaning for River Oaks, West University Place, Bellaire and the Memorial Villages. Same family-owned company as Blitz Window Cleaning.</p></div>
<ul>{links}</ul>
<ul><li><a href="tel:{TEL}">{PHONE}</a></li><li><a href="mailto:{EMAIL}">{EMAIL}</a></li><li>Monday to Saturday, 9am to 6pm</li><li lang="es">Hablamos español</li><li><a href="{MAIN}">Blitz Window Cleaning, North Houston</a></li></ul>
</div><small>By giving us your phone number you agree to receive texts from Blitz Exterior Cleaning (Blitz Window Cleaning) about your service. Message and data rates may apply. Reply STOP to opt out or HELP for help. <a href="{MAIN}/privacy/">Privacy policy</a>, <a href="{MAIN}/terms/">terms</a> and <a href="{MAIN}/sms-opt-in/">text message details</a>.</small></div></footer>
<div class="bar"><a href="tel:{TEL}">Call us</a><a href="{p}#quote">Free quote</a></div>
<script src="{p}assets/site.js" defer></script>
</body></html>"""

def home():
    areas = "".join(f'<li><a href="{a["slug"]}/"><strong>{a["name"]}</strong><span>{a["line"]}</span></a></li>' for a in AREAS)
    return f"""
<section class="hero"><div class="wrap">
<div><h1>Spot-free windows in River Oaks, West U, Bellaire and the Villages</h1>
<p class="lead">You don’t lift a finger. You don’t climb a ladder. You don’t pay until the job is done.</p>
<p class="lead"><strong>Our 14-Day Spot-Free Guarantee: find one spot, and we clean it again. Free.</strong></p>
<div class="actions"><a class="btn" href="#quote">Get a free quote</a><a class="call" href="tel:{TEL}">Call {PHONE}</a></div></div>
<figure class="window"><div class="glass">{img("garden-home","Two-story home with arched windows, a garden and a pool, seen through a window",False)}<canvas aria-hidden="true"></canvas></div>
<figcaption><span id="hint" aria-live="polite">A real home we cleaned.</span><button type="button" hidden>clean the whole window</button></figcaption></figure>
</div></section>
<div class="facts"><ul class="wrap"><li>Inside and outside windows</li><li>Family-owned</li><li>English and Spanish</li></ul></div>

<section class="band" id="areas"><div class="wrap split"><div><h2>Six neighborhoods. Six different kinds of homes.</h2><p class="lead">A tall house in West U needs a different plan than an estate in Piney Point. Pick yours to see how we handle it.</p></div><ul class="areas">{areas}</ul></div></section>

<section class="band stone" id="services"><div class="wrap services">{img("living-room","Living room with tall, clear black-framed windows looking out on a garden")}
<div><h2>What we take care of</h2><dl>
<dt>Outside windows</dt><dd>Glass, frames and sills, scrubbed and rinsed with pure water that dries without spots.</dd>
<dt>Inside windows</dt><dd>Cleaned by hand, one pane at a time. We watch your floors and furniture the whole way.</dd>
<dt>Hard water stains</dt><dd>Cloudy sprinkler spots, treated by the window. We tell you first if the glass is too far gone.</dd>
<dt>Gutters</dt><dd>Leaves and needles cleared out, downspouts flushed.</dd>
<dt>House and patio washing</dt><dd>A gentle wash for stucco and siding. A stronger one for driveways, stone and pool decks.</dd>
<dt>Solar panels</dt><dd>Pure water and a soft brush. No harsh chemicals.</dd></dl></div></div></section>

<section class="band night"><div class="wrap proof"><div><h2>Drag the line. See the difference.</h2><p class="lead">These are our real jobs. Same driveway, before and after we washed it. The windows get the same care.</p>
<div class="pair"><figure>{img("pool-deck-before","Dull, stained pool deck before washing")}<figcaption>Pool deck, before</figcaption></figure><figure>{img("pool-deck-after","The same pool deck after washing, with warm color showing")}<figcaption>Same deck, after</figcaption></figure></div></div>
<div class="compare">{img("driveway-after","Driveway after washing, with warm color showing")}{img("driveway-before","The same driveway before washing, gray and stained",True,"b")}<i></i><b>Before</b><b>After</b><input type="range" min="0" max="100" value="50" aria-label="Slide between before and after"></div></div></section>

<section class="band"><div class="wrap"><h2>How it works</h2><ol class="steps">
<li><h3>Tell us about your home</h3><p>Fill out the form or call. Mention gates, pets, old windows or anything we should know.</p></li>
<li><h3>Get one clear price</h3><p>We confirm the full price before any work starts. The quote is free.</p></li>
<li><h3>We clean, then you pay</h3><p>We walk the job to check for spots. You pay after the work is done.</p></li></ol></div></section>

<section class="band stone" id="prices"><div class="wrap split"><div><h2>Prices you can see before you call</h2><p class="lead">Most people have to call three companies to get a number. Here is ours.</p><p class="lead">Visits every three months cost less because the glass never gets that dirty again.</p></div><div>{price_table()}</div></div></section>

<section class="band" id="reviews"><div class="wrap"><h2>What customers say</h2><p class="lead">These reviews are for Blitz Window Cleaning, our main company in North Houston.</p><div class="quotes">
<blockquote><p>“Edgar and his team did a fantastic job cleaning our windows and they are super friendly and very professional... look forward to having them every year!”</p><footer>Karen H., Houston</footer></blockquote>
<div><blockquote><p>“Edgar was punctual, hardworking and respectful. He cleaned all our exterior windows thoroughly and very well.”</p><footer>James T., Sugar Land</footer></blockquote>
<blockquote><p>“Showed up right on time, was understanding of our family's needs.”</p><footer>Maria L., The Woodlands</footer></blockquote></div></div>
<div class="actions"><a class="call" href="{GOOGLE}" target="_blank" rel="noopener">Read the Blitz Window Cleaning reviews on Google</a></div></div></section>

<section class="band stone"><div class="wrap split"><h2>Good questions to ask any window cleaner</h2><div>{faq(FAQS)}</div></div></section>

<section class="band night quote" id="quote"><div class="wrap"><h2>Get your free quote</h2><p class="lead">It takes about two minutes, with no payment. Rather talk? Call <a href="tel:{TEL}">{PHONE}</a>. If the form does not load, <a href="{FORM}" target="_blank" rel="noopener">open it in a new tab</a>.</p>
<iframe src="{FORM}" title="Blitz Exterior Cleaning free quote form" loading="lazy"></iframe></div></section>"""

def area_page(a):
    others = "".join(f'<li><a href="../{o["slug"]}/"><strong>{o["name"]}</strong><span>{o["line"]}</span></a></li>' for o in AREAS if o is not a)
    return f"""
<section class="hero local"><div class="wrap"><div><h1>{a["h1"]}</h1><p class="lead">Inside and out. You don’t pay until the job is done. <strong>Our 14-Day Spot-Free Guarantee: find one spot, and we clean it again. Free.</strong></p>
<div class="actions"><a class="btn" href="../#quote">Get a free quote</a><a class="call" href="tel:{TEL}">Call {PHONE}</a></div></div>{img(a["img"],a["alt"],False,"",'../')}</div></section>
<section class="band"><div class="wrap split"><h2>What {a["name"]} homes need</h2><div class="prose">{"".join(f"<p>{t}</p>" for t in a["intro"])}<h3>{a["fh"]}</h3><p>{a["ft"]}</p></div></div></section>
<section class="band stone"><div class="wrap split"><div><h2>Starting prices</h2><p class="lead">No contract. You pay after each visit.</p><div class="actions"><a class="btn" href="../#quote">Get a free quote</a></div></div><div>{price_table()}</div></div></section>
<section class="band"><div class="wrap split"><h2>Questions from homeowners</h2><div>{faq([(a["q"],a["a"])]+FAQS[:4])}</div></div></section>
<section class="band stone"><div class="wrap split"><h2>We also clean nearby</h2><ul class="areas">{others}</ul></div></section>"""

def write(path, text):
    f = DIST / path; f.parent.mkdir(parents=True, exist_ok=True); f.write_text(text, encoding="utf-8")

shutil.rmtree(DIST, ignore_errors=True)
shutil.copytree(ROOT / "site/assets", DIST / "assets")
write("index.html", page("Window Cleaning in River Oaks, West U, Bellaire & Memorial Villages | Blitz Exterior Cleaning",
  "Spot-free window cleaning for River Oaks, West University, Bellaire, Bunker Hill, Piney Point and Hunters Creek. Pure water, clear prices, 14-day guarantee.", "", "", home()))
for a in AREAS:
    write(f'{a["slug"]}/index.html', page(f'{a["name"]} Window Cleaning | Blitz Exterior Cleaning',
      f'Window cleaning in {a["name"]}, TX. {a["line"]}. Pure water, no ladders on your house, 14-day spot-free guarantee. Free quotes.', f'{a["slug"]}/', "../", area_page(a), a))
if URL:
    locs = "".join(f"<url><loc>{URL}/{s}</loc></url>" for s in [""] + [a["slug"] + "/" for a in AREAS])
    write("sitemap.xml", f'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{locs}</urlset>')
    write("robots.txt", f"User-agent: *\nAllow: /\nSitemap: {URL}/sitemap.xml\n")
print(f"Built {len(AREAS) + 1} pages in {DIST}")
