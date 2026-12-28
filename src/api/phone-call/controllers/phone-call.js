const twilio = require("twilio");

module.exports = {
    async makeCall(ctx) {
        const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN } = process.env;
        if (!TWILIO_ACCOUNT_SID?.trim() || !TWILIO_AUTH_TOKEN?.trim()) {
            ctx.status = 503;
            ctx.body = {
                statusCode: 503,
                message: "El servicio de llamadas no está configurado.",
            };
            return;
        }

        const client = new twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
        client.calls.create({
            url  : "http://demo.twilio.com/docs/voice.xml",
            to   : "523322625220",
            from : "523314328388"
        }).then(call => console.log(call.sid))
        .catch(error => console.error(error));
    },
};
