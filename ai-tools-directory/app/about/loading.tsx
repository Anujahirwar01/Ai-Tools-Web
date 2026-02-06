export default function Loading() {
    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto px-4 py-16">
                <div className="max-w-4xl mx-auto space-y-8">
                    <div className="h-16 w-3/4 bg-muted animate-pulse rounded-lg mx-auto"></div>
                    <div className="h-6 w-full bg-muted animate-pulse rounded"></div>
                    <div className="h-6 w-5/6 bg-muted animate-pulse rounded"></div>
                    <div className="h-6 w-4/5 bg-muted animate-pulse rounded"></div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="p-6 border border-border rounded-xl space-y-4 animate-pulse">
                                <div className="h-8 w-8 bg-muted rounded-full mx-auto"></div>
                                <div className="h-4 w-3/4 bg-muted rounded mx-auto"></div>
                                <div className="h-3 w-full bg-muted rounded"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
