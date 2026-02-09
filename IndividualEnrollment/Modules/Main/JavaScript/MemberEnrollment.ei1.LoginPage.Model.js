define('MemberEnrollment.ei1.LoginPage.Model',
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
     
        function MemberEnrollmentLoginPageModel() {
            SCModel.call(this);
     
            this.urlRoot = function urlRoot () {
                return Utils.getAbsoluteUrl(
                    getExtensionAssetsPath(
                        "Modules/Main/SuiteScript2/MemberEnrollment.ei1.LoginPage.Service.ss"
                    ), true
                )
            }
        }
     
        MemberEnrollmentLoginPageModel.prototype = Object.create(SCModel.prototype);
        MemberEnrollmentLoginPageModel.prototype.constructor = MemberEnrollmentLoginPageModel;
     
        return MemberEnrollmentLoginPageModel
    })
