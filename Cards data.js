// ===========================
//  ORÁO — cards-data.js
//  Full 78-card tarot data (EN)
// ===========================

const MAJOR_ARCANA = [
  { num:'0',  name:'The Fool',           keywords:['Beginnings','Freedom','Adventure'],   reading:'A fresh start full of possibility. Step forward with an open heart — the universe catches those who leap with faith.' },
  { num:'I',  name:'The Magician',       keywords:['Power','Skill','Will'],               reading:'You have everything you need. Now is the time to act on your intentions and manifest what you desire.' },
  { num:'II', name:'The High Priestess', keywords:['Intuition','Mystery','Wisdom'],       reading:'Listen to the voice within. The truth you seek doesn\'t need external proof — you already know it at a deeper level.' },
  { num:'III',name:'The Empress',        keywords:['Abundance','Beauty','Nature'],        reading:'Creative energy surrounds you. Nurture yourself and others. What you tend to with love will bloom.' },
  { num:'IV', name:'The Emperor',        keywords:['Authority','Structure','Stability'],  reading:'It\'s time to build solid foundations. Stability comes from discipline and the courage to take responsibility.' },
  { num:'V',  name:'The Hierophant',     keywords:['Tradition','Belief','Teacher'],       reading:'Wisdom from tradition holds value, but don\'t forget to question what you\'ve always believed.' },
  { num:'VI', name:'The Lovers',         keywords:['Love','Choice','Union'],              reading:'A significant relationship or decision calls for your heart. Choose from love, not fear.' },
  { num:'VII',name:'The Chariot',        keywords:['Victory','Control','Will'],           reading:'Success comes from mastering yourself. Move forward with focused intention.' },
  { num:'VIII',name:'Strength',          keywords:['Courage','Patience','Gentleness'],   reading:'True strength is found in gentleness and self-mastery. Face what you fear with calm, not force.' },
  { num:'IX', name:'The Hermit',         keywords:['Solitude','Wisdom','Seeking'],        reading:'Stillness will bring you clarity. Step back from the noise — the answer waits in silence.' },
  { num:'X',  name:'Wheel of Fortune',   keywords:['Fate','Change','Cycles'],             reading:'The wheel turns. What is shifting now is part of a larger cycle. Trust the timing.' },
  { num:'XI', name:'Justice',            keywords:['Justice','Balance','Truth'],          reading:'Every action carries consequence. Address what is unresolved with honesty and fairness.' },
  { num:'XII',name:'The Hanged Man',     keywords:['Surrender','New Perspective','Pause'],reading:'See things from a different angle. Sometimes waiting is the wisest answer.' },
  { num:'XIII',name:'Death',             keywords:['Transformation','Endings','Rebirth'], reading:'One chapter closes to make room for something greater. Embrace transformation — don\'t fear it.' },
  { num:'XIV',name:'Temperance',         keywords:['Balance','Patience','Integration'],   reading:'Balance is the key. Blend patience with purpose — let things unfold at their own pace.' },
  { num:'XV', name:'The Devil',          keywords:['Attachment','Fear','Liberation'],     reading:'Examine what quietly holds you back. The chains binding you may already be loose.' },
  { num:'XVI',name:'The Tower',          keywords:['Disruption','Revelation','Change'],   reading:'What is built on shaky ground must fall so something real can rise. This is a breakthrough, not a breakdown.' },
  { num:'XVII',name:'The Star',          keywords:['Hope','Renewal','Inspiration'],       reading:'After the storm, the guiding star still shines. Hope and renewal are on their way.' },
  { num:'XVIII',name:'The Moon',         keywords:['Uncertainty','Dreams','Intuition'],   reading:'Trust your instincts through the fog of doubt. Clarity will come — the truth is closer than it feels.' },
  { num:'XIX',name:'The Sun',            keywords:['Joy','Success','Vitality'],           reading:'Positive energy surrounds you. Joy and fulfilment are within reach — let yourself shine.' },
  { num:'XX', name:'Judgement',          keywords:['Awakening','Reckoning','Release'],    reading:'Answer the call of your deeper self. Release the past and step into who you are becoming.' },
  { num:'XXI',name:'The World',          keywords:['Completion','Achievement','Wholeness'],reading:'A journey reaches its fullest form. True accomplishment stands before you — celebrate, then begin anew.' },
];

const MINOR_READINGS = {
  wands: [
    'A spark of new inspiration is igniting. Start that project or dream you\'ve been holding.',
    'Time to plan for the future. Look further ahead with a wider vision.',
    'Your past efforts are bearing fruit. New opportunities are entering.',
    'Celebrate your achievements. Build stability for the life you want.',
    'Conflict or competition is present. Look for collaboration over combat.',
    'Victory and recognition are coming. Your effort is being seen.',
    'Stand firm in what you believe, even against resistance.',
    'Things are moving quickly. Important news is on its way.',
    'You\'ve come far. The finish line is close — don\'t give up now.',
    'The burden you carry is too heavy. It\'s time to set something down or ask for help.',
    'Your energy and enthusiasm are high. Stay open to new experiences.',
    'Act with boldness and speed. The time for hesitation has passed.',
    'Lead with heart and vision. Inspire through warmth and generosity.',
    'True leadership energy. Decide with confidence and guide with purpose.',
  ],
  cups: [
    'New love and emotion are opening up. Let yourself receive what is coming.',
    'A deep connection is forming or growing. This bond is real.',
    'Celebrate with those you love and trust. Joy is arriving.',
    'An opportunity stands before you that you may be missing. Open your eyes.',
    'Loss brings pain, but good things still remain. Look forward.',
    'Warm memories from the past return. Don\'t linger there too long.',
    'Be careful of chasing dreams that aren\'t real. Examine your choices carefully.',
    'Leave what no longer brings you joy and seek what truly matters.',
    'Your wishes are coming true. Enjoy the fulfilment you\'ve earned.',
    'Happiness and harmony in home and heart. Everything is falling into place.',
    'Good news about love or connection is on its way.',
    'A tender, romantic time. Listen to your heart and stay open.',
    'Lead with understanding and compassion. Let intuition guide you.',
    'Emotional intelligence and balance. Decide with both heart and mind.',
  ],
  swords: [
    'Truth and clarity are emerging. Decide with honesty and reason.',
    'You\'re avoiding a difficult decision. The time to face it is now.',
    'Heartache is passing through. Allow yourself to feel it — it will pass.',
    'Rest and restore your energy. Step back from the chaos for a while.',
    'Beware of winning through dishonesty. A hollow victory isn\'t real victory.',
    'A journey or change is moving you out of a difficult situation.',
    'Use strategy and intelligence — but beware of deception.',
    'You feel trapped, but most of the limits come from your own mind.',
    'Worry and fear are disturbing your peace. The problem is not as dark as it seems.',
    'A chapter ends painfully — but this is the lowest point. From here, only up.',
    'Sharp thinking and communication. Use your intelligence to solve this.',
    'Act with courage and speed — but don\'t decide without the full picture.',
    'She is sharp, independent and just. Decide with clarity and fairness.',
    'Lead with wisdom and principle. Fair judgement comes from reason, not reaction.',
  ],
  pentacles: [
    'A new financial or career opportunity is coming. Build your foundation now.',
    'You\'re managing many things at once. Keep the balance.',
    'Your skills are recognised. Collaborate with others to achieve more.',
    'Protect your security — but beware of hoarding from a place of fear.',
    'A difficult time financially or physically. Help is closer than you think.',
    'Balanced giving and receiving. Generosity always finds its way back.',
    'Time to evaluate and wait for what you\'ve planted to grow.',
    'Dedicate yourself to mastering your craft. Success comes from consistency.',
    'Past effort has created abundance. Enjoy what you\'ve built.',
    'Wealth and security in family and legacy. A strong foundation for the future.',
    'A new professional opportunity is opening. Be ready to learn.',
    'Work hard and take responsibility toward your long-term goals.',
    'Build wealth through patience and care for those around you.',
    'True leadership through discipline and long-term vision.',
  ],
};

const SUITS = { wands:'Wands', cups:'Cups', swords:'Swords', pentacles:'Pentacles' };
const NUMS  = ['Ace','2','3','4','5','6','7','8','9','10','Page','Knight','Queen','King'];

function getAllCards() {
  const all = [...MAJOR_ARCANA];
  ['wands','cups','swords','pentacles'].forEach(suit => {
    NUMS.forEach((nm, i) => {
      all.push({
        num: nm,
        name: `${nm} of ${SUITS[suit]}`,
        keywords: [],
        reading: MINOR_READINGS[suit][i] || '',
        suit,
      });
    });
  });
  return all;
}

const ALL_CARDS = getAllCards();