/**
 * 画廊图片配置文件
 * 新增图片时：将文件放入 public/images/gallery/ 下，然后参照下方对象追加到 GALLERY_ITEMS 即可。
 */

export const GALLERY_CATEGORIES = [
  {
    id: 'all',
    label: { zh: '全部', 'zh-HK': '全部', en: 'All' }
  },
  {
    id: 'original-6',
    label: {
      zh: '原初系列「第六周目」',
      'zh-HK': '原初系列「第六周目」',
      en: 'Original Series「Sixth」'
    }
  },
  {
    id: 'original-4',
    label: {
      zh: '原初系列「第四周目」',
      'zh-HK': '原初系列「第四周目」',
      en: 'Original Series「Fourth」'
    }
  },
  {
    id: 'summerfestival-2025',
    label: {
      zh: '夏日祭「2025」',
      'zh-HK': '夏日祭「2025」',
      en: 'Summer Festival「2025」'
    }
  },
  {
    id: 'summerfestival-2023',
    label: {
      zh: '夏日祭「2023」',
      'zh-HK': '夏日祭「2023」',
      en: 'Summer Festival「2023」'
    }
  }
]

export const GALLERY_ITEMS = [
  {
    id: 'o6-hilltop-castle',
    src: '/images/gallery/original/sixth/01-hilltop-castle.webp',
    category: 'original-6',
    date: '2026',
    author: 'Ourmoe',
    title: {
      zh: '山巅城堡与白翼',
      'zh-HK': '山巔城堡與白翼',
      en: 'Hilltop Castle & White Wings'
    },
    description: {
      zh: '原初系列「第六周目」 · 晴空与信标光柱之下，静立于翠林山坡上的尖塔城堡。',
      'zh-HK': '原初系列「第六周目」 · 晴空與信標光柱之下，靜立於翠林山坡上的尖塔城堡。',
      en: 'Original Series「Sixth」 · A spired castle standing atop a wooded hill beneath clear skies and beacon beams.'
    }
  },
  {
    id: 'o6-valley-panorama',
    src: '/images/gallery/original/sixth/02-valley-panorama.webp',
    category: 'original-6',
    date: '2026',
    author: 'Ourmoe',
    title: {
      zh: '云涌千山 · 信标林立',
      'zh-HK': '雲湧千山 · 信標林立',
      en: 'Clouds Over the Valley'
    },
    description: {
      zh: '原初系列「第六周目」 · 翻涌的云层之下，多道信标光柱连接起山崖与谷地的城镇。',
      'zh-HK': '原初系列「第六周目」 · 翻湧的雲層之下，多道信標光柱連接起山崖與谷地的城鎮。',
      en: 'Original Series「Sixth」 · Beneath rolling clouds, beacon beams link the cliffside and valley towns.'
    }
  },
  {
    id: 'o6-golden-dawn',
    src: '/images/gallery/original/sixth/03-golden-dawn.webp',
    category: 'original-6',
    date: '2026',
    author: 'Ourmoe',
    title: {
      zh: '金色晨光 · 俯瞰聚落',
      'zh-HK': '金色晨光 · 俯瞰聚落',
      en: 'Golden Dawn Overlook'
    },
    description: {
      zh: '原初系列「第六周目」 · 破晓金光洒满远山与海面，信标静静守护着一方聚落。',
      'zh-HK': '原初系列「第六周目」 · 破曉金光灑滿遠山與海面，信標靜靜守護着一方聚落。',
      en: 'Original Series「Sixth」 · Morning light spills across distant hills and water while beacons watch over the settlement.'
    }
  },
  {
    id: 'o6-sakura-viaduct',
    src: '/images/gallery/original/sixth/04-sakura-viaduct.webp',
    category: 'original-6',
    date: '2026',
    author: 'Ourmoe',
    title: {
      zh: '樱林长桥与环形广场',
      'zh-HK': '櫻林長橋與環形廣場',
      en: 'Sakura Viaduct & Plaza'
    },
    description: {
      zh: '原初系列「第六周目」 · 高架长桥穿过翠谷与樱花林，与山脚下的环形广场遥相呼应。',
      'zh-HK': '原初系列「第六周目」 · 高架長橋穿過翠谷與櫻花林，與山腳下的環形廣場遙相呼應。',
      en: 'Original Series「Sixth」 · A grand viaduct stretches across green hills and cherry blossoms beside the circular plaza.'
    }
  },
  {
    id: 'o6-sunrise-archbridge',
    src: '/images/gallery/original/sixth/05-sunrise-archbridge.webp',
    category: 'original-6',
    date: '2026',
    author: 'Ourmoe',
    title: {
      zh: '朝阳拱桥',
      'zh-HK': '朝陽拱橋',
      en: 'Sunrise Arch Bridge'
    },
    description: {
      zh: '原初系列「第六周目」 · 阳光透过高耸石拱桥洒在草坡上，远处高塔静立山巅。',
      'zh-HK': '原初系列「第六周目」 · 陽光透過高聳石拱橋灑在草坡上，遠處高塔靜立山巔。',
      en: 'Original Series「Sixth」 · Sunlight filters through the towering stone arch bridge toward the distant peak tower.'
    }
  },
  {
    id: 'o6-misty-pavilion',
    src: '/images/gallery/original/sixth/06-misty-pavilion.webp',
    category: 'original-6',
    date: '2026',
    author: 'Ourmoe',
    title: {
      zh: '雾锁山亭',
      'zh-HK': '霧鎖山亭',
      en: 'Misty Hilltop Pavilion'
    },
    description: {
      zh: '原初系列「第六周目」 · 清晨薄雾漫过山谷，长桥与樱花树梢若隐若现。',
      'zh-HK': '原初系列「第六周目」 · 清晨薄霧漫過山谷，長橋與櫻花樹梢若隱若現。',
      en: 'Original Series「Sixth」 · Morning fog blankets the valley, veiling the viaduct and cherry blossom treetops.'
    }
  },
  {
    id: 'o6-aurora-night',
    src: '/images/gallery/original/sixth/07-aurora-night.webp',
    category: 'original-6',
    date: '2026',
    author: 'Ourmoe',
    title: {
      zh: '极光云雾下的樱花山顶',
      'zh-HK': '極光雲霧下的櫻花山頂',
      en: 'Aurora Over Sakura Peak'
    },
    description: {
      zh: '原初系列「第六周目」 · 夜幕极光与低垂云雾环绕着点亮灯火的山顶樱花庭院。',
      'zh-HK': '原初系列「第六周目」 · 夜幕極光與低垂雲霧環繞着點亮燈火的山頂櫻花庭院。',
      en: 'Original Series「Sixth」 · Soft aurora and drifting mist wrap around the lantern-lit sakura hilltop.'
    }
  },
  {
    id: 'o6-twilight-beacons',
    src: '/images/gallery/original/sixth/08-twilight-beacons.webp',
    category: 'original-6',
    date: '2026',
    author: 'Ourmoe',
    title: {
      zh: '暮色信标',
      'zh-HK': '暮色信標',
      en: 'Twilight Beacons'
    },
    description: {
      zh: '原初系列「第六周目」 · 日落余晖染红云边，彩色的信标光束划破渐暗的暮色。',
      'zh-HK': '原初系列「第六周目」 · 日落餘暉染紅雲邊，彩色的信標光束劃破漸暗的暮色。',
      en: 'Original Series「Sixth」 · Sunset hues tint the clouds as colorful beacon beams pierce the gathering dusk.'
    }
  },
  {
    id: 'o6-pond-cottage-night',
    src: '/images/gallery/original/sixth/09-pond-cottage-night.webp',
    category: 'original-6',
    date: '2026',
    author: 'Ourmoe',
    title: {
      zh: '池畔灯影 · 夜色一隅',
      'zh-HK': '池畔燈影 · 夜色一隅',
      en: 'Lanterns by the Pond'
    },
    description: {
      zh: '原初系列「第六周目」 · 温暖的灯笼映照水面，竹林与小屋构成宁静的夜晚角落。',
      'zh-HK': '原初系列「第六周目」 · 溫暖的燈籠映照水面，竹林與小屋構成寧靜的夜晚角落。',
      en: 'Original Series「Sixth」 · Warm lanterns reflect on the pond beside bamboo and a cozy stone shelter at night.'
    }
  },
  {
    id: 'o6-friends-stack',
    src: '/images/gallery/original/sixth/10-friends-stack.webp',
    category: 'original-6',
    date: '2026',
    author: 'Ourmoe',
    title: {
      zh: '阳光下的欢乐叠叠乐',
      'zh-HK': '陽光下的歡樂疊疊樂',
      en: 'Sunny Day Tower of Friends'
    },
    description: {
      zh: '原初系列「第六周目」 · 穿好钻石装备的小伙伴们在山坡木阶旁留下搞怪瞬间。',
      'zh-HK': '原初系列「第六周目」 · 穿好鑽石裝備的小夥伴們在山坡木階旁留下搞怪瞬間。',
      en: 'Original Series「Sixth」 · Diamond-clad friends striking a playful stack pose beside the wooden hillside stairs.'
    }
  },
  {
    id: 'o6-sunset-jump',
    src: '/images/gallery/original/sixth/11-sunset-jump.webp',
    category: 'original-6',
    date: '2026',
    author: 'Ourmoe',
    title: {
      zh: '夕阳起跳 · 旅途留念',
      'zh-HK': '夕陽起跳 · 旅途留念',
      en: 'Sunset Leap'
    },
    description: {
      zh: '原初系列「第六周目」 · 迎着落日余晖一起跃起的瞬间，致我们共同走过的旅途。',
      'zh-HK': '原初系列「第六周目」 · 迎着落日餘暉一起躍起的瞬間，致我們共同走過的旅途。',
      en: 'Original Series「Sixth」 · Leaping together against the setting sun — to the journey we shared.'
    }
  },
  {
    id: 'sf2025-shrine-statue',
    src: '/images/gallery/summerfestival/2025/01-shrine-statue.webp',
    category: 'summerfestival-2025',
    date: '2025-08',
    author: 'Losenone',
    title: {
      zh: '樱花神社与 Q 版雕像',
      'zh-HK': '櫻花神社與 Q 版雕像',
      en: 'Sakura Shrine & Chibi Statue'
    },
    description: {
      zh: '夏日祭「2025」 · 盛开的樱花与竹林旁，静立在神社门前的可爱雕像。',
      'zh-HK': '夏日祭「2025」 · 盛開的櫻花與竹林旁，靜立在神社門前的可愛雕像。',
      en: 'Summer Festival「2025」 · A cute statue standing before the shrine framed by cherry blossoms and bamboo.'
    }
  },
  {
    id: 'sf2025-festival-market',
    src: '/images/gallery/summerfestival/2025/02-festival-market.webp',
    category: 'summerfestival-2025',
    date: '2025-08',
    author: 'Losenone',
    title: {
      zh: '夏日祭市集',
      'zh-HK': '夏日祭市集',
      en: 'Festival Market'
    },
    description: {
      zh: '夏日祭「2025」 · 阳光洒落在错落的红白帐篷摊位与欧式街角之间。',
      'zh-HK': '夏日祭「2025」 · 陽光灑落在錯落的紅白帳篷攤位與歐式街角之間。',
      en: 'Summer Festival「2025」 · Warm sunlight fills the lively market stalls tucked among festive town buildings.'
    }
  },
  {
    id: 'sf2025-camel-parade',
    src: '/images/gallery/summerfestival/2025/03-camel-parade.webp',
    category: 'summerfestival-2025',
    date: '2025-08',
    author: 'Losenone',
    title: {
      zh: '驼队游行',
      'zh-HK': '駝隊遊行',
      en: 'Camel & Llama Parade'
    },
    description: {
      zh: '夏日祭「2025」 · 彩旗飘扬的街道上，小伙伴们骑着骆驼与羊驼排成一队出发。',
      'zh-HK': '夏日祭「2025」 · 彩旗飄揚的街道上，小夥伴們騎着駱駝與羊駝排成一隊出發。',
      en: 'Summer Festival「2025」 · Friends parading down the banner-lined street on camels and llamas.'
    }
  },
  {
    id: 'sf2025-reception-hall',
    src: '/images/gallery/summerfestival/2025/04-reception-hall.webp',
    category: 'summerfestival-2025',
    date: '2025-08',
    author: 'Losenone',
    title: {
      zh: '会场一隅 · 花幕与钟铃',
      'zh-HK': '會場一隅 · 花幕與鐘鈴',
      en: 'Festival Hall Corner'
    },
    description: {
      zh: '夏日祭「2025」 · 阳光穿过窗棂，落在樱花挂饰与红白地毯之上。',
      'zh-HK': '夏日祭「2025」 · 陽光穿過窗欞，落在櫻花掛飾與紅白地毯之上。',
      en: 'Summer Festival「2025」 · Sunlight pours through the lattice window onto sakura banners and checkered tiles.'
    }
  },
  {
    id: 'sf2025-cozy-tavern',
    src: '/images/gallery/summerfestival/2025/05-cozy-tavern.webp',
    category: 'summerfestival-2025',
    date: '2025-08',
    author: 'Losenone',
    title: {
      zh: '灯火小馆',
      'zh-HK': '燈火小館',
      en: 'Cozy Lantern Tavern'
    },
    description: {
      zh: '夏日祭「2025」 · 暖黄灯光与木质桌椅营造出温馨热闹的小憩角落。',
      'zh-HK': '夏日祭「2025」 · 暖黃燈光與木質桌椅營造出溫馨熱鬧的小憩角落。',
      en: 'Summer Festival「2025」 · A warm wooden tavern illuminated by hanging lanterns and tasty treats.'
    }
  },
  {
    id: 'sf2025-sunbeam-poppy',
    src: '/images/gallery/summerfestival/2025/06-sunbeam-poppy.webp',
    category: 'summerfestival-2025',
    date: '2025-08',
    author: 'Losenone',
    title: {
      zh: '幽巷微光与红花',
      'zh-HK': '幽巷微光與紅花',
      en: 'Sunbeam & Poppy'
    },
    description: {
      zh: '夏日祭「2025」 · 一束天光穿过高墙缝隙，恰好照亮角落里静静绽放的小红花。',
      'zh-HK': '夏日祭「2025」 · 一束天光穿過高牆縫隙，恰好照亮角落裏靜靜綻放的小紅花。',
      en: 'Summer Festival「2025」 · A single shaft of sunlight slips between towering walls onto a lone poppy.'
    }
  },
  {
    id: 'sf2025-drone-fireworks',
    src: '/images/gallery/summerfestival/2025/07-drone-fireworks.webp',
    category: 'summerfestival-2025',
    date: '2025-08',
    author: 'Losenone',
    title: {
      zh: '星环花火夜',
      'zh-HK': '星環花火夜',
      en: 'Ring of Fireworks'
    },
    description: {
      zh: '夏日祭「2025」 · 璀璨的光环与彩点在夜空中交织绽放，映亮观礼的人群。',
      'zh-HK': '夏日祭「2025」 · 璀璨的光環與彩點在夜空中交織綻放，映亮觀禮的人羣。',
      en: 'Summer Festival「2025」 · Glowing rings and sparkles fill the night sky above the cheering crowd.'
    }
  },
  {
    id: 'sf2025-castle-fireworks',
    src: '/images/gallery/summerfestival/2025/08-castle-fireworks.webp',
    category: 'summerfestival-2025',
    date: '2025-08',
    author: 'Losenone',
    title: {
      zh: '城堡花火大会',
      'zh-HK': '城堡花火大會',
      en: 'Castle Fireworks Finale'
    },
    description: {
      zh: '夏日祭「2025」 · 五彩烟花在城堡上空竞相绽放，点亮属于 2025 夏夜的回忆。',
      'zh-HK': '夏日祭「2025」 · 五彩煙花在城堡上空競相綻放，點亮屬於 2025 夏夜的回憶。',
      en: 'Summer Festival「2025」 · Vibrant fireworks burst above the illuminated castle during the 2025 festival night.'
    }
  },
  {
    id: 'sf2025-daytime-group',
    src: '/images/gallery/summerfestival/2025/09-daytime-group-photo.webp',
    category: 'summerfestival-2025',
    date: '2025-08',
    author: 'Losenone',
    title: {
      zh: '夏日祭大合照',
      'zh-HK': '夏日祭大合照',
      en: 'Summer Festival Group Photo'
    },
    description: {
      zh: '夏日祭「2025」 · 花团锦簇的看台上，大家排排坐留下晴空下的笑容。',
      'zh-HK': '夏日祭「2025」 · 花團錦簇的看台上，大家排排坐留下晴空下的笑容。',
      en: 'Summer Festival「2025」 · Sitting together on the flower-lined stands for a sunny group portrait.'
    }
  },
  {
    id: 'sf2025-evening-group',
    src: '/images/gallery/summerfestival/2025/10-evening-group-photo.webp',
    category: 'summerfestival-2025',
    date: '2025-08',
    author: 'Losenone',
    title: {
      zh: '烛火映照的欢聚',
      'zh-HK': '燭火映照的歡聚',
      en: 'Gathering by the Flames'
    },
    description: {
      zh: '夏日祭「2025」 · 暮色与跃动的小火花之间，定格热闹难忘的同框时刻。',
      'zh-HK': '夏日祭「2025」 · 暮色與躍動的小火花之間，定格熱鬧難忘的同框時刻。',
      en: 'Summer Festival「2025」 · Warm flames and drifting sparks frame an unforgettable gathering at dusk.'
    }
  },
  {
    id: 'sf2025-night-group',
    src: '/images/gallery/summerfestival/2025/11-night-group-photo.webp',
    category: 'summerfestival-2025',
    date: '2025-08',
    author: 'Losenone',
    title: {
      zh: '夜幕观礼台留念',
      'zh-HK': '夜幕觀禮台留念',
      en: 'Nighttime Viewing Stand'
    },
    description: {
      zh: '夏日祭「2025」 · 晚风与夜色中，并肩等待烟花升空前的欢声笑语。',
      'zh-HK': '夏日祭「2025」 · 晚風與夜色中，並肩等待煙花升空前的歡聲笑語。',
      en: 'Summer Festival「2025」 · Sharing laughter side by side on the stands before the fireworks begin.'
    }
  },
  {
    id: 'o4-throne-hall-group',
    src: '/images/gallery/original/fourth/01-throne-hall-group.webp',
    category: 'original-4',
    date: '2024',
    author: 'Ourmoe',
    title: {
      zh: '王座殿堂合照',
      'zh-HK': '王座殿堂合照',
      en: 'Throne Hall Gathering'
    },
    description: {
      zh: '原初系列「第四周目」 · 暖黄高窗映照下的石殿王座与伙伴们的合影。',
      'zh-HK': '原初系列「第四周目」 · 暖黃高窗映照下的石殿王座與夥伴們的合影。',
      en: 'Original Series「Fourth」 · Friends posing around the stone throne beneath glowing stained windows.'
    }
  },
  {
    id: 'o4-lantern-corridor',
    src: '/images/gallery/original/fourth/02-lantern-corridor.webp',
    category: 'original-4',
    date: '2024',
    author: 'Ourmoe',
    title: {
      zh: '长廊灯火',
      'zh-HK': '長廊燈火',
      en: 'Lantern-Lit Corridor'
    },
    description: {
      zh: '原初系列「第四周目」 · 一盏盏延伸至远方的暖灯，照亮静谧的木石通道。',
      'zh-HK': '原初系列「第四周目」 · 一盞盞延伸至遠方的暖燈，照亮靜謐的木石通道。',
      en: 'Original Series「Fourth」 · Warm lanterns stretching into the distance along a quiet wooden and stone hall.'
    }
  },
  {
    id: 'o4-sakura-nether-portal',
    src: '/images/gallery/original/fourth/03-sakura-nether-portal.webp',
    category: 'original-4',
    date: '2024',
    author: 'Ourmoe',
    title: {
      zh: '樱下传送门',
      'zh-HK': '櫻下傳送門',
      en: 'Sakura Nether Portal'
    },
    description: {
      zh: '原初系列「第四周目」 · 粉樱、灯笼与繁花装点出的温柔角落。',
      'zh-HK': '原初系列「第四周目」 · 粉櫻、燈籠與繁花裝點出的溫柔角落。',
      en: 'Original Series「Fourth」 · A cozy portal framed by cherry blossoms, lanterns, and blooming flowers.'
    }
  },
  {
    id: 'sf2023-moonlit-sakura-tower',
    src: '/images/gallery/summerfestival/2023/01-moonlit-sakura-tower.webp',
    category: 'summerfestival-2023',
    date: '2023-08',
    author: 'Losenone',
    title: {
      zh: '月夜星河 · 樱花高塔',
      'zh-HK': '月夜星河 · 櫻花高塔',
      en: 'Moonlit Sakura Tower'
    },
    description: {
      zh: '夏日祭「2023」 · 弯月与星云之下，樱花岸堤与五重高塔倒映在静谧水面上。',
      'zh-HK': '夏日祭「2023」 · 彎月與星雲之下，櫻花岸堤與五重高塔倒映在靜謐水面上。',
      en: 'Summer Festival「2023」 · Beneath the crescent moon and nebula, the pagoda and cherry blossoms reflect on calm water.'
    }
  }
]
