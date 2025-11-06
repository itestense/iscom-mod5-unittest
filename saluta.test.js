const { saluta2 } = require('./saluta2');

describe('saluta2', () => {
    beforeEach(() => {
        jest.spyOn(console, 'log').mockImplementation(() => {});
    });

    afterEach(() => {
        console.log.mockRestore();
    });

    test('should greet each person in the array', () => {
        const persone = ["Alice", "Bob", "Charlie"];
        saluta2(persone);

        expect(console.log).toHaveBeenCalledTimes(3);
        expect(console.log).toHaveBeenNthCalledWith(1, "Ciao, Alice!");
        expect(console.log).toHaveBeenNthCalledWith(2, "Ciao, Bob!");
        expect(console.log).toHaveBeenNthCalledWith(3, "Ciao, Charlie!");
    });

    test('should handle non-array input gracefully', () => {
        expect(()=>saluta2(344)).toThrow(TypeError);
        expect(()=>saluta2(["Gianni",45,"Lucia"])).toThrow("Elemento non è una stringa");   
    });
});