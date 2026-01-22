import asyncio
import logging
from aiogram import Bot, Dispatcher, F
from aiogram.types import (
    Message, CallbackQuery, PreCheckoutQuery, ContentType,
    InlineKeyboardMarkup, InlineKeyboardButton, WebAppInfo
)

# === КОНФИГУРАЦИЯ ===
# Твой токен и ID (взял из твоих файлов)
TOKEN = "8574280535:AAGcl6XMIzOvtz6Tp4p7fR7PZhc-VjOj7_s"
ADMIN_ID = 6769284824
CHANNEL_ID = -1003651760859

logging.basicConfig(level=logging.INFO)
bot = Bot(token=TOKEN)
dp = Dispatcher()

# 1. Start - ТУТ ИЗМЕНЕНИЯ: ДОБАВЛЕНА КНОПКА ОТКРЫТИЯ
@dp.message(F.text == "/start")
async def start(message: Message):
    # Создаем кнопку, которая открывает твое приложение
    markup = InlineKeyboardMarkup(inline_keyboard=[
        [
            InlineKeyboardButton(
                text="🚀 ИГРАТЬ В ALIMCASE", 
                web_app=WebAppInfo(url="https://drfff.vercel.app/")
            )
        ]
    ])
    
    await message.answer(
        "👋 <b>Добро пожаловать в AlimCase Ultimate!</b>\n\n"
        "Открывай кейсы, играй в мини-игры и выводи призы.\n"
        "Жми кнопку ниже, чтобы начать 👇",
        parse_mode="HTML",
        reply_markup=markup
    )

# 2. Обработка кнопок в канале (Одобрить/Отклонить вывод)
@dp.callback_query(F.data.startswith("wd:"))
async def process_decision(callback: CallbackQuery):
    try:
        # data format: wd:ap:12345:ItemName
        parts = callback.data.split(":")
        action = parts[1]
        user_id = int(parts[2])
        # Собираем имя предмета обратно, если оно было разделено (хотя мы убирали :)
        item_name = parts[3] 

        original_text = callback.message.text or callback.message.caption
        
        if action == "ap":
            # --- ОДОБРЕНО ---
            await callback.message.edit_text(
                f"{original_text}\n\n✅ <b>ОДОБРЕНО АДМИНОМ</b>",
                parse_mode="HTML", reply_markup=None
            )
            # Уведомляем игрока
            try:
                await bot.send_message(user_id, f"✅ <b>ВЫВОД ОДОБРЕН!</b>\nПредмет: {item_name}\nСредства/предмет отправлены.")
            except:
                pass # Если юзер заблочил бота
            
        elif action == "rj":
            # --- ОТКЛОНЕНО ---
            await callback.message.edit_text(
                f"{original_text}\n\n❌ <b>ОТКЛОНЕНО</b>",
                parse_mode="HTML", reply_markup=None
            )
            try:
                await bot.send_message(user_id, f"❌ <b>ВЫВОД ОТКЛОНЕН.</b>\nПредмет: {item_name}\nОбратитесь в поддержку.")
            except:
                pass

        await callback.answer("Готово")
    except Exception as e:
        print(f"Error: {e}")
        await callback.answer("Ошибка обработки", show_alert=True)

# 3. Платежи (Pre-Checkout) - Подтверждение готовности принять оплату
@dp.pre_checkout_query()
async def process_pre_checkout(pre_checkout_query: PreCheckoutQuery):
    await bot.answer_pre_checkout_query(pre_checkout_query.id, ok=True)

# 4. Успешный платеж (Срабатывает, когда оплата прошла)
@dp.message(F.content_type == ContentType.SUCCESSFUL_PAYMENT)
async def process_successful_payment(message: Message):
    pmt = message.successful_payment
    amount = pmt.total_amount  # Сумма в минимальных единицах (для звезд это само количество)
    
    # Здесь можно дополнительно уведомить админа или записать лог
    print(f"💰 Оплата прошла: {amount} XTR от {message.from_user.id}")
    
    await message.answer(
        f"💸 <b>Оплата {amount} звезд прошла успешно!</b>\n"
        "Ваш баланс в приложении пополнен.",
        parse_mode="HTML"
    )

# === ЗАПУСК ===
async def main():
    print("Бот запущен...")
    await bot.delete_webhook(drop_pending_updates=True)
    await dp.start_polling(bot)

if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("Бот остановлен")