import bindings from "./bindings.json" with { type: "json" };
import actions from "./actions.js";

const startFunc = (editors = {}, container = document.body) => {
    const bindEvents = window.ks?.domPrimitive?.bindings?.bindEvents || window.ks?.bindEvents;

    if (typeof bindEvents !== "function") {
        throw new Error("dom-primitive-bindings (bindEvents) is not available on window.ks.");
    }

    actions.setEditors?.(editors);

    return bindEvents(container, bindings, actions);
};

export default startFunc;
