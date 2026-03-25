'use client';
import React from "react";
import OrderActions from "./OrderActions";
const OrdersTable = ({ orders, openEdit, openDetails }: any) => {
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-700 border-green-200';
      case 'processing': return 'bg-blue/10 text-blue border-blue/20';
      case 'on-hold': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-600';
    }
  };
  const getStatusLabel = (status: string) => {
    const labels: any = {
      'delivered': 'تم التوصيل',
      'processing': 'قيد المعالجة',
      'on-hold': 'قيد الانتظار',
      'cancelled': 'ملغي'
    };
    return labels[status] || status;
  };
  return (
    <div className="w-full overflow-x-auto rounded-3xl border border-gray-100 shadow-sm bg-white" dir="rtl">
      <table className="w-full text-right border-collapse">
        <thead>
          <tr className="bg-gray-50/50 border-b border-gray-100">
            <th className="px-6 py-5 font-black text-dark text-sm">رقم الطلب</th>
            <th className="px-6 py-5 font-black text-dark text-sm">العميل</th>
            <th className="px-6 py-5 font-black text-dark text-sm">التاريخ</th>
            <th className="px-6 py-5 font-black text-dark text-sm">الإجمالي</th>
            <th className="px-6 py-5 font-black text-dark text-sm">الحالة</th>
            <th className="px-6 py-5 font-black text-dark text-sm text-center">الإجراءات</th>
          </tr>
        </thead>
        <tbody>
          {orders && orders.length > 0 ? (
            orders.map((order: any, index: number) => (
              <tr 
                key={order.id} 
                className={order-b border-gray-50 transition-colors hover:bg-blue/5 \}
              >
                <td className="px-6 py-4 font-bold text-blue">#{order.id}</td>
                <td className="px-6 py-4">
                  <div className="font-bold text-dark">{order.customerName}</div>
                  <div className="text-xs text-gray-400">{order.customerEmail}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{order.date}</td>
                <td className="px-6 py-4 font-black text-dark">\</td>
                <td className="px-6 py-4">
                  <span className={px-3 py-1.5 rounded-full text-[11px] font-black border \}>
                    {getStatusLabel(order.status)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <OrderActions 
                    toggleEdit={() => openEdit(order)} 
                    toggleDetails={() => openDetails(order)} 
                  />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="text-center py-20 text-gray-400 font-bold">لا توجد طلبات حالياً..</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
export default OrdersTable;
