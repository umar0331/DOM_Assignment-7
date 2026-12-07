// Employee Role Access System
// let user = prompt("Enter your Role");
// switch (user) {
//   case "admin":
//     console.log("Full system access");
//     break;
//   case "manger":
//     console.log("Team mangment access");
//     break;
//   case "developer":
//     console.log("code access");
//     break;
//   case "intern":
//     console.log("limited access");
//     break;
//   default:
//     console.log("not  access");
// }

//Online Payment Method Selection
// let Online_user = prompt("Choose payment method (credit / debit / upi / cod)");
// switch (Online_user) {
//   case "credit":
//     alert("payment is recive credit corad");
//     break;
//   case "debit":
//     alert("payment is recive  debit");
//     break;
//   case "upi":
//     alert("payment is recive upi");
//     break;
//   case "cod":
//     alert("enter code will revie payment");
//     break;
//   default:
//     alert("use these credit / debit / upi / cod ");
// }

// Order Status Checker
// let order = prompt(
//   "Enter order status (placed / packed / shipped / delivered / cancelled)",
// );
// switch (order) {
//   case "placed":
//     alert("Your order has been placed successfully.");
//     break;
//   case "packed":
//     alert("Your order has been packed.");
//     break;
//   case "shipped":
//     alert("Your order is on the way.");
//     break;
//   case "delivered":
//     alert("Your order has been delivered.");
//     break;
//   case "cancelled":
//     alert("Your order has been cancelled.");
//     break;
//   default:
//     alert("Invalid order status. Please enter a valid status.");
// }

//Office Working Day Checker

let day = prompt("Enter day name (Monday - Sunday)");
switch (day.toLowerCase()) {
  case "monday":
  case "tuesday":
  case "wednesday":
  case "thursday":
    alert("Working day");
    break;
  case "friday":
    alert("Half day");
    break;
  case "saturday":
  case "sunday":
    alert("Holiday");
    break;
  default:
    alert("Invalid day name. Please enter Monday to Sunday.");
}
