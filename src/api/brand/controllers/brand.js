const { BRAND } = require('../../../constants/models');
const checkForDuplicates = require("../../../helpers/checkForDuplicates");
const findMany = require('../../../helpers/findMany');
const { validateCreate } = require("../content-types/brand/brand.validation");

const { createCoreController } = require('@strapi/strapi').factories;

const brandFields = {
    fields : ["uuid", "name"],
    populate : {
        image : {
            fields : ["url"],
        },
    }
};

module.exports = createCoreController(BRAND, ({ strapi }) => ({
    async find(ctx) {
        const filters = {
            $search : [
                "name",
            ],
        };

        const categories = await findMany( BRAND, brandFields, filters );

        return categories;
    },

    async create(ctx) {
        const { company } = ctx.state;
        const data = ctx.request.body;

        await validateCreate(data);

        await checkForDuplicates(BRAND, [
            {
                name : data.name,
            },
        ]);

        const newBrand = await strapi.entityService.create(BRAND, {
            data : {
                name : data.name,
                company : company.id,
            },
            ...brandFields,
        });

        return newBrand;
    },
}));
