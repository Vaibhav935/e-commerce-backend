const imagekit = require("imagekit");

const storageInstance = new imagekit({
  publicKey: process.env.IK_PUBLIC_KEY,
  privateKey: process.env.IK_PRIVATE_KEY,
  urlEndpoint: process.env.IK_URL_ENDPOINT,
});

// const sendToIK = async (buffer, fileName) => {
//   let obj = {
//     buffer,
//     fileName,
//     folder: "e-commerce",
//   };

//   return await storageInstance(obj);
// };

const sendToIK = async (buffer, fileName) => {
  try {
    if (!buffer || !fileName) {
      throw new Error("Invalid file data");
    }

    let res = await storageInstance.upload({
      file: buffer,
      fileName,
      folder: "e-commerce",
    });

    return res;
  } catch (error) {
    console.log("Error in uploading to IK: ", error);
    throw error;
  }
};

const deleteFromIK = async (fileId) => {
  try {
    if (!fileId) {
      throw new Error("FileId is required");
    }

    const res = await storageInstance.deleteFile(fileId);

    return res;
  } catch (error) {
    console.log("Error deleting image form IK");
    throw error;
  }
};

module.exports = { sendToIK, deleteFromIK };
