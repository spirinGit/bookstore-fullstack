// Скрипт для завантаження тестових даних книг
import { pool } from './src/db';

const books = [
  { title: '1984', author: 'George Orwell', description: 'Антиутопічний роман про тоталітарне майбутнє, де Велікий Брат стежить за кожним.', pages: 328, year: 1949, rent_price: 2.99, buy_price: 9.99, cover_image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', avg_rating: 4.7, pdf_url: 'https://www.planetebook.com/free-ebooks/1984.pdf' },
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', description: 'Історія про расову несправедливість в американському Півдні 1930-х років.', pages: 324, year: 1960, rent_price: 2.99, buy_price: 9.99, cover_image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', avg_rating: 4.8, pdf_url: 'https://www.africau.edu/images/default/sample.pdf' },
  { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', description: 'Трагічна історія кохання та американської мрії в 1920-х роках.', pages: 180, year: 1925, rent_price: 2.49, buy_price: 7.99, cover_image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', avg_rating: 4.4, pdf_url: 'https://www.planetebook.com/free-ebooks/the-great-gatsby.pdf' },
  { title: 'Pride and Prejudice', author: 'Jane Austen', description: 'Романтична історія про Елізабет Беннет та містера Дарсі.', pages: 432, year: 1813, rent_price: 2.99, buy_price: 9.99, cover_image: 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400', avg_rating: 4.6, pdf_url: 'https://www.gutenberg.org/files/1342/1342-pdf.pdf' },
  { title: 'The Catcher in the Rye', author: 'J.D. Salinger', description: 'Історія підлітка Холдена Колфілда та його бунт проти фальші дорослого світу.', pages: 277, year: 1951, rent_price: 2.99, buy_price: 8.99, cover_image: 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', avg_rating: 4.3, pdf_url: 'https://www.africau.edu/images/default/sample.pdf' },
  { title: 'The Hobbit', author: 'J.R.R. Tolkien', description: 'Пригоди хоббіта Більбо Беггінса в Середзем\'ї.', pages: 310, year: 1937, rent_price: 3.49, buy_price: 12.99, cover_image: 'https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=400', avg_rating: 4.7, pdf_url: 'https://www.africau.edu/images/default/sample.pdf' },
  { title: 'Harry Potter and the Sorcerer\'s Stone', author: 'J.K. Rowling', description: 'Перша книга про хлопчика-чародія Гаррі Поттера.', pages: 309, year: 1997, rent_price: 3.99, buy_price: 11.99, cover_image: 'https://images.unsplash.com/photo-1621944190310-e3cca1564bd7?w=400', avg_rating: 4.9, pdf_url: 'https://www.africau.edu/images/default/sample.pdf' },
  { title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', description: 'Епічна фентезі-сага про боротьбу добра і зла в Середзем\'ї.', pages: 1178, year: 1954, rent_price: 4.99, buy_price: 19.99, cover_image: 'https://images.unsplash.com/photo-1618197345638-43d93f0e0b18?w=400', avg_rating: 4.8, pdf_url: 'https://www.africau.edu/images/default/sample.pdf' },
  { title: 'Animal Farm', author: 'George Orwell', description: 'Сатирична алегорія про тоталітаризм на прикладі ферми тварин.', pages: 112, year: 1945, rent_price: 1.99, buy_price: 6.99, cover_image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400', avg_rating: 4.5 },
  { title: 'Brave New World', author: 'Aldous Huxley', description: 'Антиутопічне бачення технологічно розвиненого майбутнього.', pages: 268, year: 1932, rent_price: 2.99, buy_price: 9.99, cover_image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400', avg_rating: 4.4 },
  { title: 'The Da Vinci Code', author: 'Dan Brown', description: 'Захопливий трилер про таємниці історії та релігії.', pages: 689, year: 2003, rent_price: 3.49, buy_price: 11.99, cover_image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', avg_rating: 4.2 },
  { title: 'Gone Girl', author: 'Gillian Flynn', description: 'Психологічний трилер про зникнення дружини та таємниці шлюбу.', pages: 432, year: 2012, rent_price: 3.49, buy_price: 10.99, cover_image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', avg_rating: 4.3 },
  { title: 'The Girl with the Dragon Tattoo', author: 'Stieg Larsson', description: 'Детективна історія про журналіста та дивну хакерку.', pages: 465, year: 2005, rent_price: 3.49, buy_price: 11.99, cover_image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', avg_rating: 4.5 },
  { title: 'And Then There Were None', author: 'Agatha Christie', description: 'Класичний детектив про десять людей на острові.', pages: 272, year: 1939, rent_price: 2.99, buy_price: 8.99, cover_image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', avg_rating: 4.6 },
  { title: 'The Silence of the Lambs', author: 'Thomas Harris', description: 'Трилер про ФБР-агентку та серійного вбивцю Ганнібала Лектера.', pages: 338, year: 1988, rent_price: 3.49, buy_price: 10.99, cover_image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', avg_rating: 4.5 },
  { title: 'Dune', author: 'Frank Herbert', description: 'Епічна космічна сага про пустельну планету Арракіс.', pages: 688, year: 1965, rent_price: 3.99, buy_price: 13.99, cover_image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', avg_rating: 4.6 },
  { title: 'The Martian', author: 'Andy Weir', description: 'Історія виживання астронавта на Марсі.', pages: 369, year: 2011, rent_price: 3.49, buy_price: 11.99, cover_image: 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', avg_rating: 4.7 },
  { title: 'Foundation', author: 'Isaac Asimov', description: 'Класична космічна опера про майбутнє галактичної імперії.', pages: 255, year: 1951, rent_price: 2.99, buy_price: 9.99, cover_image: 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400', avg_rating: 4.5 },
  { title: 'Ender\'s Game', author: 'Orson Scott Card', description: 'Науково-фантастична історія про хлопчика-генія на війні з прибульцями.', pages: 324, year: 1985, rent_price: 3.49, buy_price: 10.99, cover_image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', avg_rating: 4.6 },
  { title: 'Neuromancer', author: 'William Gibson', description: 'Кіберпанк-роман про хакера в дистопічному майбутньому.', pages: 271, year: 1984, rent_price: 2.99, buy_price: 9.99, cover_image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', avg_rating: 4.3 },
  { title: 'The Kite Runner', author: 'Khaled Hosseini', description: 'Зворушлива історія про дружбу та викуплення в Афганістані.', pages: 371, year: 2003, rent_price: 3.49, buy_price: 11.99, cover_image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', avg_rating: 4.7 },
  { title: 'Life of Pi', author: 'Yann Martel', description: 'Філософська пригодницька історія про хлопчика та тигра в океані.', pages: 319, year: 2001, rent_price: 2.99, buy_price: 10.99, cover_image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', avg_rating: 4.4 },
  { title: 'The Book Thief', author: 'Markus Zusak', description: 'Історія дівчинки в нацистській Німеччині, розказана Смертю.', pages: 552, year: 2005, rent_price: 3.49, buy_price: 11.99, cover_image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', avg_rating: 4.6 },
  { title: 'The Alchemist', author: 'Paulo Coelho', description: 'Філософська повість про пастуха, що шукає свою долю.', pages: 197, year: 1988, rent_price: 2.49, buy_price: 8.99, cover_image: 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400', avg_rating: 4.3 },
  { title: 'The Road', author: 'Cormac McCarthy', description: 'Постапокаліптична історія батька та сина.', pages: 287, year: 2006, rent_price: 2.99, buy_price: 9.99, cover_image: 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', avg_rating: 4.2 },
  // Фентезі
  { title: 'A Game of Thrones', author: 'George R.R. Martin', description: 'Перша книга епічної саги "Пісня льоду й полум\'я".', pages: 694, year: 1996, rent_price: 3.99, buy_price: 13.99, cover_image: 'https://images.unsplash.com/photo-1621944190310-e3cca1564bd7?w=400', avg_rating: 4.7 },
  { title: 'The Name of the Wind', author: 'Patrick Rothfuss', description: 'Історія легендарного чарівника Квоута.', pages: 662, year: 2007, rent_price: 3.49, buy_price: 12.99, cover_image: 'https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=400', avg_rating: 4.6 },
  { title: 'Mistborn', author: 'Brandon Sanderson', description: 'Фентезі про світ попелу та унікальну магічну систему.', pages: 541, year: 2006, rent_price: 3.49, buy_price: 11.99, cover_image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', avg_rating: 4.7 },
  { title: 'American Gods', author: 'Neil Gaiman', description: 'Фентезі про старих та нових богів в сучасній Америці.', pages: 465, year: 2001, rent_price: 3.49, buy_price: 11.99, cover_image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', avg_rating: 4.4 },
  // Історична література
  { title: 'All the Light We Cannot See', author: 'Anthony Doerr', description: 'Історія про сліпу дівчину та німецького хлопчика під час війни.', pages: 530, year: 2014, rent_price: 3.49, buy_price: 11.99, cover_image: 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', avg_rating: 4.6 },
  { title: 'The Pillars of the Earth', author: 'Ken Follett', description: 'Епічна історія будівництва собору в середньовічній Англії.', pages: 973, year: 1989, rent_price: 4.49, buy_price: 15.99, cover_image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', avg_rating: 4.7 },
  { title: 'The Nightingale', author: 'Kristin Hannah', description: 'Історія двох сестер у Франції під час нацистської окупації.', pages: 440, year: 2015, rent_price: 3.49, buy_price: 11.99, cover_image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', avg_rating: 4.7 },
  // Молодіжна література
  { title: 'The Hunger Games', author: 'Suzanne Collins', description: 'Дистопія про смертельні ігри в постапокаліптичному суспільстві.', pages: 374, year: 2008, rent_price: 3.49, buy_price: 10.99, cover_image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', avg_rating: 4.6 },
  { title: 'The Fault in Our Stars', author: 'John Green', description: 'Зворушлива історія кохання підлітків, хворих на рак.', pages: 313, year: 2012, rent_price: 2.99, buy_price: 9.99, cover_image: 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', avg_rating: 4.5 },
  { title: 'Divergent', author: 'Veronica Roth', description: 'Дистопія про суспільство, поділене на фракції.', pages: 487, year: 2011, rent_price: 3.49, buy_price: 10.99, cover_image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', avg_rating: 4.3 },
  { title: 'The Maze Runner', author: 'James Dashner', description: 'Підлітки прокидаються в лабіринті без спогадів.', pages: 375, year: 2009, rent_price: 3.49, buy_price: 10.99, cover_image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', avg_rating: 4.2 },
  // Бізнес та саморозвиток
  { title: 'Atomic Habits', author: 'James Clear', description: 'Практичний посібник зі створення хороших звичок.', pages: 320, year: 2018, rent_price: 3.99, buy_price: 14.99, cover_image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', avg_rating: 4.8 },
  { title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', description: 'Дослідження двох систем мислення людини.', pages: 499, year: 2011, rent_price: 3.99, buy_price: 13.99, cover_image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', avg_rating: 4.6 },
  { title: 'The 7 Habits of Highly Effective People', author: 'Stephen Covey', description: 'Класика менеджменту та особистої ефективності.', pages: 381, year: 1989, rent_price: 3.49, buy_price: 12.99, cover_image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', avg_rating: 4.5 },
  { title: 'How to Win Friends and Influence People', author: 'Dale Carnegie', description: 'Вічна класика про комунікацію та вплив.', pages: 288, year: 1936, rent_price: 2.99, buy_price: 10.99, cover_image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', avg_rating: 4.4 },
  // Мемуари
  { title: 'Educated', author: 'Tara Westover', description: 'Мемуари про дівчину, що виросла в ізольованій сім\'ї мормонів.', pages: 334, year: 2018, rent_price: 3.49, buy_price: 12.99, cover_image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', avg_rating: 4.7 },
  { title: 'Becoming', author: 'Michelle Obama', description: 'Автобіографія колишньої першої леді США.', pages: 448, year: 2018, rent_price: 3.99, buy_price: 14.99, cover_image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', avg_rating: 4.6 },
  { title: 'Steve Jobs', author: 'Walter Isaacson', description: 'Офіційна біографія засновника Apple.', pages: 656, year: 2011, rent_price: 3.99, buy_price: 13.99, cover_image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', avg_rating: 4.5 },
  // Науково-популярна література
  { title: 'Sapiens', author: 'Yuval Noah Harari', description: 'Коротка історія людства від кам\'яного віку до сьогодення.', pages: 443, year: 2011, rent_price: 3.99, buy_price: 13.99, cover_image: 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400', avg_rating: 4.7 },
  { title: 'Homo Deus', author: 'Yuval Noah Harari', description: 'Коротка історія майбутнього людства.', pages: 440, year: 2015, rent_price: 3.99, buy_price: 13.99, cover_image: 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', avg_rating: 4.5 },
  { title: 'A Brief History of Time', author: 'Stephen Hawking', description: 'Науково-популярна книга про космологію та час.', pages: 256, year: 1988, rent_price: 3.49, buy_price: 11.99, cover_image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', avg_rating: 4.4 },
  // Психологія
  { title: 'Man\'s Search for Meaning', author: 'Viktor E. Frankl', description: 'Про пошук сенсу життя через досвід концтабору.', pages: 165, year: 1946, rent_price: 2.49, buy_price: 8.99, cover_image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', avg_rating: 4.8 },
  { title: 'The Power of Now', author: 'Eckhart Tolle', description: 'Духовний посібник про життя в теперішньому моменті.', pages: 236, year: 1997, rent_price: 2.99, buy_price: 10.99, cover_image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', avg_rating: 4.4 },
  { title: '12 Rules for Life', author: 'Jordan B. Peterson', description: 'Філософський посібник про порядок в хаосі життя.', pages: 409, year: 2018, rent_price: 3.49, buy_price: 12.99, cover_image: 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400', avg_rating: 4.3 },
  // Додаткові популярні книги
  { title: 'The Hitchhiker\'s Guide to the Galaxy', author: 'Douglas Adams', description: 'Комедійна фантастика про пригоди в галактиці.', pages: 224, year: 1979, rent_price: 2.99, buy_price: 9.99, cover_image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', avg_rating: 4.6 },
  { title: 'Ready Player One', author: 'Ernest Cline', description: 'Фантастика про віртуальну реальність та 80-ті.', pages: 374, year: 2011, rent_price: 3.49, buy_price: 11.99, cover_image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', avg_rating: 4.4 },
  { title: 'The Handmaid\'s Tale', author: 'Margaret Atwood', description: 'Антиутопія про тоталітарне теократичне суспільство.', pages: 311, year: 1985, rent_price: 3.49, buy_price: 10.99, cover_image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', avg_rating: 4.5 },
  { title: 'Where the Crawdads Sing', author: 'Delia Owens', description: 'Містичний роман про дівчину з болот Північної Кароліни.', pages: 370, year: 2018, rent_price: 3.49, buy_price: 11.99, cover_image: 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', avg_rating: 4.6 },
  { title: 'The Silent Patient', author: 'Alex Michaelides', description: 'Психологічний трилер про жінку, що перестала говорити.', pages: 325, year: 2019, rent_price: 3.49, buy_price: 10.99, cover_image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', avg_rating: 4.4 },
  { title: 'Project Hail Mary', author: 'Andy Weir', description: 'Науково-фантастична пригода про порятунок людства.', pages: 476, year: 2021, rent_price: 3.99, buy_price: 13.99, cover_image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', avg_rating: 4.7 },
  { title: 'The Midnight Library', author: 'Matt Haig', description: 'Філософський роман про другі шанси та паралельні життя.', pages: 304, year: 2020, rent_price: 3.49, buy_price: 10.99, cover_image: 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400', avg_rating: 4.5 },
  { title: 'Normal People', author: 'Sally Rooney', description: 'Сучасний роман про стосунки двох підлітків в Ірландії.', pages: 266, year: 2018, rent_price: 2.99, buy_price: 9.99, cover_image: 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', avg_rating: 4.3 },
  { title: 'The Vanishing Half', author: 'Brit Bennett', description: 'Історія сестер-близнюків, що обрали різні шляхи.', pages: 343, year: 2020, rent_price: 3.49, buy_price: 11.99, cover_image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', avg_rating: 4.4 },
  { title: 'Circe', author: 'Madeline Miller', description: 'Переказ грецького міфу про чарівницю Кірку.', pages: 393, year: 2018, rent_price: 3.49, buy_price: 11.99, cover_image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', avg_rating: 4.5 },
  { title: 'The Seven Husbands of Evelyn Hugo', author: 'Taylor Jenkins Reid', description: 'Історія голлівудської зірки та її таємниць.', pages: 388, year: 2017, rent_price: 3.49, buy_price: 10.99, cover_image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', avg_rating: 4.6 },
  { title: 'Outlander', author: 'Diana Gabaldon', description: 'Часова подорож та романтика в Шотландії XVIII століття.', pages: 627, year: 1991, rent_price: 3.49, buy_price: 11.99, cover_image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', avg_rating: 4.5 },
  { title: 'The Notebook', author: 'Nicholas Sparks', description: 'Класична історія кохання на все життя.', pages: 214, year: 1996, rent_price: 2.49, buy_price: 8.99, cover_image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', avg_rating: 4.3 },
  { title: 'Jane Eyre', author: 'Charlotte Brontë', description: 'Готичний роман про гувернантку та містера Рочестера.', pages: 507, year: 1847, rent_price: 2.99, buy_price: 9.99, cover_image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', avg_rating: 4.6 },
  { title: 'One Hundred Years of Solitude', author: 'Gabriel García Márquez', description: 'Магічний реалізм про родину Буендія в містечку Макондо.', pages: 417, year: 1967, rent_price: 3.49, buy_price: 11.99, cover_image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', avg_rating: 4.5 },
  { title: 'The Stranger', author: 'Albert Camus', description: 'Філософський роман про абсурдність людського існування.', pages: 123, year: 1942, rent_price: 2.49, buy_price: 7.99, cover_image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', avg_rating: 4.3 },
  { title: 'Catch-22', author: 'Joseph Heller', description: 'Сатира на військову бюрократію під час Другої світової.', pages: 453, year: 1961, rent_price: 3.49, buy_price: 10.99, cover_image: 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', avg_rating: 4.3 },
  { title: 'Fahrenheit 451', author: 'Ray Bradbury', description: 'Антиутопія про майбутнє, де книги заборонені.', pages: 249, year: 1953, rent_price: 2.99, buy_price: 9.99, cover_image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', avg_rating: 4.5 },
];

async function seedBooks() {
  try {
    console.log('📚 Завантаження тестових книг...');
    
    let inserted = 0;
    for (const book of books) {
      await pool.query(
        `INSERT INTO books (title, author, description, pages, year, rent_price, buy_price, cover_image, avg_rating, pdf_url) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
         ON CONFLICT DO NOTHING`,
        [book.title, book.author, book.description, book.pages, book.year, book.rent_price, book.buy_price, book.cover_image, book.avg_rating, book.pdf_url || null]
      );
      inserted++;
      if (inserted % 10 === 0) {
        console.log(`  ⏳ Додано ${inserted}/${books.length}...`);
      }
    }
    
    const result = await pool.query('SELECT COUNT(*) FROM books');
    const count = result.rows[0].count;
    
    console.log(`✅ Успішно! Всього книг в базі: ${count}`);
    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Помилка:', error);
    await pool.end();
    process.exit(1);
  }
}

seedBooks();
