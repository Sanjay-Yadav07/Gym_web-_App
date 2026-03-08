const form = document.querySelector('#frm');
console.log(form);
form.addEventListener('submit', function (e) {
  e.preventDefault();
  const height = parseInt(document.querySelector('#height').value);
  const weight = parseInt(document.querySelector('#weight').value);
  const results = document.querySelector('#results');


  if(height=== '' || height<0 || isNaN(height))
    {
      results.innerHTML = `Please Enter a valid height... ${height}`;
    }
  else if(weight===''|| weight<0|| isNaN(weight))
    {
      results.innerHTML = `Please Enter a valid weight... ${weight}`;
     }
  else{
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);
    if(bmi>0 && bmi<=14){
      results.style.color ="red";
     results.innerHTML = `<span>${bmi} kg/m2 ("Highly Low weight")   </span>`;
    }
    if(bmi>14 && bmi<=18){
      results.style.color ="red";
     results.innerHTML = `<span>${bmi} kg/m2 ("Under Weight")   </span>`;
    }
    else if(bmi>18 && bmi<=25){
      results.style.color ="green";
      results.innerHTML = `<span>${bmi}  kg/m2 ("Normal Rang")  </span>`;
     }

     else if(bmi>25 && bmi<=35){
      results.style.color ="red";
      results.innerHTML = `<span>${bmi}  kg/m2 ("Over Weight")  </span>`;
     }
     else{
      results.style.color ="red";
      results.innerHTML = `<span>${bmi} kg/m2 (" High Over Weight") </span>`;
     }

  }
  
});