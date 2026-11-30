
export interface IndianSport {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  galleryImages?: string[];
  shortDescription: string;
  description: string;
  buyNowUrl?: string;
  features?: string[];
}

export const INDIAN_SPORTS: IndianSport[] = [
  {
    id: "1",
    slug: "pacchisi-royal-cloth-board-game",
    name: "Pacchisi (Royal Cloth Board Game)",
    price: 600,

    image: "/figma/pacchisi-royal-cloth-board-game-1.webp",

    galleryImages: [
      "/figma/pacchisi-royal-cloth-board-game-1.webp",
      "/figma/pacchisi-royal-cloth-board-game-2.webp",
      "/figma/pacchisi-royal-cloth-board-game-3.webp",
    ],

    shortDescription:
      "This product is available for purchase through our partner, Truly Tribal – Art & Heritage Hub. We provide the learning insights, and if you’d like to buy it, Buy at Truly Tribal to complete your purchase on their website.",

    buyNowUrl:
      "https://www.trulytribal.in/product-page/pacchisi-royal-cloth-board-game",

    description: `
      <p><strong>Pacchisi (Royal Cloth Board Game)</strong>, an exquisite handcrafted strategy game. Relive India's heritage with this eco-friendly board game made by artisans.</p>

      <h3>Origin/History</h3>
      <p>Pacchisi, or Chaupad, is India's traditional game mentioned in the Mahabharata. Once played by royalty, it teaches strategy and embodies India's rich gaming history.</p>

      <h3>Materials Used</h3>
      <p>The board is made from durable cotton fabric, paired with hale wood pieces dyed with natural, non-toxic colors. Its lightweight design ensures portability and convenience.</p>

      <h3>Artisan Community</h3>
      <p>Handmade by artisans from traditional Pachisi-playing regions, this set represents cultural craftsmanship and supports rural livelihoods.</p>

      <h3>Uses</h3>
      <p>Ideal for family gatherings and travel, this game combines strategic engagement with a touch of heritage, offering endless fun for all ages.</p>

      <h3>Why Buy It?</h3>
      <p>Celebrate India's gaming heritage with this eco-friendly, handcrafted Pacchisi set. A thoughtful gift for preserving tradition and sustainability.</p>

      <h2>Playing Instructions</h2>

      <h3>Setup</h3>
      <ol>
        <li>Place the cross-shaped Pacchisi board on a flat surface.</li>
        <li>Each player chooses a set of four pawns in a distinct colour and places them in their starting area, one of the four arms of the cross.</li>
        <li>Traditionally, cowrie shells are used to determine moves. If unavailable, dice can be used.</li>
      </ol>

      <h3>Objective</h3>
      <p>The goal is to move all four pawns around the board and into the central home square, completing a full loop.</p>

      <h3>Gameplay</h3>

      <h4>1. Rolling the Dice or Shells</h4>
      <p>Players take turns rolling dice or tossing cowrie shells. Each result represents the number of steps a pawn can move.</p>

      <h4>2. Choosing a Pawn to Move</h4>
      <p>After rolling, the player selects a pawn to move. A pawn can move if it is already in play and can advance according to the result.</p>

      <ul>
        <li><strong>Bringing Pawns into Play:</strong> A player needs a specific roll, such as a six or a certain shell count, to move a pawn out of the starting area.</li>
      </ul>

      <h4>3. Movement and Capture</h4>
      <ul>
        <li>Move the selected pawn clockwise according to the roll.</li>
        <li>If a pawn lands on a square occupied by an opponent's pawn, the opponent's pawn is captured and sent back to its starting area.</li>
        <li>Some squares are safe zones marked with special symbols. Pawns on these zones cannot be captured.</li>
      </ul>

      <h4>4. Reaching the Centre</h4>
      <ul>
        <li>Once a pawn completes the loop, it must enter the central square with an exact roll.</li>
        <li>The first player to bring all four pawns to the centre wins.</li>
      </ul>

      <h3>Illustrations</h3>
      <p>Gameplay illustrations may include examples of dice rolls, safe zones and pawn captures.</p>
    `,
  },

  {
  id: "2",
  slug: "moksha-pattam-virtues-vices-game",
  name: "Moksha Pattam (Virtues & Vices Game)",
  price: 1200,

  image: "/figma/moksha-pattam-virtues-vices-game-1.webp",

  galleryImages: [
    "/figma/moksha-pattam-virtues-vices-game-1.webp",
    "/figma/moksha-pattam-virtues-vices-game-2.webp",
    "/figma/moksha-pattam-virtues-vices-game-3.webp",
  ],

  shortDescription:
    "This product is available for purchase through our partner, Truly Tribal – Art & Heritage Hub. We provide the learning insights, and if you’d like to buy it, Buy at Truly Tribal to complete your purchase on their website.",

  buyNowUrl:
    "https://www.trulytribal.in/product-page/moksha-pattam-virtues-vices-game",

  description: `
    <h3>Origin/History</h3>
    <p>Moksha Pattam, the forerunner to Snakes and Ladders, originated in India as a moral teaching tool. Ladders represent virtues, and snakes depict vices, guiding players on life's ethical journey.</p>

    <h3>Materials Used</h3>
    <p>The board is hand-painted on cotton fabric and paired with wooden pieces and dice made from natural dyes. Its eco-friendly design ensures durability and safety.</p>

    <h3>Artisan Community</h3>
    <p>Handcrafted by artisans skilled in traditional Indian fabric painting, this game supports local craftsmanship and preserves cultural storytelling.</p>

    <h3>Uses</h3>
    <p>Great for teaching life lessons and moral values, this game also enhances strategic thinking. Its foldable, lightweight design makes it ideal for home or travel play.</p>

    <h3>Why Buy It?</h3>
    <p>Bring home a slice of cultural and educational heritage with this eco-friendly Moksha Pattam game. Support artisans while enjoying a meaningful pastime.</p>

    <h2>Playing Instructions</h2>

    <h3>Setup</h3>
    <ol>
      <li>Place the game board on a flat surface. Each player chooses a game token and places it on square 1.</li>
      <li>Have a single die ready for rolling.</li>
    </ol>

    <h3>Objective</h3>
    <p>The aim is to move from square 1 to square 100, with the first player to reach square 100 winning the game.</p>

    <h3>Gameplay</h3>

    <h4>1. Starting the Game</h4>
    <p>Players take turns rolling the die. On their turn, a player rolls the die and moves their token forward by the number rolled.</p>

    <h4>2. Ladders and Snakes</h4>
    <ul>
      <li><strong>Ladders:</strong> If a player lands on a square with the base of a ladder, they immediately move their token to the square at the top of the ladder.</li>
      <li><strong>Snakes:</strong> If a player lands on a square with the head of a snake, they must move their token down to the square where the snake's tail ends.</li>
      <li>Ladders help players progress quickly, while snakes cause setbacks.</li>
    </ul>

    <h4>3. Special Roll – Exact Count to Finish</h4>
    <p>To land on the final square (100), a player must roll the exact number needed to reach it. If they roll a higher number, they remain in place and wait for their next turn.</p>

    <h4>4. Winning</h4>
    <p>The first player to reach square 100 wins the game.</p>

    <h3>Illustrations</h3>
    <ul>
      <li>A token climbing a ladder.</li>
      <li>A token sliding down a snake.</li>
      <li>A token reaching square 100.</li>
    </ul>
  `,
},

{
  id: "3",
  slug: "pallankuzhi-southern-strategy-game",
  name: "Pallankuzhi (Southern Strategy Game)",
  price: 1200,

  image: "/figma/pallankuzhi-southern-strategy-game-1.webp",

  galleryImages: [
    "/figma/pallankuzhi-southern-strategy-game-1.webp",
   
  ],

  shortDescription:
    "This product is available for purchase through our partner, Truly Tribal – Art & Heritage Hub. We provide the learning insights, and if you’d like to buy it, Buy at Truly Tribal to complete your purchase on their website.",

  buyNowUrl:
    "https://www.trulytribal.in/product-page/pallankuzhi-southern-strategy-game",

  description: `
    <h3>Origin/History</h3>
    <p>Pallankuzhi, cherished in South Indian households, develops strategic thinking and math skills. Played with shells or seeds, it is a timeless game fostering family bonding.</p>

    <h3>Materials Used</h3>
    <p>Hand-carved from wood, the board features traditional Indian art, and tamarind seeds are used for play. Its eco-friendly design promotes sustainability and cultural value.</p>

    <h3>Artisan Community</h3>
    <p>Created by artisans skilled in wood carving and traditional painting, this game sustains rural craftsmanship while preserving cultural heritage.</p>

    <h3>Uses</h3>
    <p>Perfect for teaching strategy and math to children, it also offers nostalgic fun for adults. A great indoor game for families and a tool for learning while playing.</p>

    <h3>Why Buy It?</h3>
    <p>Celebrate South Indian tradition while promoting eco-conscious play. This Pallankuzhi set is a meaningful, sustainable gift for all ages.</p>

    <h2>Playing Instructions</h2>

    <h3>Setup</h3>
    <ol>
      <li>Place the Pallanguzi board on a table. It has 14 pits (7 on each side). Each player faces seven pits on their side of the board.</li>
      <li>Place seven seeds (or small stones, shells, or similar items) in each pit.</li>
    </ol>

    <h3>Objective</h3>
    <p>The goal is to gather the most seeds by the end of the game.</p>

    <h3>Gameplay</h3>

    <h4>1. Starting a Turn</h4>
    <<p>Players decide who will go first, then take turns. On a player’s turn, they choose one of their pits that still has seeds.</p>
    <p>The player picks up all the seeds in that pit and starts dropping them, one by one, into the consecutive pits in a clockwise direction (including the opponent’s pits).</p>

    <h4>2. Continuing Seed Placement</h4>
    <<p>If the last seed in hand lands in a pit with seeds, the player picks up all the seeds in that pit and continues dropping them in the next pits, in a clockwise motion.</p>

    <h4>3. Ending a Turn</h4>
    <<ul>
      <li>The turn ends when the last seed lands in an empty pit.</li>
      <li>If this pit is on the player's side, they capture the seeds from the opponent’s opposite pit.</li>
      <li>If the last seed lands in an empty pit on the opponent’s side, no capture occurs.</li>
    </ul>

    <h4>4. Game End</h4>
    <<p>The game continues until a player cannot make a move because all their pits are empty.</p>

    <h4>5. Winning</h4>
    <<p>The player with the most seeds collected at the end of the game wins.</p>

    <h3>Illustrations</h3>
    <ul>
      <li>Initial board setup.</li>
      <li>Seed movement during gameplay.</li>
      <li>Capturing mechanics.</li>
      <li>Distribution of seeds in a clockwise direction.</li>
    </ul>
  `,
},

{
  id: "4",
  slug: "heritage-gilli-danda-game-set",
  name: "Heritage Gilli-Danda Game Set",
  price: 299,

  image: "/figma/heritage-gilli-danda-game-set-1.webp",

  galleryImages: [
    "/figma/heritage-gilli-danda-game-set-1.webp",
    "/figma/heritage-gilli-danda-game-set-2.webp",
    "/figma/heritage-gilli-danda-game-set-3.webp",
  ],

  shortDescription:
    "This product is available for purchase through our partner, Truly Tribal – Art & Heritage Hub. We provide the learning insights, and if you’d like to buy it, Buy at Truly Tribal to complete your purchase on their website.",

  buyNowUrl:
    "https://www.trulytribal.in/product-page/heritage-gilli-danda-game-set",

  description: `
    <h3>Origin/History</h3>
    <p>Gilli-Danda, a centuries-old Indian game, is the precursor to modern cricket and baseball. Played across rural India, it evokes memories of childhood, camaraderie, and outdoor fun.</p>

    <h3>Materials Used</h3>
    <p>This set is handcrafted from eco-friendly wood, polished for a smooth finish and safe handling. Durable and rustic, it captures the essence of traditional play with modern safety standards.</p>

    <h3>Artisan Community</h3>
    <p>Created by rural woodworking artisans, this set supports traditional craftsmanship, preserving heritage skills and providing livelihoods in artisan communities.</p>

    <h3>Uses</h3>
    <p>Gilli-Danda promotes hand-eye coordination, teamwork, and outdoor activity. It’s a perfect way to engage all age groups in cultural and physical play, reviving the charm of traditional games.</p>

    <h3>Why Buy It?</h3>
    <p>Reconnect with Indian traditions while supporting artisan livelihoods. This eco-friendly Gilli-Danda set is ideal for gifting and engaging in wholesome, nostalgic play.</p>

    <h2>Playing Instructions</h2>

    <p>A traditional Indian game that has been enjoyed for generations, Gilli-Danda is a precursor to modern-day cricket and baseball. This handcrafted wooden set includes a Gilli (small wooden stick) and a Danda (longer wooden stick). It enhances hand-eye coordination, precision, and agility.</p>

    <h3>How to Play</h3>
    <ol>
      <li>Place the Gilli (small stick) on the ground.</li>
      <li>Use the Danda (long stick) to strike one end of the Gilli, making it flip into the air.</li>
      <li>While airborne, strike the Gilli again to send it flying.</li>
      <li>The farther the Gilli lands, the more points the player scores.</li>
      <li>The player with the most points after a set number of turns wins.</li>
    </ol>

    <h3>Features</h3>
    <ul>
      <li>Kid Friendly</li>
      <li>Chemical Free</li>
      <li>Natural Colours</li>
      <li>Rounded Corners (No sharp edges)</li>
    </ul>
  `,
},

];
