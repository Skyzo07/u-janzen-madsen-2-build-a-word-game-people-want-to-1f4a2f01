// words.js — the word list for The Vowel Heist.
// Every word is a common English word, 4-9 letters, holding at least one of
// A E I O U (the thief only steals those five). No proper nouns, no hyphens,
// nothing a player could not guess from its consonant skeleton.
// Words are grouped by length so the engine can ramp difficulty by round.

export const WORDS_4 = [
  'ABLE', 'ACID', 'ACRE', 'AGED', 'AIDE', 'ALSO', 'APEX', 'ARCH', 'AREA', 'ARMY',
  'ATOM', 'AUNT', 'AUTO', 'AVID', 'AWAY', 'AXIS', 'BABY', 'BACK', 'BAKE', 'BALD',
  'BALL', 'BAND', 'BARE', 'BARN', 'BASE', 'BATH', 'BEAM', 'BEAN', 'BEAR', 'BEAT',
  'BEEF', 'BEER', 'BELL', 'BELT', 'BEND', 'BENT', 'BEST', 'BIKE', 'BIRD', 'BITE',
  'BLEW', 'BLOW', 'BLUE', 'BOAT', 'BODY', 'BOIL', 'BOLD', 'BOLT', 'BOMB', 'BOND',
  'BONE', 'BOOK', 'BOOM', 'BOOT', 'BORN', 'BOSS', 'BOTH', 'BOWL', 'BULB', 'BULK',
  'BUMP', 'BURN', 'BUSH', 'BUSY', 'CAKE', 'CALM', 'CAME', 'CAMP', 'CANE', 'CAPE',
  'CARD', 'CARE', 'CART', 'CASE', 'CASH', 'CAST', 'CAVE', 'CELL', 'CHIP', 'CHOP',
  'CITY', 'CLAW', 'CLAY', 'CLUB', 'CLUE', 'COAT', 'CODE', 'COIN', 'COLD', 'COMB',
  'COME', 'COOK', 'COOL', 'COPE', 'COPY', 'CORD', 'CORE', 'CORK', 'CORN', 'COST',
  'COZY', 'CRAB', 'CREW', 'CRIB', 'CROP', 'CROW', 'CUBE', 'CURE', 'CURL', 'DARK',
  'DARN', 'DART', 'DASH', 'DATE', 'DAWN', 'DEAD', 'DEAL', 'DEAR', 'DEBT', 'DECK',
  'DEED', 'DEEP', 'DEER', 'DEMO', 'DENT', 'DESK', 'DIAL', 'DICE', 'DIED', 'DIET',
  'DIME', 'DINE', 'DIRT', 'DISH', 'DIVE', 'DOCK', 'DOES', 'DOLL', 'DOME', 'DONE',
  'DOOR', 'DOSE', 'DOVE', 'DOWN', 'DRAG', 'DRAW', 'DREW', 'DRIP', 'DROP', 'DRUM',
  'DUCK', 'DUDE', 'DULL', 'DUMP', 'DUST', 'DUTY', 'EACH', 'EARS', 'EAST', 'EASY',
  'ECHO', 'EDGE', 'EDIT', 'ELSE', 'EMIT', 'ENDS', 'ENVY', 'EPIC', 'EVEN', 'EVER',
];

export const WORDS_5 = [
  'ABOUT', 'ABOVE', 'ABUSE', 'ACTOR', 'ACUTE', 'ADAPT', 'ADMIT', 'ADOPT', 'ADORE',
  'ADULT', 'AFTER', 'AGAIN', 'AGENT', 'AGILE', 'AGREE', 'AHEAD', 'ALARM', 'ALBUM',
  'ALERT', 'ALIKE', 'ALIVE', 'ALLEY', 'ALLOW', 'ALLOY', 'ALONE', 'ALOUD', 'ALPHA',
  'ALTAR', 'ALTER', 'AMBER', 'AMEND', 'AMONG', 'AMUSE', 'ANGEL', 'ANGLE', 'ANGRY',
  'ANKLE', 'ANNEX', 'ANNOY', 'APART', 'APPLE', 'APPLY', 'APRON', 'ARENA', 'ARGUE',
  'ARISE', 'ARMOR', 'ARROW', 'ASIDE', 'ASSET', 'ATLAS', 'ATTIC', 'AUDIO', 'AUDIT',
  'AVOID', 'AWAKE', 'AWARD', 'AWARE', 'AWFUL', 'AXIOM', 'BACON', 'BADGE', 'BADLY',
  'BAGEL', 'BAILS', 'BALMY', 'BANJO', 'BARGE', 'BARON', 'BASIL', 'BASIN',
  'BASIS', 'BATON', 'BEACH', 'BEADS', 'BEAKS', 'BEANS', 'BEARD', 'BEAST', 'BEATS',
  'BEGAN', 'BEGIN', 'BEING', 'BELLS', 'BELLY', 'BELOW', 'BELTS', 'BENCH', 'BENDS',
  'BERRY', 'BERTH', 'BESET', 'BESTS', 'BIBLE', 'BILLS', 'BINDS', 'BINGO', 'BIRDS',
  'BIRTH', 'BITES', 'BLACK', 'BLADE', 'BLAME', 'BLANK', 'BLAST', 'BLAZE', 'BLEAK',
  'BLEED', 'BLEND', 'BLESS', 'BLIND', 'BLINK', 'BLISS', 'BLITZ', 'BLOCK', 'BLOND',
  'BLOOD', 'BLOOM', 'BLUES', 'BLUFF', 'BLUNT', 'BOARD', 'BOAST', 'BOATS', 'BOILS',
  'BOLTS', 'BOMBS', 'BONDS', 'BONES', 'BONUS', 'BOOKS', 'BOOMS', 'BOOTS', 'BORED',
  'BORNE', 'BOUGH', 'BOUND', 'BOWLS', 'BOXES', 'BRACE', 'BRAGS', 'BRAID', 'BRAIN',
  'BRAND', 'BRAVE', 'BREAD', 'BREAK', 'BREED', 'BRICK', 'BRIDE', 'BRIEF', 'BRING',
  'BROAD', 'BROKE', 'BROOK', 'BROOM', 'BROTH', 'BROWN', 'BRUSH', 'BRUTE', 'BUILD',
  'BUILT', 'BULBS', 'BULKS', 'BULLS', 'BUMPS', 'BUNCH', 'BUNNY', 'BURNS', 'BURST',
  'BUSES', 'BUSHY', 'BUYER', 'BYTES', 'CABIN', 'CABLE', 'CAGES', 'CAKES', 'CALLS',
  'CALMS', 'CAMEL', 'CAMPS', 'CANAL', 'CANDY', 'CANES', 'CANOE', 'CAPES', 'CARED',
  'CARES', 'CARGO', 'CARRY', 'CARTS', 'CARVE', 'CASTS', 'CATCH', 'CAUSE', 'CAVES',
  'CEASE', 'CEDAR', 'CELLS', 'CHAIN', 'CHAIR', 'CHALK', 'CHAMP', 'CHAOS', 'CHARM',
  'CHART', 'CHASE', 'CHEAP', 'CHECK', 'CHEEK', 'CHEER', 'CHEST', 'CHIEF', 'CHILD',
  'CHILL', 'CHIPS', 'CHORD', 'CHORE', 'CHOSE', 'CHUCK', 'CHUNK', 'CIDER', 'CITED',
  'CIVIC', 'CIVIL', 'CLAIM', 'CLAMP', 'CLAPS', 'CLASH', 'CLASS', 'CLEAN', 'CLEAR',
  'CLERK', 'CLICK', 'CLIFF', 'CLIMB', 'CLING', 'CLOCK', 'CLOSE', 'CLOTH', 'CLOUD',
  'CLOVE', 'CLUBS', 'CLUES', 'COACH', 'COAST', 'COATS', 'COBRA', 'CODES', 'COINS',
  'COLDS', 'COLOR', 'COMMA', 'COMES', 'COMET', 'COMIC', 'COOKS', 'COOLS', 'CORAL',
  'COSTS', 'COUCH', 'COUGH', 'COULD', 'COUNT', 'COURT', 'COVER', 'CRACK', 'CRAFT',
  'CRANE', 'CRASH', 'CRATE', 'CRAWL', 'CRAZY', 'CREAM', 'CREEK', 'CREEP', 'CRIME',
  'CRISP', 'CROOK', 'CROPS', 'CROSS', 'CROWD', 'CROWN', 'CRUDE', 'CRUEL', 'CRUMB',
  'CRUSH', 'CRUST', 'CUBIC', 'CUPID', 'CURSE', 'CURVE', 'CYCLE', 'DADDY', 'DAILY',
  'DAIRY', 'DAISY', 'DANCE', 'DEALT', 'DEBTS', 'DEBUG', 'DEBUT', 'DECAY', 'DEEDS',
  'DELAY', 'DELTA', 'DEMON', 'DENIM', 'DENSE', 'DEPOT', 'DEPTH', 'DERBY', 'DESKS',
  'DEVIL', 'DIARY', 'DITCH', 'DIVER', 'DODGE', 'DOING', 'DOLLS', 'DONOR', 'DOORS',
  'DOUBT', 'DOUGH', 'DOVES', 'DOZEN', 'DRAFT', 'DRAIN', 'DRAMA', 'DRANK', 'DRAPE',
  'DRAWN', 'DREAM', 'DRESS', 'DRIED', 'DRIFT', 'DRILL', 'DRINK', 'DRIVE', 'DRONE',
  'DROVE', 'DROWN', 'DRUMS', 'DRYER', 'DUCKS', 'DUELS', 'DUKES', 'DUNES', 'DUSTY',
  'DUTCH',
];

export const WORDS_6 = [
  'ABROAD', 'ABSENT', 'ACCENT', 'ACCEPT', 'ACCESS', 'ACCUSE', 'ACROSS', 'ACTION',
  'ACTIVE', 'ACTUAL', 'ADMIRE', 'ADVICE', 'ADVISE', 'AFFAIR', 'AFFECT', 'AFFORD',
  'AFRAID', 'AGENCY', 'AGENDA', 'AGREED', 'ALMOST', 'ALWAYS', 'AMOUNT',
  'ANIMAL', 'ANSWER', 'ANYONE', 'APPEAR', 'ARCANE', 'AROUND', 'ARRIVE',
  'ARTIST', 'ASLEEP', 'ASSIST', 'ASSUME', 'ASSURE', 'ATTIRE', 'ATTACK', 'ATOMIC',
  'ATTEND', 'AUGUST', 'AUTHOR', 'AUTUMN', 'AVENUE', 'BANANA', 'BANISH', 'BANKER',
  'BANNER', 'BARELY', 'BARREL', 'BASKET', 'BATTER', 'BATTLE', 'BEACON', 'BEAUTY',
  'BECAME', 'BECOME', 'BEDDED', 'BEFORE', 'BEINGS', 'BEHALF', 'BEHAVE', 'BEHIND',
  'BELIEF', 'BELONG', 'BENIGN', 'BETTER', 'BIGGER', 'BILLOW', 'BISHOP', 'BITTER',
  'BLAZER', 'BODIES', 'BORROW', 'BOTHER', 'BOUGHT', 'BUBBLE', 'BUDGET', 'BUILDS',
  'BULLET', 'BUNDLE', 'BURDEN', 'BURNED', 'BURSTS', 'BUSHES', 'BUTTER', 'BUTTON',
];

export const WORDS_7 = [
  'ADDRESS', 'ADVISOR', 'AIRPORT', 'ANALYZE', 'ANIMALS', 'ANOTHER', 'APPEARS',
  'ARTICLE', 'ARTISTS', 'ASHAMED', 'ATTRACT', 'AVERAGE', 'BALANCE', 'BALLOTS',
  'BANANAS', 'BARRIER', 'BASKETS', 'BATTERY', 'BATTLES', 'BECOMES', 'BEDROOM',
  'BELIEVE', 'BELONGS', 'BENEATH', 'BENEFIT', 'BERRIES', 'BESIDES', 'BETTERS',
  'BETWEEN', 'BICYCLE', 'BILLION', 'BISCUIT', 'BITTERS', 'BLANKET', 'BLONDES',
  'BLOODED', 'BLOSSOM', 'BOATMAN', 'BOMBARD', 'BONUSES', 'BORROWS', 'BOTANIC',
  'BOTTLES', 'BOULDER', 'BOUNDED', 'BRAVERY', 'BREATHE', 'BRIDGES', 'BRUSHED',
  'BUBBLES', 'BUCKETS', 'BULLETS', 'BUNDLES', 'BURDENS', 'BURNING', 'BUTTERS',
  'BUTTONS', 'CABINET', 'CALMING', 'CAMERAS', 'CANDLES', 'CAPABLE', 'CAPTAIN',
  'CAREFUL', 'CARPETS', 'CARRIED', 'CARRIER', 'CATALOG', 'CATCHES', 'CEILING',
  'CENTRAL', 'CENTURY', 'CERTAIN', 'CHANNEL', 'CHAPTER', 'CHARITY', 'CHEAPER',
  'CHECKED', 'CHEESES', 'CHICKEN', 'CHOOSES', 'CIRCLES', 'CITIZEN', 'CLASSIC',
  'CLEANED', 'CLEANER', 'CLIMATE', 'CLIMBED', 'CLOSELY', 'CLOTHES',
  'COLLECT', 'COLLEGE', 'COLONEL', 'COLUMNS', 'COMFORT', 'COMMAND', 'COMMENT',
  'COMPANY', 'COMPARE', 'COMPETE', 'COMPLEX', 'COMPOSE', 'COMPUTE', 'CONCERT',
  'CONDUCT', 'CONFIRM', 'CONFUSE', 'CONNECT', 'CONSENT', 'CONSIST', 'CONTACT',
  'CONTAIN', 'CONTENT', 'CONTEST', 'CONTEXT', 'CONTROL', 'CONVERT', 'CORRECT',
  'COUNCIL', 'COUPLES', 'CULTURE', 'CURTAIN',
];

export const WORDS_8 = [
  'ABSOLUTE', 'ACCIDENT', 'ACCURATE', 'ACOUSTIC', 'ACTIVITY', 'ADDITION',
  'ALPHABET', 'AMBITION', 'ANALYSIS', 'ANALYZED', 'ANNOYING', 'ANSWERED',
  'APPARENT', 'APPEARED', 'APPETITE', 'APPROACH', 'APPROVAL', 'ARGUMENT',
  'ARMCHAIR', 'ARRANGED', 'ATLANTIC', 'ATTACHED', 'ATTACKED', 'ATTITUDE',
  'AUDIENCE', 'BACKWARD', 'BALANCED', 'BANKRUPT', 'BASEBALL', 'BATHROOM',
  'BEHAVIOR', 'BELONGED', 'BENEFITS', 'BIRTHDAY', 'BLANKETS', 'BLUEBIRD',
  'BORROWED', 'BRACELET', 'BRANCHES', 'BROTHERS', 'BUILDING', 'BURSTING',
  'CABINETS', 'CALENDAR', 'CAMPAIGN', 'CARDINAL', 'CARRYING', 'CHAMPION',
  'CHANGING', 'CHANNELS',
];

export const WORDS_9 = [
  'ADVENTURE', 'AFFECTION', 'AFTERNOON', 'AMBULANCE', 'ANNOUNCED', 'APARTMENT',
  'APOLOGIZE', 'APPOINTED', 'ARCHITECT', 'ASSISTANT', 'ASSOCIATE', 'ATTENTION',
  'AUTHORITY', 'AVAILABLE', 'BEAUTIFUL', 'BEGINNING', 'BIRTHDAYS', 'BREAKFAST',
  'BREATHING', 'BRILLIANT', 'BUTTERFLY', 'CELEBRATE', 'CENTURIES', 'CHOCOLATE',
  'CHRISTMAS', 'CLASSROOM', 'COLLECTED', 'COMMANDER', 'COMMITTEE', 'COMMUNITY',
  'CONDITION', 'CONNECTED', 'CONTINUED', 'CUSTOMERS', 'DEPARTURE', 'DIFFERENT',
  'DIRECTION', 'DISCOVERY', 'EDUCATION', 'EMERGENCY', 'ENTERTAIN', 'EVERYBODY',
  'EXCELLENT', 'FOLLOWING', 'FURNITURE', 'GRADUALLY', 'HAPPINESS', 'INTRODUCE',
  'KNOWLEDGE', 'LANDSCAPE', 'MARKETING', 'MARVELOUS', 'MEANWHILE', 'MEMORABLE',
  'MESSENGER', 'MOUNTAINS', 'NECESSARY', 'NEWSPAPER', 'OTHERWISE', 'PASSENGER',
  'PERMANENT', 'PRACTICAL', 'PRESIDENT', 'PROFESSOR', 'REALISTIC', 'RECOGNIZE',
  'REPRESENT', 'SATISFIED', 'SECRETARY', 'SERIOUSLY', 'SOMETHING', 'STATEMENT',
  'STRUCTURE', 'TELEPHONE', 'TRADITION', 'TRANSPORT', 'VALENTINE', 'VEGETABLE',
  'VOLUNTEER', 'WEDNESDAY', 'WONDERFUL', 'YESTERDAY',
];

// ---- picking words -------------------------------------------------------

/** All buckets, keyed by word length. */
export const WORDS_BY_LENGTH = {
  4: WORDS_4, 5: WORDS_5, 6: WORDS_6, 7: WORDS_7, 8: WORDS_8, 9: WORDS_9,
};

/** The vowel slots of a word: the indexes holding A E I O U. */
export const VOWELS = ['A', 'E', 'I', 'O', 'U'];
export function isVowel(letter) { return VOWELS.includes(letter); }

/**
 * The consonant skeleton of a word: vowels replaced by '_', consonants kept.
 * Two words share a skeleton exactly when one could be mistaken for the
 * other — CAT, COT and CUT all hide behind C_T.
 */
export function skeletonOf(word) {
  return [...word].map((letter) => (isVowel(letter) ? '_' : letter)).join('');
}

// Skeleton index, built once, per word length: skeleton -> [words].
let skeletonIndex = null;
function buildSkeletonIndex() {
  skeletonIndex = new Map();
  for (const len of [4, 5, 6, 7, 8, 9]) {
    for (const word of WORDS_BY_LENGTH[len]) {
      const key = `${len}:${skeletonOf(word)}`;
      if (!skeletonIndex.has(key)) skeletonIndex.set(key, []);
      skeletonIndex.get(key).push(word);
    }
  }
}

/**
 * The Informant's Tip: one other word that hides behind the same consonant
 * skeleton as `word`, or null when no other word fits it. Deterministic —
 * the first other word in list order — so a Daily Case shows the same tip
 * to every detective. The decoy is never the target word itself.
 */
export function decoyFor(word) {
  if (!skeletonIndex) buildSkeletonIndex();
  const mates = skeletonIndex.get(`${word.length}:${skeletonOf(word)}`) || [];
  for (const mate of mates) {
    if (mate !== word) return mate;
  }
  return null;
}

/** Word length for a round number (1-based): short words first, longer later. */
export function lengthForRound(round) {
  if (round <= 2) return 4;
  if (round <= 4) return 5;
  if (round <= 6) return 6;
  if (round <= 8) return 7;
  if (round === 9) return 8;
  return 9;
}

/**
 * Draw `count` words for a game, one per round, no repeats, using `rand`
 * (a function returning [0, 1)). Endless mode asks for more rounds than any
 * bucket holds, so the pool refills and reshuffles when it runs dry.
 */
export function pickWords(rand, count, startRound = 1) {
  const picked = [];
  const usedByLength = new Map();
  for (let i = 0; i < count; i++) {
    const len = lengthForRound(startRound + i);
    let pool = usedByLength.get(len);
    if (!pool || pool.length === 0) {
      pool = [...WORDS_BY_LENGTH[len]];
      // Fisher-Yates shuffle with the seeded rand, so a seed replays the same words.
      for (let j = pool.length - 1; j > 0; j--) {
        const k = Math.floor(rand() * (j + 1));
        [pool[j], pool[k]] = [pool[k], pool[j]];
      }
      usedByLength.set(len, pool);
    }
    picked.push(pool.pop());
  }
  return picked;
}
