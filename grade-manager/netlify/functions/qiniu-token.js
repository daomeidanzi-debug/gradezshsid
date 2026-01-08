const qiniu = require('qiniu');

exports.handler = async function(event, context) {
  const { filename } = JSON.parse(event.body);

  const accessKey = process.env.QINIU_AK;
  const secretKey = process.env.QINIU_SK;
  const bucket = "grade-manager";

  const mac = new qiniu.auth.digest.Mac(accessKey, secretKey);

  const options = {
    scope: bucket + ":" + filename,
    expires: 3600,
  };

  const putPolicy = new qiniu.rs.PutPolicy(options);
  const uploadToken = putPolicy.uploadToken(mac);

  return {
    statusCode: 200,
    body: JSON.stringify({ uploadToken }),
  };
};
