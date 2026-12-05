import MonacoEditor from '../../monaco/MonacoEditor.js';
import rakaAsJson from "./data.json" with {type: "json"};

const rakaEditor = new MonacoEditor({
    elementId: 'rakaEditorId',
    language: 'json',
    value: JSON.stringify(rakaAsJson, null, 4)
});

export default rakaEditor;