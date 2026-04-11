// Common 5-letter English words with no duplicate letters
export const WORDS: string[] = [
  "about","above","abuse","actor","acute","admit","adopt","adult","after","again",
  "agent","agree","ahead","alarm","album","alert","align","alive","allow","alone",
  "along","alter","among","angel","anger","angle","angry","apart","apple","apply",
  "arena","argue","arise","armor","array","aside","asset","avoid","awake","award",
  "aware","badly","basic","basis","beach","beast","began","begin","being","below",
  "bench","berry","birth","black","blade","blame","bland","blank","blast","blaze",
  "bleed","blend","bless","blind","block","blood","bloom","blown","board","bonus",
  "boost","booth","bound","brain","brand","brave","bread","break","breed","brick",
  "brief","bring","broad","broke","brook","brush","build","bunch","burst","buyer",
  "cabin","cable","camel","candy","cargo","carry","catch","cause","chain","chair",
  "chaos","charm","chart","chase","cheap","check","cheek","cheer","chess","chest",
  "chief","child","china","chord","chunk","civic","civil","claim","class","clean",
  "clear","climb","cling","clock","clone","close","cloth","cloud","coach","coast",
  "could","count","court","cover","crack","craft","crane","crash","crazy","cream",
  "crime","crisp","cross","crowd","crown","crude","crush","curve","cycle","daily",
  "dance","death","debug","decay","delay","dense","depot","depth","devil","diary",
  "dirty","doubt","draft","drain","drama","drank","drawn","dream","dress","dried",
  "drift","drill","drink","drive","drove","dying","eager","early","earth","eight",
  "elect","elite","embed","empty","enemy","enjoy","enter","entry","equal","error",
  "essay","event","every","exact","exile","exist","extra","faint","fairy","faith",
  "false","fancy","fatal","fault","feast","fence","ferry","fetch","fever","fiber",
  "field","fifth","fifty","fight","final","first","fixed","flame","flash","fleet",
  "flesh","float","flood","floor","flour","fluid","flush","flute","focus","force",
  "forge","forth","found","frame","frank","fraud","fresh","front","frost","fruit",
  "fully","funny","giant","given","glass","globe","glory","glove","going","grace",
  "grade","grain","grand","grant","graph","grasp","grass","grave","great","green",
  "greet","grief","grill","grind","groan","groom","gross","group","grove","grown",
  "guard","guess","guest","guide","guilt","happy","harsh","haven","heart","heavy",
  "hence","hobby","honey","honor","horse","hotel","house","human","humor","hurry",
  "ideal","image","imply","index","inner","input","irony","issue","ivory","jewel",
  "joint","judge","juice","knock","known","label","large","laser","later","laugh",
  "layer","learn","lease","leave","legal","lemon","level","light","limit","linen",
  "liter","liver","local","logic","loose","loved","lower","loyal","lucky","lunch",
  "lyric","magic","major","maker","manor","maple","march","match","maybe","mayor",
  "media","mercy","merit","metal","meter","might","minor","minus","model","money",
  "month","moral","motor","mount","mouse","mouth","movie","music","naive","nasty",
  "naval","nerve","never","night","noble","noise","north","noted","novel","nurse",
  "nylon","ocean","offer","often","olive","onset","opera","orbit","order","organ",
  "other","ought","outer","owner","oxide","ozone","paint","panel","panic","paper",
  "party","pasta","patch","pause","peace","peach","pearl","penny","phase","phone",
  "photo","piano","piece","pilot","pinch","pitch","pixel","place","plain","plane",
  "plant","plate","plaza","plead","plumb","plume","plump","plunge","point","polar",
  "pound","power","press","price","pride","prime","print","prior","prize","probe",
  "prone","proof","proud","prove","proxy","pulse","punch","pupil","queen","query",
  "quest","queue","quick","quiet","quota","quote","radar","radio","raise","rally",
  "ranch","range","rapid","ratio","reach","ready","realm","rebel","reign","relax",
  "reply","rider","ridge","rifle","right","rigid","risky","rival","river","roast",
  "robot","rocky","roman","rouge","rough","round","route","royal","ruler","rural",
  "saint","salad","sauce","scale","scare","scene","scent","scope","score","scout",
  "screw","seize","sense","serve","seven","shade","shake","shall","shame","shape",
  "share","shark","sharp","sheep","sheer","sheet","shelf","shell","shift","shine",
  "shirt","shock","shoot","shore","short","shout","shown","sight","silly","since",
  "sixth","sixty","skill","skull","slash","slate","sleep","slice","slide","slope",
  "smart","smell","smile","smoke","snake","solar","solid","solve","sorry","sound",
  "south","space","spare","spark","speak","speed","spend","spent","spice","spine",
  "split","spoke","spoon","sport","spray","squad","stack","staff","stage","stain",
  "stake","stale","stamp","stand","stare","start","state","steak","steal","steam",
  "steel","steep","steer","stern","stick","stiff","still","stock","stone","stood",
  "store","storm","story","stout","stove","strip","stuck","study","stuff","style",
  "sugar","suite","super","surge","swamp","swear","sweep","sweet","swift","swing",
  "sword","syrup","table","taste","teach","teeth","tempo","thank","theme","thick",
  "thing","think","third","those","three","threw","throw","thumb","tiger","tight",
  "timer","tired","title","today","token","topic","total","touch","tough","tower",
  "toxic","trace","track","trade","trail","train","trait","trash","treat","trend",
  "trial","tribe","trick","tried","troop","truck","truly","trump","trunk","trust",
  "truth","tumor","tuner","twice","twist","ultra","uncle","under","union","unite",
  "unity","until","upper","upset","urban","usage","usual","valid","value","vapor",
  "vault","venue","verse","video","vigor","vinyl","viola","viral","virus","visit",
  "visor","vital","vivid","vocal","vodka","voice","voter","waist","waste","watch",
  "water","weave","weigh","weird","whale","wheat","wheel","where","which","while",
  "white","whole","whose","widow","woman","world","worry","worse","worst","worth",
  "would","wound","wrath","write","wrong","wrote","yacht","yield","young","youth",
  "zebra",
];

// Normalize to uppercase for gameplay
export const WORD_SET: Set<string> = new Set(WORDS.map((w) => w.toUpperCase()));
export const WORDS_UPPER: string[] = WORDS.map((w) => w.toUpperCase());

export function getRandomWord(): string {
  return WORDS_UPPER[Math.floor(Math.random() * WORDS_UPPER.length)];
}

export function isValidWord(word: string): boolean {
  return WORD_SET.has(word.toUpperCase());
}

export function hasDuplicateLetters(word: string): boolean {
  const upper = word.toUpperCase();
  return new Set(upper.split("")).size !== upper.length;
}

export function countJots(guess: string, secret: string): number {
  const secretLetters = new Set(secret.toUpperCase().split(""));
  return guess.toUpperCase().split("").filter((l) => secretLetters.has(l)).length;
}
