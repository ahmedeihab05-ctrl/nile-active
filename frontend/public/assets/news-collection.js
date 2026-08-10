/**
 * @typedef {'article'|'event'|'coverage'|'invite'|'pending'} NewsEntryType
 * @typedef {{
 *   id:string,
 *   type:NewsEntryType,
 *   title:string,
 *   summary:string,
 *   date?:string,
 *   outlet?:string,
 *   url?:string|null,
 *   byline?:string,
 *   role?:string,
 *   readTime?:string,
 *   image?:string,
 *   imageAlt?:string,
 *   quote?:string,
 *   body?:string[],
 *   venue?:string,
 *   partners?:string,
 *   actionHref?:string,
 *   actionLabel?:string,
 *   status?:string
 * }} NewsEntry
 */

/** @type {ReadonlyArray<NewsEntry>} */
window.NILE_NEWS_ENTRIES = Object.freeze([
  {
    id: 'khartoum-screening',
    type: 'event',
    title: 'Khartoum documentary screening',
    summary: 'A screening at SUSU Cinema with the Native Voice Films production team, followed by a post-screening Q&A.',
    date: '22 November 2026',
    venue: 'SUSU Cinema',
    partners: 'Native Voice Films production team',
    // TODO: add the Khartoum screening RSVP or ticket link when it exists.
    url: null
  },
  {
    id: 'run-for-sudan-debut',
    type: 'article',
    title: 'Run for Sudan: The Debut',
    summary: 'How 96 runners, 31 societies and £9,860 raised across donation platforms turned a Southampton start line into Nile Active’s public launch.',
    date: 'Southampton · 2026',
    byline: 'Nile Active editorial desk',
    role: 'Founding campaign record',
    readTime: '4 min read',
    image: 'img/run_sequence.jpg',
    imageAlt: 'Nile Active runners illustrated in a sequence from standing to sprinting',
    quote: 'Nile Active turned a start line into a whole city moving for Sudan.',
    body: [
      'Run for Sudan began with the University of Southampton Sudanese Society and expanded into a university and city coalition. At the ABP Southampton Marathon Festival, 96 runners took on distances from 5K to the full marathon while 31 societies helped carry the campaign across campus and into the wider community.',
      'The campaign raised £9,860 across donation platforms. Its green shirts and the phrase Al Haraka Barakah, meaning movement is blessing, made the group visible on the course and in the charity village, where runners and supporters gathered around Sudanese tea, Ethiopian coffee and a shared purpose: keeping Sudan in public view.',
      'Sudanese Olympian Sadam Koumi led the warm-up and started the run with the group. British marathoner Mahamed Mahamed visited the stand and met the runners. The Nile Active Press Kit records Koumi’s line, “Nile Active turned a start line into a whole city moving for Sudan,” alongside Mahamed’s: “Sport can carry real humanitarian weight. This is what it looks like.”',
      'The story travelled beyond race day. Nile Active’s existing archive records BBC Radio coverage and a Southern Daily Echo feature, while In Common documented both the build-up and the result. The marathon also marked Nile Active’s public launch, turning a one-day campaign into a longer programme of sport, culture and community action for Sudan.'
    ]
  },
  {
    id: 'sadam-koumi-field-note',
    type: 'article',
    title: 'A start line big enough for a city',
    summary: 'Sadam Koumi’s Press Kit line frames the debut as a public act of solidarity, not only a race.',
    byline: 'Sadam Koumi',
    role: 'Sudanese Olympian · 400m',
    readTime: '2 min read',
    image: 'img/rfs1_right.jpg',
    imageAlt: 'Nile Festival graphic featuring a bird carrying a bright star',
    quote: 'Nile Active turned a start line into a whole city moving for Sudan.',
    body: [
      'Sadam Koumi’s approved Press Kit quote gives the founding campaign its clearest frame: “Nile Active turned a start line into a whole city moving for Sudan.” The scale was visible in the numbers, but the point was collective presence. Ninety-six runners and 31 societies arrived with different distances, different levels of experience and one shared reason to be seen.',
      'Koumi led the group’s warm-up and started the run at the ABP Southampton Marathon Festival. That role placed a Sudanese Olympian at the centre of a student-led campaign for Sudan, connecting elite sport with a public movement open to first-time 5K runners and full marathoners alike.',
      'The line also captures what lasted after the start. The green shirts moved across Southampton, the charity village became a gathering place, and the campaign travelled into local and broadcast coverage. A start line became more than a timetable marker. It became a point where a city could assemble, carry Sudan together and make the movement visible.'
    ]
  },
  {
    id: 'mahamed-mahamed-field-note',
    type: 'article',
    title: 'When sport carries humanitarian weight',
    summary: 'Mahamed Mahamed’s Press Kit quote places responsibility beside performance.',
    byline: 'Mahamed Mahamed',
    role: 'British marathoner',
    readTime: '2 min read',
    image: 'img/rfs2_left.jpg',
    imageAlt: 'Run for Sudan poster artwork in cream and green',
    quote: 'Sport can carry real humanitarian weight. This is what it looks like.',
    body: [
      'Mahamed Mahamed’s approved Press Kit quote is direct: “Sport can carry real humanitarian weight. This is what it looks like.” At Run for Sudan, that weight did not sit on one athlete or one result. It was distributed across runners, organisers, societies, partners and supporters who used a public sporting event to raise funds and keep Sudan visible.',
      'Mahamed visited the campaign stand during the ABP Southampton Marathon Festival, met the team and supported runners taking on distances from 5K to the full marathon. His presence linked the local campaign to Southampton’s wider running culture without changing its centre of gravity: the humanitarian crisis in Sudan and the communities organising in response.',
      'The campaign’s £9,860 total matters because it records practical support. The visibility matters too. Green shirts on the course, Sudanese tea and Ethiopian coffee in the charity village, athlete support and media coverage all helped carry the same message into different spaces. Performance drew attention; community gave that attention purpose.'
    ]
  },
  {
    id: 'in-common-preview',
    type: 'coverage',
    outlet: 'In Common',
    date: '30 April 2026',
    title: 'University of Southampton students to run for Sudan',
    url: 'https://www.in-common.co.uk/2026/04/30/university-of-southampton-students-to-run-for-sudan/',
    summary: 'A pre-race report on the student-led coalition, its fundraising purpose and the nearly 100 runners preparing to take part.'
  },
  {
    id: 'daily-echo-feature',
    type: 'coverage',
    outlet: 'Southern Daily Echo',
    date: '7 May 2026',
    title: 'Southampton students run in support of Sudan',
    // TODO: need the original Southern Daily Echo article URL.
    url: null,
    summary: 'The feature recorded how the student campaign brought runners and societies together in Southampton in support of Sudan.'
  },
  {
    id: 'in-common-recap',
    type: 'coverage',
    outlet: 'In Common',
    date: '8 May 2026',
    title: 'Run for Sudan: Olympian and marathon runner support Southampton students at ABP Marathon',
    url: 'https://www.in-common.co.uk/2026/05/08/run-for-sudan-olympian-and-marathon-runner-support-southampton-students-at-abp-marathon/',
    summary: 'A post-race account of the green-shirted runners, athlete support, charity village and campaign total approaching £10,000.'
  },
  {
    id: 'abp-recap',
    type: 'coverage',
    outlet: 'ABP Southampton Marathon Festival',
    date: '22 May 2026',
    title: 'Run for Sudan: Southampton students make striking debut at ABP Southampton Marathon Festival',
    url: 'https://www.southamptonmarathon.co.uk/blog-posts/run-for-sudan-southampton-students-make-striking-debut-at-abp-southampton-marathon-festival',
    summary: 'The official event recap documents the campaign’s race-day presence, athlete support and plans to build beyond the debut.'
  },
  {
    id: 'bbc-radio-coverage',
    type: 'coverage',
    outlet: 'BBC Radio',
    date: 'Date to confirm',
    title: 'Broadcast segment title to confirm',
    // TODO: need the BBC Radio programme title, broadcast date and source link.
    url: null,
    summary: 'Nile Active’s existing archive records broadcast coverage of the campaign; the programme details still need to be supplied.'
  },
  {
    id: 'msn-coverage',
    type: 'coverage',
    outlet: 'MSN',
    date: 'Date to confirm',
    title: 'Coverage headline to confirm',
    // TODO: need the original MSN publication date, headline and source link.
    url: null,
    summary: 'MSN is named in the existing Nile Active coverage record, but the original publication details are not stored in the repository.'
  },
  {
    id: 'yahoo-coverage',
    type: 'coverage',
    outlet: 'Yahoo News',
    date: 'Date to confirm',
    title: 'Coverage headline to confirm',
    // TODO: need the original Yahoo News publication date, headline and source link.
    url: null,
    summary: 'Yahoo News is named in the existing Nile Active coverage record, but the original publication details are not stored in the repository.'
  },
  {
    id: 'community-voices',
    type: 'invite',
    title: 'Community Voices',
    summary: 'Runners, volunteers, organisers, artists and supporters can submit a first-person reflection, photograph or field note for the archive.',
    actionHref: '/contact.html',
    actionLabel: 'Submit your story'
  },
  {
    id: 'manchester-gala',
    type: 'pending',
    title: 'Manchester Gala recap',
    summary: 'Publishing after the event, once the programme, photographs and confirmed fundraising record are available.',
    status: 'Awaiting event record'
  },
  {
    id: 'annual-nile-festival',
    type: 'pending',
    title: 'Annual Nile Festival field report',
    summary: 'Planned after the next festival, with confirmed artists, programme details and photography.',
    status: 'Planned report'
  },
  {
    id: 'yaseen-story',
    type: 'pending',
    title: 'Yaseen’s story',
    summary: 'Awaiting a first-person draft, source material and approval before publication.',
    status: 'Awaiting contributor material'
  }
]);
