
import React from "react";
import { motion } from "framer-motion";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Book, BookText } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// Types for legal resources
interface LegalAct {
  id: string;
  name: string;
  year: string;
  description: string;
  applicability: string;
}

interface LegalPunishment {
  id: string;
  section: string;
  offence: string;
  punishment: string;
  bailable: string;
  cognizable: string;
}

interface LegalArticle {
  id: string;
  title: string;
  category: string;
  summary: string;
  relevance: string;
}

const IndianLegalResources: React.FC = () => {
  // Indian Legal Acts
  const legalActs: LegalAct[] = [
    {
      id: "1",
      name: "Indian Penal Code",
      year: "1860",
      description: "The main criminal code of India that covers all substantive aspects of criminal law",
      applicability: "All of India except Jammu and Kashmir",
    },
    {
      id: "2",
      name: "Protection of Children from Sexual Offences Act (POCSO)",
      year: "2012",
      description: "Law to protect children from sexual abuse and exploitation",
      applicability: "All of India",
    },
    {
      id: "3",
      name: "Juvenile Justice (Care and Protection of Children) Act",
      year: "2015",
      description: "Law related to juveniles in conflict with law and children in need of care and protection",
      applicability: "All of India",
    },
    {
      id: "4",
      name: "Information Technology Act",
      year: "2000",
      description: "Law dealing with cybercrime and electronic commerce",
      applicability: "All of India",
    },
    {
      id: "5",
      name: "Code of Criminal Procedure",
      year: "1973",
      description: "The main legislation on procedure for administration of criminal law in India",
      applicability: "All of India except Jammu and Kashmir",
    },
  ];

  // Common IPC punishments
  const legalPunishments: LegalPunishment[] = [
    {
      id: "1",
      section: "IPC 302",
      offence: "Murder",
      punishment: "Death or life imprisonment and fine",
      bailable: "Non-bailable",
      cognizable: "Cognizable",
    },
    {
      id: "2",
      section: "IPC 376",
      offence: "Rape",
      punishment: "Rigorous imprisonment of 10 years to life and fine",
      bailable: "Non-bailable",
      cognizable: "Cognizable",
    },
    {
      id: "3",
      section: "IPC 375",
      offence: "Sexual assault",
      punishment: "Imprisonment of 7 years to life and fine",
      bailable: "Non-bailable",
      cognizable: "Cognizable",
    },
    {
      id: "4",
      section: "POCSO Sec 4",
      offence: "Penetrative sexual assault on child",
      punishment: "Imprisonment of 10 years to life and fine",
      bailable: "Non-bailable",
      cognizable: "Cognizable",
    },
    {
      id: "5",
      section: "IPC 354",
      offence: "Assault to woman with intent to outrage her modesty",
      punishment: "Imprisonment of 1 to 5 years and fine",
      bailable: "Non-bailable",
      cognizable: "Cognizable",
    },
    {
      id: "6",
      section: "IPC 323",
      offence: "Voluntarily causing hurt",
      punishment: "Imprisonment of up to 1 year or fine up to ₹1000",
      bailable: "Bailable",
      cognizable: "Non-cognizable",
    },
    {
      id: "7",
      section: "IPC 498A",
      offence: "Cruelty by husband or relatives",
      punishment: "Imprisonment of up to 3 years and fine",
      bailable: "Non-bailable",
      cognizable: "Cognizable",
    },
  ];

  // Legal articles
  const legalArticles: LegalArticle[] = [
    {
      id: "1",
      title: "Understanding POCSO Act",
      category: "Child Protection",
      summary: "Comprehensive guide to the Protection of Children from Sexual Offences Act",
      relevance: "Essential for understanding legal protections for children",
    },
    {
      id: "2",
      title: "Landmark Judgments in Child Rights",
      category: "Case Law",
      summary: "Analysis of important court decisions that shaped child rights in India",
      relevance: "Precedent setting cases for advocates and legal practitioners",
    },
    {
      id: "3",
      title: "Juvenile Justice System in India",
      category: "Child Protection",
      summary: "Overview of the juvenile justice system and its functioning",
      relevance: "Critical for handling cases involving minors",
    },
    {
      id: "4",
      title: "Digital Evidence in Child Abuse Cases",
      category: "Evidence Law",
      summary: "Guidelines for collecting and presenting digital evidence",
      relevance: "Modern approach to prosecution in the digital age",
    },
    {
      id: "5",
      title: "Legal Aid for Child Victims",
      category: "Legal Practice",
      summary: "Resources and procedures for providing legal aid to minor victims",
      relevance: "Essential knowledge for advocates and social workers",
    },
    {
      id: "6",
      title: "Rights of the Child Under the Indian Constitution",
      category: "Constitutional Law",
      summary: "Analysis of constitutional provisions related to children's rights",
      relevance: "Fundamental understanding of child rights framework",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-legal-light/5 to-legal-protection/10">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold bg-gradient-to-r from-legal-justice to-legal-protection bg-clip-text text-transparent mb-4">
            Indian Legal Resources
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Comprehensive information on Indian laws, punishments, and legal articles for reference
          </p>
        </motion.div>

        <div className="mb-8">
          <Tabs defaultValue="laws" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="laws" className="flex items-center">
                <BookText className="h-4 w-4 mr-2" />
                Laws & Acts
              </TabsTrigger>
              <TabsTrigger value="punishments" className="flex items-center">
                <Book className="h-4 w-4 mr-2" />
                Punishments
              </TabsTrigger>
              <TabsTrigger value="articles" className="flex items-center">
                <BookText className="h-4 w-4 mr-2" />
                Legal Articles
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="laws">
              <Card>
                <CardHeader>
                  <CardTitle>Important Indian Legal Acts</CardTitle>
                  <CardDescription>Key legislation in the Indian legal system</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Year</TableHead>
                          <TableHead className="hidden md:table-cell">Description</TableHead>
                          <TableHead>Applicability</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {legalActs.map((act) => (
                          <TableRow key={act.id}>
                            <TableCell className="font-medium">{act.name}</TableCell>
                            <TableCell>{act.year}</TableCell>
                            <TableCell className="hidden md:table-cell">{act.description}</TableCell>
                            <TableCell>{act.applicability}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="punishments">
              <Card>
                <CardHeader>
                  <CardTitle>Common Legal Punishments</CardTitle>
                  <CardDescription>Key sections and associated punishments under Indian law</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Section</TableHead>
                          <TableHead>Offence</TableHead>
                          <TableHead>Punishment</TableHead>
                          <TableHead>Bailable</TableHead>
                          <TableHead>Cognizable</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {legalPunishments.map((punishment) => (
                          <TableRow key={punishment.id}>
                            <TableCell className="font-medium">{punishment.section}</TableCell>
                            <TableCell>{punishment.offence}</TableCell>
                            <TableCell>{punishment.punishment}</TableCell>
                            <TableCell>{punishment.bailable}</TableCell>
                            <TableCell>{punishment.cognizable}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="articles">
              <Card>
                <CardHeader>
                  <CardTitle>Legal Articles & Resources</CardTitle>
                  <CardDescription>Educational articles and reference materials</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Title</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead className="hidden md:table-cell">Summary</TableHead>
                          <TableHead>Relevance</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {legalArticles.map((article) => (
                          <TableRow key={article.id}>
                            <TableCell className="font-medium">{article.title}</TableCell>
                            <TableCell>{article.category}</TableCell>
                            <TableCell className="hidden md:table-cell">{article.summary}</TableCell>
                            <TableCell>{article.relevance}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default IndianLegalResources;
