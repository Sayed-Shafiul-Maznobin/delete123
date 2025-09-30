import React, { use } from "react";

const Customers = ({ customersPromise }) => {
  const customers = use(customersPromise);
  console.log(customers);

  return (
    <div className="p-4 grid grid-cols-3 gap-3">
      {customers.map((customer) => (
        <div key={customer.id} className={`border p-4 rounded `}>
          <img src={customer.customerImage} alt="" />
          <h2> name : {customer.customerName} </h2>
          <h2> Problem : {customer.problemDescription} </h2>
          <h2
            className={
              customer.priority === "high"
                ? "text-red-500"
                : customer.priority === "medium"
                ? "text-yellow-500"
                : "text-green-500"
            }
          >
            {" "}
            Priority : {customer.priority}{" "}
          </h2>
        </div>
      ))}
    </div>
  );
};

export default Customers;
