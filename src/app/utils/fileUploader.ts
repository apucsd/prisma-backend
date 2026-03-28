import { upload } from '../middlewares/upload';
const uploadSingle = upload.single('image');

const uploadMultiple = upload.fields([
  { name: 'singleImage', maxCount: 1 },
  { name: 'multipleImage', maxCount: 10 },
]);

export const fileUploader = {
  upload,
  uploadSingle,
  uploadMultiple,
};
