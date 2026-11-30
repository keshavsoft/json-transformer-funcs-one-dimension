import { individualTemplateKey } from "../../../src/index.js";

import columns from "./columns.json" with { type: "json" };
import template from "./template.json" with { type: "json" };

const spec = individualTemplateKey(columns, "templateKey");

console.log("spec : ", spec);