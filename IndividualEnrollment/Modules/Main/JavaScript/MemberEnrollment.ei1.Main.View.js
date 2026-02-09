define('MemberEnrollment.ei1.Main.View', [
    'PageType.Base.View',
    'AddMember_view.tpl',
    'MemberEnrollment.ei1.Main.Model',
    'MemberEnrollment.ei1.Dependents.List.View',
    'Utils'
], function (
    PageTypeBaseView,
    AddMember_view_tpl,
    MemberEnrollmentMainModel,
    MemeberEnrollmentListView,
    Utils
) {
    'use strict';

    return PageTypeBaseView.PageTypeBaseView.extend({

        template: AddMember_view_tpl,
        initialize:function initialize(){
            this.model = new MemberEnrollmentMainModel();
        },
        

        beforeShowContent: function beforeShowContent() {
            var self = this;

            this.options.container.getLayout().on('dependent:deleted', function() {
                self.model.fetch().then(function(){
                    self.render();  // ✅ Re-render the main view so the spouse button appears again
                });
            });

            this.childViews = {
                'MemberEnrollment.ei1.Dependents.List.View': function () {
                    return new MemeberEnrollmentListView({
                        userId: self.options.userProfile.then(function(user){
                            return user.internalid
                        }),
                        container: self.options.container
                    });
                }
            }

            return this.model.fetch();
        },
        getContext: function getContext(){
            return {
                hasSpouse: this.model.get('hasSpouse')
            }
        },

    });
});
