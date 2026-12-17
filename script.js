(function() {

    var displayCalcul = document.querySelector('.demo-calcul'),
        displayScore = document.querySelector('.score'),
        btns = document.querySelectorAll('.btn');

    var number1 = Math.floor(Math.random() * (10 + 1)),
        number2 = Math.floor(Math.random() * (10 + 1)),
        trueResponse = (number1 + number2),
        score = 0;

    var arrayResponses = [
        trueResponse,
        Math.floor(Math.random() * (10 + 1)) + Math.floor(Math.random() * (10 + 1)),
        Math.floor(Math.random() * (10 + 1)) + Math.floor(Math.random() * (10 + 1)),
        Math.floor(Math.random() * (10 + 1)) + Math.floor(Math.random() * (10 + 1))
    ];

    displayScore.innerHTML = 'Score:' + score;
    displayCalcul.innerHTML = number1 + ' + ' + number2;
    
    
    function verificationDoublons(tableau) {

        while (true) {

            for (var i = 0; i < tableau.length; i++) {
                
                for (var j = i + 1; j < tableau.length; j++) {

                    if (tableau[i] === tableau[j]) {
                        tableau[j] = Math.floor(Math.random() * (10 + 1)) + Math.floor(Math.random() * (10 + 1));
                        
                    }
                }
            }
            break;
        }  

        for (var i = 0; i < tableau.length; i++) {
            btns[i].innerHTML = tableau[i];
        }
        
    }
    verificationDoublons(arrayResponses);
    
// --------------------------------------------------------------------------
    var inputs = document.querySelectorAll('input');

    function verificationBonneReponse(btn) {

        var element = btn.parentElement;

        btn.addEventListener('click', function() {

            if (this.checked) {

                if (this.value == trueResponse) {
                    score++;

                    element.setAttribute('class', 'correct');
                    displayScore.innerHTML = 'Score:' + score;
                    number1 = Math.floor(Math.random() * (10 + 1));
                    number2 = Math.floor(Math.random() * (10 + 1));
                    displayCalcul.innerHTML = number1 + ' + ' + number2;
                    trueResponse = (number1 + number2);

                    arrayResponses = [
                        trueResponse,
                        Math.floor(Math.random() * (10 + 1)) + Math.floor(Math.random() * (10 + 1)),
                        Math.floor(Math.random() * (10 + 1)) + Math.floor(Math.random() * (10 + 1)),
                        Math.floor(Math.random() * (10 + 1)) + Math.floor(Math.random() * (10 + 1))];

                    for (var i = 0; i < arrayResponses.length; i++) {
                        btns[i].innerHTML = arrayResponses[i];
                        inputs[i].value = arrayResponses[i];
                    }
                }
                else {
                    element.setAttribute('class', 'incorrect');
                }
            } 
            else {
                element.setAttribute('class', 'grand-btn');
            }


        }, false);
        
    

    }

    for (var i = 0; i < arrayResponses.length; i++) {
        inputs[i].value = arrayResponses[i];

        verificationBonneReponse(inputs[i]);
    }



}) ();