const { RtcTokenBuilder, RtcRole } = require("agora-access-token");

exports.generateToken = (req, res) => {

const appID = process.env.AGORA_APP_ID;
const appCertificate = process.env.AGORA_APP_CERTIFICATE;

const channelName = req.body.channel;

const uid = 0;

const role = RtcRole.PUBLISHER;

const expireTime = 3600;

const token = RtcTokenBuilder.buildTokenWithUid(
appID,
appCertificate,
channelName,
uid,
role,
expireTime
);

res.json({ token });

};