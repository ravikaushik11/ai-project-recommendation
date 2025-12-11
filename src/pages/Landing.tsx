import { Link } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase, Users, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Landing() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
            {/* Abstract Background */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-background to-background -z-10"></div>

            <div className="max-w-4xl w-full grid md:grid-cols-2 gap-8 z-10">
                <div className="col-span-2 text-center mb-8 space-y-4">
                    <div className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-2">
                        Next Gen Hiring
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">AI Talent Matcher</h1>
                    <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
                        Stop searching, start working. Our AI pairs the perfect employees with the right projects instantly based on skill compatibility.
                    </p>
                </div>

                <Link to="/manager" className="block h-full">
                    <Card className="h-full hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer group bg-card/50 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3 text-2xl group-hover:text-primary transition-colors">
                                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                    <Briefcase className="w-6 h-6" />
                                </div>
                                Project Manager
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-muted-foreground">
                                Post project requirements, define technical needs, and let our AI find the best candidates for your team.
                            </p>
                            <Button variant="ghost" className="w-full justify-between group-hover:bg-primary/5">
                                Enter Dashboard <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </CardContent>
                    </Card>
                </Link>

                <Link to="/employee" className="block h-full">
                    <Card className="h-full hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer group bg-card/50 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3 text-2xl group-hover:text-primary transition-colors">
                                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                    <Users className="w-6 h-6" />
                                </div>
                                Employee
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-muted-foreground">
                                Upload your resume details, showcase your skills, and get automatically matched with projects that fit your profile.
                            </p>
                            <Button variant="ghost" className="w-full justify-between group-hover:bg-primary/5">
                                Find Matches <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </CardContent>
                    </Card>
                </Link>
            </div>
        </div>
    )
}
