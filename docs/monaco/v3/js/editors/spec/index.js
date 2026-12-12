import MonacoEditor from '../../monaco/MonacoEditor.js';
import specAsJson from "https://keshavsoft.github.io/declarative-spec/json/v8/spec.json" with {type: "json"};

const rakaEditor = new MonacoEditor({
    elementId: 'specEditorId',
    language: 'json',
    value: JSON.stringify(specAsJson?.buildOption, null, 4)
});

export default rakaEditor;