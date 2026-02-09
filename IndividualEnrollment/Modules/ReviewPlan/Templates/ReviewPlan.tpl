<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&display=swap");

  .grid-form {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
  }

  .grid-item {
    display: flex;
    flex-direction: column;
  }

  .grid-item strong {
    font-weight: 700;
    color: #000;
    font-size: 16px;
  }

  .grid-item p {
    margin: 0;
    font-size: 16px;
    color: #1a1a1a;
    word-wrap: break-word; 
    overflow-wrap: break-word;
    white-space: normal; 
  }

  body {
    background-color: #f0f3f5;
    font-family: "Montserrat", sans-serif;
    margin: 0;
    padding: 0;
  }

  .main-heading {
    text-align: center;
    font-family: "Montserrat", sans-serif;
  }

  h2 {
    font-family: "Montserrat", sans-serif;
    font-size: 24px;
    margin-bottom: 20px;
    color: var(--sc-color-secondary);
    font-weight: 800;
    margin-top: 20px;
  }

  h5 {
    color: var(--sc-color-secondary);
    margin-top: 20px;
    font-size: medium;
  }

  p {
    font-size: 16px;
    font-family: "Montserrat", sans-serif;
    color: #1a1a1a;
  }

  .form-container {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    justify-content: center;
    padding: 20px;
  }

  .member-enrollment-form {
    flex: 2;
    max-width: 800px;
    margin-left: auto;
    margin-bottom: 20px;
  }

  .personal-info {
    background-color: #ffffff;
    border: 1px solid #ddd;
    border-radius: 24px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    padding: 20px;
    margin-bottom: 20px;
  }

  legend {
    font-size: 22px;
    font-weight: 600;
    color: #000;
    padding-bottom: 20px;
  }

  h4 {
    padding-top: 20px;
    font-size: 18px;
    font-weight: 600;
    color: #000;
  }

  hr {
    border-top: 1px solid rgb(207, 207, 207);
  }

  .grid-form {
    margin-bottom: 30px;
    margin-top: 30px;
  }

  .button-row {
    flex: 2;
    max-width: 800px;
    margin-left: auto;
    margin-bottom: 20px;
    display: flex;
    justify-content: space-between;
  }

  .continue-btn {
    width: 100%;
    margin-top: 20px;
  }

  .continue-btn-div {
    display: flex;
    justify-content: center;
  }

  button {
    width: auto;
    padding: 15px 40px;
    font-size: 16px;
    font-weight: bold;
    color: white;
    background-color: var(--sc-color-btn);
    border: none;
    border-radius: 100px;
    cursor: pointer;
  }

  button.cancel {
    background-color: #9e9e9e;
    color: #ffffff;
  }

  button:hover {
    background-color: var(--sc-color-btn-hover);
  }

  button.cancel:hover {
    background-color: #a5a5a5;
  }

  /* Plan Card Section */
  .content-right {
    flex: 0 0 300px;
    margin-right: auto;
  }

  .plan-card {
    border: 1px solid #ddd;
    border-radius: 24px;
    background-color: #fff;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    text-align: left;
    height: fit-content;
    padding: 20px;
  }

  .need-help {
    text-align: left;
    margin-right: auto;
    height: fit-content;
    padding: 20px;
  }

  .chosen-plan {
    background-color: #dfffe0;
    color: #4caf50;
    font-weight: bold;
    padding: 5px 10px;
    border-radius: 8px;
    display: inline-block;
    margin-bottom: 10px;
  }

  .plan-card h3 {
    font-size: 20px;
    margin-bottom: 15px;
    color: #161616;
  }

  .plan-card p {
    color: #555;
    margin: 5px 0;
    font-size: 14px;
  }

  .plan-card .details {
    margin: 20px 0;
  }

  .plan-card select {
    width: 100%;
    margin: 5px 0 20px;
    /* border: 1px solid #0000001c; */
    border-radius: 12px;
    font-size: 14px;
    padding: 12px;
    background-color: #f8f8f8;
  }

  #price {
    color: var(--sc-color-secondary);
    font-size: 30px;
    margin: 10px 0;
    text-align: left;
    font-family: "Montserrat", sans-serif;
    font-weight: 800;
  }

  #price label {
    text-align: left;
  }

  .plan-card h2 span {
    font-size: 14px;
    color: #555;
    font-family: "Montserrat", sans-serif;
  }

  .plan-card a {
    color: var(--sc-color-secondary);
    text-decoration: underline;
    font-size: 14px;
  }

  .form-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 30px;
  }
  .price h2 {
    margin-bottom: 10px !important;
  }
  .add-member {
    background-color: #ffffff;
    border: 1px solid #ddd;
    border-radius: 24px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    padding: 30px 25px;
    margin-bottom: 20px;
    font-size: 22px;
    font-weight: 600;
    color: var(--sc-color-secondary);
    cursor: pointer;
    text-decoration: none;
    text-align: center;
    font-family: 'Montserrat', sans-serif;
    display: flex;
    /* Flexbox for alignment */
    justify-content: space-between;
    /* Space between text and icon */
    align-items: center;
    /* Vertically center the content */
  }
  .icon {
    font-size: 26px;
    color: var(--sc-color-secondary);
    background-color: #0075c924;
    border-radius: 50%;
    width: 36px;
    /* Increased width for better visibility */
    height: 36px;
    /* Increased height for better visibility */
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .button:hover {
    background-color: #e8f1fb;
  }

  .button .icon {
    font-size: 30px;
    color: var(--sc-color-secondary);
    background-color: var(--sc-color-light-shade);
    border-radius: 50%;
    width: 44px;
    height: 44px;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .contact-num {
    color: var(--sc-color-secondary);
  }

  .contact-num a:hover {
    color: var(--sc-color-secondary-hover);
  }


  /* Responsive Design */
  @media (max-width: 1024px) {
    .form-container {
      flex-direction: column-reverse;
      /* align-items: center; */
      gap: 30px;
    }

    .member-enrollment-form {
      max-width: 100%;
      margin-left: 0;
    }

    .content-right {
      flex: 0 0 100%;
      margin-right: 0;
    }
  }

  @media (max-width: 768px) {
    .form-row {
      flex-direction: column;
    }

    .button-row {
      flex-direction: column;
      gap: 15px;
    }

    button {
      width: 100%;
    }
  }

  @media (max-width: 480px) {
    h2 {
      font-size: 20px;
    }

    .plan-card h3 {
      font-size: 16px;
    }

    .plan-card h2 {
      font-size: 20px;
    }

    .form-container {
      padding: 15px;
    }

    .button-container {
      display: block;
    }
  }
</style>

<link
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css"
  rel="stylesheet"
/>
<h2 class="main-heading">Review Enrollment Details & Confirm Your Purchase</h2>

<div class="form-container">
  <div class="member-enrollment-form">
    <div class="new-form-container">
      <div class="personal-info">
        <legend>Members Covered</legend>
        <h4>Primary Member (Myself)</h4>
        {{#if customerData.firstname}}
        <div class="grid-form">
          <div class="grid-item">
            <strong>First Name:</strong>
            <p>{{ customerData.firstname }}</p>
          </div>
          <div class="grid-item">
            <strong>Last Name:</strong>
            <p>{{ customerData.lastname }}</p>
          </div>
          <div class="grid-item">
            <strong>Email Address:</strong>
            <p>{{ customerData.email }}</p>
          </div>
          <div class="grid-item">
            <strong>Social Security Number:</strong>
            <p>{{ customerData.ssn }}</p>
          </div>
          <div class="grid-item">
            <strong>Date of Birth:</strong>
            <p>{{ customerData.dateofbirth }}</p>
          </div>
          <div class="grid-item">
            <strong>Gender:</strong>
            <p>{{ customerData.gender }}</p>
          </div>
        </div>
        {{else}}
        <p>No customer information available.</p>
        {{/if}}
        <hr />

        {{#each dependents}}
        <!-- Spouse -->
        {{#if isSpouse}}
        <h4>Spouse</h4>
        <div class="grid-form">
          <div class="grid-item">
            <strong>First Name:</strong>
            <p>{{ firstname }}</p>
          </div>
          <div class="grid-item">
            <strong>Last Name:</strong>
            <p>{{ lastname }}</p>
          </div>
          <div class="grid-item">
            <strong>Email Address:</strong>
            <p>{{ email }}</p>
          </div>
          <div class="grid-item">
            <strong>Social Security Number:</strong>
            <p>{{ ssn }}</p>
          </div>
          <div class="grid-item">
            <strong>Date of Birth:</strong>
            <p>{{ dateofbirth }}</p>
          </div>
          <div class="grid-item">
            <strong>Gender:</strong>
            <p>{{ gender }}</p>
          </div>
          <div class="grid-item">
            <strong>Phone Number:</strong>
            <p>{{ phone }}</p>
          </div>
          <div class="grid-item"></div>
          <div class="grid-item"></div>
        </div>
        <hr />
        {{/if}}
        {{/each}}

        <!-- Children -->
        {{#if hasChild}}
        <h4>Dependents</h4>
        {{/if}}

        {{#each dependents}}
        {{#if isChild}}
        <h5>Child {{ childIndex }}</h5>
        <div class="grid-form">
          <div class="grid-item">
            <strong>First Name:</strong>
            <p>{{ firstname }}</p>
          </div>
          <div class="grid-item">
            <strong>Last Name:</strong>
            <p>{{ lastname }}</p>
          </div>
          <div class="grid-item">
            <strong>Email Address:</strong>
            <p>{{ email }}</p>
          </div>
          <div class="grid-item">
            <strong>Social Security Number:</strong>
            <p>{{ ssn }}</p>
          </div>
          <div class="grid-item">
            <strong>Date of Birth:</strong>
            <p>{{ dateofbirth }}</p>
          </div>
          <div class="grid-item">
            <strong>Gender:</strong>
            <p>{{ gender }}</p>
          </div>
          <div class="grid-item">
            <strong>Phone Number:</strong>
            <p>{{ phone }}</p>
          </div>
          <div class="grid-item"></div>
          <div class="grid-item"></div>
        </div>
        <hr />
        {{/if}}
        {{/each}}
      </div>
    </div>
    <div>
        <a href="/add-member">
            <div class="add-member">Add more members<span class="icon">+</span></div>
          </a>
    </div>
  </div>

  <div class="content-right">
    <div class="plan-card">
      <div data-view="MemberEnrollment.ei1.ItemDetails.View"></div>
    </div>

    <div class="continue-btn-div">
      <button class="continue-btn" data-action="continue-button-functionality">
        Continue
      </button>
    </div>

    <!-- <div class="need-help">
      <p
        style="
          color: #000;
          font-size: 16px;
          font-family: 'Montserrat', sans-serif;
        "
      >
        <strong>Need help?</strong>
      </p>
      <p style="padding-top: 10px; font-family: 'Montserrat', sans-serif">
        Call <a class="contact-num" href="tel:18772505823">1-888-688-4918</a> to speak to an
        Enrollment Specialist
      </p>
    </div> -->
  </div>
</div>
