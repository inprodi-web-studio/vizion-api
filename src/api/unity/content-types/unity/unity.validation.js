const { yup, validateYupSchema } = require("../../../../helpers/validators");

const createSchema = yup.object().shape({
    name         : yup.string().required(),
    satCode      : yup.string().required(),
    abbreviation : yup.string().required(),
}).strict();

module.exports = {
    validateCreate : validateYupSchema( createSchema ),
};
