
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const AdvocateResources = () => {
  return (
    <Layout>
      <div className="container mx-auto py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Legal Resources for Advocates</h1>
          
          <Tabs defaultValue="acts">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="acts">Laws & Acts</TabsTrigger>
              <TabsTrigger value="templates">Legal Templates</TabsTrigger>
              <TabsTrigger value="cases">Case Studies</TabsTrigger>
            </TabsList>
            
            <TabsContent value="acts">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Protection of Children from Sexual Offences Act, 2012</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">The POCSO Act was established to protect children against offenses like sexual abuse, sexual harassment, and pornography. This comprehensive legislation provides for special courts, special procedures, and stringent punishments.</p>
                    <a href="#" className="text-legal-accent hover:underline">Download full act (PDF) →</a>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Juvenile Justice (Care and Protection of Children) Act, 2015</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">The JJ Act addresses children in need of care and protection and children in conflict with law. It includes provisions related to adoption, foster care, sponsorship and after-care of children.</p>
                    <a href="#" className="text-legal-accent hover:underline">Download full act (PDF) →</a>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Right of Children to Free and Compulsory Education Act, 2009</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">Also known as the RTE Act, this legislation provides for free and compulsory education for children between 6 and 14 years in India under Article 21A of the Constitution.</p>
                    <a href="#" className="text-legal-accent hover:underline">Download full act (PDF) →</a>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="templates">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Child Custody Petition Template</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">A comprehensive template for filing child custody petitions in family courts across India.</p>
                    <a href="#" className="text-legal-accent hover:underline">Download template →</a>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>POCSO Case Filing Template</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">Templates for filing cases under the POCSO Act, including victim statement format, medical examination request, and FIR template.</p>
                    <a href="#" className="text-legal-accent hover:underline">Download templates →</a>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Child Welfare Committee Application Forms</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">Standard application forms for approaching Child Welfare Committees for various child protection matters.</p>
                    <a href="#" className="text-legal-accent hover:underline">Download forms →</a>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="cases">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Vishaka v. State of Rajasthan (1997)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">A landmark judgment that established guidelines for prevention of sexual harassment, with significant implications for protecting children in educational institutions.</p>
                    <a href="#" className="text-legal-accent hover:underline">Read case study →</a>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Bachpan Bachao Andolan v. Union of India (2011)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">A crucial case addressing child trafficking and missing children, resulting in significant directives for law enforcement and child protection agencies.</p>
                    <a href="#" className="text-legal-accent hover:underline">Read case study →</a>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Re: Exploitation of Children in Orphanages in the State of Tamil Nadu (2021)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">A recent case addressing systemic issues in child care institutions and establishing new guidelines for institutional care of children.</p>
                    <a href="#" className="text-legal-accent hover:underline">Read case study →</a>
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

export default AdvocateResources;
