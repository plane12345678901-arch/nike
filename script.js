const activities = [
  {name:'Lava Sprint',level:'ultra',icon:'🌋',desc:'Race from safe spot to safe spot. The floor is definitely lava.',quest:'Survive 3 rooms without touching the floor.'},
  {name:'Beat Boss',level:'ultra',icon:'🥁',desc:'Air-drum the loudest song you know like the final boss is watching.',quest:'Finish one full song without dropping the beat.'},
  {name:'Stair Quest',level:'ultra',icon:'🌀',desc:'Every staircase is a new level. Up, down, power-up, repeat.',quest:'Climb for 8 minutes at your own speed.'},
  {name:'Shadow Tag',level:'ultra',icon:'👾',desc:'Chase a friend’s shadow and stomp it before it escapes.',quest:'Score 10 shadow stomps.'},
  {name:'Speed Portal',level:'ultra',icon:'💨',desc:'Choose two landmarks. Zoom between them like you’re teleporting.',quest:'Complete 6 portal runs.'},
  {name:'Creature Chase',level:'ultra',icon:'🦖',desc:'Run like a raptor, hop like a frog, stomp like a giant.',quest:'Switch creatures every 30 seconds for 5 minutes.'},
  {name:'Pillow Gauntlet',level:'ultra',icon:'⚔️',desc:'Build an obstacle course from soft stuff. Then conquer it.',quest:'Complete your course 5 times.'},
  {name:'Freeze Frenzy',level:'ultra',icon:'🧊',desc:'Dance full power. Freeze instantly whenever the music stops.',quest:'Make it through 3 songs.'},
  {name:'Sidewalk Safari',level:'active',icon:'🔭',desc:'Walk until you spot five animals, real or drawn.',quest:'Find 5 creatures and name each one.'},
  {name:'Balloon Battle',level:'active',icon:'🎈',desc:'Keep a balloon off the ground using anything but your hands.',quest:'Get to 30 hits without a floor touch.'},
  {name:'Secret Agent',level:'active',icon:'🕵️',desc:'Sneak, roll, and duck through the house without being detected.',quest:'Cross 3 rooms in total silence.'},
  {name:'Chalk Worlds',level:'active',icon:'🖍️',desc:'Draw islands, portals, and paths. Then jump through your map.',quest:'Build and beat one giant chalk level.'},
  {name:'Mirror Match',level:'active',icon:'🪞',desc:'Copy your partner’s moves exactly. Try not to crack up.',quest:'Mirror each other for 5 minutes.'},
  {name:'Sock Basketball',level:'active',icon:'🧦',desc:'Rolled-up socks. Laundry basket hoop. Trick shots encouraged.',quest:'Sink 10 shots from 3 different spots.'},
  {name:'Moon Walk',level:'active',icon:'🌙',desc:'Take a walk after dark and pretend gravity is set to low.',quest:'Explore for 15 minutes.'},
  {name:'Animal Crossing',level:'active',icon:'🐸',desc:'Cross the room only by hopping, crawling, or waddling.',quest:'Use 5 different animal moves.'},
  {name:'Statue Glitch',level:'kinda',icon:'🗿',desc:'Strike increasingly weird poses. Hold them without glitching.',quest:'Hold 8 poses for 15 seconds each.'},
  {name:'Treasure Tidy',level:'kinda',icon:'💎',desc:'Every item you put away is treasure returned to its base.',quest:'Return 15 treasures before time runs out.'},
  {name:'Tape Maze',level:'kinda',icon:'➰',desc:'Make a twisty tape path and balance along every turn.',quest:'Walk the full maze backward and forward.'},
  {name:'Dice Moves',level:'kinda',icon:'🎲',desc:'Roll a die. That’s how many silly moves you have to invent.',quest:'Roll and move 6 times.'},
  {name:'Slow-Mo Hero',level:'kinda',icon:'🦸',desc:'Do ordinary things in dramatic, super slow motion.',quest:'Cross the room in exactly 2 minutes.'},
  {name:'Bubble Patrol',level:'kinda',icon:'🫧',desc:'Pop every bubble before it lands. One finger only.',quest:'Defeat 25 bubbles.'},
  {name:'Color Hunt',level:'kinda',icon:'🌈',desc:'Pick a color, then roam around finding everything that matches.',quest:'Find 10 objects in one color.'},
  {name:'Balance Buff',level:'kinda',icon:'⚖️',desc:'Stand on one foot during loading screens or TV ads.',quest:'Earn 3 minutes of total balance time.'},
  {name:'Couch Stretch',level:'lazy',icon:'🛋️',desc:'Stay comfy. Reach high, twist gently, and stretch every direction.',quest:'Try 6 stretches without leaving the couch.'},
  {name:'Toe DJ',level:'lazy',icon:'🎛️',desc:'Lie down and conduct a whole song using only your feet.',quest:'Toe-DJ one complete track.'},
  {name:'Blanket Burrito',level:'lazy',icon:'🌯',desc:'Roll yourself in a blanket, then wriggle free. Peak technique.',quest:'Escape the blanket 3 times.'},
  {name:'Ad Break Move',level:'lazy',icon:'📺',desc:'Every break is a tiny movement quest: reach, shake, or wiggle.',quest:'Complete 5 mini-break moves.'},
  {name:'Book Balance',level:'lazy',icon:'📚',desc:'Balance a book on your head while walking very, very carefully.',quest:'Make one lap without a drop.'},
  {name:'Finger Dance',level:'lazy',icon:'🖐️',desc:'Create choreography for your fingers. Give them stage names.',quest:'Perform a 30-second finger routine.'},
  {name:'Cloud Reach',level:'lazy',icon:'☁️',desc:'From the floor, stretch arms and legs toward imaginary clouds.',quest:'Catch 10 clouds from 10 directions.'},
  {name:'Laugh Level',level:'lazy',icon:'😂',desc:'Try to make someone laugh using only movement. No words allowed.',quest:'Get 3 laughs with your silent routine.'}
];

const grid = document.querySelector('#activityGrid');
const dialog = document.querySelector('#moveDialog');
const levelNames = {ultra:'ULTRA ACTIVE',active:'ACTIVE',kinda:'KINDA ACTIVE',lazy:'LAZY-ISH'};
let currentFilter = 'all';

function render(filter='all') {
  grid.innerHTML = '';
  const shown = activities.filter(a => filter === 'all' || a.level === filter);
  shown.forEach((activity) => {
    const index = activities.indexOf(activity) + 1;
    const card = document.createElement('article');
    card.className = 'activity-card'; card.dataset.level = activity.level; card.tabIndex = 0;
    card.innerHTML = `<div class="activity-visual"><span class="activity-number">#${String(index).padStart(2,'0')}</span><span class="activity-level">${levelNames[activity.level]}</span><span class="activity-icon">${activity.icon}</span></div><div class="activity-body"><h3>${activity.name}</h3><p>${activity.desc}</p><div class="card-action"><span>VIEW QUEST</span><span>↗</span></div></div>`;
    card.addEventListener('click', () => openMove(activity));
    card.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' ') { e.preventDefault(); openMove(activity); }});
    grid.appendChild(card);
  });
}

function openMove(activity) {
  document.querySelector('#dialogLevel').textContent = `MOVE TYPE / ${levelNames[activity.level]}`;
  document.querySelector('#dialogIcon').textContent = activity.icon;
  document.querySelector('#dialogTitle').textContent = activity.name;
  document.querySelector('#dialogDescription').textContent = activity.desc;
  document.querySelector('#dialogQuest').textContent = activity.quest;
  dialog.showModal();
  document.querySelector('#dialogIcon').classList.remove('pop');
  requestAnimationFrame(()=>document.querySelector('#dialogIcon').classList.add('pop'));
  beep(540, .06);
}

document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => {
  document.querySelector('.filter.active').classList.remove('active'); btn.classList.add('active');
  currentFilter = btn.dataset.filter; render(currentFilter); beep(340,.04);
}));
document.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.querySelector('#startBtn').addEventListener('click',()=>{dialog.close();toast('QUEST STARTED — YOU GOT THIS! +10 XP');beep(680,.12)});
document.querySelector('#randomBtn').addEventListener('click',()=>{
  const pool = activities.filter(a=>currentFilter==='all'||a.level===currentFilter);
  const pick = pool[Math.floor(Math.random()*pool.length)];
  const btn=document.querySelector('#randomBtn'); btn.animate([{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:500});
  setTimeout(()=>openMove(pick),350);
});
document.querySelectorAll('.join-btn').forEach(btn=>btn.addEventListener('click',()=>{toast(`${btn.dataset.mission.toUpperCase()} — MISSION LOCKED IN!`);beep(620,.1)}));
document.querySelector('#signupForm').addEventListener('submit',e=>{
  e.preventDefault();
  const player = new FormData(e.currentTarget).get('playerName');
  toast(`${String(player).toUpperCase()} — YOUR SPOT IS SAVED!`);
  beep(720,.14);
  e.currentTarget.reset();
});

let soundOn=false;
document.querySelector('#soundBtn').addEventListener('click',e=>{soundOn=!soundOn;e.currentTarget.textContent=`SOUND: ${soundOn?'ON':'OFF'}`;e.currentTarget.setAttribute('aria-pressed',soundOn);if(soundOn)beep(500,.08)});
function beep(freq,duration){if(!soundOn)return;const ctx=new (window.AudioContext||window.webkitAudioContext)();const osc=ctx.createOscillator();const gain=ctx.createGain();osc.type='square';osc.frequency.value=freq;gain.gain.setValueAtTime(.04,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+duration);osc.connect(gain).connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+duration)}
function toast(message){const el=document.querySelector('#toast');el.textContent=message;el.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove('show'),2600)}
render();
