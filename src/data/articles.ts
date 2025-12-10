
import { Article, Category } from '../types/blog';

export const categories: Category[] = [
  { id: '1', name: 'PC Gaming', slug: 'pc-gaming' },
  { id: '2', name: 'Console', slug: 'console' },
  { id: '3', name: 'Mobile', slug: 'mobile' },
  { id: '4', name: 'Reviews', slug: 'reviews' },
  { id: '5', name: 'Industry', slug: 'industry' },
];

export const articles: Article[] = [
  {
    id: '1',
    title: 'The Elder Scrolls VI: Everything We Know So Far',
    slug: 'elder-scrolls-vi-everything-we-know',
    excerpt: 'Bethesda has been tight-lipped about their next epic RPG, but here\'s what we\'ve gathered from various sources.',
    content: `
      <p>Nearly six years after its initial announcement at E3 2018, The Elder Scrolls VI remains one of the most anticipated games in development. While Bethesda has kept details scarce, focusing instead on Starfield's launch, here's everything we currently know about the next chapter in the legendary RPG series.</p>
      
      <h2>Release Window</h2>
      <p>The Elder Scrolls VI is still years away, with Bethesda confirming it entered pre-production only after Starfield's completion. Current estimates put its release somewhere around 2026-2027 at the earliest.</p>
      
      <h2>Setting</h2>
      <p>While not officially confirmed, industry insiders and the brief teaser trailer suggest the game will be set in High Rock and/or Hammerfell, the provinces west of Skyrim. These regions would offer diverse landscapes from the rocky coastlines of High Rock to the vast deserts of Hammerfell.</p>
      
      <h2>Technology</h2>
      <p>The game will utilize an evolved version of the Creation Engine 2 that powered Starfield, likely with significant upgrades to handle the dense forests, dynamic weather systems, and expansive terrain expected in a modern Elder Scrolls title.</p>
      
      <h2>Story Elements</h2>
      <p>Very little is known about the plot, but rumors suggest a storyline that may involve tensions between the Empire and the Aldmeri Dominion, with potential ties to Thalmor machinations that were hinted at in Skyrim.</p>
      
      <p>While fans must continue to wait patiently, Todd Howard has assured that the long development cycle will be worth it, promising that The Elder Scrolls VI will be a game that people can play for a decade or more, just as they have with Skyrim.</p>
    `,
    coverImage: '/placeholder.svg',
    category: 'PC Gaming',
    author: {
      name: 'Alex Johnson',
      avatar: '/placeholder.svg'
    },
    publishedAt: '2023-11-15T10:00:00Z',
    featured: true
  },
  {
    id: '2',
    title: 'Elden Ring DLC Shadow of the Erdtree: Release Date Announced',
    slug: 'elden-ring-dlc-release-date',
    excerpt: 'FromSoftware finally reveals when players can return to the Lands Between with massive expansion.',
    content: `
      <p>FromSoftware and Bandai Namco have officially announced that Elden Ring's highly anticipated expansion, Shadow of the Erdtree, will launch on June 21, 2024. This marks the first major content addition to the award-winning action RPG since its release in February 2022.</p>
      
      <h2>New Region to Explore</h2>
      <p>The DLC will take players to the Land of Shadow, a completely new region not accessible in the base game. According to director Hidetaka Miyazaki, this area will be comparable in size to Limgrave, the starting region of Elden Ring.</p>
      
      <h2>Story Details</h2>
      <p>Shadow of the Erdtree will explore the history of Miquella, one of the most mysterious characters from the original game. Players will uncover the secrets behind his connection to the Haligtree and his relationships with other demigods.</p>
      
      <h2>New Content</h2>
      <p>The expansion promises to deliver:</p>
      <ul>
        <li>Over 10 new boss encounters</li>
        <li>Dozens of new weapons and armor sets</li>
        <li>New magic spells and combat abilities</li>
        <li>A standalone storyline that complements the main game</li>
      </ul>
      
      <p>Pre-orders are available now, with a Collector's Edition featuring a statue of Messmer the Impaler, a new character introduced in the expansion. FromSoftware has emphasized that Shadow of the Erdtree has been designed with a difficulty level intended for players who have completed at least the majority of the base game.</p>
    `,
    coverImage: '/placeholder.svg',
    category: 'Console',
    author: {
      name: 'Sarah Parker',
      avatar: '/placeholder.svg'
    },
    publishedAt: '2023-12-02T14:30:00Z',
    featured: true
  },
  {
    id: '3',
    title: 'Riot Games Unveils New League of Legends Champion',
    slug: 'riot-games-new-lol-champion',
    excerpt: 'Meet Naafiri, the Hound of a Hundred Bites, the newest champion joining the League roster.',
    content: `
      <p>Riot Games has officially unveiled the next champion joining the League of Legends roster. Naafiri, the Hound of a Hundred Bites, will be making her debut in Patch 13.14.</p>
      
      <h2>Champion Design</h2>
      <p>Naafiri represents a unique addition to the champion lineup, as she's not a single entity but rather a pack of Darkin hounds that move and fight as one. Her gameplay revolves around assassin-style mechanics with a twist: she can separate and reconvene her pack for different offensive and defensive maneuvers.</p>
      
      <h2>Abilities</h2>
      <p>While her full kit has yet to be revealed, Riot has teased several of Naafiri's abilities:</p>
      
      <p>Her passive, "Alpha of the Pack," allows her to command lesser hounds that assist in combat and absorb damage.</p>
      
      <p>Her ultimate, "Frenzied Feast," causes her pack to disperse and attack multiple enemies simultaneously before reconvening at her main body, dealing damage based on the number of targets hit.</p>
      
      <h2>Lore Connections</h2>
      <p>Naafiri's story ties into the ongoing Darkin narrative, with connections to champions like Aatrox and Varus. According to her lore, she was once a pack of normal hounds that encountered a fragmented Darkin weapon, becoming fused with its essence and gaining sentience.</p>
      
      <p>Players can try out Naafiri when she hits the Public Test Realm next week, with her full release scheduled for July.</p>
    `,
    coverImage: '/placeholder.svg',
    category: 'PC Gaming',
    author: {
      name: 'Mike Reynolds',
      avatar: '/placeholder.svg'
    },
    publishedAt: '2023-06-28T09:15:00Z'
  },
  {
    id: '4',
    title: 'Nintendo Switch 2: Leaked Documents Suggest 2024 Launch',
    slug: 'nintendo-switch-2-leaked-documents',
    excerpt: 'Internal documents from a major game publisher point to Nintendo\'s next console releasing sooner than expected.',
    content: `
      <p>Leaked internal documents from a major third-party publisher have seemingly confirmed that Nintendo's next-generation console—widely referred to as the "Nintendo Switch 2"—is targeting a release in the latter half of 2024, earlier than industry analysts had previously predicted.</p>
      
      <h2>Hardware Specifications</h2>
      <p>According to the documents, developer kits have been in circulation since early 2023, with the following rumored specifications:</p>
      <ul>
        <li>Custom NVIDIA Tegra processor based on the Ada Lovelace architecture</li>
        <li>8GB of RAM (double the original Switch)</li>
        <li>Support for DLSS 3.0 for improved performance when docked</li>
        <li>7-inch OLED display with 1080p resolution (in handheld mode)</li>
        <li>4K output capability when docked</li>
      </ul>
      
      <h2>Backward Compatibility</h2>
      <p>The leaked information suggests the new system will maintain backward compatibility with the original Nintendo Switch library, though some features may be enhanced only on the new hardware.</p>
      
      <h2>Launch Titles</h2>
      <p>While specific games weren't named, the documents reference multiple first-party titles in development, including a "signature 3D Mario experience" and a "reimagining of a beloved franchise not seen for over a decade."</p>
      
      <p>Nintendo has not commented on the leaks, maintaining their standard policy of not discussing rumors or speculation. The company previously stated they would reveal more information about their next gaming system before the end of the current fiscal year in March 2024.</p>
    `,
    coverImage: '/placeholder.svg',
    category: 'Console',
    author: {
      name: 'Emma Thompson',
      avatar: '/placeholder.svg'
    },
    publishedAt: '2023-09-14T16:45:00Z'
  },
  {
    id: '5',
    title: 'Microsoft Acquires Indie Developer Compulsion Games',
    slug: 'microsoft-acquires-compulsion-games',
    excerpt: 'Xbox Game Studios continues to expand with the acquisition of the studio behind We Happy Few.',
    content: `
      <p>Microsoft has announced the acquisition of independent studio Compulsion Games, adding another talented team to their growing Xbox Game Studios roster. The Canadian developer, best known for their work on We Happy Few and Contrast, will join Microsoft's first-party lineup while retaining creative autonomy.</p>
      
      <h2>Strategic Expansion</h2>
      <p>This acquisition marks the fourth studio Microsoft has purchased this year, following their industry-shaking acquisition of Activision Blizzard. The move signals Microsoft's continued commitment to expanding their game development capabilities and securing more exclusive content for Xbox platforms and Game Pass.</p>
      
      <h2>Upcoming Projects</h2>
      <p>According to the announcement, Compulsion Games is currently working on a new action-adventure title that had been in development prior to the acquisition. Microsoft has confirmed the game will continue as planned but will now launch as an Xbox console exclusive and day one Game Pass title.</p>
      
      <h2>Studio Growth</h2>
      <p>As part of the deal, Microsoft will provide funding to significantly expand Compulsion's team, with plans to double their current staff of approximately 80 employees over the next two years. The studio will remain in Montreal but move to a larger office space to accommodate this growth.</p>
      
      <p>Guillaume Provost, founder and creative director at Compulsion Games, expressed enthusiasm about the partnership: "Joining Xbox Game Studios gives us the stability and resources to fully realize our creative ambitions while maintaining our studio culture and creative freedom."</p>
    `,
    coverImage: '/placeholder.svg',
    category: 'Industry',
    author: {
      name: 'David Wilson',
      avatar: '/placeholder.svg'
    },
    publishedAt: '2023-08-05T11:20:00Z'
  },
  {
    id: '6',
    title: 'Call of Duty: Black Ops 6 Rumored to Return to Vietnam Era',
    slug: 'call-of-duty-black-ops-6-vietnam',
    excerpt: 'Insider reports claim the next Black Ops title will revisit the Vietnam War with a reimagined campaign.',
    content: `
      <p>Multiple credible industry insiders have reported that the next entry in the Call of Duty: Black Ops series will return to the Vietnam War era, revisiting the historical setting that helped define the original Black Ops released in 2010.</p>
      
      <h2>Campaign Details</h2>
      <p>According to the sources, Black Ops 6 won't be a direct remake but will present an alternate historical narrative set during the late 1960s and early 1970s. The campaign is said to follow a team of CIA operatives investigating experimental weapons programs and psychological warfare tactics.</p>
      
      <h2>Returning Characters</h2>
      <p>While not confirmed, reports suggest that iconic characters from the franchise, including Frank Woods and Alex Mason, may return in reimagined roles, possibly with new backstories that tie into the broader Black Ops universe.</p>
      
      <h2>Gameplay Innovations</h2>
      <p>The game is rumored to introduce several new gameplay mechanics:</p>
      <ul>
        <li>An expanded dialogue system allowing players to influence mission outcomes</li>
        <li>More open-ended mission structures with multiple approach options</li>
        <li>A revised loadout system that emphasizes era-appropriate weaponry with modern gameplay twists</li>
      </ul>
      
      <p>Activision has not commented on these rumors, but with the typical annual Call of Duty announcement window approaching in late spring, official news should be expected within the next few months.</p>
    `,
    coverImage: '/placeholder.svg',
    category: 'Console',
    author: {
      name: 'Robert Chen',
      avatar: '/placeholder.svg'
    },
    publishedAt: '2023-03-22T13:40:00Z'
  }
];
