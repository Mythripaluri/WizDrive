"""
n8n Setup and Management Script
Complete setup and management tool for n8n workflow automation
"""

import asyncio
import json
import os
import subprocess
import sys
from pathlib import Path
from typing import Dict, Any, List
import logging

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class N8NSetupManager:
    """Complete n8n setup and management system"""
    
    def __init__(self, project_root: str = None):
        self.project_root = Path(project_root) if project_root else Path(__file__).parent.parent
        self.docker_compose_path = self.project_root / "docker-compose.n8n.yml"
        self.workflows_path = self.project_root / "n8n_workflows_complete.json"
        
    def create_docker_compose_file(self) -> bool:
        """Create Docker Compose file for n8n"""
        try:
            docker_compose_content = """version: '3.8'

services:
  n8n:
    image: n8nio/n8n:latest
    container_name: case-drive-buddy-n8n
    ports:
      - "5678:5678"
    environment:
      # Basic Authentication
      - N8N_BASIC_AUTH_ACTIVE=true
      - N8N_BASIC_AUTH_USER=admin
      - N8N_BASIC_AUTH_PASSWORD=casedrive2024
      
      # Webhook Configuration
      - WEBHOOK_URL=http://localhost:5678/
      - N8N_HOST=localhost
      - N8N_PORT=5678
      - N8N_PROTOCOL=http
      
      # Database Configuration (optional - uses SQLite by default)
      - DB_TYPE=sqlite
      - DB_SQLITE_DATABASE=/home/node/.n8n/database.sqlite
      
      # Security and Performance
      - N8N_SECURE_COOKIE=false
      - N8N_LOG_LEVEL=info
      - EXECUTIONS_DATA_PRUNE=true
      - EXECUTIONS_DATA_MAX_AGE=168
      
      # API Access
      - N8N_API_ENABLED=true
      - N8N_DISABLE_UI=false
      
      # Timezone
      - TZ=Asia/Kolkata
      
    volumes:
      # Persistent data
      - n8n_data:/home/node/.n8n
      
      # Docker socket for Docker operations (if needed)
      - /var/run/docker.sock:/var/run/docker.sock:ro
      
      # Workflow backups
      - ./n8n_backups:/backups
      
    networks:
      - case-drive-network
    
    restart: unless-stopped
    
    healthcheck:
      test: ["CMD", "wget", "--quiet", "--tries=1", "--spider", "http://localhost:5678/healthz"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 60s

  # Redis for n8n queue (optional but recommended for production)
  redis:
    image: redis:7-alpine
    container_name: case-drive-buddy-redis
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    networks:
      - case-drive-network
    restart: unless-stopped
    
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 30s
      timeout: 10s
      retries: 3

volumes:
  n8n_data:
    driver: local
  redis_data:
    driver: local

networks:
  case-drive-network:
    driver: bridge
    external: false
"""
            
            with open(self.docker_compose_path, 'w') as f:
                f.write(docker_compose_content)
            
            logger.info(f"Docker Compose file created at {self.docker_compose_path}")
            return True
            
        except Exception as e:
            logger.error(f"Error creating Docker Compose file: {e}")
            return False
    
    def create_n8n_environment_file(self) -> bool:
        """Create environment file for n8n configuration"""
        try:
            env_content = """# n8n Environment Configuration for Case Drive Buddy

# Basic Authentication
N8N_BASIC_AUTH_ACTIVE=true
N8N_BASIC_AUTH_USER=admin
N8N_BASIC_AUTH_PASSWORD=casedrive2024

# Webhook and Host Configuration
WEBHOOK_URL=http://localhost:5678/
N8N_HOST=localhost
N8N_PORT=5678
N8N_PROTOCOL=http

# API Configuration
N8N_API_ENABLED=true
N8N_DISABLE_UI=false

# Database Configuration
DB_TYPE=sqlite
DB_SQLITE_DATABASE=/home/node/.n8n/database.sqlite

# Execution Settings
EXECUTIONS_DATA_PRUNE=true
EXECUTIONS_DATA_MAX_AGE=168
EXECUTIONS_TIMEOUT=300
EXECUTIONS_TIMEOUT_MAX=3600

# Security
N8N_SECURE_COOKIE=false
N8N_SKIP_WEBHOOK_DEREGISTRATION_SHUTDOWN=true

# Logging
N8N_LOG_LEVEL=info
N8N_LOG_OUTPUT=console

# Timezone
TZ=Asia/Kolkata

# Custom Settings for Court Case Management
N8N_USER_MANAGEMENT_DISABLED=false
N8N_VERSION_NOTIFICATIONS_ENABLED=false
N8N_TEMPLATES_ENABLED=false

# Performance Settings
N8N_BINARY_DATA_TTL=1440
N8N_BINARY_DATA_MODE=filesystem

# External API Settings (to be configured)
# WHATSAPP_API_TOKEN=your_whatsapp_token
# GOOGLE_DRIVE_CLIENT_ID=your_google_drive_client_id
# GOOGLE_DRIVE_CLIENT_SECRET=your_google_drive_client_secret
# GOOGLE_CALENDAR_CLIENT_ID=your_google_calendar_client_id
# GOOGLE_CALENDAR_CLIENT_SECRET=your_google_calendar_client_secret
# SMTP_HOST=your_smtp_host
# SMTP_PORT=587
# SMTP_USER=your_smtp_user
# SMTP_PASS=your_smtp_password
"""
            
            env_path = self.project_root / ".env.n8n"
            with open(env_path, 'w') as f:
                f.write(env_content)
            
            logger.info(f"Environment file created at {env_path}")
            return True
            
        except Exception as e:
            logger.error(f"Error creating environment file: {e}")
            return False
    
    def start_n8n_service(self) -> bool:
        """Start n8n service using Docker Compose"""
        try:
            if not self.docker_compose_path.exists():
                logger.info("Docker Compose file not found, creating...")
                self.create_docker_compose_file()
            
            # Start the services
            cmd = ["docker-compose", "-f", str(self.docker_compose_path), "up", "-d"]
            result = subprocess.run(cmd, capture_output=True, text=True, cwd=self.project_root)
            
            if result.returncode == 0:
                logger.info("n8n service started successfully")
                logger.info("n8n will be available at: http://localhost:5678")
                logger.info("Default credentials: admin / casedrive2024")
                return True
            else:
                logger.error(f"Error starting n8n service: {result.stderr}")
                return False
                
        except Exception as e:
            logger.error(f"Error starting n8n service: {e}")
            return False
    
    def stop_n8n_service(self) -> bool:
        """Stop n8n service"""
        try:
            cmd = ["docker-compose", "-f", str(self.docker_compose_path), "down"]
            result = subprocess.run(cmd, capture_output=True, text=True, cwd=self.project_root)
            
            if result.returncode == 0:
                logger.info("n8n service stopped successfully")
                return True
            else:
                logger.error(f"Error stopping n8n service: {result.stderr}")
                return False
                
        except Exception as e:
            logger.error(f"Error stopping n8n service: {e}")
            return False
    
    def check_service_status(self) -> Dict[str, Any]:
        """Check n8n service status"""
        try:
            # Check if containers are running
            cmd = ["docker-compose", "-f", str(self.docker_compose_path), "ps"]
            result = subprocess.run(cmd, capture_output=True, text=True, cwd=self.project_root)
            
            if result.returncode == 0:
                running = "case-drive-buddy-n8n" in result.stdout and "Up" in result.stdout
                
                status = {
                    "service_running": running,
                    "docker_compose_output": result.stdout,
                    "n8n_url": "http://localhost:5678" if running else None,
                    "credentials": {
                        "username": "admin",
                        "password": "casedrive2024"
                    } if running else None
                }
                
                return status
            else:
                return {
                    "service_running": False,
                    "error": result.stderr
                }
                
        except Exception as e:
            logger.error(f"Error checking service status: {e}")
            return {
                "service_running": False,
                "error": str(e)
            }
    
    def backup_workflows(self) -> bool:
        """Backup n8n workflows"""
        try:
            # Create backup directory
            backup_dir = self.project_root / "n8n_backups"
            backup_dir.mkdir(exist_ok=True)
            
            # Get current timestamp
            from datetime import datetime
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            
            # Use n8n CLI to export workflows (if n8n is installed locally)
            # Or use Docker exec to run export command
            cmd = [
                "docker", "exec", "case-drive-buddy-n8n", 
                "n8n", "export:workflow", "--all", 
                f"/backups/workflows_backup_{timestamp}.json"
            ]
            
            result = subprocess.run(cmd, capture_output=True, text=True)
            
            if result.returncode == 0:
                logger.info(f"Workflows backed up successfully to n8n_backups/workflows_backup_{timestamp}.json")
                return True
            else:
                logger.warning(f"Docker export failed: {result.stderr}")
                # Fallback: copy our local workflow files
                import shutil
                if self.workflows_path.exists():
                    backup_file = backup_dir / f"workflows_backup_{timestamp}.json"
                    shutil.copy2(self.workflows_path, backup_file)
                    logger.info(f"Local workflows backed up to {backup_file}")
                    return True
                return False
                
        except Exception as e:
            logger.error(f"Error backing up workflows: {e}")
            return False
    
    def deploy_workflows(self) -> bool:
        """Deploy workflows to n8n instance"""
        try:
            if not self.workflows_path.exists():
                logger.error(f"Workflows file not found at {self.workflows_path}")
                return False
            
            # Load workflows
            with open(self.workflows_path, 'r') as f:
                workflows = json.load(f)
            
            logger.info(f"Found {len(workflows)} workflows to deploy")
            
            # Import workflows using n8n CLI
            cmd = [
                "docker", "exec", "case-drive-buddy-n8n",
                "n8n", "import:workflow", 
                f"/home/node/.n8n/workflows_complete.json"
            ]
            
            # First, copy workflow file to container
            copy_cmd = [
                "docker", "cp", str(self.workflows_path),
                "case-drive-buddy-n8n:/home/node/.n8n/workflows_complete.json"
            ]
            
            copy_result = subprocess.run(copy_cmd, capture_output=True, text=True)
            
            if copy_result.returncode == 0:
                # Now import the workflows
                import_result = subprocess.run(cmd, capture_output=True, text=True)
                
                if import_result.returncode == 0:
                    logger.info("Workflows deployed successfully")
                    return True
                else:
                    logger.error(f"Error importing workflows: {import_result.stderr}")
                    return False
            else:
                logger.error(f"Error copying workflow file: {copy_result.stderr}")
                return False
                
        except Exception as e:
            logger.error(f"Error deploying workflows: {e}")
            return False
    
    def create_credentials_template(self) -> bool:
        """Create credentials template file for n8n"""
        try:
            credentials_template = {
                "credentials": {
                    "whatsappApi": {
                        "name": "WhatsApp Business API",
                        "type": "httpHeaderAuth",
                        "data": {
                            "name": "Authorization",
                            "value": "Bearer YOUR_WHATSAPP_API_TOKEN"
                        },
                        "notes": "Get token from WhatsApp Business API"
                    },
                    "googleDrive": {
                        "name": "Google Drive API",
                        "type": "googleDriveApi",
                        "data": {
                            "clientId": "YOUR_GOOGLE_DRIVE_CLIENT_ID",
                            "clientSecret": "YOUR_GOOGLE_DRIVE_CLIENT_SECRET",
                            "courtCasesFolderId": "YOUR_COURT_CASES_FOLDER_ID"
                        },
                        "notes": "Create Google Cloud Project and enable Drive API"
                    },
                    "googleCalendar": {
                        "name": "Google Calendar API",
                        "type": "googleCalendarApi",
                        "data": {
                            "clientId": "YOUR_GOOGLE_CALENDAR_CLIENT_ID",
                            "clientSecret": "YOUR_GOOGLE_CALENDAR_CLIENT_SECRET"
                        },
                        "notes": "Same Google Cloud Project as Drive API"
                    },
                    "smtp": {
                        "name": "SMTP Email",
                        "type": "smtp",
                        "data": {
                            "host": "smtp.gmail.com",
                            "port": 587,
                            "secure": False,
                            "user": "your-email@gmail.com",
                            "password": "your-app-password"
                        },
                        "notes": "Use Gmail App Password for authentication"
                    }
                },
                "setup_instructions": {
                    "whatsapp": [
                        "1. Sign up for WhatsApp Business API",
                        "2. Get API token from your provider",
                        "3. Add token to n8n credentials"
                    ],
                    "google_apis": [
                        "1. Go to Google Cloud Console",
                        "2. Create new project or select existing",
                        "3. Enable Google Drive API and Calendar API",
                        "4. Create OAuth 2.0 credentials",
                        "5. Add credentials to n8n"
                    ],
                    "email": [
                        "1. Enable 2-factor authentication on Gmail",
                        "2. Generate App Password",
                        "3. Use App Password in SMTP credentials"
                    ]
                }
            }
            
            credentials_file = self.project_root / "n8n_credentials_template.json"
            with open(credentials_file, 'w') as f:
                json.dump(credentials_template, f, indent=2)
            
            logger.info(f"Credentials template created at {credentials_file}")
            return True
            
        except Exception as e:
            logger.error(f"Error creating credentials template: {e}")
            return False
    
    def full_setup(self) -> bool:
        """Complete n8n setup process"""
        try:
            logger.info("Starting complete n8n setup...")
            
            # Step 1: Create configuration files
            logger.info("Step 1: Creating configuration files...")
            if not self.create_docker_compose_file():
                return False
            
            if not self.create_n8n_environment_file():
                return False
            
            if not self.create_credentials_template():
                return False
            
            # Step 2: Start n8n service
            logger.info("Step 2: Starting n8n service...")
            if not self.start_n8n_service():
                return False
            
            # Wait for service to be ready
            import time
            logger.info("Waiting for n8n service to be ready...")
            time.sleep(30)
            
            # Step 3: Check service status
            logger.info("Step 3: Checking service status...")
            status = self.check_service_status()
            
            if not status["service_running"]:
                logger.error("n8n service is not running properly")
                return False
            
            # Step 4: Deploy workflows (optional, might fail if credentials not set)
            logger.info("Step 4: Attempting to deploy workflows...")
            workflow_deployed = self.deploy_workflows()
            
            # Step 5: Create initial backup
            logger.info("Step 5: Creating initial backup...")
            self.backup_workflows()
            
            # Setup complete
            logger.info("\n" + "="*60)
            logger.info("n8n SETUP COMPLETE!")
            logger.info("="*60)
            logger.info(f"n8n URL: http://localhost:5678")
            logger.info(f"Username: admin")
            logger.info(f"Password: casedrive2024")
            logger.info("")
            logger.info("Next Steps:")
            logger.info("1. Open http://localhost:5678 in your browser")
            logger.info("2. Login with admin/casedrive2024")
            logger.info("3. Configure credentials using n8n_credentials_template.json")
            logger.info("4. Import/activate workflows if not automatically deployed")
            logger.info("5. Test webhook endpoints")
            logger.info("")
            logger.info("Configuration Files Created:")
            logger.info(f"- {self.docker_compose_path}")
            logger.info(f"- {self.project_root}/.env.n8n")
            logger.info(f"- {self.project_root}/n8n_credentials_template.json")
            logger.info("="*60)
            
            return True
            
        except Exception as e:
            logger.error(f"Error in full setup: {e}")
            return False

def main():
    """Main setup script"""
    if len(sys.argv) > 1:
        project_root = sys.argv[1]
    else:
        project_root = None
    
    setup_manager = N8NSetupManager(project_root)
    
    if len(sys.argv) > 2:
        command = sys.argv[2]
        
        if command == "start":
            setup_manager.start_n8n_service()
        elif command == "stop":
            setup_manager.stop_n8n_service()
        elif command == "status":
            status = setup_manager.check_service_status()
            print(json.dumps(status, indent=2))
        elif command == "backup":
            setup_manager.backup_workflows()
        elif command == "deploy":
            setup_manager.deploy_workflows()
        elif command == "full":
            setup_manager.full_setup()
        else:
            print("Available commands: start, stop, status, backup, deploy, full")
    else:
        # Default: full setup
        setup_manager.full_setup()

if __name__ == "__main__":
    main()