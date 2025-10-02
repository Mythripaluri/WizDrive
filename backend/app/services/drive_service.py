from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import Flow
from google.auth.transport.requests import Request
from googleapiclient.discovery import build
from googleapiclient.http import MediaIoBaseDownload, MediaFileUpload
import io
import os
import json
from typing import List, Dict, Any, Optional
import requests
import httpx
import logging

from ..config import settings

logger = logging.getLogger(__name__)

class GoogleDriveService:
    """Service for interacting with Google Drive API with OAuth2 authentication"""
    
    def __init__(self, user_id: str = "default"):
        self.user_id = user_id
        self.credentials = None
        self.service = None
        self.scopes = [
            'https://www.googleapis.com/auth/drive',
            'https://www.googleapis.com/auth/drive.file'
        ]
        self._initialize_service()
    
    def _initialize_service(self):
        """Initialize Google Drive service with proper OAuth2 credentials"""
        try:
            # Load credentials from stored file or environment
            self.credentials = self._load_credentials()
            
            if self.credentials and self.credentials.valid:
                self.service = build('drive', 'v3', credentials=self.credentials)
                logger.info("Google Drive service initialized successfully")
            elif self.credentials and self.credentials.expired and self.credentials.refresh_token:
                self.credentials.refresh(Request())
                self.service = build('drive', 'v3', credentials=self.credentials)
                self._save_credentials()
                logger.info("Google Drive credentials refreshed successfully")
            else:
                logger.warning("Google Drive credentials not found or invalid")
                
        except Exception as e:
            logger.error(f"Failed to initialize Google Drive service: {e}")
    
    def _load_credentials(self) -> Optional[Credentials]:
        """Load OAuth2 credentials from file or environment"""
        try:
            # Try to load from credentials file
            creds_file = f"credentials_{self.user_id}.json"
            if os.path.exists(creds_file):
                with open(creds_file, 'r') as f:
                    cred_data = json.load(f)
                    return Credentials.from_authorized_user_info(cred_data, self.scopes)
            
            # Try to load from environment variables
            if settings.google_oauth_credentials:
                cred_data = json.loads(settings.google_oauth_credentials)
                return Credentials.from_authorized_user_info(cred_data, self.scopes)
                
        except Exception as e:
            logger.error(f"Error loading credentials: {e}")
        
        return None
    
    def _save_credentials(self):
        """Save OAuth2 credentials to file"""
        try:
            creds_file = f"credentials_{self.user_id}.json"
            with open(creds_file, 'w') as f:
                f.write(self.credentials.to_json())
        except Exception as e:
            logger.error(f"Error saving credentials: {e}")
    
    def get_auth_url(self) -> str:
        """Get OAuth2 authorization URL for user authentication"""
        try:
            if not settings.google_client_config:
                raise ValueError("Google client configuration not found")
            
            client_config = json.loads(settings.google_client_config)
            flow = Flow.from_client_config(
                client_config,
                scopes=self.scopes,
                redirect_uri=settings.google_redirect_uri
            )
            
            auth_url, _ = flow.authorization_url(
                access_type='offline',
                include_granted_scopes='true'
            )
            
            return auth_url
            
        except Exception as e:
            logger.error(f"Error generating auth URL: {e}")
            return ""
    
    def authenticate_with_code(self, auth_code: str) -> bool:
        """Complete OAuth2 flow with authorization code"""
        try:
            if not settings.google_client_config:
                raise ValueError("Google client configuration not found")
            
            client_config = json.loads(settings.google_client_config)
            flow = Flow.from_client_config(
                client_config,
                scopes=self.scopes,
                redirect_uri=settings.google_redirect_uri
            )
            
            flow.fetch_token(code=auth_code)
            self.credentials = flow.credentials
            self.service = build('drive', 'v3', credentials=self.credentials)
            self._save_credentials()
            
            logger.info("Google Drive authentication completed successfully")
            return True
            
        except Exception as e:
            logger.error(f"Authentication error: {e}")
            return False
    
    async def list_files(self, folder_path: str = "/", limit: int = 50) -> List[Dict[str, Any]]:
        """
        List files in Google Drive folder
        """
        try:
            if not self.service:
                logger.error("Google Drive service not initialized")
                return []
            
            # Get folder ID from path
            folder_id = await self._get_folder_id_by_path(folder_path)
            
            # Build query
            query = f"parents in '{folder_id}'" if folder_id else "parents in 'root'"
            query += " and trashed=false"
            
            # Execute API call
            results = self.service.files().list(
                q=query,
                pageSize=limit,
                fields="nextPageToken, files(id, name, mimeType, size, modifiedTime, webViewLink, parents)"
            ).execute()
            
            files = results.get('files', [])
            
            # Format response
            formatted_files = []
            for file in files:
                file_type = self._get_file_type_from_mime(file.get('mimeType', ''))
                formatted_files.append({
                    "id": file.get('id'),
                    "name": file.get('name'),
                    "type": file_type,
                    "size": int(file.get('size', 0)) if file.get('size') else None,
                    "modified_time": file.get('modifiedTime'),
                    "web_view_link": file.get('webViewLink'),
                    "mime_type": file.get('mimeType')
                })
            
            return formatted_files
            
        except Exception as e:
            logger.error(f"Error listing Drive files: {str(e)}")
            return []
    
    async def delete_file(self, file_path: str) -> bool:
        """
        Delete a file from Google Drive
        """
        try:
            if not self.service:
                logger.error("Google Drive service not initialized")
                return False
            
            # Get file ID from path
            file_id = await self._get_file_id_by_path(file_path)
            if not file_id:
                logger.error(f"File not found: {file_path}")
                return False
            
            # Delete the file
            self.service.files().delete(fileId=file_id).execute()
            logger.info(f"Successfully deleted file: {file_path}")
            return True
            
        except Exception as e:
            logger.error(f"Error deleting file: {str(e)}")
            return False
    
    async def move_file(self, source_path: str, dest_path: str) -> bool:
        """
        Move a file from source to destination folder
        """
        try:
            if not self.service:
                logger.error("Google Drive service not initialized")
                return False
            
            # Get file ID and current parent
            file_id = await self._get_file_id_by_path(source_path)
            if not file_id:
                logger.error(f"Source file not found: {source_path}")
                return False
            
            # Get destination folder ID
            dest_folder_id = await self._get_folder_id_by_path(dest_path)
            if not dest_folder_id:
                logger.error(f"Destination folder not found: {dest_path}")
                return False
            
            # Get current parents
            file_metadata = self.service.files().get(fileId=file_id, fields='parents').execute()
            previous_parents = ",".join(file_metadata.get('parents'))
            
            # Move the file
            self.service.files().update(
                fileId=file_id,
                addParents=dest_folder_id,
                removeParents=previous_parents,
                fields='id, parents'
            ).execute()
            
            logger.info(f"Successfully moved file from {source_path} to {dest_path}")
            return True
            
        except Exception as e:
            logger.error(f"Error moving file: {str(e)}")
            return False
    
    async def rename_file(self, file_path: str, new_name: str) -> bool:
        """
        Rename a file in Google Drive
        """
        try:
            if not self.service:
                logger.error("Google Drive service not initialized")
                return False
            
            # Get file ID
            file_id = await self._get_file_id_by_path(file_path)
            if not file_id:
                logger.error(f"File not found: {file_path}")
                return False
            
            # Update file name
            file_metadata = {'name': new_name}
            self.service.files().update(fileId=file_id, body=file_metadata).execute()
            
            logger.info(f"Successfully renamed file {file_path} to {new_name}")
            return True
            
        except Exception as e:
            logger.error(f"Error renaming file: {str(e)}")
            return False
    
    async def upload_file(self, file_content: bytes, filename: str, folder_path: str = "/", mime_type: str = None) -> Optional[str]:
        """
        Upload a file to Google Drive
        """
        try:
            if not self.service:
                logger.error("Google Drive service not initialized")
                return None
            
            # Get folder ID
            folder_id = await self._get_folder_id_by_path(folder_path)
            if not folder_id:
                folder_id = 'root'  # Use root if folder not found
            
            # Create file metadata
            file_metadata = {
                'name': filename,
                'parents': [folder_id]
            }
            
            # Create media upload
            media = MediaIoBaseUpload(
                io.BytesIO(file_content),
                mimetype=mime_type or 'application/octet-stream'
            )
            
            # Upload file
            file = self.service.files().create(
                body=file_metadata,
                media_body=media,
                fields='id'
            ).execute()
            
            file_id = file.get('id')
            logger.info(f"Successfully uploaded file {filename} to {folder_path}")
            return file_id
            
        except Exception as e:
            logger.error(f"Error uploading file: {str(e)}")
            return None 
        filename: str, 
        content: bytes, 
        content_type: str = None
    ) -> bool:
        """
        Upload a file to Google Drive
        """
        try:
            # TODO: Implement actual Google Drive upload
            # 1. Create file metadata
            # 2. Create MediaFileUpload from content
            # 3. Upload using API: self.service.files().create()
            
            print(f"Mock: Uploading {filename} to {folder_path}")
            return True
            
        except Exception as e:
            print(f"Error uploading file: {str(e)}")
            return False
    
    async def download_file_content(self, file_id: str) -> Optional[str]:
        """
        Download file content as text for AI processing
        """
        try:
            # TODO: Implement actual Google Drive download
            # 1. Check if file is text-based (pdf, doc, txt)
            # 2. Download file content
            # 3. Extract text (use PyPDF2 for PDFs, python-docx for Word docs)
            # 4. Return extracted text
            
            # Mock response
            mock_content = f"This is mock content for file {file_id}. In actual implementation, this would contain the extracted text from the file."
            return mock_content
            
        except Exception as e:
            print(f"Error downloading file content: {str(e)}")
            return None
    
    async def get_file_details(self, file_id: str) -> Dict[str, Any]:
        """
        Get file details by ID
        """
        try:
            # TODO: Implement actual Google Drive file details
            # self.service.files().get(fileId=file_id, fields="*").execute()
            
            return {
                "id": file_id,
                "name": "Sample File.pdf",
                "type": "pdf",
                "size": 1024000,
                "modified_time": "2024-01-15T10:30:00Z"
            }
            
        except Exception as e:
            print(f"Error getting file details: {str(e)}")
            return {}
    
    async def search_files(self, query: str, limit: int = 20) -> List[Dict[str, Any]]:
        """
        Search files in Google Drive
        """
        try:
            if not self.service:
                logger.error("Google Drive service not initialized")
                return []
            
            # Build search query
            search_query = f"name contains '{query}' and trashed=false"
            
            # Execute search
            results = self.service.files().list(
                q=search_query,
                pageSize=limit,
                fields="files(id, name, mimeType, size, modifiedTime, webViewLink)"
            ).execute()
            
            files = results.get('files', [])
            
            # Format results
            formatted_files = []
            for file in files:
                file_type = self._get_file_type_from_mime(file.get('mimeType', ''))
                formatted_files.append({
                    "id": file.get('id'),
                    "name": file.get('name'),
                    "type": file_type,
                    "size": int(file.get('size', 0)) if file.get('size') else None,
                    "modified_time": file.get('modifiedTime'),
                    "web_view_link": file.get('webViewLink'),
                    "mime_type": file.get('mimeType')
                })
            
            return formatted_files
            
        except Exception as e:
            logger.error(f"Error searching files: {str(e)}")
            return []
    
    async def download_media(self, media_url: str) -> Optional[bytes]:
        """
        Download media file from WhatsApp/Twilio URL
        """
        try:
            async with httpx.AsyncClient() as client:
                response = await client.get(media_url)
                response.raise_for_status()
                return response.content
                
        except Exception as e:
            print(f"Error downloading media: {str(e)}")
            return None
    
    async def _get_folder_id_by_path(self, folder_path: str) -> Optional[str]:
        """
        Get folder ID by path (helper method)
        """
        try:
            if not self.service:
                return None
                
            if folder_path == "/" or folder_path == "":
                return 'root'
            
            # Remove leading slash and split path
            path_parts = folder_path.strip('/').split('/')
            current_parent = 'root'
            
            # Traverse path
            for folder_name in path_parts:
                query = f"name='{folder_name}' and mimeType='application/vnd.google-apps.folder' and parents in '{current_parent}' and trashed=false"
                results = self.service.files().list(q=query, fields="files(id)").execute()
                folders = results.get('files', [])
                
                if not folders:
                    logger.error(f"Folder not found: {folder_name}")
                    return None
                
                current_parent = folders[0]['id']
            
            return current_parent
            
        except Exception as e:
            logger.error(f"Error resolving folder path: {e}")
            return None
    
    async def _get_file_id_by_path(self, file_path: str) -> Optional[str]:
        """
        Get file ID by path (helper method)
        """
        try:
            if not self.service:
                return None
            
            # Split path into folder and filename
            if '/' in file_path:
                folder_path = '/'.join(file_path.split('/')[:-1])
                filename = file_path.split('/')[-1]
            else:
                folder_path = '/'
                filename = file_path
            
            # Get parent folder ID
            parent_id = await self._get_folder_id_by_path(folder_path)
            if not parent_id:
                return None
            
            # Search for file in parent folder
            query = f"name='{filename}' and parents in '{parent_id}' and trashed=false"
            results = self.service.files().list(q=query, fields="files(id)").execute()
            files = results.get('files', [])
            
            if files:
                return files[0]['id']
            
            return None
            
        except Exception as e:
            logger.error(f"Error resolving file path: {e}")
            return None
    
    def _get_file_type_from_mime(self, mime_type: str) -> str:
        """Convert MIME type to file type"""
        mime_type_map = {
            'application/pdf': 'pdf',
            'application/msword': 'doc',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
            'application/vnd.ms-excel': 'xls',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
            'text/plain': 'txt',
            'image/jpeg': 'jpg',
            'image/png': 'png',
            'application/vnd.google-apps.folder': 'folder',
            'application/vnd.google-apps.document': 'gdoc',
            'application/vnd.google-apps.spreadsheet': 'gsheet',
            'application/vnd.google-apps.presentation': 'gslide'
        }
        
        return mime_type_map.get(mime_type, 'unknown')