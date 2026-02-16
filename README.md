# Evangadi-Form

-- USERS
CREATE TABLE users (
  userid INT(20) NOT NULL AUTO_INCREMENT,
  username VARCHAR(20) NOT NULL UNIQUE,
  firstname VARCHAR(20) NOT NULL,
  lastname VARCHAR(20) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  PRIMARY KEY (userid)
);

-- QUESTIONS
CREATE TABLE questions (
  id INT(20) NOT NULL AUTO_INCREMENT,
  userid INT(20) NOT NULL,
  questionid VARCHAR(100) NOT NULL UNIQUE,
  title VARCHAR(50) NOT NULL,
  description VARCHAR(200) NOT NULL,
  tag VARCHAR(20),
     PRIMARY KEY(id,questionid),
    FOREIGN KEY (userid) REFERENCES users(userid)
);

-- ANSWERS
CREATE TABLE answers (
  answerid INT(20) NOT NULL AUTO_INCREMENT,
  userid INT(20) NOT NULL,
  questionid VARCHAR(200) NOT NULL,
  answer VARCHAR(200) NOT NULL,
    PRIMARY KEY(answerid),
    FOREIGN KEY (userid) REFERENCES users(userid),
    FOREIGN KEY (questionid) REFERENCES questions(questionid)
);
