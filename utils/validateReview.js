const ExpressError = require("./ExpressError.js");
const { reviewSchema } = require("../schema.js");

const validateReview = (req, res, next) => {
    const { error, value } = reviewSchema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true,
        convert: true
    });

    if (error) {
        const msg = error.details.map(el => el.message).join(", ");
        throw new ExpressError(400, msg);
    }

    req.body = value;
    next();
};

module.exports = validateReview;
