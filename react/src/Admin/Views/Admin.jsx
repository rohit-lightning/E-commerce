// ** MUI Imports
import Grid from "@mui/material/Grid";
import AdminPannel from "../../Styles/AdminPannelWrapper";
import Achivement from "../tables/Achivement";
import MonthlyOverview from "../tables/MonthlyOverView";
import WeeklyOverview from "../tables/WeeklyOverview";
import TotalEarning from "../tables/TotalEarning";
import CardStatsVertical from "../../Styles/CardStatsVertical";
import CustomersTable from "../tables/CustomersTable";
import { ThemeProvider, createTheme } from "@mui/material";
import { customTheme, darkTheme } from "../them/customeThem";
import "./Admin.css";
import RecentlyAddeddProducts from "../tables/RecentlyAddeddProducts";
import SalesOverTime from "../tables/SalesOverTime";
import RecentOrders from "../tables/RecentOrders";

import {
  BriefcaseVariantOutline,
  CurrencyUsd,
  HelpCircleOutline,
  Poll,
} from "mdi-material-ui";

// bg-[#28243d]
const Dashboard = () => {
  return (
    <div className="adminContainer ">
      <ThemeProvider theme={customTheme}>
        <AdminPannel>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Achivement />
            </Grid>

            <Grid size={{ xs: 12, md: 8 }}>
              <MonthlyOverview />
            </Grid>

            <Grid size={{ xs: 12, md: 6, lg: 4 }}>
              <WeeklyOverview />
            </Grid>

            <Grid size={{ xs: 12, md: 6, lg: 4 }}>
              <TotalEarning />
            </Grid>

            <Grid size={{ xs: 12, md: 6, lg: 4 }}>
              <Grid container spacing={2}>
                <Grid size={6}>
                  <CardStatsVertical
                    stats="$25.6k"
                    icon={<Poll />}
                    color="success"
                    trendNumber="+42%"
                    title="Total Profit"
                    subtitle="Weekly Profit"
                  />
                </Grid>

                <Grid size={6}>
                  <CardStatsVertical
                    stats="$78"
                    title="Refunds"
                    trend="negative"
                    color="secondary"
                    trendNumber="-15%"
                    subtitle="Past Month"
                    icon={<CurrencyUsd />}
                  />
                </Grid>

                <Grid size={6}>
                  <CardStatsVertical
                    stats="862"
                    trend="negative"
                    trendNumber="-18%"
                    title="New Orders"
                    subtitle="Weekly Orders"
                    icon={<BriefcaseVariantOutline />}
                  />
                </Grid>

                <Grid size={6}>
                  <CardStatsVertical
                    stats="15"
                    color="warning"
                    trend="negative"
                    trendNumber="-18%"
                    subtitle="Last Week"
                    title="Sales Queries"
                    icon={<HelpCircleOutline />}
                  />
                </Grid>
              </Grid>
            </Grid>

            <Grid size={{ xs: 12, md: 6, lg: 4 }}>
              <CustomersTable />
            </Grid>

            <Grid size={{ xs: 12, lg: 8 }}>
              <RecentOrders />
            </Grid>

            <Grid size={{ xs: 12, lg: 8 }}>
              <RecentlyAddeddProducts />
            </Grid>

            <Grid size={{ xs: 12, md: 6, lg: 4 }}>
              <SalesOverTime />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <CustomersTable />
            </Grid>
          </Grid>
        </AdminPannel>
      </ThemeProvider>
    </div>
  );
};

export default Dashboard;
