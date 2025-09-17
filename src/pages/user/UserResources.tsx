
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const UserResources = () => {
  return (
    <Layout>
      <div className="container mx-auto py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Legal Resources</h1>
          
          <Tabs defaultValue="laws">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="laws">Laws & Acts</TabsTrigger>
              <TabsTrigger value="documents">Document Templates</TabsTrigger>
              <TabsTrigger value="guides">How-To Guides</TabsTrigger>
            </TabsList>
            
            <TabsContent value="laws">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Protection of Children from Sexual Offences Act, 2012</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">The POCSO Act was established to protect children against offenses like sexual abuse, sexual harassment, and pornography.</p>
                    <a href="#" className="text-legal-accent hover:underline">Read full act →</a>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Juvenile Justice (Care and Protection of Children) Act, 2015</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">The JJ Act addresses children in need of care and protection and children in conflict with law.</p>
                    <a href="#" className="text-legal-accent hover:underline">Read full act →</a>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Child Labour (Prohibition and Regulation) Act, 1986</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">This act prohibits the engagement of children in certain employments and regulates the conditions of work of children.</p>
                    <a href="#" className="text-legal-accent hover:underline">Read full act →</a>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="documents">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Child Custody Agreement Template</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">A template for creating a comprehensive child custody agreement between parents.</p>
                    <a href="#" className="text-legal-accent hover:underline">Download template →</a>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Child Protection Report Form</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">Form template for reporting suspected child abuse or neglect to authorities.</p>
                    <a href="#" className="text-legal-accent hover:underline">Download template →</a>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Child Support Calculation Worksheet</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">A worksheet to help calculate appropriate child support payments.</p>
                    <a href="#" className="text-legal-accent hover:underline">Download template →</a>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="guides">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>How to Report Child Abuse</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">A step-by-step guide on how to properly report suspected child abuse to authorities.</p>
                    <a href="#" className="text-legal-accent hover:underline">View guide →</a>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Understanding Child Custody Laws</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">A comprehensive guide to understanding child custody laws and procedures.</p>
                    <a href="#" className="text-legal-accent hover:underline">View guide →</a>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Legal Rights of Children</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">An overview of the fundamental legal rights that all children have under Indian law.</p>
                    <a href="#" className="text-legal-accent hover:underline">View guide →</a>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default UserResources;
