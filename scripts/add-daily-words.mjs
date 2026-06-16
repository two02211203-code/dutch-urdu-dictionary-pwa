import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const dictionaryPath = join(process.cwd(), 'src', 'data', 'dictionary.json');
const BASE_ENTRY_COUNT = 40;
const DAILY_ENTRY_TARGET = 1000;

const rawWords = String.raw`
ik|I|میں|main|grammar|A1|function
jij|you|تم|tum|grammar|A1|function
u|you formal|آپ|aap|grammar|A1|function
hij|he|وہ مرد|woh mard|grammar|A1|function
zij|she|وہ عورت|woh aurat|grammar|A1|function
ze|she / they|وہ / وہ لوگ|woh / woh log|grammar|A1|function
wij|we|ہم|hum|grammar|A1|function
we|we|ہم|hum|grammar|A1|function
jullie|you plural|تم لوگ / آپ لوگ|tum log / aap log|grammar|A1|function
me|me|مجھے / میرا|mujhe / mera|grammar|A1|function
mij|me|مجھے|mujhe|grammar|A1|function
mijn|my|میرا|mera|grammar|A1|function
jouw|your|تمہارا|tumhara|grammar|A1|function
uw|your formal|آپ کا|aap ka|grammar|A1|function
hem|him|اسے / اس کو|use / us ko|grammar|A1|function
haar|her|اسے / اس کی|use / us ki|grammar|A1|function
ons|us / our|ہمیں / ہمارا|hamein / hamara|grammar|A1|function
onze|our|ہمارا|hamara|grammar|A1|function
hun|their|ان کا|un ka|grammar|A1|function
dit|this|یہ|yeh|grammar|A1|function
dat|that|وہ|woh|grammar|A1|function
deze|this one|یہ والا|yeh wala|grammar|A1|function
die|that one|وہ والا|woh wala|grammar|A1|function
hier|here|یہاں|yahan|grammar|A1|adverb
daar|there|وہاں|wahan|grammar|A1|adverb
er|there / it|وہاں / یہ|wahan / yeh|grammar|A2|function
wie|who|کون|kaun|questions|A1|function
wat|what|کیا|kya|questions|A1|function
waar|where|کہاں|kahan|questions|A1|function
wanneer|when|کب|kab|questions|A1|function
waarom|why|کیوں|kyun|questions|A1|function
hoe|how|کیسے|kaise|questions|A1|function
welke|which|کون سا|kaun sa|questions|A1|function
hoeveel|how much / how many|کتنا / کتنے|kitna / kitne|questions|A1|function
waarheen|where to|کہاں کو|kahan ko|questions|A2|function
waarvandaan|from where|کہاں سے|kahan se|questions|A2|function
ja|yes|ہاں|haan|conversation|A1|phrase
nee|no|نہیں|nahin|conversation|A1|phrase
niet|not|نہیں|nahin|grammar|A1|function
geen|no / none|کوئی نہیں|koi nahin|grammar|A1|function
wel|actually / do|واقعی / ضرور|waqai / zaroor|grammar|A2|function
ook|also|بھی|bhi|grammar|A1|adverb
al|already|پہلے ہی|pehle hi|grammar|A1|adverb
nog|still / yet|ابھی تک|abhi tak|grammar|A1|adverb
alleen|alone / only|اکیلا / صرف|akela / sirf|grammar|A1|adverb
samen|together|ساتھ|saath|daily life|A1|adverb
met|with|کے ساتھ|ke saath|grammar|A1|function
zonder|without|کے بغیر|ke baghair|grammar|A1|function
voor|for / before|کے لیے / پہلے|ke liye / pehle|grammar|A1|function
na|after|بعد|baad|grammar|A1|function
in|in|میں|mein|grammar|A1|function
op|on|پر|par|grammar|A1|function
onder|under|نیچے|neeche|grammar|A1|function
boven|above|اوپر|upar|grammar|A1|function
naast|next to|ساتھ / برابر|saath / barabar|grammar|A1|function
tussen|between|درمیان|darmiyan|grammar|A1|function
achter|behind|پیچھے|peeche|grammar|A1|function
tegen|against / to|کے خلاف / کو|ke khilaf / ko|grammar|A2|function
door|through / by|کے ذریعے|ke zariye|grammar|A1|function
naar|to|کی طرف / کو|ki taraf / ko|grammar|A1|function
van|from / of|سے / کا|se / ka|grammar|A1|function
tot|until / to|تک|tak|grammar|A1|function
bij|at / near|کے پاس|ke paas|grammar|A1|function
langs|along|کے ساتھ ساتھ|ke saath saath|grammar|A2|function
om|at / around|پر / کے لیے|par / ke liye|grammar|A1|function
over|about / over|کے بارے میں|ke bare mein|grammar|A1|function
via|via|کے ذریعے|ke zariye|grammar|A2|function
en|and|اور|aur|grammar|A1|function
of|or|یا|ya|grammar|A1|function
maar|but|لیکن|lekin|grammar|A1|function
want|because|کیونکہ|kyunke|grammar|A1|function
omdat|because|کیونکہ|kyunke|grammar|A2|function
dus|so|اس لیے|is liye|grammar|A1|function
als|if / when|اگر / جب|agar / jab|grammar|A1|function
dan|then|پھر|phir|grammar|A1|function
terwijl|while|جبکہ|jabke|grammar|A2|function
toch|still / anyway|پھر بھی|phir bhi|grammar|A2|function
hoewel|although|اگرچہ|agarchay|grammar|A2|function
voordat|before|اس سے پہلے کہ|is se pehle ke|grammar|A2|function
nadat|after|اس کے بعد کہ|is ke baad ke|grammar|A2|function
hallo|hello|ہیلو / سلام|hello / salam|conversation|A1|phrase
hoi|hi|ہیلو|hello|conversation|A1|phrase
dag|hello / bye / day|سلام / دن|salam / din|conversation|A1|phrase
doei|bye|خدا حافظ|khuda hafiz|conversation|A1|phrase
alsjeblieft|please informal|براہ کرم|barah-e-karam|conversation|A1|phrase
alstublieft|please formal|براہ کرم|barah-e-karam|conversation|A1|phrase
bedankt|thanks|شکریہ|shukriya|conversation|A1|phrase
dank je|thank you informal|شکریہ|shukriya|conversation|A1|phrase
dank u|thank you formal|شکریہ|shukriya|conversation|A1|phrase
sorry|sorry|معاف کریں|maaf karein|conversation|A1|phrase
pardon|pardon|معاف کیجیے|maaf kijiye|conversation|A1|phrase
goedemorgen|good morning|صبح بخیر|subah bakhair|conversation|A1|phrase
goedemiddag|good afternoon|دوپہر بخیر|dopehar bakhair|conversation|A1|phrase
goedenavond|good evening|شام بخیر|shaam bakhair|conversation|A1|phrase
goedenacht|good night|شب بخیر|shab bakhair|conversation|A1|phrase
tot ziens|see you|پھر ملیں گے|phir milenge|conversation|A1|phrase
tot morgen|see you tomorrow|کل ملیں گے|kal milenge|conversation|A1|phrase
geen probleem|no problem|کوئی مسئلہ نہیں|koi masla nahin|conversation|A1|phrase
natuurlijk|of course|بالکل|bilkul|conversation|A1|phrase
misschien|maybe|شاید|shayad|conversation|A1|adverb
zeker|sure / certain|ضرور / یقینی|zaroor / yaqini|conversation|A1|adverb
graag|gladly / please|خوشی سے / براہ کرم|khushi se / barah-e-karam|conversation|A1|adverb
prima|fine|ٹھیک ہے|theek hai|conversation|A1|phrase
oké|okay|ٹھیک ہے|theek hai|conversation|A1|phrase
klopt|that's right|یہ درست ہے|yeh durust hai|conversation|A2|phrase
maakt niet uit|it does not matter|کوئی فرق نہیں پڑتا|koi farq nahin parta|conversation|A2|phrase
zijn|to be / his|ہونا / اس کا|hona / us ka|verbs|A1|verb
hebben|to have|رکھنا / ہونا|rakhna / hona|verbs|A1|verb
doen|to do|کرنا|karna|verbs|A1|verb
gaan|to go|جانا|jana|verbs|A1|verb
komen|to come|آنا|aana|verbs|A1|verb
willen|to want|چاہنا|chahna|verbs|A1|verb
kunnen|to be able to|سکنا|sakna|verbs|A1|verb
moeten|must / have to|لازم ہونا|lazim hona|verbs|A1|verb
mogen|may / be allowed|اجازت ہونا|ijazat hona|verbs|A1|verb
zeggen|to say|کہنا|kehna|verbs|A1|verb
vragen|to ask|پوچھنا|poochhna|verbs|A1|verb
antwoorden|to answer|جواب دینا|jawab dena|verbs|A1|verb
luisteren|to listen|سننا|sunna|verbs|A1|verb
kijken|to look / watch|دیکھنا|dekhna|verbs|A1|verb
zien|to see|دیکھنا|dekhna|verbs|A1|verb
horen|to hear|سننا|sunna|verbs|A1|verb
lezen|to read|پڑھنا|parhna|verbs|A1|verb
schrijven|to write|لکھنا|likhna|verbs|A1|verb
typen|to type|ٹائپ کرنا|type karna|verbs|A2|verb
werken|to work|کام کرنا|kaam karna|verbs|A1|verb
wonen|to live|رہنا|rehna|verbs|A1|verb
blijven|to stay|رکنا / رہنا|rukna / rehna|verbs|A1|verb
zitten|to sit|بیٹھنا|baithna|verbs|A1|verb
staan|to stand|کھڑا ہونا|khara hona|verbs|A1|verb
liggen|to lie down|لیٹنا|letna|verbs|A1|verb
lopen|to walk|چلنا|chalna|verbs|A1|verb
rennen|to run|دوڑنا|dorna|verbs|A1|verb
rijden|to drive / ride|چلانا / سوار ہونا|chalana / sawar hona|verbs|A1|verb
fietsen|to cycle|سائیکل چلانا|cycle chalana|verbs|A1|verb
reizen|to travel|سفر کرنا|safar karna|verbs|A1|verb
wachten|to wait|انتظار کرنا|intezar karna|verbs|A1|verb
zoeken|to search|تلاش کرنا|talash karna|verbs|A1|verb
vinden|to find|پانا / ملنا|pana / milna|verbs|A1|verb
brengen|to bring|لانا / پہنچانا|lana / pohnchana|verbs|A1|verb
halen|to fetch / get|لے آنا|le aana|verbs|A1|verb
geven|to give|دینا|dena|verbs|A1|verb
nemen|to take|لینا|lena|verbs|A1|verb
kopen|to buy|خریدنا|khareedna|verbs|A1|verb
verkopen|to sell|بیچنا|bechna|verbs|A2|verb
betalen|to pay|ادا کرنا|ada karna|verbs|A1|verb
bestellen|to order|آرڈر کرنا|order karna|verbs|A1|verb
krijgen|to get / receive|حاصل کرنا|hasil karna|verbs|A1|verb
maken|to make|بنانا|banana|verbs|A1|verb
gebruiken|to use|استعمال کرنا|istemal karna|verbs|A1|verb
openen|to open|کھولنا|kholna|verbs|A1|verb
sluiten|to close|بند کرنا|band karna|verbs|A1|verb
starten|to start|شروع کرنا|shuru karna|verbs|A1|verb
stoppen|to stop|روکنا|rokna|verbs|A1|verb
beginnen|to begin|شروع کرنا|shuru karna|verbs|A1|verb
eindigen|to end|ختم ہونا|khatam hona|verbs|A2|verb
eten|to eat / food|کھانا|khana|food|A1|verb
drinken|to drink|پینا|peena|verbs|A1|verb
koken|to cook|پکانا|pakana|verbs|A1|verb
wassen|to wash|دھونا|dhona|verbs|A1|verb
schoonmaken|to clean|صفائی کرنا|safai karna|verbs|A1|verb
douchen|to shower|نہانا|nahana|verbs|A1|verb
slapen|to sleep|سونا|sona|verbs|A1|verb
wakker worden|to wake up|جاگنا|jagna|verbs|A1|verb
rusten|to rest|آرام کرنا|aaraam karna|verbs|A1|verb
spelen|to play|کھیلنا|khelna|verbs|A1|verb
wandelen|to walk / stroll|چہل قدمی کرنا|chehal qadmi karna|verbs|A1|verb
sporten|to exercise|ورزش کرنا|warzish karna|verbs|A1|verb
zwemmen|to swim|تیرنا|terna|verbs|A1|verb
voetballen|to play football|فٹبال کھیلنا|football khelna|verbs|A1|verb
bellen|to call|فون کرنا|phone karna|verbs|A1|verb
appen|to message by app|ایپ پر پیغام بھیجنا|app par paigham bhejna|communication|A2|verb
mailen|to email|ای میل کرنا|email karna|communication|A2|verb
sturen|to send|بھیجنا|bhejna|verbs|A1|verb
ontvangen|to receive|وصول کرنا|wasool karna|verbs|A2|verb
downloaden|to download|ڈاؤن لوڈ کرنا|download karna|technology|A2|verb
uploaden|to upload|اپ لوڈ کرنا|upload karna|technology|A2|verb
printen|to print|پرنٹ کرنا|print karna|technology|A2|verb
kopiëren|to copy|کاپی کرنا|copy karna|technology|A2|verb
plakken|to paste|پیسٹ کرنا|paste karna|technology|A2|verb
vergeten|to forget|بھولنا|bhoolna|verbs|A1|verb
onthouden|to remember|یاد رکھنا|yaad rakhna|verbs|A2|verb
denken|to think|سوچنا|sochna|verbs|A1|verb
weten|to know|جاننا|janna|verbs|A1|verb
kennen|to know / be familiar|واقف ہونا|waqif hona|verbs|A1|verb
voelen|to feel|محسوس کرنا|mehsoos karna|verbs|A1|verb
geloven|to believe|یقین کرنا|yaqeen karna|verbs|A2|verb
proberen|to try|کوشش کرنا|koshish karna|verbs|A1|verb
kiezen|to choose|چننا|chunna|verbs|A1|verb
beslissen|to decide|فیصلہ کرنا|faisla karna|verbs|A2|verb
regelen|to arrange|انتظام کرنا|intezam karna|verbs|A2|verb
controleren|to check|چیک کرنا|check karna|verbs|A2|verb
repareren|to repair|مرمت کرنا|marammat karna|verbs|A2|verb
verhuizen|to move house|گھر بدلنا|ghar badalna|housing|A2|verb
invullen|to fill in|پُر کرنا|pur karna|government|A2|verb
ondertekenen|to sign|دستخط کرنا|dastakhat karna|government|A2|verb
melden|to report|اطلاع دینا|ittila dena|government|A2|verb
inschrijven|to register|رجسٹر کرنا|register karna|government|A2|verb
goed|good|اچھا|achha|adjectives|A1|adjective
slecht|bad|برا|bura|adjectives|A1|adjective
mooi|beautiful / nice|خوبصورت|khubsurat|adjectives|A1|adjective
lelijk|ugly|بدصورت|badsurat|adjectives|A1|adjective
groot|big|بڑا|bara|adjectives|A1|adjective
klein|small|چھوٹا|chhota|adjectives|A1|adjective
lang|long / tall|لمبا|lamba|adjectives|A1|adjective
kort|short|چھوٹا / مختصر|chhota / mukhtasar|adjectives|A1|adjective
nieuw|new|نیا|naya|adjectives|A1|adjective
oud|old|پرانا|purana|adjectives|A1|adjective
jong|young|جوان|jawan|adjectives|A1|adjective
warm|warm|گرم|garam|adjectives|A1|adjective
koud|cold|ٹھنڈا|thanda|adjectives|A1|adjective
heet|hot|بہت گرم|bohat garam|adjectives|A1|adjective
koel|cool|ٹھنڈا|thanda|adjectives|A1|adjective
druk|busy|مصروف|masroof|adjectives|A1|adjective
rustig|quiet / calm|پرسکون|pursukoon|adjectives|A1|adjective
snel|fast|تیز|tez|adjectives|A1|adjective
langzaam|slow|آہستہ|aahista|adjectives|A1|adjective
makkelijk|easy|آسان|asaan|adjectives|A1|adjective
moeilijk|difficult|مشکل|mushkil|adjectives|A1|adjective
belangrijk|important|اہم|aham|adjectives|A1|adjective
nodig|needed|ضروری|zaroori|adjectives|A1|adjective
klaar|ready / finished|تیار / ختم|tayyar / khatam|adjectives|A1|adjective
open|open|کھلا|khula|adjectives|A1|adjective
dicht|closed / near|بند / قریب|band / qareeb|adjectives|A1|adjective
vol|full|بھرا ہوا|bhara hua|adjectives|A1|adjective
leeg|empty|خالی|khali|adjectives|A1|adjective
duur|expensive|مہنگا|mehnga|adjectives|A1|adjective
goedkoop|cheap|سستا|sasta|adjectives|A1|adjective
vies|dirty|گندا|ganda|adjectives|A1|adjective
veilig|safe|محفوظ|mehfooz|adjectives|A1|adjective
gevaarlijk|dangerous|خطرناک|khatarnak|adjectives|A1|adjective
gezond|healthy|صحت مند|sehat mand|adjectives|A1|adjective
ziek|sick|بیمار|beemar|adjectives|A1|adjective
moe|tired|تھکا ہوا|thaka hua|adjectives|A1|adjective
blij|happy|خوش|khush|adjectives|A1|adjective
verdrietig|sad|اداس|udas|adjectives|A1|adjective
boos|angry|ناراض|naraz|adjectives|A1|adjective
bang|afraid|ڈرا ہوا|dara hua|adjectives|A1|adjective
vriendelijk|friendly|دوستانہ|dostana|adjectives|A1|adjective
mogelijk|possible|ممکن|mumkin|adjectives|A1|adjective
onmogelijk|impossible|ناممکن|namumkin|adjectives|A2|adjective
genoeg|enough|کافی|kaafi|adjectives|A1|adjective
hetzelfde|the same|وہی / ایک جیسا|wohi / aik jaisa|adjectives|A1|adjective
anders|different|مختلف|mukhtalif|adjectives|A1|adjective
dichtbij|nearby|قریب|qareeb|adjectives|A1|adverb
ver|far|دور|door|adjectives|A1|adverb
rechts|right|دائیں|daen|directions|A1|adverb
links|left|بائیں|baen|directions|A1|adverb
recht|straight|سیدھا|seedha|directions|A1|adverb
gratis|free of charge|مفت|muft|shopping|A1|adjective
donker|dark|اندھیرا|andhera|adjectives|A1|adjective
licht|light|روشنی / ہلکا|roshni / halka|adjectives|A1|adjective
zwaar|heavy|بھاری|bhari|adjectives|A1|adjective
sterk|strong|مضبوط|mazboot|adjectives|A1|adjective
zwak|weak|کمزور|kamzor|adjectives|A1|adjective
zacht|soft|نرم|naram|adjectives|A1|adjective
hard|hard / loud|سخت / اونچا|sakht / ooncha|adjectives|A1|adjective
vroeg|early|جلدی|jaldi|time|A1|adverb
laat|late|دیر سے|der se|time|A1|adverb
vaak|often|اکثر|aksar|time|A1|adverb
soms|sometimes|کبھی کبھی|kabhi kabhi|time|A1|adverb
altijd|always|ہمیشہ|hamesha|time|A1|adverb
nooit|never|کبھی نہیں|kabhi nahin|time|A1|adverb
meestal|usually|عام طور پر|aam tor par|time|A1|adverb
straks|later soon|تھوڑی دیر بعد|thori der baad|time|A1|adverb
meteen|immediately|فوراً|foran|time|A1|adverb
bijna|almost|تقریباً|taqreeban|time|A1|adverb
precies|exactly|بالکل|bilkul|time|A1|adverb
ongeveer|approximately|تقریباً|taqreeban|time|A1|adverb
misselijk|nauseous|متلی محسوس ہونا|matli mehsoos hona|health|A2|adjective
duizelig|dizzy|چکر آنا|chakkar aana|health|A2|adjective
verkouden|having a cold|نزلہ زکام ہونا|nazla zukam hona|health|A2|adjective
allergisch|allergic|الرجک|allergic|health|A2|adjective
man|man|مرد|mard|people|A1|noun
vrouw|woman|عورت|aurat|people|A1|noun
kind|child|بچہ|bachcha|people|A1|noun
baby|baby|بچہ|bachcha|people|A1|noun
jongen|boy|لڑکا|larka|people|A1|noun
meisje|girl|لڑکی|larki|people|A1|noun
vader|father|والد|walid|family|A1|noun
moeder|mother|والدہ|walida|family|A1|noun
broer|brother|بھائی|bhai|family|A1|noun
zus|sister|بہن|behen|family|A1|noun
zoon|son|بیٹا|beta|family|A1|noun
dochter|daughter|بیٹی|beti|family|A1|noun
opa|grandfather|دادا / نانا|dada / nana|family|A1|noun
oma|grandmother|دادی / نانی|dadi / nani|family|A1|noun
oom|uncle|چچا / ماموں|chacha / mamu|family|A1|noun
tante|aunt|خالہ / پھوپھی|khala / phuphi|family|A1|noun
neef|male cousin / nephew|کزن / بھتیجا|cousin / bhatija|family|A2|noun
nicht|female cousin / niece|کزن / بھتیجی|cousin / bhatiji|family|A2|noun
echtgenoot|husband|شوہر|shohar|family|A2|noun
echtgenote|wife|بیوی|biwi|family|A2|noun
buurman|male neighbor|پڑوسی مرد|parosi mard|housing|A1|noun
buurvrouw|female neighbor|پڑوسی عورت|parosi aurat|housing|A1|noun
persoon|person|شخص|shakhs|people|A1|noun
mensen|people|لوگ|log|people|A1|noun
naam|name|نام|naam|daily life|A1|noun
leeftijd|age|عمر|umar|daily life|A1|noun
geboortedatum|date of birth|تاریخ پیدائش|tareekh paidaish|government|A2|noun
telefoon|phone|فون|phone|communication|A1|noun
telefoonnummer|phone number|فون نمبر|phone number|communication|A1|noun
bericht|message|پیغام|paigham|communication|A1|noun
appje|app message|ایپ پیغام|app paigham|communication|A1|noun
e-mail|email|ای میل|email|communication|A1|noun
internet|internet|انٹرنیٹ|internet|technology|A1|noun
wachtwoord|password|پاس ورڈ|password|technology|A1|noun
foto|photo|تصویر|tasveer|technology|A1|noun
video|video|ویڈیو|video|technology|A1|noun
scherm|screen|اسکرین|screen|technology|A1|noun
oplader|charger|چارجر|charger|technology|A1|noun
batterij|battery|بیٹری|battery|technology|A1|noun
kaart|card / map|کارڈ / نقشہ|card / naqsha|daily life|A1|noun
sleutel|key|چابی|chabi|daily life|A1|noun
tas|bag|بیگ|bag|daily life|A1|noun
portemonnee|wallet|بٹوہ|batwa|daily life|A1|noun
jas|coat|کوٹ|coat|clothes|A1|noun
broek|pants|پتلون|patloon|clothes|A1|noun
shirt|shirt|شرٹ|shirt|clothes|A1|noun
trui|sweater|سویٹر|sweater|clothes|A1|noun
schoenen|shoes|جوتے|joote|clothes|A1|noun
sokken|socks|موزے|moze|clothes|A1|noun
muts|cap|ٹوپی|topi|clothes|A1|noun
jurk|dress|فراک / لباس|frock / libas|clothes|A1|noun
rok|skirt|اسکرٹ|skirt|clothes|A1|noun
deur|door|دروازہ|darwaza|housing|A1|noun
raam|window|کھڑکی|khirki|housing|A1|noun
tafel|table|میز|mez|housing|A1|noun
stoel|chair|کرسی|kursi|housing|A1|noun
bed|bed|بستر|bistar|housing|A1|noun
bank|sofa / bank|صوفہ / بینک|sofa / bank|housing|A1|noun
keuken|kitchen|باورچی خانہ|bawarchi khana|housing|A1|noun
badkamer|bathroom|غسل خانہ|ghusal khana|housing|A1|noun
toilet|toilet|ٹوائلٹ|toilet|housing|A1|noun
vloer|floor|فرش|farsh|housing|A1|noun
muur|wall|دیوار|deewar|housing|A1|noun
dak|roof|چھت|chhat|housing|A1|noun
tuin|garden|باغ|bagh|housing|A1|noun
balkon|balcony|بالکونی|balcony|housing|A1|noun
straat|street|گلی / سڑک|gali / sarak|places|A1|noun
plein|square|چوک|chowk|places|A1|noun
park|park|پارک|park|places|A1|noun
centrum|center|مرکز|markaz|places|A1|noun
station|station|اسٹیشن|station|travel|A1|noun
halte|stop|اسٹاپ|stop|travel|A1|noun
auto|car|گاڑی|gari|travel|A1|noun
taxi|taxi|ٹیکسی|taxi|travel|A1|noun
tram|tram|ٹرام|tram|travel|A1|noun
metro|metro|میٹرو|metro|travel|A1|noun
vliegtuig|airplane|ہوائی جہاز|hawai jahaz|travel|A1|noun
boot|boat|کشتی|kashti|travel|A1|noun
kaartje|ticket|ٹکٹ|ticket|travel|A1|noun
reis|trip / journey|سفر|safar|travel|A1|noun
route|route|راستہ|rasta|travel|A1|noun
ingang|entrance|داخلہ|dakhila|places|A1|noun
uitgang|exit|باہر نکلنے کا راستہ|bahar nikalne ka rasta|places|A1|noun
lift|elevator|لفٹ|lift|places|A1|noun
trap|stairs|سیڑھیاں|seerrhiyan|places|A1|noun
supermarkt|supermarket|سپر مارکیٹ|supermarket|shopping|A1|noun
bakker|baker|نان بائی / بیکر|naan bai / baker|shopping|A1|noun
slager|butcher|قصاب|qasai|shopping|A1|noun
restaurant|restaurant|ریستوران|restaurant|food|A1|noun
café|cafe|کیفے|cafe|food|A1|noun
menu|menu|مینو|menu|food|A1|noun
ontbijt|breakfast|ناشتہ|nashta|food|A1|noun
lunch|lunch|دوپہر کا کھانا|dopehar ka khana|food|A1|noun
diner|dinner|رات کا کھانا|raat ka khana|food|A1|noun
koffie|coffee|کافی|coffee|food|A1|noun
thee|tea|چائے|chai|food|A1|noun
suiker|sugar|چینی|cheeni|food|A1|noun
zout|salt|نمک|namak|food|A1|noun
peper|pepper|کالی مرچ|kali mirch|food|A1|noun
olie|oil|تیل|tail|food|A1|noun
boter|butter|مکھن|makhan|food|A1|noun
kaas|cheese|پنیر|paneer|food|A1|noun
rijst|rice|چاول|chawal|food|A1|noun
kip|chicken|مرغی|murghi|food|A1|noun
vlees|meat|گوشت|gosht|food|A1|noun
vis|fish|مچھلی|machhli|food|A1|noun
ei|egg|انڈا|anda|food|A1|noun
groente|vegetable|سبزی|sabzi|food|A1|noun
fruit|fruit|پھل|phal|food|A1|noun
soep|soup|سوپ|soup|food|A1|noun
salade|salad|سلاد|salad|food|A1|noun
saus|sauce|چٹنی / ساس|chatni / sauce|food|A1|noun
maaltijd|meal|کھانا|khana|food|A1|noun
bord|plate|پلیٹ|plate|food|A1|noun
glas|glass|گلاس|glass|food|A1|noun
kopje|cup|کپ|cup|food|A1|noun
lepel|spoon|چمچ|chamach|food|A1|noun
vork|fork|کانٹا|kanta|food|A1|noun
mes|knife|چھری|chhuri|food|A1|noun
hoofd|head|سر|sar|body|A1|noun
haar|hair|بال|baal|body|A1|noun
gezicht|face|چہرہ|chehra|body|A1|noun
oog|eye|آنکھ|aankh|body|A1|noun
oor|ear|کان|kaan|body|A1|noun
neus|nose|ناک|naak|body|A1|noun
mond|mouth|منہ|munh|body|A1|noun
tand|tooth|دانت|daant|body|A1|noun
hand|hand|ہاتھ|haath|body|A1|noun
arm|arm|بازو|bazu|body|A1|noun
been|leg|ٹانگ|taang|body|A1|noun
voet|foot|پاؤں|paon|body|A1|noun
rug|back|پیٹھ|peeth|body|A1|noun
buik|belly|پیٹ|pait|body|A1|noun
hart|heart|دل|dil|body|A1|noun
bloed|blood|خون|khoon|body|A2|noun
pijn|pain|درد|dard|health|A1|noun
koorts|fever|بخار|bukhar|health|A1|noun
hoofdpijn|headache|سر درد|sar dard|health|A1|noun
hoest|cough|کھانسی|khansi|health|A1|noun
medicijn|medicine|دوا|dawa|health|A1|noun
recept|prescription / recipe|نسخہ|nuskha|health|A2|noun
zorg|care|دیکھ بھال|dekh bhal|health|A2|noun
les|lesson|سبق / کلاس|sabaq / class|education|A1|noun
klas|class|کلاس|class|education|A1|noun
boek|book|کتاب|kitab|education|A1|noun
schrift|notebook|کاپی|copy|education|A1|noun
pen|pen|قلم|qalam|education|A1|noun
potlood|pencil|پنسل|pencil|education|A1|noun
leraar|teacher male|استاد|ustaad|education|A1|noun
lerares|teacher female|استادنی|ustani|education|A1|noun
student|student|طالب علم|talib ilm|education|A1|noun
cursus|course|کورس|course|education|A2|noun
examen|exam|امتحان|imtihan|education|A2|noun
huiswerk|homework|گھر کا کام|ghar ka kaam|education|A1|noun
collega|colleague|ساتھی|sathi|work|A1|noun
baas|boss|مالک / باس|malik / boss|work|A1|noun
kantoor|office|دفتر|daftar|work|A1|noun
vergadering|meeting|میٹنگ|meeting|work|A2|noun
loon|wage|اجرت|ujrat|work|A2|noun
salaris|salary|تنخواہ|tankhwa|work|A2|noun
contract|contract|معاہدہ|muahida|work|A2|noun
formulier|form|فارم|form|government|A1|noun
handtekening|signature|دستخط|dastakhat|government|A2|noun
bewijs|proof|ثبوت|saboot|government|A2|noun
document|document|دستاویز|dastawez|government|A1|noun
loket|counter / desk|کاؤنٹر|counter|government|A2|noun
brief|letter|خط|khat|communication|A1|noun
pakket|package|پارسل|parcel|shopping|A1|noun
post|mail / post|ڈاک|daak|communication|A1|noun
bankpas|bank card|بینک کارڈ|bank card|money|A1|noun
pinpas|debit card|ڈیبٹ کارڈ|debit card|money|A1|noun
contant|cash|نقد|naqad|money|A1|adjective
korting|discount|رعایت|riayat|shopping|A1|noun
bon|receipt|رسید|raseed|shopping|A1|noun
kassa|cash register|کیش کاؤنٹر|cash counter|shopping|A1|noun
`
  .trim()
  .split('\n')
  .map((line) => line.trim())
  .filter(Boolean);

const urduDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
const dutchNumbers = [
  'nul',
  'een',
  'twee',
  'drie',
  'vier',
  'vijf',
  'zes',
  'zeven',
  'acht',
  'negen',
  'tien',
  'elf',
  'twaalf',
  'dertien',
  'veertien',
  'vijftien',
  'zestien',
  'zeventien',
  'achttien',
  'negentien'
];
const dutchTens = {
  20: 'twintig',
  30: 'dertig',
  40: 'veertig',
  50: 'vijftig',
  60: 'zestig',
  70: 'zeventig',
  80: 'tachtig',
  90: 'negentig'
};
const dutchOrdinals = [
  'eerste',
  'tweede',
  'derde',
  'vierde',
  'vijfde',
  'zesde',
  'zevende',
  'achtste',
  'negende',
  'tiende',
  'elfde',
  'twaalfde',
  'dertiende',
  'veertiende',
  'vijftiende',
  'zestiende',
  'zeventiende',
  'achttiende',
  'negentiende',
  'twintigste',
  'eenentwintigste',
  'tweeëntwintigste',
  'drieëntwintigste',
  'vierentwintigste',
  'vijfentwintigste',
  'zesentwintigste',
  'zevenentwintigste',
  'achtentwintigste',
  'negenentwintigste',
  'dertigste',
  'eenendertigste'
];

const numberWord = (number) => {
  if (number < 20) return dutchNumbers[number];
  if (number === 100) return 'honderd';
  const tens = Math.floor(number / 10) * 10;
  const ones = number % 10;
  if (ones === 0) return dutchTens[tens];
  return `${dutchNumbers[ones]}en${dutchTens[tens]}`;
};

const toUrduNumber = (number) =>
  String(number)
    .split('')
    .map((digit) => urduDigits[Number(digit)])
    .join('');

const generated = [];

const addGenerated = (entry) => {
  generated.push({
    ...entry,
    level: entry.level || 'A1',
    kind: entry.kind || 'noun'
  });
};

for (const line of rawWords) {
  const [dutch, english, urdu, romanUrdu, category, level, kind] = line.split('|');
  addGenerated({ dutch, english, urdu, romanUrdu, category, level, kind });
}

for (let number = 0; number <= 100; number += 1) {
  addGenerated({
    dutch: numberWord(number),
    english: String(number),
    urdu: toUrduNumber(number),
    romanUrdu: String(number),
    category: 'numbers',
    level: 'A1',
    kind: 'number'
  });
}

dutchOrdinals.forEach((dutch, index) => {
  const number = index + 1;
  addGenerated({
    dutch,
    english: `${number}${number === 1 ? 'st' : number === 2 ? 'nd' : number === 3 ? 'rd' : 'th'}`,
    urdu: `${toUrduNumber(number)}واں`,
    romanUrdu: `${number}wan`,
    category: 'numbers',
    level: 'A2',
    kind: 'number'
  });
});

const days = [
  ['maandag', 'Monday', 'پیر', 'peer'],
  ['dinsdag', 'Tuesday', 'منگل', 'mangal'],
  ['woensdag', 'Wednesday', 'بدھ', 'budh'],
  ['donderdag', 'Thursday', 'جمعرات', 'jumerat'],
  ['vrijdag', 'Friday', 'جمعہ', 'jumma'],
  ['zaterdag', 'Saturday', 'ہفتہ', 'hafta'],
  ['zondag', 'Sunday', 'اتوار', 'itwar']
];
const dayParts = [
  ['ochtend', 'morning', 'صبح', 'subah'],
  ['middag', 'afternoon', 'دوپہر', 'dopehar'],
  ['avond', 'evening', 'شام', 'shaam'],
  ['nacht', 'night', 'رات', 'raat']
];
const months = [
  ['januari', 'January', 'جنوری', 'january'],
  ['februari', 'February', 'فروری', 'february'],
  ['maart', 'March', 'مارچ', 'march'],
  ['april', 'April', 'اپریل', 'april'],
  ['mei', 'May', 'مئی', 'may'],
  ['juni', 'June', 'جون', 'june'],
  ['juli', 'July', 'جولائی', 'july'],
  ['augustus', 'August', 'اگست', 'august'],
  ['september', 'September', 'ستمبر', 'september'],
  ['oktober', 'October', 'اکتوبر', 'october'],
  ['november', 'November', 'نومبر', 'november'],
  ['december', 'December', 'دسمبر', 'december']
];
const relativeTimes = [
  ['gisteren', 'yesterday', 'کل گزرا ہوا دن', 'guzra hua kal'],
  ['eergisteren', 'the day before yesterday', 'پرسوں گزرا ہوا', 'parson guzra hua'],
  ['overmorgen', 'the day after tomorrow', 'پرسوں آنے والا', 'parson aane wala'],
  ['weekend', 'weekend', 'ہفتہ وار چھٹی', 'hafta war chhutti'],
  ['doordeweeks', 'on weekdays', 'ہفتے کے دنوں میں', 'hafte ke dinon mein'],
  ['vanavond', 'tonight', 'آج شام', 'aaj shaam'],
  ['vanochtend', 'this morning', 'آج صبح', 'aaj subah'],
  ['vanmiddag', 'this afternoon', 'آج دوپہر', 'aaj dopehar'],
  ['vannacht', 'tonight / last night', 'آج رات / گزشتہ رات', 'aaj raat / guzri raat'],
  ['nu', 'now', 'اب', 'ab'],
  ['later', 'later', 'بعد میں', 'baad mein'],
  ['binnenkort', 'soon', 'جلد', 'jald'],
  ['net', 'just now', 'ابھی ابھی', 'abhi abhi'],
  ['pas', 'only just', 'ابھی ہی', 'abhi hi'],
  ['elke dag', 'every day', 'ہر دن', 'har din'],
  ['elke week', 'every week', 'ہر ہفتے', 'har hafte'],
  ['elke maand', 'every month', 'ہر مہینے', 'har mahine']
];

for (const [dutch, english, urdu, romanUrdu] of days) {
  addGenerated({ dutch, english, urdu, romanUrdu, category: 'time', kind: 'noun' });
}
for (const [dutch, english, urdu, romanUrdu] of months) {
  addGenerated({ dutch, english, urdu, romanUrdu, category: 'time', kind: 'noun' });
}
for (const [dutch, english, urdu, romanUrdu] of relativeTimes) {
  addGenerated({ dutch, english, urdu, romanUrdu, category: 'time', kind: 'phrase' });
}
for (const [day, dayEnglish, dayUrdu, dayRoman] of days) {
  for (const [part, partEnglish, partUrdu, partRoman] of dayParts) {
    addGenerated({
      dutch: `${day}${part}`,
      english: `${dayEnglish} ${partEnglish}`,
      urdu: `${dayUrdu} کی ${partUrdu}`,
      romanUrdu: `${dayRoman} ki ${partRoman}`,
      category: 'time',
      level: 'A2',
      kind: 'noun'
    });
  }
}

const fruit = [
  ['appel', 'apple', 'سیب', 'seb', 'appel'],
  ['banaan', 'banana', 'کیلا', 'kela', 'bananen'],
  ['sinaasappel', 'orange', 'مالٹا', 'malta', 'sinaasappel'],
  ['mango', 'mango', 'آم', 'aam', 'mango'],
  ['peer', 'pear', 'ناشپاتی', 'nashpati', 'peren'],
  ['druif', 'grape', 'انگور', 'angoor', 'druiven'],
  ['aardbei', 'strawberry', 'اسٹرابیری', 'strawberry', 'aardbeien'],
  ['kers', 'cherry', 'چیری', 'cherry', 'kersen'],
  ['citroen', 'lemon', 'لیموں', 'lemo'],
  ['limoen', 'lime', 'لائم', 'lime'],
  ['ananas', 'pineapple', 'انناس', 'ananas'],
  ['perzik', 'peach', 'آڑو', 'aaru', 'perziken'],
  ['abrikoos', 'apricot', 'خوبانی', 'khubani', 'abrikozen'],
  ['kokosnoot', 'coconut', 'ناریل', 'nariyal', 'kokos'],
  ['watermeloen', 'watermelon', 'تربوز', 'tarbooz'],
  ['meloen', 'melon', 'خربوزہ', 'kharboza'],
  ['granaatappel', 'pomegranate', 'انار', 'anar', 'granaatappel'],
  ['framboos', 'raspberry', 'رسبیری', 'raspberry', 'frambozen'],
  ['bosbes', 'blueberry', 'بلیو بیری', 'blueberry', 'bosbessen'],
  ['kiwi', 'kiwi', 'کیوی', 'kiwi'],
  ['pruim', 'plum', 'آلو بخارا', 'aalu bukhara', 'pruimen'],
  ['vijg', 'fig', 'انجیر', 'anjeer', 'vijgen'],
  ['dadel', 'date fruit', 'کھجور', 'khajoor', 'dadels'],
  ['grapefruit', 'grapefruit', 'چکوترا', 'chakotra']
];
const fruitProducts = [
  ['sap', 'juice', 'کا رس', 'ka ras'],
  ['jam', 'jam', 'کا جام', 'ka jam'],
  ['taart', 'pie / cake', 'کا کیک', 'ka cake'],
  ['salade', 'salad', 'کا سلاد', 'ka salad'],
  ['yoghurt', 'yogurt', 'کا دہی', 'ka dahi'],
  ['ijs', 'ice cream', 'کی آئس کریم', 'ki ice cream']
];

for (const [dutch, english, urdu, romanUrdu] of fruit) {
  addGenerated({ dutch, english, urdu, romanUrdu, category: 'food', kind: 'noun' });
}
for (const [fruitDutch, fruitEnglish, fruitUrdu, fruitRoman, stem = fruitDutch] of fruit) {
  for (const [suffix, suffixEnglish, suffixUrdu, suffixRoman] of fruitProducts) {
    addGenerated({
      dutch: `${stem}${suffix}`,
      english: `${fruitEnglish} ${suffixEnglish}`,
      urdu: `${fruitUrdu}${suffixUrdu}`,
      romanUrdu: `${fruitRoman} ${suffixRoman}`,
      category: 'food',
      level: 'A2',
      kind: 'noun'
    });
  }
}

const vegetables = [
  ['tomaat', 'tomato', 'ٹماٹر', 'tamatar', 'tomaten'],
  ['aardappel', 'potato', 'آلو', 'aalu', 'aardappel'],
  ['ui', 'onion', 'پیاز', 'piyaz', 'uien'],
  ['wortel', 'carrot', 'گاجر', 'gajar', 'wortel'],
  ['komkommer', 'cucumber', 'کھیرا', 'kheera'],
  ['sla', 'lettuce', 'سلاد پتہ', 'salad patta'],
  ['spinazie', 'spinach', 'پالک', 'palak'],
  ['bloemkool', 'cauliflower', 'گوبھی', 'gobhi'],
  ['broccoli', 'broccoli', 'بروکلی', 'broccoli'],
  ['paprika', 'bell pepper', 'شملہ مرچ', 'shimla mirch'],
  ['champignon', 'mushroom', 'مشروم', 'mushroom', 'champignon'],
  ['knoflook', 'garlic', 'لہسن', 'lehsan'],
  ['gember', 'ginger', 'ادرک', 'adrak'],
  ['pompoen', 'pumpkin', 'کدو', 'kaddu'],
  ['courgette', 'zucchini', 'توری', 'tori'],
  ['aubergine', 'eggplant', 'بینگن', 'baingan'],
  ['erwt', 'pea', 'مٹر', 'matar', 'erwten'],
  ['boon', 'bean', 'لوبیا', 'lobia', 'bonen'],
  ['maïs', 'corn', 'مکئی', 'makai', 'maïs'],
  ['kool', 'cabbage', 'بند گوبھی', 'band gobhi']
];
const vegetableProducts = [
  ['soep', 'soup', 'کا سوپ', 'ka soup'],
  ['salade', 'salad', 'کا سلاد', 'ka salad'],
  ['saus', 'sauce', 'کی چٹنی', 'ki chatni'],
  ['puree', 'puree', 'کا بھرتا', 'ka bharta'],
  ['schotel', 'dish', 'کی ڈش', 'ki dish']
];

for (const [dutch, english, urdu, romanUrdu] of vegetables) {
  addGenerated({ dutch, english, urdu, romanUrdu, category: 'food', kind: 'noun' });
}
for (const [vegDutch, vegEnglish, vegUrdu, vegRoman, stem = vegDutch] of vegetables) {
  for (const [suffix, suffixEnglish, suffixUrdu, suffixRoman] of vegetableProducts) {
    addGenerated({
      dutch: `${stem}${suffix}`,
      english: `${vegEnglish} ${suffixEnglish}`,
      urdu: `${vegUrdu}${suffixUrdu}`,
      romanUrdu: `${vegRoman} ${suffixRoman}`,
      category: 'food',
      level: 'A2',
      kind: 'noun'
    });
  }
}

const sidedBodyParts = [
  ['hand', 'hand', 'ہاتھ', 'haath'],
  ['voet', 'foot', 'پاؤں', 'paon'],
  ['oog', 'eye', 'آنکھ', 'aankh'],
  ['oor', 'ear', 'کان', 'kaan'],
  ['arm', 'arm', 'بازو', 'bazu'],
  ['been', 'leg', 'ٹانگ', 'taang'],
  ['schouder', 'shoulder', 'کندھا', 'kandha'],
  ['knie', 'knee', 'گھٹنا', 'ghutna'],
  ['elleboog', 'elbow', 'کہنی', 'kohni'],
  ['wang', 'cheek', 'گال', 'gaal']
];

for (const [partDutch, partEnglish, partUrdu, partRoman] of sidedBodyParts) {
  addGenerated({
    dutch: `linker${partDutch}`,
    english: `left ${partEnglish}`,
    urdu: `بایاں ${partUrdu}`,
    romanUrdu: `baya ${partRoman}`,
    category: 'body',
    level: 'A2',
    kind: 'noun'
  });
  addGenerated({
    dutch: `rechter${partDutch}`,
    english: `right ${partEnglish}`,
    urdu: `دایاں ${partUrdu}`,
    romanUrdu: `daya ${partRoman}`,
    category: 'body',
    level: 'A2',
    kind: 'noun'
  });
}

const compounds = [
  ['bushalte', 'bus stop', 'بس اسٹاپ', 'bus stop', 'travel'],
  ['treinstation', 'train station', 'ٹرین اسٹیشن', 'train station', 'travel'],
  ['metrostation', 'metro station', 'میٹرو اسٹیشن', 'metro station', 'travel'],
  ['tramhalte', 'tram stop', 'ٹرام اسٹاپ', 'tram stop', 'travel'],
  ['buskaartje', 'bus ticket', 'بس ٹکٹ', 'bus ticket', 'travel'],
  ['treinkaartje', 'train ticket', 'ٹرین ٹکٹ', 'train ticket', 'travel'],
  ['metroticket', 'metro ticket', 'میٹرو ٹکٹ', 'metro ticket', 'travel'],
  ['retourtje', 'return ticket', 'واپسی ٹکٹ', 'wapsi ticket', 'travel'],
  ['enkeltje', 'one-way ticket', 'ایک طرفہ ٹکٹ', 'aik tarfa ticket', 'travel'],
  ['fietsroute', 'cycling route', 'سائیکل راستہ', 'cycle rasta', 'travel'],
  ['fietspad', 'bike lane', 'سائیکل لین', 'cycle lane', 'travel'],
  ['zebrapad', 'crosswalk', 'زیبرا کراسنگ', 'zebra crossing', 'travel'],
  ['verkeerslicht', 'traffic light', 'ٹریفک لائٹ', 'traffic light', 'travel'],
  ['rotonde', 'roundabout', 'چوک / گول چکر', 'chowk / gol chakkar', 'travel'],
  ['parkeerplaats', 'parking place', 'پارکنگ جگہ', 'parking jagah', 'travel'],
  ['tankstation', 'gas station', 'پیٹرول پمپ', 'petrol pump', 'travel'],
  ['huisnummer', 'house number', 'گھر نمبر', 'ghar number', 'housing'],
  ['slaapkamer', 'bedroom', 'سونے کا کمرہ', 'sone ka kamra', 'housing'],
  ['woonkamer', 'living room', 'بیٹھک', 'baithak', 'housing'],
  ['eetkamer', 'dining room', 'کھانے کا کمرہ', 'khane ka kamra', 'housing'],
  ['keukentafel', 'kitchen table', 'باورچی خانے کی میز', 'bawarchi khane ki mez', 'housing'],
  ['badkamerdeur', 'bathroom door', 'غسل خانے کا دروازہ', 'ghusal khane ka darwaza', 'housing'],
  ['voordeur', 'front door', 'سامنے کا دروازہ', 'samne ka darwaza', 'housing'],
  ['achterdeur', 'back door', 'پچھلا دروازہ', 'pichhla darwaza', 'housing'],
  ['sleutelbos', 'key ring', 'چابیوں کا گچھا', 'chabiyon ka guchha', 'housing'],
  ['huurcontract', 'rental contract', 'کرائے کا معاہدہ', 'kiraye ka muahida', 'housing'],
  ['huurprijs', 'rent price', 'کرائے کی قیمت', 'kiraye ki qeemat', 'housing'],
  ['borgsom', 'deposit', 'ضمانتی رقم', 'zamanati raqam', 'housing'],
  ['zorgpas', 'health insurance card', 'صحت بیمہ کارڈ', 'sehat beema card', 'health'],
  ['huisarts', 'general practitioner', 'فیملی ڈاکٹر', 'family doctor', 'health'],
  ['tandarts', 'dentist', 'دانتوں کا ڈاکٹر', 'daanton ka doctor', 'health'],
  ['spoedpost', 'urgent care post', 'فوری علاج مرکز', 'fori ilaj markaz', 'health'],
  ['noodgeval', 'emergency', 'ایمرجنسی', 'emergency', 'health'],
  ['buikpijn', 'stomachache', 'پیٹ درد', 'pait dard', 'health'],
  ['keelpijn', 'sore throat', 'گلے کا درد', 'gale ka dard', 'health'],
  ['rugpijn', 'back pain', 'کمر درد', 'kamar dard', 'health'],
  ['tandpijn', 'toothache', 'دانت درد', 'daant dard', 'health'],
  ['oorpijn', 'earache', 'کان درد', 'kaan dard', 'health'],
  ['ziekmelding', 'sick report', 'بیماری کی اطلاع', 'beemari ki ittila', 'health'],
  ['bankrekening', 'bank account', 'بینک اکاؤنٹ', 'bank account', 'money'],
  ['rekeningnummer', 'account number', 'اکاؤنٹ نمبر', 'account number', 'money'],
  ['betaalpas', 'payment card', 'ادائیگی کارڈ', 'adaigi card', 'money'],
  ['spaarrekening', 'savings account', 'بچت اکاؤنٹ', 'bachat account', 'money'],
  ['geldautomaat', 'ATM', 'اے ٹی ایم', 'ATM', 'money'],
  ['pincode', 'PIN code', 'پن کوڈ', 'PIN code', 'money'],
  ['wisselgeld', 'change money', 'باقی پیسے', 'baqi paise', 'money'],
  ['boodschappenlijst', 'shopping list', 'خریداری فہرست', 'khareedari fehrist', 'shopping'],
  ['winkelmandje', 'shopping basket', 'خریداری ٹوکری', 'khareedari tokri', 'shopping'],
  ['winkelwagen', 'shopping cart', 'خریداری گاڑی', 'khareedari gari', 'shopping'],
  ['aanbieding', 'special offer', 'خصوصی رعایت', 'khusoosi riayat', 'shopping'],
  ['uitverkoop', 'sale', 'سیل', 'sale', 'shopping'],
  ['klantenservice', 'customer service', 'کسٹمر سروس', 'customer service', 'shopping'],
  ['openingstijd', 'opening time', 'کھلنے کا وقت', 'khulne ka waqt', 'shopping'],
  ['sluitingstijd', 'closing time', 'بند ہونے کا وقت', 'band hone ka waqt', 'shopping'],
  ['werkkleding', 'work clothes', 'کام کے کپڑے', 'kaam ke kapre', 'work'],
  ['werktijd', 'working time', 'کام کا وقت', 'kaam ka waqt', 'work'],
  ['werkdag', 'workday', 'کام کا دن', 'kaam ka din', 'work'],
  ['werkgever', 'employer', 'آجر', 'aajir', 'work'],
  ['werknemer', 'employee', 'ملازم', 'mulazim', 'work'],
  ['pauze', 'break', 'وقفہ', 'waqfa', 'work'],
  ['lunchpauze', 'lunch break', 'دوپہر کھانے کا وقفہ', 'dopehar khane ka waqfa', 'work'],
  ['dienstrooster', 'work schedule', 'ڈیوٹی شیڈول', 'duty schedule', 'work'],
  ['taalcursus', 'language course', 'زبان کا کورس', 'zaban ka course', 'education'],
  ['taalschool', 'language school', 'زبان کا اسکول', 'zaban ka school', 'education'],
  ['lesboek', 'textbook', 'درسی کتاب', 'darsi kitab', 'education'],
  ['woordenlijst', 'word list', 'الفاظ کی فہرست', 'alfaz ki fehrist', 'education'],
  ['uitspraak', 'pronunciation', 'تلفظ', 'talaffuz', 'education'],
  ['grammatica', 'grammar', 'گرامر', 'grammar', 'education'],
  ['oefening', 'exercise', 'مشق', 'mashq', 'education'],
  ['luisteroefening', 'listening exercise', 'سننے کی مشق', 'sunne ki mashq', 'education'],
  ['spreekoefening', 'speaking exercise', 'بولنے کی مشق', 'bolne ki mashq', 'education'],
  ['gemeentehuis', 'town hall', 'بلدیہ دفتر', 'baldia daftar', 'government'],
  ['belastingdienst', 'tax office', 'ٹیکس دفتر', 'tax daftar', 'government'],
  ['aanvraag', 'application', 'درخواست', 'darkhwast', 'government'],
  ['aanmeldformulier', 'registration form', 'رجسٹریشن فارم', 'registration form', 'government'],
  ['identiteitsbewijs', 'identity document', 'شناختی دستاویز', 'shanakhti dastawez', 'government'],
  ['rijbewijs', 'driving license', 'ڈرائیونگ لائسنس', 'driving license', 'government'],
  ['bsn-nummer', 'citizen service number', 'بی ایس این نمبر', 'BSN number', 'government'],
  ['postcode', 'postal code', 'پوسٹ کوڈ', 'post code', 'government'],
  ['gezinssituatie', 'family situation', 'خاندانی حالت', 'khandani halat', 'government'],
  ['burgerlijke staat', 'marital status', 'ازدواجی حیثیت', 'azdawaji haisiyat', 'government']
];

for (const [dutch, english, urdu, romanUrdu, category] of compounds) {
  addGenerated({ dutch, english, urdu, romanUrdu, category, level: 'A2', kind: 'noun' });
}

const makeExample = ({ dutch, english, urdu, kind }) => {
  if (kind === 'phrase') {
    return {
      exampleDutch: dutch.charAt(0).toUpperCase() + dutch.slice(1) + '.',
      exampleEnglish: english.charAt(0).toUpperCase() + english.slice(1) + '.',
      exampleUrdu: urdu.endsWith('۔') ? urdu : `${urdu}۔`
    };
  }

  if (kind === 'verb') {
    return {
      exampleDutch: `Ik wil ${dutch}.`,
      exampleEnglish: `I want ${english.replace(/^to /, 'to ')}.`,
      exampleUrdu: 'میں یہ کام کرنا چاہتا ہوں.'
    };
  }

  if (kind === 'adjective') {
    return {
      exampleDutch: `Dat is ${dutch}.`,
      exampleEnglish: `That is ${english}.`,
      exampleUrdu: 'یہ ایسا ہے.'
    };
  }

  return {
    exampleDutch: `Ik gebruik het woord ${dutch} vandaag.`,
    exampleEnglish: `I use the word "${english}" today.`,
    exampleUrdu: 'میں آج یہ لفظ استعمال کرتا ہوں.'
  };
};

const categoryPriority = new Map(
  [
    'conversation',
    'questions',
    'grammar',
    'verbs',
    'adjectives',
    'daily life',
    'time',
    'travel',
    'housing',
    'health',
    'shopping',
    'money',
    'work',
    'education',
    'government',
    'communication',
    'technology',
    'people',
    'family',
    'clothes',
    'places',
    'directions',
    'body',
    'numbers',
    'food'
  ].map((category, index) => [category, index])
);

const orderedGenerated = generated
  .map((entry, index) => ({ ...entry, sourceIndex: index }))
  .sort((a, b) => {
    const aPriority = categoryPriority.get(a.category) ?? 999;
    const bPriority = categoryPriority.get(b.category) ?? 999;

    if (aPriority !== bPriority) {
      return aPriority - bPriority;
    }

    return a.sourceIndex - b.sourceIndex;
  });

const existing = JSON.parse(await readFile(dictionaryPath, 'utf8'));
const base = existing.slice(0, BASE_ENTRY_COUNT);
const seen = new Set(base.map((entry) => entry.dutch.toLocaleLowerCase('nl-NL')));
const dailyWords = [];

for (const entry of orderedGenerated) {
  const dutch = entry.dutch.trim();
  const key = dutch.toLocaleLowerCase('nl-NL');

  if (seen.has(key)) {
    continue;
  }

  seen.add(key);
  dailyWords.push({
    id: BASE_ENTRY_COUNT + dailyWords.length + 1,
    dutch,
    english: entry.english.trim(),
    urdu: entry.urdu.trim(),
    romanUrdu: entry.romanUrdu.trim(),
    level: entry.level,
    category: entry.category,
    ...makeExample({ ...entry, dutch })
  });

  if (dailyWords.length === DAILY_ENTRY_TARGET) {
    break;
  }
}

if (dailyWords.length !== DAILY_ENTRY_TARGET) {
  throw new Error(`Expected ${DAILY_ENTRY_TARGET} daily words, generated ${dailyWords.length}.`);
}

const nextDictionary = [...base, ...dailyWords].map((entry, index) => ({
  ...entry,
  id: index + 1
}));

for (const entry of nextDictionary) {
  for (const field of [
    'id',
    'dutch',
    'english',
    'urdu',
    'romanUrdu',
    'level',
    'category',
    'exampleDutch',
    'exampleEnglish',
    'exampleUrdu'
  ]) {
    if (entry[field] === undefined || entry[field] === '') {
      throw new Error(`Missing ${field} for entry ${JSON.stringify(entry)}`);
    }
  }
}

await writeFile(dictionaryPath, `${JSON.stringify(nextDictionary, null, 2)}\n`);
console.log(`Wrote ${nextDictionary.length} entries (${dailyWords.length} added).`);
