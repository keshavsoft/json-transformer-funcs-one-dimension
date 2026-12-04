import applyTemplate from "json-transformer-funcs-primitive";
import guardFunc from "./guard/index.js";
import registerGlobal from "./register/index.js";
import spec from "declarative-spec";

const startFunc = (inSource, inTemplate, showLog) => {
    const localSource = inSource;
    const localTemplate = inTemplate;

    guardFunc(localSource, localTemplate, showLog);

    return localSource.map(element => {
        return applyTemplate(element, localTemplate, showLog);
    });
};

const loopWithIndividualTemplate = (inSource, inTemplate) => {
    const localSource = inSource;
    const localTemplate = inTemplate;

    guardFunc(localSource, localTemplate);

    const newArray = localSource.map(element => {
        return applyTemplate(element, element[inTemplate])
    });

    return newArray;
};

const individualTemplateKey = (inSource, inTemplate) => {
    const localSource = inSource;
    const localTemplate = inTemplate;


    // guardFunc(localSource, localTemplate);

    const newArray = localSource.map(element => {
        const specNeeded = spec?.[element[inTemplate]];
        console.log("specNeeded : ", specNeeded);

        if (specNeeded) applyTemplate(element, specNeeded);
    });

    return newArray;
};

export { loopWithIndividualTemplate, individualTemplateKey };
export default startFunc;

registerGlobal(loopWithIndividualTemplate, startFunc);