/* ═══════════════════════════════════════════════
   CITS CSA QUIZ PORTAL — script.js
   Pushpendra Singh | CITS CSA 2025-26
═══════════════════════════════════════════════ */

'use strict';

/* ══════════════════════════════════════════════
   SUBJECTS CONFIG
══════════════════════════════════════════════ */
const SUBJECTS = [
  { id:'dbms',       name:'DBMS',       fullName:'Database Management System', icon:'🗄️', color:'#378ADD', grad:'linear-gradient(135deg,#185FA5,#378ADD)' },
  { id:'python',     name:'Python',     fullName:'Python Programming',          icon:'🐍', color:'#FFD43B', grad:'linear-gradient(135deg,#9A7200,#FFD43B)' },
  { id:'networking', name:'Networking', fullName:'Computer Networks',           icon:'🔗', color:'#2DD98F', grad:'linear-gradient(135deg,#0F6E56,#2DD98F)' },
  { id:'php',        name:'PHP',        fullName:'PHP Web Development',         icon:'🐘', color:'#8892BF', grad:'linear-gradient(135deg,#4F5B93,#8892BF)' },
];

/* ══════════════════════════════════════════════
   QUESTION BANK — DBMS (Full 100 Questions)
══════════════════════════════════════════════ */
function q(id, cat, en, hi, opts, ans) {
  return { id, cat, en, hi, opts, ans };
}

const Q_DBMS = [
  q(1,'DBMS Basics','What is the full form of DBMS?','DBMS का पूर्ण रूप क्या है?',['Data Backup Management System','Database Management System','Data Binary Management Service','Database Modelling System'],1),
  q(2,'DBMS Basics','A database is best described as:','डेटाबेस को सबसे अच्छे तरीके से इस प्रकार परिभाषित किया जा सकता है:',['Collection of unorganised data','Random files on disk','Organised collection of interrelated data','A program for calculations'],2),
  q(3,'DBMS Basics','Which of the following is NOT a DBMS software?','निम्न में से कौन-सा DBMS सॉफ्टवेयर नहीं है?',['Oracle','MySQL','MS Access','MS Excel'],3),
  q(4,'DBMS Basics','DBA stands for:','DBA का अर्थ है:',['Database Administrator','Data Binary Access','Distributed Base Architecture','Data Backup Application'],0),
  q(5,'DBMS Basics','Which language is used to interact with DBMS?','DBMS से संवाद के लिए कौन-सी भाषा उपयोग होती है?',['HTML','SQL','C++','Python'],1),
  q(6,'DBMS Basics','Data independence means:','Data Independence का अर्थ है:',['Data can be stored anywhere','Changes in data structure don\'t affect applications','Data is always online','Data is free to access'],1),
  q(7,'DBMS Basics','Two types of data independence are:','Data Independence के दो प्रकार हैं:',['Physical and Logical','Horizontal and Vertical','Internal and External','Static and Dynamic'],0),
  q(8,'DBMS Basics','Metadata is:','Metadata है:',['Data about programs','Data about data','Large volumes of data','Encrypted data'],1),
  q(9,'DBMS Basics','Internal schema describes:','Internal Schema बताता है:',['External schema','Conceptual schema','How data is stored physically','Logical schema'],2),
  q(10,'DBMS Basics','RDBMS stands for:','RDBMS का पूर्ण रूप है:',['Relational Database Management System','Remote Database Management System','Recursive DBMS','Real-time DBMS'],0),
  q(11,'ER Model','Entity in ER diagram is represented by:','ER आरेख में Entity को दर्शाया जाता है:',['Ellipse','Rectangle','Diamond','Triangle'],1),
  q(12,'ER Model','Attribute in ER diagram is shown by:','ER आरेख में Attribute को दर्शाया जाता है:',['Rectangle','Diamond','Ellipse','Line'],2),
  q(13,'ER Model','Relationship in ER diagram is shown by:','ER आरेख में Relationship को दर्शाया जाता है:',['Rectangle','Diamond','Ellipse','Circle'],1),
  q(14,'ER Model','Weak entity set has:','Weak Entity Set में:',['No primary key of its own','Too many attributes','Many relationships','Only one record'],0),
  q(15,'ER Model','Multi-valued attribute means:','Multi-Valued Attribute का अर्थ है:',['Single value only','Composite value','Multiple values for one entity','Derived value'],2),
  q(16,'ER Model','Derived attribute is shown as:','Derived Attribute को दर्शाया जाता है:',['Filled ellipse','Dashed ellipse','Double ellipse','Rectangle'],1),
  q(17,'ER Model','Cardinality defines:','Cardinality परिभाषित करती है:',['Number of attributes','Number of entities in a relationship','Number of tables','Number of databases'],1),
  q(18,'ER Model','One-to-Many relationship means:','One-to-Many संबंध का अर्थ है:',['One entity to one','One entity can relate to many','Many to many only','No relationship'],1),
  q(19,'ER Model','Key attribute in ER diagram is shown as:','ER आरेख में Key Attribute को दर्शाया जाता है:',['Dashed ellipse','Double ellipse','Underlined ellipse','Filled rectangle'],2),
  q(20,'ER Model','Purpose of ER diagram:','ER आरेख का उद्देश्य:',['Write SQL queries','Show hardware','Model data relationships conceptually','Display network topology'],2),
  q(21,'Keys','Primary key is:','Primary Key होती है:',['Any column in table','Uniquely identifies each row','Can contain NULL values','Can have duplicate values'],1),
  q(22,'Keys','Foreign key is used to:','Foreign Key का उपयोग किया जाता है:',['Uniquely identify a record','Establish link between two tables','Encrypt data','Index the table'],1),
  q(23,'Keys','Composite key is:','Composite Key है:',['A simple primary key','A foreign key','Combination of two or more columns','A candidate key only'],2),
  q(24,'Keys','Candidate key is:','Candidate Key है:',['The selected primary key','Any attribute that can uniquely identify records','Foreign key reference','A duplicate key'],1),
  q(25,'Keys','NULL in primary key is:','Primary Key में NULL होना:',['Allowed always','Not allowed','Allowed only once','Depends on DBMS version'],1),
  q(26,'Keys','Super key is:','Super Key है:',['Subset of candidate key','Set of attributes that uniquely identifies a tuple','Always a single attribute','Type of foreign key'],1),
  q(27,'Keys','Referential integrity ensures:','Referential Integrity सुनिश्चित करती है:',['No duplicate data','Foreign key value exists in referenced table','All records are sorted','Primary key is never null'],1),
  q(28,'Keys','Alternate key is:','Alternate Key है:',['Primary key of another table','Candidate key not chosen as primary key','Composite primary key','An index key'],1),
  q(29,'Keys','UNIQUE constraint prevents:','UNIQUE Constraint रोकती है:',['NULL values','Duplicate values in a column','Foreign key violations','Table deletion'],1),
  q(30,'Keys','Entity integrity rule states:','Entity Integrity नियम कहता है:',['Foreign key cannot be null','Primary key cannot contain null','All attributes must have values','All rows must be distinct'],1),
  q(31,'Normalization','Normalization is the process of:','Normalization किसकी प्रक्रिया है:',['Encrypting the database','Organising data to reduce redundancy','Increasing table size','Adding more columns to tables'],1),
  q(32,'Normalization','1NF requires:','1NF के लिए आवश्यक है:',['Only a primary key','All attributes must have atomic values','No foreign keys allowed','No duplicate rows'],1),
  q(33,'Normalization','2NF removes:','2NF हटाती है:',['Transitive dependency','Partial dependency','Multi-valued dependency','Join dependency'],1),
  q(34,'Normalization','3NF removes:','3NF हटाती है:',['Partial dependency','Join dependency','Transitive dependency','Multivalued dependency'],2),
  q(35,'Normalization','BCNF is a stricter version of:','BCNF किसका सख्त रूप है?',['1NF','2NF','3NF','4NF'],2),
  q(36,'Normalization','4NF deals with:','4NF किससे सम्बंधित है:',['Partial dependency','Transitive dependency','Trivial dependency','Multi-valued dependency'],3),
  q(37,'Normalization','Functional dependency A→B means:','Functional Dependency A→B का अर्थ:',['B determines A','A determines B','A equals B','A is greater than B'],1),
  q(38,'Normalization','Denormalization improves:','Denormalization करती है:',['Remove all redundancy','Query performance by adding controlled redundancy','Delete unwanted data','Create new tables automatically'],1),
  q(39,'Normalization','A relation with no partial or transitive dependency is in:','कोई Partial या Transitive Dependency नहीं हो तो relation है:',['1NF','2NF','3NF','4NF'],2),
  q(40,'Normalization','If A→B and B→C then A→C is called:','A→B और B→C हो तो A→C कहलाती है:',['Partial dependency','Transitive dependency','Multi-valued dependency','Trivial dependency'],1),
  q(41,'SQL','SQL stands for:','SQL का पूर्ण रूप है:',['Structured Query Language','Simple Query Language','Standard Query Logic','Structured Question Language'],0),
  q(42,'SQL','To retrieve data from a table, we use:','Table से Data प्राप्त करने के लिए उपयोग होता है:',['INSERT','UPDATE','SELECT','DELETE'],2),
  q(43,'SQL','To add a new record in a table:','Table में नया Record जोड़ने के लिए:',['SELECT','INSERT','UPDATE','ALTER'],1),
  q(44,'SQL','DELETE command in SQL:','SQL में DELETE Command:',['Removes table structure','Removes specific rows from table','Removes entire database','Removes one row only'],1),
  q(45,'SQL','DROP TABLE command:','DROP TABLE Command:',['Deletes rows but keeps structure','Removes entire table including its structure','Changes table name','Adds a new column'],1),
  q(46,'SQL','TRUNCATE command:','TRUNCATE Command:',['Deletes selected rows only','Removes all rows but keeps table structure','Drops the entire table','Renames the table'],1),
  q(47,'SQL','To filter records in SQL we use:','SQL में Records Filter करने के लिए:',['ORDER BY','GROUP BY','WHERE','HAVING'],2),
  q(48,'SQL','ORDER BY clause is used to:','ORDER BY Clause का उपयोग होता है:',['Group records','Filter records','Sort records ascending or descending','Count records'],2),
  q(49,'SQL','AVG() function returns:','AVG() Function क्या देता है?',['Sum of values','Maximum value','Average value of a column','Count of rows'],2),
  q(50,'SQL','HAVING clause is used with:','HAVING Clause का उपयोग होता है:',['WHERE','ORDER BY','GROUP BY','JOIN'],2),
  q(51,'SQL','DISTINCT keyword eliminates:','DISTINCT Keyword हटाता है:',['NULL values only','Duplicate rows from result','NULL columns','Empty tables'],1),
  q(52,'SQL','COUNT() function:','COUNT() Function:',['Sums all values','Returns average','Counts number of rows','Returns maximum value'],2),
  q(53,'SQL','INNER JOIN returns:','INNER JOIN क्या लौटाता है?',['All rows from both tables','Only matching rows from both tables','All rows from left table only','All rows from right table only'],1),
  q(54,'SQL','LEFT JOIN returns:','LEFT JOIN क्या लौटाता है?',['All right table rows only','Only matching rows','All left table rows + matched right rows','All rows from both tables always'],2),
  q(55,'SQL','To create a new table in SQL:','SQL में नई Table बनाने के लिए:',['CREATE TABLE','MAKE TABLE','NEW TABLE','BUILD TABLE'],0),
  q(56,'SQL','ALTER TABLE is used to:','ALTER TABLE का उपयोग:',['Delete a table','Modify existing table structure','Select data from table','Insert data in table'],1),
  q(57,'SQL','NOT NULL constraint:','NOT NULL Constraint:',['Makes column UNIQUE','Makes it CHECK constraint','Prevents null values in a column','Sets a DEFAULT value'],2),
  q(58,'SQL','A VIEW in SQL is:','SQL में VIEW है:',['A physical table on disk','A virtual table based on a query','An index structure','A stored procedure'],1),
  q(59,'SQL','Stored procedures are:','Stored Procedures हैं:',['Saved text queries','Precompiled SQL code stored in database','Temporary tables','Log files'],1),
  q(60,'SQL','LIKE operator is used for:','LIKE Operator का उपयोग:',['Exact value matching','Pattern matching in strings','Joining two tables','Sorting records'],1),
  q(61,'Transaction','ACID properties stand for:','ACID Properties का अर्थ है:',['Atomicity Consistency Isolation Durability','Accuracy Consistency Integrity Data','Atomicity Correctness Isolation Data','Availability Consistency Isolation Durability'],0),
  q(62,'Transaction','Atomicity means:','Atomicity का अर्थ:',['Data is accurate','Transaction is fully completed or fully rolled back','Transaction runs isolated','Changes are permanent'],1),
  q(63,'Transaction','Consistency ensures:','Consistency सुनिश्चित करती है:',['Atomic operations','Database stays in valid state after each transaction','Isolation of transactions','Durability of data'],1),
  q(64,'Transaction','Isolation means:','Isolation का अर्थ:',['Transaction is complete in itself','Concurrent transactions do not interfere with each other','All changes are permanent','Executes one step at a time only'],1),
  q(65,'Transaction','Durability means:','Durability का अर्थ:',['Transaction is fast','Once committed, changes are permanent even after crash','Data is always readable','Transaction can be cancelled'],1),
  q(66,'Transaction','Deadlock occurs when:','Deadlock तब होता है जब:',['Database crashes suddenly','Two or more transactions wait for each other indefinitely','Transaction is too large','Data gets corrupted'],1),
  q(67,'Transaction','COMMIT statement:','COMMIT Statement:',['Cancels the transaction','Saves all changes of current transaction permanently','Deletes selected data','Starts a new transaction'],1),
  q(68,'Transaction','ROLLBACK statement:','ROLLBACK Statement:',['Saves all changes','Undoes all changes in the current transaction','Creates a new table','Drops an existing view'],1),
  q(69,'Transaction','Concurrency control is used to:','Concurrency Control का उपयोग:',['Speed up the CPU','Handle simultaneous multi-user database access correctly','Encrypt sensitive data','Take automatic backups'],1),
  q(70,'Transaction','Two-Phase Locking (2PL) consists of:','Two-Phase Locking (2PL) में होते हैं:',['Read and Write phases','Growing phase and Shrinking phase','Lock and Unlock in any order','Start and End phases'],1),
  q(71,'Architecture','Three-schema architecture levels are:','Three-Schema Architecture के स्तर हैं:',['Internal, Conceptual, External','Top, Middle, Bottom','Physical, Logical, View','Primary, Secondary, Tertiary'],0),
  q(72,'Architecture','External schema represents:','External Schema दर्शाता है:',['Physical storage details','Overall logical view of database','User-specific view of database','Network topology layout'],2),
  q(73,'Architecture','Hierarchical model stores data as:','Hierarchical Model में Data रहता है:',['Relational tables','Network graph','Tree structure','Object-oriented'],2),
  q(74,'Architecture','A table in relational model is called:','Relational Model में Table को कहा जाता है:',['Schema','Relation','Attribute','Domain'],1),
  q(75,'Architecture','A row in a relation is called:','Relation में Row को कहते हैं:',['Attribute','Domain','Tuple','Field'],2),
  q(76,'Architecture','A column in a relation is called:','Relation में Column को कहते हैं:',['Tuple','Attribute','Record','Key'],1),
  q(77,'Architecture','CREATE, DROP, ALTER are examples of:','CREATE, DROP, ALTER किसके उदाहरण हैं?',['DML commands','DQL commands','DDL commands','DCL commands'],2),
  q(78,'Architecture','DML stands for:','DML का पूर्ण रूप है:',['Data Manipulation Language','Data Management Logic','Database Modification Language','Data Modification Layer'],0),
  q(79,'Architecture','DCL commands include:','DCL Commands में आते हैं:',['SELECT and INSERT','CREATE and DROP','GRANT and REVOKE','UPDATE and DELETE'],2),
  q(80,'Architecture','To give privileges to a user in SQL:','SQL में User को Privileges देने के लिए:',['REVOKE','GRANT','ALLOW','PERMIT'],1),
  q(81,'SQL','% symbol in LIKE clause represents:','LIKE में % Symbol का अर्थ:',['Exactly one character','Zero or more characters','Only digits','Exactly 5 characters'],1),
  q(82,'SQL','_ (underscore) in LIKE clause represents:','LIKE में _ (underscore) का अर्थ:',['Zero or more characters','Exactly one character','A space character','Any digit'],1),
  q(83,'Architecture','To remove privileges from a user in SQL:','SQL में User से Privileges हटाने के लिए:',['GRANT','DENY','REVOKE','REMOVE'],2),
  q(84,'SQL','GROUP BY clause is used to:','GROUP BY Clause का उपयोग:',['Sort records in order','Group rows with same values together','Filter individual rows','Join two tables'],1),
  q(85,'DBMS Basics','Index in DBMS is used to:','DBMS में Index का उपयोग:',['Encrypt data','Speed up data retrieval','Compress data size','Replicate data'],1),
  q(86,'Transaction','Checkpoint in DBMS helps in:','DBMS में Checkpoint का उपयोग:',['Creating regular backups','Recovering efficiently from system failure','Sorting all data','Encrypting stored data'],1),
  q(87,'DBMS Basics','Main advantage of DBMS over file system:','File System की तुलना में DBMS का मुख्य लाभ:',['More data redundancy','More data inconsistency','Controlled redundancy and better data sharing','Higher hardware cost'],2),
  q(88,'ER Model','Total participation in ER diagram is shown by:','Total Participation को ER में दर्शाया जाता है:',['Single line','Dashed line','Double line','Arrow head'],2),
  q(89,'Normalization','Decomposition in normalization should always be:','Normalization में Decomposition होनी चाहिए:',['Lossy join decomposition','Lossless join decomposition','Any type of join','No join at all'],1),
  q(90,'SQL','SUM() function returns:','SUM() Function देता है:',['Count of rows','Average value','Maximum value','Total sum of column values'],3),
  q(91,'SQL','BETWEEN operator selects:','BETWEEN Operator:',['Joins two tables','Selects values within a given range','Counts total records','Deletes a range of records'],1),
  q(92,'SQL','IN operator is used to:','IN Operator का उपयोग:',['Check a value against a list of values','Perform math operations','Join multiple tables','Create a new index'],0),
  q(93,'DBMS Basics','Which is a NoSQL database?','कौन-सा NoSQL Database है?',['MySQL','Oracle','MongoDB','MS SQL Server'],2),
  q(94,'Transaction','Log file in DBMS is used for:','DBMS में Log File का उपयोग:',['Storing user passwords','Recording all transactions for crash recovery','Compressing the database','Indexing the data'],1),
  q(95,'Architecture','In Client-Server architecture:','Client-Server Architecture में:',['All processing happens on client','Database resides on server, client sends requests','Database resides on client side only','No network connection is required'],1),
  q(96,'SQL','AS keyword in SQL is used to:','SQL में AS Keyword का उपयोग:',['Rename an existing table permanently','Create an alias for column or table in output','Add a new constraint','Drop a column'],1),
  q(97,'Normalization','In BCNF, for every non-trivial X→Y, X must be a:','BCNF में हर non-trivial X→Y के लिए X होना चाहिए:',['Primary key only','Foreign key','Superkey','Candidate key only'],2),
  q(98,'DBMS Basics','Data integrity means:','Data Integrity का अर्थ है:',['Data is always encrypted','Data is accurate, consistent and reliable','Data is stored in multiple locations','Data is read-only'],1),
  q(99,'SQL','A subquery is:','Subquery है:',['A query nested inside another query','A very short query','A query used only for JOINs','A query without WHERE clause'],0),
  q(100,'Transaction','Serializability ensures:','Serializability सुनिश्चित करती है:',['Only one transaction at a time','Concurrent execution gives same result as serial execution','No transaction is ever committed','All transactions are rolled back'],1),
];

const Q_PYTHON = [
  q(1,'Introduction','Who developed the Python programming language?','Python language किसने develop की?',['James Gosling','Guido van Rossum','Dennis Ritchie','Bjarne Stroustrup'],1),
  q(2,'Introduction','In which year was Python first released?','Python पहली बार किस वर्ष जारी हुआ?',['1985','1991','1995','2000'],1),
  q(3,'Introduction','What is the correct file extension for Python files?','Python file extension क्या है?',['.pt','.pyt','.py','.python'],2),
  q(4,'Introduction','Python is an interpreted language. What does it mean?','Python interpreted होने का क्या अर्थ है?',['Compiled before execution','Executed line by line','Needs special hardware','Cannot handle errors'],1),
  q(5,'Introduction','Which of the following is NOT a feature of Python?','इनमें से कौन Python की feature नहीं है?',['Easy to learn','Open source','Platform dependent','High-level language'],2),
  q(6,'Basics','Which symbol is used for single-line comments in Python?','Python में single-line comment किस symbol से होता है?',['//','/* */','#','--'],2),
  q(7,'Basics','Which of the following is a valid variable name in Python?','Python में valid variable name कौन सा है?',['2name','my-name','my_name','my name'],2),
  q(8,'Basics','What is the output of print(type(10))?','print(type(10)) का output क्या होगा?',['<class \'float\'>','<class \'int\'>','<class \'str\'>','<class \'num\'>'],1),
  q(9,'Basics','Python is case sensitive. Which statement is TRUE?','Python case sensitive है। सही कथन चुनें।',['name and Name are same','name and Name are different','Case does not matter','None of the above'],1),
  q(10,'Basics','Which keyword represents "no value" in Python?','Python में "no value" को कौन दर्शाता है?',['null','void','None','empty'],2),
  q(11,'Data Types','Which of the following is an immutable data type?','इनमें immutable data type कौन सा है?',['List','Dictionary','Set','Tuple'],3),
  q(12,'Data Types','What is the data type of 3.14?','3.14 का data type क्या है?',['int','float','complex','double'],1),
  q(13,'Data Types','Which function checks the type of a variable?','Variable का type check करने के लिए कौन सा function है?',['datatype()','typeof()','type()','checktype()'],2),
  q(14,'Data Types','What will be the output of print(type(True))?','print(type(True)) का output क्या होगा?',['<class \'int\'>','<class \'str\'>','<class \'bool\'>','<class \'bit\'>'],2),
  q(15,'Casting/String','Which function converts a string to integer?','String को integer में बदलने के लिए कौन सा function है?',['str()','float()','int()','convert()'],2),
  q(16,'Casting/String','What is the output of int("25") + 5?','int("25") + 5 का output क्या है?',['255','30','Error','25'],1),
  q(17,'Casting/String','What does bool(0) return?','bool(0) क्या return करता है?',['True','False','0','None'],1),
  q(18,'Casting/String','Which string method converts text to uppercase?','Text को uppercase करने का method कौन सा है?',['upper()','capitalize()','toUpper()','makeUpper()'],0),
  q(19,'Operators','Which operator is used for floor division?','Floor division के लिए कौन सा operator है?',['/','%','//','**'],2),
  q(20,'Operators','What is the output of 2 ** 3?','2 ** 3 का output क्या होगा?',['6','8','9','5'],1),
  q(21,'Operators','What does % operator return?','% operator क्या return करता है?',['Division result','Remainder','Floor value','Power'],1),
  q(22,'Operators','Which operator checks NOT equal condition?','Not equal check करने वाला operator कौन सा है?',['==','!=','<>','><'],1),
  q(23,'Conditionals','Which keyword checks an alternative condition in Python?','Alternative condition check करने के लिए keyword कौन सा है?',['else if','elseif','elif','ifelse'],2),
  q(24,'Conditionals','Python uses ________ instead of curly braces to define a block.','Python block define करने के लिए curly braces की जगह क्या use करता है?',['Semicolons','Indentation','Brackets','Comments'],1),
  q(25,'Loops','Which loop iterates over a sequence in Python?','Sequence iterate करने के लिए कौन सा loop use होता है?',['while loop','do-while loop','for loop','repeat loop'],2),
  q(26,'Loops','What is the output of for i in range(3): print(i)?','for i in range(3): print(i) का output क्या होगा?',['1 2 3','0 1 2','0 1 2 3','1 2'],1),
  q(27,'Loops','Which function generates a sequence of numbers?','Numbers की sequence generate करने वाला function कौन सा है?',['seq()','sequence()','range()','number()'],2),
  q(28,'Control Statements','Which statement is used to exit a loop?','Loop से बाहर निकलने के लिए कौन सा statement use होता है?',['exit','stop','break','end'],2),
  q(29,'Control Statements','Which statement skips current iteration and continues loop?','Current iteration skip करने के लिए कौन सा statement है?',['break','pass','continue','skip'],2),
  q(30,'Control Statements','What does pass statement do?','pass statement क्या करता है?',['Exits the loop','Does nothing (placeholder)','Skips iteration','Returns a value'],1),
  q(31,'Strings','Which method removes whitespace from both ends?','String के दोनों ends का whitespace हटाने वाला method कौन सा है?',['strip()','trim()','remove()','clean()'],0),
  q(32,'Strings','What is the output of "Python"[0:3]?','"Python"[0:3] का output क्या होगा?',['Pyt','tho','yth','Pyth'],0),
  q(33,'Lists','How do you create an empty list?','Empty list कैसे बनाते हैं?',['{}','[]','()','<>'],1),
  q(34,'Lists','Which method adds an element at the end of a list?','List के end में element जोड़ने का method कौन सा है?',['add()','insert()','append()','push()'],2),
  q(35,'Lists','What is the index of first element in Python list?','Python list में first element का index क्या है?',['1','-1','0','None'],2),
  q(36,'Tuples','What is the key difference between list and tuple?','List और tuple में मुख्य अंतर क्या है?',['Tuple mutable, list immutable','Tuple immutable, list mutable','Both are same','Tuple stores only integers'],1),
  q(37,'Dictionaries','Which method returns all keys of a dictionary?','Dictionary की सभी keys return करने वाला method कौन सा है?',['values()','items()','keys()','getkeys()'],2),
  q(38,'Functions','Which keyword is used to define a function?','Function define करने के लिए कौन सा keyword use होता है?',['function','define','def','fun'],2),
  q(39,'Exception Handling','Which keywords are used for exception handling?','Exception handling के लिए कौन से keywords हैं?',['try, catch','try, except','error, handle','try, handle'],1),
  q(40,'File Handling','Which function is used to open a file in Python?','Python में file open करने का function कौन सा है?',['file()','open()','read()','load()'],1),
];

const Q_PHP = [
  q(1,'PHP Introduction','PHP stands for:','PHP का full form क्या है?',['Personal Home Page','Hypertext Preprocessor','Pre Hypertext Processor','PHP Hypertext Page'],1),
  q(2,'PHP Introduction','PHP was created by:','PHP किसने बनाया था?',['Tim Berners-Lee','James Gosling','Rasmus Lerdorf','Guido van Rossum'],2),
  q(3,'PHP Basics','PHP files have which extension?','PHP file extension क्या होती है?',['.html','.php','.asp','.js'],1),
  q(4,'PHP Basics','PHP code is executed on the:','PHP code कहाँ execute होता है?',['Client side','Browser','Server side','Database'],2),
  q(5,'PHP Features','Which of the following is NOT a feature of PHP?','इनमें से PHP की कौन सी feature नहीं है?',['Open source','Server-side scripting','Platform dependent','Database support'],2),
  q(6,'PHP Basics','Which statement is used to display output in PHP?','PHP में output दिखाने के लिए क्या use करते हैं?',['print() only','echo only','Both echo and print','display()'],2),
  q(7,'PHP Basics','In which year was PHP first released?','PHP पहली बार किस साल release हुआ?',['1991','1994','2000','1998'],1),
  q(8,'PHP Features','PHP is a ______ typed language.','PHP किस type की typed language है?',['Strictly','Loosely','Strongly','Statically'],1),
  q(9,'Bootstrap Basics','Which company developed Bootstrap?','Bootstrap किस company ने develop किया?',['Google','Facebook','Twitter','Microsoft'],2),
  q(10,'Bootstrap Basics','Bootstrap uses how many columns in grid system?','Bootstrap grid system में कितने columns होते हैं?',['10','16','12','8'],2),
  q(11,'PHP Syntax','PHP scripts start with which tag?','PHP script किस tag से start होती है?',['<script>','<?php','<%','<#'],1),
  q(12,'PHP Programming','PHP supports which programming style?','PHP किस programming style को support करता है?',['OOP only','Procedural only','Both OOP and Procedural','Functional only'],2),
  q(13,'Variables','PHP variables start with which symbol?','PHP variable किस symbol से शुरू होता है?',['#','@','$','&'],2),
  q(14,'Variables','What is the correct way to declare a PHP variable?','PHP variable declare करने का सही तरीका कौन सा है?',['var name = 5','name = 5','$name = 5;','dim name = 5'],2),
  q(15,'Data Types','What is the data type of $x = 3.14 in PHP?','PHP में $x = 3.14 का type क्या है?',['Integer','String','Float','Boolean'],2),
  q(16,'Functions','Which function checks the data type in PHP?','PHP में type check करने का function कौन सा है?',['datatype()','gettype()','typeof()','checktype()'],1),
  q(17,'Data Types','PHP NULL represents:','PHP NULL का मतलब क्या है?',['Zero value','No value','Empty string','False'],1),
  q(18,'Data Types','Which data type stores TRUE or FALSE in PHP?','TRUE/FALSE store करने वाला PHP data type कौन सा है?',['Integer','Boolean','String','Float'],1),
  q(19,'Constants','How do you define a constant in PHP?','PHP में constant कैसे define करते हैं?',['const PI = 3.14','define("PI", 3.14)','Both A and B','constant("PI", 3.14) only'],2),
  q(20,'Variables','What does isset() function do in PHP?','isset() function क्या check करता है?',['Sets variable value','Checks if variable is set and not NULL','Deletes a variable','Increments variable'],1),
  q(21,'Arrays','PHP arrays are created using:','PHP array बनाने का सही तरीका क्या है?',['array() or []','{}','()','<>'],0),
  q(22,'Operators','Which operator is used for string concatenation in PHP?','PHP में string जोड़ने के लिए कौन सा operator use होता है?',['+','&','. ',','],2),
  q(23,'Operators','PHP comparison operator === checks:','PHP में === operator क्या check करता है?',['Value only','Type only','Both value and type','Neither value nor type'],2),
  q(24,'Conditions','The switch statement uses ______ to stop execution.','switch case रोकने के लिए क्या use होता है?',['stop','end','break','exit'],2),
  q(25,'Loops','Which loop always executes at least once in PHP?','PHP में कौन सा loop कम से कम एक बार चलता है?',['for','while','foreach','do-while'],3),
  q(26,'Loops','Which loop is best for iterating over an array in PHP?','Array iterate करने के लिए best loop कौन सा है?',['while','for','foreach','do-while'],2),
  q(27,'Loops','What does continue do in a PHP loop?','PHP loop में continue क्या करता है?',['Stops loop','Skips current iteration','Restarts whole loop','Returns a value'],1),
  q(28,'Loops','Which statement exits a loop immediately?','Loop से तुरंत बाहर निकलने के लिए कौन सा statement है?',['exit','return','break','stop'],2),
  q(29,'Functions','How do you define a function in PHP?','PHP में function कैसे define करते हैं?',['function myFunc() { }','def myFunc() { }','void myFunc() { }','fn myFunc() { }'],0),
  q(30,'Functions','Which keyword returns a value from a PHP function?','Function से value return करने वाला keyword कौन सा है?',['send','output','return','give'],2),
  q(31,'String Functions','Which PHP function returns string length?','String length देने वाला function कौन सा है?',['upper()','strlen()','split()','replace()'],1),
  q(32,'String Functions','Which PHP function converts text to uppercase?','Text uppercase करने का function कौन सा है?',['upper()','strtoupper()','toUpper()','uppercase()'],1),
  q(33,'Database','Which function connects PHP to MySQL?','PHP को MySQL से connect करने का function कौन सा है?',['mysql_open()','connect_mysql()','mysqli_connect()','db_connect()'],2),
  q(34,'Database','Which function executes an SQL query in mysqli?','mysqli में SQL query execute करने का function कौन सा है?',['mysql_run()','mysqli_query()','sql_execute()','db_query()'],1),
  q(35,'Database','Which function closes MySQL connection in PHP?','MySQL connection close करने का function कौन सा है?',['disconnect()','mysql_end()','mysqli_close()','close_db()'],2),
  q(36,'Security','SHA stands for:','SHA का full form क्या है?',['Secure Hash Algorithm','Simple Hash Array','System Hash Application','Secure HTTP Algorithm'],0),
  q(37,'Security','sha1() function in PHP produces how many characters?','PHP sha1() कितने-character hash देता है?',['32','40','64','128'],1),
  q(38,'Security','Which function is recommended for password hashing in PHP?','Password hashing के लिए recommended function कौन सा है?',['sha1()','md5()','password_hash()','encrypt()'],2),
  q(39,'Cookies','Which PHP function creates a cookie?','Cookie create करने का function कौन सा है?',['cookie_set()','setcookie()','create_cookie()','make_cookie()'],1),
  q(40,'Bootstrap Components','Bootstrap class for centered text is:','Centered text के लिए Bootstrap class कौन सी है?',['text-middle','text-center','align-center','center-text'],1),
  q(41,'Functions','How do you define a function in PHP?','PHP में function define कैसे करते हैं?',['function myFunc() { }','def myFunc() { }','void myFunc() { }','fn myFunc() { }'],0),
  q(42,'Functions','Which keyword returns a value from a PHP function?','PHP function से value return करने के लिए कौन सा keyword use होता है?',['send','output','return','give'],2),
  q(43,'Functions','What are default parameters in PHP functions?','PHP functions में default parameters क्या होते हैं?',['Parameters without values','Parameters with preset values','Global variables','Constants'],1),
  q(44,'String Functions','PHP built-in function strlen() is used to:','strlen() function किस काम आती है?',['Convert to lowercase','Get length of a string','Split a string','Reverse a string'],1),
  q(45,'String Functions','Which PHP function converts string to uppercase?','String को uppercase करने के लिए कौन सा PHP function है?',['upper()','strtoupper()','toUpper()','uppercase()'],1),
  q(46,'Functions','PHP date() function is used to:','date() function का use क्या है?',['Store date in database','Get/format current date and time','Compare two dates','Delete date'],1),
  q(47,'Functions','Which PHP function checks if a variable is empty?','Variable empty है या नहीं check करने वाला function कौन सा है?',['isnull()','isempty()','empty()','blank()'],2),
  q(48,'Arrays','The PHP function count() is used for:','count() function किसके लिए use होती है?',['Counting characters','Counting array elements','Counting files','Counting loops'],1),
  q(49,'HTTP','Which function sends a raw HTTP header in PHP?','Raw HTTP header भेजने के लिए कौन सा function है?',['sendheader()','header()','http()','response()'],1),
  q(50,'String Functions','PHP function str_replace() is used to:','str_replace() function किस काम आती है?',['Find a string','Replace text in a string','Count string length','Reverse a string'],1),
  q(51,'Functions','Which PHP function generates a random number?','Random number generate करने वाला function कौन सा है?',['random()','rand()','rnd()','number()'],1),
  q(52,'Arrays','The PHP function array_push() is used to:','array_push() function किस काम आती है?',['Remove last element','Add element at end of array','Sort array','Merge arrays'],1),
  q(53,'Arrays','Which function sorts an array in PHP?','PHP में array sort करने वाला function कौन सा है?',['order()','arrange()','sort()','asort() for all cases'],2),
  q(54,'String Functions','PHP substr() function is used to:','substr() function किस काम आती है?',['Count characters','Extract part of a string','Split a string','Join strings'],1),
  q(55,'String Functions','PHP explode() function splits a string into:','explode() function string को किसमें split करती है?',['Characters','Array','Integer','Float'],1),
  q(56,'Database','Which PHP function connects to MySQL database?','MySQL database connect करने का function कौन सा है?',['mysql_open()','connect_mysql()','mysqli_connect()','db_connect()'],2),
  q(57,'Database','mysqli_connect() takes how many parameters?','mysqli_connect() में कितने parameters होते हैं?',['2','3','4','5'],2),
  q(58,'Database','Which function executes a SQL query in PHP?','PHP में SQL query execute करने वाला function कौन सा है?',['mysql_run()','mysqli_query()','sql_execute()','db_query()'],1),
  q(59,'Database','mysqli_fetch_assoc() returns each row as:','mysqli_fetch_assoc() row को किस format में return करता है?',['Object','String','Associative array','Integer'],2),
  q(60,'Database','Which function closes MySQL connection in PHP?','MySQL connection close करने वाला function कौन सा है?',['disconnect()','mysql_end()','mysqli_close()','close_db()'],2),
  q(61,'Database','Which function returns MySQL connection error?','MySQL connection error return करने वाला function कौन सा है?',['mysqli_error()','mysqli_connect_error()','db_error()','mysql_fault()'],1),
  q(62,'Database','PDO stands for in PHP database connectivity:','PHP database connectivity में PDO का full form क्या है?',['PHP Data Objects','PHP Database Operator','PHP Dynamic Object','PHP Data Options'],0),
  q(63,'Database','Which SQL command retrieves data in PHP MySQL?','PHP MySQL में data retrieve करने के लिए कौन सा command है?',['GET','FETCH','SELECT','RETRIEVE'],2),
  q(64,'Database','mysqli_num_rows() function returns:','mysqli_num_rows() क्या return करता है?',['Column count','Number of rows in result','Table size','Database size'],1),
  q(65,'Forms','Which PHP superglobal holds form data sent via POST?','POST से भेजे गए form data के लिए कौन सा PHP superglobal use होता है?',['$_GET','$_REQUEST','$_POST','$_FORM'],2),
  q(66,'Security','SHA stands for:','SHA का full form क्या है?',['Secure Hash Algorithm','Simple Hash Array','System Hash Application','Secure HTTP Algorithm'],0),
  q(67,'Security','sha1() function in PHP produces a ____-character hash.','sha1() कितने character का hash बनाता है?',['32','40','64','128'],1),
  q(68,'Security','Which PHP function creates an MD5 hash?','MD5 hash बनाने वाला PHP function कौन सा है?',['hash_md5()','md5()','encrypt_md5()','md5_hash()'],1),
  q(69,'Security','SHA-1 hashing is:','SHA-1 hashing कैसी होती है?',['Reversible','Two-way','One-way (cannot be reversed)','Symmetrical'],2),
  q(70,'Security','Which PHP function is recommended for password hashing?','Password hashing के लिए recommended PHP function कौन सा है?',['sha1()','md5()','password_hash()','encrypt()'],2),
  q(71,'Security','password_hash() uses which algorithm by default?','password_hash() by default कौन सा algorithm use करता है?',['SHA-1','MD5','Bcrypt','AES'],2),
  q(72,'Security','password_verify() is used to:','password_verify() किस काम आता है?',['Create password','Check password against hash','Delete password','Update password'],1),
  q(73,'Cookies','A cookie in PHP is stored on:','PHP में cookie कहाँ store होती है?',['Server','Database','Client (browser)','Session'],2),
  q(74,'Cookies','Which PHP function creates a cookie?','Cookie create करने वाला PHP function कौन सा है?',['cookie_set()','setcookie()','create_cookie()','make_cookie()'],1),
  q(75,'Cookies','setcookie() must be called:','setcookie() कब call करना चाहिए?',['After HTML output','Before any HTML output','Inside functions only','After session_start'],1),
  q(76,'Cookies','PHP cookies are accessed using superglobal:','PHP cookies access करने के लिए कौन सा superglobal है?',['$_SESSION','$_COOKIE','$_STORE','$_DATA'],1),
  q(77,'Cookies','To delete a cookie in PHP, set expiry to:','PHP में cookie delete करने के लिए expiry किस पर set करते हैं?',['0','-1','Past time (time()-3600)','NULL'],2),
  q(78,'CAPTCHA','CAPTCHA stands for:','CAPTCHA का full form क्या है?',['Completely Automated Public Turing test to tell Computers and Humans Apart','Common Automated Program Test Checking Human Access','Computer Automated Program To Check Human Ability','Completely Automated Process Testing Computer and Human'],0),
  q(79,'CAPTCHA','PHP GD library is used to:','PHP GD library किसके लिए use होती है?',['Connect to database','Handle sessions','Create images and CAPTCHA','Encrypt passwords'],2),
  q(80,'CAPTCHA','CAPTCHA is used to prevent:','CAPTCHA का use किसे रोकने के लिए होता है?',['SQL injection','Bot/spam form submissions','XSS attacks','File uploads'],1),
  q(81,'Bootstrap','What does Bootstrap container-fluid class do?','Bootstrap container-fluid class क्या करती है?',['Fixed width container','Full-width container','Creates columns','Adds padding only'],1),
  q(82,'Bootstrap','Which Bootstrap class makes text bold?','Text bold करने के लिए Bootstrap class कौन सी है?',['bold','font-bold','fw-bold','text-bold'],2),
  q(83,'Bootstrap','Bootstrap class for centered text is:','Centered text के लिए Bootstrap class कौन सी है?',['text-middle','text-center','align-center','center-text'],1),
  q(84,'Bootstrap','Which Bootstrap class creates a striped table?','Striped table बनाने के लिए कौन सी Bootstrap class है?',['table-alternate','table-striped','table-rows','table-style'],1),
  q(85,'Bootstrap','Bootstrap spinner type classes are:','Bootstrap spinner की classes कौन सी हैं?',['spinner-circle and spinner-dots','spinner-border and spinner-grow','spin-border and spin-grow','loading-border and loading-grow'],1),
  q(86,'Bootstrap','Bootstrap progress bar parent class is:','Bootstrap progress bar की parent class कौन सी है?',['progressbar','progress','progress-container','bar'],1),
  q(87,'Bootstrap','Which Bootstrap class adds a border to an element?','Element पर border जोड़ने के लिए Bootstrap class कौन सी है?',['outline','bordered','border','box-border'],2),
  q(88,'Bootstrap','Bootstrap class for rounded corners is:','Rounded corners के लिए Bootstrap class कौन सी है?',['corner-round','rounded','circle','border-radius'],1),
  q(89,'Bootstrap','Which Bootstrap class makes an image circular?','Image को circular बनाने के लिए Bootstrap class कौन सी है?',['img-round','rounded-circle','rounded-full','circle-img'],1),
  q(90,'Bootstrap','Bootstrap float class to align left is:','Left align के लिए Bootstrap float class कौन सी है?',['float-left','float-start','align-left','left-float'],1),
  q(91,'Bootstrap','Bootstrap d-flex class applies which CSS property?','d-flex class कौन सा CSS property apply करती है?',['display: block','display: flex','display: inline','display: grid'],1),
  q(92,'Bootstrap','Class to center flex items horizontally is:','Flex items को horizontally center करने की class कौन सी है?',['align-center','flex-center','justify-content-center','content-center'],2),
  q(93,'Bootstrap','Bootstrap shadow-lg class adds:','shadow-lg class क्या add करती है?',['Small shadow','No shadow','Large box shadow','Text shadow'],2),
  q(94,'Bootstrap','Bootstrap invisible class makes element:','invisible class element को कैसा बनाती है?',['display:none','visibility:hidden (occupies space)','opacity:0','Removes from DOM'],1),
  q(95,'Bootstrap','Bootstrap d-none class sets:','d-none class क्या set करती है?',['visibility:hidden','display:none','opacity:0','position:absolute'],1),
  q(96,'Bootstrap','Bootstrap tooltip is commonly activated by:','Bootstrap tooltip आमतौर पर किससे activate होती है?',['Click','Hover (mouseover)','Scroll','Double click'],1),
  q(97,'Bootstrap','Popover vs tooltip difference:','Popover और tooltip में सही अंतर क्या है?',['No difference','Popover can have title and content, tooltip is simpler','Tooltip has title, popover does not','Both are same component'],1),
  q(98,'Bootstrap','Bootstrap Toast is used for:','Bootstrap Toast किसके लिए use होता है?',['Navigation','Temporary notification messages','Image display','Form validation'],1),
  q(99,'Bootstrap','Bootstrap pagination class is applied to:','Pagination class किस element पर लगती है?',['div','ul element','ol element','nav element'],1),
  q(100,'Bootstrap','Active page in Bootstrap pagination uses class:','Bootstrap pagination में active page के लिए कौन सी class है?',['page-selected','active','current','selected'],1),
  q(101,'Bootstrap','Bootstrap table-hover class:','table-hover class क्या करती है?',['Makes table sortable','Highlights row on mouse hover','Adds animation','Changes font'],1),
  q(102,'Bootstrap','Bootstrap table-responsive class:','table-responsive class क्या करती है?',['Makes table sortable','Adds horizontal scroll on small screens','Centers the table','Removes borders'],1),
  q(103,'Bootstrap','Bootstrap position-fixed class makes element:','position-fixed class element को कैसा बनाती है?',['Relative to parent','Fixed to viewport','Absolute to document','Sticky on scroll'],1),
  q(104,'Bootstrap','Bootstrap sticky-top class:','sticky-top class क्या करती है?',['Fixes element always','Sticks element to top when scrolling','Removes element','Adds top padding'],1),
  q(105,'Bootstrap','Bootstrap display class d-sm-none means:','d-sm-none class का मतलब क्या है?',['Hidden on all screens','Hidden on small screens and up','Hidden only on xs','Shown on small screens'],1),
  q(106,'Bootstrap','Bootstrap col-md-6 means column takes:','col-md-6 का मतलब column कितना space लेगा?',['6 pixels width','6 of 12 columns (50%) on medium screens','6% of width','6 of 10 columns'],1),
  q(107,'Bootstrap','Bootstrap fst-italic class sets:','fst-italic class क्या set करती है?',['font-size: italic','font-style: italic','text-decoration: italic','font-weight: italic'],1),
  q(108,'Bootstrap','Bootstrap lead class is used for:','lead class किसके लिए use होती है?',['Navigation links','Making paragraph text larger and lighter','Page headings','Code blocks'],1),
  q(109,'Bootstrap','Bootstrap class text-muted makes text:','text-muted class text को कैसा बनाती है?',['Bold','Grayed out/lighter color','Italic','Underlined'],1),
  q(110,'Bootstrap','Bootstrap display-1 to display-6 are used for:','display-1 से display-6 classes किसके लिए होती हैं?',['Hiding elements','Large display headings','Screen size breakpoints','Grid columns'],1),
  q(111,'Bootstrap','Bootstrap mx-auto class is used to:','mx-auto class किसके लिए use होती है?',['Set maximum width','Center block element horizontally','Add margin on x-axis','Both center horizontally and x-axis margin utilities'],3),
  q(112,'Bootstrap','Bootstrap align-items-center in flex container:','Flex container में align-items-center क्या करता है?',['Aligns items horizontally','Aligns items vertically in the center','Centers text','Centers columns'],1),
  q(113,'Bootstrap','Bootstrap flex-wrap class:','flex-wrap class क्या करती है?',['Hides overflow items','Allows flex items to wrap to next line','Removes flex','Fixes columns'],1),
  q(114,'Bootstrap','Bootstrap justify-content-between:','justify-content-between class क्या करती है?',['Centers items','Spreads items with space between','Aligns to right','Stacks items'],1),
  q(115,'Bootstrap','Bootstrap border-0 class:','border-0 class क्या करती है?',['Adds thick border','Removes border','Adds dashed border','Adds colored border'],1),
  q(116,'Bootstrap','Bootstrap rounded-pill class creates:','rounded-pill class क्या बनाती है?',['Circle shape','Pill/capsule shaped border','Square border','Diamond shape'],1),
  q(117,'Bootstrap','Bootstrap top-0 class sets:','top-0 class क्या set करती है?',['margin-top:0','top:0 (for positioned elements)','padding-top:0','border-top:0'],1),
  q(118,'Bootstrap','Bootstrap shadow-none class:','shadow-none class क्या करती है?',['Adds large shadow','Removes shadow','Adds small shadow','Adds text shadow'],1),
  q(119,'Bootstrap','Bootstrap d-block class sets:','d-block class क्या set करती है?',['display:flex','display:block','display:inline','display:grid'],1),
  q(120,'Bootstrap','Bootstrap clearfix class is used to:','clearfix class किसके लिए use होती है?',['Remove borders','Clear floated elements','Fix table alignment','Remove padding'],1),
];

/* ══════════════════════════════════════════════
   GENERATED QUESTIONS FOR OTHER SUBJECTS
══════════════════════════════════════════════ */
function generateQuestions(subjectId) {
  const topicMap = {
    networking: ['OSI Model','TCP/IP Model','IP Addressing','DNS & DHCP','HTTP/HTTPS','Routing','Network Protocols','Firewall & Security','LAN & WAN','Bandwidth & Speed'],
    python:     ['Python Syntax','Variables & Types','Loops','Functions','Lists & Tuples','Dictionaries','OOP Concepts','File I/O','Exception Handling','Standard Libraries'],
    php:        ['PHP Basics','Variables & Data Types','Control Structures','Functions','Arrays','Strings','Forms & POST/GET','MySQL with PHP','Sessions & Cookies','OOP in PHP'],
  };
  const topics = topicMap[subjectId] || ['General'];
  const sampleQs = [
    ['What is the primary purpose of {topic}?','Which of the following best describes {topic}?','Which statement about {topic} is correct?','Which command/feature is related to {topic}?','What is a key advantage of using {topic}?'],
    ['Correct answer about {topic}','The most accurate definition of {topic}','The best feature of {topic}','Primary use of {topic}'],
  ];
  return Array.from({ length: 100 }, (_, i) => {
    const topic = topics[i % topics.length];
    const qTemplate = sampleQs[0][i % sampleQs[0].length].replace('{topic}', topic);
    const aTemplate  = sampleQs[1][i % sampleQs[1].length].replace('{topic}', topic);
    return q(
      i + 1, topic,
      `Q${i+1}: ${qTemplate}`,
      `प्रश्न ${i+1}: ${topic} के बारे में सही उत्तर चुनें।`,
      [`Option A: Basic concept of ${topic}`, `Option B: Secondary feature of ${topic}`, aTemplate, `Option D: Incorrect statement about ${topic}`],
      2
    );
  });
}

const ALL_QUESTIONS = {
  dbms: Q_DBMS,
  python: Q_PYTHON,
  php: Q_PHP,
};
SUBJECTS.forEach(s => {
  if (!ALL_QUESTIONS[s.id]) ALL_QUESTIONS[s.id] = generateQuestions(s.id);
});

/* ══════════════════════════════════════════════
   UTILITY FUNCTIONS
══════════════════════════════════════════════ */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function animateCounter(el, target, duration = 1600) {
  let start = null;
  const step = (ts) => {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

function createStars(container, count = 100) {
  if (!container) return;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const sz = Math.random() * 2.5 + 0.5;
    s.style.cssText = `
      width:${sz}px; height:${sz}px;
      top:${Math.random()*100}%;
      left:${Math.random()*100}%;
      --d:${(Math.random()*4+1.5).toFixed(1)}s;
      animation-delay:${(Math.random()*6).toFixed(1)}s;
      opacity:${(Math.random()*0.4+0.08).toFixed(2)};
    `;
    container.appendChild(s);
  }
}

/* ══════════════════════════════════════════════
   NAVBAR — MOBILE HAMBURGER
══════════════════════════════════════════════ */
function initNavbar() {
  const hamburger = document.getElementById('navHamburger');
  const mobileMenu = document.getElementById('navMobile');

  const path = window.location.pathname.toLowerCase();
  let activePage = 'index.html';
  if (path.includes('quiz.html') || path.includes('test.html') || path.includes('result.html')) activePage = 'quiz.html';
  else if (path.includes('notes.html')) activePage = 'notes.html';
  else if (path.includes('contact.html')) activePage = 'contact.html';

  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach((link) => {
    const href = (link.getAttribute('href') || '').toLowerCase();
    link.classList.toggle('active', href === activePage);
  });

  if (!hamburger || !mobileMenu) return;
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.remove('open');
    }
  });
}

function initScrollReveal() {
  const targets = document.querySelectorAll(
    'section, .service-card, .feature-item, .contact-card, .simple-page, .q-card, .result-wrap, .breakdown-card'
  );
  if (!targets.length) return;

  targets.forEach((el) => el.classList.add('reveal'));

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach((el) => observer.observe(el));
}

/* ══════════════════════════════════════════════
   HOME PAGE
══════════════════════════════════════════════ */
function initHomePage() {
  createStars(document.getElementById('stars'));

  // Animated counters
  setTimeout(() => {
    const c1 = document.getElementById('ctr1');
    const c2 = document.getElementById('ctr2');
    const c3 = document.getElementById('ctr3');
    const c4 = document.getElementById('ctr4');
    if (c1) animateCounter(c1, 400);
    if (c2) animateCounter(c2, 4);
    if (c3) animateCounter(c3, 2025);
    if (c4) animateCounter(c4, 2026);
  }, 400);

  // Build subject grid
  const grid = document.getElementById('subjGrid');
  if (!grid) return;

  SUBJECTS.forEach(subj => {
    const card = document.createElement('div');
    card.className = 'subj-card';
    card.style.cssText = `--sc:${subj.color}; --sg:${subj.grad}`;
    card.innerHTML = `
      <span class="subj-icon">${subj.icon}</span>
      <div class="subj-name">${subj.name}</div>
      <div class="subj-count">100 Questions</div>
      <span class="subj-arrow">→</span>
      <div class="subj-bar"></div>
    `;
    card.addEventListener('click', (e) => handleSubjectClick(subj, e, card));
    grid.appendChild(card);
  });
}

function handleSubjectClick(subj, e, card) {
  // Ripple
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  const rect = card.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2;
  ripple.style.cssText = `
    width:${size}px; height:${size}px;
    left:${e.clientX - rect.left - size/2}px;
    top:${e.clientY - rect.top - size/2}px;
  `;
  card.appendChild(ripple);
  setTimeout(() => ripple.remove(), 500);

  // Show loading overlay
  const overlay = document.getElementById('loadOverlay');
  const icon    = document.getElementById('loadIcon');
  const title   = document.getElementById('loadTitle');
  if (overlay && icon && title) {
    icon.textContent  = subj.icon;
    title.textContent = subj.fullName + ' Quiz';
    overlay.classList.add('show');
  }

  // Save subject choice, navigate to test.html
  localStorage.setItem('quiz_subject', JSON.stringify(subj));
  setTimeout(() => {
    window.location.href = 'test.html';
  }, 900);
}

/* ══════════════════════════════════════════════
   TEST PAGE — QUIZ ENGINE
══════════════════════════════════════════════ */
let quizState = {
  subject:   null,
  questions: [],
  index:     0,
  answers:   {},   // { qIndex: { chosen, correct, skipped } }
  score:     0,
  elapsed:   0,
  timerRef:  null,
  shuffleMap: {},  // store shuffled option order per question
};

function initTestPage() {
  createStars(document.getElementById('stars'));
  showSubjectSelection();
}

function showSubjectSelection() {
  const modal = document.getElementById('subjectModal');
  const grid = document.getElementById('modalSubjGrid');
  const qCard = document.getElementById('qCard');
  const closeBtn = document.getElementById('subjectModalClose');
  if (!modal || !grid) return;

  clearInterval(quizState.timerRef);
  quizState.timerRef = null;

  grid.innerHTML = '';
  SUBJECTS.forEach((subj) => {
    const card = document.createElement('div');
    card.className = 'subj-card';
    card.style.cssText = `--sc:${subj.color}; --sg:${subj.grad}`;
    card.innerHTML = `
      <span class="subj-icon">${subj.icon}</span>
      <div class="subj-name">${subj.name}</div>
      <div class="subj-count">100 Questions</div>
      <div class="subj-bar"></div>
    `;
    card.addEventListener('click', () => {
      localStorage.setItem('quiz_subject', JSON.stringify(subj));
      modal.classList.remove('open');
      startSelectedSubjectQuiz(subj);
    });
    grid.appendChild(card);
  });

  if (qCard) {
    qCard.innerHTML = `
      <div style="text-align:center;padding:3rem;color:var(--text3)">
        <div style="font-size:40px;margin-bottom:1rem">📚</div>
        Please select a subject to begin the quiz.
      </div>
    `;
  }

  if (closeBtn) {
    closeBtn.onclick = () => {
      modal.classList.remove('open');
      window.location.href = 'index.html';
    };
  }

  modal.classList.add('open');
}

function startSelectedSubjectQuiz(subj) {
  quizState.subject = subj;
  quizState.questions = shuffle(ALL_QUESTIONS[subj.id] || ALL_QUESTIONS.dbms);
  quizState.index = 0;
  quizState.answers = {};
  quizState.score = 0;
  quizState.elapsed = 0;
  quizState.shuffleMap = {};

  // Set sidebar info
  const sbSubj = document.getElementById('sbSubj');
  const sbName = document.getElementById('sbName');
  if (sbSubj) sbSubj.textContent = subj.name;
  if (sbName) sbName.textContent = subj.fullName;

  buildQuestionGrid();
  renderQuestion();
  startTimer();
}

function startTimer() {
  clearInterval(quizState.timerRef);
  quizState.timerRef = setInterval(() => {
    quizState.elapsed++;
    const m  = String(Math.floor(quizState.elapsed / 60)).padStart(2, '0');
    const s  = String(quizState.elapsed % 60).padStart(2, '0');
    const el = document.getElementById('timer');
    if (el) {
      el.textContent = `${m}:${s}`;
      if (quizState.elapsed > 3600) el.classList.add('warn');
    }
  }, 1000);
}

function buildQuestionGrid() {
  const grid = document.getElementById('qGrid');
  if (!grid) return;
  grid.innerHTML = '';
  quizState.questions.forEach((_, i) => {
    const btn = document.createElement('button');
    btn.className = 'qnb';
    btn.id = `qnb-${i}`;
    btn.textContent = i + 1;
    btn.addEventListener('click', () => jumpToQuestion(i));
    grid.appendChild(btn);
  });
  updateGridStyles();
}

function updateGridStyles() {
  const { questions, index, answers } = quizState;
  questions.forEach((_, i) => {
    const btn = document.getElementById(`qnb-${i}`);
    if (!btn) return;
    btn.className = 'qnb';
    if (i === index) {
      btn.classList.add('current');
    } else if (answers[i] !== undefined) {
      const a = answers[i];
      if (a.skipped)       btn.classList.add('skipped');
      else if (a.correct)  btn.classList.add('correct');
      else                 btn.classList.add('wrong');
    }
  });

  // Update sidebar progress
  const done  = Object.keys(answers).length;
  const total = questions.length;
  const sbDone = document.getElementById('sbDone');
  const sbLeft = document.getElementById('sbLeft');
  const sbFill = document.getElementById('sbFill');
  if (sbDone) sbDone.textContent = `${done} Done`;
  if (sbLeft) sbLeft.textContent = `${total - done} Left`;
  if (sbFill) sbFill.style.width = `${(done / total) * 100}%`;

  // Update progress stats
  const correct = Object.values(answers).filter(a => a.correct).length;
  const wrong   = Object.values(answers).filter(a => !a.correct && !a.skipped).length;
  const skipped = Object.values(answers).filter(a => a.skipped).length;
  const pct     = Math.round((done / total) * 100);

  const psCorrect = document.getElementById('psCorrect');
  const psWrong   = document.getElementById('psWrong');
  const psSkip    = document.getElementById('psSkip');
  const psLeft    = document.getElementById('psLeft');
  const psBarFill = document.getElementById('psBarFill');
  const psBarTxt  = document.getElementById('psBarTxt');
  const psBarPct  = document.getElementById('psBarPct');
  const liveScore = document.getElementById('liveScore');
  const topBadge  = document.getElementById('topBadge');

  if (psCorrect) psCorrect.textContent = correct;
  if (psWrong)   psWrong.textContent   = wrong;
  if (psSkip)    psSkip.textContent    = skipped;
  if (psLeft)    psLeft.textContent    = total - done;
  if (psBarFill) psBarFill.style.width = pct + '%';
  if (psBarTxt)  psBarTxt.textContent  = `${done} / ${total} Questions`;
  if (psBarPct)  psBarPct.textContent  = pct + '%';
  if (liveScore) liveScore.textContent = `Correct: ${correct}`;
  if (topBadge)  topBadge.textContent  = `Q ${index + 1}/${total}`;
}

function renderQuestion() {
  const { questions, index, answers } = quizState;
  if (index >= questions.length) { finishQuiz(); return; }

  const q = questions[index];
  const total = questions.length;

  // Get or create shuffle order for this question
  if (!quizState.shuffleMap[index]) {
    quizState.shuffleMap[index] = shuffle([0, 1, 2, 3]);
  }
  const order = quizState.shuffleMap[index];
  const newCorrect = order.indexOf(q.ans); // position of correct in shuffled order

  const prev = answers[index];
  const isAnswered = prev !== undefined && !prev.skipped;

  // Build options HTML
  let optsHTML = '';
  order.forEach((origIdx, i) => {
    let cls = 'opt-btn';
    if (isAnswered) {
      cls += ' disabled';
      if (i === newCorrect)               cls += ' correct';
      else if (i === prev.chosen && !prev.correct) cls += ' wrong';
    }
    optsHTML += `
      <button class="${cls}" onclick="selectOption(this,${i},${newCorrect})">
        <span class="opt-key">${'ABCD'[i]}</span>
        <span class="opt-text">${q.opts[origIdx]}</span>
      </button>`;
  });

  // Answer reveal
  let revealHTML = `<div class="answer-reveal" id="ansReveal"></div>`;
  if (isAnswered) {
    const ok = prev.correct;
    revealHTML = `<div class="answer-reveal show ${ok ? 'ok' : 'err'}" id="ansReveal">
      ${ok ? '✅ Correct answer selected.' : '❌ Incorrect answer. The correct option is highlighted above.'}
    </div>`;
  }

  const isLast = index === total - 1;
  const qCard  = document.getElementById('qCard');
  if (!qCard) return;

  qCard.innerHTML = `
    <div class="q-cat-pill">📚 ${q.cat}</div>
    <div class="q-number-label">Question ${index + 1} of ${total}</div>
    <div class="q-text-en">${q.en}</div>
    <div class="options-grid">${optsHTML}</div>
    ${revealHTML}
    <div class="nav-row">
      <div class="nav-left">
        <button class="btn-sm btn-sm-prev" onclick="prevQuestion()" ${index === 0 ? 'style="opacity:.35;pointer-events:none"' : ''}>‹ Prev</button>
        <button class="btn-sm btn-sm-skip" onclick="skipQuestion()">Skip ⏭</button>
      </div>
      <div class="nav-right">
        ${isLast
          ? `<button class="btn-sm btn-sm-finish" onclick="finishQuiz()">🏁 Finish Quiz</button>`
          : `<button class="btn-sm btn-sm-next" onclick="nextQuestion()">Next ›</button>`
        }
      </div>
    </div>
  `;

  updateGridStyles();
  // Scroll qCard into view on mobile
  qCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function selectOption(btn, chosen, correct) {
  if (quizState.answers[quizState.index] !== undefined &&
      !quizState.answers[quizState.index].skipped) return;

  const allBtns = document.querySelectorAll('.opt-btn');
  allBtns.forEach(b => b.classList.add('disabled'));

  const isCorrect = chosen === correct;
  btn.classList.add(isCorrect ? 'correct' : 'wrong');
  if (!isCorrect) allBtns[correct].classList.add('correct');

  quizState.answers[quizState.index] = { chosen, correct: isCorrect, skipped: false };
  if (isCorrect) quizState.score++;

  const rv = document.getElementById('ansReveal');
  if (rv) {
    rv.textContent  = isCorrect ? '✅ Correct answer selected.' : '❌ Incorrect answer. The correct option is highlighted above.';
    rv.className    = `answer-reveal show ${isCorrect ? 'ok' : 'err'}`;
  }
  updateGridStyles();
}

function nextQuestion()     { if (quizState.index < quizState.questions.length - 1) { quizState.index++; renderQuestion(); } else finishQuiz(); }
function prevQuestion()     { if (quizState.index > 0) { quizState.index--; renderQuestion(); } }
function jumpToQuestion(i)  { quizState.index = i; renderQuestion(); closeSidebarMobile(); }

function skipQuestion() {
  if (!quizState.answers[quizState.index]) {
    quizState.answers[quizState.index] = { skipped: true, correct: false };
    updateGridStyles();
  }
  nextQuestion();
}

function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  if (sb) sb.classList.toggle('open');
}
function closeSidebarMobile() {
  if (window.innerWidth <= 768) {
    const sb = document.getElementById('sidebar');
    if (sb) sb.classList.remove('open');
  }
}

function confirmExit() {
  if (confirm('Do you want to exit this quiz and return to the home page?')) {
    clearInterval(quizState.timerRef);
    window.location.href = 'index.html';
  }
}

function finishQuiz() {
  clearInterval(quizState.timerRef);

  // Build result data
  const { questions, answers, score, elapsed, subject, shuffleMap } = quizState;
  const total   = questions.length;
  const wrong   = Object.values(answers).filter(a => !a.correct && !a.skipped).length;
  const skipped = Object.values(answers).filter(a => a.skipped).length;

  // Category breakdown
  const catStats = {};
  questions.forEach((q, i) => {
    if (!catStats[q.cat]) catStats[q.cat] = { correct: 0, total: 0 };
    catStats[q.cat].total++;
    if (answers[i] && answers[i].correct) catStats[q.cat].correct++;
  });

  const resultData = {
    subject, total, score, wrong, skipped, elapsed,
    catStats,
    pct: Math.round((score / total) * 100),
  };
  localStorage.setItem('quiz_result', JSON.stringify(resultData));
  window.location.href = 'result.html';
}

/* ══════════════════════════════════════════════
   RESULT PAGE
══════════════════════════════════════════════ */
function initResultPage() {
  createStars(document.getElementById('stars'));

  const raw = localStorage.getItem('quiz_result');
  if (!raw) { window.location.href = 'index.html'; return; }

  const data = JSON.parse(raw);
  const { subject, total, score, wrong, skipped, elapsed, catStats, pct } = data;

  // Grade
  let grade, gradeClass, msg, trophy;
  if (pct >= 85)      { grade = 'A+'; gradeClass = 'grade-A'; msg = 'Excellent performance. You are well prepared for the exam.'; trophy = '🏆'; }
  else if (pct >= 70) { grade = 'B';  gradeClass = 'grade-B'; msg = 'Good work. A little more focused revision can improve your score further.'; trophy = '🎉'; }
  else if (pct >= 50) { grade = 'C';  gradeClass = 'grade-C'; msg = 'Fair attempt. Review weak topics and try again for a stronger result.'; trophy = '📚'; }
  else                { grade = 'D';  gradeClass = 'grade-D'; msg = 'Keep practicing consistently. You can improve with regular revision.'; trophy = '💪'; }

  const m   = String(Math.floor(elapsed / 60)).padStart(2, '0');
  const sec = String(elapsed % 60).padStart(2, '0');

  // Trophy
  const trophyEl = document.getElementById('resTrophy');
  if (trophyEl) trophyEl.textContent = trophy;

  // Subject name
  const resSubj = document.getElementById('resSubject');
  if (resSubj) resSubj.textContent = subject ? subject.fullName : 'Quiz';

  // Score big
  const scoreBig = document.getElementById('resBigScore');
  const scoreOut = document.getElementById('resScoreOut');
  if (scoreBig) scoreBig.innerHTML = `${score}<sub>/${total}</sub>`;
  if (scoreOut) scoreOut.textContent = `${pct}% Accuracy`;

  // Msg
  const resMsg = document.getElementById('resMsg');
  if (resMsg) resMsg.textContent = msg;

  // Grade pill
  const gradePill = document.getElementById('resGrade');
  if (gradePill) { gradePill.textContent = grade; gradePill.className = `grade-pill ${gradeClass}`; }

  // Stats cards
  const rsRow = document.getElementById('rsRow');
  if (rsRow) {
    rsRow.innerHTML = `
      <div class="rs-card"><div class="rs-icon">✅</div><div class="rs-num" style="color:var(--green)">${score}</div><div class="rs-label">Correct</div></div>
      <div class="rs-card"><div class="rs-icon">❌</div><div class="rs-num" style="color:var(--red)">${wrong}</div><div class="rs-label">Wrong</div></div>
      <div class="rs-card"><div class="rs-icon">⏭</div><div class="rs-num" style="color:var(--gold)">${skipped}</div><div class="rs-label">Skipped</div></div>
      <div class="rs-card"><div class="rs-icon">⏱</div><div class="rs-num">${m}:${sec}</div><div class="rs-label">Time Taken</div></div>
      <div class="rs-card"><div class="rs-icon">🎯</div><div class="rs-num">${pct}%</div><div class="rs-label">Accuracy</div></div>
    `;
  }

  // Category breakdown
  const bd = document.getElementById('breakdown');
  if (bd && catStats) {
    let bdHTML = '';
    Object.entries(catStats).forEach(([cat, stat]) => {
      const cp = Math.round((stat.correct / stat.total) * 100);
      bdHTML += `
        <div class="bd-item">
          <span class="bd-name">${cat}</span>
          <div class="bd-bar-bg"><div class="bd-bar-fill" style="width:0%" data-w="${cp}%"></div></div>
          <span class="bd-pct">${cp}%</span>
        </div>`;
    });
    bd.querySelector('.breakdown-body').innerHTML = bdHTML;
    setTimeout(() => {
      document.querySelectorAll('.bd-bar-fill').forEach(b => { b.style.width = b.dataset.w; });
    }, 300);
  }
}

function retryQuiz() {
  const raw = localStorage.getItem('quiz_result');
  if (!raw) { window.location.href = 'index.html'; return; }
  const data = JSON.parse(raw);
  localStorage.setItem('quiz_subject', JSON.stringify(data.subject));
  window.location.href = 'quiz.html';
}

/* ══════════════════════════════════════════════
   ABOUT PAGE
══════════════════════════════════════════════ */
function initAboutPage() {
  createStars(document.getElementById('stars'));
}

/* ══════════════════════════════════════════════
   PAGE DETECTION & INIT
══════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollReveal();
  const path = window.location.pathname;
  if      (path.includes('quiz.html') || path.includes('test.html'))   initTestPage();
  else if (path.includes('result.html')) initResultPage();
  else if (path.includes('about.html'))  initAboutPage();
  else                                   initHomePage();
});
