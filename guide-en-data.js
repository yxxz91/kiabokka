// 키아보까 EN 도감 상세 본문 번역 (v86 1차)
// 1차 완료: 인기 TOP 50 어종(사진 캡션 포함) + 질병 20종 + 약품 48종 상세 본문, TOP 50 외 어종 210종 + 수초 105종 영어 한 줄 요약(summary).
// 2차 예정: 어종 나머지 210종 상세 본문, 수초 105종 상세 본문, 재료 49종, 기초 14, 용어 55 — 같은 구조로 species/plants/rocks/woods/substrates/basics/terms 키를 추가하면 된다.
// KO 원본 데이터(guide-data.js 등)는 건드리지 않으며, EN 모드 렌더링에서만 이 파일의 필드로 덮어쓴다.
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
     "note": "For intestinal parasites and white, stringy feces, the basic approach is to isolate the fish, fast it, and then use a dewormer."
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
    "② Temperature: Raise the temperature gradually into the 28–30°C range (by no more than 1–2°C per hour) to speed up the parasite's life cycle. At the same time, check the upper limit suitable for your tropical fish (usually 28–30°C) and watch for low oxygen; shrimp and cold-water species are sensitive to heat.",
    "③ Ich treatment: Follow the product label exactly for dose and dosing interval. In general, remove activated carbon and adsorptive filter media before dosing. These products can be fatal to shrimp, snails, plants, and other invertebrates, so always treat in quarantine.",
    "④ Water changes: In the quarantine tank, do a 30–50% partial water change and clean every 1–2 days, and after treatment use activated carbon to remove residual medication.",
    "⑤ Judging recovery: Keep observing for about 1 week after all the white spots have disappeared, and fish in other tanks should show no symptoms for 2–3 weeks before you consider them safe."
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
