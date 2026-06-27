* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Arial, sans-serif;
}

html {
    scroll-behavior: smooth;
}

body {
    background-color: #0f172a;
    color: #334155;
}

/* Navbar */
.navbar {
    position: fixed;
    top: 0;
    width: 100%;
    background: rgba(15, 23, 42, 0.9);
    backdrop-filter: blur(10px);
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 10%;
    z-index: 100;
    border-bottom: 1px solid #1e293b;
}

.navbar .logo {
    color: #38bdf8;
    font-size: 1.5rem;
    font-weight: bold;
}

.nav-links {
    display: flex;
    list-style: none;
}

.nav-links li {
    margin-left: 25px;
}

.nav-links a {
    color: #94a3b8;
    text-decoration: none;
    font-size: 1rem;
    transition: color 0.3s;
}

.nav-links a:hover {
    color: #38bdf8;
}

/* Hero Section */
.hero {
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    background: radial-gradient(circle, #1e293b 10%, #0f172a 100%);
    padding: 0 20px;
}

.hero-content h1 {
    font-size: 3rem;
    color: #f8fafc;
    margin-bottom: 20px;
}

.hero-content .highlight {
    color: #38bdf8;
}

.hero-content p {
    font-size: 1.2rem;
    color: #94a3b8;
    max-width: 600px;
    margin: 0 auto 30px;
}

.hero-btn {
    display: inline-block;
    padding: 12px 30px;
    background: #38bdf8;
    color: #0f172a;
    text-decoration: none;
    font-weight: bold;
    border-radius: 8px;
    box-shadow: 0 4px 14px rgba(56, 189, 248, 0.3);
    transition: all 0.3s;
}

.hero-btn:hover {
    background: #0ea5e9;
    transform: translateY(-2px);
}

/* Generic Section Structures */
.section-container {
    padding: 100px 10%;
    text-align: center;
    background: #0f172a;
}

.section-container.alt-bg {
    background: #1e293b;
}

.section-container h2 {
    font-size: 2.2rem;
    color: #f8fafc;
    margin-bottom: 10px;
}

.section-line {
    width: 60px;
    height: 4px;
    background: #38bdf8;
    margin: 0 auto 40px;
    border-radius: 2px;
}

.about-text {
    max-width: 800px;
    margin: 0 auto;
    font-size: 1.15rem;
    line-height: 1.8;
    color: #94a3b8;
}

/* Grid Layout Structures */
.skills-grid, .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 25px;
    margin-top: 20px;
}

.skill-card, .project-card {
    background: #1e293b;
    border: 1px solid #334155;
    padding: 30px;
    border-radius: 12px;
    text-align: left;
    transition: transform 0.3s;
}

.section-container.alt-bg .skill-card {
    background: #0f172a;
}

.skill-card h3, .project-card h3 {
    color: #f8fafc;
    margin-bottom: 15px;
    font-size: 1.3rem;
}

.skill-card p, .project-card p {
    color: #94a3b8;
    font-size: 0.95rem;
    line-height: 1.6;
}

.project-card:hover {
    transform: translateY(-5px);
    border-color: #38bdf8;
}

.tech-tag {
    display: inline-block;
    background: rgba(56, 189, 248, 0.1);
    color: #38bdf8;
    padding: 4px 10px;
    font-size: 0.8rem;
    border-radius: 4px;
    margin-top: 15px;
    margin-right: 5px;
    font-weight: bold;
}

/* Contact Setup */
.contact-links {
    margin-top: 30px;
}

.contact-btn {
    display: inline-block;
    padding: 12px 28px;
    background: #38bdf8;
    color: #0f172a;
    text-decoration: none;
    font-weight: bold;
    border-radius: 6px;
    margin: 10px;
    transition: background 0.3s;
}

.contact-btn.github {
    background: #334155;
    color: #f8fafc;
    border: 1px solid #475569;
}

.contact-btn:hover {
    background: #0ea5e9;
}

.contact-btn.github:hover {
    background: #475569;
}

/* Footer Section */
footer {
    background: #0f172a;
    border-top: 1px solid #1e293b;
    padding: 30px;
    text-align: center;
    color: #64748b;
    font-size: 0.9rem;
}

/* Responsiveness adjustments */
@media (max-width: 768px) {
    .navbar { padding: 15px 5%; }
    .hero-content h1 { font-size: 2.2rem; }
    .section-container { padding: 60px 5%; }
}