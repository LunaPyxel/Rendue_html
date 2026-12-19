

class Monstre {
    constructor(nom, degat, hp, speed, text) {
        this.nom = nom;
        this.degat = degat;
        this.hp = hp;
        this.speed = speed;
        this.text = text
    }
}

function sleep(time) {
  return new Promise((resolve) => setTimeout(resolve, time));
}


async function combat() {

    let Locust_hp = document.getElementById("Locust_hp")
    let BoiledOne_hp = document.getElementById("BoiledOne_hp")
    let startfight_button = document.getElementById("startfight_button")
    let Annonces = document.getElementById("Annonces")

    let BoiledOnesound = new Audio("Audios/Boiledonesound.mp3");

    let Monster1;
    let Monster2;
    let locust = new Monstre("Locust", 25, 150, 0.3, Locust_hp)
    let boiledOne = new Monstre("Boiled One", 45, 125, 0.2, BoiledOne_hp)

    let nombre = Math.random();
    BoiledOnesound.play();
    startfight_button.style.backgroundColor = "rgb(232, 74, 74)"
    startfight_button.innerHTML = "Fight in progress.."
    startfight_button.disabled = true
    Refreshimages.style.display = "none";
    if (nombre > 0.5) {
        Monster1 = locust
        Monster2 = boiledOne
    }
    else {
        Monster1 = boiledOne
        Monster2 = locust
    }

    Monster1.text.innerHTML = Monster1.hp;
    Monster2.text.innerHTML = Monster2.hp;
    Annonces.innerHTML = Monster1.nom + " start the fight"

    await sleep(5000)

    while (Monster1.hp > 0 && Monster2.hp > 0) {
        if (Monster2.hp <= 0) {
            break
        }
        Annonces.innerHTML = Monster1.nom + " is attacking!"
        await sleep(2500)
        nombre = Math.random();
        if (nombre > Monster2.speed) {
            Monster2.hp = Monster2.hp - Monster1.degat
            if (Monster2.hp <= 0 ){
                Monster2.text.innerHTML = "LOSER"
                Monster1.text.innerHTML = "WINNER"
            }
            else{
            Monster1.text.innerHTML = Monster1.hp;
            Monster2.text.innerHTML = Monster2.hp;
            Annonces.innerHTML = Monster1.nom + "'s attack was succeful!"
            await sleep(2500)
            }
        }
        else{
            Annonces.innerHTML = Monster2.nom + " Dodged!"
            await sleep(2500)
        }
        if (Monster1.hp <= 0) {
            break
        }
        Annonces.innerHTML = Monster2.nom + " is attacking!"
        await sleep(2500)
        nombre = Math.random();
        if (nombre > Monster1.speed) {
            Monster1.hp = Monster1.hp - Monster2.degat
            if (Monster1.hp <= 0 ){
                Monster1.text.innerHTML = "LOSER"
                Monster2.text.innerHTML = "WINNER"
            }
            else{
                Monster1.text.innerHTML = Monster1.hp;
                Monster2.text.innerHTML = Monster2.hp;
                Annonces.innerHTML = Monster2.nom + "'s attack was succeful!"
                await sleep(2500) 
                }    
            }   
            else{
                Annonces.innerHTML = Monster1.nom + " Dodged!"
                await sleep(2500)
            }
        }
    if (Monster1.hp <= 0) {
        Annonces.innerHTML = Monster2.nom + " Won!"
    }
    else{
        Annonces.innerHTML = Monster1.nom + " Won!"
    }
    startfight_button.innerHTML = "Start fight"
    startfight_button.style.backgroundColor = "rgb(52, 187, 37)"
    startfight_button.disabled = false
    Refreshimages.style.display = "block";
}

function tabs(){
    let stats_zone = document.getElementById("stats_zone")
    let fight_zone = document.getElementById("Combat_zone")
    let stat_buttons = document.getElementById("stat_buttons")
    let fightzone_button = document.getElementById("fightzone_buttons")

    fight_zone.style.display = "none";
    stats_zone.style.display = "block";
    stat_buttons.style.backgroundColor = "rgb(59, 58, 58)"
    fightzone_button.style.backgroundColor = "rgb(52, 187, 37)"
    stat_buttons.disabled = true
    Refreshimages.style.display = "block";

}

function fightzone_tabs(){
    let fight_zone = document.getElementById("Combat_zone")
    let stat_buttons = document.getElementById("stat_buttons")
    let fightzone_button = document.getElementById("fightzone_buttons")

    fight_zone.style.display = "block";
    stats_zone.style.display = "none";
    fightzone_button.style.backgroundColor = "rgb(59, 58, 58)"
    stat_buttons.style.backgroundColor = "rgb(52, 187, 37)"
    stat_buttons.disabled = false

}

function images_randoms(){
    let Image1 = document.getElementById("Image1")
    let Image2 = document.getElementById("Image2")
    let nombre = Math.random();
    if (nombre <= 0.25){
        Image1.src = "Images/TheLocustImage.webp"
        Image2.src = "Images/Boiledonebutton.webp"
    }
    if (nombre >= 0.25 && nombre <= 0.5){
        Image1.src = "Images/ScaryLocust.webp"
        Image2.src = "Images/BoiledOneImage_01.webp"
    }
    if (nombre >= 0.5 && nombre <= 0.75){
        Image1.src = "Images/The_Locust.webp"
        Image2.src = "Images/BoiledoneBackground.webp"
    }
    if (nombre >= 0.76 && nombre <= 1){
        Image1.src = "Images/The_Locust.webp"
        Image2.src = "Images/Boiled_One.webp"
    }
}