let form = document.querySelector('.regist');
  console.log(form);
form.addEventListener('submit',function(event){
  event.preventDefault();
  let name = document.querySelector('.form-control');
  console.log(name.value);
})
