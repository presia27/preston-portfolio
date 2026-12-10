export interface ProjectDescription {
  id: number;
  featured: boolean; // specifies whether a project is a featured project (front-page project)
  title: string;
  role: string;
  association: string;
  client: string | null;
  stack: string[];
  startDate: string; // use ISO-8601 format please
  endDate: string | null; // use ISO-8601 format please; null means it hasn't ended
  projectPage: string | null;
  liveSite: string | null;
  synopsis: string;
  longDescription: string;
  contributions: string[];
  pageDetails?: PageDetailsDescription[];
  images: ProjectImages;
  contributors: ContributorSection[];
}

interface PageDetailsDescription {
  section: string;
  title: string;
  description?: string;
  subcontent: DetailsSubcontent[];
}

type SubcontentTypes = 'listpoint' | 'image';

interface DetailsSubcontent {
  type: SubcontentTypes;
  heading: string; // Bold text for listpoint, alt text for image
  content: string; // text for listpoint, URL for image
}

interface ImageData {
  url: string;
  altText: string;
  width?: string;
  height?: string;
}

interface ProjectImages {
  cardImage: string; // alt text inserted programatically
  bannerImage: ImageData;
  gallery: ImageData[];
}

interface ContributorSection {
  name: string;
  url: string | null;
}

export const projects: ProjectDescription[] = [
  {
    id: 14,
    featured: true,
    title: "CableNET 2.0",
    role: "Back end developer",
    association: "Personal Project",
    client: null,
    stack: ["Go", "HTML", "ffmpeg"],
    startDate: "2026-09-01",
    endDate: "2026-11-26",
    projectPage: "https://github.com/presia27/cablenet",
    liveSite: null,
    synopsis: "Manage the transcoding of multiple live video feeds. Re-encode and re-mux live streams into HLS format suitable for web delivery and manage them through an API.",
    longDescription: "Re-encode and repackage live feeds from any format supported by the transcoding tool FFmpeg into the HTTP Live Streaming (HLS) format suitable for delivery to a web client. This tool allows you to manage multiple live feeds with start and stop capability accessible through an API and web portal. Configuration of different feeds is manageable through a JSON file. THIS SOFTWARE IS FOR \"RESEARCH PURPOSES\". ENSURE YOU HAVE THE PROPER RIGHTS TO REDISTRIBUTE ANY FEEDS YOU PROCESS THROUGH THIS PROGRAM.",
    contributions: [
      'Wrote code using Go concurrency patterns to start and stop video feeds specified in a JSON file using FFmpeg as a transcoding engine and muxer',
      'Wrote utilities to build a command line string compatible with FFmpeg',
      'Wrote a simple HTTP API for controlling the feeds on the server (also in Go)'
    ],
    images: {
      cardImage: "cablenet.png",
      bannerImage: {
        url: "#",
        altText: ""
      },
      gallery: []
    },
    contributors: [
      {
        name: 'Preston Sia',
        url: 'https://github.com/presia27/'
      }
    ],
    pageDetails: [
      {
        section: '',
        title: 'Context',
        description: 'Several years ago, I sought to develop a system to stream TV signals over my home network. Inspired by many apps that cable and satellite companies use, I wanted to be able to do this in my home using my antenna. While tuning software exists, the live streams that such software provides are sometimes difficult to work with. At the time, about a year before I officially began studying computer science, I used a hodgepodge of different frameworks to build a web based streaming system out of Python Flask, nginx (for receiving RTMP streams), HTML/JavaScript, and even Node for websockets in an attempt to monitor active viewers to determine when to start and stop streams. The transcoding itself was controlled by me opening up a terminal window on the computer I was using. If anything stopped working, I\'d have to physically go to that system (or use SSH I suppose) and restart the FFmpeg process. This system, despite its messiness, actually worked, albeit unreliably. In fact, it was so unreliable that I decided to shelve it. In the time since, I spent a lot of time working on other projects, but I always wanted to return to this with newfound knowledge of APIs and software engineering principles. This project is essentially a reboot of the old "Cablenet" as "Cablenet 2.0" which I detail below.',
        subcontent: []
      },
      {
        section: 'Problem 1',
        title: 'Video Feed Access Conflicts',
        description: "Consider this from a context of running a TV tuner server over a LAN (think TVHeadend or perhaps one of those HD HomeRun boxes). These devices have \"tuners\" inside them, and each \"tuner\" can tune to a single mux (physical channel as we call them here in the US) at a time. Each mux, however, may have multiple services.",
        subcontent: [
          {
            type: "listpoint",
            heading: "Too many users",
            content: "If everyone is watching a program on a different mux, and there are more people watching than there are tuners, at least one person would fail to load their desired content."
          },
          {
            type: "listpoint",
            heading: "Hoarders",
            content: "Without limited ways to control access, someone could easily cling to one of the feeds, reserving a tuner when other people want to watch. Software like TVHeadend supports controlling access to who can access the server or watch video feeds, but necessarily which ones or for how long, at least to my knowledge. Even then, it's desirable to me to have control on what content is available at a given time."
          }
        ]
      },
      {
        section: 'Problem 2',
        title: 'Bandwidth Issues',
        description: "By default, the pass-through streams are not re-encoded and exist as high-bandwidth MPEG-2 Transport Streams, about 6-12 Mbps per High-Definition service. This may not be suitable in networks with limited upload speeds. TVHeadend has a built in re-encoder, but using it often results in poor picture quality with limited adjustments." ,
        subcontent: []
      },
      {
        section: 'Goals',
        title: 'Controlled Access and Real-time Transcoding',
        description: "Provide an acceptable quality real-time video feed via a transcoding system that re-encodes the passthrough TVHeadend service feed of the available services. This must balance quality and bandwidth requirements, and should be flexible for tuning based on the underlying hardware. Latency should be low enough to be near live. Additionally, access to different muxes must be controlled. Here's what I've considered:",
        subcontent: [
          {
            type: "listpoint",
            heading: "Active monitoring of usage",
            content: "Make all services available and track who is actively using them, perhaps with time limits. Tracking active viewers was the attempted approach during the first version of CableNET. Viewing occurred in a web browser, and websockets was used to monitor who was actively watching. In theory the backend would halt transcoding the feed when a user stopped watching, freeing the tuner. This did not work well, as tracking who was actively using the web-based service was unreliable. Additionally, if multiple people were watching the same feed, both would need to relinquish access to free the tuner for another user who wanted to watch something else."
          },
          {
            type: "listpoint",
            heading: "Direct Control",
            content: "Directly control which feeds are available for users to access. If there is only 1 tuner, only offer one feed to users. This singular feed can be changed to different TVHeadend video services at the administrator's discretion. This is less flexible but much simpler and more reliable, and the strategy I went with."
          }
        ]
      },
      {
        section: 'Results and Takeaways',
        title: 'A learning experience and practical service',
        description: "The (mostly) finished product still lacks a few minor features, but is able to perform the minimum required tasks properly. It is capable of transcoding multiple live feeds at a time from a variety of sources. I tested this on some publicly available news feeds, as well as a USB TV tuner as an alternate source of live linear programming. Throughout this project, focusing on the back end has challenged me to learn and practice a different set of skills than usual. Overall, I'm happy with how the project turned out, both from a learning experience and from a practical standpoint. The next step for me will be to deploy this onto a home server to actually make use of this program.",
        subcontent: [
          {
            type: "listpoint",
            heading: "Concurrency",
            content: "The most challenging aspect for me was concurrency. I had learned a little about concurrency in a college course, but I hadn't really practiced it outside of the pristine instructions from my professors. Go concurrency of course, is much easier than concurrency in plain C with Goroutines and channels making the process a lot easier, perhaps even enjoyable once you get the hang of it."
          },
          {
            type: "listpoint",
            heading: "AI for front end",
            content: "Another departure from my usual flow was having generative AI do the front end work for the dashboard interface, which is something I typically do myself as a front end developer. This time, however, I decided that it would be a better use of my time to enlist the help of Claude for quick addition for the sole purpose of administrative convenience in controlling live streams. The interface shows admins the list of available streams, and allows them to start or stop them. More features may be added later, but that's where I'm at for now."
          },
          {
            type: "listpoint",
            heading: "Go APIs",
            content: "Surprisingly, writing the API took longer to figure out than I anticipated. I chose to use plain old net/http over any frameworks to \"keep things simple\". Perhaps this is a matter of perspective, as the built-in package reduces the need for other frameworks and dependencies, even if it makes the process more involved to write. Squeezing time in to write the API between my other college work and scheduled events wasn't easy either, but it eventually got done. See the GitHub page for more information on the APIs themselves."
          }
        ]
      }
    ],
  },
  {
    id: 13,
    featured: false,
    title: 'VR Home Renovation',
    role: 'UX/UI Designer',
    association: 'University Course Project',
    client: null,
    stack: ['Figma', 'Paper Prototypes', 'Interviews', 'Heuristic Evaluations'],
    startDate: '2026-04-06',
    endDate: '2026-06-01',
    projectPage: null,
    liveSite: 'https://www.figma.com/proto/CaPbiaGLrkmT9wSzFyFCVL/Mangosteen_DigitalPrototypes?node-id=0-1&t=t4V8OHYidpGoMYjJ-1',
    synopsis: 'A design for a VR-based home renovation app for moving and changing furniture, layouts, and colors.',
    longDescription: 'Traditional tools for home renovation often lack the ability for users to gain a true sense of scale of their proposed design. My group and I sought to design a VR-based solution to provide users with a better sense of scale for their home renovation projects.',
    contributions: [
      'Organized meetings and coordinated the timely completion of team tasks.',
      'Wrote interview solicitation scripts, drafted questions to ask interview participants.'
    ],
    pageDetails: [
      {
        section: 'Problem',
        title: 'Traditional solutions lack a true sense of scale',
        description: 'Many of our interviewees noted misjudging how much space was actually needed in many of their projects.',
        subcontent: [

        ]
      },
      {
        section: 'Goals',
        title: 'Design a VR solution for users to design and explore home renovation plans in an immersed fashion',
        description: 'Our goal included a VR-focused design covering the following tasks',
        subcontent: [
          { type: 'listpoint', heading: 'Learning/Tutorial', content: 'Show users how the controls work for the app and how to perform core tasks' },
          { type: 'listpoint', heading: 'Manipulate', content: 'Allow users to add new objects to a space or change existing ones' },
          { type: 'listpoint', heading: 'Measure', content: 'Allow users to measure room dimensions and furniture to evaluate whether design layouts meet spatial requirements.' },
          { type: 'listpoint', heading: 'Import/Export', content: 'Allow users to use existing CAD models or export them for sharing/modification in separate software.' },
          { type: 'listpoint', heading: 'Compare', content: 'Compare different versions of room designs and allow comparisons between different designs.' }
          
        ]
      },
      {
        section: 'Design and Insights',
        title: '',
        description: '',
        subcontent: [
          { type: 'listpoint', heading: 'From desktops to VR', content: 'Our first iteration was controller based on used sidebars for controls, analogous to desktop applications. As we learned about VR best practices, we moved our sidebar elements from the edges to the inside of the screen so they would be visible.' },
          { type: 'listpoint', heading: 'Feedback response', content: 'In response to user feedback, we simplified some of the buttons that, at the time, weren\'t functional and condensed the UI into just a few large buttons to de-clutter the screen.' }
        ]
      }
    ],
    images: {
      cardImage: "vrhomereno-card.png",
      bannerImage: {
        url: "#",
        altText: ""
      },
      gallery: []
    },
    contributors: [
      {
        name: 'Preston Sia',
        url: ''
      },
      {
        name: 'Luke Willis',
        url: ''
      },
      {
        name: 'Victor Tang',
        url: ''
      },
      {
        name: 'Patrick Quaidoo',
        url: ''
      },
      {
        name: 'Jonathan Hernandez',
        url: ''
      },
      {
        name: 'Shiannel Maningat',
        url: ''
      }
    ]
  },

  {
    id: 12,
    featured: false,
    title: 'UPlant',
    role: 'Front End App Developer',
    association: 'UHackathon 2026',
    client: null,
    stack: ['React Native/Expo', 'Python', 'TensorFlow'],
    startDate: '2026-05-22',
    endDate: '2026-05-23',
    projectPage: 'https://github.com/cyberwiz0x/UPlant',
    liveSite: null,
    synopsis: 'A computer vision model to help plant owners identify plant health using their phone\'s camera.',
    longDescription: 'For novice plant owners, diagnosing unhealth plants is not always easy, and generic internet advice is not always helpful for one person\'s specific situation. UPlant is a service and mobile app that uses machine learning and computer vision  to give a fast and accurate health diagnosis.',
    contributions: [
      'Assisted with ideation and organized project requirements.',
      'Implemented front end features for capturing and uploading images for analysis by users.'
    ],
    pageDetails: [
      {
        section: 'Problem',
        title: 'Novice owners struggle with plants',
        description: 'Some plant owners might not recognize when their plant is in distress or what to do about it.',
        subcontent: [
        ]
      },
      {
        section: 'Goals',
        title: 'Mobile-based plant health assistance using computer vision',
        description: 'Using a mobile app for ease of use and camera access, our team worked to create a machine learning model trained on common house plant to detect plant health issues and report tips based on those issues to users.',
        subcontent: [
          { type: 'listpoint', heading: 'Machine Learning', content: 'Using Tensorflow and MobileNetV2, we are able to quickly identify plants and plant health issues.' },
          { type: 'listpoint', heading: 'Plant Tracking', content: 'Users can take or upload a photo of their plant over time to track its health.' }
        ]
      },
      {
        section: 'Results',
        title: 'Accurate classification with room to grow',
        description: 'With enough training data on a few species of plants, we were able to achieve a fairly good rate of accuracy on plant condition. From there the app is able to report some strategies for better plant care, but these reports are still fairly basic. In our team\'s hackathon submission, we received 4th place in the experimental projects pipeline.',
        subcontent: [
        ]
      }
    ],
    images: {
      cardImage: "uplant-card.png",
      bannerImage: {
        url: "#",
        altText: ""
      },
      gallery: []
    },
    contributors: [
      {
        name: 'Primitivo Bambao (abstrcted)',
        url: 'https://github.com/abstrcted'
      },
      {
        name: 'Mahri Yalkapova (cyberwiz)',
        url: 'https://github.com/cyberwiz0x'
      },
      {
        name: 'Preston Sia (presia27)',
        url: 'https://github.com/presia27/'
      }
    ]
  },

  {
    id: 11,
    featured: true,
    title: 'PROJECT RUNNER',
    role: 'Web Game Developer',
    association: 'PLEP Developers',
    client: 'Independent Project',
    stack: ['TypeScript'],
    startDate: '2026-01-05',
    endDate: '2026-03-15',
    projectPage: 'https://github.com/presia27/plep-game-2026',
    liveSite: 'https://presia27.github.io/plep-game-2026/publishweb',
    synopsis: 'A top-down action-horror game with a simple objective: Collect and deliver items on time or relinquish your soul.',
    longDescription: 'It\'s the year 2167. You work for a megacorporation with advanced technology to transport your soul into an expendable husk. Your objective is simple. Collect and deliver items on time or relinquish your soul forever.',
    contributions: [
      'Setup the repository with TypeScript tooling to enable development with TypeScript, reducing issues with JavaScript types.',
      'Developed features to manage the order delivery loop and inventory management.',
      'Implemented the observer pattern so that the order, inventory, and boss satisfaction systems could talk to each other.',
      'Built an event system for the game to change levels and end (win/lose).'
    ],
    pageDetails: [
      {
        section: 'Results and Remarks',
        title: '',
        description: 'It took a while to get some of the development moving. Many of my peers were new to TypeScript. However, the game after completion proved to be quite popular among many of our friends and colleagues. I enjoyed developing this game and hope you enjoy playing it. Additionally, I would like to shout out my colleague Emma on drawing all of the AMAZING artwork! Her artwork made this game truly beautiful.',
        subcontent: [
        ]
      }
    ],
    images: {
      cardImage: "projectrunner-card.png",
      bannerImage: {
        url: "#",
        altText: ""
      },
      gallery: []
    },
    contributors: [
      {
        name: 'Preston Sia (presia27)',
        url: 'https://github.com/presia27/'
      },
      {
        name: 'Emma Szebenyi (eszeb)',
        url: 'https://github.com/eszeb'
      },
      {
        name: 'Luke Willis (luke-willis)',
        url: 'https://github.com/luke-willis'
      },
      {
        name: 'Primitivo Bambao (abstrcted)',
        url: 'https://github.com/abstrcted'
      }
    ]
  },

  {
    id: 10,
    featured: true,
    title: 'SETLib',
    role: 'Front End Team Lead and Developer',
    association: 'Tech Startup Club UW Tacoma',
    client: 'UW Tacoma SET',
    stack: ['TypeScript', 'Next.js', 'Node.js'],
    startDate: '2025-06-16',
    endDate: '2026-04-01',
    projectPage: null,
    liveSite: 'https://uwsetlib.vercel.app',
    synopsis: 'A document management system for the TCSS facilitators at UW Tacoma',
    longDescription: 'A document management system designed for the computer science seminar facilitator program at the University of Washington Tacoma. This full-stack application enables users to add, search, and manage worksheet questions related to computer science topics.',
    contributions: [
      'Organize team deliverables through project sprints and maintain documentation, ensuring clear communication of the club\'s vision while maintaining project timelines.',
      'Built the login system on the Next.js front end to ensure secure, intuitive access by users.',
      'Reviewed team code for cleanliness and bugs, keeping the codebase clean and functional.'
    ],
    pageDetails: [
      {
        section: 'Problem',
        title: 'Worksheet documents are disorganized and hard to manage',
        description: 'Files were stored as a series of PDF and Word documents in a shared Google Drive, often poorly organized with some content missing altogether.',
        subcontent: [
          { type: 'listpoint', heading: 'Duplicates', content: 'Multiple worksheets contained inadvertent duplicates since previous problems were hard to find and verify.' },
          { type: 'listpoint', heading: 'Missing work', content: 'Some worksheets never made it to the shared drive and is considered lost.' },
          { type: 'listpoint', heading: 'Wasted time', content: 'The shared drive system required tedious work that needed to be spent on managing documents rather than focusing on teaching.' }
        ]
      },
      {
        section: 'Goals',
        title: 'Create a centralized hub for searching and building high-quality worksheets and worksheet content',
        description: 'Stakeholders desired a web-based solution where facilitators could search for worksheet questions using filters, generate worksheets from these questions, and submit problems through a peer-reviewed system.',
        subcontent: [
          { type: 'listpoint', heading: 'Intuitive search', content: 'Allow searching by category, difficulty, course, question type, and keyword.' },
          { type: 'listpoint', heading: 'Quality control', content: 'Peer review and approval system that professors can use to vet problems before final submission.' }
        ]
      },
      {
        section: 'Results',
        title: '',
        description: 'Check back in for more information.',
        subcontent: [

        ]
      }
    ],
    images: {
      cardImage: "setlib-card.png",
      bannerImage: {
        url: "#",
        altText: ""
      },
      gallery: []
    },
    contributors: [
      {
        name: 'Celestin Ryf (celestinryf)',
        url: 'https://github.com/celestinryf'
      },
      {
        name: 'Anthony Naydyuk (antnay)',
        url: 'https://github.com/antnay'
      },
      {
        name: 'Matthew Franchini (matchewf11)',
        url: 'https://github.com/matchewf11'
      },
      {
        name: 'Preston Sia (presia27)',
        url: 'https://github.com/presia27/'
      },
      {
        name: 'Austin Nguyen (ASTN-NGYN)',
        url: 'https://github.com/ASTN-NGYN'
      },
      {
        name: 'Selly Beyene (SellyB-lionesscub7)',
        url: 'https://github.com/SellyB-lionesscub7'
      },
      {
        name: 'Nick Jordan (NickJordan-BE)',
        url: 'https://github.com/NickJordan-BE'
      },
      {
        name: 'Chris Pihlman (Chris5605)',
        url: 'https://github.com/Chris5605'
      },
      {
        name: 'Fernando Olivar Neri (Feekly)',
        url: 'https://github.com/Feekly'
      },
      {
        name: 'Felix Kiama (felixkiama77)',
        url: 'https://github.com/felixkiama77'
      },
      {
        name: 'Caleb Ernst (calebaernst)',
        url: 'https://github.com/calebaernst'
      },
      {
        name: 'sla-y-er',
        url: 'https://github.com/sla-y-er'
      },
      {
        name: 'Adin Smith (smithad26)',
        url: 'https://github.com/smithad26'
      }
    ]
  },

  {
    id: 9,
    featured: true,
    title: 'Is The Bridge Up?',
    role: 'Full Stack Web Developer',
    association: 'Personal Project',
    client: null,
    stack: ['TypeScript', 'React', 'Node.js', 'Express.js'],
    startDate: '2025-03-19',
    endDate: null,
    projectPage: 'https://github.com/presia27/IsTheBridgeUp',
    liveSite: 'https://isthebridgeup.vercel.app',
    synopsis: 'Displays the status of Seattle\'s movable highway bridges',
    longDescription: 'A full-stack project that shows when Seattle\'s moveable bridges are up for boat traffic. Users can view traffic camera images or view a summary of all bridges during their commute.',
    contributions: [
      'Developed a full-stack web application to show real-time data on Seattle\'s movable bridge openings.',
      'Designed a lightweight database for storing bridge and traffic image data, deployed the app to Vercel and the database to Supabase to practice cloud deployment workflows'
    ],
    pageDetails: [
      {
        section: 'Problem',
        title: 'Notice of bridge openings can be easy to miss or aren\'t available',
        description: 'While electronic signage exists on some roads, it can be easy to miss some of the signage unless you know where to look. Some roads lack electronic signage leading up to some of these bridges. Many commuters find themselves stuck waiting for the bridge to open and close and are too far from the nearest street or exit to use an alternate route.',
        subcontent: [
          { type: 'listpoint', heading: 'Lacking signage', content: 'Electronic road signs aren\'t always present on all routes' },
          { type: 'listpoint', heading: 'Lack of official data on map apps', content: 'While local transportation agencies keep tabs on bridge openings, apps like Google Maps don\'t appear to display this data' }
        ]
      },
      {
        section: 'Goals',
        title: 'Build a simple, intuitive web app that displays live data of bridge openings',
        subcontent: [
          { type: 'listpoint', heading: 'Easy to read', content: 'Provide a summary of the statuses for all bridges in one place using easy-to-distinguish graphics.' },
          { type: 'listpoint', heading: 'Details for verification', content: 'Show details for those who want it with the location name and live traffic camera image for verification.' },
          { type: 'listpoint', heading: 'Live updates', content: 'Update every minute or faster to bring users the latest information without overwhelming the APIs provided by local DOTs.' }
        ]
      },
      {
        section: 'Results',
        title: 'A quick, convenient solution for checking up on the status of movable bridges',
        description: 'I don\'t suspect that there\'s been much use by other people other than myself. Personally, the app has been quite useful when I\'m in a car with other people going over one of Seattle\'s draw bridges. It just takes a minute for the free tier services to warm up.',
        subcontent: [
        ]
      }
    ],
    images: {
      cardImage: "isthebridgeup-card.png",
      bannerImage: {
        url: "#",
        altText: ""
      },
      gallery: []
    },
    contributors: [
      {
        name: 'Preston Sia (presia27)',
        url: 'https://github.com/presia27/'
      }
    ]
  },

  {
    id: 8,
    featured: false,
    title: 'DungeonAdventure',
    role: 'Java Developer',
    association: 'University course project',
    client: null,
    stack: ['Java', 'JavaFX'],
    startDate: '2025-04-01',
    endDate: '2025-06-14',
    projectPage: 'https://github.com/presiauw0/360team17DungeonAdventure',
    liveSite: null,
    synopsis: 'A rogue-like dungeon-themed game written in Java',
    longDescription: 'Run through a procedurally-generated maze, picking up loot and fighting monsters to reach the exit.',
    contributions: [
      'Implemented the maze generation system using a recursive depth-first search algorithm and factory pattern.',
      'Made the front end for viewing dungeon "rooms" using the observer design pattern.',
      'Emphasized and reviewed group work for defensive coding practices.'
    ],
    images: {
      cardImage: "dungeonadventure-card.png",
      bannerImage: {
        url: "#",
        altText: ""
      },
      gallery: []
    },
    contributors: [
      {
        name: 'Preston Sia (presia27)',
        url: 'https://github.com/presia27/'
      },
      {
        name: 'Jonathan Hernandez (jhernandezzz)',
        url: 'https://github.com/jhernandezzz'
      },
      {
        name: 'Luke Willis (luke-willis)',
        url: 'https://github.com/luke-willis'
      }
    ]
  },

  {
    id: 7,
    featured: false,
    title: 'UMarket',
    role: 'Front End Team Lead and Developer',
    association: 'Tech Startup Club UW Tacoma',
    client: 'Tech Startup Club UW Tacoma',
    stack: ['TypeScript', 'React', 'Node.js'],
    startDate: '2025-01-01',
    endDate: '2025-05-01',
    projectPage: 'https://github.com/TechStartupClub/UMarket',
    liveSite: null,
    synopsis: 'A marketplace and social media platform for UW students.',
    longDescription: 'UMarket is a marketplace and social platform for UW students. From clothes and beds, to computers and pencils, whether you are moving out of your dorm, or you just need the extra cash, buy and sell on UMarket! Communicate and market your shop on the social media page, and buy and sell using the Market.',
    contributions: [
      'Design low-fidelity prototypes for the marketplace and social media features of the platform.',
      'Ensure color pallets met WCAG contrast requirements.',
      'Scaffold the main pages for the marketplace section of the site.',
      'Work with the club president in the assignment of deliverables and code review.'
    ],
    pageDetails: [
      {
        section: 'Problem',
        title: 'The closest platform related to student-focused social media is difficult to use. A marketplace system doesn\'t exist.',
        description: 'The closest platform at UW Tacoma is a platform called "DUBNET" by 3rd party vendor CampusGroups. The DUBNET platform is seldom used outside of check-ins for events by student clubs. Many of our club members have found the interface difficult to use.',
        subcontent: [
          { type: 'listpoint', heading: 'Current solutions are unpopular', content: 'A social media system exists on the platform, but rarely sees use. Events used to be posted on DUBNET but are not commonly posted on the platform in recent years.' },
          { type: 'listpoint', heading: 'Current solutions are hard to use', content: 'The multitude of menus make using the platform difficult to use.' }
        ]
      },
      {
        section: 'Goals',
        title: 'Create a unified, intuitive platform for students to connect and buy/sell items',
        description: 'A successful platform needs to be intuitive and easy to use. The cornerstones of this project were the social media and marketplace aspects fo the platform.',
        subcontent: [
          { type: 'listpoint', heading: 'Intuitive interface', content: 'The User Interface must be accessible and intuitive for all users.' },
          { type: 'listpoint', heading: 'Marketplace', content: 'Provide an interactive marketplace for students to buy and sell items from each other in a simple and secure manner.' },
          { type: 'listpoint', heading: 'Social media', content: 'Create a social media platform that people actually want to use' },
          { type: 'listpoint', heading: 'Learning', content: 'With many new club members, this should also function as a learning opportunity to gain practice using React and TypeScript.' }
        ]
      },
      {
        section: 'Results',
        title: 'A strong start and rough ending',
        description: 'There was a lot of excitement around the project at the time after finishing up UWealth (out previous project). However, some rough patches in communication, productivity, and a shift in priorities taught some important lessons.',
        subcontent: [
          { type: 'listpoint', heading: 'Unclear objectives', content: 'There was a misunderstanding between different leads among whether the project was a "market-focused platform with social features" or a "social-focused platform with marketplace features." I and the other leads worked this out during the low-fidelity ideation and prototype phase. We\'ll be certain to all be on the same page next time.' },
          { type: 'listpoint', heading: 'Limitations of being a club', content: 'Alas, since everyone is volunteering their time, development is sometimes subject to interruption by other priorities such as the intense midterm exams that many students (who were in the same class) needed to study for. This probably calls for better sprint planning that takes this into account.' },
          { type: 'listpoint', heading: 'Playing catch-up', content: 'After returning during the spring to work on the project, we attempted to get everyone "up to speed" before moving on, involving the merging of partially completed features from the previous months. This likely hampered some of our progress by being hung up by other code. This again calls for better spring planning.' },
          { type: 'listpoint', heading: 'Shift in priorities', content: 'For this project, the club itself was its own client. The stakes weren\'t particularly high, and once we were approached by our professors for a project proposal, our priorities shifted. This project was put on hold indefinitely.' },
          { type: 'listpoint', heading: 'Learning experiences', content: 'This experience did teach us a lot about communication, drafting prototypes, and gaining a better understanding of the TypeScript which was new for a lot of people. We were able to take this knowledge into the SETlib project.' },
        ]
      }
    ],
    images: {
      cardImage: "umarket-card.png",
      bannerImage: {
        url: "#",
        altText: ""
      },
      gallery: []
    },
    contributors: [
      {
        name: 'Celestin Ryf (celestinryf)',
        url: 'https://github.com/celestinryf'
      },
      {
        name: 'Jacob Klymenko (jacobkly)',
        url: 'https://github.com/jacobkly'
      },
      {
        name: 'Preston Sia (presia27)',
        url: 'https://github.com/presia27/'
      },
      {
        name: 'Primitivo Bambao (abstracted)',
        url: 'https://github.com/abstrcted'
      },
      {
        name: 'Austin Nguyen (ASTN-NGYN)',
        url: 'https://github.com/matchewf11'
      },
      {
        name: 'Matthew Franchini (matchewf11)',
        url: 'https://github.com/matchewf11'
      },
      {
        name: 'Fernando Olivar Neri (feekly)',
        url: 'https://github.com/Feekly'
      },
      {
        name: 'Anthony Naydyuk (antnay)',
        url: 'https://github.com/antnay'
      },
      {
        name: 'Nick Jordan (njordanuw)',
        url: 'https://github.com/NjordanUW'
      },
      {
        name: 'Alex Yu (AlexY305)',
        url: 'https://github.com/AlexY305'
      },
      {
        name: 'James Escudero (jamesesc)',
        url: 'https://github.com/jamesesc'
      },
      {
        name: 'Caleb Ernst (calebaernst)',
        url: 'https://github.com/calebaernst'
      },
      {
        name: 'John Diego (diego-menudo)',
        url: 'https://github.com/diego-menudo'
      }
    ]
  },

  {
    id: 6,
    featured: false,
    title: 'UWealth',
    role: 'Front End Web Developer',
    association: 'Tech Startup Club UW Tacoma',
    client: 'Tech Startup Club UW Tacoma',
    stack: ['JavaScript', 'React', 'Node.js'],
    startDate: '2024-10-01',
    endDate: '2024-12-01',
    projectPage: 'https://github.com/TechStartupClub/UWealth',
    liveSite: null,
    synopsis: 'A stock tracking web app using data from AlphaVantage.',
    longDescription: 'UWealth is a stock-tracking and screening website with data from AlphaVantage. View graphs, data, and analyst recommendations for stock symbols and crypto, and have your own profile to view your own list of stocks with a personal watchlist.',
    contributions: [
      'Designed and implemented front end logic for the stock watchlist page, allowing users to add stock listings to watch in one convenient dashboard.',
      'Designed the homepage/landing page of the site.',
      'Provided guidance to fellow developers on the things I learned about React.js.'
    ],
    pageDetails: [
      {
        section: 'Problem',
        title: 'UW Tacoma lacked active clubs focused on full-stack projects',
        description: 'Fresh in our major, a group of about 8 of us wanted to form a group for building full-stack web apps.',
        subcontent: [
          { type: 'listpoint', heading: 'Lack of opportunities', content: 'Most of the classes related to full-stack development are only available in our senior year. Many of us wanted to find ways to gain experience working together on projects outside of the classroom and do something meaningful.' },
          { type: 'listpoint', heading: 'Lack of clubs', content: 'Most clubs at the time were focused on LeetCode or social activities, not web or app development.' },
          { type: 'listpoint', heading: 'A project to build our experience', content: 'Club leader Celestin wanted to do something related to FinTech involving full-stack development teams and an external API to connect to. UWealth provided a way for us to build experience working together as a club and learning different technologies.' },
        ]
      },
      {
        section: 'Goals',
        title: 'Build our experiences',
        description: 'UWealth was intended to help us grow and learn as a group, as well as learn new technologies.',
        subcontent: [
          { type: 'listpoint', heading: 'Multiple opportunities for development', content: 'This project provided different teams with the opportunity to work on front-end and back-end code, UI design, and REST APIs, both internal with our application and external with AlphaVantage.' },
          { type: 'listpoint', heading: 'Stock tracking', content: 'Focus on designing a platform to track trending stocks and stocks of a users choosing.' }
        ]
      },
      {
        section: 'Results',
        title: 'A new student organization forms',
        description: 'UWealth was always limited by the number of requests that the free tier of the API allowed, and the designs and code wasn\'t perfect. However, this project gave the club the experience it needed to grow and move to bigger, more practical projects. We moved from being an semi-organized group of students to an official Registered Student Organization at UW Tacoma.',
        subcontent: [
          { type: 'listpoint', heading: 'Feasibility', content: 'Given the expensive nature of accessing live stock information, this project serves more as a proof-of-concept then anything else.' },
          { type: 'listpoint', heading: 'Learning', content: 'Team members learned a lot about React development for front end, usage of Git and GitHub, and ways to communicate project ideas online and offline.' }
        ]
      }
    ],
    images: {
      cardImage: "uwealth-card.png",
      bannerImage: {
        url: "#",
        altText: ""
      },
      gallery: []
    },
    contributors: [
      {
        name: 'Celestin Ryf (celestinryf)',
        url: 'https://github.com/celestinryf'
      },
      {
        name: 'Jacob Klymenko (jacobkly)',
        url: 'https://github.com/jacobkly'
      },
      {
        name: 'Preston Sia (presia27)',
        url: 'https://github.com/presia27/'
      },
      {
        name: 'Primitivo Bambao (abstracted)',
        url: 'https://github.com/abstrcted'
      },
      {
        name: 'Fernando Olivar Neri (feekly)',
        url: 'https://github.com/Feekly'
      },
      {
        name: 'Anthony (antnay)',
        url: 'https://github.com/antnay'
      },
      {
        name: 'Nick Jordan (njordanuw)',
        url: 'https://github.com/NjordanUW'
      },
      {
        name: 'Alex Yu (AlexY305)',
        url: 'https://github.com/AlexY305'
      },
      {
        name: 'John Diego (diego-menudo)',
        url: 'https://github.com/diego-menudo'
      }
    ]
  },

  {
    id: 5,
    featured: false,
    title: 'Tetris Clone',
    role: 'Java Developer',
    association: 'University Course Project',
    client: null,
    stack: ['Java', 'Java Swing'],
    startDate: '2024-11-01',
    endDate: '2024-12-14',
    projectPage: 'https://github.com/presiauw0/group6-tetris',
    liveSite: null,
    synopsis: 'A clone of TETRIS in Java Swing',
    longDescription: 'A clone of TETRIS in Java/Java Swing for a university course project.',
    contributions: [
      'Implementation of multiple parts of the graphical front end, including the Tetris board, using the Observer Design Pattern and Model-View-Controller to connect the back-end logic, maintaining scalability.',
      'Lead the team\'s usage of Git, maintaining organization of branches and keeping merge conflicts minimal.',
      'Found and included the music used in the TETRIS game.'
    ],
    images: {
      cardImage: "tetrisclone-card.png",
      bannerImage: {
        url: "#",
        altText: ""
      },
      gallery: []
    },
    contributors: [
      {
        name: 'Preston Sia (presia27)',
        url: 'https://github.com/presia27/'
      },
      {
        name: 'Khalid Rashid (ksrashid)',
        url: 'https://github.com/ksrashid'
      },
      {
        name: 'Balkirat Singh (Balkirat21)',
        url: 'https://github.com/Balkirat21',
      },
      {
        name: 'Abdulrahman Hassan (ahhassan1)',
        url: 'https://github.com/ahhassan1'
      }
    ]
  },

  {
    id: 4,
    featured: false,
    title: 'IRIZE',
    role: 'Front End Web Developer',
    association: 'Freelance',
    client: 'IRIZE RSO',
    stack: ['HTML', 'CSS', 'JavaScript'],
    startDate: '2024-06-01',
    endDate: '2024-09-01',
    projectPage: null,
    liveSite: 'https://feekly.github.io/feekly.github.io-irize/irize/',
    synopsis: 'Site design for the IRIZE student organization at UW Tacoma',
    longDescription: 'Site design for the IRIZE student organization to help connect students with resources related to menstrual hygiene.',
    contributions: [
      'Created low-fidelity mock-ups based on descriptions given by the organization.',
      'Created a digital mock-up in HTML with information on resources and a page to obtain products.'
    ],
    pageDetails: [
      {
        section: 'Problem',
        title: 'Existing stigma and costs make menstrual hygiene and health products difficult to access',
        description: 'Prior to this project, the IRIZE student organization worked to expand access to free or low-cost menstrual products around the UW Tacoma campus. However, existing stigma and barriers around cost continue to be a challenge.',
        subcontent: [
          { type: 'listpoint', heading: 'Stigma', content: 'Existing stigma in society around menstrual health make open conversation about these issues difficult, and can prove to be an uphill battle when it comes to gaining institutional support.' },
          { type: 'listpoint', heading: 'Cost', content: 'Menstrual products are not necessarily cheap, and these costs are often a major barrier to people.' }
        ]
      },
      {
        section: 'Goals',
        title: 'Design a site to provide information and online orders.',
        description: 'IRIZE wanted to make a site or mobile app focused on connecting students to information about menstrual health and a way to make it easier to order hygiene products.',
        subcontent: [
          { type: 'listpoint', heading: 'Information', content: 'Provide information to students via a website for people to learn about menstrual health and hygiene, as well as resources and advocacy information.' },
          { type: 'listpoint', heading: 'Online Orders', content: 'In pursuit of making menstrual products easier to obtain, IRIZE wanted a site that makes it easy for people order free hygiene products.' }
        ]
      },
      {
        section: 'Design Response',
        title: '',
        description: 'My colleague Fernando and I went forward with a web-based design that was also mobile-friendly. We centered the landing page around 3 tasks: Learning/information, product orders, and advocacy (getting involved). ',
        subcontent: [
        ]
      },
      {
        section: 'Results',
        title: '',
        description: 'The result of the design was well received by the IRIZE RSO president. Their distribution partner, a university resource known as The Pantry, was less interested in integrating another system into their workflow and expressed their intention to use survey forms for orders instead. Due to university club policies related to RSO governance, the IRIZE RSO was unable to continue operations due to a lack of members. As a result, this project never made it past the design phase.',
        subcontent: [
        ]
      }
    ],
    images: {
      cardImage: "irize-card.png",
      bannerImage: {
        url: "#",
        altText: ""
      },
      gallery: []
    },
    contributors: [
      {
        name: 'Fernando Olivar Neri (Feekly)',
        url: 'https://github.com/Feekly'
      },
      {
        name: 'Preston Sia (presia27)',
        url: 'https://github.com/presia27/'
      }
    ]
  },

  {
    id: 3,
    featured: true,
    title: 'jNav',
    role: 'Front End Web Developer',
    association: 'Personal Project',
    client: 'Undisclosed',
    stack: ['JavaScript', 'HTML', 'CSS', 'jQuery'],
    startDate: '2024-06-25',
    endDate: '2024-07-02',
    projectPage: 'https://github.com/presia27/jNav',
    liveSite: 'https://presia27.github.io/demos/jNav/v1.0.0/console/index.html',
    synopsis: 'Build web navigation sections in JSON using this WYSIWYG editor.',
    longDescription: 'A tool to create and store links in JSON format which can be loaded into a webpage and used to build site navigation tools. This project also defines a JSON structure for storing the information.',
    contributions: [
      'Create a JSON schema for storing sections and records of links to documents, webpages, and other resources.',
      'Create a WYSIWYG editor in HTML, JavaScript, and jQuery to allow easy editing by non-technical users.'
    ],
    pageDetails: [
      {
        section: 'Problem',
        title: 'PDFViewer, the complimentary project, used a schema that was inflexible for a variety of use cases, and lacked a front-end for non-technical users',
        description: 'PDFViewer is a complimentary project that reads a list of links and auto-generates a vertical sidebar with links that open PDF documents in a viewer in the center of the screen. The data is stored in JSON format which is difficult for non-technical users to edit without a graphical editor. The previous schema was really only suited for PDF documents in PDFViewer making it difficult to scale to meet other needs.',
        subcontent: [
          { type: 'listpoint', heading: 'Inflexibility', content: 'The old JSON schema was difficult to use outside of viewing PDF documents in PDFViewer' },
          { type: 'listpoint', heading: 'Difficult to edit', content: 'Non-technical users would have a difficult time editing JSON data. Even technical users might find editing JSON tedious.' }
        ]
      },
      {
        section: 'Goals',
        title: 'Build a simple, intuitive web app that displays live data of bridge openings',
        description: 'jNav must maintain compatibility constraints while allowing future growth.',
        subcontent: [
          { type: 'listpoint', heading: 'Compatible', content: 'The new schema should still serve the needs met by the old schema. The front-end editor should be compatible with Internet Explorer 11 due to a certain client\'s specifications.' },
          { type: 'listpoint', heading: 'SharePoint compatible', content: 'All code must be pure front end and not rely on any server-side code. All code and resources must be hosted internally and be compatible with running on a Microsoft SharePoint server.' },
          { type: 'listpoint', heading: 'Easy to use', content: 'Non-technical users should be able to easily edit the document listing without editing JSON.' },
          { type: 'listpoint', heading: 'Flexible', content: 'The schema should allow the addition of new features over time.' }
        ]
      },
      {
        section: 'Results',
        title: '',
        description: 'Building on the previous system, the new schema allows for different JSON object \"types\" such as headings, sections, and list entries. This results in a schema that is a lot more flexible and allows sections to be nested multiple times if desired. The rendering of these nested section involves a recursive search algorithm. The front end allows you to see the document list as it would appear in PDFViewer and allows the user to drag items to change the ordering.',
        subcontent: [
        ]
      }
    ],
    images: {
      cardImage: "jnav-card.png",
      bannerImage: {
        url: "#",
        altText: ""
      },
      gallery: []
    },
    contributors: [
      {
        name: 'Preston Sia (presia27)',
        url: 'https://github.com/presia27/'
      }
    ]
  },

  {
    id: 2,
    featured: false,
    title: 'Labyrinth',
    role: 'Java Developer',
    association: 'University course project',
    client: null,
    stack: ['Java', 'Java Swing', 'Java AWT'],
    startDate: '2022-05-01',
    endDate: '2022-06-05',
    projectPage: null,
    liveSite: null,
    synopsis: 'A rogue-like maze game where the player runs through different maze rooms and fights enemies.',
    longDescription: 'Run through an series of never-ending procedurally-generated mazes while fighting off enemies. Each level gets faster and more difficult.',
    contributions: [
      'Coordinate communication and organization of ideas to keep the project moving.',
      'Development of game character logic for the \"player\" and \"enemy\", utilizing inheritance for code organization.',
      'Added an extra feature for the loading of character sprites.'
    ],
    images: {
      cardImage: "labyrinth-card.png",
      bannerImage: {
        url: "#",
        altText: ""
      },
      gallery: []
    },
    contributors: [
      {
        name: 'Preston Sia (presia27)',
        url: 'https://github.com/presia27/'
      },
      {
        name: 'Hai Duong',
        url: null
      }
    ]
  },

  {
    id: 1,
    featured: false,
    title: 'PDFViewer',
    role: 'Front End Web Developer',
    association: 'Personal Project',
    client: 'Undisclosed',
    stack: ['JavaScript', 'HTML'],
    startDate: '2018-01-01',
    endDate: '2024-04-21',
    projectPage: 'https://github.com/presia27/PDFViewer',
    liveSite: 'https://presia27.github.io/demos/PDFViewer/v4.0.0/PDFViewer/index.html',
    synopsis: 'Web-based file navigator and PDF reader built on Mozilla\'s PDF.JS',
    longDescription: 'PDFViewer is a web-based tool designed to easily organize and present different PDF files, all in one interface. No back-end code is necessary. The PDFViewer interface consists of an \"index\" or a sidebar with a list of documents. When a user clicks on an index entry, the PDF document appears on the right-hand side of the users screen. The interface also supports normal hyperlinks, a helpful feature if a document is maintained in multiple file types.',
    contributions: [
      'Designed a simple interface that auto-generates a sidebar index of documents that, when clicked, opens a PDF document in the center of the web page.',
      'Designed a JSON schema to store the information and subsequent script to read and build the index.'
    ],
    pageDetails: [
      {
        section: 'Problem',
        title: 'A simple, front-end only solution for organizing office documents was needed.',
        description: 'Subject to several constraints, a browser-based platform that simply focused on displaying PDF documents in the browser and providing an "index" of documents to click and open from a sidebar was desired.',
        subcontent: [
          { type: 'listpoint', heading: 'No IT Access', content: 'Must be compatible running in Microsoft SharePoint server used as a simple HTTP server for the purposes of such a solution. No back end access is provided, and no back end code can be used.' },
          { type: 'listpoint', heading: 'Ease of use', content: 'Non-technical users must be able to use and edit this index.' },
          { type: 'listpoint', heading: 'Scattered documents', content: 'While SharePoint is used as the file server, documents are scattered across various SharePoint folders, making organization using the file browser difficult.' }
        ]
      },
      {
        section: 'Goals',
        title: 'Build a viewer and sidebar for viewing documents',
        description: 'PDFViewer must run as a \"front-end only\" application that uses runs in the browser.',
        subcontent: [
          { type: 'listpoint', heading: 'Easy to view', content: 'The interface should be easy for the viewer to view documents listed in the index.' },
          { type: 'listpoint', heading: 'Easy to add', content: 'The system should make it easy for the manager of the list to add or remove documents from the index.' },
          { type: 'listpoint', heading: 'Compatible', content: 'The system should be compatible with Microsoft SharePoint and Internet Explorer 11.' }
        ]
      },
      {
        section: 'Results',
        title: 'An easy-to-use document viewer',
        description: 'The platform uses a JSON file that contains a list of all PDF documents to load into the index. This file is loaded by the browser and parsed with JavaScript. The user interface for viewing documents made viewing office documents much easier. An intuitive front-end editor took some time (view the jNav project for details).',
        subcontent: [
          { type: 'listpoint', heading: 'Easy to view and organize', content: 'PDFViewer made organizing documents from different locations much easier. Viewing documents is as simple as clicking on the desired document link.'},
          { type: 'listpoint', heading: 'In-browser viewing', content: 'Using Mozilla\'s PDF.js, documents can be viewed right beside the list of documents, making it easy to switch between documents.' }
        ]
      }
    ],
    images: {
      cardImage: "pdfviewer-card.png",
      bannerImage: {
        url: "#",
        altText: ""
      },
      gallery: []
    },
    contributors: [
      {
        name: 'Preston Sia (presia27)',
        url: 'https://github.com/presia27/'
      }
    ]
  }
];