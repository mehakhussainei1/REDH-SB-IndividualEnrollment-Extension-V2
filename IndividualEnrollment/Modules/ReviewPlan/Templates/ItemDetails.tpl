<style>
    .edit-plan-btn{
        color: var(--sc-color-primary);
        background-color: white;
        border: 2px solid var(--sc-color-btn);
        margin-top: 15px;
        width: 100%;
    }
    .edit-plan-btn:hover {
    background-color: var(--sc-color-btn-hover);
    color: white;
}
</style>
{{#if items}}
{{#each items}}
<div>
    <h3 id="productNameHeader">{{this.name}}</h3>
    {{{this.storedescription}}}
    <h2 style="margin: 0px;"><label id="price">${{this.price}}</label></h2>
    <p style="color: #555; margin-bottom: 20px; font-weight: bold;">Charged on the 15th of every month</p>
</div>
<div><a target="_blank" href="{{this.membershipguidelines}}">Membership Guidelines</a></div> </br>
{{#if medicalexpensepdf}}
<div><a target="_blank" href="{{this.medicalexpensepdf}}">Summary of Shared Medical Expenses</a></div>
{{/if}}
<button class="edit-plan-btn" data-action="edit-remove-plan" data-internal-id="{{this.itemId}}">Edit Plan</button>
{{/each}}
{{/if}}