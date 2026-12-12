let editors = {};

export const actions = {
  setEditors: (nextEditors = {}) => {
    editors = nextEditors;
  },
  commonTemplateButtonButtonClickFunc: (event, matchElement) => {
    const raka = JSON.parse(editors.rakaEditor.getValue());
    const spec = JSON.parse(editors.specEditor.getValue());

    const applyTemplate = window.ks.transformer.funcs.oneDimension.template;
    const poka = applyTemplate(raka, spec, true);

    editors.pokaEditor.setValue(JSON.stringify(poka, null, 4));
  }
};

export default actions;