// 키아보까 EN 도감 상세 본문 번역 (v87 2차 완료)
// 1차(v86): 인기 TOP 50 어종 + 질병 20 + 약품 48 상세 본문, TOP 50 외 어종 210 + 수초 105 영어 한 줄 요약(summary).
// 2차(v87): 어종 나머지 210 + 수초 105 + 재료 49(돌 19·유목 13·바닥재 17) + 기초 14 + 용어 55 상세 본문 — 전 551개 항목 상세 본문 영어 번역 완료.
// KO 원본 데이터(guide-data.js 등)는 건드리지 않으며, EN 모드 렌더링에서만 이 파일의 필드로 덮어쓴다.
// avoid[].name 은 합사 연결 키라 한국어 원문 유지(화면에는 영어 이름으로 표시됨).
window.GUIDE_EN_DETAIL = {
 "species": {
  "guppy": {
   "aka": [
    "Black guppy",
    "Yellow guppy",
    "Red guppy",
    "White guppy",
    "Albino guppy",
    "True-breeding guppy",
    "Guppy fry"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "They chase and nip fins, tearing the guppy's tail."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial and will bully small guppies."
    },
    {
     "name": "지브라시클리드",
     "reason": "Aggressive and requires alkaline water."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive and nips tails."
    },
    {
     "name": "초록복어",
     "reason": "Predatory and sees guppies as food."
    },
    {
     "name": "세네갈비치르",
     "reason": "Predatory and eats small guppies."
    },
    {
     "name": "실버아로와나",
     "reason": "A large carnivorous fish; small species become food."
    }
   ],
   "care": "Change 20-30% of the water once a week, mainly with a sponge filter. They give birth often, so plants or a breeding box give the fry places to hide. They are sensitive to sudden temperature changes, so always acclimate them slowly. They can be kept with cool-water species such as white cloud mountain minnows in the overlapping range of 24-25°C, but guppies are more comfortable on the warmer side at 24-26°C.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich often appears after sudden temperature changes or right after new fish are added."
    },
    {
     "id": "velvet",
     "note": "Velvet disease is common in tanks where the water quality is not yet stable."
    },
    {
     "id": "whitepoop",
     "note": "For intestinal parasites and white, stringy feces, isolate the fish, do not fast it — feed small amounts of easily digested food and use a dewormer as directed on the label."
    },
    {
     "id": "ammonia",
     "note": "If added to a tank that has not cycled yet, ammonia poisoning and water-quality shock will hit right away."
    }
   ],
   "distribution": "Northern Central and South America — small streams and ponds in Venezuela, Guyana, northern Brazil, and Trinidad and Tobago (wild type). Ornamental varieties are bred and kept all over the world",
   "feed": "1-2 times a day · only as much as they can eat in 2-3 minutes (a small amount relative to body weight)",
   "food": [
    "Flake food",
    "Frozen bloodworms",
    "Brine shrimp",
    "Fine-particle food"
   ],
   "size": "Males 3-4cm · Females 4-6cm",
   "tank": "20L or more · 30L recommended if kept as a group",
   "temper": "Peaceful and lively. Because they are relatively small, be careful when keeping them with larger species (tiger barbs, cichlids, puffers). They generally get along well with peaceful small species such as white cloud mountain minnows, neon tetras, and platies. Keeping more females than males reduces fighting.",
   "tip": "There are many color varieties, including black, yellow, and red. A pregnant female has a large belly, and the dark spot near the vent (the gravid spot) becomes more pronounced.",
   "captions": [
    "Moscow guppy (male)",
    "Snakeskin guppy (female)",
    "Wild-type guppy (male and female)",
    "Assorted guppy varieties",
    "Full red tail guppy"
   ]
  },
  "neontetra": {
   "aka": [
    "Neon tetra",
    "Green neon tetra"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "They actively chase them around, stressing the neon tetras."
    },
    {
     "name": "펭귄테트라",
     "reason": "May chase and nip slender, elongated species like neon tetras."
    },
    {
     "name": "엔젤피시",
     "reason": "As they grow, they may see neon tetras as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    },
    {
     "name": "세네갈비치르",
     "reason": "Eats small species."
    }
   ],
   "care": "Sensitive to changes in water quality, so do not add them to a new tank right away; introduce them only after the tank has cycled. Change 20-25% of the water once a week. Avoid water temperatures of 30°C or above.",
   "commonDiseases": [
    {
     "id": "wasting",
     "note": "If neon tetra disease (Pleistophora) is suspected, isolate the fish immediately — they lose weight and the blue stripe fades. There is almost no cure."
    },
    {
     "id": "ich",
     "note": "Ich is common when new fish are added, so quarantine and observe them."
    },
    {
     "id": "velvet",
     "note": "Velvet disease develops when water-quality stress builds up."
    },
    {
     "id": "fungus",
     "note": "Fungal infections easily develop on wounded areas."
    }
   ],
   "distribution": "Upper Amazon River in South America — blackwater tributaries near the borders of Peru, Colombia, and Brazil",
   "feed": "1-2 times a day · as much as they can eat within 2-3 minutes (in very small amounts)",
   "food": [
    "Flake food (powdered)",
    "Brine shrimp",
    "Frozen bloodworms (chopped finely)",
    "Fine floating food"
   ],
   "size": "3-4cm",
   "tank": "20L or more · 30L recommended",
   "temper": "A peaceful schooling species that feels more secure in a group of 6 or more. Watch out for fin nipping from active mid-sized species such as penguin tetras.",
   "tip": "Recognizable by the blue neon stripe along the side and the red stripe running from the belly to the tail. Ich and velvet disease are common, so quarantining and observing new fish is recommended.",
   "captions": [
    "",
    "Cardinal tetra (back) and neon tetra (front)",
    "Neon tetra school"
   ]
  },
  "cardinal": {
   "aka": [],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small species as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "초록복어",
     "reason": "Predatory."
    }
   ],
   "care": "They prefer acidic to slightly acidic, soft water, with the temperature kept stable at 24-27°C. They are sensitive to water-quality and temperature shock, so take care when introducing them and when changing water.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich often appears after new fish are added."
    },
    {
     "id": "velvet",
     "note": "Sensitive to changes in water quality and temperature."
    },
    {
     "id": "wasting",
     "note": "If they lose weight and their color fades, suspect internal parasites."
    },
    {
     "id": "fungus",
     "note": "Fungal infections can develop on fin wounds."
    }
   ],
   "distribution": "South America — the Orinoco and Rio Negro river basins (Brazil, Venezuela, Colombia)",
   "feed": "1-2 times a day · a small amount",
   "food": [
    "Powdered flake food",
    "Brine shrimp",
    "Frozen bloodworms (fine)"
   ],
   "size": "3-4cm",
   "tank": "30L or more",
   "temper": "A peaceful schooling species. They feel secure when kept in a group of 6 or more.",
   "tip": "Similar to the neon tetra, but the entire belly is red. Slightly more difficult to keep.",
   "captions": [
    "",
    "Cardinal tetra school",
    "Cardinal tetra (back) and neon tetra (front)"
   ]
  },
  "blackneon": {
   "aka": [],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small species as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "care": "Fairly hardy, but avoid sudden temperature changes. Change 20% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Fin rot can develop after wounds or fin nipping."
    },
    {
     "id": "velvet",
     "note": "Vulnerable to velvet disease when water quality deteriorates."
    }
   ],
   "distribution": "The upper Paraguay River basin in west-central Brazil",
   "feed": "1-2 times a day · a small amount",
   "food": [
    "Powdered flake food",
    "Brine shrimp",
    "Frozen bloodworms (fine)"
   ],
   "size": "3-4cm",
   "tank": "20L or more",
   "temper": "A peaceful schooling species. They look best in a group of 6 or more.",
   "tip": "The black stripe and the silvery-blue stripe above it are clearly defined. A little hardier than neon tetras.",
   "captions": [
    ""
   ]
  },
  "betta": {
   "aka": [
    "Fighting betta",
    "Plakat",
    "Halfmoon betta"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "Male bettas chase and nip their long tails."
    },
    {
     "name": "수마트라",
     "reason": "Nips long fins."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    },
    {
     "name": "지브라시클리드",
     "reason": "Aggressive."
    },
    {
     "name": "인디언복어",
     "reason": "Nips tails."
    },
    {
     "name": "네온테트라",
     "reason": "May chase or eat small species."
    },
    {
     "name": "엔젤피시",
     "reason": "Nips long fins, and both are sensitive around each other."
    }
   ],
   "care": "Their broad fins make strong filter flow a burden. Keep the temperature stable at 26-28°C and change 20-25% of the water once a week. Use a tank lid (beware of jumping).",
   "commonDiseases": [
    {
     "id": "finrot",
     "note": "The long tail easily develops fin rot from wounds or poor water quality."
    },
    {
     "id": "fungus",
     "note": "Fungal infections readily develop on wounded areas."
    },
    {
     "id": "popeye",
     "note": "The eyes swell if water quality is poor or the head is injured."
    },
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    }
   ],
   "distribution": "Southeast Asia — rice paddies and slow-moving streams in Thailand, Cambodia, Laos, and Vietnam",
   "feed": "1-2 times a day · a small amount (as much as they can eat within 2-3 minutes)",
   "food": [
    "Betta-specific flake food",
    "Frozen bloodworms (chopped finely)",
    "Brine shrimp",
    "Fine sinking food"
   ],
   "size": "5-7cm",
   "tank": "15L or more · 20L recommended when kept separately",
   "temper": "Males must always be kept separately. Keeping several females together in a small tank is also very stressful. They do well with peaceful bottom-dwelling species.",
   "tip": "Tail shapes vary, including plakat, halfmoon, and crowntail. Colors are also vivid, such as orange, red, and blue.",
   "captions": [
    "Orange halfmoon betta (male)",
    "Red plakat betta (male)",
    "White halfmoon betta",
    "Crowntail betta (male)",
    "Purple veiltail betta"
   ]
  },
  "platy": {
   "aka": [
    "Mickey Mouse platy",
    "Triangle platy",
    "Wag platy",
    "Platy",
    "Red wag platy",
    "Calico platy",
    "Red platy"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Chases and nips fins."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "초록복어",
     "reason": "Predatory."
    },
    {
     "name": "세네갈비치르",
     "reason": "Eats small species."
    }
   ],
   "care": "Change 20-30% of the water once a week; a sponge filter is sufficient. They give birth often, so with several females, fry will keep coming.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for signs of ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "If the fins are torn or nipped, fin rot follows."
    },
    {
     "id": "velvet",
     "note": "Velvet disease can spread when water quality drops."
    },
    {
     "id": "ammonia",
     "note": "Water quality tends to deteriorate rapidly after they give birth."
    }
   ],
   "distribution": "Central and South America — slow rivers and ponds in southern Mexico, Guatemala, and Belize",
   "feed": "1-2 times a day · as much as they can eat within 2-3 minutes",
   "food": [
    "Flake food",
    "Frozen bloodworms",
    "Brine shrimp"
   ],
   "size": "3-5cm",
   "tank": "20L or more",
   "temper": "Peaceful and do well in groups. They generally get along with guppies and mollies.",
   "tip": "A popular beginner species with a wide variety of colors and patterns. They become sluggish when the water temperature is low.",
   "captions": [
    "Rainbow platy (male)",
    "24K gold platy (male)",
    "Blue platy",
    "Platy"
   ]
  },
  "balloonmolly": {
   "aka": [
    "Balloon molly",
    "Balloon molly"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "베타",
     "reason": "May chase and nip the slow balloon molly's tail."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "초록복어",
     "reason": "Predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Their large-bellied body shape makes them prone to constipation and dropsy. Keep the water clean and take care that the tail and fins do not split. They give birth often, so dense plants are needed.",
   "commonDiseases": [
    {
     "id": "bloat",
     "note": "Their round body shape means overeating and constipation easily make the belly swell even more."
    },
    {
     "id": "swimbladder",
     "note": "The swollen body weakens buoyancy control, causing them to sink or float."
    },
    {
     "id": "ich",
     "note": "Prone to ich when the temperature changes suddenly."
    },
    {
     "id": "finrot",
     "note": "Their slow swimming means other species may nip their fins."
    }
   ],
   "distribution": "A captive-bred variety — the wild-type molly (Poecilia sphenops group) comes from Mexico to Central America. The round body is a selectively bred trait",
   "feed": "1-2 times a day · as much as they can eat within 2-3 minutes; do not overfeed",
   "food": [
    "Flake food",
    "Frozen bloodworms",
    "Brine shrimp"
   ],
   "size": "4-7cm",
   "tank": "30L or more",
   "temper": "Peaceful, but their round bodies make them slow swimmers. Do not keep them with large species or aggressive puffers.",
   "tip": "A selectively bred molly recognizable by its balloon-like round belly. If the belly swells as if about to burst or the scales stick out, suspect dropsy or pineconing.",
   "captions": [
    "Balloon molly (female)",
    "Yellow balloon molly",
    "Balloon molly (male)",
    "Balloon molly"
   ]
  },
  "molly": {
   "aka": [
    "Black molly",
    "Golden molly",
    "Yellow-spotted molly",
    "Orange molly",
    "White molly",
    "Spotted molly",
    "White molly",
    "Black molly",
    "Dalmatian molly"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins and damages the molly's tail."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "초록복어",
     "reason": "Predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Larger than mollies and will bully them."
    },
    {
     "name": "지브라시클리드",
     "reason": "Water chemistry (pH) does not match, and they are aggressive."
    }
   ],
   "care": "They have big appetites, so the water fouls quickly. Changing 20-30% of the water once a week and over-filtering are key. They can also adapt to brackish water (water with some salt).",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich in both brackish and freshwater tanks."
    },
    {
     "id": "finrot",
     "note": "When water quality worsens, the fin edges turn white and split first."
    },
    {
     "id": "bloat",
     "note": "They have big appetites, so overeating makes the belly swell and bloat."
    },
    {
     "id": "ammonia",
     "note": "They produce a lot of waste, so ammonia rises if filtration and water changes are insufficient."
    }
   ],
   "distribution": "Central and South America — rivers, lakes, and brackish (slightly salty) coastal areas from southern Mexico through Central America (as far as Colombia)",
   "feed": "1-2 times a day · as much as they can eat within 2-3 minutes (watch for bloating from overeating)",
   "food": [
    "Flake food",
    "Frozen bloodworms",
    "Brine shrimp",
    "A little plant-based supplement, such as boiled spinach"
   ],
   "size": "5-8cm",
   "tank": "30L or more · a 2-foot tank recommended",
   "temper": "Active but generally peaceful. Males may chase each other during breeding. They may nibble plants, so choose sturdy plant species.",
   "tip": "Many color varieties, including black, golden, yellow-spotted, orange, and white. If the belly swells and looks dark inside, check carefully to distinguish overeating, dropsy, infertility, and other causes.",
   "captions": [
    "Yellow molly",
    "Black molly",
    "Chocolate molly",
    "White molly (right)",
    "Wild-type molly"
   ]
  },
  "swordtail": {
   "aka": [],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Chases and nips fins."
    },
    {
     "name": "인디언복어",
     "reason": "Attacks small species."
    },
    {
     "name": "초록복어",
     "reason": "Predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    },
    {
     "name": "네온테트라",
     "reason": "Threatened by the size difference."
    }
   ],
   "care": "They are strong jumpers, so a lid is needed. Change 20-30% of the water once a week and provide plenty of tank width.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich develops if there is a large temperature difference during water changes or when adding fish."
    },
    {
     "id": "finrot",
     "note": "Easily develops after fights between males or fin nipping."
    },
    {
     "id": "velvet",
     "note": "Vulnerable to velvet disease if water quality is not stable."
    },
    {
     "id": "injury",
     "note": "Males frequently clash, causing wounds and torn fins."
    }
   ],
   "distribution": "Central and South America — fast-flowing streams and rivers from southern Mexico to Guatemala and Honduras",
   "feed": "1-2 times a day · as much as they can eat within 2-3 minutes",
   "food": [
    "Flake food",
    "Frozen bloodworms",
    "Brine shrimp",
    "Plant-based food"
   ],
   "size": "Males 8-12cm (including tail) · Females 6-8cm",
   "tank": "40L or more",
   "temper": "Active, and males may squabble a little. They are more settled when kept as a group in a large tank.",
   "tip": "Males are recognizable by the long, sword-like extension below the tail. They can crossbreed with platies and mollies.",
   "captions": [
    "Red swordtail (male and female)",
    "Red wagtail swordtail (female)",
    "Swordtail (male)",
    "Selectively bred swordtail"
   ]
  },
  "cory": {
   "aka": [
    "Cory"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Attacks corydoras on the bottom."
    },
    {
     "name": "초록복어",
     "reason": "Predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Threatens their bottom territory."
    },
    {
     "name": "세네갈비치르",
     "reason": "May see corydoras on the bottom as food."
    }
   ],
   "care": "Sharp substrate damages their barbels, so fine sand is best. Change 25% of the water once a week. Clean the tank bottom frequently.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Rot can develop on barbel and fin wounds."
    },
    {
     "id": "injury",
     "note": "Rough substrate wears down or injures their barbels."
    },
    {
     "id": "fungus",
     "note": "Fungal infections can develop from wounds and organic matter on the bottom."
    }
   ],
   "distribution": "South America — the Amazon and Orinoco river basins, including Brazil, Peru, and Colombia (the genus as a whole)",
   "feed": "1-2 times a day · sinking food that reaches the bottom",
   "food": [
    "Sinking food",
    "Frozen bloodworms (chopped finely)",
    "Brine shrimp"
   ],
   "size": "4-7cm",
   "tank": "30L or more",
   "temper": "A peaceful bottom-dwelling species. They become more active when kept in a group of 4 or more.",
   "tip": "A lovable bottom-cleaning species that scoots along the bottom on its belly searching for food. There are very many species.",
   "captions": [
    "Adolfo's corydoras",
    "Corydoras",
    "Pygmy corydoras"
   ]
  },
  "ancistrus": {
   "aka": [
    "Ancistrus",
    "Bristlenose",
    "Longfin ancistrus",
    "Ancistrus",
    "Albino ancistrus"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "초록복어",
     "reason": "Predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    },
    {
     "name": "지브라시클리드",
     "reason": "Requires alkaline water and is aggressive."
    }
   ],
   "care": "They have a habit of gnawing on driftwood, so adding driftwood is good for them. They produce a lot of waste, so changing 25-30% of the water once a week and strong filtration are needed. Be careful, as they will jump out if the tank has no lid.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for rot after territorial fights between males or wounds."
    },
    {
     "id": "injury",
     "note": "Territorial fights can cause wounds to the body and fins."
    }
   ],
   "distribution": "South America — Trinidad and Tobago, Venezuela, Guyana, and northern Brazil (lower Amazon)",
   "feed": "1-2 times a day · sinking food + algae and driftwood",
   "food": [
    "Algae",
    "Driftwood",
    "Sinking food",
    "Blanched vegetables"
   ],
   "size": "10-15cm",
   "tank": "40L or more",
   "temper": "A peaceful bottom-cleaning species. Males can be sensitive about their territory.",
   "tip": "Males grow branched bristles (tentacles) on their snouts. Selectively bred varieties include longfin and albino.",
   "captions": [
    ""
   ]
  },
  "otocinclus": {
   "aka": [
    "Otocinclus",
    "Oto",
    "Otocinclus"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "초록복어",
     "reason": "Predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    },
    {
     "name": "수마트라",
     "reason": "Active and may harass otocinclus."
    }
   ],
   "care": "They cling to the glass with their sucker mouths and graze on algae. If added to a new tank right away, there is no algae and they easily starve, so bring them home only after the tank has fully matured.",
   "commonDiseases": [
    {
     "id": "wasting",
     "note": "If there is not enough algae in a new tank, they starve and lose weight — supplementing with algae and sinking food is key."
    },
    {
     "id": "ich",
     "note": "Ich often appears when new fish are added."
    },
    {
     "id": "injury",
     "note": "If they scrape themselves on the bottom or glass and get wounded, isolate them."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot following wounds."
    }
   ],
   "distribution": "Fast-flowing streams in the Amazon and Orinoco river basins of South America, including Brazil and Peru",
   "feed": "1-2 times a day · a small amount that reaches the bottom + algae",
   "food": [
    "Algae",
    "Sinking flake food",
    "Brine shrimp",
    "Spinach and pumpkin (blanched)"
   ],
   "size": "4-5cm",
   "tank": "20L or more",
   "temper": "A peaceful algae-eating fish. They are more settled when kept in a group of 3-5 or more.",
   "tip": "A small cleaning species that clings to surfaces and eats algae. If algae is scarce, supplement with sinking food and blanched vegetables.",
   "captions": [
    ""
   ]
  },
  "angelfish": {
   "aka": [
    "Silver angelfish",
    "Koi angelfish"
   ],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "As angelfish grow, they may see neon tetras as food."
    },
    {
     "name": "구피",
     "reason": "Chases or eats small species."
    },
    {
     "name": "체리새우",
     "reason": "Eats shrimp."
    },
    {
     "name": "수마트라",
     "reason": "Nips long fins."
    },
    {
     "name": "베타",
     "reason": "Nips long fins, and both are sensitive around each other."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "care": "The tank should be at least 45cm tall for their fins to be comfortable. Change 25-30% of the water once a week and keep the temperature stable at 26-28°C.",
   "commonDiseases": [
    {
     "id": "holehead",
     "note": "Angelfish are vulnerable to hexamita (hole-in-the-head disease) — caused by water-quality and temperature stress."
    },
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Long fins easily rot if nipped or damaged."
    },
    {
     "id": "injury",
     "note": "Pairing and territorial fights can cause wounds."
    }
   ],
   "distribution": "The Amazon River basin in South America (Brazil, Peru, Colombia) — slow water with dense plants",
   "feed": "1-2 times a day · as much as they can eat within 2-3 minutes",
   "food": [
    "Flake food",
    "Frozen bloodworms (chopped finely)",
    "Brine shrimp",
    "High-protein food"
   ],
   "size": "Adults 15cm (20cm+ in height)",
   "tank": "80L or more · a tall tank",
   "temper": "Territorial, and they can eat small species such as neon tetras. Keep them in a spacious tank with species of a similar size.",
   "tip": "Their tall triangular body and long fins are elegant. When a pair forms, they spawn and guard the eggs.",
   "captions": [
    "White angelfish",
    "Koi angelfish",
    "Angelfish",
    "Marble angelfish"
   ]
  },
  "discus": {
   "aka": [],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Active and nips fins, stressing discus."
    },
    {
     "name": "구피",
     "reason": "The discus's high temperature (28-31°C) is a burden for guppies."
    },
    {
     "name": "네온테트라",
     "reason": "They weaken at high temperatures — cardinal tetras are more suitable."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "care": "High temperature (29-31°C) and slightly acidic, soft water are key. Frequent partial water changes (20-30%, 2-3 times a week) and stable filtration are needed.",
   "commonDiseases": [
    {
     "id": "holehead",
     "note": "Discus are especially vulnerable to hexamita (hole-in-the-head disease) — caused by temperature and water-quality stress."
    },
    {
     "id": "flukes",
     "note": "Gill flukes are common and can cause flared gills and rapid breathing."
    },
    {
     "id": "ich",
     "note": "Watch for ich during sudden temperature changes or when adding new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after wounds or fin nipping."
    }
   ],
   "distribution": "Warm, slightly acidic blackwater of the Amazon River in South America (including the Rio Negro and Solimões)",
   "feed": "1-2 times a day · small amounts frequently (high-protein)",
   "food": [
    "Discus-specific food",
    "Frozen bloodworms (chopped finely)",
    "Brine shrimp",
    "High-protein flake food"
   ],
   "size": "12-18cm",
   "tank": "100L or more · 150L+ for a group",
   "temper": "Peaceful but extremely sensitive to temperature and water quality. A group of 6 or more in a spacious tank is ideal.",
   "tip": "An Amazon discus with a disc-shaped body and striking red eyes. Sensitive to tank conditions, so they are difficult for beginners.",
   "captions": [
    "Blue discus",
    "Turquoise giant discus",
    "Heckel blue moon discus",
    "Discus planted tank"
   ]
  },
  "zebradanio": {
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "They prefer cool water, so the temperature does not match tropical fish."
    },
    {
     "name": "네온테트라",
     "reason": "The high temperature is a burden for zebra danios."
    },
    {
     "name": "베타",
     "reason": "The temperature does not match, and they may nip fins."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "care": "They tolerate cool water well and are hardy. They are strong jumpers, so a lid is needed. Change 20% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich easily develops when the temperature drops."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after wounds or fin nipping."
    },
    {
     "id": "velvet",
     "note": "Velvet disease can develop when water quality deteriorates."
    }
   ],
   "distribution": "The Indian subcontinent — rice paddies and streams in eastern India, Bangladesh, and Nepal",
   "feed": "1-2 times a day · as much as they can eat within 2-3 minutes",
   "food": [
    "Flake food",
    "Brine shrimp",
    "Frozen bloodworms (fine)"
   ],
   "size": "4-5cm",
   "tank": "30L or more",
   "temper": "Fast and active swimmers. Be careful when keeping them with long-finned species.",
   "tip": "An active small species with blue stripes. Relatively cold-tolerant, so they can sometimes be kept without a heater.",
   "captions": [
    "Zebra danio",
    "Leopard danio variant",
    "Zebra danio (female)"
   ]
  },
  "harlequin": {
   "aka": [
    "Harlequin",
    "Harlequin rasbora",
    "Harlequin rasbora"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small species as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "They do well in slightly acidic to neutral water in a planted tank. Change 20-25% of the water once a week. Keep the temperature steady.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after fin nipping or wounds."
    }
   ],
   "distribution": "Southeast Asia — peat swamps and blackwater in Thailand, Malaysia, and Indonesia (Sumatra, Borneo)",
   "feed": "1-2 times a day · a small amount",
   "food": [
    "Powdered flake food",
    "Brine shrimp",
    "Frozen bloodworms (fine)"
   ],
   "size": "4-5cm",
   "tank": "30L or more",
   "temper": "A peaceful schooling species. They are more settled in a group of 6 or more.",
   "tip": "Recognizable by the black triangular marking on the rear half of the body. A school swimming through a planted tank looks beautiful.",
   "captions": [
    ""
   ]
  },
  "cherrybarb": {
   "aka": [],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small species as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "care": "They like slightly acidic to neutral water with plants. Change 20-25% of the water once a week and keep the temperature steady.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after fin nipping or wounds."
    },
    {
     "id": "velvet",
     "note": "Vulnerable to velvet disease when water quality deteriorates."
    }
   ],
   "distribution": "Slow streams, rice paddies, and planted areas in southwestern Sri Lanka",
   "feed": "1-2 times a day · a small amount",
   "food": [
    "Flake food",
    "Brine shrimp",
    "Frozen bloodworms (fine)"
   ],
   "size": "4-5cm",
   "tank": "30L or more",
   "temper": "A peaceful schooling species. Males have a stronger red color and defend a small territory.",
   "tip": "Males turn a deep cherry red during breeding or when in good condition.",
   "captions": [
    "Cherry barb (male)",
    "Cherry barb"
   ]
  },
  "apisto": {
   "aka": [],
   "avoid": [
    {
     "name": "다람쥐시클리드",
     "reason": "Cichlids kept together fight fiercely over territory."
    },
    {
     "name": "지브라시클리드",
     "reason": "Their water requirements do not match."
    },
    {
     "name": "인디언복어",
     "reason": "It is aggressive."
    },
    {
     "name": "베타",
     "reason": "They fight over territory near the bottom."
    }
   ],
   "care": "It needs slightly acidic, soft water and hiding places (driftwood, small clay pots). Change 20~25% of the water once a week and keep the temperature steady.",
   "commonDiseases": [
    {
     "id": "holehead",
     "note": "It is sensitive to water quality and stress, so watch for hole-in-the-head disease."
    },
    {
     "id": "ich",
     "note": "Watch for ich after introducing a new fish."
    },
    {
     "id": "finrot",
     "note": "Injuries from territorial fights can become infected and rot."
    }
   ],
   "distribution": "Small tributaries in the Amazon River basin of South America (Brazil, Peru, and Colombia) — the genus as a whole",
   "feed": "1~2 times a day · small amounts",
   "food": [
    "Crushed flake food",
    "Brine shrimp",
    "Frozen bloodworms (chopped finely)",
    "Fine sinking food"
   ],
   "size": "4~7cm",
   "tank": "40L or more",
   "temper": "A small, territorial cichlid. A group of one male with several females is common.",
   "tip": "The male's vivid colors and large fins are its charm. It likes hiding places.",
   "captions": [
    "Apistogramma bitaeniata",
    "Apistogramma macmasteri"
   ]
  },
  "arowana": {
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a large carnivore, so small fish are food."
    },
    {
     "name": "네온테트라",
     "reason": "It sees them as food."
    },
    {
     "name": "체리새우",
     "reason": "It sees them as food."
    },
    {
     "name": "코리도라스",
     "reason": "It may see them as food."
    },
    {
     "name": "플래티",
     "reason": "It sees them as food."
    },
    {
     "name": "실버달러",
     "reason": "The size difference is so large that they feel threatened."
    }
   ],
   "care": "It swims near the surface and often tries to escape or jump, so a heavy lid is essential. Change 30~40% of the water once a week and provide powerful filtration.",
   "commonDiseases": [
    {
     "id": "injury",
     "note": "It often gets injured by jumping in fright and hitting the glass or lid — a lid is essential."
    },
    {
     "id": "ich",
     "note": "Watch for ich after introducing a new fish."
    },
    {
     "id": "finrot",
     "note": "Fin rot can develop at injury sites."
    }
   ],
   "distribution": "The Amazon and Orinoco River basins in South America — a large carnivorous fish that lives near the water's surface",
   "feed": "Once a day · small amounts (high-protein)",
   "food": [
    "Frozen bloodworms",
    "Clams and shrimp",
    "High-protein food",
    "Insects"
   ],
   "size": "60~100cm",
   "tank": "400L or more · large tanks only",
   "temper": "Highly predatory — it sees small fish as food. Keeping it alone is the basic rule.",
   "tip": "A majestic large ornamental fish with silvery scales, long barbels, and an upturned back.",
   "captions": [
    ""
   ]
  },
  "cherryshrimp": {
   "aka": [
    "Cherry",
    "Red Cherry",
    "Cherry shrimp"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "It hunts and eats shrimp as food."
    },
    {
     "name": "초록복어",
     "reason": "It eats shrimp."
    },
    {
     "name": "세네갈비치르",
     "reason": "It eats shrimp."
    },
    {
     "name": "클라운로치",
     "reason": "It sees shrimp as food."
    },
    {
     "name": "요요로치",
     "reason": "It preys on shrimp."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "It harasses shrimp."
    },
    {
     "name": "베타",
     "reason": "It may chase and eat shrimp."
    },
    {
     "name": "엔젤피시",
     "reason": "As it grows, it eats shrimp."
    }
   ],
   "care": "Sensitive to water quality, so add it only to a fully cycled aquarium (water temperature 20~25℃). Copper-based medications and chlorine are lethal. Change 10~20% of the water frequently, and do not leave the tank open, as shrimp jump.",
   "commonDiseases": [
    {
     "id": "ammonia",
     "note": "Extremely sensitive to changes in water quality. Copper-based medications and copper contamination are absolutely forbidden!"
    },
    {
     "id": "fungus",
     "note": "Fungus and bacteria grow on the body when aeration or water quality is poor."
    }
   ],
   "distribution": "A domesticated breed — the wild species Neocaridina davidi comes from clear streams in China and Taiwan. The red cherry is a color variant fixed in Taiwan",
   "feed": "1~2 times a day · very small amounts (only as much as is eaten within 2 minutes; no leftover food)",
   "food": [
    "Shrimp pellets",
    "Fine powdered food",
    "Blanched spinach",
    "Algae"
   ],
   "size": "2~3cm",
   "tank": "10L or more · mini tanks OK",
   "temper": "Peaceful and can live with small fish, but it becomes food for puffers, cichlids, and large tetras.",
   "tip": "A beginner shrimp prized for its red body. A berried female carries eggs under her belly, and once the water is stable, babies appear on their own.",
   "captions": [
    "Cherry shrimp (red cherry)",
    "Yellow shrimp (yellow stripes)",
    "Blue dream shrimp (blue variant)",
    "Choco black shrimp",
    "Red rili shrimp"
   ]
  },
  "dwarfgourami": {
   "aka": [],
   "avoid": [
    {
     "name": "베타",
     "reason": "Both are sensitive about surface territory and fight."
    },
    {
     "name": "수마트라",
     "reason": "It bites fins."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "It is strongly territorial."
    },
    {
     "name": "인디언복어",
     "reason": "It is aggressive."
    }
   ],
   "care": "It rests near the surface and breathes air. Keep water quality and temperature stable, and change 20~25% of the water once a week.",
   "commonDiseases": [
    {
     "id": "finrot",
     "note": "Sensitive to water quality and stress, so fin rot is common."
    },
    {
     "id": "fungus",
     "note": "Water mold grows easily on injured areas."
    },
    {
     "id": "ich",
     "note": "Watch for ich after introducing a new fish."
    },
    {
     "id": "columnaris",
     "note": "In high temperatures or overcrowding, white spots on the mouth and fins can spread quickly."
    }
   ],
   "distribution": "South Asia — India, Pakistan, Bangladesh, and Nepal (the Ganges and Brahmaputra basins)",
   "feed": "1~2 times a day · as much as it eats in 2~3 minutes",
   "food": [
    "Flake food",
    "Frozen bloodworms (chopped finely)",
    "Brine shrimp"
   ],
   "size": "4~5cm",
   "tank": "30L or more",
   "temper": "Peaceful, but males defend their territory during breeding. One male with several females works well.",
   "tip": "The male's red and blue stripes and long pelvic fins are beautiful.",
   "captions": [
    ""
   ]
  },
  "dwarfpuffer": {
   "aka": [
    "Dwarf puffer",
    "Pea puffer"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "The Indian dwarf puffer bites tails and is strongly territorial, so keeping it alone is safest."
    },
    {
     "name": "네온테트라",
     "reason": "It is aggressive."
    },
    {
     "name": "체리새우",
     "reason": "It hunts and eats shrimp as food."
    },
    {
     "name": "애플스네일",
     "reason": "It pecks at and eats snails as food."
    },
    {
     "name": "코리도라스",
     "reason": "It harasses corydoras on the bottom."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "They fight fiercely over territory."
    },
    {
     "name": "인디언복어",
     "reason": "Males fight even with their own kind — keeping a single fish alone is safest."
    }
   ],
   "care": "Its teeth keep growing, so it occasionally needs hard food (snails, shells?). If fed only fish food, its teeth can overgrow. It is sensitive, so keep the temperature and water quality steady.",
   "commonDiseases": [
    {
     "id": "wasting",
     "note": "If it loses weight and energy, suspect wasting disease and isolate it."
    },
    {
     "id": "ich",
     "note": "Watch for ich after introducing a new fish."
    },
    {
     "id": "finrot",
     "note": "In poor water, the fin edges are damaged first."
    }
   ],
   "distribution": "Small rivers and rice paddies in Kerala and Tamil Nadu in southwestern India (east of the Western Ghats)",
   "feed": "1~2 times a day · very small amounts (frozen bloodworms, snails, brine shrimp)",
   "food": [
    "Frozen bloodworms (chopped finely)",
    "Brine shrimp",
    "Small snails",
    "Frozen aquatic insects"
   ],
   "size": "2~3cm",
   "tank": "20L or more · for one fish; 30L+ for several",
   "temper": "Strongly territorial and quick to bite. It is hard to keep with shrimp, snails, or long-finned fish. Keep it alone, or in 30L or more with plenty of hiding places.",
   "tip": "A small, round-bodied puffer with wrinkles on its belly. A miniature puffer that eats frozen bloodworms and brine shrimp well. If it loses weight and energy, suspect wasting disease.",
   "captions": [
    ""
   ]
  },
  "endler": {
   "aka": [
    "Endler's guppy"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "It chases and bites fins."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "It is strongly territorial."
    },
    {
     "name": "인디언복어",
     "reason": "It attacks small fish."
    },
    {
     "name": "초록복어",
     "reason": "It is predatory."
    },
    {
     "name": "세네갈비치르",
     "reason": "It eats small fish."
    }
   ],
   "care": "The same care as guppies. It is more settled in a well-planted aquarium.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Sensitive to temperature changes, so ich often appears right after a water change."
    },
    {
     "id": "velvet",
     "note": "Early velvet disease looks like yellow dust on the body."
    },
    {
     "id": "finrot",
     "note": "If the tail is damaged while males chase each other, fin rot can spread."
    },
    {
     "id": "ammonia",
     "note": "The smaller the tank, the faster the water quality shifts."
    }
   ],
   "distribution": "A very narrow freshwater wetland around Laguna Buena Vista in Campoma, northeastern Venezuela",
   "feed": "1~2 times a day · as much as it eats in 2~3 minutes",
   "food": [
    "Flake food",
    "Brine shrimp",
    "Fine floating food"
   ],
   "size": "2.5~4cm",
   "tank": "20L or more",
   "temper": "Small and peaceful, so it mixes easily with other small fish. It can crossbreed with guppies, so keep it separately if you want a pure line.",
   "tip": "A small livebearer that is smaller and more vividly colored than a guppy. Good for beginners.",
   "captions": [
    "Campoma Endler's livebearer (male)",
    "Cumana black bar Endler's livebearer",
    "El Tigre Endler's livebearer",
    "Tres Picos wild Endler's livebearer"
   ]
  },
  "goldfish": {
   "aka": [
    "Common goldfish"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "Goldfish are coldwater fish at 16~24℃, so their temperature does not match tropical fish."
    },
    {
     "name": "네온테트라",
     "reason": "The temperature difference is large, and small fish may become food."
    },
    {
     "name": "베타",
     "reason": "Their water temperatures do not match."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Their water requirements and temperaments do not match."
    },
    {
     "name": "인디언복어",
     "reason": "It bites tails."
    }
   ],
   "care": "It likes cool water (16~24℃) and does poorly in high temperatures. Provide solid filtration and change 25~30% of the water once a week. Use a lid to prevent escapes.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after introducing a new fish."
    },
    {
     "id": "finrot",
     "note": "If the tail tears, it becomes prone to bacterial infection."
    },
    {
     "id": "flukes",
     "note": "Gill flukes make it open its gills wide and swim slowly."
    },
    {
     "id": "dropsy",
     "note": "If the scales stand up and the belly swells, suspect dropsy and isolate the fish."
    }
   ],
   "distribution": "A domesticated breed — the wild ancestor is the Chinese crucian carp (Carassius auratus) lineage. It has been bred in China for over 1,000 years",
   "feed": "1~2 times a day · as much as it eats in 2~3 minutes",
   "food": [
    "Goldfish flakes",
    "Frozen bloodworms",
    "Blanched vegetables",
    "Tubifex worms"
   ],
   "size": "15~25cm",
   "tank": "60L or more · with plenty of room per fish",
   "temper": "Peaceful, but it produces a lot of waste and nibbles on aquatic plants. Keep it with goldfish of a similar size.",
   "tip": "A common goldfish that swims fast. Its long body needs a large tank.",
   "captions": [
    "Goldfish",
    "Goldfish",
    "Black moor (black goldfish)",
    "Shubunkin (calico goldfish)",
    "Comet goldfish"
   ]
  },
  "greenpuffer": {
   "aka": [
    "Green Spotted Puffer",
    "Green puffer"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is so predatory that tankmates are practically impossible — keep it alone."
    },
    {
     "name": "네온테트라",
     "reason": "It sees them as food."
    },
    {
     "name": "체리새우",
     "reason": "It sees them as food."
    },
    {
     "name": "애플스네일",
     "reason": "It sees snails as food."
    },
    {
     "name": "인디언복어",
     "reason": "Puffers are aggressive even toward each other."
    },
    {
     "name": "초록복어",
     "reason": "Keeping it alone is recommended."
    }
   ],
   "care": "When young it lives in fresh to brackish water, but as it grows it needs water close to seawater. It must wear down its teeth on hard food. Supplement with water fleas and shellfish.",
   "commonDiseases": [
    {
     "id": "wasting",
     "note": "It loses weight easily if its teeth do not wear down properly or food is lacking."
    },
    {
     "id": "ich",
     "note": "Watch for ich after introducing a new fish."
    },
    {
     "id": "finrot",
     "note": "Injuries rot easily under stress from changes in water quality or salinity."
    },
    {
     "id": "ammonia",
     "note": "It has a big appetite and produces a lot of waste, so water quality management is key."
    }
   ],
   "distribution": "Southeast Asia to the Indian Ocean and western Pacific — estuaries, brackish waters, and around coral reefs from Myanmar to Indonesia and the Philippines. Fresh to brackish water when young, close to seawater as an adult",
   "feed": "1~2 times a day · small amounts (frozen bloodworms, brine shrimp, shellfish)",
   "food": [
    "Frozen bloodworms",
    "Brine shrimp",
    "Clams and crustaceans (including shells)",
    "Frozen seafood"
   ],
   "size": "15~20cm",
   "tank": "60L or more · adults need marine/brackish water",
   "temper": "Aggressive with strong teeth, so tankmates are practically impossible. Keeping it alone is recommended.",
   "tip": "Black spots spread over a greenish body, with a characteristically round belly. This species may require a permit or be subject to regulation by the relevant authorities, so check before buying.",
   "captions": [
    ""
   ]
  },
  "honeygourami": {
   "aka": [
    "Honey gourami"
   ],
   "avoid": [
    {
     "name": "베타",
     "reason": "They fight over surface territory."
    },
    {
     "name": "수마트라",
     "reason": "It bites fins."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "It is strongly territorial."
    },
    {
     "name": "인디언복어",
     "reason": "It is aggressive."
    }
   ],
   "care": "A tank lid and hiding places (aquatic plants) are good. Change 20% of the water once a week and keep the temperature at 25~27℃.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after introducing a new fish."
    },
    {
     "id": "finrot",
     "note": "Fin rot can develop from deteriorating water quality or injuries."
    },
    {
     "id": "fungus",
     "note": "Water mold grows easily on injured areas."
    }
   ],
   "distribution": "South Asia — rice paddies and ponds in northeastern India, Bangladesh, and Nepal",
   "feed": "1~2 times a day · small amounts",
   "food": [
    "Flake food",
    "Brine shrimp",
    "Frozen bloodworms (finely chopped)"
   ],
   "size": "3~4cm",
   "tank": "20L or more",
   "temper": "Peaceful and easy to keep with small fish. Males may fight with each other.",
   "tip": "During breeding or in good condition, the male turns a deep honey-yellow.",
   "captions": [
    "Honey gourami (male)",
    "Red honey gourami variant",
    "Yellow honey gourami variant"
   ]
  },
  "koi": {
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a large pond and big-tank fish, so it does not suit small tropical fish."
    },
    {
     "name": "네온테트라",
     "reason": "It may see them as food."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Their temperature and size do not match."
    },
    {
     "name": "인디언복어",
     "reason": "Their size and temperature do not match."
    }
   ],
   "care": "Water quality management and oxygen supply are important. It can withstand low winter temperatures, but avoid sudden temperature changes and change 20~30% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich develops easily with new fish or sudden temperature changes."
    },
    {
     "id": "flukes",
     "note": "Gill flukes and external parasites make it flare its gills and sometimes jump out of the water."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injuries or biting."
    },
    {
     "id": "dropsy",
     "note": "If the scales stand up, suspect dropsy (pinecone disease) and isolate the fish for examination."
    }
   ],
   "distribution": "A domesticated breed — a bred variety of carp (nishikigoi). Developed in Ojiya, Niigata Prefecture, Japan",
   "feed": "1~2 times a day · as much as it eats in 2~3 minutes",
   "food": [
    "Koi food",
    "Frozen bloodworms",
    "Insects and aquatic creatures",
    "Blanched vegetables"
   ],
   "size": "40~80cm or more",
   "tank": "500L or more · a pond is recommended",
   "temper": "Peaceful, but it grows so large that a home aquarium is unsuitable. Keep it in a group in a pond or a very large tank.",
   "tip": "An ornamental carp whose patterns and colors differ from fish to fish. It is better suited to a pond than an aquarium.",
   "captions": [
    "Koi",
    "Kohaku",
    "Showa",
    "Tancho sanke",
    "Asagi"
   ]
  },
  "oranda": {
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "Goldfish are coldwater fish at 16~24℃, so their temperature does not match tropical fish."
    },
    {
     "name": "네온테트라",
     "reason": "The temperature difference is large, and small fish may become food."
    },
    {
     "name": "베타",
     "reason": "Their water temperatures do not match."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Their water requirements and temperaments do not match."
    },
    {
     "name": "인디언복어",
     "reason": "It bites tails."
    }
   ],
   "care": "The fleshy growth (wen) on its head is vulnerable to bacteria in the water, so the water must be kept clean. Change 25~30% of the water once a week, and avoid high temperatures and polluted water.",
   "commonDiseases": [
    {
     "id": "swimbladder",
     "note": "Orandas often have swim bladder problems because of their streamlined body and head growth (wen)."
    },
    {
     "id": "bloat",
     "note": "Its belly swells easily from overfeeding or constipation."
    },
    {
     "id": "finrot",
     "note": "Its long tail rots easily if bitten or damaged."
    },
    {
     "id": "ich",
     "note": "Watch for ich after introducing a new fish."
    }
   ],
   "distribution": "A domesticated breed — a fancy goldfish variety. The oranda was developed mainly in China",
   "feed": "1~2 times a day · as much as it eats in 2~3 minutes",
   "food": [
    "Goldfish flakes",
    "Frozen bloodworms (chopped finely)",
    "Blanched vegetables"
   ],
   "size": "15~20cm",
   "tank": "60L or more",
   "temper": "Peaceful and slow. Keep it with other large-bodied goldfish.",
   "tip": "A fancy goldfish with a beret-like fleshy growth (wen) on top of its head.",
   "captions": [
    "Orange oranda",
    "Pair of red cap orandas",
    "White-faced oranda",
    "Chocolate oranda"
   ]
  },
  "oscar": {
   "aka": [],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "It is a large carnivore, so small fish are food."
    },
    {
     "name": "구피",
     "reason": "It sees them as food."
    },
    {
     "name": "체리새우",
     "reason": "It sees them as food."
    },
    {
     "name": "코리도라스",
     "reason": "It can eat corydoras on the bottom."
    }
   ],
   "care": "It produces a lot of waste, so powerful filtration and a 30~40% water change once a week are needed. A tank lid is essential.",
   "commonDiseases": [
    {
     "id": "holehead",
     "note": "Oscars are vulnerable to hexamita (hole-in-the-head disease) — holes form on the head when water quality is poor."
    },
    {
     "id": "ich",
     "note": "Watch for ich after introducing a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injuries or biting."
    },
    {
     "id": "ammonia",
     "note": "It has a big appetite and produces a lot of waste, so ammonia rises easily."
    }
   ],
   "distribution": "The Amazon, Orinoco, and Paraná River basins in South America — slow waters and plant-filled swamps",
   "feed": "1~2 times a day · as much as it eats in 2~3 minutes",
   "food": [
    "High-protein food",
    "Frozen bloodworms",
    "Shrimp",
    "Clams"
   ],
   "size": "25~35cm",
   "tank": "200L or more · large",
   "temper": "Strongly territorial with a large mouth, it eats small fish. Keep it only with large tankmates.",
   "tip": "It is intelligent and behaves as if it recognizes its keeper. Its body is dark with orange markings.",
   "captions": [
    "Oscar",
    "Two baby oscars"
   ]
  },
  "pearlscale": {
   "aka": [
    "Pearlscale",
    "Pearl goldfish"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "Goldfish are coldwater fish at 16~24℃, so their temperature does not match tropical fish."
    },
    {
     "name": "네온테트라",
     "reason": "The temperature difference is large, and small fish may become food."
    },
    {
     "name": "베타",
     "reason": "Their water temperatures do not match."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Their water requirements and temperaments do not match."
    },
    {
     "name": "인디언복어",
     "reason": "It bites tails."
    }
   ],
   "care": "Its round belly means weak buoyancy control and digestion. Overfeeding and constipation are common, so feed small amounts often, and avoid temperature changes and high temperatures. Change 25~30% of the water once a week and clean the bottom thoroughly.",
   "commonDiseases": [
    {
     "id": "swimbladder",
     "note": "Swim bladder problems are especially common in the round pearlscale — if it sinks, floats, or flips over, isolate it, fast it, and have it examined."
    },
    {
     "id": "bloat",
     "note": "Its belly swells easily from overfeeding or constipation — feed small amounts often, with soaked food."
    },
    {
     "id": "dropsy",
     "note": "If the scales stand up like a pinecone, it may be dropsy (pinecone disease)."
    },
    {
     "id": "ich",
     "note": "Ich develops easily when the water temperature changes suddenly."
    }
   ],
   "distribution": "A domesticated breed — the pearlscale lineage created in China, a fancy goldfish variety",
   "feed": "1~2 times a day · as much as it eats in 2~3 minutes, do not overfeed",
   "food": [
    "Goldfish flakes",
    "Frozen bloodworms (chopped finely)",
    "Blanched vegetables"
   ],
   "size": "10~15cm",
   "tank": "60L or more · with plenty of room per fish",
   "temper": "Peaceful, but its round body makes it slow, so it is hard to keep with fast-swimming or other species. Keep it quietly with other goldfish.",
   "tip": "An elegant goldfish covered in raised, pearl-like scales. If its belly swells as if about to burst, suspect overfeeding or dropsy first.",
   "captions": [
    "Pearlscale goldfish",
    "Chocolate pearlscale",
    "Ping-pong pearlscale (fry)",
    "Pair of pearlscales"
   ]
  },
  "ram": {
   "aka": [
    "German Blue Ramirezi"
   ],
   "avoid": [
    {
     "name": "다람쥐시클리드",
     "reason": "Cichlids kept together fight fiercely over territory."
    },
    {
     "name": "지브라시클리드",
     "reason": "Their water requirements do not match, and it is aggressive."
    },
    {
     "name": "베타",
     "reason": "They fight over territory in the lower part of the tank."
    },
    {
     "name": "인디언복어",
     "reason": "It is aggressive."
    }
   ],
   "care": "It likes warm water (26~28℃) that is slightly acidic and soft, and it is sensitive to water quality. Introduce it only to a fully cycled aquarium. Change 20~25% of the water once a week.",
   "commonDiseases": [
    {
     "id": "holehead",
     "note": "Rams are vulnerable to hexamita (hole-in-the-head disease) — stress from poor water quality and temperature is the cause."
    },
    {
     "id": "ich",
     "note": "Ich can appear when the water temperature changes suddenly."
    },
    {
     "id": "velvet",
     "note": "It is sensitive to water quality, so velvet disease develops easily."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injuries or biting."
    }
   ],
   "distribution": "The Orinoco River basin in South America — slow-flowing waters on the plains of Venezuela and Colombia",
   "feed": "1~2 times a day · small amounts (high-protein)",
   "food": [
    "Crushed flake food",
    "Brine shrimp",
    "Frozen bloodworms (chopped finely)"
   ],
   "size": "4~5cm",
   "tank": "40L or more",
   "temper": "Fairly peaceful, but it defends its territory during spawning. It can be kept peacefully with small, quiet tankmates.",
   "tip": "Its blue speckles, yellow tones, and red eyes are beautiful. It is easily stressed, so keeping the water quality stable is key.",
   "captions": [
    "Blue ram (male)",
    "Electric blue ram",
    "Gold ram",
    "Blue ram (female)"
   ]
  },
  "ryukin": {
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "Goldfish are coldwater fish at 16~24℃, so their temperature does not match tropical fish."
    },
    {
     "name": "네온테트라",
     "reason": "The temperature difference is large, and small fish may become food."
    },
    {
     "name": "베타",
     "reason": "Their water temperatures do not match."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Their water requirements and temperaments do not match."
    },
    {
     "name": "인디언복어",
     "reason": "It bites tails."
    }
   ],
   "care": "Its defining feature is the hump-like shoulder rising from its back. Change 25~30% of the water once a week, and avoid overfeeding and deteriorating water quality.",
   "commonDiseases": [
    {
     "id": "swimbladder",
     "note": "Swim bladder problems are common in ryukins because of their short, round body and high back."
    },
    {
     "id": "bloat",
     "note": "Its belly swells easily from overfeeding or constipation."
    },
    {
     "id": "ich",
     "note": "Watch for ich after introducing a new fish."
    },
    {
     "id": "finrot",
     "note": "Its long tail rots easily if damaged."
    }
   ],
   "distribution": "A domesticated breed — a fancy goldfish variety. The ryukin was developed in Japan",
   "feed": "1~2 times a day · as much as it eats in 2~3 minutes",
   "food": [
    "Goldfish flakes",
    "Frozen bloodworms (chopped finely)",
    "Blanched vegetables"
   ],
   "size": "12~18cm",
   "tank": "60L or more",
   "temper": "Peaceful, but its round body makes it slow.",
   "tip": "An elegant variety with a sharply raised back and long fins.",
   "captions": [
    "Ryukin",
    "Calico ryukin (female)"
   ]
  },
  "tigerbarb": {
   "aka": [
    "Tiger barb",
    "Sumatra barb"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It chases and bites long tails."
    },
    {
     "name": "베타",
     "reason": "It bites long fins."
    },
    {
     "name": "엔젤피시",
     "reason": "It bites long fins."
    },
    {
     "name": "네온테트라",
     "reason": "It harasses small fish."
    },
    {
     "name": "인디언복어",
     "reason": "It is aggressive."
    }
   ],
   "care": "It needs a tank of 40L or more with plenty of swimming room. Change 25~30% of the water once a week. Under stress or in poor condition, it may rub its body against the bottom or decorations.",
   "commonDiseases": [
    {
     "id": "injury",
     "note": "Playful biting easily damages fins and scales."
    },
    {
     "id": "finrot",
     "note": "Bite wounds can spread into fin rot."
    },
    {
     "id": "ich",
     "note": "Ich appears when the water temperature changes suddenly."
    },
    {
     "id": "velvet",
     "note": "It is vulnerable to velvet disease when water-quality stress builds up."
    }
   ],
   "distribution": "Rivers and lakes of Sumatra and Borneo (Kalimantan) in Indonesia",
   "feed": "1~2 times a day · as much as it eats in 2~3 minutes",
   "food": [
    "Flake food",
    "Frozen bloodworms",
    "Brine shrimp",
    "Plant-based supplements"
   ],
   "size": "5~7cm",
   "tank": "40L or more",
   "temper": "Active and playful, it may chase and bite long-finned fish. Keeping it in a school (6 or more) spreads out the squabbling. Tankmates of a similar size or with sturdy bodies work best.",
   "tip": "The four black vertical stripes on its yellow body resemble a Sumatran tiger's markings. If fin-nipping occurs, isolate the fish or rearrange the tank layout.",
   "captions": [
    ""
   ]
  },
  "whitecloud": {
   "aka": [
    "White Cloud"
   ],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "The water temperature is too high and burdens the white cloud."
    },
    {
     "name": "베타",
     "reason": "Their temperatures do not match, and its temperament is strong."
    },
    {
     "name": "인디언복어",
     "reason": "It is aggressive."
    }
   ],
   "care": "It likes cool water, so high temperatures of 26℃ or above are a burden. It can be kept with guppies in the overlapping 24~25℃ range, but any warmer and the white cloud tires first. Change 20~25% of the water once a week. Clear, oxygen-rich water is best.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich can occur even in cool water, so keep an eye out."
    },
    {
     "id": "finrot",
     "note": "Poor water quality or injuries lead to fin rot."
    },
    {
     "id": "ammonia",
     "note": "Water quality deteriorates rapidly in high temperatures or overcrowding."
    }
   ],
   "distribution": "Clear mountain streams around White Cloud Mountain in Guangdong Province, southern China",
   "feed": "1~2 times a day · small amounts",
   "food": [
    "Crushed flake food",
    "Brine shrimp",
    "Frozen bloodworms (finely chopped)"
   ],
   "size": "3~4cm",
   "tank": "20L or more",
   "temper": "A peaceful schooling fish. It can be kept at room temperature without a heater. It can live with guppies at 24~25℃, where their temperature ranges overlap.",
   "tip": "Native to White Cloud Mountain in China, which is where its name comes from. The cooler the water, the more vivid the red on its fins.",
   "captions": [
    "White cloud mountain minnow adult female",
    "White cloud mountain minnow",
    "White cloud mountain minnow male",
    "Golden white cloud (selectively bred)"
   ]
  },
  "albinocory": {
   "aka": [],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Attacks corys on the bottom."
    },
    {
     "name": "초록복어",
     "reason": "Predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Threatens its bottom territory."
    }
   ],
   "care": "Same care as regular corys. Albino individuals have weak eyes, so avoid strong direct light.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Fin rot can develop at wound sites."
    },
    {
     "id": "injury",
     "note": "Coarse substrate and bright light weaken the barbels and eyes."
    }
   ],
   "distribution": "Aquarium-bred form (albino) — the original bronze cory is from Brazil, Venezuela, and Trinidad and Tobago in South America",
   "feed": "1–2 times a day · sinking food",
   "food": [
    "Sinking food",
    "Frozen bloodworms (finely chopped)",
    "Brine shrimp"
   ],
   "size": "5–7cm",
   "tank": "30L or more",
   "temper": "A peaceful bottom-dwelling fish.",
   "tip": "An albino cory recognizable by its pinkish-white body and red eyes.",
   "captions": [
    "Albino corydoras",
    "Albino corydoras school",
    "Bronze corydoras (wild type)"
   ]
  },
  "amano": {
   "aka": [
    "Yamato Shrimp",
    "Amano Shrimp"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Attacks shrimp."
    },
    {
     "name": "초록복어",
     "reason": "Eats shrimp."
    },
    {
     "name": "세네갈비치르",
     "reason": "Eats shrimp."
    },
    {
     "name": "클라운로치",
     "reason": "Sees shrimp as food."
    },
    {
     "name": "요요로치",
     "reason": "Preys on shrimp."
    },
    {
     "name": "베타",
     "reason": "Chases shrimp."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Harasses shrimp."
    }
   ],
   "care": "Excellent at cleaning up algae and leftover food. Use water with chlorine and copper removed, and change 15–20% once a week. Keep things quiet so they are not disturbed while molting.",
   "commonDiseases": [
    {
     "id": "ammonia",
     "note": "Sensitive to chlorine, copper, and changes in water quality. Add only after the tank has cycled."
    },
    {
     "id": "fungus",
     "note": "Can become infected with bacteria or fungus if the water is warm or water quality is poor."
    }
   ],
   "distribution": "Streams in coastal rivers of Japan, Taiwan, and China — during the breeding season they move down to the sea, where the larvae develop",
   "feed": "1–2 times a day · very small amounts + algae",
   "food": [
    "Algae",
    "Algal growth",
    "Shrimp food",
    "Fine sinking food"
   ],
   "size": "4–5cm",
   "tank": "10L or more",
   "temper": "Peaceful and gets along well with small fish. Do not keep with predatory fish.",
   "tip": "A shrimp with outstanding algae-cleaning ability. Breeding is difficult in freshwater, as the larvae need a saltwater stage after hatching.",
   "captions": [
    ""
   ]
  },
  "bluetang": {
   "aka": [
    "Dory",
    "Regal Blue Tang"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivore that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive, and eats invertebrates."
    },
    {
     "name": "해마",
     "reason": "Slow seahorses become stressed and lose out in competition for food."
    },
    {
     "name": "소형 수조",
     "reason": "Blue tangs reach 25–30cm as adults and need a large tank of at least 500L."
    }
   ],
   "care": "Must be fed seaweed regularly. Provide plenty of swimming space and a tank of 150L or more, keep specific gravity and temperature stable, and change 10–20% of the water twice a week.",
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Blue tangs are very susceptible to marine ich and are vulnerable to stress."
    },
    {
     "id": "velvet",
     "note": "Marine velvet spreads rapidly, so quarantining new fish is especially important."
    },
    {
     "id": "wasting",
     "note": "If it loses weight and its color fades, isolate it and check its nutrition and for parasites."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after wounds or bites."
    }
   ],
   "distribution": "Indo-Pacific — coral reefs from East Africa to Samoa (grows to over 25cm and needs a large tank)",
   "feed": "2–3 times a day · small amounts (with seaweed supplement)",
   "food": [
    "Seaweed (gim/nori)",
    "Marine flakes",
    "Mysis shrimp",
    "Frozen seaweed"
   ],
   "size": "25–30cm",
   "tank": "150L or more · saltwater",
   "temper": "Fairly peaceful, but shows territorial behavior as it grows larger. In an overcrowded tank it can become prone to disease.",
   "tip": "With its blue body and yellow tail, it is often called “Dory.” It is vulnerable to marine ich, so quarantine observation of new fish is recommended.",
   "captions": [
    ""
   ]
  },
  "clownfish": {
   "aka": [
    "Nemo",
    "Clownfish",
    "Ocellaris Clown",
    "Mocha Ocellaris"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivore that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive, and eats invertebrates."
    },
    {
     "name": "발렌티니복어",
     "reason": "Pecks at and eats corals and invertebrates."
    },
    {
     "name": "황제엔젤",
     "reason": "As it grows, it may eat anemones and corals."
    },
    {
     "name": "해마",
     "reason": "Seahorses are slow, specialized fish that are difficult to keep together with clownfish."
    }
   ],
   "care": "Saltwater (specific gravity 1.023–1.026) and a hydrometer/refractometer are essential. Change 10–20% of the water every 1–2 weeks, and use biological filtration (live rock). Only add fish to a new tank after it has fully matured/cycled.",
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Clownfish are especially vulnerable to Brooklynella — quarantine and observe new fish for 4–6 weeks; this is essential."
    },
    {
     "id": "velvet",
     "note": "Marine velvet must be caught quickly with isolation and copper medication before it spreads."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after wounds or bites."
    }
   ],
   "distribution": "Tropical coral reefs of the Indian Ocean and western Pacific — from Myanmar to Indonesia, the Philippines, and northern Australia. Lives in symbiosis with anemones",
   "feed": "1–2 times a day · small amounts (only as much as they eat within 2 minutes)",
   "food": [
    "Marine flake food",
    "Mysis shrimp (live food)",
    "Frozen brine shrimp",
    "Marine fish food"
   ],
   "size": "8–10cm",
   "tank": "60L or more · saltwater only",
   "temper": "Territorial, and lives in symbiosis with anemones. A bonded pair will defend its own territory.",
   "tip": "With its orange body and three white stripes, it is often called “Nemo.” It can be kept without an anemone, but having one makes it feel more secure.",
   "captions": [
    "Ocellaris clownfish",
    "Clownfish with anemone",
    "Clownfish among anemone tentacles",
    "Ocellaris clownfish"
   ]
  },
  "clownloach": {
   "aka": [
    "Clown Loach"
   ],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "Small fish are threatened by the size difference."
    },
    {
     "name": "체리새우",
     "reason": "Sees shrimp as food."
    },
    {
     "name": "애플스네일",
     "reason": "Eats snails."
    },
    {
     "name": "구피",
     "reason": "The size difference is too large."
    }
   ],
   "care": "A schooling species, so 3–5 or more is best; keep the water at 26–28°C. A large tank of at least a 4-foot (8-ja) size is needed.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Loaches are especially vulnerable to ich, and treatment can be difficult."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after wounds or bites."
    },
    {
     "id": "whitepoop",
     "note": "If it loses weight and passes white feces, suspect internal parasites."
    }
   ],
   "distribution": "Large rivers of Sumatra and Borneo (Kalimantan), Indonesia",
   "feed": "1–2 times a day · sinking food",
   "food": [
    "Sinking food",
    "Frozen bloodworms",
    "Mussels and clams (finely chopped)",
    "Brine shrimp"
   ],
   "size": "Adults over 30cm",
   "tank": "200L or more · large",
   "temper": "A peaceful schooling fish, but adults grow large. Consider the size difference when keeping with small fish.",
   "tip": "Recognizable by its orange body with three black stripes. It eats snails and can behave a bit like a cichlid as it moves around.",
   "captions": [
    ""
   ]
  },
  "corypanda": {
   "aka": [
    "Panda Cory"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Attacks corys on the bottom."
    },
    {
     "name": "초록복어",
     "reason": "Predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Threatens its bottom territory."
    }
   ],
   "care": "Prefers fine sand or gravel substrate and hiding places (driftwood and rocks). Change 20–25% of the water once a week; high temperatures above 26°C are stressful.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for tail rot after wounds from substrate or bites."
    },
    {
     "id": "injury",
     "note": "Coarse substrate damages the belly and barbels."
    }
   ],
   "distribution": "South America — sandy and gravelly bottoms of the Ucayali River and upper Amazon in Peru",
   "feed": "1–2 times a day · sinking food",
   "food": [
    "Sinking food",
    "Frozen bloodworms (finely chopped)",
    "Brine shrimp"
   ],
   "size": "4–5cm",
   "tank": "30L or more",
   "temper": "A peaceful bottom-dwelling fish. The larger the group, the more secure it feels.",
   "tip": "The black patches around the eyes and at the base of the tail resemble a panda's face. Sensitive to water-quality changes in a new tank.",
   "captions": [
    "Panda corydoras school",
    "Panda corydoras"
   ]
  },
  "ember": {
   "aka": [
    "Ember Tetra"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "베타",
     "reason": "May chase small ember tetras."
    },
    {
     "name": "엔젤피시",
     "reason": "As it grows, it may see them as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Its colors show best in a heavily planted tank. Change 20% of the water once a week; as long as overfeeding is avoided, it is fairly hardy.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Can appear if the water temperature drops after a water change."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after bites or wounds."
    },
    {
     "id": "ammonia",
     "note": "Water quality changes quickly in a small tank."
    }
   ],
   "distribution": "Slow waters and planted areas of the Araguaia River basin in Brazil",
   "feed": "1–2 times a day · small amounts",
   "food": [
    "Powdered flakes",
    "Brine shrimp",
    "Frozen bloodworms (fine)"
   ],
   "size": "2–3cm",
   "tank": "20L or more",
   "temper": "A peaceful small schooling fish. Generally mixes well with small shrimp.",
   "tip": "Its small orange-to-amber body glows. Being so small, it suits a neat planted tank together with fry and shrimp.",
   "captions": [
    ""
   ]
  },
  "fantailgoldfish": {
   "aka": [
    "Fantail",
    "Red Fantail Goldfish"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "Goldfish are coldwater fish (16–24°C), so their temperature needs do not match tropical fish."
    },
    {
     "name": "네온테트라",
     "reason": "The temperature difference is large, and small fish may become food."
    },
    {
     "name": "베타",
     "reason": "Temperature needs do not match."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Water preferences and temperament do not match."
    },
    {
     "name": "인디언복어",
     "reason": "Nips tails."
    }
   ],
   "care": "Cool water and strong filtration, with 25–30% water changes once a week. Adjust the current so the long tail is not damaged.",
   "commonDiseases": [
    {
     "id": "finrot",
     "note": "The long tail rots easily if nipped or damaged."
    },
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "bloat",
     "note": "Prone to a swollen belly from overeating or constipation."
    },
    {
     "id": "swimbladder",
     "note": "If swimming becomes labored or droopy (swim bladder trouble), check the water temperature and amount of food."
    }
   ],
   "distribution": "Aquarium-bred form — a goldfish variety developed in China",
   "feed": "1–2 times a day · only as much as they eat within 2–3 minutes",
   "food": [
    "Goldfish flakes",
    "Frozen bloodworms (finely chopped)",
    "Blanched vegetables"
   ],
   "size": "12–18cm",
   "tank": "60L or more · with generous space per fish",
   "temper": "Peaceful and slow. Keep together with goldfish of a similar size.",
   "tip": "Its soft, double-lobed tail (fantail) spreads like a fan. A representative variety of aquarium-bred goldfish.",
   "captions": [
    "Fantail goldfish (orange)",
    "Fantail goldfish"
   ]
  },
  "galaxyrasbora": {
   "aka": [
    "Celestial Pearl Danio",
    "CPD"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "care": "Prefers cool water (20–24°C). Provide a tank with plenty of plants and hiding places, and change 20% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for tail rot after bites or wounds."
    }
   ],
   "distribution": "Small ponds and wetlands in Shan State, eastern Myanmar",
   "feed": "1–2 times a day · small amounts",
   "food": [
    "Powdered flakes",
    "Frozen bloodworms (fine)",
    "Brine shrimp"
   ],
   "size": "2–3cm",
   "tank": "20L or more",
   "temper": "A peaceful small schooling fish. A group of 6 or more feels more secure.",
   "tip": "White spots scattered like stars across its dark body give it the name “galaxy.” It is also called the celestial pearl danio.",
   "captions": [
    "Galaxy rasbora (male)",
    "Galaxy rasbora"
   ]
  },
  "kuhlioach": {
   "aka": [
    "Kuhli Loach"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "초록복어",
     "reason": "Predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Threatens its bottom territory."
    },
    {
     "name": "세네갈비치르",
     "reason": "Can eat kuhli loaches on the bottom."
    }
   ],
   "care": "Prefers fine sand substrate and hiding places among driftwood and plants. Use a tank lid to prevent escapes, and change 20% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for tail rot after wounds or irritation from the substrate."
    }
   ],
   "distribution": "Java, Indonesia (the original species Pangio kuhlii). “Kuhli loaches” sold for aquariums may also include closely related species from Malaysia and Sumatra",
   "feed": "1–2 times a day · small amounts of sinking food",
   "food": [
    "Sinking food",
    "Frozen bloodworms (fine)",
    "Brine shrimp"
   ],
   "size": "8–10cm",
   "tank": "30L or more",
   "temper": "Peaceful, with a habit of hiding along the bottom. Take care when keeping with large fish.",
   "tip": "A snake-like, elongated body with yellow stripes. With dark areas and hiding places available, it will come out more often.",
   "captions": [
    "Kuhli loach",
    "Kuhli loach (in tank)"
   ]
  },
  "neonrainbow": {
   "aka": [],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "care": "Suits a spacious tank with a gentle current. Change 25% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for rot after fin nipping or wounds."
    },
    {
     "id": "columnaris",
     "note": "If the water is warm and quality is poor, white patches spread over the mouth and fins."
    }
   ],
   "distribution": "Mamberamo River basin in northern New Guinea (Papua, Indonesia)",
   "feed": "1–2 times a day · only as much as they eat within 2–3 minutes",
   "food": [
    "Flakes",
    "Brine shrimp",
    "Frozen bloodworms (finely chopped)"
   ],
   "size": "4–5cm",
   "tank": "40L or more",
   "temper": "An active schooling fish. A group of 6 or more is best.",
   "tip": "A showy rainbowfish with a blue neon body and red fins. Males have deeper body coloration.",
   "captions": [
    ""
   ]
  },
  "parrot": {
   "aka": [
    "Blood Parrot",
    "Blood Parrot Cichlid"
   ],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "Small fish are threatened."
    },
    {
     "name": "구피",
     "reason": "The size difference is too large."
    },
    {
     "name": "체리새우",
     "reason": "Sees them as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "care": "Its mouth is small, so chop large food finely; change 30% of the water once a week and keep the temperature at 26–28°C.",
   "commonDiseases": [
    {
     "id": "holehead",
     "note": "Watch blood parrot cichlids for hexamita and hole-in-the-head disease."
    },
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after wounds or bites."
    },
    {
     "id": "bloat",
     "note": "Its small mouth makes digestion slow, so overfeeding can cause its belly to swell."
    }
   ],
   "distribution": "Aquarium-bred form (hybrid) — a cichlid crossbreed with no natural habitat",
   "feed": "1–2 times a day · only as much as they eat within 2–3 minutes",
   "food": [
    "Flakes",
    "Frozen bloodworms (finely chopped)",
    "Brine shrimp",
    "High-protein food"
   ],
   "size": "15–20cm",
   "tank": "150L or more",
   "temper": "Fairly peaceful but territorial, with a small mouth and slow movements. Needs a spacious tank and hiding places.",
   "tip": "A hybrid recognizable by its round red, orange, or yellow body and parrot-beak-like mouth. Also called “blood parrot.”",
   "captions": [
    "",
    "Blood parrot cichlid",
    "Blood parrot cichlid"
   ]
  },
  "pepperedcory": {
   "aka": [
    "Peppered Cory"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Attacks corys on the bottom."
    },
    {
     "name": "초록복어",
     "reason": "Predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Threatens its bottom territory."
    }
   ],
   "care": "Prefers cooler water (20–24°C). Provide fine sand substrate and change 25% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Rot can develop in barbel and fin wounds."
    },
    {
     "id": "injury",
     "note": "Coarse substrate damages the barbels."
    }
   ],
   "distribution": "Southern Brazil, Uruguay, and Argentina (Paraná River to Río de la Plata basin)",
   "feed": "1–2 times a day · sinking food",
   "food": [
    "Sinking food",
    "Frozen bloodworms (finely chopped)",
    "Brine shrimp"
   ],
   "size": "5–7cm",
   "tank": "30L or more",
   "temper": "Peaceful, and generally mixes well with small fish.",
   "tip": "Fine speckles cover its whole body. If the belly turns unusually red or the speckles disappear, it may be a warning sign.",
   "captions": [
    ""
   ]
  },
  "pygmycory": {
   "aka": [
    "Pygmy Cory"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Attacks corys on the bottom."
    },
    {
     "name": "초록복어",
     "reason": "Predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Threatens its bottom territory."
    }
   ],
   "care": "Can be kept as a group even in a small tank. Provide fine sand substrate and plant cover, and change 20% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after bites or wounds."
    }
   ],
   "distribution": "South America — sandy and gravelly bottoms of the Madeira River (an Amazon tributary) in Brazil",
   "feed": "1–2 times a day · small amounts",
   "food": [
    "Sinking food",
    "Powdered flakes",
    "Frozen bloodworms (fine)"
   ],
   "size": "2–3cm",
   "tank": "20L or more",
   "temper": "A fearless, peaceful small cory. Kept in a group, it swims actively.",
   "tip": "A small cory recognizable by the black horizontal stripe along the middle of its body. It often swims close to the glass.",
   "captions": [
    "Pygmy corydoras",
    "Pygmy corydoras school"
   ]
  },
  "siamalgaeater": {
   "aka": [
    "SAE",
    "Siamese Algae Eater"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "초록복어",
     "reason": "Predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Prefers a mature tank with plenty of algae. It is a strong jumper, so a tank lid is needed. Change 25% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after bites or wounds."
    },
    {
     "id": "ammonia",
     "note": "Because of its size it produces a lot of waste, so ammonia will rise if water changes and filtration are insufficient."
    }
   ],
   "distribution": "Southeast Asia — clear, flowing waters of the Mekong and Chao Phraya river basins",
   "feed": "1–2 times a day · mainly algae",
   "food": [
    "Algae",
    "Blanched vegetables",
    "Plant-based flakes",
    "Sinking food"
   ],
   "size": "12–15cm",
   "tank": "60L or more",
   "temper": "Peaceful, but slightly territorial. Conspecifics may fight in a small tank.",
   "tip": "A cleanup fish that readily eats black beard algae on glass and plants. Also called “SAE.”",
   "captions": [
    "Siamese algae eater",
    "Siamese algae eater"
   ]
  },
  "songsari": {
   "aka": [
    "Medaka"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so its temperature needs (usually 24–28°C) do not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so its temperature needs (usually 24–28°C) do not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so its temperature needs (usually 24–28°C) do not match."
    },
    {
     "name": "큰입배스",
     "reason": "An invasive, ecosystem-disrupting species that must not be kept together with it or released; it preys on small native fish."
    },
    {
     "name": "블루길",
     "reason": "An invasive, ecosystem-disrupting species that must not be kept together with it or released; it competes for food and spawning sites."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it sees this small species as food."
    }
   ],
   "care": "Prefers quiet water with plants and hiding places. Watch for temperature changes and change the water once a week.",
   "careNotes": "Native Korean freshwater fish are vulnerable to high summer temperatures and changes in water quality. Keep them in cool, well-oxygenated water at low stocking density, and never release collected wild fish into a different stream (to avoid genetic and pathogen disruption).",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich easily appears when the temperature drops or when new or wild-caught fish are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rotting starts from the fins."
    },
    {
     "id": "fungus",
     "note": "Water mold easily develops with wounds, falling temperatures, or accumulated organic matter."
    },
    {
     "id": "hypoxia",
     "note": "In summer heat or overcrowding, oxygen runs short and the fish breathe at the surface."
    }
   ],
   "distribution": "Throughout Korea — rice paddies, irrigation channels, ponds, and slow, plant-rich waters",
   "feed": "1–2 times a day · only as much as they eat within 2–3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Plants and attached algae",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "size": "3–4cm total length",
   "tank": "20L or more · small schooling tank",
   "temper": "Fairly peaceful, but wild-caught individuals are sensitive. It is safest to keep them with native Korean species of similar size that share the same temperature and water-quality needs.",
   "tip": "Swims in small schools near the surface. Lays eggs on plants and in rice paddies after transplanting, and is hardy against temperature changes.",
   "captions": [
    "Medaka",
    "Medaka",
    "Medaka"
   ]
  },
  "triangleplaty": {
   "tank": "20L or more",
   "size": "3~5cm",
   "distribution": "Captive-bred — the original Southern Platy (Xiphophorus maculatus) is from southern Mexico, Guatemala, and Belize",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Flakes",
    "Frozen bloodworms",
    "Brine shrimp"
   ],
   "temper": "A peaceful platy variety. It mixes well with peaceful small species.",
   "care": "Same care as a regular platy. The water tends to get dirty after they give birth, so do frequent partial water changes.",
   "tip": "A selectively bred platy whose body markings form a triangle. If an individual looks pale, don't mistake it for poor condition — check its appetite and swimming too.",
   "aka": [
    "Triangle Platy",
    "Triangle Platee",
    "Triangleplaty"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Chases and nips fins."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "초록복어",
     "reason": "Predatory."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "Fin rot can set in after fights or nipping."
    },
    {
     "id": "velvet",
     "note": "Velvet can spread when water quality worsens."
    },
    {
     "id": "bloat",
     "note": "Feed small amounts so their bellies don't swell from overeating."
    }
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "waxplaty": {
   "tank": "20L or more",
   "size": "3~5cm",
   "distribution": "Captive-bred — the original Southern Platy (Xiphophorus maculatus) is from southern Mexico, Guatemala, and Belize",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Flakes",
    "Frozen bloodworms",
    "Brine shrimp"
   ],
   "temper": "Peaceful. Goes well with guppies and mollies.",
   "care": "Change 20~30% of the water 1 time a week. They give birth often, so isolate and watch any fish whose belly swells.",
   "tip": "A selectively bred platy known for its smooth, wax-like sheen. If the belly swells and looks dark inside, work out whether it's overeating, dropsy, or pregnancy.",
   "aka": [
    "Wax Platy",
    "Waxplaty"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Chases and nips fins."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "초록복어",
     "reason": "Predatory."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "Fin rot can set in after fights or nipping."
    },
    {
     "id": "velvet",
     "note": "Velvet can spread when water quality worsens."
    },
    {
     "id": "bloat",
     "note": "Feed small amounts so their bellies don't swell from overeating."
    }
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "mickeyplaty": {
   "tank": "20L or more",
   "size": "3~5cm",
   "distribution": "Captive-bred — the original Southern Platy (Xiphophorus maculatus) is from southern Mexico, Guatemala, and Belize",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Flakes",
    "Frozen bloodworms",
    "Brine shrimp"
   ],
   "temper": "A peaceful schooling fish. Males may chase females, so keep more females than males.",
   "care": "Same as a regular platy. Keep a separate isolation container and breeding box ready so mothers don't die right after giving birth and fry aren't sucked up.",
   "tip": "A variety with 3 black spots near the tail that look like Mickey Mouse's face.",
   "aka": [
    "Mickey Platy",
    "Mickey Mouse Platy"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Chases and nips fins."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "초록복어",
     "reason": "Predatory."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "Fin rot can set in after fights or nipping."
    },
    {
     "id": "velvet",
     "note": "Velvet can spread when water quality worsens."
    },
    {
     "id": "bloat",
     "note": "The belly can swell from overeating or after giving birth."
    }
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "greenneon": {
   "tank": "20L or more",
   "size": "2.5~3.5cm",
   "distribution": "Upper Rio Negro basin in Brazil (an Amazon tributary)",
   "feed": "1~2 times a day · very small amounts",
   "food": [
    "Crushed flakes",
    "Brine shrimp",
    "Fine floating food"
   ],
   "temper": "A peaceful, delicate small fish. Don't keep it with aggressive species.",
   "care": "More sensitive to water quality than the neon tetra. Dark water with aquatic plants and a stable temperature help. Cycle a new tank thoroughly before adding them.",
   "tip": "Its blue stripe is wider than a neon's and it has less red on the belly. It's vulnerable to temperature swings and poor water quality.",
   "aka": [
    "Green Neon Tetra",
    "Green Neon"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spots appear easily when the temperature changes suddenly."
    },
    {
     "id": "velvet",
     "note": "As a delicate small fish, it's especially vulnerable to velvet."
    },
    {
     "id": "wasting",
     "note": "If its color turns dull and it gets thin, isolate it and suspect internal parasites."
    },
    {
     "id": "ammonia",
     "note": "Water-quality shock occurs in a tank that hasn't finished cycling."
    }
   ],
   "captions": [
    ""
   ]
  },
  "rummynose": {
   "tank": "30L or more",
   "size": "4~5cm",
   "distribution": "Upper Rio Negro in Brazil (Amazon basin)",
   "feed": "1~2 times a day · small amounts",
   "food": [
    "Crushed flakes",
    "Brine shrimp",
    "Frozen bloodworms (fine)"
   ],
   "temper": "Peaceful, but more settled in a school. Keep 6~8 or more.",
   "care": "Sensitive to water quality, so take care to avoid shock when adding them to a new tank. If the red on the tip of the nose fades, it can be a sign of poor water or stress.",
   "tip": "Known for its red nose tip and black-and-white striped tail. It's called a 'water-quality indicator fish' because it reflects water conditions so well.",
   "aka": [
    "Rummynose Tetra",
    "Rummy-nose Tetra",
    "Rummynose"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Vulnerable to water-quality damage, so white spots are common when new fish are added."
    },
    {
     "id": "velvet",
     "note": "Velvet appears when water quality deteriorates."
    },
    {
     "id": "ammonia",
     "note": "If the red on the nose tip fades, it's a sign of poor water or stress."
    },
    {
     "id": "wasting",
     "note": "If it loses weight and leaves the school, isolate it and suspect parasites."
    }
   ],
   "captions": [
    ""
   ]
  },
  "penguin": {
   "tank": "30L or more",
   "size": "4~6cm",
   "distribution": "Araguaia to Tocantins river basins in Brazil",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Flakes",
    "Frozen bloodworms (chopped small)",
    "Brine shrimp"
   ],
   "temper": "Very active and may chase and nip long-finned species. Watch for tail nipping when kept with slim, long species like neon tetras. With 5~6 or more, they keep to themselves.",
   "care": "Needs plenty of swimming space. Change 25~30% of the water 1 time a week. If a tail gets torn, isolate the fish to recover.",
   "tip": "Its unique habit of swimming at a diagonal angle looks like a penguin. If tail nipping is frequent, re-examine its tank mates.",
   "aka": [
    "Penguin Tetra"
   ],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "May chase and nip its slim, long fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "commonDiseases": [
    {
     "id": "finrot",
     "note": "Tail nipping and tearing are common and lead to fin rot."
    },
    {
     "id": "ich",
     "note": "White spots appear when the temperature changes suddenly."
    },
    {
     "id": "injury",
     "note": "Long fins are easily nipped and injured."
    }
   ],
   "captions": [
    ""
   ]
  },
  "silvertip": {
   "tank": "30L or more",
   "size": "4~5cm",
   "distribution": "São Francisco River basin in Brazil",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Flakes",
    "Frozen bloodworms (chopped small)",
    "Brine shrimp"
   ],
   "temper": "Males often chase each other and squabble frequently. Keeping several of the same species spreads out the fighting; be careful mixing them with delicate species.",
   "care": "Male aggression grows the smaller the tank. A spacious tank and hiding places (plants, driftwood) are needed.",
   "tip": "The white tips on its fins are the origin of its name. A small tetra with a silver body tinged with yellow.",
   "aka": [
    "Silver Tip",
    "Silver Tip Tetra"
   ],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "Take care mixing with delicate species — male squabbles can lead to bullying."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "commonDiseases": [
    {
     "id": "finrot",
     "note": "If fins are torn in fights between males, fin rot follows."
    },
    {
     "id": "injury",
     "note": "Fight and nipping injuries are common."
    },
    {
     "id": "ich",
     "note": "White spots appear in tanks with large temperature swings."
    }
   ],
   "captions": [
    ""
   ]
  },
  "blackwidow": {
   "tank": "30L or more",
   "size": "4~6cm",
   "distribution": "South America — Paraguay, southern Brazil, and northern Argentina (Paraná River basin)",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Flakes",
    "Frozen bloodworms",
    "Brine shrimp"
   ],
   "temper": "Lively and hardy. It may nip species with long, slim fins, so take care.",
   "care": "Highly adaptable and easy for beginners. Change 25% of the water 1 time a week. Its body is round and large, so it feels cramped if the tank is too small.",
   "tip": "Known for its black body and two black vertical stripes. Also called the black tetra. A selectively bred white variety is the white skirt tetra.",
   "aka": [
    "Black Tetra",
    "Skirt Tetra",
    "Black Widow Tetra",
    "GloFish Tetra",
    "GloFish"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Fin nipping is common."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "네온테트라",
     "reason": "The black widow tetra is lively and may nip neon tetra tails."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "In poor water, the fin tips turn white and split."
    },
    {
     "id": "ammonia",
     "note": "Its round, large body makes it sensitive to water pollution."
    }
   ],
   "captions": [
    "Black Widow Tetra",
    "Black Widow (Skirt) Tetra",
    "Fluorescent (GloFish) tetra variant",
    "Black Tetra"
   ]
  },
  "whiteskirt": {
   "tank": "30L or more",
   "size": "4~6cm",
   "distribution": "Captive-bred (white variant) — the original species is from Paraguay, southern Brazil, and northern Argentina",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Flakes",
    "Frozen bloodworms",
    "Brine shrimp"
   ],
   "temper": "Peaceful and schools well.",
   "care": "Same care as the black widow tetra. Its body looks white, which is easy to mistake for poor water, so check water conditions by the numbers.",
   "tip": "A white selectively bred form of the black widow tetra. Its translucent silvery-white body and black eyes are its charm.",
   "aka": [
    "White Skirt Tetra",
    "Glass Skirt",
    "White Skirt"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Fin nipping is common."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "In poor water, the fin tips split."
    },
    {
     "id": "velvet",
     "note": "Vulnerable to velvet when water quality worsens."
    }
   ],
   "captions": [
    "A school of white skirt tetras (white variant)",
    "The original species (black tetra)"
   ]
  },
  "pristella": {
   "tank": "20L or more",
   "size": "3.5~4.5cm",
   "distribution": "Northern South America — Venezuela, Guyana, the Amazon estuary in Brazil, and the Orinoco River",
   "feed": "1~2 times a day · small amounts",
   "food": [
    "Crushed flakes",
    "Brine shrimp",
    "Frozen bloodworms (fine)"
   ],
   "temper": "Peaceful and hardy. Mixes well with small species and shrimp.",
   "care": "Highly adaptable and easy for beginners. Change 20~25% of the water 1 time a week. If fins are damaged or scales come off, isolate the fish to recover.",
   "tip": "Its body is translucent enough to see the spine through it, and the tips of its dorsal and anal fins have black, white, and yellow markings.",
   "aka": [
    "Pristella",
    "Pristella Tetra",
    "X-ray Tetra"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch out for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "Fin rot can set in after injuries or nipping."
    },
    {
     "id": "fungus",
     "note": "Water mold easily grows on fin injuries."
    },
    {
     "id": "injury",
     "note": "Fins are easily damaged and scales easily come off."
    }
   ],
   "captions": [
    ""
   ]
  },
  "rosybarb": {
   "tank": "40L or more",
   "size": "5~8cm",
   "distribution": "Indian subcontinent — rivers and ponds of Pakistan, India, and Bangladesh",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Flakes",
    "Frozen bloodworms",
    "Brine shrimp",
    "Plant-based food"
   ],
   "temper": "A lively schooling fish. Take care mixing it with long-finned species.",
   "care": "Hardy and tolerates cool water. Change 25% of the water 1 time a week. Keep it in a spacious tank so fins don't get nipped.",
   "tip": "Males develop a stronger rosy red color during breeding season and when in good condition.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "May chase and nip long tails."
    },
    {
     "name": "베타",
     "reason": "May nip long fins."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "네온테트라",
     "reason": "A warm-water tropical fish, so it doesn't suit the cool-water rosy barb."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for rot after fin nipping or injuries."
    },
    {
     "id": "velvet",
     "note": "Velvet can appear when water quality worsens."
    }
   ],
   "captions": [
    ""
   ]
  },
  "pleco": {
   "tank": "120L (2-foot tank) or more · a large tank is essential",
   "size": "30~40cm or more",
   "distribution": "Northern and eastern South America — Venezuela, Guyana, and Brazil (Amazon and Paraná rivers)",
   "feed": "1~2 times a day · sinking food + algae",
   "food": [
    "Algae",
    "Sinking food",
    "Blanched vegetables",
    "Driftwood"
   ],
   "temper": "Peaceful, but large and produces a lot of waste. It may be unsuitable for a tank with small species or fry.",
   "care": "Adults grow to over 30cm, so it's hard to keep one long-term in a small tank. Strong filtration, frequent water changes (30% 1 time a week), and a lid are needed.",
   "tip": "A cleaner fish named for its resemblance to the traditional pipa lute. Its size and waste output are considerable, so think of it as suitable only for large tanks.",
   "aka": [
    "Pleco",
    "Cleaner fish"
   ],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "As the pleco grows, it may see small fish as food."
    },
    {
     "name": "구피",
     "reason": "The size difference is too great."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Even the pleco can be threatened."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch out for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "Fin rot can set in after injuries or nipping."
    },
    {
     "id": "injury",
     "note": "Its large body is easily injured in a small tank."
    },
    {
     "id": "ammonia",
     "note": "It produces a lot of waste, so ammonia rises if filtration and water changes are insufficient."
    }
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "halfbeak": {
   "tank": "20L or more · a tank with a wide surface",
   "size": "4~7cm",
   "distribution": "Southeast Asia — slow surface waters of Myanmar, Thailand, Cambodia, Vietnam, and Indonesia (Sumatra, Java, Borneo)",
   "feed": "1~2 times a day · very small amounts that float on the surface",
   "food": [
    "Fine floating food",
    "Crushed flakes",
    "Small brine shrimp"
   ],
   "temper": "Sensitive, and males fight with their beaks, which can break. Keep it with quiet species, and it's safest to keep only 1 male.",
   "care": "A lid is essential (it lives near the surface and jumps). Very sensitive to changes in water quality and temperature. Change 30% of the water frequently and skim off surface film.",
   "tip": "Known for its streamlined mouth with a long lower jaw. It can injure its beak when startled, so keep it in a quiet environment.",
   "aka": [
    "Halfbeak",
    "Wrestling Halfbeak"
   ],
   "avoid": [
    {
     "name": "베타",
     "reason": "May fight near the surface."
    },
    {
     "name": "수마트라",
     "reason": "Lively and harasses the halfbeak at the surface."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "초록복어",
     "reason": "Predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "commonDiseases": [
    {
     "id": "finrot",
     "note": "Rot easily sets in on beak-fight wounds and other injuries in males."
    },
    {
     "id": "ich",
     "note": "Sensitive to changes in water quality and temperature, so white spots are common."
    },
    {
     "id": "fungus",
     "note": "Water mold can grow on beak and body injuries."
    },
    {
     "id": "injury",
     "note": "Males fight with their beaks and can break them."
    }
   ],
   "captions": [
    "Halfbeak (wild)",
    "Halfbeak (male)",
    "Male and female halfbeaks"
   ]
  },
  "sajica": {
   "tank": "60L or more",
   "size": "8~12cm",
   "distribution": "Central America — middle and lower reaches of rivers in Costa Rica and Panama (Pacific side)",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Flakes",
    "Frozen bloodworms",
    "Brine shrimp",
    "High-protein food"
   ],
   "temper": "A strongly territorial Central American cichlid. It gets along with its own kind and similar-sized fish, while small species are threatened. Divide up territories with a large tank and hiding places (rocks, driftwood).",
   "care": "It jumps and digs, so a sand substrate and a lid are good. Change 30~40% of the water 1 time a week. Isolate fish injured in spawning or territory fights.",
   "tip": "Named for the dark band along its lateral line and its squirrel-like swimming. Its temperament gets rougher in spawning season.",
   "aka": [
    "Squirrel Cichlid",
    "Sajica",
    "Sajica Cichlid"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "Small fish are threatened or become food."
    },
    {
     "name": "네온테트라",
     "reason": "Small fish are threatened."
    },
    {
     "name": "체리새우",
     "reason": "Seen as food."
    },
    {
     "name": "인디언복어",
     "reason": "Territory fights are severe."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spots appear easily when new fish are added or the temperature changes suddenly."
    },
    {
     "id": "finrot",
     "note": "Territory-fight injuries spread into fin rot."
    },
    {
     "id": "injury",
     "note": "Injuries are common from spawning-season and territory fights."
    },
    {
     "id": "holehead",
     "note": "Vulnerable to hole-in-the-head disease (hexamita) when water quality worsens."
    }
   ],
   "captions": [
    ""
   ]
  },
  "zebrambuna": {
   "tank": "60L or more · 100L+ for a group",
   "size": "8~12cm",
   "distribution": "Rocky reefs of Lake Malawi in East Africa",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Flakes",
    "Spirulina food",
    "Frozen bloodworms",
    "Brine shrimp"
   ],
   "temper": "A very strongly territorial Malawi cichlid. You must get the male-to-female ratio and group composition right and provide many hiding places (rocks). Mixing with small species is difficult.",
   "care": "Keep the water alkaline and hard (7.5~8.4). Arrange territories with a sand substrate and change 30% of the water 1 time a week. Isolate fish with torn fins from fighting to recover.",
   "tip": "A colorful African cichlid with blue stripes. Males develop stronger yellow color and bright blotches in breeding season.",
   "aka": [
    "Zebra Cichlid",
    "Zebra Mbuna",
    "Malawi Cichlid"
   ],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "Small fish are targets for attack and predation."
    },
    {
     "name": "구피",
     "reason": "Small fish are threatened."
    },
    {
     "name": "체리새우",
     "reason": "Seen as food."
    },
    {
     "name": "플래티",
     "reason": "The water chemistry (pH 7.5~8.4) doesn't suit it."
    },
    {
     "name": "지브라시클리드",
     "reason": "Territory fights between males are severe — enough females and hiding places are needed."
    }
   ],
   "commonDiseases": [
    {
     "id": "injury",
     "note": "Territory-fight and nipping injuries are common."
    },
    {
     "id": "finrot",
     "note": "Torn fins are easily infected by bacteria."
    },
    {
     "id": "holehead",
     "note": "Watch for hole-in-the-head disease when water quality or nutrition is unbalanced."
    },
    {
     "id": "ich",
     "note": "Watch for white spots after bringing home new fish."
    }
   ],
   "captions": [
    "Zebra Mbuna",
    "Zebra Mbuna (in a tank)",
    "Zebra Mbuna (blue)"
   ]
  },
  "yellowlab": {
   "tank": "60L or more",
   "size": "8~12cm",
   "distribution": "Rocky reefs of Lake Malawi in Africa",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Flakes",
    "Spirulina food",
    "Frozen bloodworms",
    "Brine shrimp"
   ],
   "temper": "Relatively peaceful for a Malawi cichlid, but there are still territory fights. In a small tank, bullying easily leads to injuries.",
   "care": "Keep the water alkaline and hard, and change 30% of the water 1 time a week. Provide hiding places and bottom territories, and let injured fish recover in a quiet isolation tank.",
   "tip": "Known for its vivid banana-yellow body. When fins tear, the color often turns cloudy, so check injured areas carefully.",
   "aka": [
    "Banana Cichlid",
    "Yellow Lab",
    "Electric Yellow"
   ],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "Small fish are threatened."
    },
    {
     "name": "구피",
     "reason": "Small fish are threatened."
    },
    {
     "name": "플래티",
     "reason": "The water chemistry (pH 7.5~8.4) doesn't suit it."
    },
    {
     "name": "바나나시클리드",
     "reason": "Territory fights break out if the tank is too small."
    }
   ],
   "commonDiseases": [
    {
     "id": "injury",
     "note": "Territory-fight and nipping injuries are common."
    },
    {
     "id": "finrot",
     "note": "Injured fins turn cloudy in color and rot."
    },
    {
     "id": "holehead",
     "note": "Watch for hole-in-the-head disease when water quality or nutrition is unbalanced."
    },
    {
     "id": "ich",
     "note": "Watch for white spots after bringing home new fish."
    }
   ],
   "captions": [
    "Yellow Lab (Lake Malawi)",
    "Electric Yellow Lab (male)",
    "Electric Yellow Lab",
    "Albino Yellow Lab"
   ]
  },
  "bichir": {
   "tank": "100L or more",
   "size": "25~35cm",
   "distribution": "Africa — sandy, grassy rivers and lakes from West Africa to the Nile basin (Senegal River, Congo River, etc.)",
   "feed": "1 time a day · small amounts (frozen bloodworms, brine shrimp)",
   "food": [
    "Frozen bloodworms",
    "Brine shrimp",
    "High-protein sinking food",
    "Small shrimp and worms"
   ],
   "temper": "Predatory, and small fish look like food. A lid is essential; keep it alone or only with similarly sized species.",
   "care": "It digs and escapes often, so a sand substrate and a heavy lid are essential. Change 30% of the water 1 time a week, with strong filtration.",
   "tip": "A bichir retaining traces of an ancient fish. It crawls along propping itself on its pectoral fins like feet.",
   "aka": [
    "Bichir",
    "Polypterus"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "Predatory, so small fish are seen as food."
    },
    {
     "name": "네온테트라",
     "reason": "Seen as food."
    },
    {
     "name": "체리새우",
     "reason": "Seen as food."
    },
    {
     "name": "코리도라스",
     "reason": "May eat corydoras on the bottom."
    },
    {
     "name": "플래티",
     "reason": "Seen as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch out for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "Fin rot can set in after injuries or nipping."
    },
    {
     "id": "injury",
     "note": "Jumping and digging can injure its body."
    }
   ],
   "captions": [
    ""
   ]
  },
  "neocaridina": {
   "tank": "10L or more",
   "size": "2~3cm",
   "distribution": "East Asia — clear streams and rice paddies in China, Taiwan, Korea, and elsewhere",
   "feed": "1~2 times a day · very small amounts",
   "food": [
    "Shrimp food",
    "Fine powdered food",
    "Algae"
   ],
   "temper": "Peaceful and can be kept with small species. It's the same species as the cherry shrimp, so keeping them together mixes the colors.",
   "care": "Same care as cherry shrimp. Never mix with carnivorous or large species. Use a mini shrimp filter (an intake guard is a must).",
   "tip": "A wild-type Neocaridina, a green-and-gray cleaner shrimp for planted tanks. Even when babies hatch, the population grows if there are no predators.",
   "aka": [
    "Wild Neocaridina"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Catches and eats shrimp as food."
    },
    {
     "name": "초록복어",
     "reason": "Eats shrimp."
    },
    {
     "name": "세네갈비치르",
     "reason": "Eats shrimp."
    },
    {
     "name": "클라운로치",
     "reason": "Sees shrimp as food."
    },
    {
     "name": "요요로치",
     "reason": "Preys on shrimp."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Harasses shrimp."
    },
    {
     "name": "베타",
     "reason": "Chases shrimp."
    },
    {
     "name": "체리새우",
     "reason": "The same species (Neocaridina), so keeping them together mixes the colors."
    }
   ],
   "commonDiseases": [
    {
     "id": "ammonia",
     "note": "Sensitive to water-quality changes, and copper-based medications are absolutely forbidden."
    },
    {
     "id": "fungus",
     "note": "In poor water, white fungus and bacteria grow on the body."
    }
   ],
   "captions": [
    "A group of blue-variant wild Neocaridina shrimp",
    "A berried female (Neocaridina)",
    "Sakura shrimp variant",
    "Orange lily shrimp variant"
   ]
  },
  "applesnail": {
   "tank": "20L or more",
   "size": "3~5cm",
   "distribution": "Captive-bred — the apple snail (Pomacea diffusa) is from the Amazon River basin in South America",
   "feed": "1 time a day · small amounts (leftover food, algae, blanched vegetables)",
   "food": [
    "Algae",
    "Blanched spinach",
    "Sinking food for shrimp/snails",
    "Leftover food"
   ],
   "temper": "A peaceful cleaner snail. It may gnaw on corals and aquatic plants, and climbs to the surface when oxygen is low.",
   "care": "Close the lid tightly (watch for escapes). Climbing above the waterline is a sign of poor water quality. Change 20~25% of the water 1 time a week and avoid copper-based medications.",
   "tip": "A cleaner snail. If the shell dissolves or it floats on the water, suspect poor condition or calcium deficiency.",
   "aka": [
    "Snail",
    "Apple Snail"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Pecks at and eats snails as food."
    },
    {
     "name": "초록복어",
     "reason": "Eats snails."
    },
    {
     "name": "클라운로치",
     "reason": "Sees snails as food."
    },
    {
     "name": "요요로치",
     "reason": "Preys on snails."
    },
    {
     "name": "세네갈비치르",
     "reason": "May eat snails."
    }
   ],
   "commonDiseases": [
    {
     "id": "ammonia",
     "note": "Climbs above the waterline when water quality is poor. Copper-based medications are forbidden."
    }
   ],
   "captions": [
    ""
   ]
  },
  "hornnerite": {
   "tank": "10L or more",
   "size": "1.5~2.5cm",
   "distribution": "Eurasia and the Indo-Pacific — rivers and brackish estuaries of island regions from Japan to the Philippines",
   "feed": "1 time a day · mainly algae (minimal leftover food)",
   "food": [
    "Algae",
    "Algae (film algae)",
    "Sinking food for shrimp and snails"
   ],
   "temper": "Peaceful and eats algae well, making it great for planted tanks. It almost never breeds in freshwater.",
   "care": "It can starve if there's no algae, so put it in a tank with algae. Sensitive to chlorine and copper, so always dechlorinate new water.",
   "tip": "A nerite snail whose shell sprouts little horns is its charm. Popular as a cleaner snail.",
   "aka": [
    "Horned Snail",
    "Horned Nerite",
    "Horned Nerite Snail"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Pecks at and eats snails as food."
    },
    {
     "name": "초록복어",
     "reason": "Eats snails."
    },
    {
     "name": "클라운로치",
     "reason": "Sees snails as food."
    },
    {
     "name": "요요로치",
     "reason": "Preys on snails."
    }
   ],
   "commonDiseases": [
    {
     "id": "ammonia",
     "note": "Sensitive to chlorine and copper, so always dechlorinate new water."
    }
   ],
   "captions": [
    ""
   ]
  },
  "nerite": {
   "tank": "10L or more",
   "size": "2~3cm",
   "distribution": "Rivers and estuaries of Southeast Asia to the western Pacific (Indonesia, Philippines, etc.). Breeding is difficult in freshwater",
   "feed": "1 time a day · algae",
   "food": [
    "Algae",
    "Algae (film algae)",
    "Sinking snail food"
   ],
   "temper": "A peaceful algae-cleaning snail. It sometimes comes out of the water to lay eggs.",
   "care": "Breeding is difficult in freshwater, so population control is easy, and it does well in algae-rich tanks. Maintain water quality and change 20% of the water 1 time a week.",
   "tip": "An algae-cleaning snail with varied stripes on a dark shell. Use a tank lid to prevent escapes.",
   "aka": [
    "Nerite",
    "Nerite Snail"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Pecks at and eats snails as food."
    },
    {
     "name": "초록복어",
     "reason": "Eats snails."
    },
    {
     "name": "클라운로치",
     "reason": "Sees snails as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ammonia",
     "note": "Vulnerable to poor water quality and copper."
    }
   ],
   "captions": [
    ""
   ]
  },
  "yoyoloach": {
   "tank": "60L or more",
   "size": "8~12cm",
   "distribution": "Northern India, Bangladesh, and Pakistan (Ganges to Indus river basins)",
   "feed": "1~2 times a day · sinking food",
   "food": [
    "Sinking food",
    "Frozen bloodworms",
    "Brine shrimp",
    "Snails"
   ],
   "temper": "Peaceful, but preys on snails and small shrimp. It can jump, so a lid is essential.",
   "care": "Hiding places (driftwood, rocks) keep it settled, and keeping a group of 3~5 reduces stress. Change 25% of the water 1 time a week.",
   "tip": "Known for its net-like pattern and lively swimming. Also used for snail cleanup, but take care mixing it with shrimp.",
   "aka": [],
   "avoid": [
    {
     "name": "체리새우",
     "reason": "Preys on small shrimp."
    },
    {
     "name": "애플스네일",
     "reason": "Eats snails."
    },
    {
     "name": "네온테트라",
     "reason": "There's a size difference with small species."
    },
    {
     "name": "인디언복어",
     "reason": "Territory fights are severe."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Loaches are vulnerable to white spots."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injuries or nipping."
    }
   ],
   "captions": [
    ""
   ]
  },
  "lemon": {
   "tank": "30L or more",
   "size": "4~4.5cm",
   "distribution": "Tapajós River basin in Brazil (an Amazon tributary)",
   "feed": "1~2 times a day · small amounts",
   "food": [
    "Crushed flakes",
    "Brine shrimp",
    "Frozen bloodworms (fine)"
   ],
   "temper": "A peaceful schooling fish. 6 or more is best.",
   "care": "Adapts well to water conditions and is fairly hardy. Change 25% of the water 1 time a week and keep the temperature steady.",
   "tip": "Its yellow body and yellow-tipped fins are vivid. The better its condition, the deeper the yellow.",
   "aka": [],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injuries or nipping."
    }
   ],
   "captions": [
    ""
   ]
  },
  "bleedingheart": {
   "tank": "40L or more",
   "size": "5~6cm",
   "distribution": "Upper Amazon River basin in Brazil, Peru, and Colombia",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Flakes",
    "Brine shrimp",
    "Frozen bloodworms (chopped small)"
   ],
   "temper": "Peaceful but large-bodied. A school of 6 or more and a spacious tank are best.",
   "care": "Its dorsal fin is long, so watch for nipping, and the tank should be spacious. Change 25% of the water 1 time a week.",
   "tip": "The red heart-shaped spot behind its gill is the origin of its name. Its tall dorsal fin is elegant.",
   "aka": [],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips its long dorsal fin."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch out for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "If its long dorsal fin is nipped, injuries and rot follow."
    },
    {
     "id": "velvet",
     "note": "Vulnerable to velvet when water quality worsens."
    }
   ],
   "captions": [
    ""
   ]
  },
  "blackphantom": {
   "tank": "30L or more",
   "size": "4~5cm",
   "distribution": "Upper Paraguay to Paraná rivers in southern Brazil",
   "feed": "1~2 times a day · small amounts",
   "food": [
    "Crushed flakes",
    "Brine shrimp",
    "Frozen bloodworms (fine)"
   ],
   "temper": "Males spread their fins to show off and squabble mildly. 6 or more keeps things settled.",
   "care": "Use bright lighting and avoid a dark substrate so its black color shows well. Change 20~25% of the water 1 time a week.",
   "tip": "Its black body and large black dorsal fin look like a flag.",
   "aka": [],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "Rot can set in on injuries from male displays and squabbles."
    }
   ],
   "captions": [
    ""
   ]
  },
  "congo": {
   "tank": "60L or more",
   "size": "6~8cm",
   "distribution": "Middle and upper Congo River in the Democratic Republic of the Congo, Africa (Stanley Pool)",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Flakes",
    "Brine shrimp",
    "Frozen bloodworms (chopped small)"
   ],
   "temper": "A lively schooling fish. A tank suited to its larger size is best.",
   "care": "Needs plenty of swimming space and a school of 6 or more. Change 25% of the water 1 time a week.",
   "tip": "An African tetra whose males have an elegant bluish sheen and long fins.",
   "aka": [],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "Its long fins rot easily if nipped."
    }
   ],
   "captions": [
    ""
   ]
  },
  "silverdollar": {
   "tank": "150L or more · large",
   "size": "12~15cm",
   "distribution": "Amazon River basin in South America — Brazil, Peru, and Guyana (genus Metynnis)",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Flakes",
    "Plant-based food",
    "Blanched vegetables",
    "Frozen bloodworms (chopped small)"
   ],
   "temper": "A peaceful large schooling fish, but it gnaws aquatic plants severely. Use artificial plants and rocks instead of live plants.",
   "care": "Needs a large tank and strong filtration. Change 30% of the water 1 time a week. It may bump into the tank walls when startled, so don't switch the lights on suddenly.",
   "tip": "Known for its flat, round, coin-like silver body. The sight of a school swimming together is striking.",
   "aka": [],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "Small fish are threatened by the size difference."
    },
    {
     "name": "구피",
     "reason": "The size difference is too great."
    },
    {
     "name": "체리새우",
     "reason": "Seen as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spots after bringing home new fish."
    },
    {
     "id": "injury",
     "note": "Easily injured by bumping into glass or walls when startled."
    },
    {
     "id": "finrot",
     "note": "Fin rot can develop on injured areas."
    }
   ],
   "captions": [
    ""
   ]
  },
  "ranchu": {
   "tank": "60L or more",
   "size": "8~12cm",
   "distribution": "Captive-bred — a selectively bred goldfish. The ranchu began in China and was developed in Japan",
   "feed": "1~2 times a day · small amounts, often",
   "food": [
    "Goldfish flakes",
    "Frozen bloodworms (chopped small)",
    "Blanched vegetables"
   ],
   "temper": "Peaceful and a slow swimmer. Don't keep it with fast species.",
   "care": "With no dorsal fin and a round body, its digestion and swimming are weak. Give it sufficient depth rather than shallow water, a clean bottom, and change 25% of the water 1 time a week.",
   "tip": "An Oriental goldfish whose charm is its heart-shaped tail and smooth back line.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "Goldfish are cold-water fish at 16~24℃, so their temperature doesn't match tropical fish."
    },
    {
     "name": "네온테트라",
     "reason": "The temperature difference is large, and small fish can become food."
    },
    {
     "name": "베타",
     "reason": "The temperature doesn't match."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Water chemistry and temperament don't match."
    },
    {
     "name": "인디언복어",
     "reason": "Nips tails."
    }
   ],
   "commonDiseases": [
    {
     "id": "swimbladder",
     "note": "The ranchu has no dorsal fin, so its buoyancy control is weak and swim bladder problems are common."
    },
    {
     "id": "bloat",
     "note": "Its belly easily swells from overeating and constipation."
    },
    {
     "id": "ich",
     "note": "Watch for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for tail rot after injuries or nipping."
    }
   ],
   "captions": [
    "Ranchu",
    "Black ranchu",
    "Blue ranchu",
    "Three ranchu"
   ]
  },
  "comet": {
   "tank": "60L or more",
   "size": "20~30cm",
   "distribution": "Captive-bred — a selectively bred goldfish. The comet is a long-finned variety distributed from the United States",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Goldfish flakes",
    "Frozen bloodworms",
    "Blanched vegetables"
   ],
   "temper": "A fast swimmer that wants plenty of space. Keep it with similarly sized species.",
   "care": "Hardy and likes cool water. Solid filtration, change 25~30% of the water 1 time a week, and a lid to prevent jumping.",
   "tip": "A fast goldfish with a long tail. A variety also commonly kept in ponds.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "Goldfish are cold-water fish at 16~24℃, so their temperature doesn't match tropical fish."
    },
    {
     "name": "네온테트라",
     "reason": "The temperature difference is large, and small fish can become food."
    },
    {
     "name": "베타",
     "reason": "The temperature doesn't match."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Water chemistry and temperament don't match."
    },
    {
     "name": "인디언복어",
     "reason": "Nips tails."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "Its long tail rots easily if nipped or injured."
    },
    {
     "id": "flukes",
     "note": "Gill flukes make it hold its gills open and swim slowly."
    },
    {
     "id": "swimbladder",
     "note": "Buoyancy problems can occur after sudden temperature changes or overeating."
    }
   ],
   "captions": [
    "Comet goldfish",
    "Sarasa comet (fry)",
    "White comet goldfish"
   ]
  },
  "pearlgourami": {
   "tank": "60L or more",
   "size": "8~12cm",
   "distribution": "Southeast Asia — peat swamps of Thailand, Malaysia, and Indonesia (Sumatra, Borneo)",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Flakes",
    "Frozen bloodworms (chopped small)",
    "Brine shrimp",
    "Plant-based supplement"
   ],
   "temper": "Peaceful, but best kept singly or as a pair in a tank suited to its larger size.",
   "care": "Needs a spacious tank and room near the surface. Change 25% of the water 1 time a week and maintain the temperature.",
   "tip": "An elegant gourami with pearl-like sparkling spots all over its body.",
   "aka": [],
   "avoid": [
    {
     "name": "베타",
     "reason": "Fights over surface territory."
    },
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    },
    {
     "name": "네온테트라",
     "reason": "As the pearl gourami grows, it may chase small fish."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injuries or nipping."
    },
    {
     "id": "fungus",
     "note": "Water mold easily grows on injured areas."
    }
   ],
   "captions": [
    "Pearl gourami",
    "Pearl gourami"
   ]
  },
  "threespot": {
   "tank": "60L or more",
   "size": "10~15cm",
   "distribution": "Southeast Asia — slow streams and swamps from Thailand to Vietnam and Indonesia",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Flakes",
    "Frozen bloodworms (chopped small)",
    "Brine shrimp"
   ],
   "temper": "Peaceful but large-bodied, and males are territorial. A large tank and hiding places are needed.",
   "care": "A spacious tank and lid, and change 25% of the water 1 time a week. Keep the temperature at 24~28℃.",
   "tip": "Called 'three spot' for the two spots on its side (the third spot is its eye).",
   "aka": [],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "As it grows, it may see small fish as food."
    },
    {
     "name": "엠버테트라",
     "reason": "May be seen as food."
    },
    {
     "name": "체리새우",
     "reason": "Seen as food."
    },
    {
     "name": "베타",
     "reason": "Fights over surface territory."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injuries or nipping."
    }
   ],
   "captions": [
    "Blue gourami (three spot)",
    "Three spot gourami"
   ]
  },
  "kissinggourami": {
   "tank": "100L or more",
   "size": "15~25cm",
   "distribution": "Southeast Asia — Thailand, Malaysia, and Indonesia (Sumatra, Borneo, Java)",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Flakes",
    "Plant-based food",
    "Blanched vegetables",
    "Frozen bloodworms (chopped small)"
   ],
   "temper": "Peaceful, but males fight by pressing their mouths together. A large tank is needed.",
   "care": "It gnaws plants, so use artificial or tough aquatic plants. Change 30% of the water 1 time a week and maintain the temperature.",
   "tip": "Its puckering, 'kissing' look is the origin of its name.",
   "aka": [],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "The size difference is too great."
    },
    {
     "name": "구피",
     "reason": "The size difference is too great."
    },
    {
     "name": "체리새우",
     "reason": "Seen as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for rot after the kissing behavior or injuries."
    },
    {
     "id": "columnaris",
     "note": "In poor water, white patches can appear around the mouth."
    }
   ],
   "captions": [
    ""
   ]
  },
  "flowerhorn": {
   "tank": "150L or more · alone",
   "size": "25~35cm",
   "distribution": "Captive-bred (hybrid) — an ornamental selectively bred fish created by crossing several cichlid species, with no natural habitat",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "High-protein food",
    "Frozen bloodworms",
    "Brine shrimp",
    "Shrimp"
   ],
   "temper": "Very aggressive, so keeping it alone is the rule. Take care, as it may bump into the glass.",
   "care": "A variety whose forehead hump (kok) grows large. Change 30~40% of the water 1 time a week, keep the temperature high, and strong filtration is needed.",
   "tip": "A hybrid cichlid known for its forehead hump and colorful stripes. Import and distribution regulations may apply domestically.",
   "aka": [],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "Aggressive, so small fish are in danger."
    },
    {
     "name": "구피",
     "reason": "Aggressive."
    },
    {
     "name": "체리새우",
     "reason": "Seen as food."
    },
    {
     "name": "실버달러",
     "reason": "Major territory fights break out."
    },
    {
     "name": "앵무새시클리드",
     "reason": "Territory fights are severe."
    }
   ],
   "commonDiseases": [
    {
     "id": "holehead",
     "note": "Flowerhorns frequently get hexamita and hole-in-the-head disease — water quality and stress management are key."
    },
    {
     "id": "ich",
     "note": "White spots appear when the temperature changes suddenly."
    },
    {
     "id": "injury",
     "note": "Mouth and head injuries are common from territory fights and fighting its own reflection."
    },
    {
     "id": "finrot",
     "note": "Fin rot can develop on injured areas."
    }
   ],
   "captions": [
    ""
   ]
  },
  "severum": {
   "tank": "150L or more",
   "size": "15~20cm",
   "distribution": "Slow waters of the Amazon and Orinoco rivers in South America (Brazil, Venezuela)",
   "feed": "1~2 times a day · as much as they eat within 2~3 minutes",
   "food": [
    "Flakes",
    "Frozen bloodworms",
    "Brine shrimp",
    "Plant-based supplement"
   ],
   "temper": "A relatively peaceful cichlid, but territory fights occur if the tank is too small. It may tear up aquatic plants.",
   "care": "A spacious tank and hiding places (driftwood, rocks), and change 30% of the water 1 time a week. Keep it stable at 26~28℃.",
   "tip": "A South American cichlid with varied vertical stripes and red spots on its body.",
   "aka": [],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "Small fish are threatened."
    },
    {
     "name": "구피",
     "reason": "The size difference is too great."
    },
    {
     "name": "체리새우",
     "reason": "Seen as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "commonDiseases": [
    {
     "id": "holehead",
     "note": "Severums are vulnerable to hexamita (hole-in-the-head disease)."
    },
    {
     "id": "ich",
     "note": "Watch for white spots after bringing home new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injuries or nipping."
    }
   ],
   "captions": [
    ""
   ]
  },
  "yellowtang": {
   "tank": "120L or more · saltwater",
   "size": "15~20cm",
   "distribution": "Central Pacific — coral reefs from Hawaii to the waters around Japan",
   "feed": "2~3 times a day · mainly seaweed",
   "food": [
    "Seaweed",
    "Marine flakes",
    "Nori (dried seaweed)"
   ],
   "temper": "Feeds on plankton and defends its territory. It fights with species of the same family.",
   "care": "Needs a well-matured saltwater tank and plenty of seaweed. Change 10~20% of the water 2 times a week and keep the specific gravity stable.",
   "tip": "Its vivid yellow body makes it a signature saltwater tank fish. Under stress, white spots (marine ich) easily appear.",
   "aka": [
    "Yellow Tang"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivore that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive and eats invertebrates."
    },
    {
     "name": "해마",
     "reason": "The slow seahorse loses out in the competition for food."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Yellow tangs are vulnerable to white spots, so quarantining new fish and keeping water stable are key."
    },
    {
     "id": "velvet",
     "note": "Marine velvet must be caught early with copper medication."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injuries or nipping."
    }
   ],
   "captions": [
    ""
   ]
  },
  "emperor": {
   "tank": "200L or more · saltwater",
   "size": "30~40cm",
   "distribution": "Indo-Pacific — coral reefs from East Africa to Polynesia (adults have teal and yellow stripes, juveniles white and black rings)",
   "feed": "2~3 times a day · small amounts",
   "food": [
    "Sponges and corals (some)",
    "Marine food",
    "Mysis shrimp",
    "Seaweed"
   ],
   "temper": "Territorial, and its juvenile and adult colors differ. Keep it alone in a large tank or with large species.",
   "care": "Its juvenile teal vertical stripes change to yellow horizontal stripes as it grows. Change 10~20% of the water 2 times a week and maintain the specific gravity.",
   "tip": "A large saltwater ornamental fish that is difficult to keep, so it's for advanced keepers.",
   "aka": [],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivore that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive and eats invertebrates."
    },
    {
     "name": "발렌티니복어",
     "reason": "Eats corals and invertebrates."
    },
    {
     "name": "해마",
     "reason": "The size difference and food competition make them incompatible."
    },
    {
     "name": "산호·무척추동물",
     "reason": "Adult emperor angelfish eat corals, sponges, and invertebrates, making them hard to put in a reef tank."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Emperor angelfish are vulnerable to white spots and Brooklynella."
    },
    {
     "id": "velvet",
     "note": "Quarantine and treat marine velvet before it spreads."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injuries or nipping."
    }
   ],
   "captions": [
    ""
   ]
  },
  "coralbeauty": {
   "tank": "80L or more · saltwater",
   "size": "8~10cm",
   "distribution": "Western Pacific and Indian Ocean — coral reefs from Indonesia to Pacific islands",
   "feed": "2~3 times a day · small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen seaweed",
    "Coral polyps (some)"
   ],
   "temper": "Territorial and may fight with other small angelfish. It may gnaw corals, so take care in a reef tank.",
   "care": "Needs holes and hiding places in live rock. Change 10~20% of the water every 1~2 weeks and maintain specific gravity and temperature.",
   "tip": "A small angelfish mixing blue, purple, and orange. It grazes on natural food from live rock.",
   "aka": [
    "Two-spined Angelfish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivore that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive and eats invertebrates."
    },
    {
     "name": "산호",
     "reason": "Dwarf angelfish may peck at coral polyps, so care is needed in a reef tank."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Dwarf angelfish are vulnerable to white spots, so quarantining new fish is important."
    },
    {
     "id": "velvet",
     "note": "Marine velvet spreads rapidly, so early quarantine and treatment are key."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injuries or nipping."
    }
   ],
   "captions": [
    ""
   ]
  },
  "flameangel": {
   "tank": "80L or more · saltwater",
   "size": "8~10cm",
   "distribution": "Central and western Pacific — coral reefs from Hawaii to the Marshall Islands and elsewhere",
   "feed": "2~3 times a day · small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen seaweed"
   ],
   "temper": "Territorial, and in a reef tank it may bother corals.",
   "care": "A tank with many hiding places and stable water quality. Change 10~20% of the water every 1~2 weeks.",
   "tip": "A small angelfish with a vivid orange-red body and black vertical stripes.",
   "aka": [
    "Flame Angelfish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivore that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive and eats invertebrates."
    },
    {
     "name": "산호",
     "reason": "Dwarf angelfish may peck at coral polyps, so care is needed in a reef tank."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Dwarf angelfish are vulnerable to white spots, so quarantining new fish is important."
    },
    {
     "id": "velvet",
     "note": "Marine velvet spreads rapidly, so early quarantine and treatment are key."
    }
   ],
   "captions": [
    ""
   ]
  },
  "mandarin": {
   "tank": "120L or more · live rock essential",
   "size": "6~8cm",
   "distribution": "Western Pacific — coral reefs and rocks of the Philippines, Indonesia, and northern Australia",
   "feed": "Several times a day · mainly live food",
   "food": [
    "Copepods (live)",
    "Amphipods",
    "Mysis shrimp (some individuals)"
   ],
   "temper": "Peaceful but slow, and easily starves when other fish steal its food. Keep it alone or as a pair in a quiet tank.",
   "care": "Long-term keeping is difficult without live copepods and live rock. Put it in a tank with sufficiently mature live rock and change 10~20% of the water 2 times a week.",
   "tip": "Its watercolor-like blue and orange pattern is beautiful, but it's very demanding, so it's for advanced keepers.",
   "aka": [
    "Green Mandarin"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivore that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive and eats invertebrates."
    },
    {
     "name": "옐로탱",
     "reason": "Has a voracious appetite and steals the mandarin's food (copepods)."
    },
    {
     "name": "블루탱",
     "reason": "Swims actively, stressing the slow mandarin."
    }
   ],
   "commonDiseases": [
    {
     "id": "wasting",
     "note": "Mandarins must eat live copepods, so they easily starve and lose weight."
    },
    {
     "id": "marineich",
     "note": "Its thick slime coat makes it less prone to white spots, but quarantining new fish is still basic practice."
    },
    {
     "id": "velvet",
     "note": "It becomes very weak if it catches marine velvet, so quarantine early."
    }
   ],
   "captions": [
    ""
   ]
  },
  "royalgramma": {
   "tank": "60L or more · saltwater",
   "size": "6~8cm",
   "distribution": "Caribbean to the tropical western Atlantic — caves in coral reefs of the Bahamas, Cayman Islands, Belize, and elsewhere",
   "feed": "2~3 times a day · small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "Peaceful but guards its own hiding place. Individuals of the same species may fight, so one is recommended.",
   "care": "Needs a cave-like hiding place and a dark corner. Change 10~20% of the water every 1~2 weeks.",
   "tip": "A small saltwater fish that's purple in front and yellow behind, half and half. It hovers around its hiding place.",
   "aka": [
    "Royal Gramma"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivore that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive and eats invertebrates."
    },
    {
     "name": "블루데빌",
     "reason": "May be bullied by the strongly territorial damsel."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for white spots and Brooklynella after bringing home new fish."
    },
    {
     "id": "velvet",
     "note": "Watch for marine velvet and quarantine new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injuries or nipping."
    }
   ],
   "captions": [
    "Royal Gramma",
    "Royal Gramma",
    "Royal Gramma"
   ]
  },
  "firefish": {
   "tank": "60L or more · saltwater",
   "size": "6~8cm",
   "distribution": "Indo-Pacific — coral reef slopes from East Africa to Hawaii and the Marshall Islands",
   "feed": "2~3 times a day · small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "Peaceful and timid. Don't keep it with aggressive species.",
   "care": "An extremely strong jumper, so a tank lid or mesh is essential. Live-rock hiding places with many holes, and change 10~20% of the water every 1~2 weeks.",
   "tip": "Its arrow-like body, white in front and turning red toward the back, is its charm.",
   "aka": [
    "Fire Goby"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivore that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive and eats invertebrates."
    },
    {
     "name": "블루데빌",
     "reason": "Bullied by the strongly territorial damsel."
    },
    {
     "name": "식스라인뷰라스",
     "reason": "Bullied by the aggressive wrasse."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spots after bringing home new fish."
    },
    {
     "id": "velvet",
     "note": "Vulnerable to marine velvet, so quarantine observation is important."
    }
   ],
   "captions": [
    ""
   ]
  },
  "bluedevil": {
   "tank": "40L or more · saltwater",
   "size": "5~7cm",
   "distribution": "Western Pacific — coral reefs of the Philippines, Indonesia, and northern Australia",
   "feed": "2~3 times a day · small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "Strongly territorial and may bully peaceful species. In a large tank, add it last.",
   "care": "Hardy and good for getting started with saltwater. Change 10~20% of the water every 1~2 weeks.",
   "tip": "Known for its vivid blue body. Small, but strongly territorial.",
   "aka": [
    "Blue Damsel"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivore that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive and eats invertebrates."
    },
    {
     "name": "해마",
     "reason": "The strongly territorial damsel bullies the slow seahorse."
    },
    {
     "name": "흰동가리",
     "reason": "In a small tank, territory fights can break out between them."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spots after bringing home new fish."
    },
    {
     "id": "velvet",
     "note": "Watch for marine velvet and observe in quarantine."
    }
   ],
   "captions": [
    ""
   ]
  },
  "pajama": {
   "tank": "60L or more · saltwater",
   "size": "6~8cm",
   "distribution": "Western Pacific — coral reefs of Indonesia, the Philippines, and Papua New Guinea",
   "feed": "2~3 times a day · small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "Peaceful and active at night. Keeping a group keeps it settled.",
   "care": "A dark hiding place and night lighting (moonlight) are good. Change 10~20% of the water every 1~2 weeks.",
   "tip": "A cute saltwater fish with pajama-like spots and a yellow stripe. Its mouth is large, so it eats small food whole.",
   "aka": [
    "Pajama Cardinalfish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivore that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive and eats invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spots and Brooklynella after bringing home new fish."
    },
    {
     "id": "velvet",
     "note": "Watch for marine velvet."
    }
   ],
   "captions": [
    ""
   ]
  },
  "banggai": {
   "tank": "60L or more · saltwater",
   "size": "5~7cm",
   "distribution": "Shallow coral reefs and seagrass beds of the Banggai Islands in Indonesia (east of Sulawesi)",
   "feed": "2~3 times a day · small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "Peaceful, but males guard territory through the breeding season.",
   "care": "Change 10~20% of the water every 1~2 weeks. Adjust the flow so its long fins aren't damaged.",
   "tip": "A cardinalfish with white spots and stripes on a black body. Famous for males carrying the eggs in their mouths.",
   "aka": [
    "Banggai Cardinalfish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivore that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive and eats invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Banggai cardinals are vulnerable to white spots and Brooklynella, so quarantining new fish is essential."
    },
    {
     "id": "velvet",
     "note": "Watch for marine velvet."
    }
   ],
   "captions": [
    ""
   ]
  },
  "copperband": {
   "tank": "150L or more · live rock recommended",
   "size": "15~20cm",
   "distribution": "Indo-Pacific — coral reefs of Indonesia, the Philippines, northern Australia, and Papua New Guinea",
   "feed": "2~3 times a day · small amounts",
   "food": [
    "Mysis shrimp",
    "Marine flakes",
    "Frozen brine shrimp",
    "Coral polyps (some)"
   ],
   "temper": "Peaceful, but its mouth is slender so it only eats small food. In a reef tank it may bother corals.",
   "care": "Its mouth shape makes adapting to food difficult. Let it find natural food in live rock and change 10~20% of the water 2 times a week.",
   "tip": "A butterflyfish known for its long snout and orange vertical stripes. A popular species for ornamental saltwater tanks.",
   "aka": [],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivore that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive and eats invertebrates."
    },
    {
     "name": "식스라인뷰라스",
     "reason": "May harass the copperband's long snout and fins."
    },
    {
     "name": "산호",
     "reason": "Copperbands may eat tube worms, clams, and coral polyps, so care is needed."
    }
   ],
   "commonDiseases": [
    {
     "id": "wasting",
     "note": "Copperbands have difficulty adapting to food and easily lose weight — food training in quarantine is important."
    },
    {
     "id": "marineich",
     "note": "Butterflyfish are vulnerable to white spots and Brooklynella."
    },
    {
     "id": "velvet",
     "note": "Watch for marine velvet."
    }
   ],
   "captions": [
    ""
   ]
  },
  "heniochus": {
   "tank": "120L or more · saltwater",
   "size": "15~20cm",
   "distribution": "Indo-Pacific — coral reefs and rocky reefs from East Africa to Australia and southern Japan",
   "feed": "2~3 times a day · small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "Peaceful and good kept in a group in a large tank.",
   "care": "Adjust the flow so its long dorsal fin isn't nipped by other fish. Change 10~20% of the water 2 times a week.",
   "tip": "Its black-and-white stripes and flag-like long dorsal fin are striking.",
   "aka": [],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivore that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive and eats invertebrates."
    },
    {
     "name": "산호",
     "reason": "Heniochus may peck at coral polyps, so care is needed in a reef tank."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spots and Brooklynella after bringing home new fish."
    },
    {
     "id": "velvet",
     "note": "Watch for marine velvet."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injuries or nipping."
    }
   ],
   "captions": [
    "Heniochus",
    "Heniochus (longfin bannerfish)"
   ]
  },
  "seahorse": {
   "tank": "60L or more · a dedicated tank is recommended",
   "size": "10~20cm",
   "distribution": "Seagrass beds and coral reefs of temperate to tropical waters worldwide (the genus as a whole). Seahorses generally live staying in one place",
   "feed": "2~3 times a day · live food",
   "food": [
    "Mysis shrimp (live)",
    "Frozen mysis shrimp",
    "Copepods"
   ],
   "temper": "Slow and peaceful. Kept with fast species, its food gets stolen. A dedicated tank is best.",
   "care": "Needs an environment with almost no current and gorgonians or live rock it can hold onto. Temperature 24~25℃, and change 10~20% of the water every 1~2 weeks.",
   "tip": "A saltwater fish famous for males giving birth to the young. Feeding is difficult, so it's for advanced keepers.",
   "aka": [],
   "avoid": [
    {
     "name": "흰동가리",
     "reason": "Seahorses eat slowly and are hard to keep with lively fish — a seahorse-only tank."
    },
    {
     "name": "라이언피시",
     "reason": "Sees seahorses as food."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive."
    },
    {
     "name": "클리너쉬림프",
     "reason": "Shrimp are not usually put in a seahorse-only tank."
    },
    {
     "name": "해마",
     "reason": "Even among seahorses, males may fight, so enough space is needed."
    }
   ],
   "commonDiseases": [
    {
     "id": "wasting",
     "note": "Seahorses must eat live microscopic food, so they waste away quickly if they go hungry."
    },
    {
     "id": "marineich",
     "note": "Seahorses are vulnerable to parasites and bacteria, so always quarantine new individuals."
    },
    {
     "id": "velvet",
     "note": "Marine velvet is dangerous for them, so quarantine early."
    }
   ],
   "captions": [
    ""
   ]
  },
  "lionfish": {
   "tank": "200L or more · alone",
   "size": "30~40cm",
   "distribution": "Indo-Pacific — Indian Ocean to the western Pacific (down to 50m depth). Established as an invasive species in the Caribbean and elsewhere",
   "feed": "1~2 times a day · live food / frozen food",
   "food": [
    "Mysis shrimp",
    "Small shrimp and fish",
    "Frozen food"
   ],
   "temper": "Extremely predatory, and small fish are food. Keeping it alone is the rule, and watch out for its venomous spines.",
   "care": "Its spines are venomous, so take care when handling it or mixing it with others. A large tank and powerful filtration, and change 15~20% of the water every 2 weeks.",
   "tip": "A predatory saltwater fish whose long spines spread like a fan with great majesty. Take care not to be pricked by the spines.",
   "aka": [],
   "avoid": [
    {
     "name": "흰동가리",
     "reason": "Lionfish eat small fish whole."
    },
    {
     "name": "파이어피시",
     "reason": "Seen as food."
    },
    {
     "name": "로얄그람마",
     "reason": "Seen as food."
    },
    {
     "name": "클리너쉬림프",
     "reason": "Sees shrimp as food."
    },
    {
     "name": "페퍼민트쉬림프",
     "reason": "Sees shrimp as food."
    },
    {
     "name": "블루그린크로미스",
     "reason": "Small fish are food."
    },
    {
     "name": "클라운트리거",
     "reason": "Territory fights between aggressive large fish are severe."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spots after bringing home new fish."
    },
    {
     "id": "velvet",
     "note": "Watch for marine velvet."
    }
   ],
   "captions": [
    ""
   ]
  },
  "clowntrigger": {
   "tank": "300L or more · alone",
   "size": "30~50cm",
   "distribution": "Indo-Pacific — coral reefs from the Andaman Sea to Indonesia and the western Pacific",
   "feed": "1~2 times a day · hard food",
   "food": [
    "Clam and crab shells",
    "Shrimp",
    "Frozen seafood"
   ],
   "temper": "Aggressive with strong teeth, so mixing it with most species is difficult. Keep it alone.",
   "care": "It must wear down its teeth on hard food. Difficult for saltwater beginners and needs a large tank. Change 15~20% of the water every 2 weeks.",
   "tip": "A large saltwater fish with colorful white spots and a yellow stripe on a black body.",
   "aka": [],
   "avoid": [
    {
     "name": "흰동가리",
     "reason": "Clown triggerfish are aggressive and eat small fish and invertebrates."
    },
    {
     "name": "클리너쉬림프",
     "reason": "Seen as food."
    },
    {
     "name": "페퍼민트쉬림프",
     "reason": "Seen as food."
    },
    {
     "name": "터보스네일",
     "reason": "Crushes and eats them shell and all."
    },
    {
     "name": "블루그린크로미스",
     "reason": "Small fish are threatened."
    },
    {
     "name": "라이언피시",
     "reason": "Territory fights between large predators are severe."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spots and Brooklynella after bringing home new fish."
    },
    {
     "id": "velvet",
     "note": "Watch for marine velvet."
    },
    {
     "id": "injury",
     "note": "Injuries are common due to its aggressive temperament — isolate it to recover."
    }
   ],
   "captions": [
    ""
   ]
  },
  "chromis": {
   "tank": "60L or more · saltwater",
   "size": "5~7cm",
   "distribution": "Indo-Pacific — coral reefs from the Red Sea to the western Pacific",
   "feed": "2~3 times a day · small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "A peaceful schooling fish. Keeping a group keeps it settled.",
   "care": "The sight of a school swimming together is beautiful. Change 10~20% of the water every 1~2 weeks.",
   "tip": "A small saltwater fish in a pale teal color. It swims in schools around corals.",
   "aka": [
    "Green Chromis Damsel"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivore that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive and eats invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Chromis are especially vulnerable to white spots — quarantining new fish is essential."
    },
    {
     "id": "velvet",
     "note": "Marine velvet spreads quickly, so take care."
    }
   ],
   "captions": [
    ""
   ]
  },
  "sixline": {
   "tank": "60L or more · saltwater",
   "size": "6~8cm",
   "distribution": "Indo-Pacific — coral reefs from the Red Sea to Polynesia",
   "feed": "2~3 times a day · small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "It catches and eats small crustaceans. Take care mixing it with shrimp and small snails.",
   "care": "Live rock with many holes and a tank lid are good. Change 10~20% of the water every 1~2 weeks.",
   "tip": "A small, lively saltwater fish known for its six blue stripes.",
   "aka": [
    "Six Line Wrasse"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivore that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive and eats invertebrates."
    },
    {
     "name": "파이어피시",
     "reason": "The six line wrasse attacks, intimidating or chasing it."
    },
    {
     "name": "해마",
     "reason": "Bullies the slow seahorse."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spots after bringing home new fish."
    },
    {
     "id": "velvet",
     "note": "Watch for marine velvet."
    },
    {
     "id": "finrot",
     "note": "Rot can set in on fight injuries."
    }
   ],
   "captions": [
    ""
   ]
  },
  "foxface": {
   "tank": "150L or more · saltwater",
   "size": "20~25cm",
   "distribution": "Western Pacific — coral reefs of Indonesia, the Philippines, and northeastern Australia (its dorsal fin spines are venomous)",
   "feed": "2~3 times a day · mainly seaweed",
   "food": [
    "Seaweed",
    "Marine flakes",
    "Blanched vegetables",
    "Nori"
   ],
   "temper": "Peaceful, but its dorsal fin has mild venom, so take care when handling it.",
   "care": "It must be fed plenty of seaweed. A tank of 150L or more, and change 10~20% of the water 2 times a week.",
   "tip": "Its yellow body and black face look like a fox. When startled, its body color sometimes turns blotchy.",
   "aka": [
    "Foxface Rabbitfish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivore that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive and eats invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Rabbitfish are vulnerable to white spots, so quarantining new fish is important."
    },
    {
     "id": "velvet",
     "note": "Watch for marine velvet."
    },
    {
     "id": "finrot",
     "note": "Watch for rot after injuries from venomous spine pricks or nipping."
    }
   ],
   "captions": [
    ""
   ]
  },
  "valentini": {
   "tank": "100L or more · saltwater",
   "size": "8~10cm",
   "distribution": "Indo-Pacific — coral reefs and seagrass beds from the Red Sea to the western Pacific",
   "feed": "1~2 times a day · hard food",
   "food": [
    "Clam and crab shells",
    "Shrimp",
    "Marine food",
    "Frozen food"
   ],
   "temper": "Curious like a puffer, and may bother small invertebrates and corals.",
   "care": "It must wear down its teeth on hard food. In a reef tank, watch for damage to corals and snails. Change 10~20% of the water every 1~2 weeks.",
   "tip": "A cute small saltwater puffer with black vertical stripes and horn-shaped spots.",
   "aka": [
    "Saddle Valentini Puffer"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivore that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive and eats invertebrates."
    },
    {
     "name": "클리너쉬림프",
     "reason": "The Valentini puffer bullies or eats shrimp."
    },
    {
     "name": "페퍼민트쉬림프",
     "reason": "Bullies or eats shrimp."
    },
    {
     "name": "터보스네일",
     "reason": "Pecks at and eats snails."
    },
    {
     "name": "산호·무척추동물",
     "reason": "Pecks at and eats coral polyps and invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spots after bringing home new fish."
    },
    {
     "id": "velvet",
     "note": "Watch for marine velvet."
    }
   ],
   "captions": [
    ""
   ]
  },
  "watchman": {
   "tank": "60L or more · saltwater",
   "size": "6~10cm",
   "distribution": "Western Pacific — sandy bottoms of Indonesia, the Philippines, and northern Australia (lives symbiotically with shrimp)",
   "feed": "2~3 times a day · small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "Peaceful, and hides in burrows on the bottom. It may also live symbiotically with a shrimp (tiger pistol shrimp).",
   "care": "Needs a fine coral-sand substrate and holes in live rock. Use a lid to prevent jumping. Change 10~20% of the water every 1~2 weeks.",
   "tip": "A bottom-dwelling goby with a yellow body and blue spots. It digs burrows in the sand and goes inside.",
   "aka": [
    "Watchman goby"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive, and eats invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine ich after adding new specimens."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    }
   ],
   "captions": [
    ""
   ]
  },
  "blenny": {
   "tank": "80L or more · saltwater",
   "size": "10~13cm",
   "distribution": "Indo-Pacific — rocks and coral branches on reefs from the Red Sea to the western Pacific",
   "feed": "2~3 times a day · mainly algae and seaweed",
   "food": [
    "Algae",
    "Seaweed",
    "Marine flakes",
    "Blanched vegetables"
   ],
   "temper": "Territorial, so it may fight with other blennies of the same kind. Peaceful toward other species.",
   "care": "A mature tank with plenty of algae is best. Change 10~20% of the water every 1~2 weeks.",
   "tip": "A cleaner saltwater fish that grazes algae off the glass and live rock.",
   "aka": [
    "Sailfin algae blenny"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive, and eats invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine ich after adding new specimens."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    }
   ],
   "captions": [
    ""
   ]
  },
  "cleanershrimp": {
   "tank": "60L or more · saltwater",
   "size": "4~6cm",
   "distribution": "Indo-Pacific — coral reefs from the Red Sea to the western Pacific (cleans parasites off fish)",
   "feed": "1~2 times a day · small amounts",
   "food": [
    "Marine flakes",
    "Frozen brine shrimp",
    "Mysis shrimp"
   ],
   "temper": "Peaceful, and cleans parasites and wounds on fish. Take care when keeping it with large predatory species.",
   "care": "Copper-based medications are fatal during molting and acclimation. Provide live-rock hiding places, and change 10~20% of the water every 1~2 weeks.",
   "tip": "A symbiotic shrimp that approaches fish and cleans their bodies. It molts repeatedly.",
   "aka": [],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive, and eats invertebrates."
    },
    {
     "name": "발렌티니복어",
     "reason": "The pufferfish harasses or eats shrimp."
    }
   ],
   "commonDiseases": [
    {
     "id": "ammonia",
     "note": "Sensitive to changes in salinity and water quality, and copper-based medications are absolutely prohibited."
    },
    {
     "id": "marineich",
     "note": "Invertebrates are not hosts for marine ich, but they can carry it, so quarantine and observe new specimens."
    }
   ],
   "captions": [
    ""
   ]
  },
  "peppermint": {
   "tank": "40L or more · saltwater",
   "size": "3~5cm",
   "distribution": "Western Atlantic — coral reefs from the Caribbean Sea to the coast of Brazil",
   "feed": "1~2 times a day · small amounts",
   "food": [
    "Marine flakes",
    "Frozen brine shrimp",
    "Mysis shrimp"
   ],
   "temper": "Peaceful, and cleans up algae and detritus. A classic cleaner shrimp for saltwater aquariums.",
   "care": "No copper-based medications. Provide hiding places, and change 10~20% of the water every 1~2 weeks.",
   "tip": "The red stripes on its body look like peppermint. It is also used to clean up Aiptasia (a saltwater parasite).",
   "aka": [],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive, and eats invertebrates."
    },
    {
     "name": "발렌티니복어",
     "reason": "The pufferfish harasses or eats shrimp."
    }
   ],
   "commonDiseases": [
    {
     "id": "ammonia",
     "note": "Sensitive to changes in water quality and salinity, and copper-based medications are absolutely prohibited."
    },
    {
     "id": "marineich",
     "note": "Invertebrates are not hosts for marine ich, but they can carry it, so quarantine and observe them."
    }
   ],
   "captions": [
    ""
   ]
  },
  "turbo": {
   "tank": "40L or more · saltwater",
   "size": "3~5cm",
   "distribution": "Indo-Pacific — coral reefs and rocky reefs of the Indian Ocean and western Pacific (the whole genus)",
   "feed": "1 time a day · algae",
   "food": [
    "Algae",
    "Algae",
    "Seaweed"
   ],
   "temper": "An algae-cleaning snail. Take care when keeping it with large crabs or predatory species.",
   "care": "For cleaning algae in the aquarium. No copper-based medications. Use a tank lid to prevent escapes.",
   "tip": "A saltwater snail with a large spiral shell. It eats algae on the glass and live rock.",
   "aka": [],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive, and eats invertebrates."
    },
    {
     "name": "블루레그헤밋크랩",
     "reason": "The hermit crab may steal the snail's shell."
    },
    {
     "name": "발렌티니복어",
     "reason": "It pecks at and eats snails."
    }
   ],
   "commonDiseases": [
    {
     "id": "ammonia",
     "note": "Sensitive to changes in water quality and salinity, and copper-based medications are absolutely prohibited."
    }
   ],
   "captions": [
    ""
   ]
  },
  "hermit": {
   "tank": "40L or more · saltwater",
   "size": "2~3cm",
   "distribution": "Caribbean Sea — shallow coral reefs and seagrass beds around Florida, the Bahamas, and elsewhere",
   "feed": "1 time a day · detritus and algae",
   "food": [
    "Algae",
    "Detritus",
    "Seaweed"
   ],
   "temper": "A peaceful cleaner crab. It moves between empty shells, changing its home.",
   "care": "It may steal other snails' shells, so add empty shells. No copper-based medications, and change 10~20% of the water every 1~2 weeks.",
   "tip": "A small saltwater hermit crab with attractive blue legs. It cleans up detritus on the bottom.",
   "aka": [],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive, and eats invertebrates."
    },
    {
     "name": "터보스네일",
     "reason": "The hermit crab may steal the snail's shell."
    },
    {
     "name": "발렌티니복어",
     "reason": "It may attack the hermit crab."
    }
   ],
   "commonDiseases": [
    {
     "id": "ammonia",
     "note": "Sensitive to changes in water quality and salinity, and copper-based medications are absolutely prohibited."
    }
   ],
   "captions": [
    ""
   ]
  },
  "anemone": {
   "tank": "100L or more · dedicated lighting required",
   "size": "20~30cm",
   "distribution": "Indo-Pacific — coral reefs from the Indian Ocean to the western Pacific (lives symbiotically with clownfish)",
   "feed": "1~2 times a day · plankton",
   "food": [
    "Plankton",
    "Mysis shrimp",
    "Liquid marine food"
   ],
   "temper": "It can catch and eat fish with its tentacles. It lives symbiotically with clownfish.",
   "care": "Strong lighting (a coral LED) and stable water quality are essential. Add it to a well-established tank, and change 10~20% of the water every 1~2 weeks. No copper medications.",
   "tip": "An ornamental saltwater animal whose tentacle tips swell into round bulbs. It becomes a home for clownfish.",
   "aka": [],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small fish and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "Aggressive, and eats invertebrates."
    },
    {
     "name": "발렌티니복어",
     "reason": "It pecks at and eats corals and anemones."
    },
    {
     "name": "황제엔젤",
     "reason": "It may eat anemones and corals."
    },
    {
     "name": "쿠퍼밴드버터플라이",
     "reason": "It may peck at and eat anemone tentacles."
    },
    {
     "name": "산호",
     "reason": "The anemone stings and damages nearby corals with its tentacles — keep some distance."
    }
   ],
   "commonDiseases": [
    {
     "id": "ammonia",
     "note": "Anemones are very sensitive to changes in water quality and temperature, and to copper medications."
    },
    {
     "id": "hypoxia",
     "note": "If water flow or oxygen is insufficient, it shrivels and detaches."
    }
   ],
   "captions": [
    ""
   ]
  },
  "pirami": {
   "tank": "60L or more",
   "size": "Total length 8~15cm",
   "distribution": "Throughout Korea — the Han River, Nakdong River, Geum River, Seomjin River, and Yeongsan River, east-coast streams, reservoirs, and lakes",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It likes clear, flowing water and a sand-and-gravel bottom. Keep the water temperature from rising, and change 20~30% of the water 1 time a week.",
   "tip": "A classic freshwater fish, familiar by the nickname 'piraemi'. It swims in schools near the surface and is also used as fishing bait.",
   "aka": [
    "Piraemi",
    "Waepirami"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Pale chub",
    "Pale chub",
    "Pale chub"
   ]
  },
  "galgyeoni": {
   "tank": "60L or more",
   "size": "Total length 10~18cm",
   "distribution": "Upper-middle to middle reaches of streams nationwide, with good water quality, flowing water, and gravel-and-sand bottoms",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It likes clear, flowing water and a sand-and-gravel bottom. Keep the water temperature from rising, and change 20~30% of the water 1 time a week.",
   "tip": "Its body is longer than the pale chub's, and the spots above its lateral line are darker. Males take on red nuptial coloration in the spawning season.",
   "aka": [
    "Kawamutsu",
    "Galgeoni"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Specimen kept in an aquarium",
    "Dark chub",
    "Spawning-season male (nuptial coloration)"
   ]
  },
  "chamgalgyeoni": {
   "tank": "60L or more",
   "size": "Total length 10~16cm",
   "distribution": "Clear, fast water in the upper to middle reaches of the Han River, Geum River, Nakdong River, Seomjin River, and Yeongsan River",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It likes clear, flowing water and a sand-and-gravel bottom. Keep the water temperature from rising, and change 20~30% of the water 1 time a week.",
   "tip": "A species endemic to Korea. It is more common further upstream, where the water is clearer and faster than where the dark chub lives.",
   "aka": [
    "Chamgalgeoni"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "AI reference image"
   ]
  },
  "kkeuri": {
   "tank": "120L or more",
   "size": "Total length 15~30cm",
   "distribution": "Middle and lower reaches of the Han River, Geum River, Nakdong River, Seomjin River, and Yeongsan River, and large lakes and reservoirs",
   "feed": "1 time a day or 1 time every 2~3 days · according to its size",
   "food": [
    "Small fish",
    "Shrimp",
    "Tubifex worms",
    "Pieces of frozen fish"
   ],
   "temper": "Strongly carnivorous and predatory, it treats any fish smaller than its mouth as food. Keep it alone or only with predatory fish of the same size class.",
   "care": "It likes clear, flowing water and a sand-and-gravel bottom. Keep the water temperature from rising, and change 20~30% of the water 1 time a week.",
   "tip": "A predatory cyprinid with a large mouth and sharp teeth that chases and eats small fish. In the spawning season it buries its eggs in the sand.",
   "aka": [
    "Samseri"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "AI reference image"
   ]
  },
  "gangjunchi": {
   "tank": "150L or more · large tank",
   "size": "Total length 20~45cm",
   "distribution": "Middle and lower reaches of large rivers — the Han River, Geum River, Nakdong River, Seomjin River, and Yeongsan River — and dam lakes (Daecheongho Lake, Soyangho Lake, etc.)",
   "feed": "1 time a day or 1 time every 2~3 days · according to its size",
   "food": [
    "Small fish",
    "Shrimp",
    "Tubifex worms",
    "Pieces of frozen fish"
   ],
   "temper": "Strongly carnivorous and predatory, it treats any fish smaller than its mouth as food. Keep it alone or only with predatory fish of the same size class.",
   "care": "It likes gentle currents, aquatic plants, and hiding places. Watch out for sudden temperature changes, and change 20~30% of the water 1 time a week.",
   "tip": "A large carnivorous cyprinid with a flat, silvery body. It often leaps out of the water.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    },
    {
     "id": "dropsy",
     "note": "Deteriorating water quality or bacterial infection can make its scales stand up and its belly swell."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Predatory carp",
    "Predatory carp"
   ]
  },
  "salchi": {
   "tank": "60L or more",
   "size": "Total length 8~15cm",
   "distribution": "Middle and lower reaches of the Han River, Geum River, Nakdong River, Yeongsan River, and Seomjin River, and reservoirs",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It likes clear, flowing water and a sand-and-gravel bottom. Keep the water temperature from rising, and change 20~30% of the water 1 time a week.",
   "tip": "Its body is slender, with a sharp serrated edge behind the pelvic fins, so take care when handling it by hand.",
   "aka": [
    "Kalchi"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "AI reference image"
   ]
  },
  "beodeulchi": {
   "tank": "60L or more",
   "size": "Total length 8~15cm",
   "distribution": "Clear, cold flowing water in the upper and middle reaches of streams nationwide, and mountain valleys",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It needs oxygen-rich cold water and a gravel-and-rock bottom. Keep the summer water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Change 20~30% of the water 1 time a week.",
   "tip": "A classic mountain-stream species that likes cold water and oxygen-rich rapids. It weakens when the water temperature exceeds 25℃.",
   "aka": [
    "Songsari (regional name)"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, as the water warms, fungi and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "With wild specimens or poor water quality, a grayish-white mucus (Costia, Trichodina) tends to form on the body surface."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Chinese minnow",
    "Chinese minnow"
   ]
  },
  "beodeulgae": {
   "tank": "60L or more",
   "size": "Total length 10~16cm",
   "distribution": "Cold valleys in the upper reaches of the Han River, Geum River, Nakdong River, and Seomjin River, and east-coast streams",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It needs oxygen-rich cold water and a gravel-and-rock bottom. Keep the summer water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Change 20~30% of the water 1 time a week.",
   "tip": "Its body is thicker than the Chinese minnow's, and its caudal fin is forked. It lives in the upper reaches of cold-water valleys.",
   "aka": [
    "Aburahaya"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, as the water warms, fungi and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "With wild specimens or poor water quality, a grayish-white mucus (Costia, Trichodina) tends to form on the body surface."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "AI reference image"
   ]
  },
  "geumgangmochi": {
   "tank": "45L or more · tank with water flow",
   "size": "Total length 7~12cm",
   "distribution": "The upper Geum River (Geumgang minnow habitat) and some headwater valleys of the Han River and Nakdong River",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It needs oxygen-rich cold water and a gravel-and-rock bottom. Keep the summer water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Change 20~30% of the water 1 time a week.",
   "tip": "Endemic to Korea. It was first discovered in the upper Geum River, which is how it got its name. It lives only in valleys where cold water flows even in summer.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, as the water warms, fungi and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "With wild specimens or poor water quality, a grayish-white mucus (Costia, Trichodina) tends to form on the body surface."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Geumgang minnow"
   ]
  },
  "dongbeodeulgae": {
   "tank": "45L or more · tank with water flow",
   "size": "Total length 8~13cm",
   "distribution": "Mossy swamps, irrigation channels, and slow water in Gangwon, northern Gyeonggi, and parts of the east coast",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It likes gentle currents, aquatic plants, and hiding places. Watch out for sudden temperature changes, and change 20~30% of the water 1 time a week.",
   "tip": "A fat-minnow type that lives in swamps and slow water thick with aquatic plants. It tolerates low-oxygen places well.",
   "aka": [
    "Yachiugui"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    },
    {
     "id": "dropsy",
     "note": "Deteriorating water quality or bacterial infection can make its scales stand up and its belly swell."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Swamp minnow",
    "Swamp minnow",
    "Swamp minnow"
   ]
  },
  "yeonjunmochi": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 6~11cm",
   "distribution": "Cold, clear headwater valleys in Gangwon, northern Gyeongsangbuk-do, and Pyeongan-do (the headwaters of the Han River and Imjin River)",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It needs oxygen-rich cold water and a gravel-and-rock bottom. Keep the summer water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Change 20~30% of the water 1 time a week.",
   "tip": "Endangered wildlife, Class II. It is characterized by a black vertical band continuing along its lateral line and small, dense scales.",
   "aka": [
    "Eurasian pale chub"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Specimens observed or collected in the wild easily sicken from stress and deteriorating water quality. Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, as the water warms, fungi and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "With wild specimens or poor water quality, a grayish-white mucus (Costia, Trichodina) tends to form on the body surface."
    }
   ],
   "careNotes": "⚠️ Legally protected species — designated as endangered wildlife, a natural monument, or the like. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it in nature only. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Eurasian minnow",
    "Eurasian minnow",
    "Eurasian minnow"
   ]
  },
  "bungeo": {
   "tank": "120L or more",
   "size": "Total length 15~30cm",
   "distribution": "Throughout Korea — streams, reservoirs, ponds, and dam lakes",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It likes gentle currents, aquatic plants, and hiding places. Watch out for sudden temperature changes, and change 20~30% of the water 1 time a week.",
   "tip": "A classic freshwater fish that likes slow water and spaces among aquatic plants. It eats organic matter and aquatic insects on muddy bottoms.",
   "aka": [
    "Bungae"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    },
    {
     "id": "dropsy",
     "note": "Deteriorating water quality or bacterial infection can make its scales stand up and its belly swell."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Crucian carp (Japanese subspecies C. a. buergeri), aquarium specimen",
    "Crucian carp"
   ]
  },
  "tteokbungeo": {
   "tank": "120L or more",
   "size": "Total length 20~35cm",
   "distribution": "Introduced from Japan — reservoirs, dam lakes, and large rivers nationwide (the Han River, Geum River, and Nakdong River systems)",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It likes gentle currents, aquatic plants, and hiding places. Watch out for sudden temperature changes, and change 20~30% of the water 1 time a week.",
   "tip": "A crucian carp introduced from Japan, with large, silvery-white scales. It sometimes hybridizes naturally with the crucian carp.",
   "aka": [
    "White crucian carp",
    "Baengnyeon"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    },
    {
     "id": "dropsy",
     "note": "Deteriorating water quality or bacterial infection can make its scales stand up and its belly swell."
    }
   ],
   "careNotes": "An exotic species introduced from Japan. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "White crucian carp"
   ]
  },
  "ingeo": {
   "tank": "200L or more · large tank or pond recommended",
   "size": "Total length 30~60cm or more",
   "distribution": "Throughout Korea — large rivers, lakes, reservoirs, and ponds",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It likes gentle currents, aquatic plants, and hiding places. Watch out for sudden temperature changes, and change 20~30% of the water 1 time a week.",
   "tip": "A large cyprinid with 2 pairs of barbels at the corners of its mouth. It roots around the bottom, eating organic matter and aquatic animals.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    },
    {
     "id": "dropsy",
     "note": "Deteriorating water quality or bacterial infection can make its scales stand up and its belly swell."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Common carp",
    "Common carp (background removed)"
   ]
  },
  "hyangeo": {
   "tank": "150L or more · large tank",
   "size": "Total length 30~50cm",
   "distribution": "A cultured variety — Korean fish farms and reservoirs. An improved farmed variety of the common carp (Cyprinus carpio)",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It likes gentle currents, aquatic plants, and hiding places. Watch out for sudden temperature changes, and change 20~30% of the water 1 time a week.",
   "tip": "An improved carp variety raised at Korean fish farms. Since it is the same common carp (C. carpio) line, this is a common name used to distinguish it from the carp.",
   "aka": [
    "Hyangeo (farmed carp)"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    },
    {
     "id": "dropsy",
     "note": "Deteriorating water quality or bacterial infection can make its scales stand up and its belly swell."
    }
   ],
   "careNotes": "A farmed variety improved from the common carp. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Improved carp variety (mirror carp line)"
   ]
  },
  "nuchi": {
   "tank": "120L or more",
   "size": "Total length 20~40cm",
   "distribution": "Gravel and sand bottoms in the middle and upper reaches of the Han River, Geum River, Nakdong River, Seomjin River, and Yeongsan River",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It likes clear, flowing water and a sand-and-gravel bottom. Keep the water temperature from rising, and change 20~30% of the water 1 time a week.",
   "tip": "It has a long snout and 1 pair of barbels at the corners of its mouth. A species with rough scales, living over gravel bottoms in fast water.",
   "aka": [
    "Baemari"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Barbel steed",
    "Barbel steed",
    "Barbel steed"
   ]
  },
  "chammaja": {
   "tank": "60L or more",
   "size": "Total length 10~18cm",
   "distribution": "Sand and gravel bottoms in the middle reaches of streams nationwide",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It likes clear, flowing water and a sand-and-gravel bottom. Keep the water temperature from rising, and change 20~30% of the water 1 time a week.",
   "tip": "Similar to the barbel steed, but smaller-bodied, with a sharp spine in front of its dorsal fin.",
   "aka": [
    "Maja"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Long-nosed barbel",
    "Long-nosed barbel",
    "Long-nosed barbel"
   ]
  },
  "allangnuchi": {
   "tank": "90L or more",
   "size": "Total length 15~25cm",
   "distribution": "Sand and gravel bottoms in the middle and lower reaches of the Han River, Geum River, Nakdong River, and Yeongsan River",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It likes clear, flowing water and a sand-and-gravel bottom. Keep the water temperature from rising, and change 20~30% of the water 1 time a week.",
   "tip": "Large and small mottled markings scattered along its sides distinguish it from the barbel steed.",
   "aka": [
    "Eolluknuchi"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Spotted barbel",
    "Spotted barbel"
   ]
  },
  "eoreumchi": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 20~30cm",
   "distribution": "Clear, fast gravel streams in the Imjin River, the Han River (the Hongcheon River, etc.), and the upper Geum River",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It needs oxygen-rich cold water and a gravel-and-rock bottom. Keep the summer water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Change 20~30% of the water 1 time a week.",
   "tip": "Natural Monument No. 259 and Endangered, Class II. It has the unique habit of building a spawning mound of gravel in the spawning season (April~May, months 4~5).",
   "aka": [
    "Baneo",
    "Eoreumchigi"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Specimens observed or collected in the wild easily sicken from stress and deteriorating water quality. Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, as the water warms, fungi and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "With wild specimens or poor water quality, a grayish-white mucus (Costia, Trichodina) tends to form on the body surface."
    }
   ],
   "careNotes": "⚠️ Legally protected species — designated as endangered wildlife, a natural monument, or the like. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it in nature only. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Korean doty barbel",
    "Korean doty barbel",
    "Korean doty barbel"
   ]
  },
  "moraemuji": {
   "tank": "60L or more",
   "size": "Total length 10~15cm",
   "distribution": "Sandy bottoms in the middle and lower reaches of streams nationwide",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It needs sinking food and a fine sand-and-gravel bottom. Clean the bottom and change the water so organic matter does not accumulate.",
   "tip": "Its snout is long and points downward, and it digs through the sand looking for food. A sandy bottom is essential.",
   "aka": [
    "Kkaeguri"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "injury",
     "note": "It easily gets injured by bumping into rocks, gravel, or walls, or by jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Gudgeon",
    "Gudgeon"
   ]
  },
  "doenggyeongmochi": {
   "tank": "30L or more · schooling tank",
   "size": "Total length 6~9cm",
   "distribution": "Clear, fast rapids in the upper Han River, Imjin River, and Geum River",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It needs oxygen-rich cold water and a gravel-and-rock bottom. Keep the summer water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Change 20~30% of the water 1 time a week.",
   "tip": "Endemic to Korea. A small species that lives on the sand-and-gravel bottoms of rapids and only where water quality is good.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, as the water warms, fungi and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "With wild specimens or poor water quality, a grayish-white mucus (Costia, Trichodina) tends to form on the body surface."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "AI reference image"
   ]
  },
  "moraejusa": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 7~10cm",
   "distribution": "Clear rapids of the Han River, Geum River, and Imjin River (sand-and-gravel bottoms)",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It needs oxygen-rich cold water and a gravel-and-rock bottom. Keep the summer water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Change 20~30% of the water 1 time a week.",
   "tip": "Endangered wildlife, Class I. It has declined greatly due to stream construction and water pollution, and now lives only in some clear rapids.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Specimens observed or collected in the wild easily sicken from stress and deteriorating water quality. Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, as the water warms, fungi and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "With wild specimens or poor water quality, a grayish-white mucus (Costia, Trichodina) tends to form on the body surface."
    }
   ],
   "careNotes": "⚠️ Legally protected species — designated as endangered wildlife, a natural monument, or the like. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it in nature only. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "AI reference image"
   ]
  },
  "molgae": {
   "tank": "30L or more · schooling tank",
   "size": "Total length 6~10cm",
   "distribution": "Middle and lower reaches of streams flowing into the Yellow Sea and South Sea (the Han River, Geum River, Dongjin River, Yeongsan River, and Nakdong River)",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It likes clear, flowing water and a sand-and-gravel bottom. Keep the water temperature from rising, and change 20~30% of the water 1 time a week.",
   "tip": "Endemic to Korea (a subspecies). Its eyes are large, and two rows of black dotted lines show along its silvery-white sides.",
   "aka": [
    "Nalpiri",
    "Nunjaengi",
    "Ssalgogi",
    "Wangnuni"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Korean slender gudgeon"
   ]
  },
  "ginmolgae": {
   "tank": "30L or more · schooling tank",
   "size": "Total length 7~9cm",
   "distribution": "Streams flowing into the Yellow Sea and South Sea (Gochang, Buan, Wanju, Yangpyeong, Wonju, Jinan, Jinju, Andong, etc.) and reservoirs",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It likes clear, flowing water and a sand-and-gravel bottom. Keep the water temperature from rising, and change 20~30% of the water 1 time a week.",
   "tip": "A subspecies endemic to Korea. Its body is slender and long, and it lives in schools in slow water with many aquatic plants.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Slender gudgeon (Japanese subspecies S. g. gracilis)"
   ]
  },
  "chammolgae": {
   "tank": "30L or more · schooling tank",
   "size": "Total length 7~10cm",
   "distribution": "Middle and lower reaches of the Han River, Geum River, Nakdong River, Seomjin River, and Yeongsan River, and reservoirs",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It likes clear, flowing water and a sand-and-gravel bottom. Keep the water temperature from rising, and change 20~30% of the water 1 time a week.",
   "tip": "Among the slender gudgeons, it is a little larger-bodied and common in calm middle and lower reaches. It spawns on sandy bottoms with some current.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Chanka gudgeon (S. c. tsuchigae)"
   ]
  },
  "waemolgae": {
   "tank": "20L or more · small schooling tank",
   "size": "Total length 4~6cm",
   "distribution": "Swamps, irrigation channels, and still water rich in aquatic plants in parts of Jeollabuk-do, Jeollanam-do, and Gyeongsangnam-do, and on Jeju (originally also distributed in China and Japan)",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It likes gentle currents, aquatic plants, and hiding places. Watch out for sudden temperature changes, and change 20~30% of the water 1 time a week.",
   "tip": "A calm, small-bodied species that lives in quiet water thick with aquatic plants. Its habitat in Korea is very limited.",
   "aka": [
    "Hinamoroko"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    },
    {
     "id": "dropsy",
     "note": "Deteriorating water quality or bacterial infection can make its scales stand up and its belly swell."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Chinese bleak",
    "Chinese bleak",
    "Chinese bleak"
   ]
  },
  "chambungeo": {
   "tank": "45L or more · tank with water flow",
   "size": "Total length 6~11cm",
   "distribution": "Streams, reservoirs, irrigation channels, and ponds nationwide",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It likes gentle currents, aquatic plants, and hiding places. Watch out for sudden temperature changes, and change 20~30% of the water 1 time a week.",
   "tip": "Its mouth is small and points upward, and it eats food drifting near the surface. It spawns by attaching its eggs to aquatic plants.",
   "aka": [
    "Bungeo (regional name)",
    "Morigogi"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    },
    {
     "id": "dropsy",
     "note": "Deteriorating water quality or bacterial infection can make its scales stand up and its belly swell."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Stone moroko",
    "Stone moroko",
    "Stone moroko"
   ]
  },
  "dolgogi": {
   "tank": "45L or more · tank with water flow",
   "size": "Total length 8~13cm",
   "distribution": "Gravel and rock bottoms in the middle reaches of streams nationwide",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It likes clear, flowing water and a sand-and-gravel bottom. Keep the water temperature from rising, and change 20~30% of the water 1 time a week.",
   "tip": "It has a thick black stripe running from behind its eye to the corner of its mouth. It has a habit of hiding under rocks.",
   "aka": [
    "Ttanggogi"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Chekan gudgeon",
    "Chekan gudgeon"
   ]
  },
  "gamdolgogi": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 8~12cm",
   "distribution": "Clear, fast gravel waterways in the upper Geum River (Okcheon, Muju, and Buyeo) and parts of the Han River",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It needs oxygen-rich cold water and a gravel-and-rock bottom. Keep the summer water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Change 20~30% of the water 1 time a week.",
   "tip": "Endangered wildlife, Class I, and endemic to Korea. It has a distinct black vertical band on its body and spawns under rocks in rapids.",
   "aka": [
    "Geomjeonggogi"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Specimens observed or collected in the wild easily sicken from stress and deteriorating water quality. Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, as the water warms, fungi and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "With wild specimens or poor water quality, a grayish-white mucus (Costia, Trichodina) tends to form on the body surface."
    }
   ],
   "careNotes": "⚠️ Legally protected species — designated as endangered wildlife, a natural monument, or the like. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it in nature only. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Black shiner",
    "Black shiner",
    "Black shiner"
   ]
  },
  "ganeundolgogi": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 7~10cm",
   "distribution": "Clear gravel rapids in the Imjin River, the Han River (Namhan River), and the upper Geum River",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It needs oxygen-rich cold water and a gravel-and-rock bottom. Keep the summer water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Change 20~30% of the water 1 time a week.",
   "tip": "Endangered wildlife, Class II, and endemic to Korea. Its body is slender and long, and it lays its eggs under rocks.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Specimens observed or collected in the wild easily sicken from stress and deteriorating water quality. Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, as the water warms, fungi and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "With wild specimens or poor water quality, a grayish-white mucus (Costia, Trichodina) tends to form on the body surface."
    }
   ],
   "careNotes": "⚠️ Legally protected species — designated as endangered wildlife, a natural monument, or the like. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it in nature only. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Slender shiner",
    "Slender shiner",
    "Slender shiner"
   ]
  },
  "swiri": {
   "tank": "60L or more",
   "size": "Total length 10~18cm",
   "distribution": "Clear, fast rapids in the upper to middle reaches of the Han River, Geum River, Nakdong River, Seomjin River, and Yeongsan River",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It needs oxygen-rich cold water and a gravel-and-rock bottom. Keep the summer water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Change 20~30% of the water 1 time a week.",
   "tip": "Endemic to Korea. The teal and golden vertical band along its side is so splendid that it is called 'the fish of Korea'. Cold-water rapids are essential.",
   "aka": [
    "Geumgang saneo"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, as the water warms, fungi and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "With wild specimens or poor water quality, a grayish-white mucus (Costia, Trichodina) tends to form on the body surface."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "AI reference image"
   ]
  },
  "chamswiri": {
   "tank": "60L or more",
   "size": "Total length 10~17cm",
   "distribution": "Clear, fast water in the Seomjin River (the Boseong River, Sunchang, etc.) and parts of the upper Nakdong River",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It needs oxygen-rich cold water and a gravel-and-rock bottom. Keep the summer water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Change 20~30% of the water 1 time a week.",
   "tip": "A species endemic to Korea, newly split from the Korean splendid dace genus in 2015. It resembles the Korean splendid dace, but the vertical band along its side is bluer and narrower.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, as the water warms, fungi and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "With wild specimens or poor water quality, a grayish-white mucus (Costia, Trichodina) tends to form on the body surface."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Greenish dace"
   ]
  },
  "chamjunggogi": {
   "tank": "45L or more · tank with water flow",
   "size": "Total length 8~14cm",
   "distribution": "Middle reaches of streams flowing into the Yellow Sea and South Sea, and lakes (the Han River, Geum River, Mangyeong River, Dongjin River, etc.)",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It likes clear, flowing water and a sand-and-gravel bottom. Keep the water temperature from rising, and change 20~30% of the water 1 time a week.",
   "tip": "A subspecies endemic to Korea. In the spawning season, females reproduce symbiotically by inserting an ovipositor into a mussel and laying eggs there.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Variegated shiner (Japanese subspecies S. v. variegatus), aquarium specimen"
   ]
  },
  "gaksibungeo": {
   "tank": "20L or more · small schooling tank",
   "size": "Total length 4~6cm",
   "distribution": "Streams flowing into the Yellow Sea and South Sea (the Han River, Geum River, Nakdong River, Seomjin River, and Yeongsan River) and reservoirs",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It likes gentle currents, aquatic plants, and hiding places. Watch out for sudden temperature changes, and change 20~30% of the water 1 time a week.",
   "tip": "Endemic to Korea. In the spawning season, males' eyes and caudal fins turn pink and purple. It lays its eggs in freshwater mussels.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    },
    {
     "id": "dropsy",
     "note": "Deteriorating water quality or bacterial infection can make its scales stand up and its belly swell."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Korean rose bitterling",
    "Korean rose bitterling"
   ]
  },
  "huinjulnapjulgae": {
   "tank": "20L or more · small schooling tank",
   "size": "Total length 4~6cm",
   "distribution": "Streams and reservoirs rich in aquatic plants in the Han River, Geum River, Nakdong River, Seomjin River, and Yeongsan River systems",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It likes gentle currents, aquatic plants, and hiding places. Watch out for sudden temperature changes, and change 20~30% of the water 1 time a week.",
   "tip": "In the spawning season, males take on nuptial coloration mixing red and blue hues, and lay eggs by inserting an ovipositor into a mussel.",
   "aka": [
    "Baratanango"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    },
    {
     "id": "dropsy",
     "note": "Deteriorating water quality or bacterial infection can make its scales stand up and its belly swell."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Rose bitterling",
    "Rose bitterling",
    "Rose bitterling"
   ]
  },
  "napjulgae": {
   "tank": "20L or more · small schooling tank",
   "size": "Total length 4~7cm",
   "distribution": "Slow water in North Korea and the Amnok River system, and in the Amur River of China and Russia (rare in South Korea)",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It likes gentle currents, aquatic plants, and hiding places. Watch out for sudden temperature changes, and change 20~30% of the water 1 time a week.",
   "tip": "In the spawning season, a blue line above the male's lateral line is vivid. It has an ovipositor for laying eggs inside mussels.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    },
    {
     "id": "dropsy",
     "note": "Deteriorating water quality or bacterial infection can make its scales stand up and its belly swell."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Amur bitterling",
    "Amur bitterling",
    "Amur bitterling"
   ]
  },
  "kalnapjaru": {
   "tank": "45L or more · tank with water flow",
   "size": "Total length 7~11cm",
   "distribution": "Middle and lower reaches of streams flowing into the Yellow Sea and South Sea (the Han River, Geum River, Nakdong River, Yeongsan River, etc.)",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It likes gentle currents, aquatic plants, and hiding places. Watch out for sudden temperature changes, and change 20~30% of the water 1 time a week.",
   "tip": "Endemic to Korea. Its body is flat, and its dorsal fin extends long in the shape of a knife. It lays its eggs in mussels.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    },
    {
     "id": "dropsy",
     "note": "Deteriorating water quality or bacterial infection can make its scales stand up and its belly swell."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "AI reference image"
   ]
  },
  "napjaru": {
   "tank": "45L or more · tank with water flow",
   "size": "Total length 7~11cm",
   "distribution": "Middle and lower reaches of streams flowing into the Yellow Sea and South Sea (the Han River, Geum River, Yeongsan River, etc.) and reservoirs",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It likes gentle currents, aquatic plants, and hiding places. Watch out for sudden temperature changes, and change 20~30% of the water 1 time a week.",
   "tip": "A subspecies endemic to Korea. In the spawning season, green, yellow, and red vertical stripes spread along the male's sides.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    },
    {
     "id": "dropsy",
     "note": "Deteriorating water quality or bacterial infection can make its scales stand up and its belly swell."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Stripped bitterling",
    "Stripped bitterling",
    "Stripped bitterling"
   ]
  },
  "napjiri": {
   "tank": "45L or more · tank with water flow",
   "size": "Total length 7~12cm",
   "distribution": "Middle and lower reaches of the Han River, Geum River, Nakdong River, Seomjin River, and Yeongsan River, and lakes",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It likes gentle currents, aquatic plants, and hiding places. Watch out for sudden temperature changes, and change 20~30% of the water 1 time a week.",
   "tip": "Its body is round with a high back. In the spawning season, the male's fins are red with black edges.",
   "aka": [
    "Kanehira"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    },
    {
     "id": "dropsy",
     "note": "Deteriorating water quality or bacterial infection can make its scales stand up and its belly swell."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Deepbody bitterling",
    "Deepbody bitterling",
    "Deepbody bitterling"
   ]
  },
  "gasinapjiri": {
   "tank": "45L or more · tank with water flow",
   "size": "Total length 7~12cm",
   "distribution": "Middle and lower reaches of the Han River, Geum River, Nakdong River, and Yeongsan River, and large lakes",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It likes gentle currents, aquatic plants, and hiding places. Watch out for sudden temperature changes, and change 20~30% of the water 1 time a week.",
   "tip": "It has sharp spines on its dorsal and anal fins. It spawns where there are aquatic plants and mussels.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    },
    {
     "id": "dropsy",
     "note": "Deteriorating water quality or bacterial infection can make its scales stand up and its belly swell."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "AI reference image"
   ]
  },
  "julnapjaru": {
   "tank": "45L or more · tank with water flow",
   "size": "Total length 7~11cm",
   "distribution": "Middle and lower reaches of the Han River, Geum River, Nakdong River, Seomjin River, and Yeongsan River",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It likes gentle currents, aquatic plants, and hiding places. Watch out for sudden temperature changes, and change 20~30% of the water 1 time a week.",
   "tip": "Endemic to Korea. A thick black vertical stripe runs along its side all the way to the tail.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    },
    {
     "id": "dropsy",
     "note": "Deteriorating water quality or bacterial infection can make its scales stand up and its belly swell."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Striped bitterling"
   ]
  },
  "beodeulmaechi": {
   "tank": "45L or more · tank with water flow",
   "size": "Total length 8~13cm",
   "distribution": "Sand and mud bottoms in the middle and lower reaches of the Han River, Geum River, Nakdong River, Yeongsan River, and Seomjin River",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It needs sinking food and a fine sand-and-gravel bottom. Clean the bottom and change the water so organic matter does not accumulate.",
   "tip": "It has a long snout and 1 pair of barbels. It eats organic matter and aquatic insects near the bottom.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "injury",
     "note": "It easily gets injured by bumping into rocks, gravel, or walls, or by jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "Chinese false gudgeon",
    "Chinese false gudgeon",
    "Chinese false gudgeon"
   ]
  },
  "kkuguri": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 8~11cm",
   "distribution": "Rapids with mixed sand and gravel in the upper Han River, Imjin River, and Geum River",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It needs oxygen-rich cold water and a gravel-and-rock bottom. Keep the summer water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Change 20~30% of the water 1 time a week.",
   "tip": "Endangered wildlife, Class II, and endemic to Korea. Its head is large, and it eats aquatic insects among the sand and gravel on rapid bottoms.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Specimens observed or collected in the wild easily sicken from stress and deteriorating water quality. Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, as the water warms, fungi and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "With wild specimens or poor water quality, a grayish-white mucus (Costia, Trichodina) tends to form on the body surface."
    }
   ],
   "careNotes": "⚠️ Legally protected species — designated as endangered wildlife, a natural monument, or the like. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it in nature only. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "AI reference image"
   ]
  },
  "dolsangeo": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 8~12cm",
   "distribution": "Clear, fast gravel rapids in the upper Han River and Geum River",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It needs oxygen-rich cold water and a gravel-and-rock bottom. Keep the summer water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Change 20~30% of the water 1 time a week.",
   "tip": "Endangered wildlife, Class II, and endemic to Korea. Its barbels are short, and it spawns under rocks in rapids.",
   "aka": [
    "Jjanggu"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Specimens observed or collected in the wild easily sicken from stress and deteriorating water quality. Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, as the water warms, fungi and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "With wild specimens or poor water quality, a grayish-white mucus (Costia, Trichodina) tends to form on the body surface."
    }
   ],
   "careNotes": "⚠️ Legally protected species — designated as endangered wildlife, a natural monument, or the like. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it in nature only. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "AI reference image"
   ]
  },
  "huinsumaja": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 8~12cm",
   "distribution": "Clear sand-and-gravel rapids in the Nakdong River system (the Gamcheon, Naeseongcheon, etc.)",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Fairly peaceful, but wild specimens are sensitive. It is safest to keep it with other Korean species that match in size, water temperature, and water quality.",
   "care": "It needs oxygen-rich cold water and a gravel-and-rock bottom. Keep the summer water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Change 20~30% of the water 1 time a week.",
   "tip": "Endangered wildlife, Class I, and endemic to Korea. Its body color is whitish, and it inhabits only sandy rapids.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and treats this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Specimens observed or collected in the wild easily sicken from stress and deteriorating water quality. Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, as the water warms, fungi and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "With wild specimens or poor water quality, a grayish-white mucus (Costia, Trichodina) tends to form on the body surface."
    }
   ],
   "careNotes": "⚠️ Legally protected species — designated as endangered wildlife, a natural monument, or the like. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it in nature only. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "AI reference image"
   ]
  },
  "yare": {
   "tank": "90L or more",
   "size": "Total length 15~25cm",
   "distribution": "Large rivers in North Korea, China, and Russia, including the Amnok River and Tumen River systems",
   "feed": "1~2 times a day · only as much as it can eat within 2~3 minutes",
   "food": [
    "Aquatic insects and their larvae",
    "Aquatic plants and attached algae",
    "Commercial compound feed",
    "Tubifex worms"
   ],
   "temper": "Active and loves to swim. It looks natural kept with small schooling species that like the same kind of current.",
   "care": "It likes clear, flowing water and a sand-and-gravel bottom. Keep the water temperature from rising, and change 20~30% of the water 1 time a week.",
   "tip": "A cyprinid that lives in the middle and lower reaches of large rivers. Its distribution in Korea is limited to the Amnok River and Tumen River systems.",
   "aka": [
    "Amur ide"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "It is a tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept together with it or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich is likely when the water temperature drops or when new or wild-caught specimens are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught specimens often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, the fins rot first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, falling water temperatures, or accumulated organic matter."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Keep them in cool water with plenty of oxygen at low stocking density, and do not release collected wild specimens into other streams (genetic and pathogen disturbance).",
   "captions": [
    "AI reference image"
   ]
  },
  "nunbulgae": {
   "tank": "120L or more",
   "size": "Total length 20~30cm",
   "distribution": "Mid-to-lower reaches of large rivers flowing into the West Sea and South Sea (Han, Geum, Mangyeong, Yeongsan, and Nakdong rivers)",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Strongly carnivorous and predatory, they regard any fish smaller than their mouth as food. Keep them alone or only with predatory fish of a similar size class.",
   "care": "They like clear, flowing water and a sand/gravel substrate. Manage them so the water temperature does not rise, and change 20~30% of the water 1 time per week.",
   "tip": "A reddish tinge above its eyes gives it the name 'nunbulgae'. It is omnivorous but also readily eats fish and crustaceans.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    }
   ],
   "captions": [
    "Barbel chub"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "hwangeo": {
   "tank": "120L or more",
   "size": "Total length 15~30cm",
   "distribution": "East Sea and South Sea coasts and estuaries — moves between streams and the sea in Gangwon, Gyeongbuk, and Jeonnam",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Active and fond of swimming. Keeping them with small schooling species that like the same kind of current looks natural.",
   "care": "They eat small crustaceans and suspended matter in brackish water (water mixed with salt). Long-term keeping in freshwater is difficult, so a brackish-to-saltwater tank is the standard.",
   "tip": "A migratory fish that moves between the sea and streams. In the spawning season it goes up to the upper reaches of streams to lay eggs.",
   "aka": [
    "Ugui"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "피라미",
     "reason": "A purely freshwater species, so its keeping environment differs from brackish and migratory species."
    }
   ],
   "commonDiseases": [
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "hypoxia",
     "note": "In summer heat or overcrowding, oxygen runs short and they breathe at the surface."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "daehwangeo": {
   "tank": "120L or more",
   "size": "Total length 15~30cm",
   "distribution": "East Sea and South Sea coasts and estuaries (Gangwon, Gyeongbuk, Jeonnam); moves between the sea and streams",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Active and fond of swimming. Keeping them with small schooling species that like the same kind of current looks natural.",
   "care": "They eat small crustaceans and suspended matter in brackish water (water mixed with salt). Long-term keeping in freshwater is difficult, so a brackish-to-saltwater tank is the standard.",
   "tip": "Similar to the Japanese dace, but with more scales and a more reddish body color. It moves between the sea and streams.",
   "aka": [
    "Marutaideu"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "피라미",
     "reason": "A purely freshwater species, so its keeping environment differs from brackish and migratory species."
    }
   ],
   "commonDiseases": [
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "hypoxia",
     "note": "In summer heat or overcrowding, oxygen runs short and they breathe at the surface."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "mikkuraji": {
   "tank": "60L or more",
   "size": "Total length 12~20cm",
   "distribution": "Throughout Korea — mud beds of rice paddies, irrigation channels, ponds, and slow streams",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need sinking food and a fine sand/gravel substrate. Clean the substrate and change water so organic matter does not build up.",
   "tip": "Its body is thicker and its scales larger than the pond loach's. It has intestinal respiration (air breathing), so it can survive even in oxygen-poor mud.",
   "aka": [
    "Chueo"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "mikkuri": {
   "tank": "60L or more",
   "size": "Total length 10~18cm",
   "distribution": "Throughout Korea — sand and mud beds of rice paddies, irrigation channels, ponds, and streams",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need sinking food and a fine sand/gravel substrate. Clean the substrate and change water so organic matter does not build up.",
   "tip": "Similar to the large-scale loach, but its body is slimmer and its scales smaller. When the water warms, it rises to the surface to breathe air.",
   "aka": [
    "Cham-mikkuri"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "gireumjonggae": {
   "tank": "45L or more · tank with current",
   "size": "Total length 7~12cm",
   "distribution": "Sand and gravel beds of the Nakdong, Seomjin, Yeongsan, and Geum river systems",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need sinking food and a fine sand/gravel substrate. Clean the substrate and change water so organic matter does not build up.",
   "tip": "Endemic to Korea. It has a dotted stripe along its side and an erectile spine (bony plate) below its dorsal fin.",
   "aka": [
    "Gireum-jang-eo"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it regards this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "chamjonggae": {
   "tank": "45L or more · tank with current",
   "size": "Total length 7~12cm",
   "distribution": "Sand-and-gravel beds of the Han, Imjin, and Geum river systems",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need sinking food and a fine sand/gravel substrate. Clean the substrate and change water so organic matter does not build up.",
   "tip": "Endemic to Korea. Its pectoral fins are pointed and it has cloud-like markings along its side.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it regards this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "captions": [
    "Korean spine loach"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "buanjonggae": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 7~12cm",
   "distribution": "Some streams in the Dongjin River and Julpo Bay systems in Buan, Jeonbuk",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need sinking food and a fine sand/gravel substrate. Clean the substrate and change water so organic matter does not build up.",
   "tip": "Endangered wild species Class II, endemic to Korea. Its range is very narrow, living only in streams around Buan.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it regards this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Individuals observed or collected in the wild are prone to illness from stress and deteriorating water quality. Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "⚠️ Legally protected species — designated as an endangered wild species, Natural Monument, etc. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it only in nature. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "jeomjuljonggae": {
   "tank": "30L or more · schooling tank",
   "size": "Total length 6~10cm",
   "distribution": "Sand and gravel beds of the Han, Geum, and Nakdong river systems",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need sinking food and a fine sand/gravel substrate. Clean the substrate and change water so organic matter does not build up.",
   "tip": "Endemic to Korea. A pattern of dots in a row along its side is distinctive.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it regards this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "mihoujonggae": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 7~12cm",
   "distribution": "Parts of the Mihocheon, Baekgokcheon, Gapcheon, and Jicheon in the Geum River system",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need sinking food and a fine sand/gravel substrate. Clean the substrate and change water so organic matter does not build up.",
   "tip": "Endangered wild species Class I, Natural Monument No. 454, endemic to Korea. It lives only in shallow riffles with a sandy bed.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it regards this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Individuals observed or collected in the wild are prone to illness from stress and deteriorating water quality. Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "⚠️ Legally protected species — designated as an endangered wild species, Natural Monument, etc. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it only in nature. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "susumikkuri": {
   "tank": "30L or more · schooling tank",
   "size": "Total length 6~9cm",
   "distribution": "Clear gravel riffles of the southern Nakdong and Seomjin river systems",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need sinking food and a fine sand/gravel substrate. Clean the substrate and change water so organic matter does not build up.",
   "tip": "Endemic to Korea. It has many thin horizontal bands on its body and hides among gravel.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it regards this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "jomsusuchi": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 4~6cm",
   "distribution": "Very narrow clear riffles in parts of the Goheung Peninsula and Yeosu, Jeonnam",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need sinking food and a fine sand/gravel substrate. Clean the substrate and change water so organic matter does not build up.",
   "tip": "Endangered wild species Class I, endemic to Korea. The smallest of Korea's loaches in the family Cobitidae, with an extremely narrow habitat.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it regards this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Individuals observed or collected in the wild are prone to illness from stress and deteriorating water quality. Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "⚠️ Legally protected species — designated as an endangered wild species, Natural Monument, etc. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it only in nature. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "saekomikkuri": {
   "tank": "60L or more",
   "size": "Total length 10~16cm",
   "distribution": "Clear, fast gravel riffles in the upper reaches of the Han, Imjin, and Geum rivers",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need oxygen-rich cool water and a gravel/rock substrate. In summer, keep the water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Do a 20~30% water change 1 time per week.",
   "tip": "Endemic to Korea. Its reddish snout gives it the name 'saeko (red nose)'. It hides and lives under gravel in riffles.",
   "aka": [
    "Huin-ko-mikkuri"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, when the water temperature rises, mold and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    }
   ],
   "captions": [
    "Red-nosed loach",
    "Red-nosed loach"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "eolluksaekomikkuri": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 10~15cm",
   "distribution": "Clear gravel riffles of the Nakdong River system (Daegacheon, Gamcheon, etc.)",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need oxygen-rich cool water and a gravel/rock substrate. In summer, keep the water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Do a 20~30% water change 1 time per week.",
   "tip": "Endangered wild species Class I, endemic to Korea. The mottled pattern on its side is darker than the red-nosed loach's, and it lives only in the Nakdong River.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Individuals observed or collected in the wild are prone to illness from stress and deteriorating water quality. White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, when the water temperature rises, mold and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "⚠️ Legally protected species — designated as an endangered wild species, Natural Monument, etc. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it only in nature. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "daeryukjonggae": {
   "tank": "45L or more · tank with current",
   "size": "Total length 8~13cm",
   "distribution": "Gravel beds of the Amnok and Tumen river systems and Hamgyeong-do streams",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need sinking food and a fine sand/gravel substrate. Clean the substrate and change water so organic matter does not build up.",
   "tip": "It has 3 pairs of barbels around its mouth and hides under gravel. In Korea, its distribution is limited to northern regions.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it regards this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "captions": [
    "Barbatula nuda"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "jonggae": {
   "tank": "45L or more · tank with current",
   "size": "Total length 7~11cm",
   "distribution": "Gravel beds of northern streams such as the Amnok and Tumen river systems (also distributed in Japan, China, and Russia)",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need sinking food and a fine sand/gravel substrate. Clean the substrate and change water so organic matter does not build up.",
   "tip": "Thick black mottling is scattered over its body. It burrows into gaps in the gravel to hide.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it regards this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "ssalmikkuri": {
   "tank": "30L or more · schooling tank",
   "size": "Total length 5~8cm",
   "distribution": "Plant-rich brooks and rice paddies in northern regions, parts of the East Sea coast, and Jeju",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need sinking food and a fine sand/gravel substrate. Clean the substrate and change water so organic matter does not build up.",
   "tip": "A watch-list species. It has 4 pairs (8) of barbels around its mouth and a small body, hence the name 'ssalmikkuri'.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it regards this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "captions": [
    "Eight-barbel loach"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "maegi": {
   "tank": "200L or more · large tank or pond recommended",
   "size": "Total length 30~60cm",
   "distribution": "Throughout Korea — large rivers, lakes, reservoirs, and ponds",
   "feed": "1 time a day or 1 time every 2~3 days · sized to the fish",
   "food": [
    "Small fish",
    "Shrimp",
    "Tubifex worms",
    "Frozen fish pieces"
   ],
   "temper": "Strongly carnivorous and predatory, they regard any fish smaller than their mouth as food. Keep them alone or only with predatory fish of a similar size class.",
   "care": "They need hiding places such as large rocks and driftwood, and a spacious tank. Acclimate them to live and frozen foods, and use a lid to prevent jumping.",
   "tip": "It finds food with its barbels and eats small fish and crustaceans at night. Its mouth is large, so it swallows anything up to mouth size.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "miyugi": {
   "tank": "120L or more",
   "size": "Total length 20~35cm",
   "distribution": "Gravel-rich streams in the upper reaches of the Han, Imjin, Geum, and Nakdong rivers",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Strongly carnivorous and predatory, they regard any fish smaller than their mouth as food. Keep them alone or only with predatory fish of a similar size class.",
   "care": "They like clear, flowing water and a sand/gravel substrate. Manage them so the water temperature does not rise, and change 20~30% of the water 1 time per week.",
   "tip": "Endemic to Korea. Its dorsal fin is small and the upper part of its caudal fin is long. It lives in clear, fast-flowing gravel streams.",
   "aka": [
    "Sanmegi"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    }
   ],
   "captions": [
    "Slender catfish"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "dongjagae": {
   "tank": "90L or more",
   "size": "Total length 15~25cm",
   "distribution": "Mid-to-lower reaches of the Han, Geum, Nakdong, Seomjin, and Yeongsan rivers, and lakes",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Strongly carnivorous and predatory, they regard any fish smaller than their mouth as food. Keep them alone or only with predatory fish of a similar size class.",
   "care": "They need sinking food and a fine sand/gravel substrate. Clean the substrate and change water so organic matter does not build up.",
   "tip": "A catfish better known as 'ppagasari'. Take care, as a sting from its pectoral-fin spine is painful.",
   "aka": [
    "Ppagasari",
    "Ppeogasari"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "captions": [
    "Yellow catfish (Lake Khanka individual)"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "daenonggaengi": {
   "tank": "120L or more",
   "size": "Total length 20~35cm",
   "distribution": "Mid-to-lower reaches of the Han, Geum, Nakdong, Mangyeong, and Yeongsan rivers, and large lakes",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Strongly carnivorous and predatory, they regard any fish smaller than their mouth as food. Keep them alone or only with predatory fish of a similar size class.",
   "care": "They need sinking food and a fine sand/gravel substrate. Clean the substrate and change water so organic matter does not build up.",
   "tip": "Similar to the yellow catfish, but its body is longer and its caudal fin forked. It is especially common in the Nakdong and Yeongsan rivers.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "nundongjagae": {
   "tank": "90L or more",
   "size": "Total length 15~25cm",
   "distribution": "Mid-to-lower reaches of the Han, Geum, Nakdong, Seomjin, and Yeongsan rivers",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Strongly carnivorous and predatory, they regard any fish smaller than their mouth as food. Keep them alone or only with predatory fish of a similar size class.",
   "care": "They need sinking food and a fine sand/gravel substrate. Clean the substrate and change water so organic matter does not build up.",
   "tip": "Endemic to Korea. It has large eyes and yellow markings along its side. It eats small animals on sand and gravel substrates.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "kkotchidongjagae": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 8~10cm",
   "distribution": "Clear gravel beds of the Nakdong River system (Namgang, etc.)",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Strongly carnivorous and predatory, they regard any fish smaller than their mouth as food. Keep them alone or only with predatory fish of a similar size class.",
   "care": "They need sinking food and a fine sand/gravel substrate. Clean the substrate and change water so organic matter does not build up.",
   "tip": "Endangered wild species Class I, Natural Monument No. 455, endemic to Korea. At night it eats small aquatic animals under rocks.",
   "aka": [
    "Kkaegasari",
    "Daegaesari",
    "Chaegisari"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it regards this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Individuals observed or collected in the wild are prone to illness from stress and deteriorating water quality. Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "⚠️ Legally protected species — designated as an endangered wild species, Natural Monument, etc. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it only in nature. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "tunggari": {
   "tank": "45L or more · tank with current",
   "size": "Total length 8~13cm",
   "distribution": "Clear, fast gravel riffles in the upper reaches of the Han, Imjin, Geum, and Nakdong rivers",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need oxygen-rich cool water and a gravel/rock substrate. In summer, keep the water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Do a 20~30% water change 1 time per week.",
   "tip": "Endemic to Korea. The pectoral-fin spine carries a mild venom, so a sting is painful. It eats small aquatic insects under rocks.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it regards this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, when the water temperature rises, mold and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "jagasari": {
   "tank": "45L or more · tank with current",
   "size": "Total length 8~13cm",
   "distribution": "Clear, fast gravel riffles in the upper reaches of the Nakdong and Seomjin river systems",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need oxygen-rich cool water and a gravel/rock substrate. In summer, keep the water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Do a 20~30% water change 1 time per week.",
   "tip": "Endemic to Korea. Its pectoral-fin spine carries a mild venom. It hides under rocks in riffles.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it regards this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, when the water temperature rises, mold and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "tungsari": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 8~12cm",
   "distribution": "Clear, fast gravel riffles in the upper Geum River (Bocheongcheon, etc.)",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need oxygen-rich cool water and a gravel/rock substrate. In summer, keep the water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Do a 20~30% water change 1 time per week.",
   "tip": "Endangered wild species Class I, endemic to Korea. Its body is thick and its belly looks swollen. It lives only in parts of the upper Geum River.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it regards this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Individuals observed or collected in the wild are prone to illness from stress and deteriorating water quality. White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, when the water temperature rises, mold and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "⚠️ Legally protected species — designated as an endangered wild species, Natural Monument, etc. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it only in nature. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "daeryuksongsari": {
   "tank": "20L or more · small schooling tank",
   "size": "Total length 3~4cm",
   "distribution": "Lower reaches of streams flowing into the West Sea and South Sea, and irrigation channels (also distributed in China and Taiwan)",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They like quiet water with aquatic plants and hiding places. Watch for water-temperature changes and change water 1 time per week.",
   "tip": "Similar to the medaka, but its pelvic-fin length and scale count differ. It lives in slow water in rice paddies and irrigation channels.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it regards this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "hypoxia",
     "note": "In summer heat or overcrowding, oxygen runs short and they breathe at the surface."
    }
   ],
   "captions": [
    "Chinese medaka",
    "Chinese medaka",
    "Chinese medaka"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "gasigogi": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 5~8cm",
   "distribution": "Plant-rich brooks in the Amnok River area, parts of the East Sea coast, Ulleungdo, and Jeju",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Active and fond of swimming. Keeping them with small schooling species that like the same kind of current looks natural.",
   "care": "They like quiet water with aquatic plants and hiding places. Watch for water-temperature changes and change water 1 time per week.",
   "tip": "Endangered wild species Class II. It has several spines on its back, and the male builds a nest from aquatic plants and cares for the young.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it regards this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Individuals observed or collected in the wild are prone to illness from stress and deteriorating water quality. White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "hypoxia",
     "note": "In summer heat or overcrowding, oxygen runs short and they breathe at the surface."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "⚠️ Legally protected species — designated as an endangered wild species, Natural Monument, etc. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it only in nature. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "jankasigogi": {
   "tank": "30L or more · schooling tank",
   "size": "Total length 5~8cm",
   "distribution": "East Sea coast streams and plant-rich brooks in some southern areas",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Active and fond of swimming. Keeping them with small schooling species that like the same kind of current looks natural.",
   "care": "They like quiet water with aquatic plants and hiding places. Watch for water-temperature changes and change water 1 time per week.",
   "tip": "A watch-list species, endemic to Korea. Similar to the Amur stickleback, but with fewer dorsal spines and a smaller body.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it regards this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "hypoxia",
     "note": "In summer heat or overcrowding, oxygen runs short and they breathe at the surface."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "keunkasigogi": {
   "tank": "30L or more · schooling tank",
   "size": "Total length 6~9cm",
   "distribution": "Coastal estuaries and lower stream reaches on the East Sea, West Sea, and South Sea (throughout the Northern Hemisphere)",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Active and fond of swimming. Keeping them with small schooling species that like the same kind of current looks natural.",
   "care": "They eat small crustaceans and suspended matter in brackish water (water mixed with salt). Long-term keeping in freshwater is difficult, so a brackish-to-saltwater tank is the standard.",
   "tip": "It has 3 thick spines on its back. The male builds a nest from aquatic plants and cares for the eggs and young.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "쏘가리",
     "reason": "Carnivorous, so it regards this small-bodied species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "hypoxia",
     "note": "In summer heat or overcrowding, oxygen runs short and they breathe at the surface."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "baemjangeo": {
   "tank": "200L or more · large tank or pond recommended",
   "size": "Total length 40~100cm",
   "distribution": "Throughout Korea — grows in rivers and lakes and spawns near the Mariana Trench (migratory)",
   "feed": "1 time a day or 1 time every 2~3 days · sized to the fish",
   "food": [
    "Small fish",
    "Shrimp",
    "Tubifex worms",
    "Frozen fish pieces"
   ],
   "temper": "Strongly carnivorous and predatory, they regard any fish smaller than their mouth as food. Keep them alone or only with predatory fish of a similar size class.",
   "care": "They need hiding places such as large rocks and driftwood, and a spacious tank. Acclimate them to live and frozen foods, and use a lid to prevent jumping.",
   "tip": "A migratory fish that grows in freshwater for 5~10 years, then goes down to the sea to spawn. It swims by twisting its body like a snake.",
   "aka": [
    "Freshwater eel"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "피라미",
     "reason": "A purely freshwater species, so its keeping environment differs from brackish and migratory species."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    }
   ],
   "captions": [
    "Japanese eel",
    "Japanese eel",
    "Japanese eel"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "mutaejangeo": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 60~150cm",
   "distribution": "Jeju (Cheonjiyeon, etc.) and some South Sea streams — grows in freshwater and spawns in the sea",
   "feed": "1 time a day or 1 time every 2~3 days · sized to the fish",
   "food": [
    "Small fish",
    "Shrimp",
    "Tubifex worms",
    "Frozen fish pieces"
   ],
   "temper": "Strongly carnivorous and predatory, they regard any fish smaller than their mouth as food. Keep them alone or only with predatory fish of a similar size class.",
   "care": "They need hiding places such as large rocks and driftwood, and a spacious tank. Acclimate them to live and frozen foods, and use a lid to prevent jumping.",
   "tip": "Endangered wild species Class II. A large eel living at places such as Cheonjiyeon in Jeju; it was formerly a Natural Monument (No. 258) but was delisted in 2009.",
   "aka": [
    "Kkochiji"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "피라미",
     "reason": "A purely freshwater species, so its keeping environment differs from brackish and migratory species."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Individuals observed or collected in the wild are prone to illness from stress and deteriorating water quality. White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    }
   ],
   "captions": [
    "Giant mottled eel (captive individual)",
    "Giant mottled eel",
    "Giant mottled eel"
   ],
   "careNotes": "⚠️ Legally protected species — designated as an endangered wild species, Natural Monument, etc. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it only in nature. The Jeju giant mottled eel habitat is designated Natural Monument No. 27 (the species' own Natural Monument No. 258 designation was lifted in 2009). Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "sungeo": {
   "tank": "200L or more · large tank or pond recommended",
   "size": "Total length 30~70cm",
   "distribution": "Coasts, estuaries, and brackish lakes nationwide (moves between the sea and rivers)",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Active and fond of swimming. Keeping them with small schooling species that like the same kind of current looks natural.",
   "care": "They eat small crustaceans and suspended matter in brackish water (water mixed with salt). Long-term keeping in freshwater is difficult, so a brackish-to-saltwater tank is the standard.",
   "tip": "In estuaries and brackish water it eats suspended matter and algae. It can live a long time in freshwater too, but sea and brackish-water keeping is the standard.",
   "aka": [
    "Bori-sungeo"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "피라미",
     "reason": "A purely freshwater species, so its keeping environment differs from brackish and migratory species."
    }
   ],
   "commonDiseases": [
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "hypoxia",
     "note": "In summer heat or overcrowding, oxygen runs short and they breathe at the surface."
    }
   ],
   "captions": [
    "Flathead grey mullet (adult)",
    "Flathead grey mullet"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "gasungeo": {
   "tank": "200L or more · large tank or pond recommended",
   "size": "Total length 30~60cm",
   "distribution": "Coasts, estuaries, and brackish water nationwide (common in West Sea and South Sea estuaries)",
   "feed": "1~2 times a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and periphyton",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "Active and fond of swimming. Keeping them with small schooling species that like the same kind of current looks natural.",
   "care": "They eat small crustaceans and suspended matter in brackish water (water mixed with salt). Long-term keeping in freshwater is difficult, so a brackish-to-saltwater tank is the standard.",
   "tip": "Similar to the flathead grey mullet, but its lips are thick and reddish. It moves between estuarine brackish water and freshwater.",
   "aka": [
    "Gae-sungeo"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "피라미",
     "reason": "A purely freshwater species, so its keeping environment differs from brackish and migratory species."
    }
   ],
   "commonDiseases": [
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "hypoxia",
     "note": "In summer heat or overcrowding, oxygen runs short and they breathe at the surface."
    }
   ],
   "captions": [
    "Redlip mullet",
    "Redlip mullet",
    "Redlip mullet"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "hwangbok": {
   "tank": "120L or more",
   "size": "Total length 20~30cm",
   "distribution": "West Sea and South Sea coasts and estuaries, and lower reaches of rivers (ascends rivers in spring to spawn)",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Strongly carnivorous and predatory, they regard any fish smaller than their mouth as food. Keep them alone or only with predatory fish of a similar size class.",
   "care": "They eat small crustaceans and suspended matter in brackish water (water mixed with salt). Long-term keeping in freshwater is difficult, so a brackish-to-saltwater tank is the standard.",
   "tip": "A migratory puffer that moves between the sea and rivers. Its body contains a toxin (tetrodotoxin), so do not handle it except for food use.",
   "aka": [
    "Pufferfish",
    "River puffer"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "피라미",
     "reason": "A purely freshwater species, so its keeping environment differs from brackish and migratory species."
    }
   ],
   "commonDiseases": [
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "hypoxia",
     "note": "In summer heat or overcrowding, oxygen runs short and they breathe at the surface."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "nongeo": {
   "tank": "200L or more · large tank or pond recommended",
   "size": "Total length 40~90cm",
   "distribution": "Coasts, estuaries, and brackish water nationwide, and lower reaches of large rivers (moves between the sea and rivers)",
   "feed": "1 time a day or 1 time every 2~3 days · sized to the fish",
   "food": [
    "Small fish",
    "Shrimp",
    "Tubifex worms",
    "Frozen fish pieces"
   ],
   "temper": "Strongly carnivorous and predatory, they regard any fish smaller than their mouth as food. Keep them alone or only with predatory fish of a similar size class.",
   "care": "They eat small crustaceans and suspended matter in brackish water (water mixed with salt). Long-term keeping in freshwater is difficult, so a brackish-to-saltwater tank is the standard.",
   "tip": "A large predatory fish that moves between the sea and estuaries. Freshwater keeping is difficult, so a large brackish-to-saltwater tank is needed.",
   "aka": [
    "Sea bass"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "피라미",
     "reason": "A purely freshwater species, so its keeping environment differs from brackish and migratory species."
    }
   ],
   "commonDiseases": [
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "hypoxia",
     "note": "In summer heat or overcrowding, oxygen runs short and they breathe at the surface."
    }
   ],
   "captions": [
    "Japanese seabass (aquarium individual)"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "euneo": {
   "tank": "90L or more",
   "size": "Total length 12~25cm",
   "distribution": "Hatches along the East Sea and South Sea coasts and ascends to the mid-to-upper reaches of streams (including streams where ayu are released)",
   "feed": "1~2 times a day · a little at a time so the leaves are not damaged",
   "food": [
    "Periphyton (algae)",
    "Aquatic plants",
    "Blanched spinach and cucumber",
    "Plant-based flakes"
   ],
   "temper": "Active and fond of swimming. Keeping them with small schooling species that like the same kind of current looks natural.",
   "care": "They need oxygen-rich cool water and a gravel/rock substrate. In summer, keep the water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Do a 20~30% water change 1 time per week.",
   "tip": "It eats periphyton (algae) attached to rock surfaces in the mid-to-upper reaches of streams. It lives for 1 year, dying after spawning.",
   "aka": [
    "Hyang-eo (regional name)"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "피라미",
     "reason": "A purely freshwater species, so its keeping environment differs from brackish and migratory species."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, when the water temperature rises, mold and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    }
   ],
   "captions": [
    "Ayu (aquarium individual)"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "bingeo": {
   "tank": "60L or more",
   "size": "Total length 8~15cm",
   "distribution": "East Sea and West Sea coastal estuaries and freshwater lakes (established in Soyang Lake, Andong Lake, Daecheong Lake, etc.)",
   "feed": "1~2 times a day · mainly live plankton",
   "food": [
    "Daphnia and paramecia",
    "Fine-particle food",
    "Newly hatched brine shrimp"
   ],
   "temper": "Active and fond of swimming. Keeping them with small schooling species that like the same kind of current looks natural.",
   "care": "They eat small crustaceans and suspended matter in brackish water (water mixed with salt). Long-term keeping in freshwater is difficult, so a brackish-to-saltwater tank is the standard.",
   "tip": "A small species caught under the ice during the winter spawning season. It eats plankton, making it difficult to keep in glass tanks and aquariums.",
   "aka": [
    "Wakasagi"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    },
    {
     "name": "피라미",
     "reason": "A purely freshwater species, so its keeping environment differs from brackish and migratory species."
    }
   ],
   "commonDiseases": [
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "hypoxia",
     "note": "In summer heat or overcrowding, oxygen runs short and they breathe at the surface."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "yeoneo": {
   "tank": "200L or more · large tank or pond recommended",
   "size": "Total length 50~100cm",
   "distribution": "Grows along the East Sea and South Sea coasts and ascends East Sea coast streams (Yangyang, Gangneung, Goseong, etc.) to spawn",
   "feed": "1 time a day or 1 time every 2~3 days · sized to the fish",
   "food": [
    "Small fish",
    "Shrimp",
    "Tubifex worms",
    "Frozen fish pieces"
   ],
   "temper": "Active and fond of swimming. Keeping them with small schooling species that like the same kind of current looks natural.",
   "care": "They eat small crustaceans and suspended matter in brackish water (water mixed with salt). Long-term keeping in freshwater is difficult, so a brackish-to-saltwater tank is the standard.",
   "tip": "A migratory fish that grows in the sea and returns in autumn to the stream where it was born to spawn. Spawning adults lay their eggs and end their lives.",
   "aka": [
    "Salmon (for food)"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "hypoxia",
     "note": "In summer heat or overcrowding, oxygen runs short and they breathe at the surface."
    }
   ],
   "captions": [
    "Chum salmon",
    "Chum salmon",
    "Chum salmon"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "sancheon-eo": {
   "tank": "150L or more · large tank",
   "size": "Total length 20~50cm",
   "distribution": "Upper reaches of clear, cold streams on the East Sea coast (Gangwon and Gyeongbuk) — there are a freshwater form (masu salmon) and a sea form (sea trout)",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Active and fond of swimming. Keeping them with small schooling species that like the same kind of current looks natural.",
   "care": "They need oxygen-rich cool water and a gravel/rock substrate. In summer, keep the water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Do a 20~30% water change 1 time per week.",
   "tip": "A salmonid living in the upper reaches of cold mountain streams. It is hard for it to live long at water temperatures of 18℃ or above.",
   "aka": [
    "Trout",
    "Yamame"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, when the water temperature rises, mold and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    }
   ],
   "captions": [
    "Masu salmon",
    "Masu salmon",
    "Masu salmon"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "mujigaesongeo": {
   "tank": "200L or more · large tank or pond recommended",
   "size": "Total length 30~60cm",
   "distribution": "An introduced species native to North America — fish farms and trout farms nationwide and some cold-water streams",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Active and fond of swimming. Keeping them with small schooling species that like the same kind of current looks natural.",
   "care": "They need oxygen-rich cool water and a gravel/rock substrate. In summer, keep the water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Do a 20~30% water change 1 time per week.",
   "tip": "A cold-water species introduced for aquaculture. The rainbow-colored band along its side is distinctive, and it needs cold water and strong oxygenation.",
   "aka": [
    "Trout (farmed)"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, when the water temperature rises, mold and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    }
   ],
   "captions": [
    "Rainbow trout",
    "Rainbow trout",
    "Rainbow trout"
   ],
   "careNotes": "An introduced species native to North America (for aquaculture). Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "yeolmogeo": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 25~50cm",
   "distribution": "Upper reaches of clear, cold valleys in Gangwon-do, northern Gyeongbuk, and Chungbuk (Jeongam Temple in Jeongseon, Daehyeon-ri in Bonghwa, etc.)",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Active and fond of swimming. Keeping them with small schooling species that like the same kind of current looks natural.",
   "care": "They need oxygen-rich cool water and a gravel/rock substrate. In summer, keep the water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Do a 20~30% water change 1 time per week.",
   "tip": "Endangered wild species Class II. A large cold-water trout relative whose habitat is designated Natural Monuments No. 73 and 74.",
   "aka": [
    "Lenok"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Individuals observed or collected in the wild are prone to illness from stress and deteriorating water quality. White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, when the water temperature rises, mold and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    }
   ],
   "captions": [
    "Lenok",
    "Lenok"
   ],
   "careNotes": "⚠️ Legally protected species — designated as an endangered wild species, Natural Monument, etc. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it only in nature. The lenok habitat is designated Natural Monument No. 73 (Jeongam Temple, Jeongseon) and No. 74 (Daehyeon-ri, Bonghwa). Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "gondeulmaegi": {
   "tank": "150L or more · large tank",
   "size": "Total length 25~50cm",
   "distribution": "Cold upper valley reaches on the East Sea coast and in northern regions (Gangwon, Gyeongbuk, Hamgyeong)",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Active and fond of swimming. Keeping them with small schooling species that like the same kind of current looks natural.",
   "care": "They need oxygen-rich cool water and a gravel/rock substrate. In summer, keep the water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Do a 20~30% water change 1 time per week.",
   "tip": "A cold-water trout relative that lives alongside lenok and masu salmon. It has pale spots along its side and white edges on its pelvic fins.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, when the water temperature rises, mold and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    }
   ],
   "captions": [
    "Dolly Varden"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "hongsongeo": {
   "tank": "200L or more · large tank or pond recommended",
   "size": "Total length 25~60cm",
   "distribution": "Upper reaches of clear, cold valleys and streams on the East Sea coast (Gangwon, Gyeongbuk, Ulleungdo)",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Active and fond of swimming. Keeping them with small schooling species that like the same kind of current looks natural.",
   "care": "They need oxygen-rich cool water and a gravel/rock substrate. In summer, keep the water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Do a 20~30% water change 1 time per week.",
   "tip": "White spots on its body give it the name 'hongsongeo'. Some individuals also move between the sea and streams.",
   "aka": [
    "Amemasu"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, when the water temperature rises, mold and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    }
   ],
   "captions": [
    "Whitespotted char",
    "Whitespotted char",
    "Whitespotted char"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "sarugi": {
   "tank": "120L or more",
   "size": "Total length 20~40cm",
   "distribution": "Clear, cold upper reaches in North Korea and border regions, such as the Amnok and Tumen river systems",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Active and fond of swimming. Keeping them with small schooling species that like the same kind of current looks natural.",
   "care": "They need oxygen-rich cool water and a gravel/rock substrate. In summer, keep the water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Do a 20~30% water change 1 time per week.",
   "tip": "A cold-water species with a large, sail-like dorsal fin. In Korea, its distribution is limited to the Amnok River system (Korean subspecies yaluensis).",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, when the water temperature rises, mold and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    }
   ],
   "captions": [
    "A North American individual of the same species as the Arctic grayling (Thymallus arcticus)"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "dukjeonggae": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 10~15cm",
   "distribution": "Clear, cold gravel riffles in the upper reaches of the Han, Imjin, Geum, and Nakdong rivers",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need oxygen-rich cool water and a gravel/rock substrate. In summer, keep the water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Do a 20~30% water change 1 time per week.",
   "tip": "Endangered wild species Class II, endemic to Korea. Its head is large and its pectoral fins broad, so it crawls over gravel.",
   "aka": [
    "San-kkomchi"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Individuals observed or collected in the wild are prone to illness from stress and deteriorating water quality. White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, when the water temperature rises, mold and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    }
   ],
   "captions": [
    "Korean sculpin"
   ],
   "careNotes": "⚠️ Legally protected species — designated as an endangered wild species, Natural Monument, etc. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it only in nature. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "handukjeonggae": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 10~15cm",
   "distribution": "Clear, cold riffles in East Sea coast streams and some southern streams (Gangwon, Gyeongbuk, Jeonnam)",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need oxygen-rich cool water and a gravel/rock substrate. In summer, keep the water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Do a 20~30% water change 1 time per week.",
   "tip": "Endangered wild species Class II. Similar to the Korean sculpin, but its barbels and fin patterns differ, and it lives mainly in East Sea coast streams.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Individuals observed or collected in the wild are prone to illness from stress and deteriorating water quality. White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, when the water temperature rises, mold and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "⚠️ Legally protected species — designated as an endangered wild species, Natural Monument, etc. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it only in nature. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "chamdukjeonggae": {
   "tank": "60L or more",
   "size": "Total length 10~15cm",
   "distribution": "Clear, cold gravel streams of the Amnok and Tumen river systems",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species that match in size, water temperature, and water quality.",
   "care": "They need oxygen-rich cool water and a gravel/rock substrate. In summer, keep the water temperature from exceeding 22~25℃, and create flow with strong filtration and aeration. Do a 20~30% water change 1 time per week.",
   "tip": "Among the sculpins, its body is somewhat larger and its fins are striped. It lives in northern streams.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "flukes",
     "note": "Wild-caught individuals often carry gill flukes and external parasites — quarantine and check them first."
    },
    {
     "id": "gillrot",
     "note": "In late spring to early summer, when the water temperature rises, mold and bacteria spread on the gills if oxygen is insufficient."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    }
   ],
   "captions": [
    "AI reference image"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "sseugari": {
   "tank": "120L or more",
   "size": "Total length 20~35cm",
   "distribution": "Mid-to-upper reaches of the Han, Geum, Nakdong, Seomjin, and Yeongsan rivers, and dam lakes",
   "feed": "1 time a day or 1 time every 2~3 days · sized to the fish",
   "food": [
    "Small fish",
    "Shrimp",
    "Tubifex worms",
    "Frozen fish pieces"
   ],
   "temper": "Strongly carnivorous and predatory, they regard any fish smaller than their mouth as food. Keep them alone or only with predatory fish of a similar size class.",
   "care": "They need hiding places such as large rocks and driftwood, and a spacious tank. Acclimate them to live and frozen foods, and use a lid to prevent jumping.",
   "tip": "A carnivore that hides in the water and ambushes small fish. The golden variant (hwang-sseugari) is a Natural Monument (the golden mandarin fish of the Han River).",
   "aka": [
    "Geumnin-eo"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    }
   ],
   "captions": [
    "Mandarin fish",
    "Mandarin fish",
    "Mandarin fish"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "kkeokji": {
   "tank": "60L or more",
   "size": "Total length 12~20cm",
   "distribution": "Gravel- and rock-rich waters in the mid-to-upper reaches of the Han, Imjin, Geum, Nakdong, Seomjin, and Yeongsan rivers",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "It tends to defend its own territory and will fight if the tank is cramped. Provide hiding places and a spacious bottom area.",
   "care": "They need hiding places such as large rocks and driftwood, and a spacious tank. Acclimate them to live and frozen foods, and use a lid to prevent jumping.",
   "tip": "Endemic to Korea. It hides under rocks and eats small fish and aquatic insects. It is territorial.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    }
   ],
   "captions": [
    "Herzenstein's perch"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "kkeokjeogi": {
   "tank": "Not suitable for keeping (legally protected species) · for observation in nature only",
   "size": "Total length 10~15cm",
   "distribution": "Nakdong and Seomjin river systems and South Sea and southern East Sea coast streams",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "It tends to defend its own territory and will fight if the tank is cramped. Provide hiding places and a spacious bottom area.",
   "care": "They need hiding places such as large rocks and driftwood, and a spacious tank. Acclimate them to live and frozen foods, and use a lid to prevent jumping.",
   "tip": "Endangered wild species Class II. Similar to Herzenstein's perch, but smaller with reddish markings.",
   "aka": [
    "Oyanirami"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Individuals observed or collected in the wild are prone to illness from stress and deteriorating water quality. White spot (ich) is likely when the water temperature drops or new or wild individuals are introduced."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "costia",
     "note": "Wild individuals or poor water quality easily lead to grayish-white mucus (Costia and Trichodina) coating the body surface."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    }
   ],
   "captions": [
    "Japanese perch",
    "Japanese perch",
    "Japanese perch"
   ],
   "careNotes": "⚠️ Legally protected species — designated as an endangered wild species, Natural Monument, etc. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it only in nature. Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "dongsari": {
   "tank": "60L or more",
   "size": "Total length 12~18cm",
   "distribution": "Gravel and rock beds in the mid-to-lower reaches of the Han, Imjin, Geum, Nakdong, Seomjin, and Yeongsan rivers",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "It tends to defend its own territory and will fight if the tank is cramped. Provide hiding places and a spacious bottom area.",
   "care": "They need sinking food and a fine sand/gravel substrate. Clean the substrate and change water so organic matter does not build up.",
   "tip": "Endemic to Korea. Its head is flat, and it hides under rocks eating small fish and aquatic animals.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "captions": [
    "Flat-head sleeper"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "eollukdongsari": {
   "tank": "60L or more",
   "size": "Total length 12~18cm",
   "distribution": "Rocky beds in the middle reaches of the Han, Geum, Nakdong, Seomjin, and Yeongsan rivers",
   "feed": "1 time a day · only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "It tends to defend its own territory and will fight if the tank is cramped. Provide hiding places and a spacious bottom area.",
   "care": "They need sinking food and a fine sand/gravel substrate. Clean the substrate and change water so organic matter does not build up.",
   "tip": "Endemic to Korea. It has mottled markings along its side and hides in gaps between rocks.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "A tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it must not be kept with them or released, and it competes for food and spawning grounds."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Water mold is likely with wounds, dropping water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "After bites, wounds, or deteriorating water quality, rot starts from the fins."
    },
    {
     "id": "injury",
     "note": "They are prone to injury from bumping into rocks, gravel, or walls, or from jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "captions": [
    "Mud sleeper"
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer water temperatures and changes in water quality. Manage them with cool water, plentiful oxygen, and low stocking density, and do not release collected wild individuals into other streams (genetic and pathogen disruption)."
  },
  "nambangdongsari": {
   "tank": "Not suitable for keeping (legally protected species) · For observing in nature only",
   "size": "Total length 10~16cm",
   "distribution": "Rivers flowing into the South Sea (Yeongsangang, Seomjingang, Tamjingang, etc.)",
   "feed": "1 time a day · Only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "They tend to defend their own territory, so they will fight if the tank is cramped. Provide hiding places and a spacious bottom.",
   "care": "They need food that sinks to the bottom and a fine sand or gravel substrate. Clean the bottom and change water so organic matter does not build up.",
   "tip": "Endangered Wildlife Class I. Similar to the Korean sleeper, but lives only in rivers flowing into the South Sea.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it competes for food and spawning sites."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Individuals observed or collected in the wild are prone to illness from stress and poor water quality. Fungal infection is likely when there are wounds, a drop in water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "Fins rot first after bites, wounds, or deteriorating water quality."
    },
    {
     "id": "injury",
     "note": "They are easily injured by bumping into rocks, gravel, or walls, or by jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "careNotes": "⚠️ Legally protected species — This species is designated as endangered wildlife, a natural monument, or the like. Capture, keeping, distribution, and release are prohibited or restricted by law, so do not put it in an aquarium; observe it only in nature. Korean freshwater fish are vulnerable to high summer temperatures and changes in water quality. Keep them in cool water with plenty of oxygen and at low density, and do not release collected wild individuals into other rivers (genetic and pathogen disturbance).",
   "captions": [
    "Southern sleeper",
    "Southern sleeper"
   ]
  },
  "jomgugulchi": {
   "tank": "20L or more · Small group tank",
   "size": "Total length 4~6cm",
   "distribution": "Lower reaches of rivers flowing into the West Sea and South Sea, and still waters with many aquatic plants (also distributed in China)",
   "feed": "1~2 times a day · Only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and attached algae",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "They are generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species of similar size whose temperature and water quality needs match.",
   "care": "They like quiet water with aquatic plants and hiding places. Watch for temperature changes and change water 1 time a week.",
   "tip": "Observation species. Small-bodied and fond of being among aquatic plants. Rarely found in lower river reaches and still waters.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it competes for food and spawning sites."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and sees this small species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot disease is likely when the water temperature drops or when new or wild individuals are introduced."
    },
    {
     "id": "finrot",
     "note": "Fins rot first after bites, wounds, or deteriorating water quality."
    },
    {
     "id": "fungus",
     "note": "Fungal infection is likely when there are wounds, a drop in water temperature, or accumulated organic matter."
    },
    {
     "id": "hypoxia",
     "note": "In summer heat or overcrowding, they breathe at the surface due to a lack of oxygen."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer temperatures and changes in water quality. Keep them in cool water with plenty of oxygen and at low density, and do not release collected wild individuals into other rivers (genetic and pathogen disturbance).",
   "captions": [
    "Microphysogobio koreensis"
   ]
  },
  "mireo": {
   "tank": "30L or more · Group tank",
   "size": "Total length 5~8cm",
   "distribution": "Throughout Korea — clear gravel and rock beds in the middle and upper reaches of rivers",
   "feed": "1 time a day · Only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "They are generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species of similar size whose temperature and water quality needs match.",
   "care": "They need food that sinks to the bottom and a fine sand or gravel substrate. Clean the bottom and change water so organic matter does not build up.",
   "tip": "The pelvic fins form a sucker, so they cling to rocks. A small goby with a short lifespan of 1~2 years.",
   "aka": [
    "Koroke"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it competes for food and spawning sites."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and sees this small species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Fungal infection is likely when there are wounds, a drop in water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "Fins rot first after bites, wounds, or deteriorating water quality."
    },
    {
     "id": "injury",
     "note": "They are easily injured by bumping into rocks, gravel, or walls, or by jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer temperatures and changes in water quality. Keep them in cool water with plenty of oxygen and at low density, and do not release collected wild individuals into other rivers (genetic and pathogen disturbance).",
   "captions": [
    "Mireo (Microphysogobio koreensis)",
    "Mireo (Microphysogobio koreensis)",
    "Mireo (Microphysogobio koreensis)"
   ]
  },
  "galmunmangduk": {
   "tank": "30L or more · Group tank",
   "size": "Total length 5~8cm",
   "distribution": "Lower and middle reaches of rivers flowing into the West Sea and South Sea, and ponds",
   "feed": "1 time a day · Only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "They are generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species of similar size whose temperature and water quality needs match.",
   "care": "They need food that sinks to the bottom and a fine sand or gravel substrate. Clean the bottom and change water so organic matter does not build up.",
   "tip": "The tip of the tongue is split, which is characteristic. They eat small aquatic animals on the bottom.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it competes for food and spawning sites."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and sees this small species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Fungal infection is likely when there are wounds, a drop in water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "Fins rot first after bites, wounds, or deteriorating water quality."
    },
    {
     "id": "injury",
     "note": "They are easily injured by bumping into rocks, gravel, or walls, or by jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer temperatures and changes in water quality. Keep them in cool water with plenty of oxygen and at low density, and do not release collected wild individuals into other rivers (genetic and pathogen disturbance).",
   "captions": [
    "Galmunmangduk (Acanthogobius flavimanus)"
   ]
  },
  "munjeolmangduk": {
   "tank": "60L or more",
   "size": "Total length 12~20cm",
   "distribution": "Estuaries, brackish waters, and coasts nationwide, and lower river reaches",
   "feed": "1 time a day · Only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "They are generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species of similar size whose temperature and water quality needs match.",
   "care": "They need food that sinks to the bottom and a fine sand or gravel substrate. Clean the bottom and change water so organic matter does not build up.",
   "tip": "A large goby living in estuaries and brackish water. It can live in freshwater, but seawater or brackish keeping is the norm.",
   "aka": [
    "Mahaje"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it competes for food and spawning sites."
    },
    {
     "name": "피라미",
     "reason": "This species lives only in freshwater, so its keeping environment differs from brackish and migratory species."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Fungal infection is likely when there are wounds, a drop in water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "Fins rot first after bites, wounds, or deteriorating water quality."
    },
    {
     "id": "injury",
     "note": "They are easily injured by bumping into rocks, gravel, or walls, or by jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer temperatures and changes in water quality. Keep them in cool water with plenty of oxygen and at low density, and do not release collected wild individuals into other rivers (genetic and pathogen disturbance).",
   "captions": [
    "Munjeolmangduk (Acanthogobius lactipes)",
    "Munjeolmangduk (Acanthogobius lactipes)",
    "Munjeolmangduk (Acanthogobius lactipes)"
   ]
  },
  "geomjeongmangduk": {
   "tank": "30L or more · Group tank",
   "size": "Total length 6~10cm",
   "distribution": "Estuaries and brackish waters nationwide, and lower river reaches",
   "feed": "1 time a day · Only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "They are generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species of similar size whose temperature and water quality needs match.",
   "care": "They need food that sinks to the bottom and a fine sand or gravel substrate. Clean the bottom and change water so organic matter does not build up.",
   "tip": "The body is black with white spots on the cheeks. It lives on estuary and brackish-water bottoms and eats small crustaceans.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it competes for food and spawning sites."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and sees this small species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Fungal infection is likely when there are wounds, a drop in water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "Fins rot first after bites, wounds, or deteriorating water quality."
    },
    {
     "id": "injury",
     "note": "They are easily injured by bumping into rocks, gravel, or walls, or by jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer temperatures and changes in water quality. Keep them in cool water with plenty of oxygen and at low density, and do not release collected wild individuals into other rivers (genetic and pathogen disturbance).",
   "captions": [
    "Geomjeongmangduk (Tridentiger obscurus)",
    "Geomjeongmangduk (Tridentiger obscurus)",
    "Geomjeongmangduk (Tridentiger obscurus)"
   ]
  },
  "dujulmangduk": {
   "tank": "30L or more · Group tank",
   "size": "Total length 6~10cm",
   "distribution": "Coasts, estuaries, and brackish waters nationwide (common in the West Sea and South Sea)",
   "feed": "1 time a day · Only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "They are generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species of similar size whose temperature and water quality needs match.",
   "care": "They need food that sinks to the bottom and a fine sand or gravel substrate. Clean the bottom and change water so organic matter does not build up.",
   "tip": "There are two white stripes along the side of the body. It eats small animals on brackish and coastal bottoms.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it competes for food and spawning sites."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and sees this small species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Fungal infection is likely when there are wounds, a drop in water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "Fins rot first after bites, wounds, or deteriorating water quality."
    },
    {
     "id": "injury",
     "note": "They are easily injured by bumping into rocks, gravel, or walls, or by jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer temperatures and changes in water quality. Keep them in cool water with plenty of oxygen and at low density, and do not release collected wild individuals into other rivers (genetic and pathogen disturbance).",
   "captions": [
    "Dujulmangduk (Tridentiger bifasciatus)",
    "Dujulmangduk (Tridentiger bifasciatus)",
    "Dujulmangduk (Tridentiger bifasciatus)"
   ]
  },
  "minmulgeomjeongmangduk": {
   "tank": "30L or more · Group tank",
   "size": "Total length 6~10cm",
   "distribution": "Estuaries on the East Sea and South Sea coasts, and lower reaches of freshwater rivers",
   "feed": "1 time a day · Only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "They are generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species of similar size whose temperature and water quality needs match.",
   "care": "They need food that sinks to the bottom and a fine sand or gravel substrate. Clean the bottom and change water so organic matter does not build up.",
   "tip": "Similar to the dusky tripletooth goby, but readily enters and lives in freshwater too. It lives on the bottoms of estuaries and lower river reaches.",
   "aka": [],
   "avoid": [
    {
     "name": "구피",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it competes for food and spawning sites."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and sees this small species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Fungal infection is likely when there are wounds, a drop in water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "Fins rot first after bites, wounds, or deteriorating water quality."
    },
    {
     "id": "injury",
     "note": "They are easily injured by bumping into rocks, gravel, or walls, or by jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer temperatures and changes in water quality. Keep them in cool water with plenty of oxygen and at low density, and do not release collected wild individuals into other rivers (genetic and pathogen disturbance).",
   "captions": [
    "Minmulgeomjeongmangduk (Tridentiger brevispinis)",
    "Minmulgeomjeongmangduk (Tridentiger brevispinis)"
   ]
  },
  "kkuukjeogu": {
   "tank": "30L or more · Group tank",
   "size": "Total length 6~10cm",
   "distribution": "Lower reaches of coastal rivers and brackish waters of the East Sea and South Sea (Gangwon, Gyeongbuk, Jeonnam)",
   "feed": "1 time a day · Only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "They are generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species of similar size whose temperature and water quality needs match.",
   "care": "They need food that sinks to the bottom and a fine sand or gravel substrate. Clean the bottom and change water so organic matter does not build up.",
   "tip": "A goby that moves between the sea and rivers. It lives on gravel and sand bottoms in lower river reaches.",
   "aka": [
    "Ukigori"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it competes for food and spawning sites."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and sees this small species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Fungal infection is likely when there are wounds, a drop in water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "Fins rot first after bites, wounds, or deteriorating water quality."
    },
    {
     "id": "injury",
     "note": "They are easily injured by bumping into rocks, gravel, or walls, or by jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer temperatures and changes in water quality. Keep them in cool water with plenty of oxygen and at low density, and do not release collected wild individuals into other rivers (genetic and pathogen disturbance).",
   "captions": [
    "Kkuukjeogu (Gymnogobius urotaenia)",
    "Kkuukjeogu (Gymnogobius urotaenia)",
    "Kkuukjeogu (Gymnogobius urotaenia)"
   ]
  },
  "mochimangduk": {
   "tank": "20L or more · Small group tank",
   "size": "Total length 3~5cm",
   "distribution": "Estuaries and tidal flats and brackish pools of the South Sea and West Sea",
   "feed": "1 time a day · Only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "They are generally peaceful, but wild individuals are sensitive. It is safest to keep them with other Korean species of similar size whose temperature and water quality needs match.",
   "care": "They need food that sinks to the bottom and a fine sand or gravel substrate. Clean the bottom and change water so organic matter does not build up.",
   "tip": "A small goby living on estuarine tidal flats and in brackish pools. Brackish to seawater keeping suits it better than freshwater.",
   "aka": [
    "Abehaje"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it competes for food and spawning sites."
    },
    {
     "name": "쏘가리",
     "reason": "It is carnivorous and sees this small species as food."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Fungal infection is likely when there are wounds, a drop in water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "Fins rot first after bites, wounds, or deteriorating water quality."
    },
    {
     "id": "injury",
     "note": "They are easily injured by bumping into rocks, gravel, or walls, or by jumping."
    },
    {
     "id": "anchorworm",
     "note": "Anchor worms can come in attached from the wild, ponds, or aquatic plants."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer temperatures and changes in water quality. Keep them in cool water with plenty of oxygen and at low density, and do not release collected wild individuals into other rivers (genetic and pathogen disturbance).",
   "captions": [
    "Mochimangduk (Mugilogobius abei)"
   ]
  },
  "keunipbaeseu": {
   "tank": "If kept, release and abandonment are prohibited · Keep in isolation",
   "size": "Total length 25~50cm",
   "distribution": "Introduced species native to North America — reservoirs, lakes, and lower river reaches nationwide",
   "feed": "1 time a day or 1 time every 2~3 days · Matched to size",
   "food": [
    "Small fish",
    "Shrimp",
    "Tubifex worms",
    "Pieces of frozen fish"
   ],
   "temper": "Strongly carnivorous and predatory, it sees any fish smaller than its mouth as food. Keep it alone or only with predatory fish of the same size class.",
   "care": "It needs hiding places such as large rocks and driftwood and a spacious tank. Acclimate it to live or frozen food, and prevent jumping with a lid.",
   "tip": "Ecosystem-disturbing species. With its large mouth and strong carnivorous habits, it greatly reduces native fish and crustaceans. Live individuals must not be released or abandoned.",
   "aka": [
    "Bass"
   ],
   "avoid": [
    {
     "name": "피라미",
     "reason": "It is a native species. Ecosystem-disturbing species cannot be kept with or released among native species."
    },
    {
     "name": "참붕어",
     "reason": "It is a native species. Ecosystem-disturbing species cannot be kept with or released among native species."
    },
    {
     "name": "붕어",
     "reason": "It is a native species. Ecosystem-disturbing species cannot be kept with or released among native species."
    },
    {
     "name": "미꾸리",
     "reason": "It is a native species. Ecosystem-disturbing species cannot be kept with or released among native species."
    },
    {
     "name": "송사리",
     "reason": "It is a native species. Ecosystem-disturbing species cannot be kept with or released among native species."
    },
    {
     "name": "블루길",
     "reason": "Both are ecosystem-disturbing species and cannot be kept together or released."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot disease is likely when the water temperature drops or when new or wild individuals are introduced."
    },
    {
     "id": "finrot",
     "note": "Fins rot first after bites, wounds, or deteriorating water quality."
    },
    {
     "id": "costia",
     "note": "Grayish-white mucus (Costia and Trichodina) easily forms on the body surface in wild individuals or when water quality is poor."
    },
    {
     "id": "injury",
     "note": "They are easily injured by bumping into rocks, gravel, or walls, or by jumping."
    }
   ],
   "careNotes": "⚠️ Ecosystem-disturbing species — Releasing or abandoning a live individual can result in legal punishment. Do not move an individual you have already been keeping to another tank; dispose of it in accordance with regulations. Cover the tank with a lid to prevent escape and leakage, and make sure eggs and fry do not get outside either.",
   "captions": [
    "Largemouth bass",
    "Largemouth bass",
    "Largemouth bass"
   ]
  },
  "beullugil": {
   "tank": "If kept, release and abandonment are prohibited · Keep in isolation",
   "size": "Total length 12~25cm",
   "distribution": "Introduced species native to North America — reservoirs, lakes, and lower river reaches nationwide",
   "feed": "1~2 times a day · Only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Aquatic plants and attached algae",
    "Commercial prepared food",
    "Tubifex worms"
   ],
   "temper": "They tend to defend their own territory, so they will fight if the tank is cramped. Provide hiding places and a spacious bottom.",
   "care": "They like places with gentle water flow and aquatic plants and hiding places. Watch for sudden temperature changes and change 20~30% of the water 1 time a week.",
   "tip": "Ecosystem-disturbing species. There is a black spot on the gill cover, and males build nests during the breeding season. Release and abandonment are prohibited.",
   "aka": [
    "Parangbol-ureok (bluegill)"
   ],
   "avoid": [
    {
     "name": "피라미",
     "reason": "It is a native species. Ecosystem-disturbing species cannot be kept with or released among native species."
    },
    {
     "name": "참붕어",
     "reason": "It is a native species. Ecosystem-disturbing species cannot be kept with or released among native species."
    },
    {
     "name": "붕어",
     "reason": "It is a native species. Ecosystem-disturbing species cannot be kept with or released among native species."
    },
    {
     "name": "미꾸리",
     "reason": "It is a native species. Ecosystem-disturbing species cannot be kept with or released among native species."
    },
    {
     "name": "송사리",
     "reason": "It is a native species. Ecosystem-disturbing species cannot be kept with or released among native species."
    },
    {
     "name": "큰입배스",
     "reason": "Both are ecosystem-disturbing species and cannot be kept together or released."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot disease is likely when the water temperature drops or when new or wild individuals are introduced."
    },
    {
     "id": "finrot",
     "note": "Fins rot first after bites, wounds, or deteriorating water quality."
    },
    {
     "id": "fungus",
     "note": "Fungal infection is likely when there are wounds, a drop in water temperature, or accumulated organic matter."
    },
    {
     "id": "dropsy",
     "note": "Scales may stand up and the belly may swell due to poor water quality or bacterial infection."
    }
   ],
   "careNotes": "⚠️ Ecosystem-disturbing species — Releasing or abandoning a live individual can result in legal punishment. Do not move an individual you have already been keeping to another tank; dispose of it in accordance with regulations. Cover the tank with a lid to prevent escape and leakage, and make sure eggs and fry do not get outside either.",
   "captions": [
    "Bluegill",
    "Bluegill",
    "Bluegill"
   ]
  },
  "gamulchi": {
   "tank": "200L or more · Large tank or pond recommended",
   "size": "Total length 30~70cm",
   "distribution": "Throughout Korea — rivers, lakes, reservoirs, and ponds with many aquatic plants",
   "feed": "1 time a day or 1 time every 2~3 days · Matched to size",
   "food": [
    "Small fish",
    "Shrimp",
    "Tubifex worms",
    "Pieces of frozen fish"
   ],
   "temper": "Strongly carnivorous and predatory, it sees any fish smaller than its mouth as food. Keep it alone or only with predatory fish of the same size class.",
   "care": "They supplement breathing with air, so they need a lidded tank with space above the water surface. Watch out for jumping and maintain a water temperature of 15~28℃.",
   "tip": "They can breathe air, so they can live even in water with little oxygen. They come up to the surface to gulp air, and you must also watch out for jumping.",
   "aka": [
    "Snakehead (for food)"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it competes for food and spawning sites."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Fungal infection is likely when there are wounds, a drop in water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "Fins rot first after bites, wounds, or deteriorating water quality."
    },
    {
     "id": "injury",
     "note": "They are easily injured by bumping into rocks, gravel, or walls, or by jumping."
    },
    {
     "id": "ich",
     "note": "White spot disease is likely when the water temperature drops or when new or wild individuals are introduced."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer temperatures and changes in water quality. Keep them in cool water with plenty of oxygen and at low density, and do not release collected wild individuals into other rivers (genetic and pathogen disturbance).",
   "captions": [
    "Snakehead"
   ]
  },
  "deureongheori": {
   "tank": "200L or more · Large tank or pond recommended",
   "size": "Total length 40~80cm",
   "distribution": "Lower reaches of rivers flowing into the West Sea and South Sea, and rice paddies and mudflats (common in Jeonnam and Jeonbuk)",
   "feed": "1 time a day · Only as much as they can eat in 2~3 minutes",
   "food": [
    "Aquatic insects and larvae",
    "Tubifex worms",
    "Small crustaceans",
    "Frozen food (for carnivorous fish)"
   ],
   "temper": "Strongly carnivorous and predatory, it sees any fish smaller than its mouth as food. Keep it alone or only with predatory fish of the same size class.",
   "care": "They supplement breathing with air, so they need a lidded tank with space above the water surface. Watch out for jumping and maintain a water temperature of 15~28℃.",
   "tip": "A snake-like air-breathing fish. The gill openings are small, and it comes up to the surface to gulp air.",
   "aka": [
    "Seon-jang-eo (swamp eel)"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "베타",
     "reason": "They are tropical fish, so the water temperature (usually 24~28℃) does not match."
    },
    {
     "name": "큰입배스",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it preys on small native species."
    },
    {
     "name": "블루길",
     "reason": "It is an ecosystem-disturbing species, so it cannot be kept together or released, and it competes for food and spawning sites."
    }
   ],
   "commonDiseases": [
    {
     "id": "fungus",
     "note": "Fungal infection is likely when there are wounds, a drop in water temperature, or accumulated organic matter."
    },
    {
     "id": "finrot",
     "note": "Fins rot first after bites, wounds, or deteriorating water quality."
    },
    {
     "id": "injury",
     "note": "They are easily injured by bumping into rocks, gravel, or walls, or by jumping."
    },
    {
     "id": "ich",
     "note": "White spot disease is likely when the water temperature drops or when new or wild individuals are introduced."
    }
   ],
   "careNotes": "Korean freshwater fish are vulnerable to high summer temperatures and changes in water quality. Keep them in cool water with plenty of oxygen and at low density, and do not release collected wild individuals into other rivers (genetic and pathogen disturbance).",
   "captions": [
    "AI reference image"
   ]
  },
  "trilineatuscory": {
   "tank": "30L or more",
   "size": "4~5cm",
   "distribution": "South America — sand and gravel beds in the upper Amazon River in Brazil and Peru (Solimões River, etc.)",
   "feed": "1~2 times a day · Sinking food",
   "food": [
    "Sinking food",
    "Frozen bloodworms (finely chopped)",
    "Brine shrimp"
   ],
   "temper": "A peaceful bottom-dwelling species. The more you keep in a group, the more active they are.",
   "care": "Fine sand substrate and hiding places, 20~25% water change 1 time a week. Avoid sudden temperature changes.",
   "tip": "The thick black line and spots along the side are why it is called the 'False Julii.' It is often confused with the Julii corydoras.",
   "aka": [
    "False Julii cory",
    "Trilineatus cory",
    "Julii corydoras"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "It attacks corydoras on the bottom."
    },
    {
     "name": "초록복어",
     "reason": "It is predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "It threatens bottom territory."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spot disease after introducing new individuals."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after bites or wounds."
    },
    {
     "id": "injury",
     "note": "Coarse substrate damages the barbels."
    }
   ],
   "captions": [
    "False Julii corydoras",
    "False Julii corydoras"
   ]
  },
  "sterbaicory": {
   "tank": "40L or more",
   "size": "5~7cm",
   "distribution": "South America — Guaporé River basin in Brazil (a tributary of the Madeira River)",
   "feed": "1~2 times a day · Sinking food",
   "food": [
    "Sinking food",
    "Frozen bloodworms (finely chopped)",
    "Brine shrimp"
   ],
   "temper": "A peaceful bottom-dwelling species. Keeping them in a group makes them more stable.",
   "care": "They like warm water (25~28℃). Fine sand and hiding places, 25% water change 1 time a week.",
   "tip": "The dense white spots on a black body and orange-tinted fins are their charm.",
   "aka": [
    "Sterbai cory",
    "Sterba cory"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "It attacks corydoras on the bottom."
    },
    {
     "name": "초록복어",
     "reason": "It is predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "It threatens bottom territory."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spot disease after introducing new individuals."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after bites or wounds."
    },
    {
     "id": "injury",
     "note": "Coarse substrate damages the belly and barbels."
    }
   ],
   "captions": [
    "Sterbai corydoras",
    "Sterbai corydoras"
   ]
  },
  "bronzecory": {
   "tank": "30L or more",
   "size": "5~7cm",
   "distribution": "South America — sand and gravel beds of Brazil, Venezuela, and Trinidad and Tobago",
   "feed": "1~2 times a day · Sinking food",
   "food": [
    "Sinking food",
    "Frozen bloodworms (finely chopped)",
    "Brine shrimp"
   ],
   "temper": "A peaceful bottom-dwelling species. Keeping them in a group makes them more stable.",
   "care": "Fine sand or gravel substrate and hiding places, 20~25% water change 1 time a week. Avoid sudden temperature changes.",
   "tip": "The original cory species, characterized by a coppery (bronze) metallic sheen on the body. There are many bred varieties such as albino and longfin.",
   "aka": [
    "Bronze cory",
    "Metal cory"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "It attacks corydoras on the bottom."
    },
    {
     "name": "초록복어",
     "reason": "It is predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "It threatens bottom territory."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spot disease after introducing new individuals."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after bites or wounds."
    },
    {
     "id": "injury",
     "note": "Coarse substrate damages the belly and barbels."
    }
   ],
   "captions": [
    "Bronze corydoras",
    "Bronze corydoras"
   ]
  },
  "clownpleco": {
   "tank": "60L or more",
   "size": "8~10cm",
   "distribution": "South America — Rio Negro and Orinoco River basins of Venezuela and Colombia",
   "feed": "1~2 times a day · Driftwood and sinking food",
   "food": [
    "Driftwood (for rasping)",
    "Sinking food",
    "Blanched vegetables",
    "Algae"
   ],
   "temper": "A peaceful bottom-cleaning species. They can be sensitive about territory.",
   "care": "Driftwood is essential (they rasp it for fiber). Cave-like hiding places and a 25% water change 1 time a week.",
   "tip": "Named for the brown and black mottling on the body resembling a clown. A small pleco.",
   "aka": [
    "Panaqolus"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "It is aggressive."
    },
    {
     "name": "초록복어",
     "reason": "It is predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "It threatens bottom territory."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spot disease after introducing new individuals."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after wounds or bites."
    },
    {
     "id": "injury",
     "note": "The body can be injured by coarse substrate or cramped hiding places."
    }
   ],
   "captions": [
    "Clown pleco"
   ]
  },
  "glowlight": {
   "tank": "30L or more",
   "size": "3~4cm",
   "distribution": "South America — Essequibo River basin of Guyana",
   "feed": "1~2 times a day · Small amounts",
   "food": [
    "Powdered flakes",
    "Brine shrimp",
    "Frozen bloodworms (fine)"
   ],
   "temper": "A peaceful schooling species. 6 or more keeps them stable.",
   "care": "They like slightly acidic to neutral water and a planted tank. 20~25% water change 1 time a week.",
   "tip": "A shining orange-red stripe running across the middle of the body is characteristic. Dimming the lighting makes it look even more radiant.",
   "aka": [
    "Glowlight tetra"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "It nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "It may see small species as food."
    },
    {
     "name": "인디언복어",
     "reason": "It is aggressive."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for white spot disease after introducing new individuals."
    },
    {
     "id": "finrot",
     "note": "Watch for tail rot after bites or wounds."
    },
    {
     "id": "velvet",
     "note": "They are vulnerable to velvet disease (pepper disease) when water quality deteriorates."
    }
   ],
   "captions": [
    "Glowlight tetra",
    "Glowlight tetra"
   ]
  },
  "hillstreamloach": {
   "tank": "60L or more · Tank with water flow",
   "size": "5~7cm",
   "distribution": "Gravel and rocks in fast-flowing clear streams of central Vietnam",
   "feed": "1~2 times a day · Algae and attached algae",
   "food": [
    "Algae and attached algae",
    "Blanched spinach",
    "Plant-based sinking food"
   ],
   "temper": "Peaceful but territorial. They may fight among their own kind, so keep them on a spacious rocky bottom.",
   "care": "They need oxygen-rich cool water and strong water flow. High temperatures of 26℃ or above are dangerous. Rock and gravel substrate, 25% water change 1 time a week.",
   "tip": "They cling to rocks with sucker-like pectoral fins and scrape off algae. Because of the leopard pattern they are called 'stingray loaches.'",
   "aka": [
    "River loach",
    "Hillstream loach",
    "Snake loach"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "They are tropical fish, so the water temperature (24~28℃) does not match."
    },
    {
     "name": "네온테트라",
     "reason": "They are tropical fish, so the water temperature does not match, and they dislike water with a current."
    },
    {
     "name": "베타",
     "reason": "The water temperature does not match, and strongly flowing water is a burden."
    },
    {
     "name": "인디언복어",
     "reason": "It is aggressive."
    }
   ],
   "commonDiseases": [
    {
     "id": "ich",
     "note": "White spot disease can occur even in cool water, so observe new individuals."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after wounds or bites."
    },
    {
     "id": "hypoxia",
     "note": "If oxygen is lacking they come up to the surface to breathe — check aeration and water flow."
    }
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "blackaxilchromis": {
   "tank": "60L or more · Saltwater",
   "size": "6~8cm",
   "distribution": "Indo-Pacific — coral reefs from the Red Sea to the western Pacific",
   "feed": "2~3 times a day · Small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "A peaceful schooling species. Keeping them in a group keeps them stable.",
   "care": "The sight of them swimming in a school is beautiful. Change 10~20% of the water every 1~2 weeks.",
   "tip": "The black spot at the base of the pectoral fin is the origin of the name. It resembles the blue-green chromis.",
   "aka": [
    "Black-axil chromis"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Chromis are especially vulnerable to white spot disease, so quarantining new individuals is essential."
    },
    {
     "id": "velvet",
     "note": "Marine velvet spreads quickly, so be careful."
    }
   ],
   "captions": [
    "Black-axil chromis",
    "Black-axil chromis"
   ]
  },
  "diamondgoby": {
   "tank": "80L or more · Saltwater",
   "size": "10~15cm",
   "distribution": "Indo-Pacific — sand beds of coral reefs from the Red Sea to the western Pacific",
   "feed": "2~3 times a day · Small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "Peaceful and cleans the bottom. It can jump, so a tank lid is essential.",
   "care": "It needs a fine coral sand substrate and hiding places. Change 10~20% of the water every 1~2 weeks.",
   "tip": "The orange spots along the side sparkle like diamonds. It takes sand into its mouth and sifts it for food.",
   "aka": [
    "Diamond watchman goby",
    "Orange-spotted goby"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    }
   ],
   "captions": [
    "Diamond goby",
    "Diamond goby"
   ]
  },
  "perculaclown": {
   "tank": "60L or more · Saltwater only",
   "size": "7~9cm",
   "distribution": "Western Pacific — coral reefs of the Philippines, Indonesia, and northern Australia (Great Barrier Reef). Lives in symbiosis with anemones",
   "feed": "1~2 times a day · Small amounts (an amount eaten within 2 minutes)",
   "food": [
    "Marine-only flakes",
    "Mysis shrimp",
    "Frozen brine shrimp",
    "Marine food"
   ],
   "temper": "They are territorial and live in symbiosis with anemones. Among their own kind, a pair will defend its territory.",
   "care": "Saltwater (specific gravity 1.023~1.026) and a hydrometer are essential. Change 10~20% of the water every 1~2 weeks, with biological filtration by live rock. Introduce them to a new tank only after it has matured.",
   "tip": "An orange body with 3 white stripes edged in thick black makes this the 'true percula.' It lives in symbiosis with anemones.",
   "aka": [
    "Percula clownfish",
    "True percula clown",
    "Percula clown"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "마룬클라운",
     "reason": "They have territorial disputes with other clownfish."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease and Brooklynella after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after wounds from fighting."
    }
   ],
   "captions": [
    "Percula clown",
    "Percula clown"
   ]
  },
  "azuredamsel": {
   "tank": "40L or more · Saltwater",
   "size": "5~7cm",
   "distribution": "Eastern Indian Ocean to western Pacific — coral reefs of Indonesia, the Philippines, and northern Australia",
   "feed": "2~3 times a day · Small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "They are territorial and may harass peaceful species. If the tank is large, add them last.",
   "care": "Hardy and good for getting started with saltwater. Change 10~20% of the water every 1~2 weeks.",
   "tip": "A small damsel whose front half is blue and rear half is yellow.",
   "aka": [
    "Azure demoiselle",
    "Azure damselfish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "해마",
     "reason": "Strongly territorial damsels harass slow seahorses."
    },
    {
     "name": "흰동가리",
     "reason": "In a small tank, territorial disputes may arise among themselves."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet and observe in quarantine."
    }
   ],
   "captions": [
    "Azure damsel",
    "Azure damsel"
   ]
  },
  "sailfintang": {
   "tank": "300L or more · Large saltwater",
   "size": "30~40cm",
   "distribution": "Indo-Pacific — coral reefs from Indonesia to the western Pacific",
   "feed": "2~3 times a day · Mainly seaweed",
   "food": [
    "Seaweed",
    "Nori (dried seaweed)",
    "Marine flakes",
    "Blanched vegetables"
   ],
   "temper": "Generally peaceful, but as they grow large they show territoriality. Watch for fights with other tangs of the same family.",
   "care": "Seaweed must be fed consistently. A spacious swimming area and a tank of 300L or more, with 10~20% water changes 2 times a week.",
   "tip": "A marine tang whose dorsal fin spreads like a huge sail. The white stripes on the body are vivid.",
   "aka": [
    "Pacific sailfin tang",
    "Sailfin surgeonfish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "해마",
     "reason": "Slow seahorses lose out in food competition."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Tangs are vulnerable to white spot disease, so quarantining new individuals and stable water quality are key."
    },
    {
     "id": "velvet",
     "note": "Marine velvet must be caught early with copper medication."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after wounds or bites."
    }
   ],
   "captions": [
    "Sailfin tang",
    "Sailfin tang"
   ]
  },
  "scopastang": {
   "tank": "200L or more · Saltwater",
   "size": "20~25cm",
   "distribution": "Indo-Pacific — coral reefs from East Africa to the western Pacific",
   "feed": "2~3 times a day · Mainly seaweed",
   "food": [
    "Seaweed",
    "Nori (dried seaweed)",
    "Marine flakes",
    "Blanched vegetables"
   ],
   "temper": "Generally peaceful, but there are territorial disputes with other tangs of the same family.",
   "care": "Seaweed must be fed consistently. A tank of 200L or more, with 10~20% water changes 2 times a week.",
   "tip": "A tang with fine vertical lines densely covering a brown body. There is a white spine on the caudal peduncle.",
   "aka": [
    "Brown tang",
    "Brown surgeonfish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "해마",
     "reason": "Slow seahorses lose out in food competition."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Tangs are vulnerable to white spot disease, so quarantining new individuals and stable water quality are key."
    },
    {
     "id": "velvet",
     "note": "Marine velvet must be caught early with copper medication."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after wounds or bites."
    }
   ],
   "captions": [
    "Scopas tang",
    "Scopas tang"
   ]
  },
  "yellowtaildamsel": {
   "tank": "40L or more · Saltwater",
   "size": "4~6cm",
   "distribution": "Western Pacific — coral reefs of the Philippines, Indonesia, and northern Australia",
   "feed": "2~3 times a day · Small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "Strongly territorial and may harass peaceful species. If the tank is large, add them last.",
   "care": "Hardy and good for getting started with saltwater. Change 10~20% of the water every 1~2 weeks.",
   "tip": "A small damsel with a vivid blue body and a yellow tail as its highlight.",
   "aka": [
    "Yellowtail blue damsel",
    "Yellowtail damsel"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "해마",
     "reason": "Strongly territorial damsels harass slow seahorses."
    },
    {
     "name": "흰동가리",
     "reason": "In a small tank, territorial disputes may arise among themselves."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet and observe in quarantine."
    }
   ],
   "captions": [
    "Yellowtail damsel",
    "Yellowtail damsel"
   ]
  },
  "yellowcoriswrasse": {
   "tank": "80L or more · Saltwater",
   "size": "8~10cm",
   "distribution": "Eastern Indian Ocean to western Pacific — coral reefs of Indonesia and the Philippines",
   "feed": "2~3 times a day · Small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "They catch and eat small crustaceans. Take care keeping them with shrimp and small snails. Strong jumpers, so a lid is essential.",
   "care": "A fine sand substrate (they sleep in the sand) and live rock holes, and a tank lid. Change 10~20% of the water every 1~2 weeks.",
   "tip": "A wrasse whose vivid yellow body brightens the tank. It buries itself in the sand to sleep.",
   "aka": [
    "Yellow wrasse",
    "Yellow coris wrasse",
    "Canary wrasse"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "클리너쉬림프",
     "reason": "It may eat small crustaceans."
    },
    {
     "name": "페퍼민트쉬림프",
     "reason": "It may eat small crustaceans."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    }
   ],
   "captions": [
    "Yellow coris wrasse",
    "Yellow coris wrasse"
   ]
  },
  "purpletang": {
   "tank": "250L or more · Saltwater",
   "size": "20~25cm",
   "distribution": "Western Indian Ocean — coral reefs of the Red Sea, Arabian Sea, and Persian Gulf",
   "feed": "2~3 times a day · Mainly seaweed",
   "food": [
    "Seaweed",
    "Nori (dried seaweed)",
    "Marine flakes",
    "Blanched vegetables"
   ],
   "temper": "They are somewhat territorial. Watch for fights with other tangs of the same family.",
   "care": "Seaweed must be fed consistently. A tank of 250L or more, with 10~20% water changes 2 times a week.",
   "tip": "A tang whose deep purple body contrasts with a yellow tail. A representative marine fish of the Red Sea.",
   "aka": [
    "Purple tang",
    "Purple surgeonfish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "해마",
     "reason": "Slow seahorses lose out in food competition."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Tangs are vulnerable to white spot disease, so quarantining new individuals and stable water quality are key."
    },
    {
     "id": "velvet",
     "note": "Marine velvet must be caught early with copper medication."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after wounds or bites."
    }
   ],
   "captions": [
    "Purple tang",
    "Purple tang"
   ]
  },
  "bicolorblenny": {
   "tank": "60L or more · Saltwater",
   "size": "8~10cm",
   "distribution": "Indo-Pacific — rocks and coral branches of coral reefs from the Indian Ocean to the western Pacific",
   "feed": "2~3 times a day · Mainly algae and seaweed",
   "food": [
    "Algae",
    "Seaweed",
    "Marine flakes",
    "Blanched vegetables"
   ],
   "temper": "They are territorial and may fight with other blennies. They are peaceful toward other species.",
   "care": "They hide in live rock holes. A mature tank with algae, and 10~20% water changes every 1~2 weeks.",
   "tip": "A blenny divided into two colors: dark at the front, orange-yellow at the rear.",
   "aka": [
    "Bicolor blennyfish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    }
   ],
   "captions": [
    "Bicolor blenny",
    "Bicolor blenny"
   ]
  },
  "tominitang": {
   "tank": "200L or more · Saltwater",
   "size": "12~15cm",
   "distribution": "Western Pacific — coral reefs of Indonesia and the Philippines",
   "feed": "2~3 times a day · Mainly algae and seaweed",
   "food": [
    "Algae",
    "Seaweed",
    "Marine flakes",
    "Blanched vegetables"
   ],
   "temper": "Generally peaceful, but there are territorial disputes with other tangs of the same family.",
   "care": "Seaweed and algae must be fed consistently. A tank of 200L or more, with 10~20% water changes 2 times a week.",
   "tip": "A bristletooth tang with an orange-tinted tail fin and white belly as its highlights. It scrapes and eats algae.",
   "aka": [
    "Bristletooth tomini tang",
    "Orangetip tang"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "해마",
     "reason": "Slow seahorses lose out in food competition."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Tangs are vulnerable to white spot disease, so quarantining new individuals and stable water quality are key."
    },
    {
     "id": "velvet",
     "note": "Marine velvet must be caught early with copper medication."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after wounds or bites."
    }
   ],
   "captions": [
    "Tomini tang",
    "Tomini tang"
   ]
  },
  "cleanerwrasse": {
   "tank": "100L or more · Saltwater",
   "size": "8~12cm",
   "distribution": "Indo-Pacific — 'cleaning stations' on coral reefs from the Red Sea to the Pacific",
   "feed": "2~3 times a day · Small amounts",
   "food": [
    "Mysis shrimp",
    "Marine flakes",
    "Frozen brine shrimp"
   ],
   "temper": "Peaceful and cleans the bodies of large species. If there are few other fish, it is hard for it to obtain food.",
   "care": "It needs a mature tank with other fish present. Change 10~20% of the water every 1~2 weeks. Watch out for jumping.",
   "tip": "A 'cleaner wrasse' with a black stripe and sky-blue stripes that cleans the bodies of large fish.",
   "aka": [
    "Cleaner wrasse",
    "Bluestreak cleaner wrasse"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    },
    {
     "id": "wasting",
     "note": "If there are no other fish and it cannot obtain food (mucus and parasites), it loses weight."
    }
   ],
   "captions": [
    "Bluestreak cleaner wrasse",
    "Bluestreak cleaner wrasse"
   ]
  },
  "purpledottyback": {
   "tank": "60L or more · Saltwater",
   "size": "6~8cm",
   "distribution": "Western Pacific — coral reefs and caves of Indonesia and the Philippines",
   "feed": "2~3 times a day · Small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "They are territorial and guard the area around their own hole. Keep only one of the same species.",
   "care": "Live rock holes and cave hiding places are needed. Change 10~20% of the water every 1~2 weeks. Watch out for jumping.",
   "tip": "The deep magenta body shines under the lighting. It defends a small territory.",
   "aka": [
    "Magenta dottyback",
    "Purple dottybackfish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "해마",
     "reason": "Strongly territorial dottybacks harass slow seahorses."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    }
   ],
   "captions": [
    "Purple dottyback",
    "Purple dottyback"
   ]
  },
  "onespotfoxface": {
   "tank": "200L or more · Saltwater",
   "size": "20~25cm",
   "distribution": "Western Pacific — coral reefs of Indonesia, the Philippines, and Fiji (the dorsal fin spines are venomous)",
   "feed": "2~3 times a day · Mainly seaweed",
   "food": [
    "Seaweed",
    "Marine flakes",
    "Blanched vegetables",
    "Nori"
   ],
   "temper": "Peaceful, but the dorsal fin has mild venom, so be careful when handling.",
   "care": "Feed plenty of seaweed. A tank of 200L or more, with 10~20% water changes 2 times a week.",
   "tip": "A foxface with one distinct black spot on its side. When startled, its body color may become blotchy.",
   "aka": [
    "One-spot foxface",
    "Blotched foxface"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Foxfaces are vulnerable to white spot disease, so quarantining new individuals is important."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    }
   ],
   "captions": [
    "One-spot foxface",
    "One-spot foxface"
   ]
  },
  "purplefirefish": {
   "tank": "60L or more · Saltwater",
   "size": "7~9cm",
   "distribution": "Indo-Pacific — reef slopes from Indonesia to the western Pacific",
   "feed": "2~3 times a day · Small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "Peaceful and timid. Do not keep them with aggressive species.",
   "care": "A lid or mesh to prevent jumping is essential. Live rock hiding places with many holes, and 10~20% water changes every 1~2 weeks.",
   "tip": "An arrow-shaped body blending purple, orange, and pink hues. Timid and a strong jumper.",
   "aka": [
    "Decorated dartfish",
    "Purple fire goby"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "블루데빌",
     "reason": "They are harassed by strongly territorial damsels."
    },
    {
     "name": "식스라인뷰라스",
     "reason": "They are harassed by aggressive wrasses."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "They are vulnerable to marine velvet, so quarantine observation is important."
    }
   ],
   "captions": [
    "Purple firefish",
    "Purple firefish"
   ]
  },
  "sapphiredamsel": {
   "tank": "40L or more · Saltwater",
   "size": "4~6cm",
   "distribution": "Western Pacific — coral reefs of Indonesia and the Philippines",
   "feed": "2~3 times a day · Small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "They are territorial, but fine unless the tank is small.",
   "care": "Hardy and good for getting started with saltwater. Change 10~20% of the water every 1~2 weeks.",
   "tip": "A deep, vivid blue body like a sapphire. The color changes depending on condition.",
   "aka": [
    "Springer's damsel",
    "Springer's damsel"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "해마",
     "reason": "Strongly territorial damsels harass slow seahorses."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet and observe in quarantine."
    }
   ],
   "captions": [
    "Blue sapphire damsel",
    "Blue sapphire damsel"
   ]
  },
  "midasblenny": {
   "tank": "80L or more · Saltwater",
   "size": "10~13cm",
   "distribution": "Indo-Pacific — coral reefs from the Red Sea to the western Pacific",
   "feed": "2~3 times a day · Small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "Peaceful, but they defend their own hiding place.",
   "care": "Live rock holes and a spacious swimming area, and a tank lid. Change 10~20% of the water every 1~2 weeks.",
   "tip": "A blenny that swims freely through the water column with a golden body.",
   "aka": [
    "Gold blenny"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    }
   ],
   "captions": [
    "Midas blenny",
    "Midas blenny"
   ]
  },
  "powderbluetang": {
   "tank": "300L or more · Large saltwater",
   "size": "20~25cm",
   "distribution": "Indian Ocean — coral reefs from East Africa to western Indonesia",
   "feed": "2~3 times a day · Mainly seaweed",
   "food": [
    "Seaweed",
    "Nori (dried seaweed)",
    "Marine flakes",
    "Frozen seaweed"
   ],
   "temper": "Active and territorial. Watch for fights with other tangs of the same family.",
   "care": "A spacious tank with plenty of swimming room, seaweed feeding, and 10~20% water changes 2 times a week. Quarantining new individuals is essential.",
   "tip": "A tang with a sky-blue body, black face, and vivid yellow dorsal fin. Vulnerable to white spot disease.",
   "aka": [
    "Powder blue tang",
    "Blue surgeonfish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "해마",
     "reason": "Slow seahorses lose out in food competition."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Powder blue tangs are especially vulnerable to white spot disease and marine ich, so quarantining new individuals is essential."
    },
    {
     "id": "velvet",
     "note": "Marine velvet spreads rapidly, so early quarantine and treatment are key."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after wounds or bites."
    }
   ],
   "captions": [
    "Powder blue tang",
    "Powder blue tang"
   ]
  },
  "lyretailanthias": {
   "tank": "150L or more · Saltwater",
   "size": "10~15cm",
   "distribution": "Indo-Pacific — reef slopes from the Red Sea to the western Pacific",
   "feed": "3~4 times a day · Small amounts",
   "food": [
    "Mysis shrimp",
    "Marine flakes",
    "Frozen brine shrimp"
   ],
   "temper": "A peaceful schooling species. One male with several females is natural.",
   "care": "They swim actively, so food must be given often (small amounts 3~4 times a day). 150L or more, with 10~20% water changes every 1~2 weeks.",
   "tip": "Males are reddish-orange and females orange, with the tail tip shaped like a lyre. They swim in schools.",
   "aka": [
    "Lyretail anthias",
    "Sea goldie"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    },
    {
     "id": "wasting",
     "note": "If they cannot eat often, they lose weight — give small amounts several times a day."
    }
   ],
   "captions": [
    "Lyretail anthias",
    "Lyretail anthias"
   ]
  },
  "melanuruswrasse": {
   "tank": "100L or more · Saltwater",
   "size": "10~13cm",
   "distribution": "Western Pacific — coral reefs and sand flats of Indonesia, the Philippines, and northern Australia",
   "feed": "2~3 times a day · Small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "They catch and eat small crustaceans. Take care keeping them with shrimp and small snails. Strong jumpers, so a lid is essential.",
   "care": "A fine sand substrate (they sleep in the sand) and live rock holes, and a tank lid. Change 10~20% of the water every 1~2 weeks.",
   "tip": "The red and green stripes on the body and the black spot on the caudal peduncle are the highlights. It buries itself in the sand to sleep.",
   "aka": [
    "Tailspot wrasse",
    "Harlequin coris"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "클리너쉬림프",
     "reason": "It may eat small crustaceans."
    },
    {
     "name": "페퍼민트쉬림프",
     "reason": "It may eat small crustaceans."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    }
   ],
   "captions": [
    "Melanurus wrasse",
    "Melanurus wrasse"
   ]
  },
  "maroonclown": {
   "tank": "80L or more · Saltwater only",
   "size": "10~15cm",
   "distribution": "Indo-Pacific — coral reefs of Indonesia, the Philippines, and northern Australia (lives in symbiosis with anemones)",
   "feed": "2~3 times a day · Small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "Strongly territorial. They guard the area around their own anemone and fight with other clownfish.",
   "care": "Having an anemone is good. A tank of 80L or more, with 10~20% water changes every 1~2 weeks.",
   "tip": "A deep red-brown body with 2~3 white stripes and spines on the cheeks. The 'gold stripe' line is famous.",
   "aka": [
    "Gold stripe maroon clown",
    "Maroon clownfish",
    "Spinecheek clown"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "흰동가리",
     "reason": "They have territorial disputes with other clownfish."
    },
    {
     "name": "퍼큘라클라운",
     "reason": "They have territorial disputes with other clownfish."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease and Brooklynella after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after wounds from fighting."
    }
   ],
   "captions": [
    "Maroon clown",
    "Maroon clown"
   ]
  },
  "flamehawkfish": {
   "tank": "60L or more · Saltwater",
   "size": "8~10cm",
   "distribution": "Western Pacific — coral reefs of Indonesia, the Philippines, and Pacific islands",
   "feed": "2~3 times a day · Small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp",
    "Shrimp"
   ],
   "temper": "Peaceful, but they eat shrimp and small crustaceans. They can jump, so a tank lid is needed.",
   "care": "They perch and rest on live rock and rocks. Change 10~20% of the water every 1~2 weeks.",
   "tip": "The vivid red body with a black band, large eyes, and high-set pectoral fins are its charm.",
   "aka": [
    "Flame hawk",
    "Flame hawkfish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "클리너쉬림프",
     "reason": "It may eat shrimp."
    },
    {
     "name": "페퍼민트쉬림프",
     "reason": "It may eat shrimp."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    }
   ],
   "captions": [
    "Flame hawkfish",
    "Flame hawkfish"
   ]
  },
  "bicolordottyback": {
   "tank": "60L or more · Saltwater",
   "size": "6~8cm",
   "distribution": "Western Pacific — coral reefs of Indonesia and the Philippines",
   "feed": "2~3 times a day · Small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "Strongly territorial and may harass peaceful species.",
   "care": "Live rock hole hiding places are needed. Change 10~20% of the water every 1~2 weeks. Watch out for jumping.",
   "tip": "A two-tone dottyback, magenta at the front and yellow at the rear. It is territorial.",
   "aka": [
    "Royal dottyback",
    "Bicolor dottybackfish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "파이어피시",
     "reason": "The dottyback harasses timid firefish."
    },
    {
     "name": "해마",
     "reason": "Strongly territorial dottybacks harass slow seahorses."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    }
   ],
   "captions": [
    "Bicolor dottyback",
    "Bicolor dottyback"
   ]
  },
  "desjardinitang": {
   "tank": "300L or more · Large saltwater",
   "size": "30~40cm",
   "distribution": "Indian Ocean — coral reefs from the Red Sea to Indonesia",
   "feed": "2~3 times a day · Mainly seaweed",
   "food": [
    "Seaweed",
    "Nori (dried seaweed)",
    "Marine flakes",
    "Blanched vegetables"
   ],
   "temper": "Generally peaceful, but as they grow large they show territoriality. Watch for fights with other tangs of the same family.",
   "care": "Seaweed must be fed consistently. A spacious swimming area and a tank of 300L or more, with 10~20% water changes 2 times a week.",
   "tip": "An Indian Ocean subspecies of the sailfin tang, with darker spots on the body and a darker yellow spot on the tail.",
   "aka": [
    "Sailfin tang desjardini",
    "Indian Ocean sailfin tang"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "해마",
     "reason": "Slow seahorses lose out in food competition."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Tangs are vulnerable to white spot disease, so quarantining new individuals and stable water quality are key."
    },
    {
     "id": "velvet",
     "note": "Marine velvet must be caught early with copper medication."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after wounds or bites."
    }
   ],
   "captions": [
    "Desjardini tang",
    "Desjardini tang"
   ]
  },
  "tailspotblenny": {
   "tank": "60L or more · Saltwater",
   "size": "6~8cm",
   "distribution": "Western Pacific — coral reefs of Indonesia and the Philippines",
   "feed": "2~3 times a day · Mainly algae and seaweed",
   "food": [
    "Algae",
    "Seaweed",
    "Marine flakes",
    "Blanched vegetables"
   ],
   "temper": "They are territorial and may fight with other blennies. They are peaceful toward other species.",
   "care": "They hide in live rock holes. A mature tank with algae, and 10~20% water changes every 1~2 weeks.",
   "tip": "A cute small blenny with a black spot on the caudal peduncle and a stripe below the eye.",
   "aka": [
    "Tailspot coral blenny",
    "Tailspot blennyfish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    }
   ],
   "captions": [
    "Tailspot blenny",
    "Tailspot blenny"
   ]
  },
  "starryblenny": {
   "tank": "80L or more · Saltwater",
   "size": "10~13cm",
   "distribution": "Western Pacific — coral reefs and rocks of Indonesia and the Philippines",
   "feed": "2~3 times a day · Mainly algae and seaweed",
   "food": [
    "Algae",
    "Seaweed",
    "Marine flakes",
    "Blanched vegetables"
   ],
   "temper": "They are territorial and may fight with other blennies. They are peaceful toward other species.",
   "care": "A mature tank with plenty of algae is good. Change 10~20% of the water every 1~2 weeks.",
   "tip": "A blenny with white spots scattered like stars over its whole body. It scrapes and eats algae.",
   "aka": [
    "Starry blennyfish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    }
   ],
   "captions": [
    "Starry blenny",
    "Starry blenny"
   ]
  },
  "neonbluegoby": {
   "tank": "40L or more · Saltwater",
   "size": "4~5cm",
   "distribution": "Western Atlantic — coral reefs from Florida to the Caribbean Sea",
   "feed": "2~3 times a day · Small amounts",
   "food": [
    "Mysis shrimp",
    "Marine flakes",
    "Frozen brine shrimp"
   ],
   "temper": "Peaceful and small. It cleans the bodies of other fish.",
   "care": "Live rock hole hiding places and a tank lid are needed. Change 10~20% of the water every 1~2 weeks.",
   "tip": "The neon-blue stripe running across the side is the origin of the name. It cleans the bodies of large fish.",
   "aka": [
    "Neon goby",
    "Blue neon goby",
    "Cleaning goby"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    }
   ],
   "captions": [
    "Neon blue goby"
   ]
  },
  "spottedmandarin": {
   "tank": "120L or more · Live rock essential",
   "size": "6~8cm",
   "distribution": "Western Pacific — coral reefs and rocks of Indonesia, the Philippines, and northern Australia",
   "feed": "Several times a day · Mainly live food",
   "food": [
    "Copepods (live)",
    "Amphipods",
    "Mysis shrimp (some individuals)"
   ],
   "temper": "Peaceful but slow, and prone to starving as other species snatch its food. Keep alone or as a pair in a quiet tank.",
   "care": "Long-term keeping is difficult without live copepods and live rock. Put them in a tank where the live rock is sufficiently mature, with 10~20% water changes 2 times a week.",
   "tip": "A mandarin covered in teal and black circle patterns on its body. It eats mainly live food.",
   "aka": [
    "Picturesque dragonet",
    "Spotted mandarin fish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "옐로탱",
     "reason": "Greedy eaters that snatch the mandarin's food (copepods)."
    },
    {
     "name": "블루탱",
     "reason": "They swim actively, stressing the slow mandarin."
    }
   ],
   "commonDiseases": [
    {
     "id": "wasting",
     "note": "Mandarins must eat live copepods, so they easily starve and lose weight."
    },
    {
     "id": "marineich",
     "note": "The thick mucus layer makes them less prone to white spot disease, but quarantining new individuals is basic."
    },
    {
     "id": "velvet",
     "note": "If they contract marine velvet they weaken greatly, so quarantine early."
    }
   ],
   "captions": [
    "Spotted mandarin",
    "Spotted mandarin"
   ]
  },
  "filefish": {
   "tank": "80L or more · Saltwater",
   "size": "8~10cm",
   "distribution": "Indo-Pacific — coral reefs and seagrass beds from Indonesia to the western Pacific",
   "feed": "2~3 times a day · Small amounts",
   "food": [
    "Aiptasia",
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "Peaceful, but they may bother mushroom anemones and corals.",
   "care": "In a reef tank they may peck and eat corals, so take care. Change 10~20% of the water every 1~2 weeks.",
   "tip": "A small filefish camouflaged by the mottled pattern on its body. It readily eats the harmful anemone 'aiptasia.'",
   "aka": [
    "Bristletail filefish",
    "Aiptasia filefish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    },
    {
     "name": "산호",
     "reason": "It may peck and eat coral polyps, so care is needed in a reef tank."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    }
   ],
   "captions": [
    "Aiptasia filefish",
    "Aiptasia filefish"
   ]
  },
  "sleepergoby": {
   "tank": "80L or more · Saltwater",
   "size": "12~15cm",
   "distribution": "Indo-Pacific — sand beds of coral reefs from the Red Sea to the western Pacific",
   "feed": "2~3 times a day · Small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "Peaceful and sifts sand on the bottom for food. It can jump, so a tank lid is essential.",
   "care": "It needs a fine coral sand substrate and hiding places. Change 10~20% of the water every 1~2 weeks.",
   "tip": "A bottom goby with vivid yellow stripes on the head and a white body. It takes sand into its mouth and sifts it for food.",
   "aka": [
    "Bluestreak goby",
    "Sleeper goby"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    }
   ],
   "captions": [
    "Goldhead sleeper goby",
    "Goldhead sleeper goby"
   ]
  },
  "engineergoby": {
   "tank": "120L or more · Saltwater",
   "size": "15~30cm",
   "distribution": "Western Pacific — sand flats of coral reefs in the Philippines and Indonesia",
   "feed": "2~3 times a day · Small amounts",
   "food": [
    "Marine flakes",
    "Mysis shrimp",
    "Frozen brine shrimp"
   ],
   "temper": "A peaceful schooling species. They dig burrows and live in pairs.",
   "care": "A fine sand substrate (2~5cm) and rock hiding places, and a tank lid are needed. Change 10~20% of the water every 1~2 weeks.",
   "tip": "When young they have white stripes; as they grow they change to a black body with white spots. They dig burrows in the sand.",
   "aka": [
    "Convict blenny",
    "Engineer gobyfish"
   ],
   "avoid": [
    {
     "name": "라이언피시",
     "reason": "A large carnivorous fish that eats small species and shrimp."
    },
    {
     "name": "클라운트리거",
     "reason": "It is aggressive and eats invertebrates."
    }
   ],
   "commonDiseases": [
    {
     "id": "marineich",
     "note": "Watch for marine white spot disease after introducing new individuals."
    },
    {
     "id": "velvet",
     "note": "Watch out for marine velvet."
    }
   ],
   "captions": [
    "Engineer goby",
    "Engineer goby"
   ]
  },
  "chilirasbora": {
   "aka": [
    "Chili rasbora",
    "Mosquito rasbora"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins, injuring tiny fish."
    },
    {
     "name": "엔젤피시",
     "reason": "As it grows, it may see tiny fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Needs a fully cycled, stable tank. Soft, acidic water with tannins (blackwater), dim lighting and dense plants bring out its colour. Keep the current gentle and change 20% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Sensitive to temperature and water-quality swings; ich appears easily."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality is unstable."
    },
    {
     "id": "finrot",
     "note": "Being chased or injured by larger fish can lead to fin rot."
    }
   ],
   "distribution": "Peat swamps and blackwater streams of southern Borneo (Kalimantan), Indonesia",
   "feed": "1–2 times a day · very small amounts, sized to its mouth",
   "food": [
    "Micropellet / fine floating food",
    "Baby brine shrimp",
    "Frozen cyclops",
    "Microworms"
   ],
   "size": "1.5–2cm",
   "tank": "40L or more · 45×30cm recommended",
   "temper": "A peaceful but timid, tiny schooling fish. A group of 8–10 or more feels secure; larger fish may see it as food.",
   "tip": "At about 2 cm, it is among the smallest aquarium fish. Look for a vivid chili-red body with a black lateral stripe; males are redder and slimmer than females.",
   "captions": [
    "Chili rasbora (male)"
   ]
  },
  "phoenixrasbora": {
   "aka": [
    "Phoenix rasbora",
    "Merah rasbora"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins, injuring tiny fish."
    },
    {
     "name": "엔젤피시",
     "reason": "As it grows, it may see tiny fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Needs the same blackwater care as the chili rasbora: soft, acidic water with tannins and leaf litter, dim lighting and dense plants. Keep the current gentle and change 20% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Sensitive to temperature and water-quality swings; ich appears easily."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality is unstable."
    },
    {
     "id": "finrot",
     "note": "Being chased or injured by larger fish can lead to fin rot."
    }
   ],
   "distribution": "Peat swamps and blackwater of southern Borneo (Central Kalimantan), Indonesia",
   "feed": "1–2 times a day · very small amounts, sized to its mouth",
   "food": [
    "Micropellet / fine floating food",
    "Baby brine shrimp",
    "Frozen cyclops",
    "Microworms"
   ],
   "size": "1.5–2cm",
   "tank": "40L or more · 45×30cm recommended",
   "temper": "A peaceful, quiet, tiny schooling fish. A group of 8–10 or more feels secure; do not mix it with larger fish.",
   "tip": "Red pigment gathers mainly around the dark blotch on the mid-flank, giving it a unique pattern. It is a close relative of the chili rasbora, and males show stronger red.",
   "captions": [
    "Phoenix rasbora (male)"
   ]
  },
  "emeraldrasbora": {
   "aka": [
    "Emerald dwarf rasbora",
    "Emerald dwarf danio"
   ],
   "avoid": [
    {
     "name": "갤럭시라스보라",
     "reason": "A close relative; they may hybridise, so do not keep them together."
    },
    {
     "name": "엔젤피시",
     "reason": "As it grows, it may see small fish as food."
    },
    {
     "name": "수마트라",
     "reason": "Its busy chasing stresses the shy emerald dwarf rasbora."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "care": "Keep slightly alkaline, medium-hard water like the lake it comes from, at a cool 21–25°C. Acidic water and tannins do not suit it. Plant densely for cover, keep lighting dim and the current gentle.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Males spar and may tear fins; watch for fin rot afterwards."
    },
    {
     "id": "velvet",
     "note": "Velvet can appear if water quality drops."
    }
   ],
   "distribution": "Lake Inle and nearby springs and wetlands, Shan State, Myanmar (endemic; endangered)",
   "feed": "1–2 times a day · small amounts, sized to its mouth",
   "food": [
    "Powdered flakes",
    "Baby brine shrimp",
    "Frozen cyclops",
    "Micropellet / fine floating food"
   ],
   "size": "2–2.5cm",
   "tank": "40L or more · 60×30cm recommended",
   "temper": "A timid, peaceful schooling fish. Better in a group of 10 or more; males occasionally nip each other's fins. Avoid large or boisterous tankmates.",
   "tip": "Deep blue-green body with clear red horizontal stripes. Native to Lake Inle in Myanmar; avoid keeping it with the galaxy rasbora because the two may hybridise.",
   "captions": [
    "Emerald dwarf rasbora school (planted tank)"
   ]
  },
  "kubotairasbora": {
   "aka": [
    "Kubotai rasbora",
    "Green neon rasbora"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins, injuring tiny fish."
    },
    {
     "name": "엔젤피시",
     "reason": "As it grows, it may see tiny fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Keep it in a cycled, stable tank. Slightly acidic to neutral soft water, dense plants and a gentle current suit it; change 20–30% of the water once a week. Adding it to a brand-new tank causes water-quality shock.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality drops."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after bites or wounds."
    }
   ],
   "distribution": "Clear streams and small tributaries of western Thailand and southern Myanmar (Salween drainage)",
   "feed": "1–2 times a day · small amounts",
   "food": [
    "Micropellet / fine floating food",
    "Baby brine shrimp",
    "Frozen cyclops",
    "Powdered flakes"
   ],
   "size": "1.5–2.5cm",
   "tank": "40L or more · 50×30cm recommended",
   "temper": "A peaceful, lively, tiny schooling fish. Most settled in a group of 8–10 or more; it moves in shoals among the plants.",
   "tip": "A neon-green line runs down the middle of its body above a yellow belly. Also called the green neon rasbora.",
   "captions": [
    "Kubotai rasbora"
   ]
  },
  "hengelirasbora": {
   "aka": [
    "Hengeli rasbora",
    "Glowlight rasbora"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Likes soft, slightly acidic water in a planted tank. Its orange line glows best under dim lighting. Change 20–25% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after bites or wounds."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality drops."
    }
   ],
   "distribution": "Peat swamps and slow streams of Sumatra and Borneo, Indonesia",
   "feed": "1–2 times a day · as much as it eats within 2–3 minutes",
   "food": [
    "Powdered flakes",
    "Brine shrimp",
    "Frozen bloodworms (fine)"
   ],
   "size": "3–4cm",
   "tank": "40L or more",
   "temper": "A peaceful schooling fish. A group of 6–8 or more is settled, and it mixes well with harlequin rasboras.",
   "tip": "A thin orange-red line glows just above its black stripe, earning it the name glowlight rasbora. Smaller and slimmer than the harlequin rasbora.",
   "captions": [
    "Hengeli rasbora"
   ]
  },
  "clownkillifish": {
   "aka": [
    "Clown killi",
    "Clown killie",
    "Banded panchax"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Chases and nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Only for a mature, cycled tank. Soft, acidic water, floating plants and hiding spots, dim lighting and a gentle current suit it. Keep a tight lid to stop it jumping, and change 20% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after male sparring or bites."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality is unstable."
    }
   ],
   "distribution": "Slow streams and swamps of the coastal lowlands of Guinea, Sierra Leone and Liberia, West Africa",
   "feed": "1–2 times a day · small amounts near the surface",
   "food": [
    "Powdered flakes",
    "Baby brine shrimp",
    "Frozen bloodworms (fine)",
    "Frozen cyclops"
   ],
   "size": "3–3.5cm",
   "tank": "40L or more · lid essential",
   "temper": "Peaceful, though males will defend small territories. It stays near the surface and is a strong jumper, so a lid is essential.",
   "tip": "Blue eyes, a tiger-banded body and a fan tail ringed in red, blue and yellow. Males have the showier tail.",
   "captions": [
    "Clown killifish (male)"
   ]
  },
  "lampeye": {
   "aka": [
    "Norman's lampeye",
    "Norman's lampeye killifish"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Chases and nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "As it grows, it may see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Keep water stable in a mature, cycled tank. Neutral to slightly acidic water, floating plants, dim lighting and a gentle current suit it. Keep a group of 8 or more and change 20% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after bites or wounds."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality is unstable."
    }
   ],
   "distribution": "Small rivers and swamps across the savannah of West and Central Africa (Senegal to Chad and Cameroon)",
   "feed": "1–2 times a day · small amounts",
   "food": [
    "Powdered flakes",
    "Baby brine shrimp",
    "Frozen cyclops",
    "Frozen bloodworms (fine)"
   ],
   "size": "3–4cm",
   "tank": "40L or more · lid recommended",
   "temper": "A peaceful schooling fish. It shoals near the surface and jumps well, so keep a lid on.",
   "tip": "The brighter the upper half of its eye glows electric blue, the better — the light dims, the glow shows. Males have longer, more pointed fins.",
   "captions": [
    "Norman's lampeye"
   ]
  },
  "boesemanirainbow": {
   "aka": [
    "Boesemani",
    "Boeseman's rainbowfish"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "지브라시클리드",
     "reason": "Aggressive and requires alkaline water."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "care": "Needs a tank at least 4 feet long with room to swim, slightly alkaline to neutral harder water at 25–28°C and strong filtration. Change 25% of the water once a week. Full colour takes about a year to develop.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after fin nipping or wounds."
    },
    {
     "id": "columnaris",
     "note": "If the water is warm and quality is poor, white patches spread over the mouth and fins."
    }
   ],
   "distribution": "Lake Ajamaru and Lake Aitinjo, Vogelkop Peninsula, West Papua, Indonesia (endemic)",
   "feed": "1–2 times a day · as much as it eats in 2–3 minutes, plus greens",
   "food": [
    "Flakes",
    "Brine shrimp",
    "Frozen bloodworms",
    "Plant-based food (spirulina)"
   ],
   "size": "Male 8–10cm · female 7–8cm",
   "tank": "120L or more · 4ft recommended",
   "temper": "An active schooling fish. In a group of 6 or more, males show their best colour as they school through a roomy tank.",
   "tip": "The male's body is split in two: blue-grey at the front, orange-yellow at the rear. Endangered in the wild, so only captive-bred fish are sold.",
   "captions": [
    "Boesemani rainbowfish (male)",
    "Boesemani rainbowfish"
   ]
  },
  "forktailrainbow": {
   "aka": [
    "Forktail blue-eye",
    "Popondetta"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Slightly alkaline to neutral harder water at 24–28°C, a planted tank and some water movement suit it. Change 20–25% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after fin nipping or wounds."
    },
    {
     "id": "columnaris",
     "note": "If the water is warm and quality is poor, white patches spread over the mouth and fins."
    }
   ],
   "distribution": "Planted rainforest streams of eastern Papua New Guinea (Northern and Milne Bay provinces)",
   "feed": "1–2 times a day · small amounts",
   "food": [
    "Flakes",
    "Brine shrimp",
    "Frozen bloodworms (fine)",
    "Frozen cyclops"
   ],
   "size": "4.5–6cm",
   "tank": "50L or more · 60×30cm recommended",
   "temper": "A peaceful, lively schooling fish. Keep 6–8 or more; males display by spreading their fins at each other.",
   "tip": "Bright blue eyes, yellow fins and a deeply forked tail give it its name. Males are the showier sex.",
   "captions": [
    "Forktail rainbowfish (male)",
    "Forktail rainbowfish (female)"
   ]
  },
  "paskairainbow": {
   "aka": [
    "Paskai's blue-eye",
    "Paska's blue-eye"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Like the slow rainforest streams of southern New Guinea, it wants soft, slightly acidic water (pH 6.0–6.5 in the wild) at 22–26°C, floating plants, hiding spots and a gentle current. Change 20% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after bites or wounds."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality is unstable."
    }
   ],
   "distribution": "Slow, tannin-stained rainforest streams of southern Papua New Guinea (upper Fly River near Kiunga)",
   "feed": "1–2 times a day · very small amounts",
   "food": [
    "Powdered flakes",
    "Baby brine shrimp",
    "Frozen cyclops",
    "Frozen bloodworms (fine)"
   ],
   "size": "3–3.5cm",
   "tank": "40L or more · 60cm recommended",
   "temper": "Peaceful but still rare in the hobby. Keep a group of 8 or more and fit a lid, as it jumps well.",
   "tip": "The body is semi-translucent; males carry yellow, orange and red fins scattered with small black spots. Females have plain fins.",
   "captions": [
    "AI reference image (Paskai's blue-eye)"
   ]
  },
  "redphantomtetra": {
   "aka": [
    "Red phantom tetra",
    "Red phantom"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Likes soft, slightly acidic water in a planted tank. Dim lighting and a dark substrate bring out the red. Change 20–25% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Wounds from male displaying and sparring can lead to fin rot."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality drops."
    }
   ],
   "distribution": "Small tributaries and flooded forests of the upper and middle Orinoco basin, Colombia and Venezuela",
   "feed": "1–2 times a day · small amounts",
   "food": [
    "Powdered flakes",
    "Brine shrimp",
    "Frozen bloodworms (fine)"
   ],
   "size": "3–4cm",
   "tank": "40L or more",
   "temper": "A peaceful schooling fish. Males spread their fins and spar lightly with each other; a group of 6 or more is settled.",
   "tip": "Similar to the black phantom tetra, but the whole body is red, with a dark blotch behind the gill and red fins.",
   "captions": [
    "Red phantom tetra school"
   ]
  },
  "rosytetra": {
   "aka": [
    "Rosy tetra",
    "Ornate tetra"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Likes soft, slightly acidic water with tannins in a planted tank. Change 20–25% of the water once a week and keep the temperature steady.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after fin nipping or wounds."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality drops."
    }
   ],
   "distribution": "Slow tributaries of the Amazon basin in Guyana, Suriname and Brazil",
   "feed": "1–2 times a day · small amounts",
   "food": [
    "Powdered flakes",
    "Brine shrimp",
    "Frozen bloodworms (fine)"
   ],
   "size": "3.5–4.5cm",
   "tank": "40L or more",
   "temper": "A peaceful schooling fish. Males raise a black dorsal fin to display; a group of 6 or more is settled.",
   "tip": "Pale pink body, a black dorsal fin edged in white and red fins are its marks. Also sold as the ornate tetra.",
   "captions": [
    "Rosy tetra (male)"
   ]
  },
  "emperortetra": {
   "aka": [
    "Emperor tetra"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Likes soft, slightly acidic water, dim lighting and a planted tank. Change 20–25% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Wounds from male displaying and sparring can lead to fin rot."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality drops."
    }
   ],
   "distribution": "Atrato and San Juan river basins, Colombia",
   "feed": "1–2 times a day · small amounts",
   "food": [
    "Powdered flakes",
    "Brine shrimp",
    "Frozen bloodworms (fine)"
   ],
   "size": "4–5cm",
   "tank": "40L or more",
   "temper": "Peaceful, though males display with their tails and defend small spaces. Keep 6 or more with more females than males.",
   "tip": "A dark body with metallic blue sheen and a yellow tail drawn out through the middle. Males have blue eyes and a longer tail point.",
   "captions": [
    "Emperor tetra (male)"
   ]
  },
  "goldtetra": {
   "aka": [
    "Gold tetra"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Likes soft, slightly acidic water in a planted tank. Change 20–25% of the water once a week and keep the temperature at 24–28°C.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after bites or wounds."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality drops."
    }
   ],
   "distribution": "Coastal rivers and floodplains of Guyana, Suriname, French Guiana, Peru and Brazil",
   "feed": "1–2 times a day · small amounts",
   "food": [
    "Powdered flakes",
    "Brine shrimp",
    "Frozen bloodworms (fine)"
   ],
   "size": "3.5–5cm",
   "tank": "40L or more",
   "temper": "A peaceful schooling fish. A group of 6–8 or more is settled; avoid large or aggressive tankmates.",
   "tip": "The golden sheen of wild fish is a skin reaction to a trematode parasite. Captive-bred fish are often silvery instead.",
   "captions": [
    "Gold tetra"
   ]
  },
  "redeyetetra": {
   "aka": [
    "Red-eye tetra",
    "Redeye tetra",
    "Yellow-banded tetra"
   ],
   "avoid": [
    {
     "name": "엔젤피시",
     "reason": "May chase and nip long fins."
    },
    {
     "name": "베타",
     "reason": "May nip long fins."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Adapts easily once the tank is cycled. Keep 6 or more in a roomy planted tank and change 20–25% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after bites or sparring wounds."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality drops."
    }
   ],
   "distribution": "São Paulo, Paraná and Paraguay river basins in Brazil, Paraguay, Bolivia and Argentina",
   "feed": "1–2 times a day · as much as it eats within 2–3 minutes",
   "food": [
    "Flakes",
    "Brine shrimp",
    "Frozen bloodworms (fine)",
    "Plant-based food"
   ],
   "size": "4–6cm",
   "tank": "50L or more · 60cm recommended",
   "temper": "An active, hardy schooling fish. It may nip fins, so take care with slow fish that have long fins.",
   "tip": "The upper half of the eye is red, and a black band with a yellow border crosses the tail base. Also sold as the redeye tetra.",
   "captions": [
    "Red-eye tetra"
   ]
  },
  "odessabarb": {
   "aka": [
    "Odessa barb",
    "Ruby barb"
   ],
   "avoid": [
    {
     "name": "엔젤피시",
     "reason": "May chase and nip long fins."
    },
    {
     "name": "베타",
     "reason": "May nip long fins."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "수마트라",
     "reason": "Chases and nips fins, starting fights."
    }
   ],
   "care": "Likes cooler water than most, 18–25°C, with some movement. Colour shows best over a dark substrate with plants. Change 25% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Ich appears easily when the temperature drops."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after fin nipping or wounds."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality drops."
    }
   ],
   "distribution": "Central Myanmar (Mandalay region and lower Chindwin River) — recognised as its own species from wild fish in 2008",
   "feed": "1–2 times a day · as much as it eats within 2–3 minutes",
   "food": [
    "Flakes",
    "Brine shrimp",
    "Frozen bloodworms",
    "Plant-based food"
   ],
   "size": "4–5.5cm",
   "tank": "70L or more · 80×30cm recommended",
   "temper": "A peaceful, active schooling fish. Keep 8 or more and take care with slow, long-finned fish.",
   "tip": "The male's vivid red and black flank band deepens with condition. It takes its name from the Ukrainian port city of Odessa.",
   "captions": [
    "Odessa barb (male)",
    "Odessa barb group"
   ]
  },
  "rhombobarb": {
   "aka": [
    "Snakeskin barb",
    "Rhombo barb"
   ],
   "avoid": [
    {
     "name": "수마트라",
     "reason": "Nips fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May see small fish as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Needs soft, slightly acidic blackwater with tannins, dim lighting, plants and wood, like a Bornean peat swamp. Keep the current gentle and change 20% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after bites or wounds."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality drops."
    }
   ],
   "distribution": "Peat swamps of the Kapuas, Barito and other river systems of southern Borneo (Kalimantan), Indonesia",
   "feed": "1–2 times a day · small amounts",
   "food": [
    "Powdered flakes",
    "Brine shrimp",
    "Frozen bloodworms (fine)",
    "Frozen cyclops"
   ],
   "size": "4–5.5cm",
   "tank": "70L or more · 80×30cm recommended",
   "temper": "A peaceful but somewhat shy schooling fish. It settles in a group of 8 or more; avoid large or boisterous tankmates.",
   "tip": "Black diamond (rhomb) markings edged in orange-red run along the flank, giving it the name snakeskin barb. Males are redder than females.",
   "captions": [
    "AI reference image (snakeskin barb)"
   ]
  },
  "glasscatfish": {
   "aka": [
    "Glass catfish",
    "Asian glass catfish"
   ],
   "avoid": [
    {
     "name": "엔젤피시",
     "reason": "May intimidate the timid glass catfish."
    },
    {
     "name": "수마트라",
     "reason": "Its busy chasing causes stress."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Only for a fully cycled tank. Neutral to slightly acidic soft water, dim lighting, plants and wood, and a gentle current suit it. It is sensitive to water-quality changes and medications.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding new fish. It is very sensitive to medication, so treat carefully in quarantine."
    },
    {
     "id": "finrot",
     "note": "Fin edges fray if water quality drops."
    },
    {
     "id": "ammonia",
     "note": "Signs of poor water quality show late; never add it to an immature tank."
    },
    {
     "id": "wasting",
     "note": "In groups of fewer than 6 it stops eating and wastes away from stress."
    }
   ],
   "distribution": "Coastal river basins of peninsular and south-eastern Thailand draining into the Gulf of Thailand",
   "feed": "1–2 times a day · small amounts around dusk",
   "food": [
    "Frozen bloodworms",
    "Brine shrimp",
    "Frozen daphnia",
    "Micropellet / fine floating food"
   ],
   "size": "6–8cm",
   "tank": "80L or more · 90×30cm recommended",
   "temper": "A timid, peaceful schooling fish. It is less stressed in a group of 6 or more; avoid large or boisterous tankmates.",
   "tip": "Its glass-clear body shows the spine and bones, and two pairs of long barbels hang under the chin. It was long misidentified as K. bicirrhis.",
   "captions": [
    "Glass catfish",
    "Glass catfish group"
   ]
  },
  "sparklinggourami": {
   "aka": [
    "Pygmy gourami",
    "Croaking gourami"
   ],
   "avoid": [
    {
     "name": "엔젤피시",
     "reason": "As it grows, it may see small fish as food."
    },
    {
     "name": "베타",
     "reason": "They fight over the surface territory."
    },
    {
     "name": "수마트라",
     "reason": "It chases and nips fins."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    },
    {
     "name": "체리새우",
     "reason": "It may eat small shrimp."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "care": "It likes a dim, planted tank with wood and a gentle current. It breathes humid air near the surface, so cover the tank and leave the water level a little low. Change 20% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after water-quality problems or nipped fins."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality drops."
    }
   ],
   "distribution": "Southeast Asia — central and southern Thailand and the lower Mekong basin (Laos, Cambodia, Vietnam), in still streams and swamps",
   "feed": "1–2 times a day · small amounts",
   "food": [
    "Micropellet / fine floating food",
    "Baby brine shrimp",
    "Frozen bloodworms (chopped finely)",
    "Frozen daphnia"
   ],
   "size": "3–4cm",
   "tank": "40L or more · 45×30cm recommended",
   "temper": "A peaceful but timid small labyrinth fish. A group of 6 or more feels secure; do not mix it with larger fish.",
   "tip": "Males make a croaking sound, so it is also called the croaking gourami. Its shimmering blue body and big blue-green eye are its highlight, and it is one of the smallest aquarium fish.",
   "captions": [
    "Sparkling gourami",
    "Sparkling gourami (planted tank)"
   ]
  },
  "chocolategourami": {
   "aka": [
    "Chocolate gourami"
   ],
   "avoid": [
    {
     "name": "엔젤피시",
     "reason": "As it grows, it may see small fish as food."
    },
    {
     "name": "베타",
     "reason": "They fight over the surface territory."
    },
    {
     "name": "수마트라",
     "reason": "Its busy chasing stresses the slow chocolate gourami."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    },
    {
     "name": "구피",
     "reason": "Bold guppies steal its food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "care": "The key is warm 26–31°C water that is very acidic and very soft, like the peat-swamp blackwater it comes from (pH 4.0–6.5, 0–3 dGH). Keep lighting dim, add leaf litter and wood, keep the current gentle and change only 10–15% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Very sensitive to temperature and water-quality swings, so ich appears easily."
    },
    {
     "id": "finrot",
     "note": "Fin rot can appear after water-quality problems or injury."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality is unstable."
    },
    {
     "id": "wasting",
     "note": "It is fussy and wastes away if it cannot get enough food."
    }
   ],
   "distribution": "Southeast Asia — peat swamps and blackwater streams of Peninsular Malaysia, Sumatra and Borneo",
   "feed": "1–2 times a day · very small amounts",
   "food": [
    "Micropellet / fine floating food",
    "Baby brine shrimp",
    "Frozen daphnia",
    "Frozen bloodworms (chopped finely)"
   ],
   "size": "4–5cm",
   "tank": "50L or more · 60×30cm recommended",
   "temper": "A peaceful but slow, timid schooling fish. A group of 6 or more feels secure; do not mix it with boisterous tank mates.",
   "tip": "Its deep chocolate-brown body with cream horizontal stripes is unmistakable, and it is a mouthbrooder that carries its eggs in its mouth. Do not keep it with the close relative S. selatanensis, because the two may hybridise.",
   "captions": [
    "Chocolate gourami",
    "Chocolate gourami (planted tank)"
   ]
  },
  "electricblueram": {
   "aka": [
    "Electric blue ram",
    "Electric blue ramirezi"
   ],
   "avoid": [
    {
     "name": "다람쥐시클리드",
     "reason": "Cichlids fight hard over territory."
    },
    {
     "name": "지브라시클리드",
     "reason": "Its water needs do not match and it is aggressive."
    },
    {
     "name": "베타",
     "reason": "They clash over the bottom area."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "care": "Warm 26–30°C water, soft and slightly acidic conditions and a mature, fully cycled tank are essential. This colour variety is sensitive to water-quality swings and somewhat delicate, so acclimate it slowly and change 20–25% of the water once a week.",
   "commonDiseases": [
    {
     "id": "holehead",
     "note": "Ram cichlids are prone to hexamita (hole-in-the-head); water-quality and temperature stress cause it."
    },
    {
     "id": "ich",
     "note": "Ich can appear after sudden temperature changes."
    },
    {
     "id": "velvet",
     "note": "Sensitive to water quality, so velvet appears easily."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injury or nipping."
    }
   ],
   "distribution": "South America — a colour variety of the wild ram Mikrogeophagus ramirezi from the Orinoco basin (Venezuela and Colombia)",
   "feed": "1–2 times a day · small amounts",
   "food": [
    "Powdered flakes",
    "Brine shrimp",
    "Frozen bloodworms (chopped finely)",
    "High-protein micro sinking pellets"
   ],
   "size": "4–6cm",
   "tank": "40L or more · 60×30cm recommended",
   "temper": "Fairly peaceful, but pairs defend a territory at spawning time. A bonded pair mixes quietly with small, calm species.",
   "tip": "A colour variety of the blue ram whose whole body glows electric blue. Bred for intense colour, it is even more sensitive than the ordinary blue ram and tends to live a shorter life.",
   "captions": [
    "Electric blue ram (pair)"
   ]
  },
  "bolivianram": {
   "aka": [
    "Bolivian ram",
    "Hi-fin ram",
    "Bolivian butterfly"
   ],
   "avoid": [
    {
     "name": "다람쥐시클리드",
     "reason": "Cichlids fight hard over territory."
    },
    {
     "name": "지브라시클리드",
     "reason": "Its water needs do not match."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "베타",
     "reason": "They clash over the bottom area."
    }
   ],
   "care": "Fine sand is the most important thing — coarse gravel can hurt the mouth it uses to sift food. Neutral to slightly acidic soft water, hiding places (wood, stones) and a gentle current suit it; change 20–25% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injury or nipping."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality drops."
    }
   ],
   "distribution": "South America — the Mamoré and Guaporé basins of Bolivia and Brazil, in shallow water over sand",
   "feed": "1–2 times a day · small amounts",
   "food": [
    "Powdered flakes",
    "Sinking pellets",
    "Brine shrimp",
    "Frozen bloodworms (chopped finely)"
   ],
   "size": "6–8cm",
   "tank": "90L or more · 90×40cm recommended",
   "temper": "A calm, peaceful dwarf cichlid. Pairs live together and defend a territory at spawning time, but mix well with small species.",
   "tip": "Larger and hardier than the blue ram. Look for a golden-brown body, a black eye band, a flank spot and red-edged fins.",
   "captions": [
    "Bolivian ram (male)"
   ]
  },
  "altumangelfish": {
   "aka": [
    "Altum angel",
    "Altum angelfish"
   ],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "As it grows, it may see small fish as food."
    },
    {
     "name": "구피",
     "reason": "As it grows, it may see small fish as food."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "care": "Very soft, acidic blackwater (pH 4.8–6.2, 0–5 dGH) and steady warm 28–30°C water are essential. It needs a tall tank with leaf litter and wood and a quiet setting; most fish are wild-caught, so getting them to feed at first is hard.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Wild fish are especially vulnerable to ich; observe it in quarantine."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injury or nipping."
    },
    {
     "id": "wasting",
     "note": "Wild fish often refuse food at first and lose weight."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality is unstable."
    }
   ],
   "distribution": "South America — the upper Rio Negro and upper Orinoco tributaries (Atabapo, Inírida and others), blackwater",
   "feed": "1–2 times a day · small amounts (live and frozen food preferred)",
   "food": [
    "Frozen bloodworms",
    "Brine shrimp",
    "Frozen daphnia",
    "Live bloodworms"
   ],
   "size": "15–18cm · 40cm tall with fins",
   "tank": "280L or more · 55cm or taller",
   "temper": "A peaceful but delicate schooling fish. A group of 5 or more feels secure; wild fish are shy and take time to settle.",
   "tip": "The largest and most graceful of the three angelfish species. Its notched forehead and fins longer than its body set it apart from the common angelfish (P. scalare).",
   "captions": [
    "Altum angelfish",
    "Altum angelfish group"
   ]
  },
  "apistocacatuoides": {
   "aka": [
    "Cockatoo cichlid",
    "Cockatoo dwarf cichlid",
    "Double red apisto"
   ],
   "avoid": [
    {
     "name": "다람쥐시클리드",
     "reason": "Cichlids fight hard over territory."
    },
    {
     "name": "지브라시클리드",
     "reason": "Its water needs do not match."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "베타",
     "reason": "They clash over the bottom area."
    }
   ],
   "care": "Slightly acidic soft water, hiding places (wood, small pots, caves) and a leaf-littered bottom suit it. It is sensitive to water quality, so add it to a well-cycled tank and change 20–25% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Territorial scrapes can lead to fin rot."
    },
    {
     "id": "holehead",
     "note": "Sensitive to water quality and stress; watch for hole-in-the-head."
    }
   ],
   "distribution": "South America — the upper Amazon basin from the Ucayali in Peru to the Solimões in Brazil, in slow tributaries with leaf litter",
   "feed": "1–2 times a day · small amounts",
   "food": [
    "Powdered flakes",
    "Brine shrimp",
    "Frozen bloodworms (chopped finely)",
    "Micro sinking pellets"
   ],
   "size": "5–7cm",
   "tank": "40L or more · 60×30cm recommended",
   "temper": "A territorial dwarf cichlid. One male with two or three females (a harem) is common, and it defends a territory at spawning time.",
   "tip": "The male's spiny dorsal fin rays stretch out like a cockatoo's crest, which gives the species its name. Many line-bred forms such as 'double red' and 'orange flash' are available.",
   "captions": [
    "Cockatoo dwarf cichlid (double red male)",
    "Cockatoo dwarf cichlid (male)"
   ]
  },
  "apistoagassizii": {
   "aka": [
    "Agassiz's dwarf cichlid",
    "Agassizi",
    "Fire red agassizii"
   ],
   "avoid": [
    {
     "name": "다람쥐시클리드",
     "reason": "Cichlids fight hard over territory."
    },
    {
     "name": "지브라시클리드",
     "reason": "Its water needs do not match."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "베타",
     "reason": "They clash over the bottom area."
    }
   ],
   "care": "Slightly acidic soft water, hiding places (wood, caves, plants) and fine sand suit it. Sensitive to changes in water quality and temperature, so keep it in a mature tank and change 20–25% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Territorial scrapes can lead to fin rot."
    },
    {
     "id": "holehead",
     "note": "Sensitive to water quality and stress; watch for hole-in-the-head."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality is unstable."
    }
   ],
   "distribution": "South America — the Amazon basin from the Ucayali in Peru to Pará in Brazil, in slow tributaries and flooded forest",
   "feed": "1–2 times a day · small amounts",
   "food": [
    "Powdered flakes",
    "Brine shrimp",
    "Frozen bloodworms (chopped finely)",
    "Micro sinking pellets"
   ],
   "size": "5–7cm",
   "tank": "40L or more · 60×30cm recommended",
   "temper": "A territorial dwarf cichlid. One male with several females (a harem) works well; the male's tail grows long and pointed.",
   "tip": "The male's tail fin tapers to a spear point with red in the middle. Many colourful local forms such as 'fire red' exist.",
   "captions": [
    "Agassiz's dwarf cichlid (male)",
    "Agassiz's dwarf cichlid (male)"
   ]
  },
  "redheadtapajos": {
   "aka": [
    "Red head eartheater",
    "Tapajos red head",
    "Geophagus pyrocephalus"
   ],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "As it grows, it may see small fish as food."
    },
    {
     "name": "구피",
     "reason": "As it grows, it may see small fish as food."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "care": "A fine sand bottom is essential — it takes sand into its mouth and sifts out food (eartheating). Warm 26–30°C water, fine sand with wood and stones, strong filtration and a 25–30% water change once a week are needed.",
   "commonDiseases": [
    {
     "id": "holehead",
     "note": "Sifting the substrate stirs up waste; poor water quality can bring on hole-in-the-head."
    },
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injury or nipping."
    },
    {
     "id": "ammonia",
     "note": "Eartheating stirs up waste, so filtration and water changes matter."
    }
   ],
   "distribution": "South America — the Tapajós River (a tributary of the Amazon) in Brazil, in warm clear water over sand",
   "feed": "1–2 times a day · sinking pellets",
   "food": [
    "Sinking pellets",
    "Frozen bloodworms",
    "Brine shrimp",
    "Small snails and crustaceans"
   ],
   "size": "15–20cm",
   "tank": "200L or more · 120×45cm recommended",
   "temper": "A peaceful large cichlid. It sifts the sand for food and pairs off to defend a territory when spawning.",
   "tip": "Adults develop a vivid red-orange head, which gives it the name 'Red Head'. A black blotch mid-body and red-edged fins are also distinctive. Its scientific name was formally settled as Geophagus pyrocephalus in 2022.",
   "captions": [
    "Red Head Tapajos (AI reference image)"
   ]
  },
  "jackdempsey": {
   "aka": [
    "Jack Dempsey",
    "Jack Dempsey cichlid"
   ],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "It sees small fish as food."
    },
    {
     "name": "구피",
     "reason": "It sees small fish as food."
    },
    {
     "name": "체리새우",
     "reason": "It eats shrimp as food."
    },
    {
     "name": "인디언복어",
     "reason": "They fight hard over territory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "Sensitive to water quality, so a fully cycled tank is essential. Provide a hard bottom and stones for territory, hiding places and plenty of space, with a 25–30% water change once a week and strong filtration.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after bites or injury."
    },
    {
     "id": "holehead",
     "note": "Poor water quality or stress can bring on hole-in-the-head."
    },
    {
     "id": "ammonia",
     "note": "It eats well and produces a lot of waste, so water management is key."
    }
   ],
   "distribution": "Central America — Atlantic slope streams and swamps from southern Mexico to Honduras",
   "feed": "1–2 times a day · as much as it eats in 2–3 minutes",
   "food": [
    "Flakes",
    "Sinking pellets",
    "Frozen bloodworms",
    "Brine shrimp",
    "Small crustaceans and shellfish"
   ],
   "size": "15–20cm",
   "tank": "200L or more · 120×45cm recommended",
   "temper": "Strongly territorial and aggressive. Unless tank mates are larger than it, it sees them as food or chases them, so keep it alone or only with fish large enough to hold their own.",
   "tip": "Its name comes from the boxing champion Jack Dempsey. Dark blue-green iridescent speckles spread over the body, and the fin edges are tinged red.",
   "captions": [
    "Jack Dempsey",
    "Jack Dempsey (wild)"
   ]
  },
  "amazonpuffer": {
   "aka": [
    "Amazon puffer",
    "South American puffer",
    "SAP"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It chases and nips long fins."
    },
    {
     "name": "베타",
     "reason": "Nips long fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May chase and nip long fins."
    },
    {
     "name": "체리새우",
     "reason": "It eats shrimp as food."
    },
    {
     "name": "애플스네일",
     "reason": "It eats snails."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    }
   ],
   "care": "It is a true freshwater puffer. It is especially intolerant of organic waste, so spotless water is key: well-oxygenated water, strong filtration and a 30–50% water change once a week. Its teeth grow constantly, so offer snails and shellfish shells to wear them down, and quarantine new fish before adding them.",
   "commonDiseases": [
    {
     "id": "wasting",
     "note": "If it loses weight and energy, suspect wasting and isolate it."
    },
    {
     "id": "ich",
     "note": "It catches ich easily after import — watch it in quarantine."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after water-quality problems or bites."
    },
    {
     "id": "ammonia",
     "note": "Intolerant of waste, so keep water changes and filtration thorough."
    }
   ],
   "distribution": "South America — the Amazon main channel and tributaries in Brazil, Colombia, Peru and Ecuador, plus northern Guyana and Venezuela",
   "feed": "1–2 times a day · small amounts (include hard food to wear the teeth)",
   "food": [
    "Frozen bloodworms",
    "Brine shrimp",
    "Small snails",
    "Shellfish and crustaceans (with shell)"
   ],
   "size": "8–12cm",
   "tank": "110L or more · 120×30cm recommended",
   "temper": "One of the gentler puffers, but its strong beak can nip fins and eat small fish or shrimp. It is most settled in a group of 6 or more with fast-swimming tank mates.",
   "tip": "A true freshwater puffer from the Amazon. Its yellow body is blotched with black bands, and a transverse row of skin flaps across the chin separates it from its relative C. psittacus.",
   "captions": [
    "Amazon puffer",
    "Amazon puffer"
   ]
  },
  "figure8puffer": {
   "aka": [
    "Figure 8 puffer",
    "Figure eight puffer",
    "Eyespot puffer"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "Nips long fins."
    },
    {
     "name": "베타",
     "reason": "May chase and nip long fins."
    },
    {
     "name": "엔젤피시",
     "reason": "May chase and nip long fins."
    },
    {
     "name": "체리새우",
     "reason": "It eats shrimp as food."
    },
    {
     "name": "애플스네일",
     "reason": "It eats snails."
    },
    {
     "name": "인디언복어",
     "reason": "Puffers fight each other."
    },
    {
     "name": "초록복어",
     "reason": "Puffers are aggressive to each other."
    }
   ],
   "care": "A puffer that can live in brackish water. It can be kept in freshwater, but it lives longer with a little marine salt (specific gravity about 1.005). Very sensitive to poor water quality, so change 30% of the water once a week, and feed snails and shells to wear down its teeth.",
   "commonDiseases": [
    {
     "id": "wasting",
     "note": "Worn teeth or too little food make it lose weight easily."
    },
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after water-quality problems or bites."
    },
    {
     "id": "ammonia",
     "note": "Poor water quality harms it quickly, so keep up filtration and water changes."
    }
   ],
   "distribution": "Southeast Asia — rivers and coastal waters of Cambodia, Malaysia and Indonesia (often brackish)",
   "feed": "1–2 times a day · small amounts (include hard food)",
   "food": [
    "Frozen bloodworms",
    "Brine shrimp",
    "Small snails",
    "Shellfish and crustaceans (with shell)"
   ],
   "size": "6–8cm",
   "tank": "70L or more · 75×30cm recommended",
   "temper": "Territorial and a fin nipper. Do not mix it with slow swimmers or long-finned fish. One alone is safest and lives longer.",
   "tip": "Two eyespot markings on its sides and the pattern on its fins form a figure '8'. Its belly is white, its back is yellow with dark blotches, and its teeth never stop growing.",
   "captions": [
    "Figure 8 puffer",
    "Figure 8 puffer"
   ]
  },
  "fahakapuffer": {
   "aka": [
    "Fahaka puffer",
    "Nile puffer",
    "Globe fish"
   ],
   "avoid": [
    {
     "name": "구피",
     "reason": "It sees them as food."
    },
    {
     "name": "네온테트라",
     "reason": "It sees them as food."
    },
    {
     "name": "엔젤피시",
     "reason": "It bites them."
    },
    {
     "name": "오스카",
     "reason": "It is aggressive even to fish its own size."
    },
    {
     "name": "인디언복어",
     "reason": "Puffers are aggressive to each other."
    },
    {
     "name": "초록복어",
     "reason": "Puffers are aggressive to each other."
    }
   ],
   "care": "A true freshwater puffer; no salt is needed. It needs a tank of 450L or more with fine sand and wood and steady pH and temperature; keep the heater outside the tank or in a sump. Its teeth grow constantly, so feed snails and shellfish in the shell regularly.",
   "commonDiseases": [
    {
     "id": "wasting",
     "note": "Worn teeth or too little food make it lose weight easily."
    },
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "ammonia",
     "note": "It eats a lot and produces a lot of waste, so water management is key."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injury or poor water quality."
    }
   ],
   "distribution": "Africa — large rivers and lakes of northern and western Africa, including the Nile, Gambia, Senegal and Lake Chad",
   "feed": "1–2 times a day · shellfish and snails in the shell as the staple",
   "food": [
    "Clams and mussels (in shell)",
    "Snails",
    "Crab and shrimp (in shell)",
    "Frozen bloodworms"
   ],
   "size": "35–43cm",
   "tank": "450L or more · 120×60cm recommended",
   "temper": "Highly aggressive and territorial, so it must be kept alone. Its powerful beak bites other fish, heaters and even silicone.",
   "tip": "A huge freshwater puffer from Africa that grows to 43 cm. Bold yellow lines cross its olive body, and it is clever enough to recognise its keeper.",
   "captions": [
    "Fahaka puffer",
    "Fahaka puffer"
   ]
  },
  "hastatuscory": {
   "aka": [
    "Dwarf cory",
    "Hastatus cory",
    "Tail-spot dwarf cory"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "It attacks bottom-dwelling corys."
    },
    {
     "name": "초록복어",
     "reason": "It is predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "It threatens the bottom area."
    },
    {
     "name": "엔젤피시",
     "reason": "As it grows, it may see small fish as food."
    }
   ],
   "care": "A fine sand bottom with plants and wood for cover suits it. Keep the water soft and the current gentle, change 20% once a week and avoid sudden temperature changes.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after bites or injury."
    },
    {
     "id": "injury",
     "note": "Coarse substrate can hurt the belly and barbels."
    }
   ],
   "distribution": "South America — quiet floodplain lakes and swamps of the Amazon, Madeira and Paraguay river systems",
   "feed": "1–2 times a day · small amounts",
   "food": [
    "Fine sinking pellets",
    "Powdered flakes",
    "Baby brine shrimp",
    "Frozen bloodworms (finely chopped)"
   ],
   "size": "2–3cm",
   "tank": "20L or more · 40×25cm recommended",
   "temper": "A peaceful dwarf cory that, unlike most corys, swims in midwater in a shoal. A group of 10 or more feels secure; do not mix it with larger fish.",
   "tip": "Its black arrowhead blotch at the tail base is its trademark, and it is one of the smallest corys. It shoals in midwater together with the pygmy cory.",
   "captions": [
    "Hastatus dwarf cory"
   ]
  },
  "adolfoicory": {
   "aka": [
    "Adolfo's cory",
    "Adolfo's corydoras"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "It attacks bottom-dwelling corys."
    },
    {
     "name": "초록복어",
     "reason": "It is predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "It threatens the bottom area."
    },
    {
     "name": "엔젤피시",
     "reason": "Large fish intimidate the shy Adolfo's cory."
    }
   ],
   "care": "It likes very soft, acidic water like the Rio Negro blackwater (pH 4.0–7.0, 1–5 dGH) and a cool 20–26°C. Use fine sand with leaf litter and wood, dim lighting and a 20% water change once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after bites or injury."
    },
    {
     "id": "injury",
     "note": "Coarse substrate or a cramped hiding place can injure it."
    },
    {
     "id": "velvet",
     "note": "Prone to velvet when water quality is unstable."
    }
   ],
   "distribution": "South America — blackwater tributaries of the upper Rio Negro in Brazil, near São Gabriel da Cachoeira",
   "feed": "1–2 times a day · sinking pellets",
   "food": [
    "Sinking pellets",
    "Frozen bloodworms (finely chopped)",
    "Brine shrimp",
    "Frozen daphnia"
   ],
   "size": "5–6cm",
   "tank": "30L or more · 50×30cm recommended",
   "temper": "A peaceful bottom-dweller. A group of 6 or more feels secure; avoid large or territorial tank mates.",
   "tip": "A black mask across the eye, a dark band along the back and an orange patch on the nape make it beautiful. It looks much like its relative C. duplicareus and is hard to tell apart.",
   "captions": [
    "Adolfo's cory"
   ]
  },
  "orangevenezuelacory": {
   "aka": [
    "Orange cory",
    "Venezuelan cory",
    "Orange Venezuelan corydoras"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "It attacks bottom-dwelling corys."
    },
    {
     "name": "초록복어",
     "reason": "It is predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "It threatens the bottom area."
    },
    {
     "name": "엔젤피시",
     "reason": "As it grows, it may see small fish as food."
    }
   ],
   "care": "A fine sand bottom is a must — coarse gravel hurts the barbels and invites bacterial infection. Keep the water cool at 20–26°C, with plants and wood for shade, and change 20–25% once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after bites or injury."
    },
    {
     "id": "injury",
     "note": "Coarse substrate can hurt the belly and barbels."
    }
   ],
   "distribution": "South America — the Rio Tuy and Lake Valencia drainages of northern Venezuela (most aquarium fish are tank-bred)",
   "feed": "1–2 times a day · sinking pellets",
   "food": [
    "Sinking pellets",
    "Frozen bloodworms (finely chopped)",
    "Brine shrimp",
    "Blanched vegetables"
   ],
   "size": "5–6.5cm",
   "tank": "50L or more · 60×30cm recommended",
   "temper": "A very peaceful schooling fish. A group of 5 or more feels secure, and it mixes well with small, calm species.",
   "tip": "Its copper-orange back and dark green-black shoulder patch set it apart. It looks like the bronze cory, but the rear body and dorsal fin turn deep orange as it matures. Some scientists treat it as the same species as — or a close relative of — the bronze cory.",
   "captions": [
    "Orange Venezuelan cory (AI reference image)"
   ]
  },
  "pandagarra": {
   "aka": [
    "Panda garra",
    "Panda algae eater",
    "Rainbow garra"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "초록복어",
     "reason": "It is predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "Strongly territorial."
    },
    {
     "name": "엔젤피시",
     "reason": "As it grows, it may see small fish as food."
    }
   ],
   "care": "It likes an oxygen-rich tank with a strong current. Use smooth stones and gravel with wood, bright lighting to grow algae and biofilm, and add it only to a cycled tank. Cover the tank to stop it jumping out.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injury or bites."
    },
    {
     "id": "injury",
     "note": "It can scrape its belly on stones or glass."
    },
    {
     "id": "ammonia",
     "note": "As a bottom grazer, keep water changes up so water quality does not drop."
    }
   ],
   "distribution": "Myanmar — fast-flowing hill streams of the Rakhine (Arakan) Mountains (endemic)",
   "feed": "1–2 times a day · sinking pellets plus algae and biofilm",
   "food": [
    "Algae and biofilm",
    "Sinking pellets",
    "Blanched vegetables",
    "Brine shrimp"
   ],
   "size": "7–9cm",
   "tank": "80L or more · 90×30cm recommended",
   "temper": "A peaceful, active bottom-dweller. It guards its own small patch but gets along with its own kind in a group.",
   "tip": "Alternating golden-orange and black bands make it look like a panda's face, hence 'panda garra'. It clings to glass and stones and can even climb glass to escape.",
   "captions": [
    "Panda garra"
   ]
  },
  "kubotailoach": {
   "aka": [
    "Polka dot loach",
    "Burmese border loach",
    "Angelicus loach"
   ],
   "avoid": [
    {
     "name": "체리새우",
     "reason": "It eats small shrimp."
    },
    {
     "name": "애플스네일",
     "reason": "It eats snails."
    },
    {
     "name": "인디언복어",
     "reason": "They fight hard over territory."
    },
    {
     "name": "네온테트라",
     "reason": "Small fish can be intimidated by the size difference."
    }
   ],
   "care": "Intolerant of organic waste, so a mature, well-cycled tank is essential. It likes oxygen-rich water, hiding places of wood, stones and caves, and a fine sand bottom; cover the tank to stop it jumping out. Change 30% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Loaches are especially prone to ich."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injury or bites."
    },
    {
     "id": "whitepoop",
     "note": "If it loses weight and passes white feces, suspect internal parasites."
    }
   ],
   "distribution": "Myanmar and Thailand — headwaters of the Salween River basin (Ataran River and others)",
   "feed": "1–2 times a day · sinking pellets",
   "food": [
    "Sinking pellets",
    "Frozen bloodworms",
    "Brine shrimp",
    "Snails"
   ],
   "size": "12–15cm",
   "tank": "200L or more · 120×45cm recommended",
   "temper": "A peaceful, active schooling fish. A group of 3–5 or more feels secure; it may eat snails and small shrimp.",
   "tip": "Yellow spots and bold black lines form ring-like markings, which is why it is also called the polka dot loach. Its pattern changes as it grows, and juveniles resemble other loaches.",
   "captions": [
    "Kubotai loach",
    "Kubotai loach"
   ]
  },
  "pandaloach": {
   "aka": [
    "Panda loach",
    "Panda goby"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "초록복어",
     "reason": "It is predatory."
    },
    {
     "name": "네온테트라",
     "reason": "It likes warm water, so the temperature does not match."
    },
    {
     "name": "구피",
     "reason": "It likes warm water, so the temperature does not match."
    }
   ],
   "care": "A cool 18–23°C, very oxygen-rich tank with a very strong current is essential. Use smooth stones and gravel with wood and bright lighting to grow biofilm, and add it only to a mature tank. Cover the tank to stop it jumping out.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after temperature changes or new arrivals."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injury."
    },
    {
     "id": "ammonia",
     "note": "Even in strong current, change water so waste does not build up."
    }
   ],
   "distribution": "China — clear, fast-flowing mountain streams of the Dayao Mountains, Guangxi (endemic)",
   "feed": "1–2 times a day · biofilm and fine sinking food",
   "food": [
    "Biofilm (algae)",
    "Fine sinking pellets",
    "Baby brine shrimp",
    "Blanched vegetables"
   ],
   "size": "5–6cm",
   "tank": "54L or more · 60×30cm recommended",
   "temper": "A peaceful bottom-dweller. It clings to stones rather than swimming about, and gets along in a group.",
   "tip": "As a juvenile its snow-white body with bold black bands looks like a panda, hence 'panda loach'. The pattern fades to brownish as it grows, and mostly juveniles are sold.",
   "captions": [
    "Panda loach (AI reference image)"
   ]
  },
  "l134leopardfrogpleco": {
   "aka": [
    "L134",
    "Leopard frog",
    "Leopard frog pleco",
    "Imperial tiger pleco"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "초록복어",
     "reason": "It is predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "It threatens the bottom area."
    },
    {
     "name": "파하카복어",
     "reason": "A large fish threatens the bottom area."
    }
   ],
   "care": "It needs warm 26–30°C water, clean oxygen-rich water and hiding places such as wood and caves. It is nocturnal and likes dim lighting; change 25% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injury or bites."
    },
    {
     "id": "injury",
     "note": "A rough substrate or a tight cave can injure it."
    }
   ],
   "distribution": "South America — the Tapajós River in Brazil (near the Jamanxim confluence), in clear water over rock",
   "feed": "1–2 times a day · sinking pellets",
   "food": [
    "Sinking pellets",
    "Frozen bloodworms",
    "Brine shrimp",
    "Wood (to graze)"
   ],
   "size": "10–12cm",
   "tank": "80L or more · 80×35cm recommended",
   "temper": "A peaceful bottom-dweller. It can be protective of its own cave, so several hiding places help.",
   "tip": "Black tiger-like stripes spread over a yellow base, like a leopard frog — hence 'leopard frog'. It is native to the Tapajós and is listed as endangered internationally.",
   "captions": [
    "L134 leopard frog pleco"
   ]
  },
  "l046zebrapleco": {
   "aka": [
    "L046",
    "L46",
    "Zebra pleco",
    "Zebra plec"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "초록복어",
     "reason": "It is predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "It threatens the bottom area."
    },
    {
     "name": "비파",
     "reason": "A large pleco takes over its cave."
    }
   ],
   "care": "Warm 26–30°C water, oxygen-rich current and spotless water are essential. Caves under wood and stones and dim lighting suit it. It is close to carnivorous, so feed high-protein sinking food and change 25–30% of the water once a week.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injury or bites."
    },
    {
     "id": "wasting",
     "note": "Shy and easily outcompeted for food — it can lose weight."
    }
   ],
   "distribution": "South America — the Xingu River (Volta Grande) in Brazil, in fast clear water among rocks",
   "feed": "1–2 times a day · small amounts (high-protein sinking food)",
   "food": [
    "High-protein sinking pellets",
    "Frozen bloodworms",
    "Brine shrimp",
    "Frozen daphnia"
   ],
   "size": "7–8cm",
   "tank": "54L or more · 60×30cm recommended",
   "temper": "A shy, peaceful bottom-dweller. It hides in caves, so provide several, and it is easily outcompeted for food.",
   "tip": "A beautiful pleco with black-and-white zebra stripes over its whole body and fins. Brazil banned its export in 2004, so most fish are captive-bred, and it is critically endangered.",
   "captions": [
    "Zebra pleco L046 (juvenile)",
    "Zebra pleco L046"
   ]
  },
  "l183whiteseampleco": {
   "aka": [
    "L183",
    "White seam pleco",
    "Starlight bristlenose",
    "Starlight ancistrus"
   ],
   "avoid": [
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    },
    {
     "name": "초록복어",
     "reason": "It is predatory."
    },
    {
     "name": "다람쥐시클리드",
     "reason": "It threatens the bottom area."
    },
    {
     "name": "지브라시클리드",
     "reason": "It needs alkaline water and is aggressive."
    }
   ],
   "care": "It needs acidic, soft water like the Rio Negro blackwater (pH 5.0–7.0) at 26–30°C, with wood and cave hiding places. It produces a lot of waste, so change 25–30% of the water once a week with strong filtration, and cover the tank to stop it jumping out.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injury or bites."
    },
    {
     "id": "injury",
     "note": "A rough substrate can hurt its belly, and territorial fights can wound it."
    },
    {
     "id": "ammonia",
     "note": "It produces a lot of waste, so weak filtration or few water changes let ammonia rise."
    }
   ],
   "distribution": "South America — blackwater of the middle and lower Rio Negro, Brazil (believed endemic)",
   "feed": "1–2 times a day · sinking pellets plus wood",
   "food": [
    "Sinking pellets",
    "Wood (to graze)",
    "Blanched vegetables",
    "Algae"
   ],
   "size": "10–20cm",
   "tank": "120L or more · 100×40cm recommended",
   "temper": "A peaceful bottom-dweller, but males guard territory against their own kind and similar-looking plecos. Several caves help.",
   "tip": "A jet-black body dotted with star-like white spots and white edging on the dorsal and tail fins give it the name 'white seam'. The name was long confused with the common bristlenose.",
   "captions": [
    "Starlight bristlenose L183 (AI reference image)"
   ]
  },
  "raphaelcatfish": {
   "aka": [
    "Striped raphael catfish",
    "Striped raphael",
    "Striped talking catfish",
    "Humbug catfish"
   ],
   "avoid": [
    {
     "name": "네온테트라",
     "reason": "Small fish that fit in its mouth are food."
    },
    {
     "name": "구피",
     "reason": "Small fish that fit in its mouth are food."
    },
    {
     "name": "체리새우",
     "reason": "It eats shrimp as food."
    },
    {
     "name": "인디언복어",
     "reason": "Aggressive."
    }
   ],
   "care": "Dim lighting and hiding places such as caves, wood or clay pots are needed. Never handle it with bare hands because of the sharp pectoral spines; change 25% of the water once a week with adequate filtration.",
   "commonDiseases": [
    {
     "id": "ich",
     "note": "Watch for ich after adding a new fish."
    },
    {
     "id": "finrot",
     "note": "Watch for fin rot after injury or bites."
    },
    {
     "id": "injury",
     "note": "Its pectoral spines or a rough bottom can wound it."
    }
   ],
   "distribution": "South America — the Amazon and Orinoco basins of Brazil, Peru, Bolivia and Guyana (the Paraná–Paraguay fish is the close relative P. armatulus)",
   "feed": "1–2 times a day · sinking pellets (after lights out)",
   "food": [
    "Sinking pellets",
    "Frozen bloodworms",
    "Small earthworms",
    "Brine shrimp"
   ],
   "size": "20–24cm",
   "tank": "110L or more · 120×30cm recommended",
   "temper": "Peaceful, but it eats any fish small enough to fit in its mouth. Nocturnal, hiding by day and coming out at night. It tolerates its own kind in a group.",
   "tip": "Cream stripes cross its black body. It rubs its pectoral spines to make a croaking sound, which is why it is also called the 'talking catfish'.",
   "captions": [
    "Striped raphael catfish",
    "Striped raphael catfish"
   ]
  }
 },
 "plants": {
  "cubapearl": {
   "size": "Height 1-3cm · carpet type",
   "origin": "Shallow limestone streams and wetland edges in western Cuba. It forms a dense carpet on the bottom where the water is clear and rich in carbon dioxide.",
   "planting": "Divide it into small bunches (2-3 stems) and gently insert them into the substrate with tweezers. Plant densely at first, 3-5mm apart, and press the substrate down so the roots do not float up.",
   "care": "Strong light (50-70% of the total) and CO2 injection are practically essential. Keep the water temperature around 24°C, and regularly make sure nitrate and phosphate do not run out, and the small leaves will interweave densely.",
   "issues": "If CO2 and light are insufficient, the stems grow long upward and the carpet collapses. Melting and holes are caused by potassium deficiency, and hair algae by excess organic matter, so manage them with water changes and trimming.",
   "aka": [
    "HC",
    "Cuba Pearl carpet",
    "Dwarf Baby Tears"
   ],
   "captions": [
    ""
   ]
  },
  "montecarlo": {
   "size": "Height 2-5cm · carpet type",
   "origin": "Wetlands and stream banks around Argentina and Uruguay. A blue variant is sold as 'Monte Carlo'.",
   "planting": "Insert small bunches with stem nodes into the substrate 1-2cm apart. Even underwater it sends out creeping stems and fills in quickly.",
   "care": "It needs less light and CO2 than Cuba Pearl, making it a good beginner carpet. Maintain its thickness with regular trimming, and if nitrogen and phosphate are lacking, the leaves become smaller.",
   "issues": "With insufficient light, the lower leaves melt or it shoots upward. If hair algae gets caught in the carpet, scrape it out with your fingers and increase water changes.",
   "aka": [
    "Monte Carlo carpet",
    "MC"
   ],
   "captions": [
    ""
   ]
  },
  "glosso": {
   "size": "Height 1-3cm · carpet type",
   "origin": "Shallow streams and wetland edges in Australia and New Zealand. It spreads low over muddy and sandy bottoms.",
   "planting": "Insert small bundles with 4-5 leaves at regular intervals with tweezers. The root part must be completely buried in the substrate.",
   "care": "It often grows close to the water surface, but with enough light it stays low. Provide CO2 and extra iron, and trim 1-2 times a week.",
   "issues": "If carbon dioxide is insufficient, the leaves lift upward and become sparse. With iron or trace element deficiency, the leaves turn yellow.",
   "aka": [
    "Glosso",
    "Glossostigma elatinoides"
   ],
   "captions": [
    ""
   ]
  },
  "minihairgrass": {
   "size": "Height 3-5cm · carpet type",
   "origin": "A small variety of the Eleocharis genus living in temperate freshwater wetlands and rice paddy banks around the world. Fine leaves grow densely in moist mud.",
   "planting": "Cut small clumps connected by rhizomes so only about 5mm remains, and press them into the substrate 1-2cm apart.",
   "care": "It grows shorter than regular hairgrass, making it good for small tanks. Give it plenty of light and CO2 and the leaves become dense; it grows slowly, so patience is needed.",
   "issues": "In the first 1-2 weeks after planting, the leaf tips often melt a little and then grow back up. If the area near the roots is dark, the lower part melts.",
   "aka": [
    "Mini Hair",
    "Mini Eleocharis"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "hairgrass": {
   "size": "Height 5-12cm · carpet type",
   "origin": "Rice paddies, shallow watersides, and wetlands in temperate regions around the world, including Korea and Japan. Fine needle-like leaves grow densely over mud.",
   "planting": "Insert small bunches 1cm apart, or plant them sparsely like a carpet and let them spread by runners.",
   "care": "It is a carpet that holds up well even without CO2. Medium light is enough, and if you trim it short regularly, it grows back up densely.",
   "issues": "If the light is too weak, it only grows tall with no fullness. If the water temperature stays at 28°C or above for a long time, the leaf tips can turn yellow.",
   "aka": [
    "Eleocharis",
    "Hairgrass"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "staurogyne": {
   "size": "Height 3-10cm",
   "origin": "Streams mixed with rocks and sand in Brazil's Rio Sikilloseu basin. A perennial that moves between underwater and the waterside.",
   "planting": "Cut the stem tips 3-4cm long and insert them 1-2cm apart. Even when submerged, the leaves may look wilted but new leaves appear quickly.",
   "care": "It tends to spread sideways, making it good for growing as a foreground group. With CO2 the leaves are dense and the color deepens, and it grows relatively well even without it.",
   "issues": "If the water temperature is low or water quality changes suddenly, the leaves can droop as if melting. With iron deficiency, new leaves turn yellow.",
   "aka": [
    "Stauro",
    "Staurogyne"
   ],
   "captions": [
    ""
   ]
  },
  "pygmychain": {
   "size": "Height 3-8cm · runner",
   "origin": "Shallow sandy streams and wetlands in North and South America.",
   "planting": "Plant small seedlings 2-3cm apart. It spreads sideways by runners (creeping stems) and makes new seedlings.",
   "care": "An inexpensive carpet plant that grows well even without CO2. Medium light is enough, and if planted too deep, the leaves become smaller.",
   "issues": "If light is insufficient, new leaves become thin and pale green. If the runners spread too much, cut the boundaries to tidy it up.",
   "aka": [
    "Echinodorus tenellus",
    "Helanthium tenellum"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "lilaeopsis": {
   "size": "Height 3-7cm · carpet type",
   "origin": "Riverbanks and wetlands in southern Brazil, Uruguay, and Argentina.",
   "planting": "Divide the slender leaf bunches into portions of about 5mm and insert them with tweezers 5mm-1cm apart.",
   "care": "A carpet plant a little coarser than Cuba Pearl; with enough light it becomes dense like grass. Giving CO2 greatly speeds up its creeping.",
   "issues": "Its roots are shallow, so it pulls out easily. For the first few weeks, disturb it only rarely until new leaves appear.",
   "aka": [
    "Micro Sword",
    "Lilaeopsis"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "elatine": {
   "size": "Height 0.5-2cm · dense carpet",
   "origin": "Cold ponds and stream-bank mud in Europe and North Asia.",
   "planting": "Insert small stem pieces of about 1cm into the substrate 5mm apart. Do not touch it before it roots.",
   "care": "It likes low water temperature (22°C or below) and soft water. It grows slowly, so it takes time for the carpet to complete.",
   "issues": "If the water temperature exceeds 26°C, it melts easily. If it floats up before rooting, cut it and replant it.",
   "aka": [
    "Elatine"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "marsilea": {
   "size": "Height 2-5cm",
   "origin": "Seasonally drying wetlands and stream banks in Australia.",
   "planting": "Plant seedlings with 2-4 leaves 2-3cm apart.",
   "care": "A carpet plant with cute four-leaf-clover-shaped leaves. It grows with bright medium light and grows even without CO2. If light is insufficient, the leaves remain single-lobed.",
   "issues": "If only single leaves appear, try raising the light and CO2 a little. Cut off old leaves when they turn yellow.",
   "aka": [
    "Clover plant",
    "Marsilea"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "cryptparva": {
   "size": "Height 3-8cm",
   "origin": "Clear streams and rice paddy banks in Sri Lanka. It forms small rosettes underwater.",
   "planting": "Plant whole clumps with leaves 2cm apart. Do not bury the rhizome; leave it exposed.",
   "care": "The smallest Cryptocoryne, for foreground use. It grows slowly but grows even without CO2. It is sensitive to water quality changes, so put it in a new tank after the roots have stabilized.",
   "issues": "'Crypt melt,' where leaves melt briefly after moving, is common. The roots are alive, so cut off only the leaves and wait, and new leaves will grow up.",
   "aka": [
    "Parva",
    "Mini Crypt"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "ludwigiamini": {
   "size": "Height 2-5cm",
   "origin": "Shallow watersides in North and Central America. 'Mini' is a small variety selected to spread low.",
   "planting": "Cut it into 1-2cm pieces and insert them 1cm apart, and it will lie sideways and spread.",
   "care": "A reddish accent plant used between the foreground and midground. With enough light the leaves take on a red tint, and with CO2 they become dense.",
   "issues": "If light is insufficient, the leaves turn green and grow elongated. If the lower leaves melt, induce new shoots by trimming.",
   "aka": [
    "Mini Ludwigia",
    "Repens Mini"
   ],
   "captions": [
    ""
   ]
  },
  "hydrocotyltrip": {
   "size": "Height 3-8cm · creeping",
   "origin": "Wetlands and watersides in Australia and Southeast Asia. Its leaves split into three like a chicken foot, so it is called 'Australian clover'.",
   "planting": "Lay a few stems on the substrate or driftwood and roots grow from the nodes as it spreads.",
   "care": "It tends to spread sideways toward the light, making it good as a foreground carpet or an accent on driftwood. It grows fast and needs frequent trimming.",
   "issues": "It can spread too quickly and cover other plants. If the light is weak, the stems grow long and leggy.",
   "aka": [
    "Australian Clover",
    "Tripartita"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "sagittaria": {
   "size": "Height 5-15cm",
   "origin": "Brackish and freshwater wetlands and streams in eastern North and South America.",
   "planting": "Plant small clumps 2-3cm apart. It spreads sideways by runners.",
   "care": "A hardy plant that grows even without CO2. With medium light it stays low, and with weak light it grows taller. It grows fast, so the carpet fills in quickly.",
   "issues": "If the light is weak, the leaves grow long and leggy. If the leaf tips melt, supplement calcium and trace elements.",
   "aka": [
    "Subulata",
    "Dwarf Sagittaria"
   ],
   "captions": [
    ""
   ]
  },
  "pogostemonhelferi": {
   "size": "Height 2-5cm",
   "origin": "Limestone streams in western Thailand. It forms rosettes with leaves curled like waves.",
   "planting": "Plant small clumps 2cm apart, with the rhizome visible.",
   "care": "A foreground rosette with distinctive wavy leaves. With medium light and CO2, the leaves become dense and the color deepens. Provide potassium and trace elements and the leaves thicken.",
   "issues": "With insufficient light and CO2, the leaves become smaller and the base melts. If the leaves loosen, check the water flow and temperature.",
   "aka": [
    "Helferi",
    "Downoi"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "cryptwendtigreen": {
   "size": "Height 10-15cm",
   "origin": "Streams and wetlands in southwestern Sri Lanka. 'Green' is the basic variety with bright green leaves.",
   "planting": "Plant whole clumps 3-4cm apart. Rest the rhizome lightly so it is not buried in the substrate.",
   "care": "It tolerates darkness well and is the most recommended plant for beginners. It grows well even without CO2, and if the light is strong, the leaves instead become smaller and redder.",
   "issues": "When put in a new tank, crypt melt where the leaves melt is common. The roots are alive, so wait and new leaves will appear.",
   "aka": [
    "Wendtii Green",
    "Crypt"
   ],
   "captions": [
    ""
   ]
  },
  "cryptwendtibrown": {
   "size": "Height 10-18cm",
   "origin": "Southwestern Sri Lanka. 'Brown' is a selected variety with brown to reddish leaves.",
   "planting": "Plant clumps 3-4cm apart and leave the rhizome slightly exposed.",
   "care": "It grows well even in a dark tank, and its reddish-brown leaves make an accent. It grows even without CO2, but with it the leaf color deepens.",
   "issues": "The leaves melt with sudden water quality changes. Do water changes so organic matter does not accumulate around the roots.",
   "aka": [
    "Wendtii Brown"
   ],
   "captions": [
    ""
   ]
  },
  "cryptwendtitropica": {
   "size": "Height 8-15cm",
   "origin": "Sri Lanka. The 'Tropica' variety, with reddish patterns rising on each leaf.",
   "planting": "Plant whole clumps 3-4cm apart.",
   "care": "The reddish patterning on the leaves is its charm. It grows well in medium to low light and is fine even without CO2.",
   "issues": "If leaves melt or develop holes, check potassium and sudden water quality changes. Crypt melt can occur right after moving.",
   "aka": [
    "Tropica"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "cryptlutea": {
   "size": "Height 8-15cm",
   "origin": "Shaded streams in southwestern Sri Lanka.",
   "planting": "Plant whole clumps 3-5cm apart. Do not bury the rhizome.",
   "care": "Characterized by dark green leaves with a yellow tint. It is sturdy and grows well in low light, making it a good beginner plant.",
   "issues": "It grows slowly, so it takes time for new leaves to appear. If leaves melt, it may be crypt melt.",
   "aka": [
    "Lutea"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "cryptbeckettii": {
   "size": "Height 10-15cm",
   "origin": "Flowing streams and rice paddy banks in southwestern Sri Lanka.",
   "planting": "Plant whole clumps 3-4cm apart. Leave the rhizome slightly exposed.",
   "care": "A hardy crypt with brownish leaves and fine patterning. It grows well in low to medium light and does not need CO2.",
   "issues": "It is weak against sudden water quality changes and the leaves can melt. Once stable, leaves grow up again.",
   "aka": [
    "Beckettii"
   ],
   "captions": [
    ""
   ]
  },
  "cryptbalansae": {
   "size": "Height 25-45cm",
   "origin": "Clear flowing streams in Thailand and Vietnam. Its leaves are long and curl like waves.",
   "planting": "Plant clumps with roots (tubers) 5cm apart. Do not bury the rhizome in the substrate.",
   "care": "Its long wavy leaves suit the area between background and midground. It grows even without CO2, and with water flow the leaves flutter and look good.",
   "issues": "If leaf tips melt, it may be potassium deficiency or old leaves. Watch for crypt melt right after moving.",
   "aka": [
    "Balansae",
    "Crypt Balansa"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "cryptspiralis": {
   "size": "Height 20-40cm",
   "origin": "Seasonally drying rice paddies and streams in southern India and Sri Lanka.",
   "planting": "Plant whole clumps 5cm apart, and do not bury the tuber completely.",
   "care": "Its long leaves twisted in a spiral are distinctive. It grows in low to medium light and holds up relatively well even without CO2.",
   "issues": "It grows slowly and leaves can melt after moving. If leaf tips turn brown, stabilize the water quality.",
   "aka": [
    "Spiralis"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "cryptalbida": {
   "size": "Height 10-20cm",
   "origin": "Clear sandy streams in Thailand and Myanmar. The variety with black spots on the leaves ('Brown') is famous.",
   "planting": "Plant whole clumps 4cm apart and leave the rhizome exposed.",
   "care": "Characterized by long leaves with spots. It grows well in medium light and holds up even without CO2. It likes clear water with little organic matter.",
   "issues": "If the water temperature is high or there is much organic matter, the leaves melt. Pay attention to water changes and filtration.",
   "aka": [
    "Albida"
   ],
   "captions": [
    ""
   ]
  },
  "blyxajaponica": {
   "size": "Height 5-15cm",
   "origin": "Rice paddies, shallow streams, and wetlands in Korea, Japan, and Southeast Asia.",
   "planting": "Plant stem bundles 1-2cm apart. Its fine roots are delicate, so handle it carefully.",
   "care": "A midground plant with needle-thin leaves growing densely. With CO2 and medium to strong light, the leaves become long and dense, and it likes iron.",
   "issues": "If light and CO2 are insufficient, the leaves become short and yellow. Cut off leaves that melt right after moving.",
   "aka": [
    "Blyxa",
    "Blyxa japonica"
   ],
   "captions": [
    ""
   ]
  },
  "amazonsword": {
   "size": "Height 30-50cm",
   "origin": "The Amazon basin in Brazil and surrounding swamps and streams.",
   "planting": "Do not bury the rosette center in the substrate; put only the roots into the substrate. It likes root fertilizer under the substrate.",
   "care": "A representative rosette plant with large, refreshing leaves. It grows with medium light and even without CO2, but giving root fertilizer (fertilizer balls/root tabs) makes the leaves bigger and denser.",
   "issues": "With iron or potassium deficiency, new leaves turn yellow or develop holes. If leaves exceed the water surface, cut them.",
   "aka": [
    "Amazon Sword",
    "Echinodorus grisebachii"
   ],
   "captions": [
    ""
   ]
  },
  "ozelot": {
   "size": "Height 25-40cm",
   "origin": "A cultivated variety (E. grisebachii line). Dark red spots are set into green leaves like an ocelot pattern.",
   "planting": "Do not bury the rosette center; plant only the roots. Adding root fertilizer is good.",
   "care": "A rosette plant whose spotted pattern is its charm. It grows well in medium light and grows even without CO2. If iron and trace elements are lacking, the pattern fades.",
   "issues": "If the light is weak, the pattern blurs and the leaves lengthen. If holes form in the leaves, supplement potassium.",
   "aka": [
    "Ozelot",
    "Ocelot Sword"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "redrubinsword": {
   "size": "Height 25-40cm",
   "origin": "A cultivated variety. The whole leaf takes on a deep reddish to coppery tint.",
   "planting": "Do not bury the rosette center; plant only the roots in the substrate.",
   "care": "A sword whose red leaves stand out. In medium to strong light the red deepens, and it grows even without CO2. Iron fertilizer brings out the color.",
   "issues": "If the light is weak, the leaves turn back to green. If old leaves melt, cut them off and supplement root fertilizer.",
   "aka": [
    "Red Rubin",
    "Rubin Sword"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "rosesword": {
   "size": "Height 20-35cm",
   "origin": "A cultivated variety. New leaves come up pink to rose-colored.",
   "planting": "Do not bury the rosette center; plant only the roots.",
   "care": "A medium-sized sword with pretty pink new leaves. Medium light and iron fertilizer bring out the color. It grows even without CO2, but with it the leaves grow bigger.",
   "issues": "If the light is weak, the color fades. Holes in the leaves are a sign of potassium deficiency.",
   "aka": [
    "Rose",
    "Rose Sword"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "lagenandra": {
   "size": "Height 10-20cm",
   "origin": "Flowing streams in the Western Ghats of southwestern India. A plant that is like a cousin of Cryptocoryne.",
   "planting": "Plant whole clumps 4-5cm apart, and do not bury the thick rhizome in the substrate.",
   "care": "Its broad leaves are layered, making it good as a rosette-type midground plant. It grows in low to medium light and holds up even without CO2. The 'Red' variety's leaves turn red.",
   "issues": "Leaves can melt from moving shock. If the rhizome is alive, new leaves will grow up.",
   "aka": [
    "Lagenandra",
    "Meeboldii"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "tigerlotusred": {
   "size": "Leaf diameter 10-20cm · height 15-30cm",
   "origin": "Swamps and slow-flowing rivers in East Africa and Southeast Asia. The red variety is popular in tanks.",
   "planting": "Press the tuber (bulb) lightly into the substrate and bury it about halfway. If it floats, it only grows leaves and cannot put down roots.",
   "care": "A water-lily family plant whose leaves have red stripes. If surface leaves come up, cut them off and maintain only submerged leaves, and it stays low and lush. It likes root fertilizer.",
   "issues": "If surface leaves keep coming up, cut them off. If leaves melt or the pattern fades, check iron and light.",
   "aka": [
    "Red Lotus",
    "Tiger Lotus"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "tigerlotusgreen": {
   "size": "Leaf diameter 10-20cm · height 15-30cm",
   "origin": "Wetlands in East Africa and Southeast Asia. A variety with black spots on green leaves.",
   "planting": "Bury the tuber about halfway in the substrate. Adding root fertilizer is good.",
   "care": "A lotus combining green leaves and spots. It grows well in medium light and grows even without CO2. If surface leaves float up, cut them off.",
   "issues": "If surface leaves come up, the submerged leaves decrease. If holes form in the leaves, supplement potassium.",
   "aka": [
    "Green Lotus",
    "Green Tiger Lotus"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "bananaplant": {
   "size": "Height 8-15cm",
   "origin": "Slow-flowing streams and swamps in the southeastern United States. It has banana-shaped storage tissue on its roots.",
   "planting": "Rest the banana-shaped root cluster very lightly on the substrate, or you can leave it as is. If you bury all the roots, it can rot.",
   "care": "Its banana-like roots and round leaves are cute. It grows slowly in medium light, and sometimes floats leaves up to the surface.",
   "issues": "If the roots are buried deeply, it rots. If leaves melt, check whether they are old leaves or a water temperature change.",
   "aka": [
    "Banana Plant",
    "Banana aquatic plant"
   ],
   "captions": [
    ""
   ]
  },
  "ottelia": {
   "size": "Height 10-30cm",
   "origin": "Rice paddies and ponds in East Asia including Korea, Southeast Asia, and Australia. In Korea it is a native plant growing mainly in shallow water in the southern region.",
   "planting": "Plant young clumps or seeds in the substrate. Its roots are delicate and it dislikes being moved.",
   "care": "A native Korean plant that likes nutrient-rich, sunlit environments like rice paddies and ponds. In a tank it needs strong light and CO2, and grows slowly.",
   "issues": "It is sensitive to water temperature and quality changes, so leaves melt easily. As it is native to Korea, do not collect wild specimens; use cultivated plants or seeds.",
   "aka": [
    "Ottelia",
    "Ottelia plant"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "rotala-rotundifolia": {
   "size": "Height 30-60cm",
   "origin": "Rice paddies, wetlands, and stream banks in South, Southeast, and East Asia.",
   "planting": "Remove the lower leaves of the stems and insert them in bunches 3-5cm apart. You can also tie them to driftwood.",
   "care": "A stem plant that grows well and forms the basis of the background. It grows even without CO2, and with good light the new shoots take on a pink tint. Grow it thick with frequent trimming.",
   "issues": "If the light is weak, the lower leaves fall off and it grows leggy. Replant the trimmed tops to propagate it.",
   "aka": [
    "Rotala",
    "Rotundifolia"
   ],
   "captions": [
    ""
   ]
  },
  "rotala-indica": {
   "size": "Height 20-50cm",
   "origin": "Rice paddies and wetlands in India, Southeast Asia, and East Asia.",
   "planting": "Insert stems 3-5cm long in bunches.",
   "care": "Similar to rotundifolia, but the leaves are a little more pointed and dense. With strong light and CO2, the top turns pink to red.",
   "issues": "If nitrate is excessive, the leaves only grow large and green. Maintain density by trimming.",
   "aka": [
    "Indica"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "rotala-hra": {
   "size": "Height 20-50cm",
   "origin": "A selected variety of rotundifolia native to Southeast Asia. Its leaves are thin and densely arranged.",
   "planting": "Tidy the lower leaves and insert them in bunches 2-3cm apart.",
   "care": "A popular variety whose leaves turn pink to orange with enough light and CO2. The color is good when the water is clean and iron is present.",
   "issues": "If light is insufficient, it turns back to green. Replant trimmed stems to keep it dense.",
   "aka": [
    "H'ra",
    "Rotala Hra"
   ],
   "captions": [
    ""
   ]
  },
  "rotala-green": {
   "size": "Height 20-45cm",
   "origin": "A green selected variety of rotundifolia. It maintains green as much as possible even with strong light.",
   "planting": "Insert bunches of 3-5cm stems.",
   "care": "Good for making a green background without the burden of a variety that turns red. It grows even without CO2.",
   "issues": "If the lower leaves float up, trim it. If the light is too weak, the stems grow leggy.",
   "aka": [
    "Rotala Green Green",
    "Green Rotala"
   ],
   "captions": [
    ""
   ]
  },
  "rotala-wallichii": {
   "size": "Height 20-40cm",
   "origin": "Acidic swamps and ponds in Malaysia, Thailand, and India.",
   "planting": "Insert stems 3-5cm long sparsely. It tends to float up before rooting.",
   "care": "A difficult plant with elegant pink, pine-needle-like leaves. It needs strong light, CO2, soft water, and iron.",
   "issues": "With insufficient light and CO2, leaves fall off and it grows leggy. If the water quality does not suit it, it melts.",
   "aka": [
    "Wallichii",
    "Rotala wallichii"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "rotala-macrandra": {
   "size": "Height 20-40cm",
   "origin": "Seasonal wetlands and rice paddies in southern India.",
   "planting": "Insert stems 4-5cm long 2-3cm apart.",
   "care": "A showy plant with broad leaves and strong reddish-purple color. It needs strong light, CO2, iron, and soft water, and weakens at high water temperatures.",
   "issues": "If light and CO2 are insufficient, the leaves become smaller and turn green. It is sensitive to water quality changes.",
   "aka": [
    "Macrandra",
    "Red Rotala"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "hygro-polysperma": {
   "size": "Height 25-50cm",
   "origin": "Wetlands and stream banks in India and Southeast Asia.",
   "planting": "Insert stem bunches 3-4cm apart. Remove the lower leaves and plant.",
   "care": "If the water suits it, it grows well, perfect for a beginner background. It is fine without CO2, and with excess nitrate it grows too big. Maintain it thick with frequent trimming.",
   "issues": "It grows fast and needs early trimming. If the lower leaves float up, cut and replant it.",
   "aka": [
    "Polysperma",
    "Dwarf Hygrophila"
   ],
   "captions": [
    ""
   ]
  },
  "hygro-corymbosa": {
   "size": "Height 30-50cm",
   "origin": "Riverbanks and wetlands in India, Malaysia, and Indonesia.",
   "planting": "Insert thick stems 5cm apart.",
   "care": "Its broad leaves fill the background densely. It grows well even without CO2 and is easy to manage.",
   "issues": "If leaves turn yellow, it may be nitrogen deficiency. If it grows too big, cut it in the middle and replant it.",
   "aka": [
    "Corymbosa",
    "Hygrophila"
   ],
   "captions": [
    ""
   ]
  },
  "hygro-pinnatifida": {
   "size": "Height 15-35cm",
   "origin": "Flowing streams in western and southern India. Its leaves split like feathers and have reddish-brown patterning.",
   "planting": "Attach its roots to driftwood or rock to grow attached, or insert it into the substrate. It tends to spread horizontally.",
   "care": "Its split leaves and reddish brown color are stylish. With medium light and CO2, the color is deep and the leaves dense. Growing it on top of driftwood is also good.",
   "issues": "If the light is weak, the leaves turn green and it grows leggy. Cut spreading stems and replant them.",
   "aka": [
    "Pinnatifida",
    "Pinnatifida"
   ],
   "captions": [
    ""
   ]
  },
  "hygro-difformis": {
   "size": "Height 30-50cm",
   "origin": "Swamps and rice paddies in India and Southeast Asia.",
   "planting": "Insert stems 5cm apart. It grows well even left floating.",
   "care": "Its feather-split leaves are lush, good for filling the background. It grows quickly even without CO2 and absorbs nitrate well.",
   "issues": "It grows very fast and needs frequent cutting. Emersed leaves have a different shape.",
   "aka": [
    "Water Wisteria",
    "Difformis"
   ],
   "captions": [
    ""
   ]
  },
  "limnophila-sessiliflora": {
   "size": "Height 30-50cm",
   "origin": "Rice paddies and wetlands in Southeast and East Asia.",
   "planting": "Insert stems with pine-needle-thin leaves in bunches.",
   "care": "A beginner background plant with dense pine-needle-like leaves. It grows well even without CO2. As it is thin, avoid places with strong water flow.",
   "issues": "Its stems are thin, so they can bend in the current or float up. If the lower leaves float up, trim it.",
   "aka": [
    "Limnophila sessiliflora",
    "Ambulia plant"
   ],
   "captions": [
    ""
   ]
  },
  "limnophila-aromatica": {
   "size": "Height 20-40cm",
   "origin": "Rice paddies and wetlands in Southeast Asia. Rubbing the leaves gives off a scent.",
   "planting": "Insert stem bunches 2-3cm apart.",
   "care": "A beautiful stem plant with purple and reddish tints in its leaves. With strong light, CO2, and iron, the color is good. The leaves stack in layers and look like a rosette.",
   "issues": "If the light is weak, the leaves turn green and grow sparsely. If water quality changes, leaves can fall off.",
   "aka": [
    "Aromatica",
    "Limnophila"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "cabomba": {
   "size": "Height 30-60cm",
   "origin": "Slow-flowing rivers and ponds in the southern United States and South America.",
   "planting": "Insert stem bunches 5-8cm apart. The stems break easily, so be careful.",
   "care": "A background plant with fan-shaped leaves like a watercolor. It grows well in medium light or above, and with CO2 the leaves become dense. It likes places with gentle water flow.",
   "issues": "If the current is strong, stems break and leaves scatter. Leaves can melt right after moving.",
   "aka": [
    "Cabomba",
    "Cabomba caroliniana"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "bacopa-caroliniana": {
   "size": "Height 20-40cm",
   "origin": "Wetlands and ponds in the southeastern United States. Crushing the leaves gives off a lemon scent.",
   "planting": "Insert thick stems 3-5cm apart. You can also rest it on driftwood.",
   "care": "A hardy background plant with thick, dense leaves. It grows even without CO2 and is easy to manage. With good light, the leaves take on a reddish tint.",
   "issues": "If light is insufficient, the lower leaves float up. Replant trimmed parts to propagate it.",
   "aka": [
    "Bacopa",
    "Bacopa caroliniana"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "bacopamonnieri": {
   "size": "Height 15-30cm",
   "origin": "Wetlands and rice paddies in India, Southeast Asia, and the Americas. Also used medicinally.",
   "planting": "Insert stems 3-5cm apart or let them creep.",
   "care": "A hardy plant with small round leaves that grows creeping. It grows well even without CO2 and can be used anywhere from midground to background.",
   "issues": "If light is insufficient, it grows leggy. If leaves float up, cut and replant it.",
   "aka": [
    "Monnieri",
    "Moneywort"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "ludwigia-repens": {
   "size": "Height 20-40cm",
   "origin": "Shallow watersides and swamps from the southern United States to Central America.",
   "planting": "Insert stems 4-5cm long 3cm apart. Remove the lower leaves.",
   "care": "A familiar stem plant with broad leaves and a reddish tint. It grows even without CO2, and with good light the red deepens.",
   "issues": "If the light is weak, it turns green. If the lower leaves melt, induce new shoots by trimming and replanting.",
   "aka": [
    "Repens",
    "Red Ludwigia"
   ],
   "captions": [
    ""
   ]
  },
  "ludwigia-superred": {
   "size": "Height 15-30cm",
   "origin": "A selected variety of Ludwigia palustris native to North America and Europe. Its leaves are deep red.",
   "planting": "Insert stems 3-4cm long 2cm apart. Tidy the lower leaves.",
   "care": "Its leaves are small with strong red color, good as an accent background. With strong light, CO2, and iron, the leaves are vivid. The lower the nitrate, the redder it turns.",
   "issues": "With insufficient light and CO2, the leaves turn green and grow sparsely. It weakens at high water temperatures.",
   "aka": [
    "Super Red",
    "Ludwigia Super Red"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "ludwigia-arcuata": {
   "size": "Height 20-40cm",
   "origin": "Shallow ponds and wetlands in the southeastern United States.",
   "planting": "Insert slender stems 2-3cm apart.",
   "care": "Its leaves are thin and new shoots come up orange to reddish. With strong light, CO2, and iron, the color is vivid.",
   "issues": "If the light is weak, it turns green and the leaves float up. Replant trimmed stems.",
   "aka": [
    "Arcuata",
    "Narrow Leaf Ludwigia"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "alternanthera-reineckii": {
   "size": "Height 20-40cm",
   "origin": "Floodplains of the Amazon and Parana rivers in South America.",
   "planting": "Insert thick stems 3-4cm apart and remove the lower leaves. Growing young seedlings makes rooting easier.",
   "care": "A representative stem plant whose leaf undersides and new leaves are red. It needs strong light, CO2, and iron, and with low nitrate the red is vivid.",
   "issues": "If light is insufficient, the leaves turn green and the lower part becomes bare. If it floats up before roots form, replant it.",
   "aka": [
    "Alternanthera",
    "Red Temple"
   ],
   "captions": [
    ""
   ]
  },
  "alternanthera-mini": {
   "size": "Height 5-10cm",
   "origin": "A small selected variety of Alternanthera reineckii. Its leaves are small and dense.",
   "planting": "Insert small stem pieces 1-2cm apart.",
   "care": "Being small, it is also used as a foreground to midground accent. Strong light and CO2 are needed for the leaves to stay small and dense and for the red to come alive.",
   "issues": "If light and CO2 are insufficient, the leaves grow bigger and turn green. It grows slowly, so settle its position.",
   "aka": [
    "Alternanthera Mini",
    "AR Mini"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "mayaca": {
   "size": "Height 20-40cm",
   "origin": "Swamps and slow-moving streams from the southern United States to South America.",
   "planting": "Plant bunches of the slender stems 2-3cm apart.",
   "care": "A soft background plant with fine, pine-needle-like leaves. With medium or higher light and CO2 it grows densely. Avoid spots with strong water flow.",
   "issues": "Stems break in strong current. If the lower part thins out, trim and replant the tops.",
   "aka": [
    "Mayaca"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "pogostemon-erectus": {
   "size": "Height 20-40cm",
   "origin": "Streams in western India.",
   "planting": "Plant 3-4cm stems in bunches. Lightly tidy the dense, pine-needle-like lower leaves.",
   "care": "A background plant with dense, fine leaves. With strong light, CO2, and iron, the new growth comes up a pretty bright yellow.",
   "issues": "In weak light it grows leggy and sparse. Maintain density by trimming.",
   "aka": [
    "Erectus",
    "Reed Plant"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "proserpinaca": {
   "size": "Height 15-30cm",
   "origin": "Swamps of North and Central America. The leaf shape differs above and below water.",
   "planting": "Plant stem pieces 2-3cm apart.",
   "care": "A distinctive plant whose submerged leaves split into a comb-like shape and take on a reddish tint. Strong light, CO2, soft water, and cooler temperatures bring out the divided leaves and good color.",
   "issues": "Without enough light and CO2, the leaves stop dividing and turn green again. Leaves get smaller in warm water.",
   "aka": [
    "Mermaid Weed",
    "Proserpinaca"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "didiplis": {
   "size": "Height 15-30cm",
   "origin": "Ponds and streams of North America. The leaves grow opposite each other horizontally, and the tips turn red.",
   "planting": "Plant stem pieces 2-3cm apart.",
   "care": "A demanding plant that needs strong light, CO2, and soft water. The top leaves turn pink to red, making it a nice accent.",
   "issues": "If water quality or light is off, the leaves drop and the plant melts. It likes cool water.",
   "aka": [
    "Didiplis",
    "Water Hyssop"
   ],
   "captions": [
    ""
   ]
  },
  "ammannia": {
   "size": "Height 25-45cm",
   "origin": "Swamps and slow-moving streams of West Africa.",
   "planting": "Plant 4-5cm stems 2-3cm apart.",
   "care": "A demanding plant with horizontally opposite leaves and strong reddish color. It needs strong light, CO2, iron, and soft water.",
   "issues": "Without enough light and CO2, leaves drop and growth gets leggy. High nitrate dulls the red color.",
   "aka": [
    "Ammannia",
    "Gracilis"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "val-spiralis": {
   "size": "Height 40-80cm",
   "origin": "Rivers and lakes of southern Europe, Africa, and Asia. The long ribbon leaves ripple in the water.",
   "planting": "Plant the seedlings 2-3cm apart. It spreads sideways by runners.",
   "care": "The long, trailing ribbon leaves fill the background with a fresh look. It grows without CO2, and medium light is enough.",
   "issues": "If the leaves melt and turn black, it may be an iron deficiency. It grows fast, so keep the runners in check.",
   "aka": [
    "Vallisneria",
    "Val"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "val-nana": {
   "size": "Height 25-50cm",
   "origin": "Streams of northern Australia.",
   "planting": "Plant the seedlings 2-3cm apart.",
   "care": "The finest, shortest-leaved of the Vallisneria, so it suits small tanks too. It grows without CO2 and is easy to care for.",
   "issues": "If the leaves yellow, supplement potassium and iron. Cut back runners if they spread too much.",
   "aka": [
    "Nana Val",
    "Val Nana"
   ],
   "captions": [
    ""
   ]
  },
  "val-jungle": {
   "size": "Height 60-120cm",
   "origin": "Rivers and lakes of North and Central America.",
   "planting": "Plant the seedlings 3cm apart and give them room at the bottom of a large tank.",
   "care": "A classic background plant for large tanks, with leaves growing over 1m long. It grows without CO2 and is hardy.",
   "issues": "If the long leaves reach the surface, trim just the top part. Leaves yellow when iron is lacking.",
   "aka": [
    "Jungle Val",
    "Giant Val"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "val-corkscrew": {
   "size": "Height 30-60cm",
   "origin": "A spiral-leaved selected cultivar of Vallisneria spiralis.",
   "planting": "Plant the seedlings 3cm apart.",
   "care": "Its distinctively twisted, spiral leaves stand out. It grows well without CO2 and is easy to care for.",
   "issues": "If the leaf tips melt, supplement iron. Tidy up runners as they spread.",
   "aka": [
    "Corkscrew Val",
    "Spiral Vallisneria"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "crinum": {
   "size": "Height 60-120cm",
   "origin": "Fast-flowing streams of Cameroon, West Africa. A bulbous plant.",
   "planting": "Bury the bulb about halfway in the substrate, anchoring only the roots.",
   "care": "A large rosette plant with elegant, wavy long leaves. It grows slowly and does fine without CO2. It likes low organic load and some water flow.",
   "issues": "If the leaves melt, check the temperature and organic load. Burying the bulb completely can cause it to rot.",
   "aka": [
    "Crinum",
    "Calamistratum"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "aponogeton-ulvaceus": {
   "size": "Height 40-70cm",
   "origin": "Seasonally drying streams of Madagascar.",
   "planting": "Bury the bulb lightly in the substrate; adding root fertilizer helps.",
   "care": "A large rosette plant with broad, wavy leaves for a fresh look. It grows without CO2, but it has flowering and dormancy cycles, so the leaves may rest for a while.",
   "issues": "If the leaves melt or growth stops, it may be dormant. Leave the bulb in place and it will sprout again after a few weeks.",
   "aka": [
    "Aponogeton",
    "Ulvaceus"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "hydrilla": {
   "size": "Height 50-200cm",
   "origin": "Ponds, ditches, and rice paddies of Asia (including Korea), Australia, and Africa. A native Korean plant, though there are concerns about it disturbing ecosystems in some regions.",
   "planting": "Plant stem pieces 5cm apart or leave them floating. It grows well even without rooting.",
   "care": "A tough native Korean plant that grows with little more than water. It grows even in dim spots and absorbs nitrate well.",
   "issues": "It grows very fast and will cover the whole tank if not thinned. As a native species, do not collect it carelessly from the wild, and never discard it into streams.",
   "aka": [
    "Hydrilla",
    "Hydrilla verticillata"
   ],
   "captions": [
    ""
   ]
  },
  "potamogeton": {
   "size": "Height 30-80cm",
   "origin": "Temperate rivers, ponds, and ditches worldwide, including Korea. A native Korean plant.",
   "planting": "Plant stem pieces 5cm apart. It tends to grow well from winter through spring.",
   "care": "A native Korean plant with wavy leaves. It likes cool water, shrinks back in midsummer heat, and goes dormant as turions after spring.",
   "issues": "It melts at temperatures of 26°C or above. In summer it leaves turions (winter buds) and goes dormant. Avoid collecting from the wild.",
   "aka": [
    "Curly Pondweed",
    "Potamogeton"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "vallisneria-natans": {
   "size": "Height 30-70cm",
   "origin": "Ponds, lakes, and slow streams of Korea, Japan, and China. A native Korean Vallisneria.",
   "planting": "Plant the seedlings 3cm apart. It spreads by runners.",
   "care": "A native Korean plant that grows well in calm water and medium light. It grows without CO2.",
   "issues": "If the leaves melt and turn black, it may be an iron deficiency. Use cultivated plants rather than collecting wild ones.",
   "aka": [
    "Korean Tape Grass",
    "Asian Vallisneria"
   ],
   "captions": [
    ""
   ]
  },
  "ceratophyllum": {
   "size": "Length 30-80cm",
   "origin": "Freshwater ponds and streams worldwide, including Korea. A native Korean plant that grows floating, without roots.",
   "planting": "It has no roots, so tie it to a weight or just let it float.",
   "care": "It grows well without roots, making it great for absorbing nitrate and sheltering fry in beginner tanks. It grows even in low light.",
   "issues": "It grows fast, so thin it regularly. The fine leaves break into pieces, so keep fragments out of the filter. Avoid collecting from the wild.",
   "aka": [
    "Hornwort",
    "Coontail"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "anubias-nana": {
   "size": "Height 5-10cm",
   "origin": "Stream banks of Cameroon and Nigeria in West Africa. It grows attached to submerged driftwood and rocks.",
   "planting": "Tie the rhizome to driftwood or rock with fishing line or thread, or glue it on. Burying the rhizome in substrate makes it rot.",
   "care": "Tolerant of shade and very hardy, it is the top beginner epiphyte. It grows without CO2, and its thick leaves are hard for fish to nibble.",
   "issues": "If green algae coats the leaves, add shrimp or otocinclus and reduce the light. Blackening of the rhizome may be the part that was exposed to air.",
   "aka": [
    "Anubias",
    "Nana"
   ],
   "captions": [
    ""
   ]
  },
  "anubias-petite": {
   "size": "Height 3-5cm",
   "origin": "A miniature selected cultivar of Anubias nana.",
   "planting": "Fix the small rhizome to driftwood or rock with thread or plant glue. Do not bury the rhizome.",
   "care": "The smallest Anubias, great as a driftwood accent or foreground epiphyte. It grows slowly in low light.",
   "issues": "Its slow growth makes it prone to green algae. Reduce light and add shrimp.",
   "aka": [
    "Petite"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "anubias-barteri": {
   "size": "Height 10-20cm",
   "origin": "Streams of Cameroon, Nigeria, and Côte d'Ivoire in West Africa.",
   "planting": "Tie the thick rhizome to driftwood or rock to fix it in place. Do not bury the rhizome in substrate.",
   "care": "Its large, thick leaves make it good with big fish. It grows well in low light and needs no CO2.",
   "issues": "If green algae appears, reduce light and add shrimp or bristlenose plecos. If the rhizome rots, check the submerged part.",
   "aka": [
    "Barteri"
   ],
   "captions": [
    ""
   ]
  },
  "anubias-coffeefolia": {
   "size": "Height 8-15cm",
   "origin": "West Africa. New leaves emerge a coffee-brown color.",
   "planting": "Fix the rhizome to driftwood or rock. Do not bury the rhizome.",
   "care": "It is fun to watch new leaves come up brown and turn green. It grows well in low light without CO2.",
   "issues": "It is prone to green algae, so control the light and add shrimp.",
   "aka": [
    "Coffeefolia",
    "Coffee Leaf Anubias"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "anubias-lanceolata": {
   "size": "Height 15-25cm",
   "origin": "Stream banks of West Africa. The leaves are elongated like spear tips.",
   "planting": "Tie the rhizome to driftwood or rock to fix it in place.",
   "care": "The elongated leaves work well as an epiphyte between the midground and background. It grows slowly in low light without CO2.",
   "issues": "Too much light coats the leaves with green algae. Reduce organics with water changes.",
   "aka": [
    "Lanceolata"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "anubias-congensis": {
   "size": "Height 15-30cm",
   "origin": "Stream banks of the Congo River basin.",
   "planting": "Fix the rhizome to driftwood or rock.",
   "care": "Its long, sturdy leaves make it a good epiphyte for large tanks. It grows well in low light.",
   "issues": "If green algae appears, reduce light and add bristlenose plecos or shrimp.",
   "aka": [
    "Congensis",
    "Congo Anubias"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "buce-brownieghost": {
   "size": "Height 3-6cm",
   "origin": "Clear streams of Borneo, Indonesia. A rare epiphyte that grows attached to submerged rocks.",
   "planting": "Fix the rhizome to driftwood or rock with plant glue or thread. Burying the rhizome makes it rot.",
   "care": "The leaves have fine speckles and a metallic sheen. It grows slowly in low light without CO2, and likes low organics with some water flow.",
   "issues": "It grows very slowly, so green algae easily takes hold. Lower the light and add shrimp for cleanup.",
   "aka": [
    "Buce",
    "Brownie Ghost"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "buce-kedagang": {
   "size": "Height 3-6cm",
   "origin": "The Kedagang basin in the upper Kapuas River, Borneo.",
   "planting": "Fix the rhizome to driftwood or rock. Do not bury the rhizome.",
   "care": "Small, round leaves grow in dense clusters. It grows well in low light and holds up without CO2. Popular as an accent on driftwood.",
   "issues": "It is prone to green algae and black beard algae, so lower light and nutrients and add shrimp.",
   "aka": [
    "Buce Kedagang",
    "Kedagang"
   ],
   "captions": [
    ""
   ]
  },
  "buce-minicatherine": {
   "size": "Height 2-4cm",
   "origin": "Streams of Borneo. One of the smallest selected Bucephalandra cultivars.",
   "planting": "Fix the very small rhizome to driftwood or rock with thread or glue.",
   "care": "Its tiny leaves make it a great driftwood accent for small tanks. It grows slowly in low light without CO2.",
   "issues": "Slow growth makes it prone to green algae. Lower the light and ensure water flow.",
   "aka": [
    "Mini Catherine",
    "Buce Mini"
   ],
   "captions": [
    ""
   ]
  },
  "buce-greenwavy": {
   "size": "Height 4-8cm",
   "origin": "Streams of Borneo. The leaf edges are wavy and green.",
   "planting": "Fix the rhizome to driftwood or rock.",
   "care": "The bright, wavy green leaves show up well against dark driftwood. It grows well in low light without CO2.",
   "issues": "It is prone to green algae and black beard algae, so control the light and add shrimp.",
   "aka": [
    "Green Wavy",
    "Buce Green Wavy"
   ],
   "captions": [
    ""
   ]
  },
  "javafern": {
   "size": "Height 15-30cm",
   "origin": "Streams of Java, Borneo, and the Malay Peninsula in Southeast Asia. It grows attached to rocks and driftwood.",
   "planting": "Tie the rhizome to driftwood or rock with thread, or glue it on. Burying the roots in substrate makes the leaves shrink and rot.",
   "care": "A classic epiphyte that tolerates shade and is very hardy. It grows well without CO2, and its thick leaves are hard for fish to nibble.",
   "issues": "Black spots on the leaves, known as Java fern black spot, signal changes in light or water quality. If leaf tips melt and blacken, trim them and stabilize the water.",
   "aka": [
    "Java Fern",
    "Microsorum"
   ],
   "captions": [
    ""
   ]
  },
  "javafern-trident": {
   "size": "Height 10-20cm",
   "origin": "A split-leaved selected cultivar of Java fern.",
   "planting": "Fix the rhizome to driftwood or rock.",
   "care": "Its distinctive three-pronged leaves stand out. It grows well in low light without CO2.",
   "issues": "If black spots appear on the leaves, check for changes in light or water quality.",
   "aka": [
    "Trident",
    "Trident Java Fern"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "javafern-windelov": {
   "size": "Height 15-25cm",
   "origin": "A selected Java fern cultivar whose leaves split into multiple prongs.",
   "planting": "Fix the rhizome to driftwood or rock.",
   "care": "The leaf tips split into several prongs, giving a lush look. It grows well in low light without CO2.",
   "issues": "If black spots appear on the leaves, check water quality and light.",
   "aka": [
    "Windelov",
    "Windeløv"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "javafern-narrow": {
   "size": "Height 15-25cm",
   "origin": "A selected Java fern cultivar with long, narrow leaves.",
   "planting": "Fix the rhizome to driftwood or rock.",
   "care": "The long, narrow leaves ripple for a fresh look on driftwood. It grows well in low light without CO2.",
   "issues": "If black spots appear on the leaves, check light and water quality.",
   "aka": [
    "Narrow",
    "Narrow Leaf Java Fern"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "bolbitis": {
   "size": "Height 15-30cm",
   "origin": "Fast-flowing streams of West and Central Africa. It grows attached to rocks.",
   "planting": "Tie the rhizome firmly to driftwood or rock. Keep it from shifting until the roots take hold.",
   "care": "An epiphyte with fresh, wavy feather-like leaves. With water flow and CO2, the leaves become dense and deep green.",
   "issues": "High organics cause algae on the leaves. Keep up water changes and flow.",
   "aka": [
    "Bolbitis",
    "African Water Fern"
   ],
   "captions": [
    ""
   ]
  },
  "javamoss": {
   "size": "Thickness 2-5cm · clump-forming",
   "origin": "Streams and wetlands of Southeast Asia. It grows attached to rocks and driftwood.",
   "planting": "Tear off a finger-sized piece, spread it thinly over driftwood, rock, or mesh, and tie it with thread.",
   "care": "A beginner moss that grows with little more than water. It grows well in low light and needs no CO2. Great shelter for shrimp and fry.",
   "issues": "High organics bring hair algae and green algae. Reduce organics with water changes and lower the light. If it thins out, take it out, trim, and retie it.",
   "aka": [
    "Java Moss",
    "Taxiphyllum"
   ],
   "captions": [
    ""
   ]
  },
  "christmasmoss": {
   "size": "Thickness 2-4cm · clump-forming",
   "origin": "Streams of Brazil and Peru in South America.",
   "planting": "Spread it thinly and tie it to driftwood or rock with thread. The triangular side branches overlap into a Christmas tree shape.",
   "care": "The small triangular leaves make it denser than Java moss. It grows well in medium light.",
   "issues": "Weak light makes it sparse, while too much brings green algae. Trim old growth to encourage fresh, dense growth.",
   "aka": [
    "Christmas Moss",
    "Christmas"
   ],
   "captions": [
    ""
   ]
  },
  "weepingmoss": {
   "size": "Length 2-5cm · drooping",
   "origin": "Streams of southern China and Southeast Asia.",
   "planting": "Spread it thinly and tie it to the top of driftwood so the branches droop downward.",
   "care": "A moss whose branches hang down like tears. With medium light and CO2 it grows densely.",
   "issues": "Without enough light, the drooping shape does not develop. Pick off any hair algae with tweezers.",
   "aka": [
    "Weeping Moss",
    "Weeping"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "flamemoss": {
   "size": "Height 3-6cm · upright",
   "origin": "Streams of Southeast Asia. The side branches grow upward like flames.",
   "planting": "Spread it thinly over driftwood or rock and tie it with thread.",
   "care": "A moss whose side branches reach upward like flames. It grows well in medium light.",
   "issues": "It grows slowly, so the desired shape takes time. If green algae appears, lower the light.",
   "aka": [
    "Flame Moss",
    "Flame"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "phoenixmoss": {
   "size": "Height 1-3cm",
   "origin": "Clear streams of North America and Europe. It clings to rocks and driftwood like feathers.",
   "planting": "Fix pieces thinly to driftwood or rock with thread. Root-like threads grow out, and once established it attaches on its own.",
   "care": "A moss with charming, fine feather-like leaves. With medium light and CO2, the delicate leaves thrive.",
   "issues": "It grows slowly, and with weak flow it may float off or melt.",
   "aka": [
    "Fissidens fontanus",
    "Phoenix Moss"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "spikymoss": {
   "size": "Thickness 2-4cm · clump-forming",
   "origin": "Streams of Southeast Asia.",
   "planting": "Spread it thinly and tie it to driftwood or rock with thread.",
   "care": "The pointed branch tips reach upward, making it denser than Java moss. It grows well in medium light.",
   "issues": "Weak light makes it sparse and can bring green algae.",
   "aka": [
    "Spiky Moss",
    "Spiky"
   ],
   "captions": [
    ""
   ]
  },
  "willowmoss": {
   "size": "Length 5-15cm · drooping",
   "origin": "Cold streams of Europe and North America. It drapes like willow branches.",
   "planting": "Wrap it thinly around driftwood and tie with thread. It likes cool water.",
   "care": "A moss with slender, willow-like leaves that drape as it grows. It grows well in cool water with some flow.",
   "issues": "It melts if the temperature stays at 26°C or above for long.",
   "aka": [
    "Willow Moss",
    "Fontinalis"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "riccia": {
   "size": "Thickness 1-3cm · carpet/floating",
   "origin": "Freshwater wetlands worldwide. It floats on the surface or grows submerged.",
   "planting": "Spread it thinly over mesh (a Riccia stone) or rock and tie with thread. It naturally tends to float.",
   "care": "Grown submerged it forms a dense green carpet. With medium light and CO2, the growth stays fine and dense. It can also be used floating on the surface.",
   "issues": "It strongly wants to float, so if the fixing comes loose it rises to the surface. Weak light makes it sparse and elongated.",
   "aka": [
    "Riccia"
   ],
   "captions": [
    ""
   ]
  },
  "pellia": {
   "size": "Thickness 1-2cm",
   "origin": "Wetlands and shaded stream banks of East Asia.",
   "planting": "Rest leaf pieces lightly on driftwood or rock and they will attach on their own.",
   "care": "A moss/liverwort type whose overlapping leaves form rounded clumps. It grows well in low light.",
   "issues": "Leaves may melt right after moving. It holds up well in cool, flowing water.",
   "aka": [
    "Monosolenium tenerum",
    "Pellia"
   ],
   "captions": [
    ""
   ]
  },
  "marimo": {
   "size": "Diameter 2-5cm",
   "origin": "Cold lakes such as Lake Akan in Hokkaido, Japan. It is actually green algae tangled into a ball shape.",
   "planting": "Place it directly on the substrate or rest it lightly on tank decor.",
   "care": "The round ball shape is cute and easy to care for. It likes cool water and low to medium light; roll it around to keep its round shape.",
   "issues": "At 26°C or above it yellows or falls apart. Left alone, the shape loosens, so roll it back into a ball.",
   "aka": [
    "Marimo Ball",
    "Moss Ball"
   ],
   "captions": [
    ""
   ]
  },
  "frogbit": {
   "size": "Leaf diameter 2-4cm",
   "origin": "The Amazon and Orinoco basins of South America. It floats on the surface and sends down long roots.",
   "planting": "Just let it float on the surface. In a bright spot the leaves spread densely.",
   "care": "It floats on the surface, absorbing nitrate and creating shade. Medium light and a calm surface suit it best.",
   "issues": "Thin it out if the roots shade the plants below. Ventilate so water droplets and light heat do not yellow the leaves.",
   "aka": [
    "Frogbit",
    "Amazon Frogbit"
   ],
   "captions": [
    ""
   ]
  },
  "waterlettuce": {
   "size": "Diameter 5-15cm",
   "origin": "Ponds and lakes across the tropics and subtropics. In Korea there are concerns about it disturbing ecosystems in some regions.",
   "planting": "Just let it float on the surface.",
   "care": "The lettuce-like crinkled leaves make a strong decorative effect. It grows well with medium light and nutrients.",
   "issues": "It grows fast, and covering the surface darkens the plants below. Never discard it into streams.",
   "aka": [
    "Water Lettuce Plant",
    "Water Lettuce"
   ],
   "captions": [
    ""
   ]
  },
  "redrootfloater": {
   "size": "Diameter 1-3cm",
   "origin": "The Amazon and Paraná basins of South America.",
   "planting": "Let it float on the surface. Under bright light the leaves and roots turn red.",
   "care": "A floating plant with reddish roots and leaves. Strong surface light and nutrients make the red vivid.",
   "issues": "In weak light it turns green again. Thin it out if it covers the surface.",
   "aka": [
    "Red Root",
    "Red Root Floater"
   ],
   "captions": [
    ""
   ]
  },
  "salvinia-natans": {
   "size": "Length 5-15cm",
   "origin": "Rice paddies and ponds of Europe, Asia (including Korea), and North Africa. A native Korean floating plant.",
   "planting": "Just let it float on the surface.",
   "care": "A native Korean plant that floats and absorbs nitrate. It grows well in medium light.",
   "issues": "It grows fast, so thin it before it covers the surface. Do not discard it into streams. As a native species, avoid collecting from the wild.",
   "aka": [
    "Floating Watermoss",
    "Salvinia natans"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "salvinia-cucullata": {
   "size": "Length 3-8cm",
   "origin": "Rice paddies and ponds of Southeast Asia.",
   "planting": "Just let it float on the surface.",
   "care": "The small leaves fold together into rounded clusters as it floats. It grows well in medium light and absorbs nitrate.",
   "issues": "Thin it out if it covers the surface. Do not discard it into streams.",
   "aka": [
    "Cucullata",
    "Salvinia"
   ],
   "captions": [
    ""
   ]
  },
  "duckweed": {
   "size": "Leaves 2-4mm",
   "origin": "Freshwater ponds, rice paddies, and ditches worldwide, including Korea. A native Korean floating plant.",
   "planting": "Float just a little on the surface.",
   "care": "The tiny leaves multiply quickly and absorb nitrate. It grows well with moderate light and makes good fish food too.",
   "issues": "In still water it multiplies explosively and covers the surface. Thin it often, and do not discard it into streams.",
   "aka": [
    "Duckweed",
    "Lemna"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "azolla": {
   "size": "Length 1-3cm",
   "origin": "Native to the Americas, now in fresh waters worldwide. It floats like a feather and fixes nitrogen.",
   "planting": "Float a little on the surface.",
   "care": "The tiny feather-like leaves grow densely on the surface. In good light it takes on a reddish tint.",
   "issues": "It can multiply explosively, so thin it often. Do not discard it into streams.",
   "aka": [
    "Mosquito Fern",
    "Azolla"
   ],
   "captions": [
    ""
   ]
  },
  "watersprite": {
   "size": "Length 15-40cm",
   "origin": "Edges of rice paddies, ponds, and streams across the tropics and subtropics.",
   "planting": "Float it on the surface or plant it in the substrate. Floating, the leaves divide; planted, the leaves grow larger.",
   "care": "The feather-like leaves grow quickly. It works as a floater or in the background and absorbs nitrate well.",
   "issues": "If water or air humidity is low the leaves dry out, so keep a lid on. Do not discard it into streams.",
   "aka": [
    "Water Sprite",
    "Water Fern"
   ],
   "captions": [
    ""
   ]
  },
  "waterhyacinth": {
   "size": "Height 15-25cm",
   "origin": "Native to the Amazon in South America. It spreads along waterways worldwide, with ecosystem concerns in Korea as well.",
   "planting": "Float it on the surface, giving it a wide surface since the leaves are large.",
   "care": "It clears water very effectively but grows extremely fast. It needs bright light.",
   "issues": "Never discard it into outdoor streams. In an indoor tank, leaves touching the light can yellow.",
   "aka": [
    "Water Hyacinth",
    "Eichhornia"
   ],
   "captions": [
    ""
   ]
  },
  "trapa": {
   "size": "Leaf diameter 5-10cm",
   "origin": "Ponds, lakes, and rice paddies of Korea, Japan, and China. A native Korean floating plant.",
   "planting": "Float the rosette so the leaves spread widely on the surface. It is usually grown from seed.",
   "care": "A native Korean plant whose fan-shaped leaves cover the surface. It needs strong light and nutrients.",
   "issues": "Covering the surface darkens everything below. Do not collect wild plants carelessly, and do not discard it into streams.",
   "aka": [
    "Water Chestnut",
    "Trapa"
   ],
   "captions": [
    ""
   ]
  },
  "nymphoides": {
   "size": "Leaf diameter 5-12cm",
   "origin": "Ponds of East Asia (including mainly southern Korea), Southeast Asia, and Australia. A native Korean plant.",
   "planting": "Float the long-stemmed rosette on the surface. It can also be planted in shallow soil.",
   "care": "Like a miniature water lily, its leaves float and white flowers bloom. It needs strong light and nutrients.",
   "issues": "Without enough light the leaves stay small and it will not flower. Grow it in a large tank. Avoid collecting from the wild.",
   "aka": [
    "Nymphoides",
    "Mini Lotus"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "utricularia": {
   "size": "Length 10-30cm",
   "origin": "Ponds and rice paddies of East Asia (including Korea), Australia, and Europe. A native Korean floating plant.",
   "planting": "Float the slender stems on the surface. They carry tiny insect-trapping bladders.",
   "care": "The leaf-like stems drift on the surface and catch small pests. It likes strong light and clear water.",
   "issues": "It does poorly with high organics. In winter it leaves turions (dormant buds). Avoid collecting from the wild.",
   "aka": [
    "Bladderwort",
    "Utricularia"
   ],
   "captions": [
    "AI reference image"
   ]
  }
 },
 "rocks": {
  "seiryu": {
   "color": "Blue-gray base with white limestone veins",
   "texture": "Angular bedding layers · rough surface",
   "waterEffect": "Slightly alkaline · hardness↑",
   "phImpact": "Raises pH slightly (0.2~0.5)",
   "ghImpact": "Raises hardness (GH·KH)",
   "bestFor": "Iwagumi · shrimp · midground plants",
   "caution": "It contains limestone, so you can check by dripping vinegar on it and watching for fizzing. Because it raises hardness, be careful with species that like acidic, soft water (discus, breeding neon tetras). The edges are sharp and can tear a betta's fins, so sand them down or arrange the stones gently.",
   "sizeTip": "Rather than one 20~40cm chunk, stacking several 10~15cm pieces in a triangular layout looks more natural.",
   "aka": [
    "Seiryu stone",
    "Seiryu"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "lava-red": {
   "color": "Reddish brown to red-brown",
   "texture": "Porous, full of holes",
   "waterEffect": "Neutral (safe)",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Shrimp · bristlenose plecos · moss and Anubias attachment",
   "caution": "It is light, but the edges are rough, so take care with sensitive bottom dwellers and bettas. Organic matter gets trapped in the holes, so vacuum-clean it as well. Rinse well in lukewarm water to remove dust.",
   "sizeTip": "Several 5~15cm pieces, or one large stone of 20cm or more.",
   "aka": [
    "Red lava stone",
    "Red Lava",
    "Volcanic stone"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "lava-black": {
   "color": "Dark gray to black",
   "texture": "Porous · rough surface",
   "waterEffect": "Neutral (safe)",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Black-and-white contrast layouts · shrimp · bristlenose plecos",
   "caution": "It is light and full of holes, so plants and moss attach well. Sand any sharp faces, and soak it in water to shake out dust from the holes.",
   "sizeTip": "Several 5~15cm pieces; it looks good creating contrast over a white substrate.",
   "aka": [
    "Black lava stone",
    "Black Lava"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "volcanic": {
   "color": "Gray to dark brown",
   "texture": "Holes · rough surface",
   "waterEffect": "Neutral (safe)",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Stream-style tanks · plant attachment · shrimp",
   "caution": "The powdery stone crumbles easily and the dust can cloud the water. Rinse thoroughly under running water before adding it.",
   "sizeTip": "10~20cm chunks, or stack small pieces into a mound.",
   "aka": [
    "Songi stone",
    "Volcanic Rock"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "black-dragon": {
   "color": "Blackish gray · white veins",
   "texture": "Angular joints",
   "waterEffect": "Neutral (safe)",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Minimalist black-and-white layouts · shrimp",
   "caution": "Watch out for the angular edges. If it does not fizz in the vinegar test, its effect on water quality is small.",
   "sizeTip": "Use large 10~25cm chunks to emphasize a sense of verticality.",
   "aka": [
    "Black Dragon stone",
    "Black Dragon"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "dragon-stone": {
   "color": "Ochre to yellow-brown",
   "texture": "Clay-like, with many holes and bumps",
   "waterEffect": "Neutral (safe)",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Iwagumi · vivariums · shrimp",
   "caution": "Being clay-like, it crumbles easily and is light. At first it absorbs water and may release powder, so rinse it well and handle it so pieces do not break off.",
   "sizeTip": "10~20cm chunks, with the most distinctly holed face toward the front.",
   "aka": [
    "Dragon Stone",
    "Ohko Stone",
    "Ohko stone"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "fengjing": {
   "color": "Grayish white to pale gray",
   "texture": "Layered, limestone-like",
   "waterEffect": "Slightly alkaline · hardness↑",
   "phImpact": "Raises pH slightly",
   "ghImpact": "Raises hardness (limestone content)",
   "bestFor": "Scenic large layouts · cichlids",
   "caution": "As a limestone-type stone, it may fizz in the vinegar test. Because it raises hardness, avoid it in shrimp and low-light plant tanks.",
   "sizeTip": "Stand 20~40cm pieces upright and stack them like mountains.",
   "aka": [
    "Fengjing"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "tiger-stone": {
   "color": "Yellow and brown tiger pattern",
   "texture": "Smoothly cut stripes",
   "waterEffect": "Neutral (safe)",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Asian style · natural valleys",
   "caution": "The striped minerals may weaken if soaked for a long time. Wash off any oiliness and dust with dish soap and rinse thoroughly.",
   "sizeTip": "Lay 10~15cm pieces horizontally to show off the stripes.",
   "aka": [
    "Tiger stone",
    "Tiger Stone"
   ],
   "captions": [
    ""
   ]
  },
  "unam": {
   "color": "Blue-gray to gray",
   "texture": "Cloud-like layered grain",
   "waterEffect": "Neutral (safe)",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Iwagumi · low-light plants",
   "caution": "Thin layers break easily. Rather than boiling it, rinse it in lukewarm water before adding it (sudden temperature changes cause cracks).",
   "sizeTip": "Stand 15~30cm pieces upright with the layered grain facing forward.",
   "aka": [
    "Unam",
    "Unzan"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "egg-stone": {
   "color": "Natural colors such as grayish white, ochre, and black",
   "texture": "Smooth, round pebbles",
   "waterEffect": "Neutral (safe)",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Floor decoration · shrimp · stream-style tanks",
   "caution": "It is smooth and safe, but organic matter collects in the gaps, so keep up with water changes and cleaning. With dyed pebbles, check that the color does not leach before using them.",
   "sizeTip": "Scatter several 3~8cm pebbles across the floor.",
   "aka": [
    "Egg stone",
    "River pebbles",
    "Egg Stone"
   ],
   "captions": [
    ""
   ]
  },
  "river-stone": {
   "color": "Gray · black speckles",
   "texture": "Round, hard granite",
   "waterEffect": "Neutral (safe)",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Korean stream style · natural valleys · small fish",
   "caution": "Soaking and rinsing it in tap water for about two days removes the dust. Put a mat under large stones so they do not scratch the bottom glass.",
   "sizeTip": "10~25cm round river stones, mixed with small pebbles like a valley.",
   "aka": [
    "River stone",
    "Granite",
    "Granite Stone"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "coral-stone": {
   "color": "White to cream",
   "texture": "Porous, calcareous",
   "waterEffect": "Slightly alkaline · hardness↑",
   "phImpact": "Raises pH (0.3~0.8)",
   "ghImpact": "Raises hardness a lot",
   "bestFor": "Tanganyika cichlids · saltwater · marine tanks",
   "caution": "It is only for alkaline, hard water. Not recommended for freshwater planted, shrimp, or low-light plant tanks! It fizzes in the vinegar test.",
   "sizeTip": "10~20cm pieces, stacked in Tanganyika or saltwater tanks.",
   "aka": [
    "Coral stone",
    "Limestone",
    "Live Rock substitute"
   ],
   "captions": [
    ""
   ]
  },
  "white-marble": {
   "color": "White · pale gray veins",
   "texture": "Smooth marble",
   "waterEffect": "Slightly alkaline · hardness↑",
   "phImpact": "Raises pH slightly",
   "ghImpact": "Raises hardness",
   "bestFor": "Tanganyika · saltwater · white layouts",
   "caution": "Its limestone content raises hardness. Broken faces can be sharp, so smooth them before use.",
   "sizeTip": "10~20cm chunks as accent points in a white layout.",
   "aka": [
    "White marble",
    "White Marble"
   ],
   "captions": [
    ""
   ]
  },
  "slate": {
   "color": "Dark gray · blue-black",
   "texture": "Thinly layered slabs",
   "waterEffect": "Neutral (safe)",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Rock terracing · stream-style tanks · Iwagumi",
   "caution": "Thin slabs break easily. Sharp edges can injure the fins of bettas and bristlenose plecos, so sand them or use the slabs at a slope.",
   "sizeTip": "Insert 10~30cm slabs at an angle to create layers.",
   "aka": [
    "Slab stone",
    "Slate Stone"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "petrified-wood": {
   "color": "Brown, reddish, and gray wood grain",
   "texture": "Fossil with wood-grain pattern",
   "waterEffect": "Neutral (safe)",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Accent stone · vivariums · natural style",
   "caution": "It is a heavy stone and can change the water very slightly. Unlike real wood, it does not rot.",
   "sizeTip": "One 8~15cm piece as an accent.",
   "aka": [
    "Petrified wood",
    "Petrified Stone"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "basalt": {
   "color": "Blackish gray · holes",
   "texture": "Porous · hard",
   "waterEffect": "Neutral (safe)",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Korean stream style · Jeju style · shrimp",
   "caution": "Scrub and wash organic matter out of the holes. It is heavy, so put a mat under it so it does not scratch the bottom glass.",
   "sizeTip": "10~20cm, with the holed face toward the front.",
   "aka": [
    "Jeju basalt",
    "Basalt"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "mongdol": {
   "color": "Gray · brown · white",
   "texture": "Smoothness carved by the waves",
   "waterEffect": "Neutral (safe)",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Natural-style floors · vivariums · shrimp",
   "caution": "It is smooth and safe. Salt may remain on it, so rinse thoroughly under running water.",
   "sizeTip": "Several round 5~12cm mongdol pebbles on the floor.",
   "aka": [
    "Beach pebbles",
    "Sea Pebble"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "pattern-stone": {
   "color": "Red and white patterns on a gray base",
   "texture": "Distinct bedding layers and patterns",
   "waterEffect": "Neutral (safe)",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Accent stone · Asian style · vivariums",
   "caution": "The sheen and pattern may discolor if soaked for a long time. If a product has wax or coating on it, remove it before putting it in water.",
   "sizeTip": "Use as an 8~15cm accent stone.",
   "aka": [
    "Pattern Rock"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "jeokokseok": {
   "color": "Reddish brown to red-brown",
   "texture": "Smooth, hard, clay-like",
   "waterEffect": "Neutral (safe)",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Iwagumi · low-light plants · shrimp",
   "caution": "It can also lean slightly acidic. Rinse off the surface powder, and in a shrimp tank check that KH does not drop too low.",
   "sizeTip": "10~20cm, using its red tone as the center of a triangular layout.",
   "aka": [
    "Red Jade"
   ],
   "captions": [
    "AI reference image"
   ]
  }
 },
 "woods": {
  "mopani": {
   "color": "Light brown · two-toned",
   "texture": "Smooth wood grain · chunky pieces",
   "waterEffect": "Slightly acidic · tannins (blackwater)",
   "phImpact": "Lowers pH slightly",
   "ghImpact": "Lowers hardness slightly",
   "bestFor": "Bristlenose plecos · bichwi · Anubias attachment · triangular layouts",
   "caution": "For the first 1~2 weeks the water turns yellow (tannins — not harmful, but do water changes). White water mold and bacterial film are common, harmless phenomena with new wood, so clean them off or leave them until shrimp and bristlenose plecos eat them.",
   "sinkTime": "Most pieces sink, but floating pieces should be soaked for 1~2 weeks or held down with a stone.",
   "tannin": "Strong",
   "aka": [
    "Mopani",
    "Mopani wood"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "red-moor": {
   "color": "Reddish brown",
   "texture": "Twisting roots",
   "waterEffect": "Slightly acidic · tannins (blackwater)",
   "phImpact": "Lowers pH slightly",
   "ghImpact": "Lowers hardness slightly",
   "bestFor": "Neon tetras · bettas · triangular layouts",
   "caution": "Tannins can turn the water slightly yellow. Boiling (10~15 minutes) helps reduce tannins, but rinse and disinfect it as well.",
   "sinkTime": "It is heavy and generally sinks within a day or two.",
   "tannin": "Medium",
   "aka": [
    "Azalea",
    "Azalea root",
    "Red Moor"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "spiderwood": {
   "color": "Pale gray-brown",
   "texture": "Roots with slender, spreading branches",
   "waterEffect": "Slightly acidic · tannins (blackwater)",
   "phImpact": "Lowers pH slightly",
   "ghImpact": "Lowers hardness slightly",
   "bestFor": "Triangular layouts · low-light plants · Anubias attachment",
   "caution": "The slender branches break easily. Soaking it rather than boiling causes less warping. White mold is a harmless early phenomenon.",
   "sinkTime": "It floats easily at first — soak it for 1~2 weeks or hold it down with a stone.",
   "tannin": "Weak",
   "aka": [
    "Redwood root",
    "Spider Root"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "branch-wood": {
   "color": "Brown · gray-brown",
   "texture": "Curved branches",
   "waterEffect": "Slightly acidic · tannins (blackwater)",
   "phImpact": "Lowers pH slightly",
   "ghImpact": "Lowers hardness slightly",
   "bestFor": "Natural valleys · Korean freshwater fish · bettas",
   "caution": "Cut off sharp branch tips so a betta's fins do not get caught. Avoid soft branches, as they do not last long.",
   "sinkTime": "Thick pieces take 1~2 weeks; thin branches sink within a few days.",
   "tannin": "Medium",
   "aka": [
    "Branch wood",
    "Branch Wood"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "malaysian": {
   "color": "Dark brown",
   "texture": "Hard, smooth driftwood",
   "waterEffect": "Slightly acidic · tannins (blackwater)",
   "phImpact": "Lowers pH",
   "ghImpact": "Lowers hardness slightly",
   "bestFor": "Blackwater · tetras · bettas · low-light plants",
   "caution": "Its tannins are strong and can turn the water brown (an advantage for a blackwater look). White mold can appear early on and is harmless.",
   "sinkTime": "Most pieces sink right away. Rinse in water for 30 minutes to release air bubbles.",
   "tannin": "Strong",
   "aka": [
    "Malaysian driftwood",
    "Malaysian Wood"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "mangrove": {
   "color": "Gray-brown",
   "texture": "Thick roots · forked branches",
   "waterEffect": "Slightly acidic · tannins (blackwater)",
   "phImpact": "Lowers pH slightly",
   "ghImpact": "Lowers hardness slightly",
   "bestFor": "Triangular layouts · bristlenose plecos · plant attachment",
   "caution": "Its many root crevices make good hiding places for fish and shrimp, but organic matter collects easily. Rinse off soil and salt thoroughly before boiling.",
   "sinkTime": "It is heavy and usually sinks right away.",
   "tannin": "Medium",
   "aka": [
    "Mangrove",
    "Mangrove Wood"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "grapewood": {
   "color": "Pale yellow-brown",
   "texture": "Twisting vines",
   "waterEffect": "Slightly acidic · tannins (blackwater)",
   "phImpact": "Lowers pH slightly",
   "ghImpact": "Lowers hardness slightly",
   "bestFor": "Vivariums · reference for Lumi (gecko) climbing — not recommended for long-term use in an aquarium",
   "caution": "⚠️ It does not last long underwater and can rot and cloud the water. Rather than an aquarium, it is recommended as decoration for a vivarium or reptile (Lumi) enclosure.",
   "sinkTime": "It tends to float at first, and softens if left soaking in water for a long time.",
   "tannin": "Weak",
   "aka": [
    "Grapevine branches",
    "Grapevine"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "cholla": {
   "color": "Pale yellow-brown",
   "texture": "Hollow cylinder with holes",
   "waterEffect": "Slightly acidic · tannins (blackwater)",
   "phImpact": "Lowers pH slightly",
   "ghImpact": "Lowers hardness slightly",
   "bestFor": "Shrimp shelters · fry hiding places",
   "caution": "Its hollow interior makes it a good shelter for shrimp and fry. After about 6~12 months it softens, so replace it. Boiling helps it sink quickly.",
   "sinkTime": "It takes 1~2 days for water to soak all the way inside, and it floats in the meantime. Hold it down with a heavy stone or boil it.",
   "tannin": "Weak",
   "aka": [
    "Cholla",
    "Cholla pipe",
    "Cactus skeleton"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "bonsai-driftwood": {
   "color": "Brown",
   "texture": "Small tree · bonsai shape",
   "waterEffect": "Slightly acidic · tannins (blackwater)",
   "phImpact": "Lowers pH slightly",
   "ghImpact": "Lowers hardness slightly",
   "bestFor": "Iwagumi · mini bonsai with plants (Anubias, moss)",
   "caution": "It is small and delicate, so handle with care. It is convenient to fix plants in place with thin thread or tape and let them attach.",
   "sinkTime": "It depends on the size, but it generally sinks within 1~3 days.",
   "tannin": "Weak",
   "aka": [
    "Mini bonsai driftwood",
    "Bonsai Wood"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "oak-wood": {
   "color": "Gray-brown",
   "texture": "Hard broadleaf grain",
   "waterEffect": "Slightly acidic · tannins (blackwater)",
   "phImpact": "Lowers pH",
   "ghImpact": "Lowers hardness slightly",
   "bestFor": "Korean freshwater fish · natural valleys · blackwater",
   "caution": "Be sure to use only completely dried wood. Peel off the bark and soil and boil it. Fresh wood with green leaves or sap is absolutely forbidden.",
   "sinkTime": "It is hard and needs a long soak to sink (1~2 weeks). Boiling helps with disinfection and speeds things up.",
   "tannin": "Strong",
   "aka": [
    "Oak driftwood",
    "Oak wood"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "zelkova-wood": {
   "color": "Gray-brown to light brown",
   "texture": "Smooth broadleaf branches",
   "waterEffect": "Slightly acidic · tannins (blackwater)",
   "phImpact": "Lowers pH slightly",
   "ghImpact": "Lowers hardness slightly",
   "bestFor": "Korean stream style · natural style · shrimp shelters",
   "caution": "Boil dried zelkova branches to disinfect them. Peel off the bark before use.",
   "sinkTime": "Soak for 1~2 weeks and it sinks.",
   "tannin": "Medium",
   "aka": [
    "Zelkova branches",
    "Zelkova"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "manzanita": {
   "color": "Reddish brown · red bark",
   "texture": "Smooth, twisting branches",
   "waterEffect": "Slightly acidic · tannins (blackwater)",
   "phImpact": "Lowers pH slightly",
   "ghImpact": "Lowers hardness slightly",
   "bestFor": "Triangular layouts · vivariums · small fish",
   "caution": "It is on the expensive side, and the bark can peel off if left in water for a long time. Using it with the bark removed keeps the water less cloudy.",
   "sinkTime": "It is hard and sinks slowly. It is good to soak it for 1~2 weeks beforehand.",
   "tannin": "Weak",
   "aka": [
    "Manzanita"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "bamboo-hollow": {
   "color": "Pale yellow · charcoal black",
   "texture": "Jointed cylinder",
   "waterEffect": "Neutral (safe)",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Shrimp shelters · decorative reference",
   "caution": "It is for reference and decoration. Bamboo can soften within a few months to a year, and if the ends of the holes are sharp, smooth them so shrimp do not get stuck.",
   "sinkTime": "Its hollow interior makes it light, and it can float for a long time. Hold it down with a heavy stone or let it become fully waterlogged.",
   "tannin": "Weak",
   "aka": [
    "Bamboo pipe",
    "Bamboo Hide"
   ],
   "captions": [
    "AI reference image"
   ]
  }
 },
 "substrates": {
  "soil-nutrient": {
   "color": "Dark brown · earthy",
   "texture": "Round soil granules",
   "waterEffect": "Slightly acidic · hardness↓",
   "phImpact": "Keeps pH at 6.0~6.8",
   "ghImpact": "Lowers hardness",
   "bestFor": "Low-light plants · high-light carpets · shrimp",
   "caution": "Ammonia can be released for the first 2~4 weeks, so cycle the tank and do plenty of water changes. If the water clouds, fill the tank and wait until it settles. It is good for plant root development, but hardness drops, so watch shrimp molting.",
   "grain": "2~4mm",
   "planted": "Ideal for plants",
   "corySafe": "Use caution",
   "washTip": "❌ Never wash it — just pour in water and let it settle (washing breaks down the nutrients and granules).",
   "depthTip": "Front 3cm · back 5~6cm",
   "aka": [
    "Amazon-type aqua soil",
    "Nutrient aqua soil",
    "Aqua Soil"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "soil-general": {
   "color": "Brown · earthy",
   "texture": "Small soil granules",
   "waterEffect": "Slightly acidic · hardness↓",
   "phImpact": "Lowers pH slightly",
   "ghImpact": "Lowers hardness slightly",
   "bestFor": "Beginner planted tanks · midground plants",
   "caution": "It has fewer nutrients than the nutrient type, so using liquid fertilizer alongside it is good. Initial cloudiness clears once it settles.",
   "grain": "2~5mm",
   "planted": "Ideal for plants",
   "corySafe": "Use caution",
   "washTip": "❌ Do not wash it — the granules and nutrients will wash away.",
   "depthTip": "Front 3cm · back 5cm",
   "aka": [
    "Platinum-type aqua soil",
    "Standard aqua soil"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "black-sand": {
   "color": "Blackish gray",
   "texture": "Fine sand",
   "waterEffect": "Neutral",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Shrimp · guppies · low-light plants · high-contrast layouts",
   "caution": "It is the most widely used basic sand. If laid too thick, gas can get trapped, so keep it at 4cm or less and stir it lightly from time to time.",
   "grain": "0.5~2mm",
   "planted": "Plants possible",
   "corySafe": "Safe for corys and bottom dwellers",
   "washTip": "✅ Wash it 3~5 times under running water to remove dust.",
   "depthTip": "2~4cm",
   "aka": [
    "Black sand",
    "Black sand (fine/medium)"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "red-sand": {
   "color": "Reddish brown",
   "texture": "Fine sand",
   "waterEffect": "Neutral",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Natural style · Korean stream style · shrimp",
   "caution": "The reddish-brown pigment can cloud the water slightly, so rinsing it several times helps.",
   "grain": "1~2mm",
   "planted": "Plants possible",
   "corySafe": "Safe for corys and bottom dwellers",
   "washTip": "✅ Rinse several times.",
   "depthTip": "2~4cm",
   "aka": [
    "Red sand",
    "River sand",
    "Red Sand"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "white-sand": {
   "color": "White to cream",
   "texture": "Very fine sand",
   "waterEffect": "Neutral",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "White layouts · corys · bristlenose plecos",
   "caution": "Being white and fine, dirt shows easily. Lay it thinly and stir it lightly once a week so gas does not get trapped.",
   "grain": "0.5~1.5mm",
   "planted": "Plants possible",
   "corySafe": "Safe for corys and bottom dwellers",
   "washTip": "✅ Rinse several times.",
   "depthTip": "1.5~3cm",
   "aka": [
    "White sand",
    "White sand"
   ],
   "captions": [
    ""
   ]
  },
  "silica-sand": {
   "color": "Pale beige",
   "texture": "Even sand",
   "waterEffect": "Neutral",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Low-cost beginner setups · corys · natural style",
   "caution": "It is inexpensive and safe, but contains no nutrients. If you grow plants, supplement with root fertilizer tabs.",
   "grain": "1~2mm",
   "planted": "Plants possible",
   "corySafe": "Safe for corys and bottom dwellers",
   "washTip": "✅ Wash the dust out thoroughly.",
   "depthTip": "2~4cm",
   "aka": [
    "Silica sand",
    "Silica sand"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "river-gravel": {
   "color": "Mixed gray, brown, and white",
   "texture": "Coarse gravel",
   "waterEffect": "Neutral",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Korean freshwater fish · beginners · low-light plants",
   "caution": "The coarse grains make plant roots easy to pull out. Bottom dwellers such as corys and loaches can damage their barbels.",
   "grain": "5~10mm",
   "planted": "Plants possible",
   "corySafe": "Use caution",
   "washTip": "✅ Rinse several times.",
   "depthTip": "3~5cm",
   "aka": [
    "Coarse sand",
    "River gravel"
   ],
   "captions": [
    ""
   ]
  },
  "coral-sand": {
   "color": "White · cream",
   "texture": "Coarse sand",
   "waterEffect": "Alkaline · hardness↑",
   "phImpact": "pH 8.0~8.4",
   "ghImpact": "Raises hardness a lot",
   "bestFor": "Saltwater tanks · Tanganyika cichlids",
   "caution": "⚠️ Absolutely not recommended for freshwater planted tanks, shrimp, or low-light plants. It is only for saltwater and Tanganyika setups.",
   "grain": "1~3mm",
   "planted": "Not recommended for plants",
   "corySafe": "Use caution",
   "washTip": "✅ Rinse several times to remove salt and dust.",
   "depthTip": "2~4cm",
   "aka": [
    "Coral Sand",
    "Coral sand (saltwater)"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "aragonite": {
   "color": "Cream · white",
   "texture": "Round, coarse granules",
   "waterEffect": "Alkaline · hardness↑",
   "phImpact": "pH 8.1~8.4",
   "ghImpact": "Raises hardness",
   "bestFor": "Saltwater tanks · Tanganyika · maintaining hardness",
   "caution": "It acts as an alkaline buffer. It is unsuitable for freshwater planted and shrimp tanks.",
   "grain": "3~5mm",
   "planted": "Not recommended for plants",
   "corySafe": "Use caution",
   "washTip": "✅ Rinse lightly.",
   "depthTip": "3~5cm",
   "aka": [
    "Aragonite",
    "Bead sand",
    "Bead Sand"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "planted-sand": {
   "color": "Brown · earthy",
   "texture": "Fine sand",
   "waterEffect": "Neutral",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Planted tanks · corys · shrimp",
   "caution": "The fine grains do not release air bubbles easily, so pour water in slowly. It contains no nutrients, so root fertilizer may be needed.",
   "grain": "0.5~1mm",
   "planted": "Ideal for plants",
   "corySafe": "Safe for corys and bottom dwellers",
   "washTip": "✅ Rinse lightly 2~3 times.",
   "depthTip": "Front 2cm · back 4cm",
   "aka": [
    "Planted Sand"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "akadama": {
   "color": "Reddish brown",
   "texture": "Round clay granules",
   "waterEffect": "Slightly acidic · hardness↓",
   "phImpact": "Lowers pH slightly",
   "ghImpact": "Lowers hardness",
   "bestFor": "Planted tanks · beginners · bonsai",
   "caution": "After 1~2 years the granules break down and turn to mush. Hardness drops, so watch shrimp molting.",
   "grain": "2~5mm",
   "planted": "Ideal for plants",
   "corySafe": "Use caution",
   "washTip": "✅ Rinse only briefly and remove the powder (washing for a long time breaks the granules).",
   "depthTip": "3~5cm",
   "aka": [
    "Akadama"
   ],
   "captions": [
    ""
   ]
  },
  "cosmetic-sand": {
   "color": "Pale beige · pinkish",
   "texture": "Very fine sand",
   "waterEffect": "Neutral",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Beach style · shrimp · white layouts",
   "caution": "The fine powder can cloud the water for a long time. If laid too thick, gas gets trapped.",
   "grain": "0.2~0.5mm",
   "planted": "Plants possible",
   "corySafe": "Safe for corys and bottom dwellers",
   "washTip": "✅ It is very fine, so rinse several times.",
   "depthTip": "1~2.5cm",
   "aka": [
    "Nature sand",
    "Cosmetic sand"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "garnet-sand": {
   "color": "Golden brown",
   "texture": "Fine sand",
   "waterEffect": "Neutral",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Warm tones · shrimp · guppies",
   "caution": "It is a heavy mineral sand and sinks well. It has no nutrients for plants, so fertilizer supplementation is needed.",
   "grain": "0.5~1mm",
   "planted": "Plants possible",
   "corySafe": "Safe for corys and bottom dwellers",
   "washTip": "✅ Rinse several times.",
   "depthTip": "2~4cm",
   "aka": [
    "Golden sand",
    "Garnet sand",
    "Garnet Sand"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "pea-gravel": {
   "color": "Mixed gray and beige",
   "texture": "Round gravel",
   "waterEffect": "Neutral",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Beginners · natural style · vivariums",
   "caution": "The large grains easily trap organic matter between them. Small plants get uprooted.",
   "grain": "8~15mm",
   "planted": "Plants possible",
   "corySafe": "Use caution",
   "washTip": "✅ Rinse several times.",
   "depthTip": "3~5cm",
   "aka": [
    "Pea Gravel"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "power-sand": {
   "color": "Gray-brown mixed with black granules",
   "texture": "Coarse, porous base layer",
   "waterEffect": "Neutral",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Long-term planted tanks · root development · mineral supply",
   "caution": "It is not a standalone substrate but a base layer under aqua soil. It contains pumice that floats, so it must be covered with aqua soil to stay down.",
   "grain": "10~20mm",
   "planted": "Ideal for plants",
   "corySafe": "Use caution",
   "washTip": "❌ Do not wash it — lay it as-is in the base layer under the aqua soil.",
   "depthTip": "1~2cm (under aqua soil)",
   "aka": [
    "Power sand",
    "Base layer material"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "geo-gravel": {
   "color": "Gray",
   "texture": "Coarse gravel",
   "waterEffect": "Neutral",
   "phImpact": "Almost none",
   "ghImpact": "Almost none",
   "bestFor": "Under-gravel filtration setups · beginners",
   "caution": "It is gravel used together with an under-gravel filter plate. In a planted tank, roots can suffer from lack of oxygen, so take care.",
   "grain": "5~10mm",
   "planted": "Plants possible",
   "corySafe": "Use caution",
   "washTip": "✅ Rinse lightly.",
   "depthTip": "2~3cm (above the filter plate)",
   "aka": [
    "Geolite",
    "Under-gravel filter media"
   ],
   "captions": [
    "AI reference image"
   ]
  },
  "bare-tank": {
   "color": "The glass bottom as-is",
   "texture": "No substrate",
   "waterEffect": "Neutral",
   "phImpact": "None",
   "ghImpact": "None",
   "bestFor": "Quarantine tanks · fry tanks · beginners · tanks where cleaning matters",
   "caution": "With no substrate, plants are only possible in pots or attached to driftwood. Waste is easy to see, so vacuum-clean frequently.",
   "grain": "—",
   "planted": "Not recommended for plants",
   "corySafe": "Safe for corys and bottom dwellers",
   "washTip": "No washing needed — with a bare bottom, water changes and cleaning are the easiest.",
   "depthTip": "0cm",
   "aka": [
    "Bare bottom",
    "Bare tank",
    "Bare Tank"
   ],
   "captions": [
    "AI reference image"
   ]
  }
 },
 "diseases": {
  "ich": {
   "aka": [
    "Ich",
    "White Spot",
    "white spot disease"
   ],
   "symptoms": "White spots about 1mm across, like grains of salt, appear on the body and fins. Early on the fish scratches and rubs against the bottom; later it loses its appetite, becomes lethargic, and clamps its fins.",
   "cause": "Infestation by the ciliate Ichthyophthirius multifiliis. It breaks out when immunity drops because of new fish, sudden temperature changes, poor water quality, or stress.",
   "contagious": "Highly contagious. Isolate the fish as soon as you spot it, and keep tools and nets used in the affected tank separate for that tank only.",
   "steps": [
    "① Isolate: Move any fish showing white spots straight to a quarantine tank (or a separate tank). Take extra care with tanks holding fry, shrimp, or snails.",
    "② Treat the main tank too: Ich may already be spread through the whole main tank, not just the fish showing spots. Do not stop at isolation — watch every fish in the main tank daily, and if spots spread, consider treating the whole main tank. If the main tank holds shrimp, snails, or plants, check the treatment label for invertebrate warnings first.",
    "③ Temperature: Raise the temperature gradually into the 28–30°C range (by no more than 1–2°C per hour) to speed up the parasite's life cycle. At the same time, check the upper limit suitable for your tropical fish (usually 28–30°C) and watch for low oxygen; shrimp and cold-water species are sensitive to heat.",
    "④ Ich treatment: Follow the product label exactly for dose and dosing interval. In general, remove activated carbon and adsorptive filter media before dosing. These products can be fatal to shrimp, snails, plants, and other invertebrates, so always treat in quarantine.",
    "⑤ Water changes: In the quarantine tank, do a 30–50% partial water change and clean every 1–2 days, and after treatment use activated carbon to remove residual medication.",
    "⑥ Judging recovery: Keep observing for about 1 week after all the white spots have disappeared, and fish in other tanks should show no symptoms for 2–3 weeks before you consider them safe."
   ],
   "prevention": "Quarantine new fish for 2 weeks before adding them, avoid sudden temperature changes, avoid overcrowding and overfeeding, and manage water quality with weekly water changes."
  },
  "velvet": {
   "aka": [
    "Velvet",
    "Oodinium",
    "gold dust disease"
   ],
   "symptoms": "A very fine golden to grey dust, as if sprinkled with pepper, coats the body and fins. The fish scratches, clamps its fins, breathes faster, and its body surface looks dull.",
   "cause": "Infestation by dinoflagellates (Amyloodinium/Piscinoodinium group). The parasites are smaller than ich and spread faster.",
   "contagious": "Highly contagious. Isolate immediately and keep equipment separate.",
   "steps": [
    "① After isolating, raise the temperature gradually (to 28–30°C where possible) to slow the disease down.",
    "② Dose a commercial velvet treatment (copper-based or a dedicated product) exactly as the label directs. Copper-based products are fatal to shrimp, snails, and plants, so use them only in the quarantine tank.",
    "③ If the filter contains activated carbon it will absorb the medication, so remove it during dosing and put it back after treatment.",
    "④ Change water and clean the bottom of the quarantine tank often. Shining a light on the body surface in dim lighting makes the symptoms easier to see."
   ],
   "prevention": "Quarantine new fish, keep water quality and temperature stable, reduce stocking density, and minimise stress."
  },
  "finrot": {
   "aka": [
    "Fin rot",
    "tail rot",
    "frayed fins",
    "split tail"
   ],
   "symptoms": "The edges of the tail and fins turn white, fray, and split, and in severe cases only the fin rays remain. The edges may also blacken and die back.",
   "cause": "Usually a bacterial infection (such as Aeromonas). It develops when immunity drops due to polluted water, overcrowding, sudden temperature changes, wounds, or bullying.",
   "contagious": "It is infectious, but healthy fish rarely catch it. Isolate the sick fish.",
   "steps": [
    "① Isolate: Move the sick fish to a quiet quarantine tank, and change at least 30% of the water and clean the bottom of the original tank.",
    "② Clean water: Change the quarantine tank water frequently to keep it clean. A salt bath (non-iodised sea salt, at label or standard concentration, for 5–10 minutes or long-term at low concentration) is a supportive therapy. Shrimp, snails, and plants are sensitive to salt.",
    "③ Antibacterial treatment: Use a broad-spectrum antibacterial or a commercial fin rot treatment as the label directs. Remove activated carbon before use.",
    "④ Feeding: Provide small amounts of high-protein food to support recovery. If physical irritation (bullying by other fish) is the cause, separate the fish."
   ],
   "prevention": "Weekly water changes, no overcrowding or overfeeding, remove sharp decorations and plants, and quarantine new fish."
  },
  "fungus": {
   "aka": [
    "Fungus",
    "water mould",
    "cotton wool disease"
   ],
   "symptoms": "White, cotton-wool-like fungal growth appears on the body, mouth, or fins. It tends to grow on wounds or dead tissue.",
   "cause": "Infection by water moulds (such as Saprolegnia). It occurs when there are wounds, a drop in temperature, polluted water, or dead food in the tank.",
   "contagious": "Spores spread through the water, so isolate the fish and clear organic waste from the original tank.",
   "steps": [
    "① Isolate: Move the fish with fungus to quarantine and clean up leftover food and waste in the original tank.",
    "② Maintain temperature: Keep the temperature stable in the suitable range and do frequent 30% water changes.",
    "③ Treatment: Use methylene blue, a salt bath, or a commercial fungal treatment as the label directs. Methylene blue can harm shrimp, snails, and plants, so use it only in the quarantine tank.",
    "④ Remove the cause of wounds: Deal with the underlying trigger as well, such as bite wounds, scratching, or a drop in temperature."
   ],
   "prevention": "Reduce organic waste with water changes and cleaning, avoid temperature drops and sudden changes, and isolate wounded fish early."
  },
  "columnaris": {
   "aka": [
    "Columnaris",
    "mouth fungus",
    "mouth disease"
   ],
   "symptoms": "White fuzz or grey-white patches appear around the mouth, on the gills, and on the body, and the mouth becomes sore or erodes away. It spreads quickly and often kills fish.",
   "cause": "Infection by the bacterium Flavobacterium columnare. It spreads rapidly when the temperature is high and water quality is poor.",
   "contagious": "Highly contagious. Isolate immediately and watch the fish remaining in the original tank.",
   "steps": [
    "① Isolate immediately and change the quarantine tank water daily.",
    "② Lowering the temperature gradually into the 20–24°C range, where possible, can slow its progress. Avoid sudden changes.",
    "③ Dose a commercial broad-spectrum antibacterial or a dedicated columnaris treatment as the label directs, and remove activated carbon.",
    "④ Take care not to transfer it on tools when feeding other fish. Keep observing for about 2 weeks even after recovery."
   ],
   "prevention": "Manage temperature, keep the water clean, prevent wounds and overcrowding, and quarantine new fish."
  },
  "wasting": {
   "aka": [
    "Wasting",
    "skinny disease",
    "weight loss",
    "puffer wasting disease"
   ],
   "symptoms": "The fish gradually loses flesh so its back looks sunken, lacks energy, and sinks to the bottom. It reacts weakly to food or refuses it. It is often seen in puffers, halfbeaks, discus, and similar fish.",
   "cause": "There is no single cause; it can be a combination of internal parasites (gut protozoa or flukes), bacterial enteritis, insufficient or unbalanced food, and water quality or stress.",
   "contagious": "It depends on the cause. If parasites or bacteria are involved, isolating the fish is safest.",
   "steps": [
    "① Isolate and observe in quiet, warm water at a suitable temperature.",
    "② Check water quality: Test ammonia and nitrite levels and do a 30% water change to clean the water.",
    "③ Feeding: Give small, frequent meals of easily digested, high-protein food (frozen bloodworms, brine shrimp). Note that puffers kept off food for too long lose condition in their teeth and overall strength.",
    "④ If internal parasites are suspected, use a dewormer (such as a praziquantel-based product) exactly as the label directs. Dewormers require care with plants and invertebrates and must be used in the quarantine tank.",
    "⑤ If treatment is difficult and the cause cannot be identified, consult a veterinarian who treats fish."
   ],
   "prevention": "Fresh food in appropriate amounts, quarantine and deworm new fish, manage water quality, and avoid overcrowding."
  },
  "dropsy": {
   "aka": [
    "Dropsy",
    "pinecone scales",
    "ascites"
   ],
   "symptoms": "The belly swells and the scales stick out like a pinecone. The eyes may bulge or the whole body may swell up.",
   "cause": "A severe syndrome in which fluid accumulates due to bacterial infection. Poor water quality, stress, and declining kidney function are among the background factors.",
   "contagious": "If the cause is infectious, the fish should be isolated. It progresses quickly and is a severe condition that is hard to cure.",
   "steps": [
    "① Isolate immediately to prevent possible spread and bullying by other fish.",
    "② Keep the water clean: Do frequent 30% water changes in the quarantine tank and keep the temperature suitable.",
    "③ Supportive therapy: A low-concentration salt bath (non-iodised salt) may help reduce osmotic strain. Do not use it with shrimp, snails, or plants.",
    "④ Antibacterial treatment: Use a commercial antibacterial as the label directs. However, dropsy has a low recovery rate, so prevention matters most.",
    "⑤ If recovery looks unlikely, keep the fish isolated, manage feeding and water, and care for it in a way that minimises suffering."
   ],
   "prevention": "Weekly water changes, no overfeeding, maintain water quality, quarantine new fish, and avoid sudden temperature changes."
  },
  "bloat": {
   "aka": [
    "Bloat",
    "abdominal swelling",
    "swollen belly",
    "overfeeding"
   ],
   "symptoms": "Often only the belly is swollen while the scales look normal. Causes vary, including constipation, overfeeding, being egg-bound (full of eggs), internal parasites, and enteritis.",
   "cause": "Overfeeding and constipation, slowed digestion when the temperature drops, indigestion, a female carrying eggs (egg-bound), gut parasites, bacteria, and so on.",
   "contagious": "Mostly non-contagious, but the cause needs to be identified. If overfeeding is the cause, reduce feeding for the other fish in the same tank too.",
   "steps": [
    "① Start by fasting the fish. Stop feeding for 1–2 days and keep the temperature suitable.",
    "② Watch whether it passes waste and how it moves. Constipation or egg-binding may improve after a few days in clean water.",
    "③ However, if it lacks energy and sinks to the bottom, or other symptoms appear (white faeces, scales sticking out like a pinecone, weight loss), suspect internal parasites, dropsy, or wasting disease and isolate it.",
    "④ If the cause remains unknown for a long time, consult a veterinarian."
   ],
   "prevention": "Feed small amounts 1–2 times a day, remove leftover food promptly, maintain temperature, and avoid overcrowding."
  },
  "flukes": {
   "aka": [
    "Gill flukes",
    "flukes",
    "external parasites",
    "scratching"
   ],
   "symptoms": "The gills flare frequently and breathing is fast, and the fish rubs and scratches its body against the bottom and decorations. Excess mucus may make the body look cloudy.",
   "cause": "External parasites such as gill flukes (monogeneans). Newly introduced fish, transplanting between tanks, and poor water quality are common triggers.",
   "contagious": "Highly contagious. Isolation and separate equipment are needed.",
   "steps": [
    "① After isolating, keep the temperature and water quality in the quarantine tank stable.",
    "② Use a salt bath (non-iodised salt) and a commercial external parasite treatment (such as a formalin-based product) as the label directs. Formalin is strongly irritating, so take care with plants, invertebrates, and weak fish.",
    "③ Praziquantel-based dewormers are also used for gill flukes (check the product label).",
    "④ Reduce organic waste with water changes and cleaning, and quarantine new fish for 2 weeks before adding them."
   ],
   "prevention": "Quarantine new fish for 2 weeks, keep water quality and temperature stable, keep equipment separate, and minimise stress."
  },
  "whitepoop": {
   "aka": [
    "White faeces",
    "white poop",
    "internal parasites",
    "enteritis"
   ],
   "symptoms": "The fish trails long, stringy, sticky white faeces, its belly looks sunken, and its appetite drops. It may also lose weight.",
   "cause": "Internal parasites such as gut protozoa, flukes, or roundworms, or bacterial enteritis. New fish, contaminated food, and overcrowding can be the cause.",
   "contagious": "Parasitic cases can spread, so isolation and separate equipment are needed.",
   "steps": [
    "① Isolate and observe in warm, clean water. Do not starve the fish; give small amounts of easily digested food.",
    "② If internal parasites are suspected, dose a dewormer (such as a praziquantel-based product) exactly as the label directs. Remove activated carbon before dosing.",
    "③ If enteritis is suspected, use a commercial antibacterial as the label directs. Keep the water clean and avoid overfeeding and contaminated food.",
    "④ Watch the faeces of the other fish in the same tank too, and handle new fish and frozen food hygienically."
   ],
   "prevention": "Quarantine and deworm new fish, keep frozen food hygienic, avoid overfeeding, and manage water quality."
  },
  "popeye": {
   "aka": [
    "Pop-eye",
    "swollen eye",
    "bulging eye"
   ],
   "symptoms": "One or both eyes swell and protrude. The eye may become cloudy, or the body may swell as well.",
   "cause": "Bacterial infection, poor water quality (rising ammonia or nitrate), injury, nutritional deficiency, and similar factors.",
   "contagious": "If the cause is infectious, isolate the fish and check the water quality of the original tank.",
   "steps": [
    "① Isolate, check water quality, and do a 30% water change to clean the water.",
    "② If the eye is injured, wait for the wound to heal; a low-concentration salt bath can be used as supportive therapy.",
    "③ Dose an antibacterial as the label directs and remove activated carbon.",
    "④ Address the underlying cause (water quality, bullying, overcrowding) as well."
   ],
   "prevention": "Water changes and water quality management, avoid overcrowding, and feed a balanced diet."
  },
  "ammonia": {
   "aka": [
    "Ammonia",
    "nitrite",
    "water shock",
    "water change shock"
   ],
   "symptoms": "The fish flares its gills wide and breathes at the surface, its body reddens, or mucus increases. It swims frantically or sinks to the bottom. It can also appear right after a water change with new water.",
   "cause": "Ammonia and nitrite build-up (a new tank, overcrowding, overfeeding, or biological filtration destroyed when cleaning the filter), or shock from changing a large amount of water at once with different temperature, pH, or hardness.",
   "contagious": "Not contagious, but every fish in the same tank is at risk at the same time.",
   "steps": [
    "① As an urgent measure, do a 30–50% partial water change with dechlorinated water matched to the tank temperature to dilute ammonia and nitrite. Do not change 100% at once, as that would worsen the water shock.",
    "② Run aeration (oxygen) strongly and minimise temperature change.",
    "③ Do not wash filter media in tap water; rinse gently in water taken from the tank. If it is a new tank, cycle it again and use a bacterial supplement.",
    "④ Reduce feeding until ammonia and nitrite levels stabilise, and change water at 1-day intervals. Use a water conditioner (dechlorinator/neutraliser) as well."
   ],
   "prevention": "Cycle a new tank before adding fish, change 20–30% of the water weekly, avoid overcrowding and overfeeding, do not wash filter media in tap water, and match temperature and water quality when changing water."
  },
  "injury": {
   "aka": [
    "Torn fins",
    "wound",
    "scale loss",
    "burn",
    "bite"
   ],
   "symptoms": "Fins are torn or shortened, scales are missing, or white wounds and red marks are visible on the body. Fish can also be burned by touching the heater.",
   "cause": "Bullying and biting by tank mates, scraping on sharp decorations or rocks, contact with the heater, or injury during netting or isolation.",
   "contagious": "The wound itself is not contagious, but bacteria or fungus can infect the wound.",
   "steps": [
    "① Isolate: Move the injured fish to a quiet quarantine tank and remove the cause (the bullying fish, sharp decorations, the heater).",
    "② Keep the water clean and the temperature suitable, and do frequent 30% water changes so the wound does not become infected.",
    "③ Use a low-concentration salt bath or methylene blue as supportive therapy (take care with shrimp, snails, and plants).",
    "④ If the wound spreads white or fungus grows, use an antibacterial or fungal treatment as the label directs."
   ],
   "prevention": "Separate tank mates that bully frequently, remove sharp decorations, position the heater so fish cannot touch it, and use soft tools when isolating fish."
  },
  "marineich": {
   "aka": [
    "Marine ich",
    "saltwater ich",
    "Brooklynella",
    "marine white spot"
   ],
   "symptoms": "White spots appear on the body and fins (marine ich), or the body surface is covered in white mucus and breathing speeds up (Brooklynella). Common in marine species.",
   "cause": "The marine parasites Cryptocaryon irritans (marine ich) and Brooklynella hostilis. New fish, stress, and temperature fluctuations are the causes.",
   "contagious": "Highly contagious. In a marine tank, quarantining new fish (4–6 weeks of observation) is especially important.",
   "steps": [
    "① Isolate: Move infected fish to a copper treatment/quarantine tank, and do not use copper medication in the original tank if it contains corals or invertebrates.",
    "② Marine copper medication: Match the copper concentration as the label directs and verify it with a copper test. It is fatal to shrimp, snails, corals, and other invertebrates.",
    "③ A freshwater dip (such as a formalin-based treatment) can be used as supportive therapy following the product instructions.",
    "④ Observe in the quarantine tank for 4–6 weeks and return only recovered fish to the main tank."
   ],
   "prevention": "Quarantine new marine fish for 4–6 weeks, keep specific gravity and temperature stable, minimise stress, and keep tank equipment separate."
  },
  "holehead": {
   "aka": [
    "Hole-in-the-head",
    "Hexamita",
    "head holes"
   ],
   "symptoms": "Small holes form on the head and along the lateral line, and white, mucus-like faeces are passed. Appetite decreases and the fish may lose weight.",
   "cause": "Infestation by the protozoan Hexamita, with poor water quality, nutritional imbalance, and stress as background factors. Common in discus and cichlids.",
   "contagious": "If the cause is parasitic, isolate the fish and improve water quality.",
   "steps": [
    "① Improve water quality: Do a 30% water change and clean to keep the water clean, and maintain a suitable temperature.",
    "② Nutrition: Supplement with vitamins and high-protein food, and avoid overfeeding.",
    "③ Use a dewormer (such as a metronidazole-based product, following veterinary or product instructions) or a commercial hole-in-the-head treatment as the label directs.",
    "④ If recovery is slow, consult a veterinarian who treats fish."
   ],
   "prevention": "Weekly water changes, balanced feeding, reduce stress and overcrowding, and quarantine new fish."
  },
  "hypoxia": {
   "aka": [
    "Low oxygen",
    "suffocation",
    "surface breathing",
    "gasping"
   ],
   "symptoms": "Fish poke their mouths out at the surface and gulp air. Breathing speeds up, and they lose energy and sink to the bottom.",
   "cause": "Oxygen shortage in the tank. High temperature, overcrowding, overfeeding, filter stoppage, sudden medication dosing, and a lack of plants can all cause it.",
   "contagious": "Not contagious, but every fish in the same tank is at risk.",
   "steps": [
    "① Immediately run aeration (oxygen) at maximum, and if the temperature is high, lower it slightly (gradually).",
    "② Check the filter and air intake for blockages, and skim off any surface film to increase surface agitation.",
    "③ Reduce feeding and do a 30% partial water change to freshen the water.",
    "④ If isolation or toxicity (ammonia) is the cause, carry out the relevant treatment as well."
   ],
   "prevention": "Run aeration at all times, avoid overcrowding and overfeeding, manage high temperature and surface film, and prepare for power outages."
  },
  "swimbladder": {
   "aka": [
    "Swim bladder disorder",
    "buoyancy problem",
    "swimming problem",
    "flipping over"
   ],
   "symptoms": "The fish cannot float and sinks to the bottom, or conversely floats at the surface and struggles to swim down. It swims on its side or upside down, and may tilt with its tail pointing down.",
   "cause": "Constipation or overfeeding makes the gut swell and press on the swim bladder, or it can be caused by sudden temperature changes, poor water quality, bacterial or internal parasite infection, or abnormal swim bladder development in young fish. It is especially common in round, streamlined fancy goldfish such as pearlscales, orandas, ranchus, and ryukins.",
   "contagious": "It is not a contagious disease. However, if infection (bacteria or parasites) is the cause, watch the other fish and isolate the affected one for treatment.",
   "steps": [
    "First isolate the fish, fast it for 24–48 hours, and raise the temperature by 1–2°C to empty the gut (the basic measure for constipation-related buoyancy problems).",
    "If the belly is swollen and the vent looks red, give a salt bath (0.3% sea salt) 2–3 times a day, and switch food to fibrous items such as blanched peas or plants.",
    "If bacterial infection is suspected use an antibacterial, and if parasites are suspected use a dewormer, at the label dose, and remove residual medication with activated carbon.",
    "If it does not improve after 2–3 days, or wounds or white spots appear on the body, suspect a pathogenic cause and treat for other diseases as well. If the swim bladder itself is damaged, a full cure is difficult."
   ],
   "prevention": "Do not overfeed (only as much as is eaten within 2 minutes), soak sinking food before feeding, keep the temperature difference within 1°C during water changes, and avoid sudden temperature or water quality changes. Round-bodied varieties in particular should be fed small amounts often."
  },
  "gillrot": {
   "aka": [
    "Gill fungus",
    "gill rot",
    "Branchiomycosis"
   ],
   "symptoms": "The gills look pale or swollen and red, and the fish gasps near the surface with its gill covers flared wide. It stops eating and separates from the group.",
   "cause": "When the temperature rises suddenly (spring to early summer) and water quality worsens or organic waste builds up, fungus and bacteria spread on the gills. Low oxygen, overcrowding, and introducing wild-caught fish are also causes.",
   "contagious": "Spores spread through the water, so isolate immediately and use separate equipment for the quarantine tank.",
   "steps": [
    "① Isolate: Move fish with flared gills to quarantine right away and clean organic waste and leftover food from the original tank.",
    "② Oxygen and temperature: Aerate strongly and lower the temperature by 2–3°C to stabilise it (never cool suddenly).",
    "③ Medicated bath/treatment: Use a salt bath (0.3–0.5% short-term) or methylene blue or a commercial gill disease treatment as the label directs.",
    "④ Prevent recurrence: Strengthen water changes and filtration and reduce overcrowding. If the gills are badly damaged, recovery is difficult."
   ],
   "prevention": "During periods of rising temperature, increase water changes and oxygen supply and do not let organic waste build up. Quarantine and observe new fish before adding them to the tank."
  },
  "costia": {
   "aka": [
    "Costia",
    "Trichodina",
    "ciliates",
    "external parasites (ciliates)"
   ],
   "symptoms": "Grey-white mucus coats the body and fins, making the fish look cloudy, and it rubs its body against the bottom and rocks as if scratching. It clamps its fins and eats less.",
   "cause": "Ciliates such as Costia and Trichodina attach to the body surface and gills. It occurs readily in wild-caught fish and with poor water quality, sudden temperature changes, or overcrowding.",
   "contagious": "It spreads quickly through water and contact, so isolate the fish and keep quarantine equipment separate.",
   "steps": [
    "① Isolate: Immediately isolate any fish with a cloudy body surface or that is scratching.",
    "② Water quality and temperature: Do a partial water change and stabilise the temperature (no sudden changes).",
    "③ Medicated bath: Use a salt bath (0.3–0.5% short-term) or a formalin-based or commercial external parasite treatment as the label directs.",
    "④ Monitor progress: If mucus remains after 3–5 days, check the underlying causes (water quality, overcrowding) as well."
   ],
   "prevention": "Quarantine and observe new fish for 2–4 weeks and maintain water quality with water changes and filtration. Do not add wild-caught fish directly to the tank."
  },
  "anchorworm": {
   "aka": [
    "Anchor worm",
    "Lernaea",
    "copepod parasite"
   ],
   "symptoms": "A thread-like parasite about 1cm long is embedded at the base of the body or fins, and the spot is red and swollen. The fish becomes weak and scratches.",
   "cause": "A female anchor worm (Lernaea) burrows into the body and parasitises the fish. It is brought in with fish from the wild, ponds, or plants, and with new fish.",
   "contagious": "The parasite lays eggs and spreads, so isolate the fish and clean plants and the substrate.",
   "steps": [
    "① Isolate: Immediately isolate any fish with a visible parasite.",
    "② Removal: Pull the parasite out with tweezers, taking care that the head embedded in the body is not left behind, and disinfect the wound (methylene blue).",
    "③ Medicated bath/treatment: Use a praziquantel-based dewormer or a commercial external parasite treatment as the label directs.",
    "④ Wound care: Keep the water clean until the wound heals to prevent secondary bacterial infection."
   ],
   "prevention": "Quarantine and disinfect new fish and plants before introducing them, and do not add pond or wild-caught fish directly to the tank."
  }
 },
 "meds": {
  "ick": {
   "active": "The listed ingredients vary by product (malachite green/methylene blue based, copper based, etc.). Always check the active ingredients on the label.",
   "usage": "Follow the product label exactly for dose and dosing interval. Before dosing, remove activated carbon and chemical filter media (adsorbents), and reducing lighting during dosing can slow breakdown of the medication. During treatment, raise the temperature gradually (to around 28°C, checking the suitable range for your species) to speed up the parasite life cycle, and in the quarantine tank do partial water changes and clean every 1–2 days. Keep observing for 1 week after the white spots disappear, and afterwards use activated carbon to remove residual medication.",
   "caution": "It can be fatal to shrimp, snails, invertebrates, and plants, so use it only in a quarantine tank. Be extra careful with the dose for fry and weak fish. Sharing equipment with other tanks can transfer the medication.",
   "aka": [
    "Ick",
    "ich medication",
    "white spot treatment"
   ]
  },
  "methylene": {
   "active": "Methylene blue",
   "usage": "Dose a commercial plant/aquarium product into the quarantine tank at the label concentration. The water turns blue, and because it can also affect beneficial bacteria (biological filtration), it is generally used briefly and only in a quarantine tank. It is used to disinfect wounds and fungal areas and to prevent fungus on eggs and fry.",
   "caution": "Harmful to plants, invertebrates, shrimp, and snails. Activated carbon absorbs it and reduces its effect, so remove carbon during use. It can stain hands and clothing blue, so wear gloves.",
   "aka": [
    "Methylene blue",
    "blue medication"
   ]
  },
  "malachite": {
   "active": "Malachite green oxalate",
   "usage": "One of the main ingredients in ich and velvet treatments. Follow the product label (concentration and dosing period) and use it in a quarantine tank. Turn off the lights and remove activated carbon.",
   "caution": "It is carcinogenic and toxic, so wear gloves to avoid direct contact or ingestion, and keep it out of reach of children. It is fatal to shrimp, snails, plants, and invertebrates. Do not use it arbitrarily for medicinal purposes.",
   "aka": [
    "Malachite",
    "malachite green"
   ]
  },
  "formalin": {
   "active": "Aqueous formaldehyde solution (check the concentration for each product)",
   "usage": "An ingredient in commercial external parasite treatments; follow the label concentration and duration exactly. Give a medicated bath in a quarantine tank or dose short-term, then change to clean water. Provide plenty of oxygen.",
   "caution": "Strongly irritating and toxic. It is harmful to people, so ensure ventilation and wear gloves, and do not use it where children or pregnant people are present. It is harmful to shrimp, snails, plants, and weak fish. Overdosing is fatal.",
   "aka": [
    "Formalin",
    "formaldehyde"
   ]
  },
  "salt": {
   "active": "Non-iodised sea salt (salt with no added iodine). Avoid table salt if it contains iodine or additives.",
   "usage": "① Medicated bath: Dissolve salt in a separate container of water at the same temperature as the tank, at the product or standard guideline concentration, dip the fish briefly (watching its condition), then return it to the main tank. ② Long-term low-concentration bath: Gradually dissolving salt in the quarantine tank at a low concentration based on product or expert guidelines is widely used, but it varies by species and condition, so follow product or expert guidance. Do not sprinkle salt directly into the tank; dissolve it first and add it a little at a time.",
   "caution": "Harmful to shrimp, snails, invertebrates, plants, and cold-water species. High concentrations risk dehydration, so always carry out salt therapy in a quarantine tank while watching the fish's response. Manage water changes and filtration so water quality does not deteriorate easily.",
   "aka": [
    "Salt",
    "salt bath",
    "sea salt"
   ]
  },
  "praziquantel": {
   "active": "Praziquantel",
   "usage": "Follow the label dose of a commercial aquarium dewormer or a veterinarian-prescribed product. It is usually dosed in a quarantine tank, followed by a partial water change after 2–3 days. Remove activated carbon during dosing.",
   "caution": "It can affect plants and invertebrates (shrimp, snails), so use it in a quarantine tank. Do not increase the dose arbitrarily, and feed only small amounts. Its effect on crustacean parasites such as anchor worm is limited, so tweezer removal and wound disinfection take priority.",
   "aka": [
    "Praziquantel",
    "dewormer"
   ]
  },
  "antibiotic": {
   "active": "Varies by product (aquarium/fish products such as oxytetracycline, kanamycin, azithromycin, etc.). Check the active ingredient on the label.",
   "usage": "Follow the product label for dose and duration and dose in a quarantine tank. Remove activated carbon and adsorptive filter media before dosing. During treatment, change water frequently to keep it clean.",
   "caution": "Overuse can cause resistance, so first address the cause (water quality, wounds, overcrowding) and use it only when symptoms are clear. It can harm shrimp, snails, and plants, so use it only in a quarantine tank. Do not use antibiotics intended for humans without guidance from a pharmacist or veterinarian.",
   "aka": [
    "Antibacterial",
    "antibiotic",
    "oxytetracycline",
    "kanamycin"
   ]
  },
  "conditioner": {
   "active": "Varies by product (dechlorinating, heavy-metal removing, and slime-coat protecting ingredients, etc.)",
   "usage": "Prepare the new water for a water change in advance, add the label dose, match the temperature, then add it to the tank. Do not pour tap water directly into the tank; use it after dechlorinator treatment.",
   "caution": "Follow the product label. A water conditioner does not 'remove' ammonia and nitrite; it reduces their toxicity or neutralises chlorine, so water changes come first.",
   "aka": [
    "Dechlorinator",
    "AquaSafe",
    "conditioner"
   ]
  },
  "bacteria": {
   "active": "Nitrifying/beneficial bacteria culture (check each product)",
   "usage": "Add daily or at set intervals as the label directs in a new tank or after the cycle has crashed. Keep filtration running so biofilm can establish on the filter and sponge.",
   "caution": "Directions differ by product, so follow the label. Adding it to water that still contains chlorine reduces its effect. Do not try to finish cycling with a bacterial supplement alone; allow time (2–6 weeks) and test the water as well.",
   "aka": [
    "Beneficial bacteria",
    "nitrifying bacteria",
    "bio supplement"
   ]
  },
  "carbon": {
   "active": "Activated carbon",
   "usage": "Put it in the filter after treatment ends to absorb residual medication and odours. Usually replaced every 2–4 weeks. Do not use it during medication treatment (it absorbs the medication).",
   "caution": "Activated carbon absorbs medication and even trace nutrients. Always remove it during dosing. Fine particles (powder) can escape from the filter, so rinse it well before use.",
   "aka": [
    "Carbon",
    "charcoal"
   ]
  },
  "copper": {
   "active": "Copper ion (Cu) based product",
   "usage": "Use only in a marine quarantine tank. Maintain the copper concentration (ppm) stated on the label, verifying it with a copper test kit, and remove the copper with a copper adsorbent after treatment.",
   "caution": "Fatal to invertebrates such as corals, shrimp, snails, hermit crabs, anemones, and clams. Copper can be adsorbed into live rock and substrate and released again later, so keep treatment tanks and equipment separate. If the copper concentration is too high the fish are poisoned too, and if too low the treatment will not work.",
   "aka": [
    "Copper medication",
    "copper"
   ]
  },
  "sera-costapur": {
   "active": "Malachite green oxalate + formaldehyde (check the formulation and labelling for your country)",
   "usage": "Follow the product label exactly for dose and dosing interval, and remove activated carbon and chemical filter media before dosing. During treatment, dim the lighting, provide plenty of oxygen, and turn off UV sterilisers. After the last dose, remove residual medication with activated carbon filtration and a partial water change as stated on the label.",
   "caution": "Cannot be used with shrimp, snails, invertebrates, or cartilaginous fish such as sharks and rays. Take care with sensitive species such as knifefish and loaches (Cobitidae) as well. Do not combine with methylene blue or malachite green based products, and use it only in a quarantine tank. Wear gloves so it is not swallowed or touches skin.",
   "aka": [
    "Costapur",
    "Sera Costapur"
   ]
  },
  "tetra-contraick": {
   "active": "Methylene blue (methylthioninium chloride) + malachite green oxalate + acriflavine",
   "usage": "Follow the dosing schedule and dose on the product label exactly. During treatment, to protect biological filtration, run the filter separately or remove and store the filter media as the label directs, and provide plenty of oxygen. Turn off or remove UV, ozone, and activated carbon, and after the schedule ends, remove the medication with a partial water change and activated carbon filtration as stated on the label.",
   "caution": "Side effects can occur in invertebrates such as shrimp, snails, shellfish, and corals, and in sensitive scaleless fish such as Corydoras, so use it only in a quarantine tank. It can also harm plants (especially delicate ones such as hornwort). The water turns blue; do not use it together with other medications.",
   "aka": [
    "ContraIck",
    "ContraIck Plus"
   ]
  },
  "acriflavine": {
   "active": "Acriflavine (acriflavine chloride)",
   "usage": "Use a commercial plant/aquarium acriflavine product briefly in a quarantine tank following the label instructions. The water turns yellow, and it can affect beneficial bacteria and plants. It is used to disinfect wounds and fungal areas and to prevent fungus on eggs. During use, remove activated carbon and UV and provide plenty of oxygen.",
   "caution": "Harmful to invertebrates such as plants, shrimp, and snails. Do not combine with other disinfectants (such as malachite green or methylene blue), and use it only in a quarantine tank. It can stain hands and clothing yellow and is dangerous if swallowed, so wear gloves when using it.",
   "aka": [
    "Acriflavine",
    "trypaflavine"
   ]
  },
  "sera-mycopur": {
   "active": "Acriflavine + copper salts (copper chloride, copper sulfate)",
   "usage": "Follow the product label exactly for dose and dosing period, and remove activated carbon and chemical filter media before dosing. During treatment, provide plenty of oxygen and turn off UV and CO₂ injection. After the last dose, remove residual medication with activated carbon filtration and a partial water change as the label directs.",
   "caution": "It contains copper, so it is harmful to invertebrates such as shrimp, snails, and crayfish, and to algae. Use it only in a quarantine tank, and do not combine it with other copper-based medications or water conditioners. Take care with plants.",
   "aka": [
    "Mycopur",
    "Sera Mycopur"
   ]
  },
  "sera-baktopur": {
   "active": "Acriflavine + methylene blue + phenylglycol",
   "usage": "Follow the product label exactly for dose and dosing schedule. During treatment, provide plenty of oxygen, remove activated carbon filtration, and turn off UV. When the schedule ends, remove residual medication with activated carbon filtration and a partial water change as the label directs.",
   "caution": "It can harm invertebrates such as shrimp and snails, and plants, so use it only in a quarantine tank. It contains methylene blue, so the water may turn blue. Do not mix with other medications, and in saltwater use it only in a quarantine tank.",
   "aka": [
    "Baktopur",
    "Sera Baktopur"
   ]
  },
  "api-pimafix": {
   "active": "Pimenta racemosa (West Indian bay oil)",
   "usage": "Follow the product label for dose and dosing schedule, and remove activated carbon before dosing. Do a partial water change when the period stated on the label ends. Rather than curing a severe infection on its own, it is for supportive and preventive purposes, so if symptoms are severe, seek advice about other medication. It is often used together with Melafix.",
   "caution": "As a natural oil product, it can cause breathing difficulty in scaleless fish such as loaches and Corydoras, and in juvenile fish. It can affect plants and bacterial filter media, so use in a quarantine tank is recommended. The water may become cloudy; avoid overdosing.",
   "aka": [
    "Pimafix",
    "API Pimafix"
   ]
  },
  "api-melifix": {
   "active": "Melaleuca cajeputi (cajeput oil)",
   "usage": "Follow the product label for dose and dosing schedule, and remove activated carbon before dosing. It is also used for a few days as a preventive measure before adding new fish. Do a partial water change when the period stated on the label ends. For severe bacterial infections, it should be considered alongside antibiotic treatment.",
   "caution": "As an oil product, it can cause breathing difficulty in labyrinth fish (bettas, gouramis), scaleless fish, and juvenile fish. It can affect plants and beneficial bacteria, so use in a quarantine tank is recommended. A film may form on the water surface, so pay attention to surface agitation (aeration).",
   "aka": [
    "Melafix",
    "API Melafix"
   ]
  },
  "api-em-erythromycin": {
   "active": "Erythromycin",
   "usage": "Follow the product label exactly for dose and dosing schedule and use it in a quarantine tank. Remove activated carbon before dosing, and during treatment provide plenty of oxygen and measure ammonia. After the last dose, remove the medication with a partial water change and activated carbon filtration as the label directs.",
   "caution": "Overusing antibiotics causes resistance. If the causative bacteria cannot be identified, consult an aquatic disease specialist or veterinarian. It can weaken biological filtration (beneficial bacteria), so use it only in a quarantine tank, and check its effects on invertebrates and plants as well. Do not use it repeatedly without a prescription.",
   "aka": [
    "Erythromycin",
    "E.M. Erythromycin"
   ]
  },
  "seachem-kanaplex": {
   "active": "Kanamycin sulfate",
   "usage": "Follow the product label for dose and dosing interval. It can be mixed into food for oral dosing or dosed into a quarantine tank as the label directs. During dosing, turn off UV, ozone, and chemical filtration, and remove it with chemical filtration as the label directs.",
   "caution": "As an antibiotic, use after consulting an aquatic disease specialist or veterinarian is recommended. It can harm invertebrates and plants and affect biological filtration, so use it only in a quarantine tank. Do not increase the dose arbitrarily or combine it with other antibiotics.",
   "aka": [
    "Kanaplex",
    "Seachem Kanaplex"
   ]
  },
  "seachem-neoplex": {
   "active": "Neomycin sulfate",
   "usage": "Follow the product label for dose and dosing period. For external infections, dose into a quarantine tank; for intestinal infections, mix it into food as the label directs. During dosing, turn off UV, ozone, and chemical filtration, and remove it with activated carbon after the last dose.",
   "caution": "As an antibiotic, avoid overuse and seek expert advice. Even though it is said to have little effect on biological filtration, use in a quarantine tank is safest. It is reported to be relatively harmless to invertebrates, but take care with sensitive individuals, and do not combine it with other antibiotics.",
   "aka": [
    "Neoplex",
    "Seachem Neoplex"
   ]
  },
  "api-furan2": {
   "active": "Nitrofurazone",
   "usage": "Follow the product label exactly for dose and dosing schedule and use it in a quarantine tank. Remove activated carbon before dosing and provide plenty of oxygen. After the last dose, remove the medication with a partial water change and activated carbon filtration as the label directs.",
   "caution": "Nitrofurazone is sensitive to light, so reduce lighting during treatment. It can affect biological filtration and plants and harm invertebrates, so use it only in a quarantine tank. As an antibiotic-type product, use it after expert consultation and do not combine it with other medications. Wear gloves to avoid direct contact.",
   "aka": [
    "Furan-2",
    "API Furan-2"
   ]
  },
  "jbl-furanol": {
   "active": "Nifurpirinol",
   "usage": "Follow the product label exactly for dose and dosing period. Before dosing, turn off activated carbon, UV, and CO₂ injection and provide plenty of oxygen. When the schedule ends, remove residual medication with a partial water change and activated carbon filtration as the label directs, and replenish beneficial bacteria.",
   "caution": "It greatly weakens the beneficial bacteria in biological filtration, so run the filter separately as the label directs or use it in a quarantine tank. Do not use it with marine invertebrates (corals, anemones), and freshwater shrimp and crayfish may react differently by individual, so test first or avoid it. Do not combine with other medications.",
   "aka": [
    "Furanol",
    "JBL Furanol"
   ]
  },
  "potassium-permanganate": {
   "active": "Potassium permanganate",
   "usage": "Dissolve it in a quarantine tank or separate container at the concentration given in product or expert guidance and give a short medicated bath, or dose it into the quarantine tank. The water turns purple to brown, and if there is a lot of organic matter its effect drops quickly. During the bath, provide plenty of oxygen, watch the fish's response, and rinse and return it to the main tank immediately if needed.",
   "caution": "A very strong oxidiser. Even a slightly high concentration can burn the gills and kill the fish, so beginners are safer avoiding it. It is fatal to plants, invertebrates, and beneficial bacteria, so never add it to the main tank and do not mix it with organic matter or activated carbon. Wear gloves and eye protection so the powder or solution does not touch eyes or skin, and avoid metal containers.",
   "aka": [
    "PP",
    "potassium permanganate"
   ]
  },
  "api-general-cure": {
   "active": "Metronidazole + praziquantel",
   "usage": "Follow the product label exactly for dose and dosing interval and remove activated carbon before dosing. After the last dose, remove the medication with a partial water change and activated carbon filtration as the label directs. It is reported not to colour the water and to be relatively safe for plants.",
   "caution": "It contains metronidazole, so people who are pregnant or breastfeeding, or taking anticancer drugs, warfarin, etc., should not handle the medication and should wear gloves. It is reported to be relatively safe for invertebrates such as shrimp and snails, but individuals vary, so use in a quarantine tank is recommended. It is not effective against ciliates such as ich or Costia.",
   "aka": [
    "General Cure",
    "API General Cure"
   ]
  },
  "sera-tremazol": {
   "active": "Praziquantel",
   "usage": "Follow the product label exactly for dose and dosing method. For gill flukes, a method of dosing twice with an interval as the label directs is used; during dosing, provide plenty of oxygen and turn off UV. Do a large partial water change after dosing as stated on the label.",
   "caution": "Use it for the species indicated on the label (such as carp and goldfish). Published guidance says molluscs, shrimp, and plants tolerate it relatively well, but individuals vary, so test it in a quarantine tank first. Do not use it with other medications, and keep it from being swallowed or touching skin.",
   "aka": [
    "Tremazol",
    "Sera Tremazol"
   ]
  },
  "metronidazole": {
   "active": "Metronidazole",
   "usage": "Dose a commercial aquarium/aquaculture metronidazole product into a quarantine tank following the label instructions, or mix it into food. During dosing, remove activated carbon and provide plenty of oxygen. When the schedule ends, remove residual medication with a partial water change and activated carbon filtration as the label directs.",
   "caution": "Do not arbitrarily add human medicines to an aquarium; follow an aquaculture product or guidance from an aquatic disease specialist or veterinarian. As an antiprotozoal/antibiotic type product, overuse can cause resistance and weaken biological filtration, so use it only in a quarantine tank. People who are pregnant or breastfeeding should avoid contact and wear gloves.",
   "aka": [
    "Metronidazole",
    "Flagyl"
   ]
  },
  "hikari-prazipro": {
   "active": "Praziquantel (liquid formulation)",
   "usage": "Following the label dose, distribute it evenly around the filter. Before dosing, turn off activated carbon, protein skimmers, and UV, and re-dose if needed after the period stated on the label. Foam may form briefly during treatment.",
   "caution": "Published guidance reports it as relatively safe for fish, shrimp, and plants with little effect on biological filtration, but checking the response in a quarantine tank first is safest. Do not combine with other dewormers or medications. As a liquid formulation, do not exceed the label dose.",
   "aka": [
    "PraziPro",
    "Hikari PraziPro"
   ]
  },
  "flubendazole": {
   "active": "Flubendazole",
   "usage": "Dose an aquaculture/aquarium flubendazole product into a quarantine tank following the label instructions, or mix it into food. Many formulations dissolve poorly in water, so follow the label's dissolving and dosing method exactly and remove activated carbon. Provide plenty of oxygen during dosing.",
   "caution": "As a dewormer, do not arbitrarily use human medicines; follow an aquaculture product or expert guidance. It can affect shrimp, snails, and plants, so use it only in a quarantine tank, and take care with fish about to give birth or spawn and with fry. Do not combine with other dewormers.",
   "aka": [
    "Flubendazole"
   ]
  },
  "levamisole": {
   "active": "Levamisole (levamisole hydrochloride)",
   "usage": "Dose in a quarantine tank following an aquaculture/aquarium product or guidance from an aquatic disease specialist. Follow the label dose and duration exactly, provide plenty of oxygen during dosing, and remove activated carbon. When the schedule ends, remove the medication with a large partial water change.",
   "caution": "As a pesticide/dewormer type product, it is dangerous if swallowed by people or other animals. It is also toxic to fish depending on concentration, so never exceed the label concentration and use it only in a quarantine tank. It can harm invertebrates such as shrimp and snails, and plants. In Korea, a prescription or expert guidance is often required.",
   "aka": [
    "Levamisole"
   ]
  },
  "seachem-metroplex": {
   "active": "Metronidazole",
   "usage": "Following the label dose, dose into a quarantine tank or mix into food. During dosing, turn off UV, ozone, and chemical filtration, and remove it with a partial water change and activated carbon as the label directs.",
   "caution": "It contains metronidazole, so people who are pregnant or breastfeeding should avoid contact and wear gloves. Even though it is said to have little effect on biological filtration, use in a quarantine tank is safest; do not combine with other medications. Consultation with an aquatic disease specialist or veterinarian is recommended.",
   "aka": [
    "Metroplex",
    "Seachem Metroplex"
   ]
  },
  "seachem-sulfaplex": {
   "active": "Sulfathiazole",
   "usage": "Follow the product label for dose and dosing interval. During dosing, turn off UV, ozone, and chemical filtration and provide plenty of oxygen. After the last dose, remove the medication with a partial water change and activated carbon filtration as the label directs.",
   "caution": "As a sulfonamide antibiotic, consult an aquatic disease specialist or veterinarian. Do not combine with other sulfonamides or antibiotics, and check effects on biological filtration, invertebrates, and plants and use it in a quarantine tank. Wear gloves to avoid direct contact.",
   "aka": [
    "Sulfaplex",
    "Seachem Sulfaplex"
   ]
  },
  "api-fin-body-cure": {
   "active": "Doxycycline hyclate",
   "usage": "Follow the product label exactly for dose and dosing schedule and use it in a freshwater quarantine tank. Remove activated carbon before dosing and provide plenty of oxygen. When the schedule ends, remove the medication with a partial water change and activated carbon filtration as the label directs.",
   "caution": "As an antibiotic, avoid overuse and seek expert advice. The water may become slightly coloured, and it can affect biological filtration, plants, and invertebrates, so use it only in a quarantine tank. Do not combine with other antibiotics.",
   "aka": [
    "Fin & Body Cure",
    "API Fin & Body Cure"
   ]
  },
  "api-super-ick-cure": {
   "active": "Malachite green (some formulations are combination products with nitrofurazone)",
   "usage": "Follow the product label exactly for dose and dosing interval. Remove activated carbon before dosing, provide plenty of oxygen, and turn off UV. The water may become coloured; the colour can be removed with activated carbon filtration and a partial water change as the label directs.",
   "caution": "For scaleless fish (such as Corydoras and loaches), take care with a lower concentration as the label directs. Do not use it with invertebrates such as shrimp, snails, or corals; use it only in a quarantine tank. It can also affect plants; do not combine with other medications.",
   "aka": [
    "Super Ick Cure",
    "API Super Ick Cure"
   ]
  },
  "kordon-ridich-plus": {
   "active": "Formaldehyde (formalin) + malachite green (zinc-free)",
   "usage": "Follow the product label exactly for dose and dosing interval and provide plenty of oxygen. During dosing, turn off or remove activated carbon and UV, and when the schedule ends, remove the medication with a partial water change as the label directs.",
   "caution": "As a formalin/malachite green combination product, it is very harmful to invertebrates such as shrimp and snails, and to plants. Use it only in a quarantine tank and do not combine with other medications or formalin-based products. Wear gloves in a well-ventilated place and keep people from inhaling it or touching it.",
   "aka": [
    "Rid·Ich Plus",
    "Rid-Ich",
    "Kordon Rid·Ich Plus"
   ]
  },
  "seachem-paraguard": {
   "active": "Glutaral + malachite green (formaldehyde-free)",
   "usage": "Follow the product label for dose and dosing interval. It is also used for quarantine before adding new fish. During dosing, turn off activated carbon, UV, ozone, and chemical filtration and provide plenty of oxygen, and remove it with activated carbon after the last dose as the label directs.",
   "caution": "It contains malachite green and aldehyde ingredients, so it is harmful to shrimp, snails, invertebrates, and plants. Use it only in a quarantine tank. Adding it together with a water conditioner (reducing agent) can reduce its effect; do not combine with other medications. Wear gloves when using it.",
   "aka": [
    "ParaGuard",
    "Seachem ParaGuard"
   ]
  },
  "seachem-cupramine": {
   "active": "Copper (liquid copper sulfate, buffered)",
   "usage": "A copper medication for marine fish. Follow the product label for dose and dosing schedule and manage the copper concentration by checking it with a test kit. Before dosing, turn off activated carbon, chemical filtration, and UV, and never add it to a tank containing invertebrates. After treatment, remove the copper with a copper remover or activated carbon as the label directs.",
   "caution": "Copper is fatal to all marine invertebrates such as shrimp, snails, corals, and starfish, and to macroalgae. Use it only in a quarantine tank with no invertebrates; porous materials such as rock and driftwood can absorb copper and release it later. Do not add it without a copper test kit, and do not use it together with other medications or reducing agents (dechlorinators).",
   "aka": [
    "Cupramine",
    "Seachem Cupramine",
    "copper medication"
   ]
  },
  "seachem-prime": {
   "active": "Dithionite-based reducing agent (as stated on the product)",
   "usage": "During water changes and top-ups, it removes chlorine, chloramine, and heavy metals from the new water and temporarily detoxifies ammonia and nitrite. Follow the label dose and add it to the new water or distribute it evenly in the tank. It is also used while cycling a new tank.",
   "caution": "It is a concentrated product, so do not exceed the label dose (overdosing can lower oxygen and irritate the gills). Provide plenty of oxygen. Water tests may show ammonia levels higher than they actually are. Do not use it together with other reducing agents or copper medications.",
   "aka": [
    "Prime",
    "Seachem Prime"
   ]
  },
  "tetra-aquasafe": {
   "active": "Sodium hydroxymethanesulfinate + colloids and seaweed extracts",
   "usage": "During water changes and top-ups, add the label dose to the new water to neutralise chlorine, chloramine, and heavy metals. The colloidal ingredients protect the fish's slime coat and gills. It is used when setting up a new tank, adding new fish, and at every water change.",
   "caution": "It is a water conditioner, not a medicine. If there is disease, separate medication treatment is needed. Do not exceed the label dose, and combining it with formalin-based medications can increase irritation. Store it out of reach of children.",
   "aka": [
    "AquaSafe",
    "AquaSafe Plus",
    "Tetra AquaSafe"
   ]
  },
  "api-stress-coat": {
   "active": "Aloe vera + sodium thiosulfate (dechlorinator)",
   "usage": "During water changes and top-ups, add the label dose to remove chlorine and protect the slime coat. Use it when adding new fish, moving fish, or when fins are injured. The label also describes increasing the dose when wounds are severe.",
   "caution": "Besides the chlorine-removing ingredient it contains aloe, so the water may become slightly cloudy. It is not a disease treatment, so if there is infection, medication treatment must be done as well. Do not exceed the label dose and wear gloves when using it.",
   "aka": [
    "Stress Coat",
    "API Stress Coat"
   ]
  },
  "seachem-stability": {
   "active": "Beneficial bacteria (aerobic and anaerobic strains) culture",
   "usage": "Add the label dose when setting up a new tank, after water changes or filter media replacement, and when biological filtration has weakened after medication treatment. Add it consistently at every water change and top-up, and monitor cycling over time together with water tests.",
   "caution": "As a bacterial product, adding it together with antibiotics, disinfectants, or hydrogen peroxide will kill the bacteria. Follow the refrigeration guidance and check the expiry date. Initial cloudiness may pass, but provide plenty of oxygen.",
   "aka": [
    "Stability",
    "Seachem Stability"
   ]
  },
  "tetra-safestart": {
   "active": "Purified water + beneficial bacteria (such as Nitrosomonas, Nitrosospira, Nitrospira)",
   "usage": "When setting up a new tank, add the full amount as the label directs to start cycling quickly. Before adding it to tank water, chlorine must first be removed with a product such as AquaSafe. During cycling, minimise water changes and check ammonia and nitrite with water tests.",
   "caution": "As a live bacteria product, store and transport it so it does not freeze or overheat. Do not add it together with chlorine, antibiotics, or disinfectants. Follow the label dose and provide plenty of oxygen.",
   "aka": [
    "SafeStart",
    "Tetra SafeStart"
   ]
  },
  "sera-nitrivec": {
   "active": "Purifying bacteria culture + mineral volcanic rock",
   "usage": "Add the label dose when setting up a new tank, after water changes, and after medication treatment. The product's mineral volcanic rock helps provide a habitat for beneficial bacteria and settles cloudy water. Monitor cycling over time together with water measurements.",
   "caution": "In water containing antibiotics, disinfectants, or chlorine, the bacteria will die. Follow the refrigeration guidance and check the expiry date. Follow the label dose and provide plenty of oxygen.",
   "aka": [
    "Nitrivec",
    "Sera bio nitrivec"
   ]
  },
  "api-quick-start": {
   "active": "Beneficial bacteria culture (nitrifying bacteria)",
   "usage": "Add the label dose when setting up a new tank, after water changes, and after replacing filter media. Add it to water from which chlorine has first been removed, and during cycling test the water and increase the number of fish gradually.",
   "caution": "Do not add it together with antibiotics, disinfectants, or chlorine. Follow the product guidance for refrigeration and check the expiry date. The water may become cloudy, but provide plenty of oxygen.",
   "aka": [
    "Quick Start",
    "API Quick Start"
   ]
  },
  "seachem-excel": {
   "active": "Polycycloglutaracetal (organic carbon source)",
   "usage": "Add the label dose so plants can obtain carbon without CO₂ injection. Used together with CO₂ injection and lighting, it helps plant growth. Add it consistently on set days after water changes and follow the label dose.",
   "caution": "Overdosing can irritate fish, shrimp, and snails and cause algae and plants to melt, so always follow the label dose. Sensitive plants such as Vallisneria and Anacharis can melt, so start with a small amount. Do not add it on the same day as other plant fertilisers, and keep people from drinking it.",
   "aka": [
    "Excel",
    "Flourish Excel",
    "liquid carbon"
   ]
  },
  "seachem-flourish": {
   "active": "Trace elements such as iron, manganese, calcium, and magnesium, and amino acids",
   "usage": "As a plant fertiliser, add the label dose a few times a week. It contains almost no nitrate or phosphate, so use separate fertilisers (nitrogen, phosphorus, potassium) together if needed. Refrigerate after opening, and check older products before use.",
   "caution": "It contains trace elements (including copper), so overdosing can cause algae and affect shrimp and snails. Follow the label dose and start with a small amount in shrimp tanks. When using it together with other plant fertilisers, check the ingredients.",
   "aka": [
    "Flourish",
    "Seachem Flourish"
   ]
  },
  "epsom-salt": {
   "active": "Magnesium sulfate (check for food/medicinal grade)",
   "usage": "For symptoms such as constipation, bloat, and swim bladder problems, dissolve it in a quarantine tank at the label or expert guideline concentration and use it as supportive therapy. Pre-dissolve food-grade magnesium sulfate in tank water and add it a little at a time, and change the water once the fish's waste and activity improve.",
   "caution": "Use pure magnesium sulfate with no iodine, fragrance, or additives. High concentrations risk osmotic shock, so test with a small amount first and only in a quarantine tank. It can harm shrimp, snails, and plants, and if there is a separate underlying disease, consult an aquatic disease specialist or veterinarian.",
   "aka": [
    "Epsom salt",
    "magnesium sulfate"
   ]
  },
  "indian-almond-leaf": {
   "active": "Plant tannins and flavonoids",
   "usage": "Soaking a well-rinsed dried leaf on the tank bottom releases tannins, turning the water tea-coloured and supporting a mildly antibacterial and antifungal environment. Leaf pieces and cones are also used, including for spawning and stress relief. It decomposes after a few weeks, so remove it before it rots away.",
   "caution": "Tannins lower pH and hardness and colour the water brown (blackwater). It is generally harmless to shrimp, snails, and fish, but it can affect plants and neutral-water species, so start with a small amount. It is not a medicine, so if there is an infection, carry out proper medication treatment as well.",
   "aka": [
    "Indian almond leaf",
    "ketapang",
    "catappa leaf"
   ]
  }
 },
 "basics": {
  "compat": {
   "points": [
    "① Avoid species with very different body sizes (a big mouth will eat small fish).",
    "② Be careful keeping long-finned species (neon tetras, guppies, bettas, etc.) with species that like to nip tails (penguin tetras, tiger barbs, silvertip tetras, etc.).",
    "③ Keep species with similar temperature and pH requirements together. For example, white cloud mountain minnows like cool water, while discus like high temperatures.",
    "④ For strongly territorial cichlids, puffers, and bettas, provide plenty of hiding places and keep them singly or in pairs for safety.",
    "⑤ For a week after introducing tank mates, frequently watch for bullying, fighting, and appetite, and quarantine immediately if injuries occur."
   ],
   "summary": "For tank mates, first check whether size, temperament, and water requirements match. Keep schooling species in groups, and territorial species singly or in pairs."
  },
  "cycling": {
   "points": [
    "① Set up the water, filter, heater, and lighting, and run filtration continuously 24 hours a day.",
    "② Add bacterial starter as directed on the label, and track progress with water tests (ammonia, nitrite, nitrate). Ammonia 0, nitrite 0, and a slight rise in nitrate signal completion.",
    "③ Start with a small number of hardy fish (a few guppies or platies) and feed only very small amounts. Overstocking and overfeeding will ruin the cycle.",
    "④ Lower nitrate with a 20-30% water change once a week.",
    "⑤ You can also add a little fish food to the tank to create an ammonia source (do not add too much).",
    "⑥ Do not add shrimp, snails, or sensitive species while cycling."
   ],
   "summary": "The process of letting beneficial bacteria establish in a new tank so they can break down toxic substances from ammonia to nitrite to nitrate. It usually takes 2-6 weeks."
  },
  "feeding": {
   "points": [
    "① Feed 1-2 times a day, an amount eaten within 2-3 minutes. Food starting to sink to the bottom is a sign you are giving too much.",
    "② Remove leftover food right away. For frozen bloodworms, cut off only as much as needed, thaw, then feed, and keep the rest frozen.",
    "③ Use brine shrimp and frozen bloodworms as high-protein supplements 1-3 times a week (according to species and size).",
    "④ On the first day after new fish arrive, skip feeding or give only a very small amount.",
    "⑤ Plant- and bottom-cleaning species also need food (otocinclus, bristlenose plecos, corydoras, cleaning shrimp). Algae alone is not enough.",
    "⑥ Fasting for 1-2 days is fine for most species, but it is dangerous to starve puffers and fry for long."
   ],
   "summary": "The basic rule is to feed once or twice a day, only as much as the fish can eat within 2-3 minutes. Overfeeding is the most common cause of deteriorating water quality and dropsy."
  },
  "filter": {
   "points": [
    "① Sponge filter: It sits in the tank water and runs on air. It is quiet and safe for fry and shrimp tanks; clean it by gently squeezing the sponge in tank water. Never wash it in tap water.",
    "② Hang-on (external hang-on) filter: It hangs on top of the tank and lets water flow through. Since the filter media is small, about the size of a laptop, swish and rinse the media in tank water and wipe algae from the impeller and motor.",
    "③ Canister (external) filter: It sits below the cabinet and connects by hoses, providing strong filtration. Check that it does not leak, and rinse the media in tank water in order.",
    "④ Side (internal compartment) filter: Filter media goes into a compartment inside the tank. Rinse the media in the compartment with tank water.",
    "⑤ Clean only one compartment or one type of media at a time! Washing everything at once collapses biological filtration and ammonia rises.",
    "⑥ If impeller noise increases or flow decreases, pull out the impeller and clean off algae and debris."
   ],
   "summary": "A filter strains waste from the water and is where beneficial bacteria settle. Cleaning methods differ by type."
  },
  "frozenfood": {
   "points": [
    "① For frozen bloodworms, cut off only a small amount as needed while still frozen, thaw it in tank water or a separate container, then feed. Do not give too much at once.",
    "② For brine shrimp (frozen), strain them in a net to drain the liquid and feed in small amounts. They are especially good for fry, halfbeaks, and puffers.",
    "③ Do not leave thawed food at room temperature for long; feed it all that day. Do not refreeze leftovers.",
    "④ Once to three times a week is appropriate; normally use species-specific flakes or sinking food as the staple.",
    "⑤ After feeding, promptly siphon up leftover food to protect water quality."
   ],
   "summary": "Frozen bloodworms, also called by a short name meaning frozen chironomid larvae, and brine shrimp are popular high-protein supplemental foods. Thawing, hygiene, and portion control matter."
  },
  "fry": {
   "points": [
    "① Signs of birth: the belly is large and squared-off, the area near the anus protrudes, and the fish hides among plants or in corners or refuses food.",
    "② Move a female about to give birth to a separate tank with dense plants (fry tank or breeder box). The mother may also eat the fry right after giving birth.",
    "③ Feed fry very fine powdered food, newly hatched brine shrimp, or finely chopped frozen bloodworms in small amounts 2-3 times a day.",
    "④ Fry often get sucked into hang-on filters and mini filters and die. Cover the filter intake with a sponge or fine mesh, or use only an air-driven sponge filter.",
    "⑤ Change 10-20% of the fry tank water frequently and keep the temperature stable. For floating breeder boxes, leave open the lid that covers the water surface."
   ],
   "summary": "Livebearers such as guppies, mollies, and platies give birth often. Set aside separate space so fry are not eaten by other fish."
  },
  "heater": {
   "points": [
    "① Install the heater fully submerged in the tank; if the water level drops, there is a risk of damage and burns. Fit a guard around the heater so fish do not get trapped against it.",
    "② Check the thermometer daily and use a heater capacity suited to the tank size (usually around 1 W per 1 L).",
    "③ Match the temperature of new water for water changes to the tank. A temperature difference of 1-2°C or more risks shock.",
    "④ If summer temperatures stay above 28°C for long, lower them gradually with a fan, cooler, or ice bottle (a bag with ice). Never cool suddenly.",
    "⑤ In winter, wrap the tank with a blanket or insulation to prepare for indoor temperature changes and power outages."
   ],
   "summary": "Check with a thermometer every day, and keep the heater set steadily without sudden temperature changes. Cooling is also important in summer."
  },
  "lighting": {
   "points": [
    "① Keep lighting consistent at 6-8 hours a day with a timer. Leaving it on 24 hours grows algae and prevents fish from resting.",
    "② Substrate: fine sand (corydoras, plecos, cichlids) / aqua soil and attachment media (planted tanks). Rinse new substrate well before adding it.",
    "③ It is good to start with fast-growing plants (such as anacharis and anubias).",
    "④ Disinfect and quarantine new plants before adding them to prevent snail eggs and pathogens from entering.",
    "⑤ Adding driftwood lets bristlenose plecos and guppies graze on it and creates hiding places. Boil it well or weight it down so it does not float."
   ],
   "summary": "Keep lighting on for 6-8 hours a day, and choose substrate to suit your fish and plants. Plants give fish places to hide and also help water quality."
  },
  "marinebase": {
   "points": [
    "① Dissolve marine salt according to the manufacturer's instructions, and adjust with a hydrometer (salinity meter) to 1.023-1.026 (SG), 30-35 ppt.",
    "② Use RO/DI purified water or dechlorinated water, keep the temperature at 24-27°C, and manage KH and pH.",
    "③ Mature the tank with live rock and biological filtration for 4-8 weeks before adding livestock.",
    "④ Change 10-20% of the water every 1-2 weeks. Prepare new saltwater in advance and match its temperature and specific gravity before changing.",
    "⑤ Copper medication is fatal to invertebrates, corals, and live rock. Use it only in a quarantine tank, and never put it in a coral tank.",
    "⑥ Introduce saltwater species after a freshwater dip and quarantine observation (4-6 weeks)."
   ],
   "summary": "A saltwater tank must match seawater in specific gravity (salinity). It is trickier to manage than a freshwater tank, so a large tank and maturation are important."
  },
  "matching": {
   "points": [
    "① Float the bag (or container) in the tank for 15-30 minutes to match the temperature. Discard the bag water, and mix tank water into the container a little at a time (at 10-minute intervals) to acclimate the fish to the water quality.",
    "② Add tank water in 3-4 small portions. This process takes about 30-60 minutes.",
    "③ It is safest to observe new fish in a quarantine tank for 1-2 weeks before putting them in the main tank.",
    "④ When adding them to the tank, rinse them lightly in tank water (or transfer them with a net) so bag water does not mix in.",
    "⑤ During water changes too, keep the temperature difference between new water and tank water within 1°C. Check with a heater and thermometer."
   ],
   "summary": "The process of gradually matching water temperature and quality before putting a newly acquired fish into the tank."
  },
  "medtips": {
   "points": [
    "① Use medication in a quarantine tank whenever possible. Be careful in a main tank with shrimp, snails, invertebrates, or plants (especially copper, methylene blue, and malachite green).",
    "② Before dosing, remove activated carbon and adsorptive filter media (such as zeolite). Activated carbon absorbs the medication's effect.",
    "③ Follow the dose, frequency, and duration on the product label exactly. Do not arbitrarily double the dose.",
    "④ During treatment, follow the label instructions for water changes and feeding, and feed only small amounts.",
    "⑤ After treatment, add activated carbon and change the water 1-2 days later to remove residual medication.",
    "⑥ Medication can also weaken biological filtration (beneficial bacteria), so observe water quality for a few days after treatment."
   ],
   "summary": "With medication, the correct dose, duration, and quarantine conditions matter. Always follow the product label for dosage; do not guess."
  },
  "params": {
   "points": [
    "① Ammonia (NH3/NH4) and nitrite (NO2): They should be close to 0. If they rise, immediately change 30% of the water and reduce feeding.",
    "② Nitrate (NO3): Keeping it at or below 20-40 ppm is typical. If it is high, lower it with water changes and plant care.",
    "③ pH: Check the appropriate range for each species. Sudden pH changes cause water-quality shock.",
    "④ Use tap water after dechlorinating it, and if possible confirm with a water test.",
    "⑤ Check readings often in a new tank, after treatment, and after moving many fish."
   ],
   "summary": "Use a test kit to check ammonia, nitrite, nitrate, and pH in the tank water. The water can look clear to the eye while the readings are bad."
  },
  "quarantine": {
   "points": [
    "① Observe new fish in quarantine for 1-2 weeks (3-4 weeks if possible) before putting them in the main tank. For saltwater species, 4-6 weeks of observation is recommended.",
    "② Use separate tools (net, siphon) for the quarantine tank and the main tank, and wash your hands after handling the quarantine tank.",
    "③ Maintain the proper temperature in the quarantine tank with a sponge filter and heater, and change 20-30% of the water daily to clear medication and waste.",
    "④ Remove activated carbon during treatment, and after treatment ends, use activated carbon to filter out medication residue.",
    "⑤ Do not put fish with different diseases together in the same quarantine tank; if symptoms are severe, separate them into individual containers.",
    "⑥ Before returning a recovered fish to the main tank, confirm it has shown no symptoms for one more week."
   ],
   "summary": "A tank where newly arrived or sick fish are kept separately for a while. It prevents disease spread and water-quality shock."
  },
  "waterchange": {
   "points": [
    "① Draw tap water in advance, add dechlorinator (water conditioner), match it to the tank temperature, and let it sit for at least 30 minutes.",
    "② Change around 30% at a time; even when conditions are poor, spread changes over several days. A 100% water change causes water-quality and temperature shock.",
    "③ Water changes are more effective if you also remove waste and leftover food from the bottom with a siphon.",
    "④ Do not wash filter media in tap water. Rinse it lightly in water removed from the tank to protect beneficial bacteria.",
    "⑤ Right after a water change, check the water level, temperature, and quality; if you are dosing medication, replenish the medication after the change.",
    "⑥ For fry and shrimp tanks, change 10-20% at a time, more often and in smaller amounts."
   ],
   "summary": "Basic care in which you replace about 20-30% of the tank water once a week. It dilutes waste in the tank and replenishes it with fresh water."
  }
 },
 "terms": {
  "acclimation": {
   "aliases": [
    "acclimating to water",
    "matching temperature",
    "matching water",
    "introducing fish",
    "doing acclimation"
   ],
   "detail": "Float the bag in the tank to match the temperature, gradually pour in tank water to acclimate the fish slowly to the water properties, then move only the fish. Do not pour the bag water into the tank.",
   "short": "Helping a newly brought fish adjust to the new tank water"
  },
  "active_carbon": {
   "aliases": [
    "charcoal",
    "carbon",
    "black carbon",
    "activated charcoal"
   ],
   "detail": "Placed in a filter, it absorbs leftover medication and odors. Conversely, if activated carbon is present when medication is added it absorbs the medication's effect too, so remove it before a medicated bath and put it back after treatment.",
   "short": "Filter media that absorbs medication, odors, and color from the water"
  },
  "air_pump": {
   "aliases": [
    "air pump unit",
    "oxygen pump",
    "oxygen generator",
    "air",
    "bubble maker"
   ],
   "detail": "An air pump sends bubbles into the tank through a hose. The resulting water movement lets oxygen dissolve into the water, and it also supplies air to sponge filters and tank decorations. If noise bothers you, choose a quiet model.",
   "short": "A device that blows air (bubbles) into the water"
  },
  "albino": {
   "aliases": [
    "white",
    "albino individual",
    "albino (white eyes)",
    "white eyes"
   ],
   "detail": "Often seen in selectively bred tropical fish. It is merely a different color of the same species, a genetic difference, and vision may be slightly weak, so it is good to avoid bright light and strong currents.",
   "short": "An individual with little pigment, white with red eyes"
  },
  "all_tanks": {
   "aliases": [
    "all aquariums",
    "every tank",
    "all tank",
    "all-tanks record"
   ],
   "detail": "One of the item names saved in Kiabokka; choosing 'All tanks' when recording means the task applies to every tank. For example, 'All tanks top-off' and 'All tanks frozen bloodworm feeding' record that the same task was done for all tanks.",
   "short": "A record applying to all tanks together, not just one"
  },
  "ammonia": {
   "aliases": [
    "NH3",
    "NH4",
    "ammonium",
    "ammonia poisoning"
   ],
   "detail": "It comes from fish waste, food debris, and gills. It is the first pollutant to appear in the water, and in a healthy tank water tests should show it close to 0. In a new tank it is especially dangerous before cycling is complete.",
   "short": "A toxic substance from waste and leftover food"
  },
  "beneficial_bacteria": {
   "aliases": [
    "bacteria",
    "filter bacteria",
    "Nitrosomonas",
    "nitrifying bacteria",
    "good bacteria"
   ],
   "detail": "They mainly settle in filter sponges and filter media. Washing filter media in tap water kills beneficial bacteria with chlorine, so rinse it lightly in water removed from the tank.",
   "short": "Good bacteria that convert toxic pollutants into less toxic forms"
  },
  "bio_filtration": {
   "aliases": [
    "bio filter",
    "biological filter",
    "biofiltration"
   ],
   "detail": "Beneficial bacteria settled in filter sponges and media do this. Do not replace filter media all at once; rinse a little at a time in tank water to protect the bacteria. Chemical media such as activated carbon absorb medication, so their role is different.",
   "short": "The process by which beneficial bacteria convert toxic substances into less toxic nitrate"
  },
  "birth": {
   "aliases": [
    "giving birth to fry",
    "birthing",
    "to give birth",
    "birth record"
   ],
   "detail": "Species such as guppies, mollies, and platies reproduce this way. Right after birth the water dirties quickly, so do a partial water change and separate the mother fish from the fry.",
   "short": "A livebearer female giving birth to fry"
  },
  "bloodworms": {
   "aliases": [
    "frozen chironomid larvae",
    "frozen bloodworm",
    "bloodworm",
    "frozen midge larvae",
    "chironomid larvae"
   ],
   "detail": "The short name is an abbreviation for 'frozen chironomid larvae'. It is a high-protein food sold frozen, made from the larvae of a midge insect, and is a different creature from mosquito larvae (in English, bloodworms). Cut off only as much as needed, thaw it in tank water, and do not leave it at room temperature for long or refreeze leftovers.",
   "short": "High-protein food made by freezing chironomid larvae (bloodworms)"
  },
  "brine_shrimp": {
   "aliases": [
    "brine",
    "brine shrimp food",
    "brine shrimps",
    "brine shrimp (small shrimp)",
    "artemia"
   ],
   "detail": "Brine shrimp are tiny crustaceans living in lakes as salty as the sea, and fry, halfbeaks, and puffers especially like them. Strain frozen ones in a net to drain the water and give small amounts; freshly hatched ones are popular for fry.",
   "short": "Very small shrimp food that lives in highly saline lakes"
  },
  "compat": {
   "aliases": [
    "keeping together",
    "raising together",
    "same tank",
    "keeping as tank mates"
   ],
   "detail": "First check whether the species have similar temperament, body size, and suitable temperature and pH, then keep them together. Large or aggressive species may chase small fish or see them as food.",
   "short": "Keeping different species together in one tank"
  },
  "cycling": {
   "aliases": [
    "cycle",
    "tank cycling",
    "establishing water",
    "cycling the tank",
    "establishing water quality",
    "cycling (nitrogen cycle)"
   ],
   "detail": "A new tank has few beneficial bacteria, so ammonia and nitrite build up. Usually over several weeks you gradually add food or use bacterial starter to grow beneficial bacteria. Adding many fish before cycling is complete causes water-quality shock.",
   "short": "Waiting for beneficial bacteria to establish in a new tank and water quality to stabilize"
  },
  "dechlor": {
   "aliases": [
    "water conditioner",
    "chlorine remover",
    "dechlorination",
    "water purifier",
    "chlorine neutralizer"
   ],
   "detail": "Tap water contains disinfecting chlorine that can harm fish gills and beneficial bacteria. When drawing fresh water, add water conditioner in the amount stated on the product label and let it sit for at least 30 minutes before use.",
   "short": "A treatment that removes chlorine from tap water"
  },
  "driftwood": {
   "aliases": [
    "wood",
    "drift wood",
    "mangrove",
    "driftwood decoration"
   ],
   "detail": "It gives the tank a natural feel and shifts the water slightly toward acidity. At first the water may turn yellow, so it is good to soak it in water for a few days before adding it.",
   "short": "Branch and root decorations placed in the tank"
  },
  "dropsy": {
   "aliases": [
    "dropsy disease",
    "ascites",
    "pinecone scales",
    "dropsy (ascites)"
   ],
   "detail": "Water builds up in the body due to deteriorating water quality or bacterial infection. Scales lift outward and the belly swells. When discovered, quarantine the fish, keep the water in the best condition, and monitor its state.",
   "short": "A disease where the whole body swells and scales lift like a pinecone"
  },
  "elapsed_days": {
   "aliases": [
    "number of days elapsed",
    "days passed",
    "days ago",
    "elapsed day count",
    "D-day"
   ],
   "detail": "The number shown on Kiabokka's 'Tank' screen indicating how many days have passed since the last water change, cleaning, or feeding. The larger the number, the longer it has been left unattended, so compare it with the water-change cycle to judge whether it is time for care.",
   "short": "The number of days from the last care date to today"
  },
  "fasting": {
   "aliases": [
    "starving",
    "skipping food",
    "fast",
    "skipping meals"
   ],
   "detail": "For overfeeding, constipation, or swim bladder problems, fish may be fasted for a day or two to ease symptoms (depending on species). However, young fry must not be fasted. If disease is suspected, quarantine and check water quality before fasting.",
   "short": "Deliberately not giving food for a set period"
  },
  "feeding": {
   "aliases": [
    "feeding fish",
    "giving food",
    "giving feed",
    "giving a meal",
    "to feed"
   ],
   "detail": "The rule is to feed small amounts once or twice a day, only as much as the fish can eat within 2-3 minutes. Leftover food dirties the water and quickly worsens water quality. For family members kept outside the tank, like Lumi, provide food suited to that animal separately.",
   "short": "Giving food to fish"
  },
  "feeding_thaw": {
   "aliases": [
    "melting",
    "thawing out",
    "thawing food"
   ],
   "detail": "The process of thawing frozen food (frozen bloodworms, brine shrimp) in tank water or a small cup before feeding. Thawing in tank water rather than rinsing in tap water causes less temperature and water-condition change. Feed thawed food all that day and do not refreeze it.",
   "short": "Melting frozen food"
  },
  "filter": {
   "aliases": [
    "filtration",
    "filtering",
    "filtration device"
   ],
   "detail": "Types include sponge filters, hang-on filters, side filters, and canister filters. The basic rule is to run a filter suited to the tank size and number of fish continuously, 24 hours a day.",
   "short": "A device that circulates water to strain waste and house beneficial bacteria"
  },
  "finrot": {
   "aliases": [
    "tail disease",
    "split tail",
    "fin decay",
    "tail rot"
   ],
   "detail": "It occurs when wounds form from deteriorating water quality, fighting, or biting. Change the water to keep it clean, quarantine and observe, and if it keeps spreading, treat with medication.",
   "short": "A symptom where fin tips become whitely cloudy and split"
  },
  "flakes": {
   "aliases": [
    "flake food",
    "sheet food",
    "floating food",
    "flakes (floating)"
   ],
   "detail": "The most common staple food, in thin sheet-like flakes that float on the water. Pinch off only a tiny amount with your fingertips, give only as much as will be eaten within 1-2 minutes, and siphon up any leftovers.",
   "short": "Basic food in thin flakes that float on the water"
  },
  "fry": {
   "aliases": [
    "baby fish",
    "young fish",
    "juvenile fish",
    "fry stage"
   ],
   "detail": "Fry are small and especially vulnerable to temperature and water-quality changes. In a fry tank, give small food little and often, and cover the filter intake with mesh so they are not sucked in.",
   "short": "Newly born young fish"
  },
  "hang_filter": {
   "aliases": [
    "hang-on filter unit",
    "hanging filter",
    "hang-on-back filter",
    "external hang-on"
   ],
   "detail": "A filter hung on the upper back of the tank, with ample space for filter media. Water falling into the tank makes a water sound, and care is needed so small fish or fry are not sucked into the intake that draws in water.",
   "short": "A filter hung on the top of the tank that filters through a falling sheet of water"
  },
  "hardness": {
   "aliases": [
    "water hardness level",
    "hard water",
    "soft water",
    "GH",
    "KH",
    "hardness of water"
   ],
   "detail": "Water with many minerals is called 'hard water' and water with few is 'soft water'. Most tropical fish live well in moderate water, but some species, such as cardinal tetras and discus, prefer soft, acidic water.",
   "short": "The amount of minerals such as calcium and magnesium in the water"
  },
  "heater": {
   "aliases": [
    "heating device",
    "heating wire",
    "temperature controller",
    "aquarium heater"
   ],
   "detail": "Tropical fish are usually kept at 24-28°C. If the water level drops and the top of the heater is exposed it can overheat, so always keep it submerged and check the temperature with a thermometer.",
   "short": "A device that keeps tank water warm"
  },
  "ich": {
   "aliases": [
    "ich parasite",
    "white spot",
    "white spot disease",
    "white spots"
   ],
   "detail": "It commonly occurs with sudden temperature changes, introducing new fish, or deteriorating water quality. If white spots appear, quarantine immediately and follow the recommended treatment steps, such as gradually raising the temperature. Always use medication exactly as stated on the label.",
   "short": "A common parasitic disease where white spots about 1 mm appear on the body"
  },
  "light": {
   "aliases": [
    "lamp",
    "lighting",
    "aquarium light",
    "tank light"
   ],
   "detail": "Keeping it on about 6-8 hours a day helps plants grow well. Leaving it on too long makes algae likely, so using a timer is convenient.",
   "short": "Light that brightens the tank and grows aquatic plants"
  },
  "livebearer": {
   "aliases": [
    "live-bearing fish",
    "ovoviviparous fish",
    "fish that give birth",
    "fish that bear fry"
   ],
   "detail": "Guppies, mollies, platies, and swordtails are representative examples. When the dark spot (gravid spot) near the anus on the female's belly darkens, birth may be near.",
   "short": "Fish that give birth directly to fry rather than eggs"
  },
  "lumi_meal": {
   "aliases": [
    "Lumi food",
    "Lumi feeding",
    "feeding Lumi",
    "Lumi"
   ],
   "detail": "Lumi is not a fish in a tank but a lizard (crested gecko) kept together with the family. In Kiabokka, Lumi's meals are recorded separately under the 'Lumi' item, and the home screen's 'Lumi meal' shows the last date food was given.",
   "short": "A Kiabokka record of food given to the lizard Lumi"
  },
  "med_bath": {
   "aliases": [
    "medicated bathing",
    "medication bath",
    "medicated dip",
    "medicine bath"
   ],
   "detail": "A method of treating by dissolving medication in a quarantine tank. Always follow the product label for medication type, concentration, and time, and after treatment ends, filter out remaining medication with activated carbon.",
   "short": "A treatment in which fish are soaked for a set time in water with medication dissolved in it"
  },
  "nitrate": {
   "aliases": [
    "NO3",
    "nitrate (NO3)",
    "nitric acid"
   ],
   "detail": "When filtration is working well, nitrite is converted into nitrate. Its toxicity is low, but if it builds up algae grows and fish health worsens, so dilute and remove it with water changes. Tanks with plants use nitrate as nutrients.",
   "short": "Pollutants in their final converted form, a relatively less toxic substance"
  },
  "nitrite": {
   "aliases": [
    "NO2",
    "nitrite salt",
    "nitrite (NO2)"
   ],
   "detail": "Beneficial bacteria that consume ammonia convert it into nitrite. Nitrite enters the fish's blood and prevents it from carrying oxygen, so a stable tank should test at 0.",
   "short": "Ammonia converted one step, still a toxic substance"
  },
  "overfeed": {
   "aliases": [
    "overfeeding caution",
    "eating a lot",
    "full belly",
    "too much food",
    "excessive feeding"
   ],
   "detail": "Fish often try to eat more even when full. Overfeeding bloats the belly (fullness, dropsy) and increases leftover food and waste, quickly worsening water quality. Feed only as much as will be eaten within 2-3 minutes, 1-2 times a day.",
   "short": "Eating more than needed"
  },
  "overstock": {
   "aliases": [
    "too many fish",
    "overstocked keeping",
    "density",
    "put in too many"
   ],
   "detail": "With many fish, waste and food debris build up quickly, water quality collapses, and fighting increases. Keep an appropriate number based on the tank size (ja) and the adult size of the species.",
   "short": "Having too many fish for the tank size"
  },
  "pellet": {
   "aliases": [
    "pellets",
    "fish food",
    "sinking food",
    "granule food",
    "sinking-type food"
   ],
   "detail": "Food made in small bead or stick shapes. There are types that float (floating) and types that sink (sinking). Bottom-feeding species and corydoras and catfish eat sinking food well.",
   "short": "Food made in small granule form"
  },
  "ph": {
   "aliases": [
    "pH value",
    "pee-aitch",
    "acidity"
   ],
   "detail": "7 is neutral; below 7 is acidic and above 7 is alkaline. Tap water is mostly close to neutral. Preferred pH differs by species, so do not change it suddenly; adjust gradually in the new tank.",
   "short": "A number (0-14) indicating how acidic or alkaline the water is"
  },
  "plants": {
   "aliases": [
    "water plants",
    "tank plants",
    "aquatic plant",
    "aquarium plants"
   ],
   "detail": "They give fish hiding places and a sense of security, and absorb nitrate as nutrients. Beginners should start with easy-to-care-for species (anacharis, hornwort, etc.).",
   "short": "Water plants that grow inside the tank"
  },
  "quarantine": {
   "aliases": [
    "quarantine tank",
    "keeping separately",
    "quarantining",
    "separation"
   ],
   "detail": "Separating them from other fish and the tank prevents contagion and aids recovery. A quarantine tank may be small, but filtration and temperature maintenance are essential. It is also safe to quarantine and observe newly brought fish for a few days.",
   "short": "Keeping fish suspected of disease or newly arrived fish in a separate tank"
  },
  "salinity": {
   "aliases": [
    "specific gravity",
    "salt level",
    "saltiness",
    "hydrometer",
    "salinity level",
    "seawater specific gravity"
   ],
   "detail": "In a saltwater tank, dissolve marine salt as in seawater to adjust specific gravity to about 1.020-1.025. Check with a hydrometer or refractometer, and top off water because specific gravity rises as water evaporates.",
   "short": "How salty the water in a saltwater tank is"
  },
  "salt_bath": {
   "aliases": [
    "salt",
    "sea salt",
    "salt bathing",
    "salt dip"
   ],
   "detail": "It helps with osmosis, but some creatures are sensitive to salt, such as shrimp, snails, plants, and catfish. Follow expert or product instructions for concentration and time, and use only iodine-free sea salt.",
   "short": "A treatment in which fish are soaked in sea salt dissolved to the right concentration"
  },
  "side_filter": {
   "aliases": [
    "side-filter",
    "side filtration",
    "slim filter"
   ],
   "detail": "A filter mounted on the inside side wall of the tank; it draws in water, passes it through filter media, and sprays it back out. If the outflow is strong, slender species and fry become exhausted.",
   "short": "A filter attached to one side of the tank that circulates water"
  },
  "siphon": {
   "aliases": [
    "suction cleaner",
    "water changer",
    "siphon cleaner",
    "cleaner",
    "siphon cleaning"
   ],
   "detail": "During water changes, sweep the bottom to suck out dirty water. It also removes debris trapped between gravel, making tank cleaning easier.",
   "short": "A tool that sucks up waste and leftover food from the bottom"
  },
  "spawning": {
   "aliases": [
    "laying eggs",
    "egg laying",
    "to spawn"
   ],
   "detail": "Egg-laying species lay eggs and attach them to plants or spawning mops. After eggs are laid, separate them from the parents so fry are not eaten by other fish.",
   "short": "Fish laying eggs"
  },
  "sponge_filter": {
   "aliases": [
    "sponge-filter",
    "sponge filter unit",
    "sponge filtration",
    "internal filter",
    "sponge-type filter"
   ],
   "detail": "A very common filter used widely from small tanks up. Beneficial bacteria settle in the sponge, so when cleaning, rinse by gently squeezing it in tank water, not tap water.",
   "short": "A small filter placed in the water that strains through a sponge and releases air"
  },
  "substrate": {
   "aliases": [
    "bottom sand",
    "gravel",
    "aqua soil",
    "sand",
    "tank bottom"
   ],
   "detail": "Gravel hardly changes water properties, while aqua soil produces mild acidity and nutrients, making it good for growing plants. Debris gets trapped between substrate, so siphon it periodically.",
   "short": "Sand, gravel, or soil spread on the tank bottom"
  },
  "swim_bladder": {
   "aliases": [
    "buoyancy problem",
    "flipping over",
    "swimming problem",
    "swim bladder problem"
   ],
   "detail": "The swim bladder (buoyancy sac) does not work properly, so the fish stands vertically or swims upside down. It can occur temporarily from overfeeding or constipation, so start with small feedings, fasting, and checking water quality.",
   "short": "A symptom where a fish cannot float or sink properly in the water"
  },
  "tank_size": {
   "aliases": [
    "ja",
    "1 ja",
    "2 ja",
    "tank dimensions",
    "aquarium size",
    "how many ja"
   ],
   "detail": "A 1 ja (about 30 cm) tank usually holds 20-30 L of water. Choose a tank to match the number and adult size of fish you will bring home to prevent overstocking.",
   "short": "A term for tank length in 'ja (about 30 cm)'"
  },
  "temp": {
   "aliases": [
    "water temperature",
    "temperature of water",
    "temperature",
    "thermometer"
   ],
   "detail": "The suitable temperature differs by species (tropical fish usually 24-28°C). If the temperature suddenly changes by 1-2°C or more, ich or shock becomes more likely. Check with a heater and thermometer, and match new water to a similar temperature during water changes and top-offs.",
   "short": "The temperature of the tank water"
  },
  "thermometer": {
   "aliases": [
    "temperature gauge",
    "water temperature meter",
    "water thermometer"
   ],
   "detail": "There are glass, digital, and sticker types. Check the temperature when the heater fails or seasons change to prevent ich and shock.",
   "short": "A tool that shows the temperature of the tank water"
  },
  "water_shock": {
   "aliases": [
    "shock",
    "water-change shock",
    "water quality shock",
    "temperature shock"
   ],
   "detail": "It commonly occurs with a 100% water change, a water change with cold water, or putting fish straight into a new tank. Fish may clamp their fins, sink to the bottom, or swim frantically.",
   "short": "The shock fish receive when temperature or water quality suddenly changes"
  },
  "water_test": {
   "aliases": [
    "water testing",
    "water quality test",
    "test kit",
    "test",
    "water quality measurement"
   ],
   "detail": "Check water conditions numerically with test strips or liquid reagents. In a new tank, use it to check whether cycling is complete; normally check about once a week.",
   "short": "A test measuring ammonia, nitrite, nitrate, and pH"
  },
  "water_topoff": {
   "aliases": [
    "topping up water",
    "top up water",
    "water top-up",
    "replenishing water",
    "top-off"
   ],
   "detail": "Unlike a water change, this only adds fresh water to make up for the level lowered by evaporation. Match the top-off water to a temperature similar to the tank and add dechlorinator before using it. In Kiabokka, top-offs and water changes are recorded separately.",
   "short": "Replenishing water that has evaporated"
  },
  "waterchange": {
   "aliases": [
    "changing water",
    "change the water",
    "water changing",
    "partial water change",
    "do a water change",
    "changing the water"
   ],
   "detail": "The most basic care for keeping water quality good by diluting waste and replenishing fresh water. Usually change 20-30% once a week; draw tap water in advance, add dechlorinator (water conditioner), match it to a temperature similar to the tank, then change it. Changing 100% at once can suddenly alter water quality and temperature and shock the fish.",
   "short": "Replacing 20-30% of the tank water with fresh water"
  }
 },
 "summary": {
  "species:triangleplaty": "Peaceful 3–5cm platy for 20L+ tanks and gentle small tankmates; judge pale fish by appetite and swimming, not color alone.",
  "species:waxplaty": "Peaceful 3–5cm platy that pairs well with guppies and mollies in 20L+; distinguish swollen dark bellies from overfeeding, dropsy, or pregnancy.",
  "species:mickeyplaty": "Peaceful schooling 3–5cm platy for 20L+, recognizable by three tail spots; keep extra females because males may chase them persistently.",
  "species:greenneon": "Peaceful but delicate 2.5–3.5cm tetra for 20L+; avoid aggressive tankmates and protect it from temperature swings and deteriorating water quality.",
  "species:rummynose": "Peaceful schooling tetra needing 6–8+ fish and 30L+; its red nose closely reflects water quality, so keep conditions stable.",
  "species:penguin": "Active tetra best in groups of 5–6+ in 30L+; it may nip long fins, especially slender tankmates like neon tetras.",
  "species:silvertip": "Small tetra whose males often chase each other; keep several together in 30L+ to spread disputes and choose delicate tankmates cautiously.",
  "species:blackwidow": "Hardy, active 4–6cm tetra for 30L+ with bold black markings; avoid tankmates with long, delicate fins that may be nipped.",
  "species:whiteskirt": "Peaceful schooling 4–6cm tetra for 30L+, a translucent silvery-white form of the black widow tetra with striking dark eyes.",
  "species:pristella": "Peaceful, hardy 3.5–4.5cm schooling tetra for 20L+, generally compatible with small fish and shrimp; its translucent body shows the spine.",
  "species:rosybarb": "Active schooling barb reaching 5–8cm in 40L+; avoid long-finned tankmates, and expect males to redden strongly when in breeding condition.",
  "species:pleco": "Peaceful but huge 30–40cm+ cleaner producing heavy waste; requires 120L+ and suits neither small-fish nor fry tanks.",
  "species:halfbeak": "Sensitive surface fish for wide 20L+ tanks; keep one male with calm tankmates, as beak-fighting and startling can break its beak.",
  "species:sajica": "Strongly territorial 8–12cm Central American cichlid for 60L+; provide rock or wood territories and avoid small tankmates, especially when spawning.",
  "species:zebrambuna": "Very territorial 8–12cm Malawi cichlid needing balanced groups, many rock hiding places, 60L+ or 100L+ for groups; unsuitable with small fish.",
  "species:yellowlab": "Relatively peaceful but territorial 8–12cm Malawi cichlid for 60L+; cramped tanks invite bullying injuries, so watch torn fins closely.",
  "species:bichir": "Predatory 25–35cm bottom fish for 100L+ with a secure lid; keep alone or only with similarly sized fish.",
  "species:neocaridina": "Peaceful 2–3cm wild shrimp for 10L+ planted tanks and small fish; mixing with cherry shrimp blends their colors over generations.",
  "species:applesnail": "Peaceful 3–5cm cleaning snail for 20L+ that may graze plants or coral; shell erosion suggests poor condition or calcium deficiency.",
  "species:hornnerite": "Peaceful 1.5–2.5cm algae-eating snail ideal for 10L+ planted tanks; it almost never breeds in freshwater, preventing snail overpopulation.",
  "species:nerite": "Peaceful 2–3cm algae-cleaning snail for 10L+; use a lid because it may climb out and lay eggs above water.",
  "species:yoyoloach": "Generally peaceful 8–12cm loach for 60L+ with a tight lid; it eats snails and small shrimp, so separate vulnerable shrimp.",
  "species:lemon": "Peaceful schooling tetra best in groups of 6+ in 30L+; healthy fish show increasingly vivid yellow body and fin coloration.",
  "species:bleedingheart": "Peaceful but larger 5–6cm tetra needing groups of 6+ and roomy 40L+ tanks; named for its red heart-shaped shoulder spot.",
  "species:blackphantom": "Tetra whose males display and mildly spar; groups of 6+ in 30L+ stay more stable, showcasing their large black dorsal fins.",
  "species:congo": "Active schooling African tetra reaching 6–8cm; provide 60L+ and larger tankmates, with males showing blue sheen and flowing fins.",
  "species:silverdollar": "Peaceful large schooling fish reaching 12–15cm in 150L+; it heavily grazes live plants, so use artificial plants and rocks instead.",
  "species:ranchu": "Peaceful, slow-swimming 8–12cm goldfish for 60L+; do not house with fast fish that can outcompete or harass it.",
  "species:comet": "Fast, long-tailed goldfish growing 20–30cm and needing 60L+ of open swimming space; house only with similarly sized, active fish.",
  "species:pearlgourami": "Peaceful but sizable 8–12cm gourami for 60L+, best kept singly or as a pair in a spacious tank.",
  "species:threespot": "Peaceful 10–15cm gourami whose males can be territorial; provide 60L+ with hiding places to reduce conflict.",
  "species:kissinggourami": "Peaceful 15–25cm gourami needing 100L+; males may lock lips in contests, so ample space is essential.",
  "species:flowerhorn": "Highly aggressive 25–35cm hybrid cichlid requiring solitary housing in 150L+; guard against glass collisions and check local import or trade restrictions.",
  "species:severum": "Relatively peaceful 15–20cm South American cichlid for 150L+; cramped tanks cause territorial disputes and it may tear up plants.",
  "species:yellowtang": "Territorial 15–20cm marine tang for 120L+; avoid similar tangs and minimize stress, which can trigger marine white spot.",
  "species:emperor": "Territorial marine angelfish growing 30–40cm, needing 200L+ and expert care; keep singly or with large fish as colors change with age.",
  "species:coralbeauty": "Territorial 8–10cm dwarf marine angelfish for 80L+; may fight similar angels and nip corals in reef tanks.",
  "species:flameangel": "Territorial 8–10cm dwarf marine angelfish for 80L+ with vivid orange-red coloring; it may nip corals in reef tanks.",
  "species:mandarin": "Peaceful, slow 6–8cm marine fish for quiet 120L+ tanks with live rock; easily outcompeted for food and prone to starvation.",
  "species:royalgramma": "Peaceful 6–8cm marine fish for 60L+ that guards its hiding place; keep one, as conspecifics may fight.",
  "species:firefish": "Peaceful, timid 6–8cm marine goby for 60L+; never house with aggressive fish that will intimidate it.",
  "species:bluedevil": "Small but strongly territorial 5–7cm marine damselfish for 40L+; add last in larger tanks to reduce bullying of peaceful fish.",
  "species:pajama": "Peaceful nocturnal 6–8cm marine cardinalfish for 60L+, more stable in groups; its large mouth can swallow small prey whole.",
  "species:banggai": "Peaceful 5–7cm marine cardinalfish for 60L+, though breeding males guard territory; males famously mouthbrood the eggs.",
  "species:copperband": "Peaceful expert-level 15–20cm marine butterflyfish for 150L+ with live rock; its narrow mouth takes only small foods and may nip corals.",
  "species:heniochus": "Peaceful 15–20cm marine butterflyfish suited to groups in large 120L+ tanks, with bold stripes and a long banner-like dorsal fin.",
  "species:seahorse": "Slow, peaceful 10–20cm marine fish best in a dedicated 60L+ tank; fast tankmates steal food and feeding is difficult.",
  "species:lionfish": "Highly predatory 30–40cm marine fish requiring solitary 200L+ housing; small fish are prey and its spines demand extreme caution.",
  "species:clowntrigger": "Aggressive 30–50cm marine triggerfish with powerful teeth, requiring solitary housing in 300L+ and incompatible with most tankmates.",
  "species:chromis": "Peaceful schooling 5–7cm marine fish for 60L+, most stable in groups swimming around coral in marine tanks.",
  "species:sixline": "Small, active 6–8cm marine wrasse for 60L+ that eats small crustaceans; use caution with shrimp and tiny snails.",
  "species:foxface": "Peaceful 20–25cm marine rabbitfish for 150L+; handle carefully because its dorsal fin carries mild venom.",
  "species:valentini": "Curious 8–10cm marine puffer for 100L+ that may nip small invertebrates and corals, so reef placement needs care.",
  "species:watchman": "Peaceful 6–10cm bottom-dwelling marine goby for 60L+ that shelters in burrows and may pair with a tiger pistol shrimp.",
  "species:blenny": "Algae-grazing 10–13cm marine blenny for 80L+; peaceful with other fish but territorial toward fellow blennies.",
  "species:cleanershrimp": "Peaceful 4–6cm marine shrimp for 60L+ that cleans parasites and wounds from fish; avoid large predatory tankmates.",
  "species:peppermint": "Peaceful 3–5cm marine cleaning shrimp for 40L+ that scavenges algae and debris and is used against aiptasia.",
  "species:turbo": "Algae-eating marine snail reaching 3–5cm for 40L+; avoid housing with large crabs or predatory fish.",
  "species:hermit": "Peaceful 2–3cm marine hermit crab for 40L+ that scavenges bottom debris and moves into empty shells as it grows.",
  "species:anemone": "Expert-level bubble-tip anemone reaching 20–30cm in 100L+ with dedicated lighting; its tentacles can catch fish, though clownfish live with it symbiotically.",
  "species:pirami": "Active coldwater schooling fish reaching 8–15cm in 60L+, best with small stream-loving companions near the surface.",
  "species:galgyeoni": "Active coldwater schooling fish reaching 10–18cm in 60L+ with small companions; breeding males develop reddish nuptial coloration.",
  "species:chamgalgyeoni": "Active Korean-endemic coldwater fish reaching 10–16cm in 60L+, favoring clearer, faster upper-stream water than the dark chub.",
  "species:kkeuri": "Strongly predatory 15–30cm fish for 120L+; keep alone or only with similarly sized predators, as smaller fish become prey.",
  "species:gangjunchi": "Large predatory 20–45cm fish needing 150L+; it jumps readily and treats smaller fish as prey.",
  "species:salchi": "Active schooling fish reaching 8–15cm in 60L+; handle carefully because a sharp serrated edge sits behind its pelvic fins.",
  "species:beodeulchi": "Active coldwater riffle fish reaching 8–15cm in 60L+, needing oxygen-rich water and weakening when temperatures exceed 25°C.",
  "species:beodeulgae": "Active coldwater fish reaching 10–16cm in 60L+, with a thicker body and forked tail, from cold upper mountain streams.",
  "species:geumgangmochi": "Korean-endemic coldwater minnow reaching 7–12cm, needing flowing 45L+ water that stays cold even through summer.",
  "species:dongbeodeulgae": "Active coldwater minnow reaching 8–13cm in flowing 45L+ tanks; it tolerates low oxygen in slow, weedy water.",
  "species:yeonjunmochi": "Legally protected endangered Class II minnow reaching 6–11cm; unsuitable for keeping and intended for observation in nature only.",
  "species:bungeo": "Generally peaceful but sensitive wild crucian carp reaching 15–30cm in 120L+; keep with size- and temperature-matched native fish.",
  "species:tteokbungeo": "Introduced white crucian carp reaching 20–35cm in 120L+; generally peaceful but sensitive, and it may hybridize naturally with crucian carp.",
  "species:ingeo": "Large common carp exceeding 30–60cm, needing 200L+ or preferably a pond; it roots through the bottom while feeding.",
  "species:hyangeo": "Cultured carp variety reaching 30–50cm in 150L+; generally peaceful but sensitive, so match tankmates by size and temperature.",
  "species:nuchi": "Active coldwater barbel reaching 20–40cm in 120L+, with a long snout and one pair of barbels over fast gravel beds.",
  "species:chammaja": "Active coldwater barbel reaching 10–18cm in 60L+; note the sharp spine before its dorsal fin when handling.",
  "species:allangnuchi": "Active schooling barbel reaching 15–25cm in 90L+, distinguished from the barbel steed by scattered large and small flank blotches.",
  "species:eoreumchi": "Legally protected natural monument and endangered Class II fish reaching 20–30cm; unsuitable for keeping, observe only in nature.",
  "species:moraemuji": "Bottom-oriented gudgeon reaching 10–15cm in 60L+; it digs through substrate for food, so a sand bottom is essential.",
  "species:doenggyeongmochi": "Korean-endemic 6–9cm gudgeon for 30L+ group tanks, sensitive as wild fish and confined to clean riffle sand and gravel.",
  "species:moraejusa": "Endangered Class I Korean-endemic gudgeon reaching 7–10cm; legally protected, unsuitable for keeping, and observe only in nature.",
  "species:molgae": "Active Korean-endemic subspecies reaching 6–10cm in 30L+ group tanks, with large eyes and two dotted black flank lines.",
  "species:ginmolgae": "Active Korean-endemic subspecies reaching 7–9cm in 30L+ group tanks with similar companions, schooling in slow, plant-rich water.",
  "species:chammolgae": "Active gudgeon reaching 7–10cm in 30L+ group tanks, favoring calm mid-to-lower reaches and spawning over flowing sand.",
  "species:waemolgae": "Small, sensitive 4–6cm fish for quiet, plant-rich 20L+ group tanks; its Korean range is very restricted.",
  "species:chambungeo": "Active stone moroko reaching 6–11cm in flowing 45L+ tanks, feeding near the surface and attaching eggs to plants.",
  "species:dolgogi": "Active coldwater gudgeon reaching 8–13cm in flowing 45L+ tanks, hiding under rocks and marked by a thick black stripe.",
  "species:gamdolgogi": "Endangered Class I Korean-endemic shiner reaching 8–12cm; legally protected, unsuitable for keeping, and observe only in nature.",
  "species:ganeundolgogi": "Endangered Class II Korean-endemic slender shiner reaching 7–10cm; legally protected, unsuitable for keeping, and observe only in nature.",
  "species:swiri": "Korean-endemic coldwater dace reaching 10–18cm in 60L+; its turquoise-and-gold flank band requires cold riffle conditions.",
  "species:chamswiri": "Korean-endemic coldwater dace reaching 10–17cm in 60L+, separated from the splendid dace in 2015 with a bluer, narrower flank band.",
  "species:chamjunggogi": "Sensitive Korean-endemic subspecies reaching 8–14cm in flowing 45L+ tanks; females lay eggs inside freshwater mussels using an ovipositor.",
  "species:gaksibungeo": "Small Korean-endemic bitterling reaching 4–6cm in 20L+ group tanks; breeding males turn pink-purple and females lay eggs in mussels.",
  "species:huinjulnapjulgae": "Small sensitive bitterling reaching 4–6cm in 20L+ group tanks; breeding males show red-blue colors and eggs are laid in mussels.",
  "species:napjulgae": "Small sensitive bitterling reaching 4–7cm in 20L+ group tanks; breeding males show a clear blue line above the lateral line.",
  "species:kalnapjaru": "Korean-endemic bitterling reaching 7–11cm in flowing 45L+ tanks, with a flat body, long blade-like dorsal fin, and mussel spawning.",
  "species:napjaru": "Korean-endemic subspecies reaching 7–11cm in flowing 45L+ tanks; breeding males develop green, yellow, and red flank stripes.",
  "species:napjiri": "Deep-bodied bitterling reaching 7–12cm in flowing 45L+ tanks; breeding males show red fins with black edges.",
  "species:gasinapjiri": "Bitterling reaching 7–12cm in flowing 45L+ tanks, with sharp dorsal and anal fin spines and spawning near plants and mussels.",
  "species:julnapjaru": "Korean-endemic bitterling reaching 7–11cm in flowing 45L+ tanks, marked by a thick black stripe running to the tail.",
  "species:beodeulmaechi": "Sensitive bottom-oriented false gudgeon reaching 8–13cm in flowing 45L+ tanks, feeding on organic matter and aquatic insects.",
  "species:kkuguri": "Endangered Class II Korean-endemic gudgeon reaching 8–11cm; legally protected, unsuitable for keeping, and observe only in nature.",
  "species:dolsangeo": "Endangered Class II Korean-endemic gudgeon reaching 8–12cm; legally protected, unsuitable for keeping, and observe only in nature.",
  "species:huinsumaja": "Endangered Class I Korean-endemic gudgeon reaching 8–12cm; legally protected, unsuitable for keeping, and observe only in nature.",
  "species:azuredamsel": "A territorial beginner marine damselfish of 5–7 cm that may bully peaceful fish; use 40 L or more and add it last.",
  "species:baemjangeo": "A huge predatory migratory eel reaching 40–100 cm; needs 200 L or more, ideally a pond, and will eat smaller fish.",
  "species:beullugil": "A territorial invasive sunfish reaching 12–25 cm; provide hides and floor space, keep isolated, and never release or abandon it.",
  "species:bicolorblenny": "A beginner marine blenny reaching 8–10 cm, peaceful to others but territorial with fellow blennies; provide 60 L or more.",
  "species:bicolordottyback": "A strongly territorial beginner marine dottyback of 6–8 cm that may bully peaceful fish; provide 60 L or more of saltwater.",
  "species:bingeo": "An active migratory pond smelt of 8–15 cm needing 60 L or more; its plankton diet makes aquarium keeping quite difficult.",
  "species:blackaxilchromis": "A peaceful beginner marine schooling fish reaching 6–8 cm; keep a group in a saltwater tank of 60 L or more.",
  "species:bronzecory": "A peaceful beginner bottom fish reaching 5–7 cm; keep a group in 30 L or more for a stable, settled shoal.",
  "species:buanjonggae": "A legally protected Korean-endemic loach of 7–12 cm with a very narrow range; unsuitable for aquariums and for nature observation only.",
  "species:chamdukjeonggae": "A sensitive coldwater sculpin reaching 10–15 cm from northern streams; keep in 60 L or more with matched native companions.",
  "species:chamjonggae": "A sensitive Korean-endemic coldwater loach of 7–12 cm; keep in 45 L or more with current and size-matched native species.",
  "species:cleanerwrasse": "A peaceful marine cleaner wrasse reaching 8–12 cm; provide 100 L or more with larger fish, or it may struggle to feed.",
  "species:clownpleco": "A peaceful small beginner pleco reaching 8–10 cm; provide 60 L or more, noting it can be sensitive about territory.",
  "species:daehwangeo": "An active migratory redfin reaching 15–30 cm; provide 120 L or more and keep with similar cool-water, current-loving schooling fish.",
  "species:daenonggaengi": "A predatory bottom catfish reaching 20–35 cm; keep in 120 L or more alone or only with similarly sized predators.",
  "species:daeryukjonggae": "A sensitive coldwater bottom loach reaching 8–13 cm; provide 45 L or more with flowing water and size-matched native companions.",
  "species:daeryuksongsari": "A peaceful but sensitive little medaka of 3–4 cm; keep a small group in 20 L or more with matched native fish.",
  "species:desjardinitang": "A generally peaceful marine sailfin tang reaching 30–40 cm; needs 300 L or more and may fight other tangs when grown.",
  "species:deureongheori": "A huge snake-like air-breathing predator reaching 40–80 cm; needs 200 L or more, ideally a pond, without smaller tankmates.",
  "species:diamondgoby": "A peaceful beginner marine bottom fish reaching 10–15 cm that sifts sand; provide 80 L or more and a tight lid against jumping.",
  "species:dongjagae": "A predatory bottom catfish reaching 15–25 cm; provide 90 L or more, avoid smaller fish, and beware its painful pectoral spines.",
  "species:dongsari": "A territorial Korean-endemic bottom sleeper reaching 12–18 cm; provide 60 L or more with hiding places and ample floor space.",
  "species:dujulmangduk": "A peaceful but sensitive brackish bottom goby of 6–10 cm; keep a group in 30 L or more with matched companions.",
  "species:dukjeonggae": "A legally protected Korean-endemic coldwater sculpin of 10–15 cm; unsuitable for aquariums and intended for nature observation only.",
  "species:engineergoby": "A peaceful beginner marine goby reaching 15–30 cm that digs burrows in pairs; provide a saltwater tank of 120 L or more.",
  "species:eollukdongsari": "A territorial Korean-endemic bottom sleeper reaching 12–18 cm hiding among rocks; give 60 L or more with hides and floor space.",
  "species:eolluksaekomikkuri": "A strictly protected Korean-endemic riffle loach of 10–15 cm found only in the Nakdong River; unsuitable for aquariums, observe in nature only.",
  "species:euneo": "An active migratory ayu reaching 12–25 cm that grazes algae from riffle rocks; keep in 90 L or more, noting its one-year lifespan.",
  "species:filefish": "A peaceful marine filefish reaching 8–10 cm that eats aiptasia but may nip mushroom anemones and corals; provide 80 L or more.",
  "species:flamehawkfish": "A generally peaceful beginner marine hawkfish reaching 8–10 cm that eats shrimp; provide 60 L or more and a lid against jumping.",
  "species:galmunmangduk": "A peaceful but sensitive bottom goby of 5–8 cm; keep a group in 30 L or more with matched native species.",
  "species:gamulchi": "A huge air-breathing predator reaching 30–70 cm; needs 200 L or more, ideally a pond, and can jump, so cover the tank.",
  "species:gasigogi": "A legally protected coldwater stickleback of 5–8 cm whose males build nests; unsuitable for aquariums and for nature observation only.",
  "species:gasungeo": "An active migratory mullet reaching 30–60 cm moving between estuaries and fresh water; provide 200 L or more, ideally a pond.",
  "species:geomjeongmangduk": "A peaceful but sensitive estuarine bottom goby of 6–10 cm; keep a group in 30 L or more, ideally brackish.",
  "species:gireumjonggae": "A sensitive Korean-endemic coldwater loach of 7–12 cm; provide 45 L or more with flowing water and similarly matched native companions.",
  "species:glowlight": "A peaceful beginner schooling tetra of 3–4 cm; keep six or more in 30 L or more for a stable group.",
  "species:gondeulmaegi": "An active coldwater char reaching 25–50 cm from cold riffle streams; provide a large tank of 150 L or more.",
  "species:handukjeonggae": "A legally protected coldwater sculpin of 10–15 cm mainly from east-coast streams; unsuitable for aquariums, observe in nature only.",
  "species:hillstreamloach": "A peaceful but territorial algae-grazing loach of 5–7 cm; provide 60 L or more with flow and a broad rocky bottom.",
  "species:hongsongeo": "An active coldwater char reaching 25–60 cm, some moving between sea and rivers; needs 200 L or more, ideally a pond.",
  "species:hwangbok": "A predatory migratory puffer reaching 20–30 cm in 120 L or more; it carries tetrodotoxin, so never handle it casually.",
  "species:hwangeo": "An active migratory dace reaching 15–30 cm; give 120 L or more of cool, brackish-tolerant water and similar schooling companions.",
  "species:jagasari": "A sensitive Korean-endemic torrent catfish of 8–13 cm hiding under riffle rocks; give 45 L or more with flow, beware venomous spines.",
  "species:jankasigogi": "An active Korean-endemic coldwater stickleback of 5–8 cm; keep a group in 30 L or more with similar small schooling fish.",
  "species:jeomjuljonggae": "A sensitive Korean-endemic coldwater loach of 6–10 cm; keep a group in 30 L or more with matched native species.",
  "species:jomgugulchi": "A peaceful but sensitive tiny sleeper of 4–6 cm that likes plants; keep a small group in 20 L or more.",
  "species:jomsusuchi": "A strictly protected Korean-endemic loach of only 4–6 cm with an extremely narrow range; unsuitable for aquariums, observe in nature only.",
  "species:jonggae": "A sensitive coldwater loach of 7–11 cm that burrows among gravel; keep in 45 L or more with current and matched natives.",
  "species:keunipbaeseu": "A large invasive predator reaching 25–50 cm that devastates native fish; keep only in isolation and never release or abandon it.",
  "species:keunkasigogi": "An active coldwater stickleback of 6–9 cm whose males nest and guard fry; keep a group in 30 L or more.",
  "species:kkeokjeogi": "A legally protected territorial perch of 10–15 cm; unsuitable for aquariums and intended for nature observation only.",
  "species:kkeokji": "A territorial Korean-endemic perch reaching 12–20 cm; give 60 L or more with hiding places and a spacious bottom area.",
  "species:kkotchidongjagae": "A strictly protected Korean-endemic nocturnal catfish of 8–10 cm; unsuitable for aquariums and intended for nature observation only.",
  "species:kkuukjeogu": "A peaceful but sensitive migratory goby of 6–10 cm from lower-river gravel and sand; keep a group in 30 L or more.",
  "species:lyretailanthias": "A peaceful marine schooling anthias reaching 10–15 cm; keep one male with several females in 150 L or more.",
  "species:maegi": "A large nocturnal predator reaching 30–60 cm; provide 200 L or more, ideally a pond, and never keep with smaller fish.",
  "species:maroonclown": "A strongly territorial marine clownfish reaching 10–15 cm guarding its anemone; provide 80 L or more and avoid other clownfish.",
  "species:melanuruswrasse": "A marine wrasse reaching 10–13 cm that eats small crustaceans; use 100 L or more, avoid shrimp and snails, and fit a lid.",
  "species:midasblenny": "A peaceful beginner marine blenny reaching 10–13 cm that guards its shelter; provide a saltwater tank of 80 L or more.",
  "species:mihoujonggae": "A strictly protected Korean-endemic loach of 7–12 cm from shallow sandy riffles; unsuitable for aquariums and for nature observation only.",
  "species:mikkuraji": "A generally peaceful bottom loach reaching 12–20 cm; keep in 60 L or more with size- and temperature-matched native species.",
  "species:mikkuri": "A peaceful pond loach reaching 10–18 cm that gulps air at the surface; keep in 60 L or more with matched native fish.",
  "species:minmulgeomjeongmangduk": "A peaceful but sensitive goby of 6–10 cm that readily enters fresh water; keep a group in 30 L or more.",
  "species:mireo": "A peaceful but sensitive coldwater goby of 5–8 cm with a short one-to-two-year lifespan; keep a group in 30 L or more.",
  "species:miyugi": "A predatory Korean-endemic catfish reaching 20–35 cm from clear, fast streams; keep in 120 L or more without smaller tankmates.",
  "species:mochimangduk": "A tiny sensitive goby of 3–5 cm from estuary mudflats and brackish pools; keep a small group in 20 L or more, brackish preferred.",
  "species:mujigaesongeo": "An active introduced coldwater trout reaching 30–60 cm; needs 200 L or more, ideally a pond, with cold, highly oxygenated water.",
  "species:munjeolmangduk": "A large estuarine goby reaching 12–20 cm; provide 60 L or more, with brackish or marine keeping as the standard.",
  "species:mutaejangeo": "A legally protected giant migratory eel reaching 60–150 cm; unsuitable for aquariums and intended for nature observation only.",
  "species:nambangdongsari": "A strictly protected territorial sleeper of 10–16 cm from southern-coast streams only; unsuitable for aquariums, observe in nature only.",
  "species:neonbluegoby": "A tiny peaceful beginner marine goby of 4–5 cm that cleans other fish; keep in a saltwater tank of 40 L or more.",
  "species:nongeo": "A huge migratory predator reaching 40–90 cm; freshwater keeping is difficult, so provide 200 L or more of brackish-to-marine water.",
  "species:nunbulgae": "A strongly predatory 20–30 cm cyprinid needing 120 L or more; keep alone or only with similarly sized predators, never smaller fish.",
  "species:nundongjagae": "A predatory Korean-endemic bottom catfish reaching 15–25 cm; provide 90 L or more and never house it with smaller fish.",
  "species:onespotfoxface": "A peaceful marine foxface reaching 20–25 cm; provide 200 L or more and handle carefully, as its dorsal spines are mildly venomous.",
  "species:perculaclown": "A territorial beginner marine clownfish reaching 7–9 cm that pairs and guards its area; provide 60 L or more of saltwater.",
  "species:powderbluetang": "An active, territorial advanced marine tang reaching 20–25 cm; needs 300 L or more, may fight tangs, and is prone to white spot.",
  "species:purpledottyback": "A territorial beginner marine dottyback of 6–8 cm guarding its cave; keep only one per tank of 60 L or more.",
  "species:purplefirefish": "A peaceful, timid beginner marine firefish of 7–9 cm and strong jumper; use 60 L or more without aggressive tankmates.",
  "species:purpletang": "A somewhat territorial marine tang reaching 20–25 cm; provide 250 L or more and beware fighting with other tang species.",
  "species:saekomikkuri": "A sensitive Korean-endemic riffle loach reaching 10–16 cm; provide 60 L or more of cold water and matched native companions.",
  "species:sailfintang": "A generally peaceful marine tang reaching 30–40 cm; needs 300 L or more and may fight other tangs as it grows.",
  "species:sancheon-eo": "An active coldwater salmon reaching 20–50 cm from mountain streams; provide 150 L or more and keep water below about 18°C.",
  "species:sapphiredamsel": "A territorial beginner marine damselfish of 4–6 cm; generally manageable except in small tanks, so provide 40 L or more.",
  "species:sarugi": "An active coldwater grayling reaching 20–40 cm with a sail-like dorsal fin; keep in 120 L or more of cold water.",
  "species:scopastang": "A generally peaceful marine tang reaching 20–25 cm; provide 200 L or more and expect territorial disputes with other tangs.",
  "species:sleepergoby": "A peaceful beginner marine goby reaching 12–15 cm that sifts sand for food; provide 80 L or more and a lid against jumping.",
  "species:spottedmandarin": "An advanced, slow marine mandarin of 6–8 cm easily outcompeted for live food; needs 120 L or more with live rock, kept singly or paired.",
  "species:ssalmikkuri": "A tiny, sensitive coldwater loach of 5–8 cm with eight barbels; keep a group in 30 L or more with matched natives.",
  "species:sseugari": "An ambush predator reaching 20–35 cm; provide 120 L or more and keep alone or only with similarly sized predators.",
  "species:starryblenny": "A beginner algae-grazing marine blenny reaching 10–13 cm, peaceful except toward fellow blennies; provide 80 L or more of saltwater.",
  "species:sterbaicory": "A peaceful beginner bottom fish reaching 5–7 cm; keep a group in 40 L or more for stability and confidence.",
  "species:sungeo": "An active migratory mullet reaching 30–70 cm; needs 200 L or more, ideally a pond, with brackish or marine conditions as standard.",
  "species:susumikkuri": "A sensitive Korean-endemic coldwater loach of 6–9 cm that hides among gravel; keep a group in 30 L or more.",
  "species:tailspotblenny": "A small beginner marine blenny of 6–8 cm, peaceful to others but territorial with fellow blennies; provide 60 L or more.",
  "species:tominitang": "A generally peaceful algae-grazing marine tang reaching 12–15 cm; provide 200 L or more and expect disputes with other tangs.",
  "species:trilineatuscory": "A peaceful beginner bottom fish of 4–5 cm; keep a group in 30 L or more, as groups become more active.",
  "species:tunggari": "A sensitive Korean-endemic torrent catfish of 8–13 cm; provide 45 L or more with current, and beware its mildly venomous spines.",
  "species:tungsari": "A strictly protected Korean-endemic torrent catfish of 8–12 cm from part of the Geum River; unsuitable for aquariums, observe in nature only.",
  "species:yare": "An active, free-swimming coldwater cyprinid reaching 15–25 cm; keep a small group in 90 L or more with similar stream fish.",
  "species:yellowcoriswrasse": "A beginner marine wrasse reaching 8–10 cm that eats small crustaceans; use 80 L or more, avoid shrimp, and fit a lid.",
  "species:yellowtaildamsel": "A strongly territorial beginner marine damselfish of 4–6 cm that may bully peaceful fish; use 40 L or more and add it last.",
  "species:yeolmogeo": "A legally protected coldwater trout reaching 25–50 cm with designated natural-monument habitat; unsuitable for aquariums, observe in nature only.",
  "species:yeoneo": "A huge coldwater migratory salmon reaching 50–100 cm; needs 200 L or more, ideally a pond, and dies after spawning.",
  "plant:alternanthera-mini": "An intermediate background stem, usable as foreground accent, for high light with CO2 recommended; slow, and weak light enlarges green leaves.",
  "plant:alternanthera-reineckii": "An intermediate background stem for high light with CO2 recommended; needs iron, and weak light turns it green and bare below.",
  "plant:amazonsword": "A beginner midground rosette for medium light with no CO2 needed; root fertiliser helps, and iron or potassium shortage yellows leaves.",
  "plant:ammannia": "An advanced background stem needing high light and essential CO2 plus iron and soft water; high nitrate dulls its red colour.",
  "plant:anubias-barteri": "A beginner epiphyte for low light with no CO2 needed; large thick leaves suit bigger fish, reduce light if algae appears.",
  "plant:anubias-coffeefolia": "A beginner epiphyte for low light with no CO2 needed; brown new leaves turn green, but excess light invites algae.",
  "plant:anubias-congensis": "A beginner epiphyte for low light with no CO2 needed; long sturdy leaves suit large tanks, reduce light if algae forms.",
  "plant:anubias-lanceolata": "A beginner epiphyte for low light with no CO2 needed; long leaves grow slowly, and strong light encourages leaf algae.",
  "plant:anubias-nana": "A beginner epiphyte for low light with no CO2 needed; tough thick leaves resist nibbling, but algae coats them under excess light.",
  "plant:anubias-petite": "A beginner epiphyte for low light with no CO2 needed; the smallest anubias, slow growing and prone to algae on leaves.",
  "plant:aponogeton-ulvaceus": "An intermediate background rosette for medium light with no CO2 needed; may pause for dormancy, so leave the bulb to resprout.",
  "plant:azolla": "A beginner floating fern for medium light with no CO2 needed; reddens in good light but can multiply explosively, thin often.",
  "plant:bacopa-caroliniana": "A beginner background stem for medium light with no CO2 needed; sturdy and easy, though weak light sheds lower leaves.",
  "plant:bacopamonnieri": "A beginner background stem for medium light with no CO2 needed; tough and creeping, but insufficient light makes it leggy.",
  "plant:bananaplant": "An intermediate midground rosette for medium light with no CO2 needed; never bury its banana-like roots deeply or they will rot.",
  "plant:blyxajaponica": "An intermediate midground plant for high light with CO2 recommended; insufficient light or CO2 makes its fine leaves short and yellow.",
  "plant:bolbitis": "An intermediate epiphyte for medium light with CO2 recommended; flowing water keeps feathery leaves dense, organics invite algae.",
  "plant:buce-brownieghost": "An intermediate epiphyte for low light with no CO2 needed; very slow with metallic speckled leaves, so algae easily coats it.",
  "plant:buce-greenwavy": "An intermediate epiphyte for low light with no CO2 needed; bright wavy leaves grow slowly and may collect algae.",
  "plant:buce-kedagang": "An intermediate epiphyte for low light with no CO2 needed; compact round leaves grow slowly and attract algae or brush algae.",
  "plant:buce-minicatherine": "An intermediate epiphyte for low light with no CO2 needed; tiny leaves suit small tanks, but slow growth invites algae.",
  "plant:cabomba": "An intermediate background stem for medium light with CO2 recommended; strong flow breaks stems and scatters its delicate fan leaves.",
  "plant:ceratophyllum": "A beginner background or floating native plant for low light with no CO2 needed; rootless, fast, and useful fry shelter, thin regularly.",
  "plant:christmasmoss": "A beginner attached moss for medium light with no CO2 needed; weak light thins it, excessive light brings algae.",
  "plant:crinum": "An intermediate background rosette for medium light with no CO2 needed; slow and large, and fully burying the bulb may rot it.",
  "plant:cryptalbida": "An intermediate midground plant for medium light with no CO2 needed; keep water clean, as heat and organics melt leaves.",
  "plant:cryptbalansae": "An intermediate midground-to-background plant for medium light with no CO2 needed; long wavy leaves suit flowing water, beware crypt melt.",
  "plant:cryptbeckettii": "A beginner midground plant for low light with no CO2 needed; sturdy, though sudden water changes can melt its leaves.",
  "plant:cryptlutea": "A beginner midground plant for low light with no CO2 needed; hardy but slow, and leaves may melt after relocation.",
  "plant:cryptparva": "An intermediate foreground rosette for medium light with no CO2 needed; very slow growing and prone to crypt melt after moving.",
  "plant:cryptspiralis": "An intermediate midground-to-background plant for medium light with no CO2 needed; slow growing, and leaves may melt after moving.",
  "plant:cryptwendtibrown": "A beginner midground plant for low light with no CO2 needed; reddish-brown leaves melt after sudden water-quality changes, then regrow.",
  "plant:cryptwendtigreen": "A beginner midground plant for low light with no CO2 needed; expect crypt melt in a new tank, but roots survive.",
  "plant:cryptwendtitropica": "A beginner midground plant for low-to-medium light with no CO2 needed; watch for crypt melt after moving and potassium-related holes.",
  "plant:cubapearl": "An advanced foreground carpet needing high light and essential CO2; without both it grows upward and the dense carpet collapses.",
  "plant:didiplis": "An advanced background stem needing high light and essential CO2 in soft, cool water; mismatched conditions shed and melt leaves.",
  "plant:duckweed": "A beginner floating plant for low light with no CO2 needed; absorbs nitrate but multiplies explosively, so skim it often.",
  "plant:elatine": "An advanced foreground carpet for high light with CO2 recommended; keep water at or below 22°C, as warmth makes it melt.",
  "plant:flamemoss": "A beginner attached moss for medium light with no CO2 needed; upright flame-like growth is slow to shape.",
  "plant:frogbit": "A beginner floating plant for medium light with no CO2 needed; absorbs nitrate and shades below, so thin excess growth.",
  "plant:glosso": "An intermediate foreground carpet needing high light and essential CO2; trim once or twice weekly and watch for iron deficiency yellowing.",
  "plant:hairgrass": "A beginner foreground carpet for medium light with no CO2 needed; trim short regularly, as weak light makes it tall and sparse.",
  "plant:hydrilla": "A beginner background native plant for low light with no CO2 needed; extremely fast, so thin it and never discard into streams.",
  "plant:hydrocotyltrip": "A beginner creeping foreground plant for medium light with CO2 recommended; grows fast and can cover neighbours without frequent trimming.",
  "plant:hygro-corymbosa": "A beginner background stem for medium light with no CO2 needed; broad leaves fill space easily, yellowing may signal nitrogen shortage.",
  "plant:hygro-difformis": "A beginner background stem for medium light with no CO2 needed; feathery and very fast growing, so trim it frequently.",
  "plant:hygro-pinnatifida": "An intermediate background stem for medium light with CO2 recommended; weak light turns it green and leggy, losing reddish-brown colour.",
  "plant:hygro-polysperma": "A beginner background stem for medium light with no CO2 needed; grows very fast, so trim early and replant tops.",
  "plant:javafern": "A beginner epiphyte for low light with no CO2 needed; tough thick leaves resist nibbling, black spots signal light or water changes.",
  "plant:javafern-narrow": "A beginner epiphyte for low light with no CO2 needed; narrow wavy leaves grow slowly, black spots warn of changing conditions.",
  "plant:javafern-trident": "A beginner epiphyte for low light with no CO2 needed; three-forked leaves grow easily, black spots warn of changing conditions.",
  "plant:javafern-windelov": "A beginner epiphyte for low light with no CO2 needed; branched leaf tips look full, black spots signal water or light changes.",
  "plant:javamoss": "A beginner attached moss for low light with no CO2 needed; shelters shrimp and fry, but excess organics bring algae.",
  "plant:lagenandra": "An intermediate midground rosette for medium light with no CO2 needed; relocation shock may melt leaves, but the rhizome regrows.",
  "plant:lilaeopsis": "An intermediate foreground carpet for high light with CO2 recommended; shallow roots pull out easily, so disturb it little at first.",
  "plant:limnophila-aromatica": "An intermediate background stem for high light with CO2 recommended; weak light turns purple-red leaves green and growth sparse.",
  "plant:limnophila-sessiliflora": "A beginner background stem for medium light with no CO2 needed; fine stems dislike strong flow and may bend or float.",
  "plant:ludwigia-arcuata": "An intermediate background stem for high light with CO2 recommended; weak light turns orange-red new growth green and sparse.",
  "plant:ludwigia-repens": "A beginner background stem for medium light with no CO2 needed; good light deepens red tones, weak light turns it green.",
  "plant:ludwigia-superred": "An intermediate background stem for high light with CO2 recommended; low nitrate and iron intensify red, heat weakens it.",
  "plant:ludwigiamini": "An intermediate foreground accent for medium light with CO2 recommended; weak light turns it green and leggy instead of reddish.",
  "plant:marimo": "A beginner moss ball for low light with no CO2 needed; keep cool and roll occasionally, warmth above 26°C yellows it.",
  "plant:marsilea": "A beginner foreground carpet for medium light with no CO2 needed; weak light leaves single leaflets instead of clover-like leaves.",
  "plant:mayaca": "An intermediate background stem for medium light with CO2 recommended; avoid strong flow, which breaks its soft fine stems.",
  "plant:minihairgrass": "An intermediate foreground carpet for high light with CO2 recommended; shorter than regular hairgrass but slow, so patience is needed.",
  "plant:montecarlo": "An intermediate foreground carpet for high light with CO2 recommended; easier than dwarf baby tears, but trim regularly to maintain thickness.",
  "plant:nymphoides": "An intermediate floating plant for high light with CO2 recommended; needs nutrients and a large tank, weak light prevents flowering.",
  "plant:ottelia": "An advanced midground native plant needing high light with CO2 recommended; sensitive to changes, so use cultivated stock, never wild-collected plants.",
  "plant:ozelot": "A beginner midground rosette for medium light with no CO2 needed; weak light fades its spots, and holes signal potassium shortage.",
  "plant:pellia": "A beginner attached moss-like plant for low light with no CO2 needed; may melt after moving, preferring cool flowing water.",
  "plant:phoenixmoss": "An intermediate attached moss for medium light with CO2 recommended; slow and delicate, weak flow may lift or melt it.",
  "plant:pogostemon-erectus": "An intermediate background stem for high light with CO2 recommended; weak light makes it leggy and sparse, trim for density.",
  "plant:pogostemonhelferi": "An intermediate foreground rosette for medium light with CO2 recommended; insufficient light or CO2 shrinks leaves and melts the base.",
  "plant:potamogeton": "An intermediate background native plant for medium light with no CO2 needed; likes cool water and melts above about 26°C.",
  "plant:proserpinaca": "An advanced background stem for high light with CO2 recommended; cool soft water gives combed red leaves, warmth shrinks them.",
  "plant:pygmychain": "A beginner foreground carpet for medium light with no CO2 needed; plant shallowly and trim runners before they overrun boundaries.",
  "plant:redrootfloater": "An intermediate floating plant for high light with no CO2 needed; strong surface light keeps roots red, weak light turns them green.",
  "plant:redrubinsword": "A beginner midground rosette for medium light with no CO2 needed; stronger light and iron keep its red colour from turning green.",
  "plant:riccia": "An intermediate attached or floating moss for medium light with CO2 recommended; strongly buoyant, so secure it well or it floats up.",
  "plant:rosesword": "A beginner midground rosette for medium light with no CO2 needed; medium light and iron preserve the pink new leaves.",
  "plant:rotala-green": "A beginner background stem for medium light with no CO2 needed; stays green without red-colour demands, but weak light causes legginess.",
  "plant:rotala-hra": "An intermediate background stem for high light with CO2 recommended; without enough light its pink-orange colour reverts to green.",
  "plant:rotala-indica": "An intermediate background stem for high light with CO2 recommended; strong light turns tips pink to red, trim to maintain density.",
  "plant:rotala-macrandra": "An advanced background stem needing high light and essential CO2 plus iron and soft water; sensitive to water changes and heat.",
  "plant:rotala-rotundifolia": "A beginner background stem for medium light with no CO2 needed; trim often for thickness, as weak light sheds lower leaves.",
  "plant:rotala-wallichii": "An advanced background stem needing high light and essential CO2 plus soft water and iron; poor conditions shed leaves and melt it.",
  "plant:sagittaria": "A beginner foreground runner plant for medium light with no CO2 needed; weak light makes leaves grow tall and leggy.",
  "plant:salvinia-cucullata": "A beginner floating plant for medium light with no CO2 needed; absorbs nitrate, thin it before it covers the surface.",
  "plant:salvinia-natans": "A beginner floating native plant for medium light with no CO2 needed; absorbs nitrate but spreads fast, thin it and never release outdoors.",
  "plant:spikymoss": "A beginner attached moss for medium light with no CO2 needed; weak light thins growth and may allow algae.",
  "plant:staurogyne": "A beginner foreground plant for medium light with CO2 recommended but not required; sudden water changes can make leaves droop and melt.",
  "plant:tigerlotusgreen": "An intermediate midground lotus for medium light with no CO2 needed; remove floating leaves so submerged leaves do not decline.",
  "plant:tigerlotusred": "An intermediate midground lotus for medium light with no CO2 needed; trim surface leaves to keep submerged growth low and full.",
  "plant:trapa": "An intermediate floating native plant for high light with CO2 recommended; needs nutrients, thin it before it shades everything below.",
  "plant:utricularia": "An intermediate floating plant for high light with no CO2 needed; likes clean water, excess organics stunt its growth.",
  "plant:val-corkscrew": "A beginner background ribbon plant for medium light with no CO2 needed; spiral leaves are easy, trim runners and watch iron.",
  "plant:val-jungle": "A beginner background ribbon plant for medium light with no CO2 needed; leaves exceed a metre, so reserve it for large tanks.",
  "plant:val-nana": "A beginner background ribbon plant for medium light with no CO2 needed; finer and shorter for small tanks, trim excess runners.",
  "plant:val-spiralis": "A beginner background ribbon plant for medium light with no CO2 needed; fast runners need control, black melting may mean iron shortage.",
  "plant:vallisneria-natans": "A beginner background native ribbon plant for medium light with no CO2 needed; use cultivated stock and watch for iron shortage.",
  "plant:waterhyacinth": "A beginner floating plant for high light with no CO2 needed; very fast and large, never discard it into outdoor waterways.",
  "plant:waterlettuce": "A beginner floating plant for medium light with no CO2 needed; grows fast and can darken plants below, never discard into streams.",
  "plant:watersprite": "A beginner floating or background plant for medium light with no CO2 needed; fast nitrate absorber, keep humidity up with a lid.",
  "plant:weepingmoss": "An intermediate attached moss for medium light with CO2 recommended; insufficient light loses its drooping weeping shape.",
  "plant:willowmoss": "An intermediate attached moss for medium light with no CO2 needed; prefers cool flowing water and melts in prolonged warmth above 26°C."
 }
};
