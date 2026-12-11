var randomNumber = Math.floor(Math.random() * 100) + 1;

      var guesses = document.querySelector('.guesses');
      var lastResult = document.querySelector('.lastResult');
      var lowOrHi = document.querySelector('.lowOrHi');

      var guessSubmit = document.querySelector('.guessSubmit');
      var guessField = document.querySelector('.guessField')

      var guessCount = 1;
      var resetButton;

      function checkGuess() {
        var userGuess = Number(guessField.value);
        if (guessCount === 1) {
            guesses.textContent = "Предыдущие попытки: ";
        }
      guesses.textContent += userGuess + " ";

      if (userGuess === randomNumber) {
        lastResult.textContent = "URAyaderka";
        lastResult.style.backgroundColor = "green";
        lowOrHi.textContent = "";
        setGameOver();
      } else if (guessCount === 7) {
        lastResult.textContent = "!!!ВСЁ⚡⚡⚡"
        setGameOver();
      } else {
        lastResult.textContent = "Неправильно!";
        lastResult.style.backgroundColor = "#de3730";
        if (userGuess < randomNumber) {
          lowOrHi.textContent = "Последняя догадка была слишком низкой!";
        } else if (userGuess > randomNumber) {
          lowOrHi.textContent = "Последняя догадка была слишком высокой!";
        }
      }

      guessCount++;
      guessField.value = "";
      guessField.focus();
    }
    guessSubmit.addEventListener("click", checkGuess);

      var name = "Bingo";
      name;
      var hello = "says hello!";
      hello;
      var greeting = name + hello;
      greeting;

      function setGameOver() {
        guessField.disabled = true;
        guessSubmit.disabled = true;
        resetButton = document.createElement("button");
        resetButton.textContent = "Начни заново🍐";
        document.body.appendChild(resetButton);
        resetButton.addEventListener("click", resetGame);
      }

      function resetGame() {
        guessCount = 1;

        var resetParas = document.querySelectorAll(".resultParas p");
        for (var i = 0; i < resetParas.length; i++) {
          resetParas[i].textContent = "";
        }

        resetButton.parentNode.removeChild(resetButton);
      
        guessField.disabled = false;
        guessSubmit.disabled = false;
        guessField.value = "";
        guessField.focus();

        lastResult.style.backgroundColor = "white";

        randomNumber = Math.floor(Math.random() * 100) + 1;
      }
     