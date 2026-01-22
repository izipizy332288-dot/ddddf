const BOT_TOKEN = "8574280535:AAGcl6XMIzOvtz6Tp4p7fR7PZhc-VjOj7_s";
const CHANNEL_ID = "-1003651760859"; 

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { user_id, username, item_name, price } = req.body;

    // Обрезаем имя для callback_data (лимит телеграма)
    const shortName = item_name.length > 15 ? item_name.substring(0, 15) + "..." : item_name;
    const cleanName = shortName.replace(/:/g, ""); // Убираем двоеточия чтобы не ломать парсер

    const text = `
⚡️ <b>ЗАЯВКА НА ВЫВОД</b>

👤 <b>Игрок:</b> @${username || "hidden"} (ID: <code>${user_id}</code>)
🎁 <b>Предмет:</b> ${item_name}
💰 <b>Цена:</b> ${price} ⭐

<i>Статус: Ожидает решения...</i>
    `;

    const keyboard = {
      inline_keyboard: [
        [
          { text: "✅ Одобрить", callback_data: `wd:ap:${user_id}:${cleanName}` },
          { text: "❌ Отклонить", callback_data: `wd:rj:${user_id}:${cleanName}` }
        ]
      ]
    };

    const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHANNEL_ID,
        text: text,
        parse_mode: "HTML",
        reply_markup: keyboard
      })
    });

    const data = await response.json();
    if (data.ok) return res.status(200).json({ ok: true });
    else return res.status(500).json({ ok: false, error: data.description });

  } catch (error) {
    return res.status(500).json({ ok: false, error: "Internal Error" });
  }
}