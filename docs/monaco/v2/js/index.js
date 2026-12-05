import addListeners from './addListeners/index.js';
import rakaEditor from './editors/raka/index.js';
import specEditor from './editors/spec/index.js';
import pokaEditor from './editors/poka/index.js';

const start = async () => {
    try {
        addListeners({ rakaEditor, specEditor, pokaEditor });

        await Promise.all([
            rakaEditor.initialize(),
            specEditor.initialize(),
            pokaEditor.initialize()
        ]);
    } catch (error) {
        console.error(error);
    };
};

start();
