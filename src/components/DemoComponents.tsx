import { Alert, AlertTitle, AlertDescription } from "./ui/alert";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";

export const DemoComponents = () => (
  <>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            User Profile
            <Badge variant="secondary">Pro</Badge>
          </CardTitle>
          <CardDescription>
            Manage your account settings and preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Full Name</label>
            <Input placeholder="Enter your full name" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Bio</label>
            <Textarea placeholder="Tell us about yourself" rows={3} />
          </div>
          <div className="flex gap-2">
            <Button
              variant="default"
              onClick={() => toast.success("Changes saved successfully!")}
            >
              Save Changes
            </Button>
            <Button variant="outline">Cancel</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Your recent activity and updates</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <AlertTitle>Success!</AlertTitle>
            <AlertDescription>
              Your profile has been updated successfully.
            </AlertDescription>
          </Alert>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div>
                <p className="font-medium">New message</p>
                <p className="text-sm text-muted-foreground">2 minutes ago</p>
              </div>
              <Badge>New</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div>
                <p className="font-medium">System update</p>
                <p className="text-sm text-muted-foreground">1 hour ago</p>
              </div>
              <Badge variant="outline">Read</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Actions</CardTitle>
          <CardDescription>Common actions and buttons</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button size="sm">Primary</Button>
            <Button variant="secondary" size="sm">
              Secondary
            </Button>
            <Button variant="destructive" size="sm">
              Delete
            </Button>
            <Button variant="ghost" size="sm">
              Ghost
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Error</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>

          <div className="pt-4 border-t">
            <p className="text-sm text-muted-foreground mb-2">
              Color variations:
            </p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="p-2 bg-primary text-primary-foreground rounded">
                Primary
              </div>
              <div className="p-2 bg-secondary text-secondary-foreground rounded">
                Secondary
              </div>
              <div className="p-2 bg-muted text-muted-foreground rounded">
                Muted
              </div>
              <div className="p-2 bg-accent text-accent-foreground rounded">
                Accent
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>

    <Card>
      <CardHeader>
        <CardTitle>Form Elements</CardTitle>
        <CardDescription>
          Various input types that adapt to the theme
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input type="email" placeholder="your@email.com" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Search</label>
              <Input placeholder="Search anything..." />
            </div>
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Message</label>
              <Textarea placeholder="Write your message here..." rows={4} />
            </div>
            <div className="flex gap-2">
              <Button
                className="flex-1"
                onClick={() =>
                  toast("Form submitted!", {
                    description: "Your message has been sent successfully.",
                    action: {
                      label: "Undo",
                      onClick: () => console.log("Undo submission"),
                    },
                  })
                }
              >
                Submit Form
              </Button>
              <Button variant="outline">Reset</Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  </>
);
