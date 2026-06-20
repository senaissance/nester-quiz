export const CHARACTER_BLURBS = {
  Designer: "Your eye for beauty and your desire to make things feel right are gifts. You probably notice when something looks off before you can even explain why, and you can't help wanting to fix it. That instinct to turn feeling into something visual is the heart of great design, and at the NEST, you can grow it into a real skill and a future career.",
  Builder: "You like seeing how things actually come together, and you're not satisfied with an idea until it's working in front of you. That hands-on persistence, the kind that keeps going until something runs right, is exactly what makes a strong builder. The NEST gives you the tools and the space to keep growing that skill.",
  Technologist: "You're someone who asks how things work, not just what they do. That kind of curiosity, the urge to open something up and understand it from the inside, is a powerful starting point for a career in tech. The NEST is full of systems and puzzles ready for someone like you to dig into.",
  Storyteller: "You know how to catch people's attention and hold it, whether that's through words, video, or just knowing the right thing to say. You probably sense when something's worth sharing before anyone else does. That instinct for story and voice is something you can build into a serious skill at the NEST.",
  Explorer: "You haven't landed on one path yet, and that's not something to fix, it's exactly where some of the best discoveries happen. Being open and curious before committing to a direction takes its own kind of courage. The NEST is built for people like you to explore at your own pace until something clicks.",
  Donor: "Lasting change takes resources behind it, and you're someone willing to put yours toward something that matters. Your generosity, especially when it's consistent, is what keeps free programs free for the next young person walking through the door.",
  Collaborator: "Where others might see a nonprofit asking for help, you see room for partnership. Whether it's through your business, your organization, or your network, you know how to open a door leading somewhere good. Connecting resources with talent is how opportunity actually gets created, and you're built for that.",
  Ambassador: "People listen when you talk, and you use that to point them toward something worth knowing about. Word of mouth from someone who genuinely believes in what they're sharing carries more weight than any campaign ever could, and sharing that belief is just part of who you are.",
  Alum: "You came through the NEST yourself, and you haven't forgotten what it meant. Staying connected and giving back to the place that shaped you takes its own kind of intention, and it's exactly how the next generation of NESters gets to see what's possible for them.",
};

export const HYBRID_BLURBS = {
  'Designer+Builder': "You want things to look right and work right, and you're not satisfied until both are true. You're the rare person who can see the whole picture and still care about the smallest detail underneath it.",
  'Designer+Technologist': "You're drawn to how things are made, not just how they look on the surface. You ask what's holding a design together as much as what it communicates, and you want to understand both sides of that equation.",
  'Designer+Storyteller': "You think visually and you think in narrative, and for you those are the same instinct. You don't just want something to look good, you want it to say something.",
  'Designer+Explorer': "You're creative, but you're not in a rush to define exactly what kind of creative yet. You like having your hands in something visual without locking in a single direction too early.",
  'Builder+Technologist': "You want to know how something works and then build it better yourself. Most people stop at one of those steps. You're interested in both.",
  'Builder+Storyteller': "You like making things, and you like telling people about it once you have. You're as motivated by the finished product as you are by getting others to see it.",
  'Builder+Explorer': "You're hands-on and curious, but you're still figuring out what you actually want to keep building. That's a strength, not indecision: you learn by doing first and deciding later.",
  'Technologist+Storyteller': "You understand how things work under the hood, and you're good at explaining that to people who don't. That combination, technical and clear, is rarer than people think.",
  'Technologist+Explorer': "You're curious about how things work, but you haven't landed on one system, tool, or problem yet. You're the type to go deep on whatever's in front of you, then go looking for the next thing.",
  'Storyteller+Explorer': "You notice things worth sharing, even if you're still figuring out your own story. You don't need to have it all mapped out to be the person people listen to.",
  'Donor+Collaborator': "You show up with more than one resource. Funding matters to you, and so does opening doors through your organization, because support works best in more than one form.",
  'Donor+Ambassador': "You back the NEST with your resources, and you talk about it too. Funding the mission while growing who knows about it multiplies the impact further than either one alone could.",
  'Donor+Alum': "You give back to the place that helped shape you, and you do it in a way that goes beyond memory. Supporting the NEST financially as someone who came through it yourself carries its own kind of weight.",
  'Collaborator+Ambassador': "You open doors through your network, and you make sure people understand why those doors matter. Partnership and word of mouth go further together than either one does alone, and you've got a hand in both.",
  'Collaborator+Alum': "You understand the NEST from the inside, and you're in a position to bring that understanding into a professional partnership. Few people can offer both perspectives at once.",
  'Ambassador+Alum': "You know the NEST firsthand, and you're not shy about sharing that experience with others. Your story carries weight precisely because you lived it.",
};

export const getHybridBlurb = (c1, c2) => {
  return HYBRID_BLURBS[`${c1}+${c2}`] || HYBRID_BLURBS[`${c2}+${c1}`] || '';
};

export const PROGRAMS_UNDER25 = {
  Designer: [
    { status: 'active', name: 'Digital Art Studio', meta: 'Drop-in studio, ages 14-24 · Fridays, 4:30–6 PM', description: 'A weekly studio class exploring design, illustration, and digital art without any pressure to commit. Great for getting your hands on creative tools and seeing what clicks.' },
    { status: 'active', name: 'Visual & UI/UX Design Course', meta: 'Pathway course, ages 17-24 · Tue/Wed/Thu, 4–6 PM', description: 'A season-long course where you\'ll build a client website, a print piece, and an app concept while learning professional tools like Figma and Adobe Illustrator.' },
    { status: 'active', name: 'BizzNEST Career Accelerator Program, Design Associate', meta: 'Paid role, ages 18-24 · 15–20 hrs/week', description: 'Gain paid work experience inside Digital NEST\'s Associate-powered creative agency, BizzNEST, working on design projects for clients while building your professional portfolio.' },
  ],
  Builder: [
    { status: 'active', name: 'Ctrl + Create', meta: 'Drop-in studio, ages 14-24 · Thursdays, 4:30–6 PM', description: 'A weekly studio class exploring software development and AI, building projects like web apps and chatbots. No experience needed to start.' },
    { status: 'active', name: 'Software Development Course', meta: 'Pathway course, ages 17-24 · Tue/Thu, 4–6 PM', description: 'A season-long course where you\'ll build software projects and develop the technical foundation to keep growing as a developer.' },
    { status: 'active', name: 'BizzNEST Career Accelerator Program, Software Development Associate', meta: 'Paid role, ages 18-24 · 15–20 hrs/week', description: 'Gain paid work experience inside Digital NEST\'s Associate-powered creative agency, BizzNEST, building software for clients with mentorship and career coaching along the way.' },
  ],
  Technologist: [
    { status: 'active', name: 'DnD: Technology & Dragons', meta: 'Drop-in studio, ages 14-24 · Tuesdays, 4:30–6 PM', description: 'A weekly studio class blending Dungeons & Dragons with technology, using tools like AI and Canva to build campaign elements while learning tech skills in a fun, low-key setting.' },
    { status: 'active', name: 'Information Technology (IT) Course', meta: 'Pathway course, ages 17-24 · Mon/Wed/Fri, 4–6 PM', description: 'A season-long course covering the foundations of IT support for hardware and software, preparing you for the CompTIA A+ certification.' },
    { status: 'active', name: 'BizzNEST Career Accelerator Program, IT Associate', meta: 'Paid role, ages 18-24 · 15–20 hrs/week', description: 'Gain paid work experience inside Digital NEST\'s Associate-powered creative agency, BizzNEST, applying your IT skills in a workplace setting with certification support and professional mentorship.' },
  ],
  Storyteller: [
    { status: 'active', name: 'Content Creators', meta: 'Drop-in studio, ages 14-24 · Mondays, 4:30–6 PM', description: 'A weekly studio class for building storytelling and digital media skills, applying marketing concepts to projects with hands-on content creation experience.' },
    { status: 'planned', name: 'Digital Marketing Course', meta: 'Pathway course, ages 17-24, coming soon · Schedule TBD', description: 'A new course launching soon, built for learning current digital marketing strategy and content. Not enrolling yet, but worth keeping an eye on.' },
    { status: 'active', name: 'BizzNEST Career Accelerator Program, Digital Marketing Associate', meta: 'Paid role, ages 18-24 · 15–20 hrs/week', description: 'Gain paid work experience inside Digital NEST\'s Associate-powered creative agency, BizzNEST, creating marketing and content work for clients while building your professional portfolio.' },
  ],
  Explorer: [
    { status: 'active', name: 'Quest Club', meta: 'Drop-in club, ages 14-17 · Wednesdays, 4–6 PM', description: 'A weekly space to explore your interests, discover different career paths, and build communication and leadership skills alongside other young people figuring things out.' },
    { status: 'active', name: 'Career Services', meta: 'Any age, any interest, no program required', description: 'Resume building, interview prep, and career navigation support, available to any member at any stage, whether or not you\'re enrolled in a specific program.' },
    { status: 'active', name: 'The NEST as your third place', meta: 'Any age', description: "You don't have to be in an active program to use the space, the technology, and the community. Some of the best parts of the NEST happen just by showing up." },
  ],
};

export const CTAS_PLUS25 = {
  Donor: { emoji: '💰', label: 'Donate', description: 'Your support directly funds free programs, technology, and mentorship for youth who wouldn\'t otherwise have access. Every dollar helps a young person build a path toward a sustainable career.', link: '#donate' },
  Collaborator: { emoji: '🤝', label: 'Collaborate', description: 'Hire a NEST Associate for design, development, IT, or marketing work through BizzNEST, partner with us on a project, or explore ways your organization can work alongside Digital NEST.', link: '#collaborate' },
  Ambassador: { emoji: '🌟', label: 'Become an Ambassador', description: 'Help spread the word about Digital NEST in your community, network, or workplace. Ambassadors connect new members, partners, and opportunities back to the NEST.', link: '#ambassador' },
  Alum: { emoji: '🪴', label: 'Reconnect as Alumni', description: 'If you came through Digital NEST yourself, this is your way back in: mentorship opportunities, alumni events, and a standing invitation to stay part of the family you grew up in.', link: '#alum' },
};
