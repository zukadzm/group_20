// შექმენით ობიექტი სადაც შეინახავთ თქვენი საყვარელი წიგნის / ფილმის სახელს, ავტორს, როგორ შეაფასებდით და გამოშვების წელს. შედეგი კონსოლში გამოიტანეთ.

const Myfav = {
    book: "The Hunger Games",
    film: "green street hooligans",

    bookAuthor: "Suzanne Collins",
    rateBook: 8,
    rateFilm: 10,

    bookYear: 2008,
    filmYear: 2005,
}
console.log(Myfav)

// მომხმარებელს შემოატანინეთ მეილი და პაროლი. შემდეგ კი ობიექტი შექმენით სადაც შეინახავთ მოცემულ მნიშვნელობებს.

const userMail = prompt("Enter your mail: ")
const userPassword = prompt("Enter your password: ")

const myObj = {

}

myObj.mail = userMail;
myObj.password = userPassword;

console.log(myObj)


// შექმენით ობიექტი საიდანაც ამოშლით რომელიმე ორ მნიშვბელობას და ერთს გაანახლებთ.

const obj = {
    num1: 10,
    num2: 20
}

delete myObj[num1]
myObj.num2 = 30

console.log(obj)

// შექმენით ობიექტი სადაც შეინახავთ თქვენს შესახებ ინფორმაციას. შემდეგ მომხმარებელს შემოატანინე რომელიმე ნებისმიერი ტექსტი და ობიექტში ჩაამატეთ.

const userText = prompt("Enter your text: ")

const myInfo = {
    myName: "Zuka",
    Mylastname: "Qoridze",
    myAge: 16,

}

myInfo.textUser = userText

// შექმენით სია სადაც შეინახავთ მინიმუმ 5 ობიექტს და სცადეთ გამოიტანოთ თითოეული ობიექტში მყოფი სახელი  ცალცალკე for loop-ის გამოყენებით

const objs = [
    {num1: 10, user: "idk1"},
    {num2: 20, user: "idk2"},
    {num3: 30, user: "idk3"},
    {num4: 40, user: "idk4"},
    {num5: 50, user: "idk5"},
]

for(let i = 0; i < objs.length; i++) {
    console.log(objs[i].num1)
}