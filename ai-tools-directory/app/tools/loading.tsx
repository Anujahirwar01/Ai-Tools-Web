export default function Loading() {
    return (
        <div className="min-h-screen bg-background">
            <div className="border-b border-border/40 bg-muted/30">
                <div className="container mx-auto px-4 py-12">
                    <div className="h-12 w-64 bg-muted animate-pulse rounded-lg mb-4"></div>
                    <div className="h-6 w-96 bg-muted animate-pulse rounded-lg"></div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="border border-border rounded-xl p-6 space-y-4 animate-pulse">
                            <div className="h-12 w-12 bg-muted rounded-lg"></div>
                            <div className="h-6 w-3/4 bg-muted rounded"></div>
                            <div className="h-4 w-full bg-muted rounded"></div>
                            <div className="h-4 w-5/6 bg-muted rounded"></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
