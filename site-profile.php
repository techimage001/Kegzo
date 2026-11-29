<?php
/* ============================================================
   SITE PROFILE: Kegzo
   The ONLY file that tells the Bulk Content Optimiser about this
   website. The engine (outside public_html) is identical on every
   site. No passwords or API keys here: those live in bco-data/,
   also outside public_html.
   Header, footer and head assets come from bco-chrome.php, which
   tools/build.js regenerates, so articles always match the site.
   ============================================================ */

$c = require __DIR__ . '/bco-chrome.php';

return [

    /* ---------- Identity ---------- */
    'site_name'   => 'Kegzo',
    'site_url'    => 'https://kegzo.com',
    'brand_html'  => 'Kegzo',
    'author'      => 'Kegzo',
    'schema_logo' => 'https://kegzo.com/assets/icons/icon-512.png',

    /* ---------- Where generated content is written ---------- */
    /* The Guides section IS the blog. The original cornerstone guide keeps its
       address (/guides/kegel-exercises-for-men.html; the other six moved in v57); new articles go to
       /guides/<slug>/ and the listing to /guides/index.html. */
    'blog_path'    => '/guides',
    'blog_label'   => 'Guides',
    'page_path'    => '/p',
    'uploads_path' => '/uploads/blog',

    /* ---------- Guides landing copy ---------- */
    'blog_h1'        => 'Kegel guides for men',
    'blog_intro'     => 'Plain-English guides to kegel and pelvic floor training: technique, timelines, mistakes, positions and staying consistent.',
    'blog_seo_title' => 'Kegel Guides for Men: Plain-English Answers | Kegzo',
    'blog_seo_desc'  => 'Plain-English guides to kegel exercises for men: how to find the right muscle, technique, common mistakes, positions and how long training takes.',
    'related_heading'=> 'Keep reading',
    'listing_extra_html' => $c['start_here'],

    /* ---------- Look ---------- */
    'theme_color'     => '#14112A',
    'og_default'      => 'https://kegzo.com/assets/og-coach.png',
    'body_class'      => 'kz-blog',
    'brand_rgb'       => [0x5A, 0x2A, 0xB0],   /* purple glow, top of branded images */
    'brand_rgb_dark'  => [0x14, 0x11, 0x2A],   /* Kegzo background */
    'brand_rgb_gold'  => [0xFF, 0x6B, 0x4A],   /* Kegzo orange accent */
    'brand_rgb_paper' => [0xF4, 0xF1, 0xFF],   /* light text */
    'image_bloom_rgb' => [0xFF, 0x8A, 0x6E],   /* soft orange glow */
    'image_line_rgb'  => [0xFF, 0x6B, 0x4A],   /* orange border and quote mark */
    'image_font'      => '/assets/fonts/outfit-700.ttf',

    'head_extra'  => $c['head'],
    'header_html' => $c['header'],
    'footer_html' => $c['footer'],

    /* ---------- Block at the foot of every article ---------- */
    'cta_html' => '<aside class="post-cta">'
        . '<h2>Train it with your coach</h2>'
        . '<p>Kegzo turns this into a 28-day plan. A talking coach guides every move and counts every second, a few minutes a day, no gym and no equipment.</p>'
        . '<a class="btn hot" href="/app.html">Start Day 1</a></aside>',

    /* ---------- Calls to action: three designs, several wordings each ---------- */
    'cta_image' => '/assets/img/coach-face.webp',
    'cta_early' => [
        ['heading' => 'Prefer to be guided?', 'text' => 'Your coach counts every squeeze and every rest for you.', 'button' => 'Try the coach', 'url' => '/app.html'],
        ['heading' => 'Not sure you are doing it right?', 'text' => 'Follow along with a talking coach, one move at a time.', 'button' => 'Train with me', 'url' => '/app.html'],
        ['heading' => 'Make it a habit, not a chore.', 'text' => 'A few minutes a day, with a coach keeping count.', 'button' => 'Start a session', 'url' => '/app.html'],
        ['heading' => 'Read it, then do it.', 'text' => 'Turn this guide into a guided workout in seconds.', 'button' => 'Open Kegzo', 'url' => '/app.html'],
    ],
    'cta_mid' => [
        ['heading' => 'Your 28-day plan is ready', 'text' => 'Short daily sessions that build up step by step, and you can track your progress as you go.', 'button' => 'See the 28-day plan', 'url' => '/app.html'],
        ['heading' => 'Turn knowing into doing', 'text' => 'Pick today in the plan and your coach takes you through every hold and every rest.', 'button' => 'Pick your day', 'url' => '/app.html'],
        ['heading' => 'Stay consistent without thinking about it', 'text' => 'Kegzo plans each day for you, so all you do is press start.', 'button' => 'Plan my week', 'url' => '/app.html'],
        ['heading' => 'Over 25 moves, one simple plan', 'text' => 'From your first squeeze to longer holds, every exercise is guided.', 'button' => 'Browse the exercises', 'url' => '/exercises/'],
    ],
    'cta_end' => [
        ['heading' => 'Train it with your coach', 'text' => 'Kegzo turns this into a 28-day plan. A talking coach guides every move and counts every second, a few minutes a day, no gym and no equipment.', 'button' => 'Start Day 1', 'url' => '/app.html'],
        ['heading' => 'Ready when you are', 'text' => 'Press start and your coach does the counting. A few minutes today, a little stronger tomorrow.', 'button' => 'Begin today', 'url' => '/app.html'],
        ['heading' => 'Put this guide into practice', 'text' => 'Day 1 takes a few minutes. Your coach shows each move, counts each hold and tracks your progress.', 'button' => 'Do Day 1 now', 'url' => '/app.html'],
    ],

    /* ---------- Sources the writer should prefer (health topic) ---------- */
    /* v57: global audience, so trusted sources from the UK, US, Canada and Australia */
    'preferred_sources' => ['nhs.uk', 'baus.org.uk (British Association of Urological Surgeons)', 'mayoclinic.org', 'my.clevelandclinic.org', 'niddk.nih.gov', 'medlineplus.gov', 'uhn.ca (University Health Network, Toronto)', 'continence.org.au (Continence Health Australia)', 'health.gov.au', 'continence.org.nz'],

    /* v57: checked source library. The writer adds 2 or 3 of these, from different
       countries, to any article that cites no outside source. Every link was
       confirmed to load on 26 November 2026. tags = words that make a source a good match. */
    'source_library' => [
        ['title' => 'Kegel exercises for men: Understand the benefits', 'org' => 'Mayo Clinic', 'country' => 'US', 'url' => 'https://www.mayoclinic.org/healthy-lifestyle/mens-health/in-depth/art-20045074', 'tags' => 'kegel men benefits how many sets reps daily routine'],
        ['title' => 'Kegel Exercises for Men', 'org' => 'Cleveland Clinic', 'country' => 'US', 'url' => 'https://my.clevelandclinic.org/health/articles/22211-kegel-exercises-for-men', 'tags' => 'kegel men position seated lying how to find'],
        ['title' => 'Kegel Exercises', 'org' => 'National Institute of Diabetes and Digestive and Kidney Diseases', 'country' => 'US', 'url' => 'https://www.niddk.nih.gov/health-information/urologic-diseases/kegel-exercises', 'tags' => 'reps repetitions hold seconds position bladder control'],
        ['title' => 'Kegel exercises: self-care', 'org' => 'MedlinePlus, US National Library of Medicine', 'country' => 'US', 'url' => 'https://medlineplus.gov/ency/patientinstructions/000141.htm', 'tags' => 'technique mistakes urine stop start find muscle'],
        ['title' => 'Pelvic floor exercises for men', 'org' => 'North Bristol NHS Trust', 'country' => 'UK', 'url' => 'https://nbt.nhs.uk/our-services/a-z-services/physiotherapy/physiotherapy-patient-information/pelvic-floor-exercises-men', 'tags' => 'slow fast holds relax release breathing find muscle'],
        ['title' => 'Pelvic floor exercises (in men)', 'org' => 'British Association of Urological Surgeons', 'country' => 'UK', 'url' => 'https://baus.org.uk/patients/information_leaflets/32/pelvic_floor_exercises_in_men', 'tags' => 'pelvic floor men exercises bladder dribble'],
        ['title' => 'Pelvic floor exercises in men: frequently asked questions', 'org' => 'Cambridge University Hospitals NHS', 'country' => 'UK', 'url' => 'https://www.cuh.nhs.uk/patient-information/pelvic-floor-exercises-in-men-frequently-asked-questions/', 'tags' => 'questions faq how often how long surgery'],
        ['title' => 'Pelvic Floor Exercises: Kegels (Male)', 'org' => 'University Health Network, Toronto', 'country' => 'CA', 'url' => 'https://www.uhn.ca/PatientsFamilies/Health_Information/Health_Topics/Documents/Pelvic_Exercises_Kegel.pdf', 'tags' => 'kegel male find muscle how to surgery'],
        ['title' => 'Pelvic floor exercises for men', 'org' => 'Continence Health Australia', 'country' => 'AU', 'url' => 'https://www.continence.org.au/living-with-incontinence/pelvic-floor-exercises/pelvic-floor-exercises-for-men/', 'tags' => 'results weeks relax tight hold strength confidence'],
        ['title' => 'Pelvic floor muscle training for men', 'org' => 'Australian Government Department of Health', 'country' => 'AU', 'url' => 'https://www.health.gov.au/resources/publications/pelvic-floor-muscle-training-for-men', 'tags' => 'breath breathing squeeze lift lifting gym brace three months'],
        ['title' => 'Pelvic Floor Training for Men', 'org' => 'Continence NZ', 'country' => 'NZ', 'url' => 'https://www.continence.org.nz/pages/Pelvic-Floor-Training-for-Men/42/', 'tags' => 'training programme holds fast contractions fatigue progress'],
    ],

    /* v57: duplicates the writer retires, and where each one now points (built from src/redirects.js) */
    'redirects' => (is_file(__DIR__ . '/guides-redirects.php') ? require __DIR__ . '/guides-redirects.php' : ['retire' => [], 'moved' => []]),

    /* ---------- Starter categories, seeded once ---------- */
    'categories' => [
        ['Kegel Basics',           'kegel-basics',           'What the pelvic floor is, how kegels work and how to get started.'],
        ['Technique & Mistakes',   'technique-and-mistakes', 'Doing kegels properly: finding the right muscle, breathing, and the mistakes to avoid.'],
        ['Exercises & Positions',  'exercises-and-positions','Kegel exercises and positions to train in, from lying down to walking.'],
        ['Progress & Results',     'progress-and-results',   'How long training takes, how to track progress and how to stay consistent.'],
        ['Lifestyle & Confidence', 'lifestyle-and-confidence','Fitting pelvic floor training into everyday life, with more control and confidence.'],
    ],

    /* ---------- Defaults the Settings screen starts from ---------- */
    'country'        => 'UK',
    'word_min'       => 1500,
    'word_max'       => 3000,
    'default_status' => 'draft',
    'authority_mode' => '1',   /* health topic: cite NHS-type sources, standalone paragraphs for AI answers */
    'references_box' => true,
    'pexels_fallback_query' => 'man exercising at home',
    'title_sep' => ' | ',   /* Kegzo pages never use em dashes */
    'indexnow_key' => '60ccb4a970104b1b83b9eb9cc6826746',   /* same key as tools/build.js; file is in the site root */

    'homepage_anchor'  => '28-day kegel training plan for men',
    'default_audience' => 'Men of all ages, worldwide (UK, US, Africa), reading on a phone, wanting simple practical advice',

    'house_rules' => "Kegzo is a fitness training game, not a medical service. Never diagnose, treat or promise to cure anything. Say 'can help' or 'may improve', never promise results.\n"
        . "Never use the word 'free' about Kegzo (it may become paid later). Never mention erections, erectile dysfunction or sexual performance by name. 'More stamina and confidence where it counts' is the furthest you go.\n"
        . "No medical terms or clinical advice. For pain, symptoms or after surgery, tell the reader to speak to a GP or a pelvic floor physiotherapist.\n"
        . "Keep it plain, friendly and practical, like a good coach talking to a mate. Short paragraphs, no jargon.\n"
        . "Where it fits, point readers to the 28-day plan and the talking coach in the Kegzo app.",

    /* ---------- v60: Rank Math media + references (BCO v1.7.16) ----------
       topic_videos: the first match adds that exercise clip to the article
       (after the first section). Clips are the site's own 6-second loops. */
    'refs_min'            => 6,
    'mid_image_min_words' => 1500,
    'utility_pages'       => ['how-we-write'],
    'topic_videos' => [
        ['match' => '\\b(reverse|release|relax|tight|let go|breath)', 'src' => '/assets/video/breath.mp4', 'caption' => 'Release breathing: let the pelvic floor soften on the in-breath.', 'link' => '/exercises/reverse-kegel.html'],
        ['match' => '\\b(bridge|glute)', 'src' => '/assets/video/gbridge.mp4', 'caption' => 'Bridge kegel: lift the hips, then add the squeeze at the top.', 'link' => '/exercises/bridge-kegel.html'],
        ['match' => "child'?s pose", 'src' => '/assets/video/child.mp4', 'caption' => "Child's pose release: breathe into the base of the pelvis.", 'link' => '/exercises/childs-pose-release.html'],
        ['match' => '\\bdeep squat', 'src' => '/assets/video/dsquat.mp4', 'caption' => 'Deep squat release: open the hips and breathe slowly.', 'link' => '/exercises/deep-squat-release.html'],
        ['match' => '\\bhappy baby', 'src' => '/assets/video/hbaby.mp4', 'caption' => 'Happy baby release: knees wide, breathe low.', 'link' => '/exercises/happy-baby-release.html'],
        ['match' => '\\b(squat|sumo|goblet|cossack)', 'src' => '/assets/video/squat.mp4', 'caption' => 'Squat kegel: squeeze as you rise, relax as you lower.', 'link' => '/exercises/squat-kegel.html'],
        ['match' => '\\blunge', 'src' => '/assets/video/lunge.mp4', 'caption' => 'Lunge kegel: hold a gentle squeeze through the movement.', 'link' => '/exercises/lunge-kegel.html'],
        ['match' => '\\b(plank|core)\\b', 'src' => '/assets/video/fours.mp4', 'caption' => 'Plank lift kegel: core and pelvic floor working together.', 'link' => '/exercises/plank-lift-kegel.html'],
        ['match' => '\\b(deadlift|lifting|lift|lifts|carry|gym|weights?|powerlift)', 'src' => '/assets/video/boxlift.mp4', 'caption' => 'Lift kegel: brace the pelvic floor before you lift.', 'link' => '/exercises/lift-kegel.html'],
        ['match' => '\\b(cough|sneez|knack|bladder|leak|dribbl|urge\\b|urgency)', 'src' => '/assets/video/cough.mp4', 'caption' => 'The Knack: squeeze just before a cough or sneeze.', 'link' => '/exercises/the-knack.html'],
        ['match' => '\\b(walk|running|runner|run\\b|hik|jog)', 'src' => '/assets/video/walking.mp4', 'caption' => 'Walking holds: a gentle squeeze for ten steps, then relax.', 'link' => '/exercises/walking-holds.html'],
        ['match' => '\\b(sit\\b|sitting|seated|cycl|bike|saddle|desk|office|driv|car\\b|commut|chair|workday|at work)', 'src' => '/assets/video/seated.mp4', 'caption' => 'Seated kegels: sit tall and lift in stages.', 'link' => '/exercises/the-elevator.html'],
        ['match' => '\\b(stand|standing)\\b', 'src' => '/assets/video/standing.mp4', 'caption' => 'Standing kegels: tall posture, slow squeezes.', 'link' => '/exercises/wave-squeezes.html'],
        ['match' => '\\b(tilt|posture|back)\\b', 'src' => '/assets/video/tilt.mp4', 'caption' => 'Pelvic tilt kegel: small tilt, gentle squeeze.', 'link' => '/exercises/pelvic-tilt-kegel.html'],
        ['match' => '\\b(sleep|bed|bedtime|night|side-lying|side lying)\\b', 'src' => '/assets/video/side.mp4', 'caption' => 'Side-lying release: an easy position before sleep.', 'link' => '/exercises/side-lying-release.html'],
        ['match' => '\\b(kegel|pelvic|floor)', 'src' => '/assets/video/lying.mp4', 'caption' => 'The starting position: lying down, knees bent, slow squeezes.', 'link' => '/exercises/find-and-lift.html'],
    ],

    /* ---------- Content updates (v59, from Search Console 28 Nov 2026) ----------
       Added once by Dashboard > SEO tidy-up. Titles are never changed. */
    'content_patches' => [
        'reverse-kegels-men' => [
            'answer' => 'A reverse kegel is the opposite of a kegel: as you breathe in, you let the pelvic floor gently soften and drop instead of squeezing it. Do 5 to 10 slow release breaths after every set of kegels, lying down or seated, without pushing or straining.',
            'links'  => [['/exercises/reverse-kegel.html', 'Reverse kegel exercise: step by step'], ['/guides/kegels-vs-reverse/', 'Kegels vs reverse kegels']],
        ],
        'kegels-vs-reverse' => [
            'answer' => 'Kegels squeeze and lift the pelvic floor to build strength; reverse kegels let it soften and drop on the in-breath to build relaxation and control. You need both: a few reverse kegels after each set of kegels is a simple way to train in both directions.',
            'links'  => [['/exercises/reverse-kegel.html', 'How to do a reverse kegel'], ['/guides/reverse-kegels-men/', 'Reverse kegels for men: full guide']],
        ],
        'how-long-does-it-take-kegels' => [
            'answer' => 'Many men start to notice better control after 3 to 6 weeks of daily kegels, and bigger changes usually build over around 3 months. Doing a short session every day matters more than doing long sessions now and then.',
            'links'  => [['/app.html', 'Start the 28-day plan'], ['/guides/kegels-results-after-6-weeks/', 'Kegels results after 6 weeks']],
        ],
        'kegels-while-driving-safe-tips' => [
            'answer' => 'Yes, you can do gentle kegels while driving, but only when it is safe: at a red light or in slow traffic, never while concentrating on a junction or overtaking. Keep the squeeze light, breathe normally and keep your eyes on the road.',
            'links'  => [['/exercises/endurance-hold.html', 'Endurance hold: the best kegel for the car'], ['/exercises/quick-flicks.html', 'Quick flicks']],
        ],
        'quick-flicks-vs-long-holds-kegels' => [
            'answer' => 'Neither wins on its own. Quick flicks train fast reactions for coughs, lifts and sudden moments; long holds train stamina for walking, standing and long days. A good routine uses both, with long holds first and quick flicks after.',
            'links'  => [['/exercises/quick-flicks.html', 'Quick flicks: how to do them'], ['/exercises/endurance-hold.html', 'Endurance hold: how to do it']],
        ],
    ],

    /* ---------- Internal linking ---------- */
    'internal_links' => 'scan',
    'always_link'    => [
        ['url' => '/app.html',       'title' => 'Start the 28-day kegel plan'],
        ['url' => '/exercises/',     'title' => 'All kegel exercises'],
        ['url' => '/guides/kegel-exercises-for-men.html', 'title' => 'Kegel exercises for men: the complete guide'],
    ],
];
