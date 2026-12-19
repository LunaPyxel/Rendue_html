
a = 1
b = 2
c = "+"

function helloworld(a, b, c){
    if (c == "+") {
        return a + b
    }
    if (c == "-") {
        return a - b
    }
    if (c == "x") {
        return a * b
    }
    if (c == "/") {
        return a / b
    }
}

function bouclefor(){
    d = prompt("Yo bro")
    for (i = 0; i < 5; i++){
        console.log(d)
    }
    console.log("WIN WWWWWWWWWWWWWWWWWWWWWWW")
}

cafe = 140
eau = 1000

function machineacafe(cafe, eau){
    argent = 0
    client = 0
    while (cafe >= 8 && eau >= 50){
        cafe = cafe - 8
        eau = eau - 50
        argent = argent + 1.45
        client = client + 1
    }
    console.log(argent, client)
}

machineacafe(cafe, eau)

let titre = document.getElementById("titre")