import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  MessageSquare, 
  List, 
  Trash2, 
  Move, 
  FileText, 
  Edit, 
  Upload, 
  Copy, 
  ExternalLink,
  Phone
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

const WhatsAppCommands = () => {
  const commands = [
    {
      command: "LIST /FolderName",
      description: "Lists all files in the specified folder",
      example: "LIST /CourtDocuments",
      response: "Found 5 files:\n• Judgment_ABC_vs_XYZ.pdf\n• Evidence_Document.pdf\n• Witness_Statement.docx\n• Court_Order.pdf\n• Case_Summary.txt",
      icon: List,
      category: "Browse"
    },
    {
      command: "DELETE /FolderName/file.pdf",
      description: "Deletes the specified file from Google Drive",
      example: "DELETE /Archive/old_document.pdf",
      response: "✅ File 'old_document.pdf' has been successfully deleted from /Archive folder.",
      icon: Trash2,
      category: "Manage"
    },
    {
      command: "MOVE /Source/file.pdf /Destination",
      description: "Moves a file from one folder to another",
      example: "MOVE /CourtDocuments/judgment.pdf /Archive",
      response: "✅ File 'judgment.pdf' moved from /CourtDocuments to /Archive successfully.",
      icon: Move,
      category: "Manage"
    },
    {
      command: "SUMMARY /FolderName",
      description: "Provides AI-generated summary of documents in folder",
      example: "SUMMARY /CaseFiles",
      response: "📄 Folder Summary for /CaseFiles:\n• Total: 12 documents\n• Recent: 3 files added this week\n• Types: 8 PDFs, 3 DOCX, 1 TXT\n• Key documents: Judgment, Evidence, Witness statements",
      icon: FileText,
      category: "Analyze"
    },
    {
      command: "RENAME file.pdf NewFileName.pdf",
      description: "Renames a file in the current working directory",
      example: "RENAME case_doc.pdf Case_ABC_vs_XYZ_Final.pdf",
      response: "✅ File renamed successfully from 'case_doc.pdf' to 'Case_ABC_vs_XYZ_Final.pdf'.",
      icon: Edit,
      category: "Manage"
    },
    {
      command: "UPLOAD /FolderName new_file.pdf",
      description: "Initiates file upload process to specified folder",
      example: "UPLOAD /CourtDocuments new_judgment.pdf",
      response: "📤 Upload link generated for /CourtDocuments\n🔗 Click here to upload: [Upload Link]\n⏰ Link expires in 10 minutes.",
      icon: Upload,
      category: "Add"
    }
  ];

  const handleCopyCommand = (command: string) => {
    navigator.clipboard.writeText(command);
    toast({
      title: "Command Copied",
      description: `"${command}" copied to clipboard`,
    });
  };

  const handleWhatsAppDemo = () => {
    toast({
      title: "Demo Mode",
      description: "This is a demo interface. Connect your WhatsApp number to use real commands.",
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Browse": return "bg-teal/10 text-teal";
      case "Manage": return "bg-legal-gold/10 text-legal-gold";
      case "Analyze": return "bg-primary/10 text-primary";
      case "Add": return "bg-success/10 text-success";
      default: return "bg-muted/10 text-muted-foreground";
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">WhatsApp Commands</h1>
        <p className="text-muted-foreground">
          Manage your Google Drive files using simple WhatsApp text commands
        </p>
      </div>

      {/* Setup Instructions */}
      <Card className="shadow-card mb-8 bg-gradient-to-r from-teal/5 to-legal-gold/5">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Phone className="h-5 w-5 mr-2 text-teal" />
            How to Get Started
          </CardTitle>
          <CardDescription>
            Connect your WhatsApp to start managing files with text commands
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="bg-teal/10 p-3 rounded-lg inline-block mb-2">
                <MessageSquare className="h-6 w-6 text-teal" />
              </div>
              <h3 className="font-semibold">1. Connect WhatsApp</h3>
              <p className="text-sm text-muted-foreground">Link your WhatsApp number to the system</p>
            </div>
            <div className="text-center">
              <div className="bg-legal-gold/10 p-3 rounded-lg inline-block mb-2">
                <ExternalLink className="h-6 w-6 text-legal-gold" />
              </div>
              <h3 className="font-semibold">2. Authorize Google Drive</h3>
              <p className="text-sm text-muted-foreground">Grant access to your Google Drive files</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 p-3 rounded-lg inline-block mb-2">
                <MessageSquare className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">3. Send Commands</h3>
              <p className="text-sm text-muted-foreground">Use text commands to manage your files</p>
            </div>
          </div>
          <div className="flex justify-center pt-4">
            <Button variant="teal" onClick={handleWhatsAppDemo}>
              <Phone className="h-4 w-4 mr-2" />
              Connect WhatsApp (Demo)
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Commands Table */}
      <Card className="shadow-card mb-8">
        <CardHeader>
          <CardTitle>Available Commands</CardTitle>
          <CardDescription>
            Complete list of WhatsApp commands for Google Drive management
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Command</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Example</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {commands.map((cmd, index) => {
                  const Icon = cmd.icon;
                  return (
                    <TableRow key={index}>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Icon className="h-4 w-4 text-muted-foreground" />
                          <code className="bg-muted px-2 py-1 rounded text-sm font-mono">
                            {cmd.command}
                          </code>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <p className="text-sm">{cmd.description}</p>
                      </TableCell>
                      <TableCell>
                        <Badge className={getCategoryColor(cmd.category)}>
                          {cmd.category}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <code className="text-xs bg-muted/50 px-2 py-1 rounded">
                          {cmd.example}
                        </code>
                      </TableCell>
                      <TableCell>
                        <Button
                          onClick={() => handleCopyCommand(cmd.command)}
                          variant="ghost"
                          size="sm"
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Command Examples */}
      <div className="grid md:grid-cols-2 gap-6">
        {commands.slice(0, 4).map((cmd, index) => {
          const Icon = cmd.icon;
          return (
            <Card key={index} className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Icon className="h-5 w-5 mr-2 text-legal-gold" />
                  {cmd.command.split(" ")[0]} Command
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Example Input:</Label>
                  <code className="block bg-muted p-3 rounded text-sm mt-1">
                    {cmd.example}
                  </code>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Expected Response:</Label>
                  <div className="bg-teal/5 p-3 rounded mt-1 border border-teal/20">
                    <pre className="text-sm whitespace-pre-wrap text-foreground">
                      {cmd.response}
                    </pre>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Tips & Best Practices */}
      <Card className="shadow-card mt-8">
        <CardHeader>
          <CardTitle>Tips & Best Practices</CardTitle>
          <CardDescription>
            Get the most out of your WhatsApp Google Drive integration
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Command Tips</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <span className="w-1 h-1 bg-legal-gold rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  Use forward slashes (/) to specify folder paths
                </li>
                <li className="flex items-start">
                  <span className="w-1 h-1 bg-legal-gold rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  Commands are case-insensitive for convenience
                </li>
                <li className="flex items-start">
                  <span className="w-1 h-1 bg-legal-gold rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  Include file extensions in file names
                </li>
                <li className="flex items-start">
                  <span className="w-1 h-1 bg-legal-gold rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  Use quotes for file names with spaces
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Security Notes</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <span className="w-1 h-1 bg-teal rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  Only your authorized WhatsApp number can access files
                </li>
                <li className="flex items-start">
                  <span className="w-1 h-1 bg-teal rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  Upload links expire after 10 minutes for security
                </li>
                <li className="flex items-start">
                  <span className="w-1 h-1 bg-teal rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  All commands are logged for audit purposes
                </li>
                <li className="flex items-start">
                  <span className="w-1 h-1 bg-teal rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  You can revoke access anytime from settings
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const Label = ({ className, children, ...props }: any) => (
  <div className={className} {...props}>{children}</div>
);

export default WhatsAppCommands;