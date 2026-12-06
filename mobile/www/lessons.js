const FIXES = {"i": "I", "im": "I'm", "ive": "I've", "teh": "the", "hte": "the", "adn": "and", "nad": "and", "taht": "that", "thsi": "this", "tihs": "this", "jsut": "just", "konw": "know", "knwo": "know", "wat": "what", "waht": "what", "wich": "which", "whcih": "which", "wehn": "when", "whould": "would", "woudl": "would", "coudl": "could", "shoudl": "should", "thier": "their", "recieve": "receive", "recieved": "received", "beleive": "believe", "belive": "believe", "freind": "friend", "freinds": "friends", "frend": "friend", "becuase": "because", "becasue": "because", "beacuse": "because", "becuz": "because", "becose": "because", "wierd": "weird", "untill": "until", "tommorow": "tomorrow", "tomorow": "tomorrow", "tommorrow": "tomorrow", "seperate": "separate", "seperately": "separately", "definately": "definitely", "definatly": "definitely", "defenitely": "definitely", "neccessary": "necessary", "necesary": "necessary", "neccesary": "necessary", "occured": "occurred", "occurence": "occurrence", "accomodate": "accommodate", "adress": "address", "alot": "a lot", "beautifull": "beautiful", "beatiful": "beautiful", "butiful": "beautiful", "diffrent": "different", "peice": "piece", "goverment": "government", "enviroment": "environment", "buisness": "business", "busness": "business", "calender": "calendar", "embarass": "embarrass", "existance": "existence", "foriegn": "foreign", "goign": "going", "gonig": "going", "happend": "happened", "independant": "independent", "knowlege": "knowledge", "libary": "library", "millenium": "millennium", "noticable": "noticeable", "occassion": "occasion", "ocasion": "occasion", "persue": "pursue", "posession": "possession", "publically": "publicly", "realy": "really", "recomend": "recommend", "refered": "referred", "relevent": "relevant", "resturant": "restaurant", "restaraunt": "restaurant", "rythm": "rhythm", "sieze": "seize", "succesful": "successful", "sucessful": "successful", "suprise": "surprise", "truely": "truly", "wensday": "Wednesday", "wendsday": "Wednesday", "wednsday": "Wednesday", "febuary": "February", "writting": "writing", "peopel": "people", "poeple": "people", "pepole": "people", "dont": "don't", "didnt": "didn't", "doesnt": "doesn't", "isnt": "isn't", "wasnt": "wasn't", "couldnt": "couldn't", "wouldnt": "wouldn't", "shouldnt": "shouldn't", "havent": "haven't", "hasnt": "hasn't", "arent": "aren't", "werent": "weren't", "minite": "minute", "minnit": "minute", "sed": "said", "siad": "said", "sayed": "said", "becomeing": "becoming", "comming": "coming", "begining": "beginning", "finaly": "finally", "basicly": "basically", "probaly": "probably", "probly": "probably", "acheive": "achieve", "arguement": "argument", "carefull": "careful", "hopefull": "hopeful", "useing": "using", "makeing": "making", "tounge": "tongue", "intresting": "interesting", "importent": "important", "skool": "school", "scool": "school", "wen": "when", "whith": "with", "wiht": "with"};
const STARTERS = {
 "because": [
  "I stayed inside because it was raining.",
  "Big Elephants Can Always Understand Small Elephants."
 ],
 "friend": [
  "My friend lives next door.",
  "A friend is there to the end: f r i, then end."
 ],
 "believe": [
  "I believe you.",
  "Never believe a lie: b e l i e v e has lie inside it."
 ],
 "receive": [
  "Did you receive my letter?",
  "i before e, except after c."
 ],
 "necessary": [
  "It is necessary to drink water.",
  "One collar and two sleeves: one c, two s."
 ],
 "separate": [
  "Keep the eggs separate.",
  "There is a rat in separate."
 ],
 "definitely": [
  "I will definitely come.",
  "It has the word finite in it."
 ],
 "beautiful": [
  "What a beautiful day.",
  "Big Elephants Are Ugly: b e a u."
 ],
 "different": [
  "We have different coats.",
  "Say it slowly: diff, er, ent."
 ],
 "people": [
  "Many people came to the party.",
  "People eat omelettes: p e o."
 ],
 "said": [
  "She said hello.",
  "Sally Ann Is Dancing."
 ],
 "there": [
  "Put the box over there.",
  "There has here inside it, both are places."
 ],
 "their": [
  "They forgot their bags.",
  "Their has heir inside it: something people own."
 ],
 "which": [
  "Which one do you want?",
  "w h i c h: which has an h after the w."
 ],
 "would": [
  "I would like some tea.",
  "Oh U Lucky Duck: o u l d."
 ],
 "could": [
  "Could you help me?",
  "Oh U Lucky Duck: o u l d."
 ],
 "should": [
  "You should rest.",
  "Oh U Lucky Duck: o u l d."
 ],
 "until": [
  "Wait until I get back.",
  "Until has only one l at the end."
 ],
 "tomorrow": [
  "See you tomorrow.",
  "One m, two r's: tom, or, row."
 ],
 "Wednesday": [
  "The bin goes out on Wednesday.",
  "Say it like it looks: Wed, nes, day."
 ],
 "February": [
  "My birthday is in February.",
  "Say it like it looks: Feb, ru, ary."
 ],
 "address": [
  "Write your address here.",
  "Add a dress: add, ress."
 ],
 "business": [
  "She runs a small business.",
  "Bus in ess: b u s i n e s s."
 ],
 "calendar": [
  "Check the calendar.",
  "Calendar ends in a r, like a year."
 ],
 "library": [
  "I borrowed a book from the library.",
  "Say both r's: li, bra, ry."
 ],
 "minute": [
  "Wait a minute.",
  "m i n u t e."
 ],
 "piece": [
  "Can I have a piece of pie?",
  "A piece of pie: piece starts with pie."
 ],
 "weird": [
  "That noise was weird.",
  "Weird is a weird word: it breaks i before e."
 ],
 "occasion": [
  "A wedding is a special occasion.",
  "Two c's, one s."
 ],
 "restaurant": [
  "We ate at a restaurant.",
  "Rest, au, rant."
 ],
 "surprise": [
  "The party was a surprise.",
  "Sur, prise: there is an r after the u."
 ],
 "really": [
  "I really like it.",
  "Real plus ly makes really, with two l's."
 ],
 "beginning": [
  "At the beginning of the film.",
  "Begin plus n plus ing."
 ],
 "probably": [
  "It will probably rain.",
  "Pro, bab, ly."
 ]
};
