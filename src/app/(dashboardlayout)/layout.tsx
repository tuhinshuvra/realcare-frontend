import DashboardNavbar from '@/components/modules/Dashboard/DashboardNavbar';
import DashboardSidebar from '@/components/modules/Dashboard/DashboardSidebar';
import React from 'react';

const RootDashboardLayout = async ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex h-screen overflow-hidden bg-gray-100">
            {/* Dashboard Sidebar */}
            <DashboardSidebar />

            <div className="flex flex-col flex-1 overflow-hidden" >
                {/* Dashboard Navbar */}
                <DashboardNavbar />

                {/* Dashboard Content */}
                <main className="flex-1  overflow-y-auto bg-muted/10 p-4 md:p-6">
                    <div>
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default RootDashboardLayout;