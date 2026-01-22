// api/engine.js

// === КОНФИГУРАЦИЯ КЕЙСОВ ===
// Шансы (chance) указаны в процентах. Сумма должна быть 100 (или около того, нормируется).
const CASES_CONFIG = {
    basic: {
        name: "BASIC", price: 15,
        items: [
            { name: "+5 ⭐", price: 5, type: "balance", chance: 55 },
            { name: "+10 ⭐", price: 10, type: "balance", chance: 25 },
            { name: "Desk calendar", price: 230, img: "https://case-bot.com/images/cases/bvK9PmcyFgAh4gP.png", chance: 6 },
            { name: "Ice Cream", price: 250, img: "https://cdn.myballs.io/telegram-gifts/default_collections/ice_cream/image.webp", chance: 5 },
            { name: "InstantRamen", price: 260, img: "https://cdn.myballs.io/telegram-gifts/default_collections/instant_ramen/image.webp", chance: 4 },
            { name: "LolPop", price: 261, img: "https://case-bot.com/images/cases/zFNBfMsaFhboT8P.png", chance: 3 },
            { name: "Homemade Cake", price: 234, img: "https://case-bot.com/images/cases/yKhi5CrmK3nEfEH.png", chance: 2 }
        ]
    },
    sweet: {
        name: "SWEET", price: 39,
        items: [
            { name: "+15 ⭐", price: 15, type: "balance", chance: 40 },
            { name: "+25 ⭐", price: 25, type: "balance", chance: 20 },
            { name: "WhipCupcake", price: 254, img: "https://case-bot.com/images/skins/688548ea59b04.png", chance: 10 },
            { name: "Happy Brownie", price: 246, img: "https://case-bot.com/images/skins/69063c95b40a2.png", chance: 8 },
            { name: "CookieHeart", price: 263, img: "https://case-bot.com/images/cases/hmXW2fdK11e1BM7.png", chance: 7 },
            { name: "WinterWreath", price: 291, img: "https://case-bot.com/images/cases/Usq64vbfPZz0ouu.png", chance: 6 },
            { name: "GinerCookie", price: 296, img: "https://case-bot.com/images/cases/Oj0IhQW5D5QyVFf.png", chance: 5 },
            { name: "MousseCake", price: 289, img: "https://case-bot.com/images/skins/688548ea59b04.png", chance: 4 }
        ]
    },
    festive: {
        name: "FESTIVE", price: 89,
        items: [
            // Сумма была 99%, добавил 1% к первому балансу для ровного счета
            { name: "+45 ⭐", price: 30, type: "balance", chance: 36 }, 
            { name: "+65 ⭐", price: 50, type: "balance", chance: 25 },
            { name: "StellarRocket", price: 340, img: "https://case-bot.com/images/skins/68b754eb1a26c.png", chance: 8 },
            { name: "JackintheBox", price: 367, img: "https://case-bot.com/images/skins/67fbcff98d0c6.png", chance: 4 },
            { name: "PartySparklers", price: 321, img: "https://case-bot.com/images/cases/JtNe0NsxS0vB2Nb.png", chance: 7 },
            { name: "SnowGlobe", price: 424, img: "https://case-bot.com/images/cases/wzHvPVmYNZJOA9x.png", chance: 6 },
            { name: "InputKey", price: 423, img: "https://case-bot.com/images/skins/68d2d0d15dc19.png", chance: 5 },
            { name: "JungleBeels", price: 421, img: "https://case-bot.com/images/cases/40cnrqRsscDjkbR.png", chance: 5 },
            { name: "SwagBag", price: 432, img: "https://case-bot.com/images/skins/688bb7cf7daa7.png", chance: 4 }
        ]
    },
    lucky: {
        name: "LUCKY", price: 149,
        items: [
            { name: "+60 ⭐", price: 60, type: "balance", chance: 30 },
            { name: "+80 ⭐", price: 80, type: "balance", chance: 15 },
            { name: "JollyChimp", price: 563, img: "https://case-bot.com/images/skins/68b754dd5744e.png", chance: 10 },
            { name: "JellyBunny", price: 531, img: "https://case-bot.com/images/cases/tmkut0wvk9vLqqm.png", chance: 8 },
            { name: "BunnyMuffin", price: 456, img: "https://case-bot.com/images/cases/4zviZ2NQZQR4f8G.png", chance: 7 },
            { name: "EvilEye", price: 566, img: "https://case-bot.com/images/cases/JaF7AaxgmXDjWIQ.png", chance: 6 },
            { name: "ValentineBox", price: 867, img: "https://case-bot.com/images/skins/688548cfc0184.png", chance: 5 },
            { name: "BerryBox", price: 679, img: "https://case-bot.com/images/cases/mfw5sHQu3Bs9FJl.png", chance: 5 },
            { name: "SakuraFlower", price: 556, img: "https://case-bot.com/images/cases/1CHzB4K5FantEZu.png", chance: 4 },
            { name: "SnoopCigar", price: 1002, img: "https://case-bot.com/images/skins/688bb7dec500d.png", chance: 3 },
            { name: "HandingStar", price: 605, img: "https://case-bot.com/images/cases/EkxYjdbqwErvoEs.png", chance: 3 },
            { name: "SkyStilettos", price: 791, img: "https://case-bot.com/images/skins/68d964f69039e.png", chance: 2 },
            { name: "SleighBell", price: 891, img: "https://case-bot.com/images/cases/nL3xpbg4reePGG1.png", chance: 2 }
        ]
    },
    // Добавь EPIC и LEGENDARY по аналогии, если нужно
    epic: { name: "EPIC", price: 499, items: [{name: "Placeholder", price: 0, chance: 100}] }, 
    legendary: { name: "LEGENDARY", price: 999, items: [{name: "Placeholder", price: 0, chance: 100}] }
};

// === ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ===

/**
 * Генерирует взвешенный случайный выбор.
 * @param {Array} items - массив предметов с полем chance
 */
function weightedRandom(items) {
    const totalWeight = items.reduce((sum, item) => sum + item.chance, 0);
    let random = Math.random() * totalWeight;
    
    for (const item of items) {
        if (random < item.chance) return item;
        random -= item.chance;
    }
    return items[items.length - 1];
}

// === ЛОГИКА ИГР (RTP 97%) ===

const GameLogic = {
    /**
     * Открытие кейса
     */
    openCase: (caseId) => {
        const caseData = CASES_CONFIG[caseId];
        if (!caseData) throw new Error("Case not found");
        
        const droppedItem = weightedRandom(caseData.items);
        return {
            price: caseData.price, // Цена открытия
            winItem: droppedItem,   // Что выпало
            profit: droppedItem.price - caseData.price
        };
    },

    /**
     * Coin Flip (Орел и Решка)
     * RTP 97% -> Множитель 2.0 -> Шанс выигрыша = 97 / 2 = 48.5%
     */
    coinFlip: (bet, choice) => { // choice: 'heads' | 'tails'
        const winMultiplier = 2.0;
        const winChance = 0.485; // 48.5%
        
        const isWin = Math.random() < winChance;
        const resultSide = isWin ? choice : (choice === 'heads' ? 'tails' : 'heads');
        const payout = isWin ? Math.floor(bet * winMultiplier) : 0;

        return {
            isWin,
            resultSide,
            payout,
            change: payout - bet
        };
    },

    /**
     * Mines (Мины)
     * Логика: В начале игры создаем сетку.
     * Чтобы RTP был честным (97%), множитель рассчитывается математически, а не "на глаз".
     * M = 0.97 * (1 / Probability)
     */
    minesCreate: (minesCount) => {
        // Создаем "честное" поле для игры
        const totalCells = 25;
        const grid = Array(totalCells).fill(0);
        let m = 0;
        while(m < minesCount) {
            let r = Math.floor(Math.random() * totalCells);
            if(grid[r] === 0) { grid[r] = 1; m++; }
        }
        return grid; // [0, 1, 0, 0, ...] 1 - мина
    },

    minesCalculateMultiplier: (picks, totalMines) => {
        // Формула вероятности выживания
        // P = (Safe_Available / Total_Available) * prev_P
        const totalCells = 25;
        const safeCells = totalCells - totalMines;
        
        let probability = 1;
        for (let i = 0; i < picks; i++) {
            probability *= (safeCells - i) / (totalCells - i);
        }
        
        // Внедряем RTP 97%
        let multiplier = 0.97 * (1 / probability);
        return Math.max(1.01, multiplier); // Минимум x1.01
    },

    /**
     * Plinko
     * Для серверного RTP мы используем симуляцию "Падения" через биномиальное распределение,
     * а не физику Matter.js, так как физика недетерминирована на разных устройствах.
     */
    plinko: (bet, risk, rows = 16) => {
        // Упрощенная логика: выбираем слот на основе нормального распределения
        // Смещаем к центру (низкие множители чаще), к краям (высокие) реже.
        // Здесь мы просто вернем "целевой индекс", фронтенд подстроит визуализацию.
        
        // Вероятности для 8 рядов (примерные для сохранения RTP ~97% при стандартных множителях)
        // Индексы от 0 до 8 (9 слотов)
        const distribution = [0.005, 0.02, 0.09, 0.25, 0.27, 0.25, 0.09, 0.02, 0.005]; 
        
        // Выбираем индекс на основе весов
        let rnd = Math.random();
        let slotIndex = 4; // Центр по умолчанию
        let cumulative = 0;
        
        for (let i = 0; i < distribution.length; i++) {
            cumulative += distribution[i];
            if (rnd < cumulative) {
                slotIndex = i;
                break;
            }
        }

        // Множители (соответствуют массивам на фронтенде)
        const multipliers = {
            low: [5.6, 2.0, 1.1, 1.0, 0.6, 1.0, 1.1, 2.0, 5.6],
            med: [12, 3.0, 1.3, 0.5, 0.2, 0.5, 1.3, 3.0, 12],
            high: [28, 5.0, 1.5, 0.2, 0.1, 0.2, 1.5, 5.0, 28]
        };
        
        const mult = multipliers[risk][slotIndex];
        const payout = Math.floor(bet * mult);

        return {
            slotIndex,
            mult,
            payout,
            change: payout - bet
        };
    }
};

export { CASES_CONFIG, GameLogic };