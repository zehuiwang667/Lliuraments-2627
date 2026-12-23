// Quan fem clic al botó, canviem el tema de la pàgina
$("#boto-mode").click(function() {
    $("body").toggleClass("oscuro");

    // Canviem el text del botó segons el tema
    if ($("body").hasClass("oscuro")) {
        $("#boto-mode").text("Mode clar");
    } else {
        $("#boto-mode").text("Mode fosc");
    }
});
