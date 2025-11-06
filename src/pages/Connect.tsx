import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Mail, UserPlus } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

interface Invite {
  _id: string;
  fromEmail: string;
  toEmail: string;
  status: "pending" | "accepted" | "declined";
  date: string;
}

const Connect = () => {
  const [email, setEmail] = useState("");
  const [invites, setInvites] = useState<Invite[]>([]);
  const [connections, setConnections] = useState<string[]>([]);
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const fetchInvites = async () => {
    if (!user?.email) return;
    try {
      const res = await fetch(`http://localhost:5000/api/connect/invites?email=${user.email}`);
      const data = await res.json();
      setInvites(data.invites || []);
    } catch {
      toast.error("Failed to load invites");
    }
  };

  const fetchConnections = async () => {
    if (!user?.email) return;
    try {
      const res = await fetch(`http://localhost:5000/api/connect/connections?email=${user.email}`);
      const data = await res.json();
      if (res.ok) setConnections(data.connections || []);
    } catch {
      toast.error("Failed to load connections");
    }
  };

  useEffect(() => {
    fetchInvites();
    fetchConnections();
  }, []);

  const handleInvite = async () => {
    if (!email.trim()) {
      toast.error("Please enter a valid email address");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/connect/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fromEmail: user.email, toEmail: email }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(data.message);
        setEmail("");
        fetchInvites();
      } else toast.error(data.message);
    } catch {
      toast.error("Backend not reachable");
    }
  };

  const handleRespond = async (id: string, action: "accepted" | "declined") => {
    try {
      const res = await fetch("http://localhost:5000/api/connect/respond", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inviteId: id, action }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message);
        fetchInvites();
        fetchConnections();
      } else toast.error(data.message);
    } catch {
      toast.error("Failed to update invite");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <Navigation />
      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8 text-foreground">
            Connect with Loved Ones
          </h1>

          {/* 📨 Invite Section */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserPlus className="w-5 h-5" />
                Invite Someone
              </CardTitle>
              <CardDescription>Invite friends or family to join your journey</CardDescription>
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

          {/* 🧾 Invitations */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Invitations</CardTitle>
              <CardDescription>View and respond to your invitations</CardDescription>
            </CardHeader>
            <CardContent>
              {invites.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No invites yet!</p>
              ) : (
                <ul className="space-y-3">
                  {invites.map((i) => (
                    <li
                      key={i._id}
                      className="border rounded-lg p-3 flex justify-between items-center"
                    >
                      <div>
                        <p>
                          <strong>{i.fromEmail === user.email ? "You" : i.fromEmail}</strong> →{" "}
                          {i.toEmail}
                        </p>
                        <p className="text-sm text-muted-foreground">Status: {i.status}</p>
                      </div>
                      {i.toEmail === user.email && i.status === "pending" && (
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => handleRespond(i._id, "accepted")}>
                            Accept
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleRespond(i._id, "declined")}
                          >
                            Decline
                          </Button>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          {/* 🫶 Connections */}
          <Card>
            <CardHeader>
              <CardTitle>Your Connections</CardTitle>
              <CardDescription>People supporting you</CardDescription>
            </CardHeader>
            <CardContent>
              {connections.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  Start inviting people to build your support circle.
                </p>
              ) : (
                <ul className="space-y-3">
                  {connections.map((conn, idx) => (
                    <li
                      key={idx}
                      className="border rounded-lg p-3 flex justify-between items-center"
                    >
                      <span className="font-medium">{conn}</span>
                      <Button size="sm" variant="outline">
                        Message
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Connect;
