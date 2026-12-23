// ============================================================
// ANSWERS.JS — Réponses du chat (dont le détail de chaque projet)
// Partagé par index.html (accueil) et chat.html (nouvelle conversation).
// Le HTML ci-dessous est injecté à la fin de <body> au chargement.
//
// Pour ajouter une réponse : un <article data-topic="..."> dans #answers.
// data-q-fr / data-q-en = la question affichée côté visiteur.
// ============================================================

(function () {
  var HTML = `
  <!-- =========================================================
       RÉPONSES — contenus affichés dans la conversation.
       Chaque <article> = une réponse. data-q-fr / data-q-en =
       la question affichée côté visiteur.
  ========================================================== -->
  <div id="answers" hidden>

    <!-- MES PROJETS -->
    <article data-topic="projets" data-q-fr="Montre-moi tes projets" data-q-en="Show me your projects">
      <p data-fr="Avec plaisir ! Voici quelques réalisations dont je suis particulièrement fier. Cliquez sur un projet pour en voir le détail." data-en="With pleasure! Here are some achievements I am particularly proud of. Click on a project to see the details.">Avec plaisir ! Voici quelques réalisations dont je suis particulièrement fier. Cliquez sur un projet pour en voir le détail.</p>
      <h3 class="project-group" data-fr="Projets pro" data-en="Professional projects">Projets pro</h3>
      <div class="project-grid">
        <button type="button" class="project-card" data-topic="projet-inzerty">
          <span class="project-scope" data-fr="Projet interne" data-en="Internal project">Projet interne</span>
          <span class="project-logo"><img src="img/logo_inzerty_white.png" alt="Logo Inzerty" /></span>
          <span class="project-meta"><strong data-fr="Nouveau site web Inzerty" data-en="New Inzerty website">Nouveau site web Inzerty</strong><small data-fr="Wireframes/maquettage/intégration" data-en="Wireframes/mockup/integration">Wireframes/maquettage/intégration</small></span>
        </button>
        <button type="button" class="project-card" data-topic="projet-envie">
          <span class="project-scope project-scope--ext" data-fr="Projet externe" data-en="External project">Projet externe</span>
          <span class="project-logo"><img src="img/logo_envie_nord_white.png" alt="Logo Envie Nord" /></span>
          <span class="project-meta"><strong data-fr="Parcours utilisateur Envie Nord" data-en="Envie Nord user journey">Parcours utilisateur Envie Nord</strong><small data-fr="Wireframes/Prototypage/UX Design" data-en="Wireframes/Prototyping/UX Design">Wireframes/Prototypage/UX Design</small></span>
        </button>
        <button type="button" class="project-card" data-topic="projet-confectio">
          <span class="project-scope" data-fr="Projet interne" data-en="Internal project">Projet interne</span>
          <span class="project-logo"><img src="img/logo_confectio_blanc.webp" alt="Logo Confectio" /></span>
          <span class="project-meta"><strong data-fr="Refonte du site Confectio" data-en="Confectio website redesign">Refonte du site Confectio</strong><small data-fr="Wireframes/maquettage/intégration" data-en="Wireframes/mockup/integration">Wireframes/maquettage/intégration</small></span>
        </button>
        <button type="button" class="project-card" data-topic="projet-e2c">
          <span class="project-scope project-scope--ext" data-fr="Projet externe" data-en="External project">Projet externe</span>
          <span class="project-logo"><img src="img/logo_e2c_projet_blanc.png" alt="Logo E2C Grand-Lille" /></span>
          <span class="project-meta"><strong data-fr="École de la seconde chance" data-en="School of the second chance">École de la seconde chance</strong><small data-fr="Intégration WordPress" data-en="WordPress Integration">Intégration WordPress</small></span>
        </button>
      </div>
      <h3 class="project-group" data-fr="Projets perso" data-en="Personal projects">Projets perso</h3>
      <div class="project-grid">
        <button type="button" class="project-card" data-topic="projet-mtg">
          <span class="project-scope project-scope--perso" data-fr="Projet perso" data-en="Personal project">Projet perso</span>
          <span class="project-logo project-logo--color"><img class="logo-on-dark" src="img/logo_mtg_blanc.svg" alt="Logo MTG European Central" /><img class="logo-on-light" src="img/logo_mtg_sombre.svg" alt="" /></span>
          <span class="project-meta"><strong>MTG European Central</strong><small data-fr="UI UX Design/Développement front" data-en="UI UX Design/Front-end development">UI UX Design/Développement front</small></span>
        </button>
        <button type="button" class="project-card" data-topic="projet-cards">
          <span class="project-scope project-scope--perso" data-fr="Projet perso" data-en="Personal project">Projet perso</span>
          <span class="project-logo project-logo--color"><img src="img/logo_cards_collector.webp" alt="Logo Cards Collector" /></span>
          <span class="project-meta"><strong>Cards Collector</strong><small data-fr="UI UX Design/Développement front" data-en="UI UX Design/Front-end development">UI UX Design/Développement front</small></span>
        </button>
        <button type="button" class="project-card" data-topic="projet-poker">
          <span class="project-scope project-scope--perso" data-fr="Projet perso" data-en="Personal project">Projet perso</span>
          <span class="project-logo project-logo--color"><img src="img/logo_poker_coaching.webp" alt="Logo Poker Coaching" /></span>
          <span class="project-meta"><strong>Poker Coaching</strong><small data-fr="UI UX Design/Développement front" data-en="UI UX Design/Front-end development">UI UX Design/Développement front</small></span>
        </button>
        <button type="button" class="project-card" data-topic="projet-blackjack">
          <span class="project-scope project-scope--perso" data-fr="Projet perso" data-en="Personal project">Projet perso</span>
          <span class="project-logo project-logo--color"><img src="img/logo_blackjack_coaching.webp" alt="Logo Blackjack Coaching" /></span>
          <span class="project-meta"><strong>Blackjack Coaching</strong><small data-fr="UI UX Design/Développement front" data-en="UI UX Design/Front-end development">UI UX Design/Développement front</small></span>
        </button>
      </div>
      <p data-fr="Envie d'en voir davantage ? Mon book graphique regroupe aussi mes créations print et identités visuelles." data-en="Want to see more? My graphic portfolio also gathers my print work and visual identities.">Envie d'en voir davantage ? Mon book graphique regroupe aussi mes créations print et identités visuelles.</p>
    </article>

    <!-- MON BOOK GRAPHIQUE -->
    <article data-topic="book" data-q-fr="Tu as un book graphique ?" data-q-en="Do you have a graphic portfolio?">
      <p class="project-desc" data-fr-html="Oui ! C'est une sélection de <strong>créations visuelles, logos et supports print</strong>." data-en-html="Yes! It's a selection of <strong>visual creations, logos and print media</strong>.">Oui ! C'est une sélection de créations visuelles, logos et supports print.</p>
      <figure class="answer-figure"><img src="img/img_book.png" alt="Mon Book" /></figure>
      <p class="project-desc" data-fr-html="Plus qu'une simple sélection de projets, ce book reflète ma façon d'aborder le design — avec <strong>rigueur, intention et attention au détail</strong>. Chaque projet présenté ici est l'occasion d'un dialogue entre esthétique et fonctionnalité ; les choix typographiques, la mise en page et l'équilibre visuel sont travaillés avec soin." data-en-html="More than a simple selection of projects, this portfolio reflects my approach to design — with <strong>rigour, intention and attention to detail</strong>. Each project presented here is an opportunity for a dialogue between aesthetics and functionality; typographic choices, layout and visual balance are carefully crafted.">Plus qu'une simple sélection de projets, ce book reflète ma façon d'aborder le design — avec rigueur, intention et attention au détail. Chaque projet présenté ici est l'occasion d'un dialogue entre esthétique et fonctionnalité ; les choix typographiques, la mise en page et l'équilibre visuel sont travaillés avec soin.</p>
      <p class="project-desc" data-fr-html="Je conçois le design comme un <strong>dialogue entre esthétique et fonctionnalité</strong>. Mes projets naviguent entre le print et le digital, avec une sensibilité graphique constante et le souci de créer des expériences cohérentes et mémorables." data-en-html="I see design as a <strong>dialogue between aesthetics and functionality</strong>. My projects navigate between print and digital, with a consistent graphic sensibility and the concern to create coherent and memorable experiences.">Je conçois le design comme un dialogue entre esthétique et fonctionnalité. Mes projets naviguent entre le print et le digital, avec une sensibilité graphique constante et le souci de créer des expériences cohérentes et mémorables.</p>
      <p><strong data-fr="Parcourez mes travaux et découvrez une approche du design où chaque détail a son importance." data-en="Browse my work and discover a design approach where every detail matters.">Parcourez mes travaux et découvrez une approche du design où chaque détail a son importance.</strong></p>
      <div class="answer-actions">
        <a href="img/book_graphique_druesne_thomas.pdf" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="book"></span><span data-fr="Consulter mon book" data-en="View my portfolio">Consulter mon book</span></a>
      </div>
    </article>

    <!-- MES COMPÉTENCES -->
    <article data-topic="competences" data-q-fr="Quelles sont tes compétences ?" data-q-en="What are your skills?">
      <p data-fr="Du concept à l'intégration, voici ce que je sais faire :" data-en="From concept to integration, here's what I can do:">Du concept à l'intégration, voici ce que je sais faire :</p>
      <div class="skill-grid">
        <div class="skill-card">
          <span class="ico skill-ico" data-icon="figma"></span>
          <h3>UI/UX Design</h3>
          <p data-fr="Conception de wireframes et de maquettes en fonction des besoins et/ou décideurs sur Figma" data-en="Design of wireframes and mockups based on needs and/or decision-makers using Figma">Conception de wireframes et de maquettes en fonction des besoins et/ou décideurs sur Figma</p>
        </div>
        <div class="skill-card">
          <span class="ico skill-ico" data-icon="code"></span>
          <h3 data-fr="Intégration &amp; responsive" data-en="Integration &amp; responsive">Intégration &amp; responsive</h3>
          <p data-fr="Pratique de HTML/CSS/JS et du responsive, optimisation du code source des fichiers sur WordPress" data-en="Practice of HTML/CSS/JS and responsive design, source code optimisation on WordPress">Pratique de HTML/CSS/JS et du responsive, optimisation du code source des fichiers sur WordPress</p>
        </div>
        <div class="skill-card">
          <span class="ico skill-ico" data-icon="sparkle"></span>
          <h3 data-fr="IA" data-en="AI">IA</h3>
          <p data-fr="Claude et ChatGPT au quotidien pour optimiser mon processus créatif et mon workflow, à l'aide d'agents, de skills et de connecteurs adaptés à mon travail" data-en="Claude and ChatGPT every day to optimise my creative process and my workflow, using agents, skills and connectors tailored to my work">Claude et ChatGPT au quotidien pour optimiser mon processus créatif et mon workflow, à l'aide d'agents, de skills et de connecteurs adaptés à mon travail</p>
        </div>
        <div class="skill-card">
          <span class="ico skill-ico" data-icon="wrench"></span>
          <h3 data-fr="Support &amp; maintenance" data-en="Support &amp; maintenance">Support &amp; maintenance</h3>
          <p data-fr="Support, maintenance et mises à jour de plus de 40 sites web, vitrines comme e-commerce, principalement sous WordPress" data-en="Support, maintenance and updates of more than 40 websites, showcase and e-commerce alike, mainly on WordPress">Support, maintenance et mises à jour de plus de 40 sites web, vitrines comme e-commerce, principalement sous WordPress</p>
        </div>
        <div class="skill-card">
          <span class="ico skill-ico" data-icon="seo"></span>
          <h3 data-fr="Référencement" data-en="SEO">Référencement</h3>
          <p data-fr="Mise en place du référencement page par page SEO/GEO sur WordPress (Yoast SEO)" data-en="Implementation of page-by-page SEO/GEO on WordPress (Yoast SEO)">Mise en place du référencement page par page SEO/GEO sur WordPress (Yoast SEO)</p>
        </div>
      </div>
    </article>

    <!-- MON PARCOURS -->
    <article data-topic="parcours" data-q-fr="Raconte-moi ton parcours professionnel" data-q-en="Tell me about your professional background">
      <p data-fr="Cinq expériences ont forgé mon regard sur le design :" data-en="Five experiences shaped my vision of design:">Cinq expériences ont forgé mon regard sur le design :</p>
      <ol class="timeline">
        <li>
          <span class="timeline-date">2025/2027</span>
          <h3 data-fr="Web designer UX/Intégrateur" data-en="UX Web designer/Integrator">Web designer UX/Intégrateur</h3>
          <p data-fr="Premier contrat signé chez Inzerty, afin de réaliser des projets web vitrine, e-commerce, interface admin et logiciel de A à Z." data-en="First contract signed at Inzerty, to carry out showcase websites, e-commerce, admin interfaces and software from A to Z.">Premier contrat signé chez Inzerty, afin de réaliser des projets web vitrine, e-commerce, interface admin et logiciel de A à Z.</p>
        </li>
        <li>
          <span class="timeline-date">2024</span>
          <h3 data-fr="Graphiste/Webdesigner" data-en="Graphic designer/Webdesigner">Graphiste/Webdesigner</h3>
          <p data-fr="Stage chez « About Ressources » : création du branding complet + le site web pour une juriste freelance." data-en="Internship at « About Ressources »: complete branding + website for a freelance jurist.">Stage chez « About Ressources » : création du branding complet + le site web pour une juriste freelance.</p>
        </li>
        <li>
          <span class="timeline-date">2022/2023</span>
          <h3 data-fr="Webdesigner UX/Intégrateur" data-en="UX Webdesigner/Integrator">Webdesigner UX/Intégrateur</h3>
          <p data-fr="Alternance réalisée chez « Jooxter » pour la maintenance/refonte de leur site web &amp; du montage vidéo." data-en="Work-study at « Jooxter » for website maintenance/redesign &amp; video editing.">Alternance réalisée chez « Jooxter » pour la maintenance/refonte de leur site web &amp; du montage vidéo.</p>
        </li>
        <li>
          <span class="timeline-date">2022</span>
          <h3>UI/UX Designer</h3>
          <p data-fr="Intégration dans l'incubateur numérique « Eurotechnologie » : réalisation de projets réels en maquette sur Figma." data-en="Joined the « Eurotechnologie » digital incubator: designing real projects as Figma mockups.">Intégration dans l'incubateur numérique « Eurotechnologie » : réalisation de projets réels en maquette sur Figma.</p>
        </li>
        <li>
          <span class="timeline-date">2021/2022</span>
          <h3 data-fr="Webdesigner/Intégrateur" data-en="Webdesigner/Integrator">Webdesigner/Intégrateur</h3>
          <p data-fr="Stage en agence de communication chez « Kamélécom » pour de l'intégration principalement en WordPress." data-en="Internship at communication agency « Kamélécom » for integration mainly in WordPress.">Stage en agence de communication chez « Kamélécom » pour de l'intégration principalement en WordPress.</p>
        </li>
      </ol>
      <p data-fr="Et côté formation :" data-en="And on the training side:">Et côté formation :</p>
      <ol class="timeline">
        <li>
          <span class="timeline-date">2024</span>
          <p data-fr="Formation complémentaire en développement Low-code No Code effectuée chez M2I à Villeneuve-d'Ascq." data-en="Additional training in Low-code No Code development at M2I in Villeneuve-d'Ascq.">Formation complémentaire en développement Low-code No Code effectuée chez M2I à Villeneuve-d'Ascq.</p>
        </li>
        <li>
          <span class="timeline-date">2022/2023</span>
          <p data-fr="Validation de mon diplôme d'alternance concepteur d'interface chez M2i Formation à Villeneuve-d'Ascq." data-en="Validation of my work-study diploma in interface design at M2i Formation in Villeneuve-d'Ascq.">Validation de mon diplôme d'alternance concepteur d'interface chez M2i Formation à Villeneuve-d'Ascq.</p>
        </li>
        <li>
          <span class="timeline-date">2021</span>
          <p data-fr="Formation intensive en Webdesign UX chez POPSchool Valenciennes." data-en="Intensive training in UX Webdesign at POPSchool Valenciennes.">Formation intensive en Webdesign UX chez POPSchool Valenciennes.</p>
        </li>
        <li>
          <span class="timeline-date">2018</span>
          <p data-fr="Obtention de mon Master en Culture, événementiel &amp; Numérique à l'UPJV d'Amiens." data-en="Master's degree in Culture, Events &amp; Digital at the UPJV in Amiens.">Obtention de mon Master en Culture, événementiel &amp; Numérique à l'UPJV d'Amiens.</p>
        </li>
      </ol>
    </article>

    <!-- MES OUTILS -->
    <article data-topic="outils" data-q-fr="Avec quels outils travailles-tu ?" data-q-en="Which tools do you work with?">
      <p data-fr="Je maîtrise un ensemble complet d'outils essentiels au webdesign, de la conception UI/UX au développement web." data-en="I master a complete set of tools essential to webdesign, from UI/UX design to web development.">Je maîtrise un ensemble complet d'outils essentiels au webdesign, de la conception UI/UX au développement web.</p>
      <div class="tool-grid">
        <div class="tool-card"><img src="img/picto_figma_outils_homepage.png" alt="" /><span>Figma</span></div>
        <div class="tool-card"><img src="img/picto_figma_make.svg" alt="" /><span>Figma Make</span></div>
        <div class="tool-card"><img src="img/picto_google_stitch_homepage.avif" alt="" /><span>Google Stitch</span></div>
        <div class="tool-card"><img src="img/picto_google_ai_studio.png" alt="" /><span>Google AI Studio</span></div>
        <div class="tool-card"><img src="img/picto_canva.svg" alt="" /><span>Canva</span></div>
        <div class="tool-card"><img src="img/picto_wordpress.png" alt="" /><span>WordPress</span></div>
        <div class="tool-card"><img src="img/picto_html.png" alt="" /><span>HTML</span></div>
        <div class="tool-card"><img src="img/picto_css.png" alt="" /><span>CSS</span></div>
        <div class="tool-card"><img src="img/picto_js.png" alt="" /><span>JavaScript</span></div>
        <div class="tool-card"><img src="img/picto_claude.png" alt="" /><span>Claude</span></div>
        <div class="tool-card"><img src="img/picto_chatgpt.png" alt="" /><span>ChatGPT</span></div>
      </div>
      <p data-fr-html="J'utilise principalement <strong>Figma</strong> pour l'UI et l'UX : parcours utilisateurs, wireframes, maquettes et prototypes interactifs, pensés pour des interfaces modernes et collaboratives. <strong>Figma Make</strong>, <strong>Google Stitch</strong> et <strong>Google AI Studio</strong> me permettent aussi de prototyper rapidement et de tester mes idées." data-en-html="I mainly use <strong>Figma</strong> for UI and UX: user journeys, wireframes, mockups and interactive prototypes, designed for modern and collaborative interfaces. <strong>Figma Make</strong>, <strong>Google Stitch</strong> and <strong>Google AI Studio</strong> also let me prototype quickly and test my ideas.">J'utilise principalement <strong>Figma</strong> pour l'UI et l'UX : parcours utilisateurs, wireframes, maquettes et prototypes interactifs, pensés pour des interfaces modernes et collaboratives. <strong>Figma Make</strong>, <strong>Google Stitch</strong> et <strong>Google AI Studio</strong> me permettent aussi de prototyper rapidement et de tester mes idées.</p>
      <p data-fr-html="Côté intégration je développe avec <strong>HTML</strong>, <strong>CSS</strong> et <strong>JavaScript</strong>, et j'utilise <strong>WordPress</strong> pour la création de sites dynamiques." data-en-html="On the integration side, I develop with <strong>HTML</strong>, <strong>CSS</strong> and <strong>JavaScript</strong>, and use <strong>WordPress</strong> for creating dynamic websites.">Côté intégration je développe avec <strong>HTML</strong>, <strong>CSS</strong> et <strong>JavaScript</strong>, et j'utilise <strong>WordPress</strong> pour la création de sites dynamiques.</p>
      <p data-fr-html="Enfin, j'intègre des outils d'intelligence artificielle comme <strong>Claude</strong> et <strong>ChatGPT</strong> pour optimiser mon processus créatif et mon <strong>workflow</strong> : je gagne en productivité au quotidien et je peux consacrer plus de temps à la qualité de mes projets." data-en-html="Finally, I integrate artificial intelligence tools such as <strong>Claude</strong> and <strong>ChatGPT</strong> to optimise my creative process and my <strong>workflow</strong>: I gain productivity every day and can devote more time to the quality of my projects.">Enfin, j'intègre des outils d'intelligence artificielle comme <strong>Claude</strong> et <strong>ChatGPT</strong> pour optimiser mon processus créatif et mon <strong>workflow</strong> : je gagne en productivité au quotidien et je peux consacrer plus de temps à la qualité de mes projets.</p>
    </article>

    <!-- CONTACT -->
    <article data-topic="contact" data-q-fr="Comment puis-je te contacter ?" data-q-en="How can I contact you?">
      <p data-fr="Avec grand plaisir ! Je suis actuellement disponible pour de nouvelles opportunités et collaborations créatives. Un avis, un recrutement ? Laissez-moi un petit message ci-dessous, réponse garantie sous 24h, promis !" data-en="With great pleasure! I'm currently available for new opportunities and creative collaborations. Feedback, a recruitment offer? Leave me a little message below, answer guaranteed within 24h, I promise!">Avec grand plaisir ! Je suis actuellement disponible pour de nouvelles opportunités et collaborations créatives. Un avis, un recrutement ? Laissez-moi un petit message ci-dessous, réponse garantie sous 24h, promis !</p>
      <ul class="info-list">
        <li><span class="ico" data-icon="mail"></span><a href="mailto:thomas.druesnepro@gmail.com">thomas.druesnepro@gmail.com</a></li>
        <li><span class="ico" data-icon="clock"></span><span data-fr="Du lundi au vendredi - 9h / 19h" data-en="Monday to Friday - 9am / 7pm">Du lundi au vendredi - 9h / 19h</span></li>
        <li><span class="ico" data-icon="mappin"></span><span data-fr="Disponible sur toute la métropole lilloise" data-en="Available throughout the Lille metropolitan area">Disponible sur toute la métropole lilloise</span></li>
      </ul>
      <form class="contact-form" novalidate>
        <div class="contact-row">
          <label><span data-fr="Nom" data-en="Name">Nom</span><input type="text" name="name" required autocomplete="name" /></label>
          <label><span data-fr="E-mail" data-en="E-mail">E-mail</span><input type="email" name="email" required autocomplete="email" /></label>
        </div>
        <label><span data-fr="Objet" data-en="Subject">Objet</span><input type="text" name="subject" required /></label>
        <label><span data-fr="Message" data-en="Message">Message</span><textarea name="message" rows="4" required></textarea></label>
        <input type="text" name="website" class="contact-trap" tabindex="-1" autocomplete="off" aria-hidden="true" />
        <div class="contact-foot">
          <button type="submit" class="btn btn-accent"><span class="ico" data-icon="send"></span><span data-fr="Envoyer" data-en="Send">Envoyer</span></button>
          <a href="https://www.linkedin.com/in/thomas-druesne-webdesign-developpeur/" class="btn btn-ghost" target="_blank" rel="noopener"><span class="ico" data-icon="linkedin"></span><span>LinkedIn</span></a>
        </div>
        <p class="contact-status" role="status" aria-live="polite"></p>
      </form>
    </article>

    <!-- CV -->
    <article data-topic="cv" data-q-fr="Je peux voir ton CV ?" data-q-en="Can I see your resume?">
      <p data-fr="Bien sûr, le voici, en version classique ou optimisée pour les logiciels de recrutement (ATS) :" data-en="Of course, here it is, in classic version or optimised for recruitment software (ATS):">Bien sûr, le voici, en version classique ou optimisée pour les logiciels de recrutement (ATS) :</p>
      <div class="answer-actions">
        <a href="img/CV_DRUESNE_Thomas.pdf?v=2027" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="cv"></span><span data-fr="Mon CV" data-en="My resume">Mon CV</span></a>
        <a href="img/CV_DRUESNE_Thomas_ATS_Friendly.pdf" class="btn btn-ghost" target="_blank" rel="noopener"><span class="ico" data-icon="cv"></span><span data-fr="Mon CV ATS Friendly" data-en="My ATS Friendly resume">Mon CV ATS Friendly</span></a>
      </div>
    </article>

    <!-- À PROPOS -->
    <article data-topic="apropos" data-q-fr="Qui es-tu ?" data-q-en="Who are you?">
      <p><strong data-fr="Un p'tit mot sur moi : designer curieux &amp; intégrateur rigoureux." data-en="A few words about me: curious designer &amp; rigorous integrator.">Un p'tit mot sur moi : designer curieux &amp; intégrateur rigoureux.</strong></p>
      <p class="project-desc" data-fr-html="<strong>Web designer UX / intégrateur web depuis plus de 5 ans</strong>, j'exprime au quotidien ma créativité et mon savoir-faire en création web et digitale, au travers de différentes expériences en start-up, en agence et en ESN." data-en-html="<strong>A UX web designer / web integrator for more than 5 years</strong>, I put my creativity and expertise in web and digital creation to work every day, through various experiences in start-ups, agencies and IT service companies.">Web designer UX / intégrateur web depuis plus de 5 ans, j'exprime au quotidien ma créativité et mon savoir-faire en création web et digitale, au travers de différentes expériences en start-up, en agence et en ESN.</p>
      <p class="project-desc" data-fr-html="Mes compétences étant aujourd'hui éprouvées et étant totalement épanoui dans ce que je fais, mon objectif actuel est de faire un 360° sur la création web, afin de pouvoir proposer la création d'un site web depuis sa conception graphique en passant par son intégration, ainsi que tout son branding visuel, pour des <strong>projets réalisés de A à Z</strong>." data-en-html="My skills being now well-established and fully fulfilled in what I do, my current objective is to achieve a 360° in web creation, in order to offer website creation from graphic design through integration, along with all its visual branding, for <strong>projects carried out from A to Z</strong>.">Mes compétences étant aujourd'hui éprouvées et étant totalement épanoui dans ce que je fais, mon objectif actuel est de faire un 360° sur la création web, afin de pouvoir proposer la création d'un site web depuis sa conception graphique en passant par son intégration, ainsi que tout son branding visuel, pour des projets réalisés de A à Z.</p>
      <p class="project-desc" data-fr-html="Et tout ceci ne serait pas possible sans mes meilleurs amis <strong>Claude</strong> et <strong>ChatGPT</strong> qui m'aident à booster ma productivité, mes performances au quotidien." data-en-html="And all of this would not be possible without my best friends <strong>Claude</strong> and <strong>ChatGPT</strong>, who help me boost my productivity and performance every day.">Et tout ceci ne serait pas possible sans mes meilleurs amis Claude et ChatGPT qui m'aident à booster ma productivité, mes performances au quotidien.</p>
      <p data-fr="Et quand je ne suis pas derrière mes logiciels :" data-en="And when I'm not behind my software:">Et quand je ne suis pas derrière mes logiciels :</p>
      <div class="hobby-grid">
        <div class="hobby-card">
          <img src="img/img_hobby_mtg_a_propos.png" alt="Magic the Gathering" />
          <div class="hobby-body">
            <h3><span class="ico" data-icon="cards"></span>Magic the Gathering</h3>
            <p data-fr="Jeu de cartes réputé pour sa complexité, son sens stratégique et sa tonne de statistiques et de contenu en ligne. Son aspect social m'a permis de rencontrer des gens merveilleux." data-en="Card game renowned for its complexity, strategic thinking and wealth of statistics and online content. Its social aspect allowed me to meet wonderful people.">Jeu de cartes réputé pour sa complexité, son sens stratégique et sa tonne de statistiques et de contenu en ligne. Son aspect social m'a permis de rencontrer des gens merveilleux.</p>
          </div>
        </div>
        <div class="hobby-card">
          <img src="img/img_hobby_jv_a_propos.png" alt="Jeux vidéo" />
          <div class="hobby-body">
            <h3><span class="ico" data-icon="gamepad"></span><span data-fr="Jeux vidéo" data-en="Video games">Jeux vidéo</span></h3>
            <p data-fr="Collection et pratique de jeu vidéo depuis de nombreuses années (pour étancher ma soif de découverte et d'exploration !), c'est une passion qui ne m'a jamais quitté depuis tout petit." data-en="Collecting and playing video games for many years (to quench my thirst for discovery and exploration!), a passion that has never left me since childhood.">Collection et pratique de jeu vidéo depuis de nombreuses années (pour étancher ma soif de découverte et d'exploration !), c'est une passion qui ne m'a jamais quitté depuis tout petit.</p>
          </div>
        </div>
        <div class="hobby-card">
          <img src="img/img_hobby_riftbound.jpg" alt="Riftbound, le jeu de cartes League of Legends" />
          <div class="hobby-body">
            <h3><span class="ico" data-icon="cards"></span>Riftbound</h3>
            <p data-fr="Depuis quelque temps, je joue au nouveau TCG Riftbound, le jeu de cartes à collectionner de l'univers League of Legends. Il me permet de voir les jeux de stratégie et les jeux de cartes sous un nouvel angle." data-en="For a while now, I've been playing the new TCG Riftbound, the trading card game set in the League of Legends universe. It lets me see strategy games and card games from a new angle.">Depuis quelque temps, je joue au nouveau TCG Riftbound, le jeu de cartes à collectionner de l'univers League of Legends. Il me permet de voir les jeux de stratégie et les jeux de cartes sous un nouvel angle.</p>
          </div>
        </div>
      </div>
      <div class="answer-actions">
        <a href="img/CV_DRUESNE_Thomas.pdf?v=2027" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="cv"></span><span data-fr="Mon CV" data-en="My resume">Mon CV</span></a>
        <a href="img/CV_DRUESNE_Thomas_ATS_Friendly.pdf" class="btn btn-ghost" target="_blank" rel="noopener"><span class="ico" data-icon="cv"></span><span data-fr="Mon CV ATS Friendly" data-en="My ATS Friendly resume">Mon CV ATS Friendly</span></a>
        <a href="https://www.linkedin.com/in/thomas-druesne-webdesign-developpeur/" class="btn btn-ghost" target="_blank" rel="noopener"><span class="ico" data-icon="linkedin"></span><span>LinkedIn</span></a>
      </div>
    </article>

    <!-- SALUTATION -->
    <article data-topic="hello">
      <p data-fr="Bonjour ! Ravi de vous voir ici. Je peux vous parler de mes projets, de mes compétences, de mon parcours ou de mes outils. Par quoi voulez-vous commencer ?" data-en="Hello! Glad to see you here. I can tell you about my projects, my skills, my background or my tools. Where would you like to start?">Bonjour ! Ravi de vous voir ici. Je peux vous parler de mes projets, de mes compétences, de mon parcours ou de mes outils. Par quoi voulez-vous commencer ?</p>
    </article>

    <!-- MESSAGE D'ACCUEIL — page "Nouvelle conversation" (chat.html) -->
    <article data-topic="intro">
      <p data-fr="Bonjour ! Je suis la version chat de Thomas. Posez-moi vos questions sur mes projets, mes compétences, mon parcours, mon book graphique ou sur la façon de me contacter." data-en="Hello! I'm the chat version of Thomas. Ask me about my projects, my skills, my background, my graphic portfolio or how to contact me.">Bonjour ! Je suis la version chat de Thomas. Posez-moi vos questions sur mes projets, mes compétences, mon parcours, mon book graphique ou sur la façon de me contacter.</p>
      <p data-fr="Pour le reste… je ne promets rien." data-en="For anything else… no promises.">Pour le reste… je ne promets rien.</p>
    </article>

    <!-- HORS SUJET — une des blagues ci-dessous est tirée au hasard (class="joke") -->
    <article data-topic="fallback">
      <p class="joke" data-fr="Alors là, vous me posez une colle ! Mon cerveau est rempli de Figma, de CSS et de WordPress… il ne reste plus une seule place pour ça." data-en="Well, you've got me there! My brain is full of Figma, CSS and WordPress… there's no room left for that.">Alors là, vous me posez une colle ! Mon cerveau est rempli de Figma, de CSS et de WordPress… il ne reste plus une seule place pour ça.</p>
      <p class="joke" data-fr="Erreur 404 : réponse introuvable. J'ai pourtant cherché partout, même dans mes calques Photoshop masqués." data-en="Error 404: answer not found. And yet I looked everywhere, even in my hidden Photoshop layers.">Erreur 404 : réponse introuvable. J'ai pourtant cherché partout, même dans mes calques Photoshop masqués.</p>
      <p class="joke" data-fr="Je vais être honnête : je n'en ai aucune idée. Si c'était une question de marge ou de padding, j'aurais été imbattable." data-en="I'll be honest: I have no idea. If it were a question about margins or padding, I'd have been unbeatable.">Je vais être honnête : je n'en ai aucune idée. Si c'était une question de marge ou de padding, j'aurais été imbattable.</p>
      <p class="joke" data-fr="J'ai demandé à mes collègues ChatGPT et Claude. Ils m'ont gentiment conseillé de rester dans mon couloir : le webdesign." data-en="I asked my colleagues ChatGPT and Claude. They kindly advised me to stay in my lane: webdesign.">J'ai demandé à mes collègues ChatGPT et Claude. Ils m'ont gentiment conseillé de rester dans mon couloir : le webdesign.</p>
      <p class="joke" data-fr="Hmm… je viens de chercher la réponse dans ma palette de couleurs. Il n'y a que du noir et du bleu. Désolé." data-en="Hmm… I just looked for the answer in my colour palette. There's only black and blue. Sorry.">Hmm… je viens de chercher la réponse dans ma palette de couleurs. Il n'y a que du noir et du bleu. Désolé.</p>
      <p class="joke" data-fr="Je viens de passer votre question au validateur W3C. Verdict : zéro erreur, mais cent pour cent hors de mes compétences." data-en="I just ran your question through the W3C validator. Verdict: zero errors, but one hundred percent outside my skills.">Je viens de passer votre question au validateur W3C. Verdict : zéro erreur, mais cent pour cent hors de mes compétences.</p>
      <p class="joke" data-fr="J'ai tenté un Ctrl + Z sur votre question pour la transformer en question de webdesign. Visiblement, l'historique ne remonte pas aussi loin." data-en="I tried a Ctrl + Z on your question to turn it into a webdesign question. Apparently the history doesn't go back that far.">J'ai tenté un Ctrl + Z sur votre question pour la transformer en question de webdesign. Visiblement, l'historique ne remonte pas aussi loin.</p>
      <p class="joke" data-fr="Ma réponse est encore à l'état de wireframe : trois rectangles gris et un gros « Lorem ipsum ». Pas très utile, j'en conviens." data-en="My answer is still at the wireframe stage: three grey rectangles and a big “Lorem ipsum”. Not very helpful, I admit.">Ma réponse est encore à l'état de wireframe : trois rectangles gris et un gros « Lorem ipsum ». Pas très utile, j'en conviens.</p>
      <p class="joke" data-fr="Même avec un z-index de 9999, cette question passe largement au-dessus de mes connaissances." data-en="Even with a z-index of 9999, this question sits way above my knowledge.">Même avec un z-index de 9999, cette question passe largement au-dessus de mes connaissances.</p>
      <p class="joke" data-fr="J'ai pioché une carte pour trouver la réponse. Résultat : un terrain. Ah, les joies des jeux de cartes…" data-en="I drew a card to find the answer. Result: a land. Ah, the joys of card games…">J'ai pioché une carte pour trouver la réponse. Résultat : un terrain. Ah, les joies des jeux de cartes…</p>
      <p class="joke" data-fr="Excellente question ! Je l'ajoute à mon backlog, juste entre « refaire mon logo pour la 12e fois » et « ranger mes calques »." data-en="Excellent question! I'm adding it to my backlog, right between “redo my logo for the 12th time” and “tidy up my layers”.">Excellente question ! Je l'ajoute à mon backlog, juste entre « refaire mon logo pour la 12e fois » et « ranger mes calques ».</p>
      <p class="joke" data-fr="Je n'ai pas la réponse… mais admirez au moins la belle typographie avec laquelle je vous dis que je n'ai pas la réponse." data-en="I don't have the answer… but at least admire the lovely typography I'm using to tell you I don't have the answer.">Je n'ai pas la réponse… mais admirez au moins la belle typographie avec laquelle je vous dis que je n'ai pas la réponse.</p>
      <p class="joke" data-fr="Mon site s'adapte à toutes les tailles d'écran, mais visiblement pas à toutes les questions. Le responsive a ses limites." data-en="My site adapts to every screen size, but apparently not to every question. Responsive design has its limits.">Mon site s'adapte à toutes les tailles d'écran, mais visiblement pas à toutes les questions. Le responsive a ses limites.</p>
      <p class="joke" data-fr="J'ai lancé le chargement de la réponse… elle tourne encore. Je crois qu'elle a été codée sans optimiser ses images." data-en="I started loading the answer… it's still spinning. I think it was built without optimising its images.">J'ai lancé le chargement de la réponse… elle tourne encore. Je crois qu'elle a été codée sans optimiser ses images.</p>
      <p data-fr="Par contre, je suis incollable sur ces sujets-là :" data-en="On the other hand, I know everything about these topics:">Par contre, je suis incollable sur ces sujets-là :</p>
      <div class="answer-actions">
        <button type="button" class="chip" data-topic="projets"><span class="ico" data-icon="folder"></span><span data-fr="Mes projets" data-en="My projects">Mes projets</span></button>
        <button type="button" class="chip" data-topic="competences"><span class="ico" data-icon="pen"></span><span data-fr="Mes compétences" data-en="My skills">Mes compétences</span></button>
        <button type="button" class="chip" data-topic="parcours"><span class="ico" data-icon="route"></span><span data-fr="Mon parcours" data-en="My background">Mon parcours</span></button>
        <button type="button" class="chip" data-topic="book"><span class="ico" data-icon="book"></span><span data-fr="Mon book" data-en="My portfolio">Mon book</span></button>
        <button type="button" class="chip" data-topic="contact"><span class="ico" data-icon="mail"></span><span data-fr="Me contacter" data-en="Contact me">Me contacter</span></button>
      </div>
    </article>

    <!-- PROJET — Inzerty -->
    <article data-topic="projet-inzerty" data-q-fr="Parle-moi du projet Inzerty" data-q-en="Tell me about the Inzerty project">
      <h2 class="project-title" data-fr="Refonte complète du site web d'Inzerty" data-en="Complete redesign of the Inzerty website">Refonte complète du site web d'Inzerty</h2>
      <figure class="project-shot project-shot--cover"><img src="img/img-projet-inzerty.png" alt="Aperçu du projet Inzerty" /></figure>
      <p class="project-desc" data-fr-html="La refonte du site web d'Inzerty, filiale du Groupe Vitamine T, répond à un besoin de modernisation mais aussi de <strong>clarification de son offre</strong>. L'ancienne version ne reflétait plus fidèlement le positionnement de l'entreprise, notamment par l'absence de mise en avant du centre de service, qui n'était pas réellement implémenté ni identifiable sur le site." data-en-html="The redesign of the website of Inzerty, a subsidiary of Groupe Vitamine T, meets a need for modernisation but also for <strong>clarification of its offering</strong>. The old version no longer faithfully reflected the company's positioning, notably through the absence of any highlight of the service centre, which was not really implemented or identifiable on the site.">La refonte du site web d'Inzerty, filiale du Groupe Vitamine T, répond à un besoin de modernisation mais aussi de <strong>clarification de son offre</strong>. L'ancienne version ne reflétait plus fidèlement le positionnement de l'entreprise, notamment par l'absence de mise en avant du centre de service, qui n'était pas réellement implémenté ni identifiable sur le site.</p>
      <p class="project-desc" data-fr-html="Au-delà d'un design à actualiser et d'une expérience utilisateur à améliorer, l'enjeu principal était de <strong>structurer clairement les deux piliers</strong> d'Inzerty : le service recrutement (la Régie) et le centre de service (le Studio). Cette refonte vise donc à proposer une interface plus lisible, moderne et responsive, tout en distinguant nettement ces deux offres pour mieux valoriser leurs spécificités et faciliter la compréhension des utilisateurs." data-en-html="Beyond a design to update and a user experience to improve, the main challenge was to <strong>clearly structure the two pillars</strong> of Inzerty: the recruitment service (la Régie) and the service centre (le Studio). This redesign therefore aims to offer a more readable, modern and responsive interface, while clearly distinguishing these two offerings to better showcase their specificities and facilitate user understanding.">Au-delà d'un design à actualiser et d'une expérience utilisateur à améliorer, l'enjeu principal était de <strong>structurer clairement les deux piliers</strong> d'Inzerty : le service recrutement (la Régie) et le centre de service (le Studio). Cette refonte vise donc à proposer une interface plus lisible, moderne et responsive, tout en distinguant nettement ces deux offres pour mieux valoriser leurs spécificités et faciliter la compréhension des utilisateurs.</p>
      <p class="project-desc project-highlight" data-fr-html="J'ai également développé moi-même, en m'aidant d'une IA, un <strong>simulateur d'éligibilité IAE</strong> (Insertion par l'Activité Économique), qui permet aux candidats de vérifier rapidement s'ils peuvent bénéficier d'un parcours d'insertion. C'est un plugin que j'ai créé en front et en back, et qui a été <strong>implémenté sur d'autres sites</strong>." data-en-html="I also developed myself, with the help of an AI, an <strong>IAE eligibility simulator</strong> (Integration through Economic Activity), which lets candidates quickly check whether they can benefit from an integration pathway. It is a plugin I built front-end and back-end, and it has been <strong>deployed on other websites</strong>.">J'ai également développé moi-même, en m'aidant d'une IA, un simulateur d'éligibilité IAE (Insertion par l'Activité Économique), qui permet aux candidats de vérifier rapidement s'ils peuvent bénéficier d'un parcours d'insertion. C'est un plugin que j'ai créé en front et en back, et qui a été implémenté sur d'autres sites.</p>
      <div class="project-details">
        <div>
          <h3><span class="ico" data-icon="gear"></span><span data-fr="Technicité" data-en="Technical skills">Technicité</span></h3>
          <ul class="detail-list">
            <li data-fr="Maquettage" data-en="Mockup">Maquettage</li>
            <li data-fr="Prototypage" data-en="Prototyping">Prototypage</li>
            <li data-fr="Intégration" data-en="Integration">Intégration</li>
            <li>Responsive</li>
            <li>UI/UX</li>
            <li data-fr="Simulateur d'éligibilité IAE" data-en="IAE eligibility simulator">Simulateur d'éligibilité IAE</li>
            <li data-fr="Référencement (SEO, GEO)" data-en="Search optimisation (SEO, GEO)">Référencement (SEO, GEO)</li>
          </ul>
        </div>
        <div>
          <h3><span class="ico" data-icon="wrench"></span><span data-fr="Outils" data-en="Tools">Outils</span></h3>
          <ul class="detail-list detail-list--tools">
            <li><img src="img/picto_figma_outils_homepage.png" alt="" />Figma</li>
            <li><img src="img/picto_wordpress.png" alt="" />WordPress</li>
            <li><img src="img/picto_google_stitch_homepage.avif" alt="" />Google Stitch</li>
            <li><img src="img/picto_js.png" alt="" />JavaScript</li>
            <li><img src="img/picto_html.png" alt="" />HTML5</li>
            <li><img src="img/picto_css.png" alt="" />CSS3</li>
            <li><img src="img/picto_chatgpt.png" alt="" />ChatGPT</li>
            <li><img src="img/picto_claude.png" alt="" />Claude</li>
          </ul>
        </div>
      </div>
      <div class="answer-actions answer-actions--wire">
        <a href="https://www.figma.com/design/BOqRUurAwAMBnz0ixZ8Tz3/Site-Web-Inzerty---Inzerty---2026?node-id=1-3&amp;t=M8MDwXcr0IDsYqWQ-1" class="btn btn-ghost" target="_blank" rel="noopener"><span class="ico" data-icon="phone"></span><span data-fr="Voir le wireframe mobile" data-en="View the mobile wireframe">Voir le wireframe mobile</span></a>
        <a href="https://www.figma.com/design/BOqRUurAwAMBnz0ixZ8Tz3/Site-Web-Inzerty---Inzerty---2026?node-id=1-2&amp;t=M8MDwXcr0IDsYqWQ-1" class="btn btn-ghost" target="_blank" rel="noopener"><span class="ico" data-icon="monitor"></span><span data-fr="Voir le wireframe desktop" data-en="View the desktop wireframe">Voir le wireframe desktop</span></a>
      </div>
      <div class="answer-actions">
        <a href="https://www.figma.com/design/BOqRUurAwAMBnz0ixZ8Tz3/Site-Web-Inzerty---Inzerty---2026?node-id=1-5&amp;t=DBKbCyilrqZNFsIc-1" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="phone"></span><span data-fr="Voir la maquette mobile" data-en="View the mobile mockup">Voir la maquette mobile</span></a>
        <a href="https://www.figma.com/design/BOqRUurAwAMBnz0ixZ8Tz3/Site-Web-Inzerty---Inzerty---2026?node-id=1-4&amp;t=mxUGkuSDbsskrGGO-1" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="monitor"></span><span data-fr="Voir la maquette desktop" data-en="View the desktop mockup">Voir la maquette desktop</span></a>
        <a href="https://inzerty.com/" class="btn btn-ghost" target="_blank" rel="noopener"><span class="ico" data-icon="external"></span><span data-fr="Voir le site web" data-en="View the website">Voir le site web</span></a>
      </div>
    </article>
    <!-- PROJET — E2C Grand-Lille -->
    <article data-topic="projet-e2c" data-q-fr="Parle-moi du projet de l'E2C" data-q-en="Tell me about the E2C project">
      <h2 class="project-title" data-fr="Refonte complète du site web de l'E2C Grand-Lille" data-en="Complete redesign of the E2C Grand-Lille website">Refonte complète du site web de l'E2C Grand-Lille</h2>
      <figure class="project-shot project-shot--beige"><img src="img/img_modale_e2C.png" alt="Aperçu du projet E2C Grand-Lille" /></figure>
      <p class="project-desc" data-fr-html="La refonte du site web de l'E2C Grand-Lille répond à un besoin de modernisation et de <strong>meilleure valorisation de ses missions</strong>. L'ancienne version manquait de clarté et ne mettait pas suffisamment en avant l'accompagnement proposé aux jeunes ni la diversité des parcours." data-en-html="The redesign of the E2C Grand-Lille website meets a need for modernisation and <strong>better promotion of its missions</strong>. The old version lacked clarity and did not sufficiently highlight the support offered to young people or the diversity of pathways.">La refonte du site web de l'E2C Grand-Lille répond à un besoin de modernisation et de <strong>meilleure valorisation de ses missions</strong>. L'ancienne version manquait de clarté et ne mettait pas suffisamment en avant l'accompagnement proposé aux jeunes ni la diversité des parcours.</p>
      <p class="project-desc" data-fr-html="Au-delà d'un design actualisé et d'une expérience utilisateur améliorée, l'objectif était de structurer les contenus pour mieux refléter les actions de l'école. Cette refonte propose ainsi une <strong>interface plus claire, moderne et accessible</strong>, facilitant la compréhension et renforçant l'attractivité auprès des jeunes, des entreprises et des partenaires." data-en-html="Beyond an updated design and improved user experience, the objective was to structure the content to better reflect the school's actions. This redesign thus offers a <strong>clearer, more modern and accessible interface</strong>, facilitating understanding and strengthening attractiveness among young people, businesses and partners.">Au-delà d'un design actualisé et d'une expérience utilisateur améliorée, l'objectif était de structurer les contenus pour mieux refléter les actions de l'école. Cette refonte propose ainsi une <strong>interface plus claire, moderne et accessible</strong>, facilitant la compréhension et renforçant l'attractivité auprès des jeunes, des entreprises et des partenaires.</p>
      <div class="project-details">
        <div>
          <h3><span class="ico" data-icon="gear"></span><span data-fr="Technicité" data-en="Technical skills">Technicité</span></h3>
          <ul class="detail-list">
            <li data-fr="Intégration" data-en="Integration">Intégration</li>
            <li>Responsive</li>
            <li data-fr="Retouche d'image" data-en="Image editing">Retouche d'image</li>
            <li data-fr="Référencement (SEO, GEO)" data-en="Search optimisation (SEO, GEO)">Référencement (SEO, GEO)</li>
          </ul>
        </div>
        <div>
          <h3><span class="ico" data-icon="wrench"></span><span data-fr="Outils" data-en="Tools">Outils</span></h3>
          <ul class="detail-list detail-list--tools">
            <li><img src="img/picto_wordpress.png" alt="" />WordPress</li>
            <li><img src="img/picto_html.png" alt="" />HTML5</li>
            <li><img src="img/picto_css.png" alt="" />CSS3</li>
            <li><img src="img/picto_js.png" alt="" />JavaScript</li>
            <li><img src="img/picto_chatgpt.png" alt="" />ChatGPT</li>
          </ul>
        </div>
      </div>
      <div class="answer-actions">
        <a href="https://www.figma.com/design/yTkIbEnbkU8diclHIQ7Rxg/E2C---Inzerty---2025?node-id=1-2&amp;t=Ik2rDIu8nUYYJBaj-1" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="phone"></span><span data-fr="Voir la maquette mobile" data-en="View the mobile mockup">Voir la maquette mobile</span></a>
        <a href="https://www.figma.com/design/yTkIbEnbkU8diclHIQ7Rxg/E2C---Inzerty---2025?node-id=0-1&amp;t=qzfDhAHDpo4ybaJl-1" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="monitor"></span><span data-fr="Voir la maquette desktop" data-en="View the desktop mockup">Voir la maquette desktop</span></a>
        <a href="https://e2c-grandlille.fr/" class="btn btn-ghost" target="_blank" rel="noopener"><span class="ico" data-icon="external"></span><span data-fr="Voir le site web" data-en="View the website">Voir le site web</span></a>
      </div>
    </article>
    <!-- PROJET — Confectio -->
    <article data-topic="projet-confectio" data-q-fr="Parle-moi du projet Confectio" data-q-en="Tell me about the Confectio project">
      <h2 class="project-title" data-fr="Refonte du site web de Confectio" data-en="Redesign of the Confectio website">Refonte du site web de Confectio</h2>
      <figure class="project-shot project-shot--fit"><img src="img/logo_confectio.png" alt="Logo Confectio" /></figure>
      <p class="project-desc" data-fr-html="Confectio est un atelier du Groupe Vitamine T spécialisé dans le <strong>textile</strong> et la <strong>couture</strong>, qui réalise ses travaux de confection sur machines." data-en-html="Confectio is a workshop of the Vitamine T Group specialising in <strong>textiles</strong> and <strong>sewing</strong>, carrying out its garment-making on machines.">Confectio est un atelier du Groupe Vitamine T spécialisé dans le <strong>textile</strong> et la <strong>couture</strong>, qui réalise ses travaux de confection sur machines.</p>
      <p class="project-desc" data-fr-html="Sa responsable, elle-même issue du métier du web design, a souhaité refaire son site web : elle ne le trouvait plus à jour esthétiquement, et ses contenus comme ses prestations ne l'étaient plus non plus. Nous avons donc opté pour un <strong>style qui rappelle vraiment le milieu de la couture et du textile</strong>." data-en-html="Its manager, who herself comes from a web design background, wanted to rebuild her website: she no longer found it aesthetically up to date, and neither were its content and services. We therefore chose a <strong>style that truly evokes the world of sewing and textiles</strong>.">Sa responsable, elle-même issue du métier du web design, a souhaité refaire son site web : elle ne le trouvait plus à jour esthétiquement, et ses contenus comme ses prestations ne l'étaient plus non plus. Nous avons donc opté pour un <strong>style qui rappelle vraiment le milieu de la couture et du textile</strong>.</p>
      <div class="project-details">
        <div>
          <h3><span class="ico" data-icon="gear"></span><span data-fr="Technicité" data-en="Technical skills">Technicité</span></h3>
          <ul class="detail-list">
            <li data-fr="Maquettage" data-en="Mockups">Maquettage</li>
            <li data-fr="Prototypage" data-en="Prototyping">Prototypage</li>
            <li data-fr="Intégration" data-en="Integration">Intégration</li>
            <li>Responsive</li>
            <li>UI/UX</li>
            <li data-fr="Référencement (SEO, GEO)" data-en="Search optimisation (SEO, GEO)">Référencement (SEO, GEO)</li>
          </ul>
        </div>
        <div>
          <h3><span class="ico" data-icon="wrench"></span><span data-fr="Outils" data-en="Tools">Outils</span></h3>
          <ul class="detail-list detail-list--tools">
            <li><img src="img/picto_figma_outils_homepage.png" alt="" />Figma</li>
            <li><img src="img/picto_wordpress.png" alt="" />WordPress</li>
            <li><img src="img/picto_html.png" alt="" />HTML5</li>
            <li><img src="img/picto_css.png" alt="" />CSS3</li>
            <li><img src="img/picto_claude.png" alt="" />Claude</li>
            <li><img src="img/picto_chatgpt.png" alt="" />ChatGPT</li>
          </ul>
        </div>
      </div>
      <div class="answer-actions answer-actions--wire">
        <a href="https://www.figma.com/design/zTKistZd8tcgVxDySrJhCg/Confectio---Inzerty---2026?node-id=3-3&amp;t=XMA1fkSLtX4tEr8a-1" class="btn btn-ghost" target="_blank" rel="noopener"><span class="ico" data-icon="phone"></span><span data-fr="Voir le wireframe mobile" data-en="View the mobile wireframe">Voir le wireframe mobile</span></a>
        <a href="https://www.figma.com/design/zTKistZd8tcgVxDySrJhCg/Confectio---Inzerty---2026?node-id=3-4&amp;t=XMA1fkSLtX4tEr8a-1" class="btn btn-ghost" target="_blank" rel="noopener"><span class="ico" data-icon="monitor"></span><span data-fr="Voir le wireframe desktop" data-en="View the desktop wireframe">Voir le wireframe desktop</span></a>
      </div>
      <div class="answer-actions">
        <a href="https://www.figma.com/design/zTKistZd8tcgVxDySrJhCg/Confectio---Inzerty---2026?node-id=3-3404&amp;t=XMA1fkSLtX4tEr8a-1" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="phone"></span><span data-fr="Voir la maquette mobile" data-en="View the mobile mockup">Voir la maquette mobile</span></a>
        <a href="https://www.figma.com/design/zTKistZd8tcgVxDySrJhCg/Confectio---Inzerty---2026?node-id=2002-4&amp;t=XMA1fkSLtX4tEr8a-1" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="monitor"></span><span data-fr="Voir la maquette desktop" data-en="View the desktop mockup">Voir la maquette desktop</span></a>
        <a class="btn btn-ghost" aria-disabled="true"><!-- site pas encore accessible : https://confectio.fr/ --><span class="ico" data-icon="external"></span><span data-fr="Voir le site web" data-en="View the website">Voir le site web</span></a>
      </div>
    </article>
    <!-- PROJET — Envie Nord -->
    <article data-topic="projet-envie" data-q-fr="Parle-moi du projet Envie Nord" data-q-en="Tell me about the Envie Nord project">
      <h2 class="project-title" data-fr="Refonte du tunnel de vente du site web d'Envie" data-en="Redesign of the Envie website sales funnel">Refonte du tunnel de vente du site web d'Envie</h2>
      <figure class="project-shot project-shot--cover"><img src="img/img-projet-envie.png" alt="Aperçu du projet Envie Nord" /></figure>
      <p class="project-desc" data-fr-html="La refonte du site web d'Envie Nord, filiale du Groupe Vitamine T au sein du réseau associatif Envie, dédié au <strong>réemploi</strong> et à la <strong>réparation d'électroménager</strong> tout en favorisant l'insertion professionnelle, répond à un besoin de modernisation et d'alignement avec les standards digitaux actuels. L'ancienne version ne reflétait plus pleinement l'image engagée et professionnelle du projet, tant sur le plan visuel que sur l'expérience utilisateur." data-en-html="The redesign of the Envie Nord website, a subsidiary of Groupe Vitamine T within the Envie associative network, dedicated to the <strong>reuse</strong> and <strong>repair of household appliances</strong> while promoting professional integration, meets a need for modernisation and alignment with current digital standards. The old version no longer fully reflected the committed and professional image of the project, both visually and in terms of user experience.">La refonte du site web d'Envie Nord, filiale du Groupe Vitamine T au sein du réseau associatif Envie, dédié au <strong>réemploi</strong> et à la <strong>réparation d'électroménager</strong> tout en favorisant l'insertion professionnelle, répond à un besoin de modernisation et d'alignement avec les standards digitaux actuels. L'ancienne version ne reflétait plus pleinement l'image engagée et professionnelle du projet, tant sur le plan visuel que sur l'expérience utilisateur.</p>
      <p class="project-desc" data-fr-html="Dans ce contexte, j'ai mené une refonte UX centrée sur l'optimisation du parcours utilisateur, notamment du <strong>tunnel de vente</strong>, afin de fluidifier la navigation et d'<strong>améliorer la conversion</strong>. Le design et la structure existants ne permettaient pas de valoriser pleinement les expertises, l'impact social et les services proposés par Envie." data-en-html="In this context, I led a UX redesign centred on optimising the user journey, particularly the <strong>sales funnel</strong>, in order to streamline navigation and <strong>improve conversion</strong>. The existing design and structure did not fully showcase the expertise, social impact and services offered by Envie.">Dans ce contexte, j'ai mené une refonte UX centrée sur l'optimisation du parcours utilisateur, notamment du <strong>tunnel de vente</strong>, afin de fluidifier la navigation et d'<strong>améliorer la conversion</strong>. Le design et la structure existants ne permettaient pas de valoriser pleinement les expertises, l'impact social et les services proposés par Envie.</p>
      <div class="project-details">
        <div>
          <h3><span class="ico" data-icon="gear"></span><span data-fr="Technicité" data-en="Technical skills">Technicité</span></h3>
          <ul class="detail-list">
            <li data-fr="Maquettage" data-en="Mockup">Maquettage</li>
            <li data-fr="Prototypage" data-en="Prototyping">Prototypage</li>
            <li>UI/UX</li>
          </ul>
        </div>
        <div>
          <h3><span class="ico" data-icon="wrench"></span><span data-fr="Outils" data-en="Tools">Outils</span></h3>
          <ul class="detail-list detail-list--tools">
            <li><img src="img/picto_figma_outils_homepage.png" alt="" />Figma</li>
            <li><img src="img/picto_chatgpt.png" alt="" />ChatGPT</li>
          </ul>
        </div>
      </div>
      <div class="answer-actions">
        <a href="https://www.figma.com/design/3grlsWN1xAbJuugxTjShvC/Envie---Inzerty---2025?node-id=1-2969&amp;t=utBQAk3Pu9eYQleq-1" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="figma"></span><span data-fr="Voir la maquette" data-en="View the mockup">Voir la maquette</span></a>
      </div>
    </article>
    <!-- PROJET — Jungheinrich (secret) -->
    <article data-topic="projet-jungheinrich" data-q-fr="Parle-moi du projet Jungheinrich" data-q-en="Tell me about the Jungheinrich project">
      <h2 class="project-title" data-fr="Incentive Box de Jungheinrich" data-en="Jungheinrich Incentive Box">Incentive Box de Jungheinrich</h2>
      <figure class="project-shot project-shot--fit project-shot--wide"><img src="img/logo_jungheinrich.png" alt="Logo Jungheinrich" /></figure>
      <p class="project-desc" data-fr-html="Jungheinrich est un fabricant allemand de chariots élévateurs et de solutions intralogistiques. Pour motiver son réseau commercial, l'entreprise souhaitait une <strong>Incentive Box</strong> : une interface d'administration où chaque vendeur suit ses commissions, ses primes et ses performances en temps réel." data-en-html="Jungheinrich is a German manufacturer of forklift trucks and intralogistics solutions. To motivate its sales network, the company wanted an <strong>Incentive Box</strong>: an admin interface where each salesperson tracks their commissions, bonuses and performance in real time.">Jungheinrich est un fabricant allemand de chariots élévateurs et de solutions intralogistiques. Pour motiver son réseau commercial, l'entreprise souhaitait une <strong>Incentive Box</strong> : une interface d'administration où chaque vendeur suit ses commissions, ses primes et ses performances en temps réel.</p>
      <p class="project-desc" data-fr-html="J'ai conçu les parcours utilisateurs et l'UI de l'application, sur ordinateur comme sur mobile : tableaux de bord vendeur et manager, suivi des commissions, profil et alertes. Le tout a été <strong>prototypé dans Figma</strong> pour valider l'expérience avant le développement." data-en-html="I designed the app's user journeys and UI, on desktop and mobile alike: salesperson and manager dashboards, commission tracking, profile and alerts. Everything was <strong>prototyped in Figma</strong> to validate the experience before development.">J'ai conçu les parcours utilisateurs et l'UI de l'application, sur ordinateur comme sur mobile : tableaux de bord vendeur et manager, suivi des commissions, profil et alertes. Le tout a été <strong>prototypé dans Figma</strong> pour valider l'expérience avant le développement.</p>
      <p class="project-desc project-highlight" data-fr-html="Il s'agissait d'un prototype réalisé pour candidater sur un projet. Cela ne m'a pas empêché de devoir respecter un <strong>cahier des charges très strict</strong>." data-en-html="This was a prototype made to apply for a project. That did not stop me from having to follow <strong>very strict specifications</strong>.">Il s'agissait d'un prototype réalisé pour candidater sur un projet. Cela ne m'a pas empêché de devoir respecter un <strong>cahier des charges très strict</strong>.</p>
      <div class="project-details">
        <div>
          <h3><span class="ico" data-icon="gear"></span><span data-fr="Technicité" data-en="Technical skills">Technicité</span></h3>
          <ul class="detail-list">
            <li data-fr="Parcours utilisateurs" data-en="User journeys">Parcours utilisateurs</li>
            <li data-fr="Maquettage" data-en="Mockups">Maquettage</li>
            <li data-fr="Prototypage" data-en="Prototyping">Prototypage</li>
            <li>Responsive</li>
            <li>UI/UX</li>
          </ul>
        </div>
        <div>
          <h3><span class="ico" data-icon="wrench"></span><span data-fr="Outils" data-en="Tools">Outils</span></h3>
          <ul class="detail-list detail-list--tools">
            <li><img src="img/picto_figma_outils_homepage.png" alt="" />Figma</li>
            <li><img src="img/picto_google_stitch_homepage.avif" alt="" />Google Stitch</li>
            <li><img src="img/picto_claude.png" alt="" />Claude</li>
            <li><img src="img/picto_chatgpt.png" alt="" />ChatGPT</li>
          </ul>
        </div>
      </div>
      <div class="answer-actions">
        <a href="https://www.figma.com/design/ZJMCNpDYgRYGVdE1h2JvsT/Jungheinrich--Incentive-Box----Inzerty---2026?node-id=4-2213&amp;t=TiLUt3yDGuixaEo0-1" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="phone"></span><span data-fr="Voir la maquette mobile" data-en="View the mobile mockup">Voir la maquette mobile</span></a>
        <a href="https://www.figma.com/design/ZJMCNpDYgRYGVdE1h2JvsT/Jungheinrich--Incentive-Box----Inzerty---2026?node-id=0-1&amp;t=TiLUt3yDGuixaEo0-1" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="monitor"></span><span data-fr="Voir la maquette desktop" data-en="View the desktop mockup">Voir la maquette desktop</span></a>
      </div>
    </article>
    <!-- PROJET — Cartographie interactive Groupe Vitamine T (secret) -->
    <article data-topic="projet-carto" data-q-fr="Parle-moi de la cartographie interactive" data-q-en="Tell me about the interactive map">
      <h2 class="project-title" data-fr="Cartographie interactive du Groupe Vitamine T" data-en="Groupe Vitamine T interactive map">Cartographie interactive du Groupe Vitamine T</h2>
      <figure class="project-shot project-shot--fit"><img src="img/img_projet_cartographie.png" alt="Cartographie interactive Groupe Vitamine T" /></figure>
      <p class="project-desc" data-fr-html="La cartographie interactive est un <strong>projet réel</strong> : une application tactile installée sur une borne à l'entrée du Groupe Vitamine T, qui <strong>regroupe toutes les offres d'emploi du groupe</strong>. Elle permet aux personnes de chercher plus facilement un emploi dans le secteur, en visualisant les structures du groupe et les postes qu'elles proposent." data-en-html="The interactive map is a <strong>real project</strong>: a touch application installed on a kiosk at the entrance of Groupe Vitamine T, which <strong>brings together all of the group's job offers</strong>. It helps people look for a job in the sector more easily, by showing the group's organisations and the positions they offer.">La cartographie interactive est un <strong>projet réel</strong> : une application tactile installée sur une borne à l'entrée du Groupe Vitamine T, qui <strong>regroupe toutes les offres d'emploi du groupe</strong>. Elle permet aux personnes de chercher plus facilement un emploi dans le secteur, en visualisant les structures du groupe et les postes qu'elles proposent.</p>
      <p class="project-desc" data-fr-html="L'application s'adresse notamment aux personnes sans moyen de transport personnel qui se déplacent en transports en commun : pour chaque offre, elles peuvent <strong>consulter les transports qui les mèneront jusqu'à leur futur emploi</strong>. Elle comprend aussi un back-office avec une interface d'administration pour gérer les offres et les contenus." data-en-html="The application is aimed in particular at people without a vehicle of their own who travel by public transport: for each offer, they can <strong>check the transport that will take them to their future job</strong>. It also includes a back office with an admin interface to manage the offers and content.">L'application s'adresse notamment aux personnes sans moyen de transport personnel qui se déplacent en transports en commun : pour chaque offre, elles peuvent <strong>consulter les transports qui les mèneront jusqu'à leur futur emploi</strong>. Elle comprend aussi un back-office avec une interface d'administration pour gérer les offres et les contenus.</p>
      <p class="project-desc" data-fr-html="J'en ai conçu l'UI et l'UX, des maquettes jusqu'au prototype, pour une navigation <strong>simple et intuitive</strong> au doigt comme à la souris." data-en-html="I designed its UI and UX, from mockups to prototype, for <strong>simple and intuitive</strong> navigation by touch as well as by mouse.">J'en ai conçu l'UI et l'UX, des maquettes jusqu'au prototype, pour une navigation <strong>simple et intuitive</strong> au doigt comme à la souris.</p>
      <p class="project-desc project-highlight" data-fr-html="J'ai également <strong>codé tout le front de l'application</strong>, en TypeScript et en JavaScript, à l'aide de Claude et de Google AI Studio." data-en-html="I also <strong>coded the entire front end of the application</strong>, in TypeScript and JavaScript, with the help of Claude and Google AI Studio.">J'ai également <strong>codé tout le front de l'application</strong>, en TypeScript et en JavaScript, à l'aide de Claude et de Google AI Studio.</p>
      <div class="project-details">
        <div>
          <h3><span class="ico" data-icon="gear"></span><span data-fr="Technicité" data-en="Technical skills">Technicité</span></h3>
          <ul class="detail-list">
            <li data-fr="Maquettage" data-en="Mockups">Maquettage</li>
            <li data-fr="Prototypage" data-en="Prototyping">Prototypage</li>
            <li>Responsive</li>
            <li>UI/UX</li>
            <li data-fr="Intégration front" data-en="Front-end integration">Intégration front</li>
          </ul>
        </div>
        <div>
          <h3><span class="ico" data-icon="wrench"></span><span data-fr="Outils" data-en="Tools">Outils</span></h3>
          <ul class="detail-list detail-list--tools">
            <li><img src="img/picto_figma_outils_homepage.png" alt="" />Figma</li>
            <li><img src="img/picto_figma_make.svg" alt="" />Figma Make</li>
            <li><img src="img/picto_jira.svg" alt="" />Jira</li>
            <li><img src="img/picto_google_ai_studio.png" alt="" />Google AI Studio</li>
            <li><img src="img/picto_claude.png" alt="" />Claude</li>
            <li><img src="img/picto_typescript.svg" alt="" />TypeScript</li>
            <li><img src="img/picto_js.png" alt="" />JavaScript</li>
          </ul>
        </div>
      </div>
      <div class="answer-actions">
        <a href="https://www.figma.com/design/H62zDuiXpYLcKEsOgOhAbb/Map-interactive-GVT---Inzerty---2027?node-id=3-3404&amp;t=OYf6FAbhOZNTH1E1-1" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="phone"></span><span data-fr="Voir la maquette mobile" data-en="View the mobile mockup">Voir la maquette mobile</span></a>
        <a href="https://www.figma.com/design/H62zDuiXpYLcKEsOgOhAbb/Map-interactive-GVT---Inzerty---2027?node-id=2002-4&amp;t=OYf6FAbhOZNTH1E1-1" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="monitor"></span><span data-fr="Voir la maquette desktop" data-en="View the desktop mockup">Voir la maquette desktop</span></a>
        <a href="https://thomas-druesne.github.io/carte-interactive-gvt/" class="btn btn-ghost" target="_blank" rel="noopener"><span class="ico" data-icon="code"></span><span data-fr="Voir le prototype" data-en="View the prototype">Voir le prototype</span></a>
      </div>
    </article>
    <!-- PROJET PERSO — MTG European Central (vignette et logo à venir) -->
    <article data-topic="projet-mtg" data-q-fr="Parle-moi de MTG European Central" data-q-en="Tell me about MTG European Central">
      <h2 class="project-title">MTG European Central</h2>
      <figure class="project-shot project-shot--fit project-shot--wide"><img src="img/logo_mtg_sombre.svg" alt="Logo MTG European Central" /></figure>
      <p class="project-desc" data-fr-html="Je suis <strong>joueur de Magic: The Gathering</strong>, et j'ai toujours rêvé d'un site qui <strong>regroupe tous les outils dont un joueur a besoin</strong> quand il joue à Magic. MTG European Central rassemble donc en un seul endroit une base de données de cartes, le métagame, les articles, les règles du jeu, les spoilers, les tournois et decklists, ainsi qu'un espace pour gérer sa collection et ses decks. Le tout est sécurisé." data-en-html="I am a <strong>Magic: The Gathering player</strong>, and I have always dreamed of a website that <strong>brings together every tool a player needs</strong> when playing Magic. MTG European Central gathers in one place a card database, the metagame, articles, the game rules, spoilers, tournaments and decklists, as well as a space to manage your collection and decks. Everything is secured.">Je suis <strong>joueur de Magic: The Gathering</strong>, et j'ai toujours rêvé d'un site qui <strong>regroupe tous les outils dont un joueur a besoin</strong> quand il joue à Magic. MTG European Central rassemble donc en un seul endroit une base de données de cartes, le métagame, les articles, les règles du jeu, les spoilers, les tournois et decklists, ainsi qu'un espace pour gérer sa collection et ses decks. Le tout est sécurisé.</p>
      <p class="project-desc project-highlight" data-fr-html="C'est mon <strong>tout premier projet réalisé entièrement avec l'IA</strong>, ou du moins en très grande partie, avec Claude. Le but était de voir ce dont l'IA était capable, et surtout d'apprendre à <strong>structurer un gros projet avec l'IA</strong>. Je continue de le mettre à jour et de l'alimenter régulièrement." data-en-html="It is my <strong>very first project built entirely with AI</strong>, or at least to a very large extent, with Claude. The goal was to see what AI was capable of, and above all to learn how to <strong>structure a large project with AI</strong>. I keep updating it and adding to it regularly.">C'est mon <strong>tout premier projet réalisé entièrement avec l'IA</strong>, ou du moins en très grande partie, avec Claude. Le but était de voir ce dont l'IA était capable, et surtout d'apprendre à <strong>structurer un gros projet avec l'IA</strong>. Je continue de le mettre à jour et de l'alimenter régulièrement.</p>
      <div class="project-details">
        <div>
          <h3><span class="ico" data-icon="wrench"></span><span data-fr="Outils" data-en="Tools">Outils</span></h3>
          <ul class="detail-list detail-list--tools">
            <li><img src="img/picto_html.png" alt="" />HTML</li>
            <li><img src="img/picto_css.png" alt="" />CSS</li>
            <li><img src="img/picto_js.png" alt="" />JavaScript</li>
            <li><img src="img/picto_claude.png" alt="" />Claude</li>
          </ul>
        </div>
      </div>
      <div class="answer-actions">
        <a href="https://thomas-druesne.github.io/mtg_european_central/" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="code"></span><span data-fr="Voir le prototype" data-en="View the prototype">Voir le prototype</span></a>
      </div>
    </article>
    <!-- PROJET PERSO — Cards Collector -->
    <article data-topic="projet-cards" data-q-fr="Parle-moi de Cards Collector" data-q-en="Tell me about Cards Collector">
      <h2 class="project-title">Cards Collector</h2>
      <figure class="project-shot project-shot--fit"><img src="img/logo_cards_collector.webp" alt="Logo Cards Collector" /></figure>
      <p class="project-desc" data-fr-html="Cards Collector est une application pour <strong>gérer sa collection de cartes</strong> Magic: The Gathering et Riftbound. On ajoute une carte en tapant son nom, en donnant son extension et son numéro, ou simplement <strong>à la voix</strong>, puis on suit la valeur de sa collection." data-en-html="Cards Collector is an application to <strong>manage your card collection</strong> for Magic: The Gathering and Riftbound. You add a card by typing its name, by giving its set and number, or simply <strong>by voice</strong>, then you follow the value of your collection.">Cards Collector est une application pour <strong>gérer sa collection de cartes</strong> Magic: The Gathering et Riftbound. On ajoute une carte en tapant son nom, en donnant son extension et son numéro, ou simplement <strong>à la voix</strong>, puis on suit la valeur de sa collection.</p>
      <p class="project-desc project-highlight" data-fr-html="Conçue avec l'aide de l'IA, elle existe en application de bureau et en <strong>démo jouable dans le navigateur</strong>, sans rien installer." data-en-html="Designed with the help of AI, it exists as a desktop application and as a <strong>demo that runs in the browser</strong>, with nothing to install.">Conçue avec l'aide de l'IA, elle existe en application de bureau et en <strong>démo jouable dans le navigateur</strong>, sans rien installer.</p>
      <div class="project-details">
        <div>
          <h3><span class="ico" data-icon="gear"></span><span data-fr="Technicité" data-en="Technical skills">Technicité</span></h3>
          <ul class="detail-list">
            <li data-fr="Recherche de cartes en français et en anglais" data-en="Card search in French and English">Recherche de cartes en français et en anglais</li>
            <li data-fr="Reconnaissance vocale" data-en="Voice recognition">Reconnaissance vocale</li>
            <li data-fr="Suivi des prix" data-en="Price tracking">Suivi des prix</li>
            <li data-fr="Export CSV" data-en="CSV export">Export CSV</li>
            <li data-fr="UI/UX" data-en="UI/UX">UI/UX</li>
          </ul>
        </div>
        <div>
          <h3><span class="ico" data-icon="wrench"></span><span data-fr="Outils" data-en="Tools">Outils</span></h3>
          <ul class="detail-list detail-list--tools">
            <li><img src="img/picto_claude.png" alt="" />Claude</li>
            <li><img src="img/picto_chatgpt.png" alt="" />ChatGPT</li>
            <li><img src="img/picto_html.png" alt="" />HTML</li>
            <li><img src="img/picto_css.png" alt="" />CSS</li>
            <li><img src="img/picto_js.png" alt="" />JavaScript</li>
          </ul>
        </div>
      </div>
      <div class="answer-actions">
        <a href="https://thomas-druesne.github.io/cards-collector/" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="code"></span><span data-fr="Voir la démo" data-en="View the demo">Voir la démo</span></a>
      </div>
    </article>
    <!-- PROJET PERSO — Poker Coaching -->
    <article data-topic="projet-poker" data-q-fr="Parle-moi de Poker Coaching" data-q-en="Tell me about Poker Coaching">
      <h2 class="project-title">Poker Coaching</h2>
      <figure class="project-shot project-shot--fit"><img src="img/logo_poker_coaching.webp" alt="Logo Poker Coaching" /></figure>
      <p class="project-desc" data-fr-html="Poker Coaching est un <strong>jeu de poker Texas Hold'em</strong> à quatre joueurs, dans l'ambiance d'un club de jazz des années 60. J'y ai mis en place une <strong>IA qui me coache à chaque manche</strong> : elle me dit les erreurs que j'ai faites et les améliorations possibles dans mes choix." data-en-html="Poker Coaching is a four-player <strong>Texas Hold'em poker game</strong>, set in a 1960s jazz club. I built in an <strong>AI that coaches me on every hand</strong>: it tells me the mistakes I made and how I could improve my choices.">Poker Coaching est un <strong>jeu de poker Texas Hold'em</strong> à quatre joueurs, dans l'ambiance d'un club de jazz des années 60. J'y ai mis en place une <strong>IA qui me coache à chaque manche</strong> : elle me dit les erreurs que j'ai faites et les améliorations possibles dans mes choix.</p>
      <p class="project-desc project-highlight" data-fr-html="On affronte trois adversaires gérés par l'ordinateur, sur <strong>quatre niveaux de difficulté</strong>. Le jeu a été réalisé avec l'aide de l'IA." data-en-html="You face three computer-controlled opponents, across <strong>four difficulty levels</strong>. The game was made with the help of AI.">On affronte trois adversaires gérés par l'ordinateur, sur <strong>quatre niveaux de difficulté</strong>. Le jeu a été réalisé avec l'aide de l'IA.</p>
      <div class="project-details">
        <div>
          <h3><span class="ico" data-icon="gear"></span><span data-fr="Technicité" data-en="Technical skills">Technicité</span></h3>
          <ul class="detail-list">
            <li data-fr="Moteur de jeu" data-en="Game engine">Moteur de jeu</li>
            <li data-fr="Adversaires virtuels" data-en="Virtual opponents">Adversaires virtuels</li>
            <li data-fr="IA coach : analyse de chaque manche, erreurs et améliorations possibles" data-en="AI coach: review of every hand, mistakes and possible improvements">IA coach : analyse de chaque manche, erreurs et améliorations possibles</li>
            <li data-fr="Animations et musique générée en direct" data-en="Animations and music generated live">Animations et musique générée en direct</li>
            <li data-fr="UI/UX" data-en="UI/UX">UI/UX</li>
          </ul>
        </div>
        <div>
          <h3><span class="ico" data-icon="wrench"></span><span data-fr="Outils" data-en="Tools">Outils</span></h3>
          <ul class="detail-list detail-list--tools">
            <li><img src="img/picto_claude.png" alt="" />Claude</li>
            <li><img src="img/picto_chatgpt.png" alt="" />ChatGPT</li>
            <li><img src="img/picto_html.png" alt="" />HTML</li>
            <li><img src="img/picto_css.png" alt="" />CSS</li>
            <li><img src="img/picto_js.png" alt="" />JavaScript</li>
          </ul>
        </div>
      </div>
      <div class="answer-actions">
        <a href="https://thomas-druesne.github.io/poker-coaching/" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="code"></span><span data-fr="Voir la démo" data-en="View the demo">Voir la démo</span></a>
      </div>
    </article>
    <!-- PROJET PERSO — Blackjack Coaching -->
    <article data-topic="projet-blackjack" data-q-fr="Parle-moi de Blackjack Coaching" data-q-en="Tell me about Blackjack Coaching">
      <h2 class="project-title">Blackjack Coaching</h2>
      <figure class="project-shot project-shot--fit"><img src="img/logo_blackjack_coaching.webp" alt="Logo Blackjack Coaching" /></figure>
      <p class="project-desc" data-fr-html="Blackjack Coaching est un <strong>jeu de blackjack</strong> pour apprendre à bien jouer. J'y ai mis en place une <strong>IA qui me coache à chaque manche</strong> : elle me dit les erreurs que j'ai faites, ce qu'elles coûtent et les améliorations possibles dans mes choix." data-en-html="Blackjack Coaching is a <strong>blackjack game</strong> for learning to play well. I built in an <strong>AI that coaches me on every round</strong>: it tells me the mistakes I made, what they cost and how I could improve my choices.">Blackjack Coaching est un <strong>jeu de blackjack</strong> pour apprendre à bien jouer. J'y ai mis en place une <strong>IA qui me coache à chaque manche</strong> : elle me dit les erreurs que j'ai faites, ce qu'elles coûtent et les améliorations possibles dans mes choix.</p>
      <p class="project-desc project-highlight" data-fr-html="On joue seul ou avec jusqu'à trois joueurs virtuels, sur <strong>quatre niveaux</strong>, de la stratégie de base au comptage des cartes. Le jeu a été réalisé avec l'aide de l'IA." data-en-html="You play alone or with up to three virtual players, across <strong>four levels</strong>, from basic strategy to card counting. The game was made with the help of AI.">On joue seul ou avec jusqu'à trois joueurs virtuels, sur <strong>quatre niveaux</strong>, de la stratégie de base au comptage des cartes. Le jeu a été réalisé avec l'aide de l'IA.</p>
      <div class="project-details">
        <div>
          <h3><span class="ico" data-icon="gear"></span><span data-fr="Technicité" data-en="Technical skills">Technicité</span></h3>
          <ul class="detail-list">
            <li data-fr="Moteur de jeu" data-en="Game engine">Moteur de jeu</li>
            <li data-fr="Stratégie de base et comptage" data-en="Basic strategy and card counting">Stratégie de base et comptage</li>
            <li data-fr="IA coach : analyse de chaque manche, erreurs et améliorations possibles" data-en="AI coach: review of every round, mistakes and possible improvements">IA coach : analyse de chaque manche, erreurs et améliorations possibles</li>
            <li data-fr="Animations et musique générée en direct" data-en="Animations and music generated live">Animations et musique générée en direct</li>
            <li data-fr="UI/UX" data-en="UI/UX">UI/UX</li>
          </ul>
        </div>
        <div>
          <h3><span class="ico" data-icon="wrench"></span><span data-fr="Outils" data-en="Tools">Outils</span></h3>
          <ul class="detail-list detail-list--tools">
            <li><img src="img/picto_claude.png" alt="" />Claude</li>
            <li><img src="img/picto_chatgpt.png" alt="" />ChatGPT</li>
            <li><img src="img/picto_html.png" alt="" />HTML</li>
            <li><img src="img/picto_css.png" alt="" />CSS</li>
            <li><img src="img/picto_js.png" alt="" />JavaScript</li>
          </ul>
        </div>
      </div>
      <div class="answer-actions">
        <a href="https://thomas-druesne.github.io/blackjack-coaching/" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="code"></span><span data-fr="Voir la démo" data-en="View the demo">Voir la démo</span></a>
      </div>
    </article>
    <!-- PROJETS SECRETS (Samara, Jungheinrich, Cartographie) — n'apparaissent que si l'on demande « projet secret » dans le chat -->
    <article data-topic="secret">
      <p data-fr="Bon, d'accord… mais faites vite, je n'ai pas beaucoup de temps !" data-en="Well, alright… but be quick, I don't have much time!">Bon, d'accord… mais faites vite, je n'ai pas beaucoup de temps !</p>
      <div class="project-grid">
        <button type="button" class="project-card" data-topic="projet-samara">
          <span class="project-scope" data-fr="Projet secret" data-en="Secret project">Projet secret</span>
          <span class="project-logo"><span class="samara-wordmark">Samara</span></span>
          <span class="project-meta"><strong data-fr="Interface administrateur Samara" data-en="Samara admin interface">Interface administrateur Samara</strong><small data-fr="Wireframes/Maquettage/UI UX Design" data-en="Wireframes/Mockup/UI UX Design">Wireframes/Maquettage/UI UX Design</small></span>
        </button>
        <button type="button" class="project-card" data-topic="projet-jungheinrich">
          <span class="project-scope" data-fr="Projet secret" data-en="Secret project">Projet secret</span>
          <span class="project-logo project-logo--color"><img class="logo-on-dark" src="img/logo_jungheinrich_blanc.png" alt="Logo Jungheinrich" /><img class="logo-on-light" src="img/logo_jungheinrich.png" alt="" /></span>
          <span class="project-meta"><strong data-fr="Incentive Box Jungheinrich" data-en="Jungheinrich Incentive Box">Incentive Box Jungheinrich</strong><small data-fr="Maquettage/Prototypage/UI UX Design" data-en="Mockup/Prototyping/UI UX Design">Maquettage/Prototypage/UI UX Design</small></span>
        </button>
        <button type="button" class="project-card" data-topic="projet-carto">
          <span class="project-scope" data-fr="Projet secret" data-en="Secret project">Projet secret</span>
          <span class="project-logo project-logo--color"><img class="logo-on-dark" src="img/logo_cartographie_blanc.png" alt="Logo Cartographie interactive" /><img class="logo-on-light" src="img/logo_cartographie_sombre.png" alt="" /></span>
          <span class="project-meta"><strong data-fr="Cartographie interactive du Groupe Vitamine T" data-en="Groupe Vitamine T interactive map">Cartographie interactive du Groupe Vitamine T</strong><small data-fr="UI UX Design/Développement front" data-en="UI UX Design/Front-end development">UI UX Design/Développement front</small></span>
        </button>
      </div>
    </article>
    <!-- PROJET — Samara (secret) -->
    <article data-topic="projet-samara" data-q-fr="Parle-moi du projet Samara" data-q-en="Tell me about the Samara project">
      <h2 class="project-title" data-fr="Samara, interface d'administration" data-en="Samara, admin interface">Samara, interface d'administration</h2>
      <figure class="project-shot project-shot--fit"><span class="samara-wordmark samara-wordmark--dark">Samara</span></figure>
      <p class="project-desc" data-fr-html="Voici Samara, le <strong>plus gros projet que j'ai réalisé jusqu'à maintenant</strong> ! C'est un immense projet de logiciel : une interface d'administration qui permet aux différents intervenants et encadrants de gérer les structures, les groupes et les salariés. Le logiciel est prévu pour <strong>différents points de vue</strong> : administrateur, gestionnaire de structure, gestionnaire de groupe et gestionnaire de salariés." data-en-html="Here is Samara, the <strong>biggest project I have worked on so far</strong>! It is a huge software project: an admin interface that lets the various staff members and supervisors manage organisations, groups and employees. The software is designed for <strong>different points of view</strong>: administrator, organisation manager, group manager and employee manager.">Voici Samara, le <strong>plus gros projet que j'ai réalisé jusqu'à maintenant</strong> ! C'est un immense projet de logiciel : une interface d'administration qui permet aux différents intervenants et encadrants de gérer les structures, les groupes et les salariés. Le logiciel est prévu pour <strong>différents points de vue</strong> : administrateur, gestionnaire de structure, gestionnaire de groupe et gestionnaire de salariés.</p>
      <p class="project-desc" data-fr-html="J'en ai conçu l'ensemble des écrans, des wireframes jusqu'aux maquettes, sur mobile comme sur desktop, en organisant le travail par lots avec l'équipe sur Jira." data-en-html="I designed all of its screens, from wireframes to mockups, on mobile and desktop alike, organising the work in batches with the team on Jira.">J'en ai conçu l'ensemble des écrans, des wireframes jusqu'aux maquettes, sur mobile comme sur desktop, en organisant le travail par lots avec l'équipe sur Jira.</p>
      <div class="project-details">
        <div>
          <h3><span class="ico" data-icon="gear"></span><span data-fr="Technicité" data-en="Technical skills">Technicité</span></h3>
          <ul class="detail-list">
            <li>Wireframes</li>
            <li data-fr="Maquettage" data-en="Mockups">Maquettage</li>
            <li data-fr="Parcours utilisateurs" data-en="User journeys">Parcours utilisateurs</li>
            <li>Responsive</li>
            <li>UI/UX</li>
          </ul>
        </div>
        <div>
          <h3><span class="ico" data-icon="wrench"></span><span data-fr="Outils" data-en="Tools">Outils</span></h3>
          <ul class="detail-list detail-list--tools">
            <li><img src="img/picto_figma_outils_homepage.png" alt="" />Figma</li>
            <li><img src="img/picto_figma_make.svg" alt="" />Figma Make</li>
            <li><img src="img/picto_claude.png" alt="" />Claude</li>
            <li><img src="img/picto_chatgpt.png" alt="" />ChatGPT</li>
            <li><img src="img/picto_jira.svg" alt="" />Jira</li>
          </ul>
        </div>
      </div>
      <div class="answer-actions answer-actions--wire">
        <a href="https://www.figma.com/design/pfSg7Sl3HC8KnQVPXU9Eyx/Samara---Inzerty---2027?node-id=3-3&amp;t=ORnCkmm1cMmefbrG-1" class="btn btn-ghost" target="_blank" rel="noopener"><span class="ico" data-icon="phone"></span><span data-fr="Voir le wireframe mobile" data-en="View the mobile wireframe">Voir le wireframe mobile</span></a>
        <a href="https://www.figma.com/design/pfSg7Sl3HC8KnQVPXU9Eyx/Samara---Inzerty---2027?node-id=3-4&amp;t=ORnCkmm1cMmefbrG-1" class="btn btn-ghost" target="_blank" rel="noopener"><span class="ico" data-icon="monitor"></span><span data-fr="Voir le wireframe desktop" data-en="View the desktop wireframe">Voir le wireframe desktop</span></a>
      </div>
      <div class="answer-actions">
        <a href="https://www.figma.com/design/pfSg7Sl3HC8KnQVPXU9Eyx/Samara---Inzerty---2027?node-id=3-3404&amp;t=ORnCkmm1cMmefbrG-1" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="phone"></span><span data-fr="Voir la maquette mobile" data-en="View the mobile mockup">Voir la maquette mobile</span></a>
        <a href="https://www.figma.com/design/pfSg7Sl3HC8KnQVPXU9Eyx/Samara---Inzerty---2027?node-id=2002-4&amp;t=ORnCkmm1cMmefbrG-1" class="btn btn-accent" target="_blank" rel="noopener"><span class="ico" data-icon="monitor"></span><span data-fr="Voir la maquette desktop" data-en="View the desktop mockup">Voir la maquette desktop</span></a>
      </div>
    </article>
  </div>
`;

  document.body.insertAdjacentHTML('beforeend', HTML);
}());
