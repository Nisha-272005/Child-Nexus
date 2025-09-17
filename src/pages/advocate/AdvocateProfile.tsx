
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/utils/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const AdvocateProfile = () => {
  const { user } = useAuth();

  return (
    <Layout>
      <div className="container mx-auto py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Advocate Profile</h1>
          
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-center gap-4">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={user?.profileImg} />
                  <AvatarFallback className="text-xl">
                    {user?.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-2xl">{user?.name}</CardTitle>
                  <p className="text-legal-accent">Child Rights Advocate</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-700 dark:text-gray-300">Email</h3>
                  <p>{user?.email}</p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700 dark:text-gray-300">Specialization</h3>
                  <p>Child Rights & Protection</p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700 dark:text-gray-300">Experience</h3>
                  <p>8+ years</p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700 dark:text-gray-300">Bar Council Registration</h3>
                  <p>BCI-12345678</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default AdvocateProfile;
