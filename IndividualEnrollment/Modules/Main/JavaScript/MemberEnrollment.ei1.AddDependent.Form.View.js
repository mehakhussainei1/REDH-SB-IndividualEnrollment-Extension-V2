define('MemberEnrollment.ei1.AddDependent.Form.View', [
    'Backbone',
    'SCFormView',
    'Utils',
    'AddDependent_form.tpl',
    'MemberEnrollment.ei1.AddDependent.Model'
], function (
    Backbone,
    SCFormViewModule,
    Utils,
    AddDependent_form_tpl,
    AddDependentModel
) {
    'use strict';

    var myModel = "";
    var dependentId = "";
    var SCFormView = SCFormViewModule.SCFormView;

    function AddDependentFormView(options) {
        myModel = options.myModel;
        if(myModel){
            myModel.then(function (res) {
                preFillValues(res)
            })
        }
        dependentId = options.dependentId;

        this.userDetails = options.userDetails;
        window.userDetails = this.userDetails;
        SCFormView.call(this, new AddDependentModel())
        this.template = AddDependent_form_tpl;
        this.routeData = options && options.data;
    }

    AddDependentFormView.prototype = Object.create(SCFormView.prototype)
    AddDependentFormView.prototype.constructor = AddDependentFormView;

    AddDependentFormView.prototype.getEvents = function () {
        return {
            'submit form': 'saveForm',
            'click .cancel': 'cancelBtnFunction',
            'blur .custom-form-input': 'customValidator'
        }
    }

    AddDependentFormView.prototype.customValidator = function (e) {
        var element = e.target;
        var id = element.id;
        var value = element.value.trim(); // Trim spaces
    
        if (!value) {
            if (element.hasAttribute('required')) {
                $('#' + id + '-error').css('display', 'inline-block');
            } else {
                $('#' + id + '-error').css('display', 'none'); // Hide error for empty optional fields
            }
            return;
        }
    
        if (id === 'email') {
            var emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (!emailPattern.test(value)) {
                $('#' + id + '-error').css('display', 'inline-block');
            } else {
                $('#' + id + '-error').css('display', 'none');
            }
        } else if (id === 'phone') {
            var phone = value.replace(/\D/g, ''); // Remove non-numeric characters
            var phonePattern = /^\d{10}$/;
            var formattedValue = '';
    
            if (phone.length > 0) {
                formattedValue = '(' + phone.substring(0, 3);
            }
            if (phone.length > 3) {
                formattedValue += ') ' + phone.substring(3, 6);
            }
            if (phone.length > 6) {
                formattedValue += '-' + phone.substring(6, 10);
            }
    
            element.value = formattedValue; // Update input with formatted number
    
            if (element.hasAttribute('required') || phone.length > 0) { 
                // Validate only if field is required or contains input
                if (formattedValue.length < 14 || (formattedValue.length > 14 && !phonePattern.test(phone))) {
                    $('#' + id + '-error').css('display', 'inline-block').text('Please enter a valid 10-digit phone number');
                } else {
                    $('#' + id + '-error').css('display', 'none');
                }
            }
        } else {
            $('#' + id + '-error').css('display', 'none');
        }
    };
    

    AddDependentFormView.prototype.saveForm = function (e) {
        e.preventDefault();

        var phoneInput = document.getElementById('phone');

        if (phoneInput && phoneInput.hasAttribute('required')) {
            var phone = phoneInput.value.replace(/\D/g, ''); // Remove non-numeric characters
            var phonePattern = /^\d{10}$/;
        
            if (!phonePattern.test(phone)) {
                $("#phone-error").css('display', 'inline-block').text("Please enter a valid 10-digit phone number");
                return false;
            } else {
                $("#phone-error").hide();
            }
        }

        if (phoneInput){
            var phone = phoneInput.value.replace(/\D/g, ''); // Remove non-numeric characters
            var phonePattern = /^\d{10}$/;
        
            if (phoneInput.value.length > 1 && !phonePattern.test(phone)) {
                $("#phone-error").css('display', 'inline-block').text("Please enter a valid 10-digit phone number");
                return false;
            } else {
                $("#phone-error").hide();
            }
        }        

        //email validation for spouse required
        var emailInput = document.getElementById('email');

        if (emailInput && emailInput.hasAttribute('required')) {
            var email = emailInput.value;
            var emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
                
                if (!emailPattern.test(email)) {
                    $("#email-error").show();
                    return false;
                } else {
                    $("#email-error").hide();
                }
        }

        //email validation for child optional
        if (emailInput) {
            var email = emailInput.value;
            var emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
                
                if (emailInput.value.length > 1 && !emailPattern.test(email)) {
                    $("#email-error").show().text('Please enter a valid email address');
                    return false;
                } else {
                    $("#email-error").hide();
                }
        }

        var promise = SCFormView.prototype.saveForm.call(this, e);

        promise.then(function (response) {
            console.log('Form saved successfully:', response);
            // window.location.href = 'plan-options';
            Backbone.history.navigate('/add-member', { trigger: true });
        })
            .catch(function (error) {
                console.error('Error saving form:', error);
            });

        return promise;
    };


    //Logic for spouse and dependent form values
    AddDependentFormView.prototype.getFormValues = function (form) {
        var formValues = form.serializeObject();
        var objToReturn = {
            dateOfBirth: formValues.addMemberDOB_spouse ? formValues.addMemberDOB_spouse : formValues.addMemberDOB_dep,
            email: formValues.addMemberEmail_spouse ? formValues.addMemberEmail_spouse : formValues.addMemberEmail_dep,
            firstName: formValues.addMemberFirstName_spouse ? formValues.addMemberFirstName_spouse : formValues.addMemberFirstName_dep,
            gender: formValues.addMemberGender_spouse ? formValues.addMemberGender_spouse : formValues.addMemberGender_dep,
            lastName: formValues.addMemberLastName_spouse ? formValues.addMemberLastName_spouse : formValues.addMemberLastName_dep,
            phone: formValues.addMemberPhone_spouse ? formValues.addMemberPhone_spouse : formValues.addMemberPhone_dep,
            ssn: formValues.addMemberSSN_spouse ? formValues.addMemberSSN_spouse : formValues.addMemberSSN_dep,
            relation: formValues.addMemberFirstName_spouse ? 1 : 2,

        };
        // console.log(objToReturn);
        return {
            objToReturn: objToReturn,
            dependentId: dependentId ? dependentId : false
        }
    }

    AddDependentFormView.prototype.getContext = function () {
        return {
            model: this.formModel,
            userDetails: this.userDetails,
            isSpouse: this.routeData === 'Spouse',
            isChild: this.routeData === 'Child',
        }
    }

    return AddDependentFormView


    function preFillValues(values) {
        $(document).ready(function () {
            $('#first-name').val(values.firstName)
            $('#last-name').val(values.lastName)
            $('#email').val(values.email)
            $('#ssn').val(values.socialSecurity)
            $('#dob').val(values.dateOfBirth)
            var rawPhone = values.phoneNumber.replace('+1', '');
            if (rawPhone.length === 10) {
                var formattedPhone = '(' + rawPhone.slice(0, 3) + ') ' + rawPhone.slice(3, 6) + '-' + rawPhone.slice(6);
                $('#phone').val(formattedPhone);
            } else {
                $('#phone').val(values.phoneNumber); // fallback
            }
            $('input[name="addMemberGender_spouse"], input[name="addMemberGender_dep"]').filter('[value="' + values.gender + '"]').prop('checked', true);
        })
    }
})
