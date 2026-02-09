define('MemberEnrollment.ei1.ReviewPlan.View', [
    'PageType.Base.View',
    'MemberEnrollment.ei1.ReviewPlan.Model',
    'ReviewPlan.tpl',
    'Utils',
    'MemberEnrollment.ei1.ItemDetails.View'
], function (
    PageTypeBaseView,
    ReviewPlanModel,
    ReviewPlan_tpl,
    Utils,
    MemberEnrollmentItemDetailsView
) {
    'use strict';

    return PageTypeBaseView.PageTypeBaseView.extend({
        template: ReviewPlan_tpl,

        initialize: function initialize() {
            this.model = new ReviewPlanModel();
        },


        beforeShowContent: function beforeShowContent() {
            var self = this;
            if (!this.options.routerArguments[0]) {
                return false;
            }
            
            this.childViews = {
                'MemberEnrollment.ei1.ItemDetails.View': function () {
                    return new MemberEnrollmentItemDetailsView({itemId:this.options.routerArguments[0]});
                }
            }
            
            return this.model.fetch().then(function (data) {
                self.customerData = data.customer;
                self.dependents = data.dependents;
            })

        },

        getEvents: function getEvents() {
            return {
                'click .cancel': 'cancelBtnFunction',
            }
        },

        cancelBtnFunction: function cancelBtnFunction(e) {
            e.preventDefault();

            if (window.history.length > 1) {
                window.history.back();
            } else {
                Backbone.history.navigate('member-enrollment', { trigger: true });
            }
        },


        getContext: function getContext() {
            let childIndex = 1;
            let isChild = '';
            let dependents = (this.dependents || []).map((dependent) => {
                isChild = dependent.relationship && dependent.relationship.toLowerCase() === 'child';
        
                // Format phone number
                let rawPhone = dependent.phone ? dependent.phone.replace('+1', '') : '';
                let formattedPhone = rawPhone.length === 10
                    ? '(' + rawPhone.slice(0, 3) + ') ' + rawPhone.slice(3, 6) + '-' + rawPhone.slice(6)
                    : dependent.phone;
        
                return {
                    ...dependent,
                    phone: formattedPhone,
                    isSpouse: dependent.relationship && dependent.relationship.toLowerCase() === 'spouse',
                    isChild: isChild,
                    childIndex: isChild ? childIndex++ : null
                };
            });
        
            return {
                customerData: this.customerData,
                dependents: dependents,
                hasChild: isChild
            };
        }
        
    })
});
