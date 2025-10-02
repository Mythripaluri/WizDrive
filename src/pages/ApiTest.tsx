import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Wifi, WifiOff, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { healthApi, courtApi, driveApi, integrationApi } from "@/lib/api";

const ApiTest = () => {
  const [loading, setLoading] = useState(false);
  const [testResults, setTestResults] = useState<{
    [key: string]: { status: 'success' | 'error' | 'pending'; message: string };
  }>({});

  const runTest = async (testName: string, testFn: () => Promise<any>) => {
    setTestResults(prev => ({ ...prev, [testName]: { status: 'pending', message: 'Testing...' } }));
    
    try {
      const result = await testFn();
      setTestResults(prev => ({ 
        ...prev, 
        [testName]: { status: 'success', message: JSON.stringify(result, null, 2) } 
      }));
    } catch (error: any) {
      setTestResults(prev => ({ 
        ...prev, 
        [testName]: { status: 'error', message: error.message || 'Test failed' } 
      }));
    }
  };

  const runAllTests = async () => {
    setLoading(true);
    setTestResults({});

    const tests = [
      {
        name: 'Health Check',
        test: () => healthApi.checkHealth()
      },
      {
        name: 'Court API - Get Cause List',
        test: () => courtApi.getCauseList({ limit: 5 })
      },
      {
        name: 'Drive API - List Files',
        test: () => driveApi.listFiles({ limit: 5 })
      },
      {
        name: 'Integration API - Google Login URL',
        test: () => integrationApi.getGoogleLoginUrl()
      }
    ];

    let successCount = 0;
    const totalTests = tests.length;

    for (const { name, test } of tests) {
      try {
        const result = await test();
        setTestResults(prev => ({ 
          ...prev, 
          [name]: { status: 'success', message: JSON.stringify(result, null, 2) } 
        }));
        successCount++;
      } catch (error: any) {
        setTestResults(prev => ({ 
          ...prev, 
          [name]: { status: 'error', message: error.message || 'Test failed' } 
        }));
      }
      // Small delay between tests
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    setLoading(false);
    
    toast({
      title: "API Tests Complete",
      description: `${successCount}/${totalTests} tests passed`,
      variant: successCount === totalTests ? "default" : "destructive"
    });
  };

  const getStatusIcon = (status: 'success' | 'error' | 'pending') => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-success" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-destructive" />;
      case 'pending':
        return <Loader2 className="h-4 w-4 animate-spin text-warning" />;
    }
  };

  const getStatusBadge = (status: 'success' | 'error' | 'pending') => {
    switch (status) {
      case 'success':
        return <Badge className="bg-success/10 text-success border-success">Success</Badge>;
      case 'error':
        return <Badge variant="destructive">Failed</Badge>;
      case 'pending':
        return <Badge className="bg-warning/10 text-warning border-warning">Testing...</Badge>;
    }
  };

  const backendRunning = Object.values(testResults).some(r => r.status === 'success');
  const hasErrors = Object.values(testResults).some(r => r.status === 'error');

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          {backendRunning ? (
            <Wifi className="h-8 w-8 text-success" />
          ) : (
            <WifiOff className="h-8 w-8 text-muted-foreground" />
          )}
          <div>
            <h1 className="text-3xl font-bold">API Connection Test</h1>
            <p className="text-muted-foreground">
              Test the connection between frontend and backend services
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <Badge 
            className={`${
              backendRunning 
                ? "bg-success/10 text-success border-success" 
                : "bg-muted text-muted-foreground"
            }`}
          >
            Backend: {backendRunning ? "Connected" : "Disconnected"}
          </Badge>
          
          <Button 
            onClick={runAllTests} 
            disabled={loading}
            className="bg-teal hover:bg-teal-hover"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Running Tests...
              </>
            ) : (
              "Run All Tests"
            )}
          </Button>
        </div>
      </div>

      {/* Test Results */}
      <div className="grid gap-6 w-full max-w-full">
        {Object.entries(testResults).map(([testName, result]) => (
          <Card key={testName} className="shadow-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  {getStatusIcon(result.status)}
                  <span>{testName}</span>
                </CardTitle>
                {getStatusBadge(result.status)}
              </div>
              <CardDescription>
                API endpoint test for {testName.toLowerCase()}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted p-4 rounded-lg overflow-x-auto">
                <pre className="text-sm whitespace-pre-wrap break-words text-muted-foreground max-w-full overflow-wrap-anywhere">
                  {result.message}
                </pre>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Instructions */}
      {Object.keys(testResults).length === 0 && (
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <Wifi className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">Ready to Test</h3>
              <p className="text-muted-foreground mb-4">
                Click "Run All Tests" to verify the connection to your FastAPI backend.
                Make sure your backend server is running on http://127.0.0.1:8000
              </p>
              <div className="bg-muted p-4 rounded-lg text-left">
                <p className="text-sm font-semibold mb-2">Backend Server Status:</p>
                <p className="text-sm text-muted-foreground">
                  Expected URL: <code className="bg-background px-2 py-1 rounded">http://127.0.0.1:8000</code>
                </p>
                <p className="text-sm text-muted-foreground">
                  Health endpoint: <code className="bg-background px-2 py-1 rounded">http://127.0.0.1:8000/health</code>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Error Summary */}
      {hasErrors && Object.keys(testResults).length > 0 && (
        <Card className="shadow-card border-destructive mt-6">
          <CardHeader>
            <CardTitle className="text-destructive">Connection Issues Detected</CardTitle>
            <CardDescription>
              Some API tests failed. Check the following:
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Ensure the FastAPI backend server is running on port 8000</li>
              <li>Check if the backend URL in .env file is correct</li>
              <li>Verify Google Drive API credentials are properly configured</li>
              <li>Make sure CORS is enabled for localhost:5173</li>
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ApiTest;