import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureSqlSyncmembers implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure SQL Syncmembers',
                name: 'N8nDevAzureSqlSyncmembers',
                icon: { light: 'file:./azure-sql-syncmembers.png', dark: 'file:./azure-sql-syncmembers.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'RESTful API for managing Azure SQL Database services.',
                defaults: { name: 'Azure SQL Syncmembers' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureSqlSyncmembersApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
