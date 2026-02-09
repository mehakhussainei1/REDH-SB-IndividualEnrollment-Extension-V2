{{#if dependentsList}}
<div class="dependents-list-container">
    <div class="dependents-list-content-wrapper" style="overflow-x: auto;">
        <table class="dependents-list-table">
            <thead class="dependents-list-table-header">
                <tr class="dependents-list-table-header-row">
                    <th class="dependents-list-table-header-row-elem">ID</th>
                    <th class="dependents-list-table-header-row-elem">First Name</th>
                    <th class="dependents-list-table-header-row-elem">Last Name</th>
                    <th class="dependents-list-table-header-row-elem">Relation</th>
                    <th class="dependents-list-table-header-row-elem">Date of Birth</th>
                    <th class="dependents-list-table-header-row-elem">Social Security Number</th>
                    <th class="dependents-list-table-header-row-elem">Edit</th>
                    <th class="dependents-list-table-header-row-elem">Delete</th>
                </tr>
            </thead>
            <tbody class="dependents-list-table-body">
                {{#each dependentsList}}
                <tr class="dependents-list-table-body-row">
                    <td class="dependents-list-table-body-row-elem">{{internalid}}</td>
                    <td class="dependents-list-table-body-row-elem">{{firstName}}</td>
                    <td class="dependents-list-table-body-row-elem">{{lastName}}</td>
                    <td class="dependents-list-table-body-row-elem">{{relationShip}}</td>
                    <td class="dependents-list-table-body-row-elem">{{dateofBirth}}</td>
                    <td class="dependents-list-table-body-row-elem">{{socialSecurity}}</td>
                    <td class="dependents-list-table-body-row-elem">
                        <a class="dependents-list-table-body-row-elem-edit" href="add-member/{{relationShip}}/{{internalid}}">
                            Edit
                        </a>
                    </td>
                    <td class="dependents-list-table-body-row-elem">
                        <button data-dependent-id={{internalid}} data-action="delete-dependent"
                            class="dependents-list-table-body-row-elem-delete">Delete</button>
                    </td>
                </tr>
            {{/each}}
            </tbody>
        </table>
    </div>
</div>
{{/if}}
