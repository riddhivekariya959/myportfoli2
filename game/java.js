


/*let rightno = 30;
let userno = prompt("guess the number between 1 to 50");

    if (userno == rightno) {
        alert("yes, you guess the right number");
    }
    else {
        alert("sorry, you guess the wrong number try again!")
    }

console.log("game is over right number is" + rightno);*/



window.onload = function () {

    setTimeout(function () {

        let rightNumber = 30;
        let userno;

        while (userno != rightNumber) {

             userno= prompt("Guess the number between 1 to 50:");

            if (userno == rightNumber) {
                alert("🎉 Correct!");
            }
            else if (userno < rightNumber) {
                alert("📈 Too Low! Try Again");
            }
            else {
                alert("📉 Too High! Try Again");
            }
        }

    }, 100);

};