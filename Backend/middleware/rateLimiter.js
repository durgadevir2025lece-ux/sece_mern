const rateLimiter = require('express-rate-limit');

const limiter = rateLimiter({
    windowMs : 60 * 1000,
    limit : 1,
    message : {
        success : false,
        message : "Too Many Request, Please Try again Later"
    }
})

module.exports = limiter