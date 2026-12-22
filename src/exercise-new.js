/* v66: page content for the 19 bonus moves that have their own videos.
   who / breathe / progress / mistakes use the same layout as exercise-extra.js.
   guides: [url, anchor] links to related guides already on the site.
   House rules: general fitness information only, no medical terms, no promises. */
const CORNER=['/guides/kegel-exercises-for-men.html','Kegel exercises for men: the complete guide'];
const NEW = {
exhalek: {
 who: 'Exhale and Lift Kegel suits every man, and it is especially useful if you tend to hold your breath when you squeeze. It is a calm way to start a session.',
 breathe: 'Breathe in through your nose for about four seconds and let everything soften. Breathe out slowly through your mouth for about four seconds while you gently lift.',
 progress: 'Make the out-breath a little longer and the lift a little firmer. Once it feels natural, try the same timing sitting and then standing.',
 mistakes: [['Lifting on the in-breath.','Swap it round: breathe in to let go, breathe out to lift.'],['Squeezing too hard.','Half effort is plenty. Smooth beats strong here.']],
 guides: [['/guides/breathing-core-strength/','Breathing for core strength'],['/guides/box-breathing-technique-calm-focus/','Box breathing technique'],CORNER]
},
pillowk: {
 who: 'Pillow Squeeze Kegel suits men who find it hard to feel the pelvic floor on its own. The cushion gives you something to press against, which helps the lift click.',
 breathe: 'Breathe in to get ready. Breathe out as you squeeze the cushion and lift, then keep breathing gently through the hold.',
 progress: 'Use a lighter squeeze on the cushion each week, until the lift happens with almost no help from your knees. Then try it without the cushion.',
 mistakes: [['Squeezing the cushion as hard as possible.','A light press is enough. Let the pelvic floor do the main work.'],['Leaning back into the chair.','Sit near the front edge, tall, with your feet flat.']],
 guides: [['/guides/how-find-pelvic-floor-muscles-men/','How to find your pelvic floor muscles'],CORNER]
},
hipflexk: {
 who: 'Hip Flexor Stretch Kegel suits men who sit for long periods, drive a lot or feel tight across the front of the hips. It works well after a strength session.',
 breathe: 'Breathe in slowly for about four seconds and let the pelvic floor soften. Breathe out for about five seconds and let your hips settle a little further into the stretch.',
 progress: 'Stay for a few more breaths on each side, or raise the arm on the kneeling side overhead for a slightly bigger stretch.',
 mistakes: [['Arching the lower back to go deeper.','Tuck your tailbone slightly and keep the stretch small.'],['Squeezing during the stretch.','This one is a release. Keep everything soft.']],
 guides: [['/guides/hip-flexor-stretches/','Hip flexor stretches for men who sit a lot'],['/guides/hip-mobility-pelvic-floor-how-improve/','Hip mobility and your pelvic floor'],CORNER]
},
deadbugk: {
 who: 'Dead Bug Kegel suits men who are comfortable with the lying-down kegels and want to train the pelvic floor and deep core together.',
 breathe: 'Breathe in with your arms and legs in the start position. Breathe out as you squeeze and lower the opposite arm and leg, then breathe in as they come back.',
 progress: 'Lower the arm and leg further, slow the movement down, or hold for a second at the bottom of each reach.',
 mistakes: [['Letting the lower back lift off the floor.','Make the reach smaller until your back stays flat.'],['Moving both sides at once quickly.','One side at a time, slowly, with the lift held.']],
 guides: [['/guides/core-stability-exercises-balance-control/','Core stability exercises for men'],CORNER]
},
birddogk: {
 who: 'Bird Dog Kegel suits men who want to add balance and core control to their kegel training. It is a step up from the floor exercises.',
 breathe: 'Breathe in on all fours. Breathe out as you squeeze and reach, keep breathing through the hold, and breathe in as you return.',
 progress: 'Hold the reach for longer, or draw the elbow and knee in under your body before each reach.',
 mistakes: [['Twisting the hips as the leg lifts.','Keep both hips facing the floor. Lift the leg lower if you need to.'],['Letting the back sag.','Keep your back flat, as if balancing a cup on it.']],
 guides: [['/guides/core-stability-exercises-balance-control/','Core stability exercises for men'],['/guides/do-kegels-help-balance-research-says/','Do kegels help balance?'],CORNER]
},
heelslidek: {
 who: 'Heel Slide Kegel suits beginners and anyone who wants a gentle moving exercise on a low-energy day.',
 breathe: 'Breathe in to get ready. Breathe out as you squeeze and slide the heel out, and keep breathing as you slide it back.',
 progress: 'Slide more slowly, or hold the leg straight for a moment before sliding it back.',
 mistakes: [['Letting the hips rock.','Keep your hips still and only move the leg.'],['Losing the squeeze as the leg straightens.','Slide less far until the lift stays on.']],
 guides: [['/guides/heel-slide-pelvic-floor-exercise-guide/','Heel slide pelvic floor exercise guide'],CORNER]
},
clamk: {
 who: 'Clamshell Kegel suits men who want stronger, steadier hips as well as a stronger pelvic floor. It is a good choice if standing exercises make your hips wobble.',
 breathe: 'Breathe in with your knees together. Breathe out as you squeeze and open the top knee, and breathe in as you close it.',
 progress: 'Hold the open position for longer, or do more openings on each side.',
 mistakes: [['Rolling the hips back as the knee opens.','Keep your hips stacked. Open less far.'],['Letting the feet come apart.','Keep your heels touching the whole time.']],
 guides: [['/guides/glute-activation-exercises-9-moves/','Glute activation exercises'],CORNER]
},
bmarchk: {
 who: 'Bridge March Kegel suits men who find Bridge + kegel easy and want a harder version that adds single-leg control.',
 breathe: 'Breathe out as you lift into the bridge and squeeze. Keep breathing steadily as you march, then breathe out as you lower.',
 progress: 'March for longer, or pause for a second with each foot lifted.',
 mistakes: [['Hips dropping on one side.','Lift the foot less high and press harder through the standing heel.'],['Holding the breath while marching.','Keep a steady, easy breath throughout.']],
 guides: [['/guides/glute-bridge-march-kegel-core-pelvic/','Glute bridge march kegel'],['/exercises/bridge-kegel.html','Bridge + kegel'],CORNER]
},
wallsitk: {
 who: 'Wall Sit Kegel suits men who want to build stamina in the pelvic floor and have no knee pain when bending.',
 breathe: 'Breathe normally throughout. If you notice yourself holding your breath, ease the squeeze a little.',
 progress: 'Hold the wall sit and the squeeze for a few seconds longer each week, rather than going lower.',
 mistakes: [['Sliding too low.','Stay higher up the wall. Comfort matters more than depth.'],['Squeezing at full strength.','Use about two-thirds strength so you can hold it.']],
 guides: [['/guides/pelvic-floor-endurance-men-exercises/','Pelvic floor endurance for men'],['/guides/kegels-leg-day/','Kegels on leg day'],['/exercises/endurance-hold.html','Endurance hold'],CORNER]
},
fig4k: {
 who: 'Figure 4 Stretch Kegel suits men who feel tight in the buttocks or hips, or who want a calm release after strength work.',
 breathe: 'Breathe in slowly for about four seconds and let the pelvic floor soften and drop. Breathe out for about five seconds and let the stretch ease.',
 progress: 'Stay for a few more breaths on each side, or draw the legs in a little closer.',
 mistakes: [['Pulling hard to go deeper.','A gentle stretch is enough. Ease off if you tense.'],['Lifting the head and shoulders.','Keep your head down. Use a towel round your leg if you cannot reach.']],
 guides: [['/guides/figure-four-stretch-pelvic-floor-relief/','Figure four stretch guide'],['/guides/tight-pelvic-floor-exercises-men-relax/','Exercises for a tight pelvic floor'],CORNER]
},
butterflyk: {
 who: 'Butterfly Stretch Kegel suits men with tight inner thighs or hips, and anyone who wants a seated release at the end of a session.',
 breathe: 'Breathe in slowly and let the pelvic floor widen. Breathe out and let your knees sink a little lower on their own.',
 progress: 'Bring your feet a little closer to your body, or stay for more breaths.',
 mistakes: [['Pushing the knees down.','Let gravity do it. Never force them.'],['Slumping the back.','Sit on a folded towel so you can sit tall.']],
 guides: [['/guides/butterfly-stretch-pelvic-floor-guide/','Butterfly stretch pelvic floor guide'],['/guides/bedtime-stretching-routine/','A bedtime stretching routine'],CORNER]
},
catcowk: {
 who: 'Cat-Cow Kegel suits every man. It is a good warm-up, and a helpful way to learn the rhythm of lifting and letting go.',
 breathe: 'Breathe out as you round up and lift. Breathe in as you arch gently and let go. Let the breath set the pace.',
 progress: 'Slow the movement down, or hold the rounded position for a moment with the lift on.',
 mistakes: [['Forcing a deep arch.','Keep the arch soft and comfortable.'],['Moving faster than your breath.','Match each movement to one full breath.']],
 guides: [['/guides/cat-cow-pelvic-floor-breath-mobility/','Cat cow pelvic floor guide'],CORNER]
},
legswallk: {
 who: 'Legs Up the Wall Kegel suits every man as a cool-down. It is especially useful at the end of the day or after a long time standing.',
 breathe: 'Breathe in slowly for about four seconds and let the pelvic floor soften. Breathe out slowly for about six seconds and let your body go heavy.',
 progress: 'Stay a little longer, up to a few minutes, breathing slowly.',
 mistakes: [['Forcing the legs straight.','A small bend in the knees is fine.'],['Holding tension in the shoulders.','Let your arms rest wide and your shoulders drop.']],
 guides: [['/guides/evening-pelvic-floor-routine-bed/','An evening pelvic floor routine'],['/guides/pelvic-floor-relaxation-exercises-men/','Pelvic floor relaxation exercises for men'],['/exercises/belly-breath-release.html','Belly breath release'],CORNER]
},
carryk: {
 who: "Farmer's Carry Kegel suits men who are comfortable with the standing and walking exercises and want to use the pelvic floor in everyday jobs.",
 breathe: 'Breathe normally as you walk. If you catch yourself holding your breath, ease the squeeze a little.',
 progress: 'Walk a little further each time. Keep the weights light: the aim is a steady lift, not a heavy carry.',
 mistakes: [['Carrying something heavy.','Keep it light. This trains the habit, not your grip.'],['Leaning to one side.','Use the same weight in each hand and stand tall.']],
 guides: [['/guides/farmer-carry-pelvic-floor-core-strength/','Farmer carry and your pelvic floor'],['/exercises/walking-holds.html','Walking holds'],CORNER]
},
stairk: {
 who: 'Stair Climb Kegel suits men who already find Walking holds easy and want to practise during the day.',
 breathe: 'Breathe normally as you climb. A gentle lift on each step should not make you hold your breath.',
 progress: 'Climb an extra flight, or slow down so each step lasts a little longer.',
 mistakes: [['Rushing up the stairs.','Climb at an easy, steady pace.'],['Squeezing on the way down.','Walk down normally and relaxed.']],
 guides: [['/guides/kegels-vs-walking-benefits/','Kegels and walking'],['/guides/kegels-leg-day/','Kegels on leg day'],['/exercises/walking-holds.html','Walking holds'],CORNER]
},
stepupk: {
 who: 'Step-Up Kegel suits men who are comfortable with Stand-up kegel and want a slightly harder standing move.',
 breathe: 'Breathe in at the bottom. Breathe out as you squeeze and step up, and keep breathing as you step back down.',
 progress: 'Step up more slowly, or pause for longer at the top.',
 mistakes: [['Using a high step.','The bottom stair is plenty.'],['Letting the squeeze go at the top.','Keep it on until both feet are back down.']],
 guides: [['/guides/step-up-kegel-exercises-progress/','Step up kegel exercises'],['/exercises/stand-up-kegel.html','Stand-up kegel'],CORNER]
},
onelegk: {
 who: 'Single-Leg Balance Kegel suits men who want to add balance to their training. Keep a wall or chair close by.',
 breathe: 'Breathe normally throughout the balance. If you hold your breath to stay still, lower the foot and reset.',
 progress: 'Balance for longer, or touch the wall less. Only close your eyes once it feels very easy.',
 mistakes: [['Locking the standing knee.','Keep a soft bend in the knee.'],['Lifting the foot high.','A few centimetres off the floor is enough.']],
 guides: [['/guides/do-kegels-help-balance-research-says/','Do kegels help balance?'],['/guides/standing-core-exercises-strength-balance/','Standing core exercises'],CORNER]
},
reachk: {
 who: 'Overhead Reach Kegel suits every man, and it is a good choice if you spend a lot of time hunched over a desk or phone.',
 breathe: 'Breathe in as you get ready. Breathe out as you squeeze and reach up, and keep breathing gently at the top.',
 progress: 'Hold the reach for longer, or rise onto your toes at the top.',
 mistakes: [['Arching the lower back.','Keep your ribs down as your arms go up.'],['Shrugging the shoulders.','Let your shoulders stay low and wide.']],
 guides: [['/guides/kegels-arms-overhead/','Kegels with arms overhead'],['/guides/posture-exercises-men-7-moves/','Posture exercises for men'],CORNER]
},
heelraisek: {
 who: 'Heel Raise Kegel suits every man. It is easy to fit into the day while you stand and wait.',
 breathe: 'Breathe out as you squeeze and rise. Breathe in as you lower your heels.',
 progress: 'Hold at the top for longer, or lower your heels more slowly.',
 mistakes: [['Bouncing.','Rise and lower slowly and smoothly.'],['Rolling onto the outside of the feet.','Keep your weight over your big toes.']],
 guides: [['/guides/calf-raise-kegel-how-do-it/','Calf raise kegel'],CORNER]
}
};

/* v66 (depth pass): extra sections so each page stands on its own.
   works:   why the move helps, in plain words (no medical claims)
   routine: how to fit it into a week
   src:     indexes into SOURCES (trusted health organisations, mixed countries)
   rel:     related exercises (ids) shown at the end of the page */
const SOURCES=[
 ['Kegel exercises for men: Understand the benefits','Mayo Clinic','US','https://www.mayoclinic.org/healthy-lifestyle/mens-health/in-depth/art-20045074'],
 ['Kegel Exercises for Men','Cleveland Clinic','US','https://my.clevelandclinic.org/health/articles/22211-kegel-exercises-for-men'],
 ['Kegel exercises: self-care','MedlinePlus, US National Library of Medicine','US','https://medlineplus.gov/ency/patientinstructions/000141.htm'],
 ['Pelvic floor exercises for men','North Bristol NHS Trust','UK','https://nbt.nhs.uk/our-services/a-z-services/physiotherapy/physiotherapy-patient-information/pelvic-floor-exercises-men'],
 ['Pelvic floor exercises (in men)','British Association of Urological Surgeons','UK','https://baus.org.uk/patients/information_leaflets/32/pelvic_floor_exercises_in_men'],
 ['Pelvic floor exercises in men: frequently asked questions','Cambridge University Hospitals NHS','UK','https://www.cuh.nhs.uk/patient-information/pelvic-floor-exercises-in-men-frequently-asked-questions/'],
 ['Pelvic Floor Exercises: Kegels (Male)','University Health Network, Toronto','Canada','https://www.uhn.ca/PatientsFamilies/Health_Information/Health_Topics/Documents/Pelvic_Exercises_Kegel.pdf'],
 ['Pelvic floor exercises for men','Continence Health Australia','Australia','https://www.continence.org.au/living-with-incontinence/pelvic-floor-exercises/pelvic-floor-exercises-for-men/'],
 ['Pelvic floor muscle training for men','Australian Government Department of Health','Australia','https://www.health.gov.au/resources/publications/pelvic-floor-muscle-training-for-men']
];
const MORE = {
exhalek:{src:[3,0,7],rel:['breathk','drop','catcowk','legswallk'],
 works:'<p>Your pelvic floor and your diaphragm move together. As you breathe in, the diaphragm drops and the pelvic floor naturally eases down. As you breathe out, both rise. Lifting on the out-breath simply goes with that natural movement instead of fighting it.</p><p>Many men hold their breath when they squeeze, which makes the belly push down while the pelvic floor tries to lift. Pairing each kegel with a slow out-breath removes that tug of war, so the squeeze feels cleaner and easier to repeat.</p>',
 routine:'<p>Use six slow breaths as a warm-up before any session, or on its own at bedtime. It appears on day 10 of the 28-day programme, and you can add it to any day you like. Once the timing feels natural, use the same "breathe out and lift" pattern in every other exercise.</p>'},
pillowk:{src:[4,1,8],rel:['openk','find','power','clamk'],
 works:'<p>Pressing your knees into a cushion gently switches on the inner thigh muscles that sit around the pelvis. For many men that small extra effort makes the pelvic floor easier to notice, so the lift "clicks" when it is hard to feel on its own.</p><p>The aim is not to build stronger thighs. The cushion is a helper. Over time you use less and less squeeze on the cushion until the pelvic floor lifts without it, which is when Open knee kegel becomes the natural next step.</p>',
 routine:'<p>Do six holds sitting on a sturdy chair, once a day. It replaces the repeated seated move on day 12 of the 28-day programme. It is easy to do at a desk: keep a small cushion or rolled jumper nearby and do a set during a break.</p>'},
hipflexk:{src:[5,8,0],rel:['childk','dsquatk','fig4k','butterflyk'],
 works:'<p>Long hours of sitting keep the hip flexors, the muscles across the front of the hips, in a shortened position. When they stay tight, the pelvis can sit tipped forward and the muscles around it hold on to tension.</p><p>A gentle stretch combined with slow breathing gives the whole area a chance to let go. A pelvic floor that can fully relax between squeezes tends to squeeze more cleanly, which is why release work sits alongside strength work in Kegzo.</p>',
 routine:'<p>Take five slow breaths on each side after a session, or after a long drive or a day at a desk. It replaces the repeated squat on day 19 of the 28-day programme. It pairs well with Figure 4 Stretch Kegel and Butterfly Stretch Kegel as a short release routine.</p>'},
deadbugk:{src:[1,6,3],rel:['birddogk','heelslidek','plankk','bridgek'],
 works:'<p>The dead bug is a well known exercise for the deep belly muscles. Your arm and leg move away from your body while your lower back stays still, which asks the deep core to hold steady.</p><p>The pelvic floor forms the base of that deep core. Holding a kegel while the limbs move trains the two to switch on together, the same teamwork they need when you lift, carry or twist during the day.</p>',
 routine:'<p>Do six slow reaches, alternating sides, two or three times a week. Add it after your daily session once the lying-down kegels feel easy. If your back lifts, use Heel Slide Kegel instead until it feels steadier.</p>'},
birddogk:{src:[1,7,4],rel:['deadbugk','catcowk','plankk','kneek'],
 works:'<p>Reaching an arm and the opposite leg from all fours makes your body work to stay level and steady. Small muscles around the hips, back and core all join in to stop you tipping.</p><p>Keeping a kegel on through the reach adds the pelvic floor to that team. It learns to stay switched on while your body balances, which is closer to real life than squeezing while completely still.</p>',
 routine:'<p>Do six reaches, alternating sides, two or three times a week. Warm up with Cat-Cow Kegel first, since both start on all fours. Once it feels easy, hold each reach a little longer.</p>'},
heelslidek:{src:[2,5,7],rel:['deadbugk','tiltk','bridgek','exhalek'],
 works:'<p>Most kegels start completely still. Daily life is not still, so the next step is keeping the squeeze on while something moves. A slow heel slide is the gentlest way to start: only one leg moves, and you are lying fully supported.</p><p>Because it asks so little of the rest of your body, it is a calm option for tired days, and a good bridge between the basic holds and harder moving moves such as Dead Bug Kegel.</p>',
 routine:'<p>Do six slides, alternating legs, on any day you want a gentle session. It suits the first weeks of training. Move on to Dead Bug Kegel once you can keep the lift on for every slide.</p>'},
clamk:{src:[0,4,8],rel:['sidek','bmarchk','squatk','onelegk'],
 works:'<p>The clamshell works the muscles at the side of the hip that keep your pelvis level when you stand, walk and climb. When these are weak, the hips tend to drop or wobble, and everything around the pelvis works harder.</p><p>Holding a kegel as the knee opens trains the pelvic floor alongside those hip muscles, so they learn to work together as a steady base.</p>',
 routine:'<p>Do eight openings on each side two or three times a week. It fits well before standing exercises such as Squat kegel or Single-Leg Balance Kegel, as a way to wake up the hips first.</p>'},
bmarchk:{src:[1,3,6],rel:['bridgek','clamk','deadbugk','plankk'],
 works:'<p>In a normal bridge both feet share the work. Lifting one foot puts all of it on one side, so the hip and buttock muscles of the standing leg must hold the pelvis level.</p><p>Keeping the kegel on while you march trains the pelvic floor to hold steady while the load shifts from side to side, a step up in both strength and control.</p>',
 routine:'<p>Do five bridges with a slow march, two or three times a week, once Bridge + kegel feels easy. Rest well between bridges and keep the march slow. Start with two lifts on each side and lower down before your hips dip. As it gets easier, add a short pause with each foot lifted. Finish with a slow lower and a full release, and rest for a few breaths before the next bridge.</p>'},
wallsitk:{src:[0,2,8],rel:['endure','squatk','stsk','power'],
 works:'<p>Your pelvic floor needs stamina as well as strength: the ability to keep working for a long time at a moderate level. A wall sit keeps your legs busy while you hold a steady squeeze for many seconds.</p><p>Holding at about two-thirds strength, while breathing easily, trains that staying power without the strain of a maximum squeeze.</p>',
 routine:'<p>Do four wall sits with a long, gentle hold, two or three times a week. Pair it with Endurance hold on the same day. Add a few seconds to the hold each week rather than going lower down the wall. Rest for at least as long as you held before the next one. If your knees feel any strain, stand a little higher up the wall, because depth is never the goal.</p>'},
fig4k:{src:[5,7,1],rel:['hipflexk','hbabyk','butterflyk','legswallk'],
 works:'<p>The deep muscles of the buttock and hip sit very close to the pelvic floor. When they hold tension, the whole area can feel tight, and it becomes harder to let the pelvic floor fully relax.</p><p>The figure 4 stretch gently eases those muscles while you breathe slowly. That release makes your next squeezes cleaner, because a muscle that can let go has more room to lift.</p>',
 routine:'<p>Take five slow breaths on each side at the end of a session, or before bed. Combine it with Hip Flexor Stretch Kegel and Butterfly Stretch Kegel for a five-minute release routine.</p>'},
butterflyk:{src:[3,8,0],rel:['hipflexk','fig4k','dsquatk','breathk'],
 works:'<p>The butterfly position opens the hips and stretches the inner thighs. With the knees out wide, the pelvic floor has room to widen and soften as you breathe in.</p><p>That widening is the release half of pelvic floor training. Practising it regularly helps the muscle return fully to rest after each squeeze, which keeps your training balanced.</p>',
 routine:'<p>Take six slow breaths at the end of a session or while watching TV. It is a good partner to Belly breath release and Figure 4 Stretch Kegel on rest days. On days when you train, use it straight after your strength exercises so the pelvic floor returns fully to rest. On rest days, a couple of minutes in the evening is plenty. Over a few weeks you may notice your knees drop a little lower without any pushing.</p>'},
catcowk:{src:[2,4,7],rel:['birddogk','exhalek','childk','kneek'],
 works:'<p>Cat-cow moves your spine through a gentle round and arch in time with your breath. Rounding as you breathe out goes naturally with a lift of the pelvic floor, and arching as you breathe in goes naturally with letting it go.</p><p>Doing both in one smooth rhythm trains the squeeze and the release together, and loosens a stiff back at the same time.</p>',
 routine:'<p>Do eight slow breaths as a warm-up before any session on all fours, such as Bird Dog Kegel, or on its own in the morning. Keep it slow and let the breath set the pace.</p>'},
legswallk:{src:[6,8,3],rel:['breathk','sidek','fig4k','exhalek'],
 works:'<p>Resting with your legs up a wall lets your hips and lower back fully relax, and slow breathing calms the whole body. With nothing to hold up, the pelvic floor can soften completely.</p><p>Ending a session this way helps the muscle return to rest after the work, the same way you would cool down after any other training.</p>',
 routine:'<p>Use it as a cool-down for six slow breaths, or a few minutes before bed. It suits any day, including rest days. If you train in the evening, finish with this and then go straight to bed. Keep your breathing slow and let your shoulders, jaw and hips go heavy. There is nothing to squeeze here: the aim is simply to let everything rest.</p>'},
carryk:{src:[0,7,5],rel:['walk','stairk','liftk','onelegk'],
 works:'<p>Carrying shopping, bags or tools is one of the most common efforts of the day. The weight in your hands raises the effort on your middle with every step.</p><p>Holding a steady kegel while you carry something light teaches the pelvic floor to support you during that effort, so the habit carries over into real life.</p>',
 routine:'<p>Do four short carries of 10 to 20 steps, two or three times a week, or simply practise every time you carry shopping. Keep the weight light. It follows on naturally from Walking holds. A simple way to practise is to carry your shopping from the car to the kitchen with the squeeze on, then put the bags down and let go fully. Keep the weight light and the steps slow, and stop if you notice yourself holding your breath.</p>'},
stairk:{src:[1,8,4],rel:['stepupk','walk','carryk','heelraisek'],
 works:'<p>Each step up asks your legs to lift your body against gravity, a short burst of effort repeated over and over. A gentle extra lift on each step trains the pelvic floor to switch on at exactly those moments.</p><p>Because most people climb stairs every day, it turns ordinary movement into regular practice without adding time to your routine.</p>',
 routine:'<p>Practise on a flight or two of stairs once a day, at home or at work. Walk down relaxed. If you have no stairs, use Step-Up Kegel on a single low step. If you climb stairs at work, use the first flight of the day as your reminder. Keep the pace easy and your breathing relaxed, and give a gentle lift on each step up rather than one long, hard squeeze. On days without stairs, ten slow step-ups on the bottom stair do the same job.</p>'},
stepupk:{src:[3,0,6],rel:['stsk','stairk','squatk','lungek'],
 works:'<p>A step-up is like one stair in slow motion. Pushing up through one leg asks the hip and thigh muscles to work hard for a moment.</p><p>Keeping a kegel on from before you step until both feet are back down trains strength and timing together, so the pelvic floor learns to switch on before the effort and stay on through it.</p>',
 routine:'<p>Do six step-ups, leading with alternate feet, two or three times a week. It is the next step after Stand-up kegel, and a good partner to Squat kegel. Start with the bottom stair and hold the rail. Once six step-ups feel easy with the squeeze held all the way, slow the step down to three seconds, then try pausing at the top for a breath before stepping back down.</p>'},
onelegk:{src:[2,5,7],rel:['clamk','heelraisek','walk','squatk'],
 works:'<p>Standing on one leg makes the muscles of your hips and core constantly adjust to keep you upright. Those small corrections happen all day when you walk, turn and climb.</p><p>Holding a kegel while you balance trains the pelvic floor to stay steady during those adjustments, instead of letting go the moment your body wobbles.</p>',
 routine:'<p>Do six balances on each leg, a few times a week. Keep a wall or chair within reach. Warm up the hips first with Clamshell Kegel. A good time to practise is while brushing your teeth: balance on one leg for one side of your mouth and switch for the other. Keep a hand near the basin, keep the squeeze gentle and steady, and breathe normally.</p>'},
reachk:{src:[1,4,8],rel:['heelraisek','kneelk','stsk','catcowk'],
 works:'<p>Reaching tall lengthens your whole body and lifts your ribs away from your hips. Holding a kegel at the top trains the pelvic floor to work while your posture changes.</p><p>It is a useful counter to long hours hunched over a desk or phone, and it reminds you to stand tall with the pelvic floor gently engaged.</p>',
 routine:'<p>Do six reaches whenever you stand up from a desk, or as part of a standing session. Pair it with Heel Raise Kegel for a quick standing routine. Set a reminder to do a set each time you stand up from your desk, or pair it with your morning stretch. Keep the reach comfortable, and think of growing taller rather than reaching harder. Your shoulders stay low and your breathing stays easy throughout.</p>'},
heelraisek:{src:[0,3,8],rel:['onelegk','stairk','reachk','walk'],
 works:'<p>Rising onto your toes is a simple, repeatable movement. Matching the lift of your heels with a lift inside creates an easy rhythm to learn.</p><p>Because you can do it almost anywhere, it is one of the easiest ways to practise kegels while standing, which is where the pelvic floor has to work against gravity.</p>',
 routine:'<p>Do eight raises a few times a day, for example while the kettle boils or while you brush your teeth. Hold a worktop if your balance needs it. Two or three short sets spread through the day work better than one long set. Count the eight raises out loud the first few times, so you keep the rise, the pause and the slow lowering steady, and notice the lift inside matching each rise. On busy days, even one set while you wait for the kettle keeps the habit going.</p>'}
};
if (typeof module !== 'undefined') module.exports = { NEW, MORE, SOURCES };

/* v66 (Rank Math pass): focus keyword, meta description (140-155 chars, keyword first)
   and a short "In short" answer near the top that uses the focus keyword once. */
const SEO = {
exhalek:{fk:'Exhale and Lift Kegel',desc:'Exhale and Lift Kegel: a calm pelvic floor exercise for men. Breathe in to let go, breathe out to lift. Steps, video, tips and common mistakes.',
 answer:'<b>In short:</b> the Exhale and Lift Kegel pairs a gentle squeeze with a slow out-breath. Breathe in and let everything soften, then breathe out and draw the pelvic floor up and in. Six slow breaths take about a minute.'},
pillowk:{fk:'Pillow Squeeze Kegel',desc:'Pillow Squeeze Kegel: a seated pelvic floor exercise for men. Squeeze a cushion with your knees and lift at the same time. Video and simple steps.',
 answer:'<b>In short:</b> the Pillow Squeeze Kegel is done sitting on a chair with a cushion between your knees. Press the cushion lightly and lift the pelvic floor at the same moment, hold for three seconds, then let both go.'},
hipflexk:{fk:'Hip Flexor Kegel',desc:'Hip Flexor Kegel: a gentle stretch and pelvic floor exercise for men who sit a lot. Kneel, ease your hips forward and breathe slowly to let go.',
 answer:'<b>In short:</b> the Hip Flexor Kegel is a half-kneeling stretch with slow breathing. Ease your hips forward until you feel the front of the back hip stretch, then breathe slowly and let the pelvic floor soften. Five breaths each side.'},
deadbugk:{fk:'Dead Bug Kegel',desc:'Dead Bug Kegel: a deep core pelvic floor exercise for men. Hold a kegel while you lower the opposite arm and leg. Video, steps and tips to do it right.',
 answer:'<b>In short:</b> for the Dead Bug Kegel, lie on your back with arms up and knees bent at 90 degrees. Lift the pelvic floor, then slowly lower one arm and the opposite leg while your lower back stays on the floor.'},
birddogk:{fk:'Bird Dog Kegel',desc:'Bird Dog Kegel: a balance pelvic floor exercise for men. On all fours, hold a kegel and reach one arm and the opposite leg. Video, steps and tips.',
 answer:'<b>In short:</b> for the Bird Dog Kegel, start on all fours, lift the pelvic floor and reach one arm forward and the opposite leg back. Hold for two seconds, return, and switch sides. Six slow reaches are enough.'},
heelslidek:{fk:'Heel Slide Kegel',desc:'Heel Slide Kegel: an easy beginner pelvic floor exercise for men. Lie down, hold a kegel and slide one heel out and back. Watch the video and try it.',
 answer:'<b>In short:</b> the Heel Slide Kegel is a gentle moving kegel done lying on your back. Lift the pelvic floor, slowly slide one heel along the floor until the leg is nearly straight, slide it back, then let go.'},
clamk:{fk:'Clamshell Kegel',desc:'Clamshell Kegel: a side-lying pelvic floor exercise for men that also works the hips. Hold a kegel as your top knee opens. Video, steps and tips.',
 answer:'<b>In short:</b> for the Clamshell Kegel, lie on your side with knees bent and feet together. Lift the pelvic floor, open your top knee like a clamshell, hold for two seconds, then close slowly and let go.'},
bmarchk:{fk:'Bridge March Kegel',desc:'Bridge March Kegel: a hip lift pelvic floor exercise for men. Hold a bridge and a kegel, then lift one foot at a time. Video, steps and common mistakes.',
 answer:'<b>In short:</b> for the Bridge March Kegel, lift your hips into a bridge, add a kegel, then lift one foot a few centimetres, put it down and lift the other. Keep your hips level, then lower and let go.'},
wallsitk:{fk:'Wall Sit Kegel',desc:'Wall Sit Kegel: a long-hold pelvic floor exercise for men that builds stamina. Slide into a wall sit and hold a gentle squeeze. Video and simple steps.',
 answer:'<b>In short:</b> for the Wall Sit Kegel, slide down a wall into a comfortable wall sit and hold the pelvic floor at about two-thirds strength while you breathe. Hold for around eight seconds, stand up and rest.'},
fig4k:{fk:'Figure 4 Kegel',desc:'Figure 4 Kegel: a relaxing stretch and pelvic floor exercise for men. Cross one ankle over your knee and breathe slowly to let go. Video and steps.',
 answer:'<b>In short:</b> the Figure 4 Kegel is a lying stretch for the buttocks and hips. Cross one ankle over the opposite knee, gently draw your legs in and breathe slowly so the pelvic floor softens. Five breaths each side.'},
butterflyk:{fk:'Butterfly Kegel',desc:'Butterfly Kegel: an inner thigh stretch and pelvic floor exercise for men. Sit with your soles together and breathe slowly to let go. Video and steps.',
 answer:'<b>In short:</b> the Butterfly Kegel is a seated release. Sit tall with the soles of your feet together, let your knees drop gently, and take six slow breaths while the pelvic floor widens and softens.'},
catcowk:{fk:'Cat-Cow Kegel',desc:'Cat-Cow Kegel: a moving spine pelvic floor exercise for men. Lift as you round your back, let go as you arch. Follow the video for eight slow breaths.',
 answer:'<b>In short:</b> for the Cat-Cow Kegel, start on all fours. Breathe out, round your back and gently lift the pelvic floor, then breathe in, arch softly and let it go. Repeat for eight slow breaths.'},
legswallk:{fk:'Legs Up Wall Kegel',desc:'Legs Up Wall Kegel: a cool-down pelvic floor exercise for men. Rest your legs up a wall and breathe slowly so everything relaxes. Video and steps.',
 answer:'<b>In short:</b> the Legs Up Wall Kegel is a cool-down. Lie on your back with your legs resting up a wall, arms out wide, and take six slow breaths while the pelvic floor and hips fully relax.'},
carryk:{fk:"Farmer's Carry Kegel",desc:"Farmer's Carry Kegel: a loaded walk pelvic floor exercise for men. Hold light weights, keep a gentle kegel on and walk tall. Video, steps and tips.",
 answer:"<b>In short:</b> for the Farmer's Carry Kegel, hold a light weight in each hand, stand tall, lift the pelvic floor at about two-thirds strength and walk slowly for 10 to 20 steps. Then put the weights down and let go."},
stairk:{fk:'Stair Climb Kegel',desc:'Stair Climb Kegel: an everyday pelvic floor exercise for men. Give a gentle lift on each step as you climb the stairs. Video, steps and simple tips.',
 answer:'<b>In short:</b> for the Stair Climb Kegel, hold the rail, lift the pelvic floor and climb at an easy pace, adding a gentle extra lift on each step up. At the top, let go and walk back down relaxed.'},
stepupk:{fk:'Step-Up Kegel',desc:'Step-Up Kegel: a single step pelvic floor exercise for men. Hold a kegel as you step up onto a low step and back down. Video, steps and tips.',
 answer:'<b>In short:</b> for the Step-Up Kegel, stand in front of a low step, lift the pelvic floor, step up and stand tall, then step back down before you let go. Lead with a different foot each time.'},
onelegk:{fk:'Single-Leg Kegel',desc:'Single-Leg Kegel: a balance pelvic floor exercise for men. Hold a gentle kegel while you stand on one leg. Video, steps and tips to stay steady.',
 answer:'<b>In short:</b> the Single-Leg Kegel is a balance exercise. Stand by a wall, lift the pelvic floor at about two-thirds strength, then raise one foot and balance for around six seconds before switching legs.'},
reachk:{fk:'Overhead Reach Kegel',desc:'Overhead Reach Kegel: a posture pelvic floor exercise for men. Hold a kegel as you reach both arms up tall, then lower slowly. Video, steps and tips.',
 answer:'<b>In short:</b> for the Overhead Reach Kegel, stand tall, lift the pelvic floor and reach both arms overhead. Hold for two seconds with your ribs down, then lower your arms slowly and let go.'},
heelraisek:{fk:'Heel Raise Kegel',desc:'Heel Raise Kegel: a tiptoe pelvic floor exercise for men. Lift inside as you rise onto your toes, then lower slowly. Video, steps and simple tips.',
 answer:'<b>In short:</b> for the Heel Raise Kegel, stand by a wall or worktop, lift the pelvic floor and rise slowly onto your toes. Pause at the top, then lower your heels slowly and let go. Do eight.'}
};
module.exports.SEO = SEO;

/* v66: two more questions per page (added to the page FAQ and its FAQ schema) */
const FAQ2 = {
exhalek:[['How long does each breath take?','About four seconds in and four seconds out. Slower is fine, as long as you never strain or hold your breath.'],['Can I do this sitting or standing?','Yes. Start lying down to learn the timing, then use the same breathe-out-and-lift pattern sitting at a desk or standing in a queue.']],
pillowk:[['How hard should I squeeze the cushion?','Lightly, about a third of your effort. The cushion is a cue to help you feel the pelvic floor, not a test of leg strength.'],['When should I stop using the cushion?','When the lift happens easily with almost no press on the cushion. Then move on to Open knee kegel, which needs no helper.']],
hipflexk:[['Which side should I stretch first?','Either. Many men find one side tighter, so you can spend a breath or two longer on that side.'],['Is it normal to feel the stretch in my thigh?','Yes. The stretch is usually felt at the front of the hip and top of the thigh on the kneeling side.']],
deadbugk:[['How many should I do?','Six slow reaches, three each side, is a good start. Add more only when your back stays flat on every one.'],['Do I need to keep my arms straight?','Mostly, but a small bend in the elbows is fine. Focus on keeping your lower back on the floor and the lift switched on.']],
birddogk:[['How long should I hold each reach?','About two seconds to start. Build up to five seconds once your body stays level without wobbling.'],['Should I look up or down?','Look at the floor just in front of your hands, so your neck stays in line with your back.']],
heelslidek:[['Should my foot stay on the floor?','Yes. Let the heel glide along the floor. Wearing socks on a smooth floor makes it easier.'],['How slowly should I slide?','About three seconds out and three seconds back. Slow and smooth helps you keep the squeeze on.']],
clamk:[['How many should I do on each side?','Eight slow openings on each side is plenty. Stop early if your hips start rolling back.'],['Where should my head be?','Rest it on your lower arm or a cushion, so your neck is relaxed and in line with your spine.']],
bmarchk:[['How long should I march?','About four seconds, or two lifts on each side. Lower down before your hips start to dip.'],['What if my hamstrings cramp?','Bring your feet a little closer to your bottom and press through your heels, then rest and try again.']],
wallsitk:[['How long should I hold the wall sit?','Around eight seconds to start. Add a second or two each week while keeping your breathing easy.'],['Can I do this without a wall?','The wall makes it safe and steady. Without one, use a small squat hold instead and keep it shallow.']],
fig4k:[['Can I do this sitting on a chair?','Yes. Sit tall, cross one ankle over the opposite knee and lean forward slightly while you breathe slowly.'],['How often can I do it?','Daily is fine, especially after sitting for a long time or at the end of a session.']],
butterflyk:[['How long should I stay in the stretch?','Six slow breaths, or up to a minute if it feels good. Never force it.'],['Can I lean forward?','A small forward lean with a long back is fine. Stop if your back starts to round.']],
catcowk:[['Should I squeeze hard as I round?','No. Use a gentle lift, about half effort, timed with the out-breath.'],['Can I do this in the morning?','Yes. It is a gentle way to loosen a stiff back first thing.']],
legswallk:[['Do I need a yoga mat?','No. A rug, a bed pushed against a wall or a folded blanket under your hips all work.'],['Is it okay to fall asleep?','It is very relaxing, but try to finish with a few deliberate slow breaths so you notice the pelvic floor letting go.']],
carryk:[['Can I carry just one bag?','Two equal weights keep you balanced. With one bag, switch hands each carry and stand tall.'],['Should I squeeze the whole time?','Keep a steady two-thirds squeeze for the short carry, then put the weights down and let go fully.']],
stairk:[['How many stairs count?','One flight of around 10 to 15 steps is a good set. Do one or two flights a day.'],['Should I squeeze on every single step?','Keep a gentle squeeze on throughout and add a small extra lift as each foot pushes up.']],
stepupk:[['What can I use as a step?','The bottom stair, a sturdy step stool or a low, stable box all work.'],['Is this harder than Stand-up kegel?','A little. It asks one leg to do most of the work, so try it once Stand-up kegel feels easy.']],
onelegk:[['How high should I lift my foot?','Just a few centimetres. The aim is balance, not a high knee.'],['What if I wobble a lot?','That is normal at first. Touch the wall lightly and keep breathing. Steadiness improves quickly with practice.']],
reachk:[['Should I rise onto my toes?','Not at first. Once the reach feels easy, rising onto your toes at the top makes it a little harder.'],['How slowly should I lower my arms?','About two seconds down. Let the squeeze go once your arms are back by your sides.']],
heelraisek:[['How high should I rise?','As high as feels comfortable while staying balanced. Even a small raise works.'],['Can I do this on one leg?','Yes, once two-legged raises feel easy. Hold a wall and keep the squeeze steady.']]
};
module.exports.FAQ2 = FAQ2;
