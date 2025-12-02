const password = document.getElementById('password').value.trim();
const submit = document.getElementById('submit');
const forms = document.getElementById('form');
const nError = document.getElementById('nError');
const eError = document.getElementById('eError');
const pError = document.getElementById('pError');
const nInput = document.getElementById('name');
const eInput = document.getElementById('email');
const pInput = document.getElementById('password');



forms.addEventListener('submit', (event) =>{
    event.preventDefault();

const Name = document.getElementById('name').value.trim();
const email = document.getElementById('email').value.trim();

    nError.textContent ="";
    eError.textContent ="";
    pError.textContent ="";
    

    let valid = true;

    if (Name === ""){
        nError.textContent ="Name is required";
        nError.classList.add('invalid');
        nInput.classList.add('bad')
        valid = false;
    } else{
        nError.textContent ="Name looks good";
        nError.classList.add('valid');
        nInput.classList.add('good')
        valid = true;
    }

    const ePattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!ePattern.test(email)){
        eError.textContent ="Please enter a valid email address";
        eError.classList.add('invalid');
        eInput.classList.add('bad')
        valid = false;
    } else {
        eError.textContent ="Email looks good";
        eError.classList.add('valid');
        eInput.classList.add('good')
        valid = true;
    }

    if (password > 8){
        pError.textContent ="Password must be at least 8 characters";
        pError.classList.add('invalid');
        pInput.classList.add('bad')
        valid = false;
    } else {
        pError.textContent ="Password looks good";
        pError.classList.add('valid');
        pInput.classList.add('good')
        valid = true;
    }

  const user = {
    Name,
    email,
    password
  };

  localStorage.setItem("user", JSON.stringify(user));

});