const ExpressError = require("./ExpressError.js");
const { listingSchema } = require("../schema.js");

const validateListing = (req, res, next) => {
    const { error, value } = listingSchema.validate(req.body, { 
        abortEarly: false,
        stripUnknown: true,
        convert: true
    });
    
    if (error) {
        const msg = error.details.map(el => el.message).join(", ");
        throw new ExpressError(400, msg);
    }
    
    // Replace req.body with validated value
    req.body = value;
    next();
};

module.exports = validateListing;