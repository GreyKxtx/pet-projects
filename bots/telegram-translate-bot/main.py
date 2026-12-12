import os
import asyncio
from  aiogram import Bot, Dispatcher, F
from  aiogram.filters import Command
from aiogram.types import  Message
from googletrans import Translator

bot = Bot(os.environ["BOT_TOKEN"])
dp = Dispatcher()

@dp.message(Command("start"))
async def start(message:Message):
    await message.answer(f"Hello {message.from_user.first_name}")

@dp.channel_post()
async def echo_channel_post(message: Message):
    from_chat_id = message.chat.id  # ID канала, из которого пришло сообщение
    to_chat_id_eng = -1002028374974  # ID канала, в который нужно переслать сообщение (на английском)
    to_chat_id_spanish = -1002050266264  # ID канала, в который нужно переслать сообщение (на испанском)
    to_chat_id_hindi = -1001875115344  # ID канала, в который нужно переслать сообщение (на хинди)

    if message.photo:  # Если есть фотография
        photo_id = message.photo[-1].file_id  # ID фотографии из оригинального сообщения
    else:
        photo_id = None

    original_text = message.caption or message.text  # Текст оригинального сообщения

    # Переводим текст
    translator = Translator()
    translated_text_eng = translator.translate(original_text, dest='en').text
    translated_text_spanish = translator.translate(original_text, dest='es').text
    translated_text_hindi = translator.translate(original_text, dest='hi').text

    print("Фото и текст в основном канале с переводом")

    if photo_id:
        await bot.send_photo(chat_id=to_chat_id_eng, photo=photo_id, caption=translated_text_eng)
        await bot.send_photo(chat_id=to_chat_id_spanish, photo=photo_id, caption=translated_text_spanish)
        await bot.send_photo(chat_id=to_chat_id_hindi, photo=photo_id, caption=translated_text_hindi)
    else:
        await bot.send_message(chat_id=to_chat_id_eng, text=translated_text_eng)
        await bot.send_message(chat_id=to_chat_id_spanish, text=translated_text_spanish)
        await bot.send_message(chat_id=to_chat_id_hindi, text=translated_text_hindi)



@dp.message(Command(commands=[""]))
async def main():
    await bot.delete_webhook(drop_pending_updates=True)
    await dp.start_polling(bot)

if __name__ == "__main__":
    asyncio.run(main())
