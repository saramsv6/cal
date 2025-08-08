'use strict';

//--------------------------------------------------------

const buttons = document.querySelectorAll('.button');
const calc = document.querySelector('.sum');
const result = document.querySelector('.num');
const equal = document.querySelector('.equal1');
let calstr = [];
let calcul = [];

const clear = function () {
    calc.textContent = ' ';
    result.textContent = ' ';
    equal.textContent = ' ';
    calstr = [];
    calcul = [];

}

// const evall = function (arr) {
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] === 'number')

//     }
// }

//--------------------------------------------------------
clear()


//--------------------------------------------------------

buttons.forEach(button => {
    button.addEventListener('click', function () {
        const value = button.textContent;

        let op;
        let num;

        if (value === `=`) {
            equal.textContent = value;
            result.textContent = eval(calcul.join('').replaceAll(`×`, `*`).replaceAll(`÷`, `/`));
            calstr = [];
            calcul = [];
        }
        else if (value === `C`) {
            clear();
        }
        else if (value === `CE`) {
            result.textContent = ' ';
            equal.textContent = ' ';
            calstr.pop();
            calcul.pop()
            calc.textContent = calstr.join('');

        }
        else {
            result.textContent = ' ';
            equal.textContent = ' ';
            calstr.push(value);
            calc.textContent = calstr.join('');
            calcul.push(value);


        }

    })
})
