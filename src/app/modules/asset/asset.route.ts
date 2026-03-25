import express from 'express';
import { AssetController } from './asset.controller';
import auth from '../../middlewares/auth';
import { upload } from '../../middlewares/upload';
const router = express.Router();

router.post('/upload', upload.single('file'), AssetController.uploadAsset);

router.post('/upload-multiple', upload.array('files'), AssetController.uploadMultipleAssets);

export const AssetRouters = router;
