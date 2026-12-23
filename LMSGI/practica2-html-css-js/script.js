// Quan fem clic al botó, canviem el mode de la pàgina
$("#boto-mode").click(function() {
    $("body").toggleClass("oscuro");

    // Canviem el text del botó segons el mode
    if ($("body").hasClass("oscuro")) {
        $("#boto-mode").text("Mode clar");
    } else {
        $("#boto-mode").text("Mode fosc");
    }
});
