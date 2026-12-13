/** Packages */
import * as Yup from 'yup';


export const profileImageValidator = () => {
    const validFileTypes = ['png', 'gif', 'jpeg', 'jpg', 'mp4'];
    const specialCharRegex = /[!@#$%^&*":{}<>]/;

    return Yup.mixed().test(
        'custom-image-validation',
        'Invalid profile image',
        function (value) {
            if (!value) return this.createError({ message: 'Profile picture is required' });

            const files = Array.isArray(value) ? value : [value];

            if (files.length > 1) {
                return this.createError({ message: 'Only one profile image can be uploaded' });
            }

            const file = files[0];
            const fileParts = file.name.split('.');
            const fileNameWithoutExt = fileParts.slice(0, -1).join('.');
            const fileExtension = fileParts[fileParts.length - 1]?.toLowerCase();

            if (!validFileTypes.includes(fileExtension)) {
                return this.createError({
                    message: 'Invalid file type. Allowed: PNG, JPG, JPEG, GIF, MP4',
                });
            }

            if (file.size > 3000000 || file.size < 2) {
                return this.createError({
                    message: 'File size should be between 2 bytes and 3000 KB',
                });
            }

            if (fileParts.length > 2) {
                return this.createError({
                    message:
                        'Invalid file name: Multiple extensions not allowed (e.g., WhatsApp.34.png)',
                });
            }

            if (specialCharRegex.test(fileNameWithoutExt)) {
                return this.createError({
                    message:
                        'Invalid file name: Special characters (!@#$%^&*":{}<>) are not allowed',
                });
            }

            if (file.name.length > 15) {
                return this.createError({
                    message:
                        'Length of profile picture file name should be lesser than or equal to 15 characters',
                });
            }

            return true;
        }
    );
};