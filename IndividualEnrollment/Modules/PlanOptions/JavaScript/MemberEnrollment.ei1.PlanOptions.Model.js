define('MemberEnrollment.ei1.PlanOptions.Model', [
    'SCModel',
    'Utils'
], function (
    SCModelModule,
    Utils
) {
    var SCModel = SCModelModule.SCModel;

    function PlanOptionsModel(){
        SCModel.call(this);

        this.urlRoot = function urlRoot () {
            return Utils.getAbsoluteUrl(getExtensionAssetsPath("Modules/PlanOptions/SuiteScript2/MemberEnrollment.ei1.PlanOptions.Service.ss"), true)
        }
    }

    PlanOptionsModel.prototype = Object.create(SCModel.prototype);
    PlanOptionsModel.prototype.constructor = PlanOptionsModel;

    return PlanOptionsModel
})
