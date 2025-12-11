import { useState } from "react"
import { useApp } from "@/lib/store"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"

export default function PostJob() {
    const { addProject } = useApp()
    const navigate = useNavigate()

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [skillsInput, setSkillsInput] = useState("")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const skills = skillsInput.split(',').map(s => s.trim()).filter(s => s !== "")

        addProject({
            id: Date.now().toString(),
            title,
            description,
            requiredSkills: skills
        })

        navigate("/manager")
    }

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Post New Requirement</CardTitle>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="title">Project Title</Label>
                            <Input
                                id="title"
                                placeholder="e.g. Frontend Developer for AI App"
                                value={title}
                                onChange={e => setTitle(e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="skills">Required Skills (comma separated)</Label>
                            <Input
                                id="skills"
                                placeholder="React, TypeScript, Tailwind..."
                                value={skillsInput}
                                onChange={e => setSkillsInput(e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                id="description"
                                placeholder="Describe the project and what you are looking for..."
                                rows={5}
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                                required
                            />
                        </div>
                    </CardContent>
                    <CardFooter className="justify-end">
                        <Button type="button" variant="ghost" onClick={() => navigate("/manager")} className="mr-2">Cancel</Button>
                        <Button type="submit">Post Job</Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}
