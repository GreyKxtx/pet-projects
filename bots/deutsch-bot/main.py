import os
import telebot

from telebot import types
from threading import Timer


Token = os.environ['BOT_TOKEN']
bot = telebot.TeleBot(Token)
AdminChatID = "363832661"
#IraChatID = "651565885"
KiryaChat = "421469003"
User_Mass = []
User_Mass_Offer = []

@bot.message_handler(commands=['start'])
def start(message):
    markup = types.ReplyKeyboardMarkup(resize_keyboard=True, one_time_keyboard=True)
    item1 = types.KeyboardButton('Сплатити')
    markup.add(item1)
    bot.send_message(message.chat.id,
                     "Hallöchen🔥 \n\n Вітаємо, розвиватись та вчитися новому - завжди правильне рішення🚀 "
                     "\n\n 📌 У Вас є можливість отримати уcі наші чек-листи лише за <b>2$</b>😍 "
                     "\n\n *Вам знадобиться українська банківська картка \n(Нащо Вам ті відсотки з євро карток😌) "
                     "\n\nНатисніть «сплатити», здійсніть платіж та отримайте посилання на чек-листи😊",
                     parse_mode='html', reply_markup=markup)


@bot.message_handler(content_types=['text'])
def bot_message(message):
    index = find(User_Mass_Offer,'ID',message.from_user.id)
    if index != -1 :
        menu2 = telebot.types.InlineKeyboardMarkup()
        menu2.add(telebot.types.InlineKeyboardButton(text='Да', callback_data='1'))
        menu2.add(telebot.types.InlineKeyboardButton(text='Нет', callback_data='2'))
        bot.send_message(chat_id=KiryaChat,text=message.text,reply_markup=menu2)
        User_Mass_Offer[index]["isChecked"] = True

    else:
        if message.chat.type == 'private':
            if message.text == 'Сплатити':
                bot.send_message(message.chat.id, "Ось наші реквізити⤵️*До сплати 75 UAH*  "
                                                  "\n\n ⬛  MonoBank <b>5375411500324913</b> "
                                                  "\n\n 🟩 PrivatBank <b>5363542011377786</b> "
                                                  "\n\n Після оплати відправте фото чека або скрін з оплатою (для перевірки)",parse_mode='html')

        if message.text == 'Залишити відгук':
            bot.send_message(message.chat.id,
                             "Напишіть свій відгук нижче, можете використовувати наступний план⤵️ \n\n️"
                             "🔹Якщо встигли скористатися матеріалами "
                             "\n- що можете відмітити, що сподобалося Вам у чек-листах "
                             "\n- який або які з них допомогли Вам більш за все та чим саме "
                             "\n- чого не вистачило, що б хотіли додати "
                             "\n\n🔹Якщо лише продивилися  - що можете відмітити, що сподобалося Вам у чек-листах - чи вважаєте Ви їх корисними, з чим вони можуть Вам допомогти "
                             "\n\nМи обробимо Ваш відгук і якнайшвидше відправимо Вам подарунок🎁", parse_mode='html')
            User_Mass_Offer.append(dict(username=message.from_user.first_name, ID=message.from_user.id, isChecked=False))

        if message.text == 'Ні, дякую':
            bot.send_message(message.chat.id,
                             "Якщо Ви все ще бажаєте отримати графік для самостійного вивчення, пропонуємо Вам пройти опитування (3-5 хвилин) за посиланням, після чого отримаєте файл😊  "
                             "\n Дякуємо, за довіру до наших продуктів і за те, що читаєте нас ❤️", parse_mode='html')




@bot.message_handler(content_types=['photo'])
def photo(message):
    bot.send_message(message.chat.id,"⌚ Зачекайте, будь ласка, ми перевіряємо Ваш платіж..")
    menu1 = telebot.types.InlineKeyboardMarkup()
    menu1.add(telebot.types.InlineKeyboardButton(text='Да', callback_data='Yes'))
    menu1.add(telebot.types.InlineKeyboardButton(text='Нет', callback_data='No'))

    bot.send_photo(chat_id=AdminChatID, photo=message.photo[0].file_id, caption=message.caption)
    sendedMessage= bot.send_message(chat_id=AdminChatID,text='UserName:'+'@'+message.from_user.username + '\nИмя: '+ message.from_user.first_name,reply_markup = menu1)
    User_Mass.append(dict(username=message.from_user.first_name, chatID=message.chat.id, messageID=sendedMessage.message_id ))
    print(message)



@bot.callback_query_handler(func=lambda call: True)
def Answer(call):

    if call.data == '1':
        index = find(User_Mass_Offer, 'isChecked', True)
        if index != -1:
            bot.send_message(chat_id=User_Mass_Offer[index]["ID"], text='Дякуємо, за довіру до наших продуктів і за те, що читаєте нас❤️')
            User_Mass_Offer.pop(index)

    elif call.data == '2':
        index = find(User_Mass_Offer, 'isChecked', True)
        if index != -1:
            menu1 = telebot.types.InlineKeyboardMarkup()
            menu1.add(telebot.types.InlineKeyboardButton(text='Спробую', callback_data='Y'))
            menu1.add(telebot.types.InlineKeyboardButton(text='Нет', callback_data='N'))

            bot.send_message(chat_id=User_Mass_Offer[index]["ID"], text='Спробуйте ще раз або відмовтесь', reply_markup=menu1)

    if call.data == 'Yes':
        currentUser = User_Mass.pop()
        bot.send_message(currentUser["chatID"], "Вітаємо🎉\n🔻Переходьте за посиланням та забирайте чек-листи "
                                                "https://ru.pinterest.com/pin/884887026759103456/"
                                                "\n\n📌Обов’язково продивіться усі, не відкладайте свій розвиток на подалі"
                                                "\n\nВже за декілька днів ми розповімо, як  отримати додатковий подарунок🎁")
    elif call.data == 'No':
        currentUser = User_Mass.pop()
        bot.send_message(currentUser["chatID"], "😔Произошли некие проблемы свяжитесь с менеджером")

    if call.data == 'Y':
        bot.send_message(chat_id=call.from_user.id,
                         text="Напишіть свій відгук нижче, можете використовувати наступний план⤵️ \n\n️"
                              "🔹Якщо встигли скористатися матеріалами "
                              "\n- що можете відмітити, що сподобалося Вам у чек-листах "
                              "\n- який або які з них допомогли Вам більш за все та чим саме "
                              "\n- чого не вистачило, що б хотіли додати "
                              "\n\n🔹Якщо лише продивилися  - що можете відмітити, що сподобалося Вам у чек-листах - чи вважаєте Ви їх корисними, з чим вони можуть Вам допомогти "
                              "\n\nМи обробимо Ваш відгук і якнайшвидше відправимо Вам подарунок🎁", parse_mode='html')

    elif call.data == 'N':
        bot.send_message(chat_id=call.from_user.id,
                         text="Якщо Ви все ще бажаєте отримати графік для самостійного вивчення, пропонуємо Вам пройти опитування (3-5 хвилин) за посиланням, після чого отримаєте файл😊  "
                              "\n Дякуємо, за довіру до наших продуктів і за те, що читаєте нас ❤️")
        User_Mass_Offer.pop(index)



    def messageAfterTime():
        markup = types.ReplyKeyboardMarkup(resize_keyboard=True, one_time_keyboard=True)
        btn1 = types.KeyboardButton("Залишити відгук")
        btn2 = types.KeyboardButton("Ні, дякую")
        markup.add(btn1,btn2)
        #menu1 = telebot.types.InlineKeyboardMarkup()
        #menu1.add(telebot.types.InlineKeyboardButton(text='Залишити відгук', callback_data='Y'))
        #menu1.add(telebot.types.InlineKeyboardButton(text='Нет', callback_data='N'))

        bot.send_message(currentUser["chatID"], text="Hallöchen🔥\n\n🙌🏼Ми обіцяли розказати про подарунок."
                                                     "\n\nТак ось, це графік для самостійного вивчення німецької на 28 днів🔥"
                                                     "\n\n🔹Це готовий план вивчення, з яким не буде питань «а що вчити сьогодні?»"
                                                     "\n\nЩо потрібно, щоб отримати його?"
                                                     "\n\n📌Залиште чесний відгук про чек-листи, які Ви отримали та дозвольте нам ділитися ним з іншими (ми поважаємо Вашу приватність, тому не будемо використовувати інформацію без Вашого дозволу)"
                                                     "\n\n*Якщо Ви обираєте «написати відгук», то даєте нам право використовувати його (ділитися у наших соц.мережах)",reply_markup=markup)

    t = Timer(3, messageAfterTime)
    t.start()

def find(lst, key, value):
    for i, dic in enumerate(lst):
        if dic[key] == value:
            return i
    return -1

bot.infinity_polling(none_stop=True)