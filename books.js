// =============================================================
// books.js：遊戲用的三本書（全部是 Project Gutenberg 的美國公版書）
// 每本書切成 5 關（levels），每一關是一段原文（paragraphs）。
// RAG 檢索就是在這些原文裡找句子。
// =============================================================

const BOOKS = [
  // -----------------------------------------------------------
  // A1：The Aesop for Children（Gutenberg #19994）
  // 一篇寓言 = 一關
  // -----------------------------------------------------------
  {
    id: "aesop",
    title: "The Aesop for Children",
    titleZh: "伊索寓言（兒童版）",
    author: "Aesop · pictures by Milo Winter",
    level: "A1",
    source: "https://www.gutenberg.org/ebooks/19994",
    cover: { cloth: "#2f4a3a", cloth2: "#22382b", ink: "#e8d9a8", motif: "grapes" },
    // 拼圖底圖：原書插圖（Milo Winter, 1919，公版）
    image: "images/aesop.jpg",
    imageCredit: "插圖：Milo Winter〈The Town Mouse and the Country Mouse〉，1919，Project Gutenberg",
    imageSource: "https://www.gutenberg.org/cache/epub/19994/images/i010.jpg",
    levels: [
      {
        title: "The Lion and the Mouse",
        titleZh: "獅子與老鼠",
        paragraphs: [
          `A Lion lay asleep in the forest, his great head resting on his paws. A timid little Mouse came upon him unexpectedly, and in her fright and haste to get away, ran across the Lion's nose. Roused from his nap, the Lion laid his huge paw angrily on the tiny creature to kill her.`,
          `"Spare me!" begged the poor Mouse. "Please let me go and some day I will surely repay you."`,
          `The Lion was much amused to think that a Mouse could ever help him. But he was generous and finally let the Mouse go.`,
          `Some days later, while stalking his prey in the forest, the Lion was caught in the toils of a hunter's net. Unable to free himself, he filled the forest with his angry roaring. The Mouse knew the voice and quickly found the Lion struggling in the net. Running to one of the great ropes that bound him, she gnawed it until it parted, and soon the Lion was free.`,
          `"You laughed when I said I would repay you," said the Mouse. "Now you see that even a Mouse can help a Lion."`,
          `A kindness is never wasted.`
        ]
      },
      {
        title: "The Hare and the Tortoise",
        titleZh: "龜兔賽跑",
        paragraphs: [
          `A Hare was making fun of the Tortoise one day for being so slow.`,
          `"Do you ever get anywhere?" he asked with a mocking laugh.`,
          `"Yes," replied the Tortoise, "and I get there sooner than you think. I'll run you a race and prove it."`,
          `The Hare was much amused at the idea of running a race with the Tortoise, but for the fun of the thing he agreed. So the Fox, who had consented to act as judge, marked the distance and started the runners off.`,
          `The Hare was soon far out of sight, and to make the Tortoise feel very deeply how ridiculous it was for him to try a race with a Hare, he lay down beside the course to take a nap until the Tortoise should catch up.`,
          `The Tortoise meanwhile kept going slowly but steadily, and, after a time, passed the place where the Hare was sleeping. But the Hare slept on very peacefully; and when at last he did wake up, the Tortoise was near the goal. The Hare now ran his swiftest, but he could not overtake the Tortoise in time.`,
          `The race is not always to the swift.`
        ]
      },
      {
        title: "The Fox and the Grapes",
        titleZh: "狐狸與葡萄",
        paragraphs: [
          `A Fox one day spied a beautiful bunch of ripe grapes hanging from a vine trained along the branches of a tree. The grapes seemed ready to burst with juice, and the Fox's mouth watered as he gazed longingly at them.`,
          `The bunch hung from a high branch, and the Fox had to jump for it. The first time he jumped he missed it by a long way. So he walked off a short distance and took a running leap at it, only to fall short once more. Again and again he tried, but in vain.`,
          `Now he sat down and looked at the grapes in disgust.`,
          `"What a fool I am," he said. "Here I am wearing myself out to get a bunch of sour grapes that are not worth gaping for."`,
          `And off he walked very, very scornfully.`,
          `There are many who pretend to despise and belittle that which is beyond their reach.`
        ]
      },
      {
        title: "The Ants and the Grasshopper",
        titleZh: "螞蟻與蚱蜢",
        paragraphs: [
          `One bright day in late autumn a family of Ants were bustling about in the warm sunshine, drying out the grain they had stored up during the summer, when a starving Grasshopper, his fiddle under his arm, came up and humbly begged for a bite to eat.`,
          `"What!" cried the Ants in surprise, "haven't you stored anything away for the winter? What in the world were you doing all last summer?"`,
          `"I didn't have time to store up any food," whined the Grasshopper; "I was so busy making music that before I knew it the summer was gone."`,
          `The Ants shrugged their shoulders in disgust.`,
          `"Making music, were you?" they cried. "Very well; now dance!" And they turned their backs on the Grasshopper and went on with their work.`,
          `There's a time for work and a time for play.`
        ]
      },
      {
        title: "The Town Mouse and the Country Mouse",
        titleZh: "城市老鼠與鄉下老鼠",
        paragraphs: [
          `A Town Mouse once visited a relative who lived in the country. For lunch the Country Mouse served wheat stalks, roots, and acorns, with a dash of cold water for drink. The Town Mouse ate very sparingly, nibbling a little of this and a little of that, and by her manner making it very plain that she ate the simple food only to be polite.`,
          `After the meal the friends had a long talk, or rather the Town Mouse talked about her life in the city while the Country Mouse listened. They then went to bed in a cozy nest in the hedgerow and slept in quiet and comfort until morning. In her sleep the Country Mouse dreamed she was a Town Mouse with all the luxuries and delights of city life that her friend had described for her. So the next day when the Town Mouse asked the Country Mouse to go home with her to the city, she gladly said yes.`,
          `When they reached the mansion in which the Town Mouse lived, they found on the table in the dining room the leavings of a very fine banquet. There were sweetmeats and jellies, pastries, delicious cheeses, indeed, the most tempting foods that a Mouse can imagine. But just as the Country Mouse was about to nibble a dainty bit of pastry, she heard a Cat mew loudly and scratch at the door. In great fear the Mice scurried to a hiding place, where they lay quite still for a long time, hardly daring to breathe. When at last they ventured back to the feast, the door opened suddenly and in came the servants to clear the table, followed by the House Dog.`,
          `The Country Mouse stopped in the Town Mouse's den only long enough to pick up her carpet bag and umbrella.`,
          `"You may have luxuries and dainties that I have not," she said as she hurried away, "but I prefer my plain food and simple life in the country with the peace and security that go with it."`,
          `Poverty with security is better than plenty in the midst of fear and uncertainty.`
        ]
      }
    ]
  },

  // -----------------------------------------------------------
  // A2：The Tale of Peter Rabbit（Gutenberg #14838）
  // 原文沒有分章，照情節切成 5 段
  // -----------------------------------------------------------
  {
    id: "peter",
    title: "The Tale of Peter Rabbit",
    titleZh: "彼得兔的故事",
    author: "Beatrix Potter",
    level: "A2",
    source: "https://www.gutenberg.org/ebooks/14838",
    cover: { cloth: "#7c9bb0", cloth2: "#5f7f95", ink: "#f4ecd8", motif: "garden" },
    // 拼圖底圖：Beatrix Potter 原畫（1902，公版）
    image: "images/peter.jpg",
    imageCredit: "插圖：Beatrix Potter，1902，Project Gutenberg",
    imageSource: "https://www.gutenberg.org/cache/epub/14838/images/peter08.jpg",
    levels: [
      {
        title: "Don't Go into the Garden",
        titleZh: "不要去菜園",
        paragraphs: [
          `Once upon a time there were four little Rabbits, and their names were Flopsy, Mopsy, Cotton-tail, and Peter.`,
          `They lived with their Mother in a sand-bank, underneath the root of a very big fir-tree.`,
          `'Now my dears,' said old Mrs. Rabbit one morning, 'you may go into the fields or down the lane, but don't go into Mr. McGregor's garden: your Father had an accident there; he was put in a pie by Mrs. McGregor.'`,
          `'Now run along, and don't get into mischief. I am going out.'`,
          `Then old Mrs. Rabbit took a basket and her umbrella, and went through the wood to the baker's. She bought a loaf of brown bread and five currant buns.`
        ]
      },
      {
        title: "Peter Meets Mr. McGregor",
        titleZh: "遇見麥奎格先生",
        paragraphs: [
          `Flopsy, Mopsy, and Cottontail, who were good little bunnies, went down the lane to gather blackberries:`,
          `But Peter, who was very naughty, ran straight away to Mr. McGregor's garden, and squeezed under the gate!`,
          `First he ate some lettuces and some French beans; and then he ate some radishes;`,
          `And then, feeling rather sick, he went to look for some parsley.`,
          `But round the end of a cucumber frame, whom should he meet but Mr. McGregor!`,
          `Mr. McGregor was on his hands and knees planting out young cabbages, but he jumped up and ran after Peter, waving a rake and calling out, 'Stop thief!'`
        ]
      },
      {
        title: "Lost Shoes and a Blue Jacket",
        titleZh: "掉了鞋子和藍外套",
        paragraphs: [
          `Peter was most dreadfully frightened; he rushed all over the garden, for he had forgotten the way back to the gate.`,
          `He lost one of his shoes among the cabbages, and the other shoe amongst the potatoes.`,
          `After losing them, he ran on four legs and went faster, so that I think he might have got away altogether if he had not unfortunately run into a gooseberry net, and got caught by the large buttons on his jacket. It was a blue jacket with brass buttons, quite new.`,
          `Peter gave himself up for lost, and shed big tears; but his sobs were overheard by some friendly sparrows, who flew to him in great excitement, and implored him to exert himself.`,
          `Mr. McGregor came up with a sieve, which he intended to pop upon the top of Peter; but Peter wriggled out just in time, leaving his jacket behind him.`,
          `And rushed into the tool-shed, and jumped into a can. It would have been a beautiful thing to hide in, if it had not had so much water in it.`,
          `Mr. McGregor was quite sure that Peter was somewhere in the tool-shed, perhaps hidden underneath a flower-pot. He began to turn them over carefully, looking under each.`,
          `Presently Peter sneezed--'Kertyschoo!' Mr. McGregor was after him in no time.`,
          `And tried to put his foot upon Peter, who jumped out of a window, upsetting three plants. The window was too small for Mr. McGregor, and he was tired of running after Peter. He went back to his work.`
        ]
      },
      {
        title: "Looking for the Gate",
        titleZh: "尋找大門",
        paragraphs: [
          `Peter sat down to rest; he was out of breath and trembling with fright, and he had not the least idea which way to go. Also he was very damp with sitting in that can.`,
          `After a time he began to wander about, going lippity--lippity--not very fast, and looking all round.`,
          `He found a door in a wall; but it was locked, and there was no room for a fat little rabbit to squeeze underneath.`,
          `An old mouse was running in and out over the stone doorstep, carrying peas and beans to her family in the wood. Peter asked her the way to the gate, but she had such a large pea in her mouth that she could not answer. She only shook her head at him. Peter began to cry.`,
          `Then he tried to find his way straight across the garden, but he became more and more puzzled. Presently, he came to a pond where Mr. McGregor filled his water-cans. A white cat was staring at some gold-fish, she sat very, very still, but now and then the tip of her tail twitched as if it were alive. Peter thought it best to go away without speaking to her; he had heard about cats from his cousin, little Benjamin Bunny.`,
          `He went back towards the tool-shed, but suddenly, quite close to him, he heard the noise of a hoe--scr-r-ritch, scratch, scratch, scritch. Peter scuttered underneath the bushes. But presently, as nothing happened, he came out, and climbed upon a wheelbarrow and peeped over. The first thing he saw was Mr. McGregor hoeing onions. His back was turned towards Peter, and beyond him was the gate!`
        ]
      },
      {
        title: "Safe at Home",
        titleZh: "平安回家",
        paragraphs: [
          `Peter got down very quietly off the wheelbarrow; and started running as fast as he could go, along a straight walk behind some black-currant bushes.`,
          `Mr. McGregor caught sight of him at the corner, but Peter did not care. He slipped underneath the gate, and was safe at last in the wood outside the garden.`,
          `Mr. McGregor hung up the little jacket and the shoes for a scare-crow to frighten the blackbirds.`,
          `Peter never stopped running or looked behind him till he got home to the big fir-tree.`,
          `He was so tired that he flopped down upon the nice soft sand on the floor of the rabbit-hole and shut his eyes. His mother was busy cooking; she wondered what he had done with his clothes. It was the second little jacket and pair of shoes that Peter had lost in a fortnight!`,
          `I am sorry to say that Peter was not very well during the evening.`,
          `His mother put him to bed, and made some camomile tea; and she gave a dose of it to Peter!`,
          `'One table-spoonful to be taken at bed-time.'`,
          `But Flopsy, Mopsy, and Cotton-tail had bread and milk and blackberries for supper.`
        ]
      }
    ]
  },

  // -----------------------------------------------------------
  // B1：The Gift of the Magi（Gutenberg #7256）
  // 原文沒有分章，照情節切成 5 段
  // -----------------------------------------------------------
  {
    id: "magi",
    title: "The Gift of the Magi",
    titleZh: "聖誕禮物",
    author: "O. Henry",
    level: "B1",
    source: "https://www.gutenberg.org/ebooks/7256",
    cover: { cloth: "#6e2430", cloth2: "#521a24", ink: "#e9cf8f", motif: "comb" },
    // 原書沒有插圖，改用書名典故的古典名畫（美國國家藝廊開放公版）
    image: "images/magi.jpg",
    imageCredit: "畫作：Juan de Flandes《The Adoration of the Magi》，約 1508 到 1519 年，National Gallery of Art（公版）",
    imageSource: "https://www.nga.gov/artworks/46123-adoration-magi",
    levels: [
      {
        title: "One Dollar and Eighty-Seven Cents",
        titleZh: "一塊八毛七",
        paragraphs: [
          `One dollar and eighty-seven cents. That was all. And sixty cents of it was in pennies. Pennies saved one and two at a time by bulldozing the grocer and the vegetable man and the butcher until one’s cheeks burned with the silent imputation of parsimony that such close dealing implied. Three times Della counted it. One dollar and eighty-seven cents. And the next day would be Christmas.`,
          `There was clearly nothing to do but flop down on the shabby little couch and howl. So Della did it. Which instigates the moral reflection that life is made up of sobs, sniffles, and smiles, with sniffles predominating.`,
          `While the mistress of the home is gradually subsiding from the first stage to the second, take a look at the home. A furnished flat at $8 per week. It did not exactly beggar description, but it certainly had that word on the lookout for the mendicancy squad.`,
          `In the vestibule below was a letter-box into which no letter would go, and an electric button from which no mortal finger could coax a ring. Also appertaining thereunto was a card bearing the name “Mr. James Dillingham Young.”`,
          `The “Dillingham” had been flung to the breeze during a former period of prosperity when its possessor was being paid $30 per week. Now, when the income was shrunk to $20, though, they were thinking seriously of contracting to a modest and unassuming D. But whenever Mr. James Dillingham Young came home and reached his flat above he was called “Jim” and greatly hugged by Mrs. James Dillingham Young, already introduced to you as Della. Which is all very good.`,
          `Della finished her cry and attended to her cheeks with the powder rag. She stood by the window and looked out dully at a gray cat walking a gray fence in a gray backyard. Tomorrow would be Christmas Day, and she had only $1.87 with which to buy Jim a present. She had been saving every penny she could for months, with this result. Twenty dollars a week doesn’t go far. Expenses had been greater than she had calculated. They always are. Only $1.87 to buy a present for Jim. Her Jim. Many a happy hour she had spent planning for something nice for him. Something fine and rare and sterling—something just a little bit near to being worthy of the honor of being owned by Jim.`
        ]
      },
      {
        title: "The Watch and the Hair",
        titleZh: "金錶與長髮",
        paragraphs: [
          `There was a pier glass between the windows of the room. Perhaps you have seen a pier glass in an $8 flat. A very thin and very agile person may, by observing his reflection in a rapid sequence of longitudinal strips, obtain a fairly accurate conception of his looks. Della, being slender, had mastered the art.`,
          `Suddenly she whirled from the window and stood before the glass. Her eyes were shining brilliantly, but her face had lost its color within twenty seconds. Rapidly she pulled down her hair and let it fall to its full length.`,
          `Now, there were two possessions of the James Dillingham Youngs in which they both took a mighty pride. One was Jim’s gold watch that had been his father’s and his grandfather’s. The other was Della’s hair. Had the queen of Sheba lived in the flat across the airshaft, Della would have let her hair hang out the window some day to dry just to depreciate Her Majesty’s jewels and gifts. Had King Solomon been the janitor, with all his treasures piled up in the basement, Jim would have pulled out his watch every time he passed, just to see him pluck at his beard from envy.`,
          `So now Della’s beautiful hair fell about her rippling and shining like a cascade of brown waters. It reached below her knee and made itself almost a garment for her. And then she did it up again nervously and quickly. Once she faltered for a minute and stood still while a tear or two splashed on the worn red carpet.`,
          `On went her old brown jacket; on went her old brown hat. With a whirl of skirts and with the brilliant sparkle still in her eyes, she fluttered out the door and down the stairs to the street.`
        ]
      },
      {
        title: "Twenty Dollars",
        titleZh: "二十塊錢",
        paragraphs: [
          `Where she stopped the sign read: “Mme. Sofronie. Hair Goods of All Kinds.” One flight up Della ran, and collected herself, panting. Madame, large, too white, chilly, hardly looked the “Sofronie.”`,
          `“Will you buy my hair?” asked Della.`,
          `“I buy hair,” said Madame. “Take yer hat off and let’s have a sight at the looks of it.”`,
          `Down rippled the brown cascade.`,
          `“Twenty dollars,” said Madame, lifting the mass with a practised hand.`,
          `“Give it to me quick,” said Della.`,
          `Oh, and the next two hours tripped by on rosy wings. Forget the hashed metaphor. She was ransacking the stores for Jim’s present.`,
          `She found it at last. It surely had been made for Jim and no one else. There was no other like it in any of the stores, and she had turned all of them inside out. It was a platinum fob chain simple and chaste in design, properly proclaiming its value by substance alone and not by meretricious ornamentation—as all good things should do. It was even worthy of The Watch. As soon as she saw it she knew that it must be Jim’s. It was like him. Quietness and value—the description applied to both. Twenty-one dollars they took from her for it, and she hurried home with the 87 cents. With that chain on his watch Jim might be properly anxious about the time in any company. Grand as the watch was, he sometimes looked at it on the sly on account of the old leather strap that he used in place of a chain.`,
          `When Della reached home her intoxication gave way a little to prudence and reason. She got out her curling irons and lighted the gas and went to work repairing the ravages made by generosity added to love. Which is always a tremendous task, dear friends—a mammoth task.`,
          `Within forty minutes her head was covered with tiny, close-lying curls that made her look wonderfully like a truant schoolboy. She looked at her reflection in the mirror long, carefully, and critically.`,
          `“If Jim doesn’t kill me,” she said to herself, “before he takes a second look at me, he’ll say I look like a Coney Island chorus girl. But what could I do—oh! what could I do with a dollar and eighty-seven cents?”`
        ]
      },
      {
        title: "Jim Comes Home",
        titleZh: "吉姆回家了",
        paragraphs: [
          `At 7 o’clock the coffee was made and the frying-pan was on the back of the stove hot and ready to cook the chops.`,
          `Jim was never late. Della doubled the fob chain in her hand and sat on the corner of the table near the door that he always entered. Then she heard his step on the stair away down on the first flight, and she turned white for just a moment. She had a habit of saying a little silent prayer about the simplest everyday things, and now she whispered: “Please God, make him think I am still pretty.”`,
          `The door opened and Jim stepped in and closed it. He looked thin and very serious. Poor fellow, he was only twenty-two—and to be burdened with a family! He needed a new overcoat and he was without gloves.`,
          `Jim stopped inside the door, as immovable as a setter at the scent of quail. His eyes were fixed upon Della, and there was an expression in them that she could not read, and it terrified her. It was not anger, nor surprise, nor disapproval, nor horror, nor any of the sentiments that she had been prepared for. He simply stared at her fixedly with that peculiar expression on his face.`,
          `Della wriggled off the table and went for him.`,
          `“Jim, darling,” she cried, “don’t look at me that way. I had my hair cut off and sold because I couldn’t have lived through Christmas without giving you a present. It’ll grow out again—you won’t mind, will you? I just had to do it. My hair grows awfully fast. Say ‘Merry Christmas!’ Jim, and let’s be happy. You don’t know what a nice—what a beautiful, nice gift I’ve got for you.”`,
          `“You’ve cut off your hair?” asked Jim, laboriously, as if he had not arrived at that patent fact yet even after the hardest mental labor.`,
          `“Cut it off and sold it,” said Della. “Don’t you like me just as well, anyhow? I’m me without my hair, ain’t I?”`,
          `Jim looked about the room curiously.`,
          `“You say your hair is gone?” he said, with an air almost of idiocy.`,
          `“You needn’t look for it,” said Della. “It’s sold, I tell you—sold and gone, too. It’s Christmas Eve, boy. Be good to me, for it went for you. Maybe the hairs of my head were numbered,” she went on with sudden serious sweetness, “but nobody could ever count my love for you. Shall I put the chops on, Jim?”`,
          `Out of his trance Jim seemed quickly to wake. He enfolded his Della. For ten seconds let us regard with discreet scrutiny some inconsequential object in the other direction. Eight dollars a week or a million a year—what is the difference? A mathematician or a wit would give you the wrong answer. The magi brought valuable gifts, but that was not among them. This dark assertion will be illuminated later on.`
        ]
      },
      {
        title: "The Magi",
        titleZh: "東方三賢士",
        paragraphs: [
          `Jim drew a package from his overcoat pocket and threw it upon the table.`,
          `“Don’t make any mistake, Dell,” he said, “about me. I don’t think there’s anything in the way of a haircut or a shave or a shampoo that could make me like my girl any less. But if you’ll unwrap that package you may see why you had me going a while at first.”`,
          `White fingers and nimble tore at the string and paper. And then an ecstatic scream of joy; and then, alas! a quick feminine change to hysterical tears and wails, necessitating the immediate employment of all the comforting powers of the lord of the flat.`,
          `For there lay The Combs—the set of combs, side and back, that Della had worshipped long in a Broadway window. Beautiful combs, pure tortoise shell, with jewelled rims—just the shade to wear in the beautiful vanished hair. They were expensive combs, she knew, and her heart had simply craved and yearned over them without the least hope of possession. And now, they were hers, but the tresses that should have adorned the coveted adornments were gone.`,
          `But she hugged them to her bosom, and at length she was able to look up with dim eyes and a smile and say: “My hair grows so fast, Jim!”`,
          `And then Della leaped up like a little singed cat and cried, “Oh, oh!”`,
          `Jim had not yet seen his beautiful present. She held it out to him eagerly upon her open palm. The dull precious metal seemed to flash with a reflection of her bright and ardent spirit.`,
          `“Isn’t it a dandy, Jim? I hunted all over town to find it. You’ll have to look at the time a hundred times a day now. Give me your watch. I want to see how it looks on it.”`,
          `Instead of obeying, Jim tumbled down on the couch and put his hands under the back of his head and smiled.`,
          `“Dell,” said he, “let’s put our Christmas presents away and keep ’em a while. They’re too nice to use just at present. I sold the watch to get the money to buy your combs. And now suppose you put the chops on.”`,
          `The magi, as you know, were wise men—wonderfully wise men—who brought gifts to the Babe in the manger. They invented the art of giving Christmas presents. Being wise, their gifts were no doubt wise ones, possibly bearing the privilege of exchange in case of duplication. And here I have lamely related to you the uneventful chronicle of two foolish children in a flat who most unwisely sacrificed for each other the greatest treasures of their house. But in a last word to the wise of these days let it be said that of all who give gifts these two were the wisest. Of all who give and receive gifts, such as they are wisest. Everywhere they are wisest. They are the magi.`
        ]
      }
    ]
  }
];

// -----------------------------------------------------------
// 第二批書（12/19 新增）：每個等級各 2 本
// 原文由瀏覽器從 Project Gutenberg 擷取、切成 5 關後存成 JSON 再轉成這裡的資料
// -----------------------------------------------------------
BOOKS.push(
{
 "id": "tom",
 "title": "The Tale of Tom Kitten",
 "titleZh": "湯姆小貓的故事",
 "author": "Beatrix Potter",
 "level": "A1",
 "source": "https://www.gutenberg.org/ebooks/14837",
 "cover": {
  "cloth": "#b8664a",
  "cloth2": "#94503a",
  "ink": "#f6e7cf",
  "motif": "buttons"
 },
 "image": "images/tom.jpg",
 "imageCredit": "插圖：Beatrix Potter，1907，Project Gutenberg",
 "imageSource": "https://www.gutenberg.org/cache/epub/14837/images/tom04.jpg",
 "levels": [
  {
   "title": "Getting Dressed",
   "titleZh": "換上漂亮衣服",
   "paragraphs": [
    "Once upon a time there were three little kittens, and their names were Mittens, Tom Kitten, and Moppet.",
    "They had dear little fur coats of their own; and they tumbled about the doorstep and played in the dust.",
    "But one day their mother--Mrs. Tabitha Twitchit--expected friends to tea; so she fetched the kittens indoors, to wash and dress them, before the fine company arrived.",
    "First she scrubbed their faces (this one is Moppet).",
    "Then she brushed their fur, (this one is Mittens).",
    "Then she combed their tails and whiskers (this is Tom Kitten).",
    "Tom was very naughty, and he scratched.",
    "Mrs. Tabitha dressed Moppet and Mittens in clean pinafores and tuckers; and then she took all sorts of elegant uncomfortable clothes out of a chest of drawers, in order to dress up her son Thomas.",
    "Tom Kitten was very fat, and he had grown; several buttons burst off. His mother sewed them on again."
   ]
  },
  {
   "title": "Up on the Garden Wall",
   "titleZh": "爬上花園圍牆",
   "paragraphs": [
    "When the three kittens were ready, Mrs. Tabitha unwisely turned them out into the garden, to be out of the way while she made hot buttered toast.",
    "\"Now keep your frocks clean, children! You must walk on your hind legs. Keep away from the dirty ash-pit, and from Sally Henny Penny, and from the pig-stye and the Puddle-Ducks.\"",
    "Moppet and Mittens walked down the garden path unsteadily. Presently they trod upon their pinafores and fell on their noses.",
    "When they stood up there were several green smears!",
    "\"Let us climb up the rockery, and sit on the garden wall,\" said Moppet.",
    "They turned their pinafores back to front, and went up with a skip and a jump; Moppet's white tucker fell down into the road.",
    "Tom Kitten was quite unable to jump when walking upon his hind legs in trousers. He came up the rockery by degrees, breaking the ferns, and shedding buttons right and left.",
    "He was all in pieces when he reached the top of the wall.",
    "Moppet and Mittens tried to pull him together; his hat fell off, and the rest of his buttons burst."
   ]
  },
  {
   "title": "The Puddle-Ducks",
   "titleZh": "帕多鴨一家",
   "paragraphs": [
    "While they were in difficulties, there was a pit pat paddle pat! and the three Puddle-Ducks came along the hard high road, marching one behind the other and doing the goose step--pit pat paddle pat! pit pat waddle pat!",
    "They stopped and stood in a row, and stared up at the kittens. They had very small eyes and looked surprised.",
    "Then the two duck-birds, Rebeccah and Jemima Puddle-Duck, picked up the hat and tucker and put them on.",
    "Mittens laughed so that she fell off the wall. Moppet and Tom descended after her; the pinafores and all the rest of Tom's clothes came off on the way down.",
    "\"Come! Mr. Drake Puddle-Duck,\" said Moppet--\"Come and help us to dress him! Come and button up Tom!\"",
    "Mr. Drake Puddle-Duck advanced in a slow sideways manner, and picked up the various articles.",
    "But he put them on himself! They fitted him even worse than Tom Kitten.",
    "\"It's a very fine morning!\" said Mr. Drake Puddle-Duck.",
    "And he and Jemima and Rebeccah Puddle-Duck set off up the road, keeping step--pit pat, paddle pat! pit pat, waddle pat!"
   ]
  },
  {
   "title": "Sent Upstairs",
   "titleZh": "被趕上樓",
   "paragraphs": [
    "Then Tabitha Twitchit came down the garden and found her kittens on the wall with no clothes on.",
    "She pulled them off the wall, smacked them, and took them back to the house.",
    "\"My friends will arrive in a minute, and you are not fit to be seen; I am affronted,\" said Mrs. Tabitha Twitchit.",
    "She sent them upstairs; and I am sorry to say she told her friends that they were in bed with the measles; which was not true.",
    "Quite the contrary; they were not in bed: not in the least."
   ]
  },
  {
   "title": "Where Did the Clothes Go?",
   "titleZh": "衣服去哪了",
   "paragraphs": [
    "Somehow there were very extraordinary noises over-head, which disturbed the dignity and repose of the tea party.",
    "And I think that some day I shall have to make another, larger, book, to tell you more about Tom Kitten!",
    "As for the Puddle-Ducks--they went into a pond.",
    "The clothes all came off directly, because there were no buttons.",
    "And Mr. Drake Puddle-Duck, and Jemima and Rebeccah, have been looking for them ever since."
   ]
  }
 ]
},
{
 "id": "ugly",
 "title": "The Ugly Duckling",
 "titleZh": "醜小鴨",
 "author": "Hans Christian Andersen",
 "level": "A2",
 "source": "https://www.gutenberg.org/ebooks/32571",
 "cover": {
  "cloth": "#3d5a63",
  "cloth2": "#2c454d",
  "ink": "#efe3c4",
  "motif": "swan"
 },
 "image": "images/ugly.jpg",
 "imageCredit": "插圖：Theo van Hoytema《The Ugly Duckling》英文版封面，1894，Rijksmuseum（公版）",
 "imageSource": "https://www.rijksmuseum.nl/en/collection/object/Omslag-voor-Theo-van-Hoytema-The-ugly-duckling-1894--a5827c1a8a37a43ee145cd65b5eeb99c",
 "levels": [
  {
   "title": "The Big Egg",
   "titleZh": "那顆大蛋",
   "paragraphs": [
    "IT was so beautiful in the country. It was the summer time. The wheat fields were golden, the oats were green, and the hay stood in great stacks in the green meadows. The stork paraded about among them on his long red legs, chattering away in Egyptian, the language he had learned from his lady mother.",
    "All around the meadows and cornfields grew thick woods, and in the midst of the forest was a deep lake. Yes, it was beautiful, it was delightful in the country.",
    "In a sunny spot stood a pleasant old farmhouse circled all about with deep canals; and from the walls down to the water's edge grew great burdocks, so high that under the tallest of them a little child might stand upright. The spot was as wild as if it had been in the very center of the thick wood.",
    "In this snug retreat sat a duck upon her nest, watching for her young brood to hatch; but the pleasure she had felt at first was almost gone; she had begun to think it a wearisome task, for the little ones were so long coming out of their shells, and she seldom had visitors. The other ducks liked much better to swim about in the canals than to climb the slippery banks and sit under the burdock leaves to have a gossip with her. It was a long time to stay so much by herself.",
    "At length, however, one shell cracked, and soon another, and from each came a living creature that lifted its head and cried \"Peep, peep.\"",
    "\"Quack, quack!\" said the mother; and then they all tried to say it, too, as well as they could, while they looked all about them on every side at the tall green leaves. Their mother allowed them to look about as much as they liked, because green is good for the eyes.",
    "\"What a great world it is, to be sure,\" said the little ones, when they found how much more room they had than when they were in the eggshell.",
    "\"Is this all the world, do you imagine?\" said the mother. \"Wait till you have seen the garden. Far beyond that it stretches down to the pastor's field, though I have never ventured to such a distance. Are you all out?\" she continued, rising to look. \"No, not all; the largest egg lies there yet, I declare. I wonder how long this business is to last. I'm really beginning to be tired of it;\" but for all that she sat down again.",
    "\"Well, and how are you to-day?\" quacked an old duck who came to pay her a visit.",
    "\"There's one egg that takes a deal of hatching. The shell is hard and will not break,\" said the fond mother, who sat still upon her nest. \"But just look at the others. Have I not a pretty family? Are they not the prettiest little ducklings you ever saw? They are the image of their father--the good for naught! He never comes to see me.\"",
    "\"Let me see the egg that will not break,\" said the old duck. \"I've no doubt it's a Guinea fowl's egg. The same thing happened to me once, and a deal of trouble it gave me, for the young ones are afraid of the water. I quacked and clucked, but all to no purpose. Let me take a look at it. Yes, I am right; it's a Guinea fowl, upon my word; so take my advice and leave it where it is. Come to the water and teach the other children to swim.\"",
    "\"I think I will sit a little while longer,\" said the mother. \"I have sat so long, a day or two more won't matter.\"",
    "\"Very well, please yourself,\" said the old duck, rising; and she went away."
   ]
  },
  {
   "title": "In the Farmyard",
   "titleZh": "在農場裡",
   "paragraphs": [
    "At last the great egg broke, and the latest bird cried \"Peep, peep,\" as he crept forth from the shell. How big and ugly he was! The mother duck stared at him and did not know what to think. \"Really,\" she said, \"this is an enormous duckling, and it is not at all like any of the others. I wonder if he will turn out to be a Guinea fowl. Well, we shall see when we get to the water--for into the water he must go, even if I have to push him in myself.\"",
    "On the next day the weather was delightful. The sun shone brightly on the green burdock leaves, and the mother duck took her whole family down to the water and jumped in with a splash. \"Quack, quack!\" cried she, and one after another the little ducklings jumped in. The water closed over their heads, but they came up again in an instant and swam about quite prettily, with their legs paddling under them as easily as possible; their legs went of their own accord; and the ugly gray-coat was also in the water, swimming with them.",
    "\"Oh,\" said the mother, \"that is not a Guinea fowl. See how well he uses his legs, and how erect he holds himself! He is my own child, and he is not so very ugly after all, if you look at him properly. Quack, quack! come with me now. I will take you into grand society and introduce you to the farmyard, but you must keep close to me or you may be trodden upon; and, above all, beware of the cat.\"",
    "When they reached the farmyard, there was a wretched riot going on; two families were fighting for an eel's head, which, after all, was carried off by the cat. \"See, children, that is the way of the world,\" said the mother duck, whetting her beak, for she would have liked the eel's head herself. \"Come, now, use your legs, and let me see how well you can behave. You must bow your heads prettily to that old duck yonder; she is the highest born of them all and has Spanish blood; therefore she is well off. Don't you see she has a red rag tied to her leg, which is something very grand and a great honor for a duck; it shows that every one is anxious not to lose her, and that she is to be noticed by both man and beast. Come, now, don't turn in your toes; a well-bred duckling spreads his feet wide apart, just like his father and mother, in this way; now bend your necks and say 'Quack!'\"",
    "The ducklings did as they were bade, but the other ducks stared, and said, \"Look, here comes another brood--as if there were not enough of us already! And bless me, what a queer-looking object one of them is; we don't want him here\"; and then one flew out and bit him in the neck.",
    "\"Let him alone,\" said the mother; \"he is not doing any harm.\"",
    "\"Yes, but he is so big and ugly. He's a perfect fright,\" said the spiteful duck, \"and therefore he must be turned out. A little biting will do him good.\"",
    "\"The others are very pretty children,\" said the old duck with the rag on her leg, \"all but that one. I wish his mother could smooth him up a bit; he is really ill-favored.\"",
    "\"That is impossible, your grace,\" replied the mother. \"He is not pretty, but he has a very good disposition and swims as well as the others or even better. I think he will grow up pretty, and perhaps be smaller. He has remained too long in the egg, and therefore his figure is not properly formed;\" and then she stroked his neck and smoothed the feathers, saying: \"It is a drake, and therefore not of so much consequence. I think he will grow up strong and able to take care of himself.\"",
    "\"The other ducklings are graceful enough,\" said the old duck. \"Now make yourself at home, and if you find an eel's head you can bring it to me.\"",
    "And so they made themselves comfortable; but the poor duckling who had crept out of his shell last of all and looked so ugly was bitten and pushed and made fun of, not only by the ducks but by all the poultry.",
    "\"He is too big,\" they all said; and the turkey cock, who had been born into the world with spurs and fancied himself really an emperor, puffed himself out like a vessel in full sail and flew at the duckling. He became quite red in the head with passion, so that the poor little thing did not know where to go, and was quite miserable because he was so ugly as to be laughed at by the whole farmyard.",
    "So it went on from day to day; it got worse and worse. The poor duckling was driven about by every one; even his brothers and sisters were unkind to him and would say, \"Ah, you ugly creature, I wish the cat would get you\" and his mother had been heard to say she wished he had never been born. The ducks pecked him, the chickens beat him, and the girl who fed the poultry pushed him with her feet. So at last he ran away, frightening the little birds in the hedge as he flew over the palings. \"They are afraid because I am so ugly,\" he said. So he flew still farther, until he came out on a large moor inhabited by wild ducks. Here he remained the whole night, feeling very sorrowful."
   ]
  },
  {
   "title": "Out in the World",
   "titleZh": "離家流浪",
   "paragraphs": [
    "In the morning, when the wild ducks rose in the air, they stared at their new comrade. \"What sort of a duck are you?\" they all said, coming round him.",
    "He bowed to them and was as polite as he could be, but he did not reply to their question. \"You are exceedingly ugly,\" said the wild ducks; \"but that will not matter if you do not want to marry one of our family.\"",
    "Poor thing! he had no thoughts of marriage; all he wanted was permission to lie among the rushes and drink some of the water on the moor. After he had been on the moor two days, there came two wild geese, or rather goslings, for they had not been out of the egg long, which accounts for their impertinence. \"Listen, friend,\" said one of them to the duckling; \"you are so ugly that we like you very well. Will you go with us and become a bird of passage? Not far from here is another moor, in which there are some wild geese, all of them unmarried. It is a chance for you to get a wife. You may make your fortune, ugly as you are.\"",
    "\"Bang, bang,\" sounded in the air, and the two wild geese fell dead among the rushes, and the water was tinged with blood. \"Bang, bang,\" echoed far and wide in the distance, and whole flocks of wild geese rose up from the rushes.",
    "The sound continued from every direction, for the sportsmen surrounded the moor, and some were even seated on branches of trees, overlooking the rushes. The blue smoke from the guns rose like clouds over the dark trees, and as it floated away across the water, a number of sporting dogs bounded in among the rushes, which bent beneath them wherever they went. How they terrified the poor duckling! He turned away his head to hide it under his wing, and at the same moment a large, terrible dog passed quite near him. His jaws were open, his tongue hung from his mouth, and his eyes glared fearfully. He thrust his nose close to the duckling, showing his sharp teeth, and then \"splash, splash,\" he went into the water, without touching him.",
    "\"Oh,\" sighed the duckling, \"how thankful I am for being so ugly; even a dog will not bite me.\"",
    "And so he lay quite still, while the shot rattled through the rushes, and gun after gun was fired over him. It was late in the day before all became quiet, but even then the poor young thing did not dare to move. He waited quietly for several hours and then, after looking carefully around him, hastened away from the moor as fast as he could. He ran over field and meadow till a storm arose, and he could hardly struggle against it.",
    "Towards evening he reached a poor little cottage that seemed ready to fall, and only seemed to remain standing because it could not decide on which side to fall first. The storm continued so violent that the duckling could go no farther. He sat down by the cottage, and then he noticed that the door was not quite closed, in consequence of one of the hinges having given way. There was, therefore, a narrow opening near the bottom large enough for him to slip through, which he did very quietly, and got a shelter for the night. Here, in this cottage, lived a woman, a cat, and a hen. The cat, whom his mistress called \"My little son,\" was a great favorite; he could raise his back, and purr, and could even throw out sparks from his fur if it were stroked the wrong way. The hen had very short legs, so she was called \"Chickie Short-legs.\" She laid good eggs, and her mistress loved her as if she had been her own child. In the morning the strange visitor was discovered; the cat began to purr and the hen to cluck.",
    "\"What is that noise about?\" said the old woman, looking around the room. But her sight was not very good; therefore when she saw the duckling she thought it must be a fat duck that had strayed from home. \"Oh, what a prize!\" she exclaimed. \"I hope it is not a drake, for then I shall have some ducks' eggs. I must wait and see.\"",
    "So the duckling was allowed to remain on trial for three weeks; but there were no eggs.",
    "Now the cat was the master of the house, and the hen was the mistress; and they always said, \"We and the world,\" for they believed themselves to be half the world, and by far the better half, too. The duckling thought that others might hold a different opinion on the subject, but the hen would not listen to such doubts.",
    "\"Can you lay eggs?\" she asked. \"No.\" \"Then have the goodness to cease talking.\" \"Can you raise your back, or purr, or throw out sparks?\" said the cat. \"No.\" \"Then you have no right to express an opinion when sensible people are speaking.\" So the duckling sat in a corner, feeling very low-spirited; but when the sunshine and the fresh air came into the room through the open door, he began to feel such a great longing for a swim that he could not help speaking of it.",
    "\"What an absurd idea!\" said the hen. \"You have nothing else to do; therefore you have foolish fancies. If you could purr or lay eggs, they would pass away.\"",
    "\"But it is so delightful to swim about on the water,\" said the duckling, \"and so refreshing to feel it close over your head while you dive down to the bottom.\"",
    "\"Delightful, indeed! it must be a queer sort of pleasure,\" said the hen. \"Why, you must be crazy! Ask the cat--he is the cleverest animal I know; ask him how he would like to swim about on the water, or to dive under it, for I will not speak of my own opinion. Ask our mistress, the old woman; there is no one in the world more clever than she is. Do you think she would relish swimming and letting the water close over her head?\"",
    "\"I see you don't understand me,\" said the duckling.",
    "\"We don't understand you? Who can understand you, I wonder? Do you consider yourself more clever than the cat or the old woman?--I will say nothing of myself. Don't imagine such nonsense, child, and thank your good fortune that you have been so well received here. Are you not in a warm room and in society from which you may learn something? But you are a chatterer, and your company is not very agreeable. Believe me, I speak only for your good. I may tell you unpleasant truths, but that is a proof of my friendship. I advise you, therefore, to lay eggs and learn to purr as quickly as possible.\"",
    "\"I believe I must go out into the world again,\" said the duckling.",
    "\"Yes, do,\" said the hen. So the duckling left the cottage and soon found water on which it could swim and dive, but he was avoided by all other animals because of his ugly appearance."
   ]
  },
  {
   "title": "A Cold Winter",
   "titleZh": "寒冷的冬天",
   "paragraphs": [
    "Autumn came, and the leaves in the forest turned to orange and gold; then, as winter approached, the wind caught them as they fell and whirled them into the cold air. The clouds, heavy with hail and snowflakes, hung low in the sky, and the raven stood among the reeds, crying, \"Croak, croak.\" It made one shiver with cold to look at him. All this was very sad for the poor little duckling.",
    "One evening, just as the sun was setting amid radiant clouds, there came a large flock of beautiful birds out of the bushes. The duckling had never seen any like them before. They were swans; and they curved their graceful necks, while their soft plumage shone with dazzling whiteness. They uttered a singular cry as they spread their glorious wings and flew away from those cold regions to warmer countries across the sea. They mounted higher and higher in the air, and the ugly little duckling had a strange sensation as he watched them. He whirled himself in the water like a wheel, stretched out his neck towards them, and uttered a cry so strange that it frightened even himself. Could he ever forget those beautiful, happy birds! And when at last they were out of his sight, he dived under the water and rose again almost beside himself with excitement. He knew not the names of these birds nor where they had flown, but he felt towards them as he had never felt towards any other bird in the world.",
    "He was not envious of these beautiful creatures; it never occurred to him to wish to be as lovely as they. Poor ugly creature, how gladly he would have lived even with the ducks, had they only treated him kindly and given him encouragement.",
    "The winter grew colder and colder; he was obliged to swim about on the water to keep it from freezing, but every night the space on which he swam became smaller and smaller. At length it froze so hard that the ice in the water crackled as he moved, and the duckling had to paddle with his legs as well as he could, to keep the space from closing up. He became exhausted at last and lay still and helpless, frozen fast in the ice.",
    "Early in the morning a peasant who was passing by saw what had happened. He broke the ice in pieces with his wooden shoe and carried the duckling home to his wife. The warmth revived the poor little creature; but when the children wanted to play with him, the duckling thought they would do him some harm, so he started up in terror, fluttered into the milk pan, and splashed the milk about the room. Then the woman clapped her hands, which frightened him still more. He flew first into the butter cask, then into the meal tub and out again. What a condition he was in! The woman screamed and struck at him with the tongs; the children laughed and screamed and tumbled over each other in their efforts to catch him, but luckily he escaped. The door stood open; the poor creature could just manage to slip out among the bushes and lie down quite exhausted in the newly fallen snow.",
    "It would be very sad were I to relate all the misery and privations which the poor little duckling endured during the hard winter; but when it had passed he found himself lying one morning in a moor, amongst the rushes. He felt the warm sun shining and heard the lark singing and saw that all around was beautiful spring."
   ]
  },
  {
   "title": "The Swans",
   "titleZh": "天鵝",
   "paragraphs": [
    "Then the young bird felt that his wings were strong, as he flapped them against his sides and rose high into the air. They bore him onwards until, before he well knew how it had happened, he found himself in a large garden. The apple trees were in full blossom, and the fragrant elders bent their long green branches down to the stream, which wound round a smooth lawn. Everything looked beautiful in the freshness of early spring. From a thicket close by came three beautiful white swans, rustling their feathers and swimming lightly over the smooth water. The duckling saw these lovely birds and felt more strangely unhappy than ever.",
    "\"I will fly to these royal birds,\" he exclaimed, \"and they will kill me because, ugly as I am, I dare to approach them. But it does not matter; better be killed by them than pecked by the ducks, beaten by the hens, pushed about by the maiden who feeds the poultry, or starved with hunger in the winter.\"",
    "Then he flew to the water and swam towards the beautiful swans. The moment they espied the stranger they rushed to meet him with outstretched wings.",
    "\"Kill me,\" said the poor bird and he bent his head down to the surface of the water and awaited death.",
    "But what did he see in the clear stream below? His own image--no longer a dark-gray bird, ugly and disagreeable to look at, but a graceful and beautiful swan.",
    "To be born in a duck's nest in a farmyard is of no consequence to a bird if it is hatched from a swan's egg. He now felt glad at having suffered sorrow and trouble, because it enabled him to enjoy so much better all the pleasure and happiness around him; for the great swans swam round the newcomer and stroked his neck with their beaks, as a welcome.",
    "Into the garden presently came some little children and threw bread and cake into the water.",
    "\"See,\" cried the youngest, \"there is a new one;\" and the rest were delighted, and ran to their father and mother, dancing and clapping their hands and shouting joyously, \"There is another swan come; a new one has arrived.\"",
    "Then they threw more bread and cake into the water and said, \"The new one is the most beautiful of all, he is so young and pretty.\" And the old swans bowed their heads before him.",
    "Then he felt quite ashamed and hid his head under his wing, for he did not know what to do, he was so happy--yet he was not at all proud. He had been persecuted and despised for his ugliness, and now he heard them say he was the most beautiful of all the birds. Even the elder tree bent down its boughs into the water before him, and the sun shone warm and bright. Then he rustled his feathers, curved his slender neck, and cried joyfully, from the depths of his heart, \"I never dreamed of such happiness as this while I was the despised ugly duckling.\""
   ]
  }
 ]
},
{
 "id": "emperor",
 "title": "The Emperor's New Clothes",
 "titleZh": "國王的新衣",
 "author": "Hans Christian Andersen",
 "level": "B1",
 "source": "https://www.gutenberg.org/ebooks/17860",
 "cover": {
  "cloth": "#5b4a7a",
  "cloth2": "#45375e",
  "ink": "#ecd9a6",
  "motif": "crown"
 },
 "image": "images/emperor.jpg",
 "imageCredit": "插圖：Edmund Dulac，《Stories from Hans Andersen》，1911，Project Gutenberg",
 "imageSource": "https://www.gutenberg.org/cache/epub/17860/images/plate23.jpg",
 "levels": [
  {
   "title": "The Two Weavers",
   "titleZh": "兩個織布匠",
   "paragraphs": [
    "Many years ago there was an Emperor, who was so excessively fond of new clothes that he spent all his money on them. He cared nothing about his soldiers, nor for the theatre, nor for driving in the woods except for the sake of showing off his new clothes. He had a costume for every hour in the day, and instead of saying, as one does about any other king or emperor, 'He is in his council chamber,' here one always said, 'The Emperor is in his dressing-room.'",
    "Life was very gay in the great town where he lived; hosts of strangers came to visit it every day, and among them one day two swindlers. They gave themselves out as weavers, and said that they knew how to weave the most beautiful stuffs imaginable. Not only were the colours and patterns unusually fine, but the clothes that were made of the stuffs had the peculiar quality of becoming invisible to every person who was not fit for the office he held, or if he was impossibly dull.",
    "'Those must be splendid clothes,' thought the Emperor. 'By wearing them I should be able to discover which men in my kingdom are unfitted for their posts. I shall distinguish the wise men from the fools. Yes, I certainly must order some of that stuff to be woven for me.'",
    "He paid the two swindlers a lot of money in advance so that they might begin their work at once.",
    "They did put up two looms and pretended to weave, but they had nothing whatever upon their shuttles. At the outset they asked for a quantity of the finest silk and the purest gold thread, all of which they put into their own bags, while they worked away at the empty looms far into the night.",
    "'I should like to know how those weavers are getting on with the stuff,' thought the Emperor; but he felt a little queer when he reflected that any one who was stupid or unfit for his post would not be able to see it. He certainly thought that he need have no fears for himself, but still he thought he would send somebody else first to see how it was getting on. Everybody in the town knew what wonderful power the stuff possessed, and every one was anxious to see how stupid his neighbour was.",
    "'I will send my faithful old minister to the weavers,' thought the Emperor. 'He will be best able to see how the stuff looks, for he is a clever man, and no one fulfils his duties better than he does!'"
   ]
  },
  {
   "title": "The Old Minister",
   "titleZh": "老大臣",
   "paragraphs": [
    "So the good old minister went into the room where the two swindlers sat working at the empty loom.",
    "'Heaven preserve us!' thought the old minister, opening his eyes very wide. 'Why, I can't see a thing!' But he took care not to say so.",
    "Both the swindlers begged him to be good enough to step a little nearer, and asked if he did not think it a good pattern and beautiful colouring. They pointed to the empty loom, and the poor old minister stared as hard as he could, but he could not see anything, for of course there was nothing to see.",
    "'Good heavens!' thought he, 'is it possible that I am a fool. I have never thought so, and nobody must know it. Am I not fit for my post? It will never do to say that I cannot see the stuffs.'",
    "'Well, sir, you don't say anything about the stuff,' said the one who was pretending to weave.",
    "'Oh, it is beautiful! quite charming!' said the old minister, looking through his spectacles; 'this pattern and these colours! I will certainly tell the Emperor that the stuff pleases me very much.'",
    "'We are delighted to hear you say so,' said the swindlers, and then they named all the colours and described the peculiar pattern. The old minister paid great attention to what they said, so as to be able to repeat it when he got home to the Emperor.",
    "Then the swindlers went on to demand more money, more silk, and more gold, to be able to proceed with the weaving; but they put it all into their own pockets--not a single strand was ever put into the loom, but they went on as before weaving at the empty loom."
   ]
  },
  {
   "title": "The Emperor Sees Nothing",
   "titleZh": "皇帝什麼也沒看見",
   "paragraphs": [
    "The Emperor soon sent another faithful official to see how the stuff was getting on, and if it would soon be ready. The same thing happened to him as to the minister; he looked and looked, but as there was only the empty loom, he could see nothing at all.",
    "'Is not this a beautiful piece of stuff?' said both the swindlers, showing and explaining the beautiful pattern and colours which were not there to be seen.",
    "'I know I am not a fool!' thought the man, 'so it must be that I am unfit for my good post! It is very strange, though! However, one must not let it appear!' So he praised the stuff he did not see, and assured them of his delight in the beautiful colours and the originality of the design. 'It is absolutely charming!' he said to the Emperor. Everybody in the town was talking about this splendid stuff.",
    "Now the Emperor thought he would like to see it while it was still on the loom. So, accompanied by a number of selected courtiers, among whom were the two faithful officials who had already seen the imaginary stuff, he went to visit the crafty impostors, who were working away as hard as ever they could at the empty loom.",
    "'It is magnificent!' said both the honest officials. 'Only see, your Majesty, what a design! What colours!' And they pointed to the empty loom, for they thought no doubt the others could see the stuff.",
    "'What!' thought the Emperor; 'I see nothing at all! This is terrible! Am I a fool? Am I not fit to be Emperor? Why, nothing worse could happen to me!'",
    "'Oh, it is beautiful!' said the Emperor. 'It has my highest approval!' and he nodded his satisfaction as he gazed at the empty loom. Nothing would induce him to say that he could not see anything.",
    "The whole suite gazed and gazed, but saw nothing more than all the others. However, they all exclaimed with his Majesty, 'It is very beautiful!' and they advised him to wear a suit made of this wonderful cloth on the occasion of a great procession which was just about to take place. 'It is magnificent! gorgeous! excellent!' went from mouth to mouth; they were all equally delighted with it. The Emperor gave each of the rogues an order of knighthood to be worn in their buttonholes and the title of 'Gentlemen weavers.'"
   ]
  },
  {
   "title": "Dressing the Emperor",
   "titleZh": "替皇帝穿新衣",
   "paragraphs": [
    "The swindlers sat up the whole night, before the day on which the procession was to take place, burning sixteen candles; so that people might see how anxious they were to get the Emperor's new clothes ready. They pretended to take the stuff off the loom. They cut it out in the air with a huge pair of scissors, and they stitched away with needles without any thread in them. At last they said: 'Now the Emperor's new clothes are ready!'",
    "The Emperor, with his grandest courtiers, went to them himself, and both the swindlers raised one arm in the air, as if they were holding something, and said: 'See, these are the trousers, this is the coat, here is the mantle!' and so on. 'It is as light as a spider's web. One might think one had nothing on, but that is the very beauty of it!'",
    "'Yes!' said all the courtiers, but they could not see anything, for there was nothing to see.",
    "'Will your imperial majesty be graciously pleased to take off your clothes,' said, the impostors, 'so that we may put on the new ones, along here before the great mirror?'",
    "The Emperor took off all his clothes, and the impostors pretended to give him one article of dress after the other of the new ones which they had pretended to make. They pretended to fasten something round his waist and to tie on something; this was the train, and the Emperor turned round and round in front of the mirror.",
    "'How well his majesty looks in the new clothes! How becoming they are!' cried all the people round. 'What a design, and what colours! They are most gorgeous robes!'"
   ]
  },
  {
   "title": "The Procession",
   "titleZh": "遊行",
   "paragraphs": [
    "'The canopy is waiting outside which is to be carried over your majesty in the procession,' said the master of the ceremonies.",
    "'Well, I am quite ready,' said the Emperor. 'Don't the clothes fit well?' and then he turned round again in front of the mirror, so that he should seem to be looking at his grand things.",
    "The chamberlains who were to carry the train stooped and pretended to lift it from the ground with both hands, and they walked along with their hands in the air. They dared not let it appear that they could not see anything.",
    "Then the Emperor walked along in the procession under the gorgeous canopy, and everybody in the streets and at the windows exclaimed, 'How beautiful the Emperor's new clothes are! What a splendid train! And they fit to perfection!' Nobody would let it appear that he could see nothing, for then he would not be fit for his post, or else he was a fool.",
    "None of the Emperor's clothes had been so successful before.",
    "'But he has got nothing on,' said a little child.",
    "'Oh, listen to the innocent,' said its father; and one person whispered to the other what the child had said. 'He has nothing on; a child says he has nothing on!'",
    "'But he has nothing on!' at last cried all the people.",
    "The Emperor writhed, for he knew it was true, but he thought 'the procession must go on now,' so held himself stiffer than ever, and the chamberlains held up the invisible train."
   ]
  }
 ]
},
{
 "id": "red",
 "title": "The Red-Headed League",
 "titleZh": "紅髮會",
 "author": "Arthur Conan Doyle",
 "level": "B2",
 "source": "https://www.gutenberg.org/ebooks/1661",
 "cover": {
  "cloth": "#2d3340",
  "cloth2": "#1f242e",
  "ink": "#d9b36c",
  "motif": "magnifier"
 },
 "image": "images/red.jpg",
 "imageCredit": "插圖：Sidney Paget〈It's no use, John Clay〉，The Strand Magazine，1891，Old Book Illustrations",
 "imageSource": "https://www.oldbookillustrations.com/illustrations/no-use/",
 "levels": [
  {
   "title": "Mr. Jabez Wilson",
   "titleZh": "威爾森先生",
   "paragraphs": [
    "I had called upon my friend, Mr. Sherlock Holmes, one day in the autumn of last year and found him in deep conversation with a very stout, florid-faced, elderly gentleman with fiery red hair. With an apology for my intrusion, I was about to withdraw when Holmes pulled me abruptly into the room and closed the door behind me.",
    "“You could not possibly have come at a better time, my dear Watson,” he said cordially.",
    "“I was afraid that you were engaged.”",
    "“So I am. Very much so.”",
    "“Then I can wait in the next room.”",
    "“Not at all. This gentleman, Mr. Wilson, has been my partner and helper in many of my most successful cases, and I have no doubt that he will be of the utmost use to me in yours also.”",
    "The stout gentleman half rose from his chair and gave a bob of greeting, with a quick little questioning glance from his small fat-encircled eyes.",
    "“Try the settee,” said Holmes, relapsing into his armchair and putting his fingertips together, as was his custom when in judicial moods. “I know, my dear Watson, that you share my love of all that is bizarre and outside the conventions and humdrum routine of everyday life. You have shown your relish for it by the enthusiasm which has prompted you to chronicle, and, if you will excuse my saying so, somewhat to embellish so many of my own little adventures.”",
    "“Your cases have indeed been of the greatest interest to me,” I observed.",
    "“You will remember that I remarked the other day, just before we went into the very simple problem presented by Miss Mary Sutherland, that for strange effects and extraordinary combinations we must go to life itself, which is always far more daring than any effort of the imagination.”",
    "“A proposition which I took the liberty of doubting.”",
    "“You did, Doctor, but none the less you must come round to my view, for otherwise I shall keep on piling fact upon fact on you until your reason breaks down under them and acknowledges me to be right. Now, Mr. Jabez Wilson here has been good enough to call upon me this morning, and to begin a narrative which promises to be one of the most singular which I have listened to for some time. You have heard me remark that the strangest and most unique things are very often connected not with the larger but with the smaller crimes, and occasionally, indeed, where there is room for doubt whether any positive crime has been committed. As far as I have heard, it is impossible for me to say whether the present case is an instance of crime or not, but the course of events is certainly among the most singular that I have ever listened to. Perhaps, Mr. Wilson, you would have the great kindness to recommence your narrative. I ask you not merely because my friend Dr. Watson has not heard the opening part but also because the peculiar nature of the story makes me anxious to have every possible detail from your lips. As a rule, when I have heard some slight indication of the course of events, I am able to guide myself by the thousands of other similar cases which occur to my memory. In the present instance I am forced to admit that the facts are, to the best of my belief, unique.”",
    "The portly client puffed out his chest with an appearance of some little pride and pulled a dirty and wrinkled newspaper from the inside pocket of his greatcoat. As he glanced down the advertisement column, with his head thrust forward and the paper flattened out upon his knee, I took a good look at the man and endeavoured, after the fashion of my companion, to read the indications which might be presented by his dress or appearance.",
    "I did not gain very much, however, by my inspection. Our visitor bore every mark of being an average commonplace British tradesman, obese, pompous, and slow. He wore rather baggy grey shepherd’s check trousers, a not over-clean black frock-coat, unbuttoned in the front, and a drab waistcoat with a heavy brassy Albert chain, and a square pierced bit of metal dangling down as an ornament. A frayed top-hat and a faded brown overcoat with a wrinkled velvet collar lay upon a chair beside him. Altogether, look as I would, there was nothing remarkable about the man save his blazing red head, and the expression of extreme chagrin and discontent upon his features.",
    "Sherlock Holmes’ quick eye took in my occupation, and he shook his head with a smile as he noticed my questioning glances. “Beyond the obvious facts that he has at some time done manual labour, that he takes snuff, that he is a Freemason, that he has been in China, and that he has done a considerable amount of writing lately, I can deduce nothing else.”",
    "Mr. Jabez Wilson started up in his chair, with his forefinger upon the paper, but his eyes upon my companion.",
    "“How, in the name of good-fortune, did you know all that, Mr. Holmes?” he asked. “How did you know, for example, that I did manual labour. It’s as true as gospel, for I began as a ship’s carpenter.”",
    "“Your hands, my dear sir. Your right hand is quite a size larger than your left. You have worked with it, and the muscles are more developed.”",
    "“Well, the snuff, then, and the Freemasonry?”",
    "“I won’t insult your intelligence by telling you how I read that, especially as, rather against the strict rules of your order, you use an arc-and-compass breastpin.”",
    "“Ah, of course, I forgot that. But the writing?”",
    "“What else can be indicated by that right cuff so very shiny for five inches, and the left one with the smooth patch near the elbow where you rest it upon the desk?”",
    "“Well, but China?”",
    "“The fish that you have tattooed immediately above your right wrist could only have been done in China. I have made a small study of tattoo marks and have even contributed to the literature of the subject. That trick of staining the fishes’ scales of a delicate pink is quite peculiar to China. When, in addition, I see a Chinese coin hanging from your watch-chain, the matter becomes even more simple.”",
    "Mr. Jabez Wilson laughed heavily. “Well, I never!” said he. “I thought at first that you had done something clever, but I see that there was nothing in it after all.”",
    "“I begin to think, Watson,” said Holmes, “that I make a mistake in explaining. ‘Omne ignotum pro magnifico,’ you know, and my poor little reputation, such as it is, will suffer shipwreck if I am so candid. Can you not find the advertisement, Mr. Wilson?”",
    "“Yes, I have got it now,” he answered with his thick red finger planted halfway down the column. “Here it is. This is what began it all. You just read it for yourself, sir.”"
   ]
  },
  {
   "title": "The Red-Headed League",
   "titleZh": "紅髮會",
   "paragraphs": [
    "I took the paper from him and read as follows:",
    "“TO THE RED-HEADED LEAGUE: On account of the bequest of the late Ezekiah Hopkins, of Lebanon, Pennsylvania, U.S.A., there is now another vacancy open which entitles a member of the League to a salary of £ 4 a week for purely nominal services. All red-headed men who are sound in body and mind and above the age of twenty-one years, are eligible. Apply in person on Monday, at eleven o’clock, to Duncan Ross, at the offices of the League, 7 Pope’s Court, Fleet Street.”",
    "“What on earth does this mean?” I ejaculated after I had twice read over the extraordinary announcement.",
    "Holmes chuckled and wriggled in his chair, as was his habit when in high spirits. “It is a little off the beaten track, isn’t it?” said he. “And now, Mr. Wilson, off you go at scratch and tell us all about yourself, your household, and the effect which this advertisement had upon your fortunes. You will first make a note, Doctor, of the paper and the date.”",
    "“It is The Morning Chronicle of April 27, 1890. Just two months ago.”",
    "“Very good. Now, Mr. Wilson?”",
    "“Well, it is just as I have been telling you, Mr. Sherlock Holmes,” said Jabez Wilson, mopping his forehead; “I have a small pawnbroker’s business at Coburg Square, near the City. It’s not a very large affair, and of late years it has not done more than just give me a living. I used to be able to keep two assistants, but now I only keep one; and I would have a job to pay him but that he is willing to come for half wages so as to learn the business.”",
    "“What is the name of this obliging youth?” asked Sherlock Holmes.",
    "“His name is Vincent Spaulding, and he’s not such a youth, either. It’s hard to say his age. I should not wish a smarter assistant, Mr. Holmes; and I know very well that he could better himself and earn twice what I am able to give him. But, after all, if he is satisfied, why should I put ideas in his head?”",
    "“Why, indeed? You seem most fortunate in having an employé who comes under the full market price. It is not a common experience among employers in this age. I don’t know that your assistant is not as remarkable as your advertisement.”",
    "“Oh, he has his faults, too,” said Mr. Wilson. “Never was such a fellow for photography. Snapping away with a camera when he ought to be improving his mind, and then diving down into the cellar like a rabbit into its hole to develop his pictures. That is his main fault, but on the whole he’s a good worker. There’s no vice in him.”",
    "“He is still with you, I presume?”",
    "“Yes, sir. He and a girl of fourteen, who does a bit of simple cooking and keeps the place clean—that’s all I have in the house, for I am a widower and never had any family. We live very quietly, sir, the three of us; and we keep a roof over our heads and pay our debts, if we do nothing more.",
    "“The first thing that put us out was that advertisement. Spaulding, he came down into the office just this day eight weeks, with this very paper in his hand, and he says:",
    "“‘I wish to the Lord, Mr. Wilson, that I was a red-headed man.’",
    "“‘Why that?’ I asks.",
    "“‘Why,’ says he, ‘here’s another vacancy on the League of the Red-headed Men. It’s worth quite a little fortune to any man who gets it, and I understand that there are more vacancies than there are men, so that the trustees are at their wits’ end what to do with the money. If my hair would only change colour, here’s a nice little crib all ready for me to step into.’",
    "“‘Why, what is it, then?’ I asked. You see, Mr. Holmes, I am a very stay-at-home man, and as my business came to me instead of my having to go to it, I was often weeks on end without putting my foot over the door-mat. In that way I didn’t know much of what was going on outside, and I was always glad of a bit of news.",
    "“‘Have you never heard of the League of the Red-headed Men?’ he asked with his eyes open.",
    "“‘Never.’",
    "“‘Why, I wonder at that, for you are eligible yourself for one of the vacancies.’",
    "“‘And what are they worth?’ I asked.",
    "“‘Oh, merely a couple of hundred a year, but the work is slight, and it need not interfere very much with one’s other occupations.’",
    "“Well, you can easily think that that made me prick up my ears, for the business has not been over good for some years, and an extra couple of hundred would have been very handy.",
    "“‘Tell me all about it,’ said I.",
    "“‘Well,’ said he, showing me the advertisement, ‘you can see for yourself that the League has a vacancy, and there is the address where you should apply for particulars. As far as I can make out, the League was founded by an American millionaire, Ezekiah Hopkins, who was very peculiar in his ways. He was himself red-headed, and he had a great sympathy for all red-headed men; so, when he died, it was found that he had left his enormous fortune in the hands of trustees, with instructions to apply the interest to the providing of easy berths to men whose hair is of that colour. From all I hear it is splendid pay and very little to do.’",
    "“‘But,’ said I, ‘there would be millions of red-headed men who would apply.’",
    "“‘Not so many as you might think,’ he answered. ‘You see it is really confined to Londoners, and to grown men. This American had started from London when he was young, and he wanted to do the old town a good turn. Then, again, I have heard it is no use your applying if your hair is light red, or dark red, or anything but real bright, blazing, fiery red. Now, if you cared to apply, Mr. Wilson, you would just walk in; but perhaps it would hardly be worth your while to put yourself out of the way for the sake of a few hundred pounds.’",
    "“Now, it is a fact, gentlemen, as you may see for yourselves, that my hair is of a very full and rich tint, so that it seemed to me that if there was to be any competition in the matter I stood as good a chance as any man that I had ever met. Vincent Spaulding seemed to know so much about it that I thought he might prove useful, so I just ordered him to put up the shutters for the day and to come right away with me. He was very willing to have a holiday, so we shut the business up and started off for the address that was given us in the advertisement.",
    "“I never hope to see such a sight as that again, Mr. Holmes. From north, south, east, and west every man who had a shade of red in his hair had tramped into the city to answer the advertisement. Fleet Street was choked with red-headed folk, and Pope’s Court looked like a coster’s orange barrow. I should not have thought there were so many in the whole country as were brought together by that single advertisement. Every shade of colour they were—straw, lemon, orange, brick, Irish-setter, liver, clay; but, as Spaulding said, there were not many who had the real vivid flame-coloured tint. When I saw how many were waiting, I would have given it up in despair; but Spaulding would not hear of it. How he did it I could not imagine, but he pushed and pulled and butted until he got me through the crowd, and right up to the steps which led to the office. There was a double stream upon the stair, some going up in hope, and some coming back dejected; but we wedged in as well as we could and soon found ourselves in the office.”",
    "“Your experience has been a most entertaining one,” remarked Holmes as his client paused and refreshed his memory with a huge pinch of snuff. “Pray continue your very interesting statement.”",
    "“There was nothing in the office but a couple of wooden chairs and a deal table, behind which sat a small man with a head that was even redder than mine. He said a few words to each candidate as he came up, and then he always managed to find some fault in them which would disqualify them. Getting a vacancy did not seem to be such a very easy matter, after all. However, when our turn came the little man was much more favourable to me than to any of the others, and he closed the door as we entered, so that he might have a private word with us.",
    "“‘This is Mr. Jabez Wilson,’ said my assistant, ‘and he is willing to fill a vacancy in the League.’",
    "“‘And he is admirably suited for it,’ the other answered. ‘He has every requirement. I cannot recall when I have seen anything so fine.’ He took a step backward, cocked his head on one side, and gazed at my hair until I felt quite bashful. Then suddenly he plunged forward, wrung my hand, and congratulated me warmly on my success.",
    "“‘It would be injustice to hesitate,’ said he. ‘You will, however, I am sure, excuse me for taking an obvious precaution.’ With that he seized my hair in both his hands, and tugged until I yelled with the pain. ‘There is water in your eyes,’ said he as he released me. ‘I perceive that all is as it should be. But we have to be careful, for we have twice been deceived by wigs and once by paint. I could tell you tales of cobbler’s wax which would disgust you with human nature.’ He stepped over to the window and shouted through it at the top of his voice that the vacancy was filled. A groan of disappointment came up from below, and the folk all trooped away in different directions until there was not a red-head to be seen except my own and that of the manager.",
    "“‘My name,’ said he, ‘is Mr. Duncan Ross, and I am myself one of the pensioners upon the fund left by our noble benefactor. Are you a married man, Mr. Wilson? Have you a family?’",
    "“I answered that I had not.",
    "“His face fell immediately.",
    "“‘Dear me!’ he said gravely, ‘that is very serious indeed! I am sorry to hear you say that. The fund was, of course, for the propagation and spread of the red-heads as well as for their maintenance. It is exceedingly unfortunate that you should be a bachelor.’",
    "“My face lengthened at this, Mr. Holmes, for I thought that I was not to have the vacancy after all; but after thinking it over for a few minutes he said that it would be all right.",
    "“‘In the case of another,’ said he, ‘the objection might be fatal, but we must stretch a point in favour of a man with such a head of hair as yours. When shall you be able to enter upon your new duties?’",
    "“‘Well, it is a little awkward, for I have a business already,’ said I.",
    "“‘Oh, never mind about that, Mr. Wilson!’ said Vincent Spaulding. ‘I should be able to look after that for you.’",
    "“‘What would be the hours?’ I asked.",
    "“‘Ten to two.’",
    "“Now a pawnbroker’s business is mostly done of an evening, Mr. Holmes, especially Thursday and Friday evening, which is just before pay-day; so it would suit me very well to earn a little in the mornings. Besides, I knew that my assistant was a good man, and that he would see to anything that turned up.",
    "“‘That would suit me very well,’ said I. ‘And the pay?’",
    "“‘Is £ 4 a week.’",
    "“‘And the work?’",
    "“‘Is purely nominal.’",
    "“‘What do you call purely nominal?’",
    "“‘Well, you have to be in the office, or at least in the building, the whole time. If you leave, you forfeit your whole position forever. The will is very clear upon that point. You don’t comply with the conditions if you budge from the office during that time.’",
    "“‘It’s only four hours a day, and I should not think of leaving,’ said I.",
    "“‘No excuse will avail,’ said Mr. Duncan Ross; ‘neither sickness nor business nor anything else. There you must stay, or you lose your billet.’",
    "“‘And the work?’",
    "“‘Is to copy out the Encyclopædia Britannica. There is the first volume of it in that press. You must find your own ink, pens, and blotting-paper, but we provide this table and chair. Will you be ready to-morrow?’",
    "“‘Certainly,’ I answered.",
    "“‘Then, good-bye, Mr. Jabez Wilson, and let me congratulate you once more on the important position which you have been fortunate enough to gain.’ He bowed me out of the room and I went home with my assistant, hardly knowing what to say or do, I was so pleased at my own good fortune."
   ]
  },
  {
   "title": "The League Is Dissolved",
   "titleZh": "紅髮會解散了",
   "paragraphs": [
    "“Well, I thought over the matter all day, and by evening I was in low spirits again; for I had quite persuaded myself that the whole affair must be some great hoax or fraud, though what its object might be I could not imagine. It seemed altogether past belief that anyone could make such a will, or that they would pay such a sum for doing anything so simple as copying out the Encyclopædia Britannica. Vincent Spaulding did what he could to cheer me up, but by bedtime I had reasoned myself out of the whole thing. However, in the morning I determined to have a look at it anyhow, so I bought a penny bottle of ink, and with a quill-pen, and seven sheets of foolscap paper, I started off for Pope’s Court.",
    "“Well, to my surprise and delight, everything was as right as possible. The table was set out ready for me, and Mr. Duncan Ross was there to see that I got fairly to work. He started me off upon the letter A, and then he left me; but he would drop in from time to time to see that all was right with me. At two o’clock he bade me good-day, complimented me upon the amount that I had written, and locked the door of the office after me.",
    "“This went on day after day, Mr. Holmes, and on Saturday the manager came in and planked down four golden sovereigns for my week’s work. It was the same next week, and the same the week after. Every morning I was there at ten, and every afternoon I left at two. By degrees Mr. Duncan Ross took to coming in only once of a morning, and then, after a time, he did not come in at all. Still, of course, I never dared to leave the room for an instant, for I was not sure when he might come, and the billet was such a good one, and suited me so well, that I would not risk the loss of it.",
    "“Eight weeks passed away like this, and I had written about Abbots and Archery and Armour and Architecture and Attica, and hoped with diligence that I might get on to the B’s before very long. It cost me something in foolscap, and I had pretty nearly filled a shelf with my writings. And then suddenly the whole business came to an end.”",
    "“To an end?”",
    "“Yes, sir. And no later than this morning. I went to my work as usual at ten o’clock, but the door was shut and locked, with a little square of cardboard hammered on to the middle of the panel with a tack. Here it is, and you can read for yourself.”",
    "He held up a piece of white cardboard about the size of a sheet of note-paper. It read in this fashion:",
    "“THE RED-HEADED LEAGUE IS DISSOLVED. October 9, 1890.”",
    "Sherlock Holmes and I surveyed this curt announcement and the rueful face behind it, until the comical side of the affair so completely overtopped every other consideration that we both burst out into a roar of laughter.",
    "“I cannot see that there is anything very funny,” cried our client, flushing up to the roots of his flaming head. “If you can do nothing better than laugh at me, I can go elsewhere.”",
    "“No, no,” cried Holmes, shoving him back into the chair from which he had half risen. “I really wouldn’t miss your case for the world. It is most refreshingly unusual. But there is, if you will excuse my saying so, something just a little funny about it. Pray what steps did you take when you found the card upon the door?”",
    "“I was staggered, sir. I did not know what to do. Then I called at the offices round, but none of them seemed to know anything about it. Finally, I went to the landlord, who is an accountant living on the ground floor, and I asked him if he could tell me what had become of the Red-headed League. He said that he had never heard of any such body. Then I asked him who Mr. Duncan Ross was. He answered that the name was new to him.",
    "“‘Well,’ said I, ‘the gentleman at No. 4.’",
    "“‘What, the red-headed man?’",
    "“‘Yes.’",
    "“‘Oh,’ said he, ‘his name was William Morris. He was a solicitor and was using my room as a temporary convenience until his new premises were ready. He moved out yesterday.’",
    "“‘Where could I find him?’",
    "“‘Oh, at his new offices. He did tell me the address. Yes, 17 King Edward Street, near St. Paul’s.’",
    "“I started off, Mr. Holmes, but when I got to that address it was a manufactory of artificial knee-caps, and no one in it had ever heard of either Mr. William Morris or Mr. Duncan Ross.”",
    "“And what did you do then?” asked Holmes.",
    "“I went home to Saxe-Coburg Square, and I took the advice of my assistant. But he could not help me in any way. He could only say that if I waited I should hear by post. But that was not quite good enough, Mr. Holmes. I did not wish to lose such a place without a struggle, so, as I had heard that you were good enough to give advice to poor folk who were in need of it, I came right away to you.”",
    "“And you did very wisely,” said Holmes. “Your case is an exceedingly remarkable one, and I shall be happy to look into it. From what you have told me I think that it is possible that graver issues hang from it than might at first sight appear.”",
    "“Grave enough!” said Mr. Jabez Wilson. “Why, I have lost four pound a week.”",
    "“As far as you are personally concerned,” remarked Holmes, “I do not see that you have any grievance against this extraordinary league. On the contrary, you are, as I understand, richer by some £ 30, to say nothing of the minute knowledge which you have gained on every subject which comes under the letter A. You have lost nothing by them.”",
    "“No, sir. But I want to find out about them, and who they are, and what their object was in playing this prank—if it was a prank—upon me. It was a pretty expensive joke for them, for it cost them two and thirty pounds.”",
    "“We shall endeavour to clear up these points for you. And, first, one or two questions, Mr. Wilson. This assistant of yours who first called your attention to the advertisement—how long had he been with you?”",
    "“About a month then.”",
    "“How did he come?”",
    "“In answer to an advertisement.”",
    "“Was he the only applicant?”",
    "“No, I had a dozen.”",
    "“Why did you pick him?”",
    "“Because he was handy and would come cheap.”",
    "“At half wages, in fact.”",
    "“Yes.”",
    "“What is he like, this Vincent Spaulding?”",
    "“Small, stout-built, very quick in his ways, no hair on his face, though he’s not short of thirty. Has a white splash of acid upon his forehead.”",
    "Holmes sat up in his chair in considerable excitement. “I thought as much,” said he. “Have you ever observed that his ears are pierced for earrings?”",
    "“Yes, sir. He told me that a gipsy had done it for him when he was a lad.”",
    "“Hum!” said Holmes, sinking back in deep thought. “He is still with you?”",
    "“Oh, yes, sir; I have only just left him.”",
    "“And has your business been attended to in your absence?”",
    "“Nothing to complain of, sir. There’s never very much to do of a morning.”",
    "“That will do, Mr. Wilson. I shall be happy to give you an opinion upon the subject in the course of a day or two. To-day is Saturday, and I hope that by Monday we may come to a conclusion.”"
   ]
  },
  {
   "title": "Saxe-Coburg Square",
   "titleZh": "薩克斯科堡廣場",
   "paragraphs": [
    "“Well, Watson,” said Holmes when our visitor had left us, “what do you make of it all?”",
    "“I make nothing of it,” I answered frankly. “It is a most mysterious business.”",
    "“As a rule,” said Holmes, “the more bizarre a thing is the less mysterious it proves to be. It is your commonplace, featureless crimes which are really puzzling, just as a commonplace face is the most difficult to identify. But I must be prompt over this matter.”",
    "“What are you going to do, then?” I asked.",
    "“To smoke,” he answered. “It is quite a three pipe problem, and I beg that you won’t speak to me for fifty minutes.” He curled himself up in his chair, with his thin knees drawn up to his hawk-like nose, and there he sat with his eyes closed and his black clay pipe thrusting out like the bill of some strange bird. I had come to the conclusion that he had dropped asleep, and indeed was nodding myself, when he suddenly sprang out of his chair with the gesture of a man who has made up his mind and put his pipe down upon the mantelpiece.",
    "“Sarasate plays at the St. James’s Hall this afternoon,” he remarked. “What do you think, Watson? Could your patients spare you for a few hours?”",
    "“I have nothing to do to-day. My practice is never very absorbing.”",
    "“Then put on your hat and come. I am going through the City first, and we can have some lunch on the way. I observe that there is a good deal of German music on the programme, which is rather more to my taste than Italian or French. It is introspective, and I want to introspect. Come along!”",
    "We travelled by the Underground as far as Aldersgate; and a short walk took us to Saxe-Coburg Square, the scene of the singular story which we had listened to in the morning. It was a poky, little, shabby-genteel place, where four lines of dingy two-storied brick houses looked out into a small railed-in enclosure, where a lawn of weedy grass and a few clumps of faded laurel bushes made a hard fight against a smoke-laden and uncongenial atmosphere. Three gilt balls and a brown board with “JABEZ WILSON” in white letters, upon a corner house, announced the place where our red-headed client carried on his business. Sherlock Holmes stopped in front of it with his head on one side and looked it all over, with his eyes shining brightly between puckered lids. Then he walked slowly up the street, and then down again to the corner, still looking keenly at the houses. Finally he returned to the pawnbroker’s, and, having thumped vigorously upon the pavement with his stick two or three times, he went up to the door and knocked. It was instantly opened by a bright-looking, clean-shaven young fellow, who asked him to step in.",
    "“Thank you,” said Holmes, “I only wished to ask you how you would go from here to the Strand.”",
    "“Third right, fourth left,” answered the assistant promptly, closing the door.",
    "“Smart fellow, that,” observed Holmes as we walked away. “He is, in my judgment, the fourth smartest man in London, and for daring I am not sure that he has not a claim to be third. I have known something of him before.”",
    "“Evidently,” said I, “Mr. Wilson’s assistant counts for a good deal in this mystery of the Red-headed League. I am sure that you inquired your way merely in order that you might see him.”",
    "“Not him.”",
    "“What then?”",
    "“The knees of his trousers.”",
    "“And what did you see?”",
    "“What I expected to see.”",
    "“Why did you beat the pavement?”",
    "“My dear doctor, this is a time for observation, not for talk. We are spies in an enemy’s country. We know something of Saxe-Coburg Square. Let us now explore the parts which lie behind it.”",
    "The road in which we found ourselves as we turned round the corner from the retired Saxe-Coburg Square presented as great a contrast to it as the front of a picture does to the back. It was one of the main arteries which conveyed the traffic of the City to the north and west. The roadway was blocked with the immense stream of commerce flowing in a double tide inward and outward, while the footpaths were black with the hurrying swarm of pedestrians. It was difficult to realise as we looked at the line of fine shops and stately business premises that they really abutted on the other side upon the faded and stagnant square which we had just quitted.",
    "“Let me see,” said Holmes, standing at the corner and glancing along the line, “I should like just to remember the order of the houses here. It is a hobby of mine to have an exact knowledge of London. There is Mortimer’s, the tobacconist, the little newspaper shop, the Coburg branch of the City and Suburban Bank, the Vegetarian Restaurant, and McFarlane’s carriage-building depot. That carries us right on to the other block. And now, Doctor, we’ve done our work, so it’s time we had some play. A sandwich and a cup of coffee, and then off to violin-land, where all is sweetness and delicacy and harmony, and there are no red-headed clients to vex us with their conundrums.”",
    "My friend was an enthusiastic musician, being himself not only a very capable performer but a composer of no ordinary merit. All the afternoon he sat in the stalls wrapped in the most perfect happiness, gently waving his long, thin fingers in time to the music, while his gently smiling face and his languid, dreamy eyes were as unlike those of Holmes the sleuth-hound, Holmes the relentless, keen-witted, ready-handed criminal agent, as it was possible to conceive. In his singular character the dual nature alternately asserted itself, and his extreme exactness and astuteness represented, as I have often thought, the reaction against the poetic and contemplative mood which occasionally predominated in him. The swing of his nature took him from extreme languor to devouring energy; and, as I knew well, he was never so truly formidable as when, for days on end, he had been lounging in his armchair amid his improvisations and his black-letter editions. Then it was that the lust of the chase would suddenly come upon him, and that his brilliant reasoning power would rise to the level of intuition, until those who were unacquainted with his methods would look askance at him as on a man whose knowledge was not that of other mortals. When I saw him that afternoon so enwrapped in the music at St. James’s Hall I felt that an evil time might be coming upon those whom he had set himself to hunt down.",
    "“You want to go home, no doubt, Doctor,” he remarked as we emerged.",
    "“Yes, it would be as well.”",
    "“And I have some business to do which will take some hours. This business at Coburg Square is serious.”",
    "“Why serious?”",
    "“A considerable crime is in contemplation. I have every reason to believe that we shall be in time to stop it. But to-day being Saturday rather complicates matters. I shall want your help to-night.”",
    "“At what time?”",
    "“Ten will be early enough.”",
    "“I shall be at Baker Street at ten.”",
    "“Very well. And, I say, Doctor, there may be some little danger, so kindly put your army revolver in your pocket.” He waved his hand, turned on his heel, and disappeared in an instant among the crowd.",
    "I trust that I am not more dense than my neighbours, but I was always oppressed with a sense of my own stupidity in my dealings with Sherlock Holmes. Here I had heard what he had heard, I had seen what he had seen, and yet from his words it was evident that he saw clearly not only what had happened but what was about to happen, while to me the whole business was still confused and grotesque. As I drove home to my house in Kensington I thought over it all, from the extraordinary story of the red-headed copier of the Encyclopædia down to the visit to Saxe-Coburg Square, and the ominous words with which he had parted from me. What was this nocturnal expedition, and why should I go armed? Where were we going, and what were we to do? I had the hint from Holmes that this smooth-faced pawnbroker’s assistant was a formidable man—a man who might play a deep game. I tried to puzzle it out, but gave it up in despair and set the matter aside until night should bring an explanation.",
    "It was a quarter-past nine when I started from home and made my way across the Park, and so through Oxford Street to Baker Street. Two hansoms were standing at the door, and as I entered the passage I heard the sound of voices from above. On entering his room, I found Holmes in animated conversation with two men, one of whom I recognised as Peter Jones, the official police agent, while the other was a long, thin, sad-faced man, with a very shiny hat and oppressively respectable frock-coat.",
    "“Ha! Our party is complete,” said Holmes, buttoning up his pea-jacket and taking his heavy hunting crop from the rack. “Watson, I think you know Mr. Jones, of Scotland Yard? Let me introduce you to Mr. Merryweather, who is to be our companion in to-night’s adventure.”",
    "“We’re hunting in couples again, Doctor, you see,” said Jones in his consequential way. “Our friend here is a wonderful man for starting a chase. All he wants is an old dog to help him to do the running down.”",
    "“I hope a wild goose may not prove to be the end of our chase,” observed Mr. Merryweather gloomily.",
    "“You may place considerable confidence in Mr. Holmes, sir,” said the police agent loftily. “He has his own little methods, which are, if he won’t mind my saying so, just a little too theoretical and fantastic, but he has the makings of a detective in him. It is not too much to say that once or twice, as in that business of the Sholto murder and the Agra treasure, he has been more nearly correct than the official force.”",
    "“Oh, if you say so, Mr. Jones, it is all right,” said the stranger with deference. “Still, I confess that I miss my rubber. It is the first Saturday night for seven-and-twenty years that I have not had my rubber.”",
    "“I think you will find,” said Sherlock Holmes, “that you will play for a higher stake to-night than you have ever done yet, and that the play will be more exciting. For you, Mr. Merryweather, the stake will be some £ 30,000; and for you, Jones, it will be the man upon whom you wish to lay your hands.”",
    "“John Clay, the murderer, thief, smasher, and forger. He’s a young man, Mr. Merryweather, but he is at the head of his profession, and I would rather have my bracelets on him than on any criminal in London. He’s a remarkable man, is young John Clay. His grandfather was a royal duke, and he himself has been to Eton and Oxford. His brain is as cunning as his fingers, and though we meet signs of him at every turn, we never know where to find the man himself. He’ll crack a crib in Scotland one week, and be raising money to build an orphanage in Cornwall the next. I’ve been on his track for years and have never set eyes on him yet.”",
    "“I hope that I may have the pleasure of introducing you to-night. I’ve had one or two little turns also with Mr. John Clay, and I agree with you that he is at the head of his profession. It is past ten, however, and quite time that we started. If you two will take the first hansom, Watson and I will follow in the second.”"
   ]
  },
  {
   "title": "In the Bank Cellar",
   "titleZh": "銀行地窖",
   "paragraphs": [
    "Sherlock Holmes was not very communicative during the long drive and lay back in the cab humming the tunes which he had heard in the afternoon. We rattled through an endless labyrinth of gas-lit streets until we emerged into Farrington Street.",
    "“We are close there now,” my friend remarked. “This fellow Merryweather is a bank director, and personally interested in the matter. I thought it as well to have Jones with us also. He is not a bad fellow, though an absolute imbecile in his profession. He has one positive virtue. He is as brave as a bulldog and as tenacious as a lobster if he gets his claws upon anyone. Here we are, and they are waiting for us.”",
    "We had reached the same crowded thoroughfare in which we had found ourselves in the morning. Our cabs were dismissed, and, following the guidance of Mr. Merryweather, we passed down a narrow passage and through a side door, which he opened for us. Within there was a small corridor, which ended in a very massive iron gate. This also was opened, and led down a flight of winding stone steps, which terminated at another formidable gate. Mr. Merryweather stopped to light a lantern, and then conducted us down a dark, earth-smelling passage, and so, after opening a third door, into a huge vault or cellar, which was piled all round with crates and massive boxes.",
    "“You are not very vulnerable from above,” Holmes remarked as he held up the lantern and gazed about him.",
    "“Nor from below,” said Mr. Merryweather, striking his stick upon the flags which lined the floor. “Why, dear me, it sounds quite hollow!” he remarked, looking up in surprise.",
    "“I must really ask you to be a little more quiet!” said Holmes severely. “You have already imperilled the whole success of our expedition. Might I beg that you would have the goodness to sit down upon one of those boxes, and not to interfere?”",
    "The solemn Mr. Merryweather perched himself upon a crate, with a very injured expression upon his face, while Holmes fell upon his knees upon the floor and, with the lantern and a magnifying lens, began to examine minutely the cracks between the stones. A few seconds sufficed to satisfy him, for he sprang to his feet again and put his glass in his pocket.",
    "“We have at least an hour before us,” he remarked, “for they can hardly take any steps until the good pawnbroker is safely in bed. Then they will not lose a minute, for the sooner they do their work the longer time they will have for their escape. We are at present, Doctor—as no doubt you have divined—in the cellar of the City branch of one of the principal London banks. Mr. Merryweather is the chairman of directors, and he will explain to you that there are reasons why the more daring criminals of London should take a considerable interest in this cellar at present.”",
    "“It is our French gold,” whispered the director. “We have had several warnings that an attempt might be made upon it.”",
    "“Your French gold?”",
    "“Yes. We had occasion some months ago to strengthen our resources and borrowed for that purpose 30,000 napoleons from the Bank of France. It has become known that we have never had occasion to unpack the money, and that it is still lying in our cellar. The crate upon which I sit contains 2,000 napoleons packed between layers of lead foil. Our reserve of bullion is much larger at present than is usually kept in a single branch office, and the directors have had misgivings upon the subject.”",
    "“Which were very well justified,” observed Holmes. “And now it is time that we arranged our little plans. I expect that within an hour matters will come to a head. In the meantime Mr. Merryweather, we must put the screen over that dark lantern.”",
    "“And sit in the dark?”",
    "“I am afraid so. I had brought a pack of cards in my pocket, and I thought that, as we were a partie carrée, you might have your rubber after all. But I see that the enemy’s preparations have gone so far that we cannot risk the presence of a light. And, first of all, we must choose our positions. These are daring men, and though we shall take them at a disadvantage, they may do us some harm unless we are careful. I shall stand behind this crate, and do you conceal yourselves behind those. Then, when I flash a light upon them, close in swiftly. If they fire, Watson, have no compunction about shooting them down.”",
    "I placed my revolver, cocked, upon the top of the wooden case behind which I crouched. Holmes shot the slide across the front of his lantern and left us in pitch darkness—such an absolute darkness as I have never before experienced. The smell of hot metal remained to assure us that the light was still there, ready to flash out at a moment’s notice. To me, with my nerves worked up to a pitch of expectancy, there was something depressing and subduing in the sudden gloom, and in the cold dank air of the vault.",
    "“They have but one retreat,” whispered Holmes. “That is back through the house into Saxe-Coburg Square. I hope that you have done what I asked you, Jones?”",
    "“I have an inspector and two officers waiting at the front door.”",
    "“Then we have stopped all the holes. And now we must be silent and wait.”",
    "What a time it seemed! From comparing notes afterwards it was but an hour and a quarter, yet it appeared to me that the night must have almost gone, and the dawn be breaking above us. My limbs were weary and stiff, for I feared to change my position; yet my nerves were worked up to the highest pitch of tension, and my hearing was so acute that I could not only hear the gentle breathing of my companions, but I could distinguish the deeper, heavier in-breath of the bulky Jones from the thin, sighing note of the bank director. From my position I could look over the case in the direction of the floor. Suddenly my eyes caught the glint of a light.",
    "At first it was but a lurid spark upon the stone pavement. Then it lengthened out until it became a yellow line, and then, without any warning or sound, a gash seemed to open and a hand appeared, a white, almost womanly hand, which felt about in the centre of the little area of light. For a minute or more the hand, with its writhing fingers, protruded out of the floor. Then it was withdrawn as suddenly as it appeared, and all was dark again save the single lurid spark which marked a chink between the stones.",
    "Its disappearance, however, was but momentary. With a rending, tearing sound, one of the broad, white stones turned over upon its side and left a square, gaping hole, through which streamed the light of a lantern. Over the edge there peeped a clean-cut, boyish face, which looked keenly about it, and then, with a hand on either side of the aperture, drew itself shoulder-high and waist-high, until one knee rested upon the edge. In another instant he stood at the side of the hole and was hauling after him a companion, lithe and small like himself, with a pale face and a shock of very red hair.",
    "“It’s all clear,” he whispered. “Have you the chisel and the bags? Great Scott! Jump, Archie, jump, and I’ll swing for it!”",
    "Sherlock Holmes had sprung out and seized the intruder by the collar. The other dived down the hole, and I heard the sound of rending cloth as Jones clutched at his skirts. The light flashed upon the barrel of a revolver, but Holmes’ hunting crop came down on the man’s wrist, and the pistol clinked upon the stone floor.",
    "“It’s no use, John Clay,” said Holmes blandly. “You have no chance at all.”",
    "“So I see,” the other answered with the utmost coolness. “I fancy that my pal is all right, though I see you have got his coat-tails.”",
    "“There are three men waiting for him at the door,” said Holmes.",
    "“Oh, indeed! You seem to have done the thing very completely. I must compliment you.”",
    "“And I you,” Holmes answered. “Your red-headed idea was very new and effective.”",
    "“You’ll see your pal again presently,” said Jones. “He’s quicker at climbing down holes than I am. Just hold out while I fix the derbies.”",
    "“I beg that you will not touch me with your filthy hands,” remarked our prisoner as the handcuffs clattered upon his wrists. “You may not be aware that I have royal blood in my veins. Have the goodness, also, when you address me always to say ‘sir’ and ‘please.’”",
    "“All right,” said Jones with a stare and a snigger. “Well, would you please, sir, march upstairs, where we can get a cab to carry your Highness to the police-station?”",
    "“That is better,” said John Clay serenely. He made a sweeping bow to the three of us and walked quietly off in the custody of the detective.",
    "“Really, Mr. Holmes,” said Mr. Merryweather as we followed them from the cellar, “I do not know how the bank can thank you or repay you. There is no doubt that you have detected and defeated in the most complete manner one of the most determined attempts at bank robbery that have ever come within my experience.”",
    "“I have had one or two little scores of my own to settle with Mr. John Clay,” said Holmes. “I have been at some small expense over this matter, which I shall expect the bank to refund, but beyond that I am amply repaid by having had an experience which is in many ways unique, and by hearing the very remarkable narrative of the Red-headed League.”",
    "“You see, Watson,” he explained in the early hours of the morning as we sat over a glass of whisky and soda in Baker Street, “it was perfectly obvious from the first that the only possible object of this rather fantastic business of the advertisement of the League, and the copying of the Encyclopædia, must be to get this not over-bright pawnbroker out of the way for a number of hours every day. It was a curious way of managing it, but, really, it would be difficult to suggest a better. The method was no doubt suggested to Clay’s ingenious mind by the colour of his accomplice’s hair. The £ 4 a week was a lure which must draw him, and what was it to them, who were playing for thousands? They put in the advertisement, one rogue has the temporary office, the other rogue incites the man to apply for it, and together they manage to secure his absence every morning in the week. From the time that I heard of the assistant having come for half wages, it was obvious to me that he had some strong motive for securing the situation.”",
    "“But how could you guess what the motive was?”",
    "“Had there been women in the house, I should have suspected a mere vulgar intrigue. That, however, was out of the question. The man’s business was a small one, and there was nothing in his house which could account for such elaborate preparations, and such an expenditure as they were at. It must, then, be something out of the house. What could it be? I thought of the assistant’s fondness for photography, and his trick of vanishing into the cellar. The cellar! There was the end of this tangled clue. Then I made inquiries as to this mysterious assistant and found that I had to deal with one of the coolest and most daring criminals in London. He was doing something in the cellar—something which took many hours a day for months on end. What could it be, once more? I could think of nothing save that he was running a tunnel to some other building.",
    "“So far I had got when we went to visit the scene of action. I surprised you by beating upon the pavement with my stick. I was ascertaining whether the cellar stretched out in front or behind. It was not in front. Then I rang the bell, and, as I hoped, the assistant answered it. We have had some skirmishes, but we had never set eyes upon each other before. I hardly looked at his face. His knees were what I wished to see. You must yourself have remarked how worn, wrinkled, and stained they were. They spoke of those hours of burrowing. The only remaining point was what they were burrowing for. I walked round the corner, saw the City and Suburban Bank abutted on our friend’s premises, and felt that I had solved my problem. When you drove home after the concert I called upon Scotland Yard and upon the chairman of the bank directors, with the result that you have seen.”",
    "“And how could you tell that they would make their attempt to-night?” I asked.",
    "“Well, when they closed their League offices that was a sign that they cared no longer about Mr. Jabez Wilson’s presence—in other words, that they had completed their tunnel. But it was essential that they should use it soon, as it might be discovered, or the bullion might be removed. Saturday would suit them better than any other day, as it would give them two days for their escape. For all these reasons I expected them to come to-night.”",
    "“You reasoned it out beautifully,” I exclaimed in unfeigned admiration. “It is so long a chain, and yet every link rings true.”",
    "“It saved me from ennui,” he answered, yawning. “Alas! I already feel it closing in upon me. My life is spent in one long effort to escape from the commonplaces of existence. These little problems help me to do so.”",
    "“And you are a benefactor of the race,” said I.",
    "He shrugged his shoulders. “Well, perhaps, after all, it is of some little use,” he remarked. “‘L’homme c’est rien—l’œuvre c’est tout,’ as Gustave Flaubert wrote to George Sand.”"
   ]
  }
 ]
},
{
 "id": "rip",
 "title": "Rip Van Winkle",
 "titleZh": "李伯大夢",
 "author": "Washington Irving",
 "level": "B2",
 "source": "https://www.gutenberg.org/ebooks/60976",
 "cover": {
  "cloth": "#6b6a3f",
  "cloth2": "#51502e",
  "ink": "#efe6c8",
  "motif": "mountain"
 },
 "image": "images/rip.jpg",
 "imageCredit": "插圖：Arthur Rackham，1905，Project Gutenberg",
 "imageSource": "https://www.gutenberg.org/cache/epub/60976/images/i017-l.jpg",
 "levels": [
  {
   "title": "The Village",
   "titleZh": "山腳下的村莊",
   "paragraphs": [
    "Whoever has made a voyage up the Hudson must remember the Kaatskill mountains. They are a dismembered branch of the great Appalachian family, and are seen away to the west of the river, swelling up to a noble height, and lording it over the surrounding country. Every change of season, every change of weather, indeed, every hour of the day, produces some change in the magical hues and shapes of these mountains, and they are regarded by all the good wives, far and near, as perfect barometers. When the weather is fair and settled, they are clothed in blue and purple, and print their bold outlines on the clear evening sky; but sometimes, when the rest of the landscape is cloudless, they will gather a hood of grey vapours about their summits, which, in the last rays of the setting sun, will glow and light up like a crown of glory.",
    "At the foot of these fairy mountains, the voyager may have descried the light smoke curling up from a village, whose shingle-roofs gleam among the trees, just where the blue tints of the upland melt away into the fresh green of the nearer landscape. It is a little village, of great antiquity, having been founded by some of the Dutch colonists in the early times of the province, just about the beginning of the government of the good Peter Stuyvesant (may he rest in peace!), and there were some of the houses of the original settlers standing within a few years, built of small yellow bricks brought from Holland, having latticed windows and gable fronts, surmounted with weathercocks.",
    "In that same village and in one of these very houses (which, to tell the precise truth, was sadly time-worn and weather-beaten), there lived, many years since, while the country was yet a province of Great Britain, a simple, good-natured fellow, of the name of Rip Van Winkle. He was a descendant of the Van Winkles who figured so gallantly in the chivalrous days of Peter Stuyvesant, and accompanied him to the siege of Fort Christina. He inherited, however, but little of the martial character of his ancestors. I have observed that he was a simple, good-natured man; he was, moreover, a kind neighbour, and an obedient, hen-pecked husband. Indeed, to the latter circumstance might be owing that meekness of spirit which gained him such universal popularity; for those men are apt to be obsequious and conciliating abroad, who are under the discipline of shrews at home. Their tempers, doubtless, are rendered pliant and malleable in the fiery furnace of domestic tribulation; and a curtain-lecture is worth all the sermons in the world for teaching the virtues of patience and long-suffering. A termagant wife may, therefore, in some respects, be considered a tolerable blessing; and if so, Rip Van Winkle was thrice blessed.",
    "Certain it is that he was a great favourite among all the good wives of the village, who, as usual with the amiable sex, took his part in all family squabbles; and never failed, whenever they talked those matters over in their evening gossipings, to lay all the blame on Dame Van Winkle. The children of the village, too, would shout with joy whenever he approached. He assisted at their sports, made their playthings, taught them to fly kites and shoot marbles, and told them long stories of ghosts, witches, and Indians. Whenever he went dodging about the village, he was surrounded by a troop of them, hanging on his skirts, clambering on his back, and playing a thousand tricks on him with impunity; and not a dog would bark at him throughout the neighbourhood.",
    "The great error in Rip’s composition was an insuperable aversion to all kinds of profitable labour. It could not be for want of assiduity or perseverance; for he would sit on a wet rock, with a rod as long and heavy as a Tartar’s lance, and fish all day without a murmur, even though he should not be encouraged by a single nibble. He would carry a fowling-piece on his shoulder for hours together, trudging through woods and swamps, and up hill and down dale, to shoot a few squirrels or wild pigeons. He would never refuse to assist a neighbour even in the roughest toil, and was a foremost man in all country frolics for husking Indian corn, or building stone fences; the women of the village, too, used to employ him to run their errands, and to do such little odd jobs as their less obliging husbands would not do for them. In a word, Rip was ready to attend to anybody’s business but his own; but as to doing family duty, and keeping his farm in order, he found it impossible.",
    "In fact, he declared it was of no use to work on his farm; it was the most pestilent little piece of ground in the whole country; everything about it went wrong, in spite of him. His fences were continually falling to pieces; his cow would either go astray, or get among the cabbages; weeds were sure to grow quicker in his fields than anywhere else; the rain always made a point of setting in just as he had some outdoor work to do; so that though his patrimonial estate had dwindled away under his management, acre by acre, until there was little more left than a mere patch of Indian corn and potatoes, yet it was the worst-conditioned farm in the neighbourhood.",
    "His children, too, were as ragged and wild as if they belonged to nobody. His son Rip, an urchin begotten in his own likeness, promised to inherit the habits, with the old clothes, of his father. He was generally seen trooping like a colt at his mother’s heels, equipped in a pair of his father’s cast-off galligaskins, which he had much ado to hold up with one hand, as a fine lady does her train in bad weather."
   ]
  },
  {
   "title": "Rip and Dame Van Winkle",
   "titleZh": "瑞普和他的太太",
   "paragraphs": [
    "Rip Van Winkle, however, was one of those happy mortals, of foolish, well-oiled dispositions, who take the world easy, eat white bread or brown, whichever can be got with least thought or trouble, and would rather starve on a penny than work for a pound. If left to himself, he would have whistled life away in perfect contentment; but his wife kept continually dinning in his ears about his idleness, his carelessness, and the ruin he was bringing on his family. Morning, noon, and night, her tongue was incessantly going, and everything he said or did was sure to produce a torrent of household eloquence. Rip had but one way of replying to all lectures of the kind, and that, by frequent use, had grown into a habit. He shrugged his shoulders, shook his head, cast up his eyes, but said nothing. This, however, always provoked a fresh volley from his wife; so that he was fain to draw off his forces, and take to the outside of the house--the only side which, in truth, belongs to a hen-pecked husband.",
    "Rip’s sole domestic adherent was his dog Wolf, who was as much hen-pecked as his master; for Dame Van Winkle regarded them as companions in idleness, and even looked upon Wolf with an evil eye, as the cause of his master’s going so often astray. True it is, in all points of spirit befitting an honourable dog, he was as courageous an animal as ever scoured the woods--but what courage can withstand the evil-doing and all-besetting terrors of a woman’s tongue? The moment Wolf entered the house his chest fell, his tail drooped to the ground or curled between his legs, he sneaked about with a gallows air, casting many a sidelong glance at Dame Van Winkle, and at the least flourish of a broomstick or ladle he would fly to the door with yelping precipitation.",
    "Times grew worse and worse with Rip Van Winkle as years of matrimony rolled on; a tart temper never mellows with age, and a sharp tongue is the only edged tool that grows keener with constant use. For a long while he used to console himself, when driven from home, by frequenting a kind of perpetual club of the sages, philosophers and other idle personages of the village, which held its sessions on a bench before a small inn, designated by a rubicund portrait of His Majesty George the Third. Here they used to sit in the shade through a long, lazy summer’s day, talking listlessly over village gossip, or telling endless, sleepy stories about nothing. But it would have been worth any statesman’s money to have heard the profound discussions that sometimes took place, when by chance an old newspaper fell into their hands from some passing traveller. How solemnly they would listen to the contents, as drawled out by Derrick Van Bummel, the schoolmaster, a dapper, learned little man, who was not to be daunted by the most gigantic word in the dictionary; and how sagely they would deliberate upon public events some months after they had taken place.",
    "The opinions of this junto were completely controlled by Nicholas Vedder, a patriarch of the village, and landlord of the inn, at the door of which he took his seat from morning till night, just moving sufficiently to avoid the sun and keep in the shade of a large tree; so that the neighbours could tell the hour by his movements as accurately as by a sun-dial. It is true he was rarely heard to speak, but smoked his pipe incessantly. His adherents, however (for every great man has his adherents), perfectly understood him, and knew how to gather his opinions. When anything that was read or related displeased him, he was observed to smoke his pipe vehemently, and to send forth short, frequent, and angry puffs; but when pleased, he would inhale the smoke slowly and tranquilly, and emit it in light and placid clouds; and sometimes, taking the pipe from his mouth, and letting the fragrant vapour curl about his nose, would gravely nod his head in token of perfect approbation.",
    "From even this stronghold the unlucky Rip was at length routed by his termagant wife, who would suddenly break in upon the tranquillity of the assemblage and call the members all to naught; nor was that august personage, Nicholas Vedder himself, sacred from the daring tongue of this terrible virago, who charged him outright with encouraging her husband in habits of idleness.",
    "Poor Rip was at last reduced almost to despair; and his only alternative, to escape from the labour of the farm and clamour of his wife, was to take gun in hand and stroll away into the woods. Here he would sometimes seat himself at the foot of a tree, and share the contents of his wallet with Wolf, with whom he sympathised as a fellow-sufferer in persecution. “Poor Wolf,” he would say, “thy mistress leads thee a dog’s life of it; but never mind, my lad, whilst I live thou shalt never want a friend to stand by thee!” Wolf would wag his tail, look wistfully in his master’s face; and, if dogs can feel pity, I verily believe he reciprocated the sentiment with all his heart."
   ]
  },
  {
   "title": "Strange Men in the Mountains",
   "titleZh": "山中的怪人",
   "paragraphs": [
    "In a long ramble of the kind on a fine autumnal day, Rip had unconsciously scrambled to one of the highest parts of the Kaatskill Mountains. He was after his favourite sport of squirrel shooting, and the still solitudes had echoed and re-echoed with the reports of his gun. Panting and fatigued, he threw himself, late in the afternoon, on a green knoll, covered with mountain herbage, that crowned the brow of a precipice. From an opening between the trees he could overlook all the lower country for many a mile of rich woodland. He saw at a distance the lordly Hudson, far, far below him, moving on its silent but majestic course, with the reflection of a purple cloud, or the sail of a lagging bark, here and there sleeping on its glassy bosom, and at last losing itself in the blue highlands.",
    "On the other side he looked down into a deep mountain glen, wild, lonely, and shagged, the bottom filled with fragments from the impending cliffs, and scarcely lighted by the reflected rays of the setting sun. For some time Rip lay musing on this scene; evening was gradually advancing; the mountains began to throw their long blue shadows over the valleys; he saw that it would be dark long before he could reach the village, and he heaved a heavy sigh when he thought of encountering the terrors of Dame Van Winkle.",
    "As he was about to descend, he heard a voice from a distance, hallooing: “Rip Van Winkle! Rip Van Winkle!” He looked round, but could see nothing but a crow winging its solitary flight across the mountain. He thought his fancy must have deceived him, and turned again to descend, when he heard the same cry ring through the still evening air: “Rip Van Winkle! Rip Van Winkle!” At the same time Wolf bristled up his back, and giving a low growl, skulked to his master’s side, looking fearfully down into the glen. Rip now felt a vague apprehension stealing over him; he looked anxiously in the same direction, and perceived a strange figure slowly toiling up the rocks, and bending under the weight of something he carried on his back. He was surprised to see any human being in this lonely and unfrequented place; but supposing it to be some one of the neighbourhood in need of his assistance, he hastened down to yield it.",
    "On nearer approach he was still more surprised at the singularity of the stranger’s appearance. He was a short, square-built old fellow, with thick bushy hair, and a grizzled beard. His dress was of the antique Dutch fashion: a cloth jerkin strapped round the waist--several pair of breeches, the outer one of ample volume, decorated with rows of buttons down the sides, and bunches at the knees. He bore on his shoulder a stout keg, that seemed full of liquor, and made signs for Rip to approach and assist him with the load. Though rather shy and distrustful of his new acquaintance, Rip complied with his usual alacrity; and mutually relieving one another, they clambered up a narrow gully, apparently the dry bed of a mountain torrent. As they ascended, Rip every now and then heard long, rolling peals, like distant thunder, that seemed to issue out of a deep ravine, or rather cleft, between lofty rocks, toward which their ragged path conducted. He paused for an instant, but supposing it to be the muttering of one of those transient thunder-showers which often take place in mountain heights, he proceeded. Passing through the ravine, they came to a hollow, like a small amphitheatre, surrounded by perpendicular precipices, over the brinks of which impending trees shot their branches, so that you only caught glimpses of the azure sky and the bright evening cloud. During the whole time Rip and his companion had laboured on in silence; for though the former marvelled greatly what could be the object of carrying a keg of liquor up this wild mountain, yet there was something strange and incomprehensible about the unknown, that inspired awe and checked familiarity.",
    "On entering the amphitheatre, new objects of wonder presented themselves. On a level spot in the centre was a company of odd-looking personages playing at ninepins. They were dressed in a quaint, outlandish fashion; some wore short doublets, others jerkins, with long knives in their belts, and most of them had enormous breeches, of similar style with that of the guide’s. Their visages, too, were peculiar; one had a large beard, broad face, and small piggish eyes; the face of another seemed to consist entirely of nose, and was surmounted by a white sugar-loaf hat, set off with a little red cock’s tail. They all had beards, of various shapes and colours. There was one who seemed to be the commander. He was a stout old gentleman, with a weather-beaten countenance; he wore a laced doublet, broad belt and hanger, high-crowned hat and feather, red stockings, and high-heeled shoes, with roses in them. The whole group reminded Rip of the figures in an old Flemish painting, in the parlour of Dominie Van Shaick, the village parson, and which had been brought over from Holland at the time of the settlement.",
    "What seemed particularly odd to Rip was, that these folks were evidently amusing themselves, yet they maintained the gravest faces, the most mysterious silence, and were, withal, the most melancholy party of pleasure he had ever witnessed. Nothing interrupted the stillness of the scene but the noise of the balls, which, whenever they were rolled, echoed along the mountains like rumbling peals of thunder.",
    "As Rip and his companion approached them, they suddenly desisted from their play, and stared at him with such fixed, statue-like gaze, and such strange, uncouth, lack-lustre countenances, that his heart turned within him, and his knees smote together. His companion now emptied the contents of the keg into large flagons, and made signs to him to wait upon the company. He obeyed with fear and trembling; they quaffed the liquor in profound silence, and then returned to their game.",
    "By degrees Rip’s awe and apprehension subsided. He even ventured, when no eye was fixed upon him, to taste the beverage, which he found had much of the flavour of excellent Hollands. He was naturally a thirsty soul, and was soon tempted to repeat the draught. One taste provoked another; and he reiterated his visits to the flagon so often that at length his senses were overpowered, his eyes swam in his head, his head gradually declined, and he fell into a deep sleep."
   ]
  },
  {
   "title": "Twenty Years Later",
   "titleZh": "二十年後",
   "paragraphs": [
    "On waking, he found himself on the green knoll whence he had first seen the old man of the glen. He rubbed his eyes--it was a bright sunny morning. The birds were hopping and twittering among the bushes, and the eagle was wheeling aloft, and breasting the pure mountain breeze. “Surely,” thought Rip, “I have not slept here all night.” He recalled the occurrences before he fell asleep. The strange man with a keg of liquor--the mountain ravine--the wild retreat among the rocks--the woebegone party at ninepins--the flagon--“Oh! that flagon! that wicked flagon!” thought Rip,--“what excuse shall I make to Dame Van Winkle?”",
    "He looked round for his gun, but in place of the clean, well-oiled fowling-piece, he found an old firelock lying by him, the barrel incrusted with rust, the lock falling off, and the stock worm-eaten. He now suspected that the grave roysterers of the mountains had put a trick upon him, and, having dosed him with liquor, had robbed him of his gun. Wolf, too, had disappeared, but he might have strayed away after a squirrel or partridge. He whistled after him, and shouted his name, but all in vain; the echoes repeated his whistle and shout, but no dog was to be seen.",
    "He determined to revisit the scene of the last evening’s gambol, and if he met with any of the party, to demand his dog and gun. As he rose to walk, he found himself stiff in the joints, and wanting in his usual activity. “These mountain beds do not agree with me,” thought Rip, “and if this frolic should lay me up with a fit of the rheumatism, I shall have a blessed time with Dame Van Winkle.” With some difficulty he got down into the glen: he found the gully up which he and his companion had ascended the preceding evening; but to his astonishment a mountain stream was now foaming down it, leaping from rock to rock, and filling the glen with babbling murmurs. He, however, made shift to scramble up its sides, working his toilsome way through thickets of birch, sassafras, and witch-hazel, and sometimes tripped up or entangled by the wild grape-vines that twisted their coils or tendrils from tree to tree, and spread a kind of network in his path.",
    "At length he reached to where the ravine had opened through the cliffs to the amphitheatre; but no traces of such opening remained. The rocks presented a high, impenetrable wall, over which the torrent came tumbling in a sheet of feathery foam, and fell into a broad deep basin, black from the shadows of the surrounding forest. Here, then, poor Rip was brought to a stand. He again called and whistled after his dog; he was only answered by the cawing of a flock of idle crows, sporting high in the air about a dry tree that overhung a sunny precipice; and who, secure in their elevation, seemed to look down and scoff at the poor man’s perplexities. What was to be done? the morning was passing away, and Rip felt famished for want of his breakfast. He grieved to give up his dog and gun; he dreaded to meet his wife; but it would not do to starve among the mountains. He shook his head, shouldered the rusty firelock, and, with a heart full of trouble and anxiety, turned his steps homeward.",
    "As he approached the village he met a number of people, but none whom he knew, which somewhat surprised him, for he had thought himself acquainted with every one in the country round. Their dress, too, was of a different fashion from that to which he was accustomed. They all stared at him with equal marks of surprise, and whenever they cast their eyes upon him, invariably stroked their chins. The constant recurrence of this gesture induced Rip, involuntarily, to do the same, when, to his astonishment, he found his beard had grown a foot long!",
    "He had now entered the skirts of the village. A troop of strange children ran at his heels, hooting after him, and pointing at his grey beard. The dogs, too, not one of whom he recognised for an old acquaintance, barked at him as he passed. The very village was altered; it was larger and more populous. There were rows of houses which he had never seen before, and those which had been his familiar haunts had disappeared. Strange names were over the doors--strange faces at the windows--everything was strange. His mind now misgave him; he began to doubt whether both he and the world around him were not bewitched. Surely this was his native village, which he had left but the day before. There stood the Kaatskill Mountains--there ran the silver Hudson at a distance--there was every hill and dale precisely as it had always been. Rip was sorely perplexed. “That flagon last night,” thought he, “has addled my poor head sadly!”",
    "It was with some difficulty that he found the way to his own house, which he approached with silent awe, expecting every moment to hear the shrill voice of Dame Van Winkle. He found the house gone to decay--the roof had fallen in, the windows shattered, and the doors off the hinges. A half-starved dog that looked like Wolf was skulking about it. Rip called him by name, but the cur snarled, showed his teeth, and passed on. This was an unkind cut indeed. “My very dog,” sighed poor Rip, “has forgotten me!”",
    "He entered the house, which, to tell the truth, Dame Van Winkle had always kept in neat order. It was empty, forlorn, and apparently abandoned. This desolateness overcame all his connubial fears--he called loudly for his wife and children--the lonely chambers rang for a moment with his voice, and then all again was silence.",
    "He now hurried forth, and hastened to his old resort, the village inn--but it too was gone. A large rickety wooden building stood in its place, with great gaping windows, some of them broken and mended with old hats and petticoats, and over the door was painted, “The Union Hotel, by Jonathan Doolittle.” Instead of the great tree that used to shelter the quiet little Dutch inn of yore, there now was reared a tall, naked pole, with something on the top that looked like a red nightcap, and from it was fluttering a flag, on which was a singular assemblage of stars and stripes;--all this was strange and incomprehensible. He recognised on the sign, however, the ruby face of King George, under which he had smoked so many a peaceful pipe; but even this was singularly metamorphosed. The red coat was changed for one of blue and buff, a sword was held in the hand instead of a sceptre, the head was decorated with a cocked hat, and underneath was painted in large characters, “GENERAL WASHINGTON.”",
    "There was, as usual, a crowd of folk about the door, but none that Rip recollected. The very character of the people seemed changed. There was a busy, bustling, disputatious tone about it, instead of the accustomed phlegm and drowsy tranquillity. He looked in vain for the sage Nicholas Vedder, with his broad face, double chin, and fair long pipe, uttering clouds of tobacco-smoke instead of idle speeches; or Van Bummel, the schoolmaster, doling forth the contents of an ancient newspaper. In place of these, a lean, bilious-looking fellow, with his pockets full of handbills, was haranguing vehemently about rights of citizens--elections--members of congress--liberty--Bunker’s Hill--heroes of seventy-six--and other words, which were a perfect Babylonish jargon to the bewildered Van Winkle.",
    "The appearance of Rip, with his long, grizzled beard, his rusty fowling-piece, his uncouth dress, and an army of women and children at his heels, soon attracted the attention of the tavern politicians. They crowded round him, eyeing him from head to foot with great curiosity. The orator bustled up to him, and, drawing him partly aside, inquired “On which side he voted?” Rip stared in vacant stupidity. Another short but busy little fellow pulled him by the arm, and, rising on tiptoe, inquired in his ear, “Whether he was Federal or Democrat?” Rip was equally at a loss to comprehend the question; when a knowing, self-important old gentleman, in a sharp cocked hat, made his way through the crowd, putting them to the right and left with his elbows as he passed, and planting himself before Van Winkle, with one arm akimbo, the other resting on his cane, his keen eyes and sharp hat penetrating, as it were, into his very soul, demanded in an austere tone, “What brought him to the election with a gun on his shoulder, and a mob at his heels; and whether he meant to breed a riot in the village?” “Alas! gentlemen,” cried Rip, somewhat dismayed, “I am a poor quiet man, a native of the place, and a loyal subject of the king, God bless him!”"
   ]
  },
  {
   "title": "Who Is Rip Van Winkle?",
   "titleZh": "誰是瑞普",
   "paragraphs": [
    "Here a general shout burst from the bystanders--“A tory! a tory! a spy! a refugee! hustle him! away with him!” It was with great difficulty that the self-important man in the cocked hat restored order; and, having assumed a tenfold austerity of brow, demanded again of the unknown culprit, what he came there for, and whom he was seeking? The poor man humbly assured him that he meant no harm, but merely came there in search of some of his neighbours, who used to keep about the tavern.",
    "“Well--who are they?--name them.”",
    "Rip bethought himself a moment, and inquired: “Where’s Nicholas Vedder?”",
    "There was a silence for a little while, when an old man replied, in a thin, piping voice, “Nicholas Vedder! why, he is dead and gone these eighteen years! There was a wooden tombstone in the churchyard that used to tell all about him, but that’s rotten and gone too.”",
    "“Where’s Brom Dutcher?”",
    "“Oh, he went off to the army in the beginning of the war; some say he was killed at the storming of Stony Point--others say he was drowned in a squall at the foot of Antony’s Nose. I don’t know--he never came back again.”",
    "“Where’s Van Bummel, the schoolmaster?”",
    "“He went off to the wars too, was a great militia general, and is now in congress.”",
    "Rip’s heart died away at hearing of these sad changes in his home and friends, and finding himself thus alone in the world. Every answer puzzled him too, by treating of such enormous lapses of time, and of matters which he could not understand: war--congress--Stony Point;--he had no courage to ask after any more friends, but cried out in despair: “Does nobody here know Rip Van Winkle?”",
    "“Oh, Rip Van Winkle!” exclaimed two or three, “oh, to be sure! that’s Rip Van Winkle yonder, leaning against the tree.”",
    "Rip looked, and beheld a precise counterpart of himself, as he went up the mountain; apparently as lazy, and certainly as ragged. The poor fellow was now completely confounded. He doubted his own identity, and whether he was himself or another man. In the midst of his bewilderment, the man in the cocked hat demanded who he was, and what was his name.",
    "“God knows!” exclaimed he, at his wit’s end; “I’m not myself--I’m somebody else--that’s me yonder--no--that’s somebody else got into my shoes--I was myself last night, but I fell asleep on the mountain, and they’ve changed my gun, and everything’s changed, and I can’t tell what’s my name, or who I am!”",
    "The bystanders began now to look at each other, nod, wink significantly, and tap their fingers against their foreheads. There was a whisper, also, about securing the gun, and keeping the old fellow from doing mischief, at the very suggestion of which the self-important man in the cocked hat retired with some precipitation. At this critical moment a fresh, comely woman pressed through the throng to get a peep at the grey-bearded man. She had a chubby child in her arms, which, frightened at his looks, began to cry. “Hush, Rip,” cried she, “hush, you little fool; the old man won’t hurt you.” The name of the child, the air of the mother, the tone of her voice, all awakened a train of recollections in his mind. “What is your name, my good woman?” asked he.",
    "“Judith Gardenier.”",
    "“And your father’s name?”",
    "“Ah, poor man, Rip Van Winkle was his name, but it’s twenty years since he went away from home with his gun, and never has been heard of since,--his dog came home without him; but whether he shot himself, or was carried away by the Indians, nobody can tell. I was then but a little girl.”",
    "Rip had but one question more to ask; but he put it with a faltering voice:",
    "“Where’s your mother?”",
    "“Oh, she too had died but a short time since; she broke a blood vessel in a fit of passion at a New-England pedler.”",
    "There was a drop of comfort, at least, in this intelligence. The honest man could contain himself no longer. He caught his daughter and her child in his arms. “I am your father!” cried he--“Young Rip Van Winkle once--old Rip Van Winkle now!--Does nobody know poor Rip Van Winkle?”",
    "All stood amazed, until an old woman, tottering out from among the crowd, put her hand to her brow, and peering under it in his face for a moment, exclaimed: “Sure enough! it is Rip Van Winkle--it is himself! Welcome home again, old neighbour. Why, where have you been these twenty long years?”",
    "Rip’s story was soon told, for the whole twenty years had seemed to him as but one night. The neighbours stared when they heard it; some were seen to wink at each other, and put their tongues in their cheeks; and the self-important man in the cocked hat, who, when the alarm was over, had returned to the field, screwed down the corners of his mouth, and shook his head--upon which there was a general shaking of the head throughout the assemblage.",
    "It was determined, however, to take the opinion of old Peter Vanderdonk, who was seen slowly advancing up the road. He was a descendant of the historian of that name, who wrote one of the earliest accounts of the province. Peter was the most ancient inhabitant of the village, and well versed in all the wonderful events and traditions of the neighbourhood. He recollected Rip at once, and corroborated his story in the most satisfactory manner. He assured the company that it was a fact, handed down from his ancestor the historian, that the Kaatskill mountains had always been haunted by strange beings. That it was affirmed that the great Hendrick Hudson, the first discoverer of the river and country, kept a kind of vigil there every twenty years, with his crew of the Half-moon; being permitted in this way to revisit the scenes of his enterprise, and keep a guardian eye upon the river and the great city called by his name. That his father had once seen them in their old Dutch dresses playing at ninepins in a hollow of the mountain; and that he himself had heard, one summer afternoon, the sound of their balls, like distant peals of thunder.",
    "To make a long story short, the company broke up and returned to the more important concerns of the election. Rip’s daughter took him home to live with her; she had a snug, well-furnished house, and a stout, cheery farmer for a husband, whom Rip recollected for one of the urchins that used to climb upon his back. As to Rip’s son and heir, who was the ditto of himself, seen leaning against the tree, he was employed to work on the farm; but evinced an hereditary disposition to attend to anything else but his business.",
    "Rip now resumed his old walks and habits; he soon found many of his former cronies, though all rather the worse for the wear and tear of time; and preferred making friends among the rising generation, with whom he soon grew into great favour.",
    "Having nothing to do at home, and being arrived at that happy age when a man can be idle with impunity, he took his place once more on the bench at the inn-door, and was reverenced as one of the patriarchs of the village, and a chronicle of the old times “before the war.” It was some time before he could get into the regular track of gossip, or could be made to comprehend the strange events that had taken place during his torpor. How that there had been a revolutionary war,--that the country had thrown off the yoke of old England,--and that, instead of being a subject of his Majesty George the Third, he was now a free citizen of the United States. Rip, in fact, was no politician; the changes of states and empires made but little impression on him; but there was one species of despotism under which he had long groaned, and that was--petticoat government. Happily that was at an end; he had got his neck out of the yoke of matrimony, and could go in and out whenever he pleased, without dreading the tyranny of Dame Van Winkle. Whenever her name was mentioned, however, he shook his head, shrugged his shoulders, and cast up his eyes; which might pass either for an expression of resignation to his fate, or joy at his deliverance.",
    "He used to tell his story to every stranger that arrived at Mr. Doolittle’s hotel. He was observed, at first, to vary on some points every time he told it, which was, doubtless, owing to his having so recently awaked. It at last settled down precisely to the tale I have related, and not a man, woman, or child in the neighbourhood but knew it by heart. Some always pretended to doubt the reality of it, and insisted that Rip had been out of his head, and that this was one point on which he always remained flighty. The old Dutch inhabitants, however, almost universally gave it full credit. Even to this day they never hear a thunder-storm of a summer afternoon about the Kaatskill, but they say Hendrick Hudson and his crew are at their game of ninepins; and it is a common wish of all hen-pecked husbands in the neighbourhood, when life hangs heavy on their hands, that they might have a quieting draught out of Rip Van Winkle’s flagon."
   ]
  }
 ]
}
);

// 依等級排序：A1 → A2 → B1 → B2（同等級維持原本順序）
const LEVEL_ORDER = { A1: 0, A2: 1, B1: 2, B2: 3 };
BOOKS.sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level]);
