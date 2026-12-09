// Event-Properties oefening

//stap 1 - naam geven en event selecteren
let knopButton = document.querySelector('.knop');

//stap 2 -  event koppelen
knopButton.addEventListener('click', function() {

//stap 3 - feedback (alert)
    console.log('hallo');
});


let showInfo = document.querySelector('.knop');

// Stap 2
showInfo.addEventListener('click', function() {

    // Stap 3
    document.querySelector('.info').classList.add('info-visible');
});