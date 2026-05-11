import { Verse, VerseCategory } from './types';

export const CATEGORIES: { id: VerseCategory; icon: string; color: string; description: string }[] = [
  { id: 'Hope', icon: '🌟', color: '#F0A500', description: 'Verses that inspire hope and optimism' },
  { id: 'Love', icon: '❤️', color: '#E74C3C', description: 'Celebrating divine and human love' },
  { id: 'Anxiety', icon: '🕊️', color: '#6C63FF', description: 'Finding peace in troubled times' },
  { id: 'Strength', icon: '💪', color: '#2ECC71', description: 'Drawing strength from faith' },
  { id: 'Faith', icon: '🙏', color: '#9B59B6', description: 'Growing trust and devotion' },
  { id: 'Motivation', icon: '🔥', color: '#E67E22', description: 'Inspiration for daily living' },
  { id: 'Healing', icon: '💚', color: '#1ABC9C', description: 'Restoration and wholeness' },
  { id: 'Loneliness', icon: '🤍', color: '#95A5A6', description: 'God\'s presence in solitude' },
];

const ALL_VERSE_DATA: Omit<Verse, 'id'>[] = [
  // ── HOPE ──
  { text: '"For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future."', reference: 'Jeremiah 29:11', category: 'Hope' },
  { text: '"But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint."', reference: 'Isaiah 40:31', category: 'Hope' },
  { text: '"May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit."', reference: 'Romans 15:13', category: 'Hope' },
  { text: '"We have this hope as an anchor for the soul, firm and secure."', reference: 'Hebrews 6:19', category: 'Hope' },
  { text: '"Be strong and take heart, all you who hope in the Lord."', reference: 'Psalm 31:24', category: 'Hope' },
  { text: '"Why, my soul, are you downcast? Why so disturbed within me? Put your hope in God, for I will yet praise him, my Savior and my God."', reference: 'Psalm 42:11', category: 'Hope' },
  { text: '"For in this hope we were saved. But hope that is seen is no hope at all. Who hopes for what they already have?"', reference: 'Romans 8:24', category: 'Hope' },
  { text: '"Let us hold unswervingly to the hope we profess, for he who promised is faithful."', reference: 'Hebrews 10:23', category: 'Hope' },
  { text: '"Praise be to the God and Father of our Lord Jesus Christ! In his great mercy he has given us new birth into a living hope through the resurrection of Jesus Christ from the dead."', reference: '1 Peter 1:3', category: 'Hope' },
  { text: '"But now, Lord, what do I look for? My hope is in you."', reference: 'Psalm 39:7', category: 'Hope' },

  // ── LOVE ──
  { text: '"For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life."', reference: 'John 3:16', category: 'Love' },
  { text: '"Love is patient, love is kind. It does not envy, it does not boast, it is not proud. It does not dishonor others, it is not self-seeking, it is not easily angered, it keeps no record of wrongs."', reference: '1 Corinthians 13:4-5', category: 'Love' },
  { text: '"Above all, love each other deeply, because love covers over a multitude of sins."', reference: '1 Peter 4:8', category: 'Love' },
  { text: '"We love because he first loved us."', reference: '1 John 4:19', category: 'Love' },
  { text: '"And now these three remain: faith, hope and love. But the greatest of these is love."', reference: '1 Corinthians 13:13', category: 'Love' },
  { text: '"My command is this: Love each other as I have loved you. Greater love has no one than this: to lay down one\'s life for one\'s friends."', reference: 'John 15:12-13', category: 'Love' },
  { text: '"There is no fear in love. But perfect love drives out fear, because fear has to do with punishment. The one who fears is not made perfect in love."', reference: '1 John 4:18', category: 'Love' },
  { text: '"Let love and faithfulness never leave you; bind them around your neck, write them on the tablet of your heart."', reference: 'Proverbs 3:3', category: 'Love' },
  { text: '"I have loved you with an everlasting love; I have drawn you with unfailing kindness."', reference: 'Jeremiah 31:3', category: 'Love' },
  { text: '"Love the Lord your God with all your heart and with all your soul and with all your mind. This is the first and greatest commandment."', reference: 'Matthew 22:37-38', category: 'Love' },

  // ── ANXIETY ──
  { text: '"Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus."', reference: 'Philippians 4:6-7', category: 'Anxiety' },
  { text: '"Cast all your anxiety on him because he cares for you."', reference: '1 Peter 5:7', category: 'Anxiety' },
  { text: '"Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid."', reference: 'John 14:27', category: 'Anxiety' },
  { text: '"Be still, and know that I am God."', reference: 'Psalm 46:10', category: 'Anxiety' },
  { text: '"When anxiety was great within me, your consolation brought me joy."', reference: 'Psalm 94:19', category: 'Anxiety' },
  { text: '"Therefore do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough trouble of its own."', reference: 'Matthew 6:34', category: 'Anxiety' },
  { text: '"The Lord is my shepherd, I lack nothing. He makes me lie down in green pastures, he leads me beside quiet waters, he refreshes my soul."', reference: 'Psalm 23:1-3', category: 'Anxiety' },
  { text: '"I have told you these things, so that in me you may have peace. In this world you will have trouble. But take heart! I have overcome the world."', reference: 'John 16:33', category: 'Anxiety' },
  { text: '"Come to me, all you who are weary and burdened, and I will give you rest."', reference: 'Matthew 11:28', category: 'Anxiety' },
  { text: '"God is our refuge and strength, an ever-present help in trouble. Therefore we will not fear."', reference: 'Psalm 46:1-2', category: 'Anxiety' },
  { text: '"You will keep in perfect peace those whose minds are steadfast, because they trust in you."', reference: 'Isaiah 26:3', category: 'Anxiety' },
  { text: '"The Lord your God is with you, the Mighty Warrior who saves. He will take great delight in you; in his quiet love he will rejoice over you with singing."', reference: 'Zephaniah 3:17', category: 'Anxiety' },

  // ── STRENGTH ──
  { text: '"I can do all this through him who gives me strength."', reference: 'Philippians 4:13', category: 'Strength' },
  { text: '"The Lord is my strength and my shield; my heart trusts in him, and he helps me."', reference: 'Psalm 28:7', category: 'Strength' },
  { text: '"Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go."', reference: 'Joshua 1:9', category: 'Strength' },
  { text: '"Those who hope in the Lord will renew their strength."', reference: 'Isaiah 40:31', category: 'Strength' },
  { text: '"My grace is sufficient for you, for my power is made perfect in weakness."', reference: '2 Corinthians 12:9', category: 'Strength' },
  { text: '"The Lord gives strength to his people; the Lord blesses his people with peace."', reference: 'Psalm 29:11', category: 'Strength' },
  { text: '"God is our refuge and strength, an ever-present help in trouble."', reference: 'Psalm 46:1', category: 'Strength' },
  { text: '"She is clothed with strength and dignity; she can laugh at the days to come."', reference: 'Proverbs 31:25', category: 'Strength' },
  { text: '"Be on your guard; stand firm in the faith; be courageous; be strong."', reference: '1 Corinthians 16:13', category: 'Strength' },
  { text: '"Finally, be strong in the Lord and in his mighty power."', reference: 'Ephesians 6:10', category: 'Strength' },

  // ── FAITH ──
  { text: '"For we walk by faith, not by sight."', reference: '2 Corinthians 5:7', category: 'Faith' },
  { text: '"Now faith is confidence in what we hope for and assurance about what we do not see."', reference: 'Hebrews 11:1', category: 'Faith' },
  { text: '"If you have faith as small as a mustard seed, you can say to this mountain, \'Move from here to there,\' and it will move. Nothing will be impossible for you."', reference: 'Matthew 17:20', category: 'Faith' },
  { text: '"Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight."', reference: 'Proverbs 3:5-6', category: 'Faith' },
  { text: '"For it is by grace you have been saved, through faith — and this is not from yourselves, it is the gift of God."', reference: 'Ephesians 2:8', category: 'Faith' },
  { text: '"I tell you the truth, if anyone says to this mountain, \'Go, throw yourself into the sea,\' and does not doubt in their heart but believes that what they say will happen, it will be done for them."', reference: 'Mark 11:23', category: 'Faith' },
  { text: '"Because you have seen me, you have believed; blessed are those who have not seen and yet have believed."', reference: 'John 20:29', category: 'Faith' },
  { text: '"Without faith it is impossible to please God, because anyone who comes to him must believe that he exists and that he rewards those who earnestly seek him."', reference: 'Hebrews 11:6', category: 'Faith' },
  { text: '"The righteous will live by faith."', reference: 'Romans 1:17', category: 'Faith' },
  { text: '"Take up the shield of faith, with which you can extinguish all the flaming arrows of the evil one."', reference: 'Ephesians 6:16', category: 'Faith' },
  { text: '"But when you ask, you must believe and not doubt, because the one who doubts is like a wave of the sea, blown and tossed by the wind."', reference: 'James 1:6', category: 'Faith' },

  // ── MOTIVATION ──
  { text: '"For God has not given us a spirit of fear, but of power and of love and of a sound mind."', reference: '2 Timothy 1:7', category: 'Motivation' },
  { text: '"The thief comes only to steal and kill and destroy; I have come that they may have life, and have it to the full."', reference: 'John 10:10', category: 'Motivation' },
  { text: '"I press on toward the goal to win the prize for which God has called me heavenward in Christ Jesus."', reference: 'Philippians 3:14', category: 'Motivation' },
  { text: '"Do you not know that in a race all the runners run, but only one gets the prize? Run in such a way as to get the prize."', reference: '1 Corinthians 9:24', category: 'Motivation' },
  { text: '"Commit to the Lord whatever you do, and he will establish your plans."', reference: 'Proverbs 16:3', category: 'Motivation' },
  { text: '"Let your light shine before others, that they may see your good deeds and glorify your Father in heaven."', reference: 'Matthew 5:16', category: 'Motivation' },
  { text: '"Whatever you do, work at it with all your heart, as working for the Lord, not for human masters."', reference: 'Colossians 3:23', category: 'Motivation' },
  { text: '"The Lord will guide you always; he will satisfy your needs in a sun-scorched land and will strengthen your frame."', reference: 'Isaiah 58:11', category: 'Motivation' },
  { text: '"And let us run with perseverance the race marked out for us, fixing our eyes on Jesus, the pioneer and perfecter of faith."', reference: 'Hebrews 12:1-2', category: 'Motivation' },
  { text: '"For we are God\'s handiwork, created in Christ Jesus to do good works, which God prepared in advance for us to do."', reference: 'Ephesians 2:10', category: 'Motivation' },

  // ── HEALING ──
  { text: '"He heals the brokenhearted and binds up their wounds."', reference: 'Psalm 147:3', category: 'Healing' },
  { text: '"He said, \'I am the Lord, who heals you.\'"', reference: 'Exodus 15:26', category: 'Healing' },
  { text: '"But I will restore you to health and heal your wounds, declares the Lord."', reference: 'Jeremiah 30:17', category: 'Healing' },
  { text: '"The Lord sustains them on their sickbed and restores them from their bed of illness."', reference: 'Psalm 41:3', category: 'Healing' },
  { text: '"A cheerful heart is good medicine, but a crushed spirit dries up the bones."', reference: 'Proverbs 17:22', category: 'Healing' },
  { text: '"He Himself bore our sins in His body on the cross, so that we might die to sins and live for righteousness; by His wounds you have been healed."', reference: '1 Peter 2:24', category: 'Healing' },
  { text: '"And the people all tried to touch him, because power was coming from him and healing them all."', reference: 'Luke 6:19', category: 'Healing' },
  { text: '"Heal me, Lord, and I will be healed; save me and I will be saved, for you are the one I praise."', reference: 'Jeremiah 17:14', category: 'Healing' },
  { text: '"Therefore confess your sins to each other and pray for each other so that you may be healed."', reference: 'James 5:16', category: 'Healing' },
  { text: '"The Lord will protect you from all sickness, and all the terrible diseases you knew in Egypt he will not inflict on you."', reference: 'Deuteronomy 7:15', category: 'Healing' },
  { text: '"He himself bore our sicknesses, and carried our diseases."', reference: 'Matthew 8:17', category: 'Healing' },
  { text: '"Your faith has made you well... Go in peace."', reference: 'Mark 5:34', category: 'Healing' },

  // ── LONELINESS ──
  { text: '"Be strong and courageous. Do not be frightened, and do not be dismayed, for the Lord your God is with you wherever you go."', reference: 'Joshua 1:9', category: 'Loneliness' },
  { text: '"I will not leave you as orphans; I will come to you."', reference: 'John 14:18', category: 'Loneliness' },
  { text: '"For he has said, \'I will never leave you nor forsake you.\'"', reference: 'Hebrews 13:5', category: 'Loneliness' },
  { text: '"Fear not, for I am with you; be not dismayed, for I am your God; I will strengthen you, I will help you, I will uphold you with my righteous right hand."', reference: 'Isaiah 41:10', category: 'Loneliness' },
  { text: '"The Lord is near to all who call on him, to all who call on him in truth."', reference: 'Psalm 145:18', category: 'Loneliness' },
  { text: '"Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me."', reference: 'Psalm 23:4', category: 'Loneliness' },
  { text: '"Where can I go from your Spirit? Where can I flee from your presence? If I go up to the heavens, you are there; if I make my bed in the depths, you are there."', reference: 'Psalm 139:7-8', category: 'Loneliness' },
  { text: '"For the Lord will not cast off his people, nor will he forsake his heritage."', reference: 'Psalm 94:14', category: 'Loneliness' },
  { text: '"Come to me, all you who are weary and burdened, and I will give you rest. Take my yoke upon you and learn from me, for I am gentle and humble in heart, and you will find rest for your souls."', reference: 'Matthew 11:28-29', category: 'Loneliness' },
  { text: '"The Spirit you received does not make you slaves, so that you live in fear again; rather, the Spirit you received brought about your adoption to sonship. And by him we cry, \'Abba, Father.\'"', reference: 'Romans 8:15', category: 'Loneliness' },
  { text: '"God sets the lonely in families, he leads out the prisoners with singing."', reference: 'Psalm 68:6', category: 'Loneliness' },
];

// Generate unique IDs and export
let idCounter = 0;
export const ALL_VERSES: Verse[] = ALL_VERSE_DATA.map((v) => ({
  ...v,
  id: `verse-${++idCounter}`,
}));

export function getVersesByCategory(category: VerseCategory): Verse[] {
  return ALL_VERSES.filter((v) => v.category === category);
}

export function getRandomVerse(category?: VerseCategory): Verse {
  const pool = category ? getVersesByCategory(category) : ALL_VERSES;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function getVerseById(id: string): Verse | undefined {
  return ALL_VERSES.find((v) => v.id === id);
}

export function getDailyVerse(category?: VerseCategory): Verse {
  const today = new Date();
  const dateString = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
  const pool = category ? getVersesByCategory(category) : ALL_VERSES;
  const hash = dateString.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return pool[hash % pool.length];
}

export function searchVerses(query: string): Verse[] {
  const q = query.toLowerCase();
  return ALL_VERSES.filter(
    (v) =>
      v.text.toLowerCase().includes(q) ||
      v.reference.toLowerCase().includes(q) ||
      v.category.toLowerCase().includes(q)
  );
}
