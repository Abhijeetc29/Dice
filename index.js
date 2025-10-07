var random1 = Math.floor(Math.random() * 6 + 1);
var random2 = Math.floor(Math.random() * 6 + 1);


var randomimage1 = ("dice" + random1 + ".png");
var randomimage2 = ("dice" + random2 + ".png");

var changeimage1 = ("./images/" + randomimage1);
var changeimage2 = ("./images/" + randomimage2);




var firstimage = document.querySelectorAll("img")[0];
firstimage.setAttribute("src", changeimage1);

var secondimage = document.querySelectorAll("img")[1];
secondimage.setAttribute("src", changeimage2);

if (random1 > random2)
{
    document.querySelector("h1").innerHTML = "player 1 wins";
}
else if (random1 === random2)
{
    document.querySelector("h1").innerHTML = "none";

}
else{
       document.querySelector("h1").innerHTML = "player 2 wins";

}