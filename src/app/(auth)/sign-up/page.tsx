import { Button } from "@/components/ui/button";

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-8">Create an Account</h1>
      <div className="w-full max-w-sm space-y-4">
        {/* This would be a form */}
        <Button className="w-full">Sign Up with Email</Button>
        <Button variant="outline" className="w-full">Sign Up with Google</Button>
      </div>
    </div>
  );
}
