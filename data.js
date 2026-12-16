/* Lift – Übungen, Studien, Startpläne */
const MUSCLES = ['Brust', 'Schulter', 'Trizeps', 'Bizeps', 'Rücken', 'Beine', 'Bauch', 'Unterarme'];

// [id, Name, Muskelgruppe, Bild (true = img/<id>_a|b.webp), Art (kg|bw|time), Studie, alte GymLog-Namen]
const EXERCISES = [
  ['bench', 'Bankdrücken', 'Brust', 1, 'kg', null, ['Flachbankdrücken Langhantel', 'Bench Press']],
  ['chestpress', 'Brustpresse', 'Brust', 1, 'kg', null, ['Incline Chest Press', 'Kurzhantel Chest Press']],
  ['incline', 'Schrägbankdrücken', 'Brust', 1, 'kg', 'incline', ['Schrägbankdrücken Langhantel']],
  ['dbbench', 'Kurzhantel-Bankdrücken', 'Brust', 1, 'kg', null, []],
  ['pecfly', 'Butterfly', 'Brust', 1, 'kg', null, ['Pec Fly', 'Butterfly Maschine']],
  ['dips', 'Dips', 'Brust', 1, 'bw', null, ['Dips (Brust)', 'Dips (Trizeps)']],
  ['pushup', 'Liegestütze', 'Brust', 1, 'bw', null, ['Liegestütze']],
  ['cablecross', 'Cable Crossover', 'Brust', 1, 'kg', null, ['Cable Crossover']],
  ['dbfly', 'Kurzhantel-Fliegende', 'Brust', 1, 'kg', null, ['Kurzhantel Fliegende', 'Schräge Kurzhantel Fliegende']],
  ['declinebench', 'Negativbankdrücken', 'Brust', 1, 'kg', null, ['Negativbankdrücken']],

  ['shoulderpress', 'Schulterpresse', 'Schulter', 1, 'kg', null, ['Schulterpresse']],
  ['cablelateral', 'Seitheben am Kabel', 'Schulter', 1, 'kg', null, ['Einarmiges Seitheben', 'Seitheben Kabelzug']],
  ['ohp', 'Überkopfdrücken Langhantel', 'Schulter', 1, 'kg', null, ['Langhantel Überkopfdrücken']],
  ['dbpress', 'Kurzhantel-Schulterdrücken', 'Schulter', 1, 'kg', null, ['Kurzhantel Überkopfdrücken', 'Arnold Press']],
  ['lateral', 'Seitheben Kurzhantel', 'Schulter', 1, 'kg', null, ['Seitheben Kurzhantel', 'Seitheben Maschine']],
  ['facepull', 'Face Pulls', 'Schulter', 1, 'kg', null, ['Face Pulls']],
  ['frontraise', 'Frontheben', 'Schulter', 1, 'kg', null, ['Frontheben Kurzhantel']],
  ['reversefly', 'Reverse Butterfly', 'Schulter', 1, 'kg', null, ['Reverse Butterfly']],
  ['uprightrow', 'Aufrechtes Rudern', 'Schulter', 1, 'kg', null, ['Aufrechtes Rudern']],

  ['ohtri', 'Overhead-Trizepsdrücken', 'Trizeps', 1, 'kg', 'ohtri', ['Overhead Push']],
  ['pushdown1', 'Pushdowns einarmig', 'Trizeps', 1, 'kg', null, ['Pushdowns']],
  ['pushdown', 'Pushdowns beidarmig', 'Trizeps', 1, 'kg', null, ['Seil-Pushdowns']],
  ['skull', 'French Press', 'Trizeps', 1, 'kg', null, ['French Press Langhantel', 'French Press Kurzhantel']],
  ['closebench', 'Enges Bankdrücken', 'Trizeps', 1, 'kg', null, ['Enges Bankdrücken']],
  ['kickback', 'Kickbacks', 'Trizeps', 1, 'kg', null, ['Kickbacks']],
  ['benchdip', 'Bankdips', 'Trizeps', 1, 'bw', null, ['Bankdips', 'Enge Liegestütze']],

  ['preacher', 'Preacher Curls', 'Bizeps', 1, 'kg', 'curls', ['Preacher Curl', 'Bizeps-Curl Maschine']],
  ['curl', 'Langhantel-Curls', 'Bizeps', 1, 'kg', null, ['Langhantel Curls', '21er Curls']],
  ['hammer', 'Hammer Curls', 'Bizeps', 1, 'kg', null, ['Hammer Curls', 'Kurzhantel Curls', 'Kurzhantel Finisher']],
  ['inclinecurl', 'Schrägbank-Curls', 'Bizeps', 1, 'kg', 'curls', ['Schräghantelbank Curls']],
  ['cablecurl', 'Kabel-Curls', 'Bizeps', 1, 'kg', null, ['Kabelcurls']],
  ['concurl', 'Konzentrationscurls', 'Bizeps', 1, 'kg', null, ['Konzentrationscurls']],

  ['pullup', 'Klimmzüge', 'Rücken', 1, 'bw', null, ['Klimmzüge', 'Klimmzüge Untergriff']],
  ['pulldown', 'Latzug breit', 'Rücken', 1, 'kg', null, ['Breiter Latzug']],
  ['pulldownclose', 'Latzug eng', 'Rücken', 1, 'kg', null, ['Enger Latzug']],
  ['cablerow', 'Kabelrudern', 'Rücken', 1, 'kg', null, ['Sitzendes Kabelrudern', 'Enges Rudern', 'Chest Supported Rudern']],
  ['backext', 'Rückenstrecker', 'Rücken', 1, 'kg', null, ['unterer Rückenstrecker']],
  ['row', 'Langhantelrudern', 'Rücken', 1, 'kg', null, ['Langhantelrudern vorgebeugt']],
  ['deadlift', 'Kreuzheben', 'Rücken', 1, 'kg', null, ['Kreuzheben']],
  ['tbar', 'T-Bar-Rudern', 'Rücken', 1, 'kg', null, ['T-Bar']],
  ['dbrow', 'Kurzhantelrudern', 'Rücken', 1, 'kg', null, ['Kurzhantelrudern einarmig']],
  ['shrug', 'Shrugs', 'Rücken', 1, 'kg', null, ['Shrugs']],

  ['squat', 'Kniebeuge', 'Beine', 1, 'kg', 'squat', ['Kniebeugen Langhantel', 'Frontkniebeugen', 'Kniebeugen Kurzhantel']],
  ['legpress', 'Beinpresse', 'Beine', 1, 'kg', null, ['Beinpresse']],
  ['legext', 'Beinstrecker', 'Beine', 1, 'kg', 'legext', ['Beinstrecker']],
  ['legcurl', 'Beinbeuger sitzend', 'Beine', 1, 'kg', 'legcurl', ['Beinbeuger']],
  ['rdl', 'Rumänisches Kreuzheben', 'Beine', 1, 'kg', null, ['Rumänisches Kreuzheben', 'Good Mornings']],
  ['splitsquat', 'Bulgarian Split Squat', 'Beine', 1, 'kg', null, ['Bulgarian Split Squat', 'Ausfallschritte']],
  ['calfraise', 'Wadenheben stehend', 'Beine', 1, 'kg', 'calf', ['Wadenheben stehend']],
  ['adductor', 'Adduktoren', 'Beine', 1, 'kg', null, ['Adduktoren']],
  ['abductor', 'Abduktoren', 'Beine', 1, 'kg', null, ['Abduktoren']],
  ['hipthrust', 'Hüftstoßen', 'Beine', 1, 'kg', 'hipthrust', ['Hüftstoßen']],
  ['hacksquat', 'Hack Squat', 'Beine', 1, 'kg', null, ['Hack Squat Maschine']],
  ['calfseated', 'Wadenheben sitzend', 'Beine', 1, 'kg', null, ['Wadenheben sitzend']],
  ['legcurllying', 'Beinbeuger liegend', 'Beine', 1, 'kg', 'legcurl', ['Beinbeuger liegend', 'Lying Leg Curl']],
  ['calfmachine', 'Wadenheben Maschine', 'Beine', 1, 'kg', 'calf', ['Wadenheben an der Maschine', 'Wadenheben stehend Maschine']],
  ['squatmachine', 'Squat-Maschine', 'Beine', 1, 'kg', 'squat', ['Kniebeuge Maschine', 'Belt Squat']],

  ['legraise', 'Hängendes Beinheben', 'Bauch', 1, 'bw', null, ['Hängendes Beinheben', 'Leg Raise']],
  ['crunch', 'Crunches', 'Bauch', 1, 'bw', null, ['Crunches', 'Sit-Ups']],
  ['plank', 'Plank', 'Bauch', 1, 'time', null, ['Planks', 'Seitliche Planks']],
  ['cablecrunch', 'Kabel-Crunches', 'Bauch', 1, 'kg', null, ['Cable Crunches']],
  ['abwheel', 'Ab Wheel', 'Bauch', 1, 'bw', null, ['Ab Wheel Rollout']],
  ['twist', 'Russian Twists', 'Bauch', 1, 'bw', null, ['Russian Twists', 'Mountain Climbers']],

  ['deadhang', 'Dead Hang', 'Unterarme', 1, 'time', null, ['Dead Hang']],
  ['wristcurl', 'Wrist Curls', 'Unterarme', 1, 'kg', null, ['Wrist Curl', 'Wrist Extensions', 'Unterarmroller']],
  ['reversecurl', 'Reverse Curls', 'Unterarme', 1, 'kg', null, ['Reverse Curls']],
  ['farmer', "Farmer's Walk", 'Unterarme', 1, 'kg', null, ["Farmer's Walk"]]
].map(([id, name, muscle, img, kind, study, old]) => ({ id, name, muscle, img: !!img, kind, study, old: old || [] }));

const STUDIES = {
  ohtri: {
    level: 'Starker Hinweis', meta: '12 Wochen · MRT gemessen',
    chart: { title: 'Zuwachs Trizeps-Muskelvolumen', rows: [['Overhead', 19.9], ['Pushdowns', 13.9]] },
    text: 'Über Kopf wird der lange Trizepskopf stärker gedehnt. In der Studie wuchs der Trizeps damit rund 1,4-mal so stark wie mit Pushdowns – obwohl weniger Gewicht bewegt wurde.',
    tip: 'Am Kabelturm mit dem Rücken zum Turm: Ellbogen nah am Kopf, hinten bewusst in die Dehnung gehen.',
    short: 'Rund 40 % mehr Trizeps-Wachstum als mit Pushdowns.',
    source: 'Maeo et al. (2023), European Journal of Sport Science', url: 'https://pubmed.ncbi.nlm.nih.gov/35819335/'
  },
  legcurl: {
    level: 'Starker Hinweis', meta: '12 Wochen · MRT gemessen',
    chart: { title: 'Zuwachs Beinbeuger-Muskelvolumen', rows: [['Sitzend', 14], ['Liegend', 9]] },
    text: 'Im Sitzen ist die Hüfte gebeugt, dadurch arbeitet der Beinbeuger in gedehnter Position. In der Studie wuchs er sitzend deutlich stärker als liegend.',
    tip: 'Oberkörper aufrecht oder leicht nach vorn, langsam zurückführen.',
    short: 'Sitzend wuchs der Beinbeuger stärker als liegend (+14 % vs. +9 %).',
    source: 'Maeo et al. (2021), Medicine & Science in Sports & Exercise', url: 'https://pubmed.ncbi.nlm.nih.gov/33009197/'
  },
  squat: {
    level: 'Guter Hinweis', meta: '10 Wochen · MRT gemessen',
    chart: { title: 'Zuwachs Adduktoren-Muskelvolumen', rows: [['Tiefe Kniebeuge', 6.2], ['Halbe Kniebeuge', 2.7]] },
    text: 'Tiefe Kniebeugen ließen Po und Adduktoren stärker wachsen als halbe. Die Oberschenkel-Vorderseite wuchs in beiden Gruppen ähnlich.',
    tip: 'Lieber etwas weniger Gewicht und dafür tief runter.',
    short: 'Tief runter: mehr Wachstum an Po und Adduktoren.',
    source: 'Kubo et al. (2019), European Journal of Applied Physiology', url: 'https://pubmed.ncbi.nlm.nih.gov/31230110/'
  },
  calf: {
    level: 'Starker Hinweis', meta: '12 Wochen · MRT gemessen',
    chart: { title: 'Zuwachs seitlicher Wadenmuskel', rows: [['Stehend', 12.4], ['Sitzend', 1.7]] },
    text: 'Mit gestrecktem Knie wird der große Wadenmuskel gedehnt und arbeitet voll mit. Sitzend wuchs er in der Studie kaum.',
    tip: 'Unten die Ferse tief absenken und kurz halten.',
    short: 'Stehend wuchs die Wade deutlich stärker als sitzend.',
    source: 'Kinoshita et al. (2023), Frontiers in Physiology', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10753835/'
  },
  legext: {
    level: 'Guter Hinweis', meta: '10 Wochen · Ultraschall',
    text: 'Mit zurückgelehntem Oberkörper wuchs der gerade Oberschenkelmuskel stärker als aufrecht sitzend. Der seitliche Oberschenkelmuskel wuchs in beiden Varianten gleich.',
    tip: 'Rückenlehne nach hinten stellen, wenn das Gerät es erlaubt.',
    short: 'Zurückgelehnt wächst der gerade Oberschenkelmuskel stärker.',
    source: 'Larsen et al. (2025), Journal of Sports Sciences', url: 'https://pubmed.ncbi.nlm.nih.gov/39699974/'
  },
  incline: {
    level: 'Leichter Hinweis', meta: '8 Wochen · Ultraschall',
    text: 'Bei der Kraft waren Schrägbank und Flachbank gleichauf. Die obere Brust legte mit Schrägbank an einer Messstelle etwas mehr zu.',
    tip: 'Gut als zweite Brustübung neben dem normalen Bankdrücken.',
    short: 'Die obere Brust legte etwas mehr zu als mit Flachbank.',
    source: 'Chaves et al. (2020), International Journal of Exercise Science', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7449336/'
  },
  hipthrust: {
    level: 'Guter Hinweis', meta: '9 Wochen · MRT gemessen',
    text: 'Hüftstoßen und Kniebeugen ließen den Po ähnlich stark wachsen. Die Kniebeuge brachte zusätzlich mehr Oberschenkel.',
    tip: 'Eine gute Wahl, wenn du den Po ohne viel Oberschenkel trainieren willst.',
    short: 'Für den Po ähnlich gut wie Kniebeugen.',
    source: 'Plotkin et al. (2023), Frontiers in Physiology', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10593473/'
  },
  curls: {
    level: 'Guter Hinweis', meta: '8 Wochen · Ultraschall',
    text: 'Schrägbank-Curls ließen den Bizeps eher oben wachsen, Preacher Curls eher unten am Ellbogen. Für den ganzen Bizeps lohnt es sich, beide zu machen.',
    tip: 'Beide Varianten abwechseln oder im selben Plan kombinieren.',
    short: 'Trifft eine andere Bizeps-Region als die andere Curl-Variante.',
    source: 'Studie von 2025, International Journal of Sports Medicine', url: 'https://pubmed.ncbi.nlm.nih.gov/39809454/'
  }
};

const START_PLANS = [
  ['Push', ['chestpress', 'pecfly', 'shoulderpress', 'cablelateral', 'ohtri', 'pushdown1']],
  ['Pull', ['pulldown', 'cablerow', 'backext', 'preacher']],
  ['Beine', ['legpress', 'legext', 'legcurl', 'squat', 'calfraise']]
];
const START_MINE = ['pullup', 'facepull', 'plank', 'legraise', 'pulldownclose'];
const SEED = 2; // Version der Startpläne
