import MonacoEditor from '../../monaco/MonacoEditor.js';
import initAsJson from "./init.json" with {type: "json"};

const rakaEditor = new MonacoEditor({
    elementId: 'pokaEditorId',
    language: 'json',
    value: JSON.stringify(initAsJson, null, 4)
});

export default rakaEditor;