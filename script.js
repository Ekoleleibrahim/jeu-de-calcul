(function() {

    var displayCalcul = document.querySelector('.demo-calcul'),
        displayScore = document.querySelector('.score'),
        inputs = document.querySelectorAll('input'),
        btns = document.querySelectorAll('.btn');

    var number1 = Math.floor(Math.random() * (10 + 1)),
        number2 = Math.floor(Math.random() * (10 + 1)),
        trueResponse = (number1 + number2),
        score = 0;

    displayScore.innerHTML = 'Score:' + score + '/5';
    displayCalcul.innerHTML = number1 + ' + ' + number2;
    
    
    function verificationDoublons() {

        var arrayResponses = [
            trueResponse,
            Math.floor(Math.random() * (10 + 1)) + Math.floor(Math.random() * (10 + 1)),
            Math.floor(Math.random() * (10 + 1)) + Math.floor(Math.random() * (10 + 1)),
            Math.floor(Math.random() * (10 + 1)) + Math.floor(Math.random() * (10 + 1))
        ];

        console.log(arrayResponses);
        

        while (true) {

            for (var i = 0; i < arrayResponses.length; i++) {
                
                for (var j = i + 1; j < arrayResponses.length; j++) {

                    if (arrayResponses[i] === arrayResponses[j]) {
                        arrayResponses[j] = (
                            Math.floor(Math.random() * (10 + 1)) + 
                            Math.floor(Math.random() * (10 + 1))
                        );   
                    }
                }
                btns[i].innerHTML = arrayResponses[i];
                inputs[i].value = arrayResponses[i];
            }
            break;
        } 

        console.log(arrayResponses);
        
        
        
    }


    // --------------------------------------------------------------------------

    function gererLesStylesDesBoutons(input) {

        var classeExistante = input.parentElement.getAttribute('class').split(' ');
        
        
        
        input.addEventListener('click', function(e) {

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
                        displayScore.innerHTML = 'Score:' + score + '/5';

                        number1 = Math.floor(Math.random() * (10 + 1));
                        number2 = Math.floor(Math.random() * (10 + 1));
                        trueResponse = (number1 + number2);

                        displayCalcul.innerHTML = number1 + ' + ' + number2;

                        verificationDoublons();

                        if (score === 5) {
                            affichageMessageFelicitation();
                        }
                        

                    }
                    else {
                        score--;
                        console.log(score);
                        
                        this.parentElement.classList.add('incorrect');

                        if (score === -3) {
                            score = 0;
                            affichageMessageGameOver();
                        }
                        
                    }
                }
            }, false);
        });
    }

    function affichageMessageFelicitation() {
        var containerMessage = document.querySelector('.containerMessageScore'),
            btnRecommencer = document.getElementById('replay'),
            afficherScore = document.querySelector('.afficherScore');

        containerMessage.classList.add('containerMessageScoreVisible');
        afficherScore.innerHTML = 'Votre score est de ' + score + '/5';

        btnRecommencer.addEventListener('click', function() {
            containerMessage.classList.remove('containerMessageScoreVisible');
            this.href = 'index.html';
        });


    }

    function affichageMessageGameOver() {
        var containerMessage = document.querySelector('.containerMessageScore'),
            btnRecommencer = document.getElementById('replay'),
            afficherScore = document.querySelector('.afficherScore');

        containerMessage.classList.add('containerMessageScoreVisible');
        containerMessage.querySelector('h2').innerHTML = 'Vous avez perdu !';
        containerMessage.querySelector('h2').style.color = 'red';
        afficherScore.innerHTML = 'Votre score est de ' + score + '/5';

        btnRecommencer.addEventListener('click', function() {
            containerMessage.classList.remove('containerMessageScoreVisible');
            this.href = 'index.html';
        });


    }


    // function choisirReponsesAletoire() {
    //     var numbers = [
    //         Math.floor(Math.random() * 4),
    //         Math.floor(Math.random() * 4),
    //         Math.floor(Math.random() * 4),
    //         Math.floor(Math.random() * 4)
    //     ];

    //     console.log(numbers);

    //     while (true) {
    //         for (var i = 0; i < numbers.length; i++) {
                
    //             for (var j = i + 1; j < numbers.length; j++) {

    //                 if (numbers[i] === numbers[j]) {
    //                     numbers[i] = Math.floor(Math.random() * 4);
    //                 }
    //             }
    //         }
    //         break;
    //     }
       
        
        
        
    // }



    function lancerApp() {

        verificationDoublons();

        inputs.forEach(function(item) {
            gererLesStylesDesBoutons(item);
        });
        verificationBonneReponse(inputs);
    }

    lancerApp();
    


}) ();