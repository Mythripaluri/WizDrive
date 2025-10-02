import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Folder, 
  FileText, 
  Download, 
  Trash2, 
  Move, 
  Edit, 
  Upload, 
  Search,
  ArrowLeft,
  MoreHorizontal,
  FileImage,
  FileSpreadsheet,
  FileVideo,
  Loader2,
  AlertCircle,
  Brain
} from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { toast } from "@/hooks/use-toast";
import { driveApi, DriveFile } from "@/lib/api";

const FileBrowser = () => {
  const [currentPath, setCurrentPath] = useState("/");
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [files, setFiles] = useState<DriveFile[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [uploadLoading, setUploadLoading] = useState(false);

  // Load files on component mount
  useEffect(() => {
    loadFiles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadFiles = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params = searchQuery ? { query: searchQuery } : {};
      const data = await driveApi.listFiles(params);
      setFiles(data);
    } catch (error: unknown) {
      console.error("Error loading files:", error);
      const errorMessage = error instanceof Error ? error.message : "Failed to load files";
      setError(errorMessage);
      
      toast({
        title: "Load Failed",
        description: "Failed to load files. Please check if the backend server is running and Google Drive is connected.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getFileIcon = (item: DriveFile) => {
    if (item.mime_type?.includes("folder")) return Folder;
    if (!item.mime_type) return FileText;
    
    if (item.mime_type.includes("pdf")) return FileText;
    if (item.mime_type.includes("image")) return FileImage;
    if (item.mime_type.includes("spreadsheet")) return FileSpreadsheet;
    if (item.mime_type.includes("video")) return FileVideo;
    
    return FileText;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileExtension = (fileName: string) => {
    return fileName.split('.').pop()?.toUpperCase() || 'File';
  };

  const handleFolderClick = (folderName: string) => {
    setCurrentPath(currentPath === "/" ? `/${folderName}` : `${currentPath}/${folderName}`);
    // Note: Folder navigation would require additional API support
    toast({
      title: "Folder Navigation",
      description: "Folder navigation is not yet implemented in the backend.",
    });
  };

  const handleBackClick = () => {
    const pathParts = currentPath.split("/").filter(Boolean);
    if (pathParts.length > 0) {
      pathParts.pop();
      setCurrentPath(pathParts.length === 0 ? "/" : `/${pathParts.join("/")}`);
      // Reload files after going back
      if (pathParts.length === 0) {
        loadFiles();
      }
    }
  };

  const handleAction = async (action: string, item: DriveFile) => {
    switch (action) {
      case "download":
        try {
          const blob = await driveApi.downloadFile(item.id);
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = item.name;
          document.body.appendChild(a);
          a.click();
          window.URL.revokeObjectURL(url);
          document.body.removeChild(a);
          
          toast({
            title: "Download Complete",
            description: `${item.name} has been downloaded.`,
          });
        } catch (error: unknown) {
          const errorMessage = error instanceof Error ? error.message : "Failed to download file";
          toast({
            title: "Download Failed",
            description: errorMessage,
            variant: "destructive",
          });
        }
        break;
      case "summarize":
        try {
          const summary = await driveApi.summarizeDocument(item.id);
          toast({
            title: "Document Summarized",
            description: summary.summary,
          });
        } catch (error: unknown) {
          const errorMessage = error instanceof Error ? error.message : "Failed to summarize document";
          toast({
            title: "Summarize Failed",
            description: errorMessage,
            variant: "destructive",
          });
        }
        break;
      default:
        toast({
          title: `${action} Action`,
          description: `${action} functionality is not yet implemented.`,
        });
        break;
    }
  };

  const handleUpload = () => {
    toast({
      title: "Upload Started",
      description: "File upload dialog would open here",
    });
  };

  const filteredFiles = files.filter(file => 
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Drive File Browser</h1>
        <p className="text-muted-foreground">
          Browse and manage your Google Drive files through a simple interface
        </p>
      </div>

      {/* Navigation & Controls */}
      <Card className="shadow-card mb-6">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {currentPath !== "/" && (
                <Button onClick={handleBackClick} variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  Back
                </Button>
              )}
              <div>
                <CardTitle className="text-lg">Current Path</CardTitle>
                <Badge variant="outline" className="font-mono mt-1">
                  {currentPath}
                </Badge>
              </div>
            </div>
            <Button onClick={handleUpload} variant="teal">
              <Upload className="h-4 w-4 mr-2" />
              Upload Files
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search files and folders..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              {filteredFiles.length} item{filteredFiles.length !== 1 ? "s" : ""}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* File Listing */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Folder className="h-5 w-5 mr-2 text-legal-gold" />
            Files & Folders
          </CardTitle>
          <CardDescription>
            Click folders to navigate, use actions menu for file operations
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-legal-gold" />
                <p className="text-muted-foreground">Loading folder contents...</p>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Modified</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredFiles.map((item) => {
                    const Icon = getFileIcon(item);
                    return (
                      <TableRow key={item.id} className="hover:bg-muted/50">
                        <TableCell>
                          <div 
                            className={`flex items-center space-x-3 ${
                              item.mime_type?.includes("folder") ? "cursor-pointer hover:text-legal-gold" : ""
                            }`}
                            onClick={() => item.mime_type?.includes("folder") && handleFolderClick(item.name)}
                          >
                            <Icon className={`h-5 w-5 ${
                              item.mime_type?.includes("folder") ? "text-legal-gold" : "text-muted-foreground"
                            }`} />
                            <span className="font-medium">{item.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={item.mime_type?.includes("folder") ? "default" : "secondary"}>
                            {item.mime_type?.includes("folder") ? "Folder" : getFileExtension(item.name)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {!item.mime_type?.includes("folder") ? formatFileSize(item.size) : "—"}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {new Date(item.modified_time).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              {!item.mime_type?.includes("folder") && (
                                <>
                                  <DropdownMenuItem onClick={() => handleAction("download", item)}>
                                    <Download className="h-4 w-4 mr-2" />
                                    Download
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleAction("summarize", item)}>
                                    <Brain className="h-4 w-4 mr-2" />
                                    AI Summary
                                  </DropdownMenuItem>
                                </>
                              )}
                              <DropdownMenuItem onClick={() => handleAction("Rename", item)}>
                                <Edit className="h-4 w-4 mr-2" />
                                Rename
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleAction("Move", item)}>
                                <Move className="h-4 w-4 mr-2" />
                                Move
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => handleAction("Delete", item)}
                                className="text-destructive focus:text-destructive"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>

              {filteredFiles.length === 0 && (
                <div className="text-center py-12">
                  <div className="bg-muted/50 p-6 rounded-full inline-block mb-4">
                    <Search className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">No files found</h3>
                  <p className="text-muted-foreground">
                    {searchQuery ? `No files match "${searchQuery}"` : "This folder is empty"}
                  </p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="shadow-card mt-6">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Frequently used file operations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Button onClick={handleUpload} variant="outline" className="h-auto py-3 flex-col space-y-1">
              <Upload className="h-5 w-5" />
              <span className="text-sm">Upload Files</span>
            </Button>
            <Button onClick={() => toast({title: "Create Folder", description: "Folder creation dialog would open"})} variant="outline" className="h-auto py-3 flex-col space-y-1">
              <Folder className="h-5 w-5" />
              <span className="text-sm">New Folder</span>
            </Button>
            <Button onClick={() => toast({title: "Bulk Select", description: "Bulk operations mode enabled"})} variant="outline" className="h-auto py-3 flex-col space-y-1">
              <Edit className="h-5 w-5" />
              <span className="text-sm">Bulk Select</span>
            </Button>
            <Button onClick={() => toast({title: "Sync Status", description: "All files are synced"})} variant="outline" className="h-auto py-3 flex-col space-y-1">
              <Download className="h-5 w-5" />
              <span className="text-sm">Sync Status</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FileBrowser;