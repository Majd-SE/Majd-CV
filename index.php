<?php
$status = $_GET['status'] ?? '';
?>
<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Web Developer & Digital Solutions</title>
  <meta name="description" content="Professional web developer portfolio focused on websites, backend systems, SEO, and performance optimization." />
  <meta name="keywords" content="Web Developer, PHP, MySQL, SEO, Portfolio, Frontend, Backend" />
  <meta name="author" content="Your Name" />

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Sora:wght@600;700;800&family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="bg-orb orb-1"></div>
  <div class="bg-orb orb-2"></div>

  <header class="header">
    <div class="container navbar">
      <a href="#home" class="logo">
        <span class="logo-box">WD</span>
        <span data-i18n="brand">Web Developer</span>
      </a>

      <nav class="nav" id="navMenu">
        <a href="#home" data-i18n="nav.home">Home</a>
        <a href="#about" data-i18n="nav.about">About</a>
        <a href="#services" data-i18n="nav.services">Services</a>
        <a href="#skills" data-i18n="nav.skills">Skills</a>
        <a href="#workflow" data-i18n="nav.workflow">Workflow</a>
        <a href="#contact" data-i18n="nav.contact">Contact</a>
      </nav>

      <div class="nav-actions">
        <button class="lang-toggle" id="langToggle" type="button">العربية</button>
        <button class="theme-toggle" id="themeToggle" aria-label="Toggle theme">
          <i class="fa-solid fa-moon"></i>
        </button>
        <button class="menu-toggle" id="menuToggle" aria-label="Open menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  </header>

  <main>
    <section class="hero section" id="home">
      <div class="container hero-grid">
        <div class="hero-content reveal">
          <span class="eyebrow" data-i18n="hero.eyebrow">Modern Tech Portfolio</span>
          <h1 data-i18n="hero.title">Web Developer &amp; Digital Solutions</h1>
          <p class="hero-text" data-i18n="hero.text">
            I create fast, modern, and professional websites with strong UI/UX, backend functionality, SEO structure, and performance optimization for companies and clients.
          </p>

          <div class="hero-buttons">
            <a href="#services" class="btn btn-primary" data-i18n="hero.btnServices">View Services</a>
            <a href="#contact" class="btn btn-secondary" data-i18n="hero.btnContact">Contact Me</a>
            <a href="Majd-CV-WEB.pdf" class="btn btn-outline" download="Majd-CV-WEB.pdf">Download CV</a>
          </div>

          <div class="hero-stats">
            <div class="glass stat">
              <strong class="counter" data-target="30">0</strong>
              <span data-i18n="hero.stat1">Projects Completed</span>
            </div>
            <div class="glass stat">
              <strong class="counter" data-target="8">0</strong>
              <span data-i18n="hero.stat2">Core Service Areas</span>
            </div>
            <div class="glass stat">
              <strong class="counter" data-target="100">0</strong>
              <span data-i18n="hero.stat3">Performance Focus</span>
            </div>
          </div>
        </div>

        <div class="hero-card reveal delay-1">
          <div class="glass showcase-card">
            <div class="showcase-top">
              <span class="badge"><i class="fa-solid fa-code"></i> <span data-i18n="hero.badge">Developer Stack</span></span>
            </div>

            <div class="code-list">
              <div><span>HTML5</span> <span data-i18n="hero.stack1">Semantic Structure</span></div>
              <div><span>CSS3</span> <span data-i18n="hero.stack2">Responsive UI / Glassmorphism</span></div>
              <div><span>JavaScript</span> <span data-i18n="hero.stack3">Interactive Experience</span></div>
              <div><span>PHP</span> <span data-i18n="hero.stack4">Contact Form Processing</span></div>
              <div><span>MySQL</span> <span data-i18n="hero.stack5">Backend Data Solutions</span></div>
            </div>

            <div class="mini-tags">
              <span>SEO</span>
              <span data-i18n="hero.tag2">Speed</span>
              <span data-i18n="hero.tag3">Responsive</span>
              <span data-i18n="hero.tag4">Clean Code</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="about">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow" data-i18n="about.eyebrow">About Me</span>
          <h2 data-i18n="about.title">Professional web solutions with technical depth</h2>
          <p data-i18n="about.p1">
            I am a web developer specialized in designing and developing websites and building digital systems that help businesses manage their operations online.
          </p>
          <p data-i18n="about.p2">
            I have experience in creating modern, responsive websites, as well as developing backend systems, managing databases, and improving website visibility in search engines.
          </p>
          <p data-i18n="about.p3">
            I focus on building professional, fast, and secure websites with a smooth user experience that helps businesses reach their customers and strengthen their online presence.
          </p>
        </div>
      </div>
    </section>

    <section class="section alt-section" id="services">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow" data-i18n="services.eyebrow">Services</span>
          <h2 data-i18n="services.title">Complete digital services for business growth</h2>
          <p data-i18n="services.intro">
            I provide a complete range of digital services that help businesses build and improve their online presence.
          </p>
        </div>

        <div class="grid cards-3">
          <article class="glass service-card reveal">
            <i class="fa-solid fa-globe"></i>
            <h3 data-i18n="services.webdev.title">Website Development</h3>
            <p data-i18n="services.webdev.text">Designing and developing professional business websites, service-based websites, landing pages, and responsive websites for all devices.</p>
          </article>

          <article class="glass service-card reveal delay-1">
            <i class="fa-solid fa-screwdriver-wrench"></i>
            <h3 data-i18n="services.custom.title">Custom Website Systems</h3>
            <p data-i18n="services.custom.text">Appointment booking systems, admin dashboards, user login systems, service or product management systems, and database-driven websites.</p>
          </article>

          <article class="glass service-card reveal delay-2">
            <i class="fa-solid fa-magnifying-glass"></i>
            <h3 data-i18n="services.seo.title">SEO Optimization</h3>
            <p data-i18n="services.seo.text">Optimizing websites for Google search results, improving speed and structure, and enhancing titles, descriptions, and keywords.</p>
          </article>

          <article class="glass service-card reveal">
            <i class="fa-solid fa-gauge-high"></i>
            <h3 data-i18n="services.performance.title">Website Performance Optimization</h3>
            <p data-i18n="services.performance.text">Reducing load times, optimizing images and code, and improving mobile user experience.</p>
          </article>

          <article class="glass service-card reveal delay-1">
            <i class="fa-solid fa-shield-halved"></i>
            <h3 data-i18n="services.maintenance.title">Website Maintenance</h3>
            <p data-i18n="services.maintenance.text">Regular updates, fixing technical issues, performance monitoring, backups, and security improvements.</p>
          </article>

          <article class="glass service-card reveal delay-2">
            <i class="fa-solid fa-server"></i>
            <h3 data-i18n="services.setup.title">Website Setup & Management</h3>
            <p data-i18n="services.setup.text">Domain and hosting setup, deployment, migration between hosting providers, and professional email setup.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section" id="skills">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow" data-i18n="skills.eyebrow">Technical Skills</span>
          <h2 data-i18n="skills.title">Technologies, systems, and digital capabilities</h2>
        </div>

        <div class="grid cards-2 skills-wide">
          <div class="glass skill-card reveal">
            <h3 data-i18n="skills.front.title">Front-End Development</h3>
            <p data-i18n="skills.front.text">I design and develop modern, responsive website interfaces that work efficiently across all devices.</p>
            <ul>
              <li>HTML5</li>
              <li>CSS3</li>
              <li data-i18n="skills.front.li1">Responsive Web Design</li>
              <li>JavaScript</li>
              <li>UI/UX Design</li>
            </ul>
          </div>

          <div class="glass skill-card reveal delay-1">
            <h3 data-i18n="skills.backend.title">Back-End Development</h3>
            <p data-i18n="skills.backend.text">I develop backend systems that manage data and handle user interactions within websites.</p>
            <ul>
              <li>PHP</li>
              <li>MySQL</li>
              <li data-i18n="skills.backend.li1">Appointment booking systems</li>
              <li data-i18n="skills.backend.li2">Admin dashboards</li>
              <li data-i18n="skills.backend.li3">User login and authentication systems</li>
            </ul>
          </div>

          <div class="glass skill-card reveal">
            <h3 data-i18n="skills.features.title">Website Features Development</h3>
            <ul>
              <li data-i18n="skills.features.li1">Appointment booking systems</li>
              <li data-i18n="skills.features.li2">Service or product management systems</li>
              <li data-i18n="skills.features.li3">Custom admin dashboards</li>
              <li data-i18n="skills.features.li4">Advanced contact forms</li>
              <li data-i18n="skills.features.li5">Data and database management systems</li>
              <li data-i18n="skills.features.li6">Automatic hiding of booked time slots in booking systems</li>
            </ul>
          </div>

          <div class="glass skill-card reveal delay-1">
            <h3 data-i18n="skills.seo.title">Search Engine Optimization (SEO)</h3>
            <p data-i18n="skills.seo.text">I optimize websites to improve their visibility in search engines like Google and increase traffic and potential customers.</p>
            <ul>
              <li data-i18n="skills.seo.li1">On-page SEO optimization</li>
              <li data-i18n="skills.seo.li2">Meta tags optimization</li>
              <li data-i18n="skills.seo.li3">Website speed optimization</li>
              <li data-i18n="skills.seo.li4">SEO-friendly website structure</li>
              <li data-i18n="skills.seo.li5">Image and content optimization</li>
              <li data-i18n="skills.seo.li6">Sitemap creation and search engine indexing</li>
            </ul>
          </div>

          <div class="glass skill-card reveal">
            <h3 data-i18n="skills.performance.title">Website Performance Optimization</h3>
            <ul>
              <li data-i18n="skills.performance.li1">Page load speed optimization</li>
              <li data-i18n="skills.performance.li2">Image compression and optimization</li>
              <li data-i18n="skills.performance.li3">Code optimization</li>
              <li data-i18n="skills.performance.li4">Mobile performance improvements</li>
              <li data-i18n="skills.performance.li5">Server performance optimization</li>
            </ul>
          </div>

          <div class="glass skill-card reveal delay-1">
            <h3 data-i18n="skills.maintenance.title">Website Management & Maintenance</h3>
            <ul>
              <li data-i18n="skills.maintenance.li1">Website updates</li>
              <li data-i18n="skills.maintenance.li2">Bug fixes</li>
              <li data-i18n="skills.maintenance.li3">Performance monitoring</li>
              <li data-i18n="skills.maintenance.li4">Security improvements</li>
              <li data-i18n="skills.maintenance.li5">Website and database backups</li>
            </ul>
          </div>

          <div class="glass skill-card reveal">
            <h3 data-i18n="skills.marketing.title">Digital Marketing Support</h3>
            <ul>
              <li data-i18n="skills.marketing.li1">Website SEO optimization</li>
              <li data-i18n="skills.marketing.li2">Creating landing pages for marketing campaigns</li>
              <li data-i18n="skills.marketing.li3">Designing pages that improve conversion rates</li>
              <li data-i18n="skills.marketing.li4">Analyzing website visitor behavior and data</li>
            </ul>
          </div>

          <div class="glass skill-card reveal delay-1">
            <h3 data-i18n="skills.additional.title">Additional Skills</h3>
            <ul>
              <li data-i18n="skills.additional.li1">Domain and hosting setup</li>
              <li data-i18n="skills.additional.li2">Website migration between hosting providers</li>
              <li data-i18n="skills.additional.li3">Website deployment to servers</li>
              <li data-i18n="skills.additional.li4">Database management</li>
              <li data-i18n="skills.additional.li5">Website backups and restoration</li>
              <li data-i18n="skills.additional.li6">Basic website security implementation</li>
            </ul>
          </div>
        </div>

        <div class="section-head reveal top-space">
          <h2 data-i18n="stack.title">Tech Stack</h2>
          <p data-i18n="stack.text">I use modern technologies to build fast, scalable, and efficient websites.</p>
        </div>

        <div class="grid cards-4">
          <div class="glass skill-card reveal">
            <h3 data-i18n="stack.front">Front-End</h3>
            <ul>
              <li>HTML5</li>
              <li>CSS3</li>
              <li>JavaScript</li>
            </ul>
          </div>

          <div class="glass skill-card reveal delay-1">
            <h3 data-i18n="stack.back">Back-End</h3>
            <ul>
              <li>PHP</li>
            </ul>
          </div>

          <div class="glass skill-card reveal delay-2">
            <h3 data-i18n="stack.db">Database</h3>
            <ul>
              <li>MySQL</li>
            </ul>
          </div>

          <div class="glass skill-card reveal">
            <h3 data-i18n="stack.tools">Tools</h3>
            <ul>
              <li>Google Search Console</li>
              <li>Google Analytics</li>
              <li data-i18n="stack.toolsHost">Hosting & Server Management</li>
            </ul>
          </div>
        </div>

        <div class="section-head reveal top-space">
          <h2 data-i18n="types.title">Types of Websites I Can Develop</h2>
        </div>

        <div class="glass skill-card reveal">
          <ul class="types-list">
            <li data-i18n="types.li1">Company websites</li>
            <li data-i18n="types.li2">Service-based websites</li>
            <li data-i18n="types.li3">Appointment booking websites</li>
            <li data-i18n="types.li4">Marketing landing pages</li>
            <li data-i18n="types.li5">Service management systems</li>
            <li data-i18n="types.li6">Database-driven websites</li>
            <li data-i18n="types.li7">Admin dashboard systems</li>
          </ul>
        </div>

        <div class="section-head reveal top-space">
          <h2 data-i18n="why.title">Why Choose Me</h2>
        </div>

        <div class="glass skill-card reveal">
          <ul class="types-list">
            <li data-i18n="why.li1">Ability to develop a complete website from design to deployment</li>
            <li data-i18n="why.li2">Building fast and fully responsive websites</li>
            <li data-i18n="why.li3">Strong focus on SEO optimization</li>
            <li data-i18n="why.li4">Emphasis on user experience and performance</li>
            <li data-i18n="why.li5">Providing practical solutions that help businesses grow online</li>
          </ul>
        </div>

        <div class="section-head reveal top-space">
          <h2 data-i18n="goal.title">Goal</h2>
          <p data-i18n="goal.text">
            My goal is to develop professional, fast, and secure websites that help businesses improve their digital presence and reach more customers effectively.
          </p>
        </div>
      </div>
    </section>

    <section class="section alt-section" id="workflow">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow" data-i18n="workflow.eyebrow">Project Workflow</span>
          <h2 data-i18n="workflow.title">A structured process for professional delivery</h2>
          <p data-i18n="workflow.text">I follow a structured workflow to ensure delivering professional and efficient websites.</p>
        </div>

        <div class="workflow-grid">
          <div class="glass step reveal"><span>01</span><h3 data-i18n="workflow.step1">Project Analysis</h3></div>
          <div class="glass step reveal delay-1"><span>02</span><h3 data-i18n="workflow.step2">Website Planning</h3></div>
          <div class="glass step reveal delay-2"><span>03</span><h3 data-i18n="workflow.step3">UI Design</h3></div>
          <div class="glass step reveal"><span>04</span><h3 data-i18n="workflow.step4">Development</h3></div>
          <div class="glass step reveal delay-1"><span>05</span><h3 data-i18n="workflow.step5">Testing</h3></div>
          <div class="glass step reveal delay-2"><span>06</span><h3 data-i18n="workflow.step6">SEO Optimization</h3></div>
          <div class="glass step reveal"><span>07</span><h3 data-i18n="workflow.step7">Launch</h3></div>
          <div class="glass step reveal delay-1"><span>08</span><h3 data-i18n="workflow.step8">Maintenance</h3></div>
        </div>
      </div>
    </section>

    <section class="section" id="contact">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow" data-i18n="contact.eyebrow">Contact</span>
          <h2 data-i18n="contact.title">Let’s work together</h2>
          <p data-i18n="contact.text">If you need a business website, backend solution, SEO support, or maintenance, send me a message.</p>
        </div>

        <div class="contact-grid">
          <div class="glass contact-box reveal">
            <h3 data-i18n="contact.infoTitle">Contact Information</h3>

            <div class="contact-info">
              <div><i class="fa-solid fa-envelope"></i><span>majdalmajali099@email.com</span></div>
              <div>
                    <i class="fa-solid fa-phone"></i>
                    <a href="tel:+962779420044">+962779420044</a>
              </div>
              <div><i class="fa-solid fa-location-dot"></i><span data-i18n="contact.location">Jordan</span></div>
            </div>

            <a class="whatsapp-btn" href="https://wa.me/+962779420044" target="_blank">
              <i class="fa-brands fa-whatsapp"></i> <span data-i18n="contact.whatsapp">Chat on WhatsApp</span>
            </a>
          </div>

          <form class="glass contact-form reveal delay-1" action="contact.php" method="POST">
            <input type="text" name="name" data-i18n-placeholder="contact.name" placeholder="Your Name" required>
            <input type="email" name="email" data-i18n-placeholder="contact.email" placeholder="Your Email" required>
            <textarea name="message" rows="6" data-i18n-placeholder="contact.message" placeholder="Your Message" required></textarea>
            <button type="submit" class="btn btn-primary full-btn" data-i18n="contact.send">Send Message</button>

            <?php if ($status === 'success'): ?>
              <p class="message success" data-i18n="contact.success">Your message was sent successfully.</p>
            <?php elseif ($status === 'error'): ?>
              <p class="message error" data-i18n="contact.error">There was a problem sending your message.</p>
            <?php endif; ?>
          </form>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer-wrap">
      <div>
        <h3 data-i18n="footer.title">Web Developer</h3>
        <p data-i18n="footer.text">Modern websites, backend systems, SEO optimization, and ongoing support.</p>
      </div>


    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>
