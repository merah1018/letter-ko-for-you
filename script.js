function openLetter() {

    document.getElementById("letterPopup").classList.add("show");

}


function closeLetter() {

    document.getElementById("letterPopup").classList.remove("show");

}


/* Close when clicking outside the letter */

document.getElementById("letterPopup").addEventListener("click", function(event) {

    if (event.target === this) {

        closeLetter();

    }

});