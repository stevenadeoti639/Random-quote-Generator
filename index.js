const quotes = [
  // Isaac Newton Quotes
  "\"If I have seen further it is by standing on the shoulders of Giants.\" - Isaac Newton",
  "\"What we know is a drop, what we don't know is an ocean.\" - Isaac Newton",
  "\"I can calculate the motion of heavenly bodies, but not the madness of people.\" - Isaac Newton",
  "\"Truth is ever to be found in simplicity, and not in the multiplicity and confusion of things.\" - Isaac Newton",
  "\"Tact is the knack of making a point without making an enemy.\" - Isaac Newton",
  "\"No great discovery was ever made without a bold guess.\" - Isaac Newton",
  "\"If I have ever made any valuable discoveries, it has been due more to patient attention, than to any other talent.\" - Isaac Newton",
  "\"Live your life as an exclamation rather than an explanation.\" - Isaac Newton",
  "\"Errors are not in the art but in the artificers.\" - Isaac Newton",
  "\"We build too many walls and not enough bridges.\" - Isaac Newton",

  // Classic & Inspirational Quotes
  "\"The only way to do great work is to love what you do.\" - Steve Jobs",
  "\"Life is what happens when you're busy making other plans.\" - John Lennon",
  "\"The future belongs to those who believe in the beauty of their dreams.\" - Eleanor Roosevelt",
  "\"It does not matter how slowly you go as long as you do not stop.\" - Confucius",
  "\"In the end, it's not the years in your life that count. It's the life in your years.\" - Abraham Lincoln",
  "\"The purpose of our lives is to be happy.\" - Dalai Lama",
  "\"Get busy living or get busy dying.\" - Stephen King",
  "\"You only live once, but if you do it right, once is enough.\" - Mae West",
  "\"Many of life's failures are people who did not realize how close they were to success when they gave up.\" - Thomas A. Edison",
  "\"If you want to live a happy life, tie it to a goal, not to people or things.\" - Albert Einstein",
  "\"Success is not final, failure is not fatal: it is the courage to continue that counts.\" - Winston Churchill",
  "\"Believe you can and you're halfway there.\" - Theodore Roosevelt",
  "\"Your time is limited, so don't waste it living someone else's life.\" - Steve Jobs",
  "\"Do what you can, with what you have, where you are.\" - Theodore Roosevelt",
  "\"Everything you've ever wanted is on the other side of fear.\" - George Addair",
  "\"Hardships often prepare ordinary people for an extraordinary destiny.\" - C.S. Lewis",
  "\"Dream big and dare to fail.\" - Norman Vaughan",
  "\"The best way to predict the future is to create it.\" - Peter Drucker",
  "\"Act as if what you do makes a difference. It does.\" - William James",
  "\"What we think, we become.\" - Buddha",
  "\"Turn your wounds into wisdom.\" - Oprah Winfrey",
  "\"Happiness is not something ready-made. It comes from your own actions.\" - Dalai Lama",
  "\"Start where you are. Use what you have. Do what you can.\" - Arthur Ashe",
  "\"Don't watch the clock; do what it does. Keep going.\" - Sam Levenson",
  "\"A journey of a thousand miles begins with a single step.\" - Lao Tzu",
  "\"Never let the fear of striking out keep you from playing the game.\" - Babe Ruth",
  "\"Money and success don't change people; they merely amplify what is already there.\" - Will Smith",
  "\"Not how long, but how well you have lived is the main thing.\" - Seneca",
  "\"If life were predictable it would cease to be life, and be without flavor.\" - Eleanor Roosevelt",
  "\"The whole secret of a successful life is to find out what is one's destiny to do, and then do it.\" - Henry Ford",
  "\"In order to write about life first you must live it.\" - Ernest Hemingway",
  "\"The big lesson in life is never be scared of anyone or anything.\" - Frank Sinatra",
  "\"Sing like no one's listening, love like you've never been hurt, dance like nobody's watching.\" - Mark Twain",
  "\"Curiosity about life in all of its aspects is still the secret of great creative people.\" - Leo Burnett",
  "\"Life is not a problem to be solved, but a reality to be experienced.\" - Søren Kierkegaard",
  "\"The unexamined life is not worth living.\" - Socrates",
  "\"Keep smiling, because life is a beautiful thing and there's so much to smile about.\" - Marilyn Monroe",
  "\"Life is a long lesson in humility.\" - James M. Barrie",
  "\"In three words I can sum up everything I've learned about life: it goes on.\" - Robert Frost",
  "\"Love the life you live. Live the life you love.\" - Bob Marley",
  "\"Life is either a daring adventure or nothing at all.\" - Helen Keller",
  "\"You have brains in your head. You have feet in your shoes. You can steer yourself any direction you choose.\" - Dr. Seuss",
  "\"Life is made of ever so many partings welded together.\" - Charles Dickens",
  "\"Your time is way too valuable to be wasting on people that can't accept who you are.\" - Turcois Ominek",
  "\"Life is trying things to see if they work.\" - Ray Bradbury",
  "\"Do not go where the path may lead, go instead where there is no path and leave a trail.\" - Ralph Waldo Emerson",
  "\"You will face many defeats in life, but never let yourself be defeated.\" - Maya Angelou",
  "\"In the depth of winter, I finally learned that within me there lay an invincible summer.\" - Albert Camus",
  "\"Only a life lived for others is a life worthwhile.\" - Albert Einstein",
  "\"Live in the sunshine, swim the sea, drink the wild air.\" - Ralph Waldo Emerson",
  "\"Go confidently in the direction of your dreams! Live the life you've imagined.\" - Henry David Thoreau",
  "\"The greatest glory in living lies not in never falling, but in rising every time we fall.\" - Nelson Mandela",
  "\"Life is really simple, but we insist on making it complicated.\" - Confucius",
  "\"May you live all the days of your life.\" - Jonathan Swift",
  "\"Life itself is the most wonderful fairy tale.\" - Hans Christian Andersen",
  "\"Do not let making a living prevent you from making a life.\" - John Wooden",
  "\"Life is ours to be spent, not to be saved.\" - D. H. Lawrence",
  "\"Keep calm and carry on.\" - Winston Churchill",
  "\"Maybe that's what life is... a wink of the eye and winking stars.\" - Jack Kerouac",
  "\"Life is a flower of which love is the honey.\" - Victor Hugo",
  "\"Imagination is more important than knowledge.\" - Albert Einstein",
  "\"It always seems impossible until it's done.\" - Nelson Mandela",
  "\"Nothing in life is to be feared, it is only to be understood.\" - Marie Curie",
  "\"The secret of getting ahead is getting started.\" - Mark Twain",
  "\"Well done is better than well said.\" - Benjamin Franklin",
  "\"Whether you think you can or you think you can't, you're right.\" - Henry Ford",
  "\"I have not failed. I've just found 10,000 ways that won't work.\" - Thomas A. Edison",
  "\"Happiness depends upon ourselves.\" - Aristotle",
  "\"Change your thoughts and you change your world.\" - Norman Vincent Peale",
  "\"Strive not to be a success, but rather to be of value.\" - Albert Einstein",
  "\"You miss 100% of the shots you don't take.\" - Wayne Gretzky",
  "\"The mind is everything. What you think you become.\" - Buddha",
  "\"An unexamined life is not worth living.\" - Socrates",
  "\"Eighty percent of success is showing up.\" - Woody Allen",
  "\"Your time is limited, don't waste it living someone else's life.\" - Steve Jobs",
  "\"Winning isn't everything, but wanting to win is.\" - Vince Lombardi",
  "\"I am not a product of my circumstances. I am a product of my decisions.\" - Stephen Covey",
  "\"Every child is an artist. The problem is how to remain an artist once he grows up.\" - Pablo Picasso",
  "\"You can never cross the ocean until you have the courage to lose sight of the shore.\" - Christopher Columbus",
  "\"Either you run the day, or the day runs you.\" - Jim Rohn",
  "\"The two most important days in your life are the day you are born and the day you find out why.\" - Mark Twain",
  "\"Whatever you can do, or dream you can, begin it. Boldness has genius, power and magic in it.\" - Johann Wolfgang von Goethe",
  "\"The best revenge is massive success.\" - Frank Sinatra",
  "\"People often say that motivation doesn't last. Well, neither does bathing. That's why we recommend it daily.\" - Zig Ziglar",
  "\"Life shrinks or expands in proportion to one's courage.\" - Anaïs Nin",
  "\"If you hear a voice within you say 'you cannot paint,' then by all means paint and that voice will be silenced.\" - Vincent Van Gogh",
  "\"There is only one way to avoid criticism: do nothing, say nothing, and be nothing.\" - Aristotle",
  "\"Ask and it will be given to you; search, and you will find; knock and the door will be opened for you.\" - Jesus",
  "\"The only person you are destined to become is the person you decide to be.\" - Ralph Waldo Emerson",
  "\"Go as far as you can see; when you get there, you'll be able to see further.\" - Thomas Carlyle",
  "\"Certain things catch your eye, but pursue only those that capture the heart.\" - Ancient Indian Proverb",
  "\"Believe and act as if it were impossible to fail.\" - Charles Kettering",
  "\"When I stand before God at the end of my life, I would hope that I would not have a single bit of talent left and could say, I used everything you gave me.\" - Erma Bombeck",
  "\"Few things can help an individual more than to place responsibility on him, and to let him know that you trust him.\" - Booker T. Washington",
  "\"When everything seems to be going against you, remember that the airplane takes off against the wind, not with it.\" - Henry Ford"
];





const usedIndexes = new Set()
const quoteElement = document.getElementById("quote")

function generateQuote() {
    if (usedIndexes.size >= quotes.length) {
        usedIndexes.clear()
    }
    while (true) {
            const randomIdx = Math.floor(Math.random() * quotes.length)

            if (usedIndexes.has(randomIdx)) continue

              const quote = quotes[randomIdx]
              quoteElement.innerHTML = quote;
              usedIndexes.add(randomIdx)
              break
    }
}