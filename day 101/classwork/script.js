// 1) შექმენით ობიექტი სადაც შეინახავთ თქვენს სახელს, გვარს, ასაკს და კონსოლში გამოიტანეთ

const myObj = {
    Myname: "Zuka",
    lastname: "Qoridze",
    age: 16,  
}

console.log(myObj)


// 2) შექმენით მანქანის ობიექტი. სადაც იქნება ბრენდი, მოგწონთ თუ არა (true/false) და გამოშვების წელი. შემდეგ გაანახლეთ გამოშვების წელი და დაამატეთ მოდელი. წაშალეთ მოგწონთ თუ არა.


const myObj2 = {
    bmw: true,
    mersedes: true,
    toyota: true,
    opel: false,

    bmwYear: 1936,
    mersedesYear: 1926,
    toyotaYear: 1918,
    opelYear: 1899,
}

myObj2.bmwYear = "m5 e60 v10 twin turbo"
myObj2.mersedesYear = "cls amg"
myObj2.toyotaYear = "rav4"
myObj2.opelYear = "car"

delete myObj2[opel]
delete myObj2[opelYear]

console.log(myObj2)


