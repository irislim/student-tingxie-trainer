// ==========================================
// 📝 EDIT YOUR CHINESE SPELLING DATA HERE
// ==========================================
const SPELLING_DATA = [
    {
        title: "第十课：我住的地方很干净",
        deadline: "2026-07-09", // Format: YYYY-MM-DD
        words: [
            {   
                text: "huán jìng (环境)",
                hint1: "Write Pinyin \n English: Environment",
                hint2: "huan jing"
            },
            {   
                text: "cè suǒ (厕所)", 
                hint1: "Write Pinyin \n English: Toilet" ,
                hint2: "ce suo"
            },
            { 
                text: "脏啊！", 
                hint1: "Pinyin: zāng a! \n English: It's dirty!", 
                hint2: "月 (yuè - Moon/Body radical) on the left. Think of a part of the body (月) getting covered in dirt or grime. The right side is 庄 (zhuāng)." 
            },
            { 
                text: "吃惊",
                hint1: "Pinyin: chī jīng \n English: Surprised / Shocked",
                hint2: "忄 (xīn - Heart radical) on the left. Surprise and shock are emotions felt in the heart (忄). The right side is 京 (jīng - like in Beijing), which gives it its sound." 
            },
            { 
                text: "爱护花草树木。", 
                hint1: "Pinyin: ài hù huā cǎo shù mù。 \n English: Protect the plants, flowers, and trees." , 
                hint2: "(ài): Features the 爫 (claw/hand) at the top and a 友 (friend) at the bottom. You protect what you hold close like a friend. \n\n (hù): 扌 (Hand radical) on the left. You use your hands (扌) to shield or protect someone. The right side is 户 (hù - door/household)."
            },
            { 
                text: "拾起", 
                hint1: "Pinyin: shí qǐ  \n English: Pick up" ,
                hint2: "(shí): 扌 (Hand radical) on the left. You use your hands to pick things up. The right side is 合 (hé)."
            },
            { 
                text: "扔掉", 
                hint1: "Pinyin: rēng diào \n English: Throw away" ,
                hint2: "(rēng): Also uses the 扌 (Hand radical) because you throw things with your hand. The right side is 乃 (nǎi)."
            },
            { 
                text: "星期天爸爸带我们去公园玩。", 
                hint1: "Pinyin: xīng qī tiān bà ba dài wǒ men qù gōng yuán wán。 \n English: On Sunday, Dad took us to the park to play." ,
                hint2: "(dài): The top part looks a bit like a buckle or hooks, and the middle looks like a belt wrapping around, leading down to a long hanging piece of cloth (巾). You use a belt or a strap to bring along or carry things with you!"
            },
            { 
                text: "追", 
                hint1: "Pinyin: zhuī \n English: Chase after" ,
                hint2: "(zhuī): 辶 (Walking/Movement radical) wrapping the bottom left. Chasing involves movement/running. Inside is 𠂤 (duī)."
            },
            { 
                text: "不能", 
                hint1: "Pinyin: bù néng \n English: Cannot" ,
                hint2: "(néng): Features a 厶 (private) and 月 (flesh/moon) on the left, and two 匕 (ladle/spoon) shapes on the right. Think of an animal with the physical power or ability to hunt."
            },
            { 
                text: "采花。", 
                hint1: "Pinyin: cǎi huā。 \n English: Pick the flowers." ,
                hint2: "(cǎi): The top part (爫) is a hand/claw reaching down, and the bottom part (木) is a tree or plant. Imagine a hand reaching into a tree to pick leaves, fruit, or flowers!"
            },
            { 
                text: "因为这朵花很漂亮，所以我决定把它画下来。", 
                hint1: "Pinyin: yīn wèi zhè duǒ huā hěn piào liang，suǒ yǐ wǒ jué dìng bǎ tā huà xià lái。\n English: Because this flower is very beautiful, I decided to draw it." ,
                hint2: "(jué): 冫 (Ice radical) on the left (two dots). Think of making a decision that is cool, crisp, and final like ice. The right side is 夬 (guài). \n\n (dìng): 宀 (Roof radical) at the top. To make things stable or settled, like having a roof over your head."
            },
            { 
                text: "他们像身后有老虎追似的往前跑。", 
                hint1: "Pinyin: tā men xiàng shēn hòu yǒu lǎo hǔ zhuī shì de wǎng qián pǎo。 \n English: They ran forward as if a tiger were chasing them from behind." ,
                hint2: "(shì): 亻 (Person radical) on the left. It describes how something appears to a person or looks like a person. The right side is 以 (yǐ)."
            },
        ]
    },
    {
        "title": "第十一课：《环保小天使》",
        "deadline": "2026-07-23", // Format: YYYY-MM-DD
        "words": [
            { 
                text: "sù liào píng (塑料瓶)", 
                hint1: "Write Pinyin \n English: Plastic bottle",
                hint2: "su liao ping"
            },
            { 
                text: "huán bǎo dài (环保袋)", 
                hint1: "Write Pinyin \n English: Eco-friendly bag / Reusable bag",
                hint2: "huan bao dai"
            },
            { 
                text: "日常用品", 
                hint1: "Pinyin: rì cháng yòng pǐn \n English: Daily necessities", 
                hint2: "Focus on the underlined character 品 (pǐn): It is made of three 口 (mouth) characters stacked together, representing a collection of many objects or goods." 
            },
            { 
                text: "组屋停车场", 
                hint1: "Pinyin: zǔ wū tíng chē chǎng \n English: HDB car park",
                hint2: "Focus on the underlined character 场 (chǎng): It has a 土 (earth/soil) radical on the left, as a parking lot or open space is located on a large plot of ground." 
            },
            { 
                text: "我认为妈妈说得很对。", 
                hint1: "Pinyin: wǒ rèn wéi mā ma shuō de hěn duì。 \n English: I think my mother is quite right.", 
                hint2: "Focus on the underlined character 认 (rèn): It has a 讠 (speech) radical on the left and 人 (person) on the right. To recognize or agree with someone's spoken words."
            },
            { 
                text: "我们用自己的环保袋吧！", 
                hint1: "Pinyin: wǒ men yòng zì jǐ de huán bǎo dài ba！ \n English: Let's use our own reusable bags!",
                hint2: "Focus on the underlined character 环 (huán): It features a 王 (jade/king) radical on the left, which historically represented a circular jade ornament or ring."
            },
            { 
                text: "用过的纸，可以折成小纸盒。", 
                hint1: "Pinyin: yòng guò de zhǐ，kě yǐ zhé chéng xiǎo zhǐ hé。 \n English: Used paper can be folded into small paper boxes.",
                hint2: "Focus on the underlined character 纸 (zhǐ): It has a 纟 (silk) radical on the left, because ancient writing materials were closely related to textiles and woven fibers."
            },
            { 
                text: "因为他病了，所以没来上课。", 
                hint1: "Pinyin: yīn wèi tā bìng le，suǒ yǐ méi lái shàng kè。 \n English: Because he was sick, he did not come to class.",
                hint2: "Focus on the underlined character 所 (suǒ): It has a 户 (door/household) radical on the left and 斤 (axe) on the right, originally referring to the sound or place of chopping wood near a house."
            },
            { 
                text: "如果我们用功学习，就能得到高分。", 
                hint1: "Pinyin: rú guǒ wǒ men yòng gōng xué xí，jiù néng dé dào gāo fēn。 \n English: If we study hard, we will get high marks.",
                hint2: "Focus on the underlined characters 果 (guǒ) and 就 (jiù): \n\n (guǒ): Looks like a tree (木) bearing fruit at the top. \n\n (jiù): Features 京 (capital) on the left and 尢 (lame) on the right, meaning to move towards a goal immediately."
            },
            { 
                text: "早上，我发现灯一直亮着，这才想起昨晚看书时，不知不觉睡着了。", 
                hint1: "Pinyin: zǎo shang，wǒ fā xiàn dēng yī zhí liàng zhe，zhè cái xiǎng qǐ zuó wǎn kàn shū shí，bù zhī bù jué shuì zháo le。 \n English: In the morning, I discovered that the light was still on, and only then did I remember that while reading last night, I had unconsciously fallen asleep.",
                hint2: "Focus on the underlined character 直 (zhí): It contains a 目 (eye) radical turned sideways with horizontal lines inside, representing looking straight ahead without turning away."
            }
        ]
    },
    {
        "title": "第十二课：《我爱新加坡》",
        "deadline": "2026-08-06", 
        "words": [
            { 
                text: "yìn dù (印度)", 
                hint1: "Write Pinyin \n English: India",
                hint2: "yin du"
            },
            { 
                text: "dà mǔ zhǐ (大拇指)", 
                hint1: "Write Pinyin \n English: Thumb",
                hint2: "da mu zhi"
            },
            { 
                text: "非常兴奋", 
                hint1: "Pinyin: fēi cháng xīng fèn \n English: Very excited", 
                hint2: "Focus on the underlined character 奋 (fèn): It has 大 (big) at the top and 田 (field) at the bottom, symbolizing a bird spreading its wings wide to fly over a field with great energy." 
            },
            { 
                text: "庆祝国庆", 
                hint1: "Pinyin: qìng zhù guó qìng \n English: Celebrate National Day",
                hint2: "Focus on the underlined character 庆 (qìng): It has a 广 (wide/house) radical at the top, representing gathering together under a large roof to celebrate a happy occasion." 
            },
            { 
                text: "弟弟唱歌真好听。", 
                hint1: "Pinyin: dì di chàng gē zhēn hǎo tīng。 \n English: My younger brother sings really well.", 
                hint2: "Focus on the underlined character 唱 (chàng): It features a 口 (mouth) radical on the left because you use your mouth to sing. The right side is 昌 (chāng)."
            },
            { 
                text: "天上的星星亮晶晶。", 
                hint1: "Pinyin: tiān shàng de xīng xing liàng jīng jīng。 \n English: The stars in the sky are sparkling.",
                hint2: "Focus on the underlined character 亮 (liàng): It features a 亠 (lid) at the top, 口 (mouth) in the middle, and 几 (table) shape at the bottom, suggesting a high, bright, and open space."
            },
            { 
                text: "今天的华文课真有趣呢！", 
                hint1: "Pinyin: jīn tiān de huá wén kè zhēn yǒu qù ne！ \n English: Today's Chinese lesson is really interesting!",
                hint2: "Focus on the underlined character 呢 (ne): It has a 口 (mouth) radical on the left because it is a spoken grammatical particle used at the end of a sentence to add tone."
            },
            { 
                text: "新加坡的国旗有五颗星。", 
                hint1: "Pinyin: xīn jiā pō de guó qí yǒu wǔ kē xīng。 \n English: Singapore's national flag has five stars.",
                hint2: "Focus on the underlined character 旗 (qí): It features the 方 (square/direction) radical on the left, which historically represented a waving banner or flag attached to a staff."
            },
            { 
                text: "只要我把画画好，就可以得到礼物。", 
                hint1: "Pinyin: zhǐ yào wǒ bǎ huà huà hǎo，jiù kě yǐ dé dào lǐ wù。 \n English: As long as I draw well, I can get a gift.",
                hint2: "Focus on the underlined characters 只 (zhǐ) and 礼 (lǐ): \n\n (zhǐ): 口 (mouth) on top with two small legs below. \n\n (lǐ): Features the 礻 (altar/ritual) radical on the left, because giving gifts or showing manners was originally part of respectful ceremonies."
            },
            { 
                text: "妈妈竖起大拇指说我是一个好孩子。", 
                hint1: "Pinyin: mā ma shù qǐ dà mǔ zhǐ shuō wǒ shì yí gè hǎo hái zi。 \n English: Mom raised her thumb and said I am a good child.",
                hint2: "Focus on the underlined character 竖 (shù): It contains 立 (to stand) at the top left and 立 again at the top right, sitting above 豆 (bean). Standing tall or straight upright."
            }
        ]
    },
    {
        "title": "第十三课：《寻路大挑战》",
        "deadline": "2026-08-20", 
        "words": [
            { 
                text: "bì xū (必须)", 
                hint1: "Write Pinyin \n English: Must / Have to",
                hint2: "bi xu"
            },
            { 
                text: "tǎo lùn (讨论)", 
                hint1: "Write Pinyin \n English: To discuss",
                hint2: "tao lun"
            },
            { 
                text: "沿着小路", 
                hint1: "Pinyin: yán zhe xiǎo lù \n English: Along the path", 
                hint2: "Focus on the underlined character 沿 (yán): It has a 氵 (water) radical on the left, as it originally meant to follow along the course of a river or edge of water." 
            },
            { 
                text: "爬上小桥", 
                hint1: "Pinyin: pá shàng xiǎo qiáo \n English: Climb up the small bridge",
                hint2: "Focus on the underlined character 爬 (pá): It features the 爪 (claw) radical wrapping around the left and bottom, as animals use their claws to crawl or climb." 
            },
            { 
                text: "森林里有一片竹林。", 
                hint1: "Pinyin: sēn lín lǐ yǒu yí piàn zhú lín。 \n English: There is a bamboo forest in the woods.", 
                hint2: "Focus on the underlined character 竹 (zhú): A pictograph that looks exactly like two hanging stalks of bamboo leaves."
            },
            { 
                text: "养在池塘里的小虾一天天长大了。", 
                hint1: "Pinyin: yǎng zài chí táng lǐ de xiǎo xiā yì tiān tiān zhǎng dà le。 \n English: The tiny shrimp raised in the pond are growing day by day.",
                hint2: "Focus on the underlined character 池 (chí): It features a 氵 (water) radical on the left because a pond is a small body of water. The right side is 也 (yě)."
            },
            { 
                text: "妹妹的图画里画了沙滩上的几棵树。", 
                hint1: "Pinyin: mèi mei de tú huà lǐ huà le shā tān shàng de jǐ kē shù。 \n English: My younger sister's drawing features a few trees on the sandy beach.",
                hint2: "Focus on the underlined characters 图 (tú) and 沙 (shā): \n\n (tú): A 囗 (border/enclosure) enclosing a 冬 (winter) shape. \n\n (shā): Features 氵 (water) on the left and 少 (few/little) on the right. Sand is made of tiny, fine grains found next to water."
            },
            { 
                text: "我急着找我的小猫，没听见妈妈叫我。", 
                hint1: "Pinyin: wǒ jí zhe zhǎo wǒ de xiǎo māo，méi tīng jiàn mā ma jiào wǒ。 \n English: I was anxious to find my cat and didn't hear my mother calling me.",
                hint2: "Focus on the underlined character 找 (zhǎo): It features the 扌 (hand) radical on the left, because you use your hands to search for or look around for something."
            },
            { 
                text: "虽然小明忘了学听写，但是还是拿到了七十分。", 
                hint1: "Pinyin: suī rán xiǎo míng wàng le xué tīng xiě，dàn shì hái shì ná dào le qī shí fēn。 \n English: Although Xiao Ming forgot to study for the spelling test, he still managed to get seventy marks.",
                hint2: "Focus on the underlined characters 虽 (suī) and 忘 (wàng): \n\n (suī): 口 (mouth) on the left with 虫 (bug) on the right. \n\n (wàng): Features 亡 (perish/disappear) on top of 心 (heart). When something slips away from your heart, you forget it."
            },
            { 
                text: "我们讨论了一会儿，决定了一条路线，就出发了。", 
                hint1: "Pinyin: wǒ men tǎo lùn le yí huì r，jué dìng le yì tiáo lù xiàn，jiù chū fā le。 \n English: We discussed for a little while, decided on a route, and then set off.",
                hint2: "Focus on the underlined character 线 (xiàn): It uses the 纟 (silk) radical on the left because a line or path acts just like a long thread or string guiding you."
            }
        ]
    },
    {
        "title": "第十四课：《奇妙的动物》",
        "deadline": "2026-09-01", 
        "words": [
            { 
                text: "tǎng xià (躺下)", 
                hint1: "Write Pinyin \n English: To lie down",
                hint2: "tang xia"
            },
            { 
                text: "luó bo (萝卜)", 
                hint1: "Write Pinyin \n English: Radish / Carrot",
                hint2: "luo bo"
            },
            { 
                text: "肚子饿了", 
                hint1: "Pinyin: dù zi è le \n English: Hungry stomach", 
                hint2: "Focus on the underlined character 饿 (è): It has a 饣 (food) radical on the left, which is always used for words related to eating or a lack of food." 
            },
            { 
                text: "你吃饱了吗？", 
                hint1: "Pinyin: nǐ chī bǎo le ma？ \n English: Are you full / Have you eaten?",
                hint2: "Focus on the underlined character 饱 (bǎo): Like 'hungry', it features the 饣 (food) radical on the left. The right side is 包 (bāo), meaning your stomach is full like a packed bag." 
            },
            { 
                text: "他不喜欢吃苦瓜。", 
                hint1: "Pinyin: tā bù xǐ huan chī kǔ guā。 \n English: He doesn't like to eat bitter gourd.", 
                hint2: "Focus on the underlined character 喜 (xǐ): Features 吉 (lucky/good) near the top and a 口 (mouth) at the bottom, representing a happy, smiling face during joyful celebrations."
            },
            { 
                text: "小狗的眼睛又大又圆。", 
                hint1: "Pinyin: xiǎo gǒu de yǎn jing yòu dà yòu yuán。 \n English: The puppy's eyes are big and round.",
                hint2: "Focus on the underlined character 眼 (yǎn): It has a 目 (eye) radical on the left because it represents the physical organ used for seeing. The right side is 艮 (gèn)."
            },
            { 
                text: "那只躺在地上的猫是灰色的。", 
                hint1: "Pinyin: nà zhī tǎng zài dì shang de māo shì huī sè de。 \n English: That cat lying on the ground is grey.",
                hint2: "Focus on the underlined characters 躺 (tǎng) and 灰 (huī): \n\n (tǎng): Features 身 (body) on the left, as lying down is a physical position your body takes. \n\n (huī): Looks like a hand (𠂇) handling or putting out a 火 (fire), turning it into grey ash."
            },
            { 
                text: "这个苹果是假的，不是真的。", 
                hint1: "Pinyin: zhè ge píng guǒ shì jiǎ de，bú shì zhēn de。 \n English: This apple is fake, it's not real.",
                hint2: "Focus on the underlined character 假 (jiǎ): It has an 亻 (person) radical on the left, signifying artificial or fake things created by humans rather than nature. The right side is 叚 (jiǎ)."
            },
            { 
                text: "熊猫胖胖的，尾巴短短的。", 
                hint1: "Pinyin: xióng māo pàng pàng de，wěi ba duǎn duǎn de。 \n English: The panda is chubby, and its tail is short.",
                hint2: "Focus on the underlined character 尾 (wěi): It features the 尸 (corpse/body skeleton) radical at the top, which historically represented a person sitting down, with 毛 (hair/fur) sticking out behind them to show a tail."
            },
            { 
                text: "熊猫把竹子咬断，然后慢慢地吃起来。", 
                hint1: "Pinyin: xióng māo bǎ zhú zi yǎo duàn，rán hòu màn màn de chī qǐ lái。 \n English: The panda bit through the bamboo and then ate it slowly.",
                hint2: "Focus on the underlined characters 咬 (yǎo) and 慢 (màn): \n\n (yǎo): Features a 口 (mouth) radical on the left because biting is an action done with teeth and mouth. \n\n (màn): Uses the 忄 (heart) radical on the left, describing a relaxed or slow state of mind or pace."
            }
        ]
    }
];
// ==========================================

let currentList = null;
let currentWordIndex = 0;
let isWordRevealed = false;
let countdownInterval = null;

function switchView(viewId) {
    document.querySelectorAll('.view-section').forEach(view => view.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    
    if (viewId === 'dashboardView') {
        loadDashboard();
    } else {
        clearInterval(countdownInterval);
    }
}

function getCountdownString(deadlineStr) {
    const total = Date.parse(deadlineStr + 'T23:59:59') - Date.parse(new Date());
    if (total <= 0) return "今天截止哦！";
    
    const days = Math.floor(total / (1000 * 60 * 60 * 24));
    const hours = Math.floor((total / (1000 * 60 * 60)) % 24);

    if (days > 0) return `还剩 ${days} 天 ${hours} 小时`;
    return `还剩 ${hours} 小时`;
}

function loadDashboard() {
    clearInterval(countdownInterval);
    const container = document.getElementById('upcomingListContainer');
    
    const upcoming = SPELLING_DATA
        .filter(item => Date.parse(item.deadline + 'T23:59:59') >= Date.now())
        .sort((a, b) => Date.parse(a.deadline) - Date.parse(b.deadline));

    if (upcoming.length === 0) {
        container.innerHTML = `<div class="no-list-msg">🎉 太棒了！目前没有新的听写任务。</div>`;
        return;
    }

    currentList = upcoming[0];

    container.innerHTML = `
        <div class="list-card">
            <div class="list-title">${currentList.title}</div>
            <div class="deadline-info">📅 听写日期: ${currentList.deadline}</div>
            <div id="liveCountdown" class="countdown">正在计算时间...</div>
            <div style="color: #64748b; font-size: 15px; margin-bottom: 25px;">
                共有 <strong>${currentList.words.length}</strong> 个生词。
            </div>
            <button class="btn btn-primary" onclick="startPractice()">🚀 开始听写练习</button>
        </div>
    `;

    const updateTimer = () => {
        const el = document.getElementById('liveCountdown');
        if (el) el.innerText = getCountdownString(currentList.deadline);
    };
    updateTimer();
    countdownInterval = setInterval(updateTimer, 60000);
}

function startPractice() {
    if (!currentList || !currentList.words.length) return;
    currentWordIndex = 0;
    switchView('practiceView');
    document.getElementById('practiceTitle').innerText = currentList.title;
    setupWord();
}

function setupWord() {
    isWordRevealed = false;
    document.getElementById('wordDisplay').innerText = "❓";
    
    const currentWordObj = currentList.words[currentWordIndex];
    
    // 1. Show Hint 1 immediately (Always display)
    document.getElementById('hint1Display').innerText = `${currentWordObj.hint1}`;
    
    // 2. Hide Hint 2 initially
    document.getElementById('hint2Display').innerText = "";
    
    const total = currentList.words.length;
    const currentNum = currentWordIndex + 1;
    const percent = (currentWordIndex / total) * 100;
    
    document.getElementById('progressFill').style.width = `${percent}%`;
    document.getElementById('progressText').innerText = `词语 ${currentNum} / ${total}`;
    
    const prevBtn = document.getElementById('prevBtn');
    prevBtn.style.visibility = (currentWordIndex === 0) ? "hidden" : "visible";
    
    const nextBtn = document.getElementById('nextBtn');
    if (currentNum === total) {
        nextBtn.innerText = "✨ 完成练习";
        nextBtn.style.backgroundColor = "#2ecc71";
    } else {
        nextBtn.innerText = "➡️ 下一个";
        nextBtn.style.backgroundColor = "#c0392b";
    }

    playAudio();
}

function playAudio() {
    const currentWordObj = currentList.words[currentWordIndex];
    if (!currentWordObj) return;

    window.speechSynthesis.cancel(); 
    
    const utterance = new SpeechSynthesisUtterance(currentWordObj.text);
    utterance.rate = 0.65; 
    utterance.lang = 'zh-CN'; 
    
    window.speechSynthesis.speak(utterance);
}

// 3. Reveal Hint 2 function
function revealHint2() {
    const currentWordObj = currentList.words[currentWordIndex];
    document.getElementById('hint2Display').innerText = `${currentWordObj.hint2}`;
}

function revealWord() {
    const currentWordObj = currentList.words[currentWordIndex];
    isWordRevealed = !isWordRevealed;
    document.getElementById('wordDisplay').innerText = isWordRevealed ? currentWordObj.text : "❓";
}

function nextWord() {
    currentWordIndex++;
    if (currentWordIndex < currentList.words.length) {
        setupWord();
    } else {
        alert("太棒了！你完成了这组听写练习！🎉");
        switchView('dashboardView');
    }
}

function prevWord() {
    if (currentWordIndex > 0) {
        currentWordIndex--;
        setupWord();
    }
}

function quitPractice() {
    if (confirm("确定要退出吗？当前的练习进度不会被保存。")) {
        switchView('dashboardView');
    }
}

loadDashboard();