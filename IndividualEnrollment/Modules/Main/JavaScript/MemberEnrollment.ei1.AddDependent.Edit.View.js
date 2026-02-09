define('MemberEnrollment.ei1.AddDependent.Edit.View', [
    'PageType.Base.View',
    'MemberEnrollment.ei1.AddDependent.Model',
    'MemberEnrollment.ei1.AddDependent.Form.View',
    'AddDependent_form_edit.tpl',
    'Utils',
    'jQuery'
], function (
    PageTypeBaseView,
    AddDependentModel,
    AddDependentFormView,
    AddDependent_form_edit_tpl,
    Utils,
    jQuery
) {
    'use strict';

    return PageTypeBaseView.PageTypeBaseView.extend({
        template: AddDependent_form_edit_tpl,

        initialize: function initialize(options) {
            this.model = new AddDependentModel();
        },

        beforeShowContent: function beforeShowContent() {
            // this.routeParam = this.options && this.options.routerArguments && this.options.routerArguments[0];
            var self = this;
            var isUserLoggedIn = false;
            var userDetails = {};
            var userProfile = this.options.userProfile;

            userProfile.getUserProfile().then(function(user){
                if(user.isloggedin){
                    isUserLoggedIn = true;
                    userDetails["firstName"] = user.firstname;
                    userDetails["lastName"] = user.lastname;
                    userDetails["email"] = user.email;
                    userDetails["internalId"] = user.internalid;
                }
            });

            if (this.options.routerArguments[0] != null && this.options.routerArguments[1] != null) {
                this.childViews = {
                    'MemberEnrollment.ei1.AddDependent.Form.View': function () {
                        return new AddDependentFormView({
                            myModel: self.model.fetch({
                                data: { internalid: this.options.routerArguments[1] }
                            }),
                            data: self.options.routerArguments[0],
                            dependentId: self.options.routerArguments[1],

                        });
                    }
                };
            } else if (this.options.routerArguments[0] != null && this.options.routerArguments[1] == null) {
                this.childViews = {
                    'MemberEnrollment.ei1.AddDependent.Form.View': function () {
                        return new AddDependentFormView({
                            model: self.model,
                            data: self.options.routerArguments[0],
                            userDetails: userDetails
                        });
                    }
                };
            }
            return jQuery.Deferred().resolve();
        }
    });
});


