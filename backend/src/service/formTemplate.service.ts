import { 
    findTemplateById, 
    findProgramById ,
    findTemplateByFormTemplateId,
    createFormTemplate,
    getFormTemplate,
    saveFormTemplate
} from "../repositories/formTemplate.repository.js";

export const postFormTemplate = async (name : string, program_id : number) => {

    const program = await findProgramById(program_id);

    if (!program) {
        throw new Error("Program already exists")
    }

    const existingTemplate = await findTemplateById(program_id);

    if (existingTemplate) {
        throw new Error("Template already created")
    }

    return await createFormTemplate(name,program_id)
}

export const viewFormTemplate = async (program_id : number) => {

    const template = await findTemplateById(program_id);

    if (!template) {
        throw new Error("Template is not created for this program")
    }

    return await getFormTemplate(program_id);
}

export const updateFormTemplate = async (id : number, name : string) => {

    const template = await findTemplateByFormTemplateId(id);

    if (!template) {
        throw new Error("Template is not created for this program")
    }

    template.name = name;

    return await saveFormTemplate(template);

}