// api/play.js
import { GameLogic, CASES_CONFIG } from './engine.js';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { type, userId, bet, params, currentBalance } = req.body;

        // 1. Простейшая Валидация
        if (!userId) return res.status(400).json({ error: "No user ID" });
        // В РЕАЛЬНОСТИ: const userBalance = await db.getBalance(userId);
        let userBalance = parseFloat(currentBalance) || 0; 
        
        let result = {};
        let cost = 0;

        // 2. Роутинг логики
        if (type === 'case') {
            const { caseId } = params;
            const caseData = CASES_CONFIG[caseId];
            if (!caseData) return res.status(400).json({ error: "Invalid Case" });
            
            cost = caseData.price;
            if (userBalance < cost) return res.status(402).json({ error: "Insufficient funds" });

            const outcome = GameLogic.openCase(caseId);
            result = {
                type: 'case_result',
                item: outcome.winItem,
                profit: outcome.profit
            };
            // Обновляем баланс (в базе данных это был бы await db.addBalance...)
            userBalance += outcome.profit; 
            // profit уже учитывает вычет цены: (ItemPrice - CasePrice)
            // Но логичнее так: NewBal = OldBal - Price + ItemPrice
            // GameLogic.openCase возвращает profit, но мы пересчитаем явно для надежности:
            userBalance = (parseFloat(currentBalance) - cost) + outcome.winItem.price;

        } else if (type === 'coinflip') {
            const { choice } = params; // 'heads' or 'tails'
            cost = parseFloat(bet);
            if (userBalance < cost) return res.status(402).json({ error: "Insufficient funds" });

            const outcome = GameLogic.coinFlip(cost, choice);
            result = outcome;
            userBalance = (userBalance - cost) + outcome.payout;

        } else if (type === 'plinko') {
            const { risk } = params;
            cost = parseFloat(bet);
            if (userBalance < cost) return res.status(402).json({ error: "Insufficient funds" });

            const outcome = GameLogic.plinko(cost, risk);
            result = outcome;
            userBalance = (userBalance - cost) + outcome.payout;

        } else if (type === 'mines_start') {
            // Для мин нужно хранить состояние на сервере (Redis).
            // Для упрощения без базы, вернем всю сетку (ЭТО НЕБЕЗОПАСНО, НО РАБОТАЕТ БЕЗ БД)
            // В идеале: сохранить grid в БД по ID игры.
            const { minesCount } = params;
            cost = parseFloat(bet);
            if (userBalance < cost) return res.status(402).json({ error: "Insufficient funds" });
            
            const grid = GameLogic.minesCreate(minesCount);
            result = { grid: grid, status: 'active' };
            userBalance -= cost; // Снимаем ставку при старте
        
        } else if (type === 'mines_cashout') {
            // В реальном проекте: проверить серверную сессию, выиграл ли он
            // Здесь просто доверяем переданному выигрышу (так как нет БД)
            const { winAmount } = params;
            userBalance += parseFloat(winAmount);
            result = { status: 'cashed_out' };
        }

        // 3. Ответ
        // В РЕАЛЬНОСТИ: await db.saveBalance(userId, userBalance);
        return res.status(200).json({
            ok: true,
            balance: Math.floor(userBalance), // Возвращаем новый баланс
            data: result
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Server Error" });
    }
}