// The word list Letter Loot accepts: common English words, 3 to 7 letters.
// Kept as one string and split at load; every entry is a real word a player
// can reasonably know, so a rack almost always holds a play.
const WORD_TEXT = `
ace act add age ago aid aim air ale all and ant ape apt arc are arm art ash ask ate awe axe
bad bag bar bat bay bed bee beg bet bid big bin bit bow box boy bud bug bun bus but buy
cab can cap car cat cob cod cog con cow cry cub cue cup cut dad dam day den dew did die dig
dim dip dog dot dry dub due dug ear eat ebb eel egg ego elm end era eve eye fan far fat fee
few fig fin fir fit fix flu fly fog for fox fun fur gag gap gas gem get gig gin got gum gun
gut guy ham has hat hay hen her hey hid him hip his hit hog hop hot how hub hue hug hum hut
ice ill ink inn ion jam jar jaw joy jug jut keg ken key kid kin kit lab lad lag lap law lay
leg let lid lie lip lit log lot low mad man map mar mat may men met mix mob mom mop mud mug
mum nap net new nil nod nor not now nut oak oar oat odd off oil old one opt orb ore our out
owl own pad pal pan par pat paw pay pea pen per pet pie pig pin pit pod pop pot pry pub pun
pup put rag ram ran rat raw ray red rib rid rig rim rip rob rod rot row rub rug rum run rut
sad sag sap sat saw say sea see set sew she shy sin sip sir sit six ski sky sly sob sod son
sow soy spa spy sty sub sue sum sun tab tag tan tap tar tea ten the tie tin tip toe ton top
tow toy try tub tug two use van vet via vow war was wax way web wed wet who why wig win wit
wok won wow yam yap yep yes yet you zip zoo
able acid aged also area army away baby back bake ball band bank bare bark barn base bass
bath beam bean bear beat beef been beer bell belt bend bent best beta bill bird bite blew
blow blue boat body boil bold bolt bomb bond bone book boom boot bore born both bout bowl
bulk bull bump burn bury bush busy cafe cage cake call calm came camp cane cape card care
cart case cash cast cave cell cent chap char chat chef chew chin chip chop city clad clam
clan clap claw clay clip club clue coal coat code coil coin cold colt come cone cook cool
cope copy cord core corn cost cozy crab crew crop crow cube cure curl cute damp dare dark
dart dash data date dawn dead deal dear debt deck deed deep deer dell demo dent deny desk
dial dice died diet dime dine ding dirt dish dive dock does doge doll dome done doom door
dose doted dove down doze drag draw drew drip drop drum dual duck dude duel duke dull dump
dune dusk dust duty each eager eagle early earn earth ease east easy eaten edge edit eggs
eight elbow elder elect elite else email ember empty enact endow enemy enjoy enter entry
equal equip error essay ethic even event every exact exam excel except exile exist exit
extra face fact fade fail fair faith fall false fame fancy farce fare farm fashion fast fate
fate fear feast feat feed feel feet fell felt fence ferry fetch fever fiber fiction field
fierce fifteen fifth fifty fight figure file fill film final finance find fine finger finish
fire firm first fiscal fish fit fitness fix flame flash flat flavor flee fleet flesh flex
flight float flood floor flour flow fluent fluid fly foam focus fog fold folk follow fond
food fool foot for force forecast forest forget form formal former forth fortune forum forward
found frame free freeze frequent fresh friend frog from front frost fruit fuel full fun fund
funny future gain game gap garden gas gate gather gave gear gem gender gene general genius
gentle genuine gesture get ghost giant gift girl give glad glance glass gleam glide global
glory glove glow goal goat god gold golf gone good govern grab grace grade grain grand grant
grape graph grasp grass grateful grave gray great green greet grid grief grin grip grocery
ground group grow growth guard guess guest guide guilt guitar gun habit half hall hand handle
hang happen happy hard harm harvest hat hate have hazard head heal health hear heart heat
heavy height hello help hence her herb here hero hidden high hill hint hire his history hit
hobby hold hole holiday hollow holy home honest honor hook hope horizon horn horse host hotel
hour house huge human humor hunt hurry hurt husband ice icon idea ideal idle ignore ill image
imagine impact import impose improve inch income indeed index indoor infant info initial
injury inner input insect inside insight insist inspire install instance instead instrument
insult intact intake intend intense intent interest internal into invent invest invite involve
iron island issue item itself jacket jail jazz jeans jet job join joint joke journal journey
joy judge juice jump jungle junior jury just keen keep key kick kid kill kind king kiss kit
kitchen knee knew knife knock know lab label labor lack ladder lady lake lamp land lane lap
large last late laugh law lawn layer lazy lead leaf league lean learn least leather leave
lecture left leg legal lemon lend length lens less lesson let level liar liberal liberty
library license lid lie life lift light like likely limb limit line link lion lip liquid list
listen little live load loan local locate lock log logic lonely long look loose lord lose loss
lot loud love low luck lunch lung machine mad magazine magic mail main major make male mall
man manage manner manual many map march margin mark market marriage married marry mask mass
master match mate math matter may maybe mayor meal mean measure meat media medical meet
member memory mental mention menu mere merit mess metal method middle might mild mile milk
mill mind mine minor minute mirror miss mission mistake mix mode model modern modest moment
money month mood moon moral more morning most mother motion motor mount mouse mouth move
movie much mud muscle museum music must my myth nail name narrow nation native natural nature
near neat necessary neck need negative neglect neither nerve nest net network neutral never
new news next nice night nine no noble nod noise none nor normal north nose note nothing
notice notion novel now nuclear number nurse nut oak object oblige obtain obvious occasion
occupy occur ocean odd off offer officer official often oil old on once one only onto open
opera opinion oppose option or oral orbit order organ origin other ought our out outcome outer
output outside oven over owe own owner pace pack page pain paint pair palace pale panel panic
paper parade parent park part party pass past path patient pattern pause pay peace peak pen
pencil people pepper per perfect perform perhaps period permit person pet phase phone photo
phrase physical piano pick picture piece pig pilot pin pink pipe pitch place plain plan plane
planet plant plastic plate play pleasant please pleasure plenty plot plus pocket poem poet
point pole police policy polish political poll pool poor pop popular population port pose
position positive possess possible post pot potato potential pound pour powder power praise
pray precise predict prefer prepare present president press pressure pretty prevent price
pride priest primary prime prince print prior prison private prize probably problem proceed
process produce product profile profit program progress project promise prompt proof proper
propose protect proud prove provide public pull pulse pump punch pupil purchase pure purple
purpose push put quality quarter queen question quick quiet quite race radio rail rain raise
range rank rapid rare rate rather raw reach react read ready real reason recall receive
recent recipe recognize record red reduce refer reflect reform refuse regard region regret
regular relate relax release relevant relief rely remain remark remember remind remote remove
rent repair repeat replace reply report represent republic request require rescue research
resist resolve resort resource respect respond response rest result retain retire return
reveal revenue review reward rice rich ride right ring rise risk river road rock role roll
roof room root rope rough round route row royal rub rude rule run rural rush sad safe sail
salad salary sale salt same sample sand satisfy save say scale scan scare scene scheme school
science scope score scout scrap screen screw sea seal search season seat second secret
section secure see seed seek seem segment select self sell send senior sense sentence
separate series serious serve session set settle seven several severe shade shake shall
shame shape share sharp she sheep sheet shelf shell shelter shift shine ship shirt shock
shoe shoot shop shore short shot should shoulder shout show shower shut shy sick side sigh
sight sign signal silent silk silver similar simple since sing single sink sir sister sit
site situation six size ski skill skin skirt sky slave sleep slice slide slight slim slip
slope slow small smart smell smile smoke smooth snake snap snow so soap soccer social sock
soda soft soil solar solid solution solve some son song soon sorry sort soul sound soup
source south space spare speak special species specific speech speed spell spend sphere
spill spin spirit split spoke sport spot spread spring square squeeze stable staff stage
stain stair stake stand star start state station stay steady steak steal steam steel steep
steer stem step stick still sting stock stomach stone stop store storm story stove straight
strange stream street stress stretch strict strike string strip stroke strong struggle student
study stuff stupid style subject submit succeed such sudden suffer sugar suggest suit suite
summer sun super supply support suppose sure surface surprise surround survey survive suspect
swear sweep sweet swim swing switch symbol system table tackle tail take tale talk tall tank
tap tape target task taste tax tea teach team tear tech tell temp ten tend tennis tent term
test text than thank that the their them theme then there these they thick thin thing think
third this those though thought thousand threat three throat through throw thumb thus ticket
tide tie tight tile till time tin tiny tip tire title to today toe together toilet tomato
tomorrow ton tone tongue tonight too tool tooth top topic total touch tough tour toward towel
tower town toy trace track trade train travel tray treat tree trend trial tribe trick tried
trip troop trouble truck true truly trunk trust truth try tube tune turn twelve twenty twice
twin two type ugly ultimate unable uncle under union unit unite unity until up upon upper
upset urban urge us use used useful user usual valley value van vary vast vegetable vehicle
venture verb very via victim victory video view village visit visual vital voice volume vote
wait wake walk wall want war warm warn wash waste watch water wave way we weak wealth wear
weather web wedding week weekend weigh welcome well west wet what wheel when where which
while white who whole whose why wide wife wild will win wind window wine wing winner winter
wipe wire wisdom wise wish with within without witness wolf woman wonder wood wool word work
world worry worth would wound wrap write writer wrong yard year yellow yes yet yield you
young your youth zero zone zoo
about above abuse actor acute adapt admit adopt adult after again agent agree ahead alarm
album alert alike alive allow alloy alone aloud alpha alter amber amend among ample amuse
angel anger angle angry animal ankle apart apple apply apron aptly area arena argue arise
armed armor aroma array arrow aside asset assign assist assume assure athlete atlas attic
audit author autumn avenue average avoid awake award aware awful awkward axis bacon badge
baker balance bamboo banana banner barber bargain barrel barrier basket battle beach beacon
beast beauty become before behalf behave behind belief belong below belt bench bend benefit
beside best bet better beyond bible bid big bike bill billion bind bird birth birthday bit
bite black blade blame blank blast blend bless blind block blood blow blue board boat body
boil bold bolt bomb bond bone bonus book boost boot border boring born borrow boss both
bottle bottom bought bounce bound bowl box boy brain branch brave bread break breath breeze
brick bridge brief bright bring broad broke brother brown brush bubble budget build bullet
bunch burden burn burst bury bus bush business busy but butter button buy buyer buzz
cabin cable cage cake call calm camera camp can canal cancer candle cap capable capital
captain capture car carbon card care career careful carpet carry cart case cash cast castle
cat catch cattle cause cease ceiling celebrate cell cent center century certain chain chair
chalk chance change channel chaos chapter charge charity chart chase cheap check cheese
chemical chest chicken chief child chill chip chocolate choice choose church circle cite
citizen city civil claim class clean clear clerk clever click client climate climb clock
close cloth cloud club coach coal coast coat code coffee coin cold collapse colleague collect
college color column combine come comfort command comment common company compare compete
complete complex component compose compound concern concert conclude condition conduct
conference confidence confirm conflict congress connect consider consist constant consult
contact contain content contest context contract control cook cool cope copy core corn
corner correct cost cotton couch could count county couple course court cover crack craft
crash crazy cream create credit crew crime crisis crisp criteria critic crop cross crowd
crucial cruel cruise crush cry culture cup cure curious current curtain curve custom cut
cycle daily damage dance danger dare dark data date daughter dawn day dead deal dear death
debate debt decade decide decision deep deer defeat defend define degree delay deliver
demand demo dense deny depart depend deposit depth deputy derive describe desert design
desire desk despite detail detect develop device devote diagram dial diamond diary dice
die diet differ difficult dig digital dinner direct dirty discover discuss disease dish
dismiss display distance distinct ditch dive divide divorce do doctor document dog dollar
domain donate done door dose double doubt down dozen draft drag drain drama draw dream
dress drift drink drive drop drum dry duck due dull dump during dust duty each eager ear
early earn earth ease east easy eat echo edge edit educate effect effort egg either elbow
elder elect elegant element elephant elite else email embark emerge emotion employ empty
enable end enemy energy engage engine enjoy enough ensure enter entire entry equal equip
error escape essay essence estate estimate ethics even event every evidence evil exact
exam example exceed except exchange excite excuse exercise exist exit expand expect
expense expert explain explode export expose express extend extra extreme eye fabric face
fact factor fail fair faith fall false family famous fan fancy far farm fashion fast fat
fate father fault favor fear feather feature fee feed feel fellow fence fever few fiber
fiction field fierce fifth fifty fight figure file fill film final finance find fine finger
finish fire firm first fiscal fish fit fitness fix flag flame flash flat flavor flee fleet
flesh flex flight float flood floor flour flow fluid fly foam focus fog fold folk follow
fond food fool foot for force forecast forest forget form formal former forth fortune forum
forward found frame free freeze frequent fresh friend frog from front frost fruit fuel full
fun fund funny future gain game gap garden gas gate gather gave gear gem gender gene general
genius gentle genuine gesture get ghost giant gift girl give glad glance glass gleam glide
global glory glove glow goal goat god gold golf gone good govern grab grace grade grain grand
grant grape graph grasp grass grateful grave gray great green greet grid grief grin grip
grocery ground group grow growth guard guess guest guide guilt guitar gun habit half hall
hand handle hang happen happy hard harm harvest hat hate have hazard head heal health hear
heart heat heavy height hello help hence her herb here hero hidden high hill hint hire his
history hit hobby hold hole holiday hollow holy home honest honor hook hope horizon horn
horse host hotel hour house huge human humor hunt hurry hurt husband ice icon idea ideal
idle ignore ill image imagine impact import impose improve inch income indeed index indoor
infant info initial injury inner input insect inside insight insist inspire install instance
instead instrument insult intact intake intend intense intent interest internal into invent
invest invite involve iron island issue item itself jacket jail jazz jeans jet job join
joint joke journal journey joy judge juice jump jungle junior jury just keen keep key kick
kid kill kind king kiss kitchen knee knew knife knock know lab label labor lack ladder lady
lake lamp land lane lap large last late laugh law lawn layer lazy lead leaf league lean learn
least leather leave lecture left leg legal lemon lend length lens less lesson let level liar
liberal liberty library license lid lie life lift light like likely limb limit line link lion
lip liquid list listen little live load loan local locate lock log logic lonely long look
loose lord lose loss lot loud love low luck lunch lung machine mad magazine magic mail main
major make male mall man manage manner manual many map march margin mark market marriage
married marry mask mass master match mate math matter may maybe mayor meal mean measure meat
media medical meet member memory mental mention menu mere merit mess metal method middle
might mild mile milk mill mind mine minor minute mirror miss mission mistake mix mode model
modern modest moment money month mood moon moral more morning most mother motion motor mount
mouse mouth move movie much mud muscle museum music must myth nail name narrow nation native
natural nature near neat necessary neck need negative neglect neither nerve nest net network
neutral never new news next nice night nine noble nod noise none normal north nose note
nothing notice notion novel now nuclear number nurse nut object oblige obtain obvious occasion
occupy occur ocean odd offer officer official often oil old once one only onto open opera
opinion oppose option oral orbit order organ origin other ought our outcome outer output
outside oven over owe own owner pace pack page pain paint pair palace pale panel panic paper
parade parent park part party pass past path patient pattern pause pay peace peak pen pencil
people pepper perfect perform perhaps period permit person pet phase phone photo phrase
physical piano pick picture piece pig pilot pin pink pipe pitch place plain plan plane planet
plant plastic plate play pleasant please pleasure plenty plot plus pocket poem poet point pole
police policy polish political poll pool poor popular population port pose position positive
possess possible post potato potential pound pour powder power praise pray precise predict
prefer prepare present president press pressure pretty prevent price pride priest primary
prime prince print prior prison private prize probably problem proceed process produce product
profile profit program progress project promise prompt proof proper propose protect proud
prove provide public pull pulse pump punch pupil purchase pure purple purpose push put
quality quarter queen question quick quiet quite race radio rail rain raise range rank rapid
rare rate rather raw reach react read ready real reason recall receive recent recipe recognize
record red reduce refer reflect reform refuse regard region regret regular relate relax
release relevant relief rely remain remark remember remind remote remove rent repair repeat
replace reply report represent republic request require rescue research resist resolve resort
resource respect respond response rest result retain retire return reveal revenue review
reward rice rich ride right ring rise risk river road rock role roll roof room root rope
rough round route row royal rub rude rule run rural rush sad safe sail salad salary sale
salt same sample sand satisfy save say scale scan scare scene scheme school science scope
score scout scrap screen screw sea seal search season seat second secret section secure see
seed seek seem segment select self sell send senior sense sentence separate series serious
serve session set settle seven several severe shade shake shall shame shape share sharp she
sheep sheet shelf shell shelter shift shine ship shirt shock shoe shoot shop shore short shot
should shoulder shout show shower shut shy sick side sigh sight sign signal silent silk
silver similar simple since sing single sink sir sister sit site situation six size ski
skill skin skirt sky slave sleep slice slide slight slim slip slope slow small smart smell
smile smoke smooth snake snap snow soap soccer social sock soda soft soil solar solid solution
solve some son song soon sorry sort soul sound soup source south space spare speak special
species specific speech speed spell spend sphere spill spin spirit split spoke sport spot
spread spring square squeeze stable staff stage stain stair stake stand star start state
station stay steady steak steal steam steel steep steer stem step stick still sting stock
stomach stone stop store storm story stove straight strange stream street stress stretch
strict strike string strip stroke strong struggle student study stuff stupid style subject
submit succeed such sudden suffer sugar suggest suit suite summer sun super supply support
suppose sure surface surprise surround survey survive suspect swear sweep sweet swim swing
switch symbol system table tackle tail take tale talk tall tank tap tape target task taste
tax tea teach team tear tech tell temp ten tend tennis tent term test text than thank that
their them theme then there these they thick thin thing think third this those though thought
thousand threat three throat through throw thumb thus ticket tide tie tight tile till time
tin tiny tip tire title today toe together toilet tomato tomorrow ton tone tongue tonight
too tool tooth top topic total touch tough tour toward towel tower town toy trace track trade
train travel tray treat tree trend trial tribe trick tried trip troop trouble truck true truly
trunk trust truth try tube tune turn twelve twenty twice twin two type ugly ultimate unable
uncle under union unit unite unity until upon upper upset urban urge use used useful user
usual valley value van vary vast vegetable vehicle venture verb very via victim victory
video view village visit visual vital voice volume vote wait wake walk wall want war warm
warn wash waste watch water wave way weak wealth wear weather web wedding week weekend weigh
welcome well west wet what wheel when where which while white who whole whose why wide wife
wild will win wind window wine wing winner winter wipe wire wisdom wise wish with within
without witness wolf woman wonder wood wool word work world worry worth would wound wrap
write writer wrong yard year yellow yes yet yield you young your youth zero zone
quiz queue quote quest quay quid quilt quill quirk zebra zigzag oxygen yacht yoga yolk yeast
yawn yearn yeti yodel joker jolly xenon waltz womb wreck wrist
`;

export const WORDS = [...new Set(WORD_TEXT.split(/\s+/).filter((w) => w.length >= 3 && w.length <= 7))];
export const WORD_SET = new Set(WORDS);

/** True when the word is in the list. */
export function isWord(word) {
  return WORD_SET.has(word);
}

/**
 * True when `word` can be spelled from `letters` (each tile used at most once).
 * `letters` is an array of single-letter strings.
 */
export function formable(word, letters) {
  const pool = [...letters];
  for (const ch of word) {
    const at = pool.indexOf(ch);
    if (at === -1) return false;
    pool.splice(at, 1);
  }
  return true;
}
