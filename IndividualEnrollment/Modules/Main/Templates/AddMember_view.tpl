<style>
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&display=swap');

  body {
    margin: 0;
    font-family: 'Montserrat', sans-serif;
    background-color: #F0F3F5;
    margin: 0;
    padding: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
  }

  .container {
    text-align: center;
  }

  h2 {
    font-family: 'Montserrat', sans-serif;
    font-size: 24px;
    margin-bottom: 20px;
    /* color: #0375C9; */
    color: var(--sc-color-secondary);
    font-weight: 800;
    margin-top: 20px;
  }

  .button-grp {
    margin: 20px 0;
  }

  .button {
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
    /* background-color: #0075c924; */
    background-color: var(--sc-color-light-shade);
    border-radius: 50%;
    width: 44px;
    height: 44px;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .action-buttons {
    display: flex;
    justify-content: space-between;
    gap: 10px;
  }

  .action-buttons .cancel,
  .action-buttons .done-btn {

    width: auto;
    padding: 15px 40px;
    font-size: 16px;
    font-weight: bold;
    border-radius: 100px;
    cursor: pointer;
  }

  .cancel {
    background-color: #7a7a7a;
    border: none;
    color: white;
  }

  .done-btn {
    background-color: var(--sc-color-primary);
    border: none;
    color: white;
  }

  .cancel:hover {
    background-color: #c8ccd1;
  }

  .done-btn:hover {
    background-color: var(--sc-color-btn-hover);
  }
</style>


<div class="container">
  <h2>Do you want to add Members?</h2>
  <div class="button-grp">
    {{#unless hasSpouse}}
    <a href="add-member/Spouse">
      <div class="button add-spouse">Add a Spouse<span class="icon">+</span></div>
    </a>
    {{/unless}}
    <a href="add-member/Child">
      <div class="button add-dep">Add a Child<span class="icon">+</span></div>
    </a>
  </div>

  <div class="action-buttons">
    <a href="/plan-options">
      <button class="done-btn">I'm done</button>
    </a>
  </div>
</div>

<div data-view="MemberEnrollment.ei1.Dependents.List.View"></div>