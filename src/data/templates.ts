export type TemplateCategory =
  | "Business" | "Portfolio" | "E-commerce" | "Blog" | "Landing"
  | "Restaurant" | "Education" | "Medical" | "Agency" | "Personal"
  | "Event" | "SaaS" | "Nonprofit" | "Real Estate" | "Travel"
  | "Fitness" | "Photography" | "Music" | "Gaming" | "News";

export type TemplateDef = {
  id: string;
  name: string;
  category: TemplateCategory;
  desc: string;
  pages: string[];
  generate: () => string;
};

const css = (theme: { primary: string; accent: string; bg: string; card: string; text: string; muted: string }) => `
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Inter', system-ui, sans-serif; background: ${theme.bg}; color: ${theme.text}; line-height: 1.6; }
.nav { position: sticky; top: 0; z-index: 100; display: flex; justify-content: space-between; align-items: center; padding: 1rem 2rem; background: rgba(255,255,255,0.95); backdrop-filter: blur(10px); border-bottom: 1px solid #eee; }
.nav .logo { font-size: 1.3rem; font-weight: 800; color: ${theme.primary}; }
.nav ul { display: flex; gap: 1.5rem; list-style: none; }
.nav a { text-decoration: none; color: ${theme.text}; font-weight: 500; transition: color .2s; }
.nav a:hover { color: ${theme.primary}; }
.hero { padding: 5rem 2rem; text-align: center; background: linear-gradient(135deg, ${theme.primary}, ${theme.accent}); color: #fff; }
.hero h1 { font-size: 2.8rem; margin-bottom: 1rem; }
.hero p { font-size: 1.15rem; max-width: 580px; margin: 0 auto 2rem; opacity: 0.9; }
.btn { display: inline-block; padding: 0.8rem 2rem; border-radius: 50px; font-weight: 700; text-decoration: none; transition: transform .2s; }
.btn-primary { background: ${theme.primary}; color: #fff; }
.btn-light { background: #fff; color: ${theme.primary}; }
.btn:hover { transform: translateY(-2px); }
.section { max-width: 960px; margin: 0 auto; padding: 4rem 2rem; }
.section h2 { font-size: 2rem; margin-bottom: 1.5rem; text-align: center; }
.grid { display: grid; gap: 1.5rem; }
.grid-3 { grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }
.grid-2 { grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); }
.card { background: ${theme.card}; border-radius: 16px; padding: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); transition: transform .3s; }
.card:hover { transform: translateY(-4px); }
.card .icon { font-size: 2rem; margin-bottom: 1rem; }
.card h3 { margin-bottom: 0.5rem; color: ${theme.text}; }
.card p { color: ${theme.muted}; }
.footer { background: ${theme.text}; color: ${theme.muted}; text-align: center; padding: 2.5rem 2rem; }
.footer a { color: ${theme.muted}; }
.input { width: 100%; padding: 0.8rem 1rem; border: 1px solid #ddd; border-radius: 10px; font-size: 1rem; }
.form-group { margin-bottom: 1rem; }
.form-group label { display: block; margin-bottom: 0.4rem; font-weight: 600; }
img.hero-img { width: 100%; max-height: 400px; object-fit: cover; border-radius: 16px; }
.badge { display: inline-block; padding: 0.3rem 0.8rem; border-radius: 20px; background: ${theme.accent}22; color: ${theme.primary}; font-size: 0.8rem; font-weight: 600; }
.price { font-size: 1.8rem; font-weight: 800; color: ${theme.primary}; }
.testimonial { background: ${theme.card}; border-radius: 16px; padding: 2rem; text-align: center; }
.testimonial .stars { color: #f5a623; margin-bottom: 0.5rem; }
.testimonial p { color: ${theme.muted}; font-style: italic; }
.testimonial .author { margin-top: 1rem; font-weight: 700; color: ${theme.text}; }
@media (max-width: 768px) { .hero h1 { font-size: 2rem; } .nav ul { display: none; } }
`;

const baseNav = (logo: string, links: string[]) => `
  <nav class="nav">
    <div class="logo">${logo}</div>
    <ul>${links.map((l) => `<li><a href="#${l.toLowerCase()}">${l}</a></li>`).join("")}</ul>
  </nav>`;

const footer = (name: string) => `
  <footer class="footer">
    <p>&copy; 2024 ${name}. All rights reserved.</p>
    <p style="margin-top:0.5rem;"><a href="#">Privacy</a> · <a href="#">Terms</a> · <a href="#">Contact</a></p>
  </footer>`;

const t = (primary: string, accent: string, bg = "#f8f9fc", card = "#fff", text = "#1a1a2e", muted = "#666") =>
  ({ primary, accent, bg, card, text, muted });

// --- Template generators ---

function business() {
  const theme = t("#2563eb", "#3b82f6");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BusinessPro — Consulting</title><style>${css(theme)}</style></head><body>
${baseNav("BusinessPro", ["Services", "About", "Team", "Contact"])}
<section class="hero" id="home"><h1>Grow Your Business With Us</h1><p>Professional consulting services that drive results and transform your organization.</p><a href="#contact" class="btn btn-light">Get Started</a></section>
<section class="section" id="services"><h2>Our Services</h2><div class="grid grid-3">
<div class="card"><div class="icon">📊</div><h3>Strategy</h3><p>Data-driven strategic planning to guide your business decisions.</p></div>
<div class="card"><div class="icon">💼</div><h3>Operations</h3><p>Optimize your operations for maximum efficiency and growth.</p></div>
<div class="card"><div class="icon">🎯</div><h3>Marketing</h3><p>Reach your target audience with proven marketing strategies.</p></div>
</div></section>
<section class="section" id="about"><h2>Why Choose Us</h2><div class="grid grid-2">
<div class="card"><h3>15+ Years Experience</h3><p>We've helped hundreds of businesses achieve their goals.</p></div>
<div class="card"><h3>Expert Team</h3><p>Our consultants bring deep industry knowledge to every project.</p></div>
</div></section>
<section class="section" id="contact"><h2>Contact Us</h2>
<form onsubmit="event.preventDefault();alert('Sent!')">
<div class="form-group"><label>Name</label><input class="input" placeholder="Your name"></div>
<div class="form-group"><label>Email</label><input class="input" type="email" placeholder="you@email.com"></div>
<div class="form-group"><label>Message</label><textarea class="input" rows="4" placeholder="How can we help?"></textarea></div>
<button class="btn btn-primary" type="submit">Send Message</button>
</form></section>
${footer("BusinessPro")}
</body></html>`;
}

function portfolio() {
  const theme = t("#8b5cf6", "#a78bfa", "#0f0f1e", "#1a1a2e", "#e7eaf6", "#999");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Portfolio</title><style>${css(theme)} + 
  .nav { background: rgba(15,15,30,0.9); border-bottom: 1px solid #2a2a4a; }
  .card { background: ${theme.card}; border: 1px solid #2a2a4a; }
  .project-thumb { height: 180px; border-radius: 12px; margin-bottom: 1rem; }
  </style></head><body>
${baseNav("YourName", ["Work", "About", "Contact"])}
<section class="hero" id="home"><div style="font-size:4rem;margin-bottom:1rem">👨‍💻</div><h1>Your Name</h1><p>Full-Stack Developer & UI Designer — building beautiful web experiences.</p><a href="#work" class="btn btn-light">View Work</a></section>
<section class="section" id="work"><h2>Featured Projects</h2><div class="grid grid-3">
<div class="card"><div class="project-thumb" style="background:linear-gradient(135deg,#667eea,#764ba2)"></div><h3>Project Alpha</h3><p>A SaaS dashboard built with React.</p></div>
<div class="card"><div class="project-thumb" style="background:linear-gradient(135deg,#f093fb,#f5576c)"></div><h3>Project Beta</h3><p>An e-commerce mobile app.</p></div>
<div class="card"><div class="project-thumb" style="background:linear-gradient(135deg,#4facfe,#00f2fe)"></div><h3>Project Gamma</h3><p>Real-time chat with WebSockets.</p></div>
</div></section>
<section class="section" id="about"><h2>About Me</h2><div class="card"><p>I'm a passionate developer with 5+ years of experience creating modern web applications. I specialize in React, Node.js, and UI/UX design. When I'm not coding, you'll find me exploring new tech and contributing to open source.</p></div></section>
<section class="section" id="contact"><h2>Get In Touch</h2>
<form onsubmit="event.preventDefault();alert('Sent!')">
<div class="form-group"><label>Name</label><input class="input" placeholder="Your name"></div>
<div class="form-group"><label>Email</label><input class="input" type="email" placeholder="you@email.com"></div>
<button class="btn btn-primary" type="submit">Send Message</button>
</form></section>
${footer("YourName")}
</body></html>`;
}

function ecommerce() {
  const theme = t("#e11d48", "#f43f5e", "#f5f5f5", "#fff", "#222", "#777");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ShopMart</title><style>${css(theme)} + 
  .product-img { height: 200px; border-radius: 12px; margin-bottom: 1rem; }
  .filters { display:flex;gap:0.5rem;justify-content:center;padding:1rem 2rem;flex-wrap:wrap; }
  .filter { padding:0.4rem 1rem;border-radius:20px;background:#fff;cursor:pointer;border:1px solid #eee;font-size:0.85rem; }
  .filter.active,.filter:hover { background:${theme.primary};color:#fff; }
  </style></head><body>
${baseNav("ShopMart", ["Shop", "Deals", "About"])}
<div style="background:${theme.primary};color:#fff;text-align:center;padding:0.6rem;font-size:0.85rem">🚚 Free shipping on orders over $50</div>
<section class="hero" id="home" style="padding:4rem 2rem"><h1>Shop the Latest Trends</h1><p>Discover amazing products at unbeatable prices.</p><a href="#shop" class="btn btn-light">Shop Now</a></section>
<div class="filters" id="shop">
<div class="filter active">All</div><div class="filter">Electronics</div><div class="filter">Fashion</div><div class="filter">Home</div><div class="filter">Sports</div>
</div>
<section class="section" style="padding-top:1rem"><div class="grid grid-3">
${[
    { n: "Wireless Headphones", p: "$79.99", c: "linear-gradient(135deg,#f093fb,#f5576c)" },
    { n: "Smart Watch", p: "$129.99", c: "linear-gradient(135deg,#4facfe,#00f2fe)" },
    { n: "Running Shoes", p: "$59.99", c: "linear-gradient(135deg,#43e97b,#38f9d7)" },
    { n: "Sunglasses", p: "$24.99", c: "linear-gradient(135deg,#fa709a,#fee140)" },
    { n: "Backpack", p: "$44.99", c: "linear-gradient(135deg,#a8edea,#fed6e3)" },
    { n: "Desk Lamp", p: "$34.99", c: "linear-gradient(135deg,#d299c2,#fef9d7)" },
  ].map((p) => `<div class="card"><div class="product-img" style="background:${p.c}"></div><h3>${p.n}</h3><p class="price">${p.p}</p><button class="btn btn-primary" style="width:100%;margin-top:0.8rem">Add to Cart</button></div>`).join("")}
</div></section>
${footer("ShopMart")}
</body></html>`;
}

function blog() {
  const theme = t("#059669", "#10b981", "#fafafa", "#fff", "#222", "#666");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>DevBlog</title><style>${css(theme)} + 
  .featured { margin-bottom:2rem; }
  .featured .banner { height:280px;border-radius:16px;background:linear-gradient(135deg,${theme.primary},${theme.accent});margin-bottom:1rem; }
  .post-row { display:flex;gap:1rem;background:${theme.card};border-radius:12px;padding:1rem;margin-bottom:1rem;box-shadow:0 1px 6px rgba(0,0,0,0.04); }
  .post-row .thumb { width:90px;height:90px;border-radius:10px;flex-shrink:0; }
  .tag { color:${theme.primary};font-size:0.75rem;font-weight:700;text-transform:uppercase; }
  </style></head><body>
${baseNav("DevBlog", ["Home", "Categories", "About"])}
<div class="section" style="max-width:760px">
<article class="featured"><div class="banner"></div><span class="tag">Featured</span><h2 style="margin:0.5rem 0">Getting Started with Modern Web Development</h2><p style="color:${theme.muted}">A comprehensive guide to building your first website with HTML, CSS, and JavaScript.</p></article>
${[
    { t: "Understanding CSS Grid", d: "A deep dive into CSS layout", date: "Nov 15", c: "linear-gradient(135deg,#4facfe,#00f2fe)" },
    { t: "JavaScript ES2024 Features", d: "Newest language features", date: "Nov 10", c: "linear-gradient(135deg,#43e97b,#38f9d7)" },
    { t: "Building APIs with Node.js", d: "Create RESTful APIs", date: "Nov 5", c: "linear-gradient(135deg,#f093fb,#f5576c)" },
  ].map((p) => `<div class="post-row"><div class="thumb" style="background:${p.c}"></div><div><h3>${p.t}</h3><p style="color:${theme.muted};font-size:0.85rem">${p.d}</p><p style="color:#aaa;font-size:0.75rem">${p.date}, 2024</p></div></div>`).join("")}
</div>
${footer("DevBlog")}
</body></html>`;
}

function restaurant() {
  const theme = t("#dc2626", "#ef4444", "#fff", "#fff", "#1a1a1a", "#666");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bella Cucina</title><style>${css(theme)} + 
  .menu-cat { margin-bottom:2rem; }
  .menu-cat h3 { border-bottom:2px solid ${theme.primary};padding-bottom:0.5rem;margin-bottom:1rem;color:${theme.primary}; }
  .menu-item { display:flex;justify-content:space-between;padding:0.8rem 0;border-bottom:1px dashed #eee; }
  .menu-item .name { font-weight:600; }
  .menu-item .price { color:${theme.primary};font-weight:700; }
  .reserve { background:${theme.text};color:#fff;padding:3rem 2rem;text-align:center; }
  .reserve input,.reserve select { padding:0.8rem;border:none;border-radius:8px;width:100%; }
  </style></head><body>
${baseNav("Bella Cucina", ["Menu", "Hours", "Reserve"])}
<section class="hero" style="background:linear-gradient(135deg,rgba(0,0,0,0.5),rgba(0,0,0,0.3)),linear-gradient(135deg,#f093fb,#f5576c)"><h1>Bella Cucina</h1><p>Authentic Italian cuisine in the heart of the city</p></section>
<section class="section" id="menu"><h2>Our Menu</h2>
<div class="menu-cat"><h3>Starters</h3>
<div class="menu-item"><div><div class="name">Bruschetta</div><div style="color:#888;font-size:0.85rem">Grilled bread, tomato, basil</div></div><div class="price">$8.99</div></div>
<div class="menu-item"><div><div class="name">Caprese Salad</div><div style="color:#888;font-size:0.85rem">Fresh mozzarella, tomato, basil</div></div><div class="price">$10.99</div></div>
</div>
<div class="menu-cat"><h3>Main Courses</h3>
<div class="menu-item"><div><div class="name">Margherita Pizza</div><div style="color:#888;font-size:0.85rem">Tomato, mozzarella, basil</div></div><div class="price">$14.99</div></div>
<div class="menu-item"><div><div class="name">Carbonara</div><div style="color:#888;font-size:0.85rem">Pancetta, egg, parmesan</div></div><div class="price">$16.99</div></div>
</div>
<div class="menu-cat"><h3>Desserts</h3>
<div class="menu-item"><div><div class="name">Tiramisu</div><div style="color:#888;font-size:0.85rem">Coffee, mascarpone, cocoa</div></div><div class="price">$7.99</div></div>
</div></section>
<section class="reserve" id="reserve"><h2>Reserve a Table</h2><p style="color:#aaa;margin:1rem 0">Mon-Sun: 11AM - 11PM</p>
<form onsubmit="event.preventDefault();alert('Reserved!')" style="max-width:400px;margin:0 auto;display:grid;gap:1rem">
<input placeholder="Your Name" required><input type="date" required><select><option>2 people</option><option>4 people</option><option>6 people</option></select>
<button class="btn btn-primary" type="submit">Book Table</button></form>
</section>
${footer("Bella Cucina")}
</body></html>`;
}

function landing() {
  const theme = t("#7c3aed", "#8b5cf6");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>LaunchPad — SaaS Landing</title><style>${css(theme)} + 
  .pricing { display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1.5rem;max-width:800px;margin:0 auto; }
  .plan { background:${theme.card};border-radius:16px;padding:2rem;text-align:center;box-shadow:0 2px 12px rgba(0,0,0,0.06); }
  .plan.featured { border:2px solid ${theme.primary}; }
  .plan h3 { margin-bottom:0.5rem; }
  .stats { display:flex;justify-content:center;gap:3rem;padding:3rem 2rem;background:${theme.bg}; }
  .stat { text-align:center; }
  .stat .num { font-size:2.5rem;font-weight:800;color:${theme.primary}; }
  </style></head><body>
${baseNav("LaunchPad", ["Features", "Pricing", "Contact"])}
<section class="hero"><h1>Launch Your SaaS in Days</h1><p>The all-in-one platform to build, ship, and scale your software business.</p><a href="#pricing" class="btn btn-light">Start Free Trial</a></section>
<div class="stats"><div class="stat"><div class="num">10K+</div><div>Users</div></div><div class="stat"><div class="num">99.9%</div><div>Uptime</div></div><div class="stat"><div class="num">24/7</div><div>Support</div></div></div>
<section class="section" id="features"><h2>Everything You Need</h2><div class="grid grid-3">
<div class="card"><div class="icon">⚡</div><h3>Fast Deploy</h3><p>Deploy in seconds with one click.</p></div>
<div class="card"><div class="icon">🔒</div><h3>Secure</h3><p>Enterprise-grade security built in.</p></div>
<div class="card"><div class="icon">📈</div><h3>Analytics</h3><p>Real-time insights and reporting.</p></div>
</div></section>
<section class="section" id="pricing"><h2>Simple Pricing</h2><div class="pricing">
<div class="plan"><h3>Starter</h3><p class="price">$9/mo</p><p style="color:${theme.muted};margin:1rem 0">5 projects<br>1GB storage<br>Basic support</p><button class="btn btn-primary">Choose</button></div>
<div class="plan featured"><span class="badge">Popular</span><h3>Pro</h3><p class="price">$29/mo</p><p style="color:${theme.muted};margin:1rem 0">Unlimited projects<br>50GB storage<br>Priority support</p><button class="btn btn-primary">Choose</button></div>
<div class="plan"><h3>Enterprise</h3><p class="price">$99/mo</p><p style="color:${theme.muted};margin:1rem 0">Everything in Pro<br>Unlimited storage<br>Dedicated support</p><button class="btn btn-primary">Choose</button></div>
</div></section>
${footer("LaunchPad")}
</body></html>`;
}

function medical() {
  const theme = t("#0891b2", "#06b6d4", "#f0f9ff", "#fff", "#0c4a6e", "#64748b");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MediCare — Health Clinic</title><style>${css(theme)}</style></head><body>
${baseNav("MediCare", ["Services", "Doctors", "Appointment"])}
<section class="hero"><h1>Your Health, Our Priority</h1><p>Comprehensive medical care for you and your family. Book an appointment today.</p><a href="#appointment" class="btn btn-light">Book Appointment</a></section>
<section class="section" id="services"><h2>Our Services</h2><div class="grid grid-3">
<div class="card"><div class="icon">🩺</div><h3>General Checkup</h3><p>Routine health examinations and screenings.</p></div>
<div class="card"><div class="icon">❤️</div><h3>Cardiology</h3><p>Heart health diagnostics and treatment.</p></div>
<div class="card"><div class="icon">🦷</div><h3>Dental Care</h3><p>Complete dental services for all ages.</p></div>
</div></section>
<section class="section" id="doctors"><h2>Our Doctors</h2><div class="grid grid-3">
<div class="card" style="text-align:center"><div style="width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,${theme.primary},${theme.accent});margin:0 auto 1rem"></div><h3>Dr. Sarah Johnson</h3><p>Cardiologist — 15 years experience</p></div>
<div class="card" style="text-align:center"><div style="width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,#4facfe,#00f2fe);margin:0 auto 1rem"></div><h3>Dr. Michael Chen</h3><p>Dentist — 10 years experience</p></div>
<div class="card" style="text-align:center"><div style="width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,#43e97b,#38f9d7);margin:0 auto 1rem"></div><h3>Dr. Emily Rodriguez</h3><p>General Physician — 12 years experience</p></div>
</div></section>
<section class="section" id="appointment"><h2>Book an Appointment</h2>
<form onsubmit="event.preventDefault();alert('Appointment booked!')">
<div class="form-group"><label>Full Name</label><input class="input" placeholder="Your name"></div>
<div class="form-group"><label>Phone</label><input class="input" placeholder="Phone number"></div>
<div class="form-group"><label>Preferred Date</label><input class="input" type="date"></div>
<div class="form-group"><label>Department</label><select class="input"><option>General</option><option>Cardiology</option><option>Dental</option></select></div>
<button class="btn btn-primary" type="submit">Book Now</button>
</form></section>
${footer("MediCare")}
</body></html>`;
}

function education() {
  const theme = t("#d97706", "#f59e0b", "#fffbf0", "#fff", "#1a1a1a", "#666");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>EduPro — Online Learning</title><style>${css(theme)} + 
  .course-thumb { height:140px;border-radius:12px;margin-bottom:1rem; }
  .lesson { display:flex;align-items:center;gap:1rem;padding:0.8rem;border-bottom:1px solid #eee; }
  .lesson .num { width:32px;height:32px;border-radius:50%;background:${theme.primary};color:#fff;display:grid;place-items:center;font-weight:700;font-size:0.85rem; }
  </style></head><body>
${baseNav("EduPro", ["Courses", "Teachers", "Enroll"])}
<section class="hero"><h1>Learn Without Limits</h1><p>Access thousands of courses taught by expert instructors. Start your learning journey today.</p><a href="#courses" class="btn btn-light">Browse Courses</a></section>
<section class="section" id="courses"><h2>Popular Courses</h2><div class="grid grid-3">
${[
    { n: "Web Development Bootcamp", p: "$49.99", c: "linear-gradient(135deg,#667eea,#764ba2)" },
    { n: "Data Science with Python", p: "$59.99", c: "linear-gradient(135deg,#4facfe,#00f2fe)" },
    { n: "Digital Marketing Masterclass", p: "$39.99", c: "linear-gradient(135deg,#f093fb,#f5576c)" },
    { n: "Graphic Design Fundamentals", p: "$44.99", c: "linear-gradient(135deg,#43e97b,#38f9d7)" },
    { n: "Mobile App Development", p: "$54.99", c: "linear-gradient(135deg,#fa709a,#fee140)" },
    { n: "Business Strategy", p: "$34.99", c: "linear-gradient(135deg,#d299c2,#fef9d7)" },
  ].map((c) => `<div class="card"><div class="course-thumb" style="background:${c.c}"></div><h3>${c.n}</h3><p class="price">${c.p}</p><button class="btn btn-primary" style="width:100%;margin-top:0.8rem">Enroll Now</button></div>`).join("")}
</div></section>
${footer("EduPro")}
</body></html>`;
}

function realestate() {
  const theme = t("#0d9488", "#14b8a6", "#f5f5f5", "#fff", "#1a1a1a", "#666");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>EstateHub — Real Estate</title><style>${css(theme)} + 
  .property-img { height:200px;border-radius:12px;margin-bottom:1rem; }
  .property-tag { position:absolute;top:1rem;right:1rem;background:${theme.primary};color:#fff;padding:0.3rem 0.8rem;border-radius:20px;font-size:0.75rem;font-weight:700; }
  .property-card { position:relative; }
  .search-bar { display:flex;gap:0.5rem;max-width:600px;margin:0 auto; }
  </style></head><body>
${baseNav("EstateHub", ["Buy", "Rent", "Sell", "Agents"])}
<section class="hero"><h1>Find Your Dream Home</h1><p>Thousands of properties at your fingertips.</p>
<div class="search-bar" style="margin-top:1.5rem"><input class="input" placeholder="City, area, or zip"><button class="btn btn-light">Search</button></div></section>
<section class="section" id="buy"><h2>Featured Properties</h2><div class="grid grid-3">
${[
    { n: "Modern Villa", p: "$850,000", loc: "Beverly Hills, CA", c: "linear-gradient(135deg,#667eea,#764ba2)", tag: "For Sale" },
    { n: "Cozy Apartment", p: "$2,500/mo", loc: "Downtown NYC", c: "linear-gradient(135deg,#f093fb,#f5576c)", tag: "For Rent" },
    { n: "Family House", p: "$450,000", loc: "Austin, TX", c: "linear-gradient(135deg,#43e97b,#38f9d7)", tag: "For Sale" },
    { n: "Penthouse Suite", p: "$1.2M", loc: "Miami, FL", c: "linear-gradient(135deg,#4facfe,#00f2fe)", tag: "For Sale" },
    { n: "Suburban Home", p: "$320,000", loc: "Denver, CO", c: "linear-gradient(135deg,#fa709a,#fee140)", tag: "For Sale" },
    { n: "Studio Flat", p: "$1,800/mo", loc: "Seattle, WA", c: "linear-gradient(135deg,#a8edea,#fed6e3)", tag: "For Rent" },
  ].map((p) => `<div class="card property-card"><span class="property-tag">${p.tag}</span><div class="property-img" style="background:${p.c}"></div><h3>${p.n}</h3><p style="color:${theme.muted}">📍 ${p.loc}</p><p class="price" style="margin-top:0.5rem">${p.p}</p></div>`).join("")}
</div></section>
${footer("EstateHub")}
</body></html>`;
}

function travel() {
  const theme = t("#0284c7", "#0ea5e9", "#f0f9ff", "#fff", "#0c4a6e", "#64748b");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>WanderLust — Travel</title><style>${css(theme)} + 
  .dest-img { height:220px;border-radius:12px;margin-bottom:1rem; }
  .package { position:relative; }
  .package .discount { position:absolute;top:1rem;left:1rem;background:#ef4444;color:#fff;padding:0.3rem 0.6rem;border-radius:8px;font-size:0.75rem;font-weight:700; }
  </style></head><body>
${baseNav("WanderLust", ["Destinations", "Packages", "Contact"])}
<section class="hero" style="background:linear-gradient(135deg,rgba(0,0,0,0.3),rgba(0,0,0,0.1)),linear-gradient(135deg,#0ea5e9,#0284c7)"><h1>Explore the World</h1><p>Discover breathtaking destinations and book your next adventure.</p><a href="#packages" class="btn btn-light">View Packages</a></section>
<section class="section" id="destinations"><h2>Top Destinations</h2><div class="grid grid-3">
${[
    { n: "Paris, France", d: "7 days · $1,299", c: "linear-gradient(135deg,#f093fb,#f5576c)" },
    { n: "Tokyo, Japan", d: "10 days · $2,199", c: "linear-gradient(135deg,#4facfe,#00f2fe)" },
    { n: "Bali, Indonesia", d: "5 days · $899", c: "linear-gradient(135deg,#43e97b,#38f9d7)" },
    { n: "New York, USA", d: "4 days · $999", c: "linear-gradient(135deg,#fa709a,#fee140)" },
    { n: "Dubai, UAE", d: "6 days · $1,599", c: "linear-gradient(135deg,#d299c2,#fef9d7)" },
    { n: "Istanbul, Turkey", d: "5 days · $799", c: "linear-gradient(135deg,#a8edea,#fed6e3)" },
  ].map((p) => `<div class="card package"><div class="dest-img" style="background:${p.c}"></div><h3>${p.n}</h3><p style="color:${theme.muted}">${p.d}</p><button class="btn btn-primary" style="width:100%;margin-top:0.8rem">Book Now</button></div>`).join("")}
</div></section>
${footer("WanderLust")}
</body></html>`;
}

function fitness() {
  const theme = t("#dc2626", "#ef4444", "#0a0a0a", "#1a1a1a", "#fff", "#999");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PowerFit — Gym & Fitness</title><style>${css(theme)} + 
  .nav { background:rgba(10,10,10,0.9);border-bottom:1px solid #2a2a2a; }
  .nav a { color:#ccc; }
  .card { background:#1a1a1a;border:1px solid #2a2a2a; }
  .plan { text-align:center; }
  .plan.featured { border:2px solid ${theme.primary}; }
  .trainer-img { width:100px;height:100px;border-radius:50%;margin:0 auto 1rem; }
  </style></head><body>
${baseNav("PowerFit", ["Classes", "Trainers", "Pricing"])}
<section class="hero" style="background:linear-gradient(135deg,#1a1a1a,#333)"><h1>Train Hard, Live Strong</h1><p>Transform your body with our expert trainers and state-of-the-art equipment.</p><a href="#pricing" class="btn btn-primary">Join Now</a></section>
<section class="section" id="classes"><h2>Our Classes</h2><div class="grid grid-3">
<div class="card"><div class="icon">🏋️</div><h3>Strength Training</h3><p>Build muscle and increase power.</p></div>
<div class="card"><div class="icon">🧘</div><h3>Yoga & Pilates</h3><p>Improve flexibility and mindfulness.</p></div>
<div class="card"><div class="icon">🚴</div><h3>Cycling</h3><p>High-intensity cycling workouts.</p></div>
</div></section>
<section class="section" id="trainers"><h2>Meet Our Trainers</h2><div class="grid grid-3">
<div class="card" style="text-align:center"><div class="trainer-img" style="background:linear-gradient(135deg,#ef4444,#f5576c)"></div><h3>Mike Strong</h3><p>Strength Coach</p></div>
<div class="card" style="text-align:center"><div class="trainer-img" style="background:linear-gradient(135deg,#4facfe,#00f2fe)"></div><h3>Lisa Flex</h3><p>Yoga Instructor</p></div>
<div class="card" style="text-align:center"><div class="trainer-img" style="background:linear-gradient(135deg,#43e97b,#38f9d7)"></div><h3>Tom Cardio</h3><p>Cycling Coach</p></div>
</div></section>
<section class="section" id="pricing"><h2>Membership Plans</h2><div class="grid grid-3" style="max-width:800px;margin:0 auto">
<div class="card plan"><h3>Basic</h3><p class="price" style="color:#fff">$29/mo</p><p style="color:#999;margin:1rem 0">Gym access<br>2 classes/week</p><button class="btn btn-primary">Join</button></div>
<div class="card plan featured"><span class="badge">Best Value</span><h3>Premium</h3><p class="price" style="color:#fff">$59/mo</p><p style="color:#999;margin:1rem 0">Unlimited access<br>All classes<br>1 PT session/mo</p><button class="btn btn-primary">Join</button></div>
<div class="card plan"><h3>Elite</h3><p class="price" style="color:#fff">$99/mo</p><p style="color:#999;margin:1rem 0">Everything +<br>Unlimited PT<br>Nutrition plan</p><button class="btn btn-primary">Join</button></div>
</div></section>
${footer("PowerFit")}
</body></html>`;
}

function photography() {
  const theme = t("#1a1a1a", "#333", "#0a0a0a", "#1a1a1a", "#fff", "#888");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>LensCraft — Photography</title><style>${css(theme)} + 
  .nav { background:rgba(10,10,10,0.9);border-bottom:1px solid #222; }
  .nav a { color:#aaa; }
  .gallery { columns:3;column-gap:1rem; }
  .gallery .photo { break-inside:avoid;margin-bottom:1rem;border-radius:12px; }
  </style></head><body>
${baseNav("LensCraft", ["Portfolio", "About", "Book"])}
<section class="hero" style="background:linear-gradient(135deg,#0a0a0a,#333)"><h1>Capturing Moments</h1><p>Professional photography that tells your story.</p></section>
<section class="section" id="portfolio"><h2>Portfolio</h2><div class="gallery">
${[
    "linear-gradient(135deg,#667eea,#764ba2)",
    "linear-gradient(135deg,#f093fb,#f5576c)",
    "linear-gradient(135deg,#4facfe,#00f2fe)",
    "linear-gradient(135deg,#43e97b,#38f9d7)",
    "linear-gradient(135deg,#fa709a,#fee140)",
    "linear-gradient(135deg,#d299c2,#fef9d7)",
    "linear-gradient(135deg,#a8edea,#fed6e3)",
    "linear-gradient(135deg,#ff9a9e,#fecfef)",
    "linear-gradient(135deg,#f6d365,#fda085)",
  ].map((c, i) => `<div class="photo" style="height:${180 + (i % 3) * 60}px;background:${c}"></div>`).join("")}
</div></section>
<section class="section" id="book"><h2>Book a Session</h2>
<form onsubmit="event.preventDefault();alert('Booked!')">
<div class="form-group"><label>Name</label><input class="input" placeholder="Your name"></div>
<div class="form-group"><label>Date</label><input class="input" type="date"></div>
<div class="form-group"><label>Type</label><select class="input"><option>Portrait</option><option>Wedding</option><option>Event</option><option>Product</option></select></div>
<button class="btn btn-primary" type="submit">Book Now</button>
</form></section>
${footer("LensCraft")}
</body></html>`;
}

function music() {
  const theme = t("#a855f7", "#c084fc", "#0d0d1a", "#1a1a2e", "#fff", "#888");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BeatMaker — Music</title><style>${css(theme)} + 
  .nav { background:rgba(13,13,26,0.9);border-bottom:1px solid #2a2a4a; }
  .nav a { color:#aaa; }
  .card { background:#1a1a2e;border:1px solid #2a2a4a; }
  .track { display:flex;align-items:center;gap:1rem;padding:1rem;background:#1a1a2e;border-radius:12px;margin-bottom:0.5rem; }
  .track .play { width:48px;height:48px;border-radius:50%;background:${theme.primary};display:grid;place-items:center;color:#fff;cursor:pointer;font-size:1.2rem; }
  .album-img { width:100%;height:180px;border-radius:12px;margin-bottom:1rem; }
  </style></head><body>
${baseNav("BeatMaker", ["Music", "Albums", "Tour"])}
<section class="hero" style="background:linear-gradient(135deg,#a855f7,#6366f1)"><h1>New Album Out Now</h1><p>Stream "Midnight Frequencies" on all platforms.</p><a href="#" class="btn btn-light">▶ Listen Now</a></section>
<section class="section" id="music"><h2>Latest Tracks</h2>
${[
    { n: "Midnight Drive", d: "3:42" },
    { n: "Electric Dreams", d: "4:15" },
    { n: "Neon Lights", d: "3:28" },
    { n: "City Pulse", d: "5:01" },
  ].map((t) => `<div class="track"><div class="play">▶</div><div style="flex:1"><h3>${t.n}</h3><p style="color:#888;font-size:0.85rem">${t.d}</p></div></div>`).join("")}
</section>
<section class="section" id="albums"><h2>Albums</h2><div class="grid grid-3">
${[
    { n: "Midnight Frequencies", c: "linear-gradient(135deg,#a855f7,#6366f1)" },
    { n: "Synthwave Nights", c: "linear-gradient(135deg,#f093fb,#f5576c)" },
    { n: "Electric Soul", c: "linear-gradient(135deg,#4facfe,#00f2fe)" },
  ].map((a) => `<div class="card"><div class="album-img" style="background:${a.c}"></div><h3>${a.n}</h3><button class="btn btn-primary" style="width:100%">Listen</button></div>`).join("")}
</div></section>
${footer("BeatMaker")}
</body></html>`;
}

function gaming() {
  const theme = t("#e11d48", "#f43f5e", "#0a0a0f", "#13131f", "#fff", "#888");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GameZone — Gaming</title><style>${css(theme)} + 
  .nav { background:rgba(10,10,15,0.9);border-bottom:1px solid #222; }
  .nav a { color:#aaa; }
  .card { background:#13131f;border:1px solid #2a2a3a; }
  .game-img { height:200px;border-radius:12px;margin-bottom:1rem; }
  </style></head><body>
${baseNav("GameZone", ["Games", "News", "Community"])}
<section class="hero" style="background:linear-gradient(135deg,#e11d48,#7c3aed)"><h1>Level Up Your Game</h1><p>The ultimate destination for gamers. Reviews, guides, and community.</p><a href="#games" class="btn btn-light">Browse Games</a></section>
<section class="section" id="games"><h2>Trending Games</h2><div class="grid grid-3">
${[
    { n: "Cyber Quest 2077", g: "RPG", c: "linear-gradient(135deg,#e11d48,#7c3aed)" },
    { n: "Battle Royale X", g: "FPS", c: "linear-gradient(135deg,#f093fb,#f5576c)" },
    { n: "Space Raiders", g: "Sci-Fi", c: "linear-gradient(135deg,#4facfe,#00f2fe)" },
    { n: "Dragon Realm", g: "Fantasy", c: "linear-gradient(135deg,#43e97b,#38f9d7)" },
    { n: "Speed Racers", g: "Racing", c: "linear-gradient(135deg,#fa709a,#fee140)" },
    { n: "Zombie Survival", g: "Horror", c: "linear-gradient(135deg,#d299c2,#fef9d7)" },
  ].map((g) => `<div class="card"><div class="game-img" style="background:${g.c}"></div><span class="badge">${g.g}</span><h3 style="margin-top:0.5rem">${g.n}</h3><div style="margin-top:0.5rem;color:#f5a623">★★★★★</div></div>`).join("")}
</div></section>
${footer("GameZone")}
</body></html>`;
}

function news() {
  const theme = t("#1e40af", "#3b82f6", "#f5f5f5", "#fff", "#1a1a1a", "#666");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>DailyPulse — News</title><style>${css(theme)} + 
  .news-featured { margin-bottom:2rem; }
  .news-featured .banner { height:300px;border-radius:16px;background:linear-gradient(135deg,${theme.primary},${theme.accent});margin-bottom:1rem; }
  .news-grid { display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:1.5rem; }
  .news-card { background:${theme.card};border-radius:12px;overflow:hidden;box-shadow:0 1px 6px rgba(0,0,0,0.06); }
  .news-card .thumb { height:140px; }
  .news-card .body { padding:1rem; }
  .cat { display:inline-block;padding:0.2rem 0.6rem;border-radius:6px;background:${theme.primary}22;color:${theme.primary};font-size:0.7rem;font-weight:700;text-transform:uppercase; }
  </style></head><body>
${baseNav("DailyPulse", ["World", "Tech", "Sports", "Business"])}
<div class="section" style="max-width:900px">
<article class="news-featured"><div class="banner"></div><span class="cat">Breaking</span><h2 style="margin:0.5rem 0">Major Tech Announcement Shakes the Industry</h2><p style="color:${theme.muted}">A groundbreaking development that could change everything we know about technology.</p></article>
<div class="news-grid">
${[
    { t: "Market Hits Record High", c: "Business", g: "linear-gradient(135deg,#43e97b,#38f9d7)" },
    { t: "New Space Mission Launch", c: "Science", g: "linear-gradient(135deg,#4facfe,#00f2fe)" },
    { t: "Championship Finals Tonight", c: "Sports", g: "linear-gradient(135deg,#f093fb,#f5576c)" },
    { t: "AI Breakthrough Announced", c: "Tech", g: "linear-gradient(135deg,#667eea,#764ba2)" },
  ].map((n) => `<div class="news-card"><div class="thumb" style="background:${n.g}"></div><div class="body"><span class="cat">${n.c}</span><h3 style="margin:0.5rem 0;font-size:1rem">${n.t}</h3><p style="color:#aaa;font-size:0.75rem">2 hours ago</p></div></div>`).join("")}
</div>
</div>
${footer("DailyPulse")}
</body></html>`;
}

function event() {
  const theme = t("#db2777", "#ec4899", "#fdf2f8", "#fff", "#1a1a1a", "#666");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>EventPro — Conference</title><style>${css(theme)} + 
  .countdown { display:flex;gap:1rem;justify-content:center;margin:2rem 0; }
  .count-box { background:${theme.card};border-radius:12px;padding:1rem 1.5rem;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,0.06); }
  .count-box .num { font-size:2rem;font-weight:800;color:${theme.primary}; }
  .schedule-item { display:flex;gap:1rem;padding:1rem;background:${theme.card};border-radius:12px;margin-bottom:0.5rem; }
  .schedule-item .time { font-weight:700;color:${theme.primary};min-width:80px; }
  </style></head><body>
${baseNav("EventPro", ["Schedule", "Speakers", "Register"])}
<section class="hero"><h1>TechConf 2024</h1><p>The biggest tech conference of the year. December 15-17, San Francisco.</p>
<div class="countdown"><div class="count-box"><div class="num">23</div><div>Days</div></div><div class="count-box"><div class="num">12</div><div>Hours</div></div><div class="count-box"><div class="num">45</div><div>Mins</div></div></div>
<a href="#register" class="btn btn-light">Register Now</a></section>
<section class="section" id="schedule"><h2>Schedule</h2>
${[
    { t: "09:00", n: "Opening Keynote", d: "Main Hall" },
    { t: "10:30", n: "AI & Machine Learning", d: "Room A" },
    { t: "13:00", n: "Lunch Break", d: "Lounge" },
    { t: "14:00", n: "Web Development Workshop", d: "Room B" },
    { t: "16:00", n: "Panel Discussion", d: "Main Hall" },
  ].map((s) => `<div class="schedule-item"><div class="time">${s.t}</div><div><h3>${s.n}</h3><p style="color:${theme.muted};font-size:0.85rem">${s.d}</p></div></div>`).join("")}
</section>
<section class="section" id="register"><h2>Get Your Ticket</h2>
<form onsubmit="event.preventDefault();alert('Registered!')">
<div class="form-group"><label>Name</label><input class="input" placeholder="Full name"></div>
<div class="form-group"><label>Email</label><input class="input" type="email" placeholder="you@email.com"></div>
<div class="form-group"><label>Ticket Type</label><select class="input"><option>General - $199</option><option>VIP - $499</option><option>Student - $99</option></select></div>
<button class="btn btn-primary" type="submit">Register</button>
</form></section>
${footer("EventPro")}
</body></html>`;
}

function agency() {
  const theme = t("#4f46e5", "#6366f1", "#f8f8ff", "#fff", "#1a1a2e", "#666");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>CreativeLab — Digital Agency</title><style>${css(theme)}</style></head><body>
${baseNav("CreativeLab", ["Work", "Services", "Team", "Contact"])}
<section class="hero"><h1>We Build Digital Experiences</h1><p>A creative agency crafting brands, websites, and campaigns that matter.</p><a href="#contact" class="btn btn-light">Start a Project</a></section>
<section class="section" id="services"><h2>What We Do</h2><div class="grid grid-3">
<div class="card"><div class="icon">🎨</div><h3>Branding</h3><p>Identity design, logos, and brand guidelines.</p></div>
<div class="card"><div class="icon">💻</div><h3>Web Design</h3><p>Beautiful, responsive websites that convert.</p></div>
<div class="card"><div class="icon">📱</div><h3>Social Media</h3><p>Content strategy and social media management.</p></div>
<div class="card"><div class="icon">🎬</div><h3>Video</h3><p>Promotional videos and motion graphics.</p></div>
<div class="card"><div class="icon">📸</div><h3>Photography</h3><p>Product, event, and brand photography.</p></div>
<div class="card"><div class="icon">✏️</div><h3>Content</h3><p>Copywriting and content marketing.</p></div>
</div></section>
<section class="section" id="work"><h2>Recent Work</h2><div class="grid grid-3">
${["linear-gradient(135deg,#667eea,#764ba2)", "linear-gradient(135deg,#f093fb,#f5576c)", "linear-gradient(135deg,#4facfe,#00f2fe)"].map((c) => `<div class="card"><div style="height:160px;border-radius:12px;background:${c};margin-bottom:1rem"></div><h3>Project Name</h3><p>Branding & Web Design</p></div>`).join("")}
</div></section>
${footer("CreativeLab")}
</body></html>`;
}

function nonprofit() {
  const theme = t("#059669", "#10b981", "#f0fdf4", "#fff", "#064e3b", "#666");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HopeFound — Nonprofit</title><style>${css(theme)} + 
  .donate-box { background:${theme.primary};color:#fff;border-radius:16px;padding:2rem;text-align:center; }
  .donate-amount { display:flex;gap:0.5rem;justify-content:center;margin:1rem 0; }
  .donate-amount button { padding:0.6rem 1.2rem;border:none;border-radius:8px;background:#fff;color:${theme.primary};font-weight:700;cursor:pointer; }
  </style></head><body>
${baseNav("HopeFound", ["About", "Programs", "Donate"])}
<section class="hero" style="background:linear-gradient(135deg,#059669,#10b981)"><h1>Make a Difference Today</h1><p>Together we can change lives. Join our mission to help those in need.</p><a href="#donate" class="btn btn-light">Donate Now</a></section>
<section class="section" id="about"><h2>Our Impact</h2><div class="grid grid-3">
<div class="card" style="text-align:center"><div style="font-size:2.5rem;font-weight:800;color:${theme.primary}">10K+</div><p>People Helped</p></div>
<div class="card" style="text-align:center"><div style="font-size:2.5rem;font-weight:800;color:${theme.primary}">50+</div><p>Programs Run</p></div>
<div class="card" style="text-align:center"><div style="font-size:2.5rem;font-weight:800;color:${theme.primary}">25</div><p>Countries</p></div>
</div></section>
<section class="section" id="donate"><div class="donate-box"><h2>Your Donation Changes Lives</h2><div class="donate-amount"><button>$10</button><button>$25</button><button>$50</button><button>$100</button></div><button class="btn btn-light">Donate Now</button></div></section>
${footer("HopeFound")}
</body></html>`;
}

function personal() {
  const theme = t("#6366f1", "#818cf8", "#f8f8ff", "#fff", "#1a1a2e", "#666");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>My Personal Site</title><style>${css(theme)}</style></head><body>
${baseNav("My Name", ["About", "Blog", "Contact"])}
<section class="hero"><div style="font-size:4rem;margin-bottom:1rem">👋</div><h1>Hi, I'm Alex</h1><p>Welcome to my corner of the internet. I write about tech, life, and everything in between.</p></section>
<section class="section" id="about"><h2>About Me</h2><div class="card"><p>I'm a writer, developer, and lifelong learner. This is where I share my thoughts, projects, and adventures. Feel free to explore and reach out!</p></div></section>
<section class="section" id="blog"><h2>Recent Posts</h2><div class="grid grid-2">
<div class="card"><h3>My Journey into Tech</h3><p>How I went from beginner to professional developer.</p></div>
<div class="card"><h3>Books That Changed My Life</h3><p>A reading list that shaped my thinking.</p></div>
</div></section>
${footer("My Name")}
</body></html>`;
}

function saas() {
  const theme = t("#0f766e", "#14b8a6", "#f0fdfa", "#fff", "#134e4a", "#666");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>CloudFlow — SaaS</title><style>${css(theme)} + 
  .feature-row { display:flex;align-items:center;gap:2rem;margin-bottom:3rem; }
  .feature-row:nth-child(even) { flex-direction:row-reverse; }
  .feature-visual { flex:1;height:200px;border-radius:16px; }
  </style></head><body>
${baseNav("CloudFlow", ["Features", "Pricing", "Docs"])}
<section class="hero"><h1>The Platform That Scales With You</h1><p>Build, deploy, and manage your apps with one powerful platform.</p><a href="#pricing" class="btn btn-light">Start Free</a></section>
<section class="section" id="features"><h2>Powerful Features</h2>
<div class="feature-row"><div class="feature-visual" style="background:linear-gradient(135deg,#0f766e,#14b8a6)"></div><div><h3>Auto-scaling</h3><p>Your apps scale automatically based on traffic. Never worry about downtime again.</p></div></div>
<div class="feature-row"><div class="feature-visual" style="background:linear-gradient(135deg,#4facfe,#00f2fe)"></div><div><h3>One-Click Deploy</h3><p>Deploy from Git in seconds. Zero configuration required.</p></div></div>
<div class="feature-row"><div class="feature-visual" style="background:linear-gradient(135deg,#f093fb,#f5576c)"></div><div><h3>Real-time Analytics</h3><p>Monitor performance with detailed, real-time dashboards.</p></div></div>
</section>
<section class="section" id="pricing"><h2>Pricing</h2><div class="grid grid-3" style="max-width:800px;margin:0 auto">
<div class="card" style="text-align:center"><h3>Free</h3><p class="price">$0</p><p style="color:${theme.muted};margin:1rem 0">1 project<br>100MB storage<br>Community support</p><button class="btn btn-primary">Start</button></div>
<div class="card" style="text-align:center;border:2px solid ${theme.primary}"><span class="badge">Popular</span><h3>Pro</h3><p class="price">$19/mo</p><p style="color:${theme.muted};margin:1rem 0">10 projects<br>10GB storage<br>Priority support</p><button class="btn btn-primary">Start</button></div>
<div class="card" style="text-align:center"><h3>Team</h3><p class="price">$49/mo</p><p style="color:${theme.muted};margin:1rem 0">Unlimited projects<br>100GB storage<br>Dedicated support</p><button class="btn btn-primary">Start</button></div>
</div></section>
${footer("CloudFlow")}
</body></html>`;
}

// --- Export all templates ---
export const templates: TemplateDef[] = [
  { id: "business", name: "Business Consulting", category: "Business", desc: "Corporate consulting site", pages: ["Home", "Services", "About", "Contact"], generate: business },
  { id: "portfolio", name: "Personal Portfolio", category: "Portfolio", desc: "Developer portfolio", pages: ["Home", "Work", "About", "Contact"], generate: portfolio },
  { id: "ecommerce", name: "E-Commerce Store", category: "E-commerce", desc: "Online shop with products", pages: ["Home", "Shop", "Deals"], generate: ecommerce },
  { id: "blog", name: "Blog Magazine", category: "Blog", desc: "Article listing blog", pages: ["Home", "Categories", "About"], generate: blog },
  { id: "restaurant", name: "Restaurant", category: "Restaurant", desc: "Menu + reservations", pages: ["Home", "Menu", "Reserve"], generate: restaurant },
  { id: "landing", name: "SaaS Landing", category: "Landing", desc: "Product landing page", pages: ["Home", "Features", "Pricing"], generate: landing },
  { id: "medical", name: "Medical Clinic", category: "Medical", desc: "Healthcare clinic", pages: ["Home", "Services", "Doctors", "Appointment"], generate: medical },
  { id: "education", name: "Online Courses", category: "Education", desc: "E-learning platform", pages: ["Home", "Courses", "Enroll"], generate: education },
  { id: "realestate", name: "Real Estate", category: "Real Estate", desc: "Property listings", pages: ["Home", "Buy", "Rent", "Agents"], generate: realestate },
  { id: "travel", name: "Travel Agency", category: "Travel", desc: "Destination packages", pages: ["Home", "Destinations", "Packages"], generate: travel },
  { id: "fitness", name: "Gym & Fitness", category: "Fitness", desc: "Gym membership site", pages: ["Home", "Classes", "Trainers", "Pricing"], generate: fitness },
  { id: "photography", name: "Photography", category: "Photography", desc: "Photo gallery portfolio", pages: ["Home", "Portfolio", "Book"], generate: photography },
  { id: "music", name: "Music Artist", category: "Music", desc: "Musician/band page", pages: ["Home", "Music", "Albums", "Tour"], generate: music },
  { id: "gaming", name: "Gaming Portal", category: "Gaming", desc: "Game reviews & news", pages: ["Home", "Games", "News"], generate: gaming },
  { id: "news", name: "News Site", category: "News", desc: "News aggregator", pages: ["Home", "World", "Tech", "Sports"], generate: news },
  { id: "event", name: "Event Conference", category: "Event", desc: "Conference landing", pages: ["Home", "Schedule", "Speakers", "Register"], generate: event },
  { id: "agency", name: "Digital Agency", category: "Agency", desc: "Creative agency", pages: ["Home", "Work", "Services", "Contact"], generate: agency },
  { id: "nonprofit", name: "Nonprofit / Charity", category: "Nonprofit", desc: "Donation campaign", pages: ["Home", "About", "Programs", "Donate"], generate: nonprofit },
  { id: "personal", name: "Personal Blog", category: "Personal", desc: "Simple personal site", pages: ["Home", "About", "Blog", "Contact"], generate: personal },
  { id: "saas", name: "SaaS Platform", category: "SaaS", desc: "Tech product page", pages: ["Home", "Features", "Pricing", "Docs"], generate: saas },
];

// Additional template variants for variety (reusing generators with different names)
const extraVariants: { id: string; name: string; category: TemplateCategory; desc: string; gen: () => string }[] = [
  { id: "startup", name: "Startup Pitch", category: "SaaS", desc: "Investor-ready pitch page", gen: landing },
  { id: "corporate", name: "Corporate Site", category: "Business", desc: "Enterprise website", gen: business },
  { id: "freelancer", name: "Freelancer Portfolio", category: "Portfolio", desc: "Service portfolio", gen: portfolio },
  { id: "onlinestore", name: "Online Store", category: "E-commerce", desc: "Product shop", gen: ecommerce },
  { id: "magazine", name: "Online Magazine", category: "News", desc: "Digital magazine", gen: news },
  { id: "cafe", name: "Cafe & Bakery", category: "Restaurant", desc: "Cafe menu", gen: restaurant },
  { id: "clinic", name: "Dental Clinic", category: "Medical", desc: "Dental practice", gen: medical },
  { id: "courses", name: "Course Platform", category: "Education", desc: "Online school", gen: education },
  { id: "properties", name: "Property Listings", category: "Real Estate", desc: "Real estate agent", gen: realestate },
  { id: "tours", name: "Tour Operator", category: "Travel", desc: "Tour packages", gen: travel },
  { id: "yoga", name: "Yoga Studio", category: "Fitness", desc: "Yoga classes", gen: fitness },
  { id: "wedding", name: "Wedding Photographer", category: "Photography", desc: "Wedding portfolio", gen: photography },
  { id: "band", name: "Band / DJ", category: "Music", desc: "Band page", gen: music },
  { id: "esports", name: "Esports Team", category: "Gaming", desc: "Team page", gen: gaming },
  { id: "techblog", name: "Tech Blog", category: "Blog", desc: "Technology articles", gen: blog },
  { id: "webinar", name: "Webinar Landing", category: "Event", desc: "Webinar signup", gen: event },
  { id: "studio", name: "Design Studio", category: "Agency", desc: "Design agency", gen: agency },
  { id: "foundation", name: "Foundation", category: "Nonprofit", desc: "Charity foundation", gen: nonprofit },
  { id: "resume", name: "Resume / CV", category: "Personal", desc: "Online resume", gen: personal },
  { id: "dashboard", name: "App Dashboard", category: "SaaS", desc: "Dashboard preview", gen: saas },
  { id: "salon", name: "Salon & Spa", category: "Business", desc: "Beauty salon", gen: business },
  { id: "construction", name: "Construction Co.", category: "Business", desc: "Construction company", gen: business },
  { id: "lawfirm", name: "Law Firm", category: "Business", desc: "Legal services", gen: business },
  { id: "petshop", name: "Pet Shop", category: "E-commerce", desc: "Pet supplies", gen: ecommerce },
  { id: "bookstore", name: "Bookstore", category: "E-commerce", desc: "Online bookstore", gen: ecommerce },
  { id: "bakery", name: "Bakery", category: "Restaurant", desc: "Bakery menu", gen: restaurant },
  { id: "hospital", name: "Hospital", category: "Medical", desc: "Hospital site", gen: medical },
  { id: "university", name: "University", category: "Education", desc: "University site", gen: education },
  { id: "gym2", name: "CrossFit Box", category: "Fitness", desc: "CrossFit gym", gen: fitness },
  { id: "fashion", name: "Fashion Brand", category: "E-commerce", desc: "Fashion store", gen: ecommerce },
];

for (const v of extraVariants) {
  templates.push({
    id: v.id,
    name: v.name,
    category: v.category,
    desc: v.desc,
    pages: ["Home", "About", "Services", "Contact"],
    generate: v.gen,
  });
}

export const templateCategories: TemplateCategory[] = [
  "Business", "Portfolio", "E-commerce", "Blog", "Landing",
  "Restaurant", "Education", "Medical", "Agency", "Personal",
  "Event", "SaaS", "Nonprofit", "Real Estate", "Travel",
  "Fitness", "Photography", "Music", "Gaming", "News",
];

export function generateFromImage(imageDataUrl: string): string {
  // Generate a website using the uploaded image as a hero
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Generated from Your Image</title>
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Inter', system-ui, sans-serif; color: #fff; background: #0a0a0f; }
.hero { position: relative; min-height: 100vh; display: flex; align-items: center; justify-content: center; text-align: center; overflow: hidden; }
.hero-bg { position: absolute; inset: 0; background: url('${imageDataUrl}') center/cover; filter: brightness(0.5); }
.hero-content { position: relative; z-index: 1; padding: 2rem; }
.hero h1 { font-size: 3rem; margin-bottom: 1rem; }
.hero p { font-size: 1.2rem; max-width: 500px; margin: 0 auto 2rem; opacity: 0.9; }
.btn { display: inline-block; padding: 0.9rem 2.5rem; border-radius: 50px; background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; text-decoration: none; font-weight: 700; transition: transform .2s; }
.btn:hover { transform: translateY(-3px); }
.section { padding: 4rem 2rem; max-width: 900px; margin: 0 auto; }
.section h2 { font-size: 2rem; margin-bottom: 1.5rem; text-align: center; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; }
.card { background: #15151f; border: 1px solid #2a2a3a; border-radius: 16px; padding: 2rem; text-align: center; }
.card .icon { font-size: 2rem; margin-bottom: 1rem; }
.card h3 { margin-bottom: 0.5rem; }
.card p { color: #888; }
.footer { text-align: center; padding: 2rem; color: #555; }
</style>
</head>
<body>
<section class="hero">
  <div class="hero-bg"></div>
  <div class="hero-content">
    <h1>Your Image, Your Website</h1>
    <p>We built this website using your uploaded image as the hero background. Edit the text to make it yours.</p>
    <a href="#features" class="btn">Explore</a>
  </div>
</section>
<section class="section" id="features">
  <h2>Features</h2>
  <div class="grid">
    <div class="card"><div class="icon">⚡</div><h3>Fast</h3><p>Optimized for speed and performance.</p></div>
    <div class="card"><div class="icon">📱</div><h3>Responsive</h3><p>Looks great on every device.</p></div>
    <div class="card"><div class="icon">🎨</div><h3>Beautiful</h3><p>Designed with your image as inspiration.</p></div>
  </div>
</section>
<footer class="footer"><p>&copy; 2024 Your Brand. All rights reserved.</p></footer>
</body>
</html>`;
}

export function generateFromPrompt(prompt: string): string {
  const p = prompt.toLowerCase();
  if (p.includes("shop") || p.includes("store") || p.includes("ecommerce") || p.includes("product")) return ecommerce();
  if (p.includes("blog") || p.includes("article")) return blog();
  if (p.includes("portfolio") || p.includes("personal")) return portfolio();
  if (p.includes("restaurant") || p.includes("food") || p.includes("menu") || p.includes("cafe")) return restaurant();
  if (p.includes("medical") || p.includes("clinic") || p.includes("doctor") || p.includes("hospital") || p.includes("dental")) return medical();
  if (p.includes("education") || p.includes("course") || p.includes("school") || p.includes("university")) return education();
  if (p.includes("real estate") || p.includes("property") || p.includes("house")) return realestate();
  if (p.includes("travel") || p.includes("tour") || p.includes("destination")) return travel();
  if (p.includes("fitness") || p.includes("gym") || p.includes("yoga") || p.includes("crossfit")) return fitness();
  if (p.includes("photo") || p.includes("wedding")) return photography();
  if (p.includes("music") || p.includes("band") || p.includes("dj")) return music();
  if (p.includes("game") || p.includes("gaming") || p.includes("esport")) return gaming();
  if (p.includes("news") || p.includes("magazine")) return news();
  if (p.includes("event") || p.includes("conference") || p.includes("webinar")) return event();
  if (p.includes("agency") || p.includes("studio")) return agency();
  if (p.includes("nonprofit") || p.includes("charity") || p.includes("donate") || p.includes("foundation")) return nonprofit();
  if (p.includes("saas") || p.includes("software") || p.includes("app") || p.includes("platform") || p.includes("startup")) return saas();
  if (p.includes("landing")) return landing();
  return landing();
}
