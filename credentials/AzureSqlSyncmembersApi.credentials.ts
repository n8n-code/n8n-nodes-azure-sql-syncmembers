import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureSqlSyncmembersApi implements ICredentialType {
        name = 'N8nDevAzureSqlSyncmembersApi';

        displayName = 'Azure SQL Syncmembers API';

        icon: Icon = { light: 'file:../nodes/AzureSqlSyncmembers/azure-sql-syncmembers.png', dark: 'file:../nodes/AzureSqlSyncmembers/azure-sql-syncmembers.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure SQL Syncmembers API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
