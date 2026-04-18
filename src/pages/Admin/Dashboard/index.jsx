import React, { useEffect, useState } from "react";
import { Card, Statistic, Row, Col, Typography } from "antd";
import {
  UserOutlined,
  ShoppingCartOutlined,
  AppstoreOutlined,
  TagOutlined,
} from "@ant-design/icons";
import UsersTable from "./UsersTable";
import RecentOrdersTable from "./OrdersTable";
import DashboardService from "../../../services/dashboard.service";
import IncomeAreaChart from "./IncomeAreaChart";

export default function DashboardDefault() {
  const [totalCustomer, setTotalCustomer] = useState(0);
  const [totalOrder, setTotalOrder] = useState(0);
  const [totalPackage, setTotalPackage] = useState(0);
  const [totalTicket, setTotalTicket] = useState(0);

  useEffect(() => {
    const fetchDashboardData = async () => {
      const customerResponse = await DashboardService.getTotalCustomer();
      if (customerResponse.success) setTotalCustomer(customerResponse.data);

      const orderResponse = await DashboardService.getTotalOrder();
      if (orderResponse.success) setTotalOrder(orderResponse.data);

      const packageResponse = await DashboardService.getTotalPackage();
      if (packageResponse.success) setTotalPackage(packageResponse.data);

      const ticketResponse = await DashboardService.getTotalTicket();
      if (ticketResponse.success) setTotalTicket(ticketResponse.data);
    };

    fetchDashboardData();
  }, []);

  return (
    <Row gutter={[18, 36]}>
      <Col xs={24}>
        <Typography.Title level={2} style={{ color: "#1890ff", marginBottom: 0 }}>
          Dashboard
        </Typography.Title>
      </Col>

      {/* Statistics Cards */}
      <Col xs={24} sm={12} md={8} lg={6}>
        <Card
          style={{
            backgroundColor: "#f5f5f5",
            color: "#333",
            borderLeft: "5px solid #1890ff",
            borderRadius: "8px",
          }}
        >
          <Statistic
            title={<span style={{ fontWeight: "bold" }}>Total Users</span>}
            value={totalCustomer}
            prefix={<UserOutlined style={{ color: "#1890ff" }} />}
            valueStyle={{ color: "#1890ff", fontWeight: "bold" }}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} md={8} lg={6}>
        <Card
          style={{
            backgroundColor: "#f5f5f5",
            color: "#333",
            borderLeft: "5px solid #52c41a",
            borderRadius: "8px",
          }}
        >
          <Statistic
            title={<span style={{ fontWeight: "bold" }}>Total Orders</span>}
            value={totalOrder}
            prefix={<ShoppingCartOutlined style={{ color: "#52c41a" }} />}
            valueStyle={{ color: "#52c41a", fontWeight: "bold" }}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} md={8} lg={6}>
        <Card
          style={{
            backgroundColor: "#f5f5f5",
            color: "#333",
            borderLeft: "5px solid #faad14",
            borderRadius: "8px",
          }}
        >
          <Statistic
            title={<span style={{ fontWeight: "bold" }}>Total Packages</span>}
            value={totalPackage}
            prefix={<AppstoreOutlined style={{ color: "#faad14" }} />}
            valueStyle={{ color: "#faad14", fontWeight: "bold" }}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} md={8} lg={6}>
        <Card
          style={{
            backgroundColor: "#f5f5f5",
            color: "#333",
            borderLeft: "5px solid #f5222d",
            borderRadius: "8px",
          }}
        >
          <Statistic
            title={<span style={{ fontWeight: "bold" }}>Total Tickets</span>}
            value={totalTicket}
            prefix={<TagOutlined style={{ color: "#f5222d" }} />}
            valueStyle={{ color: "#f5222d", fontWeight: "bold" }}
          />
        </Card>
      </Col>

      {/* Recent Users Table */}
      <Col xs={24}>
        <Typography.Title level={4} style={{ color: "#1890ff", marginBottom: 16 }}>
          Recent Users
        </Typography.Title>
        <Card
          style={{
            backgroundColor: "#f5f5f5",
            padding: "16px",
            borderRadius: "8px",
          }}
        >
          <UsersTable />
        </Card>
      </Col>

      {/* Recent Orders Table */}
      <Col xs={24}>
        <Typography.Title level={4} style={{ color: "#1890ff", marginBottom: 16 }}>
          Recent Orders
        </Typography.Title>
        <Card
          style={{
            backgroundColor: "#f5f5f5",
            padding: "16px",
            borderRadius: "8px",
          }}
        >
          <RecentOrdersTable />
        </Card>
      </Col>

      {/* Revenue Chart */}
      {/* <Col xs={24}>
        <Typography.Title level={4} style={{ color: "#1890ff", marginBottom: 16 }}>
          Monthly Revenue
        </Typography.Title>
        <Card style={{ padding: "16px", borderRadius: "8px" }}>
          <IncomeAreaChart />
        </Card>
      </Col> */}
    </Row>
  );
}
