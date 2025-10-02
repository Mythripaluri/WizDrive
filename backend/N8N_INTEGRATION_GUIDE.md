# N8N Workflow Automation Integration

## Overview

The n8n Workflow Automation Integration provides enterprise-level automation for the Court Case Management System, enabling automated notifications, document backup, calendar integration, and monitoring through n8n workflows.

## Features

### 🔄 **Automated Workflows**
- **Court Update Notifications**: Automatic WhatsApp and email notifications for case status changes
- **Daily Automation Suite**: Scheduled daily reports and summary notifications
- **Document Backup System**: Automated Google Drive backup for court documents
- **Calendar Integration**: Automatic calendar event creation with reminders
- **Continuous Monitoring**: 24/7 system health and case status monitoring

### 📡 **Webhook Triggers**
- Court update notifications
- Document backup processing
- Calendar event creation
- Hearing reminders
- Status change alerts

### 🔧 **Management Features**
- n8n instance setup and configuration
- Workflow deployment and management
- Health monitoring and status checks
- Backup for workflows
- Credentials management

## Quick Start

### 1. Setup n8n Instance

```bash
# Navigate to backend directory
cd backend

# Run full n8n setup (requires Docker)
python n8n_setup.py

# Alternative: Manual setup
python n8n_setup.py start
```

### 2. Access n8n Interface

- **URL**: http://localhost:5678
- **Username**: admin
- **Password**: casedrive2024

### 3. Configure Credentials

Configure the following credentials in n8n:

#### WhatsApp API
- Type: HTTP Header Auth
- Header: Authorization
- Value: Bearer YOUR_WHATSAPP_API_TOKEN

#### Google Drive API
- Type: Google Drive API
- Client ID: YOUR_GOOGLE_CLIENT_ID
- Client Secret: YOUR_GOOGLE_CLIENT_SECRET

#### Google Calendar API
- Type: Google Calendar API
- Client ID: YOUR_GOOGLE_CLIENT_ID
- Client Secret: YOUR_GOOGLE_CLIENT_SECRET

#### SMTP Email
- Host: smtp.gmail.com
- Port: 587
- Username: your-email@gmail.com
- Password: your-app-password

## API Endpoints

### Health & Status

#### GET `/api/n8n/health`
Check n8n service health and connectivity
```json
{
  "status": "healthy",
  "n8n_version": "1.0.0",
  "timestamp": "2024-01-15T10:30:00Z",
  "available_triggers": 4,
  "workflows_configured": 5
}
```

#### GET `/api/n8n/workflows/status`
Get status of all n8n workflows
```json
{
  "status": "success",
  "total_workflows": 5,
  "active_workflows": 5,
  "workflows": [...]
}
```

### Setup & Configuration

#### POST `/api/n8n/setup`
Setup and configure n8n instance with all workflows
```json
{
  "status": "success",
  "workflows_deployed": 5,
  "webhook_endpoints": {
    "court_update": "http://localhost:5678/webhook/court-update",
    "document_backup": "http://localhost:5678/webhook/document-backup"
  }
}
```

#### GET `/api/n8n/triggers`
Get all available workflow triggers and configurations
```json
{
  "triggers": {
    "court_update": {
      "webhook_url": "http://localhost:5678/webhook/court-update",
      "workflow_name": "Court Update Notification",
      "trigger_type": "webhook",
      "payload_schema": {
        "case_number": "string",
        "message": "string",
        "phone_number": "string"
      }
    }
  }
}
```

### Workflow Triggers

#### POST `/api/n8n/trigger/court-update`
Trigger court update notification workflow
```json
{
  "case_number": "HC/2024/001",
  "message": "Hearing scheduled for tomorrow 10:00 AM",
  "phone_number": "919876543210",
  "additional_data": {
    "court_name": "High Court",
    "urgency": "high"
  }
}
```

#### POST `/api/n8n/trigger/document-backup`
Trigger document backup to Google Drive
```json
{
  "case_number": "HC/2024/001",
  "document_type": "cause_list",
  "file_content": "base64_encoded_pdf_content",
  "folder_id": "google_drive_folder_id"
}
```

#### POST `/api/n8n/trigger/calendar-event`
Trigger calendar event creation
```json
{
  "case_number": "HC/2024/001",
  "parties": "ABC Corp vs XYZ Ltd",
  "hearing_datetime": "2024-01-16T10:00:00+05:30",
  "court_name": "High Court of Justice"
}
```

#### POST `/api/n8n/trigger/hearing-reminder`
Trigger hearing reminder notification
```json
{
  "case_number": "HC/2024/001",
  "hearing_date": "2024-01-16",
  "hearing_time": "10:00 AM",
  "court_name": "High Court",
  "phone_number": "919876543210"
}
```

### Automation Controls

#### POST `/api/n8n/automation/daily-notifications`
Manually trigger daily notification workflow
```json
{
  "status": "success",
  "execution_id": "exec_123",
  "daily_summary": {
    "date": "2024-01-15",
    "pending_cases": 25,
    "todays_hearings": 8,
    "status_changes": 3
  }
}
```

#### POST `/api/n8n/automation/auto-update`
Manually trigger automated cause list updates
```json
{
  "status": "success",
  "updates_processed": 15,
  "status_changes": 3,
  "notifications_sent": 3
}
```

#### GET `/api/n8n/automation/monitoring-summary`
Get comprehensive monitoring summary
```json
{
  "timestamp": "2024-01-15T10:30:00Z",
  "system_health": {
    "n8n_healthy": true,
    "workflows_active": 5
  },
  "court_statistics": {
    "total_cases": 150,
    "pending_cases": 25,
    "today_hearings": 8
  },
  "recommendations": [
    "High hearing volume today - ensure calendar events are created"
  ]
}
```

## Workflow Configurations

### 1. Court Automation Complete
**Purpose**: Comprehensive court update notification system
- **Trigger**: Webhook `/webhook/court-update`
- **Actions**: 
  - Validate input data
  - Send WhatsApp notification
  - Send email notification
  - Log to database
- **Response**: Confirmation with notification status

### 2. Daily Automation Suite
**Purpose**: Scheduled daily reports and notifications
- **Trigger**: Cron (8 AM, Monday-Friday)
- **Actions**:
  - Fetch pending cases
  - Get today's hearings
  - Auto-update cause lists
  - Generate daily summary
  - Send WhatsApp/email reports

### 3. Document Backup System
**Purpose**: Automated Google Drive backup for documents
- **Trigger**: Webhook `/webhook/document-backup`
- **Actions**:
  - Validate document data
  - Create Drive folder structure
  - Upload to Google Drive
  - Log backup to database
  - Send confirmation

### 4. Calendar Integration
**Purpose**: Automatic calendar event creation with reminders
- **Trigger**: Webhook `/webhook/calendar-event`
- **Actions**:
  - Validate calendar data
  - Create Google Calendar event
  - Schedule 24h and 1h reminders
  - Log calendar event
  - Return event details

### 5. Continuous Monitoring
**Purpose**: 24/7 system health and case status monitoring
- **Trigger**: Cron (every 4 hours)
- **Actions**:
  - Check system health
  - Auto-update cause lists
  - Analyze status changes
  - Send alerts if needed
  - Log monitoring results

## Setup Instructions

### Docker Setup (Recommended)

1. **Ensure Docker is installed**
   ```bash
   docker --version
   ```

2. **Run n8n setup script**
   ```bash
   cd backend
   python n8n_setup.py
   ```

3. **Access n8n interface**
   - Open http://localhost:5678
   - Login: admin / casedrive2024

### Manual Setup

1. **Install n8n globally**
   ```bash
   npm install n8n -g
   ```

2. **Start n8n**
   ```bash
   n8n start
   ```

3. **Import workflows**
   - Copy `n8n_workflows_complete.json`
   - Import via n8n interface

### Credential Configuration

1. **WhatsApp Business API**
   - Sign up for WhatsApp Business API
   - Get API token from provider
   - Add to n8n credentials

2. **Google APIs**
   - Go to Google Cloud Console
   - Create project and enable APIs
   - Create OAuth 2.0 credentials
   - Add to n8n credentials

3. **Email SMTP**
   - Enable 2FA on Gmail
   - Generate App Password
   - Configure SMTP credentials

## File Structure

```
backend/
├── app/
│   ├── services/
│   │   └── n8n_workflow_manager.py    # Main workflow manager
│   └── routers/
│       └── n8n_integration.py         # API endpoints
├── docker-compose.n8n.yml             # Docker configuration
├── .env.n8n                          # Environment variables
├── n8n_setup.py                      # Setup script
├── n8n_workflows_complete.json       # Workflow definitions
└── n8n_credentials_template.json     # Credentials template
```

## Usage Examples

### Python Integration

```python
from app.services.n8n_workflow_manager import N8NWorkflowManager

async def send_court_notification():
    async with N8NWorkflowManager() as n8n:
        execution = await n8n.send_court_update_notification(
            case_number="HC/2024/001",
            message="Hearing rescheduled to next Tuesday",
            phone_number="919876543210"
        )
        return execution.status
```

### REST API Integration

```javascript
// Send court update notification
const response = await fetch('/api/n8n/trigger/court-update', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    case_number: 'HC/2024/001',
    message: 'Hearing scheduled for tomorrow',
    phone_number: '919876543210'
  })
});
```

## Monitoring & Maintenance

### Health Checks
- **Endpoint**: GET `/api/n8n/health`
- **Frequency**: Every 5 minutes
- **Alerts**: Email/WhatsApp if unhealthy

### Workflow Monitoring
- **Dashboard**: n8n interface at http://localhost:5678
- **Execution logs**: Available in n8n interface
- **Error alerts**: Automatic notifications

### Backup & Recovery
- **Workflow backup**: Automatic daily backup
- **Manual backup**: `python n8n_setup.py backup`
- **Recovery**: Import backup via n8n interface

## Troubleshooting

### Common Issues

1. **n8n service not starting**
   - Check Docker installation
   - Verify port 5678 is available
   - Check Docker Compose logs

2. **Webhook not responding**
   - Verify n8n is running
   - Check webhook URLs
   - Test with curl or Postman

3. **Credentials not working**
   - Verify API tokens/keys
   - Check credential configuration
   - Test individual services

### Debug Commands

```bash
# Check n8n service status
python n8n_setup.py status

# View Docker logs
docker-compose -f docker-compose.n8n.yml logs -f

# Test webhook endpoint
curl -X POST http://localhost:5678/webhook/court-update \
  -H "Content-Type: application/json" \
  -d '{"case_number":"TEST","message":"Test message","phone_number":"919876543210"}'
```

## Security Considerations

- **Authentication**: n8n instance secured with basic auth
- **API Keys**: Store sensitive credentials securely
- **Network**: Consider firewall rules for production
- **Backups**: Regular workflow and data backups
- **Monitoring**: Continuous health monitoring

## Performance Notes

- **Concurrent executions**: n8n handles multiple workflow executions
- **Resource usage**: Monitor CPU/memory for heavy workflows
- **Rate limiting**: Consider API rate limits for external services
- **Scaling**: Can be scaled with multiple n8n instances

## License

This n8n integration is part of the Court Case Management System and follows the same licensing terms.