define([
    'N/file'
], function (file) {
    'use strict';
    function post(request) {
        
        var requestBody = JSON.parse(request.body);
        // var filename = 'uploaded_image.png';
        var base64Data = requestBody.image;
        var userProfile = requestBody.userProfile;

        var userId = userProfile && userProfile.internalid ? userProfile.internalid : 'unknown';
        var firstName = userProfile && userProfile.firstname ? userProfile.firstname.replace(/\s+/g, '') : 'Anonymous';
        var timestamp = new Date().toISOString().replace(/[-:.TZ]/g, ''); 

        var filename = userId + "_" + firstName + "_" + timestamp + ".png";

        var imageFile = file.create({
            name: filename,
            fileType: file.Type.PNGIMAGE,
            contents: base64Data,
            encoding: file.Encoding.BASE_64,
            folder: 5587
        });
        var fileId = imageFile.save();
        return JSON.stringify({
            success: true,
            fileId: fileId,
            filename: filename
        });
    }
    return {
        post: post,
     };
});

