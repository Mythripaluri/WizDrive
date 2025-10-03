# WizDrive - WhatsApp-Driven Google Drive Assistant

A comprehensive WhatsApp-based Google Drive management system with AI-powered document analysis and n8n workflow automation.

## 🌟 Overview

WizDrive enables users to interact with their Google Drive through WhatsApp messages, providing seamless file management, AI-powered document summarization, and automated workflows. Built with FastAPI backend and modern web technologies.

## ✨ Features

### 📱 WhatsApp Commands
- **LIST** `/FolderName` → Lists files in folder
- **DELETE** `/FolderName/file.pdf` → Deletes file
- **MOVE** `/FolderName/file.pdf /Archive` → Moves file
- **SUMMARY** `/FolderName` → AI-powered folder content summary
- **RENAME** `file.pdf NewFileName.pdf` → Renames a file
- **UPLOAD** flow → Upload files with folder specification
- **SEARCH** `keyword` → Search files by content/name
- **DOWNLOAD** `/path/to/file.pdf` → Download files

### 🔐 Google Drive Integration
- **OAuth2 Authentication** → Secure, scoped access to user's Drive
- **Full CRUD Operations** → Read, write, delete, move, rename, upload
- **Folder Navigation** → Hierarchical path-based file access
- **Media Support** → Handle images, PDFs, documents, spreadsheets

### 🤖 AI-Powered Features
- **Document Summarization** → GPT/Claude integration for PDF, Word, TXT analysis
- **Folder Analysis** → Intelligent overview of folder contents
- **Content Extraction** → OCR support for scanned documents
- **Legal Document Processing** → Specialized analysis for court documents

### ⚡ Automation & Workflows
- **n8n Integration** → Automated notifications and document backup
- **Twilio WhatsApp** → Production-ready messaging service
- **Calendar Integration** → Google Calendar sync for important dates
- **Health Monitoring** → System status and performance tracking

## 🎭 Mock Data Demo Ready

**Get started immediately without any API keys!** This application uses intelligent mock data to demonstrate all features:

- 📱 **WhatsApp Commands**: All 8 commands work with simulated responses
- 📁 **Drive Operations**: Mock file listings, uploads, moves, deletes
- 🤖 **AI Summaries**: Pre-generated document analysis samples
- � **Workflows**: Simulated n8n automation responses
- 🎨 **Full UI**: Complete React interface with all functionality

Perfect for testing, development, and demonstration purposes!

## �🚀 Quick Start

### Prerequisites

**For Mock Data Demo (No API keys needed):**
- Python 3.8+
- Node.js 16+

**For Real Functionality:**
- All above, plus:
- Google API credentials (OAuth2)
- Twilio WhatsApp Business API account
- OpenAI/Anthropic API keys (optional, for AI features)
- Docker (optional, for n8n workflows)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Mythripaluri/WizDrive.git
   cd WizDrive
   ```

2. **Backend Setup**
   ```bash
   cd backend
   chmod +x setup.sh
   ./setup.sh
   ```

3. **Environment Configuration**
   ```bash
   cp .env.example .env
   # Edit .env with your API keys and credentials
   ```

4. **Start the Backend Server**
   ```bash
   python main.py
   ```

5. **Frontend Setup** (Optional)
   ```bash
   cd ../
   npm install
   npm run dev
   ```

### Configuration

## 🎭 Mock Data Implementation

**This application uses mock data by default** to allow testing and demonstration without requiring API keys or credentials. Here's what works with mock data:

- ✅ WhatsApp command parsing and responses
- ✅ Google Drive file listings (simulated)
- ✅ AI document summaries (pre-generated samples)
- ✅ File operations (simulated success responses)
- ✅ Full UI and navigation testing

## 🔑 Required for Real Data

To enable actual functionality, you'll need the following API credentials:

### Essential (Core Functionality):
```env
# Google Drive API - Required for real file operations
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
GOOGLE_REDIRECT_URI=http://localhost:8000/api/integrations/google/callback

# Twilio WhatsApp - Required for actual WhatsApp integration
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+1234567890
```

### Optional (Enhanced Features):
```env
# AI Services - For real document summarization
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_anthropic_key
AI_ENABLED=true

# n8n Workflows - For workflow automation
N8N_BASE_URL=http://localhost:5678
N8N_API_KEY=your_n8n_api_key
```

### Environment Setup

Create a `.env` file in the backend directory with the following variables:

```env
# Database (Always required)
DATABASE_URL=sqlite:///./court_tracker.db

# Google APIs (Required for real Drive functionality)
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
GOOGLE_REDIRECT_URI=http://localhost:8000/api/integrations/google/callback
GOOGLE_CLIENT_CONFIG={"client_id":"...","client_secret":"..."}

# Twilio WhatsApp (Required for real WhatsApp integration)
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+1234567890

# AI Services (Optional - will use mock summaries if not provided)
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_anthropic_key
AI_ENABLED=true

# n8n Workflows (Optional - workflow automation)
N8N_BASE_URL=http://localhost:5678
N8N_API_KEY=your_n8n_api_key
```

### 🚀 Development vs Production Mode

**Development Mode (Default)**: 
- Uses mock data for all services
- No API keys required
- Perfect for testing UI and logic
- All commands return simulated responses

**Production Mode**: 
- Requires Google Drive and Twilio credentials
- Real file operations and WhatsApp integration
- Optional AI services for enhanced functionality
- Full automation with n8n workflows

## 📖 Usage

### WhatsApp Commands

Send any of these commands to your WhatsApp Business number:

```
📁 LIST /Documents
   Lists all files in Documents folder

🔍 SEARCH contract agreement
   Searches for files containing "contract agreement"

⬇️ DOWNLOAD /Documents/report.pdf
   Downloads the specified file

⬆️ UPLOAD /Documents contract.pdf
   Uploads attached file to Documents folder

🗑️ DELETE /Documents/old_file.pdf
   Deletes the specified file

📦 MOVE /Downloads/file.pdf /Archive/
   Moves file to Archive folder

✏️ RENAME /Documents/old.pdf new_report.pdf
   Renames the file

📝 SUMMARY /Legal_Documents
   AI-generated summary of folder contents

❓ HELP
   Shows all available commands
```

### API Endpoints

The backend provides RESTful APIs:

- **WhatsApp Webhook**: `POST /api/whatsapp/webhook`
- **Drive Operations**: `GET|POST|PUT|DELETE /api/drive/*`
- **n8n Integration**: `GET|POST /api/n8n/*`
- **Health Check**: `GET /api/health`

## 🏗️ Architecture

```
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── routers/        # API route handlers
│   │   ├── services/       # Business logic services
│   │   ├── schemas.py      # Pydantic models
│   │   ├── database.py     # Database configuration
│   │   └── config.py       # Application settings
│   ├── static/             # Static file storage
│   ├── requirements.txt    # Python dependencies
│   └── main.py            # Application entry point
├── src/                    # React frontend (optional)
├── public/                 # Static assets
├── n8n_workflows.json     # Automation workflows
└── README.md              # Project documentation
```

## 🔧 n8n Workflows

The project includes pre-configured n8n workflows for:

1. **Court Update Notifications** → WhatsApp alerts for case status changes
2. **Document Backup System** → Automated Google Drive backup
3. **Calendar Integration** → Automatic hearing date reminders
4. **Daily Automation Suite** → Scheduled reports and notifications
5. **System Monitoring** → Health checks and error alerts

### Setup n8n

```bash
cd backend
python n8n_setup.py
```

Access n8n at `http://localhost:5678` with default credentials:
- Username: `admin`
- Password: `casedrive2024`

## 🤖 AI Integration

### Supported AI Models
- **OpenAI GPT-4/3.5** → Advanced text analysis and summarization
- **Anthropic Claude** → Alternative AI provider
- **OCR Processing** → Tesseract for scanned documents

### Document Types Supported
- PDF documents (text and scanned)
- Microsoft Word (.docx, .doc)
- Plain text files (.txt)
- Images with text (JPG, PNG)
- Google Docs and Sheets

## 🔒 Security

- **OAuth2 Authentication** → Secure Google API access
- **Webhook Validation** → Twilio signature verification
- **Environment Variables** → Sensitive data protection
- **Scoped Permissions** → Minimal required access rights

## 🧪 Testing

Run the comprehensive test suite:

```bash
cd backend
python -m pytest tests/
```

Test individual components:
```bash
# Test WhatsApp integration
python test_whatsapp_integration.py

# Test Google Drive operations
python test_drive_service.py

# Test AI services
python test_ai_service.py
```

## 📝 API Documentation

Start the server and visit:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check the `/backend/README.md` for detailed backend setup
- **Issues**: Report bugs on [GitHub Issues](https://github.com/Mythripaluri/WizDrive/issues)
- **Discussions**: Join [GitHub Discussions](https://github.com/Mythripaluri/WizDrive/discussions)

## 🎯 Project Status

- ✅ WhatsApp command processing (Mock data ready)
- ✅ Google Drive OAuth2 integration (Mock data ready)
- ✅ AI document summarization (Mock data ready)
- ✅ n8n workflow automation (Mock data ready)
- ✅ Production-ready deployment structure
- 🎭 **Currently using mock data for demonstration**
- 🔑 **Add API credentials for real functionality**
- 🔄 Continuous improvements

### Implementation Completeness
- **Task 2 Requirements**: 100% Complete ✅
- **All 8 WhatsApp Commands**: Implemented ✅
- **Google Drive Integration**: Fully implemented ✅
- **AI Document Processing**: Multi-provider support ✅
- **n8n Workflow Automation**: Complete with templates ✅
- **Frontend Interface**: Full React app with all features ✅

---

**Built with ❤️ by [Mythripaluri](https://github.com/Mythripaluri)**