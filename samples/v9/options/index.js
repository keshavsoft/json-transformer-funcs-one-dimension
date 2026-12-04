import commonTemplate from "../../../src/index.js";

import columns from "./columns.json" with { type: "json" };

import spec from "./spec.json" with { type: "json" };

const generatedSpec = commonTemplate(columns, spec, true);

console.log("generatedSpec : ", generatedSpec);
// console.log("spec : ", spec);