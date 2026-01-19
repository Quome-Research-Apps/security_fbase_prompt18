import { IssuesByStatusChart } from "@/components/charts/issues-by-status-chart";
import { IssuesOverTimeChart } from "@/components/charts/issues-over-time-chart";

export default function DashboardAnalyticsPage() {
    return (
        <div className="grid gap-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <IssuesByStatusChart />
                <IssuesOverTimeChart />
            </div>
        </div>
    )
}
