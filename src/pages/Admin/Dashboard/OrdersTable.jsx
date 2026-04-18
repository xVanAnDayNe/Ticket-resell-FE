import React, { useEffect, useState } from "react";
import OrderService from "../../../services/order.service";
import { currencyFormatter } from "../../../utils";
import { Table } from "antd";

export default function RecentOrdersTable() {
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    const fetchRecentOrders = async () => {
      try {
        const response = await OrderService.getOrderByUser();
        if (response.success) {
          const threeDaysAgo = new Date();
          threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);

          const recentOrdersData = response.data.filter((order) => {
            const orderDate = new Date(order.create_At);
            return orderDate >= threeDaysAgo;
          });

          setRecentOrders(recentOrdersData);
        }
      } catch (error) {
        console.error("Error fetching recent orders:", error);
      }
    };
    fetchRecentOrders();
  }, []);

  const columns = [
    {
      title: 'Order ID',
      dataIndex: 'iD_Order',
      key: 'iD_Order',
    },
    {
      title: 'Customer Name',
      dataIndex: ['iD_CustomerNavigation', 'name'],
      key: 'customerName',
      render: (_, record) => record.iD_CustomerNavigation?.name || '',
    },
    {
      title: 'Contact',
      dataIndex: ['iD_CustomerNavigation', 'contact'],
      key: 'contact',
      render: (_, record) => record.iD_CustomerNavigation?.contact || '',
    },
    {
      title: 'Payment Method',
      dataIndex: 'payment_method',
      key: 'payment_method',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
    },
    {
      title: 'Total Price',
      dataIndex: 'totalPrice',
      key: 'totalPrice',
      render: (value) => currencyFormatter(value),
    },
    {
      title: 'Created At',
      dataIndex: 'create_At',
      key: 'create_At',
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={recentOrders}
      rowKey="iD_Order"
      locale={{ emptyText: 'No recent orders found.' }}
      pagination={false}
    />
  );
}
