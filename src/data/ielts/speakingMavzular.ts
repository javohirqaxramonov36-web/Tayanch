// IELTS Speaking mavzular banki: Tayanch uchun yozilgan original mashq savollari, rasmiy IELTS savoli emas.
// Har mavzu: Part 1 (4 savol), Part 2 kartochkasi, unga bog'langan Part 3 (4 savol). Inglizcha matnni muallif tekshiradi.
export type SpeakingTema = 'people' | 'places' | 'daily' | 'technology' | 'society' | 'experiences';

export interface SpeakingMavzu {
  id: string;
  tema: SpeakingTema;
  nomi: string;
  part1: string[];
  karta: { mavzu: string; bandlar: string[]; explain: string };
  part3: string[];
}

export const SPEAKING_TEMALAR: { id: SpeakingTema; nomi: string }[] = [
  { id: 'people', nomi: 'People' },
  { id: 'places', nomi: 'Places' },
  { id: 'daily', nomi: 'Daily life' },
  { id: 'technology', nomi: 'Technology' },
  { id: 'society', nomi: 'Society' },
  { id: 'experiences', nomi: 'Experiences' },
];

export const speakingMavzular: SpeakingMavzu[] = [
  {
    id: 'home', tema: 'places', nomi: 'Home',
    part1: ['Do you live in a house or a flat?', 'Which room in your home do you like most? Why?', 'What would you change about your home if you could?', 'Do you plan to live in the same place in the future?'],
    karta: { mavzu: 'Describe a home you would like to live in one day.', bandlar: ['where it would be', 'what it would look like', 'who you would live there with'], explain: 'and explain why this kind of home appeals to you.' },
    part3: ['Why do many young people move away from their family home?', 'Is it better to rent or to buy a home? Why?', 'How have homes changed compared with your grandparents’ time?', 'Should governments help people buy their first home?'],
  },
  {
    id: 'study', tema: 'daily', nomi: 'Work and study',
    part1: ['Do you work or are you a student?', 'What do you enjoy most about your studies or job?', 'Do you prefer studying alone or with other people?', 'What time of day do you work best?'],
    karta: { mavzu: 'Describe a subject you enjoyed learning at school.', bandlar: ['what the subject was', 'who taught it', 'what you learned in it'], explain: 'and explain why you enjoyed it.' },
    part3: ['What makes a good teacher?', 'Should schools teach more practical skills? Why?', 'How is studying online different from studying in a classroom?', 'Do exams show how much a student really knows?'],
  },
  {
    id: 'phone', tema: 'technology', nomi: 'Mobile phones',
    part1: ['How often do you use your phone each day?', 'What do you use your phone for most?', 'Have you ever tried to spend a day without your phone?', 'Do you prefer calling people or sending messages?'],
    karta: { mavzu: 'Describe an app or a website you use often.', bandlar: ['what it is', 'how you found it', 'what you use it for'], explain: 'and explain why it is useful to you.' },
    part3: ['At what age should children have their own phone?', 'How have phones changed the way families spend time together?', 'Is it possible to depend too much on technology?', 'What new technology do you think will be common in the future?'],
  },
  {
    id: 'friend', tema: 'people', nomi: 'Friends',
    part1: ['How do you usually spend time with your friends?', 'Do you prefer having a few close friends or many friends?', 'How did you meet your best friend?', 'Is it easy to make new friends where you live?'],
    karta: { mavzu: 'Describe a friend who has helped you.', bandlar: ['who this friend is', 'how you know each other', 'how they helped you'], explain: 'and explain how you felt about their help.' },
    part3: ['What qualities make someone a good friend?', 'Can online friendships be as strong as real-life ones?', 'Why do some friendships end over time?', 'Do people today have fewer close friends than in the past?'],
  },
  {
    id: 'food', tema: 'daily', nomi: 'Food and cooking',
    part1: ['What is your favourite meal of the day?', 'Can you cook? What do you like to make?', 'Do you prefer eating at home or at a restaurant?', 'Is there any food you did not like as a child?'],
    karta: { mavzu: 'Describe a traditional dish from your country.', bandlar: ['what the dish is', 'how it is made', 'when people usually eat it'], explain: 'and explain why it is important in your culture.' },
    part3: ['Why do people in many countries eat more fast food today?', 'Should schools teach children how to cook?', 'How can governments encourage healthy eating?', 'Will traditional food be less popular in the future?'],
  },
  {
    id: 'travel', tema: 'experiences', nomi: 'Travel',
    part1: ['Do you like travelling?', 'Where did you go on your last trip?', 'Do you prefer travelling by train, by bus or by plane?', 'Who do you usually travel with?'],
    karta: { mavzu: 'Describe a trip you would like to take in the future.', bandlar: ['where you would go', 'who you would go with', 'what you would do there'], explain: 'and explain why you want to take this trip.' },
    part3: ['What are the benefits of travelling to another country?', 'How does tourism affect local people?', 'Is it better to travel alone or in a group?', 'Why do some people prefer to spend their holidays at home?'],
  },
  {
    id: 'weather', tema: 'daily', nomi: 'Weather and seasons',
    part1: ['What is the weather like in your city today?', 'Which season do you like most? Why?', 'Does the weather change your mood?', 'What do you like to do on a rainy day?'],
    karta: { mavzu: 'Describe a day when the weather changed your plans.', bandlar: ['when it was', 'what you had planned', 'what you did instead'], explain: 'and explain how you felt that day.' },
    part3: ['How does the weather affect the jobs people do?', 'Why are weather forecasts sometimes wrong?', 'How has the climate in your country changed in recent years?', 'What can individuals do to protect the environment?'],
  },
  {
    id: 'book', tema: 'experiences', nomi: 'Books and reading',
    part1: ['Do you like reading?', 'What kind of books do you read?', 'Do you prefer paper books or e-books?', 'Did you read a lot as a child?'],
    karta: { mavzu: 'Describe a book that you enjoyed reading.', bandlar: ['what the book is about', 'when you read it', 'why you chose it'], explain: 'and explain what you learned from it.' },
    part3: ['Why do fewer young people read books today?', 'Is reading on a screen as good as reading on paper?', 'Should parents choose the books their children read?', 'Will libraries still be important in the future?'],
  },
  {
    id: 'sport', tema: 'daily', nomi: 'Sport and exercise',
    part1: ['Do you do any sport?', 'How often do you exercise?', 'Which sport is popular in your country?', 'Did you do sport at school?'],
    karta: { mavzu: 'Describe a sport or physical activity you would like to try.', bandlar: ['what it is', 'where you could do it', 'what you would need'], explain: 'and explain why you want to try it.' },
    part3: ['Why do some people find it hard to exercise regularly?', 'Should sport be compulsory at school?', 'Do professional athletes earn too much money?', 'How can cities make it easier for people to stay active?'],
  },
  {
    id: 'music', tema: 'experiences', nomi: 'Music',
    part1: ['What kind of music do you listen to?', 'When do you usually listen to music?', 'Can you play a musical instrument?', 'Has your taste in music changed over time?'],
    karta: { mavzu: 'Describe a song or piece of music that means a lot to you.', bandlar: ['what it is', 'when you first heard it', 'how often you listen to it'], explain: 'and explain why it is special to you.' },
    part3: ['Why is music important in people’s lives?', 'Should all children learn to play an instrument?', 'How has the internet changed the music industry?', 'Is traditional music still popular among young people in your country?'],
  },
  {
    id: 'shopping', tema: 'daily', nomi: 'Shopping',
    part1: ['Do you enjoy shopping?', 'Do you prefer shopping online or in shops?', 'What was the last thing you bought?', 'Is there a shop near your home that you often visit?'],
    karta: { mavzu: 'Describe something you bought that you were very happy with.', bandlar: ['what it was', 'where you bought it', 'how much it cost'], explain: 'and explain why you were happy with it.' },
    part3: ['Why do people sometimes buy things they do not need?', 'How does advertising influence what people buy?', 'Will small shops disappear because of online shopping?', 'Is it better to buy cheap things often or expensive things rarely?'],
  },
  {
    id: 'city', tema: 'places', nomi: 'Your city',
    part1: ['Where are you from?', 'What do you like most about your city?', 'Is your city a good place for young people?', 'How has your city changed in recent years?'],
    karta: { mavzu: 'Describe a place in your city that visitors should see.', bandlar: ['what the place is', 'where it is', 'what people can do there'], explain: 'and explain why visitors should go there.' },
    part3: ['What are the advantages of living in a big city?', 'Why do many people move from villages to cities?', 'How can cities reduce traffic?', 'What will cities look like in fifty years?'],
  },
  {
    id: 'teacher', tema: 'people', nomi: 'A person who inspired you',
    part1: ['Who do you admire in your family?', 'Do you have a role model?', 'Did you have a favourite teacher at school?', 'Who do you ask for advice when you have a problem?'],
    karta: { mavzu: 'Describe a person who has inspired you.', bandlar: ['who this person is', 'how you know them', 'what they have done'], explain: 'and explain why they inspire you.' },
    part3: ['Why do young people often admire famous people?', 'Can ordinary people be good role models?', 'What responsibilities do famous people have?', 'How do parents influence their children’s choices?'],
  },
  {
    id: 'internet', tema: 'technology', nomi: 'The internet',
    part1: ['How much time do you spend online each day?', 'What websites do you visit most often?', 'Do you use social media?', 'Could you live without the internet for a week?'],
    karta: { mavzu: 'Describe something useful you learned from the internet.', bandlar: ['what you learned', 'where you found it', 'how you used it'], explain: 'and explain why it was useful.' },
    part3: ['How can people check if information online is true?', 'Should children’s internet use be limited?', 'How has the internet changed the way people learn?', 'What are the dangers of sharing personal information online?'],
  },
  {
    id: 'transport', tema: 'places', nomi: 'Transport',
    part1: ['How do you usually get to work or school?', 'Is public transport good in your city?', 'Do you like walking?', 'Would you like to learn to drive?'],
    karta: { mavzu: 'Describe a journey you remember well.', bandlar: ['where you went', 'how you travelled', 'who you were with'], explain: 'and explain why you remember this journey.' },
    part3: ['Why do many people prefer to drive rather than use public transport?', 'How can governments encourage people to use bicycles?', 'Should public transport be free?', 'How will transport change in the future?'],
  },
  {
    id: 'environment', tema: 'society', nomi: 'The environment',
    part1: ['Do you recycle at home?', 'Are there many parks where you live?', 'Do you try to save water or electricity?', 'Do you like spending time in nature?'],
    karta: { mavzu: 'Describe something you do to protect the environment.', bandlar: ['what you do', 'when you started doing it', 'how difficult it is'], explain: 'and explain why you think it is important.' },
    part3: ['Who should be responsible for protecting the environment?', 'Are people doing enough to reduce plastic waste?', 'How can schools teach children to care for nature?', 'Is it fair to ask poorer countries to reduce pollution?'],
  },
  {
    id: 'celebration', tema: 'society', nomi: 'Celebrations',
    part1: ['What is the most important holiday in your country?', 'How do you usually celebrate your birthday?', 'Do you like big parties?', 'Do you give presents on special days?'],
    karta: { mavzu: 'Describe a celebration you enjoyed.', bandlar: ['what the celebration was', 'where it took place', 'who was there'], explain: 'and explain why you enjoyed it.' },
    part3: ['Why are traditional celebrations important?', 'Have celebrations become too commercial?', 'How are weddings in your country different from the past?', 'Should people spend a lot of money on celebrations?'],
  },
  {
    id: 'skill', tema: 'experiences', nomi: 'Learning a new skill',
    part1: ['What skill have you learned recently?', 'Do you prefer learning from a teacher or by yourself?', 'Is it hard for you to learn new things?', 'What skill would you like to learn next?'],
    karta: { mavzu: 'Describe a time when you learned something difficult.', bandlar: ['what you learned', 'why it was difficult', 'how you finally learned it'], explain: 'and explain how you felt when you succeeded.' },
    part3: ['Is it easier for children or adults to learn new skills?', 'Which skills will employers need most in the future?', 'Should people keep learning after they finish school?', 'Can people learn practical skills from online videos?'],
  },
  {
    id: 'neighbour', tema: 'people', nomi: 'Neighbours',
    part1: ['Do you know your neighbours well?', 'How often do you talk to your neighbours?', 'Have your neighbours ever helped you?', 'What makes a good neighbour?'],
    karta: { mavzu: 'Describe a time when you helped someone in your community.', bandlar: ['who you helped', 'what you did', 'why they needed help'], explain: 'and explain how you felt after helping.' },
    part3: ['Why do people in cities often not know their neighbours?', 'How can communities become closer?', 'Should volunteering be part of school education?', 'Is it the job of the government or of people to help others in need?'],
  },
  {
    id: 'news', tema: 'society', nomi: 'News and media',
    part1: ['How do you usually get the news?', 'Do you prefer local or international news?', 'Do you watch television?', 'Do you talk about the news with your friends?'],
    karta: { mavzu: 'Describe a piece of good news you heard recently.', bandlar: ['what the news was', 'how you heard it', 'who you told about it'], explain: 'and explain why it made you happy.' },
    part3: ['Why does the news often focus on bad events?', 'Do people trust the news less than in the past?', 'How has social media changed the way news spreads?', 'Should children watch the news?'],
  },
];
