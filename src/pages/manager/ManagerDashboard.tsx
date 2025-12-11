import { useApp } from "@/lib/store"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Link } from "react-router-dom"
import { PlusCircle, User } from "lucide-react"

export default function ManagerDashboard() {
    const { projects, employees } = useApp()

    // Simple matching algorithm: Count matching skills
    const getMatches = (requiredSkills: string[]) => {
        return employees.map(emp => {
            const matchCount = emp.skills.filter(skill => requiredSkills.some(req => req.toLowerCase() === skill.toLowerCase())).length;
            return { ...emp, matchScore: matchCount };
        }).sort((a, b) => b.matchScore - a.matchScore).filter(e => e.matchScore > 0).slice(0, 3);
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Project Dashboard</h1>
                <Link to="/manager/post">
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Post New Job
                    </Button>
                </Link>
            </div>

            <div className="grid gap-6">
                {projects.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
                        No active projects. Start by posting a job!
                    </div>
                ) : (
                    projects.map(project => {
                        const matches = getMatches(project.requiredSkills);
                        return (
                            <Card key={project.id}>
                                <CardHeader>
                                    <CardTitle className="flex justify-between items-start">
                                        <span>{project.title}</span>
                                        <div className="flex gap-2">
                                            {project.requiredSkills.map(skill => (
                                                <Badge key={skill} variant="secondary">{skill}</Badge>
                                            ))}
                                        </div>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground mb-4">{project.description}</p>

                                    <div className="mt-4 border-t pt-4">
                                        <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                                            <User className="w-4 h-4 text-primary" />
                                            Top AI Matches
                                        </h4>
                                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                            {matches.length > 0 ? matches.map(emp => (
                                                <div key={emp.id} className="flex items-start gap-3 p-3 rounded-md bg-muted/50 text-sm">
                                                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold">
                                                        {emp.name.substring(0, 2).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <div className="font-medium">{emp.name}</div>
                                                        <div className="text-xs text-muted-foreground">{emp.bio}</div>
                                                        <div className="flex gap-1 mt-1 flex-wrap">
                                                            {emp.skills.slice(0, 2).map(s => <span key={s} className="text-[10px] bg-background px-1 rounded border">{s}</span>)}
                                                        </div>
                                                    </div>
                                                </div>
                                            )) : <p className="text-sm text-muted-foreground">No matches found yet.</p>}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )
                    })
                )}
            </div>
        </div>
    )
}
