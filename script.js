/* ============================================================
   ROOH-E-SANGEET — script.js
   Sufi Music Archive — Complete JavaScript
   ============================================================ */

'use strict';

/* ── Artist Data ─────────────────────────────────────────────── */
const artists = [
  {
    id: 'nusrat',
    name: 'Nusrat Fateh Ali Khan',
    urduName: 'نصرت فتح علی خان',
    title: 'Shahenshah-e-Qawwali',
    years: '1948 – 1997',
    birthplace: 'Faisalabad, Pakistan',
    genres: ['Qawwali', 'Sufi', 'Classical'],
    image: 'images/nusrat.jpg',
    gradient: 'linear-gradient(135deg, #8B0000 0%, #2d0000 100%)',
    initials: 'NF',
    shortBio: 'The undisputed emperor of Qawwali, whose voice transcended borders and brought Sufi music to the world stage.',
    bio: `Nusrat Fateh Ali Khan, born on October 13, 1948, in Faisalabad, Pakistan, was one of the greatest voices in the history of music. Known as the "Shahenshah-e-Qawwali" (Emperor of Qawwali), he came from a long line of musicians — his father, Fateh Ali Khan, and uncles were revered classical vocalists belonging to the Qawwali tradition of Punjab.\n\nAfter his father's death in 1964, Nusrat trained rigorously under his uncle Mubarak Ali Khan. By the 1970s, he had already begun to revolutionize the Qawwali form, infusing it with classical ragas while maintaining its spiritual depth. His performances were legendary for their intensity — a single concert could last eight to ten hours.\n\nNusrat achieved global recognition in the 1980s and 90s, collaborating with Peter Gabriel, Eddie Vedder, and Massive Attack. His soundtrack work for films like "Dead Man Walking" brought him Western acclaim.\n\nHe passed away on August 16, 1997, in London, leaving behind a legacy that continues to move millions across the world.`,
    timeline: [
      { year: '1948', event: 'Born in Faisalabad, Pakistan, into a family of musicians' },
      { year: '1964', event: 'Father Fateh Ali Khan passes away; continues training under uncle Mubarak Ali Khan' },
      { year: '1971', event: 'Becomes the head of the family qawwali party' },
      { year: '1979', event: 'International debut at WOMAD festival' },
      { year: '1985', event: 'Collaborates with Peter Gabriel; reaches global audiences' },
      { year: '1995', event: 'Contributes to "Dead Man Walking" soundtrack' },
      { year: '1997', event: 'Passes away in London on August 16, aged 48' },
    ],
    kalam: [
      {
        title: 'Tere Ishq Nachaya',
        poet: 'Bulleh Shah',
        language: 'Punjabi',
        verses: [
          'Tere ishq nachaya kar ke thiya thiya',
          'Kar ke thiya thiya, kar ke thiya thiya',
          'Main neewan tu uchcha, teri lod hai kiya',
          'Main paani tu dariya, teri moj hai kiya'
        ]
      },
      {
        title: 'Alif Allah Chambe Di Booti',
        poet: 'Sultan Bahu',
        language: 'Punjabi',
        verses: [
          'Alif Allah chambe di booti, murshad mann vich laai ho',
          'Nafee asbaat da paani milya, har rag har jad saai ho',
          'Andar booti mushk machaya, jad laggi app ugaai ho',
          'Bulleh Shah asaan marna nahin, jad murshad nazar aai ho'
        ]
      }
    ],
    mediaLinks: []
  },
  {
    id: 'mehdi',
    name: 'Mehdi Hassan',
    urduName: 'مہدی حسن',
    title: 'Shahenshah-e-Ghazal',
    years: '1927 – 2012',
    birthplace: 'Luna, Rajasthan (settled Pakistan)',
    genres: ['Ghazal', 'Classical', 'Thumri'],
    image: 'images/mehdi.jpg',
    gradient: 'linear-gradient(135deg, #6B0020 0%, #1a0010 100%)',
    initials: 'MH',
    shortBio: 'The King of Ghazal, whose silken voice gave wings to the Urdu poem and made the world fall in love with ghazal.',
    bio: `Mehdi Hassan Khan, born on July 18, 1927, in Luna, Rajasthan, is revered as the greatest ghazal singer of the 20th century. Born into a family of classical musicians of the Kalawant tradition, he received rigorous training in Khayal and Dhrupad from his father and uncle.\n\nAfter Partition in 1947, Mehdi Hassan migrated to Pakistan where he initially worked as a mechanic before returning to music. His debut on Radio Pakistan in 1952 marked the beginning of an extraordinary journey.\n\nMehdi Hassan transformed the ghazal into a major musical genre of the subcontinent. His command over sur (notes), his ability to communicate the pain and longing of Urdu poetry, and his extraordinary breath control made him incomparable. Lata Mangeshkar famously said, "His throat has been touched by God."\n\nHe passed away on June 13, 2012, in Karachi.`,
    timeline: [
      { year: '1927', event: 'Born in Luna, Rajasthan, into a family of classical musicians' },
      { year: '1947', event: 'Migrates to Pakistan after Partition' },
      { year: '1952', event: 'Debut on Radio Pakistan; career begins in earnest' },
      { year: '1970s', event: 'Peak popularity; defines the modern ghazal tradition' },
      { year: '1994', event: 'Awarded Pride of Performance by Government of Pakistan' },
      { year: '2012', event: 'Passes away in Karachi on June 13, aged 84' },
    ],
    kalam: [
      {
        title: 'Ranjish Hi Sahi',
        poet: 'Ahmad Faraz',
        language: 'Roman Urdu',
        verses: [
          'Ranjish hi sahi, dil hi dukhaane ke liye aa',
          'Aa phir se mujhe chhodd ke jaane ke liye aa',
          'Pehle se maraasiim na sahi phir bhi kabhi toh',
          'Rasm-o-raah-e-duniya hi nibhaane ke liye aa'
        ]
      },
      {
        title: 'Gulon Mein Rang Bhare',
        poet: 'Faiz Ahmad Faiz',
        language: 'Roman Urdu',
        verses: [
          'Gulon mein rang bhare, baad-e-naubahaar chale',
          'Chale bhi aao ke gulshan ka karobaar chale',
          'Qafas udaas hai yaaroon, saba se kuch toh kaho',
          'Kaheen toh behr-e-Khuda aaj zikr-e-yaar chale'
        ]
      }
    ],
    mediaLinks: []
  },
  {
    id: 'ghulam-ali',
    name: 'Ustaad Ghulam Ali',
    urduName: 'استاد غلام علی',
    title: 'Ghazal Ka Raj Kumar',
    years: '1940 – Present',
    birthplace: 'Sialkot, Pakistan',
    genres: ['Ghazal', 'Classical', 'Khayal'],
    image: 'images/ghulam-ali.jpg',
    gradient: 'linear-gradient(135deg, #7B0000 0%, #300010 100%)',
    initials: 'GA',
    shortBio: 'A living legend whose mastery over ghazal and classical music has enthralled audiences for over six decades.',
    bio: `Ghulam Ali, born on December 5, 1940, in Sialkot, is one of the most celebrated ghazal singers alive. He received his early training in classical music from the legendary Ustaad Bade Ghulam Ali Khan.\n\nGhulam Ali's style is characterized by his powerful, emotive voice, his mastery of classical ragas, and his ability to elevate the ghazal form to new heights. He studied for years at the feet of Bade Ghulam Ali Khan, imbibing the traditions of the Patiala Gharana.\n\nHis most iconic performances include "Hungama Hai Kyon Barpa," "Chupke Chupke Raat Din," and "Aawaz De Kahaan Hai." He continues to perform, his voice still carrying the weight of decades of devotion to his craft.`,
    timeline: [
      { year: '1940', event: 'Born in Sialkot, Punjab' },
      { year: '1950s', event: 'Begins training under Ustaad Bade Ghulam Ali Khan' },
      { year: '1960s', event: 'Rises to national prominence in Pakistan' },
      { year: '1975', event: '"Hungama Hai Kyon Barpa" becomes a classic' },
      { year: '1980s', event: 'International tours; massive popularity in India' },
      { year: '2000s', event: 'Continues performing; recognized with numerous awards' },
    ],
    kalam: [
      {
        title: 'Hungama Hai Kyon Barpa',
        poet: 'Akbar Allahabadi',
        language: 'Roman Urdu',
        verses: [
          'Hungama hai kyon barpa, thodi si jo pi li hai',
          'Daka toh nahin maara, chori toh nahin ki hai',
          'Naqsh-e-wafa likha tha jab pehli baar dil pe',
          'Naadaan tha, mujhe kya tha maloom kaisi li hai'
        ]
      },
      {
        title: 'Chupke Chupke Raat Din',
        poet: 'Hasrat Mohani',
        language: 'Roman Urdu',
        verses: [
          'Chupke chupke raat din aansu bahaana yaad hai',
          'Humko ab tak aashiqui ka woh zamaana yaad hai',
          'Baithe the jo tasveer bana ke hum',
          'Aankh teri roo-ba-roo aana yaad hai'
        ]
      }
    ],
    mediaLinks: []
  },
  {
    id: 'amanat',
    name: 'Ustaad Amanat Ali Khan',
    urduName: 'استاد امانت علی خان',
    title: 'Sur Ka Ameer',
    years: '1922 – 1974',
    birthplace: 'Patiala, Punjab (British India)',
    genres: ['Classical', 'Ghazal', 'Film Music'],
    image: 'images/amanat.jpg',
    gradient: 'linear-gradient(135deg, #9B1B30 0%, #2a0005 100%)',
    initials: 'AA',
    shortBio: "The voice that gave Faiz Ahmad Faiz's poetry immortal wings, and redefined classical singing for a generation.",
    bio: `Ustaad Amanat Ali Khan was born in 1922 in Patiala into the illustrious Patiala Gharana. His family had served the royal courts of Patiala for generations, and music flowed in his blood.\n\nHe migrated to Pakistan after Partition in 1947, settling in Lahore where he quickly established himself as one of the foremost classical vocalists of the new nation.\n\nAmanat Ali Khan is perhaps best remembered for his hauntingly beautiful rendition of Faiz Ahmad Faiz's poetry set to music. His recordings of ghazals and thumris remain definitive versions.\n\nHis son Asad Amanat Ali Khan, and later his grandson Shafqat Amanat Ali Khan, carried the musical legacy forward.\n\nHe passed away on September 26, 1974, in Lahore.`,
    timeline: [
      { year: '1922', event: 'Born in Patiala into the legendary Patiala Gharana' },
      { year: '1947', event: 'Migrates to Pakistan after Partition; settles in Lahore' },
      { year: '1950s', event: 'Records become hits on Radio Pakistan' },
      { year: '1960s', event: 'Collaborates with Faiz Ahmad Faiz; iconic recordings' },
      { year: '1974', event: 'Passes away in Lahore on September 26' },
    ],
    kalam: [
      {
        title: 'Mujhse Pehli Si Mohabbat',
        poet: 'Faiz Ahmad Faiz',
        language: 'Roman Urdu',
        verses: [
          'Mujhse pehli si mohabbat meri mehboob na maang',
          'Maine samjha tha ke tu hai to darakhshaan hai hayaat',
          'Tera gham hai to gham-e-dehr ka jhagda kya hai',
          'Teri soorat se hai aalam mein bahaaron ko sabaat'
        ]
      },
      {
        title: 'Aaj Bazaar Mein',
        poet: 'Faiz Ahmad Faiz',
        language: 'Roman Urdu',
        verses: [
          'Aaj bazaar mein pa-ba-jaulaan chalo',
          'Dast-afshaaN chalo, mast-o-raqsaaN chalo',
          'Khak-bar-sar chalo, khoon-ba-damaaN chalo',
          'Raah-e-takht-o-taraaj meiN aanaa chalo'
        ]
      }
    ],
    mediaLinks: []
  },
  {
    id: 'naseerudin',
    name: 'Peer Naseeruddin Naseer',
    urduName: 'پیر نصیرالدین نصیر',
    title: 'Aastane Ka Chiragh',
    years: '1943 – 2015',
    birthplace: 'Lahore, Pakistan',
    genres: ['Qawwali', 'Sufi', 'Naat'],
    image: 'images/naseer.jpg',
    gradient: 'linear-gradient(135deg, #5B0020 0%, #1a0015 100%)',
    initials: 'PN',
    shortBio: 'The spiritual voice of Lahore, whose qawwalis carried the fragrance of the dargah and centuries of devotion.',
    bio: `Peer Naseeruddin Naseer Gilani was born on March 1, 1943, in Lahore. He came from a distinguished family — his father was Mian Naseeruddin, a revered qawwal, and his lineage traced back to spiritual masters and court musicians of the Mughal era.\n\nNaseeruddin Naseer was not merely a musician but a true peer (saint) — he held the spiritual position of sajjada-nasheen of the shrine of Hazrat Golra Sharif, and his music was always in service of the divine.\n\nHe is most famous for his soul-stirring renditions of "Lal Meri Pat Rakhio Bala Jhulay Lalan" dedicated to Lal Shahbaz Qalandar. His performances in Lahore's Data Darbar were legendary.\n\nHe passed away on October 22, 2015, in Lahore.`,
    timeline: [
      { year: '1943', event: 'Born in Lahore into a family of qawwals and spiritual masters' },
      { year: '1960s', event: 'Begins performing qawwali at shrines and mehfils across Punjab' },
      { year: '1970s', event: 'Radio and TV appearances bring him national fame' },
      { year: '1980s', event: 'International Sufi music festivals; recognized globally' },
      { year: '1990s', event: 'Becomes sajjada-nasheen of Golra Sharif dargah' },
      { year: '2015', event: 'Passes away in Lahore on October 22' },
    ],
    kalam: [
      {
        title: 'Lal Meri Pat Rakhio',
        poet: 'Folk / Shah Abdul Latif',
        language: 'Sindhi / Punjabi',
        verses: [
          'Lal meri pat rakhio bala jhulay lalan',
          'Sindri da sehwan da, sakhi shahbaaz qalandar',
          'Dama dam mast qalandar, ali dam dam de andar',
          'Har dam peera dil de andar, mast qalandar'
        ]
      },
      {
        title: 'Man Kunto Maula',
        poet: 'Amir Khusro',
        language: 'Persian / Arabic',
        verses: [
          'Man kunto maula, fa haza Ali un maula',
          'Ali wali Allah, Ali wali Allah',
          'Shah-e-mardan, sher-e-Yazdan',
          'Quwwat-e-Parwardigar, la fata illa Ali'
        ]
      }
    ],
    mediaLinks: []
  },
  {
    id: 'bade-ghulam',
    name: 'Bade Ghulam Ali Khan',
    urduName: 'بڑے غلام علی خان',
    title: 'Ustaad-ul-Asaatiza',
    years: '1902 – 1968',
    birthplace: 'Kasur, Punjab (British India)',
    genres: ['Classical', 'Thumri', 'Khayal'],
    image: 'images/bade-ghulam.jpg',
    gradient: 'linear-gradient(135deg, #8B0000 0%, #350000 100%)',
    initials: 'BG',
    shortBio: 'The colossus of Hindustani classical music, whose voice encompassed the entire universe of the classical tradition.',
    bio: `Ustaad Bade Ghulam Ali Khan, born in 1902 in Kasur (now in Pakistan), is considered one of the most towering figures in the entire history of Hindustani classical music. He was the supreme master of the Patiala Gharana.\n\nTrained by his father Ali Bakhsh Khan and his uncle Kale Khan, Bade Ghulam Ali Khan developed a voice of extraordinary range, flexibility, and power. He could move from the deepest bass to the highest notes with effortless grace.\n\nHis thumris remain unsurpassed. He was equally masterful in khayal, giving performances that redefined what was considered possible in classical singing.\n\nHe was the teacher of Ustaad Ghulam Ali, among many other distinguished disciples.\n\nHe passed away on April 23, 1968, in Hyderabad, India.`,
    timeline: [
      { year: '1902', event: 'Born in Kasur, Punjab, into the Patiala Gharana' },
      { year: '1920s', event: 'Established as a leading classical vocalist' },
      { year: '1930s', event: 'First recordings; gains all-India recognition' },
      { year: '1947', event: 'Initially stays in Pakistan after Partition; later moves to India' },
      { year: '1962', event: 'Receives Sangeet Natak Akademi Award from India' },
      { year: '1968', event: 'Passes away in Hyderabad on April 23' },
    ],
    kalam: [
      {
        title: 'Yaad Piya Ki Aaye',
        poet: 'Traditional Thumri',
        language: 'Braj Bhasha',
        verses: [
          'Yaad piya ki aaye, yaad piya ki aaye',
          'Nainon mein neend na, hiya mein chain na',
          'Kaisa jiya jaye, kaisa jiya jaye',
          'Man mera uljha hai, prem ke jaal mein'
        ]
      }
    ],
    mediaLinks: []
  },
  {
    id: 'farida',
    name: 'Farida Khanum',
    urduName: 'فریدہ خانم',
    title: 'Malika-e-Thumri',
    years: '1935 – Present',
    birthplace: 'Calcutta (settled Lahore)',
    genres: ['Thumri', 'Ghazal', 'Classical'],
    image: 'images/farida.jpg',
    gradient: 'linear-gradient(135deg, #7D0025 0%, #280010 100%)',
    initials: 'FK',
    shortBio: 'The queen of thumri, whose legendary "Aaj Jaane Ki Zid Na Karo" became the anthem of timeless love.',
    bio: `Farida Khanum, born in 1935 in Calcutta, is one of the most beloved female vocalists of Pakistan. She moved to Lahore after Partition and became a fixture of the city's rich musical culture.\n\nTrained in classical music by her mother, Mukhtar Begum, Farida Khanum developed a style that was at once technically accomplished and deeply soulful.\n\nHer most celebrated recording is "Aaj Jaane Ki Zid Na Karo" — a poem by Fayyaz Hashmi that she transformed into one of the most cherished love songs of the Urdu tradition.\n\nFarida Khanum has been honored with Pakistan's highest civilian awards and continues to be revered as a living treasure.`,
    timeline: [
      { year: '1935', event: 'Born in Calcutta; receives musical training from her mother Mukhtar Begum' },
      { year: '1947', event: 'Migrates to Lahore after Partition' },
      { year: '1950s', event: 'Becomes prominent on Radio Pakistan' },
      { year: '1970s', event: 'Records "Aaj Jaane Ki Zid Na Karo" — timeless classic' },
      { year: '2012', event: 'Receives Sitara-e-Imtiaz from Government of Pakistan' },
    ],
    kalam: [
      {
        title: 'Aaj Jaane Ki Zid Na Karo',
        poet: 'Fayyaz Hashmi',
        language: 'Roman Urdu',
        verses: [
          'Aaj jaane ki zid na karo',
          'Yoon haseen aur meri baahein',
          'Waqt ki qaid mein zindagi hai magar',
          'Chand ghadiyan yahi, mere sang raho'
        ]
      }
    ],
    mediaLinks: []
  },
  {
    id: 'abida',
    name: 'Abida Parveen',
    urduName: 'عابدہ پروین',
    title: 'Soofi Sangeet Ki Devi',
    years: '1954 – Present',
    birthplace: 'Larkana, Sindh, Pakistan',
    genres: ['Sufi', 'Kafi', 'Classical'],
    image: 'images/abida.jpg',
    gradient: 'linear-gradient(135deg, #600040 0%, #1a0015 100%)',
    initials: 'AP',
    shortBio: 'The living embodiment of Sufi devotion, whose voice is considered a direct channel between the divine and human.',
    bio: `Abida Parveen, born on February 20, 1954, in Larkana, Sindh, Pakistan, is the most celebrated Sufi vocalist of the contemporary era. Often called the "Queen of Sufi Music," her deep, powerful voice carries within it centuries of mystic tradition.\n\nTrained by her father Ghulam Haider, she grew up immersed in the poetry of the Sufi saints of Sindh: Shah Abdul Latif Bhittai, Sachal Sarmast, and Bulleh Shah.\n\nAbida Parveen's art is marked by its ecstatic quality — she does not merely sing; she appears to enter a state of divine intoxication (wajd), taking her audience into realms of spiritual experience. Her renditions of kafi are considered definitive.\n\nShe remains an active and towering presence in world music.`,
    timeline: [
      { year: '1954', event: 'Born in Larkana, Sindh, into a musical family' },
      { year: '1960s', event: 'Begins training under her father Ghulam Haider' },
      { year: '1973', event: 'First recording; establishes presence on Radio Pakistan' },
      { year: '1980s', event: 'National and international recognition grows' },
      { year: '1996', event: 'Performs at WOMAD; reaches global audiences' },
      { year: '2012', event: 'Receives Sitara-e-Imtiaz; continues active performing career' },
    ],
    kalam: [
      {
        title: 'Tere Ishq Mein',
        poet: 'Bulleh Shah',
        language: 'Punjabi',
        verses: [
          'Tere ishq mein jo kho gaya',
          'Woh duniya se bhi kho gaya',
          'Bulleh Shah asaan marna nahin',
          'Jad murshad nazar aai ho'
        ]
      },
      {
        title: 'Mast Qalandar',
        poet: 'Amir Khusro / Folk',
        language: 'Roman Urdu',
        verses: [
          'Dama dam mast qalandar',
          'Ali da pehla number',
          'Ho ho man jiye sadaa ho',
          'Sindri da sehwan da sakhi Shahbaaz Qalandar'
        ]
      }
    ],
    mediaLinks: []
  }
];

/* ── State ───────────────────────────────────────────────────── */
let currentFilter = 'all';
let currentSearch = '';
let currentArtistId = null;
let currentTab = 'biography';

/* ── DOM References ──────────────────────────────────────────── */
const navbar         = document.getElementById('navbar');
const hamburger      = document.getElementById('hamburger');
const navLinks       = document.getElementById('navLinks');
const heroSearch     = document.getElementById('heroSearch');
const searchClear    = document.getElementById('searchClear');
const filterBtns     = document.querySelectorAll('.filter-btn');
const artistsGrid    = document.getElementById('artistsGrid');
const noResults      = document.getElementById('noResults');
const searchInfo     = document.getElementById('searchInfo');
const modalOverlay   = document.getElementById('modalOverlay');
const modal          = document.getElementById('modal');
const modalClose     = document.getElementById('modalClose');

/* ── Particles ───────────────────────────────────────────────── */
function createParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  const count = 18;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('div');
    dot.className = 'particle-dot';
    const size = Math.random() * 4 + 2;
    dot.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      bottom: ${Math.random() * 40}%;
      --duration: ${Math.random() * 6 + 5}s;
      --delay: ${Math.random() * -8}s;
      opacity: ${Math.random() * 0.5 + 0.1};
    `;
    container.appendChild(dot);
  }
}

/* ── LocalStorage helpers ────────────────────────────────────── */
function getStoredLinks(artistId) {
  try {
    const data = localStorage.getItem(`rooh_media_${artistId}`);
    return data ? JSON.parse(data) : [];
  } catch (e) { return []; }
}

function saveStoredLinks(artistId, links) {
  try {
    localStorage.setItem(`rooh_media_${artistId}`, JSON.stringify(links));
  } catch (e) {}
}

function getAllLinks(artist) {
  const stored = getStoredLinks(artist.id);
  return [...(artist.mediaLinks || []), ...stored];
}

/* ── Render Cards ────────────────────────────────────────────── */
function renderCards() {
  artistsGrid.innerHTML = '';
  const filtered = getFilteredArtists();

  if (filtered.length === 0) {
    noResults.style.display = 'block';
    searchInfo.style.display = 'none';
  } else {
    noResults.style.display = 'none';
    if (currentSearch) {
      searchInfo.style.display = 'block';
      searchInfo.textContent = `${filtered.length} result${filtered.length !== 1 ? 's' : ''} for "${currentSearch}"`;
    } else {
      searchInfo.style.display = 'none';
    }
    filtered.forEach((artist, idx) => {
      const card = buildCard(artist, idx);
      artistsGrid.appendChild(card);
    });
  }
}

function getFilteredArtists() {
  return artists.filter(artist => {
    const matchesFilter = currentFilter === 'all' || artist.genres.includes(currentFilter);
    const matchesSearch = !currentSearch ||
      artist.name.toLowerCase().includes(currentSearch) ||
      artist.urduName.includes(currentSearch) ||
      artist.title.toLowerCase().includes(currentSearch) ||
      artist.genres.some(g => g.toLowerCase().includes(currentSearch)) ||
      artist.bio.toLowerCase().includes(currentSearch) ||
      artist.shortBio.toLowerCase().includes(currentSearch) ||
      artist.birthplace.toLowerCase().includes(currentSearch) ||
      artist.kalam.some(k =>
        k.title.toLowerCase().includes(currentSearch) ||
        k.poet.toLowerCase().includes(currentSearch) ||
        k.verses.some(v => v.toLowerCase().includes(currentSearch))
      );
    return matchesFilter && matchesSearch;
  });
}

function buildCard(artist, idx) {
  const card = document.createElement('div');
  card.className = 'artist-card fade-in';
  card.style.cssText = `--card-gradient: ${artist.gradient}; animation-delay: ${idx * 0.06}s;`;
  card.setAttribute('role', 'listitem');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `${artist.name} — ${artist.title}`);

  // Check if image likely exists (JS can't pre-check, show initials by default, swap on load)
  const imgEl = new Image();
  imgEl.src = artist.image;
  const showImage = false; // will be toggled via onload below

  const genreTagsHtml = artist.genres.slice(0, 2).map(g =>
    `<span class="genre-tag">${g}</span>`
  ).join('');

  const highlightedName = highlightText(artist.name, currentSearch);
  const highlightedBio = highlightText(artist.shortBio, currentSearch);

  card.innerHTML = `
    <div class="card-visual">
      <div class="card-bg" style="background: ${artist.gradient};"></div>
      <img
        class="card-image"
        src="${artist.image}"
        alt="${artist.name}"
        style="display:none;"
        loading="lazy"
      />
      <div class="card-initials">${artist.initials}</div>
      <div class="card-overlay-badge">${genreTagsHtml}</div>
    </div>
    <div class="card-body">
      <p class="card-years">${artist.years}</p>
      <h3 class="card-name">${highlightedName}</h3>
      <p class="card-urdu">${artist.urduName}</p>
      <p class="card-title">${artist.title}</p>
      <p class="card-bio">${highlightedBio}</p>
    </div>
    <div class="card-footer">
      <span class="card-birthplace">
        <i class="fas fa-map-marker-alt"></i>
        ${artist.birthplace.split(',')[0]}
      </span>
      <span class="card-cta">
        View Profile <i class="fas fa-arrow-right"></i>
      </span>
    </div>
  `;

  // Try to load the image
  const imgInCard = card.querySelector('.card-image');
  const initialsInCard = card.querySelector('.card-initials');
  imgInCard.onload = function() {
    imgInCard.style.display = 'block';
    initialsInCard.style.display = 'none';
  };
  imgInCard.onerror = function() {
    imgInCard.style.display = 'none';
    initialsInCard.style.display = 'flex';
  };

  card.addEventListener('click', () => openModal(artist.id));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal(artist.id);
    }
  });

  return card;
}

function highlightText(text, query) {
  if (!query || query.length < 2) return escapeHtml(text);
  const escaped = escapeHtml(text);
  const re = new RegExp(`(${escapeRegex(query)})`, 'gi');
  return escaped.replace(re, '<mark class="search-highlight">$1</mark>');
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/* ── Filter Logic ────────────────────────────────────────────── */
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderCards();
  });
});

function setFilter(genre) {
  filterBtns.forEach(b => {
    b.classList.toggle('active', b.dataset.filter === genre);
  });
  currentFilter = genre;
  renderCards();
}
window.setFilter = setFilter;

/* ── Search Logic ────────────────────────────────────────────── */
heroSearch.addEventListener('input', () => {
  currentSearch = heroSearch.value.trim().toLowerCase();
  searchClear.style.display = currentSearch ? 'flex' : 'none';
  renderCards();

  // If there's a search and section is not visible, scroll
  if (currentSearch) {
    const section = document.getElementById('artists');
    const rect = section.getBoundingClientRect();
    if (rect.top > window.innerHeight || rect.bottom < 0) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
});

searchClear.addEventListener('click', clearSearch);

function clearSearch() {
  heroSearch.value = '';
  currentSearch = '';
  searchClear.style.display = 'none';
  renderCards();
}
window.clearSearch = clearSearch;

/* ── Navbar scroll effect ────────────────────────────────────── */
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);

  // Active nav link by section
  const sections = document.querySelectorAll('section[id], footer[id]');
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}, { passive: true });

/* ── Hamburger menu ──────────────────────────────────────────── */
hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close menu on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (navLinks.classList.contains('open') && !navbar.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});

/* ── Modal ───────────────────────────────────────────────────── */
function openModal(artistId) {
  const artist = artists.find(a => a.id === artistId);
  if (!artist) return;

  currentArtistId = artistId;
  currentTab = 'biography';

  // Populate header
  const imgEl = document.getElementById('modalArtistImage');
  const img = new Image();
  img.src = artist.image;
  img.alt = artist.name;
  img.onload = function() {
    imgEl.innerHTML = '';
    imgEl.appendChild(img);
  };
  img.onerror = function() {
    imgEl.innerHTML = `
      <div class="modal-initials-circle" style="background: ${artist.gradient};">
        ${artist.initials}
      </div>`;
  };
  // Set default initials immediately
  imgEl.innerHTML = `
    <div class="modal-initials-circle" style="background: ${artist.gradient};">
      ${artist.initials}
    </div>`;

  document.getElementById('modalGenreTags').innerHTML =
    artist.genres.map(g => `<span class="genre-tag">${g}</span>`).join('');

  document.getElementById('modalArtistName').textContent = artist.name;
  document.getElementById('modalArtistUrdu').textContent = artist.urduName;
  document.getElementById('modalArtistTitle').textContent = artist.title;

  const yearsEl = document.getElementById('modalYears');
  yearsEl.querySelector('span').textContent = artist.years;

  const birthEl = document.getElementById('modalBirthplace');
  birthEl.querySelector('span').textContent = artist.birthplace;

  // Set modal header gradient
  document.getElementById('modalHero').style.background =
    `linear-gradient(180deg, ${hexToRgba(artist.gradient)}, transparent)`;

  // Populate tabs
  renderBiographyTab(artist);
  renderTimelineTab(artist);
  renderKalamTab(artist);
  renderMediaTab(artist);

  // Reset to biography tab
  switchTab('biography');

  // Show modal
  modalOverlay.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  modal.scrollTop = 0;

  // Focus management
  setTimeout(() => modal.focus(), 50);
}

function hexToRgba(gradient) {
  // Just return a dark crimson rgba for overlay
  return 'rgba(139, 0, 0, 0.18)';
}

function closeModal() {
  modalOverlay.style.display = 'none';
  document.body.style.overflow = '';
  currentArtistId = null;
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalOverlay.style.display === 'flex') closeModal();
});

/* ── Tab switching ───────────────────────────────────────────── */
document.querySelectorAll('.modal-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    switchTab(tab.dataset.tab);
  });
});

function switchTab(tabId) {
  currentTab = tabId;
  document.querySelectorAll('.modal-tab').forEach(t => {
    const isActive = t.dataset.tab === tabId;
    t.classList.toggle('active', isActive);
    t.setAttribute('aria-selected', isActive);
  });
  document.querySelectorAll('.tab-content').forEach(c => {
    c.classList.toggle('active', c.id === `tab-${tabId}`);
  });
}

/* ── Tab Content Renderers ───────────────────────────────────── */
function renderBiographyTab(artist) {
  const el = document.getElementById('biographyContent');
  const paragraphs = artist.bio.split('\n\n').filter(p => p.trim());
  el.innerHTML = paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('');
}

function renderTimelineTab(artist) {
  const el = document.getElementById('timelineContent');
  el.innerHTML = artist.timeline.map(item => `
    <div class="timeline-item">
      <p class="timeline-year">${escapeHtml(item.year)}</p>
      <p class="timeline-event">${escapeHtml(item.event)}</p>
    </div>
  `).join('');
}

function renderKalamTab(artist) {
  const el = document.getElementById('kalamContent');
  if (!artist.kalam || artist.kalam.length === 0) {
    el.innerHTML = '<p style="color:var(--white-40); font-style:italic;">No kalam recorded for this artist yet.</p>';
    return;
  }
  el.innerHTML = artist.kalam.map(piece => `
    <div class="kalam-piece">
      <h3 class="kalam-title">${escapeHtml(piece.title)}</h3>
      <div class="kalam-meta">
        <span class="kalam-poet"><i class="fas fa-feather"></i> ${escapeHtml(piece.poet)}</span>
        <span class="kalam-lang"><i class="fas fa-language"></i> ${escapeHtml(piece.language)}</span>
      </div>
      <div class="kalam-verses">
        ${piece.verses.map(v => `<p class="kalam-verse">${escapeHtml(v)}</p>`).join('')}
      </div>
    </div>
  `).join('');
}

function renderMediaTab(artist) {
  const el = document.getElementById('mediaContent');
  const allLinks = getAllLinks(artist);

  const linksHtml = allLinks.length > 0
    ? allLinks.map((link, idx) => buildMediaLinkCard(link, idx, artist.id)).join('')
    : '<p class="media-empty"><i class="fas fa-link" style="opacity:0.4; margin-right:0.4rem;"></i>No media links yet. Add one below.</p>';

  el.innerHTML = `
    <div class="media-links-list" id="mediaLinksList">${linksHtml}</div>
    <div class="add-media-form">
      <h3 class="form-title"><i class="fas fa-plus-circle"></i> Add a Link</h3>
      <form id="addMediaForm" class="media-form">
        <div class="form-row">
          <div class="form-group">
            <label for="mediaPlatform">Platform</label>
            <select id="mediaPlatform" class="form-control">
              <option value="YouTube">YouTube</option>
              <option value="Instagram">Instagram</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div class="form-group">
            <label for="mediaTitle">Title</label>
            <input type="text" id="mediaTitle" class="form-control" placeholder="e.g. Tere Ishq Nachaya — Live 1990" required />
          </div>
        </div>
        <div class="form-group">
          <label for="mediaUrl">URL</label>
          <input type="url" id="mediaUrl" class="form-control" placeholder="https://youtube.com/watch?v=..." required />
        </div>
        <button type="submit" class="btn-submit">
          <i class="fas fa-plus"></i> Add Link
        </button>
      </form>
    </div>
  `;

  // Wire form submit
  document.getElementById('addMediaForm').addEventListener('submit', (e) => {
    e.preventDefault();
    handleAddMediaLink(artist.id);
  });

  // Wire delete buttons
  el.querySelectorAll('.btn-delete-link').forEach(btn => {
    btn.addEventListener('click', () => {
      const linkIdx = parseInt(btn.dataset.storedIndex, 10);
      deleteMediaLink(artist.id, linkIdx);
    });
  });
}

function buildMediaLinkCard(link, globalIdx, artistId) {
  const platform = (link.platform || 'Other').toLowerCase();
  let iconClass = 'fas fa-link';
  let platformClass = 'other';
  if (platform === 'youtube') {
    iconClass = 'fab fa-youtube';
    platformClass = 'youtube';
  } else if (platform === 'instagram') {
    iconClass = 'fab fa-instagram';
    platformClass = 'instagram';
  }

  // Only stored links (not artist.mediaLinks) get a delete button
  // We'll figure out which are stored based on index vs artist.mediaLinks.length
  const artist = artists.find(a => a.id === artistId);
  const builtInCount = (artist && artist.mediaLinks) ? artist.mediaLinks.length : 0;
  const isStored = globalIdx >= builtInCount;
  const storedIndex = globalIdx - builtInCount;

  const deleteBtn = isStored
    ? `<button class="btn-delete-link" data-stored-index="${storedIndex}" title="Remove link" type="button">
         <i class="fas fa-trash-alt"></i>
       </button>`
    : '';

  return `
    <div class="media-link-card">
      <div class="media-platform-icon ${platformClass}">
        <i class="${iconClass}"></i>
      </div>
      <div class="media-link-info">
        <p class="media-link-title">${escapeHtml(link.title || 'Untitled')}</p>
        <p class="media-link-url">${escapeHtml(link.url || '')}</p>
      </div>
      <div class="media-link-actions">
        <a href="${escapeHtml(link.url || '#')}" target="_blank" rel="noopener noreferrer"
           class="btn-open-link" title="Open link">
          <i class="fas fa-external-link-alt"></i>
        </a>
        ${deleteBtn}
      </div>
    </div>
  `;
}

function handleAddMediaLink(artistId) {
  const platform = document.getElementById('mediaPlatform').value;
  const title = document.getElementById('mediaTitle').value.trim();
  const url = document.getElementById('mediaUrl').value.trim();

  if (!title || !url) return;

  const stored = getStoredLinks(artistId);
  stored.push({ platform, title, url });
  saveStoredLinks(artistId, stored);

  // Re-render media tab
  const artist = artists.find(a => a.id === artistId);
  if (artist) renderMediaTab(artist);
}

function deleteMediaLink(artistId, storedIndex) {
  const stored = getStoredLinks(artistId);
  if (storedIndex >= 0 && storedIndex < stored.length) {
    stored.splice(storedIndex, 1);
    saveStoredLinks(artistId, stored);
    const artist = artists.find(a => a.id === artistId);
    if (artist) renderMediaTab(artist);
  }
}

/* ── Intersection Observer for section animations ────────────── */
function observeSections() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.stat-card, .about-text, .about-stats, .section-header').forEach(el => {
    observer.observe(el);
  });
}

/* ── Init ────────────────────────────────────────────────────── */
function init() {
  createParticles();
  renderCards();
  observeSections();
}

document.addEventListener('DOMContentLoaded', init);
