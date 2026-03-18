const { UNITY } = require('../../../constants/models');
const checkForDuplicates = require("../../../helpers/checkForDuplicates");
const findMany = require('../../../helpers/findMany');
const { validateCreate } = require("../content-types/unity/unity.validation");

const { createCoreController } = require('@strapi/strapi').factories;

const unityFields = {
    fields : ["uuid", "name", "satCode", "abbreviation"],
};

module.exports = createCoreController( UNITY, ({ strapi }) => ({
    async find(ctx) {
        const filters = {
            $search : [
                "name",
                "abbreviation",
            ],
        };

        const unities = await findMany( UNITY, unityFields, filters );

        return unities;
    },

    async create(ctx) {
        const { company } = ctx.state;
        const data = ctx.request.body;

        await validateCreate(data);

        await checkForDuplicates(UNITY, [
            {
                name : data.name,
            },
            {
                satCode : data.satCode,
            },
            {
                abbreviation : data.abbreviation,
            },
        ]);

        const newUnity = await strapi.entityService.create(UNITY, {
            data : {
                name : data.name,
                satCode : data.satCode,
                abbreviation : data.abbreviation,
                company : company.id,
            },
            ...unityFields,
        });

        return newUnity;
    },
}));
