import React, { useEffect, useState } from "react";
import DashboardService from "../../../services/dashboard.service";
import { Table, Avatar } from "antd";

export default function UsersTable() {
  const [recentUsers, setRecentUsers] = useState([]);

  useEffect(() => {
    const fetchNewCustomers = async () => {
      const response = await DashboardService.getNewCustomers();
      if (response.success) {
        setRecentUsers(response.data);
      } else {
        console.error(response.message);
      }
    };
    fetchNewCustomers();
  }, []);

  const columns = [
    {
      title: 'Avatar',
      dataIndex: 'avatar',
      key: 'avatar',
      render: (avatar, record) => <Avatar src={avatar} alt={record.name} />,
    },
    {
      title: 'ID',
      dataIndex: 'iD_Customer',
      key: 'iD_Customer',
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Contact',
      dataIndex: 'contact',
      key: 'contact',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Average Feedback',
      dataIndex: 'average_feedback',
      key: 'average_feedback',
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={recentUsers}
      rowKey="iD_Customer"
      locale={{ emptyText: 'No recent users found.' }}
      pagination={false}
    />
  );
}
