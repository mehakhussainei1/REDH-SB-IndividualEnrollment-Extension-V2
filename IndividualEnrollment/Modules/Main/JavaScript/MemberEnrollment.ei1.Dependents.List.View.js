define('MemberEnrollment.ei1.Dependents.List.View',
    ['SCView', 'member_enrollment_dependents_list.tpl', 'MemberEnrollment.ei1.Dependents.List.Model','GlobalViews.Confirmation.View'],
    function (SCViewComponent, dependentsListTemplate, MemberEnrollmentDependentsListModel, GlobalViewsConfirmationView) {
        'use strict';
        var SCView = SCViewComponent.SCView;
        var self = null;

        function MemberEnrollmentDependentsList(options) {
            SCView.call(this);
            self = this;
            
            self.options = options || {};
            self.template = dependentsListTemplate;
            self.model = new MemberEnrollmentDependentsListModel();
            self.dependentsList = [];

            self.options.userId.then(function(internalid){
                var dependentsData = self.model.fetch({
                    data: {
                        userId: internalid
                    }
                }).then(function(dependentsList){
                    // console.log("dependentsList",dependentsList);
                    self.dependentsList = Array.isArray(dependentsList) ? dependentsList : (dependentsList.records);
                    // self.dependentsList = dependentsList;
                    self.sortDependentsList();
                    self.render();
                });
            });

            self.events = {
                'click [data-action="delete-dependent"]': 'removeMyRecord'
            }

            self.sortDependentsList = function () {
                // Separate spouse and children
                var spouse = self.dependentsList.filter(function (dependent) {
                    return dependent.relationShip && dependent.relationShip.toLowerCase() === 'spouse';
                });
            
                var children = self.dependentsList.filter(function (dependent) {
                    return dependent.relationShip && dependent.relationShip.toLowerCase() === 'child';
                });
            
                // Sort children by ascending internalid
                children.sort(function (a, b) {
                    return parseInt(a.internalid) - parseInt(b.internalid);
                });
    
                self.dependentsList = spouse.concat(children);
            };
    

            self.deleteDependentFromModal = function (options) {
                var self = options.context;
                var dependentId = options.id;
            
                self.model.fetch({
                    data: {
                        dependentId: dependentId,
                        deleteRecord: true
                    }
                }).then(function(response) {
                    if (response === true) {
                        self.dependentsList = self.dependentsList.filter(function (dependentObj) {
                            return dependentObj.internalid != dependentId;
                        });

                        self.sortDependentsList();
                        self.options.container.getLayout().trigger('dependent:deleted');
                        self.render();
                    } else {
                        console.error("Error deleting dependent: ", response);
                    }
                });
            };
            
            self.removeMyRecord = function (e) {
                e.preventDefault();
            
                var view = new GlobalViewsConfirmationView({
                    title: 'Delete Member',
                    body: 'Are you sure you want to delete this member?',
                    callBack: this.deleteDependentFromModal,
                    callBackParameters: {
                        context: this,
                        id: jQuery(e.target).data('dependent-id')
                    },
                    autohide: true
                });
                this.options.container.getLayout().showInModal(view);
            }

        }


        MemberEnrollmentDependentsList.prototype = Object.create(SCView.prototype);

        MemberEnrollmentDependentsList.prototype.constructor = MemberEnrollmentDependentsList;
        
        MemberEnrollmentDependentsList.prototype.getContext = function () {
            if(!Array.isArray(self.dependentsList) || self.dependentsList.length == 0){
                return false;
            };
            return {
                dependentsList: self.dependentsList,

            }
        }

        return MemberEnrollmentDependentsList;
    }
)
