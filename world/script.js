// 生物数据
const creaturesData = {
    // 动物数据
    animals: [
        {
            id: 1,
            name: "大熊猫",
            category: "哺乳动物",
            image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=giant%20panda%20eating%20bamboo%2C%20cute%20bear%20in%20natural%20habitat%2C%20high%20quality%20wildlife%20photography&image_size=square_hd",
            description: "大熊猫是中国特有的珍稀哺乳动物，属于熊科，主要分布在四川、陕西和甘肃的山区。它们以竹子为主食，每天需要吃大量的竹子来维持生命。大熊猫外形可爱，黑白相间的毛色使其成为世界上最受欢迎的动物之一。由于栖息地减少和繁殖能力低下，大熊猫曾被列为濒危物种，经过多年的保护，现在已降级为易危物种。",
            video: "https://www.youtube.com/embed/7wY6vK9oiSs"
        },
        {
            id: 2,
            name: "蓝鲸",
            category: "哺乳动物",
            image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=blue%20whale%20swimming%20in%20ocean%2C%20giant%20marine%20mammal%2C%20high%20quality%20underwater%20photography&image_size=square_hd",
            description: "蓝鲸是地球上已知最大的动物，体长可达30米以上，体重可达173吨。它们属于须鲸科，主要以小型甲壳类动物（如磷虾）为食。蓝鲸的心脏大小相当于一辆小汽车，血管粗得可以让一个成年人在里面游泳。由于20世纪的过度捕捞，蓝鲸曾濒临灭绝，现在虽然受到保护，但数量仍然稀少。",
            video: "https://www.youtube.com/embed/9YUCgi1nM4w"
        },
        {
            id: 3,
            name: "孔雀",
            category: "鸟类",
            image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=peacock%20with%20fully%20spread%20feathers%2C%20beautiful%20bird%20displaying%20plumage%2C%20high%20quality%20wildlife%20photography&image_size=square_hd",
            description: "孔雀是一种美丽的鸟类，主要分为蓝孔雀和绿孔雀两种。雄孔雀拥有华丽的尾羽，上面有眼状斑纹，在求偶时会展开尾羽形成扇形，以吸引雌孔雀的注意。孔雀主要分布在亚洲的热带和亚热带地区，以种子、昆虫和小型爬行动物为食。绿孔雀是中国国家一级保护动物，数量稀少。",
            video: "https://www.youtube.com/embed/4zV9qYwkWz4"
        },
        {
            id: 4,
            name: "变色龙",
            category: "爬行动物",
            image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chameleon%20on%20branch%2C%20colorful%20lizard%20changing%20colors%2C%20high%20quality%20wildlife%20photography&image_size=square_hd",
            description: "变色龙是一种神奇的爬行动物，以其能够改变身体颜色的能力而闻名。它们的变色能力不仅用于伪装，还用于交流和调节体温。变色龙主要分布在非洲和马达加斯加，以昆虫为食。它们的眼睛可以独立转动，能够同时观察两个不同的方向，这使它们在捕食时具有很大的优势。",
            video: "https://www.youtube.com/embed=o9eUYnFSZro"
        },
        {
            id: 5,
            name: "蝴蝶",
            category: "昆虫",
            image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=colorful%20butterfly%20on%20flower%2C%20delicate%20wings%20with%20patterns%2C%20high%20quality%20macro%20photography&image_size=square_hd",
            description: "蝴蝶是一种美丽的昆虫，属于鳞翅目。它们的生命周期包括卵、幼虫（毛毛虫）、蛹和成虫四个阶段。蝴蝶的翅膀上覆盖着微小的鳞片，这些鳞片反射光线形成各种鲜艳的颜色和图案。蝴蝶在生态系统中扮演着重要的传粉者角色，帮助植物繁殖。世界上有超过17,500种蝴蝶，分布在除南极洲以外的所有大陆。",
            video: "https://www.youtube.com/embed/9IP7X6N1I8Y"
        },
        {
            id: 6,
            name: "海豚",
            category: "哺乳动物",
            image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dolphin%20jumping%20out%20of%20water%2C%20intelligent%20marine%20mammal%2C%20high%20quality%20wildlife%20photography&image_size=square_hd",
            description: "海豚是一种聪明、友好的海洋哺乳动物，属于鲸目。它们以其高智商、社交行为和杂技表演而闻名。海豚使用回声定位来导航和寻找食物，主要以鱼类和乌贼为食。它们是高度社会化的动物，通常以群体（称为 pods）的形式生活。海豚在世界各地的海洋和一些大型河流中都有分布，是人类最喜欢的海洋动物之一。",
            video: "https://www.youtube.com/embed/hfS3e1Gk8jY"
        }
    ],
    
    // 植物数据
    plants: [
        {
            id: 1,
            name: "向日葵",
            category: "被子植物",
            image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sunflower%20field%20with%20bright%20yellow%20flowers%20facing%20sun%2C%20vibrant%20summer%20scene%2C%20high%20quality%20photography&image_size=square_hd",
            description: "向日葵是一种一年生草本植物，属于菊科。它以其大型、明亮的黄色花朵和向太阳转动的特性而闻名。向日葵的花实际上是由许多小花组成的头状花序，中心的管状花会结出种子。向日葵原产于美洲，现在在世界各地广泛种植，不仅用于观赏，还用于生产食用油和零食。向日葵象征着阳光、希望和忠诚。",
            video: "https://www.youtube.com/embed/5tZ8cQqfOv4"
        },
        {
            id: 2,
            name: "仙人掌",
            category: "多肉植物",
            image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cactus%20in%20desert%20landscape%2C%20succulent%20plant%20with%20spines%2C%20high%20quality%20photography&image_size=square_hd",
            description: "仙人掌是一类适应干旱环境的多肉植物，主要分布在美洲的沙漠和半沙漠地区。它们的茎部演化成肉质结构，用于储存水分，而叶子则退化成刺，减少水分蒸发。仙人掌的花朵通常很大，颜色鲜艳，在干旱的沙漠中显得格外美丽。仙人掌不仅是沙漠生态系统的重要组成部分，也是受欢迎的观赏植物，有些种类还可以食用。",
            video: "https://www.youtube.com/embed/1rPxiXXxftE"
        },
        {
            id: 3,
            name: "银杏",
            category: "裸子植物",
            image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=gingko%20tree%20with%20yellow%20leaves%20in%20autumn%2C%20ancient%20tree%20species%2C%20high%20quality%20landscape%20photography&image_size=square_hd",
            description: "银杏是一种古老的裸子植物，被称为'活化石'，因为它是地球上最古老的种子植物之一，已经存在了超过2亿年。银杏的叶子呈扇形，秋天会变成金黄色，非常美丽。银杏原产于中国，现在在世界各地广泛种植作为观赏树。银杏的种子（白果）可以食用，也可以入药，具有一定的保健功效。银杏对环境适应性强，寿命长，有些树龄可达数千年。",
            video: "https://www.youtube.com/embed/8Y4K5vQ9Q78"
        },
        {
            id: 4,
            name: "兰花",
            category: "被子植物",
            image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20orchid%20flower%20with%20delicate%20petals%2C%20exotic%20plant%20species%2C%20high%20quality%20macro%20photography&image_size=square_hd",
            description: "兰花是一类多样化的被子植物，属于兰科，是世界上最大的植物科之一，有超过25,000种。兰花以其美丽、多样的花朵而闻名，有些种类的花朵形状奇特，颜色鲜艳。兰花分布在世界各地，从热带到温带地区都有它们的身影。许多兰花是附生植物，生长在树干或岩石上，而不是土壤中。兰花是受欢迎的观赏植物，有些种类还具有药用价值。",
            video: "https://www.youtube.com/embed/0q4S5y1fY74"
        },
        {
            id: 5,
            name: "红树林",
            category: "被子植物",
            image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mangrove%20forest%20with%20aerial%20roots%2C%20tropical%20coastal%20ecosystem%2C%20high%20quality%20landscape%20photography&image_size=square_hd",
            description: "红树林是生长在热带和亚热带沿海潮间带的特殊植物群落，主要由红树科植物组成。它们具有独特的适应能力，能够在高盐、缺氧的环境中生长，通过气生根从空气中吸收氧气。红树林是重要的生态系统，为许多海洋生物提供栖息地和育幼场所，同时还能保护海岸线免受侵蚀和风暴的影响。红树林还具有重要的碳汇功能，能够吸收大量的二氧化碳。",
            video: "https://www.youtube.com/embed/9XW8G7Gfz3I"
        },
        {
            id: 6,
            name: "捕蝇草",
            category: "食虫植物",
            image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=venus%20flytrap%20plant%20with%20trapped%20insect%2C%20carnivorous%20plant%20with%20trigger%20hairs%2C%20high%20quality%20macro%20photography&image_size=square_hd",
            description: "捕蝇草是一种著名的食虫植物，原产于美国北卡罗来纳州和南卡罗来纳州的沼泽地区。它的叶片演化成特殊的陷阱结构，当昆虫触碰到叶片上的触发毛时，陷阱会迅速关闭，将昆虫捕获并消化。捕蝇草通过这种方式获取氮等营养物质，因为它们生长的土壤缺乏这些营养。捕蝇草是受欢迎的观赏植物，但由于栖息地破坏和过度采集，野生种群面临威胁。",
            video: "https://www.youtube.com/embed=ymnL63uY9Lk"
        }
    ],
    
    // 微生物数据
    microorganisms: [
        {
            id: 1,
            name: "大肠杆菌",
            category: "细菌",
            image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=escherichia%20coli%20bacteria%20under%20microscope%2C%20rod-shaped%20prokaryotes%2C%20scientific%20illustration&image_size=square_hd",
            description: "大肠杆菌是一种常见的革兰氏阴性杆菌，属于肠杆菌科，主要存在于人和动物的肠道中。大多数大肠杆菌菌株是无害的，甚至对人体有益，帮助消化食物和合成维生素K。然而，某些致病性菌株（如O157:H7）可以引起严重的食物中毒和肠道感染。大肠杆菌是生物学研究中最重要的模式生物之一，被广泛用于基因工程和生物技术研究。",
            video: "https://www.youtube.com/embed/4eVw20QmKY0"
        },
        {
            id: 2,
            name: "酵母菌",
            category: "真菌",
            image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=yeast%20cells%20under%20microscope%2C%20single-celled%20fungi%2C%20scientific%20illustration&image_size=square_hd",
            description: "酵母菌是一类单细胞真菌，广泛存在于自然界中，特别是在含糖量高的环境中。它们以其发酵能力而闻名，能够将糖转化为酒精和二氧化碳，这一特性被人类用于酿酒、制作面包和其他发酵食品。酵母菌也是生物学研究中的重要模式生物，用于研究细胞周期、基因表达和蛋白质合成等基本生物学过程。最著名的酵母菌是酿酒酵母（Saccharomyces cerevisiae）。",
            video: "https://www.youtube.com/embed/9V6e8zXhYJ8"
        },
        {
            id: 3,
            name: "草履虫",
            category: "原生生物",
            image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=paramecium%20protozoan%20under%20microscope%2C%20single-celled%20organism%20with%20cilia%2C%20scientific%20illustration&image_size=square_hd",
            description: "草履虫是一种常见的原生生物，属于纤毛虫门，主要生活在淡水环境中。它们是单细胞生物，但具有复杂的细胞结构，包括口沟、食物泡、伸缩泡等。草履虫通过体表的纤毛运动，纤毛的协调摆动使它们能够在水中快速移动。它们以细菌和其他微小生物为食，通过口沟摄取食物。草履虫是生物学教学中常用的实验材料，用于观察单细胞生物的结构和行为。",
            video: "https://www.youtube.com/embed/1X8pA1w6Hk0"
        },
        {
            id: 4,
            name: "青霉菌",
            category: "真菌",
            image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=penicillium%20fungi%20under%20microscope%2C%20filamentous%20mold%20with%20conidiophores%2C%20scientific%20illustration&image_size=square_hd",
            description: "青霉菌是一类常见的丝状真菌，属于半知菌门，广泛存在于自然界中，特别是在潮湿的环境中。它们以其产生青霉素而闻名，青霉素是第一种抗生素，由亚历山大·弗莱明于1928年发现。青霉菌在食品工业中也有应用，如用于制作蓝纹奶酪。然而，某些青霉菌种类也会引起食物腐败和人类感染。青霉菌的菌丝体呈丝状，产生分生孢子进行繁殖。",
            video: "https://www.youtube.com/embed/2VfH0qHupus"
        },
        {
            id: 5,
            name: "蓝藻",
            category: "蓝细菌",
            image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cyanobacteria%20under%20microscope%2C%20blue-green%20algae%20with%20chlorophyll%2C%20scientific%20illustration&image_size=square_hd",
            description: "蓝藻，也称为蓝细菌，是一类古老的原核生物，能够进行光合作用，产生氧气。它们是地球上最早出现的光合生物之一，对地球大气的氧合起到了关键作用。蓝藻广泛分布在各种环境中，从海洋到淡水，从土壤到岩石表面。有些蓝藻能够固定大气中的氮，对生态系统的氮循环非常重要。然而，在富营养化的水体中，蓝藻可能过度繁殖形成水华，产生毒素，对水生生态系统和人类健康造成危害。",
            video: "https://www.youtube.com/embed/9XbDqN7Z93I"
        },
        {
            id: 6,
            name: "噬菌体",
            category: "病毒",
            image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=bacteriophage%20virus%20attacking%20bacteria%2C%20virus%20with%20icosahedral%20head%20and%20tail%2C%20scientific%20illustration&image_size=square_hd",
            description: "噬菌体是一类专门感染细菌的病毒，也称为细菌病毒。它们是地球上数量最多的生物实体，广泛存在于各种环境中。噬菌体的结构通常包括一个蛋白质外壳和内部的遗传物质（DNA或RNA）。它们通过附着在细菌表面，将遗传物质注入细菌体内，利用细菌的代谢机制进行复制，最终导致细菌裂解并释放出新的噬菌体。噬菌体在医学和生物技术中有重要应用，如用于治疗细菌感染（噬菌体疗法）和作为基因工程工具。",
            video: "https://www.youtube.com/embed/jl5Jg8Rmf7E"
        }
    ]
};

// 全局变量
let currentCategory = 'animals';

// DOM 元素
const navBtns = document.querySelectorAll('.nav-btn');
const categorySections = document.querySelectorAll('.category-section');
const creaturesGrids = {
    animals: document.getElementById('animals-grid'),
    plants: document.getElementById('plants-grid'),
    microorganisms: document.getElementById('microorganisms-grid')
};
const creatureModal = document.getElementById('creature-modal');
const modalCreature = document.getElementById('modal-creature');
const closeModal = document.getElementsByClassName('close')[0];

// 初始化
function init() {
    // 渲染初始板块
    renderCreatures('animals');
    // 绑定事件
    bindEvents();
}

// 绑定事件
function bindEvents() {
    // 导航按钮点击事件
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            switchCategory(category);
        });
    });
    
    // 关闭模态框事件
    closeModal.addEventListener('click', closeCreatureModal);
    window.addEventListener('click', (e) => {
        if (e.target == creatureModal) {
            closeCreatureModal();
        }
    });
}

// 切换板块
function switchCategory(category) {
    // 更新当前分类
    currentCategory = category;
    
    // 更新导航按钮状态
    navBtns.forEach(btn => {
        if (btn.dataset.category === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // 更新板块显示
    categorySections.forEach(section => {
        if (section.id === category) {
            section.classList.add('active');
        } else {
            section.classList.remove('active');
        }
    });
    
    // 渲染生物卡片
    renderCreatures(category);
}

// 渲染生物卡片
function renderCreatures(category) {
    const grid = creaturesGrids[category];
    const creatures = creaturesData[category];
    
    grid.innerHTML = '';
    
    creatures.forEach((creature, index) => {
        const cardElement = document.createElement('div');
        cardElement.className = 'creature-card';
        cardElement.style.animationDelay = `${index * 0.1}s`;
        cardElement.innerHTML = `
            <img src="${creature.image}" alt="${creature.name}" class="creature-image">
            <div class="creature-info">
                <h3 class="creature-name">${creature.name}</h3>
                <p class="creature-description">${creature.description}</p>
                <span class="creature-category">${creature.category}</span>
            </div>
        `;
        
        cardElement.addEventListener('click', () => openCreatureModal(creature));
        grid.appendChild(cardElement);
    });
}

// 打开生物详情模态框
function openCreatureModal(creature) {
    modalCreature.innerHTML = `
        <img src="${creature.image}" alt="${creature.name}" class="creature-image">
        <h2 class="creature-name">${creature.name}</h2>
        <span class="creature-category">${creature.category}</span>
        <p class="creature-description">${creature.description}</p>
        <div class="video-container">
            <iframe src="${creature.video}" title="${creature.name} video" allowfullscreen></iframe>
        </div>
    `;
    creatureModal.style.display = 'block';
}

// 关闭生物详情模态框
function closeCreatureModal() {
    creatureModal.style.display = 'none';
}

// 初始化系统
init();