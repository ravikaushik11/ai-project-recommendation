import { useApp } from "@/lib/store"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Briefcase, ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

export default function EmployeeDashboard() {
    const { projects, employees, currentUser } = useApp()

    // Mock current employee (hardcoded or from currentUser if we implemented proper auth)
    // For prototype, let's assume we are the first employee in the mock list or creating a new profile.
    // In store, we update current user logic or just use a dummy one.
    const myProfile = employees.find(e => e.id === 'e1') || { name: 'Guest', skills: ['React'] };

    // Calculate matches for ME
    const matchedProjects = projects.map(p => {
        const matchCount = p.requiredSkills.filter(req => myProfile.skills.some(my => my.toLowerCase() === req.toLowerCase())).length;
        return { ...p, matchScore: matchCount };
    }).sort((a, b) => b.matchScore - a.matchScore).filter(p => p.matchScore > 0);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Welcome, {myProfile.name}</h1>
                    <p className="text-muted-foreground">Here are projects matching your skills: {myProfile.skills.join(', ')}</p>
                </div>
                <Link to="/employee/profile">
                    <Button variant="outline">Update Profile</Button>
                </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {matchedProjects.length === 0 ? (
                    <div className="col-span-full text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
                        No matching projects found. Update your skills to see more!
                    </div>
                ) : (
                    matchedProjects.map(project => (
                        <Card key={project.id} className="flex flex-col">
                            <CardHeader>
                                <CardTitle className="text-xl flex justify-between">
                                    {project.title}
                                    {project.matchScore >= 2 && <Badge>High Match</Badge>}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex-1 space-y-4">
                                <p className="text-muted-foreground text-sm line-clamp-3">{project.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {project.requiredSkills.map(skill => (
                                        <Badge key={skill} variant="secondary" className={myProfile.skills.includes(skill) ? "bg-primary/20 text-primary" : ""}>
                                            {skill}
                                        </Badge>
                                    ))}
                                </div>
                                <Button className="w-full mt-auto group">
                                    Apply Now <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    )
}
