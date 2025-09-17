
import { useState } from "react";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const UserReport = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Report Submitted",
        description: "Your case report has been submitted successfully.",
      });
      // Reset form
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };
  
  return (
    <Layout>
      <div className="container mx-auto py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Report a Case</h1>
          
          <Card>
            <CardHeader>
              <CardTitle>Case Details</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="caseTitle" className="text-sm font-medium">Case Title</label>
                  <Input id="caseTitle" placeholder="Enter a brief title" required />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="caseDescription" className="text-sm font-medium">Case Description</label>
                  <Textarea 
                    id="caseDescription" 
                    placeholder="Please provide detailed information about your case"
                    rows={6}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="location" className="text-sm font-medium">Location</label>
                  <Input id="location" placeholder="City, State" required />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="contactNumber" className="text-sm font-medium">Contact Number</label>
                  <Input id="contactNumber" placeholder="Your phone number" type="tel" />
                </div>
                
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit Report"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default UserReport;
