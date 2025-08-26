const choices = document.querySelector('.choices')
const quizlabels = document.querySelectorAll('.quiz')
const loader = document.querySelector('.loader')
const questiontitle = document.querySelector('.questiontitle')
const currentQuestion = document.querySelector('.current-question')
const totalQuestion = document.querySelector('.total-question')
const quizContainer = document.querySelector('.quiz-container')
const choiceContainer = document.querySelectorAll('.choice-container')
const correctanswercount = document.querySelector('.correctanswercount')
const totalcorrect = document.querySelector('.totalcorrect')

const choice3 = document.querySelector('.choice3')
const choice4 = document.querySelector('.choice4')
const final = document.querySelector('.final')
const progressBar = document.querySelector('.progress-bar')
let correctcount = 0

loader.classList.add('show')
let quizquestion = [];
let currentquesstep = [];
let current = 0;
function fetchapi(){
    
}
    fetch('https://opentdb.com/api.php?amount=10')
    .then(function(response){
        
        return response.json();
    })
    .then(function(data){
    //  console.log(data)
      if(data.response_code == 0){
           // const response.
        const results = data.results
        const rt =   results.map((rest)=>  {
            let rq = {'question':rest.question}
            rq.correct_answer = rest.correct_answer 
            const random = Math.floor(Math.random() * 10)
          
            let old_incorrect =  rest.incorrect_answers
            old_incorrect.splice(random,0, rest.correct_answer);
         
            rq.options = old_incorrect
            return rq
        })
        quizquestion = [...rt]
        startGame();
        loader.classList.remove('show')
      }
      else{
         console.log(data);
      }
    })
    .catch(function(err) {
        console.log(err);
    })
    .finally(function(err) {
    
    });


    startGame = () =>{
        if (current >= quizquestion.length) {
            return false
        }
        progresba()
        totalQuestion.innerHTML = quizquestion.length
        const crtt = current + 1
        currentQuestion.innerHTML = crtt
        currentquesstep = quizquestion[current]

        questiontitle.innerHTML = currentquesstep.question
        const options = currentquesstep.options

        if(options.length==2){
            choice3.style.display = 'none'
             choice4.style.display = 'none'
        }
        else{
            choice3.style.display = 'block'
            choice4.style.display = 'block'
        }

        choiceContainer.forEach((fr,i)=>{
            const label = fr.querySelector('label')
            const input = fr.querySelector('input')
             // Remove old listener by replacing input
            input.replaceWith(input.cloneNode(true));
            const newInput = fr.querySelector('input');

            label.innerHTML = options[i]
            newInput.value = options[i]
            // Remove old listener if any

            newInput.addEventListener('click', ()=>{
                console.log(newInput.value)
                console.log(currentquesstep.correct_answer)
                choiceContainer.forEach(c => c.classList.remove('green', 'red'))
                if(newInput.value == currentquesstep.correct_answer){
                    fr.classList.add('green')
                    correctcount++
                    correctanswercount.innerHTML = correctcount
                    totalcorrect.innerHTML = correctcount

                } 
                if(newInput.value != currentquesstep.correct_answer){
                    fr.classList.add('red')
                } 
               setTimeout(() => {
                    current = crtt;
                    startGame();
                    choiceContainer.forEach(c => c.classList.remove('green', 'red'))  
                    if (current >= quizquestion.length) {
                         console.log(quizContainer)
                        final.style.height = 'inherit'
                        quizContainer.style.height = '0'
                    }
                }, 500);
            
            })

        })
      //  const options = currentquesstep.

        // choices.addEventListener('click', function(event){
            //     console.log(event.target.classList.add('green'))
            // })
        
    }

    const restart = document.querySelector('.restart')
    restart.addEventListener('click', function(){
        correctcount = 0;
        current = 0;
        correctanswercount.innerHTML = correctcount;
        totalcorrect.innerHTML = correctcount;
        startGame();
        final.style.height = '0'
        quizContainer.style.height = 'inherit'
    })

    function progresba(){
        const percentage = (100/quizquestion.length)*(current+1)
        progressBar.style.width = `${percentage}%`
    }