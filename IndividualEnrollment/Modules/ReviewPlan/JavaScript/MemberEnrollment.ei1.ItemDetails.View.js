define('MemberEnrollment.ei1.ItemDetails.View',
    ['SCView', 'ItemDetails.tpl'],
    function (SCViewComponent, ItemDetailsTemplate) {
        'use strict';
        var SCView = SCViewComponent.SCView;

        var self = null;
        function MemberEnrollmentItemsDetailsView(options) {
            SCView.call(this);
            self = this;
            self.options = options || {};
            self.template = ItemDetailsTemplate;
            self.cartItems = [];

            var itemId = self.options.itemId

            var itemDetails = fetchItemDetailsFromAPI(itemId).then(function (response) {
                var itemObj = {
                    storedescription:response.items[0].storedescription,
                    pdf:response.items[0].custitem_ei1_pdf_url,
                    medicalexpensepdf:response.items[0].custitem_ei1_summary_medical_expenses,
                    membershipguidelines:response.items[0].custitem_ei1_membership_guidelines,
                    itemId: response.items[0].internalid,
                    name: response.items[0].storedisplayname2,
                    quantity: response.items[0].quantity,
                    price: response.items[0].pricelevel5_formatted ? response.items[0].pricelevel5 : response.items[0].pricelevel1,
                }
                self.cartItems.push(itemObj);
                self.render()
            }).catch(function (err) {
                throw err
            })

        }

        MemberEnrollmentItemsDetailsView.prototype = Object.create(SCView.prototype);

        // Restore the constuctor.
        MemberEnrollmentItemsDetailsView.prototype.constructor = MemberEnrollmentItemsDetailsView;
        
        MemberEnrollmentItemsDetailsView.prototype.getContext = function () {
            if(this.cartItems.length == 0){return}
            return {
                // message: "Message From Child View"
                items: this.cartItems,

            }
        }

        return MemberEnrollmentItemsDetailsView;

        function fetchItemDetailsFromAPI(itemId) {
            // Construct API URL with comma-separated list of item IDs
            var apiUrl = '/api/items?id=' + itemId + '&fieldset=details';
            // Return a promise for the fetch request
            return fetch(apiUrl)
                .then(function (response) {
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }
                    return response.json();
                })
                .catch(function (error) {
                    console.error('Error fetching item details from API:', error);
                    throw error;
                });
        }
    }
)
