import os
from cmath import log
import datetime
from telebot.types import InlineKeyboardButton
import telebot
import pymongo
from datetime import timedelta
from time import sleep
from functools import wraps
from threading import Thread
import schedule
import pytz

utc = pytz.UTC

mongoUrl = os.environ['MONGO_URL']
botToken = os.environ['BOT_TOKEN']

bot = telebot.TeleBot(botToken)
mongoClient = pymongo.MongoClient(mongoUrl)
movaDB = mongoClient["deutsch"]
approveCheckChat = '363832661'
approveCommentChat = '651565885'

usersCollection = movaDB['users']


def mult_threading(func):
    @wraps(func)
    def wrapper(*args_, **kwargs_):
        import threading
        func_thread = threading.Thread(target=func,
                                       args=tuple(args_),
                                       kwargs=kwargs_)
        func_thread.start()
        return func_thread
    return wrapper


@mult_threading
def sendBonusToUsers():
    users = usersCollection.find(
        {'bonusState.isSended': False, 'bonusState.sendAt': {'$ne': None}})
    markup = telebot.types.InlineKeyboardMarkup()
    markup.add(
        InlineKeyboardButton(
            "Залишити відгук", callback_data='createReview'),
        InlineKeyboardButton(
            "Ні, дякую", callback_data='dismissReview')
    )
    for user in users:
        if user['bonusState'] and user['bonusState']["sendAt"]:
            userBonusDate = None

            if type(user['bonusState']['sendAt']) == str:
                userBonusDate = datetime.datetime.fromisoformat(
                    user['bonusState']['sendAt']
                )
            else:
                userBonusDate = utc.localize(user['bonusState']['sendAt'])
                
            if isinstance(userBonusDate, datetime.date) and userBonusDate < utc.localize(datetime.datetime.now()):
                bot.send_message(user['chatId'], text="Hallöchen🔥\n\n🙌🏼Ми обіцяли розказати про подарунок."
                                 "\n\nТак ось, це графік для самостійного вивчення німецької на 28 днів🔥"
                                 "\n\n🔹Це готовий план вивчення, з яким не буде питань «а що вчити сьогодні?»"
                                 "\n\nЩо потрібно, щоб отримати його?"
                                 "\n\n📌Залиште чесний відгук про чек-листи, які Ви отримали та дозвольте нам ділитися ним з іншими (ми поважаємо Вашу приватність, тому не будемо використовувати інформацію без Вашого дозволу)"
                                 "\n\n*Якщо Ви обираєте «написати відгук», то даєте нам право використовувати його (ділитися у наших соц.мережах)",
                                 reply_markup=markup)

                usersCollection.update_one(
                    {'chatId': int(user['chatId'])},
                    {
                        '$set': {
                            'bonusState': {
                                'isSended': True,
                                "sendAt": user['bonusState']["sendAt"]
                            }
                        }
                    }
                )


def runSchedule():
    while True:
        schedule.run_pending()
        sleep(1)


schedule.every(15000).minutes.do(sendBonusToUsers)
thread = Thread(target=runSchedule)
thread.start()


@bot.message_handler(commands=['start'])
def start(message):
    markup = telebot.types.ReplyKeyboardMarkup(
        resize_keyboard=True,
        one_time_keyboard=True
    )
    markup = telebot.types.InlineKeyboardMarkup()
    markup.add(
        telebot.types.InlineKeyboardButton(
            text='Сплатити',
            callback_data='pay'
        )
    )
    user = message.from_user
    candidate = usersCollection.find_one({'chatId': user.id})

    userData = {
        'chatId': message.chat.id,
        'username': user.username,
        'firstName': user.first_name,
        'last_name': user.last_name,
        'isApprove': False,
        'createdAt': datetime.datetime.now(),
        'isOnWriteComment': False,
        'bonusState': {
            'isSended': False,
            'sendAt': None
        }
    }

    if candidate is None:
        usersCollection.insert_one(userData)
    else:
        usersCollection.update_one(
            {'chatId': candidate['chatId']},
            {'$set': userData}
        )

    bot.send_message(message.chat.id,
                     "Hallöchen🔥 \n\n Вітаємо, розвиватись та вчитися новому - завжди правильне рішення🚀 "
                     "\n\n 📌 У Вас є можливість отримати уcі наші чек-листи лише за <b>6$</b>😍 "
                     "\n\n *Вам знадобиться українська банківська картка \n(Нащо Вам ті відсотки з євро карток😌) "
                     "\n\nНатисніть «сплатити», здійсніть платіж та отримайте посилання на чек-листи😊",
                     parse_mode='html', reply_markup=markup)


@bot.message_handler(content_types=['text'])
def bot_message(message):
    if message.text == 'Сплатити':
        bot.send_message(message.chat.id, "Ось наші реквізити⤵️*До сплати 235 UAH*  "
                                          "\n\n ⬛️  MonoBank <b>5375411500324913</b> "
                                          "\n\n 🟩 PrivatBank <b>5363542011377786</b> "
                                          "\n\n Після оплати відправте фото чека або скрін з оплатою (для перевірки)",
                         parse_mode='html')
    else:
        user = usersCollection.find_one({'chatId': message.chat.id})

        if user is not None:
            if user['isOnWriteComment']:
                markup = telebot.types.InlineKeyboardMarkup()
                markup.add(
                    telebot.types.InlineKeyboardButton(
                        text='Да',
                        callback_data='approveComment|' + str(message.chat.id)
                    ),
                    telebot.types.InlineKeyboardButton(
                        text='Нет',
                        callback_data='disapproveComment|' +
                                      str(message.chat.id)
                    )
                )
                bot.send_message(
                    chat_id=approveCommentChat,
                    text=message.text,
                    reply_markup=markup
                )


@bot.message_handler(content_types=['photo'])
def photo(message):
    bot.send_message(
        message.chat.id, "⌚️ Зачекайте, будь ласка, ми перевіряємо Ваш платіж..")
    markup = telebot.types.InlineKeyboardMarkup()
    markup.add(
        InlineKeyboardButton(
            "Да", callback_data='approveCheck|' + str(message.chat.id)),
        InlineKeyboardButton(
            "Нет", callback_data='disapproveCheck|' + str(message.chat.id))
    )

    bot.send_photo(chat_id=approveCheckChat,
                   photo=message.photo[0].file_id, caption=message.caption)

    username = ""
    if message.from_user.username is not None:
        username = message.from_user.username
    bot.send_message(chat_id=approveCheckChat,
                     text='UserName:' + '@' + username + '| \nИмя: ' + message.from_user.first_name,
                     reply_markup=markup)


@bot.callback_query_handler(func=lambda call: True)
def userAnswer(call):
    if 'pay' == call.data:
        bot.send_message(call.message.chat.id, "Ось наші реквізити⤵️*До сплати 235 UAH*  "
                                               "\n\n ⬛️  MonoBank <b>5375411500324913</b> "
                                               "\n\n 🟩 PrivatBank <b>5363542011377786</b> "
                                               "\n\n Після оплати відправте фото чека або скрін з оплатою (для перевірки)",
                         parse_mode='html')
    elif 'approve' in call.data:
        [action, chatId] = call.data.split('|')

        if action == 'approveCheck':
            usersCollection.update_one(
                {'chatId': int(chatId)},
                {
                    '$set': {
                        'isApprove': True,
                        'bonusState': {
                            'isSended': False,
                            'sendAt': datetime.datetime.today() + timedelta(seconds=5)
                        }
                    }
                }
            )

            bot.send_message(chatId, "Вітаємо🎉\n🔻Переходьте за посиланням та забирайте чек-листи "
                                     "https://drive.google.com/drive/folders/1ygBA_Tbp-BVLtonB-oPAzHwea-w3flzS"
                                     "\n\n📌Обов’язково продивіться усі, не відкладайте свій розвиток на подалі"
                                     "\n\nВже за декілька днів ми розповімо, як  отримати додатковий подарунок🎁")
        elif action == 'disapproveCheck':
            bot.send_message(
                chatId,
                "😔Сталася помилка. Напишіть, будь ласка, у підтримку за контактами в описанні бота."
            )
        elif action == 'approveComment':
            bot.send_message(
                chat_id=chatId, text='Дякуємо, за довіру до наших продуктів і за те, що читаєте нас❤️')
            doc_file = open("graphic.pdf", "rb")
            bot.send_document(chatId, doc_file)
        elif action == 'disapproveComment':
            markup = telebot.types.InlineKeyboardMarkup()
            markup.add(telebot.types.InlineKeyboardButton(
                text='Спробую', callback_data='createReview'))
            markup.add(telebot.types.InlineKeyboardButton(
                text='Ні, дякую', callback_data='dismissReview'))

            bot.send_message(
                chat_id=chatId, text='😊Спробуйте ще раз, або відмовтесь', reply_markup=markup)
    elif 'createReview' == call.data:
        chatId = call.message.chat.id
        bot.send_message(
            chatId,
            "Напишіть свій відгук нижче, можете використовувати наступний план⤵️ \n\n️"
            "🔹Якщо встигли скористатися матеріалами "
            "\n- що можете відмітити, що сподобалося Вам у чек-листах "
            "\n- який або які з них допомогли Вам більш за все та чим саме "
            "\n- чого не вистачило, що б хотіли додати "
            "\n\n🔹Якщо лише продивилися  - що можете відмітити, що сподобалося Вам у чек-листах - чи вважаєте Ви їх корисними, з чим вони можуть Вам допомогти "
            "\n\nМи обробимо Ваш відгук і якнайшвидше відправимо Вам подарунок🎁", parse_mode='html'
        )

        usersCollection.update_one(
            {'chatId': chatId}, {'$set': {'isOnWriteComment': True}}
        )
    elif 'dismissReview' == call.data:
        bot.send_message(
            call.message.chat.id,
            "Якщо Ви все ще бажаєте отримати графік для самостійного вивчення, пропонуємо Вам пройти опитування (3-5 хвилин) за посиланням \nhttps://forms.gle/4EjPSJoaMNtcNZyW9\n, після чого отримаєте файл😊  "
            # делать цикл с попыткой
            "\n Дякуємо, за довіру до наших продуктів і за те, що читаєте нас ❤️", parse_mode='html'
        )


bot.infinity_polling(none_stop=True)
