// import express from 'express';
// import axios from 'axios';
// import fs from 'fs';
// import FormData from 'form-data';
// import userModel from '../models/userModel.js';

// const removeBgimage = async (req, res) => {
//   try {
//     const { clerkId } = req.body;
//     const user = await userModel.findOne({ clerkId });

//     if (!user) {
//       return res.json({ success: false, message: "user not found" });
//     }

//     if (user.creditBalance === 0) {
//       return res.json({ success: false, message: "no credit balance", creditBalance: user.creditBalance });
//     }

//     const imagePath = req.file.path;

//     const imageFile = fs.createReadStream(imagePath);
//     const formData = new FormData();
//     formData.append('image_file', imageFile);

//     const { data } = await axios.post('https://clipdrop-api.co/remove-background/v1', formData, {
//       headers: {
//         ...formData.getHeaders(),
//         'x-api-key': process.env.CLIPDROP_API,
//       },
//       responseType: 'arraybuffer',
//     });

//     const base64Image = Buffer.from(data, 'binary').toString('base64');
//     const resultImage = `data:${req.file.mimetype};base64,${base64Image}`;

//     await userModel.findByIdAndUpdate(user._id, { creditBalance: user.creditBalance - 1 });

//     res.json({
//       success: true,
//       resultImage,
//       creditBalance: user.creditBalance - 1,
//       message: "Background Removed",
//     });
//   } catch (error) {
//     console.error("Remove BG Error:", error.message);
//     res.status(500).json({ success: false, message: 'Background removal failed.' });
//   }
// };

// export { removeBgimage };



import express from 'express';
import axios from 'axios';
import FormData from 'form-data';
import userModel from '../models/userModel.js';

const removeBgimage = async (req, res) => {
  try {
    const { clerkId } = req.body;
    const user = await userModel.findOne({ clerkId });

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (user.creditBalance === 0) {
      return res.status(403).json({ success: false, message: "No credit balance", creditBalance: user.creditBalance });
    }

    const fileBuffer = req.file.buffer;
    const fileMime = req.file.mimetype;

    const formData = new FormData();
    formData.append('image_file', fileBuffer, {
      filename: req.file.originalname,
      contentType: fileMime,
    });

    const { data } = await axios.post('https://clipdrop-api.co/remove-background/v1', formData, {
      headers: {
        ...formData.getHeaders(),
        'x-api-key': process.env.CLIPDROP_API,
      },
      responseType: 'arraybuffer',
    });

    const base64Image = Buffer.from(data, 'binary').toString('base64');
    const resultImage = `data:${fileMime};base64,${base64Image}`;

    // Deduct one credit
    await userModel.findByIdAndUpdate(user._id, {
      creditBalance: user.creditBalance - 1,
    });

    res.json({
      success: true,
      resultImage,
      creditBalance: user.creditBalance - 1,
      message: "Background Removed",
    });

  } catch (error) {
    console.error("Remove BG Error:", error.message);
    res.status(500).json({ success: false, message: 'Background removal failed.' });
  }
};

export { removeBgimage };
