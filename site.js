var randNum = Math.floor( Math.random() * 100 ) + 1;


var guess = 1;

document.getElementById("my_button").onclick = function(){
    let data = document.getElementById('my_input').value;
if(data == randNum){
   
    alert("Good Job! You got your guess right! it took you " + guess + " trys ");
     var img = document.createElement("img")
    var gify = document.querySelector("#gify")
    img.src = "./giphy.gif";
    gify.appendChild(img)

}else if( data > randNum){
    guess++;

    alert("Too high, it's lower than that buddy!");

}else if( data < randNum){
    guess++;
    alert("Too low, it's higher than that buddy!");
}


}







