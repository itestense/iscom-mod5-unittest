/**
 * La funzione verifica se l'input è un array prima di procedere con i saluti,
 * altrimenti lancia un'eccezione. Dopodiché, per ogni persona nell'array, verifica se
 * l'elemento è una stringa prima di stampare il saluto, altrimenti lancia un'eccezione.
 * @param {array} persone 
 */
function saluta2(persone) {
    if (!Array.isArray(persone)) {
        throw new TypeError("Input non è un array");
    }

    persone.forEach(function(persona) {
        if (typeof persona !== 'string') {
            throw new TypeError("Elemento non è una stringa");
        }
        console.log("Ciao, " + persona + "!");
    });
}
module.exports = { saluta2 };