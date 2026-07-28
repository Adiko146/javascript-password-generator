let firstOutput = document.getElementById("output-1")
let secondtOutput = document.getElementById("output-2")

const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T",
"U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s",
"t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#",
"$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];


function getPassword(){

    output1 = ""
    output2 = ""

    for(let i = 0; i < 16; i++) {

        let random1 = Math.floor(Math.random() * characters.length)
        let random2 = Math.floor(Math.random() * characters.length)

        output1 += characters[random1]
        output2 += characters[random2]
    }
    
    firstOutput.textContent = output1
    secondtOutput.textContent = output2
}
