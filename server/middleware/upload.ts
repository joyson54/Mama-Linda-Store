import multer from "multer";
import Multer from "multer";

const storage = multer.memoryStorage();

const maxFileSize = 10485760; // 10MB

export const upload = multer({
    storage,
    limits: {fileSize: maxFileSize}
})