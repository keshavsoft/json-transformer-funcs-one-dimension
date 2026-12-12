import MonacoEditor from '../../monaco/MonacoEditor.js';
import specAsJson from "./spec.json" with {type: "json"};

const rakaEditor = new MonacoEditor({
    elementId: 'specEditorId',
    language: 'json',
    value: JSON.stringify(specAsJson, null, 4)
});

export default rakaEditor;