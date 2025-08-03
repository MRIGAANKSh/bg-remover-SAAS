// import multer from 'multer';
// import path from 'path';

// // Disk storage configuration for handling image uploads
// const storage = multer.diskStorage({
//   destination: function (req, file, callback) {
//     callback(null, 'uploads/'); // Save to 'uploads' folder (make sure it exists)
//   },
//   filename: function (req, file, callback) {
//     // Fix typo: 'Data' ➝ 'Date'
//     const uniqueSuffix = `${Date.now()}_${file.originalname}`;
//     callback(null, uniqueSuffix);
//   },
// });

// const upload = multer({ storage });

// export default upload;


// multerConfig.js
import multer from 'multer';

const storage = multer.memoryStorage(); // No disk storage

const upload = multer({ storage });

export default upload;
