const BOT_TOKEN = "8574280535:AAGcl6XMIzOvtz6Tp4p7fR7PZhc-VjOj7_s";

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { amount, label } = req.body;

    const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/createInvoiceLink`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: "Пополнение AlimCase",
        description: label || `Покупка ${amount} звезд`,
        payload: `topup_${Date.now()}_${Math.random()}`,
        provider_token: "", // Для Stars пусто
        currency: "XTR",
        prices: [{ label: "Звезды", amount: parseInt(amount) }]
      })
    });

    const data = await response.json();
    if (data.ok) {
      return res.status(200).json({ ok: true, invoiceLink: data.result });
    } else {
      return res.status(500).json({ ok: false, error: data.description });
    }
  } catch (error) {
    return res.status(500).json({ ok: false, error: "Internal Error" });
  }
}