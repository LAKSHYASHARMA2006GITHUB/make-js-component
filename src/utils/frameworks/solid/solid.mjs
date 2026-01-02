import createComponent from "../../utils.mjs";

export default async function solidWizard(componentName, folder) {
  const template = "component.jsx.stub";
  // Added 'return' to ensure the promise chain continues
  return await createComponent(componentName, "Solid", template, folder);
}
