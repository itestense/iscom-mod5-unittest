function saluta(persone) {
    persone.forEach(function(persona) {
        console.log("Ciao, " + persona + "!");
    });
}

module.exports = { saluta };