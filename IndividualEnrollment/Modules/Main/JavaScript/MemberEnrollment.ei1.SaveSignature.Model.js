define('MemberEnrollment.ei1.SaveSignature.Model',
    [
        'SCModel',
        'Utils'
    ],
    function
    (
        SCModelModule,
        Utils
    ) {
        'use strict';
     
        var SCModel = SCModelModule.SCModel;
     
        function SaveSignatureModel() {
            SCModel.call(this);
     
            this.urlRoot = function urlRoot () {
                return Utils.getAbsoluteUrl(
                    getExtensionAssetsPath(
                        "Modules/Main/SuiteScript2/MemberEnrollment.ei1.SaveSignature.Service.ss"
                    ), true
                )
            }
        }
     
        SaveSignatureModel.prototype = Object.create(SCModel.prototype);
        SaveSignatureModel.prototype.constructor = SaveSignatureModel;
     
        return SaveSignatureModel
    })
