import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HardDrive, MessageSquare, FolderOpen, Zap, Shield, Clock } from "lucide-react";

const DriveHome = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="bg-gradient-to-r from-teal to-teal-hover p-8 rounded-2xl shadow-legal mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-white p-4 rounded-full">
              <HardDrive className="h-12 w-12 text-teal" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            WhatsApp Google Drive Assistant
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Manage your Google Drive files effortlessly through WhatsApp commands. No apps, no complicated interfaces.
          </p>
        </div>
      </div>

      {/* Main Features */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* WhatsApp Commands */}
        <Link to="/drive/commands">
          <Card className="shadow-card hover:shadow-legal transition-all duration-300 h-full border-0 bg-gradient-card">
            <CardHeader className="pb-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="bg-teal/10 p-3 rounded-lg">
                  <MessageSquare className="h-8 w-8 text-teal" />
                </div>
                <div>
                  <CardTitle className="text-2xl">WhatsApp Commands</CardTitle>
                  <CardDescription className="text-base">
                    Learn all available text commands for file management
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 mb-6">
                <div className="flex items-start space-x-3">
                  <div className="w-1 h-1 bg-teal rounded-full mt-2"></div>
                  <div>
                    <code className="text-sm bg-muted px-2 py-1 rounded">LIST /FolderName</code>
                    <p className="text-sm text-muted-foreground mt-1">View all files in a folder</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-1 h-1 bg-teal rounded-full mt-2"></div>
                  <div>
                    <code className="text-sm bg-muted px-2 py-1 rounded">DELETE /path/file.pdf</code>
                    <p className="text-sm text-muted-foreground mt-1">Remove files safely</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-1 h-1 bg-teal rounded-full mt-2"></div>
                  <div>
                    <code className="text-sm bg-muted px-2 py-1 rounded">SUMMARY /FolderName</code>
                    <p className="text-sm text-muted-foreground mt-1">Get AI-powered folder summaries</p>
                  </div>
                </div>
              </div>
              <Button variant="teal" className="w-full">
                View All Commands
              </Button>
            </CardContent>
          </Card>
        </Link>

        {/* File Browser */}
        <Link to="/drive/browser">
          <Card className="shadow-card hover:shadow-legal transition-all duration-300 h-full border-0 bg-gradient-card">
            <CardHeader className="pb-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="bg-legal-gold/10 p-3 rounded-lg">
                  <FolderOpen className="h-8 w-8 text-legal-gold" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Drive File Browser</CardTitle>
                  <CardDescription className="text-base">
                    Browse and manage files through web interface
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 mb-6">
                <div className="flex items-start space-x-3">
                  <div className="w-1 h-1 bg-legal-gold rounded-full mt-2"></div>
                  <p className="text-sm">Navigate folders and subfolders</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-1 h-1 bg-legal-gold rounded-full mt-2"></div>
                  <p className="text-sm">Upload, download, and organize files</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-1 h-1 bg-legal-gold rounded-full mt-2"></div>
                  <p className="text-sm">Bulk operations and file management</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-1 h-1 bg-legal-gold rounded-full mt-2"></div>
                  <p className="text-sm">Search and filter capabilities</p>
                </div>
              </div>
              <Button variant="legal-gold" className="w-full">
                Open File Browser
              </Button>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Key Benefits */}
      <Card className="shadow-card mb-8">
        <CardHeader>
          <CardTitle className="text-center text-2xl mb-2">Why Use WhatsApp Drive Assistant?</CardTitle>
          <CardDescription className="text-center text-base">
            Streamline your file management with these powerful features
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 p-4 rounded-full inline-block mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Lightning Fast</h3>
              <p className="text-muted-foreground">
                Manage files instantly through WhatsApp without opening multiple apps or websites.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-success/10 p-4 rounded-full inline-block mb-4">
                <Shield className="h-8 w-8 text-success" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Secure & Private</h3>
              <p className="text-muted-foreground">
                Your files remain private. Only you can access them through your authorized WhatsApp number.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-warning/10 p-4 rounded-full inline-block mb-4">
                <Clock className="h-8 w-8 text-warning" />
              </div>
              <h3 className="font-semibold text-lg mb-2">24/7 Available</h3>
              <p className="text-muted-foreground">
                Access your files anytime, anywhere. No need to remember login credentials or carry devices.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Getting Started */}
      <Card className="shadow-card bg-gradient-to-r from-teal/5 to-legal-gold/5">
        <CardHeader>
          <CardTitle className="text-center text-2xl">Getting Started</CardTitle>
          <CardDescription className="text-center text-base">
            Set up your WhatsApp Drive Assistant in 3 simple steps
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 shadow-md">
                <span className="text-xl font-bold text-teal">1</span>
              </div>
              <h3 className="font-semibold mb-2">Connect WhatsApp</h3>
              <p className="text-sm text-muted-foreground">
                Link your WhatsApp number to our secure system
              </p>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 shadow-md">
                <span className="text-xl font-bold text-legal-gold">2</span>
              </div>
              <h3 className="font-semibold mb-2">Authorize Google Drive</h3>
              <p className="text-sm text-muted-foreground">
                Grant secure access to your Google Drive files
              </p>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 shadow-md">
                <span className="text-xl font-bold text-primary">3</span>
              </div>
              <h3 className="font-semibold mb-2">Start Using Commands</h3>
              <p className="text-sm text-muted-foreground">
                Send text commands to manage your files instantly
              </p>
            </div>
          </div>
          <div className="text-center mt-8">
            <Button variant="hero" size="lg">
              <MessageSquare className="h-5 w-5 mr-2" />
              Connect WhatsApp Now
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DriveHome;