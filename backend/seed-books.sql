-- Seed data для книг
-- Запустити: psql -U postgres -d your_db_name -f seed-books.sql

-- Класична література
INSERT INTO books (title, author, description, pages, year, rent_price, buy_price, cover_image, avg_rating) VALUES
('1984', 'George Orwell', 'Антиутопічний роман про тоталітарне майбутнє, де Велікий Брат стежить за кожним.', 328, 1949, 2.99, 9.99, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', 4.7),
('To Kill a Mockingbird', 'Harper Lee', 'Історія про расову несправедливість в американському Півдні 1930-х років.', 324, 1960, 2.99, 9.99, 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', 4.8),
('The Great Gatsby', 'F. Scott Fitzgerald', 'Трагічна історія кохання та американської мрії в 1920-х роках.', 180, 1925, 2.49, 7.99, 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', 4.4),
('Pride and Prejudice', 'Jane Austen', 'Романтична історія про Елізабет Беннет та містера Дарсі.', 432, 1813, 2.99, 9.99, 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400', 4.6),
('The Catcher in the Rye', 'J.D. Salinger', 'Історія підлітка Холдена Колфілда та його бунт проти фальші дорослого світу.', 277, 1951, 2.99, 8.99, 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', 4.3),
('The Hobbit', 'J.R.R. Tolkien', 'Пригоди хоббіта Більбо Беггінса в Середзем''ї.', 310, 1937, 3.49, 12.99, 'https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=400', 4.7),
('Harry Potter and the Sorcerer''s Stone', 'J.K. Rowling', 'Перша книга про хлопчика-чародія Гаррі Поттера.', 309, 1997, 3.99, 11.99, 'https://images.unsplash.com/photo-1621944190310-e3cca1564bd7?w=400', 4.9),
('The Lord of the Rings', 'J.R.R. Tolkien', 'Епічна фентезі-сага про боротьбу добра і зла в Середзем''ї.', 1178, 1954, 4.99, 19.99, 'https://images.unsplash.com/photo-1618197345638-43d93f0e0b18?w=400', 4.8),
('Animal Farm', 'George Orwell', 'Сатирична алегорія про тоталітаризм на прикладі ферми тварин.', 112, 1945, 1.99, 6.99, 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400', 4.5),
('Brave New World', 'Aldous Huxley', 'Антиутопічне бачення технологічно розвиненого майбутнього.', 268, 1932, 2.99, 9.99, 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400', 4.4),

-- Детективи та трилери
('The Da Vinci Code', 'Dan Brown', 'Захопливий трилер про таємниці історії та релігії.', 689, 2003, 3.49, 11.99, 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', 4.2),
('Gone Girl', 'Gillian Flynn', 'Психологічний трилер про зникнення дружини та таємниці шлюбу.', 432, 2012, 3.49, 10.99, 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', 4.3),
('The Girl with the Dragon Tattoo', 'Stieg Larsson', 'Детективна історія про журналіста та дивну хакерку.', 465, 2005, 3.49, 11.99, 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', 4.5),
('And Then There Were None', 'Agatha Christie', 'Класичний детектив про десять людей на острові.', 272, 1939, 2.99, 8.99, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', 4.6),
('The Silence of the Lambs', 'Thomas Harris', 'Трилер про ФБР-агентку та серійного вбивцю Ганнібала Лектера.', 338, 1988, 3.49, 10.99, 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', 4.5),

-- Фантастика
('Dune', 'Frank Herbert', 'Епічна космічна сага про пустельну планету Арракіс.', 688, 1965, 3.99, 13.99, 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', 4.6),
('The Martian', 'Andy Weir', 'Історія виживання астронавта на Марсі.', 369, 2011, 3.49, 11.99, 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', 4.7),
('Foundation', 'Isaac Asimov', 'Класична космічна опера про майбутнє галактичної імперії.', 255, 1951, 2.99, 9.99, 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400', 4.5),
('Ender''s Game', 'Orson Scott Card', 'Науково-фантастична історія про хлопчика-генія на війні з прибульцями.', 324, 1985, 3.49, 10.99, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', 4.6),
('Neuromancer', 'William Gibson', 'Кіберпанк-роман про хакера в дистопічному майбутньому.', 271, 1984, 2.99, 9.99, 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', 4.3),

-- Сучасна література
('The Kite Runner', 'Khaled Hosseini', 'Зворушлива історія про дружбу та викуплення в Афганістані.', 371, 2003, 3.49, 11.99, 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', 4.7),
('Life of Pi', 'Yann Martel', 'Філософська пригодницька історія про хлопчика та тигра в океані.', 319, 2001, 2.99, 10.99, 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', 4.4),
('The Book Thief', 'Markus Zusak', 'Історія дівчинки в нацистській Німеччині, розказана Смертю.', 552, 2005, 3.49, 11.99, 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', 4.6),
('The Alchemist', 'Paulo Coelho', 'Філософська повість про пастуха, що шукає свою долю.', 197, 1988, 2.49, 8.99, 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400', 4.3),
('The Road', 'Cormac McCarthy', 'Постапокаліптична історія батька та сина.', 287, 2006, 2.99, 9.99, 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', 4.2),

-- Фентезі
('A Game of Thrones', 'George R.R. Martin', 'Перша книга епічної саги "Пісня льоду й полум''я".', 694, 1996, 3.99, 13.99, 'https://images.unsplash.com/photo-1621944190310-e3cca1564bd7?w=400', 4.7),
('The Name of the Wind', 'Patrick Rothfuss', 'Історія легендарного чарівника Квоута.', 662, 2007, 3.49, 12.99, 'https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=400', 4.6),
('Mistborn', 'Brandon Sanderson', 'Фентезі про світ попелу та унікальну магічну систему.', 541, 2006, 3.49, 11.99, 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', 4.7),
('The Way of Kings', 'Brandon Sanderson', 'Перша книга епічної саги "Архів буревію".', 1007, 2010, 4.99, 16.99, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', 4.8),
('American Gods', 'Neil Gaiman', 'Фентезі про старих та нових богів в сучасній Америці.', 465, 2001, 3.49, 11.99, 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', 4.4),

-- Класика XX століття
('One Hundred Years of Solitude', 'Gabriel García Márquez', 'Магічний реалізм про родину Буендія в містечку Макондо.', 417, 1967, 3.49, 11.99, 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', 4.5),
('The Stranger', 'Albert Camus', 'Філософський роман про абсурдність людського існування.', 123, 1942, 2.49, 7.99, 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', 4.3),
('Slaughterhouse-Five', 'Kurt Vonnegut', 'Сатиричний роман про Другу світову війну та подорожі в часі.', 275, 1969, 2.99, 9.99, 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400', 4.4),
('Catch-22', 'Joseph Heller', 'Сатира на військову бюрократію під час Другої світової.', 453, 1961, 3.49, 10.99, 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', 4.3),
('Fahrenheit 451', 'Ray Bradbury', 'Антиутопія про майбутнє, де книги заборонені.', 249, 1953, 2.99, 9.99, 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', 4.5),

-- Бізнес та саморозвиток
('Atomic Habits', 'James Clear', 'Практичний посібник зі створення хороших звичок.', 320, 2018, 3.99, 14.99, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', 4.8),
('Thinking, Fast and Slow', 'Daniel Kahneman', 'Дослідження двох систем мислення людини.', 499, 2011, 3.99, 13.99, 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', 4.6),
('The 7 Habits of Highly Effective People', 'Stephen Covey', 'Класика менеджменту та особистої ефективності.', 381, 1989, 3.49, 12.99, 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', 4.5),
('How to Win Friends and Influence People', 'Dale Carnegie', 'Вічна класика про комунікацію та вплив.', 288, 1936, 2.99, 10.99, 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', 4.4),
('The Lean Startup', 'Eric Ries', 'Методологія створення успішних стартапів.', 336, 2011, 3.49, 11.99, 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400', 4.3),

-- Історична література
('All the Light We Cannot See', 'Anthony Doerr', 'Історія про сліпу дівчину та німецького хлопчика під час війни.', 530, 2014, 3.49, 11.99, 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', 4.6),
('The Pillars of the Earth', 'Ken Follett', 'Епічна історія будівництва собору в середньовічній Англії.', 973, 1989, 4.49, 15.99, 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', 4.7),
('Wolf Hall', 'Hilary Mantel', 'Історичний роман про Томаса Кромвеля при дворі Генріха VIII.', 604, 2009, 3.49, 12.99, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', 4.4),
('The Nightingale', 'Kristin Hannah', 'Історія двох сестер у Франції під час нацистської окупації.', 440, 2015, 3.49, 11.99, 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', 4.7),
('Shogun', 'James Clavell', 'Епічний роман про Японію епохи сьогунату.', 1152, 1975, 4.99, 17.99, 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', 4.5),

-- Молодіжна література
('The Hunger Games', 'Suzanne Collins', 'Дистопія про смертельні ігри в постапокаліптичному суспільстві.', 374, 2008, 3.49, 10.99, 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', 4.6),
('Twilight', 'Stephenie Meyer', 'Романтична історія про дівчину та вампіра.', 498, 2005, 2.99, 9.99, 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400', 4.0),
('The Fault in Our Stars', 'John Green', 'Зворушлива історія кохання підлітків, хворих на рак.', 313, 2012, 2.99, 9.99, 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', 4.5),
('Divergent', 'Veronica Roth', 'Дистопія про суспільство, поділене на фракції.', 487, 2011, 3.49, 10.99, 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', 4.3),
('The Maze Runner', 'James Dashner', 'Підлітки прокидаються в лабіринті без спогадів.', 375, 2009, 3.49, 10.99, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', 4.2),

-- Мемуари та біографії
('Educated', 'Tara Westover', 'Мемуари про дівчину, що виросла в ізольованій сім''ї мормонів.', 334, 2018, 3.49, 12.99, 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', 4.7),
('Becoming', 'Michelle Obama', 'Автобіографія колишньої першої леді США.', 448, 2018, 3.99, 14.99, 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', 4.6),
('Steve Jobs', 'Walter Isaacson', 'Офіційна біографія засновника Apple.', 656, 2011, 3.99, 13.99, 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', 4.5),
('The Diary of a Young Girl', 'Anne Frank', 'Щоденник дівчинки під час Голокосту.', 283, 1947, 2.49, 8.99, 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400', 4.8),
('Long Walk to Freedom', 'Nelson Mandela', 'Автобіографія лідера боротьби проти апартеїду.', 656, 1994, 3.49, 12.99, 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', 4.7),

-- Романтика
('Pride and Prejudice', 'Jane Austen', 'Класичний роман про Елізабет та містера Дарсі.', 432, 1813, 2.99, 9.99, 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', 4.7),
('Outlander', 'Diana Gabaldon', 'Часова подорож та романтика в Шотландії XVIII століття.', 627, 1991, 3.49, 11.99, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', 4.5),
('Me Before You', 'Jojo Moyes', 'Зворушлива романтична історія про кохання та втрату.', 369, 2012, 2.99, 10.99, 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', 4.4),
('The Notebook', 'Nicholas Sparks', 'Класична історія кохання на все життя.', 214, 1996, 2.49, 8.99, 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', 4.3),
('Jane Eyre', 'Charlotte Brontë', 'Готичний роман про гувернантку та містера Рочестера.', 507, 1847, 2.99, 9.99, 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', 4.6),

-- Науково-популярна література
('Sapiens', 'Yuval Noah Harari', 'Коротка історія людства від кам''яного віку до сьогодення.', 443, 2011, 3.99, 13.99, 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400', 4.7),
('Homo Deus', 'Yuval Noah Harari', 'Коротка історія майбутнього людства.', 440, 2015, 3.99, 13.99, 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', 4.5),
('A Brief History of Time', 'Stephen Hawking', 'Науково-популярна книга про космологію та час.', 256, 1988, 3.49, 11.99, 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', 4.4),
('The Selfish Gene', 'Richard Dawkins', 'Революційна книга про еволюцію та гени.', 360, 1976, 3.49, 11.99, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', 4.5),
('Guns, Germs, and Steel', 'Jared Diamond', 'Про нерівність цивілізацій та її причини.', 480, 1997, 3.49, 12.99, 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', 4.4),

-- Психологія
('Man''s Search for Meaning', 'Viktor E. Frankl', 'Про пошук сенсу життя через досвід концтабору.', 165, 1946, 2.49, 8.99, 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', 4.8),
('The Power of Now', 'Eckhart Tolle', 'Духовний посібник про життя в теперішньому моменті.', 236, 1997, 2.99, 10.99, 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', 4.4),
('12 Rules for Life', 'Jordan B. Peterson', 'Філософський посібник про порядок в хаосі життя.', 409, 2018, 3.49, 12.99, 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400', 4.3),
('The Art of Happiness', 'Dalai Lama', 'Про буддійський підхід до щастя.', 336, 1998, 2.99, 10.99, 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', 4.5),
('Quiet', 'Susan Cain', 'Про силу інтровертів у світі екстравертів.', 368, 2012, 3.49, 11.99, 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', 4.4),

-- Додаткові популярні книги
('The Hitchhiker''s Guide to the Galaxy', 'Douglas Adams', 'Комедійна фантастика про пригоди в галактиці.', 224, 1979, 2.99, 9.99, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', 4.6),
('Ready Player One', 'Ernest Cline', 'Фантастика про віртуальну реальність та 80-ті.', 374, 2011, 3.49, 11.99, 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', 4.4),
('The Handmaid''s Tale', 'Margaret Atwood', 'Антиутопія про тоталітарне теократичне суспільство.', 311, 1985, 3.49, 10.99, 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', 4.5),
('The Chronicles of Narnia', 'C.S. Lewis', 'Класична фентезі-сага для всієї родини.', 767, 1950, 3.99, 14.99, 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', 4.7),
('Alice''s Adventures in Wonderland', 'Lewis Carroll', 'Класична казка про дівчинку в дивній країні.', 96, 1865, 1.99, 6.99, 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400', 4.5),
('Where the Crawdads Sing', 'Delia Owens', 'Містичний роман про дівчину з болот Північної Кароліни.', 370, 2018, 3.49, 11.99, 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', 4.6),
('The Silent Patient', 'Alex Michaelides', 'Психологічний трилер про жінку, що перестала говорити.', 325, 2019, 3.49, 10.99, 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', 4.4),
('Circe', 'Madeline Miller', 'Переказ грецького мифу про чарівницю Кірку.', 393, 2018, 3.49, 11.99, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', 4.5),
('The Seven Husbands of Evelyn Hugo', 'Taylor Jenkins Reid', 'Історія голлівудської зірки та її таємниць.', 388, 2017, 3.49, 10.99, 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', 4.6),
('Project Hail Mary', 'Andy Weir', 'Науково-фантастична пригода про порятунок людства.', 476, 2021, 3.99, 13.99, 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', 4.7),
('Klara and the Sun', 'Kazuo Ishiguro', 'Філософська фантастика про штучний інтелект та людяність.', 307, 2021, 3.49, 11.99, 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', 4.3),
('The Midnight Library', 'Matt Haig', 'Філософський роман про другі шанси та паралельні життя.', 304, 2020, 3.49, 10.99, 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400', 4.5),
('Normal People', 'Sally Rooney', 'Сучасний роман про стосунки двох підлітків в Ірландії.', 266, 2018, 2.99, 9.99, 'https://images.unsplash.com/photo-1551029506-0807df4e5a57?w=400', 4.3),
('The Vanishing Half', 'Brit Bennett', 'Історія сестер-близнюків, що обрали різні шляхи.', 343, 2020, 3.49, 11.99, 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', 4.4);
