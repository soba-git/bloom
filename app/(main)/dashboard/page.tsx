import { Button } from "@/components/ui/button";

const DashboardPage = async () => {
    return (
        <div className="flex flex-col gap-4">
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <div className="flex flex-wrap gap-3">
                <Button href="/sections">Sections</Button>
                <Button href="/courses">Courses</Button>
                <Button href="/lesson">Lesson</Button>
            </div>
        </div>
    );
};

export default DashboardPage;