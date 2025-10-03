# WizDrive Test Data & API Examples

## Test Data for WhatsApp Commands

### Basic Command Tests

```json
{
  "list_command": {
    "From": "whatsapp:+1234567890",
    "Body": "LIST /Documents",
    "MessageSid": "SM123456789"
  },
  "search_command": {
    "From": "whatsapp:+1234567890", 
    "Body": "SEARCH contract agreement",
    "MessageSid": "SM123456790"
  },
  "summary_command": {
    "From": "whatsapp:+1234567890",
    "Body": "SUMMARY /Legal_Documents", 
    "MessageSid": "SM123456791"
  },
  "delete_command": {
    "From": "whatsapp:+1234567890",
    "Body": "DELETE /Documents/old_file.pdf",
    "MessageSid": "SM123456792"
  },
  "move_command": {
    "From": "whatsapp:+1234567890",
    "Body": "MOVE /Downloads/report.pdf /Archive/",
    "MessageSid": "SM123456793"  
  },
  "rename_command": {
    "From": "whatsapp:+1234567890",
    "Body": "RENAME /Documents/old.pdf new_report.pdf",
    "MessageSid": "SM123456794"
  },
  "upload_command": {
    "From": "whatsapp:+1234567890",
    "Body": "UPLOAD /Reports contract.pdf",
    "MessageSid": "SM123456795",
    "MediaUrl0": "https://api.twilio.com/2010-04-01/Accounts/AC.../Messages/SM.../Media/ME...",
    "MediaContentType0": "application/pdf"
  },
  "help_command": {
    "From": "whatsapp:+1234567890", 
    "Body": "HELP",
    "MessageSid": "SM123456796"
  }
}
```

## Expected API Responses

### Successful LIST Response
```json
{
  "status": "success",
  "message": "Found 3 files in /Documents folder",
  "data": {
    "files": [
      {
        "id": "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs",
        "name": "Legal Contract.pdf", 
        "type": "pdf",
        "size": 1024000,
        "modified_time": "2024-01-15T10:30:00Z",
        "web_view_link": "https://drive.google.com/file/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs/view"
      },
      {
        "id": "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbz",
        "name": "Court Orders.docx",
        "type": "docx", 
        "size": 512000,
        "modified_time": "2024-01-14T15:45:00Z",
        "web_view_link": "https://drive.google.com/file/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbz/view"
      }
    ],
    "folder_path": "/Documents",
    "total_count": 3
  }
}
```

### AI Summary Response
```json
{
  "status": "success", 
  "message": "Generated AI summary for /Legal_Documents",
  "data": {
    "folder_summary": "📁 **Folder: /Legal_Documents**\n\n📊 **Overview:** 5 files, 2.3 MB\n\n📋 **File Types:** 3 pdf, 2 docx\n\n🤖 **AI Analysis:** This folder contains legal documents including contracts, court orders, and case files. Documents appear to be related to ongoing litigation with recent contract negotiations.",
    "file_count": 5,
    "total_size": 2419200,
    "file_types": {
      "pdf": 3,
      "docx": 2
    },
    "ai_enabled": true
  }
}
```

### Error Response
```json
{
  "status": "error",
  "message": "I didn't understand that command. Type *HELP* for available commands.",
  "error_code": "INVALID_COMMAND"
}
```

## cURL Testing Commands

### Test WhatsApp Webhook
```bash
# LIST command
curl -X POST http://localhost:8000/api/whatsapp/webhook \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "From=whatsapp:+1234567890&Body=LIST /Documents&MessageSid=SM123456789"

# SEARCH command  
curl -X POST http://localhost:8000/api/whatsapp/webhook \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "From=whatsapp:+1234567890&Body=SEARCH contract&MessageSid=SM123456790"

# SUMMARY command
curl -X POST http://localhost:8000/api/whatsapp/webhook \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "From=whatsapp:+1234567890&Body=SUMMARY /Legal_Documents&MessageSid=SM123456791"

# HELP command
curl -X POST http://localhost:8000/api/whatsapp/webhook \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "From=whatsapp:+1234567890&Body=HELP&MessageSid=SM123456792"
```

## Python Test Script

```python
import requests

# Test all WhatsApp commands
def test_whatsapp_commands():
    base_url = "http://localhost:8000/api/whatsapp/webhook"
    
    commands = [
        "LIST /Documents",
        "SEARCH contract agreement", 
        "SUMMARY /Legal_Documents",
        "DELETE /temp/old_file.pdf",
        "MOVE /Downloads/file.pdf /Archive/",
        "RENAME /temp/old.pdf new.pdf",
        "HELP"
    ]
    
    for i, cmd in enumerate(commands):
        response = requests.post(base_url, data={
            "From": "whatsapp:+1234567890",
            "Body": cmd,
            "MessageSid": f"SM12345678{i}"
        })
        
        print(f"Command: {cmd}")
        print(f"Status: {response.status_code}")
        print(f"Response: {response.json()}")
        print("-" * 50)

if __name__ == "__main__":
    test_whatsapp_commands()
```

## Environment Setup

### Required .env Variables
```env
# Database
DATABASE_URL=sqlite:///./court_tracker.db

# Google Drive (Required for real functionality)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=http://localhost:8000/api/integrations/google/callback

# Twilio WhatsApp (Required for real WhatsApp integration)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886

# AI Services (Optional)
OPENAI_API_KEY=your_openai_api_key
ANTHROPIC_API_KEY=your_anthropic_api_key
AI_ENABLED=true

# Security
SECRET_KEY=your_secret_key_at_least_32_characters_long
```

## Production Deployment

### Docker Commands
```bash
# Build and run with Docker
docker build -t wizdrive .
docker run -p 8000:8000 --env-file .env wizdrive

# Or use docker-compose for full stack
docker-compose up -d
```

### n8n Workflow Setup  
```bash
# Start n8n with workflows
cd backend
python n8n_setup.py

# Access n8n dashboard
open http://localhost:5678
```

## API Endpoints

- **Health Check**: `GET /`
- **WhatsApp Webhook**: `POST /api/whatsapp/webhook`
- **Google Drive Files**: `GET /api/drive/files`
- **Search Files**: `GET /api/drive/search`
- **n8n Health**: `GET /api/n8n/health`
- **API Documentation**: `GET /docs`

## Testing Checklist

- [ ] Server starts successfully
- [ ] API documentation loads at /docs
- [ ] WhatsApp webhook responds to commands
- [ ] Error handling works for invalid commands
- [ ] Mock Google Drive responses work
- [ ] All 8 WhatsApp commands are supported
- [ ] Response format is consistent
- [ ] Logging works properly