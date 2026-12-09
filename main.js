let inputElement = document.querySelector('input')

inputElement.addEventListener('invalid', function(ev){

inputElement.setCostomValidity('Vul hier iets in')
});