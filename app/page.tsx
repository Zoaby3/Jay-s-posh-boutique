import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

const mapUrl = "https://maps.app.goo.gl/RLXGCs4xCiCg9mtB6";
const googleBusinessUrl = "https://share.google/x5wv8Xrbz0IuihtwV";
const whatsappUrl = "https://wa.me/254740321016";
const instagramUrl = "https://www.instagram.com/jays.poshboutique/";

const collection = [
	{
		image: "/lookbook-drape.png",
		alt: "Black and ivory statement dress on display",
		label: "THE COLLECTION",
		title: "Statement dresses",
		width: 225,
		height: 225,
	},
	{
		image: "/lookbook-tailoring.png",
		alt: "White tailored outfit displayed in the boutique",
		label: "REFINED STYLE",
		title: "Tailored looks",
		width: 415,
		height: 739,
	},
	{
		image: "/lookbook-knit.png",
		alt: "Bright pink knit and black skirt styled on a mannequin",
		label: "A POP OF COLOUR",
		title: "Colourful separates",
		width: 194,
		height: 259,
	},
	{
		image: "/lookbook-bag.png",
		alt: "Pink statement handbag with gold-tone details",
		label: "FINISHING TOUCHES",
		title: "Statement accessories",
		width: 415,
		height: 739,
	},
];

function InstagramIcon() {
	return (
		<svg className={styles.socialIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
			<rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
			<circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
			<circle cx="17.5" cy="6.7" r="1.1" fill="currentColor" />
		</svg>
	);
}

function WhatsAppIcon() {
	return (
		<svg className={styles.socialIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
			<path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3.5 20l1.1-4.4a8.2 8.2 0 1 1 15.6-3.9Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
			<path d="M9 8.3c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.5l.7 1.7c.1.3 0 .5-.2.7l-.5.6c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.6.8c.3.2.4.3.4.5 0 .3-.2 1.1-.7 1.5-.5.5-1.2.7-2 .5-1-.2-2.3-.8-3.6-2-1.1-1-1.9-2.3-2.1-3.3-.2-.9.1-1.7.5-2.2Z" fill="currentColor" />
		</svg>
	);
}

function LocationIcon() {
	return (
		<svg className={styles.socialIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
			<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
			<circle cx="12" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.8" />
		</svg>
	);
}

export default function LandingPage() {
	return (
		<main className={styles.landing}>
			<header className={styles.nav}>
				<Link href="#top" className={styles.brand} aria-label="Jay&apos;s Posh Boutique home">
					<Image src="/boutique-brand-mark.png" alt="" width={48} height={48} priority />
					<span>Jay&apos;s Posh Boutique</span>
				</Link>
				<nav aria-label="Main navigation">
					<Link href="#collection">Collection</Link>
					<Link href="#visit">Visit us</Link>
					<a className={styles.navCta} href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon /> WhatsApp us <span>↗</span></a>
				</nav>
			</header>

			<section className={styles.hero} id="top" aria-labelledby="hero-title">
				<div className={styles.heroContent}>
					<p className={styles.eyebrow}>NAIROBI · STYLE · PERSONALITY</p>
					<h1 id="hero-title" className={styles.wordmark}>
						Jay&apos;s Posh Boutique
					</h1>
					<p className={styles.tagline}>A little something lovely, just for you.</p>
					<div className={styles.heroActions}>
						<a className={`${styles.button} ${styles.buttonGold}`} href="#collection">Explore the collection <span>↓</span></a>
						<a className={`${styles.button} ${styles.buttonOutline}`} href={mapUrl} target="_blank" rel="noreferrer">Find our boutique <span>↗</span></a>
					</div>
					<div className={styles.heroLocation}><span className={styles.locationDot} /> NAIROBI, KENYA</div>
				</div>
				<div className={styles.scrollCue} aria-hidden="true">SCROLL TO DISCOVER <span>↓</span></div>
			</section>

			<section className={styles.collectionSection} id="collection">
				<div className={styles.sectionHeading}>
					<div><p className={styles.eyebrow}>A PEEK INSIDE</p><h2>Pieces with personality.</h2></div>
					<p>From statement dresses to thoughtful finishing touches.<br />Ask us what&apos;s in store today.</p>
				</div>
				<div className={styles.lookbook}>
					{collection.map((item, index) => (
						<article className={styles.tile} data-collection-item={index + 1} key={item.image}>
							<div className={styles.tileImage}><Image src={item.image} alt={item.alt} width={item.width} height={item.height} /></div>
							<div className={styles.tileCaption}><span>{item.label}</span><h3>{item.title}</h3></div>
						</article>
					))}
				</div>
				<div className={styles.collectionCta}>
					<div><span className={styles.eyebrow}>FOUND YOUR LOOK?</span><p>Ask about today&apos;s availability, sizes and prices.</p></div>
					<a href={`${whatsappUrl}?text=${encodeURIComponent("Hi, I saw the collection on your website. Could you please share current availability and prices?")}`} target="_blank" rel="noreferrer"><WhatsAppIcon /> Ask on WhatsApp <span>↗</span></a>
				</div>
			</section>

			<section className={styles.visit} id="visit">
				<div className={styles.visitPhoto}><Image src="/boutique-exterior.jpg" alt="The entrance to Jay&apos;s Posh Boutique in Nairobi" width={623} height={900} /></div>
				<div className={styles.visitCopy}>
					<p className={styles.eyebrow}>COME SAY HELLO</p>
					<h2>Good style is even better in person.</h2>
					<p>Visit us on Argwings Kodhek Road in Nairobi. We&apos;re open six days a week; public holiday hours may differ.</p>
					<div className={styles.visitDetails}>
						<div><span>FIND US</span><strong>Argwings Kodhek Road, Nairobi</strong></div>
						<div>
							<span>OPENING HOURS</span>
							<div className={styles.hoursList}>
								<div className={styles.hoursRow}><span>Monday–Saturday</span><strong>10:00 am–8:00 pm</strong></div>
								<div className={styles.hoursRow}><span>Sunday</span><strong>Closed</strong></div>
							</div>
							<p className={styles.hoursNote}>Public holiday hours may differ. <a href={googleBusinessUrl} target="_blank" rel="noreferrer">View Google profile <span>↗</span></a></p>
						</div>
						<div><span>GOOGLE RATING</span><a className={styles.detailLink} href={googleBusinessUrl} target="_blank" rel="noreferrer">4.8 stars · read reviews <span>↗</span></a></div>
					</div>
					<div className={styles.visitActions}>
						<a href={mapUrl} target="_blank" rel="noreferrer">Get directions <span>↗</span></a>
						<a href={googleBusinessUrl} target="_blank" rel="noreferrer"><LocationIcon /> Google Business Profile <span>↗</span></a>
						<a href="tel:+254740321016">Call the boutique <span>↗</span></a>
					</div>
				</div>
			</section>

			<footer className={styles.footer}>
				<div className={styles.footerBrand}><Image src="/boutique-brand-mark.png" alt="" width={38} height={38} /><span>Jay&apos;s Posh Boutique</span></div>
				<p>Made for the love of looking lovely.</p>
				<a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Follow Jay's Posh Boutique on Instagram"><InstagramIcon /> Instagram <span>↗</span></a>
				<a href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon /> Say hello on WhatsApp <span>↗</span></a>
			</footer>
		</main>
	);
}
