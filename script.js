(function() {

    var displayCalcul = document.querySelector('.demo-calcul'),
        displayScore = document.querySelector('.score'),
        inputs = document.querySelectorAll('input'),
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

    console.log(arrayResponses);
    

    var numberChoiceAl = [
        Math.floor(Math.random() * 4),
        Math.floor(Math.random() * 4),
        Math.floor(Math.random() * 4),
        Math.floor(Math.random() * 4)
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

        while (true) {

            for (var i = 0; i < numberChoiceAl.length; i++) {

                for (var j = 0; j < numberChoiceAl.length; j++) {

                    for (var k = j + 1; k < numberChoiceAl.length; k++) {
                        
                        if (numberChoiceAl[j] === numberChoiceAl[k]) {
                            numberChoiceAl[k] = Math.floor(Math.random() * 4);
                        }
                    }

                btns[i].innerHTML = arrayResponses[numberChoiceAl[i]];
                inputs[i].value = arrayResponses[numberChoiceAl[i]];
                }
            }
            break;
        }
        
    }


    // --------------------------------------------------------------------------

    function gererLesStylesDesBoutons(input) {

        input.addEventListener('click', function() {

            if (inputs[0].checked) {

                inputs[1].parentElement.classList.add('grand-btn');
                inputs[1].parentElement.classList.remove('incorrect');
                inputs[1].parentElement.classList.remove('correct');
                inputs[2].parentElement.classList.add('grand-btn');
                inputs[2].parentElement.classList.remove('incorrect');
                inputs[2].parentElement.classList.remove('correct');
                inputs[3].parentElement.classList.add('grand-btn');
                inputs[3].parentElement.classList.remove('incorrect');
                inputs[3].parentElement.classList.remove('correct');    
            }
            else if (inputs[1].checked) {

                inputs[0].parentElement.classList.add('grand-btn');
                inputs[0].parentElement.classList.remove('incorrect');
                inputs[0].parentElement.classList.remove('correct');
                inputs[2].parentElement.classList.add('grand-btn');
                inputs[2].parentElement.classList.remove('incorrect');
                inputs[2].parentElement.classList.remove('correct');
                inputs[3].parentElement.classList.add('grand-btn');
                inputs[3].parentElement.classList.remove('incorrect');
                inputs[3].parentElement.classList.remove('correct');
                
            }
            else if (inputs[2].checked) {

                inputs[0].parentElement.classList.add('grand-btn');
                inputs[0].parentElement.classList.remove('incorrect');
                inputs[0].parentElement.classList.remove('correct');
                inputs[1].parentElement.classList.add('grand-btn');
                inputs[1].parentElement.classList.remove('incorrect');
                inputs[1].parentElement.classList.remove('correct');
                inputs[3].parentElement.classList.add('grand-btn');
                inputs[3].parentElement.classList.remove('incorrect');
                inputs[3].parentElement.classList.remove('correct');
            }
            else if (inputs[3].checked) {

                inputs[0].parentElement.classList.add('grand-btn');
                inputs[0].parentElement.classList.remove('incorrect');
                inputs[0].parentElement.classList.remove('correct');
                inputs[1].parentElement.classList.add('grand-btn');
                inputs[1].parentElement.classList.remove('incorrect');
                inputs[1].parentElement.classList.remove('correct');
                inputs[2].parentElement.classList.add('grand-btn');
                inputs[2].parentElement.classList.remove('incorrect');
                inputs[2].parentElement.classList.remove('correct');   
            }
            

        }, false);   

    }


    function verificationBonneReponse(tableau) {

        tableau.forEach(function(item) {

            item.addEventListener('click', function() {

                if (this.checked) {

                    if (Number(this.value) === trueResponse) {
                        score++;

                        this.parentElement.classList.add('correct');
                        displayScore.innerHTML = 'Score:' + score;

                        number1 = Math.floor(Math.random() * (10 + 1));
                        number2 = Math.floor(Math.random() * (10 + 1));
                        trueResponse = (number1 + number2);

                        displayCalcul.innerHTML = number1 + ' + ' + number2;

                        arrayResponses = [
                            trueResponse,
                            Math.floor(Math.random() * (10 + 1)) + Math.floor(Math.random() * (10 + 1)),
                            Math.floor(Math.random() * (10 + 1)) + Math.floor(Math.random() * (10 + 1)),
                            Math.floor(Math.random() * (10 + 1)) + Math.floor(Math.random() * (10 + 1))
                        ];

                        for (var i = 0; i < arrayResponses.length; i++) {

                            btns[i].innerHTML = arrayResponses[numberChoiceAl[i]];
                            inputs[i].value = arrayResponses[numberChoiceAl[i]];
                        }
                    }
                    else {
                        this.parentElement.classList.add('incorrect');
                    }
                }
            }, false);
        });
    }


function lancerApp() {
    verificationDoublons(arrayResponses);

    inputs.forEach(function(item) {
        gererLesStylesDesBoutons(item);
    });

    verificationBonneReponse(inputs);

}

lancerApp();




}) ();