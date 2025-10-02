# WhatsApp Business API Integration Guide

## Overview
This guide explains how to set up and use the WhatsApp Business API integration with Twilio for the Case Drive Buddy application.

## Prerequisites

### 1. Twilio Account Setup
1. Create a Twilio account at https://www.twilio.com/
2. Get your Account SID and Auth Token from the Twilio Console
3. Purchase a Twilio phone number with WhatsApp capabilities

### 2. WhatsApp Business API
1. Apply for WhatsApp Business API access through Twilio
2. Complete the business verification process
3. Set up your WhatsApp Business profile

## Configuration

### 1. Environment Variables
Add the following to your `.env` file:

```bash
# Twilio WhatsApp Business API
TWILIO_ACCOUNT_SID=your_account_sid_here
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886

# WhatsApp Configuration
WHATSAPP_ENABLED=true
WHATSAPP_WEBHOOK_URL=https://your-domain.com/api/whatsapp/webhook
WHATSAPP_MAX_FILE_SIZE=16777216
TEMP_DIR=./temp
```

### 2. Webhook Configuration
1. In Twilio Console, go to WhatsApp > Senders
2. Configure the webhook URL: `https://your-domain.com/api/whatsapp/webhook`
3. Enable webhook signature validation for security

## Features

### Supported Commands

#### 📁 File Management
- `LIST /folder` - List files in a folder
- `SEARCH keyword` - Search for files
- `UPLOAD /folder filename` - Upload file (attach to message)
- `DOWNLOAD /path/file.pdf` - Download a file
- `DELETE /path/file.pdf` - Delete a file
- `MOVE /source/file.pdf /dest/` - Move file
- `RENAME /path/old.pdf new.pdf` - Rename file

#### 📝 AI Features
- `SUMMARY /folder` - Generate AI summary of text files

#### ❓ Help
- `HELP` - Show available commands

### Supported File Types
- PDF documents (`.pdf`)
- Images (`.jpg`, `.png`)
- Text files (`.txt`)
- Microsoft Word (`.doc`, `.docx`)
- Microsoft Excel (`.xls`, `.xlsx`)

## Usage Examples

### Upload a File
1. Attach a file to your WhatsApp message
2. Send: `UPLOAD /Documents contract.pdf`
3. The bot will download and save the file to Google Drive

### List Files
Send: `LIST /Legal_Cases`
Response: Formatted list of all files in the folder

### Search Files
Send: `SEARCH contract agreement`
Response: List of files containing the keywords

### Download File
Send: `DOWNLOAD /Documents/report.pdf`
Response: The bot will send the file back via WhatsApp

## Architecture

### Components

1. **TwilioWhatsAppService**
   - Handles Twilio API integration
   - Manages message sending/receiving
   - Downloads media files
   - Validates webhook signatures

2. **WhatsAppCommandParser**
   - Parses WhatsApp messages
   - Validates command syntax
   - Handles media attachments
   - Provides error messages

3. **WhatsAppDriveExecutor**
   - Executes drive operations
   - Manages command routing
   - Formats responses for WhatsApp
   - Logs all operations

### Security

- **Webhook Validation**: Verifies Twilio signatures
- **Rate Limiting**: Prevents abuse (configurable)
- **File Size Limits**: Restricts upload sizes
- **Access Control**: Phone number whitelist support
- **Audit Logging**: All commands are logged

## Deployment

### Development
```bash
# Install dependencies
pip install -r requirements.txt

# Set up environment
cp .env.example .env
# Edit .env with your credentials

# Run the server
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

### Production
1. Deploy to a server with HTTPS
2. Update webhook URL in Twilio Console
3. Configure proper logging and monitoring
4. Set up rate limiting and security measures

## Monitoring

### Logs
- All WhatsApp interactions are logged
- Command execution results stored in database
- Error tracking with detailed stack traces

### Database Tables
- `drive_command_logs`: Command execution history
- WhatsApp message metadata and responses

## Troubleshooting

### Common Issues

1. **Webhook not receiving messages**
   - Check webhook URL is publicly accessible
   - Verify HTTPS certificate is valid
   - Confirm webhook is configured in Twilio Console

2. **Authentication errors**
   - Verify Account SID and Auth Token
   - Check webhook signature validation
   - Ensure WhatsApp number is correct format

3. **File upload failures**
   - Check file size limits
   - Verify supported file types
   - Ensure Google Drive permissions

4. **Command not recognized**
   - Commands are case-insensitive
   - Check command syntax in help message
   - Verify parser configuration

### Debug Mode
Enable detailed logging in development:
```bash
DEBUG=true
```

## API Reference

### Webhook Endpoint
`POST /api/whatsapp/webhook`

Receives Twilio webhook data and processes WhatsApp messages.

#### Request Format (Twilio)
```
From: whatsapp:+1234567890
Body: LIST /Documents
MediaUrl0: https://...  (optional)
MediaContentType0: application/pdf  (optional)
MessageSid: SM1234567890
```

#### Response Format
```json
{
  "status": "success",
  "message": "Command processed successfully",
  "command": "LIST",
  "message_sid": "SM1234567890"
}
```

### Error Handling
- Invalid commands return help messages
- System errors send user-friendly error messages
- All errors are logged for debugging

## Support

For technical support:
1. Check application logs
2. Verify Twilio Console for webhook logs
3. Review database command logs
4. Test with simple commands first

## Future Enhancements

- Voice message transcription
- Multi-language support
- Advanced file preview
- Batch operations
- Scheduled commands
- User preferences and settings