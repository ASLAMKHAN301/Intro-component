// 'use strict'

// const input_1 = document.querySelector('.input-1');
// const input_2 = document.querySelector('.input-2');
// const input_3 = document.querySelector('.input-3');
// const input_4 = document.querySelector('.input-4');
// const button = document.querySelector('.button');
// const errorMessage_1 = document.querySelector('.error-message-1');
// const errorMessage_2 = document.querySelector('.error-message-2');
// const errorMessage_3 = document.querySelector('.error-message-3');
// const errorMessage_4 = document.querySelector('.error-message-4');
// const gmailPattern = /^[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)*@[gG][mM][aA][iI][lL]\.com$/;
// const form = document.querySelector("form");


// button.addEventListener('click', function(e){
//     e.preventDefault();
//     let valid = true;
   
//     if(input_1.value === ''){
//         errorMessage_1.classList.remove('hidden') 
//         input_1.classList.add('active')
//         valid = false;
//     } else {
//         errorMessage_1.classList.add('hidden') 
//         input_1.classList.remove('active')
//     }
//     if(input_2.value === ''){
//         errorMessage_2.classList.remove('hidden') 
//         input_2.classList.add('active')
//         valid = false;
//     } else {
//         errorMessage_2.classList.add('hidden') 
//         input_2.classList.remove('active')
//     }
//     if(!gmailPattern.test(input_3.value)){
//         errorMessage_3.classList.remove('hidden') 
//         input_3.classList.add('active')
//         valid = false;
//     } else {
//         errorMessage_3.classList.add('hidden') 
//         input_3.classList.remove('active')
//     }
//     if(input_4.value === ''){
//         errorMessage_4.classList.remove('hidden') 
//         input_4.classList.add('active')
//         valid = false;
//     } else {
//         errorMessage_4.classList.add('hidden') 
//         input_4.classList.remove('active')
//     }
//     if(valid === true){
//         alert(`
//             ${input_1.value}
//             ${input_2.value}
//             ${input_3.value}
//             ${input_4.value}`)
//             window.location.reload()
//     }
//     // reload();
// })

// // function reload(){
// //     input_1.value = '';
// //     input_1.setAttribute('dis', '');
// //     input_2.value = '';
// //     input_2.setAttribute('dis', '');
// //     input_3.value = '';
// //     input_3.setAttribute('dis', '');
// //     input_4.value = '';
// //     input_4.setAttribute('dis', '');
// // }

const inputs = [
  { field: '.input-1', error: '.error-message-1', validate: (val) => val !== '' },
  { field: '.input-2', error: '.error-message-2', validate: (val) => val !== '' },
  { field: '.input-3', error: '.error-message-3', validate: (val) => gmailPattern.test(val) },
  { field: '.input-4', error: '.error-message-4', validate: (val) => val !== '' }
];

const button = document.querySelector('.button');
const gmailPattern = /^[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)*@[gG][mM][aA][iI][lL]\.com$/;

button.addEventListener('click', function (e) {
  e.preventDefault();
  let valid = true;

  inputs.forEach((inputObj) => {
    
    const input = document.querySelector(inputObj.field);
    const errorMsg = document.querySelector(inputObj.error);

    if (!inputObj.validate(input.value)) {
      errorMsg.classList.remove('hidden');
      input.classList.add('active');
      valid = false;
    } else {
      errorMsg.classList.add('hidden');
      input.classList.remove('active');
    }
  });

  if (valid) {
    alert(`
      ${document.querySelector('.input-1').value}
      ${document.querySelector('.input-2').value}
      ${document.querySelector('.input-3').value}
      ${document.querySelector('.input-4').value}
    `);
    window.location.reload();
  }
});