const { saluta2 } = require('./saluta2');

describe('saluta2', () => {

    // Prima di ogni test, mockiamo console.log per evitare output durante i test
    beforeEach(() => {
        jest.spyOn(console, 'log').mockImplementation(() => {});
    });

    // Dopo ogni test, ripristiniamo console.log al suo comportamento originale,
    // in modo che non influenzi altri test. Di fatto torniamo all'implementazione
    // originale di console.log.
    afterEach(() => {
        console.log.mockRestore();
    });

    // Test per verificare che la funzione saluta2 saluti correttamente ogni persona
    test('should greet each person in the array', () => {
        const persone = ["Alice", "Bob", "Charlie"];
        saluta2(persone);

        expect(console.log).toHaveBeenCalledTimes(3); // Mi aspetto 3 chiamate a console.log

        // Verifico che ogni chiamata a console.log sia corretta, cioè che
        // l'output sia quello atteso
        // Si noti che il primo argomento (il numero) indica l'ordine della chiamata

        expect(console.log).toHaveBeenNthCalledWith(1, "Ciao, Alice!");
        expect(console.log).toHaveBeenNthCalledWith(2, "Ciao, Bob!");
        expect(console.log).toHaveBeenNthCalledWith(3, "Ciao, Charlie!");
    });


    // Secondo test: verifico casi errati
    test('should handle non-array input gracefully', () => {
        expect(()=>saluta2(344)).toThrow(TypeError);
        expect(()=>saluta2(["Gianni",45,"Lucia"])).toThrow("Elemento non è una stringa");   
    });
});