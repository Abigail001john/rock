        function playGame(playerMove) {
            const randomNumber = Math.random();
            let computerMove = '';

            if (randomNumber < 1/3) {
                computerMove = 'Rock';
            } else if (randomNumber < 2/3) { 
                computerMove = 'Paper';
            } else {
                computerMove = 'Scissors';
            }

            let result = '';

            if (playerMove === computerMove) {
                result = 'Tie.';
            } else if (
                (playerMove === 'Rock' && computerMove === 'Scissors')
            ) {
                result = 'You Win.';
            } else if (
                (playerMove === 'Paper' && computerMove === 'Rock')
            ) {
                result = 'You Win.';
            } else if (
                (playerMove === 'Scissors' && computerMove === 'Paper')
            ) {
                result = 'You Win.';
            } else {
                result = 'You Lose.';
            }

            alert(`You picked ${playerMove}. Computer picked ${computerMove}. ${result}`);

            
            // alert(`You picked ${playerMove}. Computer picked ${computerMove}. ${result}`);
            console.log(`You picked ${playerMove}. Computer picked ${computerMove}. ${result}`);
        }