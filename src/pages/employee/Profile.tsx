import { useState } from "react"
import { useApp } from "@/lib/store" // Note: Currently store is read-only for employees mock. We should add update capability if needed.
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { useNavigate } from "react-router-dom"

export default function Profile() {
    const navigate = useNavigate();
    // In a real app, we would update the store. Here just a mock form.
    const [skills, setSkills] = useState("React, TypeScript, Node.js");

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Profile updated! (Mock)");
        navigate("/employee");
    }

    return (
        <div className="max-w-xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Edit Profile</CardTitle>
                </CardHeader>
                <form onSubmit={handleSave}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label>My Skills (Comma separated)</Label>
                            <Input value={skills} onChange={e => setSkills(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label>Resume Upload</Label>
                            <div className="border-2 border-dashed rounded-md p-6 text-center text-muted-foreground cursor-pointer hover:bg-muted/50 transition-colors">
                                Click to upload resume (PDF/Doc)
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="w-full">Save Changes</Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}
