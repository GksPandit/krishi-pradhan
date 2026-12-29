// Use the public sales address until the contact route is available.
const email = "mailto:krishipradhanbharatpvtltd@gmail.com";

export const enquiryLink = (product) =>
  product ? `${email}?subject=${encodeURIComponent(`Enquiry: ${product}`)}` : email;
