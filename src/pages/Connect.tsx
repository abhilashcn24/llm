import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Heart, Mail, MessageCircle, UserPlus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner"; // ✅ Use Sonner instead of useToast

const Connect = () => {
  const [email, setEmail] = useState("");

  const handleInvite = () => {
    if (!email.trim()) {
      toast.error("Please enter a valid email address");
      return;
    }

    toast.success(`Invitation sent to ${email}`);
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 text-foreground">Connect with Loved Ones</h1>
            <p className="text-muted-foreground">Share your wellness journey and support each other</p>
          </div>

          {/* Invite Section */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserPlus className="w-5 h-5" />
                Invite Someone
              </CardTitle>
              <CardDescription>
                Invite friends or family to join you on your mental wellness journey
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Button onClick={handleInvite}>
                  <Mail className="w-4 h-4 mr-2" />
                  Send Invite
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Connection Features */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Daily Check-ins
                </CardTitle>
                <CardDescription>Stay connected with daily wellness updates</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Send and receive daily check-ins to stay connected with your support circle.
                </p>
                <Button variant="outline" className="w-full">
                  View Check-ins
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5" />
                  Support Groups
                </CardTitle>
                <CardDescription>Join communities that care</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Connect with others on similar wellness journeys in a safe, supportive space.
                </p>
                <Button variant="outline" className="w-full">
                  Explore Groups
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Connections List */}
          <Card>
            <CardHeader>
              <CardTitle>Your Connections</CardTitle>
              <CardDescription>People supporting you on your journey</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-8">
                Invite people to start building your support circle.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Connect;
